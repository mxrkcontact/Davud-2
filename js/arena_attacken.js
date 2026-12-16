// Fallen Thrones - 3 gegen 3: ATTACKEN DER HELDEN. Angriff und Spezial, dazu Sprung, Sturm, Bremse und Wurzeln. Zahlen: arena_helden.js (AH), Zielen: arena_steuer.js
// =====================================================================================
// Haengt sich in doStrike, updWP, H3.hero, updWProj, arEnemies und den Schnappschuss ein. Wellen und Duell laufen unveraendert an allem vorbei.
// Alles Sichtbare sind Geschosse mit t='a_...': t,x,y,vx,vy,age,r,col,o stehen schon im Schnappschuss, Gaeste sehen also alles. Schaden laeuft immer ueber hitArena auf alles aus V.M.
// Held: luft = im Sprung (nichts trifft ihn), lu = {x0,y0,z0,x,y,z,t,T,h,f}, stu = laufender Sturm, langs = Bilder gebremst, fest = Bilder festgewurzelt, wi = Bilder im Klingenwirbel
const AA=(()=>{
 const YS=1.25,E=.55,TAU=Math.PI*2,A={},S={};                       // A/S: Angriff und Spezial je Held
 const an=()=>!!(Wv&&Wv.arena),lebt=m=>m&&m.act!=='die'&&!m.down&&!m.gone&&!m.dead&&!m.luft,hz=o=>typeof o.z==='number'?o.z:K3D.hAt(o.x,o.y),evo=AH.evo,wa=p=>AH.W[p.ci];
 // Leben und Schaden kommen im 3 gegen 3 nur noch aus AH
 AT.hpf=ci=>AH.W[ci].hp*AH.LEBEN/(CHARS[ci].hp*1.4);AT.dmf=()=>1;
 const ba=d=>AH.EINS*d/100/REGEL.schaden;                           // Prozent -> Grundschaden fuer hitArena

 // ---------------------------------------------------------- TREFFER
 // d in Prozent. Nach einem Treffer schuetzt das Spiel fuenf Bilder lang; mehrere Splitter oder Federn eines Angriffs sollen aber alle zaehlen
 function tr(p,m,d,o){const t=m.wl||m;if(m.isHero&&m.inv>0&&m.inv<=5&&Wv.frame-(m.trF??-9)<6)m.inv=0;const n=hitArena(p,m,ba(d),Object.assign({st:2,ur:'l',kb:1.4},o));if(n>0&&m.isHero)m.trF=Wv.frame;return n>0||t.isWall?1:0}
 function alle(q,R,fn){let n=0;for(const m of Wv.M.slice())if(lebt(m)&&dist(q,m)<R+MT[m.t].r){fn(m);n++}return n}
 // Konter nach perfektem Ausweichen: die naechste Attacke ist staerker. Einmal je Attacke holen
 function konter(p){if(!(p.kt>0))return 1;p.kt=0;ev({k:'num',x:p.x,y:p.y-60,v:'KONTER!',c:'#7df4ff'});return KF.KON}
 // Nahkampf: Faecher vor dem Helden. Helden hinter einer Mauer sind sicher
 function hieb(p,F,d,o,farbe){const R=F.r*p.st.range,k=konter(p);let n=0;for(const m of Wv.M.slice()){if(!lebt(m))continue;const r=MT[m.t].r,dx=m.x-p.x,dy=(m.y-p.y)*YS,D=Math.hypot(dx,dy);if(D>R+r)continue;const w=Math.atan2(dy,dx)-p.aim;
    if(Math.abs(Math.atan2(Math.sin(w),Math.cos(w)))>F.w&&D>r+8||m.isHero&&D>24&&!STEUER.bahn(p,m))continue;n+=tr(p,m,d,Object.assign({mul:k},o))}
  ev({k:'arc',x:p.x,y:p.y-14,a:p.aim,r:R,w:Math.min(F.w,3.1),c:k>1?'#7df4ff':farbe||'#cfefff'});if(n){p.hitC=true;ev({k:'sfx',s:d>85?'heavy':'hit',w:p.ci,x:r1(p.x+Math.cos(p.aim)*20),y:r1(p.y)})}return n}

 // ---------------------------------------------------------- GESCHOSSE
 // Gerader Schuss: w Weite ab dem Helden, v Tempo, b halbe Breite, d Schaden, o Treffer-Zugaben, durch = geht durch Gegner. Mauern, Felsen und Stufen halten ihn auf (3D: flight in arena_hoehen.js)
 function schuss(p,t,a,w,v,b,d,x){const c=Math.cos(a),s=Math.sin(a),q=Object.assign({t:'a_'+t,x:p.x+c*9,y:p.y+s*9/YS,vx:c*v,vy:s*v/YS,age:0,r:b,col:0,o:p.slot,aid:p.aid,hs:[],n:Math.round((w-9)/v),d,k3:1,z:hz(p),gerade:1,o1:{}},x);Wv.proj.push(q);return q}
 // Etwas auf einer Stelle am Boden
 function stelle(p,t,x,y,r,o){const q=Object.assign({t:'a_'+t,x,y,vx:0,vy:0,age:0,r,col:0,o:p.slot,aid:p.aid,hs:[],k3:0},o);Wv.proj.push(q);return q}
 // Gezielte Stelle: Weite p.zL in Richtung p.aim, immer auf der Karte
 function punkt(p){const L=p.zL||0;return{x:clamp(p.x+Math.cos(p.aim)*L,ARENA.x0,ARENA.x1),y:clamp(p.y+Math.sin(p.aim)*L/YS,ARENA.y0,ARENA.y1)}}
 const FLUG=34,ZUND=14;                                             // Wurf: Bilder in der Luft, dann bis zur Explosion
 function wurf(p,t,x,y,o){if(Wv.v3){for(let i=0;i<8&&K3D.solid(x,y);i++){x+=(p.x-x)*.12;y+=(p.y-y)*.12}}return stelle(p,t,p.x,p.y,o.r,Object.assign({vx:(x-p.x)/FLUG,vy:(y-p.y)/FLUG},o))}
 const fest2=(x,y)=>x<10||y<10||x>arSz().w-10||y>arSz().h-10||APIL.some(([a,b])=>Math.hypot(a-x,b-y)<15);   // 2D-Karte: Rand und Saeulen
 const aus=(q,c,n)=>{q.dead=true;ev({k:'puff',x:r1(q.x),y:r1(q.y-14),c,n:n||7})};
 const wumm=(q,r,c,s)=>{ev({k:'ring',x:r1(q.x),y:r1(q.y),r,c});ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c,n:16});if(s)ev({k:'shake',v:s});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)})};
 // Weiterfliegen und treffen. f(m) = Schaden in Prozent fuer dieses Ziel (sonst q.d)
 function flieg(q,o,c,f){q.x+=q.vx;q.y+=q.vy;const raus=!Wv.v3&&fest2(q.x,q.y);
  if(!raus)for(const m of Wv.M.slice()){if(!lebt(m))continue;const id=m.wl||m;if(q.hs.includes(id)||dist(q,m)>=q.r+MT[m.t].r)continue;q.hs.push(id);const n=tr(o,m,f?f(m):q.d,Object.assign({sx:q.x-q.vx*4,sy:q.y-q.vy*4},q.o1));
    if(n&&q.aid===o.aid)o.hitC=true;if(n)ev({k:'spark',x:r1(m.x),y:r1(m.y-18),c});if(q.nach)q.nach(m,n);if(!q.durch){q.dead=true;return false}}
  if(raus||q.age>=q.n){if(q.ende&&q.ende(raus))return true;aus(q,c);return false}return true}
 const UPD={                                                          // je Geschoss ein Schritt: (q, Besitzer, Alter)
  a_blitz:(q,o)=>{flieg(q,o,'#9fe8ff')},
  a_samen:(q,o,k)=>{if(k<=FLUG){q.x+=q.vx;q.y+=q.vy;if(k===FLUG){q.vx=q.vy=0;ev({k:'dust',x:r1(q.x),y:r1(q.y),d:1})}return}if(k===FLUG+ZUND){const n=alle(q,q.r,m=>tr(o,m,q.d,{kb:3,sx:q.x,sy:q.y,mul:q.mul}));if(n&&q.aid===o.aid)o.hitC=true;wumm(q,q.r,'#b4e04a',2);eis(q.x,q.y,q.r*.6)}if(k>FLUG+ZUND+14)q.dead=true}};
 const eis=(x,y,r)=>{if(Wv.v3)LEBEN.brich(x,y,r)};                    // Eis auf dem Spiegelsee
 const p0=updWProj;updWProj=function(){const V=Wv;if(!V||!V.arena)return p0();const L=V.proj.filter(q=>q.t.startsWith('a_'));p0();if(!L.length)return;const M=V.M;
  for(const q of L){if(q.dead)continue;const o=V.P[q.o];V.M=V.en[q.o]||[];PJ=q;try{if(!o||!UPD[q.t])q.dead=true;else UPD[q.t](q,o,q.age)}finally{PJ=null}}V.M=M;V.proj=V.proj.filter(q=>!q.dead)};

 // ---------------------------------------------------------- SPRUNG UEBER MAUERN
 // Landet nur auf begehbarem, erreichbarem Boden: vom Ziel aus Schritt fuer Schritt zurueck
 function frei(x,y){if(x<ARENA.x0||y<ARENA.y0||x>ARENA.x1||y>ARENA.y1)return false;if(Wv.v3)return!H3.bl(x,y,1e9)&&!H3.objAt(x,y)&&!!H3.nav().reach[K3D.idx(x,y)]&&!LEBEN.offen(x,y);return!fest2(x,y)&&!Wv.cr.some(c=>c.hp>0&&Math.hypot(c.x-x,c.y-y)<21)}
 function landung(p,x,y){for(let i=0;i<=20;i++){const t=i/20,X=x+(p.x-x)*t,Y=y+(p.y-y)*t;if(frei(X,Y))return{x:X,y:Y};if(i<20&&i%2===0)for(const a of[1.57,-1.57,0,3.14]){const u=X+Math.cos(a)*11,v=Y+Math.sin(a)*9;if(frei(u,v))return{x:u,y:v}}}return{x:p.x,y:p.y}}
 // T Bilder, h Hoehe, f(p) bei der Landung
 function sprung(p,x,y,T,h,f){const L=landung(p,x,y);Object.assign(p,{luft:true,lu:{x0:p.x,y0:p.y,z0:hz(p),x:L.x,y:L.y,z:K3D.hAt(L.x,L.y),t:0,T,h,f},dash:0,rush:null,stu:null,mv:null,act:'dash',at:0,dashD:1,kvx:0,kvy:0,stun:0,lh:0});if(Math.abs(L.x-p.x)>2)p.f=L.x>p.x?1:-1;ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-p.f});ev({k:'sfx',s:'dash'})}
 function unterwegs(p,inp){const l=p.lu,t=Math.min(1,++l.t/l.T);for(const k of['flash','inv','cd','dcd','kt','shield'])if(p[k]>0)p[k]--;p.amo=Math.min(STEUER.N,(p.amo??STEUER.N)+1/AH.lade(p));
  if(!p.bot){bufW(p,inp);if(p.buf)p.buf.t=Math.max(p.buf.t,4)}p.act='dash';p.at++;p.kvx=p.kvy=0;p.stun=0;p.lh=l.h*4*t*(1-t);p.x=l.x0+(l.x-l.x0)*t;p.y=l.y0+(l.y-l.y0)*t;p.lx=p.x;p.ly=p.y;if(Wv.v3)p.z=l.z0+(l.z-l.z0)*t+p.lh;
  if(t>=1){p.luft=false;p.lu=null;p.lh=0;p.vz=0;p.act='idle';p.at=0;if(Wv.v3)p.z=K3D.hAt(p.x,p.y);if(p.ai)p.ai.way=null;ev({k:'dust',x:r1(p.x),y:r1(p.y),d:1});ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-1});l.f&&l.f(p)}}
 const h0=H3.hero;H3.hero=function(p,inp){if(p.luft&&p.lu)return unterwegs(p,inp);return h0(p,inp)};
 const e0=arEnemies;arEnemies=function(){e0();if(Wv.P.some(p=>p&&p.luft))Wv.en=Wv.en.map(L=>L.filter(m=>!m.luft))};
 const a0=hitArena;hitArena=function(p,m,b,o){return m&&m.luft?0:a0(p,m,b,o)};const u0=hurtP;hurtP=function(p,d,s){if(!an()||!p)return u0(p,d,s);if(p.luft)return;const h=p.hp;u0(p,d,s);if(p.hp<h-.5)p.flash=10};   // Getroffene blitzen laenger auf
 const weg=p=>{p.luft=false;p.lu=p.stu=null;p.lh=p.langs=p.fest=p.wi=p.schr=0};const r0=arRespawn;arRespawn=function(p){weg(p);r0(p)};const k0=arKO;arKO=function(v,k){weg(v);k0(v,k)};

 // ---------------------------------------------------------- STURM: geradeaus, Mauern blocken. o = {w Breite, d Schaden, o1 Zugaben, je(m) nach Treffern, schritt(p), ende(p), schild}
 function sturm(p,R,step,o){p.rush={t:Math.ceil(R/step),a:p.aim,hs:[],dmg:0,kb:0,step,w:-999,ur:'s1'};p.stu=Object.assign({hs:[],x:p.x,y:p.y},o);p.mv=null;p.act='dash';p.at=0;p.dashD=1;ev({k:'sfx',s:'dash'})}
 function stuermt(p){const s=p.stu,q=p.rush;if(!s)return;const a=q?q.a:p.aim;p.aim=a;
  if(!Wv.v3&&q&&fest2(p.x+Math.cos(a)*9,p.y+Math.sin(a)*7))q.t=0;
  for(const m of Wv.M.slice()){const id=m.wl||m;if(!lebt(m)||s.hs.includes(id)||dist(p,m)>s.w+MT[m.t].r)continue;s.hs.push(id);if(tr(p,m,s.d,Object.assign({ur:'s1',sx:p.x-Math.cos(a)*12,sy:p.y-Math.sin(a)*10},s.o1))&&s.je)s.je(m)}
  if(s.schild)for(const g of Wv.proj){if(g.dead||!(g.gerade||g.t==='zbolt'||g.t==='arrow')||!Wv.P[g.o]||arFriend(p,Wv.P[g.o]))continue;const dx=g.x-p.x,dy=(g.y-p.y)*YS,D=Math.hypot(dx,dy);if(D<34&&(D<9||Math.cos(Math.atan2(dy,dx)-a)>.1)){g.dead=true;ev({k:'spark',x:r1(g.x),y:r1(g.y-18),c:'#ffffff'});ev({k:'sfx',s:'block'})}}
  if(s.schritt)s.schritt(p);if(!p.rush){p.stu=null;if(s.ende)s.ende(p)}}

 // ---------------------------------------------------------- HELD: je Schritt
 const w0=updWP;updWP=function(p,inp){if(!an()||p.down||p.gone)return w0(p,inp);if(p.luft&&p.lu)return unterwegs(p,inp);
  if(p.fest>0){p.fest--;inp=Object.assign({},inp,{ax:0,ay:0,dash:false,rp:false,lp:false,up:false,dp:false});if(p.buf&&p.buf.k==='dash')p.buf=null;p.dash=0}
  const st=p.st,q=(p.langs>0?.55:1),inv=p.inv,eig=!!p.stu,a=st.spd,b=st.spd=a*q;if(p.langs>0)p.langs--;p.spin=0;
  try{w0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/q}
  if(p.down||p.gone)return;if(eig){if(p.inv===2)p.inv=Math.max(0,Math.min(2,inv-1));stuermt(p)}   // Stuermen macht nicht unverwundbar
  if(p.wi>0)p.spin=--p.wi};

 // ---------------------------------------------------------- AUSLOESEN
 // Ohne Hand am Ziel: im Moment des Schlags noch einmal auf das gewaehlte Ziel richten
 function nach(p,k){if(p.zH)return;const m=p.zM;if(!lebt(m)||!STEUER.sieht(p,m))return;p.aim=Math.atan2((m.y-p.y)*YS,m.x-p.x);p.zL=Math.min(dist(p,m),AH.form(p,k).r||0)}
 const d0=doStrike;doStrike=function(p,kind){const f=an()&&(kind==='special'?S:kind==='ult'?null:A);if(!f||!f[p.ci])return d0(p,kind);nach(p,kind==='special'?'special':'light');f[p.ci](p,AH.form(p,kind==='special'?'special':'light'),wa(p))};
 // Spezialattacken holen kuerzer aus als in den Wellen
 const g0=getMove;getMove=function(ci,k){const m=g0(ci,k);if(scene==='arena'&&an()&&k==='special'&&S[ci]){m.s=Math.min(m.s,9);m.a=Math.min(m.a,5);m.r=Math.min(m.r,10)}return m};

 // ---------------------------------------------------------- DIE HELDEN
 A[8]=(p,F,w)=>{schuss(p,'blitz',p.aim,F.r,6.6,F.b,w.d,{o1:{mul:konter(p)}});ev({k:'sfx',s:'zap'})};
 A[9]=(p,F,w)=>{const z=punkt(p);wurf(p,'samen',z.x,z.y,{r:F.k,d:w.d,mul:konter(p)});ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};

 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&Wv.P.some(p=>p&&(p.luft||p.langs>0||p.fest>0)))o.aa=Wv.P.map(p=>p?[p.luft?1:0,r1(p.lh||0),p.langs|0,p.fest|0]:0);return s0(o)};
 const l0=applyArenaSnap;applyArenaSnap=function(d){l0(d);if(!an())return;Wv.P.forEach((p,i)=>{const a=d.aa&&d.aa[i];if(p){p.luft=!!(a&&a[0]);p.lh=a?a[1]:0;p.langs=a?a[2]:0;p.fest=a?a[3]:0}})};

 // ---------------------------------------------------------- BILD: boden flach, hoch stehend
 const feind=q=>{const me=Wv.P[mySlot()],o=Wv.P[q.o];return!me||!o||!arFriend(me,o)};
 const oval=(x,y,r,f,s,a,lw)=>{ctx.save();ctx.globalAlpha=clamp(a,0,1);ctx.beginPath();ctx.ellipse(x,y,Math.max(0,r),Math.max(0,r*E),0,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw||1.5;ctx.stroke()}ctx.restore()};
 // Warnkreis: rot fuer Gegner, hell fuer das eigene Team; die Scheibe waechst bis zum Einschlag
 const warn=(x,y,r,u,q)=>{const c=feind(q)?'#ff4050':'#7fd0ff';oval(x,y,r,c,c,.16,1);oval(x,y,r*clamp(u,0,1),c,null,.26);oval(x,y,r,null,c,.9,1.6)};
 const drehe=(q,h,f)=>{ctx.save();ctx.translate(q.x,q.y-h);ctx.rotate(Math.atan2(q.vy,q.vx));f(ctx);ctx.restore()};
 const bogen=k=>14*(1-k/FLUG)+70*4*(k/FLUG)*(1-k/FLUG);
 const ziel=(q,k)=>[q.x+q.vx*(FLUG-k),q.y+q.vy*(FLUG-k)];
 // Je Geschoss: b Boden, h stehend, B Platz am Boden (Radius), H Platz stehend [links,rechts,oben,unten] fuer 3D
 const BILD={
  a_blitz:{B:0,H:[34,34,40,10],h:q=>{hdGlow(q.x,q.y-18,15,'120,210,255',.55,1);drehe(q,18,c=>{for(const[w,f]of[[6.5,OUT],[4.4,'#5fc4ff'],[2,'#ffffff']]){c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(9,0);for(let i=1;i<5;i++)c.lineTo(9-i*8,(i%2?4.5:-4.5)*Math.cos(tick*.9+i));c.stroke()}});circ(ctx,q.x,q.y-18,3.4,'#ffffff')}},
  a_samen:{B:q=>q.age<FLUG?0:q.r*1.2,H:[26,26,104,10],
   b:(q,k)=>{if(k<FLUG)return;if(k<FLUG+ZUND)warn(q.x,q.y,q.r,(k-FLUG)/ZUND,q);else{const f=1-(k-FLUG-ZUND)/14;oval(q.x,q.y,q.r*(1.15-.15*f),'#5a8a1c','#e4ff8a',.6*f,2.5)}},
   h:(q,k)=>{if(k<FLUG){const h=bogen(k);oval(q.x,q.y,5,'#000',null,.3);same(q.x,q.y-h,5.5,k*.35)}else if(k<FLUG+ZUND)same(q.x,q.y-6,6+Math.sin(k*1.4)*1.1,0);else for(let i=0;i<8;i++){const f=(k-FLUG-ZUND)/14,a=i*TAU/8+.3,r=f*26;poly(ctx,[{x:q.x+Math.cos(a)*r-3,y:q.y-8-Math.sin(f*3)*16+Math.sin(a)*r*.5},{x:q.x+Math.cos(a)*(r+5),y:q.y-12-Math.sin(f*3)*16+Math.sin(a)*r*.5},{x:q.x+Math.cos(a)*r+3,y:q.y-5-Math.sin(f*3)*16+Math.sin(a)*r*.5}],i%2?'#7ac23a':'#d4f07a')}}}};
 function same(x,y,r,a){circ(ctx,x,y,r+1.3,OUT);circ(ctx,x,y,r,'#7a5a24');circ(ctx,x-r*.3,y-r*.3,r*.42,'#b48a40');ctx.save();ctx.translate(x,y);ctx.rotate(a);poly(ctx,[{x:0,y:-r},{x:5,y:-r-7},{x:8,y:-r-2}],'#8ad43a');poly(ctx,[{x:0,y:-r},{x:-5,y:-r-6},{x:-7,y:-r-1}],'#5aa02a');ctx.restore()}
 // Geworfenes zeigt schon im Flug, wo es einschlaegt
 const WURF=new Set(['a_samen']);
 const ist=q=>q.t.startsWith('a_'),zv=(v,q)=>typeof v==='function'?v(q):v;
 function boden(q){const b=BILD[q.t];if(b&&b.b)b.b(q,q.age)}
 function hoch(q){const b=BILD[q.t];if(b&&b.h)b.h(q,q.age)}
 const einschlag=q=>{if(!WURF.has(q.t)||q.age>=FLUG)return null;const[x,y]=ziel(q,q.age);return{x,y,f:()=>warn(x,y,q.r,q.age/FLUG*.6,q)}};
 const box=q=>{const b=BILD[q.t];return b?{f:zv(b.B,q)||0,h:zv(b.H,q)||null}:{f:0,h:null}};
 const b0=drawArenaBG;drawArenaBG=function(){b0();if(A3D.on)return;for(const q of Wv.proj)if(ist(q)){const e=einschlag(q);if(e)withP(e.x,e.y,e.f);withP(q.x,q.y,()=>boden(q))}};
 const z0=drawWProj;drawWProj=function(q){if(ist(q))return hoch(q);return z0(q)};
 // Am Helden: Hoehe im Sprung (2D), Bremse und Wurzeln
 const zeichen=p=>!p.down&&(p.langs>0||p.fest>0);
 function amBoden(p){if(p.langs>0)oval(p.x,p.y+1,17,'#3a6a9a','#a8e0ff',.45+.1*Math.sin(tick*.2),2)}
 function amHeld(p){if(p.fest>0)drawRoots(p.x,p.y+3,Math.min(1,p.fest/8));if(p.langs>0)for(let i=0;i<3;i++){const u=(tick*.03+i/3)%1;ctx.globalAlpha=1-u;circ(ctx,p.x+(i-1)*9,p.y-4-u*10,1.8,'#c8f0ff')}ctx.globalAlpha=1}
 const v0=drawWPlayer;drawWPlayer=function(p){if(A3D.on||!an())return v0(p);if(p.luft&&p.lh>0){oval(p.x,p.y,11,'#000',null,.3);ctx.save();ctx.translate(0,-p.lh);try{v0(p)}finally{ctx.restore()}return}const j=zeichen(p);if(j)amBoden(p);v0(p);if(j)amHeld(p)};
 return{A,S,nach,UPD,BILD,WURF,FLUG,ZUND,ba,tr,alle,hieb,schuss,stelle,punkt,wurf,flieg,aus,wumm,eis,sprung,landung,frei,sturm,konter,boden,hoch,box,ist,einschlag,zeichen,amBoden,amHeld,oval,warn,drehe,bogen,feind}})();
