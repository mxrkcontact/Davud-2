// Fallen Thrones - SKINS von MIRELLA: SCHERBENTANZ, SPIEGELRITTERIN, SPLITTERSPINNE. Nur Bild, nie Spielregel. Nur mit ?helden6=1
// =====================================================================================
// Werkzeug: helden3d_skin_n6.js (H6.skin), Bauteile des Helden: helden3d_n6_mirella.js (H6.T). Laden vor skins.js
// =====================================================================================
if(H6&&H6.skin){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,umhang}=W,WB=W.WB,kug=H6.kugS,rohr=H6.rohrS;
 const{scherbe,spiegel}=H6.T[18];
 const GL1='#bff4ff',GL2='#5cc7e8',SIL='#c9d3e6';
 // ---------- SCHERBENTANZ: Die Scherbentaenzerin: halbe Porzellanmaske, Rautenjacke, runder Riesenspiegel auf dem Ruecken
 H6.skin(18,1,'SCHERBENTANZ',0,{hh:16.4,ta:2.6,ha:11.6,kh:15,sh:[9.8,6.6],bm:6,oa:6.8,ua:7,hw:2.8,os:7.6,us:7.8,kn:2,kl:1,kk:1.02},
  {H:[0,-1,0],y:[-.5,.06,0],c:[-.2,.04,.04],n:[.3,0,.08],R:[9,1,8],L:[-4,2,-12],W:[.72,.66,-.1],E:[.4,-.4,0],A:[-5,0,4,.2],B:[6,0,-4,0]},
  {light:{H:[5,-4,0],y:[.4,.3,0],c:[.4,.1,0],R:[15,1,1],L:[-8,4,-9],W:[1,.05,0],A:[-10,0,4,.5],B:[10,0,-4,0]},ult:{H:[0,3,0],R:[4,14,8],L:[4,13,-9],W:[.1,1,0],A:[-4,3,3,.6],B:[2,0,-2,0]}},C=>{
  const sw='#1d1826',ma='#d8348c',we='#f4f1ee',hautf='#e8c3ae';
  an(HIP);dreh([[-3.4,4,4.8],[0,3.8,4.6],[3,3,3.7]],{c:sw,n:12});for(let i=0;i<8;i++){const a=.9+i/7*(TAU-1.8);an(HIP);orte([cos(a)*3.4,1.4,sin(a)*4.2],rot(-a,.36,0),()=>{platte([[-.1,0],[.1,0]],.1,sw);const c=i%2?ma:sw;dreh([[-12-(i%2)*2,.05,.05,1],[-7,.35,1.9,.8],[0,.4,1.7,0]],{c,n:5,auf:1})})}
  an(HIP,1);reifen([0,1.8,0],null,3.9,.7,GOLD,14,0,TAU,4.7);
  an(CH);dreh([[-1.2,3.1,3.7],[2.6,3.5,4.3],[6.8,4.6,5.7],[9.8,4,5.6],[11.6,2,2.6]],{c:sw,n:14,sh:[.85,1.15]});
  for(let r=0;r<3;r++)for(let i=-1-(r%2?0:.5);i<=1.5;i++){const a=i*.62,y=1.4+r*3.1,q=[3.55,4.25,4.55][r];an(CH);orte([cos(a)*q,y,sin(a)*(q+.9)],rot(-a,-.1,0),()=>{kug(0,0,0,.45,1.9,1.15,(r+Math.round(i*2))%2?ma:we,{n:4,m:2})})}
  an(CH);for(let i=0;i<14;i++){const a=i/14*TAU;orte([cos(a)*2.4,11.6,sin(a)*2.8],rot(-a,-1.1,0),()=>dreh([[0,.3,.8],[3.6,.35,1.5],[4.4,.1,1]],{c:i%2?we:ton(we,.8),n:5}))}
  // Riesenspiegel auf dem Ruecken
  an(CH);orte([-6.6,9,0],rot(0,.1,0),()=>{const g=W.K;W.GL=1;kug(0,0,0,1.6,15,15,GOLD2,{n:26,m:10});W.GL=2;kug(1.1,0,0,.8,13,13,ton('#6fc6e6',.9),{n:24,m:9});W.GL=1;orte([1.2,0,0],rot(0,1.5708,0),()=>reifen([0,0,0],null,13.6,1.1,GOLD,30));
   W.GL=2;for(const[y,z,w,l]of[[3,-9.5,2.4,8],[-5,-10,1,5],[4,8.6,2,7]])orte([2,y,z],rot(0,0,.5),()=>kug(0,0,0,.2,l*.5,w*.5,ton('#ffffff',1.1),{n:6,m:4}));W.GL=1;for(let i=0;i<8;i++){const a=i/8*TAU;kug(1.4,cos(a)*14.6,sin(a)*14.6,1.5,1.5,1.5,i%2?'#ff5ac8':GOLD,{n:7,m:4})}});
  arme(18,{f:.72,arm:sw,unter:ma,hand:we,hf:.8,finger:1});for(const[a,u]of AR){an(a);kug(0,-.2,0,3.6,3.2,3.6,ma,{n:9,m:5});an(a,1);reifen([0,1.6,0],null,3.2,.45,GOLD,10);an(u);dreh([[4.4,1.9],[7,3.2]],{c:we,n:9,auf:1})}
  beine(18,{f:.78,hose:we,bein:sw,fuss:sw,ff:.84,knie:we});for(const[t]of BE)for(let i=0;i<3;i++){an(t);kug(2.4-i*.1,1+i*2.4,0,.6,1.1,.9,i%2?we:ma,{n:4,m:2})}for(const[,s]of BE){an(s,1);reifen([0,1.6,0],null,2.7,.4,GOLD,10)}
  // Kopf: rechte Haelfte Porzellanmaske, wildes kurzes Haar
  const E={x:.4,y:5.6,z:0,rx:5,ry:5.8,rz:4.9};an(HD);WB.kopf(E,hautf,{kinn:[1.6,2],nase:.5});WB.auge(E,-1,{z:2.1,y:6,w:1.2,h:1.05,iris:'#39c2e8',schraeg:.3,lid:'#2a1420'});
  an(HD,.5);orte([.6,0,.35],null,()=>dreh([[1,3.3,3.4],[3.4,5.1,5],[6.6,5.5,5.3],[9.4,4.9,4.7],[10.8,3.6,3.4]],{c:'#fbfaf6',n:10,a0:0,a1:1.5,auf:1}));an(HD);orte([5.9,6.1,2.3],rot(-.4,0,-.25),()=>kug(0,0,0,.35,.75,1.5,'#120a14',{n:8,m:4}));an(HD,2);kug(6.05,6.1,2.35,.35,.5,.55,ton('#7fe6ff',1.4),{n:6,m:4});an(HD);rohr([[6,8.6,1],[5.9,8.2,2.6],[4.6,8.8,4.2]],[.2,.3,.05],ma,4);rohr([[5.6,4.6,2.4],[5.1,2.4,2.5]],[.35,.05],ma,4);WB.hart(E,2.2,1.5,'#a02a50',-.35,.3);
  for(let i=0;i<13;i++){const a=.55+i/12*(TAU-1.1),u=i%3;an(HD);zacke([cos(a)*3.4,9.6,sin(a)*3.6],[cos(a)*6-1,12.6+u,sin(a)*6],[cos(a)*8-2.4,13.4+u*2.2,sin(a)*7.6],2.2,i%2?ma:'#8a1c5e',6)}an(HD);kug(-.8,8.4,0,5.3,4.4,5.3,ma,{n:14,m:7,sh:[.6,1.1]});
  // Glasdegen aus einer langen Scherbe
  an(WPN);dreh([[-4,.9],[1,1]],{c:sw,n:7});an(WPN,1);reifen([0,1.6,0],null,2.6,.5,GOLD,12);orte([0,2,0],rot(1.5708,0,0),()=>scherbe(25,3.4,{c:'#ffffff',c2:GL2}))});
 // ---------- SPIEGELRITTERIN: Die Spiegelritterin: polierte Ruestung ohne Gesicht, Schild ist ein hoher Spiegel
 H6.skin(18,2,'SPIEGELRITTERIN',1,{hh:16.6,ta:2.8,ha:12,kh:19,sh:[10.4,8],bm:6.4,oa:7,ua:7.2,hw:3.2,os:7.6,us:7.8,kn:2.2,kl:1,kk:1,tuch:{x:-4.6,y:11,b:5.4,w:.9,l:6.6,d:5}},
  {y:[-.45,.02,0],c:[-.12,.02,0],n:[.2,0,0],R:[6,-4,12],L:[3,-3,-14],W:[.3,.92,.3],E:[.4,0,1],N:[.62,.02,-.78],A:[-4,0,5,0],B:[5,0,-4.6,0]},{},C=>{
  const pl='#a9bfe0',pl2='#6f86b6',du='#2a2350',vi='#7a5af0';
  an(HIP,.4);dreh([[-4,4.6,5.4],[2.6,4,4.7]],{c:du,n:12});for(let i=0;i<9;i++){const a=i/9*TAU+.35;an(HIP,1);orte([cos(a)*4.4,1,sin(a)*5.2],rot(-a,.32,0),()=>orte([0,0,0],W.mm(rot(0,3.1416,0),rot(1.5708,0,0)),()=>scherbe(9,4,{c:i%2?pl:'#e6f4ff',c2:i%3?pl2:'#b49cff'})))}an(HIP,1);reifen([0,1.8,0],null,4.4,.8,GOLD,14,0,TAU,5.2);
  an(CH,1);dreh([[-1.2,3.7,4.4],[3,4.4,5.4],[7.4,5.8,7],[10.4,4.8,6.4],[12.2,2.4,3]],{c:pl,n:10,sh:[.75,1.15]});for(const s of S2)orte([5.5,2.6,s*2.5],rot(-s*.4,-.16,s*.22),()=>orte([0,0,0],rot(1.5708,0,0),()=>scherbe(8.6,4.4,{c:'#f2fbff',c2:'#9fd8f2'})));an(CH,2);kug(6.5,7,0,.9,1.8,1.3,ton('#ff5ac8',1.2),{n:6,m:4});
  arme(18,{f:.95,arm:du,unter:pl,hand:pl2,hf:1,finger:1,gU:1,gH:.8});for(const[a,u,h,s]of AR){an(a,1);kug(0,-.6,0,4.8,3.8,4.8,pl,{n:8,m:5});for(let i=0;i<3;i++)orte([(i-1)*1.8,-2,s*1.4],W.mm(rot(0,(i-1)*.35,-s*2.5),rot(1.57*(i%2),0,0)),()=>scherbe(8-Math.abs(i-1)*2,2.8,{c:'#e6f4ff',c2:i%2?'#b49cff':GL2}));an(u,1);reifen([0,1,0],null,3,.5,GOLD,10)}
  beine(18,{f:.95,hose:du,bein:pl,knie:'#e6f4ff',fuss:pl2,ff:.96,gS:1,gF:.9});
  // Helm: glatte Spiegelflaeche, seitlich Scherbenfluegel, Haarschweif aus Licht
  an(HD,.4);dreh([[-1.6,2.4],[1.4,2.4]],{c:du,n:9});an(HD,1);dreh([[-.6,3.4,3.6,.6],[2.4,5,5,.3],[7,5.8,5.6,0],[10.6,4.8,4.8,-.3],[13,2.2,2.2,-.6],[14.4,.2,.2,-.8]],{c:pl,n:12,sh:[.78,1.15]});an(HD,2);orte([.7,0,0],null,()=>dreh([[1.6,4.4,3.9],[4.4,5.3,4.6],[8,5.5,4.6],[10.4,4.5,3.6]],{c:ton('#7fd6ee',.9),n:10,a0:-.95,a1:.95,auf:1}));an(HD,2);rohr([[6.2,3.4,-1.6],[6.6,9.2,1.6]],[.35,.45],'#ffffff',4);rohr([[6.3,3.4,.6],[6.5,7,2.4]],[.18,.22],'#ffffff',4);an(HD,1);rohr([[5.6,1,-3.4],[6.6,.6,0],[5.6,1,3.4]],[.6,.8,.6],GOLD,5);rohr([[4.6,11,-3.6],[6,11.4,0],[4.6,11,3.6]],[.6,.9,.6],GOLD,5);
  for(const s of S2)for(let i=0;i<3;i++)orte([-1,7.6-i*2,s*5],W.mm(rot(0,-.5-i*.35,s*-.55),rot(1.57,0,0)),()=>scherbe(11-i*2.6,3,{c:i%2?GL1:'#ffffff',c2:i%2?'#b49cff':GL2}));an(HD);for(let i=0;i<5;i++)rohr([[-2.6,12,(i-2)*.8],[-7,13,(i-2)*1.4],[-10,6,(i-2)*1.7],[-9,-3-(i%2)*2,(i-2)*2]],[1.3,1.6,1.3,.1],i%2?vi:'#b49cff',5);
  // Schwert aus Spiegelglas, hoher Schild
  an(WPN);dreh([[-5,.9],[1,1]],{c:du,n:7});an(WPN,1);rohr([[0,1.4,-4],[0,2,0],[0,1.4,4]],[.5,1,.5],GOLD,6);orte([0,2.4,0],rot(1.5708,0,0),()=>scherbe(24,4.6,{c:'#ffffff',c2:GL2}));
  an(W.SHD);orte([0,-1.5,1],rot(-1.5708,0,0),()=>{W.GL=1;spiegel([0,0,0],null,13,8,1.1);W.GL=1;for(let i=0;i<5;i++){const a=(i-2)*.42;orte([0,cos(a)*12.4,sin(a)*7.6],W.mm(rot(0,0,a),rot(1.57,0,0)),()=>scherbe(i===2?8:5.4,3,{c:'#ffffff',c2:i%2?'#b49cff':GL2}))}});
  umhang(du,'#120e2a',vi)});
 // ---------- SPLITTERSPINNE: Die Splitterspinne (neuer Stil): zerbrochene Porzellanfrau, sechs Scherbenarme auf dem Ruecken
 H6.skin(18,3,'SPLITTERSPINNE',3,{hh:17.6,ta:2.8,ha:12,kh:19,sh:[10.2,6.2],bm:6.4,oa:7.2,ua:7.6,hw:2.7,os:8.2,us:8.6,kn:2,kl:1,kk:1},
  {H:[0,-.6,0],y:[-.4,.06,0],c:[-.16,.06,.04],n:[.22,.02,.1],R:[9,0,9],L:[7,-6,-10],W:[.5,.84,.1],E:[.2,0,1],A:[-4,0,3.4,.15],B:[4,0,-3.4,0]},{},C=>{
  const pz='#ece6ee',pz2='#c9bfd6',du='#231834',li='#ff6ad0',gn='#8fe9ff';
  const riss=(L,r=.16)=>{const g=W.GL;W.GL=2;rohr(L,L.map((_,i)=>i&&i<L.length-1?r:r*.4),ton(li,1.35),4);W.GL=g};
  // Unterkoerper: zerfetzter Rock aus langen Glasscherben
  an(HIP,.4);dreh([[-3.6,3.9,4.6],[0,3.6,4.4],[3,2.9,3.6]],{c:du,n:9});for(let r=0;r<2;r++)for(let i=0;i<9;i++){const a=(i+r*.5)/9*TAU;if(cos(a)>.7&&r)continue;an(HIP,.9);orte([cos(a)*(3.6+r*.5),1-r*2,sin(a)*(4.4+r*.5)],rot(-a,.3-r*.12,0),()=>orte([0,0,0],W.mm(rot(0,3.1416,0),rot(1.5708,0,0)),()=>scherbe(8+r*6+(i%3)*1.6,3.4,{c:(i+r)%2?'#5a3f96':'#8f74d8',c2:(i+r)%3?gn:'#c7a8ff'})))}
  an(HIP,1);reifen([0,2.2,0],null,3.7,.45,SIL,10,0,TAU,4.3);reifen([0,.8,0],null,4,.3,GOLD,10,0,TAU,4.7);
  an(CH,.35);dreh([[-1.2,2.8,3.2],[2.4,3.1,3.8],[6.8,4.4,5.4],[10,3.8,5.2],[11.8,1.8,2.2],[14.6,1.4,1.5]],{c:pz,n:10,sh:[.85,1.1]});an(CH,.9);schale5();
  function schale5(){H6.schale([[-1,3.2,3.7],[3,3.6,4.3],[6.6,4.9,5.9]],-1.25,1.25,{c:du,rand:GOLD,n:6,seite:1});for(const s of S2)orte([4.6,5.8,s*2.4],rot(-s*.45,.12,s*.3),()=>orte([0,0,0],W.mm(rot(0,3.1416,0),rot(1.5708,0,0)),()=>scherbe(7.6,3.4,{c:gn,c2:'#c7a8ff'})))}
  an(CH);riss([[4.1,10.4,1],[4.4,9,2.4],[4,8.2,3.6],[2.8,7.4,5]]);riss([[2,12.4,-1],[3.6,10.8,-2.4],[2.8,9.6,-4.6]]);
  // Sechs Scherbenarme
  for(const s of S2)for(let i=0;i<3;i++){const w=[1.05,.42,-.25][i],l=[13,14.5,12.5][i],k=[-5.5,9.2-i*2.4,s*2.6],e=[-10-i,9.2-i*2.4+sin(w)*l,s*(2.6+cos(w)*l)],t=[-4+i*1.5,e[1]+[13,6,-7][i],s*(Math.abs(e[2])+[6,11,9][i])];an(CH,.9);rohr([k,[(k[0]+e[0])/2-1.4,(k[1]+e[1])/2,(k[2]+e[2])/2],e],[1.1,.95,.8],'#4a3a78',5);kug(e[0],e[1],e[2],1.4,1.4,1.4,GOLD,{n:6,m:4});const d=t.map((v,j)=>v-e[j]),L=Math.hypot(...d),Y=d.map(v=>v/L),X=W.nrm(W.crs(Y,[0,0,1])),Zz=W.crs(X,Y);orte(e,[Zz,Y,X],()=>scherbe(L*1.12,4,{c:'#e8fbff',c2:i%2?'#b79aff':gn}))}
  arme(18,{f:.6,arm:pz,unter:pz,hand:pz,hf:.7,finger:1,kralle:'#ffffff',gA:.35,gU:.35,gH:.35});for(const[a,u,h,s]of AR){an(a,1);kug(0,0,0,2.4,2.3,2.4,SIL,{n:7,m:4});an(u,1);kug(0,0,0,1.8,1.8,1.8,GOLD,{n:7,m:4});an(a);riss([[1.7,2,0],[1.4,4,1],[1.3,6,-.2]],.13);an(u);riss([[1.4,1.6,.6],[1.6,4,-.4]],.13);an(a,.9);orte([0,-.8,s*1.6],W.mm(rot(0,.1,-s*2.4),rot(.6,0,0)),()=>scherbe(8,3,{c:gn,c2:'#b79aff'}))}
  beine(18,{f:.62,hose:pz,bein:pz,knie:SIL,fuss:du,ff:.7,gT:.35,gS:.35,gF:.6});for(const[t,s]of BE){an(t);riss([[2,2,.4],[1.8,4.4,-.6],[1.6,6.6,.4]],.13);an(s,.9);H6.schale([[3.4,2.6,2.6],[8,2.3,2.3]],-1.6,1.6,{c:du,rand:GOLD,n:5});an(s);orte([2.2,1.6,0],rot(0,.1,0),()=>orte([0,0,0],rot(1.5708,0,0),()=>scherbe(3.6,2,{c:gn,c2:GL2})))}
  // Kopf: Porzellangesicht, ein Viertel weggebrochen, darin Licht
  const E={x:.4,y:5.8,z:0,rx:4.8,ry:5.8,rz:4.7};an(HD,.35);WB.kopf(E,pz,{kinn:[1.5,2],nase:.5});an(HD);WB.auge(E,-1,{z:2,y:6.1,w:1.15,h:.95,iris:'#8a5cff',schraeg:.35,lid:'#2a1440'});an(HD);rohr([[5,7.9,-.6],[5,8.5,-2],[3.6,8.5,-3.6]],[.2,.3,.05],du,4);orte([3.4,6.6,2.2],rot(-.5,0,0),()=>{an(HD);kug(.4,0,0,1.6,2.6,2.2,'#1a0c26',{n:6,m:4});an(HD,2);kug(1.4,-.1,0,.9,1.5,1.2,ton(li,1.4),{n:6,m:4})});
  for(const[x,y,z,q,l]of[[5.6,9.2,2.4,.5,2.8],[6.6,7,4.2,-.4,2.2],[5.2,4,4.6,.9,2]])orte([x,y,z],rot(.8,q,q),()=>{an(HD,.4);scherbe(l,1.7,{c:pz,c2:pz2})});an(HD);riss([[4.9,4.6,1.6],[5.1,3,.8],[4.5,1.4,1.4]],.14);WB.hart(E,2.2,1.3,'#7a2a6a',-.3,.3);
  an(HD,5);for(let i=0;i<9;i++){const a=.9+i/8*(TAU-1.8);an(HD,5);rohr([[cos(a)*3.6,9.4,sin(a)*3.8],[cos(a)*5.4-.6,6,sin(a)*5.3],[cos(a)*5.6-1.6,-1,sin(a)*5.4],[cos(a)*5.2-2.4,-7-(i%3)*2,sin(a)*5]],[1.9,1.7,1.2,.1],i%2?du:'#3a2658',5)}an(HD,5);kug(-.9,8.2,0,5,4.4,4.9,du,{n:10,m:6});
  for(let i=0;i<7;i++){const a=(i-3)*.42;an(HD,.9);orte([1.6-Math.abs(i-3)*.7,10+cos(a)*1.4,sin(a)*4.6],W.mm(rot(0,.12,a*.9),rot(1.5708,0,0)),()=>scherbe([5,7,10,14,10,7,5][i],2.6,{c:'#ffffff',c2:i%2?'#b79aff':gn}))}
  an(WPN,.9);orte([0,-2,0],rot(1.5708,0,0),()=>scherbe(23,4,{c:'#f4fdff',c2:'#b79aff'}));an(WPN);for(const y of[-1.6,-.4,.8])dreh([[y,1.4],[y+.7,1.4]],{c:'#7a2a4a',n:6})});
}
