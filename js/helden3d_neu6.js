// Fallen Thrones - DIE SECHS NEUEN HELDEN (17 bis 22) IN 3D: Werkzeug, Bewegungen und der feinere Stil. Nur Bild, nie Spielregel. aus mit ?helden6=0
// =====================================================================================
// Baukasten: H3N.W (Ende von helden3d_neu.js). Je Held eine Datei helden3d_n6_*.js: held(ci, Masse, Stand, {}, Figur) und bewege(ci, Haltungen). Muss vor helden3d_gefuehl.js stehen, das umhuellt alle Bewegungen
// Haltung = flache Pose (H Huefte, y Huefte drehen/beugen/kippen, c Brust, n Kopf, R/L Haende, W Klinge, E Schneide, N Schild, A/B Fuesse, s Stauchung), fehlende Teile kommen aus dem Stand
// NEUER STIL (stoff6): harte Kanten, vier Lichtstufen, Spiegelband auf Metall, kuehler Saum. GL je Bauteil: 0 Stoff, bis 1 Metall, 2 leuchtet, 4 Stein, 5 Fell
// =====================================================================================
const H6=!HELDEN6.an||typeof H3N==='undefined'||!H3N?null:(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,GND,CAP,ZUS,Q,rot,orte,farb,dreh,kug,rohr,umhang,D,BEW,FIG,flach,add,mul}=W;
 const TAU=6.28318,cos=Math.cos,sin=Math.sin,S2=[-1,1],an=(b,g=0)=>{W.K=b;W.GL=g},ton=(c,f)=>farb(Q.col(c),f),misch=(a,b,t)=>Q.mixh(a,b,t);
 const GOLD='#e0aa3c',GOLD2='#a8701e',AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 // Zacke: Dorn mit drei (NIEDRIG) oder vier Kanten, ohne Boden (steckt immer in etwas drin): 9 bis 12 Dreiecke statt 24
 const zacke=(a,b,c,r,f)=>{W.neuesTeil();const n=W.fein<.6?3:4,k=Q.col(f),k2=farb(k,1.12),t=W.tx,d=W.nrm(W.sub(c,a)),h=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],u=W.quer(h,d),v=W.crs(d,u),R=(o,q)=>[...Array(n)].map((_,i)=>{const w=i/n*TAU;return t(add(o,add(mul(u,cos(w)*q),mul(v,sin(w)*q))))}),A=R(a,r),B=R(b,r*.72),S=t(c),m=t(mul(add(a,b),.5));
  for(let i=0;i<n;i++){const j=(i+1)%n;W.dr(A[i],A[j],B[j],k,k,k,m);W.dr(A[i],B[j],B[i],k,k,k,m);W.dr(B[i],B[j],S,k,k,k2,m)}};
 // Weniger Ecken auf NIEDRIG
 const eck=n=>W.fein>=1?n:Math.max(6,Math.round(n*(W.fein<.6?.6:.85)));
 // Reifen: Mitte o, Drehung R (y = Achse), Halbmesser r, Dicke d
 const reifen=(o,R,r,d,c,n=16,a0=0,a1=TAU,rz)=>orte(o,R,()=>{n=eck(n);const P=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push([cos(a)*r,0,sin(a)*(rz||r)])}rohr(P,d,c,6)});
 // flache Platte aus Punkten (x,y) mit Dicke d in z
 const platte=(P,d,c,c2)=>{W.neuesTeil();const a=Q.col(c),b=Q.col(c2||c),m=P.reduce((q,p)=>[q[0]+p[0]/P.length,q[1]+p[1]/P.length],[0,0]),t=W.tx;for(const s of[1,-1]){const M=t([m[0],m[1],s*d*1.8]),I=t([m[0],m[1],-s*40]);for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];W.neuesTeil();const f=i%2?a:b;W.dr(M,t([p[0],p[1],s*d*.3]),t([q[0],q[1],s*d*.3]),f,f,f,I)}}
  W.neuesTeil();const I=t([m[0],m[1],0]);for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],A=t([p[0],p[1],d*.3]),B=t([q[0],q[1],d*.3]),C=t([q[0],q[1],-d*.3]),E=t([p[0],p[1],-d*.3]);W.dr(A,B,C,a,a,a,I);W.dr(A,C,E,a,a,a,I)}};
 // Haut zwischen Strahlen (Fluegel, Schleier): L = Liste von Punktreihen
 const haut=(L,c,c2)=>{const a=Q.col(c),b=Q.col(c2||c),t=W.tx;W.neuesTeil();for(let i=0;i<L.length-1;i++)for(let j=0;j<L[i].length-1;j++){const p=t(L[i][j]),q=t(L[i+1][j]),r=t(L[i+1][j+1]),s=t(L[i][j+1]);W.dr(p,q,r,a,a,b);W.dr(p,r,s,a,b,b)}};
 const kette=(L,r,d,c)=>{for(let i=0;i<L.length;i++){const p=L[i];reifen(p,i%2?rot(0,1.57,0):rot(0,0,1.57),r,d,c,7)}};
 // Glieder: f Dicke, Farben
 function arme(k,o){const B=D[k],f=o.f||1;for(const[a,u,h,s]of AR){if(o.nur&&o.nur!==s)continue;an(a,o.gA||0);kug(0,0,0,3.3*f,3.2*f,3.3*f,o.arm,{n:10,m:6});dreh([[.4,2.9*f],[B.oa*.5,3*f],[B.oa,2.4*f]],{c:o.arm,n:10});an(u,o.gU||0);kug(0,0,0,2.5*f,2.4*f,2.5*f,o.unter,{n:8,m:4});dreh([[.4,2.5*f],[B.ua*.4,3*f*(o.fu||1)],[B.ua,2.2*f*(o.fu||1)]],{c:o.unter,n:10});
  if(o.hand){an(h,o.gH||0);const r=(o.hf||1)*3;kug(0,0,0,r,r*.95,r,o.hand,{n:10,m:6,e:.85});if(o.finger)for(let i=0;i<3;i++)rohr([[r*.5,(i-1)*r*.55,s*-.2*r],[r*1.25,(i-1)*r*.75,-s*.5*r],[r*1.35,(i-1)*r*.75,-s*1.25*r]],[r*.36,r*.32,o.kralle?.05:r*.22],o.kralle||o.hand,5)}}}
 function beine(k,o){const B=D[k],f=o.f||1;for(const[t,s,ft,sg]of BE){an(t,o.gT||0);dreh([[-1.2,3.4*f],[B.os*.4,3.6*f],[B.os,2.7*f]],{c:o.hose,n:10});an(s,o.gS||0);kug(.3,0,0,2.8*f,2.6*f,2.7*f,o.knie||o.hose,{n:9,m:5});dreh([[.5,2.8*f],[B.us*.4,3.2*f],[B.us,2.5*f]],{c:o.bein||o.hose,n:10});
  if(o.fuss){an(ft,o.gF||0);const q=o.ff||1;dreh([[-B.kn,4.6*q,3*q,1.7*q],[-B.kn+1.6,4.7*q,3.1*q,1.6*q],[.4,3*q,2.7*q,.5*q],[1.8,2.4*q,2.4*q,0]],{c:o.fuss,n:12,e:.84})}}}
 // ---------- Feinteile fuer den neuen Stil
 // Schale: gebogene Panzerplatte mit Randleiste und Nieten. P = [[y,rx,rz],...], a0..a1 Ausschnitt (0 = vorn)
 const schale=(P,a0,a1,o={})=>{const g=W.GL,n=o.n||7;W.GL=o.gl??.9;dreh(P,{c:o.c,n,a0,a1,auf:1,sh:o.sh||[.8,1.12]});if(o.innen!==false&&W.fein>=1){W.GL=0;dreh(P.map(([y,a,b,x,z])=>[y,a-.5,b-.5,x,z]),{c:'#15121a',n,a0,a1,auf:1})}
  W.GL=1;if(o.rand)for(const p of[P[0],P[P.length-1]]){const[y,a,b,x,z]=p,h=(o.rd||.42)*1.1;dreh([[y-h,a+.3,b+.3,x,z],[y+h,a+.3,b+.3,x,z]],{c:o.rand,n,a0,a1,auf:1})}if(o.seite&&o.rand)for(const t of[a0,a1])rohr(P.map(([y,a,b,x=0,z=0])=>[x+cos(t)*(a+.12),y,z+sin(t)*(b+.12)]),o.rd||.42,o.rand,4);
  if(o.niet){const p=P[o.np??0],m=o.nn||4;for(let i=0;i<m;i++){const t=a0+(a1-a0)*(i+.5)/m;kug((p[3]||0)+cos(t)*(p[1]+.3),p[0]+(o.ny||1),(p[4]||0)+sin(t)*(p[2]+.3),.42,.42,.42,o.niet,{n:5,m:3})}}W.GL=g};
 // Kantiger Klotz: Mitte, halbe Masse, Fase
 const klotz=(x,y,z,a,b,c,f,o={})=>W.fein<.6&&!o.n?dreh([[y-b,a,c,x,z],[y+b,a*(o.oben||1),c*(o.oben||1),x,z]],{c:o.c,n:4,a0:.7854,a1:7.0686,auf:0,sh:o.sh}):dreh([[y-b,a-f,c-f,x,z],[y-b+f,a,c,x,z],[y+b-f,a*(o.oben||1),c*(o.oben||1),x,z],[y+b,(a-f)*(o.oben||1),(c-f)*(o.oben||1),x,z]],{c:f&&o.c||o.c,n:o.n||4,a0:.7854,a1:7.0686,auf:0,sh:o.sh});
 const horn=(L,R,c,c2,n=7)=>{rohr(L,R,c,n);const m=L.length;for(let i=0;i<m-1;i++)for(const t of W.fein<.6?[.5]:[.25,.75]){const p=[0,1,2].map(j=>L[i][j]+(L[i+1][j]-L[i][j])*t),q=[0,1,2].map(j=>L[i][j]+(L[i+1][j]-L[i][j])*(t+.09)),r=R[i]+(R[i+1]-R[i])*t;rohr([p,q],[r*1.13,r*1.05],c2,n)}};

 // ---------------------------------------------------------- MATERIAL im neuen Stil. Gleiche Schalter wie stoff in helden3d_neu.js (uGl Leuchten, uBl Treffer-Blitz, uRa Saum), darum passt alles, was sich dort einhaengt
 // Wechselt ein Platz zwischen altem und neuem Held, entsteht der Stoff neu: neuT=null laesst auch stoff in helden3d_neu.js neu bauen. Sonst traegt der alte Held den neuen Stil, und glanz_licht.js haengt sein Randlicht doppelt an
 // LEICHT: 0 am Rechner, alles. 1 am Handy in Heldenwahl und Menue, ohne die feinen Muster (je Bildpunkt acht Sinus, auf dem kleinen Bild kaum zu sehen). 2 am Handy im Kampf und immer auf NIEDRIG, dazu ohne Kantenlicht.
 // Vier Lichtstufen und Metallglanz bleiben immer. Gemessen am 31.12.2026 mit sechs Neuen im Bild: der volle Stil kostet die Grafikkarte rund 6 % mehr als der alte, Stufe 2 am Handy 1 bis 3 %, auf NIEDRIG nichts
 const leicht=()=>{try{return!K3D.quality()?2:K3D.handy&&K3D.handy()?scene==='arena'?2:1:0}catch(e){return 0}};
 function stoff6(s,o){const T=Q.T;if(!s.neu6||s.neuT6!==T||s.neuM!==s.neu6||s.lt6!==leicht()){for(const L of new Set([s.neuM,s.neu6]))if(L)for(const m of L)m.dispose();s.neuT6=T;s.neuT=null;s.uGl={value:1};s.uBl={value:0};s.uRa={value:new T.Color('#ffffff')};const lt=s.lt6=leicht();s.neu6=[0,1].map(t=>{const m=new T.MeshToonMaterial({vertexColors:true,gradientMap:s.mat.gradientMap,side:T.DoubleSide,...(t?{transparent:true,opacity:.5}:{})});
   m.onBeforeCompile=q=>{q.uniforms.uGl=s.uGl;q.uniforms.uBl=s.uBl;q.uniforms.uRa=s.uRa;q.vertexShader='attribute float gl;varying float vGl;varying vec3 vOrt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=gl;vOrt=position;');
    q.fragmentShader='uniform float uGl;uniform float uBl;uniform vec3 uRa;varying float vGl;varying vec3 vOrt;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
     {vec3 V0=normalize(vViewPosition),hf=V0;${lt>1?'':'vec3 fn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));if(dot(fn,normal)<0.)fn=-fn;'}
     float me=clamp(vGl,0.,1.)*step(vGl,1.5),st=step(3.5,vGl)*step(vGl,4.5),fe=step(4.5,vGl)*step(vGl,5.5);
     vec3 nn=${lt>1?'normal':'normalize(mix(normal,fn,st>.5?.75:me>.05?.55:.2))'};float li=0.;
     #if NUM_DIR_LIGHTS > 0
      hf=normalize(V0+directionalLights[0].direction);li=dot(nn,directionalLights[0].direction);
     #endif
     vec3 g=diffuseColor.rgb;
     ${lt?'float mu=st>.5?.92:fe>.5?.9:.97;':`float mu=st>.5?.9+.16*sin(vOrt.x*2.3+sin(vOrt.y*1.7)*2.)*sin(vOrt.z*2.1+vOrt.y*1.3):fe>.5?.86+.26*sin(vOrt.x*5.+vOrt.z*5.+sin(vOrt.y*.9)*2.):me>.3?.97+.06*sin(vOrt.x*6.+vOrt.z*6.):.96+.06*sin(vOrt.y*7.5)*sin((vOrt.x+vOrt.z)*7.5);`}
     g*=mu;
     float hell=.36*smoothstep(-.12,-.02,li)+.28*smoothstep(.22,.32,li)+.24*smoothstep(.54,.64,li)+.14*smoothstep(.84,.9,li);
     vec3 c=outgoingLight*.42+g*(vec3(.13,.15,.21)+vec3(1.02,.95,.84)*hell*.72);
     float hz=nn.y*.9+nn.x*.25,um=.5*smoothstep(-.05,.02,hz)*(1.-smoothstep(.25,.6,hz))+.7*smoothstep(.62,.78,hz);
     c+=me*um*(c*.75+vec3(.02,.03,.045));float sp=max(dot(nn,hf),0.);c+=me*(.7*smoothstep(.955,.975,sp)+.16*smoothstep(.86,.91,sp));
     ${lt>1?'':'float ka=smoothstep(.25,.9,length(fwidth(normal))*2.2)*step(.05,me+st);c+=ka*(c*.5+.03);'}
     float ra=1.-max(dot(normal,V0),0.);c+=(mix(g*1.3,uRa*.5,me)+vec3(.05,.09,.15))*smoothstep(.62,.72,ra)*smoothstep(-.15,.35,li);
     c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.24),vec3(0.));
     if(vGl>1.5&&vGl<2.5)c=diffuseColor.rgb*uGl;
     outgoingLight=mix(c,vec3(1.),uBl);}
     #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'comic6'+lt;return m})}
  s.neuM=s.neu6;const m=s.neu6[o.al<1?1:0],f=s.bl||0;s.uBl.value=f;m.emissive.setRGB(o.hell||0,o.hell||0,o.hell||0);return m}

 // ---------------------------------------------------------- ANMELDEN UND BEWEGEN
 const {hol,mi,auf,ab,weich,spur,OFS:O,schritt,klemm,mm}=W,LEER={H:[0,0,0],y:[-.2,.02,0],c:[-.1,.04,0],n:[0,0,0],R:[4,-5,11],L:[5,-4,-10],W:[.3,.9,.3],E:[1,-.3,0],N:[.9,.1,-.4],A:[-3,0,5,0],B:[4,0,-5,0],s:[1,0,0]};
 const STAND={},zusatz={};
 // m Masse, o.dicht < 1 = weniger Ecken auf HOCH (Dreiecks-Grenze)
 // bau darf eine Funktion mit yield sein: im SURVIVAL entstehen die Formen daraus in kleinen Stuecken (evo3d_n6.js). BAUE: der Bau je Held
 const BAUE={};
 function held(ci,m,ST,_,bau){BAUE[ci]=bau;D[ci]=Object.assign({kk:1,bl:1,hh:14,ta:3,ha:12,kh:16,sh:[9,8],bm:6,oa:7,ua:7.2,hw:3.6,os:6.8,us:7,kn:2.4,ro:5,kl:1,takt:2.2,zier:false,fx:false},m,{zusatz:x=>{if(zusatz[ci])zusatz[ci](x)}});STAND[ci]=Object.assign({},LEER,ST);
  FIG[ci]=C=>{const f=W.stand().fein,d=DICHT[ci];let a=null;if(d){a=W.stand();W.stand(Object.assign({},a,{fein:f<1?d[1]:d[0]}))}W.K=0;W.GL=0;const r=bau(C);if(r&&r.next)while(!r.next().done);if(d)W.stand(Object.assign(W.stand(),{fein:f}))};bewege(ci,{});W.neu(ci);if(H3D.NEU[ci])H3D.NEU[ci].stoff=stoff6}
 const DICHT={};
 const beineL=(Z,ph,g,h,w,b,x0)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,a=schritt(ph,g,h,fx,fz,w.sp),c=schritt(ph+.5,g,h,fx,fz,w.sp),r=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=a[0]+x0;Z[A+1]=a[1];Z[A+2]=b+a[2];Z[A+3]=a[3]*r;Z[B]=c[0]+x0;Z[B+1]=c[1];Z[B+2]=-b+c[2];Z[B+3]=c[3]*r;return Z};
 // P: Haltungen aus/hit (Angriff), aus2/hit2 (jeder zweite), sa/sb (Spezial), ua/ult (Ultimate), lauf (Arme beim Laufen), dash, sieg, traur. o: g Schrittweite, h Hub, b Spur, schwebt, wieg Atmen, ruettel Ultimate laeutet, stufe(p) welcher Angriff
 function bewege(ci,P,o={}){const S0=STAND[ci],m=q=>flach(Object.assign({},S0,q)),I=m({}),b=o.b||Math.abs(S0.A[2])*.8,hw=o.schwebt;const X={};
  const DEF={aus:{H:[-2,-1,0],y:[-.7,-.05,0],c:[-.6,-.05,0],R:[-3,8,13],W:[-.5,.85,.3],s:[.95,0,0]},hit:{H:[3,-1.6,0],y:[.4,.2,0],c:[.4,.16,0],R:[14,-2,5],W:[.95,.1,-.2],s:[1.04,0,0]},
   sa:{H:[-1.5,-2,0],c:[0,-.2,0],R:[1,11,11],L:[1,11,-11],W:[0,1,.2],s:[.93,0,0]},sb:{H:[2.5,-2,0],y:[0,.2,0],c:[0,.24,0],R:[13,-2,7],L:[13,-2,-7],W:[.8,.3,.2],s:[1.04,0,0]},
   ua:{H:[-1,-3,0],y:[0,.24,0],c:[0,.2,0],n:[0,.2,0],R:[7,-6,7],L:[7,-6,-7],s:[.88,0,0]},ult:{H:[0,1.4,0],c:[0,-.22,0],n:[0,-.3,0],R:[2,14,12],L:[2,14,-12],W:[0,1,.2],s:[1.08,0,0]},lauf:{},
   dash:{H:[3,-3,0],y:[-.2,.5,0],c:[-.1,.2,0],n:[0,-.35,0],R:[-6,-2,12],L:[-6,-2,-12],W:[-.8,.3,.4],s:[.95,0,0]},tr:{H:[-3,-1.4,0],y:[-.2,-.24,.08],c:[0,-.3,.08],n:[.15,-.4,.12],R:[2,1,15],L:[2,1,-15],s:[.94,0,0]},
   k1:{H:[-4,3,0],y:[.3,-.4,.25],c:[.2,-.35,.1],n:[0,-.4,.2],R:[3,8,13],L:[4,8,-13],A:[4,6,6,-.6],B:[6,8,-5,-.8],s:[1.06,.45,8]},k3:{H:[-2,-1,0],y:[.1,0,.05],c:[.06,-.06,.04],n:[.5,-.1,.1],R:[-2,-2,16],L:[0,0,-16],W:[.1,.1,1],A:[.5,0,7,-.3],B:[2,0,-6,-.5],s:[1,1.5,S0.liegt||5]},
   traur:{H:[-1,-4.5,0],y:[0,.34,0],c:[0,.32,0],n:[0,.5,0],R:[8,-6,5],L:[8,-6,-5]}};
  for(const k in DEF)X[k]=m(Object.assign({},DEF[k],P[k]));X.sieg=P.sieg?m(P.sieg):X.ult;for(const k in P)if(!X[k])X[k]=m(P[k]);X.k2=mi(X.k1,X.k3,.9);
  const atme=(Z,w,f=1)=>{const a=sin(w.tk*(o.takt||.05)+ci),c=sin(w.tk*.026+ci);Z=Z.slice();Z[O.H+1]+=(hw||.4)*a*f;Z[O.H+2]+=.5*c*f;Z[O.c+1]+=.03*a*f;Z[O.R+1]+=.5*a*f;Z[O.L+1]+=.45*sin(w.tk*(o.takt||.05)+ci-.7)*f;Z[O.n]+=.13*sin(w.tk*.017);Z[O.s]+=.012*a*f;return Z};
  const B={
   steh(k,q,S,w){return atme(I,w)},
   lauf(k,q,S,w){const c=cos(S.ph*TAU),s=sin(S.ph*TAU),d=cos(S.ph*TAU*2);let Z=hw?atme(X.lauf,w):beineL(X.lauf,S.ph,o.g||7.6,o.h||3.8,w,b,-.5);if(!hw)Z[O.H+1]+=-1.2+.8*d;Z[O.H]+=1;Z[O.y]-=.13*c;Z[O.y+1]+=hw?.12:.1;Z[O.y+2]+=(o.watschel||.04)*s;Z[O.c]+=.2*c;Z[O.c+1]+=.06;Z[O.c+2]-=(o.watschel||.04)*.8*s;Z[O.R]-=1.6*c;Z[O.R+1]+=.35*d;Z[O.L]+=1.6*c;Z[O.L+1]+=.35*d;Z[O.s]+=.015*d;return Z},
   light(k,q,S,w,p,v){const n=o.stufe?o.stufe(p,S):S.nr%2?2:1,x=n>1&&X['aus'+n]?n:'',a=X['aus'+x],h=X['hit'+x];let Z=spur([[0,v],[q.s-1,a,auf],[q.s+.8,h,ab],[q.s+4,mi(h,I,-.06),auf],[q.e,mi(h,I,.72)]],k);if(o.dreh===n&&k>q.s-2){Z=Z.slice();Z[O.y]+=TAU*weich(klemm((k-q.s+2)/9,0,1))}return w.v>.5&&!hw?beineL(Z,S.ph,(o.g||7.6)*.85,o.h||3.8,w,b,-.5):Z},
   special(k,q,S,w,p,v){return spur([[0,v],[q.s-1,X.sa,auf],[q.s+1,X.sb,ab],[q.e-2,mi(X.sb,I,.15)],[q.e+4,I]],k)},
   sturm(k){return X.dash},
   dash(k,q,S,w,p){let Z=hw?X.dash.slice():beineL(X.dash,k*.1,9,4.6,{v:1,vf:p.dashD<0?-1:1,vs:0,sp:0},b,-.5);if(p.dashD<0){Z[O.y+1]=-.25;Z[O.n+1]=.2}Z[O.s]*=.85+.17*auf(klemm(k/5,0,1));return Z},
   ult(k,q,S,w,p,v){let Z=spur([[0,v],[5,X.ua,auf],[q.s,X.ult,auf],[q.e-4,X.ult],[q.e+4,I]],k);if(o.ruettel&&k>q.s-4){Z=Z.slice();const f=sin(k*.42);Z[O.y+2]+=.14*f;Z[O.c+2]+=.12*f;Z[O.W+2]+=.5*f}return Z},
   hit(k){return spur([[0,X.tr,auf],[5,X.tr],[12,I]],k)},
   ko(k,q,S,w,p,v){return spur([[0,v],[8,X.k1,auf],[17,X.k2,ab],[22,mi(X.k3,X.k1,.12)],[28,X.k3]],k)},
   sieg(k,q,S,w){const t=k%64,h=t<26?sin(t/26*PI6):0;let Z=spur([[0,I],[7,X.ua,auf],[16,X.sieg,auf]],k).slice();if(k>7){Z[O.s+2]=h*(hw?3:6);Z[O.y+2]+=.06*sin(k*.1)}return Z},
   verloren(k){return spur([[0,I],[18,X.traur,weich]],k)},
   flug(k,q,S,w){return atme(X.flug||X.dash,w,1.6)}};
  Object.assign(B,o.f?o.f(X,I,B):{});
  BEW[ci]=(art,p,S,w)=>{S.frei=1;S.vorn=1;S.auf=26;if(S.von&&Math.abs(S.von[O.y])>PI6){S.von=S.von.slice();S.von[O.y]=Math.atan2(sin(S.von[O.y]),cos(S.von[O.y]))}const q0=p.mv||{s:6,a:4,r:11},q=art==='ult'?{s:q0.s,a:Math.min(q0.a,12),r:Math.min(q0.r,20)}:q0,k=art==='ko'?w.tk-S.ko:art==='sieg'||art==='verloren'?w.tk-S.t0:p.at;return(B[art]||B.steh)(k,{s:q.s,a:q.a,r:q.r,e:q.s+q.a+q.r},S,w,p,S.von||I)}}
 const PI6=Math.PI;
 // Hat dieser Held gerade so ein Ding im Spiel? Gilt auch beim Gast, dort gibt es nur das Geschoss
 const hat=(p,t)=>!!(typeof Wv!=='undefined'&&Wv&&Wv.proj&&Wv.proj.some(q=>q.t===t&&q.o===p.slot));
 // Knochen b um den Punkt v (im Raum von M, Ursprung o) mit R drehen
 const gelenk=(x,b,M,o,v,R)=>{const F=mm(M,R);x.setz(b,F,W.sub(W.add(o,W.ap(M,v)),W.ap(F,v)))};
 return{T:{},STAND,BAUE,schale,klotz,horn,hat,gelenk,ZUS:W.ZUS,ORB:W.ORB,W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,bewege,zusatz,DICHT,O,mi,klemm,rot,mm}})();
