// Fallen Thrones - 3 gegen 3: K.O.-EFFEKT und VIBRATION. Nur Bild und Gefuehl, nie Spielregel
// =====================================================================================
// Wer besiegt wird, verliert seine Krone: Blitz mit Zacken in der Teamfarbe, die Krone fliegt hoch, dreht sich, schlaegt auf und zerbricht in zwei Haelften.
// Ereignis kok: x,y Ort, s Platz des Besiegten, o Platz des Siegers (-1 = keiner). Der Host schickt es an alle, die Farbe bestimmt jeder Zuschauer selbst (KLAR3.rand)
// Vibration: nur wo der Browser sie kann (Android), nur am Handy, nur fuer den eigenen Helden. Abschalten: KOFX.brumm=false
const KOFX=(()=>{
 const LG=74,AUF=30,HOCH=58,VOLL=5;                                           // Dauer, Bild des Aufschlags, Flughoehe, hoechstens so viele Kronen
 const O={brumm:true};
 const k0=arKO;arKO=function(v,k){const war=Wv.phase==='over',r=k0(v,k);if(!war)ev({k:'kok',x:r1(v.x),y:r1(v.y),s:v.slot,o:k&&k.isHero&&k!==v?k.slot:-1});return r};
 EREIGNIS.kok=e=>{const V=Wv,p=V&&V.arena&&V.P[e.s];if(!p)return;const ich=mySlot(),L=fxs.filter(f=>f.k==='krone');if(L.length>=VOLL)fxs.splice(fxs.indexOf(L[0]),1);
  fxs.push({k:'krone',x:e.x,y:e.y,c:KLAR3.rand(p),m:e.o===ich||e.s===ich,d:e.x>=(V.P[e.o]||p).x?1:-1,l:LG,L:LG});
  const K=V.P[e.o];if(K&&(e.s===ich||e.o===ich))KAM.stoss(e.x-K.x,(e.y-K.y)*1.25,e.o===ich?9:13);
  if(e.s===ich)brumme(170);else if(e.o===ich)brumme([35,45,70])};
 // ---------------------------------------------------------- BILD
 const zacken=(n,r0,r1,w)=>{const P=[];for(let i=0;i<n*2;i++){const a=w+i/n*Math.PI,r=i%2?r0:r1*(i%4?1:.72);P.push({x:Math.cos(a)*r,y:Math.sin(a)*r*.86})}return P};
 // Halbe Krone: s = -1 linke, 1 rechte Haelfte, mit Bruchkante in der Mitte
 const HALB=[[0,1],[-9,1],[-10,-8],[-5.4,-3.4],[-1.6,-11],[1.2,-6.6],[-1.4,-3]];
 function halb(s,c){const q=(k,f)=>poly(ctx,HALB.map(([x,y])=>({x:s*x*k,y:(y+4)*k-4})),f);q(1.22,'#14060a');q(1,c);q(.62,shade(c,.45));ctx.fillStyle='#ffffff';ctx.fillRect(s*-8-.8,-1.6,1.6,1.6)}
 function krone(f){const t=f.L-f.l,g=f.m?1.3:1,c=f.c;ctx.lineJoin='round';
  if(t<13){const u=t/13,r=(14+32*Math.sqrt(u))*g;ctx.globalAlpha=1-u*u;ctx.save();ctx.translate(0,-22);const Z=zacken(9,r*.46,r,t*.05);poly(ctx,Z.map(p=>({x:p.x*1.1,y:p.y*1.1})),'#14060a');poly(ctx,Z,c);poly(ctx,zacken(9,r*.28,r*.62,t*.05+.2),'#ffffff');ctx.restore()}
  if(t<22){const u=t/22;ctx.globalAlpha=1-u;ctx.strokeStyle=c;ctx.lineWidth=(5-4*u)*g;ctx.beginPath();ctx.ellipse(0,0,(12+52*u)*g,(12+52*u)*.42*g,0,0,7);ctx.stroke()}
  if(t<AUF){const u=t/AUF,y=-30*(1-u)-HOCH*4*u*(1-u);ctx.globalAlpha=1;ctx.save();ctx.translate(f.d*u*16,y);ctx.rotate(f.d*u*Math.PI*4);ctx.scale(g,g);halb(1,c);halb(-1,c);ctx.restore();return}
  const v=t-AUF,w=Math.min(1,v/12),e=1-(1-w)*(1-w);ctx.globalAlpha=Math.min(1,f.l/16);
  for(const s of[-1,1]){ctx.save();ctx.translate(f.d*16+s*e*13,-Math.sin(w*Math.PI)*11);ctx.rotate(s*e*1.15);ctx.scale(g,g);halb(-s,c);ctx.restore()}
  if(v<9){ctx.globalAlpha=1-v/9;ctx.strokeStyle='#ffffff';ctx.lineWidth=2;for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI,r=6+v*2.6;ctx.beginPath();ctx.moveTo(f.d*16+Math.cos(a)*r,Math.sin(a)*r*.7);ctx.lineTo(f.d*16+Math.cos(a)*(r+6),Math.sin(a)*(r+6)*.7);ctx.stroke()}}}
 const d0=drawFX;drawFX=function(){if(!fxs.some(f=>f.k==='krone'))return d0();const alle=fxs;for(const f of alle)if(f.k==='krone'){ctx.save();ctx.translate(f.x,f.y);krone(f);ctx.restore()}
  fxs=alle.filter(f=>f.k!=='krone');try{d0()}finally{fxs=alle}};
 // ---------------------------------------------------------- VIBRATION: eigener Held getroffen (staerker bei viel Schaden), selbst besiegt, jemanden besiegt
 let hp=-1,zu=0;
 function brumme(m){if(!O.brumm||!TOUCH.on||!navigator.vibrate)return;try{navigator.vibrate(m)}catch(_){}}
 const s0=stepArena;stepArena=function(){s0();const p=scene==='arena'&&Wv&&Wv.arena&&Wv.P[mySlot()];if(zu>0)zu--;if(!p||p.down||Wv.phase!=='fight'){hp=-1;return}
  const weg=hp>0?(hp-p.hp)/p.maxhp:0;hp=p.hp;if(weg>.012&&!zu){brumme(weg>.14?45:20);zu=12}};
 return Object.assign(O,{krone,brumme})})();
