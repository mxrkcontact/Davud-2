// Fallen Thrones - DIE SECHS NEUEN HELDEN IM ONLINE-RAUM, solange es den Schalter gibt (helden6.js). Diese Datei laedt jeder, auch ohne Schalter
// =====================================================================================
// Der Host schreibt an 'lobby' und 'start', dass er sie hat (h6: 1 alles, 3 nur 3 GEGEN 3 und SHOWDOWN). Ohne Schalter kommt nichts dazu.
// Gast ohne Schalter: seine Seite laedt einmal neu und kommt mit Schalter in denselben Raum zurueck. Sonst kennt er die Nummern 17 bis 22 nicht und stuerzt ab. Steht ?helden6=0 in seiner Adresse, geht er mit einer Meldung hinaus
// Gast mit Schalter bei einem Host ohne: die sechs sind in diesem Raum versteckt
// =====================================================================================
(()=>{
 const W=!HELDEN6.an?0:HELDEN6.srv?1:3,NR=[0,1,2,3,4,5].map(i=>HELDEN6.ERST+i),T=new Set(['lobby','start']);let weg=false,zu=false;
 const zeig=()=>{if(zu){zu=false;for(const n of NR)HWAHL.AUS.delete(n)}};
 {const s0=sendAll;sendAll=function(o){if(W&&o&&T.has(o.t))o.h6=W;return s0(o)}}
 {const n0=netReset;netReset=function(){zeig();return n0.apply(this,arguments)}}
 function neu(h,inRunde){const u=new URLSearchParams(location.search);
  if(u.has('helden6'))return leaveNet('Der Host spielt mit neuen Helden. Oeffne seinen Link');
  const c=NET.code,los=()=>location.replace(location.pathname+'?'+u);weg=true;u.set('raum',c);u.set('helden6',h);
  if(inRunde)return netReset(),los();
  sendHost({t:'bye'});leaveNet('Neue Helden werden geladen');setTimeout(los,500)}   // erst abmelden: sonst haelt der Host den alten Platz noch bis zu 5 s fuer besetzt, der Gast saesse doppelt im Raum oder ein voller Raum wiese ihn ab
 {const g0=onGuestData;onGuestData=function(d){if(weg)return;
   if(d&&T.has(d.t)){const h=d.h6|0;if(h&&!W)return neu(h===3?3:1,d.t==='start');
    if(!h&&W&&!zu){zu=true;for(const n of NR)HWAHL.AUS.add(n);say('Der Host spielt ohne die neuen Helden')}}
   return g0(d)}}
})();
