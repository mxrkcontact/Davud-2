// Fallen Thrones - HUDA: Ansagen im Kampf (Countdown startet, Noch 10 Sekunden, Gestoppt, Matchball, Verlaengerung, Gift). Ein Stil wie die Anzeige,
// kurzes Hereinschieben und Hinausschieben. Nur Bild. banner(s,c,y,d,D): Text, Farbe, Oberkante, Bilder seit Beginn, Dauer (0 = bleibt stehen)
const HUDA=(()=>{
 const IN=8,AUS=10,ease=u=>1-(1-u)*(1-u);
 function banner(s,c,y,d,D,g=8){const ein=ease(clamp(d/IN,0,1)),aus=D?ease(clamp((D-d)/AUS,0,1)):1,a=Math.min(ein,aus);if(a<=0)return;
  const b=s.length*g+(HUD_NR('ansage')===3?0:18),h=g+6,x=W/2-b/2;ctx.save();ctx.globalAlpha*=a;
  if(HUD_NR('ansage')===1){const dx=(1-ein)*-30+(1-aus)*30;ctx.translate(dx,0);HUDK.platte(x,y,b,h,{r:h/2});ctx.fillStyle=c;HUDK.pfad(x+3,y+3,4,h-6,2);ctx.fill();HUDK.pfad(x+b-7,y+3,4,h-6,2);ctx.fill();txt(s,W/2,y+3,g,'#ffffff','center',HUDK.DUN)}
  else if(HUD_NR('ansage')===2){const k=ein<1?.6+.4*ein+.12*Math.sin(ein*Math.PI):1-(1-aus)*.3;ctx.translate(W/2,y+h/2);ctx.scale(k,k);const X=-b/2,Y=-h/2,sl=5;
   ctx.beginPath();ctx.moveTo(X+sl,Y);ctx.lineTo(X+b+sl,Y);ctx.lineTo(X+b-sl,Y+h);ctx.lineTo(X-sl,Y+h);ctx.closePath();ctx.lineWidth=2.4;ctx.strokeStyle=HUDK.DUN;ctx.stroke();ctx.fillStyle=HUDK.verlauf(Y,h,c.startsWith('#')?c:'#ffd040',.1,-.35);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(X+sl+2,Y+1,b-6,1);txt(s,0,Y+3,g,'#ffffff','center',HUDK.DUN)}
  else{const dy=(1-ein)*-8+(1-aus)*6,L=(b/2+34)*ein;ctx.translate(0,dy);ctx.fillStyle=c;for(const v of[-1,1]){ctx.fillRect(W/2+v*(b/2+6),y+h/2-1,v*Math.max(0,L-b/2),2)}
   ctx.fillStyle='rgba(2,10,18,.62)';HUDK.pfad(x-6,y,b+12,h,h/2);ctx.fill();txt(s,W/2,y+3,g,c,'center',HUDK.DUN)}
  ctx.restore()}
 return{banner,look:n=>n===undefined?HUD_NR('ansage'):(HUD_WAHL.ansage=' abc'[n]||'0',n)}})();
