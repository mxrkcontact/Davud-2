// Davud 3 - 3D-Darstellung fuer 3 gegen 3 (Three.js): Welt, Kamera, Figuren-Tafeln, Zielkegel, Lebensbalken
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
// Testhilfe: ?v3test=0|1 (Karte) schaltet ein Bot-Match auf 3D, optional &v3world=0..3 und &v3team=1 (Team Rot).
const A3D=(()=>{
 const SRC='https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
 const PITCH=52*Math.PI/180,SP=Math.sin(PITCH),CP=Math.cos(PITCH),FOV=26,ZOOM=.8,BOT=-70,LIFT=.8,MAXQ=320;
 const KS=135/Math.tan(FOV*Math.PI/360),DIST=KS/ZOOM;   // KS/Abstand = Bildschirm-Einheiten je Welt-Einheit
 const ACC=['#5fe8ff','#ff7a20','#bfefff','#9ae04a'],SUNC=['#e4f6ff','#ffd8b0','#f0f8ff','#e0f4d0'];
 const A={ok:false,on:false,ms:0,dt:0,prof:[0,0,0,0]};   // prof: Welt/Kamera, Atlas, Rendern, Anzeige+HUD (ms, geglaettet)
 let T=null,st=0,said=false,hooked=false,R=null,gl=null,rq=-1,scene3=null,cam3=null,sun=null,hemi=null,
  wgrp=null,wsig='',pgrp=null,psig='',decM=null,tex=null,texKey='',bbGeo=null,bbP,bbU,bbC,matBB=null,matSil=null,
  cone=null,coneP=null,lkey='',E=null,vw=0,RX=1,RZ=0,TX=0,TZ=1,fcx=0,fcy=0,fcz=0,camInit=false,lastT=0,erred=false,
  ld=null,verl=false,not2=false,spaet=false,sh=null,vg=null,vq=-1;   // ld = laufender Aufbau, verl = WebGL verloren, not2 = online im 2D-Bild, bis der Aufbau fertig ist, spaet = Three.js kam erst nach dem Aufgeben
 const YS=K3D.YS,LV=K3D.LV,PB=new WeakMap(),HDG=new Map();   // HDG: Blickrichtung je Figur

 // ---------------------------------------------------------- LADEN
 A.preload=function(){if(st!==0)return;hook();if(!K3D.webgl()){st=-1;return}st=1;let pr;
  try{pr=new Function('u','return import(u)')(SRC)}catch(e){st=-1;return}
  pr.then(m=>{T=m;if(st===-1)spaet=true;else{st=2;A.ok=true}},e=>{console.warn('3D: Three.js konnte nicht geladen werden',e);st=-1})};
 Object.defineProperty(A,'lost',{get:()=>verl||not2});   // true: gerade laeuft das 2D-Bild, auch die Steuerung ist dann nicht gedreht (K3D.view)
 A.state=()=>st;   // 0 noch nicht geladen, 1 laedt, 2 bereit, -1 fehlgeschlagen (dann laeuft das alte 2D-Bild)
 const hg=(x,y)=>x===x&&y===y?K3D.hAt(x,y):0,gz=e=>typeof e.z==='number'?e.z:hg(e.x,e.y);
 // Welt -> Bildschirm (Canvas-Einheiten des Spiels), s = Massstab an der Stelle
 function ts(x,y,z){const Z=y*YS,vz=-(E[2]*x+E[6]*z+E[10]*Z+E[14]);if(!(vz>1))return{x:-9999,y:-9999,s:0};const s=KS/vz;
  return{x:W/2+(E[0]*x+E[4]*z+E[8]*Z+E[12])*s,y:H/2-(E[1]*x+E[5]*z+E[9]*Z+E[13])*s,s}}
 const pj3=(x,y)=>ts(x,y,hg(x,y));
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
 function freeGrp(g){if(!g)return;scene3.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}

 // ---------------------------------------------------------- RENDERER
 function* mkR(q){gl=document.createElement('canvas');gl.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;touch-action:none;z-index:0;display:none;image-rendering:auto';
  document.body.insertBefore(gl,cv);
  R=new T.WebGLRenderer({canvas:gl,antialias:q>0,alpha:false,powerPreference:'high-performance'});rq=q;R.shadowMap.enabled=q>0;R.shadowMap.type=T.PCFShadowMap;yield;
  gl.addEventListener('webglcontextlost',e=>{e.preventDefault();verl=true});gl.addEventListener('webglcontextrestored',()=>{verl=false});
  scene3=new T.Scene();cam3=new T.PerspectiveCamera(FOV,16/9,40,2600);hemi=new T.HemisphereLight(0xffffff,0x202020,1);scene3.add(hemi);
  sun=new T.DirectionalLight(0xffffff,1);scene3.add(sun);scene3.add(sun.target);
  if(q>0){sun.castShadow=true;const s=sun.shadow;s.mapSize.set(2048,2048);s.camera.left=-560;s.camera.right=560;s.camera.top=520;s.camera.bottom=-520;s.camera.near=80;s.camera.far=1500;s.bias=-.0012;s.normalBias=1.2}
  decM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  // Bildtafeln: ein Netz fuer alle, Textur = Spiel-Canvas (Farben unveraendert, Alpha vormultipliziert)
  bbGeo=new T.BufferGeometry();bbP=new Float32Array(MAXQ*12);bbU=new Float32Array(MAXQ*8);bbC=new Float32Array(MAXQ*16);const ix=new Uint16Array(MAXQ*6);
  for(let i=0;i<MAXQ;i++){const o=i*4;ix.set([o,o+1,o+2,o,o+2,o+3],i*6)}
  const dy=(a,s)=>{const b=new T.BufferAttribute(a,s);b.setUsage(T.DynamicDrawUsage);return b};
  bbGeo.setAttribute('position',dy(bbP,3));bbGeo.setAttribute('uv',dy(bbU,2));bbGeo.setAttribute('tc',dy(bbC,4));bbGeo.setIndex(new T.BufferAttribute(ix,1));bbGeo.setDrawRange(0,0);
  const VS='attribute vec4 tc;varying vec2 vU;varying vec4 vC;void main(){vU=uv;vC=tc;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',U={map:{value:null},px:{value:new T.Vector2(.002,.004)}};
  const mo={uniforms:U,vertexShader:VS,transparent:true,premultipliedAlpha:true,depthWrite:false,side:T.DoubleSide};
  matBB=new T.ShaderMaterial(Object.assign({fragmentShader:'uniform sampler2D map;varying vec2 vU;void main(){vec4 t=texture2D(map,vU);if(t.a<.004)discard;gl_FragColor=t;}',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2},mo));
  // Umriss fuer verdeckte Helden: nur dort, wo die Tafel HINTER etwas liegt
  matSil=new T.ShaderMaterial(Object.assign({fragmentShader:'uniform sampler2D map;uniform vec2 px;varying vec2 vU;varying vec4 vC;void main(){if(vC.a<.5)discard;if(texture2D(map,vU).a<.5)discard;'+
   'float m=min(min(texture2D(map,vU+vec2(px.x,0.)).a,texture2D(map,vU-vec2(px.x,0.)).a),min(texture2D(map,vU+vec2(0.,px.y)).a,texture2D(map,vU-vec2(0.,px.y)).a));float o=m<.5?.95:.28;gl_FragColor=vec4(vC.rgb*o,o);}',depthFunc:T.GreaterDepth},mo));
  const bb=new T.Mesh(bbGeo,matBB),sil=new T.Mesh(bbGeo,matSil);bb.frustumCulled=sil.frustumCulled=false;bb.renderOrder=3;sil.renderOrder=4;scene3.add(bb);scene3.add(sil);
  // Zielkegel am Boden
  const NA=10,FR=[.12,.5,.88,1],AL=[.03,.12,.18,.6],cg=new T.BufferGeometry(),cc=[],ci=[];coneP=new Float32Array(FR.length*(NA+1)*3);
  for(let j=0;j<FR.length;j++)for(let i=0;i<=NA;i++)cc.push(1,1,1,AL[j]);
  for(let j=0;j<FR.length-1;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+NA+1;ci.push(a,b,b+1,a,b+1,a+1)}
  cg.setAttribute('position',dy(coneP,3));cg.setAttribute('color',new T.Float32BufferAttribute(cc,4));cg.setIndex(ci);
  cone=new T.Mesh(cg,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));
  cone.frustumCulled=false;cone.renderOrder=2;cone.userData={NA,FR};scene3.add(cone)}
 function kill(){release();if(sh){sh.weg.forEach(o=>o.dispose());sh=null}if(!R)return;zaun=null;[bbGeo,cone.geometry,matBB,matSil,cone.material,decM].forEach(o=>o.dispose());if(sun.shadow&&sun.shadow.map)sun.shadow.map.dispose();R.dispose();gl.remove();R=gl=scene3=null;lkey='';verl=false}
 // Aufraeumen beim Verlassen der Arena: Welt und Texturen freigeben, Canvas verstecken (der Renderer bleibt fuer das naechste Match)
 function release(){A.on=not2=false;ld=null;if(typeof H3D!=='undefined'&&scene3)H3D.release();if(gl)gl.style.display='none';cv.style.zIndex='';if(scene3){freeGrp(wgrp);freeGrp(pgrp)}if(wgrp)wgrp.userData.mats.forEach(m=>m.dispose());if(pgrp)pgrp.userData.mats.forEach(m=>m.dispose());wgrp=pgrp=null;
  if(tex){tex.dispose();tex=null;texKey=''}wsig=psig='';camInit=false;HDG.clear();E=null;lastT=0;if(R)R.renderLists.dispose()}
 function hook(){if(hooked||typeof draw!=='function')return;hooked=true;const d0=draw;draw=function(){if((A.on||ld)&&!(scene==='arena'&&Wv&&Wv.v3))release();else if(scene==='select'&&typeof sel!=='undefined'&&sel&&sel.gm==='arena'&&sel.v3)vorab();return d0()}}
 // WebGL-Canvas exakt unter den Spiel-Canvas legen
 function layout(q){const r=cv.getBoundingClientRect(),pr=q?Math.min(2,window.devicePixelRatio||1):1,k=r.left+','+r.top+','+r.width+','+r.height+','+pr+','+CW;if(k===lkey||r.width<2)return;lkey=k;
  const s=gl.style;s.left=r.left+'px';s.top=r.top+'px';s.width=r.width+'px';s.height=r.height+'px';R.setPixelRatio(pr);R.setSize(r.width,r.height,false);cam3.aspect=CW/H;cam3.updateProjectionMatrix()}

 // ---------------------------------------------------------- WELT (einmal je Karte/Welt/Grafik-Stufe)
 // Generator: gibt nach jedem Stueck ab, damit der Aufbau ueber mehrere Bilder laufen kann
 function* buildWorld(V,q){if(wgrp){freeGrp(wgrp);wgrp.userData.mats.forEach(m=>m.dispose());wgrp=null}
  const M=K3D.M,wd=clamp(V.world|0,0,3),P=AP[wd],nx=M.nx,ny=M.ny,CX=K3D.CX,CZ=K3D.CY*YS,WX=M.w,WZ=M.h*YS;
  const TC=[colL(P.t[0]),colL(P.t[1])],WC=colL(P.w),WD=colL(P.wd),TR=colL(P.tr),OUTC=colL(P.out),AC=colL(ACC[wd]),ABY=mixc(OUTC,AC,.1);
  const B=mkB(),G=mkB(),D=mkB(1),lvl=(cx,cy)=>cx<0||cy<0||cx>=nx||cy>=ny?null:M.lv[cy*nx+cx];
  const CL=mixc(WD,WC,.8),CLB=mixc(WD,WC,.25);
  // Boden je Stufe, Klippen an jeder Kante zu einer tieferen Nachbar-Zelle, Zierkante oben
  for(let cy=0;cy<ny;cy++){if(cy%4===3)yield;for(let cx=0;cx<nx;cx++){const k=cy*nx+cx,l=M.lv[k],h=l*LV,x0=cx*CX,x1=x0+CX,z0=cy*CZ,z1=z0+CZ;
   if(M.rp[k]<0){const t=(Math.floor(cx/4)+Math.floor(cy/5))&1;quad(B,[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],mul(mixc(TC[t],WC,l*.3),(.9+l*.26)*(.96+hs(cx,cy)*.08)))}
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
  // Feste Waende mit Sockel und Zierband
  for(const w of M.walls){const g=hg(w.x,w.y),x0=w.x-w.w/2,x1=w.x+w.w/2,z0=(w.y-w.h/2)*YS,z1=(w.y+w.h/2)*YS;box(B,x0,x1,g,g+w.ht,z0,z1,mul(WC,1.3),WC,mul(WC,.8));
   box(B,x0-2,x1+2,g,g+5,z0-2,z1+2,WD,mul(WD,.9));box(B,x0-1.5,x1+1.5,g+w.ht-8,g+w.ht-4,z0-1.5,z1+1.5,TR,TR);
   if(!q)quad(D,[x0-6,g+.5,z1+7],[x1+6,g+.5,z1+7],[x1+6,g+.5,z0-5],[x0-6,g+.5,z0-5],[0,0,0,.28])}
  // Niedrige Bruestung rund um die Insel, Eckpfosten
  const RT=6,RH=6,RC=mul(WC,1.1);
  for(let cx=0;cx<nx;cx++)for(const[cy,za,zb]of[[0,-RT,0],[ny-1,WZ,WZ+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,cx*CX,(cx+1)*CX,h-3,h+RH,za,zb,RC,WC)}
  for(let cy=0;cy<ny;cy++)for(const[cx,xa,xb]of[[0,-RT,0],[nx-1,WX,WX+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,xa,xb,h-3,h+RH,cy*CZ,(cy+1)*CZ,RC,WC)}
  for(const[cx,cy,x,z]of[[0,0,-RT,-RT],[nx-1,0,WX+RT,-RT],[0,ny-1,-RT,WZ+RT],[nx-1,ny-1,WX+RT,WZ+RT]]){const h=M.lv[cy*nx+cx]*LV;box(B,x-8,x+8,BOT,h+20,z-8,z+8,WC,WC,ABY);box(B,x-9.5,x+9.5,h+20,h+24,z-9.5,z+9.5,TR,TR);prism(G,x,z,h+24,h+34,4,0,4,AC,mixc(AC,[1,1,1],.5),.785)}
  yield;
  // Boden-Zeichen: Basen, FFA-Startpunkte, Heimplaetze der Prinzessinnen, Ei-Plaetze
  if(V.am!=='ffa')M.base.forEach((b,t)=>{const c=colL(TCOL[t]);ring(D,b.x,b.y,0,56,c,.16,36);ring(D,b.x,b.y,53.5,56,c,.95,36);ring(D,b.x,b.y,39,40.2,c,.8,36)});
  else M.ffa.forEach(([x,y],i)=>{const c=colL(FFAC[i]);ring(D,x,y,16.5,18.5,c,.9,24);ring(D,x,y,0,16.5,c,.12,24)});
  if(V.am==='ctp')M.prin.forEach(([x,y])=>{const c=colL('#ffb0d8');ring(D,x,y,0,14,c,.14,20);ring(D,x,y,13,14.6,c,.9,20)});
  for(const[x,y]of M.eggs){const c=colL('#b060ff');ring(D,x,y,0,15,c,.14,24);ring(D,x,y,15,17,c,.85,24);ring(D,x,y,22,22.8,TR,.6,24)}
  if(q){ring(D,M.w/2,M.h/2,64,66,TR,.4,40);ring(D,M.w/2,M.h/2,70,70.8,TR,.3,40)}
  // Umgebung im Abgrund: nur ausserhalb der Bruestung, zur Kamera hin niedrig gehalten
  const seed=(M.i*7+wd*13+3)|0;let rs=0;const rng=()=>hs(seed,++rs);
  for(let i=0,n=q?52:14;i<n;i++){const sd=i%4,t=rng(),off=46+rng()*230;let x,z;if(sd===0){x=-off;z=t*WZ}else if(sd===1){x=WX+off;z=t*WZ}else if(sd===2){x=t*(WX+360)-180;z=-off}else{x=t*(WX+360)-180;z=WZ+off}
   const top=Math.min(off*.42,-24+rng()*96),r=9+rng()*15,rot=rng()*6;
   if(wd===0){prism(B,x,z,BOT,top,r*.8,r*.72,7,ABY,mul(WC,1.15),rot,mul(WC,1.4));prism(B,x,z,top-7,top-3,r*.8,r*.8,7,TR,TR,rot);if(i%3===0)prism(G,x+r*1.3,z+r*.4,top-30,top-6,3.5,0,5,mul(AC,.5),AC,rot)}
   else if(wd===1){prism(B,x,z,BOT,top,r*1.3,r*.25,5,ABY,mul(WC,1.1),rot,WC);if(i%2===0)prism(G,x+r*.8,z+r*.5,BOT,BOT+8+rng()*14,r*.7,r*.2,5,mul(AC,.6),AC,rot)}
   else if(wd===2){prism(B,x,z,BOT,top+14,r,0,5,ABY,mixc(WC,[.85,.95,1],.6),rot);prism(G,x-r*.9,z+r*.6,BOT,top-10,r*.45,0,4,mul(AC,.25),mul(AC,.75),rot+1)}
   else{prism(B,x,z,BOT,top+20,r*.38,r*.14,5,ABY,mul(WD,1.5),rot,WD);box(B,x-r*.9,x+r*.2,top+2,top+5,z-1.5,z+1.5,mul(WD,1.4),mul(WD,1.2));box(B,x-1.5,x+1.5,top+10,top+13,z-r*.2,z+r*.8,mul(WD,1.4),mul(WD,1.2));if(i%3===0)prism(G,x+r,z-r,top-6,top+2,2.5,0,4,mul(AC,.5),AC,rot)}}
  yield;
  // Grund des Abgrunds
  const g=new T.Group(),lam=new T.MeshLambertMaterial({vertexColors:true}),bas=new T.MeshBasicMaterial({vertexColors:true}),aby=new T.MeshBasicMaterial({color:new T.Color(ABY[0],ABY[1],ABY[2])});
  const mB=mesh(B,lam),mG=mesh(G,bas),mD=mesh(D,decM),pl=new T.Mesh(new T.PlaneGeometry(9000,9000),aby);pl.rotation.x=-Math.PI/2;pl.position.set(WX/2,BOT,WZ/2);
  if(mB){mB.castShadow=mB.receiveShadow=q>0;g.add(mB)}if(mG)g.add(mG);if(mD){mD.renderOrder=1;g.add(mD)}g.add(pl);g.userData.mats=[lam,bas,aby];scene3.add(g);wgrp=g;
  const bg=new T.Color(ABY[0],ABY[1],ABY[2]);scene3.background=bg;scene3.fog=new T.Fog(bg,DIST+260,DIST+1150);
  {const hc=mixc([1,1,1],WC,.3);hemi.color.setRGB(hc[0],hc[1],hc[2])}hemi.groundColor.setRGB(OUTC[0]*3+.02,OUTC[1]*3+.02,OUTC[2]*3+.02);hemi.intensity=q?1.9:2.15;
  sun.color.set(SUNC[wd]);sun.intensity=q?2.7:2.3}
 // Kisten, zerstoerbare Mauern, Faesser: nur neu bauen, wenn sich ihr Zustand aendert
 function buildProps(V,q){if(pgrp){freeGrp(pgrp);pgrp.userData.mats.forEach(m=>m.dispose())}
  const P=AP[clamp(V.world|0,0,3)],B=mkB(),D=mkB(1),WH=[1,1,1],MC=mixc(colL(P.w),colL('#c8b890'),.42),blob=(x,g,z,r)=>{if(!q)for(let i=0;i<10;i++){const a0=i/10*6.2832,a1=(i+1)/10*6.2832;quad(D,[x,g+.5,z],[x+Math.cos(a1)*r,g+.5,z+Math.sin(a1)*r],[x+Math.cos(a0)*r,g+.5,z+Math.sin(a0)*r],[x+Math.cos(a0)*r,g+.5,z+Math.sin(a0)*r],[0,0,0,.3])}};
  for(const c of V.cr)if(c.hp>0){const g=hg(c.x,c.y),z=c.y*YS,lo=c.hp<c.maxhp*.5,fl=c.flash>0,tp=fl?WH:colL(lo?'#8a5a2a':'#b07a40'),sd=fl?WH:colL(lo?'#6a4018':'#8a5a2a'),fr=colL('#4a2c10');
   box(B,c.x-11,c.x+11,g,g+18,z-11,z+11,tp,sd,mul(sd,.8));box(B,c.x-11.7,c.x+11.7,g+15.4,g+18.3,z-11.7,z+11.7,fr,fr);box(B,c.x-11.7,c.x+11.7,g,g+2.6,z-11.7,z+11.7,fr,fr);blob(c.x+3,g,z+2,17)}
  for(const w of V.wl||[]){const g=hg(w.x,w.y),fr=w.hp/(w.maxhp||1),sg=w.hp<=0?0:fr>.66?3:fr>.33?2:1,x0=w.x-w.w/2,z0=(w.y-w.h/2)*YS,wx=w.w,wz=w.h*YS,ht=w.ht||26,id=w.id|0;
   if(!sg){for(let i=0;i<8;i++){const rx=x0+hs(id,i)*wx,rz=z0+hs(id+9,i)*wz,s=2+hs(id+5,i)*3.5;box(B,rx-s,rx+s,g,g+1.5+hs(i,id)*3.5,rz-s,rz+s,mul(MC,.7+hs(i,7)*.2),mul(MC,.55))}continue}
   const bx=Math.max(1,Math.round(wx/10)),bz=Math.max(1,Math.round(wz/10)),by=3,sx=wx/bx,sz=wz/bz,sy=ht/by;
   for(let iy=0;iy<by;iy++)for(let ix=0;ix<bx;ix++)for(let iz=0;iz<bz;iz++){const r=hs(ix*7+iy*31+id,iz*13+iy*5);
    if(sg===2?iy===by-1&&r<.5:sg===1?(iy===by-1?r<.9:iy===by-2&&r<.45):false)continue;
    const c=w.flash>0?WH:mul(MC,(.86+r*.26)*(sg===1?.8:sg===2?.9:1));box(B,x0+ix*sx+.4,x0+(ix+1)*sx-.4,g+iy*sy,g+(iy+1)*sy-.5,z0+iz*sz+.4,z0+(iz+1)*sz-.4,mul(c,1.18),c,mul(c,.8))}
   if(!q)quad(D,[x0-4,g+.5,z0+wz+5],[x0+wx+4,g+.5,z0+wz+5],[x0+wx+4,g+.5,z0-3],[x0-4,g+.5,z0-3],[0,0,0,.25])}
  for(const b of V.bar||[])if(b.hp>0){const g=hg(b.x,b.y),z=b.y*YS,fl=b.flash>0,c=fl?WH:colL('#7a4426'),m=colL('#2c2c34'),w=colL('#d03018');
   prism(B,b.x,z,g,g+20,8,7.2,8,mul(c,.8),c,.39,mul(c,.7));prism(B,b.x,z,g+3,g+5.5,8.7,8.6,8,m,m,.39);prism(B,b.x,z,g+14,g+16.5,8.3,8.2,8,m,m,.39);prism(B,b.x,z,g+8,g+11.5,8.6,8.5,8,w,w,.39);prism(B,b.x,z,g+20,g+20.8,3,2.6,6,colL('#ffb040'),colL('#ffb040'));blob(b.x+2,g,z+2,13)}
  const g=new T.Group(),lam=new T.MeshLambertMaterial({vertexColors:true}),mB=mesh(B,lam),mD=mesh(D,decM);if(mB){mB.castShadow=mB.receiveShadow=q>0;g.add(mB)}if(mD){mD.renderOrder=1;g.add(mD)}g.userData.mats=[lam];scene3.add(g);pgrp=g}
 function dyn(V,q,me){let s='';for(const c of V.cr){s+=c.hp>0?(c.hp<c.maxhp*.5?'b':'a')+(c.flash>0?'f':''):'0';if(c.flash>0)c.flash--}s+='|';
  for(const w of V.wl||[]){const fr=w.hp/(w.maxhp||1);s+=(w.hp<=0?0:fr>.66?3:fr>.33?2:1)+(w.flash>0?'f':'');if(w.flash>0)w.flash--}s+='|';
  for(const b of V.bar||[]){s+=b.hp>0?(b.flash>0?'f':'1'):'0';if(b.flash>0)b.flash--}
  if(s!==psig){psig=s;buildProps(V,q)}
  decM.opacity=.86+.14*Math.sin(tick*.08);
  // Zielkegel vor dem eigenen Helden
  const on=!!(me&&!me.down&&!me.gone&&V.phase!=='over');cone.visible=on;if(!on)return;
  const C=CHARS[me.ci],rr=Math.max(26,(C.reach||44)*((me.st&&me.st.range)||1)),aim=head('h'+me.slot,me).a,{NA,FR}=cone.userData,mz=gz(me);let o=0;
  for(let j=0;j<FR.length;j++)for(let i=0;i<=NA;i++){const a=aim+(i/NA-.5),x=me.x+Math.cos(a)*rr*FR[j],z=me.y*YS+Math.sin(a)*rr*FR[j];coneP[o++]=x;coneP[o++]=Math.max(mz-LV*.6,hg(x,z/YS))+1.2;coneP[o++]=z}
  cone.geometry.attributes.position.needsUpdate=true;cone.material.color.set(arCol(me))}

 // ---------------------------------------------------------- KAMERA
 // Blickrichtung: K3D.view liefert 1 Blau (schaut nach +x), -1 Rot (nach -x), 0 FFA. R = Bild-rechts, T = zur Kamera hin (Welt-X/Z).
 // m0/m1 = Abstand zum Kartenrand quer zum Bild bzw. davor/dahinter
 function setView(v){vw=v;[RX,RZ]=K3D.toWorld(v,1,0);[TX,TZ]=K3D.toWorld(v,0,1)}
 function camUpd(me,dt){const M=K3D.M;let tx=M.w/2,ty=M.h/2,tz=0;
  if(me&&isFinite(me.x+me.y)){const ax=TX>0?[120,105]:TX<0?[105,120]:[170,170],ay=TZ?[96,84]:[136,136];tx=clamp(me.x-TX*17,ax[0],M.w-ax[1]);ty=clamp(me.y-TZ*14,ay[0],M.h-ay[1]);tz=gz(me)||0}
  let k=camInit?1-Math.exp(-dt*.0077):1;if(Math.abs(tx-fcx)+Math.abs(ty-fcy)>460)k=1;fcx+=(tx-fcx)*k;fcy+=(ty-fcy)*k;fcz+=(tz-fcz)*(k===1?1:k*.6);camInit=true;
  let sx=0,sy=0;if(shake>0){sx=rnd(-shake,shake);sy=rnd(-shake,shake)*.7}
  const fx=fcx+sx,fy=fcz+sy,fz=fcy*YS;cam3.position.set(fx+TX*DIST*CP,fy+DIST*SP,fz+TZ*DIST*CP);cam3.lookAt(fx,fy,fz);cam3.updateMatrixWorld(true);E=cam3.matrixWorldInverse.elements;
  // Licht kommt immer von schraeg vorn links (aus Sicht der Kamera); Schattenkarte folgt dem Blickpunkt in festen Schritten
  const gx=Math.round(fcx/16)*16,gzz=Math.round(fz/16)*16;sun.target.position.set(gx,0,gzz);sun.target.updateMatrixWorld();sun.position.set(gx-RX*330+TX*250,620,gzz-RZ*330+TZ*250)}
 // Blickwinkel einer Figur in der Welt (a) und links/rechts im Bild (s): im Angriff die Zielrichtung, sonst die Laufrichtung
 function head(key,e){let h=HDG.get(key);if(!h){h={x:e.x,y:e.y,a:e.f>0?0:Math.PI,s:0,t:-1};HDG.set(key,h)}if(h.t===tick)return h;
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
  if(V.mi){const m=V.mi,q=MITTE.R+6;add('proj',m,q,q,q*.55+2,q*.55+2,()=>MITTE.boden(m),{flat:true});add('proj',m,26,26,82,4,()=>MITTE.hoch(m))}   // Kraftfeld in der Mitte
  for(const p of V.proj){const t=p.t;
   if(t.startsWith('u_')){const b=AU.box(p),F=b.f*.55+4;if(b.f)add('proj',p,b.f+4,b.f+4,F,F,()=>AU.boden(p),{flat:true});if(!b.h)continue;PC[t]=b.h}
   if(AGROUND.includes(t)&&!(t==='slam'&&p.age>=40)){const r=p.r||(t==='sanct'?54:t==='thorns'?52:60),c=t==='trap'?[16,16,10,10]:t==='slam'?[38,38,22,22]:t==='sanct'?[r+6,r+6,Math.max(r*.55+6,66),r*.55+6]:t==='thorns'?[r+8,r+8,r*.55+18,r*.55+8]:[r+4,r+4,r*.55+4,r*.55+4];
    add('proj',p,c[0],c[1],c[2],c[3],()=>drawWProj(p),{flat:true})}
   else{const c=t==='slam'?[82,82,100,22]:PC[t]||[24,24,44,8];add('proj',p,c[0],c[1],c[2],c[3],()=>{const vx=p.vx,vy=p.vy,fv=vw!==0&&typeof vy==='number'&&typeof vx==='number',o=p.o;if(fv){const q=K3D.toView(vw,vx,vy*YS);p.vx=q[0];p.vy=q[1]*.8}if(t==='hook')p.o=-1;try{drawWProj(p)}finally{if(fv){p.vx=vx;p.vy=vy}if(t==='hook')p.o=o}})}}
  for(const p of V.P)if(p&&!p.gone){const C=lookC(p.ci,p.evo),sc=(C.scale||1)*.82,hw=34+24*sc+(C.wings?14:0),fr=!!me&&(p===me||(V.am!=='ffa'&&p.team===me.team)),al=p.invis>0?(fr?.5:.15):1;
   const it=add('hero',p,hw,hw,26+62*sc,18,faced('h'+p.slot,p,drawWPlayer),{al,fr,sil:al<.3?null:hexRGB(arCol(p)),hh:50*(C.scale||1)*.82})
   if(h3&&it){const t=h3.hero(p,p.x,it.z,p.y*YS,head('h'+p.slot,p).a,al,arCol(p));if(t){it.fig=true;it.hh=t*CP+2}}
   if(it&&al===1&&MITTE.an(p)){add('proj',p,20,20,12,12,()=>MITTE.ring(p),{flat:true});add('proj',p,22,22,48,4,()=>MITTE.pfeile(p))}}
  let ai=0;for(const a of V.al){const key='a'+(a.id!=null?a.id:a.kind+(a.o??'')+'_'+ai++);a.kind==='comp'?add('al',a,28,28,46,8,faced(key,a,drawComp)):add('al',a,a.kind==='giant'?44:32,a.kind==='giant'?44:32,a.kind==='giant'?92:66,10,faced(key,a,drawAlly))}
  for(const t of V.tw)add('tw',t,28,28,84,10,()=>{drawTowerHL(t);drawTower(t);drawTowerBlink(t)});
  for(const k of V.pk)add('pk',k,26,26,42,8,()=>drawPickup(k));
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
 function fill(L){let n=0;const Z0=[0,0,0,0],dep=i=>i.x*TX+i.y*YS*TZ;
  const put=(x0,y0,z0,x1,y1,z1,x2,y2,z2,x3,y3,z3,u0,v0,u1,v1,u2,v2,u3,v3,c)=>{if(n>=MAXQ)return;const p=n*12,u=n*8,k=n*16;
   bbP[p]=x0;bbP[p+1]=y0;bbP[p+2]=z0;bbP[p+3]=x1;bbP[p+4]=y1;bbP[p+5]=z1;bbP[p+6]=x2;bbP[p+7]=y2;bbP[p+8]=z2;bbP[p+9]=x3;bbP[p+10]=y3;bbP[p+11]=z3;
   bbU[u]=u0;bbU[u+1]=v0;bbU[u+2]=u1;bbU[u+3]=v1;bbU[u+4]=u2;bbU[u+5]=v2;bbU[u+6]=u3;bbU[u+7]=v3;for(let i=0;i<4;i++){bbC[k+i*4]=c[0];bbC[k+i*4+1]=c[1];bbC[k+i*4+2]=c[2];bbC[k+i*4+3]=c[3]}n++};
  const ord=L.filter(i=>!i.skip).sort((a,b)=>a.flat!==b.flat?(a.flat?-1:1):dep(a)-dep(b));
  for(const it of ord){const u0=it.ax/CW,u1=(it.ax+it.cw)/CW,vT=1-it.ay/H,vA=1-(it.ay+it.t*it.kk)/H,vB=1-(it.ay+it.ch)/H,X0=it.x-it.l,X1=it.x+it.r,Zw=it.y*YS,ax=it.x-RX*it.l,az=Zw-RZ*it.l,bx=it.x+RX*it.r,bz=Zw+RZ*it.r,Y=it.z+LIFT,c=it.sil?[it.sil[0],it.sil[1],it.sil[2],1]:Z0;
   if(it.flat){const zt=Zw-it.t/.55,zb=Zw+it.b/.55;put(X0,Y,zb,X1,Y,zb,X1,Y,zt,X0,Y,zt,u0,vB,u1,vB,u1,vT,u0,vT,Z0)}
   else{const Yt=Y+it.t/CP;put(ax,Y,az,bx,Y,bz,bx,Yt,bz,ax,Yt,az,u0,vA,u1,vA,u1,vT,u0,vT,c);   // aufrecht (gestreckt, damit die Figur trotz Neigung ihre Form behaelt)
    const fl=it.b/SP,ux=TX*fl,uz=TZ*fl;put(ax+ux,Y,az+uz,bx+ux,Y,bz+uz,bx,Y,bz,ax,Y,az,u0,vB,u1,vB,u1,vA,u0,vA,Z0)}}                                     // Fussteil (Schatten, Ring) flach zur Kamera
  bbGeo.setDrawRange(0,n*6);const at=bbGeo.attributes;at.position.needsUpdate=at.uv.needsUpdate=at.tc.needsUpdate=true}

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
 function hpBar(x,y,w,h,p,c,me){const fr=clamp(p.hp/p.maxhp,0,1),x0=x-w/2;ctx.fillStyle='#000';ctx.fillRect(x0-1,y-1,w+2,h+2);ctx.fillStyle='#2a0808';ctx.fillRect(x0,y,w,h);ctx.fillStyle=c;ctx.fillRect(x0,y,w*fr,h);
  ctx.fillStyle='rgba(255,255,255,.32)';ctx.fillRect(x0,y,w*fr,1);const sg=p.maxhp>600?100:p.maxhp>280?50:25;ctx.fillStyle='rgba(0,0,0,.85)';for(let v=sg;v<p.maxhp-1;v+=sg)ctx.fillRect(x0+w*v/p.maxhp-.3,y,.6,h);
  if(me||p.shield>0){ctx.strokeStyle=p.shield>0?'#ffe080':'#fff';ctx.lineWidth=.8;ctx.strokeRect(x0-1.6,y-1.6,w+3.2,h+3.2)}}
 function overlay(V,me,L){const pj0=pj,wp0=withP;pj=pj3;withP=wp3;
  try{
   // Funken: waagerechter Flug bleibt waagerecht im Bild, die Hoehe steckt im Spiel in y
   for(const p of parts){let b=PB.get(p);if(!b){b={x:p.x,g:p.gy<900?p.gy:anch(p.x,p.y,0)};PB.set(p,b)}const S=pj3(b.x,b.g),up=b.g-p.y;S.x+=(p.x-b.x)*S.s;
    if(!S.s)continue;const z=Math.max(1,p.s*S.s);ctx.fillStyle=p.c;ctx.fillRect(S.x,S.y-up*S.s,z,z)}
   for(const p of V.proj){if(p.t==='shell'&&p.r){const k=p.r-p.age,S=pj3(p.x+p.vx*k,p.y+p.vy*k);if(S.s){const r=(36*(1-p.age/p.r)+4)*S.s;ctx.save();ctx.globalAlpha=.65;ctx.strokeStyle='#ff8a30';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(S.x,S.y,r,r*SP,0,0,7);ctx.stroke();ctx.restore()}}
    else if(p.t==='hook'){const o=V.P[p.o];if(o){const a=ts(o.x,o.y,gz(o)),b=ts(p.x,p.y,gz(p));if(a.s&&b.s)for(let i=1;i<9;i++){const u=i/9,ay=a.y-24*a.s,by=b.y-16*b.s;circ(ctx,a.x+(b.x-a.x)*u,ay+(by-ay)*u,1.4*b.s,i%2?'#a0a0a8':'#d0d0d8')}}}}
   for(const p of V.P)if(p&&!p.gone&&!p.down&&(p.drain||p.dr)){const tx=p.drain?p.drx:p.dr[0],ty=p.drain?p.dry:p.dr[1],a=ts(p.x,p.y,gz(p)),b=pj3(tx,ty+20);if(!a.s||!b.s)continue;
    ctx.save();if(sim(p.x+p.f*6,p.y-30,tx,ty,a.x+head('h'+p.slot,p).s*6*a.s,a.y-30*a.s,b.x,b.y-20*b.s))drawDrain(p);ctx.restore()}
   arFX();
   for(const it of L)if(!it.skip&&it.tx.length){const S=it.S;ctx.save();ctx.translate(S.x,S.y);ctx.scale(S.s,S.s);if(it.al<1)ctx.globalAlpha=it.al;for(const t of it.tx)txt(t[0],t[1],t[2],t[3],t[4],t[5],t[6]);ctx.restore()}
   // Aura der 3D-Figuren (bei Tafeln steckt sie in der Zeichnung)
   for(const it of L)if(it.fig&&it.k==='hero'&&!it.e.down&&vis(it.e,'aura')>0){const S=it.S;ctx.save();ctx.translate(S.x,S.y);ctx.scale(S.s,S.s);ctx.translate(-it.x,-it.y);drawAura(it.e);ctx.restore()}
   // Namen und segmentierte Lebensbalken ueber allen Koepfen, der eigene hervorgehoben
   for(const it of L)if(it.k==='hero'){const p=it.e,S=it.S,mine=p===me,c=arCol(p),k=clamp(S.s,.8,1.25),top=S.y-(p.down?24:it.hh+12)*S.s;
    ctx.save();ctx.globalAlpha=it.al*(p.down?.6:1);ctx.translate(S.x,top);ctx.scale(k,k);
    if(!p.down)hpBar(0,0,mine?36:28,mine?5:4,p,mine&&p.hp/p.maxhp<=.35?'#e03040':c,mine);
    txt(arName(p)+' L'+(p.lvl||1),0,-11,8,mine?'#ffffff':c,'center');
    if(p.sr>=3&&!p.down)AU.schild(AU.dx(p),-7,p.sr);if(MITTE.an(p))MITTE.zeichen(-AU.dx(p),-8);
    if(mine&&!p.down){const b=Math.sin(tick*.15)*1.5;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-4,-19+b);ctx.lineTo(4,-19+b);ctx.lineTo(0,-14+b);ctx.closePath();ctx.fill()}
    ctx.restore()}}
  finally{pj=pj0;withP=wp0}}

 // ---------------------------------------------------------- EIN 3D-BILD
 // probe = Probelauf waehrend des Ladens: alles wird gerechnet und hochgeladen, aber nichts gezeigt
 function frame3(V,probe){const t0=performance.now(),dt=lastT?Math.min(100,t0-lastT):16.7;lastT=t0;
  const q=rq;
  layout(q);const ms=mySlot(),me=V.P[ms];setView(K3D.view(V,ms));camUpd(me,dt);dyn(V,q,me);
  const t1=performance.now(),L=collect(V,me),L2=L.filter(i=>!i.fig);pack(L2);atlas(L2);fill(L2);const t2=performance.now();
  const hd=typeof HD!=='undefined'&&HD.on,tk=cv.width+'x'+cv.height+(hd?'h':'p');
  if(tk!==texKey){if(tex)tex.dispose();tex=new T.CanvasTexture(cv);tex.generateMipmaps=false;tex.minFilter=tex.magFilter=hd?T.LinearFilter:T.NearestFilter;tex.premultiplyAlpha=true;texKey=tk;matBB.uniforms.map.value=tex}
  matBB.uniforms.px.value.set(1.3/CW,1.3/H);tex.needsUpdate=true;R.render(scene3,cam3);const t3=performance.now();
  // Atlas ist hochgeladen: Spiel-Canvas leeren, dann Effekte, Anzeige und HUD obenauf
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.restore();
  overlay(V,me,L);
  if(probe)return;
  if(!A.on){A.on=true;not2=false;gl.style.display='block';cv.style.zIndex='1'}
  arenaHUD();const t4=performance.now(),PR=A.prof;PR[0]+=(t1-t0-PR[0])*.05;PR[1]+=(t2-t1-PR[1])*.05;PR[2]+=(t3-t2-PR[2])*.05;PR[3]+=(t4-t3-PR[3])*.05;A.ms+=(t4-t0-A.ms)*.05;A.dt+=(dt-A.dt)*.05}
 A.info=()=>R?{ms:+A.ms.toFixed(2),dt:+A.dt.toFixed(2),prof:A.prof.map(v=>+v.toFixed(2)),calls:R.info.render.calls,tris:R.info.render.triangles,geo:R.info.memory.geometries,tex:R.info.memory.textures,q:rq}:null;

 // ---------------------------------------------------------- AUFBAU IN STUECKEN UND LADEBILD
 // Der Aufbau ist ein Generator: je Bild laufen so viele Stuecke, wie in BUD Millisekunden passen, darueber liegt das Ladebild.
 // yield -1 = auf die Grafikkarte warten (in diesem Bild nichts weiter tun), yield 0..1 = Fortschritt
 const BUD=7,GEDULD=15000,sig=(V,q)=>[V.map3d|0,V.world|0,q,V.am].join();
 // sh = Shader-Vorrat {offen, weg}: die Stellvertreter bleiben bis kill() liegen, damit fertige Shader auch fuers naechste Match da sind
 function* shader(q,pr){const Z=sh={offen:0,weg:[],nach:90},dep=Z.weg,seen=new Set(),B0=mkB(),D0=mkB(1),ab=()=>{Z.offen--},vor=o=>{Z.offen++;R.compileAsync(o,cam3,scene3).then(ab,ab)},all=[];
  if(!scene3.fog)scene3.fog=new T.Fog(0,DIST+260,DIST+1150);   // gehoert zu den Shader-Einstellungen; die Farbe setzt buildWorld
  quad(B0,[0,0,0],[1,0,0],[1,1,0],[0,1,0],[1,1,1]);quad(D0,[0,0,0],[1,0,0],[1,1,0],[0,1,0],[1,1,1,1]);
  for(const m of[new T.MeshLambertMaterial({vertexColors:true}),new T.MeshBasicMaterial({vertexColors:true}),new T.MeshBasicMaterial()]){const o=mesh(B0,m);all.push(o);dep.push(m,o.geometry)}   // Stellvertreter fuer die Welt
  const welt=all[0],D1=mesh(D0,decM);dep.push(D1.geometry);scene3.traverse(o=>{if(o.isMesh)all.push(o)});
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
  try{if(!vg){vq=q;vg=(function*(){if(R&&rq!==q)kill0();if(!R)yield* mkR(q);yield;let pr=[];if(typeof H3D!=='undefined'&&H3D.on&&H3D.vor){yield* H3D.vor(T,scene3,q,{P:[{slot:0,ci:0,evo:[]}],prin:[]});pr=H3D.proben}yield* shader(q,pr)})()}
   const t=performance.now();do{if(vg.next().done){vg=null;break}}while(performance.now()-t<4)}catch(e){console.warn('3D: Vorbereitung uebersprungen',e);vg=null;try{kill()}catch(e2){}sh=null;vq=-2;st=2}}
 function* bau(V,q){const stueck=function*(g,a,b,n){let i=0;for(const _ of g)yield a+(b-a)*Math.min(1,++i/n)};if(vg){vg=null;sh=null}
  if(R&&rq!==q)kill0();if(!R)yield* stueck(mkR(q),.1,.16,1);yield .16;
  if(!K3D.M||K3D.M.i!==(V.map3d|0))K3D.use(V.map3d|0);
  // 1) Figuren bauen und alle Shader im Hintergrund uebersetzen lassen (faellt weg, wenn es in der Auswahl schon lief), waehrenddessen entsteht 2) die Welt
  const h3=typeof H3D!=='undefined'&&H3D.on&&H3D.vor?H3D:null;if(h3)yield* stueck(h3.vor(T,scene3,q,V),.16,.35,V.P.length+V.prin.length);
  const pr=h3?h3.proben:[];if(!sh)yield* stueck(shader(q,pr),.35,.4,18);
  yield* stueck(buildWorld(V,q),.4,.65,15);wsig=sig(V,q);psig='';camInit=false;yield .65;
  layout(q);const ms=mySlot();setView(K3D.view(V,ms));camUpd(V.P[ms],16);dyn(V,q,V.P[ms]);yield .7;
  const warm=[],neu=[],alt=[],da=new Set();scene3.traverse(o=>{if(o.isMesh)warm.push(o)});for(const o of warm.concat(pr)){const k=o.material.uuid;(da.has(k)?alt:neu).push(o);da.add(k)}
  const n0=sh.offen||1,t0=performance.now();while(sh.offen>0&&performance.now()-t0<5000){ld.w=.7+.1*(1-sh.offen/n0);anstoss();yield -1}
  // Probelaeufe: jedes Netz einmal einzeln in den unsichtbaren Canvas zeichnen (laedt Formen hoch, legt die Schattenkarte an).
  // Netze mit neuem Shader bekommen je ein eigenes Bild, die uebrigen laufen im Zeitfenster
  const vis0=new Map(warm.map(o=>[o,o.visible])),N=neu.length;let i=0;
  for(const o of neu.concat(alt)){const p=pr.includes(o);if(p)scene3.add(o);for(const w of warm)w.visible=w===o;try{R.render(scene3,cam3)}finally{for(const w of warm)w.visible=vis0.get(w);if(p)scene3.remove(o)}
   i++;ld.w=.8+.15*i/(N+alt.length);yield i<=N?-1:ld.w}
  frame3(V,true);ld.w=.98;yield -1;camInit=false}
 function kill0(){const l=ld;kill();ld=l}   // Grafik-Stufe gewechselt: Renderer neu, der Aufbau laeuft weiter
 // Ladebild: Kartenname, Grundriss, der sich mit dem Fortschritt fuellt, und Balken
 let gr=null,grK='';
 function grundriss(V){const M=K3D.M&&K3D.M.i===(V.map3d|0)?K3D.M:K3D.use(V.map3d|0),P=AP[clamp(V.world|0,0,3)],k=M.id+V.world;if(k===grK)return gr;grK=k;gr=document.createElement('canvas');gr.width=M.nx*6;gr.height=M.ny*6;const c=gr.getContext('2d');
  for(let y=0;y<M.ny;y++)for(let x=0;x<M.nx;x++){const i=y*M.nx+x,l=M.lv[i],rp=M.rp[i],h=(x,y)=>x<0||y<0||x>=M.nx||y>=M.ny?-1:M.lv[y*M.nx+x];c.fillStyle=M.sol[i]?shade(P.w,.35):rp>=0?((M.ramps[rp].dir==='e'||M.ramps[rp].dir==='w'?x:y)%2?P.tr:shade(P.tr,-.3)):shade(P.t[(x>>2)+(y>>2)&1],l*.16-.04);c.fillRect(x*6,y*6,6,6);
   if(rp<0&&h(x,y+1)<l){c.fillStyle=P.wd;c.fillRect(x*6,y*6+4,6,2)}if(rp<0&&h(x,y-1)<l){c.fillStyle=shade(P.w,.2);c.fillRect(x*6,y*6,6,1)}}
  return gr}
 function ladebild(V,u){const P=AP[clamp(V.world|0,0,3)],MP=K3D.MAPS[V.map3d|0]||K3D.MAPS[0],g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,P.out);g.addColorStop(1,'#02060c');ctx.fillStyle=P.out;ctx.fillRect(-OX,0,CW,H);ctx.fillStyle=g;ctx.fillRect(-OX,0,CW,H);
  txt(MP.n,W/2,30,16,'#f0d080','center','#3a2a00');txt(MP.d,W/2,52,8,'#bfe0ea','center');
  const G=grundriss(V),w=168,h=w*G.height/G.width,x=W/2-w/2,y=70,f=Math.round(G.height*u)/G.height;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-4,y-4,w+8,h+8);ctx.save();ctx.globalAlpha=.16;ctx.drawImage(G,x,y,w,h);ctx.globalAlpha=1;
  if(f>0){ctx.drawImage(G,0,G.height*(1-f),G.width,G.height*f,x,y+h*(1-f),w,h*f);if(f<1){ctx.fillStyle=ACC[clamp(V.world|0,0,3)];ctx.fillRect(x-4,y+h*(1-f)-.5,w+8,1)}}ctx.restore();
  const by=y+h+14;ctx.fillStyle='#000';ctx.fillRect(x-1,by-1,w+2,7);ctx.fillStyle='#12303c';ctx.fillRect(x,by,w,5);ctx.fillStyle='#f0d080';ctx.fillRect(x,by,w*u,5);txt('KARTE WIRD AUFGEBAUT '+Math.round(u*100)+'%',W/2,by+11,8,'#fff','center');
  if(typeof drawExit==='function')drawExit()}
 // Einen Schritt weiterbauen. true = fertig, das naechste Bild darf gezeigt werden
 function laden(V){const q=K3D.quality(),now=performance.now();if(!ld||ld.V!==V||ld.q!==q)ld={V,q,u:0,w:0,g:null,ok:false,t0:now,z:0,zl:now};hook();if(ld.ok)return true;
  ld.z+=Math.min(100,now-ld.zl);ld.zl=now;   // nur gezeigte Zeit zaehlt: ein verdeckter Tab verbraucht die Geduld nicht
  if(NET.role==='none'&&ld.z>GEDULD){console.warn('3D: Aufbau dauert zu lange, 2D-Bild');if(T){kill();spaet=true}ld=null;st=-1;A.ok=false;return false}
  if(st===1){ld.u=Math.max(ld.u,.1*(1-Math.exp(-(now-ld.t0)/1500)));return false}
  if(!ld.g)ld.g=bau(V,q);const L=ld,bud=not2?4:BUD;do{const r=L.g.next();if(r.done){L.ok=true;L.u=1;return false}if(r.value<0){L.u=Math.max(L.u,L.w);break}L.u=Math.max(L.u,r.value)}while(performance.now()-now<bud);return false}

 // ---------------------------------------------------------- EINHAENGEN: drawArena von aussen umwickeln
 const draw2D=drawArena;
 drawArena=function(){const V=Wv;if(!V||!V.v3){if(A.on||ld)release();return draw2D()}
  if(st===0)A.preload();if(spaet&&V.phase==='intro'&&V.pt<5){spaet=false;st=2;A.ok=true}
  if(st===-1||verl){if(A.on||ld)release();if(st===-1&&!said){said=true;if(typeof say==='function')say('3D NICHT VERFUEGBAR')}return draw2D()}
  try{
   if(A.on&&wsig===sig(V,K3D.quality())&&rq===K3D.quality())return frame3(V);
   if(A.on){release()}
   const fertig=laden(V);if(st===-1)return drawArena();
   // Online wartet niemand: laeuft der Kampf schon, spielt man im 2D-Bild, bis der Aufbau fertig ist. Das dreht die Steuerung,
   // deshalb wird nach den ersten 5 Sekunden nur noch umgeschaltet, waehrend der eigene Held besiegt ist.
   const kampf=V.phase!=='intro',me=V.P[mySlot()];if(kampf&&!ld.k0)ld.k0=performance.now();
   if(fertig&&(!kampf||performance.now()-ld.k0<5000||!me||me.down)){not2=false;const r=frame3(V);ld=null;return r}
   if(kampf){not2=true;return draw2D()}
   ladebild(V,ld.u)}
  catch(e){console.error('3D-Darstellung abgebrochen',e);st=-1;A.ok=false;try{kill()}catch(e2){}return draw2D()}};
 // Ohne Netz wartet das Intro, solange nur das Ladebild zu sehen ist. Danach bleiben noch 1,5 Sekunden bis zum Kampf.
 const step0=stepArena;stepArena=function(){const V=Wv,h=V.v3&&V.phase==='intro'&&NET.role==='none'&&st!==-1&&!A.on&&!A.lost;step0();if(h&&Wv===V&&V.phase==='intro'&&V.pt>40)V.pt=40};
 return A})();

// ---------------------------------------------------------- TESTHILFE (nur mit ?v3test=0 oder ?v3test=1)
// Startet jedes Match in 3D auf der genannten Karte, ohne den Weg ueber die Lobby.
{const tm=/[?&]v3test=(\d)/.exec(location.search);
 if(tm&&typeof startArena==='function'){const s0=startArena,qs=new URLSearchParams(location.search);
  startArena=function(cfg){const c={...cfg,v3:1,mp:+tm[1]};
   if(qs.get('v3world')!=null)c.wd=clamp(+qs.get('v3world')|0,0,3);
   if(qs.get('v3team')==='1'&&c.tm)c.tm=c.tm.map(t=>1-t);
   return s0(c)}}}
