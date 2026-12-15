// Fallen Thrones - Helden-Outfits: jeder Held hat eigene Kleidung, Kopf, Ruestung und Waffe
// KIT[name] haengt sich in drawFighter ein:
//   pal(C)  -> Farben fuer Arme/Beine        back(D) -> hinter dem Koerper (Umhang, Haare ...)
//   body(D) -> Rumpf (Rumpf-Koordinaten)      skirt(D)-> ueber den Beinen (Rumpf-Koordinaten)
//   over(D) -> Robe ueber den Beinen (Welt)   head(D) -> Kopf (Kopf-Koordinaten)
//   arm/leg(D,a,b,c,dunkel) -> Schienen etc.  front(D)-> ganz vorn (Schulterstueck ...)
// Rumpf-Koordinaten: Huefte = 0/0, Hals = 0/-T, +x zeigt nach vorn. Kopf-Koordinaten: Mitte = 0/0, +x = Gesicht.

// ---------------------------------------------------------- KLEINE ZEICHEN-HELFER (lokale Koordinaten)
function pg(c,a,col,ol){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();if(ol){c.strokeStyle=OUT;c.lineWidth=ol*2;c.stroke()}c.fillStyle=tc(col);c.fill()}
function ln(c,x0,y0,x1,y1,w,col){c.strokeStyle=tc(col);c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}
function dt(c,x,y,r,col,ol){if(ol){c.fillStyle=OUT;c.beginPath();c.arc(x,y,r+ol,0,7);c.fill()}c.fillStyle=tc(col);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function bx(c,x,y,w,h,col){c.fillStyle=tc(col);c.fillRect(x,y,w,h)}
function qv(c,x0,y0,cx,cy,x1,y1,w,col,ol){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);if(ol){c.strokeStyle=OUT;c.lineWidth=w+ol*2;c.stroke()}c.strokeStyle=tc(col);c.lineWidth=w;c.stroke()}
function dome(c,x,y,r,a0,a1,col,ol){c.beginPath();c.arc(x,y,r,a0,a1);c.closePath();if(ol){c.strokeStyle=OUT;c.lineWidth=ol*2;c.stroke()}c.fillStyle=tc(col);c.fill()}
function seg(c,a,b,t0,t1,w,col,s){part(c,mix(a,b,t0),mix(a,b,t1),w,col,s)}
// Band, das nach hinten weht (Welt-Koordinaten). dir: 0 = haengt nach unten, 1.57 = waagerecht nach hinten, 3.14 = nach oben
function ribbon(c,x,y,f,s,o){const n=o.n||5,sl=o.len/n*s,L=[],R=[];let px=x,py=y,dx=0,dy=1;
 for(let i=0;i<=n;i++){const u=i/n,w=(o.w0+(o.w1-o.w0)*u)*s*.5,an=o.dir+(o.curl||0)*u+Math.sin(tick*(o.sp||.13)-i*.9+(o.ph||0))*(o.amp??.3)*(.25+u);
  dx=-f*Math.sin(an);dy=Math.cos(an);L.push([px-dy*w,py+dx*w]);R.push([px+dy*w,py-dx*w]);if(i<n){px+=dx*sl;py+=dy*sl}}
 const pts=L.slice();
 if(o.rag){const a=L[n],b=R[n],m=o.rag;for(let j=1;j<m;j++){const t=j/m,e=(j%2?1:-.5)*2.4*s;pts.push([a[0]+(b[0]-a[0])*t+dx*e,a[1]+(b[1]-a[1])*t+dy*e])}}
 for(let i=n;i>=0;i--)pts.push(R[i]);
 c.save();if(o.a)c.globalAlpha*=o.a;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const q of pts)c.lineTo(q[0],q[1]);c.closePath();
 if(o.ol!==0){c.strokeStyle=OUT;c.lineWidth=(o.ol||.8)*2*s;c.stroke()}c.fillStyle=tc(o.col);c.fill();c.restore();return{x:px,y:py}}
function cape(D,o){const{c,C,S,f,s}=D;return ribbon(c,S.neck.x-f*(o.dx??2.5)*s,S.neck.y+(o.dy??1.5)*s,f,s,{len:o.len,n:6,w0:o.w0,w1:o.w1,dir:(o.dir??.2)+D.wind*.7,amp:o.amp??.16,ph:o.ph||0,col:o.col||C.cape,rag:o.rag,curl:o.curl,a:o.a})}
// Standard-Rumpf (Rumpf-Koordinaten)
function torso(c,B,col,ol=1.3){const T=B.T;pg(c,[-B.sw,-T*.95,-B.ww,-T*.45,-B.hw,0,B.hw,0,B.ww+B.belly,-T*.4,B.sw*B.ch,-T*.92,B.sw*.25,-T-.6],col,ol)}
// Robe/Rock ueber beiden Beinen (Welt-Koordinaten): von der Huefte bis zu den Fuessen, gezackter Saum
function robe(D,col,o={}){const{c,S,f,s}=D,fw=(a,b)=>a.x*f>=b.x*f?a:b,bw=(a,b)=>a.x*f<b.x*f?a:b,up=o.up??1.6;
 const kF=fw(S.fk,S.bk),kB=bw(S.fk,S.bk),fF=fw(S.ff,S.bf),fB=bw(S.ff,S.bf),a=D.tp(-(o.bw??4.4),-2),b=D.tp(o.fw??4.6,-2),n=o.n||5;
 const p0={x:fF.x+f*(o.fo??3.6)*s,y:fF.y-up*s},p1={x:fB.x-f*(o.bo??3.4)*s,y:fB.y-up*s};
 const pts=[a.x,a.y,b.x,b.y,kF.x+f*(o.kf??3.4)*s,kF.y,p0.x,p0.y];
 for(let j=1;j<n;j++){const t=j/n;pts.push(p0.x+(p1.x-p0.x)*t,p0.y+(p1.y-p0.y)*t+(j%2?(o.rag??1.8):-.4)*s+Math.sin(tick*.1+j)*.4*s)}
 pts.push(p1.x,p1.y,kB.x-f*(o.kb??3.4)*s,kB.y);pg(c,pts,col,.9*s)}

// ---------------------------------------------------------- HELDEN-WAFFEN
// Q(t,u): Punkt auf der Waffe. t = Abstand von der Hand Richtung Spitze, u = quer dazu (minus = Schneide-Seite)
const WPN={
 longsword(c,Q,s,C){const st='#cfd6df';Lp(c,Q(-5),Q(1.5),2.3*s,'#2a2220');circ(c,Q(-5.6).x,Q(-5.6).y,1.6*s,'#c9a040');Lp(c,Q(2,-4.6),Q(2,4.6),2*s,OUT);Lp(c,Q(2,-4.2),Q(2,4.2),1.3*s,'#c9a040');
  poly(c,[Q(2.6,-2),Q(27,-1.5),Q(32,0),Q(27,1.5),Q(2.6,2)],OUT);poly(c,[Q(3,-1.5),Q(27,-1.1),Q(31,0),Q(27,1.1),Q(3,1.5)],st);Lp(c,Q(4),Q(26),.7*s,'#7f8794');Lp(c,Q(5,-.9),Q(26,-.8),.5*s,'#f4f8ff')},
 maul(c,Q,s,C){Lp(c,Q(-8),Q(29),3.6*s,OUT);Lp(c,Q(-8),Q(29),2.4*s,'#5a3a22');for(const t of[-5,2,9])Lp(c,Q(t,-1.3),Q(t,1.3),1*s,'#2a1a10');
  poly(c,[Q(19,-9.5),Q(34,-9.5),Q(35,-4),Q(35,4),Q(34,9.5),Q(19,9.5),Q(18,4),Q(18,-4)],OUT);poly(c,[Q(20,-8.6),Q(33,-8.6),Q(34,-4),Q(34,4),Q(33,8.6),Q(20,8.6),Q(19,4),Q(19,-4)],'#5d6068');
  poly(c,[Q(20,-8.6),Q(33,-8.6),Q(34,-4),Q(19,-4)],'#868a94');poly(c,[Q(24.5,-8.6),Q(28.5,-8.6),Q(28.5,8.6),Q(24.5,8.6)],'#3a3c42');
  Lp(c,Q(21,2),Q(23,6),.7*s,C.acc);Lp(c,Q(30,-2),Q(32,3),.7*s,C.acc);poly(c,[Q(34,-2),Q(38,0),Q(34,2)],'#3a3c42')},
 greataxe(c,Q,s,C){Lp(c,Q(-9),Q(33),3.2*s,OUT);Lp(c,Q(-9),Q(33),2*s,'#4a2e1c');for(const t of[-6,-2,10,14])Lp(c,Q(t,-1.1),Q(t,1.1),.9*s,C.acc);
  poly(c,[Q(20,1),Q(16,-11),Q(25,-16.5),Q(35,-11),Q(31,1)],OUT);poly(c,[Q(21,0),Q(17.4,-10.4),Q(25,-15.2),Q(33.6,-10.4),Q(30,0)],'#aab2bd');poly(c,[Q(17.4,-10.4),Q(25,-15.2),Q(33.6,-10.4),Q(25,-12.4)],'#f0f4f8');
  poly(c,[Q(22,-1),Q(19,8.4),Q(25,11.6),Q(32,8.4),Q(29,-1)],OUT);poly(c,[Q(22.8,0),Q(20.2,7.8),Q(25,10.4),Q(30.8,7.8),Q(28.4,0)],'#8a929d');Lp(c,Q(20.6,8),Q(30.4,8),.7*s,'#e0e6ee');
  poly(c,[Q(32,-1.4),Q(38.5,0),Q(32,1.4)],'#e0d6b8');circ(c,Q(25.5).x,Q(25.5).y,1.5*s,C.acc)},
 kris(c,Q,s,C){Lp(c,Q(-3),Q(1),2.1*s,'#1a1420');Lp(c,Q(1,-2.4),Q(1,2.4),1.4*s,C.acc);
  poly(c,[Q(1.4,-1.5),Q(5,-.5),Q(8,-1.9),Q(15,0),Q(8.4,.7),Q(5,1.8),Q(1.4,1.5)],OUT);poly(c,[Q(1.8,-1),Q(5,-.1),Q(8,-1.3),Q(13.6,0),Q(8.4,.3),Q(5,1.3),Q(1.8,1)],'#c9d0d9');Lp(c,Q(3),Q(12.5),.5*s,C.acc)},
 nordspear(c,Q,s,C,f){Lp(c,Q(-16),Q(40),2.9*s,OUT);Lp(c,Q(-16),Q(40),1.7*s,'#6a4428');Lp(c,Q(-16),Q(-13),2.2*s,'#8a8f98');for(const t of[33,35.5])Lp(c,Q(t,-1.3),Q(t,1.3),1*s,C.acc);
  poly(c,[Q(37,-3.4),Q(44,-2.6),Q(52,0),Q(44,2.6),Q(37,3.4),Q(39,0)],OUT);poly(c,[Q(38.2,-2.6),Q(44,-1.9),Q(50.4,0),Q(44,1.9),Q(38.2,2.6),Q(40,0)],'#d8eeff');Lp(c,Q(40.5),Q(49),.6*s,'#8fb4cc');
  const a=Q(34.5,.5);ribbon(c,a.x,a.y,f,s,{len:10,n:4,w0:3,w1:1,dir:.9,amp:.45,col:C.acc,ol:.5})},
 reaper(c,Q,s,C){Lp(c,Q(-9),Q(37),3.3*s,OUT);Lp(c,Q(-9),Q(37),2*s,'#2a2420');for(const t of[-6,12,16])Lp(c,Q(t,-1.2),Q(t,1.2),.9*s,'#6a6258');
  const p0=Q(36,1.5),p1=Q(49,-8),p2=Q(31,-27),q1=Q(37,-11),q0=Q(33,-4);
  c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo(p1.x,p1.y,p2.x,p2.y);c.quadraticCurveTo(q1.x,q1.y,q0.x,q0.y);c.closePath();c.strokeStyle=OUT;c.lineWidth=1.8*s;c.stroke();c.fillStyle=tc('#b9c8b2');c.fill();
  c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo(p1.x,p1.y,p2.x,p2.y);c.strokeStyle=tc(C.acc);c.lineWidth=.9*s;c.stroke();
  circ(c,Q(36).x,Q(36).y,2.3*s,OUT);circ(c,Q(36).x,Q(36).y,1.7*s,'#d8cfb0');circ(c,Q(36.4,-.4).x,Q(36.4,-.4).y,.6*s,'#000')},
 saber(c,Q,s,C){Lp(c,Q(-3),Q(1.5),2*s,'#1a1014');c.strokeStyle=tc('#e0b040');c.lineWidth=1*s;c.beginPath();{const a=Q(-2.5,-.6),b=Q(-.5,-4),d=Q(2,-1);c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.stroke()}Lp(c,Q(1.6,-2.6),Q(1.6,2.2),1.2*s,'#e0b040');
  const p0=Q(2),p1=Q(15,2.6),p2=Q(26,-2);c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo(p1.x,p1.y,p2.x,p2.y);c.strokeStyle=OUT;c.lineWidth=3.4*s;c.stroke();c.strokeStyle=tc('#e8dede');c.lineWidth=2*s;c.stroke();
  const r0=Q(3,.6),r1=Q(15,3.3),r2=Q(25,-1.4);c.beginPath();c.moveTo(r0.x,r0.y);c.quadraticCurveTo(r1.x,r1.y,r2.x,r2.y);c.strokeStyle=tc('#c01828');c.lineWidth=.6*s;c.stroke()},
 angelglaive(c,Q,s,C,f){Lp(c,Q(-11),Q(30),3*s,OUT);Lp(c,Q(-11),Q(30),1.8*s,'#e8e4d8');Lp(c,Q(-11),Q(-8),2.4*s,'#d4b050');for(const t of[4,7])Lp(c,Q(t,-1.2),Q(t,1.2),.9*s,'#d4b050');
  poly(c,[Q(27,-4.2),Q(31,-2),Q(31,2),Q(27,3.4),Q(29,0)],'#d4b050');
  poly(c,[Q(29,-3.4),Q(44,-2.2),Q(50,.4),Q(44,2),Q(29,2.4)],OUT);poly(c,[Q(30,-2.6),Q(44,-1.5),Q(48.4,.3),Q(44,1.3),Q(30,1.7)],'#eef1f8');Lp(c,Q(31,-1.6),Q(44,-.9),.6*s,'#fff');
  poly(c,[Q(31,-2.6),Q(35,-7),Q(36.5,-2.4)],'#c0c6d4');circ(c,Q(28.6).x,Q(28.6).y,1.7*s,'#6fa8ff');circ(c,Q(28.3,-.4).x,Q(28.3,-.4).y,.6*s,'#fff');
  const a=Q(26,.8);ribbon(c,a.x,a.y,f,s,{len:11,n:4,w0:2.4,w1:.8,dir:.8,amp:.45,col:C.acc,ol:.5})},
 rootstaff(c,Q,s,C){const w='#5a3c22',k=(a,b,wd,col)=>Lp(c,a,b,wd*s,col);
  for(const[wd,col]of[[3.1,OUT],[1.9,w]]){k(Q(-13),Q(-3,.8),wd,col);k(Q(-3,.8),Q(9,-.8),wd,col);k(Q(9,-.8),Q(21,.5),wd,col);
   c.beginPath();{const a=Q(21,.5),b=Q(32,3),d=Q(31,-4.5),e=Q(24,-5);c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.quadraticCurveTo(Q(28,-7.5).x,Q(28,-7.5).y,e.x,e.y);c.strokeStyle=col===OUT?OUT:tc(col);c.lineWidth=wd*s*.9;c.stroke()}}
  k(Q(6,-.4),Q(8,-4),1,w);k(Q(15,0),Q(17.5,3.4),1,w);
  const o=Q(26.5,-.6),pu=.5+.5*Math.sin(tick*.12);c.save();c.globalAlpha*=.3+.2*pu;circ(c,o.x,o.y,5.2*s,tc(C.acc));c.restore();circ(c,o.x,o.y,2.9*s,OUT);circ(c,o.x,o.y,2.3*s,tc(C.acc));circ(c,o.x-.6*s,o.y-.7*s,.9*s,tc('#f4ffd8'));
  for(const[t,u]of[[8.6,-5],[18,4.4],[32.5,-5.5]]){const q=Q(t,u);circ(c,q.x,q.y,1.5*s,tc('#7aca3a'))}},
 sickle(c,Q,s,C){Lp(c,Q(-3.5),Q(3),2.2*s,OUT);Lp(c,Q(-3.5),Q(3),1.3*s,'#2a6a78');circ(c,Q(-4).x,Q(-4).y,1.2*s,'#e0c060');
  const o=[Q(2,-1.5),Q(8,-7.5),Q(15,-8.5),Q(20,-4),Q(21,3),Q(17.5,-1.5),Q(13,-4.4),Q(8,-3.6),Q(3.4,1.2)];poly(c,o,OUT);
  poly(c,[Q(2.6,-1),Q(8.4,-6.6),Q(14.8,-7.5),Q(19.2,-3.6),Q(20.2,.8),Q(17.6,-2.6),Q(13,-5.4),Q(8.2,-4.6),Q(3.6,.4)],'#eaf6fb');
  c.strokeStyle=tc(C.acc);c.lineWidth=.7*s;c.beginPath();{const a=Q(4,-.6),b=Q(11,-7),d=Q(19,-2);c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.stroke()}},
 boneaxe(c,Q,s,C,f){Lp(c,Q(-8),Q(31),4*s,OUT);Lp(c,Q(-8),Q(31),2.7*s,'#3a2616');for(const t of[-5,-1,3,22,27])Lp(c,Q(t,-1.5),Q(t,1.5),1*s,'#8a6a40');
  const B=(t,d)=>Q(15+(t-14)*.84,d*.74);poly(c,[B(14,-.5),B(11,-10),B(18.5,-17.5),B(30,-16.5),B(36.5,-8),B(34,-.5)],OUT);poly(c,[B(15,-1.2),B(12.4,-9.6),B(19,-16.2),B(29.4,-15.2),B(35,-7.8),B(33,-1.2)],'#d8ccaa');
  poly(c,[B(12.4,-9.6),B(19,-16.2),B(29.4,-15.2),B(35,-7.8),B(30,-11.6),B(20,-12.4)],'#f4ecd4');for(const t of[15,19.5,24,28.5])poly(c,[B(t,-13.4+Math.abs(t-22)*.25),B(t+1.6,-18+Math.abs(t-21)*.3),B(t+3,-13.6+Math.abs(t-22)*.25)],'#f4ecd4');
  Lp(c,Q(18,-3),Q(21,-9),.7*s,'#6a5a3a');Lp(c,Q(27,-2.4),Q(28.6,-8),.7*s,'#6a5a3a');
  poly(c,[Q(22,1),Q(25.5,9.5),Q(29,1)],OUT);poly(c,[Q(23,1),Q(25.5,8),Q(28,1)],'#e0d6b8');
  const a=Q(11,1.5);ribbon(c,a.x,a.y,f,s,{len:9,n:3,w0:2.2,w1:.8,dir:.5,amp:.5,col:'#b02a1a',ol:.5});ribbon(c,a.x,a.y,f,s,{len:7,n:3,w0:2,w1:.8,dir:.1,amp:.5,ph:2,col:C.acc,ol:.5})},
 none(){}};

// ---------------------------------------------------------- DIE 12 OUTFITS
const KIT={};
// --- 0 MORVAK: gefallener Ritter - Topfhelm mit Federbusch, Wappenrock, zerfetzter Umhang
KIT.morvak={cape:1,
 pal:C=>({au:C.col,af:shade(C.col,-.14),hand:shade(C.col,-.4),lu:shade(C.leg,.1),ll:shade(C.col,-.22),ft:shade(C.leg,-.4)}),
 back(D){const{c,C,f,s}=D,h=D.hp(-1.2,-5.6);cape(D,{len:31,w0:8,w1:15,rag:5});
  ribbon(c,h.x,h.y,f,s,{len:15,n:5,w0:3.6,w1:1.2,dir:2.6+D.wind*.3,curl:-1.9,amp:.3,col:C.acc})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col);pg(c,[.6,-T*.9,5.6,-T*.86,4,-T*.5,.6,-T*.5],shade(C.col,.3));ln(c,-B.ww,-T*.45,B.ww,-T*.42,.9,shade(C.col,-.45))},
 skirt(D){const{c,C,B}=D,T=B.T;pg(c,[-5.8,-1.6,-1.4,-1.6,-2.6,6.6,-7,5],shade(C.col,-.32),1);
  pg(c,[-.8,-T*.5,4.9,-T*.48,5.8,8,3.9,6.3,2.3,8.6,.5,6.3,-1.3,8],C.acc,1);bx(c,1.6,-T*.42,1.3,7.2,'#eadfc4');bx(c,-.1,-T*.31,4.7,1.3,'#eadfc4');
  ln(c,-B.hw,-1.5,B.hw+.3,-1.5,2.1,'#2a2420');bx(c,1.2,-2.7,2.4,2.4,'#c9a040')},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.2,.82,4.9*s,shade(C.col,dk?-.45:.02),s);ocirc(c,kn.x,kn.y,2.4*s,shade(C.col,dk?-.5:-.15),s)},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;seg(c,el,hd,.25,.9,4.2*s,shade(C.col,dk?-.45:-.02),s);ocirc(c,el.x,el.y,1.9*s,shade(C.col,dk?-.5:-.25),s)},
 head(D){const{c,C}=D;pg(c,[-4.8,-5.8,4.6,-5.8,5.2,-1,4.8,5.4,-4.6,5.4,-5.2,0],C.col,1.3);bx(c,-4.8,-5.8,9.4,1.7,shade(C.col,.32));bx(c,-5,2.8,9.8,2.6,shade(C.col,-.25));
  bx(c,1.4,-5.6,1.5,10.8,'#c9a040');bx(c,-.2,-2.2,5.2,1.9,'#050505');bx(c,-.4,-3.1,5.5,.9,'#c9a040');bx(c,2.9,-2,1.5,1.4,'#ff3020');
  for(let i=0;i<3;i++)bx(c,3.3,1+i*1.25,1.5,.55,'#15151a');dt(c,-3,-.6,.7,shade(C.col,.4))},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{pg(c,[-5,-T+4.8,-5.2,-T-.6,-2,-T-3.6,2.6,-T-3.4,5.2,-T-.4,5,-T+4.8,0,-T+6.4],shade(C.col,-.1),1.3);
   pg(c,[-4,-T+.6,-1.6,-T-2.6,2.2,-T-2.4,4.2,-T+.6,0,-T+1.8],shade(C.col,.3));ln(c,-4.6,-T+4.6,0,-T+6,.9,C.acc);ln(c,0,-T+6,4.6,-T+4.6,.9,C.acc)})}};
// --- 1 BRAKK: Koloss - riesige Schultern, kurze Beine, Felsbrocken-Schulter, zerrissene Ketten
KIT.brakk={spikes:1,noNeck:1,
 pal:C=>({au:C.skin,af:shade(C.skin,-.12),hand:shade(C.skin,-.2),lu:shade(C.leg,.12),ll:shade(C.col,-.4),ft:shade(C.col,-.55)}),
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,shade(C.col,-.2));
  pg(c,[-.6,-T*.92,B.sw-.6,-T*.9,B.sw-1.2,-T*.56,-.2,-T*.53],C.col,.7);pg(c,[.2,-T*.49,B.ww+.4,-T*.5,B.ww-.4,-T*.2,.8,-T*.17],shade(C.col,.14),.7);
  ln(c,3.4,-T*.88,4.8,-T*.6,.8,C.acc);ln(c,2.6,-T*.45,3.6,-T*.24,.8,C.acc);ln(c,-B.hw,-1.8,B.hw+.5,-1.8,3,'#2a1e16');bx(c,1.2,-3.7,3.8,3.8,'#8a8f98');bx(c,2.3,-2.6,1.6,1.6,C.acc)},
 skirt(D){const{c,C}=D;pg(c,[-5.8,-.6,6.6,-.6,5.6,7.6,3,6,.6,8.2,-2.2,6,-5,7.4],shade(C.leg,-.25),1)},
 arm(D,sh,el,hd,dk){const{c,s,f}=D,m=shade('#7d8088',dk?-.45:0);seg(c,el,hd,.42,.92,5.9*s,m,s);
  for(let i=1;i<=3;i++)dt(c,hd.x-f*(1.4+i*.3)*s+Math.sin(tick*.1+i)*i*.45*s,hd.y+(1.6+i*2.5)*s,1.15*s,shade('#a4a8b0',dk?-.45:0),.55*s)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.45,1,5.8*s,shade(C.col,dk?-.6:-.34),s);ocirc(c,kn.x,kn.y,2.9*s,shade(C.col,dk?-.45:.08),s)},
 head(D){const{c,C}=D;pg(c,[-5.2,-5,4.8,-5.4,5.4,4.4,-5,4.8],shade(C.col,-.3),1.3);bx(c,-5.2,-2.4,10.5,2.6,C.col);bx(c,1,-2,4.3,1.5,'#ff8a20');bx(c,2.5,.6,1.2,3.8,'#0a0a0a');
  dt(c,-3.4,-3.8,.8,'#c4c8d0');dt(c,3.2,-4,.8,'#c4c8d0');ln(c,-2.4,1.2,-.6,3.4,.6,'#1a1410')},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{c.translate(-1.5,4.2);for(const x of[-5.4,-2])pg(c,[x-1.5,-T-2.6,x-.8,-T-9,x+1.7,-T-3],'#b8bcc4',.8);
   pg(c,[-6.4,-T+4.6,-6.8,-T-1.8,-2.4,-T-5.4,3.8,-T-4.8,6.8,-T-.6,6,-T+5,.2,-T+6.8],shade(C.col,.05),1.4);pg(c,[-4.4,-T-1,-1.8,-T-4,3.2,-T-3.6,4.8,-T-1,.2,-T+.6],shade(C.col,.32));
   ln(c,-1.6,-T+.8,-.4,-T+4.4,.8,shade(C.col,-.5));ln(c,2.6,-T+.4,3.6,-T+3,.8,shade(C.col,-.5))})}};
// --- 2 VORGATH: Hornfuerst - nackter Oberkoerper mit Kriegsbemalung, Fellmantel, Schaedelhelm mit grossen Hoernern
KIT.vorgath={fur:1,
 pal:C=>({au:C.skin,af:shade(C.skin,-.08),hand:shade(C.skin,-.2),lu:shade(C.leg,.15),ll:shade(C.leg,-.3),ft:shade(C.leg,-.55)}),
 back(D){const{c,C,f,s}=D,h=D.hp(-3.6,-1.5);cape(D,{len:19,w0:9,w1:13,rag:6,col:'#3b2a1e',dx:3.2,amp:.1});
  ribbon(c,h.x,h.y,f,s,{len:13,n:4,w0:4.4,w1:1.4,dir:.75+D.wind*.6,amp:.28,col:'#17100e'})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.skin);pg(c,[1.4,-T*.9,B.sw-.8,-T*.87,4,-T*.56,1.4,-T*.56],shade(C.skin,.16));
  ln(c,2,-T*.5,3.4,-T*.2,.8,shade(C.skin,-.3));ln(c,.2,-T*.48,1.2,-T*.2,.8,shade(C.skin,-.3));
  ln(c,3,-T*.86,5.4,-T*.6,1.2,C.acc);ln(c,.6,-T*.8,3,-T*.56,1.2,C.acc);ln(c,-B.sw+1,-T*.86,B.ww+.4,-T*.34,1.7,'#2a1c14');dt(c,1.6,-T*.56,1.3,'#b8a060',.5)},
 skirt(D){const{c,C,B}=D;pg(c,[-5.4,-1,-1,-1,-2,8.6,-4.2,7,-6.4,8.4],shade(C.col,-.25),1);pg(c,[-.6,-1,5.4,-1,5.8,7.4,4,9.6,2.2,7.4,.4,9.4],C.acc,1);
  ln(c,-B.hw,-1.6,B.hw+.4,-1.6,2.8,'#2a1c14');dt(c,2,-1.6,2,'#e0d6b8',.6);bx(c,1.3,-2.2,.7,.8,'#111');bx(c,2.3,-2.2,.7,.8,'#111')},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;seg(c,sh,el,.5,.66,D.B.at*s+.6*s,shade(C.acc,dk?-.45:0),s);seg(c,el,hd,.35,.9,4.6*s,shade(C.col,dk?-.5:-.1),s);
  if(!dk){const m=mix(el,hd,.6);poly(c,[{x:m.x-1.2*s,y:m.y-1.6*s},{x:m.x-D.f*1*s,y:m.y-5.4*s},{x:m.x+1.2*s,y:m.y-1.6*s}],tc('#c8c0a8'))}},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.3,1,5*s,shade('#4a3424',dk?-.5:-.05),s);seg(c,kn,ft,.24,.36,5.6*s,shade('#6a4a34',dk?-.5:0),s)},
 head(D){const{c,C}=D,bone='#e0d6b8';qv(c,-2.4,-3,-10,-5,-7.5,-14.5,2.5,shade(bone,-.3),.7);
  pg(c,[-4.8,-2.6,-2.2,-5.6,3,-5.4,5.8,-1.8,5.4,2.6,2.2,5.6,-3.8,5],C.col,1.3);pg(c,[-3.4,-3,-1.6,-4.8,2.6,-4.6,2,-3],shade(C.col,.3));
  pg(c,[.4,-1.9,5.2,-1.7,4.8,3.2,.8,3.6],'#120c0c');bx(c,1.9,-.6,1.4,1.4,'#ff2a2a');bx(c,3.8,-.6,1.2,1.4,'#ff2a2a');for(let i=0;i<3;i++)pg(c,[1+i*1.4,3.2,1.6+i*1.4,5.4,2.3+i*1.4,3.2],bone);
  qv(c,1.6,-4,10.5,-6.5,8.4,-16,2.9,bone,.7);qv(c,2.4,-4.6,9.4,-7,8.2,-14.6,.8,'#fbf6e6');pg(c,[5,-1.6,10,-3.6,5.6,.8],bone,.7)},
 front(D){const{c,C,B,S,s}=D,T=B.T;D.tf(()=>{c.translate(-1.2,2.6);for(let i=0;i<7;i++)dt(c,-5.4+i*1.8,-T+1.6+(i%2)*1.2,2.7,'#3b2a1e',.5);for(let i=0;i<5;i++)dt(c,-3.6+i*1.8,-T-.4+(i%2),2,'#5a4230');
   dt(c,.6,-T+1.2,3,'#e0d6b8',.8);bx(c,.4,-T+.4,1,1.1,'#111');bx(c,2,-T+.4,1,1.1,'#111');pg(c,[.4,-T+2.6,1.4,-T+4.6,2.4,-T+2.6],'#111')})}};
// --- 3 KAEL: Schattenklinge - schmal, tief geduckt, spitze Kapuze, langer wehender Schal
KIT.kael={
 pal:C=>({au:C.col,af:shade(C.col,-.3),hand:'#17131d',lu:shade(C.leg,.25),ll:shade(C.leg,-.2),ft:'#0c0a12'}),
 back(D){const{c,C,S,f,s}=D,n=D.tp(-1.6,-D.B.T+1);cape(D,{len:15,w0:6,w1:9,rag:4,col:shade(C.col,-.45),dx:2});
  ribbon(c,n.x,n.y,f,s,{len:27,n:7,w0:3,w1:1.4,dir:1.15+D.wind*.45,amp:.42,col:C.acc});ribbon(c,n.x,n.y+1.2*s,f,s,{len:20,n:6,w0:2.6,w1:1.1,dir:.8+D.wind*.5,amp:.5,ph:1.7,col:shade(C.acc,-.3)})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col,1.2);ln(c,-B.sw+.6,-T*.9,B.ww,-T*.32,1.2,C.acc);ln(c,B.sw-.8,-T*.9,-B.ww,-T*.32,1.2,shade(C.acc,-.35));
  ln(c,-B.hw,-1.2,B.hw,-1.2,1.9,'#0e0a14');bx(c,-3.4,-1,2.2,3.2,shade(C.col,-.3));bx(c,1.4,-2,1.6,1.6,C.acc)},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;for(const t of[.35,.6,.85]){const q=mix(el,hd,t);dt(c,q.x,q.y,1.5*s,shade(C.acc,dk?-.6:-.35))}},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.55,.68,3.9*s,shade(C.acc,dk?-.6:-.3),s);seg(c,hp,kn,.55,.66,4.4*s,'#0e0a14',s)},
 head(D){const{c,C}=D,h=shade(C.col,-.42);pg(c,[-3,-4,-10.5,.6,-8.6,4.4,-2,4.8],shade(C.col,-.6),1.1);
  pg(c,[-5.2,2.4,-5,-3.2,-1.6,-6.2,3.2,-5.6,7,-2.4,4.4,-.8,4,4.4,-2,5.4],h,1.3);pg(c,[-3.4,-3.6,-1,-5.4,2.6,-4.8,5.4,-2.6,1,-3],shade(C.col,-.15));
  pg(c,[1,-2.2,5,-1.6,4.1,3.6,.7,3.4],'#050407');bx(c,2,-1.2,1.4,1.2,'#c07bff');bx(c,3.8,-1.1,1.1,1.1,'#c07bff');bx(c,.9,1.3,3.7,2.5,C.acc);ln(c,1,2.5,4.4,2.5,.5,shade(C.acc,-.4))},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{pg(c,[-3.4,-T+3.4,-3,-T-.8,.6,-T-1.8,3.4,-T+.2,2.6,-T+4],shade(C.col,-.28),1.1);pg(c,[-2.6,-T-1.4,3.4,-T-2,3.8,-T+.4,-3,-T+.8],C.acc,.9)})}};
// --- 4 ULRIC: Speer des Nordens - Wolfspelz, geflochtener Bart, Kettenhemd, Fellstiefel
KIT.ulric={cape:1,fur:1,
 pal:C=>({au:shade(C.col,.05),af:'#6a4a30',hand:'#4a3220',lu:shade(C.leg,.1),ll:'#5a4028',ft:'#3a2818'}),
 back(D){const{c,C,f,s}=D;cape(D,{len:25,w0:8,w1:12,rag:3,col:C.cape||'#243a55',amp:.14});
  const h=D.hp(-3.6,1.6);ribbon(c,h.x,h.y,f,s,{len:10,n:3,w0:3.4,w1:1.6,dir:.4+D.wind*.6,amp:.25,col:'#c09040'})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col);for(let i=0;i<5;i++)ln(c,-B.ww-.4+i*.2,-T*.82+i*2.6,B.ww+1-i*.2,-T*.8+i*2.6,.6,shade(C.col,-.3));
  pg(c,[.8,-T*.9,5.4,-T*.86,4,-T*.55,.8,-T*.55],shade(C.col,.25));ln(c,-B.sw+1,-T*.9,B.ww,-T*.36,1.4,'#4a3220')},
 skirt(D){const{c,C,B}=D;pg(c,[-5.4,-1,5.6,-1,6.2,6.4,-6,6.4],C.acc,1);bx(c,-6,5,12.2,1.4,'#e8eef4');for(let i=0;i<4;i++)ln(c,-4+i*2.8,0,-4.2+i*2.9,5,.5,shade(C.acc,-.35));
  ln(c,-B.hw,-1.6,B.hw+.3,-1.6,2.2,'#4a3220');dt(c,1.8,-1.6,1.7,'#d4b050',.5)},
 leg(D,hp,kn,ft,dk){const{c,C,s,f}=D,fu=shade('#c8c0b0',dk?-.45:0);seg(c,kn,ft,.3,.42,5.6*s,fu,s);for(const d of[-1.6,0,1.6])dt(c,kn.x+(ft.x-kn.x)*.36+d*s,kn.y+(ft.y-kn.y)*.36+1.6*s,1.2*s,fu);
  seg(c,kn,ft,.62,.7,4.6*s,shade('#2d6aa8',dk?-.4:0),s)},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;seg(c,el,hd,.2,.85,4*s,shade('#5a3e28',dk?-.45:0),s);seg(c,el,hd,.2,.3,4.4*s,shade('#d4b050',dk?-.45:0),s)},
 head(D){const{c,C}=D,sk=C.skin||'#d8b89c',hair='#c9963c';pg(c,[.6,2,5,1.8,4.6,5.6,3.4,8,2.6,12.8,1.5,8,.2,5.6],hair,1);bx(c,1.6,9.2,2,1.1,'#7a8fa8');ln(c,1.4,6.4,4,6.2,.5,shade(hair,-.35));
  dt(c,0,0,4.2,sk,.9);pg(c,[-1,1.4,4.6,1.2,4.4,3.6,-.6,4.4],hair);dt(c,4.5,.6,.9,shade(sk,-.12));
  dome(c,0,-.8,5.1,Math.PI,0,C.col,1.1);bx(c,-5.4,-1.8,10.8,1.7,shade(C.col,-.35));dome(c,0,-1.2,4,Math.PI*1.1,Math.PI*1.7,shade(C.col,.35));
  bx(c,3.3,-1.4,1.4,4.6,shade(C.col,-.2));pg(c,[-1.8,-.4,.6,-.4,.2,3.2,-1.4,2.6],shade(C.col,-.18),.6);pg(c,[-1.1,-5.6,0,-9,1.1,-5.6],shade(C.col,.25),.8);bx(c,1.7,-.2,1.1,1.1,'#111');
  for(const x of[-3.6,-1.2,1.2])dt(c,x,-.95,.5,'#d4b050')},
 front(D){const{c,C,B}=D,T=B.T,fu='#9aa2ac';D.tf(()=>{for(let i=0;i<7;i++)dt(c,-5.6+i*1.8,-T+2+(i%2)*1.3,2.6,shade(fu,-.3),.5);for(let i=0;i<6;i++)dt(c,-4.6+i*1.8,-T+.2+(i%2),2.1,fu);
   pg(c,[2.4,-T+.6,6.8,-T+2.2,5.8,-T+4.6,2.6,-T+4],shade(fu,-.12),.8);pg(c,[3,-T+.4,3.6,-T-2.4,4.8,-T+.8],fu,.6);bx(c,4.6,-T+2.2,.9,.9,'#111');dt(c,6.6,-T+2.6,.6,'#111')})}};
// --- 5 MALACHAR: Knochenrufer - lang und duerr, Totenschaedel mit Zackenkrone, zerfetzte Robe, weite Aermel
KIT.malachar={cape:1,
 pal:C=>({au:C.col,af:'#cfc6a8',hand:'#bdb496',lu:shade(C.leg,-.1),ll:shade(C.leg,-.3),ft:'#0c0e0a'}),
 back(D){const{c,C,f,s}=D;cape(D,{len:33,w0:7,w1:14,rag:6,col:C.cape,amp:.18});
  D.tf(()=>{const T=D.B.T;pg(c,[-5.4,-T+1,-7.2,-T-9.6,-4,-T-6,-2.6,-T-10.4,-.6,-T-1],shade(C.col,-.3),1)})},
 body(D){const{c,C,B}=D,T=B.T,bone='#cfc6a8';torso(c,B,C.col,1.2);pg(c,[-.4,-T*.9,B.sw-.6,-T*.87,B.ww,-T*.42,0,-T*.42],'#0c0e0a');
  ln(c,1.9,-T*.88,1.9,-T*.44,1,bone);for(let i=0;i<4;i++)qv(c,.3,-T*.8+i*2.1,2,-T*.86+i*2.1,4.2-i*.3,-T*.76+i*2.1,.8,bone)},
 over(D){const{C}=D;robe(D,shade(C.col,-.12),{n:7,rag:2.4,up:.6,fo:4,bo:4.4,kf:4,kb:4.2})},
 skirt(D){const{c,C,B}=D,T=B.T;ln(c,-B.hw-.4,-1.8,B.hw+.6,-1.8,1.8,'#6a6258');pg(c,[1.4,-1,4.4,-1,3.8,9,2.9,11,2,9],C.acc,.8);
  dt(c,-2.6,2.6,2,'#d8cfb0',.7);bx(c,-3.4,2,.9,1,'#000');bx(c,-2,2,.9,1,'#000');ln(c,-2.6,-1.4,-2.6,.8,.6,'#6a6258')},
 arm(D,sh,el,hd,dk){const{c,C,s,f}=D,col=shade(C.col,dk?-.55:-.2),m=mix(el,hd,.72);
  pg(c,[el.x-f*1*s,el.y-1.8*s,m.x,m.y-1.5*s,m.x+f*.6*s,m.y+1.6*s,m.x-f*2.2*s,m.y+8.4*s+Math.sin(tick*.1)*.5*s,el.x-f*1.6*s,el.y+2.4*s],col,.8*s)},
 head(D){const{c,C}=D,bone='#d8cfb0',ir='#2b2b30',fl=Math.sin(tick*.3);for(const[x,t]of[[-3,-10.4],[0,-13.4],[3,-10.8]])pg(c,[x-1.5,-4,x+(x?x*.14:0),t,x+1.5,-4],ir,.8);
  dt(c,0,-.4,4.2,bone,.9);pg(c,[-.4,2.4,4,2.2,3.7,5.6,.6,5.8],'#bdb496',.9);for(let i=0;i<3;i++)ln(c,1.3+i*1,3.2,1.3+i*1,5,.4,'#3a362c');
  dt(c,2,-.8,2,'#000');pg(c,[4.1,.6,3.2,2,4.4,2],'#1a1a1a');ln(c,-.4,2.5,3.9,2.3,.6,'#3a362c');pg(c,[1.2,-1.2,2+fl*.5,-4.6-fl,2.9,-1.2],C.acc);dt(c,2.1,-.7,.85,'#e8ffe8');
  bx(c,-4.5,-4.9,9.2,1.8,ir);bx(c,-4.5,-4.9,9.2,.6,'#55555e');dt(c,.6,-4,.8,C.acc)},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{pg(c,[-3.6,-T+3.6,-4.2,-T-.4,-1,-T-2.6,2.8,-T-1.4,3.4,-T+2.6,0,-T+4.6],'#d8cfb0',1);ln(c,-2.4,-T+.4,-1.6,-T+3.4,.6,'#8a8268');ln(c,.6,-T-.6,.8,-T+3.6,.6,'#8a8268');pg(c,[-3.4,-T-.6,-5,-T-4.6,-1.8,-T-1.8],'#d8cfb0',.7)})}};
// --- 6 LYRA: Rote Klinge - schlank, hoher Pferdeschwanz, langer Mantel mit wehenden Schoessen, Stulpenstiefel
KIT.lyra={
 pal:C=>({au:C.col,af:shade(C.col,-.1),hand:'#f0e8e0',lu:'#221418',ll:'#140c10',ft:'#0c0608'}),
 back(D){const{c,C,f,s}=D,h=D.hp(-3.4,-3.8),w=D.tp(-3,-2);
  ribbon(c,w.x,w.y,f,s,{len:22,n:5,w0:6,w1:5,dir:.45+D.wind*.8,amp:.2,col:shade(C.col,-.3),rag:2});ribbon(c,w.x+f*1.5*s,w.y,f,s,{len:19,n:5,w0:5,w1:4,dir:.15+D.wind*.8,amp:.22,ph:1.4,col:C.col,rag:2});
  const e=ribbon(c,h.x,h.y,f,s,{len:22,n:6,w0:3.6,w1:1.5,dir:2.2+D.wind*.25,curl:-1.75,amp:.3,col:'#1a0c0c'});dt(c,e.x,e.y,1.5*s,'#c01818',.5*s);dt(c,h.x,h.y,1.9*s,'#c01818',.5*s)},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col,1.2);pg(c,[1,-T*.9,B.sw-.4,-T*.86,B.ww-.2,-T*.48,1,-T*.5],shade(C.col,.2));
  ln(c,1.4,-T*.9,1.9,-T*.12,.8,C.acc);for(let i=0;i<3;i++)dt(c,2.9,-T*.74+i*2.6,.6,C.acc);pg(c,[-B.ww-.3,-T*.46,B.ww+.4,-T*.46,B.hw,-T*.08,-B.hw,-T*.08],'#1a1014');
  pg(c,[-2.4,-T-.4,-4.4,-T-4.4,-.4,-T-2.2],shade(C.col,-.3),.8);pg(c,[.2,-T-.6,2.8,-T-4.2,3,-T-.2],shade(C.col,-.1),.8)},
 skirt(D){const{c,C,B}=D;pg(c,[1,-1.4,4.8,-1.4,5.4,6.4,3,4.6],shade(C.col,-.12),.9);ln(c,-B.hw,-1.2,B.hw,-1.2,1.3,C.acc)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,hp,kn,.78,1,4.6*s,dk?'#0a0608':'#1c1016',s);seg(c,hp,kn,.74,.82,4.9*s,shade(C.acc,dk?-.5:-.1),s)},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;seg(c,el,hd,.62,.86,3.9*s,shade(C.acc,dk?-.5:0),s)},
 head(D){const{c,C}=D,sk=C.skin,hair='#1a0c0c';dt(c,0,0,4.1,sk,.9);dome(c,0,-.5,4.7,Math.PI*.9,Math.PI*2.02,hair,.6);pg(c,[.6,-4.6,5.2,-2.6,4.8,-1.5,2.8,-2.4],hair);pg(c,[-1.8,-1.4,-.2,-1.6,-.4,5.4,-2.2,4.4],hair);
  bx(c,-4.4,-3.3,6.4,1,C.acc);bx(c,2.2,-.9,1.5,1.6,'#d01010');dt(c,3.5,2.3,.5,'#a02030');dt(c,-.9,1,.7,C.acc)},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{c.translate(-.6,1.6);pg(c,[-3.2,-T+3.6,-3.6,-T-.2,-.4,-T-2,3.2,-T-.4,2.6,-T+3.4,0,-T+4.4],shade(C.col,.12),1);ln(c,-2.6,-T+3.2,0,-T+4.2,.7,C.acc);ln(c,0,-T+4.2,2.4,-T+3,.7,C.acc)})}};
// --- 7 SERAPHINE: Hexenjaegerin - Federschwingen, langes weisses Haar, Silberharnisch, langer Kampfrock
KIT.seraphine={wings:1,cape:1,
 pal:C=>({au:C.col,af:shade(C.col,.15),hand:shade(C.col,-.2),lu:'#eceef6',ll:shade(C.col,-.05),ft:shade(C.col,-.3)}),
 back(D){const{c,C,S,f,s,o}=D,sp=o.flap??0,fl=Math.sin(tick*.45)*sp,br=Math.sin(tick*.06)*.6,sx=S.sh.x,sy=S.sh.y;
  [[2.6,shade('#f0f2fa',-.3)],[0,'#f0f2fa']].forEach(([d,col],li)=>{const X=v=>sx-f*(v+d)*s,Y=v=>sy+v*s,up=sp*13+fl*7+br;
   const P=[[0,0],[9+sp*5,-11-up],[21+sp*8,-9-up*1.25],[25+sp*6,-1-up*.7],[22,4-sp*4],[23,10-sp*6],[18,9-sp*5],[18,16-sp*8],[13,13-sp*6],[12,19-sp*9],[7,14-sp*5],[5,9]],a=[];
   for(const q of P)a.push(X(q[0]),Y(q[1]));pg(c,a,col,.8*s);if(li){for(const[i,j]of[[4,2],[6,2],[8,1],[10,1]])ln(c,X(P[i][0]),Y(P[i][1]-2),X(P[j][0]*.7),Y(P[j][1]*.5+1),.5*s,'#b8bed0')}});
  const h=D.hp(-2.4,-1.5);ribbon(c,h.x,h.y,f,s,{len:23,n:6,w0:5.6,w1:2.2,dir:.3+D.wind*.6,amp:.22,col:'#f0ecf8'})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col,1.2);pg(c,[.8,-T*.92,B.sw-.2,-T*.88,B.ww,-T*.5,.8,-T*.5],shade(C.col,.3));
  ln(c,-B.sw+.8,-T*.6,B.sw-.2,-T*.58,.9,'#d4b050');ln(c,-B.ww,-T*.44,B.ww+.2,-T*.42,.9,'#d4b050');dt(c,2.2,-T*.74,1.3,'#4fa0ff',.5);dt(c,1.9,-T*.78,.4,'#fff')},
 skirt(D){const{c,C,B}=D,sw=Math.sin(tick*.09)*.7;pg(c,[-5,-1.4,-.6,-1.4,-1.2+sw,13.5,-3.6+sw,12,-6.6+sw,13.4],'#dfe3ee',1);pg(c,[.4,-1.4,5,-1.4,6+sw,10.6,3.8+sw,12.4,2+sw,10.8],'#f6f7fb',1);
  ln(c,2+sw*.8,10.2,5.8+sw,10,.8,'#d4b050');ln(c,-B.hw,-1.4,B.hw+.2,-1.4,1.9,'#d4b050');dt(c,1.6,-1.4,1.3,'#4fa0ff',.5)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.15,.9,4.2*s,shade(C.col,dk?-.4:.1),s);ocirc(c,kn.x,kn.y,2*s,dk?shade('#d4b050',-.4):'#d4b050',s)},
 arm(D,sh,el,hd,dk){const{c,C,s}=D;seg(c,el,hd,.3,.9,3.7*s,shade(C.col,dk?-.4:.2),s);seg(c,el,hd,.3,.4,4*s,dk?shade('#d4b050',-.4):'#d4b050',s)},
 head(D){const{c,C}=D,sk=C.skin,hair='#f0ecf8';pg(c,[-1.4,-2,-5.4,-1,-5.8,6,-2.6,5],hair,.7);dt(c,0,0,4.1,sk,.9);dome(c,0,-.5,4.7,Math.PI*.9,Math.PI*2.02,hair,.6);pg(c,[1,-4.6,5,-2.6,4.6,-1.7,2.6,-2.6],hair);
  bx(c,-4.2,-3,8.8,1,'#d4b050');dt(c,3,-2.6,1,'#4fa0ff',.4);pg(c,[-1,-3,-6.6,-8.6,-4,-5.6,-7.4,-5,-3.6,-3.4,-5.6,-2.2,-2.4,-2],'#f6f7fb',.7);bx(c,2.2,-.9,1.5,1.6,'#1a2a55');dt(c,3.6,2.3,.45,'#c07080')},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{c.translate(-.8,2.4);for(let i=2;i>=0;i--)pg(c,[-3.6-i*.6,-T+1.6+i*1.9,-2.4-i*.5,-T-2.6+i*1.7,1.6,-T-2.8+i*1.9,3.8+i*.4,-T-.2+i*2,2.8,-T+2.8+i*1.8,-.4,-T+3.8+i*1.9],shade(C.col,.3-i*.2),.9);ln(c,-2,-T-2.2,1.6,-T-2.4,.7,'#d4b050')})}};
// --- 8 VOLTAR: Sturmschmied - gedrungen, Glatze mit Riesenbart und Schmiedebrille, Lederschuerze, riesige Metallfaeuste, Blitzspulen auf dem Ruecken
KIT.voltar={cape:1,
 pal:C=>({au:C.skin,af:'#8a94a2',hand:'#8a94a2',lu:shade(C.leg,.15),ll:'#3a2a1c',ft:'#241810'}),
 back(D){const{c,C,B,S,f,s}=D,T=B.T,cu='#b87333';D.tf(()=>{pg(c,[-B.sw-2.6,-T*.86,-B.sw+1.5,-T*.9,-B.sw+1.5,-T*.3,-B.sw-2,-T*.26],'#3a2a1a',1);
   for(const[x0,y0,x1,y1]of[[-B.sw-1.6,-T*.8,-B.sw-5,-T-7],[-B.sw+.4,-T*.86,-B.sw+.4,-T-10]]){ln(c,x0,y0,x1,y1,3,OUT);ln(c,x0,y0,x1,y1,1.7,cu);for(const t of[.35,.55,.75])dt(c,x0+(x1-x0)*t,y0+(y1-y0)*t,1.7,shade(cu,.25),.4);dt(c,x1,y1,1.9,C.pcol||'#9fe8ff',.6)}});
  if(tick%22<6){const a=D.tp(-B.sw-5,-T-7),b=D.tp(-B.sw+.4,-T-10);c.strokeStyle=tc('#e8fbff');c.lineWidth=.9*s;c.beginPath();c.moveTo(a.x,a.y);for(let i=1;i<4;i++)c.lineTo(a.x+(b.x-a.x)*i/4+rnd(-2,2)*s,a.y+(b.y-a.y)*i/4+rnd(-2.4,2.4)*s);c.lineTo(b.x,b.y);c.stroke()}},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.col);pg(c,[-1.6,-T*.78,B.sw*B.ch-.6,-T*.8,B.ww+.4,-T*.4,B.hw+.2,-1,-2.2,-1],'#6a4428',.9);pg(c,[0,-T*.74,B.sw-1.6,-T*.76,B.ww-.6,-T*.44,0,-T*.44],shade('#6a4428',.2));
  ln(c,-B.sw+1,-T*.93,-1.2,-T*.76,1.2,'#3a2414');for(const[x,y]of[[-.4,-T*.7],[5.4,-T*.72],[.2,-T*.2],[4.8,-T*.2]])dt(c,x,y,.65,C.acc)},
 skirt(D){const{c,C,B}=D;pg(c,[-2.4,-1,B.hw+.6,-1,B.hw+1.2,8.4,-1.6,8.4],'#5a3820',1);ln(c,-1.4,6.6,B.hw+1,6.6,.7,'#3a2414');ln(c,-B.hw,-1.6,B.hw+.5,-1.6,2.6,'#2a1a10');bx(c,1.2,-3,3,2.8,C.acc);
  ln(c,-4,-.6,-4.6,5.4,1.1,'#6a4428');bx(c,-6.4,4.6,3.6,2.4,'#8a8f98')},
 arm(D,sh,el,hd,dk){const{c,C,s,f}=D,m=dk?shade('#8a94a2',-.42):'#8a94a2',hi=dk?shade('#8a94a2',-.2):'#d4dce6',gl=C.pcol||'#9fe8ff';
  seg(c,el,hd,.18,.86,6.4*s,m,s);seg(c,el,hd,.18,.3,7*s,dk?shade('#b87333',-.4):'#b87333',s);ocirc(c,hd.x,hd.y,3.7*s,m,s);circ(c,hd.x-.8*s,hd.y-1*s,1.4*s,tc(hi));
  const q=mix(el,hd,.58);circ(c,q.x,q.y,1.1*s,tc(gl));for(const d of[-1.6,0,1.6])circ(c,hd.x+f*2.6*s,hd.y+d*s,.75*s,tc(dk?shade('#8a94a2',-.6):'#4a525e'));
  if(!dk&&tick%24<4){c.save();c.globalAlpha*=.45;circ(c,hd.x,hd.y,5.6*s,gl);c.restore()}},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.35,1,5*s,dk?'#22160e':'#3a2a1c',s);seg(c,kn,ft,.3,.4,5.4*s,dk?shade('#b87333',-.45):'#b87333',s)},
 head(D){const{c,C}=D,sk=C.skin,bd='#3a2a20';pg(c,[-1.4,1.4,5.2,1.2,6.4,5,5,10,3.6,6.8,2.4,11.4,.8,6.6,-1.6,6.4,-2.4,3],bd,1);pg(c,[3.2,2,4.8,2,4.4,9],C.acc);ln(c,.4,3,.8,6,.5,shade(bd,.4));
  dt(c,0,0,4.7,sk,.9);dt(c,-1.2,-2.4,1.6,shade(sk,.18));pg(c,[-4.7,-.6,-2.8,-2.6,-2.4,3.4,-4.4,3.8],bd);dt(c,-.8,.6,1.1,shade(sk,-.2));
  bx(c,-4.6,-2.2,9,1.4,'#3a2a1a');dt(c,2.7,-1.4,2.4,'#b08030',.6);dt(c,2.7,-1.4,1.5,C.pcol||'#9fe8ff');dt(c,2.2,-1.9,.5,'#fff');dt(c,4.8,.9,1.1,shade(sk,-.12));ln(c,2.4,2.4,5.4,2,1.5,bd)},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{c.translate(-1.4,4);c.translate(0,-T);c.scale(.8,.8);c.translate(0,T);pg(c,[-4.6,-T+4.4,-5,-T-.6,-1.6,-T-3.4,3,-T-3,5,-T-.2,4.6,-T+4.4,0,-T+5.8],'#b87333',1.2);pg(c,[-3.4,-T,-1.2,-T-2.4,2.6,-T-2,3.6,-T,0,-T+1],shade('#b87333',.3));dt(c,0,-T+3,1.1,C.acc,.4)})}};
// --- 9 SYLVA: Wurzelhexe - Geweih aus Aesten, langes moosgruenes Haar, Rindenkorsett, Blaetterrock, barfuss mit Ranken
KIT.sylva={cape:1,
 pal:C=>({au:C.skin,af:C.skin,hand:shade(C.skin,-.1),lu:C.skin,ll:C.skin,ft:shade(C.skin,-.15)}),
 back(D){const{c,C,f,s}=D,lf=C.cape||'#2a3a18';for(let i=0;i<3;i++)cape(D,{len:21-i*4,w0:7,w1:2.5,col:shade(lf,i*.14),dir:.34-i*.16,ph:i*1.3,amp:.22,dx:2.5-i*.8,dy:2+i*.8});
  const h=D.hp(-2.6,-1.4);ribbon(c,h.x,h.y,f,s,{len:24,n:6,w0:5,w1:1.6,dir:.4+D.wind*.6,amp:.26,col:'#3f6a2a'});ribbon(c,h.x+f*1.4*s,h.y+1*s,f,s,{len:17,n:5,w0:3.4,w1:1.2,dir:.15+D.wind*.6,amp:.3,ph:2,col:'#5a8a3a'})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,'#4a3420',1.2);pg(c,[-B.sw+.4,-T*.94,B.sw-.2,-T*.92,B.sw*.4,-T-.4],C.skin);ln(c,.6,-T*.84,1.6,-T*.2,.7,'#2a1c10');ln(c,-1.8,-T*.8,-1.2,-T*.2,.7,'#2a1c10');ln(c,3,-T*.8,3,-T*.3,.7,'#6a4a30');
  qv(c,-B.ww,-T*.3,2,-T*.5,B.ww,-T*.7,.9,C.acc);for(const[x,y]of[[-1.6,-T*.4],[1.6,-T*.56],[3.4,-T*.72]])dt(c,x,y,1,'#7aca3a')},
 skirt(D){const{c,C,B}=D,sw=Math.sin(tick*.08)*.6,g=[shade(C.col,-.15),C.col,shade(C.col,.2)];
  for(let i=0;i<6;i++){const x=-5.6+i*2.2,l=9.6-(i%2)*2.4+(i===5?1:0);pg(c,[x-1.9,-1.6,x+1.9,-1.6,x+2.4+sw*.6,l*.55,x+sw,l,x-2.4+sw*.6,l*.55],g[i%3],.8)}
  ln(c,-B.hw,-1.6,B.hw+.2,-1.6,1.7,'#5a3c22');dt(c,2,-1.6,1.3,C.acc,.4)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D,v=dk?shade('#5a8a3a',-.45):'#5a8a3a';for(const t of[.25,.5,.75]){const a=mix(kn,ft,t-.1),b=mix(kn,ft,t+.1);Lp(c,{x:a.x-1.7*s,y:a.y},{x:b.x+1.7*s,y:b.y},.9*s,tc(v))}},
 arm(D,sh,el,hd,dk){const{c,C,s}=D,v=dk?shade('#5a8a3a',-.45):'#5a8a3a';for(const t of[.3,.6]){const a=mix(el,hd,t-.12),b=mix(el,hd,t+.12);Lp(c,{x:a.x-1.4*s,y:a.y},{x:b.x+1.4*s,y:b.y},.8*s,tc(v))}
  seg(c,sh,el,.1,.42,3.6*s,dk?shade('#4a5a2a',-.4):'#4a5a2a',s)},
 head(D){const{c,C}=D,sk=C.skin,hair='#3f6a2a',wd='#6a4a2a',pu=.6+.4*Math.sin(tick*.1);
  for(const[w,col]of[[2.4,OUT],[1.2,shade(wd,-.3)]]){c.strokeStyle=col===OUT?OUT:tc(col);c.lineWidth=w;c.beginPath();c.moveTo(-1.6,-3.4);c.lineTo(-4.6,-8);c.lineTo(-3.6,-12);c.moveTo(-4.6,-8);c.lineTo(-8,-9.6);c.stroke()}
  pg(c,[-1.6,-2,-5.6,-.6,-5.6,5.6,-2.4,4.6],hair,.7);dt(c,0,0,4,sk,.9);dome(c,0,-.5,4.6,Math.PI*.9,Math.PI*2.02,hair,.6);pg(c,[.4,-4.6,5,-2.8,4.6,-1.8,2.6,-2.6],hair);
  for(const[w,col]of[[2.6,OUT],[1.4,wd]]){c.strokeStyle=col===OUT?OUT:tc(col);c.lineWidth=w;c.beginPath();c.moveTo(1,-4);c.lineTo(3.6,-8.6);c.lineTo(2.2,-13.4);c.moveTo(3.6,-8.6);c.lineTo(7.4,-11);c.moveTo(2.8,-11.2);c.lineTo(5,-14);c.stroke()}
  for(const[x,y]of[[2.2,-13.4],[7.4,-11],[5,-14],[-3.6,-12],[-8,-9.6]]){c.save();c.globalAlpha*=.4*pu;dt(c,x,y,2,C.acc);c.restore();dt(c,x,y,.9,'#e8ffc0')}
  for(const x of[-2.6,0,2.4])pg(c,[x-1.1,-3.4,x+.3,-6,x+1.3,-3.2],'#7aca3a',.4);bx(c,2.1,-.9,1.5,1.6,'#1a4a0c');dt(c,3,-.5,.4,C.acc);dt(c,3.5,2.3,.45,'#a05a50');dt(c,.6,1.6,.4,shade(sk,-.25))},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{c.translate(-.8,3);for(let i=0;i<3;i++){const x=-2.6+i*2.4;pg(c,[x-1.7,-T-.4,x+.4,-T-3.2+i*.4,x+2,-T-.2,x+.6,-T+4.4-i*.3],i===1?'#7aca3a':'#4a8a2a',.8)}})}};
// --- 10 ZEPHIRA: Sturmtaenzerin - federleicht, lange Beine, Pluderhose, bauchfrei, Wolkenhaar, lange wehende Baender
KIT.zephira={cape:1,
 pal:C=>({au:C.skin,af:C.skin,hand:shade(C.skin,-.08),lu:C.col,ll:C.col,ft:C.skin}),
 back(D){const{c,C,S,f,s}=D,a=D.tp(-2,-2),col=C.cape||'#a8d8e8',h=D.hp(-4.4,-.4);
  ribbon(c,a.x,a.y,f,s,{len:34,n:8,w0:4,w1:2.2,dir:1.05+D.wind*.45,amp:.46,col,a:.85});ribbon(c,a.x,a.y+1.5*s,f,s,{len:27,n:7,w0:3.6,w1:1.8,dir:.6+D.wind*.5,amp:.5,ph:2.1,col:C.acc,a:.85});
  ribbon(c,h.x,h.y,f,s,{len:15,n:5,w0:3.6,w1:.8,dir:1.2+D.wind*.4,amp:.35,col:'#eaf8fc'})},
 body(D){const{c,C,B}=D,T=B.T;torso(c,B,C.skin,1.1);pg(c,[-B.sw,-T*.95,-B.ww-.2,-T*.56,B.ww+.6,-T*.54,B.sw,-T*.92,B.sw*.25,-T-.6],C.col,.8);ln(c,-B.ww-.2,-T*.56,B.ww+.6,-T*.54,.9,C.acc);
  ln(c,1.6,-T*.94,2.2,-T*.58,.7,C.acc);dt(c,2.4,-T*.32,.5,shade(C.skin,-.3))},
 skirt(D){const{c,C,B}=D,sw=Math.sin(tick*.1)*.8;pg(c,[-B.hw-.5,-3,B.hw+.6,-3,B.hw+.4,.8,-B.hw-.3,.8],C.acc,.9);ln(c,-B.hw,-1.1,B.hw+.2,-1.1,.6,'#e0c060');
  pg(c,[1.6,.4,4.4,.4,5.4+sw,9.4,3.4+sw,11.6,2.4+sw,8.6],C.acc,.8);dt(c,3,-1.2,1.1,'#e0c060',.4)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D,w=shade(C.col,dk?-.4:0),sh2=shade(C.col,dk?-.5:-.14);seg(c,hp,kn,.12,1,6.2*s,w,s);seg(c,kn,ft,0,.66,5.4*s,w,s);seg(c,kn,ft,.64,.74,3.8*s,dk?shade('#e0c060',-.4):'#e0c060',s);
  const m=mix(hp,kn,.6);Lp(c,{x:m.x-1.4*s,y:m.y-2*s},{x:m.x-.6*s,y:m.y+2.4*s},.7*s,tc(sh2))},
 arm(D,sh,el,hd,dk){const{c,C,s,f}=D;seg(c,el,hd,.55,.82,3.4*s,dk?shade('#e0c060',-.4):'#e0c060',s);const q=mix(el,hd,.7);
  ribbon(c,q.x,q.y,f,s,{len:13,n:4,w0:2.2,w1:.9,dir:.7+D.wind*.5,amp:.5,ph:dk?2:0,col:dk?shade(C.acc,-.35):C.acc,ol:.5,a:.9})},
 head(D){const{c,C}=D,sk=C.skin,hair='#eaf8fc';dt(c,0,0,4,sk,.9);
  pg(c,[4.8,-2.4,2.2,-5.6,-3,-6.2,-9,-4.6,-6.2,-3,-10.6,-.4,-6.6,-.2,-8.6,3.2,-3.8,2.4,-2.2,-1,2.4,-2.2],hair,1);ln(c,-1,-4.6,-7,-3.6,.6,C.acc);ln(c,-2.6,-1.6,-7.4,.6,.6,shade(C.acc,.3));
  bx(c,-3.2,-3.6,7.8,1,C.acc);pg(c,[-2.6,-3.4,-5.6,-10,-3.4,-8.4,-1.4,-3.6],C.acc,.6);bx(c,2.2,-.9,1.4,1.6,'#0f5a6a');dt(c,3.5,2.3,.45,'#b06070')},
 front(D){const{c,C,B}=D,T=B.T;D.tf(()=>{pg(c,[-2.6,-T+3,-2.8,-T,0,-T-1.6,2.8,-T,2.4,-T+3,0,-T+3.8],C.acc,.9);dt(c,0,-T+1,1,'#e0c060',.4)})}};
// --- 11 OGRUK: Bestienbaendiger - Oger mit Bauch, Hauern und Haarknoten, Bestienschaedel auf der Schulter, Knochenkette
KIT.ogruk={fur:1,spikes:1,
 pal:C=>({au:C.skin,af:C.skin,hand:shade(C.skin,-.12),lu:shade(C.leg,.2),ll:shade(C.skin,-.05),ft:shade(C.skin,-.2)}),
 back(D){const{c,C,f,s}=D,h=D.hp(-1.8,-5);cape(D,{len:17,w0:10,w1:13,rag:5,col:shade(C.col,-.35),dx:4,amp:.1});
  const e=ribbon(c,h.x,h.y,f,s,{len:11,n:4,w0:3.8,w1:2,dir:2.9+D.wind*.3,curl:-1.6,amp:.26,col:'#1c1410'});dt(c,h.x,h.y,1.9*s,C.acc,.5*s)},
 body(D){const{c,C,B}=D,T=B.T,sk=C.skin;torso(c,B,sk);pg(c,[1.6,-T*.9,B.sw-.8,-T*.88,B.ww+B.belly-1,-T*.52,1.6,-T*.56],shade(sk,.14));
  qv(c,1,-T*.34,B.ww+B.belly-.4,-T*.2,B.hw-.4,-T*.06,.8,shade(sk,-.3));dt(c,B.ww+B.belly-2.6,-T*.3,.6,shade(sk,-.35));
  ln(c,2.4,-T*.74,5.4,-T*.6,1.1,C.acc);ln(c,2,-T*.62,5,-T*.48,1.1,C.acc);ln(c,-1.6,-T*.7,.4,-T*.5,.7,shade(sk,-.35));ln(c,-.6,-T*.72,-1.2,-T*.52,.7,shade(sk,-.35));
  qv(c,-B.sw+1.4,-T*.88,2,-T*.6,B.sw-.6,-T*.86,.7,'#3a2a1a');for(const[x,y]of[[-2.6,-T*.75],[-.2,-T*.69],[2.4,-T*.69],[4.8,-T*.76]])pg(c,[x-.9,y,x,y+2.6,x+.9,y],'#f0e8d0',.4)},
 skirt(D){const{c,C,B}=D;pg(c,[-B.hw-.4,-1.4,B.hw+1,-1.4,B.hw+1.6,6.6,4.4,8.4,2.4,6.4,0,8.6,-2.6,6.4,-4.6,8.2,-B.hw-1,6.4],shade(C.col,-.1),1);
  for(let i=0;i<7;i++)dt(c,-B.hw+i*2.3,-.6+(i%2)*.8,1.5,'#3b2a1e');ln(c,-B.hw-.2,-2.4,B.hw+.8,-2.4,2.6,'#2a1c14');
  pg(c,[.6,-4.4,5,-4.4,4.4,-.4,2.8,1,1.2,-.4],'#e0d6b8',.8);bx(c,1.5,-3.4,1,1.1,'#111');bx(c,3.2,-3.4,1,1.1,'#111')},
 arm(D,sh,el,hd,dk){const{c,C,s}=D,b=dk?shade('#d8ccaa',-.45):'#d8ccaa';seg(c,el,hd,.3,.86,5.6*s,dk?shade('#4a3424',-.4):'#4a3424',s);for(const t of[.4,.58,.76]){const q=mix(el,hd,t);dt(c,q.x,q.y-2.4*s,1*s,b)}
  seg(c,sh,el,.55,.68,D.B.at*s+.6*s,dk?shade(C.acc,-.45):C.acc,s)},
 leg(D,hp,kn,ft,dk){const{c,C,s}=D;seg(c,kn,ft,.5,.95,5.4*s,dk?shade('#4a3424',-.45):'#4a3424',s);for(const d of[-1.8,0,1.8])dt(c,kn.x+(ft.x-kn.x)*.46+d*s,kn.y+(ft.y-kn.y)*.46,1.3*s,dk?shade('#3b2a1e',-.3):'#5a4230')},
 head(D){const{c,C}=D,sk=C.skin,tk='#f4ecd4';pg(c,[-1.8,-1.8,-6.6,-4.8,-2.6,1.2],shade(sk,-.18),.8);dt(c,0,-.4,4.9,sk,.9);pg(c,[-1.4,1,5.4,.6,6.8,3.8,4.8,6.6,-.8,6.2,-2.6,3.4],sk,1);pg(c,[-1,1.4,5.2,1.2,4.6,2.2,-.6,2.4],sk);
  ln(c,.8,-2.6,5.4,-1.9,1.7,shade(sk,-.32));bx(c,2.8,-1.3,1.4,1.2,'#ffb020');dt(c,5.2,.2,1.2,shade(sk,-.12));dt(c,5.5,1.5,1,OUT);dt(c,5.5,1.5,.55,C.acc);dt(c,5.5,1.3,.4,sk);
  ln(c,1.4,3.8,5.8,3.6,.7,'#2a1410');pg(c,[2.8,4.2,3.5,-.4,4.6,3.8],tk,.6);pg(c,[4.8,4,5.9,.6,6.6,3.8],tk,.6);ln(c,-2.4,-4.4,2,-4,1.1,C.acc);ln(c,-2.6,-2.9,.4,-2.7,.9,C.acc);ln(c,-.6,3.4,.6,5,.5,shade(sk,-.35))},
 front(D){const{c,C,B}=D,T=B.T,bn='#e0d6b8';D.tf(()=>{c.translate(-2.4,4.6);c.translate(0,-T);c.scale(.82,.82);c.translate(0,T);for(let i=0;i<6;i++)dt(c,-5.6+i*2,-T+3.4+(i%2)*1.2,2.5,'#3b2a1e',.5);
   qv(c,-3.6,-T-1,-9.6,-T-2.4,-9.4,-T-9,2.5,bn,.7);pg(c,[-5,-T+3,-5.4,-T-1.2,-2,-T-3.4,3.4,-T-2.8,6.6,-T+.6,6,-T+3,2,-T+4.6],bn,1.2);
   pg(c,[-3.8,-T-.6,-1.6,-T-2.4,3,-T-2,5,-T-.2,1,-T+.6],'#f6f0dc');dt(c,1.6,-T+1.5,1.4,'#16100c');dt(c,1.9,-T+1.6,.6,C.acc);for(let i=0;i<3;i++)pg(c,[2.2+i*1.4,-T+3.2,2.8+i*1.4,-T+5.2,3.5+i*1.4,-T+3],bn,.4)})}};

// ---------------------------------------------------------- KOEPFE VON VORN (Lobby: der gewaehlte Held schaut dich an)
// Kopf-Koordinaten: Mitte = 0/0, Einheit = 1 Figuren-Pixel
const eyes2=(c,dx,y,col,bl)=>{for(const sd of[-1,1]){if(bl)ln(c,sd*dx-.8,y+.6,sd*dx+.8,y+.6,.7,'#222');else bx(c,sd*dx-.7,y,1.4,1.5,col)}};
const KITF={
 morvak(c,C,bl){qv(c,0,-5.6,1.5,-12.5,6.5,-10.5,3,C.acc,.7);pg(c,[-5,-5.8,5,-5.8,5.4,0,5,5.4,-5,5.4,-5.4,0],C.col,1.2);bx(c,-5,-5.8,10,1.6,shade(C.col,.32));bx(c,-5,3,10,2.4,shade(C.col,-.25));
  bx(c,-.75,-5.6,1.5,10.8,'#c9a040');bx(c,-4.2,-2.3,8.4,1.9,'#050505');bx(c,-4.4,-3.2,8.8,.9,'#c9a040');eyes2(c,2.1,-2.1,'#ff3020',bl);for(const sd of[-1,1])for(let i=0;i<3;i++)bx(c,sd*2.6-.7,1+i*1.2,1.4,.5,'#15151a')},
 brakk(c,C,bl){pg(c,[-5.6,-5.2,5.6,-5.2,5.9,4.8,-5.9,4.8],shade(C.col,-.3),1.2);bx(c,-5.6,-2.5,11.2,2.7,C.col);bx(c,-3.8,-2.1,7.6,1.5,'#3a1a08');eyes2(c,2,-2.1,'#ff8a20',bl);bx(c,-.6,.6,1.2,3.8,'#0a0a0a');for(const d of[-4,4])dt(c,d,-3.9,.8,'#c4c8d0')},
 vorgath(c,C,bl){const bone='#e0d6b8';for(const sd of[-1,1])qv(c,sd*3.4,-3.6,sd*11.5,-5.6,sd*9,-15.5,2.8,bone,.7);
  pg(c,[-5,-2,-3,-5.6,3,-5.6,5,-2,4.6,3,2.2,5.6,-2.2,5.6,-4.6,3],C.col,1.2);pg(c,[-3.2,-1.9,3.2,-1.9,2.8,3.4,-2.8,3.4],'#120c0c');eyes2(c,1.6,-.7,'#ff2a2a',bl);
  for(let i=-2;i<2;i++)pg(c,[i*1.3+.1,3.2,i*1.3+.65,5.2,i*1.3+1.2,3.2],bone);pg(c,[-1.1,-1.7,0,-6.4,1.1,-1.7],bone,.6)},
 kael(c,C,bl){const h=shade(C.col,-.42);pg(c,[-6,2.8,-5.4,-3,0,-8.4,5.4,-3,6,2.8,3,5.6,-3,5.6],h,1.2);pg(c,[-3.6,-2.6,0,-6.6,3.6,-2.6,0,-3.6],shade(C.col,-.15));
  pg(c,[-3.4,-2.2,3.4,-2.2,3,3.4,-3,3.4],'#050407');eyes2(c,1.6,-1.2,'#c07bff',bl);bx(c,-3,1.3,6,2.5,C.acc);ln(c,-3,2.5,3,2.5,.5,shade(C.acc,-.4))},
 ulric(c,C,bl){const sk=C.skin||'#d8b89c',hair='#c9963c';pg(c,[-3.8,1.6,3.8,1.6,2.8,6.6,1.1,8.6,0,13,-1.1,8.6,-2.8,6.6],hair,1);bx(c,-1,9.4,2,1.1,'#7a8fa8');dt(c,0,0,4.3,sk,.9);pg(c,[-3.6,1.2,3.6,1.2,2.8,4.4,-2.8,4.4],hair);
  dome(c,0,-.8,5.2,Math.PI,0,C.col,1.1);bx(c,-5.5,-1.8,11,1.7,shade(C.col,-.35));bx(c,-.75,-1.4,1.5,4.8,shade(C.col,-.2));pg(c,[-1.1,-5.8,0,-9.2,1.1,-5.8],shade(C.col,.25),.8);eyes2(c,2,-.1,'#111',bl);for(const x of[-3.6,-2,2,3.6])dt(c,x,-.95,.5,'#d4b050')},
 malachar(c,C,bl){const bone='#d8cfb0',ir='#2b2b30';for(const[x,t]of[[-3.6,-9.4],[-1.8,-11.6],[0,-13.6],[1.8,-11.6],[3.6,-9.4]])pg(c,[x-1.2,-4,x*1.12,t,x+1.2,-4],ir,.7);
  dt(c,0,-.4,4.5,bone,.9);pg(c,[-2.8,2.2,2.8,2.2,2.2,5.8,-2.2,5.8],'#bdb496',.9);for(let i=-1;i<=1;i++)ln(c,i*1.1,3.4,i*1.1,5.2,.4,'#3a362c');
  for(const sd of[-1,1]){dt(c,sd*1.9,-.7,1.7,'#000');if(!bl)dt(c,sd*1.9,-.7,.8,C.acc)}pg(c,[-.6,1.6,0,.4,.6,1.6],'#1a1a1a');bx(c,-4.6,-5,9.2,1.8,ir);bx(c,-4.6,-5,9.2,.6,'#55555e');dt(c,0,-4.1,.8,C.acc)},
 lyra(c,C,bl){const sk=C.skin,hair='#1a0c0c';qv(c,1,-5,7,-11,10,-4,3.2,hair,.6);dt(c,9.6,-3.4,1.4,'#c01818',.4);pg(c,[-5.4,-1,-5.8,6.6,-3.4,5.4,-3.6,-1],hair);pg(c,[5.4,-1,5.8,6.6,3.4,5.4,3.6,-1],hair);
  dt(c,0,0,4.2,sk,.9);dome(c,0,-.5,4.8,Math.PI*1.02,Math.PI*1.98,hair,.5);pg(c,[-4.6,-1.6,-1,-4.4,.6,-1.6],hair);pg(c,[4.6,-1.6,1.4,-4.2,.4,-2.2],hair);bx(c,-4.6,-3.6,9.2,1,C.acc);eyes2(c,1.7,-.5,'#d01010',bl);ln(c,-1,2.5,1,2.5,.7,'#a02030')},
 seraphine(c,C,bl){const sk=C.skin,hair='#f0ecf8';pg(c,[-5.6,-1.5,-6.6,10.5,-3.2,9,-3.4,-1],hair,.6);pg(c,[5.6,-1.5,6.6,10.5,3.2,9,3.4,-1],hair,.6);dt(c,0,0,4.2,sk,.9);dome(c,0,-.5,4.8,Math.PI*1.02,Math.PI*1.98,hair,.5);
  pg(c,[-4.6,-1.4,-.4,-4.4,-.2,-2.2],hair);pg(c,[4.6,-1.4,.4,-4.4,.2,-2.2],hair);bx(c,-4.6,-3.3,9.2,1,'#d4b050');dt(c,0,-2.9,1.1,'#4fa0ff',.4);for(const sd of[-1,1])pg(c,[sd*3.6,-3,sd*8.6,-8.4,sd*6.4,-5.2,sd*8.8,-4.2,sd*4.6,-1.8],'#f6f7fb',.6);
  eyes2(c,1.7,-.4,'#1a2a55',bl);ln(c,-.9,2.5,.9,2.5,.6,'#c07080')},
 voltar(c,C,bl){const sk=C.skin,bd='#3a2a20',gl=C.pcol||'#9fe8ff';pg(c,[-4.8,.6,4.8,.6,5.4,5,3,10.6,1.2,7,0,11.6,-1.2,7,-3,10.6,-5.4,5],bd,1);pg(c,[-.8,3,.8,3,.3,9.4,-.3,9.4],C.acc);
  dt(c,0,0,4.8,sk,.9);dt(c,-1.2,-2.6,1.6,shade(sk,.18));bx(c,-4.8,-2.1,9.6,1.4,'#3a2a1a');for(const sd of[-1,1]){dt(c,sd*2.2,-1.3,2.3,'#b08030',.5);dt(c,sd*2.2,-1.3,1.4,bl?'#3a2a1a':gl);if(!bl)dt(c,sd*2.2-.4,-1.8,.45,'#fff')}
  dt(c,0,1,1.1,shade(sk,-.12));ln(c,-2.6,2.6,2.6,2.6,1.5,bd)},
 sylva(c,C,bl){const sk=C.skin,hair='#3f6a2a',wd='#6a4a2a';for(const sd of[-1,1]){for(const[w,col]of[[2.5,OUT],[1.3,wd]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(sd*2,-4);c.lineTo(sd*5,-8.6);c.lineTo(sd*4,-13.4);c.moveTo(sd*5,-8.6);c.lineTo(sd*8.6,-10.6);c.stroke()}
   for(const[x,y]of[[4,-13.4],[8.6,-10.6]])dt(c,sd*x,y,1,'#e8ffc0');pg(c,[sd*5.4,-1.5,sd*6.6,10,sd*3.2,8.6,sd*3.4,-1],hair,.6)}
  dt(c,0,0,4.1,sk,.9);dome(c,0,-.5,4.7,Math.PI*1.02,Math.PI*1.98,hair,.5);pg(c,[-4.4,-1.6,0,-4.2,4.4,-1.6,0,-2.8],hair);for(const x of[-2.6,0,2.6])pg(c,[x-1.1,-3.6,x,-6.2,x+1.1,-3.6],'#7aca3a',.4);
  eyes2(c,1.7,-.5,'#1a4a0c',bl);ln(c,-.9,2.5,.9,2.5,.6,'#a05a50');dt(c,-2.4,1.4,.4,shade(sk,-.25));dt(c,2.4,1.4,.4,shade(sk,-.25))},
 zephira(c,C,bl){const sk=C.skin,hair='#eaf8fc';pg(c,[-4.4,-2,-9.4,-5.4,-6.2,-1.4,-10.4,1.6,-5.4,2.2,-4,5],hair,.9);pg(c,[4.4,-2,9.4,-5.4,6.2,-1.4,10.4,1.6,5.4,2.2,4,5],hair,.9);dt(c,0,0,4.1,sk,.9);
  pg(c,[-4.8,-1.4,-3.4,-5.6,0,-6.6,3.4,-5.6,4.8,-1.4,2,-3,0,-2,-2,-3],hair,.8);bx(c,-4.4,-3.6,8.8,1,C.acc);pg(c,[3,-3.4,6.4,-10,4.4,-8.4,2,-3.6],C.acc,.5);eyes2(c,1.7,-.5,'#0f5a6a',bl);ln(c,-.8,2.5,.8,2.5,.6,'#b06070')},
 ogruk(c,C,bl){const sk=C.skin,tk='#f4ecd4';qv(c,0,-5,2.5,-11.5,-1.5,-12.5,3.4,'#1c1410',.6);dt(c,0,-5.2,1.8,C.acc,.4);for(const sd of[-1,1])pg(c,[sd*4,-1.8,sd*8.6,-4.4,sd*4.6,1.4],shade(sk,-.18),.8);
  dt(c,0,-.4,5,sk,.9);pg(c,[-4.6,.8,4.6,.8,5.4,4.4,3.2,7,-3.2,7,-5.4,4.4],sk,1);bx(c,-4.2,1,8.4,1.6,sk);ln(c,-3.8,-2.4,3.8,-2.4,1.7,shade(sk,-.32));eyes2(c,2,-1.5,'#ffb020',bl);
  dt(c,0,.6,1.3,shade(sk,-.12));dt(c,0,2,1,OUT);dt(c,0,2,.55,C.acc);dt(c,0,1.7,.45,sk);ln(c,-3,4.2,3,4.2,.7,'#2a1410');for(const sd of[-1,1])pg(c,[sd*2,4.6,sd*2.8,-.2,sd*3.8,4.4],tk,.6);ln(c,-3,-4.6,3,-4.6,1.1,C.acc)}};
