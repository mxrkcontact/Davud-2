// Fallen Thrones - HUDA: Ansagen im Kampf (Countdown startet, Noch 10 Sekunden, Gestoppt, Matchball, Verlaengerung, Gift, Kopfgeld). Dunkle runde Pille
// mit Farbstrichen links und rechts, schiebt sich kurz von links herein und nach rechts hinaus. Nur Bild.
// banner(s,c,y,d,D,g): Text, Farbe, Oberkante, Bilder seit Beginn, Dauer (0 = bleibt stehen), Schriftgroesse
const HUDA=(()=>{
 const IN=8,AUS=10,ease=u=>1-(1-u)*(1-u);
 function banner(s,c,y,d,D,g=8){const ein=ease(clamp(d/IN,0,1)),aus=D?ease(clamp((D-d)/AUS,0,1)):1,a=Math.min(ein,aus);if(a<=0)return;
  const b=s.length*g+18,h=g+6,x=W/2-b/2;ctx.save();ctx.globalAlpha*=a;ctx.translate((1-ein)*-30+(1-aus)*30,0);
  HUDK.platte(x,y,b,h,{r:h/2});ctx.fillStyle=c;HUDK.pfad(x+3,y+3,4,h-6,2);ctx.fill();HUDK.pfad(x+b-7,y+3,4,h-6,2);ctx.fill();txt(s,W/2,y+3,g,'#ffffff','center',HUDK.DUN);ctx.restore()}
 return{banner}})();
