// Fallen Thrones - Eingabe, Netzwerk

// ---------------------------------------------------------- EINGABE (Tastatur, Maus, Touch)
const held=new Set(),pressed=new Set(),mouse={x:0,y:0,click:false,moved:false};
const SETS={p1:{l:['KeyA'],r:['KeyD'],up:['KeyW'],block:['KeyS'],light:['KeyF'],heavy:['KeyG'],special:['KeyH'],ult:['KeyJ'],ulti:['KeyR'],dash:['Space','ShiftLeft'],build:['KeyB']},
 p2:{l:['ArrowLeft'],r:['ArrowRight'],up:['ArrowUp'],block:['ArrowDown'],light:['Comma','Numpad1'],heavy:['Period','Numpad2'],special:['Slash','Numpad3'],ult:['ShiftRight','Numpad4'],ulti:['KeyL','Numpad5'],dash:['Numpad0'],build:['KeyN']}};
const BITS=['l','r','block','uh','up','light','heavy','special','ult','lp','rp','dash','build','dp','ulti','hh'],EDGE=['up','light','heavy','special','ult','lp','rp','dash','build','dp','ulti'];   // ulti: Ultimate im 3 gegen 3, hh: schwerer Schlag wird gehalten
const EMASK=BITS.reduce((a,k,i)=>a|(EDGE.includes(k)?1<<i:0),0);
function readKeys(S){const h=a=>a.some(c=>held.has(c)),p=a=>a.some(c=>pressed.has(c));
 const o={l:h(S.l),r:h(S.r),block:h(S.block),uh:h(S.up),up:p(S.up),light:p(S.light),heavy:p(S.heavy),special:p(S.special),ult:p(S.ult),ulti:scene==='arena'&&p(S.ulti),lp:p(S.l),rp:p(S.r),dp:p(S.block),dash:p(S.dash),build:p(S.build),hh:h(S.heavy)};
 o.ax=(o.r?1:0)-(o.l?1:0);o.ay=(o.block?1:0)-(o.uh?1:0);return o}
function mergeIn(...a){const o={};for(const k of BITS)o[k]=a.some(x=>x[k]);o.ax=clamp(a.reduce((s,x)=>s+(x.ax||0),0),-1,1);o.ay=clamp(a.reduce((s,x)=>s+(x.ay||0),0),-1,1);return o}
const toBits=o=>BITS.reduce((a,k,i)=>a|(o[k]?1<<i:0),0);
const fromBits=(h,p)=>{const o={};BITS.forEach((k,i)=>o[k]=EDGE.includes(k)?!!(p&1<<i):!!(h&1<<i));return o};
const anyP=codes=>codes.some(c=>pressed.has(c));
addEventListener('keydown',e=>{audio();if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Slash','Tab'].includes(e.code))e.preventDefault();
 held.add(e.code);if(!e.repeat)pressed.add(e.code);if(e.code==='KeyM'&&!e.repeat)toggleMusic()});
addEventListener('keyup',e=>held.delete(e.code));
addEventListener('blur',()=>{held.clear();TOUCH.stick=null;TOUCH.btn={}});
// Holt das System den Finger weg (Wischen vom Rand, App-Wechsel), kommt manchmal kein pointerup: dann bleibt nichts gedrueckt
for(const a of['visibilitychange','pagehide'])(a==='pagehide'?window:document).addEventListener(a,()=>{held.clear();TOUCH.stick=null;TOUCH.btn={}});
const TOUCH={on:false,stick:null,ox:0,oy:0,x:0,y:0,btn:{},edge:new Set(),prevUp:false};
// Lage des Canvas nur einmal je Ereignis messen: mehrere Listener fragen dasselbe Ereignis ab, und jede Messung zwingt den Browser, das Layout zu pruefen
let cpE=null,cpR=null;function cpos(e){if(e!==cpE||!cpR){cpE=e;cpR=cv.getBoundingClientRect()}const r=cpR;return{x:(e.clientX-r.left)*CW/r.width-OX,y:(e.clientY-r.top)*H/r.height}}
function btnLayout(){
 const R=OX;if(scene==='waves')return[{id:'light',x:438+R,y:228,r:21,l:'ANGRIFF'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'dash',x:398+R,y:203,r:13,l:'DASH'},{id:'ult',x:418+R,y:150,r:13,l:'SPEZ2'},{id:'build',x:352+R,y:252,r:12,l:BM.open?'ZU':'BAUEN'}].concat(BM.open?[[318,236],[310,206],[332,178],[366,164]].map(([x,y],i)=>({id:'b'+i,x:x+R,y,r:12,l:['BOGEN','MOERS.','BEGL.','KASERN'][i],s:TWD[TWK[i]].c+'$'})):[]);
 if(scene==='arena')return[{id:'light',x:438+R,y:228,r:21,l:'ANGRIFF'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'ult',x:418+R,y:148,r:13,l:'SPEZ2'},{id:'dash',x:398+R,y:203,r:13,l:'DASH'},{id:'build',x:352+R,y:252,r:12,l:'ITEM'},{id:'ulti',x:452+R,y:146,r:15,l:'ULTI'}];
 if(scene==='fight')return[{id:'light',x:438+R,y:228,r:21,l:'LEICHT'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'ult',x:398+R,y:200,r:14,l:'ULTI'},{id:'dash',x:355+R,y:222,r:16,l:'DASH'}];return[]}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=cpos(e);mouse.x=p.x;mouse.y=p.y;if(e.pointerType==='touch'){TOUCH.on=true;if(!fullTried){fullTried=true;if(!IOS)goFull()}}
 let used=false;
 const karte=scene==='arena'&&arEvoHit(p);   // Auswahl im 3 gegen 3: der Tipp gehoert der Karte, nicht dem Steuerkreis
 if(!karte&&!exitHit(p)&&e.pointerType==='touch'&&(scene==='fight'||scene==='waves'||scene==='arena')&&!overlayUp()){
  for(const b of btnLayout())if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+6){TOUCH.btn[b.id]=e.pointerId;TOUCH.edge.add(b.id);used=true;break}
  if(!used&&p.x<W*.5&&p.y>50&&TOUCH.stick===null){TOUCH.stick=e.pointerId;TOUCH.ox=p.x;TOUCH.oy=p.y;TOUCH.x=p.x;TOUCH.y=p.y;used=true}}
 if(!used)mouse.click=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{const p=cpos(e);if(e.pointerId===TOUCH.stick){TOUCH.x=p.x;TOUCH.y=p.y;const dx=p.x-TOUCH.ox,dy=p.y-TOUCH.oy,L=Math.hypot(dx,dy),R=30;if(L>R){TOUCH.ox+=dx*(1-R/L);TOUCH.oy+=dy*(1-R/L)}}
 if(e.pointerType!=='touch'){mouse.x=p.x;mouse.y=p.y;mouse.moved=true}});
function pEnd(e){if(e.pointerId===TOUCH.stick)TOUCH.stick=null;for(const k in TOUCH.btn)if(TOUCH.btn[k]===e.pointerId)delete TOUCH.btn[k]}
cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
function readTouch(){const T=TOUCH,o={ax:0,ay:0};if(!T.on)return o;
 if(T.stick!==null){o.ax=clamp((T.x-T.ox)/24,-1,1);o.ay=clamp((T.y-T.oy)/24,-1,1)}
 o.l=o.ax<-.35;o.r=o.ax>.35;o.uh=o.ay<-.55;o.block=o.ay>.6;const up=o.ay<-.55;o.up=up&&!T.prevUp;T.prevUp=up;
 for(const k of['light','heavy','special','ult','ulti','dash','build'])o[k]=T.edge.has(k);for(let i=0;i<4;i++)if(T.edge.has('b'+i))o.bsel=i+1;o.hh=T.btn.heavy!==undefined;
 if(o.dash&&scene==='fight'){o.lp=!o.r;o.rp=!o.l}   // Duell: Knopf mit Richtung vom Steuerkreis, ohne Richtung beide = vom Gegner weg (bufDuel)
 T.edge.clear();return o}
function inputsAll(){const k1=readKeys(SETS.p1),k2=readKeys(SETS.p2),kt=readTouch();return{k1,k2,kt,all:mergeIn(k1,k2,kt)}}
const inR=(x,y,w,h)=>mouse.x>=x&&mouse.x<x+w&&mouse.y>=y&&mouse.y<y+h;
const clickR=(x,y,w,h)=>mouse.click&&inR(x,y,w,h);
let exitArm=0;
const EXX=()=>scene==='waves'?Wv&&!Wv.arena&&(HANDEL.ov()||evoOverlay())?W+OX-44:305:scene==='arena'?298:222;   // in den Wellen bleibt die Mitte oben frei (Boss-Leiste, Koenig auf dem Thron), beim Haendler und bei der Entwicklung auch die Ueberschrift
// Knopf oben: gemalt 44x15, getroffen wird er auch ein gutes Stueck daneben
const EXR=()=>[EXX()-16,0,68,28],exitHit=q=>{const[x,y,w,h]=EXR();return(scene==='waves'||scene==='arena'||scene==='fight')&&!overlayUp()&&q.x>=x&&q.x<x+w&&q.y>=y&&q.y<y+h};
function exitCheck(){if(exitArm>0)exitArm--;if(anyP(['Escape']))return true;if(clickR(...EXR())){if(exitArm>0){exitArm=0;return true}exitArm=180;sfx('tick')}return false}
const EXA=()=>scene==='arena'?[EXX()+5,2,26,16]:[EXX()-4,1,44,15];   // im 3 gegen 3 klein und rechts neben der Punktetafel
function drawExit(){ctx.save();if(scene==='arena'&&!(exitArm>0))ctx.globalAlpha*=.6;btn(...EXA(),'X',exitArm>0);ctx.restore();if(exitArm>0){const x=EXX()+18;ctx.fillStyle='rgba(40,4,8,.94)';ctx.fillRect(x-82,18,164,15);ctx.strokeStyle='#ff6060';ctx.lineWidth=1;ctx.strokeRect(x-81.5,18.5,163,14);txt(NET.role==='none'?'NOCHMAL = VERLASSEN':'NOCHMAL = AUSWAHL',x,22,8,'#ffb0b0','center')}}

// ---------------------------------------------------------- NETZWERK (PeerJS / WebRTC, bis 3 Spieler, im 3 gegen 3 bis 6)
// Plaetze 0 bis 5, Platz 0 ist der Host. Wellen und Duell kennen nur 0 bis 2, erst im 3 gegen 3 gehen 3 bis 5 auf
const PLAETZE=[0,1,2,3,4,5],maxPl=()=>sel&&sel.gm==='arena'?6:3;
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},
 {urls:'turn:eu-0.turn.peerjs.com:3478',username:'peerjs',credential:'peerjsp'},{urls:'turn:us-0.turn.peerjs.com:3478',username:'peerjs',credential:'peerjsp'}]};
const NET={role:'none',peer:null,conns:{},host:null,slot:0,code:'',status:'',rin:{},spect:false,nm:[],weg:{},raus:false};   // nm: Usernamen je Platz (namen.js). weg (Host) und raus (Gast): schon zurueck in der Auswahl, waehrend die Runde weiterlaeuft
let outEv=[],toast=null;
function say(t){toast={t,l:240}}
function genCode(){const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.random()*a.length|0];return s}
// Haengt eine Leitung nach, laesst sie Kampfbilder aus, statt sie anzustauen. Die Ereignisse daraus kommen mit dem naechsten Bild
const STAU=96e3,RUNDE_T=new Set(['st','ws','as','start']);   // RUNDE_T: gehoert zur laufenden Runde, wer schon in der Auswahl ist bekommt es nicht
function sendAll(o){if(o.t==='sel')NET.weg={};for(const s in NET.conns){const c=NET.conns[s];if(!c||!c.open||NET.weg[s]&&RUNDE_T.has(o.t))continue;let m=o;
 if(o.t==='as'){if(c.dataChannel&&c.dataChannel.bufferedAmount>STAU){c.nach=(c.nach||[]).concat(o.e||[]).slice(-60);continue}if(c.nach){m={...o,e:c.nach.concat(o.e||[])};c.nach=null}if(NET.knapp)m=NET.knapp(m,+s)}   // knapp: im SHOWDOWN nur, was dieser Gast gerade sieht
 try{c.send(m)}catch(e){}}}
function sendHost(o){const c=NET.host;if(c&&c.open)try{c.send(o)}catch(e){}else if(c&&o.t!=='in'){(NET.q||(NET.q=[])).push(o)}}
function netReset(){try{for(const s in NET.conns)NET.conns[s].close()}catch(e){}try{NET.host&&NET.host.close()}catch(e){}try{NET.peer&&NET.peer.destroy()}catch(e){}
 Object.assign(NET,{role:'none',peer:null,conns:{},host:null,slot:0,code:'',status:'',rin:{},spect:false,q:[],nm:[],weg:{},raus:false})}
function leaveNet(msg){netReset();scene='menu';G=null;Wv=null;if(msg)say(msg)}
function quitToMenu(){if(NET.role==='host')sendAll({t:'bye'});if(NET.role==='guest')sendHost({t:'bye'});if(NET.role!=='none')leaveNet('');scene='menu';G=null;Wv=null}
// Eine Online-Runde verlassen heisst: zurueck in die Auswahl, der Raum bleibt offen. Erst ZURUECK in der Auswahl trennt die Verbindung
// Der Host nimmt alle mit, denn nur er rechnet die Runde. Geht ein Gast, laeuft sie fuer die anderen weiter (ausRunde), am Ende treffen sich alle in der Auswahl
const inRunde=()=>scene==='fight'||scene==='waves'||scene==='arena'||scene==='stats';
function zurAuswahl(){
 if(NET.role==='host'){sendAll({t:'sel',h:1});openLobby('online',true)}
 else if(NET.role==='guest'){NET.raus=true;sendHost({t:'raus'});openLobby('online',true)}
 else quitToMenu()}
// Host: der Platz spielt nicht mehr mit. 3 gegen 3: ein Bot uebernimmt, Duell: die Runde endet fuer alle
function ausRunde(slot){
 if(scene==='waves'&&Wv&&Wv.P[slot]){Wv.P[slot].gone=true;Wv.P[slot].down=true}
 if(scene==='arena'&&Wv&&Wv.P[slot])Wv.P[slot].bot=true;
 if(scene==='fight'&&G&&G.opp===slot){sendAll({t:'sel'});openLobby('online',true)}}
function hostRoom(){
 netReset();if(typeof Peer==='undefined'){say('Online geht nicht: kein Internet?');return}
 NET.role='host';NET.slot=0;NET.code=genCode();NET.status='Verbinde mit Server...';
 const p=new Peer('davud-'+NET.code,{config:ICE,debug:0});NET.peer=p;
 p.on('open',()=>{NET.status='Raum offen - warte auf Spieler'});
 p.on('connection',c=>{
  const slot=PLAETZE.slice(1,maxPl()).find(s=>!NET.conns[s]),spielt=scene==='fight'||scene==='waves'||scene==='arena'||scene==='stats';
  if(!slot||spielt){const nur3=!spielt&&maxPl()<6?1:0;c.on('open',()=>{try{c.send({t:'full',nur3})}catch(e){}setTimeout(()=>c.close(),400)});return}
  NET.conns[slot]=c;c.pl=slot;   // pl: der Platz, er kann sich beim Moduswechsel aendern (rueckeAuf)
  c.on('open',()=>{const s=c.pl;c.send({t:'welcome',slot:s,code:NET.code});neuerGast(s);sfx('select');djSay('Neuer Gast! Mehr Leute, mehr Party!');broadcastLobby()});
  c.on('data',d=>onHostData(c.pl,d));c.on('close',()=>dropGuest(c.pl,c));c.on('error',()=>dropGuest(c.pl,c))});
 p.on('error',e=>{if(e.type==='unavailable-id'){try{p.destroy()}catch(_){}hostRoom();return}NET.status='Fehler: '+e.type+' (Internet?)'});
 p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
 openLobby('online');ZULETZT.fuelle();broadcastLobby();   // Held und Modus kommen vom Startbild mit
}
// Neuer Gast: ein Held, den noch keiner hat, und das Team mit weniger Spielern
function neuerGast(s){const da=PLAETZE.filter(q=>q!==s&&sel.present[q]),frei=i=>!da.some(q=>sel.c[q]===i);sel.present[s]=true;sel.lock[s]=false;NET.nm[s]='';
 sel.c[s]=frei(s)?s:Math.max(0,CHARS.findIndex((_,i)=>i>2&&HWAHL.da(i)&&frei(i)));sel.pv[s]=mkPrev(sel.c[s]);const rot=da.filter(q=>sel.tm[q]).length;sel.tm[s]=rot<da.length-rot?1:0;sel.du[s]=Math.max(0,[0,1,2].findIndex(t=>da.filter(q=>sel.du[q]===t).length<2))}
function tauschePlatz(a,b){for(const k of['c','lock','pv','tm','du','present','lt','recs','es','eb'])[sel[k][a],sel[k][b]]=[sel[k][b],sel[k][a]];[NET.nm[a],NET.nm[b]]=[NET.nm[b],NET.nm[a]]}
// Vor Wellen und Duell: wer auf Platz 4 bis 6 sitzt, rueckt auf einen freien Platz 2 oder 3
function rueckeAuf(){for(const a of PLAETZE.slice(3)){const c=NET.conns[a],b=[1,2].find(s=>!NET.conns[s]);if(!c||!b)continue;
 delete NET.conns[a];NET.conns[b]=c;c.pl=b;delete NET.rin[a];delete NET.rin[b];tauschePlatz(a,b);if(c.open)try{c.send({t:'platz',slot:b})}catch(e){}}}
function joinRoom(code){
 netReset();if(typeof Peer==='undefined'){say('Online geht nicht: kein Internet?');return}
 NET.role='guest';NET.code=code.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);NET.status='Verbinde mit Server...';scene='joining';
 const p=new Peer({config:ICE,debug:0});NET.peer=p;
 p.on('open',()=>{NET.status='Suche Raum '+NET.code+'...';const c=p.connect('davud-'+NET.code,{reliable:true,serialization:'json'});NET.host=c;
  c.on('open',()=>{NET.status='Verbunden! Lade Lobby...';const q=NET.q||[];NET.q=[];for(const m of q)sendHost(m)});c.on('data',onGuestData);
  c.on('close',()=>{if(NET.role==='guest')leaveNet('Verbindung zum Host verloren')});c.on('error',()=>{if(NET.role==='guest')NET.status='Verbindungsfehler'});
  setTimeout(()=>{if(NET.host===c&&!c.open&&NET.role==='guest')NET.status='Keine Verbindung! VPN aus? Gleiches WLAN?'},12000)});
 p.on('error',e=>{NET.status=e.type==='peer-unavailable'?'Raum '+NET.code+' nicht gefunden!':'Fehler: '+e.type});
}
function dropGuest(slot,c){if(NET.conns[slot]!==c)return;delete NET.conns[slot];delete NET.rin[slot];delete NET.weg[slot];if(!sel)return;sel.present[slot]=false;sel.lock[slot]=false;say(NAME.von(slot)+' hat verlassen');ausRunde(slot);
 broadcastLobby()}
function broadcastLobby(){if(NET.role==='host'&&sel)sendAll({t:'lobby',pr:sel.present,c:sel.c,l:sel.lock,gm:sel.gm,df:sel.diff,am:sel.am,tm:sel.tm,duo:sel.duo?1:0,du:sel.du,eo:sel.evoOn,es:sel.es,eb:sel.eb,ws:sel.wsel,bc:sel.gm==='arena'?WARTE.besetzung().c.slice(0,6):0,v3:sel.v3?1:0,km:typeof KAMN!=='undefined'?KAMN.modus():'n',mp:sel.mp|0,wd:sel.world,rw:sel.rnd?1:0,nm:NAME.alle(),rc:PLAETZE.map(s=>s?sel.recs&&sel.recs[s]||null:REC)})}
function onHostData(slot,d){
 if(d.t==='pick'&&sel&&(scene==='select'||NET.weg[slot])){if(!HWAHL.da(d.c))d.c=0;if(d.l&&!sel.lock[slot]){sel.lt[slot]=tick;if(scene==='select')charSfx(d.c)}sel.c[slot]=d.c;sel.lock[slot]=d.l;if(d.es!=null){sel.es[slot]=d.es;sel.eb[slot]=d.eb}if(d.tm!=null)sel.tm[slot]=d.tm;if(d.du>=0&&d.du<3)sel.du[slot]=d.du|0;if(sel.pv[slot].ci!==d.c)sel.pv[slot]=mkPrev(d.c);broadcastLobby()}
 else if(d.t==='name'){if(sel)NAME.kommt(slot,d.n)}
 else if(d.t==='rec'&&sel){sel.recs[slot]=d.r;broadcastLobby()}
 else if(d.t==='in'){const r=NET.rin[slot]||(NET.rin[slot]={ax:0,ay:0,h:0,p:0});r.ax=d.ax;r.ay=d.ay;r.h=d.h;r.p|=d.p}
 else if(d.t==='up'){if(Wv)chooseUp(slot,d.i)}
 else if(d.t==='bld'){if(Wv&&Wv.P[slot])tryBuild(Wv.P[slot],d.k)}
 else if(d.t==='evo'){if(Wv)chooseEvo(slot,d.i)}
 else if(d.t==='raus'){if(inRunde()&&NET.conns[slot]&&!NET.weg[slot]){NET.weg[slot]=1;delete NET.rin[slot];say(NAME.von(slot)+' ist in der Auswahl');ausRunde(slot)}}
 else if(d.t==='bye'){const c=NET.conns[slot];if(c){dropGuest(slot,c);try{c.close()}catch(e){}}}}
function onGuestData(d){
 if(NET.raus&&RUNDE_T.has(d.t))return;
 if(d.t==='welcome'){NET.slot=d.slot;NET.code=d.code;openLobby('online');NAME.schicke()}
 else if(d.t==='full')leaveNet(d.nur3?'Raum voll. SURVIVAL: bis 4, 3 GEGEN 3: bis 6 Spieler':'Raum ist voll oder Spiel laeuft schon');
 else if(d.t==='platz'){if(sel)tauschePlatz(NET.slot,d.slot);NET.slot=d.slot}
 else if(d.t==='lobby'){if(scene!=='select'&&!(sel&&inRunde()))openLobby('online');const me=NET.slot;NAME.setze(d.nm);for(const s of PLAETZE){if(s===me&&sel.mine>0)continue;if(s===me&&(!sel.dz||sel.c[s]!==d.c[s])){sel.dz=1;sel.desc=d.c[s]}sel.c[s]=d.c[s];if(sel.pv[s].ci!==d.c[s])sel.pv[s]=mkPrev(d.c[s])}
  for(const s of PLAETZE)if(s!==me&&d.l[s]&&!sel.lock[s]){sel.lt[s]=tick;if(scene==='select')charSfx(d.c[s])}
  sel.present=d.pr;sel.lock=d.l.map((v,s)=>s===me&&sel.mine>0?sel.lock[s]:v);sel.gm=d.gm;sel.diff=d.df??1;sel.am=d.am||0;sel.duo=!!d.duo;if(d.tm)for(const s of PLAETZE){if(s===me&&sel.mine>0)continue;sel.tm[s]=d.tm[s];if(d.du)sel.du[s]=d.du[s]}sel.evoOn=!!d.eo;if(d.es)for(const s of PLAETZE){if(s===me&&sel.mine>0)continue;sel.es[s]=d.es[s];sel.eb[s]=d.eb[s]}sel.wsel=!!d.ws;sel.v3=!!d.v3&&typeof K3D!=='undefined';sel.km=d.km;sel.mp=d.mp|0;sel.world=d.wd||0;sel.rnd=!!d.rw;sel.bc=d.bc||null;if(d.rc)sel.recs=d.rc;if(!sel.recSent){sel.recSent=1;sendHost({t:'rec',r:REC})}}
 else if(d.t==='start'){if(d.gm==='duel'){mode='guest';NET.spect=NET.slot!==d.opp;startMatch(d.a,d.b,d.ea,d.eb,d.wd);G.opp=d.opp}else if(d.gm==='arena')startArena(d.cfg);else startWaves(d.c,d.pr,d.df,d.wd)}
 else if(d.t==='st'){if(scene==='fight'||scene==='select')applySnap(d)}
 else if(d.t==='ws'){applyWaveSnap(d)}
 else if(d.t==='as'){applyArenaSnap(d)}
 else if(d.t==='sel'){if(d.h&&!NET.raus&&inRunde())say('Der Host geht zurueck in die Auswahl');NET.raus=false;openLobby('online',true)}
 else if(d.t==='bye')leaveNet('Host hat das Spiel beendet')}
// Tasten merken: der neueste Druck (Reihenfolge = Vorrang bei gleichzeitigen Tasten) bleibt BUFN Bilder gueltig
const BUFN=10,BUFK=['ulti','dash','ult','light','heavy','special'],bufKey=i=>BUFK.find(k=>i[k]);
function remoteIn(slot){const r=NET.rin[slot];if(!r)return{ax:0,ay:0};const o=fromBits(r.h,r.p);o.ax=r.ax||0;o.ay=r.ay||0;r.p=0;return o}
function sendIn(i){const h=toBits(i);sendHost({t:'in',ax:Math.round(i.ax*100)/100,ay:Math.round(i.ay*100)/100,h,p:h&EMASK})}

