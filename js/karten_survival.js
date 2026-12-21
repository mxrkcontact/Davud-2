// Fallen Thrones - SURVIVAL: Arena-Karten (Karte 8 + Welt). Zuerst SURVIVAL ATLANTIS, umgebaut aus dem Gezeitenhof (Karte 0)
// =====================================================================================
// Aufbau wie RAW in karten3d.js, dazu die Survival-Felder (srv, tore, start, bauplatz, haendler, rand), siehe Kopf von karten3d.js.
// Geschlossen: der Kartenrand ist fest, karten_tore.js zeichnet darauf eine hohe Arenamauer mit den Toren (nur hinten, Seite Blau, bleibt sie niedrig: dort steht die Kamera).
// Helden spielen als Team Blau: die Kamera schaut nach +x, die Tore liegen vorn und an den Seiten.
// Gewaehlt (Sammelentscheidung 21.12.2026): Form K2a GALERIEN, Tore K4a, Stimmung K5a NACHT. Die anderen Formen sind entfernt.
// Test: ?karte=8 startet jede 3-gegen-3-Runde (nicht SHOWDOWN) auf Karte 8.
const SRVK=(()=>{
 const v=()=>'a';   // frueher Schalter K2/K4/K5, jetzt fest a
 const c=(x,y)=>[(x+.5)*K3D.CX,(y+.5)*K3D.CY];
 // DR wie in karten3d.js: jedes Rechteck auch um die Mitte gedreht (Richtungen drehen mit)
 const NX=38,NY=32,WEND={e:'w',w:'e',n:'s',s:'n'},DR=L=>{const O=[];for(const a of L){O.push(a);const[x,y,b,t,...r]=a,d=[NX-x-b,NY-y-t,b,t,...r.map(q=>WEND[q]||q)];if(d.join()!==a.join())O.push(d)}return O};
 const DP=L=>{const O=[];for(const[x,y]of L){O.push([x,y]);if(x!==NX-1-x||y!==NY-1-y)O.push([NX-1-x,NY-1-y])}return O};
 const gemein={id:'srv_atlantis',n:'SURVIVAL ATLANTIS',d:'Die Tore oeffnen sich: halte die Arena',nx:NX,ny:NY,base:0,srv:1,
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]]};
 // Tore: x,y vor dem Tor auf freiem Boden, dx,dy in die Arena hinein, b Breite der Oeffnung entlang der Mauer (Spiel-Einheiten, nur Bild)
 const T_O={x:730,y:256,dx:-1,dy:0,n:'GITTER',b:64},T_W={x:30,y:256,dx:1,dy:0,n:'GITTER',b:64};
 const FORM={
 // K2a GALERIEN: die tiefen Seitenwege des Gezeitenhofs sind jetzt zwei hohe Galerien (je zwei Treppen), die Mitte bleibt offen.
 //  Drei Tore vorn (Gitter) und vorn an den Seiten (Hoehle, Riss), hinten die Haendler-Nische
 a:{...gemein,
  areas:DR([[13,3,12,5,1]]),ramps:DR([[10,4,3,3,'e',0,1],[25,4,3,3,'w',0,1]]),
  walls:DR([[12,12,2,2],[24,12,2,2]]),
  rand:[[36,11,2,3],[36,18,2,3],[0,11,2,3],[0,18,2,3]],
  mauern:[...DR([[15,7,2,1],[20,7,2,1]]),...DR([[9,14,1,4]])],
  crates:DP([[6,6],[31,9]]),barrels:DP([[17,11]]),
  bush:[...DR([[3,3,3,2]]),[7,12,2,2],[7,18,2,2]],
  tore:[T_O,{x:630,y:24,dx:0,dy:1,n:'HOEHLE',b:60},{x:630,y:488,dx:0,dy:-1,n:'RISS',b:60}],
  start:[[300,236],[300,276],[340,236],[340,276]],
  bauplatz:[[640,176],[640,336],[700,72],[700,440],[300,88],[460,88],[300,424],[460,424],[560,150],[560,362]],
  haendler:[18,256],
  ffa:[[60,60],[380,180],[700,60],[700,452],[380,330],[60,452]]}};
 const k2='a';
 K3D.dazu([FORM.a]);
 // Test im 3 gegen 3: ?karte=8 (nicht SHOWDOWN)
 {const k0=K3D.karte,q=/[?&]karte=(\d+)/.exec(location.search);if(q)K3D.karte=(w,g)=>g?k0(w,g):Math.min(+q[1],K3D.MAPS.length-1)}
 return{v,k2,FORM,c}})();
