// Fallen Thrones - LEITUNG: online ueber jedes Internet (WLAN, Mobilfunk, gemischt). Umleitung, neue Versuche, kurze Aussetzer, Rueckkehr
// =====================================================================================
// ZUGANG ZUR UMLEITUNG (TURN) - NUR HIER. Leer = es gibt nur direkte Verbindungen, alles andere geht trotzdem.
// Die Umleitung springt nur ein, wenn zwei Geraete sich nicht direkt erreichen (Mobilfunk, Gast-WLAN). Direkt hat immer Vorrang, das regelt der Browser.
// metered: Konto bei metered.ca (Open Relay). app = Name vor .metered.live, key = API-Schluessel fuer Zugangsdaten. Er darf laut Anbieter im Browser stehen. NIE den "Secret Key" eintragen.
// fest:    weitere Server mit festem Namen und Passwort, z. B. {urls:['turn:HOST:3478','turn:HOST:3478?transport=tcp'],username:'...',credential:'...'}
const UMLEITUNG={metered:{app:'',key:''},fest:[]};
// =====================================================================================
// Wer spielt mit wem: der Host rechnet, Gaeste haengen an ihm. Reisst eine Leitung, behaelt der Host den Platz (c.fort) und merkt sich, was der Gast verpasst.
// Der Gast baut von selbst eine neue Leitung auf (NET.v) und bekommt seinen Platz zurueck. tok = dieses Geraet, pid = diese geladene Seite:
// gleiche Seite -> er spielt weiter, neu geladene Seite -> er wartet in der Auswahl auf die naechste Runde.
const LEITUNG=(()=>{
 const STUN={urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},ALT=36e5,jetzt=()=>Date.now();
 const los=typeof location!=='undefined'&&new URLSearchParams(location.search||'').get('umweg')==='1';   // ?umweg=1: nur ueber die Umleitung (zum Pruefen, ob sie geht)
 const cfg={iceServers:[STUN],iceTransportPolicy:los?'relay':'all'};   // PeerJS liest dieses Objekt bei jeder neuen Verbindung, darum wird es nur geaendert, nie ersetzt
 const zufall=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);
 const pid=zufall();let tok='';try{tok=store.get('davud_tok')||'';if(!tok)store.set('davud_tok',tok=zufall())}catch(e){}if(!tok)tok=zufall();
 // ---------------------------------------------------------- Zugangsdaten holen
 let geholt=[],wann=0,holt=null;
 const M=()=>UMLEITUNG.metered,noetig=()=>!!(M().app&&M().key),hat=()=>cfg.iceServers.length>1;
 const url=s=>[].concat(s.urls||s.url||[]);
 // Wenige Server reichen: einer ueber UDP (schnell), dazu alles ueber TCP auf 443 (geht fast ueberall durch). Viele machen den Aufbau langsam
 function auslese(L){let udp=false;const R=[];for(const s of L)for(const u of url(s)){if(!/^turns?:/.test(u))continue;const tcp=/transport=tcp/.test(u)||/^turns:/.test(u);if(tcp?!/:443/.test(u):udp)continue;if(!tcp)udp=true;R.push({urls:u,username:s.username,credential:s.credential})}return R}
 function setze(){cfg.iceServers=[STUN,...geholt,...UMLEITUNG.fest]}
 function hole(){setze();if(!noetig()||typeof fetch==='undefined'||jetzt()-wann<ALT)return null;if(holt)return holt;
  const A=typeof AbortController!=='undefined'?new AbortController():null,t=setTimeout(()=>{if(A)A.abort()},6000);
  return holt=fetch('https://'+M().app+'.metered.live/api/v1/turn/credentials?apiKey='+encodeURIComponent(M().key),A?{signal:A.signal}:{}).then(r=>r.ok?r.json():null).then(L=>{if(Array.isArray(L)){geholt=auslese(L);wann=jetzt()}}).catch(()=>{}).then(()=>{clearTimeout(t);holt=null;setze()})}
 // f laeuft, sobald die Zugangsdaten da sind, spaetestens nach 2,5 Sekunden (dann eben ohne Umleitung)
 function bereit(f){const h=hole();if(!h)return f();let da=false;const g=()=>{if(!da){da=true;f()}};h.then(g);setTimeout(g,2500)}
 // PeerJS kommt von einem fremden Server und kann im Mobilfunk spaet da sein: warten statt aufgeben
 function peerDa(ja,nein){if(typeof Peer!=='undefined')return ja();let n=0;const f=()=>{if(typeof Peer!=='undefined')return ja();if(++n>60)return nein();
   if(n===16)try{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';document.head.appendChild(s)}catch(e){}setTimeout(f,250)};setTimeout(f,250)}

 // ---------------------------------------------------------- HOST: Raum anmelden und angemeldet bleiben
 let anmeld=0;const SR='davud_raum';
 const merk={setz(){try{sessionStorage.setItem(SR,JSON.stringify({c:NET.code,t:jetzt()}))}catch(e){}},weg(){try{sessionStorage.removeItem(SR)}catch(e){}},
  // Safari wirft Seiten im Hintergrund manchmal weg und laedt sie neu: der Raum geht dann mit demselben Code wieder auf
  da(){try{const o=JSON.parse(sessionStorage.getItem(SR)||'null');return o&&/^[A-Z0-9]{4}$/.test(o.c)&&jetzt()-o.t<9e5?o.c:''}catch(e){return''}}};
 function raum(alt){
  const p=new Peer('davud-'+NET.code,{config:cfg,debug:0}),meiner=()=>NET.peer===p&&NET.role==='host';NET.peer=p;let auf=false,n=0;
  p.on('open',()=>{if(!meiner())return;auf=true;n=0;anmeld=jetzt();NET.neuP=0;NET.status='Raum offen - warte auf Spieler';merk.setz()});
  p.on('connection',c=>{if(meiner())klopft(c)});
  p.on('error',e=>{if(!meiner()||e.type==='peer-unavailable'||e.type==='webrtc')return;
   if(e.type==='unavailable-id'&&!auf&&!alt){try{p.destroy()}catch(_){}hostRoom();return}   // Zufallscode schon vergeben: neuer Code
   NET.status='Kein Internet - Raum geht gleich wieder auf';
   if(!auf){NET.neuP=(NET.neuP||0)+1;if(e.type==='unavailable-id'&&NET.neuP>12){hostRoom();return}setTimeout(()=>{if(meiner()&&!auf){try{p.destroy()}catch(_){}raum(alt)}},Math.min(8000,1500+500*NET.neuP))}});
  p.on('disconnected',()=>{if(!meiner()||p.destroyed)return;if(n)NET.status='Kein Internet - Raum geht gleich wieder auf';const ms=n?Math.min(8000,500*2**n):0;n++;
   setTimeout(()=>{if(meiner()&&p.disconnected&&!p.destroyed)try{p.reconnect()}catch(e){}},ms)})}
 // Neu anmelden: nach dem Aufwachen oder einem Netzwechsel lebt die alte Anmeldung oft nur noch scheinbar. Bestehende Leitungen bleiben
 function frisch(){const p=NET.peer;if(NET.role!=='host'||!p||p.destroyed||p.disconnected||!p.open)return;anmeld=jetzt();try{p.disconnect()}catch(e){}}
 function klopft(c){
  c.on('open',()=>herein(c));
  c.on('data',d=>{if(NET.role!=='host'||NET.conns[c.pl]!==c)return;c.hoert=jetzt();if(c.fort&&c.open)lebt(c);if(d.t!=='pp')onHostData(c.pl,d)});
  c.on('close',()=>verlust(c));c.on('error',()=>{if(!c.open)verlust(c)})}
 function finde(m){if(!m.tok)return 0;const L=PLAETZE.filter(s=>s&&NET.conns[s]&&NET.conns[s].tok===m.tok);return L.find(s=>NET.conns[s].pid===m.pid)||L.find(s=>NET.conns[s].fort||jetzt()-NET.conns[s].hoert>5000)||0}
 function herein(c){if(NET.role!=='host')return;const m=c.metadata||{},s=finde(m);c.tok=m.tok;c.pid=m.pid;c.hoert=jetzt();if(s)return zurueck(s,c);
  const spielt=inRunde(),frei=()=>PLAETZE.slice(1,maxPl()).find(s=>!NET.conns[s]);let slot=frei();
  if(!slot&&!spielt){const w=PLAETZE.slice(1,maxPl()).filter(s=>NET.conns[s].fort).sort((a,b)=>NET.conns[a].fort.t-NET.conns[b].fort.t)[0];if(w){dropGuest(w,NET.conns[w]);slot=frei()}}   // Platz von einem, der laenger weg ist
  if(!slot||spielt){const nur3=!spielt&&maxPl()<6?1:0;try{c.send({t:'full',nur3})}catch(e){}setTimeout(()=>c.close(),400);return}
  NET.conns[slot]=c;c.pl=slot;   // pl: der Platz, er kann sich beim Moduswechsel aendern (rueckeAuf)
  c.send({t:'welcome',slot,code:NET.code});neuerGast(slot);sfx('select');djSay('Neuer Gast! Mehr Leute, mehr Party!');broadcastLobby()}
 // Ein bekannter Gast ist wieder da
 function zurueck(s,c){const o=NET.conns[s],gleich=o.pid===c.pid&&!!(c.metadata||{}).w,q=o.fort?o.fort.q:[];NET.conns[s]=c;c.pl=s;c.nach=o.nach;if(o!==c)try{o.close()}catch(e){}
  if(gleich){c.send({t:'wieder',slot:s});for(const m of q)try{c.send(m)}catch(e){}selbst(s)}
  else{const r=inRunde();delete NET.rin[s];c.send({t:'welcome',slot:s,code:NET.code,raus:r?1:0});if(r&&!NET.weg[s]){NET.weg[s]=1;ausRunde(s)}}
  say(NAME.von(s)+' ist wieder da');broadcastLobby()}
 function lebt(c){const q=c.fort.q;c.fort=null;for(const m of q)try{c.send(m)}catch(e){}selbst(c.pl)}
 const held=s=>scene==='arena'&&Wv?(typeof SDUELL!=='undefined'&&SDUELL.da()?SDUELL.alleP():Wv.P)[s]:null;
 function selbst(s){const p=held(s);if(p&&!NET.weg[s])p.bot=false}   // der Gast steuert wieder selbst
 function verlust(c){const s=c.pl;if(NET.role!=='host'||!s||NET.conns[s]!==c||c.fort)return;
  if(!c.tok){dropGuest(s,c);return}c.fort={t:jetzt(),q:[]};delete NET.rin[s];say(NAME.von(s)+' hat kurz kein Netz');if(jetzt()-anmeld>8000)frisch()}   // vielleicht hat der Host selbst das Netz gewechselt
 // Nachricht an einen Gast, der gerade weg ist: aufheben. Kampfbilder sind gleich veraltet, von der Lobby zaehlt nur die letzte
 const BILD=new Set(['as','ws','st']);
 function heb(c,o){if(BILD.has(o.t))return;const q=c.fort.q;if(o.t==='lobby'){const i=q.findIndex(m=>m.t==='lobby');if(i>=0&&!q.slice(i).some(m=>m.t!=='lobby'))q.splice(i,1)}if(q.length<200)q.push(JSON.parse(JSON.stringify(o)))}
 const an=(c,o)=>{if(c.fort)heb(c,o);else if(c.open)try{c.send(o)}catch(e){}};
 const GEDULD=()=>scene==='fight'?2e4:inRunde()?9e4:3e5;   // so lange bleibt ein Platz frei gehalten. In der Auswahl laenger: da teilt der Host oft gerade den Link in WhatsApp

 // ---------------------------------------------------------- GAST: beitreten, neu versuchen, zurueckkommen
 // NET.v = laufender Aufbau: {w: Rueckkehr in einen Raum, n: Versuch, t0, still: nur noch im Hintergrund suchen, c: neue Leitung}
 const VERS=4;
 function beitreten(w){NET.v={w:!!w,n:0,t0:jetzt(),u:0,still:false,c:null,alt:[]};if(!w)NET.status='Verbinde mit Server...';bereit(versuch)}
 function versuch(){const V=NET.v;if(!V||NET.role!=='guest')return;const nr=++V.n,p=NET.peer;V.neu=false;
  cfg.iceTransportPolicy=los||hat()&&nr%2===0?'relay':'all';   // jeder zweite Versuch gleich ueber die Umleitung
  if(p&&p.open&&!p.disconnected&&!p.destroyed&&V.gut){uhr(V,nr,10000);return waehle(p,V)}
  if(p)V.alt.push(p);const q=new Peer({config:cfg,debug:0});NET.peer=q;const m=()=>NET.v===V&&NET.peer===q;
  q.on('open',()=>{if(m()){V.gut=true;waehle(q,V)}});
  q.on('error',e=>{if(!m())return;if(e.type==='peer-unavailable'){V.u++;if(!V.w&&V.u>=1){V.still=true;NET.status='Raum '+NET.code+' nicht gefunden!'}weiter(V,V.still?4000:2000);return}
   if(e.type==='webrtc')return;V.gut=false;if(!V.w&&V.n>=3){V.still=true;NET.status='Fehler: '+e.type}weiter(V,2500)});
  q.on('disconnected',()=>{if(m())V.gut=false;else if(NET.peer===q&&!q.destroyed)setTimeout(()=>{if(NET.peer===q&&q.disconnected&&!q.destroyed)try{q.reconnect()}catch(e){}},3000)});
  uhr(V,nr,12000)}   // der Umweg ueber den Vermittler braucht im Mobilfunk manchmal ein paar Sekunden
 function uhr(V,nr,ms){setTimeout(()=>{if(NET.v===V&&V.n===nr&&!V.neu){V.gut=false;weiter(V,0,true)}},ms)}
 // Naechster Versuch. zaehlt: die Leitung kam nicht zustande (nicht nur "Raum gerade nicht da")
 function weiter(V,ms,zaehlt){if(NET.v!==V||V.neu)return;V.neu=true;if(zaehlt)V.z=(V.z||0)+1;if(V.c&&V.c!==NET.host)try{V.c.close()}catch(e){}
  const t=jetzt()-V.t0;if(V.w?t>GEDULD():t>3e5){if(V.w)leaveNet('Verbindung zum Host verloren');else schluss('Raum '+NET.code+' nicht gefunden!');return}
  if(!V.w&&V.z>=VERS){schluss('Keine Verbindung!');return}setTimeout(()=>{if(NET.v===V&&V.neu)versuch()},ms)}
 function schluss(s){NET.v=null;NET.host=null;NET.status=s;try{NET.peer&&NET.peer.destroy()}catch(e){}}
 function waehle(p,V){if(!V.w&&!V.still)NET.status='Suche Raum '+NET.code+'...';
  const c=p.connect('davud-'+NET.code,{reliable:true,serialization:'json',metadata:{tok,pid,w:V.w?1:0}});if(!c)return;V.c=c;if(!V.w)NET.host=c;
  c.on('open',()=>{if(NET.v!==V||V.c!==c){if(NET.host!==c)try{c.close()}catch(e){}return}const o=NET.host;NET.host=c;c.hoert=jetzt();if(o&&o!==c)try{o.close()}catch(e){}if(!V.w){NET.status='Verbunden! Lade Lobby...';leere()}});
  c.on('data',d=>{if(NET.role!=='guest'||NET.host!==c)return;c.hoert=jetzt();if(d.t==='pp'&&NET.v&&NET.v.c===c)return;if(NET.v)fertig(d);if(d.t==='pp')return;if(d.t==='wieder'){NET.slot=d.slot;return}onGuestData(d)});
  c.on('close',()=>{if(NET.role!=='guest')return;const v=NET.v;if(v){if(v.c===c&&!v.neu){v.gut=false;weiter(v,600,true)}}else if(NET.host===c)beitreten(true)});
  c.on('error',()=>{const v=NET.v;if(NET.role==='guest'&&v&&v.c===c&&!c.open){v.gut=false;weiter(v,600,true)}})}
 // Die Leitung steht (neu oder die alte lebt wieder)
 function fertig(d){const V=NET.v;NET.v=null;cfg.iceTransportPolicy=los?'relay':'all';if(V.c&&V.c!==NET.host)try{V.c.close()}catch(e){}const eig=NET.host&&NET.host.provider;for(const p of V.alt)if(p!==eig&&p!==NET.peer)try{p.destroy()}catch(e){}
  if(V.w){if(d.t!=='full'&&d.t!=='bye')say('Wieder verbunden');leere()}else if(d.t==='welcome')setTimeout(()=>art().then(a=>{if(a&&NET.role==='guest'&&scene==='select')say(a==='relay'?'Verbunden ueber die Umleitung':'Direkt verbunden')}),1500)}
 function leere(){const q=NET.q||[];NET.q=[];for(const m of q)sendHost(m)}
 // Wie laeuft die Leitung: 'relay' = Umleitung, sonst direkt
 async function art(c=NET.host){try{const S=await c.peerConnection.getStats(),R={};S.forEach(x=>R[x.id]=x);let p=null;for(const k in R)if(R[k].type==='transport'&&R[k].selectedCandidatePairId)p=R[R[k].selectedCandidatePairId];if(!p)for(const k in R)if(R[k].type==='candidate-pair'&&R[k].nominated&&R[k].state==='succeeded')p=R[k];
   if(!p)return'';return[p.localCandidateId,p.remoteCandidateId].some(i=>R[i]&&R[i].candidateType==='relay')?'relay':'direkt'}catch(e){return''}}

 // ---------------------------------------------------------- WACHE: lebt die Leitung noch? Einmal je Sekunde
 // Der Zustand der Verbindung zaehlt mehr als Stille: baut ein Geraet gerade die 3D-Karte, schweigt es, ist aber da
 const kaputt=(c,t)=>{const pc=c.peerConnection,z=pc&&pc.iceConnectionState,d=c.dataChannel;if(!c.open||z==='failed'||z==='closed'||d&&d.readyState&&d.readyState!=='open')return true;if(z==='disconnected'){c.dis=c.dis||t;return t-c.dis>4000}c.dis=0;return t-c.hoert>25e3};
 let tW=jetzt(),k=0;
 function wache(){const t=jetzt(),schlief=t-tW>4000;tW=t;k++;if(NET.role==='none')return;
  if(NET.role==='host'){if(k%5===0&&NET.peer&&NET.peer.open)merk.setz();
   for(const s of Object.keys(NET.conns)){const c=NET.conns[s];if(!c||!c.tok)continue;if(schlief){c.hoert=t;c.dis=0;if(c.fort)c.fort.t=t;continue}
    if(!c.fort){if(k%2===0)try{c.send({t:'pp'})}catch(e){}if(kaputt(c,t))verlust(c)}
    else if(t-c.fort.t>GEDULD())dropGuest(+s,c);
    else{const p=held(+s);if(p&&!p.bot&&t-c.fort.t>3000)p.bot=true}}}   // im 3 gegen 3 und SURVIVAL spielt solange der Computer fuer ihn
  else{const c=NET.host;if(!c||NET.v)return;if(schlief){c.hoert=t;c.dis=0}if(k%2===0&&c.open)try{c.send({t:'pp'})}catch(e){}if(kaputt(c,t))beitreten(true)}}
 if(typeof setInterval!=='undefined')setInterval(wache,1000);
 // Zurueck aus WhatsApp, Sperrbildschirm oder Netzwechsel
 let weg=0;
 function wach(lang){const t=jetzt();if(NET.role==='host'){for(const s in NET.conns){const c=NET.conns[s];c.hoert=t;if(c.fort)c.fort.t=t}const p=NET.peer;if(p&&!p.destroyed){if(p.disconnected)try{p.reconnect()}catch(e){}else if(lang)frisch()}hole()}
  else if(NET.role==='guest'){const c=NET.host,v=NET.v;if(v){v.t0=t;if(v.neu)versuch()}else if(c){c.hoert=t;if(kaputt(c,t))beitreten(true)}}}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.hidden)weg=jetzt();else{wach(jetzt()-weg>2500)}});
 if(typeof addEventListener!=='undefined'){addEventListener('pageshow',e=>{if(e&&e.persisted)wach(true)});addEventListener('online',()=>wach(true))}
 hole();   // schon beim Laden holen, dann ist beim Beitreten alles da

 // ---------------------------------------------------------- BILD: Hinweis beim Gast, solange er neu verbindet
 function draw(){const V=NET.v;if(!V||!V.w||scene==='menu'||jetzt()-V.t0<1200)return;const t='VERBINDUNG WEG. VERSUCHE NEU'+'.'.repeat(1+(tick/20|0)%3),w=290;ctx.save();ST.tafel(W/2-w/2,40,w,30,{bg:'rgba(40,20,4,.94)',c:'#ffb040',r:6});txt(t,W/2-w/2+12,46,8,'#ffe9c0');txt('Dein Platz bleibt frei.',W/2,58,8,'#d8c8a8','center');ctx.restore()}
 return{cfg,hole,bereit,peerDa,raum,frisch,beitreten,verlust,an,heb,art,draw,merk,hat,wache,wach,pid,tok}})();
