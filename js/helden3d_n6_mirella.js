// Fallen Thrones - Mirella 2a, Die Spiegelkoenigin: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 const GL1='#bff4ff',GL2='#5cc7e8',SIL='#c9d3e6';
 // Scherbe: spitz nach oben (y), Laenge l, Breite b
 const scherbe=(l,b,o={})=>{const g=W.GL;W.GL=o.gl??1;platte([[-b*.5,l*.1],[b*.12,-l*.12],[b*.5,l*.18],[b*.36,l*.62],[0,l],[-b*.42,l*.5]],b*.16,o.c||GL1,o.c2||GL2);W.GL=g};
 globalThis.scherbe6=scherbe;
 // Spiegelscheibe in der yz-Ebene, Blick nach +x
 const spiegel=(o,R,ry,rz,ra,gl)=>orte(o,R||rot(0,0,0),()=>{W.GL=1;kug(-.35,0,0,.7,ry,rz,SIL,{n:18,m:9});W.GL=2;kug(.25,0,0,.42,ry*.88,rz*.88,ton(gl||'#7fd6ee',.92),{n:18,m:9});W.GL=2;for(const[a,b,w]of[[-.35,.35,.26],[.12,.6,.1]]){W.neuesTeil();const c=ton('#ffffff',1.15),P=[[.78,-ry*.62+a*ry*.5,-rz*.5+a*rz],[.78,-ry*.62+a*ry*.5,-rz*.5+(a+w)*rz],[.78,ry*.5+a*ry*.4,rz*.05+(a+w)*rz],[.78,ry*.5+a*ry*.4,rz*.05+a*rz]].map(W.tx);W.dr(P[0],P[1],P[2],c,c,c,W.tx([-20,0,0]));W.dr(P[0],P[2],P[3],c,c,c,W.tx([-20,0,0]))}
  W.GL=1;reifen([.1,0,0],rot(0,0,1.5708).map(v=>v)&&W.mm(rot(0,-1.5708,0),W.EINS),ry*.98,ra||.7,GOLD,24,0,TAU,rz*.98)});
 H6.T[18]={scherbe,spiegel};
 held(18,{hh:19,ta:3,ha:12,kh:20,sh:[10.4,6.4],bm:6.6,oa:7.2,ua:7.6,hw:2.8,os:9,us:9,kn:2,kl:1,kk:1.05},
  {H:[0,0,0],y:[-.3,-.04,0],c:[-.12,-.05,0],n:[.05,-.04,-.05],R:[5,3,11],L:[7,-7,-12],W:[.35,.9,.25],E:[.2,0,1],A:[-1,0,3,0],B:[1,0,-3,0]},
  {light:{y:[.4,.1,0],c:[.4,.06,0],R:[13,4,3],L:[-2,-4,-12],W:[.9,.35,-.1]},ult:{H:[0,3,0],c:[0,-.2,0],n:[0,-.2,0],R:[3,13,11],L:[3,13,-11],W:[0,1,.3]}},function*(C){
  const kl='#2b2f6e',kl2='#181a40',hautf='#e6ecf6';
  yield;an(HIP);dreh([[-17.4,12.6,13],[-11,9.4,9.8],[-4,5.8,6.4],[1,3.6,4.2],[3.4,3,3.4]],{c:kl,n:9,sh:[.62,1.2]});
  yield;for(let r=0;r<3;r++){const n=[13,10,8][r];for(let i=0;i<n;i++){const a=(i+r*.5)/n*TAU,y=[-9.6,-4.4,-.4][r],q=[9.4,7,4.9][r],l=[10.4,7.6,5.6][r];an(HIP);orte([cos(a)*(q+1.3),y,sin(a)*(q+1.3)],W.mm(rot(-a,0,0),W.mm(rot(0,.42-r*.05,0),W.mm(rot(1.5708,0,0),rot(0,3.1416,0)))),()=>scherbe(l,[4.6,3.8,3][r],{c:(i+r)%3?GL1:'#ffffff',c2:(i+r)%2?GL2:'#9a8cf0'}))}}
  yield;an(HIP,1);reifen([0,2.4,0],null,3.6,.7,SIL,14,0,TAU,4.2);kug(3.8,2.2,0,.9,1.4,1.3,'#ff5ac8',{n:7,m:5});
  yield;an(CH);dreh([[-1.4,2.9,3.3],[2.5,3.2,3.9],[6.6,4.3,5.3],[10,3.8,5.4],[12,1.8,2.2],[14.5,1.5,1.6]],{c:kl,n:14,sh:[.85,1.15]});an(CH);dreh([[10.6,3.4,4.6],[12.2,1.95,2.3],[15,1.55,1.65]],{c:hautf,n:12});an(CH,1);for(const s of S2)orte([4.4,2.6,s*1.5],rot(0,-.1,s*.35),()=>orte([0,0,0],rot(1.5708,0,0),()=>scherbe(7,2.4)));
  yield;for(let i=0;i<7;i++){const a=2+i/6*2.28;an(CH);orte([cos(a)*2.6,10.4,sin(a)*4.6],W.mm(rot(-a,-.5,0),rot(1.5708,0,0)),()=>scherbe(8+3*sin(i/6*3.14),2.9,{c:i%2?GL1:'#ffffff',c2:GL2}))}
  yield;arme(18,{f:.62,arm:hautf,unter:kl,hand:hautf,hf:.72,finger:1});for(const[a,u,h,s]of AR){an(u,1);reifen([0,.8,0],null,1.9,.4,SIL,10);reifen([0,6.4,0],null,1.7,.4,SIL,10);an(a);for(let i=0;i<3;i++)orte([-.4+i*.4,-.6,s*.4],W.mm(rot(0,(i-1)*.7,-s*2.3),rot(i*.5,0,0)),()=>scherbe(6.2-i*.6,2.2,{c:i%2?GL1:'#ffffff'}))}
  yield;an(HD);dreh([[-1,1.4],[2,1.3]],{c:hautf,n:9});an(HD);kug(-1.4,7.6,0,4.4,6.6,5.2,kl2,{n:14,m:9});for(const s of S2)rohr([[-2,10,s*4.6],[-3.4,3,s*5.4],[-2.6,-3.4,s*4.6],[-1.6,-7,s*5]],[1.6,1.7,1.1,.1],kl2,7);spiegel([2.2,7.6,0],null,6.6,5,.75);an(HD);
  yield;for(let i=0;i<9;i++){const a=(i-4)*.36,l=[4.5,6.4,8,9.6,12.4,9.6,8,6.4,4.5][i];orte([.8,7.6+cos(a)*6.2,sin(a)*4.9],W.mm(rot(0,0,a),rot(1.5708,0,0)),()=>scherbe(l,2.5,{c:i%2?'#ffffff':GL1,c2:i%2?GL2:'#a48cf4'}))}
  yield;an(HD,1);kug(3,14.6,0,.8,1.1,1.1,'#ff5ac8',{n:7,m:5});
  yield;an(WPN);for(let i=-1;i<=1;i++)orte([0,1,i*.8],rot(0,0,i*.42),()=>orte([0,0,0],rot(1.5708,0,0),()=>scherbe(15-Math.abs(i)*2,3.2,{c:i?GL1:'#ffffff',c2:i?'#a48cf4':GL2})));
  yield;an(ORB);for(const[x,y,z,l,q]of[[2,34,-19,6,.4],[9,24,-20,5,-.5],[-6,20,20,5.4,.7],[-2,44,17,4.6,-.3]])orte([x,y-14,z],W.mm(rot(q,q,q),rot(1.3,0,0)),()=>scherbe(l,2.4,{c:'#ffffff',c2:GL2}))});
 // ---------- Bewegungen: gleitet, wirft den Scherbenfaecher aus dem Handgelenk
 bewege(18,{aus:{H:[-1,0,0],y:[.45,-.04,0],c:[.5,-.02,0],n:[-.3,0,0],R:[4,5,-8],L:[3,-5,-13],W:[-.2,.6,-.8]},hit:{H:[2.4,.4,0],y:[-.25,.1,0],c:[-.3,.06,0],n:[.2,0,0],R:[12,3,12],L:[-1,-3,-13],W:[.9,.2,.45]},
  aus2:{H:[-1.4,0,0],y:[-.5,-.08,0],c:[-.5,-.1,0],n:[.4,0,0],R:[-3,13,11],L:[8,0,-10],W:[-.4,.9,.2]},hit2:{H:[2.6,0,0],y:[.3,.14,0],c:[.35,.1,0],R:[14,2,3],L:[-3,-4,-13],W:[.95,.25,0]},
  sa:{H:[-1,-1,0],c:[0,.12,0],n:[0,.2,0],R:[8,0,2],L:[8,0,-2],W:[.1,1,0],s:[.96,0,0]},sb:{H:[2,1,0],c:[0,-.1,0],n:[0,-.1,0],R:[10,4,13],L:[10,4,-13],W:[.3,.8,.5],s:[1.03,0,0]},
  ua:{H:[0,-1,0],c:[0,.2,0],n:[0,.3,0],R:[7,-3,3],L:[7,-3,-3],W:[0,1,.1],s:[.95,0,0]},ult:{H:[0,4,0],c:[0,-.2,0],n:[0,-.24,0],R:[2,13,12],L:[2,13,-12],W:[0,1,.3],s:[1.04,0,0]},
  lauf:{H:[1,.6,0],y:[-.2,.1,0],R:[-2,-3,13],L:[-3,-3,-13],W:[-.4,.6,.6]},dash:{H:[4,0,0],y:[-.3,.4,0],n:[0,-.3,0],R:[-7,0,12],L:[-7,0,-12],W:[-.8,.4,.4]},sieg:{H:[0,3,0],y:[-.3,-.05,0],c:[0,-.14,0],n:[0,-.2,0],R:[3,14,8],L:[8,-2,-9],W:[.1,1,.1]}},{schwebt:.7,takt:.045});
}
