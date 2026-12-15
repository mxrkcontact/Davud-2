// Davud 3 - Zweite Spezialattacke und 3 gegen 3 (Arena)
// ---------------------------------------------------------- ZWEITE SPEZIALATTACKE (alle Modi)
const S2=[{n:'HEILIGER SPRUNG',cd:420,c:'#fff0a0'},{n:'FELSWURF',cd:360,c:'#d8c0a0'},{n:'KETTENHAKEN',cd:420,c:'#d0d0d8'},{n:'RAUCHBOMBE',cd:540,c:'#b0b0d0'},
 {n:'FROSTFALLE',cd:420,c:'#bfefff'},{n:'SEELENSAUGER',cd:480,c:'#7dff9a'},{n:'DOLCHFAECHER',cd:360,c:'#ff4060'},{n:'ZUFLUCHT',cd:600,c:'#fff0a0'},
 {n:'TESLASPULE',cd:480,c:'#9fe8ff'},{n:'DORNENRANKEN',cd:480,c:'#9ae04a'},{n:'WINDSPRUNG',cd:300,c:'#bff4ff'},{n:'KRIEGSSCHREI',cd:480,c:'#ffb040'}];
const S2N=[['RICHTSPRUNG','FLINKER SPRUNG','HIMMELSSATZ','GEBETSSPRUNG','KREUZSCHLAG','SEGENSSPRUNG','DOPPELGERICHT','EWIGER SPRUNG'],
 ['GRANITBROCKEN','SCHNELLWURF','STEINLAWINE','GEROELLHAGEL','MEGALITH','STEINHAUT-WURF','BERGSTURZ','DAUERFEUER'],
 ['STAHLHAKEN','ZUGKETTE','LANGE KETTE','SCHNELLHAKEN','SCHLAECHTERHAKEN','BLUTKETTE','DOPPELHAKEN','KETTENWIRBEL'],
 ['GIFTRAUCH','SCHNELLRAUCH','NEBELWAND','SCHATTENNEBEL','TODESNEBEL','HEILRAUCH','DOPPELBOMBE','DAUERNEBEL'],
 ['EISZAHN','SCHNELLFROST','FALLENFELD','GLETSCHERNETZ','PERMAFROST-FALLE','FROSTBLUT','ZWILLINGSFALLE','EWIGES EIS'],
 ['SEELENBISS','HUNGERGRIFF','EWIGER DURST','SCHNELLSOG','SEELENFRASS','LEBENSRAUB','DOPPELSOG','GIERSCHLUND'],
 ['BLUTKLINGEN','FLINKE HAND','KLINGENREGEN','WURFRAUSCH','HERZSTICH','BLUTTRANK','DOPPELFAECHER','KLINGENSTURM'],
 ['LICHTSCHILD','GEBET','GROSSE HALLE','SEGENSKREIS','HIMMELSZORN','ENGELSHAUCH','DOPPELSEGEN','EWIGES LICHT'],
 ['HOCHSPANNUNG','SCHNELLSPULE','DAUERSTROM','KURZSCHLUSS','BLITZTURM','LADESTROM','DOPPELSPULE','UEBERLADUNG'],
 ['GIFTDORN','WILDWUCHS','DORNENMEER','SCHNELLWUCHS','BLUTROSE','LEBENSSAFT','DOPPELRANKE','EWIGER WALD'],
 ['STURMKLINGE','RUECKENWIND','ORKANSPRUNG','BOE','TAIFUN','AUFWIND','DOPPELSPRUNG','WIRBELWIND'],
 ['DONNERRUF','KAMPFRUF','BESTIENSCHREI','URSCHREI','TODESGEBRUELL','HEILENDER RUF','DOPPELSCHREI','EWIGES GEBRUELL']];
const S2X=['Laengerer, breiterer Sprung','Wirft 2 Felsen','Laengere Kette, laengere Betaeubung','Groessere Rauchwolke','Bis zu 3 Fallen, staerkerer Frost','Saugt laenger','7 Dolche statt 5','Groessere Zuflucht',
 'Spule haelt laenger','Groesserer Dornenring','Weiterer Windsprung','Groesserer Schrei'];
const S2D=[['+30% Schaden','-20% Abklingzeit'],[null,'-20% Abklingzeit'],['+40% Schaden','Heilt dich beim Einsatz (10%)'],['Wird doppelt ausgeloest','Halbe Abklingzeit']];
const EVOLV2=[7,13,20,24];
const S2E=(ci,t,i)=>({n:S2N[ci][t*2+i],d:S2D[t][i]||S2X[ci]});
const arFriend=(a,b)=>!Wv||!Wv.arena||a===b||(Wv.am!=='ffa'&&a.team===b.team);
function special2(p,again){const E2=p.e2||[-1,-1,-1,-1],dm=1+(E2[0]===0?.3:0)+(E2[2]===0?.4:0),cdM=(E2[0]===1?.8:1)*(E2[1]===1?.8:1)*(E2[3]===1?.5:1),x=E2[1]===0?1:0;
 const C=CHARS[p.ci],s=C.str*dm,S=S2[p.ci],V=Wv,t=nearestMon(p,220);
 p.aim=t?Math.atan2((t.y-p.y)*1.25,t.x-p.x):V&&V.v3&&p.la!=null?p.la:(p.f>0?0:Math.PI);p.f=Math.cos(p.aim)>=0?1:-1;const ca=Math.cos(p.aim),sa=Math.sin(p.aim)*.8;
 if(!again){p.cd2m=Math.round(S.cd*(1-(p.st.cdr||0))*cdM);p.cd2=p.cd2m;if(E2[2]===1){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.1);ev({k:'heal',x:p.x,y:p.y-30,c:'#7dff9a'})}if(E2[3]===0)p.echo2=32}ev({k:'num',x:p.x,y:p.y-60,v:S.n+'!',c:S.c});ev({k:'sfx',s:'magic'});
 const hv=getMove(p.ci,'heavy');p.mv=hv;p.hitC=false;p.act='heavy';p.at=hv.s;
 switch(p.ci){
 case 0:p.rush={t:16+x*8,a:p.aim,hs:[],dmg:14*s,kb:3,step:6.4,w:14+x*6,end:'nova'};p.mv=null;p.act='dash';ev({k:'sfx',s:'dash'});break;
 case 1:for(let i=0;i<=x;i++){const a=p.aim+(x?(i-.5)*.3:0);V.proj.push({t:'rock',x:p.x+Math.cos(a)*12,y:p.y+Math.sin(a)*9.6,vx:Math.cos(a)*3.8,vy:Math.sin(a)*3.04,o:p.slot,age:0,dmg:26*s,hs:[]})}break;
 case 2:V.proj.push({t:'hook',x:p.x+ca*10,y:p.y+sa*10,vx:ca*7,vy:sa*7,o:p.slot,age:0,dmg:16*s,lim:x?36:24,sn:x?55:30});break;
 case 3:V.proj.push({t:'smoke',x:p.x,y:p.y,vx:0,vy:0,o:p.slot,age:0,dmg:4*s,r:x?64:44});p.invis=60;p.inv=Math.max(p.inv,30);ev({k:'puff',x:p.x,y:p.y-10,c:'#8a8aa0',n:30});break;
 case 4:{const mine=V.proj.filter(q=>q.t==='trap'&&q.o===p.slot&&!q.dead);if(mine.length>=2+x)mine[0].dead=true;V.proj.push({t:'trap',x:p.x+ca*22,y:p.y+sa*22,vx:0,vy:0,o:p.slot,age:0,dmg:28*s,fz:x?170:110});break}
 case 5:if(t&&dist(p,t)<150)p.drain={t:x?120:72,tg:t};else{p.cd2=60;ev({k:'num',x:p.x,y:p.y-46,v:'KEIN ZIEL',c:'#9ab'})}break;
 case 6:for(let i=-2-x;i<=2+x;i++){const a=p.aim+i*.2;V.proj.push({t:'dagger',x:p.x+Math.cos(a)*8,y:p.y+Math.sin(a)*6.4,vx:Math.cos(a)*6,vy:Math.sin(a)*4.8,o:p.slot,age:0,dmg:9*s})}break;
 case 7:V.proj.push({t:'sanct',x:p.x,y:p.y,vx:0,vy:0,o:p.slot,age:0,dmg:5*s,r:x?74:54});ev({k:'ring',x:p.x,y:p.y,r:x?74:54,c:'#fff0a0'});break;
 case 8:{for(const q of V.proj)if(q.t==='coil'&&q.o===p.slot)q.dead=true;V.proj.push({t:'coil',x:p.x+ca*16,y:p.y+sa*16,vx:0,vy:0,o:p.slot,age:0,dmg:9*s,life:x?420:260});ev({k:'sfx',s:'build'});break}
 case 9:V.proj.push({t:'thorns',x:p.x,y:p.y,vx:0,vy:0,o:p.slot,age:0,dmg:6*s,r:x?70:52});ev({k:'sfx',s:'summon'});break;
 case 10:p.rush={t:12+x*6,a:p.aim,hs:[],dmg:12*s,kb:2,step:8,w:16};p.mv=null;p.act='dash';p.inv=Math.max(p.inv,14);ev({k:'sfx',s:'dash'});ev({k:'puff',x:p.x,y:p.y-10,c:'#e0f8ff',n:16});break;
 case 11:{const r=x?95:70;for(const m of V.M)if(m.act!=='die'&&!m.down&&dist(p,m)<r+MT[m.t].r)hitMon(p,m,14*s,{kb:5,frz:40});p.shield=Math.max(p.shield,150);ev({k:'ring',x:p.x,y:p.y,r,c:'#ffb040'});ev({k:'ring',x:p.x,y:p.y,r:r*.6,c:'#ffe0a0'});ev({k:'shake',v:6});ev({k:'sfx',s:'roar'});break}}}
function updS2(p,C){if(p.cd2>0)p.cd2--;if(p.echo2>0&&--p.echo2===0&&!p.down)special2(p,true);if(p.invis>0&&!(Wv&&Wv.arena))p.invis--;
 if(p.drain){const D=p.drain,t=D.tg;D.t--;if(!t||t.act==='die'||t.down||t.hp<=0||dist(p,t)>170||D.t<=0)p.drain=null;
  else{p.drx=t.x;p.dry=t.y-MT[t.t].h*.5;if(D.t%10===0){const d=hitMon(p,t,7*C.str,{chain:true,col:'#7dff9a'});p.hp=Math.min(p.maxhp,p.hp+Math.max(3,(d||0)*.8));ev({k:'heal',x:p.x,y:p.y-30,c:'#7dff9a'})}}}}
function drawDrain(p){if(p.down)return;const tx=p.drain?p.drx:p.dr?p.dr[0]:null;if(tx==null)return;const ty=p.drain?p.dry:p.dr[1],sx=p.x+p.f*6,sy=p.y-30;
 ctx.save();for(const[w,c,a]of[[5,'#3ddc84',.3],[2,'#b0ffc8',.9]]){ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=12;i++){const u=i/12,x=sx+(tx-sx)*u,y=sy+(ty-sy)*u+Math.sin(u*10+tick*.4)*4*Math.sin(u*Math.PI);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
 for(let i=0;i<3;i++){const u=((tick*.03+i/3)%1);circ(ctx,tx+(sx-tx)*u,ty+(sy-ty)*u,1.8,'#e0ffe8')}ctx.restore()}

// ---------------------------------------------------------- 3 GEGEN 3 (ARENA)
const AMODES=[{k:'tdm',n:'TEAM-DEATHMATCH',s:'TDM',d:'Erstes Team mit 15 Kills gewinnt',goal:15},{k:'ctp',n:'CAPTURE THE PRINCESS',s:'PRINZESSIN',d:'Feindliche Prinzessin heimbringen, eigene muss zuhause sein',goal:3},
 {k:'ffa',n:'JEDER GEGEN JEDEN',s:'FFA',d:'Wer zuerst 10 Kills hat, gewinnt',goal:10}];
const AW={w:960,h:620},TCOL=['#4fa8ff','#ff5050'],TNM=['BLAU','ROT'],FFAC=['#ff5a5a','#4fa8ff','#5fe070','#ffd040','#c060ff','#ff9a3a'];
const ABASE=[{x:95,y:310},{x:865,y:310}],FFASP=[[130,130],[480,95],[830,130],[830,500],[480,535],[130,500]];
const APIL=[[300,170],[660,170],[300,450],[660,450]],ACRT=[[480,190],[480,430],[395,310],[565,310],[220,140],[740,480],[220,480],[740,140],[360,240],[600,380],[175,225],[785,395]];
// Kartenabhaengige Zugriffe: 2D = feste Konstanten oben, 3D-Karte (Wv.v3) = K3D.M
const AR0=[],arV3=()=>!!(Wv&&Wv.v3),arSz=()=>arV3()?K3D.M:AW,arBs=t=>arV3()?K3D.M.base[t]:ABASE[t],arFf=s=>arV3()?K3D.M.ffa[s]:FFASP[s],arPl=()=>arV3()?AR0:APIL;
const AP=[{t:['#1f4b5c','#1b4352'],g:'#123441',w:'#2a6e84',wd:'#173f50',tr:'#b08a3a',out:'#04131c'},{t:['#2c1d18','#241713'],g:'#120a08',w:'#4a3026',wd:'#2a1810',tr:'#b8501a',out:'#0a0302'},
 {t:['#6d8aa4','#64809a'],g:'#4a6680',w:'#a8c4d8',wd:'#7a98b0',tr:'#d0ecff',out:'#0a1a2a'},{t:['#1c2618','#182214'],g:'#0c120a',w:'#3a2a1c',wd:'#1a120a',tr:'#4a6a2a',out:'#020402'}];
Object.assign(MT,{hero:{n:'Held',r:9,h:46,k:'hero'},comp:{n:'Begleiter',r:7,h:24,k:'comp'},crate:{n:'Kiste',r:12,h:22,k:'crate',boss:true},tower:{n:'Turm',r:11,h:34,k:'tower',boss:true}});
const COMPS={fee:{n:'IRRLICHT-FEE',hp:.2,dmg:6,cd:70,rg:95,sp:1.6,col:'#9fffe0'},drache:{n:'MINI-DRACHE',hp:.22,dmg:8,cd:80,rg:55,sp:1.4,col:'#ff8a30'},
 fuchs:{n:'GLUTFUCHS',hp:.2,dmg:5,cd:40,rg:16,sp:1.9,col:'#ff9a40'},golem:{n:'KRISTALLGOLEM',hp:.3,dmg:9,cd:70,rg:18,sp:1.1,col:'#9fd8ff'}},COMPK=Object.keys(COMPS);
const CGOLEM={scale:.55,helm:'bucket',weapon:'hammer',col:'#6a9ac0',leg:'#3a5a78',acc:'#bff4ff',pa:2.4,sex:'m',spikes:true,glow:'#9fe8ff'};
const PRC=[0,1].map(t=>Object.assign({},CHARS[7],{scale:.8,wings:false,col:t?'#c02040':'#2a60c0',cape:t?'#ffd0e0':'#d0e0ff',weapon:'none',wv:'none',shield:null,mark:'crown',glow:'#ffe8a0',wg:null,acc:'#ffd040',fly:false}));
let CAM={x:480,y:310};
function startArena(cfg){
 ARENA.x0=22;ARENA.x1=AW.w-22;ARENA.y0=24;ARENA.y1=AW.h-16;const am=AMODES[cfg.am].k;
 Wv={arena:true,am,ami:cfg.am,df:cfg.df??1,world:cfg.wd||0,P:[],M:[],proj:[],tw:[],al:[],wave:4,phase:'intro',pt:0,bt:0,q:[],spT:0,frame:0,mid:1000,np:6,over:null,qn:0,
  timer:180*60,score:am==='ffa'?[0,0,0,0,0,0]:[0,0],feed:[],pk:[],pkT:600,egT:900,win:-1,en:[],banner:AMODES[cfg.am].n,bsub:AMODES[cfg.am].d,
  cr:ACRT.map(([x,y],i)=>({x,y,hp:60,maxhp:60,t:'crate',isCrate:true,id:2000+i,act:'idle',flash:0})),
  prin:am==='ctp'?[0,1].map(t=>({t,hx:t?820:140,hy:310,x:t?820:140,y:310,car:-1,st:'home',dt:0})):[]};
 if(cfg.v3)H3.init(Wv,cfg.mp);
 for(let s=0;s<6;s++){const p=mkWP(s,cfg.c[s]);Object.assign(p,{team:am==='ffa'?s:cfg.tm[s],bot:!cfg.hum[s],t:'hero',isHero:true,id:900+s,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0});
  p.base=Math.round(CHARS[p.ci].hp*1.4);p.maxhp=p.hp=p.base;Wv.P.push(p)}
 for(const p of Wv.P)arSpawnPos(p);
 parts=[];texts=[];fxs=[];outEv=[];scene='arena';BM.open=false;const me=Wv.P[mySlot()];CAM.x=me.x;CAM.y=me.y;ev({k:'sfx',s:'wave'})}
function arSpawnPos(p){arSpawnXY(p);if(Wv.v3)H3.place(p)}
function arSpawnXY(p){const V=Wv;if(V.am==='ffa'){const q=arFf(p.slot);p.x=q[0];p.y=q[1];p.f=p.x<arSz().w/2?1:-1;return}
 const idx=V.P.filter(o=>o&&o.team===p.team&&o.slot<p.slot).length,B=arBs(p.team);p.x=B.x+(p.team?12:-12);p.y=B.y+(idx-1)*40;p.f=p.team?-1:1}
function arRespawn(p){Object.assign(p,{down:false,hp:p.maxhp,act:'idle',at:0,mv:null,rush:null,spin:0,inv:90,stun:0,kvx:0,kvy:0,drain:null,buf:null,stp:0});arSpawnPos(p);ev({k:'puff',x:p.x,y:p.y-12,c:'#ffffff',n:18});ev({k:'ring',x:p.x,y:p.y,r:30,c:'#ffffff'})}
function arEnemies(){const V=Wv;V.en=V.P.map(p=>{if(!p)return[];const L=[];
 for(const q of V.P)if(q&&q!==p&&!q.down&&!q.gone&&q.team!==p.team)L.push(q);
 for(const a of V.al)if(a.isComp&&a.act!=='die'&&V.P[a.o]&&V.P[a.o].team!==p.team)L.push(a);
 for(const t of V.tw)if(!t.dead&&t.hp>0&&V.P[t.o]&&V.P[t.o].team!==p.team)L.push(t);
 for(const c of V.cr)if(c.hp>0)L.push(c);if(V.v3)H3.targets(L);return L})}
function hitArena(p,m,base,o={}){const V=Wv;if(!p||!m||m.down||m.gone||m.dead||(!m.isHero&&m.hp<=0)||m.act==='die')return 0;
 if(V.v3){if(!H3.canHit(p,m,o))return 0;if(m.wl){m=m.wl;if(!H3.hitWall(m,p))return 0}}
 const st=p.st||{},crit=Math.random()<(st.crit||.05)*(o.critx||1);let d=base*(st.dmg||1)*(1+.03*((p.lvl||1)-1))*(crit?2+(st.critd||0):1)*(o.mul||1);
 if(m.isHero){d*=.6;if(m.inv>0)return 0;const hp0=m.hp;hurtP(m,d,null);if(m.hp===hp0)return 0;m.inv=Math.min(m.inv,5);const dd=hp0-Math.max(0,m.hp);p.dmg+=dd;if(p.isHero)gainXP(p,dd*1.2);
  if(crit)ev({k:'crit',x:m.x,y:m.y-26});
  if(o.kb){const dx=m.x-(o.sx??p.x),dy=m.y-(o.sy??p.y),L=Math.hypot(dx,dy)||1;m.kvx=dx/L*o.kb*.7;m.kvy=dy/L*o.kb*.55}
  if(o.frz)m.stun=Math.max(m.stun||0,Math.min(50,o.frz*.35));
  if(st.ls>0)p.hp=Math.min(p.maxhp,p.hp+dd*st.ls);if(o.heal)p.hp=Math.min(p.maxhp,p.hp+dd*o.heal);
  treffer(p,m,o,crit,m.down);if(m.down)arKO(m,p);return dd}
 m.hp-=d;m.flash=5;ev({k:'num',x:m.x,y:m.y-MT[m.t].h-4,v:Math.round(d),c:crit?'#ff2a2a':'#d8d8d8'});
 if(m.isComp)treffer(p,m,o,crit);else if(!PJ&&!o.chain&&!o.dt&&o.st)wucht(p,Math.min(2,o.st),12);
 if(m.hp<=0){if(m.isWall||m.isBar)H3.broke(m,p);else if(m.isCrate){arBreak(m);if(p.isHero)gainXP(p,15)}else if(m.isComp){m.act='die';m.at=0;ev({k:'puff',x:m.x,y:m.y-10,c:COMPS[m.ct].col,n:16})}}
 return d}
function arKO(v,k){const V=Wv;v.rsp=V.am==='ffa'?180:240;v.deaths++;v.stun=0;v.kvx=v.kvy=0;v.drain=null;
 if(k&&k.isHero&&k!==v){k.kills++;gainXP(k,100+(v.lvl||1)*10);if(V.am==='tdm')V.score[k.team]++;if(V.am==='ffa')V.score[k.slot]++;ev({k:'num',x:k.x,y:k.y-64,v:'KO!',c:'#ffd040',b:true})}
 V.feed.unshift([k?k.ci:-1,k?k.slot:-1,v.ci,v.slot]);if(V.feed.length>4)V.feed.length=4;
 for(const q of V.prin)if(q.car===v.slot){q.car=-1;q.st='drop';q.x=v.x;q.y=v.y;q.dt=480;v.st.spd/=.9;ev({k:'num',x:v.x,y:v.y-40,v:'PRINZESSIN FALLEN GELASSEN!',c:'#ffd0f0'})}
 ev({k:'puff',x:v.x,y:v.y-12,c:'#ffffff',n:16});arCheckWin()}
function arCheckWin(){const V=Wv;if(V.phase!=='fight')return;const g=AMODES[V.ami].goal;let w=-1;V.score.forEach((s,i)=>{if(s>=g)w=i});
 if(w<0&&V.timer>0)return;if(w<0){const mx=Math.max(...V.score),ws=V.score.map((s,i)=>s===mx?i:-1).filter(i=>i>=0);w=ws.length===1?ws[0]:-2}
 V.win=w;V.phase='over';V.pt=0;ev({k:'sfx',s:'ult'});ev({k:'shake',v:8})}
function arBreak(c){ev({k:'puff',x:c.x,y:c.y-8,c:'#a8743a',n:24});ev({k:'dust',x:c.x,y:c.y,d:1});ev({k:'dust',x:c.x,y:c.y,d:-1});ev({k:'sfx',s:'heavy'});
 const V=Wv;if(Math.random()<.35&&V.pk.filter(k=>k.k!=='egg').length<4)V.pk.push({k:Math.random()<.5?'mortar':'arrow',x:c.x,y:c.y})}
function arFree(){if(Wv.v3)return H3.free();for(let i=0;i<30;i++){const x=rnd(260,700),y=rnd(140,480);if([...ACRT,...APIL].every(([a,b])=>Math.hypot(a-x,b-y)>34))return{x,y}}return{x:480,y:310}}
function hatchComp(p,k){const V=Wv;for(const a of V.al)if(a.isComp&&a.o===p.slot&&a.act!=='die'){a.act='die';a.at=0}
 const ct=COMPK[Math.random()*COMPK.length|0],K=COMPS[ct],hp=Math.round(p.maxhp*K.hp);
 V.al.push({o:p.slot,x:k.x,y:k.y,f:p.f,act:'walk',at:0,cd:30,life:1e9,kind:'comp',ct,isComp:true,t:'comp',id:++V.mid,hp,maxhp:hp,flash:0});
 ev({k:'ring',x:k.x,y:k.y,r:36,c:K.col});ev({k:'puff',x:k.x,y:k.y-8,c:'#fff0c0',n:26});ev({k:'num',x:k.x,y:k.y-50,v:K.n+'!',c:K.col,b:true});ev({k:'sfx',s:'ult'})}
function arPickups(){const V=Wv;
 if(--V.egT<=0){V.egT=1500;if(!V.pk.some(k=>k.k==='egg')){const q=V.v3?H3.egg():arFree();V.pk.push({k:'egg',x:q.x,y:q.y});ev({k:'num',x:q.x,y:q.y-40,v:'MAGISCHES EI!',c:'#e0b0ff',b:true});ev({k:'sfx',s:'magic'})}}
 if(--V.pkT<=0){V.pkT=900;if(V.pk.filter(k=>k.k!=='egg').length<2){const q=arFree();V.pk.push({k:Math.random()<.5?'mortar':'arrow',x:q.x,y:q.y})}}
 for(const k of V.pk){if(k.dead)continue;for(const p of V.P){if(!p||p.down||p.gone||Math.hypot(p.x-k.x,p.y-k.y)>16||V.v3&&!H3.lvl(p,k.x,k.y))continue;
  if(k.k==='egg'){hatchComp(p,k);k.dead=true;break}
  if(!p.item){p.item=k.k;k.dead=true;ev({k:'num',x:p.x,y:p.y-56,v:(k.k==='mortar'?'MOERSER':'BOGENTURM')+' [B]',c:'#ffd040'});ev({k:'sfx',s:'select'});break}}}
 V.pk=V.pk.filter(k=>!k.dead)}
function arPlace(p){const V=Wv,k=p.item;if(V.v3&&(K3D.rampAt(p.x,p.y)||!H3.lvl(p,p.x,p.y))){ev({k:'num',x:p.x,y:p.y-56,v:'NICHT AUF TREPPEN',c:'#ff9090'});return}if(arPl().some(([a,b])=>Math.hypot(a-p.x,b-p.y)<26))return;
 const mine=V.tw.filter(t=>t.o===p.slot&&!t.dead);if(mine.length>=2){mine[0].dead=true;mine[0].hp=0}
 const hp=k==='mortar'?150:170;V.tw.push({o:p.slot,ty:k,x:p.x,y:p.y,hp,maxhp:hp,cd:30,f:p.f,sh:0,isTw:true,t:'tower',id:++V.mid,spT:0,bl:100});ev({k:'ring',x:p.x,y:p.y,r:34,c:'#ffffff'});ev({k:'num',x:p.x,y:p.y-60,v:'TURM!',c:arCol(p),b:true});p.item=null;ev({k:'sfx',s:'build'});ev({k:'puff',x:p.x,y:p.y,c:'#d4b050',n:16})}
function arPrincess(){const V=Wv;for(const q of V.prin){
 if(q.st==='carried'){const c=V.P[q.car];if(!c||c.down||c.gone){q.st='drop';q.dt=480;q.car=-1;continue}
  q.x=c.x-c.f*10;q.y=c.y-2;const B=arBs(c.team);
  if(Math.hypot(c.x-B.x,c.y-B.y)<48&&V.prin[c.team].st!=='home'){if(V.frame%90===0)ev({k:'num',x:c.x,y:c.y-64,v:'EIGENE PRINZESSIN ZURUECKHOLEN!',c:'#ffb0d8'})}
  else if(Math.hypot(c.x-B.x,c.y-B.y)<48){V.score[c.team]++;c.st.spd/=.9;q.car=-1;q.st='home';q.x=q.hx;q.y=q.hy;ev({k:'num',x:c.x,y:c.y-64,v:'PUNKT FUER '+TNM[c.team]+'!',c:TCOL[c.team],b:true});ev({k:'ring',x:c.x,y:c.y,r:60,c:TCOL[c.team]});ev({k:'sfx',s:'ult'});ev({k:'shake',v:6});arCheckWin()}continue}
 if(q.st==='drop'&&--q.dt<=0){q.st='home';q.x=q.hx;q.y=q.hy;ev({k:'puff',x:q.x,y:q.y-14,c:'#ffd0f0',n:16})}
 for(const p of V.P){if(!p||p.down||p.gone||Math.hypot(p.x-q.x,p.y-q.y)>16||V.v3&&!H3.lvl(p,q.x,q.y))continue;
  if(p.team!==q.t){if(V.prin.some(o=>o.car===p.slot))continue;q.st='carried';q.car=p.slot;p.st.spd*=.9;ev({k:'num',x:p.x,y:p.y-64,v:'PRINZESSIN GESCHNAPPT!',c:'#ffb0e0',b:true});ev({k:'sfx',s:'select'});break}
  if(q.st==='drop'){q.st='home';q.x=q.hx;q.y=q.hy;ev({k:'num',x:p.x,y:p.y-56,v:'GERETTET!',c:'#7dff9a'});ev({k:'sfx',s:'select'});break}}}}
function arCollide(e,r=9){for(const[cx,cy]of arPl()){const dx=e.x-cx,dy=e.y-cy,d=Math.hypot(dx,dy),R=14+r;if(d<R&&d>0){e.x=cx+dx/d*R;e.y=cy+dy/d*R}}
 for(const c of Wv.cr)if(c.hp>0){const dx=e.x-c.x,dy=e.y-c.y,d=Math.hypot(dx,dy),R=12+r;if(d<R&&d>0){e.x=c.x+dx/d*R;e.y=c.y+dy/d*R}}}
function botIn(p){if(Wv.v3)return H3.bot(p);const V=Wv,o={ax:0,ay:0};if(p.down)return o;const A=p.ai||(p.ai={wx:480,wy:310,wt:0,role:V.P.filter(q=>q&&q.team===p.team&&q.slot<p.slot).length,st:p.slot});
 const lvl=[.45,.75,1.05][V.df??1];let tg=null,bd=1e9;for(const q of V.P){if(!q||q.down||q.gone||q.team===p.team||q.invis>0)continue;const d=dist(p,q);if(d<bd){bd=d;tg=q}}
 let gx=null,gy=null;const carrying=V.prin.some(q=>q.car===p.slot);
 if(V.am==='ctp'){if(carrying){gx=ABASE[p.team].x;gy=ABASE[p.team].y}else{const own=V.prin[p.team],enP=V.prin[1-p.team];
   if(own.st==='carried'){const c=V.P[own.car];gx=c.x;gy=c.y}else if(own.st==='drop'){gx=own.x;gy=own.y}
   else if(A.role<2&&enP.st!=='carried'){gx=enP.x;gy=enP.y}else if(A.role===2){gx=ABASE[p.team].x+(p.team?-70:70);gy=310}}}
 if(!carrying&&bd>110){let pk=null,pd=170;for(const k of V.pk){const d=Math.hypot(k.x-p.x,k.y-p.y);if(d<pd&&(k.k==='egg'||!p.item)){pd=d;pk=k}}if(pk){gx=pk.x;gy=pk.y}}
 if(!carrying){const z=MITTE.ziel(p);if(z){gx=z.x;gy=z.y}}   // Kraftfeld in der Mitte (arena_mitte.js)
 const low=p.hp<p.maxhp*.3&&!carrying&&V.am!=='ffa';if(low&&bd<170){gx=ABASE[p.team].x;gy=ABASE[p.team].y}
 const fight=tg&&!low&&(bd<(gx===null?420:75))&&!(carrying&&bd>40);
 if(fight){const reach=CHARS[p.ci].reach*1.05*p.st.range,want=reach*.75;
  if(bd>want+8){gx=tg.x;gy=tg.y}else{A.st+=.035;gx=p.x+Math.cos(A.st)*24;gy=p.y+Math.sin(A.st*1.3)*24}
  if(bd<reach+12&&Math.random()<.11*lvl)o[Math.random()<.25?'heavy':'light']=true;
  if(p.cd<=0&&bd<95&&Math.random()<.04*lvl)o.special=true;if(!(p.cd2>0)&&bd<130&&Math.random()<.03*lvl)o.ult=true;
  if(p.dcd<=0&&bd>70&&bd<150&&Math.random()<.012*lvl)o.dash=true}
 if(gx===null){if(--A.wt<=0||Math.hypot(A.wx-p.x,A.wy-p.y)<20){A.wt=240;const q=arFree();A.wx=q.x;A.wy=q.y}gx=A.wx;gy=A.wy}
 if(p.item&&tg&&bd<170&&Math.random()<.02)o.build=true;
 const dx=gx-p.x,dy=gy-p.y,L=Math.hypot(dx,dy);if(L>6){o.ax=dx/L;o.ay=dy/L}
 for(const[cx,cy]of APIL.concat(V.cr.filter(c=>c.hp>0).map(c=>[c.x,c.y]))){const ex=p.x-cx,ey=p.y-cy,d=Math.hypot(ex,ey);if(d<36&&d>0){o.ax+=ex/d*.7;o.ay+=ey/d*.7}}
 const m=Math.hypot(o.ax,o.ay);if(m>1){o.ax/=m;o.ay/=m}return o}
function updComp(a,p){const V=Wv,K=COMPS[a.ct];if(a.flash>0)a.flash--;if(!p||p.gone){a.act='die';a.at=0;return}
 const t=nearestMon(a,K.rg+70);
 if(a.act==='atk'){if(a.at===12&&t&&dist(a,t)<K.rg+MT[t.t].r+12){hitMon(p,t,K.dmg,{kb:1.5,chain:true,col:K.col,sx:a.x,sy:a.y});if(K.rg>40)ev({k:'streak',a:[a.x,a.y-18],b:[t.x,t.y-MT[t.t].h*.5],c:K.col})}if(a.at>=26){a.act='walk';a.at=0}return}
 let gx=p.x-p.f*20,gy=p.y+10;if(t&&dist(a,p)<170){if(dist(a,t)<K.rg+MT[t.t].r){a.f=t.x>a.x?1:-1;if(a.cd<=0){a.act='atk';a.at=0;a.cd=K.cd;return}gx=a.x;gy=a.y}else{gx=t.x;gy=t.y}}
 const dx=gx-a.x,dy=gy-a.y,L=Math.hypot(dx,dy);if(L>4){a.x+=dx/L*Math.min(K.sp,L*.12);a.y+=dy/L*Math.min(K.sp*.8,L*.12);a.act='walk';if(Math.abs(dx)>2)a.f=dx>0?1:-1}else a.act='idle';
 a.x=clamp(a.x,ARENA.x0,ARENA.x1);a.y=clamp(a.y,ARENA.y0,ARENA.y1);arCollide(a,6)}
function arEnd(){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else if(NET.role==='guest'){}else openLobby(sel&&sel.ctrl?sel.ctrl:'bots',true)}
function stepArena(){const I=inputsAll();if(exitCheck()){quitToMenu();return}stepArenaEvo();
 const V=Wv;if(V.v3)H3.steer(I.all);if(NET.role==='guest'){sendIn(I.all);arCam();return}
 V.frame++;if(V.phase==='over'){V.pt++;if(V.pt>=330)arEnd();sendArenaSnap();arCam();return}
 if(V.phase==='intro'){if(++V.pt>=130){V.phase='fight';V.banner='';V.bsub='';ev({k:'sfx',s:'wave'})}}else if(--V.timer<=0){V.timer=0;arCheckWin()}
 arEnemies();
 for(const p of V.P){if(!p)continue;const rem=!p.bot&&p.slot!==mySlot()?remoteIn(p.slot):null;if(p.down){if(p.stp>0)p.stp--;else p.at++;if(V.v3)H3.fall(p);if(--p.rsp<=0)arRespawn(p);continue}
  let inp=V.phase!=='fight'?{ax:0,ay:0}:p.bot?botIn(p):rem||I.all;
  if(p.stun>0){if(!p.bot)bufW(p,inp);p.stun--;inp={ax:0,ay:0};if(p.stun%12===0)ev({k:'spark',x:p.x,y:p.y-48,c:'#ffe080'})}
  if((p.kvx||p.kvy)&&!(p.stp>0)){p.x+=p.kvx;p.y+=p.kvy;p.kvx*=.8;p.kvy*=.8;if(Math.abs(p.kvx)+Math.abs(p.kvy)<.1)p.kvx=p.kvy=0}
  if(V.phase==='fight'&&V.frame%60===0)gainXP(p,4);if(p.bot&&p.evoQ.length)chooseEvo(p.slot,Math.random()*2|0);
  if(inp.build&&p.item)arPlace(p);inp.build=false;
  V.M=V.en[p.slot];if(V.v3)H3.hero(p,inp);else{updWP(p,inp);arCollide(p)}if(p.invis>0)p.invis--;
  if(V.am!=='ffa'&&V.frame%30===0&&p.hp<p.maxhp){const B=arBs(p.team);if(Math.hypot(p.x-B.x,p.y-B.y)<56&&(!V.v3||H3.lvl(p,B.x,B.y))){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.04);ev({k:'heal',x:p.x,y:p.y-30,c:'#7dff9a'})}}}
 if(V.v3)H3.world();else{updTowers();updAllies();updWProj()}arPickups();if(V.am==='ctp')arPrincess();V.M=[];
 sendArenaSnap();arCam()}
function arCam(){const p=Wv.P[mySlot()];if(!p)return;CAM.x+=(clamp(p.x,160,arSz().w-160)-CAM.x)*.12;CAM.y+=(clamp(p.y-14,150,arSz().h-90)-CAM.y)*.12}
function sendArenaSnap(){const V=Wv;if(NET.role!=='host'||(V.frame%2&&V.phase!=='over'))return;
 sendAll({t:'as',ph:V.phase,pt:V.pt,tm:V.timer,sc:V.score,win:V.win,fd:V.feed,b:V.banner,bs:V.bsub,
  P:V.P.map(p=>p&&{ci:p.ci,x:r1(p.x),y:r1(p.y),f:p.f,act:p.act,at:r1(p.at),mk:p.mv?p.mv.kind:0,hp:Math.ceil(p.hp),maxhp:p.maxhp,cd:p.cd,cdm:p.cdm,cd2:p.cd2,cd2m:p.cd2m,dcd:p.dcd,down:p.down,rsp:p.rsp,
   flash:p.flash,inv:p.inv,dashD:p.dashD,team:p.team,bot:p.bot,kills:p.kills,deaths:p.deaths,dmg:Math.round(p.dmg),item:p.item,invis:p.invis||0,evo:p.evo,dr:p.drain?[r1(p.drx),r1(p.dry)]:0,shield:p.shield,spin:p.spin,stun:p.stun||0,lvl:p.lvl,xp:Math.round(p.xp),evoQ:p.evoQ,aura:0,light:0,orbit:0,falcon:0,...(V.v3?{z:r1(p.z),aim:Math.round(p.aim*100)/100}:null)}),...(V.v3?{wl:V.wl.map(w=>Math.ceil(w.hp)),ba:V.bar.map(b=>Math.ceil(b.hp))}:null),
  al:V.al.map(a=>[r1(a.x),r1(a.y),a.f,a.act,a.at,a.kind,a.o,a.tx|0,a.ty|0,a.ct||0,Math.round(a.hp||0),a.maxhp||0,a.flash||0]),
  tw:V.tw.map(t=>[t.o,t.x,t.y,t.f,Math.round(t.hp),t.maxhp,t.sh,t.ty,t.bl|0]),pr:V.proj.map(p=>[p.t,r1(p.x),r1(p.y),r1(p.vx||0),r1(p.vy||0),p.age,p.r||0,p.col||0,p.o].concat(V.v3&&typeof p.z==='number'?[r1(p.z)]:[])),
  cr:V.cr.map(c=>Math.round(c.hp)),pk:V.pk.map(k=>[k.k,r1(k.x),r1(k.y)]),pn:V.prin.map(q=>[r1(q.x),r1(q.y),q.car,q.st,q.dt]),e:outEv});outEv=[]}
function applyArenaSnap(d){if(!Wv||!Wv.arena)return;const V=Wv;if(scene!=='arena')scene='arena';
 Object.assign(V,{phase:d.ph,pt:d.pt,timer:d.tm,score:d.sc,win:d.win,feed:d.fd,banner:d.b,bsub:d.bs});
 V.P=d.P.map((o,s)=>o?Object.assign(o,{slot:s,mv:o.mk?getMove(o.ci,o.mk):null,t:'hero',isHero:true,ups:{length:0}}):null);
 V.al=d.al.map(a=>({x:a[0],y:a[1],f:a[2],act:a[3],at:a[4],kind:a[5],o:a[6],tx:a[7],ty:a[8],ct:a[9],hp:a[10],maxhp:a[11],flash:a[12],isComp:a[5]==='comp'}));
 V.tw=d.tw.map(a=>({o:a[0],x:a[1],y:a[2],f:a[3],hp:a[4],maxhp:a[5],sh:a[6],ty:a[7],bl:a[8]}));V.proj=d.pr.map(a=>({t:a[0],x:a[1],y:a[2],vx:a[3],vy:a[4],age:a[5],r:a[6],col:a[7]||0,o:a[8],...(a[9]!=null?{z:a[9]}:null)}));
 if(V.v3)for(const[A,B]of[[V.wl,d.wl],[V.bar,d.ba]])if(B)B.forEach((h,i)=>{const w=A[i];if(w){if(h<w.hp)w.flash=5;w.hp=h}});
 d.cr.forEach((h,i)=>{if(V.cr[i])V.cr[i].hp=h});V.pk=d.pk.map(a=>({k:a[0],x:a[1],y:a[2]}));d.pn.forEach((a,i)=>{if(V.prin[i])Object.assign(V.prin[i],{x:a[0],y:a[1],car:a[2],st:a[3],dt:a[4]})});
 for(const e of d.e)execEvent(e)}
// --- Arena zeichnen (schraege Kamera)
const AZ=1.2,AD0=420,AHZ=-110,AFY=184;
function pj(x,y){const d=Math.max(130,AD0-(y-CAM.y)),s=AD0/d;return{x:W/2+(x-CAM.x)*s*AZ,y:AHZ+(AFY-AHZ)*s,s:s*AZ}}
function withP(x,y,fn){const q=pj(x,y);if(q.y<-100||q.y>H+130||q.x<-OX-130||q.x>W+OX+130)return;ctx.save();ctx.translate(q.x,q.y);ctx.scale(q.s,q.s);ctx.translate(-x,-y);fn();ctx.restore()}
function qd(a,b,c,d,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();ctx.fill()}
const upq=(q,h)=>({x:q.x,y:q.y-h*q.s,s:q.s});
function aBox(x,y,w,dp,h,top,front,side){const a=pj(x-w/2,y-dp/2),b=pj(x+w/2,y-dp/2),c=pj(x+w/2,y+dp/2),d=pj(x-w/2,y+dp/2);
 if(x-w/2>CAM.x)qd(a,d,upq(d,h),upq(a,h),side);else if(x+w/2<CAM.x)qd(b,c,upq(c,h),upq(b,h),side);
 qd(d,c,upq(c,h),upq(d,h),front);qd(upq(a,h),upq(b,h),upq(c,h),upq(d,h),top);return{a,b,c,d}}
function gPoly(cx,cy,r,fill,stroke,lw=1.5){ctx.beginPath();for(let i=0;i<=28;i++){const an=i/28*Math.PI*2,q=pj(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.8);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)}
 if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
function drawArenaBG(){const V=Wv,P=AP[V.world],AW=arSz();ctx.fillStyle=P.out;ctx.fillRect(-OX,0,CW,H);
 const b0=pj(0,0),b1=pj(AW.w,0),wh=64,topY=b0.y-wh*b0.s,par=(CAM.x-480)*.25;
 ctx.drawImage(ARNS[V.world],0,0,660,98,-OX-70-par,topY-150,CW+140,154);
 const ts=80,nx=Math.ceil(AW.w/ts),ny=Math.ceil(AW.h/ts),R=[];for(let j=0;j<=ny;j++){const row=[];for(let i=0;i<=nx;i++)row.push(pj(Math.min(AW.w,i*ts),Math.min(AW.h,j*ts)));R.push(row)}
 for(let j=0;j<ny;j++){const r0=R[j],r1=R[j+1];if(r1[0].y<-10||r0[0].y>H+10)continue;
  for(let i=0;i<nx;i++){const a=r0[i],b=r0[i+1],c=r1[i+1],d=r1[i];if(b.x<-OX-5&&c.x<-OX-5||a.x>W+OX+5&&d.x>W+OX+5)continue;qd(a,b,c,d,(i+j)%2?P.t[0]:P.t[1])}}
 ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle=P.g;ctx.lineWidth=1;ctx.beginPath();for(let j=0;j<=ny;j++){const a=R[j][0],b=R[j][nx];ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}for(let i=0;i<=nx;i++){const a=R[0][i],b=R[ny][i];ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}ctx.stroke();ctx.restore();
 if(V.v3)H3.floor();else{ctx.save();ctx.globalAlpha=.45;gPoly(480,310,70,null,P.tr,1.5);ctx.restore()}
 if(V.am!=='ffa')[0,1].map(arBs).forEach((B,t)=>{const pu=.15+.06*Math.sin(tick*.08);gPoly(B.x,B.y,56,TCOL[t]==='#4fa8ff'?`rgba(79,168,255,${pu})`:`rgba(255,80,80,${pu})`,TCOL[t],2);gPoly(B.x,B.y,40,null,TCOL[t],1)});
 else(V.v3?K3D.M.ffa:FFASP).forEach(([x,y],i)=>gPoly(x,y,18,null,FFAC[i],1));
 for(const q of V.prin)if(q.st!=='home')gPoly(q.hx,q.hy,14,'rgba(255,200,230,.12)','#ffb0d8',1);
 qd(b0,b1,upq(b1,wh),upq(b0,wh),P.w);ctx.fillStyle=P.wd;for(const k of[.35,.7]){const y0=b0.y-wh*k*b0.s;ctx.fillRect(b0.x,y0,b1.x-b0.x,Math.max(1,2*b0.s))}
 ctx.fillStyle=P.tr;ctx.fillRect(b0.x,topY,b1.x-b0.x,Math.max(1,3*b0.s));
 const sw=(x)=>{const g0=pj(x,0),g1=pj(x,AW.h);qd(g0,g1,upq(g1,44),upq(g0,wh),P.wd);ctx.strokeStyle=P.tr;ctx.lineWidth=2;ctx.beginPath();const u0=upq(g0,wh),u1=upq(g1,44);ctx.moveTo(u0.x,u0.y);ctx.lineTo(u1.x,u1.y);ctx.stroke()};
 sw(0);sw(AW.w)}
function drawFrontWall(){const AW=arSz(),P=AP[Wv.world],a=pj(0,AW.h),b=pj(AW.w,AW.h);if(a.y>H+40)return;qd(a,b,upq(b,12),upq(a,12),P.w);ctx.fillStyle=P.tr;const u=upq(a,12);ctx.fillRect(a.x,u.y,b.x-a.x,2)}
function drawCrate(c){const lo=c.hp<c.maxhp*.5,B=aBox(c.x,c.y,22,18,18,lo?'#8a5a2a':'#b07a40',lo?'#6a4018':'#8a5a2a','#5a3a18');
 ctx.strokeStyle='#4a2c10';ctx.lineWidth=1;const f0=upq(B.d,18),f1=B.c;ctx.beginPath();ctx.moveTo(f0.x,f0.y);ctx.lineTo(f1.x,f1.y);for(const h of[2,16]){const p1=upq(B.d,h),p2=upq(B.c,h);ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y)}ctx.stroke();
 if(c.flash>0){c.flash--;ctx.save();ctx.globalAlpha=.5;qd(B.d,B.c,upq(B.c,18),upq(B.d,18),'#fff');ctx.restore()}}
function drawPillar(x,y){const P=AP[Wv.world],B=aBox(x,y,24,24,62,shade(P.w,.2),P.w,P.wd);const q=upq(pj(x,y+12),40);ctx.fillStyle=P.tr;ctx.fillRect(q.x-3*q.s,q.y,6*q.s,3*q.s);
 const t=upq(B.d,62),t2=upq(B.c,62);ctx.fillStyle=P.tr;ctx.fillRect(t.x,t.y-2,t2.x-t.x,Math.max(1,2*q.s))}
function drawComp(a){const K=COMPS[a.ct]||COMPS.fee,al=a.act==='die'?Math.max(0,1-a.at/24):1,atk=a.act==='atk';ctx.save();ctx.globalAlpha*=al;
 ctx.strokeStyle=PCOL[a.o]||'#fff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(a.x,a.y+1,8,2.4,0,0,7);ctx.stroke();
 switch(a.ct){
 case'fee':{const y=a.y-18+Math.sin(tick*.12+a.o)*3,x=a.x;for(const sd of[-1,1]){ctx.save();ctx.globalAlpha*=.6;ell(ctx,x+sd*5,y-3+Math.sin(tick*.6)*1.5,5,2.6,'#e0fff8');ctx.restore()}
  const g=ctx.createRadialGradient(x,y,1,x,y,12);g.addColorStop(0,'rgba(160,255,224,.7)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-12,y-12,24,24);circ(ctx,x,y,3.4,a.flash>0?'#fff':K.col);circ(ctx,x,y,1.8,'#ffffff');break}
 case'drache':{const b={type:'dragon',col:'#3a7a4a',eye:'#ffd040',breath:'#ff8a30'},st={l:atk?.5:0,j:atk?1:0,r:0,d:0,br:0,air:.4};ctx.save();ctx.translate(a.x,a.y-4-Math.sin(tick*.1)*2);ctx.scale(a.f*.12,.12);BEASTFN.dragon(ctx,b,st,tick);ctx.restore();
  if(atk&&a.at>8&&a.at<24)for(let i=0;i<4;i++)circ(ctx,a.x+a.f*(16+i*6),a.y-10+rnd(-2,2),3-i*.5,i%2?'#ff8a30':'#ffd060');break}
 case'fuchs':drawWolfS({x:a.x,y:a.y,f:a.f,at:a.at,act:atk?'wind':'walk'},{col:'#d86a20',eye:'#ffd040',wind:14},a.flash>0?'#fff':'#e07a30');for(let i=0;i<3;i++)circ(ctx,a.x-a.f*(12+i*3),a.y-14-i*2+Math.sin(tick*.3+i),1.6-i*.4,'#ffb040');break;
 case'golem':drawFighter(ctx,CGOLEM,a.x,a.y,a.f,atk?(a.at<10?H_WIND:H_HIT):poseOf({act:a.act==='walk'?'walk':'idle',at:tick,ground:true}),1,{shadow:true,gy:a.y,flash:a.flash});break}
 ctx.restore();if(a.maxhp&&a.hp<a.maxhp&&a.act!=='die'){ctx.fillStyle='#200';ctx.fillRect(a.x-8,a.y-32,16,2);ctx.fillStyle=PCOL[a.o]||'#7dff9a';ctx.fillRect(a.x-8,a.y-32,16*Math.max(0,a.hp/a.maxhp),2)}}
function drawPickup(k){const b=Math.sin(tick*.08+k.x)*2.5,y=k.y-10+b;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(k.x,k.y+1,7-b*.4,2.2,0,0,7);ctx.fill();ctx.restore();
 if(k.k==='egg'){const g=ctx.createRadialGradient(k.x,y-4,2,k.x,y-4,22);g.addColorStop(0,'rgba(224,176,255,.6)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(k.x-22,y-26,44,44);
  ell(ctx,k.x,y-5,7,9,OUT);ell(ctx,k.x,y-5,6,8,'#f4ecff');for(const[dx,dy,c]of[[-2,-9,'#b060ff'],[3,-5,'#5fe8ff'],[-3,-1,'#ffd040'],[2,1,'#b060ff']])circ(ctx,k.x+dx,y+dy-1,1.4,c);
  if(tick%20<10)circ(ctx,k.x+Math.cos(tick*.1)*10,y-8+Math.sin(tick*.13)*8,1,'#fff')}
 else{const m=k.k==='mortar';ctx.fillStyle=OUT;ctx.fillRect(k.x-7,y-12,14,12);ctx.fillStyle=m?'#8a5a2a':'#6a5a3a';ctx.fillRect(k.x-6,y-11,12,10);ctx.fillStyle='#d4b050';ctx.fillRect(k.x-6,y-11,12,2);
  if(m)circ(ctx,k.x,y-5,3,'#2e2e36');else{ctx.strokeStyle='#e8d8b0';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(k.x-1,y-5,4,-1.2,1.2);ctx.stroke()}
  txt(m?'MOERSER':'BOGENTURM',k.x,y-23,8,'#ffd040','center')}}
function drawPrincess(q){const C=PRC[q.t],car=q.st==='carried',lift=car?14:0;
 if(!car){const g=ctx.createRadialGradient(q.x,q.y-20,2,q.x,q.y-20,28);g.addColorStop(0,'rgba(255,220,240,.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(q.x-28,q.y-48,56,56)}
 drawFighter(ctx,C,q.x,q.y-lift,q.x<arSz().w/2?1:-1,poseOf(car?{act:'hit',at:tick%12,ground:false,stunMax:12}:{act:'idle',at:tick,ground:true}),.85,{shadow:!car,gy:q.y});
 if(car&&tick%40<26)txt('HILFE!',q.x,q.y-66,8,'#ffb0d0','center');if(q.st==='drop')txt(String(Math.ceil((q.dt||0)/60)),q.x,q.y-58,8,'#ffd0f0','center')}
const AGROUND=['trap','sanct','slam','crack','thorns'];
function arFX(){const F0=fxs,T0=texts;texts=[];
 for(const f of F0){let x=f.x,y=f.y;if(f.k==='upfx'){const p=Wv.P[f.s];if(!p)continue;x=p.x;y=p.y}else if(x==null){const pt=f.p?f.p[f.p.length-1]:f.b||f.a;if(!pt)continue;x=pt[0];y=pt[1]}fxs=[f];withP(x,y,drawFX)}
 fxs=[];for(const t of T0){texts=[t];withP(t.x,t.y+30,drawFX)}fxs=F0;texts=T0}
function drawArena(){const V=Wv;ctx.save();if(shake>0)ctx.translate(rnd(-shake,shake)|0,rnd(-shake,shake)|0);
 drawArenaBG();
 for(const p of V.proj)if(AGROUND.includes(p.t))withP(p.x,p.y,()=>drawWProj(p));
 const L=[];for(const c of V.cr)if(c.hp>0)L.push({y:c.y+9,f:()=>drawCrate(c)});if(V.v3)H3.flat(L);for(const[x,y]of arPl())L.push({y:y+12,f:()=>drawPillar(x,y)});
 for(const p of V.P)if(p&&!p.gone)L.push({y:p.y,f:()=>{const iv=p.invis>0;if(iv){ctx.save();ctx.globalAlpha=p.slot===mySlot()?.5:.15}withP(p.x,p.y,()=>{drawWPlayer(p);drawDrain(p)});if(iv)ctx.restore()}});
 for(const a of V.al)L.push({y:a.y,f:()=>withP(a.x,a.y,()=>a.kind==='comp'?drawComp(a):drawAlly(a))});
 for(const t of V.tw)L.push({y:t.y,f:()=>withP(t.x,t.y,()=>{drawTowerHL(t);drawTower(t);drawTowerBlink(t)})});for(const k of V.pk)L.push({y:k.y,f:()=>withP(k.x,k.y,()=>drawPickup(k))});
 for(const q of V.prin)L.push({y:q.y+.5,f:()=>withP(q.x,q.y,()=>drawPrincess(q))});for(const p of V.proj)if(!AGROUND.includes(p.t))L.push({y:p.y,f:()=>withP(p.x,p.y,()=>drawWProj(p))});
 L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());drawFrontWall();
 for(const p of parts){const q=pj(p.x,p.y);ctx.fillStyle=p.c;ctx.fillRect(q.x|0,q.y|0,Math.max(1,p.s*q.s),Math.max(1,p.s*q.s))}
 arFX();ctx.restore();arenaHUD()}
const fmtT=f=>{const s=Math.ceil(f/60);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
const arName=p=>p.slot===mySlot()?'DU':p.bot?CHARS[p.ci].short:'P'+(p.slot+1);
const arCol=p=>Wv.am==='ffa'?FFAC[p.slot]:TCOL[p.team];
function arenaHUD(){const V=Wv,me=V.P[mySlot()];drawExit();
 ctx.fillStyle='rgba(2,16,28,.82)';ctx.fillRect(W/2-78,17,156,26);ctx.strokeStyle='#b08a3a';ctx.strokeRect(W/2-77.5,17.5,155,25);
 txt(fmtT(V.timer),W/2,20,8,V.timer<1800?'#ff8080':'#f0d080','center');txt(AMODES[V.ami].s,W/2,31,8,'#7a9aaa','center');
 if(V.am!=='ffa'){txt(String(V.score[0]),W/2-46,20,16,TCOL[0],'center');txt(String(V.score[1]),W/2+46,20,16,TCOL[1],'center');
  if(V.am==='ctp')V.prin.forEach((q,t)=>txt(q.st==='home'?'SICHER':q.st==='carried'?'ENTFUEHRT!':'AM BODEN',t?W/2+44:W/2-44,46,8,q.st==='home'?'#7a9aaa':'#ffb0d8','center'))}
 else{const rk=V.P.filter(Boolean).slice().sort((a,b)=>V.score[b.slot]-V.score[a.slot]);txt(String(me?V.score[me.slot]:0),W/2-50,20,16,me?FFAC[me.slot]:'#fff','center');txt(String(V.score[rk[0].slot]),W/2+50,20,16,FFAC[rk[0].slot],'center');txt('DU',W/2-50,36,8,'#9ab','center');txt('BESTER',W/2+50,36,8,'#9ab','center')}
 // Minimap
 const my=4;let mh=64;if(V.v3)mh=H3.mini()-my;else{const mx=W-102,mw=98,sx=mw/AW.w,sy=mh/AW.h;ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(mx,my,mw,mh);ctx.strokeStyle='#1f4a5a';ctx.strokeRect(mx+.5,my+.5,mw-1,mh-1);
 if(V.am!=='ffa')ABASE.forEach((B,t)=>{ctx.globalAlpha=.4;circ(ctx,mx+B.x*sx,my+B.y*sy,5,TCOL[t]);ctx.globalAlpha=1});
 ctx.fillStyle='#6a5030';for(const c of V.cr)if(c.hp>0)ctx.fillRect(mx+c.x*sx-1,my+c.y*sy-1,2,2);ctx.fillStyle='#8a9aa0';for(const[x,y]of APIL)ctx.fillRect(mx+x*sx-1.5,my+y*sy-1.5,3,3);
 for(const k of V.pk)circ(ctx,mx+k.x*sx,my+k.y*sy,1.6,k.k==='egg'?'#e0b0ff':'#ffd040');for(const q of V.prin)circ(ctx,mx+q.x*sx,my+q.y*sy,2,'#ffb0d8');
 for(const p of V.P)if(p&&!p.down&&!(p.invis>0&&me&&p.team!==me.team)){circ(ctx,mx+p.x*sx,my+p.y*sy,2.2,arCol(p));if(p===me){ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(mx+p.x*sx,my+p.y*sy,3.5,0,7);ctx.stroke()}}}
 V.feed.forEach(([kc,ks,vc,vs],i)=>{const y=my+mh+3+i*10,K=V.P[ks],Vv=V.P[vs];ctx.fillStyle='rgba(2,16,28,.7)';ctx.fillRect(W-150,y-1,146,10);txt(K?arName(K):'-',W-80,y,8,K?arCol(K):'#9ab','right');txt('>',W-76,y,8,'#fff','center');txt(Vv?arName(Vv):'-',W-72,y,8,Vv?arCol(Vv):'#9ab')});
 if(me){const x=150,y=252,w=180;ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(x-4,y-24,w+8,36);ctx.fillStyle='#200';ctx.fillRect(x,y,w,7);ctx.fillStyle=me.hp/me.maxhp>.35?arCol(me):'#e03040';ctx.fillRect(x,y,w*Math.max(0,me.hp/me.maxhp),7);txt(Math.ceil(Math.max(0,me.hp))+'/'+me.maxhp,x+w/2,y,8,'#fff','center',null);
  const C=CHARS[me.ci],r1v=me.cd<=0,r2v=!(me.cd2>0);ctx.fillStyle='#0a1a26';ctx.fillRect(x,y+8,w/2-2,2);ctx.fillRect(x+w/2+2,y+8,w/2-2,2);ctx.fillStyle='#bfe8ff';ctx.fillRect(x,y+8,(w/2-2)*(1-me.cd/Math.max(1,me.cdm)),2);ctx.fillStyle='#c9f0ff';ctx.fillRect(x+w/2+2,y+8,(w/2-2)*(1-(me.cd2||0)/Math.max(1,me.cd2m||1)),2);
  txt(C.sname.toUpperCase()+(TOUCH.on?'':' [H]'),x,y-21,8,r1v?'#bfe8ff':'#4a6a7a');txt(S2[me.ci].n+(TOUCH.on?'':' [J]'),x+w,y-12,8,r2v?S2[me.ci].c:'#4a6a7a','right');
  txt('K '+me.kills+'  T '+me.deaths,x-6,y,8,'#9ab','right');
  if(me.item){ctx.fillStyle='rgba(60,40,8,.85)';ctx.fillRect(x+40,y-39,100,13);txt((me.item==='mortar'?'MOERSER':'BOGENTURM')+(TOUCH.on?' - ITEM':' [B]'),x+90,y-37,8,tick%40<28?'#ffd040':'#f0d080','center')}
  if(me.down&&V.phase==='fight'){ctx.fillStyle='rgba(40,0,0,.45)';ctx.fillRect(-OX,100,CW,40);txt('K.O.',W/2,104,16,'#ff6060','center');txt('ZURUECK IN '+Math.max(1,Math.ceil(me.rsp/60)),W/2,124,8,'#fff','center')}}
 if(V.banner&&V.phase==='intro'){const a=Math.min(1,V.pt/20);ctx.save();ctx.globalAlpha=a;txt(V.banner,W/2,96,16,'#f0d080','center','#3a2a00');txt(V.bsub,W/2,120,8,'#fff','center');
  if(me&&V.am!=='ffa')txt('DEIN TEAM: '+TNM[me.team],W/2,134,8,TCOL[me.team],'center');txt(V.pt<70?'3 GEGEN 3':'LOS!',W/2,150,8,'#9fe8ff','center');ctx.restore()}
 drawArenaEvo();if(me){ctx.fillStyle='#1a0a2a';ctx.fillRect(150,262,180,2);ctx.fillStyle='#b070ff';ctx.fillRect(150,262,180*Math.min(1,(me.xp||0)/xpNeed(me.lvl||1)),2);txt('LV'+(me.lvl||1),146,262,6,'#c9a2ff','right',null)}
 if(V.phase==='over')arOver()}
let arEvoKey='';
const AEB=i=>({x:150+i*92,y:58,w:88,h:30});
function arEvoPending(){const V=Wv,me=V&&V.P[mySlot()];if(!me||!me.evoQ||!me.evoQ.length||V.phase==='over')return null;const t=me.evoQ[0],key=t+'-'+me.lvl+'-'+me.evoQ.length;return arEvoKey===key?null:{me,t,key}}
function arEvoHit(q){const E=arEvoPending();if(!E)return false;for(let i=0;i<2;i++){const b=AEB(i);if(q.x>=b.x&&q.x<b.x+b.w&&q.y>=b.y&&q.y<b.y+b.h)return true}return false}
function stepArenaEvo(){const E=arEvoPending();if(!E)return;let pick=-1;['Digit1','Digit2'].forEach((k,i)=>{if(pressed.has(k))pick=i});for(let i=0;i<2;i++){const b=AEB(i);if(clickR(b.x,b.y,b.w,b.h))pick=i}
 if(pick<0)return;arEvoKey=E.key;sfx('select');if(NET.role==='guest'){sendHost({t:'evo',i:pick});E.me.evoQ=E.me.evoQ.slice(1)}else chooseEvo(E.me.slot,pick)}
function drawArenaEvo(){const E=arEvoPending();if(!E)return;const{me,t}=E,S2T=t>=4;
 txt((S2T?'LV'+EVOLV2[t-4]+' SPEZIAL 2':'LV'+EVOLV[t]+(t>=2?' AUFSTIEG':' ENTWICKLUNG'))+(TOUCH.on?' - TIPPEN':' - TASTE 1 / 2'),W/2,47,8,tick%40<28?'#e0c0ff':'#a080d0','center');
 for(let i=0;i<2;i++){const b=AEB(i),Ev=S2T?S2E(me.ci,t-4,i):EVO[me.ci][t][i],gc=S2T?S2[me.ci].c:(Ev.look.glow||Ev.look.wg||'#c080ff');
  ctx.fillStyle='rgba(20,10,40,.88)';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle=gc;ctx.lineWidth=1.5;ctx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);
  txt((i+1)+' '+Ev.n,b.x+b.w/2,b.y+3,8,'#fff','center');wrap(Ev.d,17).slice(0,2).forEach((l,j)=>txt(l,b.x+b.w/2,b.y+12+j*8,6,'#d8c8f0','center',null))}}
function arOver(){const V=Wv,me=V.P[mySlot()];ctx.fillStyle='rgba(2,10,22,.82)';ctx.fillRect(-OX,0,CW,H);
 let t,c;if(V.win===-2){t='UNENTSCHIEDEN';c='#f0d080'}else if(V.am==='ffa'){const p=V.P[V.win];t=(p===me?'DU GEWINNST!':arName(p)+' GEWINNT!');c=FFAC[V.win]}else{t='TEAM '+TNM[V.win]+' GEWINNT!';c=TCOL[V.win]}
 const won=me&&(V.am==='ffa'?V.win===me.slot:V.win===me.team);txt(t,W/2,14,16,c,'center');txt(V.win===-2?'':won?'SIEG!':'NIEDERLAGE',W/2,36,8,won?'#7dff9a':'#ff9090','center');
 const rows=V.P.filter(Boolean).slice().sort((a,b)=>(V.am==='ffa'?0:a.team-b.team)||b.kills-a.kills);
 txt('HELD',70,56,8,'#7a9aaa');txt('KILLS',260,56,8,'#7a9aaa','center');txt('TODE',310,56,8,'#7a9aaa','center');txt('SCHADEN',380,56,8,'#7a9aaa','center');
 rows.forEach((p,i)=>{const y=70+i*22;ctx.fillStyle=p===me?'rgba(240,208,128,.15)':'rgba(10,30,44,.6)';ctx.fillRect(50,y-4,380,19);circ(ctx,60,y+5,4,arCol(p));
  txt(CHARS[p.ci].name,70,y,8,'#fff');txt(arName(p),70,y+9,8,arCol(p));txt(String(p.kills),260,y+2,8,'#ffd040','center');txt(String(p.deaths),310,y+2,8,'#ff9090','center');txt(fmt(p.dmg),380,y+2,8,'#bfe8ff','center')});
 txt('Gleich geht es zurueck in die Lobby...',W/2,206,8,'#7a9aaa','center')}

