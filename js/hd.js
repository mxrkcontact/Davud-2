// Fallen Thrones - HD-Ebene (Probe): scharfes Rendering + Licht und Schatten fuer alle Figuren
// Haengt sich von aussen ein und fasst figuren.js / outfits.js / kern.js nicht an.
// Vergleich: Taste F2 schaltet im Spiel um. Mit ?hd=0 in der Adresse laedt der alte Look komplett.
const HD=(()=>{const off=new URLSearchParams(location.search).get('hd')==='0',coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
 return{on:!off,L:off?1:coarse?2:3,cap:coarse?2:4,max:coarse?22:44,sx:1,sy:1,n:0,light:null,inst:false}})();
// Lichtstimmung je Welt: Kantenlicht, Lichtfarbe, Schattenfarbe (Atlantis, Aschenreich, Eiskrone, Totenwald)
const HDLIGHT=[{rim:'#b4f0ff',hi:'255,250,230',lo:'3,22,52'},{rim:'#ffb870',hi:'255,224,176',lo:'46,8,4'},
 {rim:'#e6f8ff',hi:'240,250,255',lo:'14,30,70'},{rim:'#c4ff9a',hi:'232,255,214',lo:'8,24,20'}];
HD.light=HDLIGHT[0];
// Eigene HD-Zeichnungen fuer Gegner: HDMON[Monster-Schluessel oder Zeichen-Typ]=(m,T,tint)=>...  (drawMon in wellen.js ruft sie auf)
const HDMON={};

// ---------------------------------------------------------- AUFLOESUNG
// Der Canvas bekommt echte Bildschirm-Pixel statt 480x270; gezeichnet wird weiter in Spiel-Einheiten.
function hdFit(){const sc=Math.min(innerWidth/CW,innerHeight/270),s=HD.on?clamp(sc*(window.devicePixelRatio||1),1,HD.cap):1,
  w=Math.round(CW*s),h=Math.round(270*s);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 HD.sx=w/CW;HD.sy=h/270;const ir=HD.on?'auto':'';if(cv.style.imageRendering!==ir)cv.style.imageRendering=ir}
// Automatische Detailstufe: ruckelt das Spiel laenger als etwa 3 Sekunden (unter rund 43 Bildern pro Sekunde),
// werden die Figuren-Puffer eine Stufe groeber gezeichnet (HD.qs 1 -> .75 -> .5). Hoch geht es erst wieder nach einem Neuladen.
HD.qs=1;let hdPT=0,hdPA=0,hdPN=0,hdPS=0;
function hdPace(){const t=performance.now(),d=t-hdPT;hdPT=t;if(d<=0||d>250||document.hidden){hdPA=hdPN=0;return}hdPA+=d;hdPN++;
 if(hdPN>=90){const avg=hdPA/hdPN;hdPA=hdPN=0;if(avg>23){if(++hdPS>=2&&HD.qs>.5){HD.qs=Math.max(.5,HD.qs-.25);hdPS=0;if(HD.cap>2)HD.cap=2}}else hdPS=0}}   // Figuren-Puffer groeber; am Handy ist die 2D-Flaeche schon ab Start klein (cap 2), am Computer wird sie dann kleiner (4 -> 2)
function hdFrame(){hdPace();
 if(!HD.inst){HD.inst=true;hdInstall()}
 hdFit();HD.n=0;HD.light=HDLIGHT[(scene==='waves'||scene==='arena'||scene==='stats')&&Wv?Wv.world||0:scene==='fight'&&G?G.wd||0:uiWelt()];
 ctx.setTransform(HD.sx,0,0,HD.sy,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,CW,H);ctx.setTransform(HD.sx,0,0,HD.sy,OX*HD.sx,0)}
// Vorgerenderte Kulissen liegen in HD.L-facher Aufloesung vor (canvas._ss): drawImage rechnet das zurueck.
{const di=ctx.drawImage.bind(ctx);
 ctx.drawImage=function(img,...a){const q=img&&img._ss;if(!q||q===1)return di(img,...a);
  if(a.length===2)return di(img,a[0],a[1],img.width/q,img.height/q);if(a.length===4)return di(img,...a);
  return di(img,a[0]*q,a[1]*q,a[2]*q,a[3]*q,a[4],a[5],a[6],a[7])}}
addEventListener('keydown',e=>{if(e.code==='F2'){e.preventDefault();HD.on=!HD.on;if(typeof say==='function')say(HD.on?'HD-LOOK: AN':'HD-LOOK: AUS')}});

// ---------------------------------------------------------- LICHT-PUFFER
// Eine Figur wird erst allein in einen Puffer gemalt. Dort bekommt sie Form-Schatten, Kernschatten und
// Kantenlicht, dann kommt sie mit Schlagschatten ins Bild.
// Puffer nach Groessenklassen: der Browser kopiert bei jedem Zwischenschritt die ganze Pufferflaeche,
// ein kleiner Gegner darf deshalb nicht im riesigen Puffer eines Bosses landen.
const HDBUF={};
// Deckende Farbe (#rgb, #rrggbb, rgb(...))? Dann faerbt source-atop genauso ein wie source-in
const hdDeckt=c=>typeof c==='string'&&(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)||c.startsWith('rgb('));
function hdBuf(w,h){const W2=Math.max(64,2**Math.ceil(Math.log2(w))),H2=Math.max(64,2**Math.ceil(Math.log2(h))),k=W2+'x'+H2;let e=HDBUF[k];
 if(!e){const A=document.createElement('canvas'),B=document.createElement('canvas');A.width=B.width=W2;A.height=B.height=H2;e=HDBUF[k]={A,B,a:A.getContext('2d'),b:B.getContext('2d')}}return e}
let hdBusy=false;
function hdSprite(bx,by,bw,bh,fn,o={}){
 const m=ctx.getTransform(),flatT=m.b===0&&m.c===0&&m.a>0&&m.d>0;let q=Math.min(Math.abs(flatT?m.a:Math.hypot(m.a,m.b)),6);
 if(flatT&&q===m.a){bx=(Math.floor(m.a*bx+m.e)-m.e)/m.a;by=(Math.floor(m.d*by+m.f)-m.f)/m.d}
 q*=(HD.qs||1);q*=Math.min(1,2400/(Math.max(bw,bh)*q));
 const w=Math.ceil(bw*q)+1,h=Math.ceil(bh*q)+1,dw=w/q,dh=h/q,U=hdBuf(w,h),HDA=U.A,HDB=U.B,a=U.a,b=U.b,L=HD.light;
 a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);
 a.save();a.setTransform(q,0,0,q,-bx*q,-by*q);hdBusy=true;
 try{fn(a)}finally{hdBusy=false;a.restore()}
 a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;
 if(o.tint){a.globalCompositeOperation='source-atop';a.globalAlpha=o.tintA??.8;a.fillStyle=o.tint;a.fillRect(0,0,w,h);a.globalAlpha=1}
 // Einfaerben mit source-atop statt source-in: bei deckender Farbe dieselben Pixel, aber der Browser rechnet nur die Figurflaeche
 // (source-in wirkt auf den ganzen Puffer und braucht eine Extra-Ebene, rund 30-mal so teuer). Der Rand gleich hinter w x h wird mit geleert.
 const mask=(dx,dy,col)=>{b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='source-over';b.clearRect(0,0,w+2,h+2);b.drawImage(HDA,0,0,w,h,0,0,w,h);
  if(dx||dy){b.globalCompositeOperation='destination-out';b.drawImage(HDA,0,0,w,h,dx,dy,w,h)}
  b.globalCompositeOperation=hdDeckt(col)?'source-atop':'source-in';b.fillStyle=col;b.fillRect(0,0,w,h);b.globalCompositeOperation='source-over'};
 if(!o.flat){
  // 1) Form: Licht von oben, Schatten nach unten
  const y0=((o.top??by)-by)*q,y1=((o.bot??by+bh)-by)*q,g=a.createLinearGradient(0,y0,0,Math.max(y1,y0+1)),F=L.F||(L.F=[`rgba(${L.hi},.2)`,`rgba(${L.hi},0)`,`rgba(${L.lo},0)`,`rgba(${L.lo},.46)`,`rgb(${L.lo})`]);
  g.addColorStop(0,F[0]);g.addColorStop(.42,F[1]);g.addColorStop(.42,F[2]);g.addColorStop(1,F[3]);
  a.globalCompositeOperation='source-atop';a.fillStyle=g;a.fillRect(0,0,w,h);
  // 2) Kernschatten an den Unterkanten, 3) Kantenlicht von oben-hinten
  const d=(o.edge??1)*q;
  mask(d*.35,-d*1.3,F[4]);a.globalCompositeOperation='source-atop';a.globalAlpha=o.core??.34;a.drawImage(HDB,0,0,w,h,0,0,w,h);
  mask(-d*.45,d*.9,L.rim);a.globalCompositeOperation='lighter';a.globalAlpha=o.rim??.6;a.drawImage(HDB,0,0,w,h,0,0,w,h);
  a.globalAlpha=1}
 a.globalCompositeOperation='source-over';
 const al=o.alpha??1;
 if(o.shadow){const gy=o.gy,sk=o.sk??.38,sq=o.sq??.3;mask(0,0,'#000814');
  ctx.save();ctx.globalAlpha=al*(o.shA??.3);ctx.transform(1,0,-sk,-sq,sk*gy,gy*(1+sq));ctx.drawImage(HDB,0,0,w,h,bx,by,dw,dh);ctx.restore()}
 ctx.save();ctx.globalAlpha=al;ctx.drawImage(HDA,0,0,w,h,bx,by,dw,dh);ctx.restore()}

// ---------------------------------------------------------- ALLE FIGUREN: drawFighter bekommt die Licht-Ebene
function hdInstall(){
 if(typeof drawFighter!=='function'||typeof skel!=='function')return;
 const base=drawFighter;
 drawFighter=function(c,C,x,y,f,p,k=1,o={}){
  if(!HD.on||c!==ctx||hdBusy||(o.alpha??1)<.5||++HD.n>HD.max)return base(c,C,x,y,f,p,k,o);
  const s=C.scale*k,gy=o.gy??GROUND,B=bodyOf(C),S=skel(x,y,f,s,p,B,C),wv=C.wv||C.weapon,
   WL=((typeof WLEN!=='undefined'&&WLEN[wv])||30)*s*1.1,mg=(C.wings?38:27)*s;
  // Grenzen der Figur aus dem Skelett, der Waffenspitze und dem Waffenschweif
  let x0=Math.min(x,S.fh.x+f*Math.sin(S.wa)*WL),x1=Math.max(x,S.fh.x+f*Math.sin(S.wa)*WL),y0=Math.min(y,S.fh.y+Math.cos(S.wa)*WL),y1=Math.max(y,gy,S.fh.y+Math.cos(S.wa)*WL);
  for(const j of['hip','neck','head','fe','fh','be','bh','fk','ff','bk','bf']){const P=S[j];if(P.x<x0)x0=P.x;if(P.x>x1)x1=P.x;if(P.y<y0)y0=P.y;if(P.y>y1)y1=P.y}
  if(o.trail)for(const t of o.trail){x0=Math.min(x0,t[0],t[2]);x1=Math.max(x1,t[0],t[2]);y0=Math.min(y0,t[1],t[3]);y1=Math.max(y1,t[1],t[3])}
  if(C.glow||C.orbs){x0=Math.min(x0,x-5*s);x1=Math.max(x1,x+5*s);y0=Math.min(y0,y-32*s)}
  const al=o.alpha??1,sh=o.shadow||o.psh;
  if(sh){const r=(B.sw+10)*s*clamp(1-(gy-y)/120,.4,1);ctx.save();ctx.globalAlpha=al;ctx.translate(x,gy+1);ctx.scale(1,.3);
   const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(0,6,18,.6)');g.addColorStop(1,'rgba(0,6,18,0)');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}
  // Was drawFighter nur direkt im Bild malt (Boden-Siegel, Krone), kommt hier dazu
  if(C.sigil){ctx.save();ctx.globalAlpha=al*(.55+.15*Math.sin(tick*.1));ctx.strokeStyle=C.sigil;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,gy+1,17*s,5*s,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(x,gy+1,12*s,3.5*s,0,0,7);ctx.stroke();
   ctx.fillStyle=C.sigil;for(let i=0;i<6;i++){const a=tick*.04+i*1.047;ctx.fillRect(x+Math.cos(a)*14.5*s-1,gy+1+Math.sin(a)*4.3*s-1,2,2)}ctx.restore()}
  hdSprite(x0-mg,y0-mg,x1-x0+2*mg,y1-y0+mg+10*s,c2=>base(c2,C,x,y,f,p,k,Object.assign({},o,{alpha:1,shadow:false})),
   {alpha:al,shadow:sh,gy,top:S.head.y-7*s,bot:Math.max(gy,y)+2*s,edge:clamp(s*.95,.7,2.2),flat:o.flash>0});
  if(C.mark==='crown'&&typeof drawCrown==='function'){const K=typeof KIT!=='undefined'&&C.kit&&KIT[C.kit];drawCrown(S.head.x,S.head.y-(K?7:5.5)*s,.5*s)}}}
