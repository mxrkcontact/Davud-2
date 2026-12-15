// Davud 3 - 3D-Karten fuer 3 gegen 3: Kartendaten, Hoehen und gemeinsame Schnittstelle
// =====================================================================================
// FESTE GRUNDLAGE: Spiel-Logik (arena_hoehen.js) und 3D-Bild (arena3d.js) lesen hier nur.
// Einheiten: Spiel-Einheiten wie im 2D-Modus (x nach rechts, y nach unten/vorn).
//  - y ist gestaucht wie ueberall im Spiel: echte Tiefe = y * K3D.YS (siehe dist() in wellen.js)
//  - Hoehen (hAt, ht, z) sind in denselben Einheiten wie x. Eine Stufe = K3D.LV. Ein Held ist ca. 46 hoch.
//  - Raster: Zelle = K3D.CX breit, K3D.CY tief (in echter Tiefe also quadratisch 20 x 20).
// Aktive Karte: K3D.use(i) baut sie, danach liegt sie in K3D.M.
//  M.id, M.n (Name), M.d (Beschreibung), M.w, M.h (Groesse in Spiel-Einheiten), M.nx, M.ny (Zellen)
//  M.lv[cy*nx+cx]   ganze Stufe der Zelle (0,1,2). Auf Rampen: die untere Stufe.
//  M.rp[cy*nx+cx]   Index in M.ramps oder -1
//  M.sol[cy*nx+cx]  1 = feste Wand (unzerstoerbar), 0 = frei
//  M.ramps   [{x0,y0,x1,y1,dir,lo,hi}]  Treppe; dir = Richtung, in die es BERGAUF geht: 'e' +x, 'w' -x, 's' +y, 'n' -y
//  M.walls   [{x,y,w,h,ht}]   feste Waende, x/y = Mitte, w/h = Groesse (h in Spiel-y), ht = Hoehe ueber dem Boden
//  M.mauern  [{x,y,w,h,ht}]   zerstoerbare Mauern (Startzustand; der Spielstand liegt in Wv.wl)
//  M.crates, M.barrels, M.eggs, M.ffa   [[x,y],...]   Kisten, Faesser, Ei-Plaetze, FFA-Startpunkte
//  M.base [{x,y},{x,y}]  Basen Blau/Rot     M.prin [[x,y],[x,y]]  Heimplatz der Prinzessinnen
const K3D=(()=>{
 const CX=20,CY=16,LV=32,YS=1.25,WH=44,MH=26;
 const cc=([cx,cy])=>[cx*CX+CX/2,cy*CY+CY/2];
 // Angaben in Zellen. areas: [x,y,b,t,stufe]  ramps: [x,y,b,t,dir,unten,oben]  walls/mauern: [x,y,b,t]
 const RAW=[
 {id:'tempel',n:'TEMPELHOF',d:'Erhoehte Mitte, Ei oben auf dem Plateau',nx:56,ny:44,base:0,
  areas:[[2,13,8,18,1],[46,13,8,18,1],[19,13,18,18,1],[23,17,10,10,2]],
  ramps:[[10,19,3,6,'w',0,1],[43,19,3,6,'e',0,1],[4,10,4,3,'s',0,1],[48,10,4,3,'s',0,1],[4,31,4,3,'n',0,1],[48,31,4,3,'n',0,1],
   [16,19,3,6,'e',0,1],[37,19,3,6,'w',0,1],[26,14,4,3,'s',1,2],[26,27,4,3,'n',1,2]],
  walls:[[14,5,2,2],[40,5,2,2],[14,37,2,2],[40,37,2,2]],
  mauern:[[23,5,1,3],[32,5,1,3],[23,36,1,3],[32,36,1,3],[23,20,1,4],[32,20,1,4]],
  crates:[[18,4],[37,4],[18,39],[37,39],[27,9],[28,34],[14,16],[41,27],[21,28],[34,15],[10,3],[45,40]],
  barrels:[[12,8],[43,35],[28,11],[27,32]],
  eggs:[[560,352]],base:0,bases:[[110,352],[1010,352]],prin:[[165,352],[955,352]],
  ffa:[[130,110],[560,90],[990,110],[990,594],[560,614],[130,594]]},
 {id:'schmiede',n:'ASCHENSCHMIEDE',d:'Hohe Wehrgaenge, Grube mit Steg, Eier unten',nx:56,ny:44,base:1,
  areas:[[12,2,32,5,2],[12,37,32,5,2],[18,15,20,14,0],[26,15,4,14,1]],
  ramps:[[9,3,3,3,'e',1,2],[44,3,3,3,'w',1,2],[9,38,3,3,'e',1,2],[44,38,3,3,'w',1,2],[26,7,4,3,'n',1,2],[26,34,4,3,'s',1,2],
   [15,19,3,6,'w',0,1],[38,19,3,6,'e',0,1]],
  walls:[[11,14,2,3],[11,27,2,3],[43,14,2,3],[43,27,2,3]],
  mauern:[[26,13,4,1],[26,30,4,1],[20,3,1,3],[35,3,1,3],[20,38,1,3],[35,38,1,3]],
  crates:[[15,11],[40,11],[15,32],[40,32],[23,4],[32,4],[23,39],[32,39],[20,17],[35,26],[8,9],[47,34]],
  barrels:[[27,21],[24,10],[31,33],[19,27],[36,16]],
  eggs:[[450,352],[670,352]],bases:[[110,352],[1010,352]],prin:[[165,352],[955,352]],
  ffa:[[130,110],[560,72],[990,110],[990,594],[560,632],[130,594]]}];
 function build(i){const R=RAW[i],nx=R.nx,ny=R.ny,lv=new Int8Array(nx*ny).fill(R.base),rp=new Int8Array(nx*ny).fill(-1),sol=new Uint8Array(nx*ny);
  const each=(x,y,w,h,fn)=>{for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)fn(b*nx+a)};
  for(const[x,y,w,h,l]of R.areas)each(x,y,w,h,k=>lv[k]=l);
  const ramps=R.ramps.map(([x,y,w,h,dir,lo,hi],n)=>{each(x,y,w,h,k=>{rp[k]=n;lv[k]=lo});return{x0:x*CX,y0:y*CY,x1:(x+w)*CX,y1:(y+h)*CY,dir,lo,hi}});
  const box=ht=>([x,y,w,h])=>({x:(x+w/2)*CX,y:(y+h/2)*CY,w:w*CX,h:h*CY,ht});
  for(const[x,y,w,h]of R.walls)each(x,y,w,h,k=>sol[k]=1);
  return{i,id:R.id,n:R.n,d:R.d,w:nx*CX,h:ny*CY,nx,ny,lv,rp,sol,ramps,walls:R.walls.map(box(WH)),mauern:R.mauern.map(box(MH)),
   crates:R.crates.map(cc),barrels:R.barrels.map(cc),eggs:R.eggs,ffa:R.ffa,base:R.bases.map(([x,y])=>({x,y})),prin:R.prin}}
 const cl=(v,a,b)=>v<a?a:v>b?b:v;
 const K={CX,CY,LV,YS,M:null,
  // Freigabe-Schalter: solange false, ist der 3D-Modus nur mit ?3d=1 in der Adresse waehlbar (fuer sichere Zwischenstaende)
  frei:false,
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
  // VERALTET, nur noch bis arena3d.js auf view() umgestellt ist:
  flip(V,slot){const p=V&&V.P&&V.P[slot];return!!(p&&V.am!=='ffa'&&p.team===1)},
  // Blickrichtung der Kamera UND der Steuerung (ersetzt flip): die eigene Basis liegt immer unten im Bild.
  //  1 = Blau: Bild-oben ist +x, Bild-rechts ist +y   -1 = Rot: Bild-oben ist -x, Bild-rechts ist -y   0 = FFA: wie im 2D-Modus
  view(V,slot){const p=V&&V.P&&V.P[slot];return!p||V.am==='ffa'?0:p.team===1?-1:1},
  // Bild-Richtung (sx nach rechts, sy nach unten) in Spiel-Richtung [ax,ay] und zurueck. v = K3D.view(...)
  toWorld(v,sx,sy){return v===1?[-sy,sx]:v===-1?[sy,-sx]:[sx,sy]},
  toView(v,ax,ay){return v===1?[ay,-ax]:v===-1?[-ay,ax]:[ax,ay]},
  // Kann dieses Geraet WebGL? (einmal pruefen)
  webgl(){if(K._gl===undefined){try{const c=document.createElement('canvas');K._gl=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){K._gl=false}}return K._gl},
  // Grafik-Stufe: 0 = NIEDRIG, 1 = HOCH (lokal gespeichert, Handy startet auf NIEDRIG)
  quality(){const v=store.get('k3dq');return v==='0'?0:v==='1'?1:(window.matchMedia&&matchMedia('(pointer:coarse)').matches?0:1)},
  setQuality(v){store.set('k3dq',v?'1':'0')}};
 K.use(0);return K})();
