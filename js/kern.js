// Fallen Thrones - Grundlagen: Canvas, Hilfsfunktionen, Posen, Zeichen-Helfer
// Abstaende (Math.hypot, hunderte Male je Spielschritt) ueber die Wurzel: das Original ist in Safari rund 15-mal langsamer. Gleiches Ergebnis bis auf die letzte Kommastelle
{const h=Math.hypot;Math.hypot=function(a,b,c){const n=arguments.length;return n===2?Math.sqrt(a*a+b*b):n===3?Math.sqrt(a*a+b*b+c*c):h.apply(null,arguments)}}
// =====================================================================
//  FALLEN THRONES - Vier Reiche. Ein Thron.
//  Duell (1v1) + Wellen-Koop (1-3 Spieler, online / Handy)
// =====================================================================
const W=480,H=270,GROUND=236,GRAV=0.32,FONT='"Press Start 2P", monospace';
const cv=document.getElementById('c');let ctx=cv.getContext('2d');   // let: SPR (hd.js) malt kurz in ein kleines Canvas um
let CW=480,OX=0,RANDX=0,RANDR=0;   // RANDX, RANDR: so weit ragt am Handy links und rechts die Kamera-Aussparung ins Bild (sicherer Rand von iOS, in Bildpunkten des Spiels), sonst 0. iOS meldet quer meist beide Seiten gleich, darum steht in beiden Drehrichtungen alles am selben Platz
const KNOPFX=()=>Math.max(0,RANDR-13);   // so weit ruecken die Kampf-Knoepfe rechts nach links, in allen Modi gleich (arena_steuer.js, system.js, wellen_handel.js, wellen_pause.js): von sich aus lassen sie mindestens 13 frei
// Am Handy endet das Bild ueber der Wischleiste unten (sicherer Rand von iOS), sonst loest ein Daumen dort den Wechsel zum Startbildschirm aus
const RAND=(()=>{const neu=s=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;bottom:0;'+s+';visibility:hidden;pointer-events:none';(document.body||document.documentElement).appendChild(d);return d},d=neu('width:env(safe-area-inset-left,0px);height:env(safe-area-inset-bottom,0px)'),r=neu('width:env(safe-area-inset-right,0px);height:0');
 return Object.assign(()=>Math.min(40,d.offsetHeight|0),{l:()=>Math.min(70,d.offsetWidth|0),r:()=>Math.min(70,r.offsetWidth|0)})})();
function fit(){const u=RAND(),iw=window.innerWidth,ih=window.innerHeight-u,a=iw/ih;cv.style.marginBottom=u?u+'px':'';let cw=480;if(a>16/9+.02)cw=Math.min(660,Math.round(270*a/2)*2);
 if(cw!==CW){CW=cw;OX=(CW-480)/2;cv.width=CW;cv.height=270}
 const sc=Math.min(iw/CW,ih/270);cv.style.width=Math.floor(CW*sc)+'px';cv.style.height=Math.floor(270*sc)+'px';RANDX=Math.max(0,RAND.l()-(iw-CW*sc)/2)/sc;RANDR=Math.max(0,RAND.r()-(iw-CW*sc)/2)/sc}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));if(window.visualViewport)visualViewport.addEventListener('resize',fit);fit();
const IOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
// Welches Geraet: 'iphone', 'ipad' (meldet sich auch als Mac, hat aber Fingerbedienung), 'android' oder 'computer' (auch mit Touch-Bildschirm)
const GERAET=/iP(hone|od)/.test(navigator.userAgent)?'iphone':IOS?'ipad':/Android/.test(navigator.userAgent)?'android':'computer';
// Laeuft das Spiel gerade ohne Leisten? Vom Home-Bildschirm meldet Android 'fullscreen' (steht so im Manifest), das iPhone 'standalone'. Immer frisch fragen
const istVoll=()=>navigator.standalone===true||!!(document.fullscreenElement||document.webkitFullscreenElement)||!!window.matchMedia&&(matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches);
const kannVoll=()=>{const d=document.documentElement;return d.requestFullscreen?!!document.fullscreenEnabled:!!(d.webkitRequestFullscreen&&document.webkitFullscreenEnabled)};
let fullTried=false;
// Vollbild erlaubt der Browser bei Fingern erst beim Loslassen, nicht beim Aufsetzen. Kommt der Ruf zu frueh, wartet er auf das Loslassen (los = dieser zweite Versuch)
function goFull(los){const d=document.documentElement,rf=d.requestFullscreen||d.webkitRequestFullscreen,U=navigator.userActivation;
 if(rf&&!document.fullscreenElement&&!document.webkitFullscreenElement){if(U&&!U.isActive&&los!==true){addEventListener('pointerup',()=>goFull(true),{once:true});return}
  try{const r=rf.call(d,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{});if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});return r}catch(e){}}
 else if(IOS&&!STANDALONE)say('Vollbild: Teilen-Knopf > Zum Home-Bildschirm')}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
// Gelesene Werte bleiben im Speicher (Menues fragen manche Werte viele Male je Bild). Schreiben macht den Wert ungueltig, ein anderer Tab ueber das Ereignis storage
const store=(()=>{const M=new Map();if(typeof addEventListener==='function')addEventListener('storage',e=>{if(e.key==null)M.clear();else M.delete(e.key)});
 return{get(k){if(M.has(k))return M.get(k);let v=null;try{v=localStorage.getItem(k)}catch(e){}M.set(k,v);return v},set(k,v){try{localStorage.setItem(k,v)}catch(e){}M.delete(k)}}})();
let tick=0;

// ---------------------------------------------------------- POSEN
const PK=['lean','hy','fa1','fa2','ba1','ba2','fl1','fl2','bl1','bl2','wa','hx','hd','wbo','g2'];
const P=o=>Object.assign({lean:.08,hy:0,fa1:.5,fa2:1.5,ba1:-.25,ba2:.5,fl1:.35,fl2:.05,bl1:-.3,bl2:-.45,wa:2.3,hx:0,hd:0,wbo:0,g2:1},o);
const IDLE=P({}),
 BLOCK=P({lean:-.08,fa1:1.0,fa2:2.7,wa:3.0,ba1:.6,ba2:2.2}),
 L_WIND=P({lean:-.05,fa1:-.2,fa2:.9,wa:2.7}),
 L_HIT=P({lean:.3,fa1:1.5,fa2:1.57,wa:1.57,fl1:.7,fl2:.2,bl1:-.5,bl2:-.6,ba1:-.6,ba2:-.2}),
 H_WIND=P({lean:-.2,fa1:2.7,fa2:3.1,wa:3.7,ba1:2.4,ba2:2.9}),
 H_HIT=P({lean:.45,hy:3,fa1:1.1,fa2:1.0,wa:.8,ba1:.8,ba2:.7,fl1:.9,fl2:.1,bl1:-.7,bl2:-.9}),
 HIT=P({g2:0,hd:-.25,lean:-.45,fa1:-.5,fa2:-.2,wa:1.2,ba1:-.8,ba2:-.4,fl1:.2,bl1:-.2}),
 JUMP=P({fl1:1.3,fl2:.1,bl1:.5,bl2:-.7,fa1:.9,fa2:1.9,wa:2.4}),
 FLY=P({fl1:.25,fl2:.05,bl1:-.15,bl2:-.35,fa1:.9,fa2:1.7,wa:2.2,lean:.15}),
 CAST=P({g2:0,lean:.15,fa1:1.6,fa2:1.65,wa:2.9,ba1:1.3,ba2:1.8}),
 UP_W=P({hy:6,lean:.3,fa1:.2,fa2:.3,wa:.4,fl1:.9,bl1:-.8,bl2:-1.2}),
 UP_H=P({hy:-2,lean:-.1,fa1:2.9,fa2:3.0,wa:3.1,fl1:.6,fl2:-.4}),
 RAISE=P({lean:-.1,fa1:3.0,fa2:3.1,wa:3.14,ba1:2.6,ba2:3.0}),
 ROAR=P({g2:0,hd:-.35,lean:-.3,fa1:2.1,fa2:2.6,wa:2.8,ba1:-2.1,ba2:-2.5,fl1:.55,bl1:-.55,hy:2}),
 DASHF=P({g2:0,lean:.6,hy:3,fa1:-.6,fa2:-.2,wa:-.6,ba1:-.9,ba2:-.4,fl1:.9,fl2:.4,bl1:-.9,bl2:-1.2}),
 DASHB=P({lean:-.35,hy:2,fa1:.9,fa2:1.6,wa:2.2,ba1:.5,ba2:1,fl1:.6,fl2:.3,bl1:-.2,bl2:-.5}),
 BOWP=P({fa1:1.5,fa2:1.55,wa:1.57,ba1:1.3,ba2:1.0}),
 KO=P({g2:0,lean:-1.45,fa1:-2.2,fa2:-2.6,ba1:-1.8,ba2:-2.4,fl1:1.45,fl2:1.6,bl1:1.3,bl2:1.5,wa:-2.4});
function lp(a,b,t){const o={};for(const k of PK)o[k]=a[k]+(b[k]-a[k])*t;return o}

// ---------------------------------------------------------- ZEICHEN-HELFER
// shade wird pro Bild hunderte Male mit denselben Farben gerufen (Figuren, Knoepfe): Ergebnis merken, Rechnung unveraendert
const SHADE_M=new Map();
function shade(hex,a){let m=SHADE_M.get(hex);if(m){const s=m.get(a);if(s!==undefined)return s}
 const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
 const f=v=>clamp(Math.round(a<0?v*(1+a):v+(255-v)*a),0,255),s=`rgb(${f(r)},${f(g)},${f(b)})`;
 if(!m){if(SHADE_M.size>2000)SHADE_M.clear();m=new Map();SHADE_M.set(hex,m)}if(m.size<200)m.set(a,s);return s}
function Lp(c,a,b,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const p of pts)c.lineTo(p.x,p.y);c.closePath();c.fill()}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(.5,r),0,7);c.fill()}
function rc(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x-w/2,y-h/2,w,h)}
function ell(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),0,0,7);c.fill()}
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
// Schrift nur neu setzen, wenn sie sich aendert. ctx.font wird mitverglichen, weil save/restore die Schrift zuruecksetzen
const SCHR={s:'',n:'',z:{}};function schrift(g){const f=SCHR.z[g]||(SCHR.z[g]=g+'px '+FONT);if(f===SCHR.s&&ctx.font===SCHR.n)return;ctx.font=f;SCHR.s=f;SCHR.n=ctx.font}
function txt(s,x,y,size,col,al='left',sh='#000'){schrift(size);ctx.textAlign=al;ctx.textBaseline='top';
 if(sh){ctx.fillStyle=sh;ctx.fillText(s,x+1,y+1)}ctx.fillStyle=col;ctx.fillText(s,x,y)}
function wrap(t,n){const w=t.split(' '),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>n){out.push(l.trim());l=x}else l+=' '+x}if(l.trim())out.push(l.trim());return out}
function btn(x,y,w,h,label,hi,dis){ctx.fillStyle=dis?'rgba(20,30,40,.7)':hi?'rgba(212,169,55,.38)':'rgba(8,40,60,.82)';ctx.fillRect(x,y,w,h);
 ctx.strokeStyle=dis?'#334':hi?'#f0d080':'#3a8aa0';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);txt(label,x+w/2,y+(h-8)/2+1,8,dis?'#567':hi?'#fff2c0':'#cfe6ee','center')}
const fmt=v=>v>=10000?(v/1000).toFixed(1)+'k':String(Math.round(v));
function drawCrown(x,y,k){const p=(u,v)=>({x:x+u*k,y:y+v*k});poly(ctx,[p(-9,0),p(-9,-7),p(-5,-3),p(0,-10),p(5,-3),p(9,-7),p(9,0)],'#3a2a00');
 poly(ctx,[p(-8,-1),p(-8,-6),p(-4.5,-2.5),p(0,-9),p(4.5,-2.5),p(8,-6),p(8,-1)],'#ffd040');circ(ctx,x,y-4*k,1.3*k,'#e02040');circ(ctx,x-5*k,y-2*k,.9*k,'#40a0ff');circ(ctx,x+5*k,y-2*k,.9*k,'#40e080')}
// Eigene Ereignisse: EREIGNIS.name=e=>{...} anmelden, mit ev({k:'name',...}) ausloesen (geht online auch an die Gaeste)
const EREIGNIS={};
