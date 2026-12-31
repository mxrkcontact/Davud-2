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
 const GEN={},neu=(kd,m,fig,zus)=>{D[kd]=Object.assign({hh:12,ta:2,ha:15,kh:20,sh:[11,13],bm:7,oa:10,ua:11,hw:6,os:6,us:6,kn:2.6,ro:5,kl:4,takt:1.4,kk:1,zier:false,fx:false,art,zusatz:zus},m);BEW[kd]=()=>LEER;GEN[kd]=fig;FIG[kd]=C=>{for(const _ of fig(C));}};   // fig ist ein Generator: am Stueck (FIG) oder ueber mehrere Bilder verteilt (arbeite unten)
 // Zeichen des Bosses in der Naehe (Ziel des Bisses): Abstand in Figurmassen
 const fern=(a,t,k)=>{let b=null;for(const q of Wv.proj)if(q.t===t&&q.vy===0&&Math.hypot(q.x-a.x,(q.y-a.y)*1.25)<125&&(!b||q.age<b.age))b=q;return b?Math.hypot(b.x-a.x,(b.y-a.y)*1.25)/k:0};

 // =====================================================================================
 // ABGRUNDSCHLANGE: sechzehn Glieder, die Haelfte steckt im Boden. Nackenschild wie ein Segel, Korallenhoerner, gluehende Flanken
 // =====================================================================================
 const SG=[TAB,TAB+1,FTL,SHL,THL,FTR,SHR,THR,HAL,FAL,UAL,HAR,FAR,UAR,HIP,CH],SL=8.4,SK=1.36,SR=u=>u<.5?mix(1.6,8.4,Math.pow(u*2,.7)):mix(8.4,5.9,(u-.5)*2);
 neu('schlange',{},function*(C){const P=C.P,br=C.br,G=hell(P.g);
  for(const[i,b]of SG.entries()){if(i%4===0)yield;const u=i/16,v=(i+1)/16,a=SR(u),c=SR(v),m=(a+c)/2*1.07,w=br>0&&(i===6||i===11||i===14)||br>1&&(i===4||i===9||i===13);
   an(b,.2);rohr([[0,-1.6,0],[0,SL*.45,0],[0,SL+1.4,0]],[a*.96,m,c*.94],i%2?P.haut:P.haut2,8);
   an(b,.1);rohr([[-a*.36,-1,0],[-c*.36,SL+1,0]],[a*.8,c*.8],P.bauch,7);
   if(w){an(b,2);kug(m*.55,SL*.5,m*.5*(i%2?1:-1),m*.52,SL*.42,m*.52,G,{n:7,m:4});an(b,.1);for(const s of[-1,1])zahn([m*.7,SL*.5+s*3,m*.7*(i%2?1:-1)],[m*1.25,SL*.5+s*4.4,m*.9*(i%2?1:-1)],1.3,P.m2,4)}
   else{an(b,.5);dreh([[.4,m*.5,m*.72,m*.5],[SL*.55,m*.62,m*.84,m*.54],[SL*1.02,m*.3,m*.5,m*.66]],{c:P.m,n:5,sh:[.72,1.15]})}
   if(i>1&&i%2){an(b,2);for(const s of SEI)if(!(w&&s===(i%2?1:-1)))kug(m*.1,SL*.5,s*m*.97,1.1+m*.06,1.9+m*.08,.8,G,{n:5,m:3})}
   const h=(4+7*sin(u*PI))*(w?.35:1);an(b,.3);zahn([m*.9,1,0],[m+h,-3.4,0],1.1,P.a,4);an(b,0);haut([[m*.8,.6,0],[m+h*.92,-3,0]],[[m*.8,SL+1,0],[m+h*.5,SL-2.6,0]],P.f,P.f2)}
  // Schwanzflosse
  yield;an(ZUS+3,.2);for(const s of SEI){haut(bogenL([1,1,0],[5*s,-5,0],[13*s,-12,0],3),[[0,-1,0],[1.6*s,-5,0],[3*s,-7,0],[13*s,-12,0]],P.f,P.f2);zahn([0,1,0],[13.4*s,-12.6,0],1,P.a,4)}
  // Kopf
  yield;an(HD,.25);dreh([[-5,6,6.6,1],[2,8,9.6,2.6],[9,7,8.6,3],[17,4.6,6.2,2.2],[24,3.2,4.6,1.4],[27.5,1.2,2.2,.8]],{c:P.haut,n:11,e:.86,sh:[.86,1.1]});
  yield;an(HD,.5);dreh([[-4,3,4.4,6.6],[4,3.2,5,8.6],[12,2.4,3.4,7.8],[21,1.3,2,5],[25.5,.4,.9,3.4]],{c:P.m,n:7,sh:[.8,1.15]});
  yield;an(HD,2);kug(-1,11,0,2.2,11,5.6,hell(P.tief),{n:8,m:4});
  yield;for(const s of SEI){an(HD,.4);horn([[6.4,13.4,s*4.4],[7.6,8.6,s*7.6],[6.6,3,s*8.8]],[.9,1.9,.8],P.a,5);an(HD,2);kug(5,10,s*7.3,1.7,2.7,1.5,hell(P.g2),{n:8,m:5});an(HD);kug(5.1,11,s*8.5,1.3,.6,.5,'#10061c',{n:5,m:4});an(HD,2);kug(4.4,23.6,s*2.8,.7,1,.6,G,{n:5,m:3});
   yield;an(HD,.4);for(let i=0;i<5;i++){const y=9+i*3.7,w=6.8-i*.9;zahn([-1,y,s*w],[-6.4+i*.35,y+1,s*w*.94],1.15-.06*i,P.z,4)}zahn([-.4,25.6,s*1.6],[-6.6,26.4,s*1.4],1.2,P.z,4);
   // Korallenhorn: bricht bei wenig Leben ab
   yield;const kurz=br>1&&s>0||br>0&&s<0&&0;horn(kurz?[[7,1,s*4],[11,-4,s*7]]:[[7,1,s*4],[12,-5,s*8],[15,-14,s*9.6],[21,-23,s*8]],kurz?[2.8,2.2]:[2.8,2.3,1.6,.05],P.a,6);
   yield;if(kurz){an(HD,2);kug(11.2,-4.3,s*7.2,1.9,1.4,1.9,G,{n:6,m:3})}else{zahn([12.6,-7,s*8.4],[19,-8,s*13],1.4,P.a,4);zahn([15.4,-15,s*9.6],[22,-14.6,s*13],1.1,P.a,4)}}
  yield;an(HD,.3);for(let i=0;i<3;i++)zahn([9.6-i*.3,8-i*5.4,0],[15.6-i*.6,1.6-i*6.4,0],1.5,P.a,4);
  // Unterkiefer
  yield;an(ZUS,.2);dreh([[-2,2.6,6.4,-1.4],[6,2.8,6.8,-1.8],[15,2.2,4.9,-1.4],[22,1.5,3.1,-1],[24.6,.4,1,-.6]],{c:P.haut2,n:9,sh:[.84,1.05]});an(ZUS,.1);dreh([[-1,1.4,4.6,-3.2],[8,1.6,5,-3.8],[18,1,3,-2.6]],{c:P.bauch,n:7});an(ZUS,2);kug(.6,10,0,.7,9,3.4,hell(P.tief),{n:7,m:4});
  yield;an(ZUS,.4);for(const s of SEI){for(let i=0;i<4;i++){const y=8+i*3.8,w=5.9-i*.9;zahn([.4,y,s*w],[5+i*.2,y+.8,s*w*.95],1.05-.06*i,P.z,4)}zahn([-3,4,s*5],[-9,-1,s*7.4],1.3,P.a,4)}
  // Nackensegel: je Seite vier Strahlen mit Haut dazwischen. Seite s liegt auf +Z*s
  yield;SEI.forEach((s,j)=>{const b=ZUS+1+j,n=br>1?3:4,E=[];for(let i=0;i<5;i++){const w=-1+i*.62,l=(i===2?25:i===1||i===3?22:16)*(br>0&&i===(s>0?1:3)?.55:1);E.push([sin(w)*l,-3-3*cos(w*.8),s*cos(w)*l])}E.forEach((e,i)=>{an(b,.4);horn([[0,0,0],mul(e,.55),e],[1.4,1,.05],P.a,4);if(i<4&&!(br>1&&i===1)){const f=E[i+1],m=mul(add(e,f),.43);an(b,.1);haut([[0,.4,0],mul(e,.5),mul(e,.94)],[[0,.4,0],mul(m,.62),m],P.f,P.f2);haut([[0,.4,0],mul(m,.62),m],[[0,.4,0],mul(f,.5),mul(f,.94)],P.f,P.f2);an(b,2);kug(...mul(m,.6),1.2,.8,1.2,G,{n:5,m:3})}})})},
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
 neu('drache',{takt:1.7},function*(C){const P=C.P,br=C.br,G=hell(P.g);
  // Rumpf: Becken und Brust
  yield;an(HIP,.25);dreh([[-9,3,3.4,1],[-6,7,7.6,0],[1,8.8,9.4,-.4],[9,9.4,9.8,-.6],[15,8,8.6,0]],{c:P.haut,n:9,sh:[.88,1.08]});an(CH,.25);dreh([[-6,8.4,9,0],[1,10.6,11.2,-.6],[8,9.6,10.4,.4],[14,6.4,7,3],[17,4,4.6,4]],{c:P.haut,n:9,sh:[1,1.08]});
  yield;an(CH,.1);dreh([[-7,4,6.6,-6],[2,4.6,7.6,-7.2],[10,4.4,6.6,-5],[15,3,4,-1]],{c:P.bauch,n:8});an(HIP,.1);dreh([[-6,3,4.6,-5],[4,4,6.4,-6],[14,4,6.6,-6]],{c:P.bauch,n:8});
  yield;an(CH,2);for(let i=0;i<3;i++)for(const s of SEI)riss([[-9.6,-3+i*6,s*2],[-7.4,-2.4+i*6,s*7.4],[-3,-1.6+i*6,s*10.6]],P.g,.75);
  yield;for(const[b,L]of[[HIP,[[-4,6.4,6],[4,8,7],[11,8.6,7]]],[CH,[[-1,9.6,8],[6,9.8,7]]]])for(const[y,h,q]of L){an(b,.5);dreh([[y-3.6,1.6,q*.9,h-1.4],[y+.4,2.4,q,h],[y+4.4,.8,q*.6,h+.6]],{c:P.m,n:6,sh:[.75,1.15]});an(b,.4);zahn([h+1,y,0],[h+8.4,y-5,0],2,P.a,5)}
  yield;if(br>0){an(CH,2);kug(5,2,9,3.4,4.4,2.4,G,{n:7,m:4});an(CH,.4);zahn([7,5,9.6],[11,7,13],1.4,P.m2,4);zahn([3,-2,10.4],[4,-4,14.4],1.3,P.m2,4)}if(br>1){an(HIP,2);kug(5,5,-7.6,3.2,4.6,2.6,G,{n:7,m:4});kug(4,-3,7.4,2.6,3.4,2,G,{n:6,m:4})}
  // Hals und Schweif
  yield;DN.forEach((b,i)=>{const a=6.6-i*.7,c=a-.7;an(b,.25);rohr([[0,-1.4,0],[0,NL*.5,0],[0,NL+1.4,0]],[a,(a+c)/2*1.06,c],i%2?P.haut2:P.haut,8);an(b,.1);rohr([[-a*.4,-1,0],[-c*.42,NL+1,0]],[a*.74,c*.76],P.bauch,6);an(b,.5);dreh([[.6,1.6,a*.7,a*.8],[NL*.6,2,a*.76,a*.84],[NL+1,.6,a*.4,a]],{c:P.m,n:5,sh:[.75,1.15]});an(b,.4);zahn([a,2,0],[a+5.4,-2.4,0],1.4,P.a,4);an(b,2);for(const s of SEI)riss([[-a*.7,1.4,s*a*.78],[0,3.4,s*a*1.02]],P.g,.55)});
  yield;DT.forEach((b,i)=>{const a=6.4-i*.92,c=a-.92;an(b,.25);rohr([[0,-1.4,0],[0,TL*.5,0],[0,TL+1,0]],[a,(a+c)/2*1.04,c],i%2?P.haut2:P.haut,8);an(b,.5);dreh([[.6,1.4,a*.66,a*.8],[TL*.6,1.8,a*.7,a*.84],[TL,.5,a*.4,a]],{c:P.m,n:5,sh:[.75,1.15]});an(b,.4);zahn([a,3,0],[a+4.6-i*.3,8,0],1.2,P.a,4);if(i<4){an(b,2);for(const s of SEI)riss([[-a*.3,1,s*a*.96],[a*.3,5,s*a*.96]],P.g,.5)}
   if(i===5){an(b,.4);kug(0,TL+3,0,3.4,4.4,3.4,P.m,{n:7,m:5});for(const[X,Z]of[[1,0],[-1,0],[0,1],[0,-1]])zahn([X*2.4,TL+3,Z*2.4],[X*8.6,TL+7,Z*8.6],1.7,P.a,4);zahn([0,TL+6,0],[0,TL+14,0],1.7,P.a,4);an(b,2);for(const s of SEI)kug(1.6,TL+3.4,s*2.6,1.2,1.6,1,G,{n:5,m:3})}});
  // Beine: Oberschenkel, Schienbein, Tatze (Tatze flach: X vorn)
  yield;for(const[o,h]of[[UAR,0],[UAL,0],[THR,1],[THL,1]]){an(o,.25);rohr([[0,-2,0],[0,5,0],[0,13,0]],h?[5.8,5.6,3]:[5,4.6,2.8],P.haut,7);an(o,.5);kug(2.2,2.6,0,3.4,5,h?5:4.4,P.m,{n:7,m:3});an(o+1,.25);rohr([[0,-1,0],[0,5,0],[0,12,0]],[3.2,2.7,2.2],P.haut2,7);an(o+1,.45);zahn([-1,1,0],[-6.4,-3,0],1.4,P.a,4);
   yield;an(o+2,.3);kug(1.4,1.8,0,4.6,2.3,4.2,P.haut,{n:6,m:3});an(o+2,.5);for(let i=-1;i<=1;i++)rohr([[4,2.2,i*2.4],[7.4,1.9,i*3.2],[9.8,.2,i*3.5]],[1.5,1.1,.05],P.a,5)}
  // Fluegel: Oberarm mit Haut, dann Finger mit Haut. X = Hinterkante
  yield;SEI.forEach((s,j)=>{const b=ZUS+1+j*2,c=b+1,zer=br>1||br>0&&s>0;an(b,.3);rohr([[0,-1,0],[0,FI*.5,0],[0,FI+1,0]],[2.7,2.1,2],P.haut,7);an(b,.1);haut([[0,0,0],[0,FI*.5,0],[0,FI,0]],[[20,-5,0],[23,FI*.4,0],[25,FI,0]],P.f2,P.f);an(b,.4);zahn([-1,FI,0],[-7,FI+4,0],1.6,P.a,5);
   an(c,.3);rohr([[0,-1,0],[1,FA*.5,0],[4,FA+6,0]],[2,1.4,.1],P.haut,6);const E=[[4,FA+5],[17,FA-2],[25,FA*.55],[25,0]];for(let i=1;i<3;i++){an(c,.3);rohr([[0,.5,0],[E[i][0]*.55,E[i][1]*.58,0],[E[i][0],E[i][1],0]],[1.4,1,.1],P.haut2,5)}
   for(let i=0;i<3;i++){if(zer&&i===1)continue;const e=E[i],f=E[i+1],m=[(e[0]+f[0])*.43,(e[1]+f[1])*.44,0];an(c,.1);haut([[0,0,0],[e[0]*.5,e[1]*.5,0],[e[0],e[1],0]],[[0,0,0],[m[0]*.6,m[1]*.6,0],m],P.f2,P.f);haut([[0,0,0],[m[0]*.6,m[1]*.6,0],m],[[0,0,0],[f[0]*.5,f[1]*.5,0],[f[0],f[1],0]],P.f2,P.f)}
   an(c,2);riss([[3,6,.3],[9,14,.3],[13,20,.3]],P.g,.45);riss([[6,4,.3],[14,8,.3],[20,10,.3]],P.g,.45)});
  // Kopf: keilfoermig, vier Hoerner, Nasenhorn
  yield;an(HD,.3);dreh([[-4,4.6,5,1],[2,6.2,7,2.4],[8,5.4,6.4,2.6],[15,3.6,4.8,1.8],[21,3,4,1.4],[24,1.4,2.2,1]],{c:P.haut,n:10,e:.84,sh:[.88,1.1]});an(HD,.5);dreh([[-3,2,3.6,5.8],[3,2.4,4.4,7.2],[10,1.6,2.8,6],[18,1,2,4.2]],{c:P.m,n:6,sh:[.8,1.15]});
  yield;an(HD,2);kug(-.8,9,0,1.6,9,3.8,hell(P.tief),{n:7,m:4});an(HD,.5);zahn([4,19.6,0],[10,23,0],1.9,P.a,5);
  yield;for(const s of SEI){an(HD,.4);horn([[4.6,10,s*3],[6.2,6.6,s*5.6],[5.4,1,s*6.6]],[.8,1.7,.7],P.m2,5);an(HD,2);kug(4,7.4,s*5.2,1.3,2.1,1.1,hell(P.g2),{n:7,m:4});kug(3,22.4,s*2.2,.8,.9,.6,G,{n:5,m:3});
   yield;an(HD,.4);for(let i=0;i<4;i++){const y=8+i*4,w=5-i*.65;zahn([-.4,y,s*w],[-4.4,y+.8,s*w*.95],1,P.z,4)}const kurz=br>1&&s<0;horn(kurz?[[5,0,s*3.4],[8,-5,s*5]]:[[5,0,s*3.4],[9,-7,s*6],[10,-15,s*8],[15,-23,s*8.4]],kurz?[2.4,2]:[2.4,2,1.4,.05],P.a,6);if(kurz){an(HD,2);kug(8,-5.2,s*5,1.7,1.2,1.7,G,{n:6,m:3})}an(HD,.4);zahn([1,-1,s*5.4],[1,-9.6,s*10],1.5,P.a,4)}
  yield;an(ZUS,.25);dreh([[-2,2.2,4.8,-1.2],[6,2.4,5,-1.6],[14,1.8,3.7,-1.2],[20,1.2,2.6,-.8],[22,.4,1,-.4]],{c:P.haut2,n:8,sh:[.84,1.05]});an(ZUS,2);kug(.6,8,0,.6,7.4,2.6,hell(P.tief),{n:6,m:4});an(ZUS,.4);for(const s of SEI){for(let i=0;i<3;i++)zahn([.4,8+i*4.4,s*(4.2-i*.8)],[4,8.6+i*4.4,s*(4-i*.8)],.95,P.z,4);zahn([-2.4,1,s*4],[-6.4,-4,s*5.6],1.1,P.a,4)}zahn([-2.6,16,0],[-7.6,15,0],1.2,P.a,4)},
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

 // =====================================================================================
 // TIEFENKOENIGIN: sitzt auf einer grossen Qualle und schwebt. Krone aus Korallen, Dreizack, Haar wie Seegras im Strom
 // =====================================================================================
 const TK=[[SHR,FTR],[SHL,FTL],[TAB,TAB+1],[SHD,ZUS+6],[CRE,CRE+1],[CRE+2,CRE+3],[ZUS+4,ZUS+5]],HL=9;
 neu('koenigin',{},function*(C){const P=C.P,br=C.br,G=hell(P.g),FL=hell(P.f);
  // Glocke: Schirm mit Rippen, Saum und Leuchtkern
  yield;an(THR,.5);dreh([[-6,18.4,18.4],[-3,19.4,19.4],[2,18,18],[7,14,14],[11,8.4,8.4],[13,3,3]],{c:P.f2,n:14,sh:[.8,1.35]});an(THR,2);for(let i=0;i<7;i++){if(br>0&&i===2||br>1&&(i===5||i===0))continue;const a=i/7*TAU,c=cos(a),n=sin(a);rohr([[c*19,-4.6,n*19],[c*18.6,2,n*18.6],[c*14.4,7.4,n*14.4],[c*7,12,n*7]],[1.2,1,.8,.3],FL,4);kug(c*17.4,4.6,n*17.4,.9,.9,.9,G,{n:5,m:3})}
  yield;an(THR,.2);dreh([[-9.4,15,15],[-6.4,19.8,19.8],[-4.6,18.8,18.8]],{c:P.f,n:14,auf:1});for(let i=0;i<14;i++){const a=i/14*TAU,b=(i+.5)/14*TAU,c=(i+1)/14*TAU;haut([[cos(a)*19.4,-6,sin(a)*19.4],[cos(c)*19.4,-6,sin(c)*19.4]],[[cos(b)*18.6,-12,sin(b)*18.6],[cos(b)*18.6,-12.1,sin(b)*18.6]],P.f,P.g)}
  yield;an(THR,2);kug(0,-5,0,10,4,10,G,{n:9,m:4});if(br>0){kug(13,6,8,3.4,2.4,3.2,hell(P.g2),{n:6,m:3})}if(br>1)kug(-11,7,-9,3.8,2.6,3.6,hell(P.g2),{n:6,m:3});
  // Faeden
  yield;TK.forEach(([a,b],i)=>{const d=i%2?1:1.35;an(a,.2);rohr([[0,-1,0],[0,7,0],[0,14.6,0]],[2.5*d,1.9*d,1.5*d],P.f,6);an(b,.2);rohr([[0,-.6,0],[0,8,0],[0,17,0]],[1.5*d,1.1*d,.1],P.f2,5);an(b,2);kug(0,6,0,1.8*d,1.3,1.8*d,G,{n:5,m:3})});
  // Leib: Korsett aus Gold, Rock aus Flossen
  yield;an(HIP,.2);dreh([[-6,8.6,8.6],[-2,7,7.4],[3,4.6,5.2],[6,4.2,4.8]],{c:P.stoff||P.f2,n:10,sh:[.8,1.2]});an(HIP,.6);dreh([[2,4.9,5.6],[4,4.8,5.5]],{c:P.m,n:10});for(let i=0;i<8;i++){const a=i/8*TAU;an(HIP,.1);haut([[cos(a-.36)*7.4,-3,sin(a-.36)*7.4],[cos(a+.36)*7.4,-3,sin(a+.36)*7.4]],[[cos(a)*13,-9,sin(a)*13],[cos(a)*13,-9.1,sin(a)*13]],P.f,P.g)}
  yield;an(CH,.2);dreh([[-1,4.2,4.8],[4,5,6.4],[8,4.8,7.2],[11,3,4.6],[13,1.9,2]],{c:P.haut,n:10,sh:[.95,1.08]});an(CH,.7);dreh([[-.6,4.8,5.4],[3.4,5.7,6.9],[6.6,5.6,7],[7.8,4.6,6.4]],{c:P.m,n:10,sh:[.8,1.15]});an(CH,2);kug(5.6,5.6,0,1.2,1.8,1.6,G,{n:6,m:4});
  yield;for(const s of SEI){if(!(br>1&&s>0)){an(CH,.6);dreh([[7,3.6,3.4,0,s*8],[10,3.4,3.2,0,s*8.6],[12.6,1,1,-.6,s*9]],{c:P.m,n:7});for(let i=0;i<3;i++){an(CH,.4);zahn([-1+i,11,s*9],[-4+i*2.6,17-i*1.4,s*(13+i*1.6)],1.2,P.a,4)}}else{an(CH,2);kug(0,9.4,s*7.6,2.4,1.8,2.4,G,{n:6,m:3})}}
  // Kragen aus Flossenstrahlen
  yield;for(let i=0;i<5;i++){const a=-1.1+i*.55,e=[-5.4-3*cos(a),12+11*cos(a*.8),sin(a)*13];an(CH,.4);zahn([-2.4,10.6,sin(a)*3],e,.8,P.a,4);if(i<4){const b=a+.55,f=[-5.4-3*cos(b),12+11*cos(b*.8),sin(b)*13];an(CH,.1);haut([[-2.4,10.6,sin(a)*3],mul(add(e,[-2.4,10.6,sin(a)*3]),.5),mi([-2.4,10.6,sin(a)*3],e,.93)],[[-2.4,10.6,sin(b)*3],mul(add(f,[-2.4,10.6,sin(b)*3]),.5),mi([-2.4,10.6,sin(b)*3],f,.93)],P.f2,P.f)}}
  // Arme
  yield;for(const[o,s]of[[UAR,1],[UAL,-1]]){an(o,.2);rohr([[0,-1,0],[0,5,0],[0,9.6,0]],[2.4,2.1,1.7],P.haut,7);an(o+1,.2);rohr([[0,-.6,0],[0,4,0],[0,9,0]],[1.8,1.7,1.3],P.haut,7);an(o+1,.6);dreh([[4,2.4,2.4],[8.4,2,2]],{c:P.m,n:7});an(o+1,.1);haut([[-1.6,1,0],[-1.6,5,0]],[[-7,-2,0],[-5,3,0]],P.f2,P.f);an(o+2,.2);kug(0,1.4,0,1.9,2.1,1.9,P.haut,{n:7,m:4})}
  // Kopf, Haar, Krone
  yield;an(HD,.2);dreh([[-1,2,2],[1,3.6,3.4,.4],[4,4.6,4.4,.3],[7.6,4.5,4.5,0],[10,2.8,2.9,-.2],[10.8,.6,.6,-.2]],{c:P.haut,n:10,sh:[.95,1.08]});an(HD,2);for(const s of SEI)kug(4.4,4.9,s*1.9,.7,.95,1.15,hell(P.g2),{n:6,m:4});an(HD);for(const s of SEI)rohr([[4.6,6.6,s*.7],[4.4,7.1,s*2],[3.6,6.7,s*3.4]],[.35,.5,.2],P.f2,4);an(HD);rohr([[4.4,2.2,-1],[4.8,2,0],[4.4,2.2,1]],[.2,.45,.2],P.tief,4);
  yield;an(HD,.1);dreh([[2,4.4,4.6,-1.8],[6,5.2,5.4,-1.4],[10.6,4,4.2,-1],[12,1,1,-1]],{c:P.f,n:9,sh:[.8,1.15]});an(HD,.8);dreh([[8.6,5,5.2,-.3],[10.4,5.3,5.5,-.3]],{c:P.m,n:10});for(let i=0;i<7;i++){const a=-1.8+i*.6,h=i===3?10:7-abs(i-3);if(br>0&&i===5||br>1&&i===1)continue;an(HD,.5);zahn([cos(a)*4.8-.3,9.8,sin(a)*5],[cos(a)*6.6-.3,10+h,sin(a)*7],1.3,i%2?P.a:P.m,4)}an(HD,2);kug(5,10,0,.9,1.3,1.1,G,{n:6,m:4});
  yield;for(const s of SEI){an(HD,.2);haut([[1,4,s*4.2],[0,7,s*4.4]],[[-3,3,s*9],[-3,9,s*9]],P.f,P.g)}
  yield;for(let j=0;j<4;j++){const t=j%2;an(ZUS+j,.1);rohr([[0,-1,0],[0,HL*.5,0],[0,HL+1,0]],t?[3,2.2,.2]:[3.8,3.7,2.9],t?P.f:P.f2,6)}
  // Dreizack
  yield;an(WPN,.7);rohr([[0,-20,0],[0,0,0],[0,18,0]],[.8,1,.9],P.m,6);an(WPN,.8);kug(0,17.6,0,2,1.6,2,P.m2,{n:7,m:4});rohr([[0,18,-6],[0,17,-3],[0,18,0],[0,17,3],[0,18,6]],[1,1.2,1.3,1.2,1],P.m,5);for(const z of[-6,0,6]){const h=z?28:32;rohr([[0,18,z],[0,h-4,z*1.06]],[1,.95],P.m,5);an(WPN,2);dreh([[h-4.6,.5,.5,0,z*1.06],[h-3,1.4,2.2,0,z*1.06],[h+3,.05,.05,0,z*1.06]],{c:G,n:4});an(WPN,.8)}an(WPN,2);kug(0,-20.6,0,1.4,1.8,1.4,G,{n:5,m:3})},
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),s1=sin(tk*.05),s2=sin(tk*.033+1),bl=.5+.5*sin(tk*.085);
  // rh/lh Haende, wd Schaft, n Neigung, g Drehung, y Hoehe, q Glocke (0 weit, 1 schmal), w Faeden auseinander, c Brust-Neigung, d Blick
  const Z={rh:[7,31+s1*.6,13],lh:[6,24+s2,-13],wd:[.12,1,.06],n:.02*s1,g:0,r:.02*s2,y:3+1.6*s1,q:.15+.25*bl,w:.2,c:.05,d:[1,-.12,0]};let r=.18;
  if(a==='steigt'){const u=st(k,4,44);Object.assign(Z,{y:-78*(1-u)+3,g:(1-u)*9,q:.8*(1-u),w:.8*u,rh:[4,36+8*u,12],lh:[3,34+6*u,-14]});r=k<2?1:.5}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,14),v=st(k,14,22)*(1-st(k,42,54));Object.assign(Z,{rh:mi([3,30,10],[3,47,17],v),lh:mi([5,28,-6],[3,45,-18],v),wd:[-.1,1,.25*v],c:mix(.4*u,-.3,v),d:[1,.3*v+.05*sin(k*1.6)*v,0],y:4+9*v,q:mix(.9*u,0,v),w:v});r=.3}
  else if(a==='a1'||a==='a1b'){const f=(h)=>[st(k,h-34,h-10),ab(z01((k-h+6)/7))*(1-st(k,h+12,h+28))],A=a==='a1b'&&k>50?f(82):f(42),u=A[0],v=A[1];Object.assign(Z,{rh:mi([-6,37,14],[19,30,7],v),lh:mi([12,31,-10],[-3,26,-14],v),wd:mi([1,.02,-.06],[1,-.2,-.1],v),g:mix(.45*u,-.12,v),c:mix(-.12,.35,v),n:mix(-.1*u,.12,v),q:mix(.2,.9,v),y:5});if(u<.05){Z.rh=[7,31,13];Z.wd=[.4,1,0]}r=v>.02?.6:.25}
  else if(a==='a2'){const u=st(k,0,12)*(1-st(k,58,72)),w=k*.2;Object.assign(Z,{rh:mi([7,31,13],[12+5*cos(w),40,3+5*sin(w)],u),lh:mi([6,24,-13],[8,34,-13],u),wd:mi([.12,1,.06],[.35*cos(w+.6)-.25,-1,.35*sin(w+.6)],u),g:0,c:.12,y:7*u+2,q:.4+.4*sin(k*.3),w:.6*u});r=.4}
  else if(a==='a3'){const u=st(k,0,12),j=(k-10)%20,v=k>9&&k<96?max(0,1-j/9):0;Object.assign(Z,{rh:mi([7,31,13],[2,44+6*v,10],u),lh:[7,30+4*v,-16],wd:[-.08,1,0],c:-.12,d:[1,.05,0],y:7+3*v,q:.8*v,w:.3+.4*v});r=.35}
  else if(a==='a4'){const u=st(k,0,28),v=st(k,30,36);Object.assign(Z,{rh:mi([4,24,9],[5,37,20],v),lh:mi([4,24,-9],[5,36,-20],v),wd:mi([.1,1,-.2],[.2,1,.5],v),c:mix(.35*u,-.2,v),y:mix(3-2*u,12,v),q:mix(1.1*u,-.1,v),w:mix(0,1,v)});r=v?.5:.25}
  else if(a==='a5'){const f=h=>ab(z01((k-h+7)/7))*(1-st(k,h+10,h+26)),v=max(f(66),f(118)),u=k<92?st(k,4,40):st(k,92,108);Object.assign(Z,{rh:mi([4,46,4],[13,27,2],v),lh:mi([4,43,-4],[13,24,-3],v),wd:[.12,-1,0],c:mix(-.3*u,.5,v),n:mix(-.1*u,.12,v),y:mix(4+15*u,-3,v),q:mix(1*u,-.2,v),w:v,d:[1,mix(.1,-.5,v),0]});r=v>.02?.62:.2}
  else if(a==='ko'){const u=st(k,0,44),v=ab(z01((k-46)/22)),s=st(k,92,128);Object.assign(Z,{g:sin(k*.35)*.7*(1-v),r:.3*sin(k*.5)*(1-v)+1.05*v,n:.2*v,y:mix(5+7*u,-9,v)-26*s,rh:mi([3,43,18],[6,17,22],v),lh:mi([5,42,-18],[8,20,-8],v),wd:mi([.3,1,.5],[1,.1,.5],v),c:mix(-.35,.2,v),d:[1,mix(.6,-.5,v),0],q:mix(.5+.5*sin(k*.9),-.3,v),w:mix(1,.5,v)});r=.35}
  else if(a==='lauf'){Object.assign(Z,{n:klemm(x.vf*.16,-.2,.24),q:.1+.75*max(0,sin(tk*.16)),y:4+2.4*sin(tk*.16-1),w:.1,rh:[6,32,13],wd:[.25,1,.08]})}
  const B=folgt(x,Z,r),R=rot(B.g,B.n,B.r),se=wurzel(x,R,[0,B.y,0]),bq=B.q,sx=1-.17*bq;
  x.setz(THR,[mul(R[0],sx),mul(R[1],1+.3*bq),mul(R[2],sx)],add([0,B.y,0],ap(R,[0,15,0])));
  const hp=[0,27.5+3.4*bq,0];se(HIP,rot(0,B.c*.4,0),hp);const Rc=rot(0,B.c,0),cb=add(hp,ap(rot(0,B.c*.4,0),[0,6,0]));se(CH,Rc,cb);const ko=add(cb,ap(Rc,[.6,13.4,0])),d=nrm(B.d),Zk=nrm(crs(d,[0,1,0])),Yk=crs(Zk,d);se(HD,[d,Yk,Zk],ko);
  const dy=cb[1]-33.5;for(const[o,s,h]of[[UAR,1,B.rh],[UAL,-1,B.lh]]){const e=bein2(se,o,add(cb,ap(Rc,[0,9.6,s*7.6])),[h[0],h[1]+dy,h[2]],9.6,9,[-.5,-.8,s*.7]);se(o+2,rot(0,0,0),e);if(s>0){const Y=nrm(B.wd),Zw=nrm(quer([0,0,1],Y));se(WPN,[crs(Y,Zw),Y,Zw],e)}}
  // Haar treibt nach hinten, Faeden haengen und wellen
  for(const j of[0,1]){const s=j?-1:1,o=add(ko,ap([d,Yk,Zk],[-4,7.4,s*2.6])),t=tk*.07+j*2;kette(se,[o,add(o,[-7,-2+2*sin(t),s*3+1.5*sin(t*.8)]),add(o,[-13,-7+3*sin(t-1),s*6+3*sin(t*.8-1)]),add(o,[-18,-13+4*sin(t-2),s*7+4*sin(t*.8-2)])],[ZUS+j*2,ZUS+1+j*2],HL,[0,1,0])}
  const vf=x.vf*5,vs=x.vs*5;TK.forEach((b,i)=>{const w=i/7*TAU+.2,c=cos(w),n=sin(w),t=tk*.075+i*1.3,o=[c*9,10,n*9],q=10+9*B.w-4*bq;kette(se,[o,[c*(q+1.5*sin(t))-vf*.5,2,n*(q+1.5*sin(t))-vs*.5],[c*(q+2+3*sin(t-1))-vf*1.2,-7,n*(q+2+3*sin(t-1))-vs*1.2],[c*(q+1+4*sin(t-2))-vf*2,-17-3*bq,n*(q+1+4*sin(t-2))-vs*2]],b,15.5,[c,0,n])})});

 // =====================================================================================
 // SCHMIEDEKOLOSS: ein Hochofen auf vier Beinen. Rechts der Hammer, links die Kette mit der Kugel, vorn die Ofentuer, oben zwei Schlote
 // =====================================================================================
 const KB=[[THR,SHR,FTR,9.5,10],[THL,SHL,FTL,9.5,-10],[TAB,TAB+1,CRE,-10,10],[CRE+1,CRE+2,CRE+3,-10,-10]],KL=[ZUS+1,ZUS+2,ZUS+3,ZUS+4];
 neu('koloss',{takt:1.5},function*(C){const P=C.P,br=C.br,G=hell(P.g),nagel=(x,y,z,r=.9)=>kug(x,y,z,r,r,r,P.a,{n:5,m:3});
  // Kessel: Tonne mit Eisenbaendern
  yield;an(HIP,.35);dreh([[-13,9,9.6],[-11,14.6,15],[-3,17.4,17.8],[6,17,17.4],[12,13.4,14],[15,8,8.4]],{c:P.haut,n:12,e:.8,sh:[.72,1.12]});for(const[y,q]of[[-8,16.4],[7.4,16.8]]){an(HIP,.7);dreh([[y-1.4,q,q*1.02],[y,q+1.2,q*1.02+1.2],[y+1.4,q,q*1.02]],{c:P.m,n:12,e:.8,auf:1})}
  yield;an(HIP,.8);for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;if(cos(a)>.8)continue;const e=v=>Math.sign(v)*Math.pow(abs(v),.8);nagel(e(cos(a))*17.4,7.4,e(sin(a))*17.8,1.1);nagel(e(cos(a))*17.2,-8,e(sin(a))*17.4,1.1)}
  // Ofenloch mit Glut, Rahmen
  yield;an(HIP,2);kug(13.6,-1.6,0,4.4,6.6,8,hell(P.g2),{n:9,m:5});an(HIP,.7);{const F=[[17,-8.4,-8.4],[18.2,-1.6,-9.8],[17.6,5,-7],[17.8,6.6,0],[17.6,5,7],[18.2,-1.6,9.8],[17,-8.4,8.4],[16.6,-9.4,0],[17,-8.4,-8.4]];rohr(F,1.6,P.m,5)}
  // Seitliche Schlitze: hier kommen die anderen zwei Flammen heraus
  yield;for(const s of SEI)for(let i=0;i<3;i++){an(HIP,2);rohr([[-11+i*2.4,-4,s*(13.6+i*1.5)],[-11.4+i*2.4,3.4,s*(14+i*1.5)]],[1,1],G,4)}
  yield;for(const[y,z,n]of br>1?[[2,-15,1],[-5,15,1],[8,6,0]]:br>0?[[2,-15,1]]:[]){an(HIP,2);kug(8,y,z,3.6,3,2.4,G,{n:6,m:4});an(HIP,.3);for(let i=0;i<4;i++){const a=i*1.57+.5;zahn([8+cos(a)*3,y+sin(a)*3,z],[8+cos(a)*5.4,y+sin(a)*5,z*1.26],1.1,P.m2,4)}}
  // Deckel mit Schloten
  yield;an(CH,.35);dreh([[-1,11,11.4],[2,10,10.4],[5,6,6.4]],{c:P.haut2,n:10,sh:[.85,1.15]});for(const s of SEI){const h=br>1&&s>0?8:17;an(CH,.5);dreh([[0,3.8,3.8,-6,s*6],[h-3,3.1,3.1,-7,s*6.6],[h-2.4,4.2,4.2,-7,s*6.6],[h,4.2,4.2,-7,s*6.6]],{c:P.m2,n:8,sh:[.9,1.3]});an(CH,2);kug(-7,h+.2,s*6.6,3,1.2,3,G,{n:7,m:3});an(CH,.7);dreh([[5,4,4,-6.3,s*6.2],[6.6,4,4,-6.3,s*6.2]],{c:P.a,n:8})}
  // Kopf: Helm mit Sehschlitz
  yield;an(HD,.4);dreh([[-3,5.6,6],[1,6.6,7],[6,6,6.4],[9,3.6,4],[10,1,1]],{c:P.haut,n:9,e:.8,sh:[.8,1.15]});an(HD,2);kug(5.4,3.6,0,1.6,1.2,4.4,hell(P.g2),{n:8,m:4});an(HD,.7);rohr([[5.6,5.6,-5],[7.4,5.4,0],[5.6,5.6,5]],[1.1,1.4,1.1],P.m,5);dreh([[-3,1.2,1.2,6,-2],[0,1.4,1.4,7,-2]],{c:P.m,n:5});dreh([[-3,1.2,1.2,6,2],[0,1.4,1.4,7,2]],{c:P.m,n:5});for(const s of SEI)if(!(br>0&&s<0)){an(HD,.6);horn([[0,6,s*5],[1,9,s*9.4],[4,14,s*10.4]],[2,1.6,.05],P.a,6)}
  // Ofentuer: zwei Klappen am Gelenk rechts
  yield;an(ZUS,.5);dreh([[-6.8,1,5.4,0,-6],[-2,1.6,7,0,-6.6],[3,1.5,6,0,-6.4],[5.6,.9,3.6,0,-6]],{c:P.m2,n:8,e:.6,sh:[.9,1.25]});an(ZUS,2);for(let i=0;i<3;i++)rohr([[1.7,-3.8,-3.6-i*3],[1.8,2.6,-3.6-i*3]],[.8,.8],G,4);an(ZUS,.8);nagel(1.4,-5.4,-2.4);nagel(1.4,4.4,-2.6);
  // Beine
  yield;KB.forEach(([o,u,f],i)=>{an(o,.4);rohr([[0,-1.4,0],[0,5,0],[0,10,0]],[4.8,4.4,3.6],P.haut2,7);an(o,.7);nagel(0,-.4,0,3.4);an(u,.4);dreh([[-1.4,3.4,3.4],[2,4.4,4.4],[8,5.2,5.2],[9.6,4.2,4.2]],{c:P.haut,n:7,sh:[.8,1.1]});an(f,.5);dreh([[-2.4,6,6],[-.6,6.4,6.4],[1.8,3.6,3.6]],{c:P.m2,n:7,sh:[.8,1.2]});an(f,.6);for(const z of[-1,0,1])rohr([[4.4,-.8,z*3],[8,-1.6,z*3.8]],[1.7,.9],P.m,4)});
  // Arme
  yield;for(const o of[UAR,UAL]){an(o,.6);kug(0,-.6,0,5.8,5.4,5.8,P.m,{n:8,m:5});an(o,.4);rohr([[0,0,0],[0,7,0],[0,14,0]],[3.6,3.2,3],P.haut2,7);an(o+1,.6);kug(0,0,0,3.8,3.6,3.8,P.a,{n:7,m:4});an(o+1,.4);dreh([[0,3,3],[4,4.4,4.4],[11,5.2,5.2],[13,4,4]],{c:P.haut,n:8,sh:[.85,1.12]});an(o+1,2);dreh([[7,5.1,5.1],[8,5.4,5.4]],{c:G,n:8,auf:1});an(o+2,.4);kug(0,1.6,0,4,3.8,4,P.m2,{n:7,m:4})}
  // Hammer: Kopf quer, Schlagflaeche glueht
  yield;an(WPN,.3);rohr([[0,-10,0],[0,18,0]],[1.7,1.7],P.f2,6);an(WPN,.6);orte([0,21,0],rot(0,0,1.5708),()=>{dreh([[-11,5.4,5.4],[-9.6,7,7],[-5,6.4,6.4],[5,6.4,6.4],[9.6,7,7],[11,5.4,5.4]],{c:P.m,n:8,e:.62,sh:[.85,1.1]});W.GL=2;for(const s of SEI)dreh([[s*10.6,5.2,5.2],[s*11.6,4.4,4.4]],{c:G,n:8,e:.62});W.GL=.7;dreh([[-1.8,7,7],[1.8,7,7]],{c:P.a,n:8,e:.62,auf:1})});
  // Kette und Kugel
  yield;KL.forEach((b,i)=>{an(b,.6);for(let j=0;j<2;j++){const y=1.6+j*5.6;if(j%2)dreh([[y-2.4,.7,1.9],[y,1,2.6],[y+2.4,.7,1.9]],{c:P.m,n:6});else dreh([[y-2.4,1.9,.7],[y,2.6,1],[y+2.4,1.9,.7]],{c:P.m,n:6})}});
  yield;an(ZUS+5,.5);kug(0,0,0,7,7,7,P.m2,{n:9,m:6});for(let i=0;i<8;i++){const a=i*2.4,y=1-2*(i+.5)/8,q=Math.sqrt(1-y*y),v=[cos(a)*q,y,sin(a)*q];an(ZUS+5,.5);zahn(mul(v,6),mul(v,11.4),2,P.a,4)}an(ZUS+5,2);kug(0,0,0,7.3,2,7.3,G,{n:9,m:3})},
 x=>{const{p,tk,S}=x,a=x.art,k=at0(x),s1=sin(tk*.045),f0=S.ph*TAU;
  // l Leibhoehe, n g r Neigung Drehung Rolle, y Hub, rh/lh Haende, wd Hammerstiel, t Tuer, k Kopf-Blick, ku Kugelort, c Deckel huepft, b Beine eingezogen
  const Z={l:25+.5*s1,n:0,g:0,r:0,y:0,rh:[17,17,26],lh:[15,17,-25],wd:[.35,1,.1],t:.06,k:[1,-.12,0],ku:[24,6,-25],c:.3*max(0,s1),b:0};let r=.18,ro=0,wir=0;
  if(a==='steigt'){const u=st(k,4,46);Object.assign(Z,{y:-64*(1-u)+.8*sin(k*1.4)*(1-u),r:.05*sin(k*1.1)*(1-u),t:.1+.6*u,ku:[24,6,-25],rh:[14,26+12*u,22]});r=k<2?1:.4}
  else if(a==='bruell'||a==='wut'){const u=st(k,0,12),v=st(k,12,18)*(1-st(k,44,54));Object.assign(Z,{l:mix(25-6*u,28,v),n:mix(.1*u,-.16,v),rh:mi([16,20,22],[8,46,27],v),lh:mi([16,20,-22],[10,34,-31],v),wd:[-.1,1,.2],t:1.7*v,k:[1,.25*v,0],c:v*(2+1.6*sin(k*1.8)),r:.03*sin(k*1.9)*v,ku:[14,14,-42]});r=.35}
  else if(a==='a1'){const u=st(k,0,22),v=ab(z01((k-31)/7)),s=st(k,58,82);Object.assign(Z,{l:mix(25+2*u,19,v),n:mix(-.2*u,.24,v),g:mix(.25*u,-.1,v),rh:mi([2,55,18],[31,14,7],v),lh:[8,22,-27],wd:mi([-.7,1,.05],[1,.04,-.08],v),k:[1,mix(.2,-.4,v),0],t:.1+.5*v,c:3*v*(1-st(k,42,56))});if(s>0){Z.l=mix(Z.l,25,s);Z.n*=1-s;Z.rh=mi(Z.rh,[17,17,26],s);Z.wd=mi(Z.wd,[.35,1,.1],s)}r=v>0&&s===0?.65:.24}
  else if(a==='a2'){const j=(k-20)%16,v=k>12&&k<92?max(0,1-abs(j-2)/6):0,u=st(k,0,16);Object.assign(Z,{l:25-4*v,n:-.12*u+.1*v,rh:mi([12,44,24],[23,17,20],v),wd:mi([-.4,1,.1],[1,.1,0],v),lh:[13,24,-27],c:5*v,t:.2+.4*v,k:[1,.3,0]});r=.5}
  else if(a==='a3'){const u=st(k,0,20);Object.assign(Z,{l:25-8*u+.7*sin(k*1.9)*u,n:-.14*u,rh:mi([17,17,26],[10,24,17],u),lh:mi([15,17,-25],[10,24,-17],u),wd:mi([.35,1,.1],[-.9,.5,-.6],u),ku:[-6,30,-18],b:st(k,34,46),t:0,k:[1,-.3,0],c:.7+.7*sin(k*1.7)});r=.3}
  else if(a==='rollt'){Object.assign(Z,{l:21,n:0,rh:[8,26,17],lh:[8,26,-17],wd:[-.9,.4,-.7],ku:[-5,22,-20],b:1,t:0,c:0});ro=1;r=.5}
  else if(a==='matt'){const u=1-st(k,58,78);Object.assign(Z,{l:25-9*u,r:.13*sin(k*.16)*u,n:.12*u+.06*sin(k*.21)*u,rh:mi([17,17,26],[17,6,27],u),lh:mi([15,17,-25],[16,7,-25],u),wd:mi([.35,1,.1],[1,-.05,.3],u),k:[1,-.5*u+.1,.5*sin(k*.16)*u],t:.8*u,c:1.6*u*abs(sin(k*.3)),b:.25*u});r=.3}
  else if(a==='a4'){const u=st(k,0,14)*(1-st(k,p.wut?92:54,p.wut?108:70)),w=k*mix(.12,.36,st(k,4,40));Object.assign(Z,{l:25-2*u,g:.12*sin(w)*u,r:.06*cos(w)*u,lh:mi([15,17,-25],[4,46,-14],u),rh:[13,19,24],k:[1,.05,0],t:.3*u});wir=u;S.kw=w;r=.35}
  else if(a==='a5'){const u=st(k,0,30),v=st(k,42,50)*(1-st(k,174,190));Object.assign(Z,{l:mix(25-5*u,28,v),n:mix(.05*u,-.06,v),rh:mi([13,20,23],[3,34,30],v),lh:mi([13,20,-23],[3,34,-30],v),wd:[.1,1,.5],t:2.1*max(v,.25*u),c:v*(3+2*sin(k*.9)),k:[1,.2*v,0],ku:[2,18,-44],r:.03*sin(k*1.1)*v});r=.3}
  else if(a==='ko'){const u=st(k,0,44),v=ab(z01((k-46)/12)),s=st(k,94,128);Object.assign(Z,{l:mix(25-3*u,13,v),n:mix(.14*sin(k*.6),.1,v),r:mix(.14*sin(k*.45),.24,v),rh:mi([12,30+6*sin(k*.7),26],[20,2,30],v),lh:mi([12,28+6*sin(k*.6),-26],[19,3,-28],v),wd:mi([-.3,1,.4],[1,0,.5],v),t:1.9,c:(1-v)*(3+3*sin(k*1.3))+16*v,k:[1,mix(.4,-.8,v),0],y:-30*s,b:.6*v});r=v?.5:.35}
  else if(a==='lauf'){const c=cos(f0),n=sin(f0);Object.assign(Z,{l:25+1.1*cos(f0*2),r:.05*n,n:.03,c:1.4*max(0,sin(f0*2)),rh:[17-3*c,17,26],lh:[15+3*c,17,-25],k:[1,-.14,.05*n],ku:[21+3*c,5,-26]})}
  const B=folgt(x,Z,r);S.rw=ro?(S.rw||0)+(x.dt||0)*.24:0;const Rw=rot(B.g,B.n,B.r),Rr=ro?rot(0,S.rw,0):null,m=[0,21,0],R=Rr?mm(Rw,Rr):Rw,o=Rr?sub(m,ap(R,m)):[0,B.y,0],se=wurzel(x,R,o),hp=[0,B.l,0];
  se(HIP,rot(0,0,0),hp);se(CH,rot(0,-.05*B.c,.03*B.c*sin(tk*.7)),add(hp,[0,13.4+B.c,0]));const d=nrm(B.k),Zk=nrm(crs(d,[0,1,0])),Yk=crs(Zk,d);se(HD,[d,Yk,Zk],add(hp,[9.6,15.4+B.c*.3,0]));
  const t=-B.t;se(ZUS,rot(t,0,0),add(hp,[18,-1.6,8.8]));
  // Hand, Hammer, Kette
  const dl=B.l-25,hr=bein2(se,UAR,add(hp,[2,7,18]),[B.rh[0],max(4,B.rh[1]+dl),B.rh[2]],14,13,[-.5,-.4,.8]),hl=bein2(se,UAL,add(hp,[2,7,-18]),[B.lh[0],max(4,B.lh[1]+dl),B.lh[2]],14,13,[-.5,-.4,-.8]);se(HAR,rot(0,0,0),hr);se(HAL,rot(0,0,0),hl);
  {const Y=nrm(B.wd),Zw=nrm(quer([0,0,1],Y));se(WPN,[crs(Y,Zw),Y,Zw],hr)}
  let ku=B.ku.slice();if(wir>0){const w=S.kw;ku=mi(ku,[cos(w)*60,17,-sin(w)*60],wir)}if(!ro)ku[1]=max(7,ku[1]);const m1=mi(hl,ku,.5);m1[1]-=wir>0?1:5;kette(se,[hl,m1,ku],KL,11);se(ZUS+5,rot(tk*.05*(wir?4:.2),0,0),ku);
  // Beine im Kreuzgang
  const lau=a==='lauf';KB.forEach(([b1,b2,b3,X,Zf],i)=>{const u=((S.ph||0)+(i===0||i===3?0:.5))%1,g=lau?[u<.6?mix(5.4,-5.4,u/.6):mix(-5.4,5.4,(u-.6)/.4),u<.6?0:5*sin((u-.6)/.4*PI)]:[0,0],su=add(hp,[X*.92,-7,Zf*.95]),T=[0,1,2].map(q=>[Rw[0][q],Rw[1][q],Rw[2][q]]),w=[X*1.5+g[0],2.6+g[1],Zf*1.55],z=Rr?w:ap(T,sub(w,[0,B.y,0])),e=mi(z,[X*1.05,B.l-13,Zf*1.1],B.b),q=bein2(se,b1,su,e,9.8,9.4,[Math.sign(X)*.8,.5,Math.sign(Zf)*.5]);se(b3,Rr?rot(0,0,0):T,q)})});

 // ---------------------------------------------------------- FARBEN. g Glut, g2 Auge, tief Rachen, f/f2 Flossen oder Flughaut, z Zahn
 const PAL={
  schlange:{haut:'#3f9c92',haut2:'#2f8084',bauch:'#e6f4cc',m:'#7ccfae',m2:'#1f5a60',a:'#f0e2c0',z:'#fff6e0',g:'#4affe6',g2:'#fff27a',tief:'#c02878',f:'#ff8a8a',f2:'#a83a9a'},
  drache:{haut:'#94688a',haut2:'#7a5078',bauch:'#f0cf9c',m:'#6a5078',m2:'#3a2c46',a:'#f4e6c8',z:'#fff4dc',g:'#ff8a24',g2:'#fff07a',tief:'#ff6a1a',f:'#ff9a3c',f2:'#b8323c'},
  koenigin:{haut:'#c8f2ea',haut2:'#8fd0d8',bauch:'#e8fff8',m:'#ffd45a',m2:'#c08a30',a:'#fff2cc',z:'#fff',g:'#6affea',g2:'#fff6a0',tief:'#7a3ad0',f:'#ffa6e4',f2:'#8a4ee0'},
  koloss:{haut:'#949cb0',haut2:'#6c7488',bauch:'#a8b0c0',m:'#b4bccc',m2:'#565e74',a:'#e8b058',z:'#e8ecf4',g:'#ff8a20',g2:'#ffe88a',tief:'#ff5a14',f:'#c86a3a',f2:'#8a4028'}};
 const WUT={schlange:[{},{g:'#c07aff',g2:'#ffd0ff'},{g:'#ff4aa8',g2:'#fff',f:'#ff4a78'}],drache:[{},{g:'#ffb42a',g2:'#fff'},{g:'#ffe04a',g2:'#fff',f:'#ffc03c',f2:'#e0401c'}],koenigin:[{},{g:'#ff6ad8',g2:'#fff',f:'#ff7ac8',f2:'#8a2a98'}],koloss:[{},{g:'#ffd040',g2:'#fff'}]};
 const CC=new Map(),farben=(kd,br,wu)=>{const key=kd+'b'+br+'w'+wu;let C=CC.get(key);if(!C)CC.set(key,C={scale:1,el:false,br,wu,P:Object.assign({},PAL[kd],WUT[kd][wu]||{}),key});return C};
 const GR={schlange:SK,drache:1.28,koenigin:1.36,koloss:1.32},BALK={schlange:1.15,drache:1.05,koenigin:1.2,koloss:1.1};let bk=0;
 const bruch=a=>{const u=a.maxhp>0?a.hp/a.maxhp:1;return u>.66?0:u>.33?1:2};
 // Gaeste bekommen wut nur als 0/1: die Phase folgt aus dem Leben, die Wut-Haltung geht vor
 const phase=a=>{const Z=BOSS2.ZAHL[a.kind],u=a.maxhp>0?a.hp/a.maxhp:1;if(!a.wut||!Z)return 0;let n=0;while(n<Z.ab.length&&u<=Z.ab[n])n++;return max(1,n)};
 const farbe=a=>farben(a.kind,bruch(a),phase(a));
 const ARTEN=['schlange','drache','koenigin','koloss'].filter(k=>FIG[k]);
 let J=null;const fertig=g=>{g.userData.mon3=1;return g};   // J: Form, die gerade entsteht
 const melde=kd=>{W.neu(kd);const N=H3D.NEU[kd];if(!N)return;N.kn={k:GR[kd],C:farbe,key:a=>farbe(a).key,
   h(a,h){if(!bk&&typeof MHB!=='undefined'){bk=1;Object.assign(MHB,BALK)}h.act=a.act==='die'?'ko':a.act==='walk'?'walk':a.ma?'light':'idle';h.mv=null;h.ma=a.act==='die'||a.act==='rise'?'':a.ma||'';h.boss=1;h.wut=phase(a);h.x=a.x;h.y=a.y},
   al:a=>a.act!=='die'?1:klemm((BOSS2.TOT-2-a.at)/14,0,1),vor:()=>[]};
  const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g};
  // Wird eine angefangene Form schon gebraucht, wird ihr Rest sofort fertig, sonst entsteht sie wie frueher am Stueck
  const b1=N.bau;N.bau=function(C,q){const j=J;if(j&&j.C===C&&!j.q===!q){J=null;try{return fertig(STUECK3.weiter(j,Infinity))}catch(e){console.error('BOSS3 '+j.k,e)}}return b1.apply(this,arguments)}};   // melde: eine Figur anmelden, auch fuer monster3d_twboss.js
 for(const kd of ARTEN)melde(kd);
 // ---------------------------------------------------------- VORBAUEN in der Pause vor der Bosswelle, ab ihrem ersten Bild: je Bild rund 1,6 ms (STUECK3 in helden3d_feind.js), wird die Zeit knapp 3 ms. Alle Bruchstufen, damit im Kampf nichts Neues entsteht
 const stufen=kd=>{const n=BOSS2.ZAHL[kd].ab,L=[[0,0]];if(n.length>1)L.push([0,1],[1,1],[1,2],[2,2],[2,1]);else L.push([1,0],[1,1],[2,1]);return L};
 function arbeite(){const V=typeof Wv!=='undefined'&&Wv;if(!V||!V.srv||!H3D.form.da){J=null;return}const S=V.srv,n=S.phase==='pause'?S.welle+1:S.welle,FO=H3D.form;if(n%5){J=null;return}const kd=MON.boss(S.w,n);if(!BOSS2.ZAHL[kd]||!FIG[kd])return;
  if(J&&(J.kd!==kd||J.q!==FO.q||FO.hat(J.k)))J=null;
  if(!J)for(const[br,wu]of stufen(kd)){const C=farben(kd,br,wu);if(FO.hat(C.key))continue;if(!STUECK3){FO.setz(C.key,H3D.NEU[kd].bau(C,FO.q));return}J=STUECK3.neu(C.key,FO.q,STUECK3.figur(kd,C,GEN[kd](C)));J.C=C;J.kd=kd;break}
  const j=J;if(!j)return;try{const g=STUECK3.weiter(j,S.phase==='pause'&&!(S.pt<120)?1.6:3);if(g){J=null;FO.setz(j.k,fertig(g))}}catch(e){J=null;console.error('BOSS3 '+j.k,e);FO.setz(j.k,H3D.NEU[kd].bau(j.C,FO.q))}}
 {const b0=H3D.begin;H3D.begin=function(){b0.apply(this,arguments);arbeite()}}
 return{farben,PAL,WUT,GR,BALK,ARTEN,melde,bruch,phase,stufen,arbeite,GEN,H:{an,hell,z01,len,mi,st,rahmen,wurzel,kette,bein2,folgt,haut,zahn,horn,bogenL,riss,at0,ap3,neu,fern},get offen(){return J}}})();
