// Fallen Thrones - Figuren zeichnen: Skelett, Waffen, Koepfe, drawFighter
// ---------------------------------------------------------- CHARAKTER-RENDERING (volle Koerper)
// Koerperbau: Standardwerte. Helden haben in CHARS ein eigenes "body" (Beinlaenge, Schulterbreite, Dicke ...)
const BD0={lu:11,ll:11,T:17,au:9,al:9,nk:5.5,hr:4.7,sw:6,ww:4.4,hw:4.8,ch:1,belly:0,at:3.8,af:3.4,lt:4.6,lf:4,ft:2.8};
function bodyOf(C){if(C._bd)return C._bd;const big=C.scale>1.2,fem=C.sex==='f';
 const b=Object.assign({},BD0,fem?{sw:4.6,ww:3,hw:4.6}:big?{sw:7,ww:5.6,hw:6}:null,C.body);
 Object.defineProperty(C,'_bd',{value:b,enumerable:false});return b}
// Zwei-Knochen-IK: von a nach t greifen (Laengen l1,l2), bend = Seite, auf der das Gelenk knickt
function ik2(a,t,l1,l2,bend){let dx=t.x-a.x,dy=t.y-a.y,d=Math.hypot(dx,dy)||.001;const mx=(l1+l2)*.999,mn=Math.abs(l1-l2)+.001;
 if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}else if(d<mn){dx*=mn/d;dy*=mn/d;d=mn}
 const a0=(l1*l1-l2*l2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l1*l1-a0*a0)),ux=dx/d,uy=dy/d;
 return{e:{x:a.x+ux*a0-uy*hh*bend,y:a.y+uy*a0+ux*hh*bend},h:{x:a.x+dx,y:a.y+dy}}}
function skel(x,y,f,s,p,B=BD0,C){
 const ext=Math.max(B.lu*Math.cos(p.fl1)+B.ll*Math.cos(p.fl2),B.lu*Math.cos(p.bl1)+B.ll*Math.cos(p.bl2));
 const pt=(b,a,l)=>({x:b.x+f*Math.sin(a)*l*s,y:b.y+Math.cos(a)*l*s});
 // hy < 0 hebt die ganze Figur (Sprung), hy > 0 geht in die Knie, hx schiebt die Huefte vor/zurueck
 const hx=p.hx||0,dn=Math.max(0,p.hy),ref={x,y:y-ext*s+Math.min(0,p.hy)*s},hip={x:x+f*hx*s,y:ref.y+dn*s};
 const neck=pt(hip,Math.PI-p.lean,B.T),head=pt(neck,Math.PI-p.lean-(p.hd||0)*.5,B.nk),sh=pt(neck,-p.lean,2);
 const la=p.lean*.5;
 const fe=pt(sh,p.fa1+la,B.au),fh=pt(fe,p.fa2+la,B.al);let be=pt(sh,p.ba1+la,B.au),bh=pt(be,p.ba2+la,B.al);
 let fk=pt(ref,p.fl1,B.lu),ff=pt(fk,p.fl2,B.ll),bk=pt(ref,p.bl1,B.lu),bf=pt(bk,p.bl2,B.ll);
 if(hx||dn){ // Fuesse bleiben auf ihrer Hoehe stehen, die Knie geben nach (ein Fuss bleibt bei hx am Platz)
  const leg=(k,t,stay)=>{const sd=((k.x-ref.x)*(t.y-ref.y)-(k.y-ref.y)*(t.x-ref.x))>0?-1:1,r=ik2(hip,{x:t.x+(stay?0:f*hx*s),y:t.y},B.lu*s,B.ll*s,sd);return r};
  const r1=leg(fk,ff,hx<0),r2=leg(bk,bf,hx>0);fk=r1.e;ff=r1.h;bk=r2.e;bf=r2.h}
 const wa=p.wa+la,g2=clamp(p.g2??1,0,1);
 // Zweihand-Waffen: die hintere Hand greift an den Schaft
 if(C&&C.grip!=null&&g2>0){const tx=fh.x+f*Math.sin(wa)*C.grip*s,ty=fh.y+Math.cos(wa)*C.grip*s,
  r=ik2(sh,{x:bh.x+(tx-bh.x)*g2,y:bh.y+(ty-bh.y)*g2},B.au*s,B.al*s,f);be=r.e;bh=r.h}
 return{hip,neck,head,sh,fe,fh,be,bh,fk,ff,bk,bf,wa,ba:p.ba2+la+.5+(p.wbo||0)};
}
function drawWeapon(c,type,h,a,f,s,C){
 const dx=f*Math.sin(a),dy=Math.cos(a),nx=f*Math.cos(a),ny=-Math.sin(a);
 const Q=(t,u=0)=>({x:h.x+dx*t*s+nx*u*s,y:h.y+dy*t*s+ny*u*s});
 const steel='#c9d0d9',dark='#2e2826',wood='#6a4428';
 switch(type){
 case'sword':Lp(c,Q(-4),Q(2),2.2*s,dark);Lp(c,Q(1,-4),Q(1,4),1.8*s,'#b09040');
  poly(c,[Q(2,-1.6),Q(26,-1.2),Q(30,0),Q(26,1.2),Q(2,1.6)],steel);Lp(c,Q(3),Q(25),.6*s,'#7f8794');break;
 case'rusty':Lp(c,Q(-3),Q(1),1.6*s,dark);poly(c,[Q(1,-1.2),Q(16,-.8),Q(18,0),Q(16,1),Q(1,1.2)],'#8a6a50');break;
 case'hammer':Lp(c,Q(-6),Q(28),2.4*s,wood);poly(c,[Q(23,-7),Q(33,-7),Q(33,7),Q(23,7)],'#4b4e55');
  poly(c,[Q(24,-6),Q(32,-6),Q(32,-3),Q(24,-3)],'#7b7f88');poly(c,[Q(26,7),Q(28,12),Q(30,7)],'#3a3c42');break;
 case'axe':Lp(c,Q(-6),Q(30),2.2*s,wood);poly(c,[Q(20,0),Q(17,9),Q(25,13),Q(33,9),Q(30,0)],steel);
  Lp(c,Q(18,9),Q(32,9),.8*s,'#f0f4f8');poly(c,[Q(24,0),Q(27,-5),Q(29,0)],'#888');break;
 case'daggers':Lp(c,Q(-2),Q(1),2*s,dark);Lp(c,Q(1,-2),Q(1,2),1.3*s,'#888');poly(c,[Q(1,-1.2),Q(12,0),Q(1,1.2)],steel);break;
 case'spear':Lp(c,Q(-14),Q(40),1.8*s,wood);poly(c,[Q(38,-2.4),Q(49,0),Q(38,2.4)],'#d8eeff');poly(c,[Q(34,0),Q(36,0),Q(35,5),Q(32,6)],C.acc);break;
 case'scythe':Lp(c,Q(-8),Q(36),2.2*s,'#2a2420');c.strokeStyle='#b9c8b2';c.lineWidth=2.6*s;c.beginPath();
  {const p0=Q(35,0),p1=Q(44,-9),p2=Q(30,-20);c.moveTo(p0.x,p0.y);c.quadraticCurveTo(p1.x,p1.y,p2.x,p2.y);c.stroke();c.strokeStyle=C.acc;c.lineWidth=.8*s;c.stroke()}break;
 case'twin':Lp(c,Q(-3),Q(1),2*s,dark);Lp(c,Q(1,-2.5),Q(1,2.5),1.3*s,C.acc);c.strokeStyle='#e8d0d0';c.lineWidth=2.2*s;c.beginPath();
  {const p0=Q(1),p1=Q(13,2),p2=Q(22,-1.5);c.moveTo(p0.x,p0.y);c.quadraticCurveTo(p1.x,p1.y,p2.x,p2.y);c.stroke()}break;
 case'glaive':Lp(c,Q(-10),Q(30),2*s,'#3a3a46');poly(c,[Q(28,-2.6),Q(44,-1),Q(48,0),Q(44,1.2),Q(28,1.7)],'#eef1f8');
  poly(c,[Q(30,-2.5),Q(33,-6),Q(34,-2.5)],'#c0c6d4');circ(c,Q(28).x,Q(28).y,1.5*s,'#6fa8ff');break;
 case'trident':Lp(c,Q(-8),Q(28),1.7*s,'#8a6a2a');Lp(c,Q(26,-4),Q(26,4),1.5*s,'#d4a937');for(const u of[-4,0,4])poly(c,[Q(26,u-1),Q(34,u),Q(26,u+1)],'#f0d070');break;
 case'bow':{c.strokeStyle='#7a5430';c.lineWidth=1.8*s;c.beginPath();const a0=Q(0,-11),a1=Q(8,0),a2=Q(0,11);c.moveTo(a0.x,a0.y);c.quadraticCurveTo(a1.x,a1.y,a2.x,a2.y);c.stroke();Lp(c,a0,a2,.6*s,'#eee');break}
 case'staff':Lp(c,Q(-10),Q(22),1.7*s,'#2a5a6a');circ(c,Q(24).x,Q(24).y,3.4*s,'rgba(127,224,255,.35)');circ(c,Q(24).x,Q(24).y,2*s,'#cff8ff');break;
 default:if(WPN[type])WPN[type](c,Q,s,C,f);
 }
}
function drawShield(c,C,h,f,s,T){
 if(C.shield==='kite'){const p=(u,v)=>({x:h.x+f*u*s,y:h.y+v*s});
  poly(c,[p(-5,-8),p(5,-8),p(6,-2),p(0,9),p(-6,-2)],'#0a0610');
  poly(c,[p(-4,-7),p(4,-7),p(5,-2),p(0,8),p(-5,-2)],T||shade(C.col,-.3));rc(c,h.x,h.y-.5*s,1.5*s,11*s,T||C.acc);rc(c,h.x,h.y-3*s,8*s,1.5*s,T||C.acc);}
 else{circ(c,h.x,h.y,8.3*s,'#0a0610');circ(c,h.x,h.y,7.5*s,T||'#999');circ(c,h.x,h.y,6.6*s,T||'#6e4626');circ(c,h.x,h.y,3.6*s,T||C.acc);circ(c,h.x,h.y,1.8*s,'#ccc')}
}
function drawHead(c,C,S,f,s,T){
 const h=S.head,fx=d=>h.x+f*d*s,sw=Math.sin(tick*.08)*1.5,skin=T||C.skin||'#d8b89c',arm=T||C.col;
 switch(C.helm){
 case'greathelm':c.strokeStyle=C.acc;c.lineWidth=2.2*s;c.beginPath();c.moveTo(h.x,h.y-5*s);c.quadraticCurveTo(fx(-5),h.y-11*s,fx(-10+sw),h.y-3*s);c.stroke();
  rc(c,h.x,h.y,10*s,11*s,'#0a0610');rc(c,h.x,h.y,9*s,10*s,arm);rc(c,h.x,h.y-4.5*s,9*s,1.4*s,shade(C.col,.3));rc(c,fx(2),h.y-.6*s,5*s,1.3*s,'#050505');rc(c,fx(3),h.y-.6*s,1.3*s,1.3*s,'#ff3020');
  for(let i=0;i<3;i++)rc(c,fx(2.5),h.y+2*s+i*1.2*s,3*s,.5*s,'#222');break;
 case'bucket':rc(c,h.x,h.y,12*s,12*s,'#0a0610');rc(c,h.x,h.y,11*s,11*s,T||shade(C.col,-.3));rc(c,h.x,h.y-1*s,11*s,2.2*s,arm);
  rc(c,fx(2.5),h.y-1*s,4*s,1.1*s,'#ff8a20');rc(c,fx(1.8),h.y+2*s,1.1*s,4*s,'#0a0a0a');for(const d of[-4,4])circ(c,fx(d),h.y-4*s,.8*s,'#bbb');break;
 case'horned':c.strokeStyle='#e0d6b8';c.lineWidth=2.4*s;c.beginPath();c.moveTo(fx(-3),h.y-3*s);c.quadraticCurveTo(fx(-11),h.y-6*s,fx(-7),h.y-15*s);c.stroke();
  circ(c,h.x,h.y,5.9*s,'#0a0610');circ(c,h.x,h.y,5.2*s,arm);rc(c,fx(2),h.y+1.2*s,6*s,4*s,'#140f0f');rc(c,fx(2.2),h.y+.4*s,1.2*s,1.2*s,'#ff2a2a');rc(c,fx(4),h.y+.4*s,1.2*s,1.2*s,'#ff2a2a');
  c.beginPath();c.moveTo(fx(3),h.y-3*s);c.quadraticCurveTo(fx(10),h.y-7*s,fx(6),h.y-15*s);c.stroke();break;
 case'hood':poly(c,[{x:fx(-4),y:h.y-3*s},{x:fx(-10),y:h.y+4*s},{x:fx(-2),y:h.y+5*s}],'#17141d');circ(c,h.x,h.y,6.2*s,'#0a0610');circ(c,h.x,h.y,5.6*s,T||'#211c2a');
  circ(c,fx(1.3),h.y+.6*s,3.4*s,'#050407');rc(c,fx(1.8),h.y-.2*s,1.1*s,1.1*s,'#c07bff');rc(c,fx(3.5),h.y-.2*s,1.1*s,1.1*s,'#c07bff');rc(c,fx(1.5),h.y+2.8*s,5.5*s,2*s,C.acc);break;
 case'nasal':poly(c,[{x:fx(-1),y:h.y+2*s},{x:fx(4.5),y:h.y+2*s},{x:fx(2),y:h.y+9*s}],'#d0a050');circ(c,h.x,h.y,4.4*s,skin);
  c.fillStyle=arm;c.beginPath();c.arc(h.x,h.y-.6*s,4.9*s,Math.PI,0);c.fill();rc(c,fx(3.8),h.y+.6*s,1.1*s,4*s,arm);rc(c,fx(2.4),h.y,1*s,1*s,'#111');break;
 case'crown':circ(c,h.x,h.y,4.6*s,T||'#d8cfb0');circ(c,fx(1.9),h.y-.4*s,1.4*s,'#000');circ(c,fx(1.9),h.y-.4*s,.7*s,C.acc);
  rc(c,fx(1.5),h.y+3.2*s,4*s,1.4*s,'#9a927a');for(let i=-1;i<=1;i++)poly(c,[{x:h.x+i*3*s-1.4*s,y:h.y-3.6*s},{x:h.x+i*3*s,y:h.y-(i?8:10)*s},{x:h.x+i*3*s+1.4*s,y:h.y-3.6*s}],'#2b2b2b');
  circ(c,h.x,h.y-5*s,.8*s,C.acc);break;
 case'skull':circ(c,h.x,h.y,4.2*s,T||'#d6cfb5');circ(c,fx(1.8),h.y-.4*s,1.2*s,'#000');circ(c,fx(1.8),h.y-.4*s,.6*s,'#3ddc84');rc(c,fx(1.5),h.y+3*s,3.5*s,1.2*s,'#9a927a');break;
 case'hair':c.strokeStyle='#1a0c0c';c.lineWidth=2.8*s;c.beginPath();c.moveTo(fx(-3),h.y-3*s);c.quadraticCurveTo(fx(-11),h.y-2*s+sw,fx(-12),h.y+8*s);c.stroke();
  circ(c,fx(-12),h.y+8*s,1.5*s,'#c01818');circ(c,h.x,h.y,4.3*s,skin);c.fillStyle='#1a0c0c';c.beginPath();c.arc(h.x,h.y-.5*s,4.7*s,Math.PI*.95,Math.PI*2.05);c.fill();
  rc(c,h.x,h.y-2.6*s,9*s,.9*s,C.acc);rc(c,fx(2.4),h.y,1*s,1*s,'#c01010');break;
 case'circlet':c.strokeStyle='#f0ecf8';c.lineWidth=4.2*s;c.beginPath();c.moveTo(fx(-2),h.y-2*s);c.quadraticCurveTo(fx(-7),h.y+5*s,fx(-6+sw),h.y+14*s);c.stroke();
  circ(c,h.x,h.y,4.3*s,skin);c.fillStyle='#f0ecf8';c.beginPath();c.arc(h.x,h.y-.5*s,4.7*s,Math.PI*.95,Math.PI*2.05);c.fill();
  rc(c,h.x,h.y-2.4*s,9*s,.9*s,'#c8ccd8');circ(c,fx(3),h.y-2.4*s,.9*s,'#4fa0ff');rc(c,fx(2.4),h.y,1*s,1*s,'#113');break;
 case'fish':poly(c,[{x:fx(-4),y:h.y-3*s},{x:fx(-1),y:h.y-10*s},{x:fx(2),y:h.y-3*s}],T||C.acc);
  ell(c,fx(1.5),h.y,7.2*s,5.2*s,'#0a0610');ell(c,fx(1.5),h.y,6.5*s,4.6*s,skin);
  circ(c,fx(3),h.y-1.2*s,1.9*s,'#fff');circ(c,fx(3.4),h.y-1.2*s,1*s,'#111');Lp(c,{x:fx(4),y:h.y+2*s},{x:fx(7.5),y:h.y+1.6*s},.8*s,'#123');
  for(let i=0;i<3;i++)Lp(c,{x:fx(-1-i*1.5),y:h.y-2*s},{x:fx(-1-i*1.5),y:h.y+2*s},.6*s,shade(C.skin,-.35));break;
 case'shark':poly(c,[{x:fx(-3),y:h.y-4*s},{x:fx(-1),y:h.y-12*s},{x:fx(3),y:h.y-4*s}],T||shade(C.skin,-.2));
  poly(c,[{x:fx(-5),y:h.y-4*s},{x:fx(4),y:h.y-5*s},{x:fx(10),y:h.y+1*s},{x:fx(4),y:h.y+5*s},{x:fx(-5),y:h.y+4*s}],skin);
  poly(c,[{x:fx(1),y:h.y+1.5*s},{x:fx(9),y:h.y+1.5*s},{x:fx(4),y:h.y+4.5*s}],'#3a0a0a');for(let i=0;i<4;i++)poly(c,[{x:fx(2+i*1.7),y:h.y+1.5*s},{x:fx(2.8+i*1.7),y:h.y+3*s},{x:fx(3.6+i*1.7),y:h.y+1.5*s}],'#fff');
  circ(c,fx(3.5),h.y-1.5*s,.9*s,'#111');break;
 case'siren':c.strokeStyle='#2fb8b0';c.lineWidth=4.2*s;c.beginPath();c.moveTo(fx(-2),h.y-2*s);c.quadraticCurveTo(fx(-8),h.y+5*s,fx(-6+sw),h.y+14*s);c.stroke();
  circ(c,h.x,h.y,4.3*s,skin);c.fillStyle='#2fb8b0';c.beginPath();c.arc(h.x,h.y-.5*s,4.7*s,Math.PI*.95,Math.PI*2.05);c.fill();
  for(let i=-1;i<=1;i++)poly(c,[{x:h.x+i*2.6*s-1.2*s,y:h.y-4*s},{x:h.x+i*2.6*s,y:h.y-7.5*s},{x:h.x+i*2.6*s+1.2*s,y:h.y-4*s}],'#f0c0d0');
  rc(c,fx(2.4),h.y,1.1*s,1.1*s,'#7fffff');break;
 }
}
const OUT='#0a0610';
// Einfaerben (Treffer-Blitz, Frost): solange TINT gesetzt ist, malen alle Figuren-Helfer in dieser Farbe
let TINT=null;const tc=col=>TINT||col;
function part(c,a,b,w,col,s){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.strokeStyle=OUT;c.lineWidth=w+1.4*s;c.stroke();c.strokeStyle=tc(col);c.lineWidth=w;c.stroke()}
function ocirc(c,x,y,r,col,s){circ(c,x,y,r+.7*s,OUT);circ(c,x,y,r,tc(col))}
const TRAIL={};
const WLEN={spear:46,nordspear:49,daggers:13,kris:14,twin:22,saber:25,sickle:19,scythe:38,reaper:42,angelglaive:47,greataxe:35,boneaxe:34,maul:34,rootstaff:30,none:8};
function drawFighter(c,C,x,y,f,p,k=1,o={}){
 const s=C.scale*k,B=bodyOf(C),S=skel(x,y,f,s,p,B,C),T=o.flash>0?'#fff':(o.tint||null),gy=o.gy??GROUND,K=(C.kit&&KIT[C.kit])||null,wv=C.wv||C.weapon;
 c.save();c.globalAlpha=o.alpha??1;c.lineCap='round';c.lineJoin='round';
 const pT=TINT;TINT=T;
 const lb=C.leg||C.col,pal=K&&K.pal?K.pal(C):null,dkc=(col,a)=>T?shade(T,-.2):shade(col,a);
 const arm=T||(pal?pal.au:C.col),armD=pal?dkc(pal.au,-.38):dkc(C.col,-.38),armL=T?shade(T,.1):shade(C.col,.3),
  hand=T||(pal?pal.af:shade(C.col,-.15)),handD=pal?dkc(pal.af,-.38):dkc(C.col,-.5),
  fist=T||(pal&&pal.hand)||hand,fistD=pal&&pal.hand?dkc(pal.hand,-.38):handD,
  leg=T||(pal?pal.lu:shade(lb,-.05)),legD=pal?dkc(pal.lu,-.38):dkc(lb,-.42),
  boot=T||(pal?pal.ll:shade(lb,-.55)),bootD=pal?dkc(pal.ll,-.35):(T?shade(T,-.3):shade(lb,-.7)),
  foot=T||(pal&&pal.ft)||boot,footD=pal&&pal.ft?dkc(pal.ft,-.35):bootD,
  skin=T||C.skin||'#d8b89c';
 if(o.shadow){c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,gy+1,(B.sw+6)*s*clamp(1-(gy-y)/120,.4,1),2.8*k,0,0,7);c.fill()}
 if(C.sigil&&c===ctx){c.save();c.globalAlpha*=.55+.15*Math.sin(tick*.1);c.strokeStyle=C.sigil;c.lineWidth=1.2;c.beginPath();c.ellipse(x,gy+1,17*s,5*s,0,0,7);c.stroke();c.beginPath();c.ellipse(x,gy+1,12*s,3.5*s,0,0,7);c.stroke();c.fillStyle=C.sigil;for(let i=0;i<6;i++){const a=tick*.04+i*1.047;c.fillRect(x+Math.cos(a)*14.5*s-1,gy+1+Math.sin(a)*4.3*s-1,2,2)}c.restore()}
 if(C.glow){const cy=y-26*s,pu=.28+.1*Math.sin(tick*.12),g=c.createRadialGradient(x,cy,2,x,cy,30*s);g.addColorStop(0,C.glow);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.globalAlpha*=pu;c.fillStyle=g;c.fillRect(x-30*s,cy-30*s,60*s,60*s);c.restore()}
 // Zeichen-Kontext fuer die Helden-Outfits: tf = Rumpf-Koordinaten (Huefte 0/0, Hals 0/-T, +x = vorn), hf = Kopf-Koordinaten
 const hrot=clamp(p.lean*.35+(p.hd||0),-1.1,1.1),cl=Math.cos(p.lean),sl=Math.sin(p.lean),chd=Math.cos(hrot),shd=Math.sin(hrot);
 const D={c,C,S,f,s,p,B,o,gy,T,wind:clamp(p.lean*.9+(p.hx||0)*.05,-.4,1),
  tp:(u,v)=>({x:S.hip.x+f*s*(u*cl-v*sl),y:S.hip.y+s*(u*sl+v*cl)}),
  hp:(u,v)=>({x:S.head.x+f*s*(u*chd-v*shd),y:S.head.y+s*(u*shd+v*chd)}),
  tf:fn=>{c.save();c.translate(S.hip.x,S.hip.y);c.scale(f*s,s);c.rotate(p.lean);fn();c.restore()},
  hf:fn=>{c.save();c.translate(S.head.x,S.head.y);c.scale(f*s,s);c.rotate(hrot);fn();c.restore()}};
 // --- hinter dem Koerper: Fluegel, Umhang, Haare
 if(C.wings&&!(K&&K.wings)){const sp=o.flap??0,fl=Math.sin(tick*.45)*sp,sx=S.sh.x,sy=S.sh.y;
  [[2,'#8a90a4'],[0,'#f0f2fa']].forEach(([d,col])=>{const ox=-f*d*s,X=v=>sx+ox-f*v*s;
   poly(c,[{x:sx+ox,y:sy},{x:X(10+sp*5),y:sy-(10+sp*12+fl*6)*s},{x:X(21+sp*8),y:sy-(6+sp*16+fl*9)*s},{x:X(19),y:sy+(3-sp*3)*s},{x:X(14),y:sy+(12-sp*5)*s},{x:X(5),y:sy+8*s}],T||col)})}
 if(C.cape&&!(K&&K.cape)){const t=tick*.08,bx=S.hip.x-f*(9+Math.sin(t)*2)*s,by=S.hip.y+7*s;c.fillStyle=T||C.cape;c.beginPath();
  c.moveTo(S.neck.x+f*1*s,S.neck.y);c.lineTo(S.neck.x-f*4*s,S.neck.y+1*s);c.quadraticCurveTo(S.hip.x-f*12*s,S.hip.y-6*s,bx,by);
  c.lineTo(bx+f*3*s,by-2*s);c.lineTo(bx+f*5*s,by+1.5*s);c.lineTo(bx+f*8*s,by-1*s);c.lineTo(S.hip.x,S.hip.y);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=.8*s;c.stroke()}
 if(K&&K.back)K.back(D);
 if(C.weapon==='daggers'||C.weapon==='twin')drawWeapon(c,wv,S.bh,S.ba,f,s,C);
 // --- hinterer Arm, Schild, hinteres Bein
 part(c,S.sh,S.be,B.at*s,armD,s);part(c,S.be,S.bh,B.af*s,handD,s);ocirc(c,S.bh.x,S.bh.y,B.af*.47*s,fistD,s);
 if(K&&K.arm)K.arm(D,S.sh,S.be,S.bh,true);
 if(C.shield)drawShield(c,C,S.bh,f,s*1.05,T);
 part(c,S.hip,S.bk,B.lt*s,legD,s);part(c,S.bk,S.bf,B.lf*s,bootD,s);part(c,S.bf,{x:S.bf.x+f*3.2*s,y:S.bf.y+.3*s},B.ft*s,footD,s);
 if(K&&K.leg)K.leg(D,S.hip,S.bk,S.bf,true);
 // --- Rumpf
 if(K&&K.body)D.tf(()=>K.body(D));
 else{const tx=S.neck.x-S.hip.x,ty=S.neck.y-S.hip.y,L=Math.hypot(tx,ty)||1,nx=-ty/L,ny=tx/L,sw=B.sw*s,ww=B.ww*s,hw=B.hw*s;
  const TP=(t,w)=>{const b=mix(S.hip,S.neck,t);return[{x:b.x+nx*w,y:b.y+ny*w},{x:b.x-nx*w,y:b.y-ny*w}]};
  const[t1,t2]=TP(.95,sw),[w1,w2]=TP(.45,ww),[h1,h2]=TP(0,hw);
  c.beginPath();c.moveTo(t1.x,t1.y);c.lineTo(w1.x,w1.y);c.lineTo(h1.x,h1.y);c.lineTo(h2.x,h2.y);c.lineTo(w2.x,w2.y);c.lineTo(t2.x,t2.y);c.closePath();
  c.fillStyle=arm;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3*s;c.stroke();
  const[c1,c2]=TP(.86,sw*.6),[c3,c4]=TP(.52,ww*.55);poly(c,[c1,c3,c4,c2],armL);
  const[b1,b2]=TP(.1,hw*1.02);Lp(c,b1,b2,2.2*s,T||C.acc);
  if(C.sex==='f'||C.helm==='greathelm'||C.helm==='crown'||C.helm==='siren'){const hp=S.hip;poly(c,[{x:hp.x-4*s,y:hp.y-.5*s},{x:hp.x+4*s,y:hp.y-.5*s},{x:hp.x+5.5*s,y:hp.y+6*s},{x:hp.x-5.5*s,y:hp.y+6*s}],armD)}}
 // --- vorderes Bein, Rock/Robe
 part(c,S.hip,S.fk,B.lt*s,leg,s);part(c,S.fk,S.ff,B.lf*s,boot,s);part(c,S.ff,{x:S.ff.x+f*3.4*s,y:S.ff.y+.3*s},B.ft*s,foot,s);
 if(K&&K.leg)K.leg(D,S.hip,S.fk,S.ff,false);else ocirc(c,S.fk.x,S.fk.y,1.8*s,armD,s);
 if(K&&K.over)K.over(D);
 if(K&&K.skirt)D.tf(()=>K.skirt(D));
 // --- Kopf
 if(K&&K.head){if(!K.noNeck)part(c,S.neck,S.head,2.6*s,skin,s);D.hf(()=>K.head(D))}
 else{part(c,S.neck,S.head,2.6*s,skin,s);ocirc(c,S.head.x,S.head.y,4.7*s,skin,s);drawHead(c,C,S,f,s*1.1,T)}
 // --- Waffe + Schweif
 const WL=WLEN[wv]||30;
 if(o.trail){const TR=o.trail,dx=f*Math.sin(S.wa),dy=Math.cos(S.wa),L=WL*s*1.05;
  if(o.atk)TR.push([S.fh.x+dx*L*.35,S.fh.y+dy*L*.35,S.fh.x+dx*L,S.fh.y+dy*L]);else TR.shift();while(TR.length>9)TR.shift();
  if(TR.length>1){c.save();c.fillStyle=C.wg||'#e8f6ff';for(let i=1;i<TR.length;i++){const a=TR[i-1],b=TR[i];c.globalAlpha=(o.alpha??1)*.5*i/TR.length;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.lineTo(b[2],b[3]);c.lineTo(b[0],b[1]);c.closePath();c.fill()}c.restore()}}
 if(C.wg&&!o.noWeapon){const dx=f*Math.sin(S.wa),dy=Math.cos(S.wa),L=Math.min(WL,44)*s;c.save();c.globalAlpha*=.4+.15*Math.sin(tick*.2);c.strokeStyle=C.wg;c.lineWidth=5*s;c.beginPath();c.moveTo(S.fh.x,S.fh.y);c.lineTo(S.fh.x+dx*L,S.fh.y+dy*L);c.stroke();c.restore()}
 if(!o.noWeapon)drawWeapon(c,wv,S.fh,S.wa,f,s*1.05,C);
 // --- vorderer Arm, Schulter
 part(c,S.sh,S.fe,B.at*s,arm,s);part(c,S.fe,S.fh,B.af*s,hand,s);ocirc(c,S.fh.x,S.fh.y,B.af*.5*s,fist,s);
 if(K&&K.arm)K.arm(D,S.sh,S.fe,S.fh,false);
 if(C.fur&&!(K&&K.fur)){for(let i=0;i<5;i++)circ(c,S.sh.x+f*(i-2)*1.6*s,S.sh.y-1*s+(i%2)*s,2.3*s,T||'#3b2a1e')}
 if(K&&K.front)K.front(D);
 else{ocirc(c,S.sh.x,S.sh.y,C.pa*1.05*s,armD,s);circ(c,S.sh.x,S.sh.y-.5*s,C.pa*.7*s,armL)}
 if(C.spikes&&!(K&&K.spikes))for(const d of[-1,0,1])poly(c,[{x:S.sh.x+d*2.5*s-s,y:S.sh.y-C.pa*.6*s},{x:S.sh.x+d*3*s,y:S.sh.y-(C.pa+3.5)*s},{x:S.sh.x+d*2.5*s+s,y:S.sh.y-C.pa*.6*s}],T||'#aaa');
 if(C.mh&&!K){for(const h of[S.fh,S.bh]){circ(c,h.x,h.y,2.7*s,OUT);circ(c,h.x,h.y,2.1*s,'#9aa4b0');circ(c,h.x-.5*s,h.y-.6*s,.8*s,'#e8f0f8')}if(tick%24<4)circ(c,S.fh.x,S.fh.y,4*s,'rgba(160,230,255,.45)')}
 // --- Entwicklungs-Extras
 if(C.horns){const h=S.head;for(const sd of[-1,1])poly(c,[{x:h.x+sd*2.4*s,y:h.y-4*s},{x:h.x+sd*7*s,y:h.y-9*s},{x:h.x+sd*8.5*s,y:h.y-13.5*s},{x:h.x+sd*5*s,y:h.y-8*s},{x:h.x+sd*1*s,y:h.y-5*s}],C.horns)}
 if(C.orbs){for(let i=0;i<3;i++){const a=tick*.06+i*2.094,ox=x+Math.cos(a)*15*s,oy=y-24*s+Math.sin(a)*5*s-Math.sin(tick*.08+i)*3*s;c.save();c.globalAlpha*=.35;circ(c,ox,oy,3.4*s,C.orbs);c.restore();circ(c,ox,oy,1.6*s,'#ffffff')}}
 if(C.mark){const h=S.head,gc=C.glow||'#ffe080';
  if(C.mark==='halo'){c.strokeStyle=gc;c.lineWidth=1.4*s;c.beginPath();c.ellipse(h.x,h.y-(K?10.5:8.5)*s,5*s,1.8*s,0,0,7);c.stroke()}
  else if(C.mark==='crown'&&c===ctx)drawCrown(h.x,h.y-(K?7:5.5)*s,.5*s);
  else if(C.mark==='flames'){for(const[px,py,sz]of[[S.sh.x,S.sh.y-2*s,1],[h.x,h.y-6*s,.8]])for(let i=-1;i<=1;i++){const fh=(5+Math.sin(tick*.4+i*2+px)*2)*s*sz;poly(c,[{x:px+i*2.4*s-1.6*s,y:py},{x:px+i*2.4*s+Math.sin(tick*.3+i)*s,y:py-fh},{x:px+i*2.4*s+1.6*s,y:py}],i?gc:'#fff2a0')}}
  else if(C.mark==='eyes'){const ex=h.x+f*2.9*s,ey=h.y-.3*s;circ(c,ex,ey,1.4*s,gc);c.strokeStyle=gc;c.lineWidth=1*s;c.globalAlpha*=.6;c.beginPath();c.moveTo(ex,ey);c.lineTo(ex-f*8*s,ey-1.5*s+Math.sin(tick*.2)*s);c.stroke()}}
 TINT=pT;c.restore();
}
