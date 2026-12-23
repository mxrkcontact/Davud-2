// Fallen Thrones - ENTWICKLUNGEN MORVAK (0): sechs Figuren, Bewegungen und Effekte. NUR BILD. Anmelden: EVO3.neu(0,...)
// =====================================================================================
// 1A STURMBRECHER  1B BOLLWERK  |  2A ORDENSANSTURM  2B UNZERBRECHLICH  |  3A HIMMELSRICHTER  3B ORDENSTITAN
// Alle sechs stehen auf grund(): derselbe Ritter mit grauem Haar, Narbe, Kreuzschild und Schwert, dazu Anbauten. Eigene Knochen: 3A ZUS bis ZUS+7 Schwertschwingen, 3B ZUS und ZUS+1 Turmfeuer
// Regeln und Namen: evo_morvak.js. Format: evo3d.js
// =====================================================================================
(()=>{
 if(typeof EVO3==='undefined'||!EVO3||typeof NEULOOK==='undefined'||!NEULOOK||!NEULOOK.BK||!NEULOOK.BK.faust||typeof BWG==='undefined'||!BWG)return;
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,ARM,BEIN,GOLD,dreh,kug,rohr,blatt,kreis,stern,feder,XV}=B,{HIP,CH,HD,WPN,SHD,ZUS,Q,orte,nrm,quer,crs,mm,ap,add,mul,rot,klemm}=W,EINS=[[1,0,0],[0,1,0],[0,0,1]];

 // ---------------------------------------------------------- BAUTEILE
 // Kasten: Mitte, halbe Masse, Farbe. t = oben schmaler, h = Helligkeit [unten, oben]
 const kasten=(x,y,z,a,b,c,f,t=1,h=[.84,1.12])=>{W.neuesTeil();const k=Q.col(f),k0=W.farb(k,h[0]),k1=W.farb(k,h[1]),m=W.tx([x,y,z]),P=(i,j,l)=>W.tx([x+i*a*(j>0?t:1),y+j*b,z+l*c*(j>0?t:1)]),F=(q,g)=>{W.dr(q[0],q[1],q[2],g[0],g[1],g[2],m);W.dr(q[0],q[2],q[3],g[0],g[2],g[3],m)};
  for(const s of S2){F([P(s,-1,-1),P(s,-1,1),P(s,1,1),P(s,1,-1)],[k0,k0,k1,k1]);F([P(-1,-1,s),P(1,-1,s),P(1,1,s),P(-1,1,s)],[k0,k0,k1,k1]);const e=s>0?k1:k0;F([P(-1,s,-1),P(1,s,-1),P(1,s,1),P(-1,s,1)],[e,e,e,e])}};
 // Dreht einen Bauort um die Hochachse: x zeigt vom Mittelpunkt nach aussen
 const rund=(x,y,z,a,r,f)=>orte([x+cos(a)*r,y,z+sin(a)*r],[[cos(a),0,sin(a)],[0,1,0],[-sin(a),0,cos(a)]],f);
 const zinnen=(x,y,z,r,n,h,w,c,a0=0)=>{for(let i=0;i<n;i++)rund(x,y,z,a0+i/n*TAU,r,()=>kasten(0,h/2,0,.75,h/2,w,c))};
 // Rundturm mit Zinnenkranz. o: st, st2, fe Fenster, w Winkel der Fenster, n Zinnen
 const turm=(x,y,z,r,h,o)=>{const T=y+h;an(CH,.6);dreh([[y,r*1.12,r*1.12,x,z],[y+h*.12,r,r,x,z],[y+h*.76,r*.92,r*.92,x,z]],{c:o.st,n:10,auf:1});an(CH,.9);dreh([[y+h*.74,r*.94,r*.94,x,z],[y+h*.84,r*1.2,r*1.2,x,z],[T,r*1.2,r*1.2,x,z]],{c:o.st2,n:10,auf:1});an(CH);dreh([[T-1.4,r*1.12,r*1.12,x,z],[T-1.3,.1,.1,x,z]],{c:'#141a28',n:8,auf:1});an(CH,.9);zinnen(x,T-.1,z,r*1.08,o.n||6,2.5,r*.32,o.st2,o.a||0);
  for(const[a,q]of o.w)rund(x,y+h*q,z,a,r*.95,()=>{an(CH,.4);kasten(0,0,0,.5,h*.15,r*.32,'#2a3346');an(CH,2);kasten(.35,0,0,.35,h*.115,r*.2,o.fe,.75,[1,1])})};
 // Feuer: drei Zungen, Fuss am Nullpunkt des Knochens b
 const feuer=(b,h,r,c,c2)=>{an(b,2);rohr([[0,-.8,0],[.2,h*.16,0],[-.5,h*.42,.3],[.2,h*.72,-.2],[-.6,h,0]],[r*.7,r,r*.78,r*.4,.05],c,7);for(const s of S2)rohr([[s*r*.5,-.4,-s*r*.4],[s*r*.95,h*.22,-s*r*.6],[s*r*.7,h*.6,-s*r*.8]],[r*.6,r*.5,.05],c,5);rohr([[r*.5,0,0],[r*.62,h*.18,0],[r*.3,h*.52,0]],[r*.55,r*.55,.05],c2,5);for(const s of S2)rohr([[-r*.2,0,s*r*.5],[-r*.2,h*.2,s*r*.66],[-r*.3,h*.5,s*r*.4]],[r*.5,r*.45,.05],c2,4)};
 // Weiche Feder fuer eine Zahl am Zustand S
 const zieh=(S,n,z,dt,k=.14,d=.74)=>{let a=S[n];if(!a)a=S[n]=[z,0];for(let i=0;i<dt;i++){a[1]=(a[1]+(z-a[0])*k)*d;a[0]+=a[1]}return a[0]};

 // ---------------------------------------------------------- GRUNDFIGUR: derselbe Ritter wie FIG[0] in helden3d_neu.js, etwas sparsamer. Alle sechs Formen stehen darauf
 // o.um = [aussen, innen, Saum] des Umhangs, o.iris Augenfarbe
 const st='#c9d1df',WEI='#f2ead8',LED='#4a3020',NAC='#23262f',G2='#a8701e';
 function farben(C){const c=C.col,warm=(f=>f[0]>f[2])(Q.col(C.acc));return{st:c,hell:Q.sd(c,.34),tief:Q.sd(c,-.42),rot:Q.mixh(C.acc,warm?'#ff2a20':'#2a8aff',.12),cape:Q.mixh(C.cape||'#4a0d10',C.acc,.5),innen:Q.mixh(C.cape||'#4a0d10','#000000',.35)}}
 function* grund(C,q,o={}){const f=farben(C),{st,hell,tief,rot,cape,innen}=f;
  an(HIP,.2);dreh([[-3.4,4.9,5.9],[-.5,4.7,5.6],[3.6,4.3,5]],{c:NAC,e:.85,n:13});an(HIP);dreh([[-.2,5.1,6],[2,5,5.9]],{c:LED,e:.85,auf:1,n:14});an(HIP,1);kug(5.1,.9,0,.9,1.7,1.9,GOLD,{e:.6,n:8,m:4});
  const T=W.TAB;for(const[b,L]of[[T,[[.6,-3.1,3.1,.35],[-6.2,-3.5,3.5,.35]]],[T+1,[[.2,-3.5,3.5,.35],[-6.4,-3.8,3.8,.35],[-9.4,-.1,.1,.3]]]])orte([0,0,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>{an(b);WB.klinge(L,rot,Q.sd(rot,-.1),{m:.9});an(b);const R=L.map(([y,a])=>[a,y,-.1]),P=b===T?[R,L.map(([y,,a])=>[a,y,-.1])]:[[...R,...L.slice(0,-1).reverse().map(([y,,a])=>[a,y,-.1])]];for(const p of P)rohr(p,.42,GOLD,4)});
  // Brustpanzer mit Wappenrock und weissem Kreuz
  an(CH,.9);dreh([[-1,4.4,5.2],[2,5.1,6.1],[5.5,6.5,7.4],[8.6,6.6,7.7],[10.8,5.2,6.4],[12.4,3.1,4.1]],{c:st,n:15,e:.9});const br=(a,d,y0,y1,c)=>{const u=klemm((y0-2)/3.5,0,1);dreh([[y0,5.1+1.4*u+d,6.1+1.3*u+d],[(y0+y1)/2,6.35+d,7.3+d],[y1,6.2+d,7.2+d]],{c,a0:-a,a1:a,n:8,e:.9,sh:[.9,1.06]})};an(CH);br(.72,.3,.4,9.6,rot);br(.13,.75,1.6,9,WEI);br(.44,.75,5.4,7.4,WEI);
  an(CH,1);dreh([[10.6,5.5,6.5],[12,4.6,5.4],[13.4,4.7,5.2]],{c:hell,n:12,auf:1});for(const s of S2)kug(5,9.9,s*5,1.1,1.5,1.5,GOLD,{n:7,m:4});an(CH);dreh([[8.8,6.9,8.4,-.9],[10.6,6.6,8.2,-1],[12,5,6.2,-1]],{c:cape,n:12,auf:1,a0:1.1,a1:5.18});yield;
  for(const[a,u,h,sg]of ARM){const g=sg<0?1.12:1;an(a,.15);dreh([[-.5,2.6],[3,3],[7.4,2.6]],{c:NAC,n:9});an(a,1);kug(.6,.2,0,5.3*g,4.5*g,5.2*g,st,{n:12,m:6});dreh([[1.6,5.5*g,5.4*g,.6],[2.9,5.6*g,5.5*g,.6]],{c:GOLD,n:12,auf:1});dreh([[2.6,4.7*g,4.6*g,.5],[5.2,4.5*g,4.4*g,.5]],{c:hell,n:12});
   an(u,1);kug(.6,0,0,3.1,3,3,hell,{n:9,m:5});an(u,.8);dreh([[.8,2.7],[2.6,3.7],[6,3.1],[7.2,2.9]],{c:st,n:10});an(u,1);dreh([[5.6,3.5],[7.6,3.9]],{c:G2,n:10});an(h,.5);kug(0,0,0,3.5,3.3,3.5,tief,{n:9,m:5,e:.8})}yield;
  for(const[t,s,u]of BEIN){const r=t===W.THR;an(t,.1);dreh([[-.8,3.4],[2,3.9],[7,3.2]],{c:NAC,n:9});const w={n:9,a0:r?-2.1:-.5,a1:r?.5:2.1};an(t,.9);dreh([[-1.4,4.7,4.9],[1.8,5.1,5.2],[4.8,4.9,5]],{c:st,...w});dreh([[4.5,5.2,5.3],[5.4,5.2,5.3]],{c:GOLD,...w});
   an(s,1);kug(.9,0,0,3.2,3,3.2,GOLD,{n:9,m:5});an(s,.9);dreh([[.8,3.1,3.1],[3,3.6,3.5],[7,3.1,3]],{c:st,n:9,e:.85});an(u,.8);dreh([[-2.4,5.2,3.3,2],[-1.6,5.4,3.5,2],[.4,4,3.2,1],[2,2.9,2.8,0]],{c:tief,n:11,e:.8});an(u,1);dreh([[-2.4,2.6,3.1,4.9],[-.6,2.4,2.9,4.6],[.4,1,1.8,4]],{c:hell,n:8,e:.85})}yield;
  // Kopf: Narbe, graues Haar, hoher Kragen
  {const E={x:.3,y:6,z:0,rx:5.6,ry:6.4,rz:5.3},h='#c98d68',h1='#b9bec8',h2='#7d838f';an(HD);W.kopf(E,h,{kinn:[2.2,2.6],nase:.95,wange:'#a86a48'});for(const s of S2)kug(-.4,6,s*5.2,1,1.6,.7,h,{n:7,m:4});
   for(const s of S2){W.K=HD;W.blick(E,s,{z:2.3,y:6.2,w:1.25,h:.72,iris:o.iris||W.farb(Q.col('#a9d4ff'),1.1),schraeg:.3,lid:'#6a3a26',hoehle:'#8a5238'});W.GL=0;W.brau(s,()=>{rohr([[6.1,7.1,s*.6],[6,7.6,s*2.3],[4.6,7.4,s*4.4]],[.75,.85,.3],h,6);rohr([[6.5,7.4,s*.9],[6.3,8.1,s*2.5],[4.7,8,s*4.5]],[.55,.7,.15],h2,5)})}
   an(HD);W.band(E,[[3.6,11],[2.9,8.8],[2.3,5.2],[2.7,3.6]],[[2.9,11],[2.2,8.8],[1.5,5.2],[2.1,3.6]],.6,'#7c2a20');W.band(E,[[3.3,10.6],[2.6,8.8],[2,5.2],[2.5,3.8]],[[3.1,10.6],[2.4,8.8],[1.75,5.2],[2.3,3.8]],.72,'#e8a890');
   W.kappe(E,[[2.4,.3,2],[4.4,.4,1.65],[6.4,.5,1.5],[9,.6,1.2],[10.8,.8,.8],[12.2,1,.3],[13,.8,0],[13.6,.2,0]],h2,{n:16,w:.3});for(let i=0;i<7;i++){const z=(i-3)*1.35,a=Math.abs(z);rohr([[4.6-a*.35,10.8-a*.12,z],[2.6,13.6-a*.3,z*1.05],[-3.4,13-a*.35,z*1.1],[-8.6,8+(i%3)*.8,z]],[.6,1.3,1.25,.06],i%2?h1:h2,5)}
   orte([.5,0,0],W.rot(0,.07,0),()=>{const KR=[[-3.4,6.2,6.9],[-.6,6.7,6.7],[2,7.2,6.8],[3.8,7.5,7.1]];an(HD,.9);dreh(KR,{c:st,n:14,e:.94,auf:1,sh:[.78,1.16]});an(HD);dreh([KR[1],KR[3]].map(([y,a,b])=>[y,a-.55,b-.55]),{c:NAC,n:14,e:.94,auf:1});an(HD,1);dreh([[3.5,7.6,7.2],[4.6,7.85,7.45]],{c:GOLD,n:14,e:.94,auf:1});dreh([[4.6,7.85,7.45],[4.6,6.8,6.4]],{c:G2,n:14,e:.94,auf:1});rohr([[6.7,-3,0],[7.4,0,0],[8,3.6,0]],[.8,.8,.6],hell,4)})}yield;
  // Pelz auf den Schultern, darunter der Umhang
  an(CH);const n=q?9:7;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const a=.95+i/(n-1)*4.38+r*.2,c=cos(a),d=sin(a);orte([c*(6.4-r*1.2)-.6,10.4+r*1.4,d*(9.4-r*2.2)],W.rot(-a,.55-r*.2,0),()=>dreh([[-5,.1,.1,1.7],[-1.2,1.9,2.7,.6],[2,1.2,1.8,-.3]],{c:(i+r)%2?'#4b4650':'#77707c',n:5,auf:1,sh:[.7,1.15]}))}
  const u=o.um||[];W.umhang(u[0]||cape,u[1]||innen,u[2]||G2);yield}

 // ---------------------------------------------------------- SEIN SCHWERT: g Laenge, w Breite, li Rune, ka Schneide aus Licht
 const schwert=(g,w,o={})=>{const L=[[3.4,3.5,1.05],[10,3.1,1],[30,2.7,.8],[35,2.2,.6],[40.5,.05,.05]].map(([y,b,d])=>[3.4+(y-3.4)*g,b*w,d*(1+(w-1)*.5)]);
  an(WPN);dreh([[-7,1.25],[2,1.35]],{c:LED,n:7});for(const y of[-5,-2.6,-.2])dreh([[y,1.6],[y+.8,1.6]],{c:G2,n:7});an(WPN,1);kug(0,-8.6,0,2.3,2.2,2.3,GOLD,{n:9,m:5});if(!o.pa){const z=1+(w-1)*.6;rohr([[-8.6*z,4.8,0],[-5.4*z,2.8,0],[0,2.4,0],[5.4*z,2.8,0],[8.6*z,4.8,0]],[1.7,1.15,1.6,1.15,1.7],GOLD,6)}kug(0,2.6,0,2.4,1.9,2,G2,{n:8,m:4});
  if(o.ka){an(WPN,2);WB.klinge(L.map(([y,b,d],i)=>[y+(i===4?2.4:0),-b-(o.kb||.9),b+(o.kb||.9),d*.4]),o.ka,o.ka2||o.ka,{m:.5})}
  an(WPN,1);WB.klinge(L.map(([y,b,d])=>[y,-b,b,d]),o.kl||'#c4cfe0',o.kl2||'#f4f8ff',{m:.35});an(WPN,2);const e=3.4+23*g;for(const s of S2)rohr([[0,5,s*1.06*(1+(w-1)*.5)],[0,e*.6,s*.95*(1+(w-1)*.5)],[0,e,s*.78]],[o.rb||.55,(o.rb||.55)*.85,.1],o.li||W.farb(Q.col('#ff3a20'),1),4)};
 // SEIN SCHILD: Netz aus Umriss b(t), t 0 oben bis 1 unten, Y0 bis Y1. o: ro Grund, ra Rand, kr Kreuz, d Woelbung
 const schildNetz=(b,Y0,Y1,q,o)=>{const n=q?6:4,m=q?7:5,Y=t=>Y0+(Y1-Y0)*t,z=x=>2.2-x*x*(o.d||.042),P=(t,u,d)=>{const x=b(t)*u;return[x,Y(t)+(t<.01?(o.bo??1.6)*(1-u*u):0),z(x)+d]},fl=(T0,T1,U0,U1,d,c,m,n)=>{W.neuesTeil();const k=Q.col(c),I=d<0?[0,0,9]:[0,0,-30],mi=W.mix;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const t=mi(T0,T1,j/m),r=mi(T0,T1,(j+1)/m),u=mi(U0,U1,i/n),v=mi(U0,U1,(i+1)/n),f=W.farb(k,mi(1.1,.84,t)),g=W.farb(k,mi(1.1,.84,r)),X=[P(t,u,d),P(t,v,d),P(r,v,d),P(r,u,d)].map(W.tx),M=W.tx(I);W.dr(X[0],X[1],X[2],f,f,g,M);W.dr(X[0],X[2],X[3],f,g,g,M)}};
  an(SHD,.35);fl(0,1,-1,1,0,o.ro,m,n);an(SHD);fl(0,1,-1,1,-1.2,o.hi||LED,q?5:4,4);an(SHD,o.kg||0);const w=o.kb||.17;fl(.03,.93,-w,w,.35,o.kr||WEI,m-1,1);fl(.26,.26+(o.kh||.16),-.92,.92,.35,o.kr||WEI,1,n);
  an(SHD,1);const R=[],k=q?9:6;for(let i=0;i<=k;i++)R.push(P(i/k,-1,-.3));for(let i=k-1;i>=0;i--)R.push(P(i/k,1,-.3));for(const u of[.5,0,-.5,-1])R.push(P(0,u,-.3));rohr(R,o.rd||1.05,o.ra||GOLD,5);return P};
 const drache=t=>t<.42?8.2*(1-.05*Math.pow(1-t/.42,2)):8.2*Math.pow(Math.max(0,1-Math.pow((t-.42)/.58,1.7)),.75),mauer=(w)=>t=>t<.86?w:w*(1-.42*(t-.86)/.14);
 const schild=(q,o)=>{const P=schildNetz(drache,9.6,-13,q,o);an(SHD,1);kug(0,2,3.1,2.5,2.5,1.5,GOLD,{n:9,m:4});return P};
 const dorn=(b,L,r,c,li)=>{an(b,.8);rohr(L,[r,r*.72,.05],c,5);if(!li)return;an(b,2);const e=L[2],m=L[1];rohr([[m[0]+(e[0]-m[0])*.6,m[1]+(e[1]-m[1])*.6,m[2]+(e[2]-m[2])*.6],e],[r*.36,.04],li,4)};

 // ---------------------------------------------------------- 1A STURMBRECHER: Flammenklinge, roter Federbusch auf goldenem Stirnreif, Sporn am Schild
 function* f1a(C,q){B.SP=q?.92:.86;const li=ton('#ff8a1e',1.3),lh=ton('#ffd860',1.35),f=farben(C);yield*grund(C,q);
  an(HD,1);dreh([[8.6,6.9,6.5,-.1],[10.2,6.6,6.2,-.3]],{c:GOLD,n:14,auf:1});kug(6.6,9.8,0,1,1.7,1.5,GOLD,{n:7,m:4});an(HD,2);kug(7.3,9.8,0,.5,.9,.8,li,{n:6,m:4});
  for(let i=0;i<6;i++){const t=i/5,a=1.25+t*1.35;an(HD);blatt([cos(a)*4.6,8+sin(a)*5.4,0],[cos(a+.45),sin(a+.45)+.12,0],11.5-t*1.5,2.1,i%2?'#ff5a34':'#d8261e',i%2?'#ffb040':'#ff6a3a',{quer:[.6,1,.01]})}yield;
  schild(q,{ro:f.rot});orte([0,2,3.6],[[1,0,0],[0,0,1],[0,-1,0]],()=>{an(SHD,1);dreh([[0,2.2],[3,1.3],[8,.05]],{c:'#eef3fb',n:7})});
  schwert(1.18,1.1,{li:lh,ka:li,ka2:lh,kb:1.2});an(WPN,2);for(const[s,y,l]of[[1,9,7],[-1,14,7.6],[1,20,7.4],[-1,26,7],[1,32,6.4],[-1,37,5.4]]){const x=s*3;rohr([[x*.8,y-2,0],[x*1.75,y+l*.3,0],[x*1.35,y+l*.65,0],[x*1.9,y+l,0]],[1.5,1.25,.8,.05],s>0?li:lh,4)}yield}

 // ---------------------------------------------------------- 1B BOLLWERK: sein roter Kreuzschild als mannshohe Mauer mit Zinnen, Zinnen auch auf den Schulterplatten
 function* f1b(C,q){B.SP=q?.92:.86;const li=ton('#8fd0ff',1.3),f=farben(C),s1='#aeb9cb',s2='#8794aa';yield*grund(C,q);
  for(const[a,,,s]of ARM){const g=s<0?1.12:1;an(a,.8);orte([.6,-3.4*g,s*.8],[[1,0,0],[0,-1,0],[0,0,-1]],()=>{dreh([[-2.2,4.9*g],[.9,4.7*g]],{c:s2,n:10,auf:1});dreh([[.4,4.7*g],[.5,.1]],{c:s2,n:10,auf:1});zinnen(0,.7,0,4.4*g,6,2.3,1.25,s1,.5)})}yield;
  const P=schildNetz(mauer(10),8.2,-15.8,q,{ro:f.rot,bo:0,d:.034,rd:1.2,kb:.15,kh:.13});an(SHD,.8);for(let i=0;i<5;i++){const u=(i-2)*.47,p=P(0,u,-.4);kasten(p[0],p[1]+1.7,p[2],1.5,2.2,1.3,i%2?s2:s1)}for(const s of S2)for(let i=0;i<4;i++){const p=P(.13+i*.22,s*1.02,-.3);kasten(p[0],p[1],p[2],1.5,1.6,1.5,i%2?s1:s2)}
  an(SHD,1);kug(0,2.4,3,2.9,2.9,1.6,GOLD,{n:10,m:4});an(SHD,2);kug(0,2.4,4.2,1.5,1.5,.9,li,{n:8,m:4});schwert(1,1.12,{li});yield}

 // ---------------------------------------------------------- 2A ORDENSANSTURM: goldene Schulterstuecke, langer Umhang, Ordensring um das Haupt, breite Lichtklinge
 function* f2a(C,q){B.SP=q?.84:.78;const li=ton('#ffd860',1.3),lh=ton('#fff4cc',1.35),f=farben(C);yield*grund(C,q,{um:[f.cape,'#b8862c',GOLD]});
  // Ring: hohl, damit man das graue Haar auch von hinten sieht
  an(HD,1);kreis(-6,8.4,0,12,.75,GOLD,0,TAU,q?26:18,5);an(HD,2);kreis(-5.7,8.4,0,10.9,.45,li,0,TAU,q?24:16,4);for(let i=0;i<8;i++){const a=i/8*TAU,k=i%2?14.6:16.6;an(HD,i%2?1:2);rohr([[-6,8.4+sin(a)*12.2,cos(a)*12.2],[-6.2,8.4+sin(a)*k,cos(a)*k]],[1.2,.06],i%2?GOLD:li,4)}
  an(HD,1);dreh([[9,6.9,6.5,-.1],[10.3,6.6,6.2,-.3]],{c:GOLD,n:14,auf:1});an(HD,2);kug(6.8,9.8,0,.7,1.2,1.1,lh,{n:7,m:4});yield;
  for(const[a,u,,s]of ARM){const g=s<0?1.1:1;an(a,1);for(let i=0;i<2;i++)dreh([[-5.8+i*2.6,(1+i*3.6)*g,(1+i*3.6)*g,.5,s*.6],[-4.6+i*2.6,(4+i*1.4)*g,(4+i*1.4)*g,.6,s*.7],[-1.8+i*2.6,(5.7+i*.3)*g,(5.7+i*.3)*g,.6,s*.6]],{c:i?GOLD:'#f0c456',n:12,auf:1});for(let i=0;i<3;i++)blatt([.6+(i-1)*2.4,-3.4,s*3.2],[(i-1)*.45,-.62,s*.8],6.6-Math.abs(i-1)*1.4,1.9,i===1?'#f6cf62':GOLD,'#fff0b8');an(a,2);kug(.6,-1.4,s*6.2,1.3,1.3,.7,lh,{n:7,m:4});an(u,1);dreh([[2,3.9],[5.4,3.6]],{c:GOLD,n:10,auf:1})}for(const b of BEIN){an(b[1],1);blatt([3.4,2.4,0],[.35,-1,0],6,1.7,GOLD,'#fff0b8',{quer:[0,0,1]})}yield;
  schild(q,{ro:f.rot});for(let i=0;i<8;i++){const a=i/8*TAU+.39;an(SHD,2);rohr([[cos(a)*2.6,2+sin(a)*2.6,2.9],[cos(a)*5.6,2+sin(a)*5.6,1.9]],[.8,.06],li,4)}
  schwert(1.14,1.5,{li:lh,rb:1.25,pa:1});an(WPN,1);for(const s of S2)for(const[l,h]of[[9,.35],[7,.85]])blatt([s*1.4,2.6,0],[s,h,0],l,1.7,GOLD,'#fff0b8',{quer:[.01,1,0]});yield}

 // ---------------------------------------------------------- 2B UNZERBRECHLICH: dunkle Dornenplatten ueber seiner Ruestung, gluehende Risse, Schild mit Dornenkranz, gezackte Klinge
 function* f2b(C,q){B.SP=q?.84:.78;const na='#2e2b38',na2='#474254',ro=ton('#ff2e3e',1.25),rh=ton('#ff8a5a',1.35),f=farben(C);yield*grund(C,q,{iris:ton('#ff5a4a',1.2),um:[f.cape,f.innen,'#1c1822']});
  // Dornenreif: das Haar bleibt frei
  an(HD,.8);dreh([[8.8,7,6.6,-.1],[10.4,6.7,6.3,-.3]],{c:na,n:12,auf:1});for(const s of S2){dorn(HD,[[3.6,9.8,s*4.8],[4,13.4,s*7],[1.6,18,s*7.6]],1.5,na2,ro);dorn(HD,[[-.6,9.6,s*6.2],[-1.6,12,s*9.4],[-5,14.4,s*10.6]],1.3,na2,ro)}dorn(HD,[[6.4,9.8,0],[8,12.4,0],[7.4,16.4,0]],1.3,na2,ro);yield;
  for(const[a,u,h,s]of ARM){const g=s<0?1.1:1;an(a,.8);dreh([[-5,1.4*g,1.4*g,.5,s*.5],[-3.6,4.6*g,4.6*g,.6,s*.6],[-.4,6*g,6*g,.6,s*.5],[.8,5.9*g,5.9*g,.6,s*.4]],{c:na,n:12,auf:1});an(a,2);for(const[x,e]of[[3.4,.5],[-2.6,-.4]])rohr([[x,-3.9*g,s*2],[x+e,-2.4*g,s*4.2],[x-e*.6,-.6,s*5.6*g]],[.2,.6,.15],ro,4);
   dorn(a,[[.6,-3.4,s*2.6],[.4,-7.4,s*5.6],[1.8,-13.6,s*6]],2.1,na2,ro);dorn(a,[[3.6,-2,s*3],[6.6,-4,s*5.4],[9.6,-8,s*6]],1.5,na2,ro);dorn(a,[[-2.8,-2,s*3],[-5,-3.6,s*6],[-5.6,-7,s*8]],1.4,na2,ro);an(u,.8);dreh([[1.6,4],[5.4,3.9]],{c:na,n:10,auf:1});dorn(u,[[1.6,3.4,s*2.8],[2.6,1,s*4.6],[4,-2.6,s*4.8]],1.3,na2,ro)}yield;
  // Risse in Brust und Beinen, dunkle Kniestuecke
  for(const s of S2){an(CH,2);rohr([[4.9,9.4,s*5.4],[5.4,7,s*5.9],[4.2,5.2,s*6.4],[4.6,2.6,s*5.2]],[.12,.5,.45,.1],ro,4);an(CH,.8);dreh([[1,6,6.9],[4.4,6.7,7.7]],{c:na,n:5,auf:1,a0:s>0?1:-1.9,a1:s>0?1.9:-1})}for(const[t,s]of BEIN){an(s,.8);dreh([[-1.2,3.9,3.9,.5],[2.4,3.9,3.9,.5]],{c:na,n:9,auf:1,a0:-1.5,a1:1.5});dorn(s,[[3.6,.4,0],[6,-1.2,0],[7,-4.4,0]],1.4,na2,ro);an(s,2);rohr([[3.9,3,-.8],[3.8,5,.6],[3.4,7,-.3]],[.15,.45,.1],ro,4)}yield;
  const P=schild(q,{ro:f.rot,ra:na,rd:1.35});for(const[t,u,l]of[[0,-.9,6],[0,.9,6],[.3,-1,5.4],[.3,1,5.4],[.6,-1,4.8],[.6,1,4.8]]){const p=P(t,u,-.2),x=Math.sign(u),h=t?(.35-t):1;dorn(SHD,[p,[p[0]+x*l*.55,p[1]+h*l*.4,p[2]+.8],[p[0]+x*l*.95,p[1]+h*l*1.05+1,p[2]+2]],1.4,na2,ro)}an(SHD,2);rohr([[-5.4,7.4,1.6],[-3.2,4.6,2.4],[-4.4,1.6,2.1],[-2.4,-1.4,2.5]],[.1,.5,.45,.08],rh,4);rohr([[5,-1,1.8],[3,-3.6,2.4],[3.8,-6,2],[1.6,-9,2.6]],[.1,.5,.45,.08],rh,4);
  schwert(1.16,1.2,{li:ro,rb:.8,pa:1,kl:'#4a4658',kl2:'#c9c4d6'});for(const s of S2)dorn(WPN,[[0,2.8,0],[s*5.8,2.6,0],[s*9.6,7.4,0]],1.6,na2,ro);an(WPN,.9);for(const[s,y,l]of[[1,10,6],[-1,15,6.4],[1,20.6,5.8],[-1,26,5.4],[1,31,4.6]])blatt([s*2.4,y,0],[s*.75,.75,0],l,1.5,'#4a4658','#c9c4d6',{quer:[.01,.01,1]});yield}

 // ---------------------------------------------------------- 3A HIMMELSRICHTER: Schwingen aus Schwertern (ZUS bis ZUS+7, je Seite vier), Krone im grauen Haar, Richtschwert, Lichtkreuz im Schild
 const fluegelschwert=(b,L,w,li,lh)=>{an(b,1);kasten(0,-.6,0,.8,2,.8,GOLD);kasten(0,1.8,0,w*1.55,.75,.9,GOLD);an(b,2);WB.klinge([[2.4,-w-.55,w+.55,.35],[L*.7,-w*.85-.55,w*.85+.55,.3],[L+1.6,-.05,.05,.05]],li,lh,{m:.5});an(b,1);WB.klinge([[2.2,-w,w,.75],[L*.7,-w*.82,w*.82,.6],[L,-.05,.05,.05]],'#c4cfe0','#ffffff',{m:.4})};
 function* f3a(C,q){B.SP=q?.78:.74;const li=ton('#ffcf4a',1.3),lh=ton('#fff6d4',1.4),f=farben(C);yield*grund(C,q,{um:[f.cape,'#b8862c',GOLD]});
  B.krone(HD,-.3,9,0,7,5.6,GOLD,null,q?10:8,6.6);an(HD,2);blatt([6.8,10,0],[.12,1,0],9,1.5,li,lh,{quer:[0,0,1]});for(const s of S2)kug(5.4,10.4,s*3.9,.7,1,.8,lh,{n:6,m:4});yield;
  for(const[a,u,,s]of ARM){const g=s<0?1.1:1;an(a,1);dreh([[-5.6,1*g,1*g,.5,s*.6],[-4.4,4.2*g,4.2*g,.6,s*.7],[-1.4,5.8*g,5.8*g,.6,s*.6]],{c:GOLD,n:12,auf:1});an(a,2);dreh([[-1.4,5.85*g,5.85*g,.6,s*.6],[-.7,5.9*g,5.9*g,.6,s*.5]],{c:li,n:12,auf:1});an(a,1);blatt([.6,-3.6,s*3],[0,-.6,s*.9],5.8,2,'#f6cf62','#fff0b8');an(u,1);dreh([[2,3.9],[5.4,3.6]],{c:GOLD,n:10,auf:1})}
  orte([7.3,6.4,0],XV,()=>{an(CH,2);dreh([[0,1.7],[.8,1],[1,.1]],{c:lh,n:8})});for(const b of BEIN){an(b[1],1);blatt([3.4,2.4,0],[.35,-1,0],6,1.7,GOLD,'#fff0b8',{quer:[0,0,1]})}yield;
  for(let i=0;i<8;i++){const j=i%4;fluegelschwert(ZUS+i,[21,23,20.5,16][j],[1.9,2,1.8,1.6][j],li,lh);if(q)orte([0,0,-1],W.mm(EINS,[[cos(.2),i<4?-sin(.2):sin(.2),0],[i<4?sin(.2):-sin(.2),cos(.2),0],[0,0,1]]),()=>{an(ZUS+i,1);WB.klinge([[1,-1.1,1.1,.4],[9,-1,1,.35],[14,-.05,.05,.05]],GOLD,'#fff0b8',{m:.4})})}yield;
  schild(q,{ro:f.rot,kr:lh,kg:2,rd:1.25});for(const s of S2)for(let i=0;i<3;i++){an(SHD,1);blatt([s*7.6,7.4-i*3.6,.6],[s*.9,.75-i*.12,.1],7.6-i*1.2,1.6,GOLD,'#fff0b8',{quer:[0,0,1]})}
  schwert(1.4,1.26,{li:lh,rb:1.1,ka:li,ka2:lh,kb:1});an(WPN,1);for(const s of S2)blatt([s*2,3.4,0],[s*.9,.85,0],8.6,1.7,GOLD,'#fff0b8',{quer:[.01,.01,1]});an(WPN,2);for(const z of S2)kug(0,2.8,z*1.8,1.3,1.3,.7,lh,{n:7,m:4});yield}

 // ---------------------------------------------------------- 3B ORDENSTITAN: zwei Burgtuerme mit Feuer auf den Schultern, sein Schild als Burgmauer mit Lichtkreuz, Mauerkrone, schwere Klinge. Er selbst steht darin
 function* f3b(C,q){B.SP=q?.78:.72;const li=ton('#4fb0ff',1.35),lh=ton('#cdeaff',1.4),fe=ton('#ff8a24',1.3),fh=ton('#ffdc78',1.4),f=farben(C),s1='#aeb9cb',s2='#76849c',s3='#c4cedd';yield*grund(C,q);
  an(HD,1);dreh([[8.8,7,6.6,-.1],[10.8,6.9,6.5,-.3]],{c:GOLD,n:14,auf:1});for(let i=0;i<8;i++)rund(-.2,10.6,0,i/8*TAU+.39,6.7,()=>kasten(0,1.3,0,.7,1.5,1.35,GOLD));an(HD,2);kug(7,9.8,0,.6,.8,1,li,{n:6,m:4});yield;
  // Tuerme aussen an den Schultern, Kopf und Pelz bleiben frei
  for(const s of S2){an(CH,.7);dreh([[1,1.2,1.2,-.6,s*12.4],[3.6,4,4,-.6,s*14],[6.2,5.2,5.2,-.6,s*15]],{c:s2,n:10});an(CH,1);dreh([[5.8,5.4,5.4,-.6,s*15],[6.8,5.4,5.4,-.6,s*15]],{c:GOLD,n:10,auf:1});turm(-.6,6.2,s*15,4.3,9.6,{st:s1,st2:s3,fe,n:6,a:.3,w:[[0,.45],[s*1.5708,.45],[3.1416,.45]]});feuer(ZUS+(s>0?0:1),7.4,2.9,fe,fh)}yield;
  for(const[a,u,h]of ARM){an(u,.8);dreh([[1,4.4],[3.4,5],[7,4.8]],{c:s1,n:9,auf:1});an(u,1);dreh([[6.2,5.1],[7.8,5.1]],{c:GOLD,n:9,auf:1});an(u,2);dreh([[3,5.05],[3.8,5.1]],{c:li,n:9,auf:1});an(h,.8);kug(0,.2,0,4.2,3.9,4.2,f.tief,{n:9,m:5,e:.8})}for(const[,s,u]of BEIN){an(s,.8);dreh([[1.4,4.1],[7,4.5]],{c:s1,n:9,e:.85,auf:1});an(s,1);dreh([[6.2,4.7],[7.4,4.8]],{c:GOLD,n:9,auf:1});an(s,2);kug(3.9,0,0,.7,1.1,1.1,li,{n:6,m:4})}yield;
  orte([0,-1.4,1],null,()=>{const P=schildNetz(mauer(11.6),8.6,-15.6,q,{ro:f.rot,bo:0,d:.028,rd:1.4,kb:.15,kh:.14,kr:lh,kg:2});an(SHD,.8);for(let i=0;i<5;i++){const u=(i-2)*.48,p=P(0,u,-.4);kasten(p[0],p[1]+1.9,p[2],1.8,2.5,1.7,i%2?s2:s3)}for(const s of S2)for(let i=0;i<5;i++){const p=P(.09+i*.19,s*1.03,-.3);kasten(p[0],p[1],p[2],1.9,1.9,1.9,i%2?s1:s2)}for(const s of S2)kasten(s*5,-16.4,1,2.4,1.4,1.8,s1);
   for(const x of S2)for(const y of[-9,1])for(const[a,b]of y<0?[[5.6,-4],[5.6,-10]]:[[6,6.6]]){an(SHD,1);kug(x*a,b,1.6,.8,.8,.6,GOLD,{n:5,m:3})}an(SHD,1);kug(0,2.4,3.2,3.4,3.4,1.8,GOLD,{n:10,m:4});an(SHD,2);kug(0,2.4,4.6,1.9,1.9,1,li,{n:8,m:4})});
  schwert(1.16,1.7,{li:lh,rb:1,pa:1,kl:'#8896ae',kl2:'#e6eefa'});an(WPN,1);kasten(0,3.2,0,8.4,1.4,2.2,GOLD);for(const s of S2)kasten(s*8.2,4.2,0,1.5,2.4,2.4,GOLD);kasten(0,8.4,0,6.3,1.3,2.1,s2);an(WPN,2);for(const z of S2)for(const y of[14,21,28])for(const s of S2)rohr([[0,y,z*1.35],[s*3.2,y+3.2,z*1]],[.5,.12],li,4);yield}

 const BAU={'1.0':f1a,'1.1':f1b,'2.0':f2a,'2.1':f2b,'3.0':f3a,'3.1':f3b};
 const MASS={'1.0':{kl:40},'1.1':{},'2.0':{kl:39,tuch:{x:-4.4,y:10.4,b:7.4,w:1.05,l:6.6,d:5.4}},'2.1':{kl:39},'3.0':{kl:47,wirf:46,tuch:{x:-4.4,y:10.4,b:6.8,w:1,l:6.6,d:5.4}},'3.1':{kl:39,sh:[9.8,8.4]}};

 // ---------------------------------------------------------- EIGENE KNOCHEN: Schwertschwingen und Turmfeuer
 // Winkel der vier Schwerter je Seite: offen und angelegt (haengen neben dem Umhang)
 const AUF=[1.02,.5,0,-.5],ZU=[-.75,-.95,-1.12,-1.3];
 function zusatz(x,s,w,alt){alt();if(s!==3)return;const S=x.S,dt=x.dt||0,art=x.art,at=x.p.at,m=x.p.mv,tr=m?m.s:5,M=x.Mc,an_=v=>add(x.cb,ap(M,v));
  if(!w){const u=zieh(S,'evW',art==='sturm'||art==='dash'?.12:art==='ko'?.05:art==='ult'?1.12:art==='light'?(at<tr?.55:1):art==='lauf'?.62:.86,dt,.12,.76);if(art==='light'&&at>=tr-1&&S.evLo!==S.t0){S.evLo=S.t0;S.evL3=0}S.evL3=Math.min(1,(S.evL3??1)+dt*(art==='light'?.014:.05));
   for(let i=0;i<8;i++){const sg=i<4?1:-1,j=i%4,a=ZU[j]+(AUF[j]-ZU[j])*u+sin(x.tk*.06-j*.7)*.05,Y=nrm([-.3-.25*(1-u),sin(a),sg*cos(a)]),Z=quer([-1,.12,0],Y),X=crs(Y,Z),o=[-6.4,8.4-j*1.7,sg*(3.6-j*.3)],f=(i===1||i===2||i===5)?Math.max(.02,S.evL3):1;x.setz(ZUS+i,mm(M,[mul(X,f),mul(Y,f),mul(Z,f)]),an_(add(o,mul(Y,3.4))))}}
  else{const hz=art==='ult'?1.5:art==='light'||art==='sturm'?1.2:1;for(let i=0;i<2;i++){const a=x.tk*.3+i*2.1,h=hz*(1+.16*sin(a)+.1*sin(a*2.3)),b=1+.08*sin(a*1.7+1),q=.16*sin(a*.8),R=mm(rot(0,(x.vf||0)*.12+q*.6,q),EINS);x.setz(ZUS+i,[mul(R[0],b),mul(R[1],h),mul(R[2],b)],an_([-.6,15.4,(i?-1:1)*15]))}}}

 // ================================================================ BEWEGUNG
 const{P,plus,bahn,stufe,huegel,wipp,leben,fuesse,tritt,feder:nach}=BWG,O=W.OFS,mi=W.mi,POS={};
 // Posen je Form nur einmal bauen. f(I) gibt eine Liste, jede Angabe ersetzt Teile der Grundhaltung
 const po=(X,id,f)=>POS[id]||(POS[id]=f().map(q=>P(X.I,q)));
 const spiel=(X,I,L,g)=>{const{k,s,e}=X,[A,D,T,F,N]=L;X.eig=1;return bahn([[0,I,'h'],[s-1.7,A],[s-.6,D],[s+.1,T],[s+2.4,F],[s+7,N,'h'],[e+2,mi(N,I,.94),'h']],k,g||[1.2,.6,.3,0,-.45,.8])};
 // Zwei Grundhiebe: von rechts nach links und zurueck. Werte fuer Ausholen, Durchzug, Treffer, Nachschwung, Ruhe
 const HR=()=>[{H:[-3.4,-3.2,1.6],y:[-1,.02,.08],c:[-.9,-.04,.12],n:[.3,.04,-.07],R:[-7,4.4,11.4],L:[10.8,1.6,-1.6],W:[-.86,.45,.32],E:[.4,.85,0],N:[.98,.1,-.05],A:[-7.4,0,6,0],B:[3.4,0,-5,0],s:[.92,0,0]},
   {H:[2.4,-3.6,.5],y:[-.1,.2,0],c:[-.25,.12,.02],n:[0,-.02,0],R:[6.6,1.6,13.6],L:[5,-2,-8.6],W:[.4,.14,.93],E:[.25,0,-1],N:[.6,.1,-.8],A:[-8.4,0,5.6,.3],B:[9.4,1.4,-5,-.15],s:[1.03,0,0]},
   {H:[6.6,-4.8,-.2],y:[.46,.3,-.05],c:[.48,.24,-.08],n:[-.16,-.1,0],R:[14,-1.4,1.4],L:[-1,-3.2,-11],W:[.98,-.07,-.2],E:[0,0,-1],N:[.2,.1,-1],A:[-10.6,0,5.4,.7],B:[12.6,0,-5,0],s:[1.04,0,0]},
   {H:[7,-5.4,-1],y:[.8,.32,-.1],c:[1.04,.22,-.16],n:[-.3,-.04,.08],R:[4.4,-3.8,-10.4],L:[-3.4,-4.4,-11.4],W:[-.5,-.12,-.88],E:[-1,0,.3],N:[.1,.1,-1],A:[-9.6,0,5.4,.8],B:[13,0,-5,0],s:[.95,0,0]},
   {H:[5,-3.8,-.8],y:[.54,.22,-.06],c:[.76,.14,-.1],n:[-.15,0,.06],R:[4,-2,-9.6],L:[0,-3.6,-11],W:[-.52,.26,-.8],E:[-1,0,.3],N:[.3,.1,-1],A:[-8,0,5.5,.6],B:[11,0,-5,0],s:[1,0,0]}],
  HL=()=>[{H:[-2.6,-3.2,-1.5],y:[.7,.06,-.08],c:[1,.02,-.12],n:[-.2,.02,.08],R:[1.4,3.4,-9.8],L:[2,-4,-11.4],W:[-.72,.42,-.56],E:[.4,.85,0],N:[.3,.1,-1],A:[3.6,0,6,0],B:[-6,0,-5,0],s:[.92,0,0]},
   {H:[2.6,-3.6,0],y:[.25,.2,0],c:[.35,.14,0],n:[0,-.02,0],R:[10.4,2,-4.6],L:[2.4,-3,-10.4],W:[.42,.16,-.9],E:[0,0,1],N:[.4,.1,-.95],A:[9.6,1.4,5.6,-.15],B:[-8,0,-5,.3],s:[1.03,0,0]},
   {H:[6.4,-4.8,.8],y:[-.26,.3,.05],c:[-.28,.24,.08],n:[.1,-.1,0],R:[14,-.6,6],L:[3,-2,-9],W:[.95,-.05,.3],E:[0,0,1],N:[.7,.1,-.7],A:[12.6,0,5.5,0],B:[-10,0,-5,.7],s:[1.04,0,0]},
   {H:[6.8,-5.4,1.7],y:[-.68,.3,.1],c:[-.9,.18,.15],n:[.3,-.02,-.07],R:[-.4,-2.4,15],L:[9.4,.6,-3.6],W:[-.5,-.08,.86],E:[-1,0,-.2],N:[.96,.1,-.2],A:[13,0,5.5,0],B:[-9.4,0,-5,.8],s:[.95,0,0]},
   {H:[4.6,-3.8,1.3],y:[-.55,.2,.06],c:[-.64,.12,.1],n:[.15,0,-.05],R:[-1.4,-3.2,14],L:[9.2,-.2,-4.2],W:[-.42,.32,.85],E:[-1,0,-.2],N:[.95,.1,-.2],A:[11,0,5.6,0],B:[-8,0,-5,.6],s:[1,0,0]}];
 // Spalter: ueber den Kopf und in den Boden. h = Sprunghoehe, t = wie tief
 const HO=(h,t)=>()=>[{H:[-2.6,1,.4],y:[-.35,-.26,.04],c:[-.4,-.34,.06],n:[.1,.18,0],R:[-2,15,6.4],L:[10,3.4,-3.6],W:[-.84,.52,.1],E:[.55,.85,0],N:[.9,.25,-.3],A:[-6.4,h*.4,6,.2],B:[3.4,h*.3,-5,0],s:[1.1,0,h*.5]},
   {H:[2.4,-.4,.2],y:[0,.14,0],c:[.05,.1,0],n:[0,.06,0],R:[9,12,4.4],L:[5,0,-8.6],W:[.5,.88,.02],E:[.88,-.5,0],N:[.6,.1,-.8],A:[-8,h*.5,5.6,.6],B:[9,h*.5,-5,-.2],s:[1.07,0,h]},
   {H:[5.6,-5-t,0],y:[.18,.46,-.02],c:[.26,.36,-.04],n:[-.05,-.14,0],R:[13,-4.4,1.4],L:[-1,-1.6,-11.4],W:[.88,-.46,-.05],E:[-.46,-.88,0],N:[.2,.25,-1],A:[-9,0,5.5,.7],B:[11.4,0,-5,0],s:[.9,0,0]},
   {H:[5.8,-6.2-t,0],y:[.24,.54,-.03],c:[.34,.42,-.06],n:[-.08,-.24,0],R:[10.6,-7.6,-.4],L:[-3,0,-11.8],W:[.74,-.64,-.18],E:[-.64,-.74,0],N:[.1,.3,-1],A:[-8.6,0,5.5,.85],B:[11.8,0,-5,0],s:[.85,0,0]},
   {H:[4.6,-4.6-t*.6,0],y:[.2,.38,-.02],c:[.28,.28,-.04],n:[-.06,-.14,0],R:[9.4,-6.6,.8],L:[0,-1.6,-11],W:[.8,-.54,-.12],E:[-.6,-.76,0],N:[.3,.2,-1],A:[-7.8,0,5.6,.6],B:[10.6,0,-5,0],s:[.96,0,0]}];
 const alle=(f,m)=>()=>f().map((q,i)=>Object.assign(q,m(q,i)));
 // Stolze Grundhaltung fuer 2A und 3A
 const IH=()=>[{H:[.2,.3,0],y:[-.3,-.04,0],c:[-.12,-.06,0],n:[.04,.04,0],R:[5,-4.4,12],W:[.06,.95,.36],E:[.3,-.1,1],L:[4.6,-5,-10.6],N:[.72,.04,-.7],A:[-2.6,0,5,0],B:[3,0,-4.8,0]}];
 const eins=(X,id,f)=>po(X,id,f)[0];
 const I3=alle(IH,()=>({R:[4.6,-5,13.4],L:[6,-6.4,-13],N:[.62,.02,-.8],A:[-3,0,6.4,0],B:[3.6,0,-5.8,0]}));
 const bew={
  '1.0':{light(X){const r=X.nr%2,Z=spiel(X,X.I,po(X,'1a'+r,r?HR:HL)),{k,s,e}=X;tritt(Z,r?'B':'A',k,1.2,s,3.4);tritt(Z,r?'B':'A',k,e-11,e,1.8);return fuesse(X,Z,7.4,4,4.6)}},
  // Bollwerk: kurzer Hieb, dann stoesst der Schild nach
  '1.1':{light(X){const r=X.nr%2,L=po(X,'1b'+r,r?HR:HL),[S1,S2_]=po(X,'1bs',()=>[{H:[7,-4.4,0],y:[-.7,.24,0],c:[-.55,.16,0],n:[.6,-.1,0],R:[-6,-3,12],L:[16,1,0],W:[-.6,.5,.6],E:[.6,.6,0],N:[1,.06,0],A:[-8.6,0,6,.7],B:[11,0,-5,0],s:[1.04,0,0]},{H:[4.6,-3.4,0],y:[-.6,.14,0],c:[-.4,.1,0],n:[.5,-.04,0],R:[-3,-4,12],L:[13.4,0,-1.4],W:[-.3,.75,.5],E:[.7,.4,0],N:[1,.04,-.05],A:[-7,0,6,.4],B:[9,0,-5,0],s:[1,0,0]}]),{k,s,e,I}=X;X.eig=1;
    const Z=bahn([[0,I,'h'],[s-1.6,L[0]],[s-.6,L[1]],[s+.1,L[2]],[s+2.2,mi(L[2],L[3],.45)],[s+5.4,S1],[s+8.4,S2_,'h'],[e+2,mi(S2_,I,.94),'h']],k,[1,.6,.3,.1,-.3,.7]);tritt(Z,'B',k,1.4,s,2.4);return fuesse(X,Z,6,3.6,5)}},
  '2.0':{steh(X){X.eig=1;return leben(X,eins(X,'2ai',IH),{g:.8,b:1.2,a:.8,w:.5})},
   light(X){const r=X.nr%2,I=eins(X,'2ai',IH),L=r?po(X,'2a1',HO(3,-1)):po(X,'2a0',alle(HL,(q,i)=>[{R:[1,12.6,-7],W:[-.75,.6,-.3],s:[1.08,0,1]},{R:[9.6,10,-3],W:[.5,.75,-.45],E:[-.5,.4,.8],s:[1.06,0,2]},{R:[13.6,-1.6,6],W:[.9,-.3,.32],E:[-.3,-.4,.9]},{R:[4,-6.4,14],W:[.1,-.42,.9]},{R:[3,-5.6,13.4],W:[.1,-.1,.98]}][i])),Z=spiel(X,I,L),{k,s,e}=X;tritt(Z,r?'B':'A',k,1.2,s,2.6);tritt(Z,r?'B':'A',k,e-11,e,1.6);return fuesse(X,Z,7,4,4.6)}},
  '2.1':{light(X){const r=X.nr%2,I=X.I,L=r?po(X,'2b1',HO(7,1.4)):po(X,'2b0',alle(HR,q=>({H:[q.H[0]*1.15,q.H[1]-2,q.H[2]],R:[q.R[0],q.R[1]-1.4,q.R[2]],s:[q.s[0]*.96,0,0]}))),Z=spiel(X,I,L),{k,s,e}=X;if(!r)tritt(Z,'B',k,1.2,s,2.6);tritt(Z,'B',k,e-11,e,1.8);return fuesse(X,Z,7.6,4.4,5.4)}},
  // Himmelsrichter: steht stolz, das Schwert dirigiert die Schwingen
  '3.0':{steh(X){X.eig=1;return leben(X,eins(X,'2ai',IH),{g:.8,b:1.3,a:.9,w:.5,t:.05})},
   light(X){const r=X.nr%2,I=eins(X,'2ai',IH),L=r?po(X,'3a1',()=>[{H:[-1.6,.6,.6],y:[-.7,-.14,.05],c:[-.6,-.22,.08],n:[.2,.1,0],R:[-1,14.6,10],L:[9,3,-10],W:[-.4,.9,.2],E:[0,0,1],N:[1,.1,-.2],s:[1.05,0,1.4]},{H:[1,.2,0],y:[-.2,.02,0],c:[-.2,0,0],R:[8,12.4,9],L:[6,2,-13],W:[.45,.86,.2],E:[0,0,1],N:[.9,.1,-.4],s:[1.06,0,1.6]},{H:[3.4,-1,0],y:[.24,.22,-.03],c:[.3,.2,-.05],n:[-.1,-.06,0],R:[14.4,1.4,3.6],L:[1,3.4,-14.6],W:[.98,.02,-.05],E:[0,.2,1],N:[.7,.1,-.7],s:[1.02,0,0]},{H:[3.8,-1.4,0],y:[.34,.26,-.04],c:[.4,.22,-.06],n:[-.14,-.08,0],R:[14.2,-1.6,1.6],L:[0,4.4,-14.6],W:[.93,-.34,-.1],E:[0,.2,1],N:[.7,.1,-.7],s:[.98,0,-.6]},{H:[2,-.6,0],y:[.14,.12,0],c:[.2,.1,0],R:[13.4,-1,5],L:[2,3,-14.4],W:[.94,.3,0],E:[0,.1,1],N:[.8,.1,-.6]}]):
     po(X,'3a0',()=>[{H:[-1,0,-1],y:[.6,-.06,-.05],c:[.7,-.1,-.08],n:[-.2,.06,.04],R:[4,6,-9],L:[4,-2,-13],W:[-.5,.75,-.45],E:[.6,.5,0],N:[.7,.1,-.7],s:[1.03,0,1]},{H:[1.4,-.2,0],y:[.2,.06,0],c:[.24,.02,0],R:[11,5,-3],L:[4,1,-13],W:[.55,.4,-.74],E:[.2,.1,1],N:[.8,.1,-.6],s:[1.04,0,1.2]},{H:[3.2,-.8,.6],y:[-.2,.18,.04],c:[-.24,.14,.06],n:[.1,-.04,0],R:[14.4,1.6,7],L:[6,4,-12],W:[.96,.1,.28],E:[0,.1,1],N:[.95,.1,-.3],s:[1.02,0,0]},{H:[3.2,-1,1.4],y:[-.6,.16,.08],c:[-.7,.1,.12],n:[.3,0,-.05],R:[4,2.4,15.6],L:[9,5,-9],W:[.16,.3,.94],E:[-.9,0,.2],N:[1,.1,-.1],s:[.99,0,-.4]},{H:[1.6,-.6,.8],y:[-.4,.08,.05],c:[-.4,.04,.06],R:[5,1,15],L:[8,3.4,-11],W:[.1,.6,.78],E:[-.8,0,.3],N:[1,.05,-.2]}]);
    const Z=spiel(X,I,L,[.9,.5,.3,.1,-.4,.2]),{k,s,e}=X;tritt(Z,r?'A':'B',k,1.2,s,2.4);tritt(Z,r?'A':'B',k,e-11,e,1.6);return fuesse(X,Z,7,4,4.8)},
   // Ultimate: steigt auf, breitet alles aus, senkt das Schwert
   ult(X){X.eig=1;const I=eins(X,'2ai',IH),{k,s,e}=X,[a,b,c,d]=po(X,'3au',()=>[{H:[0,-3,0],y:[-.2,.3,0],c:[-.1,.26,0],n:[0,-.3,0],R:[8,-6,8],L:[8,-6,-9],W:[.3,.9,.2],E:[0,0,1],N:[.9,-.1,-.3],s:[.9,0,-2]},{H:[-.6,1.6,0],y:[0,-.22,0],c:[0,-.28,0],n:[0,.24,0],R:[2,13.4,13],L:[2,10.6,-15],W:[0,1,.16],E:[0,0,1],N:[.9,.3,-.3],s:[1.1,0,15]},{H:[2,-.6,0],y:[.1,.2,0],c:[.14,.22,0],n:[0,-.26,0],R:[14.4,2.4,3],L:[-2,6,-16],W:[.8,-.6,0],E:[0,0,1],N:[.6,.2,-.8],s:[1,0,11]},{H:[1.4,-.4,0],y:[.06,.12,0],c:[.1,.14,0],n:[0,-.2,0],R:[14,3,4],L:[0,6.6,-16],W:[.86,-.5,0],E:[0,0,1],N:[.7,.2,-.7],s:[1.02,0,10]}]);
    return bahn([[0,I,'h'],[3,a],[s-2.5,b,'h'],[s-.5,b],[s+2.4,c],[s+6,d],[e-5,d,'h'],[e+3,mi(d,I,.8),'h']],k,[.8,.5,.3,.2,-.3,0])}},
  // Ordenstitan: schwer, jeder Hieb geht in den Boden
  '3.1':{steh(X){X.eig=1;return leben(X,eins(X,'3bi',I3),{g:1,b:1.7,a:1.1,w:.4,t:.042})},
   light(X){const r=X.nr%2,I=eins(X,'3bi',I3),br=q=>({A:[q.A[0],q.A[1],6.6,q.A[3]],B:[q.B[0],q.B[1],-6,q.B[3]]}),L=r?po(X,'3b1',alle(HO(4,1.6),(q,i)=>Object.assign(br(q),[{R:[-1,17,8],L:[10,3,-13]},{R:[10.6,14,6],L:[6,0,-15]},{R:[15.6,-4.4,3],L:[1,-3,-17]},{R:[14.6,-7,2],L:[-1,-3,-17]},{R:[13,-6,4],L:[2,-4,-17]}][i]))):
     po(X,'3b0',alle(HR,(q,i)=>Object.assign(br(q),[{R:[-6,9,16],W:[-.6,.7,.35],L:[12,0,-9]},{R:[9,7,14],W:[.5,.5,.7],L:[7,-3,-15]},{R:[15.4,-3.4,4],W:[.88,-.45,-.12],L:[1,-4,-17]},{R:[12.4,-6.4,-3],W:[.62,-.62,-.5],E:[-.5,-.75,.3],L:[-1,-4,-17]},{R:[12,-5,-1],W:[.7,-.5,-.45],E:[-.5,-.75,.3],L:[2,-5,-17]}][i]))),{k,s,e}=X,Z=spiel(X,I,L,[1.4,.8,.4,0,-.3,.8]);X.S.bwB=7*stufe(k,s-.6,s+.6)*(1-stufe(k,e-10,e-4));Z[O.H+1]-=1.4*wipp(k-s,.8,.22);tritt(Z,'B',k,1,s,4);tritt(Z,'B',k,e-11,e,1.6);return fuesse(X,Z,7,4,8.4)},
   // Ultimate: reisst die Saeule hoch und rammt sie auf einem Knie in die Erde
   ult(X){X.eig=1;const I=eins(X,'3bi',I3),{k,s,e}=X,[a,b,c,d]=po(X,'3bu',()=>[{H:[-1,-5,0],y:[-.3,.4,0],c:[-.3,.3,0],n:[.1,-.3,0],R:[4,-6,16],L:[8,-6,-16],W:[-.3,.9,.3],E:[0,0,1],N:[.8,0,-.6],A:[-5,0,9,0],B:[5,0,-8.6,0],s:[.88,0,0]},{H:[-.6,2.4,0],y:[0,-.3,0],c:[0,-.32,0],n:[0,.16,0],R:[8.4,18,5],L:[7,17,-8],W:[.04,-1,0],E:[0,0,1],N:[.6,.8,-.3],A:[-5,2,8.6,.3],B:[6.4,3,-8.4,-.1],s:[1.12,0,6]},{H:[1.4,-7.4,0],y:[-.05,.34,0],c:[-.05,.22,0],n:[0,.02,0],R:[14,4,4.6],L:[4,-4,-17],W:[.12,-1,.03],E:[0,0,1],N:[.4,.2,-.9],A:[-9.6,.6,8.6,1.05],B:[8.6,0,-8.4,0],s:[.84,0,0]},{H:[1,-6.6,0],y:[-.05,.26,0],c:[-.05,.14,0],n:[0,-.02,0],R:[14,5,4.6],L:[4,-3.4,-17],W:[.12,-1,.03],E:[0,0,1],N:[.4,.2,-.9],A:[-9.6,.6,8.6,1.05],B:[8.6,0,-8.4,0],s:[.96,0,0]}]);
    const Z=bahn([[0,I,'h'],[4,a],[s-3.5,b],[s+.3,c],[s+4,d],[e-6,d,'h'],[e+2,mi(d,I,.9),'h']],k,[.6,.4,.3,.3,.4,.2]);X.S.bwB=28*stufe(k,s-2.6,s+.3)*(1-stufe(k,e-7,e-1));tritt(Z,'A',k,e-7,e,1.6);return Z}}};
 // Gilt fuer jede Pose der Form, auch fuer die des Helden
 function haltung(X){const Z=X.Z,st=X.st,wg=X.wg,d=(k,i,v)=>{Z[O[k]+i]+=v};
  if(X.art==='ko')return Z;
  if(st===1&&wg===0&&X.art!=='ult'){d('H',0,.8);d('y',1,.1);d('c',1,.04);d('n',1,-.12)}
  if(wg===1&&st!==2){d('A',2,st*.6);d('B',2,-st*.6);if(!X.eig){d('H',1,-.4);d('L',2,-1.6*st);d('L',1,st===3?-2.2:-2);d('L',0,-.8)}}
  if(X.eig)return Z;
  if(wg===0&&st>1){d('c',1,-.05);d('H',1,.4)}
  if(st===2&&wg===1&&X.art!=='ult'){d('H',1,-.7);d('y',1,.09);d('c',1,.06);d('n',1,-.12)}
  return Z}

 // ================================================================ EFFEKTE AN DER FIGUR
 const GO='#ffb52e',GH='#ffe9a8',WE='#ffffff',BL='#6fc4ff',BD='#1c4a8a',TI='#4fa8ff',RO='#ff2840',RD='#5a0614',einm=(S,id,ok)=>{if(!ok||S['ef'+id]===S.t0)return false;S['ef'+id]=S.t0;return true};
 // Punkt auf der Klinge: u 0 Griff bis 1 Spitze
 const auf=(s,u,i)=>s.griff[i]+(s.spitze[i]-s.griff[i])*u;
 function fx(p,s,S,art,o){const st=EVOS.stufe(p.evo),w=EVOS.weg(p.evo,st),K=st+'.'+w,F=FX3.W,{spane,ball,bogen,stern,brocken,decke,rn}=F,B2=typeof FX3B!=='undefined'?FX3B:null,g=o.y,k=p.at,m=p.mv,c=cos(o.a),d=sin(o.a),t=F.bt(),kl=s.griff&&s.spitze,tot=art==='ko',hieb=art==='light'&&m&&einm(S,'h',k>=m.s),x=S.nr%2?1:-1;
  const flocke=(...a)=>B2&&B2.flocke(...a),mal=(...a)=>B2&&B2.mal(...a);
  if(K==='1.0'){if(kl&&!tot&&t%(art==='light'||art==='sturm'?1:5)===0){const u=rn(.3,1);spane(auf(s,u,0),auf(s,u,1),auf(s,u,2),1,[GH,GO],.9,{h:1.1,s:.8})}
   if(hieb){bogen(0,o.x,g,o.z,{a:o.a,w:1.2,r0:14,r1:46,h:17,ki:-x*6,st:-3,d:-x,l:13,c:GH,c2:GO});spane(o.x+c*26,g+16,o.z+d*26,9,[WE,GH,GO],3.6,{a:o.a,w:.6,h:.35})}
   if(art==='sturm'&&t%2===0)spane(o.x+c*12,g+rn(6,24),o.z+d*12,2,[WE,GH,GO],3,{a:o.a+3.14,w:.5,h:.5})}
  else if(K==='1.1'){if(art==='light'&&m&&einm(S,'s',k>=m.s+4)){for(const[r,h]of[[30,8],[33,20]])bogen(0,o.x,g,o.z,{a:o.a,w:.95,r0:r-9,r1:r,h,ki:0,st:9,d:1,l:15,c:BL,c2:WE});stern(o.x+c*22,g+18,o.z+d*22,20,BL,9);spane(o.x+c*22,g+18,o.z+d*22,9,[WE,BL,'#b8e2ff'],3.2,{a:o.a,w:.9,h:.4})}
   if(p.shield>0&&!tot&&t%7===0){const a=rn(-1,1)+o.a;spane(o.x+cos(a)*14,g+rn(6,26),o.z+sin(a)*14,1,[BL,WE],.5,{h:1.6,s:.8})}
   if(art==='sturm'&&t%3===0)spane(o.x+c*15,g+rn(4,28),o.z+d*15,2,[WE,BL],2.4,{a:o.a+3.14,w:.6,h:.4})}
  else if(K==='2.0'){if(!tot&&t%(art==='sturm'?4:34)===0)flocke('feder',o.x-c*8+rn(-9,9),g+rn(24,38),o.z-d*8+rn(-9,9),{vx:-c*.2,vz:-d*.2,vy:.1,g:.02,leicht:1,l:64,s:rn(3.6,5),c:rn(0,1)<.6?WE:GH,boden:1});
   if(hieb){for(const q of[1,-1])bogen(0,o.x,g,o.z,{a:o.a,w:1.15,r0:12,r1:q>0?48:44,h:18,ki:q*9,st:3,d:q*x,l:q>0?14:11,c:q>0?GH:WE,c2:GO});stern(o.x+c*28,g+18,o.z+d*28,16,GH,8);spane(o.x+c*26,g+18,o.z+d*26,8,[WE,GH],3.4,{a:o.a,w:.6,h:.5})}
   if(art==='sturm'){if(t%3===0)ball(o.x-c*10,g+rn(4,26),o.z-d*10,rn(2.4,4),rn(0,1)<.5?GH:WE,{l:22,vy:.3,vx:-c*.4,vz:-d*.4});mal(6,o.x,g+1.2,o.z,24,.55,.8,GO,WE)}
   if(art==='ult'&&k<14&&t%2===0){const a=rn(0,TAU),r=rn(12,26);flocke('feder',o.x+cos(a)*r,g+rn(0,8),o.z+sin(a)*r,{vy:rn(.8,1.4),g:0,d:1,l:30,s:4,c:GH})}}
  else if(K==='2.1'){const n=art==='light'||art==='sturm'||art==='ult'?2:7;if(!tot&&t%n===0){const a=rn(0,TAU),r=rn(3,10);ball(o.x+cos(a)*r,g+rn(8,34),o.z+sin(a)*r,rn(1,2),rn(0,1)<.6?RO:'#ff8a4a',{vy:rn(.5,1),vx:-c*.1,l:rn(18,30)});if(kl&&n===2){const u=rn(.3,1);spane(auf(s,u,0),auf(s,u,1),auf(s,u,2),1,[RO,'#ff8a5a'],1.2,{h:1})}}
   if(hieb){for(const h of[11,19])bogen(0,o.x,g,o.z,{a:o.a,w:1.25,r0:12,r1:h>15?46:40,h,ki:-x*7,st:h>15?-3:4,d:-x,l:14,c:RO,c2:RD});spane(o.x+c*26,g+14,o.z+d*26,10,['#ffd0c0',RO,RD],3.8,{a:o.a,w:.7,h:.4});if(x>0){decke(0,o.x+c*30,g+1,o.z+d*30,{r:17,l:30,c:RO,c2:'#140408'});brocken(o.x+c*30,g+3,o.z+d*30,4,F.STEIN(),1.2)}}
   if(art==='sturm'&&t%3===0)bogen(1,o.x-c*6,g+1.4,o.z-d*6,{w:3.1416,r0:6,r1:20,l:10,c:RO,c2:RD})}
  else if(K==='3.0'){if(!tot){const ul=art==='ult';if(!ul||k<m.s)mal(0,o.x,g+1.2,o.z,ul?20+k*.9:19,1,ul?.8:.36,GO,WE,t*.012);
    if(t%(ul||art==='sturm'?2:6)===0){const a=rn(0,TAU),r=rn(4,17);ball(o.x+cos(a)*r,g+rn(0,12),o.z+sin(a)*r,rn(.8,1.7),rn(0,1)<.5?GH:WE,{vy:rn(.5,1.1),l:rn(20,34)})}
    if(t%(art==='sturm'?5:36)===0)flocke('feder',o.x-c*12+rn(-16,16),g+rn(20,40),o.z-d*10+rn(-16,16),{vy:.1,g:.015,leicht:1,l:76,s:rn(4,6),c:rn(0,1)<.6?WE:GH,boden:1});
    if(kl&&t%(art==='light'||ul?1:6)===0){const u=rn(.3,1);spane(auf(s,u,0),auf(s,u,1),auf(s,u,2),1,[WE,GH],.7,{h:1.2})}}
   if(hieb){for(const[r,h,l,q]of[[56,22,15,GH],[48,17,12,WE]])bogen(0,o.x,g,o.z,{a:o.a,w:1.45,r0:14,r1:r,h,ki:-x*7,st:-4,d:-x,l,c:q,c2:GO});stern(o.x+c*34,g+20,o.z+d*34,20,GH,8);spane(o.x-c*10,g+34,o.z-d*10,8,[WE,GH,GO],3)}
   if(art==='sturm'){if(einm(S,'st',true)){bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:6,r1:42,l:16,c:GO,c2:WE})}if(t%2===0){bogen(0,o.x-c*4,g,o.z-d*4,{a:o.a,w:.5,r0:20,r1:42,h:22,ki:rn(-6,6),st:0,d:1,l:9,c:WE,c2:GO});ball(o.x-c*14,g+rn(10,34),o.z-d*14,rn(2.4,3.8),rn(0,1)<.5?GH:WE,{l:20,vy:.2})}}
   if(art==='ult'&&m){if(einm(S,'u0',k>=3)){bogen(2,o.x,g,o.z,{l:18,w:3.1416,r0:19,r1:12,h:0,st:110,c:GO});bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:6,r1:60,l:22,c:GO,c2:WE})}if(kl&&einm(S,'u1',k>=m.s-3)){stern(s.spitze[0],s.spitze[1],s.spitze[2],34,GH,11);spane(s.spitze[0],s.spitze[1],s.spitze[2],16,[WE,GH,GO],4)}if(einm(S,'u2',k>=m.s+2))for(let i=0;i<5;i++)flocke('feder',o.x+rn(-20,20),g+rn(34,56),o.z+rn(-20,20),{vx:rn(-1.4,1.4),vz:rn(-1.4,1.4),vy:.8,g:.02,leicht:1,l:90,s:rn(4,6.4),c:i%2?WE:GH,boden:1})}}
  else if(K==='3.1'){if(!tot){if(art==='ult'||art==='light')mal(2,o.x,g+1.1,o.z,art==='ult'?40:24,1,.7,TI,'#d8efff',1.1);
    if(t%(art==='light'||art==='ult'?3:12)===0){const a=rn(0,TAU),r=rn(8,20);ball(o.x+cos(a)*r,g+1,o.z+sin(a)*r,rn(1,2.2),rn(0,1)<.6?TI:'#cdeaff',{vy:rn(.6,1.3),l:rn(18,30)})}
    if(t%13===0){const sg=t%2?1:-1,q=17.4*sg;ball(o.x-d*q,g+rn(43,46),o.z+c*q,rn(.8,1.3),rn(0,1)<.5?'#ff9a2e':'#ffe08a',{vy:rn(.4,.7),l:18})}
    if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.efs){S.efs=h;const q=h%2?8:-8,X=o.x-d*q,Z=o.z+c*q;F.ERDE&&FX3.staub(X,g,Z,3,F.ERDE(),1)}}}
   if(hieb){const X=o.x+c*40,Z=o.z+d*40;bogen(0,o.x,g,o.z,{a:o.a,w:1.1,r0:16,r1:54,h:20,ki:-x*8,st:-6,d:-x,l:15,c:TI,c2:BD});decke(0,X,g+1,Z,{r:26,l:38,g:4,c:TI,c2:'#0c1a30'});for(const[r,l,q]of[[34,16,TI]])bogen(1,X,g+1.4,Z,{w:3.1416,r0:5,r1:r,l,c:q,c2:BD});stern(X,g+10,Z,24,TI,9);brocken(X,g+3,Z,6,F.STEIN(),2);spane(X,g+6,Z,14,[WE,'#cdeaff',TI],4.4);FX3.staub(X,g,Z,6,F.ERDE(),1.4)}
   if(art==='sturm'){if(t%4===0){brocken(o.x-c*6,g+3,o.z-d*6,2,F.STEIN(),1.6);decke(0,o.x,g+1,o.z,{r:22,l:36,g:3,c:TI,c2:'#0c1a30'})}if(t%2===0)spane(o.x+c*20,g+rn(6,34),o.z+d*20,2,[WE,'#cdeaff',TI],3.4,{a:o.a+3.14,w:.7,h:.5})}
   if(art==='ult'&&m){if(k<m.s&&t%2===0)for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(24,42);spane(o.x+cos(a)*r,g+2,o.z+sin(a)*r,1,[TI,WE],1.4,{a:a+3.14,w:.1,h:1.6})}
    if(einm(S,'u1',k>=m.s)){const X=o.x+c*18,Z=o.z+d*18;decke(0,X,g+1,Z,{r:46,l:64,g:6,c:TI,c2:'#0c1a30'});for(const[r,l,q]of[[66,22,TI],[44,15,WE]])bogen(1,X,g+1.4,Z,{w:3.1416,r0:6,r1:r,l,c:q,c2:TI});stern(X,g+12,Z,36,TI,11);brocken(X,g+3,Z,12,F.STEIN(),2.8);spane(X,g+8,Z,24,[WE,'#cdeaff',TI],5.6);FX3.staub(X,g,Z,14,F.ERDE(),2)}}}}

 // ================================================================ DAS GROSSE SCHWERT DER ULTIMATE: je Form ein eigenes, liegt wie eine Huelle um das Schwert aus effekte3d.js (Spitze y 0, Klinge bis 74, Knauf bis 112)
 const klingeG=(w,d,c,c2)=>{an(0,1);WB.klinge([[-3,-.2,.2,.2],[13,-w*.86,w*.86,d*.8],[44,-w*.94,w*.94,d*.92],[76,-w,w,d]],c,c2,{m:.4})},griffG=(c,k)=>{an(0,.3);dreh([[84,3.9],[105,3.9]],{c,n:8});an(0,1);for(let i=0;i<3;i++)dreh([[88+i*6,4.5],[89.6+i*6,4.5]],{c:G2,n:8});kug(0,107.4,0,8.8,9,8.8,k,{n:10,m:6})},parierG=(c,c2,rund_)=>{an(0,1);kasten(0,77.4,0,24.4,4.6,5.3,c);for(const s of S2)rund_?kug(s*22.2,79.6,0,7.6,10.6,8.2,c2,{n:10,m:6}):kasten(s*22.2,79.6,0,4.6,8.8,6,c2);kasten(0,79,0,6.6,8,6.6,c2)},runeG=(c,z,r)=>{an(0,2);for(const s of S2)rohr([[0,14,s*z*.8],[0,42,s*z],[0,70,s*(z+.6)]],[r*.3,r,r*.9],c,4)};
 const RIESE={
  '1.0'(){const li=ton('#ff8a1e',1.3),lh=ton('#ffd860',1.35);klingeG(10.6,4.6,'#c4cfe0','#f8fbff');runeG(lh,4.2,1.6);parierG(GOLD,'#f2c860',1);griffG(LED,GOLD);an(0,2);for(const s of S2)for(let i=0;i<5;i++){const y=66-i*13;rohr([[s*9,y,0],[s*(15-i*.6),y+5,s],[s*(13-i*.6),y+11,-s],[s*(16.4-i),y+18,0]],[3,2.6,1.7,.08],i%2?lh:li,5)}},
  '1.1'(){const li=ton('#8fd0ff',1.3);klingeG(11.4,5,'#aebbd0','#f4f8ff');runeG(li,4.6,1.5);parierG('#8794aa','#aeb9cb');griffG(LED,GOLD);an(0,.9);for(let i=0;i<7;i++)kasten((i-3)*7.2,84,0,2,2.4,5.6,i%2?'#76849c':'#c4cedd');for(const z of S2)orte([0,66,z*5.6],[[z,0,0],[0,1,0],[0,0,z]],()=>{an(0,.4);kasten(0,0,0,9,11,.9,'#b8121c',.94);an(0,.4);kasten(0,0,1,1.7,10,.4,WEI);kasten(0,2.4,1,8,1.7,.4,WEI);an(0,1);for(const s of S2)kasten(s*9.4,0,.2,.9,11.6,1.3,GOLD);for(const y of S2)kasten(0,y*11.2,.2,10.2,.9,1.3,GOLD)})},
  '2.0'(){const li=ton('#ffd860',1.3),lh=ton('#fff4cc',1.35);klingeG(12.4,5,'#d4dcea','#ffffff');runeG(lh,4.6,3);parierG(GOLD,'#f2c860',1);griffG('#f2ead8',GOLD);an(0,1);for(const s of S2)for(let i=0;i<4;i++)blatt([s*8,79,0],[s*(.98-i*.16),.12+i*.27,0],38-i*5,5,i%2?'#f6cf62':GOLD,'#fff0b8',{quer:[.01,.01,1]});kreis(0,95,0,21,1.6,GOLD,0,TAU,24,5);an(0,2);kreis(0,95,0,18.4,.9,li,0,TAU,22,4)},
  '2.1'(){const na='#2e2b38',n2='#474254',ro=ton('#ff2e3e',1.25);klingeG(11,4.8,'#4a4658','#a9a3ba');runeG(ro,4.4,1.8);parierG(na,n2);griffG('#1c1822',n2);for(const s of S2){for(let i=0;i<4;i++)dorn(0,[[s*9,68-i*14,0],[s*(15-i),71-i*14,0],[s*(20-i*1.4),79-i*14,0]],3,n2,ro);dorn(0,[[s*22,80,0],[s*31,83,0],[s*36,96,0]],4,n2,ro);dorn(0,[[s*8,86,0],[s*13,94,0],[s*12,106,0]],2.8,n2,ro)}},
  '3.0'(){const li=ton('#ffcf4a',1.3),lh=ton('#fff6d4',1.4);an(0,2);WB.klinge([[-7,-.2,.2,.2],[12,-12.4,12.4,2],[76,-15.4,15.4,2.4]],li,lh,{m:.5});klingeG(12.6,5.2,'#dfe6f2','#ffffff');runeG(lh,4.8,2.6);parierG(GOLD,'#f2c860',1);griffG('#f2ead8',GOLD);for(const s of S2)for(let i=0;i<4;i++){const a=.15+i*.36,Y=nrm([s*cos(a),sin(a),0]);orte([s*(12-i*2),80+i*2,0],[crs(Y,[0,0,1]),Y,[0,0,1]],()=>{const L=44-i*4,w=3.2;an(0,1);kasten(0,3,0,w*1.7,1.2,1.7,GOLD);an(0,2);WB.klinge([[4,-w-.9,w+.9,.7],[L*.7,-w*.86-.9,w*.86+.9,.6],[L+2,-.05,.05,.05]],li,lh,{m:.5});an(0,1);WB.klinge([[4,-w,w,1.4],[L*.7,-w*.84,w*.84,1.1],[L,-.05,.05,.05]],'#c4cfe0','#ffffff',{m:.4})})}B.krone(0,0,110,0,8.6,9,GOLD,null,8)},
  '3.1'(){const li=ton('#4fb0ff',1.35),lh=ton('#cdeaff',1.4),fe=ton('#ff8a24',1.3),fh=ton('#ffdc78',1.4);klingeG(14.4,6,'#8896ae','#e6eefa');runeG(lh,5.6,2.2);an(0,2);for(const z of S2)for(let i=0;i<4;i++)for(const s of S2)rohr([[0,18+i*13,z*(4.9+i*.3)],[s*8.4,25+i*13,z*3.4]],[1.3,.4],li,4);an(0,.8);kasten(0,78,0,27,6,8,'#76849c');for(const s of S2){kasten(s*24,82,0,8,13,8.6,'#aeb9cb');for(const x of S2)for(const z of S2)kasten(s*24+x*5.6,98,z*6,2.2,3,2.2,'#c4cedd');orte([s*24,95,0],null,()=>feuer(0,20,6,fe,fh))}an(0,1);kasten(0,84.6,0,16,1.6,8.4,GOLD);griffG(LED,GOLD);an(0,2);for(const z of S2)kug(0,78,z*8.4,5,5,2,li,{n:9,m:5})}};
 const M_RI=EVO3.modell(0,(s,w)=>RIESE[s+'.'+w](),6,{rand:1.3,je:true});
 // Ohne eigenen Eintrag naehme evo3d.js allen Morvaks die Warnflaeche am Boden weg (WEG), darum erst ein leerer
 if(typeof FX3!=='undefined'&&FX3&&FX3.PROJ&&!FX3.PROJ.u_schwert)FX3.PROJ.u_schwert=()=>{};

 // ================================================================ GESCHOSSE: Himmelsschwerter. Netz EK.B3.schwert, 34 lang, Spitze am Nullpunkt
 const YS=1.25;
 const proj={
  // Dieselbe Bahn wie das Schwert in effekte3d.js (schwert): faellt ab Bild 26, steckt ab 42, schrumpft ab 66
  u_schwert(p,m,g,z,e,alt){alt();const k=p.age;if(k<26)return;const f=klemm((k-26)/16,0,1),v=klemm((k-66)/20,0,1),q=k>=42?sin((k-42)*1.5)*.06*Math.exp(-(k-42)*.16):0,b=.5+(1-f)*2.2,u=1.09*(1-v*v);if(u>.02)M_RI.zeig(p.x,g-12.6+(1-f*f)*240,z,{a:-b,r:q*cos(b),n:.06+q*(1+sin(b)),s:u},e)},
  a_emschwert(p,m,g,z){const B3=EK.B3,k=p.age,F=FX3.W,jung=m.k!==k;m.k=k;if(!B3.schwert)return;const a=Math.atan2(p.vy*YS,p.vx),c=cos(a),d=sin(a),f=Math.max(0,1-k/11),y=g+15+f*f*42,ne=f*.75,h=B3.hell(B3.fa(p.col)),C=B3.fa(p.col),e=Math.min(1,.4+k*.12);
   if(typeof FX3B!=='undefined'&&FX3B&&FX3B.hier)FX3B.hier(p,m,p.x,y,z);
   B3.schwert.zeig(p.x+c*13,y-ne*9,z+d*13,{a,n:1.5708-ne,s:[1.1*e,.92*e,1.1*e],c:h});for(let i=0;i<2;i++)B3.schwert.zeig(p.x-c*(6+i*13),y+ne*(6+i*10),z-d*(6+i*13),{a,n:1.5708-ne,s:[(.8-i*.28)*e,(.72-i*.2)*e,(.7-i*.3)*e],c:C});
   if(jung){F.spane(p.x-c*12,y,z-d*12,1,['#ffffff',h,C],.8,{h:.6});if(k%3===0)F.ball(p.x-c*20,y,z-d*20,1.9,h,{l:15,vy:.1})}},
  a_emfall(p,m,g,z){const B3=EK.B3,k=p.age,F=FX3.W,r=p.r,C=B3.fa(p.col),jung=m.k!==k;m.k=k;if(!B3.schwert)return;const h=B3.hell(C),s=Math.max(.8,r/27);
   if(k<22){B3.kreis(m,'d',2,p.x,g+1,z,{r,c:C,c2:'#ffffff',g:12});const u=k/22,y=g+(1-u*u)*230;B3.strahl.zeig(p.x,g,z,{s:[.45+u*.35,26,.45+u*.35],c:h});B3.schwert.zeig(p.x,y,z,{a:.6+(1-u)*2.4,s:[s*1.15,s,s*1.15],c:h});if(u>.3)for(let i=1;i<3;i++)B3.schwert.zeig(p.x,y+i*19*s*u,z,{a:.6+(1-u)*2.4,s:[s*(1-i*.3),s*.9,s*(1-i*.3)],c:C});if(jung&&k>6)F.spane(p.x+F.rn(-6,6),y+20*s,z+F.rn(-6,6),2,['#ffffff',h],.6,{h:2.6});return}
   if(!m.b){m.b=1;if(m.d)m.d.l=m.d.t+6;if(k<30){F.decke(0,p.x,g+1,z,{r:r*.8,l:30,g:4,c:C,c2:B3.dunkel(C)});F.bogen(1,p.x,g+1.5,z,{w:3.1416,r0:4,r1:r*1.25,l:15,c:C,c2:h});F.bogen(2,p.x,g,z,{l:20,w:3.1416,r0:r*.36,r1:r*.24,h:0,st:120,c:C});F.stern(p.x,g+9,z,r*.55,C,8);F.spane(p.x,g+7,z,16,['#ffffff',h,C],4.4);F.brocken(p.x,g+3,z,6,F.STEIN(),1.8);FX3.staub(p.x,g,z,5,F.ERDE(),1.3)}}
   const t=k-22,q=sin(t*1.4)*.1*Math.exp(-t*.2),v=t>19?Math.max(.01,1-(t-19)/9):1;B3.schwert.zeig(p.x,g-6*s,z,{a:.6,n:.07+q,r:q*.6,s:[s*1.15*v,s*(.6+.4*v),s*1.15*v],c:t<4?'#ffffff':h});if(t<9)B3.strahl.zeig(p.x,g,z,{s:[r*.09*(1-t/9)+.01,24,r*.09*(1-t/9)+.01],c:h})}},
  ende={a_emschwert(q){const F=FX3.W;F.stern(q.x,q.y,q.z,22,'#ffe9a8',9);F.spane(q.x,q.y,q.z,8,['#ffffff','#ffe9a8','#ffb52e'],3.2)}};

 EVO3.neu(0,{k:[1.04,1.1,1.15],bau:(C,q,s,w)=>BAU[s+'.'+w](C,q),mass:(s,w)=>MASS[s+'.'+w],zusatz,haltung,bew,fx,proj,ende,proj2d:{a_emschwert:'#fff0b0',a_emfall:'#fff0b0'}})})();
