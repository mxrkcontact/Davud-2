// SIEGER: Siegerpose auf dem Thron. SIEGER.zeichne({w,ci,x,y,gr,t,C}) - w Welt, ci Held, x/y Fuss des Throns, gr Hoehe des Throns in Bildpunkten, t Schritte seit Beginn, C eigenes Aussehen (Entwicklung)
// Nur Bild, keine Regeln. Ablauf: Thron steht, Held springt hinein (bis 26), Krone faellt (40 bis 62), danach atmet er und spielt seine Geste.
const SIEGER=(()=>{
 const S0={lean:0,hy:0,hx:0,fl1:1.3,fl2:.05,bl1:-1.1,bl2:.05},Q=o=>P(Object.assign({},S0,o));
 // Haltung je Held: p Sitz, q zweite Haltung der Geste (wird langsam hin und her geblendet), z Takt der Geste, hoch = schwebt ueber dem Sitz
 const SITZ=[
  {p:Q({lean:-.02,fa1:.75,fa2:1.25,wa:.02,ba1:-.5,ba2:.5}),q:Q({lean:.03,hd:.12,fa1:.8,fa2:1.2,wa:.02,ba1:-.5,ba2:.5}),z:150},                              // Morvak: aufrecht, Schwert vor sich im Boden
  {p:Q({lean:-.18,fa1:.95,fa2:2.5,wa:3.5,ba1:-.85,ba2:-.1,fl1:1.35,bl1:-1.3,g2:0}),q:Q({lean:-.1,hd:-.12,fa1:1,fa2:2.55,wa:3.45,ba1:-.8,ba2:-.2,fl1:1.35,bl1:-1.3,g2:0}),z:170}, // Brakk: breit, Hammer auf der Schulter
  {p:Q({lean:.08,fa1:2.1,fa2:2.9,wa:3.3,ba1:-.7,ba2:.6,g2:0}),q:Q({lean:-.14,hd:-.3,fa1:2.6,fa2:3.1,wa:3.6,ba1:-1.6,ba2:-2.4,g2:0}),z:90},                    // Vorgath: reisst die Axt hoch
  {p:Q({lean:-.36,hd:.2,fa1:.9,fa2:2.4,wa:2.6,ba1:-1.1,ba2:-.4,wbo:-1.4,fl1:1.75,fl2:1.2,bl1:-.75,bl2:-.1}),q:Q({lean:-.34,hd:.1,fa1:1.05,fa2:2.5,wa:4.2,ba1:-1.1,ba2:-.4,wbo:-1.4,fl1:1.72,fl2:1.05,bl1:-.75,bl2:-.1}),z:60}, // Kael: laessig, ein Bein hoch
  {p:Q({lean:0,fa1:.7,fa2:1.6,wa:3.12,ba1:-.6,ba2:.5}),q:Q({lean:.02,hd:-.08,fa1:.85,fa2:1.75,wa:3.12,ba1:-.6,ba2:.5}),z:140},                                 // Ulric: Speer aufrecht, Schild am Knie
  {p:Q({lean:.04,fa1:.85,fa2:1.7,wa:3.1,ba1:.5,ba2:2.6,fl1:1.2,bl1:-.7,g2:0}),q:Q({lean:.08,hd:.1,fa1:.85,fa2:1.7,wa:3.1,ba1:.45,ba2:2.7,fl1:1.2,bl1:-.7,g2:0}),z:190}, // Malachar: Kinn in der Hand
  {p:Q({lean:-.2,fa1:1.2,fa2:2.2,wa:2.7,ba1:-1,ba2:-.1,wbo:-.4,fl1:1.5,fl2:.75,bl1:1.05,bl2:-.1}),q:Q({lean:-.16,hd:.12,fa1:1.35,fa2:2.5,wa:2.9,ba1:-1,ba2:-.1,wbo:-.4,fl1:1.5,fl2:.6,bl1:1.05,bl2:-.1}),z:130}, // Lyra: Beine ueberschlagen
  {p:Q({lean:-.02,fa1:.8,fa2:1.7,wa:3.12,ba1:-.5,ba2:.4,fl1:1.05,bl1:-.5,g2:0}),q:Q({lean:0,hd:-.14,fa1:.95,fa2:1.9,wa:3.12,ba1:-1,ba2:-1.7,fl1:1.05,bl1:-.5,g2:0}),z:150,flap:1}, // Seraphine: aufrecht, Schwingen offen
  {p:Q({lean:-.05,fa1:1.5,fa2:2.5,wa:3,ba1:-1.4,ba2:-2.4,fl1:1.25,fl2:-.5,bl1:-1.1,bl2:.5}),q:Q({lean:-.1,hd:-.15,fa1:1.9,fa2:2.8,wa:3.1,ba1:-1.8,ba2:-2.7,fl1:1.25,fl2:-.6,bl1:-1.1,bl2:.6}),z:80,hoch:1}, // Voltar: schwebt, Blitze in den Haenden
  {p:Q({lean:.02,fa1:.75,fa2:1.7,wa:3.1,ba1:-.6,ba2:.3,fl1:1.1,bl1:.8,bl2:-.05,g2:0}),q:Q({lean:-.04,hd:-.06,fa1:.8,fa2:1.75,wa:3.1,ba1:-1.2,ba2:-1.9,fl1:1.1,bl1:.8,bl2:-.05,g2:0}),z:160}, // Sylva: Stab, laesst Blueten steigen
  {p:Q({lean:.1,fa1:1.1,fa2:2.4,wa:2.6,ba1:-.8,ba2:.4,wbo:-.8,fl1:2,fl2:.1,bl1:-.8,bl2:-.15}),q:Q({lean:.02,hd:-.12,fa1:1.25,fa2:2.7,wa:3,ba1:-.9,ba2:.2,wbo:-.8,fl1:2,fl2:.1,bl1:-.8,bl2:-.15}),z:75}, // Zephira: ein Fuss auf dem Sitz, sprungbereit
  {p:Q({lean:.3,fa1:.9,fa2:2.4,wa:3.5,ba1:-.3,ba2:1,fl1:1.35,bl1:-1.3,g2:0}),q:Q({lean:.2,hd:-.2,fa1:1,fa2:2.6,wa:3.6,ba1:-.4,ba2:.9,fl1:1.35,bl1:-1.3,g2:0}),z:110}]; // Ogruk: vorgebeugt, Axt auf der Schulter
 // Der heile Thron (gleiche Zacken wie der gefallene im Hauptmenue), ein Bildchen je Welt. Sitz bei -20, Hoehe 112
 const bild={};
 const thron=w=>bild[w]||(bild[w]=KU.spr(150,130,75,118,g=>{const M=KMAT[w],{pg,li,el,lg}=KU,v=lg(g,-34,0,34,0,[M.l,M.m,M.d]);
  pg(g,[[-58,8],[-52,0],[52,0],[58,8]],lg(g,0,0,0,8,[M.l,M.d]),M.k,1.6);pg(g,[[-70,11],[-64,5],[64,5],[70,11]],lg(g,0,5,0,11,[M.m,M.d]),M.k,1.6);
  pg(g,[[-28,0],[-30,-72],[-32,-80],[-24,-104],[-16,-82],[-11,-84],[0,-114],[11,-84],[16,-82],[24,-104],[32,-80],[30,-72],[28,0]],v,M.k,2);
  pg(g,[[-20,-18],[-21,-70],[0,-80],[21,-70],[20,-18]],['#5a1830','#5a1a0c','#1c4a78','#2c4a1c'][w],M.k,1.4);for(let y=-66;y<-24;y+=11)for(const x of[-11,0,11])el(g,x,y,1.1,1.1,M.tr);
  li(g,[[-24,-6],[-26,-72],[-24,-96]],M.tr,2);li(g,[[24,-6],[26,-72],[24,-96]],M.tr,2);li(g,[[-21,-71],[0,-81],[21,-71]],M.tr,2);pg(g,[[0,-104],[4.5,-95],[0,-86],[-4.5,-95]],`rgb(${M.gl})`,M.k,1);
  for(const s of[-1,1]){pg(g,[[s*35-7,1],[s*35-6,-32],[s*35+6,-32],[s*35+7,1]],s<0?M.l:M.d,M.k,1.6);pg(g,[[s*35-9,-31],[s*35-8,-38],[s*35+8,-38],[s*35+9,-31]],M.m,M.k,1.4);el(g,s*35,-41,4,4,M.tr)}
  pg(g,[[-29,1],[-29,-16],[29,-16],[29,1]],v,M.k,1.6);li(g,[[-27,-11],[27,-11]],M.tr,1.6);
  if(w===0)for(const[a,b,c]of[[-38,0,'#d05a7a'],[40,0,'#e07a3a'],[-27,-74,'#a050c0']])coral(g,a,b,7,-.2,4,c);
  if(w===1)for(const a of[[[-25,-20],[-28,-44],[-25,-60],[-29,-76]],[[25,-18],[28,-40],[25,-58],[29,-74]]]){li(g,a,'rgba(255,80,10,.4)',5);li(g,a,'#ff7a20',1.6)}
  if(w===2){for(const[a,b,q]of[[-35,-44,16],[35,-44,16],[-24,-103,7],[24,-103,7],[0,-112,6]])el(g,a,b,q/2,2.4,'#fff');for(const[a,h]of[[-22,8],[-8,6],[9,9],[21,7]])pg(g,[[a-2,-15],[a+2,-15],[a,-15+h]],'#e4f7ff')}
  if(w===3){for(const a of[[[-40,0],[-30,-24],[-34,-50],[-27,-80]],[[40,0],[30,-20],[34,-46],[28,-76]]]){li(g,a,M.k,5);li(g,a,'#6a4a2c',3)}for(const[a,b]of[[-34,-43],[30,-62],[-20,-82]]){el(g,a,b,7,3.2,'#4d7a2a');el(g,a-1,b-1,4,1.5,'#86b84a')}}}));
 // Schwebende Teilchen der Welt, ohne eigenen Speicher: Ort folgt nur aus t
 function luft(w,x,y,k,t){for(let i=0;i<14;i++){const q=((t*(.004+.0013*(i%4))+KU.h(i,w))%1+1)%1,a=x+(KU.h(i,7)-.5)*150*k+Math.sin(t*.03+i)*5*k,al=Math.sin(q*Math.PI)*.8;ctx.globalAlpha=al;
   if(w===0){ctx.strokeStyle='#c8f5ff';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(a,y-q*120*k,(1+i%3*.8)*k,0,7);ctx.stroke()}
   else if(w===1)circ(ctx,a,y-q*125*k,(.8+i%2*.6)*k,i%3?'#ff8a30':'#ffd070');
   else if(w===2)circ(ctx,a,y-(1-q)*125*k,(.9+i%2*.6)*k,'#ffffff');
   else circ(ctx,a+Math.sin(t*.05+i*2)*7*k,y-(.15+q*.7)*100*k,1.2*k,i%2?'#d8ff80':'#9aff70')}ctx.globalAlpha=1}
 function zeichne({w,ci,x,y,gr=112,t=999,C=CHARS[ci]}){w=clamp(w|0,0,3);const k=gr/112,M=KMAT[w],T=SITZ[ci]||SITZ[0],kf=76*k/(54*CHARS[ci].scale),s=C.scale*kf,B=bodyOf(C),E=clamp(t/26,0,1),an=clamp((t-34)/40,0,1),u=(.5-.5*Math.cos(Math.max(0,t-60)/T.z*Math.PI))*clamp((t-60)/40,0,1);
  ctx.save();KU.gl(ctx,x,y-56*k,100*k,M.gl,.28+.06*Math.sin(t*.05)+.25*an*(1-clamp((t-80)/60,0,1)));
  // Strahlen hinter dem Thron, sobald die Krone sitzt
  if(an>0){ctx.save();ctx.translate(x,y-74*k);ctx.rotate(t*.0025);ctx.globalAlpha=.1*an;ctx.fillStyle='#ffe9a0';for(let i=0;i<10;i++){ctx.rotate(TAU/10);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-9*k,-96*k);ctx.lineTo(9*k,-96*k);ctx.fill()}ctx.restore()}
  thron(w).put(ctx,x,y,0,k);
  // Held: sitzt so, dass die Huefte auf dem Kissen liegt; beim Hineinspringen von oben
  const st=Math.sin(tick*.06),po=lp(T.p,T.q,u);po.lean+=st*.012;po.fa1+=st*.02;po.hy=0;if(E<1){po.fl1=lerp(.5,po.fl1,E);po.bl1=lerp(-.6,po.bl1,E)}
  const ext=Math.max(B.lu*Math.cos(po.fl1)+B.ll*Math.cos(po.fl2),B.lu*Math.cos(po.bl1)+B.ll*Math.cos(po.bl2))*s,hh=T.hoch?30*k+Math.sin(t*.05)*2.5*k:22*k,hy=y-hh-B.hw*.45*s-Math.sin(E*Math.PI)*34*k*(E<1?1:0)-(1-E)*16*k,hx=x-(1-E)*70*k;
  if(E>=1||!T.hoch){rc(ctx,x,y-19*k,50*k,8*k,OUT);rc(ctx,x,y-19*k,48*k,6*k,['#a03058','#a83a1c','#3a7ab8','#5a8a34'][w]);rc(ctx,x,y-21.2*k,48*k,1.6*k,'rgba(255,255,255,.3)')}
  if(t>0)drawFighter(ctx,C,hx,hy+ext,1,po,kf,{flap:T.flap?.5+u*.5:0});
  if(T.hoch&&an>0){ctx.strokeStyle='#bfefff';ctx.lineWidth=1.3*k;for(const sd of[-1,1]){if((t+sd*9)%22>9)continue;let a=hx+sd*18*k,b=hy-34*k;ctx.beginPath();ctx.moveTo(a,b);for(let i=1;i<5;i++){a+=sd*5*k;b+=(KU.h(t>>2,i+sd)-.5)*14*k;ctx.lineTo(a,b)}ctx.stroke()}}
  if(t>=26&&t<46){const q=(t-26)/20;ctx.globalAlpha=.55*(1-q);for(const sd of[-1,1])for(let i=0;i<3;i++)circ(ctx,x+sd*(22+q*30+i*7)*k,y-(2+i*2+q*5)*k,(4-i+q*3)*k,M.l);ctx.globalAlpha=1}
  // Krone
  const S=skel(hx,hy+ext,1,s,po,B,C),fall=clamp((t-40)/22,0,1);if(t>40){const ky=S.head.y-(C.kit?7:5.5)*s-(1-fall*fall)*46*k+(t>62&&t<74?-Math.sin((t-62)/12*Math.PI)*3*k:0);ctx.globalAlpha=clamp((t-40)/8,0,1);drawCrown(S.head.x,ky,.62*s);ctx.globalAlpha=1;
   const g=(t-62)/24;if(g>0&&g<1){ctx.strokeStyle='#fff6c0';ctx.globalAlpha=1-g;ctx.lineWidth=1.6*k;for(let i=0;i<8;i++){const a=i*TAU/8,r=(8+g*18)*k;ctx.beginPath();ctx.moveTo(S.head.x+Math.cos(a)*r,ky-3*k+Math.sin(a)*r);ctx.lineTo(S.head.x+Math.cos(a)*(r+6*k),ky-3*k+Math.sin(a)*(r+6*k));ctx.stroke()}ctx.globalAlpha=1}}
  luft(w,x,y,k,t);ctx.restore()}
 return{zeichne,SITZ,thron}})();
