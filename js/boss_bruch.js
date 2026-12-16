// Fallen Thrones - BRUCH: Bosse gehen sichtbar kaputt. Nur Bild, die Stufe folgt allein aus m.hp/m.maxhp (stimmt deshalb auch beim Gast)
// Stufe 1 unter 75%, 2 unter 50%, 3 unter 25%. BRUCH.st steht nur, waehrend ein Boss gemalt wird; die Zeichnungen in bosse.js, hd_kraken.js und
// wellen_bosse.js fragen es ab (kurze Hoerner, fehlende Fangarme, kahle Schultern). Die Risse hier sind DUNKEL: gluehende Risse tragen nur die Erwachten.
const BRUCH=(()=>{
 const B={st:0},z=(i,j=0)=>KU.h(i,j),art=k=>MT[k].kw!==undefined?k:MT[k].von||k;
 // Wunde: Farbe unter dem Panzer. teile: Farben der Splitter
 const FL={kraken:'#e0609a',levia:'#d0545a',ignaroth:'#ff9a3a',eiswyrm:'#3f78b4',magmatitan:'#7a2a0c',frostriese:'#a8404a',arachna:'#8ae04a',lich:'#0a0510',koenig0:'#07222a',koenig1:'#3a0e06',koenig2:'#2a6a9a',koenig3:'#4a0c10'},
  TL={kraken:['#93399a','#5c1d68','#d484cc'],levia:['#3ae0c0','#1f6a7a','#52b6c2'],ignaroth:['#2a0c08','#e8d2a8','#d65a2c'],eiswyrm:['#e8f8ff','#8cc4ea','#ffffff'],magmatitan:['#4e3a30','#77604e','#2c1e19'],frostriese:['#efe6cf','#bfe4fa','#6f8fb2'],arachna:['#2e281e','#5a4e3a','#1e1a14'],lich:['#e6dec2','#2a2330','#c9a040'],
   koenig0:['#d4b050','#2c8a96','#e0d6b8'],koenig1:['#4a3c40','#8a1c14','#c8503a'],koenig2:['#bfeaff','#e4faff','#8fd4f0'],koenig3:['#e6dcc0','#b8a890','#5a2028']};
 // ------- Zeichenhilfen. c Flaeche, x,y Mitte, r Groesse, n feste Nummer
 const zack=(x,y,a,l,n)=>{const p=[[x,y]];for(let i=1;i<=4;i++){a+=(z(n,i)-.5)*1.3;x+=Math.cos(a)*l/4;y+=Math.sin(a)*l/4;p.push([x,y])}return p};
 // Formen werden gemerkt und alle Risse einer Stelle in einem Zug gezogen: das haelt die Bildrate
 const MERK=new Map(),form=(k,f)=>{let p=MERK.get(k);if(!p){if(MERK.size>400)MERK.clear();MERK.set(k,p=f())}return p};
 const bau=(x,y,a,l,n,d)=>{const p=zack(x,y,a,l,n),q=p[2],s=zack(q[0],q[1],a+(z(n,9)>.5?1:-1),l*.45,n+31);for(const t of[p,s])t.forEach(([x,y],i)=>i?d.lineTo(x,y):d.moveTo(x,y))};
 const ritz=(c,P,u)=>{c.save();c.lineCap='round';c.lineJoin='round';c.translate(.5*u,.7*u);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=u;c.stroke(P);c.translate(-.5*u,-.7*u);c.strokeStyle='#08040c';c.lineWidth=1.5*u;c.stroke(P);c.restore()};
 // Ein Riss: dunkle Kerbe mit heller Bruchkante darunter. u = Strichmass. Die Form haengt nur an a, l, n, der Ort kommt per Verschiebung
 function riss(c,x,y,a,l,n,u=1){if(TINT)return;const g=Math.round(a*20)/20,m=Math.round(l*4)/4;c.save();c.translate(x,y);ritz(c,form('r'+g+'_'+m+'_'+n,()=>{const d=new Path2D();bau(0,0,g,m,n,d);return d}),u);c.restore()}
 // Ein Loch im Panzer: gezackter Rand, Fleisch oder Glut darunter, Risse nach aussen
 function wunde(c,x,y,r,n,u=1,f=B.fl){if(TINT)return;const R=Math.round(r*4)/4,[K,O]=form('w'+R+'_'+n,()=>{const k=new Path2D(),o=new Path2D();for(let i=0;i<4;i++)bau(0,0,i*1.6+z(n,i)*1.2,R*2.3,n+i*7,k);for(let i=0;i<9;i++){const a=i*.698,d=R*(i%2?.62:1)*(.85+z(n,i+20)*.3);i?o.lineTo(Math.cos(a)*d,Math.sin(a)*d*.86):o.moveTo(d,0)}o.closePath();return[k,o]});
  c.save();c.translate(x,y);ritz(c,K,u*.8);c.lineJoin='round';c.strokeStyle='#08040c';c.lineWidth=1.8*u;c.stroke(O);c.fillStyle=f;c.fill(O);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(-R*.12,-R*.22,R*.5,R*.32,0,0,7);c.fill();c.restore()}
 // Horn aus zwei Boegen b1-c1-Spitze-c2-b2 als Pfad; q<1 = bei q abgebrochen, mit gezackter Kante
 const L2=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],qb=(a,b,d,q)=>L2(L2(a,b,q),L2(b,d,q),q);
 function horn(c,b1,c1,t,c2,b2,q=1){c.beginPath();c.moveTo(...b1);if(q>=1){c.quadraticCurveTo(...c1,...t);c.quadraticCurveTo(...c2,...b2)}
  else{const e1=qb(b1,c1,t,q),e2=qb(b2,c2,t,q),m=L2(e1,e2,.5),d=L2(t,m,.75);c.quadraticCurveTo(...L2(b1,c1,q),...e1);c.lineTo(...L2(L2(e1,e2,.3),d,-.12));c.lineTo(...L2(L2(e1,e2,.55),d,.22));c.quadraticCurveTo(...e2,...e2);c.quadraticCurveTo(...L2(b2,c2,q),...b2)}c.closePath()}
 // Gebogener Strich bis q: Zahlen fuer qv()
 const kurz=(q,x0,y0,cx,cy,x1,y1)=>{const a=[x0,y0],b=[cx,cy],d=[x1,y1],m=L2(a,b,q),e=qb(a,b,d,q);return[x0,y0,m[0],m[1],e[0],e[1]]};
 // Teil i von einer Reihe schon ab? d = wie viele je Stufe (0..1)
 const weg=(i,d=.24)=>B.st>0&&z(i,77)<B.st*d;

 // ------- Riesen und Koenige: Risse sitzen am Koerper fest, weil sie in dessen Koordinaten gemalt werden
 for(const k of['magmatitan','frostriese','lich','gefallen']){const K=KIT[k],b0=K.body,h0=K.head,f0=K.front,l0=K.leg,a0=K.arm;
  K.body=D=>{b0(D);const s=B.st;if(!s)return;const c=D.c,T=D.B.T,w=D.B.sw;riss(c,-w*.5,-T*.9,1.3,T*.5,3,.6);if(s>1){wunde(c,-w*.42,-T*.56,w*.24,11,.55);riss(c,w*.6,-T*.8,1.8,T*.5,17,.6)}if(s>2){wunde(c,w*.34,-T*.28,w*.27,23,.55);riss(c,-w*.1,-T*.3,.4,T*.36,29,.6)}};
  K.head=D=>{h0(D);const s=B.st;if(!s)return;const c=D.c;riss(c,-2.4,-4.6,1.1,5.4,41,.5);if(s>1)riss(c,2.6,-4.8,2,4.6,47,.5);if(s>2)wunde(c,-2.4,-1.7,2.1,53,.3,k==='lich'||k==='gefallen'?'#050308':B.fl)};
  // Schulterstueck: erst gesprungen, dann abgeplatzt
  K.front=D=>{const s=B.st,{c,S}=D,g=D.s,x=S.sh.x-(k==='lich'||k==='gefallen'?0:D.f*2.6*g),y=S.sh.y;if(s<2){f0(D);if(s){riss(c,x-1*g,y-4.4*g,1.35,8.4*g,61,.6*g);riss(c,x+3.6*g,y-1.6*g,2.5,4*g,67,.5*g)};return}
   ocirc(c,x,y,3.6*g,TINT||shade(TL[B.k]?TL[B.k][1]:'#555555',-.45),g);if(!TINT){poly(c,[{x:x-4.6*g,y:y+2.4*g},{x:x-3.4*g,y:y-1.4*g},{x:x-1.6*g,y:y+1*g},{x:x+.4*g,y:y-.4*g},{x:x+1.6*g,y:y+2.2*g},{x:x+4*g,y:y+.8*g},{x:x+3.8*g,y:y+3.8*g},{x:x-3*g,y:y+4.4*g}],OUT);poly(c,[{x:x-3.8*g,y:y+2.4*g},{x:x-3.2*g,y:y},{x:x-1.6*g,y:y+2*g},{x:x+.4*g,y:y+.6*g},{x:x+1.4*g,y:y+3*g},{x:x+3.2*g,y:y+1.8*g},{x:x+3.2*g,y:y+3.2*g},{x:x-2.6*g,y:y+3.6*g}],TL[B.k]?TL[B.k][0]:'#777777')}};
  if(l0)K.leg=(D,hp,kn,ft,dk)=>{l0(D,hp,kn,ft,dk);if(B.st>2&&!dk){const p=mix(kn,ft,.2);riss(D.c,p.x,p.y,1.5,7*D.s,71,.5*D.s)}};
  if(a0)K.arm=(D,sh,el,hd,dk)=>{a0(D,sh,el,hd,dk);if(B.st>1&&!dk){const p=mix(el,hd,.15);riss(D.c,p.x,p.y,Math.atan2(hd.y-el.y,hd.x-el.x),6*D.s,79,.5*D.s)}}}

 // ------- Stufe bestimmen und Splitter werfen. Z merkt sich nur das Bild: {V,st} je Boss-Art
 const Z={};let TEILE=[],zt=0;
 function stufe(m){const q=m.act==='die'?0:clamp(m.hp/(m.maxhp||1),0,1),r=q<.25?3:q<.5?2:q<.75?1:0,a=Z[m.t];
  if(!a||a.V!==Wv||q>.97)return(Z[m.t]={V:Wv,st:r}).st;
  if(r>a.st){if(m.act!=='die')platzt(m,a.st+1);a.st=r}else if(r<a.st&&q>[0,.75,.5,.25][a.st]+.07)a.st=r;return a.st}   // etwas Heilung laesst den Panzer nicht flackern
 function platzt(m,st){const T=MT[m.t],C=TL[art(m.t)]||['#888888'],n=16+st*5;for(let i=0;i<n;i++){const a=rnd(-2.9,-.24),v=rnd(1.4,4.6),gr=i<3;TEILE.push({x:m.x+rnd(-.7,.7)*T.r,y:m.y-T.h*rnd(.35,.95),vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,g:m.y+rnd(-2,12),w:rnd(0,6),d:rnd(-.3,.3),r:gr?rnd(6,9.5):rnd(2,5),c:C[i%C.length],h:shade(C[i%C.length],.4),l:gr?110:rnd(46,80),n:i})}
  while(TEILE.length>90)TEILE.shift();shake=Math.max(shake,5+st);sfx('heavy');blitz={m:m.t,t:tick}}
 let blitz=null;
 function teile(){const n=clamp(tick-zt,0,6);zt=tick;if(!TEILE.length)return;for(const p of TEILE){for(let i=0;i<n;i++){p.l--;if(p.y<p.g||p.vy<0){p.vy+=.17;p.x+=p.vx;p.y+=p.vy;p.w+=p.d;if(p.y>=p.g){p.y=p.g;if(p.vy>1.1){p.vy*=-.34;p.vx*=.5;p.d*=.5}else p.vy=0,p.vx=0}}}}
  TEILE=TEILE.filter(p=>p.l>0);for(const p of TEILE){ctx.save();ctx.globalAlpha*=clamp(p.l/18,0,1);ctx.translate(p.x,p.y);ctx.rotate(p.w);const r=p.r,k=.5+z(p.n,3)*.5;poly(ctx,[{x:-r-1,y:0},{x:-r*.2,y:-r*k-1.1},{x:r+1,y:-r*.2},{x:r*.3,y:r*k+1}],OUT);poly(ctx,[{x:-r,y:0},{x:-r*.2,y:-r*k},{x:r,y:-r*.2},{x:r*.3,y:r*k}],p.c);poly(ctx,[{x:-r,y:0},{x:-r*.2,y:-r*k},{x:r,y:-r*.2}],p.h);ctx.restore()}}
 const d0=drawMon;drawMon=function(m){const T=MT[m.t];if(!T.boss||!Wv||Wv.arena)return d0(m);B.st=stufe(m);B.k=art(m.t);B.fl=FL[B.k]||'#a04040';try{d0(m)}finally{B.st=0}
  if(blitz&&blitz.m===m.t){const u=(tick-blitz.t)/16;if(u<0||u>=1)blitz=null;else{ctx.save();ctx.globalAlpha=1-u;ctx.strokeStyle='#ffffff';ctx.lineWidth=3*(1-u)+.6;ctx.beginPath();ctx.ellipse(m.x,m.y-T.h*.5,T.r*(.7+u*1.5),T.h*(.4+u*.6),0,0,7);ctx.stroke();ctx.restore()}}};
 const e0=drawFX;drawFX=function(){if(Wv&&!Wv.arena)teile();e0()};
 return Object.assign(B,{riss,wunde,horn,kurz,weg,stufe,platzt,z,zahl:()=>TEILE.length})})();
