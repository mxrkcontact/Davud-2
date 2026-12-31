// Fallen Thrones - SURVIVAL, Welt TOTENWALD: Schmuck der Arena (Kapellenruine, Hexeneiche, krumme Baeume, Graeber, Gruft) und das Bild der Seelenlaternen. Nur Bild, nie Spielregel
// =====================================================================================
// Haengt sich hinter karten_tore.js an KBILD. Alles Feste liegt in den vorhandenen Netzen der Karte (kein eigener Zeichenaufruf). Dazu ein Netz fuer das Licht der Laternen und eins fuer die Seelen.
// Graeberfelder: rand mit Hoehe GRAB (22), fest wie die niedrigen Mauern, gezeichnet hier statt in karten_tore.js. Pfeiler der Kapelle: rand mit Hoehe 60 (karten_tore.js).
const KTWALD=(()=>{
 const GRAB=22,an=()=>!!(K3D.M&&K3D.M.srv&&(K3D.M.id==='srv_totenwald'||K3D.M.welt===3)),YS=1.25;
 // Ast oder Stamm: Rohr entlang der Punkte P [[x,y,z,r],...], n Ecken
 function rohr(K,B,P,c0,c1,n=5){for(let j=0;j<P.length-1;j++){const a=P[j],b=P[j+1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1,u=d.map(v=>v/l),h=Math.abs(u[1])>.9?[1,0,0]:[0,1,0];
   let s=[u[1]*h[2]-u[2]*h[1],u[2]*h[0]-u[0]*h[2],u[0]*h[1]-u[1]*h[0]];const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);const t=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],p=(q,w)=>[0,1,2].map(i=>q[i]+(s[i]*Math.cos(w)+t[i]*Math.sin(w))*q[3]),m=(P.length-1)||1,ca=K.mixc(c0,c1,j/m),cb=K.mixc(c0,c1,(j+1)/m);
   for(let i=0;i<n;i++){const w=i/n*6.2832,v=(i+1)/n*6.2832;K.quad(B,p(a,w),p(a,v),p(b,v),p(b,w),ca,ca,cb,cb)}}}
 // Kahler krummer Baum: Stamm mit Knick, Aeste mit Zweigen. s = Zufall, n Aeste. Gibt die Spitze des ersten Astes zurueck (dort haengt eine Laterne)
 function baum(K,B,x,y,z,h,r,s,n,arm){const c0=K.colL('#1c1622'),c1=K.colL('#57485e'),f=i=>K.hs(s,i),w=f(1)*6.28,P=[[x,y-3,z,r*1.5],[x+Math.cos(w)*h*.03,y+h*.12,z+Math.sin(w)*h*.03,r]];let k=w;for(let i=1;i<=4;i++){k+=(f(i+4)-.5)*2.6;const q=P[P.length-1];P.push([q[0]+Math.cos(k)*h*.09,y+h*(.12+i*.19),q[2]+Math.sin(k)*h*.09,r*(1-i*.2)])}rohr(K,B,P,c0,c1,6);
  for(let i=0;i<5;i++){const a=i/5*6.28+f(20),R=r*(2.1+f(i+21));rohr(K,B,[[x,y+r*1.6,z,r*.6],[x+Math.cos(a)*R*.7,y+r*.4,z+Math.sin(a)*R*.7,r*.42],[x+Math.cos(a)*R*1.3,y-2,z+Math.sin(a)*R*1.3,r*.12]],c0,c0,4)}
  let T=null;for(let i=0;i<n;i++){const q=P[i===0&&arm!=null?4:2+i%4],a=i===0&&arm!=null?arm:f(i+30)*1.2+i*2.4,l=i===0&&arm!=null?30:h*(.26+f(i+40)*.2),x1=q[0]+Math.cos(a)*l*.55,z1=q[2]+Math.sin(a)*l*.55,y1=q[1]+l*(.1+f(i+50)*.3),x2=q[0]+Math.cos(a+.3)*l,z2=q[2]+Math.sin(a+.3)*l,y2=y1+l*(i===0&&arm!=null?-.02:.3-f(i+60)*.3),b=q[3]*.55;
   rohr(K,B,[[q[0],q[1],q[2],b],[x1,y1,z1,b*.65],[x2,y2,z2,b*.22]],c0,c1,4);if(!T)T=[x2,y2,z2];
   if(K.q)for(let j=0;j<2;j++){const g=a+(j?1:-1)*(.7+f(i*2+j+70)*.6),m=l*(.24+f(i+80)*.2);rohr(K,B,[[x1,y1,z1,b*.4],[x1+Math.cos(g)*m,y1+m*(.5+f(i+j+90)*.5),z1+Math.sin(g)*m,b*.1]],c1,c1,3)}}return T}
 // Grabsteine, lokal: x breit, z nach vorn. a 0 Bogen, 1 Kreuz, 2 abgebrochen, 3 spitz
 function stein(K,B,x,y,z,ry,a,s,i){const Q=K.mkB(),c=K.colL(['#7a8088','#6c6a78','#868c86'][i%3]),d=K.colL('#3a3e48'),h=K.colL('#a4aca8'),m=K.colL('#4a7038');
  K.box(Q,-7*s,7*s,0,2.4*s,-3.4*s,3.4*s,K.mul(c,.8),d);
  if(a===1){K.box(Q,-1.7*s,1.7*s,2,21*s,-1.4*s,1.4*s,h,c,d);K.box(Q,-6.4*s,6.4*s,12.4*s,15.8*s,-1.4*s,1.4*s,h,c,d)}
  else if(a===2){K.box(Q,-5.4*s,5.4*s,2,8*s,-1.8*s,1.8*s,h,c,d);K.box(Q,-5.4*s,.6*s,8*s,12.5*s,-1.8*s,1.8*s,h,c,d)}
  else{K.box(Q,-5.4*s,5.4*s,2,12*s,-1.8*s,1.8*s,h,c,d);if(a===3)K.box(Q,-3.4*s,3.4*s,12*s,16*s,-1.6*s,1.6*s,h,c,d);else{K.box(Q,-4.6*s,4.6*s,12*s,14.4*s,-1.8*s,1.8*s,h,c,d);K.box(Q,-2.8*s,2.8*s,14.4*s,16.2*s,-1.8*s,1.8*s,h,c,d)}K.box(Q,-3*s,3*s,7*s,8*s,1.8*s,2.2*s,d,d);K.box(Q,-2.2*s,2.2*s,9.2*s,10.2*s,1.8*s,2.2*s,d,d)}
  if(i%2)K.box(Q,-5.6*s,-1*s,(a===2?11.6:a===1?2:11)*s,(a===2?12.9:a===1?3:12.5)*s,-2.1*s,2.1*s,m,m);K.an(B,Q,x,y-.6,z,1,ry,(K.hs(i,s*9+3)-.5)*.3)}
 // Zaun aus Eisen zwischen zwei Punkten (nur auf festen Zellen)
 function zaun(K,B,x0,z0,x1,z1,y,h){const c=K.colL('#3c3a48'),d=K.colL('#17151e'),l=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(l/6));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n,e=i%4===0?1.5:.6;K.box(B,x-e,x+e,y,y+h+(i%4?0:2),z-e,z+e,c,c,d);K.prism(B,x,z,y+h+(i%4?0:2),y+h+4+(i%4?0:2),e*1.5,0,4,c,c)}
  for(const q of[.3,.86])K.box(B,Math.min(x0,x1)-.5,Math.max(x0,x1)+.5,y+h*q,y+h*q+1.3,Math.min(z0,z1)-.5,Math.max(z0,z1)+.5,c,c,d)}
 // Graeberfeld: Erde, Rand aus Steinen, Reihe von Graebern, an der langen Rueckseite ein Zaun. Das 4 x 2 grosse Feld ist die kleine GRUFTKAMMER
 function grab(K,B,G,r){const x0=r.x-r.w/2,x1=r.x+r.w/2,z0=(r.y-r.h/2)*YS,z1=(r.y+r.h/2)*YS,g=K3D.hAt(r.x,r.y),e=K.colL('#3a2e2a'),e2=K.colL('#241a1c'),st=K.colL('#6a6c74'),sd=K.colL('#34343e'),lx=x1-x0,lz=z1-z0,s0=(r.x*3+r.y)|0;
  K.box(B,x0,x1,g-2,g+4,z0,z1,e,sd);for(const[a,b,c,d]of[[x0-1,x1+1,z0-1,z0+3],[x0-1,x1+1,z1-3,z1+1],[x0-1,x0+3,z0,z1],[x1-3,x1+1,z0,z1]])K.box(B,a,b,g,g+6,c,d,st,sd,sd);
  if(lx===80){kammer(K,B,G,r.x,g+4,(z0+z1)/2);return}
  const quer=lx>=lz,n=Math.round((quer?lx:lz)/20);for(let i=0;i<n;i++){const t=(i+.5)/n,x=quer?x0+t*lx:x1-11,z=quer?z0+12:z0+t*lz,k=K.hs(i,s0);stein(K,B,x,g+4,z,(quer?0:-1.5708)+(k-.5)*.4,i%4===1?1:i%4===2?2:i%4===3?3:0,1.12+K.hs(i,s0+1)*.3,i+s0);
   const Q=K.mkB();K.box(Q,-5,5,0,2.2,-8,8,K.mul(e,1.35),e2);K.box(Q,-3.6,3.6,2.2,3.6,-6.4,6.4,K.mul(e,1.5),e);K.an(B,Q,quer?x:x-15,g+4,quer?z+15:z,1,quer?0:1.5708);
   if(i%2===0)kerze(K,B,G,quer?x+7:x-3,g+4,quer?z+4:z+7,k)}}
 // Kerze: kleine violette oder gruene Flamme
 function kerze(K,B,G,x,y,z,k){K.prism(B,x,z,y,y+3+k*3,1.4,1.2,5,K.colL('#b8b498'),K.colL('#e8e4c8'));K.prism(G,x,z,y+3+k*3,y+8+k*3,1.3,0,4,K.colL(k<.5?'#8a3aff':'#4ae85a'),K.colL(k<.5?'#e8c8ff':'#e4ffc0'))}
 function kammer(K,B,G,x,y,z){const s=K.colL('#767a84'),h=K.colL('#a0a6a8'),d=K.colL('#3a3c48'),k=K.colL('#08060c'),R=K.mkB(),L=K.mkB();   // Tuer zeigt nach -x (zur Kamera)
  K.box(R,-34,34,0,30,-15,15,h,s,d);K.box(R,-37,37,0,4,-18,18,s,d);K.box(R,-37,37,30,34,-18,18,h,s,d);for(let i=0;i<4;i++)K.box(R,-36+i*2,36,34+i*4,38+i*4,-15+i*4,15-i*4,h,s,d);
  for(const q of[-12,12])K.prism(R,-36,q,4,30,2.6,2.2,6,s,h);K.box(R,-35,-33.6,4,24,-7,7,k,k,k);K.box(L,-35.4,-35,6,20,-1,1,K.colL('#a85aff'),K.colL('#7a2ae8'));K.box(L,-35.4,-35,14,16,-4.4,4.4,K.colL('#a85aff'),K.colL('#7a2ae8'));
  K.box(R,-36.4,-33.6,50,64,-1.2,1.2,h,s);K.box(R,-36.4,-33.6,57,60,-5,5,h,s);K.an(B,R,x,y,z,1,0);K.an(G,L,x,y,z,1,0)}
 // Spitzbogen-Fenster in einer Wand (Ebene x-y, z = Mitte), b halbe Breite
 const spitz=(b,y0,h,n=6)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([-b+b*t*t,y0+h*Math.sin(t*1.5708)])}return P};
 // KAPELLE: zerfallene Seitenwand mit Fenstern auf der Kante hinter Ebene 2, Bogen mit Rosettenfenster zwischen den beiden Pfeilern, Glocke, umgestuerzte Steine
 function kapelle(K,B,G){const s=K.colL('#747884'),h=K.colL('#a2a8b0'),d=K.colL('#393b48'),m=K.colL('#456a36'),y=64,x0=480,x1=664,z=62,vi=K.colL('#a45aff'),gr=K.colL('#7dff6a');
  // Wand: Pfosten mit gezackter Oberkante, dazwischen Bogenfenster mit Resten von Glas
  const H=[34,58,72,64,40,52,70];for(let i=0;i<7;i++){const x=x0+4+i*(x1-x0-8)/6;K.box(B,x-5,x+5,y-6,y+H[i],z-5,z+3,h,s,d);K.box(B,x-6.5,x+6.5,y-6,y+7,z-6,z+5,h,s,d);if(H[i]>50)K.prism(B,x,z-1,y+H[i],y+H[i]+9,5,.6,4,s,h,.785);
   if(i<6){const xm=x+(x1-x0-8)/12,b=9.5,o=Math.min(H[i],H[i+1]);K.box(B,x+5,x+(x1-x0-8)/6-5,y-6,y+12,z-4,z+2,h,s,d);if(o>45){const P=spitz(b,y+30,20),c=i%2?vi:gr;for(const q of[1,-1])for(let j=0;j<P.length-1;j++){const a=P[j],e=P[j+1],A=[xm+q*a[0],a[1]],E=[xm+q*e[0],e[1]],t=y+o;for(const[zz,w]of[[z+2,1],[z-4,-1]]){const V=[[A[0],A[1],zz],[E[0],E[1],zz],[E[0],t,zz],[A[0],t,zz]];if(q*w<0)V.reverse();K.quad(B,...V,s)}}
      K.box(B,xm-10,xm+10,t0(y,o)-3,t0(y,o),z-4.5,z+2.5,h,s,d);if(K.hs(i,3)<.75){K.quad(G,[xm-b+1,y+13,z-1],[xm+b-1,y+13,z-1],[xm+b*.8,y+34,z-1],[xm-b*.8,y+34,z-1],K.mul(c,.34),K.mul(c,.34),K.mul(c,.6),K.mul(c,.6));for(const u of[-3,3])K.box(B,xm+u-.5,xm+u+.5,y+12,y+44,z-1.4,z-.4,d,d)}}}}
  // Bogen zwischen den Pfeilern [33,3] und [33,9] (x 660 bis 700, z 60 bis 100 und 180 bis 220): nur oben, unten bleibt der Weg frei
  const X=682,yo=y+66,zm=140,R=44,n=12;for(let i=0;i<n;i++){if(i===8)continue;const a=Math.PI*i/n,b=Math.PI*(i+1)/n,f=(w,r,e)=>[X+e,yo-10+Math.sin(w)*r*.92,zm-Math.cos(w)*r],r0=R-1,r1=R+10+(i%3)*2;
   for(const e of[-5,5]){const V=[f(a,r0,e),f(b,r0,e),f(b,r1,e),f(a,r1,e)];if(e<0)V.reverse();K.quad(B,...V,s,s,h,h)}K.quad(B,f(a,r1,5),f(b,r1,5),f(b,r1,-5),f(a,r1,-5),h);K.quad(B,f(a,r0,-5),f(b,r0,-5),f(b,r0,5),f(a,r0,5),d)}
  // Rosette: Ring mit Speichen, violett und gruen verglast
  const rc=yo+4,ro=(r,w,e=0)=>[X+e,rc+Math.sin(w)*r,zm-Math.cos(w)*r];for(let i=0;i<12;i++){const a=i/12*6.2832,b=(i+1)/12*6.2832,c=K.mul(i%2?vi:gr,.75),c2=K.mul(c,.45);if(i!==9)for(const q of[0,1]){const V=[ro(3,a),ro(3,b),ro(19,b),ro(19,a)];if(q)V.reverse();K.quad(G,...V,c2,c2,c,c)}
   for(const e of[-2,2]){const V=[ro(19,a,e),ro(19,b,e),ro(23,b,e),ro(23,a,e)];if(e<0)V.reverse();K.quad(B,...V,h,h,s,s)}rohr(K,B,[[...ro(2,a),.8],[...ro(20,a),.8]],d,s,3)}
  // Pfeiler zur Kamera hin (z = 220): schmales Kirchenfenster mit Kreuz, davor ein Sims. So erkennt man die KAPELLE auch von unten
  {const F=220.6,g=M=>M.map(([u,v])=>[X+u,v,F]),w=K.mul(vi,.34),wh=K.mul(vi,.8);K.quad(G,...g([[-7,y+8],[7,y+8],[7,y+30],[-7,y+30]]),w,w,wh,wh);K.quad(G,...g([[-7,y+30],[7,y+30],[2,y+40],[-2,y+40]]),wh,wh,gr,gr);K.box(B,X-.9,X+.9,y+8,y+39,F-.2,F+1,d,d);K.box(B,X-7,X+7,y+25,y+27,F-.2,F+1,d,d);K.box(B,X-9.5,X+9.5,y+4,y+8,F-1,F+3,h,s,d);for(const q of[-1,1])K.box(B,X+q*8.4-1.4,X+q*8.4+1.4,y+8,y+31,F-1,F+2,h,s,d)}
  rohr(K,B,[[X,rc+22,zm,1.4],[X,yo+34,zm,1.4]],s,s,4);for(const q of[-1,1])rohr(K,B,[[X,rc,zm+q*22,1.4],[X,rc+4,zm+q*38,1.4]],s,s,4)}
 const t0=(y,o)=>y+o;
 // Hoehe der festen Stelle unter (x,y)
 const oben=(x,y)=>{let h=K3D.hAt(x,y);for(const r of[...K3D.M.walls,...K3D.M.rand])if(Math.abs(x-r.x)<r.w/2&&Math.abs(y-r.y)<r.h/2)h=Math.max(h,K3D.hAt(r.x,r.y)+r.ht);return h};
 let EI=null;   // Stamm und Aeste der HEXENEICHE: eigenes Netz, wird durchsichtig, wenn etwas dahinter steht (eiche)
 let LA=[],LU=[];   // LA Laternen [x,y,z des Lichts], LU Ecken des Lichtnetzes
 // Laterne: Kaefig aus Eisen an einer Kette
 function laterne(K,B,T,l){const c=K.colL('#4a4452'),d=K.colL('#18141e'),g=K.colL('#c8a040'),k=1.5,[x,y,z]=[T[0],T[1]-l-15,T[2]];rohr(K,B,[[T[0],T[1]+1,T[2],.8],[x,y+14,z,.8]],d,c,4);K.prism(B,x,z,y+9,y+15,10,1.4,6,c,g);K.prism(B,x,z,y-13,y-10,6.6,9,6,d,c);K.prism(B,x,z,y-17,y-13,.8,4.4,6,g,d);
  for(let i=0;i<6;i++){const a=i/6*6.2832+.26;K.box(B,x+Math.cos(a)*5.4*k-.6,x+Math.cos(a)*5.4*k+.6,y-10.5,y+10.5,z+Math.sin(a)*5.4*k-.6,z+Math.sin(a)*5.4*k+.6,c,c,d)}LA.push([x,y,z])}
 function mast(K,B,x,y,z,h,arm){const c=K.colL('#3e3848'),d=K.colL('#17131e'),X=x+Math.cos(arm)*17,Z=z+Math.sin(arm)*17;K.prism(B,x,z,y,y+3,4.6,3.6,6,c,c);rohr(K,B,[[x,y+2,z,2.2],[x,y+h*.6,z,1.7],[x,y+h,z,1.5],[x+(X-x)*.4,y+h+5,z+(Z-z)*.4,1.3],[X,y+h+2,Z,1]],d,c,5);rohr(K,B,[[x,y+h*.72,z,.8],[x+(X-x)*.62,y+h+4,z+(Z-z)*.62,.8]],c,c,4);return[X,y+h+2,Z]}
 function boden(K,B,G,D){LA=[];LU=[];EI=null;if(!an())return;const M=K3D.M,hs=K.hs,WX=M.w,WZ=M.h*YS,du=!!M.duell;
  for(const r of M.rand)if(r.ht===GRAB)grab(K,B,G,r);if(!du)kapelle(K,B,G);pflaster(K,B);
  (M.seelen||[]).forEach((o,i)=>{const h=oben(o[0],o[1]),x=o[0],z=o[1]*YS,wand=M.walls.some(w=>Math.abs(w.x-x)<8&&Math.abs(w.y-o[1])<8),arm=du&&o[1]>M.h/2?-2.2:o[1]>M.h*.66?-2.4:2.4;
   const hx=wand&&i===3&&!du;if(hx){EI=K.mkB();EI.o=[x,h,z]}const T=wand?baum(K,hx?EI:B,x,h-2,z,i===3?158:84,i===3?13:5.6,i*7+3,i===3?12:5,arm):mast(K,B,x,h,z,46,arm);laterne(K,B,T,wand?7:4);licht(K,i,o);if(hx)hexe(K,B,G,x,h,z)});if(!du)friedhof(K,B);nebel(K,D);
  // Baeume draussen hinter der Mauer: schwarze Aeste vor dem Himmel, dazu kleine Steine und Kreuze an der Innenkante der Mauer
  const n=K.q?22:9;for(let i=0;i<n;i++){const s=i%3,a=(i+.3+hs(i,2)*.5)/n,x=s===0?WX+34+hs(i,3)*30:a*WX,z=s===0?a*WZ:s===1?-34-hs(i,3)*26:WZ+34+hs(i,3)*26;baum(K,B,x,-34,z,150+hs(i,5)*50,8+hs(i,6)*3,i*11+5,K.q?6:4)}
  const frei=(x,y)=>{if(!K3D.inside(x,y))return false;const k=K3D.idx(x,y);return!(M.sol[k]||M.rp[k]>=0||M.lv[k]||M.tore.some(t=>Math.hypot(t.x-x,t.y-y)<64)||M.haendler&&Math.hypot(M.haendler[0]-x,M.haendler[1]-y)<50)};
  for(let i=0,m=K.q?44:18;i<m;i++){const s=i%2,x=(i+.2+hs(i,12)*.6)/m*WX,y=s?M.h-5:5;if(!frei(x,y))continue;stein(K,B,x,0,y*YS,s?3.1416:0,(hs(i,14)*4)|0,.8+hs(i,15)*.4,i);if(hs(i,16)<.4)kerze(K,B,G,x+8,0,y*YS+(s?-4:4),hs(i,17))}
  for(let i=0,m=K.q?14:6;i<m;i++){const y=(i+.5)/m*M.h,x=WX-5;if(frei(x,y))stein(K,B,x,0,y*YS,-1.5708,(hs(i,24)*4)|0,.9+hs(i,25)*.4,i+3)}}
 // Alter Pflasterweg: lose flache Platten vom Haendler zum Gitter und von den hinteren zu den vorderen Toren, dazu welkes Laub. Einzelne Steine statt einer gemalten Flaeche
 const WEGE=[[[60,320],[300,336],[640,336],[960,320]],[[240,40],[262,200],[290,336],[330,430]],[[840,40],[850,200],[830,330],[720,470],[660,600]],[[880,600],[850,460],[820,330]]];
 function pflaster(K,B){const M=K3D.M,hs=K.hs,du=!!M.duell,c=['#80828e','#6e6f7e','#8c9092','#74786c'].map(h=>K.mul(K.colL(h),.62)),L=du?[[[60,176],[400,190],[760,176]],[[60,704],[400,690],[760,704]]]:WEGE;let n=0;
  const platte=(x,z,r,s,col)=>{const h=K3D.hAt(x,z/YS)+.4+(s%7)*.045,k=5+(s%2),P=[];for(let i=0;i<k;i++){const a=i/k*6.2832+hs(s,1)*6,q=r*(.75+hs(s,i+2)*.4);P.push([x+Math.cos(a)*q,h,z+Math.sin(a)*q])}for(let i=1;i<k-1;i+=2){if(i+2<k)K.quad(B,P[0],P[i+2],P[i+1],P[i],col);else K.quad(B,P[0],P[i+1],P[i],P[0],col)}};
  const gut=(x,y)=>{if(!K3D.inside(x,y))return false;for(const[a,b]of[[0,0],[7,0],[-7,0],[0,6],[0,-6]]){if(!K3D.inside(x+a,y+b))return false;const k=K3D.idx(x+a,y+b);if(M.sol[k]||M.rp[k]>=0||K3D.hAt(x+a,y+b)!==K3D.hAt(x,y))return false}return true};
  for(const W of L)for(let j=0;j<W.length-1;j++){const[a,b]=W[j],[e,f]=W[j+1],l=Math.hypot(e-a,(f-b)*YS),m=Math.round(l/(K.q?8.5:17));for(let i=0;i<m;i++){n++;const t=i/m,o=(hs(n,31)-.5)*44,u=[-(f-b)*YS/l,(e-a)/l],x=a+(e-a)*t+u[0]*o,y=b+(f-b)*t+u[1]*o/YS;if(hs(n,33)<.16||!gut(x,y))continue;platte(x,y*YS,4.4+hs(n,34)*3.6,n,c[n%4])}}
  const la=['#6a4a2c','#7a3f34','#5a5230','#55406a'].map(h=>K.mul(K.colL(h),.8));for(let i=0,m=K.q?150:50;i<m;i++){const x=hs(i,51)*M.w,y=hs(i,52)*M.h;if(gut(x,y))for(let j=0;j<2;j++)platte(x+hs(i,j+53)*14-7,y*YS+hs(i,j+55)*14-7,1.6+hs(i,57)*1.2,i*3+j,la[(i+j)%4])}}
 // HEXENEICHE, das Wahrzeichen: das Gesicht des Stumpfs bekommt gluehende Brauen, violette Baender und Glasflaschen an den Aesten
 function hexe(K,B,G,x,h,z){const g=K.colL('#8aff5a'),g2=K.colL('#2c9a30'),v=K.colL('#b070ff'),v2=K.colL('#5a24a0');for(const s of[0,1]){const f=(u,y)=>s?[x-19.6,y,z+u]:[x+u,y,z+19.6],T=(a,b,c)=>K.quad(G,f(...a),f(...b),f(...c),f(...c),g2,g2,g,g);
   T([-13,h-11],[-3,h-15],[-10,h-3]);T([3,h-15],[13,h-11],[10,h-3])}
  for(let i=0;i<9;i++){const a=i/9*6.2832+.4,r=26+K.hs(i,61)*30,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,y=h+70+K.hs(i,62)*46;K.box(B,X-.3,X+.3,y,y+16,Z-.3,Z+.3,v2,v2);K.prism(G,X,Z,y-6,y,2.6,1.2,5,v2,v)}}
 // Alte Graeber am Rand der Wege: flache Platten in Reihen, davor dunkle Erde, dazu Wurzeln und Pilze. Alles, worueber man laeuft, bleibt unter LIFT (arena3d.js): sonst laegen Warnkreise und Linien darunter
 const REIHEN=[[330,64,5,2],[420,300,4,2],[560,420,5,2],[640,250,4,1],[500,590,5,1],[720,540,3,2],[60,200,2,2],[900,200,2,3],[200,320,2,1],[330,560,3,1]];
 const eben=(x,y,r)=>{const M=K3D.M;for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r/YS],[0,-r/YS]]){if(!K3D.inside(x+a,y+b))return false;const k=K3D.idx(x+a,y+b);if(M.sol[k]||M.rp[k]>=0||K3D.hAt(x+a,y+b)!==K3D.hAt(x,y))return false}return true};
 function friedhof(K,B){const M=K3D.M,hs=K.hs,c=['#8c909c','#767484','#94988e'].map(h=>K.mul(K.colL(h),.4)),d=K.mul(K.colL('#24222c'),.7),e=K.mul(K.colL('#2c2024'),.8),m=K.mul(K.colL('#4c7034'),.7),w0=K.colL('#241a22'),w1=K.colL('#4c3c44');let n=0;
  for(const[X,Y,a,b]of REIHEN)for(let j=0;j<b;j++)for(let i=0;i<a;i++){n++;const x=X+i*30+hs(n,71)*6,y=Y+j*32+hs(n,72)*5;if(hs(n,73)<.12||!eben(x,y,13)||M.spots&&M.spots.some(s=>Math.hypot(s.x-x,s.y-y)<44))continue;const h=K3D.hAt(x,y),z=y*YS,Q=K.mkB(),r=(hs(n,74)-.5)*.75;
   K.quad(Q,[-6,.5,17],[6,.5,17],[5.4,.5,-1],[-5.4,.5,-1],e);K.quad(Q,[-6,.42,-.4],[6,.42,-.4],[6,.42,-16.6],[-6,.42,-16.6],d);K.box(Q,-5.4,5.4,0,.55,-16,-1,c[n%3],d);K.quad(Q,[-.6,.7,-2.6],[.6,.7,-2.6],[.6,.7,-14.6],[-.6,.7,-14.6],d);K.quad(Q,[-2.7,.7,-11.2],[2.7,.7,-11.2],[2.7,.7,-12.4],[-2.7,.7,-12.4],d);if(n%3===0)K.quad(Q,[-5.6,.68,-1.2],[-1,.68,-1.2],[-1,.68,-7],[-5.6,.68,-7],m);K.an(B,Q,x,h,z,1,r)}
  for(let i=0,q=K.q?46:16;i<q;i++){const x=40+hs(i,81)*(M.w-80),y=30+hs(i,82)*(M.h-60);if(!eben(x,y,16))continue;const h=K3D.hAt(x,y),z=y*YS,a=hs(i,83)*6.28;if(i%3){for(let j=0;j<3;j++){const b=a+j*2.1,l=9+hs(i,84+j)*8;rohr(K,B,[[x,h-.9,z,1.5],[x+Math.cos(b)*l*.5,h-.5,z+Math.sin(b)*l*.5,1.1],[x+Math.cos(b+.6)*l,h-.2,z+Math.sin(b+.6)*l,.4]],w0,w1,4)}}
   else for(let j=0;j<3;j++){const X=x+Math.cos(a+j*2)*5,Z=z+Math.sin(a+j*2)*5;K.prism(B,X,Z,h,h+1.8,.7,.6,4,c[2],c[2]);K.prism(B,X,Z,h+1.6,h+2.9,2,.4,6,K.colL('#4a2a70'),K.colL('#9a62d8'))}}}
 // Bodennebel: wenige weiche Scheiben am Rand und vor den Hoehlen
 function nebel(K,D){const M=K3D.M,hs=K.hs,c=K.colL('#8fc0a4'),WX=M.w,WZ=M.h*YS;for(let i=0,n=K.q?12:6;i<n;i++){const s=i%3,a=(Math.floor(i/3)+.5)/Math.ceil(n/3),x=s===2?WX-46:a*WX,z=s===0?44:s===1?WZ-44:a*WZ,r=62+hs(i,91)*34,h=K3D.hAt(x,z/YS)+4;for(let j=0;j<12;j++){const u=j/12*6.2832,w=(j+1)/12*6.2832,o=K.wa(c,0),k=K.wa(c,.17);K.quad(D,[x,h,z],[x+Math.cos(w)*r,h,z+Math.sin(w)*r*.7],[x+Math.cos(u)*r,h,z+Math.sin(u)*r*.7],[x,h,z],k,o,o,k)}}}
 // Bodenfarbe: statt heller Wiese dunkle Erde, Moos und violette Schatten in weichen Flecken, dazu gemaltes Licht unter Laternen, Fenstern und Hoehlen. Umgefaerbt wird nur, was schon da ist: kein neues Dreieck
 function faerbe(K,B){const M=K3D.M,W1=M.w,H1=M.h*YS,P=B.p,N=B.n,C=B.c,hs=K.hs,L=h=>K.colL(h),ER=L('#67646a'),MO=L('#61754f'),VI=L('#675a88'),ST=L('#74727e'),GR=L('#86d860'),TK=L('#5cbcc8'),VL=L('#8a58d0'),lum=c=>c[0]*.3+c[1]*.6+c[2]*.1,ra=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),h=(p,q)=>hs(p*7+s*131+900,q*13+s+900);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v},kl=v=>Math.max(0,Math.min(1,v));
  const li=[...(M.seelen||[]).map(o=>[o[0],o[1]*YS,92,TK,.42]),...(M.tore||[]).map(t=>[t.x,t.y*YS,96,/GITTER/.test(t.n||'')?GR:VL,.42]),...(M.duell?[]:[[540,34,80,VL,.45],[600,34,80,GR,.32],[660,60,80,VL,.4],[100,700,90,GR,.3]])],g0=lum(L('#b3cc84'))*.52;
  for(let i=0;i<P.length;i+=3){if(N[i+1]<.9)continue;const x=P[i],y=P[i+1],z=P[i+2];if(x<0||z<0||x>W1||z>H1||y<-.5||y>2*K.LV+1.2)continue;const f=(y+.01)%K.LV,t0=i-i%9,mx=(P[t0]+P[t0+3]+P[t0+6])/3,my=(P[t0+2]+P[t0+5]+P[t0+8])/3/YS,trep=K3D.inside(mx,my)&&M.rp[K3D.idx(mx,my)]>=0,gras=C[i+1]>C[i+2]*1.25&&C[i+1]>C[i]*.95;let art=0;if(trep)art=1;else if(f>.39&&f<K.LV-.6){if(f>1.1||!gras)continue;art=1}
   const a=ra(x/70,z/70,1)*.65+ra(x/26,z/26,2)*.35,b=ra(x/88,z/88,3)*.7+ra(x/30,z/30,4)*.3,m=kl((a-.42)*4),v=kl((b-.52)*4.5);let c=[0,1,2].map(j=>{const e=ER[j]+(MO[j]-ER[j])*m;return e+(VI[j]-e)*v*.7});const s=Math.max(.84,Math.min(1.2,lum([C[i],C[i+1],C[i+2]])/g0));c=c.map((q,j)=>(art?q*.45+ST[j]*.55:q)*s);
   for(const[X,Z,r,q,k]of li){const d=Math.hypot(X-x,Z-z)/r;if(d<1){const t=(1-d)*(1-d)*k*1.6;c=c.map((e,j)=>e+q[j]*t)}}for(let j=0;j<3;j++)C[i+j]=c[j]}}
 // Helle Kante aus Stein an jeder Stufe und Ebene: so sieht man auch von oben, wo es hinuntergeht
 function kanten(K,B){const M=K3D.M,nx=M.nx,ny=M.ny,c=[K.mul(K.colL('#a6b2a4'),.62),K.mul(K.colL('#9a9cb0'),.62)],q=(x0,x1,z0,z1,h,i)=>K.quad(B,[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],c[i&1]);
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=y*nx+x,l=M.lv[k];if(!l||M.rp[k]>=0||M.sol[k])continue;const h=l*K.LV+.6,X=x*20,Z=y*20;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+b,j=v*nx+u;if(u<0||v<0||u>=nx||v>=ny||M.lv[j]>=l||M.rp[j]>=0)continue;
    if(a)q(a>0?X+17.4:X,a>0?X+20:X+2.6,Z,Z+20,h,x+y);else q(X,X+20,b>0?Z+17.4:Z,b>0?Z+20:Z+2.6,h,x+y)}}
  for(const r of M.ramps){const rise=(r.hi-r.lo)*K.LV,x0=r.x0,x1=r.x1,z0=r.y0*YS,z1=r.y1*YS,hz=r.dir==='e'||r.dir==='w',len=hz?x1-x0:z1-z0,N=Math.max(3,Math.round(len/10));for(let i=0;i<N;i++){const h=r.lo*K.LV+(i+.5)/N*rise+.4,a=i/N*len,w=2;
    if(r.dir==='e')q(x0+a,x0+a+w,z0,z1,h,1);else if(r.dir==='w')q(x1-a-w,x1-a,z0,z1,h,1);else if(r.dir==='s')q(x0,x1,z0+a,z0+a+w,h,1);else q(x0,x1,z1-a-w,z1-a,h,1)}}}
 {const f0=KLOOK.fertig;KLOOK.fertig=function(K,B){f0(K,B);if(an())try{faerbe(K,B);kanten(K,B)}catch(e){console.error('KTWALD Boden',e)}}}
 // Farbe der Laternen: weiss-tuerkis = gut fuer den Spieler. Gruen gehoert auf dieser Karte dem Gift (MOBS, BOSSE), Gold den Kreisen zum Verschanzen
 // Licht einer Laterne: Kern, zwei gekreuzte Scheine, Ring aus SOLL Stuecken am Boden. Je Ecke [x,y,z, r,g,b,a, Laterne, Art: -1 Schein, 0.. Stueck des Rings]
 function licht(K,i,o){const S=SEELEN.SOLL,[x,y,z]=LA[LA.length-1],a=K.colL('#eafffb'),b=K.colL('#34d0e6'),E=(X,Y,Z,c,al,q)=>LU.push(X,Y,Z,c[0],c[1],c[2],al,i,q),T=(A,B,C)=>{E(...A);E(...B);E(...C)};
  for(const[dx,dz]of[[1,0],[0,1]])for(let j=0;j<10;j++){const u=j/10*6.2832,w=(j+1)/10*6.2832,f=(t,r)=>[x+dx*Math.cos(t)*r,y+Math.sin(t)*r,z+dz*Math.cos(t)*r];T([x,y,z,a,.95,-1],[...f(u,9),b,.6,-1],[...f(w,9),b,.6,-1]);T([x,y,z,b,.55,-1],[...f(u,46),b,0,-1],[...f(w,46),b,0,-1])}
  const h=(X,Z)=>(K3D.inside(X,Z/YS)?K3D.hAt(X,Z/YS):0)+.9,X0=o[0],Z0=o[1]*YS;for(let s=0;s<S;s++)for(let j=0;j<4;j++){const g=.06,u=(s+g+j/4*(1-2*g))/S*6.2832-1.5708,w=(s+g+(j+1)/4*(1-2*g))/S*6.2832-1.5708,f=(t,r)=>{const X=X0+Math.cos(t)*r,Z=Z0+Math.sin(t)*r;return[X,h(X,Z),Z]};
    T([...f(u,36),b,1,s],[...f(w,36),b,1,s],[...f(w,44),a,1,s]);T([...f(u,36),b,1,s],[...f(w,44),a,1,s],[...f(u,44),a,1,s])}
  // Seelenflaemmchen rund um den Kaefig: brennen je gesammelter Seele, so sieht man den Stand auch, wenn der Ring verdeckt ist. Dazu die Lichtsaeule der geladenen Laterne (Art -2)
  for(let s=0;s<S;s++){const t=s/S*6.2832-1.5708,X=x+Math.cos(t)*19,Z=z+Math.sin(t)*19;for(const[dx,dz]of[[2.6,0],[0,2.6]]){T([X-dx,y,Z-dz,b,.9,s],[X+dx,y,Z+dz,b,.9,s],[X,y+9,Z,a,.5,s]);T([X-dx,y,Z-dz,b,.9,s],[X,y-4,Z,b,.4,s],[X+dx,y,Z+dz,b,.9,s])}}
  for(const[dx,dz]of[[1,0],[0,1]])for(const q of[-1,1]){T([x,y,z,a,.8,-2],[x+dx*q*15,y,z+dz*q*15,b,0,-2],[x,y+190,z,b,0,-2]);T([x,y,z,a,.8,-2],[x+dx*q*15,y,z+dz*q*15,b,0,-2],[x,y-46,z,b,.2,-2])}}
 const lMat=T=>new T.ShaderMaterial({uniforms:{uT:{value:0},uF:{value:[0,0,0,0,0]},uL:{value:[1,1,1,1,1]}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:'attribute vec4 col;attribute vec2 q;uniform float uT;uniform float uF[5];uniform float uL[5];varying vec4 vC;void main(){int g=int(q.x+.5);float f=uF[0],l=uL[0];if(g==1){f=uF[1];l=uL[1];}else if(g==2){f=uF[2];l=uL[2];}else if(g==3){f=uF[3];l=uL[3];}else if(g==4){f=uF[4];l=uL[4];}'+
   'float s=q.y<-1.5?clamp((l-1.2)*1.4,0.,1.):q.y<-.5?l*(.86+.14*sin(uT*.13+q.x*2.)):(q.y+.5<f?1.:.16)*min(1.,l+.35);vC=vec4(col.rgb,col.a*s);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec4 vC;void main(){if(vC.a<.004)discard;gl_FragColor=vec4(vC.rgb*vC.a,vC.a);}'});
 // Seelen: MAX Punkte, jede fliegt von der Stelle des besiegten Monsters in einem Bogen in die Laterne. Bewegung nur auf der Grafikkarte
 const MAX=24,DAU=52,sMat=T=>new T.ShaderMaterial({uniforms:{uT:{value:0},uP:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute vec3 ziel;attribute vec2 z0;uniform float uT,uP;varying float vA;void main(){float t=(uT-z0.x)/'+DAU+'.;vA=t<0.||t>1.?0.:min(1.,t*6.)*(1.-t*t*.4);float e=t*t*(3.-2.*t);vec3 p=mix(position,ziel,e)+vec3(sin(t*9.+z0.y)*9.,sin(t*3.14)*26.,cos(t*8.+z0.y)*9.)*(1.-e);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=vA>0.?clamp(20.*uP/-m.z,2.,70.):0.;gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float a=vA*(1.-smoothstep(.0,1.,r));if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.15,.75,.9),vec3(.92,1.,1.),a*a)*a,a);}'});
 let X=null,ix=0;
 function netze(K,V,R){X=null;if(!an()||!LU.length)return;const T=K.T,b=new T.BufferGeometry(),P=[],C=[],Q=[];for(let i=0;i<LU.length;i+=9){P.push(LU[i],LU[i+1],LU[i+2]);C.push(LU[i+3],LU[i+4],LU[i+5],LU[i+6]);Q.push(LU[i+7],LU[i+8])}
  b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('col',new T.Float32BufferAttribute(C,4));b.setAttribute('q',new T.Float32BufferAttribute(Q,2));const m=lMat(T),o=new T.Mesh(b,m);o.frustumCulled=false;o.renderOrder=6;R.g.add(o);
  const g=new T.BufferGeometry(),n=k=>new T.Float32BufferAttribute(new Float32Array(MAX*k),k);g.setAttribute('position',n(3));g.setAttribute('ziel',n(3));g.setAttribute('z0',n(2));g.attributes.z0.array.fill(-1e6);const s=sMat(T),S=new T.Points(g,s);S.frustumCulled=false;S.renderOrder=7;R.g.add(S);R.mats.push(m,s);
  X=R.twald={m,s,S,g,LA:LA.slice(),h:LA.map(()=>.5),bl:LA.map(()=>-1e4),bis:-1e6};
  if(EI&&EI.p.length){const w=K.LOOK.stoff();w.transparent=true;const e=K.mesh(EI,w);e.renderOrder=2.5;e.castShadow=K.q>0;R.g.add(e);R.mats.push(w);X.ei={w,o:EI.o,a:1,z:1,t:-1e9}}}
 // HEXENEICHE: steht ein Held, ein Monster oder ein Warnzeichen von der Kamera aus hinter Stamm oder Krone, wird sie weich durchsichtig. Ihr Schatten bleibt
 const KUGEL=[[46,18],[72,26],[98,48],[128,58]];   // [Hoehe ueber dem Stumpf, Radius]: Stamm und Krone als vier Kugeln
 function hinter(o,c,x,y,z,r){const dx=x-c.x,dy=y-c.y,dz=z-c.z,L=dx*dx+dy*dy+dz*dz||1;for(const[h,R]of KUGEL){const u=o[0]-c.x,v=o[1]+h-44-c.y,w=o[2]-c.z,t=(u*dx+v*dy+w*dz)/L;if(t<=0||t>=1)continue;const a=u-dx*t,b=v-dy*t,d=w-dz*t;if(a*a+b*b+d*d<(R+r)*(R+r))return true}return false}
 function eiche(E,c){const V=Wv;if(tick-E.t>4||tick<E.t){E.t=tick;const o=E.o,p=(q,r)=>Math.abs(q.x-o[0])<420&&hinter(o,c,q.x,K3D.hAt(q.x,q.y)+10,q.y*YS,r);let z=false;
   for(const q of V.P)if(q&&!q.gone&&p(q,6)){z=true;break}if(!z)for(const q of V.al)if(q&&q.act!=='die'&&p(q,q.boss?20:6)){z=true;break}if(!z)for(const q of V.proj)if(!q.dead&&(q.mz||q.mid!=null)&&p(q,Math.min(30,(q.r||0)*.6))){z=true;break}E.z=z?.24:1}
  E.a+=(E.z-E.a)*.16;if(Math.abs(E.z-E.a)<.01)E.a=E.z;E.w.opacity=E.a;E.w.depthWrite=E.a>.97}
 function lebe(R){X=R.twald;if(!X)return;const U=X.m.uniforms,A=A3D.teile();U.uT.value=tick;X.LA.forEach((l,i)=>{const z=SEELEN.stand(i),b=tick-X.bl[i],soll=z===10?.1:z===9?1.5+.6*Math.sin(tick*.6):.5+z/SEELEN.SOLL*.6;X.h[i]+=(soll-X.h[i])*.12;U.uF.value[i]=z===9?SEELEN.SOLL:z===10?0:z;U.uL.value[i]=X.h[i]+(b<40?3*(1-b/40):0)});
  if(X.ei&&A.cam)eiche(X.ei,A.cam.position);X.S.visible=tick<X.bis;if(X.S.visible){X.s.uniforms.uT.value=tick;X.s.uniforms.uP.value=A.KS*A.gl.height*A.KM/H}}
 function seele(i,x,y){if(!X||!X.LA[i])return;const a=X.g.attributes,l=X.LA[i],k=ix++%MAX;a.position.setXYZ(k,x,K3D.hAt(x,y)+14,y*YS);a.ziel.setXYZ(k,l[0],l[1],l[2]);a.z0.setXY(k,tick,k*1.7);for(const n of['position','ziel','z0'])a[n].needsUpdate=true;X.bis=tick+DAU+2}
 {const b0=KBILD.boden,n0=KBILD.netze,l0=KBILD.lebe;KBILD.boden=function(K,B,G,D,V){b0(K,B,G,D,V);try{boden(K,B,G,D)}catch(e){console.error('KTWALD boden',e)}};
  KBILD.netze=function(K,V,g){const r=n0(K,V,g);try{netze(K,V,r)}catch(e){console.error('KTWALD netze',e)}return r};KBILD.lebe=function(r,V,me){l0(r,V,me);if(r.twald)lebe(r)}}
 // Nebel beginnt naeher als auf den anderen Karten (dort DIST+260 bis DIST+1150): die Ferne versinkt, die Umgebung des Helden bleibt klar. Kostet nichts
 {const L=A3D.LOOK,b0=L.beleuchte;L.beleuchte=function(wd,q,u=0){b0.call(this,wd,q,u);if(scene!=='arena'||!an())return;const A=A3D.teile(),f=A.scene&&A.scene.fog;if(f&&f.near!=null){f.near=A.DIST+170;f.far=A.DIST+930}}}
 return{GRAB,seele,blitz:i=>{if(X&&X.bl[i]!=null)X.bl[i]=tick},baum,stein,rohr,laterne,mast,kerze,grab,zaun}})();
