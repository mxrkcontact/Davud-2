// Fallen Thrones - SURVIVAL, Welt TOTENWALD: SEELENLATERNEN, die Besonderheit dieser Karte. Spielregel, rechnet nur der Host. Bild: karten_totenwald.js
// =====================================================================================
// Plaetze: K3D.M.seelen (karten_survival.js). Wer Monster im Umkreis R einer Laterne besiegt, schickt ihre Seelen hinein (Elite zaehlt doppelt). Bei SOLL Seelen flackert sie kurz (LADE)
// und blitzt dann auf: Monster im Umkreis verlieren Leben und stehen kurz still, Helden im Umkreis werden geheilt. Danach ist sie RUHE Bilder lang dunkel und faengt von vorn an.
// GEGENEINANDER: je Haelfte eine Laterne, gleich weit vom Tor. Burgsturm und alle anderen Karten haben keine Laternen, dort passiert hier nichts.
// Online: Schnappschuss o.seeln = je Laterne eine Zahl (0 bis SOLL Seelen, 9 flackert, 10 dunkel). Der Blitz laeuft als Ereignis {a:'seelen',i}, die Seelen selbst liest jeder aus dem 'kill'.
// Wer am Blitz stirbt, zaehlt als Kill des naechsten Helden dieser Haelfte und gibt ihm das Gold (Absicht: die Seelen hat das Team gesammelt). Sein Schaden in der Statistik bleibt unveraendert.
// Startwerte ohne Balance-Test: ANT = Anteil am vollen Leben je Blitz (Monster, Elite, Boss).
const SEELEN=(()=>{
 const YS=1.25,SOLL=8,R=130,LADE=45,RUHE=1200,HEIL=.2,STARR=80,ANT=[.3,.14,.03],F='#a4f6ff';
 const orte=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&!Wv.ka&&K3D.M&&K3D.M.srv&&K3D.M.seelen||null,gast=()=>NET.role==='guest';
 const weit=(o,x,y)=>Math.hypot(o[0]-x,(o[1]-y)*YS);
 let V0=null,L=[];   // L je Laterne {n Seelen, p 0 fuellt 1 flackert 2 dunkel, t Bild, an dem es weitergeht}
 function neu(O){if(V0===Wv&&L.length===O.length)return;V0=Wv;L=O.map(()=>({n:0,p:0,t:0}));Wv.seeln=L.map(()=>0)}
 const zeige=()=>{Wv.seeln=L.map(l=>l.p===1?9:l.p===2?10:l.n)};
 function nahe(x,y){const O=orte();if(!O)return-1;let b=-1,bd=R;O.forEach((o,i)=>{const d=weit(o,x,y);if(d<bd){bd=d;b=i}});return b}
 // Seele: Bild ueberall, gezaehlt wird beim Host
 function kill(e){const O=orte();if(!O)return;const i=nahe(e.x,e.y);if(i<0)return;const z=gast()?(Wv.seeln||[])[i]|0:0;if(!gast())neu(O);const l=L[i];
  if(gast()?z>8:l.p)return;if(typeof KTWALD!=='undefined'&&KTWALD)KTWALD.seele(i,e.x,e.y);if(gast())return;
  l.n=Math.min(SOLL,l.n+(e.el||e.b?2:1));if(l.n>=SOLL){l.p=1;l.t=Wv.frame+LADE;SURV.ev({k:'num',x:O[i][0],y:O[i][1]-70,v:'DIE LATERNE ERWACHT!',c:F,b:true});SURV.ev({k:'sfx',s:'magic'})}
  else if(l.n===1||l.n===4)SURV.ev({k:'num',x:O[i][0],y:O[i][1]-62,v:'SEELEN '+l.n+' VON '+SOLL,c:F});zeige()}
 function blitz(i,o){const V=Wv,sd=K3D.M.duell?(o[1]>K3D.M.h/2?1:0):-1,H=V.P.filter(p=>p&&!p.gone&&!p.down&&(sd<0||(p.side|0)===sd)).sort((a,b)=>weit(o,a.x,a.y)-weit(o,b.x,b.y)),wer=H[0];SURV.ev({a:'seelen',i});SURV.ev({k:'ring',x:o[0],y:o[1],r:R,c:F});SURV.ev({k:'sfx',s:'ult'});SURV.ev({k:'shake',v:4});
  for(const m of V.al.slice()){if(!SURV.lebt(m)||!m.mon||m.trp||m.pet||m.act==='rise'||sd>=0&&(m.y>K3D.M.h/2?1:0)!==sd||weit(o,m.x,m.y)>R+(m.r||9))continue;const k=m.boss?2:m.el||m.t==='mons'?1:0;
   if(!m.boss)m.stun=Math.max(m.stun|0,k?STARR>>1:STARR);if(wer){const s=wer.dmg;try{hitArena(wer,m,Math.max(4,m.maxhp*ANT[k]),{st:0,kb:0,dt:true,sx:o[0],sy:o[1]})}catch(f){console.error('SEELEN',f);wer.dmg=s}}}
  for(const p of H)if(weit(o,p.x,p.y)<=R&&p.hp<p.maxhp){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*HEIL);ev({k:'heal',x:r1(p.x),y:r1(p.y-26),c:F})}}
 function schritt(){const O=orte();if(!O||gast()||Wv.phase!=='fight')return;neu(O);L.forEach((l,i)=>{if(!l.p||Wv.frame<l.t)return;if(l.p===1){l.p=2;l.n=0;l.t=Wv.frame+RUHE;zeige();blitz(i,O[i])}else{l.p=0;l.n=0;zeige()}})}
 if(typeof SURV!=='undefined'&&SURV.hoer)SURV.hoer(e=>{if(!e)return;if(e.a==='kill')kill(e);else if(e.a==='seelen'&&typeof KTWALD!=='undefined'&&KTWALD)KTWALD.blitz(e.i|0)});
 {const s0=stepArena;stepArena=function(){const r=s0.apply(this,arguments);try{schritt()}catch(e){console.error('SEELEN',e)}return r}}   // nach dem ganzen Schritt: im GEGENEINANDER sind dann beide Seiten da
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.seeln&&orte())o.seeln=Wv.seeln;return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(Wv&&d&&d.seeln)Wv.seeln=d.seeln}}
 return{SOLL,R,orte,nahe,stand:i=>typeof Wv!=='undefined'&&Wv&&Wv.seeln?Wv.seeln[i]|0:0,L:()=>L}})();
