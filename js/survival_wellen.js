// Fallen Thrones - SURVIVAL: Ablauf der Wellen (Chat GERUEST). Nur der Host rechnet, Gaeste lesen Wv.srv aus dem Schnappschuss.
// Wv.srv.phase: 'pause' (Zaehler pt laeuft rueckwaerts, sind alle BEREIT, geht es nach 1 s los), 'kampf' (Welle laeuft), 'boss' (Bosswelle laeuft). Wv.phase bleibt 'fight' bis zum Ende.
// Runde 4: dichtere Schuebe, haertere Kurve, Schwaerme, Mini-Boss in den Wellen 3, 8, 13 ... Bleiben hoechstens 2 Nachzuegler uebrig, beginnt nach 8 s die Pause, sie laufen weiter mit.
// Anzahl und Mischung: MON.wellen(welt) und MON.boss(welt), ohne MON die Platzhalter-Tabelle unten. Wachstum nach dem Vorbild STARK (wellen_gegner.js), weicher, weil es noch keine Upgrades gibt.
// =====================================================================================
const SWEL=(()=>{
 const ERST=300,PAUSE=20*60,BOSSALLE=5,REST=2,RESTZEIT=8*60;   // vor der ersten Welle 5 s, sonst 20 s (Wunsch des Nutzers 22.12.2026)
 const PLATZ=[{art:'skel',ab:1,anteil:.62},{art:'knight',ab:3,anteil:.28},{art:'giant',ab:5,anteil:.1}];
 // Werte je Welle (Startwerte, kein Balance-Test). Teamgroesse 1 bis 4: mehr Leben je Monster und mehr Monster
 const TL=[1,1.45,1.85,2.2],TM=[1,1.25,1.45,1.65],TB=[1,1.8,2.5,3.1];
 for(const L of[TL,TM,TB])for(const i of[0,1,2])L[i+.5]=(L[i]+L[i+1])/2;   // halbe Plaetze fuer MITSPIELER
 const team=()=>Wv.du?Wv.du.n:clamp(Wv.P.reduce((n,p)=>n+(p&&!p.gone?p.bot?.5:1:0),0),1,4);   // MITSPIELER (survival_bots.js) zaehlen halb
 function faktor(n,boss){const D=DIFF[(Wv.srv&&Wv.srv.df)??1],t=team()-1,k=Math.max(0,n-1);
  return{hp:(typeof SDAUER!=='undefined'?SDAUER.hp(boss):1)*(1+k*.2+Math.max(0,n-6)*.08+Math.max(0,n-12)*.12)*D.hp*(Wv.du?SDUELL.haerte(n,.16):1)*(boss?TB[t]*(1+Math.floor(n/BOSSALLE-1)*.6):TL[t]),dm:(1+k*.09)*D.dmg*(Wv.du?SDUELL.haerte(n,.1):1),sp:Math.min(1.4,1+k*.018)*D.spd}}
 const menge=n=>{const D=DIFF[Wv.srv.df];return Math.max(3,Math.round((typeof STARK!=='undefined'?STARK.menge(n):6+n*1.6)*(1+Math.min(.25,(n-1)*.025))*D.cnt*TM[team()-1]*(typeof SDAUER!=='undefined'?SDAUER.ME:1)))};
 const liste=w=>{if(typeof MON!=='undefined'&&MON.wellen)try{const L=MON.wellen(w);if(L&&L.length)return L}catch(e){console.error('MON.wellen',e)}return PLATZ};
 const bossArt=(w,n)=>{if(typeof MON!=='undefined'&&MON.boss)try{const b=MON.boss(w,n);if(b)return b}catch(e){console.error('MON.boss',e)}return'boss'};
 const istBoss=n=>n>0&&n%BOSSALLE===0,istMini=n=>n%BOSSALLE===3&&typeof MON!=='undefined'&&!!MON.mini,W=art=>typeof MON!=='undefined'&&MON.W&&MON.W[art]||{},gr=a=>W(a).art==='wache'||!!W(a).elite;   // elite: grosse Elite-Monster anderer Welten
 // Aufstellung einer Welle: [[art,tor,elite,folgt],...], gleichmaessig auf die benutzten Tore verteilt. elite 2 = Mini-Boss. folgt 1 = gehoert zum Schwarm davor (gleiches Tor, gleich danach)
 // Ein Schwarmfisch zaehlt nur halb zur Menge. Grosse Elite-Monster (art wache) hoechstens 1 + n/5 je Welle. Elite-Chance waechst je Welle, LEICHT bleibt ohne Elite
 function plan(n){const S=Wv.srv,w=S.w,D=DIFF[S.df],b=istBoss(n),mb=istMini(n),L=liste(w).filter(e=>n>=(e.ab||1)),TZ=SURV.torZahl(),nt=Math.min(TZ,1+Math.floor((n+1)/3)),t0=n%TZ,G=[],elite=D.elite?Math.min(.35,D.elite+n*.004+Math.max(0,n-2)*.01):0;
  let rest=Math.round(menge(n)*(b?.4:mb?.85:1)),gross=1+Math.floor(n/5)-(mb?1:0),i=0;
  while(rest>0){const K=L.filter(e=>!gr(e.art)||gross>0),sum=K.reduce((a,e)=>a+(e.anteil||1),0);let r=Math.random()*sum,e=K[0];for(const q of K){r-=q.anteil||1;if(r<=0){e=q;break}}
   const g=W(e.art).gruppe,t=(t0+i++%nt)%TZ;if(gr(e.art))gross--;
   if(g){const z=g[0]+Math.floor(Math.random()*(g[1]-g[0]+1));G.push(Array.from({length:z},(_,k)=>[e.art,t,0,k?1:0]));rest-=z*.5}else{G.push([[e.art,t,Math.random()<elite?1:0]]);rest--}}
  for(let k=G.length-1;k>0;k--){const q=Math.floor(Math.random()*(k+1));[G[k],G[q]]=[G[q],G[k]]}
  if(b)G.splice(Math.min(3,G.length),0,[[bossArt(w,n),t0,0]]);if(mb)G.splice(Math.min(2,G.length),0,[[MON.mini(w,n),t0,2]]);return G.flat()}
 // ---------------------------------------------------------- HOST: ein Schritt
 let spT=0,schub=0,rz=0;   // schub = Rest des laufenden Schubs, rz = Schritte mit hoechstens REST Nachzueglern
 function welleLos(){const V=Wv,S=V.srv;S.welle++;const alt=SURV.alle().length;S.warte=SWEL.plan(S.welle);S.tot=S.warte.length+alt;schub=0;rz=0;S.phase=istBoss(S.welle)?'boss':'kampf';S.pt=0;S.n=0;S.rd=[];S.bb=null;S.pz=0;spT=30;for(const p of V.P)if(p)p.rd=0;
  const T=new Set(S.warte.map(e=>e[1]));for(const i of T){SURV.ev({a:'tor',i});tor(i)}SURV.ev({a:S.phase==='boss'?'boss':'welle',n:S.welle});ev({k:'sfx',s:'wave'})}
 // Tore (KARTE, karten_tore.js): nur der Host ruft TORE.auf/zu, TORE schickt selbst das Ereignis an die Gaeste. i undefiniert = alle zu
 const tor=i=>{if(typeof TORE==='undefined')return;try{if(i===undefined)TORE.zu&&TORE.zu();else TORE.auf&&TORE.auf(i)}catch(f){console.error('TORE',f)}};
 function welleAus(){const V=Wv,S=V.srv;SURV.ev({a:'zu'});tor();SURV.ev({a:'pause',n:S.welle});S.phase='pause';S.pt=PAUSE;S.bb=null;S.pz=0;S.boss=null;ev({k:'sfx',s:'ult'});
  for(const p of V.P){if(!p||p.gone)continue;if(p.down){const x=p.x,y=p.y;arRespawn(p);if(!K3D.solid(x,y)){p.x=x;p.y=y;H3.place(p)}}p.rd=0}   // K.o.-Helden stehen auf, wo sie lagen
  const g=Math.round((10+S.welle*4)*DIFF[S.df].coin);V.P.forEach((p,s)=>{if(p&&!p.gone)SURV.geld(s,g)})}   // Lohn fuer die geschaffte Welle
 function ende(){const V=Wv;V.phase='over';V.win=-1;V.pt=0;V.srv.phase='aus';SURV.ev({a:'zu'});tor();SURV.ev({a:'ende',n:V.srv.welle});ev({k:'sfx',s:'ko'});ev({k:'shake',v:8})}
 function step(){const V=Wv,S=V.srv;if(!S||V.phase!=='fight')return;const P=V.P.filter(p=>p&&!p.gone);
  if(P.length&&P.every(p=>p.down)){ende();return}
  const lebend=SURV.alle().length;S.uebrig=lebend+S.warte.length;
  if(S.phase==='pause'){botsBereit();if(alleBereit())S.pt=Math.min(S.pt,60);if(--S.pt<=0)welleLos();return}
  if(S.warte.length&&lebend<SURV.MAX()&&--spT<=0){const e=S.warte.shift(),m=SURV.spawn(e[0],e[1],e[2]),w=S.welle,f=S.warte[0];if(m&&e[2]===2&&typeof BOSSE!=='undefined'&&BOSSE.mini)BOSSE.mini(m);
   if(f&&f[3])spT=4;else{if(schub<=0)schub=3+Math.floor(Math.random()*2+w/6);spT=--schub>0?7+Math.random()*6:Math.max(24,62-w*2)*(.8+Math.random()*.4)/DIFF[S.df].spd}}   // Schuebe zu 3 bis 4 (spaeter mehr) dicht hintereinander, dann Luft
  S.uebrig=SURV.alle().length+S.warte.length;if(S.uebrig===0&&S.n>0){welleAus();return}
  if(S.n>0&&!S.warte.length&&S.uebrig<=REST&&!SURV.alle().some(m=>m.boss||m.mini)){if(++rz>=RESTZEIT){rz=0;welleAus()}}else rz=0}   // Nachzuegler halten die naechste Welle nicht auf
 // ---------------------------------------------------------- BEREIT in der Pause: Knopf mit Zaehler (survival_hud.js). Online schickt der Gast {t:'srd'}
 // Mitspieler vom Computer (p.bot) druecken selbst BEREIT: nacheinander und erst, wenn sie eine halbe Sekunde an ihrem Platz stehen, spaetestens nach 6 s. S.pz = Schritte seit Pausenbeginn, S.bb = Stand je Platz
 function botsBereit(){const V=Wv,S=V.srv;let i=0;S.pz=(S.pz|0)+1;S.bb=S.bb||{};V.P.forEach((p,s)=>{if(!p||!p.bot||p.gone)return;const b=S.bb[s]||(S.bb[s]={x:p.x,y:p.y,st:0,ok:0}),n=i++;b.st=Math.hypot(p.x-b.x,p.y-b.y)<.3?b.st+1:0;b.x=p.x;b.y=p.y;
   if(!b.ok&&S.pz>=90+n*40&&(b.st>=30||S.pz>=360)){b.ok=1;ev({k:'sfx',s:'select'})}p.rd=b.ok})}
 const alleBereit=()=>{const P=Wv.P.filter(p=>p&&!p.gone);return P.length>0&&P.every(p=>p.rd)};
 function bereit(s){const V=Wv,p=V&&V.P[s];if(!p||!V.srv||V.srv.phase!=='pause'||p.rd)return;p.rd=1;ev({k:'sfx',s:'select'})}
 function weiter(){const s=mySlot();if(NET.role==='guest'){const p=Wv.P[s];if(p&&!p.rd){p.rd=1;sendHost({t:'srd'});sfx('select')}}else bereit(s)}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='srd'){if(Wv&&Wv.srv)bereit(slot);return}h0(slot,d)}}
 {const s0=stepArena;stepArena=function(){s0();const V=Wv;if(!V||!V.srv||scene!=='arena')return;
   if(V.phase==='over'&&V.pt>=ARENDE-3)V.pt=ARENDE-4;   // das Ergebnis bleibt, bis jemand NOCHMAL oder MENUE drueckt
   if(NET.role!=='guest')V.du?SDUELL.step():step()}}   // GEGENEINANDER (survival_duell.js) hat seinen eigenen Ablauf: zwei Seiten, gleiche Welle
 // Waehrend der Welle laeuft keine Uhr ab, und die Punkte eines Teams zaehlen nicht
 {const c0=arCheckWin;arCheckWin=function(){if(Wv&&Wv.srv)return;return c0()}}
 return{ERST,PAUSE,BOSSALLE,REST,RESTZEIT,faktor,plan,istBoss,istMini,weiter,bereit,alleBereit,botsBereit,menge,ende,team}})();
