// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: Figuren, Bewegungen und Effekte der Formen. NUR BILD, nie Spielregel. Verzeichnis: evo.js
// =====================================================================================
// Wirkt nur, wenn EVOS.an() gilt und der Held mindestens Stufe 1 hat. 3 gegen 3, Showdown, Wellen und Duell laufen daran vorbei.
// Mit Skin bleibt die FIGUR der Skin (samt seiner Bewegungen), die Effekte gelten trotzdem (e.skin = true).
//
// EVO3.neu(ci,{...}) in evo3d_<held>.js. s = Stufe 1 bis 3, w = Weg 0 oder 1. Alles ausser bau ist weglassbar:
//  bau(C,q,s,w)    Figur im Baukasten NEULOOK.BK und H3N.W, Knochen wie in helden3d_neu.js. Am besten function* mit yield nach jedem Koerperteil:
//                  so entsteht die Form im Kampf in kleinen Stuecken. Zwischen zwei yield darf nichts im Baukasten offen sein (kein yield innerhalb von orte()).
//                  Augen ueber W.blick, dann kommen Brauen, Mund und Ausdruck von selbst. H3N.W.GREC=null am Ende von bau = kein bewegtes Gesicht
//  ek(C,q,s,w)     nur Eskaron: der Koenig zu Fuss
//  mass(s,w)       Masse der Form, ueberschreibt D[ci] ({hh, sh, kk, os, us, kl, tuch, busch ...}); was fehlt, bleibt wie am Helden. Eskaron zu Fuss: massEk(s,w)
//  zusatz(x,s,w,alt)  eigene Knochen je Bild wie D[ci].zusatz; alt() = die des Helden (fehlt zusatz, laeuft alt() allein)
//  haltung(X)      veraendert JEDE Pose der Form (z. B. schweben, breiter stehen): X.Z rein, neue Pose raus
//  bew             Bewegungen: {steh,lauf,light,special,dash,ult,hit,ko,sieg,verloren,sprung,landung,sturm,wirbel: X=>Pose}, nur was neu ist, sonst gilt die Bewegung des Helden.
//                  Je Form eigene: bew['3.0']={light:X=>...} (Stufe.Weg), bew['3']={...} (beide Wege der Stufe). Gesucht wird '3.0', dann '3', dann bew selbst. Eskaron zu Fuss: bew.ek={...} ebenso
//                  X = {Z0 Pose des Helden, Z dieselbe (Kopie), I Grundhaltung, art, p, S, w, k Bild der Attacke, t Bilder seit Beginn, tk, dt, s Bild des Treffers, e Ende, nr Schlagzaehler, ci, st Stufe, wg Weg}
//                  Werkzeug: BWG.P, BWG.plus, BWG.bahn, BWG.beine, BWG.leben, BWG.huegel, BWG.stufe, BWG.wipp ... X.S.bwR = ganze Figur drehen, X.S.bwB = Waffe darf in den Boden, X.S.dx = vor/zurueck. Uebergaenge macht evo3d.js
//  fx(p,s,S,art,o,e,alt)  Effekte an der Figur, einmal je Schritt, wie FX3.HELD: o.x,o.y,o.z Ort, o.a Richtung, s Figur (s.griff, s.spitze ...). alt() = Effekte des Helden. e = {s,w:[Weg1,Weg2,Weg3],skin,f:'3.0'}
//  proj            {a_blitz:(p,f,g,z,e,alt)=>..., a_neu:...}: Geschosse und Bodendinge wie FX3.PROJ. p = {t,x,y,vx,vy,age,r,col,o}, f = Gedaechtnis, g = Bodenhoehe, z = Tiefe (3D). alt() = das alte Bild. Neue Arten brauchen nur hier einen Eintrag,
//                  2D malt evo3d.js einen einfachen Leuchtpunkt in proj2d[t] (Farbe) oder der Farbe der Form
//  ende            {a_blitz:(q,e,alt)=>...}: einmal, wenn das Geschoss verschwindet. q = letzter Stand {x,y,z,vx,vy,age,o,r}. Bei neuen Arten muss proj dafuer FX3B.hier(p,f,x,y,z) rufen
//  teile(s,w)      {monster,arm,kopf,thronFuss,thronFluegel,thronRohr: ()=>bauen}: Dinge des Helden je Form (H3F.BAU). Nell, Eskaron
//  k               Groesse je Stufe, Standard [1.05,1.12,1.22]
// EVO3.modell(ci,bau(s,w),max,{rand,je}) = eigenes 3D-Ding (Geschoss, Beschwoerung) mit denselben Werkzeugen, wird nur gebaut, wenn der Held mitspielt. je:true = je Form ein eigenes. Zeigen: m.zeig(x,y,z,{a,n,r,s,c},e)
// Fuer den Spielablauf: EVO3.vor(ci,e) baut die zwei naechsten Formen in Stuecken vor (laeuft fuer alle Spieler der Runde auch von selbst), EVO3.fertig(ci,e) = beide da, EVO3.weg() raeumt Formen weg, die niemand traegt oder als naechste bekommt.
// EVO3.bild(ci,s,w) = kleines Bild der Form (Canvas) oder null, solange es laedt (karten/evo_<ci>.webp; s = 0: Grundform). Grenze je Figur: 7410 Dreiecke HOCH, 4548 NIEDRIG
// =====================================================================================
const EVO3=(()=>{
 const H={},K0=[1.05,1.12,1.22],geht=typeof H3N!=='undefined'&&!!H3N&&typeof NEULOOK!=='undefined'&&!!NEULOOK&&typeof BWG!=='undefined'&&!!BWG;
 const held=ci=>ci==='ek'?16:ci,da=ci=>!!H[held(ci)]&&!!H[held(ci)].bau,laut={},melde=(wo,e)=>{if(!laut[wo]){laut[wo]=1;console.error('Entwicklung '+wo,e)}};
 const gross=(ci,s)=>s>0?((H[held(ci)]||{}).k||K0)[s-1]:1;
 if(!geht)return{H,neu(ci,o){H[ci]=Object.assign(H[ci]||{},o)},da,gross,modell:()=>({zeig(){},vor(){}})};
 const W=H3N.W,{D,FIG,BEW,OFS:O}=W,BK=NEULOOK.BK,BAU=H3F.BAU,N=O.s+3,wink=a=>Math.atan2(Math.sin(a),Math.cos(a));

 // ---------------------------------------------------------- WELCHE FORM
 // {s,w} der Figur, null = Grundfigur oder Skin
 const nackt=p=>SKINS.von(p)===SKINS.std(held(p.ci));
 // Gegnerhelden (p.feind) tragen die Form in den Farben ihrer Welt: nr = ihr Skin 90, 91 oder 92, gefaerbt von FEIND3.faerbe (helden3d_feind.js)
 const feindNr=p=>p.feind&&typeof FEIND3!=='undefined'&&FEIND3.faerbe&&FEIND3.LOOK[p.ci]?p.skin:0;
 const traegt=p=>{if(!EVOS.an()||!p.evo||!da(p.ci))return null;const s=EVOS.stufe(p.evo),nr=s?feindNr(p):0;return s&&(nr||nackt(p))?{s,w:EVOS.weg(p.evo,s),nr}:null};
 // Stand fuer Effekte: auch mit Skin
 const stand=p=>{if(!p||!EVOS.an()||!p.evo||!H[held(p.ci)])return null;const s=EVOS.stufe(p.evo);if(!s)return null;const E=p.evo;return{s,w:[E[0],s>1?E[1]:-1,s>2?E[2]:-1],skin:!nackt(p),f:s+'.'+EVOS.weg(E,s)}};

 // ---------------------------------------------------------- FORM EINSTELLEN (wie NEULOOK.setze, aber nur solange gebraucht)
 // D[c], FIG[c], BEW[c] und H3F.BAU gibt es je Held nur einmal. D[c].evoK merkt, dass gerade eine Form darin steckt; stellt NEULOOK einen Skin ein, ist sie von selbst wieder weg
 const D0={},T0={},GEZ={},gen=r=>{if(r&&typeof r.next==='function')while(!r.next().done);};
 const plaetze=c=>c===16&&D.ek?[16,'ek']:[c];
 function zurueck(c){for(const x of plaetze(c)){const d=D[x];if(d.evoK){for(const k in d)if(!(k in D0[x]))delete d[k];Object.assign(d,D0[x])}if(FIG[x]&&FIG[x].evo)FIG[x]=FIG[x].evo}
  const t=T0[c];if(t){for(const k in t)if(BAU[k]&&BAU[k].evo)BAU[k]=t[k];T0[c]=null}}
 function anwenden(c,s,w,nr=0){const key=s+'.'+w,o=H[c];if(D[c].evoK===key&&(D[c].evoN||0)===nr&&FIG[c].evo)return;
  if(!GEZ[c]){GEZ[c]=1;NEULOOK.setze(c,NEULOOK.WAHL[c]??SKINS.std(c),false)}
  zurueck(c);if(NEULOOK.WAHL[c]!==undefined&&NEULOOK.WAHL[c]!==SKINS.std(c))NEULOOK.setze(c,SKINS.std(c),false);
  for(const x of plaetze(c)){const d=D[x],ek=x==='ek',alt=D0[x]=Object.assign({},d),m=ek?o.massEk&&o.massEk(s,w):o.mass&&o.mass(s,w),z=o.zusatz,bau=ek?o.ek:o.bau;
   Object.assign(d,{zier:false},m,{evoK:key,evoN:nr});if(z)d.zusatz=v=>z(v,s,w,()=>alt.zusatz&&alt.zusatz(v),ek);
   if(bau){const f0=FIG[x],f=C=>{BK.mischen();BK.SP=1;W.K=0;W.GL=0;const i0=nr?W.stand().M.teil.length:0;try{gen(bau(C,W.fein>=1?1:0,s,w));if(nr)gen(FEIND3.faerbe(c,nr,i0))}finally{BK.SP=1}};f.evo=f0;FIG[x]=f}}
  if(o.teile){const t=o.teile(s,w)||{};T0[c]={};for(const k in t){T0[c][k]=BAU[k];const f=(...a)=>{BK.mischen();BK.SP=1;W.K=0;W.GL=0;return t[k](...a)};f.evo=1;BAU[k]=f}}}
 // Vor jedem Bau und jeder Haltung (helden3d.js): stellt ein und gibt den Zusatz fuer den Formen-Schluessel zurueck
 function stell(p){const c=held(p.ci),f=traegt(p);if(!H[c])return SKINS.stell(p);spaet();if(!f){if(D[c]&&(D[c].evoK||FIG[c].evo))zurueck(c);return SKINS.stell(p)}anwenden(c,f.s,f.w,f.nr);return'^'+f.s+'.'+f.w+(f.nr?'~'+f.nr:'')}

 // ---------------------------------------------------------- BEWEGUNGEN: Schicht um BEW[c], unter dem GEFUEHL
 const such=(b,f,art)=>{if(!b)return null;const a=b[f],c=b[f[0]];return a&&a[art]||c&&c[art]||(typeof b[art]==='function'?b[art]:null)};
 function haken(x){const b0=BEW[x],c=held(x);if(!b0||b0.evo)return;
  const f=(art,p,S,w)=>{const Z0=b0(art,p,S,w),k=D[x].evoK;if(!k||!Z0){S.evV=null;return Z0}
   const o=H[c],fn=such(x==='ek'?o.bew&&o.bew.ek:o.bew,k,art),tk=w.tk,neu=S.evA!==art||S.evT!==S.t0||S.evN!==S.nr||S.evK!==k;let Z=Z0;
   if(fn||o.haltung){const q=p.mv||{s:5,a:4,r:9},X={Z0,Z:Z0.slice(),I:BWG.grund(x)||Z0,art,p,S,w,k:p.at,t:tk-(S.t0||0),tk,dt:Math.max(0,Math.min(5,tk-(S.evL??tk))),s:q.s,e:q.s+(q.a||0)+(q.r||0),nr:S.nr,ci:x,st:+k[0],wg:+k[2]};
    try{if(fn){S.bwR=S.bwB=0;S.dx=0;S.bwX=0;Z=fn(X)||Z0;const h=S.bwH&&S.bwH.O;if(h){Z=Z.slice();for(let i=0;i<N;i++)Z[i]+=h[i]}}if(o.haltung){X.Z=Z===Z0?Z0.slice():Z;Z=o.haltung(X)||Z}}catch(e){melde('Bewegung '+x+' '+k+' '+art,e);Z=Z0}}
   if(neu){const a=S.evV,vor=S.evF;S.evE=0;if(a&&(fn||vor)&&a!==Z){const d=S.evD||(S.evD=new Float64Array(N));for(let i=0;i<N;i++){d[i]=a[i]-Z[i];if(i===O.y||i===O.y+2||i===O.n)d[i]=wink(d[i])}S.evE=tk+(S.evU=art==='light'||art==='special'||art==='ult'?4:art==='ko'||art==='hit'||art==='dash'?3:9)}S.evA=art;S.evT=S.t0;S.evN=S.nr;S.evK=k}
   if(fn||S.evE>tk)S.von=null;
   if(S.evE>tk){const u=(S.evE-tk)/S.evU,r=u*u*(3-2*u),d=S.evD;Z=Z===Z0?Z.slice():Z;for(let i=0;i<N;i++)Z[i]+=d[i]*r}
   S.evF=fn?1:0;S.evL=tk;S.evV=Z.slice();return Z};
  f.evo=1;if(b0.bwg)f.bwg=1;if(b0.schliff)f.schliff=1;BEW[x]=f}

 // ---------------------------------------------------------- EFFEKTE: Schicht um FX3.HELD, FX3.PROJ und FX3B.ENDE. Erst beim ersten Gebrauch, weil manche Effektdateien spaeter laden
 let an=false;const PA={},EA={};
 function spaet(){if(an||typeof FX3==='undefined'||!FX3.PROJ||typeof FX3B==='undefined'||!FX3B||typeof AA==='undefined')return;an=true;for(const c in H)fxAn(+c)}
 function fxAn(c){const o=H[c];
  for(const x of plaetze(c)){const h0=FX3.HELD[x];if(o.fx&&!(h0&&h0.evo)){const f=FX3.HELD[x]=(p,s,S,art,q)=>{const e=stand(p),alt=()=>h0&&h0(p,s,S,art,q);if(!e)return alt();try{o.fx(p,s,S,art,q,e,alt)}catch(er){melde('Effekt '+x+' '+art,er)}};f.evo=1}}
  for(const t in o.proj||{}){if(PA[t]){PA[t].f[c]=o.proj[t];continue}const P0=FX3.PROJ[t],m=PA[t]={f:{[c]:o.proj[t]}},neu=!P0;if(neu)FX3.WEG[t]=true;
   FX3.PROJ[t]=(p,f,g,z)=>{const h=Wv.P&&Wv.P[p.o],c0=h&&held(h.ci),F=m.f[c0],alt=()=>P0&&P0(p,f,g,z),e=F&&(stand(h)||(neu?{s:1,w:[0,-1,-1],f:'1.0'}:null));if(!e)return alt();try{F(p,f,g,z,e,alt)}catch(er){melde('Geschoss '+t,er)}};
   if(neu&&!AA.BILD[t]){const farbe=q=>{const h=Wv.P&&Wv.P[q.o],d=h&&EVOS.form(held(h.ci),h.evo);return(o.proj2d||{})[t]||d&&d.c||'#ffffff'};AA.BILD[t]={B:q=>q.vx||q.vy?0:q.r,H:[20,20,38,6],b:q=>{if(!q.vx&&!q.vy)AA.oval(q.x,q.y,q.r,farbe(q),'#ffffff',.35,1.5)},h:q=>{if(q.vx||q.vy){circ(ctx,q.x,q.y-16,Math.min(q.r||8,14)*.8,farbe(q));circ(ctx,q.x,q.y-16,Math.min(q.r||8,14)*.35,'#ffffff')}}}}}
  for(const t in o.ende||{}){if(EA[t]){EA[t].f[c]=o.ende[t];continue}const E0=FX3B.ENDE[t],m=EA[t]={f:{[c]:o.ende[t]}};FX3B.ENDE[t]=q=>{const h=Wv&&Wv.P&&Wv.P[q.o],F=h&&m.f[held(h.ci)],alt=()=>E0&&E0(q),e=F&&stand(h);if(!e)return alt();try{F(q,e,alt)}catch(er){melde('Ende '+t,er)}}}}

 // ---------------------------------------------------------- EIGENE 3D-DINGE, nur fuer mitspielende Helden
 const DINGE={};
 function modell(ci,bau,max,o={}){const M=new Map(),TL=FX3.TEIL;let A0=null;
  const teil=(s,w)=>{const id=o.je?s+'.'+w:'x';let m=M.get(id);if(!m){const z=FX3.W.modell(()=>{BK.mischen();BK.SP=1;W.K=0;W.GL=0;gen(bau(s,w))},max,o);m={z,t:TL.pop(),an:false};M.set(id,m)}if(!m.an&&A0){m.an=true;m.t.netze(...A0)}return m};
  TL.push({netze(T,sc,q){A0=[T,sc,q];if(EVOS.an())for(const p of Wv.P||[]){if(!p||held(p.ci)!==ci)continue;const f=EVOS.stufe(p.evo);if(!o.je)teil(1,0);else if(f)teil(f,EVOS.weg(p.evo,f))}},
   je(k){for(const m of M.values())if(m.an)m.t.je(k)},weg(sc){for(const m of M.values())if(m.an){m.t.weg(sc);m.an=false}A0=null}});
  const z={zeig(x,y,zz,w,e){const s=e?e.s:1;teil(s,e?Math.max(0,e.w[s-1]):0).z.zeig(x,y,zz,w)},vor(s,w){if(A0&&!(M.get(o.je?s+'.'+w:'x')||{}).an)teil(s,w)}};(DINGE[ci]=DINGE[ci]||[]).push(z);return z}

 // ---------------------------------------------------------- VORBAUEN IN STUECKEN
 let Q=[],JOB=null,uhrV=0;const schluessel=(x,s,w,nr)=>x+':^'+s+'.'+w+(nr?'~'+nr:''),FO=()=>H3D.form;
 function* ganz(x,q,s,w,nr){BK.mischen();const c=held(x),o=H[c],C=LOOK(x),i0=nr?W.stand().M.teil.length:0,r=(x==='ek'?o.ek:o.bau)(C,q,s,w);if(r&&r.next)yield*r;yield;if(nr)yield*FEIND3.faerbe(c,nr,i0);if(D[x].zier!==false)W.zier(x,C);if(W.GREC&&typeof GEF!=='undefined'&&GEF)GEF.bau(x,C,W);W.GREC=null;yield;const g=W.fertig();if(typeof GEF!=='undefined'&&GEF)GEF.mitte(g);return g}
 const LOOK=x=>lookC(held(x),null);
 function auf(x,s,w,nr=0){const k=schluessel(x,s,w,nr);if(FO().hat(k)||Q.some(j=>j.k===k)||JOB&&JOB.k===k)return;Q.push({k,x,s,w,nr,c:held(x)})}
 // Gegnerhelden der naechsten Helden-Welle: L = [[Held, evo, Skin], ...]. Ihre Figuren und Dinge entstehen in der Pause davor
 let FW=new Set();
 function feind(L){FW=new Set();for(const[ci,e,nr]of L){const s=EVOS.stufe(e),w=EVOS.weg(e,s);if(!s||!da(ci))continue;FW.add(schluessel(ci,s,w,nr));auf(ci,s,w,nr);Q.push({f(){for(const d of DINGE[ci]||[])d.vor(s,w)}})}}
 function next(ci,e){const c=held(ci),n=EVOS.stufe(e);if(!da(c)||n>=3)return[];const L=[];for(const w of[0,1])for(const x of plaetze(c))if(x!=='ek'||H[c].ek)L.push([x,n+1,w]);return L}
 function vor(ci,e){for(const l of next(ci,e))auf(...l);const c=held(ci),n=EVOS.stufe(e);if(da(c)&&n<3)for(const w of[0,1])Q.push({f(){for(const d of DINGE[c]||[])d.vor(n+1,w);if(H[c].teile)SKINS.dingVor(c,'^'+(n+1)+'.'+w)}})}
 const fertig=(ci,e)=>next(ci,e).every(l=>FO().hat(schluessel(...l)));
 // Ein Stueck Arbeit. Zurueck: false = nichts mehr zu tun
 function stueck(){if(!JOB){JOB=Q.shift();if(!JOB)return false;if(JOB.f){const f=JOB.f;JOB=null;try{f()}catch(e){melde('Vorbau',e)}return true}if(FO().hat(JOB.k)){JOB=null;return true}JOB.st=W.leer(FO().q);JOB.q=FO().q;JOB.sp=1;JOB.g=ganz(JOB.x,FO().q?1:0,JOB.s,JOB.w,JOB.nr)}
  const j=JOB;if(j.q!==FO().q){JOB=null;auf(j.x,j.s,j.w,j.nr);return true}if(j.geo){FO().setz(j.k,j.geo);JOB=null;return true}
  const alt=W.stand(j.st);let r=null;try{anwenden(j.c,j.s,j.w,j.nr);BK.SP=j.sp;r=j.g.next();j.sp=BK.SP}catch(e){melde('Bau '+j.k,e);JOB=null}finally{BK.SP=1;j.st=W.stand(alt)}if(r&&r.done)j.geo=r.value;return true}
 // Je Bild (H3D.begin): hoechstens etwa zwei Millisekunden. Sorgt auch dafuer, dass fuer jeden Spieler der Runde die naechsten zwei Formen bereitliegen
 let letzte='';
 function arbeite(){if(!FO().da)return;const V=typeof Wv!=='undefined'?Wv:null;
  if(V&&V.srv&&!V.evoV&&V.arena&&V.P&&++uhrV%20===0){const k=V.P.map(p=>p&&!p.gone&&!p.feind&&da(p.ci)?p.slot+':'+p.ci+':'+(p.evo||[]).join():'').join('|');if(k!==letzte){letzte=k;for(const p of V.P)if(p&&!p.gone&&!p.feind&&da(p.ci)&&(nackt(p)||DINGE[p.ci]))vor(p.ci,p.evo);if(uhrV>200)weg()}}
  if(!JOB&&!Q.length)return;const t=performance.now();do if(!stueck())break;while(performance.now()-t<1.6)}
 // Ladebild: die ersten zwei Formen des Spielers
 function* laden(p){if(!Wv||!Wv.srv||!da(p.ci)||!nackt(p))return;vor(p.ci,p.evo);letzte='';for(let n=0;n<400&&stueck();n++)if(n%6===5)yield}
 // Fuer die Seite ENTWICKLUNGEN: eine Form zuerst bauen (samt ihren 3D-Dingen). true = sie ist da. leer(L) raeumt alle Formen weg, deren Held nicht in L steht
 function bereit(ci,s,w,eilig){const c=held(ci);if(!s||!da(c)||!FO().da)return true;const L=plaetze(c).filter(x=>x!=='ek'||H[c].ek),da1=L.every(x=>FO().hat(schluessel(x,s,w)));if(da1)return true;for(const x of L)auf(x,s,w);
  if(eilig){const v=[],r=[];for(const j of Q)(j.c===c&&j.s===s&&j.w===w?v:r).push(j);Q=v.concat(r)}return false}
 function leer(L=[]){Q=Q.filter(j=>!j.f&&L.includes(j.c));if(JOB&&!L.includes(JOB.c))JOB=null;if(FO().da)for(const k of FO().alle())if(k.includes(':^')&&!L.includes(held(k.startsWith('ek')?'ek':parseInt(k))))FO().weg(k)}
 // Kleine Bilder der Formen: karten/evo_<ci>.webp, aus dem Spiel fotografiert (.claude/werkzeug/evo.mjs karten), sieben nebeneinander: Grundform, 1A, 1B, 2A, 2B, 3A, 3B. Erst beim ersten Gebrauch geladen
 const BI={};function bild(ci,s,w){const c=held(ci);let b=BI[c];if(b===undefined){if(typeof Image==='undefined')return null;b=BI[c]={L:[]};const I=b.I=new Image();I.src='karten/evo_'+c+'.webp'}const I=b.I;if(!I.complete||!I.naturalWidth)return null;
  const i=s?s*2-1+(w>0?1:0):0;if(!b.L[i]){const n=I.naturalWidth/7,C=document.createElement('canvas');C.width=n;C.height=I.naturalHeight;C.getContext('2d').drawImage(I,i*n,0,n,C.height,0,0,n,C.height);b.L[i]=C}return b.L[i]}
 function weg(){const N1=new Set(FW);for(const p of typeof SHELD!=='undefined'?SHELD.L:[]){const f=traegt(p);if(f)N1.add(schluessel(p.ci,f.s,f.w,f.nr))}
  for(const p of(Wv&&Wv.P)||[]){if(!p||p.gone||p.feind||!da(p.ci))continue;const s=EVOS.stufe(p.evo);if(s)for(const x of plaetze(held(p.ci)))N1.add(schluessel(x,s,EVOS.weg(p.evo,s)));for(const l of next(p.ci,p.evo))N1.add(schluessel(...l))}
  Q=Q.filter(j=>j.f||N1.has(j.k));for(const k of FO().alle())if(k.includes(':^')&&!N1.has(k))FO().weg(k)}

 function neu(ci,o){H[ci]=Object.assign(H[ci]||{},o);for(const x of plaetze(ci))haken(x);if(an)fxAn(ci)}
 return{H,neu,da,held,gross,stell,traegt,stand,anwenden,zurueck,modell,vor,feind,fertig,weg,bereit,leer,bild,laden,arbeite,stueck,schluessel,spaet,info:()=>({warten:Q.length+(JOB?1:0),laut:Object.keys(laut)})}})();
