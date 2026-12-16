// Fallen Thrones - HD-Bosse: Leviathan, Ignaroth, Eiswyrm, Magmatitan, Frostriese, Lichkoenig, Arachna
// Reine Optik: jeder Boss hat eine eigene Zeichnung, eigene Animationen und einen eigenen Schlag-Effekt.
// Die Zeichnungen haengen sich ueber HDMON ein (siehe hd.js), die alten bleiben fuer den Vergleich (F2) erhalten.
// Alle Animationen lesen nur Werte, die auch Online-Mitspieler bekommen (m.bm, m.act, Geschosse), damit sie ueberall gleich aussehen.

// ---------------------------------------------------------- GEMEINSAME HELFER
const bHash=i=>{const v=Math.sin(i*91.7+13.3)*43758.5453;return v-Math.floor(v)};
function hdGlow(x,y,r,rgb,a,sy=1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(x,y);ctx.scale(1,sy);const g=ctx.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}
// Auch die Spezialangriffe der zweiten Phase (t='bp_...', r = Vorwarnung) loesen das Ausholen und Zuschlagen aus
function bossSlam(){let sl=null;if(Wv)for(const p of Wv.proj){if(p.t==='slam'){if(!sl||p.age<sl.age)sl=p}
  else if(p.r>0&&p.t!=='bp_wut'&&p.t.startsWith('bp_')){const a=p.age<p.r?p.age/p.r*40:40+p.age-p.r;if(a<54&&(!sl||a<sl.age))sl={x:p.x,y:p.y,age:a}}}return sl}
// Verlauf eines Schlags: 0..1 ausholen, dann kurz unter 0 (durchschlagen), dann zurueck auf 0
function slamRise(sl){if(!sl)return 0;const a=sl.age;return a<30?ease(a/30):a<40?1-(a-30)/10*1.7:-.7*clamp(1-(a-40)/14,0,1)}
const tintO=t=>t?{tint:t,tintA:t==='#fff'?.88:.45,flat:t==='#fff'}:{};
const bBeam=m=>m.act!=='die'&&m.bm&&!(m.bm[3]>1)?m.bm:null;

// ---------------------------------------------------------- SCHLANGEN-BOSSE (Leviathan, Ignaroth, Eiswyrm)
const SERP={
 levia:{kind:'sea',body:'#1f6a7a',dark:'#0e3848',lite:'#52b6c2',belly:'#c4e8da',fin:'#3ae0c0',eye:'#7fffd0',glow:'64,224,255',
  pool:['rgba(1,8,20,.92)','rgba(5,34,60,.78)','rgba(10,60,90,0)'],front:['rgba(4,26,48,.92)','rgba(8,46,74,.55)'],foam:'214,246,255'},
 ignaroth:{kind:'fire',body:'#8a2a14',dark:'#3a0e08',lite:'#d65a2c',belly:'#ffb648',fin:'#ffb020',eye:'#ffe060',glow:'255,122,32',
  pool:['rgba(255,206,96,.95)','rgba(214,66,14,.88)','rgba(70,12,4,0)'],front:['rgba(190,52,10,.94)','rgba(255,140,40,.62)'],foam:'255,236,150'},
 eiswyrm:{kind:'ice',body:'#6a9ac0',dark:'#2a4868',lite:'#c8e4f6',belly:'#f0faff',fin:'#e8f8ff',eye:'#dffcff',glow:'191,244,255',
  pool:['rgba(4,14,34,.94)','rgba(28,70,112,.8)','rgba(120,180,220,0)'],front:['rgba(20,52,88,.92)','rgba(60,112,156,.6)'],foam:'240,252,255'}};
function serpPts(pts,w0,w1,f){const n=pts.length,P=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,u=i/(n-1);
  P.push({x:pts[i][0],y:pts[i][1],tx:dx/L,ty:dy/L,nx:f*dy/L,ny:-f*dx/L,w:w0+(w1-w0)*u,u})}return P}
function serpPath(c,P){c.beginPath();c.moveTo(P[0].x+P[0].nx*P[0].w,P[0].y+P[0].ny*P[0].w);for(let i=1;i<P.length;i++)c.lineTo(P[i].x+P[i].nx*P[i].w,P[i].y+P[i].ny*P[i].w);
 for(let i=P.length-1;i>=0;i--)c.lineTo(P[i].x-P[i].nx*P[i].w,P[i].y-P[i].ny*P[i].w);c.closePath()}
// Ruecken: Flossensegel (Meer), Hornstacheln (Feuer) oder Eiskristalle (Eis)
function serpFins(c,P,V,t,ph,hs=1){const k=V.kind,arch=u=>Math.pow(Math.sin(Math.PI*clamp(u,.04,.96)),.6);c.lineJoin='round';
 if(k==='sea'){const tips=P.map((a,i)=>{const h=(5+3.5*Math.sin(i*.9+t*.09+ph))*arch(a.u)*hs*(BRUCH.weg(i+ph*9|0,.26)?.08:1)+1;return[a.x+a.nx*(a.w+h)-a.tx*h*.5,a.y+a.ny*(a.w+h)-a.ty*h*.5]});
  c.beginPath();c.moveTo(P[0].x+P[0].nx*P[0].w,P[0].y+P[0].ny*P[0].w);for(const q of tips)c.lineTo(q[0],q[1]);for(let i=P.length-1;i>=0;i--)c.lineTo(P[i].x+P[i].nx*P[i].w*.6,P[i].y+P[i].ny*P[i].w*.6);c.closePath();
  c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();c.fillStyle=V.fin;c.fill();
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=.6;for(let i=1;i<P.length;i+=2){c.beginPath();c.moveTo(P[i].x+P[i].nx*P[i].w,P[i].y+P[i].ny*P[i].w);c.lineTo(tips[i][0],tips[i][1]);c.stroke()}}
 else for(let i=1;i<P.length-1;i+=2){const a=P[i],r=bHash(i+ph*7),fire=k==='fire',h=((fire?6.5+r*3:4+r*8)*hs*arch(a.u)+1.5)*(BRUCH.weg(i+ph*9|0,.28)?.3:1),bw=fire?2.6:2+r*1.6,
   bx0=a.x+a.nx*a.w*.8,by0=a.y+a.ny*a.w*.8,sw=fire?h*.55:(r-.5)*h*.5,tx2=bx0+a.nx*h-a.tx*sw,ty2=by0+a.ny*h-a.ty*sw;
  c.beginPath();c.moveTo(bx0-a.tx*bw,by0-a.ty*bw);c.lineTo(tx2,ty2);c.lineTo(bx0+a.tx*bw,by0+a.ty*bw);c.closePath();c.strokeStyle=fire?OUT:'#3f6f9c';c.lineWidth=fire?1.3:.9;c.stroke();
  if(fire){c.fillStyle='#2a0c08';c.fill();c.strokeStyle='rgba(255,150,40,.9)';c.lineWidth=1;c.beginPath();c.moveTo(bx0-a.tx*bw*.7,by0-a.ty*bw*.7);c.lineTo(bx0+a.tx*bw*.7,by0+a.ty*bw*.7);c.stroke()}
  else{const g=c.createLinearGradient(bx0,by0,tx2,ty2);g.addColorStop(0,'#8cc4ea');g.addColorStop(1,'#ffffff');c.fillStyle=g;c.fill()}}}
// Koerper-Schlauch: Bauchband mit Schuppenplatten, heller Ruecken, Schuppenboegen
function serpBody(c,P,V){c.lineJoin='round';c.lineCap='round';serpPath(c,P);c.fillStyle=V.body;c.fill();c.save();c.clip();
 const band=(off,wd,col)=>{c.strokeStyle=col;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];c.lineWidth=(a.w+b.w)*.5*wd;c.beginPath();c.moveTo(a.x+a.nx*a.w*off,a.y+a.ny*a.w*off);c.lineTo(b.x+b.nx*b.w*off,b.y+b.ny*b.w*off);c.stroke()}};
 band(-.62,.9,V.belly);band(.62,.7,V.lite);
 c.lineCap='butt';c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.7;for(const a of P){c.beginPath();c.moveTo(a.x-a.nx*a.w*.2,a.y-a.ny*a.w*.2);c.lineTo(a.x-a.nx*a.w,a.y-a.ny*a.w);c.stroke()}
 c.strokeStyle=V.dark;c.globalAlpha=.45;c.lineWidth=.8;for(const a of P){const an=Math.atan2(a.ty,a.tx);c.beginPath();c.arc(a.x+a.nx*a.w*.3-a.tx*a.w*.3,a.y+a.ny*a.w*.3-a.ty*a.w*.3,a.w*.55,an-1.1,an+1.1);c.stroke()}
 c.globalAlpha=1;if(BRUCH.st&&P.length>12)for(const[u,q,st]of P.length>17?[[.42,.2,1],[.6,-.1,2],[.3,.3,3],[.74,.2,3]]:[[.45,.1,1],[.7,.2,2],[.24,.2,3]]){if(BRUCH.st<st)continue;const a=P[Math.round(u*(P.length-1))];BRUCH.wunde(c,a.x+a.nx*a.w*q,a.y+a.ny*a.w*q,a.w*.46,u*90|0,.7)}   // ausgebrochene Schuppen
 c.restore();serpPath(c,P);c.strokeStyle=OUT;c.lineWidth=1.7;c.stroke()}
// Drachenfluegel (nur Ignaroth)
function serpWing(c,sx,sy,f,fl,far){const E={x:sx-f*16,y:sy-30-fl*8},Wp={x:E.x-f*30,y:E.y-6+fl*14},tips=[{x:Wp.x-f*26,y:Wp.y+16+fl*10},{x:Wp.x-f*8,y:Wp.y+36+fl*6},{x:E.x-f*2,y:E.y+38+fl*3}],base={x:sx-f*4,y:sy+12};
 c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(sx,sy);c.lineTo(E.x,E.y);c.lineTo(Wp.x,Wp.y);let pv=Wp;for(const q of[...tips,base]){c.quadraticCurveTo((pv.x+q.x)/2+f*5,(pv.y+q.y)/2-7,q.x,q.y);pv=q}c.closePath();
 c.strokeStyle=OUT;c.lineWidth=1.5;c.stroke();const g=c.createLinearGradient(sx,sy-30,sx-f*50,sy+30);g.addColorStop(0,far?'#3a0c06':'#7a200c');g.addColorStop(1,far?'#200604':'#3c0e08');c.fillStyle=g;c.fill();
 c.strokeStyle=far?'#2a0a06':'#b04a1c';c.lineWidth=1;for(const q of tips){c.beginPath();c.moveTo(Wp.x,Wp.y);c.lineTo(q.x,q.y);c.stroke()}
 c.strokeStyle=far?'#1c0604':'#2a0c08';c.lineWidth=3.2;c.beginPath();c.moveTo(sx,sy);c.lineTo(E.x,E.y);c.lineTo(Wp.x,Wp.y);c.stroke();
 // Loecher in der Flughaut
 if(BRUCH.st)for(const[u,v,r,st]of[[.52,.2,4.2,1],[.26,.3,4.6,2],[.82,.17,3.6,2],[.98,.36,4,3],[.08,.5,3.4,3]]){if(BRUCH.st<st)continue;const x=sx+(Wp.x-f*14-sx)*u,y=lerp(Math.min(E.y,Wp.y)+6,sy+16,v);c.save();c.beginPath();for(let i=0;i<7;i++){const a=i*.9,d=r*(i%2?.6:1.1);c.lineTo(x+Math.cos(a)*d*.8,y+Math.sin(a)*d*1.3)}c.closePath();c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke();c.globalCompositeOperation='destination-out';c.fill();c.restore()}
 c.fillStyle='#e8d2a8';c.beginPath();c.moveTo(Wp.x-1.6,Wp.y);c.lineTo(Wp.x-f*1,Wp.y-7.5);c.lineTo(Wp.x+1.6,Wp.y);c.fill()}
// Kopf in Kopf-Koordinaten: +x = Schnauze, Maulspitze bei 26/6
function serpHead(c,V,o){const{jaw,charge,t}=o,k=V.kind,jr=jaw*.6,br=BRUCH.st;c.lineJoin='round';c.lineCap='round';
 if(k==='sea'){for(const[ax,ay,a0]of[[-11,-8,-2.5],[-11,3,2.3]]){const sp=.5+.12*Math.sin(t*.07+a0)+charge*.25;c.beginPath();c.moveTo(ax,ay);for(let i=0;i<=4;i++){const an=a0+(i-2)*sp*.5,r=(15+(i%2?0:3))*(br>(ax+ay<-15?[3,0,2,1,2]:[2,1,3,1,3])[i]?.42:1);c.lineTo(ax+Math.cos(an)*r,ay+Math.sin(an)*r*.9)}c.closePath();
   c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();c.fillStyle=V.fin;c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=.6;if(!br)for(let i=0;i<=4;i++){const an=a0+(i-2)*sp*.5;c.beginPath();c.moveTo(ax,ay);c.lineTo(ax+Math.cos(an)*14,ay+Math.sin(an)*12.5);c.stroke()}}}
 else if(k==='fire'){for(const[bx0,by0,L,cv]of[[-9,-10,23,-10],[-3,-12,17,-8]]){BRUCH.horn(c,[bx0-2,by0+2.5],[bx0-L*.5,by0+cv*.2+2],[bx0-L,by0+cv],[bx0-L*.45,by0+cv*.2-6],[bx0+2.5,by0-1.5],L<20?br>0?.42:1:br>2?.3:br>1?.55:1);c.strokeStyle=OUT;c.lineWidth=1.4;c.stroke();
   const g=c.createLinearGradient(bx0,by0,bx0-L,by0+cv);g.addColorStop(0,'#e8d2a8');g.addColorStop(1,'#3a2018');c.fillStyle=g;c.fill()}}
 else for(let i=0;i<5;i++){const bx0=-13+i*4.2,h=(7+bHash(i+3)*8)*(br>[2,0,2,1,1][i]?.32:1),ln2=-.5+i*.18;c.beginPath();c.moveTo(bx0-2,-9);c.lineTo(bx0+Math.sin(ln2)*h-1,-10-h);c.lineTo(bx0+2.4,-9.5);c.closePath();c.strokeStyle='#3f6f9c';c.lineWidth=.9;c.stroke();
   const g=c.createLinearGradient(0,-9,0,-10-h);g.addColorStop(0,'#8cc4ea');g.addColorStop(1,'#fff');c.fillStyle=g;c.fill()}
 // Rachen, beim Aufladen glueht er
 c.fillStyle='#2c0810';c.beginPath();c.moveTo(-5,3);c.lineTo(29,2);c.lineTo(-5+34*Math.cos(jr),5+34*Math.sin(jr));c.closePath();c.fill();
 if(charge>0){const g=c.createRadialGradient(8,7,0,8,7,5+charge*8);g.addColorStop(0,`rgba(255,255,255,${charge*.9})`);g.addColorStop(.4,`rgba(${V.glow},${charge*.7})`);g.addColorStop(1,`rgba(${V.glow},0)`);c.fillStyle=g;c.fillRect(-14,-14,48,44)}
 // Unterkiefer
 c.save();c.translate(-5,5);c.rotate(jr);c.beginPath();c.moveTo(-1,-1.5);c.lineTo(31,.5);c.quadraticCurveTo(33,4,28,6);c.lineTo(9,9.5);c.quadraticCurveTo(0,10,-3,6);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.7;c.stroke();
 {const g=c.createLinearGradient(0,0,0,10);g.addColorStop(0,V.dark);g.addColorStop(1,V.body);c.fillStyle=g;c.fill()}
 c.fillStyle='#f6f0dc';for(let i=0;i<5;i++){c.beginPath();c.moveTo(6+i*5,.2);c.lineTo(7.6+i*5,-3.8);c.lineTo(9.4+i*5,.4);c.closePath();c.fill()}
 c.strokeStyle=V.belly;c.globalAlpha=.6;c.lineWidth=1.8;c.beginPath();c.moveTo(4,7.5);c.lineTo(25,5.4);c.stroke();c.globalAlpha=1;
 if(k==='ice')for(let i=0;i<4;i++){const ix=5+i*5.5,iy=8.8-i*.7,L=5+bHash(i+11)*6;c.beginPath();c.moveTo(ix-1.5,iy);c.lineTo(ix+.3,iy+L);c.lineTo(ix+1.7,iy-.2);c.closePath();c.fillStyle='#e6f6ff';c.fill();c.strokeStyle='#3f6f9c';c.lineWidth=.6;c.stroke()}
 if(k==='fire')for(let i=0;i<2;i++){c.beginPath();c.moveTo(6+i*7,9);c.lineTo(5+i*7,13.5);c.lineTo(10+i*7,8.4);c.closePath();c.fillStyle='#2a0c08';c.fill()}
 if(k==='sea'){c.beginPath();c.moveTo(3,9);c.lineTo(-2,16+Math.sin(t*.08)*1.5);c.lineTo(6,13);c.lineTo(12,8.6);c.closePath();c.fillStyle=V.fin;c.fill();c.strokeStyle=OUT;c.lineWidth=1;c.stroke()}
 c.restore();
 // Schaedel
 c.beginPath();c.moveTo(-16,-8);c.quadraticCurveTo(-9,-15.5,3,-13.5);c.lineTo(14,-11);c.quadraticCurveTo(27,-8,32,-2.5);c.lineTo(31.5,3.6);c.lineTo(5,5.2);c.quadraticCurveTo(-8,8.5,-15.5,3);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.8;c.stroke();
 {const g=c.createLinearGradient(0,-14,0,7);g.addColorStop(0,V.lite);g.addColorStop(.5,V.body);g.addColorStop(1,V.dark);c.fillStyle=g;c.fill()}
 c.fillStyle='#f6f0dc';for(let i=0;i<5;i++){const zl=br>[2,0,1,2,1][i]?5.2:8.4;c.beginPath();c.moveTo(8+i*5,3.9);c.lineTo(9.6+i*5,zl);c.lineTo(11.2+i*5,3.7);c.closePath();c.fill()}
 c.strokeStyle=V.dark;c.globalAlpha=.5;c.lineWidth=.8;for(const[sx,sy]of[[-8,-4],[-3,-7],[-9,1],[-2,0],[16,-5],[21,-3]]){c.beginPath();c.arc(sx,sy,3,-.3,2.2);c.stroke()}c.globalAlpha=1;
 c.fillStyle='#120408';c.beginPath();c.ellipse(28.4,-2.6,1.5,.9,.3,0,7);c.fill();
 if(k==='fire'){c.strokeStyle='rgba(255,170,60,.9)';c.lineWidth=.9;for(const q of[[-12,-2,-8,-5,-9,-8],[18,-8,21,-5,25,-6],[-4,3,0,1,3,2]]){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.lineTo(q[4],q[5]);c.stroke()}}
 if(k==='sea')for(let i=0;i<2;i++){const sw=Math.sin(t*.06+i*1.4)*3;for(const[w,col]of[[2.2,OUT],[1.2,V.belly]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(27-i*4,3.5);c.quadraticCurveTo(31+sw-i*3,14,21+sw*1.6-i*5,23+i*5);c.stroke()}}
 if(br){BRUCH.riss(c,-7,-13,1.2,15,83,.8);if(br>1){BRUCH.riss(c,20,-9,2.2,13,87,.8);BRUCH.wunde(c,-9,-3,2.8,89,.8)}if(br>2){BRUCH.wunde(c,18,-4,3,93,.8);BRUCH.riss(c,2,-12,.9,18,95,.8)}}
 // Auge mit Braue
 const ex=8.5,ey=-5.2;c.fillStyle='#0c0410';c.beginPath();c.ellipse(ex,ey,4.6,3.5,.15,0,7);c.fill();
 {const g=c.createRadialGradient(ex,ey,.3,ex,ey,3.6);g.addColorStop(0,charge>.5?'#ffffff':'#fffbe0');g.addColorStop(.5,V.eye);g.addColorStop(1,V.dark);c.fillStyle=g;c.beginPath();c.ellipse(ex,ey,3.6,2.7,.15,0,7);c.fill()}
 c.fillStyle='#06020a';c.beginPath();c.ellipse(ex+.5,ey,lerp(1,.5,charge),2.5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(ex-1.2,ey-1.1,.8,0,7);c.fill();
 c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.moveTo(2.5,-8.6-charge*.6);c.quadraticCurveTo(9,-10.5,14.5,-6.2+charge*1.2);c.stroke();
 if(br>1)for(const[w,col]of[[2.6,OUT],[1.2,'#ffd8c8']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(5,-11.5);c.lineTo(9.6,-4);c.lineTo(11.6,2.4);c.stroke()}}   // Narbe ueber dem Auge
function drawSerpHD(m,T,tint){const V=SERP[m.t]||SERP.levia,x=m.x,y=m.y,f=m.f,t=tick,die=m.act==='die',dk=die?clamp(m.at/24,0,1):0,
  bm=bBeam(m),bt=bm?bm[2]:0,charge=bm?clamp(bt/44,0,1):0,fire=!!bm&&bt>=48&&bt<76,sl=die?null:bossSlam(),rise=slamRise(sl),tr=Math.max(rise,0),
  h=leviHead(m),mo=leviMouth(m),sink=dk*74,px=x-f*40;
 // Kopf dreht sich um die Maulspitze: so bleibt der Strahl-Ursprung genau dort, wo die Spiellogik ihn erwartet
 let aim=Math.sin(t*.03)*.07-(m.flash>0?.12:0);if(bm)aim=lerp(aim,clamp(Math.atan2(bm[1]-mo.y,(bm[0]-mo.x)*f),-.3,.5),ease(clamp(bt/20,0,1)));
 const ca=Math.cos(aim),sa=Math.sin(aim),jx=fire?rnd(-.7,.7):0,jy=fire?rnd(-.7,.7):0,
  HW=(lx,ly)=>({x:h.x+jx+f*(26+(lx-26)*ca-(ly-6)*sa),y:h.y+jy+6+(lx-26)*sa+(ly-6)*ca}),
  jaw=bm?clamp(bt/26,0,1)*(fire?1:.85):.12+.08*Math.sin(t*.07)+tr*.5,NA=HW(-9,6),sw=Math.sin(t*.04),
  P0=[x-f*66,y+6],P1=[x-f*(34+sw*2),y-80+sw*4],P2=[x-f*4,y+6],P3=[x+f*(22+Math.sin(t*.035)*3-charge*7),y-38],
  T0=[x-f*88,y+6],T1=[x-f*(90+tr*16),y-24-tr*34],T2=[x-f*(108+Math.sin(t*.06)*5-tr*30),y-30-tr*40+Math.sin(t*.05)*3+(rise<0?-rise*46:0)],hump=[],neck=[],tail=[];
 for(let i=0;i<=18;i++)hump.push(bez(P0,P1,P2,i/18));for(let i=0;i<=16;i++)neck.push(bez(P2,P3,[NA.x,NA.y],i/16));for(let i=0;i<=10;i++)tail.push(bez(T0,T1,T2,i/10));
 // --- Becken: Wasser, Lava oder Eisloch
 ctx.save();ctx.translate(px,y+1);ctx.scale(1,.2);{const g=ctx.createRadialGradient(0,0,6,0,0,88);g.addColorStop(0,V.pool[0]);g.addColorStop(.72,V.pool[1]);g.addColorStop(1,V.pool[2]);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,88,0,7);ctx.fill()}ctx.restore();
 ctx.save();ctx.lineWidth=1;for(let i=0;i<3;i++){const ph=(t*.011+i/3)%1;ctx.strokeStyle=`rgba(${V.foam},${(1-ph)*.3})`;ctx.beginPath();ctx.ellipse(px,y+1,72+ph*30,12+ph*7,0,0,7);ctx.stroke()}ctx.restore();
 if(V.kind==='fire')hdGlow(px,y,96,'255,110,30',.32+.08*Math.sin(t*.09),.3);
 // --- Koerper im Licht-Puffer
 hdSprite(x-128,y-146,256,156,c=>{c.save();c.beginPath();c.rect(x-128,y-146,256,149.5);c.clip();c.translate(0,sink);
  const PH=serpPts(hump,4.6,8.4,f),PN=serpPts(neck,8.4,6.8,f),PT=serpPts(tail,4.4,1.5,f);
  if(V.kind==='fire'){const fl=Math.sin(t*.06)-charge*1.2-tr*.8,s0=PN[6];serpWing(c,s0.x-f*7,s0.y-2,f,fl*.9+.3,true);serpWing(c,s0.x,s0.y,f,fl,false)}
  serpFins(c,PT,V,t,3,.6);serpBody(c,PT,V);
  {const e=PT[PT.length-1],k=V.kind;c.save();c.translate(e.x,e.y);c.rotate(Math.atan2(e.ty,e.tx));c.lineJoin='round';c.beginPath();
   if(k==='sea'){c.moveTo(-1,0);c.quadraticCurveTo(6,-9,15,-11);c.quadraticCurveTo(10,-2,11,0);c.quadraticCurveTo(10,2,15,11);c.quadraticCurveTo(6,9,-1,0)}
   else if(k==='fire'){c.moveTo(-1,-1.5);c.lineTo(4,-6);c.lineTo(15,0);c.lineTo(4,6);c.lineTo(-1,1.5)}else{c.moveTo(-1,-1.5);c.lineTo(5,-4.5);c.lineTo(14,0);c.lineTo(5,4.5);c.lineTo(-1,1.5)}
   c.closePath();c.strokeStyle=k==='ice'?'#3f6f9c':OUT;c.lineWidth=1.3;c.stroke();c.fillStyle=k==='sea'?V.fin:k==='fire'?'#2a0c08':'#dff2ff';c.fill();c.restore()}
  serpFins(c,PH,V,t,0);serpBody(c,PH,V);serpFins(c,PN,V,t,1.7,.8);serpBody(c,PN,V);
  c.save();c.translate(h.x+jx,h.y+jy);c.scale(f,1);c.translate(26,6);c.rotate(aim);c.translate(-26,-6);serpHead(c,V,{jaw,charge,t});c.restore();
  c.restore()},Object.assign({top:y-104,bot:y+6,edge:1.25,rim:.7},tintO(tint)));
 // --- Vordergrund des Beckens: der Koerper taucht darin ein
 ctx.save();ctx.beginPath();ctx.ellipse(px,y+1.5,78,12.5,0,0,Math.PI);ctx.closePath();{const g=ctx.createLinearGradient(0,y+1,0,y+14);g.addColorStop(0,V.front[0]);g.addColorStop(1,V.front[1]);ctx.fillStyle=g;ctx.fill()}
 ctx.lineCap='round';for(let i=0;i<12;i++){const fx=px-68+i*12.4+Math.sin(t*.05+i*2)*2.2,fy=y+2.2+Math.sin(t*.09+i)*.7,fw=3.5+2*Math.sin(t*.07+i*1.9);
  ctx.strokeStyle=`rgba(${V.foam},${.34+.2*Math.sin(t*.08+i)})`;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(fx-fw,fy);ctx.quadraticCurveTo(fx,fy-1.3,fx+fw,fy);ctx.stroke()}
 if(V.kind==='ice')for(let i=0;i<9;i++){const ix=px-70+i*17.5+bHash(i)*6,iy=y+4+Math.sin(i*1.3)*4+Math.abs(i-4)*-.9+5,hh=3+bHash(i+5)*4;poly(ctx,[{x:ix-5,y:iy+2},{x:ix-1,y:iy-hh},{x:ix+3,y:iy-hh*.6},{x:ix+6,y:iy+2}],'#3f6f9c');poly(ctx,[{x:ix-4,y:iy+1.4},{x:ix-1,y:iy-hh+1},{x:ix+2.6,y:iy-hh*.6+.8},{x:ix+5,y:iy+1.4}],'#e4f4ff')}
 ctx.restore();
 if(die)return;
 // --- Leuchten: Auge, Rachen beim Aufladen, Glut und Kaeltenebel
 const e=HW(8.5,-5.2);hdGlow(e.x,e.y,8+charge*4,V.glow,.3+charge*.25);
 if(V.kind==='fire'){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const l=(t*.012+bHash(i))%1,ex=px+(bHash(i+20)*2-1)*70+Math.sin(t*.05+i)*5,ey=y-l*90;ctx.fillStyle=`rgba(255,${150+bHash(i+5)*80|0},60,${(1-l)*.8})`;ctx.beginPath();ctx.arc(ex,ey,.8+bHash(i+9),0,7);ctx.fill()}ctx.restore()}
 if(V.kind==='ice'){const n=HW(30,-1),bp=(t%96)/96;ctx.save();if(bp<.6){const q=bp/.6;ctx.globalAlpha=.3*(1-q);ctx.fillStyle='#eefaff';ctx.beginPath();ctx.ellipse(n.x+f*(4+q*20),n.y+2+q*5,4+q*11,3+q*6,0,0,7);ctx.fill()}
  for(let i=0;i<10;i++){const l=(t*.007+bHash(i))%1;ctx.globalAlpha=.7*Math.sin(l*Math.PI);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px+(bHash(i+3)*2-1)*90+Math.sin(t*.03+i)*6,y-110+l*110,.7+bHash(i+6)*.7,0,7);ctx.fill()}ctx.restore()}}
HDMON.levia=drawSerpHD;

// ---------------------------------------------------------- RIESEN (Magmatitan, Frostriese, Lichkoenig): eigene Outfits fuer drawFighter
KIT.magmatitan={spikes:1,
 pal:()=>({au:'#4c382f',af:'#5a453a',hand:'#33251f',lu:'#44322a',ll:'#544032',ft:'#2a1c17'}),
 back(D){D.tf(()=>{const c=D.c;for(const[bx0,by0,L0,a,ab]of[[-5,-15,10,-2.3,2],[-6.5,-10,8,-2.7,1],[-6,-5,6,-3.0,3]]){const L=BRUCH.st<ab?L0:L0*.3;pg(c,[bx0,by0-2,bx0+Math.cos(a)*L,by0+Math.sin(a)*L,bx0,by0+2.4],'#2c1e19',.8);ln(c,bx0-.2,by0-1.4,bx0-.2,by0+1.8,.9,'#ff7a20')}})},
 body(D){const{c,B}=D,T=B.T,pu=.6+.4*Math.sin(tick*.09);torso(c,B,'#463229');
  pg(c,[-B.sw*.7,-T*.9,B.sw*.8,-T*.88,B.ww+B.belly-.6,-T*.5,-B.ww*.6,-T*.52],'#66503f');pg(c,[-B.hw,-3.4,B.hw+.6,-3.6,B.hw+.2,-.4,-B.hw,-.2],'#2a1c17');
  for(const[w,col]of[[2.2,`rgba(255,80,16,${.5*pu+.2})`],[.9,'#ffc860']]){c.strokeStyle=tc(col);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';
   c.beginPath();c.moveTo(1.5,-T*.86);c.lineTo(-.5,-T*.66);c.lineTo(2.6,-T*.5);c.lineTo(.6,-T*.3);c.lineTo(3,-T*.12);c.moveTo(-.5,-T*.66);c.lineTo(-4.5,-T*.56);c.moveTo(2.6,-T*.5);c.lineTo(6,-T*.44);c.stroke()}
  dt(c,1.6,-T*.72,2.3,'#ff9a30',.6);dt(c,1.6,-T*.72,1.2+pu*.5,'#fff0b0')},
 leg(D,hp,kn,ft,dk){const{c,s}=D;seg(c,kn,ft,.12,.88,6.6*s,dk?'#4e3a30':'#5e483b',s);ocirc(c,kn.x,kn.y,3.4*s,dk?'#3a2a23':'#77604e',s);if(!dk)Lp(c,mix(kn,ft,.3),mix(kn,ft,.7),1*s,tc('#ff8a30'))},
 arm(D,sh,el,hd,dk){const{c,s}=D;seg(c,el,hd,.15,.92,6.2*s,dk?'#4e3a30':'#5e483b',s);ocirc(c,el.x,el.y,3*s,dk?'#3a2a23':'#77604e',s);if(!dk)Lp(c,mix(el,hd,.3),mix(el,hd,.75),1*s,tc('#ff8a30'))},
 head(D){const{c}=D,pu=.6+.4*Math.sin(tick*.09+1);
  {const s=BRUCH.st;pg(c,s>1?[-3.5,-5.5,-5,-7.6,-3.4,-7.2,-2.6,-8,-1,-7]:[-3.5,-5.5,-7.5,-10.5,-1,-7],'#2c1e19',.8);pg(c,s?[1.5,-6.5,2,-8.6,3,-7.8,3.8,-8.8,5,-6]:[1.5,-6.5,3,-12.5,5,-6],'#2c1e19',.8)}
  pg(c,[-5.4,-4.6,-2.2,-7.4,3.4,-7,6,-3.4,6.4,1.4,4.4,6,-3.6,6.2,-5.8,1.4],'#4e3a30',1.3);pg(c,[-4.6,-4.4,-1.8,-6.6,3.2,-6.2,5.4,-3.4,.5,-3],'#77604e');
  bx(c,.4,-2.9,5.4,1.9,'#0a0504');bx(c,1,-2.5,4.4,1.1,`rgb(255,${190+pu*50|0},80)`);
  pg(c,[.2,2.2,1.6,3.6,2.8,2.2,4,3.6,5.2,2.2,6,3.4,5.4,4.6,.4,4.8],'#ff7a20');ln(c,-3,-1,-1,2.5,.8,'#ff8a30');ln(c,-1,2.5,-3,4.6,.8,'#ff8a30')},
 front(D){const{c,S,s}=D,x=S.sh.x-D.f*2.4*s,y=S.sh.y-.4*s;for(const d of[-1,0,1])poly(c,[{x:x+d*3.4*s-1.5*s,y:y-3.5*s},{x:x+d*4.4*s,y:y-(9.5-Math.abs(d)*2)*s},{x:x+d*3.4*s+1.5*s,y:y-3.5*s}],tc('#2c1e19'));
  ocirc(c,x,y,5.6*s,'#5e483b',s);circ(c,x-.8*s,y-1.4*s,3.2*s,tc('#806856'));Lp(c,{x:x-2.5*s,y:y+1*s},{x:x+.5*s,y:y+3.4*s},.9*s,tc('#ff8a30'))}};
WPN.magmahammer=(c,Q,s)=>{Lp(c,Q(-9),Q(27),3.2*s,OUT);Lp(c,Q(-9),Q(27),2*s,tc('#6a554a'));
 poly(c,[Q(20,-10.5),Q(36,-10.5),Q(37.5,-7),Q(37.5,7),Q(36,10.5),Q(20,10.5),Q(18.5,7),Q(18.5,-7)],OUT);
 poly(c,[Q(21,-9.5),Q(35.5,-9.5),Q(36.5,-6.5),Q(36.5,6.5),Q(35.5,9.5),Q(21,9.5),Q(19.5,6.5),Q(19.5,-6.5)],tc('#4e3a30'));poly(c,[Q(21.5,-9),Q(35,-9),Q(35,-5),Q(21.5,-5)],tc('#75604f'));
 const pu=.6+.4*Math.sin(tick*.1);for(const[w,col]of[[2.4*s,`rgba(255,80,16,${.35+.35*pu})`],[1*s,'#ffd070']]){Lp(c,Q(23,-3),Q(28,1),w,tc(col));Lp(c,Q(28,1),Q(25,6),w,tc(col));Lp(c,Q(28,1),Q(34,-1),w,tc(col))}
 poly(c,[Q(26,10.5),Q(28.5,15),Q(31,10.5)],tc('#2c1e19'));poly(c,[Q(26,-10.5),Q(28.5,-15),Q(31,-10.5)],tc('#2c1e19'))};
KIT.frostriese={fur:1,cape:1,
 pal:()=>({au:'#8fabc4',af:'#9bb6cc',hand:'#8fabc4',lu:'#3a506c',ll:'#dfe9f2',ft:'#2e4058'}),
 back(D){cape(D,{len:30-BRUCH.st*5,w0:11,w1:18-BRUCH.st*2,rag:6,col:'#40587a',dx:2});const{c,f,s}=D,h=D.hp(-2,3);ribbon(c,h.x,h.y,f,s,{len:13,n:4,w0:6,w1:2,dir:.5,amp:.15,col:'#f4f8fc'})},
 body(D){const{c,B}=D,T=B.T;torso(c,B,'#4f6c8e');pg(c,[-B.sw*.5,-T*.9,B.sw*.8,-T*.88,B.ww-.4,-T*.46,-B.ww*.5,-T*.48],'#6f8fb2');
  ln(c,1,-T*.84,2.6,-T*.5,.8,'#3d5878');ln(c,-1.5,-T*.66,5,-T*.64,.7,'#3d5878');ln(c,1.6,-T*.44,1.2,-T*.2,.7,'#3d5878');
  pg(c,[-B.sw,-T*.95,-B.sw*.2,-T*.98,-B.ww*.4,-T*.4,-B.ww,-T*.45],'#e9f1f8',.7);
  pg(c,[-B.hw-.6,-4,B.hw+1,-4.2,B.hw+.6,-.2,-B.hw-.4,0],'#3a4a5c');dt(c,1.8,-2.2,2,'#bff4ff',.6);dt(c,1.8,-2.2,.9,'#ffffff')},
 skirt(D){const{c,B}=D;pg(c,[-B.hw-.8,-1,B.hw+1,-1.2,B.hw+1.6,5,4,8.2,2.4,5.6,.4,8.8,-1.8,5.6,-3.8,8,-B.hw-1.4,4.6],'#eef4fa',.9);for(let i=0;i<4;i++)ln(c,-4+i*2.8,1,-4.4+i*2.8,4.6,.6,'#b8c8d8')},
 leg(D,hp,kn,ft,dk){const{c,s}=D;seg(c,kn,ft,.3,.98,6.4*s,dk?'#b4c2d0':'#e9f1f8',s);for(let i=0;i<3;i++){const p=mix(kn,ft,.36+i*.2);circ(c,p.x-1.6*s,p.y,1.5*s,tc(dk?'#a8b8c8':'#ffffff'))}},
 arm(D,sh,el,hd,dk){const{c,s}=D;seg(c,el,hd,.3,.9,5.4*s,dk?'#2c3e56':'#3f5878',s);const p=mix(el,hd,.4);Lp(c,{x:p.x-2.6*s,y:p.y},{x:p.x+2.6*s,y:p.y},1.2*s,tc('#bff4ff'))},
 head(D){const{c}=D,br=BRUCH.st;c.save();if(br)c.lineCap='butt';qv(c,...BRUCH.kurz(br>2?.28:br>1?.52:1,-3,-4.5,-12,-6,-10.5,-15),2.6,'#efe6cf',.8);qv(c,...BRUCH.kurz(br>2?.3:br?.5:1,3,-5.5,9.5,-9,6.5,-16.5),2.6,'#efe6cf',.8);c.restore();
  pg(c,[-4.6,-3,-3,-6.4,3.2,-6.4,5.6,-2.6,5.8,2,3,5,-3.6,5,-5,1],'#a9c3d8',1.3);
  dome(c,.2,-2.6,5.9,Math.PI*1.02,Math.PI*1.98,'#3e4e64',1.1);bx(c,-5.6,-3.4,11.6,1.6,'#c9a040');bx(c,2.6,-3,1.6,4.6,'#3e4e64');
  bx(c,.2,-1.3,2.1,1.3,'#0c1420');bx(c,4.3,-1.3,1.4,1.3,'#0c1420');bx(c,.6,-1.1,1.3,.9,'#bff4ff');bx(c,4.5,-1.1,1,.9,'#bff4ff');
  pg(c,[-4.4,1.6,6,1.2,6.6,4.4,5,8,3.6,6,2.4,br>1?7:10.6,.6,7,-1,br>2?7.6:11.4,-2.6,7,-4.4,br?6:8.6,-5.2,4],'#f4f8fc',.9);ln(c,1,3.4,4.6,3.2,.9,'#56677a');bx(c,-1.2,.2,7.6,1.5,'#f4f8fc')},
 front(D){const{c,S,s}=D,x=S.sh.x,y=S.sh.y;const f=D.f,bx0=x-f*3.6*s;poly(c,[{x:bx0-f*4.5*s-1.6*s,y:y-1*s},{x:bx0-f*6.5*s,y:y-8.5*s},{x:bx0-f*4.5*s+1.6*s,y:y-1.2*s}],tc('#bfe4fa'));
  for(let i=0;i<5;i++)circ(c,bx0+(i-2)*1.9*s,y+2.2*s+(i%2)*1.3*s,2.7*s,tc(OUT));for(let i=0;i<5;i++)circ(c,bx0+(i-2)*1.9*s,y+1.9*s+(i%2)*1.3*s,2.2*s,tc(i%2?'#dfe8f0':'#f8fbff'))}};
WPN.frostaxe=(c,Q,s)=>{Lp(c,Q(-10),Q(38),3*s,OUT);Lp(c,Q(-10),Q(38),1.9*s,tc('#5a4636'));for(const t of[-4,6,16])Lp(c,Q(t,-1.2),Q(t+2,1.2),.8*s,tc('#d8e8f4'));
 for(const sd of[-1,1]){const pts=[Q(22,sd*1.5),Q(19,sd*10),Q(24,sd*16),Q(32,sd*17.5),Q(39,sd*12),Q(36,sd*1.5)];c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const p of pts)c.lineTo(p.x,p.y);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.5*s;c.lineJoin='round';c.stroke();
  const a=Q(29,sd*2),b=Q(30,sd*17),g=c.createLinearGradient(a.x,a.y,b.x,b.y);g.addColorStop(0,'#5f93c4');g.addColorStop(.6,'#bfe4fa');g.addColorStop(1,'#ffffff');c.fillStyle=TINT||g;c.fill();Lp(c,Q(24,sd*5),Q(30,sd*12),.7*s,tc('rgba(255,255,255,.7)'))}
 poly(c,[Q(38,-2),Q(46,0),Q(38,2)],tc('#dff4ff'))};
KIT.lich={cape:1,
 pal:()=>({au:'#241833',af:'#ddd4b6',hand:'#ece4c6',lu:'#120a1a',ll:'#120a1a',ft:'#0c0612'}),
 back(D){cape(D,{len:40-BRUCH.st*5,w0:12,w1:24-BRUCH.st*2,rag:8,col:'#140b1d',amp:.22});cape(D,{len:30-BRUCH.st*4,w0:8,w1:15,rag:5,col:'#2a1740',amp:.28,ph:1.3,dx:1});
  D.tf(()=>{const c=D.c,T=D.B.T;const s=BRUCH.st;pg(c,s>1?[-6.5,-T*.8,-7.6,-T-2,-5.6,-T-1,-5,-T-3,-3,-T-1.5]:[-6.5,-T*.8,-9.5,-T-8,-3,-T-1.5],'#1b1026',.8);pg(c,s?[2,-T-1,2.8,-T-3.6,4,-T-2,5.2,-T-3.4,7,-T*.82]:[2,-T-1,4.5,-T-8.5,7,-T*.82],'#1b1026',.8)})},
 body(D){const{c,B}=D,T=B.T,pu=.55+.45*Math.sin(tick*.08);torso(c,B,'#21152d');pg(c,[-.6,-T*.9,5,-T*.86,4.4,-T*.2,-.2,-T*.16],'#07030b');
  {const g=c.createRadialGradient(2.2,-T*.56,0,2.2,-T*.56,5.5);g.addColorStop(0,`rgba(230,190,255,${.9*pu})`);g.addColorStop(.4,`rgba(154,58,255,${.7*pu})`);g.addColorStop(1,'rgba(154,58,255,0)');if(!TINT){c.fillStyle=g;c.fillRect(-1,-T*.9,6,T*.74)}}
  for(let i=0;i<4;i++)qv(c,.2,-T*.8+i*3,3,-T*.86+i*3,5,-T*.76+i*3,1,'#ddd4b6');ln(c,2.2,-T*.9,2.2,-T*.2,1,'#c9c0a2');
  ln(c,-B.sw,-T*.93,-.8,-T*.2,.9,'#c9a040');ln(c,B.sw*.9,-T*.9,5,-T*.2,.9,'#c9a040');pg(c,[-B.hw-.4,-3.4,B.hw+.8,-3.6,B.hw+.6,-.8,-B.hw-.2,-.6],'#3a2450');dt(c,2,-2.2,1.5,'#b060ff',.5)},
 over(D){robe(D,'#21152d',{rag:3.4,n:7,up:-3,fo:5,bo:6});const{c,S,f,s}=D;Lp(c,D.tp(3.4,-1),{x:S.ff.x+f*3*s,y:S.ff.y+1*s},1*s,tc('#c9a040'))},
 arm(D,sh,el,hd,dk){const{c,s}=D,col=tc(dk?'#170e21':'#2c1c3e');seg(c,sh,el,0,1.05,5.2*s,dk?'#170e21':'#2c1c3e',s);const e2=mix(el,hd,.22);poly(c,[{x:el.x-3*s,y:el.y-1*s},{x:el.x+3*s,y:el.y-1*s},{x:e2.x+2.4*s,y:e2.y+3*s},{x:e2.x,y:e2.y+1*s},{x:e2.x-2.4*s,y:e2.y+3.4*s}],col)},
 head(D){const{c}=D,pu=.6+.4*Math.sin(tick*.11);
  {const s=BRUCH.st,h=(y,n)=>s>=n?-7.4:y;pg(c,[-5,-4,-6,h(-11,2),-3.2,-7,-1.6,h(-12.5,3),.4,-7.2,2.4,h(-13.5,1),3.8,-7,6,h(-11,3),5.2,-4],'#2a2330',1)}bx(c,-5,-5.4,10.2,1.8,'#c9a040');dt(c,.4,-4.5,1,'#b060ff');dt(c,-3,-4.5,.6,'#ff4060');dt(c,3.6,-4.5,.6,'#ff4060');
  pg(c,[-4.6,-3.6,-2,-5.6,3.2,-5.4,5.4,-2.4,5.4,1.4,4.2,2.4,4.4,5,-.6,5.6,-2.6,3.4,-4.8,1],'#e6dec2',1.2);pg(c,[-4.6,-3.6,-2,-5.6,3.2,-5.4,5,-3,0,-2.6],'#f3ecd4');
  dt(c,1.6,-.6,1.7,'#09040d');dt(c,4.6,-.6,1.2,'#09040d');dt(c,1.8,-.6,.9+pu*.3,'#c88aff');dt(c,4.6,-.6,.7+pu*.2,'#c88aff');dt(c,1.8,-.6,.4,'#ffffff');
  pg(c,[4.2,1,5,2.4,3.6,2.4],'#09040d');bx(c,.6,3.2,4,.7,'#09040d');for(let i=0;i<4;i++)bx(c,1+i,2.6,.3,1.9,'#09040d');ln(c,-2.6,3.4,.4,3.6,.8,'#b4ab8e')},
 front(D){const{c,S,s}=D,x=S.sh.x,y=S.sh.y-1*s;poly(c,[{x:x-5.4*s,y:y+1*s},{x:x-7.6*s,y:y-7*s},{x:x-2*s,y:y-3*s}],tc('#2a2330'));poly(c,[{x:x+5*s,y:y+1*s},{x:x+6.6*s,y:y-7.4*s},{x:x+1.6*s,y:y-3*s}],tc('#2a2330'));
  ocirc(c,x,y,4.6*s,'#3a2450',s);circ(c,x,y-.4*s,2.6*s,tc('#e6dec2'));circ(c,x-.9*s,y-.6*s,.7*s,tc('#09040d'));circ(c,x+.9*s,y-.6*s,.7*s,tc('#09040d'));Lp(c,{x:x-3.6*s,y:y+3.6*s},{x:x+3.6*s,y:y+3.6*s},1*s,tc('#c9a040'))}};
WPN.lichstaff=(c,Q,s)=>{Lp(c,Q(-16),Q(21),2.8*s,OUT);Lp(c,Q(-16),Q(21),1.7*s,tc('#3a2c28'));for(const t of[-8,2,12])Lp(c,Q(t,-1.1),Q(t+1.5,1.1),.7*s,tc('#c9a040'));
 for(const sd of[-1,1]){const a=Q(20,sd*.6),b=Q(24,sd*6.5),d=Q(31,sd*3.4);c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.strokeStyle=OUT;c.lineWidth=2.6*s;c.stroke();c.strokeStyle=tc('#d8cfb0');c.lineWidth=1.5*s;c.stroke()}
 const o=Q(26),pu=.6+.4*Math.sin(tick*.12);if(!TINT){const g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,9*s);g.addColorStop(0,`rgba(214,160,255,${.55*pu})`);g.addColorStop(1,'rgba(154,58,255,0)');c.fillStyle=g;c.fillRect(o.x-9*s,o.y-9*s,18*s,18*s)}
 poly(c,[Q(22,0),Q(26,-3.4),Q(31,0),Q(26,3.4)],OUT);poly(c,[Q(23,0),Q(26,-2.6),Q(30,0),Q(26,2.6)],tc('#b060ff'));poly(c,[Q(24,0),Q(26,-2.6),Q(26.6,0)],tc('#ecd0ff'))};
Object.assign(WLEN,{magmahammer:38,frostaxe:44,lichstaff:30});
// Jeder Riese: eigener Koerperbau, eigene Grundhaltung (atmet zwischen zwei Posen), eigenes Ausholen und Zuschlagen
const GIANT={
 magmatitan:{C:Object.assign({},MAGMAC,{kit:'magmatitan',wv:'magmahammer',grip:-7,glow:null,spikes:false,body:{sw:9.4,ww:7.6,hw:7,at:5.8,af:5.2,lt:6.2,lf:5.4,ft:3.8,belly:1.4}}),
  idle:[P({lean:.12,hy:1,fa1:.55,fa2:1.25,wa:2.05,ba1:.3,ba2:1.1,fl1:.45,fl2:.1,bl1:-.4,bl2:-.5}),P({lean:.17,hy:2.4,fa1:.6,fa2:1.36,wa:2.12,ba1:.34,ba2:1.2,fl1:.5,fl2:.12,bl1:-.44,bl2:-.5})],
  wind:P({lean:-.22,fa1:2.2,fa2:3.25,wa:4.6,ba1:2.1,ba2:3.2,fl1:.5,fl2:0,bl1:-.5,bl2:-.5,hd:-.2}),hit:P({lean:.6,hy:5.5,fa1:1,fa2:.75,wa:.5,ba1:.8,ba2:.6,fl1:1.05,fl2:.15,bl1:-.75,bl2:-1,hd:.25})},
 frostriese:{C:Object.assign({},FROSTGC,{kit:'frostriese',wv:'frostaxe',grip:-9,glow:null,fur:false,body:{sw:8.8,ww:6.2,hw:6.2,at:5.4,af:4.8,lt:5.8,lf:5,ft:3.6}}),
  idle:[P({lean:.06,fa1:.75,fa2:1.3,wa:1.05,ba1:.2,ba2:.9,fl1:.34,bl1:-.36}),P({lean:.1,hy:1.6,fa1:.8,fa2:1.38,wa:1.12,ba1:.24,ba2:.98,fl1:.38,bl1:-.4})],
  wind:P({lean:-.22,hx:-2.5,fa1:-.7,fa2:-.2,wa:4.5,ba1:.9,ba2:1.8,fl1:.5,bl1:-.45,hd:-.1}),hit:P({lean:.45,hy:3,hx:3,fa1:1.9,fa2:1.6,wa:1.1,ba1:-.7,ba2:-.3,fl1:.85,fl2:.1,bl1:-.7,bl2:-.9,hd:.15})},
 lich:{C:Object.assign({},LICHC,{kit:'lich',wv:'lichstaff',glow:null,cape:null,body:{sw:6.4,ww:4.2,hw:4.6,at:3.6,af:2.1,lt:3.6,lf:3,ft:2.2}}),
  idle:[P({lean:-.03,fa1:.95,fa2:1.95,wa:3.05,ba1:.6,ba2:1.9,fl1:.12,fl2:-.05,bl1:-.04,bl2:-.2}),P({lean:.02,fa1:1.02,fa2:2.02,wa:3.1,ba1:.72,ba2:2.05,fl1:.16,fl2:-.02,bl1:-.02,bl2:-.16})],
  wind:P({lean:-.22,fa1:2.6,fa2:2.9,wa:3.3,ba1:2.4,ba2:2.8,fl1:.2,bl1:-.1,bl2:-.3,hd:-.3}),hit:P({lean:.3,fa1:1.3,fa2:1.2,wa:1.5,ba1:1.1,ba2:1,fl1:.2,bl1:-.1,bl2:-.3,hd:.2})}};
function giantPose(m,G){if(m.act==='die')return lp(HIT,KO,clamp(m.at/16,0,1));
 let p=lp(G.idle[0],G.idle[1],.5+.5*Math.sin(tick*.05));const bm=bBeam(m);
 if(bm)return lp(p,CAST,ease(clamp(bm[2]/8,0,1)));
 const sl=bossSlam();if(sl){const a=sl.age;p=a<26?lp(p,G.wind,ease(a/26)):a<36?lp(G.wind,G.wind,0):a<40?lp(G.wind,G.hit,(a-36)/4):a<47?lp(G.hit,G.hit,0):lp(G.hit,p,ease(clamp((a-47)/8,0,1)))}
 if(m.flash>0)p=lp(p,HIT,.25);return p}
function drawGiantHD(m,T,tint){const G=GIANT[m.t],C=G.C,yb=m.y+giantBob(m),p=giantPose(m,G),die=m.act==='die',S=skel(m.x,yb,m.f,C.scale,p,bodyOf(C),C);
 if(!die&&G.under)G.under(m,S,yb);
 drawFighter(ctx,C,m.x,yb,m.f,p,1,{flash:m.flash,tint:m.frz>0?'#a8dcff':m.ps&&tick%20<6?'#9aff9a':null,shadow:true,gy:m.y,alpha:die?Math.max(0,1-m.at/24):1});
 if(!die&&G.over)G.over(m,S,yb)}
const wTip=(m,S,C,L)=>({x:S.fh.x+m.f*Math.sin(S.wa)*L*C.scale*1.05,y:S.fh.y+Math.cos(S.wa)*L*C.scale*1.05});
// Magmatitan: Glut unter den Fuessen, gluehender Hammerkopf, aufsteigende Funken
GIANT.magmatitan.under=m=>hdGlow(m.x,m.y+2,56,'255,90,20',.3+.1*Math.sin(tick*.1),.26);
GIANT.magmatitan.over=(m,S)=>{const t=tick,C=GIANT.magmatitan.C,hp=wTip(m,S,C,28),sl=bossSlam(),w=sl&&sl.age<40?sl.age/40:0;
 hdGlow(hp.x,hp.y,26+w*18,'255,120,30',.28+.12*Math.sin(t*.1)+w*.3);hdGlow(S.head.x+m.f*6,S.head.y-3,12,'255,190,80',.32);
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const l=(t*.011+bHash(i))%1,ex=m.x+(bHash(i+20)*2-1)*40+Math.sin(t*.05+i)*5,ey=m.y-6-l*125;ctx.fillStyle=`rgba(255,${150+bHash(i+5)*80|0},60,${(1-l)*.8})`;ctx.beginPath();ctx.arc(ex,ey,.8+bHash(i+9),0,7);ctx.fill()}ctx.restore()};
// Frostriese: Raureif und Bodennebel, Schneetreiben, Atemwolken
GIANT.frostriese.under=m=>{const t=tick;ctx.save();ctx.translate(m.x,m.y+2);ctx.scale(1,.24);const g=ctx.createRadialGradient(0,0,4,0,0,60);g.addColorStop(0,'rgba(225,246,255,.36)');g.addColorStop(1,'rgba(225,246,255,0)');ctx.fillStyle=g;ctx.fillRect(-60,-60,120,120);ctx.restore();
 ctx.save();ctx.fillStyle='#eefaff';for(let i=0;i<5;i++){ctx.globalAlpha=.1+.04*Math.sin(t*.03+i);ctx.beginPath();ctx.ellipse(m.x+Math.sin(t*.013+i*1.9)*46,m.y-2-i*1.5,22,5,0,0,7);ctx.fill()}ctx.restore()};
GIANT.frostriese.over=(m,S)=>{const t=tick,C=GIANT.frostriese.C,bp=(t%110)/110,ap=wTip(m,S,C,30);ctx.save();ctx.fillStyle='#ffffff';
 for(let i=0;i<16;i++){const l=(t*.006+bHash(i))%1,a=t*.03+i*2.4,r=26+bHash(i+7)*28;ctx.globalAlpha=.75*Math.sin(l*Math.PI);ctx.beginPath();ctx.arc(m.x+Math.cos(a)*r,m.y-128+l*132+Math.sin(a)*4,.7+bHash(i+3)*.8,0,7);ctx.fill()}
 if(bp<.5){const q=bp*2;ctx.globalAlpha=.3*(1-q);ctx.fillStyle='#eefaff';ctx.beginPath();ctx.ellipse(S.head.x+m.f*(12+q*20),S.head.y+7-q*5,4+q*10,3+q*6,0,0,7);ctx.fill()}ctx.restore();
 hdGlow(ap.x,ap.y,24,'150,220,255',.2+.08*Math.sin(t*.09))};
// Lichkoenig: Runenkreis am Boden, kreisende Seelenflammen, gluehender Stabkristall
GIANT.lich.under=m=>{const t=tick;hdGlow(m.x,m.y+2,48,'154,58,255',.24,.3);ctx.save();ctx.translate(m.x,m.y+2);ctx.scale(1,.3);ctx.globalAlpha=.5+.15*Math.sin(t*.07);ctx.strokeStyle='#b060ff';ctx.lineWidth=1.4;
 for(const r of[42,33]){ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke()}ctx.rotate(t*.012);ctx.lineWidth=1;for(let i=0;i<6;i++){const a=i*1.047;ctx.beginPath();ctx.moveTo(Math.cos(a)*33,Math.sin(a)*33);ctx.lineTo(Math.cos(a+2.094)*33,Math.sin(a+2.094)*33);ctx.stroke()}ctx.restore()};
GIANT.lich.over=(m,S,yb)=>{const t=tick,C=GIANT.lich.C,op=wTip(m,S,C,26),bm=bBeam(m),ch=bm?clamp(bm[2]/48,0,1):0;
 hdGlow(op.x,op.y,16+ch*20,'190,120,255',.4+ch*.4);hdGlow(S.head.x+m.f*6,S.head.y-1,10,'200,140,255',.4);
 for(let i=0;i<3;i++){const a=t*.04+i*2.094,fx=m.x+Math.cos(a)*36,fy=yb-64+Math.sin(a)*10+Math.sin(t*.07+i)*3,fl=Math.sin(t*.4+i*2)*1.2;hdGlow(fx,fy,11,'170,90,255',.45);
  ctx.save();ctx.fillStyle='rgba(200,150,255,.9)';ctx.beginPath();ctx.moveTo(fx-3.4,fy+1);ctx.quadraticCurveTo(fx-3.6,fy-5,fx+fl,fy-10);ctx.quadraticCurveTo(fx+3.6,fy-5,fx+3.4,fy+1);ctx.arc(fx,fy+1,3.4,0,Math.PI);ctx.fill();
  ctx.fillStyle='#f6ecff';ctx.beginPath();ctx.arc(fx,fy,2.1,0,7);ctx.fill();ctx.fillStyle='#1a0a2a';ctx.fillRect(fx-1.3,fy-.6,.9,1);ctx.fillRect(fx+.4,fy-.6,.9,1);ctx.restore()}
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const l=(t*.009+bHash(i))%1;ctx.fillStyle=`rgba(190,120,255,${(1-l)*.7})`;ctx.beginPath();ctx.arc(m.x+(bHash(i+20)*2-1)*26+Math.sin(t*.06+i)*4,yb-4-l*90,.8+bHash(i+9)*.8,0,7);ctx.fill()}ctx.restore()};
HDMON.magmatitan=HDMON.frostriese=HDMON.lich=drawGiantHD;

// ---------------------------------------------------------- SPINNEN (Koenigin Arachna, gleiche Bauart fuer die kleinen Giftspinnen)
function drawSpiderHD(m,T,tint,k,queen){const x=m.x,gy=m.y,f=m.f,t=tick,die=m.act==='die',dk=die?clamp(m.at/20,0,1):0,sl=queen&&!die?bossSlam():null,rise=slamRise(sl),
  wind=!queen&&m.act==='wind'?clamp(m.at/T.wind,0,1):0,up=Math.max(rise,0)+wind*.6,walk=queen?t*.07:m.at*.42,amp=queen?.45:1,bob=Math.sin(t*.08)*.5*k,
  cx=x+f*(4-up*1.2)*k,cy=gy-(8+up*2.4)*k+bob+dk*6*k,ax=x-f*(6.6-up)*k,ay=gy-(10.6-up*1.2)*k+bob*1.4+dk*8*k,
  col=T.col||'#1e1a14',near=shade(col,.3),nearL=shade(col,.52),far=shade(col,.1),mark=queen?'#9aff6a':'#e03838';
 const AB={'2,1':1,'3,-1':2,'1,1':3,'2,-1':3};   // abgebrochene Beine: ab welcher Bruchstufe
 const leg=(c,i,sd)=>{const ab=queen&&BRUCH.st>=(AB[i+','+sd]||9),ph=walk+i*1.7+(sd>0?0:Math.PI),lift=Math.max(0,Math.sin(ph)),hip={x:cx+f*(1.8-i*1.7)*k,y:cy+.6*k};
  let fx=x+f*(18-i*10.6)*k+f*Math.cos(ph)*2*k*amp+(sd<0?f*3*k:0),fy=gy+(sd>0?1.4:-3.2)*k-lift*2.6*k*amp;
  if(i===0&&queen){if(rise>0){fx=lerp(fx,cx+f*(13+sd)*k,rise);fy=lerp(fy,cy-(15+sd*2)*k,rise)}else if(rise<0){fx+=f*6*k*-rise}}
  if(i===0&&wind>0){fx=lerp(fx,cx+f*12*k,wind);fy=lerp(fy,cy-10*k,wind)}
  if(dk>0){fx=lerp(fx,x+f*(3-i*2.2)*k,dk);fy=lerp(fy,gy-(1.5+(i%2)*1.5)*k,dk)}
  const r=ik2(hip,{x:fx,y:fy},11*k,15.5*k,fx>hip.x?-1:1),K=r.e,F=ab?mix(r.e,r.h,.3):r.h,c1=sd>0?near:far;
  c.lineCap='round';c.lineJoin='round';for(const[w,cc]of[[2.2*k+1.5,OUT],[2.2*k,c1]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(hip.x,hip.y);c.lineTo(K.x,K.y);c.stroke()}
  const dx=F.x-K.x,dy=F.y-K.y,L=Math.hypot(dx,dy)||1,nx=-dy/L*1.1*k,ny=dx/L*1.1*k;c.beginPath();c.moveTo(K.x+nx,K.y+ny);c.lineTo(F.x,F.y);c.lineTo(K.x-nx,K.y-ny);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.5;c.stroke();c.fillStyle=c1;c.fill();
  if(ab){c.fillStyle=OUT;c.beginPath();c.arc(F.x,F.y,1.3*k,0,7);c.fill();c.fillStyle='#8ae04a';c.beginPath();c.arc(F.x,F.y,.85*k,0,7);c.fill()}
  if(sd>0){c.strokeStyle=nearL;c.lineWidth=.8*k;c.beginPath();c.moveTo(hip.x,hip.y-.7*k);c.lineTo(K.x,K.y-.7*k);c.stroke()}
  c.fillStyle=OUT;c.beginPath();c.arc(K.x,K.y,1.5*k+.6,0,7);c.fill();c.fillStyle=sd>0?nearL:near;c.beginPath();c.arc(K.x,K.y,1.5*k-.1,0,7);c.fill();
  if(queen&&sd>0){c.fillStyle=mark;c.beginPath();c.arc(K.x,K.y,.6*k,0,7);c.fill()}};
 // weicher Kontaktschatten
 ctx.save();ctx.translate(x-f*2*k,gy+1);ctx.scale(1,.28);{const r=22*k,g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(0,6,18,.55)');g.addColorStop(1,'rgba(0,6,18,0)');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r)}ctx.restore();
 hdSprite(x-33*k,gy-31*k,66*k,35*k,c=>{
  for(let i=3;i>=0;i--)leg(c,i,-1);
  // Hinterleib
  c.save();c.translate(ax,ay);c.rotate(-f*(.3+up*.25));c.scale(f*k*.86,k*.86);const pu=.6+.4*Math.sin(t*.09);
  c.beginPath();c.moveTo(9.5,1.5);c.bezierCurveTo(9,-8,-3,-10.5,-9,-5);c.bezierCurveTo(-12.5,-1.5,-13,3,-11,5.5);c.bezierCurveTo(-5,10,7,8.5,9.5,1.5);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.8/k;c.stroke();
  {const g=c.createRadialGradient(-1,-5,1,-1,0,12);g.addColorStop(0,shade(col,.5));g.addColorStop(.5,shade(col,.18));g.addColorStop(1,shade(col,-.45));c.fillStyle=g;c.fill()}
  c.save();c.clip();c.fillStyle=mark;c.globalAlpha=.55+.45*pu;c.beginPath();c.moveTo(-4,-5.5);c.lineTo(2,-5.5);c.lineTo(-1,-1.5);c.lineTo(2,2.5);c.lineTo(-4,2.5);c.lineTo(-1,-1.5);c.closePath();c.fill();
  if(queen){for(const[sx,sy,r]of[[-7,-2,1],[5,-3,.9],[-6.5,2.5,.8],[5.5,2,.8]]){c.beginPath();c.arc(sx,sy,r,0,7);c.fill()}}
  c.globalAlpha=.3;c.fillStyle='#fff';c.beginPath();c.ellipse(-2,-6.4,5,1.6,-.15,0,7);c.fill();c.globalAlpha=1;
  if(queen&&BRUCH.st){const s=BRUCH.st;BRUCH.wunde(c,-7,-3.4,1.6,7,.34);if(s>1){BRUCH.wunde(c,4.6,-2,1.7,13,.34);BRUCH.riss(c,-2,-8,1.5,8,14,.36)}if(s>2){BRUCH.wunde(c,-3,3.6,2.1,21,.34);BRUCH.riss(c,8,3,3,8,22,.36)}}c.restore();
  c.strokeStyle=shade(col,.4);c.lineWidth=.5;for(let i=0;i<9;i++){const a=Math.PI*(1.08+i*.1),hx0=-1+Math.cos(a)*10.6,hy0=-1+Math.sin(a)*8.6;c.beginPath();c.moveTo(hx0,hy0);c.lineTo(hx0+Math.cos(a)*1.6,hy0+Math.sin(a)*1.6);c.stroke()}
  c.fillStyle=shade(col,-.3);c.beginPath();c.moveTo(-11,3);c.lineTo(-14.5,5);c.lineTo(-10,5.6);c.fill();c.restore();
  // Vorderkoerper und Kopf
  c.save();c.translate(cx,cy);c.rotate(-f*up*.3);c.scale(f*k,k);
  c.beginPath();c.ellipse(0,0,5.8,4.5,0,0,7);c.strokeStyle=OUT;c.lineWidth=1.7/k;c.stroke();{const g=c.createRadialGradient(-1,-2.5,.5,0,0,6.5);g.addColorStop(0,shade(col,.5));g.addColorStop(.6,shade(col,.15));g.addColorStop(1,shade(col,-.4));c.fillStyle=g;c.fill()}
  c.beginPath();c.ellipse(4.6,.8,3.5,3.1,0,0,7);c.stroke();c.fillStyle=shade(col,.2);c.fill();
  const fo=.25+up*.7+(rise<0?.3:0);for(const sd of[-1,1]){c.save();c.translate(6+sd*.5,2.6);c.rotate(-.2-fo*(sd>0?1:.7));c.beginPath();c.moveTo(-1.3,0);c.quadraticCurveTo(-.6,3.6,1.4,5.6);c.quadraticCurveTo(1.6,2.6,1.3,0);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.2/k;c.stroke();c.fillStyle=sd>0?'#efe6cf':'#b9ae90';c.fill();c.restore()}
  for(const[ex,ey,r]of[[6.4,-.6,1],[4.4,-1.5,.95],[7.3,.8,.5],[5.5,.6,.5],[3,-2.3,.5],[6.9,-1.8,.45]]){c.fillStyle='#1a0206';c.beginPath();c.arc(ex,ey,r+.3,0,7);c.fill();c.fillStyle='#ff3a30';c.beginPath();c.arc(ex,ey,r,0,7);c.fill();c.fillStyle='#ffd0c0';c.beginPath();c.arc(ex-r*.3,ey-r*.3,r*.35,0,7);c.fill()}
  if(queen){const s=BRUCH.st;if(s)BRUCH.riss(c,-2,-3.6,1.2,5,44,.3);if(s>2)BRUCH.wunde(c,-1.6,.6,1.3,46,.3);c.translate(.4,-4.3);c.beginPath();c.moveTo(-3.4,0);c.lineTo(-3.6,s>2?-1.4:-3.4);c.lineTo(-1.8,-1.6);c.lineTo(0,s>1?-2:-4.4);c.lineTo(1.8,-1.6);c.lineTo(3.6,s?-1.5:-3.4);c.lineTo(3.4,0);c.closePath();c.strokeStyle='#3a2a00';c.lineWidth=.9/k*2;c.stroke();c.fillStyle='#ffd040';c.fill();c.fillStyle='#e02040';c.beginPath();c.arc(0,-1.3,.6,0,7);c.fill()}
  c.restore();
  for(let i=3;i>=0;i--)leg(c,i,1)},Object.assign({shadow:true,gy,sk:.3,top:gy-24*k,bot:gy+2,edge:clamp(k*.5,.7,1.4),rim:.6},tintO(tint)));
 if(queen&&!die){hdGlow(cx+f*6*k,cy,7*k,'255,60,40',.22+up*.25);
  const dp=(t%70)/70;if(dp<.6){ctx.save();ctx.globalAlpha=.9*(1-dp);ctx.fillStyle='#9aff6a';ctx.beginPath();ctx.arc(cx+f*6.6*k,cy+6*k+dp*dp*30,1.1,0,7);ctx.fill();ctx.restore()}}}
HDMON.arachna=(m,T,tint)=>drawSpiderHD(m,T,tint,3.6,true);
// Die kleinen Giftspinnen bleiben vorerst beim alten Bild: drawSpiderHD(m,T,tint,1,false) zeichnet sie groesser als bisher.

// ---------------------------------------------------------- SCHLAG-EFFEKTE: jeder Boss schlaegt auf seine Art ein
function fxRing(p,q,rgb){ctx.save();ctx.lineWidth=1.4;for(const k of[1,.6]){ctx.strokeStyle=`rgba(${rgb},${(1-q)*.6*k})`;ctx.beginPath();ctx.ellipse(p.x,p.y,(30+q*26)*k,(11+q*8)*k,0,0,7);ctx.stroke()}ctx.restore()}
// Saeule aus Wasser, Feuer oder Seelen: drei ineinander liegende, flackernde Zungen
function fxPillar(p,q,cols,add){const x=p.x,y=p.y,t=tick,gr=clamp(q*4,0,1),H=(70+40*gr)*gr,al=clamp(1.2-q*1.2,0,1);ctx.save();if(add)ctx.globalCompositeOperation='lighter';
 cols.forEach((rgb,li)=>{const w=(17-li*5.5)*(1-q*.35),h=H*(1-li*.14);ctx.beginPath();ctx.moveTo(x-w,y);for(let i=1;i<=8;i++){const u=i/8;ctx.lineTo(x-w*(1-u*.72)+Math.sin(t*.5+i*1.7+li)*2.4*u,y-h*u)}
  ctx.lineTo(x+Math.sin(t*.4+li)*3,y-h-6*(1-li*.3));for(let i=8;i>=1;i--){const u=i/8;ctx.lineTo(x+w*(1-u*.72)+Math.sin(t*.45+i*2.1+li)*2.4*u,y-h*u)}ctx.lineTo(x+w,y);ctx.closePath();
  const g=ctx.createLinearGradient(0,y,0,y-h-6);g.addColorStop(0,`rgba(${rgb},${al*.95})`);g.addColorStop(1,`rgba(${rgb},${al*.3})`);ctx.fillStyle=g;ctx.fill()});
 for(let i=0;i<9;i++){const a=-Math.PI*(.15+.7*bHash(i+p.x)),d=(14+bHash(i+3)*30)*clamp(q*2.2,0,1);ctx.fillStyle=`rgba(${cols[2]},${al*.9})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*d*1.3,y+Math.sin(a)*d*1.7+q*q*40,1.2+bHash(i+6),0,7);ctx.fill()}
 ctx.restore();hdGlow(x,y-12,44,cols[1],al*.32,.7)}
function fxIce(p,q){const x=p.x,y=p.y,gr=ease(clamp(q*5,0,1)),al=clamp(1.6-q*1.6,0,1);fxRing(p,q,'220,246,255');
 hdSprite(x-48,y-80,96,88,c=>{c.lineJoin='round';for(let i=0;i<7;i++){const a=(i-3)*.33+(bHash(i)-.5)*.1,L=(34+bHash(i+4)*34)*gr*(1-Math.abs(i-3)*.12),bw=4+bHash(i+8)*3.5,bx0=x+(i-3)*5.5,tx=bx0+Math.sin(a)*L,ty=y-Math.cos(a)*L;
   c.beginPath();c.moveTo(bx0-bw,y+1);c.lineTo(bx0-bw*.5+Math.sin(a)*L*.55,y-Math.cos(a)*L*.55);c.lineTo(tx,ty);c.lineTo(bx0+bw*.6+Math.sin(a)*L*.45,y-Math.cos(a)*L*.45);c.lineTo(bx0+bw,y+1);c.closePath();c.strokeStyle='#3f6f9c';c.lineWidth=1.2;c.stroke();
   const g=c.createLinearGradient(bx0,y,tx,ty);g.addColorStop(0,'#5f93c4');g.addColorStop(.55,'#bfe4fa');g.addColorStop(1,'#ffffff');c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.7;c.beginPath();c.moveTo(bx0,y);c.lineTo(tx,ty);c.stroke()}},
  {alpha:al,shadow:true,gy:y,sk:.2,top:y-70,bot:y+4,edge:1});hdGlow(x,y-10,40,'170,230,255',al*.25,.7)}
function fxLeg(p,q){const x=p.x,y=p.y,al=clamp(1.3-q*1.3,0,1);fxRing(p,q,'154,255,106');
 hdSprite(x-72,y-134,104,144,c=>{const K={x:x-22,y:y-62},Tp={x:x-60,y:y-130};c.lineCap='round';c.lineJoin='round';for(const[w,col]of[[14,OUT],[11,'#2e281e']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(Tp.x,Tp.y);c.lineTo(K.x,K.y);c.stroke()}
   c.beginPath();c.moveTo(K.x-7,K.y-2);c.lineTo(x,y);c.lineTo(K.x+7,K.y+3);c.closePath();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();c.fillStyle='#2e281e';c.fill();
   c.strokeStyle='#5a4e3a';c.lineWidth=2.4;c.beginPath();c.moveTo(Tp.x+3.6,Tp.y-.6);c.lineTo(K.x+2.6,K.y-4.6);c.stroke();c.lineWidth=.9;c.beginPath();c.moveTo(K.x+1.4,K.y+2);c.lineTo(x-1,y-8);c.stroke();
   c.fillStyle=OUT;c.beginPath();c.arc(K.x,K.y,8,0,7);c.fill();c.fillStyle='#463c2c';c.beginPath();c.arc(K.x,K.y,6.6,0,7);c.fill();c.fillStyle='#9aff6a';c.beginPath();c.arc(K.x,K.y,2.4,0,7);c.fill();
   c.strokeStyle='#463c2c';c.lineWidth=.7;for(let i=0;i<6;i++){const u=.15+i*.14,hx0=K.x+(x-K.x)*u,hy0=K.y+(y-K.y)*u;c.beginPath();c.moveTo(hx0,hy0);c.lineTo(hx0+4-u*2,hy0-2.5);c.stroke()}},
  {alpha:al,shadow:true,gy:y,sk:.2,top:y-130,bot:y+4,edge:1.2});
 ctx.save();for(let i=0;i<10;i++){const a=-Math.PI*bHash(i+p.x),d=(10+bHash(i+3)*26)*clamp(q*2.4,0,1);ctx.globalAlpha=al*.9;ctx.fillStyle=i%3?'#9aff6a':'#e4ffc8';ctx.beginPath();ctx.arc(x+Math.cos(a)*d*1.4,y+Math.sin(a)*d+q*q*18,1+bHash(i+6)*1.2,0,7);ctx.fill()}ctx.restore()}
const FXWATER=['40,150,210','120,215,245','235,252,255'],FXFIRE=['255,70,10','255,170,40','255,245,200'],FXSOUL=['120,40,220','190,120,255','245,230,255'];
function hdSlam(p,q){if(!Wv||Wv.arena)return false;const b=Wv.M.find(m=>MT[m.t]&&MT[m.t].boss&&m.act!=='die')||Wv.M.find(m=>MT[m.t]&&MT[m.t].boss),k=b?MT[b.t].von||b.t:['kraken','magmatitan','frostriese','arachna'][Wv.world||0];
 switch(k){case'kraken':drawSlamHD(p,q);break;case'levia':case'koenig0':fxRing(p,q,'214,246,255');fxPillar(p,q,FXWATER,false);break;
  case'ignaroth':case'magmatitan':case'koenig1':fxRing(p,q,'255,170,80');fxPillar(p,q,FXFIRE,true);break;case'eiswyrm':case'frostriese':case'koenig2':fxIce(p,q);break;
  case'arachna':fxLeg(p,q);break;case'lich':case'koenig3':fxRing(p,q,'190,120,255');fxPillar(p,q,FXSOUL,true);break;default:return false}return true}
