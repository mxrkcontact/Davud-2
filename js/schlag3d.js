// Fallen Thrones - LETZTER SCHLAG in 3D (N41, Chat SCHLAG): je Held eine eigene Szene. Regel, Uhr und Kamera: survival_schlag.js
// =====================================================================================
// HELD[Nummer] = {H Takt des letzten Treffers, E Ende, hiebe [Takte, bei denen der Boss aufblitzt], zoom, kx (Kamera zur Seite), kh(t) (Kamera hoch),
//   weg [[Takt, seitlich, vorn, hoch, Kurve]] seitlich = Abstand vom Boss auf der Seite des Helden (minus = dahinter), vorn = zur Kamera hin,
//   gr(t) Groesse, al(t) Deckkraft, dreh(t,L) Blick (0 = zum Boss, PI = weg vom Boss, KAM(L) = zur Kamera), ohne(t) blendet ein Teil der Figur aus ('a_kopf', 'a_riese'), pose(X) Haltung, fx [[Takt, f(L)]] einmal, bild(L,o) je Bild}
// Haltungen wie in bewegung3d.js: P(I,{...}) ersetzt Teile der Grundhaltung, bahn([[Takt, Haltung, 'h' weich | 'x' hart]]) laeuft sie ab
const SCHLAG3D=(()=>{
 const HELD={},YS=1.25,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,{st,klemm}=SCHLAG,WS='#ffffff';
 const geht=()=>typeof H3N!=='undefined'&&H3N&&H3N.W&&typeof BWG!=='undefined'&&typeof FX3!=='undefined'&&FX3.W&&typeof K3D!=='undefined',O=()=>H3N.W.OFS,E=()=>FX3.W;
 // ---------------------------------------------------------- ORT: Weg des Helden als Punkt in der Welt. X = x, Z = y*YS, y = Hoehe
 const KU={h:t=>t*t*(3-2*t),x:t=>t*t*t,a:t=>1-(1-t)*(1-t)*(1-t),l:t=>t};
 function spur(L,t){if(t<=L[0][0])return L[0];for(let i=1;i<L.length;i++)if(t<L[i][0]){const a=L[i-1],b=L[i],u=(KU[b[4]]||KU.h)((t-a[0])/(b[0]-a[0]));return[t,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,a[3]+(b[3]-a[3])*u]}return L[L.length-1]}
 function welt(L,q,v,h){const s=L.seite*q,X=L.b.x+L.R[0]*s+L.T[0]*v,Z=L.b.y*YS+L.R[1]*s+L.T[1]*v;return{X,Z,y:boden(L,X,Z)+h}}
 function boden(L,X,Z){const h=Wv.v3?K3D.hAt(X,Z/YS):0;return Math.abs(h-L.b.z)<26?h:L.b.z}
 function stelle(L,t){const q=spur(L.F.weg,t),o=welt(L,q[1],q[2],q[3]);if(!L.g&&t<9){const u=KU.a(klemm(t/9,0,1)),z0=Wv.v3?K3D.hAt(L.x0,L.y0):0;o.X=L.x0+(o.X-L.x0)*u;o.Z=L.y0*YS+(o.Z-L.y0*YS)*u;o.y=z0+(o.y-z0)*u+14*sin(u*PI)}return o}
 // Freie Stelle: steht am Standplatz (oder zwischen ihm und der Kamera) eine Saeule, dreht sich die Szene ein Stueck oder kommt von der anderen Seite
 function richte(L){if(!Wv.v3||!SURV.frei)return;const R=L.R,T=L.T,s0=L.seite,P=[];for(const[,q,v,h]of L.F.weg)if(!h&&!P.some(o=>o[0]===q&&o[1]===v))P.push([q,v]);let best=1e9,B=null;
  for(const s of[s0,-s0])for(const d of[0,.3,-.3,.6,-.6]){const c=cos(d),n=sin(d);L.R=[R[0]*c+T[0]*n,R[1]*c+T[1]*n];L.T=[T[0]*c-R[0]*n,T[1]*c-R[1]*n];L.seite=s;let w=Math.abs(d)*.5+(s===s0?0:L.g?.2:1.2);
   for(const[q,v]of P)for(const[a,b,g]of[[0,0,2],[0,24,1],[16,8,1],[-16,8,1]]){const X=L.b.x+L.R[0]*(s*q+a)+L.T[0]*(v+b),y=(L.b.y*YS+L.R[1]*(s*q+a)+L.T[1]*(v+b))/YS;if(!K3D.inside(X,y)||!SURV.frei(X,y,L.b.z)||Math.abs(K3D.hAt(X,y)-L.b.z)>20)w+=g}
   if(w<best){best=w;B=[L.R,L.T,s]}}[L.R,L.T,L.seite]=B}
 const zumBoss=L=>Math.atan2(-L.R[1]*L.seite,-L.R[0]*L.seite);
 function ort(L){const o=stelle(L,L.t),a=zumBoss(L);return{x:o.X,y:o.Z/YS,z:o.y,f:cos(a)<0?-1:1}}
 // ---------------------------------------------------------- HAKEN: Haltung und Zeichnen des Helden, nur waehrend der Szene
 const FLAG=['evo','bwg','schliff','p191','jb3','bwl'];let AB=[];
 function haken(ci){if(!geht())return;const B=H3N.BEW;for(const k of ci===16?[16,'ek']:[ci]){const b0=B[k];if(!b0||b0.slg)continue;
   const f=(art,p,S,w)=>{const L=p.slg||p.h&&p.h.slg;if(!L||!L.F.pose)return b0(art,p,S,w);
    const I=BWG.grund(k)||b0('steh',p,S,w);if(!S.slg||S.slg.L!==L)S.slg={L,von:S.v?S.v.slice():I,t:L.t};S.bwR=S.bwB=0;S.dx=0;S.bwX=0;S.von=null;S.frei=1;S.auf=20;S.wurf=S.wurl=0;
    let Z=L.F.pose({t:L.t,L,I,S,p,w,ci:k,P:o=>BWG.P(I,o),b0,O:O()})||I;const u=(L.t-S.slg.t)/6;return u<1&&!L.g?H3N.W.mi(S.slg.von,Z,KU.h(klemm(u,0,1))):Z};
   for(const n of FLAG)if(b0[n])f[n]=b0[n];f.slg=1;B[k]=f;AB.push([k,f,b0])}}
 function ende(L){if(!geht())return;for(const[k,f,b0]of AB)if(H3N.BEW[k]===f)H3N.BEW[k]=b0;AB=[];DOP=[]}
 let DOP=[];
 if(typeof H3D!=='undefined'&&H3D.hero){const h0=H3D.hero;H3D.hero=function(p,x,y,z,a,al,tc,gr){const L=p&&p.slg;
   if(!L){const S=p&&H3D.zustand(p.slot);if(S&&S.slg){S.slg=null;S.von=S.v;S.vt=H3D.takt?H3D.takt():tick;S.vd=9;S.bwR=S.bwB=S.dx=S.bwX=0}return h0.apply(this,arguments)}
   const F=L.F,t=L.t;haken(L.ci);const w=zumBoss(L)+(F.dreh?F.dreh(t,L):0),o=stelle(L,t),g=gr*(F.gr?F.gr(t):1),A=(F.al?F.al(t):1)*(L.g?st(t,0,8)*(1-st(t,L.E-10,L.E)):1);
   try{if(F.bild)F.bild(L,{X:o.X,y:o.y,Z:o.Z,a:w,g,p,h0:(q,X,Y,Z2,a2,al2,g2)=>h0.call(this,q,X,Y,Z2,a2,al2,tc,g2)});if(L.g)geist(L,o)}catch(e){if(!L.f){L.f=1;console.error('LETZTER SCHLAG Bild',e)}}
   if(A<.04)return 1;const oh=F.ohne&&F.ohne(t),J=oh&&Wv.proj;if(!J)return h0.call(this,p,o.X,o.y,o.Z,w,A,tc,g);
   J.push({t:oh,o:p.slot});try{return h0.call(this,p,o.X,o.y,o.Z,w,A,tc,g)}finally{J.pop()}}}   // Rimors Kopf und Nells Schatten fehlen an der Figur, solange es ihr Geschoss gibt: hier nur fuer diesen einen Aufruf
 // Geist: goldene Funken steigen auf, der Koerper leuchtet (inv im Doppel)
 function geist(L,o){if(L.gk===L.n||!E())return;L.gk=L.n;const W=E();for(let i=0;i<2;i++){const a=W.rn(0,TAU),r=W.rn(4,16);W.ball(o.X+cos(a)*r,o.y+W.rn(0,40),o.Z+sin(a)*r,W.rn(1,2.2),i?'#ffe9a0':'#ffc040',{vy:1.1,l:20})}}
 // ---------------------------------------------------------- UHR: Effekte, die einmal kommen, auf jedem Geraet selbst
 const ton=(s,v)=>execEvent({k:'sfx',s,v}),beben=v=>{shake=Math.max(shake,v)};
 function takt(L){if(!geht()||typeof A3D==='undefined'||!A3D.on)return;if(L.g&&!L.ga){L.ga=1;const o=stelle(L,0);E().bogen(1,o.X,o.y+1.6,o.Z,{w:PI,r0:4,r1:34,l:18,c:'#ffd860',c2:WS});E().stern(o.X,o.y+24,o.Z,30,'#ffe9a0',10)}
  for(const[t,f]of L.F.fx||[])if(t<=L.t&&t>L.vt)f(L)}
 const brust=(L,h=34)=>[L.b.x,L.b.z+h,L.b.y*YS];
 // ============================================================ BAUKASTEN FUER EFFEKTE
 // Schnitt: langer duenner Lichtstreifen, bleibt stehen und zerspringt
 const M=geht()?{schnitt:FX3.W.modell(()=>{const H=H3N.W;H.GL=2;H.rohr([[-1,0,0],[-.4,0,0],[0,0,0],[.4,0,0],[1,0,0]],[.02,.7,1,.7,.02],WS,4)},24,{rand:0,schatten:false}),
  zacke:FX3.W.modell(()=>{const H=H3N.W;H.GL=.2;H.dreh([[-6,7,6],[6,6,5],[16,3.4,3],[24,.1,.1]],{c:'#b0a89c',n:6,e:.7,sh:[.7,1.1]})},40,{rand:.6}),
  tatze:FX3.W.modell(()=>{const H=H3N.W;H.GL=2;H.kug(0,0,0,6,1,7,WS,{n:9,m:4});for(let i=0;i<4;i++)H.kug(8+(i%3?1.6:0),0,(i-1.5)*4.6,2.4,.8,2,WS,{n:7,m:3})},8,{rand:0,schatten:false}),
  dorn:FX3.W.modell(()=>{const H=H3N.W;H.GL=0;H.dreh([[-.1,.2,.19],[.4,.17,.16,.02],[.8,.09,.08,.05],[1,.01,.01,.08]],{c:WS,n:5,sh:[.6,1.15]})},64,{rand:.022}),
  blatt:FX3.W.modell(()=>{const H=H3N.W;H.GL=2;H.dreh([[0,.03,.05],[.25,.06,.2,.05],[.6,.06,.27,.16],[.9,.04,.14,.34],[1,.01,.02,.42]],{c:WS,n:8,sh:[.8,1.06]})},48,{rand:.02,schatten:false})}:null;
 // Grosser Schluss, bei jedem Helden gleich gebaut: Sterne, Ringe am Boden, Risse, Steine, Staub, Funken. h = Hoehe des Treffers
 function knall(L,c,c2,o={}){const W=E(),X=L.b.x,y=L.b.z,Z=L.b.y*YS,h=o.h||28,r=o.r||150;beben(o.v||14);W.stern(X,y+h,Z,72,c,14);W.stern(X,y+h,Z,42,WS,10);
  for(const[q,l,k]of[[r,29,c],[r*.72,21,WS],[r*1.28,38,c2]])W.bogen(1,X,y+1.8,Z,{w:PI,r0:12,r1:q,l,c:k,c2:WS});W.bogen(2,X,y,Z,{l:28,w:PI,r0:30,r1:54,h:0,st:o.st||70,c});
  if(o.fels!==0){W.decke(3,X,y+1,Z,{r:84,g:4,l:64,aus:28,c:'#3a2c26',c2:'#140c0a'});W.brocken(X,y+6,Z,14,o.stein||W.STEIN(),3.8);FX3.staub(X,y,Z,20,W.ERDE(),2.4)}W.spane(X,y+h*.6,Z,26,o.f||[WS,c,c2],5.2,{h:1.1,s:1.4})}
 // Winkel, mit dem der Held zur Kamera schaut (als dreh)
 const KAM=L=>{const a=Math.atan2(L.T[1],L.T[0])-zumBoss(L);return Math.atan2(sin(a),cos(a))};
 const einmal=(L,k)=>{const n='_'+k;if(L[n]===L.n)return false;L[n]=L.n;return true};   // je Schritt nur einmal, auch wenn oefter gemalt wird
 return{HELD,richte,ort,takt,ende,stelle,welt,spur,zumBoss,brust,ton,beben,knall,einmal,KAM,KU,M,E,O,geht,WS}})();
