// Fallen Thrones - NEUE 3D-HELDEN, Teil K: Malachars Knechte (Skelett, Knochenritter, Knochenriese). Nur Bild, nie Spielregel
// =====================================================================================
// Schluessel in D/BEW/FIG: skel, knight, giant (wie a.kind in wellen.js). Gezeichnet ueber H3D.ally. Baukasten: helden3d_neu.js (H3N.W)
(()=>{
 if(typeof H3N==='undefined'||!H3N)return;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,Q,add,mul,ap,rot,orte,dr,farb,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},satz=ST=>o=>flach(Object.assign({},ST,o)),AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 const zacke=(a,b,c,r,f,n=5)=>rohr([a,b,c],[r,r*.72,.05],f,n);
 // ---------------------------------------------------------- MASSE
 const art=(p,a)=>p.steigt?'steigt':a;
 D.skel={hh:15,ta:2.2,ha:11.4,kh:13,sh:[9,5.8],bm:5.6,oa:6.8,ua:7.2,hw:2.3,os:7,us:7.2,kn:2,ro:3.2,kl:21,takt:2.5,kk:.86,zier:false,fx:false,art};
 D.knight={hh:16,ta:2.6,ha:13,kh:16,sh:[10,8.2],bm:6.4,oa:7.4,ua:7.6,hw:3.2,os:7.6,us:7.8,kn:2.4,ro:5,kl:32,takt:2.2,kk:.84,zier:false,fx:false,art,tuch:{x:-4.6,y:11,b:6.8,w:1,l:6.2,d:5.6}};
 D.giant={hh:14.6,ta:2.6,ha:12.4,kh:15,sh:[11.6,11],bm:7,oa:9.4,ua:9.8,hw:4.4,os:6.8,us:7,kn:2.6,ro:6,kl:30,takt:1.8,kk:.84,zier:false,fx:false,art};
 // ---------------------------------------------------------- BEWEGUNGEN: gleiche Spuren, je Knecht eigene Haltung
 const bew=(ci,ST,o)=>{const m=satz(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[4,-5,9],L:[4,-5,-9],W:[.6,.6,.3],E:[.8,-.5,0],N:[.6,.1,-.8],A:[-2,0,4,0],B:[2,0,-4,0],s:[1,0,0]},ST)),I=m({}),f=o.f;
  const G0=m({H:[-2.4,-1.4,0],y:[-.6,-.12,0],c:[-.7,-.2,0],n:[.2,.1,0],R:[-3*f,10*f,8*f],L:[8*f,0,-6*f],W:[-.6,.75,.25],E:[.7,.6,0],A:[-6*f,0,o.b+1,0],B:[4*f,0,-o.b-1,0],s:[1.03,0,0]}),
   G1=m({H:[4.4,-3.4,0],y:[.3,.3,0],c:[.5,.4,0],n:[-.3,-.2,0],R:[11.6*f,-4*f,-1],L:[-4*f,-1,-10*f],W:[.82,-.35,-.4],E:[-.3,-.9,0],A:[7*f,0,o.b,0],B:[-7*f,0,-o.b,.5],s:[.93,0,0]}),
   H0=m({H:[-2,-1.6,0],y:[.5,0,0],c:[.8,0,0],R:[0,3*f,-8*f],L:[4*f,-2,-10*f],W:[-.5,.4,-.75],E:[.5,.8,0],A:[4*f,0,o.b,0],B:[-5*f,0,-o.b,0]}),
   H1=m({H:[4,-2.6,0],y:[-.3,.24,0],c:[-.6,.22,0],R:[7*f,1,13*f],L:[6*f,-3,-7*f],W:[.5,.05,.86],E:[-.8,0,.5],A:[-7*f,0,o.b,.4],B:[7*f,0,-o.b,0],s:[.95,0,0]}),
   TR=m({H:[-3,-1.4,0],y:[.2,-.24,.1],c:[.3,-.3,.1],n:[.3,-.4,.1],R:[1,0,13*f],L:[1,2,-13*f],A:[-5*f,0,o.b,.2],B:[2*f,0,-o.b,-.3]}),
   K0=m({H:[-1,2,0],c:[0,-.4,0],n:[0,-.6,0],R:[-2,9*f,12*f],L:[-2,9*f,-12*f],W:[0,.6,.8],s:[1.08,0,0]}),K1=m({H:[0,-o.k,0],y:[.2,.3,.1],c:[.3,1.1,.16],n:[.4,.5,.2],R:[8*f,-2,10*f],L:[6*f,-1,-11*f],W:[.5,-.1,.8],A:[7*f,0,o.b+3,0],B:[4*f,0,-o.b-4,0],s:[.74,0,0]}),
   E0=m({H:[-1,-5,0],c:[.2,.5,0],n:[0,.4,0],R:[4*f,14*f,6*f],L:[6*f,12*f,-7*f],W:[.1,1,.1],s:[.96,0,0]}),E1=m({H:[1,-6,0],y:[0,.3,0],c:[0,.6,.1],n:[0,-.6,0],R:[10*f,0,9*f],L:[11*f,-3*f,-7*f],W:[.5,.8,.2],A:[-5*f,0,o.b+1,.4],B:[6*f,0,-o.b-1,0],s:[.9,0,0]}),
   SI=m({H:[0,1,0],c:[0,-.24,0],n:[0,-.5,0],R:[2,14*f,8*f],L:[6*f,4*f,-10*f],W:[.1,1,.1],s:[1.04,0,0]}),VE=m({H:[-1,-4,0],y:[0,.3,0],c:[0,.5,0],n:[0,.6,0],R:[7*f,-6*f,5*f],L:[6*f,-7*f,-5*f],W:[.6,-.7,.2],s:[.95,0,0]});
  BEW[ci]=(a,p,S,w)=>{const k=p.at,t=w.tk,b=sin(t*o.t),q=p.mv||{s:14,a:3,r:13},e=q.s+q.a+q.r;
   if(a==='steigt'){const u=klemm(k/24,0,1);return plus(spur([[0,E0],[16,plus(E0,{L:[2,1,0],n:[0,-.2,0]})],[25,E1,auf],[30,I]],k),{s:[0,0,-(1-auf(u))*o.h],H:[0,0,.5*sin(k*1.3)*(1-u)],c:[0,0,.1*sin(k*.7)*(1-u)]})}   // graebt sich mit der Waffe voran aus dem Boden
   if(a==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f);return plus(beine(I,S.ph,o.w,o.w*.6,o.b,w),{H:[1,-.5+.6*cos(f*2),0],y:[-.13*c,.08,.04*d],c:[.2*c,.09,-.06*d],n:[0,-.1,.05*d],R:[-1.6*c*f1(o),.6*d,0],L:[2*c*f1(o),.6*d,0]})}
   if(a==='steh'){let Z=plus(I,{H:[0,.35*b,0],c:[0,.04*b,0],R:[0,.4*b,0],L:[0,.5*b,0],n:[.18*sin(t*.021),0,.06*sin(t*.033)]});const i=S.idle%300-190;if(i>0&&i<16)Z[O.n+2]+=.5*sin(i*.2)*(i%4<2?1:.5);return Z}   // Kopf zuckt
   if(a==='light'||a==='special'||a==='ult'){const L=S.nr%2||o.nur?[G0,G1]:[H0,H1];return spur([[0,S.von||I],[q.s-2,L[0],auf],[q.s+.5,L[1],ab],[q.s+5,plus(L[1],{H:[.6,.4,0]}),auf],[e,mi(L[1],I,.6)]],k)}
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko'){return spur([[0,S.von||TR],[5,K0,auf],[14,K1,ab],[17,plus(K1,{s:[.1,0,0]}),auf],[21,K1,ab]],t-S.ko)}   // faellt in sich zusammen
   if(a==='sieg'){const l=sin((t-S.t0)*.5);return plus(spur([[0,I],[12,SI,auf]],t-S.t0),{H:[0,.5*l,0],R:[0,1.2*l,0],n:[0,.06*l,0]})}
   if(a==='verloren')return plus(spur([[0,I],[16,VE,weich]],t-S.t0),{c:[0,.04*b,0]});
   return I}};const f1=o=>o.f;
 bew('skel',{H:[0,-1.6,0],y:[-.24,.16,0],c:[-.16,.32,0],n:[.1,-.12,0],R:[4.4,-6,9.6],L:[9,-1,-6.6],W:[.86,.28,.3],E:[.3,-.9,0],A:[-3.4,0,3.6,0],B:[3.6,0,-3.4,0]},{f:.95,b:3.4,w:7.4,k:10,h:40,t:.07});
 bew('knight',{H:[0,-.6,0],y:[-.36,.04,0],c:[-.14,.06,0],n:[.06,.02,0],R:[4,-4.6,12.4],L:[8,-3.4,-9.4],W:[.3,.9,.3],E:[1,-.3,0],N:[.8,.04,-.6],A:[-4.4,0,5.4,0],B:[4.6,0,-4.6,0]},{f:1.05,b:5,w:7.6,k:11,h:48,t:.05});
 bew('giant',{H:[0,-1.4,0],y:[-.2,.12,0],c:[-.1,.24,0],n:[.06,-.1,0],R:[6,-6,15],L:[7,-8,-14],W:[.3,.86,.36],E:[.5,-.3,.8],A:[-3.6,0,7,0],B:[3.6,0,-6.6,0]},{f:1.2,b:6.6,w:6.6,k:9,h:54,t:.04,nur:1});
 // ---------------------------------------------------------- BAUTEILE
 const C={kn:'#d8ceb0',kn2:'#9c9274',ei:'#343b4c',ei2:'#1d212c',hl:'#76839c',tu:'#1f4032',tu2:'#0f2019',get gl(){return farb(Q.col('#3ddc84'),1.4)}};   // Schwarze Garde: alte Knochen, dunkles Eisen, gruene Glut
 const nacht='#0a0d0c';
 // Schaedel: kantig, offener Kiefer, boese Augenhoehlen. f = Groesse
 const schaedel=(C,o={})=>{const g=o.kiefer??1;an(HD,.08);kug(-.5,7,0,5.3,5.1,4.7,C.kn,{n:12,m:7});kug(3.1,4.1,0,2.5,2.1,3,C.kn,{n:10,m:5,e:.82});for(const s of SEI){kug(3.3,5,s*3.1,1.5,1,1.3,C.kn2,{n:6,m:4});rohr([[5,7.3,s*.5],[4.9,8.7,s*2.6],[2.6,9.5,s*4.7]],[.9,1.15,.5],C.kn,5);rohr([[2,4.4,s*3.6],[1.2,2,s*3.5],[1.6,.2*g,s*2.8]],[.8,.8,.9],C.kn2,4)}
  an(HD);kug(3,1.8,0,2.2,1.9,2.4,nacht,{n:8,m:4});dreh([[-1.4*g,2.5,2.4,2],[.1*g,3,2.8,2.3]],{c:C.kn2,n:9,e:.8});for(let i=-2;i<=2;i++){const z=i*1.02,x=5.5-Math.abs(i)*.34;zacke([x,3,z],[x+.1,2.2,z],[x+.1,Math.abs(i)===1?.9:1.5,z],.5,'#fff6dc',4);zacke([x-.3,-.1*g,z],[x-.2,.6,z],[x-.2,1.2,z],.42,'#f0e4c4',4)}
  for(const s of SEI){an(HD);kug(4.1,6.2,s*2.05,1.25,1.5,1.6,nacht,{n:8,m:5});an(HD,2);orte([5.05,6.2,s*1.95],rot(0,0,s*.45),()=>kug(0,0,0,.5,.55,1.05,C.gl,{n:7,m:4}))}an(HD);dreh([[3.8,.4,.8,5.2],[5.2,.4,.15,5]],{c:nacht,n:4});if(o.riss)rohr([[3.6,11,-1.6],[4.2,9.8,-2.6],[3,9.2,-3.6],[1.6,9.8,-4.4]],[.2,.35,.35,.1],nacht,4)};
 // Rippen und Wirbel. b = Breite, offen = man sieht die Glut im Inneren
 const rippen=(C,b,h,r)=>{an(HIP,.05);kug(0,.4,0,2.6,1.9,b*.62,C.kn2,{n:9,m:4,e:.8});for(const s of SEI)kug(.6,1.2,s*b*.5,2,2,1.3,C.kn,{n:7,m:4});rohr([[-.6,1,0],[-.8,4,0]],[1.3,1.2],C.kn2,6);an(CH,.05);rohr([[-.8,-1,0],[-1.8,h*.5,0],[-1,h+2.4,0]],[1.2,1.3,1.1],C.kn2,6);
  an(CH);kug(-.3,h*.52,0,b*.42,h*.42,b*.62,nacht,{n:9,m:6});
  an(CH,.08);for(let i=0;i<4;i++){const y=h*(.16+.24*i),w=b*(.74+.1*i-(i===3?.06:0)),v=b*(.66+.04*i);for(const s of SEI)rohr([[-1.6,y+1,s*.8],[-1,y+.6,s*w*.86],[v*.5,y-.2,s*w],[v,y-1,s*w*.5],[v+.2,y-1,s*.7]],[r*.8,r,r*1.05,r*.9,r*.6],i%2?C.kn2:C.kn,5)}dreh([[h*.05,.6,.9,b*.74],[h*.95,.8,1.3,b*.72]],{c:C.kn,n:5});for(const s of SEI)rohr([[b*.6,h*.98,s*.6],[.6,h*1.08,s*b],[-.6,h*1.02,s*b*1.2]],[.8,.9,1],C.kn,5)};
 const knochen=(b,l,r,c)=>{an(b,.06);kug(0,0,0,r*1.5,r*1.35,r*1.5,c,{n:7,m:4});dreh([[.4,r*1.1],[l*.45,r*.72],[l-.6,r*1.05]],{c,n:6})};
 const hand=(b,sg,C,r=1)=>{an(b,.06);kug(0,0,0,1.7*r,1.5*r,1.8*r,C.kn2,{n:7,m:4});for(let i=0;i<4;i++)rohr(sg>0?[[1.2*r,(i-1.5)*.9*r,-1.4*r],[2.2*r,(i-1.5)*r,.2],[1.3*r,(i-1.5)*.9*r,1.8*r]]:[[(i-1.5)*1.1*r,.2,.6],[(i-1.5)*1.5*r,.8*r,2.6*r],[(i-1.5)*1.4*r,2.6*r,4.4*r]],[.7*r,.65*r,.12],C.kn,4)};
 const glieder=(C,r,dA=0)=>{for(const[a,f,h,s]of AR){knochen(a,6.6+dA,r,C.kn);knochen(f,7+dA,r*.92,C.kn2);hand(h,s,C,r)}};
 const fuss=(C,r=1)=>{for(const[t,s,f]of BE){knochen(t,7,r*1.15,C.kn);knochen(s,7,r,C.kn2);an(f,.06);dreh([[-2,2.9*r,1.4*r,1.5*r],[-.7,2.5*r,1.5*r,1.2*r],[1,1.1*r,1.1*r,0]],{c:C.kn,n:7});for(const z of[-1,0,1])zacke([3.6*r,-1.3,z*r],[4.8*r,-1.2,z*1.2*r],[5.8*r,-1.9,z*1.3*r],.5*r,C.kn2,4)}};
 // Lappen vorn und zerfetzter Saum
 const lappen=(c,c2,w,l=1)=>{an(TAB);dreh([[-6.2,.3,w*1.06],[.8,.35,w]],{c,n:8,e:.4});an(TAB+1);dreh([[-4*l,.25,w*.98],[.2,.3,w*1.06]],{c:c2,n:8,e:.4});for(const[z,h]of[[-.7,3.6],[0,5.2],[.68,2.8]])dreh([[-4*l-h*l,.05,.05,0,z*w*1.1],[-3.8*l,.22,w*.36,0,z*w]],{c:c2,n:5})};
 // Klinge aus Querstreifen wie bei Malachar: [innen x,y, aussen x,y, halbe Dicke]
 const klinge=(L,c,cs,o=.68)=>{const A=Q.col(c),B=Q.col(cs||c),P=(q,t,z)=>[q[0]+(q[2]-q[0])*t,q[1]+(q[3]-q[1])*t,z];for(const s of SEI)for(const[t0,t1,k,d0,d1]of[[0,o,A,1,.75],[o,1,B,.75,0]]){W.neuesTeil();for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],e=(a[4]+b[4])/2,q=[P(a,t0,s*a[4]*d0),P(a,t1,s*a[4]*d1),P(b,t1,s*b[4]*d1),P(b,t0,s*b[4]*d0)].map(W.tx),m=W.tx([(a[0]+b[2])/2,(a[1]+b[3])/2,-s*40]),f=s>0?k:farb(k,.9);if(e<0)continue;dr(q[0],q[1],q[2],f,f,f,m);dr(q[0],q[2],q[3],f,f,f,m)}}
  W.neuesTeil();for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],q=[P(a,0,a[4]),P(a,0,-a[4]),P(b,0,-b[4]),P(b,0,b[4])].map(W.tx),m=W.tx([(a[2]+b[2])/2,(a[3]+b[3])/2,0]),f=farb(A,.8);dr(q[0],q[1],q[2],f,f,f,m);dr(q[0],q[2],q[3],f,f,f,m)}};
 const schwert=(y0,y1,w,d,c,cs)=>{for(const s of SEI)klinge([[0,y0,s*w,y0,d],[0,y0+(y1-y0)*.5,s*w*.86,y0+(y1-y0)*.5,d*.9],[0,y0+(y1-y0)*.8,s*w*.8,y0+(y1-y0)*.78,d*.75],[0,y1,s*.05,y1-.1,.06]],c,cs,.6)};
 const griff=(C,a,b,c)=>{an(WPN);dreh([[a,.95],[b,1.05]],{c:c||'#3a2a20',n:7});for(let y=a+1.4;y<b-.6;y+=2)dreh([[y-.35,1.25],[y+.35,1.25]],{c:C.ei2,n:6})};
 const totenkopf=(C,x,y,z,r,g)=>{const K=W.K;W.GL=.1;kug(x,y,z,r*.85,r,r*.92,C.kn,{n:8,m:5});kug(x+r*.35,y-r*.85,z,r*.62,r*.5,r*.62,C.kn2,{n:6,m:3,e:.7});for(const s of SEI){W.GL=g?2:0;kug(x+r*.68,y-.02*r,z+s*r*.38,r*.28,r*.34,r*.28,g?C.gl:nacht,{n:5,m:3})}W.K=K;W.GL=0};

 // ============================================================ SKELETT: gebueckt, zerlumpt, schnell
 FIG.skel=()=>{rippen(C,4.7,9.4,.62);glieder(C,1.02);fuss(C);
  lappen(C.tu,C.tu2,2.8);an(HIP);dreh([[.2,3.1,3.9],[1.8,3,3.7]],{c:'#4a3222',n:10,auf:1});
   // Zerbeulte Eisenkappe, eine Schulterplatte, schartiges Schwert
   schaedel(C,{riss:1});an(HD,.9);dreh([[8.2,5.6,5.2,-.5],[10.6,5.1,4.8,-.5],[12.6,3,2.8,-.5],[13.6,.3,.3,-.5]],{c:C.ei,n:11});dreh([[7.7,5.9,5.5,-.5],[8.9,5.9,5.5,-.5]],{c:C.hl,n:11,auf:1});rohr([[4.9,8.8,0],[5.7,6.8,0],[5.9,5,0]],[.8,.7,.3],C.hl,5);
   an(UAR,.9);kug(.2,-.2,0,3.6,2.8,3.6,C.ei,{n:9,m:5});dreh([[1.2,3.8,3.8],[2.2,3.8,3.8]],{c:C.hl,n:9,auf:1});zacke([0,-2,.6],[.2,-4.4,1.6],[.4,-6.4,2.4],.9,C.hl);
   an(CH);dreh([[8.2,5,6,-.8],[10.4,4.4,5.4,-1],[11.8,3.2,4,-1]],{c:C.tu,n:10,auf:1,sh:[.75,1.1]});griff(C,-4,2.6);an(WPN,1);rohr([[-3.6,2.6,0],[3.8,3.2,0]],[.8,.7],C.ei,5);klinge([[-1.5,3.4,1.7,3.4,.6],[-1.4,9,1.4,9.4,.55],[-1.3,12.6,2,12,.5],[-1.2,17,1.2,17.8,.45],[-.8,21,1.6,20.4,.35],[.2,25,.4,24.8,.05]],'#7d7a78','#b8a89c')
};

 // ============================================================ KNOCHENRITTER: gross, voll geruestet, Schild und Umhang
 FIG.knight=()=>{const pl=C.ei,ra=C.hl;rippen(C,5.6,10.6,.72);glieder(C,1.15,.8);fuss(C,1.12);
  lappen(C.tu,C.tu2,3.6,1.2);an(HIP,.4);dreh([[-.4,4.4,5.4],[2,4.2,5.1]],{c:C.ei2,n:12,auf:1});an(HIP);totenkopf(C,4.5,.7,0,1.9,0);
  // Huftplatten, Beinschienen, Eisenschuhe
  for(const[t,s,f,q]of BE){an(t,.9);dreh([[-1,3.6,3.7],[3,3.7,3.7],[6.4,2.7,2.7]],{c:pl,n:9,a0:q>0?-2.2:-.5,a1:q>0?.5:2.2});an(s,1);kug(.8,0,0,2.5,2.4,2.5,ra,{n:8,m:4});zacke([2.6,0,0],[4.2,-.8,0],[5.4,-2.6,0],.9,ra);an(s,.9);dreh([[1.2,2.5],[3.6,3],[7.4,2.4]],{c:pl,n:9});an(f,.9);dreh([[-2.4,4.6,2.8,1.8],[-1.4,4.6,2.9,1.7],[.6,2.8,2.6,.6],[2.4,2.3,2.2,0]],{c:pl,n:9,e:.85});zacke([5.4,-1.6,0],[7,-1.6,0],[8.4,-.8,0],1.1,ra)}
  for(const[,f,h,q]of AR){an(f,.9);kug(.2,0,0,2.4,2.2,2.4,ra,{n:8,m:4});dreh([[1.4,2.1],[4.4,3],[7.2,2.3]],{c:pl,n:9});dreh([[6.6,2.8],[7.8,3]],{c:ra,n:9});for(const y of[3,5])zacke([-2,y,q*.6],[-4,y-.8,q],[-5.4,y-2.6,q*1.2],.8,ra,4)}
  const RU=[[2.4,5.1,6],[6,6.2,7.4],[9.4,6,7.6],[11.6,4,5.6]];
  an(CH,.95);dreh(RU,{c:C.ei,n:14,e:.9});dreh([[-1.2,4.4,5.3],[2.8,5,5.9]],{c:C.ei2,n:14,e:.9});for(const s of SEI)for(let i=0;i<3;i++)rohr([[6.5-i*.3,8.8-i*2.2,s*1],[6-i*.3,8-i*2.2,s*3.8],[3.6,8.6-i*2.2,s*6.6]],[.55,.7,.2],C.hl,5);an(CH);totenkopf(C,6.6,9.4,0,1.7,1);an(CH,1);dreh([[11,5.2,6.6,-.4],[13.6,5,6,-.6]],{c:C.hl,n:12,auf:1});
   for(const[a,,,q]of AR){an(a,1);kug(.2,.2,q*.5,5,4.2,5,C.ei,{n:11,m:6});dreh([[1.6,5.2,5.2,.2,q*.5],[2.8,5.4,5.4,.2,q*.5]],{c:C.hl,n:11,auf:1});dreh([[2.8,4.4],[5.2,4]],{c:C.ei2,n:10});for(const[x,h]of[[-2.4,4.6],[.4,7],[3,4.2]])zacke([x,-2.6,q*1.4],[x*1.2,-2.6-h*.5,q*2.4],[x*1.4,-2.4-h,q*3.6],1.2,C.hl)}
   // Geschlossener Helm mit Hoernern, gluehender Schlitz, Zaehne als Gitter
   an(HD,.95);dreh([[-1.4,4.6,4.4,.2],[1.4,6.2,5.5,.3],[6,6.5,5.8,.1],[10,6.1,5.6,-.2],[12.6,4,3.8,-.5],[14.2,.4,.4,-.8]],{c:C.ei,n:14,e:.9});an(HD);for(const s of SEI)dreh([[5.6,6.5,5.9,.3],[6.6,6.6,6,.3],[7.5,6.5,5.9,.3]],{c:nacht,n:6,a0:s>0?.08:-1,a1:s>0?1:-.08,e:.9});an(HD,2);for(const s of SEI)orte([6.3,6.5,s*2.2],rot(-s*.35,0,s*.42),()=>kug(0,0,0,.5,.6,1.3,C.gl,{n:7,m:4}));
   an(HD,1);rohr([[6.9,9.4,0],[7.3,6.4,0],[7.2,2.6,0]],[.9,.95,.3],C.hl,5);for(const s of SEI){rohr([[6.6,8.7,s*.6],[5.4,9.6,s*4],[.6,10.4,s*6]],[.8,.9,.5],C.hl,5);for(let i=0;i<2;i++)rohr([[6.4-i*.8,3.8,s*(1.5+i*1.5)],[6-i*.8,.4,s*(1.4+i*1.4)]],[.35,.3],nacht,4);rohr([[-.4,9.6,s*4.8],[-1.2,11.4,s*8.2],[.8,15.4,s*10.6],[4.2,19.4,s*10]],[2.2,1.9,1.3,.06],C.kn2,7)}
   // Breites Schwert mit gluehender Rune, Drachenschild mit Schaedel
   griff(C,-7,2.4);an(WPN,1);kug(0,-8,0,1.8,1.8,1.8,C.hl,{n:7,m:4});rohr([[-6.6,5,0],[-3,2.6,0],[3,2.6,0],[6.6,5,0]],[.1,1.3,1.3,.1],C.hl,6);schwert(3.4,37,2.9,.9,'#4c5568','#c4d0e2');an(WPN,2);for(const z of SEI)rohr([[0,6,z*.9],[0,17,z*.85],[0,27,z*.7]],[.3,.5,.1],C.gl,4);
   const sh=[[12,.6],[9,6.4],[2,7.6],[-6,5.6],[-12,2.4],[-16,.1]];an(SHD,.9);W.neuesTeil();schild(sh,C.ei,C.ei2,2.4);rand(sh,C.hl,2.4,.9);an(SHD);orte([0,1.4,3],rot(-1.5708,0,0),()=>totenkopf(C,0,0,0,3.6,1))
  W.umhang(C.tu,C.tu2,C.tu2)};
 // Gewoelbter Schild: sh = [[y, halbe Breite]] von oben nach unten
 const sZ=(x,g)=>g-x*x*.036;
 function schild(sh,c,c2,g){const n=6;for(const[d,k]of[[0,Q.col(c)],[-1.2,Q.col(c2)]]){W.neuesTeil();for(let j=0;j<sh.length-1;j++)for(let i=0;i<n;i++){const u=i/n*2-1,v=(i+1)/n*2-1,[y,w]=sh[j],[Y,X]=sh[j+1],p=(y,w,u)=>W.tx([w*u,y,sZ(w*u,g)+d]),m=W.tx([0,(y+Y)/2,d<0?9:-30]),f=farb(k,1.12-.06*j);dr(p(y,w,u),p(y,w,v),p(Y,X,v),f,f,f,m);dr(p(y,w,u),p(Y,X,v),p(Y,X,u),f,f,f,m)}}}
 function rand(sh,c,g,r){const P=[];for(const[y,w]of sh)P.push([w,y,sZ(w,g)-.4]);for(const[y,w]of sh.slice().reverse())P.push([-w,y,sZ(w,g)-.4]);P.push(P[0]);rohr(P,r,c,5)}

 // ============================================================ KNOCHENRIESE: breit, schwer, zweischneidige Axt
 FIG.giant=()=>{rippen(C,8.2,13,1.15);glieder(C,1.75,2.6);fuss(C,1.6);lappen(C.tu,C.tu2,4.8);an(HIP,.4);dreh([[-.4,5.6,7],[2.4,5.4,6.6]],{c:C.ei2,n:12,auf:1});an(HIP);for(const z of[-4,0,4])totenkopf(C,5.6-Math.abs(z)*.25,.4,z,1.7,0);
  for(const[,f,,q]of AR){an(f,.9);dreh([[2.4,3],[8.4,3.5]],{c:C.ei,n:9});for(const y of[3,7.8])dreh([[y-.6,3.6],[y+.6,3.7]],{c:C.hl,n:9})}
  an(CH,.9);dreh([[8,8.6,10.4,-.6],[12.4,7,8.6,-.8],[14.4,4.4,5.6,-.8]],{c:C.ei,n:13,auf:1});for(const s of SEI)rohr([[7,11,s*5],[8.6,5,0],[7,0,-s*5]],[.9,1,.8],'#59606c',5);for(const[a,,,q]of AR){an(a,1);kug(0,-.4,q*.6,6.8,5.4,6.8,C.ei,{n:11,m:6});dreh([[1.6,7,7,0,q*.6],[3.2,7.2,7.2,0,q*.6]],{c:C.hl,n:11,auf:1});for(const[x,h]of[[-3.4,5],[0,8],[3.4,5]])zacke([x,-4,q*2],[x*1.2,-4-h*.5,q*3.4],[x*1.4,-4-h,q*4.8],1.7,C.hl)}
   schaedel(C,{kiefer:1.5});an(HD,.95);dreh([[7.6,6.2,5.8,-.4],[10.4,5.8,5.4,-.5],[13,3.4,3.2,-.6],[14,.3,.3,-.6]],{c:C.ei,n:12});dreh([[7,6.5,6.1,-.4],[8.4,6.5,6.1,-.4]],{c:C.hl,n:12,auf:1});for(const s of SEI)rohr([[-.4,10,s*5],[-.8,11.6,s*9],[1.6,16,s*11.4],[5.4,19,s*10]],[2.3,2.1,1.4,.06],C.kn2,7)
  an(WPN);dreh([[-14,1.2],[30,1.3]],{c:'#4a3426',n:7});an(WPN,1);for(const y of[-13,-3,8,16])dreh([[y-.8,1.8],[y+.8,1.8]],{c:C.hl,n:7});zacke([0,29,0],[0,33,0],[0,38,0],1.6,C.hl);for(const s of SEI)klinge([[s*1,18.6,s*9.6,12.6,.9],[s*1,21,s*12.2,18,1.5],[s*1,24.4,s*12.8,24.4,1.6],[s*1,27.8,s*12.2,30.8,1.5],[s*1,30.2,s*9.6,36,.9]],'#4c5568','#c8d4e6',.72);an(WPN);for(const z of SEI)orte([0,24.4,z*1.2],rot(-z*1.5708,0,0),()=>totenkopf(C,0,0,0,2.6,1));
   };
 W.neu('skel');W.neu('knight');W.neu('giant')})();
