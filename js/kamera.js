// Fallen Thrones - KAM: lebendige Kamera. Nur Bild, nie Spielregel; online loest der Host sie mit ev({k:'kam',...}) aus.
// ---------------------------------------------------------- KAMERA
// KAM.fokus({x,y,z,t,wer,r,kl}): x,y Ort in der Welt, z Vergroesserung (1 bis 1.6), t Dauer in Schritten
//   wer  [Plaetze]: nur fuer diese Spieler und alle, deren Held hoechstens r (110) entfernt ist. Ohne wer gilt sie fuer alle
//   kl   1 = kleine Fahrt (Konter, Ultimate): hoechstens alle 3 Sekunden und nie ueber eine grosse hinweg
// Der Weg hin und zurueck ist weich und richtet sich nach tick, nicht nach der Bildrate
const KAM=(()=>{
 const PAUSE=180;let Z=null,V0=null,kT=-999,tk=0,cx=0,cy=0,cz=1;
 const jetzt=()=>scene==='waves'||scene==='arena'?Wv:null;
 function lauf(){const V=jetzt();if(V!==V0){V0=V;Z=null;cz=1;kT=-999;tk=tick;return}
  let n=Math.min(30,tick-tk);tk=tick;while(n-->0){const an=Z&&Z.n-->0,z=an?Z.z:1;if(!an)Z=null;else{cx+=(Z.x-cx)*.16;cy+=(Z.y-cy)*.16}cz+=(z-cz)*(an?.13:.09)}if(!Z&&cz<1.002)cz=1}
 function fokus(o){const V=jetzt();if(!V||!o||!isFinite(o.x+o.y))return;lauf();
  if(o.wer&&!o.wer.includes(mySlot())){const me=V.P[mySlot()];if(!me||me.gone||dist(me,o)>(o.r??110))return}
  if(o.kl){if(Z&&!Z.kl||tick-kT<PAUSE)return;kT=tick}
  if(cz<=1){cx=o.x;cy=o.y}Z={x:o.x,y:o.y,z:clamp(o.z||1.2,1,1.6),n:clamp(o.t|0||60,10,400),kl:o.kl?1:0}}
 // Verschiebt und vergroessert alles, was danach gemalt wird. pr = Abbildung Welt -> Bild (2D-Arena: pj). Das Fenster bleibt immer im Bild
 function welt(pr){lauf();const V=jetzt();
  if(shake>0&&V&&!V.arena)ctx.drawImage(REISE.bild(V),-90-24,-10,660+48,290);   // beim Wackeln liegt hinter dem Rand dasselbe Bild, nie Leere
  if(V&&V.arena){const r=ruck();if(r.x||r.y)ctx.translate(-r.x,-r.y*.6)}
  if(cz<=1)return;const q=pr?pr(cx,cy):{x:cx,y:cy-18},w=CW/cz,h=H/cz,x=clamp(q.x-w/2,-OX,W+OX-w),y=clamp(q.y-h/2,0,H-h);ctx.scale(cz,cz);ctx.translate(-OX/cz-x,-y)}
 // Kurzer Stoss in eine Richtung (dx,dy in echter Tiefe), st = Weg in Welt-Einheiten: schnell hin, weich zurueck. Nur das eigene Bild
 let sX=0,sY=0,sT=-99;function stoss(dx,dy,st){const l=Math.hypot(dx,dy);if(!(l>.01))return;const r=ruck();if(Math.hypot(r.x,r.y)>st)return;sX=dx/l*st;sY=dy/l*st;sT=tick}
 const ruck=()=>{const t=tick-sT,f=t<0||t>22?0:t<2?(t+1)/3:Math.exp(-(t-2)*.2);return{x:sX*f,y:sY*f}};
 // Zoom-Puls (GLANZ 344, 358): kurz z-fach heran, nach t Schritten wieder weich zurueck. Nur 3D-Kampf, nur das eigene Bild, laeuft nach tick
 let pZ=1,pT=-99,pN=1;function puls(z,t){const j=pls();if(z<=j)return;pZ=z;pT=tick;pN=Math.max(8,t|0)}
 const pls=()=>{const t=tick-pT;if(t<0||t>pN)return 1;const a=t<5?t/5:1,b=t>pN*.45?1-(t-pN*.45)/(pN*.55):1,e=Math.min(a,b);return 1+(pZ-1)*e*e*(3-2*e)};
 return{fokus,welt,stoss,ruck,puls,
  zoom(){lauf();return cz*(Wv&&Wv.arena?pls():1)},
  // Wohin die Arena-Kamera schauen soll: nur ein Stueck in Richtung des Ortes, der eigene Held bleibt im Bild
  zug(p){lauf();if(!Z||!p)return p;const k=Z.kl?.25:.6;return{x:p.x+(Z.x-p.x)*k,y:p.y+(Z.y-p.y)*k,z:p.z}}}})();
EREIGNIS.kam=e=>KAM.fokus(e);
// Wellen: zweite Spezialattacke, nur ganz leicht und nur beim eigenen Helden
{const s0=special2;special2=function(p,again){const r=s0(p,again);if(!again&&Wv&&!Wv.arena&&p&&!p.down)ev({k:'kam',x:r1(p.x),y:r1(p.y),z:1.08,t:30,wer:[p.slot],r:0,kl:1});return r}}
