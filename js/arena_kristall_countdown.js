// Fallen Thrones - 3 gegen 3 in 3D, Modus KRONEN: Countdown mit Bild und Klang, sobald ein Team 10 Kronen haelt (arena_kristalle.js)
// Laeuft bei Host und Gast gleich, weil es nur Wv.kc liest (kommt mit dem Schnappschuss). Nur Bild und Klang, an den Regeln aendert sich nichts.
// Start: Farbblitz, aufsteigender Dreiklang, kleiner Hinweis oben. Jede Sekunde: Pulsieren am Bildrand und ein Piep. Ab 10 Sekunden: Hinweis,
// die kleine Zahl oben (arena_kristalle.js) springt jede Sekunde kurz auf. Letzte 5 Sekunden: hoeher werdende Doppeltoene, staerkeres Leuchten.
// Gestoppt: grauer Blitz und fallender Ton. Nichts davon steht in der Bildmitte
(() => {
 const L={t:-1,s:0,blitz:0,bc:'#fff',stop:0,hin:null},HIN=110;
 // Eigene Toene ohne die Zufallsfaerbung von sfx() (sP/sV/sK aus klang.js)
 const spiel=f=>{if(typeof AC==='undefined'||!AC||typeof tone!=='function')return;const a=sP,b=sV,c=sK,z=KLANG.ziel;sP=sV=sK=1;KLANG.ziel=null;try{f()}finally{sP=a;sV=b;sK=c;KLANG.ziel=z}};
 const START=()=>spiel(()=>{tone(523,.16,'triangle',.11,0,0);tone(659,.16,'triangle',.11,0,.09);tone(784,.3,'triangle',.13,0,.18);tone(1046,.35,'sine',.06,0,.18)});
 const TICK=s=>spiel(()=>{if(s>5){tone(660,.07,'square',.045);return}
  const f=[0,1318,1175,1046,988,880][s];tone(f,.11,'square',.07);tone(f*1.5,.09,'sine',.05,0,.12);tone(f/2,.18,'triangle',.08)});
 const HALT=()=>spiel(()=>{tone(440,.28,'sawtooth',.06,.45);tone(330,.3,'triangle',.08,.5,.05)});
 const an=()=>typeof KRI!=='undefined'&&KRI.an()&&Wv.v3&&scene==='arena';
 function klang(V){const kc=V.phase==='fight'?V.kc:null;
  if(!kc){if(L.t>=0&&V.phase==='fight'){HALT();L.stop=24}L.t=-1;L.hin=null;return}
  const s=Math.ceil(kc.n/60);
  if(L.t!==kc.t){L.t=kc.t;L.s=s;L.blitz=18;L.bc=TCOL[kc.t];L.hin={s:'COUNTDOWN STARTET!',c:TCOL[kc.t],n:HIN};START();return}
  if(s!==L.s&&s>0){L.s=s;TICK(s);if(s===10)L.hin={s:'NOCH 10 SEKUNDEN!',c:TCOL[kc.t],n:HIN};if(s<=5){L.blitz=Math.max(L.blitz,9);L.bc=TCOL[kc.t]}}}
 // Leuchtender Rand: Mitte frei, aussen Teamfarbe. a = Deckkraft am Rand
 function rand(c,a){if(a<=.01)return;ctx.save();const g=ctx.createRadialGradient(W/2,H/2,H*.38,W/2,H/2,W*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.globalAlpha=Math.min(1,a);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
 function bild(V){const kc=V.phase==='fight'?V.kc:null;
  if(L.stop>0){rand('#c8d0d8',L.stop/24*.5);L.stop--}
  if(L.blitz>0){ctx.save();ctx.globalAlpha=L.blitz/18*.22;ctx.fillStyle=L.bc;ctx.fillRect(0,0,W,H);ctx.restore();L.blitz--}
  if(!kc)return;const s=Math.ceil(kc.n/60),u=(kc.n%60)/60;
  rand(TCOL[kc.t],(s<=5?.22+.4*u*u:.1+.18*u*u))}   // Puls je Sekunde, in den letzten 5 Sekunden kraeftiger
 // Ueber der Kopfzeile: die kleine Zahl springt ab 10 Sekunden jede Sekunde kurz auf, darunter der kurze Hinweis
 function oben(V){const kc=V.phase==='fight'?V.kc:null;if(!kc)return;const s=Math.ceil(kc.n/60),u=(kc.n%60)/60,c=TCOL[kc.t];
  if(s<=10&&s>0&&u>.8){const k=(u-.8)/.2,z=1+.35*k;ctx.save();ctx.fillStyle='#06141f';ctx.fillRect(W/2-21,26,42,19);ctx.translate(W/2,36);ctx.scale(z,z);txt(String(s),0,-8,16,k>.5?'#ffffff':c,'center','#02101c');ctx.restore();
   ctx.save();ctx.globalAlpha=k*.9;ctx.strokeStyle=c;ctx.lineWidth=2;const d=2+(1-k)*5;ctx.strokeRect(W/2-22-d,25-d,44+d*2,23+d*2);ctx.restore()}
  const h=L.hin;if(!h)return;if(--h.n<=0){L.hin=null;return}const a=Math.min(1,h.n/18,(HIN-h.n)/8),b=h.s.length*8+14,y=V.an&&V.an[0]?72:53;
  if(HUDA.look())return HUDA.banner(h.s,h.c,y,HIN-h.n,HIN);
  ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(2,16,28,.85)';ctx.fillRect(W/2-b/2,y,b,14);ctx.fillStyle=h.c;ctx.fillRect(W/2-b/2,y+12,b,2);txt(h.s,W/2,y+3,8,'#ffffff','center','#02101c');ctx.restore()}
 const h0=arenaHUD;arenaHUD=function(){const V=Wv;if(!an()){L.t=-1;L.blitz=L.stop=0;return h0()}klang(V);bild(V);h0();oben(V)};
})();
