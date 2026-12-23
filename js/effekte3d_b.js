// Fallen Thrones - EFFEKTE IN 3D fuer die Helden 6 bis 11. Nur Bild, nie Spielregel. Anschluss an effekte3d.js (FX3)
// =====================================================================================
// Alles liegt in wenigen festen Netzen: FORM = je Form ein Netz mit vielen Kopien (Splitter, Federn, Blaetter, Dornen, Blitze, Kugeln, Sicheln, Felsen),
// BILD = Zeichen am Boden (Siegel, Wurzeln, Risse, Wind, Sturm), HOSE = Wirbelstuerme. zeig() und mal() gelten genau fuer ein Bild, flocke() lebt von allein weiter.
// Ausgeloest wird nur aus dem, was auch der Online-Gast hat: Geschosse (t,x,y,vx,vy,age,r,col,o) und die Bewegung der Figur. Gemerkt wird nur in f (FX3.merk), nie am Geschoss.
const FX3B=(()=>{
 if(typeof FX3==='undefined'||!FX3.an||typeof H3B==='undefined'||!H3B)return null;
 const{ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,TAU=Math.PI*2,kl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const zu=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};   // fester Zufall: gleiche Zahl, gleiches Ergebnis
 // ---------------------------------------------------------- FORMEN. y = Laengsachse. w: 0 nimmt die Farbe der Kopie, 1 bleibt weiss, -1 behaelt die eigene Farbe
 let B=null;const LI=nrm([.45,.75,.5]);
 const tri=(a,b,c,h=1,w=0)=>{let n=nrm(crs(sub(b,a),sub(c,a)));if(B.m&&dot(n,sub([(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3,(a[2]+b[2]+c[2])/3],B.m))<0){const t=b;b=c;c=t;n=n.map(v=>-v)}const f=h*(.74+.36*Math.max(0,dot(n,LI)));for(const v of[a,b,c]){B.p.push(...v);B.c.push(f,f,f);B.w.push(w)}},quad=(a,b,c,d,h,w)=>{tri(a,b,c,h,w);tri(a,c,d,h,w)};
 // Dunkle Huelle: dieselbe Form etwas groesser und umgestuelpt, das gibt die Kontur
 const huelle=(d,mi=[0,0,0])=>{const n=B.p.length/9,P=B.p.slice(),M=new Map(),k=i=>P.slice(i*3,i*3+3).map(v=>Math.round(v*200)).join();for(let i=0;i<n;i++){const a=P.slice(i*9,i*9+3),b=P.slice(i*9+3,i*9+6),c=P.slice(i*9+6,i*9+9),N=crs(sub(b,a),sub(c,a));for(let j=0;j<3;j++){const q=k(i*3+j),g=M.get(q)||[0,0,0];M.set(q,[g[0]+N[0],g[1]+N[1],g[2]+N[2]])}}
  for(let i=0;i<n;i++)for(const j of[0,2,1]){const e=i*3+j,g=nrm(M.get(k(e)));B.p.push(P[e*3]+g[0]*d,P[e*3+1]+g[1]*d,P[e*3+2]+g[2]*d);B.c.push(.012,.012,.03);B.w.push(-1)}};
 const spindel=(R,n,o={})=>{for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const p=(r,i)=>{const t=(i+(o.dreh||0)*r[0])/n*TAU;return[Math.cos(t)*r[1]+(r[2]||0),r[0],Math.sin(t)*r[1]+(r[3]||0)]};B.m=[(R[j][2]||0),(R[j][0]+R[j+1][0])/2,(R[j][3]||0)];const a=p(R[j],i),b=p(R[j],i+1),c=p(R[j+1],i+1),d=p(R[j+1],i),h=(o.h?o.h(j,i):1),w=o.w?o.w(j,i):0;if(R[j][1]>.001)tri(a,b,c,h,w);if(R[j+1][1]>.001)tri(a,c,d,h,w)}B.m=null};
 const FM={
  kristall:{n:70,f(){spindel([[-.5,0],[-.1,.2],[.2,.17],[1,0]],5,{h:(j,i)=>i%2?1.25:.8,w:(j,i)=>i===1&&j===1?.8:0});huelle(.07)}},
  feder:{n:60,f(){const P=[[-.62,.02],[-.4,.1],[-.1,.2],[.3,.2],[.62,.12],[.86,0]];for(const s of[-1,1])for(let j=0;j<P.length-1;j++)for(const z of[-1,1]){B.m=[s*.05,0,-z];const a=[0,P[j][0],z*.05],b=[0,P[j+1][0],z*.05],c=[s*P[j+1][1],P[j+1][0]-.07,0],d=[s*P[j][1],P[j][0]-.07,0];quad(a,b,c,d,j%2?1.15:.92,j%2?.75:.45)}B.m=null;huelle(.05)}},
  blatt:{n:70,f(){const P=[[-.6,.02],[-.2,.24],[.15,.26],[.5,.14],[.8,0]];for(const s of[-1,1])for(let j=0;j<P.length-1;j++)for(const z of[-1,1]){B.m=[s*.05,0,-z*5];quad([0,P[j][0],z*.03],[0,P[j+1][0],z*.03],[s*P[j+1][1],P[j+1][0],.1],[s*P[j][1],P[j][0],.1],s>0?1.2:.78)}B.m=null;huelle(.045)}},
  dorn:{n:90,f(){spindel([[0,.26,0],[.22,.2,.03],[.45,.15,.1],[.7,.09,.22],[.88,.045,.35],[1,0,.48]],6,{h:(j,i)=>(.62+j*.12)*(i%2?1.12:.9)});huelle(.04)}},
  stab:{n:210,f(){spindel([[0,.5],[1,.5]],4,{w:()=>1});for(let i=0;i<B.c.length;i++)B.c[i]=1}},
  stabh:{n:190,f(){spindel([[-.02,1],[1.02,1]],4,{});const n=B.p.length/9;for(let i=0;i<n;i++){const q=B.p.slice(i*9+3,i*9+6);for(let j=0;j<3;j++){B.p[i*9+3+j]=B.p[i*9+6+j];B.p[i*9+6+j]=q[j]}}for(let i=0;i<B.c.length;i++)B.c[i]=1}},
  kugel:{n:110,q:1,f(q){const n=q?12:8,m=q?8:6,R=[];for(let j=0;j<=m;j++){const t=-1.5708+j/m*Math.PI;R.push([Math.sin(t),Math.max(0,Math.cos(t))*(j===0||j===m?0:1)])}spindel(R,n,{h:j=>mix(.7,1.16,j/m)});huelle(.1)}},
  blase:{n:40,f(q){const n=q?12:8,m=q?8:6,R=[];for(let j=0;j<=m;j++){const t=-1.5708+j/m*Math.PI;R.push([Math.sin(t),Math.max(0,Math.cos(t))*(j===0||j===m?0:1)])}spindel(R,n,{w:()=>0});for(let i=0;i<B.c.length;i++)B.c[i]=1}},   // ohne Kontur, gleichmaessig hell: leuchtende Kerne
  mond:{n:26,f(q){const n=q?18:12,P=t=>{const a=t*1.72,w=.5*Math.pow(1-Math.abs(t)**2.4,.8)+.004,o=[Math.sin(a),Math.cos(a)],i=[o[0]*(1-w),o[1]*(1-w)-.02],m=[mix(i[0],o[0],.62),mix(i[1],o[1],.62)];return{o:[o[0],o[1],0],i:[i[0],i[1],0],m:z=>[m[0],m[1],z*.13*w*2]}};for(let j=0;j<n;j++){const a=P(-1+2*j/n),b=P(-1+2*(j+1)/n);for(const z of[-1,1]){B.m=[(a.m(0)[0]+b.m(0)[0])/2,(a.m(0)[1]+b.m(0)[1])/2,-z*3];quad(a.m(z),b.m(z),b.o,a.o,1.2,.82);quad(a.i,b.i,b.m(z),a.m(z),.95)}}B.m=null;huelle(.05)}},
  // Haufenwolke: mehrere Ballen in einer gemeinsamen Kontur, unten dunkel und flach, oben hell
  wolke:{n:30,q:1,f(q){const n=q?9:6,m=q?6:4;for(const[x,y,z,r]of q?[[0,.16,0,.62],[-.62,-.02,.08,.44],[.6,0,-.06,.47],[.2,.42,-.1,.42],[-.26,.36,.12,.38],[.08,-.02,.44,.42]]:[[0,.2,0,.66],[-.6,0,.06,.46],[.6,0,-.04,.48],[.1,.1,.4,.44]]){const R=[];for(let j=0;j<=m;j++){const t=-1.5708+j/m*Math.PI,h=Math.sin(t)*r;R.push([y+(h<-r*.45?-r*.45+(h+r*.45)*.3:h),j===0||j===m?0:Math.cos(t)*r,x,z])}spindel(R,n,{h:(j,i)=>{const u=kl((y+Math.sin(-1.5708+(j+.5)/m*Math.PI)*r+.4)/1.2,0,1);return mix(.6,2.5,u*u*u)}})}huelle(.055)}},
  fels:{n:60,f(){spindel([[-.1,.4],[.3,.34,.02],[.62,.2,.06],[1,0,.1]],5,{h:(j,i)=>[.72,1.18,.9,1.05,.8][i]*(.85+j*.14)});huelle(.05)}},
  ring:{n:24,f(q){const n=q?20:12,m=5;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=(i,j)=>{const a=i/n*TAU,b=j/m*TAU,r=1+Math.cos(b)*.09;return[Math.cos(a)*r,Math.sin(b)*.09,Math.sin(a)*r]};const a=(i+.5)/n*TAU;B.m=[Math.cos(a),0,Math.sin(a)];quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),1,j===1||j===2?.7:0)}B.m=null}}};
 const VS='attribute float wei;varying vec3 vC;void main(){vec3 k=vec3(1.);\n#ifdef USE_INSTANCING_COLOR\nk=instanceColor;\n#endif\nvC=wei<0.?color:mix(color*k,vec3(1.),wei);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
  FS='varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);\n#include <colorspace_fragment>\n}';
 // Zeichen am Boden. uK = Zeit 0..1 oder frei, uA = Deckkraft
 const BV='uniform float uW;varying vec2 vP;void main(){vP=position.xy;float c=cos(uW),s=sin(uW);vP=vec2(vP.x*c-vP.y*s,vP.x*s+vP.y*c);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  BF=`uniform float uT;uniform float uK;uniform float uA;uniform vec3 c0;uniform vec3 c1;varying vec2 vP;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
  float li(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  void main(){float r=length(vP),w=atan(vP.y,vP.x),a=0.;vec3 c=c0;if(r>1.)discard;
   if(uT<.5){float s=9.;for(int i=0;i<6;i++){float t=float(i)*1.0472;vec2 A=vec2(cos(t),sin(t))*.78,E=vec2(cos(t+2.0944),sin(t+2.0944))*.78;s=min(s,li(vP,A,E));}   // Siegel: Stern im Doppelring mit Runen
     float g=min(abs(r-.94),abs(r-.8)),ru=step(.83,r)*step(r,.91)*step(.45,fract(w*3.8197))*step(.35,h(vec2(floor(w*3.8197),3.)));float L=max(max(step(g,.022),step(s,.026)),ru);float off=step(r,uK*1.05);a=L*off;c=mix(c0,c1,step(.5,L)*step(s,.012)+step(g,.009));if(L<.5){a=(.2+.16*step(r,.3+.1*sin(uK*20.)))*off;c=c0;}float ko=max(step(g,.04),step(s,.045));if(L<.5&&ko>.5){a=.75*off;c=c1*.12;}}
   else if(uT<1.5){float q=w*1.273,i=floor(q+.5),x=(q-i)*r*.785+.09*sin(r*9.+i*2.)+.05*sin(r*21.+i),d=.075*(1.-r*.8)+.012,v=abs(x);float zw=abs(abs(x)-.13*smoothstep(.45,1.,r)*step(.4,h(vec2(i,1.))));v=min(v,zw+.01);float o=step(r,uK);a=step(v,d+.028)*o;c=v<d*.45?c0*1.35:v<d?c0:vec3(.03,.02,.03);if(a<.5){a=.34*o*(1.-r*.4);c=c1;}}   // Wurzeln
   else if(uT<2.5){float q=w*1.1141+.4,i=floor(q+.5),j=n(vec2(r*7.,i*5.))-.5,x=abs((q-i)*r*.9+j*.2),d=.07*(1.-r)+.008;float o=step(r,uK*1.02),e=step(x,d);a=e*o;c=x<d*.45?c1:c0*.16;if(e<.5&&r<.3*uK+.06*n(vP*9.)){a=.8;c=c0*.2;}}   // Risse
   else if(uT<3.5){float t=fract(w/6.2832*3.+r*1.7-uK*3.),b=step(t,.34*(1.-r*.6))*step(.12,r);a=b*(1.-r)*1.5;c=t<.1?c1:c0;}   // Windspirale
   else if(uT<4.5){float R=.62+.3*n(vec2(cos(w),sin(w))*2.6+uK*0.);a=step(r,R*uK);c=r>R*uK-.07?c0*.35:c0;if(length(vP-vec2(-.15,.2))<.16)c=mix(c0,c1,.6);}   // Pfuetze
   else if(uT<5.5){float s=n(vP*3.+uK*4.)+.5*n(vP*7.-uK*5.);a=(.34+.22*step(.8,s))*smoothstep(1.,.93,r);c=c0;if(r>.955){a=.9;c=c1;}}   // Sturmschatten
   else if(uT>6.5){a=.2;if(r<uK)a=.4;if(r>.955)a=.95;}   // Warnkreis: fuellt sich bis zum Einschlag, rot vom Gegner, blau vom eigenen Team
   else{float b=abs(r-uK);a=step(b,.05*(1.-uK)+.015);c=c1;if(b>.03*(1.-uK)+.006)c=c0;}   // einfacher Ring
   a*=uA;if(a<.01)discard;gl_FragColor=vec4(c,a);
   #include <colorspace_fragment>
  }`;
 // Wirbelsturm: Trichter aus laufenden Baendern mit dunkler Kante
 const HV='uniform float uK;varying vec2 vU;void main(){vU=uv;float v=uv.y,a=uv.x*6.28318,r=mix(.3,1.,pow(v,.85))*(1.+.05*sin(v*9.+uK*9.));vec2 m=vec2(sin(uK*5.+v*3.2),cos(uK*4.3+v*2.6))*.16*v;gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r+m.x,v,sin(a)*r+m.y,1.);}',
  HF=`uniform float uK;uniform float uA;uniform vec3 c0;uniform vec3 c1;varying vec2 vU;void main(){float v=vU.y,t=fract(vU.x*2.+v*2.1-uK*3.6),u=fract(vU.x*3.-v*1.3-uK*2.7+.4);float b=step(t,.5),e=step(u,.2);if(b+e<.5||v>.97)discard;vec3 c=t<.05||t>.45&&t<.5?vec3(.05,.1,.16):t<.2?c1:c0;if(b<.5)c=c1;if(!gl_FrontFacing)c*=.62;float a=uA*(b>.5?.92:.7)*smoothstep(1.,.86,v+.1*step(.5,t));if(a<.03)discard;gl_FragColor=vec4(c,a);
   #include <colorspace_fragment>
  }`;
 const uhr=()=>FX3.W.bt?FX3.W.bt():tick;   // Bilduhr: laeuft in der Zeitlupe nach dem letzten K.o. langsamer
 let RR=null,N=null,T=null,sc=null,lt=-1;const FL=[],LEB=new Map(),ENDE={},ND=20,NW=5,NFL=170,BI=[],HO=[];let nb=0,nh=0;
 function netze(T3,s,q){if(N)weg();T=T3;sc=s;s.onBeforeRender=r=>{RR=r};N={F:{},B:[],H:[]};const mat=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,vertexColors:true});
  for(const k in FM){const F=FM[k];B={p:[],c:[],w:[],m:null};F.f(q);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));g.setAttribute('wei',new T.Float32BufferAttribute(B.w,1));B=null;
   const o=new T.InstancedMesh(g,mat,F.n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.setColorAt(0,new T.Color());o.count=0;o.visible=false;o.renderOrder=k==='stabh'?3.9:k==='stab'?4:2.1;sc.add(o);N.F[k]={o,L:F.L=F.L||[],max:F.n}}
  const C=()=>({value:new T.Color()});
  const bg=new T.BufferGeometry();{const p=[],id=[0,2,1,2,3,1],e=[[-1,1],[1,1],[-1,-1],[1,-1]];for(const i of id)p.push(e[i][0],e[i][1],0);bg.setAttribute('position',new T.Float32BufferAttribute(p,3))}
  for(let i=0;i<ND;i++){const m=new T.Mesh(bg,new T.ShaderMaterial({vertexShader:BV,fragmentShader:BF,uniforms:{uT:{value:0},uK:{value:0},uA:{value:1},uW:{value:0},c0:C(),c1:C()},transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));m.rotation.x=-Math.PI/2;m.frustumCulled=false;m.visible=false;m.renderOrder=1.8;sc.add(m);N.B.push(m)}
  const hgeo=new T.CylinderGeometry(1,1,1,q?28:16,q?14:8,true);for(let i=0;i<NW;i++){const m=new T.Mesh(hgeo,new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,uniforms:{uK:{value:0},uA:{value:1},c0:C(),c1:C()},transparent:true,depthWrite:true,side:T.DoubleSide}));m.frustumCulled=false;m.visible=false;m.renderOrder=3.2;sc.add(m);N.H.push(m)}}
 function weg(){if(!N)return;const G=new Set(),M=new Set(),a=[...Object.values(N.F).map(f=>f.o),...N.B,...N.H];for(const o of a){o.parent&&o.parent.remove(o);G.add(o.geometry);M.add(o.material);if(o.dispose)o.dispose()}for(const g of G)g.dispose();for(const m of M)m.dispose();N=RR=null;FL.length=0;LEB.clear();for(const k in FM)if(FM[k].L)FM[k].L.length=0;BI.length=HO.length=0;lt=-1}
 // ---------------------------------------------------------- ZEICHNEN FUER EIN BILD
 // Form zeigen: Ort, Richtung der Laengsachse, Querrichtung (ungefaehr), Groesse [quer, lang, dick], Farbe
 const zeig=(k,x,y,z,Y,X,sx,sy,sz,c)=>{const L=FM[k].L=FM[k].L||[];if(L.length<FM[k].n)L.push([x,y,z,Y,X,sx,sy,sz,c])};
 // Zeichen am Boden: art 0 Siegel, 1 Wurzeln, 2 Risse, 3 Wind, 4 Pfuetze, 5 Sturm, 6 Ring
 const mal=(art,x,y,z,r,k,a,c0,c1,w=0)=>{if(BI.length<ND&&a>.01)BI.push([art,x,y,z,r,k,a,c0,c1,w])};
 // Warnkreis wie auf der alten Tafel: rot = Gegner, blau = eigenes Team. u = 0..1 bis zum Einschlag
 const feind=p=>{const ich=Wv.P[mySlot()],o=Wv.P[p.o];return!ich||!o||!arFriend(ich,o)},warnt=(p,x,y,z,r,u)=>{const c=feind(p)?'#ff3048':'#49b4ff';mal(7,x,y,z,r,kl(u,0,1),1,c,c)};
 const hose=(x,y,z,r,h,k,a,c0,c1)=>{if(HO.length<NW&&a>.01)HO.push([x,y,z,r,h,k,a,c0,c1])};
 // Lebt von allein: g Schwerkraft, d Bremse, l Dauer, s Groesse, w Drehung je Schritt, boden = bleibt liegen, richt = zeigt in Flugrichtung
 const flocke=(k,x,y,z,o)=>{if(FL.length>=NFL)FL.shift();const f=Object.assign({k,x,y,z,vx:0,vy:0,vz:0,g:.1,d:.97,l:30,s:3,c:'#ffffff',a:rn(0,6),b:rn(0,6),w:rn(-.2,.2),t:0,sy:1,sx:1},o);f.s*=.3+.7*FX3.W.gr;FL.push(f)};
 const streu=(k,x,y,z,n,v,o={})=>{for(let i=0;i<kn(n);i++){const a=o.a!==undefined?o.a+rn(-1,1)*(o.weit??.6):rn(0,TAU),q=v*rn(.4,1.1);flocke(k,x,y,z,Object.assign({},o,{vx:Math.cos(a)*q,vz:Math.sin(a)*q,vy:(o.vy??1)*rn(.4,1.1),s:(o.s||3)*rn(.7,1.25),l:(o.l||30)*rn(.7,1.2),c:Array.isArray(o.c)?o.c[i%o.c.length]:o.c||'#ffffff',a:rn(0,6)}))}};
 // Blitz zwischen zwei Punkten: gezackt, springt alle zwei Schritte um. b Dicke, w Ausschlag
 const blitz=(A,E,b,w,c,n=6,saat=0)=>{b*=FX3.W.gr;const d=sub(E,A),l=Math.hypot(...d)||1,u=nrm(d),q=nrm(Math.abs(u[1])<.9?crs(u,[0,1,0]):crs(u,[1,0,0])),r=crs(u,q),t0=(uhr()>>1)+saat*13;let v=A;for(let i=1;i<=n;i++){const t=i/n,f=i===n?0:Math.sin(t*3.1416)**.5,a=(zu(t0+i*3.7)-.5)*2*w*f,e=(zu(t0*1.7+i*5.1)-.5)*2*w*f,p=[0,1,2].map(j=>A[j]+d[j]*t+q[j]*a+r[j]*e),D=sub(p,v),L=Math.hypot(...D)||.01;const Y=D.map(x=>x/L);zeig('stabh',v[0],v[1],v[2],Y,q,b,L,b,c);zeig('stab',v[0],v[1],v[2],Y,q,b*.95,L,b*.95,'#ffffff');v=p}};
 // Wie blitz, aber entlang fester Punkte und nach vorn duenner (d = Rest der Dicke am Ende). weg3 = gezackter Weg von A nach E, saat = welcher
 const zackig=(L,b,c,d=.35)=>{b*=FX3.W.gr;for(let i=1;i<L.length;i++){const v=L[i-1],D=sub(L[i],v),l=Math.hypot(...D)||.01,Y=D.map(x=>x/l),q=Math.abs(Y[1])<.9?[0,1,0]:[1,0,0],w=b*mix(1,d,(i-1)/(L.length-1));zeig('stabh',v[0],v[1],v[2],Y,q,w,l,w,c);zeig('stab',v[0],v[1],v[2],Y,q,w*.95,l,w*.95,'#ffffff')}};
 const weg3=(A,E,n,w,saat=0)=>{const d=sub(E,A),u=nrm(d),q=nrm(Math.abs(u[1])<.9?crs(u,[0,1,0]):crs(u,[1,0,0])),r=crs(u,q),L=[A];for(let i=1;i<=n;i++){const t=i/n,f=i===n?0:(i%2?1:-1)*(.45+.55*zu(saat*1.7+i*3.7)),e=i===n?0:(zu(saat*2.3+i*5.1)-.5);L.push([0,1,2].map(j=>A[j]+d[j]*t+q[j]*f*w*.6+r[j]*e*w))}return L};
 // Jedes Geschoss meldet sich je Bild; verschwindet es, laeuft einmal ENDE[t](letzter Stand)
 const hier=(p,f,x,y,z)=>{let e=LEB.get(f);if(!e)LEB.set(f,e={t:p.t,f});e.x=x;e.y=y;e.z=z;e.vx=p.vx;e.vy=p.vy;e.age=p.age;e.o=p.o;e.tk=uhr();e.r=p.r;e.bild=bild};
 let bild=0;
 const einmal=(S,id,ok)=>{if(!ok||S['e'+id]===S.t0)return false;S['e'+id]=S.t0;return true};
 const richt=p=>{const z=p.vy*YS,l=Math.hypot(p.vx,z)||1;return[p.vx/l,0,z/l]},hoehe=(p,g)=>typeof p.z==='number'?p.z:g;
 function je(){if(!N)return;bild++;const n=lt<0||uhr()<lt?1:Math.min(4,uhr()-lt);lt=uhr();
  for(const[f,e]of LEB)if(e.bild<bild-1&&uhr()-e.tk>0){LEB.delete(f);if(uhr()-e.tk<14&&ENDE[e.t])FX3.gross(KLAR3.fremd(Wv&&Wv.P&&Wv.P[e.o]),()=>ENDE[e.t](e))}
  for(let i=FL.length-1;i>=0;i--){const b=FL[i];for(let j=0;j<n;j++){b.t++;if(b.da)continue;b.vy-=b.g;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.vx*=b.d;b.vz*=b.d;if(b.leicht)b.vy*=.9;b.a+=b.w;if(b.leicht){b.x+=Math.sin(b.t*.12+b.b)*.25;b.z+=Math.cos(b.t*.1+b.b)*.25}if(b.vy<0&&b.g>0){const g=hg(b.x,b.z)+.6;if(b.y<g){b.y=g;if(b.boden){b.da=1}else{b.vy*=-.3;b.vx*=.6;b.vz*=.6;b.w*=.6}}}}if(b.t>=b.l){FL.splice(i,1);continue}
   const u=b.t/b.l,s=b.s*(b.auf&&u<.15?u/.15:1)*(u>.7?(1-u)/.3:1);let Y,X;if(b.flach&&b.da){zeig(b.k,b.x,b.y,b.z,[0,1,0],[1,0,0],s*1.5,s*.12,s*1.5,b.c);continue}if(b.richt){const v=Math.hypot(b.vx,b.vy,b.vz)||1;Y=[b.vx/v,b.vy/v,b.vz/v];X=[Math.cos(b.a),.3,Math.sin(b.a)]}else{const c=Math.cos(b.a),d=Math.sin(b.a);Y=[c*Math.cos(b.b),d,c*Math.sin(b.b)];X=[-Math.sin(b.b),.4*c,Math.cos(b.b)]}
   zeig(b.k,b.x,b.y,b.z,Y,X,s*b.sx,s*b.sy,s*b.sx,b.c)}
  const M=je.M||(je.M=new T.Matrix4()),F=je.F||(je.F=new T.Color());for(const k in N.F){const{o,L}=N.F[k];o.count=L.length;o.visible=L.length>0;if(!L.length)continue;L.forEach((q,i)=>{const Y=q[3],d=dot(q[4],Y);let X=nrm(sub(q[4],[Y[0]*d,Y[1]*d,Y[2]*d]));if(X[0]!==X[0]||Math.abs(dot(X,Y))>.5)X=nrm(crs(Y,[.3,.5,.8]));const Z=crs(X,Y);M.set(X[0]*q[5],Y[0]*q[6],Z[0]*q[7],q[0],X[1]*q[5],Y[1]*q[6],Z[1]*q[7],q[1],X[2]*q[5],Y[2]*q[6],Z[2]*q[7],q[2],0,0,0,1);o.setMatrixAt(i,M);F.set(q[8]);o.setColorAt(i,F)});FX3.teil(o.instanceMatrix,L.length);FX3.teil(o.instanceColor,L.length);L.length=0}
  N.B.forEach((m,i)=>{const q=BI[i];m.visible=!!q;if(!q)return;const U=m.material.uniforms;m.position.set(q[1],q[2],q[3]);m.scale.setScalar(q[4]);U.uT.value=q[0];U.uK.value=q[5];U.uA.value=q[6];U.c0.value.set(q[7]);U.c1.value.set(q[8]);U.uW.value=q[9]});BI.length=0;
  N.H.forEach((m,i)=>{const q=HO[i];m.visible=!!q;if(!q)return;const U=m.material.uniforms;m.position.set(q[0],q[1],q[2]);m.scale.set(q[3],q[4],q[3]);U.uK.value=q[5];U.uA.value=q[6];U.c0.value.set(q[7]);U.c1.value.set(q[8])});HO.length=0}
 FX3.TEIL.push({netze,je,weg});
 // Netze schon im Ladebild anlegen, damit der erste Einsatz nicht ruckelt
 {const p0=FX3.proben;FX3.proben=(T3,s,q)=>{const r=p0(T3,s,q);for(const t of FX3.TEIL)if(t.an!==s){t.an=s;t.netze(T3,s,q)}return r}}
 const HELD=FX3.HELD,PROJ=FX3.PROJ,WEG=FX3.WEG,BOX=FX3.BOX,nurBoden=(p,b)=>({f:b.f,h:null}),nichts=()=>({f:0,h:null});

 // ============================================================ 6 LYRA: Blut. Kristallsplitter, Blutwirbel, Rote Mondsichel
 const ROT='#ff2445',ROTD='#5a0418',tropf=(x,y,z,n,v,o)=>streu('kugel',x,y,z,n,v,Object.assign({c:[ROT,'#c00c2c','#ff5a70'],s:1.5,g:.17,vy:1.6,l:46,boden:1,flach:1},o));
 HELD[6]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a);
  if(art==='light'&&m&&einmal(S,'sl',k>=m.s)){const x=S.nr%2?1:-1;bogen(0,o.x,g,o.z,{a:o.a,w:1.15,r0:7,r1:34,h:15,ki:8*x,st:2,d:x,l:11,c:ROT,c2:ROTD});bogen(0,o.x,g,o.z,{a:o.a,w:1.15,r0:7,r1:34,h:17,ki:-8*x,st:2,d:-x,l:12,c:'#ff6a80',c2:ROTD});spane(o.x+c*18,g+17,o.z+d*18,6,['#ffffff','#ff8a9a',ROT],3.4,{a:o.a,w:.6,h:.3})}
  if(art==='sturm'){const a=-uhr()*.74;if(uhr()%3===0)bogen(0,o.x,g,o.z,{a:a+(uhr()%6?3.14:0),w:1.5,r0:9,r1:27,h:13,ki:3,st:-2,d:-1,l:9,c:ROT,c2:ROTD});if(uhr()%2===0){const b=a+rn(0,6),r=20;flocke('kristall',o.x+Math.cos(b)*r,g+rn(8,22),o.z+Math.sin(b)*r,{vx:-Math.sin(b)*-2.2,vz:Math.cos(b)*-2.2,vy:rn(.2,1.2),g:.08,l:16,s:rn(2.4,4),c:ROT,richt:1})}if(uhr()%5===0)flocke('kugel',o.x+rn(-6,6),g+10,o.z+rn(-6,6),{vy:.4,g:.2,s:rn(2,3.4),c:'#b00a28',boden:1,flach:1,l:70});
   if(einmal(S,'wi',true))tropf(o.x,g+14,o.z,8,2.2)}
  if(art==='ult'&&m){if(k<m.s&&uhr()%2===0)for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(24,38);flocke('kristall',o.x+Math.cos(a)*r,g+rn(4,34),o.z+Math.sin(a)*r,{vx:-Math.cos(a)*r*.085,vz:-Math.sin(a)*r*.085,vy:.6,g:0,d:1,l:12,s:rn(2.6,4.4),c:ROT,richt:1})}
   if(einmal(S,'u1',k>=m.s-3))stern(o.x,g+52,o.z,30,ROT,12);if(einmal(S,'u2',k>=m.s+1)){for(const x of[-1,1])bogen(0,o.x,g,o.z,{a:o.a,w:1.4,r0:8,r1:46,h:14,ki:12*x,st:2,d:x,l:15,c:ROT,c2:ROTD});bogen(1,o.x,g+1.3,o.z,{w:3.1416,r0:6,r1:52,l:18,c:ROT,c2:'#ffb0b8'});tropf(o.x+c*10,g+16,o.z+d*10,14,3,{a:o.a,weit:1})}}
  if(art==='ko'&&einmal(S,'ko',uhr()-S.ko>=2))tropf(o.x,g+20,o.z,10,2);
  if(art==='sieg'&&uhr()%7===0)flocke('blatt',o.x+rn(-26,26),g+rn(50,64),o.z+rn(-22,22),{vy:-.3,g:.015,leicht:1,l:90,s:rn(3,4.4),c:rn(0,1)<.7?ROT:'#ff7a8c',boden:1})};
 WEG.a_splitter=true;PROJ.a_splitter=(p,f,g,z)=>{const v=richt(p),y=hoehe(p,g)+15,a=p.age*.5+(p.vy*31);hier(p,f,p.x,y,z);const e=kl(p.age/3,.3,1);zeig('kristall',p.x-v[0]*4,y,z-v[2]*4,v,[Math.cos(a)*-v[2],Math.sin(a),Math.cos(a)*v[0]],11*e,14*e,11*e,ROT);if(uhr()%3===(Math.abs(p.vy*50|0))%3&&f.m!==uhr()){f.m=uhr();flocke('kugel',p.x-v[0]*8,y,z-v[2]*8,{vy:.2,g:.12,s:rn(1,1.7),c:'#d01030',boden:1,flach:1,l:34})}};
 ENDE.a_splitter=e=>{streu('kristall',e.x,e.y,e.z,3,1.8,{s:3.4,c:[ROT,'#ff8090'],vy:1.6,g:.14,l:18,richt:1});stern(e.x,e.y,e.z,10,ROT,7)};
 // Mondsichel: dreht sich flach und so gross, wie sie trifft
 WEG.u_mond=false;BOX.u_mond=nurBoden;PROJ.u_mond=(p,f,g,z)=>{if(f.h===undefined)f.h=g;f.h+=(g-f.h)*.25;const a=p.age*.42,v=richt(p),e=kl(p.age/8,.2,1),y=f.h+15,r=p.r*1.02*e;hier(p,f,p.x,y,z);
  const D=(q,x,yy,zz,s,c)=>zeig('mond',x,yy,zz,[Math.cos(q),.06*Math.sin(q*2),Math.sin(q)],[-Math.sin(q),.16,Math.cos(q)],s,s,s*1.4,c);D(a,p.x,y,z,r,ROT);D(a-.5,p.x-v[0]*7,y-2,z-v[2]*7,r*.8,'#a80826');D(a-.95,p.x-v[0]*14,y-4,z-v[2]*14,r*.6,'#5c0418');
  mal(3,p.x,f.h+1.4,z,r*1.1,p.age*.05,.8,ROT,'#ffb0b8');if(f.m!==uhr()){f.m=uhr();if(uhr()%3===0)flocke('kugel',p.x+rn(-12,12),y,z+rn(-12,12),{g:.2,s:rn(2.4,4.4),c:rn(0,1)<.5?'#b00a28':ROT,boden:1,flach:1,l:80});if(uhr()%2===0){const b=a+rn(-1,1);flocke('kristall',p.x+Math.cos(b)*r,y,z+Math.sin(b)*r,{vx:-Math.sin(b)*2,vz:Math.cos(b)*2,vy:.8,g:.1,s:rn(3,5),c:ROT,l:16,richt:1})}if(p.age===3)stern(p.x,y,z,34,ROT,10)}};
 ENDE.u_mond=e=>{stern(e.x,e.y,e.z,34,ROT,11);tropf(e.x,e.y,e.z,16,3.2);streu('kristall',e.x,e.y,e.z,10,3,{s:5,c:[ROT,'#ff8090'],vy:2.4,g:.14,l:26,richt:1})};

 // ============================================================ 7 SERAPHINE: Licht. Leuchtfedern, Heiliges Siegel, Saeulen vom Himmel. Gold fuer Schaden, weiss fuer Schwingen
 const GOLD='#ffc93a',GOLDH='#fff0a8',WEI='#ffffff',federn=(x,y,z,n,v,o)=>streu('feder',x,y,z,n,v,Object.assign({c:[WEI,'#fff6d8',GOLDH],s:5,g:.035,vy:1.5,l:60,leicht:1,boden:1},o));
 HELD[7]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a);
  if((art==='lauf'||art==='dash')&&uhr()%(art==='dash'?2:15)===0)flocke('feder',o.x-c*9+rn(-8,8),g+rn(18,30),o.z-d*9+rn(-8,8),{vx:-c*.4,vz:-d*.4,vy:.3,g:.03,leicht:1,l:54,s:rn(3.4,4.8),c:WEI,boden:1});
  if(art==='dash'&&einmal(S,'da',true))bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:5,r1:34,l:15,c:GOLD,c2:WEI});
  if(art==='light'&&m&&einmal(S,'sl',k>=m.s)){const x=S.nr%2?1:-1;bogen(0,o.x,g,o.z,{a:o.a,w:1.35,r0:12,r1:42,h:17,ki:x>0?5:-11,st:x>0?-3:7,d:-x,l:12,c:GOLD,c2:'#8a5a10'});federn(o.x+c*14,g+22,o.z+d*14,3,1.6,{a:o.a,weit:1.2,s:4,l:44});spane(o.x+c*20,g+18,o.z+d*20,6,[WEI,GOLDH,GOLD],3.2,{a:o.a,w:.5,h:.3})}
  if(art==='special'&&m){if(k<m.s&&uhr()%2===0&&s.spitze)spane(s.spitze[0]+rn(-12,12),s.spitze[1]+rn(-14,6),s.spitze[2]+rn(-12,12),2,[WEI,GOLDH],.6,{h:2});if(einmal(S,'si',k>=m.s+1)){bogen(1,o.x+c*8,g+1.4,o.z+d*8,{w:3.1416,r0:4,r1:34,l:18,c:GOLD,c2:WEI});if(s.spitze)stern(s.spitze[0],s.spitze[1],s.spitze[2],20,GOLD,9);federn(o.x,g+26,o.z,5,1.8)}}
  if(art==='ult'&&m){if(einmal(S,'u0',k>=4))bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:5,r1:44,l:20,c:GOLD,c2:WEI});if(k>4&&uhr()%3===0){const a=rn(0,TAU),r=rn(12,30);flocke('feder',o.x+Math.cos(a)*r,g+rn(0,10),o.z+Math.sin(a)*r,{vy:rn(.8,1.5),g:0,leicht:0,d:1,l:34,s:rn(3.4,5),c:rn(0,1)<.5?WEI:GOLDH,w:.1})}
   if(k>4&&k<30)mal(0,o.x,g+1.3,o.z,30,kl((k-4)/9,0,1),kl((30-k)/6,0,1),GOLD,WEI,k*.03);if(s.spitze&&einmal(S,'u1',k>=m.s-1)){stern(s.spitze[0],s.spitze[1],s.spitze[2],26,GOLD,11);bogen(2,o.x,g,o.z,{w:3.1416,r0:15,r1:12,h:0,st:120,l:24,c:GOLD})}}
  if(art==='ko'&&einmal(S,'ko',uhr()-S.ko>=2))federn(o.x,g+26,o.z,12,2.4,{l:90});
  if(art==='sieg'&&uhr()%9===0)flocke('feder',o.x+rn(-30,30),g+rn(58,74),o.z+rn(-24,24),{vy:-.25,g:.01,leicht:1,l:110,s:rn(4,6),c:rn(0,1)<.6?WEI:GOLDH,boden:1});
  if(art==='sieg'&&einmal(S,'s1',uhr()-S.t0>=26))bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:4,r1:40,l:20,c:GOLD,c2:WEI})};
 // Leuchtfeder: fliegt wie ein Pfeil, um die eigene Achse drehend
 WEG.a_feder=true;PROJ.a_feder=(p,f,g,z)=>{const v=richt(p),y=hoehe(p,g)+16,a=p.age*.35,e=kl(p.age/3,.3,1);hier(p,f,p.x,y,z);zeig('feder',p.x-v[0]*3,y,z-v[2]*3,v,[-v[2]*Math.cos(a),Math.sin(a),v[0]*Math.cos(a)],19*e,17*e,19*e,GOLDH);zeig('stab',p.x-v[0]*26*e,y,z-v[2]*26*e,v,[0,1,0],1.5,18*e,1.5,WEI);zeig('stabh',p.x-v[0]*30*e,y,z-v[2]*30*e,v,[0,1,0],1.7,22*e,1.7,GOLD);if(f.m!==uhr()){f.m=uhr();if(uhr()%4===0)spane(p.x-v[0]*12,y,z-v[2]*12,1,[WEI,GOLD],.5,{h:.5})}};
 ENDE.a_feder=e=>{stern(e.x,e.y,e.z,12,GOLD,7);federn(e.x,e.y,e.z,2,1.1,{s:4,l:36})};
 // Heiliges Siegel: zeichnet sich, dann bricht Licht heraus. col 1 = brennt weiter, sonst zweiter Blitz bei Bild 56
 WEG.a_siegel=true;PROJ.a_siegel=(p,f,g,z)=>{const k=p.age,br=p.col===1,r=p.r;hier(p,f,p.x,g,z);if(k<22)warnt(p,p.x,g+1.2,z,r,k/22);const en=br?150:72,a=k<22?.95:kl((en-k)/16,0,1);
  mal(0,p.x,g+1.4,z,r+2,k<22?.15+.85*kl(k/20,0,1):1,a,br?'#ff9a2a':GOLD,WEI,k*(k<22?.05:.012));
  // Vier Lichtschwerter steigen rund um das Siegel auf
  const h=k<22?kl((k-8)/14,0,1)*.5:kl(1.4-(k-22)/(br?100:40),0,1);if(h>.02)for(let i=0;i<6;i++){const w=i*1.0472+k*.03,x=p.x+Math.cos(w)*r*.8,q=z+Math.sin(w)*r*.8;zeig('kristall',x,g+6+h*13,q,[0,1,0],[Math.cos(w),0,Math.sin(w)],8*h+1,15*h+2,8*h+1,i%2?GOLD:GOLDH)}
  if(f.m===uhr())return;f.m=uhr();if(k<22&&uhr()%2===0){const w=rn(0,TAU);spane(p.x+Math.cos(w)*r*.9,g+3,z+Math.sin(w)*r*.9,1,[WEI,GOLDH,GOLD],.5,{h:2.6})}
  const licht=(n,ho)=>{bogen(2,p.x,g,z,{w:3.1416,r0:r*.72,r1:r*.56,h:0,st:ho,l:n,c:br?'#ffb04a':GOLD});bogen(1,p.x,g+1.5,z,{w:3.1416,r0:r*.3,r1:r*1.12,l:16,c:GOLD,c2:WEI});stern(p.x,g+12,z,r*.8,GOLD,10);federn(p.x,g+10,z,10,2.6,{vy:2.4,l:70});spane(p.x,g+6,z,18,[WEI,GOLDH,GOLD],3.4,{h:2})};
  if(!f.a&&k>=22&&k<30){f.a=1;licht(26,110)}if(!br&&!f.b&&k>=56&&k<62){f.b=1;licht(20,84)}
  if(br&&k>24&&k<142&&uhr()%3===0){const w=rn(0,TAU),q=Math.sqrt(rn(0,1))*r*.85;flocke('kristall',p.x+Math.cos(w)*q,g+2,z+Math.sin(w)*q,{vy:rn(.7,1.3),g:0,d:1,l:20,s:rn(3,5.4),c:rn(0,1)<.5?'#ff9a2a':GOLDH,richt:1,auf:1})}};
 // Urteil des Himmels: erst ein duenner Strahl und das Siegel, dann faellt ein Lichtspeer mit einer Saeule
 WEG.u_licht=true;PROJ.u_licht=(p,f,g,z)=>{const k=p.age,r=p.r;if(k<=0)return;hier(p,f,p.x,g,z);if(k<26)warnt(p,p.x,g+1.2,z,r,k/26);const a=k<26?1:kl((46-k)/12,0,1);mal(0,p.x,g+1.4,z,r+1,k<26?.2+.8*kl(k/22,0,1):1,a,GOLD,WEI,k*.06);
  if(k<26){const b=.5+k*.03;zeig('stab',p.x,g+1,z,[0,1,0],[1,0,0],b,150,b,WEI);zeig('stabh',p.x,g+1,z,[0,1,0],[1,0,0],b*1.5,150,b*1.5,GOLD)}
  if(k>=19){const u=kl((k-19)/7,0,1),y=g+(1-u*u)*190+22,w=kl((46-k)/8,0,1);zeig('kristall',p.x,y,z,[0,-1,0],[1,0,0],26*w,34,26*w,GOLDH);for(const s of[-1,1]){zeig('feder',p.x+s*7*w,y+14,z,[s*.75,.66,0],[0,0,1],17*w,20*w,17*w,WEI);zeig('feder',p.x+s*6*w,y+9,z,[s*.95,.3,0],[0,0,1],14*w,16*w,14*w,GOLDH)}}
  if(f.m===uhr())return;f.m=uhr();if(!f.a&&k>=26&&k<34){f.a=1;bogen(2,p.x,g,z,{w:3.1416,r0:r*.85,r1:r*.6,h:0,st:170,l:22,c:GOLD});bogen(1,p.x,g+1.5,z,{w:3.1416,r0:5,r1:r*1.5,l:18,c:GOLD,c2:'#ff9a2a'});stern(p.x,g+10,z,36,GOLD,10);federn(p.x,g+12,z,6,2.8,{vy:2.6,l:70});spane(p.x,g+6,z,14,[WEI,GOLDH,GOLD],4);brocken(p.x,g+3,z,6,STEIN(),1.7)}};

 // ============================================================ 8 VOLTAR: Strom. Gezackte Blitze, Kugelblitz, Gewitter. Blau mit weissem Kern
 const BLI='#37a6ff',BLIH='#bfeaff',BLID='#0c2a66',funk=(x,y,z,n,v=2.6)=>spane(x,y,z,n,[WEI,BLIH,BLI,'#ffe680'],v,{h:.8}),
  knall=(x,y,z,r,g)=>{stern(x,y,z,r,BLI,9);bogen(1,x,g+1.4,z,{w:3.1416,r0:r*.2,r1:r*1.05,l:14,c:BLI,c2:WEI});funk(x,y,z,12,3.4);for(let i=0;i<4;i++){const a=i*1.57+rn(0,1.5);f8.push({x,y,z,X:x+Math.cos(a)*r*rn(.8,1.15),Y:g+2,Z:z+Math.sin(a)*r*rn(.8,1.15),t:uhr(),l:9,b:1.5,s:i})}},f8=[];
 // Kurze Blitze, die einige Bilder stehen bleiben
 FX3.TEIL.unshift({netze(){f8.length=0},je(){for(let i=f8.length-1;i>=0;i--){const b=f8[i],u=(uhr()-b.t)/b.l;if(u>=1||u<0){f8.splice(i,1);continue}blitz([b.x,b.y,b.z],[b.X,b.Y,b.Z],b.b*(1-u*.8),b.w||5,BLI,b.n||5,b.s)}}});
 HELD[8]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a),F=s.faust,U=s.spule;if(!F)return;const wach=art==='light'||art==='special'||art==='ult'||art==='sieg';
  // Es funkt zwischen den Spulen auf dem Ruecken
  if(U&&!p.down&&(wach?uhr()%6===0:uhr()%46<2))f8.push({x:U[0][0],y:U[0][1],z:U[0][2],X:U[1][0],Y:U[1][1],Z:U[1][2],t:uhr(),l:wach?6:8,b:.75,w:3.4,n:5,s:uhr()});
  if(art==='light'&&m){const h=S.nr%2?F[0]:F[1];if(k<m.s&&uhr()%2===0)funk(h[0],h[1],h[2],1,1.4);if(einmal(S,'sl',k>=m.s+1)){stern(h[0]+c*6,h[1],h[2]+d*6,20,BLI,8);bogen(0,o.x,g,o.z,{a:o.a,w:.6,r0:14,r1:38,h:h[1]-g,ki:0,st:0,d:S.nr%2?1:-1,l:9,c:BLI,c2:BLID});funk(h[0],h[1],h[2],7)}}
  if(art==='special'&&m){if(k<m.s){const x=(F[0][0]+F[1][0])/2+c*3,y=(F[0][1]+F[1][1])/2,z=(F[0][2]+F[1][2])/2+d*3,r=2+k*.75;zeig('blase',x,y,z,[0,1,0],[1,0,0],r,r,r,BLIH);f8.push({x:F[0][0],y:F[0][1],z:F[0][2],X:F[1][0],Y:F[1][1],Z:F[1][2],t:uhr(),l:2,b:1,w:4,n:4,s:k});if(uhr()%2===0)funk(x,y,z,1,1.6)}if(einmal(S,'sp',k>=m.s)){const x=o.x+c*22,z=o.z+d*22;knall(x,g+20,z,22,g);A_staub(o.x,g,o.z)}}
  if(art==='ult'&&m){if(k<m.s&&uhr()%2===0){const a=rn(0,TAU),r=rn(20,40);f8.push({x:o.x+Math.cos(a)*r,y:g+1,z:o.z+Math.sin(a)*r,X:F[k%2][0],Y:F[k%2][1],Z:F[k%2][2],t:uhr(),l:4,b:1,w:6,n:6,s:k})}
   if(einmal(S,'u1',k>=m.s+1)){const x=o.x+c*20,z=o.z+d*20;knall(x,g+6,z,40,g);brocken(x,g+3,z,10,STEIN(),2);for(let i=0;i<3;i++)f8.push({x:x+rn(-4,4),y:g+120,z:z+rn(-4,4),X:x,Y:g+3,Z:z,t:uhr()+i*2-2,l:9,b:2.6,w:10,n:8,s:i*3});S.u8=[x,z,uhr()]}
   if(S.u8&&uhr()-S.u8[2]<26)mal(2,S.u8[0],g+1.4,S.u8[1],34,kl((uhr()-S.u8[2])/6,0,1),kl((26-uhr()+S.u8[2])/10,0,1),BLI,WEI)}
  if(art==='steh'&&S.idle){const i=S.idle%424-170;if(i>0&&i<84&&Math.abs(Math.sin(i*.17))<.1&&i>14){const x=(F[0][0]+F[1][0])/2,y=(F[0][1]+F[1][1])/2,z=(F[0][2]+F[1][2])/2;stern(x,y,z,15,BLI,6);funk(x,y,z,6,2)}}
  if(art==='sieg'&&uhr()%4===0){const h=F[uhr()%8?0:1],a=rn(0,TAU);f8.push({x:h[0],y:h[1],z:h[2],X:h[0]+Math.cos(a)*16,Y:h[1]+rn(0,16),Z:h[2]+Math.sin(a)*16,t:uhr(),l:5,b:.9,w:4,n:4,s:uhr()})}
  if(art==='ko'){const t=uhr()-S.ko;if(einmal(S,'k1',t>=15)){FX3.staub(o.x,g,o.z,6,ERDE(),1.1)}if(einmal(S,'k2',t>=37))FX3.staub(o.x,g,o.z,9,ERDE(),1.5);if(U&&t<90&&uhr()%13===0)funk(U[0][0],U[0][1],U[0][2],4,1.6)}
  if(art==='dash'&&F&&uhr()%2===0)f8.push({x:F[0][0],y:F[0][1],z:F[0][2],X:o.x-c*18,Y:g+rn(4,20),Z:o.z-d*18,t:uhr(),l:5,b:.9,w:6,n:5,s:uhr()})};
 const A_staub=(x,g,z)=>FX3.staub(x,g,z,5,ERDE(),1);
 // Blitz aus der Faust: zuckender Strang mit hellem Kopf
 WEG.a_blitz=true;PROJ.a_blitz=(p,f,g,z)=>{const v=richt(p),y=hoehe(p,g)+17,l=Math.min(46,10+p.age*6.6);hier(p,f,p.x,y,z);blitz([p.x-v[0]*l,y,z-v[2]*l],[p.x+v[0]*5,y,z+v[2]*5],2.3,5.5,BLI,6,1);blitz([p.x-v[0]*l*.7,y,z-v[2]*l*.7],[p.x+v[0]*3,y,z+v[2]*3],1.1,10,BLIH,5,7);const r=4.4+Math.sin(p.age*2)*.8;zeig('blase',p.x,y,z,[0,1,0],[1,0,0],r,r,r,WEI);zeig('kristall',p.x+v[0]*3,y,z+v[2]*3,v,[0,1,0],12,13,12,BLIH);if(f.m!==uhr()){f.m=uhr();if(uhr()%2===0)funk(p.x-v[0]*8,y,z-v[2]*8,1,1.4)}};
 ENDE.a_blitz=e=>knall(e.x,e.y,e.z,17,e.y-17);
 // Kugelblitz: gluehender Kern in drei Stufen, darum laufen echte Blitze ueber die Kugel, dahinter ein Kometenschweif.
 // o = {c Farbe, h hell, d dunkel, k Groesse, n Blitze ueber die Kugel, b Blitze zum Boden, kern:false = eigener Kern (EVO)}. Auch fuer die Entwicklungen (evo3d_voltar.js)
 const zurKam=()=>{const v=K3D.view(Wv,mySlot());return v?[v>0?-1:1,0]:[0,1]};
 function kugelblitz(p,f,g,z,o={}){const c=o.c||BLI,h=o.h||BLIH,d=o.d||'#1450c8',v=richt(p),y=hoehe(p,g)+20+Math.sin(p.age*.35)*1.6,e=kl(p.age/6,.2,1),pu=1+.07*Math.sin(p.age*1.1)+.04*Math.sin(p.age*2.7),r=p.r*(o.k||1)*e*pu,K=zurKam(),a=p.age*.34,x=p.x,U=uhr();hier(p,f,x,y,z);
  if(o.kern!==false){zeig('kugel',x,y,z,[0,1,0],[1,0,0],r,r,r,d);const q=(w,s,F)=>zeig('blase',x+K[0]*r*w,y+r*w*.62,z+K[1]*r*w,[0,1,0],[1,0,0],r*s,r*s,r*s,F);q(.17,.87,c);q(.42,.62,h);q(.66,.38,WEI)}
  // Schweif: Funkenballen, die hinter der Kugel kleiner werden
  for(let i=1;i<5;i++){const w=r*(.75+i*.62)*e,s=r*(.62-i*.125)*(1+.16*Math.sin(p.age*1.7+i*2)),b=Math.sin(p.age*.8-i*1.1)*r*.24;zeig('blase',x-v[0]*w-v[2]*b,y+Math.cos(p.age*.7-i)*r*.16,z-v[2]*w+v[0]*b,[0,1,0],[1,0,0],s,s,s,i<2?h:i<4?c:d)}
  // Blitze laufen ueber die Kugel: Bogen auf einem Grosskreis, springt alle drei Schritte
  for(let i=0;i<(o.n??5);i++){const s=((U+i)/3|0)*1.7+i*11.3,n=nrm([zu(s)-.5,zu(s+1)-.5,zu(s+2)-.5]),u=nrm(crs(n,[.3,.9,.2])),t=crs(n,u),w0=zu(s+3)*TAU,L=[];for(let j=0;j<6;j++){const w=w0+j*.42,q=r*(1.1+.34*zu(s+j*3.1));L.push([0,1,2].map(m=>[x,y,z][m]+(u[m]*Math.cos(w)+t[m]*Math.sin(w))*q))}zackig(L,i%2?1.3:2,i%2?h:c)}
  for(let i=0;i<(o.b??3);i++){const s=(U>>2)*3.3+i*7,w=i*2.094+zu(s)*1.6,R=r*(1.5+zu(s+1)*1.1);if(zu(s+2)<.25)continue;blitz([x+Math.cos(w)*r*.8,y-r*.3,z+Math.sin(w)*r*.8],[x+Math.cos(w)*R,g+1.4,z+Math.sin(w)*R],1.15,4,c,5,i*5)}
  mal(6,x,g+1.4,z,r*2.4,.55+.4*((p.age%14)/14),.7,c,h);mal(5,x,g+1.1,z,r*1.7,p.age*.05,.55*e,d,c);
  if(f.m!==U){f.m=U;if(U%2===0)funk(x-v[0]*r*1.6,y,z-v[2]*r*1.6,2,1.9);if(U%5===0)f8.push({x:x-v[0]*10,y:g+2,z:z-v[2]*10,X:x-v[0]*24+rn(-6,6),Y:g+2,Z:z-v[2]*24+rn(-6,6),t:U,l:10,b:.9,w:4,n:4,s:U})}return y}
 WEG.a_kugel=true;PROJ.a_kugel=(p,f,g,z)=>{kugelblitz(p,f,g,z)};
 ENDE.a_kugel=e=>{knall(e.x,e.y,e.z,34,e.y-19);for(let i=0;i<5;i++){const w=i*1.257+rn(0,1);f8.push({x:e.x,y:e.y,z:e.z,X:e.x+Math.cos(w)*34,Y:e.y-16,Z:e.z+Math.sin(w)*34,t:uhr(),l:9,b:1.5,w:7,n:6,s:i*13+uhr()})}};
 // Gewitterzorn: Wolkenbank aus Haufenwolken am hinteren Rand, in der es wetterleuchtet, dunkler Boden, schraeger Regen. Vorn bleibt es offen, damit man den Kampf sieht
 WEG.u_wolke=true;PROJ.u_wolke=(p,f,g,z)=>{const k=p.age,a=kl(Math.min(k/14,(176-k)/14),0,1),r=p.r,U=uhr();if(a<=0)return;hier(p,f,p.x,g,z);const fe=feind(p),c=fe?'#ff4058':'#59c2ff';mal(5,p.x,g+1.3,z,r,k*.012,a,'#142a58',c,0);
  const K=zurKam(),w0=Math.atan2(-K[1],-K[0]),wo=u=>w0+(u-.5)*2.9,auf=t=>{const q=kl(t,0,1);return q<=0?0:1+2.1*(q-1)**3+1.1*(q-1)**2};   // auf: springt beim Entstehen kurz ueber
  // Wetterleuchten: zwei Stellen leuchten abwechselnd von innen
  const le=(U/5|0),l1=zu(le*1.3)*1.2-.1,l2=zu(le*2.9+4)*1.2-.1,an=(U%5)<3&&zu(le*4.1)<.62;
  for(let i=0;i<15;i++){const o=i>=9,u=o?(i-9+.5)/6:i/8,w=wo(u)+Math.sin(k*.022+i*1.7)*.05,m=1-Math.abs(u-.5)*.62,e=(k<150?auf((k-i%5*2)/13):a)*(1+.05*Math.sin(k*.09+i*2)),s=(o?19:16.5+(i%3)*2.4)*m*e;if(s<.5)continue;
   const q=o?.98:.9,y=g+(o?76:62+(i%2)*4)+Math.sin(k*.05+i)*1.4,hell=an&&(Math.abs(u-l1)<.12||Math.abs(u-l2)<.1),dw=w+1.5708+Math.sin(i*5)*.5;
   zeig('wolke',p.x+Math.cos(w)*r*q,y,z+Math.sin(w)*r*q,[0,1,0],[Math.cos(dw),0,Math.sin(dw)],s*1.3,s,s*1.05,hell?(o?'#d8f0ff':'#a4d8ff'):(o?['#7c92c4','#6b81b4'][i%2]:['#43578c','#374a7a','#4f669e'][i%3]))}
  // Blitze von Wolke zu Wolke, dazu haengende Faeden
  if(an)for(const[u,q]of[[l1,.2],[l2,-.22]]){const w=wo(u),e=wo(u+q),R=r*.88,A=[p.x+Math.cos(w)*R,g+60,z+Math.sin(w)*R],E=[p.x+Math.cos(e)*R,g+63,z+Math.sin(e)*R];zackig(weg3(A,E,7,8,le+u),2.2,BLI);zackig(weg3(A,[A[0]*.94+p.x*.06,g+30,A[2]*.94+z*.06],5,6,le+u*3),1.4,BLIH)}
  for(let i=0;i<20;i++){const n=k*.085+zu(i*3.3),u=n%1,s=Math.floor(n),w=zu(i*7.1+s)*TAU,q=Math.sqrt(zu(i*5.7+s))*r*.94,h=(1-u)*62,X=p.x+Math.cos(w)*q,Z=z+Math.sin(w)*q;zeig('stab',X+h*.16,g+h,Z,[.16,1,0],[1,0,0],.4*a,10,.4*a,i%3?'#9fdcff':'#e2f6ff');if(u>.9&&f.r!==U&&i%3===0)funk(X,g+2,Z,1,.7)}f.r=U};
 // Blitzeinschlag: erst der Warnkreis mit Vorfunken, bei Bild 14 faehrt ein dicker, verzweigter Blitz herab, danach kriechen Stroeme ueber den Boden
 WEG.u_blitz=true;PROJ.u_blitz=(p,f,g,z)=>{const k=p.age,r=p.r,x=p.x,U=uhr(),s0=(p.x*7.3+p.y*3.1)|0;hier(p,f,x,g,z);
  if(k<14){warnt(p,x,g+1.5,z,r,k/14);if(k>5){const t=(k-5)/9;zackig(weg3([x+7,g+92,z-5],[x+7*(1-t),g+92-t*62,z-5*(1-t)],5,5,s0+(U>>1)),.9,BLIH);for(let i=0;i<2;i++){const w=zu((U>>1)+i*5)*TAU;blitz([x+Math.cos(w)*r*.7,g+1.5,z+Math.sin(w)*r*.7],[x+Math.cos(w)*r*.2,g+5+t*9,z+Math.sin(w)*r*.2],.8,3,BLIH,3,i)}}return}
  const u=(k-14)/10,b=kl(1.12-u,0,1);mal(2,x,g+1.5,z,r*1.25,kl((k-12)/4,0,1),kl(1.4-u,0,1),BLI,WEI);
  if(u<.85){const S=s0+(k>>1)*3,H=weg3([x+9,g+112,z-6],[x,g+2,z],9,13,S);zackig(H,6.2*b,BLI,.55);if(k%2===0)zackig(weg3([x+5,g+104,z-3],[x,g+2,z],8,17,S+50),2.2*b,BLIH);
   for(const[i,w,l]of[[3,.6,34],[4,3.4,30],[5,5.2,24],[6,2.1,20]]){const A=H[i],E=[A[0]+Math.cos(w+s0)*l,A[1]-l*.9,A[2]+Math.sin(w+s0)*l*.6];zackig(weg3(A,E,4,6,S+i*9),2.5*b,BLI,.2)}
   zeig('blase',x,g+5,z,[0,1,0],[1,0,0],9*b,7*b,9*b,WEI)}
  for(let i=0;i<4;i++){const w=i*1.571+zu(s0+i)*1.2,R=r*(.5+u*.9);zackig(weg3([x+Math.cos(w)*r*.25,g+2,z+Math.sin(w)*r*.25],[x+Math.cos(w)*R,g+2.4,z+Math.sin(w)*R],4,5,s0+i*7+(U>>1)),1.4*b,BLIH,.15)}
  if(!f.a){f.a=1;stern(x,g+9,z,36,BLI,9);stern(x,g+9,z,19,WEI,6);bogen(1,x,g+1.6,z,{w:3.1416,r0:4,r1:r*1.35,l:13,c:BLI,c2:WEI});bogen(1,x,g+3,z,{w:3.1416,r0:2,r1:r*.8,l:9,c:WEI,c2:BLIH});funk(x,g+6,z,18,4.6);brocken(x,g+3,z,7,STEIN(),2.2)}};

 // ============================================================ 9 SYLVA: Holz und Laub. Samen, die zu Dornen aufgehen, Wurzeln aus dem Boden
 const LAUB='#62c23c',LAUBH='#c4f25a',HOLZ='#7a4e2c',HOLZD='#54331c',laub=(x,y,z,n,v,o)=>streu('blatt',x,y,z,n,v,Object.assign({c:[LAUB,LAUBH,'#2f8a3a'],s:4.4,g:.05,vy:1.7,l:56,leicht:1,boden:1},o)),
  erde=(x,y,z,n,v)=>{brocken(x,y+2,z,n,STEIN(),v);FX3.staub(x,y,z,Math.ceil(n*.7),ERDE(),1)},
  // Eine Wurzel: waechst mit u aus dem Boden, neigt sich nach aussen (w) und greift. h Hoehe
  wurzel=(x,g,z,w,h,u,nei,di=1)=>{if(u<=.02)return;const n=nrm([Math.cos(w)*nei,1,Math.sin(w)*nei]);zeig('dorn',x,g-1,z,n,[-Math.cos(w),0,-Math.sin(w)],h*.62*di*(.5+.5*u),h*u,h*.62*di*(.5+.5*u),zu(x*3+z)<.5?HOLZ:'#8a5a34')};
 HELD[9]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a);
  if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.gs){S.gs=h;for(let i=0;i<2;i++)flocke('blatt',o.x+rn(-5,5),g+1,o.z+rn(-5,5),{vy:rn(.3,.7),g:.03,s:rn(2,3.2),c:i?LAUB:LAUBH,l:40,leicht:1,boden:1})}}
  if(art==='dash'){if(uhr()%2===0){const q=uhr()%4?5:-5,x=o.x-c*6-d*q,z=o.z-d*6+c*q;(S.wz||(S.wz=[])).push([x,z,o.a+3.14+rn(-.5,.5),uhr()])}if(uhr()%3===0)laub(o.x-c*8,g+6,o.z-d*8,1,.8)}
  if(S.wz&&S.wz.length){S.wz=S.wz.filter(q=>uhr()-q[3]<24&&uhr()>=q[3]);for(const q of S.wz){const t=uhr()-q[3];wurzel(q[0],g,q[1],q[2],16,kl(t/4,0,1)*kl((24-t)/9,0,1),.7,1.2)}}
  if(art==='light'&&m){if(einmal(S,'sl',k>=m.s)){laub(o.x+c*14,g+24,o.z+d*14,6,2.2,{a:o.a,weit:.8});if(S.nr%2)bogen(0,o.x,g,o.z,{a:o.a,w:.55,r0:12,r1:42,h:30,ki:2,st:26,d:1,l:10,c:LAUB,c2:'#1c4a20'})}}
  if(art==='special'&&m){if(einmal(S,'s1',k>=m.s)){bogen(1,o.x+c*10,g+1.4,o.z+d*10,{w:3.1416,r0:4,r1:34,l:16,c:LAUB,c2:LAUBH});erde(o.x+c*10,g,o.z+d*10,5,1.4)}if(k>=m.s&&k<m.s+16)for(let i=0;i<4;i++){const w=o.a+i*1.57+.78;wurzel(o.x+c*10+Math.cos(w)*6,g,o.z+d*10+Math.sin(w)*6,w,14,kl((k-m.s)/4,0,1)*kl((m.s+16-k)/5,0,1),.8)}}
  if(art==='ult'&&m){const u=k<m.s?kl((k-5)/9,0,1):kl((m.s+20-k)/10,0,1);if(k>4&&u>0)mal(1,o.x,g+1.3,o.z,38,u,kl(u*2,0,1),HOLZ,'#2a5a1a',.4);if(k>6&&k<m.s&&uhr()%2===0){const a=rn(0,TAU),r=rn(10,34);flocke('kugel',o.x+Math.cos(a)*r,g+2,o.z+Math.sin(a)*r,{vy:rn(.5,1.2),g:0,d:1,l:22,s:rn(1,1.8),c:LAUBH})}
   if(k>=m.s&&u>0)for(let i=0;i<9;i++){const w=i*.698+.2;wurzel(o.x+Math.cos(w)*21,g,o.z+Math.sin(w)*21,w+3.14,30+i%3*8,kl((k-m.s-i%3)/5,0,1)*u,.35)}
   if(einmal(S,'u1',k>=m.s)){bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:6,r1:56,l:20,c:LAUB,c2:LAUBH});erde(o.x,g,o.z,10,2);laub(o.x,g+20,o.z,14,3,{l:80})}}
  if(art==='ko'){const t=uhr()-S.ko;if(s.stab&&t>6){const u=kl((t-6)/20,0,1);for(let i=0;i<4;i++){const w=i*1.57+.5;wurzel(s.stab[0]+Math.cos(w)*2,g,s.stab[1]+Math.sin(w)*2,w,9,u,1.6)}if(t%26===0)laub(s.stab[0],g+30,s.stab[1],2,.6)}if(einmal(S,'k1',t>=27)){FX3.staub(o.x-c*16,g,o.z-d*16,12,ERDE(),1.5);laub(o.x-c*18,g+6,o.z-d*18,14,2.4,{l:90})}}
  if(art==='sieg'){const t=uhr()-S.t0;if(einmal(S,'v1',t>=20)){laub(o.x,g+36,o.z,14,2.6,{l:90});S.bl=uhr()}if(t>=20){const u=kl((t-20)/16,0,1);for(let i=0;i<6;i++){const w=i*1.047+.3,r=17+i%2*6,x=o.x+Math.cos(w)*r,z=o.z+Math.sin(w)*r,h=(7+i%3*2)*u;zeig('stabh',x,g,z,[0,1,0],[1,0,0],.8,h,.8,'#2f8a3a');for(let j=0;j<4;j++){const a=j*1.57+i;zeig('blatt',x,g+h,z,nrm([Math.cos(a),.35,Math.sin(a)]),[0,1,0],5*u,4.6*u,5*u,['#ff7ab0','#ffd84a','#ffffff'][i%3])}}}if(uhr()%14===0)flocke('blatt',o.x+rn(-26,26),g+rn(50,66),o.z+rn(-20,20),{vy:-.3,g:.01,leicht:1,l:100,s:rn(3,4.6),c:rn(0,1)<.5?LAUB:'#ff9ac0',boden:1})}
  if(art==='verloren'&&uhr()%16===0)flocke('blatt',o.x+rn(-10,10),g+rn(20,34),o.z+rn(-10,10),{vy:-.2,g:.012,leicht:1,l:120,s:rn(3,4),c:'#a8742e',boden:1})};
 // Samen: fliegt im Bogen, waechst zur dicken Knolle, platzt in Dornen auf
 BOX.a_samen=nurBoden;PROJ.a_samen=(p,f,g,z)=>{const k=p.age,r=p.r;if(f.g0===undefined)f.g0=g;f.g0+=(g-f.g0)*.2;hier(p,f,p.x,g,z);
  if(k<AH.FLUG){const u=k/AH.FLUG,h=14*(1-u)+280*u*(1-u),y=f.g0+h+4,a=k*.33;zeig('kugel',p.x,y,z,[Math.sin(a),Math.cos(a),0],[0,0,1],5.6,6.6,5.6,'#8a5a2c');for(let i=0;i<3;i++){const w=i*2.094+a;zeig('blatt',p.x+Math.sin(a)*5,y+Math.cos(a)*5,z,nrm([Math.sin(a)+Math.cos(w)*.6,Math.cos(a),Math.sin(w)*.6]),[0,0,1],7,7,7,i?LAUB:LAUBH)}if(f.m!==uhr()){f.m=uhr();if(uhr()%3===0)flocke('blatt',p.x,y,z,{vy:.1,g:.03,s:rn(2,3),c:LAUB,l:26,leicht:1})}return}
  if(k<AH.FLUG+AH.ZUND){const u=(k-AH.FLUG)/AH.ZUND,q=1+u*.7+Math.sin(k*1.5)*.1*u;zeig('kugel',p.x,g+5*q,z,[0,1,0],[1,0,0],6.6*q,6*q,6.6*q,u>.6&&k%4<2?LAUBH:'#8a5a2c');for(let i=0;i<5;i++){const w=i*1.257;zeig('blatt',p.x+Math.cos(w)*4,g+3,z+Math.sin(w)*4,nrm([Math.cos(w),.5+u,Math.sin(w)]),[0,1,0],7*q,8*q,7*q,i%2?LAUB:'#2f8a3a')}if(!f.l){f.l=1;FX3.staub(p.x,g,z,5,ERDE(),.8)}return}
  const t=k-AH.FLUG-AH.ZUND,u=kl((t+1)/3,0,1)*kl((15-t)/6,0,1);for(let i=0;i<12;i++){const w=i*.5236,q=i%2?.72:.34;wurzel(p.x+Math.cos(w)*r*q,g,z+Math.sin(w)*r*q,w,i%2?22:28,u,i%2?.75:.3)}
  if(!f.a){f.a=1;stern(p.x,g+9,z,r*.95,'#8ad43a',9);bogen(1,p.x,g+1.5,z,{w:3.1416,r0:5,r1:r*1.1,l:15,c:LAUB,c2:LAUBH});laub(p.x,g+8,z,10,3.2,{vy:2.4});erde(p.x,g,z,7,1.9)}};
 // Wurzelfalle und Wurzelgriff: Warnkreis, dann brechen Wurzeln heraus und halten fest
 const griff9=(p,f,g,z,T,E,n,h)=>{const k=p.age,r=p.r;hier(p,f,p.x,g,z);if(k<T){warnt(p,p.x,g+1.3,z,r,k/T);mal(1,p.x,g+1.6,z,r*.96,kl(k/T,0,1),.9,HOLZ,'#2a5a1a',p.x);if(f.m!==uhr()){f.m=uhr();if(uhr()%3===0){const w=rn(0,TAU),q=rn(0,r);FX3.staub(p.x+Math.cos(w)*q,g,z+Math.sin(w)*q,1,ERDE(),.6)}}return}
  const a=kl((E-k)/14,0,1);mal(1,p.x,g+1.4,z,r,1,a,HOLZ,'#2a5a1a',p.x);mal(6,p.x,g+1.6,z,r,.93,a,LAUB,LAUBH);
  for(let i=0;i<n;i++){const w=i*2.399963+.5,q=Math.sqrt((i+.6)/n)*.92,v=kl((k-T-(i%4))/4,0,1)*a,x=p.x+Math.cos(w)*r*q,y=z+Math.sin(w)*r*q,wa=Math.sin(k*.11+i)*.16;wurzel(x,g,y,w+3.14+wa,h*(.75+.5*zu(i*3.1)),v,.28+q*.45+wa*.4,.9);if(i%3===0&&v>.8)zeig('blatt',x,g+2,y,nrm([Math.cos(w),.6,Math.sin(w)]),[0,1,0],6*v,7*v,6*v,i%2?LAUB:LAUBH)}
  if(!f.a&&k<T+12){f.a=1;bogen(1,p.x,g+1.5,z,{w:3.1416,r0:6,r1:r*1.12,l:18,c:LAUB,c2:LAUBH});stern(p.x,g+10,z,Math.min(44,r*.8),'#8ad43a',9);erde(p.x,g,z,Math.round(6+r*.12),2.2);laub(p.x,g+12,z,Math.round(6+r*.1),3.4,{vy:2.6,l:74})}
  if(f.m!==uhr()){f.m=uhr();if(uhr()%12===0){const w=rn(0,TAU),q=rn(0,r*.9);flocke('blatt',p.x+Math.cos(w)*q,g+rn(8,22),z+Math.sin(w)*q,{vy:.3,g:.02,leicht:1,l:60,s:rn(2.6,4),c:rn(0,1)<.5?LAUB:LAUBH,boden:1})}if(T===36&&k>T&&k<=132&&(k-T)%24===0&&f.p!==k){f.p=k;bogen(1,p.x,g+1.5,z,{w:3.1416,r0:r*.4,r1:r*1.02,l:14,c:LAUB,c2:LAUBH})}}};
 WEG.a_wurz=true;PROJ.a_wurz=(p,f,g,z)=>griff9(p,f,g,z,20,p.col===1?145:100,p.r>48?13:10,20);
 WEG.u_wurz=true;PROJ.u_wurz=(p,f,g,z)=>griff9(p,f,g,z,36,150,22,32);

 // ============================================================ 10 ZEPHIRA: Wind und Wolken. Wurfsichel, echter Wirbelsturm, drei Sturmsicheln
 const WIN='#43d2ea',WINH='#c8f8ff',WIND='#0e5a78',
  wolke=(x,y,z,r,a=0,c1='#ffffff',c2='#c9eef8')=>{for(let i=0;i<7;i++){const w=i*1.047+a,q=i?r*.72:0,s=r*(i?.5+.1*(i%2):.72);zeig('kugel',x+Math.cos(w)*q,y+(i?-.08*r:.1*r),z+Math.sin(w)*q*.8,[0,1,0],[1,0,0],s,s*.74,s,i%2?c2:c1)}},
  puff=(x,y,z,n,v=1.2,s=4)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),q=rn(.4,1)*v;flocke('kugel',x,y,z,{vx:Math.cos(a)*q,vz:Math.sin(a)*q,vy:rn(.1,.7),g:-.01,d:.92,l:rn(16,28),s:s*rn(.6,1.2),c:i%2?'#ffffff':'#c9eef8'})}};
 HELD[10]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a);
  if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.gs){S.gs=h;puff(o.x-c*5,g+2,o.z-d*5,3,.8,3)}}
  if(art==='dash'){const r=p.dashD<0?.8:1;wolke(o.x-c*1,g+5.5+.9*Math.sin(k*.4),o.z-d*1,12*r,k*.1);if(uhr()%2===0)flocke('kugel',o.x-c*13+rn(-4,4),g+rn(3,8),o.z-d*13+rn(-4,4),{vx:-c*.6,vz:-d*.6,vy:.1,g:0,l:22,s:rn(2.6,5),c:rn(0,1)<.5?'#ffffff':'#c9eef8'});if(uhr()%2===0)bogen(0,o.x-c*8,g+4,o.z-d*8,{a:o.a+3.14,w:.5,r0:20,r1:32,h:rn(6,22),ki:0,st:0,d:uhr()%4?1:-1,l:7,c:WINH,c2:WIN})}
  if(art==='light'&&m&&einmal(S,'sl',k>=m.s)){const x=S.nr%2;bogen(0,o.x,g,o.z,{a:o.a,w:1.5,r0:9,r1:36,h:16,ki:x?3:10,st:x?0:6,d:x?-1:1,l:12,c:WIN,c2:WIND});if(!x)bogen(0,o.x,g,o.z,{a:o.a,w:1.5,r0:9,r1:36,h:18,ki:-10,st:6,d:-1,l:12,c:WINH,c2:WIN});puff(o.x+c*12,g+12,o.z+d*12,4,1.6,3)}
  if(art==='special'&&m){if(k<=m.s+1)hose(o.x,g,o.z,15+k*.8,34,k*.12,.75,WIN,'#ffffff');if(einmal(S,'s1',k>=m.s)){bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:5,r1:42,l:16,c:WIN,c2:WINH});puff(o.x+c*10,g+6,o.z+d*10,8,2.2,5)}}
  if(art==='ult'&&m){if(k>2&&k<m.s+2){hose(o.x,g,o.z,12+k*1.5,26+k*2.4,k*.14,.9,WIN,'#ffffff');mal(3,o.x,g+1.4,o.z,40,k*.05,.9,WIN,'#ffffff');if(uhr()%2===0){const a=rn(0,TAU);flocke('kugel',o.x+Math.cos(a)*30,g+3,o.z+Math.sin(a)*30,{vx:-Math.cos(a)*1.4-Math.sin(a)*1.6,vz:-Math.sin(a)*1.4+Math.cos(a)*1.6,vy:1.2,g:0,l:18,s:rn(2.4,4.6),c:rn(0,1)<.5?'#ffffff':'#c9eef8'})}}
   if(einmal(S,'u1',k>=m.s+1)){for(const x of[-1,0,1])bogen(0,o.x,g+10,o.z,{a:o.a+x*.5,w:1.2,r0:10,r1:54,h:16,ki:x*9,st:0,d:x||1,l:15,c:WIN,c2:WIND});bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:6,r1:62,l:20,c:WIN,c2:WINH});puff(o.x,g+14,o.z,14,3.2,6);stern(o.x,g+26,o.z,34,WIN,10)}}
  if(art==='ko'){const t=uhr()-S.ko;if(einmal(S,'k1',t>=2))puff(o.x,g+20,o.z,10,2,5);if(t>10&&t<46&&uhr()%5===0)flocke('kugel',o.x-c*rn(0,24)+rn(-6,6),g+rn(2,6),o.z-d*rn(0,24)+rn(-6,6),{vy:.3,g:0,l:22,s:rn(2,4),c:'#e4f8ff'});if(einmal(S,'k2',t>=45))puff(o.x-c*14,g+2,o.z-d*14,9,1.8,4.6)}
  if(art==='sieg'){const t=uhr()-S.t0;if(t<20&&t>2)hose(o.x,g,o.z,14,30,t*.12,kl((20-t)/8,0,1),WIN,'#ffffff');if(t>=14){const u=kl((t-14)/10,0,1);wolke(o.x,g+10.4+1.4*Math.sin(t*.07),o.z,15*u,t*.01)}if(einmal(S,'v1',t>=16))puff(o.x,g+8,o.z,10,2.4,5)}
  if(art==='verloren'){const t=uhr()-S.t0;if(t>20){const u=kl((t-20)/20,0,1);wolke(o.x,g+47,o.z,10*u,t*.01,'#8d9ab8','#66738f');if(u>=1)for(let i=0;i<7;i++){const q=(t*.07+zu(i*3.7))%1,w=zu(i*5.1)*TAU,r=zu(i*9.3)*8;zeig('stabh',o.x+Math.cos(w)*r,g+(1-q)*40,o.z+Math.sin(w)*r,[0,1,0],[1,0,0],.45,4.4,.45,'#7fd8ff')}}}};
 // Wurfsichel: kreiselt flach, auf dem Rueckweg genauso
 WEG.a_sichel=true;PROJ.a_sichel=(p,f,g,z)=>{const v=richt(p),y=hoehe(p,g)+16,a=p.age*.62,r=14;hier(p,f,p.x,y,z);for(const[q,c,s]of[[0,WINH,1],[3.1416,WIN,1]])zeig('mond',p.x,y,z,[Math.cos(a+q),.12,Math.sin(a+q)],[-Math.sin(a+q),.1,Math.cos(a+q)],r*s,r*s,r*1.5,c);zeig('kugel',p.x,y,z,[0,1,0],[1,0,0],3,2.2,3,'#ffcb45');mal(3,p.x,g+1.4,z,17,p.age*.06,.5,WIN,'#ffffff');
  if(f.m!==uhr()){f.m=uhr();if(uhr()%3===0)bogen(0,p.x,g,z,{a:a,w:1.2,r0:10,r1:18,h:16,ki:0,st:0,d:1,l:7,c:WINH,c2:WIN});if(uhr()%4===0)flocke('kugel',p.x-v[0]*8,y,z-v[2]*8,{vy:.1,g:0,l:14,s:rn(1.4,2.6),c:'#ffffff'})}};
 ENDE.a_sichel=e=>puff(e.x,e.y,e.z,5,1.4,3.4);
 // Wirbelsturm: laufender Trichter, Blaetter und Brocken kreisen mit
 WEG.a_wind=true;PROJ.a_wind=(p,f,g,z)=>{const k=p.age,e=kl(k/6,.25,1),r=p.r*e,h=(p.r>28?68:54)*e;if(f.h===undefined)f.h=g;f.h+=(g-f.h)*.3;hier(p,f,p.x,f.h,z);const c=feind(p)?'#ff4058':WINH;mal(3,p.x,f.h+1.5,z,r*1.15,k*.05,.95,WIN,'#ffffff');mal(6,p.x,f.h+1.7,z,r,.96,.9,c,c);hose(p.x,f.h,z,r,h,k*.11,.95,WIN,'#ffffff');
  for(let i=0;i<7;i++){const u=(k*.022+i/7)%1,w=k*.34+i*2.2,q=r*(.35+.75*u);zeig(i%3?'kugel':'fels',p.x+Math.cos(w)*q,f.h+4+u*h*.86,z+Math.sin(w)*q,nrm([Math.sin(w),.6,-Math.cos(w)]),[0,1,0],i%3?2.4:4,i%3?1.9:4.4,i%3?2.4:4,i%3?(i%2?'#ffffff':'#c9eef8'):STEIN())}
  if(f.m!==uhr()){f.m=uhr();if(uhr()%2===0){const w=rn(0,TAU);ball(p.x+Math.cos(w)*r*.7,f.h+2,z+Math.sin(w)*r*.7,rn(2.4,4.4),ERDE(),{vx:Math.cos(w)*.9,vz:Math.sin(w)*.9,vy:.4,l:18})}}};
 ENDE.a_wind=e=>{puff(e.x,e.y+10,e.z,14,3,6);bogen(1,e.x,e.y+1.5,e.z,{w:3.1416,r0:6,r1:40,l:16,c:WIN,c2:WINH})};
 // Sturmsichel: stehende Windklinge, so breit wie ihr Treffer, mit zwei Nachbildern
 WEG.u_sturm=true;PROJ.u_sturm=(p,f,g,z)=>{const k=p.age,v=richt(p),e=kl(k/5,.3,1),r=p.r*e,q=[-v[2],0,v[0]];if(f.h===undefined)f.h=g;f.h+=(g-f.h)*.3;hier(p,f,p.x,f.h+16,z);[[0,WINH,1],[9,WIN,.88],[17,WIND,.72]].forEach(([b,c,s],i)=>{const R=r*1.05*s;zeig('mond',p.x-v[0]*(b+r*.55),f.h+15,z-v[2]*(b+r*.55),[v[0],.1,v[2]],q,R,R,R*2.2,c)});zeig('mond',p.x-v[0]*r*.5,f.h+19,z-v[2]*r*.5,nrm([v[0],.9,v[2]]),q,r*.95,r*.8,r*1.5,'#ffffff');
  mal(6,p.x,f.h+1.5,z,r,.9,.7,WIN,'#ffffff');if(f.m!==uhr()){f.m=uhr();const w=rn(-1,1);spane(p.x+q[0]*w*r,f.h+rn(6,24),z+q[2]*w*r,1,['#ffffff',WINH,WIN],2.4,{a:Math.atan2(-v[2],-v[0]),w:.1,h:.05});if(uhr()%3===0)flocke('kugel',p.x-v[0]*14+rn(-8,8),f.h+rn(4,14),z-v[2]*14+rn(-8,8),{vy:.2,g:0,l:18,s:rn(2,4),c:'#ffffff'})}};
 ENDE.u_sturm=e=>{stern(e.x,e.y,e.z,24,WIN,8);puff(e.x,e.y,e.z,8,2.4,4.6)};

 // ============================================================ 11 OGRUK: Erde und Stein. Staub bei jedem Schritt, Felsen brechen in drei Wellen aus dem Boden
 const ERD='#e0a860',ERDD='#6a3c1a',GLUT='#ffb040',
  // Felszacke: kommt schnell, sinkt langsam. w Richtung der Neigung
  zack=(x,g,z,w,h,u,nei,br=.62)=>{if(u<=.03)return;zeig('fels',x,g-2+h*.04,z,nrm([Math.cos(w)*nei,1,Math.sin(w)*nei]),[-Math.sin(w),.1,Math.cos(w)],h*br*(.6+.4*u),h*u,h*br*(.6+.4*u),zu(x*7+z*3)<.4?STEIN():zu(x+z)<.5?'#a87848':'#7e5430')};
 FX3.FARBE[11]=[ERD,ERDD];
 HELD[11]=(p,s,S,art,o)=>{const g=o.y,k=p.at,m=p.mv,c=Math.cos(o.a),d=Math.sin(o.a);
  if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.gs){S.gs=h;const q=h%2?6:-6,x=o.x-d*q+c*4,z=o.z+c*q+d*4;FX3.staub(x,g,z,4,ERDE(),.9);bogen(1,x,g+1.2,z,{w:3.1416,r0:2,r1:15,l:11,c:ERDE(),c2:ERDE()})}}
  if(art==='dash'&&uhr()%2===0){FX3.staub(o.x-c*8,g,o.z-d*8,2,ERDE(),1);if(uhr()%6===0)brocken(o.x-c*8,g+3,o.z-d*8,2,STEIN(),1.2)}
  if(art==='light'&&m){const x=o.x+c*30,z=o.z+d*30;if(S.nr%2){if(einmal(S,'sl',k>=m.s)){FX3.staub(o.x+c*22,g,o.z+d*22,6,ERDE(),1.4);brocken(o.x+c*26,g+4,o.z+d*26,4,STEIN(),1.8)}}else{if(einmal(S,'sl',k>=m.s)){stern(x,g+5,z,22,ERD,9);brocken(x,g+3,z,8,STEIN(),2);FX3.staub(x,g,z,8,ERDE(),1.5);S.r11=[x,z,uhr(),o.a]}}}
  if(S.r11){const t=uhr()-S.r11[2],[x,z,,a]=S.r11;if(t<0||t>44)S.r11=0;else{mal(2,x,g+1.3,z,22,kl(t/4,0,1),kl((44-t)/14,0,1),ERDD,GLUT,x);for(let i=0;i<5;i++){const w=a+(i-2)*.62,q=8+i%2*5;zack(x+Math.cos(w)*q,g,z+Math.sin(w)*q,w,12+i%2*5,kl(t/3,0,1)*kl((24-t)/9,0,1),.5)}}}
  if(art==='special'&&m){if(k>2&&uhr()%3===0){flocke('kugel',o.x-c*10+rn(-3,3),g+2,o.z-d*10+rn(-3,3),{vx:-c*1.6,vz:-d*1.6,vy:.8,g:.04,l:20,s:rn(2.6,4.6),c:ERDE()});brocken(o.x-c*9,g+2,o.z-d*9,1,STEIN(),1.2)}if(uhr()%4===0)for(const q of[-1,1])flocke('kugel',o.x+c*18-d*q*3,g+22,o.z+d*18+c*q*3,{vx:c*1.1-d*q*.6,vz:d*1.1+c*q*.6,vy:-.2,g:-.02,d:.92,l:16,s:rn(2.4,3.6),c:'#ffffff'})}
  if(art==='sturm'){const u=kl(k/4,0,1),X=o.x+c*23,Z=o.z+d*23,y=g+20+1.4*Math.sin(uhr()*.6);for(const q of[-1,1])zeig('dorn',X-d*q*7,y,Z+c*q*7,nrm([c*.55-d*q*.8,.3,d*.55+c*q*.8]),[c+d*q*.5,.25,d-c*q*.5],22*u,34*u,22*u,'#ffe2a0');   // Stierhoerner aus Wucht
   if(!S.we||S.we.t>=S.we.l)S.we=bogen(3,o.x,g,o.z,{l:9999,w:1.1,r0:9,r1:29,h:5,ki:0,st:13,c:GLUT});const w=S.we;w.x=o.x;w.y=g;w.z=o.z;w.a=o.a;w.m=uhr();w.d=1;FX3.staub(o.x-c*8,g,o.z-d*8,1,ERDE(),1.4);if(uhr()%4===0)brocken(o.x-c*8,g+2,o.z-d*8,2,STEIN(),1.6);if(uhr()%5===0)(S.sp||(S.sp=[])).push([o.x,o.z,o.a,uhr()])}
  else if(S.we){S.we.l=S.we.t;S.we=null;const x=o.x+c*18,z=o.z+d*18;bogen(1,x,g+1.4,z,{w:3.1416,r0:6,r1:44,l:17,c:ERD,c2:GLUT});stern(x,g+16,z,30,GLUT,10);brocken(x,g+4,z,9,STEIN(),2.2);FX3.staub(x,g,z,9,ERDE(),1.6)}
  if(S.sp&&S.sp.length){S.sp=S.sp.filter(q=>uhr()-q[3]<50&&uhr()>=q[3]);for(const q of S.sp)mal(2,q[0],g+1.2,q[1],13,1,kl((50-uhr()+q[3])/24,0,1),ERDD,ERDD,q[2])}
  if(art==='ult'&&m){if(k<m.s&&einmal(S,'u0',k>=2))FX3.staub(o.x,g,o.z,10,ERDE(),1.5);if(einmal(S,'u1',k>=m.s+1)){const x=o.x+c*16,z=o.z+d*16;stern(x,g+10,z,46,GLUT,12);bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:8,r1:56,l:18,c:ERD,c2:GLUT});brocken(x,g+4,z,14,STEIN(),2.8);FX3.staub(o.x,g,o.z,16,ERDE(),2)}}
  if(art==='ko'){const t=uhr()-S.ko;if(einmal(S,'k1',t>=27)){const x=o.x+c*18,z=o.z+d*18;FX3.staub(x,g,z,18,ERDE(),2);brocken(x,g+3,z,8,STEIN(),1.8);bogen(1,x,g+1.4,z,{w:3.1416,r0:8,r1:46,l:18,c:ERDE(),c2:ERD});S.k11=[x,z]}if(t>=27&&S.k11)mal(2,S.k11[0],g+1.2,S.k11[1],30,kl((t-27)/4,0,1),.9,ERDD,ERDD,1)}
  if(art==='sieg'){const t=uhr()-S.t0,i=t%118;if(i>=84&&i<110){if(uhr()%4===0){const x=o.x+c*14,z=o.z+d*14;bogen(0,x,g+14,z,{a:o.a,w:.6,r0:6+(i-84)*.5,r1:12+(i-84)*.9,h:16,ki:0,st:0,d:1,l:9,c:'#ffffff',c2:ERD})}if(uhr()%6===0)FX3.staub(o.x+rn(-16,16),g,o.z+rn(-12,12),2,ERDE(),1)}else if(t>8&&Math.sin(i*.42)*Math.sin((i-1)*.42)<0)FX3.staub(o.x,g,o.z,3,ERDE(),.9)}
  if(art==='verloren'){const t=uhr()-S.t0;if(t>24){const u=kl((t-24)/90,0,1);mal(4,o.x+c*14,g+1.2,o.z+d*14,16*u,1,.85,'#7fd0ff','#ffffff');if(uhr()%7===0){const q=uhr()%14?1:-1;flocke('kugel',o.x+c*13-d*q*4,g+25,o.z+d*13+c*q*4,{vx:c*.5-d*q*.35,vz:d*.5+c*q*.35,vy:.7,g:.11,l:26,s:rn(1.4,2.2),c:'#8fdcff'})}}}};
 // Bergwogen: drei Ringe, je Welle ein Warnkreis, dann bricht genau diese Flaeche auf
 WEG.u_wogen=true;PROJ.u_wogen=(p,f,g,z)=>{const k=p.age,RR=[54,86,116];hier(p,f,p.x,g,z);
  for(let i=0;i<3;i++){const T=12+i*26,r=RR[i],t=k-T;if(t<0){if(t>=-26)warnt(p,p.x,g+1.2+i*.1,z,r,(t+26)/26);continue}if(t>34)continue;
   mal(2,p.x,g+1.5+i*.1,z,r,kl(t/5,0,1),kl((34-t)/14,0,1),ERDD,GLUT,i*.7+.2);mal(6,p.x,g+1.7,z,r,.96,kl((16-t)/8,0,1),ERD,GLUT);
   const n=[8,13,17][i],ri=i?RR[i-1]*.9:r*.3;for(let j=0;j<n;j++){const w=j/n*TAU+i*.4+zu(j+i*20)*.2,q=mix(ri,r*.86,zu(j*3.3+i*9)),v=t-(q-ri)/r*7,u=kl(v/3,0,1)*kl((24-v)/9,0,1);zack(p.x+Math.cos(w)*q,g,z+Math.sin(w)*q,w,(20+i*6)*(.75+.6*zu(j*7.7+i)),u,.34,.66)}
   if(f['w'+i]===undefined&&t<10){f['w'+i]=1;bogen(1,p.x,g+1.6,z,{w:3.1416,r0:i?RR[i-1]*.6:6,r1:r,l:14+i*3,c:ERD,c2:GLUT});for(let j=0;j<kn(6+i*3);j++){const w=rn(0,TAU),q=rn(.4,.9)*r;brocken(p.x+Math.cos(w)*q,g+4,z+Math.sin(w)*q,2,STEIN(),2);FX3.staub(p.x+Math.cos(w)*q,g,z+Math.sin(w)*q,2,ERDE(),1.5)}stern(p.x,g+12,z,24+i*6,GLUT,10)}}};
 return{zackig,weg3,kugelblitz,zeig,mal,hose,flocke,streu,blitz,uhr,ENDE,hier,einmal,richt,hoehe,warnt,feind,zu,kl,buehne:()=>N&&RR?{T,sc,R:RR}:null,info:()=>({fl:FL.length,leb:LEB.size,da:!!N})}})();
