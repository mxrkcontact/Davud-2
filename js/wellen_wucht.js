// Fallen Thrones - Wellen: Treffer und Tode mit mehr WUCHT. Nur Bild: haengt an den Ereignissen num und tod, die auch jeder Gast bekommt
// =====================================================================================
// Treffer: kurzer weisser Blitz, der Gegner wird gestaucht und nach hinten gedrueckt, ein Stern in Weiss oder Gold (Rot bleibt allein der Gefahr)
// Tod: grosser Stern, Druckwelle, mehr Splitter in der Farbe der Todesart, ein Fleck am Boden, der langsam vergeht
const WUCHTB=(()=>{
 const an=()=>scene==='waves'&&Wv&&!Wv.arena,ST=[],FL=[],SMAX=14,FMAX=26;let vV=null;
 const neu=()=>{if(vV!==Wv){vV=Wv;ST.length=FL.length=0}};
 const FARB2={eis:['#c8f0ff','#5fa8d8'],glut:['#ffc860','#ff7a20'],blitz:['#dff6ff','#6ab8ff'],gift:['#d0ff90','#5ac83a'],wucht:['#fff2c0','#b09878'],norm:['#ffffff','#a8b8c0'],boss:['#fff0c0','#ffb040']};
 const FLECK={eis:'190,232,255',glut:'22,8,4',blitz:'16,26,54',gift:'70,150,40'};
 const stern=(x,y,r,c,c2)=>{while(ST.length>=SMAX)ST.shift();ST.push({x,y,r,c,c2,t:tick,a:rnd(0,6.28),L:r>18?11:8})};
 // Schaden -> Stern. Gift und Nachbrennen (kleine gruene Zahlen) bekommen keinen
 const e0=execEvent;execEvent=function(e){if(an()&&e.k==='num'&&e.i!==undefined&&e.c!=='#5aff6a'&&!overlayUp()){neu();const n=parseInt(e.v)||0,kr=String(e.v).endsWith('!');if(n>0){const s=ST.find(q=>q.i===e.i&&tick-q.t<3);if(s)s.r=Math.min(24,s.r+2);else{stern(e.x-9,e.y+3,clamp(6+Math.sqrt(n)*1.1,8,kr?24:17),kr?'#ffe08a':'#ffffff',kr?'#ff9a30':'#ffd860');ST[ST.length-1].i=e.i}}}return e0(e)};
 const t0=EREIGNIS.tod;EREIGNIS.tod=e=>{t0(e);if(!an()||e.s!=null)return;neu();const h=clamp(e.h||30,20,90),C=FARB2[e.a]||FARB2.norm;
  stern(e.x,e.y-h*.5,10+h*.28,'#ffffff',C[0]);fxs.push({k:'ring',x:e.x,y:e.y,r:14+h*.6,c:C[0],l:15});if(e.a==='boss'||h>55)shake=Math.max(shake,3.5);
  for(let i=0,n=parts.length>260?4:Math.round(6+h*.16);i<n;i++)parts.push({x:e.x+rnd(-5,5),y:e.y-rnd(.2,.9)*h,vx:rnd(-2.4,2.4)+e.d*1.1,vy:rnd(-3.2,-.6),l:rnd(22,40),c:C[i&1],s:i%3?2:3,g:.17,gy:e.y+rnd(-2,5)});
  if(FLECK[e.a]){while(FL.length>=FMAX)FL.shift();FL.push({x:e.x,y:e.y,r:8+h*.2,c:FLECK[e.a],t:tick,s:rnd(0,6)})}};
 // Flecken liegen unter allem, Sterne ueber den Figuren und unter den Zahlen
 const a0=arenaFX;arenaFX=function(){a0();if(!an()||!FL.length)return;neu();for(let i=FL.length-1;i>=0;i--){const f=FL[i],t=tick-f.t;if(t>420){FL.splice(i,1);continue}const al=Math.min(1,t/10)*Math.min(1,(420-t)/120)*.34;ctx.fillStyle=`rgba(${f.c},${al})`;ctx.beginPath();for(let j=0;j<11;j++){const a=j/11*6.2832,r=f.r*(.72+.28*Math.sin(j*2.4+f.s)+(j%2)*.2);ctx[j?'lineTo':'moveTo'](f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.42)}ctx.closePath();ctx.fill()}};
 function sterne(){if(!ST.length)return;neu();for(let i=ST.length-1;i>=0;i--){const s=ST[i],t=tick-s.t;if(t>=s.L||t<0){ST.splice(i,1);continue}const u=t/s.L,r=s.r*(.55+.6*Math.min(1,u*2.6)),d=r*.34*(1-u),n=s.r>18?8:6;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.globalAlpha=u<.5?1:2-2*u;
   for(const[k,c]of[[1.16,'rgba(20,10,4,.55)'],[1,s.c2],[.62,s.c]]){ctx.beginPath();for(let j=0;j<n*2;j++){const a=j*Math.PI/n,q=(j%2?d:r*(j%4?.72:1))*k;ctx[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();ctx.fillStyle=c;ctx.fill()}
   ctx.restore()}}
 const z0=FARB.zahlen;FARB.zahlen=function(){if(an())sterne();z0()};
 // Koerper: nur die ersten zwei Bilder weiss, dazu gestaucht und weggedrueckt (nie bei Bossen, sie haben eigene Regungen)
 const m0=drawMon;drawMon=function(m){const f=m.flash;if(!(f>0)||!an()||m.act==='die'||MT[m.t].boss)return m0(m);const k=Math.min(1,f/5);ctx.save();ctx.translate(m.x-m.f*3.4*k,m.y);ctx.scale(1+.13*k,1-.12*k);ctx.translate(-m.x,-m.y);if(f<4)m.flash=0;try{m0(m)}finally{m.flash=f;ctx.restore()}};
 return{ST,FL}})();
