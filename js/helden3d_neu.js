// Fallen Thrones - NEUE 3D-HELDEN: eigene Figur und eigene 3D-Bewegungen fuer das 3 gegen 3. Nur Bild, nie Spielregel
// =====================================================================================
// Haengt sich in helden3d.js ein (H3D.NEU[ci]). Wellen und Duell benutzen weiter poseOf (helden.js) und merken nichts davon.
// Gelesen wird nur, was schon da ist: p.act, p.at, p.mv (Zeitpunkt des Treffers = mv.s), p.flash, Ort und Blickwinkel. Darum stimmt alles auch beim Gast.
// Figuren-Raum: x = vorn, y = oben, z = rechts (Waffenhand), Einheit = 1 Figuren-Pixel, Fuesse auf 0.
// Eine Pose ist ein Satz Zahlen (siehe STAND): Huefte, Brust, Kopf, Haende, Waffe, Schild, Fuesse. Ellbogen und Knie rechnet die Figur selbst aus.
// Umhang, Helmbusch und Waffenrock haengen an echten kleinen Federn und schwingen von allein nach.
const H3N=(()=>{
 if(typeof H3D==='undefined')return null;
 const HIP=0,CH=1,HD=2,UAR=3,FAR=4,HAR=5,UAL=6,FAL=7,HAL=8,THR=9,SHR=10,FTR=11,THL=12,SHL=13,FTL=14,WPN=15,SHD=16,CAP=17,CRE=32,TAB=36,GND=38,ORB=39,ZUS=40,BRR=48,BRL=49,MUN=50,KOA=51,KOB=52;   // ZUS bis ZUS+7: acht freie Knochen je Held, gesetzt in D[ci].zusatz
 const CR=5,CC=3,ANK=new Float64Array(9);   // Umhang: 5 Reihen, 3 Spalten
 const Q=H3D.teile;let T=null;
 // ---------------------------------------------------------- RECHNEN
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,f)=>[a[0]*f,a[1]*f,a[2]*f],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},
  quer=(v,y)=>nrm(sub(v,mul(y,dot(v,y)))),                           // Anteil von v senkrecht zu y
  mix=(a,b,t)=>a+(b-a)*t,klemm=(v,a,b)=>v<a?a:v>b?b:v;
 const ap=(M,v)=>[M[0][0]*v[0]+M[1][0]*v[1]+M[2][0]*v[2],M[0][1]*v[0]+M[1][1]*v[1]+M[2][1]*v[2],M[0][2]*v[0]+M[1][2]*v[1]+M[2][2]*v[2]],mm=(A,B)=>[ap(A,B[0]),ap(A,B[1]),ap(A,B[2])];
 // Drehung: g > 0 = rechte Schulter nach vorn, n > 0 = nach vorn beugen, s > 0 = nach rechts kippen
 const rot=(g,n,s)=>{const c=Math.cos(g),d=Math.sin(g),e=Math.cos(n),f=Math.sin(n),h=Math.cos(s),i=Math.sin(s);return[[c*e,-f,-d*e],[h*c*f+i*d,h*e,i*c-h*d*f],[h*d-i*c*f,-i*e,i*d*f+h*c]]},EINS=[[1,0,0],[0,1,0],[0,0,1]];
 // VORRAT: Zwischenwerte von pose() liegen in wiederverwendeten Feldern statt in neuen (sonst rund 200 KB Wegwerf-Speicher je Bild, Safari raeumt dann oefter auf).
 // vi, wi = naechstes freies Feld. pose() merkt sich den Stand und stellt ihn am Ende zurueck, darum duerfen Aufrufe auch ineinander stecken.
 // Regel: Was mit V endet (addV, apV ...), gilt nur bis zum Ende von pose(). Was laenger lebt oder an zusatz geht, wird mit neu3 kopiert oder mit den normalen Helfern oben gerechnet (immer frisch). V-Helfer nie nach aussen geben.
 const VV=[],VM=[];let vi=0,wi=0;
 const vek=(x,y,z)=>{if(vi===VV.length)VV.push([.5,.5,.5]);const o=VV[vi++];o[0]=x;o[1]=y;o[2]=z;return o},mat=()=>{if(wi===VM.length)VM.push([[.5,.5,.5],[.5,.5,.5],[.5,.5,.5]]);return VM[wi++]},in3=(o,x,y,z)=>{o[0]=x;o[1]=y;o[2]=z;return o},
  addV=(a,b)=>vek(a[0]+b[0],a[1]+b[1],a[2]+b[2]),mulV=(a,f)=>vek(a[0]*f,a[1]*f,a[2]*f),
  apV=(M,x,y,z)=>{const a=M[0],b=M[1],c=M[2];return vek(a[0]*x+b[0]*y+c[0]*z,a[1]*x+b[1]*y+c[1]*z,a[2]*x+b[2]*y+c[2]*z)},
  anV=(o,M,x,y,z)=>{const a=M[0],b=M[1],c=M[2];return vek(o[0]+(a[0]*x+b[0]*y+c[0]*z),o[1]+(a[1]*x+b[1]*y+c[1]*z),o[2]+(a[2]*x+b[2]*y+c[2]*z))},   // add(o, ap(M, [x,y,z]))
  nrmV=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return vek(x/l,y/l,z/l)},querV=(v,y)=>{const d=v[0]*y[0]+v[1]*y[1]+v[2]*y[2];return nrmV(v[0]-y[0]*d,v[1]-y[1]*d,v[2]-y[2]*d)},
  crsV=(a,b)=>vek(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]),
  achsV=(X,Y,f=1)=>{const m=mat();in3(m[0],X[0],X[1],X[2]);in3(m[1],Y[0]*f,Y[1]*f,Y[2]*f);in3(m[2],X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]);return m},   // [X, Y*f, crs(X,Y)]
  rotV=(g,n,s)=>{const c=Math.cos(g),d=Math.sin(g),e=Math.cos(n),f=Math.sin(n),h=Math.cos(s),i=Math.sin(s),m=mat();in3(m[0],c*e,-f,-d*e);in3(m[1],h*c*f+i*d,h*e,i*c-h*d*f);in3(m[2],h*d-i*c*f,-i*e,i*d*f+h*c);return m},
  mmV=(A,B)=>{const m=mat(),a=A[0],b=A[1],c=A[2];for(let i=0;i<3;i++){const v=B[i];in3(m[i],a[0]*v[0]+b[0]*v[1]+c[0]*v[2],a[1]*v[0]+b[1]*v[1]+c[1]*v[2],a[2]*v[0]+b[2]*v[1]+c[2]*v[2])}return m},
  neu3=v=>[v[0],v[1],v[2]];   // frische Kopie

 // ---------------------------------------------------------- FORMEN
 // M sammelt Punkte. Jedes Bauteil ist rund (weiche Normalen) und bekommt harte Kanten nur, wo die Flaeche wirklich knickt.
 let M=null,K=0,GL=0,X0=null,teil=0,fein=1;
 const orte=(o,R,f)=>{const a=X0;X0=a?{o:add(a.o,ap(a.R,o)),R:mm(a.R,R||EINS)}:{o,R:R||EINS};f();X0=a},tx=v=>X0?add(X0.o,ap(X0.R,v)):v;
 const ecke=(p,c,n,g,w)=>{M.p.push(p[0],p[1],p[2]);M.c.push(c[0],c[1],c[2]);M.n.push(n?n[0]:0,n?n[1]:0,n?n[2]:0);M.fest.push(n?1:0);M.gn.push(g?g[0]:n?n[0]:0,g?g[1]:n?n[1]:0,g?g[2]:n?n[2]:0);M.gl.push(GL);M.teil.push(teil);
  if(w){for(let i=0;i<4;i++){M.i.push(w[i]?w[i][0]:0);M.w.push(w[i]?w[i][1]:0)}}else{M.i.push(K,0,0,0);M.w.push(1,0,0,0)}};
 // Dreieck, das von m weg zeigt (m = Mitte des Bauteils an dieser Stelle)
 function dr(a,b,c,ca,cb,cc,m){const n=crs(sub(b,a),sub(c,a));if(m&&dot(n,sub(mul(add(add(a,b),c),1/3),m))<0){const t=b,u=cb;b=c;cb=cc;c=t;cc=u}ecke(a,ca);ecke(b,cb);ecke(c,cc)}
 const farb=(c,f)=>[c[0]*f,c[1]*f,c[2]*f];
 // Drehkoerper: P = [[y, rx, rz, x, z, Farbe]], o: n Ecken, c Farbe, e < 1 kantiger, a0/a1 Ausschnitt (0 = vorn), auf/zu = ohne Deckel, sh = Helligkeit [unten, oben]
 function dreh(P,o={}){teil++;const n=Math.max(4,Math.round((o.n||12)*(o.n<6?1:fein))),c=Q.col(o.c),e=o.e||1,off=o.a0!==undefined,a0=off?o.a0:0,a1=off?o.a1:6.28318,sg=(v)=>Math.sign(v)*Math.pow(Math.abs(v),e),sh=o.sh||[.84,1.1],y0=P[0][0],y1=P[P.length-1][0];
  const R=P.map(([y,rx,rz,x=0,z=0,f])=>{const k=farb(f?Q.col(f):c,mix(sh[0],sh[1],y1===y0?1:(y-y0)/(y1-y0))),L=[];for(let i=0;i<=n;i++){const t=mix(a0,a1,i/n);L.push(tx([x+sg(Math.cos(t))*rx,y,z+sg(Math.sin(t))*(rz??rx)]))}return{L,k,m:tx([x,y,z])}});
  for(let j=0;j<R.length-1;j++){const A=R[j],B=R[j+1],m=mul(add(A.m,B.m),.5);for(let i=0;i<n;i++){dr(A.L[i],A.L[i+1],B.L[i+1],A.k,A.k,B.k,m);dr(A.L[i],B.L[i+1],B.L[i],A.k,B.k,B.k,m)}}
  if(!off&&!o.auf){const I=mul(add(R[0].m,R[R.length-1].m),.5);for(const r of[R[0],R[R.length-1]]){if(len(sub(r.L[0],r.m))<.05)continue;teil++;for(let i=0;i<n;i++)dr(r.m,r.L[i],r.L[i+1],r.k,r.k,r.k,I)}}}
 // Kugel oder Kissen: e < 1 macht daraus einen weichen Wuerfel
 function kug(x,y,z,rx,ry,rz,c,o={}){const m=fein<1?Math.max(4,Math.round((o.m||6)*.67)):o.m||6,e=o.e||1,P=[];for(let i=0;i<=m;i++){const t=-1.5708+i/m*3.14159,s=Math.sin(t),k=Math.pow(Math.max(0,Math.cos(t)),e);P.push([y+Math.sign(s)*Math.pow(Math.abs(s),e)*ry,rx*k,rz*k,x,z])}dreh(P,Object.assign({n:10,c,e},o))}
 // Rohr durch Punkte, R = Dicke je Punkt
 function rohr(L,R,c,n=7){teil++;n=Math.max(4,Math.round(n*fein));const k=Q.col(c),S=L.map((p,i)=>{const d=nrm(sub(L[Math.min(L.length-1,i+1)],L[Math.max(0,i-1)])),h=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],u=quer(h,d),v=crs(d,u),r=Array.isArray(R)?R[i]:R,q=[];for(let j=0;j<=n;j++){const t=j/n*6.28318;q.push(tx(add(p,add(mul(u,Math.cos(t)*r),mul(v,Math.sin(t)*r)))))}return{q,m:tx(p)}});
  for(let i=0;i<S.length-1;i++){const m=mul(add(S[i].m,S[i+1].m),.5);for(let j=0;j<n;j++){dr(S[i].q[j],S[i].q[j+1],S[i+1].q[j+1],k,k,k,m);dr(S[i].q[j],S[i+1].q[j+1],S[i+1].q[j],k,k,k,m)}}
  for(const[s,t]of[[S[0],S[1]],[S[S.length-1],S[S.length-2]]])for(let j=0;j<n;j++)dr(s.m,s.q[j],s.q[j+1],k,k,k,t.m)}
 // Fertig: gleiche Punkte eines Bauteils teilen sich die Normale, solange der Knick unter etwa 50 Grad bleibt. gn = ganz gemittelt, fuer die Kontur
 function fertig(){const P=M.p,N=P.length/3,F=new Float64Array(N*3),U=new Float64Array(N*3);for(let i=0;i<N;i+=3){const o=i*3,x=P[o+3]-P[o],y=P[o+4]-P[o+1],z=P[o+5]-P[o+2],u=P[o+6]-P[o],v=P[o+7]-P[o+1],w=P[o+8]-P[o+2],a=y*w-z*v,b=z*u-x*w,c=x*v-y*u,l=Math.hypot(a,b,c)||1;for(let q=0;q<9;q+=3){F[o+q]=a;F[o+q+1]=b;F[o+q+2]=c;U[o+q]=a/l;U[o+q+1]=b/l;U[o+q+2]=c/l}}
  const H=new Map(),nx=new Int32Array(N).fill(-1),E=[],A=[];for(let i=0;i<N;i++){if(M.fest[i])continue;const o=i*3,h=((Math.round(P[o]*25)+16384)*32768+Math.round(P[o+1]*25)+16384)*32768+Math.round(P[o+2]*25)+16384,te=M.teil[i];let m=H.get(te);if(!m)H.set(te,m=new Map());const g=m.get(h);if(g===undefined){m.set(h,A.length);A.push(i);E.push(i)}else{nx[E[g]]=i;E[g]=i}}
  for(const s of A){let a=0,b=0,c=0;for(let i=s;i>=0;i=nx[i]){a+=F[i*3];b+=F[i*3+1];c+=F[i*3+2]}let l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;for(let i=s;i>=0;i=nx[i]){const o=i*3,x=U[o],y=U[o+1],z=U[o+2];let p=0,q=0,r=0;for(let j=s;j>=0;j=nx[j]){const w=j*3;if(x*U[w]+y*U[w+1]+z*U[w+2]>.64){p+=F[w];q+=F[w+1];r+=F[w+2]}}l=Math.hypot(p,q,r)||1;M.n[o]=p/l;M.n[o+1]=q/l;M.n[o+2]=r/l;M.gn[o]=a;M.gn[o+1]=b;M.gn[o+2]=c}}
  const G=new T.BufferGeometry(),f=(n,a,s)=>G.setAttribute(n,new T.Float32BufferAttribute(a,s));f('position',M.p,3);f('normal',M.n,3);f('color',M.c,3);f('gn',M.gn,3);f('gl',M.gl,1);f('skinWeight',M.w,4);G.setAttribute('skinIndex',new T.Uint16BufferAttribute(M.i,4));M=null;return G}
 const neuM=()=>{M={p:[],n:[],c:[],gn:[],gl:[],i:[],w:[],fest:[],teil:[]};X0=null;K=0;GL=0;teil=0};

 // Umhang: L = Laenge der Reihen. Jeder Punkt haengt an bis zu vier Stoffpunkten, aussen c, innen c2
 function umhang(c,c2,saum){const nu=fein<1?5:9,nv=fein<1?5:11,ko=Q.col(c),ki=Q.col(c2),ks=Q.col(saum);GL=0;
  const P=(u,v)=>{const x=u*(CC-1),y=v*(CR-1),i=Math.min(CC-2,x|0),j=Math.min(CR-2,y|0),a=x-i,b=y-j;return[[CAP+j*CC+i,(1-a)*(1-b)],[CAP+j*CC+i+1,a*(1-b)],[CAP+(j+1)*CC+i,(1-a)*b],[CAP+(j+1)*CC+i+1,a*b]]};
  const E=(u,v,s)=>{const z=v>.999?[0,2.6,.6,3.4,1,2.2,.2,3,1.4,2.4][Math.round(u*nu)%10]:0,ra=u<.001?-1:u>.999?1:0,fa=Math.cos(u*25.1),k=v>.93?ks:farb(s>0?ko:ki,mix(1.2,.8,v)*(s>0?1+.2*fa:1));ecke([0,z,s*.28+fa*1.1*Math.min(1,v*1.6)],k,nrm([Math.sin(u*25.1)*.75*s,0,s]),[ra*.8,v>.999?.8:0,s*.6],P(u,v))};
  for(const s of[1,-1])for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const u=i/nu,U=(i+1)/nu,v=j/nv,V=(j+1)/nv;for(const[a,b]of s>0?[[u,v],[U,v],[U,V],[u,v],[U,V],[u,V]]:[[u,v],[U,V],[U,v],[u,v],[u,V],[U,V]])E(a,b,s)}}
 // Helmbusch an vier Kettengliedern: r = Dicke [seitlich, nach aussen]
 function busch(c,c2,r){const n=fein<1?5:8,m=fein<1?6:13,a=Q.col(c),b=Q.col(c2);GL=0;const pt=(v,t)=>{const x=v*3,i=Math.min(2,x|0),f=x-i,d=Math.sin(Math.min(1,v*1.15+.16)*3.1416)**.6*(1-v*.35),z=1+.1*Math.sin(v*38),w=[[CRE+i,1-f],[CRE+i+1,f]],N=[Math.cos(t),0,Math.sin(t)];return[[Math.cos(t)*r[1]*d*(Math.cos(t)>0?z:.55),0,Math.sin(t)*r[0]*d],N,w]};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const v=j/m,V=(j+1)/m,t=i/n*6.28318,U=(i+1)/n*6.28318;for(const[x,y]of[[v,t],[V,U],[v,U],[v,t],[V,t],[V,U]]){const e=pt(x,y),f=.5+.5*Math.cos(y);ecke(e[0],[0,1,2].map(q=>mix(b[q],a[q],f)*(j%2?1:.86)),e[1],null,e[2])}}}

 // ---------------------------------------------------------- STOFF (Material): Comic-Stufen wie ueberall, dazu Glanzkante auf Metall, Lichtsaum am Rand und Leuchten
 // gl je Punkt: 0 matt, bis 1 Metall, 2 leuchtet (Augen, Runen, staerker mit uGl)
 function stoff(s,o){if(!s.neuM||s.neuT!==T){s.neuT=T;s.uGl={value:1};s.uBl={value:0};s.uRa={value:new T.Color('#ffffff')};s.neuM=[0,1].map(t=>{const m=new T.MeshToonMaterial({vertexColors:true,gradientMap:s.mat.gradientMap,side:T.DoubleSide,...(t?{transparent:true,opacity:.5}:{})});
    m.onBeforeCompile=q=>{q.uniforms.uGl=s.uGl;q.uniforms.uBl=s.uBl;q.uniforms.uRa=s.uRa;q.vertexShader='attribute float gl;varying float vGl;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=gl;');
     q.fragmentShader='uniform float uGl;uniform float uBl;uniform vec3 uRa;varying float vGl;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
      float dk=(1.-smoothstep(.015,.12,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))))*step(vGl,.5);   // dunkler Stoff bekommt etwas mehr Licht und einen helleren Saum, sonst ist er nur ein Fleck
      outgoingLight+=(diffuseColor.rgb*1.1+vec3(.010,.011,.017))*dk;
      outgoingLight=max(mix(vec3(dot(outgoingLight,vec3(.2126,.7152,.0722))),outgoingLight,1.28),vec3(0.));
      {vec3 V0=normalize(vViewPosition);float li=0.;vec3 hf=V0;
      #if NUM_DIR_LIGHTS > 0
       hf=normalize(V0+directionalLights[0].direction);li=dot(normal,directionalLights[0].direction);
      #endif
       float sp=max(dot(normal,hf),0.),me=clamp(vGl,0.,1.)*step(vGl,1.5);
       outgoingLight+=me*(smoothstep(.955,.965,sp)*.75+smoothstep(.86,.9,sp)*.16);
       float ra=1.-max(dot(normal,V0),0.);outgoingLight+=(mix(diffuseColor.rgb*1.5,uRa*.5,me)+vec3(.07,.08,.115)*dk)*smoothstep(.62,.7,ra)*smoothstep(-.1,.35,li);
       if(vGl>1.5)outgoingLight=diffuseColor.rgb*uGl;
       outgoingLight=mix(outgoingLight,vec3(1.),uBl);}
      #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'comic2';return m})}
  const m=s.neuM[o.al<1?1:0],f=s.bl||0;s.uBl.value=f;m.emissive.setRGB(o.hell||0,o.hell||0,o.hell||0);return m}

 // ---------------------------------------------------------- POSEN
 // H Huefte [vor, hoch, seit], y Huefte und c Brust [drehen, beugen, kippen], n Kopf (bleibt beim Ziel), R/L Haende (von der Brustmitte aus), W Richtung der Klinge, E Schneide, N Richtung des Schilds,
 // A/B rechter und linker Fuss [vor, hoch, seit, Kippen], s [Stauchung, ganze Figur nach hinten gekippt, angehoben]
 const FE=['H','y','c','n','R','L','W','E','N','A','B','s'],LG={A:4,B:4},flach=P=>{const v=[];for(const k of FE)for(let i=0;i<(LG[k]||3);i++)v.push(P[k][i]);return v},OFS={};{let o=0;for(const k of FE){OFS[k]=o;o+=LG[k]||3}}
 const hol=(v,k)=>v.slice(OFS[k],OFS[k]+(LG[k]||3)),mi=(a,b,t)=>{const r=a.slice();for(let i=0;i<r.length;i++){const x=a[i];r[i]=x+(b[i]-x)*t}return r},
  auf=t=>1-(1-t)*(1-t)*(1-t),ab=t=>t*t*t,weich=t=>t*t*(3-2*t),gerade=t=>t;
 // Spur aus [Zeit, Pose, Kurve zu dieser Pose]
 const spur=(L,k)=>{if(k<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(k<L[i][0]){const a=L[i-1],b=L[i];return mi(a[1],b[1],(b[2]||weich)((k-a[0])/(b[0]-a[0])))}return L[L.length-1][1]};

 // ---------------------------------------------------------- KOERPER ZUSAMMENSETZEN
 const D={};                                                         // Masse je Held. kk = Kopf kleiner, bl = Beine laenger (beides weglassbar): erwachsener Koerperbau statt Puppe
 function ik(a,t,l1,l2,h){let d=sub(t,a),l=len(d);const mx=(l1+l2)*.995;if(l>mx){d=mul(d,mx/l);l=mx}if(l<.5)l=.5;const u=mul(d,1/l),x=(l1*l1-l2*l2+l*l)/(2*l),hh=Math.sqrt(Math.max(0,l1*l1-x*x)),q=quer(h,u);return[add(a,add(mul(u,x),mul(q,hh))),add(a,d)]}
 // wie ik(), Ergebnis im Vorrat: Gelenk in IE, Ende in IW (gleich danach abholen)
 let IE=null,IW=null;
 function ikV(a,t,l1,l2,h){let x=t[0]-a[0],y=t[1]-a[1],z=t[2]-a[2],l=Math.hypot(x,y,z);const mx=(l1+l2)*.995;if(l>mx){const f=mx/l;x*=f;y*=f;z*=f;l=mx}if(l<.5)l=.5;const g=1/l,u=vek(x*g,y*g,z*g),w=(l1*l1-l2*l2+l*l)/(2*l),hh=Math.sqrt(Math.max(0,l1*l1-w*w)),q=querV(h,u);
  IE=vek(a[0]+(u[0]*w+q[0]*hh),a[1]+(u[1]*w+q[1]*hh),a[2]+(u[2]*w+q[2]*hh));IW=vek(a[0]+x,a[1]+y,a[2]+z)}
 const HINTEN=[-1,0,0],NULLP=[0,0,0],BST=[1,.3,.2,.14];   // Helmbusch: wie schnell jedes Glied folgt
 const holV=(v,k)=>{const o=OFS[k];return vek(v[o],v[o+1],v[o+2])};
 const federn=(z,ziel,k,d)=>{z[1]+=(ziel-z[0])*k;z[1]*=d;z[0]+=z[1];return z[0]};
 function pose(ci){const f=figur(ci);return function(s,C,o,R){const a=vi,b=wi;try{return f(s,C,o,R)}finally{vi=a;wi=b}}}
 function figur(ci){const B=D[ci];return function(s,C,o,R){const p=o.h,tk=H3D.takt();T=Q.T;
   if(!s.n3||tk<s.n3.t||tk-s.n3.t>40||s.n3.ci!==ci)s.n3={ci,t:tk-1,x:o.x,z:o.z,a:o.a,vx:0,vz:0,ph:0,le:[0,0],se:[0,0],sq:[0,0],st:[0,0],nk:[0,0],von:null,vt:0,vd:1,v:null,act:'',at:0,nr:0,kette:null,tuch:null,fl:0,flT:-99,wfl:null,ko:0,idle:0};
   const S=s.n3,dt=Math.max(0,Math.min(5,tk-S.t)),k=R.k;
   // Tempo im Figuren-Raum (vorn, rechts)
   if(dt>0){const dx=(o.x-S.x)/dt,dz=(o.z-S.z)/dt,w=Math.hypot(dx,dz);const f=w>14?0:1;const g=1-Math.pow(.74,dt);S.vx=mix(S.vx,dx*f,g);S.vz=mix(S.vz,dz*f,g);S.x=o.x;S.z=o.z}
   const vf=S.vx*R.c+S.vz*R.s,vs=-S.vx*R.s+S.vz*R.c,v=Math.hypot(vf,vs);let dre=Math.atan2(Math.sin(o.a-S.a),Math.cos(o.a-S.a));if(dt>0){S.a=o.a}else dre=0;
   // Welche Bewegung
   const atk=!!p.mv&&(p.act==='light'||p.act==='heavy'||p.act==='special'||p.act==='ult'),sieg=typeof Wv!=='undefined'&&Wv&&Wv.arena&&Wv.phase==='over'&&!p.down&&(Wv.am==='ffa'||!MB.lupe());
   let art=p.down||p.act==='ko'?'ko':sieg?(Wv.win===p.team?'sieg':'verloren'):p.act==='dash'?(p.stu||S.act==='special'||S.act==='sturm'?'sturm':'dash'):atk?p.act:p.act==='hit'?'hit':p.act==='walk'||v>.35?'lauf':'steh';
   if(B.art)art=B.art(p,art,S)||art;                              // eigene Zustaende je Held: Sprung, Wirbel ...
   if(art!==S.act||p.at<S.at&&art!=='lauf'&&art!=='steh'){if(S.v){S.von=S.v;S.vt=tk;S.vd=art==='ko'?3:art==='light'||art==='special'||art==='ult'?2:art==='dash'||art==='sturm'||art==='hit'?3:S.act==='light'||S.act==='ult'||S.act==='sturm'?11:8}if(art==='light')S.nr++;if(art==='ko')S.ko=tk;S.act=art;S.t0=tk}S.at=p.at;
   // Schritttempo: B.takt Schritte je Sekunde beim normalen Lauftempo des Helden, schneller oder langsamer nur gedaempft. sp = Weg je Schritt, damit die Fuesse nicht rutschen
   const v0=typeof AH!=='undefined'&&AH.W[ci]?AH.W[ci].v:.9,takt=v<.05?(art==='lauf'?1:0):klemm(Math.pow(v/v0,.6),art==='lauf'?.6:0,1.35);S.gTakt=S.gTakt===undefined?takt:mix(S.gTakt,takt,1-Math.pow(.8,dt));const rate=(B.takt||2.3)/120*S.gTakt;S.ph+=dt*rate;
   {const z=v>.25?k*rate/v:.028;S.gWeg=S.gWeg===undefined?z:mix(S.gWeg,z,1-Math.pow(.85,dt))}S.idle=art==='steh'?S.idle+dt:0;
   // Treffer spueren: kurzer weisser Blitz, dann federt der Koerper nach
   const fl=p.flash|0;if(fl>S.fl){S.flT=tk;S.st[1]-=.13;S.nk[1]-=.12;S.sq[1]-=.05;S.seite=S.seite===1?-1:1;S.se[1]+=.1*S.seite}S.fl=fl;const fa=tk-S.flT;s.bl=(fa<2?.56:fa<7?.3*(1-(fa-2)/5):0)*(H3D.blz??1);
   for(let i=0;i<dt;i++){federn(S.le,klemm(vf*.1,-.16,.34),.07,.82);federn(S.se,klemm(vs*.09+dre*1.2,-.3,.3),.08,.82);federn(S.sq,0,.2,.76);federn(S.st,0,.12,.78);federn(S.nk,0,.1,.8)}
   let Z=BEW[ci](art,p,S,{v,vf,vs,tk,k,sp:S.gWeg});if(S.bwR){const c=R.c,q=Math.cos(S.bwR),u=Math.sin(S.bwR);R.c=c*q-R.s*u;R.s=R.s*q+c*u}   // bwR: ganze Figur dreht sich (bewegung3d.js)
   if(S.von){const u=(tk-S.vt)/S.vd;if(u<1)Z=mi(S.von,Z,auf(klemm(u,0,1)));else S.von=null}S.v=Z;
   const H=holV(Z,'H'),y=holV(Z,'y'),c=holV(Z,'c'),n=holV(Z,'n'),Rh=holV(Z,'R'),Lh=holV(Z,'L'),Wd=holV(Z,'W'),Ed=holV(Z,'E'),Nd=holV(Z,'N'),sq=holV(Z,'s'),b=s.bones,lieg=Math.abs(sq[1])>.5;
   // Grundlage: Stauchen, Kippen (K.o.), dann Ort und Blickrichtung in der Welt
   const sy=klemm(sq[0]+(lieg?0:S.sq[0]),.6,1.35),sx=1/Math.sqrt(sy),Rk=sq[1]?rotV(0,-sq[1],0):null,z0=B.zusatz,
    weV=q=>{let x=q[0]*sx,y=q[1]*sy,z=q[2]*sx;if(Rk){const a=apV(Rk,x,y,z);x=a[0];y=a[1];z=a[2]}y+=sq[2];x+=S.dx||0;return vek(R.x+k*(x*R.c-z*R.s),R.y+k*y,R.z+k*(x*R.s+z*R.c))},wdV=q=>{let x=q[0]*sx,y=q[1]*sy,z=q[2]*sx;if(Rk){const a=apV(Rk,x,y,z);x=a[0];y=a[1];z=a[2]}return vek(x*R.c-z*R.s,y,x*R.s+z*R.c)};
 const rc=R.c,rs=R.s,setz=(i,F,O)=>{const e=b[i].matrixWorld.elements;for(let q=0;q<4;q++){const v=q<3?F[q]:O;let x=v[0]*sx,y=v[1]*sy,z=v[2]*sx;if(Rk){const X=Rk[0][0]*x+Rk[1][0]*y+Rk[2][0]*z,Y=Rk[0][1]*x+Rk[1][1]*y+Rk[2][1]*z;z=Rk[0][2]*x+Rk[1][2]*y+Rk[2][2]*z;x=X;y=Y}const j=q*4;if(q<3){e[j]=k*(x*rc-z*rs);e[j+1]=k*y;e[j+2]=k*(x*rs+z*rc);e[j+3]=0}else{x+=S.dx||0;y+=sq[2];e[12]=R.x+k*(x*rc-z*rs);e[13]=R.y+k*y;e[14]=R.z+k*(x*rs+z*rc);e[15]=1}}};
   const welt=(i,X,Y,Z,P,f=1)=>{const e=b[i].matrixWorld.elements;for(let j=0;j<3;j++){e[j]=k*f*X[j];e[4+j]=k*f*Y[j];e[8+j]=k*f*Z[j];e[12+j]=P[j]}e[3]=e[7]=e[11]=0;e[15]=1};
   const kk=B.kk||1,bl=B.bl||1,hp=vek(H[0],(B.hh+H[1])*bl,H[2]),ste=lieg?0:1,Mh=rotV(y[0],y[1]+S.le[0]*.55*ste,y[2]+S.se[0]*.5*ste),Mc=mmV(Mh,rotV(c[0],c[1]+(S.le[0]*.45+S.st[0])*ste,c[2]+S.se[0]*.6*ste)),cb=anV(hp,Mh,0,B.ta,0),cm=anV(cb,Mc,0,B.bm,0);
   setz(HIP,Mh,hp);setz(CH,Mc,cb);const Mk=lieg?mmV(Mc,rotV(n[0],n[1],n[2])):rotV(n[0]+(y[0]+c[0])*.18,n[1]+S.le[0]*.3+S.nk[0],n[2]+S.se[0]*.4),ko=anV(cb,Mc,0,B.ha,0);for(let i=0;i<3;i++){const v=Mk[i];v[0]*=kk;v[1]*=kk;v[2]*=kk}setz(HD,Mk,ko);for(let i=BRR;i<=KOB;i++)setz(i,Mk,ko);   // Gesicht folgt dem Kopf, Ausdruck setzt GEF (helden3d_gefuehl.js)
   // Arme, Waffe, Schild
   const glied=(i,a,e,h,f)=>{const Y=nrmV(e[0]-a[0],e[1]-a[1],e[2]-a[2]);setz(i,achsV(querV(h,Y),Y,f),a)};
   const arm=(i,sg,h,fest)=>{const a=anV(cb,Mc,0,B.sh[0],sg*B.sh[1]),t=fest||anV(cm,Mc,h[0],h[1],h[2]),q=apV(Mc,-.55,-.65,sg*.75);ikV(a,t,B.oa,B.ua,q);const e=IE,w=IW;glied(i,a,e,q,1);glied(i+1,e,w,q,1);return w};
   const wr=arm(UAR,1,Rh);const Y0=apV(Mc,Wd[0],Wd[1],Wd[2]);let Yw=nrmV(Y0[0],Y0[1],Y0[2]);const bo=1.2-(S.bwB||0);if(!lieg&&wr[1]+B.kl*Yw[1]<bo){const u=klemm((bo-wr[1])/B.kl,-1,1),l=Math.hypot(Yw[0],Yw[2])||1,q=Math.sqrt(1-u*u)/l;Yw=vek(Yw[0]*q,u,Yw[2]*q)}   // keine Klinge im Boden (bwB = so tief darf sie stecken, bewegung3d.js)
   const Xw=querV(apV(Mc,Ed[0],Ed[1],Ed[2]),Yw),Fw=achsV(Xw,Yw);setz(HAR,Fw,wr);
   // Zweihaendig: D.zwei = Griffstelle der linken Hand am Schaft (Abstand von der rechten). S.frei = 1 loest die Hand, dann gilt wieder L
   let lt=anV(cm,Mc,Lh[0],Lh[1],Lh[2]);S.frei=S.frei||0;if(B.zwei!==undefined){S.zf=S.zf===undefined?S.frei:S.zf+(S.frei-S.zf)*Math.min(1,.3*dt);if(lieg)S.zf=1;const u=addV(wr,mulV(Yw,B.zwei)),f=S.zf;lt=vek(u[0]+(lt[0]-u[0])*f,u[1]+(lt[1]-u[1])*f,u[2]+(lt[2]-u[2])*f)}const wl=arm(UAL,-1,Lh,lt);
   const Z1=apV(Mc,Nd[0],Nd[1],Nd[2]),Zs=nrmV(Z1[0],Z1[1],Z1[2]),Ys=querV(Math.abs(Zs[1])>.96?EINS[0]:EINS[1],Zs),Fs=mat();in3(Fs[0],Ys[1]*Zs[2]-Ys[2]*Zs[1],Ys[2]*Zs[0]-Ys[0]*Zs[2],Ys[0]*Zs[1]-Ys[1]*Zs[0]);in3(Fs[1],Ys[0],Ys[1],Ys[2]);in3(Fs[2],Zs[0],Zs[1],Zs[2]);setz(HAL,B.zwei!==undefined&&S.zf<.5?Fw:Fs,wl);setz(SHD,Fs,addV(wl,mulV(Zs,2.6)));
   // K.o.: das Schwert fliegt aus der Hand, dreht sich und bleibt im Boden stecken
   if(art==='ko'&&B.wirf){const u=klemm((tk-S.ko)/24,0,1);if(!S.wfl||S.wfl.t!==S.ko)S.wfl={t:S.ko,o:neu3(weV(wr)),a:o.a};const w=S.wfl,h=R.y+k*(B.wirf+1),q=[w.o[0]-Math.sin(w.a)*26*u,mix(w.o[1],h,u)+Math.sin(u*Math.PI)*34,w.o[2]+Math.cos(w.a)*26*u],d=u<1?Math.PI-(1-u)*9.4:Math.PI+Math.sin((tk-S.ko-24)*.9)*.16*Math.exp(-(tk-S.ko-24)*.12),ca=Math.cos(d+.2),sa=Math.sin(d+.2),Y=[sa*R.c,ca,sa*R.s],Xv=[ca*R.c,-sa,ca*R.s];welt(WPN,Xv,Y,crs(Xv,Y),q);if(u>=1&&!w.da&&typeof FX3!=='undefined'){w.da=1;FX3.staub(q[0],R.y,q[2],5,'#cfc8b8',.8)}}
   else setz(WPN,Fw,wr);
   // Beine
   const bein=(i,sg,f)=>{const a=anV(hp,Mh,0,-1,sg*B.hw),t=vek(Z[f],Math.max(0,Z[f+1])+B.kn,Z[f+2]),q=vek(1,.1,sg*.28+y[0]*-.3);ikV(a,t,B.os*bl,B.us*bl,q);const e=IE,w=IW;glied(i,a,e,q,bl);glied(i+1,e,w,q,bl);setz(i+2,rotV(sg*-.12,Z[f+3]||0,0),w);return Math.atan2(e[0]-a[0],a[1]-e[1])};
   const ba=bein(THR,1,OFS.A),bb=bein(THL,-1,OFS.B);
   // Waffenrock vorn: wird von den Knien geschoben und schwingt nach
   if(!S.rock)S.rock=[0,0,0,0];for(let i=0;i<dt;i++){const z0=klemm(-vf*.16-S.le[1]*2,-.5,.6),r=S.rock;r[1]+=(z0-r[0])*.1;r[1]*=.82;r[0]+=r[1];r[3]+=(r[0]*1.5-r[2])*.09;r[3]*=.84;r[2]+=r[3]}
   {const a0=Math.max(S.rock[0],Math.max(ba,bb)*.85)-y[1]*.6,a1=Math.max(S.rock[2],a0*.6),r0=mmV(Mh,rotV(0,-a0,0)),r1=mmV(Mh,rotV(0,-a1,0)),o0=anV(hp,Mh,B.ro||0,-.5,0),o1=anV(o0,r0,0,-6,0);setz(TAB,r0,o0);setz(TAB+1,r1,o1)}
   // Helmbusch: vier Glieder, jedes traeger als das davor
   // S.kette lebt ueber viele Bilder: eigene Felder, nur die Werte werden hineingeschrieben
   if(B.busch){const Z0=[],nb=B.busch.length;for(let j=0;j<nb;j++){const q=B.busch[j];Z0[j]=weV(anV(ko,Mk,q[0],q[1],q[2]))}if(!S.kette)S.kette=B.busch.map((q,j)=>[neu3(Z0[j]),[0,0,0]]);const KE=S.kette;
     for(let i=0;i<dt;i++)for(let j=1;j<KE.length;j++){const q=KE[j],z=Z0[j];for(let e=0;e<3;e++){q[1][e]+=(z[e]-q[0][e])*BST[j];q[1][e]*=.72;q[0][e]+=q[1][e]}}in3(KE[0][0],Z0[0][0],Z0[0][1],Z0[0][2]);
     for(let j=0;j<KE.length;j++){const q=KE[j][0],l=Z0[j],x=q[0]-l[0],y=q[1]-l[1],z=q[2]-l[2],w=Math.hypot(x,y,z),mx=k*j*2.6;if(w>mx&&w>0){const f=mx/w;in3(q,l[0]+x*f,l[1]+y*f,l[2]+z*f)}}
     const seit=wdV(Mk[2]);for(let j=0;j<4;j++){const a=KE[Math.max(0,j-1)][0],e=KE[Math.min(3,j+1)][0],Y=nrmV(e[0]-a[0],e[1]-a[1],e[2]-a[2]),Z=querV(seit,Y);welt(CRE+j,crsV(Y,Z),Y,Z,KE[j][0],kk)}}
   // Umhang: Stoffpunkte in der Welt, Verlet-Schritte, bleibt hinter dem Ruecken und ueber dem Boden
if(B.tuch){const V=B.tuch,N3=CR*CC*3,hin=wdV(HINTEN),seit=wdV(Mc[2]),L=V.l*k,A3=ANK;for(let i=0;i<CC;i++){const q=weV(anV(cb,Mc,V.x-(i===1?.9:0),V.y,(i-1)*V.b));A3[i*3]=q[0];A3[i*3+1]=q[1];A3[i*3+2]=q[2]}
 let G=S.tuch;if(!G){G=S.tuch={p:new Float64Array(N3),o:new Float64Array(N3)};for(let j=0;j<CR;j++)for(let i=0;i<CC;i++)for(let e=0;e<3;e++){const a=(j*CC+i)*3+e;G.p[a]=G.o[a]=A3[i*3+e]-(e===1?L*j:0)+hin[e]*j*.8*k}}
 const P=G.p,O=G.o,mid=weV(vek(hp[0]+0,hp[1]+4,hp[2]+0)),bo=R.y+k*.8,h0=hin[0],h1=hin[1],h2=hin[2],m0=mid[0],m1=mid[1],m2=mid[2],gw=S.gWi||1;
 for(let t=0;t<dt;t++){const wi=tk*.06+(s.ph||0);for(let j=0;j<CR;j++)for(let i=0;i<CC;i++){const a=(j*CC+i)*3;if(!j){for(let e=0;e<3;e++){O[a+e]=P[a+e];P[a+e]=A3[a+e]}continue}
   const x=P[a],y=P[a+1],z=P[a+2];P[a]=x+(x-O[a])*.9+Math.sin(wi+j*.9+i)*.05*k*j*gw;P[a+1]=y+(y-O[a+1])*.9-.34*k;P[a+2]=z+(z-O[a+2])*.9+Math.cos(wi*.8+j*.7)*.05*k*j*gw;O[a]=x;O[a+1]=y;O[a+2]=z}
  for(let it=0;it<3;it++){for(let j=1;j<CR;j++)for(let i=0;i<CC;i++){const a=(j*CC+i)*3,u=a-CC*3,x=P[a]-P[u],y=P[a+1]-P[u+1],z=P[a+2]-P[u+2],l=Math.sqrt(x*x+y*y+z*z)||1;if(l>L){const f=(l-L)/l,g=j===1?f:f*.75;P[a]-=x*g;P[a+1]-=y*g;P[a+2]-=z*g;if(j>1){const q=f*.25;P[u]+=x*q;P[u+1]+=y*q;P[u+2]+=z*q}}
    if(!lieg){const r0=P[a]-m0,r1=P[a+1]-m1,r2=P[a+2]-m2,q=-(r0*h0+r1*h1+r2*h2),w=r0*seit[0]+r1*seit[1]+r2*seit[2],t0=-(V.d+(j>2?j*.35:0))*k;if(q>t0&&Math.abs(w)<11*k){const f=(q-t0)*.7;P[a]+=h0*f;P[a+1]+=h1*f;P[a+2]+=h2*f}}if(P[a+1]<bo)P[a+1]=bo}
   for(let j=1;j<CR;j++){const w=(V.b+j*V.w)*k;for(let i=0;i<CC-1;i++){const a=(j*CC+i)*3,x=P[a+3]-P[a],y=P[a+4]-P[a+1],z=P[a+5]-P[a+2],l=Math.sqrt(x*x+y*y+z*z)||1,f=(l-w)/l*.4;P[a]+=x*f;P[a+1]+=y*f;P[a+2]+=z*f;P[a+3]-=x*f;P[a+4]-=y*f;P[a+5]-=z*f}}}}
 if(!dt)for(let a=0;a<CC*3;a++)P[a]=A3[a];
 for(let j=0;j<CR;j++)for(let i=0;i<CC;i++){const a=(j*CC+i)*3,n=(Math.min(CR-1,j+1)*CC+i)*3,v=(Math.max(0,j-1)*CC+i)*3,r=(j*CC+Math.min(CC-1,i+1))*3,l=(j*CC+Math.max(0,i-1))*3;
  let y0=P[n]-P[v],y1=P[n+1]-P[v+1],y2=P[n+2]-P[v+2],q=k/(Math.sqrt(y0*y0+y1*y1+y2*y2)||1);y0*=q;y1*=q;y2*=q;let x0=P[r]-P[l],x1=P[r+1]-P[l+1],x2=P[r+2]-P[l+2];q=(x0*y0+x1*y1+x2*y2)/(k*k);x0-=y0*q;x1-=y1*q;x2-=y2*q;q=k/(Math.sqrt(x0*x0+x1*x1+x2*x2)||1);x0*=q;x1*=q;x2*=q;
  let z0=(x1*y2-x2*y1)/k,z1=(x2*y0-x0*y2)/k,z2=(x0*y1-x1*y0)/k;if(z0*h0+z1*h1+z2*h2<0){z0=-z0;z1=-z1;z2=-z2}const e=b[CAP+j*CC+i].matrixWorld.elements;e[0]=x0;e[1]=x1;e[2]=x2;e[3]=0;e[4]=y0;e[5]=y1;e[6]=y2;e[7]=0;e[8]=z0;e[9]=z1;e[10]=z2;e[11]=0;e[12]=P[a];e[13]=P[a+1];e[14]=P[a+2];e[15]=1}}
   setz(GND,EINS,NULLP);const oa=tk*.06;setz(ORB,rotV(oa,0,0),vek(0,24+Math.sin(tk*.08)*2,0));
   if(typeof GEF!=='undefined')GEF.gesicht({p,s,S,art,tk,dt,Mk,ko,setz,lieg,ci,B});
   if(z0)B.zusatz({p,s,S,art,tk,dt,k,B,C,o,R,v,vf,vs,Mh:Mh.map(neu3),Mc:Mc.map(neu3),Mk:Mk.map(neu3),hp:neu3(hp),cb:neu3(cb),cm:neu3(cm),ko:neu3(ko),wr:neu3(wr),wl:neu3(wl),Yw:neu3(Yw),Xw:neu3(Xw),Zs:neu3(Zs),setz,welt,we:q=>neu3(weV(q)),wd:q=>neu3(wdV(q)),lieg});   // eigene Teile: Fluegel, Schweif, zweite Waffe, Haare
   // Fluegel der Entwicklungen: zwei Knochen, schlagen langsam, im Dash nach hinten angelegt
   if(C.wings&&B.zier!==false){const V=(B.zier||{}).rue||[-B.sh[1]*.55,B.sh[0]*.8,2.4],z=art==='dash'||art==='sturm'?1:0;S.fw=(S.fw||0)+(z-(S.fw||0))*Math.min(1,.2*dt);const w=lieg?-.5:.42+.2*Math.sin(tk*.09+(s.ph||0))+(art==='sieg'?.3:0)-.5*S.fw;
    for(const[b0,sg]of[[ZUS+6,1],[ZUS+7,-1]]){const Y0=apV(Mc,-.5-.9*S.fw,Math.sin(w),sg*Math.cos(w)*(1-.5*S.fw)),Y=nrmV(Y0[0],Y0[1],Y0[2]),X=querV(apV(Mc,-.2,-1,sg*.25),Y);setz(b0,achsV(X,Y),anV(cb,Mc,V[0],V[1],sg*V[2]))}}
   // Leuchten der Waffe und Haken fuer die Effekte
   const lad=art==='ult'?klemm(p.at/10,0,1)*2.2:art==='light'?.5:art==='sturm'?1.2:0;s.uGl&&(s.uGl.value=1+lad+.12*Math.sin(tk*.1));if(typeof GEF!=='undefined')GEF.koerper({p,s,S,art,tk,dt,R,k,lieg,a:S.a,B});S.t=tk;   // Ladung und Ultimate am Koerper (helden3d_gefuehl.js)s.spitze=we(add(wr,mul(Yw,B.kl)));s.griff=we(wr);s.schild=we(add(wl,mul(Zs,4)));
   if(typeof FX3!=='undefined'&&dt>0&&B.fx!==false)FX3.held(p,s,S,art,o);
   return{top:Math.max(Math.cos(sq[1])<.878?16:(ko[1]+B.kh*kk)*sy,16)}}}   // .878 = cos(.5) wie bei lieg, aber nach einer ganzen Drehung (Kael im Jubel, Salto) steht er wieder: sonst sass die Krone am Guertel

 // ---------------------------------------------------------- BEWEGUNGEN JE HELD: BEW[ci](art, p, S, {v,vf,vs,tk}) -> flache Pose
 const BEW={};
 // Laufschritt: Fuss setzt auf, steht und schiebt, hebt ab und schwingt weich nach vorn. g = Weite, h = Hoehe, fx/fz = Richtung, sp = Weg je Schritt (aus pose):
 // der Fuss steht genau so lange, dass er am Boden haftet. Mitte des Stehens ist immer ph .25, so passen Arme und Koerper dazu
 const schritt=(ph,g,h,fx,fz,sp)=>{const st=sp?klemm(2*g*sp,.34,.6):.5,u=(((ph-.25+st/2)%1)+1)%1;let x,y=0,a;
  if(u<st){const t=u/st;x=1-2*t;a=t<.2?-.22*(1-t/.2):t>.65?(t-.65)*1.4:0}
  else{const t=(u-st)/(1-st),m=-1.3*(1-st)/st,q=t*t;x=-1+2*weich(t)+m*(2*q*t-3*q+t);y=Math.pow(Math.sin(t*Math.PI),1.35)*h;a=mix(.49,-.22,weich(t))+.4*Math.sin(t*Math.PI)*(1-t)}
  return[x*g*fx,y,x*g*fz,a]};

 // 0 MORVAK: schwerer Ordensritter. Schild vorn, Schwert hoch und hell, jeder Schritt hat Gewicht.
 D[0]={kk:.86,bl:1.12,hh:14.2,ta:3,ha:12.4,kh:19,sh:[9.2,8],bm:6,oa:7.2,ua:7.4,hw:3.5,os:6.9,us:7,kn:2.4,ro:4.9,kl:34,wirf:34,takt:2.4,zier:{kr:[11.2,6.6,6.4],au:[6.2,6.2,2.4],fl:[-1,12.4],hs:23,ho:[0,9.8,4.4],pe:0},
  tuch:{x:-4.2,y:10.4,b:6.4,w:.95,l:6.1,d:5.2}};
 {const ST={H:[0,-.4,0],y:[-.42,.06,0],c:[-.16,.06,0],n:[0,.02,0],R:[2,-5.4,12],L:[9.4,-1.4,-4.6],W:[.42,.82,.34],E:[1,-.4,0],N:[.93,.04,-.34],A:[-4.6,0,6,0],B:[5.2,0,-4.6,0],s:[1,0,0]},m=o=>flach(Object.assign({},ST,o)),IDL=m({});
  const G1a=m({H:[-2.4,-2,1],y:[-.75,-.04,.06],c:[-.95,-.06,.1],n:[0,.06,-.08],R:[-6,4,11],L:[10,1.5,-3],W:[-.78,.5,.45],E:[.5,.8,0],N:[.95,.1,-.1],A:[-7,0,6,0],B:[5.5,0,-5,0],s:[.93,0,0]}),
   G1b=m({H:[3.4,-2.6,0],y:[.22,.2,-.04],c:[.35,.2,-.06],n:[0,.05,0],R:[13,-1,3],L:[2,-3,-9],W:[.97,-.02,-.1],E:[0,0,-1],N:[.5,.1,-.9],A:[-7,0,5.5,.3],B:[9,0,-5,0],s:[1.05,0,0]}),
   G1c=m({H:[4,-3,-.6],y:[.6,.22,-.08],c:[.95,.2,-.12],n:[0,.04,.06],R:[6,-3,-9],L:[-2,-4,-11],W:[-.35,-.06,-.95],E:[-1,0,.2],N:[.1,.1,-1],A:[-6,0,5.5,.5],B:[9.6,0,-5,0],s:[.97,0,0]}),
   G2a=m({H:[-1.6,-2.2,-1],y:[.5,0,-.06],c:[.9,-.02,-.1],n:[0,.06,.08],R:[2,4.5,-9],L:[4,-4,-11],W:[-.6,.5,-.65],E:[.5,.8,0],N:[.3,.1,-1],A:[-5.5,0,6,0],B:[4.5,0,-5,0],s:[.93,0,0]}),
   G2b=m({H:[3.6,-2.6,.4],y:[-.1,.2,.04],c:[-.15,.2,.06],n:[0,.05,0],R:[13.4,0,5],L:[3,-3,-9],W:[.97,.02,.15],E:[0,0,1],N:[.7,.1,-.7],A:[7.5,0,5.5,0],B:[-7,0,-5,.3],s:[1.05,0,0]}),
   G2c=m({H:[3.8,-2.8,1],y:[-.5,.2,.08],c:[-.75,.16,.12],n:[0,.04,-.06],R:[2,-1,14.5],L:[8,0,-5],W:[-.3,.05,.95],E:[-1,0,-.2],N:[.95,.1,-.2],A:[8,0,5.5,0],B:[-6.4,0,-5,.5],s:[.97,0,0]}),
   // Schildsturm: ducken, dann hinter dem Schild nach vorn werfen
   SA=m({H:[-3.4,-4.4,0],y:[-.7,.3,0],c:[-.3,.25,0],n:[0,-.1,0],R:[-7,-4,10],L:[8,.5,0],W:[-.85,-.2,.35],E:[0,-1,0],N:[1,.05,0],A:[-8,0,5,.3],B:[4,0,-5,0],s:[.86,0,0]}),
   SB=m({H:[4,-2.4,0],y:[-.62,.5,0],c:[-.3,.2,0],n:[.1,-.12,0],R:[-9,-3,9],L:[10.5,7,1.6],W:[-.66,-.66,.4],E:[0,-1,0],N:[.6,.8,.08],s:[1.04,0,0]}),
   DA=m({H:[3,-4.6,0],y:[-.35,.72,0],c:[-.2,.22,0],n:[0,-.35,0],R:[-8,-1,10],L:[7,4,-4.4],W:[-.6,-.74,.36],E:[0,-1,0],N:[.42,.85,-.34],s:[.94,0,0]}),
   // Fall des Ordens: Schwert zum Himmel, dann auf die Stelle zeigen
   UA=m({H:[-2,-3,0],y:[-.2,.25,0],c:[-.1,.2,0],n:[0,.2,0],R:[5,-7,8],L:[6,-6,-7],W:[.85,.2,.3],E:[0,-1,0],N:[.5,-.2,-.8],s:[.88,0,0]}),
   UB=m({H:[0,1.4,0],y:[-.1,-.2,0],c:[0,-.2,0],n:[0,-.35,0],R:[2.5,15.5,6],L:[-2,-3,-12.5],W:[.06,1,0],E:[1,0,0],N:[-.1,.1,-1],A:[-4,0,5.5,0],B:[4.5,0,-5,0],s:[1.1,0,0]}),
   UC=m({H:[4,-3.4,0],y:[.15,.35,0],c:[.25,.3,0],n:[0,.05,0],R:[14,-1,3],L:[-3,-1,-11],W:[.7,.7,0],E:[0,-1,0],N:[-.1,.1,-1],A:[-7.5,0,5.5,.4],B:[8.5,0,-5,0],s:[.95,0,0]}),
   TR=m({H:[-3.4,-2,0],y:[-.2,-.28,.1],c:[.1,-.35,.1],n:[.2,-.45,.15],R:[2,-2,15],L:[1,1,-14],W:[.2,.4,.9],E:[1,0,0],N:[.5,.3,-.8],A:[-7,0,6,.2],B:[3,0,-5,-.4],s:[.94,0,0]}),
   K1=m({H:[-5,4,0],y:[.3,-.5,.3],c:[.2,-.4,.1],n:[0,-.5,.2],R:[4,7,13],L:[5,8,-12],W:[.3,.9,.3],A:[4,7,6,-.6],B:[7,9,-5,-.8],s:[1.08,.45,9]}),
   K2=m({H:[-2,-2,0],y:[.1,0,.06],c:[.1,-.1,.05],n:[.5,-.1,.1],R:[-2,-2,16],L:[0,1,-15.5],W:[.1,.1,1],N:[.9,.1,-.1],A:[1,0,7,-.3],B:[3,3,-5,-.5],s:[.9,1.5,4.4]}),K3=m({H:[-2,-1,0],y:[.1,0,.05],c:[.06,-.06,.04],n:[.5,-.1,.1],R:[-2,-3,15],L:[0,0,-15],W:[.1,.1,1],N:[.9,.1,-.1],A:[.5,0,7,-.3],B:[2,0,-6,-.5],s:[1,1.52,4.2]}),
   SI=m({H:[0,1,0],y:[-.25,-.1,0],c:[-.1,-.14,0],n:[0,-.28,0],R:[2,14,9.5],L:[7,-5,-9],W:[.1,1,.16],E:[1,0,0],N:[.7,.1,-.7],A:[-4,0,6.4,0],B:[5,0,-5.4,0],s:[1.04,0,0]}),
   VE=m({H:[-1,-6.6,0],y:[0,.35,0],c:[0,.3,0],n:[0,.5,0],R:[9,-5,2],L:[9,-5,-1],W:[.05,-1,0],E:[1,0,0],N:[.3,.2,-1],A:[-8,0,4.5,.9],B:[5,0,-5,0]});
  const beine=(Z,ph,g,h,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,a=schritt(ph,g,h,fx,fz,w.sp),b=schritt(ph+.5,g,h,fx,fz,w.sp);Z=Z.slice();const A=OFS.A,B=OFS.B;Z[A]=a[0]-.5;Z[A+1]=a[1];Z[A+2]=4.4+a[2];Z[A+3]=a[3]*(klemm(fx*3+.4,-.6,1));Z[B]=b[0]-.5;Z[B+1]=b[1];Z[B+2]=-4.4+b[2];Z[B+3]=b[3]*(klemm(fx*3+.4,-.6,1));return Z};
  const lauf=(S,w)=>{const ph=S.ph,c=Math.cos(ph*6.28318),s2=Math.cos(ph*12.566),Z=IDL.slice(),O=OFS;let P=beine(Z,ph,8.4,4.2,w);const s=Math.sin(ph*6.28318);P[O.H]=1;P[O.H+1]=-1.4+.75*s2;P[O.y]=-.2-.15*c;P[O.y+1]=.12;P[O.y+2]=.04*s;P[O.c]=-.1+.22*c;P[O.c+1]=.07;P[O.c+2]=-.035*s;P[O.n+1]=-.03+.02*s2;P[O.n+2]=.02*c;
   P[O.R]=-1-2*c;P[O.R+1]=-5+.4*s2;P[O.R+2]=12.4;P[O.W]=-.2-.1*c;P[O.W+1]=.86;P[O.W+2]=.46;P[O.L]=9+1.2*c;P[O.L+1]=-.8+.35*s2;P[O.s]=1+.015*s2;return P};
  BEW[0]=(art,p,S,w)=>{const k=p.at,O=OFS,m=p.mv||{s:5,a:4,r:9},e=m.s+m.a+m.r;let Z;
   if(art==='lauf')return lauf(S,w);
   if(art==='steh'){Z=IDL.slice();const b=Math.sin(w.tk*.055+S.ci),c=Math.sin(w.tk*.0275);Z[O.H+1]+=.45*b;Z[O.H+2]+=.7*c;Z[O.c+1]+=.03*b;Z[O.R+1]+=.5*b;Z[O.L+1]+=.4*b;Z[O.W]+=.05*b;Z[O.n]+=.16*Math.sin(w.tk*.017);Z[O.s]+=.012*b;
    const i=S.idle%420-240;if(i>0&&i<110){const u=weich(klemm(Math.min(i/18,(110-i)/22),0,1)),q=SI.slice();q[O.W+2]+=.1*Math.sin(i*.2);Z=mi(Z,q,u*.96)}return Z}   // wartet er laenger, gruesst er mit dem Schwert
   if(art==='light'){const L=S.nr%2?[G1a,G1b,G1c]:[G2a,G2b,G2c];Z=spur([[0,S.von||IDL],[m.s-1,L[0],auf],[m.s+.6,L[1],ab],[m.s+3,L[2],auf],[e,mi(L[2],IDL,.25)]],k);return w.v>.5?beine(Z,S.ph,7,4,w):Z}
   if(art==='special')return spur([[0,S.von||IDL],[m.s,SA,auf],[e,IDL]],k);
   if(art==='sturm'){Z=beine(SB,k*.11,9.5,5,{v:1,vf:1,vs:0});Z[O.H+1]+=Math.cos(k*1.38)*1.1;Z[O.L+1]+=Math.sin(k*1.1)*.5;return Z}
   if(art==='dash'){const r=p.dashD<0;Z=beine(DA,k*.1,10,5.5,{v:1,vf:r?-1:1,vs:0});if(r){Z[O.y+1]=-.3;Z[O.n+1]=.25}const u=klemm(k/5,0,1);Z[O.s]=mix(.8,1.05,auf(u));return Z}
   if(art==='ult')return spur([[0,S.von||IDL],[5,UA,auf],[m.s-3,UB,auf],[m.s,mi(UB,UA,.06)],[m.s+3,UC,ab],[e-4,UC],[e+4,IDL]],k);
   if(art==='hit')return spur([[0,TR,auf],[5,TR],[12,IDL]],k);
   if(art==='ko')return spur([[0,S.von||TR],[7,K1,auf],[16,K2,ab],[21,mi(K2,K1,.14)],[27,K3]],w.tk-S.ko);
   if(art==='sieg'){const t=w.tk-S.t0,h=Math.max(0,Math.sin(Math.min(t,26)/26*Math.PI));Z=spur([[0,IDL],[7,UA,auf],[16,SI,auf]],t);if(t>7){Z=Z.slice();Z[O.s+2]=h*7;Z[O.R+1]+=.8*Math.sin(t*.16);Z[O.W+2]+=.08*Math.sin(t*.16)}return Z}
   if(art==='verloren')return spur([[0,IDL],[16,VE,weich]],w.tk-S.t0);
   return IDL}}

 const FIG={};
 FIG[0]=C=>{const st=C.col,warm=(f=>f[0]>f[2])(Q.col(C.acc)),hell=Q.sd(st,.34),tief=Q.sd(st,-.42),nacht='#23262f',gold='#e0aa3c',gold2='#a8701e',rot=Q.mixh(C.acc,warm?'#ff2a20':'#2a8aff',.12),weiss='#f2ead8',cape=Q.mixh(C.cape||'#4a0d10',C.acc,.5),innen=Q.mixh(C.cape||'#4a0d10','#000000',.35),leder='#4a3020',glut=C.wg||C.glow||'#ff3a20',r0=EINS;
  // Huefte: Kettenhemd, Guertel, Schnalle
  K=HIP;GL=.2;dreh([[-3.4,4.9,5.9],[-.5,4.7,5.6],[3.6,4.3,5]],{c:nacht,e:.85});GL=0;dreh([[-.2,5.1,6],[2,5,5.9]],{c:leder,e:.85,auf:1});GL=1;kug(5.1,.9,0,.9,1.7,1.9,gold,{e:.6,n:8});
  // Waffenrock vorn, zwei Glieder
  GL=0;for(const[b,y0,y1,w0,w1]of[[TAB,.6,-6.2,3.1,3.5],[TAB+1,.2,-6.4,3.5,3.8]]){K=b;teil++;const a=[[-.1,y0,-w0],[-.1,y0,w0],[-.1,y1,w1],[-.1,y1,-w1]],c=Q.col(rot),d=farb(c,.82);if(b===TAB+1)a.push([-.1,y1-3,0]);const q=(L,k)=>{for(const s of[.35,-.35]){const P=L.map(v=>[v[0]+s,v[1],v[2]]);for(let i=1;i<P.length-1;i++)dr(P[0],P[i],P[i+1],k,d,d,[-s*99,P[0][1],0])}};if(b===TAB)q(a,c);else q([a[0],a[1],a[2],a[4],a[3]],c);
   const g=Q.col(gold),e=(A,B)=>rohr([A,B],.42,gold,5);e(a[0],a[3]);e(a[1],a[2]);if(b===TAB+1){e(a[3],a[4]);e(a[2],a[4])}}
  // Brustpanzer mit Wappenrock und Kreuz
  K=CH;GL=.9;dreh([[-1,4.4,5.2],[2,5.1,6.1],[5.5,6.5,7.4],[8.6,6.6,7.7],[10.8,5.2,6.4],[12.4,3.1,4.1]],{c:st,n:16,e:.9});GL=0;const brust=(a,d,y0,y1,c)=>dreh([[y0,mix(5.1,6.5,klemm((y0-2)/3.5,0,1))+d,mix(6.1,7.4,klemm((y0-2)/3.5,0,1))+d],[(y0+y1)/2,6.35+d,7.3+d],[y1,6.2+d,7.2+d]],{c,a0:-a,a1:a,n:8,e:.9,sh:[.9,1.06]});
  brust(.72,.3,.4,9.6,rot);brust(.13,.75,1.6,9,weiss);brust(.44,.75,5.4,7.4,weiss);
  GL=1;dreh([[10.6,5.5,6.5],[12,4.6,5.4],[13.4,4.7,5.2]],{c:hell,n:14,auf:1});for(const s of[-1,1])kug(5,9.9,s*5,1.1,1.5,1.5,gold,{n:8,m:4});
  GL=0;dreh([[8.8,6.9,8.4,-.9],[10.6,6.6,8.2,-1],[12,5,6.2,-1]],{c:cape,n:14,auf:1,a0:1.1,a1:5.18});
  // Arme
  for(const[a,f,h,sg]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){const g=sg<0?1.12:1;K=a;GL=.15;dreh([[-.5,2.6],[3,3],[7.4,2.6]],{c:nacht,n:9});GL=1;orte([0,0,0],r0,()=>{kug(.6,.2,0,5.3*g,4.5*g,5.2*g,st,{n:12,m:6});dreh([[1.6,5.5*g,5.4*g,.6],[2.9,5.6*g,5.5*g,.6]],{c:gold,n:12,auf:1});dreh([[2.6,4.7*g,4.6*g,.5],[5.2,4.5*g,4.4*g,.5]],{c:hell,n:12})});
   K=f;GL=1;kug(.6,0,0,3.1,3,3,hell,{n:9,m:5});GL=.8;dreh([[.8,2.7],[2.6,3.7],[6,3.1],[7.2,2.9]],{c:st,n:11});GL=1;dreh([[5.6,3.5],[7.6,3.9]],{c:gold2,n:11});
   K=h;GL=.5;kug(0,0,0,3.5,3.3,3.5,tief,{n:9,m:5,e:.8})}
  // Beine
  for(const[t,s,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){K=t;GL=.1;dreh([[-.8,3.4],[2,3.9],[7,3.2]],{c:nacht,n:9});GL=.9;dreh([[-1.4,4.7,4.9],[1.8,5.1,5.2],[4.8,4.9,5]],{c:st,n:9,a0:sg>0?-2.1:-.5,a1:sg>0?.5:2.1});dreh([[4.5,5.2,5.3],[5.4,5.2,5.3]],{c:gold,n:9,a0:sg>0?-2.1:-.5,a1:sg>0?.5:2.1});
   K=s;GL=1;kug(.9,0,0,3.2,3,3.2,gold,{n:9,m:5});GL=.9;dreh([[.8,3.1,3.1],[3,3.6,3.5],[7,3.1,3]],{c:st,n:10,e:.85});K=f;GL=.8;dreh([[-2.4,5.2,3.3,2],[-1.6,5.4,3.5,2],[.4,4,3.2,1],[2,2.9,2.8,0]],{c:tief,n:12,e:.8});GL=1;dreh([[-2.4,2.6,3.1,4.9],[-.6,2.4,2.9,4.6],[.4,1,1.8,4]],{c:hell,n:9,e:.85})}
  // Kopf: Feldherr mit Narbe und grauem Haar. Der hohe Kragen geht ganz herum und verdeckt den Mund; er sitzt am Kopf, darum schaut der Mund in keiner Bewegung heraus
  {const{kopf,blick,band,kappe}=W,E={x:.3,y:6,z:0,rx:5.6,ry:6.4,rz:5.3},h='#c98d68',haar='#b9bec8',haar2='#7d838f',S2=[-1,1];
   K=HD;GL=0;kopf(E,h,{kinn:[2.2,2.6],nase:.95,wange:'#a86a48'});for(const s of S2)kug(-.4,6,s*5.2,1,1.6,.7,h,{n:7,m:4});
   for(const s of S2){blick(E,s,{z:2.3,y:6.2,w:1.25,h:.72,iris:farb(Q.col(C.wg||'#a9d4ff'),1.1),schraeg:.3,lid:'#6a3a26',hoehle:'#8a5238'});GL=0;W.brau(s,()=>{rohr([[6.1,7.1,s*.6],[6,7.6,s*2.3],[4.6,7.4,s*4.4]],[.75,.85,.3],h,6);rohr([[6.5,7.4,s*.9],[6.3,8.1,s*2.5],[4.7,8,s*4.5]],[.55,.7,.15],haar2,5)})}
   GL=0;band(E,[[3.6,11],[2.9,8.8],[2.3,5.2],[2.7,3.6]],[[2.9,11],[2.2,8.8],[1.5,5.2],[2.1,3.6]],.6,'#7c2a20');band(E,[[3.3,10.6],[2.6,8.8],[2,5.2],[2.5,3.8]],[[3.1,10.6],[2.4,8.8],[1.75,5.2],[2.3,3.8]],.72,'#e8a890');
   kappe(E,[[2.4,.3,2],[4.4,.4,1.65],[6.4,.5,1.5],[9,.6,1.2],[10.8,.8,.8],[12.2,1,.3],[13,.8,0],[13.6,.2,0]],haar2,{n:18,w:.3});
   for(let i=0;i<7;i++){const z=(i-3)*1.35,a=Math.abs(z);rohr([[4.6-a*.35,10.8-a*.12,z],[2.6,13.6-a*.3,z*1.05],[-3.4,13-a*.35,z*1.1],[-8.6,8+(i%3)*.8,z]],[.6,1.3,1.25,.06],i%2?haar:haar2,5)}
   // Kragen: Stahl aussen, dunkel innen, Goldrand oben, vorn ein Grat. Nach hinten steigt er leicht an
   orte([.5,0,0],W.rot(0,.07,0),()=>{const KR=[[-3.4,6.2,6.9],[-.6,6.7,6.7],[2,7.2,6.8],[3.8,7.5,7.1]];GL=.9;dreh(KR,{c:st,n:16,e:.94,auf:1,sh:[.78,1.16]});GL=0;dreh(KR.map(([y,a,b])=>[y,a-.55,b-.55]),{c:nacht,n:16,e:.94,auf:1});GL=1;dreh([[3.5,7.6,7.2],[4.6,7.85,7.45]],{c:gold,n:16,e:.94,auf:1});dreh([[4.6,7.85,7.45],[4.6,6.8,6.4]],{c:gold2,n:16,e:.94,auf:1});
    dreh([[-3,.9,.9,6.2],[0,.8,.9,6.7],[3.6,.6,.8,7.3]],{c:hell,n:5});for(const s of S2)for(const[y,a]of[[-.2,.62],[1.8,.6]])kug(Math.cos(a)*(6.9+y*.2),y,s*Math.sin(a)*6.9,.5,.5,.5,gold,{n:5,m:3})});
   // Wolfspelz auf den Schultern
   K=CH;GL=0;const n=fein<1?8:11;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const a=.95+i/(n-1)*4.38+r*.2,c=Math.cos(a),d=Math.sin(a);orte([c*(6.4-r*1.2)-.6,10.4+r*1.4,d*(9.4-r*2.2)],W.rot(-a,.55-r*.2,0),()=>dreh([[-5,.1,.1,1.7],[-1.2,1.9,2.7,.6],[2,1.2,1.8,-.3]],{c:(i+r)%2?'#4b4650':'#77707c',n:5,auf:1,sh:[.7,1.15]}))}}
  // Langschwert: breite Klinge, dunkle Hohlkehle mit Glutrune, gebogene Parierstange
  K=WPN;GL=0;dreh([[-7,1.25],[2,1.35]],{c:leder,n:8});for(const y of[-5,-2.6,-.2])dreh([[y,1.6],[y+.8,1.6]],{c:gold2,n:8});GL=1;kug(0,-8.6,0,2.3,2.2,2.3,gold,{n:10,m:6});rohr([[-8.6,4.8,0],[-5.4,2.8,0],[0,2.4,0],[5.4,2.8,0],[8.6,4.8,0]],[1.7,1.15,1.6,1.15,1.7],gold,7);kug(0,2.6,0,2.4,1.9,2,gold2,{n:9,m:4});
  const kl=C.wg?Q.mixh('#dfe8f4',C.wg,.4):'#dfe8f4';dreh([[3.4,3.5,1.05],[10,3.1,1],[30,2.7,.8],[35,2.2,.6],[40.5,.05,.05]],{c:kl,n:4,sh:[.86,1.15]});GL=2;for(const s of[-1,1])orte([0,0,s*.98],null,()=>{teil++;const c=farb(Q.col(glut),C.wg?1.8:1),P=[[-.62,5.4,0],[.62,5.4,0],[.45,25,-s*.16],[0,27,-s*.2],[-.45,25,-s*.16]];for(let i=1;i<4;i++)dr(P[0],P[i],P[i+1],c,c,c,[0,12,-s*9])});
  // Drachenschild: gewoelbt, Goldrand, weisses Kreuz
  K=SHD;{const n=fein<1?6:8,br=t=>t<.42?8.2*(1-.05*Math.pow(1-t/.42,2)):8.2*Math.pow(Math.max(0,1-Math.pow((t-.42)/.58,1.7)),.75),Y=t=>mix(9.6,-13,t),z=(x)=>2.2-x*x*.042,P=(t,u,d)=>{const x=br(t)*u;return[x,Y(t)+(t<.01?1.6*(1-u*u):0),z(x)+d]},fl=(T0,T1,U0,U1,d,c,m)=>{teil++;const k=Q.col(c);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const t=mix(T0,T1,j/m),q=mix(T0,T1,(j+1)/m),u=mix(U0,U1,i/n),v=mix(U0,U1,(i+1)/n),f=mix(1.1,.84,t),g=mix(1.1,.84,q);dr(P(t,u,d),P(t,v,d),P(q,v,d),farb(k,f),farb(k,f),farb(k,g),d<0?[0,0,9]:[0,0,-30]);dr(P(t,u,d),P(q,v,d),P(q,u,d),farb(k,f),farb(k,g),farb(k,g),d<0?[0,0,9]:[0,0,-30])}};
   GL=.35;fl(0,1,-1,1,0,rot,8);GL=0;fl(0,1,-1,1,-1.2,leder,6);fl(.03,.93,-.17,.17,.35,weiss,6);GL=0;fl(.26,.42,-.92,.92,.35,weiss,1);GL=1;const ra=[];for(let i=0;i<=12;i++)ra.push(P(i/12,-1,-.3));for(let i=11;i>=0;i--)ra.push(P(i/12,1,-.3));for(const u of[.5,0,-.5,-1])ra.push(P(0,u,-.3));rohr(ra,1.05,gold,6);kug(0,2,3.1,2.5,2.5,1.5,gold,{n:10,m:5})}
  umhang(cape,innen,gold2);};
 // ---------------------------------------------------------- EXTRAS DER ENTWICKLUNGEN (Krone, Heiligenschein, Flammen, Augen, Hoerner, Fluegel, Stacheln, Pelz, Bannkreis, Kugeln)
 // Kommen bei jedem neuen Helden von selbst dazu. Masse in D[ci].zier, jede Angabe weglassbar; D[ci].zier=false = der Held baut alles selbst
 //  kr [y,rx,rz] Kronenreif am Kopf | hs y des Heiligenscheins | ho [x,y,z] Ansatz der Hoerner | au [x,y,z] Augen | fl [x,y] Flammen am Kopf | st [y,r] Stacheln auf der Schulter (Armknochen) | pe [y,rx,rz,x] Pelzkragen an der Brust | rue [x,y,z] Fluegelwurzel
 function zier(ci,C){const B=D[ci],V=B.zier||{};if(B.zier===false)return;const gl=C.glow||'#ffe080',tau=6.28318,heiss=(h,f)=>Q.hot(h,f||1.5),kr=V.kr||[B.kh*.62,6.4,6],au=V.au||[7,B.kh*.35,2.6],fl=V.fl||[-.5,B.kh*.66];K=HD;
  const tropfen=(x,y,z,h,r,c)=>{GL=2;dreh([[y,r*.55,r*.55,x,z],[y+h*.28,r,r,x-.2,z],[y+h*.62,r*.6,r*.6,x-h*.1,z],[y+h,.05,.05,x-h*.3,z]],{c,n:7,sh:[1,1]})};
  if(C.mark==='crown'){GL=1;dreh([[kr[0]-1.1,kr[1],kr[2]],[kr[0]+1.1,kr[1]+.35,kr[2]+.35]],{c:'#f2c040',n:14,auf:1});dreh([[kr[0]+1.1,kr[1]-.5,kr[2]-.5],[kr[0]-1,kr[1]-.8,kr[2]-.8]],{c:'#a8701e',n:14,auf:1});for(let i=0;i<6;i++){const a=i/6*tau,c=Math.cos(a),d=Math.sin(a);GL=1;rohr([[c*(kr[1]+.1),kr[0]+.4,d*(kr[2]+.1)],[c*(kr[1]+.8),kr[0]+(i%2?4:5.6),d*(kr[2]+.8)]],[1.35,.12],'#f2c040',5);GL=2;kug(c*(kr[1]+.5),kr[0]-.1,d*(kr[2]+.5),.8,.8,.8,heiss(gl),{n:6,m:4})}}
  if(C.mark==='halo'){GL=2;const y=V.hs||B.kh+4.5,P=[];for(let i=0;i<=20;i++){const a=i/20*tau;P.push([Math.cos(a)*7.2-.8,y+Math.cos(a)*1.1,Math.sin(a)*7.2])}rohr(P,.85,heiss(gl,1.6),6)}
  if(C.mark==='flames'){for(const[x,z,h,r]of[[0,0,9,2.5],[-3,-2.6,6.6,1.9],[-3,2.6,6.6,1.9],[2.6,0,5,1.5]])tropfen(fl[0]+x,fl[1],z,h,r,heiss(x?gl:'#fff0a0',1.5));for(const b of[UAR,UAL]){K=b;orte([0,V.st?V.st[0]:-3,0],[[1,0,0],[0,-1,0],[0,0,-1]],()=>{tropfen(0,-1,0,7.5,2,heiss('#fff0a0'));tropfen(-2.8,-1,0,5.2,1.6,heiss(gl));tropfen(2.6,-1,0,4.6,1.4,heiss(gl))})}K=HD}
  if(C.mark==='eyes'){GL=2;for(const s of[-1,1])rohr([[au[0],au[1],s*au[2]],[au[0]-1.6,au[1]+.6,s*(au[2]+3.4)],[au[0]-7,au[1]+2,s*(au[2]+6.4)]],[1.05,.8,.06],heiss(gl,1.9),5)}
  if(C.horns){GL=.4;const h=V.ho||[0,B.kh*.6,5],c=Q.col(C.horns);for(const s of[-1,1])rohr([[h[0],h[1],s*(h[2]-1)],[h[0]-1,h[1]+2,s*(h[2]+3.4)],[h[0]-.4,h[1]+6.4,s*(h[2]+6)],[h[0]+2.4,h[1]+11.5,s*(h[2]+5.6)]],[2.1,1.8,1.15,.08],c,8)}
  if(C.spikes){GL=.5;const st=V.st||[-3.4,5];for(const b of[UAR,UAL]){K=b;for(const[x,h]of[[-.52,.8],[0,1],[.52,.8]])rohr([[x*st[1],st[0]+1.2,0],[x*st[1]*1.5,st[0]-5.6*h,0]],[1.7,.08],'#d8d0c0',6)}}
  if(C.fur&&V.pe!==0){K=CH;GL=0;const q=V.pe||[B.sh[0]+1.2,B.sh[1]*.72,B.sh[1]*1.02,-.6],a='#8a6a48',b='#6a4a30',n=fein<1?9:13;for(let i=0;i<n;i++){const t=i/n*tau,c=Math.cos(t),d=Math.sin(t),r=i%2?2.7:2.2;orte([c*q[1]+q[3],q[0],d*q[2]],rot(-t,.5,0),()=>dreh([[-4.6,.1,.1,1.4],[-1.4,r*.9,r*1.15,.5],[1.2,r,r*1.2],[2.6,r*.5,r*.6,-.6]],{c:i%2?a:b,n:6,sh:[.8,1.12]}))}}
  if(C.wings)for(const[b,sg]of[[ZUS+6,1],[ZUS+7,-1]]){K=b;GL=.25;const hell=Q.mixh(gl,'#ffffff',.55),tief=Q.mixh(gl,'#ffffff',.2);rohr([[0,-1,0],[-3.4,8,0],[-3,17,0],[1,25,0]],[2,1.8,1.4,.5],hell,7);for(const[m,c,g,o]of[[7,hell,1,.5],[6,tief,.62,-.55]])for(let i=0;i<m;i++){const u=i/(m-1),y=2+u*21,l=(13+9*Math.sin(u*2.6))*g,w=1.15-u*1.15;orte([-3+Math.abs(u-.45)*3,y,o*sg],[[0,0,1],[Math.cos(w*.9),Math.sin(1.35-w)*.9,0],[1,0,0]].map(nrm),()=>dreh([[0,.5,1.5],[l*.55,.45,2.3],[l*.86,.35,1.8],[l,.1,.1]],{c,n:6,sh:[.8,1.1]}))}}
  if(C.sigil){K=GND;GL=2;const c=heiss(C.sigil,1.6);for(const[a,b]of[[11.4,12.4],[16.4,17.6]]){teil++;for(let i=0;i<24;i++){const t=i/24*tau,u=(i+1)/24*tau,p=(w,r)=>[Math.cos(w)*r,.9,Math.sin(w)*r];dr(p(t,a),p(u,a),p(u,b),c,c,c,[0,-9,0]);dr(p(t,a),p(u,b),p(t,b),c,c,c,[0,-9,0])}}}
  if(C.orbs){K=ORB;GL=2;for(let i=0;i<3;i++)kug(Math.cos(i*2.094)*(B.sh[1]+8),0,Math.sin(i*2.094)*(B.sh[1]+8),2.2,2.2,2.2,heiss(C.orbs,1.8),{n:8,m:5})}}
 const neu=ci=>{H3D.NEU[ci]={bau(C,q){T=Q.T;fein=q?1:.46;neuM();W.GREC={au:[],br:0};FIG[ci](C);zier(ci,C);const gf=typeof GEF!=='undefined'&&GEF;if(gf)gf.bau(ci,C,W);W.GREC=null;const g=fertig();if(gf)gf.mitte(g);return g},pose:pose(ci),stoff}};
 if(!/[?&]fig=alt/.test(location.search))neu(0);                      // ?fig=alt = alte Figuren zum Vergleichen
 // ---------------------------------------------------------- BAUKASTEN fuer weitere Helden (helden3d_a.js, helden3d_b.js)
 // Ein Held = W.D[ci] (Masse), W.BEW[ci] (Bewegungen), W.FIG[ci] (Figur), dann W.neu(ci). W.K = Knochen, W.GL = Glanz fuer die folgenden Bauteile
 const W={BRR,BRL,MUN,KOA,KOB,bb:sg=>sg>0?BRR:BRL,GREC:null,brau(sg,f){const k0=K;K=sg>0?BRR:BRL;if(W.GREC)W.GREC.br=1;f();K=k0},   // brau: Teile einer Braue an ihren Knochen (Ausdruck, helden3d_gefuehl.js)
  HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,CAP,CRE,TAB,GND,ORB,ZUS,CR,CC,
  get K(){return K},set K(v){K=v},get GL(){return GL},set GL(v){GL=v},get fein(){return fein},get T(){return T},neuesTeil(){teil++},
  Q,add,sub,mul,dot,crs,len,nrm,quer,mix,klemm,ap,mm,rot,EINS,orte,tx,ecke,dr,farb,dreh,kug,rohr,umhang,busch,
  flach,hol,mi,auf,ab,weich,gerade,spur,OFS,ik,federn,schritt,D,BEW,FIG,
  // Bauen in Stuecken (evo3d.js): stand(o) setzt den Bauzustand o ein und gibt den alten zurueck, so kann zwischendurch etwas anderes gebaut werden
  stand(o){const a={M,K,GL,X0,teil,fein,GREC:W.GREC};if(o){T=Q.T;({M,K,GL,X0,teil,fein}=o);W.GREC=o.GREC}return a},leer(q){return{M:{p:[],n:[],c:[],gn:[],gl:[],i:[],w:[],fest:[],teil:[]},K:0,GL:0,X0:null,teil:0,fein:q?1:.46,GREC:{au:[],br:0}}},fertig,zier,
  form(f,q,T3){if(T3)T=Q.T=T3;if(!T)T=Q.T;const a=fein;fein=q?1:.46;neuM();try{f();return fertig()}finally{fein=a}},   // festes Ding ohne Knochen (Geschoss, Fels ...) mit denselben Werkzeugen bauen
  neu(ci){if(!/[?&]fig=alt/.test(location.search))neu(ci)}};
 return{D,BEW,FIG,W}})();
