// Fallen Thrones - ENTWICKLUNGEN BRAKK (1): sechs Figuren, Bewegungen und Effekte. NUR BILD. Anmelden: EVO3.neu(1,...)
// =====================================================================================
// 1A NACHBEBEN Steinbrecher mit Federhammer | 1B WEITES BEBEN Bergwanderer mit Gong | 2A ERDSPALTE Lavafaeuste, Felskeil an der Kette | 2B TITAN Marmorstatue mit Saeule
// 3A VULKANKOENIG lebender Krater mit vier Armen | 3B BERGRIESE wandernder Berg mit Turm, Kiefern, Wasserfall. Regeln: evo_brakk.js
// Knochen: 2A Kette CAP bis CAP+6, Keil CAP+7 | 2B Splitter ZUS bis ZUS+3 | 3A Lavaarme ZUS bis ZUS+3, Rauch CAP bis CAP+3, Lavatropfen CAP+4 bis CAP+7 | 3B Wolken CAP bis CAP+2, Voegel ZUS+6 und ZUS+7 | Bart immer ZUS+4 und ZUS+5 (y zeigt nach unten)
// =====================================================================================
(()=>{
 if(typeof EVO3==='undefined'||typeof NEULOOK==='undefined'||!NEULOOK||!NEULOOK.BK.faust||typeof BWG==='undefined'||!BWG)return;
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,fein,ARM,BEIN,dreh,zacke,blatt,reif,kreis,XV,lohe,faust,stiefel}=B,{HIP,CH,HD,WPN,ZUS,CAP,TAB,OFS:O,orte,rot,nrm,quer,crs,add,ap,mm,ik,klemm,mi}=W,{P,bahn,huegel,wipp,leben,tritt,fuesse}=BWG;

 // ---------------------------------------------------------- BAUTEILE
 // NIEDRIG: Kugeln unter KL fallen weg, Rohre unter RL werden dreieckig
 let KL=0,RL=0;const kug=(x,y,z,a,b,c,f,o)=>{if(fein()||Math.max(a,b,c)>=KL)B.kug(x,y,z,a,b,c,f,o)},rohr=(L,R,c,n)=>B.rohr(L,R,c,!fein()&&(Array.isArray(R)?Math.max(...R):R)<RL?3:n);
 const SF=[.72,1.22],fels=(b,x,y,z,a,h,c,f,n=7,m=5,e=.8)=>{if(!fein()&&Math.max(a,h,c)<KL*1.3)return;an(b);kug(x,y,z,a,h,c,f,{n:n/B.SP,m:fein()?Math.min(m,n>7?5:4)/B.SP:4,e,sh:SF})};
 const kri=(b,p,d,l,r,c,gl=1)=>{const Y=nrm(d),X=quer([.3,.1,1],Y);orte(p,[X,Y,crs(X,Y)],()=>{an(b,gl);dreh(fein()?[[-1,r*.7],[l*.2,r],[l*.72,r*.82],[l,.05]]:[[-1,r*.8],[l*.6,r],[l,.05]],{c,n:fein()?5:4,auf:1,sh:[.72,1.3]})})};
 const ader=(b,L,r,c)=>{if(!fein()&&r<.65)return;an(b,2);rohr(L,L.map((_,i)=>i&&i<L.length-1?r:.06),c,fein()?4:3)};
 const feder=(b,x,z,y0,y1,r,d,n,c)=>{const L=[],k=n*(fein()?7:5);for(let i=0;i<=k;i++){const a=i/k*n*TAU;L.push([x+cos(a)*r,y0+(y1-y0)*i/k,z+sin(a)*r])}an(b,1);rohr(L,d,c,4)};
 // Teil um den Punkt m verkleinert (Waffe: um den Griff)
 const klein=(f,m,fn)=>orte([m[0]*(1-f),m[1]*(1-f),m[2]*(1-f)],[[f,0,0],[0,f,0],[0,0,f]],fn),N0=[0,0,0];
 const niet=(b,L,c,r=.6)=>{an(b,1);for(const[x,y,z]of L)kug(x,y,z,r,r,r,c,{n:5,m:3})};
 const kiefer=(b,p,d,h,c,c2,n=3,st='#5a3a24')=>{const Y=nrm(d),X=quer([.3,.1,1],Y);orte(p,[X,Y,crs(X,Y)],()=>{an(b);dreh([[-1,h*.06],[h*.3,h*.05]],{c:st,n:5});if(!fein())n=Math.min(n,2);for(let i=0;i<n;i++){const u=i/n,r=h*(.3-.18*u),y=h*(.16+.62*u);dreh([[y,r],[y+h*(.42-.1*u)*(n<3?1.15:1),.05]],{c:i%2?c2:c,n:fein()?6/B.SP:5,sh:[.7,1.2]})}})};
 const bein=(o)=>{for(const[t,s,f]of BEIN){an(t);dreh([[-1.6,5.1],[2,5.4],[6,4.5]],{c:o.hose,n:11});an(s,o.gl||0);kug(1.2,.2,0,4,3.4,4.1,o.knie,{n:9,m:5});dreh([[.6,4.3],[3.2,4.7],[6,4.1]],{c:o.schiene,n:11});stiefel(f,o.schuh,o.sohle,1.24)}};
 // Brakks Gesicht. o: haut, iris, bart, bart2, brille, ohr
 const gesicht=o=>{const h=o.haut,E={x:.2,y:5.6,z:0,rx:6.1,ry:6.2,rz:6};an(HD);W.kopf(E,h,{kinn:[2.4,3.6],nase:1.35,wange:ton(h,.68)});kug(6.5,4.3,.4,1.5,1.2,1.7,ton(h,.9),{n:7,m:4});
  for(const s of S2){an(HD);kug(-.6,5.4,s*6.1,1.2,2,.8,h,{n:7,m:4});W.blick(E,s,{z:2.6,y:6,w:1.25,h:.78,iris:o.iris,schraeg:.3,lid:'#4a2a18',hoehle:ton(h,.7)})}an(HD);kug(5.1,8.1,0,1.6,1.05,4.6,ton(h,.9),{n:9,m:4,e:.8});for(const s of S2)W.brau(s,()=>rohr([[6.7,7.9,s*.9],[6.3,8.6,s*2.8],[4.8,8,s*4.8]],[.8,.95,.2],o.braue||o.bart,5));
  if(o.bart){an(HD);W.dreh([[-1.6,3,4.4,3.4],[.4,4.9,5.9,1.6],[2.6,5.6,6.2,.8],[4,5.4,6,.4]],{c:o.bart,n:11,a0:-1.5,a1:1.5,auf:1});kug(5.2,1.2,0,2.6,2.2,4.5,o.bart,{n:9,m:4});for(const s of S2)rohr([[6.9,3.2,s*.4],[6.8,2.6,s*2.4],[5.6,.6,s*4.6],[5.8,-1.8,s*5.2]],[1.2,1.35,1.1,.2],o.bart2,6)}return E};

 // =====================================================================================
 // 1A NACHBEBEN: Steinbrecher. Grubenhelm mit Lampe, Steinplatten auf den Schultern, Hammer mit Stossfedern und Bohrkopf
 // =====================================================================================
 function* f1a(){B.SP=.9;const h='#cf8a52',ku='#dd7a36',ku2='#8a4220',me='#f0b84a',st='#9a9288',st2='#6f685f',le='#5a3622',le2='#3a2316',ei='#8a93a0',li=ton('#ffe27a',1.3);
  an(HIP);dreh([[-4.4,5.8,7.6],[-1,7.2,9],[3,7.6,9.4]],{c:le2,n:13});an(HIP,1);dreh([[-.2,7.9,9.7],[2.6,8,9.8]],{c:ku,n:14,auf:1});kug(8,1.2,0,1.2,2.6,3,me,{n:8,m:4,e:.6});an(TAB);kug(0,-2.6,0,.8,3.8,3.8,le,{e:.5,n:8,m:4});an(TAB+1);kug(0,-1.4,0,.8,2.6,3,le,{e:.5,n:8,m:4});
  an(CH);W.dreh([[-1.6,6.8,8.8],[2,8,10],[6,8.8,11.2],[9,8,10.8],[11.4,5,7]],{c:h,n:15,e:.92});an(CH,.9);W.dreh([[1,8.8,10.6],[5,9.7,11.8],[8.8,8.9,11.2],[10,7.6,9.8]],{c:ku,n:11,a0:-1.05,a1:1.05,auf:1});an(CH,1);for(const y of[1.4,9])rohr([-1,-.5,0,.5,1].map(u=>[cos(u)*(y<5?9.2:9),y,sin(u)*(y<5?11.1:11.4)]),.6,ku2,5);niet(CH,[-.8,-.27,.27,.8].flatMap(a=>[[cos(a)*9.6,3,sin(a)*11.4],[cos(a)*9.5,7.4,sin(a)*11.8]]),me,.7);
  // Druckmesser auf der Brust, zwei Federn im Ruecken
  orte([9.6,5.4,0],XV,()=>{an(CH,1);dreh([[-.6,2.7],[.8,2.7]],{c:me,n:12});an(CH,2);dreh([[.9,2],[1,.1]],{c:li,n:10})});for(const s of S2){feder(CH,-8.6,s*4,1,11,2.2,.7,4,me);an(CH,1);dreh([[10.6,2.8,2.8,-8.6,s*4],[12.4,2.8,2.8,-8.6,s*4]],{c:ku,n:9})}yield;
  for(const[a,f,hd,s]of ARM){an(a);dreh([[-1.4,3.8],[2.4,5],[6,4.5],[8.4,3.5]],{c:h,n:10});
   for(let i=0;i<3;i++)orte([-.4*i,-1.4-i*2.7,s*(.8+i*.5)],rot(.5*i,.07*(i-1),-.09*(i-1)),()=>{an(a);W.dreh([[-1.35,8.2-i*1.5,7.8-i*1.4],[1.2,8.6-i*1.5,8.2-i*1.4]],{c:i%2?st2:st,n:7,sh:SF})});an(a,1);for(const w of[-.8,1.2])kug(cos(w)*4.4,-8.4,s*sin(w)*4.4,.9,.9,.9,ku,{n:6,m:3});
   an(f);dreh([[-.8,3.6],[2.6,4.6],[8,3.5]],{c:h,n:10});an(f,1);dreh([[1.6,4.8],[2.8,5.2]],{c:ku,n:12});dreh([[6.8,5.2],[8.6,5]],{c:ku,n:12});feder(f,0,0,2.8,6.8,4.8,.6,3,me);faust(hd,s,le,le2,1.75)}yield;
  bein({hose:'#6a5140',knie:ku,schiene:le,schuh:le2,sohle:'#6f7680',gl:.8});yield;
  gesicht({haut:h,iris:ton('#ffc04a',1.2),bart:'#3a221a',bart2:'#5a3626'});
  // Grubenhelm mit Lampe
  an(HD,.9);dreh([[8.6,6.9,6.8],[9.6,6.7,6.6],[12.4,4.9,4.9],[14,2.2,2.2],[14.3,.1,.1]],{c:ku,n:16});dreh([[8.2,8.6,8,.6],[9.2,8.4,7.8,.6]],{c:ku2,n:16});an(HD,1);rohr([[6.6,10,0],[4.6,13,0],[0,14.9,0],[-4.6,13,0],[-6.6,10,0]],.8,me,5);orte([6.4,11.6,0],XV,()=>{an(HD,1);dreh([[-1.4,2.5],[1.8,3.1]],{c:me,n:12});an(HD,2);dreh([[1.9,2.5],[2.4,.1]],{c:li,n:12})});
  for(const[z,l]of[[-3.1,0],[0,1],[3.1,0]]){an(ZUS+4);kug(0,.4,z,1.9,1.8,1.9,'#5a3626',{n:7,m:4});kug(0,3,z*1.04,1.8,1.6,1.8,'#3a221a',{n:7,m:4});an(ZUS+5);kug(0,.8,z*1.05,1.6,1.5,1.6,'#5a3626',{n:7,m:4});an(ZUS+5,1);dreh([[1.8,1.8,1.8,0,z*1.08],[3.6,1.8,1.8,0,z*1.08]],{c:ku,n:8});an(ZUS+5);dreh([[3.5,1.3,1.3,0,z*1.08],[l?8:6,.1,.1,0,z*1.08]],{c:'#3a221a',n:6})}yield;
  // Federhammer: Steinblock, je Seite eine dicke Feder und eine Schlagplatte
  klein(0.76,N0,()=>{an(WPN);dreh([[-13,1.7],[18,1.9]],{c:le,n:8});an(WPN,1);for(const y of[-11,-4,3,10])reif(y,2.3,1.4,ku);an(WPN);W.kug(0,27,0,7.4,8.8,8.4,st,{e:.36,n:12,m:6,sh:SF});an(WPN,1);for(const x of[-4.4,4.4])orte([x,27,0],XV,()=>dreh([[-1.1,9.2,8.8],[1.1,9.2,8.8]],{c:ku,n:14,e:.45,auf:1}));
  for(const s of S2)orte([0,27,0],[[0,s,0],[-s,0,0],[0,0,1]].map(v=>v),()=>{});for(const s of S2)orte([s*7,27,0],[[0,1,0],[s,0,0],[0,0,1]],()=>{feder(WPN,0,0,0,7,5.4,1.05,3,me);an(WPN);dreh([[-.5,2.6],[7,2.6]],{c:'#5a626e',n:8});an(WPN,.5);W.dreh([[6.6,9.4,9],[8,10,9.6],[11,9.6,9.2]],{c:st2,n:12,e:.4,sh:SF});an(WPN,1);dreh([[7.8,10.4,10],[9.4,10.4,10]],{c:ku,n:14,e:.4,auf:1})});
  an(WPN,2);for(const s of S2)rohr([[-3,24,s*8.5],[-.6,27.4,s*8.7],[-1.8,28.6,s*8.7],[1.6,31.6,s*8.4]],[.1,.7,.7,.1],li,4);
  an(WPN,1);dreh([[-15,3.6],[-13,2.6]],{c:ku,n:10});dreh([[-26,.05],[-20,2],[-15,3.3]],{c:ei,n:9});{const L=[];for(let i=0;i<=12;i++){const a=i/12*TAU*2.5,y=-25+i*.8,r=(y+26)*.33;L.push([cos(a)*r,y,sin(a)*r])}rohr(L,.55,'#dfe6ee',4)}})}

 // =====================================================================================
 // 1B WEITES BEBEN: Bergwanderer. Grosser Gong auf dem Ruecken, Kloeppel, Moos auf den Schultern, Bart aus Wurzeln
 // =====================================================================================
 function* f1b(){B.SP=.92;const h='#a87a56',go='#e8b23c',go2='#a8741e',tk='#2fb8a8',tk2='#1b7a78',mo='#6fa83e',mo2='#4c7e30',mo3='#93c656',wu='#7a5432',wu2='#5a3a22',st='#87908c',st2='#646e6c',ho='#8a5a30',li=ton('#8effe0',1.25);
  an(HIP);dreh([[-4.4,5.8,7.6],[-1,7.2,9],[3,7.6,9.4]],{c:wu2,n:13});an(HIP);W.dreh([[-7,8.6,10.6],[-2,8.2,10],[2,7.9,9.7]],{c:tk2,n:14,sh:[1.1,.8]});an(HIP);dreh([[.6,8.5,10.2],[2.8,8.4,10.1]],{c:go2,n:13,auf:1});for(const s of S2)rohr([[8,1.6,s*2],[8.8,-3,s*3],[8.4,-7,s*3.6]],[1,1.2,.3],go2,5);
  an(CH);W.dreh([[-1.6,7.2,9.2],[2,8.8,10.8],[6,9,11.4],[9,8,10.8],[11.4,5,7]],{c:h,n:16,e:.94});kug(8,3.4,0,2,3.4,5.4,ton(h,1.08),{n:10,m:6});an(CH);rohr([[7.4,9.6,-5],[9.4,6,0],[8.6,2,6.4],[4,-.4,9.6]],1.5,tk,6);rohr([[7.4,10,5.4],[9.6,6.6,.4],[8.8,2,-6],[4,-.4,-9.6]],1.1,wu,6);
  // Gong am Holzrahmen
  klein(0.66,[-7,3,0],()=>{an(CH);for(const s of S2)rohr([[-7.4,-1,s*7],[-10,14,s*13.4],[-10.4,31,s*13.6]],[1.2,1.3,1.1],ho,6);rohr([[-10.4,30,-16.4],[-10.6,31.4,0],[-10.4,30,16.4]],[1,1.5,1],ho,6);for(const s of S2){an(CH,1);kug(-10.4,30,s*17,1.7,1.7,1.7,go,{n:8,m:5});an(CH);rohr([[-10.4,30.6,s*6],[-10.6,27.4,s*6.4]],.7,'#e8dcb8',5)}
  orte([-11.4,14.6,0],[[0,1,0],[-1,0,0],[0,0,1]],()=>{an(CH,1);dreh([[-1.4,11],[-1.4,13.6],[-.4,14.8],[1,14.8],[1.6,13.4],[.9,12.4]],{c:tk,n:26});dreh([[-.9,12.6],[.7,12.6],[.9,8],[1.5,4.6]],{c:go,n:26});dreh([[1.1,8.4],[1.6,8.2],[1.7,7.2]],{c:go2,n:22,auf:1});dreh([[1.4,4.8],[2.8,3.6],[3.4,.1]],{c:'#ffd86a',n:16});an(CH,2);for(let i=0;i<8;i++){const a=i/8*TAU;kug(cos(a)*10.3,1,sin(a)*10.3,.9,.5,.9,li,{n:6,m:3})}})});yield;
  for(const[a,f,hd,s]of ARM){an(a);dreh([[-1.4,3.8],[2.4,5],[6,4.5],[8.4,3.5]],{c:h,n:10});fels(a,0,-1.2,s*.8,7,5.2,6.6,st);an(a);W.kug(-.4,-3.8,s*.8,6.4,3.6,6,mo,{n:10,m:5,sh:[1.2,.7]});for(let i=0;i<5;i++){const w=i*1.26+.4;kug(cos(w)*5.6,-1.8,s*.8+sin(w)*5.2,1.8,2.2,1.8,i%2?mo2:mo3,{n:6,m:4})}
   an(a);rohr([[1,-6.6,s*3],[1.2,-9.4,s*3.6]],[.6,.5],'#f0e6d0',5);an(a,.3);kug(1.2,-9.8,s*3.6,1.9,1.2,1.9,'#d84a3a',{n:8,m:4});
   an(f);dreh([[-.8,3.6],[2.6,4.6],[8,3.6]],{c:h,n:10});an(f);dreh([[3.2,4.8],[8.2,4.6]],{c:tk2,n:11,auf:1});for(const y of[3.6,5.6,7.6])reif(y,5,.7,'#e8dcb8',0);faust(hd,s,h,ton(h,.9),1.75)}yield;
  bein({hose:'#5a4a36',knie:st,schiene:'#e2d4ac',schuh:wu2,sohle:st2});yield;
  gesicht({haut:h,iris:ton('#5affd8',1.2),braue:mo2});
  // Moosschopf mit Stirnband und Blatt
  an(HD);W.kug(-.6,9.6,0,6.6,4.2,6.6,mo,{n:11,m:6,sh:[.75,1.2]});for(let i=0;i<7;i++){const a=.9+i*.72;kug(-.6+cos(a)*5.4,8.6-(i%2),sin(a)*5.8,2.3,2.6,2.3,i%2?mo2:mo3,{n:6,m:4})}kug(-2,14.4,0,3,2.6,3,mo3,{n:8,m:5});blatt([-1.6,15.6,0],[.3,1,.5],6,1.5,mo3,mo);blatt([-2,15.6,0],[-.3,1,-.5],5,1.4,mo,mo2);dreh([[7.8,6.6,6.5],[9.6,6.5,6.4]],{c:tk,n:15,auf:1});an(HD,2);kug(6.7,8.8,0,.6,1.1,1.1,li,{n:7,m:4});
  // Wurzelbart
  an(HD);W.dreh([[-1.4,3,4.6,3.2],[.8,4.9,5.9,1.6],[3.6,5.5,6.1,.5]],{c:wu2,n:10,a0:-1.5,a1:1.5,auf:1});for(let i=-3;i<=3;i++)rohr([[6.4-Math.abs(i)*.5,2.4,i*1.4],[7.4-Math.abs(i)*.4,-.6,i*1.9],[6.4-Math.abs(i)*.3,-4-(i%2?1.4:0),i*2.3+(i%2?.8:-.6)]],[1.3,1.1,.3],i%2?wu:wu2,5);
  for(const z of[-2.6,0,2.6]){an(ZUS+4);rohr([[0,-.4,z],[.6,2,z*1.1],[-.2,4.4,z*1.05]],[1.4,1.2,1],z?wu:wu2,6);an(ZUS+5);rohr([[-.2,0,z*1.05],[.5,2.4,z*1.3],[-.3,z?4.6:7,z*1.1]],[1,.8,.08],z?wu:wu2,5)}an(ZUS+5,1);reif(1,3.6,.8,go,1,1.4);yield;
  // Kloeppel
  klein(0.86,N0,()=>{an(WPN);dreh([[-14,1.5],[17,1.7]],{c:ho,n:8});for(const y of[-11,-5,2,8])reif(y,2.1,1.6,'#e8dcb8',0);an(WPN,1);kug(0,-15,0,2.6,2.6,2.6,go,{n:9,m:6});dreh([[14.4,3.2],[17.6,4.6]],{c:go,n:13});an(WPN);W.kug(0,26,0,9.6,9.4,9.6,tk,{n:15,m:9,sh:[.72,1.2]});for(let i=0;i<4;i++){const a=i/4*Math.PI,L=[];for(let j=0;j<=10;j++){const t=j/10*TAU;L.push([cos(a)*cos(t)*9.8,26+sin(t)*9.6,sin(a)*cos(t)*9.8])}rohr(L,.6,i%2?go:'#e8dcb8',4)}an(WPN,1);dreh([[34.4,3.4],[36.4,2.8],[38.4,.1]],{c:go,n:11})})}

 // =====================================================================================
 // 2A ERDSPALTE: Spaltenreisser. Aschehaut, riesige Unterarme aus Fels, Lavakristalle im Ruecken, Felskeil an einer Kette aus Magma
 // =====================================================================================
 function* f2a(){B.SP=.85;const h='#7a5648',h2='#5c4038',ba='#54474c',ba2='#3a3036',ba3='#786870',le='#3a241c',l1=ton('#ff4a10',1.2),l2=ton('#ff9424',1.3),l3=ton('#ffe486',1.35);
  an(HIP);dreh([[-4.4,5.6,7.4],[-1,7,8.8],[3,7.2,9]],{c:le,n:13});for(let i=0;i<9;i++){const a=i/9*TAU+.35;an(HIP);W.dreh([[-7-(i%3),.4,.8,cos(a)*8.6,sin(a)*10.4],[-2,1.2,2.6,cos(a)*8.2,sin(a)*10],[1.6,1,2.6,cos(a)*7.6,sin(a)*9.4]],{c:i%2?ba:ba2,n:5,sh:SF})}an(HIP,2);dreh([[1.4,7.9,9.7],[2.4,7.9,9.7]],{c:l1,n:14,auf:1});
  an(CH);W.dreh([[-1.6,6.8,8.6],[2,8.4,10],[6,9.4,11.8],[9.4,8.8,11.6],[12,5.4,7]],{c:h,n:15,e:.92,sh:[.72,1.12]});for(const s of S2)kug(6.8,7.4,s*4.6,3.2,3,4.4,h,{n:10,m:6});
  for(const L of[[[9.9,10.6,-1],[10.2,8,.4],[9.6,5.4,-.8],[9.4,3,.6],[8.6,0,-.2]],[[10,8,.4],[9.4,6.6,4],[8,7.4,7.4]],[[9.7,5.4,-.8],[8.8,4,-4.4],[7,5,-7.6]],[[9.4,3,.6],[8,1,4.6]]])ader(CH,L,.75,l2);
  // Felsruecken voller Lavakristalle
  for(const[x,y,z,r,c]of[[-6,8,0,7.4,ba],[-6,4,-5,5,ba2],[-6,4,5,5,ba2],[-3.6,11,-5.6,4.4,ba],[-3.6,11,5.6,4.4,ba]])fels(CH,x,y,z,r,r*.86,r,c);
  for(const[x,y,z,d,l,r,c]of[[-8,12,0,[-.8,1,0],19,3.1,l2],[-7,11,-5,[-.7,1,-.45],15,2.5,l1],[-7,11,5,[-.7,1,.45],15,2.5,l1],[-10,7,-3.4,[-1,.5,-.35],12,2.3,l2],[-10,7,3.4,[-1,.5,.35],12,2.3,l2],[-5,12,-8.4,[-.4,1,-.8],10,1.9,l3],[-5,12,8.4,[-.4,1,.8],10,1.9,l3],[-10,3,0,[-1,.1,0],8,2,l1]])kri(CH,[x,y,z],d,l*0.78,r*0.92,c,2);yield;
  for(const[a,f,hd,s]of ARM){an(a);dreh([[-1.4,4],[1.6,5.4],[6,4.4],[8.4,3.6]],{c:h,n:11});an(a);kug(0,-.6,s*.4,5.4,4.6,5.6,h,{n:11,m:7});ader(a,[[2.6,-3.6,s*3.8],[4,-.6,s*3.6],[2.6,2.4,s*4.6],[3.4,6,s*2.8]],.6,l2);
   // Unterarm: Felsbrocken mit Glut in den Fugen
   an(f,2);dreh([[0,3.6],[3,6.4],[9,6.6]],{c:l1,n:9});for(let i=0;i<5;i++){const w=i/5*TAU;fels(f,cos(w)*4.6,3.4,sin(w)*4.6,3.4,3.2,3.4,i%2?ba:ba2,6,4);fels(f,cos(w+.6)*5.4,7.4,sin(w+.6)*5.4,3.7,3,3.7,i%2?ba3:ba,6,4)}for(const w of[.3,2.6])kri(f,[cos(w)*7,5,s*sin(w)*7],[cos(w),-.7,s*sin(w)],7,1.6,l2,2);
   an(hd,2);kug(.6,1,0,5,4.6,5.2,l1,{n:8,m:5});fels(hd,-.8,1.2,0,5.2,5.4,6.2,ba,7,5);for(let i=0;i<4;i++)fels(hd,3.6,3.4,(i-1.5)*3,2.9,3.2,1.7,i%2?ba2:ba3,6,4);fels(hd,2.6,0,-s*5.4,2.6,2,2.2,ba2,6,4)}yield;
  for(const[t,s,f]of BEIN){an(t);dreh([[-1.6,5],[2,5.4],[6,4.4]],{c:h2,n:11});fels(s,1,.4,0,4.4,3.6,4.4,ba,7,4);an(s);dreh([[.8,4],[3,4.6],[6,4.2]],{c:h2,n:10});ader(s,[[4,1.8,-1.4],[5,3.4,.6],[4.4,5.6,-.6]],.55,l2);fels(f,1.4,-.7,0,6,2.6,4.8,ba2,8,4);for(const z of[-2.8,0,2.8])fels(f,6,-1.4,z,2,1.5,1.6,ba3,5,3)}yield;
  // Kopf: eine Haelfte schon Stein, das Auge darin glueht
  {const E=gesicht({haut:h,iris:ton('#ffc04a',1.2),bart:'#241a1c',bart2:'#3a2a2a'});fels(HD,.6,9,-3.4,5.4,3.8,3.8,ba,7,5);fels(HD,3.8,6.8,-4.8,2.6,3.6,2.4,ba2,6,4);an(HD,2);kug(6.3,5.8,-2.7,.7,1.1,1.6,l3,{n:8,m:5});ader(HD,[[5.6,11,-1],[6.7,8.6,-1.4],[6,8,-3.2]],.5,l2);ader(HD,[[6,4.4,-3],[5.4,2.6,-4.4],[4.4,1,-5.4]],.5,l2);for(const[z,l,x]of[[-5,8,-1],[-2.4,10,-1.4],[-4,7,-4]])kri(HD,[x,11,z],[-.35,1,z*.09],l,1.6,l<9?l1:l2,2)}
  for(const z of[-3,0,3]){an(ZUS+4);rohr([[0,-.4,z],[.3,2,z*1.05],[0,4.4,z]],[2,1.9,1.6],z?'#3a2a2a':'#241a1c',6);an(ZUS+5);rohr([[0,-.2,z],[.2,2,z*1.04]],[1.6,1.3],'#241a1c',6);an(ZUS+5,2);rohr([[.2,1.6,z*1.04],[0,z?5:7,z]],[1.3,.05],l2,6)}yield;
  // Griff, Kette aus Magma und Felskeil
  klein(0.79,N0,()=>{an(WPN,.5);dreh([[-6,2.1],[6,2.1]],{c:ba2,n:9});for(const y of[-6,6])reif(y,3,1.6,ba3,.6);
  for(let i=0;i<7;i++){const L=[],q=i%2;for(let j=0;j<=7;j++){const t=j/7*TAU;L.push([q?0:cos(t)*1.9,sin(t)*2.7,q?cos(t)*1.9:0])}an(CAP+i,2);rohr(L,.85,i%2?l1:l2,5)}
  const K=CAP+7;an(K);W.dreh([[-1,3.4,3.4],[2,7.2,5.8],[8,10,6.4],[13,9.4,4.4],[19,7.4,.3]],{c:ba,n:9,e:.62,sh:SF});an(K,2);W.dreh([[16.4,8.6,2.2],[20.6,7,.15]],{c:l2,n:8,e:.6});for(const s of S2){ader(K,[[-6,4,s*6],[-2,7.4,s*6.6],[-3.4,10,s*6.3],[.6,13.4,s*5],[-1,16,s*3.2]],.75,l2);ader(K,[[-2,7.4,s*6.6],[3,8.6,s*6.6],[6,12,s*5]],.6,l3)}an(K,1);kreis(0,-1.4,0,2.8,.9,ba3,0,TAU,12,5);for(const s of S2)kri(K,[s*7,6,0],[s,-.3,0],6,2,l1,2)})}

 // =====================================================================================
 // 2B TITAN: lebende Marmorstatue. Goldadern, Loecher im Leib mit goldenem Licht, Lorbeer, abgebrochene Saeule als Keule
 // =====================================================================================
 function* f2b(){B.SP=.74;const m='#f1ece2',m2='#d4ccbe',m3='#b4aa9a',go='#e8b43a',go2='#b47a1c',l=ton('#ffd45a',1.3),l2=ton('#fff2b8',1.35),tu='#3f6fb4',ma=[.76,1.1];
  const gold=(b,L,r=.4)=>{an(b,1);rohr(L,L.map((_,i)=>i&&i<L.length-1?r:.06),go,4)};
  const loch=(b,x,y,z,r,Y)=>{const X=quer([0,1,.1],nrm(Y));orte([x,y,z],[X,nrm(Y),crs(X,nrm(Y))],()=>{an(b);dreh([[-.8,r*1.22],[.9,r*1.12],[.5,r*.9]],{c:m3,n:11,auf:1});an(b,2);dreh([[.5,r],[.9,.1]],{c:l,n:11});kug(0,.8,0,r*.5,.7,r*.5,l2,{n:7,m:4});an(b,1);if(fein())for(let i=0;i<4;i++){const a=i*1.57+.5,l=r*(1.9+(i%2)*.7);rohr([[cos(a)*r*1.1,.7,sin(a)*r*1.1],[cos(a+.25)*r*1.5,.3,sin(a+.25)*r*1.5],[cos(a)*l,-.5,sin(a)*l]],[.5,.4,.05],go,4)}})};
  an(HIP);W.dreh([[-4,5.8,7.6],[-1,6.8,8.6],[3,6.6,8.2]],{c:m,n:15,sh:ma});an(HIP);WB.rock(ZUS+4,[[2.4,6.9,8.6,0],[-1,8,9.6,0],[-7,9,10.6,0]],tu,{n:18,fal:.9});an(HIP,1);dreh([[1,7.5,9.2],[3,7.4,9.1]],{c:go,n:16,auf:1});kug(7.6,2,0,.9,2.2,2.2,go,{n:10,m:5});an(TAB,1);kug(.8,-1,0,.7,2,2,go,{n:8,m:4});an(TAB);W.dreh([[-6.4,.4,3.8],[.8,.5,3.4]],{c:tu,n:8,e:.4});an(TAB+1);W.dreh([[-4.6,.3,3],[.2,.4,3.8]],{c:tu,n:8,e:.4});an(TAB+1,1);rohr([[.4,-4.6,-3],[.4,-4.6,3]],.6,go,5);
  an(CH);W.dreh([[-1.6,6.2,7.8],[2,6.8,8.8],[6,8.2,11],[9,8,11.2],[11.6,4.6,6.4]],{c:m,n:18,sh:ma});for(const s of S2){kug(5.4,7.4,s*4.4,3.6,3.2,4.6,m,{n:13,m:8,sh:ma});for(let i=0;i<3;i++)kug(6.4-.1*i,3.4-i*2.1,s*1.9,1.1,1.1,1.7,m,{n:7,m:4})}an(CH);dreh([[10.4,3.6,3.8],[13,3.2,3.4]],{c:m,n:11});
  loch(CH,8.7,7,-4.4,3.1,[1,.15,-.3]);loch(CH,-8,6.2,2.4,3.6,[-1,.1,.1]);for(const L of[[[9.2,9.8,-1.6],[9.6,7.6,.8],[8.6,5,2],[7.6,2.6,3.4]],[[9.4,8,.6],[9.4,8.6,4],[7.6,9.4,7.4]],[[7.6,4.6,-3.6],[7,2,-3.4],[7.4,-.6,-4.6]],[[-7.6,9,-2],[-8.6,6,-4],[-7.8,2.6,-3]]])gold(CH,L);
  // Umhang aus Stein quer ueber der Brust
  an(CH);for(let i=0;i<4;i++)rohr([[-3.6-i*.4,9-i*1.5,-9],[2,12-i*1.3,-8.6+i*.5],[7.6,10.4-i*1.8,-3.6-i*.4],[9.4-i*.2,5.6-i*1.6,2],[6.2,.8-i*1.2,8]].map(p=>[p[0],p[1],-p[2]]),[1,1.6,1.5,1.3,.9],i%2?'#325a96':tu,5);an(CH,1);kug(3.4,12,8.4,1.8,1.8,1.8,go,{n:9,m:5});yield;
  for(const[a,f,hd,s]of ARM){an(a);
   if(s>0){kug(0,-.4,.4,5.6,5,5.8,m,{n:14,m:8,sh:ma});dreh([[1.4,4.9],[4,5],[8.4,3.6]],{c:m,n:13})}
   else{// linke Schulter abgebrochen: Licht in der Bruchstelle, die Splitter schweben davor
    W.dreh([[-3.4,4.6],[0,5.4],[2.4,4.8],[8.4,3.6]],{c:m,n:9,sh:ma});an(a,2);dreh([[-3.5,4],[-2.6,.1]],{c:l,n:9});kug(0,-3.6,0,2.6,1.2,2.6,l2,{n:8,m:4});for(let i=0;i<6;i++){const w=i*1.05;an(a);zacke([cos(w)*4.4,-2.6,sin(w)*4.4],[cos(w)*4.8,-5,sin(w)*4.8],[cos(w)*4.2,-7-(i%2)*2,sin(w)*4.2],1.8,i%2?m2:m,4)}}
   gold(a,[[3.4,0,s*3.6],[5,2.4,s*1.6],[3.8,5.6,s*2.6]]);an(f);dreh([[-.8,3.5],[2.4,4.7],[8.4,3.3]],{c:m,n:13});kug(0,0,0,3.7,3.4,3.7,m,{n:10,m:6});an(f,1);dreh([[4.6,4.6],[8.2,4.2]],{c:go,n:13});for(const y of[4.8,8])reif(y,4.9,.8,go2);gold(f,[[4,.6,s*1.4],[4.6,2.6,s*-.4],[4.4,4.4,s*1]]);faust(hd,s,m,m2,1.8)}yield;
  for(const[t,s,f]of BEIN){an(t);dreh([[-1.6,5],[2,5.3],[6,4.1]],{c:m,n:13});an(s);kug(1,0,0,3.7,3.2,3.7,m,{n:10,m:6});dreh([[.4,3.8],[3,4.6],[6,3.4]],{c:m,n:12});an(s,1);for(const y of[2,4])reif(y,4.7,.7,go);an(f);kug(1.2,-.8,0,4.6,2.2,3.4,m,{n:11,m:6});for(let i=-1;i<=1;i++)kug(5.4,-1.6,i*2,1.7,1.1,1.1,m2,{n:7,m:4});an(f,1);rohr([[2.6,.9,-3.2],[3.4,1.5,0],[2.6,.9,3.2]],.7,go,5);dreh([[-2.5,4.9,3.5,1.6],[-1.9,5,3.6,1.6]],{c:go2,n:11,auf:1})}yield;
  // Kopf: Lockenhaar, Lockenbart, goldener Lorbeer, leere leuchtende Augen
  {const E={x:.2,y:5.8,z:0,rx:5.5,ry:6,rz:5.4};an(HD);W.kopf(E,m,{kinn:[2.2,3],nase:1.1,wange:ton(m,.82)});for(const s of S2)W.blick(E,s,{z:2.3,y:6.3,w:1.35,h:.9,iris:l2,weiss:l,blind:1,schraeg:.2,lid:m3,hoehle:ton(m,.7)});an(HD);for(const s of S2){W.brau(s,()=>rohr([[6.1,7.8,s*.7],[5.8,8.5,s*2.6],[4.2,8,s*4.4]],[.7,.8,.15],m2,5));for(let i=0;i<4;i++)kug(4.6-i*.9,1.6-(i%2)*1.6,s*(1.4+i*1.25),1.9,1.7,1.8,i%2?m2:m,{n:7,m:4})}
   for(let i=0;i<15;i++){const j=i%2,a=.75+i*.35;kug(cos(a)*(j?5:4)-.3,j?8.4:11,sin(a)*(j?5.2:4.2),2.1,2.1,2.1,j?m2:m,{n:6,m:4})}kug(-.4,12,0,3.4,2,3.4,m,{n:9,m:5});for(const z of[-3,-1,1,3])kug(4.4-Math.abs(z)*.3,10.8,z,1.7,1.6,1.4,z%2?m:m2,{n:6,m:4});gold(HD,[[5.4,9,-1.6],[5.9,6.6,-1],[5.4,4,-2.6]],.35);
   an(HD,1);for(const s of S2)for(let i=0;i<6;i++){const a=.3+i*.42,r=6.3;blatt([cos(a)*r,9+i*.25,s*sin(a)*r],[-sin(a)*.8+cos(a)*.35,.75,s*(cos(a)*.8+sin(a)*.35)],4.2,1.05,go,'#ffdc72')}an(HD,2);kug(6.5,9.6,0,.7,.9,.9,l2,{n:7,m:4})}
  for(const z of[-2.4,0,2.4]){an(ZUS+4);for(const y of[0,2.4])kug(0,y,z*(1-y*.04),1.8,1.6,1.6,y?m2:m,{n:7,m:4})}for(const z of[-1.6,1.6]){an(ZUS+5);kug(0,.6,z,1.6,1.5,1.5,m,{n:7,m:4})}an(ZUS+5);kug(0,3,0,1.5,1.7,1.5,m2,{n:7,m:4});
  // vier schwebende Splitter an der Bruchstelle
  for(let i=0;i<4;i++){fels(ZUS+i,0,0,0,2.6-i*.3,2.2,2.4-i*.2,i%2?m2:m,5,4);an(ZUS+i,1);rohr([[-1.6,1.2,2],[0,.2,2.3],[1.6,.8,1.9]],[.06,.4,.06],go,4)}yield;
  // Saeulenkeule
  klein(0.84,N0,()=>{an(WPN,.6);dreh([[-13,1.5],[9,1.8]],{c:go2,n:9});an(WPN,1);kug(0,-14,0,2.5,2.5,2.5,go,{n:9,m:6});for(const y of[-9,-2,5])reif(y,2.1,1.2,go);an(WPN);W.dreh([[7,3.6],[9,5.6],[12,6],[31,6.6]],{c:m,n:16,sh:ma});for(let i=0;i<10;i++){const a=i/10*TAU;rohr([[cos(a)*5.9,11,sin(a)*5.9],[cos(a)*6.6,31,sin(a)*6.6]],.75,m2,4)}for(let i=0;i<7;i++){const a=i/7*TAU+.2;zacke([cos(a)*3.8,10,sin(a)*3.8],[cos(a)*4.2,7,sin(a)*4.2],[cos(a)*3.4,4.4-(i%3)*1.4,sin(a)*3.4],1.9,i%2?m:m2,4)}
  an(WPN,1);dreh([[29.6,7.5],[31.2,7.5]],{c:go,n:16});an(WPN);W.dreh([[31,7],[33.6,9.4]],{c:m,n:16,sh:ma});W.kug(0,35,0,10.4,1.8,10,m,{n:12,m:4,e:.3});for(const s of S2)for(const z of S2)orte([s*9.2,32.8,z*6],[[1,0,0],[0,0,-1],[0,1,0]],()=>{an(WPN);dreh([[-2.4,2.9],[2.4,2.9]],{c:m2,n:11});an(WPN,1);dreh([[z<0?2.3:-2.8,1.5],[z<0?2.8:-2.3,1.5]],{c:go,n:9})});for(const L of[[[4,12,-5],[5.8,16,-3.4],[5,20,-4.6],[6.4,25,-2.6]],[[-3,14,5.6],[-4.6,19,4.8],[-3.4,24,5.8]]])gold(WPN,L,.6);loch(WPN,0,21,6.2,2.2,[0,0,1])})}

 // =====================================================================================
 // 3A VULKANKOENIG: Kopf und Schultern sind Krater. Obsidiankrone, Lavabart, zwei Felsarme, zwei Lavaarme, Hammer ist ein brennender Felsblock
 // =====================================================================================
 function* f3a(){B.SP=.72;const ba='#54444c',ba2='#372c36',ba3='#7a636a',ob='#2c2144',l1=ton('#ff3c0c',1.25),l2=ton('#ff8a1c',1.35),l3=ton('#ffe27a',1.4);
  an(HIP);W.dreh([[-5,7,8.8],[-1,9.6,11.6],[3,9.8,12]],{c:ba2,n:10,sh:SF});for(let i=0;i<9;i++){const a=i/9*TAU+.31;an(HIP);dreh([[-8.4-(i%3)*1.2,.1,.1,cos(a)*11,sin(a)*13],[-3,1.4,3,cos(a)*10.2,sin(a)*12.2],[1.6,1.2,3,cos(a)*9.4,sin(a)*11.4]],{c:i%2?ba:ob,n:fein()?5:4,auf:1,sh:SF})}an(HIP,2);dreh([[1.6,10.6,12.8],[3,10.6,12.8]],{c:l1,n:14,auf:1});yield;
  an(CH);W.dreh([[-3,9.4,11.6],[1,11.4,14],[6,12.2,15.4],[10,11,14],[14,8,10]],{c:ba,n:10,sh:SF});for(const s of S2){fels(CH,7.8,7.4,s*6.6,5.4,4.4,6.4,ba3,8,5);fels(CH,8.4,1.4,s*5.6,3.8,2.8,4.6,ba,7,4)}
  // Lava laeuft ueber die Brust
  an(CH,2);rohr([[12,10,0],[13.8,6,.6],[13,2,-.6],[11.6,-2,.4],[10.4,-5.4,0]],[2.4,1.9,2,1.4,.1],l2,6);rohr([[13,9,.2],[14.7,6,.7],[13.9,2,-.5],[12.2,-1.6,.4]],[1.2,1,1,.1],l3,5);
  for(const s of S2){ader(CH,[[13.4,5,s*1],[12.6,3.6,s*5],[10.4,3.9,s*9.4],[7,5,s*13]],.85,l2);ader(CH,[[12.6,.8,s*1],[11.2,-.8,s*4.6],[9,-1.4,s*8]],.75,l1);ader(CH,[[-11.4,8,s*1],[-12.6,5,s*4],[-11,1,s*3],[-10,-2,s*6]],.8,l1)}
  fels(CH,-7.6,8,0,7,6.4,10,ba2,8,5);for(const[y,z,l]of[[11,0,15],[9,-6,12],[9,6,12],[5,-3,10],[5,3,10],[1,0,8]])kri(CH,[-10.4,y,z],[-1,.75,z*.05],l,2.3,ob,.9);yield;
  // Felsarme mit eigenem Krater auf jeder Schulter
  for(const[a,f,hd,s]of ARM){fels(a,0,-1.6,s*1,8.2,7,8,ba,8,6);an(a);W.dreh([[-10.6,4.4,4.4,-.4,s],[-8.4,5.8,5.8,-.3,s],[-4.6,7.6,7.6,0,s]],{c:ba2,n:9,sh:[1.2,.75]});an(a,2);kug(-.4,-10.4,s,3.7,.9,3.7,l2,{n:9,m:4});kug(-.4,-10.9,s,2,.8,2,l3,{n:7,m:4});for(let i=0;i<4;i++){const w=i/4*TAU+.8;kri(a,[-.4+cos(w)*4.8,-8.6,s+sin(w)*4.8],[cos(w)*.5,-1,sin(w)*.5],5+(i%2)*3,1.4,ob,.9)}
   ader(a,[[-3,-9.4,s*4.6],[1.4,-6,s*7.8],[1,-2,s*9.4],[3,1.6,s*8]],1,l2);ader(a,[[6.6,-6,s*2],[8.6,-2,s*3.6],[7.4,2,s*2]],.8,l1);
   an(a);W.dreh([[2,5.4],[6,5],[9.6,4.2]],{c:ba2,n:8,sh:SF});an(f,2);kug(0,-.2,0,4.4,3.6,4.4,l1,{n:9,m:5});an(f);W.dreh([[.8,4.6],[4,7.2],[8.6,7.6],[10.4,6]],{c:ba,n:8,sh:SF});for(const w of[.4,1.9,3.5,5])ader(f,[[cos(w)*5.6,1.4,sin(w)*5.6],[cos(w+.25)*7.8,4.2,sin(w+.25)*7.8],[cos(w-.1)*8,6.6,sin(w-.1)*8],[cos(w+.2)*7.4,9.6,sin(w+.2)*7.4]],.8,w<3?l2:l1);
   for(const y of[2.6,6])kri(f,[5.6,y,s*3],[1,-.55,s*.5],7.4,1.7,ob,.9);
   fels(hd,-.4,1,0,6,5.8,6.8,ba2,8,5);for(let i=0;i<4;i++)fels(hd,4.2,3.6,(i-1.5)*3.3,3,3.4,1.8,i%2?ba:ba3,6,4);fels(hd,3,0,-s*6,2.8,2.2,2.4,ba,6,4);an(hd,2);for(let i=0;i<3;i++)rohr([[3.4,6.4,(i-1)*3.3],[6.4,4.6,(i-1)*3.3],[6.4,1,(i-1)*3.3]],[.3,.75,.3],l2,4)}yield;
  // Lavaarme am Ruecken: Glut mit Krusten, am Ende brennende Klauen
  for(const[i,s]of[[ZUS,1],[ZUS+2,-1]]){an(i,2);rohr([[0,-2,0],[0,3,.4],[0,7,0],[0,11,0]],[3.6,3.1,2.4,2.6],l1,8);rohr([[1.4,-1,0],[1.5,5,.4],[1,10,0]],[2.2,1.9,1.5],l2,6);fels(i,-1.6,1,s*1.4,3,2.4,2.8,ba2,6,4);fels(i,-1.4,6,-s*1,2.4,2.2,2.4,ba,6,4);an(i+1,2);rohr([[0,-1,0],[0,4,0],[0,9.6,0]],[2.5,3.3,2.4],l1,8);rohr([[1.2,0,0],[1.6,4.6,0],[1,9,0]],[1.6,2,1.4],l2,6);kug(0,11.4,0,3.2,2.8,3.4,l2,{n:9,m:6});for(let j=0;j<4;j++){const z=(j-1.5)*2.1;zacke([.8,12.6,z],[2.6,16.4,z*1.35],[4.6,19,z*1.3],1.35,j%2?l3:l2,5)}zacke([.6,11.4,-s*2.6],[2.6,13.6,-s*5],[4,15.6,-s*5.2],1.2,l3,5);}yield;
  for(const[t,s,f]of BEIN){an(t);dreh([[-2,6.2],[7,5.8]],{c:ba2,n:11,auf:1,sh:SF});fels(s,1.4,.2,0,5.4,4,5.4,ba,8,5);kri(s,[5,-1,0],[1,-.5,0],5.4,1.9,ob,.9);an(s);W.dreh([[.8,4.8],[3.6,5.6],[7,6]],{c:ba,n:9,sh:SF});ader(s,[[5,2,-2],[6.2,4,.6],[6.2,6.6,-1]],.75,l2);an(f,2);W.dreh([[-2.6,7.4,6.2,1.6],[-1.6,7.2,6,1.6]],{c:l1,n:11,auf:1});fels(f,1.4,-.2,0,6.6,3,5.6,ba2,9,4);for(const z of[-3.4,0,3.4])fels(f,7,-1.1,z,2.4,1.9,1.9,ba,6,3)}yield;
  // Kopf: Kraterkegel mit Lavasee, Krone, Glutaugen
  an(HD);W.dreh([[-5,11,11.4],[0,11,11.4],[5,9.8,10],[10.4,8.4,8.6],[11.4,7.4,7.6]],{c:ba,n:11,sh:SF});an(HD,2);kug(0,10.7,0,7.4,1.7,7.5,l2,{n:13,m:5});kug(.4,11.7,0,4.6,1.4,4.6,l3,{n:10,m:5});for(const[x,z,r]of[[4,3,1.5],[-3,-4,1.8],[-4,3,1.3]])kug(x,12,z,r,r*.8,r,l3,{n:7,m:4});
  for(let i=0;i<10;i++){const a=i/10*TAU,v=Math.abs(Math.atan2(sin(a),cos(a))),l=[13,8.6][i%2]+(v>2?3:0)-(v<.4?2:0);kri(HD,[cos(a)*8.4,9.4,sin(a)*8.6],[cos(a)*.42,1,sin(a)*.42],l*0.7,2.2,ob,.9);if(fein())an(HD,2),rohr([[cos(a)*7.4,10,sin(a)*7.6],[cos(a)*(7.4+l*.2),10+l*.55,sin(a)*(7.6+l*.2)]],[1.2,.05],i%2?l1:l2,4)}
  for(const[a,y]of[[.95,1],[1.9,-2],[2.8,0],[3.7,-3],[4.5,-1],[5.35,1.6]]){an(HD,2);rohr([[cos(a)*7.8,11,sin(a)*8],[cos(a)*9,9.6,sin(a)*9.2],[cos(a+.08)*10.3,5,sin(a+.08)*10.5],[cos(a-.05)*11.3,y,sin(a-.05)*11.7],[cos(a)*11.6,y-2.4,sin(a)*12]],[1.2,1.5,1.1,1.3,.1],a>2&&a<5?l1:l2,5)}
  for(const s of S2){an(HD);kug(9.4,3.4,s*4,1.8,2.4,3,'#1a1016',{n:9,m:5});orte([10.9,3.2,s*3.9],rot(s*-.3,0,s*.34),()=>{an(HD,2);kug(0,0,0,.8,1.25,2.3,l2,{n:9,m:5});kug(.5,0,-s*.2,.6,.75,1.3,l3,{n:7,m:4})});an(HD);W.kug(9.8,6.5,s*3.8,2.6,1.9,4.2,ba2,{n:7,m:4,e:.7,sh:SF});fels(HD,9.4,-.6,s*6,2.6,2.6,2.8,ba3,6,4)}fels(HD,11,1.4,0,1.8,2.7,1.9,ba3,6,4);ader(HD,[[8.4,10.6,.4],[10.4,8.4,-.4],[11.8,5.6,.3],[12.6,3.4,-.2]],.7,l2);
  an(HD,2);kug(9.8,-3.2,0,2.6,2,5.2,l2,{n:11,m:5});an(HD);for(let i=-2;i<=2;i++){zacke([11.4-Math.abs(i)*.5,-1.2,i*1.9],[12.6-Math.abs(i)*.5,-2.4,i*1.9],[12.4-Math.abs(i)*.5,-3.8,i*1.9],1,ob,4)}
  // Bart aus fliessender Lava
  for(let i=-3;i<=3;i++){const v=Math.abs(i);an(HD,2);rohr([[10.8-v*.5,-3.6,i*1.5],[13-v*.5,-6,i*1.9],[13.2-v*.5,-9+v*.9,i*2.1],[12.8-v*.5,-11+v*1.7,i*2.1]],[1.5,1.8,1.4,.15],v%2?l1:v?l2:l3,6)}
  for(const z of[-3,0,3]){an(ZUS+4,2);rohr([[-.4,-2,z*.8],[.3,1.6,z],[0,4.6,z]],[1.7,2,1.7],z?l1:l2,6);rohr([[1,-1,z*.8],[1.6,2,z],[1,4.6,z]],[.8,1.1,.7],z?l2:l3,5);an(ZUS+5,2);rohr([[0,-.4,z],[.3,2.4,z],[0,z?5:8,z*.9]],[1.7,1.5,.05],z?l1:l2,6);kug(0,z?5.4:8.6,z*.9,1.1,1.6,1.1,l3,{n:6,m:4})}yield;
  // Rauchballen und Lavatropfen (steigen in zusatz auf)
  for(let i=0;i<4;i++){an(CAP+i);const c=i%2?'#6a5a66':'#554853';kug(0,0,0,4.8,4.2,4.8,c,{n:8,m:5});kug(2.6,1.6,2,3,2.8,3,'#7a6a74',{n:7,m:4});an(CAP+4+i,2);kug(0,0,0,1.7,1.9,1.7,i%2?l2:l3,{n:7,m:4})}yield;
  // Hammer: brennender Felsblock am Lavastiel
  klein(0.82,N0,()=>{an(WPN,2);rohr([[0,-14,0],[.5,-6,.3],[-.4,2,-.3],[.4,10,.3],[0,19,0]],[1.5,1.7,1.6,1.9,2.6],l1,7);for(const[y,r]of[[-13,2.7],[-7.4,2.4],[-1.6,2.5],[5,2.5],[11,2.9]])fels(WPN,0,y,0,r,1.7,r,ba2,7,3);
  fels(WPN,0,27,0,12.4,10.4,11,ba,9,6);fels(WPN,7.4,30.6,3,6,5.4,6,ba3,7,4);fels(WPN,-7,23,-3.4,6,5.4,6.4,ba2,7,4);fels(WPN,-6,32,4,5,4.4,5,ba2,6,4);{const q=(a,b,k=1.03)=>[cos(b)*cos(a)*12.6*k,27+sin(b)*10.6*k,cos(b)*sin(a)*11.4*k],Z=(L,r,c)=>ader(WPN,L.map(v=>q(...v)),r,c);for(const s of S2){const a=s*1.57;Z([[a-1,-.5],[a-.5,.1],[a-.1,-.2],[a+.4,.3],[a+1,0]],1.1,l2);Z([[a-.1,-.2],[a,-.7],[a+.3,-1.1]],.9,l1);Z([[a-.5,.1],[a-.3,.7],[a-.6,1.1]],.9,l3)}Z([[-.5,-.3],[-.1,.2],[.4,-.1],[.7,.4]],1.1,l2);Z([[2.7,.3],[3.1,-.1],[3.6,.3],[3.9,-.2]],1.1,l2)}
  for(const s of S2)for(const[y,z]of[[29,-3],[24,4]])kri(WPN,[s*10,y,z],[s,(y-26)*.12,z*.1],8,2.3,ob,.9);for(const[x,z,h,r]of[[0,0,14,4],[5,3,10,3],[-5,-3,10.6,3.2],[2,-6,8.4,2.6],[-3,6,8.4,2.6]])lohe(WPN,[x,34.6-Math.abs(z)*.3,z],h,r,l1,l3,x?-.25*Math.sign(x):.1,z*.05)})}

 // =====================================================================================
 // 3B BERGRIESE: wandernder Berg. Gipfel als Kopf, rechts ein Nebengipfel, links Wiese mit Turm und Kiefern, Wasserfall als Bart, Hammer ist ein entwurzelter Baum mit Fels
 // =====================================================================================
 function* f3b(){B.SP=.74;const st='#8892a0',st2='#5f6978',st3='#aab4c0',sn=ton('#ffffff',1.12),sn2='#d6e6f6',gr='#6cae4a',gr2='#4a8438',ki='#2f7a4c',ki2='#1f5a3c',er='#6a4a34',er2='#4c3324',tk=ton('#3ff0e0',1.3),tk2=ton('#c8fff8',1.35),wa=ton('#58c8f4',1.12),wa2=ton('#e4fbff',1.2),zi='#c84a3a',li=ton('#ffd45a',1.35);
  // Schneekappe: unregelmaessiger Saum aus Zapfen um einen Kegel
  const kappe=(b,x,z,y0,r0,y1,n,q=1)=>{an(b);dreh([[y0,r0,r0,x,z],[y0+(y1-y0)*.4,r0*.68,r0*.68,x,z],[y1,.05,.05,x+q*.3,z]],{c:sn,n:9/B.SP,auf:1,sh:[.88,1.08]});for(let i=0;i<n;i++){const a=i/n*TAU+.2,l=(i%3+1)*(y1-y0)*.13;an(b);zacke([x+cos(a)*r0*.86,y0+1,z+sin(a)*r0*.86],[x+cos(a)*r0*1.02,y0-l*.4,z+sin(a)*r0*1.02],[x+cos(a)*r0*1.14,y0-l*1.3,z+sin(a)*r0*1.14],r0*.27,i%2?sn2:sn,5)}};
  an(HIP);W.dreh([[-6,8,10],[-1,10.4,12.6],[4,10.6,13]],{c:st2,n:9,sh:SF});for(let i=0;i<9;i++){const a=i/9*TAU+.3;fels(HIP,cos(a)*9.6,-3-(i%2)*2,sin(a)*11.8,3.4,4.2,3.8,i%2?st:st2,6,4)}for(let i=0;i<8;i++){const a=i/8*TAU;an(HIP);kug(cos(a)*10,2,sin(a)*12.4,3.6,1.8,4.2,i%2?gr:gr2,{n:8,m:5,sh:[.7,1.2]})}yield;
  an(CH);W.dreh([[-3,10,12.6],[2,12,15],[7,12.4,16],[11,10,13.4],[15,6.4,8.4]],{c:st,n:9,sh:SF});for(const s of S2){fels(CH,8,7.6,s*6.6,5.4,4.6,6.6,st3,7,5);fels(CH,8.6,.8,s*6,4,3.4,4.8,st,7,4);fels(CH,-8,5,s*6,6,7,7,st2,7,5)}
  // Wasserfall laeuft ueber die Brust, unten Gischt und ein kleiner Teich
  an(CH,2);rohr([[10,10,0],[13.4,6,.3],[13.2,1,-.3],[12,-3,0]],[2.6,2.4,2.8,2.2],wa,7);rohr([[12,9,-.6],[15.2,5.6,-.4],[15,1,-1],[13.4,-3,-.6]],[.8,1,1,.7],wa2,5);rohr([[12,9,1],[15,5,1.4],[14.6,.6,1],[13.2,-3,1.2]],[.6,.8,.7,.5],wa2,5);an(CH);for(let i=0;i<6;i++)kug(12+(i%2)*1.2,-3.6+(i%3)*.5,(i-2.5)*1.7,1.9,1.6,1.9,i%2?'#ffffff':'#d8f4ff',{n:7,m:4});
  // rechts Nebengipfel mit Schnee
  an(CH);W.dreh([[6,8.4,8.4,-3,12],[13,6.4,6.4,-3,12.4],[17.4,3.4,3.4,-3.4,12.6],[21,.1,.1,-3.6,12.8]],{c:st,n:7,sh:SF});kappe(CH,-3.4,12.6,15.4,4.9,22,7);kiefer(CH,[4,11,9.4],[.25,1,.05],9,ki,ki2,3);kiefer(CH,[-9,10,8.6],[-.3,1,.2],10,ki2,ki,3);yield;
  // links Wiese mit Turm und Kiefern
  an(CH);W.dreh([[4,8.6,8.6,-2,-12],[11,8.6,8.4,-2,-12.6],[13,7.6,7.4,-2,-12.8]],{c:st2,n:8,sh:SF});W.kug(-2,13,-12.8,8.4,2.4,8.2,gr,{n:10,m:5,sh:[.65,1.2]});for(let i=0;i<7;i++){const a=i/7*TAU;an(CH);zacke([-2+cos(a)*7,13,-12.8+sin(a)*7],[-2+cos(a)*8.6,11,-12.8+sin(a)*8.4],[-2+cos(a)*9,8.6-(i%2)*1.6,-12.8+sin(a)*8.8],1.9,i%2?gr2:gr,4)}
  klein(0.8,[-3,12.6,-10],()=>{an(CH);dreh([[13,3.7,3.7,-3,-12.6],[22,3.2,3.2,-3,-12.6]],{c:'#d8cbb0',n:9,sh:[.78,1.1]});dreh([[21.6,4.2,4.2,-3,-12.6],[23.6,4.3,4.3,-3,-12.6]],{c:'#b8a88a',n:9});dreh([[23.4,4.7,4.7,-3,-12.6],[31,.1,.1,-3,-12.6]],{c:zi,n:9,sh:[.75,1.2]});an(CH,2);for(const[y,a]of[[19.4,.2],[16,-.5],[18,2.6]])kug(-3+cos(a)*3.4,y,-12.6+sin(a)*3.4,.6,1.2,.8,li,{n:6,m:4});an(CH);rohr([[-3,30,-12.6],[-3,36,-12.6]],.35,er2,4);W.kug(-5,34.4,-12.6,2.2,1.4,.3,'#ffd040',{n:4,m:3,e:.6});kiefer(CH,[2.4,14,-15],[.12,1,-.15],10,ki,ki2,3);kiefer(CH,[-6.6,13.6,-17.4],[-.1,1,-.2],8.4,ki2,ki,2);kiefer(CH,[3,13.6,-9],[.15,1,.1],7,ki2,ki,2)});yield;
  // Arme bis zum Boden: Felsketten mit Moos, Faeuste wie Findlinge
  for(const[a,f,hd,s]of ARM){fels(a,0,1,s*.6,6.6,5.6,6.6,st2,7,5);fels(a,.4,7,0,5.2,5,5.2,st,7,5);an(a);W.kug(1.6,-1.6,s*2.6,5,2.6,4.6,gr,{n:7,m:4,sh:[1.2,.7]});fels(f,0,1,0,5,4.4,5,st2,7,4);an(f);W.dreh([[1,5],[5,7.6],[9,8.2],[12,6.6]],{c:st,n:7,sh:SF});fels(f,3.8,6,s*3.6,5,5.2,5,st3,6,4);an(f);W.kug(4.6,2.6,s*4,4,2.6,3.6,gr,{n:7,m:4,sh:[1.2,.7]});kiefer(f,[7,3.6,s*4.6],[.8,-.9,s*.5],7,ki,ki2,2);
   fels(hd,-.6,1.4,0,6.6,6.4,7.6,st2,7,5);for(let i=0;i<4;i++)fels(hd,4.6,4,(i-1.5)*3.6,3.3,3.7,1.95,i%2?st:st3,6,4);fels(hd,3.4,0,-s*6.6,3,2.4,2.6,st,6,4)}yield;
  for(const[t,s,f]of BEIN){an(t);W.dreh([[-2,6.4],[2,6.8],[7,5.8]],{c:st2,n:8,sh:SF});fels(s,1.4,.6,0,5.6,4.4,5.6,st3,7,5);an(s);W.dreh([[1,5.2],[4,6],[7,6.4]],{c:st,n:8,sh:SF});an(s);W.kug(2.4,-2.6,0,4.4,1.8,4.4,gr,{n:7,m:3,sh:[.7,1.2]});fels(f,1.4,-.4,0,7,3.2,6,st2,8,4);for(const z of[-3.6,0,3.6])fels(f,7.4,-1.1,z,2.5,1.9,2,st3,6,3);}yield;
  // Kopf: der Gipfel. Augen sind zwei Hoehlen mit tuerkisem Licht
  an(HD);W.dreh([[-4,10,10.4],[2,10,10.2],[7.4,7.8,8],[12,4.8,5],[16,2.2,2.3],[19.4,.1,.1]],{c:st,n:8,sh:SF});kappe(HD,0,0,10.8,6.3,21,9,0);for(const[x,z,h]of[[-5,4,7],[-4,-5,8.4]]){an(HD);W.dreh([[5,4,4,x,z],[5+h,.1,.1,x-.6,z*1.15]],{c:st3,n:6,sh:SF});W.dreh([[5+h*.5,2.4,2.4,x-.3,z*1.08],[5.6+h,.1,.1,x-.6,z*1.15]],{c:sn,n:6})}
  for(const s of S2){an(HD);kug(8.6,4.4,s*3.9,2.4,2.7,2.9,'#122028',{n:10,m:6});an(HD,2);B.kug(10.4,4,s*3.8,1,1.7,1.9,tk,{n:9,m:5});kug(11.1,4.2,s*3.7,.6,.9,1,tk2,{n:7,m:4});an(HD);W.kug(9.4,7.7,s*4,3,1.9,4.4,st2,{n:6,m:4,e:.7,sh:SF});kug(9.4,9.3,s*4,2.4,1,3.8,sn,{n:8,m:4});fels(HD,8.8,.2,s*6,2.8,2.8,3,st3,6,4)}fels(HD,10.8,2,0,2,3.4,2.2,st3,6,4);
  // Wasserfallbart: quillt aus dem Mund, rauscht an zwei Gliedern herab
  an(HD);kug(9.6,-2.2,0,2,1.8,4.6,'#122028',{n:9,m:4});for(let i=-3;i<=3;i++){const v=Math.abs(i);an(HD,2);rohr([[10-v*.4,-1.6,i*1.4],[12.8-v*.4,-3.4,i*1.7],[13.6-v*.5,-7+v*.6,i*1.9],[13.4-v*.5,-10+v*1.4,i*2]],[1.2,1.6,1.5,.3],v%2?wa2:wa,6)}
  for(const z of[-3.2,-1.1,1.1,3.2]){const v=Math.abs(z)>2;an(ZUS+4,2);rohr([[0,-2,z],[.5,1.6,z],[0,5,z]],[1.5,1.7,1.6],v?wa:wa2,6);an(ZUS+5,2);rohr([[0,-.4,z],[.4,2.4,z],[0,v?5:7,z]],[1.6,1.5,.4],v?wa:wa2,6)}an(ZUS+5);for(const z of[-3,-1,1,3])kug(.4,Math.abs(z)>2?5.4:7.4,z,1.5,1.4,1.5,'#ffffff',{n:6,m:4});yield;
  // Wolken und Voegel um den Gipfel (kreisen in zusatz)
  for(let i=0;i<3;i++){an(CAP+i);for(const[x,y,z,r]of[[0,0,0,2.6],[.3,-.3,3,2],[-.2,-.3,-3,2.1],[.2,1,1.2,1.9]])kug(x,y,z,r*.8,r*.72,r,'#ffffff',{n:7,m:4,sh:[.82,1.06]})}for(const b of[ZUS+6,ZUS+7]){an(b);kug(0,0,0,1.4,.5,.5,'#f4f0e4',{n:6,m:3});for(const s of S2)rohr([[.2,0,0],[0,1.1,s*2],[-.7,.4,s*3.8]],[.5,.4,.05],'#ffffff',4)}yield;
  // Hammer: Baumstamm, Fels mit Wurzeln, obendrauf Wiese und eine grosse Kiefer
  klein(0.84,N0,()=>{an(WPN);W.dreh([[-15,2.4],[-6,2],[6,2.1],[17,2.8]],{c:er,n:8,sh:[.8,1.15]});for(const[y,a]of[[-10,0],[-1,2],[8,4]])rohr([[cos(a)*2,y,sin(a)*2],[cos(a)*3.6,y+1.8,sin(a)*3.6]],[1,.5],er2,5);
  for(let i=0;i<7;i++){const a=i/7*TAU,l=5+(i%3)*2.4;an(WPN);rohr([[cos(a)*4.6,19,sin(a)*4.6],[cos(a)*7,16-l*.2,sin(a)*7],[cos(a+.3)*6.2,14-l*.7,sin(a+.3)*6.2],[cos(a+.5)*7.6,12-l,sin(a+.5)*7.6]],[1.7,1.2,.8,.06],i%2?er:er2,5)}
  an(WPN);W.dreh([[16,5],[19,8.6],[23,10.4]],{c:er2,n:8,sh:SF});fels(WPN,0,26.4,0,12,7.4,10.6,st,8,5);fels(WPN,8,25,3.4,5.6,5.6,5.8,st3,6,4);fels(WPN,-8,24.6,-3,5.6,5.8,6,st2,6,4);fels(WPN,2,24,-8,5,5,4.4,st3,6,4);an(WPN);W.kug(0,32.4,0,11,2.9,9.8,gr,{n:10,m:5,sh:[.65,1.2]});for(let i=0;i<8;i++){const a=i/8*TAU+.2;zacke([cos(a)*8.8,32.4,sin(a)*8],[cos(a)*11.4,30.4,sin(a)*10.2],[cos(a)*12,27.6-(i%2)*2,sin(a)*10.8],2.1,i%2?gr2:gr,4)}kiefer(WPN,[0,33,0],[0,1,0],19,ki,ki2,4);kiefer(WPN,[6,32.6,3.6],[.12,1,.1],9,ki2,ki,2);kiefer(WPN,[-5.6,32.6,-3.6],[-.12,1,-.1],10,ki,ki2,2)})}

 // =====================================================================================
 // MASSE, EIGENE KNOCHEN, HALTUNG
 // =====================================================================================
 const MASSE={'1.0':{kl:20.5},'1.1':{kl:24.9},'2.0':{sh:[8.4,11.6],ua:9.4,kl:24},'2.1':{hh:12.8,sh:[9.2,11.2],os:6,us:6.2,kl:26.9},'3.0':{hh:13,ta:2.8,ha:11,kh:24,sh:[9.4,14.4],bm:7,oa:9.8,ua:10.4,hw:6.6,os:6.3,us:6.6,kn:3,kl:23.8,ro:9},'3.1':{hh:12.8,ta:3,ha:12,kh:26,sh:[9.4,15.6],bm:7,oa:11,ua:11.6,hw:6.8,os:6.2,us:6.6,kn:3.2,kl:24.4,ro:9.6}};
 // Bart, der von einem Punkt am Kopf haengt und beim Laufen nachschwingt. L = Laenge des ersten Glieds, g = Neigung nach vorn
 const BF=[[1,0,0],[0,1,0],[0,0,1]];
 function bart(x,ort,L,g){const S=x.S,q=S.brB||(S.brB=new Float64Array(8)),z=[klemm(-x.vf*.2,-.35,.5),klemm(-x.vs*.2,-.4,.4)];for(let i=0;i<x.dt;i++)for(let j=0;j<4;j++){const k=j*2,t=j<2?z[j]:q[k-4]*1.4;q[k+1]=(q[k+1]+(t-q[k])*.1)*.86;q[k]+=q[k+1]}
  let o=add(x.ko,ap(x.Mk,ort));for(let i=0;i<2;i++){const a=g+q[i*4]+.05*sin(x.tk*.06-i),b=q[i*4+2]+.05*sin(x.tk*.045-i*.8),Y=nrm(ap(x.Mc,[sin(a),-cos(a),b])),Z=quer(ap(x.Mc,[0,0,1]),Y);x.setz(ZUS+4+i,[crs(Y,Z),Y,Z],o);o=add(o,[Y[0]*L,Y[1]*L,Y[2]*L])}}
 const gross=(R,f)=>R.map(v=>[v[0]*f,v[1]*f,v[2]*f]),glied=(x,b,a,e,h)=>{const Y=nrm([e[0]-a[0],e[1]-a[1],e[2]-a[2]]),X=quer(h,Y);x.setz(b,[X,Y,crs(X,Y)],a)};
 const Z3={
  // Kette und Keil haengen dem Griff nach
  '2.0'(x){const S=x.S,p=x.p,m=p.mv,an=(x.art==='light'||x.art==='special'||x.art==='sprung')&&(!m||p.at>2),L=an?20:12,Y=x.Yw,z=[x.wr[0]+Y[0]*L,x.wr[1]+Y[1]*L,x.wr[2]+Y[2]*L];if(!S.brK||!(Math.abs(S.brK[0][0]-z[0])<90))S.brK=[z.slice(),[0,0,0]];const[k,v]=S.brK;for(let i=0;i<x.dt;i++)for(let j=0;j<3;j++){v[j]=(v[j]+(z[j]-k[j])*(an?.5:.22)-(j===1?.12:0))*(an?.6:.76);k[j]+=v[j]}if(!x.lieg&&k[1]<6)k[1]=6;
   const a=x.wr,c=[(a[0]+k[0])/2+Y[0]*3,(a[1]+k[1])/2-(an?0:3),(a[2]+k[2])/2+Y[2]*3];if(!x.lieg&&c[1]<3)c[1]=3;const pt=t=>{const u=1-t;return[0,1,2].map(j=>u*u*a[j]+2*u*t*c[j]+t*t*k[j])};
   for(let i=0;i<7;i++){const t=(i+.8)/8,A=pt(t-.05),E=pt(t+.05),D=nrm([E[0]-A[0],E[1]-A[1],E[2]-A[2]]),X=quer(Math.abs(D[1])>.95?[1,0,0]:[0,1,0],D);x.setz(CAP+i,[X,D,crs(X,D)],pt(t))}
   let D=nrm([k[0]-c[0],k[1]-c[1],k[2]-c[2]]);if(!x.lieg){const u=Math.max(D[1],(5-k[1])/20);if(u!==D[1]){const l=Math.hypot(D[0],D[2])||1,q=Math.sqrt(Math.max(0,1-u*u))/l;D=[D[0]*q,u,D[2]*q]}}const X=quer(Math.abs(D[1])>.95?[1,0,0]:[0,1,0],D),q=crs(X,D);x.setz(CAP+7,[q,D,crs(q,D)],k);x.s.brK=x.we([k[0]+D[0]*7,k[1]+D[1]*7,k[2]+D[2]*7])},
  '2.1'(x){const t=x.tk*.03,A=add(x.cb,ap(x.Mc,[0,15,-13]));for(let i=0;i<4;i++){const a=t+i*1.6,o=add(A,ap(x.Mc,[cos(a)*(5+i*.6),sin(t*1.7+i*2)*1.6+(i%2)*3,sin(a)*(4+i*.5)]));x.setz(ZUS+i,mm(x.Mc,rot(a*1.3,sin(t+i),i)),o)}},
  // Lavaarme, Rauch, Lavatropfen, Bart
  '3.0'(x){const S=x.S,p=x.p,t=x.tk,art=x.art,m=p.mv||{s:6,a:4,r:11},k=p.at;let hoch=0,wurf=0;if(art==='light'){wurf=huegel(k,m.s-3,m.s+9)}else if(art==='special')wurf=huegel(k,m.s-5,m.s+12);if(art==='ult'||art==='sprung'||art==='sieg')hoch=1;S.brH=(S.brH||0)+(hoch-(S.brH||0))*Math.min(1,.18*x.dt);hoch=S.brH;
   for(const[b,s]of[[ZUS,1],[ZUS+2,-1]]){const A=add(x.cb,ap(x.Mc,[-7.6,9,s*7])),w=wurf*(art==='light'?(S.nr%2?s>0:s<0)?1:.3:1),q=[-6+sin(t*.05+s)*1.2+w*24+hoch*4,9+sin(t*.07+s*1.3)*1.2-w*4+hoch*7,s*(12+sin(t*.043)*1.2+hoch*1.5)],[e,h]=ik(A,add(A,ap(x.Mc,q)),11,11,ap(x.Mc,[-.6,-.3,s]));glied(x,b,A,e,ap(x.Mc,[1,.2,0]));glied(x,b+1,e,h,ap(x.Mc,[1,.1,0]))}
   const T=add(x.ko,ap(x.Mk,[0,11,0]));x.s.brT=x.we(T);for(let i=0;i<4;i++){const u=(t*.0085+i*.25)%1,f=(.3+u*0.42)*(u>.75?(1-u)*4:1)*Math.min(1,u*8),v=u*TAU+i*2;x.setz(CAP+i,gross(rot(v,0,0),Math.max(.02,f)),[T[0]-u*u*9+sin(v)*1.4,T[1]+2+u*9,T[2]+cos(v*.8+i)*3]);
    const w=(t*(.02+hoch*.012)+i*.25+.1)%1,a=i*1.7+Math.floor((t*(.02+hoch*.012)+i*.25+.1))*2.1,g=(1-w*.4)*Math.min(1,w*10);x.setz(CAP+4+i,gross(BF,Math.max(.02,g)),[T[0]+cos(a)*w*(9+hoch*7),Math.max(1,T[1]+w*(20+hoch*30)-w*w*(30+hoch*26)),T[2]+sin(a)*w*(9+hoch*7)])}
   bart(x,[12.4,-9.6,0],5,.14)},
  // Wolken, Voegel, Bart
  '3.1'(x){const t=x.tk,T=add(x.ko,ap(x.Mk,[0,0,0]));x.s.brT=x.we(add(x.ko,ap(x.Mk,[0,19,0])));for(let i=0;i<3;i++){const a=-t*.011+i*2.094,r=[10.6,9.8,11][i];x.setz(CAP+i,rot(-a,0,0),[T[0]+cos(a)*r-1,T[1]+11+i*2+sin(t*.03+i)*.8,T[2]+sin(a)*r])}
   for(let i=0;i<2;i++){const a=t*.035+i*2.6,r=9+i*2;x.setz(ZUS+6+i,rot(-a-1.57,.1,.35),[T[0]+cos(a)*r,T[1]+19+i*2.4+sin(t*.06+i*2)*1.6,T[2]+sin(a)*r])}bart(x,[13,-8.6,0],5.2,.1)}};

 // Haltung: die grossen Formen stehen breiter und greifen weiter
 const breit=(Z,r,f,c)=>{for(let i=0;i<3;i++){Z[O.R+i]*=r;Z[O.L+i]*=r}Z[O.A+2]*=f;Z[O.B+2]*=f;Z[O.y+1]+=c;return Z};
 const HALT={'2.0':X=>breit(X.Z,1.0,1.0,.07),'3.0':X=>breit(X.Z,1.12,1.24,0),'3.1':X=>breit(X.Z,1.14,1.24,.02)};

 // =====================================================================================
 // BEWEGUNGEN. Treffer: Angriff Bild 8 (Ende 40), Spezial Bild 10 (Ende 28), Ultimate Absprung Bild 6, Flug 44 Bilder, dann Landung
 // =====================================================================================
 const POS={},po=(X,id,L)=>POS[id]||(POS[id]=L.map(q=>P(X.I,q)));
 const steh=(id,L,l)=>{const f=X=>{X.S.frei=1;return leben(X,po(X,id,L)[0],l)};f.I=X=>po(X,id,L)[0];return f};
 // Schlagfolge: L = Ausholen, Durchzug, Treffer, Nachschwung, Ruhe. nach = Bild des zweiten Aufpralls (1A)
 const schlag=(X,I,L,o={})=>{const{k,s,e}=X,[A,D,T,F,N]=L;X.S.frei=o.frei??1;X.S.bwB=o.tief||0;const K=[[0,I,'h'],[s-(o.hol||2),A],[s-.6,D],[s+.1,T],[s+2.4,F]];if(o.nach)K.push([s+o.nach-4,o.nach2,'h'],[s+o.nach-.6,o.nach2],[s+o.nach+.6,T],[s+o.nach+3,F]);K.push([Math.max(s+(o.ruh||8),s+(o.nach||0)+8),N,'h'],[e+2,mi(N,I,.94),'h']);
  const Z=bahn(K,k,o.vor||[1.2,.6,.3,0,-.4,.8]);if(o.fuss){tritt(Z,o.fuss,k,1,s,o.hub||2.6);tritt(Z,o.fuss,k,e-11,e,1.6)}return fuesse(X,Z,6.4,3.6,o.br||6)};
 const S1A=steh('1as',[{H:[0,-.2,0],y:[-.24,.06,0],c:[-.1,.06,0],R:[6, -2, 12.6],L:[4, -8, -14],W:[-0.56, 0.6, 0.56],E:[0.6, 0.8, 0]}],{g:1,b:1.3,w:.5}),
  S1B=steh('1bs',[{H:[0,-.2,0],y:[-.2,.02,0],c:[-.1,.02,0],R:[7, -3, 12.4],L:[5, -7, -14],W:[-0.5, 0.7, 0.5],E:[0.7, 0.7, 0]}],{g:1.2,b:1.3,w:.6}),
  S2A=steh('2as',[{H:[1,-1.8,0],y:[-.3,.3,0],c:[-.1,.18,0],n:[.14,-.36,0],R:[9,-1,13],L:[9,-12,-14],W:[.75,-.62,.2],E:[1,0,0],A:[-3,0,8,0],B:[4,0,-7.6,0]}],{g:1,b:1.6,w:0}),
  S2B=steh('2bs',[{H:[0,.4,0],y:[-.3,-.05,0],c:[-.12,-.06,0],n:[.3,0,0],R:[5,-3.4,12.6],L:[2,-9,-14],W:[-0.5, 0.68, 0.52],E:[0.7, 0.7, 0],A:[-3,0,6.6,0],B:[4,0,-6,0]}],{g:.6,b:1,w:.3}),
  S3A=steh('3as',[{H:[0,-.6,0],y:[-.16,.08,0],c:[-.08,.06,0],n:[.05,-.06,0],R:[6, -2, 13.6],L:[8, -6, -14],W:[-0.62, 0.5, 0.6],E:[0.6, 0.8, 0],A:[-2,0,7,0],B:[3,0,-7,0]}],{g:1,b:2,w:.4}),
  S3B=steh('3bs',[{H:[0,-.6,0],y:[-.14,.1,0],c:[-.08,.08,0],n:[.05,-.1,0],R:[5, -3, 14],L:[6, -11, -14],W:[-0.6, 0.52, 0.6],E:[0.6, 0.8, 0],A:[-2,0,7,0],B:[3,0,-7,0]}],{g:1.4,b:2,w:.3,t:.036});
 // Ueber den Kopf und in den Boden. h = Sprunghoehe, v = wie weit die linke Hand mithilft
 const kopf=(h=0,l=-12)=>[{H:[-3,1,.6],y:[-.42,-.3,.06],c:[-.44,-.36,.08],n:[.2,.22,0],R:[-3,14.6,7],L:[8,2,l],W:[-.82,.56,.15],E:[.56,.82,0],A:[-6,h*.4,7,.2],B:[4,h*.3,-6.6,0],s:[1.09,0,h*.5]},
  {H:[2,-.4,.2],y:[0,.1,0],c:[0,.06,0],R:[8,12.6,5],L:[6,0,l-1],W:[.42,.9,.05],E:[.9,-.42,0],A:[-7,h*.5,7,.4],B:[8,h*.5,-6.6,-.1],s:[1.07,0,h]},
  {H:[5,-5,0],y:[.2,.44,-.03],c:[.24,.36,-.05],n:[-.06,-.16,0],R:[13,-2.6,1.4],L:[1,-2,l-2],W:[.95,-.2,-.05],E:[-.2,-.95,0],A:[-7.6,0,7,.55],B:[9,0,-6.6,0],s:[.87,0,0]},
  {H:[5,-5.6,0],y:[.26,.5,-.04],c:[.32,.42,-.06],n:[-.1,-.24,0],R:[12,-4,0],L:[-1,-1,l-2],W:[.94,-.24,-.12],E:[-.24,-.94,0],A:[-7.6,0,7,.6],B:[9.4,0,-6.6,0],s:[.84,0,0]},
  {H:[3,-3,0],y:[.1,.24,0],c:[.14,.18,0],n:[-.05,-.12,0],R:[11,-2,6],L:[2,-5,l-2],W:[.7,.6,.16],E:[.6,-.7,0],A:[-6,0,7,.3],B:[7.6,0,-6.6,0]}];
 // Weiter Schwung von rechts hinten flach nach links vorn
 const rund=(l=-12)=>[{H:[-3,-2.4,1.4],y:[-1,.02,.08],c:[-.8,-.04,.12],n:[.4,.04,-.07],R:[-8,5,12],L:[10,2,-6],W:[-.84,.42,.36],E:[.4,.85,0],A:[-7,0,7,0],B:[4,0,-6.6,0],s:[.95,0,0]},
  {H:[2,-3.4,.4],y:[-.1,.2,0],c:[-.2,.12,.02],R:[7,1.6,14],L:[5,-1,l],W:[.42,.02,.92],E:[.2,-.5,-1],A:[-8,0,7,.3],B:[9,1.2,-6.6,-.1],s:[1.04,0,0]},
  {H:[5.6,-4.6,-.2],y:[.4,.34,-.05],c:[.42,.28,-.08],n:[-.16,-.12,0],R:[14,-1.6,2],L:[0,-3,l-1],W:[.98,-.12,-.1],E:[0,-.6,-1],A:[-9,0,7,.6],B:[11,0,-6.6,0],s:[.95,0,0]},
  {H:[5.8,-4.8,-1],y:[.74,.3,-.1],c:[.9,.22,-.15],n:[-.3,-.06,.06],R:[7,-2.6,-8],L:[-3,-4,l-1],W:[.1,-.04,-1],E:[-1,-.3,0],A:[-9,0,7,.75],B:[12,0,-6.6,0],s:[.96,0,0]},
  {H:[3.6,-3,-.6],y:[.44,.2,-.05],c:[.5,.14,-.08],n:[-.14,-.04,0],R:[8,-2,-5],L:[0,-5,l-1],W:[.2,.5,-.84],E:[-.8,-.3,-.4],A:[-7,0,7,.5],B:[9.6,0,-6.6,0]}];
 // Linke Faust in den Boden, die Waffe bleibt hinten
 const faustL=(w=[-.1,.94,.3])=>[{H:[-2.4,.4,-1],y:[.6,-.22,-.06],c:[.6,-.26,-.1],n:[-.3,.14,0],R:[5,-3,13],L:[-3,14,-11],W:w,A:[4,0,7,0],B:[-6,0,-7,.2],s:[1.07,0,1]},
  {H:[2,-.6,0],y:[.1,.1,0],c:[.14,.06,0],R:[3,-3,14],L:[9,12,-6],W:w,A:[7,.8,7,0],B:[-7,0,-7,.4],s:[1.06,0,1.6]},
  {H:[5.4,-5.4,0],y:[-.3,.46,.04],c:[-.3,.4,.06],n:[.1,-.2,0],R:[-1,-2,15],L:[14,-9,-3.6],W:w,A:[8.6,0,7,0],B:[-8,0,-7,.6],s:[.86,0,0]},
  {H:[5.4,-6,0],y:[-.36,.5,.04],c:[-.36,.44,.06],n:[.12,-.28,0],R:[-2,-2,15],L:[13,-10,-2],W:w,A:[8.6,0,7,0],B:[-8,0,-7,.6],s:[.83,0,0]},
  {H:[3,-3.4,0],y:[-.2,.26,0],c:[-.18,.22,0],n:[.05,-.16,0],R:[2,-4,15],L:[11,-8,-9],W:w,A:[7,0,7,0],B:[-6,0,-7,.3]}];
 const mal=(L,f)=>L.map((q,i)=>Object.assign({},q,f(q,i)||{}));
 // Zug ohne Rueckweg (Spezial): [[Bild,Pose],...]
 const zug=(X,id,L,T,I)=>{const Q=po(X,id,L);X.S.frei=1;return bahn([[0,I,'h'],...T.map(([t,i,w])=>[t,Q[i],w]),[X.e+2,mi(Q[T[T.length-1][1]],I,.9),'h']],X.k,[.6,.4,.2,0,-.3,.3])};
 // Absprung, Flug und Landung einer Form. L = Hocke, Aufstieg, Scheitel, Sturz, Einschlag, Nachspiel
 const sprung=(id,L,o={})=>({ult(X){const Q=po(X,id,L);X.S.frei=1;const Z=bahn([[0,X.I,'h'],[X.s-1,Q[0]],[X.s+9,Q[0],'h']],X.k);Z[O.H+2]+=.5*sin(X.k*2.4)*huegel(X.k,1,7);return Z},
  sprung(X){const Q=po(X,id,L),t=X.k;X.S.frei=o.frei??1;let Z=bahn([[0,Q[0]],[5,Q[1]],[18,Q[2]],[o.sturz||32,Q[2]],[40,Q[3]],[44,Q[4]],[60,Q[4]]],t,[0,0,0,0,0,0]);return o.flug?o.flug(X,Z,t)||Z:Z},
  landung(X){const Q=po(X,id,L),t=X.tk-(X.S.lT??X.tk);X.S.frei=1;X.S.bwB=4;const Z=bahn([[0,Q[4]],[3,Q[4]],[9,Q[5]],[26,Q[5],'h']],t);Z[O.H+1]-=1.6*wipp(t,.9,.2);return Z}});
 const hocke={H:[-1.6,-6.4,0],y:[-.2,.42,0],c:[-.1,.28,0],n:[0,-.3,0],R:[2,-6,12],L:[6,-8,-13],W:[-.86,-.2,.4],E:[0,-1,0],A:[-5,0,8,.3],B:[4.4,0,-8,0],s:[.76,0,0]},
  auf={H:[0,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,.2,0],R:[3,13,9],L:[4,11,-13],W:[-.6,.8,.1],E:[.8,.6,0],A:[-5,1,6,.9],B:[-2,2,-6,.8],s:[1.14,0,0]},
  scheitel={H:[0,2,0],y:[-.1,-.16,0],c:[0,-.4,0],n:[0,.3,0],R:[-2,15.4,6],L:[2,14,-11],W:[-.95,.2,0],E:[.2,.95,0],A:[-3,6,7,.5],B:[2,7,-7,.4],s:[1.04,0,0]},
  sturz={H:[2,1,0],y:[0,.2,0],c:[0,.16,0],n:[0,-.1,0],R:[8,13.6,3],L:[6,11,-8],W:[.3,.95,0],E:[.95,-.3,0],A:[-4,4,7.6,.4],B:[4,5,-7.6,0],s:[1.12,0,0]},
  tief={H:[4,-7.4,0],y:[0,.52,0],c:[0,.44,0],n:[0,-.34,0],R:[13,-2.6,3],L:[12,-8,-8],W:[.92,-.22,0],E:[-.22,-.92,0],A:[-7.4,0,9.4,.5],B:[7.4,0,-9.4,0],s:[.7,0,0]},
  bruell={H:[1,-1,0],y:[0,-.12,0],c:[0,-.32,0],n:[0,.34,0],R:[2,2,18],L:[2,2,-18],W:[-.1,.95,.3],E:[1,.1,0],A:[-4,0,8.6,.1],B:[4,0,-8.6,0],s:[1.05,0,0]};
 const flugL=f=>{const L=[hocke,auf,scheitel,sturz,tief,bruell];for(const i in f)L[i]=Object.assign({},L[i],f[i]);return L};

 const BW={
  // Steinbrecher: hoch ueber den Kopf, die Federn werfen den Hammer zurueck und er schlaegt ein zweites Mal ein
  '1.0':{steh:S1A,light(X){const r=X.nr%2,L=po(X,'1al'+r,r?mal(rund(-13),(q,i)=>i>1?{W:[[.98,-.12,-.1],[.8,-.2,-.5],[.5,.6,-.4]][i-2],R:[[14,-1.6,2],[12,-3,-2],[10,-1,0]][i-2]}:0):kopf(2,-13)),[n]=po(X,'1an',[{H:[1,-.6,0],y:[.06,-.06,0],c:[.04,-.12,0],n:[0,.04,0],R:[8,9.6,4],L:[5,1,-13],W:[.3,.95,.05],E:[.95,-.3,0],A:[-7,0,7,.3],B:[8,0,-6.6,0],s:[1.08,0,1]}]);return schlag(X,S1A.I(X),L,{nach:14,nach2:n,fuss:'B',tief:3})}},
  // Bergwanderer: der Kloeppel schlaegt hinten den Gong an und dann vorn in den Boden, der Koerper schwingt nach
  '1.1':{steh:S1B,light(X){const r=X.nr%2,L=po(X,'1bl'+r,mal(r?rund(-14):kopf(3,-14),(q,i)=>i?0:{R:[-7,11,r?9:4],W:[-.96,.1,r?-.2:-.1],c:[r?-.5:.1,-.4,0],n:[r?.4:-.1,.2,0]})),Z=schlag(X,S1B.I(X),L,{fuss:r?'A':'B',ruh:12,tief:3}),q=huegel(X.k,X.s+1,X.e-6)*sin((X.k-X.s)*1.3);Z[O.c]+=.05*q;Z[O.n+2]+=.05*q;Z[O.s]+=.02*q;return Z}},
  // Spaltenreisser: Keil an der Kette, abwechselnd von oben und als weiter Bogen, die linke Felsfaust reisst mit auf
  '2.0':{steh:S2A,light(X){const r=X.nr%2,L=po(X,'2al'+r,r?mal(kopf(6,-12),(q,i)=>({L:[[-2,14,-10],[7,12,-7],[13,-8,-6],[13,-9.6,-5],[10,-10,-11]][i]})):mal(rund(-13),(q,i)=>({H:[q.H[0],q.H[1]-1.4,q.H[2]],L:[[8,-9,-12],[6,-10,-12],[4,-11,-13],[4,-11.6,-13],[7,-12,-13]][i]})));return schlag(X,S2A.I(X),L,{fuss:'B',hub:3.4,tief:3,br:7.6,hol:2.6})},
   special(X){return zug(X,'2az',[Object.assign({},kopf(5)[0],{L:[-1,15,-9]}),Object.assign({},tief,{L:[13,-10,-6]}),Object.assign({},tief,{y:[-.4,.5,0],L:[13,-11,-13],R:[10,-6,12],W:[.8,-.3,.5]})],[[X.s-3,0],[X.s+.2,1],[X.s+3,1],[X.s+9,2,'h'],[X.e-5,2]],S2A.I(X))},
   ...sprung('2au',flugL({5:{H:[1,-3,0],y:[0,.2,0],c:[0,.02,0],n:[0,.1,0],R:[8,-2,18],L:[8,-10,-17],W:[.8,-.4,.5]}}))},
  // Titan: Saeule wie ein Schlagholz, jeder zweite Schlag von oben mit einem Schritt
  '2.1':{steh:S2B,light(X){const r=X.nr%2,L=po(X,'2bl'+r,r?mal(rund(-13),(q,i)=>({y:[q.y[0]*1.15,q.y[1],q.y[2]],L:[[9,6,2],[8,0,2],[8,-2,-8],[-2,-3,-13],[0,-5,-14]][i]})):kopf(5,-6));return schlag(X,S2B.I(X),L,{fuss:'B',hub:4,tief:4,hol:1.8,ruh:10,vor:[1.4,.8,.4,0,-.3,.8]})},
   special(X){return zug(X,'2bz',[Object.assign({},kopf(4)[0],{L:[1,14,0]}),Object.assign({},tief,{L:[9,-4,4]}),{H:[3,-2,0],y:[-.1,.1,0],c:[-.1,-.1,0],n:[0,.1,0],R:[10,2,8],L:[12,8,-12],W:[.5,.86,.1],E:[.86,-.5,0],A:[-6,0,7,.3],B:[7,0,-7,0]}],[[X.s-3,0],[X.s+.2,1],[X.s+4,1],[X.s+11,2,'h'],[X.e-3,2]],S2B.I(X))},
   ...sprung('2bu',flugL({2:{L:[-1,15,0]},3:{L:[8,12,0]},4:{L:[10,-4,5]},5:{H:[0,.4,0],c:[0,-.2,0],R:[5,-3,14],L:[8,13,-12],W:[-.3,.9,.3]}}))},
  // Vulkankoenig: Hammer von oben, dann die linke Felsfaust; die Lavaarme werfen mit (zusatz)
  '3.0':{steh:S3A,light(X){const r=X.nr%2,L=po(X,'3al'+r,r?faustL([.05,.9,.4]):kopf(2,-15));return schlag(X,S3A.I(X),L,{fuss:r?'A':'B',hub:3.6,tief:5,br:8.4,ruh:11,vor:[1.6,.9,.5,0,-.3,.6]})},
   special(X){return zug(X,'3az',[{H:[-3.4,-1,0],y:[0,-.3,0],c:[0,-.46,0],n:[0,.36,0],R:[-2,13,14],L:[-2,13,-14],W:[-.7,.7,.2],E:[.7,.7,0],A:[-5,0,8,.2],B:[4,0,-8,0],s:[1.1,0,0]},{H:[5,-6.4,0],y:[0,.56,0],c:[0,.44,0],n:[0,-.3,0],R:[13,-4,8],L:[13,-9,-8],W:[.92,-.2,.1],E:[-.2,-.92,0],A:[-7.6,0,9,.5],B:[7.6,0,-9,0],s:[.78,0,0]},{H:[4.4,-5.6,0],y:[0,.44,0],c:[0,.3,0],n:[0,-.02,0],R:[12,-5,10],L:[12,-10,-10],W:[.9,-.1,.2],E:[-.1,-.9,0],A:[-7.4,0,9,.5],B:[7.6,0,-9,0],s:[.92,0,0]}],[[X.s-3,0],[X.s-1.6,0],[X.s+.2,1],[X.s+4,2,'h'],[X.e-4,2]],S3A.I(X))},
   ...sprung('3au',flugL({1:{R:[1,12,15],L:[1,12,-15]},2:{R:[-2,14,13],L:[-2,14,-14],W:[-.8,.5,.3]},5:{H:[1,-1.6,0],c:[0,-.4,0],n:[0,.42,0],R:[4,8,18],L:[4,10,-18],W:[-.2,.95,.25]}}))},
  // Bergriese: Hammer als flacher Schwung, dann die linke Faust; schwer und mit langem Nachdruck
  '3.1':{steh:S3B,light(X){const r=X.nr%2,L=po(X,'3bl'+r,r?faustL([.1,.96,.26]):mal(rund(-15),(q,i)=>({R:[q.R[0],q.R[1]+(i<2?2:1),q.R[2]]})));return schlag(X,S3B.I(X),L,{fuss:r?'A':'B',hub:4.4,tief:5,br:8.4,ruh:13,hol:1.6,vor:[1.8,1,.5,0,-.2,.6]})},
   // beide Faeuste in den Boden, dann hebt er die Bergkette hoch
   special(X){return zug(X,'3bz',[{H:[1,-7,0],y:[0,.5,0],c:[0,.44,0],n:[0,-.3,0],R:[12,-9,10],L:[12,-11,-10],W:[-.5,.8,.3],E:[.8,.5,0],A:[-5,0,9,.3],B:[5,0,-9,0],s:[.76,0,0]},{H:[1.6,1,0],y:[0,-.16,0],c:[0,-.34,0],n:[0,.24,0],R:[9,12,14],L:[9,12,-14],W:[-.2,.96,.2],E:[1,.2,0],A:[-5,0,8.6,.2],B:[5,0,-8.6,0],s:[1.1,0,0]}],[[X.s-4,0],[X.s-1,0],[X.s+3,1],[X.s+10,1],[X.e-2,1,'h']],S3B.I(X))},
   // faellt wie ein Berg: Knie angezogen, beide Faeuste ueber dem Kopf, kein Ueberschlag
   ...sprung('3bu',flugL({0:{H:[-1,-7.6,0],R:[6,-10,11],L:[6,-12,-11],W:[-.6,.7,.3]},2:{R:[0,15,6],L:[0,15,-7],W:[-.9,.3,.1],A:[2,7,8,0],B:[3,7,-8,0]},3:{R:[7,14,4],L:[7,14,-5],A:[2,6,8.6,0],B:[3,6,-8.6,0]},4:{R:[13,-4,6],L:[13,-10,-7],y:[0,.56,0]},5:{H:[2,-3,0],y:[0,.14,0],c:[0,-.1,0],n:[0,.16,0],R:[8,0,17],L:[9,-9,-16],W:[.2,.95,.2]}}),{sturz:34,flug(X,Z,t){Z[O.y+2]+=.06*sin(t*.5)*huegel(t,4,40)}})}};

 // =====================================================================================
 // EFFEKTE
 // =====================================================================================
 const{decke,ball,spane,brocken,bogen,stern,rn,ERDE,STEIN}=FX3.W,PI=3.1416,YS=1.25,modell=(f,n,o)=>EVO3.modell(1,()=>{B.SP=1;KL=RL=0;f()},n,o);
 const M={
  // Stueck einer gluehenden Spalte, 12 lang
  spalt:modell(()=>{W.GL=2;B.rohr([[-8,.6,.6],[-3,.8,-1.2],[2,.8,1.4],[8,.6,-.5]],[.8,2.6,2.6,.8],'#ff6a14',5);B.rohr([[-5,1.4,.2],[0,1.8,0],[5,1.4,0]],[.3,1.5,.3],'#ffe48a',4);W.GL=0;for(const[x,z,h,s]of[[-4,-3.6,3,-1],[2,-4,5,-1],[-1,4,4.4,1],[5,3.6,2.8,1]])B.dreh([[-1,2.2,1.8,x,z],[h*.6,1.3,1.1,x,z+s*1.2],[h,.05,.05,x,z+s*2]],{c:'#54474c',n:5,sh:[.7,1.25]})},130,{rand:.35}),
  // Berg mit Schneekappe, 26 hoch
  berg:modell(()=>{W.GL=0;B.dreh([[-2,11],[6,8],[14,4.8],[21,1.8],[26,.05]],{c:'#8892a0',n:7,sh:[.7,1.2]});for(const[x,z,h,r]of[[7,4,13,5],[-6,6,11,5],[-3,-8,15,5.4],[8,-5,9,4.4]])B.dreh([[-2,r,r,x,z],[h*.55,r*.55,r*.55,x*.9,z*.9],[h,.05,.05,x*.8,z*.8]],{c:'#707a8a',n:6,sh:[.7,1.2]});W.GL=2;B.dreh([[15,4.9],[20,2.8],[26.6,.05]],{c:'#ffffff',n:7,auf:1,sh:[.9,1.05]});for(let i=0;i<5;i++){const a=i*1.257;B.zacke([cos(a)*3.8,16,sin(a)*3.8],[cos(a)*4.9,14,sin(a)*4.9],[cos(a)*5.8,11.4-i%2*1.6,sin(a)*5.8],1.4,'#eaf4ff',4)}},100,{rand:.5}),
  // Marmorsaeule mit Goldring, 34 hoch, oben abgebrochen
  saul:modell(()=>{W.GL=0;B.dreh([[-3,8.4],[2,8.4],[3,6.4]],{c:'#d4ccbe',n:10,sh:[.8,1.1]});B.dreh([[2,5.4],[28,4.7]],{c:'#f1ece2',n:12,sh:[.78,1.08]});for(let i=0;i<7;i++){const a=i*.8976;B.rohr([[cos(a)*5.3,4,sin(a)*5.3],[cos(a)*4.7,26,sin(a)*4.7]],.62,'#cfc6b6',4)}for(let i=0;i<4;i++){const a=i*1.57+.4;B.zacke([cos(a)*2.4,27,sin(a)*2.4],[cos(a)*2.8,30,sin(a)*2.8],[cos(a)*2.2,32+i%2*3,sin(a)*2.2],2,'#f1ece2',5)}W.GL=1;for(const y of[4,25])B.reif(y,y<9?5.9:5.4,1.6,'#e8b43a')},40,{rand:.45}),
  // Lavabrocken: gluehende Kugel mit dunklen Schollen, Halbmesser 6
  glut:modell(()=>{W.GL=2;B.kug(0,0,0,5.2,5.2,5.2,'#ff8a1c',{n:9,m:6});B.kug(0,0,0,5.5,2.2,3,'#ffe27a',{n:8,m:4});W.GL=0;for(const[x,y,z,q]of[[3,3,1,3],[-3,2.6,2.4,3],[0,-3.4,3,3],[-2,2,-4,3],[3.4,-2,-3,3],[-4,-2.4,-1,2.8]])B.kug(x,y,z,q,q*.86,q,'#54444c',{n:6,m:4,e:.8,sh:[.7,1.25]})},40,{rand:.45}),
  // Lavasaeule, 100 hoch, unten 20 breit: heller Kern, gedrehte Straenge
  lava:modell(()=>{W.GL=2;B.dreh([[-2,20],[8,14],[26,10.4],[80,10],[100,13]],{c:'#ff8a1c',n:12,auf:1,sh:[.95,1.08]});for(let i=0;i<6;i++){const L=[];for(let j=0;j<=7;j++){const a=i*1.047+j*.52,y=j*14.2,q=[19,13,10.8,10.4,10.2,10.2,11,13.4][j];L.push([cos(a)*q,y,sin(a)*q])}B.rohr(L,[3.4,3.2,2.8,2.6,2.6,2.8,3,2.4],i%3?i%3===1?'#ffe486':'#ff4a14':'#ffc23a',5)}for(let i=0;i<8;i++){const a=i*.785;B.zacke([cos(a)*11,97,sin(a)*11],[cos(a)*16,106,sin(a)*16],[cos(a)*24,103-i%2*7,sin(a)*24],3.4,i%2?'#ffc23a':'#ff5a18',5)}},6,{rand:.5,schatten:false}),
  // Marmorsplitter mit Goldkante, 12 lang
  split:modell(()=>{W.GL=0;B.dreh([[-6,.05],[-1,2.6,1.7],[3,1.9,1.3],[7,.05]],{c:'#f4efe6',n:5,sh:[.74,1.15]});W.GL=1;B.rohr([[1.6,-3,.6],[2.4,0,.8],[1.2,4,.6]],[.1,.6,.1],'#ffc83a',4)},60,{rand:.35}),
  // Findling mit Grasnarbe und Schnee, Halbmesser 8
  fels:modell(()=>{W.GL=0;B.kug(0,0,0,8,7,8,'#8892a0',{n:8,m:5,e:.8,sh:[.7,1.2]});B.kug(4,-3,3,4.6,4.4,4.6,'#6b7584',{n:6,m:4,e:.8,sh:[.7,1.2]});B.kug(-3.4,1,-4,4.4,4,4.4,'#aab4c0',{n:6,m:4,e:.8,sh:[.7,1.2]});B.kug(0,4.6,0,6.8,3,6.8,'#6cae4a',{n:8,m:4,sh:[.7,1.2]});W.GL=2;B.kug(-.6,6.4,.4,4,1.8,4,'#ffffff',{n:7,m:4})},24,{rand:.55})};
 // zeig() merkt sich die Angaben bis zum Ende des Bildes, darum ein Vorrat statt eines einzigen Satzes
 const VO=Array.from({length:700},()=>({a:0,n:0,r:0,s:[1,1,1],c:'#ffffff'}));let vi=0;const zei=(m,x,y,z,a,sx,sy,n,r,c)=>{const o=VO[vi=(vi+1)%700];o.a=a;o.n=n||0;o.r=r||0;o.s[0]=o.s[2]=sx;o.s[1]=sy===undefined?sx:sy;o.c=c||'#ffffff';m.zeig(x,y,z,o)};
 // Flug mit Spur am Boden: merkt sich alle acht Punkte eine Stelle
 const spur=(p,f,g,z,ab)=>{const L=f.L||(f.L=[]);let v=L[L.length-1];if((p.vx||p.vy)&&(!v||Math.hypot(p.x-v[0],z-v[2])>=ab)){L.push(v=[p.x,g,z,p.age,Math.atan2(p.vy*YS,p.vx)]);f.nn=1}else f.nn=0;if(!p.vx&&!p.vy&&!f.aus)f.aus=p.age;return L},jung=(p,f)=>{const j=f.kk!==p.age;f.kk=p.age;return j};
 const LA=['#fff0a0','#ffa52a','#ff4a14'],GOL=['#ffffff','#ffe08a','#ffc22e'],TU=['#ffffff','#b8fff0','#3fd0b0'];
 const PR={
  a_ebrriss(p,f,g,z){const L=spur(p,f,g,z,10),b=f.aus?Math.max(0,1-(p.age-f.aus)/14):1,r=p.r/14;for(let i=0;i<L.length;i++){const q=L[i],u=Math.min(1,(p.age-q[3]+1)/4),h=(u<1?u*1.3:1)*b;zei(M.spalt,q[0],q[1]+.4,q[2],q[4]+(i%2?.24:-.24),r*(.9+.1*b),r*h+.02)}
   const j=jung(p,f);if(j&&f.nn){spane(p.x,g+4,z,3,LA,2.8,{h:1.5});if(L.length%2)ball(p.x,g+3,z,3.4,LA[1],{l:12,vy:1.4});if(L.length%4===2)brocken(p.x,g+2,z,1,'#54474c',1.3)}if(!f.aus){const F=EK.B3.flamme;for(let i=0;i<3;i++)zei(F,p.x-Math.sign(p.vx)*i*2,g,z+(i-1)*4,i,r*1.7,r*(3-i*.4)+.5*sin(p.age+i),0,0,LA[i])}},
  a_ebrlawine(p,f,g,z){const L=spur(p,f,g,z,17),b=f.aus?Math.max(0,1-(p.age-f.aus)/14):1,E=EK.B3,a=Math.atan2(p.vy*YS,p.vx),R=p.r/30;for(let i=0;i<L.length;i++){const q=L[i],u=Math.min(1,(p.age-q[3]+1)/5),h=(u<1?u*1.25:1)*b,s=(.62+Math.min(6,i)*.06)*R*(.75+.4*((i*.618)%1));for(const w of S2)zei(M.berg,q[0]-sin(q[4])*w*(9+i*1.6),q[1]-1,q[2]+cos(q[4])*w*(9+i*1.6),i*1.7+w,s*(i%2===(w>0?1:0)?1:.78),s*h*1.05+.01,-.12)}
   if(!f.aus)for(let i=0;i<5;i++){const w=(i-2)*8*R,h=Math.abs(sin(p.age*.35+i*1.3))*10;zei(E.stein,p.x-cos(a)*Math.abs(i-2)*4-sin(a)*w,g+5+h,z-sin(a)*Math.abs(i-2)*4+cos(a)*w,p.age*.2+i,(1.25-Math.abs(i-2)*.18)*R,undefined,p.age*.3+i,0,i%2?'#8892a0':'#c8d2dc')}
   if(jung(p,f)&&!f.aus){FX3.staub(p.x,g,z,2,i2(p.age)?'#ffffff':'#dfeaf4',1.7);if(f.nn){brocken(p.x,g+4,z,2,'#8892a0',2);spane(p.x,g+8,z,3,['#ffffff','#8fe8ff'],3.4)}}},
  a_ebrsplit(p,f,g,z){const a=Math.atan2(p.vy*YS,p.vx),s=p.r/9;zei(M.split,p.x,g+14,z,a,s*1.2,s*1.3,-1.57+.2*sin(p.age*.4),p.age*.5);if(jung(p,f)&&p.age%2===0)spane(p.x,g+14,z,1,GOL,1.4)},
  a_ebrlava(p,f,g,z){const E=EK.B3,a=Math.atan2(p.vy*YS,p.vx),s=p.r/10,t=p.age,u=Math.min(1,t/14),y=g+16+(1-u)*52+34*sin(u*PI)+sin(t*.4);zei(M.glut,p.x,y,z,t*.35,s*(1.3+.08*sin(t)),undefined,t*.25);for(let i=1;i<5;i++)zei(E.flamme,p.x-cos(a)*i*4*s,y+1-i*.4,z-sin(a)*i*4*s,a,s*(2.7-i*.45),s*(1.9-i*.2),1.4,0,i%2?LA[1]:LA[2]);if(jung(p,f)&&t%2===0)ball(p.x,y,z,2.4*s,LA[1+t%4/2|0],{l:12,vy:.5})},
  a_ebrsee(p,f,g,z){const E=EK.B3,r=p.r,t=p.age;E.kreis(f,'d',1,p.x,g+.8,z,{r:r*1.12,c:LA[1],c2:'#c42a08',aus:16});const n=r>28?6:4;for(let i=0;i<n;i++){const w=i*2.399+p.x,q=r*.78*Math.sqrt((i+.6)/n),b=(t*.035+i*.37)%1;if(i%2)zei(E.flamme,p.x+cos(w)*q,g,z+sin(w)*q,w,1.5,1.3+.7*sin(t*.23+i*1.7),0,0,i%3?LA[1]:LA[0]);else{const s=b<.8?b*.9:Math.max(.01,(1-b)*2);zei(E.kugel,p.x+cos(w)*q,g+1.4,z+sin(w)*q,0,s,undefined,0,0,LA[0])}}
   if(jung(p,f)){if(t===1||!f.b){f.b=1;stern(p.x,g+8,z,r*.8,LA[1],8);spane(p.x,g+5,z,9,LA,3.4,{h:1.4})}if(t%20===4)spane(p.x+rn(-r,r)*.5,g+3,z+rn(-r,r)*.5,4,LA,2,{h:1.8});if(t%14===7)ball(p.x+rn(-r,r)*.5,g+6,z+rn(-r,r)*.5,3,'#5a4a52',{l:30,vy:.9})}},
  a_ebrnach(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,h=.45+r/76,e=t<5?t/5*1.2:t<15?1:Math.max(0,1-(t-15)/10);if(!f.b){f.b=1;decke(0,p.x,g+1,z,{r:r*1.15,l:40,c:'#ffb050',c2:'#3a2414'});for(const[q,l]of[[1.25,16],[.8,11]])bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*q,l,c:'#e08a3c',c2:'#ffe2b0'});stern(p.x,g+8,z,r*.8,'#ffb050',9);brocken(p.x,g+3,z,8,STEIN(),2);spane(p.x,g+6,z,12,['#ffffff','#ffb050','#e08a3c'],4);FX3.staub(p.x,g,z,8,ERDE(),1.6)}for(let i=0;i<9;i++){const w=i*.698+p.x,q=r*(.5+.3*(i%2));zei(E.zacke,p.x+cos(w)*q,g-1,z+sin(w)*q,w,1.7*h,(2.2+i%3*.6)*h*e+.01,-.5,0,i%3?'#9a8f84':'#e08a3c')}},
  a_ebrschall(p,f,g,z){const t=p.age,r=p.r;if(jung(p,f)&&(t<=1||!f.b||t===5||t===9)){const e=!f.b;f.b=1;bogen(1,p.x,g+9-(t>4?5:0),z,{w:PI,r0:6,r1:r*.98,l:17,c:'#8effe0',c2:'#3fd0b0'});bogen(1,p.x,g+1.5,z,{w:PI,r0:4,r1:r*1.1,l:19,c:e?'#ffd86a':'#3fd0b0',c2:'#b8fff0'});if(e){stern(p.x,g+16,z,r*.5,'#8effe0',9);spane(p.x,g+14,z,10,TU,4.4,{h:.5})}}const u=Math.min(1,t/14),b=1-Math.max(0,t-14)/12;for(let i=0;i<14;i++){const w=i*.4488+t*.02,q=r*u;zei(EK.B3.funke,p.x+cos(w)*q,g+9+5*sin(i*2.6+t*.8),z+sin(w)*q,0,2.2*b+.01,undefined,0,0,i%2?'#8effe0':'#ffd86a')}},
  // Welle aus Boden: Kupfer = Zackenring, Gold = Saeulenring, Schnee = Gebirgsring
  a_ebrwoge(p,f,g,z){const t=p.age,r=p.r,u=Math.min(1,t/20),R=r*u,E=EK.B3,c=E.fa(p.col),ar=c==='#8fe8ff'?2:c==='#ffd870'?1:0,b=t<20?1:Math.max(0,1-(t-20)/15),n=[24,14,18][ar];
   if(!f.b){f.b=1;bogen(1,p.x,g+1.5,z,{w:PI,r0:8,r1:r*1.1,l:24,c,c2:'#ffffff'});stern(p.x,g+12,z,60,c,12);brocken(p.x,g+4,z,8,STEIN(),2.8);FX3.staub(p.x,g,z,10,ERDE(),2.2);if(ar<2||r<130)decke(0,p.x,g+1,z,{r:Math.min(84,r*.6),l:50,c,c2:'#2a1c14'})}
   for(let i=0;i<n;i++){const w=i/n*TAU+(i%2?.06:0),q=R-(i%2)*8,x=p.x+cos(w)*q,y=z+sin(w)*q,h=b*(.86+.2*sin(i*2.1+t*.4))*Math.min(1,t/4);if(ar===0){zei(E.zacke,x,g-1,y,w,2.4,3.6*h+.01,-.35,0,i%3?'#a3988c':c);if(t>5)zei(E.zacke,p.x+cos(w+.1)*(q-15),g-1,z+sin(w+.1)*(q-15),w,1.8,2*h+.01,-.3,0,'#7c7268')}else if(ar===1)zei(M.saul,x,g-2,y,i,1.15,1.25*h+.01,-.2);else{const s=.72+r*.003;zei(M.berg,x,g-1,y,i*1.3,s,s*1.25*h+.01,-.22)}}
   if(jung(p,f)&&t<20&&t%2===0)for(let i=0;i<4;i++){const w=rn(0,TAU);ball(p.x+cos(w)*R,g+4,z+sin(w)*R,rn(3,5.4),ar===2?'#ffffff':ERDE(),{l:20,vy:.8,vx:cos(w)*1.6,vz:sin(w)*1.6});if(i<2)spane(p.x+cos(w)*R,g+8,z+sin(w)*R,1,['#ffffff',c],3)}},
  a_ebrsaul(p,f,g,z){const t=p.age,s=p.r/19,e=t<4?t/4*.5:t<8?1.14:t<36?1:Math.max(0,1-(t-36)/12);zei(M.saul,p.x,g-2,z,p.x,s,s*e*1.1+.01,t>36?.05*sin(t*2):0);for(let i=0;i<4;i++){const w=i*1.57+p.x;zei(EK.B3.zacke,p.x+cos(w)*p.r*.6,g-1,z+sin(w)*p.r*.6,w,1.4,1.5*e+.01,-.5,0,'#d4ccbe')}
   if(t>=4&&!f.b){f.b=1;decke(0,p.x,g+1,z,{r:p.r*1.1,l:44,c:'#ffd870',c2:'#5a4a2a'});bogen(1,p.x,g+1.5,z,{w:PI,r0:4,r1:p.r*1.4,l:14,c:'#ffd870',c2:'#ffffff'});spane(p.x,g+20,z,10,GOL,3.8,{h:1.2});brocken(p.x,g+3,z,5,'#e8e0d2',1.8);FX3.staub(p.x,g,z,6,'#f1ece2',1.4)}if(t===51&&jung(p,f)){brocken(p.x,g+12,z,5,'#f1ece2',1.4);FX3.staub(p.x,g,z,6,'#f1ece2',1.5)}f.kk=t},
  a_ebrberg(p,f,g,z){const t=p.age,s=p.r/15,e=t<5?t/5*.6:t<11?1.16:t<46?1+.02*sin(t*.5)*Math.max(0,1-t/40):Math.max(0,1-(t-46)/14);zei(M.berg,p.x,g-2,z,p.x*.7,s*.86,s*.56*e+.01);for(let i=0;i<3;i++){const w=i*2.1+p.x;zei(M.berg,p.x+cos(w)*p.r*.75,g-2,z+sin(w)*p.r*.6,w,s*.44,s*.3*e+.01)}
   if(t>=5&&!f.b){f.b=1;decke(0,p.x,g+1,z,{r:p.r*1.3,l:80,c:'#8fe8ff',c2:'#2a3440'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:p.r*1.6,l:16,c:'#8fe8ff',c2:'#ffffff'});stern(p.x,g+20,z,p.r*1.1,'#c8f4ff',10);brocken(p.x,g+6,z,7,'#8892a0',2.4);spane(p.x,g+26,z,10,['#ffffff','#8fe8ff'],3.4);FX3.staub(p.x,g,z,9,'#e8f2fa',1.9)}if(jung(p,f)&&t<80&&t%6===3)spane(p.x+rn(-8,8),g+26*s,z+rn(-8,8),1,'#ffffff',.8)},
  // steht vom Betrachter aus hinter dem Helden, damit er sichtbar bleibt
  a_ebrsaeule(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,e=Math.min(1,t/5),b=t<50?1:Math.max(0,1-(t-50)/15),w=e*b*(1+.07*sin(t*.9));
   if(!f.b){f.b=1;decke(3,p.x,g+.9,z,{r:r*1.5,l:80,c:'#ff7a20',c2:'#1c0a06'});decke(0,p.x,g+1.1,z,{r:r*1.7,l:76,c:'#ff8a1c',c2:'#2a0c06'});for(const[q,l,c]of[[2.4,26,'#ff4a14'],[1.7,18,'#ffa52a'],[1.1,12,'#ffffff']])bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r*q,l,c,c2:'#ffe27a'});stern(p.x,g+30,z,r*2,'#ff8a1c',14);stern(p.x,g+30,z,r,'#fff0a0',9);spane(p.x,g+16,z,30,LA,6,{h:1.6});brocken(p.x,g+6,z,14,'#54444c',3.4)}
   E.kreis(f,'d',1,p.x,g+1,z,{r:r*.95*e,c:LA[0],c2:LA[2],aus:20});const b2=Math.max(.01,w)*r/50;zei(M.lava,p.x,g,z-24,t*.22,b2*1.1,1.55*e*(t<50?1+.05*sin(t*.7):1));
   for(let i=0;i<10;i++){const a=i*.628,q=r*.62;zei(E.flamme,p.x+cos(a)*q,g,z+sin(a)*q,a,3.4*w+.01,(3.6+1.6*sin(t*.4+i*2))*w+.01,-.2,0,i%2?LA[1]:LA[2]);zei(E.zacke,p.x+cos(a+.3)*r*1.02,g-1,z+sin(a+.3)*r*1.02,a+.3,2.8,(3+i%3)*Math.min(1,e*b*1.4)+.01,-.55,0,'#54444c');const v=(t*.028+i*.1)%1,k=a*3.7+i;zei(E.kugel,p.x+cos(k)*v*r*1.6,g+150*v*(1.35-v)*e,z+sin(k)*v*r*1.6,0,(1.5-v*.7)*b+.01,undefined,0,0,LA[i%3])}
   if(jung(p,f)){if(t%2===0)ball(p.x+rn(-12,12),g+rn(90,170)*e,z-24+rn(-12,12),rn(6,10),i2(t>>1)?'#5a4a52':'#3e3238',{l:34,vy:1.2,vx:rn(-1.4,1.4),vz:rn(-1.4,1.4)});if(t%5===0)spane(p.x,g+60,z,5,LA,4,{h:1.4});if(t===20||t===37)bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r*1.8,l:18,c:'#ff8a1c',c2:'#ffe27a'})}},
  a_ebrkomet(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,s=r*.045+.5;if(t<24){E.kreis(f,'d',2,p.x,g+1,z,{r,c:'#ff7a20',c2:'#ffe27a',g:14});const u=t/24,h=(1-u*u),x=p.x-h*64,y=g+4+h*185;zei(M.glut,x,y,z,t*.3,s*1.15,undefined,t*.22);for(let i=1;i<6;i++)zei(E.flamme,x-i*3.2*s,y+i*8*s,z+sin(t+i)*2,i,s*(3-i*.42),s*2.4,-.4,0,LA[i%3]);if(jung(p,f)&&t%3===0)ball(x-10*s,y+26*s,z,rn(3,5),'#5a4a52',{l:18,vy:.4});return}
   if(!f.b){f.b=1;if(f.d)f.d.l=f.d.t+5;decke(3,p.x,g+.9,z,{r:r*1.05,l:44,c:'#ff7a20',c2:'#1c0a06'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*1.6,l:18,c:'#ff7a20',c2:'#ffe27a'});stern(p.x,g+10,z,r*1.2,'#ff8a1c',10);spane(p.x,g+8,z,14,LA,4.6,{h:1.2});brocken(p.x,g+3,z,6,'#54444c',2.2);ball(p.x,g+8,z,7,'#5a4a52',{l:30,vy:1.1})}const b=Math.max(0,1-(t-24)/20);for(let i=0;i<5;i++){const w=i*1.257+p.x;zei(E.flamme,p.x+cos(w)*r*.5,g,z+sin(w)*r*.5,w,2.2*b+.01,(2+.8*sin(t*.4+i))*b+.01,0,0,LA[i%3])}zei(E.stein,p.x,g+1,z,p.x,s*1.3*Math.min(1,b*2)+.01,undefined,.4,0,'#54444c')},
  a_ebrfels(p,f,g,z){const t=p.age,s=p.r/12;if(t<20){EK.B3.kreis(f,'d',2,p.x,g+1,z,{r:p.r,c:'#8fe8ff',c2:'#ffffff',g:12});const u=t/20,y=g+8+(1-u*u)*190;zei(M.fels,p.x-(1-u)*26,y,z,t*.12,s,undefined,t*.1);if(jung(p,f)&&t%2)ball(p.x-(1-u)*26,y+14,z,4,'#dfeaf4',{l:12});return}
   if(!f.b){f.b=1;if(f.d)f.d.l=f.d.t+5;decke(3,p.x,g+.9,z,{r:p.r*1.1,l:44,c:'#8fe8ff',c2:'#20303c'});decke(0,p.x,g+1.1,z,{r:p.r*1.1,l:44,c:'#c8f4ff',c2:'#2a3440'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:p.r*1.7,l:18,c:'#8fe8ff',c2:'#ffffff'});stern(p.x,g+12,z,p.r*1.2,'#c8f4ff',10);brocken(p.x,g+5,z,9,'#8892a0',2.8);spane(p.x,g+8,z,12,['#ffffff','#8fe8ff','#6cae4a'],4.2);FX3.staub(p.x,g,z,9,ERDE(),1.9)}const b=t<44?1:Math.max(0,1-(t-44)/10);zei(M.fels,p.x,g+3*b+1.4*Math.max(0,sin((t-20)*.5))*Math.max(0,1-(t-20)/12)*3,z,2.2,s*b+.01,undefined,.4)}};
 const i2=k=>k%2===0;

 // Effekte an der Figur. x.s.br* setzt der Zusatz: brT = Kraterrand oder Gipfel, brK = Keil
 const FX={
  // Federn: Dampf und Funken beim Zurueckfedern
  '1.0'(p,s,S,art,o,k,q){const c=['#ffffff','#ffc070','#e08a3c'];if(art==='light'&&q){if(k>5&&k<11)spane(q[0],q[1],q[2],3,c,1.8);if(k===12||k===23){for(let i=0;i<4;i++)ball(q[0]+rn(-6,6),q[1]+rn(-3,6),q[2]+rn(-6,6),rn(2.4,4),'#f2ece0',{l:18,vy:.9});spane(q[0],q[1],q[2],6,c,2.6,{h:1.2})}}else if((art==='sprung'||art==='special')&&q)spane(q[0],q[1],q[2],1,c,1.4)},
  // Gong: heller Klang am Ruecken bei jedem Schlag
  '1.1'(p,s,S,art,o,k,q){const m=art==='light'?6:art==='special'?8:-9,x=o.x-cos(o.a)*15,z=o.z-sin(o.a)*15,g=o.y+(p.lh||0);if(k===m||k===m+6||art==='landung'&&S.t0===FX3.W.bt()){stern(x,g+31,z,20,'#8effe0',8);bogen(1,x,g+28,z,{w:PI,r0:5,r1:32,l:14,c:'#3fd0b0',c2:'#ffffff'});spane(x,g+31,z,6,['#ffffff','#ffd86a','#8effe0'],2.8)}if(q&&(art==='light'&&k>4&&k<12||art==='sprung'))ball(q[0],q[1],q[2],3.4,i2(k)?'#8effe0':'#3fd0b0',{l:10,vy:0})},
  // Glut tropft vom Keil, Funken steigen aus dem Ruecken
  '2.0'(p,s,S,art,o,k){const w=s.brK,t=FX3.W.bt(),hz=art==='light'||art==='special'||art==='sprung'||art==='ult';if(w){if(hz){for(let i=0;i<2;i++)ball(w[0]+rn(-3,3),w[1]+rn(-3,3),w[2]+rn(-3,3),rn(3.4,5.6),LA[(t+i)%3],{l:13,vy:.6});spane(w[0],w[1],w[2],2,LA,1.8)}else if(t%5===0)ball(w[0],w[1]+3,w[2],2.4,LA[1+t%2],{l:16,vy:.7})}if(t%6===0)spane(o.x-cos(o.a)*8,o.y+(p.lh||0)+38,o.z-sin(o.a)*8,1,LA,.9,{h:2.4});if(art==='landung'&&S.t0===t){stern(o.x,o.y+14,o.z,70,'#ff6a1c',12);spane(o.x,o.y+8,o.z,18,LA,5)}},
  // Goldstaub, weisser Zug hinter der Saeule
  '2.1'(p,s,S,art,o,k,q){const t=FX3.W.bt();if(q&&(art==='light'&&k>5&&k<13||art==='sprung'||art==='special'&&k<13)){ball(q[0],q[1],q[2],5.4,'#fffaf0',{l:11,vy:0});spane(q[0],q[1],q[2],2,GOL,1.5)}if(art==='light'&&k===8||art==='landung'&&S.t0===t){FX3.staub(o.x+cos(o.a)*30,o.y,o.z+sin(o.a)*30,6,'#f1ece2',1.6)}if(t%7===0)spane(o.x+rn(-9,9),o.y+(p.lh||0)+rn(16,44),o.z+rn(-9,9),1,GOL,.6,{h:2})},
  // Lebender Vulkan: Glut steigt immer, beim Schlag spuckt der Krater, jeder Schritt gluet nach
  '3.0'(p,s,S,art,o,k,q){const T=s.brT,t=FX3.W.bt(),hz=art==='light'||art==='special'||art==='ult'||art==='sprung';
   if(q&&(hz||t%3===0))for(let i=0;i<(hz?3:1);i++)ball(q[0]+rn(-9,9),q[1]+rn(-4,10),q[2]+rn(-9,9),hz?rn(4.6,8):rn(3,4.6),LA[(t+i)%3],{l:hz?16:14,vy:hz?.9:.8});if(q&&hz)spane(q[0],q[1],q[2],2,LA,2.4);
   if(T){if(t%5===0)spane(T[0],T[1]-3,T[2],1,LA,.9,{h:1.1});if(art==='light'&&k===8||art==='special'&&k===10||art==='landung'&&(t-S.t0===4||t-S.t0===10)){stern(T[0],T[1]+4,T[2],34,'#ff8a1c',9);spane(T[0],T[1],T[2],14,LA,4.4,{h:2.4});for(let i=0;i<4;i++)ball(T[0]+rn(-6,6),T[1]+4,T[2]+rn(-6,6),rn(5,8),i%2?'#5a4a52':LA[1],{l:26,vy:1.8,vx:rn(-1,1),vz:rn(-1,1)})}}
   if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.brL){S.brL=h;const d=h%2?11:-11,x=o.x-sin(o.a)*d,z=o.z+cos(o.a)*d;decke(0,x,o.y+1,z,{r:16,l:34,c:'#ff7a20',c2:'#2a0c06'});spane(x,o.y+3,z,4,LA,1.8,{h:1.4})}}if(art==='light'&&k===8){const x=o.x+cos(o.a)*36,z=o.z+sin(o.a)*36;stern(x,o.y+10,z,54,'#ff7a20',11);decke(3,x,o.y+1,z,{r:36,l:40,c:'#ff7a20',c2:'#1c0a06'});brocken(x,o.y+4,z,7,'#54444c',2.6);spane(x,o.y+6,z,16,LA,4.8)}},
  // Schnee rieselt vom Gipfel, Gischt am Bart, jeder Schritt laesst die Erde beben
  '3.1'(p,s,S,art,o,k,q){const T=s.brT,t=FX3.W.bt();if(T&&t%3===0)ball(T[0]+rn(-14,14),T[1]+rn(-6,5),T[2]+rn(-14,14),rn(.7,1.2),'#ffffff',{l:46,vy:-.7,vx:.35,d:1});if(t%9===0)ball(o.x+cos(o.a)*14+rn(-3,3),o.y+(p.lh||0)+11,o.z+sin(o.a)*14+rn(-3,3),2.1,'#e4fbff',{l:16,vy:.4});
   if(q&&(art==='light'&&k>4&&k<13&&S.nr%2===0||art==='sprung')){ball(q[0],q[1],q[2],rn(5,8),i2(t)?'#ffffff':'#dfeaf4',{l:14,vy:0});spane(q[0],q[1],q[2],2,['#ffffff','#6cae4a','#8fe8ff'],2)}if(art==='light'&&k===8){const x=o.x+cos(o.a)*36,z=o.z+sin(o.a)*36;stern(x,o.y+10,z,54,'#8fe8ff',11);brocken(x,o.y+4,z,9,'#8892a0',2.8);FX3.staub(x,o.y,z,9,'#e8f2fa',2)}
   if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.brL){S.brL=h;const d=h%2?12:-12,x=o.x-sin(o.a)*d,z=o.z+cos(o.a)*d;bogen(1,x,o.y+1.3,z,{w:PI,r0:4,r1:24,l:12,c:'#ffffff',c2:ERDE()});brocken(x,o.y+2,z,2,'#8892a0',1.1)}}if(art==='special'&&k>8&&k<20&&t%2)FX3.staub(o.x+cos(o.a)*20,o.y,o.z+sin(o.a)*20,2,'#e8f2fa',1.4)}};

 // Die Riesen gehen aufrecht und stampfen, statt sich wie der Held nach vorn zu werfen
 BW['3']={lauf(X){const Z=X.Z.slice(),q=X.S.ph*TAU;Z[O.y+1]*=.35;Z[O.c+1]*=.3;Z[O.n+1]*=.3;Z[O.y+2]+=.08*sin(q);Z[O.H+2]+=1.3*sin(q);Z[O.H+1]+=1;return Z}};
 const BAUT={'1.0':f1a,'1.1':f1b,'2.0':f2a,'2.1':f2b,'3.0':f3a,'3.1':f3b},SPAR={'2.1':[1.75,2],'3.0':[1.85,2.2],'3.1':[2.02,2]};
 // Wird in Stuecken gebaut: KL und RL vor jedem Stueck neu setzen
 function* bau(C,q,s,w){const g=BAUT[s+'.'+w](),[a,b]=SPAR[s+'.'+w]||[0,0];for(;;){KL=a;RL=b;const r=g.next();KL=RL=0;if(r.done)return;yield}}
 EVO3.neu(1,{k:[1, 1.02, 0.92],bau,mass:(s,w)=>MASSE[s+'.'+w],zusatz(x,s,w,alt){const f=Z3[s+'.'+w];if(s<3)alt();if(f)f(x)},haltung:X=>{const f=HALT[X.st+'.'+X.wg];return f?f(X):X.Z},bew:BW,proj:PR,
  fx(p,s,S,art,o,e,alt){alt();if(!e.f||e.skin)return;const f=FX[e.f];if(f)f(p,s,S,art,o,p.at|0,s.spitze)}});
})();
