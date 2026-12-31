// Fallen Thrones - Zunder 4a, Der Kanonenofen: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,schale,klotz,horn,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 const G1='#ff8a1e',G2='#ffd84a',G3='#ff4a12';
 const flamme=(x,y,z,h,r,c)=>{const g=W.GL;W.GL=2;dreh([[y,r*.5,r*.5,x,z],[y+h*.25,r,r,x-.2,z],[y+h*.6,r*.55,r*.55,x-h*.08,z],[y+h,.05,.05,x-h*.2,z]],{c:ton(c,1.35),n:7,sh:[1,1]});W.GL=g};
 const kohle=(x,y,z,r,g)=>{W.GL=0;kug(x,y,z,r,r*.85,r*.95,'#2a2426',{n:6,m:4,e:.8});if(g){W.GL=2;kug(x+r*.45,y+r*.3,z,r*.6,r*.5,r*.6,ton(G3,1.2),{n:5,m:3})}W.GL=0};
 const rauch=(b,x,y,z,f)=>{an(b);for(const[i,r]of[[0,1.7],[1,2.4],[2,3]])kug(x-i*1.4*f,y+i*3.4*f,z+(i%2)*1.2*f,r*f,r*.9*f,r*f,ton('#8c8894',1-.08*i),{n:8,m:5})};
 H6.T[20]={flamme,kohle,rauch};
 DICHT[20]=[.92,.46];
 held(20,{hh:10.4,ta:1,ha:20,kh:12,sh:[13,11],bm:8.6,oa:7.6,ua:8.4,hw:5,os:4.8,us:5,kn:2.6,kl:1,kk:1},
  {H:[0,0,0],y:[-.26,.02,0],c:[-.1,.02,0],n:[0,0,0],R:[9,-3,13],L:[8,-5,-13],W:[.3,.92,.3],E:[1,0,0],A:[-3,0,5.6,0],B:[3.6,0,-5.6,0]},
  {light:{y:[.2,.16,0],c:[.1,.12,0],R:[10,-6,12],L:[10,-6,-12],W:[.6,-.4,.6]},ult:{H:[0,2,0],c:[0,-.24,0],R:[2,14,14],L:[2,14,-14],W:[0,1,.2]}},function*(C){
  const ei='#3c414c',ei2='#262a33';
  yield;an(CH,.85);dreh([[-4,9.4,9.8],[-2,10.6,11],[5,11.4,11.8],[13,10.6,11],[17.6,8.4,8.8],[19.4,6,6.4]],{c:ei,n:20,sh:[.68,1.18]});an(CH,1);for(const[y,r]of[[-2.6,10.7],[14,10.7]])reifen([0,y,0],null,r,.75,GOLD2,22);dreh([[19,6.6,7],[20.6,6.4,6.8]],{c:GOLD2,n:18});
  // Feuertuer ist der Mund
  yield;an(CH);orte([9.6,3.4,0],null,()=>{W.GL=.9;kug(.6,0,0,1.6,5.2,7.4,GOLD2,{n:16,m:8,e:.8});W.GL=2;kug(1.6,0,0,1.2,4.2,6.4,ton(G1,1.25),{n:14,m:7,e:.8});kug(2,-.9,0,1.1,2.6,4.8,ton(G2,1.35),{n:12,m:6});W.GL=0;for(let i=-2;i<=2;i++)rohr([[3.1-Math.abs(i)*.18,4.6-Math.abs(i)*.5,i*2.3],[3.3-Math.abs(i)*.18,0,i*2.4],[3.1-Math.abs(i)*.18,-4.6+Math.abs(i)*.5,i*2.3]],.55,'#14161c',5)});
  yield;for(const s of S2){an(CH);orte([9.2,11.8,s*4.2],rot(-s*.4,.1,s*-.22),()=>{kug(0,0,0,1.2,1.9,2.5,'#0e1014',{n:12,m:6});W.GL=2;kug(.7,-.1,0,.8,1.2,1.7,ton(G2,1.5),{n:10,m:5})});an(CH,.9);rohr([[11,14.6,s*1],[10.6,14.4,s*4],[8.6,16,s*6.8]],[1.1,1.3,.5],'#565d6c',6)}
  yield;an(CH,1);for(let i=0;i<14;i++){const a=i/14*TAU;kug(cos(a)*10.8,-.8,sin(a)*11.2,.55,.55,.55,GOLD,{n:5,m:3})}
  // Ofenrohr als Hut
  yield;an(CH,.85);rohr([[-1,20,0],[-1,27,0],[-3.4,30.4,0],[-7.4,31.4,0]],[3,2.9,2.8,2.8],ei,12);an(CH,1);for(const y of[21.6,26])reifen([-1,y,0],null,3.2,.5,GOLD2,12);rauch(CH,-9.4,33,0,1);
  yield;an(CH);flamme(-7.8,31.6,0,5,1.7,G1);
  yield;arme(20,{f:1.15,arm:ei2,unter:ei,hand:'#8a3a22',hf:1.5,finger:1,gA:.7,gU:.85});for(const[a,u,h]of AR){an(a,1);kug(0,-.2,0,4.6,4.2,4.6,ei,{n:12,m:6});for(const y of[2,4.4,6.6])reifen([0,y,0],null,3.3,.6,ei2,11);an(u);dreh([[5.4,4],[8.4,4.8]],{c:'#a84a2c',n:11,auf:1});reifen([0,8,0],null,4.8,.5,'#e8c890',11)}
  yield;beine(20,{f:1.15,hose:ei2,bein:ei,fuss:ei,ff:1.3,gT:.7,gS:.85,gF:.8});for(const[,s,f]of BE){an(s,1);reifen([0,1.4,0],null,3.5,.5,GOLD2,11);an(f,1);for(let i=-1;i<=1;i++)kug(6,-1.6,i*2.2,1.2,1,1.1,GOLD2,{n:7,m:4})}
  yield;an(HIP);kug(0,-2,0,7,3.4,7.4,ei2,{n:14,m:6});an(HD);kohle(0,-3,0,1.2,0);
  // Kohlenschaufel
  yield;an(WPN);dreh([[-12,1],[16,1.1]],{c:'#6b4a2c',n:7});an(WPN,.9);rohr([[0,-12.6,-2.4],[0,-12.6,2.4]],.9,ei,6);dreh([[14,1.5],[18,1.7]],{c:ei,n:8});platte([[-.2,17],[4.4,19],[4.6,27],[3,30],[-3,30],[-4.6,27],[-4.4,19]].map(p=>p),1.4,'#565d6c','#444a57');for(const[x,y,z]of[[-1.6,24,1.5],[1.6,25.4,1.6],[0,22,1.7]])orte([x,y,z],null,()=>kohle(0,0,0,1.7,1))});
 // ---------- Bewegungen: holt mit dem ganzen Kessel Luft und stoesst die Flamme aus der Feuertuer
 bewege(20,{aus:{H:[-3,.4,0],y:[-.06,-.2,0],c:[0,-.14,0],R:[3,0,17],L:[3,0,-17],W:[.2,.95,.2],s:[1.07,0,0]},hit:{H:[4,-1.6,0],y:[0,.18,0],c:[0,.12,0],R:[-3,-3,17],L:[-3,-3,-17],W:[-.3,.8,.5],s:[.91,0,0]},
  sa:{H:[-2,.6,0],y:[0,-.24,0],c:[0,-.14,0],R:[7,5,17],L:[7,5,-17],W:[.2,.95,.3],s:[1.1,0,0]},sb:{H:[0,-3,0],y:[0,.12,0],R:[4,-8,16],L:[4,-8,-16],W:[.3,.6,.7],s:[.86,0,0]},
  ua:{H:[-1,-2.6,0],y:[-.4,.24,0],c:[-.3,.14,0],R:[10,-9,8],L:[12,-7,-2],W:[.6,-.6,.4],s:[.92,0,0]},ult:{H:[0,1.6,0],y:[.1,-.16,0],c:[0,-.12,0],R:[2,14,13],L:[2,14,-13],W:[-.2,1,.2],s:[1.07,0,0]},
  dash:{H:[3,-2.4,0],y:[-.3,.4,0],R:[-5,-2,15],L:[9,-3,-13],W:[-.7,.5,.4]}},{g:5.2,h:3,b:5,watschel:.12,takt:.06,ruettel:1});
}
