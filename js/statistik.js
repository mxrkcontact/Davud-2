// Fallen Thrones - STATISTIK (Idee 468): zaehlt ohne Namen, wie viel gespielt wird. Dienst: PostHog, Server in Frankfurt
// =====================================================================================
// Kein Cookie, nichts im Speicher des Geraets. Ausnahmen sind nur zwei Merker: davud_zaehl='0' fuer AUS und davud_hinweis='1' nach OK (datenschutz.js).
// Eine Kennung (Feld spieler) geht nur mit, wenn jemand dem Wiedererkennen zugestimmt hat (wieder.js).
// Die Datei schaut nur zu: zweimal je Sekunde liest sie scene, G und Wv und merkt so Anfang und Ende einer Runde. Sie umwickelt keine Spielfunktion und aendert nichts am Spiel.
// Meldungen: aufruf (Seite geoeffnet oder nach 30 Minuten Pause zurueck), runde_start, runde_ende. Beide Runden-Meldungen tragen dieselbe Zufallszahl rid.
//   Kommen zu einer rid mehrere runde_ende (Seite zu und wieder da, nach dem Thron weitergespielt), gilt die letzte. Fehlt runde_ende, wurde die Runde abgebrochen.
// Online meldet nur der Host die Runde, sonst zaehlte sie mehrfach. Den Aufruf meldet jeder selbst.
// Nie melden: Usernamen, Raum-Codes, Adresse der Seite. Gezaehlt wird nur auf der echten Seite, nie auf localhost, in Test-Browsern oder mit Test-Schaltern in der Adresse.
const STATZ=(()=>{
 // Oeffentlicher Projekt-Schluessel von PostHog, beginnt mit phc_. NUR HIER eintragen, nie einen mit phx_. Leer = das Spiel sendet nichts
 const SCHLUESSEL='phc_q3J5ghurii3ctm8eSsm7pFvDphxrnbJkXCJozsDKAqES';
 const ZIEL='https://eu.i.posthog.com/batch/',SEITE='mxrkcontact.github.io',KEY='davud_zaehl',PAUSE_MS=18e5;
 const version=+((/[?&]v=(\d+)/.exec(document.currentScript&&document.currentScript.src||'')||[])[1]||0);
 const echt=()=>/^phc_/.test(SCHLUESSEL)&&location.hostname===SEITE&&!navigator.webdriver&&!/[?&](swelle|shelden|v3test)=/.test(location.search);
 let aus=false;try{aus=localStorage.getItem(KEY)==='0'}catch(e){}
 const an=()=>!aus&&echt();
 const zufall=()=>{try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}return'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16))};
 // ---------------------------------------------------------- GERAET: grobe Art und ob das Spiel vom Home-Bildschirm kam (gleich beim Laden gefragt, vor jedem Vollbild). GERAET und istVoll() aus kern.js, der eigene Weg gilt nur, solange es sie dort noch nicht gibt
 const ua=navigator.userAgent,geraet=typeof GERAET!=='undefined'?{iphone:'iPhone',ipad:'iPad',android:'Android'}[GERAET]||'Computer':/iPad/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'iPad':/iPhone|iPod/.test(ua)?'iPhone':/Android/.test(ua)?'Android':'Computer';
 const home=(()=>{try{if(typeof istVoll!=='undefined')return geraet==='Computer'?STANDALONE:istVoll();return navigator.standalone===true||geraet!=='Computer'&&matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches||matchMedia('(display-mode: standalone)').matches}catch(e){return false}})();
 // ---------------------------------------------------------- SENDEN: sammelt kurz, schickt nebenher, wirft bei Fehlern nie. Nach drei Fehlschlaegen ist Ruhe, bis das Geraet wieder online meldet
 let besuch=zufall(),Q=[],uhr=0,laeuft=false,fehl=0;   // besuch: Zufallszahl nur im Arbeitsspeicher, beim naechsten Laden eine neue
 // Wechselt JA und NEIN, beginnt eine neue Besuchszahl: was vorher ohne Kennung lief, laesst sich so nicht mit ihr verbinden
 const wer=()=>typeof WIEDER!=='undefined'?WIEDER.id:'';let letzt=null,gespielt=0;
 function melde(event,p){if(!an())return;const s=wer();if(letzt!==null&&s!==letzt)besuch=zufall();letzt=s;if(s)p=Object.assign({spieler:s},p);try{Q.push({event,uuid:zufall(),distinct_id:besuch,timestamp:new Date().toISOString(),properties:Object.assign({version,geraet,home,$process_person_profile:false,$geoip_disable:true},p)});if(Q.length>40)Q.shift();if(!uhr)uhr=setTimeout(raus,1500)}catch(e){}}
 const paket=L=>JSON.stringify({api_key:SCHLUESSEL,batch:L});
 // text/plain: so fragt der Browser nicht erst mit einer zweiten Anfrage nach. Ohne Cookies, ohne Herkunftsseite
 const schick=(L,signal)=>fetch(ZIEL,{method:'POST',body:paket(L),headers:{'Content-Type':'text/plain'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true,signal});
 function raus(){uhr=0;if(laeuft||!Q.length||fehl>2||!an())return;if(navigator.onLine===false)return;const L=Q;Q=[];laeuft=true;
  const nochmal=()=>{fehl++;Q=L.concat(Q).slice(-40);if(fehl<3&&!uhr)uhr=setTimeout(raus,2e4)};let zu=0;
  try{const A=typeof AbortController==='function'?new AbortController():null;zu=A?setTimeout(()=>A.abort(),15e3):0;
   schick(L,A?A.signal:undefined)
    .then(r=>{if(r.status===429||r.status>=500)nochmal();else fehl=0},nochmal).then(()=>{clearTimeout(zu);laeuft=false;if(Q.length&&!uhr&&fehl<3)uhr=setTimeout(raus,1500)})}catch(e){clearTimeout(zu);laeuft=false;fehl=3}}
 // Die Seite geht zu oder in den Hintergrund: was noch wartet, nimmt der Browser mit (keepalive). Nicht sendBeacon: das gaebe die Herkunftsseite und Cookies des Dienstes mit
 function rest(){if(!Q.length||fehl>2||!an()||navigator.onLine===false)return;const L=Q;Q=[];try{schick(L).catch(()=>{Q=L.concat(Q).slice(-40)})}catch(e){}}
 // ---------------------------------------------------------- RUNDE: R = die laufende. V = ihr Objekt (G oder Wv), L = das, was gerade gespielt wird
 let R=null;
 const HN=ci=>CHARS[ci]?CHARS[ci].short||CHARS[ci].name:'?';
 // ARENA-KAMPF: der Kampf hat ein eigenes Wv, die ganze Runde bleibt aber dieselbe
 const objekt=()=>scene==='fight'?G:(scene==='waves'||scene==='arena'||scene==='stats')&&Wv?Wv.ka?SDARENA.W0()||(R&&R.du?R.V:Wv):Wv:null;
 function art(V){const on=NET.role==='host';
  if(scene==='fight')return{modus:'DUELL',spielart:on?'ONLINE':mode==='local'?'ZU ZWEIT':'CPU',netz:on?'online':mode==='local'?'zu zweit':'allein',C:on||mode==='local'?V.c:V.c.slice(0,1)};
  const C=V.P.filter(p=>p&&!p.bot&&!p.gone).map(p=>p.ci),netz=on?'online':'allein';
  if(!V.arena)return{modus:'WELLEN',spielart:'WELLEN',netz,C};
  if(V.srv)return{modus:'SURVIVAL',spielart:V.du?V.du.ar?'ARENA-KAMPF':'GEGENEINANDER':'GEMEINSAM',netz,C};
  return{modus:'3 GEGEN 3',spielart:V.am==='ffa'&&V.duo?'SHOWDOWN ZU ZWEIT':(AMODES[V.ami]||{}).n||V.am,netz,C}}
 const welle=()=>{const V=Wv;return R.modus==='WELLEN'?V&&V.wave|0:R.modus==='SURVIVAL'?V&&V.srv?V.srv.welle|0:0:0};
 function ergebnis(V){if(R.modus==='DUELL'){const s=V.wins.findIndex(w=>w>=2);return s<0?'unentschieden':mode==='local'?'fertig':s===0?'sieg':'niederlage'}
  if(R.modus==='WELLEN')return V.over&&V.over.sieg?'sieg':'niederlage';
  if(R.modus==='SURVIVAL'){if(!V.du)return V.srv&&V.srv.sieg?'sieg':'fertig';const w=V.du.sieg;return w===-1?'unentschieden':w===SDUELL.ich()?'sieg':'niederlage'}
  const me=V.P[mySlot()];return V.win===-2?'unentschieden':me&&me.team===V.win?'sieg':'niederlage'}
 function anfang(V){const A=art(V),n=A.C.length;R={V,du:!!V.du,t:tick,modus:A.modus,w:0,ende:false,sieg:false,p:{rid:zufall(),modus:A.modus,spielart:A.spielart,netz:A.netz,menschen:n,helden:A.C.map(HN).join(',')}};
  const w=welle(),ein=V.srv?V.srv.ein|0:0;if(ein)R.p.einstieg=ein;else if(A.modus==='WELLEN'&&w>1)R.p.einstieg=w-1;   // einstieg: so viele Wellen hat der Spieler nicht selbst gespielt (Film im Startbild) oder schon beim letzten Mal (WEITERSPIELEN)
  melde('runde_start',R.p)}
 function schluss(e){if(e==='sieg'&&(R.modus==='WELLEN'||R.modus==='SURVIVAL'&&!R.du))R.sieg=true;const p=Object.assign({},R.p,{ergebnis:R.sieg?'sieg':e,laenge:Math.max(0,Math.round((R.tz-R.t)/60))});if(R.w)p.welle=R.w;if(e!=='abbruch'||p.laenge>=60)gespielt++;melde('runde_ende',p)}
 function schau(){const V=NET.role==='guest'?null:objekt();
  if(R&&V!==R.V){if(!R.ende)schluss('abbruch');R=null}
  if(!V)return;if(!R){if(scene==='stats')return;anfang(V)}
  const L=scene==='fight'?G:Wv,o=L.phase==='over';if(R.ende&&!o)R.ende=false;   // nach dem Sieg ueber den Koenig weitergespielt
  if(!R.ende){R.tz=tick;R.w=Math.max(R.w,welle()||0);if(o){R.ende=true;schluss(ergebnis(L))}}}
 // ---------------------------------------------------------- LOS: erst wenn das Startbild steht, dann nebenher. Ein Fehler hier schaltet nur das Zaehlen ab
 let T=0,weg=0;
 function start(){if(T||!an())return;const sicher=f=>()=>{try{f()}catch(e){clearInterval(T);T=0;Q=[];R=null;aus=true}};
  if(!start.auf){start.auf=1;melde('aufruf',{})}T=setInterval(sicher(schau),500);   // aus- und wieder eingeschaltet bleibt derselbe Aufruf
  if(start.da)return;start.da=1;
  document.addEventListener('visibilitychange',()=>{if(document.hidden){weg=Date.now();rest()}else if(weg&&Date.now()-weg>PAUSE_MS){besuch=zufall();melde('aufruf',{})}});
  addEventListener('pagehide',()=>{if(R&&!R.ende&&T)try{schluss('abbruch')}catch(e){}rest()});
  addEventListener('online',()=>{fehl=0;clearTimeout(uhr);uhr=Q.length?setTimeout(raus,1500):0})}
 const los=()=>setTimeout(start,2000);if(document.readyState==='complete')los();else addEventListener('load',los);
 // Schalter im Fenster DATENSCHUTZ. Wieder an = der Merker verschwindet vom Geraet
 function setze(ja){aus=!ja;if(!ja&&wer())WIEDER.nein();try{if(ja)localStorage.removeItem(KEY);else localStorage.setItem(KEY,'0')}catch(e){}if(!ja){clearInterval(T);T=0;clearTimeout(uhr);uhr=0;Q=[];R=null}else start()}
 return{setze,zaehlt:an,get gespielt(){return gespielt},wo:()=>({geraet,home,version}),get an(){return!aus}}})();
