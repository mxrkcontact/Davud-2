// Fallen Thrones - Finstra 5b, Die Verfinsterte: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,schale,klotz,horn,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 const LI='#ffd45a',VI='#a04aff',HEI='#fff2c0';
 // schwarze Sonne: Scheibe in der yz-Ebene, Halbmesser r, n Strahlen
 const sonne=(r,n,o={})=>{W.GL=2;kug(-.5,0,0,.6,r*1.1,r*1.1,ton(o.c||LI,1.35),{n:20,m:8});W.GL=o.gl??.3;kug(.1,0,0,.8,r,r,'#0b0812',{n:20,m:8});for(let i=0;i<n;i++){const a=i/n*TAU,l=r*(i%2?.45:o.l||.85),w=r*(o.b||.17);W.GL=i%2?2:1;orte([-.4,cos(a)*r*1.04,sin(a)*r*1.04],W.mm(rot(0,0,a),rot(1.5708,0,0)),()=>platte([[-w,0],[w,0],[w*.55,l*.5],[0,l],[-w*.55,l*.5]],.7,i%2?ton(o.c||LI,1.3):GOLD,i%2?ton(o.c||LI,1.1):GOLD2))}};
 globalThis.sonne6=sonne;
 // Zweites Armpaar, starr an der Brust. s Seite, E Ellbogen, H Hand
 const arm2=(s,A,E,H,r,c,cu,ch,g=0)=>{an(CH,g);rohr([A,[(A[0]+E[0])/2,(A[1]+E[1])/2,(A[2]+E[2])/2],E],[r*1.1,r*1.05,r*.85],c,9);an(CH,g);kug(...E,r*.9,r*.9,r*.9,cu,{n:8,m:4});rohr([E,[(E[0]*.6+H[0]*.4),(E[1]*.6+H[1]*.4),(E[2]*.6+H[2]*.4)],H],[r*.85,r*1.05,r*.7],cu,9);an(CH,g);kug(...H,r*.95,r*.95,r*.95,ch,{n:8,m:5});for(let i=0;i<3;i++)rohr([H,[H[0]+r*.8,H[1]+r*1,H[2]+(i-1)*r*.8],[H[0]+r*.6,H[1]+r*2,H[2]+(i-1)*r*1]],[r*.4,r*.36,r*.1],ch,5)};
 const kugelsonne=(b,x,y,z,r,c)=>{an(b,2);kug(x,y,z,r,r,r,ton(c||LI,1.4),{n:10,m:7});an(b,2);kug(x+r*.28,y+r*.2,z,r*.78,r*.74,r*.74,ton(c?'#e6c8ff':HEI,1.5),{n:9,m:6});an(b,2);reifen([x,y,z],rot(.4,.5,.3),r*1.5,r*.13,ton(c||LI,1.4),14)};
 const M={hh:22,ta:2.6,ha:12.2,kh:20,sh:[10.6,7.4],bm:6.6,oa:7.6,ua:8,hw:2.4,os:9,us:9,kn:2,kl:1,kk:1};
 H6.T[21]={arm2,kugelsonne,sonne};
 DICHT[21]=[.92,.46];
 held(21,Object.assign({},M,{tuch:{x:-4.8,y:11,b:6.8,w:1.5,l:7.6,d:6}}),{H:[0,2,0],y:[-.24,-.02,0],c:[-.08,-.02,0],n:[0,0,0],R:[7,3,14],L:[7,-3,-14],W:[.1,1,.1],E:[1,0,0],A:[-1,8,2,1],B:[1,8,-2,1]},{light:{y:[.3,.1,0],c:[.3,.08,0],R:[17,6,6],L:[6,0,-14],W:[.3,.95,.1]},ult:{H:[0,6,0],c:[0,-.2,0],n:[0,-.1,0],R:[4,15,17],L:[4,15,-17],W:[0,1,.2]}},function*(C){
  const we='#efe6d8',we2='#b9a88e',ro='#7a1f3a';
  yield;an(HIP);dreh([[-19,9.6,10.2],[-12,8,8.6],[-5,5.8,6.6],[0,4.4,5.2],[3,3.4,4]],{c:we,n:16,sh:[.6,1.1]});dreh([[-19,8.8,9.4],[0,3]],{c:'#1a0d2a',n:14,auf:1});an(HIP);orte([3.4,1,0],rot(0,.34,0),()=>{dreh([[-20,.4,3.6],[-10,.5,2.8],[1,.5,2]],{c:ro,n:6});W.GL=1;for(const y of[-17,-11,-5])orte([.6,y,0],null,()=>sonne(1.5,8,{l:.7}))});an(HIP,1);reifen([0,-18.8,0],null,9.8,.7,GOLD,20,0,TAU,10.4);reifen([0,2.2,0],null,4.2,.9,GOLD,14,0,TAU,5);
  yield;an(CH);dreh([[-1.4,3.2,3.8],[3,3.6,4.5],[7,4.9,6.2],[10.6,4,5.8],[12.4,2,2.4]],{c:we,n:14});an(CH,1);dreh([[8.4,6,8.2],[11,4.6,6],[12.8,2.8,3.2]],{c:GOLD,n:16,auf:1});an(CH,2);for(let i=0;i<7;i++){const a=(i-3)*.42;kug(cos(a)*5.7,9.4,sin(a)*7.6,.5,.8,.7,ton(i%2?VI:LI,1.3),{n:6,m:4})}
  // Aermel ohne Arme, Haende schweben frei
  yield;for(const[a,u,h,s]of AR){an(a);dreh([[-1,3.4],[4,3.6],[7.6,3.4]],{c:we,n:10});an(u);dreh([[-.6,3.2],[3,4.6],[5.4,6]],{c:we,n:12,auf:1,sh:[1.1,.8]});dreh([[5.2,5.7],[0,2.6]],{c:'#1a0d2a',n:12,auf:1});an(u,1);reifen([0,5.4,0],null,6,.55,GOLD,14);an(a,1);kug(0,-.8,0,4.6,3,4.6,GOLD,{n:12,m:5});orte([0,-3,s*1.6],rot(0,0,0),()=>{for(let i=0;i<4;i++){const q=i/4*TAU;zacke([cos(q)*2,1,sin(q)*2],[cos(q)*3,-1,sin(q)*3],[cos(q)*4.6,-4,sin(q)*4.6],.9,GOLD,5)}});
   an(h,.2);kug(1.4,1,0,2.3,2.4,1.9,'#0f0a1a',{n:9,m:6});for(let i=0;i<4;i++)rohr([[2,2.4,(i-1.5)*1],[3.2,5,(i-1.5)*1.4],[2.6,8,(i-1.5)*1.6]],[.75,.65,.05],'#0f0a1a',5);an(h,2);reifen([1.4,-1.4,0],null,2.6,.3,ton(LI,1.4),12)}
  kugelsonne(HAR,3.4,11.4,0,3);
  // Kopf: schwarze Kugel mit brennendem Rand, Strahlenkranz, Schleier
  yield;an(HD,2);kug(0,8,0,5.6,5.6,5.6,'#050308',{n:18,m:11});an(HD);orte([-1.6,8,0],null,()=>{W.GL=2;kug(0,0,0,.7,7,7,ton(HEI,1.4),{n:22,m:8});kug(-.6,0,0,.5,8.2,8.2,ton('#ffa62a',1.2),{n:22,m:8});for(let i=0;i<18;i++){const a=i/18*TAU,l=i%3?i%2?3.4:4.6:9;W.GL=i%3?2:1;orte([-.6,cos(a)*8,sin(a)*8],W.mm(rot(0,0,a),rot(1.5708,0,0)),()=>platte([[-1,0],[1,0],[.5,l*.5],[0,l],[-.5,l*.5]],.6,i%3?ton('#ffb63a',1.3):GOLD,i%3?ton(LI,1.35):GOLD2))}});an(HD,2);for(const s of S2)orte([5.1,8.4,s*1.9],rot(-s*.35,0,-s*.2),()=>kug(0,0,0,.45,.5,1.35,ton(HEI,1.6),{n:8,m:4}));
  yield;an(HD,1);dreh([[-.6,2.4],[1.6,3.2],[3,4.2]],{c:GOLD,n:12,auf:1});an(HD);rohr([[-3,9,4.6],[-5,2,6.4],[-6,-7,6]],[1.4,2,.1],we2,7);rohr([[-3,9,-4.6],[-5,2,-6.4],[-6,-7,-6]],[1.4,2,.1],we2,7);
  umhang(we,ro,GOLD)});
 // ---------- Bewegungen: schwebt. Ein Stern, zwei Sterne, dann mit beiden Haenden die schwarze Sonne
 bewege(21,{aus:{H:[-1.4,2,0],y:[-.5,-.05,0],c:[-.5,-.06,0],n:[.4,0,0],R:[-2,8,14],L:[9,2,-12],W:[-.3,.9,.3]},hit:{H:[2,2,0],y:[.3,.1,0],c:[.35,.08,0],R:[17,5,4],L:[2,-2,-15],W:[.5,.85,0]},
  aus2:{H:[-1,1.4,0],c:[0,.14,0],n:[0,.1,0],R:[4,-4,8],L:[4,-4,-8]},hit2:{H:[2,2.6,0],c:[0,.06,0],R:[15,5,9],L:[15,5,-9],W:[.4,.9,.1]},
  aus3:{H:[-1,4,0],y:[-.1,-.1,0],c:[0,-.22,0],n:[0,-.24,0],R:[-1,17,7],L:[-1,17,-7],W:[-.2,1,-.1],s:[1.04,0,0]},hit3:{H:[3,1.6,0],y:[0,.2,0],c:[0,.24,0],n:[0,-.1,0],R:[16,5,5],L:[16,5,-5],W:[.6,.8,0],s:[.97,0,0]},
  sa:{H:[0,1,0],c:[0,.1,0],R:[9,0,4],L:[9,0,-4],W:[.1,1,0]},sb:{H:[2,3,0],c:[0,-.06,0],R:[15,8,4],L:[15,8,-4],W:[.3,.95,0]},
  ua:{H:[0,-1,0],c:[0,.24,0],n:[0,.4,0],R:[6,-5,5],L:[6,-5,-5],s:[.95,0,0]},ult:{H:[0,7,0],c:[0,-.2,0],n:[0,-.14,0],R:[3,15,17],L:[3,15,-17],W:[0,1,.2],s:[1.04,0,0]},
  lauf:{H:[1,2,0],y:[-.2,.14,0],R:[-1,-1,15],L:[-2,-2,-15],W:[-.2,.95,.2]},dash:{H:[4,2,0],y:[-.2,.5,0],n:[0,-.3,0],R:[-8,2,13],L:[-8,2,-13],W:[-.5,.8,.2]},k3:{H:[-2,-1,0],y:[.1,0,.05],n:[.5,-.1,.1],R:[-2,-2,16],L:[0,0,-16],s:[1,1.5,5]}},{schwebt:1.6,takt:.05,stufe:p=>p.s6||1});
}
