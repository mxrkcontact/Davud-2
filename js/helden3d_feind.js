// Fallen Thrones - SURVIVAL: RUESTUNGEN DER FEINDLICHEN HELDEN. Acht Helden, je ein Look fuer Atlantis (90), Magma (91) und TOTENWALD (92, Daten in helden3d_feind_tw.js). Nur Bild, nie Spielregel
// =====================================================================================
// STUECK3: eine Figur in kleinen Stuecken bauen, damit kein Bild haengt (Gegnerhelden hier, Bosse in monster3d_boss2.js). Das Ergebnis ist bitgleich mit H3D.NEU[ci].bau samt A3D.idx, also mit dem, was H3D.form.setz ablegt
// Ein Auftrag j: k Schluessel, q Grafik-Stufe, vor() stellt vor jedem Stueck den Look ein, g Generator, der die fertige Form liefert. Der Bauzustand (W.stand) liegt im Auftrag, dazwischen darf anderes gebaut werden
const STUECK3=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined'||!H3N.W.stand)return null;
 const W=H3N.W,BK=typeof NEULOOK!=='undefined'&&NEULOOK?NEULOOK.BK:{SP:1};
 // Wie fertig() in helden3d_neu.js, nur mit Pausen. Wer dort rechnet, muss hier mitziehen
 function* fertig(){const T=W.T,M=W.stand().M,P=M.p,N=P.length/3,F=new Float64Array(N*3),U=new Float64Array(N*3);
  for(let i=0;i<N;i+=3){if(i&&i%6000===0)yield;const o=i*3,x=P[o+3]-P[o],y=P[o+4]-P[o+1],z=P[o+5]-P[o+2],u=P[o+6]-P[o],v=P[o+7]-P[o+1],w=P[o+8]-P[o+2],a=y*w-z*v,b=z*u-x*w,c=x*v-y*u,l=Math.hypot(a,b,c)||1;for(let q=0;q<9;q+=3){F[o+q]=a;F[o+q+1]=b;F[o+q+2]=c;U[o+q]=a/l;U[o+q+1]=b/l;U[o+q+2]=c/l}}
  yield;const H=new Map(),nx=new Int32Array(N).fill(-1),E=[],A=[];
  for(let i=0;i<N;i++){if(i%2000===1999)yield;if(M.fest[i])continue;const o=i*3,h=((Math.round(P[o]*25)+16384)*32768+Math.round(P[o+1]*25)+16384)*32768+Math.round(P[o+2]*25)+16384,te=M.teil[i];let m=H.get(te);if(!m)H.set(te,m=new Map());const g=m.get(h);if(g===undefined){m.set(h,A.length);A.push(i);E.push(i)}else{nx[E[g]]=i;E[g]=i}}
  yield;let n=0;
  for(const s of A){if(++n%500===0)yield;let a=0,b=0,c=0;for(let i=s;i>=0;i=nx[i]){a+=F[i*3];b+=F[i*3+1];c+=F[i*3+2]}let l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;for(let i=s;i>=0;i=nx[i]){const o=i*3,x=U[o],y=U[o+1],z=U[o+2];let p=0,q=0,r=0;for(let j=s;j>=0;j=nx[j]){const w=j*3;if(x*U[w]+y*U[w+1]+z*U[w+2]>.64){p+=F[w];q+=F[w+1];r+=F[w+2]}}l=Math.hypot(p,q,r)||1;M.n[o]=p/l;M.n[o+1]=q/l;M.n[o+2]=r/l;M.gn[o]=a;M.gn[o+1]=b;M.gn[o+2]=c}}
  const G=new T.BufferGeometry();for(const[n,a,s]of[['position',M.p,3],['normal',M.n,3],['color',M.c,3],['gn',M.gn,3],['gl',M.gl,1],['skinWeight',M.w,4]]){yield;G.setAttribute(n,new T.Float32BufferAttribute(a,s))}yield;G.setAttribute('skinIndex',new T.Uint16BufferAttribute(M.i,4));return G}
 // Wie A3D.idx in arena3d.js (gleiche Ecken nur einmal), nur mit Pausen. H3D.form.setz findet die Liste dann schon vor und macht nichts mehr
 function* teilen(g){if(typeof A3D==='undefined'||!A3D.idx||g.index)return;const T=W.T,n=g.attributes.position.count;if(n<64)return;
  const A=Object.keys(g.attributes).map(k=>{const a=g.attributes[k],r=a.array;return[k,a,r instanceof Float32Array?new Uint32Array(r.buffer,r.byteOffset,r.length):r,a.itemSize]}),I=n<65536?new Uint16Array(n):new Uint32Array(n),E=new Int32Array(n),N=new Int32Array(n);let gT=128;while(gT<n*2)gT*=2;const H=new Int32Array(gT).fill(-1);gT--;let u=0;
  const gleich=(a,b)=>{for(const[,,v,z]of A){const x=a*z,y=b*z;for(let j=0;j<z;j++)if(v[x+j]!==v[y+j])return false}return true};
  for(let i=0;i<n;i++){if(i%2000===1999)yield;let h=-2128831035;for(const[,,v,z]of A){const o=i*z;for(let j=0;j<z;j++)h=Math.imul(h^v[o+j],16777619)}h=(h^h>>>15)&gT;let c=H[h];while(c>=0&&!gleich(E[c],i))c=N[c];if(c<0){c=u++;E[c]=i;N[c]=H[h];H[h]=c}I[i]=c}
  if(u>n*.85)return;
  const L=[];for(const[k,a,,z]of A){yield;const r=a.array,q=new r.constructor(u*z);for(let c=0;c<u;c++){const o=E[c]*z,w=c*z;for(let j=0;j<z;j++)q[w+j]=r[o+j]}L.push([k,new T.BufferAttribute(q,z,a.normalized)])}
  for(const[k,a]of L)g.setAttribute(k,a);g.setIndex(new T.BufferAttribute(I,1));g.userData.geteilt=n}
 // Ganze Figur: roh = Generator der Bauteile, danach dieselben Schritte wie H3D.NEU[ci].bau
 function* figur(ci,C,roh){yield* roh;yield;W.zier(ci,C);const G=typeof GEF!=='undefined'&&GEF;if(G)G.bau(ci,C,W);W.GREC=null;yield;const g=yield* fertig();yield;if(G){G.mitte(g);g.userData.gci=ci}yield;yield* teilen(g);return g}   // gci: zwischendurch kann GEF eine andere Figur gebaut haben
 const neu=(k,q,g,vor)=>({k,q,g,vor,st:W.leer(q),sp:1,geo:null});
 // Weiterbauen, bis ms um sind (Infinity: alles sofort). Zurueck: die fertige Form oder null
 function weiter(j,ms){const t=performance.now(),alt=W.stand(j.st),s0=BK.SP;try{if(j.vor)j.vor();BK.SP=j.sp;do{const r=j.g.next();if(r.done){j.geo=r.value;break}}while(performance.now()-t<ms);j.sp=BK.SP}finally{BK.SP=s0;j.st=W.stand(alt)}return j.geo}
 return{neu,weiter,figur,fertig}})();
// =====================================================================================
// Die Figur ist die Grundfigur des Helden: gleiche Form, gleiche Bewegung, gleiche Effekte. Nur die Farben werden umgemischt (Tabelle LOOK) und zwei bis vier kleine Teile kommen dazu (Tabelle TEILE).
// Angemeldet wird ueber NEULOOK.skin wie jeder Skin, danach aus NEULOOK.SELTEN gestrichen: damit steht er in keiner Auswahl, in keinem Faecher, auf keinem Foto, wird nie gemerkt und von SKINS.gut aus dem Netz abgelehnt.
// Nur Helden mit p.feind (survival_helden.js) duerfen ihn tragen (SKINS.von). Die Form entsteht in der Pause davor (arbeite, je Bild ein kleines Stueck), nie mitten im Kampf.
// Grenze je Figur: 7410 Dreiecke auf HOCH, 4548 auf NIEDRIG. Wird es zu viel, fallen die kleinsten Grundteile weg (spar).
// =====================================================================================
const FEIND3=(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK||typeof H3N==='undefined'||!H3N)return{an:()=>false};
 const N=NEULOOK,W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,Q,orte,FIG}=W,BK=N.BK,{kug,rohr,dreh,zacke,blatt,platte,an,fein}=BK,cos=Math.cos,sin=Math.sin,TAU=6.28318,S2=[-1,1],ATL=90,MAG=91,TOT=92,NRN=[ATL,MAG,TOT],weltNr=w=>w===1?MAG:w===3?TOT:ATL;   // Welt 1 Magma, 3 Totenwald, sonst Atlantis. Platz in NRN = Platz in LOOK und TEILE

 // ---------------------------------------------------------- FARBEN: jede Farbe der Grundfigur gehoert zu einer Klasse und wandert ein Stueck auf ihre neue Farbe zu. Hell und dunkel bleiben, darum bleibt die Figur dieselbe
 // m Metall und Grau, g Gold, r Rot (Umhang, Schild), h Haut, Leder, Holz, b Blau und Violett, k Gruen, l leuchtet. Je [Farbe, Anteil, Helligkeit]
 const LOOK={
  0:[{m:['#4fb3ae',.62,.9],g:['#ff8f6e',.75,1],r:['#0d7f8c',.92,1.1],h:['#8fd0bd',.35,1],b:['#0e4a5e',.6,1],l:['#8dfff0',1,1.1]},{m:['#4a3f42',.85,.42],g:['#ff7a1e',.75,.95],r:['#c2320c',.6,.75],h:['#7a5a50',.55,.7],b:['#2a1c1e',.7,.8],l:['#ffb23a',1,1.2]}],
  1:[{m:['#59a79c',.6,.95],g:['#ffb48e',.6,1],r:['#e8694f',.6,1],h:['#5fae9f',.52,.9],b:['#1c6a7c',.6,1],l:['#7dfff0',1,1.1]},{m:['#4b4148',.8,.5],g:['#ff8a2a',.7,1],r:['#ff5a1e',.7,1],h:['#5c4642',.74,.55],b:['#33262c',.7,.8],l:['#ffa42e',1,1.2]}],
  2:[{m:['#7fc6bf',.5,1],g:['#8ae0cf',.6,1],r:['#ff7d66',.8,1.35],h:['#2b7f86',.7,1],b:['#1c5f74',.7,1],l:['#8dfff0',1,1.2]},{m:['#5c4a4a',.7,.62],g:['#d8925a',.5,.8],r:['#ff5414',.7,1.1],h:['#4a2f2c',.78,.62],b:['#2c1d20',.7,.8],l:['#ffae34',1,1.3]}],
  3:[{m:['#9fe0d6',.6,1],g:['#ffc9a8',.6,1],r:['#ff7a6c',.8,1.25],h:['#a8dcc8',.3,1],b:['#12606e',.8,1.15],l:['#7dfff0',1,1.1]},{m:['#6a5c60',.6,.62],g:['#ff8a2a',.7,1],r:['#ff5a14',.75,1.05],h:['#8a6a5c',.45,.8],b:['#2e2024',.85,.72],l:['#ffa42e',1,1.2]}],
  4:[{m:['#7cc4bc',.55,.95],g:['#ff9c7c',.7,1],r:['#ff7a66',.7,1],h:['#4f8f86',.5,1],b:['#0f7f86',.8,1.1],l:['#9dfff4',1,1.1]},{m:['#5a4c4e',.8,.52],g:['#ff8420',.7,1],r:['#e0480e',.7,1],h:['#5a3c34',.6,.7],b:['#7a2412',.85,1.05],l:['#ffb23a',1,1.2]}],
  8:[{m:['#58aeb2',.6,.95],g:['#ffb08c',.75,1],r:['#ff6f5e',.65,1.05],h:['#3f8c86',.42,1],b:['#0f5b70',.7,1.05],l:['#8dfff0',1,1.1]},{m:['#4c4146',.82,.5],g:['#ff7a1c',.75,.95],r:['#ff5a10',.55,1.1],h:['#5a3a30',.6,.7],b:['#2c1f24',.8,.75],l:['#ffa42e',1,1.25]}],
  9:[{m:['#6fbcae',.6,1],g:['#ff9a86',.7,1],r:['#ff8272',.8,1.1],h:['#a8505a',.62,1.15],b:['#1f6a78',.7,1],k:['#0f8a80',.82,1.15],l:['#7dfff0',1,1.1]},{m:['#4c4044',.8,.6],g:['#ff8a2a',.7,1],r:['#ff5a14',.7,1],h:['#2e2322',.84,.62],b:['#2c1f24',.8,.8],k:['#8a2a10',.85,1],l:['#ffa02a',1,1.2]}],
  10:[{m:['#d8f0e6',.55,1],g:['#ffc0a0',.6,1],r:['#ff7a6c',.7,1],h:['#a8dcc8',.3,1],b:['#8fdcd6',.72,1.6],k:['#8fdcd6',.72,1.6],l:['#7dfff0',1,1.1]},{m:['#5e5054',.7,.6],g:['#ff8a2a',.7,1],r:['#ff5a14',.7,1],h:['#8a6a5c',.4,.8],b:['#7e1f12',.88,.95],k:['#7e1f12',.88,.95],l:['#ffb23a',1,1.2]}]};
 const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
 function klasse(r,g,b,gl){if(gl>1.5)return'l';const s=v=>Math.pow(Math.max(0,v),.4545),R=s(r),G=s(g),B=s(b),mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn,sat=mx?d/mx:0;if(sat<.24)return'm';let h=mx===R?((G-B)/d+6)%6:mx===G?(B-R)/d+2:(R-G)/d+4;h*=60;
  if(h<16||h>335)return sat>.55?'r':'h';if(h<65)return gl>=.6?'g':'h';if(h<165)return'k';return'b'}
 function* mische(M,i0,L,w){const C=M.c,G=M.gl,I=M.i,nass=!w,f=[[.02,.16,.1],[.2,.18,.18],[.07,.1,.03]][w];for(let i=i0;i<C.length/3;i++){if(i%2000===1999)yield;const o=i*3,r=C[o],g=C[o+1],b=C[o+2],k=klasse(r,g,b,G[i]),z=L[k]||L.b;if(!z)continue;const t=z.t||(z.t=Q.col(z[0]).slice()),v=lum([r,g,b])/(lum(t)||1)*z[2],q=k==='l'?Math.max(.75,Math.min(1.3,v)):Math.min(1.6,v),a=z[1];
   C[o]=r*(1-a)+t[0]*q*a;C[o+1]=g*(1-a)+t[1]*q*a;C[o+2]=b*(1-a)+t[2]*q*a;
   const kn=I[i*4],fuss=kn===FTR||kn===FTL?.42:kn===SHR||kn===SHL?.2:0;if(fuss&&k!=='l')for(let j=0;j<3;j++)C[o+j]=C[o+j]*(1-fuss)+f[j]*fuss   // f an den Beinen: Atlantis Algen, Magma Asche, Totenwald Moos und Erde
   if(nass&&(k==='m'||k==='h')&&G[i]<.5&&kn!==HIP&&(kn<17||kn>=40))G[i]=.5}}                                                              // nasser Glanz

 // ---------------------------------------------------------- KLEINE TEILE
 const KO='#ff7f6a',KO2='#ffb8a0',AL='#1f9a6a',AL2='#0c5a48',MU='#ffe6d2',MU2='#f2a893',LI='#7dfff0',SL='#2b2326',SL2='#4a3c3e',GL='#ff7a14',GL2='#ffc24a';
 // Korallenast: b Knochen, p Fuss, d Richtung, l Laenge
 const koralle=(b,p,d,l,c=KO,c2=KO2)=>{an(b,.5);const q=(t,s,h)=>[p[0]+d[0]*l*t+s[0]*l*h,p[1]+d[1]*l*t+s[1]*l*h,p[2]+d[2]*l*t+s[2]*l*h],u=Math.abs(d[1])>.8?[1,0,0]:[0,1,0],v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],r=l*.13;
  rohr([p,q(.5,v,.06),q(1,v,-.04)],[r,r*.85,r*.6],c,5);rohr([q(.35,v,.03),q(.62,v,.34),q(.95,v,.42)],[r*.7,r*.65,r*.5],c,5);if(fein())rohr([q(.55,v,.04),q(.78,v,-.26),q(1.02,v,-.34)],[r*.65,r*.6,r*.45],c,5);
  for(const e of[q(1.03,v,-.04),q(.98,v,.43)].concat(fein()?[q(1.05,v,-.35)]:[]))kug(...e,r*.95,r*.95,r*.95,c2,{n:6,m:4})};
 // Muschel: Faecher in der Ebene quer zu n. R dreht sie auf ihren Platz
 const muschel=(b,o,R,r,c=MU,c2=MU2)=>{an(b,.8);orte(o,R,()=>{const P=[[-r*.18,-r*.35]],n=fein()?6:4;for(let i=0;i<=n;i++){const a=2.75-i/n*2.36;P.push([cos(a)*r,sin(a)*r*.95]);if(i<n){const e=a-1.18/n;P.push([cos(e)*r*.9,sin(e)*r*.86])}}P.push([r*.18,-r*.35]);platte(P,c2,c,0,r*.16);for(let i=1;i<n;i++){const a=2.75-i/n*2.36;rohr([[0,-r*.2,r*.12],[cos(a)*r*.86,sin(a)*r*.82,r*.16]],[r*.05,r*.1],c,4)}kug(0,-r*.32,r*.08,r*.2,r*.16,r*.16,c2,{n:6,m:4})})};
 // Algenblatt haengt nach unten
 const alge=(b,p,l,s=1,c=AL,c2=AL2)=>{an(b,.5);rohr([p,[p[0]+.5*s,p[1]-l*.33,p[2]+.5*s],[p[0]-.3*s,p[1]-l*.68,p[2]+.2*s],[p[0]+.4*s,p[1]-l,p[2]+.7*s]],[.55,.95,.8,.05],c,4);if(fein())rohr([[p[0]+.4,p[1],p[2]-1],[p[0]-.3*s,p[1]-l*.4,p[2]-1.4],[p[0]+.3*s,p[1]-l*.74,p[2]-1]],[.45,.75,.05],c2,4)};
 const perle=(b,x,y,z,r,c='#eafff8')=>{an(b,1);kug(x,y,z,r,r,r,c,{n:7,m:5})};
 const stern5=(b,o,R,r,c=KO,c2=KO2)=>{an(b,.5);orte(o,R,()=>{for(let i=0;i<5;i++){const a=i/5*TAU+.3;rohr([[0,0,0],[cos(a)*r*.6,sin(a)*r*.6,.1],[cos(a)*r,sin(a)*r,0]],[r*.3,r*.2,.05],c,4)}kug(0,0,r*.12,r*.3,r*.3,r*.2,c2,{n:6,m:4})})};
 const flosse=(b,p,d,l,w,c,c2,quer)=>{an(b,.7);blatt(p,d,l,w,c,c2,{quer})};
 // Magma: Schlacke-Brocken, Glutader, Splitter
 const brocken=(b,x,y,z,r,c=SL,ry=r*.8)=>{an(b,.15);kug(x,y,z,r,ry,r*.92,c,{n:5,m:3,e:.8,sh:[.7,1.35]})};
 const ader=(b,P,r=.42,c=GL)=>{an(b,2);rohr(P,P.map((_,i)=>i&&i<P.length-1?r:r*.35),c,4)};
 const splitter=(b,p,d,l,r,c=SL,s=GL2)=>{an(b,.6);const q=t=>[p[0]+d[0]*l*t,p[1]+d[1]*l*t,p[2]+d[2]*l*t];rohr([p,q(.45),q(1)],[r,r*.8,.05],c,4);if(s){an(b,2);rohr([q(.62),q(1.02)],[r*.42,.05],s,4)}};
 const glut=(b,x,y,z,r,c=GL2)=>{an(b,2);kug(x,y,z,r,r,r,c,{n:6,m:4})};
 const vorn=[[0,0,1],[0,1,0],[-1,0,0]],seit=s=>[[s,0,0],[0,1,0],[0,0,s]],schulter=s=>[[1,0,0],[0,.82,-.57*s],[0,.57*s,.82]];   // Ebene nach vorn, zur Seite, schraeg auf der Schulter

 // Je Held zwei bis vier kleine Teile. Punkte im Raum des Knochens: x vorn, y oben, z rechts
 const TEILE={
  // MORVAK: Muschel am Schild, Koralle auf der Schulter, Algen am Guertel | Risse im Schild, Hoerner aus Schlacke auf der Schulter, Glut an der Klinge
  0:[()=>{muschel(SHD,[0,1,4.4],null,5.2);koralle(UAR,[-1,5.4,1.5],[-.2,.9,.35],6.4);koralle(UAR,[1.6,5,2.6],[.35,.8,.5],4.2);alge(HIP,[1.5,2,5.6],8,1);alge(HIP,[-2,2,-5.4],9,-1);for(let i=0;i<4;i++)perle(WPN,0,8+i*6,0,.95,LI)},
   ()=>{ader(SHD,[[-6,8,3.6],[-2.6,4,4.4],[-4,0,4.3],[.6,-4,4.5],[-1,-10,3.7]],.62);ader(SHD,[[-2.6,4,4.4],[3,5.6,4.3],[6.6,2,3.6]],.5);for(const s of S2){const b=s>0?UAR:UAL;splitter(b,[-.6,4.6,s*2.4],[-.25,.86,s*.45],6.6,1.7);splitter(b,[1.6,4,s*3.4],[.2,.66,s*.72],4.4,1.3)}ader(WPN,[[1,6,.6],[-.8,14,.6],[.9,22,.6],[0,34,.5]],.55);brocken(HD,-3.6,12.4,0,2.2)}],
  // BRAKK: Seepocken-Platten, Koralle auf dem Hammer, Muschel als Guertelschnalle | Magmafugen in der Haut, Hammer mit glühendem Kern
  1:[()=>{muschel(HIP,[8.6,1,0],vorn,3.6);koralle(WPN,[0,37,0],[0,1,.1],6.6);koralle(WPN,[2,30,7.6],[.2,.35,.9],5);for(const s of S2){const b=s>0?UAR:UAL;muschel(b,[0,4.4,s*5.2],schulter(s),4.6,'#e6fff6','#8fd8cc')}alge(HD,[-3,9,5.4],9,1);alge(HD,[-4,9,-5.2],8,-1)},
   ()=>{for(const s of S2){const b=s>0?UAR:UAL;ader(b,[[2,6,s*5],[4.6,1.6,s*4.6],[3.4,-3,s*5.2],[4.6,-7,s*3.6]],.62);brocken(b,-1,7,s*4.4,3.4)}ader(CH,[[9.6,9,-3],[10.3,6,-.6],[9.4,3,1.8],[8.4,0,.6]],.6);splitter(WPN,[0,36,0],[0,1,0],6,2.2);for(const s of S2)ader(WPN,[[-7,24,s*7.9],[-1,28,s*8.3],[2,24,s*8.3],[7,30,s*7.9]],.7);glut(HD,-3,11.6,0,1.5)}],
  // VORGATH: Hoerner als Koralle, Algenmaehne, Seestern | gluehende Hornspitzen, Risse auf der Brust, Schlacke auf der Schulter
  2:[()=>{for(const s of S2){koralle(HD,[1.4,11.4,s*12.6],[-.45,.86,s*.2],6.4);alge(HD,[-3.4,9,s*4.6],11,s)}stern5(UAL,[1.4,3.4,-5],seit(-1),4.4);alge(WPN,[0,20,-1.4],9,1);perle(HD,9.4,2,2.2,.8);perle(HD,9.4,2,-2.2,.8)},
   ()=>{for(const s of S2){glut(HD,6.9,19.2,s*12.5,1);ader(HD,[[4.8,16.6,s*15.2],[6.2,18.2,s*14],[7.2,20,s*12.3]],.8,GL2);brocken(s>0?UAR:UAL,-.6,5.4,s*3.6,3)}splitter(UAR,[0,6,3.6],[-.1,.86,.5],6,1.6);ader(CH,[[8.8,10,-4],[9.4,6.6,-1],[8.6,3.4,-2.6]],.55);ader(CH,[[9,9,4.6],[9.2,6,2],[8.4,2.6,3]],.55);ader(WPN,[[8,24,.9],[10,29,.8],[8,35,.7]],.6,GL2)}],
  // KAEL: Flossen am Kopf und an den Armen, Muschelmaske | Glutstreifen, Obsidiansplitter im Haar
  3:[()=>{for(const s of S2){flosse(HD,[-.6,6.6,s*5.6],[-.5,.45,s*.75],8.4,2.6,'#ff8f7c','#ffd0be',[0,0,1]);const b=s>0?FAR:FAL;flosse(b,[-2,1,s*1.6],[-.72,.5,s*.4],6.4,1.7,'#17858c','#8df0e2',[0,0,1])}muschel(CH,[5.2,8.4,0],vorn,2.9);alge(HIP,[-2.6,1.6,4.4],9,1);for(const b of[WPN,45])perle(b,0,-5.4,0,1.1,LI)},
   ()=>{for(const s of S2){splitter(HD,[-1,11.4,s*2.6],[-.42,.84,s*.32],6.2,1.3);splitter(s>0?UAR:UAL,[-.4,2.4,s*2.2],[-.2,.66,s*.72],5.4,1.4)}splitter(HD,[-2,12.4,0],[-.5,.86,0],7.4,1.5);ader(CH,[[5,10,-2.6],[5.7,7,0],[5,4,2],[4.6,1,.4]],.5);for(const b of[WPN,45])ader(b,[[1.4,3,.9],[-1,8,.9],[1,13,.8],[0,18,.6]],.5,GL2)}],
  // ULRIC: Speer mit Korallenkrone, Muschel auf dem Schild, Perlen im Bart | Schild aus Schlacke mit Glutrissen, gluehende Speerspitze
  4:[()=>{muschel(SHD,[0,-6.2,2.2],null,3.8);for(const s of S2)koralle(WPN,[0,23,s*1.4],[.05,.72,s*.68],5);stern5(CH,[7.6,8.4,4.4],vorn,2.6);alge(HD,[-4,14,4.4],10,1)},
   ()=>{ader(SHD,[[-7.6,4,1.4],[-3.4,3,2.6],[-4.4,-3,2.4],[-1,-8,1.5]],.6);ader(SHD,[[3,3.4,2.6],[5.4,.6,2.1],[8.4,2,1.3]],.55);splitter(WPN,[0,30,0],[0,1,0],8.4,1.5,SL,GL2);for(const s of S2)splitter(s>0?UAR:UAL,[-.8,3.6,s*3],[-.2,.8,s*.55],5.6,1.6);ader(HD,[[7.6,14,-3],[8.6,16.4,0],[7.6,14,3]],.45)}],
  // VOLTAR: Muschelschultern, Korallen statt Spitzen, Algen am Bart | Schlackefaeuste mit Glutfugen, Schmiedeesse auf dem Ruecken
  8:[()=>{for(const s of S2){muschel(CH,[-1,14.5,s*11.6],schulter(s),4.8);koralle(CH,[-4,17,s*8.6],[-.2,.86,s*.45],6)}stern5(HAR,[7,4.6,0],vorn,3.6);perle(HAL,7,4.6,0,1.7,LI);alge(HD,[3.4,-3,2.6],8,1);alge(HD,[3.4,-3,-2.6],7,-1)},
   ()=>{for(const b of[HAR,HAL]){ader(b,[[6.4,8,-3.6],[7.6,5,-1],[6.8,2,1.4],[5.6,-1,.6]],.62,GL2);brocken(b,1,10,0,2.8)}for(const s of S2){splitter(CH,[-5,16,s*7],[-.32,.86,s*.4],8,2.1);brocken(CH,-1.4,13.6,s*12,3.2)}glut(HIP,7.6,1.8,0,1.4)}],
  // SYLVA: das Geweih ist eine Koralle, Algenrock, Seestern | verkohlter Baum, Glut in den Aesten
  9:[()=>{for(const s of S2){koralle(HD,[-1,17,s*6.4],[-.1,.86,s*.5],7.4);koralle(HD,[1.6,12,s*8],[.2,.5,s*.84],5)}muschel(CH,[6,8,0],vorn,3);for(const[x,z]of[[4,5],[-3,6.4],[4,-5],[-3,-6.4]])alge(HIP,[x,1,z],10,z>0?1:-1);stern5(WPN,[2.8,20,0],vorn,3.4)},
   ()=>{for(const s of S2){glut(HD,-3.4,24.6,s*9.5,.95);glut(HD,2.9,20,s*12.5,.95);ader(HD,[[0,12,s*4],[-1,16,s*6],[-1.6,20,s*7.4]],.6);const b=s>0?UAR:UAL;ader(b,[[1.6,6,s*1],[2,2,s*1.4],[1.4,-3,s*1.6]],.42)}splitter(CH,[-3,13,5],[-.4,.8,.45],6,1.5);splitter(CH,[-3,13,-5],[-.4,.8,-.45],6,1.5);ader(HIP,[[5.4,-1,-3],[6.2,-5,-1],[6.6,-10,-2]],.5);ader(HIP,[[5.4,-1,3],[6.2,-4,1.6],[6.8,-9,2.6]],.5)}],
  // ZEPHIRA: Flossenkrone, Quallensaum, Perlen | Tuch mit Glutsaum, Splitter an den Klingen
  10:[()=>{flosse(HD,[-1,13,0],[-.5,.86,0],8.6,2.6,KO,KO2,[0,0,1]);for(const s of S2){flosse(HD,[-1.4,10.4,s*5.6],[-.5,.5,s*.7],7.6,2.3,KO,KO2,[0,0,1]);alge(HIP,[0,.6,s*5.6],9,s,KO,KO2)}muschel(CH,[5.6,8.6,0],vorn,2.7);for(const b of[WPN,40])perle(b,0,-6,0,1.2,LI)},
   ()=>{for(const s of S2){splitter(HD,[-1.4,12,s*3.4],[-.46,.8,s*.36],6.6,1.3);brocken(s>0?UAR:UAL,0,2,s*2,2.7);ader(HIP,[[4.4,.4,s*4],[4.8,-3,s*5],[4.2,-6.6,s*5.8]],.42)}splitter(HD,[-2,13.4,0],[-.5,.86,0],7.6,1.5);for(const b of[WPN,40])ader(b,[[0,5,1],[2.4,11,1],[6.4,16,1],[10,18.6,.8]],.5,GL2)}]};

 // TOTENWALD: Daten aus helden3d_feind_tw.js, ohne die Datei gilt dort der Look von Atlantis
 {const X=typeof FEIND3_TW!=='undefined'?FEIND3_TW:null,t=X?X.teile(W,BK):{};for(const c in LOOK){LOOK[c][2]=X?X.LOOK[c]:LOOK[c][0];TEILE[c][2]=t[c]||TEILE[c][0]}}

 // MORVAK in Stuecken: Abschrift von FIG[0] aus helden3d_neu.js mit Pausen. Gilt nur, solange das Original unveraendert ist (Pruefzahl), sonst entsteht seine Figur wie frueher am Stueck
 const pruef=f=>{let h=0;const t=String(f).replace(/\r/g,'');for(let i=0;i<t.length;i++)h=Math.imul(h,31)+t.charCodeAt(i)|0;return h};
 const morvak=function*(C){const{CAP,TAB,EINS,add,sub,mul,mix,klemm,farb,dr,umhang}=W,{dreh,kug,rohr}=W;const st=C.col,warm=(f=>f[0]>f[2])(Q.col(C.acc)),hell=Q.sd(st,.34),tief=Q.sd(st,-.42),nacht='#23262f',gold='#e0aa3c',gold2='#a8701e',rot=Q.mixh(C.acc,warm?'#ff2a20':'#2a8aff',.12),weiss='#f2ead8',cape=Q.mixh(C.cape||'#4a0d10',C.acc,.5),innen=Q.mixh(C.cape||'#4a0d10','#000000',.35),leder='#4a3020',glut=C.wg||C.glow||'#ff3a20',r0=EINS;
  // Huefte: Kettenhemd, Guertel, Schnalle
  yield;W.K=HIP;W.GL=.2;dreh([[-3.4,4.9,5.9],[-.5,4.7,5.6],[3.6,4.3,5]],{c:nacht,e:.85});W.GL=0;dreh([[-.2,5.1,6],[2,5,5.9]],{c:leder,e:.85,auf:1});W.GL=1;kug(5.1,.9,0,.9,1.7,1.9,gold,{e:.6,n:8});
  // Waffenrock vorn, zwei Glieder
  yield;W.GL=0;for(const[b,y0,y1,w0,w1]of[[TAB,.6,-6.2,3.1,3.5],[TAB+1,.2,-6.4,3.5,3.8]]){W.K=b;W.neuesTeil();const a=[[-.1,y0,-w0],[-.1,y0,w0],[-.1,y1,w1],[-.1,y1,-w1]],c=Q.col(rot),d=farb(c,.82);if(b===TAB+1)a.push([-.1,y1-3,0]);const q=(L,k)=>{for(const s of[.35,-.35]){const P=L.map(v=>[v[0]+s,v[1],v[2]]);for(let i=1;i<P.length-1;i++)dr(P[0],P[i],P[i+1],k,d,d,[-s*99,P[0][1],0])}};if(b===TAB)q(a,c);else q([a[0],a[1],a[2],a[4],a[3]],c);
   yield;const g=Q.col(gold),e=(A,B)=>rohr([A,B],.42,gold,5);e(a[0],a[3]);e(a[1],a[2]);if(b===TAB+1){e(a[3],a[4]);e(a[2],a[4])}}
  // Brustpanzer mit Wappenrock und Kreuz
  yield;W.K=CH;W.GL=.9;dreh([[-1,4.4,5.2],[2,5.1,6.1],[5.5,6.5,7.4],[8.6,6.6,7.7],[10.8,5.2,6.4],[12.4,3.1,4.1]],{c:st,n:16,e:.9});W.GL=0;const brust=(a,d,y0,y1,c)=>dreh([[y0,mix(5.1,6.5,klemm((y0-2)/3.5,0,1))+d,mix(6.1,7.4,klemm((y0-2)/3.5,0,1))+d],[(y0+y1)/2,6.35+d,7.3+d],[y1,6.2+d,7.2+d]],{c,a0:-a,a1:a,n:8,e:.9,sh:[.9,1.06]});
  yield;brust(.72,.3,.4,9.6,rot);brust(.13,.75,1.6,9,weiss);brust(.44,.75,5.4,7.4,weiss);
  yield;W.GL=1;dreh([[10.6,5.5,6.5],[12,4.6,5.4],[13.4,4.7,5.2]],{c:hell,n:14,auf:1});for(const s of[-1,1])kug(5,9.9,s*5,1.1,1.5,1.5,gold,{n:8,m:4});
  yield;W.GL=0;dreh([[8.8,6.9,8.4,-.9],[10.6,6.6,8.2,-1],[12,5,6.2,-1]],{c:cape,n:14,auf:1,a0:1.1,a1:5.18});
  // Arme
  yield;for(const[a,f,h,sg]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){const g=sg<0?1.12:1;W.K=a;W.GL=.15;dreh([[-.5,2.6],[3,3],[7.4,2.6]],{c:nacht,n:9});W.GL=1;orte([0,0,0],r0,()=>{kug(.6,.2,0,5.3*g,4.5*g,5.2*g,st,{n:12,m:6});dreh([[1.6,5.5*g,5.4*g,.6],[2.9,5.6*g,5.5*g,.6]],{c:gold,n:12,auf:1});dreh([[2.6,4.7*g,4.6*g,.5],[5.2,4.5*g,4.4*g,.5]],{c:hell,n:12})});
   yield;W.K=f;W.GL=1;kug(.6,0,0,3.1,3,3,hell,{n:9,m:5});W.GL=.8;dreh([[.8,2.7],[2.6,3.7],[6,3.1],[7.2,2.9]],{c:st,n:11});W.GL=1;dreh([[5.6,3.5],[7.6,3.9]],{c:gold2,n:11});
   yield;W.K=h;W.GL=.5;kug(0,0,0,3.5,3.3,3.5,tief,{n:9,m:5,e:.8})}
  // Beine
  yield;for(const[t,s,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){W.K=t;W.GL=.1;dreh([[-.8,3.4],[2,3.9],[7,3.2]],{c:nacht,n:9});W.GL=.9;dreh([[-1.4,4.7,4.9],[1.8,5.1,5.2],[4.8,4.9,5]],{c:st,n:9,a0:sg>0?-2.1:-.5,a1:sg>0?.5:2.1});dreh([[4.5,5.2,5.3],[5.4,5.2,5.3]],{c:gold,n:9,a0:sg>0?-2.1:-.5,a1:sg>0?.5:2.1});
   yield;W.K=s;W.GL=1;kug(.9,0,0,3.2,3,3.2,gold,{n:9,m:5});W.GL=.9;dreh([[.8,3.1,3.1],[3,3.6,3.5],[7,3.1,3]],{c:st,n:10,e:.85});W.K=f;W.GL=.8;dreh([[-2.4,5.2,3.3,2],[-1.6,5.4,3.5,2],[.4,4,3.2,1],[2,2.9,2.8,0]],{c:tief,n:12,e:.8});W.GL=1;dreh([[-2.4,2.6,3.1,4.9],[-.6,2.4,2.9,4.6],[.4,1,1.8,4]],{c:hell,n:9,e:.85})}
  // Kopf: Feldherr mit Narbe und grauem Haar. Der hohe Kragen geht ganz herum und verdeckt den Mund; er sitzt am Kopf, darum schaut der Mund in keiner Bewegung heraus
  yield;{const{kopf,blick,band,kappe}=W,E={x:.3,y:6,z:0,rx:5.6,ry:6.4,rz:5.3},h='#c98d68',haar='#b9bec8',haar2='#7d838f',S2=[-1,1];
   yield;W.K=HD;W.GL=0;kopf(E,h,{kinn:[2.2,2.6],nase:.95,wange:'#a86a48'});for(const s of S2)kug(-.4,6,s*5.2,1,1.6,.7,h,{n:7,m:4});
   yield;for(const s of S2){blick(E,s,{z:2.3,y:6.2,w:1.25,h:.72,iris:farb(Q.col(C.wg||'#a9d4ff'),1.1),schraeg:.3,lid:'#6a3a26',hoehle:'#8a5238'});W.GL=0;W.brau(s,()=>{rohr([[6.1,7.1,s*.6],[6,7.6,s*2.3],[4.6,7.4,s*4.4]],[.75,.85,.3],h,6);rohr([[6.5,7.4,s*.9],[6.3,8.1,s*2.5],[4.7,8,s*4.5]],[.55,.7,.15],haar2,5)})}
   yield;W.GL=0;band(E,[[3.6,11],[2.9,8.8],[2.3,5.2],[2.7,3.6]],[[2.9,11],[2.2,8.8],[1.5,5.2],[2.1,3.6]],.6,'#7c2a20');band(E,[[3.3,10.6],[2.6,8.8],[2,5.2],[2.5,3.8]],[[3.1,10.6],[2.4,8.8],[1.75,5.2],[2.3,3.8]],.72,'#e8a890');
   yield;kappe(E,[[2.4,.3,2],[4.4,.4,1.65],[6.4,.5,1.5],[9,.6,1.2],[10.8,.8,.8],[12.2,1,.3],[13,.8,0],[13.6,.2,0]],haar2,{n:18,w:.3});
   yield;for(let i=0;i<7;i++){const z=(i-3)*1.35,a=Math.abs(z);rohr([[4.6-a*.35,10.8-a*.12,z],[2.6,13.6-a*.3,z*1.05],[-3.4,13-a*.35,z*1.1],[-8.6,8+(i%3)*.8,z]],[.6,1.3,1.25,.06],i%2?haar:haar2,5)}
   // Kragen: Stahl aussen, dunkel innen, Goldrand oben, vorn ein Grat. Nach hinten steigt er leicht an
   yield;orte([.5,0,0],W.rot(0,.07,0),()=>{const KR=[[-3.4,6.2,6.9],[-.6,6.7,6.7],[2,7.2,6.8],[3.8,7.5,7.1]];W.GL=.9;dreh(KR,{c:st,n:16,e:.94,auf:1,sh:[.78,1.16]});W.GL=0;dreh(KR.map(([y,a,b])=>[y,a-.55,b-.55]),{c:nacht,n:16,e:.94,auf:1});W.GL=1;dreh([[3.5,7.6,7.2],[4.6,7.85,7.45]],{c:gold,n:16,e:.94,auf:1});dreh([[4.6,7.85,7.45],[4.6,6.8,6.4]],{c:gold2,n:16,e:.94,auf:1});
    dreh([[-3,.9,.9,6.2],[0,.8,.9,6.7],[3.6,.6,.8,7.3]],{c:hell,n:5});for(const s of S2)for(const[y,a]of[[-.2,.62],[1.8,.6]])kug(Math.cos(a)*(6.9+y*.2),y,s*Math.sin(a)*6.9,.5,.5,.5,gold,{n:5,m:3})});
   // Wolfspelz auf den Schultern
   yield;W.K=CH;W.GL=0;const n=W.fein<1?8:11;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const a=.95+i/(n-1)*4.38+r*.2,c=Math.cos(a),d=Math.sin(a);orte([c*(6.4-r*1.2)-.6,10.4+r*1.4,d*(9.4-r*2.2)],W.rot(-a,.55-r*.2,0),()=>dreh([[-5,.1,.1,1.7],[-1.2,1.9,2.7,.6],[2,1.2,1.8,-.3]],{c:(i+r)%2?'#4b4650':'#77707c',n:5,auf:1,sh:[.7,1.15]}))}}
  // Langschwert: breite Klinge, dunkle Hohlkehle mit Glutrune, gebogene Parierstange
  yield;W.K=WPN;W.GL=0;dreh([[-7,1.25],[2,1.35]],{c:leder,n:8});for(const y of[-5,-2.6,-.2])dreh([[y,1.6],[y+.8,1.6]],{c:gold2,n:8});W.GL=1;kug(0,-8.6,0,2.3,2.2,2.3,gold,{n:10,m:6});rohr([[-8.6,4.8,0],[-5.4,2.8,0],[0,2.4,0],[5.4,2.8,0],[8.6,4.8,0]],[1.7,1.15,1.6,1.15,1.7],gold,7);kug(0,2.6,0,2.4,1.9,2,gold2,{n:9,m:4});
  yield;const kl=C.wg?Q.mixh('#dfe8f4',C.wg,.4):'#dfe8f4';dreh([[3.4,3.5,1.05],[10,3.1,1],[30,2.7,.8],[35,2.2,.6],[40.5,.05,.05]],{c:kl,n:4,sh:[.86,1.15]});W.GL=2;for(const s of[-1,1])orte([0,0,s*.98],null,()=>{W.neuesTeil();const c=farb(Q.col(glut),C.wg?1.8:1),P=[[-.62,5.4,0],[.62,5.4,0],[.45,25,-s*.16],[0,27,-s*.2],[-.45,25,-s*.16]];for(let i=1;i<4;i++)dr(P[0],P[i],P[i+1],c,c,c,[0,12,-s*9])});
  // Drachenschild: gewoelbt, Goldrand, weisses Kreuz
  yield;W.K=SHD;{const n=W.fein<1?6:8,br=t=>t<.42?8.2*(1-.05*Math.pow(1-t/.42,2)):8.2*Math.pow(Math.max(0,1-Math.pow((t-.42)/.58,1.7)),.75),Y=t=>mix(9.6,-13,t),z=(x)=>2.2-x*x*.042,P=(t,u,d)=>{const x=br(t)*u;return[x,Y(t)+(t<.01?1.6*(1-u*u):0),z(x)+d]},fl=(T0,T1,U0,U1,d,c,m)=>{W.neuesTeil();const k=Q.col(c);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const t=mix(T0,T1,j/m),q=mix(T0,T1,(j+1)/m),u=mix(U0,U1,i/n),v=mix(U0,U1,(i+1)/n),f=mix(1.1,.84,t),g=mix(1.1,.84,q);dr(P(t,u,d),P(t,v,d),P(q,v,d),farb(k,f),farb(k,f),farb(k,g),d<0?[0,0,9]:[0,0,-30]);dr(P(t,u,d),P(q,v,d),P(q,u,d),farb(k,f),farb(k,g),farb(k,g),d<0?[0,0,9]:[0,0,-30])}};
   yield;W.GL=.35;fl(0,1,-1,1,0,rot,8);W.GL=0;fl(0,1,-1,1,-1.2,leder,6);fl(.03,.93,-.17,.17,.35,weiss,6);W.GL=0;fl(.26,.42,-.92,.92,.35,weiss,1);W.GL=1;const ra=[];for(let i=0;i<=12;i++)ra.push(P(i/12,-1,-.3));for(let i=11;i>=0;i--)ra.push(P(i/12,1,-.3));for(const u of[.5,0,-.5,-1])ra.push(P(0,u,-.3));rohr(ra,1.05,gold,6);kug(0,2,3.1,2.5,2.5,1.5,gold,{n:10,m:5})}
  yield;umhang(cape,innen,gold2);};

 // Zu viele Dreiecke: die kleinsten Grundteile fallen weg (Nieten, Schnallen), nie am Kopf und nie, was leuchtet
 function* spar(M,i0,i1,max){let n=M.c.length/9-max;if(n<=0)return;const T=new Map();for(let i=i0;i<i1;i++){const t=M.teil[i];let e=T.get(t);if(!e)T.set(t,e={t,n:0,a:[99,99,99],b:[-99,-99,-99],gut:true});e.n++;const b=M.i[i*4];if(M.gl[i]>1.5||b===HD||b>=48||b>=17&&b<40)e.gut=false;for(let k=0;k<3;k++){const v=M.p[i*3+k];if(v<e.a[k])e.a[k]=v;if(v>e.b[k])e.b[k]=v}}
  yield;const L=[...T.values()].filter(e=>e.gut).map(e=>(e.g=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1],e.b[2]-e.a[2]),e)).sort((a,b)=>a.g-b.g),weg=new Set();for(const e of L){if(n<=0)break;weg.add(e.t);n-=e.n/3}
  const S={p:3,n:3,c:3,gn:3,gl:1,i:4,w:4,fest:1,teil:1},m=M.teil.slice();for(const k in S){yield;const s=S[k],A=M[k];let j=0;for(let i=0;i<m.length;i++)if(!weg.has(m[i])||i<i0||i>=i1){for(let q=0;q<s;q++)A[j*s+q]=A[i*s+q];j++}A.length=j*s}}
 const GEN={},PRUEF=-1473319297;
 for(const ci of[0,1,2,3,4,8,9,10]){const w0=N.WAHL[ci]|0;if(N.NAME[ci]&&w0)N.setze(ci,0,false);const F0=FIG[ci];if(N.NAME[ci]&&w0)N.setze(ci,w0,false);
  const roh=F0.g||(ci===0&&pruef(F0)===PRUEF?morvak:null);
  NRN.forEach((nr,w)=>{const g=GEN[ci+'~'+nr]=function*(C){const M=W.stand().M,i0=M.teil.length;if(roh)yield* roh(C);else F0(C);yield;const i1=M.teil.length;yield* mische(M,i0,LOOK[ci][w],w);yield;W.K=0;W.GL=0;BK.SP=.8;TEILE[ci][w]();BK.SP=1;W.K=0;W.GL=0;yield;yield* spar(M,i0,i1,fein()?7120:4300)};
   N.skin(ci,nr,{name:['ATLANTIS','MAGMA','TOTENWALD'][w],rar:9,bau(C){for(const _ of g(C));}})});
  for(const nr of NRN)delete N.SELTEN[ci][nr]}

 // Entwickelte Gegner (evo3d.js): die Form behaelt ihre Gestalt und bekommt nur die Farben ihrer Welt. i0 = erste Ecke der Figur
 const faerbe=(ci,nr,i0)=>{const w=Math.max(0,NRN.indexOf(nr));return mische(W.stand().M,i0,LOOK[ci][w],w)};

 // ---------------------------------------------------------- VORBAUEN in der Pause vor der Helden-Welle, ab ihrem ersten Bild: je Bild rund 1,6 ms, wird die Zeit knapp (oder laeuft die Welle schon) 3 ms
 const FO=()=>H3D.form,wer=(ci,nr)=>({ci,evo:[-1,-1,-1,-1],skin:nr,feind:1});
 let REIHE=[],sig='',VL=null,J=null;
 function* ganz(ci,nr,C){BK.mischen();BK.SP=1;W.K=0;W.GL=0;return yield* STUECK3.figur(ci,C,GEN[ci+'~'+nr](C))}
 function start(e){J=STUECK3.neu(e.k,FO().q,ganz(e.ci,e.nr,CHARS[e.ci]),()=>FO().schl(wer(e.ci,e.nr)));J.ci=e.ci;J.nr=e.nr}
 function arbeite(){if(!STUECK3||!FO().da||typeof SHELD==='undefined')return;const V=typeof Wv!=='undefined'?Wv:null;if(V!==VL){VL=V;REIHE=[];sig='';J=null}if(!V||!V.srv)return;
  const L0=SHELD.kommen(),S=V.srv,seite=V.du&&V.P[mySlot()]&&V.P[mySlot()].side===1?1:0,ev=L0.length&&typeof EVO3!=='undefined'&&EVO3.feind?L0.map(ci=>SHELD.evoVon(ci,S.hw,seite)):[],E=L0.filter((ci,i)=>ev[i]&&EVOS.stufe(ev[i])&&EVO3.da(ci)),L=L0.filter(ci=>!E.includes(ci));if(L0.length){const nr=weltNr(S.w),s=nr+':'+L0.join()+':'+ev.join('/');if(s!==sig){sig=s;if(EVO3.feind)EVO3.feind(L0.map((ci,i)=>[ci,ev[i],nr]).filter(e=>E.includes(e[0])));REIHE=L.map(ci=>({ci,nr,k:FO().schl(wer(ci,nr))}))}}
  if(J&&(J.q!==FO().q||FO().hat(J.k)))J=null;
  if(!J){const e=REIHE.find(e=>!FO().hat(e.k));if(!e){if(!L0.length&&REIHE.length){REIHE=[];sig=''}return}start(e)}
  const j=J;try{const g=STUECK3.weiter(j,S.phase==='pause'&&!(S.pt<120)?1.6:3);if(g){J=null;FO().setz(j.k,g)}}catch(e){J=null;console.error('FEIND3 '+j.k,e);FO().schl(wer(j.ci,j.nr));FO().setz(j.k,H3D.NEU[j.ci].bau(CHARS[j.ci],0))}}
 // Wird eine angefangene Figur schon gebraucht (H3D baut dann selbst), wird ihr Rest sofort fertig
 for(const ci of[0,1,2,3,4,8,9,10]){const o=H3D.NEU[ci];if(!o)continue;const b0=o.bau;o.bau=function(C,q){const j=J;if(j&&j.ci===ci&&N.WAHL[ci]===j.nr&&!j.q===!q){J=null;try{return STUECK3.weiter(j,Infinity)}catch(e){console.error('FEIND3 '+j.k,e);FO().schl(wer(ci,j.nr))}}return b0.apply(this,arguments)}}
 {const b0=H3D.begin;H3D.begin=function(){b0.apply(this,arguments);arbeite()}}
 return{an:()=>true,ATL,MAG,TOT,faerbe,LOOK,TEILE,arbeite,ganz,get offen(){return J}}})();
