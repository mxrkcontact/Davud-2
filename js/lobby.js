// Davud 3 - Menues und Lobby / Heldenwahl
// ---------------------------------------------------------- MENUES
let scene='menu',mi=0;
const MENU=['WELLEN-MODUS SOLO','ONLINE-PARTY (1-3)','3 GEGEN 3 (BOTS)','DUELL GEGEN CPU','DUELL 2 SPIELER','STEUERUNG'];
const MBS=[{l:0,j:0,r:0,d:0,br:0,air:0},{l:0,j:0,r:0,d:0,br:0,air:0}];
function choose(i){sfx('select');if(i===0)openLobby('solo');else if(i===1){scene='online';oi=0}else if(i===2)openLobby('bots');else if(i===3)openLobby('cpu');else if(i===4)openLobby('local');else scene='controls'}
const MY=i=>100+i*19;
function stepMenu(){
 if(anyP(['KeyW','ArrowUp'])){mi=(mi+MENU.length-1)%MENU.length;sfx('tick')}if(anyP(['KeyS','ArrowDown'])){mi=(mi+1)%MENU.length;sfx('tick')}
 if(clickR(392,4,84,13)){toggleMusic();return}
 if((TOUCH.on||IOS)&&clickR(4,4,84,13)){goFull();return}
 for(let i=0;i<MENU.length;i++)if(inR(126,MY(i),228,17)){if(mouse.moved&&mi!==i){mi=i;sfx('tick')}if(mouse.click)return choose(i)}
 if(anyP(['Enter','Space','KeyF','Comma']))choose(mi);
}
function menuBeasts(){const t=tick%360,atk=t>200&&t<240;
 lerpBS(MBS[0],{l:atk?1:0,j:atk?1:0,r:0,d:0,br:atk?1:0,air:.3+Math.sin(tick*.02)*.2});lerpBS(MBS[1],{l:0,j:atk?.6:0,r:atk?.7:0,d:0,br:0,air:.2});
 return[{b:CHARS[0].beast,x:80,gy:214,f:1,st:MBS[0],k:1},{b:CHARS[7].beast,x:400,gy:214,f:-1,st:MBS[1],k:1,seed:50}]}
function drawMenu(){
 drawBG(menuBeasts());ctx.fillStyle='rgba(2,14,26,.42)';ctx.fillRect(-OX,0,CW,H);
 drawFighter(ctx,CHARS[1],62,GROUND,1,poseOf({act:'idle',at:tick,ground:true}),1,{shadow:true});
 drawFighter(ctx,CHARS[7],418,GROUND,-1,poseOf({act:'idle',at:tick+40,ground:true}),1,{shadow:true});
 txt('DAVUD 3',W/2,30,24,'#0a3a50','center',null);txt('DAVUD 3',W/2-1,28,24,'#f0d060','center','#5a3a00');
 txt('DAS KOENIGREICH VON ATLANTIS',W/2,62,8,'#9fe8ff','center');
 const br=bestRec();if(br)txt('Rekord: Welle '+br.r.wave+' mit '+CHARS[br.r.ci].short+' ('+DIFF[br.d].n+')',W/2,76,8,'#c8a050','center');
 MENU.forEach((m,i)=>{const s=i===mi;if(s){ctx.fillStyle='rgba(212,169,55,.3)';ctx.fillRect(126,MY(i),228,17)}else{ctx.fillStyle='rgba(2,20,36,.55)';ctx.fillRect(126,MY(i),228,17)}
  txt(m,W/2,MY(i)+5,8,s?'#fff2c0':'#a8c8d4','center')});
 btn(392,4,84,13,MUS.on?'MUSIK AN':'MUSIK AUS',MUS.on);
 txt(IOS&&!STANDALONE?'iPhone Vollbild: Teilen > Zum Home-Bildschirm':'Handy: quer halten  -  PC: Maus / Tastatur',W/2,222,8,'#5a8a9a','center');
 if(TOUCH.on||IOS)btn(4,4,84,13,'VOLLBILD',false);
 if(toast&&toast.l-->0){ctx.fillStyle='rgba(60,10,20,.85)';ctx.fillRect(60,88,360,16);txt(toast.t,W/2,92,8,'#ffb0b0','center')}
}
function stepControls(){if(anyP(['Escape','Enter','Space'])||mouse.click){scene='menu';sfx('tick')}}
function drawControls(){
 drawBG();ctx.fillStyle='rgba(2,12,22,.88)';ctx.fillRect(-OX,0,CW,H);txt('STEUERUNG',W/2,8,16,'#f0d080','center');
 const L=[['WELLEN-MODUS (KOOP)','#9fe8ff'],['WASD laufen   F angriff   G schwer'],['H spezial  J spezial 2  B bauen / Item'],['2x Richtung = Dash   1 2 3 = Upgrade'],
 ['Handy: Joystick links, Tasten rechts','#7a9aaa'],['3 GEGEN 3: R = ULTIMATE (BEI 100%)','#ffd040'],['DUELL','#9fe8ff'],['P1: A/D laufen W springen S blocken'],['    F leicht G schwer H spezial J ulti'],
 ['P2: Pfeile + , . - und RECHTE SHIFT'],['2x vor = SPRINT   2x zurueck = AUSWEICHEN'],[''],['Muenzen fuer Kills -> Bogenschuetzen-Turm','#ffd040'],['Downed? Mitspieler stellt sich daneben','#7dff9a'],['M = Musik an/aus     ESC = Menue','#8a9aa0']];
 L.forEach(([t,c],i)=>txt(t,20,30+i*15,8,c||'#d8e8ee'))}
let oi=0;
function stepOnline(){
 const items=3;if(anyP(['KeyW','ArrowUp'])){oi=(oi+2)%items;sfx('tick')}if(anyP(['KeyS','ArrowDown'])){oi=(oi+1)%items;sfx('tick')}
 let pick=anyP(['Enter','Space','KeyF'])?oi:-1;
 for(let i=0;i<items;i++)if(inR(140,120+i*24,200,18)){if(mouse.moved)oi=i;if(mouse.click)pick=i}
 if(anyP(['Escape']))pick=2;
 if(pick===0){sfx('select');hostRoom()}
 else if(pick===1){sfx('select');const c=prompt('Raum-Code eingeben (4 Zeichen):','');if(c&&c.trim().length>=4)joinRoom(c.trim());held.clear()}
 else if(pick===2){scene='menu';sfx('tick')}}
function drawOnline(){
 drawBG();ctx.fillStyle='rgba(2,12,22,.78)';ctx.fillRect(-OX,0,CW,H);txt('ONLINE-PARTY',W/2,22,16,'#f0d080','center');
 ['Bis zu 3 Spieler - Handy oder PC.','Einer erstellt einen Raum, die anderen','treten mit dem 4-stelligen Code bei.'].forEach((t,i)=>txt(t,W/2,56+i*13,8,'#a8c8d4','center'));
 ['RAUM ERSTELLEN','RAUM BEITRETEN','ZURUECK'].forEach((m,i)=>btn(140,120+i*24,200,18,m,i===oi));
 txt('Tipp: VPN ausschalten!',W/2,206,8,'#ff9a80','center');txt('Alle brauchen kurz Internet fuer den Start.',W/2,220,8,'#6a8a9a','center');
 if(toast&&toast.l-->0)txt(toast.t,W/2,236,8,'#ffb0b0','center')}
function stepJoining(){stepDJ();if(anyP(['Escape'])||clickR(170,200,140,18))leaveNet('');}
function drawJoining(){drawBG();ctx.fillStyle='rgba(2,12,22,.8)';ctx.fillRect(-OX,0,CW,H);txt('BEITRETEN',W/2,40,16,'#f0d080','center');
 txt(NET.code,W/2,80,24,'#fff2c0','center');txt(NET.status,W/2,130,8,'#cfe6ee','center');btn(170,200,140,18,'ABBRECHEN',false);drawDJ(410,240)}

// ---------------------------------------------------------- LOBBY / HELDENWAHL
let sel=null;
const PBS=[0,1,2].map(()=>({l:0,j:0,r:0,d:0,br:0,air:0}));
function mkPrev(ci){return{ci,act:'idle',at:0,mv:null,ground:true,demo:0}}
const mySlot=()=>NET.role==='guest'?NET.slot:0;
function openLobby(ctrl,keep){
 scene='select';G=null;parts=[];texts=[];fxs=[];
 if(keep&&sel&&sel.ctrl===ctrl){sel.lock=[false,false,false];sel.st=0;sel.wsel=false;sel.cpu=0;sel.mine=0;if(NET.role==='host')broadcastLobby();if(NET.role==='guest')sendHost({t:'rec',r:REC});return}
 const c=[0,ctrl==='cpu'?5:1,2];
 sel={ctrl,gm:ctrl==='bots'?'arena':ctrl==='cpu'||ctrl==='local'?'duel':'waves',am:0,tm:[0,1,0],present:[true,ctrl==='cpu'||ctrl==='local',false],c,lock:[false,false,false],pv:c.map(mkPrev),desc:0,st:0,cpu:0,mine:0,diff:1,lt:[0,0,0],recs:[null,null,null],ct:0,world:0,wsel:false,v3:false,mp:0,evoOn:false,es:[0,0,0],eb:[[0,0,0,0],[0,0,0,0],[0,0,0,0]]};
 if(k3an()&&K3D.webgl()&&NET.role!=='guest'){sel.v3=store.get('davud_ar3d')==='1';sel.mp=clamp(+store.get('davud_armp')|0,0,K3D.MAPS.length-1)}
 if(NET.role==='host')broadcastLobby();if(NET.role==='guest')sendHost({t:'rec',r:REC});
}
const PX=i=>6+i*39,NCH=()=>CHARS.length;
function lobbySlots(){return sel.ctrl==='solo'||sel.ctrl==='bots'?[0]:sel.ctrl==='online'?[0,1,2]:[0,1]}
function slotLabel(s){if(sel.ctrl==='cpu')return s?'CPU':'DU';if(sel.ctrl==='local')return'SPIELER '+(s+1);if(sel.ctrl==='solo'||sel.ctrl==='bots')return'DU';return(s===mySlot()?'DU - P':'P')+(s+1)}
function setCur(side,i){if(sel.lock[side]||sel.c[side]===i)return;sel.c[side]=i;sel.ct=tick;sel.pv[side]=mkPrev(i);sel.desc=i;sfx('tick');syncPick(side)}
function lockCur(side,v=true){if(sel.lock[side]===v)return;sel.lock[side]=v;sfx(v?'select':'tick');if(v){const p=sel.pv[side];p.mv=getMove(p.ci,'special');p.act='special';p.at=0;sel.lt[side]=tick;charSfx(sel.c[side]);if(Math.random()<.55)djSay(DJ_LOCK[Math.random()*DJ_LOCK.length|0])}syncPick(side)}
function syncPick(side){if(NET.role==='guest'&&side===NET.slot){sel.mine=20;sendHost({t:'pick',c:sel.c[side],l:sel.lock[side],es:sel.es[side],eb:sel.eb[side],tm:sel.tm[side]})}else if(NET.role==='host')broadcastLobby()}
function canStart(){const pr=[0,1,2].filter(s=>sel.present[s]);if(sel.gm==='duel'&&pr.length!==2)return false;return pr.every(s=>sel.lock[s])}
function arCfg(){const hum=[0,1,2].map(s=>!!sel.present[s]),c=[],tm=[],cnt=[0,0],ffa=AMODES[sel.am].k==='ffa';
 for(let s=0;s<3;s++)if(hum[s]){c[s]=sel.c[s];tm[s]=ffa?s:sel.tm[s];if(!ffa)cnt[tm[s]]++}
 const used=new Set(c.filter(v=>v!=null));
 for(let s=0;s<6;s++){if(s<3&&hum[s])continue;const free=CHARS.map((_,i)=>i).filter(i=>!used.has(i)),ci=free.length?free[Math.random()*free.length|0]:Math.random()*NCH()|0;used.add(ci);c[s]=ci;
  if(ffa)tm[s]=s;else{const t=cnt[0]<=cnt[1]?0:1;tm[s]=t;cnt[t]++}}
 return{am:sel.am,...(sel.v3?{v3:true,mp:sel.mp}:null),wd:sel.world,df:sel.diff,c,tm,hum:[...hum,false,false,false]}}
function doStart(){
 if(sel.gm==='arena'){sel.wsel=false;const cfg=arCfg();if(NET.role==='host')sendAll({t:'start',gm:'arena',cfg});startArena(cfg);return}
 if(sel.gm==='waves'){sel.wsel=false;if(NET.role==='host')sendAll({t:'start',gm:'waves',c:sel.c,pr:sel.present,df:sel.diff,wd:sel.world});startWaves(sel.c,sel.present.slice(),sel.diff,sel.world)}
 else{const opp=sel.ctrl==='online'?[1,2].find(s=>sel.present[s]):1;
  if(sel.evoOn&&sel.ctrl==='cpu'){sel.es[1]=sel.es[0];sel.eb[1]=[0,1,2,3].map(()=>Math.random()*2|0)}
  const ea=sel.evoOn?evoArr(0):null,eb=sel.evoOn?evoArr(opp):null;
  if(NET.role==='host'){sendAll({t:'start',gm:'duel',a:sel.c[0],b:sel.c[opp],opp,ea,eb});mode='host'}else mode=sel.ctrl;
  startMatch(sel.c[0],sel.c[opp],ea,eb);G.opp=opp}}
function backToLobby(){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else if(NET.role==='guest'){}else openLobby(sel?sel.ctrl:'cpu',true)}
function stepPrev(p){p.at++;
 if(p.act==='idle'&&p.at>45){const seq=['light','heavy','special'];p.mv=getMove(p.ci,seq[p.demo++%3]);p.act=p.mv.kind;p.at=0}
 else if(p.mv&&p.at>=p.mv.s+Math.min(p.mv.a,30)+p.mv.r+10){p.act='idle';p.mv=null;p.at=0}}
function shareRoom(){const url=location.origin+location.pathname+'?raum='+NET.code;
 if(navigator.share)navigator.share({title:'Davud 3',text:'Komm in meine Atlantis-Party! Code: '+NET.code,url}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>say('Link kopiert!')).catch(()=>say('Code: '+NET.code));}
// --- Daten fuer die Heldenvorschau
const STATS=[[3,3,3,4],[5,1,4,5],[5,2,4,4],[2,5,1,1],[3,3,5,3],[3,3,4,2],[3,4,3,2],[3,3,4,3],[3,3,5,3],[3,3,4,3],[2,5,3,1],[5,2,4,4]];
const SDESC=['Rammt mit dem Schild nach vorn. Kann nicht unterbrochen werden.','Schockwelle rollt ueber den Boden und wirft Gegner um.',
 'Wirbelt mit der Axt durch alles in Reichweite.','Teleport hinter den Gegner und ein toedlicher Stich.','Wurfspeer aus Eis, der Gegner einfriert.',
 'Beschwoert Skelett-Knechte, die fuer ihn kaempfen.','Rasender Sprint mit vielen Treffern und Lebensraub.','Lichtgeschosse, die ihr Ziel verfolgen.','Mehrere Kugelblitze, die ihr Ziel verfolgen.','Wurzeln brechen aus dem Boden und halten Gegner fest.','Ein Wirbelsturm zieht Gegner mit sich.','Sturmangriff wie ein wilder Stier.'];
const UDESC=['Ein riesiges Geisterschwert faellt vom Himmel auf den Gegner.','Riesensprung: zerschmettert beim Aufprall alles am Boden.',
 'Berserker-Rausch: mehr Schaden, Tempo und Lebensraub.','Unsichtbarer Klingensturm aus allen Richtungen.','Ein Geisterwolf aus Eis ueberrennt und friert ein.',
 'Eine Geisterhand packt den Gegner und raubt Leben.','Eine riesige Blutsichel fegt ueber das ganze Feld.','Drei Lichtsaeulen schlagen vom Himmel ein.','Drei Blitzsaeulen schlagen auf den Gegner ein.','Eine riesige Wurzelhand packt den Gegner.','Eine Sturmsichel fegt ueber das Feld.','Riesensprung: der Boden bebt beim Aufprall.'];
// --- Rekorde (pro Geraet, pro Schwierigkeit)
let REC={};try{REC=JSON.parse(store.get('davud_rec')||'{}')||{}}catch(e){REC={}}
const recTxt=r=>r&&CHARS[r.ci]?'W'+r.wave+' '+CHARS[r.ci].short:'---';
let newRec=false;
function bestRec(){let b=null,bd=-1;for(const d of[0,1,2]){const r=REC[d];if(r&&(!b||r.wave>b.wave||(r.wave===b.wave&&d>bd))){b=r;bd=d}}return b?{r:b,d:bd}:null}
function recFor(s,df){if(s===mySlot())return REC[df];return sel&&sel.recs&&sel.recs[s]?sel.recs[s][df]:null}
function checkRecord(){const o=Wv&&Wv.over;newRec=false;if(!o)return;const row=o.rows.find(r=>r.s===mySlot());if(!row)return;const d=o.df??1,cur=REC[d];
 if(!cur||o.wave>cur.wave||(o.wave===cur.wave&&row.dmg>cur.dmg)){newRec=true;REC[d]={wave:o.wave,ci:row.ci,dmg:row.dmg,w:o.wd||0,date:Date.now()};store.set('davud_rec',JSON.stringify(REC))}}
// --- Auswahl-Sounds pro Held
function charSfx(ci){if(!AC)return;switch(ci){
 case 0:noise(.3,.2,6000,4);tone(392,.18,'sawtooth',.045,0,0);tone(523,.18,'sawtooth',.045,0,.14);tone(659,.55,'sawtooth',.045,0,.28);tone(784,.6,'square',.025,0,.28);break;
 case 1:tone(60,.6,'sine',.22,.5);noise(.5,.6,120,.7);tone(45,.8,'sawtooth',.08,.6,.15);noise(.45,.45,200,.7,.32);tone(55,.5,'sine',.18,.5,.32);break;
 case 2:tone(110,.95,'sawtooth',.07,1.12);tone(165,.95,'sawtooth',.05,1.12);noise(.8,.4,250,.6,.35);tone(82,.8,'square',.04,.7,.4);break;
 case 3:noise(.35,.3,1400,.5);tone(2400,.25,'triangle',.04,.6,.28);noise(.15,.25,7000,3,.28);tone(3200,.25,'sine',.03,.8,.4);noise(.25,.15,900,.6,.55);break;
 case 4:noise(.9,.12,3000,.5);[1568,2093,2637].forEach((f,i)=>tone(f,.5,'sine',.03,0,i*.1));tone(440,.9,'sine',.05,1.6,.35);tone(700,.6,'sine',.03,.65,1.1);break;
 case 5:tone(73,1.4,'sawtooth',.07,.7);tone(110,1.2,'sine',.05,.6,.1);tone(116.5,1.2,'sine',.04,.6,.1);for(let i=0;i<6;i++)noise(.03,.32,2500,5,.45+i*.07);tone(622,.9,'sine',.02,.5,.2);break;
 case 6:noise(.12,.3,6500,4);noise(.12,.3,6500,4,.15);tone(587,.22,'square',.03,0,.28);tone(698,.22,'square',.03,0,.42);tone(880,.7,'sawtooth',.03,.5,.56);break;
 case 8:noise(.2,.3,5000,2);tone(880,.15,'square',.05,.3);tone(1760,.25,'sawtooth',.03,.5,.1);noise(.3,.25,7000,4,.25);tone(220,.6,'square',.03,1.5,.3);break;
 case 9:tone(196,.5,'triangle',.06,.8);noise(.4,.2,300,.5,.1);tone(294,.6,'sine',.04,0,.3);tone(392,.8,'sine',.03,0,.5);break;
 case 10:noise(1,.18,1200,.8);tone(660,.6,'sine',.03,1.5,.2);tone(990,.5,'sine',.025,1.3,.4);break;
 case 11:tone(70,.8,'sawtooth',.1,.6);noise(.7,.5,180,.6);tone(52,.9,'square',.05,.7,.2);break;
 case 7:[523,659,784,1047,1319].forEach((f,i)=>tone(f,.9,'sine',.04,0,i*.09));tone(523,1.5,'triangle',.03);tone(659,1.5,'triangle',.022);tone(784,1.5,'triangle',.022);noise(1.2,.05,9000,1);break;}}
// --- Grundhaltungen fuer die Warte-Buehne
const FINAL=[P({lean:0,fa1:.3,fa2:.15,wa:.02,ba1:.6,ba2:1.5,fl1:.3,bl1:-.3}),P({lean:-.05,fa1:2.5,fa2:4.4,wa:4.0,ba1:-.3,ba2:.3,fl1:.45,bl1:-.45,bl2:-.55}),
 P({lean:-.08,fa1:2.5,fa2:4.3,wa:4.1,ba1:.7,ba2:-.5,fl1:.45,bl1:-.45}),P({hy:5,lean:.3,fa1:1.3,fa2:2.5,wa:2.7,ba1:1.1,ba2:2.7,fl1:.8,fl2:-.2,bl1:-.7,bl2:-1.0}),
 P({fa1:.25,fa2:1.0,wa:3.1,ba1:.9,ba2:1.5,lean:0}),P({lean:-.05,fa1:.6,fa2:2.0,wa:3.05,ba1:.3,ba2:1.2}),
 P({hy:2,lean:.1,fa1:1.25,fa2:2.3,wa:2.3,ba1:1.0,ba2:2.5,fl1:.5,bl1:-.45,bl2:-.6}),P({fa1:.45,fa2:2.5,wa:3.0,ba1:.4,ba2:1.0,fl1:.2,fl2:.05,bl1:-.15,bl2:-.35}),
 P({lean:-.05,fa1:2.3,fa2:3.6,wa:3.4,ba1:.9,ba2:2.2,fl1:.3,bl1:-.3}),P({lean:-.05,fa1:.6,fa2:2.0,wa:3.05,ba1:.3,ba2:1.2}),P({hy:2,lean:.1,fa1:1.25,fa2:2.3,wa:2.3,ba1:1.0,ba2:2.5,fl1:.5,bl1:-.45,bl2:-.6}),P({lean:-.08,fa1:2.5,fa2:4.3,wa:4.1,ba1:.7,ba2:-.5,fl1:.45,bl1:-.45})];
function drawWaitChar(ci,x,y,T,k){const C=CHARS[ci],B=STANCE[ci],E=ease;let pose=FINAL[ci],alpha=1,yo=0,flap=0,ph=0;const br=Math.sin(tick*.07);
 switch(ci){
 case 0:if(T<36)pose=lp(B,RAISE,E(T/36));else if(T<80)pose=RAISE;else pose=lp(RAISE,FINAL[0],E(clamp((T-80)/20,0,1)));
  if(T>28&&T<100){const a=Math.sin((T-28)/72*Math.PI);ctx.save();ctx.globalAlpha=.35*a;ctx.fillStyle='#fff0a0';ctx.fillRect(x-7*k,-10,14*k,y+10);ctx.globalAlpha=.6*a;ctx.fillRect(x-2*k,-10,4*k,y+10);ctx.restore();for(let i=0;i<6;i++)circ(ctx,x+Math.sin(T*.2+i)*14*k,y-60*k+((T*2+i*20)%70),1.2,'#fff6c0')}break;
 case 1:if(T<26)pose=lp(B,H_WIND,E(T/26));else if(T<32)pose=lp(H_WIND,H_HIT,(T-26)/6);else if(T<70)pose=H_HIT;else pose=lp(H_HIT,FINAL[1],E(clamp((T-70)/25,0,1)));
  if(T>=32&&T<62){const q=(T-32)/30;ctx.save();ctx.globalAlpha=1-q;ctx.strokeStyle='#d8b080';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x+12*k,y,10+q*60,(10+q*60)*.25,0,0,7);ctx.stroke();for(let i=0;i<8;i++)rc(ctx,x+12*k+(i-4)*9*q*3,y-Math.sin(q*Math.PI)*(10+i%3*6),3,3,'#6b5236');ctx.restore()}break;
 case 2:if(T<20)pose=lp(B,ROAR,E(T/20));else if(T<75)pose=ROAR;else pose=lp(ROAR,FINAL[2],E(clamp((T-75)/22,0,1)));
  if(T>=16&&T<85){const a=Math.sin((T-16)/69*Math.PI);ctx.save();ctx.globalAlpha=.4*a;const g=ctx.createRadialGradient(x,y-30*k,4,x,y-30*k,46*k);g.addColorStop(0,'#ff2020');g.addColorStop(1,'rgba(255,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-50*k,y-80*k,100*k,90*k);
   ctx.globalAlpha=.7*a;ctx.strokeStyle='#ffb0a0';ctx.lineWidth=2;for(let j=0;j<3;j++){const r=((T*2+j*15)%45)*k;ctx.beginPath();ctx.arc(x+6*k,y-54*k,r,-.9,.9);ctx.stroke()}ctx.restore()}break;
 case 3:{if(T<18)alpha=1-T/18;else if(T<38)alpha=0;else if(T<50)alpha=(T-38)/12;pose=T<38?B:FINAL[3];
  for(const t0 of[0,38]){const q=(T-t0)/26;if(q>=0&&q<1){ctx.save();ctx.globalAlpha=.6*(1-q);for(let i=0;i<7;i++)circ(ctx,x+Math.cos(i*.9)*(8+q*18)*k,y-20*k+Math.sin(i*.9)*(6+q*12)*k-q*10,(3+q*5)*k,'#5b2a8c');ctx.restore()}}break}
 case 4:if(T<28)pose=lp(B,RAISE,E(T/28));else if(T<72)pose=RAISE;else pose=lp(RAISE,FINAL[4],E(clamp((T-72)/22,0,1)));
  if(T>=28&&T<80){const q=(T-28)/52;ctx.save();ctx.globalAlpha=1-q;for(let i=0;i<10;i++){const a=i*.628+q,r=(12+q*44)*k,xx=x+Math.cos(a)*r,yy=y-40*k+Math.sin(a)*r*.6;poly(ctx,[{x:xx,y:yy-4},{x:xx+2,y:yy},{x:xx,y:yy+4},{x:xx-2,y:yy}],'#e0faff')}ctx.restore()}
  for(let i=0;i<6;i++)circ(ctx,x-40*k+((i*37+T*.6)%80)*k,y-70*k+((i*23+T*1.2)%70)*k,1,'rgba(230,248,255,.7)');break;
 case 5:{if(T<24)pose=lp(B,RAISE,E(T/24));else if(T<60)pose=lp(RAISE,CAST,E(clamp((T-24)/10,0,1)));else pose=lp(CAST,FINAL[5],E(clamp((T-60)/20,0,1)));
  const sx=x+26*k,ry=clamp((T-20)/34,0,1);if(T>8){ctx.save();ctx.globalAlpha=T<70?.6:.25;ell(ctx,sx,y,14*k,4*k,'#3ddc84');ctx.restore()}
  if(ry>0){ctx.save();ctx.beginPath();ctx.rect(-OX,0,CW,y+1);ctx.clip();const sp=ry<1?IDLE:lp(IDLE,P({fa1:.9,fa2:1.9,wa:2.3}),.5+.5*Math.sin(tick*.05));drawFighter(ctx,SKEL,sx,y+50*SKEL.scale*k*(1-ry),1,sp,k,{shadow:ry>=1,gy:y});ctx.restore()}break}
 case 6:{if(T<46){pose=Object.assign({},B);pose.wa=1.57+T*.5;pose.fa1=pose.wa;pose.fa2=pose.wa;pose.ba2=pose.wa+3;
   ctx.save();for(let i=0;i<10;i++){const a=i*.628+T*.2,r=(16+T*.3)*k;ctx.globalAlpha=.7*(1-T/46);circ(ctx,x+Math.cos(a)*r,y-26*k+Math.sin(a)*r*.5,1.8,i%2?'#c01020':'#ff5060')}ctx.restore()}
  else pose=lp(B,FINAL[6],E(clamp((T-46)/18,0,1)));break}
 case 7:{if(T<30){yo=-22*E(T/30);flap=1}else if(T<70){yo=-22+Math.sin(T*.15)*2;flap=1}else if(T<95){yo=lerp(-22,-4,E((T-70)/25));flap=lerp(1,.35,(T-70)/25)}else{yo=-4+Math.sin(tick*.06)*1.5;flap=.35}
  pose=T<70?lp(B,RAISE,E(clamp(T/30,0,1))):lp(RAISE,FINAL[7],E(clamp((T-70)/25,0,1)));
  if(T>20&&T<90){const a=Math.sin((T-20)/70*Math.PI);ctx.save();ctx.globalAlpha=.25*a;ctx.fillStyle='#fff8d0';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*6,-10);ctx.lineTo(x+i*6+8,-10);ctx.lineTo(x+i*16+10,y);ctx.lineTo(x+i*16-6,y);ctx.fill()}ctx.restore()}
  if(T>40){ctx.save();ctx.strokeStyle='#ffe080';ctx.lineWidth=1.4;ctx.globalAlpha=Math.min(1,(T-40)/20);ctx.beginPath();ctx.ellipse(x+1.5*k,y+yo*k-62*k,5*k,1.8*k,0,0,7);ctx.stroke();ctx.restore()}break}
 default:{if(T<26)pose=lp(B,RAISE,E(T/26));else if(T<70)pose=RAISE;else pose=lp(RAISE,FINAL[ci]||IDLE,E(clamp((T-70)/22,0,1)));
  if(T>=20&&T<84){const q=(T-20)/64;ctx.save();ctx.globalAlpha=1-q;for(let i=0;i<10;i++){const a=i*.628+q*3,r=(10+q*40)*k;circ(ctx,x+Math.cos(a)*r,y-34*k+Math.sin(a)*r*.6,2,C.pcol||'#fff')}if(ci===8&&T<60&&tick%6<3){ctx.strokeStyle='#bfefff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y-60*k);ctx.lineTo(x+rnd(-14,14),y-90*k);ctx.lineTo(x+rnd(-20,20),-10);ctx.stroke()}if(ci===9)drawRoots(x+16*k,y,Math.sin(q*Math.PI)*1.2);ctx.restore()}break}}
 if(T>100&&ci!==6&&ci!==7){pose=Object.assign({},pose);pose.hy+=br*.8;pose.fa1+=br*.04}
 drawFighter(ctx,C,x,y+yo*k,1,pose,k,{alpha,shadow:true,gy:y,flap})}
// --- Frontalansicht (Held schaut dich an)
function drawHeadFront(c,C,x,y,s,t){const sk=C.skin||'#d8b89c',blink=(t%200)<7;
 const eyes=(dx,col,yy=y)=>{for(const sd of[-1,1]){if(blink)Lp(c,{x:x+sd*dx*s-.8*s,y:yy},{x:x+sd*dx*s+.8*s,y:yy},.7*s,'#222');else rc(c,x+sd*dx*s,yy,1.2*s,1.3*s,col)}};
 const mouth=()=>Lp(c,{x:x-1.1*s,y:y+2.4*s},{x:x+1.1*s,y:y+2.4*s},.6*s,'#7a3a2a');
 switch(C.helm){
 case'greathelm':c.strokeStyle=C.acc;c.lineWidth=2.2*s;c.beginPath();c.moveTo(x,y-5*s);c.quadraticCurveTo(x+1*s,y-12*s,x+5*s,y-11*s);c.stroke();
  rc(c,x,y,10.4*s,11.4*s,OUT);rc(c,x,y,9.4*s,10.4*s,C.col);rc(c,x,y-4.5*s,9.4*s,1.4*s,shade(C.col,.3));rc(c,x,y-.6*s,8*s,1.4*s,'#050505');rc(c,x,y+2.4*s,1*s,4*s,'#050505');eyes(2,'#ff3020',y-.6*s);break;
 case'bucket':rc(c,x,y,12.6*s,12.6*s,OUT);rc(c,x,y,11.6*s,11.6*s,shade(C.col,-.3));rc(c,x,y-1*s,11.6*s,2.2*s,C.col);rc(c,x,y-1*s,8*s,1.2*s,'#200');eyes(2,'#ff8a20',y-1*s);rc(c,x,y+2.6*s,1.1*s,4.5*s,'#0a0a0a');for(const d of[-4,4])circ(c,x+d*s,y-4*s,.8*s,'#bbb');break;
 case'horned':c.strokeStyle='#e0d6b8';c.lineWidth=2.4*s;for(const sd of[-1,1]){c.beginPath();c.moveTo(x+sd*4*s,y-3*s);c.quadraticCurveTo(x+sd*11*s,y-5*s,x+sd*8*s,y-14*s);c.stroke()}
  circ(c,x,y,5.9*s,OUT);circ(c,x,y,5.2*s,C.col);rc(c,x,y+1.4*s,6*s,4*s,'#140f0f');eyes(1.5,'#ff2a2a',y+.4*s);break;
 case'hood':poly(c,[{x:x-6*s,y:y-2*s},{x,y:y-10*s},{x:x+6*s,y:y-2*s}],'#211c2a');circ(c,x,y,6.2*s,OUT);circ(c,x,y,5.6*s,'#211c2a');ell(c,x,y+.8*s,3.8*s,3.4*s,'#050407');eyes(1.4,'#c07bff',y-.1*s);rc(c,x,y+3*s,6*s,2*s,C.acc);break;
 case'nasal':poly(c,[{x:x-3.6*s,y:y+2*s},{x:x+3.6*s,y:y+2*s},{x,y:y+9*s}],'#d0a050');circ(c,x,y,4.4*s,sk);c.fillStyle=C.col;c.beginPath();c.arc(x,y-.6*s,4.9*s,Math.PI,0);c.fill();rc(c,x,y+.8*s,1.1*s,4*s,C.col);eyes(1.7,'#111',y);break;
 case'crown':circ(c,x,y,4.7*s,'#d8cfb0');for(const sd of[-1,1]){circ(c,x+sd*1.7*s,y-.4*s,1.4*s,'#000');circ(c,x+sd*1.7*s,y-.4*s,.7*s,C.acc)}poly(c,[{x:x-.6*s,y:y+1.4*s},{x,y:y+.6*s},{x:x+.6*s,y:y+1.4*s}],'#222');rc(c,x,y+3.2*s,4*s,1.4*s,'#9a927a');
  for(let i=-1;i<=1;i++)poly(c,[{x:x+i*3*s-1.4*s,y:y-3.6*s},{x:x+i*3*s,y:y-(i?8:10)*s},{x:x+i*3*s+1.4*s,y:y-3.6*s}],'#2b2b2b');circ(c,x,y-5*s,.8*s,C.acc);break;
 case'skull':circ(c,x,y,4.2*s,'#d6cfb5');for(const sd of[-1,1]){circ(c,x+sd*1.6*s,y-.4*s,1.1*s,'#000');circ(c,x+sd*1.6*s,y-.4*s,.5*s,'#3ddc84')}rc(c,x,y+3*s,3.5*s,1.2*s,'#9a927a');break;
 case'hair':ell(c,x,y+2.5*s,5.8*s,7.4*s,'#1a0c0c');for(const sd of[-1,1])circ(c,x+sd*5*s,y+9*s,1.4*s,'#c01818');circ(c,x,y,4.3*s,sk);c.fillStyle='#1a0c0c';c.beginPath();c.arc(x,y-.6*s,4.7*s,Math.PI*1.02,Math.PI*1.98);c.fill();
  rc(c,x,y-2.8*s,9*s,.9*s,C.acc);eyes(1.6,'#c01010',y+.2*s);mouth();break;
 case'circlet':ell(c,x,y+4*s,6*s,9.5*s,'#f0ecf8');circ(c,x,y,4.3*s,sk);c.fillStyle='#f0ecf8';c.beginPath();c.arc(x,y-.6*s,4.7*s,Math.PI*1.02,Math.PI*1.98);c.fill();
  rc(c,x,y-2.6*s,9*s,.9*s,'#c8ccd8');circ(c,x,y-2.6*s,.9*s,'#4fa0ff');eyes(1.6,'#113',y+.2*s);mouth();break;
 default:circ(c,x,y,4.4*s,sk);eyes(1.6,'#111',y);mouth()}}
function drawFront(c,C,x,y,k,t,nod=0){
 const s=C.scale*k,B=bodyOf(C),K=C.kit&&KIT[C.kit],pal=K&&K.pal?K.pal(C):null,kit=C.kit||'',sk=C.skin||'#d8b89c',lb=C.leg||C.col,wv=C.wv||C.weapon;
 const arm=pal?pal.au:C.col,hand=pal?pal.af:shade(C.col,-.15),fist=(pal&&pal.hand)||hand,leg=pal?pal.lu:shade(lb,-.05),boot=pal?pal.ll:shade(lb,-.55),foot=(pal&&pal.ft)||shade(lb,-.7),armD=shade(C.col,-.38),armL=shade(C.col,.3);
 const bare=kit==='vorgath'||kit==='ogruk',body=bare?sk:kit==='sylva'?'#4a3420':kit==='zephira'?sk:C.col;
 const LH=B.lu+B.ll,br=Math.sin(t*.08)*.6*s,hipY=y-LH*s,shY=y-(LH+B.T-2)*s+br,hy=y-(LH+B.T+B.nk-1)*s+br+nod*s,sw=B.sw*s,ww=(B.ww+B.belly*.6)*s,hw=B.hw*s;
 c.save();c.lineCap='round';c.lineJoin='round';
 if(C.wings)for(const sd of[-1,1])poly(c,[{x:x+sd*3*s,y:shY},{x:x+sd*16*s,y:shY-12*s},{x:x+sd*22*s,y:shY-6*s},{x:x+sd*19*s,y:shY+8*s},{x:x+sd*12*s,y:shY+14*s},{x:x+sd*5*s,y:shY+8*s}],'#f0f2fa');
 const cp=kit==='ulric'?(C.cape||'#243a55'):kit==='voltar'||kit==='seraphine'?null:C.cape;
 if(cp){c.fillStyle=cp;c.beginPath();c.moveTo(x-sw,shY);c.lineTo(x+sw,shY);c.lineTo(x+sw*1.35,y-7*s);c.lineTo(x-sw*1.35,y-7*s);c.closePath();c.fill()}
 if(kit==='voltar')for(const sd of[-1,1]){Lp(c,{x:x+sd*4*s,y:shY},{x:x+sd*6.5*s,y:shY-11*s},3*s,OUT);Lp(c,{x:x+sd*4*s,y:shY},{x:x+sd*6.5*s,y:shY-11*s},1.7*s,'#b87333');ocirc(c,x+sd*6.5*s,shY-11*s,1.8*s,C.pcol||'#9fe8ff',s)}
 for(const sd of[-1,1]){const kn={x:x+sd*(hw*.55+.6*s),y:y-B.ll*s},ft={x:x+sd*(hw*.55+.8*s),y:y-1.5*s};part(c,{x:x+sd*hw*.52,y:hipY},kn,B.lt*s,leg,s);part(c,kn,ft,B.lf*s,boot,s);ell(c,ft.x+sd*.4*s,y-.5*s,(B.ft+.2)*s,1.6*s,foot)}
 const rh={x:x-sw-1*s,y:hipY+1*s},lh={x:x+sw+1*s,y:hipY+1*s};
 drawWeapon(c,wv,rh,Math.PI,1,s*1.05,C);if(C.weapon==='daggers'||C.weapon==='twin')drawWeapon(c,wv,lh,Math.PI,-1,s,C);
 const wY=(shY+hipY)/2;
 c.beginPath();c.moveTo(x-sw,shY);c.lineTo(x-ww,wY);c.lineTo(x-hw,hipY);c.lineTo(x+hw,hipY);c.lineTo(x+ww,wY);c.lineTo(x+sw,shY);c.closePath();c.fillStyle=body;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3*s;c.stroke();
 if(bare){for(const sd of[-1,1])Lp(c,{x:x+sd*sw*.2,y:shY+3*s},{x:x+sd*sw*.75,y:shY+5.5*s},1.2*s,C.acc);Lp(c,{x:x-sw*.9,y:shY+1*s},{x:x+ww*.9,y:wY+2*s},1.6*s,'#2a1c14')}
 else if(kit==='zephira')poly(c,[{x:x-sw,y:shY},{x:x+sw,y:shY},{x:x+ww*1.1,y:wY-1*s},{x:x-ww*1.1,y:wY-1*s}],C.col);
 else if(kit==='voltar')poly(c,[{x:x-sw*.6,y:shY+3*s},{x:x+sw*.6,y:shY+3*s},{x:x+hw*.9,y:hipY+6*s},{x:x-hw*.9,y:hipY+6*s}],'#6a4428');
 else if(kit==='morvak'){poly(c,[{x:x-ww*.6,y:wY-1*s},{x:x+ww*.6,y:wY-1*s},{x:x+hw*.7,y:hipY+8*s},{x,y:hipY+6*s},{x:x-hw*.7,y:hipY+8*s}],C.acc);rc(c,x,hipY-1*s,1.3*s,7*s,'#eadfc4');rc(c,x,hipY-2*s,4.6*s,1.3*s,'#eadfc4')}
 else if(kit==='malachar'){rc(c,x,shY+7*s,1*s,9*s,'#cfc6a8');for(let i=0;i<3;i++)rc(c,x,shY+4*s+i*2.4*s,(6-i)*s,.8*s,'#cfc6a8')}
 else poly(c,[{x:x-sw*.55,y:shY+2*s},{x:x+sw*.55,y:shY+2*s},{x:x+ww*.5,y:wY+1*s},{x:x-ww*.5,y:wY+1*s}],armL);
 Lp(c,{x:x-hw,y:hipY-1.5*s},{x:x+hw,y:hipY-1.5*s},2.2*s,bare||kit==='sylva'?'#3a2414':C.acc);
 if(kit==='malachar')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*2,y:y-1*s},{x:x+hw*.9,y:y-3*s},{x,y:y-.5*s},{x:x-hw*.9,y:y-3*s},{x:x-hw*2,y:y-1*s}],shade(C.col,-.12));
 else if(kit==='sylva')for(let i=0;i<5;i++){const lx=x-hw+i*hw*.5;poly(c,[{x:lx-2*s,y:hipY},{x:lx+2*s,y:hipY},{x:lx,y:hipY+(8+(i%2)*2)*s}],i%2?C.col:shade(C.col,-.15))}
 else if(kit==='seraphine')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*1.5,y:hipY+12*s},{x,y:hipY+9*s},{x:x-hw*1.5,y:hipY+12*s}],'#f6f7fb');
 else if(bare||kit==='brakk')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*.9,y:hipY+7*s},{x,y:hipY+9*s},{x:x-hw*.9,y:hipY+7*s}],kit==='vorgath'?C.acc:shade(lb,-.2));
 else if(C.sex==='f'||C.helm==='greathelm'||C.helm==='crown')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*1.2,y:hipY+6*s},{x:x-hw*1.2,y:hipY+6*s}],kit==='zephira'?C.acc:armD);
 for(const[sd,hd]of[[-1,rh],[1,lh]]){const el={x:x+sd*(sw+1.5*s),y:shY+B.au*s};part(c,{x:x+sd*(sw-1*s),y:shY+1*s},el,B.at*s,arm,s);part(c,el,hd,B.af*s,hand,s);
  if(kit==='voltar'){part(c,mix(el,hd,.2),hd,6.2*s,'#8a94a2',s);ocirc(c,hd.x,hd.y,3.5*s,'#8a94a2',s);circ(c,hd.x-.8*s,hd.y-1*s,1.3*s,'#d4dce6')}else ocirc(c,hd.x,hd.y,B.af*.5*s,fist,s)}
 if(C.shield)drawShield(c,C,{x:lh.x+1*s,y:lh.y-3*s},1,s*1.05,null);
 if(C.fur||kit==='ulric')for(let i=0;i<7;i++)circ(c,x-sw+i*sw/3,shY-1*s,2.4*s,kit==='ulric'?'#9aa2ac':'#3b2a1e');
 for(const sd of[-1,1]){ocirc(c,x+sd*sw,shY,C.pa*1.05*s,armD,s);circ(c,x+sd*sw,shY-.5*s,C.pa*.7*s,armL);if(C.spikes)poly(c,[{x:x+sd*sw-1.2*s,y:shY-C.pa*.6*s},{x:x+sd*sw,y:shY-(C.pa+3.5)*s},{x:x+sd*sw+1.2*s,y:shY-C.pa*.6*s}],'#aaa')}
 if(kit!=='brakk')part(c,{x,y:shY},{x,y:hy+3*s},2.6*s,sk,s);
 if(KITF[kit]){c.save();c.translate(x,hy);c.scale(s,s);KITF[kit](c,C,(t%200)<7);c.restore()}
 else{ocirc(c,x,hy,4.7*s,sk,s);drawHeadFront(c,C,x,hy,s*1.1,t)}
 c.restore()}
// --- Lobby
const pickerSide=()=>sel.ctrl==='local'?(sel.lock[0]?1:0):mySlot();
const stageMode=()=>sel.ctrl==='local'?sel.lock[0]&&sel.lock[1]:sel.lock[mySlot()];
function stepSelect(){
 if(sel.mine>0)sel.mine--;stepDJ();
 sel.pv.forEach(stepPrev);if(!sel.dpv||sel.dpv.ci!==sel.desc)sel.dpv=mkPrev(sel.desc);stepPrev(sel.dpv);
 const me=mySlot(),online=sel.ctrl==='online';
 if(sel.wsel){stepWorlds(online);if(toast&&toast.l>0)toast.l--;return}
 const ctl=sel.ctrl==='local'?[[0,'p1'],[1,'p2']]:[[me,'p1'],[me,'p2']];
 for(const[side,set]of ctl){const nav=set==='p1'?['KeyA','KeyD']:['ArrowLeft','ArrowRight'];
  if(anyP([nav[0]]))setCur(side,(sel.c[side]+NCH()-1)%NCH());if(anyP([nav[1]]))setCur(side,(sel.c[side]+1)%NCH());
  const ok=set==='p1'?['KeyF','Space']:['Comma','Numpad1'];if(sel.ctrl!=='local')ok.push('Enter');else if(set==='p2')ok.push('Enter');
  if(anyP(ok)){if(!sel.lock[side])lockCur(side);else if(online&&NET.role==='host'&&side===0&&canStart())goStart()}}
 const mside=pickerSide();stepEvoPick(mside);stepArenaPick(mside);
 for(let i=0;i<NCH();i++){if(inR(PX(i),16,37,42)){if(mouse.moved&&!sel.lock[mside])sel.desc=i;if(mouse.click){if(sel.c[mside]===i&&!sel.lock[mside])lockCur(mside);else{setCur(mside,i);sel.desc=i}}}}
 if(clickR(6,250,80,16)||anyP(['Escape'])){if(online){quitToMenu();return}
  if(sel.lock[1]&&sel.ctrl==='local')lockCur(1,false);else if(sel.lock[0])sel.lock=[false,false,false];else{scene='menu';return}}
 if(online&&NET.role==='host'&&clickR(92,250,110,16)){sel.gm={waves:'duel',duel:'arena',arena:'waves'}[sel.gm];sfx('tick');broadcastLobby()}
 if(sel.gm==='waves'&&(sel.ctrl==='solo'||NET.role==='host')&&(clickR(online?208:150,250,180,16)||anyP(['KeyQ']))){sel.diff=(sel.diff+1)%3;sfx('tick');broadcastLobby();if(sel.diff===2)djSay('Albtraum-Modus? Mutig. Ich hol Popcorn.')}
 if(sel.gm==='duel'&&(!online||NET.role==='host')&&(clickR(online?208:150,250,180,16)||anyP(['KeyQ']))){sel.evoOn=!sel.evoOn;if(sel.evoOn&&sel.es.every(v=>!v))sel.es=[2,2,2];sfx('tick');broadcastLobby();if(sel.evoOn)djSay('Entwicklungen im Duell? Jetzt wird es wild.')}
 if(online&&clickR(306,1,48,12))shareRoom();
 if(clickR(394,250,80,16)){
  if(online&&NET.role==='host'&&sel.lock[0]){if(canStart())goStart();else say(sel.gm==='duel'?'Duell braucht genau 2 Spieler':'Alle muessen BEREIT sein')}
  else if(sel.ctrl==='local'){if(!sel.lock[0])lockCur(0);else if(!sel.lock[1])lockCur(1)}
  else lockCur(me,!sel.lock[me])}
 if(sel.ctrl==='cpu'&&sel.lock[0]&&!sel.lock[1]){sel.cpu++;if(sel.cpu%4===0){const i=Math.random()*NCH()|0;if(i!==sel.c[1]){sel.c[1]=i;sel.pv[1]=mkPrev(i);sfx('tick')}}if(sel.cpu>40)lockCur(1)}
 if(!online&&lobbySlots().every(s=>sel.lock[s])){if(++sel.st>(sel.gm!=='duel'?70:150)){sel.st=0;goStart()}}else sel.st=0;
 if(toast&&toast.l>0)toast.l--;
}
const evoArr=side=>[0,1,2,3].map(t=>t<sel.es[side]?sel.eb[side][t]:-1);
const EVB={x:154,sy:191,lab:['BASIS','LV5','LV10','LV17','LV23']};
const evoWidget=(ci,side)=>sel.gm==='duel'&&sel.evoOn&&ci===sel.c[side];
function stepEvoPick(side){const ci=sel.c[side];if(!evoWidget(sel.desc,side)||sel.lock[side])return;let ch=false;
 for(let i=0;i<5;i++)if(clickR(EVB.x+36+i*56,EVB.sy-1,52,13)){sel.es[side]=i;ch=true}
 for(let t=0;t<sel.es[side];t++)if(clickR(EVB.x+(t%2)*158,207+(t>>1)*17,152,14)){sel.eb[side][t]^=1;ch=true}
 if(anyP(['KeyE'])){sel.es[side]=(sel.es[side]+1)%5;ch=true}
 if(ch){sfx('tick');sel.dpv=null;syncPick(side)}}
function drawEvoPick(ci,side){const x=EVB.x,es=sel.es[side];txt('FORM',x,EVB.sy+2,8,'#c080ff');
 for(let i=0;i<5;i++){const bx=x+36+i*56,on=i===es;ctx.fillStyle=on?'#6a3aa0':'#1a1430';ctx.fillRect(bx,EVB.sy-1,52,13);ctx.strokeStyle=on?'#e0c0ff':'#4a3a6a';ctx.strokeRect(bx+.5,EVB.sy-.5,51,12);txt(EVB.lab[i],bx+26,EVB.sy+2,8,on?'#fff':'#9a8ab8','center')}
 if(!es){txt('Normale Form ohne Entwicklung',x,212,8,'#7a6a9a');txt('Hoehere Form = mehr Leben und Schaden',x,226,8,'#7a6a9a');return}
 for(let t=0;t<es;t++){const bx=x+(t%2)*158,by=207+(t>>1)*17,E=EVO[ci][t][sel.eb[side][t]],gc=E.look.glow||E.look.wg||'#c080ff';
  ctx.fillStyle='#120c22';ctx.fillRect(bx,by,152,14);ctx.strokeStyle=gc;ctx.strokeRect(bx+.5,by+.5,151,13);
  txt(EVB.lab[t+1],bx+4,by+3,8,'#9a8ab8');txt(E.n,bx+40,by+3,8,'#fff');txt('<>',bx+148,by+3,8,gc,'right')}}
const ARO=[192,206,220,234];
function arCan(){return sel.ctrl!=='online'||NET.role==='host'}
// 3D-Ansicht: waehlbar, wenn freigegeben (K3D.an); Gaeste sehen die Wahl des Hosts auch ohne Freigabe
function k3an(){return typeof K3D!=='undefined'&&K3D.an()}
const ar3Rows=()=>k3an()||sel.v3;
// Reihen der 3D-Fassung: y, x, Breite (zwei halbe Spalten teilen sich eine Zeile)
const AR3={am:[190,154,314],tm:[212,154,155],df:[212,313,155],v3:[223,154,155],gq:[223,313,155],mp:[234,154,314]};
function stepArena3D(side){let ch=0;const hit=(k,code)=>{const[y,x,w]=AR3[k];return clickR(x,y-1,w,11)||anyP([code])},can=arCan();
 if(can&&hit('am','KeyQ')){sel.am=(sel.am+1)%3;ch=1}
 if(AMODES[sel.am].k!=='ffa'&&hit('tm','KeyT')){sel.tm[side]^=1;ch=1;syncPick(side)}
 if(can&&hit('df','KeyE')){sel.diff=(sel.diff+1)%3;ch=1}
 if(can&&hit('v3','KeyV')){if(!sel.v3&&!K3D.webgl())say('3D geht auf diesem Geraet nicht');else{sel.v3=!sel.v3;store.set('davud_ar3d',sel.v3?'1':'0');ch=1}}
 if(sel.v3&&can&&hit('mp','KeyK')){sel.mp=(sel.mp+1)%K3D.MAPS.length;store.set('davud_armp',String(sel.mp));ch=1}
 if(sel.v3&&hit('gq','KeyG')){K3D.setQuality(K3D.quality()?0:1);sfx('tick')}
 if(ch){sfx('tick');broadcastLobby()}}
function drawArena3D(side){const M=AMODES[sel.am],ffa=M.k==='ffa',can=arCan(),q=K3D.quality();
 const row=(k,code,l,v,c,on,vx)=>{const[y,x,w]=AR3[k];ctx.fillStyle=on?'#10283a':'#0a1a26';ctx.fillRect(x,y-1,w,10);txt(l,x+4,y,8,'#8aa8b4');txt(v,x+vx,y,8,c);if(on)txt(TOUCH.on?'<>':'['+code+']',x+w-3,y,8,'#5a7a8a','right')};
 row('am','Q','SPIELMODUS',M.n,'#f0d080',can,92);txt(sel.v3?K3D.MAPS[sel.mp].d:M.d,158,202,6,'#9ab8c4');
 if(ffa)row('tm','T','TEAM','KEINS','#7a9aaa',false,44);else row('tm','T','TEAM',TNM[sel.tm[side]],TCOL[sel.tm[side]],true,44);
 row('df','E','BOTS',DIFF[sel.diff].n,DIFF[sel.diff].c,can,44);
 row('v3','V','ANSICHT',sel.v3?'3D':'2D',sel.v3?'#7dff9a':'#fff',can,68);
 if(sel.v3){row('gq','G','GRAFIK',q?'HOCH':'NIEDRIG','#9fe8ff',true,60);row('mp','K','KARTE',K3D.MAPS[sel.mp].n,'#f0d080',can,92)}}
function stepArenaPick(side){if(sel.gm!=='arena')return;if(sel.v3&&!sel.pre3&&typeof A3D!=='undefined'&&A3D.preload){sel.pre3=1;A3D.preload()}
 if(sel.lock[side]||sel.wsel)return;if(ar3Rows())return stepArena3D(side);let ch=0;const x=154;
 if(arCan()&&(clickR(x,ARO[0]-2,314,12)||anyP(['KeyQ']))){sel.am=(sel.am+1)%3;ch=1}
 if(AMODES[sel.am].k!=='ffa'&&(clickR(x,ARO[2]-2,314,12)||anyP(['KeyT']))){sel.tm[side]^=1;ch=1;syncPick(side)}
 if(arCan()&&(clickR(x,ARO[3]-2,314,12)||anyP(['KeyE']))){sel.diff=(sel.diff+1)%3;ch=1}
 if(ch){sfx('tick');broadcastLobby()}}
function drawArenaOpts(side){if(ar3Rows())return drawArena3D(side);const x=154,R=468,M=AMODES[sel.am],ffa=M.k==='ffa',can=arCan();
 const row=(y,l,v,c,on)=>{ctx.fillStyle=on?'#10283a':'#0a1a26';ctx.fillRect(x,y-2,R-x,12);txt(l,x+4,y,8,'#8aa8b4');txt(v,x+96,y,8,c);if(on)txt('<>',R-4,y,8,'#5a7a8a','right')};
 row(ARO[0],'SPIELMODUS',M.n,'#f0d080',can);txt(M.d,x+4,ARO[1],8,'#9ab8c4');
 if(ffa)txt('Alle 6 Helden kaempfen gegeneinander',x+4,ARO[2],8,'#7a9aaa');else row(ARO[2],'DEIN TEAM',TNM[sel.tm[side]],TCOL[sel.tm[side]],true);
 row(ARO[3],'BOTS',DIFF[sel.diff].n,DIFF[sel.diff].c,can)}
function statBars(x,y,vals,col){['KRAFT','TEMPO','REICHW.','RUESTG.'].forEach((l,j)=>{const xx=x+(j%2)*164,yy=y+(j>>1)*11;txt(l,xx,yy,8,'#8aa8b4');for(let b=0;b<5;b++){ctx.fillStyle=b<vals[j]?col:'#1a2a34';ctx.fillRect(xx+66+b*11,yy,9,7)}})}
function drawDetail(ci,side){const C=CHARS[ci],p=sel.dpv,col=PCOL[side];
 ctx.fillStyle='rgba(2,16,28,.78)';ctx.fillRect(4,62,472,184);ctx.strokeStyle='#1f4a5a';ctx.strokeRect(4.5,62.5,471,183);
 ctx.fillStyle='rgba(95,232,255,.05)';ctx.fillRect(5,63,138,182);ctx.fillStyle='#1f4a5a';ctx.fillRect(143,63,1,182);
 const g=ctx.createRadialGradient(74,200,6,74,200,70);g.addColorStop(0,'rgba(95,232,255,.2)');g.addColorStop(1,'rgba(95,232,255,0)');ctx.fillStyle=g;ctx.fillRect(5,110,138,135);
 txt(slotLabel(side),74,68,8,col,'center');
 const EW=evoWidget(ci,side),PC=EW?lookC(ci,evoArr(side)):C;
 if(p){ctx.save();ctx.beginPath();ctx.rect(5,63,138,182);ctx.clip();drawFighter(ctx,PC,68,234,1,poseOf(p),1.42,{shadow:true,gy:234,trail:TRAIL.sel||(TRAIL.sel=[]),atk:isAtk(p),flap:C.fly&&p.act!=='idle'?1:0});ctx.restore()}
 const x=154,R=468,line=y=>{ctx.fillStyle='#1f4a5a';ctx.fillRect(x,y,R-x,1)};
 txt(C.name,x,68,16,'#f0d080');if(EW&&sel.es[side])txt('LEBEN '+Math.round(C.hp*(1+.1*sel.es[side]))+'  SCHADEN +'+sel.es[side]*8+'%',R,72,8,'#7dff9a','right');else txt('LEBEN '+C.hp,R,72,8,'#ff9aa0','right');
 txt(C.title,x,88,8,'#ffffff');txt(C.origin,R,88,8,'#7a9aaa','right');
 line(101);
 ['KRAFT','TEMPO','REICHWEITE','RUESTUNG'].forEach((l,j)=>{const xx=x+(j%2)*160,yy=108+(j>>1)*14;txt(l,xx,yy,8,'#8aa8b4');
  for(let b=0;b<5;b++){ctx.fillStyle=b<STATS[ci][j]?col:'#1a2a34';ctx.fillRect(xx+88+b*12,yy,10,7)}});
 line(135);
 [['SPEZIAL','#2a7ab0',C.sname.toUpperCase()],sel.gm==='duel'?['ULTI','#b06a10',C.uname]:['SPEZ 2','#7a40b0',S2[ci].n],['PASSIV','#2a8a60',C.passive.toUpperCase()]].forEach(([tag,tc,name],j)=>{const yy=142+j*15;
  ctx.fillStyle=tc;ctx.fillRect(x,yy-2,62,12);txt(tag,x+31,yy,8,'#fff','center',null);txt(name,x+70,yy,8,'#fff')});
 line(187);
 if(sel.gm==='arena')drawArenaOpts(side);else if(EW)drawEvoPick(ci,side);else wrap(C.lore,39).slice(0,5).forEach((l,i)=>txt(l,x,195+i*10,8,'#8aa4b0'))}
function drawStage(){const slots=lobbySlots().filter(s=>sel.present[s]),n=slots.length,xs=n===1?[180]:n===2?[110,270]:[70,185,300],gy=202,k=n===3?1.15:1.32;
 ctx.fillStyle='rgba(2,16,28,.6)';ctx.fillRect(4,62,472,184);ctx.strokeStyle='#1f4a5a';ctx.strokeRect(4.5,62.5,471,183);
 const g=ctx.createRadialGradient(220,gy,10,220,gy,220);g.addColorStop(0,'rgba(95,232,255,.16)');g.addColorStop(1,'rgba(95,232,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(220,gy+2,215,22,0,0,7);ctx.fill();
 if(sel.ctrl==='online'&&n<3)txt('Warte auf weitere Spieler  -  CODE '+NET.code,W/2,68,8,'#9fe8ff','center');
 else txt(sel.ctrl==='online'?(NET.role==='host'?'Alle da! Tippe START':'Warte auf den Host...'):'Gleich geht es los...',W/2,68,8,'#9fe8ff','center');
 slots.forEach((s,i)=>{const x=xs[i],ci=sel.c[s];ell(ctx,x,gy+1,26,5,'rgba(255,215,120,.15)');
  if(sel.lock[s])drawWaitChar(ci,x,gy,tick-(sel.lt[s]||0),k);else{ctx.save();ctx.globalAlpha=.4;drawFighter(ctx,CHARS[ci],x,gy,1,poseOf({act:'idle',at:tick,ground:true,ci}),k,{});ctx.restore()}
  txt(slotLabel(s),x,gy+6,8,PCOL[s],'center');txt(CHARS[ci].short,x,gy+16,8,'#fff','center');
  txt(sel.lock[s]?'BEREIT!':'WAEHLT...',x,gy+26,8,sel.lock[s]?'#f0d080':'#7a9aaa','center');
  if(sel.gm==='waves')txt('REKORD '+recTxt(recFor(s,sel.diff)),x,gy+35,8,'#ffd040','center');
  else if(sel.gm==='arena'&&AMODES[sel.am].k!=='ffa')txt('TEAM '+TNM[sel.tm[s]],x,gy+35,8,TCOL[sel.tm[s]],'center');
  else if(sel.evoOn&&sel.es[s])txt(EVO[ci][sel.es[s]-1][sel.eb[s][sel.es[s]-1]].n,x,gy+35,8,'#c080ff','center')});
 drawDJ(430,gy)}
function drawSelect(){
 drawBG();ctx.fillStyle='rgba(2,12,22,.62)';ctx.fillRect(-OX,0,CW,H);
 const online=sel.ctrl==='online',me=mySlot(),ps=pickerSide();
 const title={bots:'3 GEGEN 3 - GEGEN BOTS',solo:'WELLEN-MODUS - SOLO',cpu:'DUELL - GEGEN CPU',local:'DUELL - 2 SPIELER',online:'ONLINE-LOBBY'}[sel.ctrl];
 txt(title,6,3,8,'#f0d080');
 if(online){txt('CODE: '+NET.code,300,3,8,'#fff2c0','right');btn(306,1,48,12,'TEILEN',false);txt({waves:'WELLEN',duel:'DUELL',arena:'3 GEGEN 3'}[sel.gm],112,3,8,'#9fe8ff')}
 if(sel.gm==='waves'&&!online){const r=REC[sel.diff];txt('REKORD '+DIFF[sel.diff].n+': '+recTxt(r),474,3,8,'#ffd040','right')}
 for(let i=0;i<NCH();i++){const x=PX(i),y=16,C=CHARS[i],front=i===sel.c[ps];const g=ctx.createLinearGradient(0,y,0,y+42);g.addColorStop(0,front?'#1a5a74':'#0e3a50');g.addColorStop(1,'#04121c');ctx.fillStyle=g;ctx.fillRect(x,y,37,42);
  ctx.save();ctx.beginPath();ctx.rect(x,y,37,42);ctx.clip();const k=.95,gy=y+5+50*C.scale*k;
  if(front){const nod=Math.sin(clamp((tick-(sel.ct||0))/18,0,1)*Math.PI)*1.6;drawFront(ctx,C,x+18.5,gy,k,tick,nod)}else drawFighter(ctx,C,x+18.5,gy,1,IDLE,k);ctx.restore();
  ctx.strokeStyle=i===sel.desc?'#9fe8ff':'#2a5a6a';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,36,41);
  lobbySlots().forEach((s,j)=>{if(!sel.present[s]||sel.c[s]!==i)return;ctx.strokeStyle=PCOL[s];ctx.lineWidth=2;const o=j*2;ctx.strokeRect(x+1+o,y+1+o,35-o*2,40-o*2);
   if(lobbySlots().length>1)txt('P'+(s+1)+(sel.lock[s]?'+':''),x+3+o,y+3+j*9,8,PCOL[s])})}
 if(sel.wsel)drawWorlds();else if(stageMode())drawStage();else drawDetail(sel.desc,ps);
 btn(6,250,80,16,'ZURUECK',false);
 const host=NET.role==='host',diffBtn=sel.gm==='waves'&&(sel.ctrl==='solo'||host);
 if(online&&host)btn(92,250,110,16,'MODUS: '+{waves:'WELLEN',duel:'DUELL',arena:'3 GEG. 3'}[sel.gm],false);
 if(diffBtn){const bx=online?208:150;btn(bx,250,180,16,'',false);txt('STUFE: '+DIFF[sel.diff].n,bx+90,254,8,DIFF[sel.diff].c,'center')}
 else if(online&&sel.gm==='waves')txt('STUFE: '+DIFF[sel.diff].n,W/2,254,8,DIFF[sel.diff].c,'center');
 else if(sel.gm==='arena')txt('3 GEGEN 3: '+AMODES[sel.am].s+(AMODES[sel.am].k==='ffa'?'':'  -  TEAM '+TNM[sel.tm[me]]),W/2,254,8,'#9fe8ff','center');
 else if(sel.gm==='duel'&&(!online||host)){const bx=online?208:150;btn(bx,250,180,16,'',false);txt('ENTWICKLUNGEN: '+(sel.evoOn?'AN':'AUS'),bx+90,254,8,sel.evoOn?'#c080ff':'#7a9aaa','center')}
 else if(online&&sel.gm==='duel'&&sel.evoOn)txt('ENTWICKLUNGEN: AN',W/2,254,8,'#c080ff','center');
 else if(online)txt(NET.status&&!NET.status.startsWith('Verbunden')?NET.status:'Host waehlt Modus',W/2,254,8,'#7a9aaa','center');
 else txt(sel.ctrl==='local'?'P1: A/D + F    P2: PFEILE + ,':'Tippen = waehlen, nochmal = bereit',W/2,254,8,'#7a9aaa','center');
 const ml=sel.lock[me],rl=online&&host&&ml?'START':ml&&sel.ctrl!=='local'?'BEREIT X':'BEREIT';
 if(sel.wsel){const can=!online||host;if(can)btn(394,250,80,16,'START',true)}
 else btn(394,250,80,16,rl,rl==='START'?canStart():!ml,rl==='START'&&!canStart());
 if(online&&host&&NET.status&&!NET.status.startsWith('Raum offen'))txt(NET.status,W/2,40,8,'#ff9a80','center');
 if(toast&&toast.l>0){ctx.fillStyle='rgba(60,10,20,.88)';ctx.fillRect(80,150,320,16);txt(toast.t,W/2,154,8,'#ffb0b0','center')}
}

