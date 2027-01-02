// Fallen Thrones - RANGLISTE SURVIVAL GEMEINSAM: speichern, eintragen, abgleichen. Regeln: rang_regeln.js. Ausweis des Geraets: ausweis.js. Bild: rang_bild.js. Speicherdienst (aus): rang_dienst.js
// =====================================================================================
// OHNE SERVER: jedes Geraet fuehrt seine eigene Liste (davud_rangliste). Treffen sich Geraete in einem Online-Raum, tauschen sie aus, was dem anderen fehlt. So wandern Eintraege weiter, auch von Leuten, die man nie getroffen hat.
//   Wer noch nie mit jemandem aus der Runde im Raum war, sieht dessen Eintraege erst mit dem Speicherdienst.
// WANN: gesendet, empfangen und gerechnet wird nur in Ruhe (Menue, Auswahl, Ergebnis), nie im Kampf. Alles hier faengt seine Fehler selbst, das Spiel merkt nichts davon.
// WER TRAEGT EIN: der Host baut nach der Runde den Entwurf und schickt ihn allen. Wer JA gesagt hat, antwortet mit Karte und Unterschrift. Unterschrieben wird der Eintrag genau einmal: vom Host, und wenn der NEIN sagt, vom ersten Gast mit JA.
//   Dieselbe Runde hat immer dieselbe Kennung r. Kommt spaeter jemand dazu oder geht es nach dem FINALE weiter, ersetzt die neue Fassung die alte. Doppelt geht nicht.
// ZAEHLT NICHT: GEGENEINANDER, MITTENDRIN, Runden mit Probier-Schaltern in der Adresse, abgebrochene Runden, Welle 1.
// NACHRICHTEN im Raum {t:'rg',k}: hab (was ich habe), will (was mir fehlt), g (Karten und Eintraege), erg (Entwurf vom Host), ich (Gast: Karte und Unterschrift), sig (Host: bitte unterschreibe). Aeltere Versionen uebergehen sie.
// =====================================================================================
const RANG=(()=>{
 const KEY='davud_rangliste',R=RREG,A=AUSWEIS,jetzt=()=>Date.now(),gast=()=>NET.role==='guest',host=()=>NET.role==='host';
 const STUECK=6,ABSTAND=8,VOLL=300;   // je Nachricht hoechstens 6 Eintraege, alle 8 Schritte eine. VOLL: so viele wartende Nachrichten nimmt ein Geraet an
 let D=null,nr=0,sich=0;   // nr zaehlt Aenderungen, damit das Bild weiss, wann es neu rechnen muss
 const K=p=>lies().k[p],E=()=>Object.values(lies().e);
 function lies(){if(D)return D;D={k:{},e:{}};try{const q=JSON.parse(store.get(KEY)||'{}');for(const k of Object.values(q.k||{})){const c=R.karte(k,jetzt());if(c)D.k[R.pid(c.p)]=c}for(const e of Object.values(q.e||{})){const c=R.eintrag(e,jetzt());if(c)D.e[c.r]=c}}catch(e){}return D}
 function raeume(){lies();const B=R.behalte(E(),K,A.id,jetzt()),k={},e={};for(const r of B){e[r]=D.e[r];for(const[p]of e[r].m)if(p&&D.k[p])k[p]=D.k[p]}for(const u of RU.values())for(const x of u.d.m)if(x&&D.k[x[0]])k[x[0]]=D.k[x[0]];const alt=jetzt()/1000-R.TAGE*86400;for(const p in D.k)if(p===A.id||!D.k[p].n&&D.k[p].t>alt)k[p]=D.k[p];D={k,e}}
 const geaendert=()=>{nr++;sich=30};
 function speichere(){sich=0;try{raeume();store.set(KEY,JSON.stringify(D))}catch(e){}}

 // ---------------------------------------------------------- AUFNEHMEN: erst Form, dann Unterschrift. Gibt zurueck, was wirklich neu war
 async function nimm(kk,ee){const neu={k:[],e:[]};lies();
  for(const x of Array.isArray(kk)?kk.slice(0,60):[]){const c=R.karte(x,jetzt());if(!c)continue;const p=R.pid(c.p);if(p===A.id||!R.karteNeuer(K(p),c)||K(p)&&K(p).p!==c.p)continue;if(await R.karteEcht(c,A.pruefe)&&R.karteNeuer(K(p),c)){D.k[p]=c;neu.k.push(c)}}
  for(const x of Array.isArray(ee)?ee.slice(0,60):[]){const c=R.eintrag(x,jetzt());if(!c||!R.neuer(D.e[c.r],c))continue;if(await R.echt(c,K,A.pruefe)&&R.neuer(D.e[c.r],c)){D.e[c.r]=c;neu.e.push(c)}}
  if(neu.k.length||neu.e.length)geaendert();return neu}

 // ---------------------------------------------------------- ICH: Zustimmung und Karte
 // Die Karte traegt immer den heutigen Usernamen. Wer ihn aendert, bekommt beim naechsten Anlass eine neue
 async function karte(){const n=NAME.mein();if(!A.p||!R.name(n))return null;lies();let k=K(A.id);if(k&&k.n===n)return k;k={p:A.p,n,t:A.zeit()};k.s=await A.unter(R.kText(k));if(!k.s)return null;D.k[A.id]=k;geaendert();streue([k],[]);return k}
 const geht=()=>A.geht();
 async function ja(){try{if(!NAME.mein()||!await A.neu()||!await karte())return false;for(const r of RU.values())await melde(r);return true}catch(e){return false}}
 // NEIN: gab es schon eine Karte, geht erst die Meldung GELOESCHT hinaus (unterschrieben, sonst koennte das jeder), dann ist der Ausweis weg
 async function nein(){try{lies();if(A.p&&K(A.id)){const k={p:A.p,n:'',t:A.zeit()};k.s=await A.unter(R.kText(k));D.k[A.id]=k;geaendert();streue([k],[]);if(typeof RDIENST!=='undefined')RDIENST.schicke([k],[])}}catch(e){}A.weg();speichere();return true}

 // ---------------------------------------------------------- RUNDEN dieses Geraets. RU: Kennung -> {r,d Entwurf,sl Plaetze,i mein Platz im Entwurf,host}
 const RU=new Map();let cf=null,V0=null,akt=null,fertig='';
 const kennung=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return[...a].map(b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('')};
 // Adresse: nur was am Spiel nichts aendert. rltest=1 laesst am eigenen Rechner alles durch (fuer Tests)
 const ERLAUBT=/^(raum|t|f|mess|umweg|helden6|fbclid|gclid|rl|v|utm_\w+)$/;
 const sauber=(()=>{try{const q=new URLSearchParams(location.search);if(q.get('rltest')==='1'&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return true;return[...q.keys()].every(k=>ERLAUBT.test(k))}catch(e){return true}})();
 const normal=()=>sauber&&!(typeof BALANCE!=='undefined'&&!BALANCE.da);
 {const s0=startArena;startArena=function(c){const r=s0.apply(this,arguments);cf=c;V0=Wv;akt=null;fertig='';return r}}
 const zaehlt=V=>{const S=V&&V.srv;return!!(S&&!V.du&&!V.ka&&!(S.ein|0)&&!S.probe&&S.welle>=R.WMIN&&normal())};
 // Der Entwurf einer fertigen Runde (Host oder allein)
 function entwurf(V,r,v){const S=V.srv,sl=[],m=[];V.P.forEach((p,s)=>{if(p&&cf&&cf.hum&&cf.hum[s]){sl.push(s);m.push(['',p.ci|0,p.bot||p.gone?1:0,''])}});if(!sl.length||sl.length>4)return null;
  return{sl,d:{r,g:sl.length,f:clamp(S.df|0,0,2),w:S.w|0,l:Math.min(R.WMAX,S.welle|0),s:S.sieg?1:0,b:clamp(V.P.filter(Boolean).length-sl.length,0,4-sl.length),z:Math.max(Math.round((S.zt|0)/60),0),d:R.tag(jetzt()),m,o:'',v,q:''}}}
 const ende=V=>V&&V===V0&&V.srv&&V.phase==='over';
 // Einmal je Ende (das FINALE ist ein Ende, der spaetere Tod noch eines). Die Spielzeit kennt nur der Host, darum rechnet nur er
 function fertigMachen(){const V=Wv;if(!ende(V)||gast())return;const k=V.srv.welle+'|'+(V.srv.sieg?1:0);if(k===fertig)return;fertig=k;if(!zaehlt(V)||!geht())return;
  const a=akt||{r:kennung()},n=entwurf(V,a.r,a.d?a.d.v:0);if(!n)return;if(a.d){n.d.o=a.d.o;n.d.m.forEach((x,i)=>{const y=a.d.m[i];if(y){x[0]=y[0];x[3]=y[3]}})}
  akt=Object.assign(a,n,{host:true,i:n.sl.indexOf(mySlot()),auf:n.d.m.some(x=>x[0])?40:0});merke(akt);if(host())sendAll({t:'rg',k:'erg',d:akt.d,sl:akt.sl});melde(akt).catch(()=>{})}
 function merke(u){RU.set(u.r,u);while(RU.size>3)RU.delete(RU.keys().next().value)}
 // Ich bin dabei: der Host setzt sich selbst ein, ein Gast schickt Karte und Unterschrift
 async function melde(u){if(!A.p)return;const k=await karte();if(!k||u.i<0)return;
  if(u.host){if(u.d.m[u.i][0]!==A.id){u.d.m[u.i][0]=A.id;u.d.m[u.i][3]=await A.unter(R.mText(u.r))}u.auf=u.auf||1}
  else if(!u.ge){u.ge=1;sendHost({t:'rg',k:'ich',r:u.r,c:k,q:await A.unter(R.mText(u.r))})}}
 // Host: unterschreiben oder unterschreiben lassen. u.auf: Schritte bis dahin, damit mehrere Antworten in eine Fassung passen
 async function zeichne(u){const M=u.d.m,o=u.d.o||(u.i>=0&&M[u.i][0])||(M.find(x=>x[0])||[])[0];if(!o)return;u.d.o=o;u.d.v++;const e=JSON.parse(JSON.stringify(u.d));for(const x of e.m)if(!x[0]||x[0]===o)x[3]='';
  if(o===A.id){e.q=await A.unter(R.eText(e));fest(e)}else{const s=u.sl[M.findIndex(x=>x[0]===o)],c=NET.conns[s];if(c)an(s,{t:'rg',k:'sig',e,c:M.map(x=>x[0]&&K(x[0])).filter(Boolean)})}}
 function fest(e){const c=R.eintrag(e,jetzt());if(!c||!R.neuer(lies().e[c.r],c))return;D.e[c.r]=c;geaendert();speichere();const kk=c.m.map(x=>K(x[0])).filter(Boolean);streue(kk,[c]);if(typeof RDIENST!=='undefined')RDIENST.schicke(kk,[c])}

 // ---------------------------------------------------------- RAUM. AB: je Platz, was noch hinaus muss. Ein Gast kennt nur den Platz 0 (den Host)
 const AB=new Map(),EIN=[];let uhr=0,arbeit=false;
 const an=(s,o)=>{if(gast())return sendHost(o);const c=NET.conns[s];if(c)LEITUNG.an(c,o)};
 const ziel=s=>{const c=gast()?NET.host:NET.conns[s];if(!c)return null;let a=AB.get(c);if(!a){a={c,s,k:new Map(),e:new Map(),hab:0};AB.set(c,a)}a.s=s;return a};
 const alle=()=>gast()?[0]:host()?Object.keys(NET.conns).filter(s=>NET.conns[s]).map(Number):[];
 // Neues an alle im Raum, ausser an den, von dem es kam
 function streue(kk,ee,von=-1){for(const s of alle())if(s!==von){const a=ziel(s);if(a&&a.hab){for(const k of kk)a.k.set(k.p,k);for(const e of ee)a.e.set(e.r,e)}}}
 // Nur Spieler, die in einem Eintrag vorkommen, und Loeschungen
 const meins=()=>{lies();const k={};for(const e of E())for(const[p]of e.m)if(p&&K(p))k[p]=K(p).t;for(const p in D.k)if(!D.k[p].n)k[p]=D.k[p].t;return{t:'rg',k:'hab',K:k,E:Object.fromEntries(E().map(e=>[e.r,e.v]))}};
 const objekt=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
 function schicke(a){const e=[...a.e.values()].slice(0,STUECK),k=new Map();for(const x of e)for(const[p]of x.m){const c=p&&K(p);if(c)k.set(c.p,c)}for(const c of a.k.values()){if(k.size>=STUECK*4)break;k.set(c.p,c)}if(!k.size&&!e.length)return;for(const x of e)a.e.delete(x.r);for(const p of k.keys())a.k.delete(p);an(a.s,{t:'rg',k:'g',K:[...k.values()],E:e})}
 async function verarbeite(s,d){const a=ziel(s);if(!a)return;
  if(d.k==='hab'){lies();const HK=objekt(d.K),HE=objekt(d.E),M=meins();a.hab=1;for(const p in M.K)if(!(HK[p]>=M.K[p]))a.k.set(K(p).p,K(p));for(const r in M.E)if(!(HE[r]>=M.E[r]))a.e.set(r,D.e[r]);
   if(!d.z)an(s,Object.assign(meins(),{z:1}));return}   // z: Antwort, darauf kommt keine mehr
  if(d.k==='g'){const n=await nimm(d.K,d.E);if(host()&&(n.k.length||n.e.length))streue(n.k,n.e,s);if(n.e.length&&typeof RDIENST!=='undefined')RDIENST.schicke(n.k,n.e.filter(e=>e.m.some(x=>x[0]===A.id)));return}
  if(d.k==='erg'&&gast()){const q=objekt(d.d),sl=Array.isArray(d.sl)?d.sl.map(x=>x|0):[];if(typeof q.r!=='string'||!/^[a-z0-9]{12}$/.test(q.r)||!Array.isArray(q.m)||q.m.length!==sl.length)return;const alt=RU.get(q.r),u=Object.assign(alt||{r:q.r},{d:q,sl,i:sl.indexOf(NET.slot),host:false});merke(u);akt=u;nr++;if(geht())await melde(u);return}
  if(d.k==='ich'&&host()){const u=RU.get(d.r),c=R.karte(d.c,jetzt()),i=u?u.sl.indexOf(s):-1;if(i<0||!c||typeof d.q!=='string')return;const p=R.pid(c.p);if(u.d.m[i][0]||u.d.m.some(x=>x[0]===p)||p===A.id)return;await nimm([c],[]);const w=K(p);if(!w||w.p!==c.p||!w.n||!await A.pruefe(c.p,R.mText(u.r),d.q))return;D.k[p]=K(p)||c;u.d.m[i][0]=p;u.d.m[i][3]=d.q;u.auf=u.auf||40;return}
  // Nur eine Runde unterschreiben, bei der ich selbst dabei war, und nur mit dem Ergebnis, das der Host allen gemeldet hat
  if(d.k==='sig'&&gast()){await nimm(d.c,[]);const e=objekt(d.e),u=RU.get(e.r);if(!u||!A.p||e.o!==A.id||!Array.isArray(e.m)||u.i<0||!e.m[u.i]||e.m[u.i][0]!==A.id||e.l!==u.d.l||e.f!==u.d.f||e.g!==u.d.g)return;const c=R.eintrag(Object.assign({},e,{q:'A'.repeat(86)}),jetzt());if(!c)return;c.q=await A.unter(R.eText(c));if(await R.echt(c,K,A.pruefe)){const a0=ziel(0);if(a0)a0.hab=1;fest(c)}}}
 function kommt(s,d){if(EIN.length<VOLL)EIN.push([s,d])}
 {const h0=onHostData;onHostData=function(s,d){if(d&&d.t==='rg')return kommt(s,d);return h0.apply(this,arguments)}}
 {const g0=onGuestData;onGuestData=function(d){if(d&&d.t==='rg')return kommt(0,d);return g0.apply(this,arguments)}}
 let hallo=0,leit=null;
 const ruhig=()=>scene!=='fight'&&scene!=='waves'&&(scene!=='arena'||!!(Wv&&Wv.phase==='over'));
 // Ein Takt je Spielschritt. Im Kampf nur diese eine Abfrage
 function takt(){if(!ruhig())return;if(ende(Wv))fertigMachen();
  if(sich&&!--sich)speichere();
  for(const u of RU.values())if(u.auf&&!--u.auf)zeichne(u).catch(()=>{});
  if(A.p&&tick%60===0&&NAME.mein()&&(K(A.id)||{}).n!==NAME.mein())karte().catch(()=>{});   // neuer Username: die Karte zieht nach, auch in den alten Eintraegen
  if(NET.role==='none'){if(EIN.length)EIN.length=0;if(AB.size)AB.clear();hallo=0;leit=null;return}
  if(gast()&&NET.host!==leit&&NET.host&&NET.host.open&&geht()){leit=NET.host;hallo=45}   // neu im Raum oder nach einem Aussetzer wieder da
  if(hallo&&!--hallo){ziel(0);sendHost(meins())}
  if(EIN.length&&!arbeit){arbeit=true;const[s,d]=EIN.shift();verarbeite(s,d).catch(()=>{}).then(()=>{arbeit=false})}
  if(++uhr>=ABSTAND){uhr=0;for(const s of alle()){const a=ziel(s);if(a&&(a.k.size||a.e.size)){schicke(a);break}}for(const c of AB.keys())if(!alle().some(s=>(gast()?NET.host:NET.conns[s])===c))AB.delete(c)}}
 {const s0=step;step=function(){const r=s0.apply(this,arguments);try{takt()}catch(e){if(!takt.f){takt.f=1;console.error('RANG',e)}}return r}}

 // ---------------------------------------------------------- FUER DAS BILD
 // VOR DER RANGLISTE: die besten Runden SURVIVAL GEMEINSAM aus der Zaehlung (statistik.js), ausgelesen am 02.01.2027. Die Zaehlung kennt keine Namen, keine Stufe und keine Welt, darum steht hier auch nichts davon.
 // Nur zum Ansehen: ohne Unterschrift, darum nie im Speicher, nie im Raum und nie beim Dienst. Weggelassen: Runden mit uebersprungenen Wellen und die schwaechere von zwei Runden mit denselben Helden kurz nacheinander.
 // [Helden, Welle, Sekunden, Tag seit 1970]
 const ALT=[['VOLTAR',9,655,20816],['RIMOR,VOLTAR',15,1163,20816],['VORGATH,VORGATH,SYLVA',30,2131,20817],['BRAKK,ULRIC,SYLVA',5,246,20817],['SYLVA,MORVAK,BRAKK',3,156,20817]].map(([h,l,z,d],i)=>{const m=h.split(',').map(n=>['',CHARS.findIndex(c=>(c.short||c.name)===n),0,'']);return{r:'alt'+(i+1),alt:1,g:m.length,f:-1,w:-1,l,s:0,b:0,z,d,m,o:'',v:0,q:''}});
 const liste=(g,f=-1)=>{const L=R.liste(E(),K,g,f);if(f>=0)return L;const T=R.tag(jetzt())-R.TAGE,a=ALT.filter(e=>e.g===g&&e.d>=T);return a.length?L.concat(a).sort(R.vgl).slice(0,R.MAX):L};
 // Wo steht diese Runde? {pl Platz, von, neu besser als alles davor, alt bester Eintrag bisher, bis Wellen bis zum naechsten Platz, ziel dieser Platz, ein steht wirklich in der Liste}
 function stelle(d){if(!d)return null;const x=lies().e[d.r];if(x&&x.l>=d.l)d=x;const L=liste(d.g),me=A.id,gr=R.gruppe(d,K),selbe=e=>e.r===d.r||me&&e.m.some(x=>x[0]===me)&&R.gruppe(e,K)===gr,alt=E().filter(e=>e.g===d.g&&e.r!==d.r&&selbe(e)).sort(R.vgl)[0]||null,best=alt&&R.vgl(alt,d)<0?alt:d,an=L.filter(e=>!selbe(e)),vor=an.filter(e=>R.vgl(e,best)<0),pl=vor.length+1,z=vor[pl-2];
  return{pl,von:an.length+1,neu:best===d,alt,best,ziel:pl-1,bis:z?z.l-best.l+1:0,ein:!!lies().e[d.r]}}
 const ich=g=>{const me=A.id;if(!me)return null;const L=liste(g),i=L.findIndex(e=>e.m.some(x=>x[0]===me));return i<0?null:{i,e:L[i],bis:i?L[i-1].l-L[i].l+1:0}};
 // Vom Betreiber im Speicherdienst entfernt: auch hier weg
 function sperre(L){let n=0;for(const k of L)if(typeof k==='string'&&k.length<20&&!R.SPERRE.includes(k)){R.SPERRE.push(k);n++}if(!n)return;lies();for(const p in D.k)if(p!==A.id&&R.SPERRE.includes(p))delete D.k[p];for(const r in D.e)if(R.SPERRE.includes(r)||R.SPERRE.includes(D.e[r].o))delete D.e[r];geaendert()}
 // App gleich nach der Runde zu oder im Hintergrund: was noch auf das Speichern wartet, sofort sichern
 {const rest=()=>{if(sich)speichere()};addEventListener('pagehide',rest);document.addEventListener('visibilitychange',()=>{if(document.hidden)rest()})}
 return{ja,nein,geht,sperre,stand:A.stand,ALT,liste,echte:(g,f=-1)=>R.liste(E(),K,g,f),stelle,ich,karte:K,nimm,zaehlt,lies,speichere,normal,akt:()=>akt&&ende(Wv)?akt:null,runden:RU,takt,get nr(){return nr},get da(){return E().length>0},vergiss(){D=null;nr++}}})();
