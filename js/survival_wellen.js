// Fallen Thrones - SURVIVAL: Ablauf der Wellen (Chat GERUEST). Nur der Host rechnet, Gaeste lesen Wv.srv aus dem Schnappschuss.
// Wv.srv.phase: 'pause' (Zaehler pt laeuft rueckwaerts, WEITER wenn alle bereit), 'kampf' (Welle laeuft), 'boss' (Bosswelle laeuft). Wv.phase bleibt 'fight' bis zum Ende.
// Anzahl und Mischung: MON.wellen(welt) und MON.boss(welt), ohne MON die Platzhalter-Tabelle unten. Wachstum nach dem Vorbild STARK (wellen_gegner.js), weicher, weil es noch keine Upgrades gibt.
// =====================================================================================
const SWEL=(()=>{
 const ERST=300,PAUSE=20*60,BOSSALLE=5;   // erste Pause 5 s, sonst 20 s
 const PLATZ=[{art:'skel',ab:1,anteil:.62},{art:'knight',ab:3,anteil:.28},{art:'giant',ab:5,anteil:.1}];
 // Werte je Welle (Startwerte, kein Balance-Test). Teamgroesse 1 bis 4: mehr Leben je Monster und mehr Monster
 const TL=[1,1.45,1.85,2.2],TM=[1,1.25,1.45,1.65],TB=[1,1.8,2.5,3.1];
 for(const L of[TL,TM,TB])for(const i of[0,1,2])L[i+.5]=(L[i]+L[i+1])/2;   // halbe Plaetze fuer MITSPIELER
 const team=()=>clamp(Wv.P.reduce((n,p)=>n+(p&&!p.gone?p.bot?.5:1:0),0),1,4);   // MITSPIELER (survival_bots.js) zaehlen halb
 function faktor(n,boss){const D=DIFF[(Wv.srv&&Wv.srv.df)??1],t=team()-1,k=Math.max(0,n-1);
  return{hp:(1+k*.17+Math.max(0,n-10)*.12)*D.hp*(boss?TB[t]*(1+Math.floor(n/BOSSALLE-1)*.6):TL[t]),dm:(1+k*.07)*D.dmg,sp:Math.min(1.35,1+k*.015)*D.spd}}
 const menge=n=>{const D=DIFF[Wv.srv.df];return Math.max(3,Math.round((typeof STARK!=='undefined'?STARK.menge(n):6+n*1.6)*D.cnt*TM[team()-1]))};
 const liste=w=>{if(typeof MON!=='undefined'&&MON.wellen)try{const L=MON.wellen(w);if(L&&L.length)return L}catch(e){console.error('MON.wellen',e)}return PLATZ};
 const bossArt=w=>{if(typeof MON!=='undefined'&&MON.boss)try{const b=MON.boss(w);if(b)return b}catch(e){console.error('MON.boss',e)}return'boss'};
 const istBoss=n=>n>0&&n%BOSSALLE===0;
 // Aufstellung einer Welle: [[art,tor,elite],...], gleichmaessig auf die benutzten Tore verteilt
 function plan(n){const S=Wv.srv,w=S.w,L=liste(w).filter(e=>n>=(e.ab||1)),sum=L.reduce((a,e)=>a+(e.anteil||1),0),D=DIFF[S.df],b=istBoss(n),z=Math.round(menge(n)*(b?.4:1)),nt=Math.min(SURV.torZahl(),1+Math.floor((n+1)/3)),t0=n%SURV.torZahl(),out=[];
  for(let i=0;i<z;i++){let r=Math.random()*sum,e=L[0];for(const q of L){r-=q.anteil||1;if(r<=0){e=q;break}}out.push([e.art,(t0+i%nt)%SURV.torZahl(),Math.random()<D.elite+(D.elite?n*.004:0)?1:0])}
  out.sort(()=>Math.random()-.5);if(b)out.splice(Math.min(3,out.length),0,[bossArt(w),t0,0]);return out}
 // ---------------------------------------------------------- HOST: ein Schritt
 let spT=0;
 function welleLos(){const V=Wv,S=V.srv;S.welle++;S.warte=plan(S.welle);S.tot=S.warte.length;S.phase=istBoss(S.welle)?'boss':'kampf';S.pt=0;S.n=0;S.rd=[];spT=30;for(const p of V.P)if(p)p.rd=0;
  const T=new Set(S.warte.map(e=>e[1]));for(const i of T){SURV.ev({a:'tor',i});tor(i)}SURV.ev({a:S.phase==='boss'?'boss':'welle',n:S.welle});ev({k:'sfx',s:'wave'})}
 // Tore (KARTE, karten_tore.js): nur der Host ruft TORE.auf/zu, TORE schickt selbst das Ereignis an die Gaeste. i undefiniert = alle zu
 const tor=i=>{if(typeof TORE==='undefined')return;try{if(i===undefined)TORE.zu&&TORE.zu();else TORE.auf&&TORE.auf(i)}catch(f){console.error('TORE',f)}};
 function welleAus(){const V=Wv,S=V.srv;SURV.ev({a:'zu'});tor();SURV.ev({a:'pause',n:S.welle});S.phase='pause';S.pt=PAUSE;S.boss=null;ev({k:'sfx',s:'ult'});
  for(const p of V.P){if(!p||p.gone)continue;if(p.down){const x=p.x,y=p.y;arRespawn(p);if(!K3D.solid(x,y)){p.x=x;p.y=y;H3.place(p)}}p.rd=0}   // K.o.-Helden stehen auf, wo sie lagen
  const g=Math.round((10+S.welle*4)*DIFF[S.df].coin);V.P.forEach((p,s)=>{if(p&&!p.gone)SURV.geld(s,g)})}   // Lohn fuer die geschaffte Welle
 function ende(){const V=Wv;V.phase='over';V.win=-1;V.pt=0;V.srv.phase='aus';SURV.ev({a:'zu'});tor();SURV.ev({a:'ende',n:V.srv.welle});ev({k:'sfx',s:'ko'});ev({k:'shake',v:8})}
 function step(){const V=Wv,S=V.srv;if(!S||V.phase!=='fight')return;const P=V.P.filter(p=>p&&!p.gone);
  if(P.length&&P.every(p=>p.down)){ende();return}
  const lebend=SURV.alle().length;S.uebrig=lebend+S.warte.length;
  if(S.phase==='pause'){if(alleBereit())S.pt=Math.min(S.pt,60);if(--S.pt<=0)welleLos();return}
  if(S.warte.length&&lebend<SURV.MAX()&&--spT<=0){const e=S.warte.shift();SURV.spawn(e[0],e[1],e[2]);spT=Math.max(8,36-S.welle*1.2)*(.7+Math.random()*.8)/DIFF[S.df].spd}
  S.uebrig=SURV.alle().length+S.warte.length;if(S.uebrig===0&&S.n>0)welleAus()}
 // ---------------------------------------------------------- BEREIT (WEITER in der Pause). Online schickt der Gast {t:'srd'}
 const alleBereit=()=>{const P=Wv.P.filter(p=>p&&!p.gone);return P.length>0&&P.every(p=>p.rd)};
 function bereit(s){const V=Wv,p=V&&V.P[s];if(!p||!V.srv||V.srv.phase!=='pause'||p.rd)return;p.rd=1;ev({k:'sfx',s:'select'})}
 function weiter(){const s=mySlot();if(NET.role==='guest'){const p=Wv.P[s];if(p&&!p.rd){p.rd=1;sendHost({t:'srd'});sfx('select')}}else bereit(s)}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='srd'){if(Wv&&Wv.srv)bereit(slot);return}h0(slot,d)}}
 {const s0=stepArena;stepArena=function(){s0();const V=Wv;if(!V||!V.srv||scene!=='arena')return;
   if(V.phase==='over'&&V.pt>=ARENDE-3)V.pt=ARENDE-4;   // das Ergebnis bleibt, bis jemand NOCHMAL oder MENUE drueckt
   if(NET.role!=='guest')step()}}
 // Waehrend der Welle laeuft keine Uhr ab, und die Punkte eines Teams zaehlen nicht
 {const c0=arCheckWin;arCheckWin=function(){if(Wv&&Wv.srv)return;return c0()}}
 return{ERST,PAUSE,BOSSALLE,faktor,plan,istBoss,weiter,bereit,alleBereit,menge,ende,team}})();
