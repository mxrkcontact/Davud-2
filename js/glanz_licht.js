// Fallen Thrones - GLANZ, Teil Licht: RANDLICHT an den Helden (348, Z2) und LEUCHTPUNKTE an wichtigen Dingen (352, Z4). Nur Bild. Schalter und Stufen in glanz.js
// =====================================================================================
// RANDLICHT: ein schmaler heller Rand im Toon-Stoff der Helden (dort, wo die Flaeche von der Kamera wegkippt). Eigener Held weiss, eigenes Team blau, Gegner rot (seit SCHIMMER nur noch zart, siehe SCHIM),
// auf der Sonnenseite etwas waermer. Der Stoff entsteht in helden3d_neu.js (stoff); hier wird er nur beim ersten Anlegen ergaenzt, die Zahlen kommen je Bild als Uniform.
//  Z2a schmal und leicht, Z2b mittel (Standard), Z2c kraeftig und ersetzt am Handy den farbigen Saum der anderen Helden (spart je Held einen Zeichendurchgang)
// LEUCHTPUNKTE: weiche, leicht pulsierende Lichtscheiben, alle in EINEM Zeichenaufruf (Instanzen): Kronen, Kraftkisten (Showdown), Eskarons Thron, Laternen im Laternenhain,
//  eigenes Ultimate bereit. Liest nur, was im Spiel ohnehin da ist (auch beim Gast). Z4a dezent, Z4b kraeftig, Z4c nur Kronen und Ultimate
// =====================================================================================
// SCHIMMER (Survival Runde 4): wie stark die Teamfarbe um die Figuren leuchtet. Betrifft vier Teile: Leuchtrand rnd3 (helden3d.js), Randlicht 348 (unten), Umriss hinter Waenden sil, Bodenring.
//  S2 = 3 gegen 3 und Showdown: a sehr dezent, b dezent, c wie frueher halbiert. S3 = SURVIVAL: a ohne, b nur der eigene Held mit zartem hellem Umriss.
//  Schalter: Adresse ?s2=a, ?s3=b (wird gemerkt), Speicher davud_schimmer {"2":"b","3":"a"}, SCHIM.setze(n,v)
//  Der weisse Rand im eigenen Ultimate-Moment (358, GLZ.weiss) bleibt ueberall, die Farben in KLAR3 auch (K.o.-Effekt und 2D-Bild brauchen sie)
// w = Breite des Leuchtrands, a = Deckkraft, l = Staerke des Randlichts (mal Z2), s = Deckkraft hinter Waenden, r = Deckkraft des Bodenrings, F = Farben des Leuchtrands [Team, Gegner], L = Randlicht [ich, Team, Gegner]
const SCHIM=(()=>{const PK={2:{v:'abc',d:'b'},3:{v:'ab',d:'a'}},KEY='davud_schimmer';let W={};try{W=JSON.parse(store.get(KEY)||'{}')||{}}catch(e){W={}}
 {const U=new URLSearchParams(location.search);let neu=false;for(const n in PK){const x=U.get('s'+n);if(x&&PK[n].v.includes(x)){W[n]=x;neu=true}}if(neu)store.set(KEY,JSON.stringify(W))}
 const v=n=>W[n]&&PK[n].v.includes(W[n])?W[n]:PK[n].d,srv=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!Wv.ka;
 const ST={a:{w:.45,a:.4,l:.16,s:.22,r:.6,F:['#5f86c4','#c8605c'],L:[[.86,.9,.95],[.56,.7,.9],[.92,.5,.46]]},
  b:{w:.6,a:.55,l:.28,s:.3,r:.7,F:['#4a7fd0','#d4504e'],L:[[.9,.93,.97],[.48,.68,.94],[.95,.42,.38]]},
  c:{w:.7,a:.7,l:.5,s:.4,r:.8,F:['#3a78de','#e0444a'],L:[[1,1,1],[.3,.62,1],[1,.22,.2]]}};
 const feind=p=>{const me=Wv&&Wv.P&&Wv.P[mySlot()];return!(p===me||me&&p.team===me.team)};
 const HELL='#dfe8f0',MIT='#b8c4ce';   // SURVIVAL: eigener Held, Mitspieler
 // Was fig() in helden3d.js fuer Held p bekommt. tc = Teamfarbe, c = Farbe des Leuchtrands (KLAR3.rand) oder null
 function held(p,tc,c,rb){const ich=KLAR3.ich(p),ws=c&&typeof GLZ!=='undefined'&&GLZ.weiss(p);
  if(p.feind)return{rand:'#ff4a4a',rb:rb*.8,ra:.8,ring:'#ff3a44',ga:1,sil:'#ff3a44',sa:.3};   // Gegnerheld im SURVIVAL: klar rot
  if(srv()){const z=v(3)==='b'&&ich&&c;return{rand:ws?c:z?HELL:null,rb:ws?rb:rb*.5,ra:ws?1:.32,ring:ich?'#ffffff':tc?MIT:tc,ga:ich?1:.55,sil:ich?HELL:MIT,sa:.2}}
  const S=ST[v(2)];return{rand:ws||!c?c:feind(p)?S.F[1]:S.F[0],rb:ws?rb:rb*S.w,ra:ws?1:S.a,ring:ich?'#ffffff':tc,ga:ich?1:S.r/.9,sil:tc,sa:S.s}}
 return{PK,v,held,srv,licht:()=>ST[v(2)],HELL,MIT,setze(n,x){if(!PK[n])return;if(x==null)delete W[n];else W[n]=x;store.set(KEY,JSON.stringify(W))}}})();
const GLZL=(()=>{
 // ---------------------------------------------------------- RANDLICHT
 const RB={a:[.66,.74,.55],b:[.58,.67,.75],c:[.5,.6,.9]};   // Anfang, Ende des Rands (1 - Blick auf die Flaeche), Staerke
 const CODE=`
      {vec3 gV=normalize(vViewPosition);float gF=1.-max(dot(normal,gV),0.),gS=0.;
      #if NUM_DIR_LIGHTS > 0
       gS=max(dot(normal,directionalLights[0].direction),0.);
      #endif
       outgoingLight=mix(outgoingLight,mix(gRc,gRc*vec3(1.12,1.,.78)+vec3(.12,.08,0.),gS*.7)*1.15,smoothstep(gRw.x,gRw.y,gF)*gRs*(.6+.4*gS));}
      #include <opaque_fragment>`;
 function ergaenze(s){if(!s.neuM||s.glM===s.neuM)return;s.glM=s.neuM;if(!s.gRc){s.gRc={value:[1,1,1]};s.gRs={value:0};s.gRw={value:[.56,.66]}}
  for(const m of s.neuM){const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=function(q){f.call(this,q);q.uniforms.gRc=s.gRc;q.uniforms.gRs=s.gRs;q.uniforms.gRw=s.gRw;
    const i=q.fragmentShader.lastIndexOf('#include <opaque_fragment>');if(i<0)return;q.fragmentShader='uniform vec3 gRc;uniform float gRs;uniform vec2 gRw;\n'+q.fragmentShader.slice(0,i)+CODE+q.fragmentShader.slice(i+26)};
   m.customProgramCacheKey=()=>k.call(m)+'r';m.needsUpdate=true}}
 // Farbe und Staerke. SURVIVAL: Helden, Knechte und Truppen ohne Randlicht, Monster wie bisher
 const MONF=[1,.22,.2];
 function farbe(p){const V=Wv,me=V&&V.P?V.P[mySlot()]:null;if(!p||!me)return null;const S=SCHIM.licht();if(SCHIM.srv())return p===me||p.team===me.team?null:[MONF,1];return p===me?[S.L[0],S.l]:p.team===me.team?[S.L[1],S.l]:[S.L[2],S.l]}
 // ohne = Figuren, die erst nach dieser Datei dazukommen (Truppen, Begleiter): kein Randlicht. Sie teilen sich den Vorrat in helden3d.js mit Monstern und Knechten und wuerden sonst deren letztes Licht behalten
 const huelle=ohne=>{if(typeof H3D!=='undefined'&&H3D.NEU)for(const ci of Object.keys(H3D.NEU)){const N=H3D.NEU[ci],st=N.stoff;if(st.glanz||st.mvp)continue;
  const neu=ohne?function(s){const m=st.apply(this,arguments);ergaenze(s);if(s.gRs)s.gRs.value=0;return m}:
   function(s,o,q){const m=st.apply(this,arguments);ergaenze(s);if(s.gRs){const c=GLZ.an(2)&&o&&o.h?farbe(o.h):null;if(!c)s.gRs.value=0;else{const r=RB[GLZ.v(2)]||RB.b;s.gRc.value=c[0];s.gRw.value=[r[0],r[1]];s.gRs.value=r[2]*c[1]*(o.al<1?o.al:1)}}return m};
  neu.glanz=true;N.stoff=neu}};
 huelle(false);document.addEventListener('DOMContentLoaded',()=>huelle(true));
 // Z2c: am Handy ersetzt das Randlicht den Saum um fremde Helden (eigener Held behaelt seinen weissen Rand)
 {const r0=KLAR3.rand;KLAR3.rand=function(p){const r=r0(p);if(r&&GLZ.v(2)==='c'&&GLZ.an(2)&&K3D.handy()&&Wv&&p!==Wv.P[mySlot()]&&!GLZ.weiss(p))return null;return r}}
 // ---------------------------------------------------------- LEUCHTPUNKTE
 const NMAX=64;let I=null,mat=null,geo=null,iV=null;
 const VS=`attribute vec4 gF;varying vec4 vF;varying vec2 vU;uniform float uT;uniform float uP;
  void main(){vF=gF;vU=position.xy*2.;vec4 c=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);float s=instanceMatrix[0][0]*(1.+uP*.16*sin(uT*.09+gF.a*6.28));c.xy+=position.xy*s;gl_Position=projectionMatrix*c;}`;
 const FS=`varying vec4 vF;varying vec2 vU;uniform float uA;void main(){float d=dot(vU,vU);if(d>1.)discard;float k=(1.-d);k=k*k*(.55+.45*k);gl_FragColor=vec4(vF.rgb*k*uA,1.);}`;
 function stoff(T){return new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uT:{value:0},uA:{value:.8},uP:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false})}
 GLZ.ph.push(T=>{const g=new T.PlaneGeometry(1,1);g.setAttribute('gF',new T.InstancedBufferAttribute(new Float32Array(4),4));return[new T.InstancedMesh(g,stoff(T),1)]});   // Stellvertreter mit Instanzen, sonst passt der Shader nicht
 function bau(T,g){geo=new T.PlaneGeometry(1,1);geo.deleteAttribute('normal');geo.deleteAttribute('uv');
  const F=new T.InstancedBufferAttribute(new Float32Array(NMAX*4),4);F.setUsage(T.DynamicDrawUsage);geo.setAttribute('gF',F);mat=stoff(T);
  I=new T.InstancedMesh(geo,mat,NMAX);I.instanceMatrix.setUsage(T.DynamicDrawUsage);I.frustumCulled=false;I.renderOrder=6;I.count=0;g.add(I);g.userData.mats.push(mat)}
 GLZ.wh.push((g,V,q,wd)=>{const{T}=A3D.teile();I=null;iV=V;bau(T,g)});
 const col=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
 const KR=col('#ffd860'),KI=col('#7dffa0'),TH=col('#ffc040'),LA=col('#ffb848');
 function setze(n,x,h,y,s,c,ph){if(n>=NMAX)return n;const M=I.instanceMatrix.array,F=geo.attributes.gF.array,YS=K3D.YS,o=n*16;M[o]=s;M[o+12]=x;M[o+13]=h;M[o+14]=y*YS;M[o+15]=1;F[n*4]=c[0];F[n*4+1]=c[1];F[n*4+2]=c[2];F[n*4+3]=ph;return n+1}
 function lebe(V,q,me){if(!I)return;if(V!==iV||!GLZ.an(4)){I.visible=false;return}I.visible=true;const art=GLZ.v(4),k=art==='b'?1.35:1,hA=(x,y)=>K3D.hAt(x,y),cx=me?me.x:K3D.M.w/2,cy=me?me.y:K3D.M.h/2,nah=(x,y)=>Math.abs(x-cx)<520&&Math.abs(y-cy)<420;let n=0;
  for(const c of V.kl||[])if(nah(c.x,c.y))n=setze(n,c.x,hA(c.x,c.y)+9,c.y,20*k,KR,c.id*.37%1);
  if(art!=='c'){
   if(V.am==='ffa')for(const c of V.cr||[])if(c.hp>0&&nah(c.x,c.y))n=setze(n,c.x,hA(c.x,c.y)+27,c.y,30*k,KI,(c.x*.013+c.y*.007)%1);
   for(const p of V.proj||[])if(p.t==='a_thron'&&!p.dead&&nah(p.x,p.y))n=setze(n,p.x,hA(p.x,p.y)+40,p.y,46*k,TH,.3);
   if(V.lat&&V.lb)for(const l of V.lat)if(V.lb.la&&V.lb.la[l.i]&&nah(l.x,l.y))n=setze(n,l.x,hA(l.x,l.y)+39.5,l.y,34*k,LA,l.i*.29%1)}
  if(me&&!me.down&&!me.gone&&(me.uc|0)>=100&&V.phase==='fight'){const c=A3D.teile().cam.position,YS=K3D.YS,dx=me.x-c.x,dz=me.y*YS-c.z,l=Math.hypot(dx,dz)||1;   // hinter dem Helden (von der Kamera aus), sonst verdeckt ihn die Figur
   n=setze(n,me.x+dx/l*14,(typeof me.z==='number'?me.z:hA(me.x,me.y))+18,me.y+dz/l*14/YS,84*k,col(GLZ.HF[me.ci]||'#ffffff'),0)}
  I.count=n;if(n){FX3.teil(I.instanceMatrix,n);FX3.teil(geo.attributes.gF,n)}mat.uniforms.uT.value=GLZ.U.t;mat.uniforms.uA.value=art==='b'?1:.8;mat.uniforms.uP.value=1}
 GLZ.hooks.push((V,q,me)=>GLZ.zeit(4,()=>lebe(V,q,me)));
 return{lebe}})();
