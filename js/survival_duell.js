// Fallen Thrones - SURVIVAL GEGENEINANDER (Duell): Regeln, Ablauf, Computer-Gegner, Online. Anzeige und SCHICKEN: survival_duell_bild.js. Karte: karten_survival.js (DUELL), Tore karten_tore.js.
// Zwei Seiten, jede auf ihrer Haelfte EINER Karte. Dieselbe Welle fuer beide zur selben Zeit. Besiegte Monster geben SEELEN, damit schickt man dem Gegner in der Pause Monster. Wer laenger durchhaelt, gewinnt.
// Wv.du (nur in diesem Modus da) = {sl:[Seite je Platz], s:[Seite0,Seite1], see:[Seelen je Platz], q:[geschickte Monster fuer die naechste Welle], n: Spieler je Seite, sieg:-2 laeuft, -1 unentschieden, sonst Seite}
//  Seite = {warte,uebrig,tot,kills,n,boss (wie Wv.srv, je Seite), done (Welle geschafft), ge:[angekuendigte], spT,schub,rz}. p.side = Seite des Helden (cfg.srv.du je Platz).
// Der Trick: das ganze Survival rechnet mit EINEM Wv. Hier wird Wv reihum auf eine Seite verkleinert (nimm), der alte Code laeuft, danach wird wieder zusammengesetzt (voll).
//  In der Sicht einer Seite stehen in Wv.P (andere Plaetze null), al, bau, proj, bfl, hdl und den Feldern FE von Wv.srv nur ihre Sachen. Darum suchen Monster, Bauten, Truppen und Thronling nur dort.
//  Wo jemand steht, sagt y: obere Haelfte = 0, untere = 1. Der Graben dazwischen ist breiter als jede Reichweite.
// VORTEILSZEIT: Hat eine Seite ihre Welle geschafft und die andere noch nicht, steht in ihrer Sicht (nimm) Wv.srv.phase auf 'pause'. Dadurch gehen Bauen, Ausbau und Haendler dort schon wie in der Pause, die wahre Phase sagt echt().
// IN DER WELLE SCHICKEN: Ist die Gegnerseite noch im Kampf, kommen die Monster sofort in ihre laufende Welle (Q.ge mit l:1), sonst in ihre naechste (D.q mit f:1, nicht zuruecknehmbar). Die kleine Karte dazu: survival_duell_karte.js
// ZUSCHAUEN (survival_duell_bild.js): wer gerade beim Gegner zusieht, dessen Held kaempft allein weiter (Q.au je Platz, allein/selbst). Er laeuft, weicht aus und schlaegt normal zu, ohne SCHWER, SPEZIAL und ULTI. Wunsch des Gasts: {t:'sda',v}.
// Schnappschuss: o.sd (packe/lies), geschickte Monster tragen ge (survival_netz.js, Bit 16), die Bodenkreise sind Geschosse a_dseele. Wuensche der Gaeste: {t:'sds',i,x,y} schicken, {t:'sdz',id} zuruecknehmen.
// ARENA-KAMPF (du.ar, zweite Spielart, survival_duell_arena.js): nichts wird geschickt, eine gefallene Seite steht in der Pause wieder auf, nach jeder vierten Welle treffen sich beide Seiten in der 3-gegen-3-Arena (Wv.ka). Dort sagt der Besitzer, wo jemand hingehoert, nicht y.
// Alle Zahlen hier oben sind gerechnete Startwerte (kein Balance-Test).
// =====================================================================================
const SDUELL=(()=>{
 const YS=1.25,FARB='#c79bff';
 // ---------------------------------------------------------- WERTE
 const PAUSE=30*60,ERST=300;            // Pause 30 s (Zeit zum Schicken), vor der ersten Welle 5 s
 const WARTEN=90*60;                    // haelt ein Rest die andere Seite laenger als 90 s auf, beginnt die Pause trotzdem (der Rest laeuft weiter mit)
 const REST=2,RESTZEIT=8*60;            // wie SWEL: hoechstens 2 Nachzuegler halten die Seite 8 s auf
 const AB=7;                            // die ersten Wellen sind leichter (Welle 1 rund die Haelfte), ab der Welle nach AB wird es schnell haerter: (1+k)^(n-AB). Leben k .16, Schaden k .1. Ziel: 8 bis 12 Minuten, also Welle 8 bis 11
 const haerte=(n,k)=>n<AB?1-(AB-n)*k*.5:Math.pow(1+k,n-AB);
 const DECKEL=[9,12];                   // Monster zugleich je Seite (Handy, Computer). Geschickte kommen zusaetzlich
 const SEELE={kill:1,schwer:2,mini:5,boss:8,elite:2,welle:n=>4+n};   // je Monster (Schwarm die Haelfte, Elite mal 2), je geschaffter Welle fuer jeden Spieler
 // Was man schicken kann, je Welt neun Sorten, von leicht bis zum Boss: a Art, st 1 Elite, 2 Mini-Boss (BOSSE.mini), 3 Boss, z wie viele auf einmal, p Preis in Seelen, ab Welle (die Welle, in der sie kommen)
 const SORTEN=[[{a:'graete',z:3,p:4,ab:1,n:'SCHWARM'},{a:'krebs',z:1,p:5,ab:1,n:'EINSIEDLER'},{a:'krabbe',z:1,p:7,ab:1,n:'KRABBE'},{a:'aal',z:1,p:8,ab:3,n:'BLITZAAL'},{a:'ritter',z:1,p:14,ab:4,n:'RITTER'},{a:'hai',z:1,p:20,ab:5,n:'HAIKRIEGER'},{a:'ritter',z:1,p:32,ab:5,st:1,n:'ELITE'},{a:'mritter',z:1,p:60,ab:5,st:2,n:'MINI-BOSS'},{a:'kraken',z:1,p:120,ab:6,st:3,n:'BOSS'}],
  [{a:'glutling',z:3,p:4,ab:1,n:'SCHWARM'},{a:'blaeher',z:1,p:5,ab:1,n:'LAVABLASE'},{a:'kettenhund',z:1,p:7,ab:1,n:'KETTENHUND'},{a:'schamane',z:1,p:8,ab:3,n:'SCHAMANE'},{a:'golem',z:1,p:14,ab:4,n:'GOLEM'},{a:'henker',z:1,p:20,ab:5,n:'HENKER'},{a:'golem',z:1,p:32,ab:5,st:1,n:'ELITE'},{a:'obsidian',z:1,p:60,ab:5,st:2,n:'MINI-BOSS'},{a:'titan',z:1,p:120,ab:6,st:3,n:'BOSS'}]];
 // Keine Obergrenze: man schickt so viel, wie die Seelen reichen (Wunsch des Nutzers 23.12.2026). Was nicht mehr auf die Seite passt, wartet und rueckt nach
 const SPERRE=10;                       // in der Welle: so viele Bilder zwischen zwei Sendungen eines Spielers, nur gegen Doppeltipps
 const ZUSATZ=4;                        // Geschickte warten, bis auf der Seite weniger als DECKEL + ZUSATZ Monster stehen (sie kommen vor den uebrigen der Welle dran)
 const VOR=90,FERN=60,ABBAU=16;         // Bodenkreis 1,5 s vorher, Mindestabstand zum Helden, Mindestabstand zur Mitte eines Baus
 // ---------------------------------------------------------- SEITEN
 const LI=['al','bau','proj','bfl'],FE=['warte','uebrig','tot','kills','n','boss'];
 let AKT=-1,F=null;                     // AKT: gerade sichtbare Seite, -1 = alles. F: was dafuer beiseite liegt
 const da=()=>!!(Wv&&Wv.du&&Wv.srv),gast=()=>NET.role==='guest';
 const halb=o=>Wv.ka?SDARENA.seite(o):o.y<K3D.M.h/2?0:1,alleP=()=>AKT>=0?F.P:Wv.P;
 const ich=()=>Wv&&Wv.du&&Wv.du.sl[mySlot()]===1?1:0,seite=s=>alleP().filter(p=>p&&p.side===s);
 function nimm(s,mit=-1){if(AKT===s&&F.mit===mit)return;if(AKT>=0)voll();const V=Wv,M=K3D.M,S=V.srv,Q=V.du.s[s];if(!M||!M.nischen&&!V.ka)return;
  F={V,M,P:V.P,L:{},S:{},hdl:V.hdl,ha:M.haendler,st:M.start,mit};
  V.P=V.P.map((p,i)=>p&&(p.side===s||i===mit)?p:null);for(const k of LI){const L=V[k];if(!L)continue;const a=[],b=[];for(const o of L)(halb(o)===s?a:b).push(o);V[k]=a;F.L[k]=b}
  const kampf=S.phase==='kampf'||S.phase==='boss';if(kampf&&Q.done){F.ph=S.phase;S.phase='pause'}
  if(V.ka)V.al=V.al.concat(SDARENA.schein(1-s,F.P,F.L.bau||[],F.L.al));   // Arena-Kampf: die Gegner stehen als Monster da
  else{if(V.hdl)V.hdl=kampf&&!Q.done?null:s?Object.assign({},V.hdl,{y:M.h-V.hdl.y}):V.hdl;M.haendler=M.nischen[s];M.start=M.starts[s]}F.h1=V.hdl;
  for(const k of FE){F.S[k]=S[k];S[k]=Q[k]}AKT=s}
 function voll(){if(AKT<0)return;const{V,M,L}=F,s=AKT,S=V.srv,Q=V.du.s[s];AKT=-1;V.P=F.P;if(F.ph&&S.phase==='pause')S.phase=F.ph;if(V.ka)V.al=V.al.filter(a=>!a.kh);
  for(const k of LI){if(!V[k])continue;const b=L[k]||[];V[k]=s?b.concat(V[k]):V[k].concat(b)}
  if(V.hdl===F.h1)V.hdl=F.hdl;M.haendler=F.ha;M.start=F.st;for(const k of FE){Q[k]=S[k];S[k]=F.S[k]}F=null}
 // fn in der Sicht der Seite s, danach wieder wie vorher
 function mit(s,fn){const a=AKT,m=F?F.mit:-1;nimm(s);try{return fn()}finally{if(a>=0)nimm(a,m);else voll()}}
 const echt=()=>F&&F.ph||Wv.srv.phase,laeuft=()=>{const p=echt();return p==='kampf'||p==='boss'};
 // Vorteilszeit der Seite s: ihre Welle ist geschafft, die andere kaempft noch. markt: laeuft sie irgendwo (survival_handel.js fragt das mit dem ganzen Wv, damit der Haendler bleibt)
 const frueh=(s=ich())=>da()&&Wv.phase==='fight'&&laeuft()&&!!Wv.du.s[s].done&&!Wv.du.s[1-s].done,markt=()=>da()&&AKT<0&&laeuft()&&Wv.du.s.some(q=>q.done);
 // Bedienung, die ausserhalb des Schritts fragt (Finger, Kamera), sieht in der Vorteilszeit die eigene Seite
 const eigen=fn=>AKT<0&&frueh()?mit(ich(),fn):fn();
 // ---------------------------------------------------------- EINHAENGEN: Held, Bot, Welt, Treffer und Wuensche je Seite, alles andere mit dem ganzen Wv
 const host=()=>da()&&!gast();
 {const s0=stepArena;stepArena=function(){if(!da()||Wv.phase!=='fight')return s0();try{nimm(ich());s0()}finally{voll()}if(host())zweiter()}}   // Bedienung (laeuft vor dem Kern) sieht nur die eigene Seite
 {const e0=arEnemies;arEnemies=function(){if(!host())return e0();voll();e0();const V=Wv;V.en=V.en.map((L,i)=>{const p=V.P[i];return!p||!L?[]:V.ka?L.filter(m=>!m.isHero&&!m.trp).concat(SDARENA.schein(1-p.side,V.P,V.bau||[],V.al)):L.filter(m=>halb(m)===p.side)})}}   // ab hier (Kern, Netz, Haendler, Waren) ist alles da
 // Zuschauer: der Computer (botIn) steuert den Helden, aber nur Laufen, Ausweichen und normaler Angriff. Fuer die Dauer der Frage gilt er als Bot, sonst sucht SBOT kein Ziel fuer ihn
 const zuseher=p=>!!p&&!p.bot&&!!Wv.du.au[p.slot]&&laeuft()&&!Wv.du.s[p.side].done;
 function selbst(p){const b=p.bot;let o;p.bot=true;try{o=botIn(p)}finally{p.bot=b}return{ax:o.ax||0,ay:o.ay||0,zx:o.zx,zy:o.zy,light:!!(o.light||o.heavy||o.special),dash:!!o.dash}}
 // Der eigene Spieler schaut zu (v 1) oder ist zurueck (v 0). Der Gast fragt nach, bis der Schnappschuss des Hosts stimmt
 let auT=-99,auV=0;function allein(v){const D=Wv.du,s=mySlot();v=v?1:0;if(!gast()){D.au[s]=v;return}if((D.au[s]|0)===v&&auV===v||auV===v&&tick-auT<30)return;auV=v;auT=tick;sendHost({t:'sda',v})}
 {const h0=H3.hero;H3.hero=function(p,i){return host()?mit(p.side,()=>h0(p,zuseher(p)&&!(p.stun>0)?selbst(p):i)):h0(p,i)}}
 {const b0=botIn;botIn=function(p){return host()?mit(p.side,()=>b0(p)):b0(p)}}
 {const h0=hitArena;hitArena=function(p,m,b,o){return host()&&AKT<0&&m?mit(halb(m),()=>h0(p,m,b,o)):h0(p,m,b,o)}}
 // Weltschritt je Seite. Die Wegfindung hat je Bild nur zwei neue Felder frei: jede Seite bekommt ihre eigenen zwei. Zuender der Faesser laufen nur auf ihrer Seite
 {const w0=H3.world;H3.world=function(){if(!host())return w0.apply(this,arguments);for(const s of[0,1]){const Z=[];for(const b of Wv.bar)if(b.fuse>0&&(Wv.ka||halb(b)!==s)){Z.push([b,b.fuse]);b.fuse=0}
   nimm(s);try{H3.nav().fr=-1;w0()}finally{voll();for(const[b,f]of Z)b.fuse=f}}}}
 {const h0=onHostData;onHostData=function(s,d){if(!host()||!alleP()[s])return h0(s,d);if(d&&d.t==='sds')return void schicke(s,d.i|0,+d.x,+d.y);if(d&&d.t==='sdz')return void zurueck(s,d.id|0);if(d&&d.t==='sda')return void(Wv.du.au[s]=d.v?1:0);
   if(d&&/^s[a-z]{2,3}$/.test(d.t||'')&&d.t!=='srd')return mit(alleP()[s].side,()=>h0(s,d));return h0(s,d)}}   // Survival-Wuensche (bauen, kaufen, Truppen) in der Sicht der Seite
 // Ereignisse tragen die Seite, auf der sie passieren. Bild, Ton und Wackeln der anderen Seite faellt weg
 {const v0=ev;ev=function(e){if(AKT>=0&&e&&e.sd==null&&da()&&!Wv.ka)e.sd=AKT;return v0(e)}}
 // Wer zuschaut, sieht und hoert die andere Seite. Ansagen (srv) gelten immer der eigenen
 let SEHE=-1;const sehe=s=>{SEHE=s};
 {const x0=execEvent;execEvent=function(e){if(e&&e.sd!=null&&da()&&e.sd!==(SEHE>=0&&e.k!=='srv'?SEHE:ich()))return;return x0(e)}}
 // Der Haendler steht auf beiden Seiten: ein zweites Bild derselben Figur (survival_handel.js raeumt beide weg)
 function zweiter(){const V=Wv;if(!V||!V.hdl||!V.al)return;const q=V.al.find(a=>a.hd);if(!q)return;const alle=!laeuft();
  for(const s of[0,1]){const h=V.al.some(a=>a.hd&&halb(a)===s),soll=alle||V.du.s[s].done;if(soll&&!h)V.al.push(Object.assign({},q,{id:++V.mid,y:halb(q)===s?q.y:K3D.M.h-q.y}));else if(h&&!soll)V.al=V.al.filter(a=>!(a.hd&&halb(a)===s))}}
 // Der Haendler kommt je Seite, sobald sie fertig ist, mit Waren fuer ihre Helden. Was da schon gekauft wurde, bleibt in der gemeinsamen Pause gekauft
 function haendler(s){const V=Wv,A=V.hdl&&V.hdlW===V.srv.welle?V.hdl.A:null;mit(s,()=>{V.hdlW=-1;HAENDLER.schritt()});V.srv.pt=0;const h=V.hdl;if(!h)return;h.y=K3D.M.nischen[0][1];if(A)h.A=h.A.map((a,i)=>a||A[i]||0)}
 {const d0=SURV.deckel;SURV.deckel=()=>{const n=d0?d0():99;return da()?Math.min(n,DECKEL[(K3D.handy&&K3D.handy())||TOUCH.on?0:1]):n}}
 // Geld eines Computer-Helden, auf dessen Seite kein Mensch steht, behaelt er selbst
 const mensch=s=>seite(s).some(p=>!p.bot&&!p.gone);
 {const g0=SBOT.geld;SBOT.geld=(s,n)=>{if(!da())return g0(s,n);const p=alleP()[s];return p&&p.bot&&!mensch(p.side)?false:g0(s,n)}}
 // ---------------------------------------------------------- SEELEN
 function gib(s,n,x,y){const D=Wv.du,p=alleP()[s];if(!p||p.gone||D.ar||!(n>0))return;let L=[p];if(p.bot){const M=seite(p.side).filter(q=>!q.bot&&!q.gone);if(M.length)L=M}
  for(const q of L){const a=D.see[q.slot],b=D.see[q.slot]=a+n/L.length,g=Math.floor(b)-Math.floor(a);if(g>0)ev({k:'num',x:r1(x??q.x),y:r1((y??q.y)-46),v:'+'+g,c:FARB,sd:q.side})}}
 function kill(m,k){if(!da()||Wv.du.ar)return;const K=SURV.W(m.art);let n=m.boss?SEELE.boss:m.mini?SEELE.mini:m.t==='mons'?SEELE.schwer:SEELE.kill;if(K.gruppe)n*=.5;if(m.el&&!m.boss&&!m.mini)n*=SEELE.elite;if(k)gib(k.slot,n,m.x,m.y)}
 // ---------------------------------------------------------- SCHICKEN
 const sorten=()=>SORTEN[Wv.srv.w]||SORTEN[0],seelen=s=>Math.floor(Wv.du.see[s]||0),meine=s=>Wv.du.q.filter(q=>q.o===s);
 // Naechste Stelle auf der Haelfte z, an der ein Monster stehen kann, oder null. bau: Bauten dieser Seite (Mindestabstand zur Mitte)
 function stelle(x,y,z){const M=K3D.M,G=H3.nav(),mi=M.h/2;if(!(x===x&&y===y))return null;const ok=(u,v)=>u>14&&u<M.w-14&&v>12&&v<M.h-12&&(v<mi?0:1)===z&&G.reach[K3D.idx(u,v)]&&!H3.bl(u,v,1e9)&&!H3.objAt(u,v)&&!(Wv.bau||[]).some(b=>b.hp>0&&Math.hypot(b.x-u,(b.y-v)*YS)<ABBAU);
  if(ok(x,y))return[Math.round(x),Math.round(y)];for(let r=5;r<=34;r+=5)for(let i=0;i<14;i++){const a=i/14*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(ok(u,v))return[Math.round(u),Math.round(v)]}return null}
 // Kommt eine Sendung von Spieler s sofort? Nur wenn drueben noch gekaempft wird. zielW: die Welle, in der sie kommt. schon: wie oft er dafuer schon geschickt hat
 const sofort=s=>laeuft()&&!Wv.du.s[1-Wv.du.sl[s]].done,zielW=s=>Wv.srv.welle+(sofort(s)?0:1);
 const wartend=z=>{const Q=Wv.du.s[z];return gast()?Q.wart|0:Q.ge.length};   // Geschickte, die auf der Seite z noch auf Platz warten
 // Darf Spieler s Sorte i schicken? '' = ja, sonst der Grund
 function darf(s,i){const V=Wv,S=V.srv,K=sorten()[i];if(!K||V.du.ar||V.phase!=='fight'||S.phase==='aus')return'JETZT NICHT';if(zielW(s)<K.ab)return'AB WELLE '+K.ab;if(seelen(s)<K.p)return'BRAUCHE '+K.p;if(laeuft()&&V.du.sp[s]>0)return'ZU SCHNELL';return''}
 function schicke(s,i,x,y){const D=Wv.du,p=alleP()[s];if(!p||p.gone||darf(s,i))return false;const z=1-p.side,k=sorten()[i],o=voll2(()=>stelle(x,y,z));if(!o)return false;D.see[s]-=k.p;const f=laeuft()?1:0;if(f)D.sp[s]=SPERRE;
  if(!sofort(s)){D.q.push({id:D.qid=(D.qid+1)%9e4,o:s,z,i,x:o[0],y:o[1],f});return true}
  voll2(()=>{const Q=D.s[z],L=trupp(k,o[0],o[1],z,1,1);Q.ge.push(...L);Q.tot+=L.length;Q.uebrig+=L.length;mit(z,()=>SURV.ev({a:'schick',n:L.length,l:1,st:k.st|0}))});return true}
 // Die Monster einer Sendung: das erste auf der Stelle, die anderen eng daneben. t Bilder bis zum Bodenkreis, l: in der Welle geschickt
 function trupp(k,x,y,z,t,l){const L=[];for(let i=0;i<k.z;i++){const w=i*2.1,o=i?stelle(x+Math.cos(w)*20,y+Math.sin(w)*16,z):null;L.push({a:k.a,st:k.st|0,x:o?o[0]:x,y:o?o[1]:y,t:t+i*6,l})}return L}
 function zurueck(s,id){const D=Wv.du,k=D.q.findIndex(q=>q.id===id&&q.o===s);if(k<0||echt()!=='pause'||D.q[k].f)return false;D.see[s]+=sorten()[D.q[k].i].p;D.q.splice(k,1);return true}
 const voll2=fn=>{const a=AKT,m=F?F.mit:-1;voll();try{return fn()}finally{if(a>=0)nimm(a,m)}};
 // Wunsch des eigenen Spielers (Gast: an den Host)
 function wunsch(i,x,y){const s=mySlot();if(gast()){if(darf(s,i))return false;sendHost({t:'sds',i,x:Math.round(x),y:Math.round(y)});return true}return schicke(s,i,x,y)}
 function weg(id){if(gast()){sendHost({t:'sdz',id});return true}return zurueck(mySlot(),id)}
 // Zu nah an einem Helden? Dann in die Richtung weg von ihm, bis FERN (in der Sicht der Seite)
 function abseits(x,y,z,FERN){const nah=(u,v)=>SURV.helden().some(p=>Math.hypot(p.x-u,(p.y-v)*YS)<FERN);if(!nah(x,y))return[x,y];const h=SURV.helden().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0],w0=Math.atan2((y-h.y)*YS,x-h.x);
  for(const r of[FERN+8,FERN+30,FERN+60])for(const w of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]){const q=stelle(h.x+Math.cos(w0+w)*r,h.y+Math.sin(w0+w)*r/YS,z);if(q&&!nah(q[0],q[1]))return q}return[x,y]}
 // col: Sorte + 1, so weiss auch der Gast, welche Figur dort herunterfaellt (survival_duell_geist.js).
 // Der Bodenkreis laeuft als Geschoss (steht so im Schnappschuss, Mitspieler vom Computer weichen aus), am Ende steigt das Monster heraus
 function warne(g,s){const K=SURV.W(g.a),[x,y]=abseits(g.x,g.y,s,FERN+(K.boss?35:0)),h=Wv.P.find(p=>p);if(!h)return;Wv.proj.push({t:'a_dseele',x,y,vx:0,vy:0,age:0,r:16+(K.r||9),la:VOR,o:h.slot,col:1+sorten().findIndex(k=>k.a===g.a&&(k.st|0)===(g.st|0)),z:K3D.hAt(x,y),k3:0,hs:[],art:g.a,st:g.st|0});ev({k:'sfx',s:'s_ruf',x,y})}
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA;
  UPD.a_dseele=(q,o,k)=>{if(k<(q.la||VOR))return;q.dead=true;if(!host()||!q.art)return;{const m=SURV.spawn(q.art,halb(q)*2,q.st===1||q.st===2?1:0,{x:q.x,y:q.y});if(m&&q.st===2&&typeof BOSSE!=='undefined')BOSSE.mini(m)}ev({k:'ring',x:q.x,y:q.y,r:q.r+10,c:FARB});for(const d of[1,-1])ev({k:'dust',x:r1(q.x),y:r1(q.y),d});ev({k:'shake',v:[1.5,2,3.5,6][q.st|0]});ev({k:'sfx',s:q.st>1?'heavy':'magic',x:q.x,y:q.y})};
  BILD.a_dseele={B:q=>q.r+4,H:null,b:(q,k)=>{const u=Math.min(1,k/(q.la||VOR)),p=.5+.5*Math.sin(k*.35);oval(q.x,q.y,q.r,'#5a1f9a',null,.3+.25*u);oval(q.x,q.y,q.r*u,'#a45cff',null,.5);oval(q.x,q.y,q.r,null,FARB,.7+.3*p,3);oval(q.x,q.y,q.r*.62,null,'#f0e0ff',.35+.4*u,1.4)}}}
 // ---------------------------------------------------------- ABLAUF (Host). Wird von survival_wellen.js statt SWEL.step gerufen
 const toreZu=()=>{SURV.ev({a:'zu'});if(typeof TORE!=='undefined')TORE.zu()};
 function los(){const V=Wv,S=V.srv,D=V.du;S.welle++;const L=SWEL.plan(S.welle),B=SWEL.istBoss(S.welle),K=sorten();S.phase=B?'boss':'kampf';S.pt=0;S.rd=[];S.bb=null;S.pz=0;for(const p of V.P)if(p)p.rd=0;
  for(const s of[0,1])mit(s,()=>{Object.assign(S,{warte:L.map(e=>e.slice()),n:0,boss:null});const Q=D.s[s];const re=Q.ge.map((g,i)=>Object.assign(g,{l:0,t:30+i*6}));Object.assign(Q,{done:0,spT:30,schub:0,rz:0,ge:re,dt:0});let t=40;   // re: was beim erzwungenen Wellenende noch wartete
    for(const q of D.q)if(q.z===s){Q.ge.push(...trupp(K[q.i],q.x,q.y,s,t,0));t+=22}
    S.tot=S.uebrig=L.length+Q.ge.length+SURV.zahl();for(const i of new Set(L.map(e=>e[1]%2))){SURV.ev({a:'tor',i:i+s*2});if(typeof TORE!=='undefined')TORE.auf(i+s*2)}
    if(Q.ge.length)SURV.ev({a:'schick',n:Q.ge.length,st:Math.max(...Q.ge.map(g=>g.st|0))})});
  D.sp=V.P.map(()=>0);D.q=[];S.warte=L;SURV.ev({a:B?'boss':'welle',n:S.welle});S.warte=[];ev({k:'sfx',s:'wave'})}
 const auf=P=>{for(const p of P)if(p&&!p.gone&&p.down){const x=p.x,y=p.y;arRespawn(p);if(!K3D.solid(x,y)){p.x=x;p.y=y;H3.place(p)}}};
 // Diese Seite hat ihre Welle geschafft: Lohn, K.o.-Helden stehen auf. Die Pause kommt erst, wenn beide so weit sind
 function geschafft(s){const V=Wv,S=V.srv,Q=V.du.s[s],g=Math.round((10+S.welle*4)*DIFF[S.df].coin);Q.done=1;Q.dt=V.frame;auf(V.P);V.P.forEach((p,i)=>{if(!p||p.gone)return;SURV.geld(i,g);if(!p.bot||!mensch(s))gib(i,SEELE.welle(S.welle))});SURV.ev({a:'seite',n:S.welle});ev({k:'sfx',s:'lvl'})}
 // Ein Schritt der Seite s (in ihrer Sicht)
 function schritt(s){const V=Wv,S=V.srv,Q=V.du.s[s],leb=SURV.zahl();
  if(Q.ge.length){let n=leb;for(const q of V.proj)if(q.t==='a_dseele'&&!q.dead)n++;Q.ge=Q.ge.filter(g=>{if(--g.t>0)return true;if(n>=SURV.MAX()+ZUSATZ){g.t=1;return true}n++;warne(g,s);return false})}
  if(S.warte.length&&leb<SURV.MAX()&&--Q.spT<=0){const e=S.warte.shift(),m=SURV.spawn(e[0],e[1]%2+s*2,e[2]),f=S.warte[0];if(m&&e[2]===2&&typeof BOSSE!=='undefined'&&BOSSE.mini)BOSSE.mini(m);
   if(f&&f[3])Q.spT=4;else{if(Q.schub<=0)Q.schub=3+Math.floor(Math.random()*2+S.welle/6);Q.spT=--Q.schub>0?7+Math.random()*6:Math.max(24,62-S.welle*2)*(.8+Math.random()*.4)/DIFF[S.df].spd}}
  let kr=0;for(const q of V.proj)if(q.t==='a_dseele'&&!q.dead)kr++;S.uebrig=SURV.zahl()+S.warte.length+Q.ge.length+kr;if(Q.done||S.n<=0)return;
  if(S.uebrig===0)geschafft(s);else if(!S.warte.length&&!Q.ge.length&&!kr&&S.uebrig<=REST&&!V.al.some(m=>m.mon&&m.hp>0&&m.act!=='die'&&(m.boss||m.mini))){if(++Q.rz>=RESTZEIT)geschafft(s)}else Q.rz=0}
 function pause(){const V=Wv,S=V.srv;toreZu();SURV.ev({a:'pause',n:S.welle});S.phase='pause';S.pt=PAUSE+(SWEL.istBoss(S.welle)?HAENDLER.EXTRA:0);S.bb=null;S.pz=0;S.boss=null;ev({k:'sfx',s:'ult'});auf(V.P);for(const p of V.P)if(p)p.rd=0}
 const steht=s=>seite(s).some(p=>!p.gone&&!p.down);
 // ARENA-KAMPF: eine Seite faellt in ihrer Welle. Kein Lohn, ihre Monster gehen, die Helden stehen wieder auf. Gewonnen und verloren wird nur in der Arena
 function gefallen(s){const V=Wv,Q=V.du.s[s];mit(s,()=>{const S=V.srv;for(const m of V.al)if(m.mon){if(m.fh)m.fh.weg=V.frame;ev({k:'puff',x:r1(m.x),y:r1(m.y-10),c:'#8a7aa0',n:12})}V.al=V.al.filter(m=>!m.mon);V.proj=V.proj.filter(q=>!q.mon&&q.mid==null);S.warte=[];S.boss=null;S.uebrig=0;Q.ge=[];Q.done=1;Q.dt=V.frame;auf(V.P);SURV.ev({a:'sdaus',s})});ev({k:'sfx',s:'ko'})}
 function step(){voll();if(Wv.ka)return SDARENA.step();const V=Wv,S=V.srv,D=V.du;if(V.phase!=='fight')return;if(D.ar)for(const s of[0,1])if(S.phase!=='pause'&&!D.s[s].done&&!steht(s)&&seite(s).some(p=>!p.gone)){gefallen(s);haendler(s)}const A=steht(0),B=steht(1);
  if(!A||!B){D.sieg=A?0:B?1:D.s[0].uebrig===D.s[1].uebrig?-1:D.s[0].uebrig<D.s[1].uebrig?0:1;D.dauer=V.frame;return SWEL.ende()}
  if(S.phase==='pause'){for(const s of[0,1])mit(s,SZAHL.eichen);SWEL.botsBereit();computer();if(SWEL.alleBereit())S.pt=Math.min(S.pt,60);if(--S.pt<=0){if(D.ar&&SDARENA.dran())SDARENA.start();else los()}return}
  D.sp.forEach((v,i)=>{if(v>0)D.sp[i]=v-1});nebenbei();const vor=D.s.map(q=>q.done);for(const s of[0,1])mit(s,()=>schritt(s));const[a,b]=D.s;
  const ende=a.done&&b.done||(a.done||b.done)&&V.frame-Math.max(a.dt,b.dt)>WARTEN;if(ende)for(const s of[0,1])if(!D.s[s].done)mit(s,()=>geschafft(s));
  for(const s of[0,1])if(D.s[s].done){if(!vor[s])haendler(s);if(!ende)mit(s,SZAHL.eichen)}if(ende)pause()}
 // ---------------------------------------------------------- COMPUTER: baut und schickt nur auf Seiten ohne Menschen (sonst gehoeren Geld und Seelen dem Menschen)
 const BAUPLAN=['arrow','mortar','arrow','spawn','arrow'],LUST=[.55,.8,1],HOECH=[2,4,6];   // LUST: so wahrscheinlich schickt er in einer Pause (LEICHT, NORMAL, SCHWER), HOECH: hoechstens so viele
 function computer(){const V=Wv,S=V.srv,z=S.pz|0;let i=0;for(const p of V.P){if(!p||!p.bot||p.gone||mensch(p.side))continue;const n=i++;if(z===40+n*14||z===70+n*14)mit(p.side,()=>baue(p));if(z===30&&S.welle>0)waechst(p);if(z===100+n*12&&S.welle>0&&Math.random()<LUST[S.df]){sparen(p);wirf(p,Math.ceil(HOECH[S.df]*(.4+Math.random()*.6)))}}}
 // Ab Welle 4 spart er manchmal, bis die Seelen fuer den Boss reichen
 function sparen(p){const D=Wv.du;D.cs[p.slot]=Wv.srv.welle>=4&&(D.cs[p.slot]||Math.random()<.35)?1:0}
 // In der Welle: alle 7 bis 13 s denkt er ans Schicken (halb so gern wie in der Pause). In der Vorteilszeit baut er dreimal
 function nebenbei(){const V=Wv,D=V.du;let i=0;for(const p of V.P){if(!p||!p.bot||p.gone||mensch(p.side))continue;const n=i++,s=p.slot;D.cz[s]=(D.cz[s]??300+Math.random()*300|0)-1;if(D.cz[s]<=0){D.cz[s]=420+Math.random()*360|0;if(Math.random()<LUST[V.srv.df]*.5)wirf(p,1)}
   if(frueh(p.side)){const d=V.frame-D.s[p.side].dt-n*14;if(d===50||d===110||d===200)mit(p.side,()=>baue(p))}}}
 // Ein Held vom Computer zaehlt im gemeinsamen Survival halb (SWEL.team). Hier steht er einem Menschen allein gegenueber: Leben und Schaden so erhoeht, dass das Produkt rund 2 ergibt (LEICHT 1,5, SCHWER 2,9)
 const STARK_=[[1.3,1.15],[1.5,1.35],[1.8,1.6]];
 function staerke(p){const[h,d]=STARK_[Wv.srv.df];p.st.hp*=h;p.st.dmg*=d;recalcHP(p);p.hp=p.maxhp}
 // Er kauft keine Waren beim Haendler: dafuer waechst er je geschaffter Welle etwas (so viel wie eine Ware alle zwei Wellen)
 function waechst(p){p.st.hp*=1.07;p.st.dmg*=1.07;recalcHP(p)}
 // Ein Einkauf: erst neue Bauten bis zur Zahl der Welle, dann Ausbau. Platz zwischen Helden und Toren, wo BAU ihn erlaubt
 function baue(p){const G=Wv.srv.geld[p.slot]|0,B=BAU.meine(p.slot),soll=Math.min(BAUPLAN.length,1+Math.ceil(Wv.srv.welle*.6)),ty=BAUPLAN[B.length];
  if(B.length<soll&&ty&&BAU.preis(ty)<=G){const M=K3D.M,c=M.nischen[p.side][1];for(let i=0;i<30;i++){const x=150+Math.random()*M.w*.45,y=c+(Math.random()-.5)*230;if(!BAU.platz(x,y))return BAU.bauen(p.slot,x,y,ty)}return false}
  const L=B.map(b=>({b,z:BAU.ausZiel(b)})).filter(q=>q.z&&!q.z.voll&&q.z.c<=G).sort((a,b)=>a.z.c-b.z.c);if(!L.length)return false;const{b,z}=L[0],W=SUPG.wege(b);return BAU.ausbau(p.slot,b.id,z.rep?undefined:W[Math.random()*W.length|0])}
 // Seelen ausgeben: lieber teure Sorten, oft direkt neben einen Bau oder dorthin, wo der Gegner steht
 function wirf(p,zahl){const z=1-p.side,K=sorten();for(let n=0;n<zahl;n++){const L=K.map((k,i)=>i).filter(i=>!darf(p.slot,i)&&(!Wv.du.cs[p.slot]||K[i].st===3));if(!L.length)return;const i=L[Math.floor(Math.pow(Math.random(),.6)*L.length)],B=(Wv.bau||[]).filter(b=>b.hp>0&&halb(b)===z),H=seite(z),q=Math.random()<.5&&B.length?B[Math.random()*B.length|0]:H[Math.random()*H.length|0]||{x:200,y:K3D.M.nischen[z][1]},w=Math.random()*6.28,r=q.bau?26:70+Math.random()*60;
   for(let j=0;j<6;j++)if(schicke(p.slot,i,q.x+Math.cos(w+j)*r,q.y+Math.sin(w+j)*r/YS)){if(K[i].st===3)Wv.du.cs[p.slot]=0;break}}}
 // ---------------------------------------------------------- RUNDENSTART: cfg.srv.du = Seite je Platz (0, 1, -1 = Platz leer). Kommt online so beim Gast an
 const leer=()=>({warte:[],uebrig:0,tot:0,kills:0,n:0,boss:null,done:0,ge:[],spT:0,schub:0,rz:0,dt:0});
 // Die Wegfindung kennt nur, was von der blauen Basis aus erreichbar ist: die zweite Haelfte dazu
 function netz2(){const G=H3.nav(),M=K3D.M,a=K3D.idx(M.starts[1][0][0],M.starts[1][0][1]);if(G.reach[a])return;G.reach[a]=1;const q=[a];while(q.length)for(const b of G.fw[q.pop()])if(!G.reach[b]){G.reach[b]=1;q.push(b)}}
 // Die Wellen-Anzeige haengt sich erst beim ersten Bild ein (SHUD.haken), darum erst danach
 let hak=false;function haken(){if(hak)return;hak=true;SHUD.haken();{const f=arEvoHit;arEvoHit=function(q){return eigen(()=>f(q))}}{const f=overlayUp;overlayUp=function(){return eigen(f)}}{const f=btnLayout;btnLayout=function(){return eigen(f)}}}
 {const s0=startArena;startArena=function(cfg){voll();SEHE=-1;auV=0;const du=cfg&&cfg.srv&&cfg.srv.du;if(!du)return s0(cfg);haken();cfg=Object.assign({},cfg,{srv:Object.assign({},cfg.srv,{bt:du.map((d,s)=>d>=0&&!(cfg.hum||[])[s]?1:0)})});   // wer im Duell steht, aber kein Mensch (mehr) ist, wird vom Computer gespielt (auch bei NOCHMAL)
   const k0=K3D.srv,KA=cfg.srv.ka;K3D.srv=KA?w=>K3D.karte(w,false):SRVK.duellNr;let r;try{r=s0(cfg)}finally{K3D.srv=k0}
   const V=Wv;V.P.forEach((p,s)=>{if(p)p.side=du[s]===1?1:0});V.du={sl:V.P.map((p,s)=>du[s]===1?1:0),s:[leer(),leer()],see:V.P.map(()=>0),q:[],qid:0,sp:V.P.map(()=>0),au:V.P.map(()=>0),cz:[],cs:[],n:clamp(Math.max(seite(0).length,seite(1).length),1,3),sieg:-2,dauer:0};if(cfg.srv.ar){V.du.ar=1;V.du.kw=0;V.du.siege=[0,0]}
   if(KA)return r;   // survival_duell_arena.js macht den Rest
   V.srv.pt=ERST;V.srv.rekord=0;V.banner='GEGENEINANDER';V.bsub=V.du.ar?typeof BSTURM!=='undefined'&&BSTURM.gilt()?'WESSEN BURG HAELT STAND?':'WER GEWINNT IN DER ARENA?':'WER HAELT LAENGER DURCH?';netz2();if(!gast())for(const p of V.P)if(p&&p.bot)staerke(p);for(const s of[0,1])mit(s,()=>V.P.forEach(p=>p&&arSpawnPos(p)));return r}}
 // ---------------------------------------------------------- ONLINE: sd = [[uebrig,tot,done,wartende Geschickte] je Seite, Seelen je Platz, geschickte [id,o,i,x,y,f], Sieger, Dauer, Sperre je Platz, Zuschauer je Platz]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&da()){const D=Wv.du;o.sd=[D.s.map(q=>[q.uebrig|0,q.tot|0,q.done|0,q.ge.length]),D.see.map(v=>Math.floor(v)),D.q.map(q=>[q.id,q.o,q.i,q.x,q.y,q.f|0]),D.sieg,D.dauer,D.sp,D.au];if(D.ar)o.sd.push(D.siege,D.kw)}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){voll();g0(d);const V=Wv;if(!V||!V.du)return;V.P.forEach((p,s)=>{if(p)p.side=V.du.sl[s]});if(!d.sd)return;const D=V.du,[S,see,q,sieg,da_,sp,au,siege,kw]=d.sd;D.sp=sp||[];D.au=au||[];if(siege){D.siege=siege;D.kw=kw|0}S.forEach((a,i)=>Object.assign(D.s[i],{uebrig:a[0],tot:a[1],done:a[2],wart:a[3]|0,warte:[]}));D.see=see;D.q=q.map(a=>({id:a[0],o:a[1],i:a[2],x:a[3],y:a[4],f:a[5],z:a[4]<K3D.M.h/2?0:1}));D.sieg=sieg;D.dauer=da_}}
 return{FARB,SORTEN,PAUSE,SPERRE,VOR,sehe,allein,zuseher,wartend,echt,laeuft,frueh,markt,eigen,sofort,zielW,SEELE,da,ich,halb,seite,alleP,nimm,voll,mit,haerte,kill,gib,sorten,seelen,meine,darf,stelle,schicke,zurueck,wunsch,weg,step,steht,auf,mensch,akt:()=>AKT}})();
