// Fallen Thrones - ENTWICKLUNGEN RIMOR (13): sechs Figuren, Bewegungen und Effekte. NUR BILD. Regeln: evo_rimor.js, Erklaerung der Felder: evo3d.js
// =====================================================================================
// 1A WEITWURF  1B BOESER BLICK  |  2A DREIGESICHT  2B SCHARFRICHTER  |  3A SCHAEDELHYDRA  3B AUGE DES ABGRUNDS
// Jede Form ist derselbe Rimor (grund(): Ruestung, lila Tuch, Halsfeuer, Faeuste, Beine) mit demselben Kopf an der Kette, Stufe fuer Stufe staerker ausgebaut. Der Weg zeigt sich nur an Anbauten, Waffe und Licht.
// RK = sein Kopf (Ort wie in der Grundfigur, damit das bewegte Gesicht mitgeht), KE = dehnbare Kette. kopfAn() stellt beide je Bild, die Bahn beim Schwingen steht in SW (Winkel, Hoehe, Anteil, Laenge). Er fehlt am Koerper, solange a_kopf lebt. 3A braucht auch die freien Knochen von Umhang und Helmbusch.
// =====================================================================================
EVO3.neu(13,(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK)return{};
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,ARM,BEIN,dreh,kug,rohr,zacke,kreis}=B,{HIP,CH,HD,CAP,CRE,ZUS,THR,SHR,FTR,THL,SHL,rot,orte,add,sub,ap,mm,mul,nrm,crs,dot,quer,klemm}=W;
 const WEISS='#ffffff',WEI=WEISS,RK=ZUS+2,KE=ZUS,FR=CAP+4,EIN=[[1,0,0],[0,1,0],[0,0,1]],XV=[[0,-1,0],[1,0,0],[0,0,1]],ZV=[[1,0,0],[0,0,1],[0,-1,0]],HK=[4.8,-6.6,-.4],KLEIN=[[1e-4,0,0],[0,1e-4,0],[0,0,1e-4]],YS=1.25;   // XV: y zeigt nach vorn, ZV: y zeigt zur Seite
 const gross=(M,f)=>[mul(M[0],f),mul(M[1],f),mul(M[2],f)],hat=(t,o)=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.proj&&Wv.proj.some(q=>q.t===t&&q.o===o&&!q.dead);
 // ---------------------------------------------------------- KOERPERTEILE
 // Kette von 0 bis L auf y, n Glieder abwechselnd laengs und quer
 const kette=(b,n,L,r,d,c,g=1)=>{an(b,g);const h=L/n;for(let i=0;i<n;i++)orte([0,h*(i+.5),0],i%2?[[0,0,1],[0,h*.62/r,0],[-1,0,0]]:[[1,0,0],[0,h*.62/r,0],[0,0,1]],()=>kreis(0,0,0,r,d,c,0,TAU,7,4))};
 // Platte: Vieleck in der yz-Ebene, von x0 bis x1 dick
 const tafel=(P,x0,x1,c,ck)=>{W.neuesTeil();const a=W.Q.col(c),k=W.Q.col(ck||c),t=(x,p)=>W.tx([x,p[0],p[1]]);let y=0,z=0;for(const p of P){y+=p[0]/P.length;z+=p[1]/P.length}const I=t((x0+x1)/2,[y,z]);for(const x of[x0,x1])for(let i=1;i<P.length-1;i++)W.dr(t(x,P[0]),t(x,P[i]),t(x,P[i+1]),a,a,a,I);W.neuesTeil();for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];W.dr(t(x0,p),t(x1,p),t(x1,q),k,k,k,I);W.dr(t(x0,p),t(x1,q),t(x0,q),k,k,k,I)}};
 // Geisterfeuer: drei Lagen und Zungen
 const feuer=(b,C,f,c,c2,n=6,R)=>orte(C,gross(R||EIN,f),()=>{an(b,2);dreh([[-1,3.6],[1.2,4.6],[3.2,4.1],[5.4,2.6],[7.8,1.2],[10.4,.03,.03,-1.6]],{c,n:9,sh:[.78,1.12]});dreh([[.6,2.6,2.6,2],[3,2.6,2.6,2],[5.4,1.1,1.1,1.4],[7.4,.03,.03,.4]],{c:c2,n:7});for(let i=0;i<n;i++){const a=i/n*TAU+.3,h=i%2?7:10;dreh([[.6,1.5,1.5,cos(a)*3,sin(a)*3],[4,1.1,1.1,cos(a)*4.6-.5,sin(a)*4.6],[h,.03,.03,cos(a)*3.8-1.8,sin(a)*3.8]],{c:i%2?c2:c,n:5})}});
 // Augapfel, der nach R blickt: Lider, Iris leuchtet, Schlitz
 const glotz=(b,P,R,r,o,q=1)=>orte(P,gross(R,r),()=>{an(b,.3);kug(0,0,0,1,1,1,o.weiss||'#f4f2d0',{n:q?11:8,m:q?7:5});an(b,2);kug(.52,0,0,.56,.62,.62,o.li,{n:9,m:4});an(b);kug(.98,0,0,.16,.52,.15,'#0b0610',{n:6,m:4});an(b,o.gl||0);kug(-.14,.34,0,1.14,.86,1.16,o.lid,{n:q?11:8,m:q?6:4,sh:[.7,1.15]});kug(-.16,-.52,0,1.1,.62,1.12,o.lid,{n:q?10:7,m:4})});
 // Kleiner Menschenschaedel
 const totenkopf=(b,P,g,f,c,li,R)=>orte(P,gross(R||rot(-g,0,0),f),()=>{an(b);kug(0,.2,0,3.3,3.1,2.9,c,{n:8,m:5,sh:[.72,1.1]});kug(1.3,-2.4,0,1.9,1.5,1.9,ton(c,.84),{n:6,m:3,e:.8});an(b,2);for(const s of S2)kug(2.6,.1,s*1.25,.8,.95,.85,li,{n:5,m:3})});
 // Krone: Reif und n Zacken. y Hoehe, r Halbmesser, h Zackenhoehe
 const krone=(b,y,r,h,n,c,li,o={})=>orte([o.x||0,y,o.z||0],rot(0,o.n||0,o.s||0),()=>{an(b,1);dreh([[-.7,r,r*.95],[.7,r*1.02,r*.97]],{c,n:12,auf:1});dreh([[-.7,r*.9,r*.86],[.7,r*.9,r*.86]],{c:ton(c,.6),n:10,auf:1});for(let i=0;i<n;i++){const a=i/n*TAU,l=h*(i%2?.62:1);rohr([[cos(a)*r*.97,.4,sin(a)*r*.93],[cos(a)*r*1.08,l*.55,sin(a)*r*1.03],[cos(a)*r*1.12,l,sin(a)*r*1.07]],[.95,.6,.05],c,4)}if(li){an(b,2);kug(r*1.02,0,0,.5,.75,.75,li,{n:6,m:3})}});

 // Rimors Haupt, Mitte im Nullpunkt, Halbmesser 4.2. o: art zorn|lach|wein|drei, haut, bart, haar, li (Augen), gold, kopf (false = keine Krone), helm, ohr
 function haupt(b,o,q=1){const r=4.2,h=o.haut,li=o.li,A=o.art||'zorn',E={x:0,y:0,z:0,rx:r*1.03,ry:r*1.1,rz:r*.97},br=(s,f)=>b===RK?W.brau(s,f):f();
  orte(o.C||(b===RK?HK:[0,0,0]),o.f?gross(EIN,o.f):EIN,()=>{an(b);kug(0,0,0,E.rx,E.ry,E.rz,h,{n:14,m:8,sh:[.78,1.08]});rohr([[r-.2,1.2,0],[r+.8,-.5,0],[r,-1.2,0]],[.4,.8,.45],ton(h,.88),5);for(const s of S2)kug(2.6,-.9,s*2.5,1.4,1,1.2,ton(h,1.06),{n:6,m:4});
   for(const s of S2){
    if(A==='lach'){an(b);WB.fleck(E,WB.ov(s*1.75,.7,1.45,1.3,8),.14,'#07120d');an(b,2);WB.band(E,[[s*.6,.5],[s*1.2,1.5],[s*2.2,1.6],[s*3,.6]],[[s*.6,-.1],[s*1.2,.7],[s*2.2,.8],[s*3,-.1]],.32,li)}
    else W.blick(E,s,{z:1.75,y:.5,w:1.25,h:1.05,iris:li,schraeg:A==='wein'?-.75:.62,lid:'#0e1a16',hoehle:ton(h,.38),weiss:'#0b1712',blind:1});
    br(s,()=>rohr(A==='wein'?[[r*.93,2.7,s*.6],[r*.88,2.2,s*1.8],[r*.6,1.2,s*3.1]]:A==='lach'?[[r*.92,2.2,s*.7],[r*.8,3,s*1.8],[r*.6,2.4,s*2.9]]:[[r*1.03,1.2,s*.5],[r*.92,2.3,s*1.8],[r*.62,3,s*3.1]],[.55,.6,.12],o.bart,4));
    if(A==='wein'){an(b,2);rohr([WB.auf3(E,s*1.9,-.4,.3),WB.auf3(E,s*2.2,-2.2,.5),[r*.72,-5.6,s*2.6]],[.3,.45,.75],li,5);kug(r*.7,-6.2,s*2.6,.8,1,.8,li,{n:5,m:3})}}
   // Mund: Grinsen, Zaehne, Klage
   an(b);if(A==='lach'){WB.band(E,[[-2.8,-.6],[-1.4,-1.4],[0,-1.6],[1.4,-1.4],[2.8,-.6]],[[-2.8,-.8],[-1.6,-3],[0,-3.6],[1.6,-3],[2.8,-.8]],.2,'#0a0608');WB.band(E,[[-2.5,-.9],[-1.3,-1.6],[0,-1.8],[1.3,-1.6],[2.5,-.9]],[[-2.4,-1.3],[-1.3,-2.3],[0,-2.6],[1.3,-2.3],[2.4,-1.3]],.36,'#f4f0dc')}
   else if(A==='wein')WB.fleck(E,WB.ov(0,-2.5,1.1,1.2,8),.24,'#0a0608');
   if(o.drei){const g=o.drei>1?1.25:1,l=o.dli;an(b);kug(2.3,2.9,0,2.3,2*g,1.8*g,ton(h,.6),{n:8,m:5});an(b,2);kug(3.5,3,0,1.4,1.5*g,1.2*g,l,{n:8,m:5});an(b);kug(4.75,3,0,.25,1.2*g,.34,'#0b0610',{n:5,m:3});if(o.drei>1){an(b,1);kreis(4.2,3,0,2.3,.5,o.gold,0,TAU,11,4)}}
   if(o.edel){an(b,2);for(const s of S2)kug(2.7,3.1,s*3.1,.7,.8,.8,o.dli||li,{n:6,m:3})}
   if(o.stach){an(b,1);dreh([[1,r*1.08,r*1.04,-.3],[2.2,r*1.08,r*1.04,-.3]],{c:o.eisen,n:11,auf:1,a0:.75,a1:TAU-.75});for(let i=0;i<7;i++){const a=.95+i*.73;rohr([[-.3+cos(a)*r*1.05,1.6,sin(a)*r*1.02],[-.3+cos(a)*r*1.55,2.1,sin(a)*r*1.5]],[1.1,.05],'#c8d4d0',5)}}
   // Bart und Haar
   const nb=q?7:5;an(b);for(let i=0;i<nb;i++){const z=(i-(nb-1)/2)*(4.6/(nb-1)),l=(o.lang||6.4)-Math.abs(z)*1.5;rohr([[r*.72,-1.8,z],[r*1.02,-3.6,z*1.1],[r*.62+(i%2)*.7,-2-l,z*1.25]],[.95,.85,.05],i%2?o.bart:ton(o.bart,.8),5)}for(const s of S2)rohr([[r*1.03,-1,s*.2],[r*.98,-1.3,s*1.6],[r*.7,-3,s*2.9]],[.5,.45,.08],o.bart,4);
   {kug(-.8,1.6,0,r*1.04,r*.8,r*1.02,o.haar,{n:11,m:6,sh:[.65,1.1]});for(let i=0;i<(q?5:3);i++){const z=(i-(q?2:1))*(q?1.5:2.4);zacke([-1.2,2,z],[-3.4,.6,z*1.15],[-4.6+(i%2),-4,z*1.3],1,o.haar,4)}}
   if(o.kopf!==false)krone(b,o.ky??3.1,r*.96,o.kh||3.8,o.kn||8,o.gold,li,{x:-.3,n:-.06,s:o.schief||0});})}

 // Drachenschaedel, schaut nach +x, Kiefergelenk im Nullpunkt: Oberschaedel und Unterkiefer getrennt (fuers Schnappen)
 function drachO(b,o,q=1){const k=o.knochen;an(b);kug(.4,2.2,0,4.6,3.7,4.1,k,{n:9,m:6,sh:[.66,1.1]});orte([3,1.7,0],XV,()=>dreh([[-1,3,3.3],[3,2.2,2.7],[6.6,1.6,2],[9.2,1.5,1.9],[10.6,.4,.8]],{c:k,n:8,e:.85,sh:[.9,1.08]}));
  for(const s of S2){an(b);rohr([[6.6,3.6,s*1],[4.2,5,s*2.4],[1,5.2,s*3.8]],[.7,1.2,.6],ton(k,1.08),5);rohr([[-1.6,4.4,s*2.6],[-6,7.4,s*4.8],[-10.6,7.2,s*6],[-14,9.8,s*6.4]],[1.7,1.4,.9,.05],o.horn,6);if(q)rohr([[-2,1.4,s*3.6],[-5.6,1.4,s*5.8],[-8.6,3,s*6.8]],[1.2,.8,.05],o.horn,5);an(b,2);kug(4,3,s*2.9,1.5,1.05,.9,o.li,{n:7,m:4});if(q)kug(12.4,3,s*.8,.5,.4,.4,o.li,{n:5,m:3});
   an(b);for(let i=0;i<(q?4:3);i++){const x=5+i*(q?2.3:3),l=i===(q?3:2)?3.4:2.1;rohr([[x,.4,s*(2.6-i*.3)],[x+.2,-l,s*(2.4-i*.3)]],[.75,.04],'#fff8e4',4)}}
  an(b);zacke([9.6,3,0],[10.6,4.6,0],[9.8,7,0],1,o.horn,4);if(q)for(let i=0;i<3;i++)zacke([3-i*2.6,5.2,0],[2-i*2.8,7,0],[.4-i*3,8.6-i*.4,0],.9,o.horn,4)}
 function drachU(b,o,q=1){const k=ton(o.knochen,.88);an(b);orte([.6,-1,0],XV,()=>dreh([[-1.4,1.3,3.3],[3,1.1,2.8],[7.6,.9,1.9],[10.4,.9,1.4],[11.4,.3,.5]],{c:k,n:7,e:.85}));for(const s of S2)for(let i=0;i<(q?3:2);i++){const x=5.4+i*(q?2.4:4);rohr([[x,-.4,s*(2.2-i*.32)],[x+.2,1.8,s*(2.1-i*.32)]],[.65,.04],'#fff8e4',4)}zacke([9,-1.4,0],[9.6,-3,0],[8.2,-5,0],.8,o.horn,4);an(b,2);kug(1.4,.3,0,3.2,1,1.7,o.li,{n:6,m:3})}

 function ruestung(o,q){an(HIP,.4);dreh([[-3.6,5.4,6.4],[-.5,6,7],[3.4,6,7]],{c:o.st2,n:11});an(HIP,.2);dreh([[-.2,6.5,7.5],[2.4,6.5,7.5]],{c:o.gurt||'#3c2616',n:12,auf:1});an(HIP,1);orte([6.3,1.1,0],XV,()=>dreh([[-.6,2.7],[.9,2.4]],{c:o.rand,n:8}));an(HIP,2);kug(7.3,1.1,0,.6,1.3,1.3,o.li,{n:7,m:4});
  if(o.rock!==false)for(const[a0,a1]of[[-.55,.55],[.9,1.95],[-1.95,-.9]]){an(HIP,.85);dreh([[0,6.5,7.5],[-3,7,8],[-6,7.4,8.4]],{c:o.st,n:6,a0,a1});an(HIP,1);dreh([[-6,7.45,8.45],[-6.9,7.5,8.5]],{c:o.rand,n:6,a0,a1})}
  an(CH,.9);dreh([[-2,6.2,7.2],[1.4,7.3,8.2],[5,7.7,8.9],[8.6,7.3,9.1],[11,5.5,7.3],[12.4,3.4,4.2]],{c:o.st,n:15});an(CH,1);dreh([[8.8,7.5,9.3],[9.9,7.2,9]],{c:o.rand,n:15,auf:1});an(CH,.8);for(let i=0;i<(q?3:2);i++)dreh([[.2+i*1.5,7+i*.2,8+i*.16],[1.1+i*1.5,7.3+i*.2,8.3+i*.16]],{c:o.st2,n:12,a0:-1.1,a1:1.1,auf:1});
  an(CH,.9);dreh([[11.2,5.2,6.2],[13,4.7,5.5],[14.2,4.6,5]],{c:o.st2,n:12,auf:1});an(CH,1);dreh([[13.8,4.8,5.2],[14.8,5,5.4]],{c:o.rand,n:12,auf:1})}
 function arm(a,f,s,o){an(a,.3);kug(0,.7,0,3.8,3.4,3.8,o.st2,{n:8,m:4});dreh([[1,3.3],[4,3.5],[7.4,2.7]],{c:o.st2,n:8});an(f,.85);dreh([[-.6,2.8],[1,3.6],[2,4.4],[7.4,3.9]],{c:o.st,n:9,e:.9});an(f,1);dreh([[1.4,4.7],[2.7,4.7]],{c:o.rand,n:9})}
 function platte(a,s,o,m=1){an(a,.9);dreh([[-3.6,2.6*m,3*m,0,s*.8],[-1.8,5.5*m,5.7*m,0,s],[1,6.3*m,6.4*m,0,s*1.2],[2.2,6*m,6.1*m,0,s*1.2]],{c:o.st,n:10,e:.85});an(a,1);dreh([[1.3,6.5*m,6.6*m,0,s*1.2],[2.4,6.3*m,6.4*m,0,s*1.2]],{c:o.rand,n:10,e:.85,auf:1});an(a,.85);dreh([[2.6,5.7*m,5.8*m,0,s*1.2],[4.4,5.1*m,5.2*m,0,s*1.2]],{c:o.st2,n:9,e:.85,auf:1})}
 function faust(h,s,o,m=.7){an(h,.9);kug(0,4.2,0,5.4*m,5*m,5.7*m,o.st,{n:9,m:6,e:.72});an(h,1);dreh([[-1.6,4.5*m,4.7*m],[.4,4.8*m,5*m]],{c:o.rand,n:9,e:.9});an(h,.9);for(let i=0;i<4;i++)kug(0,4.2+4.2*m,(i-1.5)*2.9*m,2.5*m,1.9*m,1.4*m,i%2?o.st:o.st2,{n:6,m:3,e:.8});orte([2.4*m,4.4,-s*5.3*m],rot(s*.5,0,-s*.4),()=>kug(0,0,0,2.1*m,3.3*m,1.9*m,o.st,{n:6,m:3,e:.85}))}
 function bein([t,s,f],o){an(t,.4);dreh([[-1,3.9],[2,4.2],[6.2,3.4]],{c:o.hose||o.st2,n:8});an(s,1);kug(.3,0,0,3.4,3.2,3.4,o.rand,{n:7,m:4});an(s,.85);dreh([[1,3.4],[3,3.9],[6.2,3.4]],{c:o.st,n:9});an(f,.85);dreh([[-2.6,5,3.4,1.5],[-1.5,5.2,3.6,1.5],[.6,3.8,3.2,.6],[2.4,3.1,3.1,0]],{c:o.st,n:10,e:.85});an(f,1);dreh([[-2.5,5.1,3.5,1.5],[-1.8,5.25,3.65,1.5]],{c:o.rand,n:10,e:.85,auf:1})}

 // ---------------------------------------------------------- KOPF UND GRUNDKOERPER: in jeder Form derselbe Rimor. Der Weg zeigt sich nur an Anbauten, Waffe und Licht
 const GO='#f0ac40',R0={haut:'#a8c8bc',bart:'#e8efe8',haar:'#c8d4cc',gold:GO,eisen:'#4d6a62'},rk=o=>Object.assign({},R0,{li:ton('#5affb4',1.6)},o);
 const KOPF={'1.0':()=>rk({stach:1,kh:3.4}),'1.1':()=>rk({drei:1,dli:ton('#eaff3a',1.45),kh:3.4}),'2.0':()=>rk({kh:4}),lach:()=>rk({art:'lach',kh:4,kn:6,schief:.2,lang:5.2}),wein:()=>rk({art:'wein',kh:3.6,kn:8,schief:-.16,lang:8}),
  '2.1':()=>rk({kh:3.4,f:.9}),'3.0':()=>rk({kh:4.6,edel:1,lang:6.6}),'3.1':()=>rk({drei:2,dli:ton('#c04aff',1.45),kh:4.6,edel:1,lang:6.4})};
 const kopfVon=(b,k,q)=>{const C=b===RK?HK:[0,0,0];haupt(b,KOPF[k](),q);if(k==='1.0')feuer(b,add(C,[-4,2,0]),.5,ton('#3affa0',1.3),ton('#e4fff0',1.3),q?4:2,rot(0,-1.25,0));if(k==='2.1')kaefig(b,C,q)};
 // Eisenkaefig als Morgenstern, vorn offen: Gesicht und Krone bleiben zu sehen
 function kaefig(b,C,q){const c='#5f686a',c2='#939c9c';orte(C,EIN,()=>{an(b,1);for(const w of[-.72,0,.72])orte([0,0,0],rot(w,0,0),()=>kreis(0,0,0,5.6,.45,c,0,TAU,12,4));for(const y of[-3.4,3])dreh([[y-.5,4.8],[y+.5,4.8]],{c:c2,n:11,auf:1});dreh([[-.7,5.85],[.7,5.85]],{c:'#a81e28',n:10,auf:1,a0:.85,a1:TAU-.85});
  for(let i=1;i<7;i++){const a=i*TAU/8+.39;rohr([[cos(a)*5.6,0,sin(a)*5.6],[cos(a)*8.2,0,sin(a)*8.2]],[1.3,.05],'#ccd4d4',5)}for(let i=0;i<4;i++){const a=i*1.571+.785;rohr([[cos(a)*3.9,-4.1,sin(a)*3.9],[cos(a)*5.6,-6.2,sin(a)*5.6]],[1.2,.05],'#ccd4d4',5)}})}
 // Lila Umhang, fest am Koerper (wo die Umhangknochen fuer anderes gebraucht werden)
 function mantel(q,z1='#4a2268',z2='#5a2a7a'){for(const[b,L]of[[CH,[[10.6,6.8,8.8],[4,8.4,10],[-4,8.8,10.6]]],[HIP,[[5,8.2,10],[-1,8.8,10.6],[-5.6,9.4,11]]]]){an(b);dreh(L,{c:'#4a2268',n:10,a0:1.75,a1:TAU-1.75,auf:1,sh:[.7,1.15]});dreh(L.map(p=>[p[0],p[1]-.5,p[2]-.5]),{c:'#22102e',n:7,a0:1.8,a1:TAU-1.8,auf:1})}an(HIP);if(q)for(let i=0;i<7;i++){const a=2.05+i*.365;zacke([cos(a)*9.1,-5.2,sin(a)*10.7],[cos(a)*9.6,-7,sin(a)*11.1],[cos(a)*9.7,-8.8-(i%2)*1.6,sin(a)*11.2],1.9,i%2?z1:z2,4)}}
 // Der ganze Rimor: o.sch Schultern, o.fr und o.fl Faeuste, o.hf Halsfeuer
 function*grund(q,x={}){const o=Object.assign({st:'#3f8270',st2:'#1f423a',rand:GO,li:ton('#5affb4',1.35),gurt:'#5a3820',sch:1,fr:.68,fl:.68,hf:.55},x);ruestung(o,q);
  an(HIP);dreh([[1,6.6,7.6],[-4,7.7,8.6],[-9.4,8.4,9.2]],{c:'#5a2a7a',n:5,a0:-.42,a1:.42,sh:[.7,1.1]});an(HIP,1);dreh([[-9.2,8.6,9.4],[-10.3,8.6,9.4]],{c:o.rand,n:5,a0:-.42,a1:.42});yield;
  feuer(HD,[0,-1,0],o.hf,ton('#3affa0',1.3),ton('#e4fff0',1.35),q?5:2);yield;
  for(const[a,f,h,s]of ARM){arm(a,f,s,o);platte(a,s,o,o.sch);faust(h,s,o,s>0?o.fr:o.fl);yield}
  for(const b of BEIN)bein(b,o);yield;return o}
 // Stufe 3: Goldrand, Edelsteine und Zacken an derselben Ruestung
 function pracht(li,q){an(CH,1);for(const s of S2){rohr([[8.6,9.6,s*.6],[9.4,6,s*4.4],[7.6,1,s*2]],[.7,.95,.4],GO,5);rohr([[3,11.4,s*6.4],[1.4,14,s*7.8],[-.4,16.6,s*8.2]],[1.3,1,.05],GO,5)}orte([8.8,5.2,0],XV,()=>dreh([[-.8,3],[.8,2.6]],{c:GO,n:8}));an(CH,2);kug(9.7,5.2,0,1,1.9,1.9,li,{n:8,m:4});for(const[a,f,h,s]of ARM){an(a,2);kug(3.4,-1.6,s*4.6,1.5,1.6,1.6,li,{n:7,m:4});an(f,1);for(const x of S2)rohr([[x*3.4,3,s*2.6],[x*5.2,-1.8,s*4.4]],[1.1,.05],GO,4)}}

 // ---------------------------------------------------------- 1A WEITWURF: Rimor mit kleinem Tribock auf dem Ruecken (Winde FR, Wurfarm FR+1) und Kettenarm, Stacheln unter der Krone
 function*f1a(q){B.SP=q?1:.9;const ho='#8a5a30',ho2='#5e3a1e',ei='#53645f';yield*grund(q,{fr:.74});mantel(q);yield;
  for(const[a,f,h,s]of ARM)if(s>0){an(f,1);for(const y of[2.2,4.4,6.6])dreh([[y-1.1,4.4],[y,5.7],[y+1.1,4.4]],{c:y===4.4?GO:ei,n:10,auf:1})}
  for(const s of S2){an(CH,.1);rohr([[-7,-3,s*5],[-10.4,3,s*4.8],[-10.4,9,s*3.8]],[1.3,1.4,1.2],ho,5);an(CH,1);dreh([[0,1.8,1.8,-9,s*4.9],[1.6,1.8,1.8,-9.6,s*4.9]],{c:GO,n:6});kug(-10.4,9.2,s*4,1.8,1.8,1.4,GO,{n:7,m:4})}an(CH,.6);rohr([[-10.4,9,-4.2],[-10.4,9,4.2]],.9,ei,6);yield;
  orte([0,0,0],ZV,()=>{an(FR,.1);dreh([[-6,2.6],[6,2.6]],{c:ho2,n:8});an(FR,1);for(const y of[-3,0,3])dreh([[y-1.4,2.8],[y,4],[y+1.4,2.8]],{c:ei,n:9,auf:1});for(const s of S2){dreh([[s*8-1,5],[s*8+1,5]],{c:GO,n:10});for(let i=0;i<6;i++){const a=i/6*TAU;orte([cos(a)*5.6,s*8,sin(a)*5.6],rot(-a,0,0),()=>kug(0,0,0,1.5,1,1.2,GO,{n:4,m:3,e:.6}))}}});yield;
  an(FR+1,.1);rohr([[0,-6,0],[.4,2,0],[0,11,0]],[1.8,1.7,1.1],ho,6);an(FR+1,1);for(const y of[-3,5])dreh([[y-.8,2.1],[y+.8,2.1]],{c:GO,n:7});an(FR+1,.8);kug(0,-7.4,0,3.2,3,3.8,ei,{n:8,m:5,e:.6});an(FR+1,1);for(let i=0;i<4;i++){const a=i*1.571+.785;rohr([[0,10.6,0],[cos(a)*3.2,12.4,sin(a)*3.2],[cos(a)*2.6,16.4,sin(a)*2.6]],[1,1,.05],GO,5)}feuer(FR+1,[0,12,0],.42,ton('#3affa0',1.3),ton('#e4fff0',1.35),q?3:0);yield;
  kopfVon(RK,'1.0',q);yield;kette(KE,q?6:5,10,1.2,.36,ei)}

 // ---------------------------------------------------------- 1B BOESER BLICK: Rimor mit drittem Auge, je einem Auge in der Schulter, einem im Halsfeuer und wachen Augen im lila Umhang
 function*f1b(q){B.SP=q?1:.7;const o={li:ton('#e8ff2e',1.3),lid:'#4a2268'};yield*grund(q,{hf:.6});
  for(const[a,f,h,s]of ARM){glotz(a,[.6,-1.2,s*5.2],rot(-s*1.5,0,0),3.7,o,q);an(a,1)}glotz(HD,[1.6,3.6,0],EIN,3.4,o,q);yield;
  an(CH);const w0=1.5;dreh([[9,7.2,9.4],[12,8.2,10.8],[14.6,9.6,12.4]],{c:'#4a2268',n:9,a0:w0,a1:TAU-w0,auf:1,sh:[.7,1.2]});dreh([[9.4,6.8,9],[12,7.8,10.4],[14.4,9.2,12]],{c:'#7a3a9a',n:9,a0:w0,a1:TAU-w0,auf:1});an(CH,1);for(let i=0;i<5;i++){const w=w0+i/4*(TAU-2*w0);rohr([[cos(w)*7.4,9,sin(w)*9.6],[cos(w)*9.6,14.4,sin(w)*12.4],[cos(w)*10.2,16.6,sin(w)*13]],[.9,.8,.05],GO,4)}yield;
  W.umhang('#4a2268','#22102e',GO);for(const[i,y,r]of q?[[4,1,3.2],[6,0,2.5],[8,0,2.5],[10,1,3.4]]:[[4,1,3.2],[10,1,3.4]])glotz(CAP+i,[0,y,.6],[[0,0,1],[0,-1,0],[1,0,0]],r,o,0);yield;
  kopfVon(RK,'1.1',q);yield;kette(KE,q?6:5,10,1.15,.34,'#53645f')}

 // ---------------------------------------------------------- 2A DREIGESICHT: Rimor mit drei seiner Koepfe (zornig rechts, lachend links, weinend auf dem Ruecken), Schaedel auf den Schultern, Hermelin am Umhang
 function*f2a(q){B.SP=q?.84:.58;const kn='#e6e6cc',li=ton('#5affa0',1.35);yield*grund(q,{sch:1.03});
  for(const[a,f,h,s]of ARM){totenkopf(a,[2.8,-1.2,s*3.8],s*.6,1.08,kn,li);if(q)totenkopf(a,[-3.2,-1.2,s*4],s*1.7,.95,kn,li)}
  an(CH);const nh=q?11:6;for(let i=0;i<nh;i++){const w=1+i/(nh-1)*(TAU-2);kug(cos(w)*6.8-.6,11.8,sin(w)*8.6,2.6,2.2,2.6,i%2?WEISS:'#e4e4dc',{n:6,m:4})}yield;
  mantel(q,WEISS,'#e4e4dc');yield;kopfVon(RK,'2.0',q);kette(KE,q?5:3,10,1.2,.38,GO);yield;
  haupt(ZUS+3,KOPF.lach(),q);kette(ZUS+4,q?5:3,10,1.2,.38,GO);yield;haupt(ZUS+5,KOPF.wein(),q);kette(ZUS+6,q?5:3,10,1.2,.38,GO)}

 // ---------------------------------------------------------- 2B SCHARFRICHTER: Rimor mit Stachelschultern, Lederriemen und einem Fallbeil auf dem Ruecken (Klinge FR faellt bei jedem Schlag), der Kopf steckt im offenen Kaefig
 function*f2b(q){B.SP=q?1.1:.86;const li=ton('#ff2e3a',1.4),ho='#5e3626',ei='#939c9c';yield*grund(q,{sch:1.04,fr:.72,fl:.7});mantel(q);yield;
  for(const[a,f,h,s]of ARM){an(a,1);for(const x of[-1,0,1])rohr([[x*3.4,-2,s*4.2],[x*4.6,-4.6+Math.abs(x),s*7.4]],[1.4,.05],'#ccd4d4',5)}an(CH,.2);for(const s of S2)rohr([[3,12,s*6.6],[8.8,8,s*3.4],[8.6,2,s*-2.8],[4,-1.6,s*-7]],1.1,'#5a2a1c',5);totenkopf(CH,[9,5,0],0,.72,'#e6e6cc',li);yield;
  orte([-2.6,-2.4,0],gross(EIN,.64),()=>{for(const s of S2){an(CH,.1);orte([-12,0,s*9.4],rot(.785,0,0),()=>dreh([[-6,1.9],[26,1.7]],{c:ho,n:4}));an(CH,.9);for(const y of[-3,17])orte([-12,y,s*9.4],rot(.785,0,0),()=>dreh([[-1,2.3],[1,2.3]],{c:GO,n:4}));an(CH,1);rohr([[-12,26,s*9.4],[-12,30.4,s*9.4]],[1.7,.05],'#ccd4d4',5);rohr([[-7,5,s*5],[-12,6.4,s*9]],1.2,ho,5)}an(CH,.1);orte([-12,24.4,0],ZV,()=>orte([0,0,0],rot(.785,0,0),()=>dreh([[-12,2],[12,2]],{c:ho,n:4})));});yield;
  an(FR,1);tafel([[-5,7.8],[1.8,-7.8],[7.4,-7.8],[7.4,7.8]],-.7,.7,'#b8c4c4','#8a9696');an(FR,2);tafel([[-5.2,7.9],[-3,7.9],[3.8,-7.9],[1.6,-7.9]],-.8,.8,li);an(FR,.8);tafel([[6.4,8.2],[6.4,-8.2],[9.4,-8.2],[9.4,8.2]],-1.6,1.6,ho);yield;
  kopfVon(RK,'2.1',q);yield;kette(KE,q?6:5,10,1.4,.46,ei)}

 // ---------------------------------------------------------- 3A SCHAEDELHYDRA: derselbe Rimor in voller Pracht, aus dem Halskragen legen sich fuenf schlanke Knochenhaelse ueber Nacken und Schultern (je drei Glieder und ein kleiner Schaedel, alle einzeln beweglich)
 const NB=[[FR,FR+1,FR+2,FR+3],[FR+4,FR+5,FR+6,FR+7],[FR+8,FR+9,FR+10,CRE+3],[ZUS+1,ZUS+3,ZUS+4,ZUS+5],[ZUS+6,CRE,CRE+1,CRE+2]];
 function*f3a(q){B.SP=q?.86:.56;const li=ton('#2aff86',1.35),kn='#e6e6cc',kn2='#b4b898';yield*grund(q,{sch:1.05,fr:.72,fl:.72});mantel(q);pracht(li,q);yield;
  for(let i=0;i<5;i++){const N=NB[i];for(let j=0;j<3;j++){const r=2.7-j*.35;an(N[j]);for(const y of q?[2.4,7.4]:[5])kug(0,y,0,r,q?3:5.4,r,y>5?kn2:kn,{n:q?6:5,m:q?4:3,sh:[.7,1.1]});if(q)rohr([[-r*.7,5,0],[-r*2.2,6,0]],[1,.05],kn2,4);if(q)an(N[j],2),dreh([[0,r*.6],[10,r*.55]],{c:li,n:4,auf:1})}
   schlange(N[3],i?0:1,li,kn,q);yield}
  kopfVon(RK,'3.0',q);yield;kette(KE,q?6:5,10,1.3,.42,GO)}
 // Kleiner Schlangenschaedel, schaut nach +x: Hirnschale, Schnauze, Kiefer offen, zwei Hoerner. Der mittlere traegt eine Krone
 function schlange(b,kr,li,kn,q){an(b);kug(0,1.4,0,3.4,2.8,3.1,kn,{n:7,m:4,sh:[.7,1.1]});orte([2,1.2,0],XV,()=>dreh([[-1,2.2,2.5],[3.4,1.5,1.9],[6.4,1,1.3],[7,.3,.5]],{c:kn,n:6,e:.85}));orte([.6,-1.2,0],rot(0,.42,0),()=>orte([0,0,0],XV,()=>dreh([[-1,1,2.3],[4,.7,1.6],[7,.5,.9]],{c:'#c8caa8',n:5,e:.85})));
  for(const s of S2){rohr([[-1.4,3,s*2],[-5,5,s*3.4],[-8.4,4.6,s*4]],[1.2,.9,.05],'#3a5a4a',4);for(let i=0;i<(q?2:1);i++)rohr([[4+i*3,.4,s*(1.7-i*.4)],[4.2+i*3,-1.8,s*(1.6-i*.4)]],[.55,.04],'#fff8e4',3);an(b,2);kug(2.6,2,s*2.1,1.2,.9,.8,li,{n:5,m:3});an(b)}if(kr)krone(b,3.8,2.7,3,5,GO)}

 // ---------------------------------------------------------- 3B AUGE DES ABGRUNDS: derselbe Rimor in voller Pracht. Sein Kopf schwebt an der Kette vor der rechten Schulter, das Stirnauge ist offen, ein Reif kleiner Augen (RIN) kreist auf dem Ruecken
 const RIN=ZUS+3;
 function*f3b(q){B.SP=q?1:.76;const li=ton('#c04aff',1.35),o={li:ton('#c04aff',1.4),lid:'#4a2268'};yield*grund(q,{sch:1.05,fr:.72,fl:.72});pracht(li,q);yield;
  for(const[a,f,h,s]of ARM)glotz(a,[.6,-1.2,s*5.2],rot(-s*1.5,0,0),3.5,o,0);W.umhang('#4a2268','#22102e',GO);yield;
  an(RIN,1);kreis(0,0,0,12.6,.8,GO,0,TAU,q?20:14,4);for(let i=0;i<8;i++){const a=i/8*TAU,c=cos(a),d=sin(a);if(i%2){an(RIN,1);rohr([[0,c*12.6,d*12.6],[0,c*17.6,d*17.6]],[1.5,.05],GO,4)}else glotz(RIN,[.4,c*12.6,d*12.6],EIN,2.5,o,0)}yield;
  kopfVon(RK,'3.1',q);yield;kette(KE,q?8:6,10,1.2,.4,GO)}

 // ---------------------------------------------------------- MASSE UND EIGENE KNOCHEN
 const mass=(s,w)=>Object.assign({busch:null},s===3?{sh:[9.6,10]}:null,s===1&&w===0||s===2||s===3&&w===0?{tuch:null}:null);
 // Bahn des Kopfes: [Bild, Winkel um die Figur (0 vorn, 90 rechts), Hoehe (0 waagerecht, -90 haengt), Anteil gestreckt, Kettenlaenge, Anteil aufrecht]
 const lese=(K,k)=>{let i=0;if(k<=K[0][0])return K[0];while(i<K.length-2&&k>=K[i+1][0])i++;const a=K[i],b=K[i+1],u=klemm((k-a[0])/(b[0]-a[0]||1),0,1),v=b[6]?u*u:a[6]?1-(1-u)*(1-u):u*u*(3-2*u);return a.map((x,j)=>x+((b[j]??0)-x)*v)};
 const L0=2.6,ruhe=(t,az=0,el=-55)=>[t,az,el,0,L0,0,0];
 const SW={
  '1.0':{light:(s,e)=>[ruhe(0),[s-2.4,0,-150,1,9,0,0],[s+.4,0,-362,1,15,0,1],[s+3.4,0,-398,.9,12,0,1],ruhe(e,0,-415)],special:(s,e)=>[ruhe(0),[s*.45,0,-160,1,9,0,0],[s,0,-420,1,14,0,1],ruhe(e,0,-415)]},
  '1.1':{light:(s,e)=>[ruhe(0,90),[s-1.4,300,14,1,8,0,0],[s+3,440,-4,1,11,0,1],[s+7,500,-20,.7,8,0,1],ruhe(e,450)],special:(s,e)=>[ruhe(0),[s*.5,200,30,1,7,0,0],[s,370,20,1,12,0,1],ruhe(e,360)]},
  '2.0':{light:(s,e)=>[ruhe(0,40),[s-1,80,-4,1,9,0,0],[s+6,80,0,1,13,0,0],ruhe(e,40)],special:(s,e)=>[ruhe(0),[s*.5,60,50,1,8,0,0],[s,10,20,1,13,0,1],ruhe(e)]},
  '2.1':{light:(s,e)=>[ruhe(0),[s-2,150,62,1,8,0,0],[s-.6,60,84,1,11,0,0],[s+.6,-14,-22,1,14,0,1],[s+4,-20,-34,.9,12,0,0],ruhe(e,0)],special:(s,e)=>[ruhe(0),[s*.4,120,40,1,8,0,0],[s*.8,300,60,1,10,0,0],[s,366,30,1,14,0,1],ruhe(e,360)]}};
 SW['3.0']={light:(s,e)=>[ruhe(0,90),[s-1.4,290,20,1,8,0,0],[s+3,440,0,1,14,0,1],[s+7,510,-10,.7,9,0,1],ruhe(e,450)],special:SW['1.0'].special};SW['3.1']={light:(s,e)=>[[0,0,20,0,9,1,0],[s-1,-50,34,.9,7,1,0],[s+2,0,20,1,10,1,1],[e,0,20,0,9,1,0]],special:(s,e)=>[[0,0,20,0,9,1,0],[s*.55,-150,50,1,6,1,0],[s,0,20,1,14,1,1],[e,0,20,0,9,1,0]]};
 const ULT=(s,e)=>[ruhe(0),[s-3,0,30,.9,5,.8,0],[s,0,12,1,13,1,1],[e+6,0,6,1,12,1,0],ruhe(e+14)];
 const dreheZu=(a,b)=>{const c=dot(a,b),k=crs(a,b),s=W.len(k);if(s<1e-5)return c>0?v=>v:v=>[v[0],-v[1],-v[2]];const u=mul(k,1/s);return v=>add(add(mul(v,c),mul(crs(u,v),s)),mul(u,dot(u,v)*(1-c)))};
 // Glied zwischen zwei Punkten: Netz ist 10 lang
 const spann=(x,b,A,E,f=1)=>{const d=sub(E,A),l=W.len(d)||.01,Y=mul(d,1/l),X=quer(Math.abs(Y[0])<.9?[1,0,0]:[0,0,1],Y);x.setz(b,[mul(X,f),mul(Y,l/10),mul(crs(X,Y),f)],A)};
 // Kopf kb an Kette ke, Hand bei wr: K = Bahnpunkt oder null (haengt), f Groesse, da = Kopf ist am Koerper
 function kopfAn(x,kb,ke,wr,K,f,da,ph,gf){const{Mh,Mc}=x,A0=add(wr,ap(Mh,[.6,-2.6,ph?-1.2:1.2])),t=x.tk,g=K?K[3]:0;let d=nrm([.5-(x.vf||0)*.1+sin(t*.05+ph)*.06,-1,-(x.vs||0)*.1+sin(t*.037+ph)*.08]);if(x.lieg)d=nrm([.6,-.5,.3]);else d=ap([Mh[0],EIN[1],Mh[2]],d);
  let L=L0,auf=0;if(K&&g>0){const a=K[1]/57.3,e=K[2]/57.3,q=[cos(a)*cos(e),sin(e),sin(a)*cos(e)];d=nrm(add(mul(d,1-g),mul(q,g)));L+=(K[4]-L0)*g;auf=K[5]*g}
  const A=add(mul(A0,1-g),mul(wr,g)),r=5.2*f,P=add(A,mul(d,L+r)),dk=nrm(add(mul(d,1-auf),[0,-auf-1e-3,0])),R=dreheZu([0,-1,0],dk),F=gross(Mh.map(R),f);
  if(!da){x.setz(kb,KLEIN,A);spann(x,ke,A,add(A,mul(d,L+2)));if(gf)gf.folge(x,KLEIN,A);return A}
  const O=sub(P,ap(F,kb===RK?HK:[0,0,0]));x.setz(kb,F,O);if(gf)gf.folge(x,F,O);spann(x,ke,A,sub(P,mul(d,auf>.5?r*.8:r*.72)));return P}
 // Halskurve: vier Punkte
 const bez=(a,b,c,d,u)=>{const v=1-u,p=v*v*v,q=3*v*v*u,r=3*v*u*u,s=u*u*u;return[0,1,2].map(i=>a[i]*p+b[i]*q+c[i]*r+d[i]*s)};
 const ZIEL=[[-.6,5.8,0],[2.6,4,7.8],[2.6,4,-7.8],[5.6,.4,14],[5.6,.4,-14]],HF=.58;
 function zusatz(x,s,w,alt){alt();if(!x.s.bones)return;const{S,Mc,Mh,cb,hp,p,art}=x,t=x.tk,dt=x.dt||0,gf=typeof GEF!=='undefined'&&GEF,am=v=>add(cb,ap(Mc,v)),F=s+'.'+w,da=!hat('a_kopf',p.slot),m=p.mv,sm=m?Math.max(1,m.s):5,e=m?sm+(m.a||0)+(m.r||0):20,zu=(k,z,v)=>S[k]=(S[k]??z)+(z-(S[k]??z))*Math.min(1,v*dt);
  {let K=null;if(m&&p.act===art&&!x.lieg){const f=SW[F][art];K=art==='ult'?lese(ULT(sm,e),p.at):f?lese(f(sm,e),p.at):null}if(art==='sieg'&&F!=='3.1')K=[0,0,80,1,6,1];
   if(F==='3.1'){const L=typeof Wv!=='undefined'&&Wv&&Wv.proj?Wv.proj.find(q=>q.t==='a_erlicht'&&q.o===p.slot&&!q.dead):null;if(L&&!x.lieg)K=[0,(a=>Math.atan2(sin(a),cos(a))*57.3)(Math.atan2(L.vy*YS,L.vx)-p.aim),20,1,9,1];return schwebe(x,K,da,gf,zu)}
   const P=kopfAn(x,RK,KE,x.wr,K,F==='3.0'?1.06:1,da,0,gf);x.s.rKopf=x.we(P);
   if(F==='2.0'){const da2=!hat('a_erkopf',p.slot),K2=K&&[K[0],-K[1],K[2],K[3],K[4],K[5]],P2=kopfAn(x,ZUS+3,ZUS+4,x.wl,K2,.92,da2,2,null);x.s.rKopf2=x.we(P2);
    // dritter Kopf: haengt an kurzer Kette auf dem Ruecken und schaut nach hinten, beim Schlag loest er sich und kreist
    const lo=art==='light'?1:art==='ult'?.6:0,g=zu('evLo',lo,.25),A=am([-6.4,10.6,0]),q=t*.05,R3=am([-13.4-(x.vf||0)*.5,1.6+.3*sin(q),.8*sin(q*.8)]),K3=add(cb,[13*cos(t*.42),13+1.2*sin(q),13*sin(t*.42)]),P3=x.lieg?add(A,[-4,3,0]):add(mul(R3,1-g),mul(K3,g)),M=mm(Mc,rot(PI*(1-g)+.12*sin(q*.7),.1*(1-g),.06*sin(q)));x.setz(ZUS+5,da2?M:KLEIN,P3);spann(x,ZUS+6,A,da2?add(P3,[0,3.6,0]):add(A,[-2,-7,2*cos(q)]));x.s.rKopf3=x.we(P3)}
   if(F==='1.0'){S.evW=(S.evW||0)+dt*(art==='light'||art==='special'?.5:.012);let a=-.72+.05*sin(t*.05);if(m&&K&&(art==='light'||art==='special')){const k=p.at;a=k<sm-2?-.62-.5*klemm(k/(sm-2||1),0,1):k<sm+1?-1.12+2.5*klemm((k-sm+2)/3,0,1):1.38-2*klemm((k-sm-1)/(e-sm-1||1),0,1)}x.setz(FR,gross(mm(Mc,rot(0,-S.evW,0)),.72),am([-10.8,-.6,0]));const Ma=gross(mm(Mc,rot(0,a,0)),.64),Pa=am([-10.4,8.2,0]);x.setz(FR+1,Ma,Pa);x.s.rArm=x.we(add(Pa,ap(Ma,[0,14,0])))}
   if(F==='2.1'){let y=14.6+.3*sin(t*.05);if(m&&(art==='light'||art==='special'||art==='ult')){const k=p.at;y=k<sm-1?14.6+1.4*klemm(k/(sm||1),0,1):k<sm+1.4?16-14*klemm((k-sm+1)/2.4,0,1)**2:2+12.6*glatt(klemm((k-sm-5)/(e-sm-5||1),0,1))}x.setz(FR,gross(Mc,.64),am([-10.3,-2.4+y*.64,0]))}
   if(F!=='3.0')return}
  // Hydra: jeder Hals folgt seinem Ziel, beim Schlag schnellen sie nacheinander vor, beim Atem richten sich alle nach vorn
  const vo=nrm([Mc[0][0],0,Mc[0][2]]),re=[-vo[2],0,vo[0]],W3=v=>[vo[0]*v[0]+re[0]*v[2],v[1],vo[2]*v[0]+re[2]*v[2]],od=zu('evO',hat('a_erodem',p.slot)&&!x.lieg?1:0,.16),B0=S.evB||(S.evB=[0,0,0,0,0]),R0=S.evRe||(S.evRe=[0,0,0,0,0]);x.s.rMaul=x.s.rMaul||[];
  for(let i=0;i<5;i++){const k=p.at,sg=i?(i%2?1:-1):0,q=t*(.034+i*.004)+i*1.9,T0=ZIEL[i],N=NB[i];let zb=0,zr=0;
   if(m&&art==='light'){const a=sm-2+i*2.6;zr=k<a?klemm(k/3,0,1):0;zb=k>=a&&k<a+4?1:0}if(m&&art==='special')zr=k<sm-1.5?1:0;if(m&&art==='ult')zr=k<sm-2?1.2:0;
   B0[i]+=(zb-B0[i])*Math.min(1,(zb>B0[i]?.55:.17)*dt);R0[i]+=(zr-R0[i])*Math.min(1,.3*dt);const b=B0[i],r=R0[i];
   let T=[T0[0]+1.1*sin(q)+b*32-r*4+od*7,T0[1]+.9*sin(q*1.3+1)-b*(i>2?-2:2)+r*2+od*sin(t*.9+i),T0[2]+1.2*sin(q*.8)-b*T0[2]*.2-(x.vs||0)];if(x.lieg)T=[-6+i*2,2,T0[2]*.8];
   const P0=am([-3.4,11.6,sg*(i>2?4.6:2.6)]),PT=add(P0,W3(T)),D=nrm(W3([1,-.12-b*.1+r*.35,sg*(.1+od*.42)+.18*sin(q*.7)])),P1=add(P0,W3([-4.4-r*2+b*7,(i>2?3:5.4)-b,T[2]*.5])),P2=add(sub(PT,mul(D,4+b*7)),[0,i>2?2.6:1,0]),U=[0,.34,.68,1].map(u=>bez(P0,P1,P2,PT,u));
   for(let j=0;j<3;j++){const d=sub(U[j+1],U[j]),l=W.len(d)||.01,Y=mul(d,1/l),X=quer(Math.abs(dot(vo,Y))<.95?vo:[0,1,0],Y);x.setz(N[j],[mul(X,HF),mul(Y,l/10*1.06),mul(crs(X,Y),HF)],U[j])}
   const Y=quer([0,1,0],D),Z=crs(D,Y),rl=.12*sin(q*1.1),Y2=add(mul(Y,cos(rl)),mul(Z,sin(rl))),fl=(i?1:1.12)*(HF+.3*b);x.setz(N[3],gross([D,Y2,crs(D,Y2)],fl),PT);x.s.rMaul[i]=x.we(add(PT,mul(D,8*fl)))}}
 // 3B: der Kopf schwebt vor der rechten Schulter, die Kette laeuft zur rechten Faust, der Augenreif (RIN) kreist auf dem Ruecken. K = Bahn beim Schwingen
 function schwebe(x,K,da,gf,zu){const{S,Mc,cb,p,art}=x,am=v=>add(cb,ap(Mc,v)),t=x.tk,dt=x.dt||0,g=zu('evHg',K?K[3]:0,.5),f=1.14+.2*g,L=S.evHk=K||S.evHk||[0,0,20,0,9,1],a=L[1]/57.3,el=Math.max(-.2,L[2]/57.3);
  const Q=x.lieg?[cb[0]+14,8.5,cb[2]+3]:am([13.5-(x.vf||0)*1.2,7+.8*sin(t*.045),14+.7*sin(t*.03)-(x.vs||0)*1.2]),l=(L[4]||9)+7,Zi=add(x.wr,[cos(a)*cos(el)*l,sin(el)*l+3,sin(a)*cos(el)*l]),P=add(mul(Q,1-g),mul(Zi,g)),ny=(x.lieg?.5:.05+.04*sin(t*.041))+(art==='ult'?-.2:0),M=rot(-a*g+.08*sin(t*.023),ny,.05*sin(t*.037)),h=v=>add(P,ap(M,mul(v,f)));
  const D=zu('evDa',da?1:0,da?.2:1),da1=D>.03,F=da1?gross(M,f*D):KLEIN,O=sub(P,ap(F,HK));x.setz(RK,F,da1?O:P);if(gf)gf.folge(x,F,da1?O:P);
  S.evRi=(S.evRi||0)+dt*(.016+(art==='ult'?.06:0));x.setz(RIN,gross(mm(Mc,mm(rot(PI,-.2,0),rot(0,0,S.evRi))),.68),am([-13,5.4,0]));
  spann(x,KE,x.wr,da1?h([-1.4,-3.4,1.6]):add(x.wr,[1.4*sin(t*.06),-7,1.4*cos(t*.05)]));x.s.rAuge=x.we(h([5,3,0]));x.s.rKopf=x.we(P)}

 // ---------------------------------------------------------- BEWEGUNGEN
 const G=BWG,P=(X,o)=>G.P(X.I,o),sch=X=>X.nr%2,fu=(X,Z,g=6,h=4,b=5)=>G.fuesse(X,Z,g,h,b),ohne=X=>hat('a_kopf',X.p.slot);
 // Ohne Kopf: abwechselnd harte Faustschlaege mit ganzer Drehung (alle Formen der Stufen 1 und 2)
 const box=X=>{const s=X.s,r=sch(X)?1:-1,re=r>0?'R':'L',l=r>0?'L':'R',A=P(X,{H:[-3,-2.6,r],y:[-r*.95,.04,0],c:[-r*.7,0,0],[re]:[-7,2.6,r*10],[l]:[9.6,3,-r*4],A:[-7,0,6,0],B:[6,0,-5.6,0],s:[.93,0,0]}),Q=P(X,{H:[6,-2,0],y:[r*.6,.26,0],c:[r*.8,.2,0],[re]:[15,4.4,r*3],[l]:[-3,-1,-r*10],A:[r>0?-8:9,0,5.6,.4],B:[r>0?9:-8,0,-5,.4],s:[1.08,0,0]});return fu(X,G.bahn([[0,X.I],[s-1.6,A],[s,Q,'x'],[s+3,Q],[X.e,X.I]],X.k))};
 const bew={
  '1.0':{ // Tribock: weit zurueck, der ganze Koerper klappt ueber Kopf nach vorn
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,A=P(X,{H:[-5,-1.6,1],y:[-.55,-.36,0],c:[-.4,-.34,0],n:[.4,.1,0],R:[-8,6,9],L:[11,6,-5],A:[-8,0,6,.2],B:[7,1.4,-5.6,-.4],s:[.98,0,0]}),M=P(X,{H:[1,3,0],y:[-.1,-.2,0],c:[0,-.3,0],n:[0,-.1,0],R:[2,18,5],L:[7,4,-8],s:[1.1,0,2]}),Q=P(X,{H:[6,-4.4,0],y:[.3,.56,0],c:[.3,.42,0],n:[-.2,-.4,0],R:[14.6,2,3],L:[-5,2,-11],A:[-9,0,6,.8],B:[10,0,-5.4,0],s:[.9,0,0]});return fu(X,G.bahn([[0,I],[s-2.4,A],[s-1,M],[s+.4,Q,'x'],[s+4,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-6,-4,1],y:[-.9,-.2,.1],c:[-.6,-.3,0],n:[.7,.1,0],R:[-10,2,10],L:[11,9,-4],A:[-9,0,6,0],B:[8,1,-5.6,-.3],s:[.9,0,0]}),Q=P(X,{H:[8,-1,0],y:[.5,.44,0],c:[.5,.3,0],n:[-.4,-.3,0],R:[15,10,2],L:[-7,-1,-11],A:[-11,1,5,1],B:[11,0,-5.4,0],s:[1.1,0,3]});return G.bahn([[0,I],[s*.55,A],[s-1.6,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+4,I]],X.k)}},
  '1.1':{ // Boeser Blick: gleitende Drehung mit wehendem Mantel, die linke Hand zeigt ihr Auge
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,A=P(X,{H:[-2.4,-2.6,-1],y:[1,.06,-.08],c:[.7,0,-.1],n:[-.8,0,0],R:[8,3,-3],L:[2,7,-12],A:[6,0,5.4,0],B:[-6,0,-6,.2],s:[.93,0,0]}),Q=P(X,{H:[4,-1.4,1],y:[-.5,.16,.08],c:[-.6,.06,.1],n:[.6,-.04,0],R:[5,5,14],L:[13,7,-3],A:[-6,0,6.4,.3],B:[8,0,-5,0],s:[1.05,0,0]});return fu(X,G.bahn([[0,I],[s-1.4,A],[s+1.6,Q,'x'],[s+5,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-3,-2,0],y:[.3,-.2,0],c:[.2,-.2,0],n:[0,-.1,0],R:[2,16,9],L:[9,9,-7],A:[-6,0,6,0],B:[5,0,-6,0],s:[1.04,0,0]}),Q=P(X,{H:[6,-3,0],y:[-.2,.4,0],c:[-.2,.3,0],n:[.2,-.3,0],R:[14,5,5],L:[12,9,-7],A:[-8,0,6,.6],B:[9,0,-5.6,0],s:[.98,0,0]});return G.bahn([[0,I],[s*.5,A],[s-1.4,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+4,I]],X.k)}},
  '2.0':{ // Karussell: er dreht sich einmal ganz, die Koepfe fliegen aussen
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,k=X.k,A=P(X,{H:[-1,-3.4,0],y:[-.6,.1,0],c:[-.3,.1,0],R:[4,1,8],L:[4,1,-8],A:[-5,0,6.6,0],B:[5,0,-6,0],s:[.88,0,0]}),Q=P(X,{H:[1,1,0],y:[0,.02,0],c:[0,.04,0],n:[0,.06,0],R:[2,6,17],L:[2,6,-17],A:[-2,0,5,.3],B:[2,0,-5,.3],s:[1.08,0,2]}),Z=G.bahn([[0,I],[s-1.8,A],[s,Q,'x'],[s+6,Q],[X.e,I]],k);X.S.bwR=TAU*G.stufe(k,s-2.4,Math.max(s+8,X.e-2));return fu(X,Z)},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-4,-3,0],y:[0,-.24,0],c:[0,-.3,0],n:[0,-.1,0],R:[-6,14,12],L:[-6,14,-12],A:[-6,0,7,0],B:[4,0,-6.6,0],s:[.96,0,0]}),Q=P(X,{H:[7,-3,0],y:[0,.5,0],c:[0,.36,0],n:[0,-.4,0],R:[14,4,7],L:[14,4,-7],A:[-9,0,7,.8],B:[9,0,-6,0],s:[1,0,0]});return G.bahn([[0,I],[s*.6,A],[s-1.4,A],[s+.4,Q,'x'],[X.e-1,Q],[X.e+5,I]],X.k)},
   ult(X){const s=X.s,I=X.I,z=sin(X.k*1.9)*.5,A=P(X,{H:[-2,-5,0],y:[0,.36,0],c:[0,.4,0],n:[0,.2,0],R:[6,-3,8],L:[6,-3,-8],s:[.82,0,0]}),Q=P(X,{H:[1,2,z*.3],y:[0,-.16,0],c:[0,-.24,0],n:[0,-.3,0],R:[7,9+z,14],L:[7,9-z,-14],A:[-4,0,7.4,0],B:[4,0,-7.4,0],s:[1.1,0,4]});return G.bahn([[0,I],[s-3,A],[s,Q,'x'],[X.e+4,Q],[X.e+12,I]],X.k)}},
  '2.1':{ // Henker: stampft auf, holt mit beiden Armen aus, der Kaefig kracht in den Boden
   steh(X){return G.leben(X,P(X,{H:[-1,-1.8,0],y:[-.2,.12,0],c:[-.08,.16,0],n:[0,.06,0],R:[6,-4,15],L:[9,-3.6,-13],A:[-6,0,7,0],B:[6.4,0,-6.6,0]}),{t:.045,b:1.4})},
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,A=P(X,{H:[-4,-1,1],y:[-.8,-.2,.1],c:[-.7,-.3,.12],n:[.7,0,0],R:[-6,14,11],L:[-2,12,3],A:[-8,0,7,.2],B:[7,2,-6,-.5],s:[1.02,0,0]}),M=P(X,{H:[0,3,0],y:[-.2,-.3,0],c:[-.1,-.34,0],n:[.2,-.1,0],R:[1,18,5],L:[2,17,-3],s:[1.12,0,3]}),Q=P(X,{H:[7,-6.4,0],y:[.36,.7,0],c:[.3,.5,0],n:[-.3,-.6,0],R:[14,-3,2],L:[12,-3,-4],A:[-10,0,7,.8],B:[10,0,-6,0],s:[.84,0,0]});return fu(X,G.bahn([[0,I],[s-2.4,A],[s-1,M],[s+.6,Q,'x'],[s+5,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,k=X.k,A=P(X,{H:[-3,-3,0],y:[-1.1,.1,.1],c:[-.8,0,.1],n:[.8,0,0],R:[-9,8,12],L:[7,3,-8],A:[-7,0,7,0],B:[6,0,-6.4,0],s:[.94,0,0]}),Q=P(X,{H:[8,-3,0],y:[.7,.4,0],c:[.7,.3,0],n:[-.6,-.3,0],R:[16,7,2],L:[-7,0,-12],A:[-11,0,6.4,.9],B:[11,0,-6,0],s:[1.06,0,0]}),Z=G.bahn([[0,I],[s*.4,A],[s-1.4,A],[s+.4,Q,'x'],[X.e-1,Q],[X.e+5,I]],k);X.S.bwR=-TAU*G.stufe(k,s*.3,s-.6);return Z},
   ult(X){const s=X.s,I=X.I,U=P(X,{H:[-1,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,-.3,0],R:[4,16,8],L:[3,17,-8],A:[-5,0,7.4,0],B:[5,0,-7.4,0],s:[1.1,0,0]}),Q=P(X,{H:[4,-6,0],y:[0,.5,0],c:[0,.44,0],n:[0,-.5,0],R:[12,5,5],L:[9,-9,-5],A:[-8,0,8,.6],B:[7,0,-8,0],s:[.84,0,0]});return G.bahn([[0,I],[s-3,U],[s-1,U],[s+1,Q,'x'],[X.e+4,Q],[X.e+12,I]],X.k)}},
  '3.0':Object.assign(koenig(),{ // Hydra: sein Schwung mit voller Drehung, die Haelse schnellen hinterher
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,A=P(X,{H:[-4,-3.4,-1],y:[1.1,-.06,-.1],c:[.8,-.12,-.1],n:[-.9,0,0],R:[7,5,-5],L:[-2,6,-13],A:[7,0,6,0],B:[-7,0,-6.4,.3],s:[.9,0,0]}),Q=P(X,{H:[6,-2.6,1],y:[-.7,.3,.1],c:[-.7,.16,.1],n:[.7,-.2,0],R:[8,4,15],L:[13,2,-5],A:[-8,0,6.6,.6],B:[10,0,-5.4,0],s:[1.08,0,0]});return fu(X,G.bahn([[0,I],[s-1.4,A],[s+1.6,Q,'x'],[s+6,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-6,-4,1],y:[-1,-.24,.1],c:[-.7,-.34,0],n:[.8,.1,0],R:[-11,4,11],L:[12,9,-5],A:[-9,0,6.6,0],B:[8,1.4,-6,-.3],s:[.88,0,0]}),Q=P(X,{H:[9,-2,0],y:[.6,.5,0],c:[.6,.34,0],n:[-.5,-.34,0],R:[16,10,2],L:[-8,-1,-12],A:[-12,1,5.6,1],B:[12,0,-6,0],s:[1.12,0,3]});return G.bahn([[0,I],[s*.55,A],[s-1.6,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+4,I]],X.k)}}),
  '3.1':Object.assign(koenig(),{ // Auge: die Faust fuehrt den grossen Kopf an der Kette, der ganze Koerper zieht mit dem Strahl
   light(X){if(ohne(X))return box(X);const s=X.s,I=X.I,r=sch(X)?1:-1,A=P(X,{H:[-4,-2.6,-r],y:[-r*.7,-.16,0],c:[-r*.5,-.2,0],n:[r*.5,0,0],R:[-2,12,9],L:[8,5,-10],A:[-7,0,6.4,0],B:[7,0,-6,-.2],s:[.94,0,0]}),M=P(X,{H:[4,-3,0],y:[-r*.4,.16,0],c:[-r*.3,.1,0],R:[13,9,5],L:[2,1,-14],A:[-8,0,7,.4],B:[9,0,-6,0],s:[1.05,0,0]}),Q=P(X,{H:[4,-3,0],y:[r*.45,.18,0],c:[r*.35,.1,0],R:[13,9,6],L:[2,1,-14],A:[-8,0,7,.4],B:[9,0,-6,0]});return fu(X,G.bahn([[0,I],[s-1.4,A],[s+.6,M,'x'],[s+20,Q],[X.e+16,I]],X.k))},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-5,-4.6,1],y:[-.9,-.3,.1],c:[-.6,-.4,0],n:[.6,-.2,0],R:[-6,17,8],L:[8,14,-6],A:[-9,0,7,0],B:[7,1,-6.4,-.3],s:[.86,0,0]}),Q=P(X,{H:[9,-4,0],y:[.5,.66,0],c:[.4,.44,0],n:[-.3,-.5,0],R:[16,2,3],L:[8,-4,-10],A:[-12,0,6.4,1],B:[12,0,-6,0],s:[.94,0,0]});return G.bahn([[0,I],[s*.6,A],[s-1.4,A],[s+.4,Q,'x'],[X.e-1,Q],[X.e+5,I]],X.k)}})};
 // Stufe 3 steht, laeuft und stuermt wie Rimor, nur breiter und schwerer
 function koenig(){return{steh(X){return G.leben(X,P(X,{H:[-1,-1.6,0],y:[-.2,.02,0],c:[-.08,.02,0],R:[7,-1,15],L:[7,-1.6,-14],A:[-6,0,7.4,0],B:[6.4,0,-7,0]}),{t:.045,b:1.4})},
  lauf(X){const z=sin(X.tk*.16);return G.plus(X.Z,{H:[1,-.8,0],y:[.06*z,.1,0],c:[-.1*z,.06,0],R:[-2,0,2],L:[-2,0,-2]})},dash(X){const r=X.p.dashD<0?-1:1;return G.plus(X.Z,{H:[2*r,-2.4,0],y:[0,.24*r,0],c:[0,.12*r,0],R:[-5*r,1,3],L:[-5*r,1,-3]})},
  ult(X){const s=X.s,I=X.I,z=sin(X.k*2)*.5,A=P(X,{H:[-3,-5.4,0],y:[0,.34,0],c:[0,.4,0],n:[0,.2,0],R:[7,-4,7],L:[7,-4,-7],A:[-6,0,7.4,0],B:[6,0,-7.4,0],s:[.84,0,0]}),Q=P(X,{H:[3,.6,z*.3],y:[0,-.1,0],c:[0,-.26,0],n:[0,-.3,0],R:[10,12+z,8],L:[3,7-z,-17],A:[-6,0,8,.2],B:[8,0,-7.6,0],s:[1.1,0,3]});return G.bahn([[0,I],[s-3,A],[s,Q,'x'],[X.e+8,Q],[X.e+18,I]],X.k)}}}

 // ---------------------------------------------------------- EFFEKTE
 let F=null,E=null,K=null;const los=f=>(...a)=>{if(!F){F=FX3B;E=FX3.W;K=EK.B3}return f(...a)};
 const FA={'1.0':['#3affa0','#e4fff0'],'1.1':['#c8f020','#fbffc0'],'2.0':['#7dffa8','#f4ffe0'],'2.1':['#ff2a3a','#ffc0a8'],'3.0':['#22ff7a','#e0ffe8'],'3.1':['#a840ff','#ffd84a']},fa=e=>FA[e.f]||FA['1.0'],TI={'1.0':'#8affc8','1.1':'#eaf87a','2.0':'#c0ffd0','2.1':'#ff7a4a','3.0':'#80ffb4','3.1':'#d284ff'},PI=Math.PI;
 const neuB=f=>{if(f.m===F.uhr())return false;f.m=F.uhr();return true},wink=p=>Math.atan2(p.vy*YS,p.vx),glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 const knall=(x,y,z,r,c,h,b)=>{E.stern(x,y,z,r,c,10);E.stern(x,y,z,r*.55,WEI,7);E.bogen(1,x,y-Math.min(y,5),z,{w:PI,r0:4,r1:r*1.3,l:15,c,c2:h});E.spane(x,y,z,12,[WEI,h,c],3.8);if(b){E.brocken(x,y,z,b,E.STEIN(),1.9);FX3.staub(x,y,z,b,E.ERDE(),1.4)}};
 // Lichtbalken von A nach Z, zwei Lagen
 const balken=(A,Z,b,c,h)=>{const d=sub(Z,A),l=W.len(d)||1,a=Math.atan2(d[2],d[0]),n=-Math.acos(klemm(d[1]/l,-1,1));K.strahl.zeig(A[0],A[1],A[2],{a,n,s:[b,l/10,b],c});K.strahl.zeig(A[0],A[1]+.3,A[2],{a,n,s:[b*.5,l/10,b*.5],c:h})};
 const dorn3=(x,y,z,a,n,s,c)=>K.flamme.zeig(x,y,z,{a,n,s,c});
 // Eigene Dinge. GREC gehoert der Figur, die gerade gebaut wird: deshalb merken und zuruecklegen
 const ding=(f,max,o)=>EVO3.modell(13,(s,w)=>{const g=W.GREC;try{f(s,w)}finally{W.GREC=g}},max,o);
 const M_KOPF=ding((s,w)=>kopfVon(0,s+'.'+w,1),10,{rand:.35,je:true}),M_LACH=ding(()=>haupt(0,KOPF.lach(),1),8,{rand:.35}),M_WEIN=ding(()=>haupt(0,KOPF.wein(),1),8,{rand:.35});
 const DRK=()=>({knochen:'#f4eed2',horn:'#3a5a44',li:ton('#2aff86',1.35)}),M_DRO=ding(()=>drachO(0,DRK(),1),12,{rand:.35}),M_DRU=ding(()=>drachU(0,DRK(),1),12,{rand:.35});
 const M_BEIL=ding(()=>{an(0,1);tafel([[0,-11],[15,-11],[15,11],[6.6,11]],-.9,.9,'#c4c8d4','#8a8e9a');an(0,2);tafel([[-1,-11.2],[1.8,-11.2],[8.4,11.2],[5.6,11.2]],-1.05,1.05,ton('#ff2a3a',1.3));an(0,.8);tafel([[13,-12],[13,12],[18,12],[18,-12]],-2.4,2.4,'#4a2a20')},24,{rand:.5});
 const M_RAHMEN=ding(()=>{an(0,.1);for(const s of S2)orte([0,0,s*14],rot(.785,0,0),()=>{dreh([[-2,2.8],[62,2.2]],{c:'#4a2a20',n:4});an(0,1);for(const y of[4,30,54])dreh([[y-1.4,3.3],[y+1.4,3.3]],{c:'#8c848c',n:4});an(0,.1)});orte([0,60,0],ZV,()=>orte([0,0,0],rot(.785,0,0),()=>dreh([[-18,3],[18,3]],{c:'#5e3626',n:4})));an(0,1);for(const s of S2)rohr([[0,60,s*14],[0,72,s*14]],[2.6,.05],'#c8c0c8',5);totenkopf(0,[2.6,61,0],0,1.7,'#e8dcc8',ton('#ff2a3a',1.4))},8,{rand:.4});
 const M_GLIED=ding(()=>{an(0,1);orte([0,0,0],XV,()=>{for(let i=0;i<4;i++)orte([0,1.25+i*2.5,0],i%2?[[0,0,1],[0,1.5,0],[-1,0,0]]:[[1,0,0],[0,1.5,0],[0,0,1]],()=>kreis(0,0,0,1.25,.36,WEI,0,TAU,7,4))})},70,{rand:.2});   // Kette nach +x, 10 lang
 // Auge, das im Boden liegt und nach oben schaut (Halbmesser 10): z-Mass = wie weit es offen ist
 const bodenauge=(li,lid,gl,n)=>{an(0);kug(0,-.6,0,11.4,2,11.4,lid,{n:18,m:4});an(0,.4);kug(0,.2,0,9.6,2.4,9.6,'#f6f0dc',{n:16,m:5});an(0,2);kug(0,1.2,0,5.8,2.1,5.8,li,{n:14,m:5});kug(0,2,0,3.6,1.8,3.6,gl,{n:12,m:4});an(0);kug(0,3.4,0,3.6,.7,1.1,'#08040c',{n:9,m:3});for(let i=0;i<n;i++){const a=i/n*TAU,c=cos(a),s=sin(a);zacke([c*10.4,0,s*10.4],[c*12.4,1.6,s*12.4],[c*14.6,1+(i%2)*3,s*14.6],1.3,lid,4)}};
 const M_AUGE=ding(()=>bodenauge(ton('#d8f020',1.35),'#3a1f62',ton('#ff9a2a',1.3),12),14,{rand:.6});
 // Auge des Abgrunds: nur Rand, kleine Zaehne, Irisringe und Pupille sind fest, dazwischen scheint der Boden durch (die dunkle Flaeche malt der Effekt)
 const flach=f=>orte([0,.6,0],[[0,1,0],[1,0,0],[0,0,1]],f),M_SCHLUND=ding(()=>{an(0);flach(()=>kreis(0,0,0,11.2,.55,'#2a1048',0,TAU,30,4));for(let i=0;i<26;i++){const a=i/26*TAU,c=cos(a),s=sin(a),l=i%2?.5:1.1;zacke([c*10.8,.2,s*10.8],[c*10.5,.8,s*10.5],[c*9.7,.9+l,s*9.7],.42,'#e8dcc0',4)}an(0,1.4);flach(()=>{kreis(0,0,0,11.7,.16,ton('#a840ff',1.4),0,TAU,30,4);kreis(0,0,0,5.3,.2,ton('#b050ff',1.4),0,TAU,22,4)});an(0,2);kug(0,.5,0,3.5,.5,1.5,ton('#ffb030',1.3),{n:12,m:3});an(0);kug(0,.95,0,3.1,.5,.95,'#08040c',{n:10,m:3})},3,{rand:.35});
 // Ein Drachenschaedel mit Kiefer: auf = wie weit offen
 const maul=(x,y,z,a,n,s,auf)=>{M_DRO.zeig(x,y,z,{a,n:n+auf*.35,s,c:WEI});M_DRU.zeig(x,y-.2*s,z,{a,n:n-auf*.65,s,c:WEI})};
 const kettenzug=(A,Z,b,c)=>{const d=sub(Z,A),l=W.len(d)||1,n=Math.max(1,Math.round(l/(10*b))),a=Math.atan2(d[2],d[0]),q=Math.asin(klemm(d[1]/l,-1,1));for(let i=0;i<n;i++){const u=i/n;M_GLIED.zeig(A[0]+d[0]*u,A[1]+d[1]*u,A[2]+d[2]*u,{a,n:q,s:[l/n/10,b,b],c})}};
 // Blick im Kegel: drei Wellen, dazu fliegen Koepfe hinaus
 const kegel=(p,f,g,z,a,w,R,[c,h],L,e,n=5)=>{const k=p.age;
  if(e.s===3){const x=p.x+cos(a)*58,q=z+sin(a)*58;if(k<16)F.mal(6,x,g+1.3,q,26,.75,.8*(1-k/16),c,h);if(!f.e){f.e=1;E.stern(x,g+5,q,20,c,9);E.spane(x,g+5,q,5,[WEI,h,c],2.2,{h:1.2})}return}   // Stufe 3: nur ein Zeichen am Boden und ein kurzer Blitz, der neue Teil soll wirken
  if(!f.e){f.e=1;for(const[r,l,q,y]of[[R*.55,10,WEI,1.6],[R*.98,17,c,1.3],[R*1.05,24,h,1]])E.bogen(1,p.x,g+y,z,{a,w,r0:8,r1:r,l,c:q,c2:c});E.decke(0,p.x+cos(a)*R*.5,g+1,z+sin(a)*R*.5,{r:R*.45,l:30,g:3,aus:14,c,c2:'#10141a'});E.stern(p.x+cos(a)*14,g+26,z+sin(a)*14,40,c,10);E.spane(p.x,g+22,z,20,[WEI,h,c],4.2,{a,w})}
  if(k<26&&L.length){const u=k/26;for(let i=0;i<n;i++){const b=a+(n>1?i/(n-1)-.5:0)*2*w*.86,q=16+R*.86*u,M=L[i%L.length];M.zeig(p.x+cos(b)*q,g+17+7*sin(k*.35+i*2),z+sin(b)*q,{a:b,n:.12,r:.3*sin(k*.3+i),s:Math.max(.01,(1+u*.9)*(1-u*u*u)),c:WEI});for(let j=1;j<4;j++)dorn3(p.x+cos(b)*(q-j*8),g+16,z+sin(b)*(q-j*8),b,1.4,[2.4-j*.5,2.6,2.4-j*.5],j%2?c:h)}}};

 const AO={},MO={};   // Ort des Stirnauges (3B) und der fuenf Maeuler (3A) je Spieler, von fx gemerkt
 const proj={
  // Der geworfene Kopf
  a_kopf:los((p,f,g,z,e)=>{const k=p.age,L=AH.FLUG,[c,h]=fa(e),t=F.uhr(),dr=e.f==='3.0',ri=e.f==='3.1',s=ri?2.1:dr?1.6:1.45,hop=p.col===1&&k<L;
   if(k<L){const u=hop?klemm((k-L+24)/24,0,1):k/L,y=g+(dr?20+10*sin(u*PI)*(hop?.5:1):hop?8+44*4*u*(1-u):AA.bogen(k)+(ri?6:0)),a=wink(p),x=p.x,vx=cos(a),vz=sin(a);
    if(dr){M_KOPF.zeig(x+vx*3,y,z+vz*3,{a,n:.06,s,c:WEI},e);maul(x-vx*13,y+2,z-vz*13,a,0,2,.75+.25*sin(k*.9));for(let i=0;i<5;i++){const q=20+i*8;dorn3(x-vx*q,y+4+sin(k*.4-i)*2,z-vz*q,a+PI,-1.2,[4-i*.6,3.2,4-i*.6],i%2?TI['3.0']:c)}F.mal(6,x,g+1.3,z,26,.6,.5,c,h)}
    else{M_KOPF.zeig(x,y,z,{a,n:ri?-.15-u*.5:-k*.42,s,c:WEI},e);const n=e.f==='1.0'?7:4,b=ri?1.7:1.3;for(let i=1;i<=n;i++){const q=(i*4.6+1)*b;dorn3(x-vx*q,y+(hop?1:3-u*6)*i*.45+sin(k*.8+i)*.8,z-vz*q,a,1.35-(u-.5)*(hop?.6:1.1),[b*(3.2-i*.34),b*2.1,b*(3.2-i*.34)],i%2?c:TI[e.f]||h)}
     if(e.f==='2.1')for(let i=0;i<5;i++)M_GLIED.zeig(x-vx*(10+i*9),y+i*1.5+sin(k*.5+i)*2,z-vz*(10+i*9),{a,n:.2*sin(k*.5+i),s:1.1,c:'#7a7078'});if(ri){F.mal(7,x+p.vx*(L-k),g+1.4,z+p.vy*YS*(L-k),p.r*1.5,u,.9,c,h);}}
    if(neuB(f)){E.spane(x,y,z,2,[c,h],1,{h:.5});if(ri||dr)E.ball(x-vx*12,y,z-vz*12,5,c,{l:14})}f.e=0;return}
   if(!f.e){f.e=1;knall(p.x,g+8,z,ri?64:dr?40:32,c,h,ri?12:7);E.decke(ri?3:0,p.x,g+1,z,{r:p.r*(ri?1.4:.9),l:ri?90:40,g:4,c,c2:'#0c0a12'});if(ri)for(const[r,l,q]of[[60,14,WEI],[98,24,c]])E.bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r,l,c:q,c2:c})}
   const ru=k-L,au=glatt(ru/10),a=(f.a??(f.a=E.rn(0,TAU)))+sin(t*.035)*1.1;
   M_KOPF.zeig(p.x,g+(ri?11:6)+au*(ri?6:4)+sin(t*.09)*1.4,z,{a,n:sin(t*.05)*.12,r:sin(t*.07)*.1,s:s*(ri?.92:1),c:WEI},e);
   if(e.w[0]===1)for(let i=0;i<3;i++){const b=t*.05+i*2.094;F.zeig('blase',p.x+cos(b)*15,g+15+3*sin(t*.1+i),z+sin(b)*15,[0,1,0],[1,0,0],2.6,2.6,2.6,i?c:h)}
   F.mal(6,p.x,g+1.3,z,ri?34:20,.7,.4+.15*sin(t*.12),c,h);if(neuB(f)&&k%5===0)E.spane(p.x,g+8,z,1,[c,h],.8,{h:2})}),
  // Rimors eigener Blick (Ultimate) und die zusaetzlichen Blicke
  a_blick:los((p,f,g,z,e)=>kegel(p,f,g,z,p.col||0,W5(13).u.w,p.r,fa(e),e.f==='2.0'?[M_LACH,M_KOPF,M_WEIN].map(M=>M===M_KOPF?{zeig:(...a)=>M.zeig(...a,e)}:M):[{zeig:(...a)=>M_KOPF.zeig(...a,e)}],e,5)),
  a_stein:los((p,f,g,z,e)=>{const k=p.age,[c,h]=fa(e),u=klemm(Math.min(k/6,(W5(13).u.st-k)/10),0,1),t=F.uhr();if(u<=0)return;for(let i=0;i<4;i++){const b=i*1.571+p.x;F.zeig('kristall',p.x+cos(b)*9,g+3,z+sin(b)*9,[cos(b)*.5,1,sin(b)*.5],[1,0,0],7*u,13*u,7*u,i%2?'#6a7a78':'#93a5a0')}for(let i=0;i<3;i++){const b=t*.09+i*2.094;F.zeig('blase',p.x+cos(b)*12,g+30+sin(t*.12+i)*3,z+sin(b)*12,[0,1,0],[1,0,0],2.2*u,2.2*u,2.2*u,i?c:h)}}),
  // 1A Feuerklinge
  a_erklinge:los((p,f,g,z)=>{const[c,h]=FA['1.0'],a=wink(p),k=p.age,s=1.9*Math.min(1,.5+k*.12),y=g+13,x=p.x,vx=cos(a),vz=sin(a);F.hier(p,f,x,y,z);K.klinge.zeig(x,y,z,{a,r:.1*sin(k*.5),s:[s,s*1.8,s],c:h});K.klinge.zeig(x-vx*6,y-1,z-vz*6,{a,s:[s*.96,s*1.2,s*.94],c});for(let i=-3;i<=3;i++){const q=i*5*s*.9,r=Math.abs(i)*2.6+6;dorn3(x-vx*r-vz*q,y-3,z-vz*r+vx*q,a,.9+.2*sin(k+i),[3,3.4-Math.abs(i)*.4+.6*sin(k*.9+i),3],i%2?TI['1.0']:c)}if(neuB(f))E.spane(x,y,z,2,[WEI,c],1.8,{a:a+PI,w:.6})}),
  // 1B Blickstrahl: vier Bilder laden, dann brennt er
  a_erstrahl:los((p,f,g,z,e)=>{const k=p.age,[c,h]=e.f==='3.1'?FA['3.1']:FA['1.1'],a=wink(p),y=g+20,A=[p.x+cos(a)*9,y,z+sin(a)*9];if(k<4){F.zeig('blase',A[0],y,A[2],[0,1,0],[1,0,0],2+k,2+k,2+k,h);return}const u=(k-4)/10;if(u>=1)return;const L=p.r*Math.min(1,(k-3)/2),Z=[p.x+cos(a)*L,g+7,z+sin(a)*L],b=3.4*(1-u)*(1+.2*sin(k*3));balken(A,Z,b,c,h);F.mal(6,Z[0],g+1.3,Z[2],16,.7,1-u,c,h);if(!f.e){f.e=1;E.stern(...A,18,c,8);E.stern(...Z,22,c,9);E.spane(...Z,8,[WEI,h,c],3)}}),
  // 2A Geisterkopf kreist an seiner Kette einmal vor dem Helden vorbei
  a_erkreis:los((p,f,g,z)=>{const[c,h]=FA['2.0'],G1=p.col%10,k=p.age,u=Math.min(1,k/14),d=G1===1?-1:1,a=Math.floor(p.col/10)/100-4+d*(1.45-2.9*u),R=p.r*.86,x=p.x+cos(a)*R,y=g+18+6*sin(u*PI),zz=z+sin(a)*R;(G1===1?M_LACH:M_WEIN).zeig(x,y,zz,{a:a-d*.9,r:d*.35,s:1.7,c:WEI});kettenzug([p.x+cos(a)*8,g+24,z+sin(a)*8],[x-cos(a)*7,y+3,zz-sin(a)*7],.9,'#e8bc48');
   if(!f.e){f.e=1;E.bogen(0,p.x,g+4,z,{a:Math.floor(p.col/10)/100-4,w:1.45,r0:R*.6,r1:R*1.14,h:10,ki:d*-3,d:-d,l:15,c:G1===1?'#d8ff5a':'#6ad8ff',c2:h})}for(let i=1;i<5;i++){const b=a+d*i*.17;F.zeig('blase',p.x+cos(b)*R,y,z+sin(b)*R,[0,1,0],[1,0,0],6.5-i*1.2,6.5-i*1.2,6.5-i*1.2,G1===1?'#d8ff5a':'#6ad8ff')}}),
  // 2A zweiter und dritter Kopf im Bogen, liegen und loesen sich auf
  a_erkopf:los((p,f,g,z)=>{const k=p.age,L=AH.FLUG,M=p.col===1?M_LACH:M_WEIN,c=p.col===1?'#d8ff5a':'#6ad8ff',t=F.uhr();if(k<L){const y=g+AA.bogen(k),a=wink(p);M.zeig(p.x,y,z,{a,n:-k*.42,s:1.4,c:WEI});for(let i=1;i<5;i++)dorn3(p.x-cos(a)*i*6,y+(1-k/L*2)*-i*1.5,z-sin(a)*i*6,i,1,[3.4-i*.5,3,3.4-i*.5],i%2?c:'#f4ffe0');return}
   if(!f.e){f.e=1;knall(p.x,g+7,z,30,c,WEI,6)}const u=klemm((L+92-k)/14,0,1),a=(p.x*7%6)+sin(t*.05)*1.4;if(u>0)M.zeig(p.x,g+9+2*sin(t*.1)+(1-u)*22,z,{a,r:.12*sin(t*.08),s:1.4*u,c:WEI});F.mal(6,p.x,g+1.3,z,20,.7,.5*u,c,WEI)}),
  // 2B Fallbeil in der Reihe
  a_erbeil:los((p,f,g,z)=>{const k=p.age,[c,h]=FA['2.1'],s=p.r*.05+.25,a=.5*sin(p.x),u=k/7;if(k<7){M_BEIL.zeig(p.x,g+(1-u*u)*95,z,{a,s,c:WEI});F.mal(7,p.x,g+1.4,z,p.r,u,.7,c,h);balken([p.x,g+(1-u*u)*95+16,z],[p.x,g+(1-u*u)*95+52,z],1,c,h);return}if(!f.e){f.e=1;knall(p.x,g+5,z,p.r*1.1,c,h,5);E.decke(3,p.x,g+1,z,{r:p.r,l:36,c,c2:'#1c0a0c'})}const v=klemm((29-k)/8,0,1);M_BEIL.zeig(p.x,g-3-(1-v)*18*s,z,{a,r:.05*sin(k*2)*Math.max(0,1-(k-7)/8),s,c:WEI})}),
  // 2B Ketten aus dem Kaefig
  a_erfessel:los((p,f,g,z)=>{const k=p.age,[c,h]=FA['2.1'],o=glatt(k/6)*klemm((93-k)/10,0,1),n=9;if(o<=0)return;F.mal(6,p.x,g+1.4,z,p.r*o,.8,.8,c,h);F.mal(2,p.x,g+1.1,z,p.r*.8,1,.6*o,c,'#2a0a0c');for(let i=0;i<n;i++){const a=i*TAU/n+.2,R=p.r*o*(i%2?.98:.8),m=[p.x+cos(a+.05*sin(k*.6+i))*R*.55,g+13+3*sin(k*.5+i*2),z+sin(a+.05*sin(k*.6+i))*R*.55],Z=[p.x+cos(a)*R,g+1,z+sin(a)*R];kettenzug([p.x+cos(a)*6,g+9,z+sin(a)*6],m,1.25,i%2?'#8a828a':'#c04048');kettenzug(m,Z,1.25,i%2?'#8a828a':'#c04048');F.zeig('dorn',Z[0],g+3,Z[2],[cos(a)*.4,1,sin(a)*.4],[1,0,0],6*o,11*o,6*o,'#d8d0d8')}if(!f.e){f.e=1;knall(p.x,g+8,z,50,c,h,8)}}),
  // Weitere Blicke im Kegel
  a_erblick:los((p,f,g,z,e)=>{const i=p.col|0;kegel(p,f,g,z,wink(p),i?.46:.62,p.r,i===2?['#d8ff5a',WEI]:i===3?['#6ad8ff',WEI]:FA[i?'2.0':'1.0'],[i===2?M_LACH:i===3?M_WEIN:{zeig:(...a)=>M_KOPF.zeig(...a,e)}],e,i?1:5);if(i&&e.s<3&&p.age<30){const a=wink(p),u=p.age/30,M=i===2?M_LACH:i===3?M_WEIN:null,q=30+50*u,o={a,n:.1,s:2.8*sin(Math.min(1,u*1.3)*PI)+.01,c:WEI};M?M.zeig(p.x+cos(a)*q,g+34,z+sin(a)*q,o):M_KOPF.zeig(p.x+cos(a)*q,g+34,z+sin(a)*q,o,e)}}),
  // 1B Auge im Boden: geht auf, brennt nach oben
  a_erauge:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['1.1'],o=glatt(k/12)*klemm((44-k)/9,0,1),R=p.r*(e.s===3?.6:1),s=R*.1;if(o<=.02)return;M_AUGE.zeig(p.x,g+1.4,z,{a:.3*sin(p.x),s:[s*(.7+.3*o),.8,s*o],c:WEI});F.mal(0,p.x,g+1.1,z,R*1.25,k*.03,.7*o,c,'#8a3ad8');if(k>=18&&k<36){const u=(k-18)/18,b=(1-u)*(1-u);if(!f.e){f.e=1;E.stern(p.x,g+8,z,R*1.3,c,10);E.bogen(1,p.x,g+1.6,z,{w:PI,r0:4,r1:R*1.4,l:14,c,c2:h});E.spane(p.x,g+6,z,10,[WEI,h,c],3.4,{h:1.8})}balken([p.x,g+3,z],[p.x,g+150,z],R*.36*b+.1,c,h)}else if(k<18)F.zeig('blase',p.x,g+6+k*.4,z,[0,1,0],[1,0,0],k*.3,k*.3,k*.3,h)}),
  // 2B grosses Fallbeil vom Himmel: das Geruest waechst aus dem Boden, bei Bild 22 faellt die Klinge
  a_erfall:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['2.1'],R=p.r*(e.s===3?.6:1),s=R/46,a=1.2+.4*sin(p.x*.1),v=klemm((55-k)/9,0,1),hoch=glatt(k/10)*v;if(hoch<=0)return;M_RAHMEN.zeig(p.x,g-(1-hoch)*66*s,z,{a,s,c:WEI});const y=k<16?40*s:k<22?40*s*(1-((k-16)/6)**2)-1:-3*s;M_BEIL.zeig(p.x,g+y-(1-hoch)*66*s,z,{a,s:s*1.12,c:WEI});if(k<22){F.mal(7,p.x,g+1.4,z,p.r,k/22,.9,c,h);return}
   if(!f.e){f.e=1;knall(p.x,g+6,z,R*1.3,c,h,11);E.decke(3,p.x,g+1,z,{r:R*1.2,l:60,c,c2:'#1c0a0c'});E.bogen(2,p.x,g,z,{l:18,w:PI,r0:R*.8,r1:R*.6,h:0,st:70,c})}F.mal(2,p.x,g+1.3,z,R*1.2,1,klemm(1-(k-22)/26,0,1),c,WEI)}),
  // 3A Schaedelbiss
  a_erhaupt:los((p,f,g,z)=>{const k=p.age,[c,h]=FA['3.0'],a=wink(p),y=g+17+3*sin(k*.5),s=1.15*Math.min(1,.5+k*.15),vx=cos(a),vz=sin(a);F.hier(p,f,p.x,y,z);maul(p.x,y,z,a,0,s,.5+.5*sin(k*.8));for(let i=1;i<6;i++){const q=i*7,w=sin(k*.5-i)*i*.8;K.kugel.zeig(p.x-vx*q-vz*w,y+1,z-vz*q+vx*w,{s:.95-i*.13,c:i%2?c:h})}if(neuB(f)&&k%2===0)E.spane(p.x,y,z,1,[c,h],1.4,{a:a+PI,w:.5})}),
  // 3A Fuenffacher Atem: ein Schaedel nach dem anderen speit kurz (je 27 Bilder, hoechstens drei zugleich), der erste klein, die letzten gross. Am Maul schmal, vorn breit und locker, schnell am Boden. Bei Bild 68 zerspringt alles
  a_erodem:los((p,f,g,z)=>{const k=p.age,[c,h]=FA['3.0'],a=wink(p),R=p.r;if(k<66){const m=MO[p.o],L=m&&Math.abs(F.uhr()-m[0])<4?m[1]:0,nb=neuB(f);
    for(let o=0;o<5;o++){const j=k-3-o*10;if(j<0||j>=27)continue;const i=[0,1,2,3,4][o],b=a+[0,.42,-.42,.85,-.85][i],G=.75+.25*Math.min(1,o/2),A=L&&L[i]||[p.x+cos(b)*22,g+44,z+sin(b)*22],W0=R*.8*G,vx=cos(b),vz=sin(b);
     {const u=klemm(j/9,0,1)*klemm((27-j)/7,0,1);F.mal(5,p.x+vx*W0*.72,g+1,z+vz*W0*.72,26*G*(.4+.6*u),k*.06,.75*u,'#0c5a34',c)}   // Glut am Boden
     for(let n=0;n<28;n++){const v=(j-n*.52)/12;if(v<=0||v>=1)continue;const Y=u=>{const d=Math.min(1,u*1.7);return A[1]+(g+8-A[1])*d*(2-d)},q=2+W0*v**.85,y=Y(v)+2*sin(k*.9+n*2)*v,t0=sin(n*2.4+o)*v*v*26*G+sin(k*.7+n)*v*3,x=A[0]+vx*q-vz*t0,zz=A[2]+vz*q+vx*t0,e1=v>.7?(1-v)/.3:1,s=G*(2.6+4.4*v)*e1;
      if(n%4===3){const r=G*(3.4+8*v)*e1;F.zeig('blase',x,y,zz,[0,1,0],[1,0,0],r,r,r,v<.4?h:TI['3.0'])}else K.flamme.zeig(x,y,zz,{a:b+t0*.02,n:-Math.PI/2+Math.atan2(Y(v+.05)-Y(v),W0*.055)*.9-.2*sin(k*1.1+n)*v,s:[s,G*(3.6+1.3*v)*(.4+.6*e1),s],c:v<.3&&n%2?h:n%2?c:TI['3.0']})}
     if(nb){const q=W0*E.rn(.4,1),w=E.rn(-18,18);E.spane(A[0]+vx*q-vz*w,g+8,A[2]+vz*q+vx*w,1,[WEI,h,c],2.4,{a:b,w:.5,h:1.2})}}return}
   if(k<68)return;if(!f.e){f.e=1;for(const[r,l,q]of[[R*.7,12,WEI],[R*1.05,20,c],[R*1.2,30,h]])E.bogen(1,p.x,g+1.6,z,{a,w:1.15,r0:14,r1:r,l,c:q,c2:c});for(let i=0;i<9;i++){const b=a+(i-4)*.25,q=R*(i%2?.85:.5),x=p.x+cos(b)*q,zz=z+sin(b)*q;E.stern(x,g+12,zz,26,i%2?c:h,11);E.spane(x,g+10,zz,6,[WEI,h,c],5);E.brocken(x,g+4,zz,3,'#9ab8a8',2.4);F.streu('kristall',x,g+10,zz,3,3.6,{c:[c,h,'#b8d0c4'],s:7,l:34,vy:3.4,richt:1})}}
   const u=(k-68)/28;if(u<1)for(let i=0;i<12;i++){const b=a+(i-5.5)*.18,q=R*(.35+.6*((i*.618)%1)),v=Math.sin(Math.min(1,u*1.6)*PI);if(v>0)F.zeig('kristall',p.x+cos(b)*q,g+6*v,z+sin(b)*q,[cos(b)*.5,1,sin(b)*.5],[1,0,0],10*v,24*v,10*v,i%3?c:h)}}),
  // 3B Strahl aus dem Stirnauge, schwenkt quer durch das Feld
  a_erlicht:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['3.1'],a=wink(p),o=klemm(Math.min(k/3,(27-k)/5),0,1);if(o<=0)return;const m=AO[p.o],A=m&&Math.abs(F.uhr()-m[0])<4?m[1]:[p.x+cos(a)*20,g+(e.skin?26:44),z+sin(a)*20],Z=[p.x+cos(a)*p.r,g+2,z+sin(a)*p.r],b=3.6*o*(1+.14*sin(k*2.6));balken(A,Z,b,c,h);F.zeig('kugel',...A,[0,1,0],[1,0,0],5*o,5*o,5*o,h);for(let i=0;i<3;i++){const u=.3+i*.26,q=[0,1,2].map(j=>A[j]+(Z[j]-A[j])*u);F.zeig('ring',...q,nrm(sub(Z,A)),[0,1,0],8*o,6,8*o,i%2?h:c)}
   F.mal(6,Z[0],g+1.4,Z[2],30,.8,o,c,h);if(neuB(f)){E.spane(...Z,5,[WEI,h,c],4,{h:1.4});E.stern(Z[0],g+6,Z[2],24,c,6);E.decke(0,p.x+cos(a)*p.r*.8,g+1,z+sin(a)*p.r*.8,{r:17,l:22,c,c2:'#140a20'});if(k%3===0)E.brocken(...Z,2,E.STEIN(),1.8)}}),
  // 3B Der Abgrund: das Auge reisst auf, Strudel, klappt bei Bild 96 zu
  a_erschlund:los((p,f,g,z)=>{const k=p.age,[c,h]=FA['3.1'],R=p.r,s=R*.068*(.4+.6*glatt((k-12)/26)),o=k<16?glatt(k/16):k<90?1+.05*sin(k*.3):k<96?1-((k-90)/6)**2:0;
   if(k<96){const al=Math.min(1,k/14)*Math.min(1,o);F.mal(5,p.x,g+.8,z,s*11.2,-k*.02,al,'#12061f','#2a1048');F.mal(5,p.x,g+1,z,s*5.4,k*.03,al,'#7a1ee0',c);F.mal(3,p.x,g+1.2,z,s*5.2,k*.012,.6*al,c,'#ff9a3a');F.mal(6,p.x,g+1.3,z,R,.7,.35*al,c,h);M_SCHLUND.zeig(p.x,g+.9,z,{a:.12*sin(k*.05),s:[s,.7,Math.max(.02,s*o)],c:WEI});
    for(let i=0;i<8;i++){const u=1-((k*.018+i*.125)%1),w=i*2.4-k*.06-u*2,q=R*(.2+.85*u),v=2+2.6*u;i%3?F.zeig('fels',p.x+cos(w)*q,g+6+sin(u*PI)*16,z+sin(w)*q,[sin(k*.1+i),1,cos(k*.1)],[1,0,0],v,v,v,'#4a3a5c'):F.zeig('blase',p.x+cos(w)*q,g+8+sin(u*PI)*20,z+sin(w)*q,[0,1,0],[1,0,0],v*.7,v*.7,v*.7,i%2?c:h)}
    if(k>30&&k<90){balken([p.x,g+4,z],[p.x,g+130,z],.75+.3*sin(k*.6),c,h);if(k%6<3)for(let i=0;i<3;i++){const w=i*2.09+(k>>2);F.blitz([p.x+cos(w)*R*.9,g+3,z+sin(w)*R*.9],[p.x+cos(w)*R*.25,g+10,z+sin(w)*R*.25],1.8,9,i%2?h:c,6,i*5)}}if(neuB(f)){const w=E.rn(0,TAU);E.spane(p.x+cos(w)*R,g+5,z+sin(w)*R,2,[c,h],4,{a:w+PI,w:.2})}return}
   if(!f.e){f.e=1;E.bogen(2,p.x,g,z,{l:30,w:PI,r0:R*.5,r1:R*.4,h:0,st:70,c});for(const[r,l,q]of[[R*.8,13,WEI],[R*1.15,22,c],[R*1.4,34,h]])E.bogen(1,p.x,g+1.8,z,{w:PI,r0:8,r1:r,l,c:q,c2:c});E.stern(p.x,g+14,z,R*.6,c,10);E.stern(p.x,g+14,z,R*.3,WEI,7);E.spane(p.x,g+10,z,34,[WEI,h,c],7);E.brocken(p.x,g+4,z,16,E.STEIN(),2.8);FX3.staub(p.x,g,z,14,E.ERDE(),2);E.decke(3,p.x,g+1,z,{r:R*.8,l:80,c,c2:'#140a20'})}
   const u=(k-96)/28;if(u<1){const w=R*(1-u);M_SCHLUND.zeig(p.x,g+.9,z,{s:[s*(1-u*.4),.5,.05*s],c:WEI});balken([p.x-w,g+3,z],[p.x+w,g+3,z],5*(1-u),c,h)}})};
 const ende={a_erklinge:los(q=>knall(q.x,q.y,q.z,22,...FA['1.0'])),a_erhaupt:los(q=>knall(q.x,q.y,q.z,24,...FA['3.0']))};
 const W5=c=>AH.W[c];

 // An der Figur
 const fx=los((p,s,S,art,o,e,alt)=>{if(e.skin||!s.rKopf&&!s.rMaul)return alt();const g=o.y,t=F.uhr(),[c,h]=fa(e),rn=E.rn,vx=cos(o.a),vz=sin(o.a),m=p.mv,k=p.at,da=!hat('a_kopf',p.slot),neu=S.evU2!==t;S.evU2=t;
  if(art==='light'&&m&&p.act==='light'){const w5=W5(13).a,R=w5.r*(e.s===3?1.25:e.s===2?1.12:1);
   if(k>=m.s&&S._rs!==S.t0){S._rs=S.t0;const w=da?w5.w:.7,r=da?R:46;E.bogen(0,o.x,g+3,o.z,{a:o.a,w,r0:r*.42,r1:r,h:12,ki:3,st:3,d:1,l:12,c,c2:h});E.bogen(1,o.x,g+1.5,o.z,{a:o.a,w,r0:r*.3,r1:r*.98,l:14,c,c2:h});if(e.f==='1.0'||e.f==='2.1'){const x=o.x+vx*r*.62,z=o.z+vz*r*.62;if(da)knall(x,g+4,z,26,c,h,6)}}
   // Feuerspur am Kopf
   if(da)for(const q of[s.rKopf,e.f==='2.0'&&s.rKopf2,e.f==='2.0'&&s.rKopf3])if(q&&k>m.s-4&&k<m.s+8){F.zeig('blase',...q,[0,1,0],[1,0,0],6,6,6,c);if(neu){E.spane(...q,3,[WEI,h,c],1.6,{h:.5});E.ball(...q,4.4,c,{l:12,vy:.1})}}}
  if(e.f==='1.0'){if(neu&&t%4===0&&s.rKopf&&da)E.spane(...s.rKopf,1,[c,h],.7,{h:1});if(neu&&t%7===0&&s.rArm)E.spane(...s.rArm,1,[c,h],.5,{h:.4})}
  if(e.f==='1.1'&&neu&&t%7===0&&s.rKopf&&da)E.spane(...s.rKopf,1,[c,h],.6,{h:.8});
  if(e.f==='2.0'&&neu&&t%8===0)for(const q of[s.rKopf,s.rKopf3])if(q&&da)E.spane(...q,1,[c,h],.4,{h:.5});
  if(e.f==='2.1'){if(neu&&t%9===0&&s.rKopf&&da)E.spane(...s.rKopf,1,['#ff7a3a',c],.8,{h:2})}
  if(e.f==='3.0'){F.mal(6,o.x,g+1.3,o.z,18+sin(t*.07),.7,.35,c,h);const L=s.rMaul||[];if(L.length)MO[p.slot]=[t,L.map(q=>q.slice())];if(neu)L.forEach((q,i)=>{if((t+i*5)%13===0)E.spane(...q,1,[c,h],.7,{h:.7})});if((art==='ult'||hat('a_erodem',p.slot))&&L.length){F.mal(3,o.x,g+1.4,o.z,46,t*.12,.6,c,h);L.forEach((q,i)=>{const r=2+.8*sin(t*.9+i);F.zeig('blase',...q,[0,1,0],[1,0,0],r,r,r,i%2?h:c)})}}
  if(e.f==='3.1'){F.mal(6,o.x,g+1.3,o.z,18+sin(t*.07),.7,.35,c,h);const A=s.rAuge;if(A&&da)AO[p.slot]=[t,A.slice()];if(A&&da){const w=art==='light'&&m&&k<m.s?2+k*.5:0;if(w)F.zeig('kugel',...A,[0,1,0],[1,0,0],w,w,w,h);if(neu&&t%4===0)E.spane(...s.rKopf,1,[c,h],.8,{h:.8})}if(art==='ult'&&m&&A)for(let i=0;i<5;i++){const w=i*1.257+t*.2;F.blitz([o.x+cos(w)*50,g+3,o.z+sin(w)*50],A,1.6,9,i%2?h:c,6,i*4)}}
  if(art==='ult'&&m&&e.s<3&&k<m.s&&neu){const w=rn(0,TAU),r=rn(30,46);E.spane(o.x+cos(w)*r,g+rn(6,40),o.z+sin(w)*r,2,[c,h],3.2,{a:w+PI,w:.2})}});
 return{bau(C,q,s,w){return[[f1a,f1b],[f2a,f2b],[f3a,f3b]][s-1][w](q)},mass,zusatz,bew,proj,ende,fx,k:[1,1.02,1.04],proj2d:{a_erklinge:'#3affa0',a_erstrahl:'#c8f020',a_erhaupt:'#22ff7a',a_erbeil:'#ff2a3a',a_erfall:'#ff2a3a',a_erfessel:'#ff2a3a',a_erlicht:'#a840ff',a_erschlund:'#a840ff',a_erodem:'#22ff7a'}}
})());
