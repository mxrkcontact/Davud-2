// Fallen Thrones - Spielart BURG GEGEN BURG im 3 gegen 3: die Karte. EINE Burg, nicht zwei: nach dem Tausch gehoert dieselbe Burg dem anderen Team. So sind beide Seiten immer gleich stark, und das Handy zeichnet nur die Haelfte.
// Der Grundriss ist die obere Haelfte der Karte GEGENEINANDER (karten_survival.js), damit Mauer, Tor und Kreise an denselben Stellen stehen wie im Burgsturm: links der Thron, bei x 632 die Mauer mit dem Tor, rechts das Lager der Angreifer.
// Je Welt ein Eintrag. srv 1: geschlossene Arena mit hoher Mauer (karten_tore.js), keine Zuschauer. Regeln: burg_3g3.js
// =====================================================================================
const BURG3K=(()=>{
 const NX=40,NY=22,MY=NY*8,N=['ATLANTIS','ASCHENREICH','EISKRONE','TOTENWALD'],FOTO=['srv_atlantis','srv_magma','spiegelsee','laternenhain'],FARBE=[0,1,0,0];
 const R={nx:NX,ny:NY,base:0,srv:1,eggs:[[400,MY]],bases:[[84,MY],[716,MY]],prin:[[112,MY],[688,MY]],haendler:[18,MY],ffa:[],
  areas:[[15,7,12,8,1]],ramps:[[12,9,3,4,'e',0,1],[27,9,3,4,'w',0,1],[19,15,4,3,'n',0,1]],walls:[[31,3,2,2],[31,17,2,2]],
  rand:[[0,7,2,2],[0,13,2,2],[38,6,2,3],[38,13,2,3],[8,2,2,4,26],[8,16,2,4,26]],mauern:[[34,9,1,4]],crates:[],barrels:[[24,19]],bush:[[3,17,3,2],[33,14,2,2],[13,2,2,3]],
  tore:[{x:NX*20-30,y:MY,dx:-1,dy:0,n:'GITTER',b:64},{x:540,y:24,dx:0,dy:1,n:'HOEHLE',b:60}],start:[[185,MY-22],[185,MY+22],[150,MY]]};
 const D0=K3D.MAPS.length;K3D.dazu(N.map((n,i)=>({...R,id:'burg'+i,n:'BURG '+n,d:'Eine Burg, zwei Teams'})));N.forEach((n,i)=>{K3D.MAPS[D0+i].id=FOTO[i]});   // Kartenfoto: das der Welt
 for(const f of['use','daten']){const u0=K3D[f];K3D[f]=function(i){const M=u0.call(K3D,i);if(M&&M.i>=D0&&M.i<D0+N.length){M.burg3=1;M.welt=FARBE[M.i-D0]}return M}}
 return{nr:w=>D0+clamp(w|0,0,3),MY}})();
