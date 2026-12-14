// Davud 3 - Titanen (Bestien) und Hintergruende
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
function renderBeasts(list,alpha){
 bctx.setTransform(HDL,0,0,HDL,0,0);bctx.clearRect(0,0,W,H);const fx=[];
 for(const it of list){const{b,x,gy,f,st,k}=it;bctx.save();bctx.translate(x,gy);bctx.scale(f*k,k);
  if(b.type==='dragon')bctx.translate(0,-st.air*45);else bctx.rotate(-st.air*.15);
  bctx.translate(-st.r*14,st.d*40);bctx.rotate(-st.d*.3);
  const M=bctx.getTransform(),r=BEASTFN[b.type](bctx,b,st,tick+(it.seed||0));bctx.restore();
  const tp=p=>{const q=M.transformPoint(new DOMPoint(p[0],p[1]));return{x:q.x/HDL,y:q.y/HDL}};
  fx.push({b,eye:tp(r.eye),mouth:tp(r.mouth),chest:tp(r.chest),st,k,f})}
 bctx.globalCompositeOperation='source-atop';bctx.fillStyle='rgba(10,60,90,.42)';bctx.fillRect(0,0,W,H);bctx.globalCompositeOperation='source-over';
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

// ---------------------------------------------------------- ATLANTIS-KULISSEN
function mkLayer(fn){const b=document.createElement('canvas');b.width=660*HDL;b.height=H*HDL;b._ss=HDL;const g=b.getContext('2d');g.scale(HDL,HDL);g.translate(90,0);fn(g);return b}
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
function rays(g,n,top,bot){for(let i=0;i<n*1.4;i++){const x=sr()*660-90,w=10+sr()*30,sk=40+sr()*60;g.fillStyle=`rgba(170,235,255,${.03+sr()*.04})`;g.beginPath();g.moveTo(x,top);g.lineTo(x+w,top);g.lineTo(x+w+sk+30,bot);g.lineTo(x+sk-10,bot);g.closePath();g.fill()}}
function coral(g,x,y,len,a,d,col){if(!d)return;const x2=x+Math.sin(a)*len,y2=y-Math.cos(a)*len;g.strokeStyle=col;g.lineWidth=d*.9;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();coral(g,x2,y2,len*.75,a-.5,d-1,col);coral(g,x2,y2,len*.7,a+.45,d-1,col)}
const BGF=mkLayer(g=>{
 const gr=g.createLinearGradient(0,0,0,GROUND);gr.addColorStop(0,'#03213a');gr.addColorStop(.5,'#06405e');gr.addColorStop(1,'#0b5b72');g.fillStyle=gr;g.fillRect(-90,0,660,GROUND);
 const sg=g.createRadialGradient(240,-30,10,240,-30,230);sg.addColorStop(0,'rgba(190,250,255,.45)');sg.addColorStop(1,'rgba(190,250,255,0)');g.fillStyle=sg;g.fillRect(-90,0,660,210);
 rays(g,7,0,GROUND);
 g.fillStyle='#0a3550';for(let i=0;i<15;i++){const x=(sr()*660-90),h=40+sr()*50,w=10+sr()*14;g.fillRect(x,190-h,w,h+40);if(sr()<.6){g.beginPath();g.arc(x+w/2,190-h,w/2,Math.PI,0);g.fill()}else{g.beginPath();g.moveTo(x,190-h);g.lineTo(x+w/2,190-h-18);g.lineTo(x+w,190-h);g.fill()}}
 g.fillStyle='#0c3d5a';g.fillRect(186,120,108,100);g.beginPath();g.arc(240,120,40,Math.PI,0);g.fill();g.fillRect(237,56,6,30);
 for(let i=0;i<7;i++){g.fillStyle='#0f4868';g.fillRect(192+i*15,128,6,90)}
 g.fillStyle='#d4b050';g.fillRect(239,34,2,24);g.fillRect(233,40,14,2);[[233,32],[239,28],[245,32]].forEach(([x,y])=>g.fillRect(x,y,2,10));
 for(let i=0;i<30;i++){g.fillStyle=sr()<.5?'#5fe8ff':'#ffd070';g.fillRect((sr()*660-90)|0,110+sr()*80|0,2,2)}
 g.fillStyle='#0b3a4c';g.beginPath();g.moveTo(-90,GROUND);let y=196;for(let x=-90;x<=W+90;x+=8){y=clamp(y+(sr()-.5)*8,186,206);g.lineTo(x,y)}g.lineTo(W+90,GROUND);g.fill();
});
const BGN=mkLayer(g=>{
 g.fillStyle='#0d3442';g.beginPath();g.moveTo(-90,GROUND);let y=212;for(let x=-90;x<=W+90;x+=8){y=clamp(y+(sr()-.5)*6,204,220);g.lineTo(x,y)}g.lineTo(W+90,GROUND);g.fill();
 for(const[cx,h]of[[110,46],[372,34],[300,22],[-40,30],[528,40]]){g.fillStyle='#1d5466';g.fillRect(cx-7,GROUND-h,14,h);g.fillStyle='#2c6a7e';for(let i=0;i<3;i++)g.fillRect(cx-5+i*4,GROUND-h,1,h);g.fillStyle='#163f4e';g.fillRect(cx-9,GROUND-h-3,18,4)}
 coral(g,62,GROUND,10,-.1,4,'#c8466a');coral(g,170,GROUND,8,.1,4,'#e07a3a');coral(g,330,GROUND,9,-.05,4,'#a050c0');coral(g,420,GROUND,11,.08,4,'#d05a7a');coral(g,-62,GROUND,9,.1,4,'#e07a3a');coral(g,510,GROUND,10,-.1,4,'#c8466a');coral(g,552,GROUND,7,.05,3,'#a050c0');
 g.fillStyle='#173a48';g.fillRect(-90,GROUND,660,H-GROUND);g.fillStyle='#b08a3a';g.fillRect(-90,GROUND,660,1);
 for(let r=0;r<4;r++){const yy=GROUND+2+r*9;g.fillStyle='#22505e';g.fillRect(-90,yy,660,1);g.fillStyle='#0d2834';for(let x=-98+(r%2)*14;x<W+90;x+=28)g.fillRect(x,yy+1,1,8)}
 for(const px of[24,456]){g.fillStyle='#1f4f60';g.fillRect(px-5,198,10,GROUND-198);g.fillStyle='#2f6a7c';g.fillRect(px-5,198,2,GROUND-198);g.fillStyle='#b08a3a';g.fillRect(px-8,194,16,4)}
});
const ARN=mkLayer(g=>{
 const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,'#04243c');gr.addColorStop(1,'#0a4a62');g.fillStyle=gr;g.fillRect(-90,0,660,100);rays(g,5,0,100);
 g.fillStyle='#b08a3a';g.fillRect(-90,12,660,3);g.fillStyle='#1d5a70';g.fillRect(-90,15,660,7);
 for(let x=-98;x<W+90;x+=36){if(x>196&&x<276)continue;g.fillStyle='#2a6e84';g.fillRect(x,22,12,64);g.fillStyle='#4a96ac';g.fillRect(x+2,22,2,64);g.fillStyle='#1a4e62';g.fillRect(x+9,22,3,64);g.fillStyle='#b08a3a';g.fillRect(x-2,20,16,3);g.fillRect(x-2,85,16,3)}
 g.fillStyle='#b08a3a';g.fillRect(206,24,68,4);g.fillStyle='#03101a';g.beginPath();g.moveTo(213,98);g.lineTo(213,50);g.arc(240,50,27,Math.PI,0);g.lineTo(267,98);g.fill();
 g.fillStyle='rgba(95,232,255,.7)';for(let i=0;i<5;i++)g.fillRect(222+i*8,38-Math.abs(i-2)*3,3,3);
 for(let i=0;i<3;i++){g.fillStyle=i%2?'#2a6274':'#357488';g.fillRect(-90,88+i*3,660,3)}
 let yy=97,h=9,row=0;while(yy<H){const off=(row%2)*12;for(let x=-120+off;x<W+90;x+=24){g.fillStyle=((x+24-off)/24+row)%2?'#1f4b5c':'#1b4352';g.fillRect(x,yy,24,h);g.fillStyle='#143a48';g.fillRect(x,yy,1,h)}g.fillStyle='#10303c';g.fillRect(-90,yy,660,1);yy+=h;h=Math.min(16,h+1);row++}
 g.save();g.translate(240,182);g.scale(1,.55);
 g.fillStyle='#b08a3a';g.beginPath();g.arc(0,0,76,0,7);g.fill();g.fillStyle='#174d64';g.beginPath();g.arc(0,0,72,0,7);g.fill();g.strokeStyle='#2a7a92';g.lineWidth=2;for(let r=18;r<70;r+=12){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 g.fillStyle='#d4b050';g.fillRect(-2,-46,4,80);g.fillRect(-16,-30,32,4);g.fillRect(-16,-46,4,18);g.fillRect(12,-46,4,18);[[-16,-46],[-2,-50],[12,-46]].forEach(([x,y])=>{g.beginPath();g.moveTo(x-2,y);g.lineTo(x+2,y-9);g.lineTo(x+6,y);g.fill()});g.restore();
 for(const sd of[0,1]){const x=sd?W-14:0;g.fillStyle='#b08a3a';g.fillRect(sd?x-3:x+13,140,3,72);g.fillStyle='#03101a';g.fillRect(x,146,14,64);g.fillStyle='rgba(95,232,255,.6)';g.fillRect(sd?x+2:x+9,170,3,3)}
 coral(g,26,268,10,-.15,4,'#c8466a');coral(g,454,268,11,.12,4,'#a050c0');coral(g,440,112,7,.1,3,'#e07a3a');coral(g,40,112,7,-.1,3,'#d05a7a');
 for(const sd of[0,1]){const x0=sd?W:-90;const wg=g.createLinearGradient(sd?W:0,0,sd?W+90:-90,0);wg.addColorStop(0,'#123c4c');wg.addColorStop(1,'#071c26');g.fillStyle=wg;g.fillRect(x0,96,90,174);g.fillStyle='#b08a3a';g.fillRect(sd?W:-2,96,2,174);for(let yy=110;yy<H;yy+=34){g.fillStyle='#0c2a36';g.fillRect(x0,yy,90,2)}}
 const vg=g.createRadialGradient(240,175,130,240,175,340);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,10,25,.6)');g.fillStyle=vg;g.fillRect(-90,0,660,H);
});
const bubbles=[];for(let i=0;i<34;i++)bubbles.push({x:Math.random()*660-90,y:Math.random()*H,vy:rnd(-.7,-.25),r:rnd(.8,2.2),ph:rnd(0,6)});
const WEEDS=[40,92,198,282,350,438].map(x=>({x,h:16+Math.random()*16}));
function drawBubbles(){ctx.strokeStyle='rgba(200,245,255,.5)';ctx.lineWidth=.8;for(const b of bubbles){ctx.beginPath();ctx.arc(b.x+Math.sin(tick*.05+b.ph)*1.5,b.y,b.r,0,7);ctx.stroke()}}
function drawBG(beasts){
 ctx.drawImage(BGF,-90,0);
 if(beasts)renderBeasts(beasts,.85);
 ctx.drawImage(BGN,-90,0);
 for(const w of WEEDS){ctx.strokeStyle='#1f7a5a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w.x,GROUND);for(let i=1;i<=6;i++)ctx.lineTo(w.x+Math.sin(tick*.04+i*.7+w.x)*i*.8,GROUND-i*w.h/6);ctx.stroke()}
 for(const px of[24,456]){const pu=.8+Math.sin(tick*.08+px)*.2,g=ctx.createRadialGradient(px,186,2,px,186,55);g.addColorStop(0,`rgba(95,232,255,${.3*pu})`);g.addColorStop(1,'rgba(95,232,255,0)');ctx.fillStyle=g;ctx.fillRect(px-55,131,110,110);
  poly(ctx,[{x:px,y:178},{x:px+5,y:188},{x:px,y:194},{x:px-5,y:188}],'#9ff4ff');poly(ctx,[{x:px,y:181},{x:px+2,y:188},{x:px,y:191},{x:px-2,y:188}],'#fff')}
 ctx.save();ctx.globalAlpha=.06;for(let i=0;i<4;i++){const fx=((tick*.18*(i+1)+i*140)%(W+200))-100;ctx.fillStyle='#bff8ff';ctx.beginPath();ctx.ellipse(fx,240+i*6,80,5,0,0,7);ctx.fill()}ctx.restore();
 drawBubbles();
}

