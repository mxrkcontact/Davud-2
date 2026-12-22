// Fallen Thrones - SURVIVAL GEGENEINANDER (Duell): Regeln, Ablauf, Computer-Gegner, Online. Anzeige und SCHICKEN: survival_duell_bild.js. Karte: karten_survival.js (DUELL), Tore karten_tore.js.
// Zwei Seiten, jede auf ihrer Haelfte EINER Karte. Dieselbe Welle fuer beide zur selben Zeit. Besiegte Monster geben SEELEN, damit schickt man dem Gegner in der Pause Monster. Wer laenger durchhaelt, gewinnt.
// Wv.du (nur in diesem Modus da) = {sl:[Seite je Platz], s:[Seite0,Seite1], see:[Seelen je Platz], q:[geschickte Monster fuer die naechste Welle], n: Spieler je Seite, sieg:-2 laeuft, -1 unentschieden, sonst Seite}
//  Seite = {warte,uebrig,tot,kills,n,boss (wie Wv.srv, je Seite), done (Welle geschafft), ge:[angekuendigte], spT,schub,rz}. p.side = Seite des Helden (cfg.srv.du je Platz).
// Der Trick: das ganze Survival rechnet mit EINEM Wv. Hier wird Wv reihum auf eine Seite verkleinert (nimm), der alte Code laeuft, danach wird wieder zusammengesetzt (voll).
//  In der Sicht einer Seite stehen in Wv.P (andere Plaetze null), al, bau, proj, bfl, hdl und den Feldern FE von Wv.srv nur ihre Sachen. Darum suchen Monster, Bauten, Truppen und Thronling nur dort.
//  Wo jemand steht, sagt y: obere Haelfte = 0, untere = 1. Der Graben dazwischen ist breiter als jede Reichweite.
// Schnappschuss: o.sd (packe/lies), geschickte Monster tragen ge (survival_netz.js, Bit 16), die Bodenkreise sind Geschosse a_dseele. Wuensche der Gaeste: {t:'sds',i,x,y} schicken, {t:'sdz',id} zuruecknehmen.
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
 // Was man schicken kann, je Welt sechs Sorten: a Art, z wie viele auf einmal, p Preis in Seelen, ab Welle (die Welle, in der sie kommen)
 const SORTEN=[[{a:'graete',z:3,p:4,ab:1,n:'SCHWARM'},{a:'krebs',z:1,p:5,ab:1,n:'EINSIEDLER'},{a:'krabbe',z:1,p:7,ab:1,n:'KRABBE'},{a:'aal',z:1,p:8,ab:3,n:'BLITZAAL'},{a:'ritter',z:1,p:14,ab:4,n:'RITTER'},{a:'hai',z:1,p:20,ab:6,n:'HAIKRIEGER'}],
  [{a:'glutling',z:3,p:4,ab:1,n:'SCHWARM'},{a:'blaeher',z:1,p:5,ab:1,n:'LAVABLASE'},{a:'kettenhund',z:1,p:7,ab:1,n:'KETTENHUND'},{a:'schamane',z:1,p:8,ab:3,n:'SCHAMANE'},{a:'golem',z:1,p:14,ab:4,n:'GOLEM'},{a:'henker',z:1,p:20,ab:6,n:'HENKER'}]];
 const MAXS=6;                          // so oft darf ein Spieler je Welle schicken
 const VOR=90,FERN=60,ABBAU=16;         // Bodenkreis 1,5 s vorher, Mindestabstand zum Helden, Mindestabstand zur Mitte eines Baus
 // ---------------------------------------------------------- SEITEN
 const LI=['al','bau','proj','bfl'],FE=['warte','uebrig','tot','kills','n','boss'];
 let AKT=-1,F=null;                     // AKT: gerade sichtbare Seite, -1 = alles. F: was dafuer beiseite liegt
 const da=()=>!!(Wv&&Wv.du&&Wv.srv),gast=()=>NET.role==='guest';
 const halb=o=>o.y<K3D.M.h/2?0:1,alleP=()=>AKT>=0?F.P:Wv.P;
 const ich=()=>Wv.du.sl[mySlot()]===1?1:0,seite=s=>alleP().filter(p=>p&&p.side===s);
 function nimm(s,mit=-1){if(AKT===s&&F.mit===mit)return;if(AKT>=0)voll();const V=Wv,M=K3D.M,S=V.srv,Q=V.du.s[s];if(!M||!M.nischen)return;
  F={V,M,P:V.P,L:{},S:{},hdl:V.hdl,ha:M.haendler,st:M.start,mit};
  V.P=V.P.map((p,i)=>p&&(p.side===s||i===mit)?p:null);for(const k of LI){const L=V[k];if(!L)continue;const a=[],b=[];for(const o of L)(halb(o)===s?a:b).push(o);V[k]=a;F.L[k]=b}
  if(V.hdl&&s)V.hdl=Object.assign({},V.hdl,{y:M.h-V.hdl.y});F.h1=V.hdl;M.haendler=M.nischen[s];M.start=M.starts[s];
  for(const k of FE){F.S[k]=S[k];S[k]=Q[k]}AKT=s}
 function voll(){if(AKT<0)return;const{V,M,L}=F,s=AKT,S=V.srv,Q=V.du.s[s];AKT=-1;V.P=F.P;
  for(const k of LI){if(!V[k])continue;const b=L[k]||[];V[k]=s?b.concat(V[k]):V[k].concat(b)}
  if(V.hdl===F.h1)V.hdl=F.hdl;M.haendler=F.ha;M.start=F.st;for(const k of FE){Q[k]=S[k];S[k]=F.S[k]}F=null}
 // fn in der Sicht der Seite s, danach wieder wie vorher
 function mit(s,fn){const a=AKT,m=F?F.mit:-1;nimm(s);try{return fn()}finally{if(a>=0)nimm(a,m);else voll()}}
 // ---------------------------------------------------------- EINHAENGEN: Held, Bot, Welt, Treffer und Wuensche je Seite, alles andere mit dem ganzen Wv
 const host=()=>da()&&!gast();
 {const s0=stepArena;stepArena=function(){if(!da()||Wv.phase!=='fight')return s0();try{nimm(ich());s0()}finally{voll()}if(host())zweiter()}}   // Bedienung (laeuft vor dem Kern) sieht nur die eigene Seite
 {const e0=arEnemies;arEnemies=function(){if(!host())return e0();voll();e0();const V=Wv;V.en=V.en.map((L,i)=>{const p=V.P[i];return p&&L?L.filter(m=>halb(m)===p.side):[]})}}   // ab hier (Kern, Netz, Haendler, Waren) ist alles da
 {const h0=H3.hero;H3.hero=function(p,i){return host()?mit(p.side,()=>h0(p,i)):h0(p,i)}}
 {const b0=botIn;botIn=function(p){return host()?mit(p.side,()=>b0(p)):b0(p)}}
 {const h0=hitArena;hitArena=function(p,m,b,o){return host()&&AKT<0&&m?mit(halb(m),()=>h0(p,m,b,o)):h0(p,m,b,o)}}
 // Weltschritt je Seite. Die Wegfindung hat je Bild nur zwei neue Felder frei: jede Seite bekommt ihre eigenen zwei. Zuender der Faesser laufen nur auf ihrer Seite
 {const w0=H3.world;H3.world=function(){if(!host())return w0.apply(this,arguments);for(const s of[0,1]){const Z=[];for(const b of Wv.bar)if(b.fuse>0&&halb(b)!==s){Z.push([b,b.fuse]);b.fuse=0}
   nimm(s);try{H3.nav().fr=-1;w0()}finally{voll();for(const[b,f]of Z)b.fuse=f}}}}
 {const h0=onHostData;onHostData=function(s,d){if(!host()||!alleP()[s])return h0(s,d);if(d&&d.t==='sds')return void schicke(s,d.i|0,+d.x,+d.y);if(d&&d.t==='sdz')return void zurueck(s,d.id|0);
   if(d&&/^s[a-z]{2,3}$/.test(d.t||'')&&d.t!=='srd')return mit(alleP()[s].side,()=>h0(s,d));return h0(s,d)}}   // Survival-Wuensche (bauen, kaufen, Truppen) in der Sicht der Seite
 // Ereignisse tragen die Seite, auf der sie passieren. Bild, Ton und Wackeln der anderen Seite faellt weg
 {const v0=ev;ev=function(e){if(AKT>=0&&e&&e.sd==null&&da())e.sd=AKT;return v0(e)}}
 {const x0=execEvent;execEvent=function(e){if(e&&e.sd!=null&&da()&&e.sd!==ich())return;return x0(e)}}
 // Der Haendler steht auf beiden Seiten: ein zweites Bild derselben Figur (survival_handel.js raeumt beide weg)
 function zweiter(){const V=Wv;if(!V||!V.hdl||!V.al)return;const H=V.al.filter(a=>a.hd);if(H.length!==1)return;V.al.push(Object.assign({},H[0],{id:++V.mid,y:K3D.M.h-H[0].y}))}
 {const d0=SURV.deckel;SURV.deckel=()=>{const n=d0?d0():99;return da()?Math.min(n,DECKEL[(K3D.handy&&K3D.handy())||TOUCH.on?0:1]):n}}
 // Geld eines Computer-Helden, auf dessen Seite kein Mensch steht, behaelt er selbst
 const mensch=s=>seite(s).some(p=>!p.bot&&!p.gone);
 {const g0=SBOT.geld;SBOT.geld=(s,n)=>{if(!da())return g0(s,n);const p=alleP()[s];return p&&p.bot&&!mensch(p.side)?false:g0(s,n)}}
 // ---------------------------------------------------------- SEELEN
 function gib(s,n,x,y){const D=Wv.du,p=alleP()[s];if(!p||p.gone||!(n>0))return;let L=[p];if(p.bot){const M=seite(p.side).filter(q=>!q.bot&&!q.gone);if(M.length)L=M}
  for(const q of L){const a=D.see[q.slot],b=D.see[q.slot]=a+n/L.length,g=Math.floor(b)-Math.floor(a);if(g>0)ev({k:'num',x:r1(x??q.x),y:r1((y??q.y)-46),v:'+'+g,c:FARB,sd:q.side})}}
 function kill(m,k){if(!da())return;const K=SURV.W(m.art);let n=m.boss?SEELE.boss:m.mini?SEELE.mini:m.t==='mons'?SEELE.schwer:SEELE.kill;if(K.gruppe)n*=.5;if(m.el&&!m.boss&&!m.mini)n*=SEELE.elite;if(k)gib(k.slot,n,m.x,m.y)}
 // ---------------------------------------------------------- SCHICKEN
 const sorten=()=>SORTEN[Wv.srv.w]||SORTEN[0],seelen=s=>Math.floor(Wv.du.see[s]||0),meine=s=>Wv.du.q.filter(q=>q.o===s);
 // Naechste Stelle auf der Haelfte z, an der ein Monster stehen kann, oder null. bau: Bauten dieser Seite (Mindestabstand zur Mitte)
 function stelle(x,y,z){const M=K3D.M,G=H3.nav(),mi=M.h/2;if(!(x===x&&y===y))return null;const ok=(u,v)=>u>14&&u<M.w-14&&v>12&&v<M.h-12&&(v<mi?0:1)===z&&G.reach[K3D.idx(u,v)]&&!H3.bl(u,v,1e9)&&!H3.objAt(u,v)&&!(Wv.bau||[]).some(b=>b.hp>0&&Math.hypot(b.x-u,(b.y-v)*YS)<ABBAU);
  if(ok(x,y))return[Math.round(x),Math.round(y)];for(let r=5;r<=34;r+=5)for(let i=0;i<14;i++){const a=i/14*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(ok(u,v))return[Math.round(u),Math.round(v)]}return null}
 // Darf Spieler s Sorte i schicken? '' = ja, sonst der Grund
 function darf(s,i){const V=Wv,S=V.srv,K=sorten()[i];if(!K||V.phase!=='fight'||S.phase!=='pause')return'NUR IN DER PAUSE';if(S.welle+1<K.ab)return'AB WELLE '+K.ab;if(meine(s).length>=MAXS)return'HOECHSTENS '+MAXS;if(seelen(s)<K.p)return'BRAUCHE '+K.p;return''}
 function schicke(s,i,x,y){const D=Wv.du,p=alleP()[s];if(!p||p.gone||darf(s,i))return false;const o=voll2(()=>stelle(x,y,1-p.side));if(!o)return false;D.see[s]-=sorten()[i].p;D.q.push({id:D.qid=(D.qid+1)%9e4,o:s,z:1-p.side,i,x:o[0],y:o[1]});return true}
 function zurueck(s,id){const D=Wv.du,k=D.q.findIndex(q=>q.id===id&&q.o===s);if(k<0||Wv.srv.phase!=='pause')return false;D.see[s]+=sorten()[D.q[k].i].p;D.q.splice(k,1);return true}
 const voll2=fn=>{const a=AKT,m=F?F.mit:-1;voll();try{return fn()}finally{if(a>=0)nimm(a,m)}};
 // Wunsch des eigenen Spielers (Gast: an den Host)
 function wunsch(i,x,y){const s=mySlot();if(gast()){if(darf(s,i))return false;sendHost({t:'sds',i,x:Math.round(x),y:Math.round(y)});return true}return schicke(s,i,x,y)}
 function weg(id){if(gast()){sendHost({t:'sdz',id});return true}return zurueck(mySlot(),id)}
 // Zu nah an einem Helden? Dann in die Richtung weg von ihm, bis FERN (in der Sicht der Seite)
 function abseits(x,y,z){const nah=(u,v)=>SURV.helden().some(p=>Math.hypot(p.x-u,(p.y-v)*YS)<FERN);if(!nah(x,y))return[x,y];const h=SURV.helden().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0],w0=Math.atan2((y-h.y)*YS,x-h.x);
  for(const r of[FERN+8,FERN+30,FERN+60])for(const w of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]){const q=stelle(h.x+Math.cos(w0+w)*r,h.y+Math.sin(w0+w)*r/YS,z);if(q&&!nah(q[0],q[1]))return q}return[x,y]}
 // Der Bodenkreis laeuft als Geschoss (steht so im Schnappschuss, Mitspieler vom Computer weichen aus), am Ende steigt das Monster heraus
 function warne(g,s){const[x,y]=abseits(g.x,g.y,s),h=Wv.P.find(p=>p),K=SURV.W(g.a);if(!h)return;Wv.proj.push({t:'a_dseele',x,y,vx:0,vy:0,age:0,r:16+(K.r||9),la:VOR,o:h.slot,col:0,z:K3D.hAt(x,y),k3:0,hs:[],art:g.a,vo:g.o});ev({k:'sfx',s:'s_ruf',x,y})}
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA;
  UPD.a_dseele=(q,o,k)=>{if(k<(q.la||VOR))return;q.dead=true;if(!host()||!q.art)return;SURV.spawn(q.art,halb(q)*2,0,{x:q.x,y:q.y,o:q.vo});ev({k:'ring',x:q.x,y:q.y,r:q.r+10,c:FARB});ev({k:'sfx',s:'magic',x:q.x,y:q.y})};
  BILD.a_dseele={B:q=>q.r+4,H:null,b:(q,k)=>{const u=Math.min(1,k/(q.la||VOR)),p=.5+.5*Math.sin(k*.35);oval(q.x,q.y,q.r,'#5a1f9a',null,.3+.25*u);oval(q.x,q.y,q.r*u,'#a45cff',null,.5);oval(q.x,q.y,q.r,null,FARB,.7+.3*p,3);oval(q.x,q.y,q.r*.62,null,'#f0e0ff',.35+.4*u,1.4)}}}
 // ---------------------------------------------------------- ABLAUF (Host). Wird von survival_wellen.js statt SWEL.step gerufen
 const toreZu=()=>{SURV.ev({a:'zu'});if(typeof TORE!=='undefined')TORE.zu()};
 function los(){const V=Wv,S=V.srv,D=V.du;S.welle++;const L=SWEL.plan(S.welle),B=SWEL.istBoss(S.welle),K=sorten();S.phase=B?'boss':'kampf';S.pt=0;S.rd=[];S.bb=null;S.pz=0;for(const p of V.P)if(p)p.rd=0;
  for(const s of[0,1])mit(s,()=>{Object.assign(S,{warte:L.map(e=>e.slice()),n:0,boss:null});const Q=D.s[s];Object.assign(Q,{done:0,spT:30,schub:0,rz:0,ge:[],dt:0});let t=40;
    for(const q of D.q)if(q.z===s){const k=K[q.i];for(let i=0;i<k.z;i++){const w=i*2.1,o=i?stelle(q.x+Math.cos(w)*20,q.y+Math.sin(w)*16,s):null;Q.ge.push({a:k.a,o:q.o,x:o?o[0]:q.x,y:o?o[1]:q.y,t:t+i*6})}t+=22}
    S.tot=S.uebrig=L.length+Q.ge.length+SURV.zahl();for(const i of new Set(L.map(e=>e[1]%2))){SURV.ev({a:'tor',i:i+s*2});if(typeof TORE!=='undefined')TORE.auf(i+s*2)}
    if(Q.ge.length)SURV.ev({a:'schick',n:Q.ge.length})});
  D.q=[];S.warte=L;SURV.ev({a:B?'boss':'welle',n:S.welle});S.warte=[];ev({k:'sfx',s:'wave'})}
 const auf=P=>{for(const p of P)if(p&&!p.gone&&p.down){const x=p.x,y=p.y;arRespawn(p);if(!K3D.solid(x,y)){p.x=x;p.y=y;H3.place(p)}}};
 // Diese Seite hat ihre Welle geschafft: Lohn, K.o.-Helden stehen auf. Die Pause kommt erst, wenn beide so weit sind
 function geschafft(s){const V=Wv,S=V.srv,Q=V.du.s[s],g=Math.round((10+S.welle*4)*DIFF[S.df].coin);Q.done=1;Q.dt=V.frame;auf(V.P);V.P.forEach((p,i)=>{if(!p||p.gone)return;SURV.geld(i,g);if(!p.bot||!mensch(s))gib(i,SEELE.welle(S.welle))});SURV.ev({a:'seite',n:S.welle});ev({k:'sfx',s:'lvl'})}
 // Ein Schritt der Seite s (in ihrer Sicht)
 function schritt(s){const V=Wv,S=V.srv,Q=V.du.s[s],leb=SURV.zahl();
  if(Q.ge.length){for(const g of Q.ge)if(--g.t<=0)warne(g,s);Q.ge=Q.ge.filter(g=>g.t>0)}
  if(S.warte.length&&leb<SURV.MAX()&&--Q.spT<=0){const e=S.warte.shift(),m=SURV.spawn(e[0],e[1]%2+s*2,e[2]),f=S.warte[0];if(m&&e[2]===2&&typeof BOSSE!=='undefined'&&BOSSE.mini)BOSSE.mini(m);
   if(f&&f[3])Q.spT=4;else{if(Q.schub<=0)Q.schub=3+Math.floor(Math.random()*2+S.welle/6);Q.spT=--Q.schub>0?7+Math.random()*6:Math.max(24,62-S.welle*2)*(.8+Math.random()*.4)/DIFF[S.df].spd}}
  let kr=0;for(const q of V.proj)if(q.t==='a_dseele'&&!q.dead)kr++;S.uebrig=SURV.zahl()+S.warte.length+Q.ge.length+kr;if(Q.done||S.n<=0)return;
  if(S.uebrig===0)geschafft(s);else if(!S.warte.length&&!Q.ge.length&&!kr&&S.uebrig<=REST&&!V.al.some(m=>SURV.lebt(m)&&(m.boss||m.mini))){if(++Q.rz>=RESTZEIT)geschafft(s)}else Q.rz=0}
 function pause(){const V=Wv,S=V.srv;toreZu();SURV.ev({a:'pause',n:S.welle});S.phase='pause';S.pt=PAUSE;S.bb=null;S.pz=0;S.boss=null;ev({k:'sfx',s:'ult'});auf(V.P);for(const p of V.P)if(p)p.rd=0}
 const steht=s=>seite(s).some(p=>!p.gone&&!p.down);
 function step(){voll();const V=Wv,S=V.srv,D=V.du;if(V.phase!=='fight')return;const A=steht(0),B=steht(1);
  if(!A||!B){D.sieg=A?0:B?1:D.s[0].uebrig===D.s[1].uebrig?-1:D.s[0].uebrig<D.s[1].uebrig?0:1;D.dauer=V.frame;return SWEL.ende()}
  if(S.phase==='pause'){for(const s of[0,1])mit(s,SZAHL.eichen);SWEL.botsBereit();computer();if(SWEL.alleBereit())S.pt=Math.min(S.pt,60);if(--S.pt<=0)los();return}
  for(const s of[0,1])mit(s,()=>schritt(s));const[a,b]=D.s;
  if(a.done&&b.done||(a.done||b.done)&&V.frame-Math.max(a.dt,b.dt)>WARTEN){for(const s of[0,1])if(!D.s[s].done)mit(s,()=>geschafft(s));pause()}}
 // ---------------------------------------------------------- COMPUTER: baut und schickt nur auf Seiten ohne Menschen (sonst gehoeren Geld und Seelen dem Menschen)
 const BAUPLAN=['arrow','mortar','arrow','spawn','arrow'],LUST=[.55,.8,1],HOECH=[2,4,6];   // LUST: so wahrscheinlich schickt er in einer Pause (LEICHT, NORMAL, SCHWER), HOECH: hoechstens so viele
 function computer(){const V=Wv,S=V.srv,z=S.pz|0;let i=0;for(const p of V.P){if(!p||!p.bot||p.gone||mensch(p.side))continue;const n=i++;if(z===40+n*14||z===70+n*14)mit(p.side,()=>baue(p));if(z===30&&S.welle>0)waechst(p);if(z===100+n*12&&S.welle>0&&Math.random()<LUST[S.df])wirf(p)}}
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
 function wirf(p){const z=1-p.side,D=Wv.du,K=sorten();for(let n=0;n<HOECH[Wv.srv.df];n++){const L=K.map((k,i)=>i).filter(i=>!darf(p.slot,i));if(!L.length)return;const i=L[Math.floor(Math.pow(Math.random(),.6)*L.length)],B=(Wv.bau||[]).filter(b=>b.hp>0&&halb(b)===z),H=seite(z),q=Math.random()<.5&&B.length?B[Math.random()*B.length|0]:H[Math.random()*H.length|0]||{x:200,y:K3D.M.nischen[z][1]},w=Math.random()*6.28,r=q.bau?26:70+Math.random()*60;
   for(let j=0;j<6&&!schicke(p.slot,i,q.x+Math.cos(w+j)*r,q.y+Math.sin(w+j)*r/YS);j++);}}
 // ---------------------------------------------------------- RUNDENSTART: cfg.srv.du = Seite je Platz (0, 1, -1 = Platz leer). Kommt online so beim Gast an
 const leer=()=>({warte:[],uebrig:0,tot:0,kills:0,n:0,boss:null,done:0,ge:[],spT:0,schub:0,rz:0,dt:0});
 // Die Wegfindung kennt nur, was von der blauen Basis aus erreichbar ist: die zweite Haelfte dazu
 function netz2(){const G=H3.nav(),M=K3D.M,a=K3D.idx(M.starts[1][0][0],M.starts[1][0][1]);if(G.reach[a])return;G.reach[a]=1;const q=[a];while(q.length)for(const b of G.fw[q.pop()])if(!G.reach[b]){G.reach[b]=1;q.push(b)}}
 {const s0=startArena;startArena=function(cfg){voll();const du=cfg&&cfg.srv&&cfg.srv.du;if(!du)return s0(cfg);cfg=Object.assign({},cfg,{srv:Object.assign({},cfg.srv,{bt:du.map((d,s)=>d>=0&&!(cfg.hum||[])[s]?1:0)})});   // wer im Duell steht, aber kein Mensch (mehr) ist, wird vom Computer gespielt (auch bei NOCHMAL)
   const k0=K3D.srv;K3D.srv=SRVK.duellNr;let r;try{r=s0(cfg)}finally{K3D.srv=k0}
   const V=Wv;V.P.forEach((p,s)=>{if(p)p.side=du[s]===1?1:0});V.du={sl:V.P.map((p,s)=>du[s]===1?1:0),s:[leer(),leer()],see:V.P.map(()=>0),q:[],qid:0,n:clamp(Math.max(seite(0).length,seite(1).length),1,2),sieg:-2,dauer:0};
   V.srv.pt=ERST;V.srv.rekord=0;V.banner='GEGENEINANDER';V.bsub='WER HAELT LAENGER DURCH?';netz2();if(!gast())for(const p of V.P)if(p&&p.bot)staerke(p);for(const s of[0,1])mit(s,()=>V.P.forEach(p=>p&&arSpawnPos(p)));return r}}
 // ---------------------------------------------------------- ONLINE: sd = [[uebrig,tot,done] je Seite, Seelen je Platz, geschickte [id,o,i,x,y], Sieger, Dauer]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&da()){const D=Wv.du;o.sd=[D.s.map(q=>[q.uebrig|0,q.tot|0,q.done|0]),D.see.map(v=>Math.floor(v)),D.q.map(q=>[q.id,q.o,q.i,q.x,q.y]),D.sieg,D.dauer]}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){voll();g0(d);const V=Wv;if(!V||!V.du)return;V.P.forEach((p,s)=>{if(p)p.side=V.du.sl[s]});if(!d.sd)return;const D=V.du,[S,see,q,sieg,da_]=d.sd;S.forEach((a,i)=>Object.assign(D.s[i],{uebrig:a[0],tot:a[1],done:a[2],warte:[]}));D.see=see;D.q=q.map(a=>({id:a[0],o:a[1],i:a[2],x:a[3],y:a[4],z:a[4]<K3D.M.h/2?0:1}));D.sieg=sieg;D.dauer=da_}}
 return{FARB,SORTEN,PAUSE,MAXS,SEELE,da,ich,halb,seite,alleP,nimm,voll,mit,haerte,kill,gib,sorten,seelen,meine,darf,stelle,schicke,zurueck,wunsch,weg,step,steht,mensch,akt:()=>AKT}})();
