// Fallen Thrones - SURVIVAL: sehr zarter weisser Kreis unter jedem Monster (Chat TRUPPEN, Runde 4). Nur 3D, nur Bild, nie Spielregel
// Der Kreis ist genau die Flaeche, die Angriffe der Helden treffen: MT[m.t].r (Monster 9, Elite 12, Boss 28). Nicht unter Helden, Truppen und Begleitern.
// Eine einzige InstancedMesh fuer alle Monster (ein Zeichenaufruf, 120 Dreiecke je Monster, kein Schatten, keine neuen Objekte je Bild).
// Staerke: H1a 5 %, H1b 9 %, H1c 14 % (?h1=a|b|c oder davud_hitkreis = a|b|c, 'aus' = keine Kreise). Der Rand ist etwas kraeftiger als die Flaeche.
const HITKREIS=(()=>{
 if(typeof KBILD==='undefined'||typeof SURV==='undefined')return null;
 const ST={a:.05,b:.09,c:.14},MAX=64,NS=24;
 const lies=()=>{const m=typeof location!=='undefined'&&(location.search||'').match(/[?&]h1=(a|b|c|aus)/),v=m?m[1]:store.get('davud_hitkreis');return v==='aus'||ST[v]?v:'b'};
 let v=lies(),K=null;
 // Flaeche (Mitte bis 86 %), Rand (86 bis 100 %): Deckkraft in den Punktfarben, Staerke im Material
 function netz(X){const T=K.T,g=new T.BufferGeometry(),p=[0,0,0],c=[1,1,1,.4],ix=[];for(const[r,a]of[[.86,.4],[.93,1],[1,.75]])for(let i=0;i<NS;i++){const w=i/NS*6.28318;p.push(Math.cos(w)*r,0,Math.sin(w)*r);c.push(1,1,1,a)}
  for(let i=0;i<NS;i++){const j=(i+1)%NS;ix.push(0,1+j,1+i);for(const o of[1])ix.push(o+i,o+j,o+NS+i,o+j,o+NS+j,o+NS+i,o+NS+i,o+NS+j,o+2*NS+i,o+NS+j,o+2*NS+j,o+2*NS+i)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4));g.setIndex(ix);
  const m=new T.MeshBasicMaterial({color:'#ffffff',vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}),n=new T.InstancedMesh(g,m,MAX);n.instanceMatrix.setUsage(T.DynamicDrawUsage);n.frustumCulled=false;n.castShadow=n.receiveShadow=false;n.renderOrder=2;n.count=0;n.visible=false;X.n=n;X.m=m}
 const radius=m=>typeof MT!=='undefined'&&MT[m.t]&&MT[m.t].r||m.r||9;
 function lebe(X){const n=X.n,A=n.instanceMatrix.array;let c=0;if(v!=='aus'&&Wv&&Wv.srv&&Wv.al)for(const m of Wv.al){if(!m.mon||m.act==='die'||m.act==='rise'||m.trp||m.pet||c>=MAX)continue;
   const r=radius(m),o=c*16;for(let i=0;i<16;i++)A[o+i]=0;A[o]=A[o+10]=r;A[o+5]=A[o+15]=1;A[o+12]=m.x;A[o+13]=hoch(m.x,m.y,r)+.9;A[o+14]=m.y*K3D.YS;c++}
  n.count=c;n.visible=c>0;if(c){n.instanceMatrix.needsUpdate=true;X.m.opacity=Math.min(1,(ST[v]||ST.b)*2.5)}}
 // An Stufen und Rampen liegt der Kreis so hoch wie die hoechste kleine Stufe unter ihm, sonst verschwindet er im Boden
 function hoch(x,y,r){const z=K3D.hAt(x,y);let h=z;for(let i=0;i<4;i++){const q=K3D.hAt(x+[r,-r,0,0][i]*.8,y+[0,0,r,-r][i]*.64);if(q>h&&q-z<6)h=q}return h}
 {const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{if(Wv&&Wv.srv){K=Kx;const X=r.hitk={};netz(X);r.g.add(X.n);r.mats.push(X.m)}}catch(e){console.error('HITKREIS netze',e)}return r};
  KBILD.lebe=function(r,V,me){l0(r,V,me);if(r.hitk)try{lebe(r.hitk)}catch(e){console.error('HITKREIS lebe',e)}}}
 return{ST,radius,lebe,get v(){return v},set v(x){v=x==='aus'||ST[x]?x:'b';store.set('davud_hitkreis',v)}}})();
