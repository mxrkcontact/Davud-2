// Fallen Thrones - HUDKO: K.o.-Bildschirm im 3 gegen 3 und im SHOWDOWN. Wer dich erwischt hat, Zeit bis zur Rueckkehr als Ring oder Balken,
// ruhiger Hintergrund, kommt weich von unten herein. Nur Bild. Die drei drawKO (warten.js, arena_runden.js, arena_showdown.js) geben nur die Texte.
const HUDKO=(()=>{
 const RT='#ff6070',T=Math.PI*2;
 // o: bild(x,y,w,h) malt den Gegner, titel klein oben, name gross, nf Farbe des Namens, unten kleine Zeile, q Rest 0..1 (1 = gerade besiegt), sek Zahl im Ring (0 = keine), t Bilder seit dem K.o.
 function ring(x,y,r,q,sek,d=3,g=8){circ(ctx,x,y,r+d/2+1,HUDK.DUN);circ(ctx,x,y,r-d/2,'#1a0c12');ctx.lineWidth=d;ctx.strokeStyle='#3a1420';ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.stroke();
  ctx.strokeStyle=RT;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,r,-T/4,-T/4+T*clamp(1-q,0,1));ctx.stroke();ctx.lineCap='butt';if(sek)HUDK.gross(String(sek),x+.5,y-g/2,g,'#ffffff',1+.25*Math.max(0,1-((o0.t||0)%60)/10),HUDK.DUN)}
 let o0={};
 function rahmen(x,y,r,o){circ(ctx,x,y,r+1.6,HUDK.DUN);circ(ctx,x,y,r+.6,o.nf||RT);circ(ctx,x,y,r-.6,'#20121a');if(!o.bild)return;ctx.save();ctx.beginPath();ctx.arc(x,y,r-.6,0,T);ctx.clip();o.bild(x-r,y-r*1.2,r*2,r*2.3);ctx.restore()}
 function ko(o){o0=o;const a=clamp((o.t||99)/14,0,1),e=1-(1-a)*(1-a),dy=(1-e)*16;ctx.save();
  if(HUD_NR('ko')===1){const g=ctx.createLinearGradient(0,H-96,0,H);g.addColorStop(0,'rgba(12,2,8,0)');g.addColorStop(1,'rgba(12,2,8,.6)');ctx.globalAlpha=e;ctx.fillStyle=g;ctx.fillRect(-OX,H-96,CW,96);
   const w=236,h=44,x=W/2-w/2,y=H-h-8+dy;HUDK.platte(x,y,w,h,{f:'#3a1220',r:10,rand:'rgba(255,96,112,.55)'});rahmen(x+24,y+h/2,17,o);
   txt(o.titel,x+48,y+9,6,'#ffb0b8');ANZ.zeile(o.name,x+48,y+19,w-96,o.nf||'#ffffff','left');if(o.unten)ANZ.zeile(o.unten,x+48,y+31,w-96,'#c8a8b0','left',6);if(o.q!=null)ring(x+w-23,y+h/2,14,o.q,o.sek,3.2,8)}
  else if(HUD_NR('ko')===2){ctx.globalAlpha=e*.32;ctx.fillStyle='#04080e';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=e;const y=H-58+dy,g=ctx.createLinearGradient(0,y,0,y+58);g.addColorStop(0,'rgba(20,4,10,.0)');g.addColorStop(.3,'rgba(20,4,10,.78)');g.addColorStop(1,'rgba(20,4,10,.92)');ctx.fillStyle=g;ctx.fillRect(-OX,y,CW,58);
   ctx.fillStyle=RT;ctx.globalAlpha=e*.7;ctx.fillRect(-OX,y+16,CW,1);ctx.globalAlpha=e;if(o.q!=null){ring(W/2,y+33,19,o.q,o.sek,4,16);txt('ZURUECK',W/2,y+5,6,'#ffb0b8','center',HUDK.DUN)}
   rahmen(W/2-60,y+33,14,o);txt(o.titel,W/2-80,y+22,6,'#ffb0b8','right');ANZ.zeile(o.name,W/2-80,y+32,110,o.nf||'#ffffff','right');if(o.unten)o.q!=null?ANZ.zeile(o.unten,W/2+30,y+30,130,'#c8a8b0','left',6):ANZ.zeile(o.unten,W/2-80,y+43,150,'#c8a8b0','right',6)}
  else{const g=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.75);g.addColorStop(0,'rgba(120,10,30,0)');g.addColorStop(1,'rgba(120,10,30,.38)');ctx.globalAlpha=e;ctx.fillStyle=g;ctx.fillRect(-OX,0,CW,H);
   const w=250,h=30,x=W/2-w/2,y=H-h-6+dy;HUDK.platte(x,y,w,h,{f:'#22121c',r:8});rahmen(x+15,y+h/2,11,o);txt(o.titel,x+31,y+5,6,'#ffb0b8');ANZ.zeile(o.name,x+31,y+15,96,o.nf||'#ffffff','left');
   const bx=x+132,bw=w-132-30,by=y+h/2-3;if(o.q==null){if(o.unten)txt(o.unten,x+31,y-8,6,'#ffb0b8');ctx.restore();return}ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,by-1,bw+2,8,4);ctx.fill();ctx.fillStyle='#3a1420';HUDK.pfad(bx,by,bw,6,3);ctx.fill();ctx.fillStyle=RT;HUDK.pfad(bx,by,Math.max(6,bw*clamp(1-o.q,0,1)),6,3);ctx.fill();
   if(o.unten)txt(o.unten,bx,by-9,5,'#c8a8b0');if(o.sek)HUDK.gross(String(o.sek),x+w-14,y+h/2-6,12,'#ffffff',1+.25*Math.max(0,1-((o.t||0)%60)/10),HUDK.DUN)}
  ctx.restore()}
 // Bild des Gegners, der dich erwischt hat (me.wm), sonst Gift oder Fass
 const bild=(V,me,t)=>{const m=me.wm,k=m&&V.P[m[0]];return(x,y,w,h)=>{if(k&&WUCHT.bild(k,x,y,w,h,t))return;ctx.save();if(k)drawFighter(ctx,lookC(k.ci,k.evo),x+w/2,y+h,1,WOMIT.pose(k.ci,m[1],t),passK(k.ci,h),{shadow:false,gy:y+h});
  else if(V.am==='ffa'){for(const[a,b,r]of[[.4,.5,.3],[.62,.38,.32],[.5,.7,.34]])circ(ctx,x+a*w,y+b*h,r*w,RUNDEN.C)}
  else{ctx.translate(x+w/2,y+h*.55);ctx.scale(w/30,w/30);ctx.fillStyle=OUT;ctx.fillRect(-9,-13,18,27);ctx.fillStyle='#a8542a';ctx.fillRect(-7.5,-11.5,15,24);ctx.fillStyle='#3a2a20';for(const v of[-7,0,7])ctx.fillRect(-7.5,v-1,15,2)}ctx.restore()}};
 const wer=(V,me)=>{const k=me.wm&&V.P[me.wm[0]];return k?{k,name:k.bot?CHARS[k.ci].short:NAME.von(k.slot),nf:arCol(k)}:{k:null,name:V.am==='ffa'?'IM GIFT':'EINEM FASS',nf:'#ffa060'}};
 return{ko,ring,bild,wer,look:n=>n===undefined?HUD_NR('ko'):(HUD_WAHL.ko=' abc'[n]||'0',n)}})();
