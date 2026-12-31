// Fallen Thrones - SURVIVAL (Chat GERUEST): eigener Modus im 3-gegen-3-Geruest, nur in 3D. Wellen von Monstern aus den Toren, Pause dazwischen, Boss alle 5 Wellen, endlos mit Rekord, 1 bis 4 Spieler in einem Team.
// Schnittstelle zu KARTE (K3D.srv, K3D.M.tore/start, TORE) und MONSTER (MON, BOSSE): .claude/auftraege/survival_schnittstellen.md. Hier: SURV (Abschnitt 2 des Blatts), Start der Runde, Treffer, Platzhalter-Verhalten.
// Ablauf der Wellen: survival_wellen.js, Anzeige: survival_hud.js, Ergebnis: survival_ende.js, Online: survival_netz.js.
// Monster sind Eintraege in Wv.al (mon:true, knecht:true, o:-1, team:-1). Ohne MON laufen sie mit den Knechte-Figuren skel, knight, giant als Platzhalter.
// =====================================================================================
// Gewaehlt am 21.12.2026 (Sammelentscheidung): S1b Kacheln untereinander (menue.js), S5b Leiste links oben (survival_hud.js), S6b Ergebnis mit 3D-Buehne (survival_ende.js). Schalter davud_survvar entfernt.
// Runde 3 (gewaehlt): E1a Ergebnis-Buehne mit Licht auf dem MVP (survival_ende.js), A1b Startkarte (arena_auftritt.js). Schalter SAUS (?e1=, ?a1=) entfernt.

// ---------------------------------------------------------- TEMPO (Runde 4, Paket B): der Held laeuft im SURVIVAL 20 % schneller als im 3 gegen 3 (dort schon x1,06 aus arena_neu5.js). Monster und Truppen bleiben gleich schnell. Nur hier, nie in arena_helden.js.
const SRVTEMPO=(()=>{const F=1.2;
 const h0=H3.hero;H3.hero=function(p,inp){const V=Wv;if(!V||!V.srv||p.down||p.gone||!p.st)return h0(p,inp);const st=p.st,a=st.spd,b=st.spd=a*F;try{return h0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/F}};
 return{f:()=>F}})();

// Rekord je Welt und Stufe (erreichte Welle). Schluessel davud_survival, nicht umbenennen, sobald er live ist
const SREK=(()=>{const KEY='davud_survival';let R=null;
 const lies=()=>{if(R)return R;try{R=JSON.parse(store.get(KEY)||'{}')||{}}catch(e){R={}}return R};
 return{wert:(w,d)=>lies()[w+'-'+d]|0,
  neu(w,d,n){const k=w+'-'+d,a=lies()[k]|0;if(n<=a)return false;R[k]=n;store.set(KEY,JSON.stringify(R));return true},
  vergiss(){R=null}}})();

const SURV=(()=>{
 const YS=1.25;
 // Platzhalter, solange MON fehlt (Zahlen fuer Welle 1, survival_wellen.js skaliert). Gleiche Felder wie MON.W
 const T={skel:{n:'SKELETT',fig:'skel',hp:70,dm:7,sp:.95,r:8,art:'laeufer',reich:0,geld:5},
  knight:{n:'KNOCHENRITTER',fig:'knight',hp:150,dm:12,sp:.8,r:9,art:'laeufer',reich:1,geld:9},
  giant:{n:'KNOCHENRIESE',fig:'giant',hp:330,dm:22,sp:.62,r:12,art:'laeufer',reich:2,schwer:true,geld:15},
  boss:{n:'GRABKOENIG',fig:'giant',hp:2600,dm:34,sp:.6,r:18,art:'laeufer',reich:3,boss:true,geld:120}};
 Object.assign(MT,{mon:{n:'Monster',r:9,h:30,k:'mon'},mons:{n:'Monster',r:12,h:44,k:'mon',boss:true},monb:{n:'Boss',r:18,h:64,k:'mon',boss:true}});   // mons/monb: schwer und Boss, Haken und Zug bewegen sie nicht
 const MAX=()=>{const n=(typeof K3D!=='undefined'&&K3D.handy())||TOUCH.on?14:20;return SURV&&SURV.deckel?Math.min(n,SURV.deckel()|0||n):n};   // deckel: Grafikstufe senkt die Monsterzahl (SCHLIFF, arena3d.js)
 const an=()=>!!(typeof Wv!=='undefined'&&Wv&&Wv.arena&&Wv.srv);
 const mon=()=>typeof MON!=='undefined'&&MON&&MON.W?MON:null;
 const W_=art=>{const M=mon();return M&&M.W[art]||T[art]||T.skel};
 const lebt=m=>m&&m.mon&&m.act!=='die'&&m.hp>0;
 const alle=()=>Wv.al.filter(lebt),zahl=()=>{let n=0;for(const m of Wv.al)if(lebt(m))n++;return n};   // zahl() = alle().length ohne neue Liste. Wer nur durchgeht und nichts veraendert, nimmt Wv.al mit SURV.lebt
 // ---------------------------------------------------------- TORE: aus K3D.M.tore, sonst vier erreichbare Punkte weit weg vom Start der Helden
 let TC=null;
 function tor(i){const M=K3D.M;if(M.tore&&M.tore.length){const t=M.tore[((i%M.tore.length)+M.tore.length)%M.tore.length];return{x:t.x,y:t.y,dx:t.dx||0,dy:t.dy||0,n:t.n||'TOR'}}
  if(!TC||TC.M!==M){const G=H3.nav(),s=start()[0],c=[];for(let k=0;k<G.n;k++){if(!G.reach[k]||M.sol[k]||M.rp[k]>=0)continue;const x=(k%M.nx+.5)*K3D.CX,y=(Math.floor(k/M.nx)+.5)*K3D.CY;if(x<20||y<20||x>M.w-20||y>M.h-20||!frei(x,y))continue;c.push([x,y])}
   const L=[[M.w-30,M.h/2],[M.w/2,24],[M.w/2,M.h-24],[30,M.h/2]].map(([gx,gy])=>{let b=null,bd=1e9;for(const q of c){const d=Math.hypot(q[0]-gx,q[1]-gy)-Math.hypot(q[0]-s[0],q[1]-s[1])*.2;if(d<bd){bd=d;b=q}}return b||[gx,gy]});
   TC={M,L:L.map(([x,y])=>{const dx=M.w/2-x,dy=M.h/2-y,l=Math.hypot(dx,dy)||1;return{x,y,dx:dx/l,dy:dy/l,n:'TOR'}})}}
  return TC.L[((i%4)+4)%4]}
 const torZahl=()=>{const M=K3D.M;return Wv&&Wv.du?2:M.tore&&M.tore.length?M.tore.length:4};
 // Startplaetze der Helden: K3D.M.start, sonst die blaue Basis
 function start(){const M=K3D.M;if(M.start&&M.start.length)return M.start;const B=M.base[0];return[[B.x,B.y-20],[B.x,B.y+20],[B.x+24,B.y-10],[B.x+24,B.y+10]]}
 // ---------------------------------------------------------- MONSTER ANLEGEN
 let nid=0;
 // wo {x,y,o}: GEGENEINANDER (survival_duell.js), vom Gegner geschickt: kommt an dieser Stelle aus dem Boden, auch ueber MAX, m.ge = 1
 function spawn(art,t,el,wo){const V=Wv,S=V.srv;if(!S)return null;t=t|0;if(!wo&&zahl()>=MAX()){S.warte.push([art,t,el?1:0]);return null}
  const K=W_(art),q=wo?{x:wo.x,y:wo.y,dx:-1,dy:0}:tor(t),F=SWEL.faktor(S.welle,!!K.boss),E=el?1:0,hp=Math.max(1,Math.round(K.hp*F.hp*(E?2.5:1))),fig=K.fig||art;
  const m={id:5000+(++nid%4000),t:K.boss?'monb':K.schwer?'mons':'mon',art,kind:fig,o:-1,team:-1,mon:true,x:q.x+(Math.random()-.5)*10,y:q.y+(Math.random()-.5)*8,vx:0,vy:0,f:q.dx<0?-1:1,
   hp,maxhp:hp,dm:K.dm*F.dm*(E?1.35:1),   /* Elite-Schaden nur hier, fuer alle Arten (MON rechnet im Survival keinen, ELD nur ohne survival.js) */sp:K.sp*F.sp,r:K.r||9,act:'rise',at:0,cd:30+Math.random()*30|0,flash:0,frz:0,stun:0,slow:0,el:E,boss:!!K.boss,tor:t,ziel:null,weg:null,life:1e9,knecht:true,kvx:0,kvy:0};
  if(wo){m.x=wo.x;m.y=wo.y;m.ge=1}m.z=K3D.hAt(m.x,m.y);V.al.push(m);S.n++;
  if(m.boss){S.boss=m;if(typeof BOSSE!=='undefined'&&BOSSE.auftritt)try{BOSSE.auftritt(m)}catch(e){console.error('BOSSE.auftritt',e)}}
  ev({k:'puff',x:r1(m.x),y:r1(m.y-8),c:wo?'#c79bff':m.boss?'#ff5040':'#7a6a9a',n:m.boss?30:wo?18:10});return m}
 // ---------------------------------------------------------- HELDEN
 const helden=()=>Wv.P.filter(p=>p&&!p.down&&!p.gone);
 function naechster(m){let b=null,bd=1e9;for(const p of Wv.P){if(!p||p.down||p.gone||p.flug>0||p.invis>0)continue;const d=Math.hypot(p.x-m.x,(p.y-m.y)*YS)+(Math.abs(H3.hz(p)-H3.hz(m))>16?60:0);if(d<bd){bd=d;b=p}}return b}
 // Monster m trifft Held p. o.push Rueckstoss, o.stun Betaeubung (Bilder). Einziger Weg, auf dem Monster Helden Schaden machen
 const FEST_={1:1,11:1,15:1};   // Brakk, Ogruk, Tova (Passiv): nichts bringt sie aus dem Angriff
 function treffer(m,p,dmg,o={}){const V=Wv;if(!p||p.down||p.gone||V.phase!=='fight'||!(dmg>0))return 0;const h0=p.hp;V.M=V.en[p.slot]||[];hurtP(p,dmg,m);if(p.hp>=h0)return 0;
  if(o.push){const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy)||1;p.kvx=dx/L*o.push*.7;p.kvy=dy/L*o.push*.55}
  if(o.stun&&!p.down&&!(FEST_[p.ci]&&(isAtk(p)||p.stu)))p.stun=Math.max(p.stun||0,Math.min(50,o.stun));
  if(typeof AU!=='undefined')AU.laden(p,(h0-Math.max(0,p.hp))/p.maxhp*8);   // wer einsteckt, laedt ein wenig
  if(p.down)arKO(p,null);return h0-Math.max(0,p.hp)}
 // ---------------------------------------------------------- WEGE (Wegfindung der Bots aus arena_hoehen.js)
 // Liefert eine Wegliste [[x,y],...] (hier der naechste Wegpunkt, bei freier Sicht das Ziel selbst) oder null
 function weg(m,x,y){m.z=H3.hz(m);const e=typeof SRVK!=='undefined'&&SRVK.ecke(m);if(e)return[e];   // haengt an einer Ecke: erst zurueck in die Zellenmitte (KARTE GROSS, karten_survival.js)
  const w=H3.way(m,x,y);return w?[[w[0],w[1]]]:null}
 const frei=(x,y,z)=>!H3.bl(x,y,1e9)&&!H3.objAt(x,y)&&(z==null||K3D.hAt(x,y)<=z+6);   // mit z: Stufe hoechstens 6 hoeher (wie H3.walk)
 // Ein Schritt Richtung (x,y) ueber die Wegfindung, Tempo sp (Standard m.sp). Neu geplant alle paar Schritte
 function lauf(m,x,y,sp){if(!m.weg||--m.wf<=0||Math.hypot(m.weg[0][0]-m.x,m.weg[0][1]-m.y)<7){m.weg=weg(m,x,y)||[[x,y]];m.wf=8+(m.id%6)}
  const[gx,gy]=m.weg[0],dx=gx-m.x,dy=(gy-m.y)*YS,L=Math.hypot(dx,dy);if(L<1.5)return false;const s=(sp??m.sp)*(m.slow>0?.55:1);m.x+=dx/L*s;m.y+=dy/L*s/YS;if(Math.abs(dx)>1)m.f=dx>0?1:-1;m.act='walk';return true}
 // ---------------------------------------------------------- GELD UND EREIGNISSE
 function geld(s,n){const S=Wv.srv;if(!S||!(n>0)||!Wv.P[s])return;if(typeof SBOT!=='undefined'&&SBOT.geld(s,n))return;S.geld[s]=(S.geld[s]||0)+n;const p=Wv.P[s];ev({k:'num',x:r1(p.x),y:r1(p.y-70),v:'+'+n,c:'#ffd040'})}
 // Ereignis fuer Bild und Ton, auch beim Gast: {a:'tor',i} {a:'welle',n} {a:'boss',n} {a:'pause',n} {a:'kill',x,y,el} {a:'geld'} ...; e.k wird 'srv'.
 // Ein Ereignis mit eigenem k (z. B. {k:'tor',...} von TORE, EREIGNIS.tor) geht unveraendert ueber ev()
 const HOER=[];
 function evS(e){ev(e&&e.k&&e.k!=='srv'?e:Object.assign({k:'srv'},e))}
 function lies(e){for(const h of HOER)try{h(e)}catch(f){console.error('SURV.ev',f)}}
 {const x0=execEvent;execEvent=function(e){if(e&&e.k==='srv')return lies(e);return x0(e)}}
 // ---------------------------------------------------------- GESCHOSSE DER MONSTER (fuer Schuetzen von MONSTER): im V.proj-System, Treffer prueft survival.js
 // o: {t Form (Geschoss-Typ des 3 gegen 3, z. B. 'orb', 'dagger', 'ice'), vx, vy (Einheiten je Schritt), dm Schaden, r Trefferradius, la Lebensdauer in Bildern, col Farbe, push, stun}
 function schuss(m,o){if(o&&typeof o.t==='string'&&o.t.startsWith('a_')){Wv.proj.push(o);return o}   // fertiges a_-Geschoss von MONSTER: Bild und Treffer macht MONSTER (Schaden ueber SURV.treffer)
 const V=Wv,q={t:o.t||'orb',x:m.x+(o.dx||0),y:m.y+(o.dy||0),vx:o.vx||0,vy:o.vy||0,age:0,o:-1,r:o.r||7,col:o.col||'#a0f0ff',mon:1,src:m.id,dm:o.dm??m.dm,la:o.la||90,push:o.push||0,stun:o.stun||0,z:H3.hz(m)};V.proj.push(q);return q}
 function schuesse(){const V=Wv;for(const q of V.proj){if(!q.mon||q.dead||typeof q.t==='string'&&q.t.startsWith('a_'))continue;q.mage=(q.mage||0)+1;if(q.mage>q.la||K3D.solid(q.x,q.y)){q.dead=true;continue}
   for(const p of V.P){if(!p||p.down||p.gone)continue;if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+8&&Math.abs(H3.hz(p)-(q.z??H3.hz(p)))<=20){const m=V.al.find(a=>a.id===q.src)||{x:q.x-q.vx,y:q.y-q.vy};treffer(m,p,q.dm,{push:q.push,stun:q.stun});q.dead=true;ev({k:'spark',x:r1(q.x),y:r1(q.y-16),c:q.col});break}}}
  V.proj=V.proj.filter(q=>!q.dead)}
 // ---------------------------------------------------------- PLATZHALTER-VERHALTEN (bleibt, falls MON fehlt): zum naechsten Helden laufen, Nahkampf
 function platz(m){const V=Wv;let z=m.ziel;if(!z||z.down||z.gone||(V.frame+m.id)%40===0)z=m.ziel=naechster(m);if(!z){m.act='idle';return}
  const d=Math.hypot(z.x-m.x,(z.y-m.y)*YS),R=m.r+(m.boss?20:m.t==='mons'?16:12);
  if(m.act==='light'){if(m.at===(m.boss?20:14)){if(d<R+10&&Math.abs(H3.hz(z)-H3.hz(m))<=18)treffer(m,z,m.dm,{push:m.boss?6:m.t==='mons'?3.5:1.5,stun:m.boss?14:0});if(m.boss)ev({k:'ring',x:r1(m.x),y:r1(m.y),r:R+10,c:'#ff6040'})}if(m.at>=(m.boss?40:30)){m.act='walk';m.at=0}return}
  if(d<=R&&Math.abs(H3.hz(z)-H3.hz(m))<=18){m.f=z.x>m.x?1:-1;if(m.cd<=0){m.act='light';m.at=0;m.cd=m.boss?70:m.t==='mons'?60:48}else if(m.act!=='idle'){m.act='idle';m.at=0}return}
  lauf(m,z.x,z.y)}
 // Abstand zueinander, damit die Gruppe nicht zu einem Haufen wird. H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al, darum merkt sich FELD die Liste vor dem Weltschritt
 // Jeder weicht nur selbst aus, der Schwerere weniger; der Boss und wer gerade anstuermt weichen nie. Waende und Kanten prueft danach slide() in arena_hoehen.js
 let FELD=[];
 {const w0=H3.world;H3.world=function(){FELD=an()?Wv.al.filter(lebt):[];try{return w0.apply(this,arguments)}finally{FELD=[]}}}
 function abstand(m){if(m.boss||m.ma==='sturm')return;let sx=0,sy=0;
  for(const a of FELD){const R=(m.r+a.r)*.95;let dx=m.x-a.x;if(dx>=R||dx<=-R)continue;let dy=(m.y-a.y)*YS;if(dy>=R||dy<=-R)continue;   // fast alle Paare sind weit auseinander: erst der billige Vergleich
   if(a===m||!lebt(a)||Math.abs((a.z||0)-(m.z||0))>16)continue;let d=Math.hypot(dx,dy);if(d>=R)continue;
   if(d<.5){const w=m.id*2.4;dx=Math.cos(w);dy=Math.sin(w);d=1}   // genau aufeinander: jeder in seine eigene Richtung
   const k=(R-d)/R*2.2*a.r/(m.r+a.r);sx+=dx/d*k;sy+=dy/d*k}
  const L=Math.hypot(sx,sy);if(L<.06)return;const f=Math.min(1,1.1/L);m.x+=sx*f;m.y+=sy*f/YS}
 // Ein Schritt eines Monsters. Laeuft in H3.world (updAllies je Eintrag), danach schiebt slide() es an Waenden entlang
 // Zuerst die Hoehe nachziehen (Version 59): wer eingefroren, betaeubt oder festgehalten von einer Kante geschoben wurde, behielt sonst die alte Hoehe, und jeder Treffer ging vorbei (H3.canHit)
 function schritt(m){const V=Wv;m.at++;m.z=K3D.hAt(m.x,m.y);if(m.act==='die')return;if(!(m.hp>0)){m.act='die';m.at=0;return}
  if(m.act==='rise'){if(m.at>(m.boss&&typeof BOSSE!=='undefined'&&BOSSE.AUF||30)){m.act='walk';m.at=0}return}   // Boss: Auftritt so lang wie BOSSE.AUF
  if(m.kvx||m.kvy){m.x+=m.kvx;m.y+=m.kvy;m.kvx*=.75;m.kvy*=.75;if(Math.abs(m.kvx)+Math.abs(m.kvy)<.1)m.kvx=m.kvy=0}
  if(m.cd>0)m.cd--;if(m.slow>0)m.slow--;const fest=m.fest>0;if(fest)m.fest--;if(typeof SFAEHIG!=='undefined'){SFAEHIG.vor(m);if(m.act==='die')return}   // Zustaende der Helden-Faehigkeiten (survival_faehig.js)
  if(m.frz>0){m.frz--;return}if(m.stun>0){m.stun--;m.act='hit';return}   // betaeubt: nicht auf der Stelle laufen
  if(m.angst>0&&typeof SFAEHIG!=='undefined'&&SFAEHIG.flucht(m)){abstand(m);return}
  const fx=m.x,fy=m.y,fz=m.z;
  try{if(m.boss&&typeof BOSSE!=='undefined'&&BOSSE.step)BOSSE.step(m,V);else{const M=mon();if(M&&M.step&&M.W[m.art])M.step(m,V);else platz(m)}}catch(e){console.error('Monster-Schritt',m.art,e);platz(m)}
  if(fest&&m.act!=='die'){m.x=fx;m.y=fy;m.z=fz;if(m.act==='walk'&&!m.ma)m.act='idle'}else abstand(m)}   // festgewurzelt oder in der Grube: kommt nicht vom Fleck, schlaegt aber weiter zu
 {const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].mon){const m=V.al[0];schritt(m);if(m.act==='die'&&m.at>30)V.al=[];return}return a0()}}
 // Monster sind Gegner jedes Helden (alle Attacken treffen sie ueber hitArena)
 {const e0=arEnemies;arEnemies=function(){e0();const V=Wv;if(!V.srv||!V.en)return;const L=alle();if(L.length)V.en.forEach((E,i)=>{if(E&&V.P[i])for(const m of L)E.push(m)})}}
 // Treffer auf ein Monster: Schaden zaehlen, Einfrieren und Rueckstoss, Ultimate laden, Kill mit Geld
 {const h0=hitArena;hitArena=function(p,m,base,o={}){if(!m||!m.mon)return h0(p,m,base,o);const hp0=m.hp,d=h0(p,m,base,o);if(!(d>0))return d;const V=Wv,S=V.srv;
   if(p&&p.isHero){p.dmg=(p.dmg||0)+Math.min(d,Math.max(0,hp0));if(typeof AU!=='undefined')AU.laden(p,Math.min(d,Math.max(0,hp0))/p.maxhp*22)}
   else if(S&&!V.du&&!m.kh&&p&&p.o>=0&&V.P[p.o]){const k=V.P[p.o];k.dmg=(k.dmg||0)+Math.min(d,Math.max(0,hp0))}   // Schaden von Bauten, Truppen, Gift und Thronling zaehlt fuer den Besitzer mit (nur gemeinsam, nur fuer Zwischenstand und Ergebnis)
   if(o&&o.frz&&!m.boss)m.frz=Math.max(m.frz||0,Math.min(50,o.frz*.35));
   if(o&&o.kb&&!m.boss&&m.t==='mon'){const dx=m.x-(o.sx??p.x),dy=m.y-(o.sy??p.y),L=Math.hypot(dx,dy)||1;m.kvx=dx/L*o.kb*.5;m.kvy=dy/L*o.kb*.4}
   if(hp0>0&&m.hp<=0)tot(m,p);return d}}
 function tot(m,p){const V=Wv,S=V.srv;if(m.act!=='die'){m.act='die';m.at=0}if(!S)return;S.kills++;const K=W_(m.art),g=Math.max(1,Math.round((K.geld||(m.boss?120:m.t==='mons'?15:6))*(1+S.welle*.04)*DIFF[S.df].coin*(m.el?3:1)));
  const k=p&&p.isHero?p:p&&p.o!=null&&V.P[p.o]?V.P[p.o]:null;if(k){k.kills=(k.kills||0)+1;geld(k.slot,g)}if(typeof SEVO!=='undefined')SEVO.kill(m);if(V.du)SDUELL.kill(m,k);
  if(S.boss===m)S.boss=null;evS({a:'kill',x:r1(m.x),y:r1(m.y),el:m.el,b:m.boss?1:0})
  if(m.boss&&!m.mini&&typeof SCHLAG!=='undefined')SCHLAG.los(m,k)}   // LETZTER SCHLAG: eigene Szene des Helden (survival_schlag.js)
 // Nach dem Weltschritt: Geschosse der Monster, Boss-Bild
 {const w0=H3.world;H3.world=function(){w0();if(an()&&Wv.phase==='fight'){schuesse();if(typeof BOSSE!=='undefined'&&BOSSE.bruch)for(const m of Wv.al)if(m.boss&&m.act!=='die')try{BOSSE.bruch(m)}catch(e){}}}}
 // ---------------------------------------------------------- START DER RUNDE: cfg.srv = {w Welt, df Stufe}. Kommt auch beim Gast an (gleiche Nachricht wie 3 gegen 3)
 const karte=w=>{if(typeof K3D.srv==='function'){const n=K3D.srv(w);if(K3D.MAPS[n])return n}return K3D.karte(w,false)};
 let kommt=null;
 {const x0=arSpawnXY;arSpawnXY=function(p){if(!kommt&&!(Wv&&Wv.srv))return x0(p);const L=start(),i=Wv.P.filter(q=>q&&q.slot<p.slot&&!q.bot).length,q=L[i%L.length];p.x=q[0]+(i>=L.length?12:0);p.y=q[1];p.f=1}}
 {const s0=startArena;startArena=function(cfg){if(!cfg||!cfg.srv)return s0(cfg);const w=typeof SRVK!=='undefined'?SRVK.gut(cfg.srv.w):clamp(cfg.srv.w|0,0,3),df=clamp(cfg.srv.df|0,0,2),K0=K3D.karte,mp=karte(w);
   kommt=cfg.srv;K3D.karte=(a,g)=>g?K0(a,g):mp;let r;
   try{r=s0(Object.assign({},cfg,{am:0,v3:true,wd:w,tm:cfg.tm.map(()=>0)}))}finally{K3D.karte=K0;kommt=null}
   const V=Wv;V.P.forEach((p,s)=>{if(p&&!cfg.hum[s]&&!(cfg.srv.bt&&cfg.srv.bt[s]))V.P[s]=null});TC=null;nid=0;
   V.srv={welle:0,phase:'pause',pt:SWEL.ERST,geld:V.P.map(()=>0),uebrig:0,rekord:SREK.wert(w,df),warte:[],kills:0,n:0,df,w,boss:null,rd:[]};
   V.timer=9e8;V.banner='SURVIVAL';V.bsub='HALTE SO VIELE WELLEN WIE MOEGLICH';V.score=[0,0];
   if(typeof SHUD!=='undefined')SHUD.haken();return r}}
 // Kein Wiedereinstieg waehrend der Welle: K.o.-Helden stehen am Wellenende auf (survival_wellen.js)
 {const k0=arKO;arKO=function(v,k){k0(v,k);if(Wv&&Wv.srv&&v&&v.isHero)v.rsp=9e8}}
 // Der Boss ist ein grosser Riese, solange MONSTER keine eigene Boss-Figur hat (nur Bild, H3D.ally bekommt einen groesseren Massstab)
 const haken=()=>{if(typeof H3D==='undefined'||H3D._srv)return;H3D._srv=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr=1){return a0(a,id,x,y,z,w,tc,a&&a.boss&&!(mon()&&mon().W[a.art])?gr*1.7:a&&a.mon&&a.t==='mons'?gr*1.1:gr)};
 // Survival hat nur einen bis vier Helden: raeumt der Menue-Uebergang (B3D.ende -> H3D.release) die geteilten Teile weg, waehrend der 3D-Bau die letzte Figur schon hinter sich hat,
 // bricht H3D.vor beim Shader-Vorwaermen ab (sh ist null) und die ganze Runde faellt auf 2D. Hier nur im Survival: ohne Vorwaermen weiterbauen, die Shader kommen dann im Kampf
 const v0=H3D.vor;if(v0)H3D.vor=function*(T,sc,q,V){if(!V||!V.srv)return yield* v0.call(this,T,sc,q,V);try{yield* v0.call(this,T,sc,q,V)}catch(e){if(!(e instanceof TypeError))throw e;H3D.proben=[]}}};
 {const s1=startArena;startArena=function(cfg){const r=s1(cfg);if(Wv&&Wv.srv)haken();return r}}
 return{an,spawn,helden,naechster,treffer,weg,lauf,frei,tor,torZahl,start,geld,ev:evS,hoer:f=>HOER.push(f),schuss,platz,schritt,alle,lebt,zahl,W:W_,T,MAX,karte,deckel:null,pause:{knoepfe:[]}}})();
// Solange die 3D-Karte baut, malt arena3d.js die Runde noch mit dem 2D-Zeichner. Monsterarten (fisch, kraken ...) haben keine 2D-Figur:
// die werden dann einfach nicht gemalt (Survival gibt es nur in 3D, die Tafel KARTE WIRD GEBAUT liegt darueber). Knechte und Begleiter wie bisher.
{const d0=drawAlly;drawAlly=function(a){if(a&&a.mon&&!ALLY[a.kind])return;return d0(a)}}
