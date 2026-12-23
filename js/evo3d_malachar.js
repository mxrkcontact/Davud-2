// Fallen Thrones - ENTWICKLUNGEN MALACHAR (5): sechs Figuren, Bewegungen und Effekte. NUR BILD. Anmelden: EVO3.neu(5,...)
// =====================================================================================
// 1.0 LEGION  1.1 KNOCHENRITTER  2.0 TOTENHEER  2.1 KNOCHENGIGANT  3.0 LICHGOTT  3.1 SEELENSTURM
// Jede Form ist die GRUNDFIGUR (grund: Hirschschaedel, Geweih mit gruenen Kristallen, braune Robe, gruenes Tuch wie FIG[5] in helden3d_a.js) mit groesserer Sense und Anbauten. Wegfarbe nur an Anbau, Waffe und Leuchten.
// Von hinten bleibt die Mitte frei: Banner, Kranz und Schwingen stehen seitlich neben Geweih und Schaedel.
// Freie Knochen: ZUS+6, ZUS+7, CRE bis CRE+3. 2.0: ZUS+6 Totenstab. 2.1: CRE bis CRE+3 Knochenarme. 3.1: ZUS+6 und ZUS+7 Geisterschwingen, CRE bis CRE+3 Laternen. ZUS bis ZUS+5 = Robe, CAP = Umhang
// Knechte: H3D.ally bekommt hier je Stufe eine andere Groesse und einen Schein am Boden. Leben und Schaden: evo_malachar.js
// =====================================================================================
(()=>{
 if(typeof EVO3==='undefined'||typeof NEULOOK==='undefined'||!NEULOOK||!NEULOOK.BK||typeof H3N==='undefined'||!H3N||typeof BWG==='undefined'||!BWG)return;
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,ARM,BEIN,dreh,kug,rohr,zacke,kreis}=B,{HIP,CH,HD,HAL,WPN,SHD,ZUS,CRE,ORB,Q,rot,orte,add,sub,mul,crs,nrm,quer,ap,mm,OFS:O}=W,YS=1.25,PI=Math.PI,klemm=(v,a,b)=>v<a?a:v>b?b:v;
 const KN='#efe4c4',KN2='#c2b48c',GOLD='#f0b83c',GOLD2='#a8741e';
 // Farben je Form: [Farbe, hell, dunkel]
 const FA={'1.0':['#ff5a48','#ffb0a0','#4a0c10'],'1.1':['#ffd68a','#fff4d8','#5a4420'],'2.0':['#3df08a','#c0ffd8','#0a3a20'],'2.1':['#ff9c3a','#ffe0a0','#4a2208'],'3.0':['#8dff4a','#e6ffc0','#163a08'],'3.1':['#45f0e6','#d0fffb','#083a44']};

 // ---------------------------------------------------------- BAUTEILE
 // kleiner Schaedel, blickt beim Winkel a nach aussen
 const mini=(b,x,y,z,r,c,g,a=0,n=0)=>orte([x,y,z],rot(-a,n,0),()=>{an(b,.1);kug(0,0,0,r,r*.95,r*.9,c,{n:7,m:5});dreh([[-r*1.3,r*.34,r*.42,r*.5],[-r*.5,r*.5,r*.6,r*.45]],{c,n:5});an(b,g?2:0);for(const s of S2)kug(r*.8,-.05*r,s*r*.4,r*.28,r*.34,r*.3,g||'#120c0c',{n:5,m:3})});
 // Knochen mit Gelenkkoepfen
 const knochen=(b,A,E,r,c)=>{an(b,.1);rohr([A,A.map((v,i)=>(v+E[i])/2),E],[r*1.05,r*.8,r*1.05],c,6);for(const p of[A,E])kug(p[0],p[1],p[2],r*1.6,r*1.4,r*1.6,c,{n:7,m:4})};
 // Stoffglocke der Robe an sechs Bahnen (wie glocke in helden3d_a.js)
 const glocke=(RE,m,saum,falt,fb)=>{W.neuesTeil();const n=6,l=RE.length-1,pt=(i,j)=>{const a=i/m*TAU,q=RE[j],z=j===l?saum[i%saum.length]:0,t=q[3],f=1+falt*cos(i*PI)*t,u=((i%m)/m)*n,b=Math.floor(u),x=u-b;return[[cos(a)*q[1]*f,q[0]+z,sin(a)*q[2]*f],[[HIP,1-t],[ZUS+b,t*(1-x)],[ZUS+(b+1)%n,t*x]]]};
  for(let j=0;j<l;j++)for(let i=0;i<m;i++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1),k0=fb(i,j),k1=fb(i,j+1);for(const[v,k]of[[a,k0],[b,k0],[c,k1],[a,k0],[c,k1],[d,k1]])W.ecke(v[0],k,null,null,v[1])}};

 // ---------------------------------------------------------- GRUNDFIGUR, gleiche Masse und Farben wie FIG[5]
 // o: kri Groesse der Kristalle im Geweih, reif Farbe der Reife am Geweih
 function*grund(C0,o={}){const C=C0.col==='#2e3428'?Object.assign({},C0,{col:'#4a3c2a'}):C0,F=W.farb,hl=Q.col(C.col),mw=(hl[0]+hl[1]+hl[2])/3,st=F(hl,klemm(.085/mw,1,3)),hell=F(st,1.6),gr=C.acc,gr2=ton(gr,.45),nacht='#12160f',moos='#4f7a34',cape=C.cape&&C.cape!=='#10140f'?C.cape:'#2b3a22',q=W.fein>=1;
  an(HIP);{const n=q?24:12;glocke([[4.4,4.5,5.2,0],[.6,5.2,6,.1],[-4.4,6.3,7.1,.5],[-9,7.9,8.7,.86],[-12.6,9.3,10.1,1]],n,[0,3.4,.8,4.6,-.6,2.4],.045,(i,j)=>Math.min(i%n,n-1-i%n)<1?F(Q.col(gr),j<2?.62:.92-.1*j):F(i%2?st:hell,[.95,1.05,.95,.8,.62][j]))}
  an(HIP);dreh([[.6,5.7,6.5],[2.6,5.5,6.2]],{c:KN2,n:13,auf:1});for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;if(Math.abs(Math.atan2(sin(a),cos(a)))<.5)continue;rohr([[cos(a)*5.9,3.2,sin(a)*6.6],[cos(a)*6.1,.2,sin(a)*6.9]],[1,.7],KN,4)}mini(HIP,6.1,1.8,0,2.4,KN);yield;
  an(CH);const RU=[[-1.6,4.3,5],[2.4,4.9,5.8],[6.6,5.3,6.6],[10,4.6,6],[12,2.4,3]];dreh([RU[0],RU[2],RU[4]],{c:nacht,n:10});an(CH,.1);for(let i=0;i<4;i++)for(const s of S2)rohr([[5.9-i*.12,2+i*2.3,s*.6],[5.6-i*.1,2.7+i*2.3,s*2.8],[3.6,3.7+i*2.2,s*5.2]],[.75,.85,.05],KN,4);dreh([[.6,.8,.9,5.6],[10.4,.8,1,5.4]],{c:KN2,n:5});
  an(CH);dreh(RU.map(([y,a,b])=>[y,a+1,b+1]),{c:st,n:13,auf:1,a0:.78,a1:5.5,sh:[.8,1.2]});for(const s of S2)rohr([[4.4,-1.4,s*3.6],[4.9,3,s*4.4],[4.6,7,s*5.4],[3.2,10.4,s*5.6]],.75,gr,3);yield;
  for(let r=0;r<2;r++){const n=q?[12,8][r]:[8,5][r];for(let i=0;i<n;i++){const a=(i+r*.5)/n*TAU,c=cos(a),d=sin(a);orte([c*(5.6-r*1.4)-.5,11+r*1.5,d*(7.8-r*2)],rot(-a,.55-r*.2,0),()=>dreh([[-5,.1,.1,1.6],[-1,1.5,2.4,.5],[1.8,1,1.7,-.3]],{c:['#3a2d20','#5c4832',i%4?'#3a2d20':moos][(i+r)%3],n:5,auf:1,sh:[.72,1.15]}))}}yield;
  for(const[a,f,h,s]of ARM){an(a);kug(0,-.6,0,4.2,3.6,4.2,st,{n:9,m:5});dreh([[.6,3.5],[7.4,2.9]],{c:st,n:9});an(a,.1);for(let i=0;i<3;i++)rohr([[(i-1)*2.2,-2.6,s*1.6],[(i-1)*3.2,-5.4-(i===1?1.4:0),s*3.4]],[1.15,.1],KN,5);
   an(f);kug(0,0,0,2.9,2.8,2.9,st,{n:7,m:4});dreh([[.4,2.9,2.8],[3.4,3.7,3.4,-.5],[6.6,5.4,4.2,-1.7],[8.2,6.2,4.6,-2.4]],{c:st,n:10,auf:1,sh:[.9,1.15]});dreh([[3,2.6,2.4,-.4],[7.9,5.7,4.1,-2.3]],{c:gr2,n:9,auf:1,sh:[.6,1.1]});dreh([[7.5,6.15,4.65,-2.2],[8.6,6.5,4.9,-2.6]],{c:gr,n:10,auf:1});an(f,.1);dreh([[2,1.1],[7.2,1.15]],{c:KN2,n:5});
   an(h,.1);kug(0,0,0,2.5,2.2,2.5,KN,{n:7,m:4});for(let i=0;i<4;i++)rohr(s>0?[[1.6,(i-1.5)*1.1,-1.6],[2.7,(i-1.5)*1.15,.4],[1.6,(i-1.5)*1.1,2]]:[[(i-1.5)*1.3,.4,-1],[(i-1.5)*1.6,1.2,-2.8],[(i-1.5)*1.5,3.2,-3.4]],[.85,.8,.4],KN,4)}yield;
  for(const[t,s,f]of BEIN){an(t);dreh([[0,1.3],[6.2,1.1]],{c:KN2,n:4});an(s);dreh([[0,1.4],[3,.9],[6.6,1.1]],{c:KN,n:5});an(f);dreh([[-1.9,3.2,1.5,1.6],[-.6,2.8,1.6,1.4],[1,1.2,1.2,0]],{c:KN,n:6})}yield;
  // Kopf (Augen und Kristalle bleiben immer gruen, nie C.wg): Hirschschaedel mit Glutaugen, Riesengeweih mit Kristallen und Moos
  const gl=F(Q.col('#4dff9a'),1.6),schw='#0c100a',gw='#a08a5e',gw2='#cbb88a',kr=o.kri||1;an(HD,.08);kug(-.6,8,0,5.4,4.9,5.2,KN,{n:12,m:7});
  orte([2.4,6.4,0],rot(0,.5,0),()=>{an(HD,.08);orte([0,0,0],[[0,-1,0],[1,0,0],[0,0,1]],()=>dreh([[-1,4,4.5],[2.6,3.3,3.7],[6,2.5,2.7],[9,2.1,2.5],[11,1.5,2.1],[11.8,.4,.8]],{c:KN,n:10,sh:[.85,1.12]}));an(HD);for(const s of S2)rohr([[4.6,2.2,s*1],[7.4,1.9,s*.9],[10.2,1.4,s*.8]],[.2,.6,.3],schw,4);an(HD,.1);rohr([[1,-3.6,0],[6,-3.4,0],[10.6,-2.6,0]],[2.4,1.7,.7],KN2,7);for(const s of S2)for(let i=0;i<(q?5:3);i++)rohr([[3+i*(q?1.6:2.8),-1.6,s*(2.3-i*.16)],[3.1+i*(q?1.6:2.8),-3.1,s*(2.2-i*.16)]],[.65,.05],'#fff8e2',4)});yield;
  for(const s of S2){an(HD);orte([3.4,8.3,s*3],rot(s*-.5,0,s*-.3),()=>kug(0,0,0,1.5,1.7,1.9,schw,{n:8,m:5}));an(HD,2);kug(4.6,8.1,s*3.1,.7,.95,.9,gl,{n:7,m:4});an(HD,.08);W.brau(s,()=>rohr([[5.4,9.6,s*1],[4.8,10.4,s*3],[2.2,9.8,s*5]],[.8,1.1,.5],KN,5));kug(2.2,5.4,s*3.9,2,1.3,1.2,KN,{n:6,m:4});
   const A=[[-.6,11.4,s*2.8],[-1.6,14.6,s*6],[-1.4,18,s*9.6],[.2,22.4,s*11.8],[2.6,27,s*11.4]];an(HD,.15);rohr(A,[1.7,1.5,1.3,1,.06],gw,6);for(const[a,b,c]of[[A[1],[2.6,16.4,s*6.8],[5.2,19.6,s*6.4]],[A[2],[-3,20.6,s*13],[-2.6,24,s*15.6]],[A[2],[1.6,20.4,s*8.4],[2.8,24.4,s*7.2]],[A[3],[-1.4,25.4,s*14],[-1.6,28.6,s*15]]])rohr([a,b,c],[1.1,.85,.05],gw2,5);
   if(o.reif){an(HD,1);for(const[i,t,r]of[[0,.55,2.1],[1,.6,1.9],[2,.6,1.6]]){const a=A[i],b=A[i+1],m=k=>[0,1,2].map(e=>a[e]+(b[e]-a[e])*k);rohr([m(t-.14),m(t+.14)],r,o.reif,6)}}
   an(HD,2);for(const p of[[5.2,19.8,s*6.4],[-2.6,24.2,s*15.6],[2.6,27.2,s*11.4]])dreh([[p[1]-1,.3*kr,.3*kr,p[0],p[2]],[p[1]+.4*kr,kr,kr,p[0],p[2]],[p[1]+3.4*kr,.05,.05,p[0]-.8,p[2]]],{c:gl,n:5});
   an(HD);for(const[p,l]of[[A[2],4.6],[[-1.5,16.2,s*7.8],3.4],[A[1],3.8]])rohr([[p[0],p[1]-.8,p[2]],[p[0]-.2,p[1]-l*.6,p[2]+.2],[p[0],p[1]-l-1,p[2]]],[.9,.75,.05],l>4?moos:'#6f9c46',4)}
  an(HD,2);orte([5.4,10.4,0],null,()=>rohr([[0,1.6,0],[.5,0,0],[.5,-1.8,0]],[.1,.5,.1],gl,4));yield;
  // Seelenflamme bleibt gruen
  an(SHD,2);dreh([[0,.4],[1.6,2.3],[3.4,2.5],[5.6,1.5,1.4,.3],[8.6,.1,.1,-.4]],{c:F(Q.col('#3ddc84'),1.35),n:7});dreh([[.9,.3],[2.2,1.5,1.5,1.2],[3.6,1.4,1.4,1.3],[5.4,.1,.1,.9]],{c:'#f2fff2',n:5});W.umhang(cape,ton(cape,.5),gr);yield}

 // Sense der Grundfigur, g mal so grosses Blatt. o: li Leuchten, bl Blatt, ed Schneide, me Beschlaege, z Zacken am Ruecken
 function sense(g,o){const X=x=>x*g,Y=y=>21+(y-21)*g,w=Math.sqrt(g),me=o.me||KN2;an(WPN);dreh([[-16,w],[-4,1.2*w],[22,1.3*w]],{c:'#5a4632',n:7});for(const y of[-12,-5,5,12]){an(WPN,o.me?1:0);kug(0,y,0,1.6*w,1.1,1.6*w,me,{n:6,m:3})}an(WPN,1);dreh([[-18.6-g,.1],[-16.6,1.5*w],[-15,1.2*w]],{c:o.me||'#6f7890',n:6});dreh([[18.4,1.9*w],[21,2.3*w],[25.4,1.7*w]],{c:o.me||'#454c60',n:7});
  an(WPN,.9);const L=[[-2.6,24.8,-1,19.4,.9],[3,28.2,3.4,21.4,1],[9,29,8.6,22.2,.95],[15,26.6,13.6,20.6,.8],[19.8,21.6,17.8,17,.55],[22.6,14,22,13.6,.1]].map(([a,b,c,d,e])=>[X(a),Y(b),X(c),Y(d),e*w]),A=Q.col(o.bl||'#8c97b2'),E=Q.col(o.ed||'#eef4ff'),P=(q,t,z)=>W.tx([q[0]+(q[2]-q[0])*t,q[1]+(q[3]-q[1])*t,z]);
  for(const s of S2)for(const[t0,t1,k,d0,d1]of[[0,.66,A,1,.7],[.66,1,E,.7,0]]){W.neuesTeil();for(let i=0;i<5;i++){const a=L[i],b=L[i+1],T=[P(a,t0,s*a[4]*d0),P(a,t1,s*a[4]*d1),P(b,t1,s*b[4]*d1),P(b,t0,s*b[4]*d0)],m=W.tx([(a[0]+b[2])/2,(a[1]+b[3])/2,-s*40]);W.dr(T[0],T[1],T[2],k,k,k,m);W.dr(T[0],T[2],T[3],k,k,k,m)}}
  an(WPN,2);for(const z of S2)rohr([[X(1),Y(25),z*1.25*w],[X(6.6),Y(26.4),z*1.25*w],[X(12.6),Y(24.8),z*1.05*w],[X(17.4),Y(20.4),z*.7*w]],[.25,.75*w,.6*w,.05],o.li,4);mini(WPN,1.4*w,22,0,2.4*w,KN,o.li);
  an(WPN,1);rohr([[X(-1.6),23,0],[X(-5.4),Y(25.4),0],[X(-8.4),Y(24.4),0]],[1.4*w,w,.05],o.me||'#6f7890',5);if(o.z){an(WPN,.2);for(const[x,y]of[[2,27.4],[7,28.6],[12.4,27.4]])zacke([X(x),Y(y)-.6,0],[X(x)-1,Y(y)+3,0],[X(x)-3.6,Y(y)+5.6,0],1.4,o.z,4)}}

 // ---------------------------------------------------------- 1A LEGION: rotes Banner schraeg ueber der linken Schulter, ein Schaedel auf jeder Schulter, rote Schaerpe
 function*legion(C,q){B.SP=.95;const ro='#c22a2e',ro2='#7a141c',g=ton('#ff6a50',1.3);yield*grund(C);
  for(const s of S2){mini(CH,.8,12.6,s*10,3.7,KN,g,s*.7,-.1);an(CH,.1);for(const u of S2)rohr([[.2+u*1.4,15.2,s*10+u*1.2],[-.4+u*2.4,18.4,s*10.6+u*2.4],[.4+u*2.4,20.6,s*10.6+u*2]],[.8,.6,.05],KN2,4)}yield;
  an(CH);rohr([[-5.4,1,-2.6],[-7,17,-13],[-7.6,33,-22]],[1.1,1,.9],'#5a3a22',6);an(CH,1);rohr([[-7.6,31,-13.4],[-7.6,31.4,-21],[-7.6,31,-30.6]],[.5,.9,.5],GOLD,5);mini(CH,-7.6,35.6,-22.6,2.9,KN,g);
  orte([-7.8,0,-22],[[0,0,1],[0,1,0],[-1,0,0]],()=>{an(CH);B.platte([[-7.6,30.8],[7.6,30.8],[8,22],[7.2,14.6],[4.6,17.4],[2.4,12],[0,15.6],[-2.4,12],[-4.6,17.4],[-7.2,14.6],[-8,22]],ro2,ton(ro,1.1),0,.35)});for(const s of S2)mini(CH,-7.8+s*.9,23.6,-22,2.7,KN,g,s>0?0:PI);yield;
  an(CH);rohr([[2,10.6,-6.6],[6.6,5,0],[5.4,-.6,4.4]],[1.3,1.6,1.3],ro,4);an(HIP);for(const[z,l]of[[5.4,9],[7,6.4]])rohr([[3.4,2,z],[4.6,2-l*.5,z+1.6],[4.4,2-l,z+2.6]],[1.2,1.6,.05],z>6?ro2:ro,4);
  sense(1.12,{li:g});an(WPN);rohr([[0,17,0],[-2.6,13,1.6],[-4,8,1]],[1,1.4,.05],ro,4)}

 // ---------------------------------------------------------- 1B KNOCHENRITTER: Rippenpanzer ueber der Robe, Knochenschultern, Schild aus einem Brustkorb
 function*ritter(C,q){B.SP=.95;const kn='#f6ecd2',g=ton('#ffc860',1.35);yield*grund(C);
  an(CH,.2);for(let i=0;i<4;i++)for(const s of S2){const y=.6+i*2.5,r=6.3+i*.3,L=[];for(let j=0;j<=4;j++){const a=PI-(PI-.42)*j/4;L.push([cos(a)*r,y+1.5*sin(a)-j*.3,s*sin(a)*(r+1.2)])}rohr(L,[.8,1.05,1.1,1,.05],i%2?KN2:kn,4)}rohr([[-6.6,-1.4,0],[-7.6,5,0],[-6.4,11,0]],[1.3,1.6,1.3],KN2,5);yield;
  for(const[a,f,,s]of ARM){an(a,.2);dreh([[-4,1.4,1.4,0,s*.6],[-3,4.6,4.6,0,s*.6],[-.4,6,6,0,s*.8],[2.6,5.4,5.4,0,s*.8]],{c:kn,n:10,sh:[1.1,.8]});dreh([[1.6,5.8,5.8,0,s*.8],[3.4,5.6,5.6,0,s*.8]],{c:GOLD2,n:10,auf:1});for(const u of[-.9,0,.9])zacke([sin(u)*3,-2.6,s*(1.6+cos(u)*2)],[sin(u)*5,-6,s*(2.6+cos(u)*3)],[sin(u)*5.6,-10,s*(2.8+cos(u)*3.4)],1.5,u?KN2:kn);an(f,.2);dreh([[1,3.4],[4.4,4.5,4.2,-.8]],{c:kn,n:8,auf:1})}yield;
  orte([0,0,3],null,()=>{an(HAL,.3);dreh([[-9.4,.2,.2,0,-.4],[-6,5.6,.7,0,-.4],[2,8.2,.9,0,-.4],[8.4,6.2,.7,0,-.4],[10.4,.2,.2,0,-.4]],{c:'#4a3c2a',n:10});an(HAL,.2);rohr([[0,-12.4,.8],[0,-3,2.6],[0,6,2.8],[0,11,1.2]],[.05,1.5,1.7,1],kn,6);for(let i=0;i<5;i++){const y=8-i*3.5,w=[6.8,9,9.2,7.8,5.2][i];for(const s of S2)rohr([[s*.6,y+.6,2.6],[s*w*.5,y+1.6,3.6],[s*w*.92,y+.2,2],[s*w,y-2,.2]],[1.1,1.3,1.1,.05],i%2?KN2:kn,4)}mini(HAL,0,10.6,2.2,2.8,kn,g,PI/2)});yield;
  sense(1.2,{li:g,bl:'#d8ccaa',ed:'#fffaf0',z:kn})}

 // ---------------------------------------------------------- 2A TOTENHEER: Koenigskrone im Geweih, Goldschultern, kreisende Schaedel, Totenstab in der linken Hand
 function*heer(C,q){B.SP=q?.88:.8;const g=ton('#5affa0',1.35),TS=ZUS+6;yield*grund(C,{kri:1.25});
  an(HD,1);dreh([[11,5,4.9,-.8],[13.2,4.8,4.7,-.9]],{c:GOLD,n:12,auf:1});dreh([[11,4.5,4.4,-.8],[13.2,4.4,4.3,-.9]],{c:GOLD2,n:9,auf:1});for(let i=0;i<8;i++){const a=i*TAU/8,c=cos(a),d=sin(a),h=i%2?16.4:i?18.4:20.6;an(HD,1);dreh([[12.8,1.3,1.3,c*4.7-.9,d*4.6],[h,.05,.05,c*6-1,d*5.9]],{c:GOLD,n:4})}an(HD,2);kug(4.4,12.2,0,.8,1.2,1.2,g,{n:6,m:4});yield;
  for(const[a,f,,s]of ARM){an(a,1);dreh([[-4,1.6,1.6,0,s*.8],[-3.2,4.8,4.8,0,s*.8],[-.6,6.2,6.2,0,s],[1.8,5.7,5.7,0,s]],{c:GOLD,n:11,sh:[1.1,.8]});dreh([[1.2,6,6,0,s],[4.4,6.6,6.6,0,s*1.6]],{c:GOLD2,n:10,auf:1});mini(a,.4,-5.8,s*2.4,2.9,KN,g,s*1.1);an(f,1);dreh([[7.9,6.5,5,-2.3],[9.2,6.8,5.2,-2.7]],{c:GOLD,n:9,auf:1})}yield;
  // Kleine Schaedel an der Robe
  for(let i=0;i<6;i++){const a=i*TAU/6+.52,b=ZUS+i;mini(b,cos(a)*8.3,-7.6,sin(a)*9.2,2,i%2?KN2:KN,g,a,-.15)}yield;
  // Drei Schaedel kreisen auf Hoehe der Huefte, Brust und Kopf bleiben frei
  for(let i=0;i<3;i++){const a=i*TAU/3,r=21.5,y=[-9,-6,-11][i];mini(ORB,cos(a)*r,y,sin(a)*r,2.7,KN,g,a+1.571);an(ORB,2);rohr([[cos(a-.12)*r,y,sin(a-.12)*r],[cos(a-.28)*r,y-.6,sin(a-.28)*r],[cos(a-.46)*r,y+.8,sin(a-.46)*r]],[2.2,1.3,.05],g,5)}yield;
  an(TS,1);rohr([[0,-20,0],[0,19,0]],[.95,1.1],GOLD2,6);for(const y of[-15,-3,9])dreh([[y,1.7],[y+1.6,1.7]],{c:GOLD,n:7});mini(TS,1,19.4,0,3.2,KN,g);an(TS,.2);for(let i=0;i<4;i++){const a=i*TAU/4+.785,c=cos(a),d=sin(a);rohr([[c*1,20.6,d*1],[c*5,23.6,d*5],[c*5,29,d*5],[c*2.6,33,d*2.6]],[1.1,1,.8,.05],KN,4)}
  sense(1.3,{li:g,me:GOLD})}

 // ---------------------------------------------------------- 2B KNOCHENGIGANT: zwei riesige Knochenarme wachsen aus dem Ruecken ueber die eigenen, Knochenrueckgrat, Glut in den Gelenken
 function*golem(C,q){B.SP=q?.9:.8;const g=ton('#ff9a30',1.35),k1='#f0e2bc',k2='#c8b486';yield*grund(C,{kri:1.1});
  an(CH,.2);rohr([[-6.4,-1,0],[-7.8,5,0],[-6.6,11,0]],[1.5,2,1.6],k2,6);for(let i=0;i<3;i++)zacke([-7.6,1+i*4,0],[-10.4,2.4+i*4,0],[-12.6,5+i*4,0],1.5,k1);for(const s of S2){rohr([[-6.4,9,s*1],[-5.8,12,s*5],[-4.4,12.6,s*9]],[2,2.4,2.6],k1,6);an(CH,2);rohr([[-7.2,7.6,s*1.6],[-7.2,10,s*4.4],[-5.6,10.8,s*7.6]],[.3,.8,.3],g,4);an(CH,.2)}yield;
  for(const s of S2){const a=s>0?CRE:CRE+1,f=a+2;an(a,.2);kug(0,0,0,4.4,4.2,4.4,k1,{n:9,m:6});for(const u of[-1,1])zacke([u*1.6,-2,0],[u*3.4,-6,0],[u*3.6,-9.6,0],1.6,k2);knochen(a,[0,2,0],[0,14.4,0],2.5,k1);an(a,2);kug(0,3.6,0,3.2,1,3.2,g,{n:7,m:3});
   an(f,.2);kug(0,0,0,4,3.8,4,k2,{n:9,m:5});zacke([-2,-1,0],[-4.6,-4,0],[-5.6,-8,0],1.8,k1);an(f,2);dreh([[2.6,2.8],[4,2.8]],{c:g,n:7});for(const u of S2){an(f,.2);rohr([[u*1.4,3,0],[u*2.2,8,0],[u*1.7,14,0]],[1.7,1.4,1.8],u>0?k1:k2,6)}yield;
   an(f,.2);kug(0,17,0,3.4,4.4,5.6,k1,{n:10,m:6});an(f,2);for(const z of[-2.6,2.6])rohr([[-3,14.6,z*.8],[-3.4,18,z]],[.3,.9],g,4);an(f,.2);for(let i=0;i<4;i++){const z=(i-1.5)*3;kug(.6,20.2,z,1.9,1.9,1.7,k2,{n:6,m:4});rohr([[.4,20,z],[2.4,24,z*1.2],[4.8,26.4,z*1.2]],[1.6,1.5,1.2],k1,5);zacke([4.6,26.2,z*1.2],[7.4,27,z*1.2],[9.4,25,z*1.15],1.25,'#fff4d8',4)}rohr([[1.4,15.6,-s*4.6],[4.4,18.6,-s*7.4],[7.8,20.4,-s*6.4]],[1.7,1.5,.05],k2,5);yield}
  sense(1.3,{li:g,bl:'#a89c84',z:k1})}

 // ---------------------------------------------------------- 3A LICHGOTT: goldene Totenkrone, Strahlenkranz links und rechts neben dem Geweih, gruenes Feuer am Saum, goldene Riesensense
 function*lich(C,q){B.SP=q?.84:.74;const go='#ffc23a',go2='#b07a22',f1=ton('#4ae02a',1.25),f2=ton('#a8ff5a',1.35);yield*grund(C,{kri:1.7,reif:go});
  // Krone: hoher Reif mit Zacken aus Gold und Knochen, vorn ein Schaedel
  an(HD,1);dreh([[10.8,5.4,5.3,-.8],[13.6,5.3,5.2,-1]],{c:go,n:13,auf:1});dreh([[10.8,4.8,4.7,-.8],[13.6,4.8,4.7,-1]],{c:go2,n:9,auf:1});for(let i=0;i<10;i++){const a=i*TAU/10,c=cos(a),d=sin(a),h=i%2?17.4:i?20.4:23.6;an(HD,i%2?.2:1);dreh([[13,1.4,1.4,c*5.1-1,d*5],[15.4,1.1,1.1,c*5.8-1,d*5.7],[h,.05,.05,c*6.6-1,d*6.5]],{c:i%2?KN:go,n:4})}mini(HD,4.8,12.6,0,2,go,f2);yield;
  // Strahlenkranz: zwei Boegen, die Mitte bleibt frei fuer Geweih und Schaedel
  for(const s of S2){const M=[-7,12,0],P=(a,r)=>[M[0],M[1]+sin(a)*r,s*cos(a)*r],L=[];const n=q?8:5;for(let i=0;i<=n;i++)L.push(P(-.62+i/n*1.42,17.5));an(CH,1);rohr(L,[.1,...Array(n-1).fill(1.15),.1],go,5);an(CH,2);rohr(L.map(p=>[p[0]+.4,M[1]+(p[1]-M[1])*.89,p[2]*.89]),[.05,...Array(n-1).fill(.55),.05],f2,4);
   for(let i=0;i<6;i++){const a=-.58+i*.265,l=[23,26,30,29,31,25][i];an(CH,i%2?2:1);rohr([P(a,17),P(a,20.5),P(a,l)],[.9,i%2?1.2:1.7,.05],i%2?f1:go,4)}an(CH,1);for(const a of[-.3,.42])rohr([[-5,8,s*3],P(a,17.4)],[1.1,.8],go2,5)}yield;
  for(const[a,f,,s]of ARM){an(a,1);dreh([[-4.4,1.6,1.6,0,s*.8],[-3.4,5,5,0,s*.8],[-.6,6.6,6.6,0,s],[2.2,6,6,0,s]],{c:go,n:11,sh:[1.1,.8]});for(const u of[-.8,.1,1])zacke([sin(u)*3,-3,s*(1.4+cos(u)*2)],[sin(u)*4.8,-6.6,s*(2.4+cos(u)*3)],[sin(u)*5.4,-10.6,s*(2.6+cos(u)*3.4)],1.5,u===.1?go:KN,4);an(a,2);kug(4.6,-.8,s*2.8,1.4,1.5,1.5,f2,{n:6,m:4});an(f,1);dreh([[7.9,6.5,5,-2.3],[9.4,6.9,5.3,-2.8]],{c:go,n:9,auf:1})}
  an(CH,1);dreh([[8.8,.6,2.6,5.2],[11.4,.8,3.8,4.6]],{c:go,n:6});an(CH,2);kug(6,9.4,0,.9,1.5,1.5,f2,{n:7,m:4});an(HIP,1);dreh([[.2,6.2,7],[3,5.9,6.6]],{c:go,n:13,auf:1});yield;
  // Feuer leckt am Saum hoch, die Robe darueber bleibt braun
  for(let i=0;i<6;i++){const b=ZUS+i,a=i*TAU/6;an(b,2);for(const[u,l,r]of q?[[-.35,4.6+(i%3)*1.6,1.5],[0,8.4-(i%2)*2.6,1.8],[.35,4.6+(i%2)*2.4,1.5]]:[[-.27,5.6,1.8],[.27,8,2]]){const c=cos(a+u),d=sin(a+u)*1.07;rohr([[c*8.6,-14.4,d*8.6],[c*11,-12.6,d*11],[c*11.8,-12.6+l*.5,d*11.8],[c*11.4,-12.6+l,d*11.4]],[r*.7,r,r*.75,.05],(i+(u>0?1:0))%2?f1:f2,4)}}yield;
  sense(1.55,{li:f2,bl:go,ed:'#fff2c0',me:go})}

 // ---------------------------------------------------------- 3B SEELENSTURM: Geisterschwingen seitlich am Ruecken, Kapuzenkragen, Laternen an Ketten, Seelen am Saum, tuerkise Riesensense
 const boe=(b,x,y,w,l,br,cur,c,c2,z)=>{an(b,2);const s=sin(w),k=cos(w);orte([x,y,z||0],[[k,s,0],[s,-k,0],[0,0,-1]],()=>WB.klinge([0,.3,.58,.82,1].map((u,i)=>{const m=cur*u*u*l,h=br*[.5,1,.9,.55,.04][i];return[l*u,m-h,m+h,[.4,.7,.6,.35,.05][i]]}),c,c2,{m:.45}))};
 function*sturmform(C,q){B.SP=q?.84:.74;const t1=ton('#28c8c8',1.2),t2=ton('#5af4ea',1.3),t3=ton('#d8fffb',1.3),la=ton('#ffd070',1.35),st='#6e5a40',ei='#4a5a62';yield*grund(C,{kri:1.4});
  // Kapuze liegt offen um den Nacken, Schaedel und Geweih schauen heraus
  an(HD);dreh([[-3,6.6,7.6,-.6],[1,7.4,7.8,-.8],[5.4,7.6,7.4,-1.2]],{c:st,n:12,a0:1.05,a1:TAU-1.05,auf:1,sh:[.7,1.1]});an(HD,2);rohr([0,1,2,3,4,5,6].map(i=>{const a=1.05+i/6*(TAU-2.1);return[cos(a)*7.6-1.2,5.4+(i===3?1.2:0),sin(a)*7.4]}),[.1,.7,.8,.9,.8,.7,.1],t2,4);yield;
  // Schwingen: x laeuft nach aussen
  for(const s of S2){const b=s>0?ZUS+6:ZUS+7;an(b,1);rohr([[-1,0,0],[5,2,0],[11,1.4,0],[15,-1.4,0]],[1.7,1.6,1.2,.05],KN,6);(q?[[1.4,15,.02],[4,19,.24],[6.8,22,.5],[9.4,24,.82],[11.6,23.4,1.2],[13,20,1.62]]:[[1.6,16,.05],[5,20.6,.36],[8.6,23.6,.74],[11.6,23.4,1.2],[13,20,1.62]]).forEach(([x,l,w],i)=>boe(b,x,0,w,l,3.3,.16,i%2?t1:t2,i%2?t2:t3,(i%2?.5:-.3)*s));
   for(const[x,y,r]of q?[[11.4,1.6,2.7],[5.4,2.6,2.2]]:[[11.4,1.6,2.7]]){an(b,2);kug(x,y,0,r,r*1.05,r,t3,{n:8,m:5});an(b);for(const k of S2)for(const u of S2)kug(x+u*r*.42,y+r*.2,k*r*.8,r*.24,r*.34,r*.25,'#06222a',{n:5,m:3})}yield}
  for(let i=0;i<6;i++){const b=ZUS+i,a=i*TAU/6;an(b,2);for(const u of q?[-.3,.26]:[0]){const c=cos(a+u),d=sin(a+u)*1.07,l=u>0?7.6:5.4+(i%2)*3;rohr([[c*8.4,-9.8,d*8.4],[c*9.8,-13,d*9.8],[c*9.6+(i%2),-13-l*.6,d*9.6],[c*8-1.4,-13-l,d*8]],[1.1,1.9,1.2,.05],(i+(u>0?1:0))%2?t1:t2,4)}}yield;
  for(let i=0;i<4;i++){const b=CRE+i;an(b,.6);rohr([[0,7,0],[.3,3.4,0],[0,0,0]],.35,'#b8c8d0',3);if(q)kreis(0,7.4,0,.9,.3,'#b8c8d0',0,TAU,6,3);dreh([[-1.4,2.8],[.6,.5]],{c:ei,n:6});dreh([[-8,1.9],[-7,2.6]],{c:ei,n:6});for(let j=0;j<(q?4:3);j++){const w=j*TAU/(q?4:3)+.4;rohr([[cos(w)*2.2,-7.2,sin(w)*2.2],[cos(w)*2.4,-1.2,sin(w)*2.4]],.36,ei,3)}an(b,2);kug(0,-4.2,0,1.7,2.4,1.7,i%2?t3:la,{n:7,m:5});rohr([[0,-7.8,0],[0,-10.6,0]],[.6,.05],t2,4)}yield;
  for(const[a,,,s]of ARM){an(a,2);for(const u of[-.7,.5])rohr([[sin(u)*3,-2,s*(1.6+cos(u)*2)],[sin(u)*5,-5.6,s*(3+cos(u)*3)],[sin(u)*7,-7.4,s*(3+cos(u)*4)]],[1.5,1.2,.05],u>0?t1:t2,4)}
  sense(1.6,{li:t3,bl:t1,ed:t3,me:'#9ab4bc'})}

 const BAU={'1.0':legion,'1.1':ritter,'2.0':heer,'2.1':golem,'3.0':lich,'3.1':sturmform};

 // ---------------------------------------------------------- KNOCHEN JE BILD
 // Schwung: S.evSw 0 bis 1 ausgeholt, dann -1 durchgezogen
 const schwung=x=>{const p=x.p,m=p.mv,a=x.art;let z=0;if(m&&(a==='light'||a==='special'||a==='ult')){const k=p.at;z=k<m.s-1?BWG.stufe(k,0,m.s-1):k<m.s+(a==='ult'?18:7)?-1:0}const S=x.S;S.evSw=(S.evSw||0)+(z-(S.evSw||0))*Math.min(1,(z<0?.55:.2)*Math.max(1,x.dt));return S.evSw};
 // Knochen b von a nach e, h = wohin die Finger zeigen
 const glied=(x,b,a,e,h)=>{const Y=nrm(sub(e,a)),X=quer(h,Y);x.setz(b,[X,Y,crs(X,Y)],a)};
 function zusatz(x,s,w,alt){alt();if(!x.s.bones)return;const{setz,Mc,Mh,cb,hp,tk,S,art,wl}=x,f=s+'.'+w,ko=art==='ko',ort=v=>add(cb,ap(Mc,v)),g=S.ff===undefined?1:S.ff,heb=h=>{const y=rot(0,0,.12*sin(tk*.31));setz(SHD,y.map(v=>mul(v,g)),add(wl,h))};
  if(f==='1.1'&&!ko)heb([.4,12.4,-1]);
  if(f==='2.0'){const M=ko?rot(.4,0,1.45):mm(Mh,rot(0,.05+.03*sin(tk*.05),-.1));setz(ZUS+6,M,ko?[wl[0],2.4,wl[2]]:wl);if(!ko)heb(ap(M,[0,24.4,0]))}
  if(f==='2.1'){// Arme: Zielpunkt der Faust im Brustraum, folgt weich. Beim Angriff schlaegt eine, beim Spezial und der Ultimate beide
   const u=schwung(x),H=S.ezA||(S.ezA=[[10,2,24],[10,2,24]]),nr=S.nr%2;for(const i of[0,1]){const q=i?-1:1,b=.9*sin(tk*.045+i*1.3),dran=art!=='light'||i===(nr?0:1),z=ko?[6,-9,20]:u>.05&&dran?[-2,30*u+2,24-4*u]:u<-.05&&dran?(art==='ult'?[4,33,20]:[24,-9,12]):[10,1+b,24+.5*b],K=H[i];for(let e=0;e<3;e++)K[e]+=(z[e]-K[e])*Math.min(1,(u<-.05?.5:.16)*x.dt);
    const A=[-4,12,q*8],E=[-5+K[0]*.12,17+K[1]*.24,q*(19+(K[2]-24)*.2)],R=[K[0],K[1],q*K[2]],a=ort(A),e0=ort(E),r=ort(R),e=add(a,mul(nrm(sub(e0,a)),15));glied(x,CRE+i,a,e,ap(Mc,[1,0,0]));glied(x,CRE+2+i,e,r,ap(Mc,[1,-.5,-q*.35]))}}
  if(f==='3.1'){const u=schwung(x),fl=.12*sin(tk*.06)+(art==='lauf'?.12*sin(tk*.14):0)+(u>0?.4*u:.42*u),vor=u<0?.5:-.05*u,zu=ko?-.7:art==='dash'?-.35:0;for(const[b,q]of[[ZUS+6,1],[ZUS+7,-1]]){const X=nrm([-.42+vor+zu*.6,.34+fl+zu,q]),Y=quer([.1,1,0],X);setz(b,mm(Mc,[X,Y,crs(X,Y)]),ort([-5.6,8.6,q*3.4]))}
   const D=S.evW=(S.evW||0)+x.dt*(.022+(art==='ult'?.07:art==='special'?.04:0));for(let i=0;i<4;i++){const a=D+i*TAU/4,r=16.5+2*Math.abs(u);setz(CRE+i,rot(-a,0,.1*sin(tk*.07+i)),[hp[0]+cos(a)*r,ko?11:Math.max(12.5,hp[1]+[1,4,0,3][i]+1.3*sin(tk*.06+i*2)),hp[2]+sin(a)*r])}}}
 // Er schwebt auf Stufe 3 hoeher
 const HOCH={'3.0':3.2,'3.1':4.6};
 const haltung=X=>{const h=HOCH[X.st+'.'+X.wg],Z=X.Z;if(h&&X.art!=='ko'&&X.art!=='verloren')for(const q of[O.H+1,O.A+1,O.B+1])Z[q]+=h;return Z};

 // ---------------------------------------------------------- BEWEGUNGEN
 const{P,bahn:weg,huegel,stufe,leben,plus}=BWG,L=(a,A,Bh,C,q={})=>X=>{const s=X.s,I=X.I;let Z=weg([[0,I,'h'],[s*.55,P(I,A),'h'],[s-.4,P(I,Bh)],[s+2.6,P(I,C)],[s+7,P(I,q.H||C),'h'],[X.e,I,'h']],X.k,[1,.6,.3,0,-.4,.6]);if(q.ex)Z=q.ex(X,Z)||Z;return Z};
 const steh=(o,f)=>X=>{let Z=leben(X,P(X.I,o));if(f)Z=f(X,Z)||Z;return Z};
 const bew={
  // Heerfuehrer: Stab hoch, dann zeigt er nach vorn
  '1.0':{light:L(0,{H:[-2,2,0],y:[.4,-.18,0],c:[.5,-.26,0],n:[-.4,.1,0],R:[4,13,9],L:[-4,8,-9],W:[-.3,1,.1],s:[1.07,0,0]},{H:[4,-1.6,0],y:[-.3,.3,0],c:[-.4,.32,0],n:[.3,-.16,0],R:[13,3,6],L:[12,4,-4],W:[.86,.5,.1],E:[.5,-.86,0],s:[.95,0,0]},{H:[4.6,-2.2,0],y:[-.36,.34,0],c:[-.46,.36,0],R:[13.6,0,6],L:[10,-2,-5],W:[1,.1,.1],E:[.1,-1,0]})},
  // Ritter: Schild vor, die Sense faellt von oben
  '1.1':{light:L(0,{H:[-3,-1,0],y:[.5,-.1,0],c:[.7,-.24,0],n:[-.5,.06,0],R:[-3,14,9],L:[12,3,-3],W:[-.6,.8,.2],E:[.8,.6,0],N:[1,0,-.2],A:[3,3,3,.2],B:[-5,3,-3,.6]},{H:[5,-3,0],y:[-.5,.34,0],c:[-.7,.36,0],n:[.5,-.14,0],R:[13,0,5],L:[2,0,-12],W:[.9,.2,.2],E:[.2,-1,0],N:[.3,0,-1],A:[5,2.4,3,0],B:[-7,3,-3,1],s:[.92,0,0]},{H:[5,-4,0],y:[-.6,.42,0],c:[-.8,.4,0],R:[11,-7,3],L:[0,0,-13],W:[.9,-.4,.1],E:[-.4,-.9,0],A:[5,2.4,3,0],B:[-7,3,-3,1],s:[.9,0,0]})},
  // Totenheer: beide Haende schoepfen von unten und schleudern
  '2.0':{light:L(0,{H:[-3,-2,0],y:[.2,.3,0],c:[.2,.34,0],n:[0,-.1,0],R:[-2,-6,13],L:[-3,-7,-12],W:[-.5,.8,.4]},{H:[4,4,0],y:[0,-.1,0],c:[-.1,-.16,0],n:[0,-.02,0],R:[10,9,10],L:[14,9,-7],W:[.4,.9,.2],s:[1.1,0,2]},{H:[4,3,0],y:[-.1,-.16,0],c:[-.1,-.24,0],R:[6,13,12],L:[9,14,-10],W:[.1,1,.3],s:[1.08,0,2]},{ex:(X,Z)=>{X.S.frei=1;X.S.weit=.3*huegel(X.k,1,X.e)}})},
  // Gigant: er wirft die Schultern herum, der Knochenarm schlaegt mit
  '2.1':{light:L(0,{H:[-3,2,0],y:[.5,-.16,0],c:[.6,-.3,0],n:[-.4,.06,0],R:[6,2,11],L:[-6,12,-9],W:[.2,1,.2],s:[1.08,0,0]},{H:[6,-2,0],y:[-.4,.4,0],c:[-.5,.38,0],n:[.3,-.16,0],R:[-3,-1,12],L:[15,0,-2],W:[-.5,.86,.3],s:[.92,0,0]},{H:[6,-2.6,0],y:[-.46,.44,0],c:[-.54,.42,0],n:[.3,-.16,0],R:[-4,0,12],L:[13,-4,-1],W:[-.6,.8,.3],s:[.9,0,0]},{ex:(X,Z)=>{X.S.frei=1}})},
  // Lichgott: hebt beide Arme, dann stuerzt er nach vorn
  '3.0':{light:L(0,{H:[-3,5,0],y:[.3,-.2,0],c:[.3,-.3,0],n:[-.2,.04,0],R:[2,13,12],L:[-2,15,-11],W:[-.3,1,.2],s:[1.1,0,2]},{H:[6,-1,0],y:[-.2,.26,0],c:[-.3,.28,0],n:[.2,-.1,0],R:[10,3,10],L:[16,4,-4],W:[.6,.8,.2],E:[.8,-.6,0],s:[.98,0,0]},{H:[7,-2,0],y:[-.3,.34,0],c:[-.36,.34,0],R:[7,-2,12],L:[13,-3,-5],W:[.5,.86,.2],s:[.95,0,0]},{ex:(X,Z)=>{X.S.frei=1;X.S.weit=.4*huegel(X.k,2,X.e)}}),
   special:X=>{const s=X.s,I=X.I,A=P(I,{H:[0,-4,0],y:[0,.26,0],c:[0,.36,0],n:[0,.16,0],R:[9,-6,8],L:[10,-8,-8],W:[.1,1,.1],s:[.86,0,0]}),U=P(I,{H:[-1,11,0],y:[0,-.12,0],c:[0,-.24,0],n:[0,-.2,0],R:[3,13,14],L:[3,14,-14],W:[0,1,.3],s:[1.12,0,4]});X.S.frei=1;X.S.weit=.5*huegel(X.k,3,X.e+4);return weg([[0,I,'h'],[s*.45,A,'h'],[s,U,'x'],[s+9,plus(U,{H:[0,2,0]}),'h'],[X.e,I,'h']],X.k,[.8,.5,.3,0,-.4,.4])},
   ult:X=>{const s=X.s,I=X.I,A=P(I,{H:[0,-5,0],y:[0,.16,0],c:[0,.36,0],n:[0,.26,0],R:[8,-4,5],L:[9,-5,-5],W:[.1,1,0],s:[.84,0,0]}),U=P(I,{H:[-1,13,0],y:[0,-.18,0],c:[0,-.36,0],n:[0,-.3,0],R:[1,12,16],L:[1,12,-16],W:[0,1,.5],s:[1.16,0,5]});X.S.frei=1;X.S.weit=.8*huegel(X.k,s-3,X.e+6);let Z=weg([[0,I,'h'],[s*.6,A,'h'],[s-3,A,'h'],[s+1,U,'x'],[s+(X.e-s)*.7,plus(U,{H:[0,2,0],s:[-.03,0,0]}),'h'],[X.e,I,'h']],X.k,[1,.6,.3,0,-.5,.4]);if(X.k<s)Z[O.H+2]+=.6*sin(X.k*2.4)*X.k/s;return Z},
   steh:steh({R:[7,0,12],L:[9,3,-10],W:[.08,1,.16],c:[0,-.06,0],n:[0,.08,0]},(X,Z)=>{X.S.frei=1;Z[O.H+1]+=1.3*sin(X.tk*.04);Z[O.L+1]+=1.2*sin(X.tk*.05)})},
  // Seelensturm: dreht sich einmal ganz herum, dann schiesst die Hand vor
  '3.1':{light:L(0,{H:[-2,1,0],y:[.2,0,.1],c:[.3,0,.1],n:[-.2,0,0],R:[-2,4,14],L:[-6,5,-10],W:[-.6,.6,.6]},{H:[6,1,0],y:[-.3,.2,0],c:[-.4,.14,0],n:[.4,-.1,0],R:[-6,5,14],L:[17,6,-1],W:[-.8,.5,.5],s:[1.05,0,0]},{H:[5,1,0],y:[-.36,.14,0],c:[-.44,.1,0],n:[.4,-.06,0],R:[-7,6,13],L:[17,7,-1],W:[-.8,.5,.4],s:[1.04,0,0]},{ex:(X,Z)=>{X.S.frei=1;X.S.bwR=-TAU*stufe(X.k,.4,X.s)}}),
   special:X=>{const s=X.s,I=X.I,A=P(I,{H:[-1,-3,0],c:[0,.3,0],n:[0,.2,0],R:[8,-4,9],L:[8,-6,-9],W:[.4,.9,.2],s:[.88,0,0]}),U=P(I,{H:[1,5,0],c:[0,-.14,0],R:[-4,8,15],L:[12,12,-8],W:[-.4,.7,.6],s:[1.12,0,3]});X.S.frei=1;X.S.bwR=-TAU*2*stufe(X.k,s*.3,s+8);return weg([[0,I,'h'],[s*.4,A,'h'],[s,U],[s+9,U,'h'],[X.e,I,'h']],X.k,[.8,.5,.3,0,-.4,.4])},
   ult:X=>{const s=X.s,I=X.I,A=P(I,{H:[0,-5,0],y:[0,.1,0],c:[0,.4,0],n:[0,.3,0],R:[7,-3,5],L:[8,-4,-5],W:[.1,1,0],s:[.8,0,0]}),U=P(I,{H:[0,9,0],y:[0,-.1,0],c:[0,-.3,0],n:[0,-.2,0],R:[0,9,16],L:[0,10,-16],W:[-.1,.8,.7],s:[1.22,0,5]});X.S.frei=1;X.S.bwR=-TAU*3*stufe(X.k,s*.3,X.e-2);return weg([[0,I,'h'],[s*.6,A,'h'],[s-2,A,'h'],[s+1,U,'x'],[s+(X.e-s)*.75,U,'h'],[X.e,I,'h']],X.k,[.8,.5,.3,0,-.4,.4])},
   steh:steh({R:[5,1,13],L:[9,4,-10],W:[-.1,1,.3],c:[0,.06,0],n:[0,.06,0]},(X,Z)=>{X.S.frei=1;const a=X.tk*.045;Z[O.H]+=1.2*sin(a*.7);Z[O.H+2]+=1.6*sin(a);Z[O.y+2]-=.07*sin(a);Z[O.R+1]+=1.4*sin(a+1);Z[O.L+1]+=1.6*sin(a+2)})}};

 // ---------------------------------------------------------- 3D-DINGE. Weiss gebaut, Farbe je Kopie
 const H=W,wk=(x,y,z,a,b,c,f,n,m)=>H.kug(x,y,z,a,b,c,f,{n,m});
 const kopf=EVO3.modell(5,()=>{H.GL=0;wk(0,1,0,5,5,4.8,'#fbf6e6',10,7);wk(3,-3.4,0,2.8,2,2.7,'#efe6cc',8,4);for(const s of S2){H.GL=0;wk(4,.8,s*2,1.4,1.7,1.4,'#0c0a10',7,4);H.GL=2;wk(4.9,.8,s*2,.8,1,.8,'#ffffff',6,3)}H.GL=0;for(const z of[-1.2,0,1.2])H.rohr([[5.4,-2.2,z],[5.5,-4,z]],[.5,.35],'#ffffff',4)},34,{rand:.6});
 const geist=EVO3.modell(5,()=>{H.GL=2;H.rohr([[3,0,0],[0,.4,0],[-5,-.4,0],[-10,.8,0],[-15,-.2,0]],[2.6,3.4,2.6,1.4,.05],'#e8f4f4',8);wk(2,.4,0,3.6,3.7,3.4,'#ffffff',9,6);for(const s of S2){H.rohr([[1,-.6,s*3],[5,-1.6,s*4.2],[7.4,-.6,s*3.4]],[1.1,.8,.05],'#f4ffff',4)}H.GL=0;for(const s of S2)wk(5,1.4,s*1.4,.8,1.2,.8,'#06181e',6,3);wk(5.2,-1.2,0,.8,1.5,1,'#06181e',6,3)},70,{rand:.45,schatten:false});
 // kleine Hand aus dem Boden, 20 hoch
 const hand=EVO3.modell(5,()=>{H.GL=0;for(const s of S2)H.rohr([[0,-8,s*1.2],[0,8,s*1.1]],[1.1,.9],'#efe4c4',5);wk(0,10,0,1.9,2.6,3.2,'#f6ecd0',7,5);for(let i=0;i<4;i++){const z=(i-1.5)*1.9;H.rohr([[0,11.6,z],[.6,15.4,z*1.35],[2.6,18,z*1.3],[4.4,17.6,z*1.2]],[.95,.85,.7,.05],'#efe4c4',5)}H.rohr([[0,9.4,3],[1.6,12,4.8],[3.6,13.4,4.2]],[.9,.8,.05],'#efe4c4',5);H.GL=2;H.rohr([[1.8,8.4,0],[2,12.6,0]],[.3,1],'#ffffff',4)},36,{rand:.6});
 // Riesenhand, Handflaeche nach unten, Finger nach +x, Arm nach oben hinten
 const pranke=EVO3.modell(5,()=>{H.GL=0;wk(0,5,0,10,5,11,'#f0e2bc',11,7);for(const s of S2)H.rohr([[-6,7,s*3.4],[-14,22,s*3.6],[-22,46,s*3]],[3.4,2.6,3.6],s>0?'#f0e2bc':'#d4c294',7);for(let i=0;i<4;i++){const z=(i-1.5)*5.8;wk(8,6.4,z,3.6,3.4,3,'#d4c294',7,5);H.rohr([[8,6,z],[17,9,z*1.16],[24,4,z*1.24]],[2.8,2.7,2.2],'#f0e2bc',6);wk(17,9,z*1.16,3.2,3,3,'#d4c294',7,4);H.rohr([[23.6,4.6,z*1.24],[27,1,z*1.26],[26,-3,z*1.24]],[2.4,1.6,.05],'#fff6dc',5)}H.rohr([[0,5,9.6],[7,7,16],[13,1,16.6]],[3.2,2.8,.1],'#f0e2bc',6);H.GL=2;for(const z of[-6,0,6])H.rohr([[-5,9.4,z*.8],[6,10,z]],[.6,1.2],'#ffffff',4)},6,{rand:1.1});
 // Schein unter einem Knecht
 const schein=EVO3.modell(5,()=>{H.GL=2;const n=14;for(const[r,d]of[[10,.55],[7,.3]]){const P=[];for(let i=0;i<=n;i++)P.push([cos(i/n*TAU)*r,.4,sin(i/n*TAU)*r]);H.rohr(P,d,'#ffffff',4)}for(let i=0;i<5;i++){const a=i*TAU/5,c=cos(a)*10,s=sin(a)*10;H.dreh([[0,1.1,1.1,c,s],[2,1.4,1.4,c,s],[7,.05,.05,c*1.06,s*1.06]],{c:'#ffffff',n:5})}},26,{rand:.2,schatten:false});

 // Knechte: Groesse und Schein je Stufe. Gilt auch beim Gast, p.evo steht im Schnappschuss
 const GROSS=[1,1.1,1.22,1.36],GRIESE=[1,1.05,1.1,1.18];
 if(typeof H3D!=='undefined'&&H3D.ally&&!H3D.ally.evo5){const a0=H3D.ally,f=function(a,id,x,y,z,w,tc,gr=1){const k=a&&a.kind;if(a&&!a.mon&&(k==='skel'||k==='knight'||k==='giant')&&typeof Wv!=='undefined'&&Wv&&Wv.P&&EVOS.an()){const p=Wv.P[a.o],s=p&&p.ci===5&&p.evo?EVOS.stufe(p.evo):0;if(s){gr*=(k==='giant'?GRIESE:GROSS)[s];if(a.act!=='die'){const e=EVO3.stand(p),t=FX3.W.bt();if(e)schein.zeig(x,y+1,z,{a:t*.04,s:(k==='giant'?1.7:k==='knight'?1.3:1.15)*(.8+.12*s)*(1+.05*sin(t*.2+x)),c:FA[e.f][0]},e)}}}return a0.call(this,a,id,x,y,z,w,tc,gr)};f.evo5=1;H3D.ally=f}

 // ---------------------------------------------------------- EFFEKTE AN DER FIGUR
 const einm=(S,k,b)=>{const id='ev5'+k;if(b&&S[id]!==S.t0){S[id]=S.t0;return true}return false};
 function fx(p,s,S,art,o,e,alt){const{decke,ball,spane,brocken,bogen,stern,rn,kn,bt,ERDE,STEIN}=FX3.W,f=e.f,[c,h,d]=FA[f],n=e.s,g=o.y,tk=bt(),C=cos(o.a),I=sin(o.a),sp=s.spitze,fl=s.schild,k=p.at,m=p.mv;
  if(n<2||art==='ko'||art==='dash')alt();if(art==='ko')return;
  // Grundschein: je Stufe mehr
  if(tk%(8-n*2)===0){const a=rn(0,TAU),r=rn(6,8+n*3);ball(o.x+cos(a)*r,g+rn(1,4),o.z+sin(a)*r,rn(1.4,2+n*.5),tk%3?c:h,{vy:rn(.3,.5+n*.15),l:22})}
  if(n>1&&tk%4===0)spane(o.x+rn(-12,12),g+rn(6,40),o.z+rn(-12,12),1,[c,h],.5,{h:2,s:.8});
  if(n===3&&tk%3===0){const a=tk*.21;ball(o.x+cos(a)*17,g+2+((tk*1.7)%34),o.z+sin(a)*17,rn(1.6,2.8),h,{vy:.7,l:18})}
  if(art==='dash'&&n>1)for(let i=0;i<n;i++)ball(o.x-C*rn(2,18)+rn(-7,7),g+rn(3,30),o.z-I*rn(2,18)+rn(-7,7),rn(2.4,4.6),i%2?c:h,{vx:-C*.8,vz:-I*.8,vy:.2,l:20});
  // Funken an den Knechten
  if(tk%5===0)for(const a of Wv.al)if(a.o===p.slot&&!a.mon&&(a.kind==='skel'||a.kind==='knight'||a.kind==='giant')&&a.act!=='die'&&(tk/5+(a.x|0))%(5-n)<1)spane(a.x+rn(-5,5),FX3.W.hg(a.x,a.y*YS)+rn(4,18),a.y*YS+rn(-5,5),1,[c,h],.7,{h:2,s:.8});
  if(!m)return;
  if(art==='light'){if(k<m.s&&fl)spane(fl[0],fl[1]+3,fl[2],1+n,[c,h],1.2,{h:1});if(sp&&k>m.s-3&&k<m.s+6)for(let i=0;i<n;i++)ball(sp[0]+rn(-2,2),sp[1]+rn(-3,3),sp[2]+rn(-2,2),rn(2,3+n*.6),i%2?h:c,{vy:.1,l:12});
   if(einm(S,'w',k>=m.s)){const x=o.x+C*16,z=o.z+I*16;stern(x,g+22,z,14+n*8,c,8);if(n>1)bogen(1,o.x,g+1.4,o.z,{w:PI,r0:5,r1:22+n*8,l:14,c,c2:d});if(n>2){stern(x,g+22,z,20,'#ffffff',6);spane(x,g+22,z,12,['#ffffff',h,c],4,{a:o.a,w:.6})}}}
  if(art==='special'){if(k<m.s&&tk%2===0){const a=rn(0,TAU),r=rn(18,30);ball(o.x+cos(a)*r,g+rn(1,8),o.z+sin(a)*r,rn(1.8,3.2),k%2?c:h,{vx:-cos(a)*1.5,vz:-sin(a)*1.5,vy:.5,l:14})}
   if(einm(S,'r',k>=m.s)){decke(2,o.x,g+1,o.z,{r:26+n*7,l:44+n*8,g:6,aus:16,c,c2:d});bogen(1,o.x,g+1.5,o.z,{w:PI,r0:5,r1:32+n*10,l:15,c,c2:d});bogen(2,o.x,g,o.z,{w:PI,r0:12,r1:16+n*3,st:50+n*20,l:22,c});stern(o.x,g+24,o.z,18+n*8,c,9);spane(o.x,g+14,o.z,6+n*4,['#ffffff',h,c],3.6)}}
  if(art==='ult'){if(k<m.s){for(let i=0;i<n;i++){const a=rn(0,TAU),r=rn(26,40+n*6);ball(o.x+cos(a)*r,g+rn(2,30),o.z+sin(a)*r,rn(2,4),[c,h,'#ffffff'][i],{vx:-cos(a)*2,vz:-sin(a)*2,vy:.5,l:15})}}else for(let i=0;i<n;i++){const a=tk*.5+i*TAU/n;ball(o.x+cos(a)*18,g+2,o.z+sin(a)*18,rn(2.6,4.4),i%2?h:c,{vy:rn(1.2,2.2),l:22})}
   if(einm(S,'u',k>=m.s)){decke(2,o.x,g+1,o.z,{r:44+n*8,l:80,g:8,aus:26,c,c2:d});for(const[r,l,q]of[[52+n*10,20,c],[34+n*5,14,'#ffffff'],[72+n*14,30,h]])bogen(1,o.x,g+1.5,o.z,{w:PI,r0:6,r1:r,l,c:q,c2:d});bogen(2,o.x,g,o.z,{w:PI,r0:14,r1:24,st:90+n*20,l:34,c});stern(o.x,g+28,o.z,40+n*8,c,12);stern(o.x,g+28,o.z,24+n*4,'#ffffff',8);spane(o.x,g+22,o.z,14+n*6,['#ffffff',h,c],5);if(n>1){brocken(o.x,g+3,o.z,4+n*3,STEIN(),2);FX3.staub(o.x,g,o.z,8+n*2,ERDE(),1.6)}}}}

 // ---------------------------------------------------------- GESCHOSSE UND BODENDINGE
 const B3=()=>EK.B3,farben=p=>{const c=EK.B3.fa(p.col);return[c,EK.B3.hell(c),EK.B3.dunkel(c)]};
 const jung=(p,f)=>{const j=f.k5!==p.age;f.k5=p.age;return j};
 const knall=(p,g,z,r,c,h,d,k=1)=>{const w=FX3.W;w.decke(0,p.x,g+1.1,z,{r:r*1.05,l:44,g:4,aus:16,c,c2:d});w.bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*1.35,l:16,c,c2:d});w.stern(p.x,g+12,z,r*1.05,c,10);w.stern(p.x,g+12,z,r*.6,'#ffffff',7);w.spane(p.x,g+8,z,Math.round(12*k),['#ffffff',h,c],4.2);w.brocken(p.x,g+3,z,Math.round(6*k),w.STEIN(),1.9)};
 const proj={
  a_emalwurf(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,F=AH.FLUG;if(k<F){const u=k/F,y=g+6+14*(1-u)+250*u*(1-u);kopf.zeig(p.x,y,z,{a:Math.atan2(p.vy*YS,p.vx)||0,n:-k*.26,s:1.15,c:'#fff0e4'},e);if(jung(p,f))FX3.W.ball(p.x,y,z,rn(2,3.6),k%2?c:h,{l:14,vy:.2})}else if(!f.b){f.b=1;knall(p,g,z,p.r,c,h,d,.7)}},
  a_emalschaedel(p,f,g,z,e){const[c,h]=farben(p),k=p.age,a=Math.atan2(p.vy*YS,p.vx),y=g+17+2.4*sin(k*.3);kopf.zeig(p.x,y,z,{a,r:.25*sin(k*.4),n:.1*sin(k*.5),s:1.2,c:'#ffffff'},e);for(let i=0;i<5;i++)B3().flamme.zeig(p.x-cos(a)*(5+i*4.4),y+1.4*sin(k*.6+i),z-sin(a)*(5+i*4.4),{a,n:1.5708,s:[2.4-i*.36,2.2,2.4-i*.36],c:i%2?c:h});if(jung(p,f)&&k%2)FX3.W.ball(p.x,y,z,rn(2,3.4),c,{l:16,vy:.4})},
  a_emalgeist(p,f,g,z,e){const[c,h]=farben(p),k=p.age,a=Math.atan2(p.vy*YS,p.vx),y=g+16+4*sin(k*.22);geist.zeig(p.x,y,z,{a,n:.2*cos(k*.22),r:.4*sin(k*.3),s:1.25,c:h},e);geist.zeig(p.x-cos(a)*7,y-.5,z-sin(a)*7,{a,n:.2*cos(k*.22-.6),s:.95,c},e);if(jung(p,f)&&k%2)FX3.W.ball(p.x,y,z,rn(2,3.6),c,{l:16})},
  a_emalpranke(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,o=Wv.P[p.o],a=f.a??(f.a=o?Math.atan2((p.y-o.y)*YS,p.x-o.x):0),u=Math.min(1,k/6),w=klemm((k-22)/14,0,1);pranke.zeig(p.x-cos(a)*8,g+(1-u*u)*46-w*w*30-1,z-sin(a)*8,{a,n:(1-u)*.7,s:p.r*.034,c:'#ffffff'},e);if(k>=6&&!f.b){f.b=1;knall(p,g,z,p.r*1.1,c,h,d);FX3.W.decke(3,p.x,g+1,z,{r:p.r*.9,l:60,c,c2:'#1c0e06'})}},
  a_emalkomet(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r;if(k<24){if(!f.d)f.d=FX3.W.decke(2,p.x,g+1,z,{r,l:26-k,g:12,aus:4,c,c2:'#ffffff'});const u=k/24,q=1-u*u,x=p.x-q*80,y=g+8+q*190,s=r*.09;kopf.zeig(x,y,z,{a:0,n:-.95,r:.3*sin(k*.4),s,c:'#fffbe0'},e);for(let i=0;i<8;i++){const b=s*(2-i*.2);B3().flamme.zeig(x-(i*1.9+1)*s+cos(i*2.4+k)*s,y+(i*4.4+1)*s,z+sin(i*2.4+k)*2*s,{a:i,n:.4,s:[b,s*1.7,b],c:i%3===0?h:i%3===1?c:'#ffffff'})}if(jung(p,f))FX3.W.spane(x,y,z,2,[c,h],1.4)}
   else if(!f.b){f.b=1;knall(p,g,z,r*1.15,c,h,d,1.4);FX3.W.decke(3,p.x,g+1,z,{r,l:60,c,c2:'#0e1c06'});for(let i=0;i<8;i++){const a=i*TAU/8;FX3.W.ball(p.x+cos(a)*8,g+4,z+sin(a)*8,rn(4,6.5),i%2?c:h,{vx:cos(a)*1.7,vz:sin(a)*1.7,vy:rn(.5,1.2),l:rn(18,30)})}}else if(k<42)for(let i=0;i<6;i++){const a=i*1.05,q=(42-k)/18;B3().flamme.zeig(p.x+cos(a)*r*.55,g,z+sin(a)*r*.55,{a,s:[2.4*q,3.4*q,2.4*q],c:i%2?c:h})}},
  a_emalstrahl(p,f,g,z,e){const[c,h]=farben(p),k=p.age,dx=p.vx,dz=p.vy*YS,l=Math.hypot(dx,dz)||1,a=Math.atan2(dz,dx),y=g+20,b=Math.max(0,1-k/11);if(k<11){B3().strahl.zeig(p.x,y,z,{a,n:-1.5708,s:[2.2*b+.1,l/10,2.2*b+.1],c:'#ffffff'});B3().zack.zeig(p.x,y,z,{a,n:-1.5708,s:[(k&2?3.6:2.4)*b+.2,l/10,3*b+.2],c});B3().zack.zeig(p.x+dx,y,z+dz,{a:a+PI,n:-1.5708,s:[(k&2?2:3.2)*b+.2,l/10,3*b+.2],c:h});for(let i=0;i<3;i++){const t=klemm((k+1)/9-i*.22,0,1);if(t>0&&t<1)geist.zeig(p.x+dx*t,y+3*sin(t*9+i*2),z+dz*t,{a,s:1.05-i*.16,c:i?c:h},e)}}
   if(!f.b){f.b=1;const w=FX3.W;w.stern(p.x+dx,y,z+dz,26,c,9);w.stern(p.x+dx,y,z+dz,15,'#ffffff',6);w.spane(p.x+dx,y,z+dz,9,['#ffffff',h,c],3.4);w.bogen(1,p.x+dx,g+1.4,z+dz,{w:PI,r0:4,r1:24,l:12,c,c2:h})}},
  a_emalgruft(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,q=Math.min(1,k/12,(172-k)/14);B3().kreis(f,'d',1,p.x,g+.9,z,{r,c,c2:d});if(q<=0)return;for(let i=0;i<9;i++){const w=i*2.399+p.x,l=r*.88*Math.sqrt((i+.6)/9),u=.55+.45*sin(k*.09+i*1.9);hand.zeig(p.x+cos(w)*l,g-14+14*q*u,z+sin(w)*l,{a:w*2+.3*sin(k*.12+i),n:.16*sin(k*.15+i*2),s:.85+.1*(i%3)},e)}for(let i=0;i<6;i++){const w=i*TAU/6+.3;B3().stein.zeig(p.x+cos(w)*r*.98,g+4*q,z+sin(w)*r*.98,{a:w,r:.12*sin(i*3),s:[.34,1.5*q+.01,.8],c:i%2?'#7c8a88':'#9aa8a4'})}if(jung(p,f)&&k%22===10)FX3.W.bogen(1,p.x,g+1.4,z,{w:PI,r0:r*.3,r1:r,l:13,c,c2:d});},
  a_emalkreis(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,q=Math.min(1,k/12)*Math.min(1,(152-k)/16),w=FX3.W;B3().kreis(f,'d',2,p.x,g+1,z,{r,c,c2:d,g:16});if(q>0){for(let i=0;i<18;i++){const a=i*TAU/18+k*.02,l=(1.7+.9*sin(k*.3+i*2.1))*q;B3().flamme.zeig(p.x+cos(a)*r*.94,g,z+sin(a)*r*.94,{a:-a,s:[2.4*q,l*2,2.4*q],c:i%3===0?'#ffffff':i%3===1?c:h})}for(let i=0;i<3;i++){const a=i*TAU/3-k*.05;kopf.zeig(p.x+cos(a)*r*.6,g+18+4*sin(k*.1+i*2),z+sin(a)*r*.6,{a:a-1.57,s:1.1*q,c:h},e)}}
   if(k>=12&&!f.b){f.b=1;knall(p,g,z,r*.9,c,h,d,1.2);w.bogen(2,p.x,g,z,{w:PI,r0:r*.9,r1:r*.8,st:90,l:30,c})}if(jung(p,f)&&k>12&&k%26===12)w.bogen(1,p.x,g+1.4,z,{w:PI,r0:r*.3,r1:r,l:13,c,c2:h})},
  a_emalwirbel(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,q=Math.min(1,k/10,(232-k)/16);f.x=f.x===undefined?p.x:f.x+(p.x-f.x)*.5;f.z=f.z===undefined?z:f.z+(z-f.z)*.5;const x=f.x,zz=f.z;B3().kreis(f,'d',1,x,g+.9,zz,{r:r*1.5,c,c2:d});if(q<=0)return;
   for(let i=0;i<10;i++){const u=i/9,a=k*.24+i*1.9,l=(7+u*r*.72)*q;geist.zeig(x+cos(a)*l,g+3+u*54*q,zz+sin(a)*l,{a:a+PI/2,n:.12,r:-.5,s:(.7+u*.8)*q,c:i%3===0?'#ffffff':i%3===1?c:h},e)}for(let i=0;i<12;i++){const u=((i/12+k*.018)%1),a=k*.34+i*2.1,l=(4+u*r*.8)*q;B3().funke.zeig(x+cos(a)*l,g+u*62,zz+sin(a)*l,{s:1.7,c:i%2?c:h})}if(jung(p,f)&&k%4===0){const a=rn(0,TAU);FX3.W.ball(x+cos(a)*r*1.5,g+3,zz+sin(a)*r*1.5,rn(2,3.6),c,{vx:-cos(a)*2-sin(a)*1.4,vz:-sin(a)*2+cos(a)*1.4,l:16})}},
  a_emalhand(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,s=p.r*.075,u=klemm((k-6)/6,0,1),w=klemm((k-28)/10,0,1),q=u*(2-u)+(k>12&&k<20?.12*sin((k-12)/8*PI):0)-w*w;if(k<12&&!f.d)f.d=FX3.W.decke(2,p.x,g+1,z,{r:p.r*.8,l:16,g:8,aus:6,c,c2:d});if(k>5)hand.zeig(p.x,g-19*s*(1-q),z,{a:p.x*.7+p.y,n:-.35*klemm((k-13)/8,0,1)+.05*sin(k*.6),s:s*1.12},e);if(k>=12&&!f.b){f.b=1;const y=FX3.W;y.bogen(1,p.x,g+1.4,z,{w:PI,r0:4,r1:p.r*1.2,l:13,c,c2:d});y.stern(p.x,g+12,z,22,c,8);y.spane(p.x,g+8,z,6,[c,h],3);y.brocken(p.x,g+2,z,3,y.STEIN(),1.5)}},
  a_emalriese(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,o=Wv.P[p.o],a=f.a??(f.a=o?Math.atan2((p.y-o.y)*YS,p.x-o.x)||0:0),s=r*.036,u=klemm((k-14)/16,0,1),w=klemm((k-40)/12,0,1),y=k<30?(1-u*u*u)*(150-20*sin(k*.1)):0;if(!f.d)f.d=FX3.W.decke(2,p.x,g+1,z,{r,l:34,g:14,aus:4,c,c2:'#ffffff'});pranke.zeig(p.x-cos(a)*8*s,g+y-w*w*60-2,z-sin(a)*8*s,{a,n:k<30?.5*(1-u):0,s,c:'#ffffff'},e);if(k<30)for(let i=0;i<6;i++){const b=i*TAU/6+k*.1;B3().flamme.zeig(p.x+cos(b)*12*s*.8,g+y+18+i*3,z+sin(b)*12*s*.8,{a:b,s:[2.6,4.4,2.6],c:i%2?c:h})}
   if(k>=30&&!f.b){f.b=1;knall(p,g,z,r*1.25,c,h,d,2);const q=FX3.W;q.decke(3,p.x,g+1,z,{r:r*1.15,l:90,c,c2:'#1c0e06'});q.bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r*2,l:26,c:h,c2:c});q.bogen(2,p.x,g,z,{w:PI,r0:r*.9,r1:r*1.1,st:70,l:24,c});FX3.staub(p.x,g,z,18,q.ERDE(),2.2)}},
  a_emalsaeule(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,w=FX3.W;B3().kreis(f,'d',2,p.x,g+1,z,{r:r*1.3,c,c2:d,g:18});if(k<14){B3().strahl.zeig(p.x,g,z,{s:[1.4,30*k/14,1.4],c:h});return}const q=Math.min(1,(k-14)/5)*klemm((80-k)/16,0,1),b=q*(1+.12*sin(k*.9))*(k<54?.8:1.25);B3().strahl.zeig(p.x,g,z,{s:[r*.13*b+.05,34,r*.13*b+.05],c:'#ffffff'});for(let i=0;i<5;i++){const a=i*TAU/5+k*.16;B3().strahl.zeig(p.x+cos(a)*r*.3,g,z+sin(a)*r*.3,{s:[r*.035*b+.05,24+4*sin(k*.3+i),r*.035*b+.05],c:i%2?c:h})}
   if(q>0){for(let i=0;i<6;i++){const u=(i/6+k*.016)%1,a=k*.15+i*2.2;geist.zeig(p.x+cos(a)*r*(.6-.2*u),g+24+u*120,z+sin(a)*r*(.6-.2*u),{a:a+1.57,n:.9,s:1.2*q*(1-u*.4),c:i%2?c:h},e)}
    for(let i=0;i<4;i++){const a=i*TAU/4+k*.05,v=klemm((k-46)/8,0,1);if(k<54)kopf.zeig(p.x+cos(a)*r*.62,g+10+Math.min(38,(k-14)*1.6)-v*v*36,z+sin(a)*r*.62,{a:a*1+1.57,n:-1.1*v,s:2.1*Math.min(1,(k-14)/8),c:'#fffbe0'},e)}}
   if(jung(p,f)&&(k===14||k===34||k===54)){const x=k===54;w.bogen(1,p.x,g+1.5,z,{w:PI,r0:8,r1:r*(x?1.9:1.4),l:x?24:18,c,c2:h});w.stern(p.x,g+16,z,r*(x?1:.6),c,9);w.spane(p.x,g+8,z,x?16:8,['#ffffff',h,c],4.6,{h:1.4});if(x){w.decke(3,p.x,g+1,z,{r,l:60,c,c2:'#0e1c06'});for(let i=0;i<4;i++){const a=i*TAU/4+k*.05;w.stern(p.x+cos(a)*r*.62,g+10,z+sin(a)*r*.62,30,h,8)}w.brocken(p.x,g+3,z,8,w.STEIN(),2)}}},
  // Ruhig gehalten: Ring am Boden, Geister nur am Rand und hoch oben, die Mitte bleibt frei fuer Held und Monster
  a_emalsturm(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,q=Math.min(1,k/20,(174-k)/8),w=FX3.W;B3().kreis(f,'d',2,p.x,g+.9,z,{r:r*1.02,c,c2:d,g:14});if(q<=0)return;for(let i=0;i<7;i++){const a=k*.07+i*TAU/7;geist.zeig(p.x+cos(a)*r*q,g+8+4*sin(k*.1+i*2),z+sin(a)*r*q,{a:a+PI/2,n:.06,r:-.35,s:1.5,c:i%2?c:h},e)}for(let i=0;i<5;i++){const a=k*.1+i*TAU/5;geist.zeig(p.x+cos(a)*r*.5*q,g+88+5*sin(k*.08+i),z+sin(a)*r*.5*q,{a:a+PI/2,r:-.35,s:1.2,c:i%2?h:c},e)}
   if(jung(p,f)){if(k%3===0){const a=rn(0,TAU);w.ball(p.x+cos(a)*r,g+3,z+sin(a)*r,rn(2,3.4),k%2?c:h,{vx:-sin(a)*2.4,vz:cos(a)*2.4,vy:.5,l:18})}if(k%40===10)w.bogen(1,p.x,g+1.5,z,{w:PI,r0:r*.3,r1:r*1.02,l:16,c,c2:h})}},
  a_emalknall(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r,w=FX3.W;if(!f.b){f.b=1;w.decke(0,p.x,g+1.1,z,{r:r*.9,l:36,g:4,aus:16,c,c2:d});for(const[m,l,q]of[[1.25,26,c],[.9,18,'#ffffff']])w.bogen(1,p.x,g+1.7,z,{w:PI,r0:8,r1:r*m,l,c:q,c2:c});w.stern(p.x,g+20,z,r*.55,c,10);w.stern(p.x,g+20,z,r*.3,'#ffffff',7);w.spane(p.x,g+8,z,18,['#ffffff',h,c],5);w.brocken(p.x,g+3,z,8,w.STEIN(),2)}const u=Math.min(1,k/28),b=(1-u)*(1-u);if(b>.01)B3().strahl.zeig(p.x,g,z,{s:[r*.09*b,30,r*.09*b],c:'#ffffff'});for(let i=0;i<8;i++){const a=i*TAU/8;geist.zeig(p.x+cos(a)*r*1.2*u,g+14+40*u,z+sin(a)*r*1.2*u,{a,n:.3,s:(1.7-u)*(1-u*u),c:i%2?c:h},e)}},
  a_emalplatz(p,f,g,z,e){const[c,h,d]=farben(p),k=p.age,r=p.r;if(k>=4&&!f.b){f.b=1;knall(p,g,z,r,c,h,d);FX3.W.bogen(2,p.x,g,z,{w:PI,r0:r*.4,r1:r*.6,st:70,l:18,c})}const u=k/24;if(u<1)for(let i=0;i<5;i++){const a=i*TAU/5+.4;geist.zeig(p.x+cos(a)*r*.7*u,g+8+26*u,z+sin(a)*r*.7*u,{a,n:.8,s:1-u*.8,c:i%2?c:h},e)}}};
 const rn=(a,b)=>a+Math.random()*(b-a);

 const MASS={'2.0':{kh:22,kl:25},'2.1':{kl:25},'3.0':{kh:24,kl:28},'3.1':{kh:24,kl:29}};
 EVO3.neu(5,{k:[1.05,1.1,1.14],bau:(C,q,s,w)=>BAU[s+'.'+w](C,q),mass:(s,w)=>MASS[s+'.'+w],zusatz,haltung,bew,fx,proj});
})();
