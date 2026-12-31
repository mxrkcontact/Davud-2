// Fallen Thrones - GLANZ, Teil Himmel: TAGESZEIT je Runde mit Wolken unter der Insel (355, Z6) und bewegtes WASSER, LAVA, EIS im Abgrund (350, Z7). Nur Bild
// =====================================================================================
// TAGESZEIT: je Runde Morgen, Abend oder Nacht (Wv.tz 1 bis 3, 0 = wie bisher). Allein zufaellig, online waehlt der Host und schickt den Wert mit der Runde (arCfg.tz).
//  Sie faerbt Grundlicht, Sonne, Nebel, Abgrund und die Farbstimmung (glanz.js). Das kostet nichts und bleibt die ganze Runde, auch wenn die Automatik senkt;
//  Wolken, Sonne und Mond (Grafikkarte) fallen dagegen beim Senken weg (Stufe 2). Z6a Wolken unter der Insel, Z6b dazu Wolkenschatten ueber der Karte, Z6c nur Farben
// ABGRUND: die grosse Flaeche unter der Insel bekommt auf HOCH einen eigenen Stoff: Atlantis Meer mit zwei gegenlaeufigen Lichtnetzen und Schaum am Ufer,
//  Asche Lava mit pulsierender Glut und Adern, Eiskrone Eis mit Rissen und einem Glanzfleck, der mit der Kamera wandert, Totenwald Moor mit Schlieren.
//  Z7a ruhig, Z7b lebhaft. Eine 256er Rausch-Textur fuer alles, einmal erzeugt
const GLZH=(()=>{
 // ---------------------------------------------------------- TAGESZEIT
 // amb/ai Grundlicht (Farbe, Faktor), sun/si Sonne, fog Nebel und Abgrund (Farbe, Anteil), ton Farbstimmung (Farbe, Anteil, Deckkraft), wo Wolkenfarbe, sm Sonne/Mond
 const TZ=[null,
  {n:'MORGEN',amb:'#ffe6f2',ai:.97,sun:'#ffe2bc',si:1,fog:['#ffc8b4',.3],ton:['#ffb48a',.4,.24],wo:'#fff0ea',sm:'#ffd8a0'},
  {n:'ABEND',amb:'#ecd6f2',ai:.9,sun:'#ffb478',si:1.04,fog:['#ff8a5c',.36],ton:['#ff7a3a',.5,.3],wo:'#ffc0a0',sm:'#ff9040'},
  {n:'NACHT',amb:'#a4b8ff',ai:.8,sun:'#c4d4ff',si:.62,fog:['#1c2c54',.55],ton:['#3050c0',.5,.26],wo:'#7c90c0',sm:'#e8f0ff'},
  // nur Arena TOTENWALD (karten_tore.js setzt V.tz=4): Schatten violett, Mondlicht giftgruen, Nebel wie Moor. Nie im Zufall
  {n:'MOORNACHT',amb:'#bca6ff',ai:1,sun:'#dcecd8',si:.9,fog:['#2a3a46',.62],ton:['#6a56b4',.36,.2],wo:'#8fa898',sm:'#e6ffd4'}];
 let fest=0;const zufall=()=>fest||1+Math.floor(Math.random()*3);   // fest: zum Pruefen eine Tageszeit erzwingen (GLZH.fest(n))
 // Online: der Host legt sie fest (wie die Kamera in kamera_nah.js). Allein: zufaellig
 {const cf0=arCfg;arCfg=function(){const c=cf0();c.tz=GLZ.v(6)==='o'?0:zufall();return c}
  const sa0=startArena;startArena=function(cfg){const r=sa0.apply(this,arguments);if(Wv&&Wv.arena)Wv.tz=cfg&&cfg.tz!=null?cfg.tz|0:GLZ.v(6)==='o'?0:zufall();return r}}
 let cur=null;   // {V, tz, wd, bg (Grundfarbe des Abgrunds)}
 const tzV=V=>{if(!V||!V.arena||!V.v3||!A3D.q||!A3D.q())return null;   // NIEDRIG: keine Tageszeit (364)
 const t=V.tz|0;return t>=1&&t<=4&&GLZ.v(6)!=='o'?TZ[t]:null};
 const C3=(T,h)=>new T.Color(h);
 {const L=A3D.LOOK,b0=L.beleuchte;L.beleuchte=function(wd,q,u=0){b0.call(this,wd,q,u);const V=Wv;if(scene!=='arena'||!cur||cur.V!==V)return;const z=tzV(V);if(!z)return;
  const{T,hemi,sun,scene:S}=A3D.teile();hemi.color.multiply(C3(T,z.amb));hemi.intensity*=z.ai;sun.color.multiply(C3(T,z.sun));sun.intensity*=z.si;
  if(S&&S.fog&&cur.bg){const c=cur.bg.clone().lerp(C3(T,z.fog[0]),z.fog[1]);S.fog.color.copy(c);if(S.background&&S.background.isColor)S.background.copy(c)}}}
 // ---------------------------------------------------------- RAUSCH-TEXTUR 256: r Lichtnetz (Voronoi-Kanten), g weicher Rausch, b Adern. Kachelt nahtlos
 let NT=null;function rausch(T){if(NT)return NT;const N=256,D=new Uint8Array(N*N*4),hs=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)^0x5bf03635;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(a,b)=>hs(((a%p)+p)%p+s*977,((b%p)+p)%p+s*131);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
  const fbm=(x,y,s)=>{let a=0,w=.5,f=1;for(let o=0;o<4;o++){a+=w*vn(x*f,y*f,4*f,s+o);w*=.5;f*=2}return a/.9375};
  const Z=6,PX=[],PY=[];for(let j=0;j<Z;j++)for(let i=0;i<Z;i++){PX.push((i+.15+.7*hs(i,j))/Z);PY.push((j+.15+.7*hs(j+9,i))/Z)}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N;let d1=9,d2=9;const ci=Math.floor(u*Z),cj=Math.floor(v*Z);
   for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const I=((ci+a)%Z+Z)%Z,J=((cj+b)%Z+Z)%Z,k=J*Z+I;const dx=u-(PX[k]+(ci+a-I)/Z),dy=v-(PY[k]+(cj+b-J)/Z);const d=Math.hypot(dx,dy);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
   const e=Math.min(1,(d2-d1)*Z*3.2),g=fbm(u*4,v*4,3),r2=Math.abs(fbm(u*4,v*4,11)-.5)*2,o=(y*N+x)*4;
   D[o]=Math.round((1-e)*(1-e)*255);D[o+1]=Math.round(g*255);D[o+2]=Math.round(Math.pow(Math.max(0,1-r2*5),2)*255);D[o+3]=255}
  NT=new T.DataTexture(D,N,N,T.RGBAFormat);NT.wrapS=NT.wrapT=T.RepeatWrapping;NT.magFilter=T.LinearFilter;NT.minFilter=T.LinearMipmapLinearFilter;NT.generateMipmaps=true;NT.needsUpdate=true;return NT}
 // ---------------------------------------------------------- ABGRUND (350)
 const AV=`varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`;
 const AF=`uniform sampler2D uN;uniform vec3 uC;uniform vec3 uM;uniform float uT;uniform float uK;uniform float uL;uniform vec4 uI;uniform vec3 uCam;varying vec3 vW;
#include <fog_pars_fragment>
void main(){vec2 p=vW.xz;vec3 c=uC;float t=uT;
 vec2 q=p-clamp(p,uI.xy,uI.zw);float d=length(q);   // Abstand zur Insel
 if(uK<.5){   // Meer: zwei gegenlaeufige Lichtnetze, Schaum am Ufer
  float a=texture2D(uN,p/310.+vec2(t*.00042,t*.00027)).r,b=texture2D(uN,p/250.-vec2(t*.00031,-t*.00038)).r,n=texture2D(uN,p/900.+t*.0001).g;
  c*=.86+.3*n;c+=vec3(.55,.95,1.)*(pow(a*b,1.4)*(.75+.5*uL)+pow(a,6.)*.18);
  float s=texture2D(uN,vec2(d*.01-t*.0016,(p.x+p.y)*.004)).g;c=mix(c,vec3(.92,1.,1.),smoothstep(.5,.62,s)*(1.-smoothstep(4.,26.+12.*uL,d))*.85+(1.-smoothstep(0.,5.,d))*.5);}
 else if(uK<1.5){   // Lava: dunkle Kruste, Adern und Glut pulsieren
  float g=texture2D(uN,p/420.+vec2(t*.00012,0.)).g,v=texture2D(uN,p/330.-vec2(0.,t*.0001)).b,v2=texture2D(uN,p/140.+vec2(t*.0002,t*.00009)).b,pu=.72+.28*sin(t*.045+g*7.);
  vec3 kr=uC*.55,gl=vec3(1.,.42,.08),hi=vec3(1.,.86,.35);float a=clamp(v*1.15+v2*.55*uL,0.,1.)*pu;c=mix(kr*(.8+.4*g),gl,a);c=mix(c,hi,smoothstep(.7,1.,a));c+=gl*(1.-smoothstep(0.,40.,d))*.45*pu;}
 else if(uK<2.5){   // Eis: Risse, Schimmer und ein Glanzfleck, der mit der Kamera wandert
  float r=texture2D(uN,p/280.).r,g=texture2D(uN,p/600.).g;c*=.9+.25*g;c=mix(c,vec3(.92,.98,1.),pow(r,3.)*.35);
  vec2 sp=uCam.xz;float h=exp(-dot(p-sp,p-sp)/(170.*170.));float f=texture2D(uN,p/60.+t*.0004).g;c+=vec3(.75,.88,1.)*(h*.55+h*smoothstep(.72,.85,f)*.8*uL);}
 else{   // Moor: Schlieren und dunkle Flecken, langsam
  float g=texture2D(uN,p/360.+vec2(t*.00008,t*.00005)).g,w=texture2D(uN,p/180.-vec2(t*.00013,0.)).g;c*=.88+.3*g;c+=vec3(.25,.4,.2)*smoothstep(.6,.75,w)*.35*uL;}
 gl_FragColor=vec4(c*uM,1.);
#include <fog_fragment>
}`;
 function abgrundStoff(T){return new T.ShaderMaterial({vertexShader:AV,fragmentShader:AF,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{uN:{value:null},uC:{value:new T.Color()},uM:{value:new T.Color(1,1,1)},uT:{value:0},uK:{value:0},uL:{value:0},uI:{value:new T.Vector4()},uCam:{value:new T.Vector3()}}])})}
 // ---------------------------------------------------------- WOLKEN (355): zwei Schichten unter der Insel, verschieden schnell (Parallaxe), dazu Sonne oder Mond als Spiegelbild im Abgrund
 const WV=`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
 const WF=`uniform sampler2D uN;uniform vec3 uC;uniform float uT;uniform float uA;uniform vec2 uV;uniform float uS;uniform vec2 uF;uniform vec3 uCam;varying vec3 vW;
void main(){vec2 p=vW.xz/uS+uV*uT;float n=texture2D(uN,p).g*.65+texture2D(uN,p*2.3+.37).g*.35;float a=smoothstep(.42,.7,n)*uA;
 float e=length(vW-uCam);a*=1.-smoothstep(uF.x,uF.y,e);if(a<.01)discard;gl_FragColor=vec4(uC*(.85+.3*n),a);}`;
 function wolkenStoff(T){return new T.ShaderMaterial({vertexShader:WV,fragmentShader:WF,transparent:true,depthWrite:false,fog:false,uniforms:{uN:{value:null},uC:{value:new T.Color()},uT:{value:0},uA:{value:.5},uV:{value:new T.Vector2()},uS:{value:900},uF:{value:new T.Vector2(900,1800)},uCam:{value:new T.Vector3()}}})}
 const SV=`varying vec2 vU;void main(){vU=position.xy*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  SF=`uniform vec3 uC;uniform float uA;varying vec2 vU;void main(){float d=length(vU);if(d>1.)discard;float k=smoothstep(1.,.36,d)*.45+smoothstep(.4,.34,d)*.7;gl_FragColor=vec4(uC*k*uA,1.);}`;
 function sonneStoff(T){return new T.ShaderMaterial({vertexShader:SV,fragmentShader:SF,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uC:{value:new T.Color()},uA:{value:1}}})}
 GLZ.ph.push(T=>[abgrundStoff(T),wolkenStoff(T),sonneStoff(T)]);
 // ---------------------------------------------------------- AUFBAU (buildWorld)
 let W=null;   // {V, ab (Stoff), pl (Flaeche), wo [Netze], so (Sonne), sch (Schatten), q}
 GLZ.wh.push((g,V,q,wd,o)=>{const{T,BOT,DIST}=A3D.teile(),z=tzV(V);cur={V,bg:o.bg.clone(),wd};W={V,q,wd,wo:[],ab:null,pl:o.pl,so:null,sch:null,abBas:o.pl.material};
  if(z){const c=o.pl.material.color;if(c)c.lerp(C3(T,z.fog[0]),z.fog[1]*(wd===0?.3:.6))}   // Abgrund (einfacher Stoff) in der Tageszeit
  if(!q)return;const N=rausch(T);
  if(GLZ.v(7)!=='o'){const m=abgrundStoff(T),U=m.uniforms;U.uN.value=N;U.uC.value.copy(o.pl.material.color);U.uK.value=wd;K3D.M.burg3?U.uI.value.set(1e5,1e5,1e5,1e5):U.uI.value.set(0,0,o.WX,o.WZ);/* BURG GEGEN BURG: kein Schaum am Ufer, dort steht die Kamera so nah am Rand, dass er ein weisser Balken waere */W.ab=m;g.userData.mats.push(m)}
  if(z&&GLZ.v(6)!=='o'&&GLZ.v(6)!=='c'){for(const[y,s,vx,vy,al]of[[BOT+16,1100,.00011,.00005,.55],[BOT+46,760,-.00016,.00009,.42]]){const m=wolkenStoff(T),U=m.uniforms;U.uN.value=N;U.uC.value.set(z.wo);U.uS.value=s;U.uV.value.set(vx,vy);U.uA.value=al*(wd===0?.8:1);U.uF.value.set(DIST+200,DIST+1100);
    const p=new T.Mesh(new T.PlaneGeometry(5200,4600),m);p.rotation.x=-Math.PI/2;p.position.set(o.WX/2,y,o.WZ/2);p.renderOrder=.6;p.frustumCulled=false;g.add(p);g.userData.mats.push(m);W.wo.push(p)}
   const m=sonneStoff(T);m.uniforms.uC.value.set(z.sm);const s=new T.Mesh(new T.PlaneGeometry(1,1),m);s.rotation.x=-Math.PI/2;s.scale.set(240,240,1);s.renderOrder=.55;s.frustumCulled=false;g.add(s);g.userData.mats.push(m);W.so=s}
  if(z&&GLZ.v(6)==='b'){const m=wolkenStoff(T),U=m.uniforms;U.uN.value=N;U.uC.value.set('#0c1020');U.uS.value=700;U.uV.value.set(.00012,.00006);U.uA.value=.17;U.uF.value.set(DIST+400,DIST+1300);
   const p=new T.Mesh(new T.PlaneGeometry(4200,3800),m);p.rotation.x=-Math.PI/2;p.position.set(o.WX/2,150,o.WZ/2);p.renderOrder=2.5;p.frustumCulled=false;g.add(p);g.userData.mats.push(m);W.sch=p}});
 // ---------------------------------------------------------- JEDES BILD: nur Uniform-Zahlen
 // uCam: Glanzfleck auf dem Eis, liegt vor der Kamera und wandert mit ihr
 function lebe(V,q,me){if(!W||W.V!==V)return;const{cam}=A3D.teile(),t=GLZ.U.t,lb=GLZ.v(7)==='b'?1:0;
  const ab=W.ab&&GLZ.an(7);if(W.pl&&W.ab){const m=ab?W.ab:W.abBas;if(W.pl.material!==m)W.pl.material=m}
  if(ab){const U=W.ab.uniforms;U.uT.value=t;U.uL.value=lb;{const f=W.ab.uniforms.uCam.value;cam.getWorldDirection(f);const l=Math.hypot(f.x,f.z)||1;f.set(cam.position.x+f.x/l*620,0,cam.position.z+f.z/l*620)}const z=tzV(V);if(z){U.uM.value.set(z.amb).lerp(U.uM.value.set(1,1,1),.55)}}
  const wa=GLZ.an(6);for(const p of W.wo){p.visible=wa;if(wa){const U=p.material.uniforms;U.uT.value=t;U.uCam.value.copy(cam.position)}}
  if(W.sch){W.sch.visible=wa;if(wa){const U=W.sch.material.uniforms;U.uT.value=t;U.uCam.value.copy(cam.position)}}
  if(W.so){W.so.visible=wa;if(wa){const{BOT}=A3D.teile();cam.getWorldDirection(W.so.position);const f=W.so.position,l=Math.hypot(f.x,f.z)||1;W.so.position.set(cam.position.x+f.x/l*900,BOT+2,cam.position.z+f.z/l*900)}}}
 GLZ.hooks.push((V,q,me)=>GLZ.zeit(6,()=>lebe(V,q,me)));
 // Farbstimmung (glanz.js) holt sich die Tageszeit: [Farbe, Anteil, Deckkraft]
 function ton(V){const z=tzV(V);return z?z.ton:null}
 return{TZ,ton,fest:n=>{fest=n|0},tz:V=>(V&&V.tz)|0,name:V=>{const z=tzV(V);return z?z.n:'TAG'}}})();
