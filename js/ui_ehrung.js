// Fallen Thrones - Siegerehrung Variante d (UI_WAHL.ehrung==='d'): waehrend der Auszeichnungs-Karten steht nur der beste Spieler gross in 3D in seiner Siegerpose,
// die drei anderen Karten liegen als Leiste unten (arena_ehrung.js kartenD). Haengt sich an SCHLUSS.arena (schluss.js), deshalb eine eigene Datei nach schluss.js.
// Nur Bild. Ohne 3D steht der Beste auf dem 2D-Thron (SIEGER)
// =====================================================================================
{const a0=SCHLUSS.arena;let T0=-1,TV=null;
 SCHLUSS.arena=function(V){if(UI_WAHL.ehrung!=='d'||!EHRUNG.offen(V)||V.win===-2)return a0(V);if(TV!==V){TV=V;T0=tick}const t=tick-T0;
  const L=V.P.filter(p=>p&&!p.gone&&p.team===V.win).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a)),b=L[0];if(!b)return a0(V);
  const w=clamp(V.v3?(V.map3d|0)%4:V.world|0,0,3),hm=Math.max(50,B3D.hoch('s'+b.slot)),f=Math.min(2.4,132/hm),gy=190,X=W/2-96;
  const kam={d:H/2/(.2309*f),hh:33,pitch:.06,sx:X,sy:gy-33*f,x:0};
  const held={id:'s'+b.slot,ci:b.ci,evo:b.evo&&b.evo.some(v=>v>=0)?b.evo:null,x:0,z:0,y:Math.max(0,1-t/14)**2*40,a:B3D.blick(b.ci),art:'sieg',ring:arCol(b)};
  const d=B3D.vor(w)&&B3D.zeige({sieg:true,welt:w,helden:[held],kam});SCHLUSS.da=d&&B3D.da>.5;
  if(!d||B3D.da<1){ctx.save();if(d)ctx.globalAlpha=1-B3D.da;weltBild(V.world,.78);if(t>24)SIEGER.zeichne({w,ci:b.ci,C:lookC(b.ci,b.evo),x:X,y:gy,gr:120,t:t-24});ctx.restore()}
  if(d){const a=B3D.da;ST.schleier('o',70,.85*a);ST.schleier('u',90,.85*a)}
  if(SCHLUSS.da&&t>26){const p=B3D.punkt(0,B3D.hoch(held.id)*.88+5,0);drawCrown(p.x,p.y+Math.sin(tick*.08)*1.5,1.5)}return SCHLUSS.da}}
