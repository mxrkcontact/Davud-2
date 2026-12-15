// Fallen Thrones - Titanen (Bestien) und Hintergruende
// ---------------------------------------------------------- TITANEN (Duell-Hintergrund)
const pl=(c,pts,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts)c.lineTo(p[0],p[1]);c.closePath();c.fill()};
const el=(c,x,y,rx,ry,r,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fill()};
function tail(c,pts,w0,col){c.strokeStyle=col;c.lineCap='round';for(let i=0;i<pts.length-1;i++){c.lineWidth=w0*(1-i/pts.length)+1;c.beginPath();c.moveTo(pts[i][0],pts[i][1]);c.lineTo(pts[i+1][0],pts[i+1][1]);c.stroke()}}
function sline(c,w,col,...p){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
function wingD(c,sx,sy,flap,col,b){
 const ex=sx-18,ey=sy-46-flap,tx=sx-72,ty=sy-34-flap*1.6;
 if(b.beak){pl(c,[[sx,sy],[ex,ey],[tx,ty],[tx+6,ty+14],[sx-60,sy-6],[sx-48,sy+4],[sx-30,sy-2],[sx-14,sy+8]],col);
  c.strokeStyle=shade(b.col,-.3);c.lineWidth=1;for(let i=0;i<=6;i++){const u=i/6,px=ex+(tx-ex)*u,py=ey+(ty-ey)*u;c.beginPath();c.moveTo(px,py);c.lineTo(px-4,py+30-u*12);c.stroke()}}
 else{pl(c,[[sx,sy],[ex,ey],[tx,ty],[sx-62,sy+2],[sx-46,sy-8],[sx-32,sy+6],[sx-16,sy-4],[sx-4,sy+10]],b.bone?'rgba(70,80,60,.5)':col);
  const bc=b.bone?'#d9d2bc':shade(b.col,-.55);sline(c,3,bc,sx,sy,ex,ey,tx,ty);sline(c,1.5,bc,ex,ey,sx-62,sy+2);sline(c,1.5,bc,ex,ey,sx-46,sy-8);sline(c,1.5,bc,ex,ey,sx-32,sy+6)}
}
function bDragon(c,b,st,T){
 const col=b.col,dk=shade(col,-.45),lt=shade(col,.2),fast=st.l>.5||st.air>.2,flap=Math.sin(T*(fast?.18:.05))*(fast?16:10);
 wingD(c,-2,-80,flap+8,dk,b);
 const tp=[];for(let i=0;i<=10;i++)tp.push([-32-i*9,-52+i*2.5+Math.sin(T*.05+i*.7)*5*(i/10)]);tail(c,tp,14,dk);
 if(b.bone)for(let i=1;i<10;i+=2)circ(c,tp[i][0],tp[i][1],3,'#cfc8b0');
 pl(c,[[-30,-58],[-14,-58],[-16,-30],[-20,-4],[-10,0],[-32,0],[-28,-30]],dk);pl(c,[[18,-56],[32,-56],[32,-30],[36,-4],[44,0],[24,0],[22,-30]],dk);
 el(c,0,-58,38,21,-.08,col);el(c,4,-50,30,10,-.08,b.bone?'#24251f':lt);
 if(b.bone){c.strokeStyle='#d9d2bc';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-20+i*8,-76);c.quadraticCurveTo(-24+i*8,-58,-18+i*8,-42);c.stroke()}sline(c,3,'#d9d2bc',-36,-70,30,-74)}
 else for(let i=0;i<6;i++)pl(c,[[-28+i*10,-76],[-24+i*10,-86],[-20+i*10,-76]],dk);
 pl(c,[[-34,-56],[-18,-56],[-20,-30],[-24,-4],[-14,0],[-36,0],[-32,-30]],col);pl(c,[[22,-54],[36,-54],[36,-30],[40,-4],[48,0],[28,0],[26,-30]],col);
 const hx=60+st.l*30-st.r*20,hy=-112+st.l*34-st.r*4;
 if(b.bone){for(let i=0;i<=6;i++){const u=i/6;circ(c,24+(hx-8-24)*u+Math.sin(u*3)*-8,-66+(hy+4+66)*u,5-u,'#cfc8b0')}}
 else{c.strokeStyle=col;c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(24,-66);c.quadraticCurveTo(46,-108+st.l*20,hx-8,hy+4);c.stroke()}
 const hc=b.head||col;
 if(b.beak){el(c,hx,hy,12,9,0,hc);pl(c,[[hx-8,hy-6],[hx-24,hy-14],[hx-12,hy-1]],shade(col,.35));
  c.save();c.translate(hx+8,hy+3);c.rotate(st.j*.5);pl(c,[[0,0],[14,1],[10,5],[0,4]],'#b8861a');c.restore();
  pl(c,[[hx+6,hy-5],[hx+22,hy-3],[hx+26,hy+5],[hx+20,hy+3],[hx+8,hy+4]],'#d9a520')}
 else{c.save();c.translate(hx-4,hy+3);c.rotate(st.j*.55);pl(c,[[0,0],[24,1],[22,5],[2,6]],shade(hc,-.3));for(let i=0;i<4;i++)pl(c,[[6+i*5,1],[8+i*5,-2],[10+i*5,1]],'#e8e0cc');c.restore();
  pl(c,[[hx-10,hy-7],[hx+18,hy-3],[hx+26,hy+2],[hx+2,hy+4],[hx-10,hy+3]],hc);
  for(let i=0;i<3;i++)pl(c,[[hx+6+i*5,hy+3],[hx+8+i*5,hy+7],[hx+10+i*5,hy+3]],'#e8e0cc');
  const hn=b.bone?'#e0d8c0':b.bat?'#2a0a0c':'#cfc6a8';sline(c,3,hn,hx-6,hy-6,hx-16,hy-14,hx-26,hy-12);sline(c,2.5,hn,hx-2,hy-7,hx-10,hy-20,hx-20,hy-24);
  if(b.bat)pl(c,[[hx-4,hy-6],[hx-2,hy-16],[hx+3,hy-6]],col)}
 wingD(c,4,-82,flap,b.bat?shade(col,-.1):col,b);
 return{mouth:[hx+24,hy+4],eye:[hx+5,hy-2],chest:[10,-60]};
}
function bTrex(c,b,st,T){
 const col=b.col,dk=shade(col,-.45),lt=shade(col,.2);
 const tp=[];for(let i=0;i<=10;i++)tp.push([-30-i*9,-72+i*1.5+Math.sin(T*.05+i*.6)*4*(i/10)]);tail(c,tp,24,dk);
 pl(c,[[-14,-70],[4,-74],[6,-44],[0,-10],[10,0],[-14,0],[-12,-14],[-20,-44]],dk);
 el(c,0,-78,40,26,-.25,col);el(c,10,-70,28,13,-.3,lt);for(let i=0;i<7;i++)circ(c,-26+i*8,-96+i*-2.5+i*i*.2,2.5,dk);
 pl(c,[[-20,-76],[6,-82],[10,-48],[2,-12],[14,-2],[18,0],[-12,0],[-10,-12],[-22,-46]],col);
 const hx=46+st.l*26-st.r*16,hy=-114+st.l*24;sline(c,22,col,22,-90,hx-12,hy+2);
 c.save();c.translate(hx-12,hy+5);c.rotate(st.j*.6);pl(c,[[0,0],[36,2],[32,10],[0,10]],dk);for(let i=0;i<5;i++)pl(c,[[6+i*6,1],[8+i*6,-4],[10+i*6,1]],'#e8e0cc');c.restore();
 pl(c,[[hx-20,hy-12],[hx+10,hy-15],[hx+26,hy-7],[hx+28,hy+5],[hx-14,hy+8]],col);
 for(let i=0;i<5;i++)pl(c,[[hx-4+i*6,hy+5],[hx-2+i*6,hy+10],[hx+i*6,hy+5]],'#e8e0cc');sline(c,3,dk,hx-10,hy-11,hx+8,hy-12);sline(c,4,dk,26,-82,36,-70,40,-73);
 return{mouth:[hx+26,hy+6],eye:[hx+3,hy-7],chest:[10,-80]};
}
function bTrike(c,b,st,T){
 const col=b.col,dk=shade(col,-.45),lt=shade(col,.15),hx=60+st.l*28-st.r*16,hy=-52+st.l*6;
 tail(c,[[-40,-52],[-56,-46],[-70,-38],[-82,-30]],16,dk);pl(c,[[-30,-50],[-16,-50],[-16,0],[-30,0]],dk);pl(c,[[22,-50],[36,-50],[36,0],[22,0]],dk);
 el(c,0,-54,48,27,0,col);el(c,4,-44,36,12,0,lt);for(let i=0;i<7;i++)circ(c,-30+i*10,-78+Math.abs(i-3)*2,3,dk);
 pl(c,[[-36,-48],[-20,-48],[-20,0],[-36,0]],col);pl(c,[[16,-48],[30,-48],[30,0],[16,0]],col);sline(c,18,col,36,-58,hx-8,hy+2);
 el(c,hx-12,hy-10,11,26,-.35,shade(b.acc,-.25));for(let i=0;i<7;i++){const a=-2.4+i*.42;pl(c,[[hx-12+Math.cos(a)*22,hy-10+Math.sin(a)*24],[hx-12+Math.cos(a)*30,hy-10+Math.sin(a)*32],[hx-12+Math.cos(a+.2)*22,hy-10+Math.sin(a+.2)*24]],'#d8cfb0')}
 sline(c,3,'#bdb39a',hx-2,hy-6,hx+14,hy-16,hx+32,hy-14);c.save();c.translate(hx+6,hy+6);c.rotate(st.j*.35);pl(c,[[0,0],[18,0],[14,7],[0,6]],dk);c.restore();
 pl(c,[[hx-12,hy-10],[hx+18,hy-4],[hx+26,hy+6],[hx+8,hy+12],[hx-12,hy+8]],col);sline(c,3.5,'#efe4c8',hx+2,hy-8,hx+18,hy-20,hx+40,hy-20);sline(c,3,'#efe4c8',hx+20,hy+1,hx+28,hy-7);
 return{mouth:[hx+26,hy+6],eye:[hx+6,hy-4],chest:[20,-56]};
}
function bSerpent(c,b,st,T){
 const N=26,pts=[];for(let i=0;i<=N;i++){const s=i/N;let x=-30+s*40+Math.sin(s*7+T*.04)*20*(1-s*.6),y=-s*150+Math.cos(s*5+T*.03)*6;const e=s*s*s;x+=e*(st.l*70-st.r*30);y+=e*st.l*50;pts.push([x,y])}
 el(c,-30,-6,36,9,0,shade(b.col,-.4));el(c,6,-4,28,7,0,shade(b.col,-.3));
 for(let i=0;i<N;i++){c.strokeStyle=i%2?b.col:shade(b.col,-.18);c.lineWidth=18-i*.42;c.lineCap='round';c.beginPath();c.moveTo(pts[i][0],pts[i][1]);c.lineTo(pts[i+1][0],pts[i+1][1]);c.stroke()}
 for(let i=2;i<N-2;i+=3)circ(c,pts[i][0]+3,pts[i][1],2,b.acc);
 const[hx,hy]=pts[N];el(c,hx-8,hy+8,14,20,.3,shade(b.col,-.2));circ(c,hx-10,hy+4,3,b.acc);circ(c,hx-6,hy+14,3,b.acc);
 c.save();c.translate(hx-4,hy+4);c.rotate(st.j*.8);pl(c,[[0,0],[20,1],[18,5],[0,5]],shade(b.col,-.3));pl(c,[[14,0],[16,-5],[18,0]],'#eee');c.restore();
 pl(c,[[hx-10,hy-7],[hx+16,hy-3],[hx+21,hy+3],[hx-6,hy+5]],b.col);pl(c,[[hx+10,hy+3],[hx+12,hy+9],[hx+14,hy+3]],'#eee');
 return{mouth:[hx+19,hy+3],eye:[hx+4,hy-3],chest:[pts[12][0],pts[12][1]]};
}
function bWolf(c,b,st,T){
 const col=b.col,dk=shade(col,-.45),lt=shade(col,.3),hx=56+st.l*26-st.r*18,hy=-90+st.l*20;
 tail(c,[[-38,-62],[-50,-72],[-58,-84],[-60,-96],[-55,-106]],15,lt);
 pl(c,[[-30,-58],[-18,-58],[-20,-4],[-12,0],[-30,0],[-30,-20]],dk);pl(c,[[20,-58],[32,-58],[32,-4],[40,0],[22,0],[22,-20]],dk);
 el(c,0,-60,42,19,-.05,col);for(let i=0;i<8;i++)pl(c,[[-34+i*9,-74],[-30+i*9,-84+(i%2)*3],[-26+i*9,-74]],col);
 pl(c,[[-36,-58],[-24,-58],[-26,-4],[-18,0],[-36,0],[-36,-20]],col);pl(c,[[14,-58],[26,-58],[26,-4],[34,0],[16,0],[16,-20]],col);
 el(c,30,-68,18,22,0,lt);for(let i=0;i<5;i++)circ(c,22+i*4,-50+Math.sin(i)*3,5,lt);sline(c,16,col,30,-72,hx-6,hy+4);
 pl(c,[[hx-8,hy-6],[hx-6,hy-24],[hx+2,hy-8]],dk);pl(c,[[hx-2,hy-6],[hx+2,hy-24],[hx+8,hy-7]],col);
 c.save();c.translate(hx+2,hy+5);c.rotate(st.j*.55);pl(c,[[0,0],[22,1],[20,6],[0,6]],dk);pl(c,[[14,0],[16,-4],[18,0]],'#fff');c.restore();
 el(c,hx,hy,13,10,0,col);pl(c,[[hx+4,hy-4],[hx+26,hy],[hx+27,hy+5],[hx+4,hy+6]],col);circ(c,hx+26,hy+1,2.2,'#111');pl(c,[[hx+14,hy+5],[hx+16,hy+9],[hx+18,hy+5]],'#fff');
 return{mouth:[hx+25,hy+5],eye:[hx+6,hy-3],chest:[24,-64]};
}
const BEASTFN={dragon:bDragon,trex:bTrex,trike:bTrike,serpent:bSerpent,wolf:bWolf};
const HDL=typeof HD!=='undefined'?HD.L:1; // HD-Probe: Kulissen und Bestien in mehrfacher Aufloesung vorrendern
const BL=document.createElement('canvas');BL.width=W*HDL;BL.height=H*HDL;BL._ss=HDL;const bctx=BL.getContext('2d');
function renderBeasts(list,alpha,ton='rgba(10,60,90,.42)'){
 bctx.setTransform(HDL,0,0,HDL,0,0);bctx.clearRect(0,0,W,H);const fx=[];
 for(const it of list){const{b,x,gy,f,st,k}=it;bctx.save();bctx.translate(x,gy);bctx.scale(f*k,k);
  if(b.type==='dragon')bctx.translate(0,-st.air*45);else bctx.rotate(-st.air*.15);
  bctx.translate(-st.r*14,st.d*40);bctx.rotate(-st.d*.3);
  const M=bctx.getTransform(),r=BEASTFN[b.type](bctx,b,st,tick+(it.seed||0));bctx.restore();
  const tp=p=>{const q=M.transformPoint(new DOMPoint(p[0],p[1]));return{x:q.x/HDL,y:q.y/HDL}};
  fx.push({b,eye:tp(r.eye),mouth:tp(r.mouth),chest:tp(r.chest),st,k,f})}
 bctx.globalCompositeOperation='source-atop';bctx.fillStyle=ton;bctx.fillRect(0,0,W,H);bctx.globalCompositeOperation='source-over';
 ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(BL,0,0);ctx.restore();
 for(let i=0;i<fx.length;i++){const e=fx[i],o=fx[1-i];
  if(e.st.br>.05){const tgt=o?o.chest:{x:e.mouth.x+e.f*240,y:e.mouth.y+20};
   if(e.b.breath==='roar'){ctx.save();ctx.strokeStyle='rgba(200,240,255,.45)';ctx.lineWidth=2;for(let j=0;j<3;j++){const r=((tick*3+j*20)%60)*e.k;ctx.beginPath();ctx.arc(e.mouth.x,e.mouth.y,r,e.f>0?-.6:Math.PI-.6,e.f>0?.6:Math.PI+.6);ctx.stroke()}ctx.restore()}
   else{const dx=tgt.x-e.mouth.x,dy=tgt.y-e.mouth.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w0=3*e.k,w1=(18+Math.random()*6)*e.k;
    ctx.save();ctx.globalAlpha=.75*e.st.br;poly(ctx,[{x:e.mouth.x+nx*w0,y:e.mouth.y+ny*w0},{x:tgt.x+nx*w1,y:tgt.y+ny*w1},{x:tgt.x-nx*w1,y:tgt.y-ny*w1},{x:e.mouth.x-nx*w0,y:e.mouth.y-ny*w0}],e.b.breath);
    ctx.globalAlpha=.6*e.st.br;poly(ctx,[{x:e.mouth.x,y:e.mouth.y},{x:tgt.x+nx*w1*.35,y:tgt.y+ny*w1*.35},{x:tgt.x-nx*w1*.35,y:tgt.y-ny*w1*.35}],'#fff8e0');
    circ(ctx,tgt.x,tgt.y,w1*1.1,e.b.breath);ctx.restore()}}
  const r=(e.st.j>.5?2.2:1.6)*e.k;ctx.save();ctx.globalAlpha=.35;circ(ctx,e.eye.x,e.eye.y,r*2.5,e.b.eye);ctx.globalAlpha=1-e.st.d*.8;circ(ctx,e.eye.x,e.eye.y,r,e.b.eye);ctx.restore()}
}
const BS=[{l:0,j:0,r:0,d:0,br:0,air:0},{l:0,j:0,r:0,d:0,br:0,air:0}];
function beastTarget(F,side){let l=0,j=0,r=0,d=0,br=0;
 if(isAtk(F)){const m=F.mv,k=F.at,end=m.s+Math.min(m.a,20);
  if(k<m.s)l=-.4*k/m.s;else if(k<end+6){l=1;j=1}else l=Math.max(0,1-(k-end-6)/12);
  if(F.act==='special')j=1;if(F.act==='ult'&&k<75){br=1;j=1}}
 if(F.act==='dash')l=F.dashD>0?.4:-.3;
 if(G&&G.cine&&G.cine.side===side){j=1;l=-.3}
 if(F.act==='hit')r=1-clamp(F.at/(F.stunMax||12),0,1);
 if(F.act==='ko')d=1;
 return{l,j,r,d,br,air:F.y===undefined?0:clamp((GROUND-F.y)/60,0,1)}}
function lerpBS(bs,t){for(const k in t)bs[k]+=(t[k]-bs[k])*(k==='d'?.04:.22)}

// ---------------------------------------------------------- KULISSEN-WERKZEUG (Karten in welten.js und welten_duell.js)
function mkLayer(fn){const b=document.createElement('canvas');b.width=660*HDL;b.height=H*HDL;b._ss=HDL;const g=b.getContext('2d');g.scale(HDL,HDL);g.translate(90,0);fn(g);return b}
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
function coral(g,x,y,len,a,d,col){if(!d)return;const x2=x+Math.sin(a)*len,y2=y-Math.cos(a)*len;g.strokeStyle=col;g.lineWidth=d*.9;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();coral(g,x2,y2,len*.75,a-.5,d-1,col);coral(g,x2,y2,len*.7,a+.45,d-1,col)}
const bubbles=[];for(let i=0;i<34;i++)bubbles.push({x:Math.random()*660-90,y:Math.random()*H,vy:rnd(-.7,-.25),r:rnd(.8,2.2),ph:rnd(0,6)});
function drawBubbles(){ctx.strokeStyle='rgba(200,245,255,.5)';ctx.lineWidth=.8;ctx.beginPath();for(const b of bubbles){const x=b.x+Math.sin(tick*.05+b.ph)*1.5;ctx.moveTo(x+b.r,b.y);ctx.arc(x,b.y,b.r,0,7)}ctx.stroke()}
// Material des gefallenen Throns je Welt (gleiche Silhouette wie im Hauptmenue): hell, mittel, dunkel, Umriss, Zierde, Licht
const KMAT=[{l:'#7fa6b0',m:'#4a727f',d:'#234552',k:'#0a1a22',tr:'#d4b050',gl:'95,232,255'},{l:'#5a5358',m:'#332d32',d:'#1a1519',k:'#080507',tr:'#8a4a2a',gl:'255,110,30'},
 {l:'#eaf8ff',m:'#9ccbe6',d:'#4f86ae',k:'#17344e',tr:'#ffffff',gl:'190,240,255'},{l:'#8a6a44',m:'#5c4229',d:'#352416',k:'#120b06',tr:'#6a8a3a',gl:'150,255,100'}];
const KU={
 // feste Zufallsfolge (nur beim Vorrendern) und fester Zufallswert zu zwei Zahlen (auch je Bild erlaubt)
 rng:s=>()=>(s=(s*16807)%2147483647)/2147483647,
 h(a,b=0){let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)^0x5bf03635;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},
 // Flaeche und Linie aus Punktlisten [[x,y],...]
 pg(g,p,fill,st,lw=1){g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.lineJoin='round';g.stroke()}},
 li(g,p,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.stroke()},
 el(g,x,y,rx,ry,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()},
 lg(g,x0,y0,x1,y1,c){const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q},
 // weicher Lichtfleck aus einem gemerkten Bildchen (viel billiger als ein Verlauf je Bild)
 gls:{},gl(g,x,y,r,rgb,a=1,ry=r){let s=KU.gls[rgb];if(!s){s=KU.gls[rgb]=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${rgb},1)`);q.addColorStop(.35,`rgba(${rgb},.55)`);q.addColorStop(.7,`rgba(${rgb},.14)`);q.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=q;c.fillRect(0,0,64,64)}
  const o=g.globalAlpha;g.globalAlpha=o*clamp(a,0,1);g.drawImage(s,x-r,y-ry,r*2,ry*2);g.globalAlpha=o},
 // kleines vorgerendertes Teil: Ursprung bei (ox,oy)
 spr(w,h,ox,oy,fn){const b=document.createElement('canvas');b.width=Math.ceil(w*HDL);b.height=Math.ceil(h*HDL);const g=b.getContext('2d');g.scale(HDL,HDL);g.translate(ox,oy);fn(g);b.put=(c,x,y,a=0,k=1,al=1)=>{c.save();c.translate(x,y);if(a)c.rotate(a);if(k!==1)c.scale(k,k);if(al!==1)c.globalAlpha*=al;c.drawImage(b,-ox,-oy,w,h);c.restore()};return b},
 // links zeichnen und an der Bildmitte gespiegelt wiederholen
 paar(g,fn){for(const sd of[0,1]){g.save();if(sd){g.translate(W,0);g.scale(-1,1)}fn(g,sd);g.restore()}},
 // unruhige Hoehenlinie von x0 bis x1
 grat(r,x0,x1,st,y,lo,hi,j){const p=[];for(let x=x0;x<=x1;x+=st){y=clamp(y+(r()-.5)*j,lo,hi);p.push([x,y])}return p},
 // Steinbrocken mit heller Oberkante
 stein(g,x,y,w,h,M,a=0){g.save();g.translate(x,y);g.rotate(a);KU.pg(g,[[-w/2,0],[-w*.42,-h*.8],[-w*.1,-h],[w*.4,-h*.86],[w/2,-h*.1],[w*.3,0]],M.m,M.k,.7);KU.pg(g,[[-w*.42,-h*.8],[-w*.1,-h],[w*.4,-h*.86],[w*.22,-h*.62],[-w*.2,-h*.6]],M.l);KU.pg(g,[[w*.22,-h*.62],[w*.4,-h*.86],[w/2,-h*.1],[w*.3,0]],M.d);g.restore()},
 // Der gefallene Thron: drei Zacken, die mittlere abgebrochen, 8 Grad gekippt, auf Truemmern. y = Boden, k=1 ist 112 hoch
 thron(g,x,y,k,wd,f=1){const M=KMAT[wd],{pg,li,el}=KU;g.save();g.translate(x,y);g.scale(k*f,k);
  KU.gl(g,0,-52,92,M.gl,.3);
  for(const[a,w,h,q]of[[-50,30,22,-.2],[52,34,24,.18],[-70,18,12,.3],[74,20,13,-.25],[-30,26,24,.1],[34,24,22,-.12]])KU.stein(g,a,4,w,h,M,q);
  g.save();g.rotate(.14);const gk=KU.lg(g,-34,0,34,0,[M.l,M.m,M.d]);
  pg(g,[[-27,-14],[-29,-74],[-31,-80],[-23,-112],[-15,-82],[-10,-84],[-9,-95],[-5,-91],[-1,-98],[3,-90],[8,-94],[10,-84],[15,-82],[23,-112],[31,-80],[29,-74],[27,-14]],gk,M.k,2);
  pg(g,[[-18,-34],[-19,-70],[0,-78],[19,-70],[18,-34]],M.k);li(g,[[-23,-18],[-25,-73],[-23,-103]],M.tr,2);li(g,[[23,-18],[25,-73],[23,-103]],M.tr,2);li(g,[[-20,-72],[0,-80],[20,-72]],M.tr,2);
  pg(g,[[0,-67],[7,-58],[0,-46],[-7,-58]],`rgb(${M.gl})`,M.k,1);
  for(const s of[-1,1]){pg(g,[[s*33-7,2],[s*33-6,-38],[s*33+6,-38],[s*33+7,2]],s<0?M.l:M.d,M.k,1.6);pg(g,[[s*33-9,-37],[s*33-8,-44],[s*33+8,-44],[s*33+9,-37]],M.m,M.k,1.4);el(g,s*33,-47,4,4,M.tr)}
  pg(g,[[-28,4],[-28,-22],[28,-22],[28,4]],gk,M.k,1.6);pg(g,[[-31,-21],[-27,-31],[27,-31],[31,-21]],M.l,M.k,1.4);li(g,[[-27,-17],[27,-17]],M.tr,2);li(g,[[2,-91],[-2,-84],[3,-78],[-1,-70]],M.k,1.6);
  if(wd===0){for(const[a,b,c]of[[-27,-20,'#d05a7a'],[30,-6,'#e07a3a'],[-14,-82,'#a050c0']])coral(g,a,b,7,-.2,4,c)}
  if(wd===1)for(const a of[[[-26,-30],[-20,-42],[-24,-56],[-18,-68],[-22,-84]],[[24,-24],[20,-40],[26,-58],[21,-76]],[[-12,-20],[-6,-10],[-10,2]],[[6,-19],[12,-8],[8,2]]]){li(g,a,'rgba(255,80,10,.4)',5);li(g,a,'#ff7a20',2)}
  if(wd===2){for(const[a,b,w]of[[-33,-50,18],[33,-50,18],[0,-32,50],[-23,-111,8],[23,-111,8],[0,-95,16]])el(g,a,b,w/2,3,'#fff');for(const[a,h]of[[-24,10],[-10,7],[7,11],[20,8]])pg(g,[[a-2,-21],[a+2,-21],[a,-21+h]],'#e4f7ff')}
  if(wd===3){for(const a of[[[-36,4],[-40,-18],[-30,-34],[-36,-58],[-26,-78]],[[36,4],[40,-14],[32,-30],[38,-52],[29,-70]],[[-20,4],[-12,-12],[4,-16],[16,-30]]]){li(g,a,M.k,5);li(g,a,'#6a4a2c',3)}for(const[a,b,w]of[[-33,-49,16],[8,-32,28],[-18,-84,12],[30,-80,10]]){el(g,a,b,w/2,3.4,'#4d7a2a');el(g,a-1,b-1,w/3,1.6,'#86b84a')}}
  g.restore();
  g.save();g.translate(58,3);g.rotate(1.25);pg(g,[[-6,8],[-3,3],[0,7],[4,2],[7,8],[1,-22]],M.l,M.k,1.6);g.restore();
  for(const[a,w,h,q]of[[-44,20,10,.1],[-18,14,8,-.2],[24,18,9,.15],[88,12,7,.2],[-86,12,7,0]])KU.stein(g,a,6,w,h,M,q);g.restore()}
};
