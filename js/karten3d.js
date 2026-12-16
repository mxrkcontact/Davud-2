// Fallen Thrones - 3D-Karten fuer 3 gegen 3: Kartendaten, Hoehen und gemeinsame Schnittstelle
// =====================================================================================
// FESTE GRUNDLAGE: Spiel-Logik (arena_hoehen.js) und 3D-Bild (arena3d.js) lesen hier nur.
// Einheiten: Spiel-Einheiten wie im 2D-Modus (x nach rechts, y nach unten/vorn).
//  - y ist gestaucht wie ueberall im Spiel: echte Tiefe = y * K3D.YS (siehe dist() in wellen.js)
//  - Hoehen (hAt, ht, z) sind in denselben Einheiten wie x. Eine Stufe = K3D.LV. Ein Held ist ca. 46 hoch.
//  - Raster: Zelle = K3D.CX breit, K3D.CY tief (in echter Tiefe also quadratisch 20 x 20).
// Jede Welt hat genau eine Karte: Karte i gehoert zu Welt i (Atlantis, Aschenreich, Eiskrone, Totenwald).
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
//  M.base [{x,y},{x,y}]  Basen Blau/Rot     M.prin [[x,y],[x,y]]  Heimplatz der Prinzessinnen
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
 {id:'tempel',n:'TEMPELHOF',d:'Huegel in der Mitte, Treppen von allen Seiten',nx:38,ny:32,base:0,
  areas:[[12,10,14,12,1]],
  ramps:[[9,13,3,6,'e',0,1],[26,13,3,6,'w',0,1],[16,7,6,3,'s',0,1],[16,22,6,3,'n',0,1]],
  walls:[[6,5,2,2],[30,5,2,2],[6,25,2,2],[30,25,2,2]],
  mauern:[[14,4,1,3],[23,4,1,3],[14,25,1,3],[23,25,1,3],[14,14,1,4],[23,14,1,4]],
  crates:[[10,3],[27,3],[10,28],[27,28],[3,10],[34,21]],
  barrels:[[7,11],[30,20]],
  bush:[[11,5,3,2],[24,5,3,2],[11,25,3,2],[24,25,3,2],[5,12,2,3],[31,17,2,3],[5,17,2,3],[31,12,2,3],[17,11,4,2],[17,19,4,2],[1,2,4,2],[33,28,4,2]],
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,90],[380,60],[700,90],[700,422],[380,452],[60,422]]},
 {id:'schmiede',n:'ASCHENSCHMIEDE',d:'Bruecke ueber der Grube, Wehrgaenge am Rand',nx:38,ny:32,base:1,
  areas:[[10,1,18,4,2],[10,27,18,4,2],[11,9,16,14,0],[16,9,6,14,1]],
  ramps:[[7,1,3,4,'e',1,2],[28,1,3,4,'w',1,2],[7,27,3,4,'e',1,2],[28,27,3,4,'w',1,2],[17,5,4,3,'n',1,2],[17,24,4,3,'s',1,2],
   [8,13,3,6,'w',0,1],[27,13,3,6,'e',0,1],[13,14,3,4,'e',0,1],[22,14,3,4,'w',0,1]],
  walls:[[5,9,2,3],[31,9,2,3],[5,20,2,3],[31,20,2,3]],
  mauern:[[13,2,1,2],[24,2,1,2],[13,28,1,2],[24,28,1,2]],
  crates:[[8,7],[29,24],[29,7],[8,24],[12,10],[25,21]],
  barrels:[[12,21],[25,10]],
  bush:[[11,6,4,2],[23,6,4,2],[11,24,4,2],[23,24,4,2],[2,4,4,3],[32,25,4,3],[32,4,4,3],[2,25,4,3],[17,9,4,2],[17,21,4,2]],
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,60],[380,50],[700,60],[700,452],[380,462],[60,452]]},
 // Eiskrone: zugefrorener See mit fester Insel, oben und unten eine hohe Schneebank
 {id:'spiegelsee',n:'SPIEGELSEE',d:'Glattes Eis, schwere Schlaege brechen es auf',nx:38,ny:32,base:0,
  areas:DR([[13,0,12,5,1]]),
  ramps:DR([[10,0,3,5,'e',0,1],[25,0,3,5,'w',0,1]]),
  eis:[[14,8,10,16],[12,10,14,12],[10,12,18,8]],land:[[16,14,6,4]],
  walls:DR([[7,8,2,3],[29,8,2,3],[12,8,2,2],[24,8,2,2]]),
  mauern:DR([[15,6,2,1],[21,6,2,1],[9,15,1,2]]),
  crates:DP([[5,6],[5,25],[23,2]]),barrels:DP([[11,7],[26,7]]),
  bush:DR([[9,5,3,2],[26,5,3,2],[17,1,4,2],[8,12,2,3],[8,17,2,3],[2,3,3,2],[33,3,3,2]]),
  eggs:[[380,256]],bases:[[84,256],[676,256]],prin:[[112,256],[648,256]],
  ffa:[[60,90],[380,60],[700,90],[700,422],[380,452],[60,422]]}];
 RAW.push(RAW[0]);   // Platz fuer den Totenwald
 function build(i){const R=RAW[i],nx=R.nx,ny=R.ny,lv=new Int8Array(nx*ny).fill(R.base),rp=new Int8Array(nx*ny).fill(-1),sol=new Uint8Array(nx*ny);
  const each=(x,y,w,h,fn)=>{for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)fn(b*nx+a)};
  for(const[x,y,w,h,l]of R.areas)each(x,y,w,h,k=>lv[k]=l);
  const ramps=R.ramps.map(([x,y,w,h,dir,lo,hi],n)=>{each(x,y,w,h,k=>{rp[k]=n;lv[k]=lo});return{x0:x*CX,y0:y*CY,x1:(x+w)*CX,y1:(y+h)*CY,dir,lo,hi}});
  const box=ht=>([x,y,w,h])=>({x:(x+w/2)*CX,y:(y+h/2)*CY,w:w*CX,h:h*CY,ht});
  for(const[x,y,w,h]of R.walls)each(x,y,w,h,k=>sol[k]=1);
  const pl=new Int16Array(nx*ny).fill(-1),platten=[];for(const[x,y,w,h]of R.eis||[])each(x,y,w,h,k=>pl[k]=0);for(const[x,y,w,h]of R.land||[])each(x,y,w,h,k=>pl[k]=-1);
  for(let y=0;y<ny;y+=2)for(let x=0;x<nx;x+=2)if(pl[y*nx+x]===0){const n=platten.length+1;platten.push({x0:x*CX,y0:y*CY,x1:(x+2)*CX,y1:(y+2)*CY});each(x,y,2,2,k=>pl[k]=n)}
  for(let k=0;k<nx*ny;k++)if(pl[k]>0)pl[k]--;
  return{i,pl:platten.length?pl:null,platten,id:R.id,n:R.n,d:R.d,w:nx*CX,h:ny*CY,nx,ny,lv,rp,sol,ramps,walls:R.walls.map(box(WH)),mauern:R.mauern.map(box(MH)),
   bush:R.bush.map(([x,y,w,h])=>({x0:x*CX,y0:y*CY,x1:(x+w)*CX,y1:(y+h)*CY})),crates:R.crates.map(cc),barrels:R.barrels.map(cc),eggs:R.eggs,mitte:R.mitte||[nx*CX/2,ny*CY/2],ffa:R.ffa,base:R.bases.map(([x,y])=>({x,y})),prin:R.prin}}
 const cl=(v,a,b)=>v<a?a:v>b?b:v;
 const K={CX,CY,LV,YS,M:null,
  // Freigabe-Schalter: solange false, ist der 3D-Modus nur mit ?3d=1 in der Adresse waehlbar (fuer sichere Zwischenstaende)
  frei:true,
  an(){return K.frei||/[?&]3d=1/.test(location.search)},
  // Kartenliste fuer das Menue: [{id,n,d}]
  MAPS:RAW.map(R=>({id:R.id,n:R.n,d:R.d})),
  // Karte i aktiv schalten (baut sie neu) und zurueckgeben
  use(i){K.M=build(cl(i|0,0,RAW.length-1));return K.M},
  // Zellen-Index zu einer Position (am Rand geklemmt)
  idx(x,y){const M=K.M;return cl(Math.floor(y/CY),0,M.ny-1)*M.nx+cl(Math.floor(x/CX),0,M.nx-1)},
  inside(x,y){const M=K.M;return x>=0&&y>=0&&x<M.w&&y<M.h},
  // Stufe als Kommazahl (auf Treppen fliessend zwischen unten und oben)
  lvAt(x,y){const M=K.M,k=K.idx(x,y),n=M.rp[k];if(n<0)return M.lv[k];const r=M.ramps[n];
   const t=r.dir==='e'?(x-r.x0)/(r.x1-r.x0):r.dir==='w'?(r.x1-x)/(r.x1-r.x0):r.dir==='s'?(y-r.y0)/(r.y1-r.y0):(r.y1-y)/(r.y1-r.y0);
   return r.lo+(r.hi-r.lo)*cl(t,0,1)},
  // Bodenhoehe in Spiel-Einheiten
  hAt(x,y){return K.lvAt(x,y)*LV},
  // Treppe an der Stelle oder null
  rampAt(x,y){const M=K.M,n=M.rp[K.idx(x,y)];return n<0?null:M.ramps[n]},
  // true = feste Wand oder ausserhalb der Karte (zerstoerbare Mauern stehen NICHT hier, sondern in Wv.wl)
  solid(x,y){return!K.inside(x,y)||K.M.sol[K.idx(x,y)]===1},
  // Blickrichtung der Kamera UND der Steuerung (ersetzt flip): die eigene Basis liegt immer unten im Bild.
  //  1 = Blau: Bild-oben ist +x, Bild-rechts ist +y   -1 = Rot: Bild-oben ist -x, Bild-rechts ist -y   0 = FFA: wie im 2D-Modus
  // Faellt 3D aus (2D-Notbild), wird auch die Steuerung nicht gedreht.
  view(V,slot){const p=V&&V.P&&V.P[slot];if(typeof A3D!=='undefined'&&(A3D.lost||A3D.state()===-1))return 0;return!p||V.am==='ffa'?0:p.team===1?-1:1},
  // Bild-Richtung (sx nach rechts, sy nach unten) in Spiel-Richtung [ax,ay] und zurueck. v = K3D.view(...)
  toWorld(v,sx,sy){return v===1?[-sy,sx]:v===-1?[sy,-sx]:[sx,sy]},
  toView(v,ax,ay){return v===1?[ay,-ax]:v===-1?[-ay,ax]:[ax,ay]},
  // Kann dieses Geraet WebGL? (einmal pruefen)
  webgl(){if(K._gl===undefined){try{const c=document.createElement('canvas');K._gl=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){K._gl=false}}return K._gl},
  // Grafik-Stufe: 0 = NIEDRIG, 1 = HOCH (lokal gespeichert, Handy startet auf NIEDRIG)
  quality(){const v=store.get('k3dq');return v==='0'?0:v==='1'?1:(window.matchMedia&&matchMedia('(pointer:coarse)').matches?0:1)},
  setQuality(v){store.set('k3dq',v?'1':'0')}};
 K.use(0);return K})();
