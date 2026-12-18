// Fallen Thrones - 3 gegen 3: Spielart BALL, 2D und 3D. Der Ball ist ein goldener Reichsapfel
// Wer den freien Ball beruehrt, traegt ihn. Der Traeger kann nicht angreifen: ANGRIFF schiesst (ziehen = Richtung, antippen = nach vorn). Bei Sprung oder K.o. verliert er ihn.
// Tore stehen an beiden Grundlinien. Wer zuerst 2 hat, gewinnt. Nach jedem Tor stellen sich alle neu auf. Steht es nach der Zeit gleich, entscheidet das naechste Tor (60 Sekunden, dabei sind Kisten und Mauern weg)
// =====================================================================================
// Wv.ba = {x,y Ort, h Hoehe ueber dem Boden, vx,vy,vh Bewegung je Bild, tr Platz des Traegers oder -1, von letzter Traeger, vor der Mitspieler davor, zu Bilder, in denen "von" ihn nicht fangen kann, ruh Bilder ohne Beruehrung, im 1 = liegt im Tor}
const BALL=(()=>{
 const TEMPO=5,HALT=.974,FANG=18,TH=34,SPERR=30,VERL=60*60,RUHE=12*60,YS=1.25,G='#ffc93a',GD='#b8791a',GH='#fff0b0',B1='#7a2cff',TAU=6.2832;
 const an=()=>SPIEL.an('ball')&&!!Wv.ba,lebt=SPIEL.lebt,traegt=p=>an()&&!!p&&Wv.ba.tr===p.slot;
 // Tor, das Team t verteidigt: Torlinie x, Mitte y, r Richtung ins Feld (1 oder -1), hi Rueckwand
 const tor=t=>{const M=arSz(),B=arBs(t),d=Wv.v3?38:50;return{x:t?M.w-d:d,y:B.y,r:t?-1:1,hi:t?M.w-(Wv.v3?8:24):Wv.v3?8:24}};
 const drin=(x,y)=>{for(const t of[0,1]){const T=tor(t);if((T.x-x)*T.r>0&&Math.abs(y-T.y)<TH)return t}return-1};
 // ---------------------------------------------------------- REGELN
 const frisch=()=>{const m=SPIEL.mitte();return{x:m.x,y:m.y,h:60,vx:0,vy:0,vh:0,tr:-1,von:-1,vor:-1,vf:0,zu:0,ruh:0,im:0}};
 // Ist der Platz fuer den Ball zu? Aussen nur im Tor offen, Pfosten und Seiten des Tors halten ihn auf
 function zu(b,x,y){const M=arSz(),V=Wv;for(const t of[0,1]){const T=tor(t),tief=(T.x-x)*T.r;if(tief>-3){const a=Math.abs(y-T.y);if(a<TH-5)return(T.hi-x)*T.r>-7;if(a<TH+6)return true}}
  if(x<(V.v3?14:30)||y<(V.v3?12:34)||x>M.w-(V.v3?14:30)||y>M.h-(V.v3?12:26))return true;return V.v3?H3.bl(x,y,K3D.hAt(b.x,b.y)+Math.min(b.h,14)):false}
 const ding=(x,y)=>{if(Wv.v3){const o=H3.objAt(x,y);return o?{x:o.c.x,y:o.c.y,R:o.R,y5:YS}:null}for(const q of APIL)if(Math.hypot(q[0]-x,q[1]-y)<21)return{x:q[0],y:q[1],R:21,y5:1};for(const c of Wv.cr)if(c.hp>0&&Math.hypot(c.x-x,c.y-y)<19)return{x:c.x,y:c.y,R:19,y5:1};return null};
 function rollen(b){const v3=Wv.v3;if(b.h>0||b.vh){b.h+=b.vh;b.vh-=.3;if(b.h<=0){b.h=0;b.vh=b.vh<-1.4?-b.vh*.42:0;if(b.vh>1)ev({k:'dust',x:r1(b.x),y:r1(b.y),d:b.vx<0?-1:1})}}
  const L=Math.hypot(b.vx,b.vy*YS),n=Math.max(1,Math.ceil(L/4));let prall=0;
  for(let i=0;i<n;i++){let x=b.x+b.vx/n,y=b.y+b.vy/n;if(zu(b,x,y)){const a=zu(b,x,b.y),c=zu(b,b.x,y);if(a||!c)b.vx*=-.72;if(c||!a)b.vy*=-.72;prall=1;break}
   const d=b.h<20?ding(x,y):null;if(d){const ex=x-d.x||.1,ey=(y-d.y)*d.y5,l=Math.hypot(ex,ey)||1,nx=ex/l,ny=ey/l,v=b.vx*nx+b.vy*d.y5*ny;if(v<0){b.vx-=1.7*v*nx;b.vy-=1.7*v*ny/d.y5;prall=1}const X=d.x+nx*(d.R+.5),Y=d.y+ny*(d.R+.5)/d.y5;if(!zu(b,X,Y)){x=X;y=Y}else break}
   if(v3){const g=K3D.hAt(b.x,b.y)-K3D.hAt(x,y);if(g>5)b.h+=g}b.x=x;b.y=y}
  if(prall&&L>2.4){ev({k:'sfx',s:'block'});ev({k:'spark',x:r1(b.x),y:r1(b.y-8),c:GH})}
  const q=b.h>0?.992:v3&&LEBEN.aufEis(b.x,b.y)?.988:HALT;b.vx*=q;b.vy*=q;if(Math.hypot(b.vx,b.vy)<.12)b.vx=b.vy=0;
  if(v3){const f=LEBEN.band(b.x,b.y);if(f&&b.h<=0){const x=b.x+f.vx*LEBEN.SCHUB,y=b.y+f.vy*LEBEN.SCHUB/YS;if(!zu(b,x,y)){b.x=x;b.y=y}}}}
 // Ball loslassen: a Richtung (echter Winkel) oder null = er faellt einfach
 function los(p,a,k=1){const b=Wv.ba;b.tr=-1;b.zu=SPERR;b.ruh=0;p.bhh=0;if(a==null){b.vx=rnd(-1,1);b.vy=rnd(-1,1);b.h=10;b.vh=2.4;return}
  b.vx=Math.cos(a)*TEMPO*k;b.vy=Math.sin(a)*TEMPO*k/YS;b.h=5;b.vh=1.7;p.aim=a;if(Math.abs(Math.cos(a))>.15)p.f=Math.cos(a)>0?1:-1;
  ev({k:'ring',x:r1(p.x),y:r1(p.y),r:24,c:G});ev({k:'dust',x:r1(p.x),y:r1(p.y),d:p.f});ev({k:'sfx',s:'swing'});ev({k:'sfx',s:'dash'})}
 function fassen(p){const b=Wv.ba,alt=Wv.P[b.von];if(alt&&alt!==p&&alt.team===p.team){b.vor=alt.slot;b.vf=Wv.frame}else if(!alt||alt.team!==p.team)b.vor=-1;
  Object.assign(b,{tr:p.slot,von:p.slot,vx:0,vy:0,vh:0,h:0,ruh:0});p.buf=null;p.bhh=0;p.bz=null;ev({k:'ring',x:r1(p.x),y:r1(p.y-14),r:16,c:G});ev({k:'sfx',s:'select'})}
 // Platz des getragenen Balls: vor den Fuessen in Laufrichtung
 function fuss(p){const a=p.lr??(p.f>0?0:Math.PI);let x=p.x+Math.cos(a)*13,y=p.y+Math.sin(a)*13/YS;if(zu({x:p.x,y:p.y,h:0},x,y)||ding(x,y)){x=p.x;y=p.y}return[x,y]}
 function torFall(V,t){const b=V.ba,g=1-t,w=V.P[b.tr>=0?b.tr:b.von],T=tor(t);b.im=1;b.tr=-1;b.vx*=.4;b.vy*=.4;V.score[g]++;
  if(w&&w.team===g){w.pkt=(w.pkt||0)+1;const h=V.P[b.vor];if(h&&h!==w&&h.team===g&&V.frame-b.vf<360)h.ast=(h.ast||0)+1}
  V.fh=[r1(T.x),r1(T.y),SPIEL.hAt(T.x,T.y)];ev({k:'ring',x:T.x,y:T.y,r:70,c:TCOL[g]});ev({k:'ring',x:T.x,y:T.y,r:44,c:'#ffffff'});ev({k:'puff',x:T.x,y:T.y-16,c:TCOL[g],n:40});ev({k:'puff',x:T.x,y:T.y-16,c:G,n:26});ev({k:'sfx',s:'ult'});ev({k:'shake',v:7});
  arCheckWin();if(V.phase!=='fight')return;ev({k:'kam',x:T.x,y:T.y,z:1.25,t:80});SPIEL.pause(V,150,52,g)}
 function immer(V){const b=V.ba;if(b.zu>0)b.zu--;
  const p=b.tr>=0?V.P[b.tr]:null;
  if(p){if(!lebt(p)||p.luft||p.flug>0){if(p.flug>0&&p.fl){b.x=p.fl.x0??p.x;b.y=p.fl.y0??p.y}los(p,null)}else{[b.x,b.y]=fuss(p);b.h=0}}
  else rollen(b);
  V.kl=b.tr<0&&!b.im?[b]:[];   // die Lore stoesst ihn weg wie einen liegenden Kristall (karten_leben.js)
  if(V.phase!=='fight')return;const t=drin(b.x,b.y);if(t>=0&&!b.im)return torFall(V,t);
  if(b.tr<0&&!b.im){let n=null,nd=FANG;if(b.h<24)for(const q of V.P){if(!lebt(q)||q.luft||q.flug>0||b.zu>0&&q.slot===b.von||V.v3&&!H3.lvl(q,b.x,b.y))continue;const d=SPIEL.weit(q.x,q.y,b.x,b.y);if(d<nd){nd=d;n=q}}if(n)fassen(n);
   else if(++b.ruh>RUHE){V.ba=frisch();AU.ansage('NEUER BALL IN DER MITTE',G,1)}}}
 function takt(V){if(V.timer<=0&&!V.vl&&V.score[0]===V.score[1]){SPIEL.verlaengern(V,'NAECHSTES TOR GEWINNT');for(const c of V.cr)if(c.hp>0){c.hp=0;arBreak(c)}if(V.v3)for(const w of V.wl)if(w.hp>0)H3.broke(w,null)}}
 function sieg(V){const[a,b]=V.score;if(a>=2)return 0;if(b>=2)return 1;if(V.timer>0)return-1;return a!==b?a>b?0:1:V.vl>VERL?-2:-1}
 // Der Traeger greift nicht an. Alles laeuft vorher hier durch: Angriff wird zum Schuss, der Rest wird verworfen
 const w0=updWP;updWP=function(p,inp){if(!inp||!traegt(p))return w0(p,inp);const V=Wv,m=Math.hypot(inp.ax||0,inp.ay||0);if(m>.25)p.lr=Math.atan2(inp.ay,inp.ax);if(inp.zx!=null)p.bz=[Math.atan2(inp.zy,inp.zx),V.frame];
  const halt=!!inp.hh,ab=V.phase==='fight'&&(inp.light||p.bhh&&!halt);if(halt)p.bhh=1;else if(!ab)p.bhh=0;
  if(ab){const z=p.bz;los(p,z&&V.frame-z[1]<=4?z[0]:p.lr??(p.f>0?0:Math.PI))}
  const o=Object.assign({},inp);for(const k of['light','heavy','special','ult','ulti','hh'])o[k]=false;return w0(p,o)};
 const a0=startWAtk;startWAtk=function(p,k){if(traegt(p))return;return a0(p,k)};

 // ---------------------------------------------------------- BOTS
 // Traeger laeuft aufs Tor. Freier Ball: der Naechste holt ihn, der Zweite laeuft mit, der Dritte sichert. Hat ihn der Gegner: einer jagt, einer schneidet den Weg ab, einer steht vor dem Tor
 function bot(p,A,tg,bd){const V=Wv,b=V.ba,t=p.team,Z=tor(1-t),E=tor(t),c=b.tr>=0?V.P[b.tr]:null,seit=p.slot&1?1:-1;
  if(c===p){const y=clamp(p.y,Z.y-TH+12,Z.y+TH-12);return[Z.x-Z.r*16,Math.abs(p.x-Z.x)<150?y:Z.y,1]}
  const L=V.P.filter(q=>lebt(q)&&q.team===t&&q!==c).sort((x,y)=>SPIEL.weit(x.x,x.y,b.x,b.y)-SPIEL.weit(y.x,y.y,b.x,b.y)),n=L.indexOf(p),nah=SPIEL.weit(p.x,p.y,b.x,b.y),eigen=Math.abs(b.x-E.x)<Math.abs(b.x-Z.x);
  if(b.im)return null;
  if(!c){if(n===0||n===1&&(nah<130||V.df>0&&!eigen))return[b.x+b.vx*7,b.y+b.vy*7,n?70:36];
   if(eigen)return[E.x+(b.x-E.x)*.4,E.y+(b.y-E.y)*.5,120];return bd<170?null:[b.x+Z.r*40,b.y+seit*50,120]}
  if(c.team!==t){if(tg===c&&bd<85)return null;if(n===0)return[c.x,c.y,tg===c?90:40];if(n===1)return[c.x+(E.x-c.x)*.35,c.y+(E.y-c.y)*.35,90];return[E.x+E.r*34,E.y+clamp((b.y-E.y)*.5,-26,26),100]}
  if(n===0||n===1&&!eigen){const x=c.x-Z.r*72,y=c.y+(n?-seit:seit)*54,M=arSz();return bd<120?null:[clamp(x,50,M.w-50),clamp(y,50,M.h-50),130]}
  return bd<190?null:[(c.x+E.x)/2,(c.y+E.y)/2,130]}
 const frei=(p,x,y)=>{if(Wv.v3&&!H3.los(p.x,p.y,p.z||0,x,y))return false;if(!Wv.v3)for(const q of APIL.concat(Wv.cr.filter(c=>c.hp>0).map(c=>[c.x,c.y]))){const d=strich(p,x,y,q[0],q[1]);if(d<20)return false}return true};
 // Abstand eines Punkts von der Strecke p -> x,y
 function strich(p,x,y,X,Y){const dx=x-p.x,dy=(y-p.y)*YS,u=clamp(((X-p.x)*dx+(Y-p.y)*YS*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x+dx*u-X,(p.y-Y)*YS+dy*u)}
 const stoert=(p,x,y)=>Wv.P.reduce((s,q)=>s+(lebt(q)&&q.team!==p.team&&strich(p,x,y,q.x,q.y)<22?1:0),0);
 function hand(p,o){if(!traegt(p))return;const V=Wv,lv=[.5,.8,1.1][V.df??1],Z=tor(1-p.team),schuss=(x,y)=>{const dx=x-p.x,dy=(y-p.y)*YS,l=Math.hypot(dx,dy)||1;o.zx=dx/l;o.zy=dy/l;o.light=true};
  for(const k of['light','heavy','hh','special','ult','ulti'])o[k]=false;const d=SPIEL.weit(p.x,p.y,Z.x,Z.y);
  if(d<175){let b=null,bs=9;for(const y of[Z.y,Z.y-17,Z.y+17]){if(!frei(p,Z.x,y))continue;const s=stoert(p,Z.x,y)+(y===Z.y?0:.1);if(s<bs){bs=s;b=y}}if(b!=null&&Math.random()<(bs<1?.11:.015)*lv*(d<110?2:1))return schuss(Z.x-Z.r*12,b)}
  let eng=99;for(const q of V.P)if(lebt(q)&&q.team!==p.team)eng=Math.min(eng,SPIEL.weit(p.x,p.y,q.x,q.y));if(eng>62)return;
  if(Math.random()<.07*lv){let m=null,md=1e9;for(const q of V.P){if(!lebt(q)||q===p||q.team!==p.team)continue;const w=SPIEL.weit(p.x,p.y,q.x,q.y),g=SPIEL.weit(q.x,q.y,Z.x,Z.y);if(w<55||w>185||g>d+30||!frei(p,q.x,q.y)||stoert(p,q.x,q.y))continue;if(g<md){md=g;m=q}}if(m)return schuss(m.x,m.y)}
  if(p.hp<p.maxhp*.22&&Math.random()<.05*lv&&frei(p,p.x-Z.r*60,p.y))schuss(p.x-Z.r*100,p.y+(Z.y-p.y)*.4)}
 // ---------------------------------------------------------- BILD
 // Der Ball flach gemalt: Mitte x,y, Halbmesser r, d Drehung
 function kugel(x,y,r,d=0){circ(ctx,x,y,r+1.6,'#2a1600');circ(ctx,x,y,r,GD);circ(ctx,x-r*.12,y-r*.14,r*.84,G);ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();ctx.translate(x,y);ctx.rotate(d);ctx.fillStyle=B1;ctx.fillRect(-r,-r*.2,r*2,r*.4);ctx.fillRect(-r*.2,-r,r*.4,r);ctx.restore();circ(ctx,x,y,r*.3,GH);circ(ctx,x-r*.4,y-r*.45,r*.2,'#ffffff')}
 const mal=b=>()=>{const s=b.tr<0&&!b.im;ctx.save();ctx.globalAlpha*=.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(b.x,b.y+1,Math.max(3,8-b.h*.06),3,0,0,7);ctx.fill();ctx.restore();if(s){const u=1+.15*Math.sin(tick*.14);ctx.lineWidth=2;ctx.strokeStyle=G;ctx.beginPath();ctx.ellipse(b.x,b.y+1,14*u,6*u,0,0,7);ctx.stroke()}kugel(b.x,b.y-7-b.h*.8,7.5,(b.x+b.y)*.11)};
 function pfosten(x,y,c){return()=>{ctx.fillStyle='#101418';ctx.fillRect(x-5,y-42,10,44);ctx.fillStyle=c;ctx.fillRect(x-3.5,y-40.5,7,41);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-3.5,y-40.5,2.4,41);circ(ctx,x,y-43,6,'#101418');circ(ctx,x,y-43,4.6,G)}}
 function boden(V){for(const t of[0,1]){const T=tor(t),c=TCOL[t],a=pj(T.x,T.y-TH),b=pj(T.hi,T.y-TH),d=pj(T.hi,T.y+TH),e=pj(T.x,T.y+TH);ctx.save();ctx.globalAlpha=.5;qd(a,b,d,e,c);ctx.globalAlpha=.75;ctx.strokeStyle='#ffffff';ctx.lineWidth=.8;ctx.beginPath();
   for(let i=0;i<=6;i++){const y=T.y-TH+i/6*TH*2,p=pj(T.x,y),q=pj(T.hi,y);ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y)}for(let i=1;i<=3;i++){const x=T.x+(T.hi-T.x)*i/3,p=pj(x,T.y-TH),q=pj(x,T.y+TH);ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y)}ctx.stroke();
   ctx.globalAlpha=1;ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(e.x,e.y);ctx.stroke();ctx.restore()}
  const m=SPIEL.mitte();gPoly(m.x,m.y,46,null,'rgba(255,255,255,.55)',2)}
 const steht=V=>{const L=[],b=V.ba;for(const t of[0,1]){const T=tor(t);for(const s of[-1,1])L.push({x:T.x,y:T.y+s*(TH+2),f:pfosten(T.x,T.y+s*(TH+2),TCOL[t])})}L.push({x:b.x,y:b.y+.6,f:mal(b)});return L};
 const kopf=(p,x,y)=>{if(traegt(p))kugel(x,y+Math.sin(tick*.12)*1.2,5,tick*.04)};
 function hud(V){const b=V.ba,me=V.P[mySlot()];if(!SPIEL.mb(V))ANZ.oben(()=>kugel(W/2,36,4.4,tick*.03));if(V.phase==='fight'&&me&&traegt(me))SPIEL.schild(TOUCH.on?'ANGRIFF = SCHIESSEN':'F = SCHIESSEN',G,V.vl?57:46)}
 const punkte=V=>[[V.ba.x,V.ba.y,G]];
 // ---------------------------------------------------------- BILD 3D: Tore als Bogen mit Netz, Mittelkreis, rollender Ball
 function netz(R,V){const{K}=R,{colL,mul,wa,prism,box,quad,ring}=K;
  for(const t of[0,1]){const T=tor(t),c=colL(TCOL[t]),w=colL('#ffffff'),g=SPIEL.hAt(T.x,T.y),z0=(T.y-TH-3)*YS,z1=(T.y+TH+3)*YS,x0=Math.min(T.x,T.hi),x1=Math.max(T.x,T.hi),H=40;
   SPIEL.teil(R,B=>{for(const z of[z0,z1]){prism(B,T.x,z,g,g+6,8,7,8,mul(c,.5),mul(c,.7));prism(B,T.x,z,g+6,g+H,4.6,4.2,8,mul(c,.75),c);prism(B,T.x,z,g+H-3,g+H+6,6.4,6.4,8,colL(GD),colL(G));prism(B,T.x,z,g+H+6,g+H+14,5,0,6,colL(G),colL(GH));prism(B,T.hi+T.r*3,z,g,g+18,2.4,2.2,6,mul(c,.5),mul(c,.8))}box(B,T.x-2.6,T.x+2.6,g+H-2,g+H+3,z0,z1,c,mul(c,.7))},'lack',1.5);
   SPIEL.teil(R,B=>{quad(B,[x0,g+.9,z1],[x1,g+.9,z1],[x1,g+.9,z0],[x0,g+.9,z0],wa(c,.5));quad(B,[T.x-2,g+1.2,z1],[T.x+2,g+1.2,z1],[T.x+2,g+1.2,z0],[T.x-2,g+1.2,z0],wa(w,.95));const k=wa(w,.7),bx=T.hi+T.r*3,L=(a,b,d)=>{const s=.5,[p,q]=[a,b];quad(B,[p[0],p[1]-s,p[2]-d],[q[0],q[1]-s,q[2]-d],[q[0],q[1]+s,q[2]+d],[p[0],p[1]+s,p[2]+d],k)};
    for(let i=0;i<=10;i++){const z=z0+(z1-z0)*i/10;L([T.x,g+H,z],[bx,g+18,z],.8);L([bx,g+18,z],[bx,g,z],.8)}for(let i=0;i<=4;i++){const u=i/4,x=T.x+(bx-T.x)*u,y=g+H-(H-18)*u;quad(B,[x-.5,y,z0],[x+.5,y,z0],[x+.5,y,z1],[x-.5,y,z1],k);for(const z of[z0,z1])quad(B,[x-.5,g,z],[x+.5,g,z],[x+.5,y,z],[x-.5,y,z],k)}for(const h of[6,12])quad(B,[bx,g+h-.5,z0],[bx,g+h+.5,z0],[bx,g+h+.5,z1],[bx,g+h-.5,z1],k)},'klar')}
  const m=SPIEL.mitte();SPIEL.teil(R,B=>{ring(B,m.x,m.y,50,53,colL('#ffffff'),.6,44);ring(B,m.x,m.y,0,5,colL('#ffffff'),.6,14)},'klar');
  const g=colL(G),d=colL(GD),h=colL(GH),v=colL(B1);R.ball=SPIEL.teil(R,B=>{SPIEL.kugel(B,K,9.5,(a,b)=>Math.abs(a-.5)<.11||Math.abs((b*2)%1-.5)<.09?v:a<.28?h:a>.7?d:g,20,11);prism(B,0,0,8.5,12.5,2.6,2,6,h,h)},'lack',1.5);
  R.hof=SPIEL.teil(R,B=>{for(let i=0;i<30;i++){const a=i/30*TAU,b=(i+1)/30*TAU,p=(t,r)=>[Math.cos(t)*r,0,Math.sin(t)*r];quad(B,p(b,20),p(a,20),p(a,15.5),p(b,15.5),wa(g,.95));quad(B,p(b,15.5),p(a,15.5),p(a,0),p(b,0),wa(g,.22))}},'klar')}
 function lebt3(R,V){const b=V.ba;if(!b||!R.ball)return;const p=b.tr>=0?V.P[b.tr]:null,g=p&&typeof p.z==='number'?p.z:K3D.hAt(b.x,b.y),o=R.ball,x=b.x,z=b.y*YS;o.position.set(x,g+9.6+b.h,z);
  if(R.bx!==undefined){const dx=x-R.bx,dz=z-R.bz,l=Math.hypot(dx,dz);if(l>.05&&l<40){const Q=R.K.T.Quaternion;if(Q&&o.quaternion){const V3=R.K.T.Vector3;o.quaternion.premultiply(new Q().setFromAxisAngle(new V3(dz/l,0,-dx/l),l/9.5))}else o.rotation.y+=l*.1}}R.bx=x;R.bz=z;
  const u=1+.14*Math.sin(tick*.14);R.hof.visible=!p&&!b.im;R.hof.position.set(x,K3D.hAt(b.x,b.y)+1.1,z);R.hof.scale.set(u,1,u)}
 SPIEL.neu('ball',{init:V=>{V.ba=frisch()},takt,immer,sieg,neu:V=>{V.ba=frisch()},bot,hand,wert:q=>traegt(q)?150:0,
  snap:V=>{const b=V.ba;return[r1(b.x),r1(b.y),r1(b.h),b.tr,b.im]},lies:(V,a)=>{V.ba=Object.assign(V.ba||frisch(),{x:a[0],y:a[1],h:a[2],tr:a[3],im:a[4]})},
  boden,steht,kopf,hud,punkte,netz,lebt:lebt3,schluss:'DAS ENTSCHEIDENDE TOR!',meldung:V=>['TOR!','TEAM '+TNM[V.pa.w]+' TRIFFT  '+V.score[0]+' : '+V.score[1]]});
 return{an,traegt,tor,kugel,TH,G}})();
