// Fallen Thrones - HD-Probe: der Kraken neu gezeichnet (Material, Licht, eigene Animation)
// Wird von drawMon in wellen.js aufgerufen, solange der HD-Look an ist. Der alte drawKraken bleibt fuer den Vergleich.
const krRnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const KR_SPOTS=Array.from({length:18},(_,i)=>({x:(krRnd(i)*2-1)*27,y:-6-krRnd(i+40)*62,r:1.5+krRnd(i+80)*3.4}));
// Fangarme: k=0 kurz und vorn ... k=3 lang und aussen. th0 = Startwinkel (0 = senkrecht hoch), arc/curl = Biegung
const KR_ARM=[{len:46,w:6.4,th0:1.18,arc:.75,curl:2.1,bx:8,by:-2,amp:.22},{len:62,w:6,th0:.7,arc:1.35,curl:1.2,bx:15,by:-4,amp:.26},
 {len:76,w:5.4,th0:.22,arc:1.35,curl:2.0,bx:20,by:-6,amp:.3},{len:94,w:5,th0:.42,arc:1.95,curl:1.0,bx:25,by:-6,amp:.24}];
const KR_AB={3:[.46,1],6:[.5,2],1:[.55,2],7:[.36,3],4:[.6,3]};   // welcher Arm ab welcher Bruchstufe fehlt: [Rest, Stufe]
function krArm(c,bx,by,sd,o,pal,back){
 const N=24,sl=o.len/N,P=[];let x=bx,y=by;
 for(let j=0;j<=N;j++){const u=j/N,th=o.th0+o.arc*u+o.curl*u*u*u+Math.sin(o.ph-u*4.4)*o.amp*u;
  P.push({x,y,nx:sd*Math.cos(th),ny:Math.sin(th),w:o.w*Math.pow(1-u,.72)+.8});if(u>=(o.cut||1))break;x+=sd*Math.sin(th)*sl;y-=Math.cos(th)*sl}
 const M=P.length-1;   // abgerissener Arm (o.cut): kuerzer, mit Stumpf
 c.lineJoin='round';c.lineCap='round';
 c.beginPath();c.moveTo(P[0].x-P[0].nx*P[0].w,P[0].y-P[0].ny*P[0].w);
 for(let j=1;j<=M;j++)c.lineTo(P[j].x-P[j].nx*P[j].w,P[j].y-P[j].ny*P[j].w);
 for(let j=M;j>=0;j--)c.lineTo(P[j].x+P[j].nx*P[j].w,P[j].y+P[j].ny*P[j].w);c.closePath();
 c.strokeStyle=OUT;c.lineWidth=1.7;c.stroke();c.fillStyle=pal.under;c.fill();
 // Oberseite in zwei helleren Baendern: das gibt dem Arm Rundung
 for(const[off,wd,col]of[[-.2,1.45,pal.mid],[-.52,.62,pal.lite]]){c.strokeStyle=col;
  for(let j=0;j<M;j++){const a=P[j],b=P[j+1];c.lineWidth=Math.max(.5,(a.w+b.w)*.5*wd);c.beginPath();c.moveTo(a.x+a.nx*a.w*off,a.y+a.ny*a.w*off);c.lineTo(b.x+b.nx*b.w*off,b.y+b.ny*b.w*off);c.stroke()}}
 // Saugnaepfe an der Innenseite
 if(!back)for(let j=2;j<M-2+(M<N?1:0);j+=2){const a=P[j],r=a.w*.34+.25,sx=a.x+a.nx*a.w*.62,sy=a.y+a.ny*a.w*.62;
  c.fillStyle=pal.suck;c.beginPath();c.arc(sx,sy,r,0,7);c.fill();c.fillStyle=pal.suckD;c.beginPath();c.arc(sx,sy,r*.45,0,7);c.fill()}
 if(M<N){const a=P[M],b=P[M-1],an=Math.atan2(a.y-b.y,a.x-b.x),R=a.w;c.save();c.translate(a.x,a.y);c.rotate(an);c.beginPath();c.moveTo(-1,-R-.6);c.lineTo(R*.9,-R*.7);c.lineTo(R*.3,-R*.2);c.lineTo(R*1.2,R*.15);c.lineTo(R*.4,R*.5);c.lineTo(R*.8,R*.9);c.lineTo(-1,R+.6);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke();c.fillStyle=back?'#8a3058':'#e0609a';c.fill();c.fillStyle='#ffe0ec';c.beginPath();c.arc(R*.1,0,R*.32,0,7);c.fill();c.restore()}
 return P}
function drawKrakenHD(m,tint){
 const x=m.x,y=m.y,t=tick,die=m.act==='die',dk=die?clamp(m.at/24,0,1):0,hp=m.maxhp?m.hp/m.maxhp:1,rage=clamp((.4-hp)/.1,0,1);
 // Schlag-Ankuendigung: der juengste Tentakelschlag bestimmt, welche Arme sich aufbaeumen
 let sl=null;if(Wv)for(const p of Wv.proj)if(p.t==='slam'&&(!sl||p.age<sl.age))sl=p;
 let rise=0,side=0;if(sl&&!die){const a=sl.age;side=sl.x<x?-1:1;rise=a<30?ease(a/30):a<40?1-(a-30)/10*1.7:-.7*clamp(1-(a-40)/14,0,1)}
 const anger=die?0:Math.max(rage*.55,sl&&sl.age<44?clamp(sl.age/10,0,1):0);
 // Blick: auf das Schlagziel, sonst auf den naechsten Spieler
 let tg=sl&&sl.age<40?sl:null;if(!tg&&Wv){let bd=1e9;for(const p of Wv.P)if(p&&!p.down&&!p.gone){const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;tg=p}}}
 const br=Math.sin(t*.06),sx=1+.035*br+.05*Math.max(rise,0),sy=1-.03*br+.04*Math.max(rise,0)-(m.flash>0?.05:0),
  ln=m.f*.035+Math.sin(t*.023)*.03-(m.flash>0?m.f*.05:0)+dk*.5,sink=dk*52,mx=x,my=y-4+sink,cl=Math.cos(ln),sn=Math.sin(ln),
  W2=(px,py)=>({x:mx+px*sx*cl-py*sy*sn,y:my+px*sx*sn+py*sy*cl});
 const red=rage>0?.5+.5*Math.sin(t*.25):0,
  pal={under:'#3c1146',mid:'#7c2d82',lite:'#b55fb4',suck:'#f3bfdc',suckD:'#a85a8c'},palB={under:'#280a32',mid:'#55205e',lite:'#7c3a82'};
 // --- Wasserloch
 ctx.save();ctx.translate(x,y+1);ctx.scale(1,.21);{const g=ctx.createRadialGradient(0,0,6,0,0,70);g.addColorStop(0,'rgba(1,8,20,.92)');g.addColorStop(.72,'rgba(5,34,60,.78)');g.addColorStop(1,'rgba(10,60,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.fill()}ctx.restore();
 ctx.save();ctx.lineWidth=1;for(let i=0;i<3;i++){const ph=(t*.011+i/3)%1;ctx.strokeStyle=`rgba(170,235,255,${(1-ph)*.32})`;ctx.beginPath();ctx.ellipse(x,y+1,56+ph*30,11+ph*7,0,0,7);ctx.stroke()}ctx.restore();
 // --- Koerper im Licht-Puffer
 const arm=(c,i,back)=>{const sd=i<4?-1:1,k=i%4,A=KR_ARM[k],lift=(k===1||k===2)&&sd===side?rise:rise*.25;
  krArm(c,x+sd*A.bx,y+A.by+sink*.7,sd,{len:A.len,w:A.w,th0:A.th0*(1-.75*lift)+Math.sin(t*.021+i)*.07+dk*.7,arc:A.arc*(1-.68*lift),curl:A.curl*(1-.5*Math.max(lift,0)),
   ph:t*(.05+dk*.12)+i*1.7,amp:A.amp*(1+dk*2),cut:KR_AB[i]&&BRUCH.st>=KR_AB[i][1]?KR_AB[i][0]:1},back?palB:pal,back)};
 hdSprite(x-116,y-104,232,120,c=>{c.save();c.beginPath();c.rect(x-116,y-104,232,106.5);c.clip();
  for(const i of[3,7,2,6])arm(c,i,true);
  c.save();c.translate(mx,my);c.rotate(ln);c.scale(sx,sy);c.lineJoin='round';
  // Seitenflossen (ab Bruchstufe 2 ist die rechte, ab 3 auch die linke zerfetzt)
  const fl=Math.sin(t*.07)*4;for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*25,-52);if(BRUCH.st>(sd>0?1:2)){c.lineTo(sd*34,-60-fl*.5);c.lineTo(sd*32,-53);c.lineTo(sd*38,-51-fl*.5);c.lineTo(sd*31,-46);c.lineTo(sd*31,-37);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke();c.fillStyle='#4a1856';c.fill();continue}c.quadraticCurveTo(sd*38,-66-fl,sd*47,-58-fl);c.quadraticCurveTo(sd*42,-46,sd*31,-37);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke();c.fillStyle='#4a1856';c.fill();
   c.strokeStyle='rgba(190,110,200,.5)';c.lineWidth=.7;for(let j=0;j<3;j++){c.beginPath();c.moveTo(sd*28,-47+j*3);c.lineTo(sd*(43-j*2),-58-fl+j*5);c.stroke()}}
  // Mantel
  const mantle=()=>{c.beginPath();c.moveTo(-21,0);c.bezierCurveTo(-37,-10,-36,-56,-13,-71);c.bezierCurveTo(-6,-76,6,-76,13,-71);c.bezierCurveTo(36,-56,37,-10,21,0);c.quadraticCurveTo(0,5,-21,0);c.closePath()};
  mantle();c.strokeStyle=OUT;c.lineWidth=1.8;c.stroke();
  {const g=c.createRadialGradient(-9,-53,3,0,-36,47);g.addColorStop(0,'#d484cc');g.addColorStop(.34,'#93399a');g.addColorStop(.74,'#5c1d68');g.addColorStop(1,'#2c0c3a');c.fillStyle=g;c.fill()}
  c.save();mantle();c.clip();
  for(const s of KR_SPOTS){c.fillStyle='rgba(38,8,52,.5)';c.beginPath();c.arc(s.x,s.y,s.r,0,7);c.fill();c.strokeStyle='rgba(255,176,236,.2)';c.lineWidth=.6;c.beginPath();c.arc(s.x,s.y,s.r,3.4,5.4);c.stroke()}
  {const g=c.createRadialGradient(0,-20,2,0,-20,27);g.addColorStop(0,`rgba(255,${150-red*90|0},${220-red*150|0},${.3+red*.25})`);g.addColorStop(1,'rgba(255,150,220,0)');c.fillStyle=g;c.fillRect(-30,-50,60,56)}
  {const g=c.createLinearGradient(0,-18,0,4);g.addColorStop(0,'rgba(20,4,30,0)');g.addColorStop(1,'rgba(20,4,30,.62)');c.fillStyle=g;c.fillRect(-40,-18,80,24)}
  c.save();c.translate(-12,-57);c.rotate(-.55);c.fillStyle='rgba(255,236,250,.3)';c.beginPath();c.ellipse(0,0,9,4.2,0,0,7);c.fill();c.restore();
  c.fillStyle='rgba(255,240,252,.42)';c.beginPath();c.arc(-19,-44,1.9,0,7);c.fill();
  if(BRUCH.st){BRUCH.wunde(c,17,-57,5,5);BRUCH.riss(c,-8,-70,1.5,22,9)}if(BRUCH.st>1){BRUCH.wunde(c,-24,-43,5.5,15);BRUCH.riss(c,25,-32,2.6,20,19)}if(BRUCH.st>2){BRUCH.wunde(c,-3,-58,6.5,25);BRUCH.riss(c,-25,-22,.6,22,35);BRUCH.riss(c,12,-48,.3,16,33)}
  c.restore();
  // Leuchtpunkte ueber den Augen
  for(const sd of[-1,1])for(let j=0;j<4;j++){const px=sd*(5+j*5.4),py=-41-j*1.2-j*j*.5,pu=.55+.45*Math.sin(t*.1+j*1.3+sd),lc=red>0?`255,${110+pu*40|0},90`:'150,246,255';
   c.fillStyle=`rgba(${lc},${.25*pu})`;c.beginPath();c.arc(px,py,2.7,0,7);c.fill();c.fillStyle=`rgba(${lc},${.5+.5*pu})`;c.beginPath();c.arc(px,py,1,0,7);c.fill()}
  // Augen: Blick folgt dem Ziel, Lider blinzeln und ziehen sich beim Angriff zusammen
  const bt=(t+17)%190,blink=die?clamp(dk*2,0,1):bt<8?1-Math.abs(bt-4)/4:0;
  for(const sd of[-1,1]){const ex=sd*12,ey=-27,R=7;let lx=0,ly=0;
   if(tg){const e=W2(ex,ey),dx=tg.x-e.x,dy=tg.y-14-e.y,d=Math.hypot(dx,dy)||1;lx=dx/d*2.5;ly=dy/d*2}
   c.fillStyle='#17041f';c.beginPath();c.ellipse(ex,ey,R+1.9,R+1.6,0,0,7);c.fill();
   const g=c.createRadialGradient(ex-2,ey-2,.8,ex,ey,R);
   if(rage>0){g.addColorStop(0,'#ffe2b4');g.addColorStop(.45,'#ff7a2a');g.addColorStop(.82,'#c0220c');g.addColorStop(1,'#5a0804')}
   else{g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#ffcc3a');g.addColorStop(.82,'#d8780c');g.addColorStop(1,'#7a3604')}
   c.fillStyle=g;c.beginPath();c.arc(ex,ey,R,0,7);c.fill();
   c.save();c.beginPath();c.arc(ex,ey,R,0,7);c.clip();
   c.fillStyle='#0a0410';c.beginPath();c.ellipse(ex+lx,ey+ly,lerp(2.1,.95,anger),5.6,0,0,7);c.fill();
   c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.arc(ex+lx*.4-2.2,ey-2.6,1.4,0,7);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.arc(ex+lx*.4+2,ey+2.5,.7,0,7);c.fill();
   const zu=BRUCH.st>2&&sd>0?.62:0,li=lerp(lerp(3.2,8.2,anger),15,Math.max(zu,blink)),lo=lerp(lerp(1,2.2,anger),15,Math.max(zu,blink));
   c.beginPath();c.moveTo(ex-sd*(R+2),ey-R-2);c.lineTo(ex+sd*(R+2),ey-R-2);c.lineTo(ex+sd*(R+2),ey-R+lo);c.lineTo(ex-sd*(R+2),ey-R+li);c.closePath();c.fillStyle='#6a2476';c.fill();
   c.strokeStyle='#22082c';c.lineWidth=1.3;c.beginPath();c.moveTo(ex+sd*(R+2),ey-R+lo);c.lineTo(ex-sd*(R+2),ey-R+li);c.stroke();c.restore();
   if(BRUCH.st>1&&sd>0)for(const[w,f]of[[3.2,'#22082c'],[1.6,'#f0a8cc']]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(6,-39);c.lineTo(11,-29);c.lineTo(17,-16);c.stroke()}}   // Narbe
  // Maul mit Schnabel
  c.fillStyle='#12031a';c.beginPath();c.ellipse(0,-9,8.5,4.4+anger*1.6,0,0,7);c.fill();
  c.fillStyle='#e6d6ae';c.beginPath();c.moveTo(-3.4,-11.5);c.lineTo(0,-6.2+anger);c.lineTo(3.4,-11.5);c.closePath();c.fill();
  c.fillStyle='#b89c6a';c.beginPath();c.moveTo(-2.4,-5.4+anger*1.6);c.lineTo(0,-8.4+anger*1.2);c.lineTo(2.4,-5.4+anger*1.6);c.closePath();c.fill();
  c.restore();
  for(const i of[1,5,0,4])arm(c,i,false);
  c.restore()},{top:y-82+sink,bot:y+6,edge:1.25,rim:.7,core:.3,tint:tint||null,tintA:tint==='#fff'?.88:.45,flat:tint==='#fff'});
 // --- Wasser vor dem Koerper: er taucht aus dem Loch auf
 ctx.save();ctx.beginPath();ctx.ellipse(x,y+1.5,60,11.5,0,0,Math.PI);ctx.closePath();{const g=ctx.createLinearGradient(0,y+1,0,y+13);g.addColorStop(0,'rgba(4,26,48,.9)');g.addColorStop(1,'rgba(8,46,74,.55)');ctx.fillStyle=g;ctx.fill()}
 ctx.lineCap='round';for(let i=0;i<9;i++){const fx=x-50+i*12.5+Math.sin(t*.05+i*2)*2.2,fy=y+2.2+Math.sin(t*.09+i)*.7,fw=3.5+2*Math.sin(t*.07+i*1.9);
  ctx.strokeStyle=`rgba(214,246,255,${.32+.2*Math.sin(t*.08+i)})`;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(fx-fw,fy);ctx.quadraticCurveTo(fx,fy-1.3,fx+fw,fy);ctx.stroke()}
 ctx.restore();
 // --- Augen gluehen (additiv, staerker beim Angriff und in der Wut-Phase)
 if(!die&&!tint){ctx.save();ctx.globalCompositeOperation='lighter';for(const sd of[-1,1]){const e=W2(sd*12,-27),r=15+anger*7,g=ctx.createRadialGradient(e.x,e.y,1,e.x,e.y,r);
   g.addColorStop(0,rage>0?`rgba(255,70,30,${.3+anger*.3})`:`rgba(255,190,60,${.2+anger*.3})`);g.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=g;ctx.fillRect(e.x-r,e.y-r,2*r,2*r)}ctx.restore()}}
// Tentakelschlag aus der Luft: gleicher Arm wie am Kraken, mit Licht und Schlagschatten
function drawSlamHD(p,q){const x=p.x,y=p.y,pal={under:'#3c1146',mid:'#7c2d82',lite:'#b55fb4',suck:'#f3bfdc',suckD:'#a85a8c'};
 ctx.save();ctx.lineWidth=1.4;for(const k of[1,.6]){ctx.strokeStyle=`rgba(214,246,255,${(1-q)*.55*k})`;ctx.beginPath();ctx.ellipse(x,y,(30+q*26)*k,(11+q*8)*k,0,0,7);ctx.stroke()}ctx.restore();
 hdSprite(x-74,y-122,132,136,c=>krArm(c,x-44,y-112,1,{len:118,w:8,th0:2.74,arc:-.06,curl:1.5,ph:p.age*.5,amp:.1},pal,false),
  {alpha:clamp(1.15-q*1.15,0,1),shadow:true,gy:y,sk:.2,top:y-112,bot:y+6,edge:1.25,rim:.7})}
HDMON.kraken=(m,T,tint)=>drawKrakenHD(m,tint);
