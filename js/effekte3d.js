// Fallen Thrones - EFFEKTE IN 3D fuer das 3 gegen 3: Schwertbogen, Stosswellen, Staub, Splitter, Einschlaege. Nur Bild, nie Spielregel
// =====================================================================================
// helden3d.js ruft je Bild begin() und end(), die Figuren melden sich ueber held(). Ausgeloest wird alles aus Daten, die jedes Geraet schon hat
// (Ereignisse ueber execEvent, Geschosse in Wv.proj, p.flash), darum sehen Gaeste dasselbe. Alles liegt in wenigen festen Netzen:
//   ballen = Staub und Rauch (feste Comic-Kugeln), span = Funken und Splitter, boegen = Schwertboegen und Wellen, sterne = Einschlaege
const FX3=(()=>{
 const A={an:false,HELD:{},ARC:{},FARBE:{},BOX:{},PROJ:{},WEG:{},TEIL:[],weg:()=>false,merk:()=>({}),box:(q,b)=>b,held(){},staub(){},begin(){},end(){},release(){},treffer(){},proben:()=>[]};
 if(typeof H3N==='undefined'||!H3N)return A;
 const YS=K3D.YS,NB=130,NS=140,NF=18,NT=10,ND=20,NR=3,bt=()=>H3D.takt(),neu=ci=>!!H3D.NEU[ci];
 let T=null,sc=null,q=1,N=null,lt=-1,zf=1;                           // N = Netze, lt = letzter Schritt
 const bal=[],spa=[],bog=[],ste=[],dek=[],rn=(a,b)=>a+Math.random()*(b-a),hg=(x,z)=>K3D.hAt(x,z/YS);
 A.an=true;
 // ---------------------------------------------------------- NETZE
 // Bogen: u laeuft am Winkel entlang, v von innen nach aussen. art 0 Schwertbogen, 1 Welle am Boden, 2 Lichtsaeule, 3 Schutzwelle vor dem Schild, 4 kreisende Sichel (Kopf bei a-w), 5 stehender Ring
 const VS=`uniform float uT;uniform vec4 uA;uniform vec4 uB;varying vec2 vU;void main(){vU=uv;float a=uA.x+(uv.x*2.-1.)*uA.y,r=mix(uA.z,uA.w,uv.y);vec3 p=vec3(cos(a)*r,uB.x+uB.y*(uv.x*2.-1.)+uB.z*uv.y,sin(a)*r);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;if(uT<.5||uT>2.5&&uT<4.5){m.z+=62.;vec4 v=projectionMatrix*m;gl_Position.z=v.z/v.w*gl_Position.w;}}`,
  FS=`uniform float uK;uniform float uD;uniform float uL;uniform float uT;uniform vec3 c0;uniform vec3 c1;varying vec2 vU;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
  void main(){float a=0.;vec3 c=c0;
   if(uT<.5){float p=uD>0.?vU.x:1.-vU.x,he=min(1.,uK*5.+.3),te=smoothstep(.22,1.,uK)*.97;   // der Kopf ist in drei Bildern herum, der Schweif laeuft nach
     float w=clamp((p-te)/max(.02,he-te),0.,1.),f=p<he&&p>te?1.:0.,br=pow(w,.75)*smoothstep(0.,.1,1.-w*w*.97)*(.55+.45*sin(p*3.1416));
     float in0=1.-.8*br+n(vec2(p*24.,uK*6.))*.12*(1.-w);
     if(f>.5&&vU.y>in0){float t=(vU.y-in0)/max(.001,1.-in0);c=t>.955?c1:t>.6?vec3(1.):t>.38?mix(c0,vec3(1.),.5):t>.1?c0:c1;a=uK>.75?1.-(uK-.75)/.25:1.;}
     else{a=.34*(1.-uK*3.2)*smoothstep(.1,.9,vU.y);c=c0;}if(a<.01)discard;}
   else if(uT<1.5){float b=mix(.34,.04,uK),o=1.-.06*n(vec2(vU.x*46.,1.));if(vU.y>o||vU.y<o-b)discard;float t=(vU.y-o+b)/b;c=t>.55?vec3(1.):t>.25?c0:c1;a=(1.-uK*uK)*(t>.25?1.:.6);}
   else if(uT<2.5){float s=n(vec2(vU.x*14.,vU.y*3.-uK*9.));a=(1.-vU.y)*(.25+.55*step(.45,s))*uD;c=s>.62?vec3(1.):c0;}
   else if(uT>4.5){float o=1.-.3*n(vec2(vU.x*40.,uK*7.));if(vU.y>o||vU.y<.35)discard;c=vU.y>o-.22?vec3(1.):c0;a=.8*uD;}
   else if(uT>3.5){float p=1.-vU.x,br=pow(p,.8),in0=1.-.9*br+n(vec2(p*16.,uK*8.))*.1*(1.-p);if(vU.y<in0)discard;float t=(vU.y-in0)/max(.001,1.-in0);c=t>.94?c1:t>.6?vec3(1.):t>.3?mix(c0,vec3(1.),.4):t>.08?c0:c1;a=uD*smoothstep(0.,.25,p);}
   else{float e=abs(vU.x*2.-1.),s=n(vec2(vU.x*9.,vU.y*2.-uK*3.));float in0=.35+.5*e*e+.18*s;if(vU.y<in0||e>.96)discard;float t=(vU.y-in0)/max(.001,1.-in0);c=t>.7?vec3(1.):c0;a=(t>.7?.95:t>.35?.6:.28)*uD;}
   gl_FragColor=vec4(c,a*uL);
   #include <colorspace_fragment>
  }`;
 // Einschlag: gezackter Stern, immer zur Kamera gedreht
 const SV=`uniform float uS;varying vec2 vP;void main(){vP=position.xy;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*uS;m.z+=16.;gl_Position=projectionMatrix*m;}`,
  SF=`uniform float uK;uniform float uW;uniform vec3 c0;varying vec2 vP;void main(){float a=atan(vP.y,vP.x)+uW,r=length(vP);float z=abs(fract(a*1.2732)-.5)*2.,g=abs(fract(a*1.2732*.5+.13)-.5)*2.;float R=mix(.34,1.,pow(z,2.2))*(.72+.28*step(.5,g));float l=smoothstep(.25,1.,uK)*.95*R;
   if(r>R||r<l)discard;vec3 c=r>R*.86?vec3(.06,.03,.07):r>R*.56?c0:vec3(1.);gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`;
 // Bodenbild: flache Scheibe mit gemalter Form. art 0 Risse, 1 Lache, 2 Bannkreis, 3 dunkler Fleck, 4 Frost
 const DV=`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  DF=`uniform float uT;uniform float uG;uniform float uD;uniform float uL;uniform float uS;uniform float uZ;uniform vec3 c0;uniform vec3 c1;varying vec2 vP;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
  float spalt(float a,float r,float m,float s,float r0){float q=a/6.28318*m,i=mod(floor(q),m),f=fract(q),l=.6+.4*h(vec2(i,s)),o=(h(vec2(s,i+3.))-.5)*.4+(n(vec2(r*7.,i*9.+s))-.5)*.5*min(1.,r*2.);float w=.12*(1.-r/l)+.014;return r<r0||r>l*uG?1.:abs(f-.5-o)*6.28318/m*r/w;}
  float kante(vec2 p,vec2 a,vec2 b){vec2 d=b-a,q=p-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
  void main(){float r=length(vP),a=atan(vP.y,vP.x)+3.14159;vec3 c=c0;float al=0.;
   if(uT<.5){float d=min(spalt(a,r,7.,uS,0.),spalt(a+.4,r,11.,uS+4.,.34));float m=.17*uG*(.8+.5*n(vec2(a*3.,uS)));if(r<m)d=min(d,.3);if(d<.42){c=mix(c0,vec3(1.),d<.2?.6:.1);al=1.;}else if(d<.98||r<m*1.25){c=c1;al=.92;}}
   else if(uT<1.5){float R=(.86+.07*sin(a*5.+uS+uZ*.05)+.05*sin(a*3.-uZ*.07))*uG;if(r>R)discard;float w=n(vP*5.+vec2(uZ*.03,uS));c=r>R-.07?c0:mix(c1,c0,w>.58?.55:w>.44?.22:0.);al=r>R-.07?1.:.86;}
   else if(uT<2.5){float b=a+uZ*.02,g=uG;vec2 q=mat2(cos(uZ*.02),-sin(uZ*.02),sin(uZ*.02),cos(uZ*.02))*vP/max(.05,g);float R=length(q);if(R>1.)discard;float l=min(abs(R-.95)-.035,abs(R-.74)-.016);for(int i=0;i<3;i++){float t=float(i)*2.0944;for(int j=0;j<2;j++){float s=t+(j==0?0.:1.0472);l=min(l,kante(q,vec2(cos(s),sin(s))*.72,vec2(cos(s+2.0944),sin(s+2.0944))*.72)-.018);}}
     float z=fract(b/6.28318*12.);if(R>.78&&R<.9&&abs(z-.5)<.16+.1*h(vec2(floor(b/6.28318*12.),uS)))l=min(l,-.01);if(l<0.){c=mix(c0,vec3(1.),l<-.012?.55:0.);al=1.;}else if(l<.022){c=c1;al=.8;}else{c=c0;al=.16;}}
   else if(uT<3.5){float R=(.72+.28*n(vec2(a*4.,uS)))*uG;if(r>R)discard;c=r<R*.6?c1:c0;al=.62;}
   else{float z=abs(fract(a/6.28318*9.+uS)-.5)*2.,R=mix(.55,1.,pow(z,1.6))*(.7+.3*h(vec2(floor(a/6.28318*9.+uS),2.)))*uG;if(r>R)discard;float k=abs(z-1.);c=r>R-.08?c1:(k<.16||n(vP*9.+uS)>.66)?vec3(1.):c0;al=.88;}
   if(al*uD<.02)discard;gl_FragColor=vec4(c,al*uD*uL);
   #include <colorspace_fragment>
  }`;
 function netze(){if(N)return;const w=new T.Color(),weiss=g=>{const n=g.attributes.position.count;g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3).fill(1),3));return g};
  const ig=weiss(new T.IcosahedronGeometry(1,q?2:1));{const p=ig.attributes.position,n=ig.attributes.normal;for(let i=0;i<p.count;i++){const l=Math.hypot(p.getX(i),p.getY(i),p.getZ(i));n.setXYZ(i,p.getX(i)/l,p.getY(i)/l,p.getZ(i)/l)}}
  const inst=(g,m,n)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.setColorAt(0,w);o.count=0;return o};
  const ballen=inst(ig,A3D.LOOK.stoff(),NB),span=inst(weiss(new T.OctahedronGeometry(1,0)),new T.MeshBasicMaterial({vertexColors:true}),NS),brock=inst(weiss(new T.DodecahedronGeometry(1,0)),A3D.LOOK.stoff({flatShading:true}),40);
  ballen.renderOrder=2.2;span.renderOrder=4;brock.renderOrder=2;
  const bg=new T.PlaneGeometry(1,1,q?40:24,1),V4=()=>({value:new T.Vector4()}),boegen=[],sterne=[],sg=new T.PlaneGeometry(2,2);
  for(let i=0;i<NF;i++){const m=new T.Mesh(bg,new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uA:V4(),uB:V4(),uK:{value:0},uD:{value:1},uL:{value:1},uT:{value:0},c0:{value:new T.Color()},c1:{value:new T.Color()}},transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));m.frustumCulled=false;m.renderOrder=3.4;m.visible=false;boegen.push(m)}
  for(let i=0;i<NT;i++){const m=new T.Mesh(sg,new T.ShaderMaterial({vertexShader:SV,fragmentShader:SF,uniforms:{uS:{value:1},uK:{value:0},uW:{value:0},c0:{value:new T.Color()}},transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=4.2;m.visible=false;sterne.push(m)}
  const dg=new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),decken=[];for(let i=0;i<ND;i++){const m=new T.Mesh(dg,new T.ShaderMaterial({vertexShader:DV,fragmentShader:DF,uniforms:{uT:{value:0},uG:{value:1},uD:{value:1},uL:{value:1},uS:{value:0},uZ:{value:0},c0:{value:new T.Color()},c1:{value:new T.Color()}},transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));m.frustumCulled=false;m.renderOrder=1.2;m.visible=false;decken.push(m)}
  // Riesenschwert fuer FALL DES ORDENS
  const gs=new T.Group(),L=A3D.LOOK,c=(h,f=1)=>{const k=new T.Color(h);return[k.r*f,k.g*f,k.b*f]},P=[],C=[],t3=(a,b,d,k)=>{P.push(...a,...b,...d);for(let i=0;i<3;i++)C.push(...k)};
  {const ri=(y,x,z)=>[[x,y,0],[0,y,z],[-x,y,0],[0,y,-z]],B=[[0,.1,.1,'#ffffff'],[14,7,2.6,'#f4f7ff'],[74,9,3.4,'#c8d4ea']];for(let j=0;j<2;j++){const a=ri(...B[j]),b=ri(...B[j+1]);for(let i=0;i<4;i++){const k=c(i===0||i===3?'#f6f9ff':'#b4c2dc');t3(a[i],b[(i+1)%4],a[(i+1)%4],k);t3(a[i],b[i],b[(i+1)%4],k)}}
   const kst=(x0,x1,y0,y1,z,h)=>{const v=[[x0,y0,-z],[x1,y0,-z],[x1,y1,-z],[x0,y1,-z],[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]];for(const[a,b,d,e,f]of[[4,5,6,7,1],[1,0,3,2,.8],[5,1,2,6,.7],[0,4,7,3,.7],[7,6,2,3,1.2],[0,1,5,4,.5]]){t3(v[a],v[b],v[d],c(h,f));t3(v[a],v[d],v[e],c(h,f))}};
   kst(-23,23,74,81,4.2,'#e0aa3c');kst(-25,-19,72,87,4.6,'#f2c860');kst(19,25,72,87,4.6,'#f2c860');kst(-5,5,72,85,5,'#f2c860');kst(-2.8,2.8,85,104,2.8,'#4a3020');kst(-5,5,104,112,5,'#f2c860')}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();const riese=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})),rand=new T.Mesh(g,new T.MeshBasicMaterial({color:'#0b0d18',side:T.BackSide}));
  const ag=g.clone(),ap=ag.attributes.position;for(let i=0;i<ap.count;i++){const x=ap.getX(i),y=ap.getY(i),z=ap.getZ(i);ap.setXYZ(i,x+Math.sign(x)*1.5,y+(y>80?1.5:y<2?-2.5:0),z+Math.sign(z)*1.5)}rand.geometry=ag;riese.castShadow=q>0;gs.add(rand,riese);riese.frustumCulled=rand.frustumCulled=false;riese.renderOrder=rand.renderOrder=2;
  const riesen=[gs];while(riesen.length<NR)riesen.push(gs.clone());for(const r of riesen)r.visible=false;                                // je Morvak eines, Form und Farbe sind geteilt
  N={ballen,span,brock,boegen,sterne,riesen,decken};sc.add(ballen,span,brock,...riesen,...boegen,...sterne,...decken)}
 // ---------------------------------------------------------- EINWERFEN
 // GR: Groesse und Menge von Staub, Funken und Sternen, 1 = voll (eigener Held), kleiner bei allen anderen (KLAR3.fremd). Schlagboegen und Bodenbilder bleiben, sie zeigen die Trefferflaeche
 let GR=1,LE=null;A.gross=(g,fn)=>{const a=GR;GR=LE?g*LE.n:g;try{return fn()}finally{GR=a}};
 // LE: leise Stimme im SURVIVAL (uebersicht.js). d Deckkraft der Boegen, Ringe und Bodenbilder, n Menge und Groesse der Teilchen. Sonst immer null, dann ist alles wie immer
 A.stimme=()=>null;A.leise=(l,fn)=>{if(!l)return fn();const a=LE;LE=l;try{return A.gross(GR,fn)}finally{LE=a}};
 const kn=n=>Math.max(1,Math.round(n*(q?1:.5)*GR));
 function ball(x,y,z,r,c,o={}){if(bal.length>=NB)bal.shift();bal.push(Object.assign({x,y,z,r:r*(.3+.7*GR),c,vx:0,vy:.25,vz:0,t:0,l:26,d:.9},o))}
 function spane(x,y,z,n,c,v,o={}){for(let i=0;i<kn(n);i++){if(spa.length>=NS)spa.shift();const a=o.a!==undefined?o.a+rn(-1,1)*(o.w??.7):rn(0,6.283),w=v*rn(.45,1.15);spa.push({x,y,z,vx:Math.cos(a)*w,vz:Math.sin(a)*w,vy:rn(.3,1)*v*(o.h??.7),c:Array.isArray(c)?c[i%c.length]:c,t:0,l:rn(12,24),s:rn(.7,1.3)*(o.s||1)*(.3+.7*GR),st:0})}}
 const BR=[];function brocken(x,y,z,n,c,v){for(let i=0;i<kn(n);i++){if(BR.length>=40)BR.shift();const a=rn(0,6.283),w=v*rn(.3,1);BR.push({x,y,z,vx:Math.cos(a)*w,vz:Math.sin(a)*w,vy:rn(1.6,3.6),r:rn(1.4,3.6),c,t:0,l:52,w:rn(0,6),d:rn(-.3,.3)})}}
 function bogen(art,x,y,z,o){const f=Object.assign({art,x,y,z,a:0,w:1,r0:10,r1:40,h:0,ki:0,st:0,d:1,l:12,t:0,c:'#ffe0a0',c2:'#ffffff'},o);if(LE){f.le=LE.d;if(art===1&&f.c==='#ffffff'||art===2)return f}if(bog.length>=NF)bog.shift();bog.push(f);return f}
 function stern(x,y,z,r,c,l=9){if(ste.length>=NT)ste.shift();ste.push({x,y,z,r:r*GR,c,t:0,l:GR<1?Math.max(5,l*.8):l,w:rn(0,6)})}
 function decke(art,x,y,z,o){const f=Object.assign({art,x,y,z,r:30,g:6,l:40,aus:12,t:0,s:rn(0,9),c:'#ffb050',c2:'#1c0e06',d:1},o);if(LE){f.le=LE.d;f.l*=.6;f.aus*=.6}if(dek.length>=ND)dek.shift();dek.push(f);return f}
 A.treffer=(x,g,z,f=1)=>{if(!N)return;stern(x,g+24*f,z,23*f,'#ffb020',8);spane(x,g+24*f,z,9,['#fff4c0','#ffb020','#ff5a20'],2.6)};
 A.staub=(x,y,z,n,c,v=1)=>{for(let i=0;i<kn(n);i++){const a=rn(0,6.283),w=rn(.4,1.3)*v;ball(x+Math.cos(a)*3,y+2,z+Math.sin(a)*3,rn(2.2,4.4)*v,c,{vx:Math.cos(a)*w,vz:Math.sin(a)*w,vy:rn(.1,.5),l:rn(16,30)})}};
 const ERDE=()=>({0:'#d8ece4',1:'#e8c8a4',2:'#f4faff',3:'#d6e0b0'})[clamp(Wv.world|0,0,3)],STEIN=()=>({0:'#6fa3a8',1:'#8a5a40',2:'#b8d4ea',3:'#6a5a3c'})[clamp(Wv.world|0,0,3)];
 // ---------------------------------------------------------- WAS DIE HELDEN MELDEN
 A.held=(p,s,S,art,o)=>{const g=o.y,k=p.at,tick=bt();
  // Jeder Treffer: Stern in der Richtung des Schlags, Funken, kleiner Ruck
  const gr=clamp((CHARS[p.ci].scale||1)*.85,.75,1.15);if(S.flT===tick&&!p.down)A.gross(KLAR3.stoss(p),()=>A.treffer(o.x,g,o.z,gr));
  if(art==='ko'&&S.ko===tick)A.gross(Math.max(.8,KLAR3.stoss(p)),()=>{stern(o.x,g+22*gr,o.z,44*gr,'#ff4030',12);stern(o.x,g+22*gr,o.z,25*gr,'#ffffff',7);spane(o.x,g+22,o.z,16,['#ffffff','#ffd060','#ff4030'],4.4);bogen(1,o.x,g+1.3,o.z,{w:3.1416,r0:5,r1:46,l:15,c:'#ffffff',c2:'#ff5040'});A.staub(o.x,g,o.z,9,ERDE(),1.3)});
  if(art==='ko'&&tick-S.ko>=(S.auf||16)&&tick-S.ko<(S.auf||16)+6&&S.auK!==S.ko){S.auK=S.ko;const a=o.a+(S.vorn?0:3.1416),x=o.x+Math.cos(a)*14,z=o.z+Math.sin(a)*14;A.staub(x,g,z,12,ERDE(),1.6);brocken(x,g+2,z,5,STEIN(),1.1);bogen(1,x,g+1.3,z,{w:3.1416,r0:4,r1:30,l:13,c:ERDE(),c2:ERDE()})}
  // Schritte und Dash wirbeln Staub auf
  if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.hs){S.hs=h;ball(o.x-Math.cos(o.a)*5,g+1.5,o.z-Math.sin(o.a)*5,rn(1.8,2.7),ERDE(),{l:15,vy:.3})}}
  if(art==='dash'||art==='sturm'){const c=Math.cos(o.a),d=Math.sin(o.a),r=p.dashD<0?-1:1;if(S.t0===tick){bogen(1,o.x,g+1.2,o.z,{w:3.1416,r0:4,r1:30,l:13,c:ERDE(),c2:ERDE()});A.staub(o.x,g,o.z,6,ERDE(),1.1)}
   if(tick%2===0){const e=rn(-6,6);ball(o.x-c*9*r-d*e,g+rn(1,3),o.z-d*9*r+c*e,rn(2.4,4.2),ERDE(),{vx:-c*.5*r,vz:-d*.5*r,l:20,vy:.35})}spane(o.x-c*6-d*rn(-9,9),g+rn(8,30),o.z-d*6+c*rn(-9,9),1,['#ffffff','#ffe0a0'],3.4,{a:o.a+(r>0?3.1416:0),w:.05,h:.02})}
  if(p.ci===0){
   if(art==='sturm'){if(!S.we||S.we.t>=S.we.l||!bog.includes(S.we))S.we=bogen(3,o.x,g,o.z,{l:9999,w:1.15,r0:9,r1:27,h:5,ki:0,st:13,c:'#ffb84a'});const w=S.we;w.x=o.x;w.y=g;w.z=o.z;w.a=o.a;w.m=tick;w.d=1}
   else if(S.we){const w=S.we;S.we=null;w.l=w.t;bogen(1,o.x+Math.cos(o.a)*12,g+1.4,o.z+Math.sin(o.a)*12,{w:3.1416,r0:6,r1:38,l:16,c:'#ffb84a',c2:'#ff7a20'});stern(o.x+Math.cos(o.a)*15,g+20,o.z+Math.sin(o.a)*15,22,'#ffb84a',9);A.staub(o.x+Math.cos(o.a)*10,g,o.z+Math.sin(o.a)*10,8,ERDE(),1.2)}
   if(art==='ult'&&k<14&&s.spitze&&tick%2===0)spane(s.spitze[0]+rn(-14,14),s.spitze[1]-rn(4,26),s.spitze[2]+rn(-14,14),2,['#fff6d0','#ffd060'],.5,{h:2.4});if(art==='ult'&&k>=11&&k<15&&S.ub!==S.t0&&s.spitze&&(S.ub=S.t0,1))stern(s.spitze[0],s.spitze[1],s.spitze[2],30,'#ffd060',11)}};
 // Schwertbogen: genau der Faecher, der trifft (Mitte e.a, halber Winkel e.w, Weite e.r)
 const meins=e=>{if(!N||!A3D.on||scene!=='arena'||!Wv||!Wv.arena)return null;return Wv.P.find(p=>p&&!p.gone&&neu(p.ci)&&Math.abs(p.x-e.x)<3&&Math.abs(p.y-14-e.y)<3)};
 const e0=execEvent;execEvent=function(e){if(e.k==='arc'){const p=meins(e),eig=p&&A.ARC[p.ci];if(eig===0)return e0(e);if(eig){A.leise(A.stimme(p.slot),()=>A.gross(KLAR3.fremd(p),()=>eig(p,e,H3D.zustand(p.slot)||{},typeof p.z==='number'?p.z:K3D.hAt(p.x,p.y),p.y*YS)));return}if(p)return A.leise(A.stimme(p.slot),()=>A.gross(KLAR3.fremd(p),()=>{const fb=A.FARBE[p.ci]||['#ff9418','#7a1c08'];const s=H3D.zustand(p.slot),n=s?s.nr:0,g=typeof p.z==='number'?p.z:K3D.hAt(p.x,p.y),z=p.y*YS,d=n%2?-1:1,kt=e.c==='#7df4ff';
    bogen(0,p.x,g,z,{a:e.a,w:e.w,r0:e.r*.16,r1:e.r,h:15,ki:d*3.5,st:-3,d,l:13,c:kt?'#2ab8ff':fb[0],c2:kt?'#08306a':fb[1]});
    for(let i=0;i<kn(7);i++){const a=e.a+mix2(-e.w,e.w,(i+.5)/kn(7)),r=e.r*rn(.78,.96);ball(p.x+Math.cos(a)*r,g+1.5,z+Math.sin(a)*r,rn(1.8,3.2),ERDE(),{vx:Math.cos(a)*.7,vz:Math.sin(a)*.7,l:rn(12,20)})}
    for(let i=0;i<kn(6);i++){const a=e.a+rn(-e.w,e.w);spane(p.x+Math.cos(a)*e.r*.8,g+15,z+Math.sin(a)*e.r*.8,1,['#ffffff','#ffd890'],2.2,{a:a-d*1.3,w:.3,h:.25})}}))}
  return e0(e)};
 const mix2=(a,b,t)=>a+(b-a)*t;
 // ---------------------------------------------------------- ULTIMATE: das Riesenschwert (Geschoss u_schwert: faellt ab Bild 28, trifft bei 42, weg nach 88)
 A.box=(p,b)=>{if(N&&A.BOX[p.t])return A.BOX[p.t](p,b);if(p.t!=='u_schwert'||!N||!neu(0))return b;return{f:b.f,h:null}};
 A.weg=p=>!!N&&!!A.WEG[p.t];                                         // true = keine 2D-Tafel fuer dieses Geschoss, das 3D-Bild kommt aus PROJ
 // Gedaechtnis je Geschoss. Beim Online-Gast sind die Geschosse nach jedem Paket neue Objekte, darum NIE etwas am Geschoss selbst merken, sondern hier
 let MERK=[];
 A.merk=p=>{if(p.fx3m&&p.fx3m.tk>=tick-60){const m=p.fx3m;m.x=p.x;m.y=p.y;m.age=p.age;m.tk=tick;return m.f}
  let b=null,bd=1e9;for(const m of MERK){if(m.t!==p.t||m.o!==p.o||m.tk===tick||p.age<m.age-4||p.age>m.age+40)continue;const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<bd&&d<30+(tick-m.tk+3)*Math.hypot(p.vx||0,p.vy||0)*2){bd=d;b=m}}
  if(!b){b={t:p.t,o:p.o,f:{neu:tick}};MERK.push(b)}b.x=p.x;b.y=p.y;b.age=p.age;b.tk=tick;Object.defineProperty(p,'fx3m',{value:b,configurable:true,writable:true,enumerable:false});return b.f};
 function ulti(){let i=0;if(neu(0))for(const p of Wv.proj)if(p.t==='u_schwert'&&!p.dead&&i<NR)schwert(p,N.riesen[i++]);for(;i<NR;i++)N.riesen[i].visible=false}
 function schwert(p,u){const k=p.age,z=p.y*YS,g=K3D.hAt(p.x,p.y),f=A.merk(p);
  if(!f.s){f.s=bogen(2,p.x,g,z,{l:46,w:3.1416,r0:p.r*.62,r1:p.r*.5,h:0,st:120,c:'#ffd978'})}
  u.visible=k>=26;const fall=clamp((k-26)/16,0,1),weg=clamp((k-66)/20,0,1),zi=k>=42?Math.sin((k-42)*1.5)*.06*Math.exp(-(k-42)*.16):0;u.position.set(p.x,g-12-weg*0+(1-fall*fall)*240,z);u.rotation.set(zi,.5+(1-fall)*2.2,.06+zi);u.scale.setScalar(1.06*(1-weg*weg));
  if(k>=28&&k<42&&tick!==f.m){f.m=tick;spane(p.x+rn(-10,10),u.position.y+60,z+rn(-10,10),3,['#ffffff','#ffe9a0'],.6,{h:3})}
  if(k>=42&&!f.e){f.e=1;if(k<48)decke(0,p.x,g+1,z,{r:p.r*1.05,l:54,g:5,c:'#ffd060',c2:'#4a3a2a'});for(const[r,l,c]of[[p.r*1.25,20,'#ffd060'],[p.r*.8,14,'#ffffff'],[p.r*1.7,30,'#ff9a30']])bogen(1,p.x,g+1.4,z,{w:3.1416,r0:4,r1:r,l,c,c2:'#ff7a20'});stern(p.x,g+6,z,46,'#ffc040',9);brocken(p.x,g+3,z,18,STEIN(),2.2);spane(p.x,g+8,z,26,['#ffffff','#ffe080','#ff9a30'],4.6);
   for(let i=0;i<kn(20);i++){const a=i/kn(20)*6.283,v=rn(1.6,2.8);ball(p.x+Math.cos(a)*12,g+3,z+Math.sin(a)*12,rn(5,8.5),ERDE(),{vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rn(.2,.7),l:rn(26,42),d:.88})}}}
 // ---------------------------------------------------------- JE BILD
 A.begin=(T3,s,qq)=>{if(T!==T3||sc!==s||q!==qq&&N){weg();T=T3;sc=s;q=qq}q=qq};
 A.proben=(T3,s,qq)=>{A.begin(T3,s,qq);netze();for(const t of A.TEIL)if(t.an!==sc){t.an=sc;t.netze(T,sc,q)}return[]};
 // Nur die belegten n Stuecke eines Vorrats zur Grafikkarte schicken
 A.teil=(at,n)=>{at.clearUpdateRanges();at.addUpdateRange(0,n*at.itemSize);at.needsUpdate=true};
 let MA=null,QA=null,VA=null,VB=null,EU=null,FA=null;
 A.end=()=>{if(!sc||!Wv)return;netze();if(!MA){MA=new T.Matrix4();QA=new T.Quaternion();VA=new T.Vector3();VB=new T.Vector3();EU=new T.Euler();FA=new T.Color()}
  if(Wv.proj){ulti();MERK=MERK.filter(m=>tick>=m.tk&&tick-m.tk<60);for(const p of Wv.proj)if(!p.dead&&A.PROJ[p.t])A.leise(A.stimme(p.o,p.t),()=>A.gross(KLAR3.fremd(Wv.P[p.o]),()=>zwP(p)))}for(const t of A.TEIL){if(t.an!==sc){t.an=sc;t.netze(T,sc,q)}}const jt=bt(),n=lt<0||jt<lt?1:Math.min(4,jt-lt);A.dt=n;for(const t of A.TEIL)t.je&&t.je(n);lt=jt;
  for(let i=0;i<n;i++){for(const b of bal){b.t++;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.vx*=b.d;b.vy*=.94;b.vz*=b.d}for(const b of spa){b.t++;b.vy-=.14;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.vx*=.95;b.vz*=.95}
   for(const b of BR){b.t++;b.vy-=.2;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.w+=b.d;const g=hg(b.x,b.z)+b.r*.5;if(b.y<g&&b.vy<0){b.y=g;b.vy*=-.35;b.vx*=.55;b.vz*=.55;b.d*=.5}}for(const b of bog)b.t++;for(const b of ste)b.t++;for(const b of dek)b.t++}
  for(const L of[bal,spa,BR,bog,ste,dek])for(let i=L.length-1;i>=0;i--)if(L[i].t>=L[i].l||L[i].m!==undefined&&jt-L[i].m>2)L.splice(i,1);
  const zu=typeof SCHRITTF==='number'&&SCHRITTF>0&&SCHRITTF<1?1-SCHRITTF:0;   // Menues: Teilchen gleiten zwischen zwei Spielschritten
  const setz=(o,L,f)=>{o.count=L.length;L.forEach((b,i)=>{f(b);o.setMatrixAt(i,MA);FA.set(b.c);o.setColorAt(i,FA)});if(L.length){A.teil(o.instanceMatrix,L.length);A.teil(o.instanceColor,L.length)}o.visible=L.length>0};
  setz(N.ballen,bal,b=>{const u=b.t/b.l,r=b.r*(u<.2?.5+2.5*u:1-Math.pow((u-.2)/.8,1.6));MA.makeScale(r,r*.9,r).setPosition(b.x-b.vx*zu,b.y-b.vy*zu,b.z-b.vz*zu)});
  setz(N.span,spa,b=>{const v=Math.hypot(b.vx,b.vy,b.vz)||1,u=1-b.t/b.l;VA.set(0,1,0);VB.set(b.vx/v,b.vy/v,b.vz/v);QA.setFromUnitVectors(VA,VB);const w=.95*b.s*u;MA.compose(VA.set(b.x-b.vx*zu,b.y-b.vy*zu,b.z-b.vz*zu),QA,VB.set(w,(1.4+v*1.7)*b.s*(.4+.6*u),w))});
  setz(N.brock,BR,b=>{const r=b.r*Math.min(1,(b.l-b.t)/12);EU.set(b.w,b.w*.7,0);MA.compose(VA.set(b.x-b.vx*zu,b.y-b.vy*zu,b.z-b.vz*zu),QA.setFromEuler(EU),VB.set(r,r,r))});
  N.boegen.forEach((m,i)=>{const b=bog[i];m.visible=!!b;if(!b)return;const U=m.material.uniforms,k=b.art>=3?(b.t*.09)%10:clamp((b.t-.4)/b.l,0,1),e=b.art===1?1-Math.pow(1-k,2.4):1;m.position.set(b.x,b.y,b.z);U.uA.value.set(b.a,b.w,b.art===1?b.r0+(b.r1-b.r0)*e*.35:b.r0,b.art===1?b.r0+(b.r1-b.r0)*e:b.r1);U.uB.value.set(b.h,b.ki,b.st,0);U.uK.value=b.art===2?b.t*.03:k;U.uD.value=b.art===2?Math.sin(clamp(b.t/b.l,0,1)*3.1416):b.d;U.uL.value=b.le??1;U.uT.value=b.art;U.c0.value.set(b.c);U.c1.value.set(b.c2)});
  N.decken.forEach((m,i)=>{const b=dek[i];m.visible=!!b;if(!b)return;const U=m.material.uniforms,g=Math.min(1,(b.t+1)/b.g);m.position.set(b.x,b.y,b.z);m.scale.set(b.r,1,b.r);m.rotation.y=b.a||0;U.uT.value=b.art;U.uG.value=1-(1-g)*(1-g);U.uD.value=b.d*clamp((b.l-b.t)/b.aus,0,1);U.uL.value=b.le??1;U.uS.value=b.s;U.uZ.value=b.t;U.c0.value.set(b.c);U.c1.value.set(b.c2)});
  N.sterne.forEach((m,i)=>{const b=ste[i];m.visible=!!b;if(!b)return;const u=b.t/b.l,U=m.material.uniforms;m.position.set(b.x,b.y,b.z);U.uS.value=b.r*(.55+.6*Math.min(1,u*2.6));U.uK.value=u;U.uW.value=b.w;U.c0.value.set(b.c)})};
 function weg(){MERK=[];for(const t of A.TEIL)if(t.an){t.an=null;t.weg&&t.weg(sc)}for(const L of[bal,spa,BR,bog,ste,dek])L.length=0;if(!N)return;const a=[N.ballen,N.span,N.brock,...N.riesen,...N.boegen,...N.sterne,...N.decken];for(const o of a){if(sc)sc.remove(o);o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});if(o.dispose)o.dispose()}N=null;lt=-1}
 A.release=()=>{weg();sc=null};
 // ---------------------------------------------------------- ANSCHLUESSE fuer weitere Helden (effekte3d_a.js, effekte3d_b.js)
 // HELD[ci](p,s,S,art,o) je Schritt der Figur | ARC[ci](p,e,s,g,z) eigener Schlagbogen, 0 = alter Bogen | FARBE[ci]=[hell,dunkel] fuer den Standardbogen
 // PROJ[t](p,f,g,z) je Bild und Geschoss (f = Gedaechtnis) | BOX[t](p,b) alte Tafel aendern, {f:b.f,h:null} = nur das Bodenbild | WEG[t]=true keine Tafel
 // TEIL.push({netze(T,sc,q),je(),weg(sc)}) eigene Netze (wenige, fest angelegt, in weg() aufraeumen)
 {const h0=A.held;A.held=(p,s,S,art,o)=>A.leise(A.stimme(p.slot),()=>A.gross(KLAR3.fremd(p),()=>{h0(p,s,S,art,o);const f=A.HELD[p.ci];if(f)f(p,s,S,art,o)}))}
 // Eigene kleine 3D-Dinge (Geschosse, Felsen, Geister): const m=FX3.W.modell(()=>{Formen wie in FIG, K bleibt 0},hoechstens,{rand:Konturbreite})
 //  m.zeig(x,y,z,{a Blickwinkel,n Nase hoch,r Rolle,s Groesse oder [vorn,hoch,seit],c Toenung}) gilt fuer EIN Bild: aus PROJ rufen, das laeuft jedes Bild
 //  m.lass(x,y,z,{l Dauer,vx,vy,vz,schwer,je(b,u)}) bleibt von selbst liegen und laeuft weiter; je darf jeden Wert aendern (u = 0 bis 1)
 let MG=null;const glanz=()=>{const L=A3D.LOOK,m=L.stoff({satt:1.28}),f=m.onBeforeCompile;m.onBeforeCompile=q=>{f(q);q.vertexShader='attribute float gl;varying float vGl;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=gl;');q.fragmentShader='varying float vGl;\n'+q.fragmentShader.replace('outgoingLight=max(','if(vGl>1.5)outgoingLight=diffuseColor.rgb*1.25;outgoingLight=max(')};m.customProgramCacheKey=()=>'comicgl';return m};
 function modell(bau,max,o={}){let H=null,K=null,g=null,gr=null,E=null,Z=null;const jetzt=[],lang=[];
  const zeig=(x,y,z,w={})=>{if(jetzt.length<max)jetzt.push(Object.assign({x,y,z},w))},lass=(x,y,z,w={})=>{const b=Object.assign({x,y,z,vx:0,vy:0,vz:0,schwer:0,t:0,l:40},w);if(LE&&Math.random()>LE.n)return b;if(lang.length>=max)lang.shift();lang.push(b);return b};
  const t={netze(T,sc,q){g=H3N.W.form(bau,q,T);gr=g.clone();{const p=gr.attributes.position,n=gr.attributes.gn,w=o.rand??1;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*w,p.getY(i)+n.getY(i)*w,p.getZ(i)+n.getZ(i)*w)}
    H=new T.InstancedMesh(g,MG||(MG=glanz()),max);K=new T.InstancedMesh(gr,new T.MeshBasicMaterial({color:A3D.LOOK.tinte,side:T.BackSide}),max);K.instanceMatrix=H.instanceMatrix;H.setColorAt(0,new T.Color('#ffffff'));for(const m of[H,K]){m.frustumCulled=false;m.count=0;m.visible=false;m.renderOrder=2;m.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(m)}H.castShadow=q>0&&o.schatten!==false;E={m:new T.Matrix4(),q:new T.Quaternion(),e:new T.Euler(),p:new T.Vector3(),s:new T.Vector3(),c:new T.Color()}},
   je(n){if(!H)return;for(let i=0;i<n;i++)for(const b of lang){b.t++;b.vy-=b.schwer;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;if(b.je)b.je(b,Math.min(1,b.t/b.l))}for(let i=lang.length-1;i>=0;i--)if(lang[i].t>=lang[i].l)lang.splice(i,1);
    let i=0;for(const L of[jetzt,lang])for(const b of L){if(i>=max)break;const s=b.s??1;E.e.set(b.r||0,-(b.a||0),b.n||0,'YZX');E.q.setFromEuler(E.e);Array.isArray(s)?E.s.set(Math.max(.001,s[0]),Math.max(.001,s[1]),Math.max(.001,s[2])):E.s.setScalar(Math.max(.001,s));E.m.compose(E.p.set(b.x,b.y,b.z),E.q,E.s);H.setMatrixAt(i,E.m);H.setColorAt(i,E.c.set(b.c||'#ffffff'));i++}
    jetzt.length=0;H.count=K.count=i;H.visible=K.visible=i>0;if(i){A.teil(H.instanceMatrix,i);A.teil(H.instanceColor,i)}},
   weg(sc){if(H){sc.remove(H,K);g.dispose();gr.dispose();K.material.dispose();H.dispose();K.dispose();H=K=null}if(MG){MG.dispose();MG=null}jetzt.length=lang.length=0}};
  A.TEIL.push(t);return{zeig,lass,get lang(){return lang}}}
 // In den Menues (Heldenwahl-Vorschau) wird zwischen zwei Spielschritten gemalt: fliegende Geschosse gleiten dann mit (SCHRITTF < 1 gibt es nur dort)
 function zwP(p){const f=A.merk(p),u=typeof SCHRITTF==='number'?1-SCHRITTF:0,dx=u>0&&u<1?(p.vx||0)*u:0,dy=u>0&&u<1?(p.vy||0)*u:0;if(!dx&&!dy)return A.PROJ[p.t](p,f,K3D.hAt(p.x,p.y),p.y*YS);
  const x=p.x,y=p.y;p.x-=dx;p.y-=dy;try{A.PROJ[p.t](p,f,K3D.hAt(p.x,p.y),p.y*YS)}finally{p.x=x;p.y=y}}
 A.W={get gr(){return GR},decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS,get q(){return q},get T(){return T}};
 A.info=()=>({bal:bal.length,spa:spa.length,bog:bog.length,ste:ste.length,b:bog.map(b=>[b.art,b.t,b.l,+b.a.toFixed(2),b.r1,Math.round(b.x),Math.round(b.y),Math.round(b.z),b.c])});
 return A})();
