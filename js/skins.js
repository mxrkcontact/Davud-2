// Fallen Thrones - SKINS: wer traegt welchen Skin. Die Figuren selbst stehen in helden3d_neulook.js und helden3d_skin_a.js bis _f.js, Knopf und Auswahl in skins_wahl.js
// =====================================================================================
// Eigene Wahl je Held: SKINS.mein(ci), gemerkt im Browser (davud_modell). Im Kampf traegt jeder Spieler seine Nummer in p.skin (skins_wahl.js), Bots das normale Aussehen.
// NEULOOK kennt immer nur EINEN Skin je Held zugleich. Darum stellt SKINS.stell(p) vor jedem Bau und jeder Haltung den richtigen ein (helden3d.js) und gibt den Zusatz fuer den Formen-Schluessel zurueck ('' = normal).
// =====================================================================================
const SKINS=(()=>{
 const N=NEULOOK,MEIN={},std=ci=>N.STD[ci]|0,rar=(ci,n)=>n===std(ci)?-1:(N.SELTEN[ci]||{})[n]??-2;
 const da=ci=>ci!=='k'&&!!N.NAME[ci];
 // Nur echte Skins gelten, alles andere (auch Unsinn aus dem Netz) wird das normale Aussehen
 const gut=(ci,n)=>da(ci)&&Number.isInteger(n)&&rar(ci,n)>-2?n:std(ci);
 for(const c in N.NAME)if(c!=='k')MEIN[c]=gut(+c,N.WAHL[c]);
 const mein=ci=>gut(ci,MEIN[ci]),liste=ci=>da(ci)?[std(ci),...Object.keys(N.NAME[ci]).map(Number).filter(n=>rar(ci,n)>=0).sort((a,b)=>rar(ci,a)-rar(ci,b)||a-b)]:[0];
 const von=p=>{const ci=p.ci==='ek'?16:p.ci;if(p.feind)return(N.NAME[ci]||{})[p.skin]?p.skin:std(ci);   // Gegnerhelden im SURVIVAL (helden3d_feind.js): eigene Ruestung, nie waehlbar
  return gut(ci,p.skin??MEIN[ci])};
 function stell(p){const ci=p.ci==='ek'?16:p.ci;if(!da(ci))return'';const n=von(p);if(N.WAHL[ci]!==n)N.setze(ci,n,false);return n===std(ci)?'':'~'+n}
 // Fotos (buehne3d.js): Zusatz zum Schluessel. Ohne Angabe gilt die eigene Wahl, Thronlinge haben keine Skins
 const marke=(ci,art,n)=>{if(art[0]==='k'&&art!=='kopf'||!da(ci))return'';n=gut(ci,n??MEIN[ci]);return n===std(ci)?'':'~'+n};
 let zahl=0;
 function setz(ci,n){n=gut(ci,n);if(!da(ci)||MEIN[ci]===n)return false;MEIN[ci]=n;zahl++;N.setze(ci,n);return true}

 // ---------------------------------------------------------- DINGE DER HELDEN (Nells Schattenriese, Eskarons Thronkanone): je Skin eine eigene Form, gebaut fuer die Skins in der Runde, sonst beim ersten Zeigen
 // Eine Form der Entwicklung (evo3d.js) zaehlt wie ein Skin: '^Stufe.Weg'
 const art=p=>{const f=typeof EVO3!=='undefined'&&EVO3.traegt?EVO3.traegt(p):null;return f&&EVO3.H[EVO3.held(p.ci)].teile?'^'+f.s+'.'+f.w:von(p)},DV={},dingVor=(ci,n)=>{for(const f of DV[ci]||[])f(n)};
 let wem=null;const wer=o=>{wem=Wv&&Wv.P&&Wv.P[o]||null};
 function ding(ci,bau,max,o){const M=new Map(),TL=FX3.TEIL;let A0=null;
  const teil=n=>{let m=M.get(n);if(!m){const z=FX3.W.modell(()=>{if(typeof n==='string')EVO3.anwenden(ci,+n[1],+n[3]);else if(typeof EVO3!=='undefined'&&EVO3.stell&&EVO3.da(ci)){EVO3.zurueck(ci);stell({ci,skin:n})}else stell({ci,skin:n});bau()},max,o);m={z,t:TL.pop(),an:false};M.set(n,m)}if(!m.an&&A0){m.an=true;m.t.netze(...A0)}return m};
  (DV[ci]=DV[ci]||[]).push(n=>{if(A0)teil(n)});
  TL.push({netze(T,sc,q){A0=[T,sc,q];const S=new Set((Wv&&Wv.P||[]).filter(p=>p&&(p.ci===ci||ci===16&&p.ci==='ek')).map(art));for(const n of S)teil(n)},
   je(k){for(const m of M.values())if(m.an)m.t.je(k)},weg(sc){for(const m of M.values())if(m.an){m.t.weg(sc);m.an=false}A0=null}});
  return{zeig(x,y,z,w){teil(wem&&(wem.ci===ci||ci===16&&wem.ci==='ek')?art(wem):mein(ci)).z.zeig(x,y,z,w)}}}
 return{da,std,rar,gut,mein,liste,von,stell,marke,setz,wer,ding,dingVor,n:()=>zahl,name:(ci,n)=>n===std(ci)?'NORMAL':N.NAME[ci][n]}})();
