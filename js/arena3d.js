// Fallen Thrones - 3D-Darstellung fuer 3 gegen 3 (Three.js): Welt, Kamera, Figuren-Tafeln, Zielkegel, Lebensbalken
// Haengt sich von aussen ein (wie hd.js) und liest die Karten aus karten3d.js (K3D).
// =====================================================================================
// Greift NUR wenn Wv.v3 wahr ist und Three.js samt WebGL bereit sind; sonst laeuft das alte drawArena.
// Aufbau eines 3D-Bildes:
//  1) Alle beweglichen Dinge (Helden, Begleiter, Tuerme, Items, Geschosse) werden mit den vorhandenen
//     Zeichen-Funktionen als Atlas in den Spiel-Canvas gemalt (jede Figur in ihre eigene Zelle).
//  2) Der Spiel-Canvas wird als EINE Textur hochgeladen, die Welt samt Bildtafeln wird in den
//     WebGL-Canvas darunter gerendert (Tiefentest = richtige Verdeckung, Umriss fuer verdeckte Helden).
//  3) Der Spiel-Canvas wird geleert; darauf kommen Funken, Effekte, Namen, Lebensbalken und das HUD.
// Achsen: Spiel-x = Welt-X, Spiel-y*K3D.YS = Welt-Z (Tiefe), Hoehe = Welt-Y.
// Schnittstelle: A3D.preload(), A3D.ok, A3D.toScreen(x,y,z) -> {x,y,s} in Canvas-Einheiten des Spiels.
// Testhilfe: ?v3test=0..3 (Welt = Karte) schaltet ein Bot-Match auf 3D, optional &v3team=1 (Team Rot).
const A3D=(()=>{
 const SRC='https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
 let PITCH=52*Math.PI/180,SP=Math.sin(PITCH),CP=Math.cos(PITCH);const FOV=26,ZOOM=1.03,BOT=-70,LIFT=.8,MAXQ=320;
 const KS=135/Math.tan(FOV*Math.PI/360),DIST=KS/ZOOM;   // KS/Abstand = Bildschirm-Einheiten je Welt-Einheit
 // ---------------------------------------------------------- AUSSEHEN: Farben, Licht und Material der 3D-Karten, alles hier. Reihenfolge der Welten: Atlantis, Aschenreich, Eiskrone, Totenwald
 const LOOK={
  // Boden hell und ruhig: a, b = die zwei leisen Plattenfarben, w = Waende (null = Weltfarbe). a gilt auch fuer den 2D-Boden (welten.js)
  boden:[{a:'#a9d3cd',b:'#a0cbc6',w:null},{a:'#ddb48f',b:'#d5ab86',w:'#5a382c'},{a:'#d3e6f2',b:'#c9dfed',w:'#4f86b4'},{a:'#b3cc84',b:'#aac47b',w:'#54402c'}],
  acc:['#5fe8ff','#ff7a20','#bfefff','#9ae04a'],            // Leuchtfarbe je Welt
  sonne:['#fff4dc','#ffd0a0','#fff0e2','#f6f7c0'],          // Sonnenfarbe je Welt
  hell:[[.86,.86,.86,1.075],[.8,.8,.8,1]],                  // Bodenhelligkeit [Grafik NIEDRIG, HOCH][Welt], gleicht das Licht aus
  // COMIC-LOOK: Licht in drei klaren Stufen (Schatten, Mitte, Licht), kraeftige Farben, dunkle Konturen. Karten, Buesche, Kisten und Helden holen sich alles hier.
  licht:[[1.5,2.15],[1.4,2.3]],                              // [Grafik NIEDRIG, HOCH]: [Grundlicht, Sonne]
  stufen:[[-1,0],[.16,.36],[.6,1]],                         // ab diesem Winkel zur Sonne (Kosinus) gilt dieser Anteil des Sonnenlichts
  schatten:['#bfe2f4','#e4c4cc','#c4d6f8','#c2d6cc'],       // Farbe des Grundlichts je Welt, faerbt die Schattenseiten
  tinte:'#0b0d18',                                          // Farbe aller Konturen
  // Material fuer JEDE beleuchtete Flaeche: LOOK.stoff() fuer Boden und Karte, LOOK.stoff({satt:1.3}) kraeftiger fuer Figuren und Gegenstaende. Alles andere sind uebliche Three.js-Angaben
  stoff(o={}){const{satt=1.04,...w}=o,m=new T.MeshToonMaterial({vertexColors:true,gradientMap:stufenBild(),...w});m.onBeforeCompile=q=>{q.uniforms.uSatt={value:satt};
    q.fragmentShader='uniform float uSatt;\n'+q.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=max(mix(vec3(dot(outgoingLight,vec3(.2126,.7152,.0722))),outgoingLight,uSatt),vec3(0.));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'comic';return m},
  // Kontur um feste Dinge: B = Bauteil (mkB), von/bis = Ausschnitt von B.p, w = Breite. Liefert ein fertiges Netz (oder null). Nur fuer wichtige Hindernisse, nicht fuer Boden und Umland
  kontur(B,von=0,bis=B.p.length,w=1.1){const P=B.p,N=B.n,M=new Map(),k=i=>(Math.round(P[i]*10)*16384+Math.round(P[i+1]*10))*65536+Math.round(P[i+2]*10),p=[],n=[],c=[];if(bis<=von)return null;
   for(let i=von;i<bis;i+=3){const q=k(i);let a=M.get(q);if(!a)M.set(q,a=[0,0,0]);for(let j=0;j<3;j++)a[j]+=Math.sign(Math.round(N[i+j]*50))*Math.max(.35,Math.abs(N[i+j]))*(Math.abs(N[i+j])>.02?1:0)}
   for(let i=von;i<bis;i+=3){const a=M.get(k(i)),l=Math.max(Math.abs(a[0]),Math.abs(a[1]),Math.abs(a[2]))||1;p.push(P[i]+a[0]/l*w,P[i+1]+(a[1]<0?.75:a[1]/l*w),P[i+2]+a[2]/l*w);n.push(0,1,0);c.push(1,1,1)}   // unten nicht in den Boden druecken: so bleibt auch am Fuss ein Strich
   const m=mesh({p,n,c},this.tusche());m.renderOrder=.2;return m},
  tusche(){return tusch||(tusch=new T.MeshBasicMaterial({color:this.tinte,side:T.BackSide}))},
  // Rand um Figuren mit Knochen: dieselbe Form, im Bild um uW nach aussen und um z nach hinten geschoben. Braucht das Attribut gn (gemittelte Normalen)
  saum(farbe,uW,z){const m=new T.MeshBasicMaterial({color:farbe,side:T.DoubleSide,fog:false});m.onBeforeCompile=o=>{o.uniforms.uW=uW;o.uniforms.uZ={value:z};o.vertexShader='uniform float uW;uniform float uZ;attribute vec3 gn;\n'+o.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=gn;')
    .replace('#include <project_vertex>','#include <project_vertex>\n{vec3 q=normalize(transformedNormal);vec2 r=length(q.xy)>.001?normalize(q.xy):vec2(0.);vec4 m=mvPosition;m.xy+=r*uW;m.z-=uZ;gl_Position=projectionMatrix*m;}')};m.customProgramCacheKey=()=>'saum';return m},
  // Licht der Karte einstellen: wd Welt, q Grafikstufe
  beleuchte(wd,q,u=0){const[g,s]=this.licht[q?1:0];hemi.color.set(this.schatten[wd]);hemi.intensity=g*(1-.42*u);sun.color.set(this.sonne[wd]);sun.intensity=s*(1-.62*u)}};
 let tusch=null,stufB=null;
 // Treppe von dunkel nach hell als winziges Bild, ohne Glaettung: das macht die harten Stufen
 function stufenBild(){if(stufB)return stufB;const n=64,d=new Uint8Array(n);for(let i=0;i<n;i++){const c=(i+.5)/n*2-1;for(const[ab,v]of LOOK.stufen)if(c>=ab)d[i]=Math.round(v*255)}
  stufB=new T.DataTexture(d,n,1,T.RedFormat);stufB.minFilter=stufB.magFilter=T.NearestFilter;stufB.generateMipmaps=false;stufB.unpackAlignment=1;stufB.needsUpdate=true;return stufB}
 const ACC=LOOK.acc;
 const A={LOOK,ok:false,on:false,ms:0,dt:0,prof:[0,0,0,0,0]};   // prof: Welt/Kamera, Sammeln+Atlas, Rendern, Anzeige+HUD, davon Sammeln (Figuren, Knochen) allein (ms, geglaettet)
 let T=null,st=0,hooked=false,R=null,gl=null,rq=-1,scene3=null,cam3=null,sun=null,hemi=null,
  wgrp=null,wsig='',pgrp=null,psig='',decM=null,tf=null,bbM=null,silM=null,cT=-1,aKY=1/270,bbGeo=null,bbP,bbU,bbC,matBB=null,matSil=null,
  cone=null,coneP=null,lkey='',E=null,vw=0,RX=1,RZ=0,TX=0,TZ=1,fcx=0,fcy=0,fcz=0,camInit=false,lastT=0,erred=false,
  ld=null,verl=false,not2=false,spaet=false,sh=null,vg=null,vq=-1;   // ld = laufender Aufbau, verl = WebGL verloren, not2 = online im 2D-Bild, bis der Aufbau fertig ist, spaet = Three.js kam erst nach dem Aufgeben
 const YS=K3D.YS,LV=K3D.LV,PB=new WeakMap(),HDG=new Map();   // HDG: Blickrichtung je Figur

 // ---------------------------------------------------------- LADEN
 A.preload=function(){if(st!==0)return;hook();if(!K3D.webgl()){st=-1;return}st=1;let pr;
  try{pr=new Function('u','return import(u)')(SRC)}catch(e){st=-1;return}
  pr.then(m=>{T=m;farbSpeicher(m);schattenKurz(m);knochenKurz(m);if(st===-1)spaet=true;else{st=2;A.ok=true}},e=>{console.warn('3D: Three.js konnte nicht geladen werden',e);st=-1})};
  // SCHATTEN BILLIGER, GLEICHES BILD: Three.js liest je Bildpunkt 17-mal in der Schattenkarte, trifft dabei aber nur 9 verschiedene Punkte. Hier jeder Punkt hoechstens einmal, mit denselben Gewichten (Summe 17).
 // Erst die Mitte und die vier Ecken: sind sie gleich (ganz im Licht oder ganz im Schatten, fast ueberall), ist das Ergebnis schon klar. Flaechen, die von der Sonne weg zeigen, bekommen im Comic-Stoff ohnehin kein Sonnenlicht (LOOK.stufen: erst ab .16): dort gar nicht lesen
 function schattenKurz(T){const C=T.ShaderChunk||{},a=C.shadowmap_pars_fragment||'',b=C.lights_fragment_begin||'',i=a.indexOf('vec2 texelSize',a.indexOf('SHADOWMAP_TYPE_PCF )',a.indexOf('float getShadow'))),k='* ( 1.0 / 17.0 );',j=a.indexOf(k,i),z='directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap';if(i<0||j<0||!b.includes(z)){console.warn('3D: Schatten-Kurzweg passt nicht zu dieser Three.js-Fassung');return}
  C.shadowmap_pars_fragment=a.slice(0,i)+`vec2 tz=1./shadowMapSize,sp=shadowCoord.xy*shadowMapSize,sc=floor(sp),sf=sp-sc;vec2 sx=vec2(sf.x<.5?-tz.x:tz.x,0.),sy=vec2(0.,sf.y<.5?-tz.y:tz.y),su=(sc+.5)*tz;float cz=shadowCoord.z;
			float s0=texture2DCompare(shadowMap,su,cz),s1=texture2DCompare(shadowMap,su+sx+sy,cz),s2=texture2DCompare(shadowMap,su-sx-sy,cz)+texture2DCompare(shadowMap,su+sx-sy,cz)+texture2DCompare(shadowMap,su-sx+sy,cz),s5=s0+s1+s2;
			if(s5<.5)shadow=0.;else if(s5>4.5)shadow=1.;
			else shadow=(4.*s0+2.*s1+s2+3.*(texture2DCompare(shadowMap,su+sx,cz)+texture2DCompare(shadowMap,su+sy,cz))+texture2DCompare(shadowMap,su-sx,cz)+texture2DCompare(shadowMap,su-sy,cz))/17.;`+a.slice(j+k.length);
  C.lights_fragment_begin=b.replace(z,`#ifdef TOON
		if(dot(geometryNormal,directLight.direction)>.12)
		#endif
		`+z)}
 // FIGUREN BILLIGER, GLEICHES BILD: fast jede Ecke haengt an genau einem Knochen, Three.js holt trotzdem vier Knochen (16 Lesevorgaenge) und rechnet mit ganzen Matrizen. Hier: ein Knochen, weitere nur bei Ecken mit geteiltem Gewicht
 function knochenKurz(T){const C=T.ShaderChunk||{};if(!/boneMatW = getBoneMatrix/.test(C.skinbase_vertex)||!/boneMatW \* skinVertex/.test(C.skinning_vertex)){console.warn('3D: Knochen-Kurzweg passt nicht zu dieser Three.js-Fassung');return}
  C.skinbase_vertex=`#ifdef USE_SKINNING
	mat4 boneM=getBoneMatrix(skinIndex.x);
	if(skinWeight.x<.999){boneM*=skinWeight.x;if(skinWeight.y>0.)boneM+=getBoneMatrix(skinIndex.y)*skinWeight.y;if(skinWeight.z>0.)boneM+=getBoneMatrix(skinIndex.z)*skinWeight.z;if(skinWeight.w>0.)boneM+=getBoneMatrix(skinIndex.w)*skinWeight.w;}
#endif`;
  C.skinnormal_vertex=`#ifdef USE_SKINNING
	objectNormal=(bindMatrixInverse*(boneM*(bindMatrix*vec4(objectNormal,0.)))).xyz;
	#ifdef USE_TANGENT
		objectTangent=(bindMatrixInverse*(boneM*(bindMatrix*vec4(objectTangent,0.)))).xyz;
	#endif
#endif`;
  C.skinning_vertex=`#ifdef USE_SKINNING
	transformed=(bindMatrixInverse*(boneM*(bindMatrix*vec4(transformed,1.)))).xyz;
#endif`}
 // Farbtexte ('#ff8a30') liest Three.js jedes Mal neu mit Suchmustern aus. Effekte, Ringe und Figuren setzen sie in jedem Bild: Ergebnis merken
 function farbSpeicher(T){const P=T.Color.prototype,s0=P.setStyle,M=new Map();P.setStyle=function(s,r){if(r!==undefined||typeof s!=='string')return s0.apply(this,arguments);let c=M.get(s);if(!c){s0.call(this,s);if(M.size>500)M.clear();M.set(s,[this.r,this.g,this.b]);return this}this.r=c[0];this.g=c[1];this.b=c[2];return this}}
 Object.defineProperty(A,'lost',{get:()=>verl||not2});   // true: gerade laeuft das 2D-Bild, auch die Steuerung ist dann nicht gedreht (K3D.view)
 A.state=()=>st;   // 0 noch nicht geladen, 1 laedt, 2 bereit, -1 fehlgeschlagen (dann laeuft das alte 2D-Bild)
 const hg=(x,y)=>x===x&&y===y?K3D.hAt(x,y):0,gz=e=>typeof e.z==='number'?e.z:hg(e.x,e.y);
 // Welt -> Bildschirm (Canvas-Einheiten des Spiels), s = Massstab an der Stelle
 function ts(x,y,z){const Z=y*YS,vz=-(E[2]*x+E[6]*z+E[10]*Z+E[14]);if(!(vz>1))return{x:-9999,y:-9999,s:0};const s=KS/vz;
  return{x:W/2+(E[0]*x+E[4]*z+E[8]*Z+E[12])*s,y:H/2-(E[1]*x+E[5]*z+E[9]*Z+E[13])*s,s}}
 const pj3=(x,y)=>ts(x,y,hg(x,y));
 // Umkehrung fuer die Maus: Bildpunkt -> Stelle auf dem Boden in Hoehe h [x,y] oder null
 A.toBoden=(X,Y,h)=>{if(!E)return null;const a=(X-W/2)/KS,b=-(Y-H/2)/KS,dx=E[0]*a+E[1]*b-E[2],dy=E[4]*a+E[5]*b-E[6],dz=E[8]*a+E[9]*b-E[10];if(!(dy<-.01))return null;const c=cam3.position,n=(h-c.y)/dy;return n>0?[c.x+dx*n,(c.z+dz*n)/YS]:null};
 A.toScreen=(x,y,z)=>E?ts(x,y,typeof z==='number'?z:hg(x,y)):pj(x,y);

 // ---------------------------------------------------------- FARBEN UND FORMEN
 const CCa={};const colL=h=>{let c=CCa[h];if(!c){const k=new T.Color(h);c=CCa[h]=[k.r,k.g,k.b]}return c};
 const mul=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],wa=(c,a)=>[c[0],c[1],c[2],a];
 const hexRGB=h=>{const n=parseInt(String(h).slice(1),16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
 const hs=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)^0x5bf03635;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
 const mkB=al=>({p:[],n:[],c:[],al:!!al});
 function quad(B,a,b,c,d,ca,cb,cc,cd){cb=cb||ca;cc=cc||ca;cd=cd||ca;const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  const V=[a,b,c,a,c,d],K=[ca,cb,cc,ca,cc,cd];for(let i=0;i<6;i++){const v=V[i],k=K[i];B.p.push(v[0],v[1],v[2]);B.n.push(nx,ny,nz);B.c.push(k[0],k[1],k[2]);if(B.al)B.c.push(k[3]===undefined?1:k[3])}}
 // Seitenflaeche: d 0 Nord(-Z) 1 Sued(+Z) 2 Ost(+X) 3 West(-X); a0..a1 laeuft entlang, f ist die feste Achse
 function side(B,d,a0,a1,f,lo,hi,cb,ct){ct=ct||cb;
  if(d===0)quad(B,[a1,lo,f],[a0,lo,f],[a0,hi,f],[a1,hi,f],cb,cb,ct,ct);else if(d===1)quad(B,[a0,lo,f],[a1,lo,f],[a1,hi,f],[a0,hi,f],cb,cb,ct,ct);
  else if(d===2)quad(B,[f,lo,a1],[f,lo,a0],[f,hi,a0],[f,hi,a1],cb,cb,ct,ct);else quad(B,[f,lo,a0],[f,lo,a1],[f,hi,a1],[f,hi,a0],cb,cb,ct,ct)}
 function box(B,x0,x1,y0,y1,z0,z1,ct,cs,cb){cs=cs||ct;cb=cb||cs;quad(B,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],ct);
  side(B,0,x0,x1,z0,y0,y1,cb,cs);side(B,1,x0,x1,z1,y0,y1,cb,cs);side(B,2,z0,z1,x1,y0,y1,cb,cs);side(B,3,z0,z1,x0,y0,y1,cb,cs)}
 // Vieleck-Saeule, oben auf r1 verjuengt (r1=0 = Spitze)
 function prism(B,x,z,y0,y1,r0,r1,n,cb,ct,rot,cap){rot=rot||0;for(let i=0;i<n;i++){const a0=rot+i/n*6.2832,a1=rot+(i+1)/n*6.2832,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
   quad(B,[x+c1*r0,y0,z+s1*r0],[x+c0*r0,y0,z+s0*r0],[x+c0*r1,y1,z+s0*r1],[x+c1*r1,y1,z+s1*r1],cb,cb,ct,ct);
   if(r1>0)quad(B,[x,y1,z],[x+c1*r1,y1,z+s1*r1],[x+c0*r1,y1,z+s0*r1],[x+c0*r1,y1,z+s0*r1],cap||ct)}}
 // Flacher Ring/Scheibe auf dem Boden (folgt der Bodenhoehe), x/y in Spiel-Einheiten, r = echter Radius
 function ring(B,x,y,r0,r1,c,a,n){n=n||28;const k=wa(c,a),pt=(an,r)=>{const px=x+Math.cos(an)*r,pz=y*YS+Math.sin(an)*r;return[px,hg(px,pz/YS)+.7,pz]};
  for(let i=0;i<n;i++){const a0=i/n*6.2832,a1=(i+1)/n*6.2832;quad(B,pt(a1,r1),pt(a0,r1),pt(a0,r0),pt(a1,r0),k)}}
 function mesh(B,mat){if(!B.p.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(B.c,B.al?4:3));const m=new T.Mesh(g,mat);m.frustumCulled=false;return m}
 // ECKEN TEILEN (236): gleiche Ecken (alle Werte bitgleich) nur einmal speichern und ueber eine Liste zeichnen. Das Bild bleibt genau gleich, die Grafikkarte
 // rechnet aber jede Ecke nur einmal statt bis zu sechsmal (bei Figuren samt Knochen, und das in jedem Durchgang: Figur, Kontur, Rand, Umriss, Schatten).
 // Nur feste Netze: wer Ecken spaeter einzeln aendert (DynamicDrawUsage), bleibt, wie er ist. Gruppen und drawRange bleiben gueltig (Listenplatz i zeigt auf die alte Ecke i)
 function idx(g,T3){if(!g||g.index||g.isInstancedBufferGeometry||!T3)return g;const P=g.attributes.position;if(!P||P.count<64)return g;for(const k in g.morphAttributes)return g;
  const A=[];for(const k in g.attributes){const a=g.attributes[k];if(a.isInterleavedBufferAttribute||a.usage!==T3.StaticDrawUsage||a.array.length!==a.count*a.itemSize)return g;const r=a.array;A.push([k,a,r instanceof Float32Array?new Uint32Array(r.buffer,r.byteOffset,r.length):r,a.itemSize])}
  const n=P.count,I=n<65536?new Uint16Array(n):new Uint32Array(n),E=new Int32Array(n),N=new Int32Array(n);let gT=128;while(gT<n*2)gT*=2;const H=new Int32Array(gT).fill(-1);gT--;let u=0;   // H: Streutabelle (statt Map: rund viermal schneller), E: eindeutige Ecke -> alte Ecke, N: naechste mit gleichem Schluessel
  const gleich=(a,b)=>{for(const[,,v,z]of A){const x=a*z,y=b*z;for(let j=0;j<z;j++)if(v[x+j]!==v[y+j])return false}return true};
  for(let i=0;i<n;i++){let h=-2128831035;for(const[,,v,z]of A){const o=i*z;for(let j=0;j<z;j++)h=Math.imul(h^v[o+j],16777619)}
   h=(h^h>>>15)&gT;let c=H[h];while(c>=0&&!gleich(E[c],i))c=N[c];
   if(c<0){c=u++;E[c]=i;N[c]=H[h];H[h]=c}I[i]=c}
  if(u>n*.85)return g;   // lohnt nicht
  for(const[k,a,,z]of A){const r=a.array,q=new r.constructor(u*z);for(let c=0;c<u;c++){const o=E[c]*z,w=c*z;for(let j=0;j<z;j++)q[w+j]=r[o+j]}g.setAttribute(k,new T3.BufferAttribute(q,z,a.normalized))}
  g.setIndex(new T3.BufferAttribute(I,1));g.userData.geteilt=n;return g}
 A.idx=idx;
 // Grosse Karten (SHOWDOWN): ein festes Netz in Felder von 300 Einheiten teilen. Gezeichnet wird nur, was im Bild oder im Schattenbild liegt
 const gross=()=>!!K3D.M&&K3D.M.w>1000,spanne=g=>{g.computeBoundingSphere();g.boundingSphere.radius+=24};
 function stuecke(m){if(!m||!gross())return m?[m]:[];const G=m.geometry,A=Object.entries(G.attributes),P=G.attributes.position.array,F=new Map(),R=[];
  for(let t=0;t<P.length;t+=9){const k=Math.floor((P[t]+P[t+3]+P[t+6])/900)*1000+Math.floor((P[t+2]+P[t+5]+P[t+8])/900);let L=F.get(k);if(!L)F.set(k,L=[]);L.push(t/3)}
  for(const L of F.values()){const g=new T.BufferGeometry();for(const[n,a]of A){const s=a.itemSize*3,z=new Float32Array(L.length*s);L.forEach((v,i)=>{const o=v*a.itemSize;for(let j=0;j<s;j++)z[i*s+j]=a.array[o+j]});g.setAttribute(n,new T.BufferAttribute(z,a.itemSize))}
   spanne(g);const q=new T.Mesh(g,m.material);q.castShadow=m.castShadow;q.receiveShadow=m.receiveShadow;q.renderOrder=m.renderOrder;R.push(q)}G.dispose();return R}
 function freeGrp(g){if(!g)return;scene3.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}

 // ---------------------------------------------------------- MOTIVE JE WELT
 // Jedes Motiv wird am Nullpunkt gebaut (y nach oben, Vorderseite +z) und mit an() gedreht, gekippt und versetzt in das grosse Netz uebernommen.
 // Alles landet in den vorhandenen Netzen B (beleuchtet) und G (leuchtend), nur Bewegtes bekommt eigene: lebMat, parMat, dunMat (je ein Zeichenaufruf).
 function an(B,S,x,y,z,k,ry,rz){k=k||1;const c=Math.cos(ry||0),s=Math.sin(ry||0),c2=Math.cos(rz||0),s2=Math.sin(rz||0);for(let i=0;i<S.p.length;i+=3)for(const[A,O,q]of[[S.p,B.p,1],[S.n,B.n,0]]){const X=A[i]*c2-A[i+1]*s2,Y=A[i]*s2+A[i+1]*c2,Z=A[i+2],m=q?k:1;O.push((X*c+Z*s)*m+(q?x:0),Y*m+(q?y:0),(Z*c-X*s)*m+(q?z:0))}for(const v of S.c)B.c.push(v)}
 const bau1=fn=>{const S=mkB(),L=mkB();fn(S,L);return[S,L]},setz=(B,G,m,x,y,z,k,ry,rz)=>{an(B,m[0],x,y,z,k,ry,rz);if(m[1].p.length)an(G,m[1],x,y,z,k,ry,rz)};
 // ovale Vieleck-Saeule und gestreckter Leib aus Ringen [x, y, Hoehe, Breite] entlang x
 function oval(B,x,z,y0,y1,a0,b0,a1,b1,n,cb,ct,cap){for(let i=0;i<n;i++){const u=i/n*6.2832,v=(i+1)/n*6.2832,C=Math.cos,N=Math.sin,p=(t,a,b,y)=>[x+C(t)*a,y,z+N(t)*b];quad(B,p(v,a0,b0,y0),p(u,a0,b0,y0),p(u,a1,b1,y1),p(v,a1,b1,y1),cb,cb,ct,ct);if(a1>0)quad(B,[x,y1,z],p(v,a1,b1,y1),p(u,a1,b1,y1),p(u,a1,b1,y1),cap||ct)}}
 function leib(B,R,n,c,cu){if(R[1][0]<R[0][0])R=R.slice().reverse();for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const u=i/n*6.2832,v=(i+1)/n*6.2832,p=(r,t)=>[r[0],r[1]+Math.sin(t)*r[2],Math.cos(t)*r[3]],k=Math.sin((u+v)/2)<-.2&&cu?cu:c;quad(B,p(R[j],u),p(R[j+1],u),p(R[j+1],v),p(R[j],v),k)}}
 const TM3=[['#7fa6b0','#4a727f','#234552','#d4b050'],['#5a5358','#383034','#1e181c','#9a5230'],['#eaf8ff','#9ccbe6','#4f86ae','#ffffff'],['#8a6a44','#5c4229','#352416','#6a8a3a']];
 // Gefallener Thron: gleiche Silhouette wie im Menue, 112 hoch, 8 Grad gekippt, auf Truemmern
 const thron3=(wd,rng)=>bau1((S,L)=>{const[l,m,d,t]=TM3[wd].map(colL),ac=colL(ACC[wd]),T=mkB(),U=mkB();box(T,-28,28,0,80,-12,0,l,m,d);box(T,-19,19,26,72,0,1.2,d,mul(d,.6));for(const s of[-1,1]){prism(T,s*22,-6,80,112,9,0,4,m,l,.785);box(T,s*33-7,s*33+7,0,40,-8,34,l,s<0?l:m,d);box(T,s*33-9,s*33+9,38,44,-10,36,t,m);prism(T,s*33,30,44,52,5,3,6,t,t);box(T,s*24-1.4,s*24+1.4,18,82,0,1.6,t,t)}
   box(T,-9,-2,80,93,-11,-1,l,m);box(T,-2,4,80,87,-11,-1,l,m);box(T,4,9,80,91,-11,-1,m,d);box(T,-28,28,0,24,0,32,l,m,d);box(T,-30,30,24,30,0,35,l,m);box(T,-28,28,14,17,32,33,t,t);prism(U,0,2,46,66,6,0,4,mul(ac,.7),ac,.785);
   if(wd===0)for(const[x,y,z]of[[-30,44,10],[34,8,36],[-14,93,-5]])korall(T,x,y,z,1,colL('#d05a7a'),rng);
   if(wd===1)for(const[x,y0,y1]of[[-24,4,40],[-15,30,76],[12,6,24],[25,20,60],[33,4,34]])box(U,x-.9,x+.9,y0,y1,x>30?34:x<0||x>20?.8:32,x>30?35:x<0||x>20?2:33.4,ac,ac);
   if(wd===2){const w=[1,1,1];box(T,-29,29,30,33,1,35,w,w);for(const s of[-1,1])box(T,s*33-9,s*33+9,44,47,-9,30,w,w);box(T,-10,10,90,95,-10,-2,w,w);for(const x of[-22,-9,6,19])prism(T,x,34,24-9-hs(x,4)*7,25,0,2.4,4,l,w)}
   if(wd===3){const g=colL('#4d7a2a');box(T,-24,10,30,32.6,4,34,g,g);box(T,-42,-25,44,46.6,-8,20,g,g);box(T,12,27,80,83,-11,-2,g,g);for(const s of[-1,1])for(let i=0;i<5;i++)box(T,s*(38-i*2)-2.4,s*(38-i*2)+2.4,i*17,i*17+18,2+i%2*3,7+i%2*3,colL('#6a4a2c'),d)}
   an(S,T,0,4,0,1,0,-.14);an(L,U,0,4,0,1,0,-.14);
   for(let i=0;i<12;i++){const a=i*.5236+rng(),r=34+rng()*26,q=6+rng()*9,Q=mkB();box(Q,-q,q,-3,q*(.7+rng()*.5),-q*.8,q*.8,l,m,d);an(S,Q,Math.cos(a)*r*1.2,0,Math.sin(a)*r*.8+8,1,rng()*3,rng()*.7-.35)}const Z=mkB();prism(Z,0,0,0,26,7,0,4,m,l,.785);an(S,Z,50,5,40,1,.6,1.35)});
 function korall(B,x,y,z,k,c,rng){for(let i=0;i<5;i++){const Q=mkB(),h=9+rng()*8;prism(Q,0,0,0,h,1.7,1,5,mul(c,.6),c);prism(Q,0,0,h,h+3,1.6,.4,5,c,mixc(c,[1,1,1],.4));an(B,Q,x,y,z,k,i*1.3+rng(),(i?.35+rng()*.5:0))}}
 const saeule3=(h,ganz,rng)=>bau1(S=>{const l=colL('#6fa2b0'),m=colL('#3b6d7e'),d=colL('#163c4a'),t=colL('#b08a3a');box(S,-17,17,0,8,-17,17,m,d);let y=8;while(y<h-4){const e=Math.min(h,y+20+rng()*9);prism(S,(rng()-.5)*2,(rng()-.5)*2,y,e,12,11.6,10,d,m,rng(),l);y=e}if(ganz){prism(S,0,0,h,h+5,12,17,8,m,l,.39);box(S,-18,18,h+5,h+11,-18,18,l,m);box(S,-18.6,18.6,h+7,h+9,-18.6,18.6,t,t)}else{prism(S,-3,2,h,h+9,8,4,6,m,l,1);prism(S,5,-4,h,h+4,5,3,5,m,l)}});
 // Koenig: Kopf mit Krone (k), als Statue mit Schultern und Dreizack (f)
 const koenig3=f=>bau1((S,L)=>{const l=colL('#86b4be'),m=colL('#54899a'),d=colL('#22505f'),t=colL('#d4b050'),y=f?30:0;if(f){oval(S,0,0,0,22,11,8,17,10,8,d,m);oval(S,0,0,22,30,17,10,7,6,8,m,l);for(const s of[-1,1])box(S,s*17-5,s*17+5,6,24,-5,6,l,m,d);box(S,20,22.4,0,62,5,7.4,t,t);box(S,14,28.4,50,52.6,5,7.4,t,t);for(const x of[14,20,26])prism(S,x+1.2,6.2,52,62,1.8,0,4,t,t)}
   oval(S,0,0,y,y+7,6,5,9,8,8,m,m);oval(S,0,0,y+7,y+19,9,8,9.4,8.6,8,m,l);oval(S,0,0,y+19,y+23,9.4,8.6,7,6,8,l,l);oval(S,0,4,y-4,y+9,3,2,8,6,7,d,m);box(S,-1.6,1.6,y+9,y+15,7.6,10.4,l,m);for(const s of[-1,1]){box(S,s*4-2.6,s*4+2.6,y+15.6,y+17,7.4,9.2,d,d);box(S,s*4-2,s*4+2,y+13.4,y+14.4,7.6,8.8,d,d)}
   oval(S,0,0,y+20,y+24,9.8,9,10.4,9.6,10,t,t);for(let i=0;i<5;i++){const a=i*1.2566+1.57;prism(S,Math.cos(a)*8.6,Math.sin(a)*7.8,y+24,y+(i?33:29),2.8,0,4,t,mixc(t,[1,1,1],.3))}prism(L,0,9.6,y+20,y+25,2,0,4,colL(ACC[0]),[1,1,1])});
 const ofen3=(w,z,h)=>bau1((S,L)=>{const l=colL('#6a4a3c'),m=colL('#44302a'),d=colL('#1c120f'),t=colL('#9a5a38'),g0=colL('#ff6a18'),g1=colL('#ffc050');box(S,-w,w,0,h*.8,-z,z,l,m,d);box(S,-w-1.5,w+1.5,0,5,-z-1.5,z+1.5,t,d);box(S,-w-1.5,w+1.5,h*.78,h*.86,-z-1.5,z+1.5,t,m);prism(S,0,0,h*.86,h*1.3,Math.min(w,z)*.6,Math.min(w,z)*.42,8,d,m,.39);prism(L,0,0,h*1.3,h*1.31,Math.min(w,z)*.36,Math.min(w,z)*.36,8,g0,g1,.39);
   for(let i=0;i<4;i++){const o=i%2?w:z,b=(i%2?z:w)*.52,Q=mkB(),R0=mkB();quad(R0,[-b,7,0],[b,7,0],[b*.8,h*.6,0],[-b*.8,h*.6,0],g1,g1,g0,g0);for(let j=-1;j<=1;j++)box(Q,j*b*.5-1,j*b*.5+1,6,h*.6,0,1.4,d,d);box(Q,-b-2,b+2,h*.6,h*.6+3.4,0,2.4,t,m);an(L,R0,Math.sin(i*1.5708)*(o+.5),0,Math.cos(i*1.5708)*(o+.5),1,i*1.5708);an(S,Q,Math.sin(i*1.5708)*(o+.5),0,Math.cos(i*1.5708)*(o+.5),1,i*1.5708)}});
 const eis3=(w,z,h)=>bau1((S,L)=>{const l=colL('#d4eefa'),m=colL('#86bbd8'),d=colL('#3a6e94'),k=colL('#16324e'),s1=[1,1,1];box(S,-w,w,0,6,-z,z,s1,l,m);oval(S,0,0,5,h*.94,w*1.22,z*1.22,w*1.02,z*.98,6,d,m,l);prism(S,w*.5,z*.4,h*.5,h*1.12,w*.4,0,5,m,l);prism(S,-w*.62,-z*.3,h*.4,h*1.06,w*.34,0,5,m,l,1);oval(S,0,0,h*.94,h*.99,w*.96,z*.92,w*.6,z*.6,7,s1,s1,s1);
   // eingefrorener Krieger: dunkler Schattenriss auf allen vier Seiten
   for(let i=0;i<4;i++){const o=(i%2?w:z)*1.09,Q=mkB(),A=mkB(),b=h*.1;box(Q,-b,b,8,h*.5,0,1,k,k);box(Q,-b*1.5,b*1.5,h*.36,h*.54,0,1,k,k);oval(Q,0,.4,h*.56,h*.72,b*.8,.6,b*.7,.6,6,k,k);box(Q,b*1.5,b*2,h*.2,h*.82,0,1,k,k);for(const e of[-1,1])box(A,e*b*.32-.7,e*b*.32+.7,h*.63,h*.645,1,1.8,colL(ACC[2]),colL(ACC[2]));an(S,Q,Math.sin(i*1.5708)*o,0,Math.cos(i*1.5708)*o,1,i*1.5708);an(L,A,Math.sin(i*1.5708)*o,0,Math.cos(i*1.5708)*o,1,i*1.5708)}});
 const gesicht=(S,L,y,r,k)=>{const d=colL('#080604'),e=colL('#c8ff6a');for(const s of[-1,1]){const Q=mkB();box(Q,-4.4*k,4.4*k,-2*k,2.6*k,0,1.6,d,d);an(S,Q,s*5.6*k,y,r,1,0,s*.35);box(L,s*5.6*k-1.5*k,s*5.6*k+1.5*k,y-.8*k,y+.9*k,r+1.4,r+2.2,e,e)}box(S,-7*k,7*k,y-12*k,y-7*k,r-.4,r+1.4,d,d);for(const x of[-4,1,5])box(S,x*k-1*k,x*k+1*k,y-9*k,y-6.6*k,r+1.2,r+1.8,colL('#5c4229'),colL('#5c4229'))};
 const stumpf3=(w,z,h)=>bau1((S,L)=>{const l=colL('#6e5438'),m=colL('#463320'),d=colL('#20160d'),g=colL('#4d7a2a'),r=colL('#a88a5c');oval(S,0,0,0,9,w*1.14,z*1.14,w*.96,z*.96,10,d,m);oval(S,0,0,9,h*.9,w*.96,z*.96,w*.86,z*.86,10,m,l,r);for(const q of[.64,.38,.16])oval(S,0,0,h*.9,h*.9+.5+(.7-q),w*q,z*q,w*q,z*q,10,mul(r,.6+q*.3),mul(r,.6+q*.5),mul(r,q<.2?.6:.82));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const Q=mkB();box(Q,-5,5,0,9,-4,Math.hypot(w,z)*.5,m,d);an(S,Q,a*w*.52,0,b*z*.52,1,Math.atan2(a*w,b*z))}for(const[a,b,q]of[[-.6,.4,9],[.5,-.5,11]])prism(S,a*w,b*z,h*.84,h*.94,q,q*.8,7,g,g,1);prism(S,w*.5,z*.34,h*.6,h*1.14,5,2,6,m,l);for(let i=0;i<4;i++){const T0=mkB(),T1=mkB(),o=(i%2?w:z)*.93;gesicht(T0,T1,h*.6,0,.95);an(S,T0,Math.sin(i*1.5708)*o,0,Math.cos(i*1.5708)*o,1,i*1.5708);an(L,T1,Math.sin(i*1.5708)*o,0,Math.cos(i*1.5708)*o,1,i*1.5708)}});
 const baum3=(h,r,ges,rng)=>bau1((S,L)=>{const l=colL('#4e3a28'),m=colL('#32241a'),d=colL('#120c08');prism(S,0,0,0,h*.12,r*1.9,r*1.1,8,d,m);prism(S,0,0,h*.12,h*.55,r*1.1,r*.8,8,m,l);prism(S,0,0,h*.55,h*.78,r*.8,r*.55,7,l,m);for(let i=0;i<7;i++){const Q=mkB(),g=h*(.28+rng()*.2);prism(Q,0,0,0,g,r*.34,r*.14,5,m,l);const Z=mkB();prism(Z,0,0,0,g*.7,r*.15,.4,4,l,m);an(Q,Z,0,g*.95,0,1,rng()*6,.7);an(Q,Z,0,g*.6,0,.8,rng()*6,-.8);an(S,Q,0,h*(.52+i*.035),0,1,i*.95+rng()*.5,.5+rng()*.5)}for(let i=0;i<5;i++){const Q=mkB();box(Q,-r*.25,r*.25,0,r*.5,r*.6,r*2.3,m,d);an(S,Q,0,0,0,1,i*1.2566+rng()*.4)}if(ges)gesicht(S,L,h*.42,r*.82,r/13)});
 const grab3=a=>bau1(S=>{const l=colL('#78847a'),m=colL('#4c574f'),d=colL('#262d28');if(a){box(S,-3,3,0,34,-2.5,2.5,l,m,d);box(S,-11,11,19,25,-2.5,2.5,l,m)}else{box(S,-10,10,0,20,-3,3,l,m,d);box(S,-7,7,20,25,-3,3,l,m);box(S,-1,1,9,20,3,3.4,d,d);box(S,-4.4,4.4,14,16,3,3.4,d,d)}box(S,-13,13,-1,2,-7,9,colL('#2c3a1c'),d)});
 const amboss3=()=>bau1(S=>{const l=colL('#8a7872'),m=colL('#52403a'),d=colL('#201614');box(S,-30,30,0,10,-18,18,m,d);box(S,-13,13,10,26,-10,10,m,m,d);box(S,-18,34,26,48,-14,14,l,m,d);const Q=mkB();prism(Q,0,0,0,36,12,1,6,m,l);an(S,Q,-16,39,0,1,0,1.5708);const H=mkB();box(H,-2.6,2.6,0,62,-2.6,2.6,colL('#7a5236'),colL('#54371f'));box(H,-19,19,56,76,-9,9,l,m,d);an(S,H,44,0,22,1,.7,.42)});
 const vulkan3=rng=>bau1((S,L)=>{const m=colL('#3c1a12'),d=colL('#160806'),g=colL('#ff6a18'),h=colL('#ffc050');prism(S,0,0,0,62,150,86,11,d,m,.2);prism(S,0,0,62,120,86,36,11,m,mul(m,1.4),.2,d);prism(L,0,0,119,121,28,28,11,g,h,.2);for(let i=0;i<6;i++){const a=i*1.047+rng()*.4;let r0=36,y0=121;for(const[r1,y1]of[[62,93],[86,62],[118,32],[150,1]]){const C=Math.cos(a+rng()*.12),N=Math.sin(a+rng()*.12),w=3+rng()*3;quad(L,[C*r0-N*w+C*2,y0,N*r0+C*w+N*2],[C*r0+N*w+C*2,y0,N*r0-C*w+N*2],[C*r1+N*w+C*2,y1,N*r1-C*w+N*2],[C*r1-N*w+C*2,y1,N*r1+C*w+N*2],g,g,mul(g,.7),mul(g,.7));r0=r1;y0=y1}}});
 const schlot3=h=>bau1((S,L)=>{const l=colL('#6a4a3c'),m=colL('#3e2a24'),d=colL('#170d0a'),g=colL('#ff7a24');prism(S,0,0,0,h,20,13,9,d,m);for(const q of[.2,.5,.8])prism(S,0,0,h*q,h*q+6,21-q*6,20.5-q*6,9,l,l);prism(S,0,0,h,h+7,16,17,9,m,l);prism(L,0,0,h+7,h+7.4,12,12,9,g,colL('#ffd070'));box(L,-4,4,h*.28,h*.42,17,18.6,g,g);box(S,-34,-14,0,h*.4,-12,12,l,m,d);box(L,-28,-20,10,h*.3,12,12.6,g,g)});
 const gipfel3=(h,r,rng)=>bau1(S=>{const l=colL('#e8f6ff'),m=colL('#88b0cc'),d=colL('#3c6a8e');prism(S,0,0,0,h*.55,r,r*.5,7,d,m,rng());prism(S,0,0,h*.52,h,r*.56,0,7,l,[1,1,1],rng());prism(S,r*.7,r*.2,0,h*.5,r*.5,0,6,d,l);prism(S,-r*.6,r*.4,0,h*.38,r*.46,0,6,d,l)});
 const dorn3=(h,rng)=>bau1((S,L)=>{const l=colL('#e0f5ff'),m=colL('#7fb6d6'),d=colL('#2f6088');for(let i=0;i<4;i++){const Q=mkB(),g=h*(i?.35+rng()*.35:1);prism(Q,0,0,0,g*.75,g*.16,g*.11,5,d,m);prism(Q,0,0,g*.75,g,g*.11,0,5,m,l);an(S,Q,i?Math.cos(i*2.1)*h*.17:0,0,i?Math.sin(i*2.1)*h*.17:0,1,i*2,i?.22:.05)}prism(L,h*.14,h*.12,0,h*.3,h*.05,0,4,mul(colL(ACC[2]),.4),colL(ACC[2]))});
 // Reste der grossen Kuppel: drei Rippen und ein Stueck Ring
 const kuppel3=()=>bau1(S=>{const l=colL('#5f9aab'),m=colL('#316878'),d=colL('#123845'),t=colL('#b08a3a');for(const[ry,n]of[[-.9,9],[-.2,12],[.55,7],[1.2,5]])for(let i=0;i<n;i++){const a=i*.131,b=(i+1)*.131,R=130,Q=mkB(),p=(u,r)=>[Math.cos(u)*r,Math.sin(u)*r];const[A0,A1]=p(a,R),[B0,B1]=p(b,R),[C0,C1]=p(b,R-13),[D0,D1]=p(a,R-13);quad(Q,[D0,D1,7],[A0,A1,7],[B0,B1,7],[C0,C1,7],m);quad(Q,[A0,A1,-7],[D0,D1,-7],[C0,C1,-7],[B0,B1,-7],m);quad(Q,[A0,A1,7],[A0,A1,-7],[B0,B1,-7],[B0,B1,7],l);quad(Q,[D0,D1,-7],[D0,D1,7],[C0,C1,7],[C0,C1,-7],d);if(i===3)box(Q,R-15,R+2,50,54,-8,8,t,t);an(S,Q,0,0,0,1,ry)}});

 // ---------------------------------------------------------- BEWEGTES: eine Form fuer alles, die Bewegung rechnet die Grafikkarte aus uT (= tick)
 // q0 = Art (0 pendeln/wogen um q1.y, 1 im Kreis um q1.xyz mit Radius q1.w, 2 Drehung um q1.xyz, Blickrichtung q1.w), Phase, Tempo, Staerke. fl > 0 Fluegelschlag, < 0 Schwanzschlag
 const mkL=()=>({p:[],n:[],c:[],q:[],o:[],f:[]});
 function leb(L,S,q,o,fl){for(let i=0;i<S.p.length;i+=3){L.p.push(S.p[i],S.p[i+1],S.p[i+2]);L.n.push(S.n[i],S.n[i+1],S.n[i+2]);L.c.push(S.c[i],S.c[i+1],S.c[i+2]);L.q.push(q[0],q[1],q[2],q[3]);L.o.push(o[0],o[1],o[2],o[3]||0);L.f.push(fl||0)}}
 const FOGU=()=>({uT:{value:0},uF:{value:new T.Color()},uN:{value:new T.Vector2(1,2)}});
 const lebMat=()=>new T.ShaderMaterial({uniforms:FOGU(),side:T.DoubleSide,vertexShader:'attribute vec3 col;attribute vec4 q0;attribute vec4 q1;attribute float fl;uniform float uT;varying vec3 vC;varying float vZ;'+
  'void main(){vec3 p=position,n=normal;if(q0.x<.5){float w=(p.y-q1.y)*q0.w;p.x+=sin(uT*q0.z+q0.y+p.y*.05)*w;p.z+=cos(uT*q0.z*.8+q0.y)*w*.5;}'+
  'else if(q0.x<1.5){if(fl>0.)p.y+=sin(uT*.16+q0.y*7.)*abs(p.z)*fl;else p.z+=sin(uT*.09+p.x*.06+q0.y*5.)*fl*max(0.,6.-p.x)*.12;float a=q0.y+uT*q0.z;vec2 d=normalize(vec2(-sin(a),cos(a)*.82)*sign(q0.z));'+
  'p=vec3(p.x*d.x-p.z*d.y,p.y+sin(uT*.013+q0.y*3.)*q0.w,p.x*d.y+p.z*d.x)+vec3(q1.x+cos(a)*q1.w,q1.y,q1.z+sin(a)*q1.w*.82);n=vec3(n.x*d.x-n.z*d.y,n.y,n.x*d.y+n.z*d.x);}'+
  'else{float a=q0.y+uT*q0.z,c=cos(a),s=sin(a),C=cos(q1.w),S=sin(q1.w);p.xy=mat2(c,s,-s,c)*p.xy;n.xy=mat2(c,s,-s,c)*n.xy;p=vec3(p.x*C+p.z*S,p.y,p.z*C-p.x*S)+q1.xyz;n=vec3(n.x*C+n.z*S,n.y,n.z*C-n.x*S);}'+
  'float li=dot(normalize(n),vec3(.36,.82,.44));vC=col*(li>.6?1.28:li>.16?.92:.6);vec4 m=modelViewMatrix*vec4(p,1.);vZ=-m.z;gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform vec3 uF;uniform vec2 uN;varying vec3 vC;varying float vZ;void main(){gl_FragColor=vec4(mix(vC,uF,smoothstep(uN.x,uN.y,vZ)),1.);\n#include <colorspace_fragment>\n}'});
 // Teilchen: steigen (uV.y > 0) oder fallen (< 0) in einem festen Raum, uV.x = Wind; uA.x = 1 Ring (Blase), uA.y = Deckkraft, uA.z = 1 blinken
 const parMat=()=>new T.ShaderMaterial({uniforms:{uT:{value:0},uP:{value:1},uV:{value:new T.Vector2()},uA:{value:new T.Vector3()},uC:{value:new T.Color()},uX:{value:new T.Vector3()}},transparent:true,depthWrite:false,
  vertexShader:'attribute vec4 q0;uniform float uT,uP;uniform vec2 uV;uniform vec3 uX,uA;varying float vA;void main(){vec3 p=position;float h=uX.y;p.y=mod(p.y+uT*uV.y*q0.y,h);float k=p.y/h;p.y+=uX.z;p.x=mod(p.x+uT*uV.x*q0.y,uX.x)-200.;p.x+=sin(uT*.02+q0.x)*q0.w;p.z+=cos(uT*.017+q0.x*1.7)*q0.w;'+
  'vA=smoothstep(0.,.12,k)*(1.-smoothstep(.75,1.,k))*mix(1.,.5+.5*sin(uT*.05+q0.x*3.),uA.z);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(q0.z*uP/-m.z,1.,40.);gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform vec3 uC,uA;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float a=mix(1.-smoothstep(.25,1.,r),smoothstep(.5,.78,r)*(1.-smoothstep(.82,1.,r)),uA.x)*vA*uA.y;if(a<.01)discard;gl_FragColor=vec4(uC,a);\n#include <colorspace_fragment>\n}'});
 const dunMat=()=>new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});   // Nebelbaenke und Lichtbahnen im Abgrund
 function lebNetz(L,m){if(!L.p.length)return null;const g=new T.BufferGeometry(),A=(n,a,s)=>g.setAttribute(n,new T.Float32BufferAttribute(a,s));A('position',L.p,3);A('normal',L.n,3);A('col',L.c,3);A('q0',L.q,4);A('q1',L.o,4);A('fl',L.f,1);const o=new T.Mesh(g,m);o.frustumCulled=false;return o}
 // Wesen und Teile: Seetang, Fahne, Kette, Laterne, Zahnrad, Fisch, Wal, Wyrm, Kraehe
 const band=(h,w,c0,c1,n)=>{const S=mkB();for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,W0=w*(1-a*.7),W1=w*(1-b*.7),C0=mixc(c0,c1,a),C1=mixc(c0,c1,b);quad(S,[-W0,a*h,0],[W0,a*h,0],[W1,b*h,0],[-W1,b*h,0],C0,C0,C1,C1);quad(S,[0,a*h,-W0],[0,a*h,W0],[0,b*h,W1],[0,b*h,-W1],C0,C0,C1,C1)}return S};
 const lager=(S,x,y,z,k,ry)=>{const Q=mkB();an(Q,S,x,y,z,k,ry);return Q};
 const fahne3=(c,h)=>{const S=mkB(),d=mul(c,.6),n=6;for(let i=0;i<n;i++){const a=-i/n*h,b=-(i+1)/n*h;for(let j=0;j<4;j++){const x=-12+j*6,r=i===n-1?hs(j,3)*h*.16:0;quad(S,[x,b+r,0],[x+6,b+(i===n-1?hs(j+1,3)*h*.16:0),0],[x+6,a,0],[x,a,0],i===2&&(j===1||j===2)?colL('#e8dcc0'):i%2?d:c)}}return S};
 const kette3=(h,las)=>{const S=mkB(),c=colL('#7a5a4a'),d=colL('#2c1c16');for(let i=0;i*7<h;i++){const y=-i*7;if(i%2)box(S,-2.6,2.6,y-8,y,-.9,.9,c,d);else box(S,-.9,.9,y-8,y,-2.6,2.6,c,d)}if(las){prism(S,0,0,-h-22,-h-4,9,14,8,d,c);prism(S,0,0,-h-4,-h-3,12,11,8,colL('#ff8a24'),colL('#ffd070'))}return S};
 const later3=h=>{const S=mkB(),d=colL('#2a2018');box(S,-.6,.6,-h,0,-.6,.6,d,d);prism(S,0,0,-h,-h+5,6,0,4,d,colL('#4a3a2a'),.785);prism(S,0,0,-h-11,-h,4,5,4,colL('#c8e860'),colL('#f4ffb0'),.785);prism(S,0,0,-h-13,-h-11,5,5,4,d,d,.785);return S};
 const rad3=(R0,n)=>{const S=mkB(),c=colL('#8a5a40'),m=colL('#54382c'),d=colL('#241612');for(let i=0;i<n;i++){const a=i/n*6.2832,Q=mkB(),w=R0*6.2832/n;box(Q,-w*.54,w*.54,R0*.72,R0,-5,5,c,m,d);if(i%2)box(Q,-w*.4,w*.4,R0,R0*1.14,-5,5,c,m,d);an(S,Q,0,0,0,1,0,a)}for(let i=0;i<5;i++){const Q=mkB();box(Q,-R0*.07,R0*.07,0,R0*.76,-3.4,3.4,m,m,d);an(S,Q,0,0,0,1,0,i*1.2566)}const H0=mkB();box(H0,-R0*.17,R0*.17,-R0*.17,R0*.17,-7,7,c,c,m);an(S,H0,0,0,0,1);return S};
 const fisch3=c=>{const S=mkB(),b=mixc(c,[1,1,1],.4);leib(S,[[-7,0,.4,.2],[-3,0,2,.9],[2,0,2.8,1.4],[7,0,.4,.3]],5,c,b);quad(S,[-6,0,0],[-11,3.4,0],[-9.6,0,0],[-11,-3.4,0],c);return S};
 const wal3=()=>{const S=mkB(),c=colL('#1f5266'),u=colL('#7fa8b0');leib(S,[[58,0,3,3],[48,1,12,12],[24,2,18,17],[-8,1,15,14],[-38,0,8,6],[-62,0,3,2]],9,c,u);for(const s of[-1,1]){quad(S,[26,-8,s*12],[12,-8,s*13],[-2,-13,s*42],[10,-12,s*44],mul(c,.8));quad(S,[-58,0,0],[-70,1,s*4],[-84,2,s*24],[-70,1,s*22],mul(c,.9))}return S};
 const wyrm3=()=>{const S=mkB(),c=colL('#4f7fa8'),u=colL('#c8e8f8');leib(S,[[44,3,1,1],[34,3,5,5],[26,2,3.4,3],[10,0,8,7],[-14,0,6.4,5.6],[-44,0,4,3.4],[-84,0,.8,.8]],7,c,u);for(const s of[-1,1]){quad(S,[14,4,s*5],[-12,4,s*5],[-26,8,s*36],[8,9,s*34],mul(c,1.15));quad(S,[8,9,s*34],[-26,8,s*36],[-34,6,s*66],[-6,7,s*62],mul(c,.85));prism(S,30,s*3,6,13,1.4,0,4,u,u)}return S};
 const kraeh3=()=>{const S=mkB(),c=colL('#15191c'),d=colL('#23292e');leib(S,[[8,.6,.4,.4],[5,.8,1.8,1.6],[0,0,2.2,2],[-7,0,.8,1.6]],5,c);for(const s of[-1,1])quad(S,[3,.8,s*1.4],[-4,.8,s*1.4],[-5,1,s*12],[0,1,s*13],d);return S};

 // ---------------------------------------------------------- BODEN-DETAILS: flach, knapp ueber der Bodenflaeche, nur auf ebenen Feldern einer Stufe
 const feldH=(x,y)=>{if(!K3D.inside(x,y))return-1;const k=K3D.idx(x,y);return K3D.M.rp[k]>=0||K3D.M.sol[k]||KBILD.eigen(k)?-1:K3D.M.lv[k]};
 function platte3(B,P,c,hb){let l=-1;for(const[x,y]of P){const v=feldH(x,y);if(v<0||l>=0&&v!==l)return false;l=v}const h=l*LV+(hb||.3),k=[c[0]*(1+l*.08),c[1]*(1+l*.08),c[2]*(1+l*.08)];for(let i=1;i<P.length-1;i++){const[a,b,d]=[P[0],P[i+1],P[i]];B.p.push(a[0],h,a[1]*YS,b[0],h,b[1]*YS,d[0],h,d[1]*YS);for(let j=0;j<3;j++){B.n.push(0,1,0);B.c.push(k[0],k[1],k[2])}}return true}
 // wie platte, an Stufen, Treppen und Waenden aber sauber auf die ebenen Felder zugeschnitten
 function belag3(B,P,c,hb){if(platte3(B,P,c,hb))return;const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.max(0,Math.floor(Math.min(...X)/20)),x1=Math.min(K3D.M.nx-1,Math.floor(Math.max(...X)/20)),y0=Math.max(0,Math.floor(Math.min(...Y)/16)),y1=Math.min(K3D.M.ny-1,Math.floor(Math.max(...Y)/16));
  const ab=(Q,a,g,s)=>{const O=[];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],u=(p[a]-g)*s,v=(q[a]-g)*s;if(u>=0)O.push(p);if(u*v<0){const t=u/(u-v);O.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}return O};
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){let Q=ab(P,0,i*20+.01,1);Q=ab(Q,0,i*20+19.99,-1);Q=ab(Q,1,j*16+.01,1);Q=ab(Q,1,j*16+15.99,-1);if(Q.length>2)platte3(B,Q,c,hb)}}
 // schmaler Strich auf dem Boden
 const strich3=(B,x0,y0,x1,y1,w,c,hb)=>{const dx=x1-x0,dy=(y1-y0)*YS,L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w/YS;return platte3(B,[[x0-nx,y0-ny],[x1-nx,y1-ny],[x1+nx,y1+ny],[x0+nx,y0+ny]],c,hb)};
 // Alles im Boden bleibt leise: jede Farbe wird zu einem kleinen Teil in die Grundfarbe gemischt
 function* bodenDetail(B,G,wd,TC,WC,TR,rng){const leise=(c,k)=>mixc(TC[0],mul(c,1),k),belag0=belag3,strich0=strich3,belag=(B,P,c,hb)=>belag0(B,P,leise(c,.13),hb),strich=(Z,x0,y0,x1,y1,w,c,hb)=>strich0(B,x0,y0,x1,y1,w,leise(c,.2),hb),platte=(B,P,c,hb)=>platte3(B,P,leise(c,.2),hb),M=K3D.M,w=M.w,h=M.h,rand=(x,y)=>Math.min(x,w-x,(y)*YS,(h-y)*YS);let n=0;
  if(wd===0){for(let y=0;y<M.ny;y+=2){for(let x=0;x<M.nx;x+=2){const X=x*20,Y=y*16,c=mul(TC[(x/2+y/2)&1],1.05+rng()*.16);belag(B,[[X+1.4,Y+1.2],[X+38.6,Y+1.2],[X+38.6,Y+30.8],[X+1.4,Y+30.8]],c);if((x/2+y)%6===0)platte(B,[[X+20,Y+7],[X+30,Y+16],[X+20,Y+25],[X+10,Y+16]],mixc(TC[0],TR,.34),.4)}if(y%8===6)yield}
   for(let i=0;i<60;i++){const s=rng()*4|0,q=10+rng()*34,x=s<2?rng()*w:s<3?q:w-q,y=s===0?q:s===1?h-q:rng()*h,r=8+rng()*16,P=[];for(let j=0;j<7;j++){const a=j*.8976;P.push([x+Math.cos(a)*r*(.7+rng()*.5),y+Math.sin(a)*r*.5*(.7+rng()*.5)])}belag(B,P,mixc(TC[0],colL('#b8a678'),.42+rng()*.2),.45+i*.001)}}
  else if(wd===1){const R0=20;for(let j=0;j*R0*1.2<h+R0;j++){for(let i=0;i*R0*1.732<w+R0;i++){const x=i*R0*1.732+(j%2)*R0*.866,y=j*R0*1.2,P=q=>[0,1,2,3,4,5].map(k=>{const a=k*1.0472+.5236;return[x+Math.cos(a)*R0*q,y+Math.sin(a)*R0*q/YS]});belag(B,P(.94),mul(TC[(i+j)&1],1.16+rng()*.34));if(rand(x,y)<46&&rng()<.5){const V=P(1),k=rng()*6|0;strich(G,V[k][0],V[k][1],V[(k+1)%6][0],V[(k+1)%6][1],.9,colL('#8a300a'),.34);strich(G,V[(k+1)%6][0],V[(k+1)%6][1],V[(k+2)%6][0],V[(k+2)%6][1],.9,colL('#8a300a'),.34)}}if(j%7===6)yield}}
  else if(wd===2){const st=58,sy=44,nx=Math.ceil(w/st)+2,ny=Math.ceil(h/sy)+2,Q=[];for(let j=0;j<=ny;j++){Q.push([]);for(let i=0;i<=nx;i++)Q[j].push([(i-1)*st+(j%2)*26+(rng()-.5)*30,(j-1)*sy+(rng()-.5)*22])}for(let j=0;j<ny;j++){for(let i=0;i<nx;i++){const P=[Q[j][i],Q[j][i+1],Q[j+1][i+1],Q[j+1][i]],m=[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2],E=P.map(([a,b])=>[a+(m[0]-a)*.045,b+(m[1]-b)*.045]),c=mul(TC[(i+j)&1],1.02+rng()*.2);belag(B,E,c);if(rng()<.22){const a=rng()*3.14,d=7+rng()*9;strich(B,m[0]-Math.cos(a)*d,m[1]-Math.sin(a)*d*.7,m[0]+Math.cos(a)*d,m[1]+Math.sin(a)*d*.7,.6,mixc(c,[1,1,1],.12),.4)}}if(j%5===4)yield}
   for(let i=0;i<80;i++){const s=rng()*4|0,q=6+rng()*26,x=s<2?rng()*w:s<3?q:w-q,y=s===0?q:s===1?h-q:rng()*h,r=9+rng()*18,P=[];for(let j=0;j<7;j++){const a=j*.8976;P.push([x+Math.cos(a)*r*(.7+rng()*.5),y+Math.sin(a)*r*.5*(.7+rng()*.5)])}belag(B,P,colL(i%3?'#b4cfe0':'#d4e6f2'),.45+i*.001)}}
  else{const C=[colL('#2a2c1a'),colL('#161a10'),colL('#26321a'),colL('#332a1a')],stn=(x,y,r)=>{const P=[];for(let j=0;j<6;j++){const a=j*1.0472+rng()*.5;P.push([x+Math.cos(a)*r*(.8+rng()*.3),y+Math.sin(a)*r*.74*(.8+rng()*.3)])}belag(B,P,mul(colL(['#4a5044','#3f463a','#565c4e'][n++%3]),.8+rng()*.3),.5)};
   for(let i=0;i<150;i++){const x=rng()*w,y=rng()*h,r=12+rng()*22,P=[];for(let j=0;j<7;j++){const a=j*.8976;P.push([x+Math.cos(a)*r*(.7+rng()*.5),y+Math.sin(a)*r*.7*(.7+rng()*.5)])}belag(B,P,mul(C[i%4],1.1),.3+i*.001);if(i%50===49)yield}
   for(let x=8;x<w;x+=22)for(const j of[-1,0,1])if(rng()<.88)stn(x+rng()*5+(j?8:0),h/2+j*17+Math.sin(x*.012)*8,9.6);yield;for(let y=8;y<h;y+=17)for(const j of[-1,0,1])if(Math.abs(y-h/2)>34&&rng()<.82)stn(w/2+j*21+rng()*5,y,9);
   for(let i=0;i<340;i++){const x=rng()*w,y=rng()*h,a=rng()*3;strich(B,x,y,x+Math.cos(a)*3.4,y+Math.sin(a)*2.6,1.2,colL(['#7a5a2c','#8a4a26','#5e5a28'][i%3]),.56)}}}
 // ---------------------------------------------------------- UMLAND im Abgrund: gefallene Throne an beiden Enden, ein grosses Wahrzeichen je Laengsseite, Ecken, Streuteile
 // Hoehe waechst hoechstens mit dem Abstand zur Insel, so verdeckt nichts die Kampfflaeche
 function* umland(B,G,LB,DU,wd,q,rng,F){const M=K3D.M,WX=M.w,WZ=M.h*YS,mx=WX/2,mz=WZ/2,fels=mul(F.WD,wd===2?1:1.25),R=rng,
   fleck=(x,z,r,c,h,N)=>{const n=7,P=[];for(let i=0;i<n;i++){const a=i/n*6.2832,k=r*(.7+R()*.5);P.push([x+Math.cos(a)*k,h,z+Math.sin(a)*k])}for(let i=0;i<n;i++)quad(N,[x,h,z],P[(i+1)%n],P[i],P[i],c)},
   aus=(off)=>{const s=R()*4|0,t=R();return s===0?[-off,t*WZ,s,t]:s===1?[WX+off,t*WZ,s,t]:s===2?[t*(WX+300)-150,-off,s,t]:[t*(WX+300)-150,WZ+off,s,t]};
  // Grund: Sand, Lavaseen, Schollen, Moosflecken
  for(let i=0,n=q?70:14;i<n;i++){const[x,z]=aus(60+R()*420),r=40+R()*90;if(wd===1)fleck(x,z,r*.6,colL(i%2?'#8a2c08':'#b8480e'),BOT+.6+i*.01,G);else fleck(x,z,r,mixc(F.ABY,colL(['#8a8058','','#c8e0f0','#2a4020'][wd]),.18+R()*.14),BOT+.6+i*.01,B)}yield;
  // Throne
  {const th=thron3(wd,R);yield;for(const s of[-1,1]){const x=s<0?-84:WX+84,y=-65+M.lv[(M.ny>>1)*M.nx+(s<0?0:M.nx-1)]*LV;prism(B,x,mz,BOT,y+1,66,58,9,F.ABY,fels,.3,mul(fels,1.15));setz(B,G,th,x,y,mz,.78,s<0?1.5708:-1.5708)}}yield;
  // Wahrzeichen: Nord- und Suedseite tauschen je nach Grundriss
  const A=wd===0?kuppel3():wd===1?vulkan3(R):wd===2?eis3(27,23,76):baum3(176,25,1,R);yield;const Z=wd===0?koenig3(0):wd===1?amboss3():wd===2?gipfel3(160,104,R):baum3(150,21,1,R);yield;
  const tausch=[0,1,1,0][wd],no=tausch?Z:A,su=tausch?A:Z,KA=[1.1,1.02,2.3,1][wd],KZ=[4.4,2.1,1,1][wd],OA=[170,255,180,160][wd],OZ=[190,190,210,185][wd];
  setz(B,G,no,mx,BOT-(no===Z&&wd===0?16:0),-(tausch?OZ:OA),tausch?KZ:KA,0,no===Z&&wd===0?.42:0);if(q||wd!==1)setz(B,G,su,mx,BOT-(su===Z&&wd===0?16:0),WZ+(tausch?OA:OZ)+20,(tausch?KA:KZ)*.86,3.1416,su===Z&&wd===0?-.42:0);yield;
  // Ecken
  for(const[i,x,z]of[[0,-118,-104],[1,WX+118,-104],[2,-124,WZ+118],[3,WX+124,WZ+118]]){const h=118+R()*26,m=wd===0?saeule3(h,i%2===0,R):wd===1?schlot3(h):wd===2?dorn3(h,R):baum3(h,15,0,R);setz(B,G,m,x,BOT,z,1,R()*6);if(wd===0)korall(B,x+26,BOT,z+10,2.6,colL(i%2?'#c8466a':'#e07a3a'),R);if(wd===3)setz(B,G,grab3(i%2),x+34,BOT,z+18,1.5,R()-.5,.1);yield}
  // Streuteile
  for(let i=0,n=q?34:7;i<n;i++){const off=58+R()*250,[x,z,s,t]=aus(off);if(Math.abs(t-.5)<(s<2?.24:.25)&&off<330||(t<.1||t>.9)&&off<190)continue;const hm=Math.min(150,off*.7+64),h=hm*(.5+R()*.5),a=R()*6.28,v=i%3;
   const m=wd===0?(v===0?saeule3(h,0,R):v===1?koenig3(1):null):wd===1?(v===0?schlot3(h*.9):v===1?amboss3():null):wd===2?(v===0?dorn3(h,R):v===1?eis3(16,14,46):gipfel3(h*.8,h*.5,R)):v<2?baum3(h,7+h*.06,v,R):grab3(i%2);
   if(m)setz(B,G,m,x,BOT,z,wd===3&&v===2?1.9:v===1&&wd!==3?1.25:1,a,v===1&&wd===0?R()*.5-.25:0);else if(wd===0)korall(B,x,BOT,z,3.4,colL(['#c8466a','#e07a3a','#a050c0'][i%3]),R);else{prism(B,x,z,BOT,BOT+h*.8,16+R()*10,9,6,F.ABY,fels,a,mul(fels,1.2));box(G,x-1,x+1,BOT,BOT+h*.6,z+12,z+16,colL('#c8440c'),colL('#8a2c08'))}
   if(i%2)yield}
  // Rand der Insel: Aufsaetze auf der Bruestung und Behang an den Klippen, beides ausserhalb des Spielfelds
  if(q){for(let i=0;i<2*(M.nx+M.ny);i++){const ho=i<2*M.nx,j=ho?i>>1:(i-2*M.nx)>>1,s=i&1,cx=ho?j:s?M.nx-1:0,cy=ho?s?M.ny-1:0:j,h=M.lv[cy*M.nx+cx]*LV,x=ho?j*20+10:s?WX+7:-7,z=ho?s?WZ+7:-7:j*20+10,k=hs(i,wd+M.i*9);
    if(wd===2)prism(B,x+k*6-3,z,h-4-k*26,h-2,0,3+k*2,4,[1,1,1],colL('#a8d4ec'),k*3);else if(wd===3){if(k<.6)prism(B,x,z,h-12-k*50,h-3,.6,2.6,4,colL('#20160d'),colL('#4a3624'),k*3)}else if(wd===1){if(k<.22)box(G,x-.8,x+.8,h-18-k*80,h-5,z-.8,z+.8,colL('#ffa030'),colL('#b83c0a'))}else if(k<.2)korall(B,x,h-14,z,.9,colL(i%3?'#c8466a':'#e07a3a'),R);
    if(j%5===2){const y=h+6,X=ho?x:s?WX+3:-3,Z0=ho?s?WZ+3:-3:z;if(wd===0){prism(B,X,Z0,y,y+4,3.6,2.6,6,F.WC,F.TR);prism(B,X,Z0,y+4,y+8,2.6,3.4,6,colL('#e8dcc0'),[1,1,1]);prism(B,X,Z0,y+8,y+10,3.4,.6,6,[1,1,1],[1,1,1])}else if(wd===1){prism(B,X,Z0,y,y+7,2,4,6,F.WD,F.TR);prism(G,X,Z0,y+6.6,y+12,3,0,5,colL('#ff7a1c'),colL('#ffe080'),k*6)}else if(wd===2)prism(B,X,Z0,y-1,y+13+k*7,3.4,0,5,colL('#8cc4e2'),[1,1,1],k*6);else{prism(B,X,Z0,y,y+6,1.1,.9,5,colL('#c8c0a0'),colL('#e0d8bc'));prism(G,X,Z0,y+5.4,y+8.6,4,.8,7,colL('#4a9a50'),colL('#a8f080'))}}
    if(i%70===69)yield}}
  // --- Bewegtes
  const L=LB,zw=(a,b)=>a+(b-a)*R();
  if(wd===0){for(let i=0,n=q?30:8;i<n;i++){const[x,z]=aus(22+R()*80),h=zw(44,78);leb(L,lager(band(h,4.5,colL('#0e3a30'),colL('#4fae7a'),5),x,BOT,z,1,R()*3),[0,R()*6,.03,.1],[x,BOT,z])}
   if(q){for(let k=0;k<5;k++){const[x,z]=aus(80+R()*90),c=colL(['#ffc860','#ff8a5a','#8fe0ff'][k%3]),r=zw(34,56),y=zw(-34,10);for(let i=0;i<7;i++)leb(L,fisch3(c),[1,i*.2+k*2+R()*.1,(k%2?1:-1)*.011,5],[x,y+i%3*6-6,z,r+i%2*8],-1);yield}const w=lager(wal3(),0,0,0,1.25);leb(L,w,[1,1,.0012,7],[mx,-46,mz,880],-.5)}}
  else if(wd===1){const K=[[-70,mz-170,0],[WX+70,mz+170,1],[mx-260,-74,0],[mx+270,WZ+74,1]].slice(0,q?4:2);for(const[x,z,v]of K){const P=mkB(),l=colL('#6a4a3c'),d=colL('#2a1a15');box(P,-5,5,0,136,-5,5,l,d);box(P,-5,46,128,136,-4,4,l,d);const Q=mkB();box(Q,-2.5,2.5,0,40,-2.5,2.5,d,d);an(P,Q,4,104,0,1,0,-.9);const a=R()*6.28;an(B,P,x,BOT,z,1,a);const X=x+Math.cos(a)*40,Z1=z-Math.sin(a)*40;leb(L,lager(kette3(58,1),X,BOT+128,Z1),[0,v*2+x,.018,.07],[X,BOT+128,Z1]);yield}
   for(const[x,z,r,s,n]of[[-62,mz+130,44,1.5708,16],[WX+62,mz-130,44,-1.5708,16],[mx+230,-66,50,0,18],[mx-230,WZ+66,38,3.1416,14],[-64,mz+196,26,1.5708,10],[WX+64,mz-196,26,-1.5708,10]].slice(0,q?6:2)){const y=-16;leb(L,rad3(r,n),[2,n===10?.16:0,n===10?-.0128:.008,0],[x,y,z,s]);box(B,x-6,x+6,BOT,y,z-6,z+6,F.WC,F.WD,F.ABY)}}
  else if(wd===2){for(let i=0,n=q?10:4;i<n;i++){const s=i%4,t0=.14+i/n*.72,t=s<2&&Math.abs(t0-.5)<.11?t0+(t0<.5?-.12:.12):t0,x=s===0?-34:s===1?WX+34:t*WX,z=s===2?-34:s===3?WZ+34:t*WZ,y=34,a=s<2?1.5708:0;prism(B,x,z,BOT,y+8,2.4,2,6,colL('#4a3e34'),colL('#8a7862'));prism(B,x,z,y+8,y+15,2.4,0,4,colL('#c8e8f8'),[1,1,1]);{const Q=mkB();box(Q,-1,26,-1,1,-1,1,colL('#8a7862'),colL('#4a3e34'));an(B,Q,x,y,z,1,a)}leb(L,lager((()=>{const q0=fahne3(colL(i%2?'#2c4a7e':'#8a2a3e'),40),Q=mkB();an(Q,q0,14,0,0,1);return Q})(),x,y-1,z,1,a),[0,i*1.7,.055,.14],[x,y-1,z])}
   if(q){leb(L,lager(wyrm3(),0,0,0,1.2),[1,2.4,.0021,12],[mx,26,mz,900],.45);yield}}
  else{for(let i=0,n=q?12:4;i<n;i++){const s=i%4,t0=.1+i/n*.8,t=s<2&&Math.abs(t0-.5)<.11?t0+(t0<.5?-.12:.12):t0,x=s===0?-26:s===1?WX+26:t*WX,z=s===2?-26:s===3?WZ+26:t*WZ,P=mkB(),c=colL('#4a3624'),d=colL('#20160d'),a=s===0?0:s===1?3.1416:s===2?-1.5708:1.5708;prism(P,0,0,0,100,3.4,2.2,6,d,c);const Q=mkB();box(Q,0,15,-1.2,1.2,-1.2,1.2,c,d);an(P,Q,0,99,0,1,0,.12);an(B,P,x,BOT,z,1,a);const X=x+Math.cos(a)*13,Z1=z-Math.sin(a)*13,y=BOT+100;leb(L,lager(later3(9),X,y,Z1),[0,i*1.3,.026,.16],[X,y,Z1])}
   if(q){yield;for(let i=0;i<11;i++)leb(L,lager(kraeh3(),0,0,0,1.5),[1,i*.571+R()*.3,(i%3?1:-1)*(.002+R()*.0012),9],[mx,34+R()*26,mz,800+R()*80],.6)}}
  yield;
  // Nebelbaenke, Glutschein und (nur Atlantis) Lichtbahnen: liegen tiefer als die Insel
  if(q){const c=colL(['#3c9cb4','#ff6a20','#f0f9ff','#a8ccb0'][wd]),al=[.2,.2,.34,.26][wd];for(let i=0;i<30;i++){const[x,z]=aus(70+R()*330),r=90+R()*110,y=BOT+12+R()*34,n=12;for(let j=0;j<n;j++){const a=j/n*6.2832,b=(j+1)/n*6.2832,P=t=>[x+Math.cos(t)*r*1.5,y,z+Math.sin(t)*r*.8];quad(DU,[x,y,z],P(b),P(a),P(a),wa(c,al),wa(c,0),wa(c,0),wa(c,0))}}
   if(wd===0){const l=colL('#bff4ff');for(let i=0;i<7;i++){const x=i/6*(WX+240)-120+R()*40,z=-90-R()*120,w=22+R()*30;quad(DU,[x-w-50,BOT,z],[x+w-30,BOT,z],[x+w*.6+20,250,z],[x-w*.4+20,250,z],wa(l,0),wa(l,0),wa(l,.2),wa(l,.2))}}}}
 // Teilchen im ganzen Raum: Blasen, Funken, Schnee, Irrlichter
 function teilchen(wd,q,rng){const M=K3D.M,n=q?240:64,p=[],a=[],m=parMat(),U=m.uniforms;U.uX.value.set(M.w+400,250,BOT);for(let i=0;i<n;i++){p.push(rng()*(M.w+400),rng()*250,rng()*(M.h*YS+360)-180);a.push(rng()*6.28,.6+rng()*.8,[4.2,3,3.6,5.5][wd]*(.6+rng()*.8),[3,8,10,20][wd])}
  U.uV.value.set(...[[0,.42],[.16,.5],[.55,-.55],[.1,.13]][wd]);U.uA.value.set(wd?0:1,[.6,.8,.75,.7][wd],wd===3?1:0);U.uC.value.set(['#d0f8ff','#ff9a3c','#ffffff','#c8ff8a'][wd]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('q0',new T.Float32BufferAttribute(a,4));const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=5;return o}
 // je Bild: nur Zahlen an die Grafikkarte, keine neue Geometrie
 function belebe(){const U=wgrp&&wgrp.userData;if(!U||!U.par)return;if(U.leb)U.leb.uniforms.uT.value=tick;const P=U.par.uniforms;P.uT.value=tick;P.uP.value=KS*gl.height*KM/H;U.bas.color.setScalar(.9+.14*Math.sin(tick*.04));if(U.dun)U.dun.position.x=Math.sin(tick*.004)*46}

 // ---------------------------------------------------------- RENDERER
 // Entsteht in zwei Schritten. Wird dazwischen abgebrochen (Kampf startet), gibt es R ohne scene3: dann wirft kill() ihn weg und es geht von vorn los
 function* mkR(q){gl=document.createElement('canvas');gl.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;touch-action:none;z-index:0;display:none;image-rendering:auto';
  document.body.insertBefore(gl,cv);
  R=new T.WebGLRenderer({canvas:gl,antialias:q>0,alpha:false,stencil:true,powerPreference:K3D.handy()?'default':'high-performance'});rq=q;R.shadowMap.enabled=q>0;R.shadowMap.type=T.PCFShadowMap;yield;
  gl.addEventListener('webglcontextlost',e=>{e.preventDefault();verl=true});gl.addEventListener('webglcontextrestored',()=>{verl=false});
  scene3=new T.Scene();cam3=new T.PerspectiveCamera(FOV,16/9,40,2600);hemi=new T.AmbientLight(0xffffff,1);scene3.add(hemi);
  sun=new T.DirectionalLight(0xffffff,1);scene3.add(sun);scene3.add(sun.target);
  if(q>0){sun.castShadow=true;const s=sun.shadow;s0=K3D.handy()?1024:2048;s.mapSize.set(s0,s0);s.camera.left=-560;s.camera.right=560;s.camera.top=520;s.camera.bottom=-520;s.camera.near=80;s.camera.far=1500;s.bias=-.0012;s.normalBias=1.2}
  decM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  // Bildtafeln: ein Netz fuer alle, Textur = Spiel-Canvas (Farben unveraendert, Alpha vormultipliziert)
  bbGeo=new T.BufferGeometry();bbP=new Float32Array(MAXQ*12);bbU=new Float32Array(MAXQ*8);bbC=new Float32Array(MAXQ*16);const ix=new Uint16Array(MAXQ*6);
  for(let i=0;i<MAXQ;i++){const o=i*4;ix.set([o,o+1,o+2,o,o+2,o+3],i*6)}
  const dy=(a,s)=>{const b=new T.BufferAttribute(a,s);b.setUsage(T.DynamicDrawUsage);return b};
  bbGeo.setAttribute('position',dy(bbP,3));bbGeo.setAttribute('uv',dy(bbU,2));bbGeo.setAttribute('tc',dy(bbC,4));bbGeo.setIndex(new T.BufferAttribute(ix,1));bbGeo.setDrawRange(0,0);
  const VS='attribute vec4 tc;varying vec2 vU;varying vec4 vC;void main(){vU=uv;vC=tc;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',U={map:{value:null},px:{value:new T.Vector2(.002,.004)}};
  const mo={uniforms:U,vertexShader:VS,transparent:true,premultipliedAlpha:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true};
  matBB=new T.ShaderMaterial(Object.assign({fragmentShader:'uniform sampler2D map;varying vec2 vU;void main(){vec4 t=texture2D(map,vU);if(t.a<.004)discard;gl_FragColor=t;}',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2},mo));
  // Umriss fuer verdeckte Helden: nur dort, wo die Tafel HINTER etwas liegt
  matSil=new T.ShaderMaterial(Object.assign({fragmentShader:'uniform sampler2D map;uniform vec2 px;varying vec2 vU;varying vec4 vC;void main(){if(vC.a<.5)discard;if(texture2D(map,vU).a<.5)discard;'+
   'float m=min(min(texture2D(map,vU+vec2(px.x,0.)).a,texture2D(map,vU-vec2(px.x,0.)).a),min(texture2D(map,vU+vec2(0.,px.y)).a,texture2D(map,vU-vec2(0.,px.y)).a));float o=m<.5?.95:.28;gl_FragColor=vec4(vC.rgb*o,o);}',depthFunc:T.GreaterDepth},mo));
  const bb=bbM=new T.Mesh(bbGeo,matBB),sil=silM=new T.Mesh(bbGeo,matSil);bb.frustumCulled=sil.frustumCulled=false;bb.renderOrder=3;sil.renderOrder=4;scene3.add(bb);scene3.add(sil);
  if(typeof VEK!=='undefined')scene3.add(VEK.netz(T,{transparent:true,premultipliedAlpha:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));   // einfache Zeichnungen ohne Textur (vektor3d.js)
  // Zielkegel am Boden
  const NA=24,FR=[.06,.5,.9,1],AL=[.2,.4,.48,1],cg=new T.BufferGeometry(),cc=[],ci=[];coneP=new Float32Array(FR.length*(NA+1)*3);
  for(let j=0;j<FR.length;j++)for(let i=0;i<=NA;i++)cc.push(1,1,1,AL[j]);
  for(let j=0;j<FR.length-1;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+NA+1;ci.push(a,b,b+1,a,b+1,a+1)}
  cg.setAttribute('position',dy(coneP,3));cg.setAttribute('color',new T.Float32BufferAttribute(cc,4));cg.setIndex(ci);
  cone=new T.Mesh(cg,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.55,depthWrite:false,depthTest:false,side:T.DoubleSide,forceSinglePass:true}));
  cone.frustumCulled=false;cone.renderOrder=6;   // weiss und durchsichtig UEBER allem, auch ueber den Gegnern: man sieht, wen es trifft
 cone.userData={NA,FR};scene3.add(cone)}   // Form und Punkte kommen aus STEUER (arena_steuer.js)
 function kill(){release();if(sh){sh.weg.forEach(o=>o.dispose());sh=null}if(!R)return;if(!scene3){R.dispose();gl.remove();R=gl=null;verl=false;return}zaun=null;[bbGeo,cone.geometry,matBB,matSil,cone.material,decM].forEach(o=>o.dispose());if(sun.shadow&&sun.shadow.map)sun.shadow.map.dispose();if(tusch)tusch.dispose();if(stufB)stufB.dispose();if(typeof VEK!=='undefined')VEK.weg();tusch=stufB=null;R.dispose();gl.remove();R=gl=scene3=null;lkey='';verl=false}
 // Aufraeumen beim Verlassen der Arena: Welt und Texturen freigeben, Canvas verstecken (der Renderer bleibt fuer das naechste Match)
 function release(){A.halte();A.on=not2=false;ld=vb=null;if(typeof KLOOK!=='undefined'&&KLOOK.randAus)KLOOK.randAus();if(typeof H3D!=='undefined'&&scene3)H3D.release();if(gl)gl.style.display='none';cv.style.zIndex='';if(scene3){freeGrp(wgrp);freeGrp(pgrp)}if(wgrp)wgrp.userData.mats.forEach(m=>m.dispose());if(pgrp)pgrp.userData.mats.forEach(m=>m.dispose());wgrp=pgrp=null;
  for(const e of TF.values()){e.t.dispose();e.c.width=e.c.height=0}TF.clear();tf=null;wsig=psig='';camInit=false;cT=-1;HDG.clear();E=null;lastT=0;if(R)R.renderLists.dispose()}
 function hook(){if(hooked||typeof draw!=='function')return;hooked=true;const d0=draw;draw=function(){if((A.on||ld)&&!(scene==='arena'&&Wv&&Wv.v3)){release();if(typeof B3D!=='undefined'&&B3D.an)B3D.aus()}   // die Buehne nutzt dieselbe Flaeche: neu anfangen lassen, sonst bleibt sie unsichtbar
  else if(scene==='select'&&typeof sel!=='undefined'&&sel&&sel.gm==='arena'&&sel.v3)vorab();return d0()}}
 // WebGL-Canvas exakt unter den Spiel-Canvas legen
 // Grafik AUTOMATISCH (nur Bild, nie Spielregel): misst im Kampf die Zeit zwischen zwei 3D-Bildern, in Fenstern von etwa 1 Sekunde. Ein einzelner Haenger zaehlt hoechstens 50 ms.
 // Zwei schlechte Fenster in Folge (im Schnitt ueber 18,2 ms, also unter rund 55 Bildern je Sekunde, etwa jedes zehnte Bild fehlt): eine Stufe groeber (PRF, sofort, ohne Neuaufbau). Zwei Fenster spaeter wird geprueft:
 // hat es kaum geholfen, bremst nicht die Grafik (Bildschirm, Stromsparen), dann zurueck zur schaerferen Stufe und nicht mehr senken, bis es einmal glatt lief (aR).
 // Acht glatte Fenster in Folge (unter 17,2 ms): wieder eine Stufe schaerfer. Dazwischen (17,2 bis 18,2) bleibt alles, wie es ist. Wird es danach gleich wieder schlecht, zurueck und bis Rundenende nicht mehr hoch.
 // Reicht die groebste Stufe nicht, obwohl Senken geholfen hat, startet die naechste Runde auf NIEDRIG (k3da). Laeuft NIEDRIG eine Runde lang spielend leicht, probiert die naechste wieder HOCH (k3db zaehlt Fehlversuche, ab 2 nicht mehr)
 // Stufen (Tempo 22.12., am Mac gemessen, Last der Grafikkarte gegen voll): 1 = 92 % Schaerfe ohne Wolken und Wasserschimmer, spart rund 20 bis 27 % und faellt kaum auf. 2 = 82 % (rund 30 bis 40 %). 3 = 68 % ohne Farbstimmung (um 50 %). 4 = 54 %, Notstufe (bis 60 %)
 const PRF=[1,.92,.82,.68,.54],SCHL=18.2,GUT=17.2;let aS=0,aN=0,aT=0,aL=0,aG=0,aV=null,aB=0,aC=0,aZ=0,aR=0,aU=0,aY=0,aD=0;   // aD: Stufe, die in DIESEM Spielstart gemessen wurde (deckel ist eine Spielregel und darf nicht an der gemerkten Stufe haengen)
 {const s=+store.get('k3ds');if(s>0&&s<PRF.length&&K3D.auto())aS=s|0}   // k3ds: zuletzt gefundene Stufe, damit ein schwaches Handy nicht jedes Mal mit Ruckeln anfaengt
 const stelle=n=>{aS=aD=n;store.set('k3ds',String(n))};
 function wache(V,q,dt){if(V!==aV){aV=V;aN=aT=aL=aG=aC=aZ=aU=0}if(!K3D.auto()||V.phase!=='fight'||document.hidden){aN=aT=0;return}if(dt>=400)return;aN++;aT+=Math.min(dt,50);if(aN<60&&(aT<1300||aN<12))return;const m=aT/aN;aN=aT=0;
  if(aC){if(--aC>0)return;if(aZ<0){if(m>aB*.9){stelle(aS+aZ);aR=1}else aY=1}else if(m>SCHL){stelle(aS+1);aU=1}aZ=aL=aG=0;return}   // Pruefung nach einem Schritt
  if(m>SCHL){aG=0;if(++aL<2)return;aL=0;if(aR)return;if(aS<PRF.length-1){aB=m;aZ=m>26&&aS<2?-3:-1;stelle(aS-aZ);aC=2}else if(q&&aY&&store.get('k3da')!=='0'){store.set('k3da','0');store.set('k3db',String((+store.get('k3db')||0)+1))}return}
  aL=0;if(m>=GUT){aG=0;return}aG++;aR=0;
  if(aS>0&&!aU&&aG>=8){aG=0;stelle(aS-1);aZ=1;aC=2}
  else if(!q&&!aS&&A.ms<5&&aG>=12&&(+store.get('k3db')||0)<2)store.set('k3da','1')}
 A.stufe=()=>aS;A.deckel=()=>aD>=1||rq===0?10:99;   // SURVIVAL: ab Automatik-Stufe 1 oder auf NIEDRIG hoechstens 10 Monster zugleich (survival_hud.js reicht es an SURV.deckel)
 A.dichte=()=>R?R.getPixelRatio()*KM:0;A.q=()=>rq;
 // GLANZ (glanz*.js) braucht Renderer, Szene und Licht des Kampfs
 A.teile=()=>({T,R,gl,scene:scene3,cam:cam3,sun,hemi,wgrp,BOT,DIST,YS,LV,KS,KM});
 // Schaerfe (232): am Handy 1,75 statt 2 bei voller Kantenglaettung, rund 23 % weniger Bildpunkte, kaum sichtbar (2 ohne Glaettung zeigte Treppenkanten)
 // Stufen der Automatik im Kampf (Tempo 22.12.): die Flaeche bleibt gleich gross, das 3D-Bild fuellt unten links nur den Anteil KM davon und wird per CSS passend vergroessert.
 // Frueher legte jeder Stufenwechsel die ganze Flaeche neu an (setSize) und wartete dafuer auf die Grafikkarte: am Mac 160 bis 1700 ms Stillstand, genau dann, wenn es ohnehin eng war.
 // art: 0 = volle Flaeche (Laden, Vorstellung, Ende), 1 = Kampf mit Anteil, 2 = Menue und Buehne (kleine Flaeche wie bisher)
 let KM=1,KW=0,KH=0;
 function layout(q,art=0){const r=cv.getBoundingClientRect(),st=K3D.auto()?PRF[aS]:1,km=art===1?st:1,pr=(q?Math.min(K3D.handy()?1.75:2,window.devicePixelRatio||1):1)*(art===2?st:1),k0=r.width+','+r.height+','+pr+','+CW,k=k0+','+r.left+','+r.top+','+km+','+innerWidth;if(k===lkey||r.width<2)return;
  if(!lkey.startsWith(k0+',')){R.setPixelRatio(pr);R.setSize(r.width,r.height,false);cam3.aspect=CW/H;cam3.updateProjectionMatrix()}lkey=k;KM=km;KW=Math.round(gl.width*km);KH=Math.round(gl.height*km);
  const w=r.width*gl.width/KW,h=r.height*gl.height/KH,s=gl.style;s.left=r.left+'px';s.top=r.top+r.height-h+'px';s.width=w+'px';s.height=h+'px';
  s.clipPath=km<1&&(r.top>.5||r.right<innerWidth-.5)?'inset('+(h-r.height)+'px '+(w-r.width)+'px 0 0)':''}   // Rand nur abschneiden, wenn er nicht ohnehin ausserhalb des Bildschirms liegt
 function rendere(){if(KM===1)return R.render(scene3,cam3);const p=R.getPixelRatio(),w=KW/p,h=KH/p;R.setViewport(0,0,w,h);R.setScissor(0,0,w,h);R.setScissorTest(true);try{R.render(scene3,cam3)}finally{const a=gl.width/p,b=gl.height/p;R.setScissorTest(false);R.setViewport(0,0,a,b);R.setScissor(0,0,a,b)}}

 // ---------------------------------------------------------- WELT (einmal je Karte/Welt/Grafik-Stufe)
 // Generator: gibt nach jedem Stueck ab, damit der Aufbau ueber mehrere Bilder laufen kann
 function* buildWorld(V,q){if(wgrp){freeGrp(wgrp);wgrp.userData.mats.forEach(m=>m.dispose());wgrp=null}
  const M=K3D.M,wd=clamp(V.world|0,0,3),P=AP[wd],nx=M.nx,ny=M.ny,CX=K3D.CX,CZ=K3D.CY*YS,WX=M.w,WZ=M.h*YS;
  const HB=LOOK.boden[wd],HE=LOOK.hell[q?1:0][wd],TC=[mul(colL(HB.a),HE),mul(colL(HB.b),HE)],WC=colL(HB.w||P.w),TW=mul([1,1,1],HE),WD=colL(P.wd),TR=colL(P.tr),OUTC=colL(P.out),AC=colL(ACC[wd]),ABY=wd===2?colL('#4a7698'):mul(mixc(OUTC,AC,.1),wd===3?.5:1);
  // Boden (TC, TW) hell und ruhig, Waende und Klippen deutlich dunkler: so heben sich Figuren und Hindernisse ab. HE gleicht das Licht aus
  const B=mkB(),G=mkB(),D=mkB(1),LB=mkL(),DU=mkB(1),seed=(M.i*7+wd*13+3)|0;let rs=0;const rng=()=>hs(seed,++rs),lvl=(cx,cy)=>cx<0||cy<0||cx>=nx||cy>=ny?null:M.lv[cy*nx+cx];
  const CL=mixc(WD,WC,.8),CLB=mixc(WD,WC,.25);
  // Boden je Stufe, Klippen an jeder Kante zu einer tieferen Nachbar-Zelle, Zierkante oben
  for(let cy=0;cy<ny;cy++){if(cy%4===3)yield;for(let cx=0;cx<nx;cx++){const k=cy*nx+cx,l=M.lv[k],h=l*LV,x0=cx*CX,x1=x0+CX,z0=cy*CZ,z1=z0+CZ;
   if(M.rp[k]<0){const t=(Math.floor(cx/4)+Math.floor(cy/5))&1;const gf=KBILD.grund(k);quad(B,[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],gf?mul(colL(gf),HE):mul(mixc(TC[t],TW,l*.16),1+l*.05))}
   const nb=[[0,-1,x0,x1,z0],[0,1,x0,x1,z1],[1,0,z0,z1,x1],[-1,0,z0,z1,x0]];
   for(let d=0;d<4;d++){const n=nb[d],ln=lvl(cx+n[0],cy+n[1]),lo=ln===null?BOT:ln*LV;if(h<=lo)continue;
    side(B,d,n[2],n[3],n[4],lo,h,ln===null?ABY:CLB,CL);if(ln!==null&&M.rp[k]<0)side(B,d,n[2],n[3],n[4]+(d===1||d===2?.3:-.3),h-2.6,h+.05,TR)}}}
  yield;
  // Treppen als echte Stufen (die Schraege der Spiel-Logik laeuft durch die Mitte jeder Stufe)
  const S0=mul(mixc(WC,TC[0],.35),1.25),S1=mul(S0,.86),SS=mul(WD,1.1);
  for(const r of M.ramps){const rise=(r.hi-r.lo)*LV,x0=r.x0,x1=r.x1,z0=r.y0*YS,z1=r.y1*YS,hz=r.dir==='e'||r.dir==='w',len=hz?x1-x0:z1-z0,N=Math.max(3,Math.round(len/10)),y0=r.lo*LV;
   for(let i=0;i<N;i++){const yt=y0+(i+.5)/N*rise,a=i/N*len,b=(i+1)/N*len;let ax=x0,bx=x1,az=z0,bz=z1;
    if(r.dir==='e'){ax=x0+a;bx=x0+b}else if(r.dir==='w'){bx=x1-a;ax=x1-b}else if(r.dir==='s'){az=z0+a;bz=z0+b}else{bz=z1-a;az=z1-b}
    box(B,ax,bx,y0,yt,az,bz,i%2?S1:S0,SS)}}
  yield;
  // Feste Waende tragen das Wahrzeichen der Welt: Koenigsstatue, Schmelzofen, Eisblock, Baumstumpf. Die Grundflaeche bleibt genau die Kollisionsflaeche
  let ko=null;{const mot={},k0=B.p.length;for(const w of M.walls){const g=hg(w.x,w.y),a=w.w/2,c=w.h/2*YS,x0=w.x-a,x1=w.x+a,z=w.y*YS,z0=z-c,z1=z+c,k=a+'|'+c;if(!mot[k]){mot[k]=wd===0?koenig3(1):wd===1?ofen3(a-1.5,c-1.5,w.ht):wd===2?eis3(a*.8,c*.8,w.ht):stumpf3(a*.87,c*.87,w.ht);yield}
   box(B,x0,x1,g,g+(wd===0?18:3),z0,z1,mul(WC,wd===0?1.35:1),WC,mul(WD,1.1));if(wd===0){box(B,x0-1.5,x1+1.5,g+15,g+17,z0-1.5,z1+1.5,TR,TR);box(B,x0+4,x1-4,g+18,g+22,z0+4,z1-4,mul(WC,1.5),WC)}
   setz(B,G,mot[k],w.x,g+(wd===0?22:wd===1?0:2),z,wd===0?Math.min(a,c)/27:1,wd===0?(w.x<M.w/2?1.5708:-1.5708):0);
   if(!q)quad(D,[x0-6,g+.5,z1+7],[x1+6,g+.5,z1+7],[x1+6,g+.5,z0-5],[x0-6,g+.5,z0-5],[0,0,0,.36])}ko=LOOK.kontur(B,k0,B.p.length,1.4)}
  yield;
  if(q){yield* bodenDetail(B,G,wd,TC,TW,TR,rng);yield}
  // Besonderheit der Karte (Eis, Wasser, Baender ...): karten_bild.js
  const KT={T,LOOK,A3:A,mkB,quad,side,box,prism,oval,ring,an,mesh,colL,mul,mixc,wa,hg,hs,YS,LV,HE,q,wd,TC,WC,WD,TR,AC,decM,LB,leb};KBILD.boden(KT,B,G,D);yield;KLOOK.boden(KT,B,G,D,V);yield;
  // Niedrige Bruestung rund um die Insel, Eckpfosten
  const RT=6,RH=6,RC=mul(WC,1.1);
  for(let cx=0;cx<nx;cx++)for(const[cy,za,zb]of[[0,-RT,0],[ny-1,WZ,WZ+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,cx*CX,(cx+1)*CX,h-3,h+RH,za,zb,RC,WC)}
  for(let cy=0;cy<ny;cy++)for(const[cx,xa,xb]of[[0,-RT,0],[nx-1,WX,WX+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,xa,xb,h-3,h+RH,cy*CZ,(cy+1)*CZ,RC,WC)}
  for(const[cx,cy,x,z]of[[0,0,-RT,-RT],[nx-1,0,WX+RT,-RT],[0,ny-1,-RT,WZ+RT],[nx-1,ny-1,WX+RT,WZ+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,x-8,x+8,BOT,h+20,z-8,z+8,WC,WC,ABY);box(B,x-9.5,x+9.5,h+20,h+24,z-9.5,z+9.5,TR,TR);prism(G,x,z,h+24,h+34,4,0,4,AC,mixc(AC,[1,1,1],.5),.785)}
  yield;
  // Boden-Zeichen: Basen, FFA-Startpunkte, Heimplaetze der Prinzessinnen, Ei-Plaetze
  if(V.am!=='ffa'&&!(M.srv&&typeof SURV!=='undefined'&&SURV.an&&SURV.an()))M.base.forEach((b,t)=>{const c=colL(TCOL[t]);ring(D,b.x,b.y,0,56,c,.1,36);ring(D,b.x,b.y,54.4,56,c,.5,36)});
  else M.ffa.forEach(([x,y])=>{const c=colL('#cfe0e8');ring(D,x,y,16.5,18.5,c,.9,24);ring(D,x,y,0,16.5,c,.12,24)});
  if(V.am==='ctp')M.prin.forEach(([x,y])=>{const c=colL('#ffb0d8');ring(D,x,y,0,14,c,.14,20);ring(D,x,y,13,14.6,c,.9,20)});
  if(REGEL.ei)for(const[x,y]of M.eggs){const c=colL('#b060ff');ring(D,x,y,0,15,c,.14,24);ring(D,x,y,15,17,c,.85,24);ring(D,x,y,22,22.8,TR,.6,24)}
  if(q&&!KBILD.eigen(K3D.idx(M.w/2+64,M.h/2))){ring(D,M.w/2,M.h/2,64,66,TR,.4,40);ring(D,M.w/2,M.h/2,70,70.8,TR,.3,40)}
  // Umgebung im Abgrund mit bewegten Teilen (LB) und Nebel (DU)
  yield* umland(B,G,LB,DU,wd,q,rng,{ABY,AC,WC,WD,TR});yield;
  KLOOK.fertig(KT,B);yield;
  // Grund des Abgrunds
  const g=new T.Group(),lam=LOOK.stoff(),bas=new T.MeshBasicMaterial({vertexColors:true}),aby=new T.MeshBasicMaterial({color:new T.Color(ABY[0],ABY[1],ABY[2])});
  const mB=mesh(B,lam);yield;const mG=mesh(G,bas),mD=mesh(D,decM),pl=new T.Mesh(new T.PlaneGeometry(9000,9000),aby);pl.rotation.x=-Math.PI/2;pl.position.set(WX/2,BOT,WZ/2);
  if(mB){mB.castShadow=mB.receiveShadow=q>0;for(const o of stuecke(mB))g.add(o)}yield;if(mG)g.add(mG);for(const o of stuecke(ko))g.add(o);if(mD){mD.renderOrder=1;for(const o of stuecke(mD))g.add(o)}g.add(pl);g.userData={mats:[lam,bas,aby],bas};const bg=new T.Color(ABY[0],ABY[1],ABY[2]),Ud=g.userData;
  if(LB.p.length){const m=lebMat();m.uniforms.uF.value.copy(bg);m.uniforms.uN.value.set(DIST+260,DIST+1150);Ud.leb=m;Ud.mats.push(m);g.add(lebNetz(LB,m))}
  if(DU.p.length){const m=dunMat(),o=mesh(DU,m);o.renderOrder=.5;Ud.dun=o;Ud.mats.push(m);g.add(o)}
  {const o=teilchen(wd,q,rng);Ud.par=o.material;Ud.mats.push(o.material);g.add(o)}
  {const b=Ud.bu=BUSCH.netze({T,mkB,prism,an,mesh,colL,hg,hs,YS},wd,q);Ud.mats.push(b.voll,b.klar);for(const[m]of b.L){if(gross()){spanne(m.geometry);m.frustumCulled=true}g.add(m)}if(b.probe)g.add(b.probe);if(b.ganz)g.add(b.ganz,b.eins)}{const L=[];g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)L.push(o.geometry)});let t=performance.now();for(const G of L){idx(G,T);if(performance.now()-t>12){yield;t=performance.now()}}}   // Ecken teilen in Haeppchen (Showdown-Karte: rund 1,6 Mio. Ecken)
   Ud.kb=KBILD.netze(KT,V,g);Ud.mats.push(...Ud.kb.mats);if(typeof GLZ!=='undefined'&&GLZ.welt)GLZ.welt(g,V,q,wd,{ABY,BOT,WX,WZ,pl,bg});scene3.add(g);wgrp=g;
  scene3.background=bg;scene3.fog=new T.Fog(bg,DIST+260,DIST+1150);
  LOOK.beleuchte(wd,q)}
 // Kisten, zerstoerbare Mauern, Faesser: nur neu bauen, wenn sich ihr Zustand aendert
 // Auf den grossen Karten in Feldern: ein Treffer baut nur sein eigenes Feld neu. F: Feld -> {s Zustand, g Netze, m das bunte Netz, r Farbbereiche je Ding, c Grundfarben, f wer blitzt}
 function buildProps(V,q){const F=new Map(),big=gross(),rein=n=>o=>{const k=big?Math.floor(o.x/380)*100+Math.floor(o.y/300):0;let f=F.get(k);if(!f)F.set(k,f={world:V.world,cr:[],wl:[],bar:[],s:wsig+'|',f:''});f[n].push(o);const w=o.sw,s=n==='bar'?(w===3?2:w):w>19||w&1?w:w-1;f.s+=n+s+',';f.f+=w===s?0:1};   // s = Stand ohne Treffer-Blitz, f = wer gerade weiss blitzt
  V.cr.forEach(rein('cr'));(V.wl||[]).forEach(rein('wl'));(V.bar||[]).forEach(rein('bar'));
  if(!pgrp){pgrp=new T.Group();pgrp.userData={mats:[LOOK.stoff({satt:1.3})],F:new Map()};scene3.add(pgrp)}
  const A=pgrp.userData.F;for(const[k,f]of F){const a=A.get(k);if(!a||a.s!==f.s)A.set(k,propFeld(f,q,a,big));blitz(A.get(k),f.f)}}
 // Ein Treffer faerbt nur die Ecken des getroffenen Dings weiss und danach zurueck. (Frueher wurde dafuer zweimal das ganze Feld samt Kontur neu gebaut: ein kurzer Haenger bei jedem Treffer auf Kiste oder Mauer)
 function blitz(F,f){if(f===F.f||!F.m)return;const c=F.m.geometry.attributes.color,a=c.array;c.clearUpdateRanges();for(let i=0;i<F.r.length;i++){const w=f[i]==='1';if((F.f[i]==='1')===w)continue;const[u,o]=F.r[i];if(o<=u)continue;if(w)a.fill(1,u,o);else a.set(F.c.subarray(u,o),u);c.addUpdateRange(u,o-u)}F.f=f;c.needsUpdate=true}
 function propFeld(V,q,alt,big){if(alt){pgrp.remove(alt.g);alt.g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
  const wd=clamp(V.world|0,0,3),P=AP[wd],B=mkB(),D=mkB(1),MC=mul(mixc(colL(LOOK.boden[wd].w||P.w),colL('#c8b890'),.3),.8),blob=(x,g,z,r)=>{if(!q)for(let i=0;i<10;i++){const a0=i/10*6.2832,a1=(i+1)/10*6.2832;quad(D,[x,g+.5,z],[x+Math.cos(a1)*r,g+.5,z+Math.sin(a1)*r],[x+Math.cos(a0)*r,g+.5,z+Math.sin(a0)*r],[x+Math.cos(a0)*r,g+.5,z+Math.sin(a0)*r],[0,0,0,.38])}};
  const RG=[],ab=()=>{const n=B.c.length;RG.push([RG.length?RG[RG.length-1][1]:0,n])};   // RG: Farbwerte von..bis je Ding (Reihenfolge cr, wl, bar wie in f)
  for(const c of V.cr){if(c.hp>0){const g=hg(c.x,c.y),z=c.y*YS,lo=c.hp<c.maxhp*.5,tp=colL(lo?'#8a5a2a':'#b07a40'),sd=colL(lo?'#6a4018':'#8a5a2a'),fr=colL(Wv.am==='ffa'?'#35c866':['#b08a3a','#5e463a','#5c7c98','#4a3824'][wd]);
   box(B,c.x-11,c.x+11,g,g+18,z-11,z+11,tp,sd,mul(sd,.8));box(B,c.x-11.7,c.x+11.7,g+15.4,g+18.3,z-11.7,z+11.7,fr,fr);box(B,c.x-11.7,c.x+11.7,g,g+2.6,z-11.7,z+11.7,fr,fr);if(Wv.am==='ffa'){box(B,c.x-9.4,c.x+9.4,g+18.3,g+18.9,z-9.4,z+9.4,tp,tp);prism(B,c.x,z,g+18.9,g+22,6.2,6.2,4,colL('#1f8a44'),colL('#1f8a44'));prism(B,c.x,z,g+22,g+31,6.2,0,4,colL('#2fd463'),colL('#b8ffcc'));box(B,c.x-3.4,c.x+3.4,g+6,g+13,z-12.4,z+12.4,colL('#7dffa0'),colL('#2fd463'))}   // Kraftkiste: gruener Stein obenauf
   else{if(wd!==2)box(B,c.x-9.4,c.x+9.4,g+18.3,g+18.9,z-9.4,z+9.4,tp,tp);if(wd===0){box(B,c.x-3,c.x+3,g+6,g+13,z-12.2,z+12.2,colL('#e8c868'),fr);prism(B,c.x+8,z+8,g+18,g+25,1.8,.5,5,colL('#d05a7a'),colL('#f0a0b4'))}else if(wd===1){for(const a of[-9.5,9.5])box(B,c.x+a-1.8,c.x+a+1.8,g,g+18.6,z-11.9,z+11.9,fr,fr);box(B,c.x-4,c.x+4,g+8,g+10,z-11.6,z+11.6,colL('#ff8a30'),colL('#e0601c'))}else if(wd===2){box(B,c.x-12,c.x+12,g+18.2,g+20.6,z-12,z+12,[.78,.88,.97],colL('#b4d4e6'));box(B,c.x-7,c.x+5,g+20.5,g+22,z-8,z+7,[.86,.94,1],[.78,.88,.97])}else{box(B,c.x-12,c.x+3,g+18.2,g+19.8,z-12,z-2,colL('#5c8a34'),colL('#3c5a20'));box(B,c.x-12.2,c.x-7,g+4,g+19,z+6,z+12.2,colL('#4d7a2a'),colL('#3c5a20'))}}blob(c.x+3,g,z+2,17)}ab()}
  const mauer=w=>{const g=hg(w.x,w.y),fr=w.hp/(w.maxhp||1),sg=w.hp<=0||LEBEN.weg(w)?0:fr>.66?3:fr>.33?2:1,x0=w.x-w.w/2,z0=(w.y-w.h/2)*YS,wx=w.w,wz=w.h*YS,ht=w.ht||26,id=w.id|0;
   if(LEBEN.weg(w))return;if(!sg){for(let i=0;i<8;i++){const rx=x0+hs(id,i)*wx,rz=z0+hs(id+9,i)*wz,s=2+hs(id+5,i)*3.5;box(B,rx-s,rx+s,g,g+1.5+hs(i,id)*3.5,rz-s,rz+s,mul(MC,.7+hs(i,7)*.2),mul(MC,.55))}return}
   const bx=Math.max(1,Math.round(wx/10)),bz=Math.max(1,Math.round(wz/10)),by=3,sx=wx/bx,sz=wz/bz,sy=ht/by;
   for(let iy=0;iy<by;iy++)for(let ix=0;ix<bx;ix++)for(let iz=0;iz<bz;iz++){const r=hs(ix*7+iy*31+id,iz*13+iy*5);
    if(sg===2?iy===by-1&&r<.5:sg===1?(iy===by-1?r<.9:iy===by-2&&r<.45):false)continue;
    const c=mul(MC,(.86+r*.26)*(sg===1?.8:sg===2?.9:1));box(B,x0+ix*sx+.4,x0+(ix+1)*sx-.4,g+iy*sy,g+(iy+1)*sy-.5,z0+iz*sz+.4,z0+(iz+1)*sz-.4,iy<by-1?mul(c,1.18):wd===2?[.9,.96,1]:wd===3&&r>.4?colL('#5c8a34'):wd===0&&r>.7?colL('#b08a3a'):mul(c,1.18),c,mul(c,.8))}
   if(!q)quad(D,[x0-4,g+.5,z0+wz+5],[x0+wx+4,g+.5,z0+wz+5],[x0+wx+4,g+.5,z0-3],[x0-4,g+.5,z0-3],[0,0,0,.34])};for(const w of V.wl||[]){mauer(w);ab()}
  for(const b of V.bar||[]){if(b.hp>0){const g=hg(b.x,b.y),z=b.y*YS,c=colL('#7a4426'),m=colL('#2c2c34'),w=colL('#d03018');
   prism(B,b.x,z,g,g+20,8,7.2,8,mul(c,.8),c,.39,mul(c,.7));prism(B,b.x,z,g+3,g+5.5,8.7,8.6,8,m,m,.39);prism(B,b.x,z,g+14,g+16.5,8.3,8.2,8,m,m,.39);prism(B,b.x,z,g+8,g+11.5,8.6,8.5,8,w,w,.39);prism(B,b.x,z,g+20,g+20.8,3,2.6,6,colL('#ffb040'),colL('#ffb040'));blob(b.x+2,g,z+2,13)}ab()}
  const g=new T.Group(),mB=mesh(B,pgrp.userData.mats[0]),mD=mesh(D,decM),mK=LOOK.kontur(B);if(mB){mB.geometry.attributes.color.setUsage(T.DynamicDrawUsage);mB.castShadow=mB.receiveShadow=q>0;g.add(mB)}if(mK)g.add(mK);if(mD){mD.renderOrder=1;g.add(mD)}if(big)for(const o of g.children)if(!o.frustumCulled){spanne(o.geometry);o.frustumCulled=true}pgrp.add(g);return{s:V.s,g,m:mB,r:RG,c:mB&&mB.geometry.attributes.color.array.slice(),f:''}}
 // Auf den grossen Karten (SHOWDOWN) zaehlt nur, was nah am Bild ist: ferne Kisten und Mauern behalten ihren letzten Stand (sw)
 // Stand je Kiste, Mauer, Fass als kleine Zahl (sw, nie 0), die Signatur als zwei Pruefsummen statt einer langen Zeichenkette je Bild (237): neu gebaut wird nur bei Aenderung
 let pH1=0,pH2=0;
 function dyn(V,q,me){let h1=5381,h2=52711;const fern=V.am==='ffa'?c=>psig&&(Math.abs(c.x-fcx)>440||Math.abs(c.y-fcy)>380):()=>false,mi=k=>{h1=(Math.imul(h1,33)^k)|0;h2=(Math.imul(h2,1000003)+k)|0};
  for(const c of V.cr){if(fern(c)&&c.sw){mi(c.sw);c.flash=0;continue}mi(c.sw=c.hp>0?(c.hp<c.maxhp*.5?4:2)+(c.flash>0?1:0)+1:1);if(c.flash>0)c.flash--}mi(99);
  for(const w of V.wl||[]){if(fern(w)&&w.sw){mi(w.sw);w.flash=0;continue}const fr=w.hp/(w.maxhp||1);mi(w.sw=LEBEN.weg(w)?20:w.hp<=0?(w.flash>0?2:1):(fr>.66?3:fr>.33?2:1)*2+(w.flash>0?1:0)+1);if(w.flash>0)w.flash--}mi(98);
  for(const b of V.bar||[]){mi(b.sw=b.hp>0?(b.flash>0?3:2):1);if(b.flash>0)b.flash--}
  if(!psig||h1!==pH1||h2!==pH2){pH1=h1;pH2=h2;psig='p'+h1;buildProps(V,q)}
  if(wgrp&&wgrp.userData.bu)BUSCH.licht(wgrp.userData.bu,me);
  if(wgrp&&wgrp.userData.kb)KBILD.lebe(wgrp.userData.kb,V,me);
  {const u=KLOOK.drama(V);if(u!==drA){drA=u;LOOK.beleuchte(clamp(V.world|0,0,3),q,u);}}
  // Zielkegel vor dem eigenen Helden
  const Z=zk=STEUER.kegel();cone.visible=!!Z;if(!Z)return;   // nur beim Zielen: Reichweite und Form der Attacke
  const{NA,FR}=cone.userData,mz=gz(me),frei=Z.R>0;let o=0;
  for(let j=0;j<FR.length;j++)for(let i=0;i<=NA;i++){const[x,y]=STEUER.punkt(Z,i/NA,FR[j]);coneP[o++]=x;coneP[o++]=(frei?hg(x,y):Math.max(mz-LV*.6,hg(x,y)))+1.2;coneP[o++]=y*YS}
  cone.geometry.attributes.position.needsUpdate=true;cone.material.color.set(Z.c)}
 let zk=null,drA=0;   // laufende Zielform, Licht bei Ultimates

 // ---------------------------------------------------------- KAMERA
 // Blickrichtung: K3D.view liefert 1 Blau (schaut nach +x), -1 Rot (nach -x), 0 FFA. R = Bild-rechts, T = zur Kamera hin (Welt-X/Z).
 // m0/m1 = Abstand zum Kartenrand quer zum Bild bzw. davor/dahinter
 // SCHATTEN NUR, WO MAN HINSIEHT: die Schattenkarte deckt nur den sichtbaren Teil des vollen Fensters (+-560 x +-520) ab.
 // Bildpunkte gleich gross und an derselben Stelle wie in der vollen Karte, also gleiche Schatten, aber weit weniger Flaeche je Bild.
 // Groesser wird sie sofort, kleiner erst nach 2 Sekunden. Kein Treffer am Boden = volles Fenster wie frueher. Liegt die Kamera unter der oberen Ebene (NAH ist flach und tief),
 // beginnt der Sichtstrahl schon in der Schicht: dann zaehlt die Kamera selbst als Eckpunkt (frueher galt das als kein Treffer, und NAH zeichnete immer die ganze Schattenkarte)
 let s0=2048,sRC=null,sK=0,sMX=0,sMY=0;const sEK=[[-1,-1],[1,-1],[-1,1],[1,1]],sH=[-24,320];
 function sGr(s,a,b){if(s.mapSize.x===a&&s.mapSize.y===b)return;s.mapSize.set(a,b);if(s.map){s.map.dispose();s.map=null}}
 function schatten(){const s=sun.shadow,c=s.camera,tx=1120/s0,ty=1040/s0;if(!sRC)sRC={r:new T.Raycaster(),v:new T.Vector2(),p:new T.Plane(new T.Vector3(0,1,0),0),q:new T.Vector3()};
  sun.updateMatrixWorld();s.updateMatrices(sun);cam3.updateMatrixWorld();const inv=c.matrixWorldInverse,{r,v,p,q}=sRC;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,ok=true;
  for(const h of sH){p.constant=-h;for(const[a,b]of sEK){r.setFromCamera(v.set(a,b),cam3);if(!r.ray.intersectPlane(p,q)){if(h>0&&cam3.position.y<h)q.copy(cam3.position);else{ok=false;break}}q.applyMatrix4(inv);if(q.x<x0)x0=q.x;if(q.x>x1)x1=q.x;if(q.y<y0)y0=q.y;if(q.y>y1)y1=q.y}if(!ok)break}
  const up=n=>Math.min(s0,Math.ceil(n/128)*128);let nx=s0,ny=s0;if(ok){nx=up((x1-x0)/tx+24);ny=up((y1-y0)/ty+24)}
  if(nx>s.mapSize.x||ny>s.mapSize.y){sGr(s,nx>s.mapSize.x?up(nx*1.1):s.mapSize.x,ny>s.mapSize.y?up(ny*1.1):s.mapSize.y);sK=sMX=sMY=0}   // gleich mit etwas Luft
  else{sMX=Math.max(sMX,nx);sMY=Math.max(sMY,ny);if(++sK>120){if(!(Wv&&Wv.phase==='fight')||sMX*sMY<.55*s.mapSize.x*s.mapSize.y)sGr(s,sMX,sMY);sK=sMX=sMY=0}}   // im Kampf nur, wenn es sich richtig lohnt: jede neue Groesse legt die Schattenkarte neu an
  const W=s.mapSize.x,Hh=s.mapSize.y,i=ok?clamp(Math.round(((x0+x1)/2+560)/tx-W/2),0,s0-W):(s0-W)>>1,j=ok?clamp(Math.round(((y0+y1)/2+520)/ty-Hh/2),0,s0-Hh):(s0-Hh)>>1;
  c.left=-560+i*tx;c.right=c.left+W*tx;c.bottom=-520+j*ty;c.top=c.bottom+Hh*ty;c.updateProjectionMatrix()}
 // Schattenkarte jedes Bild neu (233 war: nur jedes zweite Bild; am iPhone liefen die Figurenschatten dann mit 30 Bildern und die Bilder waren abwechselnd schwer und leicht, die Helden ruckelten).
 // Am Handy bleibt die volle Karte 1024 statt 2048 (mkR)
 // Menue und Siegerbild (buehne3d.js) bekommen wieder die volle Schattenkarte
 A.schattenVoll=()=>{if(sun&&sun.castShadow){sGr(sun.shadow,s0,s0);sK=sMX=sMY=0}};
 function setView(v){vw=v;[RX,RZ]=K3D.toWorldD(v,1,0);[TX,TZ]=K3D.toWorldD(v,0,1);const pn=typeof KAMN!=='undefined'?KAMN.neigung():52*Math.PI/180;if(pn!==PITCH){PITCH=pn;SP=Math.sin(pn);CP=Math.cos(pn)}}   // Neigung: NAH flacher (kamera_nah.js)
 // NAH: steht zwischen Kamera und Gegner eine Wand, eine Mauer oder hoeherer Boden? Dann bleiben Balken, Name und Kristalle weg (die Figur verdeckt die Wand von selbst).
 // Geprueft werden Kopf und Brust, verdeckt ist nur, wenn beide hinter etwas liegen. Ausserhalb der Karte verdeckt nichts
 function verdeckt(p,z){if(!cam3)return false;const c=cam3.position,cx=c.x,cy=c.z/YS,ch=c.y,M=K3D.M;if(!M)return false;
  const zu=h0=>{const dx=cx-p.x,dy=cy-p.y,dh=ch-h0,L=Math.hypot(dx,dy),n=Math.min(90,Math.ceil(L/7));for(let k=2;k<=n;k++){const u=k/n,x=p.x+dx*u,y=p.y+dy*u,h=h0+dh*u;if(h>420)return false;if(x<0||y<0||x>=M.w||y>=M.h)continue;
    let top=K3D.hAt(x,y)+(K3D.solid(x,y)?44:0);for(const w of V3W())if(w.hp>0&&Math.abs(x-w.x)<w.w/2&&Math.abs(y-w.y)<w.h/2)top=Math.max(top,(w.gz||0)+(w.ht||30));if(h<top)return true}return false};
  return zu(z+40)&&zu(z+16)}
 const V3W=()=>Wv&&Wv.wl||[];
 const VORN=52;   // so weit schaut die Kamera vor den eigenen Helden (er steht darum im unteren Drittel)
 // NAH (kamera_nah.js): die Kamera folgt weich dem Helden selbst, ohne Anschlag am Kartenrand. Der Blick voraus (VORN) kommt erst danach dazu und dreht sofort mit:
 // so dreht die Kamera genau um den Helden und er bleibt beim Drehen an derselben Stelle im Bild. KLASSISCH wie bisher (Ziel vor dem Helden, am Rand gebremst)
 function camUpd(me,dt){const M=K3D.M,nah=typeof KAMN!=='undefined'&&KAMN.an();{const g=typeof GLZ!=='undefined'?GLZ.zeit(5,()=>GLZ.kam(me)):null;me=KAM.zug(MB.blick()||STEUER.blick(me));if(g&&me&&(g.x||g.y))me={x:me.x+g.x,y:me.y+g.y,z:me.z}}let tx=M.w/2,ty=M.h/2,tz=0;
  if(me&&isFinite(me.x+me.y)){if(nah){tx=me.x;ty=me.y}else{const ax=TX>0?[92,116]:TX<0?[116,92]:[190,190],ay=TZ?[88,106]:[128,128];tx=clamp(me.x-TX*VORN,ax[0],M.w-ax[1]);ty=clamp(me.y-TZ*VORN/YS,ay[0],M.h-ay[1])}tz=gz(me)||0}
  let k=camInit?1-Math.exp(-dt*.0077):1;if(Math.abs(tx-fcx)+Math.abs(ty-fcy)>460)k=1;fcx+=(tx-fcx)*k;fcy+=(ty-fcy)*k;fcz+=(tz-fcz)*(k===1?1:k*.6);camInit=true;
  let sx=0,sy=0;if(shake>0){sx=rnd(-shake,shake);sy=rnd(-shake,shake)*.7}
  const ru=KAM.ruck(),vn=nah?VORN*KAMN.vorn():0,vx=fcx-TX*vn,vy=fcy-TZ*vn/YS,fx=vx+sx+ru.x,fy=fcz+sy,fz=vy*YS+ru.y;D=DIST/KAM.zoom()*(typeof KAMN!=='undefined'?KAMN.abstand():1);cam3.position.set(fx+TX*D*CP,fy+D*SP,fz+TZ*D*CP);cam3.lookAt(fx,fy,fz);cam3.updateMatrixWorld(true);E=cam3.matrixWorldInverse.elements;
  // Licht kommt immer von schraeg vorn links (aus Sicht der Kamera); Schattenkarte folgt dem Blickpunkt in festen Schritten
  const gx=Math.round(vx/16)*16,gzz=Math.round(fz/16)*16;sun.target.position.set(gx,0,gzz);sun.target.updateMatrixWorld();sun.position.set(gx-RX*330+TX*250,620,gzz-RZ*330+TZ*250)}
 // Blickwinkel einer Figur in der Welt (a) und links/rechts im Bild (s): im Angriff die Zielrichtung, sonst die Laufrichtung
 function head(key,e){let h=HDG.get(key);if(!h){h={x:e.x,y:e.y,a:e.f>0?0:Math.PI,s:0,t:-1};HDG.set(key,h)}if(h.t===tick)return h;
  if(e.isHero&&Wv.win===e.team&&MB.jubel()){h.x=e.x;h.y=e.y;h.t=tick;h.a=Math.atan2(TZ,TX);h.s=1;return h}   // Jubel am Ende: alle schauen in die Kamera
  const dx=e.x-h.x,dy=(e.y-h.y)*YS,d=Math.hypot(dx,dy),n=h.t<0?1:Math.min(6,tick-h.t),atk=!!e.rush||(!!e.mv&&isAtk(e));h.x=e.x;h.y=e.y;h.t=tick;let a=h.a;
  if(atk&&typeof e.aim==='number')a=e.aim;else if(atk&&!e.isHero&&!e.mv)a=h.a;else if(atk&&Math.cos(a)*e.f<-.1)a=Math.PI-a;
  else if(d>.2*n&&d<14*n&&e.act!=='hit'&&!e.down)a=Math.atan2(dy,dx)+(e.act==='dash'&&e.dashD<0?Math.PI:0);
  const df=Math.atan2(Math.sin(a-h.a),Math.cos(a-h.a))||0;h.a+=df*(1-Math.pow(atk?.45:.74,n));
  const ix=Math.cos(h.a)*RX+Math.sin(h.a)*RZ;if(!h.s||Math.abs(ix)>.2)h.s=ix<0?-1:1;return h}
 // Zeichnen mit der Bild-Blickrichtung statt p.f aus der Welt
 const faced=(key,e,fn)=>()=>{const f=e.f;e.f=head(key,e).s;try{fn(e)}finally{e.f=f}};
 // Bodenpunkt zu einem Effekt: im Spiel steckt die Hoehe in y (Brust = y-30); steht dort jemand, gilt dessen Fusspunkt
 function anch(x,y,def){let b=null,bd=30;const V=Wv;for(const A0 of[V.P,V.al,V.tw,V.prin])for(const e of A0)if(e&&!e.gone){const h=e.y-y,d=Math.abs(e.x-x);if(h>=-5&&h<=78&&d<bd){bd=d;b=e}}return b?b.y:y+(def||0)}

 // ---------------------------------------------------------- BILDTAFELN: sammeln, in den Atlas packen, malen, Netz fuellen
 const PC={wball:[14,14,34,5],ice:[22,22,34,6],shell:[16,16,98,6],cloud:[42,42,72,10],root:[24,24,42,10],tornado:[38,38,72,10],zbolt:[28,28,38,6],coil:[14,14,42,6],rock:[14,14,26,6],hook:[12,12,30,4],
  smoke:[50,50,62,30],dagger:[12,12,28,4],hole:[44,44,50,36],orb:[12,12,32,4],arrow:[12,12,34,4],meteor:[54,104,198,30]};
 function collect(V,me){const L=[];
  const add=(k,e,l,r,t,b,draw,o)=>{const x=e.x,y=e.y;if(!(x===x&&y===y))return;const z=gz(e),S=ts(x,y,z);if(!S.s)return;const fl=o&&o.flat,m=(fl?Math.max(l,r,t*1.9,b*1.9):Math.max(l,r))*S.s;
   if(S.x+m<-OX-8||S.x-m>W+OX+8||S.y-(fl?m:t*S.s)>H+8||S.y+(fl?m:b*S.s)<-8)return;const it={k,e,x,y,z,l,r,t,b,draw,S,tx:[],al:1,flat:false,sil:null,skip:false};if(o)Object.assign(it,o);L.push(it);return it};
  const h3=typeof H3D!=='undefined'&&H3D.on?H3D:null;if(h3)h3.begin(T,scene3,rq);   // echte 3D-Figuren; liefert H3D 0, bleibt die Bildtafel
  if(V.mi){const m=V.mi,q=MITTE.R+6;add('proj',m,q,q,q*.55+2,q*.55+2,()=>MITTE.boden(m),{flat:true,n:'mitteB'});add('proj',m,26,26,82,4,()=>MITTE.hoch(m),{n:'mitteH'})}   // Kraftfeld in der Mitte
  if(V.wa){const m=V.wa,a=m.ak&&m.da===1?WAECHTER.A[m.ak].r*1.2:0;add('proj',m,76,76,44,44,()=>WAECHTER.boden(m),{flat:true,n:'waB'});if(a)add('proj',{x:m.tx,y:m.ty},a,a,a*.55+4,a*.55+4,()=>WAECHTER.warn({...m}),{flat:true,n:'waW'});   // Waechter
   add('waechter',m,50,50,118,12,()=>{const f=m.f;if(vw||K3D.dreh){const q=K3D.toViewD(vw,m.ak?m.tx-m.x:m.f*9,m.ak?(m.ty-m.y)*YS:4)[0];if(q)m.f=q<0?-1:1}try{WAECHTER.hoch(m,1)}finally{m.f=f}})}
  for(const p of V.proj){const t=p.t;if(FX3.weg(p))continue;
   if(t.startsWith('u_')){const b=FX3.box(p,AU.box(p)),F=b.f*.55+4;if(b.f)add('proj',p,b.f+4,b.f+4,F,F,()=>AU.boden(p),{flat:true,n:'b '+t});if(!b.h)continue;PC[t]=b.h}
   if(AA.ist(p)){const b=FX3.box(p,AA.box(p)),e=AA.einschlag(p);if(e){const r=e.r||p.r;add('proj',{x:e.x,y:e.y},r+4,r+4,r*.55+4,r*.55+4,e.f,{flat:true,n:'e '+t})}if(b.f)add('proj',p,b.f+4,b.f+4,b.f*.55+4,b.f*.55+4,()=>AA.boden(p),{flat:true,n:'b '+t});if(!b.h)continue;PC[t]=b.h}
   if(AGROUND.includes(t)&&!(t==='slam'&&p.age>=40)){const r=p.r||(t==='sanct'?54:t==='thorns'?52:60),c=t==='trap'?[16,16,10,10]:t==='slam'?[38,38,22,22]:t==='sanct'?[r+6,r+6,Math.max(r*.55+6,66),r*.55+6]:t==='thorns'?[r+8,r+8,r*.55+18,r*.55+8]:[r+4,r+4,r*.55+4,r*.55+4];
    add('proj',p,c[0],c[1],c[2],c[3],()=>drawWProj(p),{flat:true,n:'f '+t})}
   else{const c=t==='slam'?[82,82,100,22]:t==='zbolt'&&p.r>0?[44,44,50,14]:PC[t]||[24,24,44,8];add('proj',p,c[0],c[1],c[2],c[3],()=>{const vx=p.vx,vy=p.vy,fv=(vw!==0||!!K3D.dreh)&&typeof vy==='number'&&typeof vx==='number',o=p.o;if(fv){const q=K3D.toViewD(vw,vx,vy*YS);p.vx=q[0];p.vy=q[1]*.8}if(t==='hook')p.o=-1;try{drawWProj(p)}finally{if(fv){p.vx=vx;p.vy=vy}if(t==='hook')p.o=o}},{n:'h '+t})}}
  const zm=STEUER.marke();
  for(const p of V.P)if(p&&!p.gone&&!arWeg(p)){const C=lookC(p.ci,p.evo),sc=(C.scale||1)*AH.BILD,hw=34+24*sc+(C.wings?14:0),fr=!!me&&(p===me||p.team===me.team),al=p.invis>0?(fr?.5:.15):BUSCH.halb(p)?.5:1;
   const it=add('hero',p,hw,hw,26+62*sc,18,faced('h'+p.slot,p,drawWPlayer),{al,fr,sil:al<.3||!fr&&typeof KAMN!=='undefined'&&KAMN.an()?null:hexRGB(V.srv&&!p.feind&&!V.ka&&typeof SCHIM!=='undefined'?SCHIM.MIT:arCol(p)),hh:50*(C.scale||1)*AH.BILD})
   if(h3&&it){const t=h3.hero(p,p.x,it.z-LEBEN.tief(p),p.y*YS,head('h'+p.slot,p).a,al,arCol(p),AH.BILD);if(t){it.fig=true;it.hh=t*CP+2}}
   if(it&&al===1&&MITTE.an(p)){add('proj',p,20,20,12,12,()=>MITTE.ring(p),{flat:true,n:'mitteR'});add('proj',p,22,22,48,4,()=>MITTE.pfeile(p),{n:'mitteP'})}
   if(it&&al===1&&WAECHTER.an(p)){add('proj',p,22,22,14,14,()=>WAECHTER.ring(p),{flat:true,n:'waR'});add('proj',p,26,26,36,6,()=>WAECHTER.schild(p),{n:'waS'})}
   if(it&&p===zm)add('proj',p,24,24,15,15,()=>STEUER.markeBild(p),{flat:true,n:'marke'});
   if(it&&al===1&&AA.zeichen(p)){add('proj',p,21,21,13,13,()=>AA.amBoden(p),{flat:true,n:'aaB'});add('proj',p,16,16,24,8,()=>AA.amHeld(p),{n:'aaH'})}
   if(it&&al===1&&KFZ.an(p)){add('proj',p,24,24,15,15,()=>KFZ.boden(p),{flat:true,n:'kfzB'});add('proj',p,44,44,74,12,()=>KFZ.hoch(p),{n:'kfzH'})}
   if(it&&al===1&&PASSIV.an(p)){add('proj',p,26,26,15,15,()=>PASSIV.boden(p),{flat:true,n:'pasB'+p.ci});add('proj',p,60,60,74,12,()=>PASSIV.hoch(p),{n:'pasH'+p.ci})}}
  let ai=0;const kn=h3&&h3.knechte?h3.knechte(V.al):null;for(let i=0;i<V.al.length;i++){const a=V.al[i];if(a.fh)continue;const kt=kn&&kn[i],key=kt?'k'+kt.n:'a'+(a.id!=null?a.id:a.kind+(a.o??'')+'_'+ai++);if(kt&&kt.neu)HDG.delete(key);const it=a.kind==='comp'?add('al',a,28,28,46,8,faced(key,a,drawComp)):add('al',a,a.kind==='giant'?44:32,a.kind==='giant'?44:32,a.kind==='giant'?92:66,10,faced(key,a,drawAlly));if(kt&&it&&h3.ally(a,kt.n,a.x,it.z,a.y*YS,head(key,a).a,null,AH.BILD/.82))it.fig=true}   // Malachars Knechte als echte 3D-Figuren
  for(const t of V.tw)add('tw',t,28,28,84,10,()=>{drawTowerHL(t);drawTower(t);drawTowerBlink(t)});
  for(const k of V.pk)add('pk',k,26,26,42,8,()=>drawPickup(k),{n:'pk '+k.k});
  if(KRI.an()){const q=KRI.mitte();add('proj',q,30,30,17,17,()=>KRI.boden(q),{flat:true,n:'kriB'});for(const k of V.kl||[])add('pk',{x:k.x,y:k.y},k.a<26?64:14,k.a<26?64:14,k.a<26?90:34,k.a<26?40:6,()=>KRI.liegt(k),{n:'kriL'})}
  for(const q of V.prin){const it=add('prin',q,30,30,78,10,()=>drawPrincess(q),{sil:hexRGB('#ffb0d8')});if(!h3||!it)continue;const c=q.st==='carried'&&V.P[q.car],t=h3.princess(q,q.x,it.z,q.y*YS,c?head('h'+c.slot,c).a+1.57:q.t?Math.PI:0);if(!t)continue;it.fig=true;
   if(c&&tick%40<26)it.tx.push(['HILFE!',0,-t*CP-12,8,'#ffb0d0','center']);if(q.st==='drop')it.tx.push([String(Math.ceil((q.dt||0)/60)),0,-t*CP-12,8,'#ffd0f0','center'])}
  if(h3)h3.end();
  return L}
 // Zellen in Regalen packen; passt nicht alles, wird der ganze Atlas kleiner gemalt
 function pack(L){const PAD=2,ord=L.slice().sort((a,b)=>(b.t+b.b)-(a.t+a.b)),KK=[1,.85,.72,.6,.5,.4,.3];
  for(let n=0;n<KK.length;n++){const k=KK[n],last=n===KK.length-1;let x=PAD,y=PAD,rh=0,ok=true;
   for(const it of ord){const w=(it.l+it.r)*k,h=(it.t+it.b)*k;if(x+w+PAD>CW){x=PAD;y+=rh+PAD;rh=0}if(y+h+PAD>H||w+2*PAD>CW){ok=false;if(!last)break;it.skip=true;continue}
    it.skip=false;it.ax=x;it.ay=y;it.kk=k;it.cw=w;it.ch=h;x+=w+PAD;if(h>rh)rh=h}
   if(ok||last)return}}
 function atlas(L){const txt0=txt,own=Object.prototype.hasOwnProperty.call(ctx,'fillRect'),fr0=ctx.fillRect;let cur=null,skip=0;
  // Texte der Zeichen-Funktionen landen nicht auf der Tafel (sie waeren verzerrt/gespiegelt), sondern spaeter scharf im Bild.
  // Name und Lebensbalken, die drawWPlayer selbst malt, entfallen: die 3D-Anzeige zeigt sie ueber dem Kopf.
  txt=function(s,x,y,size,c,al,sh){if(!cur)return;if(cur.k==='hero'){skip=2;return}cur.tx.push([s,x-cur.x,y-cur.y,size,c,al,sh])};
  ctx.fillRect=function(x,y,w,h){if(skip>0){skip--;return}fr0.call(ctx,x,y,w,h)};
  try{for(const it of L){if(it.skip)continue;cur=it;skip=0;ctx.save();ctx.beginPath();ctx.rect(it.ax-OX,it.ay,it.cw,it.ch);ctx.clip();ctx.translate(it.ax-OX+it.l*it.kk,it.ay+it.t*it.kk);ctx.scale(it.kk,it.kk);ctx.translate(-it.x,-it.y);
    if(it.al<1)ctx.globalAlpha=it.al;try{it.draw()}catch(e){if(!erred){erred=true;console.error(e)}}ctx.restore()}}
  finally{txt=txt0;if(own)ctx.fillRect=fr0;else delete ctx.fillRect}}
 // Eigene Tafel-Leinwand (231): der Atlas liegt oben im Spiel-Canvas, kopiert wird nur sein Streifen (volle Breite, Hoehe nach Bedarf in 128er Stufen, waechst nur).
 // Frueher ging jedes Bild der ganze Spiel-Canvas (am Handy rund 1,4 Mio. Bildpunkte) zur Grafikkarte. Schaerfe und Lage der Tafeln bleiben gleich (gleiche Bildpunkte je Spiel-Einheit).
 // Seit dem Tempo-Umbau gibt es je Hoehenstufe (TFS) eine eigene kleine Leinwand mit Textur. Genommen wird je Bild die kleinste, die reicht: einmal viele Tafeln heisst nicht mehr fuer immer eine grosse Textur.
 // Liefert die Hoehe des Streifens in Bildpunkten, setzt aKY (Spiel-Einheiten -> Textur-v) und tf (Leinwand c, Stift x, Textur t)
 const TFS=[128,256,384,512],TF=new Map();
 function tafeln(L){let y1=0;for(const it of L)if(!it.skip&&it.ay+it.ch>y1)y1=it.ay+it.ch;if(y1<=0)return 0;
  const w=cv.width,sy=cv.height/H,hp=Math.min(cv.height,Math.ceil((y1+3)*sy)),need=TFS.find(h=>h>=hp&&h<cv.height)||cv.height;tf=tafel(w,need);
  tf.x.clearRect(0,0,w,hp);tf.x.drawImage(cv,0,0,w,hp,0,0,w,hp);aKY=sy/need;return hp}
 function tafel(w,h){const hd=typeof HD!=='undefined'&&HD.on;let e=TF.get(h);if(e&&(e.c.width!==w||e.hd!==hd)){e.t.dispose();e=null}
  if(!e){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.generateMipmaps=false;t.minFilter=t.magFilter=hd?T.LinearFilter:T.NearestFilter;t.premultiplyAlpha=true;TF.set(h,e={c,x:c.getContext('2d'),t,hd})}return e}
 function fill(L){let n=0;const Z0=[0,0,0,0],dep=i=>i.x*TX+i.y*YS*TZ;
  const put=(x0,y0,z0,x1,y1,z1,x2,y2,z2,x3,y3,z3,u0,v0,u1,v1,u2,v2,u3,v3,c)=>{if(n>=MAXQ)return;const p=n*12,u=n*8,k=n*16;
   bbP[p]=x0;bbP[p+1]=y0;bbP[p+2]=z0;bbP[p+3]=x1;bbP[p+4]=y1;bbP[p+5]=z1;bbP[p+6]=x2;bbP[p+7]=y2;bbP[p+8]=z2;bbP[p+9]=x3;bbP[p+10]=y3;bbP[p+11]=z3;
   bbU[u]=u0;bbU[u+1]=v0;bbU[u+2]=u1;bbU[u+3]=v1;bbU[u+4]=u2;bbU[u+5]=v2;bbU[u+6]=u3;bbU[u+7]=v3;for(let i=0;i<4;i++){bbC[k+i*4]=c[0];bbC[k+i*4+1]=c[1];bbC[k+i*4+2]=c[2];bbC[k+i*4+3]=c[3]}n++};
  const ord=L.filter(i=>!i.skip).sort((a,b)=>a.flat!==b.flat?(a.flat?-1:1):dep(a)-dep(b));
  for(const it of ord){const u0=it.ax/CW,u1=(it.ax+it.cw)/CW,vT=1-it.ay*aKY,vA=1-(it.ay+it.t*it.kk)*aKY,vB=1-(it.ay+it.ch)*aKY,X0=it.x-it.l,X1=it.x+it.r,Zw=it.y*YS,ax=it.x-RX*it.l,az=Zw-RZ*it.l,bx=it.x+RX*it.r,bz=Zw+RZ*it.r,Y=it.z+LIFT,c=it.sil?[it.sil[0],it.sil[1],it.sil[2],1]:Z0;
   if(it.flat){const zt=Zw-it.t/.55,zb=Zw+it.b/.55;put(X0,Y,zb,X1,Y,zb,X1,Y,zt,X0,Y,zt,u0,vB,u1,vB,u1,vT,u0,vT,Z0)}
   else{const Yt=Y+it.t/CP;put(ax,Y,az,bx,Y,bz,bx,Yt,bz,ax,Yt,az,u0,vA,u1,vA,u1,vT,u0,vT,c);   // aufrecht (gestreckt, damit die Figur trotz Neigung ihre Form behaelt)
    const fl=it.b/SP,ux=TX*fl,uz=TZ*fl;put(ax+ux,Y,az+uz,bx+ux,Y,bz+uz,bx,Y,bz,ax,Y,az,u0,vB,u1,vB,u1,vA,u0,vA,Z0)}}                                     // Fussteil (Schatten, Ring) flach zur Kamera
  // Nur der belegte Teil geht zur Grafikkarte. Ohne Tafeln wird gar nicht gezeichnet, der Umriss nur, wenn ihn eine Tafel braucht
  bbGeo.setDrawRange(0,n*6);bbM.visible=n>0;silM.visible=n>0&&ord.some(i=>i.sil&&!i.flat);if(!n)return;
  const at=bbGeo.attributes;for(const[k,z]of BBT){const b=at[k];b.clearUpdateRanges();b.addUpdateRange(0,n*z);b.needsUpdate=true}}
 const BBT=[['position',12],['uv',8],['tc',16]];

 // ---------------------------------------------------------- ANZEIGE AUF DEM SPIEL-CANVAS
 // Abbildung, die zwei Spiel-Punkte auf zwei Bildschirm-Punkte legt (fuer Strahlen zwischen zwei Orten)
 function sim(x1,y1,x2,y2,X1,Y1,X2,Y2){const dx=x2-x1,dy=y2-y1,d=dx*dx+dy*dy;if(d<1)return false;const DX=X2-X1,DY=Y2-Y1,a=(DX*dx+DY*dy)/d,b=(DY*dx-DX*dy)/d;ctx.transform(a,b,-b,a,X1-(a*x1-b*y1),Y1-(b*x1+a*y1));return true}
 function wp3(x,y,fn){const f=fxs.length===1?fxs[0]:null,t=!f&&texts.length===1?texts[0]:null;
  if(t){let b=PB.get(t);if(!b){b={x:t.x,y:t.y,g:anch(t.x,t.y,30)};PB.set(t,b)}const S=pj3(b.x,b.g);if(!S.s||S.x<-OX-130||S.x>W+OX+130||S.y<-60||S.y>H+160)return;
   ctx.save();ctx.translate(S.x,S.y);ctx.scale(S.s,S.s);ctx.translate(-t.x,-b.g);fn();ctx.restore();return}
  if(f&&(f.k==='streak'||(f.k==='zap'&&f.p&&f.p.length>1))){const a=f.k==='zap'?f.p[0]:f.a,b=f.k==='zap'?f.p[f.p.length-1]:f.b,ga=f.ga??(f.ga=anch(a[0],a[1],18)),gb=f.gb??(f.gb=anch(b[0],b[1],18)),P=pj3(a[0],ga),Q=pj3(b[0],gb);if(!P.s||!Q.s)return;
   ctx.save();const ok=sim(a[0],a[1],b[0],b[1],P.x,P.y-(ga-a[1])*P.s,Q.x,Q.y-(gb-b[1])*Q.s);if(ok)fn();ctx.restore();if(ok)return}
  const g=f&&f.k!=='upfx'?f.g3??(f.g3=anch(x,y,0)):y,q=pj3(x,g);if(!q.s||q.y<-100||q.y>H+130||q.x<-OX-130||q.x>W+OX+130)return;
  const arc=f&&f.k==='arc'&&vw,a0=arc?f.a:0;if(arc)f.a=a0-vw*Math.PI/2;ctx.save();ctx.translate(q.x,q.y);ctx.scale(q.s,q.s);ctx.translate(-x,-g);try{fn()}finally{if(arc)f.a=a0;ctx.restore()}}
 const hpBar=(x,y,w,h,p,c,me)=>HUDK.balken(x,y,w,h,p,c,me);   // Bild: hud_kampf.js
 function overlay(V,me,L){const pj0=pj,wp0=withP;pj=pj3;withP=wp3;
  try{
   // Funken: waagerechter Flug bleibt waagerecht im Bild, die Hoehe steckt im Spiel in y
   let fc=null;for(const p of parts){let b=PB.get(p);if(!b){const g=p.gy<900?p.gy:anch(p.x,p.y,0);b={x:p.x,g,h:hg(p.x,g)};PB.set(p,b)}const Z=b.g*YS,vz=-(E[2]*b.x+E[6]*b.h+E[10]*Z+E[14]);if(!(vz>1))continue;
    const s=KS/vz,x=W/2+(E[0]*b.x+E[4]*b.h+E[8]*Z+E[12])*s+(p.x-b.x)*s,y=H/2-(E[1]*b.x+E[5]*b.h+E[9]*Z+E[13])*s-(b.g-p.y)*s,z=Math.max(1,p.s*s);if(x>W+OX||x<-OX-z||y>H||y<-z)continue;if(p.c!==fc)ctx.fillStyle=fc=p.c;ctx.fillRect(x,y,z,z)}
   for(const p of V.proj){if(p.t==='shell'&&p.r){const k=p.r-p.age,S=pj3(p.x+p.vx*k,p.y+p.vy*k);if(S.s){const r=(36*(1-p.age/p.r)+4)*S.s;ctx.save();ctx.globalAlpha=.65;ctx.strokeStyle='#ff8a30';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(S.x,S.y,r,r*SP,0,0,7);ctx.stroke();ctx.restore()}}
    else if(p.t==='hook'){const o=V.P[p.o];if(o){const a=ts(o.x,o.y,gz(o)),b=ts(p.x,p.y,gz(p));if(a.s&&b.s)for(let i=1;i<9;i++){const u=i/9,ay=a.y-24*a.s,by=b.y-16*b.s;circ(ctx,a.x+(b.x-a.x)*u,ay+(by-ay)*u,1.4*b.s,i%2?'#a0a0a8':'#d0d0d8')}}}}
   for(const p of V.P)if(p&&!p.gone&&!p.down&&(p.drain||p.dr)){const tx=p.drain?p.drx:p.dr[0],ty=p.drain?p.dry:p.dr[1],a=ts(p.x,p.y,gz(p)),b=pj3(tx,ty+20);if(!a.s||!b.s)continue;
    ctx.save();if(sim(p.x+p.f*6,p.y-30,tx,ty,a.x+head('h'+p.slot,p).s*6*a.s,a.y-30*a.s,b.x,b.y-20*b.s))drawDrain(p);ctx.restore()}
   if(zk){if(zk.R){ctx.save();ctx.globalAlpha=.45;gPoly(zk.p.x,zk.p.y,zk.R,null,zk.c,1.2);ctx.restore()}STEUER.bogen(zk,(x,y,h)=>ts(x,y,hg(x,y)+h))}
   arFX();
   for(const it of L)if(!it.skip&&it.tx.length){const S=it.S;ctx.save();ctx.translate(S.x,S.y);ctx.scale(S.s,S.s);if(it.al<1)ctx.globalAlpha=it.al;for(const t of it.tx)txt(t[0],t[1],t[2],t[3],t[4],t[5],t[6]);ctx.restore()}
   // Aura der 3D-Figuren (bei Tafeln steckt sie in der Zeichnung)
   for(const it of L)if(it.fig&&it.k==='hero'&&!it.e.down&&vis(it.e,'aura')>0){const S=it.S;ctx.save();ctx.translate(S.x,S.y);ctx.scale(S.s,S.s);ctx.translate(-it.x,-it.y);drawAura(it.e);ctx.restore()}
   for(const it of L)if(it.k==='al'&&it.e.knecht&&it.e.hp>0&&it.e.maxhp>0&&it.e.act!=='die'&&it.e.act!=='rise'&&it.S.s&&!(it.e.mon&&Wv.phase==='over')){const a=it.e,S=it.S,o=Wv.P[a.o],k=clamp(S.s,.8,1.25),ht=a.mon&&MT[a.t]?MT[a.t].h*1.5*(MHB[a.kind]||1)+6:it.t;ctx.save();ctx.globalAlpha=it.al;ctx.translate(S.x,S.y-(ht*.82+6)*S.s);ctx.scale(k,k);hpBar(0,0,a.kind==='giant'?24:18,3,a,o?arCol(o):'#b77aff');ctx.restore()}   // Malachars Knechte: kleiner Lebensbalken in Teamfarbe
   for(const it of L)if(it.k==='waechter'&&it.e.da===1&&it.S.s){ctx.save();ctx.globalAlpha=it.al;WAECHTER.leiste(it.e,it.S.x,it.S.y-102*it.S.s);ctx.restore()}
   if(V.am==='ffa')SHOWDOWN.kisten((x,y)=>ts(x,y,hg(x,y)));
   // Namen und segmentierte Lebensbalken ueber allen Koepfen, der eigene hervorgehoben
   const HL=MB.jubel()||typeof SCHLAG!=='undefined'&&SCHLAG.an()?[]:L.filter(it=>it.k==='hero'&&!(typeof KAMN!=='undefined'&&KAMN.an()&&!it.fr&&verdeckt(it.e,it.z))),NK=it=>clamp(it.S.s,.8,1.25),NT=it=>it.S.y-(it.e.down?24:it.hh+12)*it.S.s;ANZ.F3.length=0;for(const it of HL)if(!it.e.down)ANZ.F3.push([it.S.x,it.S.y,12*it.S.s,it.hh*it.S.s]);
   const NP=ANZ.ordne(HL.map(it=>({id:it.e.slot,x:it.S.x,y:NT(it)+6*NK(it),w:Math.max(42,ANZ.nam(it.e).length*NAME.KG)*NK(it),h:((V.am==='ffa'?it.e===me?30:21:it.e===me?20:it.e.kr>0?24:9)+ANZ.nh(it.e))*NK(it),me:it.e===me})));
   for(const it of HL){const p=it.e,S=it.S,mine=p===me,c=arCol(p),k=NK(it),np=NP[p.slot],top=NT(it)+np.d,nh=ANZ.nh(p);
    ctx.save();ctx.globalAlpha=it.al*(p.down?.6:1)*np.a;ctx.translate(S.x,top);ctx.scale(k,k);
    if(!p.down)hpBar(0,0,mine?36:28,mine?5:4,p,mine&&p.hp/p.maxhp<=.35?'#e03040':c,mine);if(mine&&!p.down)STEUER.striche(0,7.4,36,p,2.8);
    if(nh&&!p.down)NAME.klein(ANZ.nam(p),0,mine?-16:-NAME.KH-.5);
    if(p.kr>0)KRI.kopf(p,0,(mine?-18:-9)-nh);SPIEL.kopf(p,0,(mine?-20:-11)-nh);
    if(p.sr>=3&&!p.down)AU.schild(AU.dx(p),-7-nh,p.sr);if(MITTE.an(p))MITTE.zeichen(-AU.dx(p),-8-nh);
    if(mine&&!p.down)txt(String(Math.ceil(Math.max(0,p.hp))),0,-9,6,p.hp/p.maxhp<=.35?'#ff9a8a':'#ffffff','center','#02101c');
    ctx.restore()}}
  finally{pj=pj0;withP=wp0}}

 // ---------------------------------------------------------- EIN 3D-BILD
 // probe = Probelauf waehrend des Ladens: alles wird gerechnet und hochgeladen, aber nichts gezeigt
 // Was der Vektor-Stift kann, geht als Dreiecke in die Szene (hinten zuerst, Boden vor Stehendem). Zurueck kommt der Rest fuer die Bildtafeln
 const VO={ys:YS};
 function vektoren(L){if(typeof VEK==='undefined')return L;VO.rx=RX;VO.rz=RZ;VO.tx=TX;VO.tz=TZ;VO.sp=SP;VO.cp=CP;VO.li=LIFT;const dep=i=>i.x*TX+i.y*YS*TZ,R2=[];VEK.neu();
  for(const i of L.slice().sort((a,b)=>a.flat!==b.flat?(a.flat?-1:1):dep(a)-dep(b)))if(i.sil||!VEK.male(i,VO))R2.push(i);VEK.fertig();return R2}
 function frame3(V,probe){const t0=performance.now(),dt=lastT?Math.min(100,t0-lastT):16.7;lastT=t0;
  const q=rq;if(!probe)wache(V,q,dt);
  layout(q,V.phase==='fight'?1:0);const ms=mySlot(),me=V.P[ms];setView(K3D.view(V,ms));{const n=tick-cT;camUpd(me,cT<0?DT:n>0?Math.min(6,n)*DT:dt);cT=tick}   // Kamera im Takt der Spielschritte (nicht der Uhr): sonst zittert der Held vor dem Hintergrund, wenn die Bilddauer schwankt. Pause: Uhr
  const FE=typeof SHELD!=='undefined'&&SHELD.ein(V);   // feindliche Helden (survival_helden.js) stehen nur fuer dieses Bild in V.P
  dyn(V,q,me);belebe();if(typeof GLZ!=='undefined')GLZ.bild(V,q,me);
  const t1=performance.now(),L=collect(V,me),t1b=performance.now();let L2=L.filter(i=>!i.fig);let hp=0;L2=vektoren(L2);if(L2.length){pack(L2);atlas(L2);hp=tafeln(L2)}fill(L2);const t2=performance.now();
  if(hp){matBB.uniforms.map.value=matSil.uniforms.map.value=tf.t;matBB.uniforms.px.value.set(1.3/CW,1.3*aKY);tf.t.needsUpdate=true}   // ohne Tafeln: nichts hochladen (die Tafeln werden dann gar nicht gezeichnet)
  if(q>0&&sun.castShadow)schatten();rendere();const t3=performance.now();
  // Atlas ist kopiert: nur seinen Streifen im Spiel-Canvas leeren (der Rest ist seit hdFrame leer), dann Effekte, Anzeige und HUD obenauf
  if(hp){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,hp);ctx.restore()}
  overlay(V,me,L);if(FE)SHELD.aus(V);
  if(probe){for(const h of TFS)if(h<=256&&h<cv.height)R.initTexture(tafel(cv.width,h).t);return}   // die kleinen Tafel-Texturen schon hinter dem Ladebild anlegen
  if(!A.on){A.on=true;not2=false;gl.style.display='block';cv.style.zIndex='1'}
  KLOOK.rand(clamp(V.world|0,0,3));arenaHUD();const t4=performance.now(),PR=A.prof;PR[0]+=(t1-t0-PR[0])*.05;PR[1]+=(t2-t1-PR[1])*.05;PR[2]+=(t3-t2-PR[2])*.05;PR[3]+=(t4-t3-PR[3])*.05;PR[4]+=(t1b-t1-PR[4])*.05;A.roh=t3-t2;A.ms+=(t4-t0-A.ms)*.05;A.dt+=(dt-A.dt)*.05}
 A.info=()=>R?{ms:+A.ms.toFixed(2),dt:+A.dt.toFixed(2),prof:A.prof.map(v=>+v.toFixed(2)),calls:R.info.render.calls,tris:R.info.render.triangles,geo:R.info.memory.geometries,tex:R.info.memory.textures,q:rq,at:tf?tf.c.height:0}:null;

 // ---------------------------------------------------------- AUFBAU IN STUECKEN UND LADEBILD
 // Der Aufbau ist ein Generator: je Bild laufen so viele Stuecke, wie in BUD Millisekunden passen, darueber liegt das Ladebild.
 // yield -1 = auf die Grafikkarte warten (in diesem Bild nichts weiter tun), yield 0..1 = Fortschritt
 const BUD=12,GEDULD=15000,   // GEDULD: so viele ms Ladebild, dann 2D. Im SHOWDOWN dreimal so lang: doppelt so viele Figuren und die grosse Karte. SURVIVAL und WILDE ARMEE gibt es nur in 3D: dort wird nie nach Zeit aufgegeben (nur3)
  sig=(V,q)=>[V.map3d|0,V.world|0,q,V.am].join();
 // Wie R.compileAsync, aber Material, das inzwischen geloescht wurde (Laden abgebrochen), gilt als fertig. Three.js bricht dort mit 'isReady' ab, und die Zusage kommt nie.
 // Meldet der Browser einen Shader nach 3 s immer noch nicht als fertig (Safari-Motor unter Last), wird er einzeln abgefragt: das wartet hoechstens auf diesen einen, statt fuer immer bei LAEDT zu stehen
 A.uebersetze=(R,o,cam,sc)=>new Promise(ok=>{const M=R.compile(o,cam,sc),P=R.properties,G=R.getContext(),t0=performance.now();let zw=false;const schau=()=>{for(const m of M){const p=P.get(m).currentProgram;if(!p||p.isReady()){M.delete(m);continue}
   if(performance.now()-t0>3000&&!zw){zw=true;G.getProgramParameter(p.program,G.LINK_STATUS);M.delete(m)}}zw=false;if(M.size)setTimeout(schau,10);else ok()};G.flush();setTimeout(schau,0)});
 // sh = Shader-Vorrat {offen, weg}: die Stellvertreter bleiben bis kill() liegen, damit fertige Shader auch fuers naechste Match da sind
 function* shader(q,pr){const Z=sh={offen:0,weg:[],nach:90},dep=Z.weg,seen=new Set(),B0=mkB(),D0=mkB(1),ab=()=>{Z.offen--},vor=o=>{Z.offen++;A.uebersetze(R,o,cam3,scene3).then(ab,ab)},all=[];
  if(!scene3.fog)scene3.fog=new T.Fog(0,DIST+260,DIST+1150);   // gehoert zu den Shader-Einstellungen; die Farbe setzt buildWorld
  quad(B0,[0,0,0],[1,0,0],[1,1,0],[0,1,0],[1,1,1]);quad(D0,[0,0,0],[1,0,0],[1,1,0],[0,1,0],[1,1,1,1]);
  for(const m of[LOOK.stoff(),LOOK.tusche(),new T.MeshBasicMaterial({vertexColors:true}),new T.MeshBasicMaterial(),lebMat(),parMat(),...(typeof GLZ!=='undefined'&&GLZ.proben?GLZ.proben(T,q):[])]){const o=m.isObject3D?m:mesh(B0,m);all.push(o);dep.push(o.material,o.geometry)}   // GLANZ liefert auch fertige Netze (Instanzen)   // Stellvertreter fuer die Welt
  const welt=all[0],D1=mesh(D0,decM),D2=mesh(D0,dunMat());dep.push(D1.geometry,D2.geometry,D2.material);all.push(D2);scene3.traverse(o=>{if(o.isMesh)all.push(o)});
  for(const o of all.concat(D1,pr)){const k=o.material.uuid;if(seen.has(k))continue;seen.add(k);vor(o);yield}
  // Die zwei Schatten-Shader (Welt, Figuren) legt Three.js sonst erst beim ersten Zeichnen an: gleiche Einstellungen nachstellen
  if(q){const rt=new T.WebGLRenderTarget(1,1),fog=scene3.fog;dep.push(rt);
   for(const[o,side]of[[welt,T.BackSide],[all.find(o=>o.isSkinnedMesh),T.DoubleSide]]){if(!o)continue;
    const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side}),n=o.isSkinnedMesh?new T.SkinnedMesh(o.geometry,m):new T.Mesh(o.geometry,m);if(n.isSkinnedMesh)n.bind(o.skeleton,o.bindMatrix);dep.push(m);
    scene3.fog=null;R.setRenderTarget(rt);try{vor(n)}finally{R.setRenderTarget(null);scene3.fog=fog}}}}
 // Solange nichts gezeichnet wird, bleibt Arbeit der Grafikkarte liegen und staut sich bis zum ersten Bild. Eine Nachfrage je Bild haelt sie in Gang, ohne zu warten
 let zaun=null;function anstoss(){const g=R.getContext();if(zaun)g.deleteSync(zaun);zaun=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush()}
 // In der Auswahl schon einmal Renderer und Shader vorbereiten, sobald dort 3D gewaehlt ist (kurze Stuecke, nichts sichtbar)
 function vorab(){const q=K3D.quality();if(R&&sh&&!A.on&&(sh.offen>0||sh.nach-->0))anstoss();
  if(st!==2||vq===-2||sh&&!vg&&rq===q||verl||A.on||ld)return;   // vq -2 = schon einmal schiefgegangen
  if(vg&&vq!==q){vg=null;kill()}
  try{if(!vg){vq=q;vg=(function*(){if(R&&(rq!==q||!scene3))kill0();if(!R)yield* mkR(q);yield;let pr=[];if(typeof H3D!=='undefined'&&H3D.on&&H3D.vor){yield* H3D.vor(T,scene3,q,{P:[{slot:0,ci:0,evo:[]}],prin:[]});pr=H3D.proben}yield* shader(q,pr)})()}
   const t=performance.now();do{if(vg.next().done){vg=null;break}}while(performance.now()-t<4)}catch(e){console.warn('3D: Vorbereitung uebersprungen',e);vg=null;try{kill()}catch(e2){}sh=null;vq=-2;st=2}}
 // BUEHNE (buehne3d.js): Menue, Heldenwahl und Siegerbild leihen sich Renderer, Szene, Kamera und Licht. null = gerade nicht zu haben, sieg = auch nach dem Ende eines 3D-Kampfs
 A.vorab=()=>{hook();vorab()};
 // Laeuft noch ein Kampfbild, gilt dessen Grafik-Stufe: die Automatik kann waehrend der Runde schon eine andere fuer die naechste gemerkt haben
 A.leihe=sieg=>{const q=A.on?rq:K3D.quality();if(st!==2||verl||ld||!R||!scene3||!cone||vg||rq!==q||(A.on?!sieg:!sh||sh.offen>0))return null;layout(q,A.on?0:2);return{T,R,gl,q,scene:scene3,cam:cam3,sun,hemi}};
 function* bau(V,q,vor){const stueck=function*(g,a,b,n){let i=0;for(const _ of g)yield a+(b-a)*Math.min(1,++i/n)};if(vg){vg=null;sh=null}
  if(R&&(rq!==q||!scene3))kill0();if(!R)yield* stueck(mkR(q),.1,.16,1);yield .16;
  if(!K3D.M||K3D.M.i!==(V.map3d|0))K3D.use(V.map3d|0);
  // 1) Figuren bauen und alle Shader im Hintergrund uebersetzen lassen (faellt weg, wenn es in der Auswahl schon lief), waehrenddessen entsteht 2) die Welt
  const h3=!vor&&typeof H3D!=='undefined'&&H3D.on&&H3D.vor?H3D:null;if(h3)yield* stueck(h3.vor(T,scene3,q,V),.16,.35,V.P.length+V.prin.length);
  const pr=h3?h3.proben:[];if(!sh)yield* stueck(shader(q,pr),.35,.4,21);
  yield* stueck(buildWorld(V,q),.4,.65,q?75:38);wsig=sig(V,q);psig='';camInit=false;yield .65;
  layout(q);const ms=mySlot();setView(K3D.view(V,ms));camUpd(V.P[ms],16);dyn(V,q,V.P[ms]);yield .7;
  const warm=[],neu=[],alt=[],da=new Set();scene3.traverse(o=>{if(o.isMesh)warm.push(o)});for(const o of warm.concat(pr)){neu.push(o)}
  const n0=sh.offen||1,t0=performance.now();while(sh.offen>0&&performance.now()-t0<5000){ld.w=.7+.1*(1-sh.offen/n0);anstoss();yield -1}
  // Probelaeufe: jedes Netz einmal einzeln in den unsichtbaren Canvas zeichnen (laedt Formen hoch, legt die Schattenkarte an).
  // Nur wenn ein Netz mit neuem Shader wirklich bremst, endet das Bild danach, alles andere laeuft im Zeitfenster
  // Einzeln gezeichnet wird je SHADER ein Netz (viele Figuren teilen sich denselben), alle uebrigen in Gruppen und ohne Schattenkarte: sie laden nur noch ihre Form hoch
  {const L=neu.splice(0),art=o=>{const p=R.properties.get(o.material).currentProgram;return(p?'p'+p.id:o.material.uuid)+(o.castShadow?'s'+o.material.side+(o.isSkinnedMesh?'k':'')+(o.isInstancedMesh?'i':''):'')};for(const o of L){const k=art(o);(da.has(k)?alt:neu).push(o);da.add(k)}}
  const vis0=new Map(warm.map(o=>[o,o.visible])),N=neu.length,GR=16;let i=0;
  for(const o of neu){const p=pr.includes(o),t1=performance.now(),fc=o.frustumCulled;o.frustumCulled=false;if(p)scene3.add(o);for(const w of warm)w.visible=w===o;const el=[];for(let e=o.parent;e&&e!==scene3;e=e.parent)if(!e.visible){el.push(e);e.visible=true}const G=o.geometry,n0=o.count,i0=G.instanceCount,d0=G.drawRange.count;if(o.isInstancedMesh&&!n0)o.count=1;if(G.isInstancedBufferGeometry&&!i0)G.instanceCount=1;if(!d0)G.drawRange.count=3;   // Vorraete sind hier noch leer: mit 0 Stueck wuerde Three.js gar nicht zeichnen, und der Shader bremste erst im Kampf
   try{R.render(scene3,cam3)}finally{if(o.isInstancedMesh)o.count=n0;if(G.isInstancedBufferGeometry)G.instanceCount=i0;G.drawRange.count=d0;for(const w of warm)w.visible=vis0.get(w);for(const e of el)e.visible=false;if(p)scene3.remove(o);o.frustumCulled=fc}
   i++;ld.w=.8+.1*i/N;yield performance.now()-t1>5?-1:ld.w}
  for(let j=0;j<alt.length;j+=GR){const S=new Set(alt.slice(j,j+GR)),P=[...S].filter(o=>pr.includes(o)),fc=[...S].map(o=>[o,o.frustumCulled]),au=R.shadowMap.autoUpdate;for(const[o]of fc)o.frustumCulled=false;for(const w of warm)w.visible=S.has(w);R.shadowMap.autoUpdate=false;if(P.length)scene3.add(...P);
   try{R.render(scene3,cam3)}finally{R.shadowMap.autoUpdate=au;for(const w of warm)w.visible=vis0.get(w);if(P.length)scene3.remove(...P);for(const[o,f]of fc)o.frustumCulled=f}ld.w=.9+.05*j/alt.length;yield ld.w}
  A.halte();if(!vor){frame3(V,true);ld.w=.98;yield -1}camInit=false;cT=-1}
 // Fertige Shader behalten: Three.js wirft ein Programm weg, sobald sein letztes Material geloescht ist, und uebersetzt es beim naechsten Wechsel Menue <-> Kampf neu. usedTimes ist ein inneres Feld von r180 (bei neuer Three.js-Version pruefen).
 // ShaderMaterial nicht: dessen Schluessel aendert sich nach dem Loeschen, das wuerde sich nur anhaeufen
 A.halte=()=>{const L=R&&R.info.programs;if(Array.isArray(L))for(const p of L)if(!p.fest&&p.type!=='ShaderMaterial'){p.fest=1;p.usedTimes++}};
 function kill0(){const l=ld;kill();ld=l}   // Grafik-Stufe gewechselt: Renderer neu, der Aufbau laeuft weiter
 // Nur in 3D zu spielen. wartet: ohne Netz steht so eine Runde still, bis ihr Bild da ist (main.js), auch beim Kartenwechsel mitten im Spiel (ARENA-KAMPF hin und zurueck). Der Vorspann haelt sich selbst an (stepArena unten)
 const nur3=V=>!!V&&(!!V.srv||V.am==='armee'||V.am==='burg');
 A.wartet=()=>{const V=Wv;return scene==='arena'&&NET.role==='none'&&nur3(V)&&!!V.v3&&!V.flach&&V.phase==='fight'&&!A.on&&A.state()>0};
 // ohne: 3D geht hier nicht, es steht nur die Tafel NUR IN 3D da (survival_netz.js, arena_armee_bild.js). Ein Tipp fuehrt ins Menue (main.js)
 A.ohne=()=>{const V=Wv;return scene==='arena'&&NET.role!=='guest'&&nur3(V)&&!!V.v3&&!V.flach&&A.state()===-1};
 // haengt: der Aufbau dauert laenger als LANG ms, im Ladebild oder mitten im Kampf. Dann steht der Knopf ZUM MENUE da, sonst saesse man bei einem Aufbau fest, der nie fertig wird
 const LANG=8000,MR=[W/2-80,170,160,24];
 A.haengt=()=>{const V=Wv;return scene==='arena'&&NET.role==='none'&&nur3(V)&&!!V.v3&&!V.flach&&!A.on&&A.state()>0&&!!ld&&!ld.ok&&performance.now()-ld.t0>LANG};
 // Rueckfrage wie beim X: der erste Tipp zeigt NOCHMAL = VERLASSEN, erst der zweite (innerhalb von 3 s) beendet die Runde. Ein Tipp zaehlt nur, wenn der Finger mindestens RUH ms nach dem Erscheinen der Aufschrift
 // aufsetzt (Zeit des Ereignisses, nicht der Auswertung: der Aufbau kann dazwischen kurz blockieren). Wer beim Laden ungeduldig tippt, verliert so keine Runde. mL Aufbau, zu dem der Knopf gehoert, mA/mB seit wann ZUM MENUE/NOCHMAL dasteht
 const RUH=300;let mL=null,mA=0,mB=0,mS=false,mT=0;cv.addEventListener('pointerdown',e=>{mT=e.timeStamp},true);
 A.menue=()=>{if(!A.haengt())return;const t=performance.now();if(mL!==ld){mL=ld;mA=t;mB=0;mS=false}if(mS&&!mB)mB=t;if(mS&&t-mB>3000){mS=false;mB=0}ST.knopf(...MR,mS?'NOCHMAL = VERLASSEN':'ZUM MENUE',{g:mS?7:8,art:mS?'rot':'norm'})};
 A.raus=()=>{if(!A.haengt()||!clickR(...MR))return false;mouse.click=false;if(mL!==ld)return false;if(!mS){if(mT>mA+RUH){mS=true;mB=0;sfx('tick')}return false}return mB>0&&mT>mB+RUH};
 // steht: das Spiel ruht, weil niemand etwas saehe: die Karte baut noch, oder es bleibt bei der Tafel NUR IN 3D (sonst liefe es dahinter weiter, und die Auswahl der Entwicklung laege darueber)
 A.steht=()=>A.wartet()||NET.role==='none'&&A.ohne()&&Wv.phase!=='over';
 {const o0=overlayUp;overlayUp=function(){return A.steht()||o0()}}   // solange ruhen Knoepfe und Tafeln
 // Einen Schritt weiterbauen. true = fertig, das naechste Bild darf gezeigt werden
 let gV=null,gQ=0;const guete=V=>{if(V!==gV||!K3D.auto()){gV=V;gQ=K3D.quality()}return gQ};   // die Automatik stellt nie mitten in der Runde um
 function laden(V){const q=guete(V),now=performance.now();if(vb)release();if(!ld||ld.V!==V||ld.q!==q)ld={V,q,u:0,w:0,g:null,ok:false,t0:now,z:0,zl:now};hook();if(ld.ok)return true;
  ld.z+=Math.min(100,now-ld.zl);ld.zl=now;   // nur gezeigte Zeit zaehlt: ein verdeckter Tab verbraucht die Geduld nicht
  if(NET.role==='none'&&!nur3(V)&&ld.z>GEDULD*(V.am==='ffa'?3:1)){console.warn('3D: Aufbau dauert zu lange, 2D-Bild');if(T){kill();spaet=true}ld=null;st=-1;A.ok=false;return false}
  if(st===1){ld.u=Math.max(ld.u,.1*(1-Math.exp(-(now-ld.t0)/1500)));return false}
  if(!ld.g)ld.g=bau(V,q);const L=ld,bud=not2&&!A.wartet()?4:BUD;do{const r=L.g.next();if(r.done){L.ok=true;L.u=1;return false}if(r.value<0){L.u=Math.max(L.u,L.w);break}L.u=Math.max(L.u,r.value)}while(performance.now()-now<bud);return false}

 // ---------------------------------------------------------- VORBAU (survival_einstieg.js, FILM ZUM REINSPRINGEN): die Karte einer Runde entsteht in kleinen Stuecken hinter dem Startbild, waehrend dort die Buehne laeuft.
 // Welt und Buehne teilen sich Szene und Licht: waehrend eines Stuecks haengen die Kinder der Welt in der Szene, danach wieder die der Buehne. Figuren baut der Vorbau nicht, die Helden des Films gehen mit in den Kampf.
 // vorbau(V,fest,ms): ein Stueck weiter, 0..1 (1 = fertig), -1 = geht nicht. fest = Netze des Kampfs, die die Buehne nur versteckt hat. uebernehmen(V): die fertige Welt gehoert ab jetzt der Runde V. Jede andere Runde wirft sie weg (laden)
 let vb=null;
 A.vorbau=(V,fest,ms=4)=>{const q=rq;if(st!==2||verl||vg||ld||A.on||!R||!scene3||!sh||sh.offen>0||K3D.quality()!==q)return-1;
  if(vb&&vb.ld.V!==V){vb=null;freeGrp(wgrp);freeGrp(pgrp);for(const g of[wgrp,pgrp])if(g)g.userData.mats.forEach(m=>m.dispose());wgrp=pgrp=null;wsig=psig=''}   // Startbild: andere Welt gewaehlt, die halbe Karte der alten geht weg
  if(!vb)vb={kids:scene3.children.filter(o=>o.isLight||o===sun.target||fest.includes(o)),bg:null,fog:scene3.fog,ld:{V,q,u:0,w:0,g:bau(V,q,true),ok:false,t0:0,z:0,zl:0}};
  const b=vb;if(b.ld.ok)return 1;const W0=Wv,s0=scene,S=scene3,k0=S.children,b0=S.background,f0=S.fog,t=performance.now();S.children=b.kids;S.background=b.bg;S.fog=b.fog;ld=b.ld;Wv=b.ld.V;scene='arena';let aus=false;
  try{do{const r=b.ld.g.next();if(r.done){b.ld.ok=true;b.ld.u=1;break}if(r.value<0)break;b.ld.u=Math.max(b.ld.u,r.value||0)}while(performance.now()-t<ms)}catch(e){console.warn('3D: Vorbau uebersprungen',e);aus=true}
  finally{b.kids=S.children;b.bg=S.background;b.fog=S.fog;S.children=k0;S.background=b0;S.fog=f0;ld=null;Wv=W0;scene=s0}
  if(aus){vb=null;freeGrp(wgrp);freeGrp(pgrp);wgrp=pgrp=null;return-1}return b.ld.ok?1:Math.min(.99,b.ld.u)};
 A.uebernehmen=V=>{if(!vb||!vb.ld.ok||A.on||vb.ld.q!==rq||sig(V,rq)!==wsig)return false;const b=vb,S=scene3;S.children=[...new Set([...b.kids,...S.children])];S.background=b.bg;S.fog=b.fog;ld=b.ld;ld.V=V;vb=null;gV=V;gQ=rq;LOOK.beleuchte(clamp(V.world|0,0,3),rq);hook();return true};

 // ---------------------------------------------------------- EINHAENGEN: drawArena von aussen umwickeln
 const draw2D=drawArena;
 drawArena=function(){const V=Wv;if(!V||!V.v3||V.flach){if(A.on||ld)release();return draw2D()}
  if(st===0)A.preload();if(spaet&&V.phase==='intro'&&V.pt<5){spaet=false;st=2;A.ok=true}
  if(st===-1||verl){if(A.on||ld)release();return draw2D()}   // ohne WebGL still im 2D-Bild weiter
  try{
   if(A.on&&wsig===sig(V,guete(V))&&rq===guete(V))return frame3(V);
   if(A.on){release()}
   const fertig=laden(V);if(st===-1)return drawArena();
   // Online wartet niemand: laeuft der Kampf schon, spielt man im 2D-Bild, bis der Aufbau fertig ist. Das dreht die Steuerung,
   // deshalb wird nach den ersten 5 Sekunden nur noch umgeschaltet, waehrend der eigene Held besiegt ist.
   // SHOWDOWN: dort dreht sich nichts (K3D.view ist 0) und man hat nur ein Leben, also gleich umschalten, wenn 3D fertig ist
   const kampf=V.phase!=='intro',me=V.P[mySlot()];if(kampf&&!ld.k0)ld.k0=performance.now();
   if(fertig&&(!kampf||V.am==='ffa'||performance.now()-ld.k0<5000||!me||me.down)){not2=false;const r=frame3(V);ld=null;return r}
   if(kampf){not2=true;return draw2D()}
   drawLade3D(V,ld.u,ACC[clamp(V.world|0,0,3)]);A.menue()}
  catch(e){console.error('3D-Darstellung abgebrochen',e);st=-1;A.ok=false;try{kill()}catch(e2){}return draw2D()}};
 // Ohne Netz wartet das Intro, solange nur das Ladebild zu sehen ist. Danach bleiben noch 1,5 Sekunden bis zum Kampf.
 const step0=stepArena;stepArena=function(){const V=Wv,h=V.v3&&!V.flach&&V.phase==='intro'&&NET.role==='none'&&st!==-1&&!A.on&&!A.lost;step0();if(h&&Wv===V&&V.phase==='intro'&&V.pt>40)V.pt=40};
 return A})();

// ---------------------------------------------------------- TESTHILFE (nur mit ?v3test=0..3)
// Startet jedes Match in 3D auf der genannten Karte, ohne den Weg ueber die Lobby.
{const tm=/[?&]v3test=(\d)/.exec(location.search);
 if(tm&&typeof startArena==='function'){const s0=startArena,qs=new URLSearchParams(location.search);
  startArena=function(cfg){const c={...cfg,v3:1,wd:clamp(+(qs.get('v3world')??tm[1])|0,0,3)};
   if(qs.get('v3team')==='1'&&c.tm)c.tm=c.tm.map(t=>1-t);
   return s0(c)}}}
// Lebensleiste der Monster (Survival, Chat SCHLIFF): Hoehe aus MT[m.t].h (klein tiefer, Kraken hoeher), dazu je Figur ein Faktor, wo die Figur flacher oder hoeher ist als ihr Trefferkoerper
const MHB={aal:.7,krabbe:.66,fisch:.9,ritter:1,kraken:1.05};
