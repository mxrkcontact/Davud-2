// Fallen Thrones - 3 gegen 3 in 3D, Modus KRISTALLE: Countdown mit Bild und Klang, sobald ein Team 10 Kristalle haelt (arena_kristalle.js)
// Laeuft bei Host und Gast gleich, weil es nur Wv.kc liest (kommt mit dem Schnappschuss). Nur Bild und Klang, an den Regeln aendert sich nichts.
// Start: Farbblitz und aufsteigender Dreiklang. Jede Sekunde: Pulsieren am Bildrand und ein Piep. Letzte 5 Sekunden: grosse Zahl in der Mitte,
// hoeher werdende Doppeltoene, staerkeres Leuchten. Gestoppt: grauer Blitz und fallender Ton
(() => {
 const L={t:-1,s:0,blitz:0,bc:'#fff',stop:0};
 // Eigene Toene ohne die Zufallsfaerbung von sfx() (sP/sV/sK aus klang.js)
 const spiel=f=>{if(typeof AC==='undefined'||!AC||typeof tone!=='function')return;const a=sP,b=sV,c=sK,z=KLANG.ziel;sP=sV=sK=1;KLANG.ziel=null;try{f()}finally{sP=a;sV=b;sK=c;KLANG.ziel=z}};
 const START=()=>spiel(()=>{tone(523,.16,'triangle',.11,0,0);tone(659,.16,'triangle',.11,0,.09);tone(784,.3,'triangle',.13,0,.18);tone(1046,.35,'sine',.06,0,.18)});
 const TICK=s=>spiel(()=>{if(s>5){tone(660,.07,'square',.045);return}
  const f=[0,1318,1175,1046,988,880][s];tone(f,.11,'square',.07);tone(f*1.5,.09,'sine',.05,0,.12);tone(f/2,.18,'triangle',.08)});
 const HALT=()=>spiel(()=>{tone(440,.28,'sawtooth',.06,.45);tone(330,.3,'triangle',.08,.5,.05)});
 const an=()=>typeof KRI!=='undefined'&&KRI.an()&&Wv.v3&&scene==='arena';
 function klang(V){const kc=V.phase==='fight'?V.kc:null;
  if(!kc){if(L.t>=0&&V.phase==='fight'){HALT();L.stop=24}L.t=-1;return}
  const s=Math.ceil(kc.n/60);
  if(L.t!==kc.t){L.t=kc.t;L.s=s;L.blitz=18;L.bc=TCOL[kc.t];START();return}
  if(s!==L.s&&s>0){L.s=s;TICK(s);if(s<=5){L.blitz=Math.max(L.blitz,9);L.bc=TCOL[kc.t]}}}
 // Leuchtender Rand: Mitte frei, aussen Teamfarbe. a = Deckkraft am Rand
 function rand(c,a){if(a<=.01)return;ctx.save();const g=ctx.createRadialGradient(W/2,H/2,H*.38,W/2,H/2,W*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.globalAlpha=Math.min(1,a);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
 function bild(V){const kc=V.phase==='fight'?V.kc:null,me=V.P[mySlot()],mein=me&&kc&&me.team===kc.t;
  if(L.stop>0){rand('#c8d0d8',L.stop/24*.5);L.stop--}
  if(L.blitz>0){ctx.save();ctx.globalAlpha=L.blitz/18*.22;ctx.fillStyle=L.bc;ctx.fillRect(0,0,W,H);ctx.restore();L.blitz--}
  if(!kc)return;const s=Math.ceil(kc.n/60),u=(kc.n%60)/60,c=TCOL[kc.t],spitz=s<=5;
  // Puls je Sekunde, in den letzten 5 Sekunden kraeftiger
  rand(c,(spitz?.22+.4*u*u:.1+.18*u*u));
  if(spitz&&s>0){const k=1-u,z=1+.5*Math.pow(Math.max(0,1-k*4),2),y=H*.38;ctx.save();ctx.globalAlpha=.85*Math.min(1,u*3+.25);ctx.translate(W/2,y);ctx.scale(z,z);
   txt(String(s),0,-18,36,k<.15?'#ffffff':c,'center','#02101c');ctx.restore();
   ctx.save();ctx.globalAlpha=.9;txt(mein?'HALTET DURCH!':'STOPPT SIE!',W/2,y+22,10,mein?'#ffffff':c,'center','#02101c');ctx.restore()}}
 const h0=arenaHUD;arenaHUD=function(){const V=Wv;if(!an()){L.t=-1;L.blitz=L.stop=0;return h0()}klang(V);bild(V);h0()};
})();
