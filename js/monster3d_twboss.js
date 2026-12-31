// Fallen Thrones - SURVIVAL TOTENWALD: Figuren der drei Bosse SPINNENKOENIGIN, BAUMRIESE, LICHKOENIG und des Spinneneis. Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten, Skelett-Helfer, Bruch, Wut und Vorbauen kommen aus monster3d_boss2.js (BOSS3.H, BOSS3.melde). Figur blickt nach +x, y ist oben, z rechts.
// Knochen an Gliedern: Y nach vorn (vom Koerper weg), X Oberseite. Haltung nur aus act, ma, at, hp (Schnappschuss, Gaeste sehen dasselbe).
const TWBOSS3=(()=>{
 if(typeof BOSS3==='undefined'||!BOSS3||!BOSS3.H||typeof TWBOSS==='undefined'||!TWBOSS)return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,klemm,auf,ab,weich,mix}=W,{an,hell,z01,mi,st,rahmen,wurzel,kette,bein2,folgt,haut,bogenL,at0,ap3,neu,fern}=BOSS3.H,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,SEI=[1,-1];
 // Grosse Figuren: Rundungen etwas groeber als ueblich, damit jede unter 5200 Dreiecken bleibt. FEIN setzt jede Figur selbst
 let FEIN=1;const mitte=(f,G)=>function*(C){const g=G(C);for(;;){FEIN=f;const r=g.next();FEIN=1;if(r.done)return r.value;yield r.value}},gr=(n,u)=>FEIN===1?n:max(W.fein<1?u-1:u,3,Math.round(n*FEIN*(W.fein<1?.74:1))),dreh=(P,o={})=>W.dreh(P,{...o,n:gr(o.n||12,5)}),kug=(x,y,z,a,b,c,f,o={})=>W.kug(x,y,z,a,b,c,f,o.roh?o:{...o,n:gr(o.n||10,5),m:gr(o.m||6,3)}),rohr=(L,R,c,n=7)=>W.rohr(L,R,c,FEIN<1&&W.fein<1&&n<6?3:gr(n,3)),zahn=(A,E,r,c,n=4)=>rohr([A,E],[r,.05],c,n),horn=(L,R,c,n=6)=>rohr(L,R,c,n),riss=(L,c,r=.5)=>W.rohr(L,L.map((_,i)=>i&&i<L.length-1?r:r*.4),hell(c),3);
 const um=R=>[0,1,2].map(i=>[R[0][i],R[1][i],R[2][i]]);   // Drehung zurueck
 // Kleiner Totenschaedel, blickt nach +x. s Groesse, c Knochen, g Augenglut
 const schaedel=(b,x,y,z,s,c,g,gl=.35)=>{an(b,gl);kug(x-.2*s,y+.5*s,z,1.15*s,1.05*s,1*s,c,{n:7,m:5});dreh([[y-.85*s,.45*s,.5*s,x+.45*s,z],[y-.3*s,.7*s,.62*s,x+.4*s,z],[y+.1*s,.6*s,.7*s,x+.3*s,z]],{c,n:6});an(b,2);for(const q of SEI)kug(x+.78*s,y+.35*s,z+q*.42*s,.32*s,.34*s,.3*s,hell(g),{n:5,m:3})};

 // =====================================================================================
 // SPINNENKOENIGIN: acht Beine, Totenkopf aus Licht auf dem Hinterleib, Kragen aus Knochen und Netz, Krone
 // =====================================================================================
 const SB=[[UAR,1],[THR,1],[TAB,1],[CRE,1],[UAL,-1],[THL,-1],[CRE+2,-1],[ZUS+4,-1]],S1=21,S2=33,SW=[.42,1.02,1.86,2.5],SF=[43,41,41,44];
 const HL=[[-2,4,4,0],[3,9,9,0],[9,15,15.5,1],[18,19,20,2.5],[28,18,19,2.5],[36,12.5,13.5,1],[41,6.5,7,0],[44,1,1,0]];
 const hull=(y,w,f=1.02)=>{let i=0;while(i<HL.length-2&&HL[i+1][0]<y)i++;const a=HL[i],b=HL[i+1],u=z01((y-a[0])/(b[0]-a[0]));return[mix(a[3],b[3],u)+cos(w)*mix(a[1],b[1],u)*f,y,sin(w)*mix(a[2],b[2],u)*f]};
 neu('spinnkoenigin',{takt:1.5},mitte(.68,function*(C){const P=C.P,br=C.br,G=hell(P.g),V=hell(P.f2);
  // Vorderleib mit Panzerplatten
  yield;an(HIP,.3);dreh([[-13,4,5,0],[-9,8,9.4,0],[-2,10,12,.4],[5,9.4,11,.4],[11,6.6,8.4,0],[15,3.4,4.6,0]],{c:P.haut,n:11,sh:[.85,1.1]});an(HIP,.5);dreh([[-10,3,6,7.4],[-4,3.6,8,9],[3,3.2,7,8.8],[9,1.6,4,6.4]],{c:P.m,n:8,sh:[.8,1.15]});an(HIP,.1);dreh([[-9,4,6,-5],[0,5,8,-6.4],[9,3.4,5,-4]],{c:P.haut2,n:8});
  yield;for(const s of SEI){an(HIP,.4);for(let i=0;i<3;i++)zahn([9-i*.6,3-i*6,s*(4.4+i)],[17-i*.8,-1-i*6.6,s*(7+i*1.8)],1.7,P.a,5);an(HIP,2);riss([[10.6,5,s*3],[11.6,0,s*4.6],[10.4,-6,s*4]],P.f2,.6)}
  // Hinterleib: Kugel aus dunklem Samt, Totenkopf aus Licht
  yield;an(CH,.35);dreh(HL,{c:P.haut2,n:16,sh:[.9,1.25]});
  yield;an(CH,2);for(const s of SEI){const o=hull(17,s*.36,1);kug(o[0]+.2,o[1],o[2],1.8,4.4,4,G,{n:9,m:5});const q=hull(28.6,s*.2,1);riss([hull(26.4,s*.05,1.03),q],P.g,1);for(const w of[.1,.3])riss([hull(31,s*w,1.03),hull(35.4,s*w,1.04)],P.g,.85)}riss([hull(30.6,-.46,1.03),hull(31,-.2,1.03),hull(31,.2,1.03),hull(30.6,.46,1.03)],P.g,.8);riss([hull(8,-.6,1.03),hull(6.4,0,1.04),hull(8,.6,1.03)],P.g,.7);
  yield;for(const s of SEI)for(let i=0;i<4;i++){an(CH,2);const y=10+i*7;riss([hull(y,s*.86,1.03),hull(y+4.4,s*1.16,1.03),hull(y+1,s*1.6,1.03)],P.f2,.75);an(CH,.4);const b=hull(y+3,s*1.02,.98),t=hull(y+7,s*1.04,1.36);zahn(b,t,1.7-.15*i,P.a,5)}
  // Eiersaecke an den Flanken, Fetzen aus Seide
  yield;for(const s of SEI)for(const[y,w,r]of[[15,1.92,4.6],[23,2.02,5.4],[31,1.9,4.4],[22,1.62,3.6]]){const o=hull(y,s*w,1.03),auf2=br>0&&(y===23||y===31&&s>0);an(CH,auf2?2:.45);kug(o[0],o[1],o[2],r*(auf2?.7:1),r*1.1,r*(auf2?.7:1),auf2?G:P.f,{n:8,m:5});if(!auf2){an(CH,2);kug(o[0]-.5,o[1],o[2]+s*r*.5,r*.62,r*.62,r*.62,G,{n:6,m:4})}}
  yield;an(CH,.4);for(const[x,z]of[[1.6,0],[-1,1.8],[-1,-1.8]])zahn([x,41,z],[x*2,48,z*2],1.5,P.a,5);an(CH,.6);for(const s of SEI){const o=hull(33,s*2.3,1);rohr([o,add(o,[-7,3,s*2]),add(o,[-14,4,s])],[.5,.4,.1],P.f,3)}
  // Faden, an dem sie haengt, sonst versteckt
  yield;an(HAR,2);rohr([[0,0,0],[.6,90,0],[-.6,190,0],[0,300,0]],[.75,.6,.6,.5],P.f,4);
  // Kopf mit acht Augen
  yield;an(HD,.35);dreh([[-4,5.4,6.4,0],[1,8,9,.6],[7,7.6,8.8,.6],[11.4,5,6.4,0],[14,2,3,-1]],{c:P.haut,n:11,sh:[.9,1.12]});an(HD,.5);dreh([[-2,2,4.4,7],[4,2.6,5.4,7.8],[9.4,1.4,3.4,6.4]],{c:P.m,n:8,sh:[.8,1.15]});
  yield;for(const s of SEI){an(HD,2);for(const[x,y,z,r]of[[3.4,12,2.7,2.3],[6,9.4,5.4,1.5],[2,9.8,6.8,1.35],[7,10,2,1.05]])kug(x,y,s*z,r,r*.9,r,hell(P.g2),{n:7,m:4,roh:r>1.4?1:0});an(HD);kug(3.6,13.8,s*2.8,1.1,.5,.8,P.tief,{n:5,m:3})}
  // Krone aus Knochen und Gold
  yield;an(HD,.8);{const L=[];for(let i=0;i<=10;i++){const a=i/10*TAU;L.push([7.8,2+cos(a)*5.4,sin(a)*6.6])}rohr(L,1.25,P.gold,5);for(let i=0;i<9;i++){const a=(i-4)*.52,h=(i===4?13:10-abs(i-4)*1.1)*(br>0&&i===6?.35:1);an(HD,.7);zahn([8,2+cos(a)*5.4,sin(a)*6.6],[8+h,2.4+cos(a)*8.4,sin(a)*10],1.5,i%2?P.a:P.gold,5)}an(HD,2);kug(9,7.8,0,1.5,1.1,1.6,V,{n:6,m:4})}
  // Kragen: neun Knochenstacheln, dazwischen ein Netz
  yield;{const E=[],o=[2,0,0];for(let i=0;i<9;i++){const w=(i-4)*.42,l=(24-abs(i-4)*1.9)*(br>0&&(i===2||i===7)?.55:1);E.push([cos(w)*l,-6-3*cos(w),sin(w)*l*1.05])}E.forEach((e,i)=>{an(SHD,.5);horn([o,mi(o,e,.5),e],[1.6,1.2,.05],P.a,5)});yield;an(SHD,1.2);for(const u of[.36,.62,.86])for(let i=0;i<8;i++){if(br>0&&(i===1||i===6)&&u>.5)continue;const a=mi(o,E[i],u),b=mi(o,E[i+1],u),m=mul(mi(a,b,.5),.93);rohr([a,m,b],.42,P.f,3)}}
  // Giftklauen
  yield;for(const[j,b]of[[1,ZUS],[-1,ZUS+1]]){an(b,.4);dreh([[-1.4,2.6,2.6],[2.6,3.7,3.4],[7,2.7,2.5],[8.6,1.6,1.6]],{c:P.m,n:8,sh:[1.1,.85]});an(b,.6);horn([[.4,7.4,0],[-1,11.6,0],[-4.6,15,0],[-8.6,15.6,0]],[1.9,1.6,1,.05],P.a,6);an(b,2);kug(-8.6,15.7,0,1,1,1,G,{n:5,m:3})}
  // Taster
  yield;for(const b of[FTL,ZUS+6]){an(b,.35);rohr([[0,-1,0],[.8,6,0],[0,12,0]],[2,2.3,1.7],P.haut,6);an(b+1,.35);rohr([[0,-.6,0],[.8,6,0],[0,11,0]],[1.8,1.7,.9],P.m,6);an(b+1,.5);for(const z of[-1,1])zahn([0,10,z*.4],[-3,14.6,z*1.6],.9,P.a,4)}
  // Beine: Oberschenkel mit Platte und Dorn, langes Schienbein mit Ringen und Klinge
  for(const[i,[b,s]]of SB.entries()){if(i%2===0)yield;const kurz=br>0&&(i===2||i===7);an(b,.35);rohr([[0,-1.4,0],[1.2,7,0],[.6,15,0],[0,S1,0]],[2.8,3.9,3,2.5],i%4%2?P.haut:P.haut2,7);an(b,.55);dreh([[1,1,2.4,2.6],[7,2,3.2,3.6],[16,.6,1.7,2.6]],{c:P.m,n:5,sh:[.8,1.15]});zahn([3.4,10,0],[8.6,6.6,0],1.2,P.a,4);
   an(b+1,2);kug(0,0,0,2.7,2.5,2.7,V,{n:7,m:4});an(b+1,.35);rohr([[0,0,0],[1.6,8,0],[1.2,20,0],[0,S2,0]],[2.5,2.4,1.6,.1],P.haut,6);an(b+1,.6);dreh([[7,2.7,2.7,1.5],[9.4,2.9,2.9,1.5]],{c:kurz?P.haut2:P.a,n:6});dreh([[16,2.1,2.1,1.3],[18,2.2,2.2,1.3]],{c:P.a,n:6});zahn([2.4,3,0],[7.4,-1.6,0],1.2,P.a,4);an(b+1,2);if(kurz)riss([[3.4,10,1],[3.6,15,-1]],P.g,.7)}}),
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),w=p.wut|0,s1=sin(tk*.05),s2=sin(tk*.033+1);
  // y Hoehe, n Neigung (+ Nase runter), g Drehung, r Rolle, l Leibhoehe, hb Hinterleib hoch, hs Hinterleib seitlich, m Klauen auf, v Vorderbeine hoch, e Beine angezogen (haengend), c Beine eingerollt (tot), q Hinterleib dick, d Kopf nicken, x Versatz, kr Kragen
  const Z={y:0,x:0,n:0,g:0,r:0,l:20+.7*s1,hb:.42+.03*s2,hs:.05*s2,m:.12+.06*s2,v:0,e:0,c:0,q:1,d:0,kr:.3};let r=.2,zit=0;
  if(a==='steigt'){const u=ab(z01((k-2)/36)),v=st(k,36,46)*(1-st(k,46,58));Object.assign(Z,{y:190*(1-u),n:.62*(1-u),g:1.6*(1-u),e:1-st(k,26,38),l:20-8*v,m:.7,hb:mix(.9,.42,u),kr:.9*(1-u)});r=k<3?1:.5}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,10),v=st(k,10,18)*(1-st(k,42,54));Object.assign(Z,{n:.06*u-.5*v,l:20-4*u+9*v,v,m:.2+.95*v,hb:.42-.3*v,kr:.3+.7*v,d:.1*sin(k*1.5)*v});zit=v;r=.32}
  else if(a==='a1'){const u=st(k,0,22),v=st(k,30,34),s=st(k,44,54)*(1-st(k,54,66)),q=z01((k-32)/12),h=k>31&&k<45?sin(q*PI):0;Object.assign(Z,{l:20-9*u*(1-v)-7*s,y:34*h,n:mix(-.16*u,.3*h+.12*s,v),m:.2+.9*max(u*.5,v*(1-st(k,52,66))),v:.5*u*(1-v)+.85*h,e:.75*h,x:-6*u*(1-v),hb:.42+.3*u*(1-v),kr:.3+.6*u});r=v>0?.6:.25}
  else if(a==='a2'){const u=st(k,0,20)*(1-st(k,60,76)),j=(k-26)%14,v=k>=26&&k<70?max(0,1-j/9):0;Object.assign(Z,{n:.3*u,l:20+3*u,hb:mix(.42,1.5,u)+.25*v,q:1+.1*v,m:.3,v:0,d:-.3*u});r=.36}
  else if(a==='a3'){const u=st(k,0,22)*(1-st(k,92,108)),v=k>24&&k<90?.5+.5*sin(k*.9):0;Object.assign(Z,{n:-.34*u,l:20+5*u,v:.45*u,m:.3+.9*u,d:-.75*u-.12*v,kr:1,hb:.42-.2*u});r=.3}
  else if(a==='a4'){const u=st(k,0,16)*(1-st(k,58,72)),v=k>14&&k<56?.5+.5*sin(k*.7):0;Object.assign(Z,{n:-.1*u,l:20-3*u,hb:mix(.42,-.1,u),q:1+.12*v*u,hs:.3*sin(k*.22)*u,m:.2});r=.3}
  else if(a==='hoch'){const u=st(k,0,10),v=ab(z01((k-12)/24));Object.assign(Z,{l:20-8*u*(1-v),y:200*v,e:st(k,12,20),n:-.25*v,hb:mix(.42,1.2,v),m:.4});r=.5}
  else if(a==='oben')Object.assign(Z,{y:230,e:1,n:.5,hb:1}),r=.6;
  else if(a==='sturz'){const u=ab(z01((k-28)/16));Object.assign(Z,{y:230*(1-u),e:1-st(k,40,46),n:.3,v:.6*(1-u),hb:1,m:1});r=.85}
  else if(a==='land'){const u=st(k,0,6)*(1-st(k,8,30));Object.assign(Z,{l:20-10*u,m:.6*u+.15,kr:.3+.5*u});r=.5}
  else if(a==='ko'){const u=st(k,0,40),v=ab(z01((k-42)/18)),s=st(k,96,128),q=1-v;Object.assign(Z,{n:-.3*u*q,r:PI*v,l:mix(24,15,v),y:30*v+12*sin(v*PI)-44*s,v:u*q,m:1,hb:mix(.2,.16,v),c:v,e:0,kr:.8*q,g:.5*sin(k*.3)*q,q:1+.16*u*q-.25*st(k,58,66)});zit=q;r=v>0?.5:.35}
  else if(a==='lauf'){const f=S.ph*TAU;Object.assign(Z,{l:20+1.1*sin(f*2),r:.03*sin(f),n:.04,hs:.09*sin(f),hb:.4+.04*cos(f*2)})}
  if(w&&a!=='ko')Z.m=min(1.1,Z.m+.15);
  const B=folgt(x,Z,r),R=rot(B.g,B.n,B.r),o=[B.x,B.y,0],se=wurzel(x,R,o),T=um(R),zur=v=>ap(T,sub(v,o)),l=B.l,za=zit*sin(k*1.7)*.05;
  se(HIP,rahmen([1,.05+za,0],[0,1,0]),[2,l,0]);{const Fh=rahmen([-1,B.hb,B.hs],[0,1,0]);se(CH,Fh,[-9,l+2,0],1,B.q);const f=B.y>3&&a!=='ko'&&a!=='a1'?1:.001;x.setz(HAR,[[f,0,0],[0,f,0],[0,0,f]],add([B.x,B.y,0],ap(R,add([-9,l+2,0],ap(Fh,[0,43,0])))))}
  const Fk=rahmen([1,-.1-B.d,za*2],[0,1,0]),ko=[15,l+3,0];se(HD,Fk,ko);{const q=B.kr;se(SHD,rahmen([1,.5-.9*q,0],[0,1,0]),[9,l+7,0],1,.72+.3*q)}
  for(const[j,b]of[[1,ZUS],[-1,ZUS+1]]){const s=-j,h=B.m;se(b,rahmen(ap(Fk,[-.86+.5*h,.5+.4*h,j*(.05+.45*h)]),ap(Fk,[.5,.86,0])),add(ko,ap(Fk,[-3.4,8.6,j*3.4])))}
  for(const[j,b]of[[1,FTL],[-1,ZUS+6]]){const h=B.v,t=[mix(33,34,h)+1.4*sin(tk*.11+j),mix(6,l+18,h),j*mix(10,16,h)];bein2(se,b,[20,l-1,j*7],B.c>.5?[24,l-10,j*3]:t,12,11,[.2,1,j*.3])}
  // Beine: am Boden zwei Vierergruppen im Wechsel, in der Luft haengend, im Tod eingerollt
  const lau=a==='lauf',Ry=rot(B.g,0,0);SB.forEach(([b,s],i)=>{const n=i%4,u=((S.ph||0)*1+((n+(s>0?0:1))%2)*.5)%1,g=lau?[u<.55?mix(8,-8,u/.55):mix(-8,8,(u-.55)/.45),u<.55?0:9*sin((u-.55)/.45*PI)]:[0,zit*3*max(0,sin(k*.9+i*1.9))],wi=SW[n],ra=SF[n]-(20-l)*-.25,fu=[cos(wi)*ra+g[0]-2,g[1],s*sin(wi)*ra],su=[9-n*5.4,l-1,s*(8+(n===1||n===2?1.6:0))];
   let z=zur(add(ap(Ry,fu),[B.x,0,0]));z=mi(z,[su[0]*1.9+3*sin(tk*.2+i),l-26+3*sin(tk*.17+i*2),s*(17+n)],B.e);if(B.v>.01&&n<2)z=mi(z,n?[33,l+12,s*30]:[34+3*sin(k*.8+s),l+30,s*17],B.v*(n?.55:1));if(B.c>.01)z=mi(z,[su[0]*1.2+2*sin(i*2.1),l-21-1.5*sin(tk*.4+i)*(1-st(k,70,96)),s*(4+n)],B.c);bein2(se,b,su,z,S1,S2,B.c>.5?[(n<2?.5:-.5),-.2,s]:[(n-1.5)*-.12,1,s*.25])})});

 // =====================================================================================
 // BAUMRIESE: toter Baum, der aufsteht. Gesicht im Stamm, Wurzelbeine, Arme aus Aesten, Grabsteine und Laterne im Holz
 // =====================================================================================
 const LA=23,LU=24;
 // Rinde: senkrechte Wuelste auf einer Tonne R [[y,rx,rz]]
 const rinde=(b,R,n,c1,c2,w0=0,lo)=>{for(let i=0;i<n;i++){const a=i/n*TAU+w0;if(lo&&lo(a))continue;an(b,.25);rohr(R.map(([y,x,z],j)=>[cos(a+.12*sin(j*2+i))*x*.97,y,sin(a+.12*sin(j*2+i))*z*.97]),R.map((_,j)=>1.9+.7*sin(i*2.3+j*1.7)),i%2?c1:c2,4)}};
 neu('baumriese',{takt:2},mitte(.58,function*(C){const P=C.P,br=C.br,G=hell(P.g),V=hell(P.f2),moos=(b,x,y,z,a,h,t,i=0)=>{an(b,.2);kug(x,y,z,a,h,t,i%2?P.m2:P.m,{n:7,m:4})},pilz=(b,x,y,z,s,o=[0,0,0])=>orte([x,y,z],rot(0,o[2],o[0]),()=>{an(b,.4);rohr([[0,0,0],[0,3*s,0]],[.9*s,.7*s],P.a,5);an(b,2);dreh([[2.4*s,2.6*s,2.6*s],[3.4*s,2.2*s,2.2*s],[4.6*s,.3*s,.3*s]],{c:V,n:7,sh:[.7,1.1]})});
  // Unterer Stamm
  const RH=[[-9,10,11],[-3,14,15],[5,13.4,14.4],[13,13,14.6]];yield;an(HIP,.2);dreh(RH,{c:P.haut2,n:11,sh:[.8,1]});yield;rinde(HIP,RH,7,P.haut,P.haut3);
  // Brust mit Gesicht: Augenhoehlen, Brauen, Maul
  const RB=[[-3,13,14.6],[7,14.6,17],[17,15,18.6],[26,12,15.6],[32,8.4,11]];yield;an(CH,.2);dreh(RB,{c:P.haut2,n:12,sh:[.85,1.1]});yield;rinde(CH,RB,9,P.haut,P.haut3,.26,a=>cos(a)>.72);
  yield;for(const s of SEI){an(CH);kug(12.6,19.6,s*6.4,3.6,4.4,4.6,P.tief,{n:9,m:5});an(CH,2);kug(15,19.2,s*6.2,1.9,2.6,2.9,hell(P.g2),{n:8,m:5});an(CH,.35);rohr([[15.4,22,s*1.6],[17.4,24.4,s*5.4],[15,26.8,s*11],[9,27.4,s*15]],[1.8,2.7,2.4,1],P.haut,5);rohr([[14,14.6,s*2.4],[16.4,14.4,s*6.4],[12.8,17,s*11.4]],[1.2,2,1.3],P.haut3,5)}
  yield;an(CH,.35);rohr([[14.4,24,0],[18.6,19,0],[19.4,14.4,.4],[15.6,12.6,0]],[1.6,2.4,2.7,1.2],P.haut,6);an(CH,2);kug(10.8,5.6,0,4.4,5.4,8.4,hell(P.g3),{n:9,m:5});an(CH,.4);for(let i=0;i<6;i++){const z=(i-2.5)*2.9;zahn([15.8-abs(z)*.22,10.6,z],[16.6-abs(z)*.2,5.6-(i%2)*1.6,z*.96],1.35,P.a,4)}an(CH,.3);rohr([[11.4,9,-10.4],[15.4,11.6,-5],[16.4,11.4,0],[15.4,11.6,5],[11.4,9,10.4]],[1.6,2.1,2,2.1,1.6],P.haut3,5);
  yield;an(ZUS,.3);dreh([[-6,3,6.4,-1.6],[-3.4,4,9,-.6],[-.4,3.4,9.6,0],[1.6,2.4,8.4,0]],{c:P.haut,n:9,e:.8,sh:[.75,1.1]});an(ZUS,.4);for(let i=0;i<5;i++){const z=(i-2)*3.2;zahn([2.2,.8,z],[3,5.4+(i%2)*1.6,z*.95],1.35,P.a,4)}for(let i=0;i<5;i++){an(ZUS,.15);const z=(i-2)*3.4;haut([[1.4,-3,z-1.4],[1.4,-3,z+1.4]],[[2+i%2,-13-(i%3)*2.6,z],[2+i%2,-13.1-(i%3)*2.6,z]],P.m,P.m2)}
  // Zerbrochene Krone: Splitter und Glut im hohlen Stamm
  yield;an(CH,2);kug(0,31.6,0,7,2.6,9,hell(P.g3),{n:9,m:4});for(let i=0;i<9;i++){const a=i/9*TAU+.2,h=6+5*abs(sin(i*1.9));an(CH,.3);zahn([cos(a)*7.6,30,sin(a)*10],[cos(a)*8.6,32+h,sin(a)*11.4],2.7,i%2?P.haut:P.haut3,4)}
  yield;for(const[i,z,x]of[[0,-9,7],[1,11,4],[2,3,-11],[3,-13,-4],[4,14,-6]])moos(CH,x*.9,27+i%2*2,z,5.4,2.8,5,i);pilz(CH,-6,27,14,1.1,[.6,0,0]);pilz(CH,-2,30,-12,.9,[-.5,0,0]);pilz(CH,8,28,11,.8,[.4,0,-.4]);pilz(HIP,12,4,9,.9,[.7,0,-.8]);pilz(HIP,11.4,-1,-10,1,[-.7,0,-.8]);
  // Grabstein und Kreuz, vom Holz verschluckt
  yield;orte([-12,20,6],rot(.3,.36,.16),()=>{an(CH,.25);dreh([[-6,2,6],[8,2,6],[12,1.8,4.4],[13.6,1.4,1.6]],{c:P.stein,n:8,e:.55,sh:[.8,1.12]});an(CH,2);riss([[-2.2,9,0],[-2.2,2,0]],P.f2,.6);riss([[-2.2,6.6,-2.4],[-2.2,6.6,2.4]],P.f2,.6)});yield;orte([-12,17,-10],rot(-.3,.4,-.3),()=>{an(CH,.25);rohr([[0,-8,0],[0,13,0]],[1.7,1.6],P.stein,4);rohr([[0,6.6,-5.6],[0,6.6,5.6]],[1.6,1.6],P.stein,4)});
  // Risse mit Harz, je weniger Leben, desto mehr
  yield;if(br>0){an(HIP,2);riss([[14,11,-6],[15.6,5,-3],[14.6,-1,-5],[12,-6,-3]],P.g,1);riss([[11,9,9],[13.4,3,8],[12,-3,10]],P.g,.9);an(CH,2);riss([[12,13,13],[9,8,15.4],[11,2,12.6]],P.g,1)}if(br>1){an(HIP,2);kug(12.6,3,0,3.4,5.4,4,G,{n:8,m:5});an(HIP,.4);for(const[y,z]of[[8,-4.6],[-1.6,-4],[8,4.6],[-1.6,4]])zahn([13,y,z],[18.4,y*1.3,z*1.8],1.6,P.haut,4);an(CH,2);riss([[-1,28,17],[4,22,18.6],[1,15,19]],P.g,1);riss([[4,27,-15.6],[8,21,-17],[5,13,-17.4]],P.g,1)}
  // Aeste: rechts der hohe, links der breite. Ab 1/3 Leben bricht der rechte
  yield;for(const[b,s]of[[TAB,1],[TAB+1,-1]]){const kurz=br>1&&s>0,L=kurz?[[0,-3,0],[-1,6,s*3],[-3,13,s*8]]:[[0,-3,0],[-1,7,s*3],[-4,16,s*9],[-3,26,s*13],[-6,36,s*13]];an(b,.25);rohr(L,kurz?[4.4,3.6,3]:[4.4,3.6,2.8,1.9,.1],P.haut,6);if(kurz){an(b,2);kug(-3,13.4,s*8.2,2.4,1.4,2.4,G,{n:6,m:3});continue}
   for(const[o,m,e,r]of[[[-1.6,9,s*4],[7,15,s*7],[13,24,s*6],2.2],[[-4,16,s*9],[-6,20,s*18],[-3,30,s*25],2.2],[[-3.4,22,s*11],[-12,28,s*10],[-15,37,s*13],1.7],[[8,16,s*7],[14,17,s*12],[18,22,s*16],1.3],[[-6,21,s*19],[-12,22,s*24],[-13,28,s*30],1.2]]){an(b,.25);rohr([o,m,e],[r,r*.7,.1],P.haut3,4)}
   yield;for(const[i,x,y,z,q]of[[0,13,24,6,4],[1,-3,30,25,4.6],[2,-14,36,13,4.2],[3,-6,35,13,4],[4,18,22,16,3]]){an(b,.3);kug(x,y,s*z,q*1.2,q*.7,q*1.2,i%2?P.laub2:P.laub,{n:6,m:4,roh:1})}
   for(const[x,y,z,h]of[[7,14.6,7,9],[-6,19.6,18,12],[-12,27,10,10]]){an(b,.15);haut([[x-1.6,y,s*z],[x+1.6,y,s*z]],[[x,y-h,s*z+1],[x,y-h-.1,s*z+1]],P.m,P.m2)}}
  // Laterne am linken Ast
  yield;an(ZUS+1,.4);rohr([[0,0,0],[0,-7,0]],[.4,.4],P.stein,3);dreh([[-8.4,.6,.6],[-9.4,3.2,3.2],[-10.2,3.4,3.4]],{c:P.stein,n:6});dreh([[-18,3.2,3.2],[-17,3.4,3.4],[-16.2,2.6,2.6]],{c:P.stein,n:6});an(ZUS+1,2);dreh([[-16.4,2,2],[-13.4,2.6,2.6],[-10.2,1.8,1.8]],{c:V,n:6});
  // Arme: Aeste, die zu Faeusten zusammenwachsen
  yield;for(const[o,s]of[[UAR,1],[UAL,-1]]){const R1=[[-2,6,6],[5,6.4,6.4],[14,4.8,4.8],[LA,4.6,4.6]],R2=[[-1,4.6,4.6],[8,6.4,6.4],[17,7.6,7.6],[LU,6,6]];an(o,.2);dreh(R1,{c:P.haut2,n:8});rinde(o,R1,5,P.haut,P.haut3);yield;moos(o,0,1,0,8,4.6,8.4,s>0?0:1);an(o,.35);zahn([-2,6,s*5],[-6,2,s*13],2,P.haut3,5);an(o+1,.2);dreh(R2,{c:P.haut2,n:8});rinde(o+1,R2,5,P.haut3,P.haut,.3);an(o+1,.35);zahn([-5,8,s*2],[-13,3,s*4],2,P.haut,5);zahn([-4,15,-s*4],[-10,11,-s*9],1.7,P.haut3,4);an(o+1,2);riss([[6.6,5,s*2],[8.2,12,0],[7,19,s*2]],P.g,.8);moos(o+1,-5.4,14,s*3,3,5,4,1);
   yield;an(o+2,.3);kug(0,3,0,6.6,6,7,P.haut,{n:8,m:5});for(const[x,z,l]of[[4.6,-4.6,1],[6,0,1.1],[4.6,4.6,1],[-3,s*-6,.8]]){an(o+2,.3);horn([[x*.7,4,z*.8],[x*1.6,9*l,z*1.3],[x*1.5,15*l,z*1.1]],[2.5,2,.1],P.haut3,5)}}
  // Beine und Wurzelfuesse
  yield;for(const[o,s]of[[THR,1],[THL,-1]]){const R1=[[-3,8,8],[6,7.4,7.4],[15,6.4,6.4]],R2=[[-2,6.6,6.6],[6,6.6,6.6],[14,7.4,7.4]];an(o,.2);dreh(R1,{c:P.haut2,n:8});rinde(o,R1,4,P.haut,P.haut3);an(o+1,.2);dreh(R2,{c:P.haut2,n:8});rinde(o+1,R2,5,P.haut3,P.haut,.4);moos(o+1,4,1,0,4,4,5.4,s>0?0:1);
   yield;an(o+2,.25);kug(0,.6,0,8.6,4,8.6,P.haut,{n:8,m:4});for(let i=0;i<6;i++){const a=i/6*TAU+.4*s,q=i%2?1:1.25;an(o+2,.25);rohr([[cos(a)*5,1.6,sin(a)*5],[cos(a+.15)*11*q,.4,sin(a+.15)*11*q],[cos(a+.3)*17*q,-3,sin(a+.3)*16*q]],[3.2,2.2,.1],i%2?P.haut3:P.haut,5)}}
  // Der Stamm zum Werfen, sonst versteckt
  yield;an(WPN,.25);rohr([[0,-24,0],[0,-8,0],[0,8,0],[0,24,0]],[6.4,6,6.6,6.2],P.haut,8);an(WPN,1);dreh([[-24.6,5,5],[-24.2,5.4,5.4]],{c:P.a,n:8});dreh([[24.2,5.2,5.2],[24.6,4.8,4.8]],{c:P.a,n:8});an(WPN,.3);zahn([4,6,2],[13,11,5],2,P.haut3,5);zahn([-4,-9,-2],[-12,-13,-5],1.8,P.haut3,5);kug(4,-4,2,3.6,6,5,P.m,{n:6,m:4})}),
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),w=p.wut|0,s1=sin(tk*.04),s2=sin(tk*.027+1);
  // l Huefthoehe, n g r Neigung Drehung Rolle, y Hub, bn bg Brust nicken und drehen, rh lh Haende, fr fl Fuesse gehoben [vor, hoch], m Kiefer, kr Aeste schwanken, lo Stamm da, wd Stamm-Richtung, wo Stamm-Ort
  const Z={l:33+.6*s1,y:0,n:0,g:0,r:0,bn:.05+.02*s1,bg:.03*s2,rh:[13,24+s1,31],lh:[11,22+s2,-32],fr:[0,0],fl:[0,0],m:.12,kr:.04*s2,lo:0,wd:[0,.1,1],wo:[14,70,0]};let r=.16,zit=0;
  if(a==='steigt'){const u=st(k,2,34),v=st(k,30,50);Object.assign(Z,{y:-96*(1-u),l:mix(22,33,v),bn:mix(.55,.05,v),rh:mi([20,8,24],[13,24,31],v),lh:mi([20,8,-24],[11,22,-32],v),m:.1+.5*v*(1-st(k,50,60)),kr:.2*sin(k*.9)*(1-v)});zit=1-v;r=k<3?1:.35}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,12),v=st(k,12,20)*(1-st(k,42,54));Object.assign(Z,{l:33-5*u+7*v,bn:.3*u-.55*v,rh:mi([18,20,20],[4,66,40],v),lh:mi([18,20,-20],[2,64,-42],v),m:.1+1*v,kr:.16*sin(k*1.4)*v});zit=v;r=.26}
  else if(a==='a1'){const u=st(k,0,28),v=ab(z01((k-36)/7)),s=st(k,66,88);Object.assign(Z,{l:mix(33+2*u,21,v),bn:mix(-.4*u,.72,v),rh:mi([-4,78,20],[36,5,14],v),lh:mi([-4,76,-20],[36,5,-14],v),m:.2+.5*u,n:.06*v});if(s>0){Z.l=mix(Z.l,33,s);Z.bn=mix(Z.bn,.05,s);Z.rh=mi(Z.rh,[13,24,31],s);Z.lh=mi(Z.lh,[11,22,-32],s)}zit=v*(1-s)*.6;r=v>0&&!s?.6:.2}
  else if(a==='a2'){const N=p.wut?3:2,j=k%46,n=Math.floor(k/46),an2=n<N,u=an2?st(j,2,26):0,v=an2?ab(z01((j-30)/6)):0,re=n%2===0,f=[4*u*(1-v),24*u*(1-v)];Object.assign(Z,{l:33+3*u*(1-v)-5*v*(1-st(j,36,46)),r:(re?-.17:.17)*u*(1-v),bn:.1-.2*u+.35*v,bg:(re?-.2:.2)*u,rh:[13,30+16*u-20*v,35],lh:[11,30+16*u-20*v,-36],m:.2+.5*v});Z[re?'fr':'fl']=f;r=v>0?.62:.24}
  else if(a==='a3'){const j=k%58,N=p.wut?(p.wut>1?3:2):1,on=k<58*N,u=on?st(j,0,16):0,v=on?st(j,16,34):0,q=on?ab(z01((j-40)/8)):0,s=on?st(j,48,58):1;Object.assign(Z,{l:33-9*u*(1-v),bn:mix(.8*u*(1-v)-.35*v,.5,q)*(1-s),rh:mi(mi([13,24,31],[24,8,16],u),mi([-6,84,16],[36,46,14],q),v),lh:mi(mi([11,22,-32],[24,8,-16],u),mi([-6,84,-16],[36,46,-14],q),v),m:.2+.5*q,lo:on&&j>12&&j<43?1:0,wo:mi([26,6,0],[-4,90,0],v)});if(s>0){Z.rh=mi(Z.rh,[13,24,31],s);Z.lh=mi(Z.lh,[11,22,-32],s)}r=q>0?.6:.28}
  else if(a==='a4'){const u=st(k,0,26),v=z01((k-30)/20),e=1-st(k,56,70);Object.assign(Z,{g:k<30?.8*u:.8-auf(v)*(TAU+.8),l:33-7*u*e,bn:.24*u*e,rh:mi([13,24,31],[24,20,46],u*e),lh:mi([11,22,-32],[24,20,-46],u*e),m:.2+.4*u*e});if(k>=60)Z.g=S.bq?Math.round(S.bq.g/TAU)*TAU:0;r=k>=60?1:.5}
  else if(a==='a5'){const u=st(k,0,24)*(1-st(k,96,116));Object.assign(Z,{l:33-12*u,bn:.75*u,rh:mi([13,24,31],[30,-6,22],u),lh:mi([11,22,-32],[30,-6,-22],u),m:.2+.5*u,kr:.1*sin(k*.6)*u});zit=u*.7;r=.24}
  else if(a==='a6'){const Q=TWBOSS.WALD,u=st(k,0,20)*(1-st(k,Q.ende-22,Q.ende-2)),i=max(0,Math.min(2,Math.floor((k-Q.ab)/Q.je))),q=Q.ab+i*Q.je+Q.la,v=k>=q-3&&k<q+9||i>0&&k<q-Q.je+9,h=k>q?0:st(k,q-Q.la+(i?8:0),q-10);   // hebt die Arme die ganze Warnung lang und schlaegt genau beim Aufbruch zu
   Object.assign(Z,{l:33+(v?-5:4*h-1)*u,bn:(v?.42:mix(.12,-.38,h))*u,rh:mi([13,24,31],v?[26,20,30]:mi([18,34,32],[2,76,34],h),u),lh:mi([11,22,-32],v?[26,20,-30]:mi([18,34,-32],[2,76,-34],h),u),m:.2+(.3+.5*h)*u,kr:.18*sin(k*.5)*u});zit=u*(.25+.45*h);r=v?.5:.2}
  else if(a==='ko'){const u=st(k,0,42),v=ab(z01((k-46)/14)),s=st(k,96,128),q=1-v;Object.assign(Z,{l:mix(33-4*u,16,v),bn:mix(-.35*u+.1*sin(k*.5),.5,v),r:.1*sin(k*.35)*q,n:.36*v,y:-46*s,rh:mi([10,50+10*sin(k*.5),36],[34,2,30],v),lh:mi([10,46+10*sin(k*.45),-36],[30,2,-32],v),m:1,kr:.3*sin(k*.7)*q+.3*v});zit=q;r=v>0?.5:.3}
  else if(a==='lauf'){const f=S.ph*TAU,n=sin(f),c=cos(f);Object.assign(Z,{l:33+1.4*cos(f*2),r:.07*n,bn:.12,bg:.12*c,rh:[13-9*c,23,32],lh:[11+9*c,22,-33],kr:.08*n})}
  const B=folgt(x,Z,r),za=zit*sin(k*1.9)*.03,R=rot(B.g,B.n,B.r+za),o=[0,B.y,0],se=wurzel(x,R,o),T=um(R),l=B.l,hp=[0,l,0];
  se(HIP,rot(B.bg*.3,B.bn*.25,0),hp);const cb=add(hp,ap(rot(B.bg*.3,B.bn*.25,0),[0,12,0])),Rc=rot(B.bg,B.bn,za);se(CH,Rc,cb);const an3=v=>add(cb,ap(Rc,v));
  se(ZUS,mm(Rc,rot(0,.75*B.m,0)),an3([12-1.6*B.m,3.4-2.4*B.m,0]));
  for(const[b,s]of[[TAB,1],[TAB+1,-1]])se(b,mm(Rc,rot(0,.5*B.kr*s,B.kr+.02*sin(tk*.05+s))),an3([-2,29,s*8]));
  {const t=an3([-9,51,-23]);se(ZUS+1,rot(0,.2*sin(tk*.06)-B.bn*.2,.16*sin(tk*.047)+B.kr),add(t,[0,0,0]))}
  for(const[o1,s,h]of[[UAR,1,B.rh],[UAL,-1,B.lh]]){const e=bein2(se,o1,an3([0,21,s*19]),h,LA,LU,[-.55,-.2,s*.8]),F=ap(rot(0,0,0),nrm(sub(h,an3([0,21,s*19]))));se(o1+2,rahmen(mi(F,h[1]<14?[.5,-1,0]:[.6,-.3,0],.5),[0,0,1].map((v,i)=>i===1?.4:i===0?1:0)),e)}
  {const f=B.lo>.5?1:.001;se(WPN,rahmen([.05,.06,1],[0,1,0]),B.wo,f,f)}
  const lau=a==='lauf',Ry=rot(B.g,0,0);for(const[b,s,f,ph]of[[THR,1,B.fr,0],[THL,-1,B.fl,.5]]){const u=((S.ph||0)+ph)%1,g=lau?[u<.6?mix(9,-9,u/.6):mix(-9,9,(u-.6)/.4),u<.6?0:7*sin((u-.6)/.4*PI)]:[0,0],z=ap(T,sub(add(ap(Ry,[-1+g[0]+f[0],0,s*16]),[0,4+g[1]+f[1],0]),o)),e=bein2(se,b,[-1,l-6,s*8.6],z,15,14,[1,.2,s*.35]);se(b+2,mm(T,Ry),add(e,[0,-1.6,0]))}});

 // =====================================================================================
 // LICHKOENIG: Knochenkoenig in zerrissener Robe, schwebt. Seelenfeuer in der Brust, Stab mit Schaedel, drei Schaedel kreisen
 // =====================================================================================
 const RO=[[THR,SHR],[THL,SHL],[TAB,TAB+1],[CRE,CRE+1],[CRE+2,CRE+3],[FTR,FTL],[SHD,ZUS+1]],KN=[ZUS+4,ZUS+5,ZUS+6];
 neu('lichkoenig',{},function*(C){const P=C.P,br=C.br,G=hell(P.g),bo=(b,L,r,c)=>{an(b,.4);rohr(L,r,c||P.haut,5)};
  // Robe: oben ein Rock, darunter sieben Fetzen
  yield;an(HIP,.2);dreh([[-13,13,13.4],[-7,10.4,11],[-1,7.4,8.4],[4,5.6,6.8],[7,5.4,6.6]],{c:P.f,n:12,sh:[.7,1.15]});an(HIP,.8);dreh([[2,6.6,7.8],[4.4,6.8,8]],{c:P.m,n:12});schaedel(HIP,6.6,2.6,0,2.4,P.haut,P.g);an(HIP,.3);haut([[6.4,1,-3],[7.4,1,0],[6.4,1,3]],[[12.4,-15,-3.4],[13.6,-19,0],[12.4,-15,3.4]],P.a,P.m2);
  yield;RO.forEach(([a,b],i)=>{const q=i%2?1:1.2;an(a,.2);dreh([[-1.4,2.6,6.4*q],[7,2.8,7*q],[14.6,2.2,6.2*q]],{c:i%2?P.f:P.f2,n:6,sh:[1.05,.85]});an(b,.2);dreh([[-.8,2.2,6.2*q],[7,1.7,5*q],[13,.9,3*q],[17,.1,.2]],{c:i%2?P.f:P.f2,n:6,sh:[.85,.62]});an(b,2);riss([[-1.9,1,1.4],[-1.7,8,-1]],P.g,.5)});
  // Brustkorb mit Seelenfeuer
  yield;an(CH,.1);dreh([[-2,4,5],[5,5,6.6],[11,4.4,6.4],[14,2,3]],{c:P.tief,n:8});an(CH,2);kug(2,6.6,0,3.2,4.6,3.8,G,{n:8,m:5});for(let i=0;i<4;i++){const y=1.4+i*3,q=.86+.16*sin((i+.6)*1.1);if(br>0&&i===1)continue;for(const s of SEI)bo(CH,[[-4.6*q,y+1.8,s*2],[-1*q,y+1.6,s*7.8*q],[4.4*q,y+.4,s*6.4*q],[7*q,y-.6,s*1.6]],[.9,1.15,1.1,.8])}bo(CH,[[6.4,.6,0],[7.2,6,0],[6.4,12.6,0]],[.9,1.3,1.2]);bo(CH,[[-5,-6,0],[-5.4,4,0],[-4,14,0]],[1.4,1.5,1.3],P.haut2);
  // Schultern: Goldplatten mit Schaedel und Dornen
  yield;for(const s of SEI){if(br>0&&s<0){an(CH,.5);dreh([[9,4.4,3.6,0,s*10],[12.6,3.4,2.8,0,s*10],[14,1,1,0,s*10]],{c:P.m2,n:7})}else{an(CH,.6);dreh([[7,5.6,5,0,s*11.4],[11,6.4,6,0,s*12],[14.6,4.4,4.2,0,s*11.6],[16,1,1,0,s*11.4]],{c:P.m,n:9,sh:[.75,1.15]});schaedel(CH,4.6,11.4,s*12.6,2.5,P.haut,P.g)}for(let i=0;i<3;i++){an(CH,.5);zahn([-3+i*2.6,13,s*(12+i*.6)],[-7+i*3.4,23-i*1.6,s*(17+i*2)],1.6,P.haut,5)}}
  // Kragen hoch hinter dem Kopf
  yield;{const E=[];for(let i=0;i<7;i++){const w=(i-3)*.42;E.push([-7-2.6*cos(w),13+17*cos(w*.86),sin(w)*15])}for(let i=0;i<6;i++){an(CH,.2);const o=[-4,11,0],a=E[i],b=E[i+1];haut([mi(o,a,.2),mi(o,a,.6),mi(o,a,.92)],[mi(o,b,.2),mi(o,b,.6),mi(o,b,.92)],P.a,P.f)}E.forEach((e,i)=>{an(CH,.6);zahn([-3.6,10.6,(i-3)*1.4],e,1.05,P.m,4)})}
  // Umhang: zwei breite Glieder am Ruecken
  yield;for(const[i,b]of[ZUS+2,ZUS+3].entries()){an(b,.15);dreh(i?[[-1,1.4,12],[10,1.3,13],[17,1,11.4]]:[[-2,1.6,9.6],[8,1.7,12],[17.6,1.5,12.2]],{c:i?P.f2:P.a2,n:8,sh:i?[1,.7]:[1.1,.9]});if(i)for(let j=0;j<5;j++){const z=(j-2)*5;an(b,.15);haut([[0,16,z-2.6],[0,16,z+2.6]],[[0,24+(j%2)*5,z],[0,24.1+(j%2)*5,z]],P.f2,P.g)}}
  // Arme: Knochen in weiten Aermeln
  yield;for(const[o,s]of[[UAR,1],[UAL,-1]]){bo(o,[[0,-1,0],[.4,6,0],[0,12,0]],[1.5,1.2,1.4]);an(o,.2);dreh([[-2,4.4,4.4],[5,4.2,4.2],[11,5.2,5.2]],{c:P.f,n:8,sh:[1.1,.8],auf:1});bo(o+1,[[0,-1,-.8],[0,6,-1],[0,12,-.6]],[1.1,.9,.9]);bo(o+1,[[0,-1,1],[0,6,1.2],[0,12,.6]],[1,.8,.8]);an(o+1,.2);dreh([[-1.6,4.4,4.4],[4,5.4,5.4],[8,7,6.6,-1]],{c:P.f2,n:8,sh:[1,.75],auf:1});an(o+1,.8);dreh([[9.4,2.1,2.1],[11.4,2.3,2.3]],{c:P.m,n:7});bo(o+2,[[0,-.4,0],[0,2.4,0]],[1.9,2.2]);for(let i=0;i<4;i++){const z=(i-1.5)*1.3;an(o+2,.4);horn([[.6,2,z],[2.4,5,z*1.4],[2,8.4,z*1.5]],[.75,.65,.1],P.haut,4)}}
  // Kopf
  yield;an(HD,.4);dreh([[1.6,3,3,-.6],[4,5,4.6,-.4],[7.4,6,5.7,-.6],[10.6,5.4,5.2,-.8],[13,2.8,2.8,-.9],[13.8,.4,.4,-.9]],{c:P.haut,n:11,sh:[.95,1.1]});dreh([[-1,2.2,2.4,3],[1.6,2.7,2.9,3.1],[4,2.6,3.3,2.7]],{c:P.haut,n:8});an(HD);for(const s of SEI)kug(4.2,6.6,s*2.3,1.7,1.75,1.75,P.tief,{n:7,m:5});kug(5.6,4,0,.8,1.1,.8,P.tief,{n:5,m:3});an(HD,2);for(const s of SEI)kug(5.4,6.6,s*2.3,.75,1,1,hell(P.g2),{n:6,m:4});an(HD,.4);for(const s of SEI)rohr([[5.6,8.8,s*.6],[5.4,9,s*2.6],[3,8,s*4.8]],[.7,.95,.6],P.haut,4);for(let i=0;i<5;i++)zahn([5.4-abs(i-2)*.24,-.4,(i-2)*.95],[5.5-abs(i-2)*.24,-2,(i-2)*.95],.5,P.z,4);
  yield;an(ZUS,.4);dreh([[-2,1.4,1.8,3],[-.4,2,2.6,2.6],[1,1.6,2.8,1.4]],{c:P.haut2,n:7});for(let i=0;i<5;i++)zahn([4.6-abs(i-2)*.24,-.4,(i-2)*.9],[4.7-abs(i-2)*.24,1.3,(i-2)*.9],.5,P.z,4);
  // Krone: hohe Zacken, eine bricht ab
  yield;an(HD,.85);dreh([[9.4,6.3,6,-.7],[11.6,6.7,6.4,-.7]],{c:P.m,n:12});for(let i=0;i<8;i++){const a=i/8*TAU,h=(i===0?13:i%2?7.6:10.6)*(br>0&&(i===1||i===6)?.4:1);an(HD,.85);dreh([[11,1.7,1.7,cos(a)*6.2-.7,sin(a)*6],[11+h*.5,1.2,1.2,cos(a)*7-.7,sin(a)*6.8],[11+h,.05,.05,cos(a)*8.4-.7,sin(a)*8.2]],{c:P.m,n:4});if(i%2===0){an(HD,2);kug(cos(a)*7.4-.7,11,sin(a)*7.1,.9,1.2,.9,i?hell(P.a):G,{n:5,m:4})}}
  // Stab
  yield;an(WPN,.4);rohr([[0,-26,0],[.5,-10,.3],[-.4,6,-.3],[0,20,0]],[.7,1.1,1.15,1.3],P.holz,6);an(WPN,.8);for(const y of[-14,-2,12])dreh([[y,1.7,1.7],[y+1.8,1.7,1.7]],{c:P.m,n:6});for(const s of SEI){an(WPN,.7);horn([[0,19,s*1],[0,22,s*6.4],[0,29,s*8],[0,36,s*4.6]],[1.7,1.7,1.3,.05],P.m,5);zahn([0,23,s*6.6],[0,22,s*12],1.2,P.m,4)}schaedel(WPN,.6,25,0,3.7,P.haut,P.g2);an(WPN,2);dreh([[29,1.4,1.4],[31,2.6,2.6],[35,1.6,1.6],[41,.05,.05]],{c:G,n:6});zahn([0,-26,0],[0,-32,0],1.2,P.m,5);
  // Kreisende Schaedel
  yield;for(const b of KN){schaedel(b,0,0,0,3.1,P.haut,P.g2,.6);an(b,2);dreh([[2.4,1.8,2.2,-1],[5,1.8,1.8,-3],[10,.05,.05,-6.4]],{c:G,n:6})}},
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),s1=sin(tk*.05),s2=sin(tk*.033+1);
  // y Hoehe, n g r, c Brust nicken, rh lh Haende, wd Stab, d Blick, m Kiefer, w Robe weit, ks kq Schaedel-Radius und -Hoehe
  const Z={y:4+1.8*s1,n:.02*s1,g:0,r:.02*s2,c:.06,rh:[9,35+s1,17],lh:[9,30+s2,-15],wd:[.06,1,.05],d:[1,-.12,0],m:.1,w:.2,ks:27,kq:46,kt:1};let r=.18,zit=0;
  if(a==='steigt'){const u=st(k,4,42),v=st(k,34,54);Object.assign(Z,{y:-104*(1-u)+4,rh:mi([9,30,10],[8,44,20],v),lh:mi([9,30,-10],[6,44,-22],v),c:mix(.4,-.1,v),d:[1,mix(-.7,.1,v),0],w:v,ks:mix(8,27,v),kq:mix(30,46,v),m:.6*v*(1-st(k,54,60))});r=k<3?1:.45}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,14),v=st(k,14,22)*(1-st(k,42,54));Object.assign(Z,{rh:mi([6,34,11],[2,56,21],v),lh:mi([8,34,-8],[2,54,-25],v),wd:[-.08,1,.22*v],c:mix(.45*u,-.32,v),d:[1,-.3*u+.6*v,.05*sin(k*1.6)*v],m:.1+1*v,y:4-2*u+12*v,w:v,ks:mix(27-10*u,40,v),kq:46+14*v,kt:1+2*v});zit=v;r=.3}
  else if(a==='a1'){const u=st(k,0,26),v=st(k,38,44)*(1-st(k,p.wut?150:112,p.wut?166:128));Object.assign(Z,{rh:mi([9,35,17],mi([-2,42,15],[20,36,7],v),u),lh:mi([9,30,-15],mi([12,40,-9],[14,38,-7],v),u),wd:mi([.06,1,.05],[1,-.08,-.03],u),c:mix(-.14*u,.2,v),n:.05*v+.01*sin(k*1.5)*v,d:[1,-.1,0],m:.2+.7*v,ks:mix(27,16,u),kq:38,kt:1+2*u,w:.4+.5*v});if(k>(p.wut?152:114)){const s=st(k,p.wut?152:114,p.wut?168:130);Z.rh=mi(Z.rh,[9,35,17],s);Z.wd=mi(Z.wd,[.06,1,.05],s)}r=.3}
  else if(a==='a2'){const u=st(k,0,26)*(1-st(k,72,90)),v=st(k,32,50)*(1-st(k,72,90));Object.assign(Z,{rh:mi([9,35,17],[8,mix(28,54,v),20],u),lh:mi([9,30,-15],[12,mix(20,56,v),-17],u),c:mix(.4*u,-.3,v),d:[1,mix(-.5*u,.3,v),0],y:4+10*v,m:.2+.8*v,w:v,ks:27+14*v,kq:mix(46,20,u),kt:1+3*u});zit=v*.5;r=.24}
  else if(a==='a3'){const u=st(k,0,22),v=ab(z01((k-30)/7)),s=st(k,56,74);Object.assign(Z,{rh:mi(mi([9,35,17],[4,56,12],u),[17,26,8],v),lh:mi(mi([9,30,-15],[4,50,-14],u),[14,20,-18],v),wd:[.1*u,1,0],c:mix(-.3*u,.42,v),y:mix(4+11*u,-3,v),d:[1,mix(.1,-.5,v),0],m:.2+.6*v,w:v});if(s>0){Z.c*=1-s;Z.y=mix(Z.y,4,s);Z.rh=mi(Z.rh,[9,35,17],s);Z.lh=mi(Z.lh,[9,30,-15],s)}r=v>0&&!s?.6:.24}
  else if(a==='a4'){const u=st(k,0,20)*(1-st(k,84,100)),j=(k-26)%12,v=k>=26&&k<86?max(0,1-j/8):0;Object.assign(Z,{lh:mi([9,30,-15],[mix(6,20,v),44,-10],u),rh:mi([9,35,17],[6,42,20],u),c:-.1*u+.16*v,m:.2+.7*v,ks:mix(27,18,u),kq:mix(46,60,u),kt:1+3*u,g:-.2*u});r=.36}
  else if(a==='a5'){const N=p.wut?3:2,j=k%52,on=k<52*N,u=on?st(j,2,30):0,v=on?ab(z01((j-38)/8)):0,re=Math.floor(k/52)%2?-1:1;Object.assign(Z,{rh:mi([9,35,17],mi([-4,46,24],[22,28,-10],v),u),lh:mi([9,30,-15],[4,44,-20],u),wd:mi([.06,1,.05],mi([-.5,1,.5],[.9,.25,-.8],v),u),g:re*(-.5*u+1.1*v)*(on?1:0),c:-.16*u+.4*v,y:4+9*u-7*v,m:.3+.7*v,w:.4+.6*u,ks:27+15*u,kt:2});r=v>0?.55:.25}
  else if(a==='ko'){const u=st(k,0,42),v=ab(z01((k-46)/20)),s=st(k,94,128),q=1-v;Object.assign(Z,{g:.6*sin(k*.35)*q,r:.24*sin(k*.5)*q+.3*v,n:.5*v,y:mix(4+12*u,-14,v)-46*s,rh:mi([3,52,22],[20,18,20],v),lh:mi([3,52,-24],[20,14,-14],v),wd:mi([.3,1,.4],[1,.12,.6],v),c:mix(-.4,.5,v),d:[1,mix(.8,-.6,v),0],m:1,w:mix(1,.3,v),ks:mix(27+20*u,60,v),kq:mix(46,4,v),kt:3*q});zit=q;r=.34}
  else if(a==='lauf')Object.assign(Z,{n:klemm(x.vf*.15,-.18,.24),y:5+2*sin(tk*.12),w:.1,rh:[9,36,17]});
  const B=folgt(x,Z,r),R=rot(B.g,B.n,B.r+zit*.03*sin(k*1.9)),se=wurzel(x,R,[0,B.y,0]),hp=[0,30,0],Rh=rot(0,B.c*.35,0);se(HIP,Rh,hp);const Rc=rot(0,B.c,0),cb=add(hp,ap(Rh,[0,8.4,0]));se(CH,Rc,cb);
  const ko=add(cb,ap(Rc,[1.4,15.6,0])),d=nrm(B.d),Zk=nrm(crs(d,[0,1,0])),Yk=crs(Zk,d),Fk=[d,Yk,Zk];se(HD,Fk,ko);se(ZUS,mm(Fk,rot(0,.55*B.m,0)),add(ko,ap(Fk,[.4,-2.6-1.6*B.m,0])));
  const dy=cb[1]-38.4;for(const[o,s,h]of[[UAR,1,B.rh],[UAL,-1,B.lh]]){const e=bein2(se,o,add(cb,ap(Rc,[0,10.4,s*10])),[h[0],h[1]+dy,h[2]],12,12,[-.5,-.8,s*.8]);if(s>0){const Y=nrm(B.wd),Zw=nrm(quer([0,0,1],Y)),Xw=crs(Y,Zw);se(WPN,[Xw,Y,Zw],add(e,mul(Xw,1.6)));se(o+2,rahmen([1,.1,-.2],[0,1,0]),e)}else se(o+2,rahmen(mi([.7,.5,0],[.5,1,-.2],z01((h[1]-34)/16)),[-.6,.5,0]),e)}
  // Robe und Umhang schleppen nach, die Schaedel kreisen
  const vf=x.vf*5,vs=x.vs*5;RO.forEach((b,i)=>{const w=i/7*TAU+.45,c=cos(w),n=sin(w),t=tk*.07+i*1.4,o=[c*8.4,25,n*8.8],q=12+8*B.w;kette(se,[o,[c*(q+sin(t))-vf*.4,16,n*(q+sin(t))-vs*.4],[c*(q+3+2*sin(t-1))-vf*1.2,6,n*(q+3+2*sin(t-1))-vs*1.2],[c*(q+4+3*sin(t-2))-vf*2.2,-3-B.w*2,n*(q+4+3*sin(t-2))-vs*2.2]],b,15,[c,0,n])});
  {const o=add(cb,ap(Rc,[-6,11,0])),t=tk*.055;kette(se,[o,add(o,[-7-vf*.3-3*B.w,-12,1.4*sin(t)]),add(o,[-13-vf-7*B.w,-25+2*sin(t-1),2.4*sin(t-1)]),add(o,[-19-vf*1.8-11*B.w,-37+3*sin(t-2),3*sin(t-2)])],[ZUS+2,ZUS+3],17,[-1,0,0])}
  S.kt=(S.kt||0)+(x.dt||0)*.035*B.kt;KN.forEach((b,i)=>{const w=S.kt+i*TAU/3,c=cos(w),n=sin(w),h=B.kq+3*sin(tk*.08+i*2),f=a==='a4'&&k>26+i*24&&k<96?.001:1;se(b,rot(-w-1.57,0,0),[c*B.ks,h,n*B.ks],f,f)})});

 // =====================================================================================
 // SPINNENEI: Kokon aus Seide, darin leuchtet und zappelt es
 // =====================================================================================
 neu('spinnenei',{},function*(C){const P=C.P;an(HIP,2);dreh([[1,5,5],[6,8,8],[12,7.6,7.6],[18,4,4],[20,.4,.4]],{c:hell(P.g),n:9,sh:[.8,1.1]});an(HIP,.6);dreh([[-1,7,7],[2,9.4,9.4],[5,9.4,9.4],[6.6,8.4,8.4]],{c:P.f,n:9,sh:[.7,1],auf:1});dreh([[13.4,7.4,7.4],[17,6,6],[21,2.6,2.6],[25,.7,.7]],{c:P.f,n:9,sh:[.95,1.15],auf:1});
  for(let i=0;i<7;i++){const a=i/7*TAU,L=[];for(let j=0;j<=5;j++){const y=1+j*3.6,r=[8.8,9.6,9.2,8.2,6.6,3.6][j];L.push([cos(a+j*.22)*r,y,sin(a+j*.22)*r])}an(HIP,.8);rohr(L,[1,.95,.9,.9,.8,.5],P.f,4)}for(let i=0;i<5;i++){const a=i/5*TAU+.3;an(HIP,.6);rohr([[cos(a)*8,3,sin(a)*8],[cos(a)*12,.6,sin(a)*12],[cos(a)*17,-.6,sin(a)*17]],[1,.7,.1],P.f,4)}an(HIP);for(let i=0;i<3;i++){const a=i*2.1;kug(cos(a)*5.6,10+i*1.6,sin(a)*5.6,2.4,1.8,2.4,P.tief,{n:5,m:4})}},
 x=>{const{p,tk}=x,a=x.art,k=at0(x),tot=a==='ko',auf1=a==='steigt'?ab(z01(k/14)):1,z=p.ma==='reif'?1:.25,q=tot?max(.02,1-k/8):1,w=sin(tk*(z>.5?.9:.16))*(z>.5?.13:.04);x.setz(HIP,[mul(rot(.3,w,w*.7)[0],q*auf1*(1-.05*sin(tk*.2))),mul(rot(.3,w,w*.7)[1],q*auf1*(1+.07*sin(tk*.2))),mul(rot(.3,w,w*.7)[2],q*auf1*(1-.05*sin(tk*.2)))],[0,0,0])});

 // ---------------------------------------------------------- FARBEN: g Glut, g2 Auge, tief dunkel, f/f2 Seide, Laub oder Robe, a Knochen
 Object.assign(BOSS3.PAL,{
  spinnkoenigin:{haut:'#7a5cae',haut2:'#4c3a80',bauch:'#cfc0e8',m:'#a07ad8',m2:'#33265c',a:'#f2e6c8',z:'#fff6e0',gold:'#ffce4a',g:'#6aff4a',g2:'#e8ff5a',tief:'#1c0a2c',f:'#e6e0f6',f2:'#c05aff'},
  baumriese:{haut:'#9a7e66',haut2:'#54403a',haut3:'#7a6252',bauch:'#b09a78',m:'#7aa04a',m2:'#527a3c',a:'#f0e4c4',z:'#f0e4c4',stein:'#a4a8bc',laub:'#4a7a58',laub2:'#7a4a98',g:'#8aff4a',g2:'#eaff6a',g3:'#4ae05a',tief:'#1a1016',f:'#a05aff',f2:'#b46aff'},
  lichkoenig:{haut:'#f2e8cc',haut2:'#c8b894',bauch:'#3a2a58',m:'#ffd04a',m2:'#b07a30',a:'#a862ff',a2:'#7a3ed0',z:'#fffaf0',g:'#4aff50',g2:'#c8ffca',tief:'#1a1030',f:'#6e44c4',f2:'#4a2e92',holz:'#5a4660'},
  spinnenei:{f:'#ece6fa',g:'#7aff4a',tief:'#2a1240'}});
 Object.assign(BOSS3.WUT,{spinnkoenigin:[{},{g:'#ff4a9a',g2:'#fff07a',f2:'#ff5ac8'}],baumriese:[{},{g:'#d0ff3a',g2:'#fff27a',g3:'#a0f03a'},{g:'#ff9a2a',g2:'#fff0a0',g3:'#ff6a2a',f2:'#ff5a8a'}],lichkoenig:[{},{g:'#ff4a8a',g2:'#ffe0ec',a:'#ff6ab0'}],spinnenei:[{}]});
 Object.assign(BOSS3.GR,{spinnkoenigin:1.22,baumriese:1.1,lichkoenig:1.1,spinnenei:1});
 Object.assign(BOSS3.BALK,{spinnkoenigin:1.1,baumriese:1.1,lichkoenig:.97,spinnenei:.6});
 for(const kd in TWBOSS.NEU)BOSS3.melde(kd);
 BOSS3.melde('spinnenei');
 return{schaedel}})();
