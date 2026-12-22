// Fallen Thrones - 3D-Karten im 3 gegen 3: DER BODEN REAGIERT. Fussspuren, Wasserringe, Risse, Brandflecken. Nur Bild, nie Regel, nur in 3D
// Jeder Spieler rechnet die Spuren selbst aus dem, was er sieht (nichts geht uebers Netz). Versteckte Gegner hinterlassen nichts, sonst wuerden sie verraten.
// Ein einziges Netz mit fester Zahl an Plaetzen (N), also ein Zeichenaufruf: GROSS Plaetze fuer Risse und Brand, der Rest fuer Schritte. Die aelteste Spur macht Platz.
// =====================================================================================
const SPUREN=(()=>{
 const YS=1.25,N=160,GROSS=24,VT=72,ART={fuss:{d:330,a:.78},nass:{d:200,a:.42},kufe:{d:200,a:.6},ring:{d:46,a:.75},riss:{d:420,a:.75},brand:{d:480,a:.8}};   // VT Eckpunkte je Platz; d Dauer (Bilder), a Deckkraft am Anfang
 // Farbe der Schritte je Welt; Sand und Moos, Asche, Schnee. null = fester Stein, dort bleibt nur Nasses
 const F=[null,'#3a2219','#5f88b4','#3d5a22'],SAND='#7d5f2c',HELL=[null,'#a8755a','#ffffff','#b4cf6a'],SANDH='#fff0c4',RISS=['#3f7480','#5a3424','#5f93bc','#3f5426'];
 const boden=(x,y)=>{const M=K3D.M;if(!K3D.inside(x,y))return'';const k=K3D.idx(x,y);if(M.sol[k]||M.gleis&&Math.abs(x-M.gleis)<20||M.band&&M.band[k]>=0)return'';if(LEBEN.nass(x,y)||LEBEN.offen(x,y))return'wasser';if(M.pl&&M.pl[k]>=0)return'eis';if(M.rp[k]>=0)return'stufe';return M.flut&&M.flut[k]?'sand':'welt'};
 // R = {P,C: Felder des Netzes, S: Plaetze, i,g: naechster freier Platz, H: Zustand je Held}
 function netz(K){const{T}=K,P=new Float32Array(N*VT*3),C=new Float32Array(N*VT*4),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(C,4).setUsage(T.DynamicDrawUsage));
  const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),m=new T.Mesh(g,mat);m.frustumCulled=false;m.renderOrder=1.05;
  return{K,P,C,m,mat,S:new Array(N).fill(null),i:GROSS,g:0,H:[],W:[],neu:false,t:tick,dP:new Uint8Array(N),dC:new Uint8Array(N)}}   // dP, dC: Plaetze, deren Lage bzw. Farbe neu hochmuss
 // Formen als Dreiecke [x,z,Deckkraft] um den Nullpunkt, +x = Laufrichtung
 const oval=(x,z,a,b,n,k=1)=>{const L=[];for(let i=1;i<n-1;i++)for(const j of[0,i,i+1]){const w=j/n*6.2832;L.push([x+Math.cos(w)*a,z+Math.sin(w)*b,k])}return L};
 const FORM={nass:[...oval(1.6,0,3.6,2,7),...oval(-3.2,0,1.8,1.6,6)],kufe:[[-9,-.5,0],[9,-.35,1],[9,.35,1],[-9,-.5,0],[9,.35,1],[-9,.5,0]]};
 FORM.fuss=[...oval(1.3,0,4.5,2.8,7,.5),...oval(-3.7,0,2.5,2.3,6,.5)].map(p=>[...p,1]).concat(FORM.nass);   // dunkle Mulde mit hellem, aufgeworfenem Rand (viertes Feld 1 = helle Farbe c2)
 function riss(r,hs,s){const L=[];for(let i=0;i<7;i++){const a=i/7*6.283+hs(s,i)*.7,l=r*(.6+hs(s,i+9)*.6),b=a+(hs(s,i+20)-.5)*.9,m=l*.5,x=Math.cos(a)*m,z=Math.sin(a)*m,w=r*.075,nx=-Math.sin(a)*w,nz=Math.cos(a)*w;L.push([nx,nz,1],[-nx,-nz,1],[x,z,.95],[x+nx*.8,z+nz*.8,.95],[x-nx*.8,z-nz*.8,.95],[x+Math.cos(b)*m,z+Math.sin(b)*m,.25])}return L}
 function brand(r,hs,s){const L=[];for(let i=0;i<14;i++){const p=j=>{const a=(j%14)/14*6.283,l=r*(.75+hs(s,j%14)*.4);return[Math.cos(a)*l,Math.sin(a)*l,0]};L.push([0,0,1],p(i),p(i+1))}return L}
 const RN=12;
 function leg(R,art,x,y,a,c,o={}){const gr=art==='riss'||art==='brand',i=gr?R.g:R.i;if(gr)R.g=(R.g+1)%GROSS;else R.i=R.i+1>=N?GROSS:R.i+1;
  const s=R.S[i]={art,x,y,a,c:R.K.colL(c),c2:R.K.colL(o.c2||c),z:o.z||1,t:tick,r:o.r||0,n:0,k:o.k||1,f:FORM[art]||(art==='riss'?riss(o.r,R.K.hs,x*7+y|0):art==='brand'?brand(o.r,R.K.hs,x*5+y|0):null)};form(R,i,s);farbe(R,i,s);R.dP[i]=R.dC[i]=1;return s}
 function punkt(R,o,x,z,h){const P=R.P;P[o]=x;P[o+1]=h;P[o+2]=z}
 function form(R,i,s){const b=i*VT*3,C=Math.cos(s.a),S=Math.sin(s.a),X=s.x,Z=s.y*YS,hg=R.K.hg;s.n=0;
  if(s.art==='ring'){const u=(tick-s.t)/ART.ring.d,r1=s.r*(.35+.65*Math.sqrt(u)),r0=Math.max(0,r1-2.2*(1-u)-.5),h=s.h;let n=0;for(let j=0;j<RN;j++){const p=j/RN*6.2832,q=(j+1)/RN*6.2832,A=[Math.cos(p),Math.sin(p)],B=[Math.cos(q),Math.sin(q)];for(const[e,r]of[[A,r0],[A,r1],[B,r1],[A,r0],[B,r1],[B,r0]]){punkt(R,b+n*3,X+e[0]*r,Z+e[1]*r,h);n++}}s.n=n}
  else for(const[x,z]of s.f){if(s.n>=VT)break;const wx=X+(C*x-S*z)*s.z,wz=Z+(S*x+C*z)*s.z;punkt(R,b+s.n*3,wx,wz,hg(wx,wz/YS)+.75);s.n++}
  for(let n=s.n;n<VT;n++)punkt(R,b+n*3,0,0,-999)}
 function farbe(R,i,s){const A=ART[s.art],u=(tick-s.t)/A.d,a=s?A.a*s.k*Math.min(1,(1-u)*2.2):0,glut=s.art==='brand'?Math.max(0,1-u*5):0,b=i*VT*4,C=R.C;for(let n=0;n<s.n;n++){const o=b+n*4,g=s.f?s.f[n][2]:1,h=glut*g*g,c=s.f&&s.f[n][3]?s.c2:s.c;C[o]=c[0]+(1-c[0])*h;C[o+1]=c[1]+(.22-c[1])*h;C[o+2]=c[2]+(.02-c[2])*h;C[o+3]=Math.max(0,a*g)}}
 const ring=(R,x,y,r,k)=>{const h=LEBEN.nass(x,y)?LEBEN.pegel()*LEBEN.TIEF+.9:K3D.hAt(x,y)+1.6;const s=leg(R,'ring',x,y,0,'#f0fcff',{r,k});s.h=h;form(R,R.S.indexOf(s),s)};
 // Nur geaenderte Plaetze zur Grafikkarte (237): zusammenhaengende Stuecke als Bereiche, statt jedes Mal das ganze Feld (Farben 184 KB, Lage 138 KB)
 function hoch(at,d,k,ganz){at.clearUpdateRanges();if(!ganz){let a=-1,n=0;for(let i=0;i<=N;i++){if(i<N&&d[i]){if(a<0)a=i;n++;continue}if(a>=0){at.addUpdateRange(a*VT*k,(i-a)*VT*k);a=-1}}if(!n)return}d.fill(0);at.needsUpdate=true}
 // Einschlag: Risse im festen Boden, im Wasser ein grosser Ring, bei Feuer ein Brandfleck
 function schlag(R,x,y,r,feuer){if(R.W.some(w=>tick-w[2]<24&&Math.hypot(w[0]-x,w[1]-y)<14))return;const b=boden(x,y);if(!b)return;R.W.push([x,y,tick]);if(R.W.length>12)R.W.shift();if(b==='wasser'){ring(R,x,y,r*1.3,1);return}
  if(feuer)leg(R,'brand',x,y,0,'#1c1210',{r});else leg(R,'riss',x,y,x*.7+y,b==='eis'?'#eafaff':b==='sand'?'#8a6c38':RISS[Wv.world|0]||RISS[0],{r})}
 const FEUER=new Set(['meteor','shell','u_licht','u_blitz','a_siegel']),WANN={u_schwert:[42,30],u_beben:[1,40],u_wogen:[12,30],u_blut:[1,26],u_hand:[34,32],u_licht:[26,30],u_blitz:[14,26],u_wurz:[36,30],meteor:[30,30],slam:[1,24],a_samen:[AH.FLUG+AH.ZUND,22],a_knochen:[AH.FLUG,18],a_wurz:[20,24],a_siegel:[22,24],a_spalt:[1,16],a_wirbel:[1,26]};
 function schritte(R,V){V.P.forEach((p,i)=>{const h=R.H[i]||(R.H[i]={x:0,y:0,s:1,n:-999,mk:0,at:0});if(!p||p.gone||p.down||p.flug>0||Math.abs((p.z||0)-K3D.hAt(p.x,p.y))>5){h.x=p?p.x:0;h.y=p?p.y:0;h.mk=0;return}
   // Hammer und Axt (Brakk, Ogruk): genau im Bild, in dem der Schlag trifft
   const m=p.mv,mk=m&&m.kind==='light'&&(p.ci===1||p.ci===11)?1:0;if(mk&&p.at>=m.s&&(!h.mk||h.at<m.s)&&p.at<m.s+8){const r=Math.min(46,CHARS[p.ci].reach*.8),a=p.aim||0;schlag(R,p.x+Math.cos(a)*r,p.y+Math.sin(a)*r/YS,15,false)}h.mk=mk;h.at=p.at;
   const dx=p.x-h.x,dy=(p.y-h.y)*YS,d=Math.hypot(dx,dy);if(d<15)return;h.x=p.x;h.y=p.y;if(d>60)return;const a=Math.atan2(dy,dx),b=boden(p.x,p.y),q=(lookC(p.ci,p.evo).scale||1)*1.12;h.s=-h.s;if(b==='wasser'){h.n=tick;ring(R,p.x,p.y,15*q,.8);return}if(!b)return;
   const x=p.x-Math.sin(a)*3.6*h.s*q,y=p.y+Math.cos(a)*3.6*h.s*q/YS;if(b==='eis'){leg(R,'kufe',x,y,a,'#ffffff');return}
   const f=b==='sand'?SAND:b==='welt'?F[V.world|0]:null,n=1-(tick-h.n)/420;if(n>0)leg(R,'nass',x,y,a,(V.world|0)===2?'#4a7fae':'#2f6672',{k:.4+.6*n,z:q});else if(f)leg(R,'fuss',x,y,a,f,{c2:b==='sand'?SANDH:HELL[V.world|0],z:q})})}
 function lebe(R,V){if(R.t===tick)return;if(tick<R.t||tick-R.t>120){R.S.fill(null);R.P.fill(0);R.C.fill(0);R.H.length=R.W.length=0;R.neu=true}R.t=tick;
  if(V.phase==='fight'||V.phase==='over'){schritte(R,V);for(const q of V.proj){const w=WANN[q.t];if(w&&q.age>=w[0]&&q.age<w[0]+3)schlag(R,q.x,q.y,w[1],FEUER.has(q.t))}}
  const G=R.m.geometry.attributes,dP=R.dP,dC=R.dC,vi=tick&3;for(let i=0;i<N;i++){const s=R.S[i];if(!s)continue;if(tick-s.t>=ART[s.art].d){R.S[i]=null;const b=i*VT*4;for(let n=0;n<VT;n++)R.C[b+n*4+3]=0;dC[i]=1;continue}if(s.art==='ring'){form(R,i,s);farbe(R,i,s);dP[i]=dC[i]=1}else if((i*4/N|0)===vi){const u=(tick-s.t)/ART[s.art].d;if(u<(s.art==='brand'?0:.54)||s.art==='brand'&&u>.22&&u<.54)continue;farbe(R,i,s);dC[i]=1}}   // solange die Deckkraft gleich bleibt (bis 54 %, Brand nach dem Gluehen), gibt es nichts zu schicken
    // jedes vierte Bild jede Spur, immer ein Viertel am Stueck
  hoch(G.position,dP,3,R.neu);hoch(G.color,dC,4,R.neu);R.neu=false}
 // Faesser hinterlassen einen Brandfleck: das Ereignis kommt beim Host und beim Gast an
 let da=null;const e0=execEvent;execEvent=function(e){if(da&&e.k==='ring'&&e.c==='#ff8a30'&&e.r>60&&Wv&&Wv.arena&&Wv.v3&&A3D.on)schlag(da,e.x,e.y,38,true);return e0(e)};
 return{N,netz:K=>da=netz(K),lebe,boden,weg:()=>{da=null}}})();
