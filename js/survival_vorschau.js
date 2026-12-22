// Fallen Thrones - SURVIVAL: VORSCHAU fuer das Ausbau-Fenster (survival_upgrade.js). Freigestellte Fotos der echten 3D-Modelle: Bauten (bauten3d.js) in jeder Form und Truppen (truppen3d.js, truppen3d_end.js).
// Nur Bild, nie Spielregel. Gleiches Verfahren wie das Portraet in arena_wucht.js: zwei Aufnahmen vor Schwarz und Weiss ergeben die Deckung. Gemalt wird, kurz bevor das richtige Kampfbild kommt, zu sehen ist davon nichts.
// BAUFOTO.bau(ty,lv,o,w1,w2) und BAUFOTO.truppe(art,o) geben sofort das fertige Bild (Canvas, eng beschnitten) oder null und merken den Wunsch vor. Hoechstens ein Foto alle drei Kampfbilder, damit nichts haengt.
// =====================================================================================
const BAUFOTO=(()=>{
 const FO=new Map(),WU=[],PX=340,MAX=64;let cam=null,fehl=0,warte=0,OF=null;
 const an=()=>typeof A3D!=='undefined'&&A3D.on&&typeof H3D!=='undefined'&&H3D.on&&typeof SURV!=='undefined'&&SURV.an()&&!!cv.style;
 const hol=(k,q)=>{const c=FO.get(k);if(c||FO.has(k))return c;if(fehl<3&&!WU.some(w=>w.k===k)){q.k=k;WU.push(q);if(WU.length>8)WU.shift()}return null};
 const bau=(ty,lv,o,w1='',w2='')=>hol([ty,lv,o,w1,w2,BAU3D.stil()].join('|'),{ty,lv,o,w1,w2});
 const truppe=(art,o)=>hol('t|'+art+'|'+o,{art,o});
 // Figur auf die leere Buehne stellen: eigene kleine Welt, damit nichts vom Kampf mitkommt. Rueckgabe Hoehe oder 0
 function figur(L,q){const V=Wv,hA=K3D.hAt,D=KLAR3.duenn,p={slot:q.o,team:0,x:0,y:0,hp:1,maxhp:1,st:{},it:{},act:'idle',at:0};let top=0;
  const a={kind:TRUPPEN.W[q.art].fig,art:q.art,trp:1,knecht:1,o:-1,bes:q.o,act:'idle',at:20,x:0,y:0,z:0,f:1,aim:0,hp:1,maxhp:1,flash:0,vx:0,vy:0};
  try{Wv={arena:true,phase:'fight',am:'tdm',win:0,P:V.P.map(()=>p),prin:[],M:[],proj:[],al:[],world:V.world,frame:0};K3D.hAt=()=>0;KLAR3.duenn=()=>.8;for(let i=0;i<2;i++){H3D.begin(L.T,L.scene,L.q);top=H3D.ally(a,'foto',0,0,0,.95,null,1)}}
  finally{Wv=V;K3D.hAt=hA;KLAR3.duenn=D}
  return top>1?top:0}
 // Bild auf das beschneiden, was wirklich zu sehen ist
 function eng(D,w,h){const d=D.data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(w-1,x1+2);y1=Math.min(h-1,y1+2);const r=document.createElement('canvas');r.width=x1-x0+1;r.height=y1-y0+1;r.getContext('2d').putImageData(D,-x0,-y0);return r}
 function knips(q){const L=A3D.leihe(true);if(!L)return false;if(FO.size>=MAX)FO.clear();FO.set(q.k,null);
  const{T,R,scene:S,sun}=L,g=R.getContext(),pr=R.getPixelRatio(),sz=R.getSize(new T.Vector2()),w=Math.floor(Math.min(PX,sz.x*pr,sz.y*pr)),h=w,bg=S.background,fn=S.fog&&S.fog.near,ff=S.fog&&S.fog.far,au=R.shadowMap.autoUpdate,sp=sun.position.clone(),sz0=sun.target.position.clone(),
   da=S.children.filter(o=>o.visible&&!o.isLight&&o!==sun.target);let G=null;
  try{for(const o of da)o.visible=false;let hh,rr,hoch;
   if(q.art){const t=figur(L,q);if(!t)return false;hh=t*.5;rr=t*.86;hoch=.16}
   else{G=BAU3D.modell(q);if(!G)return false;S.add(G);G.updateMatrixWorld(true);const B=new T.Box3().setFromObject(G);hh=(B.max.y+B.min.y)/2;rr=Math.hypot(B.max.y-B.min.y,Math.max(B.max.x-B.min.x,B.max.z-B.min.z))*.54;hoch=.36}
   if(!cam)cam=new T.PerspectiveCamera(22,1,5,3000);const d=rr/Math.tan(11*Math.PI/180);cam.position.set(0,hh+Math.sin(hoch)*d,Math.cos(hoch)*d);cam.lookAt(0,hh,0);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
   sun.position.set(130,260,190);sun.target.position.set(0,10,-40);sun.target.updateMatrixWorld();R.shadowMap.autoUpdate=false;if(S.fog){S.fog.near=5e4;S.fog.far=6e4}
   R.setViewport(0,0,w/pr,h/pr);R.setScissor(0,0,w/pr,h/pr);R.setScissorTest(true);const K=helfer()?new OffscreenCanvas(w*2,h):null,kx=K&&K.getContext('2d'),N=w*h*4,pb=K?null:g.createBuffer();if(!K){g.bindBuffer(g.PIXEL_PACK_BUFFER,pb);g.bufferData(g.PIXEL_PACK_BUFFER,N*2,g.STREAM_READ);g.bindBuffer(g.PIXEL_PACK_BUFFER,null)}
   for(const b of[0,1]){S.background=new T.Color(b?0xffffff:0);R.render(S,cam);if(K){kx.drawImage(R.domElement,0,R.domElement.height-h,w,h,b*w,0,w,h);continue}g.bindBuffer(g.PIXEL_PACK_BUFFER,pb);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,b*N);g.bindBuffer(g.PIXEL_PACK_BUFFER,null)}
   if(K){const bm=K.transferToImageBitmap();OF={k:q.k,n:0,wk:1};WK.postMessage({bm,w,h,k:q.k},[bm]);return true}
   OF={g,pb,w,h,k:q.k,f:g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),n:0};g.flush();return true}
  catch(e){fehl++;console.warn('Vorschau uebersprungen',q.k,e);return false}
  finally{if(G)S.remove(G);for(const o of S.children)if(!o.isLight&&o!==sun.target)o.visible=false;for(const o of da)o.visible=true;S.background=bg;if(S.fog){S.fog.near=fn;S.fog.far=ff}sun.position.copy(sp);sun.target.position.copy(sz0);sun.target.updateMatrixWorld();R.shadowMap.autoUpdate=au;R.setScissorTest(false);R.setViewport(0,0,sz.x,sz.y)}}
 // Auslesen im Hilfsprozess (Worker): auch nach der Fertig-Meldung stand das Spiel beim Abholen noch 40 bis 600 ms, weil Lesen auf alle inzwischen gezeichneten Bilder wartet. WK: null = noch nicht versucht, 0 = geht nicht, dann der alte Weg unten
 let WK=null;
 // Hilfsprozess faellt aus (Fehler oder 240 Bilder ohne Antwort): beenden, das Foto kommt danach auf dem alten Weg
 const wkAus=()=>{if(WK)try{WK.terminate()}catch(e){}WK=0};
 function helfer(){if(WK!==null)return WK;WK=0;try{if(typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined'||!new OffscreenCanvas(2,2).getContext('2d'))return 0;
  const lies=()=>{onmessage=e=>{const{bm,w,h,k}=e.data;let r=null;try{const c=new OffscreenCanvas(w*2,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);bm.close();const P=x.getImageData(0,0,w*2,h).data,I=new ImageData(w,h),s=I.data;let x0=w,y0=h,x1=-1,y1=-1;
   for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4,a=(y*w*2+X)*4,b=a+w*4,al=255-Math.max(0,(P[b]-P[a]+P[b+1]-P[a+1]+P[b+2]-P[a+2])/3);if(al<5)continue;const f=255/al;s[i]=P[a]*f;s[i+1]=P[a+1]*f;s[i+2]=P[a+2]*f;s[i+3]=al;if(s[i+3]>24){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}}
   if(x1>=0){x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(w-1,x1+2);y1=Math.min(h-1,y1+2);const o=new OffscreenCanvas(x1-x0+1,y1-y0+1);o.getContext('2d').putImageData(I,-x0,-y0);r=o.transferToImageBitmap()}}catch(q){postMessage({k,fehl:1});return}postMessage({k,r},r?[r]:[])}};
  const u=URL.createObjectURL(new Blob(['('+lies+')()'],{type:'text/javascript'})),q=new Worker(u);q.onmessage=e=>{const d=e.data;if(!OF||!OF.wk||OF.k!==d.k)return;OF=null;if(d.fehl){wkAus();FO.delete(d.k)}else FO.set(d.k,d.r)};q.onerror=()=>{wkAus();if(OF&&OF.wk){FO.delete(OF.k);OF=null}};WK=q}catch(e){WK=0}return WK}
 // Foto abholen, sobald die Grafikkarte fertig ist: sofort lesen hiesse auf sie warten, das waren 60 bis 200 ms je Foto
 function abholen(){const o=OF;if(o.wk){if(++o.n>240){OF=null;wkAus();FO.delete(o.k)}return}const g=o.g,z=g.clientWaitSync(o.f,0,0);if(z===g.TIMEOUT_EXPIRED&&++o.n<240)return;OF=null;g.deleteSync(o.f);
  if(z===g.ALREADY_SIGNALED||z===g.CONDITION_SATISFIED){const{w,h}=o,N=w*h*4,p=new Uint8Array(N*2);g.bindBuffer(g.PIXEL_PACK_BUFFER,o.pb);g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,p);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);
   const I=new ImageData(w,h),s=I.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,a=((h-1-y)*w+x)*4,b=a+N,al=255-Math.max(0,(p[b]-p[a]+p[b+1]-p[a+1]+p[b+2]-p[a+2])/3);if(al<5)continue;const f=255/al;s[i]=p[a]*f;s[i+1]=p[a+1]*f;s[i+2]=p[a+2]*f;s[i+3]=al}   // readPixels faengt unten an
   FO.set(o.k,eng(I,w,h))}
  g.deleteBuffer(o.pb)}
 {const z0=drawArena;drawArena=function(){if(OF)try{abholen()}catch(e){OF=null;fehl++;console.warn('Vorschau uebersprungen',e)}else if(WU.length&&an()&&scene==='arena'&&--warte<=0){warte=3;const q=WU.shift();if(!FO.has(q.k)&&!knips(q)&&!FO.has(q.k))WU.push(q)}return z0()}}
 {const s0=startArena;startArena=function(cfg){WU.length=0;FO.clear();fehl=0;OF=null;return s0(cfg)}}   // andere Karte, anderes Licht, andere Farben
 // Malt ein Foto in den Kasten r, unten mittig stehend. k = Vergroesserung ueber den Kasten hinaus
 function mal(c,r,k=1){if(!c)return false;const[x,y,w,h]=r,f=Math.min(w/c.width,h/c.height)*k,b=c.width*f,g=c.height*f,a=ctx.imageSmoothingEnabled,l=ctx.imageSmoothingQuality;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(c,x+w/2-b/2,y+h-g,b,g);ctx.imageSmoothingEnabled=a;ctx.imageSmoothingQuality=l;return true}
 return{bau,truppe,mal,fotos:FO,wunsch:WU,info:()=>({fehl,fotos:[...FO].map(([k,c])=>k+(c?' '+c.width+'x'+c.height:' fehlt'))})}})();
