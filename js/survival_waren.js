// Fallen Thrones - SURVIVAL: WIRKUNG DER WAREN (Chat WAREN). Kaufen und Fenster: survival_handel.js. Bilder: effekte3d_srv.js, Figur des Begleiters: begleiter3d.js
// =====================================================================================
// Gerechnet wird nur beim Host. Gaeste bekommen: p.it (sit, survival_handel.js), p.wk (swk, hier), Ausloese-Effekte als Geschosse a_w... (stehen im Schnappschuss), Begleiter als Zeile in al.
// p.wk = eine Zahl je Held: 1 Schutzgeist bereit, 2 Phoenixfeder bereit, 4 Blutkelch tobt, ab Bit 3 je 3 Bits Restwellen (Trank, Gold).
// Waren mit Dauer (KAT.w) laufen am Ende der letzten Welle ab: p.itB[k] = diese Welle. Nachkaufen verlaengert.
// Begleiter: Eintrag in Wv.al mit pet:1, kind hund oder drak, o = Platz des Besitzers. Monster greifen ihn an (SURV.ziel, SURV.treffer), besiegt kommt er nach 10 s wieder.
// VARIANTEN bis zur Entscheidung: W1 bis W12 in der Reihenfolge von HAENDLER.LISTE, je a und b. Schalter ?w1=b (auch mehrere) oder Speicher davud_waren = {"w1":"b"}. Bei W8 waehlt die Variante das Tier (a Hund, b Drache).
// =====================================================================================
const WAREN=(()=>{
 const YS=K3D.YS,KAT=HAENDLER.KAT,hat=HAENDLER.hat,FARBE={},NR={};
 for(const D of KAT)FARBE[D.k]=D.c;HAENDLER.LISTE.forEach((i,n)=>NR[KAT[i].k]='w'+(n+1));
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena,gast=()=>NET.role==='guest',S=()=>Wv.srv;
 const ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS),hz=o=>typeof o.z==='number'?o.z:K3D.hAt(o.x,o.y),kraft=()=>1+S().welle*.08;
 // ---------------------------------------------------------- VARIANTEN
 let VA=null;
 function varianten(){if(VA)return VA;VA={};try{Object.assign(VA,JSON.parse(store.get('davud_waren')||'{}'))}catch(e){}
  try{if(typeof location!=='undefined')for(const[,k,b]of String(location.search||'').matchAll(/[?&](w\d+)=([ab])/g))VA[k]=b}catch(e){}return VA}
 const v=k=>varianten()[NR[k]]==='b'?'b':'a';
 const setz=(k,b)=>{varianten()[NR[k]||k]=b};                          // fuer Bilder und Tests
 // ---------------------------------------------------------- AUSLOESE-EFFEKTE: a_w-Geschosse stehen still, LA = Bilder. Hoechstens VIEL zugleich, sonst waechst das Paket
 const LA={wbrand:31,wfrost:24,wblitz:26,wgeist:26,wtrank:34,wgold:44,wlicht:34,wtrom:26,wfeder:60,wkelch:30,wstaub:22,wbiss:16,wfeuer:24},VIEL=18;
 for(const t in LA){AA.UPD['a_'+t]=(q,o,k)=>{if(k>LA[t])q.dead=true};AA.BILD['a_'+t]={B:0,H:0}}
 function zeig(p,t,x,y,r,col,immer){let n=0;for(const q of Wv.proj)if(q.t.startsWith('a_w')&&LA[q.t.slice(2)])n++;if(n>=VIEL&&!immer)return;AA.stelle(p,t,r1(x),r1(y),Math.round(r),{col:col||0})}
 // ---------------------------------------------------------- TREFFER DER HELDEN: Schaden, Brand, Frost, Blitz, Geld
 const nebenbei=(p,m,d,o)=>hitArena(p,m,d,Object.assign({chain:true,ware:1},o));
 {const h0=hitArena;hitArena=function(p,m,base,o={}){if(!an()||!m||!m.mon||!p)return h0(p,m,base,o);
   const held=p.isHero?p:Wv.P[p.o];if(!held)return h0(p,m,base,o);
   let f=1;if(p.isHero){let t=0;for(const q of Wv.P)if(q&&!q.gone)t+=hat(q,'trommel');f=1+.15*t;const k=hat(p,'kelch');if(k&&p.hp<p.maxhp*.4)f*=1+.6*k;const j=hat(p,'jaeger');if(j&&(m.el||m.boss))f*=1+.4*j}
   const hp0=m.hp,G=S().geld,g0=G[held.slot]|0,d=h0(p,m,base*f,o);if(!(d>0))return d;
   if(hp0>0&&m.hp<=0){const n=hat(held,'gold'),g=(G[held.slot]|0)-g0;if(n&&g>0){SURV.geld(held.slot,Math.ceil(g*.5*n));zeig(held,'wgold',m.x,m.y,m.r||9,0,true)}}
   if(!p.isHero||o&&(o.ware||o.dt))return d;const lebt=m.act!=='die'&&m.hp>0;
   const b=hat(p,'flamme');if(b&&lebt){if(!(m.brT>0))zeig(p,'wbrand',m.x,m.y,m.r||9,1);m.brT=180;m.brS=p.slot;m.brN=b}
   const e=hat(p,'frost');if(e&&lebt){if(!(m.slow>0))zeig(p,'wfrost',m.x,m.y,m.r||9,0);m.slow=Math.max(m.slow||0,(m.boss?45:90)*e);if(!m.boss&&(m.frN=(m.frN|0)+1)>=(e>1?4:5)){m.frN=0;m.frz=Math.max(m.frz||0,45);zeig(p,'wfrost',m.x,m.y,(m.r||9)+8,1,true);ev({k:'sfx',s:'freeze'})}}
   const h=hat(p,'hammer');if(h&&!(o&&o.chain)&&++p.haN>=3){p.haN=0;const w=kraft(),R=48;zeig(p,'wblitz',m.x,m.y,R,h>1?1:0,true);ev({k:'sfx',s:'zap'});for(const q of SURV.alle())if(q!==m&&ab(q,m)<R)nebenbei(p,q,11*h*w,{kb:2,sx:m.x,sy:m.y});if(lebt)nebenbei(p,m,16*h*w)}
   return d}}
 // Schutzgeist: ein Monstertreffer prallt ab
 {const u0=hurtP;hurtP=function(p,dmg,src){if(an()&&p&&p.isHero&&p.spR&&src&&src.mon&&!(p.inv>0)&&!p.down&&!p.gone){p.spR=0;p.spT=0;p.inv=20;zeig(p,'wgeist',p.x,p.y,30,Math.round(Math.atan2((src.y-p.y)*YS,src.x-p.x)*100)/100,true);ev({k:'num',x:r1(p.x),y:r1(p.y-50),v:'ABGEWEHRT',c:'#9fd8ff'});ev({k:'sfx',s:'block'});return}return u0(p,dmg,src)}}
 // ---------------------------------------------------------- KAUF UND DAUER
 const bis=(p,k)=>p.itB&&p.itB[k]|0,rest=(p,k)=>hat(p,k)?Math.max(0,Math.min(7,bis(p,k)-S().welle)):0;
 HAENDLER.HK.gekauft=(p,D)=>{if(D.w){p.itB=p.itB||{};p.itB[D.k]=Math.max(bis(p,D.k),S().welle)+D.w}
  if(D.k==='trank'){p.hp=p.maxhp;zeig(p,'wtrank',p.x,p.y,26,1,true)}else if(D.k==='spiegel')p.spT=1e4;else if(D.k==='tier')p.tiT=0};
 const leer=(p,k)=>{const D=KAT.find(D=>D.k===k);p.it[k]=0;ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:D.n+' IST LEER',c:'#c8c0b0'})};
 // ---------------------------------------------------------- JEDES BILD (Host)
 function held(p,kampf){const V=Wv;
  const sg=hat(p,'spiegel');if(sg&&!p.spR&&++p.spT>=420/sg){p.spT=0;p.spR=1}
  const st=hat(p,'stiefel');if(st){if(p.dcd>0&&V.frame%2===0)p.dcd--;const d=p.act==='dash';if(d&&!p.waD)zeig(p,'wstaub',p.x,p.y,24,Math.round((p.aim||0)*100)/100);p.waD=d}
  const tr=hat(p,'trank');if(tr&&V.frame%30===0&&p.hp<p.maxhp){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.005*tr);if(V.frame%120===0)zeig(p,'wtrank',p.x,p.y,20,0)}
  const fe=hat(p,'feder');if(fe>(p.st.phoenix|0)){p.it.feder=p.st.phoenix|0;zeig(p,'wfeder',p.x,p.y,60,0,true)}
  const wut=hat(p,'kelch')&&p.hp<p.maxhp*.4?1:0;if(wut&&!p.waW)zeig(p,'wkelch',p.x,p.y,34,0,true);p.waW=wut;
  if(!kampf)return;
  // Fackel und Trommel warten, bis ein Monster nah genug ist
  const nah=R=>SURV.alle().filter(m=>m.act!=='rise'&&ab(m,p)<R+(m.r||9));
  const fa=hat(p,'fackel');if(fa&&(p.faT=(p.faT|0)+1)>=420/fa){const L=nah(92);if(L.length){p.faT=0;for(const m of L)m.stun=Math.max(m.stun||0,m.boss?18:55);zeig(p,'wlicht',p.x,p.y,92,0,true);ev({k:'sfx',s:'magic'})}}
  const to=hat(p,'trommel');if(to&&(p.trT=(p.trT|0)+1)>=330/to){const L=nah(70);if(L.length){p.trT=0;for(const m of L){if(!m.boss){const l=ab(m,p)||1,k=m.t==='mon'?6:3;m.kvx=(m.x-p.x)/l*k;m.kvy=(m.y-p.y)/l*k}}zeig(p,'wtrom',p.x,p.y,74,0,true);ev({k:'sfx',s:'heavy'})}}}
 function brand(){for(const m of SURV.alle()){if(!(m.brT>0))continue;const p=Wv.P[m.brS];if(--m.brT%30===0&&p&&!p.gone){zeig(p,'wbrand',m.x,m.y,m.r||9,0);nebenbei(p,m,6*(m.brN||1)*kraft(),{dt:true,kb:0,st:0})}}}
 function schritt(){const V=Wv,s=S(),pause=s.phase==='pause';haken();if(V.phase!=='fight')return;
  if(pause&&V.waW!==s.welle){V.waW=s.welle;for(const p of V.P)if(p&&p.it&&p.itB)for(const k in p.itB)if(hat(p,k)&&s.welle>=p.itB[k])leer(p,k)}
  if(!pause)brand();
  for(const p of V.P){if(!p||p.gone)continue;if(p.it){if(!p.down)held(p,!pause);tierRuf(p)}
   p.wk=p.it?(p.spR?1:0)|(hat(p,'feder')?2:0)|(p.waW&&!p.down?4:0)|rest(p,'trank')<<3|rest(p,'gold')<<6:0}}
 {const s0=stepArena;stepArena=function(){s0();if(an()&&!gast())try{schritt()}catch(e){console.error('WAREN',e)}}}

 // ---------------------------------------------------------- BEGLEITER. t = Trefferbild, e = Ende des Angriffs, R = Reichweite, cd = Pause
 const TIER={hund:{n:'HUND',hp:320,dm:15,sp:1.75,R:15,cd:26,t:10,e:26},drak:{n:'DRACHE',hp:240,dm:10,sp:1.6,R:62,cd:48,t:14,e:40}},SICHT=150,LEINE=190,WIEDER=600;
 // H3.world rechnet jeden Eintrag allein (V.al = [a]): Monster und Begleiter darum vorher merken, SURV.alle() waere waehrend des Schritts leer
 let FELD=[];const lebend=()=>FELD.filter(m=>m.mon&&m.act!=='die'&&m.hp>0);
 {const w0=H3.world;H3.world=function(){FELD=an()?Wv.al.slice():[];try{return w0.apply(this,arguments)}finally{FELD=[]}}}
 const artT=()=>v('tier')==='b'?'drak':'hund';
 function tierRuf(p){const V=Wv,n=hat(p,'tier');if(!n||V.al.some(a=>a.pet&&a.o===p.slot)||p.tiT>0&&--p.tiT>0||p.down)return;
  const kind=artT(),K=TIER[kind],x=p.x+p.f*4,y=p.y+26,ok=SURV.frei(x,y),hp=Math.round(K.hp*n*(1+S().welle*.1));
  V.al.push({id:++V.mid,kind,o:p.slot,pet:1,knecht:1,t:'knecht',team:p.team,x:ok?x:p.x,y:ok?y:p.y,z:hz(p),f:p.f,vx:0,vy:0,act:'rise',at:0,cd:20,hp,maxhp:hp,sp:K.sp,r:8,life:1e9,flash:0});
  ev({k:'puff',x:r1(x),y:r1(y-8),c:'#ffe0b0',n:14});ev({k:'sfx',s:'summon'})}
 const wird=(a,act)=>{if(a.act!==act){a.act=act;a.at=0}};
 function tier(a){const V=Wv,o=V.P[a.o],K=TIER[a.kind],n=o?hat(o,'tier'):0;a.at++;if(a.cd>0)a.cd--;if(a.flash>0)a.flash--;
  if(!o||o.gone||!n){a.raus=1;return}
  if(a.act==='die'){if(a.at>30){a.raus=1;o.tiT=WIEDER-30}return}
  if(a.act==='rise'){if(a.at>24)wird(a,'idle');return}
  a.z=H3.hz(a);const mx=Math.round(K.hp*n*(1+S().welle*.1));if(mx>a.maxhp){a.hp+=mx-a.maxhp;a.maxhp=mx}
  if((V.frame+a.id)%30===0&&S().phase==='pause')a.hp=Math.min(a.maxhp,a.hp+a.maxhp*.05);
  let m=a.zl;if(!m||m.act==='die'||!(m.hp>0)||ab(m,o)>LEINE||(V.frame+a.id)%20===0){m=null;let bd=SICHT;for(const q of lebend()){if(q.act==='rise'||ab(q,o)>LEINE)continue;const d=ab(a,q)+(Math.abs(hz(q)-a.z)>16?50:0);if(d<bd){bd=d;m=q}}a.zl=m}
  if(a.act==='light'){if(m)a.f=m.x>a.x?1:-1;if(a.at===K.t)beisst(a,o,m,K,n);if(a.at>=K.e)wird(a,'idle');return}
  const act=a.act,at=a.at,lauf=(x,y,s)=>{a.act='walk';SURV.lauf(a,x,y,s);a.at=act==='walk'?at:0};
  if(m){const d=ab(a,m),R=K.R+(m.r||9);if(d<=R&&Math.abs(hz(m)-a.z)<=18){a.f=m.x>a.x?1:-1;if(a.cd<=0){wird(a,'light');a.cd=K.cd+K.e;a.tx=m.x;a.ty=m.y}else wird(a,'idle')}else lauf(m.x,m.y,K.sp);return}
  // kein Monster: neben dem Helden bleiben, steht er still, sitzt das Tier (Haltung in begleiter3d.js ab at 40)
  // Platz neben dem Helden (nie zwischen Kamera und Held, die Kamera schaut laengs): die Seite, auf der das Tier schon ist, sonst die freie
  let sy=a.y<o.y?-1:1;const x=o.x+o.f*4;if(!SURV.frei(x,o.y+sy*27))sy=-sy;const y=o.y+sy*27,d=Math.hypot(x-a.x,(y-a.y)*YS);if(d>(a.act==='walk'?8:26))lauf(x,y,d>90?K.sp*1.5:K.sp);else wird(a,'idle')}
 function beisst(a,o,m,K,n){const src={x:a.x,y:a.y,z:a.z,o:a.o,st:{},t:'bau',bau:1},dm=K.dm*n*kraft(),los=(q,x)=>hitArena(src,q,dm,Object.assign({chain:true,sx:a.x,sy:a.y},x));
  if(a.kind==='hund'){if(!m||ab(a,m)>K.R+(m.r||9)+10)return;los(m,{kb:1.5});zeig(o,'wbiss',m.x,m.y,8,Math.round(Math.atan2((m.y-a.y)*YS,m.x-a.x)*100)/100);ev({k:'sfx',s:'hit'});return}
  const w=m?Math.atan2((m.y-a.y)*YS,m.x-a.x):a.f>0?0:Math.PI;zeig(o,'wfeuer',a.x,a.y,K.R+8,Math.round(w*100)/100,true);ev({k:'sfx',s:'magic'});
  for(const q of lebend()){const d=ab(a,q),u=Math.atan2((q.y-a.y)*YS,q.x-a.x)-w;if(d<K.R+16+(q.r||9)&&Math.abs(Math.atan2(Math.sin(u),Math.cos(u)))<.5&&Math.abs(hz(q)-a.z)<=18){los(q,{kb:.6});if(q.hp>0&&!(q.brT>0)){q.brT=90;q.brS=a.o;q.brN=1}}}}
 {const u0=updAllies;updAllies=function(...r){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].pet){const a=V.al[0];tier(a);if(a.raus)V.al=[];return}return u0(...r)}}
 // Monster sehen den Begleiter als Ziel, wenn er deutlich naeher ist als Held, Bau oder Truppe (survival_bau.js setzt SURV.ziel beim ersten Rundenstart, danach haengt sich das hier davor)
 const da=a=>a.pet&&!a.down&&a.act!=='die'&&a.act!=='rise'&&a.hp>0;
 function haken(){if(SURV._pet||typeof BAU!=='undefined'&&!SURV._bau)return;SURV._pet=1;const z0=SURV.ziel||SURV.naechster,t0=SURV.treffer;
  SURV.ziel=m=>{let b=z0(m);const L=(FELD.length?FELD:Wv.al).filter(da);if(!L.length)return b;let bd=b?ab(m,b):1e9;for(const a of L){const d=ab(m,a)+30+(Math.abs(hz(a)-hz(m))>16?60:0);if(d<bd){bd=d;b=a}}return b};
  SURV.treffer=(m,p,dmg,o)=>{if(!p||!p.pet)return t0(m,p,dmg,o);if(Wv.phase!=='fight'||!(dmg>0)||!da(p))return 0;p.hp-=dmg;p.flash=5;if(p.hp<=0){p.hp=0;p.act='die';p.at=0;p.down=true;ev({k:'puff',x:r1(p.x),y:r1(p.y-10),c:'#ffe0b0',n:16});ev({k:'num',x:r1(p.x),y:r1(p.y-40),v:'KOMMT GLEICH WIEDER',c:'#ffd8a0'})}return dmg}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);VA=null;if(an()){haken();Wv.waW=0}return r}}
 {const d0=drawAlly;drawAlly=function(a){if(a&&TIER[a.kind])return;return d0(a)}}   // keine 2D-Figur: Survival gibt es nur in 3D

 // ---------------------------------------------------------- ONLINE: swk = je Platz p.wk, nur wenn einer Waren hat. Begleiter kommen als normale Zeile in al, hier bekommen sie ihre Schalter zurueck
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&Wv.P.some(p=>p&&p.wk))o.swk=Wv.P.map(p=>p&&p.wk|0);return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!V.srv)return;V.P.forEach((p,s)=>{if(p)p.wk=d.swk&&d.swk[s]|0});for(const a of V.al)if(TIER[a.kind]&&!a.mon){a.pet=1;a.knecht=1}}}

 return{v,setz,NR,FARBE,LA,TIER,schritt,rest:(p,k)=>(p.wk|0)>>(k==='trank'?3:6)&7,bereit:p=>!!(p.wk&1),feder:p=>!!(p.wk&2),wut:p=>!!(p.wk&4)}})();
