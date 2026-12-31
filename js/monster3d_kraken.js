// Fallen Thrones - SURVIVAL: Figuren des grossen KRAKEN (tkraken) und seiner TENTAKEL (ktent). Nur Bild, nie Spielregel. Regeln: survival_kraken.js
// =====================================================================================
// Baukasten H3N.W mit eigenem Skelett wie monster3d_boss2.js: BEW liefert eine leere Pose, zusatz(x) setzt alle Knochen selbst.
// Glieder: Knochen zeigt mit Y nach vorn (vom Koerper weg), X ist der Ruecken, Z die Seite, Saugnaepfe auf -X. Figur blickt nach +x, y oben, z rechts.
// Kraken: Mantel, Augen, Lid, Spitze, zwei Flossen, dazu vier lange Arme vorn (4 Glieder) und vier kurze hinten (2 Glieder). Haltung nur aus act, ma, at, hp, wut.
const KRAKEN3=(()=>{
 if(typeof KRAKEN==='undefined'||!KRAKEN||typeof H3N==='undefined'||!H3N||typeof H3D==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,dr,dreh,kug,rohr,flach,klemm,auf,ab,weich,D,BEW,FIG,mix}=W,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},hell=c=>Q.hot(c,1.4),z01=v=>klemm(v,0,1),len=v=>Math.hypot(v[0],v[1],v[2]),st=(k,a,b)=>weich(z01((k-a)/(b-a)));
 // ---------------------------------------------------------- HELFER (wie monster3d_boss2.js, dort privat)
 const rahmen=(Y,h)=>{Y=nrm(Y);let X=quer(h,Y);if(!(len(X)>.5))X=quer([-Y[1]||.1,Y[0]||.1,.1],Y);return[X,Y,crs(X,Y)]};
 // Kette durch fuenf Stuetzpunkte im flachen Feld L (x,y,z je Punkt), gleich lange Glieder. Rechnet in festen Feldern, damit je Bild nichts weggeworfen wird
 const KP=new Float64Array(3*41),KA=new Float64Array(41),KO=[0,0,0],KE=[0,0,0];
 function kette(se,L,n,b,b0,N,l,h,dick){const m=8;let c=0;for(let i=0;i<n-1;i++){const a=max(0,i-1)*3,p=i*3,q=(i+1)*3,e=min(n-1,i+2)*3;for(let j=0;j<m;j++){const t=j/m,u=t*t,w=u*t;for(let k=0;k<3;k++)KP[c*3+k]=.5*(2*L[p+k]+(L[q+k]-L[a+k])*t+(2*L[a+k]-5*L[p+k]+4*L[q+k]-L[e+k])*u+(3*L[p+k]-L[a+k]-3*L[q+k]+L[e+k])*w);c++}}
  for(let k=0;k<3;k++)KP[c*3+k]=L[(n-1)*3+k];c++;KA[0]=0;for(let i=1;i<c;i++)KA[i]=KA[i-1]+Math.hypot(KP[i*3]-KP[i*3-3],KP[i*3+1]-KP[i*3-2],KP[i*3+2]-KP[i*3-1]);
  const T=KA[c-1]||1;let j=0;KO[0]=KP[0];KO[1]=KP[1];KO[2]=KP[2];for(let i=1;i<=N;i++){const s=T*i/N;while(j<c-2&&KA[j+1]<s)j++;const u=z01((s-KA[j])/((KA[j+1]-KA[j])||1));for(let k=0;k<3;k++)KE[k]=KP[j*3+k]+(KP[j*3+3+k]-KP[j*3+k])*u;
   const d=[KE[0]-KO[0],KE[1]-KO[1],KE[2]-KO[2]],q=len(d),F=rahmen(q<.01?[1,0,0]:d,h);h=F[0];se(b[b0+i-1],F,[KO[0],KO[1],KO[2]],klemm(q/l,.35,2.6),dick||1);KO[0]=KE[0];KO[1]=KE[1];KO[2]=KE[2]}}
 const folgt=(x,Zi,r)=>{const S=x.S;if(!S.kq){S.kq=Object.assign({},Zi,{A:Zi.A.slice()});return S.kq}const q=1-Math.pow(1-r,x.dt||0),B=S.kq;for(const k in Zi){if(k==='A'){const a=B.A,z=Zi.A;for(let i=0;i<z.length;i++)a[i]+=(z[i]-a[i])*q}else B[k]+=(Zi[k]-B[k])*q}return B};
 const zahn=(A,E,r,c,n=4)=>rohr([A,E],[r,.05],c,n),riss=(L,c,r=.5)=>rohr(L,L.map((_,i)=>i&&i<L.length-1?r:r*.4),hell(c),4);
 const haut=(A,B,c,c2)=>{const a=Q.col(c),b=Q.col(c2||c);for(let i=0;i<A.length-1;i++){dr(A[i],A[i+1],B[i+1],a,a,b);dr(A[i],B[i+1],B[i],a,b,b)}};
 const LEER=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[4,-6,8],L:[4,-6,-8],W:[.3,.9,.2],E:[1,0,0],N:[1,0,0],A:[0,0,4,0],B:[0,0,-4,0],s:[1,0,0]}),art=(p,a)=>p.steigt?'steigt':a==='ko'?'ko':p.ma||a;
 const GEN={},neu=(kd,fig,zus)=>{D[kd]={hh:12,ta:2,ha:15,kh:20,sh:[11,13],bm:7,oa:10,ua:11,hw:6,os:6,us:6,kn:2.6,ro:5,kl:4,takt:1.4,kk:1,zier:false,fx:false,art,zusatz:zus};BEW[kd]=()=>LEER;GEN[kd]=fig;FIG[kd]=C=>{for(const _ of fig(C));}};

 // =====================================================================================
 // KRAKEN
 // =====================================================================================
 const ARM=[[UAR,FAR,HAR,WPN],[UAL,FAL,HAL,SHD],[THR,SHR,FTR,TAB],[THL,SHL,FTL,TAB+1],[ZUS,ZUS+1],[ZUS+2,ZUS+3],[ZUS+4,ZUS+5],[ZUS+6,ZUS+7]],SPI=CRE,FLR=CRE+1,FLL=CRE+2,LID=CRE+3,
  WI=[.42,-.42,1.22,-1.22,1.95,-1.95,2.72,-2.72],GL4=12.5,GL2=17,DK=[4.7,3.8,2.8,1.8,.25];   // WI Winkel der Arme um den Leib, GL Laenge je Glied, DK Dicke
 // Ein Stueck Arm: Rohr mit hellem Bauch, Naepfen und Hornplatten auf dem Ruecken
 const armTeil=(b,L,r0,r1,P,G,o={})=>{an(b,.25);rohr([[0,-1.2,0],[0,L*.5,0],[0,L+1,0]],[r0,(r0+r1)/2*1.05,max(.2,r1)],o.c||P.haut,8);an(b,.1);rohr([[-r0*.4,-.6,0],[-r1*.4,L+.6,0]],[r0*.78,max(.15,r1*.78)],P.bauch,6);
  const n=o.n||3;an(b,.35);for(let i=0;i<n;i++){const y=(i+.5)/n*L,r=mix(r0,r1,y/L);for(const s of r>1.6?SEI:[0])dreh2([-r*1.02,y,s*r*.42],r*.4,P)}
  if(o.dorn){an(b,.45);for(let i=0;i<o.dorn;i++){const y=(i+.5)/o.dorn*L,r=mix(r0,r1,y/L);zahn([r*.8,y-1,0],[r*1.5+1.6,y+2.2,0],r*.42,P.m,4)}}
  an(b,2);for(const s of SEI)kug(r0*.35,L*.5,s*(r0+r1)*.49,.7,1.3,.6,G,{n:5,m:3})};
 const dreh2=([x,y,z],r,P)=>{kug(x,y,z,r*.5,r,r,P.napf,{n:6,m:3})};
 neu('tkraken',function*(C){const P=C.P,br=C.br,wu=C.wu,G=hell(P.g);
  // Leib: Kranz, aus dem die Arme wachsen
  an(HIP,.2);dreh([[-6,6,6],[-3,10,10.4],[2,12,12.6],[7,11.4,12]],{c:P.haut2,n:14,sh:[.8,1.1]});yield;
  // Mantel: hoch, bauchig, nach hinten gezogen
  an(CH,.25);dreh([[-3,10.6,11.4],[4,14.4,15],[13,17,17.4],[23,16.4,16.4],[32,12.8,12.6],[39,8.4,8.2],[42,6.6,6.4]],{c:P.haut,n:18,sh:[.78,1.16]});yield;
  // Ruecken- und Seitenplatten wie ein Panzer aus Muscheln
  for(let i=0;i<5;i++){const y=4+i*7.4,r=[14.6,17.2,17,14.4,10.6][i];an(CH,.5);for(const a of i%2?[PI-.42,PI+.42]:[PI-.86,PI,PI+.86]){const c=cos(a),s=sin(a);kug(c*r*.97,y,s*r*.97,3.2,5.2-i*.35,4.6-i*.35,i%2?P.m:P.m2,{n:7,m:4});zahn([c*r*1.08,y+1,s*r*1.08],[c*(r+7-i*.6),y+6.4,s*(r+7-i*.6)],1.7,P.a,4)}yield}
  // Leuchtmuster: drei Baender aus Tupfen
  an(CH,2);for(let b=0;b<3;b++)for(let i=0;i<7;i++){const a=-1.75+i*.583+(b%2?.29:0),y=9+b*9.4,r=[16.6,17,14][b];if(abs(a)<.62&&b<1)continue;kug(cos(a)*r,y+1.6*cos(a*3),sin(a)*r,.9,1.25-b*.15,1.25-b*.15,G,{n:6,m:3})}yield;
  // Bruch: Risse, durch die es leuchtet. In der Wut noch mehr, wie Glut unter der Haut
  if(br||wu){an(CH,2);const L=[];if(br>0)L.push([.75,30,-1],[-1.5,26,1]);if(br>1)L.push([-.55,34,1],[1.9,22,-1],[1.2,14,1]);if(wu)L.push([.3,38,1],[-1.05,14,-1],[2.4,30,1],[-2.4,30,-1],[-.2,22,1]);
   for(const[a0,y0,s]of L){const R=[];for(let i=0;i<5;i++){const a=a0+s*(i*.1+(i%2?.12:-.05)),y=y0-i*4.2,r=y>30?mix(13.4,8.6,(y-32)/7):y>13?17.3:mix(14.8,17.2,(y-4)/9);R.push([cos(a)*(r+.2),y,sin(a)*(r+.2)])}riss(R,wu?P.g2:P.g,wu?.85:.65)}yield}
  // Mantelspitze (haengt nach) mit Korallenkrone
  an(SPI,.25);dreh([[-3,7,6.8],[4,6.2,5.6],[11,3.8,3.2],[17,1.6,1.4],[20,.3,.3]],{c:P.haut,n:12,sh:[.9,1.2]});an(SPI,2);for(const s of SEI)kug(1,6,s*4.9,1.2,2,.9,G,{n:5,m:3});yield;
  an(CH,.5);for(let i=0;i<7;i++){const a=(i-3)*.42,g=1-abs(i-3)*.13,ab_=br>1&&(i===1||i===4)||br>0&&i===5,h=(ab_?.35:1)*g,r=11.6,c=cos(a),s=sin(a);const E=[c*(r+3.4*h+1),36+17*h,s*(r+5*h)];rohr([[c*r,32,s*r],[c*(r+3.6*h),36+8*h,s*(r+3*h)],E],[2.5*g,1.9*g,ab_?1.3:.2],P.a,6);if(!ab_){zahn([c*(r+3*h),36+7*h,s*(r+3*h)],[c*(r+7),36+12*h,s*(r+7)+2.6],1.1,P.a,4)}else{an(CH,2);kug(E[0],E[1],E[2],1.4,.8,1.4,G,{n:6,m:3});an(CH,.5)}if(i%3===2)yield}
  // Flossen
  for(const[b,s]of[[FLR,1],[FLL,-1]]){const T=[[-2,0,0],[2,-3,s*8],[-4,2,s*17],[-14,8,s*23],[-20,16,s*21]],U=[[-4,8,0],[-6,9,s*4],[-9,11,s*8],[-13,14,s*10],[-17,17,s*9]];an(b,.1);haut(T,U,P.f,P.f2);for(let i=1;i<5;i++){an(b,.4);rohr([U[0],T[i]],[1.3,.3],P.haut2,4)}an(b,2);for(let i=1;i<4;i++)kug((T[i][0]+U[i][0])/2,(T[i][1]+U[i][1])/2+.5,(T[i][2]+U[i][2])/2,1,.7,1,G,{n:5,m:3})}yield;
  // Gesicht: Wangen, grosse Augen, Schnabel
  an(HD,.25);kug(9.5,1,0,7,7.4,12,P.haut,{n:12,m:6});for(const s of SEI){an(HD,.3);kug(11.4,4.4,s*7.4,5,5.8,5.4,P.haut2,{n:9,m:5});an(HD,2);kug(13.8,4.6,s*7.8,3.9,4.4,4.2,hell(P.auge),{n:11,m:6});an(HD);kug(17.2,4.6,s*8.2,.7,3.5,1.15,'#0a0410',{n:6,m:4});an(HD,2);kug(17.3,6.6,s*7.1,.6,.8,.7,'#ffffff',{n:5,m:3})}yield;
  if(br>1){an(HD,2);riss([[15,10.6,4.4],[18,6,8.4],[16,-.6,11.6]],P.g2,.7)}
  an(HD,.5);dreh([[-7,1.4,1.6,16],[-4.6,3.4,3.8,14.4],[-1.6,3.8,4.6,13]],{c:P.schn,n:8});zahn([17,-3,0],[20.6,-8.6,0],2.2,P.schn,5);an(HD,.45);for(const s of SEI)for(let i=0;i<3;i++)rohr([[13-i*2,-4,s*(4+i*2.4)],[16-i*2,-9,s*(5+i*2.8)],[14.6-i*2,-13.4,s*(5.4+i*3)]],[1.3,1,.15],i%2?P.f:P.haut,5);yield;
  // Lid: schwere Brauen aus Panzer. Senkt sich, wenn er schwach ist, steht schraeg in der Wut
  for(const s of SEI){an(LID,.5);kug(2.4,2.8,s*7.8,4.6,3,5.4,P.m2,{n:9,m:4});zahn([5,3.6,s*5.4],[8.4,5.4,s*3],1.4,P.a,4);zahn([4,4.4,s*9.8],[6.4,9.4,s*12.8],1.6,P.a,4);zahn([5,4.4,s*7.8],[8.6,8.4,s*8.6],1.4,P.a,4)}yield;
  // Arme
  for(let i=0;i<8;i++){const N=ARM[i].length,L=N===4?GL4:GL2,kurz=br>0&&i===3||br>1&&i===0||br>1&&i===5;for(let j=0;j<N;j++){const f=N===4?[j,j+1]:[j*2,j*2+2],k=i<4?1:.82,r0=DK[f[0]]*k,r1=DK[f[1]]*k;
    if(kurz&&j===N-1){an(ARM[i][j],.25);rohr([[0,-1.2,0],[0,L*.5,0]],[r0,r0*.86],P.haut,8);an(ARM[i][j],2);kug(0,L*.5,0,r0*.84,1.2,r0*.84,hell(P.g2),{n:7,m:3});continue}
    armTeil(ARM[i][j],L,r0,r1,P,G,{n:N===4?3:4,dorn:j<N-1?2:0,c:(i+j)%2?P.haut:P.haut3});if(j===N-1&&i<4){an(ARM[i][j],2);for(const s of SEI)haut([[0,L*.6,0],[0,L*.82,s*2.6],[0,L+2.6,0]],[[0,L*.6,0],[0,L*.8,s*.8],[0,L+2.4,0]],P.g,P.g)}}yield}},
 // ---- Haltung. l Leibhoehe, y Hub, n Neigung (+ nach vorn), g Drehung, r Rolle, m Mantel dick, h Mantel hoch, u Lid zu, fl Flosse, x vor. A: je Arm vier Punkte (Weite, Hoehe, Seite)
 x=>{const{p,tk,S}=x,a=x.art,k=p.at|0,w=p.wut?1:0,t=tk*(.045+w*.025),Zi=S.kz||(S.kz={l:13,x:0,y:0,n:0,g:0,r:0,m:1,h:1,u:0,fl:0,A:new Array(96).fill(0)}),A=Zi.A;let q=.2;
  Object.assign(Zi,{l:13+.5*sin(t),x:0,y:0,n:-.06+.03*sin(t*.7),g:0,r:.03*sin(t*.6),m:1+.025*sin(t),h:1-.02*sin(t),u:w?.35:.08,fl:.25*sin(t*1.3)});
  const arm=(i,v)=>{const o=i*12;for(let j=0;j<12;j++)A[o+j]=v[j]},misch=(i,v,u)=>{const o=i*12;for(let j=0;j<12;j++)A[o+j]+=(v[j]-A[o+j])*u};
  // Ruhe: Arme liegen in Boegen auf dem Boden, die Spitzen rollen sich
  for(let i=0;i<8;i++){const f=t+i*1.7,s=sin(f),c=cos(f*.8);if(i<4)arm(i,[18,9+2*s,2*c, 31,3.4,5*c, 41,3+1.5*c,3*s, 43+2*s,11+3*s,-5*c]);else arm(i,[16,8+1.5*s,2*c, 25,2.8,4*s, 33,2.4,3*c, 37,5+2*s,-2*s])}
  const HO=(i,h,b,z)=>[13+b*.3,h*.42,z*.3, 15+b*.6,h*.78,z*.8, 21+b,h+6,z, 30+b,h-2,z*1.6],
   BO=(i,l)=>[l*.36,7,0, l*.62,2.6,0, l*.86,2.2,0, l,2.6,0];   // HO hoch in die Luft, BO lang auf dem Boden
  if(a==='steigt'){const u=st(k,4,52);Zi.y=-92*(1-u);Zi.n=.3*(1-u)-.12;Zi.h=1.12-.12*u;for(let i=0;i<8;i++)misch(i,HO(i,58+6*sin(k*.2+i),6,9*sin(k*.17+i*2)),1-st(k,44,60));q=k<2?1:.4}
  else if(a==='lauf'){const f=S.ph*TAU;Zi.l=13+1.6*sin(f*2);Zi.m=1+.05*sin(f*2);Zi.h=1-.05*sin(f*2);Zi.n=.1;Zi.fl=.5*sin(f);for(let i=0;i<8;i++){const g=sin(f+i*2.4),v=max(0,g);misch(i,i<4?[17+4*g,9+8*v,0, 29+7*g,4+12*v,3*g, 39+9*g,2.6+9*v,0, 45+9*g,4+8*v,-3*g]:[15+3*g,8+5*v,0, 24+5*g,3+7*v,2*g, 32+6*g,2.4+5*v,0, 37+6*g,3+4*v,0],.85)}q=.32}
  else if(a==='auf'||a==='wut'){const e=a==='auf'?58:44,u=st(k,0,12),v=st(k,10,22)*(1-st(k,e,e+20));Zi.n=.34*u*(1-v)-.42*v;Zi.l=13-4*u*(1-v)+5*v;Zi.m=1+.12*u*(1-v)-.04*v+.03*sin(k*1.3)*v;Zi.h=1-.1*u*(1-v)+.12*v;Zi.u=.6*u*(1-v);Zi.fl=.9*v+.2*sin(k*.9)*v;for(let i=0;i<8;i++)misch(i,HO(i,(i<4?54:34)+7*sin(k*.5+i*1.9),i<4?14:6,(i%2?-1:1)*8+5*sin(k*.6+i)),v);
   if(a==='auf'&&k>84){const d=st(k,84,98)*(1-st(k,140,164));Zi.n+=.12*d;Zi.l-=2*d;for(let i=0;i<4;i++)misch(i,[20,16,0, 30,10,0, 35,-4,0, 36,-22,0],d)}q=.36}
  else if(a==='a1'||a==='a1w'){const kk=a==='a1w'?(k<32?k:k<62?k-14:k-44+0):k,z=a==='a1w'&&k>=32?k<62?k-30:k-60:k,u=st(z,4,34),v=ab(z01((z-37)/7)),r=st(z,66,80);Zi.n=-.3*u*(1-v)+.34*v*(1-r)-.06*r;Zi.l=13+4*u*(1-v)-2*v*(1-r);Zi.x=-5*u*(1-v)+7*v*(1-r);Zi.u=.3;
   for(const i of[0,1]){misch(i,[8,30,(i?-1:1)*3, 0,50,(i?-1:1)*5, -9,62,(i?-1:1)*4, -14,50,0],u*(1-v));misch(i,[24,9,(i?1:-1)*3, 50,3.6,(i?1:-1)*8, 82,2.6,(i?1:-1)*10, 112,2.6,(i?1:-1)*11],v*(1-r))}for(const i of[2,3])misch(i,HO(i,26,8,0),.6*u*(1-v));q=.5}
  else if(a==='a2'){const u=st(k,0,26),v=st(k,28,34)*(1-st(k,48,60));Zi.m=1+.17*u*(1-v)-.13*v;Zi.h=1-.08*u*(1-v)+.1*v;Zi.n=-.3*u*(1-v)+.4*v;Zi.l=13+2*u;Zi.u=.5*u*(1-v);for(let i=0;i<4;i++)misch(i,HO(i,26,16,(i%2?-6:6)),.7*u);q=.4}
  else if(a==='a4'||a==='a6'){const u=st(k,0,14)*(1-st(k,70,88)),h=st(k,0,8)*(1-st(k,9,16));Zi.n=.26*u-.2*h;Zi.l=13-3*u;Zi.r+=.04*sin(k*.9)*u;Zi.u=.4;for(let i=0;i<4;i++){misch(i,[21,16+3*sin(k*.5+i),0, 31,9,0, 36,-6,0, 37,-24,0],u);misch(i,HO(i,36,12,0),h)}q=.4}
  else if(a==='a5'){const u=st(k,0,24)*(1-st(k,232,262)),v=st(k,232,240)*(1-st(k,252,268));Zi.l=13-3*u+6*v;Zi.m=1+.08*u;Zi.h=1-.1*u+.1*v;Zi.n=.08*u-.2*v;Zi.r+=.07*sin(k*.12)*u;Zi.u=.5*u;for(let i=0;i<8;i++){misch(i,i<4?[18,12,10, 30,8+3*sin(k*.2+i),22, 36,7,38, 34,9,54]:[15,10,8, 24,7,18, 28,6,30, 27,8,42],u);misch(i,HO(i,i<4?50:30,10,0),v)}q=.36}
  else if(a==='a7'){const n=w&&k>=112?k-112:k,L=w&&k>=112?62:72,u=st(n,0,L-22),v=ab(z01((n-L+10)/12)),r=st(n,L+26,L+48);Zi.n=-.4*u*(1-v)+.38*v*(1-r)-.06*r;Zi.x=-7*u*(1-v)+6*v*(1-r);Zi.l=13+3*u*(1-v)-2*v*(1-r);Zi.m=1+.1*u*(1-v);Zi.fl=.8*u;Zi.u=.3;
   for(let i=0;i<4;i++){const s=i%2?-1:1,b=i<2?1:1.5;misch(i,[2,24,s*12*b, -10,36,s*24*b, -22,42,s*30*b, -30,34,s*34*b],u*(1-v));misch(i,[24,16,s*2, 40,14,s*-2, 54,16,s*-6, 64,22,s*-10],v*(1-r))}q=.46}
  else if(a==='a8'){const z=(k+6)%54,o=k<116,u=o?st(z,6,34):0,v=o&&k>40?1-st(z,14,30):0;Zi.l=13+7*u-3*v;Zi.h=1+.12*u-.1*v;Zi.m=1-.06*u+.1*v;Zi.n=-.1*u+.04*v;Zi.u=.3;for(let i=0;i<8;i++){misch(i,HO(i,i<4?58:36,2,0),u);misch(i,BO(i,i<4?118:70),v)}q=.55}
  else if(a==='matt'){const u=st(k,0,14),e=sin(k*.09);Zi.n=1.02*u+.03*e;Zi.l=13-7*u+.5*e;Zi.x=-10*u;Zi.m=1+.07*u+.03*e;Zi.h=1-.14*u;Zi.u=1;Zi.r=.16*u+.03*e;Zi.fl=-.9*u;for(let i=0;i<8;i++)misch(i,[17,5,0, 30,2.4,(i%2?6:-6), 42,1.8,(i%2?-4:4), 52,1.8+max(0,2*sin(k*.2+i*3)),(i%2?7:-7)].map((v,j)=>i<4||j%3?v:v*.72),u);q=.3}
  else if(a==='ko'){const u=st(k,0,14)*(1-st(k,62,76)),v=st(k,62,78),s=st(k,84,128);Zi.n=-.5*u+.5*v;Zi.l=13+6*u-7*v;Zi.y=-86*s;Zi.r=.22*sin(k*.4)*u+.2*v;Zi.m=1+.1*sin(k*.8)*u+.08*v;Zi.h=1+.1*u-.16*v;Zi.u=v;Zi.fl=sin(k*.7)*u;Zi.g=s*2.4;
   for(let i=0;i<8;i++){misch(i,HO(i,(i<4?52:32)+12*sin(k*.35+i*2.3),10+10*sin(k*.27+i),14*sin(k*.3+i*1.3)),u);misch(i,HO(i,(i<4?60:38),2,0),s)}q=.4}
  const B=folgt(x,Zi,q),R=rot(B.g,0,0),R2=rot(B.g,B.n,B.r),l=B.l,yo=B.y,se=(i,F,O,f=1,g=1)=>x.setz(i,[mul(ap(R,F[0]),g),mul(ap(R,F[1]),f),mul(ap(R,F[2]),g)],add([B.x,yo,0],ap(R,O))),Rn=rot(0,B.n*.45,B.r*.6),Rm=rot(0,B.n,B.r);
  x.setz(HIP,mm(R,Rn),add([B.x,yo,0],ap(R,[0,l,0])));const hp=add([0,l,0],ap(Rn,[0,6,0])),E=[mul(Rm[0],B.m),mul(Rm[1],B.h),mul(Rm[2],B.m)];
  se(CH,E,hp);se(HD,Rm,add(hp,ap(E,[7.4,4,0])));{const c=cos(B.u*.9-.35),s=sin(B.u*.9-.35),o=add(hp,ap(E,[7.4,4,0])),L=[[c,-s,0],[s,c,0],[0,0,1]];se(LID,mm(Rm,L),add(o,ap(Rm,[12.6-1.2*B.u,8.6-2.6*B.u,0])))}
  // Spitze und Flossen haengen dem Mantel nach
  const n1=B.n;S.kn1=(S.kn1??n1)+(n1-(S.kn1??n1))*(1-Math.pow(.88,x.dt||0));const ns=n1+(n1-S.kn1)*-1.6-.34;se(SPI,rot(0,ns+.06*sin(t*1.1),B.r*1.4),add(hp,ap(E,[-1,41,0])));
  for(const[b,s]of[[FLR,1],[FLL,-1]])se(b,mm(Rm,rot(0,0,-s*(B.fl*.6))),add(hp,ap(E,[-4,27,s*13])));
  // Arme: Weite entlang des Winkels, Seite quer dazu
  const V=S.kv||(S.kv=new Float64Array(15));for(let i=0;i<8;i++){const c=cos(WI[i]),s=sin(WI[i]),o=i*12,N=ARM[i].length;V[0]=c*8.6;V[1]=l-1;V[2]=s*8.6;for(let j=0;j<4;j++){const r=B.A[o+j*3],z=B.A[o+j*3+2];V[3+j*3]=c*r-s*z;V[4+j*3]=B.A[o+j*3+1];V[5+j*3]=s*r+c*z}kette(se,V,5,ARM[i],0,N,N===4?GL4:GL2,[0,1,0])}});

 // =====================================================================================
 // TENTAKEL: neun Glieder, dick am Fuss, unten Saugnaepfe, auf dem Ruecken Dornen, an der Spitze eine leuchtende Keule
 // =====================================================================================
 const TG=[HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL],TL=10.4,TR=u=>mix(8.4,1.7,Math.pow(u,.8)),SOCK=ZUS;
 neu('ktent',function*(C){const P=C.P,G=hell(P.g);
  for(let i=0;i<9;i++){const r0=TR(i/9),r1=TR((i+1)/9);an(TG[i],.25);rohr([[0,-1.4,0],[0,TL*.5,0],[0,TL+1.2,0]],[r0,(r0+r1)/2*1.06,r1],i%2?P.haut:P.haut3,9);an(TG[i],.1);rohr([[-r0*.42,-1,0],[-r1*.42,TL+1,0]],[r0*.76,r1*.76],P.bauch,7);
   an(TG[i],.35);for(let j=0;j<2;j++){const y=(j+.5)*TL/2,r=mix(r0,r1,y/TL);for(const s of SEI)dreh2([-r*1.04,y,s*r*.44],r*.42,P)}
   if(i<8){an(TG[i],.5);kug(r0*.72,TL*.45,0,r0*.42,TL*.42,r0*.62,i%2?P.m:P.m2,{n:6,m:4});zahn([r0*.95,TL*.4,0],[r0*1.25+3.4,TL*.95,0],r0*.26,P.a,4)}
   an(TG[i],2);for(const s of SEI)kug(r0*.2,TL*.5,s*(r0+r1)*.5,.8,2-i*.12,.6,G,{n:5,m:3});if(i%3===2)yield}
  an(HAL,2);dreh([[TL-1,1.7],[TL+2,3.6],[TL+6,3],[TL+11,.2]],{c:G,n:7});an(HAL,.4);for(const s of SEI)haut([[0,TL-2,0],[0,TL+2,s*6],[0,TL+13,0]],[[0,TL-1,0],[0,TL+2,s*2],[0,TL+9,0]],P.f,P.f2);yield;
  // Sockel: aufgebrochene Steine rund um den Fuss
  an(SOCK);for(let i=0;i<9;i++){const a=i/9*TAU+.2*(i%2),r=10.6+(i%3)*1.4,h=3.4+(i*7%4);dreh([[-2,2.6,2.1,cos(a)*r,sin(a)*r],[h*.6,2.2,1.8,cos(a)*(r+.6),sin(a)*(r+.6)],[h,.9,.7,cos(a)*(r+1.6),sin(a)*(r+1.6)]],{c:i%2?'#6f8296':'#566a80',n:5,sh:[.75,1.15]})}},
 x=>{const{p,tk,S}=x,a=x.art,k=p.at|0,w=p.wut?1:0,f=tk*(.06+w*.03)+(S.kf??(S.kf=((p.slot|0)+x.p.x*.37)%6)),Zi=S.kz||(S.kz={y:0,A:new Array(15).fill(0)}),A=Zi.A;let q=.24;const P=(...v)=>{for(let i=0;i<15;i++)A[i]=v[i]},mi=(v,u)=>{for(let i=0;i<15;i++)A[i]+=(v[i]-A[i])*u};Zi.y=0;
  const s=sin(f),c=cos(f*.7);P(0,-3,0, -7+3*s,24,3*c, 3+5*s,48,6*c, 14+5*c,68,3*s, 30+3*s,60+4*c,-4*c);
  if(a==='steigt'){const u=1-Math.pow(1-z01(k/16),3);Zi.y=-104*(1-u);mi([0,-3,0, 0,30,0, 2,62,0, 2,90,0, 8,100,0],1-st(k,12,28));q=k<2?1:.6}
  else if(a==='a1'){const u=st(k,0,30),v=ab(z01((k-35)/7)),r=st(k,54,70);mi([0,-3,0, -12,24,0, -26,44,0, -40,58,0, -30,74,0],u*(1-v));mi([0,-3,0, 14,18,0, 40,5,0, 66,4,0, 92,4,0],v*(1-r));q=.6}
  else if(a==='halt'){const e=k*.09,h=30+22*z01(k/14)*(2-z01(k/14)),R=9;mi([0,-3,0, -13,26,0, -8,h+18,-R*.6, 15+R,h+7,R*.6, 15-R*.6,h-7,-R*.9],st(k,0,10));A[3]+=2*sin(e*3);A[6]+=2*sin(e*2);q=.5}
  else if(a==='steckt'){const u=st(k,0,10),z=sin(k*1.1)*1.6*(k%40<16?1:.2);mi([0,-3,0, -3,30,z, 12,50,z*1.6, 30,30,z, 34,-14,0],u);q=.4}
  else if(a==='hit'){mi([0,-3,0, -9,24,3*sin(tk*.9), -13,44,6*sin(tk*.8), -20,60,8*sin(tk*.7), -26,74,9*sin(tk*.9)],.9);q=.6}
  else if(a==='ab'){const u=st(k,0,26);Zi.y=-112*u*u;mi([0,-3,0, 0,30,0, 0,60,0, 0,86,0, 6,100,0],st(k,0,8));q=.5}
  else if(a==='ko'){const u=ab(z01(k/12)),v=st(k,16,32);mi([0,-3,0, 6,16,8, 26,5,20, 46,3,16, 60,3,-2],u);A[13]+=max(0,6*sin(k*.9)*(1-v));Zi.y=-14*v;q=.7}
  const B=folgt(x,Zi,q),V=B.A,se=(i,F,O,g=1,h=1)=>x.setz(i,[mul(F[0],h),mul(F[1],g),mul(F[2],h)],[O[0],O[1]+B.y,O[2]]);kette(se,V,5,TG,0,9,TL,[-1,.2,0]);x.setz(SOCK,[[1,0,0],[0,1,0],[0,0,1]],[0,a==='steigt'?-6*(1-z01(k/8)):0,0])});

 // =====================================================================================
 // FARBEN, ANMELDEN, VORBAUEN
 // =====================================================================================
 const PAL={haut:'#a8283a',haut2:'#6a1428',haut3:'#96203a',bauch:'#ffb89a',napf:'#ffe0c4',m:'#e07a4a',m2:'#8a3a34',a:'#ffd8a8',schn:'#33202a',f:'#ff7a5a',f2:'#a02a5a',g:'#5afff0',g2:'#ff7a3a',auge:'#8affe8'},
  WUT={haut:'#4a1450',haut2:'#2a0a34',haut3:'#3c1048',bauch:'#d06ab0',napf:'#ffb0e0',m:'#7a2a80',m2:'#34103e',a:'#ff9ac0',schn:'#1c0c1c',f:'#ff3a7a',f2:'#5a1478',g:'#ff4a6a',g2:'#ffb03a',auge:'#ff3a3a'};
 const bruch=a=>{const u=a.maxhp>0?a.hp/a.maxhp:1;return u>.66?0:u>.33?1:2},CC=new Map(),farben=(kd,br,wu)=>{const key=kd+'b'+br+'w'+wu;let C=CC.get(key);if(!C)CC.set(key,C={scale:1,el:false,br,wu,P:wu?WUT:PAL,key});return C},
  farbe=a=>a.kind==='ktent'?farben('ktent',0,a.wut?1:0):farben('tkraken',a.wut?max(1,bruch(a)):bruch(a),a.wut?1:0),GR={tkraken:1.3,ktent:1.02},BALK={tkraken:.9,ktent:1.2},FORMEN=[['tkraken',0,0],['ktent',0,0],['tkraken',1,0],['tkraken',1,1],['ktent',0,1],['tkraken',2,1],['tkraken',2,0]];
 let bk=0,J=null;const fertig=g=>{g.userData.mon3=1;return g};
 for(const kd of['tkraken','ktent']){W.neu(kd);const N=H3D.NEU[kd];if(!N)continue;const T=kd==='ktent';N.kn={k:GR[kd],C:farbe,key:a=>farbe(a).key,
   h(a,h){if(!bk&&typeof MHB!=='undefined'){bk=1;Object.assign(MHB,BALK)}h.act=a.act==='die'?'ko':a.act==='walk'&&!T?'walk':a.ma?'light':'idle';h.mv=null;h.ma=a.act==='die'||a.act==='rise'?'':a.ma||(a.act==='hit'&&T?'hit':'');h.boss=1;h.wut=a.wut?1:0;h.x=a.x;h.y=a.y},
   al:a=>a.act!=='die'?1:klemm(((T?30:KRAKEN.Z.tot-2)-a.at)/(T?10:12),0,1),vor:()=>[]};
  const b0=N.bau;N.bau=function(C,q){const j=J;if(j&&j.C===C&&!j.q===!q){J=null;try{return fertig(STUECK3.weiter(j,Infinity))}catch(e){console.error('KRAKEN3 '+j.k,e)}}return fertig(b0.apply(this,arguments))}}
 // Alle Formen entstehen in der Pause vor der Welle des Kraken, je Bild rund 1,6 ms (wie monster3d_boss2.js), damit im Kampf nichts Neues gebaut wird
 function arbeite(){const V=typeof Wv!=='undefined'&&Wv;if(!V||!V.srv||!H3D.form.da){J=null;return}const S=V.srv,n=S.phase==='pause'?S.welle+1:S.welle,FO=H3D.form;let da=n%5===0&&MON.boss(S.w,n)==='kraken';if(!da&&S.phase!=='pause')for(const m of V.al)if(m.kind==='tkraken')da=true;if(!da){J=null;return}
  if(J&&(J.q!==FO.q||FO.hat(J.k)))J=null;
  if(!J)for(const[kd,br,wu]of FORMEN){const C=farben(kd,br,wu);if(FO.hat(C.key))continue;if(typeof STUECK3==='undefined'||!STUECK3){FO.setz(C.key,H3D.NEU[kd].bau(C,FO.q));return}J=STUECK3.neu(C.key,FO.q,STUECK3.figur(kd,C,GEN[kd](C)));J.C=C;J.kd=kd;break}
  const j=J;if(!j)return;try{const g=STUECK3.weiter(j,S.phase==='pause'&&!(S.pt<120)?1.6:3);if(g){J=null;FO.setz(j.k,fertig(g))}}catch(e){J=null;console.error('KRAKEN3 '+j.k,e);FO.setz(j.k,H3D.NEU[j.kd].bau(j.C,FO.q))}}
 {const b0=H3D.begin;H3D.begin=function(){b0.apply(this,arguments);arbeite()}}
 return{farben,PAL,WUT,GR,bruch,arbeite,GEN,FORMEN,get offen(){return J}}})();
