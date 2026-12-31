// Fallen Thrones - SKINS von ZUNDER: KOHLENKOENIG, KANONENOFEN, HOCHOFENRITTER. Nur Bild, nie Spielregel. Nur mit ?helden6=1
// =====================================================================================
// Werkzeug: helden3d_skin_n6.js (H6.skin), Bauteile des Helden: helden3d_n6_zunder.js (H6.T). Laden vor skins.js
// =====================================================================================
if(H6&&H6.skin){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,schale,klotz,horn}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,umhang}=W,WB=W.WB,kug=H6.kugS,rohr=H6.rohrS;
 const{flamme,kohle,rauch}=H6.T[20];
 const G1='#ff8a1e',G2='#ffd84a',G3='#ff4a12';
 // ---------- KOHLENKOENIG: Der Kohlenkoenig
 H6.skin(20,1,'KOHLENKOENIG',0,{hh:12,ta:2,ha:14,kh:17,sh:[11.6,12.6],bm:7.4,oa:8.6,ua:9.2,hw:5.2,os:5.6,us:5.8,kn:2.8,kl:1,kk:1.05},
  {H:[0,-1,0],y:[-.3,.12,0],c:[-.1,.18,0],n:[.1,-.12,0],R:[9,-5,12],L:[8,-8,-13],W:[.2,.95,.2],E:[1,0,0],A:[-4,0,6.6,0],B:[4.4,0,-6.6,0]},{},C=>{
  const st='#2c282c',st2='#413a3e';
  const brocken=(b,L,g)=>{an(b,2);for(const[x,y,z,rx,ry,rz]of g)kug(x,y,z,rx,ry,rz,ton(G3,1.15),{n:12,m:7});an(b);let i=0;for(const[x,y,z,r]of L){orte([x,y,z],rot(i*1.3,i*.7,i*.4),()=>kug(0,0,0,r,r*.82,r*.92,i%3?st:st2,{n:5,m:3,e:.75}));i++}};
  const kreis=(y,r,rz,n,g,v=0)=>{const L=[];for(let i=0;i<n;i++){const a=(i+v)/n*TAU;L.push([cos(a)*r,y,sin(a)*rz,g*(1+.12*((i*3)%4-1.5)/1.5)])}return L};
  brocken(HIP,kreis(-1,5.6,6.8,9,2.9).concat(kreis(2,5.4,6.4,8,2.6,.5)),[[0,0,0,6.2,4.4,7.2]]);
  brocken(CH,kreis(1.4,6.8,8,10,2.9).concat(kreis(6,8,9.6,11,3.1,.5),kreis(10.6,6.8,9,10,3,.2),kreis(13.6,4,5.4,7,2.6)).filter(([x,y,z])=>!(x>5&&y<9&&Math.abs(z)<6.4)),[[0,5.6,0,8.4,8,9.8]]);
  // Ofentuer im Bauch
  an(CH,.9);orte([7.6,4.6,0],null,()=>{reifen([.6,0,0],rot(0,1.5708,0),5.4,1,'#4a4f5c',16);W.GL=2;kug(.2,0,0,1.6,4.8,4.8,ton(G1,1.35),{n:14,m:8});kug(1,-.8,0,1.2,3,3.2,ton(G2,1.4),{n:12,m:6});W.GL=.8;for(let i=-1;i<=1;i++){rohr([[2.2,-4.8,i*2.6],[2.6,0,i*2.7],[2.2,4.8,i*2.6]],.5,'#23262e',5)}rohr([[2.6,0,-5],[2.9,0,5]],.5,'#23262e',5)});
  for(const[a,u,h,s]of AR){brocken(a,[[0,-.6,0,4.6],[1.8,2.4,1.6,3],[-1.6,3,-1.4,3],[.6,6,-.8,2.9],[-.6,6.4,1.2,2.6]],[[0,3,0,3,5,3]]);brocken(u,[[1.4,1.6,1,2.9],[-1.6,2.6,-1,3],[.8,5,-1.4,3.2],[-.8,6.4,1.4,3.3],[1.2,8,.4,2.9]],[[0,4.4,0,3.2,5,3.2]]);brocken(h,[[0,0,0,3.7],[1.6,1.8,1.4,2.2],[1.6,-1.8,1.4,2.2]],[[0,0,0,3.4,3.2,3.6]]);for(let i=0;i<3;i++){an(h);rohr([[2,(i-1)*2.3,-s*.4],[4.4,(i-1)*2.7,-s*1.4],[4.8,(i-1)*2.7,-s*3.8]],[1.4,1.2,.5],st2,5)}}
  for(const[t,k,f]of BE){brocken(t,[[1,.6,1,3.3],[-1.4,1.6,-1,3.3],[.6,4,-.6,3]],[[0,2.4,0,3.2,4,3.2]]);brocken(k,[[1,.6,.6,3.1],[-1,2.2,-.8,3.1],[.8,4.4,.4,3.1]],[[0,2.4,0,2.9,4,2.9]]);brocken(f,[[0,-.6,0,3.2],[3.4,-1.2,1.4,2.1],[3.4,-1.2,-1.4,2.1]],[[1.6,-1,0,3.8,1.6,2.6]])}
  // Kopf: Kohle mit Glutgesicht, Bart aus Flammen, Krone aus Ofenrohren
  brocken(HD,[[-1.6,4,3.4,3.4],[-1.6,4,-3.4,3.4],[-2.4,8,0,4],[1.6,9.4,2.4,2.8],[1.6,9.4,-2.4,2.8],[2,1.6,3.6,2.3],[2,1.6,-3.6,2.3]],[[.6,5,0,4.9,5.4,4.9]]);an(HD);kug(1.2,5.4,0,4.6,4.8,4.6,'#1c181b',{n:12,m:7});
  for(const s of S2){an(HD,2);orte([5.3,6.2,s*2],rot(-s*.3,0,s*-.3),()=>kug(0,0,0,.7,1.1,1.5,ton(G2,1.55),{n:8,m:5}));an(HD);rohr([[6.2,7.4,s*.4],[6,8.2,s*2.4],[4.2,9.4,s*4.4]],[1,1.2,.5],st2,5)}an(HD,2);rohr([[5.4,2.6,-2.4],[5.9,3.2,-.9],[5.9,2.4,.6],[5.4,3.2,2.4]],[.4,.6,.6,.4],ton(G1,1.4),5);
  an(HD);for(let i=0;i<5;i++){const z=(i-2)*1.7;orte([4.4-Math.abs(i-2)*.7,1.2,z],rot(0,-2.9,0),()=>flamme(0,0,0,[4,6,8.4,6,4][i],1.4,i%2?G2:G1))}
  an(HD,.9);reifen([-.4,11.2,0],null,4.8,.9,'#4a4f5c',14);for(let i=0;i<6;i++){const a=i/6*TAU,x=cos(a)*4.8-.4,z=sin(a)*4.8,h=i%2?4.4:6.4;an(HD,.9);dreh([[11,1.2,1.2,x,z],[11+h,1.3,1.3,x,z],[11+h,1.7,1.7,x,z],[12+h,1.7,1.7,x,z]],{c:i%2?'#343944':'#4a4f5c',n:8});an(HD);flamme(x,11.6+h,z,i%2?3.4:4.6,1.1,i%2?G1:G2)}
  // Schuerhaken
  an(WPN,.8);dreh([[-14,1],[22,1]],{c:'#343944',n:7});reifen([0,-16,0],rot(0,1.57,0),2,.6,'#4a4f5c',9);an(WPN,2);rohr([[0,20,0],[0,28,0],[2,31,0]],[1.05,1.1,.3],ton(G1,1.25),7);rohr([[0,25,0],[4.4,25.4,0],[5,21.6,0]],[1.1,1,.2],ton(G2,1.2),7)});
 // ---------- KANONENOFEN: Der Kanonenofen, das Feuer brennt in seinem Maul
 H6.skin(20,2,'KANONENOFEN',2,{hh:10.4,ta:1,ha:20,kh:12,sh:[13,11],bm:8.6,oa:7.6,ua:8.4,hw:5,os:4.8,us:5,kn:2.6,kl:1,kk:1},
  {H:[0,0,0],y:[-.26,.02,0],c:[-.1,.02,0],n:[0,0,0],R:[9,-3,13],L:[8,-5,-13],W:[.3,.92,.3],E:[1,0,0],A:[-3,0,5.6,0],B:[3.6,0,-5.6,0]},
  {light:{y:[.2,.16,0],c:[.1,.12,0],R:[10,-6,12],L:[10,-6,-12],W:[.6,-.4,.6]},ult:{H:[0,2,0],c:[0,-.24,0],R:[2,14,14],L:[2,14,-14],W:[0,1,.2]}},C=>{
  const ei='#3c414c',ei2='#262a33';
  an(CH,.85);dreh([[-4,9.4,9.8],[-2,10.6,11],[5,11.4,11.8],[13,10.6,11],[17.6,8.4,8.8],[19.4,6,6.4]],{c:ei,n:20,sh:[.68,1.18]});an(CH,1);for(const[y,r]of[[-2.6,10.7],[14,10.7]])reifen([0,y,0],null,r,.75,GOLD2,22);dreh([[19,6.6,7],[20.6,6.4,6.8]],{c:GOLD2,n:18});
  // Feuertuer ist der Mund
  an(CH);orte([9.6,3.4,0],null,()=>{W.GL=.9;kug(.6,0,0,1.6,5.2,7.4,GOLD2,{n:16,m:8,e:.8});W.GL=2;kug(1.6,0,0,1.2,4.2,6.4,ton(G1,1.25),{n:14,m:7,e:.8});kug(2,-.9,0,1.1,2.6,4.8,ton(G2,1.35),{n:12,m:6});W.GL=0;for(let i=-2;i<=2;i++)rohr([[3.1-Math.abs(i)*.18,4.6-Math.abs(i)*.5,i*2.3],[3.3-Math.abs(i)*.18,0,i*2.4],[3.1-Math.abs(i)*.18,-4.6+Math.abs(i)*.5,i*2.3]],.55,'#14161c',5)});
  for(const s of S2){an(CH);orte([9.2,11.8,s*4.2],rot(-s*.4,.1,s*-.22),()=>{kug(0,0,0,1.2,1.9,2.5,'#0e1014',{n:12,m:6});W.GL=2;kug(.7,-.1,0,.8,1.2,1.7,ton(G2,1.5),{n:10,m:5})});an(CH,.9);rohr([[11,14.6,s*1],[10.6,14.4,s*4],[8.6,16,s*6.8]],[1.1,1.3,.5],'#565d6c',6)}
  an(CH,1);for(let i=0;i<14;i++){const a=i/14*TAU;kug(cos(a)*10.8,-.8,sin(a)*11.2,.55,.55,.55,GOLD,{n:5,m:3})}
  // Ofenrohr als Hut
  an(CH,.85);rohr([[-1,20,0],[-1,27,0],[-3.4,30.4,0],[-7.4,31.4,0]],[3,2.9,2.8,2.8],ei,12);an(CH,1);for(const y of[21.6,26])reifen([-1,y,0],null,3.2,.5,GOLD2,12);rauch(CH,-9.4,33,0,1);
  an(CH);flamme(-7.8,31.6,0,5,1.7,G1);
  arme(20,{f:1.15,arm:ei2,unter:ei,hand:'#8a3a22',hf:1.5,finger:1,gA:.7,gU:.85});for(const[a,u,h]of AR){an(a,1);kug(0,-.2,0,4.6,4.2,4.6,ei,{n:12,m:6});for(const y of[2,4.4,6.6])reifen([0,y,0],null,3.3,.6,ei2,11);an(u);dreh([[5.4,4],[8.4,4.8]],{c:'#a84a2c',n:11,auf:1});reifen([0,8,0],null,4.8,.5,'#e8c890',11)}
  beine(20,{f:1.15,hose:ei2,bein:ei,fuss:ei,ff:1.3,gT:.7,gS:.85,gF:.8});for(const[,s,f]of BE){an(s,1);reifen([0,1.4,0],null,3.5,.5,GOLD2,11);an(f,1);for(let i=-1;i<=1;i++)kug(6,-1.6,i*2.2,1.2,1,1.1,GOLD2,{n:7,m:4})}
  an(HIP);kug(0,-2,0,7,3.4,7.4,ei2,{n:14,m:6});an(HD);kohle(0,-3,0,1.2,0);
  // Kohlenschaufel
  an(WPN);dreh([[-12,1],[16,1.1]],{c:'#6b4a2c',n:7});an(WPN,.9);rohr([[0,-12.6,-2.4],[0,-12.6,2.4]],.9,ei,6);dreh([[14,1.5],[18,1.7]],{c:ei,n:8});platte([[-.2,17],[4.4,19],[4.6,27],[3,30],[-3,30],[-4.6,27],[-4.4,19]].map(p=>p),1.4,'#565d6c','#444a57');for(const[x,y,z]of[[-1.6,24,1.5],[1.6,25.4,1.6],[0,22,1.7]])orte([x,y,z],null,()=>kohle(0,0,0,1.7,1))});
 // ---------- HOCHOFENRITTER: Der Hochofenritter (neuer Stil)
 H6.skin(20,3,'HOCHOFENRITTER',3,{hh:13.4,ta:2.6,ha:14.4,kh:17,sh:[12.4,12],bm:7.4,oa:8.4,ua:9,hw:4.8,os:6.4,us:6.8,kn:2.8,kl:1,kk:1},
  {H:[0,-1,0],y:[-.32,.08,0],c:[-.1,.12,0],n:[.12,-.06,0],R:[9,-5,12],L:[8,-7,-13],W:[.26,.93,.24],E:[1,0,.3],A:[-4,0,6.2,0],B:[4.6,0,-6.2,0]},{},C=>{
  const st='#454b58',st2='#2a2e38',ro='#8a2e1c',gl=ton(G1,1.3);
  an(HIP,2);kug(0,0,0,5,4,5.8,ton(G3,1.1),{n:9,m:5});an(HIP,.9);for(let i=0;i<7;i++){const a=(i-3)*.62;orte([cos(a)*6,1.6,sin(a)*7],rot(-a,.24,0),()=>{klotz(0,-3.4,0,.7,4,2,.35,{c:i%2?st:st2});W.GL=1;klotz(.5,-6.4,0,.4,.6,1.8,.15,{c:GOLD2})})}an(HIP,.9);reifen([0,2.4,0],null,6.6,1,st2,11,0,TAU,7.6);an(HIP,1);klotz(7.2,2.2,0,.7,1.9,2.4,.4,{c:GOLD});
  // Brust: Hochofen mit Glasfenster und Glut
  an(CH,.92);dreh([[-1.4,6,7],[2,7.6,8.8],[7,9.4,11],[11,8.4,10.4],[14,4.8,6]],{c:st,n:9,sh:[.66,1.14]});for(const s of S2){an(CH,.92);orte([7.6,8.6,s*4.4],rot(-s*.45,-.12,s*.12),()=>{klotz(.8,0,0,1.1,3,3.6,.6,{c:'#555c6b'});W.GL=1;for(const q of S2)for(const r of S2)kug(2,q*2,r*2.6,.45,.45,.45,GOLD,{n:5,m:3})})}
  an(CH);orte([8.4,3.6,0],null,()=>{W.GL=1;reifen([.8,0,0],rot(0,1.5708,0),3.8,.8,GOLD2,10);W.GL=2;kug(.4,0,0,1.2,3.3,3.3,gl,{n:10,m:6});kug(1,-.5,0,.9,2,2.1,ton(G2,1.4),{n:8,m:5});W.GL=.8;for(let i=-1;i<=1;i++)rohr([[1.6,-3.2,i*1.8],[1.9,3.2,i*1.8]],.35,st2,4)});
  for(let i=0;i<3;i++)for(const s of S2){an(CH,2);orte([3.4-i*.6,4.4+i*2.6,s*(8.8+i*.7)],rot(-s*1.2,0,0),()=>klotz(0,0,0,.4,.6,2,.15,{c:gl}))}
  // Rueckenkamine
  for(const[z,h,r]of[[-5.4,13,2.3],[0,9,2],[5.4,15,2.3]]){an(CH,.9);dreh([[8,r*1.1,r*1.1,-7.6,z],[12+h*.6,r,r,-8.4,z],[12+h,r,r,-8.8,z],[12+h,r*1.35,r*1.35,-8.8,z],[13.6+h,r*1.35,r*1.35,-8.8,z]],{c:st2,n:8});an(CH,1);for(const y of[12,12+h*.55])reifen([-8.2,y,z],null,r*1.12,.4,GOLD2,9);flamme(-9,13+h,z,6,1.6,z?G1:G2)}
  for(const[a,u,h,s]of AR){an(a,2);dreh([[0,2.4],[8.4,2.2]],{c:ton(G3,1.1),n:7});an(a,.92);schale([[-3.6,2.4,2.4],[-2.2,5.6,5.8],[1.6,6.6,6.8],[3.4,6.4,6.6]],0,TAU,{c:st,rand:GOLD2,niet:GOLD,n:8,np:3,ny:-1.2,nn:7});an(a,2);for(const q of[-.7,0,.7])orte([cos(q)*6.2,-.4,sin(q)*6.4],rot(-q,0,0),()=>klotz(0,0,0,.5,1.5,.45,.12,{c:gl}));an(a,.9);schale([[4,3.6,3.6],[7.4,3.3,3.3]],0,TAU,{c:st2,rand:st,n:7});
   an(u,2);dreh([[0,2.2],[9,2]],{c:ton(G3,1.1),n:7});an(u,.92);schale([[.6,3.6,3.6],[4,4.6,4.6],[8.2,4,4]],0,TAU,{c:st,rand:GOLD2,n:8});for(let i=0;i<3;i++){an(u,2);klotz(4.4,2.4+i*1.8,0,.5,.45,1.4,.12,{c:gl})}an(h,.9);klotz(0,0,0,3,2.8,3.2,.8,{c:st2});for(let i=0;i<3;i++)rohr([[2.4,(i-1)*1.9,-s*.4],[4.6,(i-1)*2.2,-s*1.6],[4.8,(i-1)*2.2,-s*4]],[1.15,1.05,.6],st,5)}
  for(const[t,k,f]of BE){an(t,2);dreh([[0,2.6],[6.4,2.3]],{c:ton(G3,1.1),n:7});an(t,.92);schale([[-1,4.4,4.6],[4.6,4,4.2]],0,TAU,{c:st2,rand:st,n:7});an(k,.92);klotz(2.4,0,0,1.7,2.2,2.4,.6,{c:GOLD2});schale([[1.4,3.6,3.6],[3.6,4.3,4.3],[6.8,3.6,3.6]],0,TAU,{c:st,rand:GOLD2,n:8});an(k,2);klotz(4,4,0,.5,1.4,.5,.12,{c:gl});an(f,.9);klotz(1.6,-1.2,0,4.8,1.6,3.2,.7,{c:st});an(f,1);klotz(5.6,-1.4,0,1.2,1.2,2.9,.4,{c:GOLD2})}
  // Topfhelm mit Glutschlitz, Hoerner aus Rohren
  an(HD,.92);dreh([[-1.8,5,5.2],[1,5.8,5.8],[7,5.9,5.8],[10.4,4.6,4.6],[12.4,2,2]],{c:st,n:8,sh:[.72,1.14]});an(HD,2);for(const s of S2)orte([5.4,6,s*2.3],rot(-s*.4,0,-s*.28),()=>klotz(.2,0,0,.5,.7,1.9,.2,{c:ton(G2,1.5)}));an(HD,.92);rohr([[5.4,11,0],[7,7.6,0],[7.4,3,0],[6,-1,0]],[.7,.9,.9,.6],GOLD2,5);for(const s of S2)for(let i=0;i<3;i++){an(HD,2);orte([5.4,2.8-i*1.5,s*2.4],rot(-s*.4,0,0),()=>klotz(.3,0,0,.35,.3,1.3,.1,{c:gl}))}for(const s of S2){an(HD,.9);horn([[0,8,s*5],[-.6,8.6,s*9],[1,12.6,s*11],[3.4,16,s*10]],[2,1.8,1.4,1.3],st2,GOLD2,7);an(HD);flamme(3.8,15.6,s*9.8,4.4,1.2,G2)}an(HD);for(let i=0;i<5;i++)flamme(-1.4-i*1.3,11.6-i*1.1,(i%2-.5)*1.2,6.4-i*.5,1.5,i%2?G2:G1);
  // Amboss als Hammer
  an(WPN);dreh([[-14,1.2],[20,1.3]],{c:'#4a2f20',n:6});an(WPN,1);for(const y of[-14,-3.6,3.4,14])dreh([[y,1.8],[y+1.3,1.8]],{c:GOLD2,n:7});an(WPN,.95);orte([0,22.6,0],null,()=>{klotz(-1,0,0,5.6,4,3.6,.8,{c:st});klotz(-6.8,0,0,1.2,4.8,4.4,.5,{c:'#5a6170'});W.GL=1;for(const x of[-4.6,2.6])klotz(x,0,0,.6,4.3,3.9,.25,{c:GOLD2});W.GL=.95;rohr([[4,1,0],[8,1.6,0],[12.6,2.6,0]],[3.2,2.2,.2],'#5a6170',7);W.GL=2;for(const s of S2)orte([-1,0,s*3.5],null,()=>klotz(0,0,0,2.6,.5,.4,.12,{c:gl}));for(const s of S2)klotz(-1,0,s*3.5,.5,2.2,.4,.12,{c:gl})})});
}
