// Fallen Thrones - SURVIVAL: Arena-Karten (Karte 8 + Welt): 8 SURVIVAL ATLANTIS (Ringfestung), 9 SURVIVAL MAGMA (Schluchten, Welt Aschenreich)
// =====================================================================================
// Aufbau wie RAW in karten3d.js, dazu die Survival-Felder (srv, tore, start, bauplatz, haendler, rand), siehe Kopf von karten3d.js.
// Geschlossen: der Kartenrand ist fest, karten_tore.js zeichnet darauf eine hohe Arenamauer mit den Toren (nur hinten, Seite Blau, bleibt sie niedrig: dort steht die Kamera).
// Helden spielen als Team Blau: die Kamera schaut nach +x, die Tore liegen vorn und an den Seiten, hinten (x = 0) steht der Haendler.
// Runde 4, Welle 3 (KARTE GROSS): 50 x 40 Zellen statt 38 x 32 (1,6-fache Flaeche), drei Ebenen (0, 1, 2), fuenf Tore, drei Stellen zum Verschanzen je Karte.
//  Nicht breiter als 1000 Einheiten (50 Zellen): darueber gilt eine Karte als "gross" (wie SHOWDOWN), arena3d.js zerlegt sie dann in Stuecke und braucht hier mehr als doppelt so viele Zeichenaufrufe.
//  Feste niedrige Mauern: rand mit fuenfter Zahl = Hoehe (NIEDRIG). Sie sind zwei Zellen dick, damit niemand hindurchschlaegt. Zerstoerbare mauern stehen nie quer
//  in einem Durchgang: Monster zerschlagen keine Mauern, sie laufen aussen herum.
//  Engster Durchgang drei Zellen (60 Einheiten), damit auch der Kraken hindurchpasst.
// Gewaehlt vom Nutzer: Form RINGFESTUNG fuer Atlantis, Form SCHLUCHTEN fuer die Magma-Welt. Die Welt der Runde (Startbild, Wartelobby) bestimmt die Karte, online gilt die des Hosts.
// Neue Karte: an KARTEN anhaengen (Reihenfolge = Welt), Kartenfoto karten/<id>.webp, Farben in karten_tore.js (FARBE). SRVK.hat(welt) sagt dem Menue, ob es sie gibt.
// Test: ?karte=8 oder ?karte=9 startet jede 3-gegen-3-Runde (nicht SHOWDOWN) auf dieser Karte.
const SRVK=(()=>{
 const NX=50,NY=40,NIEDRIG=26,WX=NX*20,WY=NY*16,MY=WY/2;
 const c=(x,y)=>[(x+.5)*K3D.CX,(y+.5)*K3D.CY];
 // DY legt zu jedem Rechteck das an der Mittelachse gespiegelte dazu (oben und unten gleich), Richtungen drehen mit. DZ dasselbe fuer einzelne Zellen
 const WEND={n:'s',s:'n'},DY=L=>{const O=[];for(const a of L){O.push(a);const[x,y,b,t,...r]=a,d=[x,NY-y-t,b,t,...r.map(q=>WEND[q]||q)];if(d.join()!==a.join())O.push(d)}return O};
 const DZ=L=>{const O=[];for(const[x,y]of L){O.push([x,y]);if(y!==NY-1-y)O.push([x,NY-1-y])}return O};
 const st=L=>L.map(a=>[...a,NIEDRIG]);   // niedrige feste Mauer
 const gemein={nx:NX,ny:NY,base:0,srv:1,
  eggs:[[WX/2,MY]],bases:[[84,MY],[WX-84,MY]],prin:[[112,MY],[WX-112,MY]],haendler:[18,MY],
  ffa:[]};   // keine FFA-Startpunkte: arena3d.js malte sie im Survival als weisse Kreise auf den Boden (SHOWDOWN hat eigene Karten)
 const NISCHE=DY([[0,16,2,2]]);   // Mauern links und rechts der Haendler-Nische
 // Tore: x,y vor dem Tor auf freiem Boden, dx,dy in die Arena hinein, b Breite der Oeffnung entlang der Mauer (Spiel-Einheiten, nur Bild). Hoechstens fuenf (karten_tore.js)
 const tO=y=>({x:WX-30,y,dx:-1,dy:0,n:'GITTER',b:64}),tN=(x,n)=>({x,y:24,dx:0,dy:1,n,b:60}),tS=(x,n)=>({x,y:WY-24,dx:0,dy:-1,n,b:60});
 const KARTEN=[
 // ATLANTIS, die RINGFESTUNG: grosse Terrasse in der Mitte (Ebene 1, vier Treppen), darauf der BERGFRIED (Ebene 2) mit nur einer Treppe. Aussen zwei Galerien (Ebene 1).
 //  Verschanzen: BERGFRIED (eine Treppe), MUSCHELGANG hinten links (Sackgasse, ein Eingang), WACHHOF hinten rechts (Platz hinter einer Engstelle zwischen zwei Mauern)
 {...gemein,id:'srv_atlantis',n:'SURVIVAL ATLANTIS',d:'Die Tore oeffnen sich: halte die Arena',
  areas:[[15,12,20,16,1],[21,16,8,8,2],...DY([[23,0,10,5,1]])],
  ramps:[[12,18,3,4,'e',0,1],[35,18,3,4,'w',0,1],...DY([[23,9,4,3,'s',0,1]]),[18,18,3,4,'e',1,2],...DY([[20,0,3,5,'e',0,1],[33,0,3,5,'w',0,1]])],
  walls:DY([[15,12,2,2],[33,12,2,2]]),
  rand:[...NISCHE,...DY([[48,15,2,3]]),...st([[5,0,2,12],[3,10,2,2]]),...st([[0,27,5,2],[8,27,4,2],[10,29,2,11]])],
  mauern:DY([[40,15,1,3],[12,8,2,1]]),
  crates:DZ([[8,14],[44,9]]),barrels:DZ([[37,14]]),
  bush:DY([[42,12,3,2],[17,7,2,2],[8,5,2,3]]),
  tore:[tO(MY),tN(780,'HOEHLE'),tS(780,'RISS'),tN(310,'HOEHLE'),tS(310,'RISS')],
  start:[[170,300],[170,340],[206,300],[206,340]],
  spots:[{n:'BERGFRIED',x:500,y:MY,ein:[380,MY]},{n:'MUSCHELGANG',x:50,y:70,ein:[30,184]},{n:'WACHHOF',x:100,y:540,ein:[130,448]}]},
 // MAGMA (Welt Aschenreich), die SCHLUCHTEN: links ein Felsmassiv mit der HOCHWACHT (Ebene 2, eine Treppe), dahinter die lange SCHLUCHT (Sackgasse), rechts eine Galerie und ein Hohlweg.
 //  Hinten der Hof der Helden hinter einer Mauer mit einer Engstelle in der Mitte (LOEWENTOR) und einem schmalen Hintereingang am Hohlweg. Zwei Tore vorn, zwei links und rechts vorn, eins am Hohlweg
 {...gemein,id:'srv_magma',n:'SURVIVAL MAGMA',d:'Zwischen Lava und Fels: halte die Schlucht',
  areas:[[22,9,12,8,1],[13,9,9,8,2],[20,28,13,6,1]],
  ramps:[[22,11,3,4,'w',1,2],[34,11,3,4,'w',0,1],[27,17,4,3,'n',0,1],[17,29,3,4,'e',0,1],[33,29,3,4,'w',0,1],[24,25,4,3,'s',0,1]],
  walls:[[17,22,2,2],[37,19,2,2]],
  rand:[...NISCHE,...DY([[48,5,2,3],[48,12,2,3]]),...st([[11,0,2,18],[13,7,17,2],[28,5,2,2],[11,22,2,15]])],
  mauern:[[16,20,1,3],[33,22,1,2],[41,16,1,3],[41,22,1,3]],
  crates:[[4,8],[4,31],[44,16],[38,35]],barrels:[[32,18],[40,8],[40,31]],
  bush:[[8,8,2,3],[8,29,2,3],[43,19,3,2],[38,4,3,2],[14,33,2,2],[34,35,3,2]],
  tore:[tO(160),tO(480),tN(820,'HOEHLE'),tS(820,'RISS'),tS(430,'RISS')],
  start:[[130,300],[130,340],[166,300],[166,340]],
  spots:[{n:'HOCHWACHT',x:330,y:202,ein:[480,208]},{n:'SCHLUCHT',x:310,y:56,ein:[590,40]},{n:'LOEWENTOR',x:190,y:MY,ein:[250,MY]}]}];
 K3D.dazu(KARTEN);
 const hat=welt=>!!KARTEN[welt|0],spots=()=>(KARTEN.find(k=>K3D.M&&k.id===K3D.M.id)||KARTEN[0]).spots;
 // Naechste Welt mit eigener Karte (Wartelobby)
 const weiter=(welt,d=1)=>((welt|0)+d+KARTEN.length)%KARTEN.length;
 // Test im 3 gegen 3: ?karte=8 oder 9 (nicht SHOWDOWN)
 {const k0=K3D.karte,q=/[?&]karte=(\d+)/.exec(location.search);if(q)K3D.karte=(w,g)=>g?k0(w,g):Math.min(+q[1],K3D.MAPS.length-1)}
 // Ecken: ein Monster, das an einer Mauerecke oder Kante haengt, fragt SURV.weg jedes Bild neu und bekommt immer denselben Punkt schraeg hinter der Ecke. Steht es dabei
 //  laenger als EWART Fragen auf der Stelle (weniger als 1,5 Einheiten), geht es zuerst zurueck in die Mitte seiner Zelle (oder einer freien Nachbarzelle), von dort ist der Weg frei.
 //  Aufruf nur in SURV.weg (survival.js): liefert [x,y] oder null
 const EWART=12,ES=new WeakMap();
 function ecke(m){let s=ES.get(m);if(!s||Math.hypot(m.x-s.x,m.y-s.y)>=1.5){ES.set(m,{x:m.x,y:m.y,n:0});return null}if(++s.n<EWART)return null;s.n=0;
  const X=Math.floor(m.x/K3D.CX),Y=Math.floor(m.y/K3D.CY),z=K3D.hAt(m.x,m.y);let b=null,bd=1e9;
  for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const[u,v]=c(X+i,Y+j),d=Math.hypot(u-m.x,(v-m.y)*K3D.YS);if(d>2.5&&d<bd&&H3.walk(m.x,m.y,z,u,v,10)){bd=d;b=[u,v]}}return b}
 return{ecke,NIEDRIG,KARTEN,hat,weiter,spots,c}})();
