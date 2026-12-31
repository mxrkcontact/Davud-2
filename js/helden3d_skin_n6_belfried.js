// Fallen Thrones - SKINS von BELFRIED: DER BUCKELRIESE, LEBENDE GLOCKE, EISERNER BISCHOF. Nur Bild, nie Spielregel. Nur mit ?helden6=1
// =====================================================================================
// Werkzeug: helden3d_skin_n6.js (H6.skin), Bauteile des Helden: helden3d_n6_belfried.js (H6.T). Laden vor skins.js
// =====================================================================================
if(H6&&H6.skin){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,rot,orte,dreh,umhang}=W,WB=W.WB,kug=H6.kugS,rohr=H6.rohrS;

 // ---------- DER BUCKELRIESE: Der Buckelriese: Kapuze, Eisenmaske, Balken mit Riesenglocke als Hammer
 H6.skin(17,1,'DER BUCKELRIESE',0,{hh:13,ta:3,ha:11,kh:13,sh:[9.6,12],bm:6,oa:9.4,ua:9.6,hw:5,os:6,us:6,kn:2.8,ro:7,kl:1,kk:.95,gr:1},
  {H:[-1,-1,0],y:[-.3,.12,0],c:[-.12,.34,0],n:[.1,-.3,0],R:[8,-4,11],L:[7,-9,-14],W:[-.42,.86,.3],E:[1,.4,0],N:[.7,-.5,-.5],A:[-4,0,7,0],B:[5,0,-7,0]},
  {light:{H:[4,-3,0],y:[.4,.3,0],c:[.5,.4,0],n:[-.2,-.4,0],R:[14,2,2],L:[9,-1,-5],W:[.9,-.1,-.3],A:[-7,0,7,.3],B:[9,0,-7,0]},aus:{H:[-2,-1,0],y:[-.6,0,0],c:[-.7,0,0],R:[-3,9,14],L:[4,8,2],W:[-.6,.9,.2]},ult:{H:[0,1,0],c:[0,-.25,0],n:[0,-.4,0],R:[3,15,8],L:[3,15,-8],W:[0,.4,-1]}},C=>{
  const kutte='#3f5558',kutte2='#26363a',haut='#8d9a86',seil='#b89a5e',eisen='#5d636e';
  an(HIP);dreh([[-9,10,11],[-4,8.4,9.6],[2,7.2,8.6],[4,6.8,8.2]],{c:kutte,n:18,sh:[.72,1.05]});for(let i=0;i<13;i++){const a=i/13*TAU;zacke([cos(a)*9.6,-8.4,sin(a)*10.6],[cos(a)*10,-10,sin(a)*11],[cos(a)*10.1,-11.8-(i%3),sin(a)*11.1],1.7,i%2?kutte:kutte2,4)}
  an(HIP);for(const y of[1,2.4])reifen([0,y,0],null,8,.85,seil,18,0,TAU,9.2);for(const z of[1.4,3])rohr([[8.2,1,z],[9,-4,z+.4],[8.6,-9-z,z+.8]],[.75,.7,.9],seil,6);
  // Buckel und Brust
  an(CH);dreh([[-1.5,7,8.6],[3,8.6,10.6],[7.5,9.2,11.6],[11,7.4,9.6],[13,4.4,6]],{c:kutte,n:18,sh:[.8,1.1]});kug(-5.2,9.4,0,7.4,7.6,9.4,ton(kutte,.92),{n:14,m:9});
  an(CH,.4);for(const s of S2)rohr([[7.6,11,s*4.4],[9.4,6,s*2],[9,1,-s*2.5]],[1,1,1],'#3a2a1c',6);an(CH,1);kug(9.6,6.2,0,1.2,2.2,2.2,GOLD,{n:10,m:5});
  for(let i=0;i<5;i++){an(CH);const z=(i-2)*3.6;kug(-9.6-(2-Math.abs(i-2))*.9,9+(2-Math.abs(i-2))*2,z,1.6,1.9,1.6,kutte2,{n:7,m:4})}
  arme(17,{f:1.5,arm:kutte,unter:haut,hand:haut,hf:1.5,finger:1});for(const[a,u,h]of AR){an(u);for(const y of[2.4,4,5.6])reifen([0,y,0],null,4.35,.75,'#cdbb94',12);an(a);dreh([[5.6,5],[8.6,5.6]],{c:kutte2,n:12,auf:1})}
  beine(17,{f:1.35,hose:kutte2,bein:'#6a5a44',fuss:'#3a2c20',ff:1.35});for(const[t,s,f]of BE){an(s);for(const y of[2,4])reifen([0,y,0],null,4.4,.6,seil,10)}
  // Kopf: Kapuze, Eisenmaske mit Schlitz, gluehende Augen
  an(HD);kug(-1,5.2,0,7,7.4,7,kutte,{n:16,m:10});zacke([-3,11,0],[-7,13,0],[-11,11,1],3.4,kutte,7);an(HD);dreh([[-2,7.6,8.4,-1],[.6,7,7.6,-1]],{c:kutte2,n:16,auf:1});
  an(HD);kug(1.4,4.8,0,4.7,6,5,'#15100c',{n:12,m:8});an(HD,.9);dreh([[-1.4,2.6,2.8,3.4],[1,4,4.4,2.7],[5,4.5,4.9,2.4],[8.6,3.8,4.2,2.2],[10,2,2.4,2]],{c:eisen,n:14,a0:-1.35,a1:1.35,auf:1});
  an(HD);rohr([[7.35,6.1,-3.2],[7.7,5.9,0],[7.35,6.1,3.2]],[.75,.85,.75],'#0c0806',6);an(HD,2);for(const s of S2)kug(7.5,6,s*1.9,.55,.6,.85,ton('#7dffd8',1.5),{n:7,m:4});an(HD,.6);for(let i=-1;i<=1;i++)rohr([[7.2,3.4,i*1.3],[6.9,.8,i*1.2]],.35,'#1a1512',4);for(const s of S2)for(const y of[2,8])kug(5.6,y,s*3.7,.5,.5,.5,GOLD,{n:5,m:3});
  // Riesenglocke auf dem Buckel, mit Seilen festgezurrt, dazu ein Eisenhammer
  an(CH);orte([-15.5,5,0],rot(0,-.42,0),()=>{glocke6(23,13.4,{kl:false})});for(const s of S2)rohr([[8,3,s*5],[6.6,11.6,s*7.4],[-3,15,s*9.4],[-14,12,s*11]],[.9,.9,.9,.9],seil,6);
  an(WPN);dreh([[-12,1.5],[17,1.7]],{c:'#6b4a2c',n:7,e:.7});W.GL=.8;for(const y of[-11,-4,4,12])dreh([[y,2.1],[y+1.5,2.1]],{c:GOLD2,n:8});W.GL=.8;orte([0,20,0],rot(0,1.5708,0),()=>{dreh([[-8,5.6],[-6.8,6.2],[-3.4,4.6],[3.4,4.6],[6.8,6.2],[8,5.6]],{c:eisen,n:8,e:.8});W.GL=1;for(const y of[-3.6,2.4])dreh([[y,4.9],[y+1.2,4.9]],{c:GOLD,n:8,e:.8})})
 });
 // ---------- LEBENDE GLOCKE: Die lebende Glocke
 H6.skin(17,2,'LEBENDE GLOCKE',1,{hh:11,ta:0,ha:15,kh:9,sh:[13.4,12.4],bm:7,oa:8.4,ua:9,hw:5.2,os:5,us:5.2,kn:2.6,kl:1,kk:1},
  {H:[0,0,0],y:[-.25,.03,0],c:[-.1,.02,0],n:[0,.02,0],R:[7,-5,15],L:[8,-6,-14],W:[.5,.86,.2],E:[1,-.3,0],A:[-3,0,6,0],B:[3,0,-6,0]},
  {light:{y:[.4,.12,0],c:[.4,.14,0],R:[15,-2,7],L:[3,-6,-15],W:[.96,.2,-.2],A:[-6,0,6,.3],B:[7,0,-6,0]},ult:{H:[0,3,0],c:[0,-.16,0],R:[2,13,14],L:[2,13,-14],W:[0,1,.2]}},C=>{
  const eis='#4a4f5c',eis2='#2c303a';
  an(CH);orte([0,-7,0],null,()=>glocke6(27,14.6,{kl:false,p:'#59a890'}));
  // Gesicht: dunkler Schlitz mit Augen, Mund aus Rissen
  an(CH);for(const s of S2){orte([9.1,8.6,s*3.5],rot(-s*.36,0,s*.22),()=>{kug(0,0,0,1.1,1.6,2.9,'#140c08',{n:12,m:6})});an(CH,2);orte([9.95,8.6,s*3.45],rot(-s*.36,0,s*.22),()=>kug(0,0,0,.7,.95,1.7,ton('#8affdc',1.5),{n:10,m:5}));an(CH,.9);rohr([[10.6,11.9,s*.9],[10.4,11.4,s*3.6],[8.2,12,s*6.4]],[1,1.15,.4],GOLD2,6)}
  // Joch aus Holz mit Eisenband auf der Krone, zwei kleine Gloeckchen
  an(CH);orte([0,22.6,0],rot(0,0,1.5708),()=>dreh([[-11,2.2],[11,2.2]],{c:'#6b4a2c',n:8,e:.7}));an(CH,.8);for(const z of[-9,-3.4,3.4,9])orte([0,22.6,z],rot(0,0,1.5708),()=>dreh([[-.8,2.7],[.8,2.7]],{c:eis,n:9}));for(const s of S2)orte([0,14.6,s*10],null,()=>{W.K=CH;W.GL=0;rohr([[0,8,0],[0,4,0]],.35,'#b89a5e',5);glocke6(4.6,2.7,{kl:false})});
  // Kloeppel haengt zwischen den Beinen
  an(HIP,.5);rohr([[0,3,0],[0,-3.4,0]],[1,1.3],'#4a4038',7);kug(0,-5.4,0,2.6,2.8,2.6,'#6a5c4c',{n:10,m:6});
  arme(17,{f:1.35,arm:eis2,unter:eis,hand:eis,hf:1.7,finger:1,gA:.5,gU:.9,gH:.8});for(const[a,u,h]of AR){an(a,1);kug(0,-.6,0,5.4,4.6,5.4,'#b9802f',{n:12,m:6});reifen([0,1.6,0],null,5.3,.6,GOLD,14);an(u,1);for(const y of[1.6,6.6])reifen([0,y,0],null,4.3,.7,GOLD2,12)}
  beine(17,{f:1.4,hose:eis2,bein:eis,fuss:eis,ff:1.45,gT:.4,gS:.9,gF:.8});
  // Waffe: Kloeppel als Keule an der Kette
  an(WPN,.7);dreh([[-6,1.3],[14,1.5]],{c:'#4a4038',n:8});for(const y of[-5,0,12])dreh([[y,1.9],[y+1.4,1.9]],{c:GOLD2,n:8});kug(0,19,0,5.6,6.2,5.6,'#7a6a58',{n:14,m:9});an(WPN,1);reifen([0,19,0],null,5.7,.8,GOLD,16);kug(0,25.4,0,2,1.6,2,'#6a5c4c',{n:8,m:5})
 });
 // ---------- EISERNER BISCHOF: Der eiserne Bischof (neuer Stil): Skelett mit Mitra, Glockenrock aus Bronze, Hirtenstab mit Glocke
 const{schale,klotz,horn}=H6;
 H6.skin(17,3,'EISERNER BISCHOF',3,{hh:19,ta:3,ha:13,kh:24,sh:[10.6,8.4],bm:7,oa:8,ua:8.4,hw:3,os:8.8,us:9,kn:2.2,kl:1,kk:1.02},
  {H:[0,0,0],y:[-.34,.04,0],c:[-.12,.1,0],n:[.1,.02,0],R:[7,2,12],L:[8,-4,-12],W:[.1,1,.1],E:[.5,0,1],A:[-1,0,3,0],B:[1,0,-3,0]},{},C=>{
  const br='#a8722c',st='#59616f',kn='#d9cfae',tu='#4a1626',tu2='#2a0c18',gl='#7dffd8';
  // Glockenrock
  an(HIP);orte([0,-18.4,0],null,()=>{dreh([[0,13.4],[1.4,13.6],[3,12],[7,9.6],[13,7.6],[18,6.4],[20,4.6]].map(([y,r])=>[y,r,r*1.02]),{c:br,n:14,sh:[.62,1.15]});W.GL=.9;dreh([[0,13.4],[1.4,13.6],[3,12],[7,9.6],[13,7.6],[18,6.4],[20,4.6]].map(([y,r])=>[y,r+.05,r*1.02+.05]),{c:br,n:14,sh:[.62,1.15]});W.GL=1;for(const[y,r]of[[.7,13.9],[4.6,11.2],[6,10.4],[15.6,7.2]])reifen([0,y,0],null,r,.45,GOLD,14);
   for(let i=0;i<7;i++){const a=i/7*TAU;orte([cos(a)*9.2,9.6,sin(a)*9.4],rot(-a,.28,0),()=>{W.GL=1;reifen([.3,0,0],rot(0,1.5708,0),1.9,.3,GOLD,8);W.GL=.8;kug(.1,0,0,.6,1.5,1.5,'#6c7686',{n:7,m:4});W.GL=0;for(const s of S2)kug(.75,.25,s*.5,.2,.35,.3,'#0c0a10',{n:4,m:3})})}
   W.GL=2;rohr([[13.4,.6,-1],[11.6,4,.8],[9.6,7.4,-.6],[8.2,11,.7],[7.2,14.4,-.3]],[.6,.55,.5,.4,.1],ton(gl,1.3),5)});
  an(HIP,1);reifen([0,2.2,0],null,5.2,.9,GOLD,12);
  // Brust: Rippenpanzer ueber dunklem Tuch
  an(CH);dreh([[-1,4,4.8],[4,4.8,6],[9,5,6.6],[12.6,2.6,3.4]],{c:tu2,n:10});for(let i=0;i<4;i++)for(const s of S2){an(CH,.9);rohr([[-3.4,2.4+i*2.3,s*4.2],[1.6,2.2+i*2.3,s*(6.4+i*.15)],[5.4,1.2+i*2.3,s*3.4],[5.9,1+i*2.3,s*.7]],[.6,.85,.75,.5],st,5)}an(CH,.9);klotz(5.8,5.6,0,.9,5,1.1,.4,{c:st});an(CH,2);kug(4.2,5.4,0,1.4,3.4,2.6,ton(gl,.75),{n:8,m:5});
  // Stola und Kragen
  for(const s of S2){an(CH);orte([6.1,10.6,s*3.4],rot(0,-.06,s*.06),()=>{dreh([[-19,.3,1.7],[-10,.35,1.6],[0,.35,1.5]],{c:tu,n:4});W.GL=1;for(const y of[-17,-8,-1])klotz(.3,y,0,.25,1.1,.32,.08,{c:GOLD});for(const y of[-17,-8,-1])klotz(.3,y+.2,0,.25,.32,.95,.08,{c:GOLD})})}
  an(CH);schale([[9.4,6.6,9],[11.6,5.4,7.2],[13.4,4.4,5.2]],-2.9,2.9,{c:st,rand:GOLD,niet:GOLD,n:10,nn:8});
  // Arme: Knochen in weiten Aermeln
  for(const[a,u,h,s]of AR){an(a,.9);schale([[-2.6,2.4,2.4],[-1.6,4.6,4.8],[1.4,5.2,5.4]],0,TAU,{c:st,rand:GOLD,niet:GOLD,n:8,np:2,ny:-.9,nn:6});for(let i=0;i<4;i++){const q=i/4*TAU+.4;an(a,.9);zacke([cos(q)*3.6,-1.8,sin(q)*3.6],[cos(q)*4.6,-3.6,sin(q)*4.6],[cos(q)*5.2,-6,sin(q)*5.2],.8,'#7d8798',4)}an(a);dreh([[.6,3],[8,3.4]],{c:tu,n:8});an(u);dreh([[-.6,3],[4,3.8],[7.4,4.8]],{c:tu,n:9,auf:1,sh:[1.1,.8]});an(u);dreh([[7.2,4.7],[4,3.2]],{c:tu2,n:9,auf:1});an(u,1);reifen([0,7.4,0],null,4.8,.4,GOLD,9);an(u,.1);for(const z of[-.6,.6])rohr([[0,3,z],[0,8.4,z]],[.6,.7],kn,5);
   an(h,.1);kug(0,0,0,1.7,1.5,1.8,kn,{n:7,m:4});for(let i=0;i<4;i++)rohr([[1.2,(i-1.5)*.9,-s*.4],[2.8,(i-1.5)*1.1,-s*1],[3.2,(i-1.5)*1.1,-s*2.8]],[.6,.55,.12],kn,5)}
  // Schaedel mit Mitra
  an(HD,.1);kug(-.2,5.6,0,4.6,4.4,4.2,kn,{n:10,m:7});klotz(3.2,2.6,0,2,1.9,2.1,.6,{c:kn});an(HD);for(const s of S2){kug(4,5.4,s*1.8,1.2,1.4,1.4,'#0c0a10',{n:7,m:5});an(HD,2);kug(4.9,5.3,s*1.8,.5,.6,.65,ton(gl,1.5),{n:6,m:4});an(HD,.1);rohr([[5.2,7,s*.4],[5,7.5,s*2],[3,7.8,s*4]],[.6,.7,.3],kn,5);rohr([[3.4,4,s*3.2],[2,2.4,s*3.3]],[.8,.6],kn,5)}an(HD);kug(5.2,3.9,0,.4,.7,.5,'#0c0a10',{n:5,m:3});for(let i=-2;i<=2;i++)rohr([[5.1-Math.abs(i)*.15,2.6,i*.75],[5.1-Math.abs(i)*.15,1,i*.72]],[.4,.3],'#fff6d8',4);
  orte([-.6,8.4,0],rot(0,-.08,0),()=>{an(HD,.9);dreh([[-.6,5.2,5],[1.6,5.5,5.3]],{c:st,n:10,auf:1});W.GL=1;reifen([0,-.5,0],null,5.3,.45,GOLD,12);reifen([0,1.7,0],null,5.6,.45,GOLD,12);for(const s of S2){W.K=HD;orte([s*3.4,1.4,0],rot(0,s*.16,0),()=>{const P=[[-5,0],[5,0],[5.8,6],[3.4,11],[0,15.4],[-3.4,11],[-5.8,6]];orte([0,0,0],rot(1.5708,0,0),()=>{W.GL=0;platte(P,1.6,tu,tu)});W.GL=1;rohr(P.concat([P[0]]).map(([x,y])=>[s*.6,y,x]),.42,GOLD,4);if(s>0){klotz(1.5,6.4,0,.4,4.4,.6,.12,{c:GOLD});klotz(1.5,8,0,.4,.6,2.6,.12,{c:GOLD});W.GL=2;kug(1.9,8,0,.5,1,.8,ton(gl,1.4),{n:6,m:4})}})}});
  // Stab: Kruemme mit Glocke
  an(WPN,.7);dreh([[-24,1],[17,1.1]],{c:'#3f3028',n:6});W.GL=1;for(const y of[-23,-10,-3.4,3,15])dreh([[y,1.6],[y+.5,1.9],[y+1,1.6]],{c:GOLD,n:7,auf:1});W.GL=.9;rohr([[0,16,0],[0,24,0],[1.6,30,0],[7,33,0],[12,30,0],[12.4,25.4,0],[9.6,24,0]],[1.2,1.3,1.4,1.3,1.2,1,.2],br,7);for(let i=0;i<5;i++)zacke([1-i*0+i*2.2,30.4+Math.sin(i*.8)*2.6,0],[.6+i*2.3,32.4+sin(i*.8)*2.8,0],[.4+i*2.4,34.4+sin(i*.8)*2.9,0],.7,GOLD,4);orte([10.6,12.2,0],null,()=>{W.GL=.9;reifen([0,11.4,0],rot(0,1.57,0),1.1,.35,GOLD,7);glocke6(9.6,5.8,{})})
 });
}
