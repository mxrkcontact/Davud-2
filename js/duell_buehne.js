// Fallen Thrones - Duell: KAMERA UND TIEFE. Die Kamera geht nah an beide Kaempfer, ferne Ebenen bewegen sich weniger, ganz vorn stehen dunkle Umrisse. Nur Bild
// =====================================================================================
// Spielorte, Treffer und Reichweiten bleiben wie sie sind: nur das fertige Bild wird verschoben und vergroessert. Laeuft auf jedem Geraet fuer sich (auch beim Gast)
const DBUEHNE=(()=>{
 const B=236,LI=-90,RE=570;let z=1,cx=W/2,dy=0,an=false,lt=-1,gG=null,ko=0;
 const Z1=()=>clamp(CW/(CW-70),1.08,1.2);
 // Ziel aus Abstand und Sprunghoehe, weich angefahren (Schritte nach tick, also unabhaengig von der Bildrate)
 function schritt(){const[a,b]=G.F,fern=Math.abs(a.x-b.x),hoch=Math.max(0,B-Math.min(a.y,b.y)),tot=G.F.some(F=>F.act==='ko')&&(G.phase==='end'||G.phase==='go');
  if(G!==gG){gG=G;z=1.02;cx=W/2;dy=0;ko=0;lt=tick}let n=clamp(tick-lt,0,8);lt=tick;
  let zz=clamp(CW*.86/(fern+150),Z1(),1.62);
  if(tot){ko++;zz=Math.max(zz,Math.min(1.85,CW*.9/(fern+150)))}else ko=0;zz=Math.min(zz,Math.max(Z1(),(tot?185:205)/(78+hoch)));if(G.phase==='intro')zz=Math.min(zz,1.02+clamp(G.pt/110,0,1)*.4);if(G.phase==='over')zz=Math.max(Z1(),1.4);
  const s=TOUCH.on?14:0,mx=(a.x+b.x)/2+s,ty=hoch>50?Math.min(16,(hoch-50)*.2):0;
  while(n-->0){z+=(zz-z)*(tot?.09:.055);cx+=(mx-cx)*.09;dy+=(ty-dy)*.1}}
 // Ebene mit Tiefe k: 0 = unendlich fern, 1 = Kampfebene, > 1 = vor der Kampfebene. Nie ueber den Rand der gemalten Kulisse hinaus
 function ebene(k){const q=Math.max(1,1+(z-1)*k),h=CW/2/q;let x=W/2+(cx-W/2)*k;if(k<=1)x=clamp(x,Math.min(W/2,LI+h),Math.max(W/2,RE-h));ctx.translate(W/2,B+dy*k);ctx.scale(q,q);ctx.translate(-x,-B)}
 // ---------------------------------------------------------- VORDERGRUND: dunkle Umrisse an beiden Raendern, je Welt ein Motiv
 const FARBE=['#021a26','#120403','#0a1c38','#030806'];
 const VORN=[
  s=>{for(const[x,h,w]of[[0,74,9],[13,52,8],[-14,60,9],[27,30,7]]){const b=Math.sin(tick*.025+x)*5;poly(ctx,[{x:s*x-w/2,y:0},{x:s*x+b*.4-w*.4,y:-h*.5},{x:s*x+b,y:-h},{x:s*x+b*.4+w*.5,y:-h*.5},{x:s*x+w/2,y:0}],FARBE[0])}},
  s=>{poly(ctx,[{x:-s*30,y:0},{x:-s*30,y:-46},{x:s*4,y:-46},{x:s*8,y:-34},{x:s*26,y:-30},{x:s*12,y:-22},{x:s*8,y:-10},{x:s*18,y:0}],FARBE[1]);for(let i=0;i<9;i++){ctx.strokeStyle=FARBE[1];ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(-s*16+Math.sin(tick*.02)*i*.7,-250+i*14,i%2?2:4.4,8,0,0,7);ctx.stroke()}},
  s=>{for(const[x,h,w,a]of[[-12,78,20,-.1],[8,50,16,.16],[26,28,12,.34]]){ctx.save();ctx.translate(s*x,4);ctx.rotate(s*a);poly(ctx,[{x:-w/2,y:0},{x:-w*.4,y:-h*.7},{x:0,y:-h},{x:w*.4,y:-h*.6},{x:w/2,y:0}],FARBE[2]);ctx.restore()}},
  s=>{poly(ctx,[{x:-s*34,y:0},{x:-s*30,y:-250},{x:-s*12,y:-250},{x:-s*10,y:-120},{x:s*20,y:-166},{x:s*22,y:-162},{x:-s*8,y:-96},{x:-s*6,y:-30},{x:s*10,y:0}],FARBE[3]);for(const[x,h]of[[18,15],[25,22],[32,12]])poly(ctx,[{x:s*x-2,y:0},{x:s*(x+4),y:-h},{x:s*x+3,y:0}],FARBE[3])}];
 function vorn(wd){for(const s of[-1,1]){const rand=W/2+s*CW/2;ctx.save();ctx.globalAlpha=.9;ctx.translate(rand+s*Math.max(-6,-s*(cx-W/2)*(z-.3)*.55),H+4);ctx.scale(z*.95,z*.95);VORN[wd](-s);ctx.restore()}}
 // Lichtschein auf dem Boden unter den Kaempfern und dunkler Bildrand
 let rk='',rb=null;const RF=['0,12,24','24,4,0','4,14,40','0,8,6'],LF=['150,240,255','255,150,70','210,235,255','190,255,170'];
 const LB=[];function licht(wd){let b=LB[wd];if(!b){b=LB[wd]=document.createElement('canvas');b.width=96;b.height=24;const c=b.getContext('2d'),g=c.createRadialGradient(48,0,2,48,0,48);g.addColorStop(0,`rgba(${LF[wd]},.3)`);g.addColorStop(1,`rgba(${LF[wd]},0)`);c.translate(0,12);c.scale(1,.25);c.fillStyle=g;c.fillRect(0,-48,96,96)}
  for(const F of G.F)ctx.drawImage(b,F.x-46,B-7,92,20)}
 function rand(wd){const k=wd+'|'+CW;if(k!==rk){rk=k;rb=document.createElement('canvas');rb.width=Math.ceil(CW/2);rb.height=H/2;const c=rb.getContext('2d'),g=c.createRadialGradient(CW/4,H/4*1.2,H*.22,CW/4,H/4,CW*.32);g.addColorStop(0,`rgba(${RF[wd]},0)`);g.addColorStop(1,`rgba(${RF[wd]},.6)`);c.fillStyle=g;c.fillRect(0,0,rb.width,rb.height)}ctx.drawImage(rb,-OX,0,CW,H)}
 return{schritt,ebene,vorn,licht,rand,
  start(){an=true;schritt()},ende(){an=false},an:()=>an,stand:()=>({z,cx,dy})}})();
