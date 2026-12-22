// Fallen Thrones - SURVIVAL: ZAHL DER FIGUREN (Version 58, Teil Z). Weniger Truppen auf dem Bildschirm, dafuer staerkere. Regel des Hosts, Gaeste lesen nur
// =====================================================================================
// Entscheidung des Nutzers (22.12.2026): je Spieler hoechstens 5 Bauten (MAXJE in survival_bau.js) und hoechstens 3 je Sorte, also hoechstens 3 Kasernen mit je 2 Truppen = 6 Truppen je Spieler.
// Z1a: nur diese Grenzen = allein bis 6, zu viert bis 24 Truppen.
// Z1b (aktiv): wie a, dazu im Team moeglichst nicht mehr als 8 Truppen. Waeren es mehr, schickt jede Kaserne ab Stufe 2 nur EINE Truppe statt zwei, die doppelt so viel Leben und Schaden hat (b.kf = 2).
//   Jede Kaserne behaelt mindestens eine Truppe: zu dritt hoechstens 9, zu viert hoechstens 12, wenn wirklich alle 3 Kasernen bauen. Allein greift das nie.
//   Entschieden wird das nur in der Pause, mitten in der Welle aendert sich nichts. Faellt eine doppelte Truppe, dauert der Ersatz anderthalbmal so lang.
// 0 = keine Grenze je Sorte, keine doppelten Truppen. Schalter ?z1=0, a, b (wird gemerkt), Speicher davud_zahl, SZAHL.setze(v). Online zaehlt, was beim Host eingestellt ist
// =====================================================================================
const SZAHL=(()=>{
 const KEY='davud_zahl',VA=['0','a','b'],JE=3,TEAM=8,NAME3={arrow:'BOGENTUERME',mortar:'MOERSER',spawn:'KASERNEN'};let va='b';
 try{const u=new URLSearchParams(location.search).get('z1');if(VA.includes(u))store.set(KEY,u);const s=store.get(KEY);if(VA.includes(s))va=s}catch(e){}
 const lebt=b=>b.ty==='spawn'&&!b.tot;
 // Grund, warum Spieler s diesen Bau nicht mehr setzen darf, sonst ''
 const voll=(s,ty)=>va!=='0'&&NAME3[ty]&&(Wv.bau||[]).filter(b=>b.ty===ty&&!b.tot&&b.o===s).length>=JE?'HOECHSTENS '+JE+' '+NAME3[ty]:'';
 // Pause (Host): eine doppelte oder zwei einfache Truppen je Kaserne? Lebende Truppen gleich anpassen
 function eichen(){const V=Wv;if(NET.role==='guest'||!V.bau||V.srv.phase!=='pause')return;let n=0;for(const b of V.bau)if(lebt(b))n+=(b.lv||1)>1?2:1;const f=va==='b'&&n>TEAM?2:1;
  for(const b of V.bau)if(b.ty==='spawn')b.kf=(b.lv||1)>1?f:1;
  for(const a of V.al){if(!a.trp||a.act==='die')continue;const b=V.bau.find(q=>q.id===a.kas),w=b&&b.kf||1,m=a.kf||1;if(!b)continue;if(w!==m){const k=w/m;a.hp*=k;a.maxhp*=k;a.dm*=k;a.kf=w}if(w>1&&a.sl>0)a.zuv=1}
  if(V.al.some(a=>a.zuv))V.al=V.al.filter(a=>{if(a.zuv)ev({k:'puff',x:r1(a.x),y:r1(a.y-10),c:'#d8d0c0',n:6});return!a.zuv})}
 {const s0=stepArena;stepArena=function(){if(typeof SURV!=='undefined'&&SURV.an()&&Wv.srv.phase==='pause')eichen();s0()}}   // vor dem Schritt, damit es beim Start der Welle schon stimmt
 return{JE,voll,eichen,TEAM,setze(v,merke){if(!VA.includes(v))return va;va=v;if(merke)store.set(KEY,v);return va},get va(){return va}}})();
