// Fallen Thrones - HUDKO: K.o.-Bildschirm im 3 gegen 3 und im SHOWDOWN. Wer dich erwischt hat, Zeit bis zur Rueckkehr als Balken mit Sekunden,
// ruhiger Hintergrund, kommt weich von unten herein. Nur Bild. Die drei drawKO (warten.js, arena_runden.js, arena_showdown.js) geben nur die Texte.
const HUDKO=(()=>{
 const RT='#ff6070',T=Math.PI*2;
 // o: bild(x,y,w,h) malt den Gegner, titel klein oben, name gross, nf Farbe des Namens, unten kleine Zeile, q Rest 0..1 (1 = gerade besiegt, null = keine Rueckkehr), sek Zahl (0 = keine), t Bilder seit dem K.o.
 function rahmen(x,y,r,o){circ(ctx,x,y,r+1.6,HUDK.DUN);circ(ctx,x,y,r+.6,o.nf||RT);circ(ctx,x,y,r-.6,'#20121a');if(!o.bild)return;ctx.save();ctx.beginPath();ctx.arc(x,y,r-.6,0,T);ctx.clip();o.bild(x-r,y-r*1.2,r*2,r*2.3);ctx.restore()}
 function ko(o){const a=clamp((o.t||99)/14,0,1),e=1-(1-a)*(1-a),dy=(1-e)*16;ctx.save();
  const g=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.75);g.addColorStop(0,'rgba(120,10,30,0)');g.addColorStop(1,'rgba(120,10,30,.38)');ctx.globalAlpha=e;ctx.fillStyle=g;ctx.fillRect(-OX,0,CW,H);   // ruhiger roter Rand
  const w=250,h=30,x=W/2-w/2,y=H-h-6+dy;HUDK.platte(x,y,w,h,{f:'#22121c',r:8});rahmen(x+15,y+h/2,11,o);txt(o.titel,x+31,y+5,6,'#ffb0b8');ANZ.zeile(o.name,x+31,y+15,96,o.nf||'#ffffff','left');
  const bx=x+132,bw=w-132-30,by=y+h/2-3;if(o.q==null){if(o.unten)txt(o.unten,x+31,y-8,6,'#ffb0b8');ctx.restore();return}   // ohne Rueckkehr (Runden, SHOWDOWN): rechts bleibt Platz fuer den ERGEBNIS-Knopf
  ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,by-1,bw+2,8,4);ctx.fill();ctx.fillStyle='#3a1420';HUDK.pfad(bx,by,bw,6,3);ctx.fill();ctx.fillStyle=RT;HUDK.pfad(bx,by,Math.max(6,bw*clamp(1-o.q,0,1)),6,3);ctx.fill();
  if(o.unten)txt(o.unten,bx,by-9,5,'#c8a8b0');if(o.sek)HUDK.gross(String(o.sek),x+w-14,y+h/2-6,12,'#ffffff',1+.25*Math.max(0,1-((o.t||0)%60)/10),HUDK.DUN);ctx.restore()}
 // Bild des Gegners, der dich erwischt hat (me.wm), sonst Gift oder Fass
 const bild=(V,me,t)=>{const m=me.wm,k=m&&V.P[m[0]];return(x,y,w,h)=>{if(k&&WUCHT.bild(k,x,y,w,h,t))return;ctx.save();if(k)drawFighter(ctx,lookC(k.ci,k.evo),x+w/2,y+h,1,WOMIT.pose(k.ci,m[1],t),passK(k.ci,h),{shadow:false,gy:y+h});
  else if(V.am==='ffa'){for(const[a,b,r]of[[.4,.5,.3],[.62,.38,.32],[.5,.7,.34]])circ(ctx,x+a*w,y+b*h,r*w,RUNDEN.C)}
  else{ctx.translate(x+w/2,y+h*.55);ctx.scale(w/30,w/30);ctx.fillStyle=OUT;ctx.fillRect(-9,-13,18,27);ctx.fillStyle='#a8542a';ctx.fillRect(-7.5,-11.5,15,24);ctx.fillStyle='#3a2a20';for(const v of[-7,0,7])ctx.fillRect(-7.5,v-1,15,2)}ctx.restore()}};
 const wer=(V,me)=>{const k=me.wm&&V.P[me.wm[0]];return k?{k,name:k.bot?CHARS[k.ci].short:NAME.von(k.slot),nf:arCol(k)}:{k:null,name:V.am==='ffa'?'IM GIFT':'EINEM FASS',nf:'#ffa060'}};
 return{ko,bild,wer}})();
