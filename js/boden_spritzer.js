// Fallen Thrones - 3D im 3 gegen 3: SPRITZER UND BLAETTER (211). Wasser spritzt bei jedem Schritt und beim Dash, im Busch fliegen Blaetter auf. Nur Bild, nie Regel
// Haengt sich hinter FX3.held (effekte3d.js), das fuer jede sichtbare Figur laeuft: wer versteckt ist, wird nicht gemalt und spritzt auch nicht. Ringe und Abdruecke macht boden_spuren.js
// =====================================================================================
const SPRITZER=(()=>{
 if(typeof FX3==='undefined'||!FX3||typeof FX3B==='undefined'||!FX3B)return null;const W=FX3.W,WA=['#ffffff','#d8f6ff','#8fdcf6'];
 const hoehe=(x,y,g)=>LEBEN.nass(x,y)?LEBEN.pegel()*LEBEN.TIEF+1:g+1.6;   // Wasserspiegel: Flut oder offenes Eis
 const tropfen=(x,y,z,n,v,o={})=>FX3B.streu('kugel',x,y,z,n,v,Object.assign({c:WA,s:1.7,g:.15,vy:2.3,l:24,d:.98},o));
 const h0=FX3.held;FX3.held=function(p,s,S,art,o){const vor=S.hs;h0.call(FX3,p,s,S,art,o);if(typeof Wv==='undefined'||!Wv||!Wv.arena||!Wv.v3||!Wv.lb||Wv.phase==='intro'||o.x<0)return;   // Karten im Vorspann stehen bei x = -9000
  const x=p.x,y=p.y,da=SPUREN.boden(x,y)==='wasser'&&!(p.flug>0),war=S.nassD;S.nassD=da;const lauf=art==='lauf'&&S.hs!==vor,flink=art==='dash'||art==='sturm';
  if(da){const h=hoehe(x,y,o.y),c=Math.cos(o.a),d=Math.sin(o.a);
   if(war===false||S.t0===W.bt()&&art==='ko'){tropfen(x,h,o.z,14,1.9,{vy:3.1,s:2.2});W.bogen(1,x,h+.5,o.z,{w:3.1416,r0:5,r1:32,l:18,c:'#ffffff',c2:'#8fdcf6'})}
   else if(flink&&W.bt()%2===0)tropfen(x-c*6,h,o.z-d*6,5,1.7,{a:o.a+3.1416,weit:.9,vy:2.7,s:2});
   else if(lauf)tropfen(x-c*3,h,o.z-d*3,5,1.05,{vy:2})}
  else if((lauf||flink&&W.bt()%3===0)&&BUSCH.platz(x,y)>=0){const F=BUSCH.F[Math.max(0,Math.min(3,Wv.world|0))];FX3B.streu('blatt',x,o.y+14,o.z,flink?4:2,1.1,{c:[F[1],F[2]],s:3.2,g:.035,vy:1.2,l:46,leicht:1})}};
 return{tropfen}})();
