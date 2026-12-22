// Fallen Thrones - SURVIVAL: ZAHL DER FIGUREN (Version 58, Teil Z). Weniger Truppen auf dem Bildschirm, dafuer staerkere. Regel des Hosts, Gaeste lesen nur
// =====================================================================================
// Vorher: 4 Bauten je Spieler, jede Kaserne 2 Truppen = allein bis 8, zu viert bis 32 Truppen (dazu 4 Thronlinge, 4 Helden, 14 bis 20 Monster).
// Z1a: hoechstens 2 Kasernen je Spieler = allein bis 4, zu viert bis 16 Truppen. Die anderen Bauplaetze bleiben fuer Turm und Moerser.
// Z1b (aktiv): wie a, dazu hoechstens 8 Truppen im ganzen Team. Waeren es mehr, schickt jede Kaserne ab Stufe 2 nur EINE Truppe statt zwei, die doppelt so viel Leben und Schaden hat (b.kf = 2).
//   Entschieden wird das nur in der Pause, mitten in der Welle aendert sich nichts. Faellt eine doppelte Truppe, dauert der Ersatz anderthalbmal so lang.
// 0 = wie vorher. Schalter ?z1=0, a, b (wird gemerkt), Speicher davud_zahl, SZAHL.setze(v). Online zaehlt, was beim Host eingestellt ist
// =====================================================================================
const SZAHL=(()=>{
 const KEY='davud_zahl',VA=['0','a','b'],KAS=2,TEAM=8;let va='b';
 try{const u=new URLSearchParams(location.search).get('z1');if(VA.includes(u))store.set(KEY,u);const s=store.get(KEY);if(VA.includes(s))va=s}catch(e){}
 const kas=()=>va==='0'?99:KAS,lebt=b=>b.ty==='spawn'&&!b.tot;
 // Grund, warum Spieler s diesen Bau nicht mehr setzen darf, sonst ''
 const voll=(s,ty)=>ty==='spawn'&&va!=='0'&&(Wv.bau||[]).filter(b=>lebt(b)&&b.o===s).length>=KAS?'HOECHSTENS '+KAS+' KASERNEN':'';
 // Pause (Host): eine doppelte oder zwei einfache Truppen je Kaserne? Lebende Truppen gleich anpassen
 function eichen(){const V=Wv;if(NET.role==='guest'||!V.bau||V.srv.phase!=='pause')return;let n=0;for(const b of V.bau)if(lebt(b))n+=(b.lv||1)>1?2:1;const f=va==='b'&&n>TEAM?2:1;
  for(const b of V.bau)if(b.ty==='spawn')b.kf=(b.lv||1)>1?f:1;
  for(const a of V.al){if(!a.trp||a.act==='die')continue;const b=V.bau.find(q=>q.id===a.kas),w=b&&b.kf||1,m=a.kf||1;if(!b)continue;if(w!==m){const k=w/m;a.hp*=k;a.maxhp*=k;a.dm*=k;a.kf=w}if(w>1&&a.sl>0)a.zuv=1}
  if(V.al.some(a=>a.zuv))V.al=V.al.filter(a=>{if(a.zuv)ev({k:'puff',x:r1(a.x),y:r1(a.y-10),c:'#d8d0c0',n:6});return!a.zuv})}
 {const s0=stepArena;stepArena=function(){if(typeof SURV!=='undefined'&&SURV.an()&&Wv.srv.phase==='pause')eichen();s0()}}   // vor dem Schritt, damit es beim Start der Welle schon stimmt
 return{kas,voll,eichen,TEAM,setze(v,merke){if(!VA.includes(v))return va;va=v;if(merke)store.set(KEY,v);return va},get va(){return va}}})();
