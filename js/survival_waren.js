// Fallen Thrones - SURVIVAL: WIRKUNG DER WAREN (Chat WAREN). Kaufen und Fenster: survival_handel.js. Bilder: effekte3d_srv.js, Figuren der Begleiter: begleiter3d.js, begleiter_figuren.js, zweite und dritte Form: begleiter2.js, begleiter_figuren2.js, begleiter_figuren3.js, begleiter_spezial.js
// =====================================================================================
// Gerechnet wird nur beim Host. Gaeste bekommen: p.it (sit, survival_handel.js), p.wk (swk, hier), Ausloese-Effekte als Geschosse a_w... (stehen im Schnappschuss), Begleiter als Zeile in al.
// BOSS-WAREN (KAT.boss): seele, sog, panzer, komet, quell, zeit. Bilder dazu in boss_waren3d.js, weil effekte3d_srv.js nur die ersten zwoelf kennt.
// p.wk = eine Zahl je Held: 1 Schutzgeist bereit, 2 Phoenixfeder bereit, 4 Blutkelch tobt, ab Bit 3 je 3 Bits Restwellen (Trank, Gold), 512 vom Bannerloewen gestaerkt.
// Waren mit Dauer (KAT.w) laufen am Ende der letzten Welle ab: p.itB[k] = diese Welle. Nachkaufen verlaengert.
// Begleiter: jeder Held hat seinen eigenen Kumpan. Eintrag in Wv.al mit pet:1, kind kp + Heldennummer (kp0 bis kp16), nach dem zweiten Kauf die zweite Form mit eigener Spezialattacke (kp0b bis kp16b), nach dem dritten die letzte (kp0c bis kp16c), o = Platz des Besitzers. Monster greifen ihn an (SURV.ziel, SURV.treffer), besiegt kommt er nach 10 s wieder.
// =====================================================================================
const WAREN=(()=>{
 const YS=K3D.YS,KAT=HAENDLER.KAT,hat=(p,k)=>Math.min(k==='tier'?3:2,HAENDLER.hat(p,k));   // Besonderheiten kennen hoechstens Stufe 2 (der Thronling 3: seine dritte Form), darueber waechst nur der Grundwert (WERT in survival_handel.js)
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena,gast=()=>NET.role==='guest',S=()=>Wv.srv||Wv.kp;   // Wv.kp: kleine Welt der Vorschau in der Heldenwahl (probe)
 const ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS),hz=o=>typeof o.z==='number'?o.z:K3D.hAt(o.x,o.y),kraft=()=>1+S().welle*.08;
 // ---------------------------------------------------------- AUSLOESE-EFFEKTE: a_w-Geschosse stehen still, LA = Bilder. Hoechstens VIEL zugleich, sonst waechst das Paket
 const LA={wbrand:31,wfrost:24,wblitz:26,wgeist:26,wtrank:34,wgold:44,wlicht:34,wtrom:26,wfeder:60,wkelch:30,wstaub:22,wbiss:16,wevo:50,wseele:30,wsog:44,wpanzer:24,wkomet:56,wquell:36},VIEL=18;KUMPAN.SPEZ.forEach((Z,i)=>{LA['wk'+i]=Z.e+6});KUMPAN.SPEZ3.forEach((Z,i)=>{LA['wl'+i]=Z.e+6});
 for(const t in LA){AA.UPD['a_'+t]=(q,o,k)=>{if(k>LA[t])q.dead=true};AA.BILD['a_'+t]={B:0,H:0}}
 function zeig(p,t,x,y,r,col,immer){let n=0;for(const q of Wv.proj)if(q.t.startsWith('a_w')&&LA[q.t.slice(2)])n++;if(n>=VIEL&&!immer)return;AA.stelle(p,t,r1(x),r1(y),Math.round(r),{col:col||0})}
 // ---------------------------------------------------------- TREFFER DER HELDEN: Schaden, Brand, Frost, Blitz, Geld
 const feind=()=>FELD.length?lebend().filter(m=>m.mon):SURV.alle();   // auch waehrend H3.world, da steht in Wv.al nur das eine Monster, das gerade dran ist
 const nebenbei=(p,m,d,o)=>hitArena(p,m,d,Object.assign({chain:true,ware:1},o));
 {const h0=hitArena;hitArena=function(p,m,base,o={}){if(!an()||!m||!m.mon||!p)return h0(p,m,base,o);
   const held=p.isHero?p:Wv.P[p.o];if(!held)return h0(p,m,base,o);
   let f=1;if(p.isHero&&!p.feind){if(p.muT>0)f=1.2;let t=0;for(const q of Wv.P)if(q&&!q.gone)t+=hat(q,'trommel');f*=1+.15*t;const k=hat(p,'kelch');if(k&&p.hp<p.maxhp*.4)f*=1+.6*k;const j=hat(p,'jaeger');if(j&&(m.el||m.boss))f*=1+.4*j}
   const hp0=m.hp,G=S().geld,g0=G[held.slot]|0,d=h0(p,m,base*f,o);if(!(d>0))return d;
   if(hp0>0&&m.hp<=0){
    // Boss-Waren: LEBENSQUELL heilt den Helden, SEELENBOMBE sprengt (was die Explosion besiegt, sprengt nicht weiter)
    const qu=hat(held,'quell');if(qu&&!held.down&&!held.gone&&held.hp<held.maxhp){held.hp=Math.min(held.maxhp,held.hp+held.maxhp*.02*qu);zeig(held,'wquell',m.x,m.y,m.r||9)}
    const se=p.isHero&&!(o&&o.seele)?hat(p,'seele'):0;if(se){const R=44+6*se;zeig(p,'wseele',m.x,m.y,R,0,true);ev({k:'sfx',s:'heavy'});for(const q of feind())if(q!==m&&q.hp>0&&q.act!=='die'&&ab(q,m)<R+(q.r||9)*.5)nebenbei(p,q,13*se*kraft(),{seele:1,kb:2,sx:m.x,sy:m.y})}
    const n=hat(held,'gold'),g=(G[held.slot]|0)-g0;if(n&&g>0){SURV.geld(held.slot,Math.ceil(g*.5*n));zeig(held,'wgold',m.x,m.y,m.r||9,0,true)}}
   if(!p.isHero||o&&(o.ware||o.dt))return d;const lebt=m.act!=='die'&&m.hp>0;
   const b=hat(p,'flamme');if(b&&lebt){if(!(m.brT>0))zeig(p,'wbrand',m.x,m.y,m.r||9,1);m.brT=180;m.brS=p.slot;m.brN=b}
   const e=hat(p,'frost');if(e&&lebt){if(!(m.slow>0))zeig(p,'wfrost',m.x,m.y,m.r||9,0);m.slow=Math.max(m.slow||0,(m.boss?45:90)*e);if(!m.boss&&(m.frN=(m.frN|0)+1)>=(e>1?4:5)){m.frN=0;m.frz=Math.max(m.frz||0,45);zeig(p,'wfrost',m.x,m.y,(m.r||9)+8,1,true);ev({k:'sfx',s:'freeze'})}}
   const h=hat(p,'hammer');if(h&&!(o&&o.chain)&&++p.haN>=3){p.haN=0;const w=kraft(),R=48;zeig(p,'wblitz',m.x,m.y,R,h>1?1:0,true);ev({k:'sfx',s:'zap'});for(const q of SURV.alle())if(q!==m&&ab(q,m)<R)nebenbei(p,q,11*h*w,{kb:2,sx:m.x,sy:m.y});if(lebt)nebenbei(p,m,16*h*w)}
   return d}}
 // Schutzgeist: ein Monstertreffer prallt ab
 {const u0=hurtP;hurtP=function(p,dmg,src){if(an()&&p&&p.isHero&&p.spR&&src&&src.mon&&!(p.inv>0)&&!p.down&&!p.gone){p.spR=0;p.spT=0;p.inv=20;zeig(p,'wgeist',p.x,p.y,30,Math.round(Math.atan2((src.y-p.y)*YS,src.x-p.x)*100)/100,true);ev({k:'num',x:r1(p.x),y:r1(p.y-50),v:'ABGEWEHRT',c:'#9fd8ff'});ev({k:'sfx',s:'block'});return}return u0(p,dmg,src)}}
 // TITANENPANZER: wer den Helden wirklich trifft, bekommt es zurueck
 {const u0=hurtP;hurtP=function(p,dmg,src){const n=an()&&p&&p.isHero&&src&&src.mon&&!p.down?hat(p,'panzer'):0,h=p&&p.hp,r=u0(p,dmg,src);if(n&&p.hp<h&&Wv.frame>=(p.tpT|0)){p.tpT=Wv.frame+20;zeig(p,'wpanzer',p.x,p.y,46,0,true);ev({k:'sfx',s:'block'});
   for(const m of feind())if(SURV.lebt(m)&&(m===src||ab(m,p)<46+(m.r||9)*.5))nebenbei(p,m,14*n*kraft(),{kb:m.boss?0:5,sx:p.x,sy:p.y})}return r}}
 // ---------------------------------------------------------- KAUF UND DAUER
 const bis=(p,k)=>p.itB&&p.itB[k]|0,rest=(p,k)=>hat(p,k)?Math.max(0,Math.min(7,bis(p,k)-S().welle)):0;
 HAENDLER.HK.gekauft=(p,D)=>{if(D.w){p.itB=p.itB||{};p.itB[D.k]=Math.max(bis(p,D.k),S().welle)+D.w}
  if(D.k==='trank'){p.hp=p.maxhp;zeig(p,'wtrank',p.x,p.y,26,1,true)}else if(D.k==='spiegel')p.spT=1e4;else if(D.k==='tier')p.tiT=0};
 const leer=(p,k)=>{const D=KAT.find(D=>D.k===k);p.it[k]=0;ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:D.n+' IST LEER',c:'#c8c0b0'})};
 // ---------------------------------------------------------- JEDES BILD (Host)
 const KOM=26;
 function held(p,kampf){const V=Wv;
  // ZEITGLAS: Spezial laedt um die Haelfte oder doppelt so schnell, Ultimate von selbst mit
  const ze=hat(p,'zeit');if(ze){if(p.cd>0&&(ze>1||V.frame%2===0))p.cd--;if(kampf&&V.frame%60===0&&typeof AU!=='undefined')AU.laden(p,1.2*ze)}
  const sg=hat(p,'spiegel');if(sg&&!p.spR&&++p.spT>=420/sg){p.spT=0;p.spR=1}
  const st=hat(p,'stiefel');if(st){if(p.dcd>0&&V.frame%2===0)p.dcd--;const d=p.act==='dash';if(d&&!p.waD)zeig(p,'wstaub',p.x,p.y,24,Math.round((p.aim||0)*100)/100);p.waD=d}
  const tr=hat(p,'trank');if(tr&&V.frame%30===0&&p.hp<p.maxhp){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.005*tr);if(V.frame%120===0)zeig(p,'wtrank',p.x,p.y,20,0)}
  const fe=hat(p,'feder');if(fe>(p.st.phoenix|0)){p.it.feder=p.st.phoenix|0;zeig(p,'wfeder',p.x,p.y,60,0,true)}
  const wut=hat(p,'kelch')&&p.hp<p.maxhp*.4?1:0;if(wut&&!p.waW)zeig(p,'wkelch',p.x,p.y,34,0,true);p.waW=wut;
  if(p.muT>0)p.muT--;
  if(!kampf){p.kmZ=null;return}
  // Fackel und Trommel warten, bis ein Monster nah genug ist
  const nah=R=>Wv.al.filter(m=>SURV.lebt(m)&&m.act!=='rise'&&ab(m,p)<R+(m.r||9));
  const fa=hat(p,'fackel');if(fa&&(p.faT=(p.faT|0)+1)>=420/fa){const L=nah(92);if(L.length){p.faT=0;for(const m of L)m.stun=Math.max(m.stun||0,m.boss?18:55);zeig(p,'wlicht',p.x,p.y,92,0,true);ev({k:'sfx',s:'magic'})}}
  const to=hat(p,'trommel');if(to&&(p.trT=(p.trT|0)+1)>=330/to){const L=nah(70);if(L.length){p.trT=0;for(const m of L){if(!m.boss){const l=ab(m,p)||1,k=m.t==='mon'?6:3;m.kvx=(m.x-p.x)/l*k;m.kvy=(m.y-p.y)/l*k}}zeig(p,'wtrom',p.x,p.y,74,0,true);ev({k:'sfx',s:'heavy'})}}
  // MAHLSTROM: zieht bis vor die Fuesse und friert ein, Bosse werden nur langsam
  const so=hat(p,'sog');if(so&&(p.mhT=(p.mhT|0)+1)>=480/(so>1?1.5:1)){const L=nah(110);if(L.length){p.mhT=0;for(const m of L){if(m.boss){m.slow=Math.max(m.slow||0,90);continue}const d=ab(m,p)||1,k=Math.max(0,Math.min(11,(d-26-(m.r||9))/4));m.kvx=(p.x-m.x)/d*k;m.kvy=(p.y-m.y)/d*k;m.frz=Math.max(m.frz||0,40+20*so)}zeig(p,'wsog',p.x,p.y,110,0,true);ev({k:'sfx',s:'freeze'})}}
  // HIMMELSKOMET: faellt auf das Monster mit dem meisten Leben, Einschlag nach KOM Bildern dort, wo es dann steht
  const ko=hat(p,'komet');if(ko){if(p.kmZ&&--p.kmZ.t<=0){const z=p.kmZ;p.kmZ=null;const w=kraft();for(const m of SURV.alle())if(SURV.lebt(m)&&Math.hypot(m.x-z.x,(m.y-z.y)*YS)<48+(m.r||9)*.5)nebenbei(p,m,46*ko*w,{kb:4,sx:z.x,sy:z.y});ev({k:'sfx',s:'heavy'});ev({k:'shake',v:2})}
   else if(!p.kmZ&&(p.kmT=(p.kmT|0)+1)>=360){let b=null;for(const m of nah(170))if(!b||m.hp>b.hp)b=m;if(b){p.kmT=0;p.kmZ={x:b.x,y:b.y,t:KOM};b.stun=Math.max(b.stun||0,b.boss?0:KOM);zeig(p,'wkomet',b.x,b.y,48,0,true)}}}}
 function brand(){let da=false;for(const m of Wv.al)if(m.brT>0){da=true;break}if(!da)return;for(const m of SURV.alle()){if(!(m.brT>0))continue;const p=Wv.P[m.brS];if(--m.brT%30===0&&p&&!p.gone){zeig(p,'wbrand',m.x,m.y,m.r||9,0);nebenbei(p,m,6*(m.brN||1)*kraft(),{dt:true,kb:0,st:0})}}}
 function schritt(){const V=Wv,s=S(),pause=s.phase==='pause';haken();if(V.phase!=='fight')return;
  if(pause&&V.waW!==s.welle){V.waW=s.welle;for(const p of V.P)if(p&&p.it&&p.itB)for(const k in p.itB)if(hat(p,k)&&s.welle>=p.itB[k])leer(p,k)}
  if(!pause)brand();
  for(const p of V.P){if(!p||p.gone)continue;if(p.it){if(!p.down)held(p,!pause);tierRuf(p)}
   p.wk=p.it?(p.spR?1:0)|(hat(p,'feder')?2:0)|(p.waW&&!p.down?4:0)|rest(p,'trank')<<3|rest(p,'gold')<<6|(p.muT>0&&!p.down?512:0):p.muT>0?512:0}}
 {const s0=stepArena;stepArena=function(){s0();if(an()&&!gast())try{if(Wv.ka)for(const s of[0,1])SDUELL.mit(s,schritt);else schritt()}catch(e){console.error('WAREN',e)}}}

 // ---------------------------------------------------------- BEGLEITER. t = Trefferbild, e = Ende des Angriffs, R = Reichweite, cd = Pause
 // Alle Kumpane rechnen gleich, nur das Bild ist verschieden
 const TIER=Object.fromEntries(CHARS.map((_,ci)=>['kp'+ci,{hp:320,dm:15,sp:1.75,R:15,cd:26,t:10,e:26}]).concat(CHARS.map((_,ci)=>['kp'+ci+'b',{hp:320,dm:15,sp:1.75,R:20,cd:26,t:10,e:26}]),CHARS.map((_,ci)=>['kp'+ci+'c',{hp:320,dm:15,sp:1.8,R:24,cd:26,t:10,e:26}]))),SICHT=150,LEINE=190,WIEDER=600;
 // H3.world rechnet jeden Eintrag allein (V.al = [a]): Monster und Begleiter darum vorher merken, SURV.alle() waere waehrend des Schritts leer
 // PETS: die Begleiter daraus, meist keine oder wenige. So kostet die Zielsuche jedes Monsters keine eigene Liste
 let FELD=[],PETS=[];const lebend=()=>FELD.filter(m=>(m.mon||m.pup)&&m.act!=='die'&&m.hp>0);
 {const w0=H3.world;H3.world=function(){FELD=an()?Wv.al.slice():[];PETS=FELD.filter(a=>a.pet);try{return w0.apply(this,arguments)}finally{FELD=[];PETS=[]}}}
 const art=(p,n)=>'kp'+KUMPAN.nr(p.ci)+(n>2&&KUMPAN.SPEZ3[KUMPAN.nr(p.ci)]?'c':n>1?'b':''),KR=KUMPAN.KRAFT;   // KR: Leben und Biss je Form
 // Zweiter und dritter Kauf: der Kumpan wird an Ort und Stelle zur naechsten Form
 function tierRuf(p){const V=Wv,n=hat(p,'tier');if(!n)return;const i=V.al.findIndex(a=>a.pet&&a.o===p.slot);
  if(i>=0){const a=V.al[i],kind=art(p,n);if(a.kind!==kind&&a.act!=='die'){const hp=Math.round(TIER[kind].hp*KR[n]*(1+S().welle*.1));V.al[i]=Object.assign({},a,{id:++V.mid,kind,act:'rise',at:0,cd:20,sk:60,hp,maxhp:hp,zl:null,flash:0});zeig(p,'wevo',a.x,a.y,34,0,true);ev({k:'num',x:r1(a.x),y:r1(a.y-52),v:KUMPAN.spez(p.ci,kind).n.toUpperCase()+'!',c:'#ffe08a'});ev({k:'sfx',s:'lvl'})}return}
  if(p.tiT>0&&--p.tiT>0||p.down)return;
  const kind=art(p,n),K=TIER[kind],x=p.x+p.f*4,y=p.y+26,ok=SURV.frei(x,y),hp=Math.round(K.hp*KR[n]*(1+S().welle*.1));
  V.al.push({id:++V.mid,kind,o:p.slot,pet:1,knecht:1,t:'knecht',team:p.team,x:ok?x:p.x,y:ok?y:p.y,z:hz(p),f:p.f,vx:0,vy:0,act:'rise',at:0,cd:20,sk:90,hp,maxhp:hp,sp:K.sp,r:8,life:1e9,flash:0});
  ev({k:'puff',x:r1(x),y:r1(y-8),c:'#ffe0b0',n:14});ev({k:'sfx',s:'summon'})}
 const SP=KUMPAN.regeln({ab,hz,lebend,kraft,zeig}),frei=(x,y)=>!!Wv.kp||SURV.frei(x,y);
 const wird=(a,act)=>{if(a.act!==act){a.act=act;a.at=0}};
 function tier(a){const V=Wv,o=V.P[a.o],K=TIER[a.kind],n=o?hat(o,'tier'):0;a.at++;if(a.cd>0)a.cd--;if(a.sk>0)a.sk--;if(a.flash>0)a.flash--;
  if(!o||o.gone||!n){a.raus=1;return}
  if(a.act==='die'){if(a.at>30){a.raus=1;o.tiT=WIEDER-30}return}
  if(a.act==='rise'){if(a.at>24)wird(a,'idle');return}
  a.z=Wv.kp?0:K3D.hAt(a.x,a.y);const mx=Math.round(K.hp*KR[n]*(1+S().welle*.1));if(mx>a.maxhp){a.hp+=mx-a.maxhp;a.maxhp=mx}
  if((V.frame+a.id)%30===0&&S().phase==='pause')a.hp=Math.min(a.maxhp,a.hp+a.maxhp*.05);
  if(a.act==='special'){if(!SP.schritt(a,o))wird(a,'idle');return}
  let m=a.zl;if(!m||m.act==='die'||!(m.hp>0)||ab(m,o)>LEINE||(V.frame+a.id)%20===0){m=null;let bd=SICHT;for(const q of lebend()){if(q.act==='rise'||ab(q,o)>LEINE)continue;const d=ab(a,q)+(Math.abs(hz(q)-a.z)>16?50:0);if(d<bd){bd=d;m=q}}a.zl=m}
  if(a.act==='light'){if(m&&a.at<=K.t)SP.blick(a,SP.richt(a,m));if(a.at===K.t)beisst(a,o,m,K,n);if(a.at>=K.e)wird(a,'idle');return}
  const act=a.act,at=a.at,lauf=(x,y,s)=>{a.act='walk';if(Wv.kp){const w=Math.atan2((y-a.y)*YS,x-a.x);a.x+=Math.cos(w)*s;a.y+=Math.sin(w)*s/YS;a.f=Math.cos(w)<0?-1:1}else SURV.lauf(a,x,y,s);a.at=act==='walk'?at:0};
  if(m&&n>1&&!(a.sk>0)&&SP.start(a,o,m))return;
  if(m){a.hx=undefined;const d=ab(a,m),R=K.R+(m.r||9);if(d<=R&&Math.abs(hz(m)-a.z)<=18){a.f=m.x>a.x?1:-1;if(a.cd<=0){wird(a,'light');a.cd=K.cd+K.e;SP.blick(a,SP.richt(a,m))}else wird(a,'idle')}else lauf(m.x,m.y,K.sp);return}
  // kein Monster: neben dem Helden bleiben, steht er still, sitzt das Tier (Haltung in begleiter3d.js ab at 40)
  // Platz neben dem Helden (nie zwischen Kamera und Held, die Kamera schaut laengs): die Seite, auf der das Tier schon ist, sonst die freie
  let sy=a.y<o.y?-1:1;const ort=Wv.kp&&Wv.kp.ort,x=ort?ort[0]:o.x+o.f*4;if(!frei(x,o.y+sy*27))sy=-sy;const y=ort?ort[1]:o.y+sy*27,d=Math.hypot(x-a.x,(y-a.y)*YS);
  if(d>(a.act==='walk'?8:26)&&!(a.hx!==undefined&&Math.hypot(o.x-a.hx,o.y-a.hy)<8)){a.hx=undefined;lauf(x,y,d>90?K.sp*1.5:K.sp);
   if(act!=='walk'||d<a.nah-1){a.nah=d;a.fest=0}else if(++a.fest>40&&d<60){a.hx=o.x;a.hy=o.y;wird(a,'idle')}}   // Platz zugestellt (kommt nicht mehr naeher): warten, bis der Held weitergeht, statt auf der Stelle zu traben
  else wird(a,'idle')}
 function beisst(a,o,m,K,n){const src={x:a.x,y:a.y,z:a.z,o:a.o,st:{},t:'bau',bau:1},dm=K.dm*KR[n]*kraft(),los=(q,x)=>hitArena(src,q,dm,Object.assign({chain:true,sx:a.x,sy:a.y},x));
  if(!m||ab(a,m)>K.R+(m.r||9)+10)return;los(m,{kb:1.5});zeig(o,'wbiss',m.x,m.y,8,Math.round(Math.atan2((m.y-a.y)*YS,m.x-a.x)*100)/100);ev({k:'sfx',s:'hit'})}
 {const u0=updAllies;updAllies=function(...r){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].pet){const a=V.al[0];tier(a);if(a.raus)V.al=[];return}return u0(...r)}}
 // Monster sehen den Begleiter als Ziel, wenn er deutlich naeher ist als Held, Bau oder Truppe (survival_bau.js setzt SURV.ziel beim ersten Rundenstart, danach haengt sich das hier davor)
 const da=a=>a.pet&&!a.down&&a.act!=='die'&&a.act!=='rise'&&a.hp>0;
 function haken(){if(SURV._pet||typeof BAU!=='undefined'&&!SURV._bau)return;SURV._pet=1;const z0=SURV.ziel||SURV.naechster,t0=SURV.treffer;
  SURV.ziel=m=>{let b=z0(m);const L=FELD.length?PETS:Wv.al;if(!L.length)return b;let bd=b?ab(m,b):1e9;for(const a of L){if(!da(a))continue;const d=ab(m,a)+30+(Math.abs(hz(a)-hz(m))>16?60:0);if(d<bd){bd=d;b=a}}return b};
  SURV.treffer=(m,p,dmg,o)=>{if(!p||!p.pet)return t0(m,p,dmg,o);if(Wv.phase!=='fight'||!(dmg>0)||!da(p))return 0;p.hp-=dmg;p.flash=5;if(p.hp<=0){p.hp=0;p.act='die';p.at=0;p.down=true;ev({k:'puff',x:r1(p.x),y:r1(p.y-10),c:'#ffe0b0',n:16});ev({k:'num',x:r1(p.x),y:r1(p.y-40),v:'KOMMT GLEICH WIEDER',c:'#ffd8a0'})}return dmg}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(an()){haken();Wv.waW=0}return r}}
 {const d0=drawAlly;drawAlly=function(a){if(a&&TIER[a.kind])return;return d0(a)}}   // keine 2D-Figur: Survival gibt es nur in 3D

 // ---------------------------------------------------------- ONLINE: swk = je Platz p.wk, nur wenn einer Waren hat. Begleiter kommen als normale Zeile in al, hier bekommen sie ihre Schalter zurueck
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&Wv.P.some(p=>p&&p.wk))o.swk=Wv.P.map(p=>p&&p.wk|0);return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!V.srv)return;V.P.forEach((p,s)=>{if(p)p.wk=d.swk&&d.swk[s]|0});for(const a of V.al)if(TIER[a.kind]&&!a.mon){a.pet=1;a.knecht=1;if(a.act==='light'||a.act==='special'){a.mv=1;a.aim=Math.atan2((a.ty-a.y)*YS,a.tx-a.x)}}}}

 // Vorschau in der Heldenwahl (vorschau.js): ein Schritt des Kumpans a gegen Uebungspuppen, in einer Welt mit Wv.kp statt Wv.srv
 function probe(a,L){FELD=L;try{tier(a)}finally{FELD=[]}}

 return{LA,TIER,SPEZ:KUMPAN.SPEZ,probe,mut:p=>!!(p.wk&512),schritt,rest:(p,k)=>(p.wk|0)>>(k==='trank'?3:6)&7,bereit:p=>!!(p.wk&1),feder:p=>!!(p.wk&2),wut:p=>!!(p.wk&4)}})();
