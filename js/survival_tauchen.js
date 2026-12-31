// Fallen Thrones - SURVIVAL: ABGETAUCHTE UND EINGEGRABENE MONSTER. Solange eines unten ist, zielt niemand auf es: keine Tuerme, keine Truppen, keine Mitspieler, keine Zielhilfe
// =====================================================================================
// Anmelden: MON.W[art].taucht='sturm' (die Haltung ma, in der es unten ist) und MON.W[art].zu fuer die Unverwundbarkeit. Mehr braucht eine Art nicht. HAIKRIEGER: survival_atlantis.js
// Liest nur art und ma, beides steht im Schnappschuss: Host und Gast sehen dasselbe. Gezaehlt wird das Monster weiter (SURV.alle, SURV.zahl): die Welle endet nicht, solange es unten ist.
// Muss nach allen anderen Dateien stehen, die arEnemies, updAllies und H3.world erweitern.
const TAUCHEN=(()=>{
 if(typeof MON==='undefined'||typeof SURV==='undefined'||typeof H3==='undefined'||typeof arEnemies!=='function'||typeof updAllies!=='function')return null;
 const W=MON.W,unten=m=>{if(!m||!m.ma||!m.mon)return false;const K=W[m.art];return K!==undefined&&K.taucht===m.ma},srv=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv;
 {const l0=SURV.lebt;SURV.lebt=m=>l0(m)&&!(srv()&&unten(m))}                         // Tuerme, Flammen, Mitspieler, Waren
 {const e0=arEnemies;arEnemies=function(){e0();const V=Wv;if(!srv()||!V.en)return;let da=false;for(const m of V.al)if(unten(m)){da=true;break}if(!da)return;   // Helden: Treffer und Zielhilfe
   for(const L of V.en){if(!L)continue;let n=0;for(let i=0;i<L.length;i++)if(!unten(L[i]))L[n++]=L[i];L.length=n}}}
 // Truppen merken sich ihre Ziele selbst (survival_truppen.js) und lassen alles aus, was noch aus dem Boden steigt: so gilt fuer sie waehrend ihres Schritts auch, was unten ist
 const U=[];{const w0=H3.world;H3.world=function(){U.length=0;if(srv())for(const m of Wv.al)if(unten(m))U.push(m);try{return w0.apply(this,arguments)}finally{U.length=0}}}
 {const a0=updAllies;updAllies=function(){const V=Wv;if(!U.length||V.al.length!==1||!V.al[0].trp)return a0.apply(this,arguments);const A=U.map(m=>m.act);for(const m of U)m.act='rise';try{return a0.apply(this,arguments)}finally{U.forEach((m,i)=>{m.act=A[i]})}}}
 return{unten}})();
