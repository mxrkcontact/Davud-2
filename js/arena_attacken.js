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
 function tr(p,m,d,o){const t=m.wl||m;if(m.isHero&&m.inv>0&&m.inv<=5&&Wv.frame-(m.trF??-9)<6)m.inv=0;const n=hitArena(p,m,ba(d)*(t.isWall?AH.MAUER:1),Object.assign({st:2,ur:'l',kb:1.4},o));if(n>0&&m.isHero)m.trF=Wv.frame;return n>0||t.isWall?1:0}
 // M festhalten: tr() kann Wv.M austauschen. Die Liste selbst aendert waehrend eines Treffers niemand, eine Kopie braucht es darum nicht
 function alle(q,R,fn){let n=0;const M=Wv.M,l=M.length;for(let i=0;i<l;i++){const m=M[i];if(lebt(m)&&dist(q,m)<R+MT[m.t].r){fn(m);n++}}return n}
 // Konter nach perfektem Ausweichen: die naechste Attacke ist staerker. Einmal je Attacke holen
 function konter(p){if(!(p.kt>0))return 1;p.kt=0;ev({k:'num',x:p.x,y:p.y-60,v:'KONTER!',c:'#7df4ff'});return KF.KON}
 // Nahkampf: Faecher vor dem Helden. Helden hinter einer Mauer sind sicher
 function hieb(p,F,d,o,farbe){const R=F.r*p.st.range,k=konter(p),M=Wv.M,l=M.length;let n=0;for(let i=0;i<l;i++){const m=M[i];if(!lebt(m))continue;const r=MT[m.t].r,dx=m.x-p.x,dy=(m.y-p.y)*YS,D=Math.hypot(dx,dy);if(D>R+r)continue;const w=Math.atan2(dy,dx)-p.aim;
    if(Math.abs(Math.atan2(Math.sin(w),Math.cos(w)))>F.w&&D>r+8||m.isHero&&D>24&&!STEUER.bahn(p,m))continue;n+=tr(p,m,d,Object.assign({mul:k},o))}
  ev({k:'arc',x:p.x,y:p.y-14,a:p.aim,r:R,w:Math.min(F.w,3.1),c:k>1?'#7df4ff':farbe||'#cfefff'});if(n){p.hitC=true;ev({k:'sfx',s:d>85?'heavy':'hit',w:p.ci,x:r1(p.x+Math.cos(p.aim)*20),y:r1(p.y)})}return n}

 // ---------------------------------------------------------- GESCHOSSE
 // Gerader Schuss: w Weite ab dem Helden, v Tempo, b halbe Breite, d Schaden, o Treffer-Zugaben, durch = geht durch Gegner. Mauern, Felsen und Stufen halten ihn auf (3D: flight in arena_hoehen.js)
 function schuss(p,t,a,w,v,b,d,x){const c=Math.cos(a),s=Math.sin(a),q=Object.assign({t:'a_'+t,x:p.x+c*9,y:p.y+s*9/YS,vx:c*v,vy:s*v/YS,age:0,r:b,col:0,o:p.slot,aid:p.aid,hs:[],n:Math.round((w-9)/v),d,k3:1,z:hz(p),gerade:1,o1:{}},x);Wv.proj.push(q);return q}
 // Etwas auf einer Stelle am Boden
 function stelle(p,t,x,y,r,o){const q=Object.assign({t:'a_'+t,x,y,vx:0,vy:0,age:0,r,col:0,o:p.slot,aid:p.aid,hs:[],k3:0},o);Wv.proj.push(q);return q}
 // Gezielte Stelle: Weite p.zL in Richtung p.aim, immer auf der Karte
 function punkt(p){const L=p.zL||0;return{x:clamp(p.x+Math.cos(p.aim)*L,ARENA.x0,ARENA.x1),y:clamp(p.y+Math.sin(p.aim)*L/YS,ARENA.y0,ARENA.y1)}}
 const{FLUG,ZUND}=AH;
 function wurf(p,t,x,y,o){if(Wv.v3){for(let i=0;i<8&&K3D.solid(x,y);i++){x+=(p.x-x)*.12;y+=(p.y-y)*.12}}return stelle(p,t,p.x,p.y,o.r,Object.assign({vx:(x-p.x)/FLUG,vy:(y-p.y)/FLUG},o))}
 const fest2=(x,y)=>x<10||y<10||x>arSz().w-10||y>arSz().h-10||APIL.some(([a,b])=>Math.hypot(a-x,b-y)<15);   // 2D-Karte: Rand und Saeulen
 const aus=(q,c,n)=>{q.dead=true;ev({k:'puff',x:r1(q.x),y:r1(q.y-14),c,n:n||7})};
 const wumm=(q,r,c,s)=>{ev({k:'ring',x:r1(q.x),y:r1(q.y),r,c});ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c,n:16});if(s)ev({k:'shake',v:s});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)})};
 // Weiterfliegen und treffen. f(m) = Schaden in Prozent fuer dieses Ziel (sonst q.d)
 function flieg(q,o,c,f){q.x+=q.vx;q.y+=q.vy;const raus=!Wv.v3&&fest2(q.x,q.y);
  if(!raus)for(let i=0,M=Wv.M,l=M.length;i<l;i++){const m=M[i];if(!lebt(m))continue;const id=m.wl||m;if(q.hs.includes(id)||dist(q,m)>=q.r+MT[m.t].r||zu(q,m))continue;q.hs.push(id);const n=tr(o,m,f?f(m):q.d,Object.assign({sx:q.x-q.vx*4,sy:q.y-q.vy*4},q.o1));
    if(n&&q.aid===o.aid)o.hitC=true;if(n)ev({k:'spark',x:r1(m.x),y:r1(m.y-18),c});if(q.nach)q.nach(m,n);if(!q.durch){q.dead=true;return false}}
  if(raus||q.age>=q.n){if(q.ende&&q.ende(raus))return true;aus(q,c);return false}return true}
 const UPD={                                                          // je Geschoss ein Schritt: (q, Besitzer, Alter)
  a_blitz:(q,o)=>{flieg(q,o,'#9fe8ff')},a_splitter:(q,o)=>{flieg(q,o,'#ff5068')},a_feder:(q,o)=>{flieg(q,o,'#fff2b0')},
  a_speer:(q,o)=>{flieg(q,o,'#cfeeff',()=>q.d*(q.nah+(1-q.nah)*Math.min(1,q.age/q.n)))},   // weiter weg staerker
  a_frost:(q,o)=>{flieg(q,o,'#bfe8ff')},
  a_sichel:(q,o,k)=>{if(!q.zu){if(k>=q.n||wand(q)){q.zu=1;q.hs=[]}}                                // hin und zurueck, trifft je Weg einmal
   if(q.zu){const dx=o.x-q.x,dy=(o.y-q.y)*YS,L=Math.hypot(dx,dy);if(o.down||L<14||k>220){q.dead=true;return}q.vx=dx/L*4.4;q.vy=dy/L*4.4/YS}q.n=999;flieg(q,o,'#bff4ff');if(!q.zu)q.n=q.n0},
  a_knochen:(q,o,k)=>{if(k<=FLUG){q.x+=q.vx;q.y+=q.vy;if(k<FLUG)return;q.vx=q.vy=0;const n=alle(q,q.r,m=>tr(o,m,q.d,{kb:2,sx:q.x,sy:q.y,mul:q.mul}));if(n&&q.aid===o.aid)o.hitC=true;wumm(q,q.r,'#c8e8b0',1);eis(q.x,q.y,q.r*.5);stelle(o,'gift',q.x,q.y,q.r,{})}if(k>FLUG+10)q.dead=true},
  a_gift:(q,o,k)=>{if(k%34===0)alle(q,q.r-4,m=>{if(m.isHero||m.isComp)tr(o,m,6,{st:0,kb:0,dt:true,sx:q.x,sy:q.y,col:'#7dff7a'})});if(k>112)q.dead=true},
  a_riss:(q,o,k)=>{if(k>q.n||wand(q)){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;alle(q,q.r,m=>{const id=m.wl||m;if(q.hs.includes(id)||zu(q,m))return;q.hs.push(id);if(tr(o,m,q.d,{kb:2,ur:'s1',sx:q.x-q.vx*4,sy:q.y-q.vy*4})&&m.isHero)m.langs=Math.max(m.langs||0,q.la)});
   if(k%6===0){stelle(o,'spalt',q.x,q.y,q.r,{nb:q.nb});eis(q.x,q.y,q.r*.5);ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});if(k%12===0)ev({k:'shake',v:2})}},
  a_spalt:(q,o,k)=>{if(q.nb&&k===34){alle(q,q.r,m=>{if(zu(q,m)||m.isHero&&Wv.frame-(m.nbF??-99)<40)return;m.nbF=Wv.frame;tr(o,m,55,{kb:2,ur:'s1',sx:q.x,sy:q.y})});ev({k:'puff',x:r1(q.x),y:r1(q.y-6),c:'#c8a070',n:8})}if(k>(q.nb?58:40))q.dead=true},
  a_wirbel:(q,o,k)=>{if(o.down||!(o.wi>0)){q.dead=true;return}q.x=o.x;q.y=o.y;if(k%18===0){const n=alle(q,q.r,m=>{if(!zu(q,m)&&tr(o,m,AH.form(o,'special').w||22,{kb:1,ur:'s1',dt:true,st:1})&&m.isHero&&evo(o,1)){o.hp=Math.min(o.maxhp,o.hp+o.maxhp*.035);ev({k:'heal',x:r1(o.x),y:r1(o.y-30),c:'#ff6070'})}});ev({k:'sfx',s:n?'hit':'swing',w:2,x:r1(q.x),y:r1(q.y)})}},
  a_kugel:(q,o)=>{const t=q.z2;if(t){if(!lebt(t)||q.age>q.n){aus(q,'#9fe8ff');return}const dx=t.x-q.x,dy=(t.y-q.y)*YS,L=Math.hypot(dx,dy)||1;q.vx=dx/L*4.2;q.vy=dy/L*4.2/YS}flieg(q,o,'#9fe8ff')},
  a_siegel:(q,o,k)=>{const licht=(d,h)=>{alle(q,q.r,m=>tr(o,m,d,{kb:1,ur:'s1',sx:q.x,sy:q.y}));for(const f of Wv.P)if(f&&!f.down&&!f.gone&&(f===o||arFriend(o,f))&&dist(q,f)<q.r+9&&f.hp<f.maxhp){f.hp=Math.min(f.maxhp,f.hp+f.maxhp*h);ev({k:'heal',x:r1(f.x),y:r1(f.y-30),c:'#7dff9a'})}ev({k:'ring',x:r1(q.x),y:r1(q.y),r:q.r,c:'#fff2b0'});ev({k:'sfx',s:'magic'})};
   if(k===22)licht(q.d,.18);else if(k===56&&q.e===0)licht(q.d*.5,.09);else if(k>22&&k<=142&&k%30===22&&q.e===1)alle(q,q.r,m=>tr(o,m,11,{st:0,kb:0,dt:true,ur:'s1',sx:q.x,sy:q.y}));if(k>(q.e===0?72:q.e===1?150:44))q.dead=true},
  a_wurz:(q,o,k)=>{if(k===20){alle(q,q.r,m=>{if(tr(o,m,q.d,{kb:0,ur:'s1',sx:q.x,sy:q.y})&&m.isHero){m.fest=Math.max(m.fest||0,q.la);m.dash=0}});wumm(q,q.r,'#7a5a30',2);eis(q.x,q.y,q.r*.6)}if(k>20+q.la)q.dead=true},
  a_wind:(q,o)=>{if(!flieg(q,o,'#bff4ff'))return;for(const m of Wv.M)if(m.isHero&&lebt(m)&&!(m.inv>5)&&dist(q,m)<q.r+9&&!zu(q,m)){m.kvx=q.vx;m.kvy=q.vy;if(m.rush)m.rush.t=0}if(q.age%6===0)ev({k:'dust',x:r1(q.x),y:r1(q.y),d:q.vx>0?-1:1})},
  a_samen:(q,o,k)=>{if(k<=FLUG){q.x+=q.vx;q.y+=q.vy;if(k===FLUG){q.vx=q.vy=0;ev({k:'dust',x:r1(q.x),y:r1(q.y),d:1})}return}if(k===FLUG+ZUND){const n=alle(q,q.r,m=>tr(o,m,q.d,{kb:3,sx:q.x,sy:q.y,mul:q.mul}));if(n&&q.aid===o.aid)o.hitC=true;wumm(q,q.r,'#b4e04a',2);eis(q.x,q.y,q.r*.6)}if(k>FLUG+ZUND+14)q.dead=true}};
 // Eigene Wandpruefung fuer alles, was am Hindernis umkehrt oder endet, statt zu zerplatzen
 const wand=q=>{const v=Math.max(2,13/(Math.hypot(q.vx,q.vy*YS)||1)),x=q.x+q.vx*v,y=q.y+q.vy*v;return Wv.v3?!H3.los(q.x,q.y,K3D.hAt(q.x,q.y),x,y):fest2(q.x+q.vx,q.y+q.vy)};   // schaut mindestens 13 Punkte voraus, sonst liegt bei langsamen Schuessen kein Pruefpunkt in der Mauer
 // Breite Attacken reichen nicht durch Mauern: Helden dahinter sind sicher
 const zu=(q,m)=>m.isHero&&!STEUER.bahn(q,m);
 const eis=(x,y,r)=>{if(Wv.v3)LEBEN.brich(x,y,r)};                    // Eis auf dem Spiegelsee
 const p0=updWProj;updWProj=function(){const V=Wv;if(!V||!V.arena)return p0();let da=false;for(const q of V.proj)if(q.t.startsWith('a_')){da=true;break}if(!da)return p0();const L=V.proj.filter(q=>q.t.startsWith('a_'));p0();const M=V.M;
  for(const q of L){if(q.dead)continue;const o=V.P[q.o];V.M=V.en[q.o]||[];PJ=q;try{if(!o||!UPD[q.t])q.dead=true;else UPD[q.t](q,o,q.age)}finally{PJ=null}}V.M=M;V.proj=V.proj.filter(q=>!q.dead)};

 // ---------------------------------------------------------- SPRUNG UEBER MAUERN
 // Landet nur auf begehbarem, erreichbarem Boden: vom Ziel aus Schritt fuer Schritt zurueck
 function frei(x,y){if(x<ARENA.x0||y<ARENA.y0||x>ARENA.x1||y>ARENA.y1)return false;if(Wv.v3)return!H3.bl(x,y,1e9)&&!H3.objAt(x,y)&&!!H3.nav().reach[K3D.idx(x,y)]&&!LEBEN.offen(x,y);return!fest2(x,y)&&!Wv.cr.some(c=>c.hp>0&&Math.hypot(c.x-x,c.y-y)<21)}
 function landung(p,x,y){for(let i=0;i<=20;i++){const t=i/20,X=x+(p.x-x)*t,Y=y+(p.y-y)*t;if(frei(X,Y))return{x:X,y:Y};if(i<20&&i%2===0)for(const a of[1.57,-1.57,0,3.14]){const u=X+Math.cos(a)*11,v=Y+Math.sin(a)*9;if(frei(u,v))return{x:u,y:v}}}return{x:p.x,y:p.y}}
 // T Bilder, h Hoehe, f(p) bei der Landung
 function sprung(p,x,y,T,h,f){const L=landung(p,x,y);Object.assign(p,{luft:true,lu:{x0:p.x,y0:p.y,z0:hz(p),x:L.x,y:L.y,z:K3D.hAt(L.x,L.y),t:0,T,h,f},dash:0,rush:null,stu:null,mv:null,act:'dash',at:0,dashD:1,kvx:0,kvy:0,stun:0,lh:0});if(Math.abs(L.x-p.x)>2)p.f=L.x>p.x?1:-1;ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-p.f});ev({k:'sfx',s:'dash'})}
 function unterwegs(p,inp){const l=p.lu,t=Math.min(1,++l.t/l.T);for(const k of['flash','inv','cd','dcd','kt','shield'])if(p[k]>0)p[k]--;p.amo=Math.min(STEUER.N,(p.amo??STEUER.N)+STEUER.nachladen(p));
  if(!p.bot){bufW(p,inp);if(p.buf)p.buf.t=Math.max(p.buf.t,4)}p.act='dash';p.at++;p.kvx=p.kvy=0;p.stun=0;p.lh=l.h*4*t*(1-t);p.x=l.x0+(l.x-l.x0)*t;p.y=l.y0+(l.y-l.y0)*t;p.lx=p.x;p.ly=p.y;if(Wv.v3)p.z=l.z0+(l.z-l.z0)*t+p.lh;
  if(t>=1){p.luft=false;p.lu=null;p.lh=0;p.vz=0;p.act='idle';p.at=0;if(Wv.v3)p.z=K3D.hAt(p.x,p.y);if(p.ai)p.ai.way=null;ev({k:'dust',x:r1(p.x),y:r1(p.y),d:1});ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-1});l.f&&l.f(p)}}
 const h0=H3.hero;H3.hero=function(p,inp){if(p.luft&&p.lu)return unterwegs(p,inp);return h0(p,inp)};
 const e0=arEnemies;arEnemies=function(){e0();if(Wv.P.some(p=>p&&p.luft))for(const L of Wv.en){let n=0;for(let i=0;i<L.length;i++)if(!L[i].luft)L[n++]=L[i];L.length=n}};   // die Listen sind in diesem Schritt neu gebaut, darum gleich darin streichen
 const a0=hitArena;hitArena=function(p,m,b,o){return m&&m.luft?0:a0(p,m,b,o)};const u0=hurtP;hurtP=function(p,d,s){if(!an()||!p)return u0(p,d,s);if(p.luft)return;const h=p.hp;u0(p,d,s);if(p.hp<h-.5)p.flash=10};   // Getroffene blitzen laenger auf
 // Brakk und Ogruk (Passiv): nichts bringt sie waehrend einer Attacke ins Taumeln
 const t0=taumel;taumel=function(m,n){return an()&&m&&(m.ci===1||m.ci===11)&&isAtk(m)?false:t0(m,n)};
 const weg=p=>{p.luft=false;p.lu=p.stu=null;p.lh=p.langs=p.fest=p.wi=p.stich=0;p.gf=null};const r0=arRespawn;arRespawn=function(p){weg(p);r0(p)};const k0=arKO;arKO=function(v,k){weg(v);k0(v,k)};

 // ---------------------------------------------------------- STURM: geradeaus, Mauern blocken. o = {w Breite, d Schaden, o1 Zugaben, je(m) nach Treffern, schritt(p), ende(p), schild}
 function sturm(p,R,step,o){p.rush={t:Math.ceil(R/step),a:p.aim,hs:[],dmg:0,kb:0,step,w:-999,ur:'s1'};p.stu=Object.assign({hs:[],x:p.x,y:p.y},o);p.mv=null;p.act='dash';p.at=0;p.dashD=1;ev({k:'sfx',s:'dash'})}
 function stuermt(p){const s=p.stu,q=p.rush;if(!s)return;const a=q?q.a:p.aim;p.aim=a;
  if(!Wv.v3&&q&&fest2(p.x+Math.cos(a)*9,p.y+Math.sin(a)*7))q.t=0;
  if(s.d)for(const m of Wv.M.slice()){const id=m.wl||m;if(!lebt(m)||s.hs.includes(id)||dist(p,m)>s.w+MT[m.t].r||zu(p,m))continue;s.hs.push(id);if(tr(p,m,s.d,Object.assign({ur:'s1',sx:p.x-Math.cos(a)*12,sy:p.y-Math.sin(a)*10},s.o1))&&s.je)s.je(m)}
  if(s.schild)for(const g of Wv.proj){if(g.dead||!(g.gerade||g.t==='zbolt'||g.t==='arrow')||!Wv.P[g.o]||arFriend(p,Wv.P[g.o]))continue;const dx=g.x-p.x,dy=(g.y-p.y)*YS,D=Math.hypot(dx,dy);if(D<34&&(D<9||Math.cos(Math.atan2(dy,dx)-a)>.1)){g.dead=true;ev({k:'spark',x:r1(g.x),y:r1(g.y-18),c:'#ffffff'});ev({k:'sfx',s:'block'})}}
  if(s.schritt)s.schritt(p);if(!p.rush){p.stu=null;if(s.ende)s.ende(p)}}

 // ---------------------------------------------------------- HELD: je Schritt
 const w0=updWP;updWP=function(p,inp){if(!an()||p.down||p.gone)return w0(p,inp);if(p.luft&&p.lu)return unterwegs(p,inp);
  if(p.fest>0){p.fest--;inp=Object.assign({},inp,{ax:0,ay:0,dash:false,rp:false,lp:false,up:false,dp:false});if(p.buf&&p.buf.k==='dash')p.buf=null;p.dash=0}
  if(p.stich>0&&--p.stich===0&&!(p.stun>0)){Wv.M=Wv.en[p.slot]||[];hieb(p,AH.W[3].a,AH.W[3].d/2,{kb:1.6},'#f0d8ff')}   // Kael: zweiter Stich
  const G=p.gf;if(G&&++G.t%40===0){const o=Wv.P[G.o];if(o)tr(o,p,14,{ur:'s1',st:0,kb:0,dt:true,sx:p.x,sy:p.y});if(!o||--G.n<=0)p.gf=null}if(p.down)return;
  const st=p.st,q=(p.langs>0?.55:1)*(p.wi>0&&evo(p,0)?1.35:1),inv=p.inv,eig=!!p.stu,a=st.spd,b=st.spd=a*q;if(p.langs>0)p.langs--;p.spin=0;
  try{w0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/q}
  if(p.down||p.gone)return;if(eig){if(p.inv===2)p.inv=Math.max(0,Math.min(2,inv-1));stuermt(p)}   // Stuermen macht nicht unverwundbar
  if(p.wi>0)p.spin=--p.wi};

 // ---------------------------------------------------------- AUSLOESEN
 // Ohne Hand am Ziel: im Moment des Schlags noch einmal auf das gewaehlte Ziel richten
 function nach(p,k){if(p.zH)return;const m=p.zM;if(!lebt(m)||!STEUER.sieht(p,m))return;p.aim=Math.atan2((m.y-p.y)*YS,m.x-p.x);p.zL=Math.min(dist(p,m),AH.form(p,k).r||0)}
 const d0=doStrike;doStrike=function(p,kind){const f=an()&&(kind==='special'?S:kind==='ult'?null:A);if(!f||!f[p.ci])return d0(p,kind);nach(p,kind==='special'?'special':'light');f[p.ci](p,AH.form(p,kind==='special'?'special':'light'),wa(p))};
 // Jeder Angriff dauert rund eine halbe Sekunde und ist einzeln zu sehen: grosse Helden holen laenger aus, Kael kuerzer. Spezialattacken holen kuerzer aus als in den Wellen
 // Hauptangriff in Bildern: Ausholen, Treffer, Nachschwung. Auch ausserhalb des Kampfs gleich (Heldenwahl, survival_dauer.js)
 const ZEIT=ci=>({s:ci===1||ci===11?8:ci===3?5:6,a:5,r:ci===3?15:18});
 const g0=getMove;getMove=function(ci,k){const m=g0(ci,k);if(scene==='arena'&&an())if(k==='special'&&S[ci]){m.s=Math.min(m.s,10);m.a=Math.min(m.a,5);m.r=Math.min(m.r,14)}else if(k==='light')Object.assign(m,ZEIT(ci));return m};

 // ---------------------------------------------------------- DIE HELDEN
 A[8]=(p,F,w)=>{schuss(p,'blitz',p.aim,F.r,F.v,F.b,w.d,{o1:{mul:konter(p)}});ev({k:'sfx',s:'zap'})};
 A[9]=(p,F,w)=>{const z=punkt(p);wurf(p,'samen',z.x,z.y,{r:F.k,d:w.d,mul:konter(p)});ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};

 // Nahkampf
 A[0]=(p,F,w)=>hieb(p,F,w.d,{kb:2.2},'#fff2c0');
 A[1]=(p,F,w)=>{hieb(p,F,w.d,{kb:4.5,st:4},'#ffd8a0');const x=p.x+Math.cos(p.aim)*36,y=p.y+Math.sin(p.aim)*29;ev({k:'ring',x:r1(x),y:r1(y),r:30,c:'#d8b080'});ev({k:'shake',v:2});eis(x,y,16)};
 A[11]=(p,F,w)=>{hieb(p,F,w.d,{kb:2.8,st:3},'#ffc890');eis(p.x+Math.cos(p.aim)*32,p.y+Math.sin(p.aim)*26,10)};
 A[2]=(p,F,w)=>{hieb(p,F,w.d,{kb:2.4,st:3},'#ffb0a0');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:F.r,c:'#ffb0a0'})};
 A[3]=(p,F,w)=>{hieb(p,F,w.d/2,{kb:.4},'#d8b0ff');p.stich=7};
 // Geschosse
 A[6]=(p,F,w)=>{const o1={mul:konter(p),kb:.8};for(let i=-2;i<=2;i++)schuss(p,'splitter',p.aim+i/2*F.w*.66,F.r,F.v,4,w.d/5,{o1})};
 A[10]=(p,F,w)=>{const q=schuss(p,'sichel',p.aim,F.r,F.v,F.b,w.d/2,{durch:1,k3:0,z:undefined,o1:{mul:konter(p)}});q.n0=q.n};
 A[7]=(p,F,w)=>{const o1={mul:konter(p),kb:.8};for(const i of[-1,0,1])schuss(p,'feder',p.aim+i*F.sp,F.r,F.v,F.b,w.d/3,{o1});ev({k:'sfx',s:'magic'})};
 A[4]=(p,F,w)=>{schuss(p,'speer',p.aim,F.r,F.v,F.b,w.d,{nah:F.nah,o1:{mul:konter(p),kb:2,st:3}});ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};
 A[5]=(p,F,w)=>{const z=punkt(p);wurf(p,'knochen',z.x,z.y,{r:F.k,d:w.d-18,mul:konter(p)});ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};
 // Spezial
 S[0]=(p,F)=>sturm(p,F.r,F.v,{w:F.b,d:F.d,o1:{kb:evo(p,0)?9:5},schild:1,ende:q=>{if(evo(q,1))q.shield=Math.max(q.shield|0,110)}});
 S[11]=(p,F)=>{if(evo(p,1))p.shield=Math.max(p.shield|0,Math.ceil(F.r/F.v)+20);sturm(p,F.r,F.v,{w:F.b,d:F.d,o1:{kb:4,tau:26}})};
 S[6]=(p,F)=>sturm(p,F.r,F.v,{w:0,d:0,hs:[],schritt:q=>{const n=q.rush?q.rush.t:0;if(n%7)return;const h=alle(q,F.b,m=>!zu(q,m)&&tr(q,m,F.d,{ur:'s1',dt:true,kb:.5,st:1,heal:m.isHero?evo(q,1)?.9:.45:0}));ev({k:'ring',x:r1(q.x),y:r1(q.y),r:F.b+8,c:'#ff3050'});if(h)ev({k:'slash',x:r1(q.x),y:r1(q.y-20)})}});
 S[1]=(p,F)=>{schuss(p,'riss',p.aim,F.r,F.v,F.b,F.d,{k3:0,z:undefined,gerade:0,la:evo(p,1)?160:90,nb:evo(p,0)?1:0});ev({k:'shake',v:4})};
 S[2]=(p,F)=>{const z=punkt(p);sprung(p,z.x,z.y,AH.SPR[2],44,q=>{alle(q,F.k,m=>tr(q,m,F.d,{ur:'s1',kb:3,st:3}));wumm(q,F.k,'#ffb0a0',4);eis(q.x,q.y,F.k*.6);q.wi=evo(q,0)?110:72;stelle(q,'wirbel',q.x,q.y,F.k,{})})};
 S[3]=(p,F)=>{const z=punkt(p),x=p.x,y=p.y;ev({k:'puff',x:r1(x),y:r1(y-16),c:'#5b2a8c'});if(evo(p,0)){if(p.dop>Wv.frame)p.dop=0;else{p.dop=Wv.frame+170;p.cdR=p.cd;p.cd=12}}
  sprung(p,z.x,z.y,AH.SPR[3],3,q=>{const n=alle(q,F.k,m=>{if(tr(q,m,F.d,{ur:'s1',kb:1,st:4,sx:q.x,sy:q.y})&&m.isHero&&evo(q,1))m.gf={o:q.slot,t:0,n:3}});ev({k:'puff',x:r1(q.x),y:r1(q.y-16),c:'#5b2a8c'});ev({k:n?'slash':'spark',x:r1(q.x),y:r1(q.y-20),c:'#c08aff'});const m=STEUER.auto(q).m;if(m)q.f=m.x>q.x?1:-1})};
 S[4]=(p,F)=>{const n=F.n||1,hs=[];for(let i=0;i<n;i++)schuss(p,'frost',p.aim+(i-(n-1)/2)*(F.sp||0),F.r,F.v,F.b,F.d,{hs,durch:evo(p,1)?1:0,o1:{ur:'s1',frz:evo(p,1)?150:125,kb:0,st:3},nach:evo(p,1)?(m,k)=>{if(k&&m.isHero)m.langs=150}:null});ev({k:'sfx',s:'freeze'})};
 S[5]=p=>{const n=Wv.al.length,z=punkt(p),L=landung(p,z.x,z.y);d0(p,'special');Wv.al.slice(n).forEach((a,i)=>{a.x=clamp(L.x+i*14,ARENA.x0,ARENA.x1);a.y=L.y+(i%2?8:0);ev({k:'puff',x:r1(a.x),y:r1(a.y),c:'#3ddc84'})})};
 S[7]=(p,F)=>{const z=punkt(p);stelle(p,'siegel',z.x,z.y,F.k,{d:F.d,e:p.evo?p.evo[0]:-1,col:p.evo&&p.evo[0]===1?1:0})};
 S[8]=(p,F)=>{const q=schuss(p,'kugel',p.aim,F.r,F.v,F.b,F.d,{durch:1,o1:{ur:'s1',kb:1,st:3}});q.sp=evo(p,0)?5:3;q.nach=(m,n)=>{if(!n||!m.isHero){if(!m.isHero)q.dead=true;return}
   if(evo(p,1)&&!q.ex){q.ex=1;alle(q,46,g=>{if(g!==m)tr(p,g,60,{ur:'s1',kb:3,sx:q.x,sy:q.y})});wumm(q,46,'#9fe8ff',3)}
   let b=null,bd=112;for(const g of Wv.P){if(!g||!lebt(g)||g===p||arFriend(p,g)||q.hs.includes(g)||g.invis>0)continue;const d=dist(q,g);if(d<bd){bd=d;b=g}}
   if(!b||q.sp--<=0){aus(q,'#9fe8ff');return}q.z2=b;q.n=q.age+60;q.d=Math.max(30,q.d*(evo(p,0)?.85:.65));if(q.hs.length>1)q.hs=[m];ev({k:'sfx',s:'zap'})};ev({k:'sfx',s:'zap'})};
 S[9]=(p,F)=>{const z=punkt(p);stelle(p,'wurz',z.x,z.y,F.k,{d:F.d+(evo(p,1)?40:0),la:evo(p,1)?125:80,col:evo(p,1)?1:0});ev({k:'sfx',s:'summon'})};
 S[10]=(p,F)=>{const n=F.n||1;for(let i=0;i<n;i++)schuss(p,'wind',p.aim+(i-(n-1)/2)*(F.sp||0),F.r,F.v,F.b,F.d,{durch:1,gerade:0,o1:{ur:'s1',kb:0}});ev({k:'sfx',s:'dash'})};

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
  a_splitter:{B:0,H:[16,16,28,4],h:q=>drehe(q,16,c=>{poly(c,[{x:10,y:0},{x:-5,y:-4.4},{x:-10,y:0},{x:-5,y:4.4}],OUT);poly(c,[{x:8,y:0},{x:-4,y:-2.8},{x:-8,y:0},{x:-4,y:2.8}],'#e02040');poly(c,[{x:8,y:0},{x:-4,y:-2.8},{x:-2,y:0}],'#ff8a98')})},
  a_feder:{B:0,H:[20,20,32,4],h:q=>{hdGlow(q.x,q.y-18,11,'255,240,170',.5,1);drehe(q,18,c=>{poly(c,[{x:12,y:0},{x:2,y:-5},{x:-11,y:-2},{x:-8,y:0},{x:-11,y:2},{x:2,y:5}],OUT);poly(c,[{x:10,y:0},{x:2,y:-3.4},{x:-8,y:-1},{x:-8,y:1},{x:2,y:3.4}],'#fff6c8');sline(c,1.2,'#e8b840',-9,0,8,0)})}},
  a_speer:{B:0,H:[30,30,42,14],h:q=>drehe(q,18,c=>{sline(c,5,OUT,-20,0,10,0);sline(c,2.8,'#8a5a30',-20,0,10,0);poly(c,[{x:22,y:0},{x:8,y:-5.5},{x:11,y:0},{x:8,y:5.5}],OUT);poly(c,[{x:20,y:0},{x:10,y:-3.6},{x:12,y:0},{x:10,y:3.6}],'#e8f4ff');rc(c,5,0,3,6,'#4a8ad8')})},
  a_frost:{B:0,H:[34,34,46,18],h:q=>{hdGlow(q.x,q.y-18,20,'150,220,255',.5,1);drehe(q,18,c=>{poly(c,[{x:26,y:0},{x:4,y:-8},{x:-22,y:0},{x:4,y:8}],OUT);poly(c,[{x:24,y:0},{x:4,y:-6},{x:-20,y:0}],'#e8fbff');poly(c,[{x:24,y:0},{x:4,y:6},{x:-20,y:0}],'#8fd0f8')})}},
  a_sichel:{B:0,H:[24,24,40,8],h:q=>{hdGlow(q.x,q.y-17,16,'150,240,255',.35,1);ctx.save();ctx.translate(q.x,q.y-17);ctx.rotate(q.age*.55);for(const[r,f]of[[15,OUT],[13,'#8fe8f8']]){ctx.fillStyle=f;ctx.beginPath();ctx.arc(0,0,r,-1.5,1.5);ctx.arc(-5.5,0,r*.86,1.2,-1.2,true);ctx.closePath();ctx.fill()}ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,12,-1.3,1.3);ctx.stroke();ctx.restore()}},
  a_knochen:{B:0,H:[18,18,104,10],h:(q,k)=>{if(k>=FLUG)return;const h=bogen(k);oval(q.x,q.y,5,'#000',null,.3);ctx.save();ctx.translate(q.x,q.y-h);ctx.rotate(k*.4);for(const[g,f]of[[1.4,OUT],[0,'#f0ead0']]){sline(ctx,4+g*1.6,f,-6,0,6,0);for(const[x,y]of[[-7,-2.6],[-7,2.6],[7,-2.6],[7,2.6]])circ(ctx,x,y,3+g,f)}circ(ctx,0,0,2.6,'#3ddc84');ctx.restore()}},
  a_gift:{B:q=>q.r+2,H:[34,34,26,8],b:(q,k)=>{const a=Math.min(1,k/8,(112-k)/18);oval(q.x,q.y,q.r,'#1f5a24',feind(q)?'#ff4050':'#7dff7a',.55*a,2);for(let i=0;i<5;i++){const w=i*1.9+q.x;oval(q.x+Math.cos(w)*q.r*.5,q.y+Math.sin(w)*q.r*.28,q.r*.22,'#5fd060',null,.5*a)}},h:(q,k)=>{for(let i=0;i<5;i++){const u=(k*.025+i*.2)%1,w=i*2.4+q.y;ctx.save();ctx.globalAlpha=(1-u)*.8*clamp((112-k)/18,0,1);circ(ctx,q.x+Math.cos(w)*q.r*.6,q.y+Math.sin(w)*q.r*.3-u*16,2.4,'#b4ff9a');ctx.restore()}}},
  a_riss:{B:q=>q.r,H:null,b:q=>oval(q.x,q.y,q.r*.8,'#ffb060',null,.4)},
  a_spalt:{B:q=>q.r+3,H:[30,30,30,8],b:(q,k)=>{const D=q.r>28?46:40,f=clamp((D+18-k)/18,0,1);oval(q.x,q.y,q.r,'#3a2414',null,.4*f);ctx.save();ctx.globalAlpha=f;ctx.lineJoin='round';for(const[w,c]of[[5,'#1c0e06'],[2,'#ffb050']]){ctx.strokeStyle=c;ctx.lineWidth=w;for(let i=0;i<5;i++){const a=i*TAU/5+q.x*.7+q.y;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+Math.cos(a+.3)*q.r*.5,q.y+Math.sin(a+.3)*q.r*.5*E);ctx.lineTo(q.x+Math.cos(a)*q.r*.95,q.y+Math.sin(a)*q.r*.95*E);ctx.stroke()}}ctx.restore()},
   h:(q,k)=>{const j=k<34?k:k-34,e=Math.min(1,j/3)*clamp((16-j)/8,0,1);if(e<=0)return;for(const[u,h]of[[-14,14],[-4,24],[7,19],[16,11]]){const x=q.x+u,y=q.y+(u%3);poly(ctx,[{x:x-6,y},{x:x+u*.2,y:y-h*e},{x:x+6,y}],OUT);poly(ctx,[{x:x-4.4,y},{x:x+u*.2,y:y-h*e+2},{x:x+4.4,y}],'#b08a5a')}}},
  a_wirbel:{B:q=>q.r+4,H:[56,56,48,24],b:(q,k)=>oval(q.x,q.y,q.r,'#a02018',feind(q)?'#ff4050':'#ffd0a0',.28,2),h:(q,k)=>{ctx.save();ctx.lineCap='round';for(let i=0;i<3;i++){const a=k*.34+i*TAU/3;for(const[w,c,o]of[[7,OUT,.5],[4.5,'#ff9a80',.9],[1.8,'#ffffff',1]]){ctx.globalAlpha=o;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(q.x,q.y-16,q.r*.92,q.r*.92*E,0,a,a+1.1);ctx.stroke()}}ctx.restore()}},
  a_kugel:{B:0,H:[24,24,44,8],h:q=>{const r=9+Math.sin(q.age*.8)*1.2,x=q.x,y=q.y-20;hdGlow(x,y,24,'120,210,255',.6,1);circ(ctx,x,y,r+1.6,OUT);circ(ctx,x,y,r,'#4ab0ff');circ(ctx,x,y,r*.55,'#e8faff');ctx.save();ctx.strokeStyle='#ffffff';ctx.lineWidth=1.5;for(let i=0;i<4;i++){const a=i*1.57+q.age*.5;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6);ctx.lineTo(x+Math.cos(a+.4)*(r+4),y+Math.sin(a+.4)*(r+4));ctx.lineTo(x+Math.cos(a+.1)*(r+9),y+Math.sin(a+.1)*(r+9));ctx.stroke()}ctx.restore()}},
  a_siegel:{B:q=>q.r+3,H:[48,48,96,14],b:(q,k)=>{if(k<22){warn(q.x,q.y,q.r,k/22,q);return}const a=q.col===1?clamp((150-k)/16,0,1):clamp((72-k)/20,0,1);oval(q.x,q.y,q.r,'#fff0a0','#ffffff',(k<30||k>55&&k<62?.75:.3)*a,2.5);ctx.save();ctx.globalAlpha=.9*a;ctx.strokeStyle='#e8a820';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=6;i++){const w=i*TAU/6*2+k*.02;ctx.lineTo(q.x+Math.cos(w)*q.r*.8,q.y+Math.sin(w)*q.r*.8*E)}ctx.stroke();ctx.restore()},
   h:(q,k)=>{const u=k-22;if(u>=0&&u<14){const f=1-u/14;ctx.save();ctx.globalAlpha=.45*f;ctx.fillStyle='#fff0a0';ctx.fillRect(q.x-q.r*.7,q.y-92,q.r*1.4,92);ctx.globalAlpha=.8*f;ctx.fillStyle='#ffffff';ctx.fillRect(q.x-q.r*.25,q.y-92,q.r*.5,92);ctx.restore()}else if(u>0)for(let i=0;i<6;i++){const v=(k*.03+i/6)%1;ctx.save();ctx.globalAlpha=(1-v)*.8*clamp((72-k)/20+(q.col===1?3:0),0,1);circ(ctx,q.x+Math.cos(i*2.2)*q.r*.6,q.y+Math.sin(i*2.2)*q.r*.3-v*30,1.8,'#fff2b0');ctx.restore()}}},
  a_wurz:{B:q=>q.r+3,H:[62,62,34,26],b:(q,k)=>{if(k<20){warn(q.x,q.y,q.r,k/20,q);return}const L=q.col===1?125:80,a=clamp((20+L-k)/14,0,1);oval(q.x,q.y,q.r,'#2a3a10','#9ae04a',.45*a,2);ctx.save();ctx.globalAlpha=.85*a;for(const[w,c]of[[4.5,OUT],[2.6,'#8a6a3a']]){ctx.strokeStyle=c;ctx.lineWidth=w;for(let i=0;i<7;i++){const b=i*TAU/7+.3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.quadraticCurveTo(q.x+Math.cos(b+.5)*q.r*.5,q.y+Math.sin(b+.5)*q.r*.5*E,q.x+Math.cos(b)*q.r*.93,q.y+Math.sin(b)*q.r*.93*E);ctx.stroke()}}ctx.restore()},
   h:(q,k)=>{if(k<20)return;const L=q.col===1?125:80,e=Math.min(1,(k-20)/5)*clamp((20+L-k)/12,0,1);for(const[a,b]of[[-.62,-.1],[-.1,-.34],[.6,-.06],[-.3,.36],[.36,.32]])drawRoots(q.x+a*q.r,q.y+b*q.r,e)}},
  a_wind:{B:q=>q.r,H:[44,44,84,12],b:q=>oval(q.x,q.y,q.r,'#bff4ff',feind(q)?'#ff4050':'#e8fdff',.28,1.5),h:q=>z0({t:'tornado',x:q.x,y:q.y,age:q.age,big:q.r>28,vx:0,vy:0})},
  a_samen:{B:q=>q.age<FLUG?0:q.r*1.2,H:[26,26,104,10],
   b:(q,k)=>{if(k<FLUG)return;if(k<FLUG+ZUND)warn(q.x,q.y,q.r,(k-FLUG)/ZUND,q);else{const f=1-(k-FLUG-ZUND)/14;oval(q.x,q.y,q.r*(1.15-.15*f),'#5a8a1c','#e4ff8a',.6*f,2.5)}},
   h:(q,k)=>{if(k<FLUG){const h=bogen(k);oval(q.x,q.y,5,'#000',null,.3);same(q.x,q.y-h,5.5,k*.35)}else if(k<FLUG+ZUND)same(q.x,q.y-6,6+Math.sin(k*1.4)*1.1,0);else for(let i=0;i<8;i++){const f=(k-FLUG-ZUND)/14,a=i*TAU/8+.3,r=f*26;poly(ctx,[{x:q.x+Math.cos(a)*r-3,y:q.y-8-Math.sin(f*3)*16+Math.sin(a)*r*.5},{x:q.x+Math.cos(a)*(r+5),y:q.y-12-Math.sin(f*3)*16+Math.sin(a)*r*.5},{x:q.x+Math.cos(a)*r+3,y:q.y-5-Math.sin(f*3)*16+Math.sin(a)*r*.5}],i%2?'#7ac23a':'#d4f07a')}}}};
 function same(x,y,r,a){circ(ctx,x,y,r+1.3,OUT);circ(ctx,x,y,r,'#7a5a24');circ(ctx,x-r*.3,y-r*.3,r*.42,'#b48a40');ctx.save();ctx.translate(x,y);ctx.rotate(a);poly(ctx,[{x:0,y:-r},{x:5,y:-r-7},{x:8,y:-r-2}],'#8ad43a');poly(ctx,[{x:0,y:-r},{x:-5,y:-r-6},{x:-7,y:-r-1}],'#5aa02a');ctx.restore()}
 // Geworfenes zeigt schon im Flug, wo es einschlaegt
 const WURF=new Set(['a_samen','a_knochen']);
 const ist=q=>q.t.startsWith('a_'),zv=(v,q)=>typeof v==='function'?v(q):v;
 function boden(q){const b=BILD[q.t];if(b&&b.b)b.b(q,q.age)}
 function hoch(q){const b=BILD[q.t];if(b&&b.h)b.h(q,q.age)}
 const einschlag=q=>{if(!WURF.has(q.t)||q.age>=FLUG)return null;const[x,y]=ziel(q,q.age);return{x,y,f:()=>warn(x,y,q.r,q.age/FLUG*.6,q)}};
 const box=q=>{const b=BILD[q.t];return b?{f:zv(b.B,q)||0,h:zv(b.H,q)||null}:{f:0,h:null}};
 const b0=drawArenaBG;drawArenaBG=function(){b0();if(A3D.on)return;for(const q of Wv.proj)if(ist(q)){const e=AA.einschlag(q);if(e)withP(e.x,e.y,e.f);withP(q.x,q.y,()=>boden(q))}};
 const z0=drawWProj;drawWProj=function(q){if(ist(q))return hoch(q);return z0(q)};
 // Am Helden: Hoehe im Sprung (2D), Bremse und Wurzeln
 const zeichen=p=>!p.down&&(p.langs>0||p.fest>0);
 function amBoden(p){if(p.langs>0)oval(p.x,p.y+1,17,'#3a6a9a','#a8e0ff',.45+.1*Math.sin(tick*.2),2)}
 function amHeld(p){if(p.fest>0)drawRoots(p.x,p.y+3,Math.min(1,p.fest/8));if(p.langs>0)for(let i=0;i<3;i++){const u=(tick*.03+i/3)%1;ctx.globalAlpha=1-u;circ(ctx,p.x+(i-1)*9,p.y-4-u*10,1.8,'#c8f0ff')}ctx.globalAlpha=1}
 const v0=drawWPlayer;drawWPlayer=function(p){if(A3D.on||!an())return v0(p);if(p.luft&&p.lh>0){oval(p.x,p.y,11,'#000',null,.3);ctx.save();ctx.translate(0,-p.lh);try{v0(p)}finally{ctx.restore()}return}const j=zeichen(p);if(j)amBoden(p);v0(p);if(j)amHeld(p)};
 return{A,S,nach,UPD,BILD,WURF,FLUG,ZUND,ba,tr,alle,hieb,schuss,stelle,punkt,wurf,flieg,aus,wumm,eis,sprung,landung,frei,sturm,konter,boden,hoch,box,ist,einschlag,zeichen,amBoden,amHeld,oval,warn,drehe,bogen,feind,ZEIT}})();
