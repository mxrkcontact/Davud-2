// Fallen Thrones - Rattmar 3b, Drei unter einem Mantel: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 // Rattenkopf: Mitte (0,0,0), Schnauze nach +x, Groesse f
 const kopf=(f,o={})=>{const k=W.K,F=o.c||'#6f6a72',F2=o.c2||'#a59da2',R='#e79a9a',s0=v=>v*f;W.GL=0;kug(0,0,0,s0(5.4),s0(5),s0(5.4),F,{n:14,m:9,sh:[.85,1.1]});
  rohr([[s0(2),s0(-.4),0],[s0(6.4),s0(-1.4),0],[s0(10.2),s0(-2),0]],[s0(4.4),s0(3),s0(1.5)],F,12);kug(s0(6),s0(-2.5),0,s0(4),s0(1.7),s0(2.5),F2,{n:10,m:6});kug(s0(11),s0(-1.6),0,s0(1.35),s0(1.15),s0(1.35),R,{n:8,m:5});
  for(const s of S2){W.GL=0;orte([s0(-1.4),s0(4),s*s0(4.6)],rot(s*-.55,-.1,s*.5),()=>{kug(0,s0(3),0,s0(1),s0(4.8),s0(4.4),F,{n:14,m:8});kug(s0(.6),s0(3),0,s0(.7),s0(3.8),s0(3.4),R,{n:12,m:7})});
   W.GL=0;kug(s0(4.4),s0(1.2),s*s0(2.7),s0(1.5),s0(1.9),s0(1.6),'#1a0d10',{n:9,m:6});W.GL=2;kug(s0(5.1),s0(1.35),s*s0(3.05),s0(1),s0(1.3),s0(1.05),ton(o.auge||'#ffd23a',1.4),{n:7,m:5});W.GL=0;if(W.fein>=.3)kug(s0(5.95),s0(1.35),s*s0(3.3),s0(.25),s0(.95),s0(.3),'#1a0d10',{n:5,m:4});
   if(W.fein>=.3)rohr([[s0(5.4),s0(2.6),s*s0(1.4)],[s0(4.9),s0(3.5),s*s0(3.2)],[s0(3.2),s0(3.3),s*s0(4.8)]],[s0(.6),s0(.7),s0(.2)],ton(F,.7),5);
   if(W.fein>.6&&f>.9)for(let i=0;i<3;i++)rohr([[s0(9),s0(-1.8+i*.5),s*s0(1.2)],[s0(9.6),s0(-2.2+i*1.1),s*s0(3.6)],[s0(8.6),s0(-3.2+i*1.7),s*s0(5.8)]],[s0(.13),s0(.1),.02],'#efe7de',3)}
  W.GL=.4;for(const s of S2)orte([s0(9.2),s0(-3),s*s0(.55)],null,()=>dreh([[s0(-2.6),s0(.25),s0(.4)],[0,s0(.4),s0(.55)]],{c:'#fff3cf',n:5}));W.GL=0;
  if(o.zotte!==false)for(let i=0;i<5;i++)zacke([s0(-2),s0(4-i*1.6),s0((i-2)*1.2)],[s0(-5),s0(4.6-i*1.9),s0((i-2)*1.8)],[s0(-7.6),s0(3.4-i*2),s0((i-2)*2.2)],s0(1.8),F,5)};
 const krone=(r,h,o={})=>{const g=W.GL;W.GL=1;dreh([[0,r,r],[h*.4,r*1.06,r*1.06]],{c:GOLD,n:16,auf:1});dreh([[h*.4,r*.95,r*.95],[0,r*.88,r*.88]],{c:GOLD2,n:16,auf:1});for(let i=0;i<7;i++){if(o.kaputt===i)continue;const a=i/7*TAU;zacke([cos(a)*r,h*.3,sin(a)*r],[cos(a)*r*1.08,h*.8,sin(a)*r*1.08],[cos(a)*r*1.18,h*(i%2?1.35:1.75),sin(a)*r*1.18],r*.27,GOLD,4);if(!(i%2)){W.GL=1;kug(cos(a)*r*1.2,h*1.8,sin(a)*r*1.2,r*.14,r*.14,r*.14,'#ff5a6a',{n:6,m:4})}W.GL=2;kug(cos(a)*r*1.07,h*.22,sin(a)*r*1.07,r*.12,r*.14,r*.12,ton(i%2?'#7dff6a':'#ff5ad0',1.1),{n:5,m:4});W.GL=1}W.GL=g};
 globalThis.krone6=krone;globalThis.ratte6=(f,o={})=>{const F=o.c||'#6f6a72';W.GL=0;kug(-1*f,3.4*f,0,6*f,3.6*f,3.6*f,F,{n:12,m:8});rohr([[-6*f,3*f,0],[-11*f,1.6*f,1.6*f],[-16*f,2.6*f,-1*f],[-20*f,4.6*f,1*f]],[1*f,.75*f,.5*f,.1],'#e79a9a',5);for(const[x,z]of[[2.6,2.4],[2.6,-2.4],[-4,2.8],[-4,-2.8]])rohr([[x*f,2.4*f,z*f],[(x+1)*f,.4*f,z*1.1*f],[(x+2.6)*f,.3*f,z*1.1*f]],[1.1*f,.7*f,.35*f],'#e79a9a',5);orte([5.4*f,5*f,0],null,()=>kopf(.56*f,Object.assign({zotte:false},o)));if(o.krone)orte([5*f,7.8*f,0],rot(0,0,.15),()=>krone(2*f,2.4*f))};
 const kaese=(f)=>{const g=W.GL;W.GL=.6;const y='#f7c42e',P=[[-6,-3],[6,-3],[6,.4],[-6,4]];orte([0,0,0],null,()=>{W.neuesTeil();const T=[[-5,-3,0],[5.4,-3,-4.2],[5.4,-3,4.2],[-5,2.6,0],[5.4,2.6,-4.2],[5.4,2.6,4.2]].map(p=>W.tx(p.map(v=>v*f))),m=W.tx([2*f,0,0]),a=ton(y,1),b=ton('#ffdf6a',1.05),c=ton('#d99a1c',1),D=(i,j,k,q)=>{W.neuesTeil();W.dr(T[i],T[j],T[k],q,q,q,m)};D(3,4,5,b);D(0,1,2,c);D(0,1,4,a);D(0,4,3,a);D(0,2,5,a);D(0,5,3,a);D(1,2,5,c);D(1,5,4,c)});W.GL=0;for(const[x,y1,z,r]of[[0,-.6,2.2,1],[3,.6,3.4,1.2],[3.4,-1.8,3.5,.7],[0,-.6,-2.2,1],[3,.6,-3.4,1.2],[1,2.6,0,1],[3.8,2.6,1.6,.8]])kug(x*f,y1*f,z*f,r*f,r*f,r*f*.6,'#b87412',{n:8,m:5});W.GL=g};
 globalThis.kaese6=kaese;
 H6.T[19]={kaese,kopf,krone};
 DICHT[19]=[.78,.42];
 held(19,{hh:15,ta:3,ha:15,kh:15,sh:[12.2,7.6],bm:8,oa:7.6,ua:8,hw:3,os:6.8,us:7,kn:2.4,kl:1,kk:1,art:(p,art)=>hat(p,'a_rudel')?'rudel':null},
  {H:[0,0,0],y:[-.24,.03,.02],c:[-.12,.04,-.05],n:[.05,.02,.06],R:[8,-4,9],L:[6,-6,-11],W:[.16,.98,.1],E:[1,0,0],N:[.8,.4,-.2],A:[-1.6,0,3.4,0],B:[2,0,-3.4,0]},
  {light:{y:[.4,.16,0],c:[.4,.1,0],R:[14,3,1],L:[-2,-4,-11],W:[.9,.3,0]},ult:{H:[0,1,0],c:[0,-.14,.08],n:[0,-.3,0],R:[3,15,8],L:[3,14,-9],W:[.1,1,.1]}},function*(C){
  const ma='#3f5a3a',ma2='#26382a',rosa='#e79a9a',fu='#8a6a3a';
  yield;an(HIP);dreh([[-11.4,8.6,9.4],[-5,7.4,8.4],[1,6.2,7.2],[4,6,6.8]],{c:ma,n:16,a0:.5,a1:TAU-.5,sh:[.72,1.05],auf:1});dreh([[-11.2,7.4,8.2],[4,5.2,6]],{c:'#17120f',n:12,auf:1});for(let i=0;i<10;i++){const a=.6+i/9*(TAU-1.2);zacke([cos(a)*8.4,-11,sin(a)*9.2],[cos(a)*8.7,-12.6,sin(a)*9.6],[cos(a)*8.8,-14-(i%3)*.5,sin(a)*9.7],1.6,i%2?ma:ma2,4)}
  // unterste Ratte schaut unten heraus
  yield;an(HIP);orte([5.4,-5.6,-.4],rot(.2,.1,0),()=>kopf(.74,{c:'#8a6a4e',c2:'#c9a98a',auge:'#7dff6a',zotte:false}));rohr([[-6,-9,2],[-12,-11,5],[-18,-9,3],[-21,-4,5]],[1.2,.9,.6,.1],rosa,6);rohr([[-6,-7,-3],[-11,-6,-7],[-15,-1,-8]],[1.1,.8,.1],rosa,6);
  yield;an(CH);dreh([[-2,6.4,7.4],[4,6.8,8],[10,7,8.4],[14,5,6.4],[16,3.4,4]],{c:ma,n:16,sh:[.85,1.1]});an(CH);for(const s of S2)rohr([[5.4,14.6,s*2.2],[7.4,10.6,s*3.6],[7,5.6,s*1.6]],[1.2,1.5,.4],ma2,5);
  // mittlere Ratte zwischen den Knoepfen
  yield;an(CH);kug(6.2,3.2,0,1.8,3.9,4.2,'#17120f',{n:12,m:7});orte([5.6,3,.2],rot(-.25,.04,-.1),()=>kopf(.64,{c:'#c8c0b8',c2:'#f0e8e0',auge:'#ff6a6a',zotte:false}));an(CH,1);for(const y of[8.6,-1.8])for(const s of[1])kug(7.4,y,s*.6,.6,.9,.9,GOLD,{n:7,m:4});
  yield;an(CH);orte([1.6,8.6,-8],rot(0,0,.1),()=>kug(0,0,0,2,1.8,.6,fu,{n:5,m:3}));const nK=W.fein<.3?5:W.fein<.6?7:10;for(let i=0;i<nK;i++){const a=i/nK*TAU;an(CH);orte([cos(a)*4.4-.4,14.4,sin(a)*5.6],rot(-a,.6,0),()=>kug(0,0,0,1.5,2.2,2,i%2?'#f2ece0':'#d8cfbe',{n:7,m:4}))}
  yield;arme(19,{f:1,arm:ma,unter:ma,hand:rosa,hf:.85,finger:1,kralle:'#f0c8b0'});for(const[a,u,h,s]of AR){an(a);kug(0,-1,0,4.4,3.4,4.4,ma2,{n:10,m:5});an(a,1);for(let i=0;i<(W.fein<.6?0:5);i++){const q=i/5*TAU;rohr([[cos(q)*3.8,.6,sin(q)*3.8],[cos(q)*4,3,sin(q)*4]],[.5,.2],GOLD,4)}an(u);dreh([[4.6,3.2],[8,3.8]],{c:fu,n:10,auf:1})}
  yield;beine(19,{f:.9,hose:ma2,bein:'#4a3626',fuss:'#3a2a1c',ff:1.05});
  yield;an(HD);orte([1.4,4.6,0],null,()=>kopf(.98,{}));orte([.6,9.4,1],rot(0,.1,.24),()=>krone(3.8,4.2,{kaputt:2}));
  yield;an(WPN,1);dreh([[-15,.95],[14,.95]],{c:'#6b4a2c',n:7});for(const y of[-3,3.4,12])dreh([[y,1.5],[y+1,1.5]],{c:GOLD,n:9});kug(0,15,0,1.7,1.4,1.7,GOLD,{n:8,m:5});orte([0,19.6,0],rot(-1.1,0,0),()=>kaese(1.1))})
 // ---------- Bewegungen: drei Ratten schwanken uebereinander. Als Rudel ist die Figur weg (im Boden), dort laufen die Ratten selbst
 bewege(19,{aus:{H:[-2,-1,0],y:[-.6,-.1,.06],c:[-.5,-.1,-.1],n:[.4,0,.1],R:[-1,8,12],L:[8,-2,-10],W:[-.35,.9,.2]},hit:{H:[3,-2,0],y:[.35,.24,-.05],c:[.35,.18,.08],n:[-.1,-.1,0],R:[13,-1,5],L:[-1,-3,-12],W:[.85,.5,0]},
  sa:{H:[0,-7,0],y:[0,.2,0],c:[0,.3,0],n:[0,.3,0],R:[8,-5,6],L:[8,-5,-6],W:[.2,.9,0],s:[.74,0,0]},sb:{H:[0,2,0],c:[0,-.1,0],R:[4,8,12],L:[4,8,-12],W:[.1,1,.1],s:[1.05,0,0]},rudel:{s:[.6,0,-90]},
  ua:{H:[0,-3,0],y:[0,.2,.08],c:[0,.2,-.1],n:[0,.2,0],R:[7,-4,6],L:[8,-4,-6],W:[.2,.9,0],s:[.88,0,0]},ult:{H:[0,1.4,0],c:[0,-.16,.08],n:[0,-.35,0],R:[3,15,8],L:[4,13,-10],W:[.2,1,.1],s:[1.06,0,0]},
  dash:{H:[3,-3,0],y:[-.2,.5,.05],n:[0,-.35,0],R:[-6,-1,11],L:[-5,-1,-12],W:[-.7,.6,.3]}},{g:6.2,h:4,b:3,watschel:.13,takt:.075,f:(X,I,B)=>({rudel(){return X.rudel}})});
}
