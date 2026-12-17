// Fallen Thrones - 3D-Karten fuer SHOWDOWN (arena_showdown.js): zu jeder der vier Welten eine eigene, rund fuenfmal so grosse Karte
// =====================================================================================
// Aufbau der Eintraege wie RAW in karten3d.js. Karte 4 + Welt gehoert zu SHOWDOWN, K3D.karte(welt,showdown) liefert die Nummer.
// Alles steht nur fuer das Viertel oben links (Zellen 0 bis 37) und wird viermal gespiegelt, so hat jeder Startplatz dieselben Wege
(()=>{
 const N=76,CX=K3D.CX,CY=K3D.CY,WX={e:'w',w:'e',n:'n',s:'s'},WY={n:'s',s:'n',e:'e',w:'w'};
 const einmal=L=>{const S=new Set();return L.filter(a=>{const k=a.join();return S.has(k)?false:S.add(k)})};
 // VR Rechtecke [x,y,b,t,...] (Richtungen spiegeln mit), VP einzelne Zellen, VS Sprungplatten [x,y,Ziel x,Ziel y]
 const vier=(L,fx,fy)=>einmal(L.flatMap(a=>[a,fx(a),fy(a),fx(fy(a))]));
 const VR=L=>vier(L,([x,y,b,t,...r])=>[N-x-b,y,b,t,...r.map(v=>WX[v]||v)],([x,y,b,t,...r])=>[x,N-y-t,b,t,...r.map(v=>WY[v]||v)]);
 const VP=L=>vier(L,([x,y])=>[N-1-x,y],([x,y])=>[x,N-1-y]),VS=L=>vier(L,([x,y,X,Y])=>[N-1-x,y,N-1-X,Y],([x,y,X,Y])=>[x,N-1-y,X,N-1-Y]);
 const m=[N*CX/2,N*CY/2],gemein={nx:N,ny:N,eggs:[m],bases:[m,m],prin:[m,m],barrels:[]},start=L=>VP(L).map(([x,y])=>[(x+.5)*CX,(y+.5)*CY]);
 K3D.dazu([
 // Atlantis: ein Wassergraben um den Hof in der Mitte, vier Bruecken. Graben und Kanaele laufen bei Flut voll
 {...gemein,id:'sd_graben',n:'TIEFER GRABEN',d:'Vier Bruecken zur Mitte, bei Flut laeuft alles voll',base:1,
  areas:[...VR([[26,26,12,4,0],[26,30,4,8,0],[13,14,12,5,0]]),...VR([[36,26,2,4,1],[26,36,4,2,1]])],
  ramps:VR([[23,28,3,4,'w',0,1],[30,32,3,3,'e',0,1],[13,14,3,5,'w',0,1],[22,14,3,5,'e',0,1]]),
  flut:VR([[26,26,10,4],[26,30,4,6],[16,14,6,5]]),sprung:VS([[22,22,33,36]]),
  walls:VR([[20,10,2,3],[27,9,2,2],[8,13,2,2],[7,23,2,3],[16,21,3,2],[28,20,4,2],[19,29,2,3],[34,31,2,2],[34,12,2,3],[12,33,2,3]]),
  mauern:VR([[24,4,1,3],[4,25,3,1],[14,28,1,3],[33,23,3,1]]),
  crates:VP([[11,11],[25,11],[11,26],[22,25],[32,17],[36,36]]),
  bush:VR([[2,8,5,4],[9,1,5,4],[20,1,4,5],[1,18,4,5],[33,5,5,5],[4,33,6,5],[17,15,4,3],[26,13,4,4],[15,24,4,3],[27,27,3,2],[31,36,2,2],[26,23,5,2],[34,19,4,3],[33,1,5,2],[1,33,2,5],[14,32,4,4],[10,18,3,4],[21,33,3,5],[15,10,4,2]]),
  ffa:start([[5,5],[17,7],[30,5],[7,19],[5,30]])},
 // Aschenreich: Huegel mit Treppen, Foerderbaender zur Mitte, das Gleis laeuft ueber die ganze Karte
 {...gemein,id:'sd_giesserei',n:'ALTE GIESSEREI',d:'Baender zur Mitte, die Lore teilt die Karte',base:0,
  areas:VR([[14,14,8,8,1],[28,22,6,5,1]]),ramps:VR([[17,22,4,3,'n',0,1],[22,16,3,4,'w',0,1],[25,22,3,4,'e',0,1],[29,27,4,3,'n',0,1]]),
  band:VR([[14,11,9,2,'e'],[11,14,2,9,'s'],[28,32,6,2,'e'],[33,11,2,7,'s']]),gleis:37,
  walls:VR([[8,7,2,2],[20,6,2,2],[29,9,2,3],[7,21,2,2],[8,30,3,2],[23,28,2,3],[28,17,2,3],[19,32,2,3],[25,35,2,3]]),
  mauern:VR([[24,5,1,3],[4,25,3,1],[15,28,3,1],[31,14,1,3]]),
  crates:VP([[10,10],[26,12],[11,26],[17,17],[31,24],[34,36]]),
  bush:VR([[2,8,4,5],[10,1,5,4],[23,1,4,4],[1,18,4,4],[32,5,4,5],[4,33,4,5],[15,15,2,4],[19,18,2,3],[25,17,3,4],[12,28,3,4],[20,26,3,4],[31,22,2,2],[25,31,3,4],[29,35,4,3],[14,33,4,5],[34,20,2,5],[7,26,3,3],[16,8,4,2],[21,36,3,2]]),
  ffa:start([[5,5],[17,5],[30,5],[7,18],[5,30]])},
 // Eiskrone: grosser See mit fester Insel in der Mitte, Schneebaenke am Rand
 {...gemein,id:'sd_gletscher',n:'WEITER GLETSCHER',d:'Wer zur Insel will, muss uebers Eis',base:0,
  areas:VR([[13,3,7,6,1],[3,14,6,7,1]]),ramps:VR([[20,4,3,4,'w',0,1],[14,9,4,3,'n',0,1],[4,21,4,3,'n',0,1],[9,15,3,4,'w',0,1]]),
  eis:[[28,24,20,28],[24,28,28,20],[26,26,24,24]],land:[[34,34,8,8]],sprung:VS([[21,30,34,37]]),
  walls:VR([[24,6,2,2],[9,9,2,2],[17,17,3,2],[28,15,2,3],[16,27,3,2],[34,12,2,2],[12,33,2,2],[25,21,2,2],[21,34,2,2]]),
  mauern:VR([[30,9,1,3],[8,29,3,1],[20,12,1,3],[12,21,3,1]]),
  crates:VP([[11,12],[26,11],[12,25],[21,21],[32,20],[36,36]]),
  bush:VR([[1,8,5,4],[8,1,4,5],[24,1,4,4],[1,25,4,3],[32,2,6,3],[2,33,4,5],[14,13,4,3],[22,15,5,4],[16,22,4,4],[27,18,2,3],[17,31,3,5],[33,16,5,3],[7,32,4,4],[34,34,2,2],[31,8,3,3],[21,25,2,3],[22,9,4,2],[35,8,3,3],[14,18,2,3],[9,24,2,3]]),
  ffa:start([[5,5],[16,6],[30,6],[6,17],[5,30]])},
 // Totenwald: Nebel ueberall, Laternen zeigen Gegner, Portale verbinden die Ecken
 {...gemein,id:'sd_hain',n:'VERLORENER HAIN',d:'Nebel ueberall: Laternen verraten, wer kommt',base:0,nebel:1,
  areas:VR([[12,13,8,6,1],[26,27,6,6,1]]),ramps:VR([[20,14,3,4,'w',0,1],[13,19,4,3,'n',0,1],[23,28,3,4,'e',0,1],[27,24,4,3,'s',0,1]]),
  portal:[[9,23],[66,52],[66,23],[9,52]],latern:VP([[24,8],[8,25],[22,20],[33,33],[33,16]]),
  walls:VR([[21,3,2,2],[9,9,2,2],[3,13,2,2],[25,15,3,2],[17,26,2,3],[31,20,2,2],[20,31,2,2],[32,9,2,2],[11,33,2,2],[34,26,2,3],[26,35,3,2]]),
  mauern:VR([[17,9,3,1],[14,28,1,3],[29,13,3,1]]),
  crates:VP([[15,15],[27,10],[10,28],[28,29],[21,24],[36,36]]),
  bush:VR([[1,8,5,4],[8,1,5,4],[25,1,4,4],[1,20,4,4],[33,4,5,4],[3,33,5,5],[16,16,4,2],[21,10,4,3],[11,23,3,4],[24,19,5,4],[17,21,3,3],[29,31,3,2],[32,22,5,3],[22,33,4,5],[15,32,4,5],[33,35,2,3],[35,12,3,5],[5,27,3,3],[33,29,3,2],[12,9,3,3]]),
  ffa:start([[5,5],[17,6],[30,5],[6,17],[5,30]])}]);
})();
