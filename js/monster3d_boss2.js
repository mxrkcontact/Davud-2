// Fallen Thrones - SURVIVAL: Figuren der starken Bosse (ABGRUNDSCHLANGE, LAVADRACHE, TIEFENKOENIGIN, SCHMIEDEKOLOSS). Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten H3N.W wie monster3d_magma.js, aber mit eigenen Skeletten: BEW liefert nur eine leere Pose, zusatz(x) setzt alle Knochen selbst.
// Regel fuer alle Glieder: Knochen zeigt mit Y nach vorn (vom Koerper weg), X ist Ruecken oder Oberseite, Z die Seite. Figur blickt nach +x, y ist oben, z rechts.
// Haltung aus act, ma, at und hp (alles im Schnappschuss, Gaeste sehen dasselbe). Bruch: ab 2/3 und 1/3 Leben andere Form (br), Wut faerbt die Glut (wu).
const BOSS3=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined'||typeof BOSS2==='undefined'||!BOSS2)return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,ZUS,Q,add,sub,mul,dot,nrm,quer,crs,ap,mm,rot,orte,dr,dreh,kug,rohr,flach,klemm,auf,ab,weich,D,BEW,FIG,mix}=W,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},hell=c=>Q.hot(c,1.4),z01=v=>klemm(v,0,1),len=v=>Math.hypot(v[0],v[1],v[2]),mi=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),st=(k,a,b)=>weich(z01((k-a)/(b-a)));
 // ---------------------------------------------------------- HELFER
 // rahmen: Y nach vorn, X so nah wie moeglich an oben
 const rahmen=(Y,h)=>{Y=nrm(Y);let X=quer(h,Y);if(!(len(X)>.5))X=quer([-Y[1]||.1,Y[0]||.1,.1],Y);return[X,Y,crs(X,Y)]};
 // Wurzel: verschiebt und dreht das ganze Tier (Fliegen, Kippen). st setzt einen Knochen darin, f Laenge, g Dicke
 const wurzel=(x,R,o)=>(i,F,P,f=1,g=1)=>{const M=F.map(v=>ap(R,v));x.setz(i,[mul(M[0],g),mul(M[1],f),mul(M[2],g)],add(o,ap(R,P)))};
 // Kette durch Stuetzpunkte L (Catmull-Rom), gleich lange Glieder. b Knochen, l gebaute Laenge je Glied. Gibt Ende und Richtung zurueck
 const kette=(se,L,b,l,oben=[0,1,0],dick)=>{const n=L.length,P=[],m=8,A=[0];for(let i=0;i<n-1;i++){const a=L[max(0,i-1)],c=L[i],d=L[i+1],e=L[min(n-1,i+2)];for(let j=0;j<m;j++){const t=j/m,q=t*t,w=q*t;P.push([0,1,2].map(k=>.5*(2*c[k]+(d[k]-a[k])*t+(2*a[k]-5*c[k]+4*d[k]-e[k])*q+(3*c[k]-a[k]-3*d[k]+e[k])*w)))}}P.push(L[n-1]);
  for(let i=1;i<P.length;i++)A.push(A[i-1]+len(sub(P[i],P[i-1])));const T=A[A.length-1]||1,N=b.length,O=[];let j=0;for(let i=0;i<=N;i++){const s=T*i/N;while(j<A.length-2&&A[j+1]<s)j++;const u=(s-A[j])/((A[j+1]-A[j])||1);O.push(mi(P[j],P[j+1],z01(u)))}
  let h=oben,F=null;for(let i=0;i<N;i++){const d=sub(O[i+1],O[i]);F=rahmen(len(d)<.01?[1,0,0]:d,h);h=F[0];se(b[i],F,O[i],klemm(len(d)/l,.4,2.4),dick?dick(i/N):1)}return{e:O[N],F,O}};
 const bein2=(se,i,a,t,l1,l2,h)=>{let d=sub(t,a),l=len(d);const mx=(l1+l2)*.995;if(l>mx){d=mul(d,mx/l);l=mx}if(l<.5)l=.5;const u=mul(d,1/l),c=(l1*l1-l2*l2+l*l)/(2*l),k=Math.sqrt(max(0,l1*l1-c*c)),q=quer(h,u),e=add(a,add(mul(u,c),mul(q,k))),z=add(a,d);se(i,rahmen(sub(e,a),h),a);se(i+1,rahmen(sub(z,e),h),e);return z};
 // Weich hinterher: jede Zahl der Haltung naehert sich ihrem Ziel. r = Anteil je Schritt
 const folgt=(x,Z,r)=>{const S=x.S;if(!S.bq){S.bq=Object.assign({},Z);for(const k in Z)if(Array.isArray(Z[k]))S.bq[k]=Z[k].slice();return S.bq}const q=1-Math.pow(1-r,x.dt||0),B=S.bq;for(const k in Z){const z=Z[k];if(Array.isArray(z)){if(!B[k]||B[k].length!==z.length)B[k]=z.slice();else for(let i=0;i<z.length;i++)B[k][i]+=(z[i]-B[k][i])*q}else if(B[k]===undefined)B[k]=z;else B[k]+=(z-B[k])*q}return B};
 // Haut zwischen zwei Linien (Flossen, Fluegel)
 const haut=(A,B,c,c2)=>{const a=Q.col(c),b=Q.col(c2||c);for(let i=0;i<A.length-1;i++){dr(A[i],A[i+1],B[i+1],a,a,b);dr(A[i],B[i+1],B[i],a,b,b)}};
 const zahn=(A,E,r,c,n=4)=>rohr([A,E],[r,.05],c,n),horn=(L,R,c,n=6)=>rohr(L,R,c,n),bogenL=(a,b,c,n)=>{const O=[];for(let i=0;i<=n;i++){const t=i/n;O.push([0,1,2].map(k=>(1-t)*(1-t)*a[k]+2*t*(1-t)*b[k]+t*t*c[k]))}return O};
 const riss=(L,c,r=.5)=>rohr(L,L.map((_,i)=>i&&i<L.length-1?r:r*.4),hell(c),3);
 const at0=x=>x.p.at|0,LEER=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[4,-6,8],L:[4,-6,-8],W:[.3,.9,.2],E:[1,0,0],N:[1,0,0],A:[0,0,4,0],B:[0,0,-4,0],s:[1,0,0]}),art=(p,a)=>p.steigt?'steigt':a==='ko'?'ko':p.ma||a;
 const neu=(kd,m,fig,zus)=>{D[kd]=Object.assign({hh:12,ta:2,ha:15,kh:20,sh:[11,13],bm:7,oa:10,ua:11,hw:6,os:6,us:6,kn:2.6,ro:5,kl:4,takt:1.4,kk:1,zier:false,fx:false,art,zusatz:zus},m);BEW[kd]=()=>LEER;FIG[kd]=fig};
 // Zeichen des Bosses in der Naehe (Ziel des Bisses): Abstand in Figurmassen
 const fern=(a,t,k)=>{let b=null;for(const q of Wv.proj)if(q.t===t&&q.vy===0&&Math.hypot(q.x-a.x,(q.y-a.y)*1.25)<125&&(!b||q.age<b.age))b=q;return b?Math.hypot(b.x-a.x,(b.y-a.y)*1.25)/k:0};

 // =====================================================================================
 // ABGRUNDSCHLANGE: sechzehn Glieder, die Haelfte steckt im Boden. Nackenschild wie ein Segel, Korallenhoerner, gluehende Flanken
 // =====================================================================================
 const SG=[TAB,TAB+1,FTL,SHL,THL,FTR,SHR,THR,HAL,FAL,UAL,HAR,FAR,UAR,HIP,CH],SL=8.4,SK=1.36,SR=u=>u<.5?mix(1.6,8.4,Math.pow(u*2,.7)):mix(8.4,5.9,(u-.5)*2);
 neu('schlange',{},C=>{const P=C.P,br=C.br,G=hell(P.g);
  SG.forEach((b,i)=>{const u=i/16,v=(i+1)/16,a=SR(u),c=SR(v),m=(a+c)/2*1.07,w=br>0&&(i===6||i===11||i===14)||br>1&&(i===4||i===9||i===13);
   an(b,.2);rohr([[0,-1.6,0],[0,SL*.45,0],[0,SL+1.4,0]],[a*.96,m,c*.94],i%2?P.haut:P.haut2,8);
   an(b,.1);rohr([[-a*.36,-1,0],[-c*.36,SL+1,0]],[a*.8,c*.8],P.bauch,7);
   if(w){an(b,2);kug(m*.55,SL*.5,m*.5*(i%2?1:-1),m*.52,SL*.42,m*.52,G,{n:7,m:4});an(b,.1);for(const s of[-1,1])zahn([m*.7,SL*.5+s*3,m*.7*(i%2?1:-1)],[m*1.25,SL*.5+s*4.4,m*.9*(i%2?1:-1)],1.3,P.m2,4)}
   else{an(b,.5);dreh([[.4,m*.5,m*.72,m*.5],[SL*.55,m*.62,m*.84,m*.54],[SL*1.02,m*.3,m*.5,m*.66]],{c:P.m,n:5,sh:[.72,1.15]})}
   if(i>1&&i%2){an(b,2);for(const s of SEI)if(!(w&&s===(i%2?1:-1)))kug(m*.1,SL*.5,s*m*.97,1.1+m*.06,1.9+m*.08,.8,G,{n:5,m:3})}
   const h=(4+7*sin(u*PI))*(w?.35:1);an(b,.3);zahn([m*.9,1,0],[m+h,-3.4,0],1.1,P.a,4);an(b,0);haut([[m*.8,.6,0],[m+h*.92,-3,0]],[[m*.8,SL+1,0],[m+h*.5,SL-2.6,0]],P.f,P.f2)});
  // Schwanzflosse
  an(ZUS+3,.2);for(const s of SEI){haut(bogenL([1,1,0],[5*s,-5,0],[13*s,-12,0],3),[[0,-1,0],[1.6*s,-5,0],[3*s,-7,0],[13*s,-12,0]],P.f,P.f2);zahn([0,1,0],[13.4*s,-12.6,0],1,P.a,4)}
  // Kopf
  an(HD,.25);dreh([[-5,6,6.6,1],[2,8,9.6,2.6],[9,7,8.6,3],[17,4.6,6.2,2.2],[24,3.2,4.6,1.4],[27.5,1.2,2.2,.8]],{c:P.haut,n:11,e:.86,sh:[.86,1.1]});
  an(HD,.5);dreh([[-4,3,4.4,6.6],[4,3.2,5,8.6],[12,2.4,3.4,7.8],[21,1.3,2,5],[25.5,.4,.9,3.4]],{c:P.m,n:7,sh:[.8,1.15]});
  an(HD,2);kug(-1,11,0,2.2,11,5.6,hell(P.tief),{n:8,m:4});
  for(const s of SEI){an(HD,.4);horn([[6.4,13.4,s*4.4],[7.6,8.6,s*7.6],[6.6,3,s*8.8]],[.9,1.9,.8],P.a,5);an(HD,2);kug(5,10,s*7.3,1.7,2.7,1.5,hell(P.g2),{n:8,m:5});an(HD);kug(5.1,11,s*8.5,1.3,.6,.5,'#10061c',{n:5,m:4});an(HD,2);kug(4.4,23.6,s*2.8,.7,1,.6,G,{n:5,m:3});
   an(HD,.4);for(let i=0;i<5;i++){const y=9+i*3.7,w=6.8-i*.9;zahn([-1,y,s*w],[-6.4+i*.35,y+1,s*w*.94],1.15-.06*i,P.z,4)}zahn([-.4,25.6,s*1.6],[-6.6,26.4,s*1.4],1.2,P.z,4);
   // Korallenhorn: bricht bei wenig Leben ab
   const kurz=br>1&&s>0||br>0&&s<0&&0;horn(kurz?[[7,1,s*4],[11,-4,s*7]]:[[7,1,s*4],[12,-5,s*8],[15,-14,s*9.6],[21,-23,s*8]],kurz?[2.8,2.2]:[2.8,2.3,1.6,.05],P.a,6);
   if(kurz){an(HD,2);kug(11.2,-4.3,s*7.2,1.9,1.4,1.9,G,{n:6,m:3})}else{zahn([12.6,-7,s*8.4],[19,-8,s*13],1.4,P.a,4);zahn([15.4,-15,s*9.6],[22,-14.6,s*13],1.1,P.a,4)}}
  an(HD,.3);for(let i=0;i<3;i++)zahn([9.6-i*.3,8-i*5.4,0],[15.6-i*.6,1.6-i*6.4,0],1.5,P.a,4);
  // Unterkiefer
  an(ZUS,.2);dreh([[-2,2.6,6.4,-1.4],[6,2.8,6.8,-1.8],[15,2.2,4.9,-1.4],[22,1.5,3.1,-1],[24.6,.4,1,-.6]],{c:P.haut2,n:9,sh:[.84,1.05]});an(ZUS,.1);dreh([[-1,1.4,4.6,-3.2],[8,1.6,5,-3.8],[18,1,3,-2.6]],{c:P.bauch,n:7});an(ZUS,2);kug(.6,10,0,.7,9,3.4,hell(P.tief),{n:7,m:4});
  an(ZUS,.4);for(const s of SEI){for(let i=0;i<4;i++){const y=8+i*3.8,w=5.9-i*.9;zahn([.4,y,s*w],[5+i*.2,y+.8,s*w*.95],1.05-.06*i,P.z,4)}zahn([-3,4,s*5],[-9,-1,s*7.4],1.3,P.a,4)}
  // Nackensegel: je Seite vier Strahlen mit Haut dazwischen. Seite s liegt auf +Z*s
  SEI.forEach((s,j)=>{const b=ZUS+1+j,n=br>1?3:4,E=[];for(let i=0;i<5;i++){const w=-1+i*.62,l=(i===2?25:i===1||i===3?22:16)*(br>0&&i===(s>0?1:3)?.55:1);E.push([sin(w)*l,-3-3*cos(w*.8),s*cos(w)*l])}E.forEach((e,i)=>{an(b,.4);horn([[0,0,0],mul(e,.55),e],[1.4,1,.05],P.a,4);if(i<4&&!(br>1&&i===1)){const f=E[i+1],m=mul(add(e,f),.43);an(b,.1);haut([[0,.4,0],mul(e,.5),mul(e,.94)],[[0,.4,0],mul(m,.62),m],P.f,P.f2);haut([[0,.4,0],mul(m,.62),m],[[0,.4,0],mul(f,.5),mul(f,.94)],P.f,P.f2);an(b,2);kug(...mul(m,.6),1.2,.8,1.2,G,{n:5,m:3})}})})},
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),w=p.wut|0,s1=sin(tk*.045),s2=sin(tk*.031+1);
  // Haltung: Stuetzpunkte Schwanz -> Nacken, h Kopfort, d Blickrichtung, m Maul, s Segel, y Tiefe
  const wo=(h,o={})=>({L:[[-66,-14,14+s2*5],[-52,12+s1*2,10],[-38,-9,2],[-26,-13,-9],[-13,-4,-10+s2*2],[-8,13,-3+s1*2],[-9+h[0]*.12,h[1]*.66,h[2]*.4],h].flat(),d:o.d||[1,-.08,0],m:o.m??.12,s:o.s??.55,y:o.y||0,z:o.z||0});
  let Z,r=.16,flat=null;
  if(a==='steigt'){const u=st(k,8,40);Z=wo([4+3*sin(k*.4)*(1-u),50,5*sin(k*.3)*(1-u)],{y:-86*(1-u),d:[.5+.5*u,1-u,0],m:.2,s:.2});r=.5}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,12),v=st(k,12,20)*(1-st(k,42,54));Z=wo(mi([4,52,0],v?[20,46,sin(k*1.7)*1.6]:[-8,56,0],v||u),{m:.1+.95*v,s:.4+.7*v,d:[1,.1+.12*sin(k*1.5)*v,0]});r=.3}
  else if(a==='a1'||a==='a1b'){const L=clampL(fern(p,'a_mbk',SK)||S.fz||44);S.fz=L;const f=(n,q)=>{const v=ab(z01((n-q+6)/6))*(1-st(n,q+12,q+30)),u=st(n,q-32,q-10);return mi(mi([10,49,0],[-14,56,3],u),[L-14,12,0],v).concat(v,u)},b=a==='a1b'&&k>48,F=f(k,b?74:34),v=F[3];Z=wo(F.slice(0,3),{m:.25+.75*F[4]*(1-v*.8),s:.6+.5*F[4],d:mi([1,-.1-.3*F[4],0],[.8,-.62,0],v)});if(v>.02){const N=wo([L-14,12,0]).L,M=Z.L;for(let i=15;i<21;i++)M[i]=mix(M[i],[-4,24,0,mix(6,L*.5,.5),32,0][i-15],v)}r=v>.02?.62:.2}
  else if(a==='a2'){const u=st(k,0,26),v=st(k,42,47)*(1-st(k,82,92));Z=wo(mi([4,50,0],mi([-12,52,0],[13,25,0],st(k,30,45)*(1-st(k,84,98))),u),{m:.2+.4*u+.5*v,s:.5+.5*u,d:[1,mix(.1,-.1,v)+.03*sin(k*1.3)*v,0]});r=.3}
  else if(a==='a5'){const u=st(k,0,20)*(1-st(k,146,164)),j=(k-2)%46,v=k>40&&k<150?max(0,1-j/16):0;Z=wo(mi([8,49,0],[-2,62-5*v,0],u),{m:.3+.7*u,s:.5+.6*u,d:[mix(1,.25,u),mix(-.08,1,u),.12*sin(k*.3)]});r=.25}
  else if(a==='ab'){const u=st(k,0,10),v=st(k,8,28);Z=wo(mi([4,60,0],[30,18,0],v),{y:-96*ab(z01((k-6)/22)),d:mi([1,.2,0],[.45,-1,0],max(v,u*.4)),m:.5,s:.2});r=.42}
  else if(a==='unten'){flat=1;const q=i=>-6.5+2.6*sin(tk*.24+i*1.1);Z={L:[[-74,q(0)-4,7*sin(tk*.2)],[-60,q(1),6*sin(tk*.2+1)],[-46,q(2),5*sin(tk*.2+2)],[-32,q(3),4*sin(tk*.2+3)],[-18,q(4),3*sin(tk*.2+4)],[-6,q(5),0],[4,-10,0],[16,-13,0]].flat(),d:[1,-.1,0],m:0,s:0,y:0,z:0};r=.5}
  else if(a==='lauer'){Z=wo([0,30,0],{y:-110,m:1,d:[.1,1,0]});r=.7}
  else if(a==='ring'){const u=weich(z01(k/70)),R=mix(63,21,u),o=tk*.05+u*5,h=mix(-3,7,st(k,2,22));const L=[];for(let i=0;i<8;i++){const b=o+i*.78*mix(.92,1.05,u);L.push(cos(b)*R*(1+(i>6?.1:0)),h+3.4*sin(i*1.9+tk*.2)+(i===7?6*u:0),-sin(b)*R)}const b=o+7*.8;Z={L,d:[-sin(b),.15,-cos(b)],m:.5,s:.2+.5*u,y:0,z:0};r=k<3?1:.75}
  else if(a==='auf'){const u=ab(z01(k/9)),v=st(k,10,30);Z=wo(mi([1,74,0],[6,50,0],v),{y:-90*(1-u),d:mi([.12,1,0],[1,-.05,0],v),m:1-.7*v,s:.2+.6*v});if(v<.6)for(const[i,t]of[[12,[-6,-20,-6]],[15,[0,20,-3]],[18,[1,48,0]]])t.forEach((q,j)=>Z.L[i+j]=mix(q,Z.L[i+j],v));r=.7}
  else if(a==='ko'){const u=st(k,0,46),v=ab(z01((k-46)/16)),s=st(k,84,126),q=(1-v)*sin(k*.5);Z=wo(mi([4+9*q,58-6*abs(q),20*q],[34,7,16],v),{y:-40*s,d:mi([.7,.7,.5*q],[1,-.05,.5],v),m:v?.55:.9,s:.8*(1-v)+.05});if(v>0)for(const[i,t]of[[12,[-12,2,-9]],[15,[0,9,-6]],[18,[16,7,4]]])t.forEach((g,j)=>Z.L[i+j]=mix(Z.L[i+j],g,v));r=v?.45:.3}
  else if(a==='lauf'){const f=S.ph*TAU,L=[];for(let i=0;i<6;i++)L.push([-68+i*12.4,2+13*sin(f+i*1.75)*(i<5?1:.5),4*sin(f*.5+i)]);L.push([2,24,2*sin(f)],[16,38+2*sin(f),0]);Z={L:L.flat(),d:[1,-.12+.06*sin(f),0],m:.15,s:.35,y:0,z:0};r=.3}
  else Z=wo([6+2*s1,49+1.6*s2,3*s2],{d:[1,-.1+.05*s1,.1*s2],m:.12+.06*s2});
  if(w&&a!=='ko')Z.m=min(1,Z.m+.12);
  // Kopf voran: Die Punkte stehen als flache Liste, damit folgt() sie glaettet
  const B=folgt(x,Z,r),se=wurzel(x,rot(0,0,0),[0,B.y,0]),L=[];for(let i=0;i<8;i++)L.push(B.L.slice(i*3,i*3+3));const K=kette(se,L,SG,SL),d=nrm(B.d),F=rahmen(add(mul(d,.8),mul(K.F[1],.2)),K.F[0]);
  se(HD,F,K.e);const kie=ap3(F,-B.m*.85);se(ZUS,kie,add(K.e,ap(F,[-1.6,1,0])));se(ZUS+3,[mul(crs(K.F1||[0,1,0],[0,0,1]),1),[1,0,0],[0,0,1]].map((v,i)=>[[0,0,1],nrm(sub(K.O[1],K.O[0])),[0,1,0]][i]),K.O[0]);
  for(const j of[0,1]){const s=j?-1:1,q=(1-B.s)*1.25+.05*sin(tk*.16+j),c=cos(q),n=sin(q),Zf=add(mul(F[2],c),mul(F[1],-n*s)),Yf=add(mul(F[1],c),mul(F[2],n*s));se(ZUS+1+j,[F[0],Yf,Zf],add(K.e,ap(F,[1,-2.5,s*5])),1,.55+.5*B.s)}});
 function clampL(v){return klemm(v,26,66)}
 // Kopf-Rahmen um die Seitenachse kippen (Kiefer auf)
 function ap3(F,w){const c=cos(w),s=sin(w);return[add(mul(F[0],c),mul(F[1],-s)),add(mul(F[1],c),mul(F[0],s)),F[2]]}

 // =====================================================================================
 // LAVADRACHE: vier Beine, zwei Fluegel, langer Hals. Schieferpanzer, zwischen den Platten Glut, Flughaut wie glimmendes Leder
 // =====================================================================================
 const DN=[CRE,CRE+1,CRE+2,CRE+3],DT=[TAB,TAB+1,WPN,SHD,ZUS+5,ZUS+6],NL=8,TL=9,FI=25,FA=31;
 neu('drache',{takt:1.7},C=>{const P=C.P,br=C.br,G=hell(P.g);
  // Rumpf: Becken und Brust
  an(HIP,.25);dreh([[-9,3,3.4,1],[-6,7,7.6,0],[1,8.8,9.4,-.4],[9,9.4,9.8,-.6],[15,8,8.6,0]],{c:P.haut,n:9,sh:[.88,1.08]});an(CH,.25);dreh([[-6,8.4,9,0],[1,10.6,11.2,-.6],[8,9.6,10.4,.4],[14,6.4,7,3],[17,4,4.6,4]],{c:P.haut,n:9,sh:[1,1.08]});
  an(CH,.1);dreh([[-7,4,6.6,-6],[2,4.6,7.6,-7.2],[10,4.4,6.6,-5],[15,3,4,-1]],{c:P.bauch,n:8});an(HIP,.1);dreh([[-6,3,4.6,-5],[4,4,6.4,-6],[14,4,6.6,-6]],{c:P.bauch,n:8});
  an(CH,2);for(let i=0;i<3;i++)for(const s of SEI)riss([[-9.6,-3+i*6,s*2],[-7.4,-2.4+i*6,s*7.4],[-3,-1.6+i*6,s*10.6]],P.g,.75);
  for(const[b,L]of[[HIP,[[-4,6.4,6],[4,8,7],[11,8.6,7]]],[CH,[[-1,9.6,8],[6,9.8,7]]]])for(const[y,h,q]of L){an(b,.5);dreh([[y-3.6,1.6,q*.9,h-1.4],[y+.4,2.4,q,h],[y+4.4,.8,q*.6,h+.6]],{c:P.m,n:6,sh:[.75,1.15]});an(b,.4);zahn([h+1,y,0],[h+8.4,y-5,0],2,P.a,5)}
  if(br>0){an(CH,2);kug(5,2,9,3.4,4.4,2.4,G,{n:7,m:4});an(CH,.4);zahn([7,5,9.6],[11,7,13],1.4,P.m2,4);zahn([3,-2,10.4],[4,-4,14.4],1.3,P.m2,4)}if(br>1){an(HIP,2);kug(5,5,-7.6,3.2,4.6,2.6,G,{n:7,m:4});kug(4,-3,7.4,2.6,3.4,2,G,{n:6,m:4})}
  // Hals und Schweif
  DN.forEach((b,i)=>{const a=6.6-i*.7,c=a-.7;an(b,.25);rohr([[0,-1.4,0],[0,NL*.5,0],[0,NL+1.4,0]],[a,(a+c)/2*1.06,c],i%2?P.haut2:P.haut,8);an(b,.1);rohr([[-a*.4,-1,0],[-c*.42,NL+1,0]],[a*.74,c*.76],P.bauch,6);an(b,.5);dreh([[.6,1.6,a*.7,a*.8],[NL*.6,2,a*.76,a*.84],[NL+1,.6,a*.4,a]],{c:P.m,n:5,sh:[.75,1.15]});an(b,.4);zahn([a,2,0],[a+5.4,-2.4,0],1.4,P.a,4);an(b,2);for(const s of SEI)riss([[-a*.7,1.4,s*a*.78],[0,3.4,s*a*1.02]],P.g,.55)});
  DT.forEach((b,i)=>{const a=6.4-i*.92,c=a-.92;an(b,.25);rohr([[0,-1.4,0],[0,TL*.5,0],[0,TL+1,0]],[a,(a+c)/2*1.04,c],i%2?P.haut2:P.haut,8);an(b,.5);dreh([[.6,1.4,a*.66,a*.8],[TL*.6,1.8,a*.7,a*.84],[TL,.5,a*.4,a]],{c:P.m,n:5,sh:[.75,1.15]});an(b,.4);zahn([a,3,0],[a+4.6-i*.3,8,0],1.2,P.a,4);if(i<4){an(b,2);for(const s of SEI)riss([[-a*.3,1,s*a*.96],[a*.3,5,s*a*.96]],P.g,.5)}
   if(i===5){an(b,.4);kug(0,TL+3,0,3.4,4.4,3.4,P.m,{n:7,m:5});for(const[X,Z]of[[1,0],[-1,0],[0,1],[0,-1]])zahn([X*2.4,TL+3,Z*2.4],[X*8.6,TL+7,Z*8.6],1.7,P.a,4);zahn([0,TL+6,0],[0,TL+14,0],1.7,P.a,4);an(b,2);for(const s of SEI)kug(1.6,TL+3.4,s*2.6,1.2,1.6,1,G,{n:5,m:3})}});
  // Beine: Oberschenkel, Schienbein, Tatze (Tatze flach: X vorn)
  for(const[o,h]of[[UAR,0],[UAL,0],[THR,1],[THL,1]]){an(o,.25);rohr([[0,-2,0],[0,5,0],[0,13,0]],h?[5.8,5.6,3]:[5,4.6,2.8],P.haut,7);an(o,.5);kug(2.2,2.6,0,3.4,5,h?5:4.4,P.m,{n:7,m:4});an(o+1,.25);rohr([[0,-1,0],[0,5,0],[0,12,0]],[3.2,2.7,2.2],P.haut2,7);an(o+1,.45);zahn([-1,1,0],[-6.4,-3,0],1.4,P.a,4);
   an(o+2,.3);kug(1.4,1.8,0,4.6,2.3,4.2,P.haut,{n:8,m:4});an(o+2,.5);for(let i=-1;i<=1;i++)rohr([[4,2.2,i*2.4],[7.4,1.9,i*3.2],[9.8,.2,i*3.5]],[1.5,1.1,.05],P.a,5)}
  // Fluegel: Oberarm mit Haut, dann Finger mit Haut. X = Hinterkante
  SEI.forEach((s,j)=>{const b=ZUS+1+j*2,c=b+1,zer=br>1||br>0&&s>0;an(b,.3);rohr([[0,-1,0],[0,FI*.5,0],[0,FI+1,0]],[2.7,2.1,2],P.haut,7);an(b,.1);haut([[0,0,0],[0,FI*.5,0],[0,FI,0]],[[20,-5,0],[23,FI*.4,0],[25,FI,0]],P.f2,P.f);an(b,.4);zahn([-1,FI,0],[-7,FI+4,0],1.6,P.a,5);
   an(c,.3);rohr([[0,-1,0],[1,FA*.5,0],[4,FA+6,0]],[2,1.4,.1],P.haut,6);const E=[[4,FA+5],[17,FA-2],[25,FA*.55],[25,0]];for(let i=1;i<3;i++){an(c,.3);rohr([[0,.5,0],[E[i][0]*.55,E[i][1]*.58,0],[E[i][0],E[i][1],0]],[1.4,1,.1],P.haut2,5)}
   for(let i=0;i<3;i++){if(zer&&i===1)continue;const e=E[i],f=E[i+1],m=[(e[0]+f[0])*.43,(e[1]+f[1])*.44,0];an(c,.1);haut([[0,0,0],[e[0]*.5,e[1]*.5,0],[e[0],e[1],0]],[[0,0,0],[m[0]*.6,m[1]*.6,0],m],P.f2,P.f);haut([[0,0,0],[m[0]*.6,m[1]*.6,0],m],[[0,0,0],[f[0]*.5,f[1]*.5,0],[f[0],f[1],0]],P.f2,P.f)}
   an(c,2);riss([[3,6,.3],[9,14,.3],[13,20,.3]],P.g,.45);riss([[6,4,.3],[14,8,.3],[20,10,.3]],P.g,.45)});
  // Kopf: keilfoermig, vier Hoerner, Nasenhorn
  an(HD,.3);dreh([[-4,4.6,5,1],[2,6.2,7,2.4],[8,5.4,6.4,2.6],[15,3.6,4.8,1.8],[21,3,4,1.4],[24,1.4,2.2,1]],{c:P.haut,n:10,e:.84,sh:[.88,1.1]});an(HD,.5);dreh([[-3,2,3.6,5.8],[3,2.4,4.4,7.2],[10,1.6,2.8,6],[18,1,2,4.2]],{c:P.m,n:6,sh:[.8,1.15]});
  an(HD,2);kug(-.8,9,0,1.6,9,3.8,hell(P.tief),{n:7,m:4});an(HD,.5);zahn([4,19.6,0],[10,23,0],1.9,P.a,5);
  for(const s of SEI){an(HD,.4);horn([[4.6,10,s*3],[6.2,6.6,s*5.6],[5.4,1,s*6.6]],[.8,1.7,.7],P.m2,5);an(HD,2);kug(4,7.4,s*5.2,1.3,2.1,1.1,hell(P.g2),{n:7,m:4});kug(3,22.4,s*2.2,.8,.9,.6,G,{n:5,m:3});
   an(HD,.4);for(let i=0;i<4;i++){const y=8+i*4,w=5-i*.65;zahn([-.4,y,s*w],[-4.4,y+.8,s*w*.95],1,P.z,4)}const kurz=br>1&&s<0;horn(kurz?[[5,0,s*3.4],[8,-5,s*5]]:[[5,0,s*3.4],[9,-7,s*6],[10,-15,s*8],[15,-23,s*8.4]],kurz?[2.4,2]:[2.4,2,1.4,.05],P.a,6);if(kurz){an(HD,2);kug(8,-5.2,s*5,1.7,1.2,1.7,G,{n:6,m:3})}an(HD,.4);zahn([1,-1,s*5.4],[1,-9.6,s*10],1.5,P.a,4)}
  an(ZUS,.25);dreh([[-2,2.2,4.8,-1.2],[6,2.4,5,-1.6],[14,1.8,3.7,-1.2],[20,1.2,2.6,-.8],[22,.4,1,-.4]],{c:P.haut2,n:8,sh:[.84,1.05]});an(ZUS,2);kug(.6,8,0,.6,7.4,2.6,hell(P.tief),{n:6,m:4});an(ZUS,.4);for(const s of SEI){for(let i=0;i<3;i++)zahn([.4,8+i*4.4,s*(4.2-i*.8)],[4,8.6+i*4.4,s*(4-i*.8)],.95,P.z,4);zahn([-2.4,1,s*4],[-6.4,-4,s*5.6],1.1,P.a,4)}zahn([-2.6,16,0],[-7.6,15,0],1.2,P.a,4)},
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),w=p.wut|0,at=sin(tk*.05),t2=sin(tk*.037+1);
  // y Hoehe ueber dem Boden, n Neigung (+ = Nase runter), g Drehung, r Rolle, h Kopfort, d Blick, m Maul, f Fluegel auf (0 angelegt, 1 weit), s Schlag, q Schweif [seite, hoehe], b Beine angezogen, l Leibhoehe
  const Z={y:0,x:0,n:0,g:0,r:0,h:[35+at*.6,20+at,2.4*t2],d:[1,-.12,.08*t2],m:.1,f:.06,s:0,q:[7*sin(tk*.04),3],b:0,l:23};let r=.18,sch=0;
  const flieg=(o,v=.34)=>{Object.assign(Z,{f:1,b:1,h:[37,6,0],d:[1,-.1,0],q:[5*sin(tk*.12),2]},o);sch=v};
  if(a==='steigt'){const u=st(k,4,44);flieg({y:150*(1-u)+2*sin(k*.3)*(1-u),x:-60*(1-u),n:.25*(1-u)-.2*st(k,30,46)*(1-st(k,46,58)),b:1-st(k,38,48),f:1-st(k,50,60),h:[36,6+12*u,0]},.42);r=k<2?1:.4}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,12),v=st(k,12,20)*(1-st(k,42,54));Object.assign(Z,{n:-.24*v+.05*u,f:.2*u+.8*v,h:mi([33,20,0],v?[36,27,1.4*sin(k*1.7)]:[24,24,0],v||u),m:.1+.95*v,d:[1,.24*v+.06*sin(k*1.6)*v,0],l:23-3*u+4*v});Z.s=.25+.12*sin(k*.5);r=.3}
  else if(a==='a1'){const u=st(k,0,30),v=st(k,42,48)*(1-st(k,110,122));Object.assign(Z,{h:mi([35,20,0],mi([21,27,0],[42,10,0],st(k,34,46)*(1-st(k,112,126))),u),d:[1,mix(.05,-.26,v)+.03*sin(k*1.4)*v,0],m:.15+.3*u+.6*v,f:.12+.2*u,l:23-3*u,n:.04*u,q:[9*sin(tk*.1),5]});r=.3}
  else if(a==='a4'){const u=st(k,0,24),v=z01((k-26)/20);Object.assign(Z,{g:u*.55-(k<26?0:auf(v)*(TAU+.55)),h:[33,15-4*u,0],q:[mix(10,-4,st(k,26,30))*u,2-1.5*u],l:23-5*u*(1-st(k,48,60)),f:.12+.3*u*(1-st(k,48,60)),r:.12*u*(1-v)});if(k>=60)Z.g=S.bq?Math.round(S.bq.g/TAU)*TAU:0;r=.5;sch=0}
  else if(a==='a5'){const u=st(k,0,22)*(1-st(k,86,102)),v=k>24&&k<88?.5+.5*sin(k*1.05):0;Object.assign(Z,{n:-.5*u,f:.15+.75*u,h:mi([35,20,0],[26,33,0],u),d:[mix(1,.3,u),mix(-.1,1,u),0],m:.2+.6*u+.2*v,l:23+3*u});Z.s=.3;r=.25}
  else if(a==='a6'){const v=[48,80,112].some(q=>k>=q-12&&k<q),u=[48,80,112].some(q=>k>=q&&k<q+14);Object.assign(Z,{n:v?-.34:u?.12:-.08,f:v?1:.5,l:v?29:u?16:22,h:v?[30,30,0]:u?[36,6,0]:[34,20,0],m:v?.5:u?1:.3,d:[1,u?-.3:0,0]});Z.s=v?.6:-.1;r=u?.6:.22}
  else if(a==='hoch'){const u=st(k,0,10),v=ab(z01((k-10)/24));flieg({y:150*v,n:-.35*v,l:23-7*u*(1-v),b:v>.1?1:0,f:.3+.7*u,h:[34,14+8*v,0],m:.2},k<10?0:.5);Z.s=k<10?.9:0;r=.4}
  else if(a==='oben'){flieg({y:150,h:[37,2,0],d:[1,-.5,0]},.3);r=.3}
  else if(a==='sturz'){const u=ab(z01((k-22)/20));flieg({y:150*(1-u),n:.2+.75*u,f:1-.62*u,h:[38,2,0],d:[1,-.5,0],m:.3+.6*u,b:1},u>0?0:.3);Z.s=u>0?.5*u:0;r=u>0?.8:.3}
  else if(a==='ziel'){const u=st(k,0,44);flieg({y:mix(150,40,u),x:-26*u,n:.12*u,d:[1,-.2,0],m:.1+.4*u},.32);r=.3}
  else if(a==='flug'){flieg({y:24,n:.02,r:.12*sin(k*.3),h:[40,-3,0],d:[1,-.7,0],m:1,q:[3*sin(tk*.3),4]},.2);r=.45}
  else if(a==='land'){const u=st(k,0,9),v=st(k,9,30);Object.assign(Z,{y:0,n:.1*(1-u),l:mix(14,23,v),f:.9*(1-v)+.06,h:mi([36,8,0],[35,20,0],v),m:.4*(1-v)+.1});Z.s=.1;r=.55}
  else if(a==='ko'){const u=st(k,0,40),v=ab(z01((k-44)/16)),s=st(k,92,128),q=(1-v)*sin(k*.45);Object.assign(Z,{n:-.42*u*(1-v)+.06*v,r:.26*q+.42*v,f:mix(.4+.6*u,.72,v),l:mix(24,8,v),y:-26*s,h:mi([28,28+5*q,8*q],[33,-3,9],v),d:mi([.7,.8,.4*q],[1,-.08,.4],v),m:v?.5:.95,q:[14*sin(k*.3)*(1-v),1]});Z.s=v?-.55:.4*sin(k*.6);r=.35}
  else if(a==='lauf'){const f=S.ph*TAU;Object.assign(Z,{l:23+.8*cos(f*2),r:.035*sin(f),h:[36+cos(f*2),16+1.2*sin(f*2),1.6*sin(f)],d:[1,-.16,.05*sin(f)],q:[8*sin(f),3]})}
  if(w)Z.m=min(1,Z.m+.1);const B=folgt(x,Z,r);S.fs=(S.fs||0)+(x.dt||0)*(sch||.05);const fl=B.f>.4?sin(S.fs)*.62*z01(sch*9)+B.s:B.s;
  const R=rot(B.g,B.n,B.r),yo=B.y+(sch?2.4*sin(S.fs+PI)*z01(B.y/20):0),se=wurzel(x,R,[B.x,yo,0]),l=B.l,V=[[0,1,0],[1,0,0],[0,0,-1]];
  const hp=[-15,l-.6,0],cp=[7,l,0];se(HIP,rahmen([1,.03,0],[0,1,0]),hp);se(CH,rahmen([1,.1,0],[0,1,0]),cp);
  const ha=[21,l+4,0],ko=[B.h[0]+7,l+B.h[1],B.h[2]],N=kette(se,[ha,[29,l+7+B.h[1]*.1,B.h[2]*.1],[B.h[0]-3,l+B.h[1]*.72+1,B.h[2]*.6],ko],DN,NL),d=nrm(B.d),F=rahmen(d,[0,1,0]);se(HD,F,N.e);se(ZUS,ap3(F,-B.m*.8),add(N.e,ap(F,[-1,1,0])));
  const q=B.q,ts=i=>q[0]*i*i*.11+1.3*i*sin(tk*.05-i*.9),bo=B.b>.5?-4:2.4-l+l;kette(se,[[-22,l+.6,0],[-34,l-3+q[1]*.5,ts(1)],[-46,mix(8,l-6,B.b)+q[1],ts(2)],[-59,mix(5,l-4,B.b)+q[1]*1.6,ts(3)],[-72,mix(7,l-2,B.b)+q[1]*2.2,ts(4)]],DT,TL);
  // Beine: am Boden Kreuzgang, in der Luft angezogen. Die Fuesse stehen in der Welt, darum wird die Drehung des Leibs zurueckgerechnet
  const T=R[0].map((_,i)=>[R[0][i],R[1][i],R[2][i]]),zur=v=>ap(T,sub(v,[B.x,yo,0])),Ry=rot(B.g,0,0),lau=a==='lauf',f=S.ph;
  [[UAR,14,8,0,1],[UAL,14,-8,.5,1],[THR,-17,8,.5,0],[THL,-17,-8,0,0]].forEach(([o,X,s,ph,v],i)=>{const su=add([X,l-3,s*.95],[0,0,0]),u=(f+ph)%1,geh=lau?[u<.6?mix(8,-8,u/.6):mix(-8,8,(u-.6)/.4),u<.6?0:5.6*sin((u-.6)/.4*PI)]:[0,0];let z=zur(add(ap(Ry,[X+(v?2:-3)+geh[0],0,s*1.42]),[0,geh[1],0]));z=mi([z[0],z[1]+2.6,z[2]],[X-(v?4:10),l-14,s*1.2],B.b);if(a==='a5'&&v)z=mi(z,[X+7,l-8,s*1.3],z01(-B.n*2));const e=bein2(se,o,su,z,13,12,v?[-1,.1,0]:[1,.1,0]);se(o+2,B.b>.5?rot(0,.9,0):mm(T,mm(rot(B.g,0,0),rot(-sign(s)*.12,0,0))),add(e,mul(B.b>.5?[0,1,0]:T[1]||[0,1,0],-2.4)))});
  for(const j of[0,1]){const s=j?-1:1,u=weich(z01(B.f)),o=[11,l+8,s*6],i1=nrm(mi([-.5,.8,s*.36],[-.06,.42+fl*.8,s],u)),e=add(o,mul(i1,FI)),i2=nrm(mi([-.96,-.36,s*.05],[-.4,.04+fl*1.15,s],u)),h1=nrm(mi([-.7,-.75,s*.1],[-1,-.08,0],u)),h2=nrm(mi([-.1,-1,s*.12],[-1,-.12,0],u)),g=mix(.5,1,u);
   const A=rahmen(i1,h1),C2=rahmen(i2,h2);se(ZUS+1+j*2,[mul(A[0],g),A[1],A[2]],o);se(ZUS+2+j*2,[mul(C2[0],g),mul(C2[1],mix(.8,1,u)),C2[2]],e)}});
 const sign=Math.sign;

 // ---------------------------------------------------------- FARBEN. g Glut, g2 Auge, tief Rachen, f/f2 Flossen oder Flughaut, z Zahn
 const PAL={
  schlange:{haut:'#3f9c92',haut2:'#2f8084',bauch:'#e6f4cc',m:'#7ccfae',m2:'#1f5a60',a:'#f0e2c0',z:'#fff6e0',g:'#4affe6',g2:'#fff27a',tief:'#c02878',f:'#ff8a8a',f2:'#a83a9a'},
  drache:{haut:'#94688a',haut2:'#7a5078',bauch:'#f0cf9c',m:'#6a5078',m2:'#3a2c46',a:'#f4e6c8',z:'#fff4dc',g:'#ff8a24',g2:'#fff07a',tief:'#ff6a1a',f:'#ff9a3c',f2:'#b8323c'},
  koenigin:{haut:'#8fd8e0',haut2:'#5fa8c8',bauch:'#e8fff8',m:'#f0c860',m2:'#a87828',a:'#fff2cc',z:'#fff',g:'#6affea',g2:'#fff6a0',tief:'#7a3ad0',f:'#c89aff',f2:'#5a3ab8'},
  koloss:{haut:'#7c8496',haut2:'#5a6276',bauch:'#a8b0c0',m:'#98a2b6',m2:'#444c60',a:'#e0a850',z:'#e8ecf4',g:'#ff8a20',g2:'#ffe88a',tief:'#ff5a14',f:'#c86a3a',f2:'#8a4028'}};
 const WUT={schlange:[{},{g:'#c07aff',g2:'#ffd0ff'},{g:'#ff4aa8',g2:'#fff',f:'#ff4a78'}],drache:[{},{g:'#ffb42a',g2:'#fff'},{g:'#ffe04a',g2:'#fff',f:'#ffc03c',f2:'#e0401c'}],koenigin:[{},{g:'#ff6ad8',g2:'#fff',f:'#ff7ac8',f2:'#8a2a98'}],koloss:[{},{g:'#ffd040',g2:'#fff'}]};
 const CC=new Map(),farben=(kd,br,wu)=>{const key=kd+'b'+br+'w'+wu;let C=CC.get(key);if(!C)CC.set(key,C={scale:1,el:false,br,wu,P:Object.assign({},PAL[kd],WUT[kd][wu]||{}),key});return C};
 const GR={schlange:SK,drache:1.28,koenigin:1.5,koloss:1.5},BALK={schlange:1.15,drache:1.05,koenigin:1.2,koloss:1.1};let bk=0;
 const bruch=a=>{const u=a.maxhp>0?a.hp/a.maxhp:1;return u>.66?0:u>.33?1:2};
 // Gaeste bekommen wut nur als 0/1: die Phase folgt aus dem Leben, die Wut-Haltung geht vor
 const phase=a=>{const Z=BOSS2.ZAHL[a.kind],u=a.maxhp>0?a.hp/a.maxhp:1;if(!a.wut||!Z)return 0;let n=0;while(n<Z.ab.length&&u<=Z.ab[n])n++;return max(1,n)};
 const farbe=a=>farben(a.kind,bruch(a),phase(a));
 const ARTEN=['schlange','drache','koenigin','koloss'].filter(k=>FIG[k]);
 for(const kd of ARTEN){W.neu(kd);const N=H3D.NEU[kd];if(!N)continue;N.kn={k:GR[kd],C:farbe,key:a=>farbe(a).key,
   h(a,h){if(!bk&&typeof MHB!=='undefined'){bk=1;Object.assign(MHB,BALK)}h.act=a.act==='die'?'ko':a.act==='walk'?'walk':a.ma?'light':'idle';h.mv=null;h.ma=a.act==='die'||a.act==='rise'?'':a.ma||'';h.boss=1;h.wut=phase(a);h.x=a.x;h.y=a.y},
   al:a=>a.act!=='die'?1:klemm((BOSS2.TOT-2-a.at)/14,0,1),vor:()=>[]};
  const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}
 // ---------------------------------------------------------- VORBAUEN in der Pause vor der Bosswelle, je Bild hoechstens eine Form, dazwischen eine halbe Sekunde. Alle Bruchstufen, damit im Kampf nichts Neues entsteht
 const stufen=kd=>{const n=BOSS2.ZAHL[kd].ab,L=[[0,0]];if(n.length>1)L.push([0,1],[1,1],[1,2],[2,2],[2,1]);else L.push([1,0],[1,1],[2,1]);return L};
 let letzt=0;
 function arbeite(){const V=typeof Wv!=='undefined'&&Wv;if(!V||!V.srv||!H3D.form.da||tick-letzt<24&&tick>=letzt)return;const S=V.srv,n=S.phase==='pause'?S.welle+1:S.welle;if(n%5)return;const kd=MON.boss(S.w,n);if(!BOSS2.ZAHL[kd]||!FIG[kd])return;
  for(const[br,wu]of stufen(kd)){const C=farben(kd,br,wu);if(H3D.form.hat(C.key))continue;letzt=tick;H3D.form.setz(C.key,H3D.NEU[kd].bau(C,H3D.form.q));return}}
 {const b0=H3D.begin;H3D.begin=function(){b0.apply(this,arguments);arbeite()}}
 return{farben,PAL,GR,ARTEN,bruch,phase,stufen,arbeite}})();
