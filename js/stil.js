// Fallen Thrones - STIL: ein Satz Zeichenfunktionen fuer alle Menues. Knopf, Tafel, Marke, Balken, Schrift.
// Wer ein Menue malt, nimmt ST. Auch das alte btn() laeuft hier durch, damit jeder Knopf im Spiel gleich aussieht.
// Schriftgroessen: 8 normal, 6 klein (nur wenn es sonst nicht passt), 12 Knopf gross, 16 Titel, 24 Schlussbild
const ST=(()=>{
 const F={tinte:'#05080f',gold:'#f0d080',text:'#eaf4f8',leise:'#a3bcc8',gruen:'#7dff9a',rot:'#ff7a7a'};
 // Flaechen je Art: oben, unten, Lippe (untere Kante), Glanzkante, Schrift
 const ART={norm:['#24506a','#143247','#0a1d2c','#4f8ba8','#e2f2f8'],gold:['#ffd45e','#e08f1e','#8a4a0c','#fff3b8','#2a1400'],an:['#8a6420','#4e340e','#2a1a06','#e8c060','#fff2c0'],aus:['#222c36','#18202a','#0e141c','#2e3a46','#5c6c7a'],
  rot:['#c04048','#7c1c28','#400c14','#ff8a80','#fff0e8'],gruen:['#3fae62','#1f7040','#0e3c22','#a0ffb8','#f0fff4'],lila:['#6a48a8','#3c2470','#1e1040','#b490ff','#f4ecff']};
 function rund(x,y,w,h,r,c=ctx){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
 const lauf=(x,y,h,a,b,c=ctx)=>{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 // Form eines Knopfes ohne Inhalt. o: art, r Rundung, lippe Hoehe der Unterkante
 function form(x,y,w,h,o={}){const A=ART[o.art]||ART.norm,r=o.r??Math.min(5,h/3),l=o.lippe??Math.min(3,h/7);SPR.mal('f|'+(ART[o.art]?o.art:'norm')+'|'+w+'|'+h+'|'+r+'|'+l,x-2,y-2,w+4,h+5,()=>{
  ctx.fillStyle=F.tinte;rund(x-1,y-1,w+2,h+2.5,r+1);ctx.fill();ctx.fillStyle=A[2];rund(x,y,w,h,r);ctx.fill();
  ctx.fillStyle=lauf(x,y,h-l,A[0],A[1]);rund(x,y,w,h-l,r);ctx.fill();ctx.fillStyle=A[3];ctx.globalAlpha*=.75;ctx.fillRect(x+r,y+.8,w-r*2,1);ctx.globalAlpha/=.75});return A}
 const misst=(t,g)=>t.length*g;
 // Groesste Schrift aus der Liste, die in w passt
 const passt=(t,w,G=[16,12,8,6])=>G.find(g=>misst(t,g)<=w)||G[G.length-1];
 // Knopf mit Text und Zeichen. o: art, sym (Name aus symbol()), g Schriftgroesse, klein (zweite Zeile), hi (ausgewaehlt: heller Rand)
 function knopf(x,y,w,h,t,o={}){const A=form(x,y,w,h,o),my=y+(h-(o.lippe??Math.min(3,h/7)))/2,sw=o.sym?h*.62:0,g=o.g||passt(t,w-10-sw,[8,6]),tx=x+w/2+(o.sym&&t?sw/2:0);
  if(o.hi)rahmen(x,y,w,h,o.r);if(o.sym)symbol(o.sym,t?tx-misst(t,g)/2-sw*.62:x+w/2,my,A[4],Math.min(1.5,h/22));
  if(t)txt(t,tx,my-(o.klein?g/2+5:g/2)+.5,g,A[4],'center',o.art==='gold'?'rgba(255,246,200,.75)':'rgba(0,0,0,.7)');if(o.klein)txt(o.klein,tx,my+g/2-1,6,A[4],'center',null)}
 // Heller, leicht pulsierender Rand um das Ausgewaehlte
 function rahmen(x,y,w,h,r=5,c='#fff2c0'){ctx.save();ctx.globalAlpha*=.7+.3*Math.sin((tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1))*.12);ctx.strokeStyle=c;ctx.lineWidth=1.6;rund(x-1.2,y-1.2,w+2.4,h+2.4,r+1.2);ctx.stroke();ctx.restore()}
 // Tafel: dunkler, runder Grund fuer Texte. o: c Randfarbe, bg Grund, r Rundung
 function tafel(x,y,w,h,o={}){SPR.mal('T|'+w+'|'+h+'|'+(o.r??5)+'|'+(o.bg||'')+'|'+(o.c||'')+'|'+(o.lw||''),x-1,y-1,w+2,h+2,()=>{ctx.fillStyle=o.bg||'rgba(5,13,23,.86)';rund(x,y,w,h,o.r??5);ctx.fill();ctx.strokeStyle=o.c||'#2d5266';ctx.lineWidth=o.lw||1.2;rund(x+.6,y+.6,w-1.2,h-1.2,o.r??5);ctx.stroke()});ctx.lineWidth=o.lw||1.2}
 // Kleine Marke (Pille) mit Text, al 'left' 'center' 'right'. Gibt ihre Breite zurueck
 function marke(t,x,y,o={}){const g=o.g||8,w=misst(t,g)+(o.sym?18:10),h=g+6,X=o.al==='center'?x-w/2:o.al==='right'?x-w:x;ctx.fillStyle=o.bg||'rgba(5,13,23,.88)';rund(X,y,w,h,h/2);ctx.fill();if(o.rand){ctx.strokeStyle=o.rand;ctx.lineWidth=1;ctx.stroke()}
  if(o.sym)symbol(o.sym,X+9,y+h/2,o.c||F.text,.6);txt(t,X+(o.sym?14:5),y+3.5,g,o.c||F.text,'left',null);return w}
 function balken2(x,y,w,h,u,c){ctx.fillStyle=F.tinte;rund(x-1,y-1,w+2,h+2,h/2+1);ctx.fill();ctx.fillStyle='#1c2c3a';rund(x,y,w,h,h/2);ctx.fill();u=clamp(u,0,1);if(u>.02){ctx.fillStyle=c;rund(x,y,Math.max(h,w*u),h,h/2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x+h/2,y+.6,Math.max(0,w*u-h),h*.3)}}
 // Titel mit dicker Tinte
 function gross(t,x,y,g,c=F.gold,al='center'){const b=String(t).length*g;SPR.mal('G|'+t+'|'+g+'|'+c+'|'+al,(al==='center'?x-b/2:al==='right'?x-b:x)-g/2,y-g/2,b+g,g*2.2,()=>{schrift(g);ctx.textAlign=al;ctx.textBaseline='top';ctx.lineJoin='round';ctx.strokeStyle=F.tinte;ctx.lineWidth=g/3.2;ctx.strokeText(t,x,y+g/12);ctx.fillStyle='#000';ctx.fillText(t,x,y+g/8);ctx.fillStyle=c;ctx.fillText(t,x,y)})}
 // Weicher dunkler Schleier an einer Seite, damit Schrift auf dem 3D-Bild lesbar bleibt. seite: l r o u
 function schleier(seite,tief,a=.8){const q=seite==='l'||seite==='r',x0=-OX,x1=W+OX,g=seite==='l'?ctx.createLinearGradient(x0,0,x0+tief,0):seite==='r'?ctx.createLinearGradient(x1,0,x1-tief,0):seite==='o'?ctx.createLinearGradient(0,0,0,tief):ctx.createLinearGradient(0,H,0,H-tief);
  g.addColorStop(0,`rgba(3,7,14,${a})`);g.addColorStop(.55,`rgba(3,7,14,${a*.55})`);g.addColorStop(1,'rgba(3,7,14,0)');ctx.fillStyle=g;if(q)ctx.fillRect(seite==='l'?x0:x1-tief,0,tief,H);else ctx.fillRect(x0,seite==='o'?0:H-tief,CW,tief)}
 btn=function(x,y,w,h,label,hi,dis){knopf(x,y,w,h,label,{art:dis?'aus':hi?'an':'norm',g:misst(label,8)>w-4?6:8})};
 return{F,ART,rund,form,knopf,rahmen,tafel,marke,balken:balken2,gross,schleier,passt,misst}})();
