// Fallen Thrones - 3D-Karten fuer 3 gegen 3: Kartendaten, Hoehen und gemeinsame Schnittstelle
// =====================================================================================
// FESTE GRUNDLAGE: Spiel-Logik (arena_hoehen.js) und 3D-Bild (arena3d.js) lesen hier nur.
// Einheiten: Spiel-Einheiten wie im 2D-Modus (x nach rechts, y nach unten/vorn).
//  - y ist gestaucht wie ueberall im Spiel: echte Tiefe = y * K3D.YS (siehe dist() in wellen.js)
//  - Hoehen (hAt, ht, z) sind in denselben Einheiten wie x. Eine Stufe = K3D.LV. Ein Held ist ca. 46 hoch.
//  - Raster: Zelle = K3D.CX breit, K3D.CY tief (in echter Tiefe also quadratisch 20 x 20).
// Karte i gehoert zu Welt i (Atlantis, Aschenreich, Eiskrone, Totenwald). Fuer SHOWDOWN hat jede Welt eine zweite, grosse Karte: karten_showdown.js, Nummer 4 + i.
// Aktive Karte: K3D.use(i) baut sie, danach liegt sie in K3D.M.
//  M.id, M.n (Name), M.d (Beschreibung), M.w, M.h (Groesse in Spiel-Einheiten), M.nx, M.ny (Zellen)
//  M.lv[cy*nx+cx]   ganze Stufe der Zelle (0,1,2). Auf Rampen: die untere Stufe.
//  M.rp[cy*nx+cx]   Index in M.ramps oder -1
//  M.sol[cy*nx+cx]  1 = feste Wand (unzerstoerbar), 0 = frei
//  M.ramps   [{x0,y0,x1,y1,dir,lo,hi}]  Treppe; dir = Richtung, in die es BERGAUF geht: 'e' +x, 'w' -x, 's' +y, 'n' -y
//  M.walls   [{x,y,w,h,ht}]   feste Waende, x/y = Mitte, w/h = Groesse (h in Spiel-y), ht = Hoehe ueber dem Boden
//  M.mauern  [{x,y,w,h,ht}]   zerstoerbare Mauern (Startzustand; der Spielstand liegt in Wv.wl)
//  M.crates, M.barrels, M.eggs, M.ffa   [[x,y],...]   Kisten, Faesser, Ei-Plaetze, FFA-Startpunkte
//  M.bush [{x0,y0,x1,y1},...]   Buesche (Regeln und Bild: arena_busch.js)
//  M.mitte [x,y]  Kartenmitte: hier springen die Kristalle heraus (ohne Angabe in RAW: genau die Mitte)
//  M.pl[cy*nx+cx]  Nummer der Eisplatte oder -1, M.platten [{x0,y0,x1,y1}]   brechendes Eis (Regeln: karten_leben.js)
//  M.flut, M.band, M.baender, M.gleis (Mitte des Gleises in x, 0 = keins), M.latern [[x,y]], M.nebel   Besonderheiten der anderen Karten, siehe build()
//  M.sprung [{x,y,X,Y}] Sprungplatten mit Landeplatz, M.portal [[x,y],...] immer zwei gehoeren zusammen (karten_sprung.js)
//  M.base [{x,y},{x,y}]  Basen Blau/Rot     M.prin [[x,y],[x,y]]  Heimplatz der Prinzessinnen
//  SURVIVAL (karten_survival.js, Karte 8 + Welt): M.srv true, M.tore [{x,y,dx,dy,n}] (vor dem Tor, Richtung in die Arena), M.start [[x,y]] (4 Helden), M.bauplatz [[x,y]], M.haendler [x,y],
//   M.rand [{x,y,w,h,ht}] feste Mauern an Toren und Nische und die niedrigen Mauern der Verschanz-Stellen (fest wie walls, ohne Wahrzeichen; fuenfte Zahl in RAW = Hoehe ht, ohne Angabe 44, niedrig 26). Andere Karten: srv false, Listen leer, haendler null
const K3D=(()=>{
 const CX=20,CY=16,LV=32,YS=1.25,WH=44,MH=26;
 const cc=([cx,cy])=>[cx*CX+CX/2,cy*CY+CY/2];
 // Fairness: jede neue Karte ist um die Mitte gedreht gleich. DR legt zu jedem Eintrag das um 180 Grad gedrehte Gegenstueck an, beide Teams sehen also dasselbe Bild.
 // DR = Rechtecke [x,y,b,t,...] (Richtungen drehen mit), DP = einzelne Zellen [x,y], DG = Spielpunkte [x,y]
 const NX=38,NY=32,WEND={e:'w',w:'e',n:'s',s:'n'},gleich=(a,b)=>a.every((v,i)=>v===b[i]);
 const doppelt=(L,f)=>{const O=[];for(const a of L){O.push(a);const b=f(a);if(!gleich(a,b))O.push(b)}return O};
 const DR=L=>doppelt(L,([x,y,b,t,...r])=>[NX-x-b,NY-y-t,b,t,...r.map(v=>WEND[v]||v)]),DP=L=>doppelt(L,([x,y])=>[NX-1-x,NY-1-y]),DG=L=>doppelt(L,([x,y])=>[NX*CX-x,NY*CY-y]);
 // Angaben in Zellen. eis: [x,y,b,t] (gerade Zahlen, eine Platte = 2 x 2 Zellen), land: Inseln darin. areas: [x,y,b,t,stufe]  ramps: [x,y,b,t,dir,unten,oben]  walls/mauern: [x,y,b,t]
 const RAW=[
 // Atlantis: hoher Hof in der Mitte, links und rechts je ein tiefer Weg aus Sand, den die Flut ueberspuelt (flut). Seetang und Riffe stehen nur dort
 {id:'gezeitenhof',n:'GEZEITENHOF',d:'Ebbe und Flut: die Seitenwege laufen voll',nx:38,ny:32,base:1,
  areas:DR([[9,0,20,8,0]]),ramps:DR([[9,0,3,8,'w',0,1],[26,0,3,8,'e',0,1],[17,8,4,3,'s',0,1]]),flut:DR([[9,0,20,8],[17,8,4,3]]),sprung:[[14,2,16,12],[23,2,21,12],[23,29,21,19],[14,29,16,19]],
  walls:DR([[12,12,2,2],[24,12,2,2]]),
  mauern:DR([[9,14,1,4],[16,4,1,3],[21,4,1,3]]),
  crates:DP([[6,8],[31,8]]),barrels:DP([[14,9]]),
  bush:DR([[14,16,3,2],[3,2,3,2],[32,2,3,2],[7,11,2,2],[7,19,2,2],[17,1,4,2],[13,5,2,3],[23,5,2,3]]),
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,90],[380,90],[700,90],[700,422],[380,422],[60,422]]},
 // Aschenreich: Foerderbaender in beiden Gassen und um die Mitte, quer durch die Mitte das Gleis (gleis = linke Zelle, zwei Zellen breit)
 {id:'lorenwerk',n:'LORENWERK',d:'Baender schieben, die Lore raeumt die Mitte',nx:38,ny:32,base:0,
  areas:DR([[10,0,6,5,1],[22,0,6,5,1]]),ramps:DR([[7,0,3,5,'e',0,1],[28,0,3,5,'w',0,1]]),
  band:DR([[10,6,8,3,'e'],[20,6,8,3,'e'],[14,13,2,6,'s']]),gleis:18,
  walls:DR([[10,11,3,3],[25,11,3,3]]),
  mauern:DR([[16,10,1,2],[21,10,1,2],[8,14,1,4]]),
  crates:DP([[8,10],[8,21]]),barrels:DP([[13,9],[24,9]]),
  bush:DR([[12,1,3,2],[23,1,3,2],[5,9,2,3],[31,9,2,3],[2,2,3,2],[33,2,3,2]]),
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,100],[340,90],[700,100],[700,412],[420,422],[60,412]]},
 // Eiskrone: zugefrorener See mit fester Insel, oben und unten eine hohe Schneebank
 {id:'spiegelsee',n:'SPIEGELSEE',d:'Glattes Eis, wuchtige Schlaege brechen es auf',nx:38,ny:32,base:0,
  areas:DR([[13,0,12,5,1]]),
  sprung:[[4,9,16,3],[33,9,21,3],[33,22,21,28],[4,22,16,28]],
  ramps:DR([[10,0,3,5,'e',0,1],[25,0,3,5,'w',0,1]]),
  eis:[[14,8,10,16],[12,10,14,12],[10,12,18,8]],land:[[16,14,6,4]],
  walls:DR([[7,8,2,3],[29,8,2,3],[12,8,2,2],[24,8,2,2]]),
  mauern:DR([[15,6,2,1],[21,6,2,1],[9,15,1,2]]),
  crates:DP([[5,6],[5,25],[23,2]]),barrels:DP([[11,7],[26,7]]),
  bush:DR([[9,5,3,2],[26,5,3,2],[17,1,4,2],[8,12,2,3],[8,17,2,3],[2,3,3,2],[33,3,3,2]]),
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,90],[380,60],[700,90],[700,422],[380,452],[60,422]]},
 // Totenwald: zwei Huegel schraeg gegenueber, Nebel ueberall, acht Laternen (latern = Zellen)
 {id:'laternenhain',n:'LATERNENHAIN',d:'Dichter Nebel: erst das Licht zeigt Gegner',nx:38,ny:32,base:0,nebel:1,
  areas:DR([[13,3,7,6,1]]),ramps:DR([[10,4,3,4,'e',0,1],[20,4,3,4,'w',0,1],[15,9,4,3,'n',0,1]]),
  portal:DP([[29,2]]),
  latern:DP([[15,15],[16,7],[25,8],[9,7]]),
  walls:DR([[25,3,3,2],[29,8,2,3],[7,8,2,3],[12,13,2,2],[24,13,2,2]]),
  mauern:DR([[9,15,1,2],[22,10,2,1]]),
  crates:DP([[6,5],[31,5]]),barrels:DP([[20,11]]),
  bush:DR([[14,4,3,2],[28,5,2,2],[2,3,3,2],[33,3,3,2],[9,11,2,2],[27,11,2,2]]),
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,90],[380,60],[700,90],[700,422],[380,452],[60,422]]}];

 function build(i){const R=RAW[i],nx=R.nx,ny=R.ny,lv=new Int8Array(nx*ny).fill(R.base),rp=new Int8Array(nx*ny).fill(-1),sol=new Uint8Array(nx*ny);
  const each=(x,y,w,h,fn)=>{for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)fn(b*nx+a)};
  for(const[x,y,w,h,l]of R.areas)each(x,y,w,h,k=>lv[k]=l);
  const ramps=R.ramps.map(([x,y,w,h,dir,lo,hi],n)=>{each(x,y,w,h,k=>{rp[k]=n;lv[k]=lo});return{x0:x*CX,y0:y*CY,x1:(x+w)*CX,y1:(y+h)*CY,dir,lo,hi}});
  const box=ht=>([x,y,w,h])=>({x:(x+w/2)*CX,y:(y+h/2)*CY,w:w*CX,h:h*CY,ht});
  for(const[x,y,w,h]of R.walls)each(x,y,w,h,k=>sol[k]=1);
  // Survival (karten_survival.js): rand = feste Randmauern an Toren und Nische, wie walls fest, aber ohne Wahrzeichen (karten_tore.js zeichnet sie)
  for(const[x,y,w,h]of R.rand||[])each(x,y,w,h,k=>sol[k]=1);
  const pl=new Int16Array(nx*ny).fill(-1),platten=[];for(const[x,y,w,h]of R.eis||[])each(x,y,w,h,k=>pl[k]=0);for(const[x,y,w,h]of R.land||[])each(x,y,w,h,k=>pl[k]=-1);
  for(let y=0;y<ny;y+=2)for(let x=0;x<nx;x+=2)if(pl[y*nx+x]===0){const n=platten.length+1;platten.push({x0:x*CX,y0:y*CY,x1:(x+2)*CX,y1:(y+2)*CY});each(x,y,2,2,k=>pl[k]=n)}
  for(let k=0;k<nx*ny;k++)if(pl[k]>0)pl[k]--;
  // flut[k] = 1: hier steigt das Wasser.  band[k] = Nummer des Foerderbands oder -1, baender [{x0,y0,x1,y1,dir,vx,vy}] (vx, vy = Richtung)
  let flut=null,band=null;const zu=([x,y,w,h])=>({x0:x*CX,y0:y*CY,x1:(x+w)*CX,y1:(y+h)*CY});if(R.flut){flut=new Uint8Array(nx*ny);for(const[x,y,w,h]of R.flut)each(x,y,w,h,k=>flut[k]=1)}
  const baender=(R.band||[]).map((a,n)=>{if(!band)band=new Int8Array(nx*ny).fill(-1);each(a[0],a[1],a[2],a[3],k=>band[k]=n);const d=a[4];return{...zu(a),dir:d,vx:d==='e'?1:d==='w'?-1:0,vy:d==='s'?1:d==='n'?-1:0}});
  const nass=o=>{if(flut&&flut[Math.floor(o.y/CY)*nx+Math.floor(o.x/CX)])o.flut=1;return o},bush=R.bush.map(a=>{const b=zu(a);if(flut&&flut[a[1]*nx+a[0]])b.flut=1;return b});
  return{i,pl:platten.length?pl:null,platten,flut,band,baender,gleis:R.gleis!=null?(R.gleis+1)*CX:0,latern:(R.latern||[]).map(cc),nebel:!!R.nebel,sprung:(R.sprung||[]).map(([x,y,X,Y])=>({x:(x+.5)*CX,y:(y+.5)*CY,X:(X+.5)*CX,Y:(Y+.5)*CY})),portal:(R.portal||[]).map(cc),id:R.id,n:R.n,d:R.d,w:nx*CX,h:ny*CY,nx,ny,lv,rp,sol,ramps,walls:R.walls.map(box(WH)),mauern:R.mauern.map(box(MH)).map(nass),
   bush,crates:R.crates.map(cc),barrels:R.barrels.map(cc),eggs:R.eggs,mitte:R.mitte||[nx*CX/2,ny*CY/2],ffa:R.ffa,base:R.bases.map(([x,y])=>({x,y})),prin:R.prin,
   srv:!!R.srv,rand:(R.rand||[]).map(a=>box(a[4]||WH)(a)),tore:(R.tore||[]).map(t=>({...t})),start:(R.start||[]).map(a=>a.slice()),bauplatz:(R.bauplatz||[]).map(a=>a.slice()),haendler:R.haendler?R.haendler.slice():null}}
 const cl=(v,a,b)=>v<a?a:v>b?b:v;
 // Werte der aktiven Karte griffbereit: die Bots fragen tausende Male je Bild nach Wand und Hoehe (gleiches Ergebnis, nur schneller)
 let cM=null,cNX=0,cX1=0,cY1=0,cW=0,cH=0,cRP=null,cLV=null,cSOL=null;
 const merk=M=>{cM=M;cNX=M.nx;cX1=M.nx-1;cY1=M.ny-1;cW=M.w;cH=M.h;cRP=M.rp;cLV=M.lv;cSOL=M.sol};
 const K={CX,CY,LV,YS,M:null,
  // Freigabe-Schalter: solange false, ist der 3D-Modus nur mit ?3d=1 in der Adresse waehlbar (fuer sichere Zwischenstaende)
  frei:true,
  an(){return K.frei||/[?&]3d=1/.test(location.search)},
  // Kartenliste fuer das Menue: [{id,n,d}]
  MAPS:RAW.map(R=>({id:R.id,n:R.n,d:R.d})),
  // Weitere Karten anhaengen (karten_showdown.js). Nummer der Karte einer Welt, gross = die fuer SHOWDOWN
  dazu(L){for(const R of L){RAW.push(R);K.MAPS.push({id:R.id,n:R.n,d:R.d})}},karte:(welt,gross)=>cl(welt|0,0,3)+(gross?4:0),
  // SURVIVAL: Karte der Welt (8 + Welt). Gibt es fuer die Welt keine eigene Arena, die erste Survival-Karte (karten_survival.js)
  srv(welt){const i=8+cl(welt|0,0,3);if(RAW[i]&&RAW[i].srv)return i;const j=RAW.findIndex(R=>R.srv);return j<0?K.karte(welt):j},
  // Kartendaten ohne Umschalten (Vorschaubild in der Wartelobby)
  daten:i=>build(cl(i|0,0,RAW.length-1)),
  // Karte i aktiv schalten (baut sie neu) und zurueckgeben
  use(i){K.M=build(cl(i|0,0,RAW.length-1));return K.M},
  // Zellen-Index zu einer Position (am Rand geklemmt)
  idx(x,y){if(K.M!==cM)merk(K.M);const a=Math.floor(y/CY),b=Math.floor(x/CX);return(a<0?0:a>cY1?cY1:a)*cNX+(b<0?0:b>cX1?cX1:b)},
  inside(x,y){if(K.M!==cM)merk(K.M);return x>=0&&y>=0&&x<cW&&y<cH},
  // Stufe als Kommazahl (auf Treppen fliessend zwischen unten und oben)
  lvAt(x,y){const k=K.idx(x,y),n=cRP[k];if(n<0)return cLV[k];const r=cM.ramps[n];
   const t=r.dir==='e'?(x-r.x0)/(r.x1-r.x0):r.dir==='w'?(r.x1-x)/(r.x1-r.x0):r.dir==='s'?(y-r.y0)/(r.y1-r.y0):(r.y1-y)/(r.y1-r.y0);
   return r.lo+(r.hi-r.lo)*cl(t,0,1)},
  // Bodenhoehe in Spiel-Einheiten
  hAt(x,y){return K.lvAt(x,y)*LV},
  // Treppe an der Stelle oder null
  rampAt(x,y){const M=K.M,n=M.rp[K.idx(x,y)];return n<0?null:M.ramps[n]},
  // true = feste Wand oder ausserhalb der Karte (zerstoerbare Mauern stehen NICHT hier, sondern in Wv.wl)
  solid(x,y){return!K.inside(x,y)||cSOL[K.idx(x,y)]===1},
  // Blickrichtung der Kamera UND der Steuerung (ersetzt flip): die eigene Basis liegt immer unten im Bild.
  //  1 = Blau: Bild-oben ist +x, Bild-rechts ist +y   -1 = Rot: Bild-oben ist -x, Bild-rechts ist -y   0 = FFA: wie im 2D-Modus
  // Faellt 3D aus (2D-Notbild), wird auch die Steuerung nicht gedreht.
  view(V,slot){const p=V&&V.P&&V.P[slot];if(typeof A3D!=='undefined'&&(A3D.lost||A3D.state()===-1))return 0;return!p||V.am==='ffa'?0:p.team===1?-1:1},
  // Bild-Richtung (sx nach rechts, sy nach unten) in Spiel-Richtung [ax,ay] und zurueck. v = K3D.view(...)
  toWorld(v,sx,sy){return v===1?[-sy,sx]:v===-1?[sy,-sx]:[sx,sy]},
  toView(v,ax,ay){return v===1?[ay,-ax]:v===-1?[-ay,ax]:[ax,ay]},
  // Dazu der Drehwinkel der Kamera (Bogenmass, kamera_nah.js): nur fuer Kamera, Steuerung, Zielen und Klang. Die Minikarte bleibt ungedreht
  dreh:0,
  toWorldD(v,sx,sy){const d=K3D.dreh;if(d){const c=Math.cos(d),s=Math.sin(d);[sx,sy]=[sx*c-sy*s,sx*s+sy*c]}return K3D.toWorld(v,sx,sy)},
  toViewD(v,ax,ay){const q=K3D.toView(v,ax,ay),d=K3D.dreh;if(!d)return q;const c=Math.cos(d),s=Math.sin(d);return[q[0]*c+q[1]*s,-q[0]*s+q[1]*c]},
  // Kann dieses Geraet WebGL? (einmal pruefen)
  webgl(){if(K._gl===undefined){try{const c=document.createElement('canvas');K._gl=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){K._gl=false}}return K._gl},
  // Grafik-Stufe: 0 = NIEDRIG, 1 = HOCH. Gespeichert: k3dq '0' oder '1' = fest gewaehlt, 'a' = AUTOMATISCH, nichts gewaehlt = am Handy AUTOMATISCH, sonst HOCH.
  // AUTOMATISCH startet wie HOCH (scharf, mit Schatten) und wird nur groeber, wenn die Bildrate wirklich faellt (arena3d.js, wache). k3da = was die Automatik fuer dieses Geraet gefunden hat ('0' = naechste Runde NIEDRIG)
  quality(){const v=store.get('k3dq');if(v!=='a'&&!K.auto())return v==='0'?0:1;return store.get('k3da')==='0'?0:1},
  handy:()=>{if(K._mq===undefined)K._mq=window.matchMedia?matchMedia('(pointer:coarse)'):null;return!!(K._mq&&K._mq.matches)},   // Abfrage einmal anlegen, matches bleibt aktuell
  setQuality(v){store.set('k3dq',v?'1':'0')},
  // Schalter im Menue: HOCH (Standard, solange nichts gewaehlt wurde) -> AUTOMATISCH -> NIEDRIG -> HOCH
  auto(){const v=store.get('k3dq');return v==='a'||v==null&&K.handy()},
  grafikName(){return K.auto()?'AUTOMATISCH':K.quality()?'HOCH':'NIEDRIG'},
  grafikWeiter(){const v=store.get('k3dq')??(K.auto()?'a':'1');store.set('k3dq',v==='0'?'1':v==='a'?'0':'a')}};
 // Neue Automatik (Version 45): was die alte fuer dieses Geraet gelernt hatte, galt fuer immer (nach einem Ruckler blieb ein Handy auf NIEDRIG). Einmal vergessen
 if(store.get('k3dv')!=='2'){store.set('k3da','');store.set('k3db','');store.set('k3dv','2')}
 K.use(0);return K})();
