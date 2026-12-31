// Fallen Thrones - Echte 3D-Figuren der Helden fuer die 3D-Darstellung (Stufe 2)
// =====================================================================================
// arena3d.js ruft H3D je Bild auf: begin() -> hero()/princess() je Figur -> end().
// Eine Figur = EIN SkinnedMesh: alle Koerperteile liegen in einer gemeinsamen Geometrie (je Aussehen einmal gebaut
// und geteilt), jedes Teil haengt starr an einem von 24 Knochen. Die Knochen kommen aus skel(poseOf(...)), also aus
// denselben Posen wie im 2D-Bild. Liefert eine Funktion false, zeichnet arena3d.js die Bildtafel. ?fig=2d = immer Tafeln.
// Figuren-Raum: x = vorn, y = oben, z = rechte Seite (Waffenhand), Einheit = 1 Figuren-Pixel, Fuesse auf 0.
const H3D=(()=>{
 const OFF=/[?&]fig=2d/.test(location.search),FS=1.5,WK=1.16,STRICH=1.2,
  // Comic-Figur: Kopf, Haende, Waffen und Schild groesser als natuerlich, damit man jeden Helden am Handy an der Form erkennt. Nur Bild: Treffer und Reichweite rechnet das Spiel ohne diese Masse
  KOPF=1.36,HAND=1.26,WAFFE=[1.26,1.1,1.5],SCHILD=1.2;
 const TOR=0,HED=1,UAR=2,FAR=3,HAR=4,UAL=5,FAL=6,HAL=7,THR=8,SHR=9,FTR=10,THL=11,SHL=12,FTL=13,WPR=14,WPL=15,SHD=16,CAP=17,CP2=18,WGR=19,WGL=20,SKT=21,GND=22,ORB=23,NB=53;   // neue Figuren (helden3d_neu.js) belegen bis zu 48 Knochen anders, 48 bis 52 sind das Gesicht (Brauen, Mund, K.o.-Augen, helden3d_gefuehl.js)
 let T=null,sc=null,qual=1,fr=0,sh=null;const geos=new Map(),pool=new Map(),bad=new Set(),CC={};
 // Jede neue Form teilt gleiche Ecken (A3D.idx, Idee 236): das Bild bleibt gleich, die Grafikkarte rechnet je Durchgang nur halb so viele Ecken
 geos.set=function(k,g){if(typeof A3D!=='undefined'&&A3D.idx)A3D.idx(g,T);return Map.prototype.set.call(this,k,g)};
 let uT=0,uR=0,uL=0;                                              // Bilduhr: in der Zeitlupe nach dem letzten K.o. (nur ohne Online-Mitspieler) laufen Figuren und Effekte auf ein Drittel, das Spiel merkt davon nichts
 const A={FS,on:!OFF,NEU:{},takt:()=>tick-uL};   // NEU[ci] = {bau(C,q), pose(s,C,o,R), stoff(s,o,q)}: Held mit eigener Figur und eigenen 3D-Bewegungen

 // ---------------------------------------------------------- FORMEN (schreiben in G: Punkte, Normalen, Farben, Knochen)
 let G=null,K=0;   // K = aktueller Knochen
 const col=h=>{if(Array.isArray(h))return h;let c=CC[h];if(!c){const k=new T.Color(h);c=CC[h]=[k.r,k.g,k.b]}return c};
 const sd=(h,a)=>shade(h,a),hot=(h,f)=>col(h).map(v=>v*(f||2.6)+.05),mixh=(a,b,t)=>{const x=col(a),y=col(b);return[0,1,2].map(i=>x[i]+(y[i]-x[i])*t)};
 function tri(a,b,c,k){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz);if(l<1e-6)return;nx/=l;ny/=l;nz/=l;
  for(const v of[a,b,c]){G.p.push(v[0],v[1],v[2]);G.n.push(nx,ny,nz);G.c.push(k[0],k[1],k[2]);G.i.push(K,0,0,0);G.w.push(1,0,0,0)}}
 const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 // Drehkoerper: Profil [[y,rx,rz,x-Versatz,z-Versatz],...]
 function lathe(x,z,P,n,c){const k=col(c),R=P.map(([y,rx,rz,ox,oz])=>{const a=[];for(let i=0;i<n;i++){const t=(i+.5)/n*6.2832;a.push([x+(ox||0)+Math.cos(t)*rx,y,z+(oz||0)+Math.sin(t)*(rz??rx)])}return a});
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const m=(i+1)%n;quad(R[j][m],R[j][i],R[j+1][i],R[j+1][m],k)}
  const cap=(r,up)=>{for(let i=1;i<n-1;i++)up?tri(r[0],r[i+1],r[i],k):tri(r[0],r[i],r[i+1],k)};cap(R[0],false);cap(R[R.length-1],true)}
 const ball=(x,y,z,r,c,ry,rz,n)=>{ry=ry||r;rz=rz||r;lathe(x,z,[[y-ry,r*.35,rz*.35],[y-ry*.55,r*.85,rz*.85],[y+ry*.15,r,rz],[y+ry*.7,r*.7,rz*.7],[y+ry,r*.2,rz*.2]],n||7,c)};
 function box(x0,x1,y0,y1,z0,z1,c,ct){const k=col(c),t=ct?col(ct):k,v=(x,y,z)=>[x,y,z];quad(v(x0,y1,z1),v(x1,y1,z1),v(x1,y1,z0),v(x0,y1,z0),t);quad(v(x0,y0,z0),v(x1,y0,z0),v(x1,y0,z1),v(x0,y0,z1),k);
  quad(v(x0,y0,z1),v(x1,y0,z1),v(x1,y1,z1),v(x0,y1,z1),k);quad(v(x1,y0,z0),v(x0,y0,z0),v(x0,y1,z0),v(x1,y1,z0),k);quad(v(x1,y0,z1),v(x1,y0,z0),v(x1,y1,z0),v(x1,y1,z1),k);quad(v(x0,y0,z0),v(x0,y0,z1),v(x0,y1,z1),v(x0,y1,z0),k)}
 // Rohr von a nach b; bend = Kette von Rohren (Hoerner, Geweih)
 function tube(a,b,r0,r1,c,n){n=n||5;const k=col(c),d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1,y=d.map(v=>v/l),h=Math.abs(y[1])<.9?[0,1,0]:[1,0,0];let x=[y[1]*h[2]-y[2]*h[1],y[2]*h[0]-y[0]*h[2],y[0]*h[1]-y[1]*h[0]];const m=Math.hypot(...x);x=x.map(v=>v/m);
  const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],pt=(o,r,i)=>{const t=i/n*6.2832,u=Math.cos(t)*r,w=Math.sin(t)*r;return[0,1,2].map(j=>o[j]+x[j]*u+z[j]*w)};
  for(let i=0;i<n;i++){const p0=pt(a,r0,i),p1=pt(a,r0,i+1),q0=pt(b,r1,i),q1=pt(b,r1,i+1);quad(p1,p0,q0,q1,k);tri(a,p0,p1,k);tri(b,q1,q0,k)}}
 const bend=(P,r0,r1,c,n)=>{for(let i=0;i<P.length-1;i++){const t=i/(P.length-1),u=(i+1)/(P.length-1);tube(P[i],P[i+1],r0+(r1-r0)*t,r0+(r1-r0)*u,c,n)}};
 // Platte aus Punkten [t,u] wie Q(t,u) in outfits.js: t entlang des Schafts, u < 0 = Schneide; th = Dicke (in der Mitte, Kanten spitz)
 function plate(P,th,c,c2){const k=col(c),e=col(c2||c),m=P.reduce((a,q)=>[a[0]+q[0]/P.length,a[1]+q[1]/P.length],[0,0]);for(const s of[-1,1])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],M=[-m[1],m[0],s*th],x=[-a[1],a[0],0],y=[-b[1],b[0],0];s>0?tri(M,y,x,i%2?e:k):tri(M,x,y,i%2?e:k)}}
 // Gebogene Klinge: aeussere und innere Kante als Punktlisten gleicher Laenge
 function strip(O,I,th,c,ce){const k=col(c),e=col(ce||c),v=(q,z)=>[-q[1],q[0],z];for(let i=0;i<O.length-1;i++)for(const s of[-1,1]){quad(v(O[i],0),v(O[i+1],0),v(I[i+1],s*th),v(I[i],s*th),s>0?e:k);quad(v(I[i],s*th),v(I[i+1],s*th),v(I[i+1],0),v(I[i],0),k)}}
 const shaft=(a,b,r,c)=>lathe(0,0,[[a,r],[b,r]],6,c),ringb=(t,r,c)=>lathe(0,0,[[t-.7,r],[t+.7,r]],6,c);

 // ---------------------------------------------------------- WAFFEN (Masse aus WPN in outfits.js)
 const W3={
  sword(C,m){shaft(-5,1.5,1.2,'#2a2220');ball(0,-5.8,0,1.7,'#c9a040');box(-4.8,4.8,1.3,2.9,-1.1,1.1,'#c9a040');plate([[2.6,-2],[27,-1.6],[32.5,0],[27,1.6],[2.6,2]],.8,m('#cfd6df'),m('#f4f8ff'))},
  hammer(C,m){shaft(-8,29,1.5,'#5a3a22');for(const t of[-5,2,9])ringb(t,1.9,'#2a1a10');box(-8.8,8.8,19.5,33.5,-5,5,'#5d6068','#868a94');box(-9.6,-7.6,18.6,34.4,-5.8,5.8,m('#868a94'));box(7.6,9.6,18.6,34.4,-5.8,5.8,m('#868a94'));box(-2,2,19,34,-5.6,5.6,'#3a3c42');lathe(0,0,[[34,2.2],[38.5,.2]],5,'#3a3c42');for(const z of[-5.3,5.3])box(-6.4,-3.4,25,27,z-.2,z+.2,hot(C.acc,1.6))},
  axe(C,m){shaft(-9,33,1.3,'#4a2e1c');for(const t of[-6,-2,10,14])ringb(t,1.7,C.acc);strip([[17,-10.4],[21,-14],[25,-15.6],[29.5,-14],[33.8,-10.4]],[[21.5,0],[23,0],[25,0],[27,0],[29.5,0]],1.5,m('#aab2bd'),m('#dfe6ee'));strip([[20,7.8],[22.5,9.8],[25,10.6],[28,9.8],[31,7.8]],[[22.5,0],[23.5,0],[25,0],[26.5,0],[28.5,0]],1.3,m('#8a929d'));lathe(0,0,[[32.5,1.5],[39,.1]],5,'#e0d6b8');ball(0,25.5,0,2.2,C.acc)},
  kris(C,m){shaft(-3,1,1.1,'#1a1420');box(-2.5,2.5,.6,1.8,-.9,.9,C.acc);plate([[1.6,-1.5],[5,-.6],[8,-2],[16,0],[8.4,1],[5,2],[1.6,1.6]],.7,m('#c9d0d9'),m(mixh('#c9d0d9',C.acc,.4)))},
  spear(C,m){shaft(-16,40,1.1,'#6a4428');ringb(-15,1.6,'#8a8f98');ringb(33,1.7,C.acc);ringb(35.5,1.7,C.acc);plate([[37,-3.4],[44,-2.6],[52,0],[44,2.6],[37,3.4]],1.1,m('#d8eeff'),m('#8fb4cc'));box(-.3,.3,25,33,1,1.5,C.acc)},
  scythe(C,m){shaft(-9,37,1.2,'#2a2420');for(const t of[-6,12,16])ringb(t,1.7,'#6a6258');strip([[37,1.5],[42.5,-5],[43,-13],[39,-21],[31,-28]],[[33,-3],[36.5,-7],[37.6,-13.5],[36,-20],[31,-28]],.9,m('#b9c8b2'),m(mixh('#b9c8b2',C.acc,.5)));ball(0,36,0,2.4,'#d8cfb0')},
  saber(C,m){shaft(-3,1.5,1.1,'#1a1014');box(-2.7,2.7,1,2.2,-1.2,1.2,'#e0b040');bend([[-1,-3,0],[3.4,-1.4,0],[2.4,1.6,0]],.5,.5,'#e0b040',4);strip([[2,-1.2],[9,.2],[16,.2],[22,-1],[27,-2.6]],[[2,1.2],[9,2.5],[16,2.5],[22,1],[27,-2.4]],.7,m('#e8dede'),m('#c01828'))},
  glaive(C,m){shaft(-11,30,1.2,'#e8e4d8');for(const t of[-10,4,7])ringb(t,1.7,'#d4b050');plate([[26.5,-4.4],[31,-2],[31,2],[26.5,3.8]],1.4,'#d4b050');plate([[29,-3.2],[44,-2.2],[50.5,.4],[44,2],[29,2.4]],1,m('#eef1f8'),m('#ffffff'));plate([[31,-2.4],[35.5,-7.4],[37,-2.2]],.7,m('#c0c6d4'));ball(0,28.6,0,2,hot('#6fa8ff',1.6));box(-.3,.3,17,26,1,1.5,C.acc)},
  staff(C,m){bend([[0,-13,0],[-.8,-3,.4],[.8,9,-.4],[-.5,21,0]],1.4,1.2,'#5a3c22');bend([[-.5,21,0],[-4,26,0],[-2,31.5,0],[3.6,32,0],[5.6,27.5,0],[4,24,0]],1.2,.6,'#5a3c22');tube([.4,6,0],[4,8.4,1],.6,.2,'#5a3c22',4);ball(.6,26.8,0,2.9,hot(C.wg||C.acc,2));for(const[t,u]of[[8.6,-5],[18,4.4],[32.5,-5.5]])ball(-u,t,0,1.6,'#7aca3a',1,1.6,5)},
  sickle(C,m){shaft(-3.5,3,1,'#2a6a78');ball(0,-4,0,1.3,'#e0c060');strip([[2,-1.5],[8,-7.5],[15,-8.5],[20,-4],[21.5,3]],[[3.6,1],[8,-3.8],[13,-4.6],[17.4,-1.6],[21.5,3]],.7,m('#eaf6fb'),m(mixh('#eaf6fb',C.acc,.4)))},
  boneaxe(C,m){shaft(-8,31,1.7,'#3a2616');for(const t of[-5,-1,3,22,27])ringb(t,2,'#8a6a40');strip([[12.5,-7.4],[18.8,-13],[24,-13.4],[28.4,-12.2],[33.8,-6]],[[16,0],[19,0],[23,0],[27,0],[31.5,0]],1.7,m('#d8ccaa'),m('#f4ecd4'));for(const t of[16,20,24,28])lathe(0,0,[[t,.1],[t+.1,.1]],3,'#f4ecd4');plate([[22,1],[25.5,9.5],[29,1]],1.4,'#e0d6b8');box(-2.4,-.6,9,12,1,1.6,'#b02a1a')},
  none(){}};
 const WAL={longsword:'sword',rusty:'sword',maul:'hammer',greataxe:'axe',nordspear:'spear',trident:'spear',reaper:'scythe',angelglaive:'glaive',rootstaff:'staff',daggers:'kris',twin:'saber',bow:'none'};

 // ---------------------------------------------------------- KOEPFE (Mitte 0/0/0, Blick nach +x, Radius etwa 4.7)
 const bone='#e0d6b8',eyes=(x,y,z,c,r)=>{for(const s of[-1,1])box(x-.3,x+.35,y-(r||.7),y+(r||.7),s*z-(r||.7),s*z+(r||.7),c)};
 const face=(C,r)=>{ball(0,0,0,r||4.4,C.skin||'#d8b89c',4.8);box(3.6,5,-1.4,.2,-.6,.6,sd(C.skin||'#d8b89c',-.1))};
 const hair=(c,bk)=>{lathe(-.5,0,[[-.4,4.9,4.9],[2.6,4.9,4.9],[4.6,3.4,3.6],[5.6,1.2,1.4]],8,c);box(-5.4,-1.2,-(bk||4),1.4,-4.4,4.4,c)};
 const HD={
  morvak(C){lathe(0,0,[[-5.6,4.4,4],[-1,5.3,4.7],[4.8,5,4.5],[6,3.6,3.2]],8,C.col);box(-5.2,5.4,3.6,5,-4.8,4.8,sd(C.col,.3));box(4.3,5.6,-.6,.9,-3.6,3.6,'#050505');eyes(5.5,.15,1.8,hot('#ff3020',2),.6);box(4.8,5.7,-5,3.6,-.5,.5,sd(C.col,.25));for(const y of[-2,-3.4])for(const z of[-2,2])box(4.6,5.3,y-.3,y+.3,z-1,z+1,'#1a1a1e');bend([[0,5.6,0],[-3,9.6,0],[-7.6,9.4,0],[-11,5,0],[-12,0,0]],2,.7,C.acc,5)},
  brakk(C){lathe(0,0,[[-5,4.8,4.8],[4.6,5.4,5.2],[5.4,4.6,4.4]],8,sd(C.col,-.3));box(-5.4,5.6,-.2,2.4,-5.4,5.4,C.col);box(4.8,5.9,-.9,1.1,-4,4,hot('#ff8a20',1.6));box(4.8,6,-4.4,-.9,-.8,.8,'#0a0a0a')},
  vorgath(C){face(C,4.3);lathe(0,0,[[.6,5.2,4.9],[3.6,4.9,4.6],[5.8,2.6,2.6]],7,bone);box(3.4,6.6,-.6,2,-1.6,1.6,bone);eyes(5,.9,2.5,hot('#ff3020',1.8),.7);lathe(1.6,0,[[-9,.6,.8],[-4,3,3],[-1.6,3.2,3.6]],6,'#2a1a14');for(const s of[-1,1])bend([[0,2.6,s*4],[-1,4.2,s*8.5],[0,8.6,s*11.5],[3,13.5,s*10.5]],2,.25,bone,5)},
  kael(C){ball(.6,-.4,0,3.9,'#0c0a10');const h=sd(C.col,-.3);lathe(-.8,0,[[-5,5,5.2],[0,5.4,5.2],[3.6,4.6,4.4],[6.6,2.2,2.2,-1.6],[8.6,.3,.3,-3.4]],8,h);box(3.4,5,-3.8,3.4,-3,3,'#08060c');eyes(5,.3,1.6,hot(C.glow||'#b070ff',2.4),.7);box(2.6,4.9,-4.6,-1.4,-3.4,3.4,C.acc)},
  ulric(C){face(C);const hr='#c9963c';lathe(2,0,[[-12.5,.7,.8],[-8,1.6,2],[-3.6,2.8,3.4],[-1.4,3,3.8]],6,hr);ringb(-9.6,2,'#7a8fa8');lathe(0,0,[[.8,5.1,4.9],[3.6,4.8,4.6],[6,2.4,2.4],[8,.3,.3]],8,sd(C.col,-.05));lathe(0,0,[[.4,5.5,5.3],[1.9,5.5,5.3]],8,'#c9a040');box(4.5,5.6,-2.2,1.6,-.6,.6,'#c9a040');for(const s of[-1,1])plate0([[-1,2,s*5],[-3,9,s*6.4],[1.6,2.6,s*5.2]],'#e8eef4')},
  malachar(C){const b='#d8cfb0';ball(-.2,.6,0,4.5,b,4.6);box(.6,4.2,-5.2,-2,-2.4,2.4,b);eyes(4,.4,1.8,'#0a0c08',1.3);eyes(4.3,.4,1.8,hot(C.acc,2.4),.6);lathe(0,0,[[2.6,4.9,4.7],[4.8,5.1,4.9]],8,'#2b2b30');for(let i=0;i<6;i++){const a=i/6*6.28;tube([Math.cos(a)*4.6,4,Math.sin(a)*4.4],[Math.cos(a)*5.6,10+(i%2)*2.6,Math.sin(a)*5.4],1.1,.1,'#2b2b30',4)}},
  lyra(C){face(C,4);hair('#1a0c0c',1);eyes(4.1,.4,1.6,'#4a0a10',.55);bend([[-3,5,0],[-7,7,0],[-10,2,0],[-10.5,-6,0],[-8.6,-13,0]],2.6,.5,'#1a0c0c',5);lathe(-4,0,[[4.6,2.2],[6,2.2]],6,C.acc)},
  seraphine(C){face(C,4);hair('#f0ecf8',9);box(-5.6,-2,-10,0,-4.8,4.8,'#f0ecf8');eyes(4.1,.4,1.6,'#3a6aff',.55);lathe(0,0,[[2.2,4.9,4.7],[3.4,4.9,4.7]],8,'#d4b050');ball(4.8,3,0,1,hot('#6fa8ff',1.8))},
  voltar(C){face(C,4.7);const b='#3a2a20';lathe(2.2,0,[[-11,.8,1.4],[-6,2.6,4],[-2,3,4.6],[-.8,2.4,4.2]],7,b);box(3.6,5.4,-9,-2,-.7,.7,C.acc);for(const s of[-1,1])lathe(3.6,s*2.1,[[.2,1.6,1.7],[2.6,1.6,1.7]],6,hot('#9fe8ff',1.3));box(-4.8,4,1,2,-4.9,4.9,'#2a2018')},
  sylva(C){face(C,4);hair('#3f6a2a',8);box(-5.8,-2,-11,0,-4.4,4.4,'#35591f');eyes(4.1,.4,1.6,hot('#9ae04a',1.6),.6);for(const s of[-1,1]){bend([[0,4,s*2.4],[-1,8,s*4.4],[.4,12.5,s*7]],1.1,.35,'#6a4a2a',4);tube([-1,8,s*4.4],[-3.4,12,s*4],.7,.2,'#6a4a2a',4);tube([-.2,10.4,s*5.8],[3,13,s*5],.6,.2,'#6a4a2a',4);ball(.4,12.5,s*7,1.3,'#7aca3a',1,1.3,5)}},
  zephira(C){face(C,3.9);for(const[x,y,z,r]of[[-1,3.6,0,4.6],[-4.6,2.2,2.2,3.4],[-4.6,2,-2.4,3.4],[-7.6,.4,0,3],[-10,-1.4,1,2.2]])ball(x,y,z,r,'#eaf8fc',r*.85);eyes(4,.2,1.6,'#2a90a0',.55);box(3,4.4,2,3,-3,3,C.acc)},
  ogruk(C){ball(0,0,0,4.9,C.skin,5);box(0,5.8,-5.4,-.8,-3.6,3.6,C.skin);eyes(4.7,1,1.9,hot('#ffb040',1.4),.7);box(3.4,5.2,1.9,2.9,-3.4,3.4,sd(C.skin,-.25));for(const s of[-1,1]){tube([5.2,-3.4,s*2.6],[6.8,1,s*3],.9,.1,'#f4ecd4',4);plate0([[-1,1.6,s*4.6],[-3.6,4,s*9],[-2,-.6,s*4.8]],sd(C.skin,-.15))}ball(-1.6,5.8,0,2,'#1a1410');tube([-1.6,7,0],[-4,11,0],1.4,.4,'#1a1410',5)}};
 const plate0=(P,c)=>{const k=col(c);tri(P[0],P[1],P[2],k)};

 // ---------------------------------------------------------- KOERPER JE HELD (zusaetzlich zum gemeinsamen Grundkoerper)
 const mantle=(B,c,w)=>{const n=9;for(let i=0;i<n;i++){const a=i/n*6.2832,x=Math.cos(a)*B.sw*.72,z=Math.sin(a)*B.sw*1.25;ball(x,B.T*.95+(i%2)*.6,z,w||2.9,i%2?c:sd(c,-.18),undefined,undefined,5)}};
 const pauld=(B,c,r,s0)=>{for(const s of s0?[s0]:[-1,1])ball(0,B.T*.95,s*(B.sw+B.at*.35),r,c,r*.8,r*1.05,7)};
 const front=(B,x,y0,y1,w,c)=>box(x-.5,x+.6,y0,y1,-w,w,c);
 function skirt(B,len,c,w,tr,open){K=SKT;const n=9,k=col(c),t=col(tr||c);for(let i=0;i<n;i++){const a0=i/n*6.2832+.35,a1=(i+1)/n*6.2832+.35,m=(a0+a1)/2;if(open&&Math.cos(m)>.72)continue;const r0=[B.hw*.75,B.hw*1.1],r1=[B.hw*.75+w,B.hw*1.1+w],L=len*(1-.12*(i%2));
   const P=(a,r,y)=>[Math.cos(a)*r[0],y,Math.sin(a)*r[1]],mid=(a,f)=>P(a,[r0[0]+(r1[0]-r0[0])*f,r0[1]+(r1[1]-r0[1])*f],L*f);quad(P(a0,r0,-1.5),P(a1,r0,-1.5),mid(a1,.86),mid(a0,.86),k);quad(mid(a0,.86),mid(a1,.86),mid(a1,1),mid(a0,1),t)}K=TOR}
 const BDY={
  morvak(C,B){front(B,B.sw*.72,1,B.T*.86,B.sw*.5,C.acc);front(B,B.sw*.78,B.T*.35,B.T*.8,.7,'#e8e0d0');front(B,B.sw*.78,B.T*.56,B.T*.66,2.2,'#e8e0d0');pauld(B,sd(C.col,.18),4.2);skirt(B,9,C.acc,2,sd(C.acc,-.4))},
  brakk(C,B){pauld(B,sd(C.col,.1),6,-1);K=TOR;ball(0,B.T*1.02,B.sw+2,7.4,'#6b6862',6,6.6,6);ball(1.5,B.T*1.2,B.sw+4.5,3.4,'#7d7a72',3,3,5);front(B,B.sw*.72,B.T*.3,B.T*.5,B.sw*.8,'#3a2e24');front(B,B.sw*.8,B.T*.34,B.T*.46,1.8,C.acc);skirt(B,6,'#3a2e24',1.6)},
  vorgath(C,B){mantle(B,'#4a3426',3.2);for(const s of[-1,1])box(B.sw*.62,B.sw*.76,B.T*.4,B.T*.8,s*2.4-.6,s*2.4+.6,C.acc);skirt(B,11,C.col,2.4,sd(C.col,-.3))},
  kael(C,B){lathe(0,0,[[B.T*.94,B.sw*.7,B.sw*.85],[B.T*1.12,B.sw*.75,B.sw*.8],[B.T*1.2,B.sw*.5,B.sw*.55]],7,C.acc);for(const s of[-1,1])box(B.sw*.5,B.sw*.72,B.T*.2,B.T*.9,s*1.9-.5,s*1.9+.5,'#17131d');skirt(B,7,sd(C.col,-.2),1.6);K=CAP;strap(2,15,C.acc);K=CP2;strap(2,14,C.acc,.6)},
  ulric(C,B){mantle(B,'#b8b4aa',3);front(B,B.sw*.72,0,B.T*.7,B.sw*.45,C.acc);skirt(B,9,sd(C.col,-.2),2,'#c9a040')},
  malachar(C,B){for(let i=0;i<3;i++)front(B,B.sw*.66,B.T*(.4+i*.16),B.T*(.46+i*.16),B.sw*.75,'#cfc6a8');pauld(B,'#cfc6a8',2.8);skirt(B,21,C.col,4.5,sd(C.col,-.35))},
  lyra(C,B){front(B,B.sw*.68,B.T*.1,B.T*.85,.6,C.acc);pauld(B,C.acc,2.5);skirt(B,16,C.col,4,C.acc,true)},
  seraphine(C,B){front(B,B.sw*.72,B.T*.5,B.T*.86,B.sw*.75,sd(C.col,.35));ball(B.sw*.75,B.T*.66,0,1.2,hot('#6fa8ff',1.6));pauld(B,sd(C.col,.3),3.1);skirt(B,17,'#46589a',4,'#e0b840',true)},
  voltar(C,B){front(B,B.sw*.74,-2,B.T*.8,B.sw*.75,'#5a4028');for(const s of[-1,1]){tube([-B.sw*.7,B.T*.3,s*3.6],[-B.sw*1.1,B.T*1.35,s*5],1.7,1.4,'#8a5a30',6);for(let i=0;i<3;i++)ball(-B.sw*(.82+i*.1),B.T*(.6+i*.24),s*(4+i*.4),2.3,'#c87a30',.7,2.3,6);ball(-B.sw*1.12,B.T*1.42,s*5.1,2.1,hot('#9fe8ff',1.8))}skirt(B,10,'#5a4028',1.6);for(const h of[HAR,HAL]){K=h;ball(0,0,0,5,'#8a94a2',4.6);box(1,5.4,-1.8,1.8,-3.4,3.4,'#6a7482');ball(0,3,0,1.4,hot(C.acc,1.5))}K=TOR},
  sylva(C,B){lathe(0,0,[[B.T*.1,B.ww*.82,B.ww*1.12],[B.T*.7,B.sw*.74,B.sw*1.08]],7,'#6a4a2a');pauld(B,'#5f8a30',3);skirt(B,11,'#4f7a28',3.6,'#7aca3a')},
  zephira(C,B){lathe(0,0,[[B.T*.55,B.sw*.72,B.sw*1.06],[B.T*.86,B.sw*.74,B.sw*1.06]],7,C.col);front(B,B.sw*.74,B.T*.62,B.T*.8,1.2,C.acc);lathe(0,0,[[-1,B.hw*.8,B.hw*1.2],[1.6,B.hw*.8,B.hw*1.2]],7,C.acc)},
  ogruk(C,B){ball(B.ww*.35,B.T*.34,0,B.ww*1.02,C.skin,B.T*.34,B.ww*1.1,8);ball(0,B.T*1.02,-B.sw-1.5,5.2,bone,4.4,4.6,6);for(const z of[-1.6,1.4])ball(4,B.T*1.02,-B.sw-1.5+z,1,'#14100c',1,1,5);for(let i=-3;i<=3;i++)tube([B.sw*.72-Math.abs(i)*.5,B.T*.82,i*2],[B.sw*.86-Math.abs(i)*.5,B.T*.82-3,i*2],.7,.2,'#f4ecd4',4);skirt(B,10,C.col,2,sd(C.col,-.3))}};
 // Stoffbahn am Umhang-Knochen: y = 0..L nach unten, Breite w0 -> w1
 function strap(w,L,c,n){const k=col(c),e=w*(n||1);quad([0,0,-w],[0,0,w],[0,L,e],[0,L,-e],k)}

 // ---------------------------------------------------------- FIGUR BAUEN (einmal je Aussehen)
 function build(C){G={p:[],n:[],c:[],i:[],w:[]};const B=bodyOf(C),KT=C.kit&&typeof KIT!=='undefined'?KIT[C.kit]:null,lb=C.leg||C.col,kit=C.kit,
   pal=KT&&KT.pal?KT.pal(C):{au:C.col,af:sd(C.col,-.15),hand:sd(C.col,-.3),lu:sd(lb,-.05),ll:sd(lb,-.4),ft:sd(lb,-.6)};
  if(kit==='seraphine')pal.lu='#46589a';   // sonst verschwindet sie auf hellem Boden: dunkelblauer Rock und Umhang, silberblaue Schwingen
  // Grundkoerper
  K=TOR;const bare=kit==='vorgath'||kit==='ogruk'||kit==='zephira'||kit==='voltar',tc3=bare?C.skin:C.col,w=WK;
  lathe(0,0,[[-2,B.hw*.6*w,B.hw*.86*w],[B.T*.1,B.hw*.66*w,B.hw*.95*w],[B.T*.45,B.ww*.68*w,B.ww*.98*w],[B.T*.8,B.sw*.66*w,B.sw*1.02*w],[B.T*.98,B.sw*.4*w,B.sw*.7*w],[B.T+2.4,2,2]],8,tc3);
  lathe(0,0,[[B.T*.02,B.hw*.72*w,B.hw*1.02*w],[B.T*.13,B.hw*.72*w,B.hw*1.02*w]],8,sd(lb,-.35));box(B.hw*.66*w,B.hw*.86*w,B.T*.02,B.T*.14,-1.3,1.3,C.acc);
  if(BDY[kit])BDY[kit](C,B);K=TOR;
  if(C.spikes)for(const s of[-1,1])for(let i=-1;i<=1;i++)tube([i*2.6,B.T*1.02,s*(B.sw+1)],[i*4.4,B.T*1.02+6-Math.abs(i),s*(B.sw+5)],1.3,.1,'#c8c0b0',4);
  if(C.fur&&kit!=='vorgath'&&kit!=='ulric')mantle(B,'#6a4a30',2.7);
  if(C.mark==='flames')for(const s of[-1,1])for(let i=-1;i<=1;i++)lathe(i*2.2,s*(B.sw+1),[[B.T,1.7],[B.T+4,1.5],[B.T+8-Math.abs(i)*2,.1]],4,hot(i?(C.glow||'#ff8a30'):'#fff2a0',1.8));
  // Glieder: y laeuft 0..1 vom Gelenk zum naechsten
  const limb=(b,r0,r1,c)=>{K=b;r0*=w*.5;r1*=w*.5;lathe(0,0,[[-.07,r0*.6],[.04,r0],[.55,(r0+r1)*.52],[.98,r1],[1.06,r1*.6]],6,c)};
  const puff=kit==='zephira';
  for(const[a,b,h,t,s,f]of[[UAR,FAR,HAR,THR,SHR,FTR],[UAL,FAL,HAL,THL,SHL,FTL]]){limb(a,B.at*1.12,B.at*.95,pal.au);limb(b,B.af,B.af*1.05,pal.af);limb(t,B.lt*(puff?1.7:1.15),B.lt*(puff?2.1:.95),pal.lu);limb(s,B.lf*(puff?2.1:1.05),B.lf,pal.ll);
   K=h;ball(0,0,0,B.af*.62*w,pal.hand||pal.af,undefined,undefined,6);K=f;box(-B.ft*.75,B.ft*.5+4.2,-B.ft*.2,B.ft*.85,-B.ft*.62,B.ft*.62,pal.ft||pal.ll)}
  // Kopf, Kronen, Hoerner, Augen
  K=HED;const hk=B.hr/4.7;if(HD[kit])HD[kit](C);else face(C);const gc=C.glow||'#ffe080';
  if(C.horns)for(const s of[-1,1])bend([[0,3.4,s*2.6],[-.6,7,s*6.4],[.6,12.6,s*8]],1.5,.15,C.horns,5);
  if(C.mark==='crown'){lathe(0,0,[[5,4.6,4.4],[6.8,4.9,4.7]],8,hot('#ffd040',1.2));for(let i=0;i<6;i++){const a=i/6*6.28;tube([Math.cos(a)*4.6,6.4,Math.sin(a)*4.4],[Math.cos(a)*5.2,10,Math.sin(a)*5],1,.15,hot('#ffd040',1.3),4)}}
  if(C.mark==='halo')for(let i=0;i<12;i++){const a=i/12*6.2832,b=(i+1)/12*6.2832;tube([Math.cos(a)*6,12.5,Math.sin(a)*6],[Math.cos(b)*6,12.5,Math.sin(b)*6],.6,.6,hot(gc,2),4)}
  if(C.mark==='flames')for(let i=-1;i<=1;i++)lathe(i*2.2-1,i,[[5,1.5],[8,1.3],[12-Math.abs(i)*2,.1]],4,hot(i?gc:'#fff2a0',1.8));
  if(C.mark==='eyes')for(const s of[-1,1])tube([5,.4,s*1.8],[1,1.6,s*6],.95,.1,hot(gc,2.4),4);
  for(let i=0;i<G.p.length/3;i++)if(G.i[i*4]===HED){for(let j=0;j<3;j++)G.p[i*3+j]*=hk*KOPF;G.p[i*3+1]+=B.hr*(KOPF-1.12)*.7}
  // Waffen: C.wg (Entwicklung) laesst die Klinge leuchten
  const m=c=>C.wg?mixh(c,C.wg,.55).map(v=>v*1.7):col(c),wv=C.weapon==='none'?'none':C.wv||C.weapon,wf=W3[wv]||W3[WAL[wv]]||W3.none;K=WPR;wf(C,m);if(C.weapon==='daggers'||C.weapon==='twin'){K=WPL;wf(C,m)}
  if(C.shield){K=SHD;if(C.shield==='kite'){const P=[[8,-5.4],[8.6,0],[8,5.4],[1.6,6.6],[-5,4],[-10,0],[-5,-4],[1.6,-6.6]];plate(P,1.5,sd(C.col,-.1),sd(C.col,-.25));box(-.9,.9,-7,7.4,1,1.9,C.acc);box(-4.4,4.4,2,3.8,1,1.9,C.acc)}
   else{lathe0(8.6,1,'#8a8f98');lathe0(7.5,1.5,'#6e4626');lathe0(3.8,2,C.acc);ball(0,0,2,1.9,'#d0d4da',1.9,1.2)}}
  if(C.cape){K=CAP;const L=13,w0=B.sw*1.02,c=kit==='seraphine'?'#3d4f92':C.cape,k=col(c),k2=col(sd(c,.12));quad([0,0,-w0],[0,0,w0],[0,L,w0*1.25],[0,L,-w0*1.25],k);quad([.5,0,w0*.3],[.5,0,-w0*.3],[.5,L,-w0*.4],[.5,L,w0*.4],k2);
   K=CP2;const n=5,a=w0*1.25,b=w0*1.55;for(let i=0;i<n;i++){const z0=-1+2*i/n,z1=-1+2*(i+1)/n,l=11+((i*7)%3)*2;quad([0,0,z0*a],[0,0,z1*a],[0,l*.8,z1*b],[0,l*.8,z0*b],i%2?k:k2);tri([0,l*.8,z0*b],[0,l*.8,z1*b],[0,l+1.5,(z0+z1)/2*b],i%2?k:k2)}}
  // Fluegel: y = nach aussen, x = nach unten
  if(C.wings)for(const bn of[WGR,WGL]){K=bn;const c0=kit==='seraphine'?'#b9c6ee':C.glow||'#e8eaf4';for(let i=0;i<6;i++){const t=i*4.2,l=20-Math.abs(i-2)*2.6+(i>3?-2:0),y2=t+7+i*1.6;quad([-2-i*.9,t,i*.12],[-2-i*.9,t+5,i*.12],[l,y2+3,i*.25],[l*.82,y2-2,i*.25],col(i%2?c0:sd(c0,kit==='seraphine'?.45:-.14)))}bend([[0,0,0],[-5,10,0],[-6.4,24,0]],1.5,.6,sd(c0,-.08),5)}
  if(C.sigil){K=GND;for(const[r0,r1]of[[11.4,12.3],[16.4,17.5]])for(let i=0;i<20;i++){const a=i/20*6.2832,b=(i+1)/20*6.2832,k=hot(C.sigil,1.6),P=(t,r)=>[Math.cos(t)*r,.9,Math.sin(t)*r];quad(P(b,r1),P(a,r1),P(a,r0),P(b,r0),k)}}
  if(C.orbs){K=ORB;for(let i=0;i<3;i++){const a=i*2.094;ball(Math.cos(a)*15,0,Math.sin(a)*15,2.1,hot(C.orbs,2))}}
  const GR={[HAR]:[HAND,HAND,HAND],[HAL]:[HAND,HAND,HAND],[WPR]:WAFFE,[WPL]:WAFFE,[SHD]:[SCHILD,SCHILD,SCHILD]};
  for(let i=0;i<G.p.length;i+=3){const f=GR[G.i[i/3*4]];if(!f)continue;let l=0;for(let j=0;j<3;j++){G.p[i+j]*=f[j];l+=(G.n[i+j]/=f[j])**2}l=Math.sqrt(l)||1;for(let j=0;j<3;j++)G.n[i+j]/=l}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(G.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(G.n,3));g.setAttribute('color',new T.Float32BufferAttribute(G.c,3));
  g.setAttribute('gn',new T.Float32BufferAttribute(glatt(G),3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(G.i,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(G.w,4));G=null;return g}
 // Normalen aller Dreiecke, die sich am selben Knochen einen Punkt teilen, gemittelt: damit reisst die Kontur an Kanten nicht auf
 function glatt(G){const M=new Map(),k=i=>((Math.round(G.p[i]*20)+4096)*8192+Math.round(G.p[i+1]*20)+4096)*8192*32+(Math.round(G.p[i+2]*20)+4096)*32+G.i[i/3*4],o=new Array(G.p.length);
  for(let i=0;i<G.p.length;i+=3){const q=k(i);let a=M.get(q);if(!a)M.set(q,a=[0,0,0]);for(let j=0;j<3;j++)a[j]+=G.n[i+j]}
  for(let i=0;i<G.p.length;i+=3){const a=M.get(k(i)),l=Math.hypot(a[0],a[1],a[2]);for(let j=0;j<3;j++)o[i+j]=l>.01?a[j]/l:G.n[i+j]}return o}
 function lathe0(r,h,c){const k=col(c),n=10;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,z)=>[Math.cos(t)*r,Math.sin(t)*r,z];tri([0,0,h],p(a,h),p(b,h),k);tri([0,0,-.4],p(b,-.4),p(a,-.4),k);quad(p(a,-.4),p(b,-.4),p(b,h),p(a,h),k)}}

 // ---------------------------------------------------------- FIGUREN-VORRAT
 function shared(){if(sh)return;const ring=new T.BufferGeometry(),rp=[],rc=[],an=(i,r,y=0)=>{const a=i/28*6.2832;return[Math.cos(a)*r,y,Math.sin(a)*r]},v=(p,c,a)=>{rp.push(...p);rc.push(c,c,c,a)};
  for(let i=0;i<28;i++){if(!qual){v([0,-.25,0],0,.46);v(an(i+1,13.2,-.25),0,.46);v(an(i,13.2,-.25),0,.46)}for(const[j,r]of[[i,13.2],[i+1,13.2],[i+1,15.6],[i,13.2],[i+1,15.6],[i,15.6]])v(an(j,r),1,1)}
  ring.setAttribute('position',new T.Float32BufferAttribute(rp,3));ring.setAttribute('color',new T.Float32BufferAttribute(rc,4));
  const mk=fn=>{G={p:[],n:[],c:[],i:[],w:[]};K=0;fn();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(G.p,3));g.setAttribute('color',new T.Float32BufferAttribute(G.c,3));G=null;return g};
  sh={ring,star:mk(()=>{for(let i=0;i<3;i++){const a=i*2.094;ball(Math.cos(a)*8,0,Math.sin(a)*8,1.8,'#ffe060',1.8,1.8,4)}}),bub:new T.IcosahedronGeometry(1,2),
   blade:mk(()=>{plate([[-7,-1.3],[6,-1.3],[10,0],[6,1.3],[-7,1.3]],.7,'#e8f0ff','#ffffff');box(-3,3,-8.4,-7,-.8,.8,'#d4b050');box(-.6,.6,-12,-8.4,-.6,.6,'#6a4428')}),
   bird:mk(()=>{const k=col('#7fffd4');tri([3,0,0],[-2,0,1],[-1,2.4,8],k);tri([3,0,0],[-1,2.4,-8],[-2,0,-1],k);tri([4,0,0],[-5,.4,1.4],[-5,.4,-1.4],col('#e0fff4'))}),
   bas:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),bubM:new T.MeshBasicMaterial({color:'#ffe080',transparent:true,opacity:.24,depthWrite:false})}}
 // Fertige Formen bleiben beim Wechsel Menue <-> Kampf liegen (Bauen dauert am Handy je Held spuerbar), die zuletzt benutzten n Stueck. Andere Grafik-Stufe: alles neu
 let gQ=-1;const formen=n=>{for(const[k,g]of geos){if(geos.size<=n)break;g.dispose();geos.delete(k)}},guete=()=>{if(gQ!==qual){if(gQ>=0)formen(0);gQ=qual}},frisch=(k,g)=>{if(geos.get(k)!==g){geos.set(k,g);return}geos.delete(k);Map.prototype.set.call(geos,k,g)};
 const stempel=(m,nr)=>Object.assign(m,{stencilWrite:true,stencilRef:nr,stencilFunc:519,stencilZPass:7681});
 function slot(id){let s=pool.get(id);if(s)return s;shared();const bones=[];for(let i=0;i<NB;i++){const b=new T.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;bones.push(b)}
  const sk=new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),o={satt:1.3,side:T.DoubleSide},LK=A3D.LOOK,mat=LK.stoff(o),matT=LK.stoff({transparent:true,opacity:.5,...o}),
   // Umriss hinter Waenden: vor der Figur, nach der Welt gezeichnet, nur wo schon etwas davor liegt
   silM=new T.MeshBasicMaterial({side:T.DoubleSide,depthFunc:T.GreaterDepth,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,opacity:.55,fog:false}),   // Farbe und Deckkraft je Bild (o.sil, o.sa)
   ringM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),g0=new T.BufferGeometry(),
   // Leuchtrand: dieselbe Form, im Bild nach aussen geschoben und ein Stueck nach hinten gerueckt, so bleibt nur der Saum sichtbar
   uW={value:1},randM=LK.saum('#ffffff',uW,9),
   // Kontur: duenner, dunkler und naeher dran, zeichnet deshalb auch Arme und Waffen vor dem Koerper nach
   uK={value:STRICH},konM=LK.saum(LK.tinte,uK,3),
   mesh=new T.SkinnedMesh(g0,mat),sil=new T.SkinnedMesh(g0,silM),rnd3=new T.SkinnedMesh(g0,randM),kon=new T.SkinnedMesh(g0,konM),ring=new T.Mesh(sh.ring,ringM);
  for(const m of[mesh,sil,rnd3,kon]){m.bind(sk,new T.Matrix4());m.frustumCulled=false;sc.add(m)}mesh.renderOrder=2;sil.renderOrder=1;kon.renderOrder=1.6;rnd3.renderOrder=2.5;
  // Der Teamrand liegt nur aussen: Koerper und Kontur stempeln ihre Nummer ins Bild (Stencil), der Rand kommt danach und laesst diese Stellen aus. 519 = immer, 7681 = eintragen, 517 = ungleich
  const nr=pool.size%250+1;for(const m of[mat,matT,konM])stempel(m,nr);Object.assign(randM,{stencilWrite:true,stencilRef:nr,stencilFunc:517,stencilZPass:7681,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});Object.assign(silM,{stencilWrite:true,stencilRef:nr,stencilFunc:517,stencilZPass:7681});   // Rand und Umriss sind durchscheinend: jede Stelle nur einmal mischen, sonst wird sie wieder satt. Die Deckkraft des Bildes selbst bleibt 1 (blendSrcAlpha/blendDstAlpha), sonst scheint die Seite dahinter durch
  rnd3.visible=false;ring.renderOrder=2;ring.frustumCulled=false;sc.add(ring);
  s={nr,mesh,sil,rnd3,kon,konM,randM,uW,uK,ring,bones,sk,mat,matT,silM,ringM,ex:{},key:'',fr:0};pool.set(id,s);return s}
 // Zusatz-Netze je Figur (Sterne, Schutzblase, Schwerter, Falken), erst bei Bedarf
 function extra(s,k,g,m){let e=s.ex[k];if(!e){e=s.ex[k]=new T.Mesh(g,m);e.frustumCulled=false;e.renderOrder=4;sc.add(e)}e.visible=true;e.userData.fr=fr;return e}

 // ---------------------------------------------------------- KNOCHEN SETZEN
 const R={x:0,y:0,z:0,c:1,s:0,k:1};   // Wurzel: Ort, Blickwinkel (cos/sin), Massstab
 const crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
 function put(b,X,Y,Z,O){const e=b.matrixWorld.elements,k=R.k;let i=0;for(const v of[X,Y,Z]){e[i++]=k*(v[0]*R.c-v[2]*R.s);e[i++]=k*v[1];e[i++]=k*(v[0]*R.s+v[2]*R.c);e[i++]=0}
  e[12]=R.x+k*(O[0]*R.c-O[2]*R.s);e[13]=R.y+k*O[1];e[14]=R.z+k*(O[0]*R.s+O[2]*R.c);e[15]=1}
 const limbB=(b,a,c)=>{const Y=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],X=nrm(crs(Y,[0,0,1]));put(b,X,Y,nrm(crs(X,Y)),a)};
 const axisB=(b,Y,ref,O)=>{Y=nrm(Y);const X=nrm(crs(Y,ref));put(b,X,Y,crs(X,Y),O)};   // Y = Laengsachse, ref = ungefaehre z-Achse
 function pose(s,C,p){const B=bodyOf(C),S=skel(0,0,1,1,p,B,C),b=s.bones,low=p.lean<-1,g2=C.grip!=null?clamp(p.g2??1,0,1):0,
   zS=B.sw*1.04+B.at*.3,zH=B.hw*.55,tw=low?0:clamp((p.fa1-p.ba1)*.17,-.42,.42),st=Math.sin(tw),ct=Math.cos(tw),P3=(q,z,dx)=>[q.x+(dx||0),Math.max(.6,-q.y),z];
  const ly=low?3:0,up=q=>({x:q.x,y:q.y-ly}),hip=P3(up(S.hip),0),nk=P3(up(S.neck),0),Yt=nrm([nk[0]-hip[0],nk[1]-hip[1],0]),Xt=crs(Yt,[0,0,1]);
  put(b[TOR],[Xt[0]*ct,Xt[1]*ct,-st],Yt,[Xt[0]*st,Xt[1]*st,ct],hip);
  const hr=clamp(p.lean*.35+(p.hd||0),-1.1,1.1)+(low?-1.1:0);put(b[HED],[Math.cos(hr),-Math.sin(hr),0],[Math.sin(hr),Math.cos(hr),0],[0,0,1],P3(up(S.head),0));
  // Arme: Oberkoerper dreht beim Schlag mit (tw); Zweihandwaffen fuehren beide Haende vor den Koerper
  const hz=g2?zS*.45:zS*1.02,f0=P3(up(S.sh),zS*ct,zS*st),f1=P3(up(S.fe),zS*1.16,zS*st*.7),f2=P3(up(S.fh),hz,zS*st*.4),b0=P3(up(S.sh),-zS*ct,-zS*st),b1=P3(up(S.be),-zS*1.16,-zS*st*.7),b2=P3(up(S.bh),-zS*1.02+(hz+zS*1.02)*g2*.96,-zS*st*.4*(1-g2)+zS*st*.4*g2);
  limbB(b[UAR],f0,f1);limbB(b[FAR],f1,f2);limbB(b[UAL],b0,b1);limbB(b[FAL],b1,b2);axisB(b[HAR],[f2[0]-f1[0],f2[1]-f1[1],f2[2]-f1[2]],[0,0,1],f2);axisB(b[HAL],[b2[0]-b1[0],b2[1]-b1[1],b2[2]-b1[2]],[0,0,1],b2);
  // Beine
  const legs=[[THR,SHR,FTR,S.fk,S.ff,1],[THL,SHL,FTL,S.bk,S.bf,-1]];for(const[t,h,f,k,e,sg]of legs){const a=[hip[0],hip[1],sg*zH],m=P3(up(k),sg*zH*1.2),n=P3(up(e),sg*zH*1.3);limbB(b[t],a,m);limbB(b[h],m,n);low?put(b[f],[0,1,0],[-1,0,0],[0,0,1],n):put(b[f],[1,0,0],[0,1,0],[0,0,1],n)}
  // Waffen: Schneide zeigt in Schlagrichtung, leicht nach aussen gekippt, damit man sie auch von hinten sieht
  const wp=(bn,a,h,o)=>put(b[bn],[-Math.cos(a),-Math.sin(a),0],[Math.sin(a),-Math.cos(a),o],[-Math.sin(a)*o,Math.cos(a)*o,1],h);wp(WPR,S.wa,f2,g2?.1:.2);wp(WPL,S.ba,b2,-.2);
  const N=nrm([.8,.1,-.6]),Xs=nrm(crs([0,1,0],N));put(b[SHD],Xs,crs(N,Xs),N,[b2[0]+N[0]*2.4,b2[1],b2[2]+N[2]*2.4]);
  // Stoff: haengt nach unten, weht bei Bewegung nach hinten
  const wd=clamp(p.lean*.9+(p.hx||0)*.05,-.3,1),t0=tick*.08+s.ph,a1=.2+wd*.75+Math.sin(t0)*.06,a2=a1+.12+wd*.25+Math.sin(t0*1.3+1)*.1,dn=a=>low?[-Yt[0],-Yt[1],0]:[-Math.sin(a),-Math.cos(a),0],
   bk=[nk[0]-Xt[0]*B.sw*.62-Yt[0]*1.4,nk[1]-Xt[1]*B.sw*.62-Yt[1]*1.4,0],d1=dn(a1),d2=dn(a2);axisB(b[CAP],d1,[0,0,1],bk);axisB(b[CP2],d2,[0,0,1],[bk[0]+d1[0]*13,bk[1]+d1[1]*13,0]);
  const sY=low?[-Yt[0],-Yt[1],0]:nrm([-Yt[0]*.5-wd*.18,-1,0]);axisB(b[SKT],sY,[0,0,-1],[hip[0],hip[1]+1,0]);
  const wf=.45+Math.sin(tick*.16+s.ph)*.22+(p.act==='dash'?.4:0);for(const[bn,sg]of[[WGR,1],[WGL,-1]]){const Y=nrm([-.5,Math.sin(wf),sg*Math.cos(wf)]),X=nrm([-.25,-1,sg*.35]),Z=nrm(crs(X,Y));put(b[bn],crs(Y,Z),Y,Z,[nk[0]-Xt[0]*B.sw*.6,nk[1]-2,sg*B.sw*.4])}
  put(b[GND],[1,0,0],[0,1,0],[0,0,1],[0,0,0]);const oa=tick*.06;put(b[ORB],[Math.cos(oa),0,Math.sin(oa)],[0,1,0],[-Math.sin(oa),0,Math.cos(oa)],[0,26+Math.sin(tick*.08)*2.5,0]);return{top:Math.max(-S.head.y+11,16)}}

 // ---------------------------------------------------------- AUFRUFE AUS arena3d.js
 // o: key (Aussehen), C, p (Pose), x,y,z (Welt), a (Blickwinkel), k (Groesse), al, flash, ring (Farbe oder null), sil (Farbe oder null), rand/rb/ra (Leuchtrand: Farbe, Breite, Deckkraft), sa/ga (Deckkraft von sil und ring)
 function fig(id,o){const C=o.C,s=slot(id),N=o.h&&A.NEU[o.h.ci];if(s.ph===undefined)s.ph=pool.size*1.7;if(s.key!==o.key){let g=geos.get(o.key);if(!g){g=N?N.bau(C,qual):build(C);}frisch(o.key,g);s.mesh.geometry=s.sil.geometry=s.rnd3.geometry=s.kon.geometry=g;s.key=o.key}
  const fj=o.h?o.h.flash|0:0;if(fj>(s.fv|0)){s.fT=A.takt();if(!N&&typeof FX3!=='undefined')FX3.treffer(o.x,o.y,o.z)}s.fv=fj;const fa=A.takt()-(s.fT??-99),bl=o.flash&&fa>=0?fa<2?1:Math.max(0,.45*(1-(fa-2)/6)):0;   // kurz weiss, dann schnell zurueck zur Farbe
  const k=C.scale*o.k*FS*(N?1:1+.09*bl);R.x=o.x;R.y=o.y;R.z=o.z;R.c=Math.cos(o.a);R.s=Math.sin(o.a);R.k=k;const r=N?N.pose(s,C,o,R):pose(s,C,o.p);s.fr=fr;
  const m=N?N.stoff(s,o,qual):o.al<1?s.matT:s.mat;s.mesh.material=m;if(m.stencilRef!==s.nr)stempel(m,s.nr);if(o.al<1)m.opacity=o.al;if(N){const g=s.n3&&s.n3.gT;if(g&&o.h&&o.h.down)m.emissive.setRGB(g[0],g[1],g[2])}else if(bl>0){const f=.1+.95*bl;m.emissive.setRGB(f,f,f)}else if(o.hell)m.emissive.setRGB(o.hell,o.hell,o.hell);else if(C.glow){const g=col(C.glow);m.emissive.setRGB(g[0]*.14,g[1]*.14,g[2]*.14)}else m.emissive.setRGB(0,0,0);
  s.mesh.visible=true;s.mesh.castShadow=qual>0&&o.al>=1;s.mesh.receiveShadow=false;s.sil.visible=!!o.sil&&!(s.n3&&s.n3.bwB);if(o.sil){s.silM.color.set(o.sil);s.silM.opacity=o.sa??.55}
  s.rnd3.visible=!!o.rand&&o.al>=.5;if(o.rand){s.randM.color.set(o.rand);s.randM.opacity=o.ra??1;s.uW.value=(o.rb||1.5)+STRICH*.6}s.uK.value=STRICH*(.5+.5*(o.du??1));s.kon.visible=o.al>=.9;
  s.ring.visible=!!o.ring;if(o.ring){s.ringM.color.set(o.ring);s.ringM.opacity=.9*(o.ga??1)*Math.min(1,o.al+.1);s.ring.position.set(o.x,o.y+.8,o.z)}
  if(A.glatt)zwischen(s,o);else s.gT=-9;
  blende(s,o);if(A.nach)A.nach(s,o);   // nach: Monster verformen beim Treffer (treffergefuehl.js, nur SURVIVAL)
  s.top=r.top*k;return{s,k,top:s.top}}
 // Zwischenbilder (Heldenwahl, Menue): Bild = Mischung aus den Haltungen der letzten zwei Schritte, je nach SCHRITTF. Laeuft so einen Schritt hinterher, dafuer ohne Ruckeln bei 120 Hz und schwankendem Takt
 function zwischen(s,o){const b=s.bones,n=b.length;if(!s.gC){s.gC=new Float32Array(n*16);s.gP=new Float32Array(n*16);s.gR=[0,0,0,0];s.gT=-9}
  if(tick!==s.gT){const t=s.gP;s.gP=s.gC;s.gC=t;for(let i=0;i<n;i++)s.gC.set(b[i].matrixWorld.elements,i*16);const R0=s.gR;R0[0]=R0[2];R0[1]=R0[3];R0[2]=o.x;R0[3]=o.z;
   if(tick!==s.gT+1||s.gK!==o.key||Math.hypot(s.gC[12]-s.gP[12],s.gC[14]-s.gP[14])>30){s.gP.set(s.gC);R0[0]=o.x;R0[1]=o.z}s.gT=tick;s.gK=o.key}   // neu, anderer Held oder Sprung: nicht mischen
  const a=typeof SCHRITTF==='number'?SCHRITTF:1,P=s.gP,C=s.gC;for(let i=0;i<n;i++){const e=b[i].matrixWorld.elements,j0=i*16;for(let j=0;j<16;j++)e[j]=P[j0+j]+(C[j0+j]-P[j0+j])*a}
  if(s.ring.visible){const g=s.gR;s.ring.position.x=g[0]+(g[2]-g[0])*a;s.ring.position.z=g[1]+(g[3]-g[1])*a}}
 // Weiche Uebergaenge: wechselt der Held die Aktion (Laufen, Attacke, Stehen) oder beginnt eine neue Attacke,
 // springt die Haltung nicht, sondern blendet ueber UEB Schritte von der zuletzt gezeigten Haltung in die neue. Gerechnet relativ zur Figur, damit Laufen nicht mitgeschleppt wird
 const UEB=5;
 function blende(s,o){const h=o.h;if(!h){s.uK=null;return}const b=s.bones,n=b.length,act=h.act||'idle',at=h.at,tF=tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1);
  if(!s.uL||s.uL.length!==n*16){s.uL=new Float32Array(n*16);s.uA=new Float32Array(n*16);s.uK=null}
  const neu=s.uK===o.key&&s.uT!==undefined&&tF-s.uT<3&&(act!==s.uAct||(act!=='idle'&&act!=='walk'&&typeof at==='number'&&typeof s.uAt==='number'&&at<s.uAt));
  if(neu){s.uA.set(s.uL);s.u0=tF}
  const w=s.u0===undefined?0:1-(tF-s.u0)/UEB;
  if(w>0&&w<=1){const v=w*w*(3-2*w),A0=s.uA;for(let i=0;i<n;i++){const e=b[i].matrixWorld.elements,j0=i*16;for(let j=0;j<12;j++)e[j]+=(A0[j0+j]-e[j])*v;e[12]+=(A0[j0+12]+o.x-e[12])*v;e[13]+=(A0[j0+13]+o.y-e[13])*v;e[14]+=(A0[j0+14]+o.z-e[14])*v}}
  else s.u0=undefined;
  const L=s.uL;for(let i=0;i<n;i++){const e=b[i].matrixWorld.elements,j0=i*16;for(let j=0;j<16;j++)L[j0+j]=e[j];L[j0+12]-=o.x;L[j0+13]-=o.y;L[j0+14]-=o.z}
  s.uK=o.key;s.uT=tF;s.uAct=act;s.uAt=at}
 // Vorbauen waehrend des Ladebilds (Generator, eine Figur je Stueck). proben = Netze, deren Shader erst im Kampf gebraucht werden
 A.proben=[];
 // Schluessel einer Heldenfigur: Skin oder Form der Entwicklung (evo3d.js). Stellt zugleich ein, was gebaut und bewegt wird. Im SURVIVAL steckt die Entwicklung nur in der Form, sonst entstuende dieselbe Figur mehrmals
 const evo3=()=>typeof EVO3!=='undefined'&&EVO3.stell?EVO3:null,schl=p=>{const E=evo3(),z=E?E.stell(p):SKINS.stell(p);return p.ci+':'+(p.evo&&!(E&&EVOS.an())?p.evo.join():'')+z};
 A.form={schl:p=>schl(p),hat:k=>geos.has(k),setz(k,g){frisch(k,g)},weg(k){const g=geos.get(k);if(g){g.dispose();geos.delete(k)}},alle:()=>[...geos.keys()],get q(){return qual},get da(){return!!T}};
 A.vor=function*(T3,scene3,q,V){T=T3;sc=scene3;qual=q;guete();A.proben=[];let s=null;
  const eine=(id,key,C,b)=>{if(bad.has(b))return;try{const N=A.NEU[b];let g=geos.get(key);if(!g){g=N?N.bau(C,q):build(C);}frisch(key,g);s=slot(id);s.mesh.geometry=s.sil.geometry=s.rnd3.geometry=s.kon.geometry=g;s.key=key;s.mesh.castShadow=q>0}catch(e){bad.add(b);console.error('3D-Figur '+b+' faellt auf die Bildtafel zurueck',e)}};
  for(const p of V.P)if(p&&!p.gone){eine('h'+p.slot,schl(p),lookC(p.ci,p.evo),p.ci);yield;if(evo3())yield*EVO3.laden(p);if(p.ci===16&&A.NEU.ek&&!bad.has('ek')){const k=schl({ci:'ek',evo:p.evo,skin:p.skin});if(!geos.has(k)){try{geos.set(k,A.NEU.ek.bau(lookC(16,p.evo),q))}catch(e){bad.add('ek')}yield}}}   // Eskaron zu Fuss: sonst entstuende seine Form erst mitten im Kampf
  // Knechte: alle drei fuer Malachar. Im SURVIVAL immer der Ritter, er ist der Haendler und entstuende sonst erst in der ersten Pause (Ruckler)
  {const mal=V.P.some(p=>p&&p.ci===5);for(const kd of mal?['skel','knight','giant']:V.srv?['knight']:[])if(A.NEU[kd]&&!bad.has(kd)&&!geos.has(kd)){try{geos.set(kd,A.NEU[kd].bau(ALLY[kd].C,q))}catch(e){bad.add(kd);console.error('3D-Knecht '+kd+' faellt auf die Bildtafel zurueck',e)}yield}}
  for(const kd in A.NEU){const M=A.NEU[kd].kn;if(!M||!M.vor||bad.has(kd)||!(V.srv||V.al&&V.al.some(a=>a.kind===kd)))continue;for(const C of M.vor(V))if(!geos.has(C.key)){try{geos.set(C.key,A.NEU[kd].bau(C,q))}catch(e){bad.add(kd);console.error('3D-Monster '+kd+' faellt auf die Bildtafel zurueck',e)}yield}}   // Monster (Survival): Formen vorbauen
  for(const p of V.prin){eine('q'+p.t,'pr'+p.t,PRC[p.t],'pr');yield}
  // Mit nur einem Helden (Survival) kann der Menue-Uebergang (B3D.ende -> release) die geteilten Teile sh nach dem Bau der Figur schon wieder weggeraeumt haben: neu anlegen (shared prueft selbst)
  if(s)shared();
  if(typeof FX3!=='undefined')A.proben0=FX3.proben(T,sc,q);if(s){const m=new T.SkinnedMesh(s.mesh.geometry,s.matT);m.bind(s.sk,new T.Matrix4());A.proben=[m,new T.Mesh(sh.star,sh.bas),new T.Mesh(sh.bub,sh.bubM),...(A.proben0||[])];const N=Object.keys(A.NEU)[0];if(N!==undefined){const n=new T.SkinnedMesh(s.mesh.geometry,A.NEU[N].stoff(s,{al:1,C:CHARS[N],h:{flash:0}},q));n.bind(s.sk,new T.Matrix4());A.proben.push(n);const h=new T.SkinnedMesh(s.mesh.geometry,A.NEU[N].stoff(s,{al:.5,C:CHARS[N],h:{flash:0}},q));h.bind(s.sk,new T.Matrix4());A.proben.push(h)}}};   // auch halb durchsichtig (Busch, Tarnung)
 // Bilduhr: Zeitlupe nach dem letzten K.o. (nur allein) und im Kampf GLZ.uhr() aus glanz.js (eigenes Ultimate, K.o., Kill; nur Bild, nur dieses Geraet). uL nur bei neuer Runde auf 0, sonst springen die Figuren nach der Zeitlupe
 let uV=null;
 function uhr(){const V=typeof Wv!=='undefined'?Wv:null,d=tick-uT;uT=tick;if(!V||!V.arena){uL=uR=0;uV=null;return}if(V!==uV){uV=V;uL=uR=0}
  const gz=V.phase==='fight'&&typeof GLZ!=='undefined'?GLZ.uhr():1,f=V.phase==='over'?(MB.lupe()&&NET.role!=='host'&&NET.role!=='guest'?1/3:1):gz;
  if(d>0&&d<30&&f<1){uR+=d*f;const g=Math.floor(uR+1e-6);uR-=g;uL+=d-g}}
 A.begin=function(T3,scene3,q){T=T3;sc=scene3;qual=q;guete();fr++;uhr();if(evo3())EVO3.arbeite();if(typeof FX3!=='undefined')FX3.begin(T3,scene3,q)};
 A.end=function(){for(const s of pool.values()){const v=s.fr===fr;if(!v)s.mesh.visible=s.sil.visible=s.rnd3.visible=s.kon.visible=s.ring.visible=false;for(const k in s.ex)if(s.ex[k].userData.fr!==fr)s.ex[k].visible=false}if(typeof FX3!=='undefined')FX3.end()};
 // Held, gr = Groesse (3 gegen 3: AH.BILD). Rueckgabe: Hoehe ueber dem Fusspunkt (fuer Name und Balken) oder 0 = bitte Bildtafel
 A.hero=function(p,x,y,z,a,al,tc,gr=.82){if(OFF||bad.has(p.ci))return 0;
  if(p.down){const f=TOD.flug(p);if(f){x+=f.x;z+=f.y*1.25;y+=f.h;const S=A.zustand(p.slot),b=f.w+(S&&S.vorn?0:Math.PI);a+=Math.atan2(Math.sin(b-a),Math.cos(b-a))*f.dr}}
  try{const C=lookC(p.ci,p.evo),pf={act:p.down?'ko':p.act,at:p.at,mv:p.mv,ground:true,stunMax:12,dashD:p.dashD||1,ci:p.ci},ps=A.NEU[p.ci]?null:poseOf(pf),hell=p.inv>0&&!p.down&&al>=1?.2+.15*Math.sin(tick*.55):0;   // Schutz: hell pulsieren statt durchsichtig werden, sonst scheint der farbige Rand durch den Koerper
   const c0=p.down||al<1?null:KLAR3.rand(p),b0=(KLAR3.ich(p)?2.9:2.1)*KLAR3.duenn(p),SM=typeof SCHIM!=='undefined'?SCHIM.held(p,tc,c0,b0):{rand:c0,rb:b0,ring:KLAR3.ich(p)?'#ffffff':tc,sil:tc};   // Schimmer in Teamfarbe: glanz_licht.js
   const r=fig('h'+p.slot,{h:p,key:schl(p),C,p:ps,x,y,z,a,k:gr,al,hell,flash:p.flash>0?Math.min(1,p.flash/7):0,...SM,sil:al<.3||p.down?null:SM.sil,du:KLAR3.duenn(p)}),s=r.s,h=r.top;
   if(p.down&&typeof GEF!=='undefined'&&GEF.geist)GEF.geist(p,s,x,y,z,h,extra,T);   // Geist steigt auf (helden3d_gefuehl.js)
   if(p.stun>0&&!p.down){const e=extra(s,'st',sh.star,sh.bas);e.position.set(x,y+h+3,z);e.rotation.y=tick*.12}
   if(p.shield>0&&!p.down){const e=extra(s,'bub',sh.bub,sh.bubM);e.position.set(x,y+h*.5,z);const f=1+.04*Math.sin(tick*.3);e.scale.set(h*.42*f,h*.6*f,h*.42*f)}
   if(!p.down){const ob=vis(p,'orbit')|0,fa=vis(p,'falcon')|0;for(let i=0;i<ob;i++){const t=tick*.08+i*6.2832/ob,e=extra(s,'ob'+i,sh.blade,sh.bas);e.position.set(x+Math.cos(t)*27,y+20,z+Math.sin(t)*27);e.rotation.set(Math.PI/2,0,t)}
    for(let i=0;i<fa;i++){const t=tick*.05+i*6.2832/fa,e=extra(s,'fa'+i,sh.bird,sh.bas);e.position.set(x+Math.cos(t)*19,y+h+8+Math.sin(t*2)*2,z+Math.sin(t)*19);e.rotation.y=-t-Math.PI/2;e.scale.y=1+Math.sin(tick*.5+i)*.8}}
   return h}catch(e){bad.add(p.ci);console.error('3D-Figur '+p.ci+' faellt auf die Bildtafel zurueck',e);return 0}};
 // Prinzessin: steht zu Hause oder am Boden, wird getragen quer ueber der Schulter gehalten
 A.princess=function(q,x,y,z,a){if(OFF||bad.has('pr'))return 0;
  try{const C=PRC[q.t],car=q.st==='carried';
   if(A.NEU.pr){const r=car&&pool.get('h'+q.car),h=car?(r&&r.fr>=fr-1&&r.top||46)*.6:0,b=a-1.57;if(car){x-=Math.cos(b)*5;z-=Math.sin(b)*5}else a+=q.t?-1.15:1.15;   // liegt quer im Nacken des Traegers, schaut sonst halb zur Kamera
    const f=fig('q'+q.t,{h:{ci:'pr',act:'idle',at:0,team:q.t,slot:-9,getr:car,liegt:q.st==='drop'},key:'pr'+q.t,C,x,y:y+h,z,a,k:1.1*AH.BILD,al:1,flash:false,ring:car?null:'#ffb0d8',sil:'#ffb0d8'});return(car?h+16:f.top)}
   const ps=poseOf(car?{act:'hit',at:tick%12,ground:false,stunMax:12}:{act:'idle',at:tick,ground:true});
   return fig('q'+q.t,{key:'pr'+q.t,C,p:ps,x,y:y+(car?29:0),z,a,k:1.04*AH.BILD,al:1,flash:false,ring:car?null:'#ffb0d8',sil:'#ffb0d8'}).top+(car?29:0)}catch(e){bad.add('pr');console.error('3D-Prinzessin faellt auf die Bildtafel zurueck',e);return 0}};
 // Feste Nummer je Knecht, auch beim Gast, wo die Liste in jedem Bild neu kommt: erst dasselbe Objekt, sonst der naechste gleicher Art. null = keine 3D-Figur
 let KN=[];
 A.knechte=function(al){KN=KN.filter(k=>tick-k.tk<4&&tick>=k.tk);const frei=new Set(KN),R=al.map(()=>null),pa=(i,k)=>{const a=al[i];frei.delete(k);k.neu=false;k.ref=a;k.x=a.x;k.y=a.y;k.act=a.act;k.at=a.at;k.tk=tick;R[i]=k},geht=a=>{const kd=a.kind||'skel',N=A.NEU[kd];return!!N&&!!(ALLY[kd]||N.kn)&&!bad.has(kd)};   // N.kn: weitere Figuren ohne Heldennummer (Monster in monster3d_a.js)
  if(OFF)return R;al.forEach((a,i)=>{if(geht(a))for(const k of frei)if(k.ref===a){pa(i,k);break}});
  al.forEach((a,i)=>{if(R[i]||!geht(a))return;let b=null,bd=34;for(const k of frei){if(k.kind!==(a.kind||'skel')||k.o!==a.o||k.act==='die'&&a.act!=='die'||a.act==='rise'&&(k.act!=='rise'||a.at<k.at))continue;const d=Math.hypot(k.x-a.x,k.y-a.y);if(d<bd){bd=d;b=k}}
   if(b)pa(i,b);else{let n=0;while(KN.some(k=>k.n===n))n++;b={n,kind:a.kind||'skel',o:a.o};KN.push(b);pa(i,b);b.neu=true}});return R};
 // Malachars Knechte (helden3d_k.js): a wie in V.al, id = fester Schluessel je Knecht. Rueckgabe: Hoehe oder 0 = bitte Bildtafel
 A.ally=function(a,id,x,y,z,w,tc,gr=1){const kd=a.kind||'skel';if(OFF||!A.NEU[kd]||bad.has(kd))return 0;
  try{const M=A.NEU[kd].kn,K=ALLY[kd]||M,st=a.act==='rise',ti=a.act==='die',o=typeof Wv!=='undefined'&&Wv&&Wv.P&&Wv.P[a.o],al=M&&M.al?M.al(a):ti?klemm01(1-(a.at-16)/14):1,q=pool.get('k'+id);if(q&&q.n3&&st&&q.n3.act!=='steigt')q.n3=null;if(al<=0)return 1;
   const h={ci:kd,act:ti?'ko':a.act==='light'?'light':a.act==='walk'?'walk':'idle',steigt:st,at:a.at,mv:a.act==='light'?{s:14,a:3,r:13}:null,team:o?o.team:-9,slot:a.o,down:ti,flash:a.flash|0};if(M&&M.h)M.h(a,h);   // Monster: Haltung aus dem eigenen Objekt
   const O={h,key:M&&M.key?M.key(a):kd,C:M&&M.C?M.C(a):K.C,x,y,z,a:w,k:K.k*gr,al,flash:a.flash>0?Math.min(1,a.flash/7):false,ring:st||ti?null:tc||null,sil:null,rand:null,du:KLAR3.duenn(o||a)};let t=fig('k'+id,O).top;
   if(!(t===t)){const s=pool.get('k'+id);if(s)s.n3=null;t=fig('k'+id,O).top}return t}catch(e){bad.add(kd);console.error('3D-Knecht '+kd+' faellt auf die Bildtafel zurueck',e);return 0}};   // NaN: verdorbener Zustand wird verworfen und neu gesetzt
 const klemm01=v=>v<0?0:v>1?1:v;
 A.release=function(){if(!T)return;if(typeof FX3!=='undefined')FX3.release();for(const s of pool.values())if(s.neuM)for(const m of s.neuM)m.dispose();for(const s of pool.values()){sc.remove(s.mesh,s.sil,s.rnd3,s.kon,s.ring);for(const k in s.ex)sc.remove(s.ex[k]);s.sk.dispose();for(const m of[s.mat,s.matT,s.silM,s.randM,s.konM,s.ringM])m.dispose()}pool.clear();formen(16);
  if(sh){for(const k in sh)sh[k].dispose();sh=null}};
 A.zustand=id=>{const s=pool.get("h"+id);return s&&s.n3||null};
 A.info=()=>({figuren:pool.size,formen:geos.size,tafel:[...bad],dreiecke:[...geos.entries()].map(([k,g])=>k+'='+(g.index?g.index.count:g.attributes.position.count)/3).join(' ')});
 A.teile={get T(){return T},set T(v){if(!T)T=v},col,sd,hot,mixh};
 return A})();
