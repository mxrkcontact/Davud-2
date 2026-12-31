// Fallen Thrones - SURVIVAL: Arena-Karten (Karte 8 + Welt): 8 SURVIVAL ATLANTIS (Ringfestung), 9 SURVIVAL MAGMA (Schluchten, Welt Aschenreich), 11 SURVIVAL TOTENWALD (Friedhofswald, Welt 3)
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
// Neue Karte: in KARTEN an die Stelle ihrer Welt (Welt 2 EISKRONE hat noch keine: Luecke), unten in die Reihe der Kartennummern, Kartenfoto karten/<id>.webp, Farben in karten_tore.js (FARBE). SRVK.hat(welt) sagt dem Menue, ob es sie gibt.
// Test: ?karte=8, 9 oder 11 startet jede 3-gegen-3-Runde (nicht SHOWDOWN) auf dieser Karte.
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
  spots:[{n:'HOCHWACHT',x:330,y:202,ein:[480,208]},{n:'SCHLUCHT',x:310,y:56,ein:[590,40]},{n:'LOEWENTOR',x:190,y:MY,ein:[250,MY]}]},
 ,   // Welt 2 (EISKRONE) hat noch keine eigene Arena
 // TOTENWALD, der FRIEDHOFSWALD: hinten links die Ruine der KAPELLE auf ihrer Terrasse (Ebene 2, eine Treppe), rechts der Huegel mit der HEXENEICHE (Ebene 1), hinten rechts die GRUFT (Sackgasse, ein Eingang).
 //  Dazwischen ein breiter Weg von vorn nach hinten, vorn der offene Friedhof. Besonderheit: SEELENLATERNEN (survival_seelen.js), sie haengen ueber festen Stellen (seelen: x, y in Spiel-Einheiten). rand mit Hoehe 22 = Graeberfeld, 60 = Pfeiler der Kapelle (karten_totenwald.js)
 {...gemein,id:'srv_totenwald',n:'SURVIVAL TOTENWALD',d:'Die Graeber oeffnen sich: halte den Friedhof',
  areas:[[20,3,19,14,1],[24,3,11,8,2],[16,27,13,9,1]],
  ramps:[[32,17,4,3,'n',0,1],[39,8,3,4,'w',0,1],[17,8,3,4,'e',0,1],[27,11,4,3,'n',1,2],[20,24,4,3,'s',0,1],[29,30,3,4,'w',0,1]],
  walls:[[12,14,2,2],[38,23,2,2],[23,31,2,2]],
  rand:[...NISCHE,...DY([[48,15,2,3]]),...st([[10,28,2,12],[0,28,4,2],[7,28,3,2],[8,7,2,7]]),[33,3,2,2,60],[33,9,2,2,60],[44,29,6,2,22],[38,28,2,4,22],[46,8,4,2,22]],
  mauern:[[43,14,1,3],[43,23,1,3],[34,24,1,3],[12,23,1,2]],
  crates:[[6,5],[2,33],[47,12],[36,36]],barrels:[[46,26],[37,15],[14,6]],
  bush:[[3,9,3,2],[13,31,2,3],[41,34,3,2],[44,10,2,3],[22,21,3,2],[21,13,2,2]],
  tore:[tO(MY),tN(840,'HOEHLE'),tS(880,'RISS'),tN(240,'HOEHLE'),tS(660,'RISS')],
  start:[[130,300],[130,340],[166,300],[166,340]],seelen:[[260,240],[780,384],[680,160],[480,512],[220,464]],
  spots:[{n:'KAPELLE',x:580,y:112,ein:[580,232]},{n:'GRUFT',x:100,y:560,ein:[110,424]},{n:'HEXENEICHE',x:400,y:490,ein:[440,368]}]}];
 K3D.dazu([KARTEN[0],KARTEN[1]]);   // Karten 8 und 9; TOTENWALD ist 11 (= 8 + Welt 3) und kommt unten nach dem ersten GEGENEINANDER (10)
 // ---------------------------------------------------------- GEGENEINANDER (survival_duell.js): EINE Karte mit zwei gleichen Haelften, dazwischen ein breiter Graben hinter zwei hohen Mauern.
 // Haelfte 0 liegt oben (y klein), Haelfte 1 ist an der Mittelachse gespiegelt. Beide schauen nach +x, hinten der Haendler, vorn und aussen je ein Tor.
 // Der Graben ist breiter (220 Einheiten) als jede Reichweite im Spiel (Moerser 215): darum bleibt jede Wirkung auf ihrer Seite. Niemand springt hinueber.
 // Reihenfolge: tore [0 vorn, 0 seitlich, 1 vorn, 1 seitlich], start drei Plaetze je Haelfte, nischen je Haelfte. ht 1 = fest, aber ohne Mauer im Bild (Graben)
 const DX=40,DH=22,DG=11,DYN=DH*2+DG,DWX=DX*20,DWY=DYN*16,DM=DH*8,D2=L=>{const O=[];for(const a of L){O.push(a);const[x,y,b,t,...r]=a;O.push([x,DYN-y-t,b,t,...r.map(q=>WEND[q]||q)])}return O},DZ2=L=>L.concat(L.map(([x,y])=>[x,DYN-1-y])),
  WAND=y=>[0,1,2,3,4].map(i=>[i*8,y,8,2,66]);
 const duell={nx:DX,ny:DYN,base:0,srv:1,duell:1,eggs:[[DWX/2,DM]],bases:[[84,DM],[84,DWY-DM]],prin:[[112,DM],[112,DWY-DM]],haendler:[18,DM],nischen:[[18,DM],[18,DWY-DM]],ffa:[],
  areas:D2([[15,7,12,8,1]]),ramps:D2([[12,9,3,4,'e',0,1],[27,9,3,4,'w',0,1],[19,15,4,3,'n',0,1]]),
  walls:D2([[31,3,2,2],[31,17,2,2]]),
  rand:[...D2([[0,7,2,2],[0,13,2,2],[38,6,2,3],[38,13,2,3]]),...st(D2([[8,2,2,4],[8,16,2,4]])),...WAND(DH),...WAND(DYN-DH-2),[0,DH+2,DX,DG-4,1]],
  mauern:D2([[34,9,1,4]]),crates:DZ2([[5,2],[35,20]]),barrels:DZ2([[24,19]]),
  bush:D2([[3,17,3,2],[33,14,2,2],[13,2,2,3]]),
  tore:[{x:DWX-30,y:DM,dx:-1,dy:0,n:'GITTER',b:64},{x:540,y:24,dx:0,dy:1,n:'HOEHLE',b:60},{x:DWX-30,y:DWY-DM,dx:-1,dy:0,n:'GITTER',b:64},{x:540,y:DWY-24,dx:0,dy:-1,n:'RISS',b:60}],
  start:[[185,DM-22],[185,DM+22],[150,DM],[185,DWY-DM-22],[185,DWY-DM+22],[150,DWY-DM]],spots:[]};
 const DUELL=KARTEN.map((k,i)=>({...duell,id:'srv_duell'+(i||''),n:k.n,d:'Zwei Seiten, eine Welle: wer haelt laenger durch?',welt:i})),DNR=[],DU=new Map();   // Luecken bleiben Luecken
 // Kartennummern: 10 Atlantis (wie bisher), 11 die Arena TOTENWALD (8 + Welt), 12 Magma, 13 Totenwald. Seelenlaternen: je Haelfte eine, an der Mauer vorn aussen
 const zwei=i=>{const n=K3D.MAPS.length;K3D.dazu([DUELL[i]]);K3D.MAPS[n].id=KARTEN[i].id;DNR[i]=n;DU.set(n,DUELL[i])};   // Kartenfoto: das der Welt
 DUELL[3].seelen=[[640,64],[640,DWY-64]];zwei(0);K3D.dazu([KARTEN[3]]);zwei(1);zwei(3);
 {const s0=K3D.srv;K3D.srv=w=>s0(KARTEN[w|0]?w:0)}   // Welten ohne eigene Arena bleiben bei der ersten
 // Felder, die build() nicht kennt: M.seelen (Seelenlaternen), M.duell, M.welt (Farben), M.nischen (eine je Haelfte), M.starts (Startplaetze je Haelfte)
 for(const f of['use','daten']){const u0=K3D[f];K3D[f]=function(i){const M=u0.call(K3D,i),R=M&&DU.get(M.i),E=R||M&&KARTEN[M.i-8];if(E&&E.seelen)M.seelen=E.seelen.map(a=>a.slice());if(R){M.duell=1;M.welt=R.welt;M.nischen=R.nischen.map(a=>a.slice());M.starts=[M.start.slice(0,3),M.start.slice(3)]}return M}}
 const duellNr=welt=>DNR[welt|0]??DNR[0];
 // DIE Liste der Welten mit eigener Arena: [0,1,3]. Welt 2 (EISKRONE) ist eine Luecke. Wer im SURVIVAL ueber Welten geht, nimmt SRVK.WELTEN, nie 0 bis 3. gut(w): w, wenn es die Arena gibt, sonst 0 (alter Speicherstand, fremde Zahl)
 const WELTEN=KARTEN.map((k,i)=>k?i:-1).filter(i=>i>=0),hat=welt=>WELTEN.includes(welt|0),gut=welt=>hat(welt)?welt|0:0,spots=()=>([...KARTEN,...DUELL].find(k=>k&&K3D.M&&k.id===K3D.M.id)||KARTEN[0]).spots;
 // Naechste Welt mit eigener Karte (Wartelobby)
 const weiter=(welt,d=1)=>{let w=welt|0;do w=(w+d+KARTEN.length)%KARTEN.length;while(!KARTEN[w]);return w};
 // Test im 3 gegen 3: ?karte=8 oder 9 (nicht SHOWDOWN)
 {const k0=K3D.karte,q=/[?&]karte=(\d+)/.exec(location.search);if(q)K3D.karte=(w,g)=>g?k0(w,g):Math.min(+q[1],K3D.MAPS.length-1)}
 // Ecken: ein Monster, das an einer Mauerecke oder Kante haengt, fragt SURV.weg jedes Bild neu und bekommt immer denselben Punkt schraeg hinter der Ecke. Steht es dabei
 //  laenger als EWART Fragen auf der Stelle (weniger als 1,5 Einheiten), geht es zuerst zurueck in die Mitte seiner Zelle (oder einer freien Nachbarzelle), von dort ist der Weg frei.
 //  Aufruf nur in SURV.weg (survival.js): liefert [x,y] oder null
 const EWART=12,ES=new WeakMap();
 function ecke(m){let s=ES.get(m);if(!s||Math.hypot(m.x-s.x,m.y-s.y)>=1.5){ES.set(m,{x:m.x,y:m.y,n:0});return null}if(++s.n<EWART)return null;s.n=0;
  const X=Math.floor(m.x/K3D.CX),Y=Math.floor(m.y/K3D.CY),z=K3D.hAt(m.x,m.y);let b=null,bd=1e9;
  for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const[u,v]=c(X+i,Y+j),d=Math.hypot(u-m.x,(v-m.y)*K3D.YS);if(d>2.5&&d<bd&&H3.walk(m.x,m.y,z,u,v,10)){bd=d;b=[u,v]}}return b}
 return{ecke,NIEDRIG,KARTEN,WELTEN,gut,duellNr,hat,weiter,spots,c}})();
