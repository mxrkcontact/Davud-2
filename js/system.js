// Fallen Thrones - Sound, Musik, Eingabe, Netzwerk
// ---------------------------------------------------------- SOUND-EFFEKTE
let AC=null,NB=null,MG=null,SG=null;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);
  MG=AC.createGain();MG.gain.value=MUS.on?.5:0;MG.connect(comp);SG=AC.createGain();SG.gain.value=.9;SG.connect(comp);
  const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}
 if(AC&&AC.state!=='running')AC.resume()}
function noiseBuf(){if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
function tone(fr,dur,type='square',vol=.08,slide=0,dl=0){if(!AC)return;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,fr*slide),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(SG);o.start(t);o.stop(t+dur)}
function noise(dur,vol,freq,q=1,dl=0){if(!AC)return;const t=AC.currentTime+dl,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type='bandpass';f.frequency.value=freq;f.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(SG);s.start(t);s.stop(t+dur)}
let sfxCount=0;
function sfx(k){if(!AC||sfxCount>6)return;sfxCount++;switch(k){
 case'swing':noise(.12,.22,1800,.8);break;case'hit':noise(.12,.45,500);tone(120,.1,'square',.07,.5);break;
 case'heavy':noise(.25,.6,250);tone(80,.25,'sawtooth',.11,.4);break;case'block':tone(900,.12,'square',.05,.7);noise(.08,.3,3000,3);break;
 case'ko':tone(200,.9,'sawtooth',.11,.2);noise(.6,.45,200);break;case'magic':tone(300,.35,'sine',.09,3);break;
 case'jump':noise(.08,.15,900);break;case'dash':noise(.15,.28,1200,.6);break;case'tick':tone(660,.05,'square',.04);break;
 case'select':tone(440,.08,'square',.05);tone(880,.15,'square',.045);break;case'round':tone(110,.6,'sawtooth',.09,.8);break;
 case'ult':tone(110,1.2,'sawtooth',.09,.5);tone(165,1.2,'sawtooth',.06,.5);tone(220,1,'square',.04,2);noise(1,.25,400);break;
 case'roar':noise(.9,.55,180,.7);tone(70,.9,'sawtooth',.11,.6);break;case'freeze':tone(1400,.3,'sine',.05,.4);noise(.2,.2,5000,2);break;
 case'zap':tone(1800,.12,'sawtooth',.03,.3);noise(.1,.2,4000,2);break;case'coin':tone(1320,.05,'square',.025);tone(1760,.08,'square',.02);break;
 case'lvl':tone(523,.12,'square',.05);tone(784,.3,'square',.04);tone(1046,.35,'triangle',.04);break;case'build':tone(330,.1,'square',.05);tone(495,.1,'square',.05);tone(660,.2,'square',.045);break;case'wave':tone(98,1.2,'sawtooth',.09,1.5);tone(147,1.2,'sawtooth',.06,1.5);break;}}

// ---------------------------------------------------------- MUSIK (prozedural)
const MUS={on:store.get('davud_music')!=='0',want:'menu',cur:null,next:0,step:0};
const mf=m=>440*Math.pow(2,(m-69)/12);
function mNote(m,t,dur,type,vol,cut=2000,att=.01,det=0){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type=type;o.frequency.value=mf(m);o.detune.value=det;
 f.type='lowpass';f.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,att+.02));o.connect(f).connect(g).connect(MG);o.start(t);o.stop(t+dur+.05)}
function mDrum(t,kind,vol){
 if(kind==='taiko'){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.3);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(g).connect(MG);o.start(t);o.stop(t+.45)}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type=kind==='hat'?'highpass':kind==='snare'?'bandpass':'lowpass';f.frequency.value=kind==='hat'?7000:kind==='snare'?1800:300;
 const d=kind==='hat'?.05:kind==='snare'?.18:.3;g.gain.setValueAtTime(vol*(kind==='hat'?.3:kind==='snare'?.55:.5),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(MG);s.start(t);s.stop(t+d+.02)}
const TR={
 menu:{bpm:72,ch:[[50,53,57],[46,50,53],[48,53,57],[48,52,55],[50,55,58],[50,53,58],[50,53,57],[49,52,57]],
  mel:[69,72,74,72,70,69,65,0,69,72,77,76,74,72,0,67,70,69,67,70,72,74,77,74,74,72,69,72,73,0,69,0],
  play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar];
   if(s===0){for(const n of ch){mNote(n,t,d*16,'sawtooth',.016,700,.7,-7);mNote(n,t,d*16,'sawtooth',.016,700,.7,7)}mNote(ch[0]-12,t,d*16,'triangle',.07,500,.2);mDrum(t,'taiko',.16)}
   if(s===8)mDrum(t,'taiko',.07);
   if(s%2===0){const ar=[0,1,2,3,4,3,2,1],j=ar[(s/2)%8],n=ch[j%3]+12*(j>=3?1:0)+12;mNote(n,t,d*3,'triangle',.032,3000,.005)}
   if(s%4===0){const m=this.mel[bar*4+s/4];if(m)mNote(m,t,d*4.2,'sine',.05,2500,.04)}}},
 battle:{bpm:132,ch:[[50,53,57],[50,53,57],[46,50,53],[48,52,55],[50,53,57],[43,46,50],[46,50,53],[45,49,52]],
  mel:[62,65,69,67,65,64,62,0,70,69,67,65,67,69,72,0,74,72,69,67,70,69,67,65,65,67,70,69,69,0,73,0],
  play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar],root=ch[0];
   if([0,3,6,8,11,14].includes(s))mDrum(t,'taiko',s%8===0?.5:.28);
   if(s===4||s===12)mDrum(t,'snare',.4);
   if(s%2===1)mDrum(t,'hat',.25);
   const os=[0,0,12,0,7,0,12,0];mNote(root-24+os[s%8],t,d*.9,'sawtooth',.045,520,.005);
   if(s===0||s===10)for(const n of ch)mNote(n+12,t,s?d*3:d*6,'sawtooth',.022,1600,.01);
   if(s===0)for(const n of ch)mNote(n+12,t,d*16,'triangle',.02,1200,.3);
   if(s%4===0){const m=this.mel[bar*4+s/4];if(m)mNote(m+12,t,d*3.5,'square',.02,2200,.02)}}}};
function musicTick(){if(!AC||!MG||AC.state!=='running')return;const want=MUS.on?MUS.want:null;if(want!==MUS.cur){MUS.cur=want;MUS.step=0;MUS.next=AC.currentTime+.08}
 if(!MUS.cur)return;const tr=TR[MUS.cur],d=60/tr.bpm/4;if(MUS.next<AC.currentTime-.3)MUS.next=AC.currentTime+.05;
 while(MUS.next<AC.currentTime+.2){tr.play(MUS.step,MUS.next,d);MUS.next+=d;MUS.step++}}
setInterval(musicTick,50);
function toggleMusic(){MUS.on=!MUS.on;store.set('davud_music',MUS.on?'1':'0');if(MG)MG.gain.value=MUS.on?.5:0}

// ---------------------------------------------------------- EINGABE (Tastatur, Maus, Touch)
const held=new Set(),pressed=new Set(),mouse={x:0,y:0,click:false,moved:false};
const SETS={p1:{l:['KeyA'],r:['KeyD'],up:['KeyW'],block:['KeyS'],light:['KeyF'],heavy:['KeyG'],special:['KeyH'],ult:['KeyJ'],ulti:['KeyR'],dash:['Space','ShiftLeft'],build:['KeyB']},
 p2:{l:['ArrowLeft'],r:['ArrowRight'],up:['ArrowUp'],block:['ArrowDown'],light:['Comma','Numpad1'],heavy:['Period','Numpad2'],special:['Slash','Numpad3'],ult:['ShiftRight','Numpad4'],ulti:['KeyL','Numpad5'],dash:['Numpad0'],build:['KeyN']}};
const BITS=['l','r','block','uh','up','light','heavy','special','ult','lp','rp','dash','build','dp','ulti'],EDGE=['up','light','heavy','special','ult','lp','rp','dash','build','dp','ulti'];   // ulti: Ultimate im 3 gegen 3
const EMASK=BITS.reduce((a,k,i)=>a|(EDGE.includes(k)?1<<i:0),0);
function readKeys(S){const h=a=>a.some(c=>held.has(c)),p=a=>a.some(c=>pressed.has(c));
 const o={l:h(S.l),r:h(S.r),block:h(S.block),uh:h(S.up),up:p(S.up),light:p(S.light),heavy:p(S.heavy),special:p(S.special),ult:p(S.ult),ulti:scene==='arena'&&p(S.ulti),lp:p(S.l),rp:p(S.r),dp:p(S.block),dash:p(S.dash),build:p(S.build)};
 o.ax=(o.r?1:0)-(o.l?1:0);o.ay=(o.block?1:0)-(o.uh?1:0);return o}
function mergeIn(...a){const o={};for(const k of BITS)o[k]=a.some(x=>x[k]);o.ax=clamp(a.reduce((s,x)=>s+(x.ax||0),0),-1,1);o.ay=clamp(a.reduce((s,x)=>s+(x.ay||0),0),-1,1);return o}
const toBits=o=>BITS.reduce((a,k,i)=>a|(o[k]?1<<i:0),0);
const fromBits=(h,p)=>{const o={};BITS.forEach((k,i)=>o[k]=EDGE.includes(k)?!!(p&1<<i):!!(h&1<<i));return o};
const anyP=codes=>codes.some(c=>pressed.has(c));
addEventListener('keydown',e=>{audio();if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Slash','Tab'].includes(e.code))e.preventDefault();
 held.add(e.code);if(!e.repeat)pressed.add(e.code);if(e.code==='KeyM'&&!e.repeat)toggleMusic()});
addEventListener('keyup',e=>held.delete(e.code));
addEventListener('blur',()=>{held.clear();TOUCH.stick=null;TOUCH.btn={}});
const TOUCH={on:false,stick:null,ox:0,oy:0,x:0,y:0,btn:{},edge:new Set(),prevUp:false};
function cpos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*CW/r.width-OX,y:(e.clientY-r.top)*H/r.height}}
function btnLayout(){
 const R=OX;if(scene==='waves')return[{id:'light',x:438+R,y:228,r:21,l:'ANGRIFF'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'dash',x:398+R,y:203,r:13,l:'DASH'},{id:'ult',x:418+R,y:150,r:13,l:'SPEZ2'},{id:'build',x:352+R,y:252,r:12,l:BM.open?'ZU':'BAUEN'}].concat(BM.open?[[318,236],[310,206],[332,178],[366,164]].map(([x,y],i)=>({id:'b'+i,x:x+R,y,r:12,l:['BOGEN','MOERS.','BEGL.','KASERN'][i],s:TWD[TWK[i]].c+'$'})):[]);
 if(scene==='arena')return[{id:'light',x:438+R,y:228,r:21,l:'ANGRIFF'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'ult',x:418+R,y:148,r:13,l:'SPEZ2'},{id:'dash',x:398+R,y:203,r:13,l:'DASH'},{id:'build',x:352+R,y:252,r:12,l:'ITEM'},{id:'ulti',x:452+R,y:146,r:15,l:'ULTI'}];
 if(scene==='fight')return[{id:'light',x:438+R,y:228,r:21,l:'LEICHT'},{id:'heavy',x:394+R,y:244,r:14,l:'SCHWER'},{id:'special',x:446+R,y:181,r:15,l:'SPEZIAL'},{id:'ult',x:398+R,y:200,r:14,l:'ULTI'}];return[]}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=cpos(e);mouse.x=p.x;mouse.y=p.y;if(e.pointerType==='touch'){TOUCH.on=true;if(!fullTried){fullTried=true;if(!IOS)goFull()}}
 let used=false;
 if(e.pointerType==='touch'&&scene==='arena'&&arEvoHit(p))used=true;
 if(!used&&e.pointerType==='touch'&&(scene==='fight'||scene==='waves'||scene==='arena')&&!overlayUp()){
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
 for(const k of['light','heavy','special','ult','ulti','dash','build'])o[k]=T.edge.has(k);for(let i=0;i<4;i++)if(T.edge.has('b'+i))o.bsel=i+1;T.edge.clear();return o}
function inputsAll(){const k1=readKeys(SETS.p1),k2=readKeys(SETS.p2),kt=readTouch();return{k1,k2,kt,all:mergeIn(k1,k2,kt)}}
const inR=(x,y,w,h)=>mouse.x>=x&&mouse.x<x+w&&mouse.y>=y&&mouse.y<y+h;
const clickR=(x,y,w,h)=>mouse.click&&inR(x,y,w,h);
let exitArm=0;
function exitCheck(){if(exitArm>0)exitArm--;if(anyP(['Escape']))return true;if(clickR(222,2,36,13)){if(exitArm>0)return true;exitArm=150}return false}
function drawExit(){btn(222,2,36,13,'X',exitArm>0);if(exitArm>0)txt('NOCHMAL = VERLASSEN',W/2,18,8,'#ff9090','center')}

// ---------------------------------------------------------- NETZWERK (PeerJS / WebRTC, bis 3 Spieler)
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},
 {urls:'turn:eu-0.turn.peerjs.com:3478',username:'peerjs',credential:'peerjsp'},{urls:'turn:us-0.turn.peerjs.com:3478',username:'peerjs',credential:'peerjsp'}]};
const NET={role:'none',peer:null,conns:{},host:null,slot:0,code:'',status:'',rin:{},spect:false};
let outEv=[],toast=null;
function say(t){toast={t,l:240}}
function genCode(){const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.random()*a.length|0];return s}
function sendAll(o){for(const s in NET.conns){const c=NET.conns[s];if(c&&c.open)try{c.send(o)}catch(e){}}}
function sendHost(o){const c=NET.host;if(c&&c.open)try{c.send(o)}catch(e){}else if(c&&o.t!=='in'){(NET.q||(NET.q=[])).push(o)}}
function netReset(){try{for(const s in NET.conns)NET.conns[s].close()}catch(e){}try{NET.host&&NET.host.close()}catch(e){}try{NET.peer&&NET.peer.destroy()}catch(e){}
 Object.assign(NET,{role:'none',peer:null,conns:{},host:null,slot:0,code:'',status:'',rin:{},spect:false,q:[]})}
function leaveNet(msg){netReset();scene='menu';G=null;Wv=null;if(msg)say(msg)}
function quitToMenu(){if(NET.role==='host')sendAll({t:'bye'});if(NET.role==='guest')sendHost({t:'bye'});if(NET.role!=='none')leaveNet('');scene='menu';G=null;Wv=null}
function hostRoom(){
 netReset();if(typeof Peer==='undefined'){say('Online geht nicht: kein Internet?');return}
 NET.role='host';NET.slot=0;NET.code=genCode();NET.status='Verbinde mit Server...';
 const p=new Peer('davud-'+NET.code,{config:ICE,debug:0});NET.peer=p;
 p.on('open',()=>{NET.status='Raum offen - warte auf Spieler'});
 p.on('connection',c=>{
  const slot=[1,2].find(s=>!NET.conns[s]);
  if(!slot||scene==='fight'||scene==='waves'||scene==='arena'||scene==='stats'){c.on('open',()=>{try{c.send({t:'full'})}catch(e){}setTimeout(()=>c.close(),400)});return}
  NET.conns[slot]=c;
  c.on('open',()=>{c.send({t:'welcome',slot,code:NET.code});sel.present[slot]=true;sel.lock[slot]=false;sel.c[slot]=[1,2][slot-1]===sel.c[0]?3:slot;sel.pv[slot]=mkPrev(sel.c[slot]);sfx('select');djSay('Neuer Gast! Mehr Leute, mehr Party!');broadcastLobby()});
  c.on('data',d=>onHostData(slot,d));c.on('close',()=>dropGuest(slot,c));c.on('error',()=>dropGuest(slot,c))});
 p.on('error',e=>{if(e.type==='unavailable-id'){try{p.destroy()}catch(_){}hostRoom();return}NET.status='Fehler: '+e.type+' (Internet?)'});
 p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
 openLobby('online');
}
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
function dropGuest(slot,c){if(NET.conns[slot]!==c)return;delete NET.conns[slot];delete NET.rin[slot];if(!sel)return;sel.present[slot]=false;sel.lock[slot]=false;say('Spieler '+(slot+1)+' hat verlassen');
 if(scene==='waves'&&Wv&&Wv.P[slot]){Wv.P[slot].gone=true;Wv.P[slot].down=true}
 if(scene==='arena'&&Wv&&Wv.P[slot])Wv.P[slot].bot=true;
 if(scene==='fight'&&G&&G.opp===slot){sendAll({t:'sel'});openLobby('online',true)}
 broadcastLobby()}
function broadcastLobby(){if(NET.role==='host'&&sel)sendAll({t:'lobby',pr:sel.present,c:sel.c,l:sel.lock,gm:sel.gm,df:sel.diff,am:sel.am,tm:sel.tm,eo:sel.evoOn,es:sel.es,eb:sel.eb,ws:sel.wsel,v3:sel.v3?1:0,mp:sel.mp|0,wd:sel.world,rw:sel.rnd?1:0,rc:[REC,sel.recs?sel.recs[1]:null,sel.recs?sel.recs[2]:null]})}
function onHostData(slot,d){
 if(d.t==='pick'&&sel&&scene==='select'){if(d.l&&!sel.lock[slot]){sel.lt[slot]=tick;charSfx(d.c)}sel.c[slot]=d.c;sel.lock[slot]=d.l;if(d.es!=null){sel.es[slot]=d.es;sel.eb[slot]=d.eb}if(d.tm!=null)sel.tm[slot]=d.tm;if(sel.pv[slot].ci!==d.c)sel.pv[slot]=mkPrev(d.c);broadcastLobby()}
 else if(d.t==='rec'&&sel){sel.recs[slot]=d.r;broadcastLobby()}
 else if(d.t==='in'){const r=NET.rin[slot]||(NET.rin[slot]={ax:0,ay:0,h:0,p:0});r.ax=d.ax;r.ay=d.ay;r.h=d.h;r.p|=d.p}
 else if(d.t==='up'){if(Wv)chooseUp(slot,d.i)}
 else if(d.t==='bld'){if(Wv&&Wv.P[slot])tryBuild(Wv.P[slot],d.k)}
 else if(d.t==='evo'){if(Wv)chooseEvo(slot,d.i)}
 else if(d.t==='bye'){const c=NET.conns[slot];if(c){dropGuest(slot,c);try{c.close()}catch(e){}}}}
function onGuestData(d){
 if(d.t==='welcome'){NET.slot=d.slot;NET.code=d.code;openLobby('online')}
 else if(d.t==='full')leaveNet('Raum ist voll oder Spiel laeuft schon');
 else if(d.t==='lobby'){if(scene!=='select')openLobby('online');const me=NET.slot;for(const s of[0,1,2]){if(s===me&&sel.mine>0)continue;sel.c[s]=d.c[s];if(sel.pv[s].ci!==d.c[s])sel.pv[s]=mkPrev(d.c[s])}
  for(const s of[0,1,2])if(s!==me&&d.l[s]&&!sel.lock[s]){sel.lt[s]=tick;charSfx(d.c[s])}
  sel.present=d.pr;sel.lock=d.l.map((v,s)=>s===me&&sel.mine>0?sel.lock[s]:v);sel.gm=d.gm;sel.diff=d.df??1;sel.am=d.am||0;if(d.tm)for(const s of[0,1,2]){if(s===me&&sel.mine>0)continue;sel.tm[s]=d.tm[s]}sel.evoOn=!!d.eo;if(d.es)for(const s of[0,1,2]){if(s===me&&sel.mine>0)continue;sel.es[s]=d.es[s];sel.eb[s]=d.eb[s]}sel.wsel=!!d.ws;sel.v3=!!d.v3&&typeof K3D!=='undefined';sel.mp=d.mp|0;sel.world=d.wd||0;sel.rnd=!!d.rw;if(d.rc)sel.recs=d.rc;if(!sel.recSent){sel.recSent=1;sendHost({t:'rec',r:REC})}}
 else if(d.t==='start'){if(d.gm==='duel'){mode='guest';NET.spect=NET.slot!==d.opp;startMatch(d.a,d.b,d.ea,d.eb,d.wd)}else if(d.gm==='arena')startArena(d.cfg);else startWaves(d.c,d.pr,d.df,d.wd)}
 else if(d.t==='st'){if(scene==='fight'||scene==='select')applySnap(d)}
 else if(d.t==='ws'){applyWaveSnap(d)}
 else if(d.t==='as'){applyArenaSnap(d)}
 else if(d.t==='sel'){openLobby('online',true)}
 else if(d.t==='bye')leaveNet('Host hat das Spiel beendet')}
// Tasten merken: der neueste Druck (Reihenfolge = Vorrang bei gleichzeitigen Tasten) bleibt BUFN Bilder gueltig
const BUFN=10,BUFK=['ulti','dash','ult','light','heavy','special'],bufKey=i=>BUFK.find(k=>i[k]);
function remoteIn(slot){const r=NET.rin[slot];if(!r)return{ax:0,ay:0};const o=fromBits(r.h,r.p);o.ax=r.ax||0;o.ay=r.ay||0;r.p=0;return o}
function sendIn(i){const h=toBits(i);sendHost({t:'in',ax:Math.round(i.ax*100)/100,ay:Math.round(i.ay*100)/100,h,p:h&EMASK})}

