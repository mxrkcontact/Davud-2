// Fallen Thrones - SURVIVAL: Arena-Karten (Karte 8 + Welt). Zuerst SURVIVAL ATLANTIS, umgebaut aus dem Gezeitenhof (Karte 0)
// =====================================================================================
// Aufbau wie RAW in karten3d.js, dazu die Survival-Felder (srv, tore, start, bauplatz, haendler, rand), siehe Kopf von karten3d.js.
// Geschlossen: der Kartenrand ist fest, karten_tore.js zeichnet darauf eine hohe Arenamauer mit den Toren (nur hinten, Seite Blau, bleibt sie niedrig: dort steht die Kamera).
// Helden spielen als Team Blau: die Kamera schaut nach +x, die Tore liegen vorn und an den Seiten.
// Varianten der Form (K2a, K2b, K2c): ?k2=b in der Adresse oder Speicher davud_karte_srv ("k2=b;k4=a;k5=b"). Gilt ab dem Laden der Seite.
// Test: ?karte=8 startet jede 3-gegen-3-Runde (nicht SHOWDOWN) auf Karte 8.
const SRVK=(()=>{
 const EMPF={2:'a',4:'a',5:'a'};   // Empfehlung je Punkt, bis der Nutzer waehlt
 const v=n=>{const q=new RegExp('[?&]k'+n+'=([a-c])').exec(location.search);if(q)return q[1];let s='';try{s=store.get('davud_karte_srv')||''}catch(e){}const m=new RegExp('k'+n+'=([a-c])').exec(s);return m?m[1]:EMPF[n]};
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
  ffa:[[60,60],[380,180],[700,60],[700,452],[380,330],[60,452]]},
 // K2b BASTIONEN: zwei hohe Bastionen links und rechts vom grossen Gitter, vier Tore (vorn und hinten Gitter, Hoehle und Riss hinten an den Seiten), Nische an der Seite
 b:{...gemein,
  areas:[[27,2,7,8,1],[27,22,7,8,1]],ramps:[[24,4,3,4,'e',0,1],[28,10,4,3,'n',0,1],[24,24,3,4,'e',0,1],[28,19,4,3,'s',0,1]],
  walls:DR([[12,12,2,2],[24,12,2,2]]),
  rand:[[36,11,2,3],[36,18,2,3],[0,11,2,3],[0,18,2,3],[16,0,1,2],[21,0,1,2]],
  mauern:[[9,14,1,4],[28,14,1,4],[31,4,1,3],[31,25,1,3]],
  crates:[[6,6],[6,25],[20,4],[20,27]],barrels:DP([[17,11]]),
  bush:[[3,3,3,2],[3,27,3,2],[14,2,2,2],[14,28,2,2]],
  tore:[T_O,{x:190,y:24,dx:0,dy:1,n:'HOEHLE',b:60},{x:190,y:488,dx:0,dy:-1,n:'RISS',b:60},T_W],
  start:[[360,236],[360,276],[400,236],[400,276]],
  bauplatz:[[600,64],[640,128],[600,448],[640,384],[90,176],[90,336],[260,60],[260,452],[200,170],[200,342]],
  haendler:[380,14],
  ffa:[[60,60],[380,180],[700,60],[700,452],[380,330],[60,452]]},
 // K2c HOHER HOF: wie im Gezeitenhof steht der Hof hoch, aber ein Graben teilt ihn in zwei Haelften (je zwei Treppen); unten laeuft ein Ring um alles
 c:{...gemein,
  areas:[[9,9,9,14,1],[20,9,9,14,1]],ramps:DR([[6,14,3,4,'e',0,1],[12,6,4,3,'s',0,1]]),
  walls:DR([[12,12,2,2],[24,12,2,2]]),
  rand:[[36,11,2,3],[36,18,2,3],[0,11,2,3],[0,18,2,3]],
  mauern:DR([[16,3,1,3],[4,9,3,1]]),
  crates:DP([[6,6],[31,9]]),barrels:DP([[18,4]]),
  bush:DR([[3,3,3,2],[22,2,3,2]]),
  tore:[T_O,{x:550,y:24,dx:0,dy:1,n:'HOEHLE',b:60},{x:210,y:488,dx:0,dy:-1,n:'RISS',b:60}],
  start:[[300,236],[300,276],[330,236],[330,276]],
  bauplatz:[[200,176],[200,336],[320,336],[560,176],[560,336],[440,176],[680,160],[700,400],[500,40],[260,472]],
  haendler:[18,256],
  ffa:[[60,60],[300,180],[700,60],[700,452],[460,330],[60,452]]}};
 const k2=FORM[v(2)]?v(2):'a';
 K3D.dazu([FORM[k2]]);
 // Test im 3 gegen 3: ?karte=8 (nicht SHOWDOWN)
 {const k0=K3D.karte,q=/[?&]karte=(\d+)/.exec(location.search);if(q)K3D.karte=(w,g)=>g?k0(w,g):Math.min(+q[1],K3D.MAPS.length-1)}
 return{v,k2,FORM,c}})();
