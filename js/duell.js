// Fallen Thrones - Duell 1 gegen 1: Logik und Zeichnen
// ---------------------------------------------------------- DUELL: LOGIK
let G=null,parts=[],shake=0,mode='cpu',texts=[],fxs=[];
function ev(e){execEvent(e);if(NET.role==='host')outEv.push(e)}
function execEvent(e){if(e.k!=='sfx')KLANG.merke(e);switch(e.k){
 case'sfx':sfx(e.s,e);break;case'shake':shake=Math.max(shake,e.v);break;
 case'blood':for(let i=0;i<14;i++)parts.push({x:e.x,y:e.y,vx:e.d*rnd(.5,3.5),vy:rnd(-3,.5),l:rnd(25,45),c:Math.random()<.5?'#8a0c1c':'#d0283a',s:Math.random()<.3?2:1,g:.18,gy:e.gy||GROUND+2});break;
 case'spark':for(let i=0;i<10;i++)parts.push({x:e.x,y:e.y,vx:rnd(-2.5,2.5),vy:rnd(-2.5,1),l:rnd(8,16),c:e.c||'#fff2a0',s:1,g:.05,gy:999});break;
 case'puff':for(let i=0;i<(e.n||22);i++)parts.push({x:e.x+rnd(-6,6),y:e.y+rnd(-20,5),vx:rnd(-1.2,1.2),vy:rnd(-1.2,.3),l:rnd(15,30),c:e.c,s:2,g:-.02,gy:999});break;
 case'dust':for(let i=0;i<8;i++)parts.push({x:e.x,y:(e.y||GROUND)-1,vx:-e.d*rnd(.3,1.5),vy:rnd(-.8,0),l:rnd(10,20),c:'#6a9aa8',s:2,g:0,gy:999});break;
 case'rocks':for(let i=0;i<40;i++)parts.push({x:e.x+rnd(-150,150),y:GROUND-2,vx:rnd(-1,1),vy:rnd(-6,-2),l:rnd(30,60),c:Math.random()<.5?'#2a5a6a':'#6b8a96',s:Math.random()<.4?3:2,g:.25,gy:GROUND+2});break;
 case'slash':{const a=rnd(0,Math.PI);for(let i=-12;i<=12;i++)parts.push({x:e.x+Math.cos(a)*i*2.5,y:e.y+Math.sin(a)*i*2.5,vx:0,vy:0,l:8,c:i%3?'#fff':'#b070ff',s:1,g:0,gy:999});break}
 case'heal':for(let i=0;i<8;i++)parts.push({x:e.x+rnd(-8,8),y:e.y+rnd(-10,10),vx:0,vy:rnd(-1.2,-.4),l:rnd(20,35),c:e.c||'#7dff9a',s:1,g:0,gy:999});break;
 case'num':texts.push({x:e.x+rnd(-4,4),y:e.y,v:e.v,c:e.c,l:42,b:e.b});break;
 case'streak':fxs.push({k:'streak',a:e.a,b:e.b,c:e.c,l:14});break;
 case'zap':fxs.push({k:'zap',p:e.p,c:e.c,l:12});for(const[x,y]of e.p)for(let i=0;i<4;i++)parts.push({x,y,vx:rnd(-2,2),vy:rnd(-2,1),l:rnd(6,12),c:'#dff8ff',s:1,g:.05,gy:999});break;
 case'upfx':fxs.push({k:'upfx',s:e.s,u:e.u,c:e.c,l:50});for(let i=0;i<14;i++)parts.push({x:e.x+rnd(-10,10),y:e.y-rnd(0,40),vx:rnd(-.6,.6),vy:rnd(-1.4,-.3),l:rnd(18,32),c:e.c,s:1,g:0,gy:999});break;
 case'crit':fxs.push({k:'crit',x:e.x,y:e.y,l:10});for(let i=0;i<8;i++)parts.push({x:e.x,y:e.y,vx:rnd(-2.5,2.5),vy:rnd(-2.5,1),l:rnd(8,14),c:i%2?'#ff3030':'#fff',s:1,g:.05,gy:999});break;
 case'arc':fxs.push({k:'arc',x:e.x,y:e.y,a:e.a,r:e.r,w:e.w,c:e.c,l:8});break;
 case'ring':fxs.push({k:'ring',x:e.x,y:e.y,r:e.r,c:e.c,l:18});break;
 default:if(EREIGNIS[e.k])EREIGNIS[e.k](e)}}
function mkF(ci,side){const C=CHARS[ci];return{ci,side,x:side?W*.7:W*.3,y:GROUND,vx:0,vy:0,f:side?-1:1,act:'idle',at:0,hp:C.hp,maxhp:C.hp,ult:0,cd:0,ground:true,
 hasHit:false,lastK:-99,stunMax:12,mv:null,flash:0,bstun:0,ai:null,dashD:0,dashDir:0,tapD:0,tapT:-99,frz:0,rage:0,flyT:0,flying:false,mid:0,buf:null,jp:0,hitC:false,dcL:0,gd:100,gdT:0,gb:0}}
function startMatch(a,b,ea,eb,wd){G={wd:clamp(wd|0,0,3),ev:[ea||null,eb||null],lc:[[a,ea],[b,eb]].map(([c,e])=>{const L=lookC(c,e);return Object.assign({},L,{scale:L.scale/GROESSE[c]*CHARS[c].scale})}),c:[a,b],F:[],proj:[],min:[],round:1,wins:[0,0],dh:[1,1],timer:0,phase:'intro',pt:0,banner:'',bsub:'',hitstop:0,slow:0,cine:null,frame:0,tk:0,opp:1};resetRound();scene='fight';parts=[];texts=[];fxs=[]}
function resetRound(){const u=G.F.map(F=>F.ult);G.F=[mkF(G.c[0],0),mkF(G.c[1],1)];G.F.forEach((F,i)=>{const n=G.ev&&G.ev[i]?G.ev[i].filter(v=>v>=0).length:0;F.maxhp=F.hp=Math.round(F.maxhp*(1+.1*n));F.dm=1+.08*n;const e=G.ev&&G.ev[i];if(e){F.spm=1+(e[0]===0?.25:0)+(e[1]===0?.25:0);F.cdmul=e[0]===1?.75:1;F.spHeal=e[1]===1;F.pas=e[3]>=0?EVO[F.ci][3][e[3]].pas:null}});if(u.length)G.F.forEach((F,i)=>F.ult=u[i]);G.proj=[];G.min=[];G.timer=99*60;G.phase='intro';G.pt=0;G.dh=[1,1];G.cine=null;parts=[]}
let MID=0;
function startMove(F,kind){F.mv=getMove(F.ci,kind);F.buf=null;F.hitC=false;F.act=kind;F.at=0;F.hasHit=false;F.lastK=-99;F.landed=false;F.mid=++MID;
 if(kind==='special'){F.cd=Math.round(CHARS[F.ci].cd*(F.cdmul||1));F.spT=90;if(F.spHeal){F.hp=Math.min(F.maxhp,F.hp+F.maxhp*.06);ev({k:'heal',x:F.x,y:F.y-40,c:'#7dff9a'})}if(F.pas==='echo')F.echoQ=1;ev({k:'sfx',s:'magic'});if(F.mv.tele)ev({k:'puff',x:F.x,y:F.y-20,c:'#5b2a8c'})}
 else if(kind==='ult'){F.ult=0;G.cine={side:F.side,t:0};ev({k:'sfx',s:'ult'})}else ev({k:'sfx',s:'swing',w:F.ci,x:F.x,h:kind==='heavy'?1:0})}
function duelPassive(F,O){F.pasT=(F.pasT||0)+1;const C=(G.lc&&G.lc[F.side])||CHARS[F.ci],col=C.glow||'#ffffff';
 if(F.pas==='nova'&&F.pasT>=240){F.pasT=0;ev({k:'ring',x:F.x,y:F.y,r:55,c:col});ev({k:'puff',x:F.x,y:F.y-20,c:col,n:18});ev({k:'sfx',s:'heavy'});if(Math.abs(O.x-F.x)<58&&O.y>F.y-60)applyHit(F,O,{dmg:7,kb:5,stun:16,unbl:true},F.x)}
 if(F.pas==='storm'&&F.pasT>=180){F.pasT=0;ev({k:'zap',p:[[O.x+rnd(-6,6),0],[O.x,O.y-30]],c:col});ev({k:'sfx',s:'zap'});applyHit(F,O,{dmg:5,stun:12},O.x)}}
function startDash(F,dirWorld){F.buf=null;F.mv=null;F.act='dash';F.at=0;F.dashDir=dirWorld;F.dashD=dirWorld===F.f?1:-1;ev({k:'sfx',s:'dash'});ev({k:'dust',x:F.x,d:dirWorld})}
function tryAttack(F,inp){const C=CHARS[F.ci],air=!F.ground;
 if(inp.ult&&F.ult>=100&&(!air||ULT[C.ult].air||C.fly))startMove(F,'ult');
 else if(inp.light)startMove(F,'light');else if(inp.heavy)startMove(F,'heavy');
 else if(inp.special&&F.cd<=0&&(!air||SPECIAL[C.special].air||C.fly))startMove(F,'special')}
function spawnProj(F,O,type){
 const s=CHARS[F.ci].scale,add=o=>G.proj.push(Object.assign({t:type,o:F.side,age:0,vx:0,vy:0,hits:0,col:CHARS[F.ci].pcol},o));
 switch(type){
 case'wave':add({x:F.x+F.f*16*s,y:GROUND-7,vx:F.f*3.6,dmg:12});break;
 case'icespear':add({x:F.x+F.f*14*s,y:F.y-34*s,vx:F.f*5.2,dmg:10,frz:45});break;
 case'holy':{const x=F.x+F.f*14*s,y=F.y-32*s,ty=O.y-28*CHARS[O.ci].scale,dist=Math.max(30,Math.abs(O.x-x));add({x,y,vx:F.f*4.6,vy:clamp((ty-y)/(dist/4.6),-2.5,2.5),dmg:11});break}
 case'bigsword':add({x:O.x,y:-90,dmg:24});break;
 case'wolf':add({x:F.x-F.f*10,y:GROUND,vx:F.f*5.5,dmg:22,frz:70});ev({k:'sfx',s:'roar'});break;
 case'hand':add({x:O.x,y:GROUND,dmg:20});break;
 case'crescent':add({x:F.x+F.f*18*s,y:F.y-28*s,vx:F.f*6,dmg:6});break;
 case'pillar':for(let i=0;i<3;i++)add({x:O.x,y:GROUND,dmg:10,delay:i*26});break;
 case'bolt':add({x:F.x+F.f*12*s,y:F.y-30*s,vx:F.f*6.5,dmg:5*CHARS[F.ci].str,mid:F.mid});break;
 case'root':add({x:O.x,y:GROUND,dmg:13});ev({k:'sfx',s:'summon'});break;
 case'tornado':add({x:F.x+F.f*16*s,y:GROUND,vx:F.f*2.8,dmg:3});ev({k:'sfx',s:'dash'});break;}
}
function summonD(F){for(const m of G.min)if(m.o===F.side&&m.act!=='die'){m.act='die';m.at=0}
 const x=clamp(F.x+F.f*24,14,W-14);G.min.push({o:F.side,x,y:GROUND,f:F.f,hp:22,act:'rise',at:0,life:900,hit:false,lastMid:0});ev({k:'puff',x,y:GROUND,c:'#3ddc84'})}
function hurtMinion(m,dmg,mid){if(m.act==='die'||m.act==='rise'||m.lastMid===mid)return false;m.lastMid=mid;m.hp-=dmg;
 ev({k:'spark',x:m.x,y:GROUND-18,c:'#d6cfb5'});if(m.hp<=0){m.act='die';m.at=0;ev({k:'puff',x:m.x,y:GROUND-10,c:'#d6cfb5',n:14})}else{m.act='mhit';m.at=0}return true}
function updMinions(){
 for(const m of G.min){m.at++;m.life--;const O=G.F[1-m.o];
  if(m.life<=0&&m.act!=='die'){m.act='die';m.at=0}
  if(m.act==='rise'){if(m.at>30){m.act='walk';m.at=0}}
  else if(m.act==='walk'){if(O.act==='ko')continue;m.f=O.x>m.x?1:-1;if(Math.abs(O.x-m.x)>20)m.x+=m.f*1.1;else{m.act='light';m.at=0;m.hit=false}}
  else if(m.act==='light'){if(m.at>=14&&m.at<17&&!m.hit&&Math.abs(O.x-m.x)<28&&O.y>GROUND-40){m.hit=true;
    if(applyHit(G.F[m.o],O,{dmg:4,kb:2,stun:12},m.x)){const A=G.F[m.o];A.hp=Math.min(A.maxhp,A.hp+2);ev({k:'heal',x:A.x,y:A.y-30})}}
   if(m.at>=40){m.act='walk';m.at=0}}
  else if(m.act==='mhit'){if(m.at>12){m.act='walk';m.at=0}}}
 G.min=G.min.filter(m=>!(m.act==='die'&&m.at>30));
}
// Gemerkte Tasten eines Spielers: der letzte Angriff/Dash (F.buf) und ein Sprung aus angehaltenen Bildern (F.jp)
function bufDuel(F,inp){if(!inp)return;const k=bufKey(inp);if(k)F.buf={k,v:inp[k],t:BUFN};if(inp.up)F.jp=BUFN;
 if(inp.dash&&(inp.lp||inp.rp)){F.buf={k:'dash',w:inp.lp&&inp.rp?-F.f:inp.rp?1:-1,v:true,t:BUFN};F.tapD=0;return}   // DASH-Knopf am Handy
 const tap=inp.rp?1:inp.lp?-1:0;if(tap){if(F.tapD===tap&&G.tk-F.tapT<15){F.buf={k:'dash',w:tap,v:true,t:BUFN};F.tapD=0}else{F.tapD=tap;F.tapT=G.tk}}}
function bufAge(F){if(F.buf&&--F.buf.t<0)F.buf=null;if(F.jp>0)F.jp--}
function bufRead(F,inp){const o=Object.assign({},inp);for(const k of BUFK)o[k]=false;if(F.buf){o[F.buf.k]=F.buf.v;o.w=F.buf.w}o.up=F.jp>0;F.jp=0;return o}
const dashDirD=(F,inp)=>inp.w||(typeof inp.dash==='number'?inp.dash:1)*F.f;
// Block-Leiste: nach GPAUSE Bildern ohne Treffer fuellt sie sich, solange man nicht blockt. Nach dem Bruch ist sie wieder voll
const DCLOCK=60,GDR=1.67,GPAUSE=60,GBREAK=45;
function updGuard(F){if(F.act==='ko')return;if(F.gb>0){if(--F.gb<=0||F.act!=='hit'){F.gb=0;F.gd=100;F.gdT=0}return}
 if(F.gdT>0)F.gdT--;else if(F.gd<100&&F.act!=='block')F.gd=Math.min(100,F.gd+.5)}
function guardBreak(D,dir,hy){D.gd=0;D.gb=GBREAK;D.act='hit';D.at=0;D.mv=null;D.buf=null;D.bstun=0;D.frz=0;D.stunMax=GBREAK;D.vx=dir*2;D.flash=8;G.hitstop=8;
 for(const c of['#7fd0ff','#ffffff'])ev({k:'puff',x:D.x,y:hy,c,n:22});ev({k:'spark',x:D.x-dir*6,y:hy,c:'#7fd0ff'});ev({k:'slash',x:D.x,y:hy});ev({k:'shake',v:8});ev({k:'sfx',s:'heavy'});ev({k:'sfx',s:'freeze'})}
const m_cutsHold=F=>F.mv&&F.mv.cuts&&F.cutOK&&F.at>=F.mv.s&&F.at<F.mv.s+F.mv.a;
function updF(F,O,inp){
 const C=CHARS[F.ci];F.at++;
 if(F.flash>0)F.flash--;if(F.bstun>0)F.bstun--;if(F.cd>0)F.cd--;if(F.spT>0)F.spT--;if(F.dcL>0)F.dcL--;updGuard(F);if(C.regen&&F.act!=='ko'&&G.frame%60===0&&F.hp<F.maxhp)F.hp=Math.min(F.maxhp,F.hp+C.regen);if(F.pas&&G.phase==='fight'&&F.act!=='ko'&&O)duelPassive(F,O);if(F.rage>0){F.rage--;if(F.rage%4===0)ev({k:'heal',x:F.x,y:F.y-30*C.scale,c:'#ff3020'})}
 if(F.act!=='ko')F.ult=Math.min(100,F.ult+.03);
 if(F.ground)F.flyT=C.fly?120:0;
 const spd=F.rage>0?1.35:1;
 if(F.act==='ko'){if(F.ground)F.vx*=.85}
 else if(F.act==='hit'){if(F.ground)F.vx*=.85;if(F.frz>0){F.frz--;F.vx*=.6}if(F.at>=F.stunMax&&(F.ground||F.frz>0)){F.act='idle';F.at=0;F.frz=0}}
 else if(F.act==='dash'){const dur=F.dashD>0?16:12;F.vx=F.dashDir*(F.dashD>0?C.dash:C.dash*.65)*(F.at>dur-4?.5:1)*spd;
  if(F.at>=dur){F.act='idle';F.at=0;F.vx*=.3}else if(inp)tryAttack(F,inp)}
 else if(isAtk(F)){const m=F.mv,k=F.at;
  if(m.move&&k>=m.s&&k<m.s+m.a)F.vx=F.f*m.move*spd;else if(F.ground&&!m.leap)F.vx*=.7;
  if(m.tele&&k===m.s-2){F.x=clamp(O.x-O.f*24,14,W-14);F.y=O.y;F.f=O.x>F.x?1:-1;ev({k:'puff',x:F.x,y:F.y-20,c:'#5b2a8c'})}
  if(m.hop&&k===m.s)F.vy=-3.5;
  if(m.proj&&k===m.s)spawnProj(F,O,m.proj);
  if(m.summon&&k===m.s)summonD(F);
  if(m.shake&&k===m.s)ev({k:'shake',v:m.shake});
  if(m.buff&&k===m.s){F.rage=420;ev({k:'sfx',s:'roar'});ev({k:'shake',v:7});ev({k:'puff',x:F.x,y:F.y-20,c:'#ff2020',n:40})}
  if(m.leap){if(k===m.s){F.vy=-8.5;F.vx=clamp((O.x-F.x)/52,-4.5,4.5);ev({k:'sfx',s:'jump'})}
   if(k>m.s+4&&F.ground&&!F.landed){F.landed=true;F.vx=0;bigQuake(F,O);F.at=m.s+m.a}}
  if(m.cuts)cutsLogic(F,O,k,m);
  // Nach einem Treffer darf der Rest von Leicht/Schwer mit Dash abgebrochen werden, hoechstens einmal je DCLOCK Bilder (sonst Endlos-Schleife)
  if(inp&&inp.dash&&F.hitC&&F.dcL<=0&&F.ground&&(m.kind==='light'||m.kind==='heavy')&&F.at>=m.s+m.a){startDash(F,dashDirD(F,inp));F.dcL=DCLOCK}
  else if(F.at>=m.s+m.a+m.r){F.act='idle';F.mv=null;F.at=0;if(m.kind==='special'&&F.echoQ){F.echoQ=0;const cd=F.cd,b=F.buf;startMove(F,'special');F.cd=cd;F.buf=b;F.echoQ=0}}}
 else if(F.bstun>0){F.act='block';F.vx*=.8}
 else if(inp){
  F.f=O.x>F.x?1:-1;
  if(inp.dash&&F.ground)startDash(F,dashDirD(F,inp));
  if(F.act!=='dash'){
   if(F.ground&&inp.block){F.act='block';F.vx=0}
   else{const dir=(inp.r?1:0)-(inp.l?1:0);
    if(F.ground){F.vx=dir*C.speed*spd*(dir===F.f?1:.75);const na=dir?'walk':'idle';if(F.act!==na)F.act=na;
     if(inp.up){F.vy=C.scale>1.2?-5.6:-6.3;F.vx*=1.25;ev({k:'sfx',s:'jump'})}}
    else if(C.fly){F.vx=dir*C.speed*1.1}
    tryAttack(F,inp)}}}
 else if(F.act==='block'||F.act==='walk'){F.act='idle';F.vx=0}
 if(F.y<GROUND||F.vy<0)F.vy+=GRAV;
 F.flying=false;
 if(C.fly&&inp&&inp.uh&&F.y<GROUND&&F.flyT>0&&(F.act==='idle'||F.act==='walk'||isAtk(F))){F.flyT--;F.vy=Math.max(F.vy-.62,-1.8);F.flying=true}
 if(m_cutsHold(F))F.vy=0;
 F.x+=F.vx;F.y+=F.vy;
 if(F.y<40){F.y=40;F.vy=Math.max(F.vy,0)}
 if(F.y>=GROUND){F.y=GROUND;F.vy=0;F.ground=true}else F.ground=false;
 F.x=clamp(F.x,10,W-10);
}
function cutsLogic(F,O,k,m){
 if(k===m.s){F.cutOK=Math.abs(O.x-F.x)<170&&O.act!=='ko';if(F.cutOK){O.buf=null;O.act='hit';O.at=0;O.stunMax=90;O.mv=null;O.vx=0;ev({k:'puff',x:F.x,y:F.y-20,c:'#5b2a8c'})}}
 if(!F.cutOK)return;const j=k-m.s;
 if(j<48&&j%6===0){const sd=(j/6)%2?1:-1;F.x=clamp(O.x+sd*24,10,W-10);F.y=O.y;F.f=O.x>F.x?1:-1;applyHit(F,O,{dmg:3,kb:0,stun:90,unbl:true},F.x);ev({k:'slash',x:O.x,y:O.y-26})}
 if(j===50){applyHit(F,O,{dmg:10,kb:6,stun:30,launch:-4,unbl:true},F.x);ev({k:'shake',v:8})}
}
function bigQuake(F,O){ev({k:'shake',v:12});ev({k:'sfx',s:'heavy'});ev({k:'sfx',s:'roar'});ev({k:'rocks',x:F.x});
 G.proj.push({t:'shock',o:F.side,x:F.x,y:GROUND,age:0});
 if(O.ground&&Math.abs(O.x-F.x)<170)applyHit(F,O,{dmg:24,kb:5,launch:-6,stun:40},F.x);
 for(const m of G.min)if(m.o!==F.side&&Math.abs(m.x-F.x)<170)hurtMinion(m,99,F.mid)}
function applyHit(A,D,m,srcX){
 if(D.act==='ko')return false;
 const CA=CHARS[A.ci],CD=CHARS[D.ci],dir=Math.sign(D.x-srcX)||A.f,facing=Math.sign(srcX-D.x)===D.f,sD=CD.scale,hy=D.y-30*sD;
 let dmg=m.dmg*(A.dm||1)*(A.spT>0?(A.spm||1):1);if(A.rage>0)dmg*=1.5;if(CA.zorn&&A.hp/A.maxhp<.35)dmg*=1.25;
 const gain=v=>{A.ult=Math.min(100,A.ult+v*.9);D.ult=Math.min(100,D.ult+v*.7)};
 if(isAtk(D)&&D.mv.armor&&D.at<D.mv.s+D.mv.a+4&&!m.unbl){D.hp-=dmg*.8;D.flash=4;gain(dmg*.8);ev({k:'spark',x:D.x,y:hy,c:'#ffb040'});ev({k:'sfx',s:'block'});G.hitstop=3;checkKO(D,dir);return true}
 if(!m.unbl&&(D.act==='block'||D.bstun>0)&&facing){const ch=dmg*(CD.chip??.15);D.hp-=ch;D.vx=dir*(m.kb||2)*.9;D.bstun=10;D.act='block';gain(ch+2);D.gdT=GPAUSE;D.gd-=dmg*GDR*(CD.chip!=null?.6:1);
  if(D.gd<=0&&D.hp>0){guardBreak(D,dir,hy);return false}
  ev({k:'spark',x:D.x-dir*6*sD,y:hy,c:'#fff'});ev({k:'sfx',s:'block'});G.hitstop=2;checkKO(D,dir);return false}
 D.hp-=dmg;D.act='hit';D.at=0;D.mv=null;D.buf=null;D.stunMax=Math.max(m.stun||16,m.frz||0,D.gb);D.vx=dir*(m.kb||0);D.bstun=0;
 if(m.pull)D.vx=-dir*3.2;if(m.launch)D.vy=m.launch;else if((m.kb||0)>=5)D.vy=-2.5;D.flash=6;
 if(m.frz){D.frz=m.frz;ev({k:'sfx',s:'freeze'});ev({k:'puff',x:D.x,y:hy,c:'#bfe8ff',n:12})}
 gain(dmg);
 const ls=(CA.lifesteal||0)+(A.rage>0?.25:0);if(ls>0){A.hp=Math.min(A.maxhp,A.hp+dmg*ls);ev({k:'heal',x:A.x,y:A.y-30,c:'#ff4050'})}
 if(m.heal){A.hp=Math.min(A.maxhp,A.hp+m.heal);ev({k:'heal',x:A.x,y:A.y-30})}
 ev({k:'blood',x:D.x-dir*3,y:hy,d:dir});ev({k:'sfx',s:dmg>=11?'heavy':'hit',x:D.x,...(m===A.mv&&(m.kind==='light'||m.kind==='heavy')?{w:A.ci}:null)});ev({k:'shake',v:dmg>=11?5:2});G.hitstop=dmg>=11?7:3;
 checkKO(D,dir);return true;
}
function checkKO(D,dir){if(D.hp<=0&&D.act!=='ko'){D.hp=0;D.act='ko';D.at=0;D.mv=null;D.buf=null;D.gb=0;D.vy=-4;D.vx=dir*2.5;D.frz=0;ev({k:'sfx',s:'ko'});ev({k:'shake',v:8});G.slow=50}}
function checkHits(){
 for(let i=0;i<2;i++){const A=G.F[i],D=G.F[1-i];if(!isAtk(A))continue;const m=A.mv,k=A.at;
  if(!m.dmg||m.proj||m.cuts||k<m.s||k>=m.s+m.a)continue;
  const s=CHARS[A.ci].scale,sD=CHARS[D.ci].scale,reach=CHARS[A.ci].reach*m.rm;
  let x1,x2;if(m.both){x1=A.x-reach*.85;x2=A.x+reach*.85}else{x1=Math.min(A.x,A.x+A.f*reach);x2=Math.max(A.x,A.x+A.f*reach)}
  const y1=A.y-48*s,y2=A.y-4*s;
  for(const mn of G.min)if(mn.o!==A.side&&x2>mn.x-6&&x1<mn.x+6&&y2>GROUND-30&&hurtMinion(mn,m.dmg,A.mid))A.hitC=true;
  if(m.multi&&k-A.lastK>=m.multi)A.hasHit=false;if(A.hasHit)continue;
  if(x2>D.x-7*sD&&x1<D.x+7*sD&&y2>D.y-50*sD&&y1<D.y){A.hasHit=true;A.hitC=true;A.lastK=k;applyHit(A,D,m,A.x)}}
}
function updProj(){
 for(const p of G.proj){p.age++;const D=G.F[1-p.o],A=G.F[p.o],sD=CHARS[D.ci].scale;
  const box=(hw,y1,y2)=>Math.abs(p.x-D.x)<hw+7*sD&&y2>D.y-50*sD&&y1<D.y;
  switch(p.t){
  case'wave':case'icespear':case'holy':case'bolt':{p.x+=p.vx;p.y+=p.vy;const hw=p.t==='wave'?6:5,hh=p.t==='wave'?7:5;
   if(box(hw,p.y-hh,p.y+hh)){p.dead=true;if(p.mid&&p.mid===A.mid)A.hitC=true;applyHit(A,D,{dmg:p.dmg,kb:3.5,stun:18,frz:p.frz},p.x-p.vx);break}
   for(const mn of G.min)if(mn.o!==p.o&&Math.abs(p.x-mn.x)<8&&p.y>GROUND-34&&hurtMinion(mn,p.dmg,'p'+p.age+p.x)){p.dead=true;break}
   for(const q of G.proj)if(q!==p&&q.o!==p.o&&!q.dead&&!p.dead&&['wave','icespear','holy'].includes(q.t)&&Math.abs(q.x-p.x)<8&&Math.abs(q.y-p.y)<14){p.dead=q.dead=true;ev({k:'spark',x:p.x,y:p.y,c:'#fff'})}
   if(p.x<-20||p.x>W+20||p.y>GROUND)p.dead=true;break}
  case'bigsword':if(p.age<34){p.x+=(D.x-p.x)*.025}else if(!p.land){p.vy+=1.3;p.y+=p.vy;if(p.y>=GROUND-4){p.y=GROUND-4;p.land=p.age;
    ev({k:'shake',v:10});ev({k:'sfx',s:'heavy'});ev({k:'puff',x:p.x,y:GROUND,c:'#c8d0ff',n:30});
    if(Math.abs(D.x-p.x)<28&&D.y>GROUND-70)applyHit(A,D,{dmg:p.dmg,kb:5,launch:-6,stun:40},p.x)}}
   else if(p.age-p.land>45)p.dead=true;break;
  case'wolf':p.x+=p.vx;if(!p.hit&&box(22,GROUND-38,GROUND)){p.hit=true;applyHit(A,D,{dmg:p.dmg,kb:6,launch:-4,stun:30,frz:p.frz},p.x-p.vx*4)}
   for(const mn of G.min)if(mn.o!==p.o&&Math.abs(p.x-mn.x)<20)hurtMinion(mn,99,'wolf');if(p.x<-60||p.x>W+60)p.dead=true;break;
  case'hand':if(p.age===26){ev({k:'puff',x:p.x,y:GROUND,c:'#3ddc84',n:30});ev({k:'sfx',s:'heavy'});
    if(Math.abs(D.x-p.x)<22&&D.y>GROUND-45)applyHit(A,D,{dmg:p.dmg,kb:1,launch:-7,stun:40,heal:15},p.x)}if(p.age>70)p.dead=true;break;
  case'crescent':p.x+=p.vx;if(p.age%5===0&&p.hits<4&&box(10,p.y-26,p.y+26)){p.hits++;applyHit(A,D,{dmg:p.dmg,kb:1.8,stun:16},p.x-p.vx)}
   for(const mn of G.min)if(mn.o!==p.o&&Math.abs(p.x-mn.x)<12)hurtMinion(mn,99,'cr');if(p.x<-60||p.x>W+60)p.dead=true;break;
  case'pillar':{if(p.age<p.delay)break;if(p.age===p.delay){p.x=D.x;ev({k:'sfx',s:'magic'})}const q=p.age-p.delay;
   if(q===22){ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'});if(Math.abs(D.x-p.x)<16)applyHit(A,D,{dmg:p.dmg,kb:2,stun:22},p.x)}if(q>40)p.dead=true;break}
  case'shock':if(p.age>32)p.dead=true;break;
  case'root':if(p.age===24){ev({k:'puff',x:p.x,y:GROUND-8,c:'#7a5a30',n:20});ev({k:'sfx',s:'heavy'});if(Math.abs(D.x-p.x)<18&&D.y>GROUND-40)applyHit(A,D,{dmg:p.dmg,kb:1,launch:-3,stun:40,frz:40},p.x)}if(p.age>60)p.dead=true;break;
  case'tornado':p.x+=p.vx;if(p.age%6===0&&p.hits<6&&box(12,GROUND-50,GROUND)){p.hits++;D.x+=p.vx*2;applyHit(A,D,{dmg:p.dmg,kb:.5,stun:14,launch:p.hits===6?-5:0},p.x-p.vx)}if(p.x<-40||p.x>W+40||p.age>110)p.dead=true;break;}}
 G.proj=G.proj.filter(p=>!p.dead);
}
function aiInput(F,O){
 const C=CHARS[F.ci],inp={},ai=F.ai||(F.ai={t:0,m:'wait',bt:0}),d=O.x-F.x,ad=Math.abs(d),fw=d>0?'r':'l',bw=d>0?'l':'r',gq=F.gd<25?.25:F.gd<50?.6:1; // Deckung fast leer: seltener blocken
 if(isAtk(O)&&O.at===1&&ad<CHARS[O.ci].reach*1.3+25&&Math.random()<.5*gq)ai.bt=O.mv.s+Math.min(O.mv.a,20)+4;
 if(G.proj.some(p=>p.o!==F.side&&p.vx&&Math.abs(p.x-F.x)<60)&&Math.random()<.12*gq)ai.bt=18;
 if(ai.bt>0){ai.bt--;inp.block=true;return inp}
 if(F.ult>=100&&Math.random()<.03&&((C.ult!=='cuts'&&C.ult!=='mountain')||ad<150)){inp.ult=true;return inp}
 if(--ai.t<=0){ai.t=8+Math.random()*14|0;const r=Math.random(),ranged=['quake','frostspear','seal','summon','roots','gust'].includes(C.special);
  if(F.cd<=0&&Math.random()<(ranged?.35:ad<C.reach+40?.35:.05))ai.m='special';
  else if(ad>C.reach*.9)ai.m=r<.2?'dash':r<.85?'go':'jump';
  else ai.m=r<.12?'back':r<.5?'L':r<.8?'H':'wait'}
 switch(ai.m){case'go':inp[fw]=true;break;case'dash':inp.dash=1;ai.m='go';break;case'jump':inp.up=true;inp[fw]=true;ai.m='go';break;
  case'back':inp[bw]=true;if(Math.random()<.04)inp.dash=-1;break;
  case'L':inp.light=true;ai.m='wait';break;case'H':inp.heavy=true;ai.m='wait';break;case'special':inp.special=true;ai.m='wait';break}
 if(C.fly&&F.y<GROUND&&Math.random()<.6)inp.uh=true;
 return inp;
}
function stepFight(){
 const I=inputsAll();
 if(exitCheck()){zurAuswahl();return}
 if(mode==='guest'){if(!NET.spect)sendIn(I.all);return}
 // Eingaben genau einmal je Bild lesen, auch wenn das Spiel gerade anhaelt; ausserhalb der Runde verfallen sie
 const go=G.phase==='go';let i0=null,i1=null;G.tk++;
 if(mode==='local'){i0=mergeIn(I.k1,I.kt);i1=I.k2}else{i0=I.all;if(mode!=='cpu')i1=remoteIn(G.opp)}
 if(go){bufDuel(G.F[0],i0);bufDuel(G.F[1],i1)}else i0=i1=null;
 if(G.cine){G.F.forEach(bufAge);G.cine.t++;if(G.cine.t>=55)G.cine=null;sendSnap();return}
 if(G.hitstop>0){G.hitstop--;sendSnap();return}
 if(G.slow>0){G.slow--;if(G.slow%2){sendSnap();return}}
 G.frame++;
 const[A,B]=G.F;if(go){i0=bufRead(A,i0);i1=mode==='cpu'?aiInput(B,A):bufRead(B,i1)}
 updF(A,B,i0);updF(B,A,i1);bufAge(A);bufAge(B);
 const ghost=F=>F.act==='dash'&&CHARS[F.ci].ghost;
 const dx=B.x-A.x,min=7*CHARS[A.ci].scale+7*CHARS[B.ci].scale;
 if(Math.abs(dx)<min&&Math.abs(A.y-B.y)<30&&A.act!=='ko'&&B.act!=='ko'&&!ghost(A)&&!ghost(B)&&!m_cutsHold(A)&&!m_cutsHold(B)){const push=(min-Math.abs(dx))/2,sg=Math.sign(dx)||1;A.x=clamp(A.x-sg*push,10,W-10);B.x=clamp(B.x+sg*push,10,W-10)}
 checkHits();updProj();updMinions();
 G.pt++;
 if(G.phase==='intro'){G.banner=G.pt<70?'RUNDE '+G.round:'KAEMPFT!';G.bsub='';if(G.pt===1)ev({k:'sfx',s:'round'});if(G.pt===70)ev({k:'sfx',s:'select'});if(G.pt>=110){G.phase='go';G.banner=''}}
 else if(G.phase==='go'){G.timer--;const ko=G.F.some(F=>F.act==='ko');
  if(ko||G.timer<=0){G.phase='end';G.pt=0;G.banner=ko?'K.O.':'ZEIT!';
   const r=G.F.map(F=>F.hp/F.maxhp);G.win=ko?(A.act==='ko'&&B.act==='ko'?-1:A.act==='ko'?1:0):(r[0]===r[1]?-1:r[0]>r[1]?0:1)}}
 else if(G.phase==='end'){if(G.pt===60)G.bsub=G.win<0?'UNENTSCHIEDEN':CHARS[G.c[G.win]].name+' GEWINNT';
  if(G.pt>=150){if(G.win>=0)G.wins[G.win]++;const mw=G.wins.findIndex(w=>w>=2);
   if(mw>=0){G.phase='over';G.pt=0;G.banner=CHARS[G.c[mw]].name;G.bsub='SIEGT!'}else if(G.round>=5){G.phase='over';G.pt=0;G.banner='UNENTSCHIEDEN';G.bsub=''}
   else{G.round++;resetRound()}}}
 else if(G.phase==='over'){if(G.pt>=260){backToLobby();return}}
 sendSnap();
}
const FK=['ci','side','x','y','f','act','at','hp','maxhp','ult','cd','flash','stunMax','ground','vx','dashD','frz','rage','flying','cutOK','gd','gb'];
function sendSnap(){if(NET.role!=='host')return;
 sendAll({t:'st',wd:G.wd,f:G.F.map(F=>{const o={};for(const k of FK)o[k]=F[k];o.mk=F.mv?F.mv.kind:0;return o}),
  p:G.proj.map(p=>({t:p.t,o:p.o,x:p.x,y:p.y,vx:p.vx,age:p.age,land:p.land,delay:p.delay})),
  m:G.min.map(m=>({o:m.o,x:m.x,f:m.f,act:m.act,at:m.at})),r:G.round,w:G.wins,ev:G.ev,tm:G.timer,b:G.banner,bs:G.bsub,c:G.c,cn:G.cine,e:outEv});outEv=[]}
function applySnap(d){
 if(!G||scene!=='fight'){mode='guest';startMatch(d.c[0],d.c[1],d.ev&&d.ev[0],d.ev&&d.ev[1],d.wd)}
 G.F=d.f.map(o=>Object.assign(o,{mv:o.mk?getMove(o.ci,o.mk):null}));
 G.proj=d.p;G.min=d.m;G.round=d.r;G.wins=d.w;G.timer=d.tm;G.banner=d.b;G.bsub=d.bs;G.cine=d.cn;
 for(const e of d.e)execEvent(e);
}

// ---------------------------------------------------------- DUELL: ZEICHNEN
function drawProj(p,front){const sg=Math.sign(p.vx)||1;
 switch(p.t){
 case'wave':for(let i=0;i<3;i++){const x=p.x-sg*i*6,h=10-i*3+Math.sin(tick*.6+i)*2;poly(ctx,[{x:x-4,y:GROUND},{x:x-1,y:GROUND-h},{x:x+2,y:GROUND-h*.7},{x:x+4,y:GROUND}],i?'#2a5a6a':'#5a8a96')}circ(ctx,p.x,GROUND-3,6,'rgba(160,220,240,.3)');break;
 case'icespear':for(let i=1;i<5;i++)circ(ctx,p.x-sg*i*4,p.y,2.5-i*.4,'rgba(170,220,255,.5)');Lp(ctx,{x:p.x-sg*16,y:p.y},{x:p.x+sg*4,y:p.y},2,'#5a3a22');
  poly(ctx,[{x:p.x+sg*2,y:p.y-3},{x:p.x+sg*12,y:p.y},{x:p.x+sg*2,y:p.y+3}],'#cfeeff');circ(ctx,p.x,p.y,6,'rgba(160,220,255,.25)');break;
 case'holy':circ(ctx,p.x,p.y,9,'rgba(160,200,255,.25)');ctx.save();ctx.translate(p.x,p.y);ctx.rotate(tick*.3);
  poly(ctx,[{x:0,y:-6},{x:4,y:0},{x:0,y:6},{x:-4,y:0}],'#eaf2ff');rc(ctx,0,0,10,1.5,'#9cc4ff');rc(ctx,0,0,1.5,10,'#9cc4ff');ctx.restore();break;
 case'bigsword':{if(!front)break;const a=p.land?Math.max(0,1-(p.age-p.land)/45):Math.min(1,p.age/20);
  if(!p.land){ctx.save();ctx.globalAlpha=.4+.3*Math.sin(tick*.5);ell(ctx,p.x,GROUND,24,4,'#c8d0ff');ctx.restore()}
  ctx.save();ctx.globalAlpha=.85*a;const y=p.y;circ(ctx,p.x,y-40,20,'rgba(170,190,255,.25)');
  poly(ctx,[{x:p.x-6,y:y-75},{x:p.x+6,y:y-75},{x:p.x+5,y:y-8},{x:p.x,y:y+4},{x:p.x-5,y:y-8}],'#dfe6ff');rc(ctx,p.x,y-78,32,5,'#9aa8d8');rc(ctx,p.x,y-90,5,20,'#4a4a6a');circ(ctx,p.x,y-101,4,'#c02020');ctx.restore();break}
 case'wolf':{ctx.save();ctx.globalAlpha=.75;ctx.translate(p.x,GROUND);ctx.scale(sg,1);const c=ctx,col='#bfe8ff',ph=tick*.5;
  el(c,0,-26,22,10,0,col);el(c,18,-32,10,9,0,col);pl(c,[[22,-36],[38,-30],[38,-26],[22,-26]],col);pl(c,[[14,-38],[17,-50],[21,-38]],col);
  for(const[lx,o]of[[-14,0],[-8,1.6],[10,3.1],[16,4.7]]){const s=Math.sin(ph+o)*8;sline(c,4,col,lx,-20,lx+s,-2)}
  tail(c,[[-20,-28],[-32,-34],[-42,-32]],8,col);circ(c,30,-33,1.6,'#fff');ctx.restore();break}
 case'hand':{const q=p.age;if(q<26){ctx.save();ctx.globalAlpha=.3+.4*Math.sin(tick*.5);ell(ctx,p.x,GROUND,20,4,(p.col||'#3ddc84'));ctx.restore()}
  else{const r=Math.min(1,(q-26)/6),fade=q>55?1-(q-55)/15:1,top=GROUND-50*r;ctx.save();ctx.globalAlpha=fade*.9;
   rc(ctx,p.x,(GROUND+top+18)/2,10,GROUND-top-18,(p.col||'#9fd8a8'));rc(ctx,p.x,top+12,18,12,(p.col||'#cfe8d0'));
   for(let i=0;i<4;i++)Lp(ctx,{x:p.x-7+i*4.6,y:top+8},{x:p.x-8+i*5,y:top-6+Math.abs(i-1.5)*2},2,'#e8f4e8');ctx.restore()}break}
 case'crescent':{ctx.save();ctx.translate(p.x,p.y);ctx.scale(sg,1);ctx.globalAlpha=.85;ctx.fillStyle=(p.col||'#c01020');ctx.beginPath();ctx.arc(0,0,28,-1.3,1.3);ctx.arc(-10,0,24,1.15,-1.15,true);ctx.fill();
  ctx.fillStyle=(p.col||'#ff6070');ctx.beginPath();ctx.arc(0,0,26,-1.1,1.1);ctx.arc(-6,0,24,1.0,-1.0,true);ctx.fill();ctx.restore();break}
 case'pillar':{if(p.age<p.delay)break;const q=p.age-p.delay;
  if(q<22){ctx.save();ctx.globalAlpha=.6;Lp(ctx,{x:p.x,y:0},{x:p.x,y:GROUND},1,(p.col||'#fff2a0'));ell(ctx,p.x,GROUND,14,3,(p.col||'#fff2a0'));ctx.restore()}
  else if(q<36){const w=14+Math.random()*4;ctx.save();ctx.globalAlpha=.4;ctx.fillStyle=(p.col||'#fff2a0');ctx.fillRect(p.x-w,0,w*2,GROUND);ctx.globalAlpha=.9;ctx.fillStyle=(p.col||'#fffbe8');ctx.fillRect(p.x-w*.4,0,w*.8,GROUND);ctx.restore()}break}
 case'bolt':{ctx.save();ctx.strokeStyle=p.col||'#9fe8ff';ctx.lineWidth=2;ctx.beginPath();let x=p.x,y=p.y;ctx.moveTo(x,y);for(let i=0;i<4;i++){x-=p.vx*1.3;y+=rnd(-3,3);ctx.lineTo(x,y)}ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();ctx.restore();circ(ctx,p.x,p.y,2.6,'#fff');break}
 case'root':{if(p.age<24){ctx.save();ctx.globalAlpha=.4+.3*Math.sin(tick*.5);ell(ctx,p.x,GROUND,16,3,'#7a5a30');ctx.restore()}else{ctx.save();ctx.translate(p.x,GROUND);ctx.scale(1.7,1.7);drawRoots(0,0,Math.min(1,(p.age-24)/4)*(p.age>48?Math.max(0,1-(p.age-48)/12):1));ctx.restore()}break}
 case'tornado':{ctx.save();for(let i=0;i<8;i++){const h=i*7,w=5+i*3,a=tick*.4+i*.8;ctx.globalAlpha=.6-i*.05;ctx.strokeStyle=i%2?'#e0f8ff':'#9fd8f0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x+Math.sin(a)*2,GROUND-h,w,w*.3,0,0,7);ctx.stroke()}ctx.restore();break}
 case'shock':{const r=p.age*6,a=1-p.age/32;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#bfe8f0';ctx.lineWidth=3;
  for(const sgn of[-1,1]){ctx.beginPath();ctx.moveTo(p.x+sgn*r,GROUND);ctx.lineTo(p.x+sgn*(r-14),GROUND-12*a);ctx.stroke()}ctx.restore();break}}
}
function drawMinionD(m){
 const pf={act:m.act==='light'?'light':m.act==='mhit'?'hit':m.act==='walk'?'walk':'idle',at:m.at,mv:m.act==='light'?{s:14,a:3,r:23,pw:L_WIND,ph:L_HIT}:null,ground:true,stunMax:12};
 let y=GROUND,alpha=1;if(m.act==='rise')y=GROUND+30*(1-m.at/30);if(m.act==='die')alpha=1-m.at/30;
 ctx.save();if(m.act==='rise'){ctx.beginPath();ctx.rect(0,0,W,GROUND+1);ctx.clip()}
 drawFighter(ctx,SKEL,m.x,y,m.f,m.act==='die'?lp(IDLE,KO,m.at/30):poseOf(pf),1,{alpha,shadow:m.act!=='rise'});ctx.restore();
}
function drawTouch(extra){
 if(!TOUCH.on)return;ctx.save();
 for(const b of btnLayout()){const on=TOUCH.btn[b.id]!==undefined,ready=extra?extra(b.id):1;if(ANZ.knopf(b,ready,on))continue;
  ctx.globalAlpha=.85;circ(ctx,b.x,b.y,b.r,on?'rgba(240,208,128,.55)':'rgba(10,50,70,.45)');ctx.strokeStyle=ready>=1?'rgba(207,239,255,.8)':'rgba(120,140,160,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.stroke();
  if(ready<1){ctx.strokeStyle='#f0d080';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(b.x,b.y,b.r-2,-Math.PI/2,-Math.PI/2+Math.PI*2*ready);ctx.stroke()}
  txt(b.l,b.x,b.y-(b.s?6:3),6,ready>=1?'#fff':'#9ab','center');if(b.s)txt(b.s,b.x,b.y+1,6,ready>=1?'#ffd040':'#7a8a9a','center')}
 if(TOUCH.stick!==null){ctx.globalAlpha=.5;circ(ctx,TOUCH.ox,TOUCH.oy,30,'rgba(10,50,70,.6)');ctx.globalAlpha=.85;const dx=clamp(TOUCH.x-TOUCH.ox,-30,30),dy=clamp(TOUCH.y-TOUCH.oy,-30,30);circ(ctx,TOUCH.ox+dx,TOUCH.oy+dy,12,'rgba(207,239,255,.7)')}
 else{ctx.globalAlpha=.35;SPR.mal('stick',32-OX,182,60,60,()=>{ctx.strokeStyle='#cfefff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(62-OX,212,28,0,7);ctx.stroke();txt('LAUFEN',62-OX,209,6,'#cfefff','center',null)})}
 ctx.restore()}
// Deckung gebrochen: kreisende Splitter und Text ueber der Figur
function drawBroken(F){const C=CHARS[F.ci],q=1-F.gb/GBREAK,hy=F.y-58*C.scale;ctx.save();ctx.globalAlpha=Math.max(0,.8-q*1.4);ctx.strokeStyle='#bfe8ff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(F.x,F.y-28*C.scale,14+q*50,20+q*44,0,0,7);ctx.stroke();ctx.restore();
 for(let i=0;i<5;i++){const a=tick*.14+i*1.257,x=F.x+Math.cos(a)*15,y=hy+Math.sin(a)*4;poly(ctx,[{x:x-3,y},{x,y:y-4},{x:x+3,y:y+1},{x,y:y+3}],i%2?'#ffffff':'#7fd0ff')}
 txt('DECKUNG GEBROCHEN',clamp(F.x,74,W-74),Math.max(50,hy-18),8,tick%8<5?'#ffd040':'#ff5040','center','#012')}
function drawFight(){
 ctx.save();if(shake>0){ctx.translate(rnd(-shake,shake)|0,rnd(-shake,shake)|0)}
 const beasts=G.F.map((F,i)=>{lerpBS(BS[i],beastTarget(F,i));const bx=i?W-70-(W-F.x)*.18:70+F.x*.18;return{b:CHARS[F.ci].beast,x:bx,gy:214,f:i?-1:1,st:BS[i],k:1,seed:i*77}});
 DBUEHNE.start();try{drawDuelBG(G.wd,beasts)}finally{DBUEHNE.ende()}ctx.save();DBUEHNE.ebene(1);DBUEHNE.licht(G.wd);
 for(const p of G.proj)if(['hand','pillar','shock','bigsword'].includes(p.t))drawProj(p,false);
 for(const m of G.min)drawMinionD(m);
 for(const F of G.F){const C=(G.lc&&G.lc[F.side])||CHARS[F.ci];let alpha=1;
  if(F.act==='special'&&F.mv&&F.mv.tele&&F.at<F.mv.s)alpha=Math.max(.08,1-F.at/(F.mv.s-3));
  if(F.act==='dash'&&C.ghost)alpha=.25;
  if(F.mv&&F.mv.cuts&&F.cutOK&&F.at>=F.mv.s&&F.at<F.mv.s+F.mv.a)alpha=F.at%6<2?.9:.15;
  if(F.rage>0){const g=ctx.createRadialGradient(F.x,F.y-30*C.scale,4,F.x,F.y-30*C.scale,40*C.scale);g.addColorStop(0,'rgba(255,30,20,.35)');g.addColorStop(1,'rgba(255,30,20,0)');ctx.fillStyle=g;ctx.fillRect(F.x-60,F.y-100,120,110)}
  if(F.act==='dash'){const gd=-(F.dashD>=0?F.f:-F.f);for(const[o2,a2]of[[2,.14],[1,.26]])drawFighter(ctx,C,F.x+gd*o2*9,F.y,F.f,poseOf(F),1,{alpha:a2*alpha,tint:'#9fe8ff'})}
  drawFighter(ctx,C,F.x,F.y,F.f,poseOf(F),1,{trail:TRAIL['d'+F.side]||(TRAIL['d'+F.side]=[]),atk:isAtk(F)&&F.at>=F.mv.s-1&&F.at<F.mv.s+F.mv.a+3,flash:F.flash,alpha,shadow:true,tint:F.frz>0?'#a8dcff':F.rage>0&&tick%10<3?'#ff6050':null,flap:F.flying?1:F.ground?0:.35});
  if(!(mode==='cpu'&&F.side)&&G.phase!=='over'&&!VORSCHAU.innen())NAME.klein(NAME.duell(F.side),F.x,F.y-60*C.scale-5,.6*alpha,3.6)}
 for(const p of G.proj)drawProj(p,true);
 for(const F of G.F)if(F.gb>0)drawBroken(F);
 for(const p of parts){ctx.fillStyle=p.c;ctx.fillRect(p.x|0,p.y|0,p.s,p.s)}
 ctx.restore();DBUEHNE.vorn(G.wd);ctx.restore();DBUEHNE.rand(G.wd);
 const me=mode==='guest'?1:0;
 for(let i=0;i<2;i++){const F=G.F[i],C=CHARS[F.ci],r=F.hp/F.maxhp;G.dh[i]+=(r-G.dh[i])*.04;if(G.dh[i]<r)G.dh[i]=r;
  const bw=190,x=i?W-12-bw:12,y=10,al=i?'right':'left';
  ctx.fillStyle='#b08a3a';ctx.fillRect(x-2,y-2,bw+4,23);ctx.fillStyle='#061018';ctx.fillRect(x,y,bw,9);ctx.fillRect(x,y+10,bw,3);ctx.fillStyle='#0c0a14';ctx.fillRect(x,y+14,bw,5);
  const fill=(v,col,yy,hh)=>{ctx.fillStyle=col;const w=bw*Math.max(0,v);ctx.fillRect(i?x+bw-w:x,yy,w,hh)};
  fill(G.dh[i],'#e8e0d0',y,9);fill(r,r>.5?'#3ad0b0':r>.25?'#e0a020':'#d02030',y,9);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x,y,bw,2);
  const full=F.ult>=100;fill(F.ult/100,full?(tick%16<8?'#ffe070':'#ff9a20'):'#b06a10',y+14,5);
  const gd=F.gd??100;fill(F.gb>0?1:gd/100,F.gb>0?(tick%8<4?'#ff3040':'#5a1018'):gd<30?(tick%16<8?'#ff9a40':'#c06020'):'#7fc8ff',y+10,3);
  txt(C.name,i?x+bw:x,y+23,8,'#e8f4f8',al);
  if(full&&(mode!=='cpu'||i===0)&&!TOUCH.on)txt('ULTIMATE'+(mode==='local'?(i?' [RSHIFT]':' [J]'):' [J]'),i?x+bw-80:x+80,y+23,8,tick%20<10?'#ffe070':'#ff9a20',al);
  if(!(mode==='cpu'&&i))txt(NAME.duell(i),i?x+bw-26:x+26,y+33,6,PCOL[i],al);
  for(let w=0;w<2;w++){const wx=i?x+bw-6-w*10:x+2+w*10;circ(ctx,wx+3,y+35,3.5,'#1a3a48');if(G.wins[i]>w)circ(ctx,wx+3,y+35,2.5,'#f0d040')}
  if(!TOUCH.on){const mw=70,mx=i?W-12-mw:12,my=255,cdv=1-F.cd/C.cd;ctx.fillStyle='#0a1a28';ctx.fillRect(mx-1,my-1,mw+2,8);
   ctx.fillStyle=F.cd<=0?(tick%20<10?'#7ad0ff':'#4aa0e0'):'#2a4a60';ctx.fillRect(i?mx+mw-mw*cdv:mx,my,mw*cdv,6);
   txt(F.cd<=0?C.sname.toUpperCase():'...',i?mx-4:mx+mw+4,my-1,8,F.cd<=0?'#bfe8ff':'#4a6a7a',al)}}
 ctx.fillStyle='#b08a3a';ctx.fillRect(222,18,36,20);ctx.fillStyle='#061018';ctx.fillRect(224,20,32,16);
 txt(String(Math.max(0,Math.ceil(G.timer/60))).padStart(2,'0'),240,22,16,'#e8f4f8','center');
 if(G.cine)drawCine();
 if(G.banner){const big=G.banner.length<10;txt(G.banner,W/2,96,big?24:16,G.banner==='K.O.'?'#e02020':'#f0d060','center','#012');if(G.bsub)txt(G.bsub,W/2,128,8,'#e8f4f8','center')}
 if(mode==='host'||mode==='guest')txt(NET.spect?'ZUSCHAUER':'ONLINE',W/2,42,8,'#5ad0a0','center');
 drawExit();
}
function drawCine(){const c=G.cine,F=G.F[c.side],C=(G.lc&&G.lc[F.side])||CHARS[F.ci],t=c.t,e=Math.min(1,t/8),out=t>47?(55-t)/8:1;
 ctx.save();ctx.globalAlpha=out;ctx.fillStyle=`rgba(0,0,0,${.6*e})`;ctx.fillRect(-OX,0,CW,H);
 const by=135;ctx.beginPath();ctx.moveTo(0,by-34);ctx.lineTo(W,by-54);ctx.lineTo(W,by+30);ctx.lineTo(0,by+50);ctx.closePath();ctx.fillStyle=shade(C.beast.eye,-.65);ctx.globalAlpha=e*out;ctx.fill();ctx.save();ctx.clip();
 for(let i=0;i<22;i++){ctx.fillStyle='rgba(255,255,255,.18)';const ly=by-50+((i*37)%100);ctx.fillRect((((i*91+t*22*(c.side?-1:1))%(W+80))+W+80)%(W+80)-80,ly,40+(i%3)*20,1)}
 const fx=c.side?W-110+(1-e)*120:110-(1-e)*120;drawFighter(ctx,C,fx,by+78,c.side?-1:1,RAISE,2.4,{});ctx.restore();
 txt(C.uname,c.side?24:W-24,by-14,16,'#f0d080',c.side?'left':'right','#300');txt(C.name,c.side?24:W-24,by+10,8,'#fff',c.side?'left':'right');ctx.restore();
}

