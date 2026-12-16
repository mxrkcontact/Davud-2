// Fallen Thrones - 3 gegen 3: einfache Steuerung mit vier Aktionen (Angriff, Spezial, Dash, Ultimate) und drei Ladungen
// =====================================================================================
// Angriff: antippen = normaler Schlag (eine Ladung), halten = starker Schlag (zwei Ladungen), die Richtung zeigt ein Kegel am Boden.
// Tippen oder Halten entscheidet jeder Spieler bei sich; ueber die Leitung gehen weiter die alten Bits light, heavy und hh, dazu z = gezogene Richtung.
// Held: amo = Ladungen 0..3 (Kommazahl), zi = gezielte Richtung beim Halten (Winkel oder null), lr = letzte Laufrichtung, leN = Bild des letzten Versuchs ohne Ladung
const STEUER=(()=>{
 const N=3,STARK=2,LADE=62,HALT=9,HALB=1.05;   // LADE Bilder je Ladung, HALT Bilder bis aus Tippen Halten wird, HALB halber Winkel des starken Schlags
 const an=()=>!!(Wv&&Wv.arena);
 // ---------------------------------------------------------- EINGABE: ein Knopf, Tippen oder Halten
 let zeit=0,stark=false;const Z={id:null,x:0,y:0,dx:0,dy:0};   // Z: Daumen auf dem Angriffsknopf, wegziehen zielt
 const taste=()=>['KeyF','Comma','Numpad1'].some(c=>held.has(c)),tipp=()=>['KeyF','Comma','Numpad1'].some(c=>pressed.has(c));
 function eingabe(o,kl){const T=TOUCH.on&&TOUCH.btn.light!==undefined,h=T||taste(),g=o.heavy,hg=o.hh;   // G schlaegt weiterhin gleich stark zu
  o.light=false;o.heavy=false;o.hh=false;if(!REGEL.zweit)o.ult=false;if(!REGEL.tuerme)o.build=false;
  if(h){if(++zeit>=HALT){if(!stark){stark=true;o.heavy=true}o.hh=true}}
  else{if(zeit>0&&!stark||!zeit&&kl)o.light=true;zeit=0;stark=false}
  if(g)o.heavy=true;if(hg)o.hh=true;
  if(T&&Z.id===TOUCH.btn.light&&Math.hypot(Z.dx,Z.dy)>11){const L=Math.hypot(Z.dx,Z.dy);o.zx=Z.dx/L;o.zy=Z.dy/L}return o}
 const i0=inputsAll;inputsAll=function(){const I=i0();if(scene==='arena'&&an())eingabe(I.all,I.all.light);else{zeit=0;stark=false}return I};
 cv.addEventListener('pointerdown',e=>{if(TOUCH.btn.light===e.pointerId){const p=cpos(e);Object.assign(Z,{id:e.pointerId,x:p.x,y:p.y,dx:0,dy:0})}});
 cv.addEventListener('pointermove',e=>{if(e.pointerId===Z.id){const p=cpos(e);Z.dx=p.x-Z.x;Z.dy=p.y-Z.y}});
 // Gezogene Richtung mit der Kamera drehen und online mitschicken
 const t0=H3.steer;H3.steer=function(i){t0(i);const v=K3D.view(Wv,mySlot());if(v&&i.zx!=null)[i.zx,i.zy]=K3D.toWorld(v,i.zx,i.zy)};
 const q0=sendIn;sendIn=function(i){if(!an()||i.zx==null)return q0(i);const h=toBits(i),r=v=>Math.round(v*100)/100;sendHost({t:'in',ax:r(i.ax),ay:r(i.ay),h,p:h&EMASK,z:[r(i.zx),r(i.zy)]})};
 const n0=onHostData;onHostData=function(s,d){n0(s,d);if(d&&d.t==='in'&&NET.rin[s])NET.rin[s].z=Array.isArray(d.z)&&isFinite(d.z[0]+d.z[1])?d.z:null};
 const m0=remoteIn;remoteIn=function(s){const o=m0(s),r=NET.rin[s];if(r&&r.z&&an()){o.zx=r.z[0];o.zy=r.z[1]}return o};

 // ---------------------------------------------------------- ZIELEN: naechster sichtbarer Gegner in Reichweite, sonst Kisten direkt davor, sonst die Laufrichtung
 const weit=p=>{const C=CHARS[p.ci];return C.ranged?175:C.reach*1.3*p.st.range+42};
 function gegner(p,R){let b=null,bd=R;for(const m of Wv.M){if(m.act==='die'||m.down||m.gone||!m.isHero&&!m.isComp||m.invis>0||Wv.v3&&!H3.canHit(p,m,{})&&!CHARS[p.ci].ranged)continue;const d=dist(p,m)-MT[m.t].r+(m.isComp?40:0);if(d<bd){bd=d;b=m}}return b}
 const z0=zielW;zielW=function(p){if(!an())return z0(p);const dreh=a=>{p.aim=a;if(Math.abs(Math.cos(a))>.15)p.f=Math.cos(a)>0?1:-1};
  if(p.zi!=null)return dreh(p.zi);let t=gegner(p,weit(p));if(!t)t=nearestMon(p,CHARS[p.ci].reach*.9+8);
  dreh(t?Math.atan2((t.y-p.y)*1.25,t.x-p.x):p.lr!=null?p.lr:p.f>0?0:Math.PI)};

 // ---------------------------------------------------------- LADUNGEN
 const s0=startWAtk;startWAtk=function(p,kind){if(an()&&(kind==='light'||kind==='heavy')){if(p.amo==null)p.amo=N;
   if(kind==='heavy'&&p.amo<STARK)kind='light';const k=kind==='heavy'?STARK:1;if(p.amo<k){p.leN=Wv.frame;return}p.amo-=k}return s0(p,kind)};
 const w0=updWP;updWP=function(p,inp){if(!an()||p.down||p.gone)return w0(p,inp);if(p.amo==null)p.amo=N;p.amo=Math.min(N,p.amo+1/LADE);
  if(inp){const m=Math.hypot(inp.ax||0,inp.ay||0);if(m>.25)p.lr=Math.atan2(inp.ay,inp.ax);
   const hz=p.act==='heavy'&&p.mv&&p.at<p.mv.s;if(inp.zx!=null)p.zi=Math.atan2(inp.zy,inp.zx);else if(!hz&&!inp.hh)p.zi=null;if(hz&&p.zi!=null)zielW(p)}
  // Knapp zu frueh gedrueckt: der Druck wartet noch, bis die Ladung da ist
  if(p.buf&&(p.buf.k==='light'||p.buf.k==='heavy')&&p.amo<1){if(p.amo>.7)p.buf.t=Math.max(p.buf.t,2);const b=p.buf;p.buf=null;w0(p,inp);if(!p.buf&&!p.down&&--b.t>=0)p.buf=b;else if(!p.down&&b.t<0)p.leN=Wv.frame;return}
  w0(p,inp)};
 const r0=arRespawn;arRespawn=function(p){r0(p);p.amo=N;p.zi=null};

 // ---------------------------------------------------------- ONLINE: Ladungen und Richtung am Schnappschuss
 const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P)o.sl=Wv.P.map(p=>p?[Math.round((p.amo??N)*20)/20,Math.round((p.aim||0)*100)/100]:0);return a0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(an()&&d.sl)Wv.P.forEach((p,i)=>{const a=d.sl[i];if(p&&a){p.amo=a[0];p.aim=a[1]}})};

 // ---------------------------------------------------------- ANZEIGE
 // Drei Striche unter dem eigenen Lebensbalken, Mitte x, Oberkante y
 function striche(x,y,w,p,h=2.6){const a=p.amo??N,b=(w-(N-1)*1.6)/N,rot=Wv.frame-(p.leN??-99)<14;for(let i=0;i<N;i++){const X=x-w/2+i*(b+1.6),q=clamp(a-i,0,1);ctx.fillStyle='#000';ctx.fillRect(X-.7,y-.7,b+1.4,h+1.4);ctx.fillStyle=rot?'#701818':'#3a2410';ctx.fillRect(X,y,b,h);ctx.fillStyle=q>=1?'#ffb52e':'#a86a1c';ctx.fillRect(X,y,b*q,h)}}
 // Zielkegel: null oder {a Richtung, r Laenge, w halber Winkel, v Ladung 0..1}. Nur fuer den eigenen Helden
 function kegel(){if(!an()||Wv.phase!=='fight')return null;const p=Wv.P[mySlot()];if(!p||p.down||p.gone)return null;const z=p.act==='heavy'&&p.mv&&p.at<=p.mv.s;if(!z&&!(stark&&(p.amo??N)>=STARK))return null;
  const C=CHARS[p.ci],v=p.lad||0;return{p,a:p.aim||0,r:C.reach*1.3*(1+KF.LR*v)*((p.st&&p.st.range)||1)+6,w:C.heavy.both?Math.PI:HALB,v}}
 const b0=drawArenaBG;drawArenaBG=function(){b0();const K=kegel();if(!K||A3D.on)return;const{p,a,r,w,v}=K,n=18,P=[pj(p.x,p.y)];for(let i=0;i<=n;i++){const q=a+(i/n-.5)*2*w;P.push(pj(p.x+Math.cos(q)*r,p.y+Math.sin(q)*r*.8))}
  ctx.save();ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.globalAlpha=.3+.2*v;ctx.fillStyle=v>=1?'#ff8a00':'#1f6dff';ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle=v>=1?'#ff8a00':'#1f6dff';ctx.lineWidth=1.6;ctx.stroke();ctx.restore()};

 // ---------------------------------------------------------- TOUCH: ein grosser Angriffsknopf, darum herum Spezial, Dash und Ultimate
 const l0=btnLayout;btnLayout=function(){if(scene!=='arena')return l0();const R=OX;return[{id:'light',x:432+R,y:216,r:33,l:'ANGRIFF'},{id:'special',x:367+R,y:240,r:21,l:'SPEZIAL'},{id:'dash',x:374+R,y:189,r:20,l:'DASH'},{id:'ulti',x:422+R,y:150,r:21,l:'ULTIMATE'}]};
 function schwert(x,y,k,c){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.scale(k,k);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(2.2,-8);ctx.lineTo(2.2,3);ctx.lineTo(-2.2,3);ctx.lineTo(-2.2,-8);ctx.closePath();ctx.fill();ctx.fillRect(-5,3,10,2);ctx.fillRect(-1.2,5,2.4,5);ctx.restore()}
 const k0=ANZ.knopf;ANZ.knopf=function(b,q,g){if(scene!=='arena'||b.id!=='light')return k0(b,q,g);const p=Wv.P[mySlot()],a=p?p.amo??N:N,T=Math.PI*2,leer=a<1;
  ctx.save();circ(ctx,b.x,b.y,b.r+2,'rgba(2,10,18,.6)');ctx.globalAlpha=g?.95:.8;circ(ctx,b.x,b.y,b.r,leer?'#3a1a14':g?'#c8641e':'#8a3a14');ctx.globalAlpha=1;schwert(b.x,b.y-3,1.35,leer?'#b09080':'#fff4dc');
  for(let i=0;i<N;i++){const s=-T/4+i*T/N+.1,e=T/N-.2,u=clamp(a-i,0,1);ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,s,s+e);ctx.stroke();if(u>0){ctx.strokeStyle=u>=1?'#ffc23a':'#b87a2a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,s,s+e*u);ctx.stroke()}}
  txt(stark?'STARK':b.l,b.x,b.y+14,6,'#ffffff','center','#02101c');if(g&&Z.id===TOUCH.btn.light&&Math.hypot(Z.dx,Z.dy)>11){const L=Math.hypot(Z.dx,Z.dy);circ(ctx,b.x+Z.dx/L*(b.r+6),b.y+Z.dy/L*(b.r+6),4,'#ffffff')}ctx.restore();return true};

 // ---------------------------------------------------------- HILFE IM MENUE (Seite STEUERUNG, menue.js liest diese Listen beim Zeichnen)
 CT[1]=[[['W','A','S','D'],'Laufen'],[['F'],'Angriff (3 Ladungen)'],[['F'],'HALTEN: starker Angriff'],[['H'],'Spezial'],[['LEER'],'Dash (2x Richtung)'],[['R'],'ULTIMATE bei 100%']];
 const c=CHA.findIndex(a=>a[0]==='SPEZIAL');if(c>=0)CHA[c]=['SPEZIAL','Spezial-Attacke. SPEZ2 ist die zweite (nur in Wellen)'];
 const d=CHA.findIndex(a=>a[0]==='SCHWER');if(d>=0)CHA[d]=['SCHWER','Schwerer Schlag, halten laedt auf. Im 3 gegen 3: ANGRIFF halten'];
 const f=CHA.findIndex(a=>a[0]==='BAUEN');if(f>=0)CHA[f]=['BAUEN','Baumenue in Wellen'];
 return{N,STARK,LADE,striche,kegel,gegner,weit,halt:()=>stark}})();
