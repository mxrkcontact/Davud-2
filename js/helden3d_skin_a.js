// Fallen Thrones - SKINS Teil A: Nell (14) und Tova (15). Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten und Umschalter: helden3d_neulook.js (NEULOOK.skin, NEULOOK.BK). Laden direkt danach. Ansehen mit ?m14=5 oder ?m15=5
// Nell: 2 Grosser Hase, 3 Die Nacht (beide in helden3d_neulook.js), 4 Marionette, 5 Tiefsee. Tova: 2 Kriegspanda, 3 Berggeist (dort), 4 Porzellanpanda, 5 Feuerpanda, 6 Alter Meister
// =====================================================================================
(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK)return;
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,fein,ARM,BEIN,GOLD,dreh,kug,rohr,kante,zacke,blatt,reif,kreis,stern,platte,riss,panda,reiterin,schopf,sattel,kind,zoepfe,laterne,stell,ruheArm,hangArm,funkel,NELL,SPN,figNell,SBK}=B,{HIP,CH,HD,UAR,HAR,HAL,WPN,Q,rot,orte}=W;
 NEULOOK.SELTEN[14]={2:0,3:2};NEULOOK.SELTEN[15]={2:1,3:2};

 // ---------- N4: DIE MARIONETTE. Nell ist eine aufziehbare Holzpuppe, ihr Schatten der Puppenspieler: Vorhangmantel, weisse Maske, Zylinder, Faeden an den Haenden
 const PM={c:'#241a26',c2:'#3a2838',kralle:'#f6f1e6',kgl:0,hand:'#f6f1e6',dickH:[3.6,2.8,2.3,2]},VO='#8e1f30',VO2='#5c1322',MA='#f7f1e4';
 PM.zier=()=>{an(0,.9);dreh([[-19.6,2.9,2.9,4.3],[-18,2.7,2.7,4.2]],{c:GOLD,n:10,auf:1})};
 function spieler(b){const hy=31;an(b);dreh([[-7.4,11.4,10.6],[-2,10.8,10.4],[8,9.4,9.6],[17,8.4,9.8],[22,7,9],[25,4,4.6]],{c:VO,n:22,sh:[.55,1.15]});
  for(let i=0;i<14;i++){const a=i/14*TAU+.22;an(b);rohr([[cos(a)*6.6,20,sin(a)*8.2],[cos(a)*9.4,8,sin(a)*9.6],[cos(a)*11.8,-6.8,sin(a)*11]],[.7,1.1,1.5],i%2?VO2:VO,5)}
  an(b,1);dreh([[-7.4,12.8,12],[-6.2,12.6,11.8]],{c:GOLD,n:22,auf:1});for(const q of S2){kug(0,21.6,q*9.4,4.6,2.6,4.6,GOLD,{n:12,m:5});for(let i=0;i<7;i++){const a=i/6*3.14-1.57;rohr([[cos(a)*4.2,21,q*9.4+sin(a)*4.2],[cos(a)*4.6,17.8,q*9.4+sin(a)*4.6]],[.5,.35],GOLD,4)}}
  // Weste, Halskrause
  an(b);dreh([[4,9.9,9],[12,9.3,8.8],[21,7.8,7.4]],{c:PM.c,n:8,a0:-.5,a1:.5,auf:1});an(b,1);for(const y of[7,11,15])kug(9.7-(y-7)*.07,y,0,.6,.8,.8,GOLD,{n:7,m:4});an(b);for(let i=0;i<12;i++){const a=i/12*TAU;kug(cos(a)*5,23.8,sin(a)*5.2,2,1.1,2,i%2?'#ffffff':'#ded4c4',{n:7,m:4})}
  // Kopf: dunkel, davor die Maske mit spitzer Nase
  kug(-.4,hy,0,6,7,6.2,PM.c,{n:16,m:10});const E={x:1.2,y:hy-.2,z:0,rx:5.6,ry:6.8,rz:5.6};kug(E.x,E.y,0,E.rx,E.ry,E.rz,MA,{n:18,m:11,sh:[.94,1.04]});rohr([[6.2,hy+1.4,0],[8.6,hy-.2,0],[12.4,hy-2.4,0]],[1.1,1,.08],MA,7);
  for(const q of S2){an(b);WB.fleck(E,[[q*.9,hy+1],[q*1.6,hy+2.7],[q*3.2,hy+3],[q*4.3,hy+1.8],[q*3.4,hy+.5],[q*2,hy+.2]],.22,'#160d18');an(b,2);WB.fleck(E,WB.ov(q*2.4,hy+1.5,.6,.6,7),.42,ton('#ffcf4a',1.35));an(b);WB.fleck(E,WB.ov(q*3.6,hy-1.8,1,1,9),.14,'#c8323c');rohr([W.WB.auf3(E,q*2.4,hy+3.4,.2),W.WB.auf3(E,q*2.5,hy+5.4,.2)],[.35,.05],'#c8323c',4)}
  WB.band(E,[-1,-.5,0,.5,1].map(u=>[u*3.6,hy-3+u*u*1.6]),[-1,-.5,0,.5,1].map(u=>[u*3.6,hy-3.5-(1-u*u)*1.7+u*u*1.6]),.2,'#160d18');for(let i=-3;i<=3;i++)WB.band(E,[[i*.9-.1,hy-2.9],[i*.9+.1,hy-2.9]],[[i*.9-.1,hy-4.9+i*i*.12],[i*.9+.1,hy-4.9+i*i*.12]],.34,MA);
  // Zylinder, leicht schief
  orte([-.4,hy+5,0],rot(0,.12,-.16),()=>{W.K=b;W.GL=.2;dreh([[-.4,9.4],[.6,9.6]],{c:PM.c,n:20});dreh([[.4,5.7],[5,5.4],[11.4,6.6]],{c:PM.c,n:18});dreh([[11.4,6.6],[11.7,.1]],{c:PM.c2,n:18});W.GL=0;dreh([[.8,6],[3.4,5.8]],{c:VO,n:18,auf:1});W.GL=1;kug(5.6,2.2,2.4,.7,1.4,1.4,GOLD,{n:9,m:4})})}
 // Arme erhoben: Spielkreuze in den Handschuhen, Faeden zu Nells Haenden und Kopf
 function faeden(b){for(const q of S2){an(b);const L=[[0,21,q*10],[-1,13.6,q*16.4],[7,19,q*16],[12.6,26,q*10.6]];rohr(L,[3.4,2.9,2.4,2],PM.c,10);an(b,.9);rohr([[10.4,23.2,q*12.4],[11.4,24.4,q*11.6]],[2.6,2.6],GOLD,9);an(b);kug(13.4,27.4,q*9.8,2.5,2,2.4,MA,{n:10,m:6});for(let k=0;k<4;k++)rohr([[13.4,27.4,q*9.8+(k-1.5)*1.1],[15.8,27,q*9.8+(k-1.5)*1.4],[16.2,24.8,q*9.8+(k-1.5)*1.4]],[.75,.65,.3],MA,5);
   an(b,.2);rohr([[14.8,24.8,q*4.6],[14.8,24.8,q*15]],.65,'#8a5a34',6);rohr([[10.6,24.8,q*9.8],[19,24.8,q*9.8]],.65,'#8a5a34',6);an(b,.6);for(const[p,z]of[[[14.8,24.4,q*5],[10.4,16.8,q*2.4]],[[14.8,24.4,q*14.6],[12.4,1.4,q*8.4]],[[18.6,24.4,q*9.8],[13,-1,q*5.6]]])rohr([p,z],.13,'#fff2c8',3)}}
 NELL[4]={arm:PM,geist:spieler,kind(){const ro='#d23a4a',hz='#e9c79a',hz2='#a8703c';kind({haut:hz,kleid:ro,kleid2:'#2e2438',saum:'#fff4dc',knopf:GOLD,schuh:'#2e2438',bommel:GOLD,haar:'#6a3a22',haar2:'#6a3a22',iris:'#2f7a52',hose:hz,
   kopf(E){zoepfe(E,'#7c4426','#94562f',ro);an(HD);WB.fleck(E,WB.ov(3,E.y-1.9,1.15,1.05,9),.32,'#e2574a');WB.fleck(E,WB.ov(-3,E.y-1.9,1.15,1.05,9),.32,'#e2574a');for(const s of S2)WB.band(E,[[s*1.1-.12,E.y-2],[s*1.1+.12,E.y-2]],[[s*1.1-.12,E.y-4.2],[s*1.1+.12,E.y-4.2]],.16,hz2);
    // Hut mit Feder
    orte([-.2,9.2,2],rot(.24,0,0),()=>{W.K=HD;W.GL=0;dreh([[-.3,3.9],[.4,4]],{c:'#2e2438',n:14});dreh([[.3,2.5],[3.2,2.2],[3.6,.1]],{c:'#2e2438',n:12});W.GL=1;dreh([[.5,2.7],[1.3,2.6]],{c:GOLD,n:12,auf:1})});blatt([-.6,10.4,4],[-.7,1,.5],5.4,1,ro,'#ff7a80')},
   extra(){for(const[a,f,h,s]of ARM){an(f,.1);kug(0,0,0,1.75,1.75,1.75,hz2,{n:8,m:5});an(h);dreh([[-1.5,1.3],[-1,1.35]],{c:hz2,n:8,auf:1})}for(const[t,s,f]of BEIN){an(s,.1);kug(0,0,0,1.65,1.65,1.65,hz2,{n:8,m:5})}
    // Aufziehschluessel im Ruecken
    an(CH,1);rohr([[-2.8,3,0],[-6.4,3,0]],.6,GOLD,6);for(const q of S2)kreis(-7,3,q*2,1.9,.62,GOLD,0,TAU,12,5);an(HIP,.9);for(let i=0;i<7;i++){const a=-1.5+i*.5;kug(cos(a)*5.2,-5.2,sin(a)*4.8,.55,.7,.7,GOLD,{n:6,m:4})}}});
   laterne(GOLD,B.flamme)}};SPN[4]=.8;

 // ---------- N5: TIEFSEE. Nell im alten Taucheranzug mit Messinghelm und Quallenlaterne; hinter ihr ein riesiger Anglerfisch, dessen Koeder ueber ihr leuchtet
 const TF={c:'#17414e',c2:'#0d2833',bauch:'#3f8a8c',kralle:'#dff6ee',kgl:.4,hand:'#1f5866',li:ton('#5cf6e0',1.35),ge:ton('#ffe88a',1.4)};
 const flosse=(b,P,c,r)=>{an(b);const o=P[0];for(let i=1;i<P.length-1;i++)for(const v of S2){W.neuesTeil();const k=Q.col(i%2?c:TF.bauch),m=W.tx([o[0]+v*30*r[0],o[1]+v*30*r[1],o[2]+v*30*r[2]]);W.dr(W.tx(o),W.tx(P[i]),W.tx(P[i+1]),k,k,k,m)}for(let i=1;i<P.length;i++)rohr([o,P[i]],[.8,.12],TF.c2,4)};
 TF.zier=()=>{flosse(0,[[1,-3,0],[-5,-7,0],[-6.4,-12,0],[-3,-17,0]],TF.li,[0,0,1]);funkel(0,[[4,-5,1,.45],[5.4,-10,-1,.45],[6.4,-14,.8,.4]])};
 function angler(b){const c=TF.c;an(b,.3);dreh([[-7.4,5,4.6],[-3,7.6,7],[4,9.4,8.8],[12,10.4,10.4],[18,10,11]],{c,n:20,sh:[.6,1.1]});dreh([[-3,8,7.4],[4,9.8,9.2],[12,10.8,10.8],[17,10.4,11.2]],{c:TF.bauch,n:10,a0:-.7,a1:.7,auf:1});for(let i=0;i<4;i++){an(b);dreh([[i*4-1.4,8.6+i*.9,8+i*1],[i*4-.8,8.7+i*.9,8.1+i*1]],{c:'#2f6c70',n:10,a0:-.68,a1:.68,auf:1})}
  // Tentakel am Boden
  for(let i=0;i<8;i++){const a=i/8*TAU+.35,q=i%2?1:-1;an(b,.2);rohr([[cos(a)*4,-3,sin(a)*4],[cos(a)*9,-6,sin(a)*8.4],[cos(a+q*.18)*13.6,-6.6,sin(a+q*.18)*12.6],[cos(a+q*.42)*15.4,-5,sin(a+q*.42)*14.4]],[3,2.2,1.3,.1],i%2?TF.hand:c,7)}
  // Kopf: Oberkopf, dunkler Rachen, vorstehender Unterkiefer
  an(b,.3);kug(-1.4,31.4,0,11.4,8.4,11.6,c,{n:20,m:12,sh:[.7,1.15]});an(b);kug(3,25,0,8.6,5.4,10,'#071118',{n:16,m:8});an(b,2);kug(2.4,24,0,7.4,2.4,6.4,'#2b1040',{n:12,m:5});an(b,.3);kug(1.8,20.2,0,11.2,4,11.8,TF.hand,{n:20,m:8});
  an(b,.6);for(let i=0;i<9;i++){const a=-1.36+i*.34,g=i%2?1:.62;zacke([1.8+cos(a)*10.4,21.4,sin(a)*11],[1.8+cos(a)*11.4,24.4,sin(a)*11.6],[1.8+cos(a)*10.4,22+6.6*g,sin(a)*10.8],1.05,'#f2f6e4',5)}for(let i=0;i<8;i++){const a=-1.2+i*.343,g=i%2?.7:1;zacke([-1.4+cos(a)*10.8,28,sin(a)*10.8],[-1.4+cos(a)*11.6,26.4,sin(a)*11.2],[-1.4+cos(a)*11.4,27.4-4.2*g,sin(a)*10.8],.9,'#f2f6e4',5)}
  // Augen, Kiemen, Stirnfalten
  const E={x:-1.4,y:31.4,z:0,rx:11.4,ry:8.4,rz:11.6};for(const q of S2){an(b,.2);kug(7.4,34,q*5.6,2.7,2.9,2.7,TF.hand,{n:11,m:7});an(b,2);kug(8.8,34.1,q*6,1.75,1.95,1.75,TF.li,{n:10,m:6});an(b);kug(10,34.1,q*6.3,.7,1.2,.55,'#041016',{n:7,m:4});an(b,.2);rohr([[8,36,q*3],[9.4,36.8,q*5.4],[7.4,36.4,q*8.4]],[.9,1.2,.4],c,6);
   for(let i=0;i<3;i++)rohr([[-2-i*2.4,30,q*11.4],[-3-i*2.4,26.6,q*(11.6-i*.4)],[-2.4-i*2.4,23.4,q*11]],[.2,.6,.2],TF.li,4);flosse(b,[[-5,27,q*10.4],[-7,34,q*17],[-9,29.6,q*19.4],[-9,24.4,q*18.6],[-7,20.6,q*15]],TF.c2,[1,0,0])}
  // Rueckenflosse und Angel
  flosse(b,[[-4,36,0],[-1,46,0],[-7,46.4,0],[-12.4,43,0],[-15,37,0],[-14.4,30,0]],TF.c2,[0,0,1]);an(b,.2);rohr([[3,38.6,0],[5.4,45.6,0],[12.4,48,0],[18.4,44.4,0],[19.4,40.4,0]],[1.5,1.1,.8,.6,.5],TF.hand,8);an(b,2);kug(19.4,37.6,0,2.5,2.9,2.5,TF.ge,{n:12,m:8});for(const w of[0,1,2,3])rohr([[19.4,35.4,0],[19.4+cos(w*1.57)*1.6,32.6,sin(w*1.57)*1.6]],[.5,.05],TF.li,4);
  funkel(b,[[7.6,12,6,.5],[9.4,4,-4.4,.5],[3,16,10.6,.6],[-1,10,-10.4,.6],[4,36.8,8,.5],[-3,38,-7,.6],[-8,33,9,.6],[2,38.8,3.8,.45],[-1,4,9.2,.5],[8.4,30.8,-8,.45]])}
 NELL[5]={arm:TF,geist:angler,kind(){const an2='#e2a63a',ms='#d99a3c',ms2='#8f5a1e',le='#6a3f22';kind({kleid:an2,kleid2:an2,saum:le,knopf:ms,schuh:'#7c6a58',bommel:ms,haar:'#e8703a',haar2:'#b8481e',iris:'#1f8a86',hose:'#c98a2a',
   kopf(E){an(HD);for(let i=0;i<6;i++)zacke([E.x+2.6,E.y+4,(i-2.5)*1.05],[E.x+4.3,E.y+3.2,(i-2.5)*1.2],[E.x+4.4,E.y+1.8+(i%2)*.7,(i-2.5)*1.4],.8,i%2?'#e8703a':'#f58a4e',5);
    // Messinghelm: Kugel mit grossem rundem Fenster vorn, Seitenfenster, Ventil
    an(HD,1);WB.kappe(E,[[-.9,2.1,.95],[1.4,2.3,1.02],[4.4,2.3,1.05],[7.2,2.3,.98],[9,2.3,.66],[10.4,2.1,0],[11.6,1.2,0],[12,.1,0]],ms,{n:22,w:0});kreis(5,4.7,0,5,.85,'#f3c25c',0,TAU,22,6);for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;kug(5.6,4.7+sin(a)*5,cos(a)*5,.55,.6,.6,ms2,{n:6,m:4})}
    for(const s of S2){kug(-.2,5.2,s*6.4,2.6,2.6,.9,'#f3c25c',{n:12,m:5});an(HD,2);kug(-.2,5.2,s*7,1.6,1.6,.6,ton('#8af0ea',1.1),{n:10,m:4});an(HD,1)}rohr([[-.4,11.6,0],[-.4,13.6,0]],1,ms2,7);rohr([[-.4,13.4,-2],[-.4,13.4,2]],.6,'#f3c25c',6);
    // Schlauch nach hinten, Luftblasen
    an(HD,.2);rohr([[-5,8,0],[-9,9.4,0],[-11,4,1],[-9,-4,1.4],[-5,-7,1]],1,le,7);an(HD,2);for(const[x,y,z,r]of[[3,14.6,4,.8],[4.4,17,5.2,.55],[2,18.4,3.4,.4]])kug(x,y,z,r,r,r,ton('#c8fff6',1.2),{n:7,m:5})},
   extra(){an(CH,1);dreh([[3.6,4.9,4.9],[5.4,4.6,4.6],[6.8,3.6,3.6]],{c:ms,n:16});for(let i=0;i<8;i++){const a=i/8*TAU;kug(cos(a)*4.8,4.6,sin(a)*4.8,.5,.5,.5,ms2,{n:5,m:3})}an(CH);dreh([[-1,3.6,3.4],[.4,3.6,3.4]],{c:le,n:14,auf:1});an(CH,1);kug(3.6,-.3,0,.5,1,1.2,ms,{n:8,m:4});for(const[,f]of ARM){an(f);dreh([[2,2.6],[3.2,2.7]],{c:le,n:10,auf:1})}for(const[,,f]of BEIN){an(f,.8);kug(2.4,-.6,0,1.6,1.2,1.7,ms,{n:9,m:5})}}});
   laterne(ms2,()=>{const q=ton('#ff8ad8',1.3);kug(0,7,0,1.8,1.4,1.8,q,{n:10,m:6});for(let i=0;i<5;i++){const a=i/5*TAU;rohr([[cos(a)*1.1,6.6,sin(a)*1.1],[cos(a+.5)*1.3,5.2,sin(a+.5)*1.3],[cos(a)*.8,4,sin(a)*.8]],[.35,.28,.05],ton('#ffc8f0',1.25),4)}})}};SPN[5]=.68;
 NEULOOK.skin(14,4,{name:'DIE MARIONETTE',rar:1,bau(){const N=NELL[4];B.SP=SPN[4];N.kind();stell(SBK,-10,b=>{N.geist(b);faeden(b)})}});
 NEULOOK.skin(14,5,{name:'TIEFSEE',rar:3,bau:figNell(5)});

 // ---------- T4: PORZELLANPANDA. Panda aus weiss-blauem Porzellan mit Goldnaehten in den Spruengen, Deckel mit Knauf auf dem Kopf, Kannenhenkel am Ruecken; Tova im hellen Seidenkleid mit Faecherlanze
 function tova4(){B.SP=.66;const ws='#fbfaf4',bl='#2450b4',bl2='#6d9ae6',go='#f2c04a';
  const E=panda({ws,sw:bl,iris:'#2450b4',pfote:'#e8eefb',ohr:'#e8eefb',kralle:go});
  // Glasur: Glanz auf dem Bauch und gemalte Ranken mit Blueten
  an(CH,.9);dreh([[0,9.5,8.7],[2,10.15,9.15],[6,10.55,9.35],[9.4,10.05,8.85]],{c:ws,n:20,auf:1});const P=(a,y,d=.3)=>{const f=y<6?9.6+y*.16:10.55-(y-6)*.13;return[cos(a)*(f+d),y,sin(a)*(f*.89+d)]};
  an(CH);for(const s of S2){rohr([0,1,2,3,4,5,6].map(i=>P(s*(.12+i*.2),1.4+i*.9+sin(i*1.3)*.9)),.26,bl,4);for(const[a,y]of[[.34,3.8],[.72,2.4],[.98,6.4]]){const p=P(s*a,y,.1);blatt(p,[-sin(s*a)*s*.2,1,s*cos(a)*.6],2.2,.7,bl2,bl,{quer:[cos(a),0,s*sin(a)]})}}
  for(const[a,y,r]of[[0,5.6,1],[-.86,8,.66],[.86,8,.66]]){const p=P(a,y,.25);for(let i=0;i<6;i++){const w=i/6*TAU;an(CH);kug(p[0]-.05,p[1]+sin(w)*1.35*r,p[2]+cos(w)*1.35*r,.3,.95*r,.95*r,i%2?bl:bl2,{n:8,m:4})}an(CH,1);kug(p[0]+.2,p[1],p[2],.4,.62*r,.62*r,go,{n:8,m:4})}
  // Goldnaehte
  const gn=(b,L,r=.3)=>{an(b,1);rohr(L,L.map((_,i)=>i===L.length-1?.06:r),go,4)};gn(CH,[P(-1.3,12),P(-1.15,9.4),P(-1.32,7.4),P(-1.1,5),P(-1.24,2.8)]);gn(CH,[P(-1.15,9.4),P(-.94,10.6),P(-.7,10.2)]);{const A=(z,y)=>WB.auf3(E,z,y,.12);gn(HD,[A(2,10),A(2.6,8.8),A(1.4,8),A(1.9,7)]);gn(HD,[A(2.6,8.8),A(4,8.8),A(4.8,8)]);gn(HD,[A(-5.4,3.4),A(-4.8,1.8),A(-5.2,.6)])}
  for(const[a,f,h,s]of ARM){an(a,1);reif(6,4.75,.7,go);an(f,1);reif(1,4.45,.6,go);reif(7.4,4.4,.6,go);an(f);dreh([[1.4,4.42],[4.4,4.66],[7,4.3]],{c:'#fbfaf4',n:12,auf:1})}for(const[,s]of BEIN)reif(4.6,4.75,.7,go);an(HIP);reif(1.6,9.15,1,go,1,8.4);
  // Deckel mit Knauf, Dampfwolke
  an(HD,.6);dreh([[9.2,5.4,5.4,.4],[10.4,5,5,.4],[11.8,3,3,.4],[12.4,.1,.1,.4]],{c:ws,n:18});an(HD,1);dreh([[9,5.6,5.6,.4],[9.7,5.5,5.5,.4]],{c:go,n:18,auf:1});kug(.4,13.2,0,1.4,1.5,1.4,go,{n:10,m:7});an(HD);dreh([[10.6,4.9,4.9,.4],[11.2,4.1,4.1,.4]],{c:bl,n:18,auf:1});
  // Henkel hinten, Tuelle an der Huefte
  an(CH,.7);rohr([[-8.6,12,0],[-14.6,13.4,0],[-17.6,8,0],[-15.6,1.6,0],[-9.4,.4,0]],[1.7,1.6,1.7,1.6,1.8],bl,10);an(CH,1);for(const p of[[-14.6,13.4,0],[-15.6,1.6,0]])kug(p[0],p[1],0,1.95,1.95,1.95,go,{n:9,m:6});
  sattel({decke:'#e8eefb',rand:go,leder:bl});
  reiterin({jacke:'#f4f7ff',jacke2:bl2,hose:'#dfe7fa',stiefel:bl,saum:go,saumGl:1,gurt:bl,iris:'#2450b4',schaft:bl,haut:'#fbe6d6',braue:'#1a1c2c',
   lanze(lx,ly){const x=lx+.9,y=ly+11;an(CH,1);kug(x,y,4.7,.9,.8,.9,go,{n:9,m:5});// Faecher
    for(let i=0;i<7;i++){const w=-1.05+i*.35;an(CH,.5);orte([x,y,4.7],[[0,0,1],[0,cos(w),0].map((v,j)=>j===0?sin(w):v),[-cos(w),sin(w),0]].map((v,k)=>k===0?[cos(w),-sin(w),0]:k===1?[sin(w),cos(w),0]:[0,0,1]),()=>{WB.klinge([[0,-.25,.25,.2],[4.6,-1,1,.24],[6.4,-1.3,1.3,.2],[7.2,-.1,.1,.05]],i%2?'#ffffff':bl2,i%2?'#ffffff':bl2,{m:.5})})}},
   kopf(E){schopf(E,'#1d1b2a',{knoten:1});an(CH,1);for(const s of S2){kug(E.x+.6,E.y+3.6,s*1.9,.5,.6,.5,go,{n:7,m:4});rohr([[E.x-.8,E.y+4,s*1.9],[E.x-.8,E.y+4.6,s*4.6]],[.2,.12],go,4);an(CH);for(let i=0;i<5;i++){const w=i/5*TAU;kug(E.x+1.4+cos(w)*.3,E.y+2.9+sin(w)*.7,s*2.2+cos(w)*.7,.45,.5,.5,'#ffffff',{n:6,m:3})}an(CH,1)}}})}

 // ---------- T5: FEUERPANDA. Kein schwarzweisser, sondern ein riesiger Roter Panda mit brennendem Ringelschweif und Flammenmaehne; Tova als Feuertaenzerin
 function tova5(){B.SP=.66;const or='#d9541c',or2='#a8320f',sw='#2c1a1e',cr='#fff0da',f1=ton('#ff5a12',1.2),f2=ton('#ffa024',1.3),f3=ton('#ffe27a',1.35);
  const E=panda({ws:or,sw,iris:'#ffb020',leucht:1,pfote:'#5a3230',ohr:cr,kralle:'#ffd68a'});
  // Bauch dunkel, Seiten feuerrot
  an(CH);dreh([[-1.2,9.1,8.3],[2,10.2,9.2],[6,10.6,9.4],[9.6,10.1,8.9],[11.8,9.8,9.1]],{c:sw,n:12,a0:-.78,a1:.78,auf:1});dreh([[10,10.1,9.3],[11.6,9.8,9.1],[13.6,8.4,7.8],[15.8,5.8,5.4]],{c:or,n:18});
  for(const s of S2)for(const y of[2.6,6]){an(CH,2);rohr([[7.6,y+1,s*6.6],[5.4,y,s*8.4],[2.6,y-.6,s*9.3]],[.06,.5,.06],f2,4)}
  // Gesicht: heller Fang, helle Brauenflecken und Wangen, dunkle Traenenstreifen, spitze Ohren
  an(HD);const M={x:5.7,y:2.8,z:0,rx:3.75,ry:2.75,rz:3.4};kug(M.x,M.y,0,M.rx,M.ry,M.rz,cr,{n:14,m:7});an(HD,.8);kug(9.1,4.1,0,1.2,1,1.6,'#17121a',{n:10,m:5});an(HD);WB.band(M,[-1,0,1].map(u=>[u*1.6,1.8+u*u*.6]),[-1,0,1].map(u=>[u*1.6,1.35+u*u*.4]),.16,'#3a1a16');for(const s of S2)zacke([8.4,1.8,s*1.5],[8.9,1,s*1.5],[8.7,.2,s*1.4],.4,'#ffffff',4);
  for(const s of S2){WB.fleck(E,[[s*1.6,8.2],[s*2.4,9.2],[s*3.9,8.8],[s*4.6,7.6],[s*3.6,7.9],[s*2.4,8.1]],.36,cr);WB.fleck(E,[[s*4.4,4],[s*5.6,5],[s*6.1,3.6],[s*5.4,1.6],[s*4,1],[s*3.6,2.6]],.34,cr);WB.fleck(E,[[s*2.4,4.6],[s*3.6,4.6],[s*4,2.6],[s*3.4,1.2],[s*2.6,2.6]],.4,or2);
   an(HD);rohr([[-.2,8.6,s*4],[-.8,12.4,s*6],[-.6,15,s*6.6]],[2.6,2,.1],or2,9);rohr([[.9,9,s*4.3],[.4,12,s*6],[.2,13.8,s*6.4]],[1.6,1.2,.08],cr,7);an(HD);for(const k of[0,1])zacke([1,4-k*2,s*5.8],[-.4,3.4-k*2.4,s*8],[-2,3.4-k*2.6,s*9.6],1.3,cr,5)}
  // Flammenmaehne ueber Kopf und Nacken
  const fl=(b,p,h,r,x=-.5,q=0)=>{an(b,2);rohr([p,[p[0]+x*h*.3,p[1]+h*.45,p[2]+q*h*.3],[p[0]+x*h,p[1]+h,p[2]+q*h*.35]],[r,r*.8,.05],f1,6);rohr([[p[0]+.5,p[1]+.3,p[2]],[p[0]+x*h*.2+.5,p[1]+h*.4,p[2]+q*h*.2],[p[0]+x*h*.6,p[1]+h*.72,p[2]+q*h*.25]],[r*.62,r*.5,.05],f3,5)};
  for(const[x,y,z,h,r]of[[3,9.6,0,6,1.5],[.8,10,1.9,7.4,1.7],[.8,10,-1.9,7.4,1.7],[-1.6,10,0,9,2]])fl(HD,[x,y,z],h,r,-.5,z*.12);for(const[,f,,s]of ARM){for(let i=0;i<4;i++){const w=i/4*TAU+.4;fl(f,[cos(w)*3.6,2.4,sin(w)*3.6],-4.6,1.2,0,0)}an(f,1);reif(5.6,4.5,1.4,GOLD)}for(const[,s]of BEIN){an(s,1);reif(3.6,4.7,1.3,GOLD)}
  // Ringelschweif: maechtig, hebt sich hinter der Reiterin, Spitze brennt
  {const L=[[-7,1,0],[-14,-1,1.6],[-20,4,4],[-22,13,6.6],[-19.4,21,8.8],[-16.6,27,9.6]],R=[2.8,4.4,5.2,5.2,4.4,3],m=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);an(HIP);for(let i=0;i<5;i++){rohr([L[i],m(L[i],L[i+1],.5)],[R[i],(R[i]+R[i+1])/2+.2],i%2?cr:or,10);rohr([m(L[i],L[i+1],.5),L[i+1]],[(R[i]+R[i+1])/2+.2,R[i+1]],or2,10)}const e=L[5];for(const[x,z,h,r]of[[0,0,13,3],[1.6,1.8,9,2],[-1.8,1,10,2.1],[.4,-2,9,2]])fl(HIP,[e[0]+x,e[1]-.6,e[2]+z],h,r,.12,z*.1)}
  // Kette mit Glutperlen
  for(let i=0;i<7;i++){const a=-1.2+i*.4;an(CH,i%2?1:2);kug(cos(a)*10,12.2-cos(a)*1.2,sin(a)*9.2,1.15,1.15,1.15,i%2?GOLD:f2,{n:8,m:5})}
  sattel({decke:'#5a1420',rand:GOLD,leder:'#3a1c18'});
  reiterin({haut:'#c98a5c',jacke:'#8c1626',jacke2:GOLD,hose:'#f0a030',stiefel:'#3a1c18',saum:GOLD,saumGl:1,gurt:'#f0a030',iris:'#e07010',schaft:'#3a1c18',braue:'#2a0e0c',
   lanze(lx,ly){const x=lx+.9,y=ly+11;for(const t of[-5.6,4])fl(CH,[lx+t*.09,ly+t,4.4],3,.8,-.2,.2);an(CH,1);dreh([[y-.6,1.1,1.1,x,4.7],[y+1.2,1.6,1.6,x,4.7],[y+2,1.3,1.3,x,4.7]],{c:GOLD,n:9});fl(CH,[x,y+1,4.7],9.4,1.9,-.1);fl(CH,[x+.8,y+1,5.3],6,1.1,.2,.2);fl(CH,[x-.4,y+1,3.9],6.4,1.1,-.3,-.2)},
   kopf(E){schopf(E,'#2a0e14');fl(CH,[E.x-1,E.y+2.6,0],6.4,1.5,-.5);fl(CH,[E.x-1.4,E.y+2,1.4],5,1.1,-.7,.3);fl(CH,[E.x-1.4,E.y+2,-1.4],5,1.1,-.7,-.3);an(CH,1);rohr([[E.x+.6,E.y+2,-2.5],[E.x+2.7,E.y+1.9,0],[E.x+.6,E.y+2,2.5]],.32,GOLD,5);an(CH,2);kug(E.x+2.9,E.y+2.1,0,.35,.6,.5,f2,{n:7,m:4})}})}

 // ---------- T6: ALTER MEISTER (Extra). Eigene Figur: greiser Kampfkunst-Panda in Tintenblau und Silber mit langen Brauen und Bart, breiter Bambushut mit Jadedrachen, Orchideen-Gottesanbeterin auf der Schulter; Tova mit Ringstab
 function tova6(){B.SP=.54;const ws='#f3f1ec',sw='#4a3a4c',ti='#2d4a86',ti2='#1d305c',si='#cfd8e6',wr='#a02848',wr2='#761a34',ja='#3fb58a',ja2='#2a7f62',bb='#d9bd78',bb2='#a88748',vb='#e9e4d6';
  const E=panda({ws,sw,iris:'#7a8a3a',pfote:'#7a6472',ohr:'#8a7484',kralle:'#e4dccb'});
  // Kampfjacke ohne Aermel, schraeg geschlossen, Silberkante; weite Hose, Stoffschuhe
  an(CH);dreh([[-1.6,9.5,8.7],[2,10.6,9.6],[6,11,9.8],[10,10.5,9.4],[13,9,8.4],[14.4,7.6,7.2]],{c:ti,n:22,sh:[.82,1.1]});const P=(a,y,d=.4)=>{const f=y<6?9.9+y*.18:11-(y-6)*.22;return[cos(a)*(f+d),y,sin(a)*(f*.9+d)]};an(CH,.6);rohr([P(.62,13.4,-.5),P(.3,10.4),P(-.1,6.4),P(-.5,2),P(-.66,-1.2)],.5,si,5);rohr([P(-.62,13.4,-.5),P(-.36,11.4),P(-.02,9)],.5,si,5);for(const[a,y]of[[.02,8.6],[-.24,5.4],[-.46,2.6]]){const p=P(a,y,.3);an(CH,.6);rohr([[p[0],p[1],p[2]-1],[p[0]+.3,p[1],p[2]],[p[0],p[1],p[2]+1.6]],.36,si,4)}
  an(CH,1);{const p=P(.52,6.6,.2);for(let i=0;i<3;i++)kreis(p[0]-i*.05,p[1]+(i-1)*1.5,p[2]+(i%2)*1.1,1.15,.24,si,0,TAU,10,4)}   // Wolkenzeichen
  an(HIP);dreh([[-5.4,8,7.2],[-1,9.6,8.8],[2,9.6,8.8]],{c:vb,n:16});dreh([[.4,10,9.2],[4,10.2,9.4]],{c:wr,n:18,auf:1});for(const[z,l]of[[-3.4,8.6],[-5,6.6]]){rohr([[9,1.6,z],[10.4,-2,z-.4],[9.8,-l,z-1]],[1.3,1.4,1.5],z<-4?wr2:wr,5)}an(HIP);kug(9.8,2.2,-4,1.5,1.7,1.9,wr2,{n:8,m:5});
  for(const[t,s,f]of BEIN){an(t);dreh([[-2.4,6.3],[2,6.8],[6,6]],{c:vb,n:12});an(s);dreh([[-1.2,6],[2.4,6],[4.4,5.1]],{c:vb,n:12});dreh([[4,5.3],[6,5]],{c:ti2,n:12,auf:1});an(f);dreh([[-3.4,6.3,4.9,1.7],[-1.2,6.3,5,1.7],[.8,5,4.8,.8],[1.9,4.4,4.4,0]],{c:ti2,n:13,e:.85});dreh([[-3.5,6.5,5.1,1.7],[-2.7,6.5,5.1,1.7]],{c:'#efe9da',n:13,e:.85,auf:1})}
  for(const[a,f,h,s]of ARM){an(a);kug(0,-.5,s*.4,5.4,4.4,5.2,ti2,{n:12,m:6});an(a,.6);dreh([[1.4,5.05],[2.4,5]],{c:si,n:12,auf:1});an(f);for(let i=0;i<4;i++)dreh([[1.2+i*1.7,4.5+(i%2)*.15],[2.8+i*1.7,4.55+(i%2)*.15]],{c:i%2?vb:'#d2cab6',n:12,auf:1})}
  // Jadeperlen um den Hals, Kuerbisflasche an der Seite
  for(let i=0;i<9;i++){const a=-1.3+i*.325,p=P(a,13-cos(a)*2,-.1);an(CH,.6);kug(p[0],p[1],p[2],i===4?1.5:1.05,i===4?1.6:1.05,i===4?1.5:1.05,i===4?wr:i%2?ja:ja2,{n:8,m:5})}
  an(HIP,.2);kug(3,-2.4,10.4,2.4,2.5,2.2,'#b8742c',{n:9,m:6});kug(3,1,10.2,1.5,1.5,1.4,'#c98436',{n:8,m:5});an(HIP);kug(3,2.8,10.2,.6,.8,.6,wr,{n:6,m:4});
  // Alter Meister: lange weisse Brauen, Schnurr- und Kinnbart
  for(const s of S2){an(HD);rohr([[7,8.4,s*1.6],[6.6,9,s*3.8],[4.2,7.8,s*6.4],[3.6,3.6,s*7.4]],[.7,.8,.6,.06],'#ffffff',5);rohr([[9,2.6,s*1],[8.4,1.6,s*3.4],[7,-2.6,s*4.6]],[.6,.6,.05],'#ffffff',5)}for(let i=-1;i<=1;i++)rohr([[8.2,.6,i*.9],[9,-2.6,i*1.1],[8.2,-6+Math.abs(i)*1.6,i*.8]],[1,.9,.06],i?'#e4e4e8':'#ffffff',5);
  // Bambushut mit Jadedrachen, der sich um die Spitze windet
  an(HD);dreh([[8.4,7,9.2,2.6],[9.6,5.6,7.2,2.4],[11.6,3.2,4,2],[13.4,.1,.1,1.6]],{c:bb,n:20,sh:[.82,1.12]});dreh([[8.1,7.1,9.3,2.6],[8.8,6.8,8.9,2.6]],{c:bb2,n:20,auf:1});dreh([[8.3,6.8,8.9,2.6],[8.7,.1,.1,2.4]],{c:bb2,n:16});
  an(HD,.7);{const L=[];for(let i=0;i<=11;i++){const a=-2.6+i*.62,r=5.6-i*.3;L.push([2.2+cos(a)*r*.82,10.3+i*.26,sin(a)*r])}L.push([5,14,.6],[7,13.6,0]);rohr(L,L.map((_,i)=>i<2?.3+i*.4:i>11?1.25:1.1),ja,6);an(HD,.7);kug(7.6,13.8,0,2,1.4,1.5,ja,{n:9,m:6});kug(9.2,13.3,0,1.4,.7,1,ja2,{n:8,m:4});for(const s of S2){rohr([[6.6,14.8,s*.8],[5,16.2,s*1.4],[4.2,17.4,s*1.2]],[.5,.4,.05],si,4);rohr([[9.8,13.4,s*.8],[10.8,14.2,s*2.4],[9.6,15.4,s*3.4]],[.25,.2,.04],si,4);an(HD,2);kug(8.5,14.5,s*.9,.4,.4,.35,ton('#fff0a0',1.3),{n:6,m:4});an(HD,.7)}}
  // Orchideen-Gottesanbeterin auf der linken Schulter, Fangarme erhoben
  orte([1.6,16.2,-8.6],[[1.15,0,0],[0,1.15,0],[0,0,1.15]],()=>{const ro='#f4b8cc',ro2='#d8789c',we='#fff4f6';an(CH,.2);rohr([[-5.4,2.2,0],[-2.6,1.8,0],[0,2.6,0]],[.3,1.7,1],ro,7);for(const s of S2)blatt([-1,3,s*.5],[-1,.35,s*.3],6,1.2,we,ro);rohr([[0,2.4,0],[1,5,0],[1.6,7.4,0]],[.9,.7,.6],ro2,6);kug(2.1,8.3,0,1.1,.9,1.5,ro,{n:8,m:5});
   for(const s of S2){an(CH,.6);kug(2.5,8.9,s*1.4,.75,.8,.65,'#5a3a8a',{n:7,m:5});an(CH);rohr([[2.6,9,s*.4],[3.6,10.8,s*1.2],[3.2,12.4,s*2.2]],[.16,.12,.03],ro2,4);an(CH,.2);rohr([[1.4,6.6,s*.6],[3.6,5.4,s*1.8],[5,8.6,s*2]],[.6,.85,.55],ro,5);rohr([[5,8.6,s*2],[6.6,7.6,s*1.9],[6.4,5.4,s*1.8]],[.6,.45,.04],ro2,5);for(const x of[-2.4,-.6]){rohr([[x,1.8,s*.7],[x-.4,2.9,s*2.9],[x-.6,-.6,s*4]],[.35,.3,.1],ro2,4);blatt([x,2.2,s*1.4],[-.2,-.3,s],2,.9,we,ro)}}});
  sattel({decke:ti2,rand:si,leder:'#5a3a30'});
  reiterin({jacke:vb,jacke2:ti,hose:ti2,stiefel:'#3a2c34',saum:ti,saumGl:.2,gurt:wr,iris:'#5a7a3a',schaft:'#8a5a34',
   lanze(lx,ly){const x=lx+.9,y=ly+11;an(CH,.8);for(const t of[-5.8,3.4])dreh([[ly+t,.65,.65,lx+t*.09,4.4+t*.03],[ly+t+1.4,.65,.65,lx+t*.09+.1,4.4+t*.03]],{c:si,n:8});kreis(x,y+2.4,4.7,2.6,.42,si,0,TAU,16,5);for(const w of[.5,1.57,2.64])kreis(x,y+2.4-sin(w)*2.7,4.7+cos(w)*2.7,.9,.18,GOLD,0,TAU,9,4)},
   kopf(E){schopf(E,'#2a1c1c',{knoten:1});an(CH);for(const s of S2)dreh([[E.y+1.9,1,1,E.x-.8,s*1.9],[E.y+2.4,1,1,E.x-.8,s*1.9]],{c:wr,n:9,auf:1});dreh([[E.y+1.1,2.95,2.9,E.x],[E.y+1.7,2.8,2.75,E.x]],{c:wr,n:14,auf:1,a0:-1.2,a1:1.2})}})}
 NEULOOK.skin(15,4,{name:'PORZELLANPANDA',rar:0,bau:tova4});
 NEULOOK.skin(15,5,{name:'FEUERPANDA',rar:3,bau:tova5});
 NEULOOK.skin(15,6,{name:'ALTER MEISTER',rar:2,bau:tova6});
})();
