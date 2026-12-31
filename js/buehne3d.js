// Fallen Thrones - BUEHNE: die 3D-Szene hinter Hauptmenue, Heldenwahl, Lobby und Schlussbildern (Thronsaal je Reich).
// =====================================================================================
// Kein eigener WebGL-Kontext: Renderer, Szene und Licht kommen geliehen aus arena3d.js (A3D.leihe), die Figuren aus H3D.
// So geht es: ein Bildschirm ruft in SEINEM Malen B3D.zeige({welt,helden,kam,..}). true = das 3D-Bild steht, der Spiel-Canvas darueber bleibt durchsichtig.
// false = 3D ist (noch) nicht da, dann malt der Bildschirm sein 2D-Bild. B3D.da (0..1) blendet vom 2D- zum 3D-Bild ueber.
// Wer ein Bild lang nicht mehr zeigt, hat die Buehne verlassen: B3D.ende() (aus uebergang.js, nach jedem Bild) gibt alles frei.
// Masse: ein Held ist rund 50 hoch und steht auf y=0. x nach rechts, z zur Kamera. Blickwinkel a: 0 = nach rechts, PI/2 = zur Kamera.
const B3D=(()=>{
 const YS=1.25,FOV=26,TF=Math.tan(FOV*Math.PI/360),A={da:0,an:false};
 // Farben je Reich: Himmel oben, Mitte, Horizont | Boden | Stein hell, mittel, dunkel | Zierde | Leuchten
 const FA=[{h:['#06284c','#15708f','#7fd8d8'],b:['#3f8f97','#37838c'],s:['#9cc4ca','#5f8b96','#2c4e5b'],z:'#e6bd4c',g:'#62ecff',n:'#1b6f86'},
  {h:['#12060c','#541710','#ff8436'],b:['#5c3a30','#4f3129'],s:['#776a6e','#4a3d42','#241b1f'],z:'#cf7a3c',g:'#ff6a18',n:'#6a2214'},
  {h:['#1a4a88','#62a6dc','#dff4ff'],b:['#d3e8f5','#c2dcee'],s:['#d4eaf7','#93bfde','#4c80aa'],z:'#f6fcff',g:'#8ff0ff',n:'#8cc0e2'},
  {h:['#08201f','#28583c','#d2e284'],b:['#5d7d3b','#516f34'],s:['#8f7d5e','#5f4e37','#33291b'],z:'#a2c24e',g:'#baff60',n:'#3f6a42'}];
 let T=null,L=null,grp=null,gw=-1,gS=null,fertig=false,an=false,frisch=false,versteckt=[],alt=null,cam=null,FB=null,letzte=-9,FB2=null,PV=null,U=null,puppe=null,pW=0,kegel=null,fehler=0,handy=false,prA=0,prS=0,tT=0,tB=0;
 const K={d:240,hh:30,pitch:.1,yaw:0,sx:240,sy:150,x:0,z:0};let kNeu=true;

 // ---------------------------------------------------------- BAUKASTEN
 const C0={},col=h=>{let c=C0[h];if(!c){const k=new T.Color(h);c=C0[h]=[k.r,k.g,k.b]}return c},mul=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
 const mk=()=>({p:[],n:[],c:[]});
 function quad(B,a,b,c,d,k,k2){k2=k2||k;const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
  for(const[w,q]of[[a,k],[b,k],[c,k2],[a,k],[c,k2],[d,k2]]){B.p.push(...w);B.n.push(...n);B.c.push(...q)}}
 function box(B,x0,x1,y0,y1,z0,z1,o,s,u){s=s||o;u=u||s;quad(B,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],o);quad(B,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],u,s);quad(B,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],u,s);quad(B,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],u,s);quad(B,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],u,s)}
 // Saeule mit n Ecken, oben auf r1 verjuengt. cap = Deckelfarbe
 function saule(B,x,z,y0,y1,r0,r1,n,u,o,cap,rot=0){for(let i=0;i<n;i++){const a=rot+i/n*6.2832,b=rot+(i+1)/n*6.2832,P=(w,r,y)=>[x+Math.cos(w)*r,y,z+Math.sin(w)*r];quad(B,P(b,r0,y0),P(a,r0,y0),P(a,r1,y1),P(b,r1,y1),u,o);if(r1>0&&cap!==0)quad(B,[x,y1,z],P(b,r1,y1),P(a,r1,y1),P(a,r1,y1),cap||o)}}
 // Platte: Umriss in x/y (im Uhrzeigersinn oder dagegen), Dicke z0..z1
 function platte(B,P,z0,z1,v,s){let f=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];f+=a[0]*b[1]-b[0]*a[1]}if(f<0)P=P.slice().reverse();const m=[P.reduce((q,p)=>q+p[0],0)/P.length,P.reduce((q,p)=>q+p[1],0)/P.length];
  P.forEach((a,i)=>{const b=P[(i+1)%P.length];quad(B,[m[0],m[1],z1],[a[0],a[1],z1],[b[0],b[1],z1],[b[0],b[1],z1],v);quad(B,[m[0],m[1],z0],[b[0],b[1],z0],[a[0],a[1],z0],[a[0],a[1],z0],s);quad(B,[a[0],a[1],z1],[a[0],a[1],z0],[b[0],b[1],z0],[b[0],b[1],z1],s)})}
 // Bauteil M gedreht (um y, dann gekippt um z) und versetzt in B uebernehmen
 function setz(B,M,x,y,z,s=1,ry=0,rz=0,rx=0){const c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz),g=Math.cos(rx),h=Math.sin(rx),dr=(a,b,w)=>{let X=a*e-b*f,Y=a*f+b*e,Z=w;const Y2=Y*g-Z*h;Z=Y*h+Z*g;Y=Y2;return[X*c+Z*d,Y,-X*d+Z*c]};
  for(let i=0;i<M.p.length;i+=3){const p=dr(M.p[i]*s,M.p[i+1]*s,M.p[i+2]*s),n=dr(M.n[i],M.n[i+1],M.n[i+2]);B.p.push(p[0]+x,p[1]+y,p[2]+z);B.n.push(...n)}B.c.push(...M.c)}
 function netz(B,m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));const o=new T.Mesh(g,m);o.frustumCulled=false;return o}

 // ---------------------------------------------------------- DER THRONSAAL EINES REICHS
 // Vorn eine runde Platte fuer den Helden (Oberkante y=0), dahinter drei Stufen mit dem zerbrochenen Thron, links und rechts das Reich
 const THRONZ=-205,THRONY=24;
 function thron(B,G,F,w){const[l,m,d]=F.s.map(col),z=col(F.z),g=col(F.g),M=mk(),N=mk();
  box(M,-44,44,0,10,-26,30,m,m,d);box(M,-34,34,10,34,-20,24,l,m,d);box(M,-34,34,34,38,-20,27,z,z);
  // Lehne: zwei hohe Zacken, in der Mitte abgebrochen
  platte(M,[[-34,30],[-38,96],[-30,150],[-21,108],[-13,112],[-9,98],[-2,104],[5,90],[12,101],[18,94],[23,108],[30,150],[38,96],[34,30]],-26,-14,m,d);
  platte(M,[[-25,38],[-27,92],[0,104],[27,92],[25,38]],-14,-11.5,d,d);platte(M,[[-22,40],[-23,89],[0,99],[23,89],[22,40]],-11.5,-10.5,mul(d,.55),d);
  for(const s of[-1,1]){const x=s*41;box(M,x-8,x+8,0,54,-18,22,l,m,d);box(M,x-10,x+10,54,62,-20,25,z,z);saule(M,x,18,62,72,7,4,6,z,z);
   saule(M,s*30,-20,148,158,5,0,5,z,z);platte(M,[[s*30,38],[s*34,96],[s*30,126],[s*27,96]],-13.6,-11,z,z)}
  saule(N,0,-9,62,78,0,8,4,mul(g,.7),g,0,.785);saule(N,0,-9,78,95,8,0,4,g,mix(g,[1,1,1],.5),0,.785);
  // Bruchstuecke
  const S=mk();platte(S,[[-9,0],[-6,30],[0,46],[7,26],[10,0]],-6,6,m,d);setz(B,S,-58,THRONY+2,THRONZ+26,1,.5,1.35);setz(B,S,66,10,THRONZ+62,.7,-.4,-1.5);
  setz(B,M,0,THRONY,THRONZ,1,0,.035);setz(G,N,0,THRONY,THRONZ,1,0,.035);
  if(w===1)for(const[a,y0,b,y1]of[[-30,40,-24,64],[-24,64,-31,88],[31,44,26,70],[26,70,32,98],[-8,14,-2,30],[-2,30,6,32]]){const Q=mk();platte(Q,[[a-1.3,y0],[a+1.3,y0],[b+1,y1],[b-1,y1]],0,1,g,g);setz(G,Q,0,THRONY,THRONZ+(y1<35?24.4:-10.4),1,0,.035)}
  if(w===2)for(const[x,y,h]of[[-30,150,14],[30,150,12],[-41,54,12],[41,54,15],[-12,34,10],[8,34,13],[24,34,9]]){saule(B,x,THRONZ+(y<100?22:-20),THRONY+y-h,THRONY+y+1,0,2.6,5,g,[1,1,1])}}
 function welt(w){const F=FA[w],B=mk(),G=mk(),Bo=mk(),Fe=mk(),q=L.q,[l,m,d]=F.s.map(col),z=col(F.z),g=col(F.g),[ba,bb]=F.b.map(col);let s=17+w*91;const r=()=>(s=s*16807%2147483647)/2147483647,rn=(a,b)=>a+r()*(b-a);
  // Boden: Ringe aus Platten, nach aussen groesser
  const R=[0,130,200,290,400,560,820,1300,2200];for(let i=0;i<R.length-1;i++){const n=i<2?24:i<5?32:40;for(let j=0;j<n;j++){const a=(j+(i%2)*.5)/n*6.2832,b=(j+1+(i%2)*.5)/n*6.2832,P=(t,e)=>[Math.cos(t)*e,-12,Math.sin(t)*e-60];quad(Bo,P(b,R[i+1]),P(a,R[i+1]),P(a,R[i]),P(b,R[i]),mul((i+j)%2?ba:bb,.94+r()*.12))}}
  // Platte des Helden und Stufen zum Thron
  saule(B,0,0,-12,-6,112,110,28,d,m,m);saule(B,0,0,-6,-1.2,92,90,28,d,m,z);saule(B,0,0,-1.2,0,87,87,28,m,l,mix(l,m,.35));saule(B,0,0,0,.3,30,30,20,z,z,mix(z,m,.55));saule(B,0,0,.3,.5,26,26,20,m,m,mix(l,m,.5));
  for(const[R0,y0,y1]of[[128,-12,2],[108,2,13],[88,13,24]])saule(B,0,THRONZ+8,y0,y1,R0,R0-2,32,d,m,mix(l,m,.45));saule(B,0,THRONZ+8,24,24.4,70,70,28,z,z,mix(m,d,.4));
  const bk=B.p.length;thron(B,G,F,w);
  const block=(x,z0,w0,h,t=0)=>{const M=mk();box(M,-w0/2,w0/2,0,h,-w0*.4,w0*.4,l,m,d);setz(B,M,x,-12+h*.0,z0,1,rn(0,3),t)};
  if(w===0){ // Atlantis: Saeulenreihe, Korallen, versunkene Kuppeln
   const sl=(x,z0,h,br)=>{const M=mk();box(M,-19,19,0,9,-19,19,l,m,d);saule(M,0,0,9,h,13.5,11.5,12,m,l);if(!br){saule(M,0,0,h,h+9,12,19,12,z,z);box(M,-20,20,h+9,h+19,-20,20,l,m,d)}else saule(M,0,0,h,h+8,11.5,7,12,l,m,d,.2);setz(B,M,x,-12,z0,1,0,0)};
   sl(-150,-110,172);sl(150,-110,172);sl(-215,-20,118,1);sl(220,-30,70,1);sl(-128,-250,190);sl(128,-250,190);sl(-260,-190,186);sl(262,-190,150,1);
   const M=mk();box(M,-160,160,0,16,-20,20,l,m,d);box(M,-150,150,16,22,-16,16,z,z);setz(B,M,0,197,-250);
   for(const[x,z0,k,c]of[[-150,14,1,'#e2507a'],[176,-20,1.1,'#ff8a3a'],[-176,6,1.5,'#b45ad0'],[186,20,1.4,'#e2507a'],[-70,-92,.8,'#ff8a3a'],[84,-98,.8,'#b45ad0']])for(let i=0;i<7;i++){const a=i/7*6.28+r(),M=mk(),c1=col(c);saule(M,0,0,0,rn(18,30)*k,3.6*k,2.4*k,6,mul(c1,.7),c1,mix(c1,[1,1,1],.4));setz(B,M,x+Math.cos(a)*4*k,-12,z0+Math.sin(a)*4*k,1,-a,-rn(.15,.6))}
   for(const[x,z0,R0]of[[-420,-620,120],[380,-700,150],[-90,-900,190],[700,-560,90]]){const c=mix(col(F.n),m,.25);saule(Fe,x,z0,-12,R0*.8,R0,R0,16,c,c);for(let i=0;i<5;i++)saule(Fe,x,z0,R0*.8+Math.sin(i/5*1.57)*R0*.8,R0*.8+Math.sin((i+1)/5*1.57)*R0*.8,Math.cos(i/5*1.57)*R0,Math.cos((i+1)/5*1.57)*R0+.01,16,c,c);saule(Fe,x,z0,R0*1.55,R0*2,5,0,6,c,c)}}
  else if(w===1){ // Aschenreich: Schlacke, Lavaspalten, Schlote
   const ob=(x,z0,h,t)=>{const M=mk(),b=h*.17;saule(M,0,0,0,h*.82,b,b*.72,5,d,m,0,r());saule(M,0,0,h*.82,h,b*.72,0,5,m,l,0,0);setz(B,M,x,-14,z0,1,r()*6,t);const N=mk();for(let i=0;i<4;i++){const y=h*(.12+i*.17);platte(N,[[-1.2+(i%2)*3,y],[1.4+(i%2)*3,y],[1.2-(i%2)*3+1,y+h*.17],[-1-(i%2)*3+1,y+h*.17]],b*.86,b*.9+1,g,g)}setz(G,N,x,-14,z0,1,0,t)};
   ob(-150,-110,180,.08);ob(152,-116,196,-.06);ob(-222,-30,120,.16);ob(224,-40,96,-.2);ob(-120,-260,230,.03);ob(130,-268,210,-.04);ob(-276,-200,220,.1);ob(280,-210,240,-.1);
   for(let i=0;i<9;i++){let x=rn(-300,300),y=rn(40,170)*(i%2?1:-1)-60,a=rn(0,6);if(Math.hypot(x,y+60)<135)x=(x<0?-1:1)*rn(150,260);for(let j=0;j<5;j++){const L0=rn(20,44),nx=x+Math.cos(a)*L0,nz=y+Math.sin(a)*L0,o=rn(1.6,3.4);quad(G,[x-Math.sin(a)*o,-11.6,y+Math.cos(a)*o],[nx-Math.sin(a)*o*.7,-11.6,nz+Math.cos(a)*o*.7],[nx+Math.sin(a)*o*.7,-11.6,nz-Math.cos(a)*o*.7],[x+Math.sin(a)*o,-11.6,y-Math.cos(a)*o],g);x=nx;y=nz;a+=rn(-.9,.9)}}
   for(let i=0;i<16;i++)block(rn(-1,1)<0?rn(-260,-110):rn(110,260),rn(-190,80),rn(10,26),rn(8,20),rn(-.2,.2));
   for(const[x,z0,R0,h]of[[-480,-760,300,330],[430,-820,340,420],[0,-1100,420,300]]){const c=mul(col(F.n),.55);saule(Fe,x,z0,-12,h,R0,R0*.22,9,c,mul(c,.8));saule(G,x,z0,h-6,h-2,R0*.2,R0*.2,9,g,g)}}
  else if(w===2){ // Eiskrone: Eisnadeln, Schnee
   const nad=(x,z0,n,k)=>{for(let i=0;i<n;i++){const a=i/n*6.28+r(),h=rn(50,130)*k*(i?1:1.5),M=mk(),b=h*.13;saule(M,0,0,0,h*.7,b,b*1.12,6,m,l,0,r());saule(M,0,0,h*.7,h,b*1.12,0,6,l,[1,1,1],0,0);setz(B,M,x+(i?Math.cos(a)*b*1.8:0),-14,z0+(i?Math.sin(a)*b*1.8:0),1,-a,i?-rn(.15,.5):0)}};
   nad(-160,-110,5,1.1);nad(162,-116,5,1.2);nad(-228,-24,4,.8);nad(226,-30,4,.7);nad(-130,-262,5,1.4);nad(136,-268,5,1.3);nad(-290,-200,4,1.4);nad(292,-200,4,1.5);
   for(let i=0;i<14;i++){const x=(i%2?-1:1)*rn(105,280),R0=rn(16,42);saule(B,x,rn(-220,80),-14,-12+R0*.28,R0,R0*.45,9,col('#dcedf8'),[1,1,1],[1,1,1])}
   for(const[x,z0,k]of[[-150,14,.5],[172,-16,.55]])for(let i=0;i<3;i++)saule(G,x+i*7-7,z0+(i%2)*6,-12,-12+rn(20,38)*k*1.4,4.5*k*1.4,0,5,g,[1,1,1]);
   for(const[x,z0,R0,h]of[[-520,-820,330,380],[300,-900,360,470],[760,-700,260,300],[-120,-1150,460,360]]){const c=col(F.n);saule(Fe,x,z0,-12,h*.62,R0,R0*.42,7,c,mix(c,[1,1,1],.2));saule(Fe,x,z0,h*.62,h,R0*.42,0,7,[.9,.95,1],[1,1,1])}}
  else{ // Totenwald: Baeume, Wurzeln, Leuchtpilze
   const baum=(x,z0,k,sd)=>{const M=mk(),b=15*k,h=150*k;saule(M,0,0,0,h*.2,b*1.9,b*1.05,8,d,m,0);saule(M,0,0,h*.2,h,b*1.05,b*.6,8,m,m,0,.1);for(let i=0;i<4;i++){const A1=mk();saule(A1,0,0,0,h*.5,b*.4,b*.1,6,m,m);setz(M,A1,0,h*(.62+i*.1),0,1,i*1.7+sd,-.9+i*.12)}for(let i=0;i<5;i++){const a=i/5*6.28+sd,c=mix(col('#4d7a2e'),col('#86b048'),r());const A1=mk();saule(A1,0,0,0,24*k,34*k,40*k,8,mul(c,.6),c,c);saule(A1,0,0,24*k,44*k,40*k,14*k,8,c,mix(c,[1,1,.6],.25),mix(c,[1,1,.6],.3));setz(M,A1,Math.cos(a)*h*.28,h*(.92+(i%2)*.14),Math.sin(a)*h*.28)}setz(B,M,x,-14,z0,1,sd)};
   baum(-168,-120,1.15,.4);baum(170,-126,1.2,2);baum(-250,-20,.95,1);baum(256,-34,.9,3);baum(-140,-290,1.4,2.2);baum(150,-296,1.35,.2);baum(-320,-210,1.4,4);baum(326,-220,1.45,5);
   for(const[x,z0,k]of[[-152,16,1],[172,-14,1.15],[-128,-40,1.3],[132,-52,1.2],[-74,-86,.8],[82,-92,.9],[-196,40,1.6],[200,48,1.5]])for(let i=0;i<3;i++){const X=x+i*9*k-9*k,Z=z0+(i%2)*9*k,h=(i===1?22:13)*k;saule(B,X,Z,-12,-12+h,2.4*k,1.8*k,6,[.8,.78,.62],[.9,.88,.75]);saule(G,X,Z,-12+h-1,-12+h+5*k,7*k,3*k,8,mul(g,.75),g,g)}
   for(let i=0;i<10;i++){const c=mul(col(F.n),.8+r()*.3),x=-900+i*200+rn(-50,50),z0=rn(-900,-640);saule(Fe,x,z0,-12,300,22,14,6,c,c);saule(Fe,x,z0,170,400,120,20,8,c,c)}}
  grp=new T.Group();const st=A3D.LOOK.stoff({satt:1.14}),bas=new T.MeshBasicMaterial({vertexColors:true}),bB=netz(Bo,st),b=netz(B,st),ge=netz(G,bas),fe=netz(Fe,bas),ko=A3D.LOOK.kontur(B,bk,B.p.length,1.5);
  b.castShadow=q>0;b.receiveShadow=bB.receiveShadow=q>0;grp.add(bB,b,ge,fe);if(ko)grp.add(ko);
  // Himmel: Kugel mit Verlauf, weicher Schein hinter dem Thron
  {const H0=F.h.map(col),sg=new T.SphereGeometry(2400,24,18),P=sg.attributes.position,c=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const h=P.getY(i)/2400,k=h<.02?H0[2]:h<.3?mix(H0[2],H0[1],(h-.02)/.28):mix(H0[1],H0[0],Math.min(1,(h-.3)/.45));c.set(k,i*3)}sg.setAttribute('color',new T.BufferAttribute(c,3));const sm=new T.Mesh(sg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));sm.renderOrder=-5;sm.frustumCulled=false;grp.add(sm)}
  // Schein und Lichtstrahlen: eine Form fuer beides. uA 0 = runder Schein, 1 = Strahl
  const sch=(x,y,z0,w0,h,c,a,art,dr=0)=>{const M=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{c0:{value:new T.Color(c)},uS:{value:a},uA:{value:art}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform vec3 c0;uniform float uS;uniform float uA;varying vec2 vU;void main(){vec2 p=vU*2.-1.;float a=uA<.5?pow(max(0.,1.-length(p)),1.6):(1.-abs(p.x))*smoothstep(0.,.35,vU.y)*(.4+.6*vU.y);gl_FragColor=vec4(c0*a*uS,1.);\n#include <colorspace_fragment>\n}`,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending}));M.position.set(x,y,z0);M.scale.set(w0,h,1);M.rotation.z=dr;M.frustumCulled=false;M.renderOrder=3;grp.add(M);return M};
  U={};U.schein=sch(0,118,THRONZ-34,430,360,F.g,.55,0);if(q||w===0){sch(-120,150,-200,70,420,F.h[2],.2,1,-.3);sch(60,160,-230,90,440,F.h[2],.17,1,-.22);sch(190,150,-190,60,400,F.h[2],.16,1,-.26)}
  // Teilchen: Blasen, Funken, Schnee oder Gluehwuermchen. Bewegt sich ganz im Shader
  {const n=q?110:50,P=new Float32Array(n*3),Z=new Float32Array(n);for(let i=0;i<n;i++){P[i*3]=rn(-260,260);P[i*3+1]=rn(0,260);P[i*3+2]=rn(-260,130);Z[i]=r()}const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(P,3));pg.setAttribute('z',new T.BufferAttribute(Z,1));
   const pm=new T.ShaderMaterial({uniforms:{uT:{value:0},uP:{value:1},uV:{value:[.35,.6,-.45,.05][w]},uW:{value:[7,10,16,26][w]},uG:{value:[2.2,1.7,1.9,2.1][w]},uX:{value:w===3?1:0},c0:{value:new T.Color([ '#d8ffff','#ffb040','#ffffff','#e0ff80'][w])}},transparent:true,depthWrite:false,blending:w===2?T.NormalBlending:T.AdditiveBlending,
    vertexShader:'attribute float z;uniform float uT;uniform float uP;uniform float uV;uniform float uW;uniform float uG;uniform float uX;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+uT*uV*(.6+z*.8),260.)-10.;p.x+=sin(uT*.013*(.6+z)+z*40.)*uW;p.z+=cos(uT*.01*(.5+z)+z*70.)*uW*.6;vA=smoothstep(-10.,20.,p.y)*smoothstep(250.,200.,p.y)*mix(1.,.5+.5*sin(uT*.06+z*90.),uX);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=uG*(.6+z)*uP/-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader:'uniform vec3 c0;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c0,(d<.28?1.:.45)*vA*.8);\n#include <colorspace_fragment>\n}'});const pt=new T.Points(pg,pm);pt.frustumCulled=false;pt.renderOrder=3.5;grp.add(pt);U.teil=pm}
  // Trainingspuppe fuer die Vorfuehrung
  {const P=mk(),h1=col('#8a5c34'),h2=col('#5a3a20'),s1=col('#e0c070'),s2=col('#a8843c'),ro=col('#c8382c'),we=[.95,.92,.85];saule(P,0,0,0,3,13,11,10,h2,h1);saule(P,0,0,3,20,3,3,7,h2,h1);saule(P,0,0,17,24,7,10,9,s2,s1,s1);saule(P,0,0,24,40,10,8,9,s1,s1,s1);saule(P,0,0,27,29.5,10.6,10.4,9,h2,h2,0);saule(P,0,0,40,43,3.5,3.5,8,h1,h1);saule(P,0,0,42,55,6.4,6.8,9,s1,s1,s1);saule(P,0,0,55,58,6.8,3,9,s1,s2,s2);const Ar=mk();saule(Ar,0,0,-19,19,2.4,2.4,6,h2,h1);setz(P,Ar,0,36,0,1,0,1.57);
   const Z1=mk();saule(Z1,0,0,0,1,6,6,14,ro,ro);saule(Z1,0,0,1,1.4,4,4,14,we,we);saule(Z1,0,0,1.4,1.8,2,2,12,ro,ro);setz(P,Z1,0,33,8.2,1,0,0,1.57);puppe=new T.Group();const pn=netz(P,st);pn.castShadow=q>0;puppe.add(pn);const kk=A3D.LOOK.kontur(P,0,P.p.length,1);if(kk)puppe.add(kk);puppe.visible=false;grp.add(puppe)}
  gw=w;fertig=false;const G0=grp;L.scene.add(grp);puppe.visible=true;A3D.uebersetze(L.R,grp,cam,L.scene).then(()=>{if(grp===G0)fertig=true},()=>{if(grp===G0)fertig=true});puppe.visible=false}
 function wegGrp(){if(!grp)return;const M=new Set();grp.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)M.add(o.material)});const t=A3D.LOOK.tusche&&(()=>{try{return A3D.LOOK.tusche()}catch(e){return null}})();for(const m of M)if(m!==t)m.dispose();if(gS)gS.remove(grp);grp=null;gw=-1;U=puppe=null}

 // ---------------------------------------------------------- LICHT AUF EINE FIGUR (Ergebnis SURVIVAL): o.spot={x,z,h,k}, k 0..1 blendet ein.
 // L1a (gewaehlt am 21.12.2026): ein echtes Spotlicht fast senkrecht von oben mit eigenem Schatten (nur ab Grafik HOCH, am Handy halbe Schattenkarte), die Buehne darum gedimmt.
 // Ohne spot ist das Licht nicht in der Szene: die Menues rechnen nichts dafuer
 // p Ort des Lichts zur Figur (y fuer eine 50 hohe Figur), w Oeffnung, i Staerke, hd/sd Grundlicht und Sonne dimmen
 const SPA={p:[24,235,58],w:.15,i:7.5,hd:.62,sd:.7,c:'#ffe6b4'};
 let SP=null;
 function spot(o,S,ux,uz){if(!o||!(o.k>0)){spotWeg();return}const P=SPA,k=Math.min(1,o.k),sch=L.q>0,ms=handy?512:1024;
  if(!SP){const l=new T.SpotLight(0xffffff,0,0,.3,.6,0);const s=l.shadow;s.bias=-.0016;s.normalBias=.9;s.camera.near=40;s.camera.far=520;SP={l}}
  const l=SP.l;if(l.castShadow!==sch)l.castShadow=sch;if(sch&&l.shadow.mapSize.x!==ms){l.shadow.mapSize.set(ms,ms);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}}
  if(l.parent!==S){S.add(l);S.add(l.target)}
  const x=ux+(o.x||0),z=uz+(o.z||0),h=o.h||50,f=h/50;l.color.set(P.c);l.angle=P.w;l.penumbra=.55;l.intensity=P.i*k;
  l.position.set(x+P.p[0]*f,P.p[1]*f,z+P.p[2]*f);l.target.position.set(x,h*.42,z);l.target.updateMatrixWorld();
  const su=L.sun;SP.hm=L.hemi;SP.su=su;SP.h0=L.hemi.intensity;SP.s0=su.intensity;SP.dim=true;L.hemi.intensity*=1-P.hd*k;su.intensity*=1-P.sd*k}
 // Weg damit, und Grundlicht und Sonne wieder ungedimmt: der Kampf stellt sein Licht nur neu ein, wenn sich seine Stimmung aendert (arena3d.js)
 function spotWeg(){if(!SP)return;if(SP.l.parent){const p=SP.l.parent;p.remove(SP.l);p.remove(SP.l.target)}if(SP.dim){SP.dim=false;SP.hm.intensity=SP.h0;SP.su.intensity=SP.s0}}

 // ---------------------------------------------------------- AN UND AUS
 function rein(){const S=L.scene,s=L.sun,c=s.shadow&&s.shadow.camera;alt={bg:S.background,fog:S.fog&&[S.fog.color.clone(),S.fog.near,S.fog.far],c:c&&[c.left,c.right,c.top,c.bottom,c.near,c.far]};gS=S;
  if(A3D.on)H3D.release();versteckt=S.children.filter(o=>o.visible&&!o.isLight&&o!==grp&&o!==s.target);for(const o of versteckt)o.visible=false;
  handy=K3D.handy();   // Am Handy reicht im Menue die halbe Schattenkarte (1024), der Kampf regelt seine Karte danach selbst wieder (schatten in arena3d.js)
  if(c){if(handy&&s.castShadow){const m=s.shadow;if(m.mapSize.x!==1024||m.mapSize.y!==1024){m.mapSize.set(1024,1024);if(m.map){m.map.dispose();m.map=null}}}else if(A3D.schattenVoll)A3D.schattenVoll();c.left=-190;c.right=190;c.top=230;c.bottom=-130;c.near=10;c.far=900;c.updateProjectionMatrix()}an=true;frisch=true;kNeu=true;A.da=0}
 // Alles zurueck an den Kampf. Laeuft auch, wenn der Renderer inzwischen weg ist
 function aus(mit){if(!an)return;an=A.an=false;A.da=0;const n=A3D.leihe&&A3D.leihe(true),S=gS;HM.clear();FO.n=0;spotWeg();szeneWeg();if(SZ0){try{SZ0.weg()}catch(e){}SZ0=null}for(const Z of ALT)try{Z.weg()}catch(e){}ALT.clear();
  if(mit!==true)try{H3D.release()}catch(e){}wegGrp();for(const o of versteckt)o.visible=true;versteckt=[];
  if(S&&alt&&L){S.background=alt.bg;if(S.fog&&alt.fog){S.fog.color.copy(alt.fog[0]);S.fog.near=alt.fog[1];S.fog.far=alt.fog[2]}const c=L.sun.shadow&&L.sun.shadow.camera;if(c&&alt.c){[c.left,c.right,c.top,c.bottom,c.near,c.far]=alt.c;c.updateProjectionMatrix()}L.R.renderLists.dispose()}
  if(L&&prA&&prA!==prS&&L.R.getPixelRatio()===prS)L.R.setPixelRatio(prA);prA=prS=0;
  if(!A3D.on&&L&&L.gl){L.gl.style.display='none';cv.style.zIndex=''}L=null;gS=null}
 // Takt fuer 60 neue 3D-Bilder je Sekunde: Zeit seit dem letzten Aufruf sammeln, ab rund 14 ms ist ein neues Bild faellig. Laeuft der Bildschirm selbst mit hoechstens 60 (mD aus main.js), gilt jedes Bild: sonst fiel bei schwankender Uhr eins aus und das naechste sprang
 function takt(){const t=performance.now(),d=Math.min(40,Math.max(0,t-tT));tT=t;if(d>6&&typeof mD==='number'&&mD>14){tB=0;return true}tB=Math.min(34,tB+d);if(tB<14.2)return false;tB=Math.max(0,tB-16.67);return true}
 // Pixeldichte der Menues am Handy 1,5 statt 2 (rund 45 % weniger Pixel). Den Wert des Kampfs (layout in arena3d.js) merken und beim Verlassen zurueckgeben
 function prMenue(R){if(!handy)return;const p=R.getPixelRatio();if(p===prS)return;prA=p;prS=Math.min(1.5,p);if(prS!==p)R.setPixelRatio(prS)}
 // Eine Seite deckt die Buehne ganz zu (Survival-Menue, survival_menue.js): nichts wird gemalt, aber alles bleibt gebaut, damit es danach ohne Laden weitergeht
 A.halt=()=>{if(an)letzte=bild};
 A.ende=()=>{if(an&&letzte!==bild)aus();else if(!an&&grp&&tick-vT>900){wegGrp();gS=L=null}bild++};let bild=0,vT=0;
 // Welt im Voraus bauen, waehrend noch gekaempft wird, damit das Schlussbild sofort steht. true = fertig
 A.vor=w=>{if(!dreiD()||fehler>2||typeof A3D==='undefined'||!A3D.leihe||typeof H3D==='undefined'||!H3D.on||!cv.style||A3D.state()!==2)return false;vT=tick;if(an)return gw!==w||fertig;try{const l=A3D.leihe(true);if(!l)return false;if(grp&&gw===w&&gS===l.scene)return fertig;wegGrp();L=l;T=l.T;gS=l.scene;if(!cam)cam=new T.PerspectiveCamera(FOV,1,12,4200);welt(w);grp.visible=false;return false}catch(e){fehler++;console.error('Buehne vorab',e);return false}};
 A.aus=aus;
 // Fuer den FILM ZUM REINSPRINGEN (survival_einstieg.js): die Netze des Kampfs, die gerade versteckt sind, und die Uebergabe an den Kampf. Dabei bleiben die Figuren der Helden stehen, der Kampf zeichnet mit denselben weiter
 A.hinten=()=>versteckt;A.uebergabe=()=>aus(true);

 // ---------------------------------------------------------- FIGUREN
 // h: {id,ci,x,y,z,a,al,act,at,mv,pose,art:'sieg'|'verloren',evo,down}. Je id bleibt ein Zustand, damit neue Helden fliessend weiterspielen
 const HM=new Map(),WELT0={arena:true,phase:'fight',am:'tdm',win:0,P:[],prin:[],M:[],proj:[],al:[],world:0,frame:0};let ZWANG=null;
 {const p0=poseOf;poseOf=function(F){return ZWANG||p0(F)}}
 const JUB=[P({lean:-.12,hd:-.2,fa1:2.9,fa2:3.1,wa:3.2,ba1:2.5,ba2:2.9,fl1:.4,bl1:-.4}),P({lean:.02,hd:-.1,hy:3,fa1:2.5,fa2:2.9,wa:3,ba1:2.9,ba2:3.1,fl1:.55,fl2:.3,bl1:-.55,bl2:-.5})],
  KNIE=[P({lean:.42,hd:.45,hy:13,fa1:.55,fa2:.9,wa:1.5,ba1:.25,ba2:.5,fl1:1.45,fl2:-.15,bl1:.05,bl2:-1.6}),P({lean:.5,hd:.55,hy:13.6,fa1:.5,fa2:.82,wa:1.5,ba1:.2,ba2:.45,fl1:1.45,fl2:-.15,bl1:.05,bl2:-1.6})];
 const wieg=(a,b,t)=>{const o={};for(const k in a)o[k]=typeof a[k]==='number'?a[k]+((b[k]??a[k])-a[k])*t:a[k];return o};
 function tausch(fn){const w=Wv,k=[KLAR3.rand,KLAR3.ich,KLAR3.duenn],h=K3D.hAt;try{K3D.hAt=()=>0;KLAR3.rand=()=>null;KLAR3.ich=()=>false;KLAR3.duenn=()=>.62;return fn()}finally{Wv=w;ZWANG=null;[KLAR3.rand,KLAR3.ich,KLAR3.duenn]=k;K3D.hAt=h}}
 function einer(h){let p=HM.get(h.id);if(!p||p.ci!==h.ci){p={slot:'b'+h.id,name:'',tw:{},st:{range:1},hp:100,maxhp:100,stk:{},it:{},up:{},aim:0,inv:0,flash:0,stun:0,shield:0,dashD:1,ci:h.ci,at:0,act:'idle',mv:null,t0:tick,ta:tick};HM.set(h.id,p)}
  const act=h.act||'idle';if(p.act!==act){p.act=act;p.ta=tick}p.at=h.at??tick-p.ta+(act==='idle'?h.ci*17:0);p.mv=h.mv||null;p.down=!!h.down;p.evo=h.evo||null;p.skin=h.sk;p.x=h.x||0;p.y=(h.z||0)/YS;p.team=h.art==='verloren'?1:0;p.flash=h.flash||0;p.aim=h.a||0;p.tk=tick;
  WELT0.phase=h.art?'over':'fight';WELT0.win=0;WELT0.world=gw;WELT0.frame=tick;WELT0.P=[p,p,p,p,p,p];Wv=WELT0;
  ZWANG=h.pose||(h.art&&!H3D.NEU[h.ci]?h.art==='sieg'?wieg(JUB[0],JUB[1],(Math.sin(tick*.11+h.ci)+1)/2):wieg(KNIE[0],KNIE[1],(Math.sin(tick*.05+h.ci)+1)/2):null);
  const kn=h.art==='verloren'&&!H3D.NEU[h.ci];const t=H3D.hero(p,h.x||0,(h.y||0)-(kn?0:0),h.z||0,h.a??1.2,h.al??1,h.ring||null);ZWANG=null;p.top=t||50;if(h.sofort&&t)sofort(h);return t}
 // Startbild: die Drehung mit dem Finger kommt ohne Nachlauf ins Bild. H3D mischt fuer weiche Zwischenbilder die Knochen der letzten zwei Schritte (zwischen in helden3d.js),
 // dabei laeuft auch die Drehung einen Schritt hinterher. Den fehlenden Rest legt das hier auf alle Knochen der Figur, gedreht um ihren Standpunkt
 const SF={tk:-9,aP:0,aC:0,m:null};
 function sofort(h){const a=h.a??1.2;if(tick!==SF.tk){SF.aP=tick===SF.tk+1?SF.aC:a;SF.aC=a;SF.tk=tick}if(Math.abs(SF.aC-SF.aP)>1)return;
  const f=typeof SCHRITTF==='number'?SCHRITTF:1,d=a-(SF.aP+(SF.aC-SF.aP)*f);if(Math.abs(d)<1e-4||Math.abs(d)>1)return;
  let m=SF.m;if(!m||!m.visible||m.parent!==gS){m=SF.m=null;for(const o of gS.children)if(o.isSkinnedMesh&&o.visible&&o.renderOrder===2){if(m)return;m=o}if(!m)return;SF.m=m}   // nur wenn genau eine Figur im Bild steht
  const c=Math.cos(d),n=Math.sin(d),x0=h.x||0,z0=h.z||0;
  for(const b of m.skeleton.bones){const e=b.matrixWorld.elements;for(let j=0;j<12;j+=4){const x=e[j],z=e[j+2];e[j]=c*x-n*z;e[j+2]=n*x+c*z}const x=e[12]-x0,z=e[14]-z0;e[12]=x0+c*x-n*z;e[14]=z0+n*x+c*z}}

 // ---------------------------------------------------------- VORSCHAU einer Faehigkeit: Held, Geschosse und Uebungspuppen kommen aus dem echten Uebungskampf (vorschau.js), gemalt mit den Figuren und Effekten des Kampfs
 // Der Uebungskampf steht in der Spielwelt bei X0,Y0. Solange er laeuft, rueckt die ganze Buehne dorthin: so stimmen alle Orte ohne Umrechnen
 const OBEN=new Map(),PU=[];
 // Malachars Knechte der Vorschau: 3D wie im Kampf, Blick zur naechsten Uebungspuppe
 const KB=new Map();
 function knechte(s){if(s.kump)return kump(s);const L=s.V.al,N=H3D.knechte(L),d=s.k3||(s.k3=new Set());d.clear();L.forEach((a,i)=>{const k=N[i];if(!k)return;let z=null,b=1e9;for(const q of s.puppen){const e=Math.hypot(q.x-a.x,(q.y-a.y)*YS);if(e<b){b=e;z=q}}
  const w=z&&b>1?Math.atan2((z.y-a.y)*YS,z.x-a.x):a.f>0?0:Math.PI,w0=k.neu||!KB.has(k.n)?w:KB.get(k.n),n=w0+Math.atan2(Math.sin(w-w0),Math.cos(w-w0))*.2;KB.set(k.n,n);if(H3D.ally(a,k.n,a.x,0,a.y*YS,n))d.add(a)})}
 // Kumpan der Vorschau: Blick wie im Kampf, im Angriff zum Ziel, sonst in Laufrichtung
 function kump(s){const a=s.kump,d=s.k3||(s.k3=new Set());d.clear();const dx=a.x-(s.kx??a.x),dy=(a.y-(s.ky??a.y))*YS,neu=s.kR!==s.runde;s.kR=s.runde;if(tick!==s.kT){s.kT=tick;s.kx=a.x;s.ky=a.y;let w=s.kw??VORSCHAU.BLICK;if(a.act==='light'||a.act==='special')w=a.aim;else if(a.act==='walk'&&Math.hypot(dx,dy)>.3)w=Math.atan2(dy,dx);else if(a.act==='idle'&&(s.t<20||s.ende))w=VORSCHAU.BLICK;
   const w0=neu||s.kw===undefined?w:s.kw;s.kw=w0+Math.atan2(Math.sin(w-w0),Math.cos(w-w0))*(a.act==='walk'?.25:.45)}if(H3D.ally(a,'vor',a.x,0,a.y*YS,s.kw))d.add(a)}
 function kaempfer(h,s){const p=s.held,t=H3D.hero(p,p.x,(h.y||0)+(p.lh||0),p.y*YS,VORSCHAU.blick(s),(h.al??1)*(p.invis>0?.3:1),h.ring||null);if(p.act==='idle'&&t){OBEN.set(h.id,t);const e=HM.get(h.id);if(e&&e.ci===h.ci){e.top=t;e.tk=tick}}}
 function puppen(s,tF=tick){const L=s?s.puppen:[];if(PU[0]!==puppe){PU.length=0;PU.push(puppe)}while(PU.length<L.length){const c=puppe.clone();grp.add(c);PU.push(c)}
  PU.forEach((m,i)=>{const q=L[i];m.visible=!!q;if(!q)return;const x=q.x-VORSCHAU.X0,z=(q.y-VORSCHAU.Y0)*YS,u=Math.max(0,tF-(q.vsT??-99));m.position.set(x,0,z);m.scale.setScalar(s.kump?.72:1);m.rotation.set(u<40?Math.sin(u*.55)*-.3*Math.exp(-u*.09):0,Math.PI*1.5-Math.atan2(z,x),0)})}

 // ---------------------------------------------------------- FOTOS: kleine freigestellte Bilder der 3D-Helden fuer Kacheln, Koepfe und Karten
 // B3D.foto(ci,'kopf'|'ganz'|'lauf') -> Canvas oder null (dann das 2D-Bild nehmen). Eins je Bild, solange die Buehne steht. Zwei Aufnahmen vor Schwarz und Weiss ergeben die Deckung
 // Thronlinge mit weiten Fluegeln, Geweih oder Fahne brauchen mehr Abstand (Malachar, Seraphine, Tova). Danach schneidet knips den leeren Rand ab
 // Koepfe, die tiefer sitzen als sonst: RIMOR hat keinen Kopf, ZUNDER als KANONENOFEN einen langen Schornstein. [Bildhoehe, Mitte] als Teil der ganzen Figur, sonst .62 und .80. Schluessel: Held oder 'Held~Skin'
 const KTIEF={13:[.62,.62],'20~2':[.74,.56]};
 const KWEIT=new Set([5,7,15]),KART={kum1:'',kum2:'b',kum3:'c'};
 const FO={M:new Map(),n:0,c:null,t:0,zu:0,sc:'',bg:[]},FW={kopf:[132,132],voll:[400,400],ganz:[190,240],lauf:[190,240],kum1:[150,150],kum2:[230,230],kum3:[260,260]};
 // Fotos bleiben im Browser gespeichert (IndexedDB 'davud_fotos'), je Spielversion (?v= der Skripte) und Grafikstufe: beim naechsten Start sind sie sofort da, ohne Aufnahme.
 // Am eigenen Rechner (localhost) nur mit ?fotos=1, damit beim Testen geaenderter Figuren keine alten Fotos erscheinen. ?fotos=0 schaltet das Speichern ganz ab
 const FVER=(()=>{try{const c=document.currentScript;return c&&new URL(c.src,location.href).searchParams.get('v')||'0'}catch(e){return'0'}})();
 const FDB=(()=>{let an=false;try{const q=location.search;an=typeof indexedDB!=='undefined'&&typeof createImageBitmap==='function'&&!/[?&]fotos=0/.test(q)&&(!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)||/[?&]fotos=1/.test(q))}catch(e){}
  let P=null;const db=()=>P||(P=new Promise(r=>{try{const q=indexedDB.open('davud_fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>{r(q.result);alte(q.result)};q.onerror=q.onblocked=()=>r(null)}catch(e){r(null)}}));
  function alte(d){try{const st=d.transaction('f','readwrite').objectStore('f'),q=st.openKeyCursor();q.onsuccess=()=>{const c=q.result;if(!c)return;if(!String(c.key).startsWith(FVER+'|'))st.delete(c.key);c.continue()}}catch(e){}}   // Fotos alter Versionen weg
  const lies=k=>db().then(d=>d&&new Promise(r=>{try{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)}catch(e){r(null)}}));
  const schreib=(k,b)=>{if(b)db().then(d=>{try{if(d)d.transaction('f','readwrite').objectStore('f').put(b,k)}catch(e){}})};
  return{an,lies,schreib}})();
 const fSchl=(k,q)=>FVER+'|'+k+'|q'+q;
 // Gespeichertes Foto holen. Solange es laedt ('l'), zeigt die Kachel ihr 2D-Bild wie bisher; fehlt es, kommt es in die Warteschlange der Aufnahmen (0)
 function holen(k){if(!FDB.an){FO.M.set(k,0);return}FO.M.set(k,'l');let q=1;try{q=K3D.quality()}catch(e){}
  FDB.lies(fSchl(k,q)).then(b=>b?createImageBitmap(b):null).then(bm=>{if(FO.M.get(k)!=='l')return;if(!bm){FO.M.set(k,0);return}const r=document.createElement('canvas');r.width=bm.width;r.height=bm.height;r.getContext('2d').drawImage(bm,0,0);if(bm.close)bm.close();FO.M.set(k,{c:r});FO.n++},()=>{if(FO.M.get(k)==='l')FO.M.set(k,0)})}
 // Hoechstens ein Foto alle 200 ms, nicht gleich nach einem Bildschirmwechsel, nicht waehrend ein Finger liegt oder ein Uebergang laeuft. Jede Aufnahme haelt die Grafikkarte kurz an
 if(typeof cv!=='undefined'&&cv&&typeof cv.addEventListener==='function'){cv.addEventListener('pointerdown',()=>{FO.zu++});const los=()=>{FO.zu=Math.max(0,FO.zu-1)};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los)}
 function ruhig(){const t=performance.now();if(FO.sc!==scene){FO.sc=scene;FO.t=t+250;return false}return A.da>=1&&t-FO.t>=200&&!FO.zu&&!(typeof WECHSEL!=='undefined'&&WECHSEL.an())}
 // Fotos gibt es nur in Menues mit 3D-Look (dreiD, menue.js). fertig und roh fragen nicht danach: damit zeigt die Kachel 3 GEGEN 3 auch dann 3D, wenn gerade ein anderer Modus gewaehlt ist
 // sk = Skin-Nummer, weggelassen = die eigene Wahl (skins.js)
 A.fertig=(ci,art,sk)=>{const v=FO.M.get(art+ci+SKINS.marke(ci,art,sk));return!!(v&&v.c)};
 A.foto=(ci,art='ganz',sk)=>{if(!dreiD())return null;const k=art+ci+SKINS.marke(ci,art,sk),v=FO.M.get(k);if(v)return v.c||null;if(v===undefined)holen(k);return null};
 A.fotos=art=>{for(let i=0;i<CHARS.length;i++)A.foto(i,art)};
 A.fotoNeu=()=>FO.n;
 // Grosse Fotos (Art 'voll', je rund 0,6 MB) wieder freigeben, ausser denen des Helden ci. Gespeicherte kommen spaeter aus IndexedDB zurueck
 A.fotoWeg=(art,ci=-1)=>{for(const k of[...FO.M.keys()])if(k.startsWith(art)&&parseInt(k.slice(4))!==ci){const v=FO.M.get(k);FO.M.delete(k);if(v&&v.c&&v.c.close)v.c.close()}};
 // Grosse Fotos liest ein Hilfsprozess (Worker) aus: sonst steht das Spiel 60 bis 110 ms, bis die Grafikkarte fertig ist. Gleiches Verfahren wie in survival_vorschau.js.
 // WK: null = noch nicht versucht, 0 = geht nicht oder ausgefallen, dann gilt der alte Weg in knips. WA = laufender Auftrag {k,t}, solange kommt kein weiteres Foto dran
 let WK=null,WA=null;const wkAus=()=>{if(WK)try{WK.terminate()}catch(e){}WK=0;if(WA&&FO.M.get(WA.k)==='w')FO.M.set(WA.k,0);WA=null};
 function helfer(){if(WK!==null)return WK;WK=0;try{if(typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined'||!new OffscreenCanvas(2,2).getContext('2d'))return 0;
  const lies=()=>{onmessage=async e=>{const{bm,w,h,k,db}=e.data;try{const c=new OffscreenCanvas(w*2,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);bm.close();const P=x.getImageData(0,0,w*2,h).data,I=new ImageData(w,h),s=I.data;
    for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4,a=(y*w*2+X)*4,b=a+w*4,al=255-Math.max(0,(P[b]-P[a]+P[b+1]-P[a+1]+P[b+2]-P[a+2])/3);if(al<5)continue;const f=255/al;s[i]=P[a]*f;s[i+1]=P[a+1]*f;s[i+2]=P[a+2]*f;s[i+3]=al}
    const o=new OffscreenCanvas(w,h);o.getContext('2d').putImageData(I,0,0);const png=db?await o.convertToBlob({type:'image/png'}):null,r=o.transferToImageBitmap();postMessage({k,r,png,db},[r])}catch(q){postMessage({k,fehl:1})}}};
  const q=new Worker(URL.createObjectURL(new Blob(['('+lies+')()'],{type:'text/javascript'})));q.onerror=wkAus;
  q.onmessage=e=>{const d=e.data;if(!WA||WA.k!==d.k)return;if(d.fehl)return wkAus();WA=null;if(d.png)FDB.schreib(d.db,d.png);if(FO.M.get(d.k)==='w'){FO.M.set(d.k,{c:d.r});FO.n++}else d.r.close()};WK=q}catch(e){WK=0}return WK}
 function knips(){if(WA){if(performance.now()-WA.t<4000)return;wkAus()}let k=null;for(const[q,v]of FO.M)if(v===0){k=q;break}if(!k)return;const art=k.slice(0,4),[c0,s0]=k.slice(4).split('~'),ci=+c0,R=L.R,S=L.scene;let[w,h]=FW[art];const pr=R.getPixelRatio(),sz=R.getSize(FO.v2||(FO.v2=new T.Vector2())),f=Math.min(1,sz.y*pr/h,sz.x*pr/(2*w));const vor=art==='voll'&&FO.vor!==k;FO.vor=k;FO.t=performance.now()-(vor?170:0);w=Math.floor(w*f);h=Math.floor(h*f);   // vor: bei grossen Fotos baut dieses Bild nur die Figur, aufgenommen wird kurz darauf. Beides zusammen ruckelt
  const g0=grp.visible,bg=S.background,fn=S.fog.near,ff=S.fog.far;let ok=false;grp.visible=false;try{
   const a=art==='lauf'?.5:art==='kopf'?A.blick(ci)+.05:A.blick(ci)-.1,o={id:'foto',ci,sk:s0===undefined?SKINS.std(ci):+s0,a,x:0,z:0,act:art==='lauf'?'walk':'idle',at:art==='lauf'?7:20};let top=0;tausch(()=>{const t0=tick;try{for(let i=0;i<(art==='lauf'?5:2);i++){if(art==='lauf'){o.at=7+i*3;tick=t0+i*3}H3D.begin(T,S,L.q);top=art[0]==='k'&&art!=='kopf'?(Wv=WELT0,H3D.ally({kind:'kp'+KUMPAN.nr(ci)+KART[art],o:-9,act:'idle',at:30,flash:0},'foto',0,0,0,.95)):einer(o)}}finally{tick=t0}H3D.end()});if(!top){FO.M.set(k,{c:null});return}
   if(vor)return;
   const ku=art in KART,vh=ku?Math.max(top*(art==='kum1'?1.3:art==='kum3'?2.6:KWEIT.has(KUMPAN.nr(ci))?2.8:1.8),42):art==='kopf'?top*(KTIEF[ci+'~'+o.sk]||KTIEF[ci]||[.62])[0]:top*1.32,hh=ku?top*.5:art==='kopf'?top*(KTIEF[ci+'~'+o.sk]||KTIEF[ci]||[0,.8])[1]:top*.5,d=vh/2/TF;FO.cam=FO.cam||new T.PerspectiveCamera(FOV,1,10,2000);const c=FO.cam;c.aspect=w/h;c.position.set(0,hh+d*.1,d);c.lookAt(art==='kopf'?2:0,hh,0);c.updateProjectionMatrix();S.fog.near=5e4;S.fog.far=6e4;
   // Beide Aufnahmen (vor Schwarz links, vor Weiss rechts) nebeneinander, dann EIN Zuruecklesen statt zwei
   if(!FO.c){FO.c=document.createElement('canvas');FO.g=FO.c.getContext('2d',{willReadFrequently:true})}if(FO.c.width!==2*w||FO.c.height!==h){FO.c.width=2*w;FO.c.height=h}R.setScissorTest(true);
   for(let i=0;i<2;i++){S.background=FO.bg[i]||(FO.bg[i]=new T.Color(i?0xffffff:0));R.setViewport(i*w/pr,0,w/pr,h/pr);R.setScissor(i*w/pr,0,w/pr,h/pr);R.render(S,c)}
   if(art==='voll'&&helfer()){const K=new OffscreenCanvas(2*w,h);K.getContext('2d').drawImage(L.gl,0,L.gl.height-h,2*w,h,0,0,2*w,h);const bm=K.transferToImageBitmap();WA={k,t:performance.now()};FO.M.set(k,'w');WK.postMessage({bm,w,h,k,db:FDB.an?fSchl(k,L.q):''},[bm]);return true}
   FO.g.drawImage(L.gl,0,L.gl.height-h,2*w,h,0,0,2*w,h);const D=FO.g.getImageData(0,0,2*w,h).data,O=FO.g.createImageData(w,h),s=O.data;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,a=(y*2*w+x)*4,b=a+w*4,al=255-Math.max(0,((D[b]-D[a])+(D[b+1]-D[a+1])+(D[b+2]-D[a+2]))/3),q=al>4?255/al:0;for(let j=0;j<3;j++)s[i+j]=Math.min(255,D[a+j]*q);s[i+3]=al<5?0:al}
   let X0=0,Y0=0,X1=w-1,Y1=h-1;if(ku){X0=w;Y0=h;X1=Y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(s[(y*w+x)*4+3]>8){if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y}if(X1<0){FO.M.set(k,{c:null});return}}
   const r=document.createElement('canvas');r.width=X1-X0+1;r.height=Y1-Y0+1;r.getContext('2d').putImageData(O,-X0,-Y0);FO.M.set(k,{c:r});FO.n++;ok=true;
   if(FDB.an&&r.toBlob){const sk=fSchl(k,L.q);r.toBlob(b=>FDB.schreib(sk,b),'image/png')}}
  catch(e){console.warn('Foto '+k+' uebersprungen',e);FO.M.set(k,{c:null})}
  finally{grp.visible=g0;S.background=bg;S.fog.near=fn;S.fog.far=ff;R.setScissorTest(false);R.setViewport(0,0,sz.x,sz.y);HM.delete('foto')}return ok}
 // Freigestelltes Bild malen: x Mitte, gy Boden, h Hoehe des Helden, f=-1 gespiegelt. false = noch kein Foto
 A.bild=(ci,art,x,gy,h,f=1,al=1,sk)=>A.foto(ci,art,sk)?A.roh(ci,art,x,gy,h,f,al,sk):false;
 A.roh=(ci,art,x,gy,h,f=1,al=1,sk)=>{const v=FO.M.get(art+ci+SKINS.marke(ci,art,sk)),c=v&&v.c;if(!c)return false;const H0=h*1.32,B=H0*c.width/c.height;ctx.save();ctx.translate(x,gy);ctx.scale(f,1);ctx.globalAlpha*=al;ctx.drawImage(c,-B/2,-H0*.885,B,H0);ctx.restore();return true};

 // ---------------------------------------------------------- LEBENDE SZENE statt des Thronsaals (Startbild SURVIVAL, menue_srv.js): o.szene mit bau, bild, nach, sicht, weg
 // ALT = weitere gebaute Szenen, die gerade nicht laufen (der Film, waehrend das Lexikon offen ist).
 // Der Thronsaal bleibt fertig gebaut und nur versteckt: beim Wechsel zu einem anderen Modus steht er im selben Bild wieder da. SZ = laeuft gerade, SZ0 = gebaut
 let SZ=null,SZ0=null;const ALT=new Set(),SX={L:null,cam:null,tausch,punkt:null,ci:0,dreh:0};
 function szeneWeg(){if(!SZ)return;SZ.sicht(false);SZ=null;if(grp)grp.visible=true;if(cam)cam.fov=FOV;kNeu=true;A.da=1}
 function szene(o,w,S){const Z=o.szene;SX.L=L;SX.cam=cam;SX.punkt=A.punkt;SX.ci=o.helden&&o.helden[0]?o.helden[0].ci:0;SX.dreh=o.dreh||0;if(SZ!==Z){if(SZ0&&SZ0!==Z)ALT.add(SZ0);ALT.delete(Z);SZ=SZ0=Z;A.da=0}grp.visible=false;
  if(!Z.bau(SX)){A.da=0;return false}
  if(ruhig()){Z.sicht(false);spotWeg();A3D.LOOK.beleuchte(w,L.q);const s=L.sun;s.position.set(130,260,190);s.target.position.set(0,10,-40);s.target.updateMatrixWorld();knips()}
  Z.bild(SX);if(frisch){frisch=false;L.gl.style.display='block';cv.style.zIndex='1'}
  A.an=true;A.da=Math.min(1,A.da+(A.daT===tick?0:.04));A.daT=tick;Z.nach(SX);return true}

 // ---------------------------------------------------------- EIN BILD
 // o: welt, helden [{..}], kam {d,hh,pitch,yaw,sx,sy,x,z}, schnell (Kamera springt), sieg (Schlussbild direkt nach einem 3D-Kampf), demo {id,s} = Vorschau aus vorschau.js, licht 0..1, spot (siehe LICHT AUF EINE FIGUR), szene + dreh (siehe LEBENDE SZENE)
 A.zeige=o=>{if(!dreiD()||fehler>2||typeof A3D==='undefined'||!A3D.leihe||typeof H3D==='undefined'||!H3D.on||!cv.style)return false;
  try{if(A3D.state()===0){if(tick>20)A3D.preload();return false}const l=A3D.leihe(!!o.sieg);if(!l){if(an)aus();if(A3D.state()===2&&!A3D.on)A3D.vorab();return false}
   if(an&&(l.scene!==gS||l.q!==L.q)){aus()}L=l;T=l.T;if(!cam)cam=new T.PerspectiveCamera(FOV,1,12,4200);
   letzte=bild;if(an)prMenue(L.R);
   // Am Handy hoechstens rund 60 neue 3D-Bilder je Sekunde: bei 60 Hz (Safari am iPhone) jedes Bild, bei 90 oder 120 Hz nur so viele, dass es 60 bleiben (spart Waerme).
   // Dazwischen bleibt das letzte 3D-Bild stehen, die 2D-Ebene darueber wird trotzdem jedes Bild gemalt
   const neu=takt();if(an&&TOUCH.on&&A.da===1&&gw===clamp(o.welt|0,0,3)&&fertig&&!neu&&(o.szene||null)===SZ){if(SZ)SZ.nach(SX);return true}
   if(!an){if(grp&&gS!==l.scene)wegGrp();rein();prMenue(L.R);if(grp)grp.visible=true}const w=clamp(o.welt|0,0,3),S=L.scene,R=L.R;
   if(SZ&&SZ!==o.szene)szeneWeg();
   if(gw!==w&&!(o.szene&&grp)){wegGrp();welt(w);A.da=0}if(!fertig){S.fog.near=600;return false}
   if(o.szene)try{return szene(o,w,S)}catch(e){console.error('Menueszene aus',e);o.szene.tot=true;szeneWeg();try{SZ0.weg()}catch(f){}SZ0=null}   // Fehler in der Szene: Thronsaal statt gar keiner Buehne
   // Kamera: weich zum Ziel
   const k=o.kam||{},Q=Object.assign({d:250,hh:34,pitch:.1,yaw:0,sx:240,sy:150,x:0,z:0},k),tF=tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1),e=kNeu||o.schnell?1:1-Math.pow(1-.2,clamp(tF-(K.tk??tF),0,5));K.tk=tF;kNeu=false;for(const i in Q)K[i]+=(Q[i]-K[i])*e;   // tF = Zeit wie bei den Figuren, mit Bruchteil: Kamera gleitet ohne Stufen
   const mx=TOUCH.on?Math.sin(tF*.006)*.5:clamp((mouse.x-240)/300,-1,1),ya=K.yaw+mx*.035+Math.sin(tF*.0045)*.02,pi=K.pitch+Math.sin(tF*.0062)*.006;K.mx=mx;
   cam.aspect=CW/H;const vs=o.demo||null,ux=vs?VORSCHAU.X0:0,uz=vs?VORSCHAU.Y0*YS:0;grp.position.set(ux,0,uz);
   cam.position.set(ux+K.x+Math.sin(ya)*Math.cos(pi)*K.d,K.hh+Math.sin(pi)*K.d,uz+K.z+Math.cos(ya)*Math.cos(pi)*K.d);cam.lookAt(ux+K.x,K.hh,uz+K.z);cam.setViewOffset(CW,H,-(K.sx-W/2),-(K.sy-H/2),CW,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
   const F=FA[w];A3D.LOOK.beleuchte(w,L.q);const s=L.sun;s.position.set(ux+K.x+130,260,uz+K.z+190);s.target.position.set(ux+K.x,10,uz+K.z-40);s.target.updateMatrixWorld();
   if(!FB)FB=new T.Color();FB.set(F.h[2]);if(!FB2)FB2=new T.Color();S.background=null;S.fog.color.copy(FB).lerp(FB2.set(F.h[1]),.45);S.fog.near=420;S.fog.far=1700;
   if(ruhig()){spotWeg();knips()}spot(o.spot,S,ux,uz);   // Fotos ohne Spot, danach kommt er (falls verlangt) wieder dazu
   U.teil.uniforms.uT.value=tF;U.teil.uniforms.uP.value=L.gl.height/TF*.5;U.schein.material.uniforms.uS.value=.5+.12*Math.sin(tF*.04);
   const Ho=o.helden||[];puppen(vs&&vs.s,tF);
   tausch(()=>{WELT0.proj=[];WELT0.world=w;Wv=WELT0;H3D.begin(T,S,L.q);if(vs)vs.s.V.world=w;H3D.glatt=true;
    try{for(const h of Ho)if(vs&&h.id===vs.id){Wv=vs.s.V;kaempfer(h,vs.s);knechte(vs.s)}else einer(h)}finally{H3D.glatt=false}Wv=vs?vs.s.V:WELT0;H3D.end()});
   for(const[id,p]of HM)if(tick-p.tk>240)HM.delete(id);
   R.render(S,cam);if(frisch){frisch=false;L.gl.style.display='block';cv.style.zIndex='1'}
   A.an=true;A.da=Math.min(1,A.da+(A.daT===tick?0:.1));A.daT=tick;return true}
  catch(e){fehler++;console.error('Buehne aus',e);try{aus()}catch(q){}return false}};
 // Steht ein Held fast frontal, verdeckt bei den alten Figuren die Waffe das Gesicht: sie drehen sich weiter weg
 A.blick=ci=>typeof H3D!=='undefined'&&H3D.NEU&&H3D.NEU[ci]?1.12:.72;
 // Welt -> Bild
 A.punkt=(x,y,z)=>{if(!cam||!T)return{x:240,y:135};const v=(PV||(PV=new T.Vector3())).set(x,y,z).project(cam);   // Vektor wiederverwendet; das kleine Ergebnis bleibt neu, weil die Vorschau mehrere Punkte zugleich haelt
 return{x:-OX+(v.x+1)/2*CW,y:(1-v.y)/2*H}};
 A.hoch=id=>{const p=HM.get(id);return p&&p.top||OBEN.get(id)||50};
 A.info=()=>({an,fertig,da:A.da,welt:gw,fotos:FO.n,calls:L&&L.R.info.render.calls,dreiecke:L&&L.R.info.render.triangles,formen:L&&L.R.info.memory.geometries});
 return A})();
