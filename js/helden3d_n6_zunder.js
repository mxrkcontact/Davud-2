// Fallen Thrones - Zunder 4c, Der Kesselkobold: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,schale,klotz,horn,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 const G1='#ff8a1e',G2='#ffd84a',G3='#ff4a12';
 const flamme=(x,y,z,h,r,c)=>{const g=W.GL;W.GL=2;dreh([[y,r*.5,r*.5,x,z],[y+h*.25,r,r,x-.2,z],[y+h*.6,r*.55,r*.55,x-h*.08,z],[y+h,.05,.05,x-h*.2,z]],{c:ton(c,1.35),n:7,sh:[1,1]});W.GL=g};
 const kohle=(x,y,z,r,g)=>{W.GL=0;kug(x,y,z,r,r*.85,r*.95,'#2a2426',{n:6,m:4,e:.8});if(g){W.GL=2;kug(x+r*.45,y+r*.3,z,r*.6,r*.5,r*.6,ton(G3,1.2),{n:5,m:3})}W.GL=0};
 const rauch=(b,x,y,z,f)=>{an(b);for(const[i,r]of[[0,1.7],[1,2.4],[2,3]])kug(x-i*1.4*f,y+i*3.4*f,z+(i%2)*1.2*f,r*f,r*.9*f,r*f,ton('#8c8894',1-.08*i),{n:8,m:5})};
 H6.T[20]={flamme,kohle,rauch};
 DICHT[20]=[.92,.46];
 held(20,{hh:12,ta:3,ha:21,kh:18,sh:[17,6.4],bm:15,oa:6,ua:6.6,hw:5.8,os:5,us:5.6,kn:2.6,kl:1,kk:1.05},
  {H:[0,0,0],y:[-.3,.03,0],c:[-.06,.04,0],n:[.1,-.05,.05],R:[7,3,8],L:[7,-2,-9],W:[.16,.93,.4],E:[1,0,.4],A:[-3,0,6,0],B:[4,0,-6,0]},{light:{y:[.3,.14,0],c:[.3,.16,0],R:[13,2,4],L:[5,-3,-10],W:[.9,.1,-.1]},ult:{H:[0,1.4,0],c:[0,-.2,0],R:[3,12,9],L:[3,10,-10],W:[0,1,.2]}},function*(C){
  const ei='#4b5160',ei2='#2b2f3a',hautk='#8a4a3a',hautk2='#5e2c26';
  // Kessel auf drei kurzen Beinen
  an(CH,.9);dreh([[-6.6,4,4.2],[-5,8,8.4],[-1,11,11.4],[3.4,11.9,12.3],[8,10.8,11.2],[10.4,9.6,10]],{c:ei,n:14,sh:[.55,1.12]});W.GL=.95;dreh([[9.6,11.4,11.8],[10.6,11.8,12.2],[11.8,11.8,12.2],[12.4,10.8,11.2]],{c:ei2,n:14});for(let i=0;i<14;i++){const a=i/14*TAU;W.GL=1;kug(cos(a)*11.9,11.2,sin(a)*12.3,.5,.5,.5,GOLD,{n:5,m:3})}W.GL=1;reifen([0,-3,0],null,9.9,.6,GOLD2,16);
  // Gesicht im Kessel eingegossen
  yield;for(const s of S2){an(CH);orte([10.4,4.8,s*4],rot(-s*.36,.05,-s*.35),()=>{W.GL=.9;klotz(.5,0,0,.8,2.2,2.9,.5,{c:GOLD2});W.GL=0;klotz(1,0,0,.6,1.5,2.2,.3,{c:'#120d10'});W.GL=2;kug(1.2,0,0,.6,1,1.4,ton(G2,1.4),{n:7,m:4})});for(let i=0;i<3;i++){an(CH,.9);orte([11.4-i*.5,7.4+i*.5,s*(2.2+i*1.9)],rot(-s*.3,0,-s*.3),()=>klotz(0,0,0,.8,.7,1.1,.25,{c:'#6b7384'}))}}
  yield;an(CH);orte([10.4,-1,0],rot(0,.32,0),()=>{W.GL=.9;klotz(.2,0,0,.9,2.6,6,.5,{c:GOLD2});W.GL=2;klotz(.8,0,0,.7,1.9,5.2,.3,{c:ton(G1,1.25)});W.GL=.8;for(let i=-3;i<=3;i++){zacke([1.6,2,i*1.5],[1.8,.8,i*1.5],[1.7,-.5,i*1.5],.65,'#2b2f3a',4);zacke([1.6,-2,i*1.5+.7],[1.8,-1,i*1.5+.7],[1.7,.2,i*1.5+.7],.6,'#2b2f3a',4)}});
  for(const s of S2){an(CH,.9);reifen([0,6.6,s*12.6],rot(0,0,1.57),2.6,.7,ei2,9);kug(0,8.6,s*12,1.2,1.2,1,GOLD2,{n:6,m:4})}
  yield;an(CH,2);dreh([[11,10.8,11.2],[11.6,9,9.4],[12,.2]],{c:ton(G1,1.2),n:14});for(const[x,z,r]of[[6,4,1.8],[7,-3,1.4],[-5,6,2],[-6,-5,1.6],[2,8,1.3],[4,-8,1.7]])kug(x,12,z,r,r*.8,r,ton(G2,1.3),{n:7,m:4});for(const[x,z,h]of[[8,7,5],[-8,3,6.4],[-7,-6,5],[8.6,-6,4.6]])flamme(x,11.6,z,h,1.4,h>5?G1:G2);
  for(let i=0;i<4;i++){const a=[.5,-.9,2.2,3.6][i];an(CH,2);rohr([[cos(a)*11.4,12,sin(a)*11.8],[cos(a)*12.4,9,sin(a)*12.8],[cos(a)*12.6,4-i,sin(a)*13]],[1.1,.9,.2],ton(G1,1.2),6)}
  // Kobold im Kessel
  yield;an(CH,6);dreh([[11.6,3.8,4.4],[15,4,5],[19,3.6,4.8],[21.6,2,2.4]],{c:hautk,n:9});an(CH);dreh([[11.4,4.3,4.9],[14.6,4.6,5.5],[16.4,4.5,5.6]],{c:'#5a3a24',n:9,auf:1});for(const s of S2)rohr([[4,16,s*2.6],[2.4,20.6,s*4],[-3,18,s*3.4]],[.7,.7,.7],'#5a3a24',5);an(CH,1);for(const s of S2)kug(4.6,15.8,s*2.6,.5,.8,.8,GOLD,{n:6,m:3});
  yield;arme(20,{f:.74,arm:hautk,unter:hautk,hand:'#b0763a',hf:1.05,finger:1,gA:6,gU:6});for(const[a,u]of AR){an(u);dreh([[3.6,2.4],[7,3.4]],{c:'#8a5a2a',n:8,auf:1});an(u,1);reifen([0,3.8,0],null,2.6,.35,GOLD,8);an(a,.9);schale([[-1.8,1.4,1.4],[-.8,3,3],[1.6,3.4,3.4]],0,TAU,{c:ei,rand:GOLD2,n:7})}
  yield;an(HD,6);const E={x:.4,y:5.4,z:0,rx:5.4,ry:5,rz:5.2};kug(E.x,E.y,0,E.rx,E.ry,E.rz,hautk,{n:11,m:8});klotz(3.4,2.4,0,2.6,1.9,3.2,.8,{c:hautk});rohr([[5.4,5.6,0],[8.6,4.4,0],[10,3.2,0]],[1.2,1.3,.5],hautk2,6);
  for(const s of S2){an(HD,6);orte([-.6,6,s*4.8],rot(s*.5,0,0),()=>{haut([[[1.6,2,0],[1.4,-1.6,0]],[[.4,2.6,s*4],[0,-1,s*3.6]],[[-1,3.4,s*8.6],[-1,3.2,s*8.8]]],hautk,hautk2)});an(HD);kug(4.8,6.8,s*2.1,1,1.4,1.4,'#120c0c',{n:7,m:5});an(HD,2);kug(5.4,6.8,s*2.1,.55,.95,.9,ton(G2,1.5),{n:6,m:4});an(HD,6);rohr([[6,8.4,s*.4],[5.8,8.6,s*2.2],[4,9.8,s*4]],[.8,.9,.3],hautk2,5);an(HD,.2);horn([[0,9.4,s*2.8],[-.6,12.4,s*4.6],[.6,15.6,s*5]],[1.4,1.1,.1],'#3a2c2c','#5a4640',6)}
  an(HD);rohr([[5.6,2.4,-2.6],[6.6,1.6,0],[5.6,2.6,2.6]],[.35,.55,.35],'#1c0e0c',5);for(let i=0;i<4;i++)zacke([6-Math.abs(i-1.5)*.3,2.4,(i-1.5)*1.2],[6.3-Math.abs(i-1.5)*.3,1.6,(i-1.5)*1.2],[6.1,.8,(i-1.5)*1.2],.4,'#ffe9b0',4);
  // Kochmuetze aus Eisenblech mit Zacken
  yield;an(HD,.9);orte([-.6,9.8,0],rot(0,-.12,.1),()=>{dreh([[0,3,3],[3.4,3.2,3.2]],{c:ei2,n:8});W.GL=1;reifen([0,.3,0],null,3.2,.4,GOLD,9);W.GL=.6;for(let i=0;i<7;i++){const a=i/7*TAU;orte([cos(a)*2.4,5.2,sin(a)*2.4],null,()=>kug(0,0,0,2.2,2.4,2.2,'#c9c2b8',{n:6,m:4}))}kug(0,6.6,0,3,2.4,3,'#ddd6cc',{n:7,m:4})});
  yield;for(const[t,k,f]of BE){an(t,.8);kug(0,0,0,3.9,3.6,3.9,ei2,{n:8,m:5});dreh([[0,3.4],[4.8,3]],{c:ei2,n:7});an(k,.9);schale([[-1.4,3.4,3.4],[1.8,3.9,3.9],[5.4,3.3,3.3]],0,TAU,{c:ei,rand:GOLD2,n:8});an(f,.9);kug(.8,-.6,0,4.2,2,3.6,ei,{n:8,m:5});for(let i=-1;i<=1;i++)zacke([3.6,-1,i*2],[5.8,-1,i*2.4],[7.6,-2.2,i*2.6],1.2,GOLD2,5)}
  // Riesenkelle voll Lava
  yield;an(WPN);dreh([[-13,.9],[17,1]],{c:'#6b4a2c',n:6});an(WPN,1);for(const y of[-12.6,-2.6,2.6,14])dreh([[y,1.3],[y+.9,1.3]],{c:GOLD,n:7});an(WPN,.95);rohr([[0,16,0],[0,20,0],[1.6,22.6,0]],[1,.9,.9],ei,6);orte([6.4,22,0],null,()=>{dreh([[-4,1.6],[-3,3.8],[0,5.6],[1.4,5.8]],{c:ei,n:11,sh:[.6,1.1]});W.GL=1;reifen([0,1.4,0],null,5.8,.45,GOLD2,12);W.GL=2;dreh([[.9,5.3],[1.4,4],[1.7,.2]],{c:ton(G1,1.25),n:11});kug(1.6,1.6,1,1.2,1,1.2,ton(G2,1.3),{n:6,m:4});rohr([[5.4,1,1.4],[6.4,-1.6,1.6],[6.4,-5,1.6]],[.8,.7,.15],ton(G1,1.25),5);flamme(-1.4,1.4,-.8,4.4,1.5,G2)})});
 // ---------- Bewegungen: ein Hieb mit der Kelle, ein Stoss mit dem Kessel. Beim Spezial holt der Kessel Luft, beim Ultimate schoepft er und wirft die Glut hoch
 bewege(20,{aus:{H:[-2,.4,0],y:[-.5,-.1,0],c:[-.5,-.14,0],n:[.5,0,0],R:[-1,9,9],L:[7,-1,-9],W:[-.5,.85,.3],s:[1.05,0,0]},hit:{H:[4,-1.8,0],y:[.3,.16,0],c:[.4,.16,0],n:[-.4,-.1,0],R:[12,0,3],L:[1,3,-11],W:[.9,.28,-.1],s:[.93,0,0]},
  aus2:{H:[-3,.4,0],y:[-.06,-.24,0],c:[0,-.12,0],n:[0,.1,0],R:[4,7,10],L:[4,7,-10],W:[-.1,1,.3],s:[1.08,0,0]},hit2:{H:[5,-1.4,0],y:[0,.2,0],c:[0,.06,0],n:[0,-.2,0],R:[-2,5,11],L:[-2,3,-11],W:[-.5,.85,.3],s:[.9,0,0]},
  sa:{H:[-2,.6,0],y:[0,-.18,0],c:[0,-.18,0],n:[0,-.3,0],R:[3,8,11],L:[3,8,-11],W:[0,1,.2],s:[1.12,0,0]},sb:{H:[1,-3,0],y:[0,.14,0],c:[0,.1,0],n:[0,.06,0],R:[5,1,11],L:[9,2,-7],W:[.4,.85,.3],s:[.86,0,0]},
  ua:{H:[0,-2.2,0],y:[0,.08,0],c:[0,.16,0],n:[0,.3,0],R:[5,10,11],L:[4,3,-10],W:[.05,-.5,-.86],s:[.94,0,0]},ult:{H:[0,1.6,0],y:[.1,-.12,0],c:[0,-.14,0],n:[0,-.3,0],R:[3,12,8],L:[3,9,-10],W:[.1,1,.15],s:[1.07,0,0]},
  dash:{H:[3,-2.4,0],y:[-.2,.3,0],c:[-.1,.16,0],n:[0,-.3,0],R:[-5,1,11],L:[7,3,-9],W:[-.8,.6,.3]}},{g:5.2,h:3,b:5,watschel:.12,takt:.06,ruettel:1});
}
