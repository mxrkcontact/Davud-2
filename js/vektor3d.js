// Fallen Thrones - VEKTOR-STIFT (Tempo): einfache Zeichnungen auf dem Boden und um die Figuren gehen als Dreiecke in die 3D-Szene. Nur Bild, nie Spielregel
// =====================================================================================
// Frueher malte arena3d.js jeden Kreis, Ring und Schein erst auf das Spiel-Canvas und schickte den Streifen dann als Textur zur Grafikkarte: rund 1 MB in fast jedem Kampfbild, nur fuer ein paar Ringe.
// VEK gibt sich beim Malen als ctx aus. Die Zeichen-Funktionen bleiben, wie sie sind; aus fill, stroke und fillRect werden Dreiecke mit weichem Rand, an derselben Stelle wie die Bildtafel.
// kasten: was ueber den Rand der frueheren Tafel ragt, faellt weg wie dort (Zielkreis der Moerser, Schein), damit das Bild gleich bleibt.
// Kann der Stift etwas nicht (Text, Bild, Ausschnitt ...), bricht er ab: dieses Ding bleibt eine Bildtafel wie bisher.
// VEK.male(it,ab): true = steht im Netz. VEK.netz(T,vor): das Netz. VEK.neu() / VEK.fertig(): Anfang und Ende je Bild
const VEK=(()=>{
 const MAXV=9000,MAXI=27000,RAND=.28,TAU=Math.PI*2,HALT={halt:1},FEHL=new Map(),FC=new Map();
 let P=null,C=null,K=null,I=null,geo=null,M=null,nv=0,ni=0,v0=0,i0=0,an=true;
 let it=null,ys=1,rx=1,rz=0,tx=0,tz=1,sp=1,cp=1,li=0;                      // Lage der Tafel, die gerade gemalt wird
 // ---------------------------------------------------------- ZUSTAND DES STIFTS
 let a=1,b=0,c=0,d=1,e=0,f=0,ga=1,fs='#000',ss='#000',lw=1,lc='butt',lj='miter',gc='source-over',ld=[],lo=0;const ST=[];
 let SUB=[],cur=null;const halt=()=>{throw HALT};
 const farbe=s=>{if(typeof s!=='string')halt();let v=FC.get(s);if(v)return v;let m;
  if(s[0]==='#'){const h=s.slice(1);if(h.length===3||h.length===4)v=[...h].map(x=>parseInt(x+x,16));else if(h.length===6||h.length===8)v=[0,2,4,6].slice(0,h.length/2).map(i=>parseInt(h.substr(i,2),16));else halt();v[3]=v.length>3?v[3]/255:1}
  else if((m=/^rgba?\(([^)]+)\)$/.exec(s))){v=m[1].split(',').map(parseFloat);if(v.length<3)halt();if(v.length<4)v[3]=1}else halt();
  if(!v.every(isFinite))halt();if(FC.size>800)FC.clear();FC.set(s,v);return v};
 // Punkt der Zeichnung -> Welt: flach auf dem Boden oder aufrecht zur Kamera gestreckt, genau wie fill() in arena3d.js die Tafel legt
 function ecke(x,y,k,al){if(nv>=MAXV)halt();const p=nv*3,q=nv*4,X=x-it.x,Y=y-it.y;
  if(it.flat){P[p]=x;P[p+1]=it.z+li;P[p+2]=it.y*ys+Y/.55}
  else if(Y<=0){P[p]=it.x+rx*X;P[p+1]=it.z+li-Y/cp;P[p+2]=it.y*ys+rz*X}
  else{P[p]=it.x+rx*X+tx*Y/sp;P[p+1]=it.z+li;P[p+2]=it.y*ys+rz*X+tz*Y/sp}
  al=al<0?0:al>1?1:al;C[q]=k[0]*al;C[q+1]=k[1]*al;C[q+2]=k[2]*al;C[q+3]=al*255;K[nv*2]=(X+it.l)/(it.l+it.r);K[nv*2+1]=(Y+it.t)/(it.t+it.b);return nv++}
 const drei=(x,y,z)=>{if(ni+3>MAXI)halt();I[ni++]=x;I[ni++]=y;I[ni++]=z};
 const vier=(p,q,r,s)=>{drei(p,q,r);drei(p,r,s)};
 // ---------------------------------------------------------- PFAD
 const pt=(x,y)=>[a*x+c*y+e,b*x+d*y+f];
 const neuSub=()=>{cur={p:[],zu:false,rund:false};SUB.push(cur)};
 const dazu=q=>{const L=cur.p,l=L[L.length-1];if(l&&Math.abs(l[0]-q[0])<1e-4&&Math.abs(l[1]-q[1])<1e-4)return;L.push(q)};
 function bogen(x,y,r1,r2,dr,a0,a1,gegen){if(!(r1>=0&&r2>=0))halt();if(!cur)neuSub();let w=a1-a0,voll=false;if(gegen){if(w<=-TAU){w=-TAU;voll=true}else while(w>0)w-=TAU}else if(w>=TAU){w=TAU;voll=true}else while(w<0)w+=TAU;
  const m=Math.max(r1,r2)*Math.sqrt(Math.abs(a*d-b*c)),n=Math.max(2,Math.ceil(Math.max(10,Math.min(52,6*Math.sqrt(m)))*Math.abs(w)/TAU)),C1=Math.cos(dr),S1=Math.sin(dr),leer=!cur.p.length;
  for(let i=0;i<(voll?n:n+1);i++){const t=a0+w*i/n,X=Math.cos(t)*r1,Y=Math.sin(t)*r2;dazu(pt(x+X*C1-Y*S1,y+X*S1+Y*C1))}
  if(voll){if(leer)cur.rund=true;cur.zu=true}}
 const flaeche=L=>{let s=0;for(let i=0,n=L.length;i<n;i++){const p=L[i],q=L[(i+1)%n];s+=p[0]*q[1]-q[0]*p[1]}return s/2};
 // Normalen nach aussen, an Ecken als Gehrung (hoechstens doppelt so lang)
 function normalen(L,zu){const n=L.length,N=[];for(let i=0;i<n;i++){const p=L[i],v=i?L[i-1]:zu?L[n-1]:null,w=i<n-1?L[i+1]:zu?L[0]:null;let x=0,y=0,x1=0,y1=0,x2=0,y2=0;
   if(v){const l=Math.hypot(p[0]-v[0],p[1]-v[1])||1;x1=(p[1]-v[1])/l;y1=-(p[0]-v[0])/l}if(w){const l=Math.hypot(w[0]-p[0],w[1]-p[1])||1;x2=(w[1]-p[1])/l;y2=-(w[0]-p[0])/l}
   if(!v){x=x2;y=y2}else if(!w){x=x1;y=y1}else{x=x1+x2;y=y1+y2;const l=Math.hypot(x,y);if(l<1e-3){x=x1;y=y1}else{x/=l;y/=l;const k=Math.min(2,1/Math.max(.2,x*x1+y*y1));x*=k;y*=k}}N.push([x,y])}return N}
 const konvex=L=>{let s=0;const n=L.length;for(let i=0;i<n;i++){const p=L[i],q=L[(i+1)%n],r=L[(i+2)%n],k=(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]);if(Math.abs(k)<1e-6)continue;if(!s)s=k>0?1:-1;else if(k>0!==s>0)return false}return true};
 let TT=null;
 function fuelle(L,rund,k,al){let n=L.length;if(n>1&&Math.hypot(L[0][0]-L[n-1][0],L[0][1]-L[n-1][1])<1e-4){L=L.slice(0,-1);n--}if(n<3||al<=0)return;const A=flaeche(L);if(Math.abs(A)<1e-4)return;if(A<0)L=L.slice().reverse();
  let um=0;for(let i=0;i<n;i++){const q=L[(i+1)%n];um+=Math.hypot(q[0]-L[i][0],q[1]-L[i][1])}
  const r=Math.min(RAND,Math.abs(A)/um),N=normalen(L,true),s=nv;   // Flaeche durch Umfang = halber Innenradius: duenne Formen bekommen einen schmalen Rand
  for(let i=0;i<n;i++)ecke(L[i][0]-N[i][0]*r,L[i][1]-N[i][1]*r,k,al);for(let i=0;i<n;i++)ecke(L[i][0]+N[i][0]*r,L[i][1]+N[i][1]*r,k,0);
  if(rund||konvex(L))for(let i=1;i<n-1;i++)drei(s,s+i,s+i+1);else for(const t of TT.ShapeUtils.triangulateShape(L.map(q=>new TT.Vector2(q[0],q[1])),[]))drei(s+t[0],s+t[1],s+t[2]);
  for(let i=0;i<n;i++){const j=(i+1)%n;vier(s+i,s+n+i,s+n+j,s+j)}}
 function kappe(p,x,y,h,k,al){const s=ecke(p[0],p[1],k,al),n=6,w=Math.atan2(y,x),r=Math.min(RAND,h);for(let i=0;i<=n;i++){const t=w-Math.PI/2+Math.PI*i/n,X=Math.cos(t),Y=Math.sin(t);ecke(p[0]+X*(h-r),p[1]+Y*(h-r),k,al);ecke(p[0]+X*(h+r),p[1]+Y*(h+r),k,0)}
  for(let i=0;i<n;i++){const o=s+1+i*2;drei(s,o,o+2);vier(o,o+1,o+3,o+2)}}
 function linie(L,zu,h,k,al){let n=L.length;if(zu&&n>1&&Math.hypot(L[0][0]-L[n-1][0],L[0][1]-L[n-1][1])<1e-4){L=L.slice(0,-1);n--}if(n<2||al<=0||!(h>0))return;if(n<3)zu=false;
  const N=normalen(L,zu),r=Math.min(RAND,h),s=nv,A=-h-r,B=-h+r;if(h<RAND)al*=h*2/(h+r);
  for(let i=0;i<n;i++){const[x,y]=L[i],[X,Y]=N[i];ecke(x+X*A,y+Y*A,k,0);ecke(x+X*B,y+Y*B,k,al);ecke(x-X*B,y-Y*B,k,al);ecke(x-X*A,y-Y*A,k,0)}
  for(let i=0;i<(zu?n:n-1);i++){const o=s+i*4,q=s+(i+1)%n*4;for(let j=0;j<3;j++)vier(o+j,o+j+1,q+j+1,q+j)}
  if(!zu&&lc!=='butt'){const p=L[0],q=L[1],u=L[n-1],v=L[n-2];kappe(p,p[0]-q[0],p[1]-q[1],h,k,al);kappe(u,u[0]-v[0],u[1]-v[1],h,k,al)}}
 // Gestrichelt: den Zug in Stuecke teilen
 function striche(L,zu,D,o){if(zu)L=L.concat([L[0]]);const R=[];let i=0,sum=0;for(const v of D)sum+=v;if(!(sum>0))return[L];o=((o%sum)+sum)%sum;while(o>=D[i]){o-=D[i];i=(i+1)%D.length}let rest=D[i]-o,q=i%2?null:[L[0]];
  for(let j=1;j<L.length;j++){let[x,y]=L[j-1];const[X,Y]=L[j];let l=Math.hypot(X-x,Y-y);while(l>rest){const t=rest/l;x+=(X-x)*t;y+=(Y-y)*t;l-=rest;if(q){q.push([x,y]);R.push(q);q=null}else q=[[x,y]];i=(i+1)%D.length;rest=D[i];if(R.length>200)halt()}rest-=l;if(q)q.push([X,Y])}if(q&&q.length>1)R.push(q);return R}
 // Runder Verlauf: ein Faecher mit einem Ring je Farbstufe. Nur Verlaeufe, die aussen ganz durchsichtig enden und in die Form passen (Schein), sonst Tafel
 function schein(g,x,y,w,h,al){if(g.a||g.st.length<2)halt();const S=g.st.map(q=>[(g.r0+(g.r-g.r0)*q[0])/g.r,q[1]]);if(g.r0>0)S.unshift([0,S[0][1]]);if(S[0][0]>0||farbe(S[S.length-1][1])[3]>.004)halt();const t=1e-3;if(x>g.x-g.r+t||y>g.y-g.r+t||x+w<g.x+g.r-t||y+h<g.y+g.r-t)halt();
  const n=Math.max(12,Math.min(36,Math.round(5*Math.sqrt(g.r)))),k0=farbe(S[0][1]),m=ecke(...pt(g.x,g.y),k0,k0[3]*al);let v=0;
  for(let j=1;j<S.length;j++){const s=nv,k=farbe(S[j][1]),o=j===S.length-1&&k[3]<.004?farbe(S[j-1][1]):k;for(let i=0;i<n;i++){const u=i/n*TAU;ecke(...pt(g.x+Math.cos(u)*g.r*S[j][0],g.y+Math.sin(u)*g.r*S[j][0]),o,k[3]*al)}
   for(let i=0;i<n;i++){const q=(i+1)%n;j===1?drei(m,s+i,s+q):vier(v+i,s+i,s+q,v+q)}v=s}}
 const deck=()=>{if(gc!=='source-over'&&gc!=='lighter')halt()};
 // ---------------------------------------------------------- DER STIFT SELBST (Teil von CanvasRenderingContext2D)
 const X={canvas:null,
  get globalAlpha(){return ga},set globalAlpha(v){if(v>=0&&v<=1)ga=v},get fillStyle(){return fs},set fillStyle(v){fs=v},get strokeStyle(){return ss},set strokeStyle(v){ss=v},
  get lineWidth(){return lw},set lineWidth(v){if(v>0&&isFinite(v))lw=v},get lineCap(){return lc},set lineCap(v){lc=v},get lineJoin(){return lj},set lineJoin(v){lj=v},get miterLimit(){return 10},set miterLimit(v){},
  get globalCompositeOperation(){return gc},set globalCompositeOperation(v){gc=v},get lineDashOffset(){return lo},set lineDashOffset(v){lo=v},
  get shadowBlur(){return 0},set shadowBlur(v){if(v>0)halt()},get shadowColor(){return'#000'},set shadowColor(v){},get filter(){return'none'},set filter(v){if(v!=='none')halt()},get imageSmoothingEnabled(){return true},set imageSmoothingEnabled(v){},
  save(){ST.push([a,b,c,d,e,f,ga,fs,ss,lw,lc,lj,gc,ld,lo])},restore(){if(ST.length)[a,b,c,d,e,f,ga,fs,ss,lw,lc,lj,gc,ld,lo]=ST.pop()},
  translate(x,y){e+=a*x+c*y;f+=b*x+d*y},scale(x,y){a*=x;b*=x;c*=y;d*=y},rotate(w){const C=Math.cos(w),S=Math.sin(w),A=a,B=b;a=A*C+c*S;b=B*C+d*S;c=c*C-A*S;d=d*C-B*S},
  transform(A,B,C,D,E,F){const x=a,y=b,u=c,v=d;a=x*A+u*B;b=y*A+v*B;c=x*C+u*D;d=y*C+v*D;e+=x*E+u*F;f+=y*E+v*F},
  setLineDash(D){ld=D.length%2?D.concat(D):D.slice()},getLineDash(){return ld.slice()},
  beginPath(){SUB=[];cur=null},closePath(){if(cur&&cur.p.length){cur.zu=true;const p=cur.p[0];cur=null;X._ab=p}},
  moveTo(x,y){neuSub();cur.p.push(pt(x,y))},lineTo(x,y){if(!cur||cur.zu&&!cur.rund){const p=!cur&&X._ab;neuSub();if(p)cur.p.push(p)}X._ab=null;dazu(pt(x,y))},
  quadraticCurveTo(x1,y1,x,y){if(!cur||!cur.p.length)halt();const p=cur.p[cur.p.length-1],q=pt(x1,y1),r=pt(x,y);for(let i=1;i<=8;i++){const t=i/8,s=1-t;dazu([s*s*p[0]+2*s*t*q[0]+t*t*r[0],s*s*p[1]+2*s*t*q[1]+t*t*r[1]])}},
  bezierCurveTo(x1,y1,x2,y2,x,y){if(!cur||!cur.p.length)halt();const p=cur.p[cur.p.length-1],q=pt(x1,y1),r=pt(x2,y2),z=pt(x,y);for(let i=1;i<=12;i++){const t=i/12,s=1-t,A=s*s*s,B=3*s*s*t,D=3*s*t*t,E=t*t*t;dazu([A*p[0]+B*q[0]+D*r[0]+E*z[0],A*p[1]+B*q[1]+D*r[1]+E*z[1]])}},
  arc(x,y,r,a0,a1,g){bogen(x,y,r,r,0,a0,a1,g)},ellipse(x,y,r1,r2,w,a0,a1,g){bogen(x,y,r1,r2,w,a0,a1,g)},
  rect(x,y,w,h){neuSub();cur.p.push(pt(x,y),pt(x+w,y),pt(x+w,y+h),pt(x,y+h));cur.zu=true;cur=null},
  fill(r){deck();if(typeof r==='object'||r==='evenodd')halt();const F=SUB.filter(s=>s.p.length>2);if(F.length>1&&F.some(s=>flaeche(s.p)>0!==flaeche(F[0].p)>0))halt();   // gegenlaeufige Teile waeren Loecher
   if(typeof fs==='object'){if(F.length!==1||!fs.st)halt();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;if(b||c||!F[0].rund)halt();for(const q of F[0].p){const x=(q[0]-e)/a,y=(q[1]-f)/d;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}const l=fs.r*.03;return schein(fs,x0-l,y0-l,x1-x0+2*l,y1-y0+2*l,ga)}
   const k=farbe(fs);for(const s of F)fuelle(s.p,s.rund,k,k[3]*ga)},
  stroke(r){deck();if(r)halt();const k=farbe(ss),h=lw/2*Math.sqrt(Math.abs(a*d-b*c)),q=lw?h*2/lw:1;for(const s of SUB){if(s.p.length<2)continue;if(ld.length&&ld.some(v=>v>0)){for(const t of striche(s.p,s.zu,ld.map(v=>v*q),lo*q))linie(t,false,h,k,k[3]*ga)}else linie(s.p,s.zu,h,k,k[3]*ga)}},
  fillRect(x,y,w,h){deck();if(typeof fs==='object')return fs.st?schein(fs,x,y,w,h,ga):halt();const k=farbe(fs);fuelle([pt(x,y),pt(x+w,y),pt(x+w,y+h),pt(x,y+h)],false,k,k[3]*ga)},
  strokeRect(x,y,w,h){const S0=SUB,c0=cur;SUB=[];X.rect(x,y,w,h);X.stroke();SUB=S0;cur=c0},
  createRadialGradient(x0,y0,r0,x,y,r){const st=[];return{st,a:x0!==x||y0!==y||!(r>r0),x,y,r0,r,addColorStop(o,k){st.push([o,k])}}}};
 for(const n of['fillText','strokeText','measureText','clip','drawImage','getImageData','putImageData','createLinearGradient','createConicGradient','createPattern','clearRect','setTransform','resetTransform','getTransform','arcTo','roundRect','isPointInPath'])X[n]=halt;
 // ---------------------------------------------------------- NETZ
 function netz(T,vor){TT=T;P=new Float32Array(MAXV*3);C=new Uint8Array(MAXV*4);K=new Float32Array(MAXV*2);I=new Uint16Array(MAXI);geo=new T.BufferGeometry();const dy=q=>{q.setUsage(T.DynamicDrawUsage);return q};
  geo.setAttribute('position',dy(new T.BufferAttribute(P,3)));geo.setAttribute('tc',dy(new T.BufferAttribute(C,4,true)));geo.setAttribute('kasten',dy(new T.BufferAttribute(K,2)));geo.setIndex(dy(new T.BufferAttribute(I,1)));geo.setDrawRange(0,0);
  M=new T.Mesh(geo,new T.ShaderMaterial(Object.assign({vertexShader:'attribute vec4 tc;attribute vec2 kasten;varying vec4 vC;varying vec2 vK;void main(){vC=tc;vK=kasten;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec4 vC;varying vec2 vK;void main(){vec2 k=abs(vK-.5);if(max(k.x,k.y)>.5)discard;gl_FragColor=vC;}'},vor)));M.frustumCulled=false;M.renderOrder=2.99;return M}
 // ---------------------------------------------------------- JE BILD
 const neu=()=>{nv=ni=0};
 // o: {ys,rx,rz,tx,tz,sp,cp,li} Lage der Kamera. it.n = Name der Zeichnung: dreimal nicht gekonnt heisst immer Tafel
 function male(i,o,txtNeu){if(!an||!M||!i.n||(FEHL.get(i.n)||0)>2)return false;it=i;ys=o.ys;rx=o.rx;rz=o.rz;tx=o.tx;tz=o.tz;sp=o.sp;cp=o.cp;li=o.li;v0=nv;i0=ni;const nt=i.tx.length,alt=ctx,t0=txt;
  a=d=1;b=c=e=f=0;ga=i.al<1?i.al:1;fs=ss='#000';lw=1;lc='butt';lj='miter';gc='source-over';ld=[];lo=0;ST.length=0;SUB=[];cur=null;X.canvas=alt.canvas;X._ab=null;
  ctx=X;txt=(s,x,y,g,k,al,sh)=>{i.tx.push([s,x-i.x,y-i.y,g,k,al,sh])};let ok=true;
  try{i.draw()}catch(q){ok=false;nv=v0;ni=i0;i.tx.length=nt;FEHL.set(i.n,(FEHL.get(i.n)||0)+1);if(q!==HALT)console.warn('Vektor: '+i.n+' bleibt Tafel',q)}finally{ctx=alt;txt=t0}
  return ok}
 function fertig(){if(!M)return;geo.setDrawRange(0,ni);M.visible=ni>0;if(!ni)return;for(const[q,n]of[[geo.attributes.position,nv*3],[geo.attributes.tc,nv*4],[geo.attributes.kasten,nv*2],[geo.index,ni]]){q.clearUpdateRanges();q.addUpdateRange(0,n);q.needsUpdate=true}}
 function weg(){if(geo){geo.dispose();M.material.dispose()}geo=M=P=C=K=I=null}
 return{netz,neu,male,fertig,weg,set an(v){an=v},get an(){return an},info:()=>({ecken:nv,dreiecke:ni/3,tafel:[...FEHL].filter(q=>q[1]>2).map(q=>q[0])})}})();
