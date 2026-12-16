// Fallen Thrones - FARB: feste Farben in den Wellen. Rot = Gefahr fuer dich und liegt ueber allem. Gelb = trifft auch Gegner.
// Eigene Wirkungen, Tuerme und Begleiter sind blasser und liegen unter den Figuren. Je Ziel eine Schadenszahl, die hochzaehlt. Nur Bild; im 3 gegen 3 und im Duell laeuft davon nichts.
const FARB=(()=>{
 const an=()=>scene==='waves'&&!!Wv&&!Wv.arena,ICH='#f2f7ff',ROT='255,48,72';
 // ---------------------------------------------------------- BLASS: alles, was fn malt, bekommt die Deckkraft k dazu (auch wenn es selbst eine setzt)
 let AK=1;const D=(()=>{let o=ctx,d=null;while(o&&!d){d=Object.getOwnPropertyDescriptor(o,'globalAlpha');o=Object.getPrototypeOf(o)}return d})();
 if(D&&D.set&&D.get)try{Object.defineProperty(ctx,'globalAlpha',{configurable:true,enumerable:true,get(){const v=D.get.call(ctx);return AK===1?v:Math.min(1,v/AK)},set(v){D.set.call(ctx,AK===1?v:v*AK)}})}catch(e){}
 function blass(k,fn){const alt=AK;ctx.save();const v=ctx.globalAlpha;AK=k;ctx.globalAlpha=v;try{fn()}finally{AK=alt;ctx.restore()}}
 // Spieler 1 ist sonst ueberall rot: in den Wellen ist er hell, denn Rot gehoert der Gefahr
 const p1=f=>function(){const c=PCOL[0],w=Wv&&!Wv.arena;if(w)PCOL[0]=ICH;try{return f.apply(this,arguments)}finally{if(w)PCOL[0]=c}};

 // ---------------------------------------------------------- ZAHLEN
 const ZEIT=40;let muenz=-99;
 function zahl(e){const s=String(e.v);
  if(e.i!==undefined){const n=parseInt(s)||0,kr=s.endsWith('!');let t=texts.find(t=>t.i===e.i);
   if(t&&t.l>6){t.n+=n;t.l=Math.max(t.l,ZEIT-8);t.pop=tick;if(Math.abs(t.x-e.x)>26)t.x=e.x;if(t.y<e.y-13)t.y=e.y-13}else texts.push(t={i:e.i,n,x:e.x,y:e.y,l:ZEIT,pop:tick});
   if(kr)t.kr=tick;const k=t.kr!==undefined&&tick-t.kr<26;t.v=t.n;t.c=k?'#ffd860':'#ffffff';t.g=k?10:8;return true}
  if(/^\+\d+\$$/.test(s)){muenz=tick;return true}                                              // Gold zaehlt der Kasten unten, er blinkt kurz
  if(/^-\d+$/.test(s)){const n=parseInt(s),t=texts.find(t=>t.w&&t.l>10&&Math.abs(t.x-e.x)<30&&Math.abs(t.y-e.y)<40);if(t){t.n+=n;t.v=String(t.n);t.l=ZEIT;return true}texts.push({w:1,n,v:s,x:e.x,y:e.y,l:ZEIT,c:'#ff4a58',g:10});return true}
  if(s==='HINGERICHTET'||s==='HINRICHTUNG')return true;
  if(e.b&&!/^LEVEL/.test(s)){texts.push({x:e.x,y:e.y,v:e.v,c:e.c,l:42,g:10});return true}
  return false}
 const roetlich=c=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return false;const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);return r>170&&g<105&&b<130};
 {const e0=execEvent;execEvent=function(e){if(!an())return e0(e);
   if(e.k==='num'&&zahl(e))return KLANG.merke(e);
   if(e.k==='crit'){KLANG.merke(e);fxs.push({k:'crit',x:e.x,y:e.y,l:10,c:'#ffe08a'});for(let i=0;i<5;i++)parts.push({x:e.x,y:e.y,vx:rnd(-2,2),vy:rnd(-2,1),l:rnd(7,12),c:i%2?'#ffe08a':'#fff',s:1,g:.05,gy:999});return}
   if((e.k==='arc'||e.k==='streak'||e.k==='upfx')&&roetlich(e.c))return e0(Object.assign({},e,{c:'#ffd9c4'}));
   if(e.k==='puff')return e0(Object.assign({},e,{n:Math.ceil((e.n||22)*.6)}));
   return e0(e)}}

 // ---------------------------------------------------------- EIN ZEICHEN JE GEGNER: Heiler vor Eigenschaft vor Elite vor Aufgabe
 const merkmal=m=>{const T=MT[m.t];return T.ro==='heil'?'rolle':m.ei&&m.ei<6?'eig':m.el?'elite':T.ro?'rolle':''};

 // ---------------------------------------------------------- REIHENFOLGE IM BILD
 const eigenes=p=>p.o>=0;
 // unter den Figuren: eigene Geschosse und Flaechen, Tuerme, Begleiter, Funken, Blitze
 function unten(V){blass(.62,()=>{for(const p of V.proj)if(eigenes(p))drawWProj(p)});
  blass(.8,()=>{V.tw.slice().sort((a,b)=>a.y-b.y).forEach(t=>{drawTower(t);drawTowerBlink(t)});V.al.slice().sort((a,b)=>a.y-b.y).forEach(drawAlly)});
  blass(.6,()=>{for(const p of parts){ctx.fillStyle=p.c;ctx.fillRect(p.x|0,p.y|0,p.s,p.s)}const t=texts;texts=[];try{drawFX()}finally{texts=t}})}
 // ueber den Figuren: alles, was dir wehtut
 function oben(V){for(const p of V.proj)if(!eigenes(p))drawWProj(p);gefahr(V)}
 function gefahr(V){const b=.6+.3*Math.sin(tick*.4);ctx.save();
  for(const p of V.proj)if(p.o===-1&&(p.t==='wball'||p.t==='ice'||p.t==='orb'||p.t==='arrow'||p.t==='zbolt'||p.t==='dagger')){const y=p.y-(p.t==='arrow'?20:16);ctx.fillStyle=`rgba(${ROT},.28)`;ctx.beginPath();ctx.arc(p.x,y,7.5,0,7);ctx.fill();ctx.strokeStyle=`rgba(${ROT},${b})`;ctx.lineWidth=1.7;ctx.stroke()}
  // wer gerade ausholt: roter Kreis am Boden, er fuellt sich bis zum Schlag
  for(const m of V.M)if(m.act==='wind'&&!MT[m.t].boss&&!(m.frz>0)){const T=MT[m.t];if(T.ro==='heil')continue;const q=clamp(m.at/T.wind,0,1),nah=T.range<40&&T.ro!=='jagd',R=nah?T.range+T.r*.6:T.r+6;
   ctx.beginPath();ctx.ellipse(m.x,m.y+1,R,R*.5,0,0,7);ctx.strokeStyle='rgba(20,2,6,.45)';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=`rgba(${ROT},${.55+.4*q})`;ctx.lineWidth=1.5;ctx.stroke();if(nah){ctx.beginPath();ctx.ellipse(m.x,m.y+1,R*q,R*.5*q,0,0,7);ctx.fillStyle=`rgba(${ROT},.2)`;ctx.fill()}
   const y=m.y-T.h*(m.el?1.2:1)-11;ctx.fillStyle='#1a0208';ctx.fillRect(m.x-2.6,y-8,5.2,12);ctx.fillStyle=`rgb(${ROT})`;ctx.fillRect(m.x-1.5,y-7,3,6);ctx.fillRect(m.x-1.5,y+.4,3,2.6)}
  ctx.restore()}
 function zahlen(){const f=fxs;fxs=[];try{drawFX()}finally{fxs=f}}
 // ---------------------------------------------------------- DER EIGENE HELD: heller Rand, Mitspieler duenner und blasser in ihrer Farbe; grosse Gegner davor werden durchsichtig
 {const w0=drawWPlayer;drawWPlayer=function(p){if(!an())return w0(p);const ich=p.slot===mySlot();return UMRISS.mit(ich?'#ffffff':PCOL[p.slot],()=>w0(p),ich?1.7:1,ich?1:.6)};
  const m0=drawMon;drawMon=function(m){if(!an())return m0(m);const k=BLICK.schleier(m);if(k>.98)m0(m);else blass(k,()=>m0(m))}}
 {const w0=drawWaves;drawWaves=p1(w0);const s0=drawStats;drawStats=p1(s0)}
 return{an,blass,merkmal,unten,oben,zahlen,ICH,ROT,muenz:()=>an()?clamp(1-(tick-muenz)/14,0,1):0}})();
