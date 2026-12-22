// Fallen Thrones - 3 gegen 3: BUESCHE, 2D und 3D. Plaetze: ABUSCH (2D, arena.js) und K3D.M.bush (karten3d.js), je {x0,y0,x1,y1}
// Wer im Busch steht, ist fuer Gegner unsichtbar, bis einer von ihnen nahe kommt (NAH), oder bis er selbst zuschlaegt oder getroffen wird (ZEIG Bilder).
// Was einer aus dem Team sieht, sehen alle im Team. Das eigene Team sieht sich halb durchsichtig.
// =====================================================================================
// Held: hm = Bitmaske der Plaetze, die ihn gerade NICHT sehen (Bit s = Platz s). Nur der Host rechnet sie aus, Gaeste bekommen sie im Schnappschuss (bm).
const BUSCH=(()=>{
 const NAH=62,ZEIG=48,F=[['#0d4a3a','#1f8f66','#63d6a0'],['#5a1c0c','#b04a1c','#ffa050'],['#1f5a80','#4a9cc8','#e4f8ff'],['#22400f','#4f8a26','#a4d65a']];
 const liste=()=>arV3()?K3D.M.bush||[]:ABUSCH,an=()=>!!(Wv&&Wv.arena);
 const platz=(x,y)=>liste().findIndex(b=>x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1&&!LEBEN.weg(b)),lebt=q=>q&&!q.down&&!q.gone;
 // ---------------------------------------------------------- REGEL (nur der Host, einmal je Bild vor allen Helden)
 function rechne(){const V=Wv;for(const p of V.P){if(!p)continue;p.hm=0;if(V.phase!=='fight'||!lebt(p))continue;const R=platz(p.x,p.y)>=0?NAH:LEBEN.nebel(p)?LEBEN.NAH:0;if(!R||isAtk(p)||p.drain||V.frame-(p.ka??-999)<ZEIG)continue;
  const auge=new Set();for(const q of V.P)if(lebt(q)&&q.team!==p.team&&dist(p,q)<R)auge.add(q.team);for(const q of V.P)if(q&&q.team!==p.team&&!auge.has(q.team))p.hm|=1<<q.slot}}
 const e0=arEnemies;arEnemies=function(){rechne();e0()};
 // fn aus der Sicht von p ausfuehren: wen p nicht sieht, der gilt solange als unsichtbar (invis). So sehen Bots und Zielhilfe nicht hindurch
 const MARKE=.5;function fuer(p,fn){const L=[];for(const q of Wv.P)if(q&&q.hm>>p.slot&1&&!(q.invis>0)){q.invis=MARKE;L.push(q)}try{return fn()}finally{for(const q of L)if(q.invis===MARKE)q.invis=0}}
 const b0=botIn;botIn=function(p){return fuer(p,()=>b0(p))};
 const w0=updWP;updWP=function(p,inp){return an()?fuer(p,()=>w0(p,inp)):w0(p,inp)};
 // Naechster Busch fuer einen Bot auf dem Rueckzug: nicht weiter als R und nicht naeher am Verfolger
 function schutz(p,tg,R=230){let b=null,bd=R;for(const q of liste()){if(LEBEN.weg(q))continue;const x=(q.x0+q.x1)/2,y=(q.y0+q.y1)/2,d=Math.hypot(x-p.x,(y-p.y)*1.25);if(d<bd&&!(tg&&Math.hypot(x-tg.x,(y-tg.y)*1.25)<d+30)){bd=d;b=[x,y]}}return b}
 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P&&Wv.P.some(p=>p&&p.hm))o.bm=Wv.P.map(p=>p&&p.hm|0);return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(an())Wv.P.forEach((p,i)=>{if(p)p.hm=d.bm?d.bm[i]:0})};
 // ---------------------------------------------------------- BILD
 const auge=()=>SPIEL.an('ffa')?(SHOWDOWN.ichW()||{slot:mySlot()}).slot:mySlot();   // wer zuschaut, sieht, was der andere sieht
 const weg=p=>!!(p&&p.hm>>auge()&1),halb=p=>!!(p&&p.hm&&!weg(p)&&platz(p.x,p.y)>=0);
 // Versteckte Gegner gibt es fuer dieses Bild nicht: weder Figur noch Balken, Name oder Punkt auf der Karte
 function ohne(fn){const L=[];if(an()&&Wv.phase==='fight')for(const p of Wv.P)if(p&&!p.gone&&weg(p)){p.gone=true;L.push(p)}try{return fn()}finally{for(const p of L)p.gone=false}}
 const d0=drawArena;drawArena=function(){const V=Wv;if(!an())return d0();if(A3D.on)return ohne(d0);
  const pk=V.pk,X=[];liste().forEach((b,i)=>{if(LEBEN.weg(b))return;const n=Math.max(2,Math.round((b.y1-b.y0)/15));for(let j=0;j<n;j++)X.push({k:'busch',x:(b.x0+b.x1)/2,y:b.y0+(j+.8)*(b.y1-b.y0)/n,b,i,j})});V.pk=pk.concat(X);try{ohne(d0)}finally{V.pk=pk}};
 // Eine Reihe Halme als vorgemaltes Bild. Drei Muster je Breite reichen
 let bw=-1,B={};function reihe(wd,w,m){if(bw!==wd){bw=wd;B={}}const k=w+'|'+m;if(B[k])return B[k];const s=2,c=document.createElement('canvas');c.width=(w+24)*s;c.height=46*s;const g=c.getContext('2d');g.scale(s,s);g.translate(12,42);const[D,M,L]=F[wd],r=KU.rng(31+m*7+w);
  for(const lage of[0,1])for(let x=-2;x<=w+2;x+=lage?9:7){const X=x+r()*4-2,h=(lage?21:27)+r()*8,n=r()*8-4,b=4.6+r()*1.6;KU.pg(g,[[X-b,0],[X-b*.7+n*.4,-h*.55],[X+n,-h],[X+b*.7+n*.4,-h*.5],[X+b,0]],lage?M:KU.lg(g,0,-h,0,0,[M,D]),'rgba(4,14,12,.55)',1);KU.pg(g,[[X-b*.2+n*.4,-h*.5],[X+n,-h],[X+b*.5+n*.4,-h*.46]],L)}
  return B[k]=c}
 const p0=drawPickup;drawPickup=function(k){if(k.k!=='busch')return p0(k);const b=k.b,w=Math.round(b.x1-b.x0),me=Wv.P[mySlot()],drin=me&&!me.down&&platz(me.x,me.y)===k.i,sw=Math.sin(tick*.03+k.i+k.j)*.8;ctx.save();if(drin)ctx.globalAlpha*=.5;ctx.drawImage(reihe(Wv.world|0,w,(k.i+k.j)%3),b.x0-12+sw,k.y-42,w+24,46);ctx.restore()};
 // ---------------------------------------------------------- GRAS BIEGT SICH (211)
 // Wer hindurchlaeuft, drueckt die Halme zur Seite und in Laufrichtung, danach federn sie zurueck. Dazu weht leichter Wind. Nur Bild.
 // DR: bis zu NW Druckstellen, W = [x,z,Druck] und V = [Richtung x,z] gehen an die Grafikkarte. Versteckte Gegner druecken nichts, sonst waeren sie verraten
 const NW=8,DR=[],uW={value:new Float32Array(NW*3)},uV={value:new Float32Array(NW*2)},uT={value:0};let dt0=-1,dV=null;
 function wiege(m){const f=m.onBeforeCompile;m.onBeforeCompile=q=>{f(q);q.uniforms.uW=uW;q.uniforms.uV=uV;q.uniforms.uT=uT;q.vertexShader='attribute float hh;uniform vec3 uW['+NW+'];uniform vec2 uV['+NW+'];uniform float uT;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{float t=clamp(hh/30.,0.,1.2);t*=t;vec2 o=vec2(sin(uT*.03+transformed.x*.045+transformed.z*.03),sin(uT*.023+transformed.z*.05))*1.5;float s=0.;
for(int i=0;i<${NW};i++){vec2 d=transformed.xz-uW[i].xy;float l=length(d),k=uW[i].z*(1.-smoothstep(5.,27.,l));o+=(d/max(l,1.)*11.+uV[i]*9.)*k;s=max(s,k);}
transformed.xz+=o*t;transformed.y-=s*t*hh*.42;}`)};m.customProgramCacheKey=()=>'gras';return m}
 function druck(me){const V=Wv;if(V!==dV){dV=V;DR.length=0;dt0=tick}const n=Math.min(6,Math.max(0,tick-dt0));dt0=tick;uT.value=tick;if(!n)return;
  V.P.forEach((p,i)=>{const d=DR[i]||(DR[i]={x:0,z:0,k:0,vx:0,vz:0}),da=p&&!p.gone&&!p.down&&!weg(p)&&!(p.flug>0)&&!(p.invis>0&&p!==me)&&platz(p.x,p.y)>=0;
   if(da){const x=p.x,z=p.y*1.25;if(d.k<.02){d.x=x;d.z=z;d.vx=d.vz=0}const f=1-Math.pow(.62,n),g=1-Math.pow(.8,n),c=v=>Math.max(-1,Math.min(1,v));d.vx+=(c((x-d.x)*.28)-d.vx)*g;d.vz+=(c((z-d.z)*.28)-d.vz)*g;d.x+=(x-d.x)*f;d.z+=(z-d.z)*f;d.k+=(1-d.k)*g}
   else if(d.k){d.k*=Math.pow(.9,n);if(d.k<.02)d.k=0}});
  const L=DR.filter(d=>d&&d.k>0);if(L.length>NW&&me){const x=me.x,z=me.y*1.25;L.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))}
  for(let i=0;i<NW;i++){const d=L[i];uW.value.set(d?[d.x,d.z,d.k]:[0,0,0],i*3);uV.value.set(d?[d.vx,d.vz]:[0,0],i*2)}}
 // Halm (Idee 236): dieselbe Form wie zwei prism() aus arena3d.js (unten 5,6 -> 4,4, oben Spitze), aber ohne den Deckel in der Mitte (liegt verdeckt im Halm)
 // und ohne die leeren Dreiecke an der Spitze (dort fallen zwei Ecken zusammen): 12 statt 24 Dreiecke, gleiches Bild
 function drei(B,a,b,c,ka,kb,kc,nx,ny,nz){for(const[v,k]of[[a,ka],[b,kb],[c,kc]]){B.p.push(v[0],v[1],v[2]);B.n.push(nx,ny,nz);B.c.push(k[0],k[1],k[2])}}
 function nrm(a,b,c){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]}
 function halm(B,h,rot,D,M,L){const ym=h*.55;for(let i=0;i<4;i++){const a0=rot+i/4*6.2832,a1=rot+(i+1)/4*6.2832,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
   const p=[c1*5.6,0,s1*5.6],q=[c0*5.6,0,s0*5.6],r=[c0*4.4,ym,s0*4.4],t=[c1*4.4,ym,s1*4.4],[nx,ny,nz]=nrm(p,q,r);drei(B,p,q,r,D,D,M,nx,ny,nz);drei(B,p,r,t,D,M,M,nx,ny,nz);
   const S=[0,h,0],[mx,my,mz]=nrm(t,r,S);drei(B,t,r,S,M,M,L,mx,my,mz)}}
 // 3D: Halme aus schraegen Prismen; steht der eigene Held darin, wird genau dieser Busch durchscheinend. K = Bauteile aus arena3d.js
 // 3 gegen 3 und Survival: alle Buesche sind EIN Netz (2 Zeichenaufrufe samt Schatten statt 2 je Busch). R.ganz zeichnet alle ausser dem, in dem man steht, R.eins genau diesen (dieselben Ecken, nur ein anderer Ausschnitt).
 // Grosse Karten (SHOWDOWN) behalten ein Netz je Busch: dort zaehlt, was gar nicht im Bild ist
 function netze(K,wd,q){const{T,mkB,prism,an:setz,mesh,colL,hg,hs,YS}=K,[D,M,L]=F[wd].map(colL),mat=o=>wiege(A3D.LOOK.stoff({satt:1.25,transparent:o<1,opacity:o,side:T.DoubleSide})),voll=mat(1),klar=mat(.42),R={voll,klar,L:[],probe:null,ganz:null,eins:null,B:[],k:''},gross=K3D.M.w>1000,GA=gross?null:mkB(),HA=[];   // voll deckend: nicht durchsichtig zeichnen (spart Mischen, die Grafikkarte kann Verdecktes auslassen)
  liste().forEach((b,i)=>{const G=GA||mkB(),von=G.p.length/3,st=q?13:17;let n=0;const HH=GA?HA:[];for(let z=b.y0*YS+6;z<b.y1*YS-2;z+=st)for(let x=b.x0+6;x<b.x1-2;x+=st){n++;const a0=G.p.length,X=x+(hs(n,i)-.5)*7,Z=z+(hs(i,n+50)-.5)*7,g=hg(X,Z/YS);
    for(let j=0;j<(q?5:3);j++){const Q=mkB(),h=19+hs(n*5+j,i+9)*13,a=hs(n+j*3,i+20)*6.28;halm(Q,h,a,D,M,L);setz(G,Q,X+Math.cos(a)*3,g,Z+Math.sin(a)*3,1,a,.12+j*.07)}for(let i=a0+1;i<G.p.length;i+=3)HH.push(Math.max(0,G.p[i]-g))}
   if(GA){R.B[i]=[von,G.p.length/3-von];return}const m=mesh(G,voll);if(m){m.geometry.setAttribute('hh',new T.Float32BufferAttribute(HH,1));m.receiveShadow=m.castShadow=q>0;m.renderOrder=.8;R.L.push([m,i])}});
  // klar hat einen eigenen Shader (durchsichtig): ein unsichtbarer Stellvertreter, damit er schon beim Laden entsteht (Probelauf in arena3d.js) und nicht beim ersten Betreten ruckelt
  if(R.L.length){const p=new T.Mesh(R.L[0][0].geometry,klar);p.visible=false;p.renderOrder=.8;R.probe=p}
  const m=GA&&mesh(GA,[voll]);if(m){const g=m.geometry,e=new T.BufferGeometry();g.setAttribute('hh',new T.Float32BufferAttribute(HA,1));A3D.idx(g,T);for(const k in g.attributes)e.setAttribute(k,g.attributes[k]);if(g.index)e.setIndex(g.index);e.setDrawRange(...R.B.find(b=>b&&b[1]));
   const o=new T.Mesh(e,klar);o.visible=false;o.frustumCulled=false;for(const x of[m,o]){x.receiveShadow=x.castShadow=q>0;x.renderOrder=.8}g.addGroup(0,GA.p.length/3,0);R.ganz=m;R.eins=o}
  return R}
 function licht(R,me){druck(me);const i=me&&!me.down?platz(me.x,me.y):-1;if(R.ganz){let k=i+'';const Q=liste();for(let n=0;n<Q.length;n++)if(LEBEN.weg(Q[n]))k+=','+n;if(k===R.k)return;R.k=k;const g=R.ganz.geometry;g.clearGroups();let a=0,z=0;for(let n=0;n<R.B.length;n++){const[v,c]=R.B[n];if(n===i||LEBEN.weg(Q[n])){if(z>a)g.addGroup(a,z-a,0);a=z=v+c}else z=v+c}if(z>a)g.addGroup(a,z-a,0);R.eins.visible=i>=0&&R.B[i][1]>0;if(i>=0)R.eins.geometry.setDrawRange(...R.B[i]);return}
  for(const[m,n]of R.L){m.visible=!LEBEN.weg(liste()[n]);const z=n===i?R.klar:R.voll;if(m.material!==z)m.material=z}}
 return{NAH,F,liste,platz,fuer,schutz,weg,halb,netze,licht,druckstellen:()=>DR}})();
