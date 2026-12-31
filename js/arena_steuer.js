// Fallen Thrones - 3 gegen 3: STEUERUNG UND ZIELEN. Vier Aktionen (Angriff, Spezial, Dash, Ultimate), drei Ladungen
// =====================================================================================
// Handy: Knopf antippen = zielt selbst. Knopf ziehen = genau zielen, loslassen loest aus, zurueck zur Mitte bricht ab.
// PC: linke Maustaste Angriff, rechte Spezial (halten zeigt die Form, loslassen loest aus). F, H, Leer, R gehen weiter und zielen mit der Maus, solange sie benutzt wird.
// Am Eingabe-Objekt stehen neben den Bits light, special, dash, ulti die Felder zx,zy: gezogene Richtung, Laenge 0..1 = Anteil der Reichweite. Fehlen sie, zielt das Spiel selbst.
// Held: amo = Ladungen 0..3 (Kommazahl), leN = Bild des letzten Versuchs ohne Ladung, lr = letzte Laufrichtung,
//   zs = gemerktes Ziel zum letzten Druck {k Aktion, a Winkel oder null, q Laenge}, zL = Weite der laufenden Attacke, zH = von Hand gezielt, zM = Ziel der Zielhilfe
const STEUER=(()=>{
 const N=3,TOT=10,WEG=46,AKT=['light','special','dash','ulti'],YS=1.25;   // TOT: so nah an der Mitte wird abgebrochen, WEG: so weit ziehen = volle Reichweite
 const an=()=>!!(Wv&&Wv.arena),ich=()=>an()?Wv.P[mySlot()]:null,lebt=q=>q&&!q.down&&!q.gone&&q.act!=='die'&&!q.dead;
 const imKampf=()=>scene==='arena'&&an()&&Wv.phase==='fight'&&!overlayUp();

 // ---------------------------------------------------------- EINGABE: ziehen, loslassen, abbrechen
 // D: Daumen auf Knoepfen, id Aktion -> {p Zeiger, x,y Anfang, dx,dy, zog schon einmal gezogen}. LOS: fertige Ausloesungen, je Schritt geht eine hinaus
 const D={},LOS=[],MA={t:-999,l:0,r:0,lt:0,rt:0},TA={};let gx=0,gy=0;   // MA: Maus (t zuletzt benutzt, l/r gehalten), TA: gehaltene Tasten mit Vorschau, gx/gy Laufrichtung in der Welt
 const weg=()=>{for(const k in D)delete D[k];for(const k in TA)delete TA[k];LOS.length=0;MA.l=MA.r=0};
 const maus=()=>tick-MA.t<300;
 function tasten(e){const b=e.buttons|0,frei=imKampf()&&!exitHit(cpos(e))&&!arEvoHit(cpos(e));for(const[k,bit,akt]of[['l',1,'light'],['r',2,'special']]){const j=!!(b&bit);
   if(j&&!MA[k]&&frei&&e.type!=='pointerup'){MA[k]=1;MA[k+'t']=tick}else if(!j&&MA[k]){MA[k]=0;if(imKampf()&&!nah(MA[k+'t']))LOS.push({k:akt,m:1})}}MA.t=tick}
 // Maus laenger gehalten und auf dem eigenen Helden losgelassen: abgebrochen
 const nah=t=>{const p=ich(),q=p&&weltMaus(p);return!!q&&tick-t>14&&Math.hypot(q[0]-p.x,(q[1]-p.y)*YS)<16};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'){if(scene==='arena')tasten(e);return}const p=cpos(e);for(const k of AKT)if(TOUCH.btn[k]===e.pointerId&&scene==='arena')D[k]={p:e.pointerId,x:p.x,y:p.y,dx:0,dy:0,zog:false}});
 cv.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){if(scene==='arena')tasten(e);return}for(const k in D)if(D[k].p===e.pointerId){const p=cpos(e),d=D[k];d.dx=p.x-d.x;d.dy=p.y-d.y;if(Math.hypot(d.dx,d.dy)>TOT)d.zog=true}});
 cv.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'){if(scene==='arena')tasten(e);return}for(const k in D)if(D[k].p===e.pointerId){const d=D[k],v=zug(d);delete D[k];if(!imKampf()||d.zog&&!v)continue;LOS.push(v?{k,x:v[0],y:v[1]}:{k})}});
 cv.addEventListener('pointercancel',e=>{for(const k in D)if(D[k].p===e.pointerId)delete D[k]});
 cv.addEventListener('contextmenu',e=>{if(scene==='arena')e.preventDefault()});
 addEventListener('blur',weg);
 // Gezogener Vektor, Laenge 0..1, oder null in der Mitte
 const zug=d=>{const L=Math.hypot(d.dx,d.dy);if(L<=TOT)return null;const q=Math.min(1,.12+.88*(L-TOT)/(WEG-TOT));return[d.dx/L*q,d.dy/L*q]};
 // Punkt unter der Maus auf dem Boden der Karte
 function weltMaus(p){if(Wv.v3&&A3D.on)return A3D.toBoden(mouse.x,mouse.y,p.z||0);const s=clamp((mouse.y-AHZ)/(AFY-AHZ),.3,AD0/130);return[CAM.x+(mouse.x-W/2)/(s*AZ),CAM.y+AD0-AD0/s]}
 function mausZiel(p,k){const q=weltMaus(p);if(!q)return null;const R=AH.reich(p,k),x=(q[0]-p.x)/R,y=(q[1]-p.y)*YS/R,L=Math.hypot(x,y);return L<.02?null:L>1?[x/L,y/L]:[x,y]}
 const i0=inputsAll;inputsAll=function(){const I=i0(),o=I.all;if(scene!=='arena'||!an()){weg();return I}
  if(!REGEL.zweit)o.ult=false;if(!REGEL.tuerme)o.build=false;o.heavy=o.hh=false;const p=ich(),mz=maus(),jetzt=imKampf()&&p&&!p.down;if(!jetzt)weg();
  for(const k of AKT){const C=SETS.p1[k].concat(SETS.p2[k]);o[k]=false;if(!jetzt)continue;
   if(TA[k]){if(!C.some(c=>held.has(c))){delete TA[k];LOS.push({k,m:1})}}
   else if(C.some(c=>pressed.has(c))){if(mz&&(k==='special'||k==='ulti')&&C.some(c=>held.has(c)))TA[k]={t:tick};else LOS.push(mz&&(k!=='dash'||Math.hypot(o.ax,o.ay)<.2)?{k,m:1}:{k})}}   // Dash folgt den Lauftasten, nur im Stand der Maus
  const l=LOS.shift();if(l){o[l.k]=true;if(l.m){const z=mausZiel(p,l.k);if(z){o.zx=z[0];o.zy=z[1];o.zw=true}}else if(l.x!=null){o.zx=l.x;o.zy=l.y}}
  gx=o.ax;gy=o.ay;return I};
 // Gezogene Richtung mit der Kamera drehen (die Maus zeigt schon in die Welt) und online mitschicken
 const t0=H3.steer;H3.steer=function(i){t0(i);gx=i.ax;gy=i.ay;const v=K3D.view(Wv,mySlot());if((v||K3D.dreh)&&i.zx!=null&&!i.zw)[i.zx,i.zy]=K3D.toWorldD(v,i.zx,i.zy)};
 const r2=v=>Math.round(v*100)/100,AB=AKT.reduce((a,k)=>a|1<<BITS.indexOf(k),0);
 const q0=sendIn;sendIn=function(i){if(!an()||i.zx==null)return q0(i);const h=toBits(i);sendHost({t:'in',ax:r2(i.ax),ay:r2(i.ay),h,p:h&EMASK,z:[r2(i.zx),r2(i.zy)]})};
 // Das Ziel gehoert zum Druck: es bleibt liegen, bis der Host ihn abholt, auch wenn vorher noch ein Paket ohne Druck ankommt
 const n0=onHostData;onHostData=function(s,d){n0(s,d);if(d&&d.t==='in'&&NET.rin[s]&&d.p&AB)NET.rin[s].z=Array.isArray(d.z)&&isFinite(d.z[0]+d.z[1])?[clamp(+d.z[0],-1,1),clamp(+d.z[1],-1,1)]:null};
 const m0=remoteIn;remoteIn=function(s){const o=m0(s),r=NET.rin[s];if(r&&an()&&AKT.some(k=>o[k])){if(r.z){o.zx=r.z[0];o.zy=r.z[1]}r.z=null}return o};

 // ---------------------------------------------------------- ZIELHILFE: wen trifft ein Tipp? {m Ziel oder null, a Winkel, L Abstand}
 const hz=q=>Wv.v3?H3.hz(q):0;
 function kandidaten(p){const E=NET.role!=='guest'&&Wv.en&&Wv.en[p.slot];return E&&E.length?E:Wv.P.filter(q=>q&&q!==p&&!arFriend(p,q)).concat(Wv.al.filter(a=>a.isComp&&Wv.P[a.o]&&!arFriend(p,Wv.P[a.o])))}
 {const k0=kandidaten;kandidaten=p=>NET.role==='guest'&&Wv.ar?k0(p).concat(ARMEE.ziele(p)):k0(p)}   // WILDE ARMEE (arena_armee.js): Wilde, fremde Monster und der Thron auch bei Gaesten
 {const k0=kandidaten;kandidaten=p=>NET.role==='guest'&&Wv.b3?k0(p).concat(BURG3.ziele(p)):k0(p)}   // BURG GEGEN BURG (burg_3g3.js): Tor, Steine, Thron, Tuerme und Wachen auch bei Gaesten
 const sieht=(p,q)=>!(q.invis>0||q.hm>>p.slot&1||q.luft||q.flug>0);   // niemanden im Busch, unsichtbar oder im Sprung verraten
 function auto(p,k='light'){const F=AH.form(p,k),bg=AH.bogen(F),R=(F.r||F.k)*(F.f==='faecher'?(p.st&&p.st.range)||1:1),z=hz(p);let b=null,bs=1e9,bd=0;
  for(const m of kandidaten(p)){if(!lebt(m)||!m.isHero&&m.hp<=0||!sieht(p,m))continue;const T=MT[m.t],d=dist(p,m),w=m.isCrate||m.isWall;if(d>(w?Math.min(R,62):R)+T.r+(bg?(F.k||0)*.5:2))continue;
   if(!bg){const h=hz(m)-z;if(h>16.5||h<-16.5&&(w||!AH.fern(p.ci)))continue}
   let s=d+(m.isHero?0:w?400:40);if(p.zM===m)s-=14;if(!bg&&!w&&d>30&&!bahn(p,m))s+=110;if(s<bs){bs=s;bd=d;b=m}}
  return b?{m:b,a:Math.atan2((b.y-p.y)*YS,b.x-p.x),L:bd}:{m:null,a:p.lr!=null?p.lr:p.f>0?0:Math.PI,L:(F.r||0)*.7}}
 // Freie Bahn fuer einen geraden Schuss?
 function bahn(p,m){if(Wv.v3)return H3.los(p.x,p.y,hz(p),m.x,m.y);const L=Math.hypot(m.x-p.x,m.y-p.y),n=Math.ceil(L/9);for(let i=1;i<n;i++){const x=p.x+(m.x-p.x)*i/n,y=p.y+(m.y-p.y)*i/n;if(APIL.some(([a,b])=>Math.hypot(a-x,b-y)<15))return false}return true}
 const dreh=(p,a)=>{p.aim=a;if(Math.abs(Math.cos(a))>.15)p.f=Math.cos(a)>0?1:-1};
 // Ziel der Aktion k festlegen: von Hand, wenn zum Druck eine Richtung gehoert, sonst die Zielhilfe
 function ziele(p,k){const S=p.zs,F=AH.form(p,k);if(S&&S.k===k&&S.a!=null){p.zH=true;p.zM=null;p.zL=S.q*(F.r||0);dreh(p,S.a);return null}
  const A=auto(p,k);p.zH=false;p.zM=A.m;p.zL=Math.min(A.L,F.r||0);dreh(p,A.a);return A.m}
 const merke=(p,i)=>{if(!i)return;const k=bufKey(i);if(k)p.zs={k,a:i.zx!=null?Math.atan2(i.zy,i.zx):null,q:i.zx!=null?clamp(Math.hypot(i.zx,i.zy),0,1):0}};
 const z0=zielW;zielW=function(p){if(!an())return z0(p);ziele(p,p.zk||'light')};
 const f0=bufW;bufW=function(p,i){f0(p,i);if(!an()||!i)return;merke(p,i);const B=p.buf;if(B&&B.k==='dash'&&B.a==null&&i.dash&&i.zx!=null){B.a=Math.atan2(i.zy,i.zx);B.s=5.2;B.d=1}};

 // ---------------------------------------------------------- LADUNGEN
 const s0=startWAtk;startWAtk=function(p,kind){if(!an())return s0(p,kind);if(kind==='heavy')kind='light';
  if(kind==='light'){if(p.amo==null)p.amo=N;if(p.amo<1){p.leN=Wv.frame;return}p.amo-=1;if(p.ko>=2)p.koT=0}   // die Schlagfolge aendert nur noch das Bild: links, rechts
  p.zk=kind;s0(p,kind)};
 // Ladung je Bild. Im Blutrausch (Vorgaths Ultimate, p.br) laedt es 1,35-mal so schnell, wie auch Angriff und Tempo dort (arena_ulti.js)
 const RAUSCH=1.35,nachladen=p=>1/AH.lade(p)*(p.br>0?RAUSCH:1)*FLOTT.k(p);   // FLOTT.k: je leerer, desto schneller (tempo_neu.js)
 const w0=updWP;updWP=function(p,inp){if(!an()||p.down||p.gone)return w0(p,inp);if(p.amo==null)p.amo=N;p.amo=Math.min(N,p.amo+nachladen(p));
  if(inp){if(inp.heavy){inp.heavy=false;inp.light=true}inp.hh=false;if(Math.hypot(inp.ax||0,inp.ay||0)>.25)p.lr=Math.atan2(inp.ay,inp.ax);merke(p,inp)}
  // Knapp zu frueh gedrueckt: der Druck wartet noch, bis die Ladung da ist
  if(p.buf&&p.buf.k==='light'&&p.amo<1){if(p.amo>.7)p.buf.t=Math.max(p.buf.t,2);const b=p.buf;p.buf=null;w0(p,inp);if(!p.buf&&!p.down&&--b.t>=0)p.buf=b;else if(!p.down&&b.t<0)p.leN=Wv.frame;return}
  w0(p,inp)};
 const r0=arRespawn;arRespawn=function(p){r0(p);p.amo=N;p.zs=p.zM=null};

 // ---------------------------------------------------------- ONLINE: Ladungen und Richtung am Schnappschuss
 const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P)o.sl=Wv.P.map(p=>p?[Math.round((p.amo??N)*20)/20,r2(p.aim||0)]:0);return a0(o)};
 let lrG=null;const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(an()&&d.sl)Wv.P.forEach((p,i)=>{const a=d.sl[i];if(p&&a){p.amo=a[0];p.aim=a[1]}});const p=ich();if(p){if(Math.hypot(gx,gy)>.25)lrG=Math.atan2(gy,gx);if(lrG!=null)p.lr=lrG}};

 // ---------------------------------------------------------- VORSCHAU: was wird gerade gezielt? {k Aktion, x,y Vektor in der Welt 0..1, ab = in der Mitte, also Abbruch} oder null
 function zielt(){const p=ich();if(!p||p.down||p.gone||!imKampf())return null;const v=Wv.v3?K3D.view(Wv,mySlot()):0;
  for(const k in D){const d=D[k];if(!d.zog)continue;const z=zug(d);if(!z)return{k,ab:true,x:0,y:0};const[x,y]=Wv.v3?K3D.toWorldD(v,z[0],z[1]):K3D.toWorld(v,z[0],z[1]);return{k,x,y}}
  if(maus())for(const k of['ulti','special','light'])if(TA[k]||k==='light'&&MA.l||k==='special'&&MA.r){if(nah(TA[k]?TA[k].t:k==='light'?MA.lt:MA.rt)&&!TA[k])return{k,ab:true,x:0,y:0};const z=mausZiel(p,k);if(z)return{k,x:z[0],y:z[1]}}
  return null}
 const FARB={light:'#1f6dff',special:'#12b8e8',dash:'#2fd89a',ulti:'#ffa51e'};
 const bereit=(p,k)=>k==='light'?(p.amo??N)>=1:k==='special'?!(p.cd>0):k==='dash'?!(p.dcd>0):p.uc>=100;
 // Form am Boden: {art:'faecher'|'linie'|'kreis', a, r, w, b, x,y,k, R = Ring der Reichweite, bg = Wurfbogen, c Farbe}. Gerade Formen enden an der ersten Mauer
 function kegel(){const z=zielt();if(!z||z.ab)return null;const p=ich(),F=AH.form(p,z.k),a=Math.atan2(z.y,z.x),q=Math.min(1,Math.hypot(z.x,z.y)),o={p,a,c:bereit(p,z.k)?'#ffffff':'#9aa6b2',x:p.x,y:p.y};   // weiss und durchsichtig, grau = noch nicht bereit
  if(F.f==='faecher')return Object.assign(o,{art:F.w>3?'kreis':'faecher',r:F.r,k:F.r,w:F.w});
  if(F.f==='kreis')return Object.assign(o,{art:'kreis',k:F.k});
  if(F.f==='linie'){if(F.n>1)return Object.assign(o,{art:'faecher',r:F.r,w:F.sp*(F.n-1)/2+F.b/F.r*2.2});return Object.assign(o,{art:'linie',r:bisWand(p,a,F.r),b:F.b})}
  return Object.assign(o,{art:'kreis',x:p.x+Math.cos(a)*F.r*q,y:p.y+Math.sin(a)*F.r*q/YS,k:F.k,R:F.r,bg:F.f==='sprung'?46:70})}
 function bisWand(p,a,r){const c=Math.cos(a),s=Math.sin(a)/YS;for(let d=16;d<r;d+=8)if(!bahn(p,{x:p.x+c*d,y:p.y+s*d}))return Math.max(14,d-8);return r}
 // Punkte der Form fuer ein Gitter: u quer 0..1, v laengs 0..1 -> [x,y] in der Welt
 function punkt(Z,u,v){if(Z.art==='linie'){const c=Math.cos(Z.a),s=Math.sin(Z.a),l=(u-.5)*2*Z.b,d=Z.r*v;return[Z.x+c*d-s*l,Z.y+(s*d+c*l)/YS]}const w=Z.art==='kreis'?u*Math.PI*2:Z.a+(u-.5)*2*Z.w,r=(Z.art==='kreis'?Z.k:Z.r)*v;return[Z.x+Math.cos(w)*r,Z.y+Math.sin(w)*r/YS]}
 const b0=drawArenaBG;drawArenaBG=function(){b0();if(A3D.on)return;const m=marke();if(m)withP(m.x,m.y,()=>markeBild(m))};
 // 2D-Ansicht: die Zielform liegt UEBER den Figuren (nach allen Figuren, vor der vorderen Mauer), damit man sieht, wen sie trifft
 const v0=drawFrontWall;drawFrontWall=function(){if(!A3D.on){const Z=kegel();if(Z){const n=32,P=[];
   if(Z.art==='linie')for(const[u,v]of[[0,0],[0,1],[1,1],[1,0]])P.push(punkt(Z,u,v));else{if(Z.art==='faecher')P.push([Z.x,Z.y]);for(let i=0;i<=n;i++)P.push(punkt(Z,i/n,1))}
   ctx.save();ctx.beginPath();P.forEach(([x,y],i)=>{const q=pj(x,y);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)});ctx.closePath();ctx.globalAlpha=.17;ctx.fillStyle=Z.c;ctx.fill();
   ctx.lineJoin='round';ctx.globalAlpha=.3;ctx.strokeStyle='#02101c';ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=.85;ctx.strokeStyle=Z.c;ctx.lineWidth=1.3;ctx.stroke();
   if(Z.R){ctx.globalAlpha=.4;gPoly(Z.p.x,Z.p.y,Z.R,null,Z.c,1)}ctx.restore();bogen(Z,(x,y,h)=>{const q=pj(x,y);return{x:q.x,y:q.y-h*q.s,s:q.s}})}}
  return v0()};
 // Wurfbogen: laufende Punkte vom Helden zum Ziel. auf(x,y,h) = Bildpunkt in Hoehe h ueber dem Boden
 // Saubere Kurve mit dunklem Saum, ein kleiner Punkt laeuft die Flugrichtung entlang
 function bogen(Z,auf){if(!Z.bg)return;const n=28,P=[];let s=0;for(let i=0;i<=n;i++){const t=i/n,q=auf(lerp(Z.p.x,Z.x,t),lerp(Z.p.y,Z.y,t),14*(1-t)+Z.bg*4*t*(1-t));if(q.s>0){P.push(q);s+=q.s}}if(P.length<2)return;s/=P.length;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));
  ctx.globalAlpha=.3;ctx.strokeStyle='#02101c';ctx.lineWidth=3.4*s;ctx.stroke();ctx.globalAlpha=.85;ctx.strokeStyle=Z.c;ctx.lineWidth=1.5*s;ctx.stroke();
  const e=P[P.length-1];ctx.globalAlpha=.9;circ(ctx,e.x,e.y,2*e.s,Z.c);const q=P[Math.round((tick*.022%1)*(P.length-1))];circ(ctx,q.x,q.y,2.3*q.s,'#ffffff');ctx.restore()}

 // ---------------------------------------------------------- MARKIERUNG: diesen Gegner trifft der naechste Tipp
 let mT=-1,mM=null,mV=null;function marke(){if(mT===tick&&mV===Wv)return mM;mT=tick;if(mV!==Wv)mM=null;mV=Wv;const p=ich();if(!p||p.down||p.gone||Wv.phase!=='fight'||zielt()){mM=null;return null}
  const alt=p.zM;p.zM=mM;const m=auto(p).m;p.zM=alt;return mM=m&&!m.isCrate&&!m.isWall?m:null}
 function markeBild(m){const r=(MT[m.t].r+9)*(1+.05*Math.sin(tick*.18)),w=tick*.035;ctx.save();ctx.translate(m.x,m.y+1);ctx.scale(1,.55);for(const[l,c]of[[5.4,'rgba(20,4,8,.85)'],[2.8,'#ffe14a']]){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.lineCap='round';for(let i=0;i<4;i++){const a=w+i*Math.PI/2;ctx.beginPath();ctx.arc(0,0,r,a-.42,a+.42);ctx.stroke()}}ctx.restore()}

 // ---------------------------------------------------------- KAMERA: schaut ein Stueck voraus, beim Zielen weiter als beim Laufen. Weich und nach tick, nicht nach Bildrate
 let vx=0,vy=0,vt=0,vV=null;const VL=24,VZ=46,ZAEH=.045;
 function blick(me){if(!me||!an())return me;if(vV!==Wv){vV=Wv;vx=vy=0;vt=tick}let n=Math.min(20,tick-vt);vt=tick;if(n>0){let x=0,y=0;const z=zielt();if(z&&!z.ab){const f=Math.min(1,AH.reich(me,z.k)/170);x=z.x*VZ*f;y=z.y*VZ*f}else if(!me.down&&Wv.phase==='fight'){const L=Math.hypot(gx,gy);if(L>.2){const q=VL/Math.max(1,L);x=gx*q;y=gy*q}}
   while(n-->0){vx+=(x-vx)*ZAEH;vy+=(y-vy)*ZAEH}}
  return{x:me.x+vx,y:me.y+vy/YS,z:me.luft?K3D.hAt(me.x,me.y):me.z}}

 // ---------------------------------------------------------- ANZEIGE
 // Drei Striche unter dem eigenen Lebensbalken, Mitte x, Oberkante y
 function striche(x,y,w,p,h=2.6){const a=p.amo??N,b=(w-(N-1)*1.8)/N,rot=Wv.frame-(p.leN??-99)<14,R=h/2,F=(i,q)=>{const X=x-w/2+i*(b+1.8);ctx.fillStyle=q>=1?'#ffb52e':'#a86a1c';HUDK.pfad(X,y,b*q,h,Math.min(R,b*q/2));ctx.fill();if(q>=1){ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(X+R,y+.4,b-2*R,.8)}},voll=clamp(Math.floor(a),0,N);
  // Faecher und volle Ladungen als Bild (SPR), nur die gerade ladende direkt
  const fest=()=>{for(let i=0;i<N;i++){const X=x-w/2+i*(b+1.8);ctx.fillStyle=HUDK.DUN;HUDK.pfad(X-.8,y-.8,b+1.6,h+1.6,R+.8);ctx.fill();ctx.fillStyle=rot?'#7a1c1c':'#3a2410';HUDK.pfad(X,y,b,h,R);ctx.fill();if(i<voll)F(i,1)}};
  if(!SPR.frei('st|'+w+'|'+h+'|'+voll+(rot?'r':''),x-w/2-2,y-2,w+4,h+4,fest))fest();if(voll<N&&a-voll>0)F(voll,a-voll)}
 // Ein grosser Angriffsknopf, darum herum Spezial, Dash und Ultimate. KNOPFX (kern.js): die ganze Gruppe rueckt am iPhone neben die Kamera-Aussparung
 const l0=btnLayout;btnLayout=function(){if(scene!=='arena')return l0();const R=OX-KNOPFX();return[{id:'light',x:432+R,y:216,r:33,l:'ANGRIFF'},{id:'special',x:367+R,y:240,r:21,l:'SPEZIAL'},{id:'dash',x:374+R,y:189,r:20,l:'DASH'},{id:'ulti',x:422+R,y:150,r:21,l:'ULTIMATE'}]};
 function schwert(x,y,k,c){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.scale(k,k);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(2.2,-8);ctx.lineTo(2.2,3);ctx.lineTo(-2.2,3);ctx.lineTo(-2.2,-8);ctx.closePath();ctx.fill();ctx.fillRect(-5,3,10,2);ctx.fillRect(-1.2,5,2.4,5);ctx.restore()}
 // Gezogener Knopf: Ring fuer die volle Weite, in der Mitte das X zum Abbrechen, dazu der Daumenpunkt
 function ziehbild(b){const d=D[b.id];if(!d||!d.zog)return;const z=zug(d),L=Math.hypot(d.dx,d.dy)||1,q=Math.min(L,WEG),c=FARB[b.id];ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,WEG,0,7);ctx.stroke();ctx.globalAlpha=1;
  circ(ctx,b.x,b.y,TOT,z?'rgba(2,12,20,.75)':'#d03040');ctx.strokeStyle='#ffffff';ctx.lineWidth=z?1.4:2.2;ctx.beginPath();for(const s of[-1,1]){ctx.moveTo(b.x-4,b.y-4*s);ctx.lineTo(b.x+4,b.y+4*s)}ctx.stroke();
  if(z){const x=b.x+d.dx/L*q,y=b.y+d.dy/L*q;circ(ctx,x,y,11,'rgba(2,12,20,.6)');circ(ctx,x,y,9.5,c);circ(ctx,x-2.5,y-3,2.6,'rgba(255,255,255,.7)')}else txt('ABBRUCH',b.x,b.y-b.r-9,6,'#ff9aa4','center','#02101c');ctx.restore()}
 const k0=ANZ.knopf;ANZ.knopf=function(b,q,g){if(scene!=='arena')return k0(b,q,g);if(b.id!=='light'){const r=k0(b,q,g);ziehbild(b);return r}const p=Wv.P[mySlot()],dau=!!Wv.srv,a=dau?N:p?p.amo??N:N,T=Math.PI*2,leer=a<1,voll=clamp(Math.floor(a),0,N);
  // Knopf mit Schwert, Schrift und vollen Ladungen als Bild (SPR), nur die gerade ladende direkt
  const bogen=(i,u)=>{const s=-T/4+i*T/N+.1,e=T/N-.2;ctx.strokeStyle=u>=1?'#ffc23a':'#b87a2a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,s,s+e*u);ctx.stroke()};
  ctx.save();SPR.mal('ang|'+b.r+'|'+(dau?'d':voll)+(g?'g':''),b.x-b.r-3,b.y-b.r-3,2*b.r+6,2*b.r+6,()=>{circ(ctx,b.x,b.y,b.r+2,HUDK.DUN);ctx.globalAlpha=g?.97:.88;ctx.fillStyle=HUDK.verlauf(b.y-b.r,2*b.r,leer?'#4a2018':g?'#e0782a':'#b4521e',.15,-.45);ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,T);ctx.fill();ctx.globalAlpha=1;ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(b.x,b.y,b.r-3,Math.PI*1.2,Math.PI*1.8);ctx.stroke();schwert(b.x,b.y-3,1.35,leer?'#b09080':'#fff4dc');
  if(dau){ctx.lineWidth=2.4;ctx.strokeStyle='#ffc23a';ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,0,T);ctx.stroke()}else for(let i=0;i<N;i++){const s=-T/4+i*T/N+.1,e=T/N-.2;ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,s,s+e);ctx.stroke();if(i<voll)bogen(i,1)}
  txt(b.l,b.x,b.y+14,6,'#ffffff','center','#02101c')});if(voll<N&&a>voll)bogen(voll,a-voll);ctx.restore();ziehbild(b);return true};

 // ---------------------------------------------------------- HILFE IM MENUE (Seite STEUERUNG, menue.js liest diese Listen beim Zeichnen)
 CT[1]=[[['W','A','S','D'],'Laufen'],[['MAUS'],'Zielen, Klick = Angriff'],[['F'],'Angriff (SURVIVAL: halten)'],[['H'],'Spezial (Rechtsklick)'],[['LEER'],'Dash (2x Richtung)'],[['R'],'ULTIMATE bei 100%']];
 const c=CHA.findIndex(a=>a[0]==='SPEZIAL');if(c>=0)CHA[c]=['SPEZIAL','Spezial-Attacke. SPEZ2 ist die zweite (nur in Wellen)'];
 const d=CHA.findIndex(a=>a[0]==='SCHWER');if(d>=0)CHA[d]=['SCHWER','Schwerer Schlag, halten laedt auf (nicht im 3 gegen 3)'];
 const g=CHA.findIndex(a=>a[0]==='ANGRIFF');if(g>=0)CHA[g]=['ANGRIFF','In Wellen 3x tippen: Der dritte Schlag ist stark. Im Duell: LEICHT'];
 const f=CHA.findIndex(a=>a[0]==='BAUEN');if(f>=0)CHA[f]=['3 GEGEN 3','Knopf ziehen zielt, loslassen schlaegt, zur Mitte bricht ab'];
 return{N,nachladen,AKT,striche,kegel,punkt,bogen,marke,markeBild,auto,ziele,bahn,sieht,merke,blick,zielt,bereit,maus,mausZiel,
  probe:{D,LOS,MA,TA}}})();   // probe: nur fuer die Fehlertests
