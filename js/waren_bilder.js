// Fallen Thrones - SURVIVAL: BILDER DER WAREN beim Haendler (Chat WAREN). Dunkle Kontur, zwei Farbstufen und Lichtkante wie die Figuren im Spiel.
// Jede Ware wird einmal gross auf eine eigene Flaeche gemalt und dann nur noch kopiert (Handy). Raum 64 x 64.
// HAENDLER.HK.karte(k,x,y,g,c) malt das Bild fuer die Leiste, HK.ikon das kleine Zeichen neben dem Lebensbalken (nur der Gegenstand).
// Vom Nutzer entschieden: I1a, Kachel mit Strahlen und kleinem Wirkungszeichen.
// =====================================================================================
const WBILD=(()=>{
 if(typeof HAENDLER==='undefined'||!HAENDLER||typeof Path2D==='undefined')return null;
 const PX=192,DK='#0b1018',TAU=Math.PI*2;let g=null;
 const P=d=>typeof d==='string'?new Path2D(d):d,kr=(x,y,r,q=r)=>{const p=new Path2D();p.ellipse(x,y,r,q,0,0,TAU);return p};
 // Eine Flaeche: Kontur, Schatten unten rechts, Licht oben links
 function F(d,c,o={}){const p=P(d),a=o.s??3,w=o.w??4.4;if(w){g.lineJoin=g.lineCap='round';g.strokeStyle=DK;g.lineWidth=w;g.stroke(p)}
  g.save();g.clip(p);g.fillStyle=shade(c,-.36);g.fillRect(-20,-20,104,104);g.translate(-a,-a);g.fillStyle=shade(c,.42);g.fill(p);g.clip(p);g.translate(a+(o.l??1.6),a+(o.l??1.6));g.fillStyle=c;g.fill(p);g.restore()}
 const f=(d,c,al=1)=>{g.save();g.globalAlpha*=al;g.fillStyle=c;g.fill(P(d));g.restore()},L=(d,c,w,al=1)=>{g.save();g.globalAlpha*=al;g.lineJoin=g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(P(d));g.restore()};
 const dreh=(w,h,x=32,y=32)=>{g.save();g.translate(x,y);g.rotate(w);g.translate(-x,-y);h();g.restore()},beide=h=>{h();g.save();g.translate(64,0);g.scale(-1,1);h();g.restore()};
 const stern=(x,y,r,q,n,v=0)=>{const p=new Path2D();for(let i=0;i<n*2;i++){const a=v+i*Math.PI/n,s=i%2?q:r;p.lineTo(x+Math.sin(a)*s,y-Math.cos(a)*s)}p.closePath();return p};
 const HERZ='M32 53 L10 31 Q3 20 12 13 Q24 7 32 20 Q40 7 52 13 Q61 20 54 31 Z',FL='M32 3 Q45 14 42 25 Q48 21 47 14 Q57 29 47 44 L17 44 Q7 29 17 15 Q18 22 22 25 Q19 13 32 3 Z',BL='M37 2 L20 28 L31 28 L25 50 L47 21 L35 21 L45 2 Z';
 const klein=(x,y,k,h)=>{g.save();g.translate(x,y);g.scale(k,k);g.translate(-32,-32);h();g.restore()};

 // ---------------------------------------------------------- GEGENSTAENDE
 const D={
  stiefel(){F('M21 14 L41 14 L40 33 Q41 38 48 40 Q57 43 57 51 L20 51 Z','#c07a3c');L('M42 24 L36 26 M41 31 L36 32','#ffe0a0',2.2);F('M18 49 L58 49 L58 56 L18 56 Z','#6a4022',{s:2});F('M18 8 L44 8 L44 17 L18 17 Z','#ffc83c',{s:2.4});
   F('M28 40 Q8 40 2 19 Q10 24 15 23 Q8 17 8 8 Q19 19 32 27 Z','#e8f8ff',{s:2.6});L('M26 35 Q16 33 10 26 M27 31 Q19 27 15 21','#7ab8e0',1.8)},
  flamme(){dreh(.62,()=>{F(FL,'#ff6a1c',{s:3.6});f('M32 14 Q41 23 38 31 Q43 29 42 25 Q47 34 41 43 L23 43 Q17 34 22 24 Q22 30 26 32 Q24 23 32 14 Z','#ffc232');F('M27.5 43 L27.5 13 L32 5 L36.5 13 L36.5 43 Z','#fff2cc',{w:3,s:2.4});L('M32 14 L32 39','#ffb040',1.8);F('M17 42 L47 42 L47 48 L17 48 Z','#ffc83c',{s:2});F('M28.5 48 L35.5 48 L35.5 57 L28.5 57 Z','#8a4a2a',{s:2});F(kr(32,59,4),'#ff4030',{s:1.6})})},
  frost(){F('M24 18 L32 1 L40 18 L32 26 Z','#d8f8ff',{s:3});F('M7 26 L4 10 L18 16 Z','#a8e8ff',{s:2});F('M57 26 L60 10 L46 16 Z','#a8e8ff',{s:2});F(HERZ,'#48b8f8',{s:4});f('M14 18 L25 14 L30 25 L18 31 Z','#ffffff',.85);f('M35 24 L46 15 L53 24 L42 32 Z','#b8f0ff',.9);f('M21 34 L31 28 L41 35 L32 49 Z','#8ae0ff',.9);L('M30 25 L31 28 L41 35 M18 31 L21 34 M42 32 L41 35','#ffffff',1.4,.9)},
  hammer(){dreh(.5,()=>{F('M28.5 28 L35.5 28 L35.5 61 L28.5 61 Z','#8a5530',{s:2});L('M29 46 L35 44 M29 51 L35 49 M29 56 L35 54','#ffc83c',1.8);F('M13 7 L51 7 L56 12 L56 26 L51 31 L13 31 L8 26 L8 12 Z','#8ea6c4',{s:4});F('M16 7 L22 7 L22 31 L16 31 Z','#ffc83c',{w:2.4,s:1.8});F('M42 7 L48 7 L48 31 L42 31 Z','#ffc83c',{w:2.4,s:1.8})});g.save();g.translate(3,4);F(BL,'#ffee3c',{s:2.6});g.restore()},
  spiegel(){F('M10 55 L10 27 Q10 6 29 6 Q48 6 48 27 L48 55 Q44 49 39 55 Q34 61 29 55 Q24 49 19 55 Q14 61 10 55 Z','#c4ecff',{s:4});f(kr(22,24,3.6,5),'#16304a');f(kr(36,24,3.6,5),'#16304a');f(kr(21,22,1.3),'#ffffff');f(kr(35,22,1.3),'#ffffff');f(kr(15.6,31,2.6,1.7),'#ff9ab8',.8);
   F('M31 32 Q40 33 45.5 28 Q51 33 60 32 L60 43 Q58 55 45.5 61 Q33 55 31 43 Z','#ffc83c',{s:2.4});F('M35.5 36.6 Q41 37 45.5 33.8 Q50 37 55.5 36.6 L55.5 43 Q54 51 45.5 56 Q37 51 35.5 43 Z','#2f78e0',{w:0,s:3});f(stern(45.5,44,6.4,2.6,4),'#ffffff')},
  trank(){F(kr(32,39,20),'#dff6ff',{s:4});F('M25 10 L39 10 L39 23 L25 23 Z','#dff6ff',{w:4,s:2.4});f('M26.6 18 L37.4 18 L37.4 25 L26.6 25 Z','#dff6ff');f('M14.4 35 Q23 30 32 35 Q41 40 49.6 35 A17.8 17.8 0 0 1 14.4 43 Z','#38dc6c');f('M14.4 36 Q23 31 32 36 Q41 41 49.6 36 L49.6 39 Q41 44 32 39 Q23 34 14.4 39 Z','#a8ffba');F('M23 2 L41 2 L39 11 L25 11 Z','#b8763c',{s:2});F('M22 19 L42 19 L42 24 L22 24 Z','#ffc83c',{w:3,s:1.6});
   klein(32,46,.42,()=>F(HERZ,'#ff3c54',{w:7,s:5}));f('M18 33 Q19 26 25 24 Q21 29 21 35 Z','#ffffff',.95)},
  gold(){F('M21 15 L15 4 L25 8 L32 2 L39 8 L49 4 L43 15 Z','#c8843e',{s:2.4});F('M23 17 Q6 30 6 45 Q6 59 31 59 Q56 59 56 45 Q56 30 41 17 Z','#c8843e',{s:4.4});F('M20 13 L44 13 L44 20 L20 20 Z','#e83c48',{s:2});F(kr(31,38,12.4),'#ffc83c',{w:3.4,s:2.6});L('M36 33 Q31 29.6 27.6 33 Q26 37 31 38 Q37 39 35 43 Q31 46.6 26 43 M31 29 L31 47','#8a5208',2.8);
   F(kr(12,55,7.4),'#ffd848',{s:2.2});F(kr(54,54,8.4),'#ffd848',{s:2.4});F(kr(43,58,6),'#ffd848',{s:2});L('M54 50 L54 58 M12 52 L12 58','#a86a10',2.4);f(stern(52,12,8,2,4),'#ffffff')},
  tier(){beide(()=>{F('M20 10 Q4 8 3 26 Q3 38 12 42 Q18 36 19 24 Z','#7e4826',{s:3})});F('M32 5 Q50 5 51 23 Q52 36 45 43 Q43 58 32 59 Q21 58 19 43 Q12 36 13 23 Q14 5 32 5 Z','#c47c44',{s:4});f('M32 8 Q36 18 35 30 L29 30 Q28 18 32 8 Z','#f8e2be');F('M32 29 Q43 29 45 41 Q43 54 32 54 Q21 54 19 41 Q21 29 32 29 Z','#f8e2be',{w:0,s:3});
   beide(()=>{f(kr(22,24,4.6,5.2),'#ffffff');f(kr(23,25,3,3.8),'#22120a');f(kr(22,23.4,1.2),'#ffffff');L('M17 16 L26 17','#5a3016',3)});F('M28 47 L36 47 L36 56 Q32 62 28 56 Z','#ff6a80',{w:3,s:1.6});F(kr(32,36,6.4,4.6),'#2a1a18',{w:0,s:1.6});L('M32 40 L32 45 M23 45 Q28 49 32 45 Q36 49 41 45','#3a1e12',2.4);f('M24 47 L28 47 L26 52 Z','#ffffff');f('M40 47 L36 47 L38 52 Z','#ffffff')},
  fackel(){F('M26.5 38 L37.5 38 L34.5 62 L29.5 62 Z','#8a5530',{s:2});L('M28 46 L36 44 M29 52 L35 50','#ffc83c',2);F(stern(32,20,20,12,10),'#ff9a20',{s:3});F(kr(32,20,11.6),'#ffe44a',{w:2.6,s:3});f(kr(28,16,3.6),'#ffffff',.95);F('M18 32 L46 32 L41 41 L23 41 Z','#ffc83c',{s:2.4})},
  trommel(){F('M10 28 L54 28 L50 54 Q32 64 14 54 Z','#d83c3c',{s:5});L('M11 32 L19 55 L27 36 L35 58 L42 36 L49 54 L53 32','#ffe0a0',2.4);F(kr(32,28,23,9),'#ffc83c',{s:2});F(kr(32,26.6,19.6,6.6),'#fff0cc',{w:2,s:2});F('M13 50 Q32 60 51 50 L50 55.6 Q32 65 14 55.6 Z','#ffc83c',{w:3,s:2});
   beide(()=>{F('M9 5 L13 2 L36 22 L33 25.6 Z','#a86a3a',{w:3.8,s:1.6})});beide(()=>F(kr(9,5,5.6),'#fff0cc',{s:2}))},
  feder(){dreh(.55,()=>{F('M32 0 Q53 13 49 33 L44 32 L47 41 L41 40 Q39 49 32 53 Q25 49 23 40 L17 41 L20 32 L15 33 Q11 13 32 0 Z','#ff5a20',{s:4});f('M32 9 Q44 19 41 33 L37 32 L38 40 Q35 45 32 47 Q29 45 26 40 L27 32 L23 33 Q20 19 32 9 Z','#ffb42c');f('M32 17 Q38 24 36 34 Q34 40 32 42 Q30 40 28 34 Q26 24 32 17 Z','#fff08a');F('M30.6 20 L33.4 20 L34.4 63 L29.6 63 Z','#fff6dc',{w:2.6,s:1.2})})},
  kelch(){F('M12 12 L52 12 Q52 35 37 40 L37 48 Q47 50 48 58 L16 58 Q17 50 27 48 L27 40 Q12 35 12 12 Z','#ffc83c',{s:4.4});F(kr(32,12.4,20,6.4),'#ffe08a',{s:1.6});F(kr(32,13,16.4,4.4),'#e0142c',{w:0,s:1.6});F('M14 14 L25 16 L25 29 Q23 33 21 29 L21 23 Q19 26 17 22 Z','#e0142c',{w:2.4,s:1.6});F(stern(36,28,7.6,5,4),'#ff3c54',{w:2.8,s:2});f(kr(34,26,1.7),'#ffffff');L('M29 44 L35 44','#a86a10',2.4);F('M54 30 Q60 39 54 43 Q48 39 54 30 Z','#e0142c',{w:3.4,s:1.6})}};

 // ---------------------------------------------------------- WIRKUNG: das kleine Zeichen unten rechts
 const Z={stiefel:()=>F('M14 12 L26 12 L42 32 L26 52 L14 52 L28 32 Z M34 12 L44 12 L60 32 L44 52 L34 52 L48 32 Z','#ffffff',{w:0,s:0}),flamme:()=>{f(FL,'#ff7a20');klein(32,34,.5,()=>f(FL,'#ffe04a'))},frost:()=>{for(let i=0;i<3;i++)dreh(i*Math.PI/3,()=>L('M32 6 L32 58 M24 12 L32 20 L40 12 M24 52 L32 44 L40 52','#ffffff',6))},
  hammer:()=>f(BL,'#ffee3c'),spiegel:()=>f('M10 10 Q24 12 32 4 Q40 12 54 10 L54 30 Q52 50 32 60 Q12 50 10 30 Z','#8ad0ff'),trank:()=>f('M23 8 L41 8 L41 23 L56 23 L56 41 L41 41 L41 56 L23 56 L23 41 L8 41 L8 23 L23 23 Z','#7dff9a'),
  gold:()=>L('M44 18 Q32 8 21 18 Q17 30 32 32 Q48 35 42 47 Q32 56 19 46 M32 4 L32 60','#ffe04a',8),tier:()=>{f(kr(32,43,15,13),'#ffd8a0');for(const[x,y]of[[11,29],[24,15],[40,15],[53,29]])f(kr(x,y,6.6,8),'#ffd8a0')},
  fackel:()=>f(stern(32,32,30,11,8),'#fff6a0'),trommel:()=>f('M32 4 L56 30 L42 30 L42 58 L22 58 L22 30 L8 30 Z','#ff9a7a'),feder:()=>f(HERZ,'#ff5a6a'),kelch:()=>dreh(.785,()=>f('M27 42 L27 10 L32 2 L37 10 L37 42 L48 42 L48 48 L37 48 L37 60 L27 60 L27 48 L16 48 L16 42 Z','#ffffff'))};

 // ---------------------------------------------------------- MALEN: Flaeche je Ware und Art einmal bauen
 const BI=new Map(),eck=(x,y,w,r)=>`M${x+r} ${y} L${x+w-r} ${y} Q${x+w} ${y} ${x+w} ${y+r} L${x+w} ${y+w-r} Q${x+w} ${y+w} ${x+w-r} ${y+w} L${x+r} ${y+w} Q${x} ${y+w} ${x} ${y+w-r} L${x} ${y+r} Q${x} ${y} ${x+r} ${y} Z`;
 function rahmen(c){const p=P(eck(2,2,60,12)),v=g.createRadialGradient(32,26,3,32,32,40);v.addColorStop(0,shade(c,-.1));v.addColorStop(.55,shade(c,-.5));v.addColorStop(1,shade(c,-.8));
  L(p,DK,4);f(p,v);g.save();g.clip(p);f(stern(32,30,60,9,9),shade(c,.2),.26);g.restore();L(p,'#7a5210',4);L(p,'#ffd466',2.2)}
 function bau(k,c,karte){const b=document.createElement('canvas');b.width=b.height=PX;const h=b.getContext('2d');if(!h)return null;g=h;g.scale(PX/64,PX/64);
  if(!karte)klein(32,32,.94,D[k]);else{rahmen(c);klein(29,29,.74,D[k]);L(kr(51.5,51.5,10.5),DK,3.6);f(kr(51.5,51.5,10.5),shade(c,-.72));L(kr(51.5,51.5,10.5),'#ffd466',1.6);klein(51.5,51.5,.235,Z[k])}
  g=null;return b}
 const bild=(k,c,karte)=>{const s=k+(karte?'K':'');if(!BI.has(s)){let b=null;try{b=bau(k,c,karte)}catch(e){console.error('WBILD',k,e)}BI.set(s,b)}return BI.get(s)};
 const da=k=>!!Z[k],mal=(b,x,y,q)=>{if(!b)return false;const a=ctx.imageSmoothingEnabled,l=ctx.imageSmoothingQuality;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,x-q/2,y-q/2,q,q);ctx.imageSmoothingEnabled=a;ctx.imageSmoothingQuality=l;return true};
 const farbe=k=>(HAENDLER.KAT.find(q=>q.k===k)||{}).c||'#ffd040',i0=HAENDLER.HK.ikon;
 HAENDLER.HK.karte=(k,x,y,q)=>da(k)&&mal(bild(k,farbe(k),true),x,y,q);
 HAENDLER.HK.ikon=(k,x,y,c,z=1)=>da(k)&&mal(bild(k,farbe(k),false),x,y,36*z)||!!(i0&&i0(k,x,y,c,z));
 return{da}})();
