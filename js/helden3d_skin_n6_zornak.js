// Fallen Thrones - SKINS von ZORNAK: DRACHENKOENIG, KNOCHENDRACHE, KRISTALLDRACHE. Nur Bild, nie Spielregel. Aus mit ?helden6=0
// =====================================================================================
// Werkzeug: helden3d_skin_n6.js (H6.skin), Bauteile des Helden: helden3d_n6_zornak.js (H6.T). Laden vor skins.js
// =====================================================================================
if(H6&&H6.skin){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,schale,klotz,horn}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,umhang}=W,WB=W.WB,kug=H6.kugS,rohr=H6.rohrS;
 const{bauch,fluegel,fuss,kopf,krone,pranke,schwanz}=H6.T[22];
 const M={hh:15,ta:3,ha:16,kh:20,sh:[12,11],bm:7.4,oa:8.6,ua:9.2,hw:5,os:7.4,us:7.6,kn:2.8,kl:1,kk:1.04},
  ST={H:[-1,-2.4,0],y:[-.26,.14,0],c:[-.1,.16,0],n:[.12,-.1,0],R:[11,-3,12],L:[10,-6,-13],W:[.6,.6,.2],E:[1,0,0],N:[.8,.1,-.3],A:[-4,0,7,0],B:[4.6,0,-7,0]},
  PO={light:{H:[4,-3,0],y:[.4,.3,0],c:[.4,.2,0],R:[17,2,0],L:[2,-2,-15]},ult:{H:[0,1,0],c:[0,-.2,0],n:[0,-.35,0],R:[4,9,16],L:[4,9,-16],A:[-5,0,8,0],B:[4,0,-8,0]},feuer:{H:[-1,-3,0],y:[-.1,.26,0],c:[0,.24,0],n:[0,-.2,0],R:[4,-6,15],L:[4,-6,-15],A:[-6,0,8,0],B:[6,0,-8,0]}};
 // ---------- DRACHENKOENIG: Der Drachenkoenig
 H6.skin(22,1,'DRACHENKOENIG',1,M,ST,PO,C=>{
  const sc='#8a1620',sc2='#4a0c16',ba='#e0a24a',kr='#efe2c2';
  an(HIP);kug(0,-.4,0,7,6,7.6,sc,{n:14,m:8});schwanz({c:sc,z:'#2a0a10',z2:'#4a0c16'});an(HIP,1);reifen([0,2.2,0],null,6.9,.9,GOLD,18,0,TAU,7.5);kug(7,2,0,1.2,2.4,2.4,GOLD,{n:10,m:6});an(HIP,2);kug(8,2,0,.6,1.3,1.3,ton('#ff5a1e',1.4),{n:8,m:5});
  an(CH);dreh([[-1.6,6.4,7.2],[3,7.8,8.8],[8.6,8.8,10.8],[12.6,6.6,8.8],[15.6,4.6,5.2],[18,4.2,4.4]],{c:sc,n:16,sh:[.8,1.1]});bauch(7,ba);for(let i=0;i<5;i++){an(CH);zacke([-7-(i===2?1:0),14-i*3.4,0],[-9.4,15.4-i*3.4,0],[-12.6,17-i*3.6,0],2-Math.abs(i-1.5)*.2,'#2a0a10',5)}
  an(CH,2);for(const s of S2)rohr([[7.6,11.6,s*3.6],[8.2,8,s*4.8],[7,4,s*5.4]],[.2,.5,.15],ton('#ff6a1e',1.4),5);
  for(const s of S2)fluegel(s,{c:sc2,h:'#c8341e',h2:'#6a1018',kr});
  arme(22,{f:1.22,arm:sc,unter:sc});for(const[a,u,h,s]of AR){an(a,1);kug(0,-.8,0,5.4,4.2,5.4,GOLD,{n:12,m:6});for(let i=0;i<3;i++)zacke([(i-1)*2.4,-3,s*1.4],[(i-1)*3.2,-5.6,s*2.6],[(i-1)*3.6,-9,s*2.8],1.2,GOLD,5);an(u,1);dreh([[2,4],[6.6,3.6]],{c:GOLD,n:11,auf:1});an(u);for(let i=0;i<3;i++)zacke([-3,2+i*2,0],[-5,1+i*2,0],[-7,-1+i*2,0],1,'#2a0a10',4);pranke(h,s,1.05,sc,kr,0)}
  beine(22,{f:1.42,hose:sc,bein:sc,knie:sc2});for(const[t,k,f]of BE)fuss(f,sc,kr,0);
  kopf({c:sc,c2:'#c8742e',c3:sc2,au:'#ffd23a',ho:'#2c1c1c',ho2:'#5a3a30',schlund:'#ff7a1e'});krone({st:'#ff5a2a',st2:'#ffd23a'})});
 // ---------- KNOCHENDRACHE: Der Knochendrache
 H6.skin(22,2,'KNOCHENDRACHE',2,M,ST,PO,C=>{
  const kn='#e4dabd',kn2='#a99c78',ei='#59c8ff',du='#12202c';
  const kno=(b,l,r,c)=>{an(b,.1);kug(0,0,0,r*1.6,r*1.5,r*1.6,c,{n:8,m:5});dreh([[.3,r*1.1],[l*.5,r*.8],[l-.4,r*1.15]],{c,n:8})};
  an(HIP,.1);kug(0,0,0,4.6,3.4,5.4,kn2,{n:10,m:6});for(const s of S2)orte([0,.6,s*4.6],rot(0,0,s*.3),()=>kug(0,0,0,4,4.4,1.8,kn,{n:9,m:6}));
  {const P=[[-4,-1,0],[-9,-5,1.6],[-15,-8.6,2],[-21,-10,-1],[-27,-9,-5],[-32,-5,-8],[-35,1,-8]];for(let i=0;i<6;i++){const a=P[i],b=P[i+1],r=2.6-i*.32;an(HIP,2);rohr([a,b],[r*.4,r*.35],ton(ei,1.2),5);for(const t of[.1,.6]){const q=[0,1,2].map(j=>a[j]+(b[j]-a[j])*t);an(HIP,.1);kug(...q,r,r,r,kn,{n:7,m:5});zacke([q[0],q[1]+r*.6,q[2]],[q[0]-1,q[1]+r*1.8,q[2]],[q[0]-2.4,q[1]+r*2.6,q[2]],r*.45,kn2,4)}}orte(P[6],rot(-.3,-.2,0),()=>platte([[-2,-1],[0,-2],[2,-1],[3,3],[0,8.6],[-3,3]],1.4,kn,kn2))}
  an(CH,.1);rohr([[-2,-2,0],[-4,5,0],[-3,12,0],[0,18,0]],[1.9,2,1.9,1.7],kn2,8);for(let i=0;i<5;i++)for(const s of S2){const y=1+i*2.7,w=5.4+i*.95-(i===4?1.2:0);an(CH,.1);rohr([[-3.4,y+1.4,s*1],[-1.6,y+1.6,s*w*1.05],[4,y+.2,s*w],[7.6,y-1.4,s*w*.5],[8,y-1.6,s*1]],[.9,1.15,1.1,.95,.6],i%2?kn2:kn,6)}an(CH,.1);klotz(8.2,6,0,.9,6,1.2,.5,{c:kn});an(CH,2);kug(1,6.6,0,4.4,5.8,5,ton(ei,.85),{n:12,m:8});kug(2.4,6.6,0,3.6,3.6,3.4,ton('#d8f6ff',1.2),{n:10,m:6});
  for(let i=0;i<4;i++){an(CH,.1);zacke([-5,14-i*3.6,0],[-7.6,15.6-i*3.6,0],[-11,17.4-i*3.8,0],1.6,kn,5)}
  for(const s of S2)fluegel(s,{c:kn,h:'#2a5a7a',h2:'#12283c',kr:kn2,loch:1,gk:.1});
  for(const[a,u,h,s]of AR){kno(a,8.6,1.8,kn);kno(u,9.2,1.6,kn2);an(a,.1);kug(0,-.6,0,4.8,3.6,4.8,kn,{n:10,m:6});for(let i=0;i<3;i++)zacke([(i-1)*2.2,-2.6,s*1.4],[(i-1)*3,-5,s*2.6],[(i-1)*3.4,-8.4,s*3],1.1,kn2,5);an(a,2);rohr([[0,1,0],[0,8,0]],[2.1,1.2],ton(ei,.7),6);pranke(h,s,1,kn,'#5c5340',.1)}
  for(const[t,k,f]of BE){kno(t,7.4,2.1,kn);kno(k,7.6,1.8,kn2);an(k,.1);kug(1.4,0,0,2.4,2.4,2.4,kn,{n:8,m:5});fuss(f,kn,'#5c5340',.1)}
  kopf({c:kn,c2:kn2,c3:kn2,g:.1,au:ei,ho:'#6a5f48',ho2:'#a99c78',schlund:ei});for(const s of S2){an(HD);kug(1,4.4,s*4.8,1.6,1.3,1,du,{n:7,m:5})}krone({st:ei,fehlt:[2,3]});an(HD,2);for(const[x,z,h]of[[-4,0,7],[-5.4,2.4,5],[-5.4,-2.4,5]])dreh([[8,1,1,x,z],[8+h*.3,1.8,1.8,x-.6,z],[8+h*.7,1,1,x-1.8,z],[8+h,.05,.05,x-3,z]],{c:ton(ei,1.2),n:7,sh:[1,1]})});
 // ---------- KRISTALLDRACHE: Der Kristalldrache (neuer Stil)
 const kristall=(b,o,Y,l,r,c,c2)=>{const y=W.nrm(Y),x=W.nrm(W.crs(y,[.2,.1,1])),z=W.crs(x,y);an(b,.95);orte(o,[x,y,z],()=>dreh([[-1,r*.7],[l*.18,r],[l*.68,r*.8],[l,.04]].map(([p,q])=>[p,q,q*.8]),{c,n:5,sh:[.62,1.3]}));if(H6.knapp())return;an(b,2);orte(o,[x,y,z],()=>dreh([[0,r*.3],[l*.5,r*.34],[l*.8,.04]],{c:ton(c2,1.3),n:4}))};
 H6.skin(22,3,'KRISTALLDRACHE',3,M,ST,PO,C=>{
  const sc='#3a2f6e',sc2='#221a48',k1='#c79aff',k2='#7de8ff',kr='#e6f6ff',ba='#8f86c8';
  an(HIP);kug(0,-.4,0,7,6,7.6,sc,{n:9,m:6});schwanz({c:sc,z:k1,z2:k2,gz:.95});for(let i=0;i<5;i++)for(const s of S2){const a=.5+i*.55;an(HIP,.6);orte([cos(a)*7,-1-(i%2)*2,s*sin(a)*7.6],rot(-s*a,.3,0),()=>klotz(0,0,0,.7,2.2,1.9,.5,{c:i%2?'#4d4090':'#5c4fa4'}))}
  an(CH,.2);dreh([[-1.6,6.4,7.2],[3,7.8,8.8],[8.6,8.8,10.8],[12.6,6.6,8.8],[15.6,4.6,5.2],[18,4.2,4.4]],{c:sc,n:10,sh:[.75,1.1]});for(let i=0;i<6;i++){const u=i/5;an(CH,.7);orte([6.4+Math.sin(u*2.4+.3)*2.5,-1+u*13.6,0],rot(0,.35-u*.8,0),()=>klotz(0,0,0,1.1,1.35,4.2+Math.sin(u*2.6)*1.6,.4,{c:i%2?ba:'#a49cd8'}))}
  an(CH,2);orte([8.8,7.6,0],null,()=>dreh([[-3,.05],[0,1.5],[3,.05]],{c:ton(k2,1.4),n:4}));for(const s of S2)for(let i=0;i<3;i++){an(CH,2);rohr([[8.4-i*.3,8-i*2,s*2],[8-i*.4,9.4-i*2,s*4.4],[6-i*.4,9-i*2,s*7]],[.35,.3,.06],ton(k1,1.3),4)}
  // Kristallruecken
  for(const[o,y,l,r,c,q]of[[[-7,13,0],[-.6,1,0],17,2.8,k1,'#f0dcff'],[[-7.6,9,4],[-.8,.9,.5],13,2.2,k2,'#e0fbff'],[[-7.6,9,-4],[-.8,.9,-.5],13,2.2,k2,'#e0fbff'],[[-8,5,1.6],[-1,.55,.2],10,2,k1,'#f0dcff'],[[-7.6,2,-2],[-1,.4,-.3],8,1.7,k2,'#e0fbff'],[[-5,14.4,3.6],[-.4,1,.6],9,1.7,k1,'#f0dcff'],[[-5,14.4,-3.6],[-.4,1,-.6],9,1.7,k1,'#f0dcff']])kristall(CH,o,y,l,r,c,q);
  for(const s of S2){fluegel(s,{c:sc2,h:'#6a4ad0',h2:'#38c0e8',kr:k2,gh:.5});for(const[y,z,l]of[[23,17.5,7],[27,22,6],[17,12,6]])kristall(CH,[-13,y,s*z],[-.5,1,s*.3],l,1.3,z>18?k2:k1,'#ffffff')}
  arme(22,{f:1.2,arm:sc,unter:sc});for(const[a,u,h,s]of AR){for(const[o,y,l,r,c]of[[[0,-1.6,s*1],[.1,-1,s*.7],12,2.5,k1],[[2.4,-1,s*.6],[.6,-.9,s*.5],8,1.9,k2],[[-2.4,-1,s*.6],[-.7,-.9,s*.5],8.6,1.9,k2]])kristall(a,o,y,l,r,c,'#ffffff');an(a,.9);schale([[-2.6,3,3],[-1,5,5],[2.6,5.4,5.4]],0,TAU,{c:'#5c4fa4',rand:k2,n:7});an(u,.9);schale([[1.6,3.9,3.9],[7,3.5,3.5]],0,TAU,{c:'#5c4fa4',rand:k2,n:7});kristall(u,[-3,3.4,0],[-1,-.8,0],7,1.4,k1,'#ffffff');pranke(h,s,1.02,sc,k2,.2)}
  beine(22,{f:1.4,hose:sc,bein:sc,knie:'#5c4fa4'});for(const[t,k,f]of BE){an(k,.9);schale([[-1.6,4,4],[2,4.6,4.6],[5.6,4.2,4.2]],-1.5,1.5,{c:'#5c4fa4',rand:k2,n:6,seite:1});kristall(k,[4,1,0],[.6,-1,0],5,1.3,k2,'#ffffff');fuss(f,sc,k2,.2)}
  kopf({c:sc,c2:'#5c4fa4',c3:'#5c4fa4',g:.2,au:k2,ho:k1,ho2:k2,gh:.95,schlund:k2});for(const[o,y,l,r,c]of[[[-1,10,0],[-.3,1,0],11,1.9,k2],[[-.4,9.8,2.4],[-.3,1,.4],8,1.5,k1],[[-.4,9.8,-2.4],[-.3,1,-.4],8,1.5,k1],[[-3.4,9,0],[-.8,1,0],8,1.5,k1],[[10.6,8,0],[-.3,1,0],3.4,.8,k2],[[7.6,8.8,0],[-.4,1,0],4.4,1,k1]])kristall(HD,o,y,l,r,c,'#ffffff')});
}
