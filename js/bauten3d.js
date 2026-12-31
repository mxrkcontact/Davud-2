// Fallen Thrones - SURVIVAL: 3D-Bild der Bauten (Chat BAUTEN, Runde 3 BAUPLATZ). Nur Bild, nie Spielregel. Liest Wv.bau (beim Gast aus dem Schnappschuss), den Geist beim Bauen (BAU.geist) und den Haendler (survival_handel.js).
// Haengt sich an KBILD (karten_bild.js) wie karten_tore.js: netze = Gruppe und Stoff je Aufbau, lebe = je Bild Bauten anlegen, stellen, drehen, einstuerzen lassen.
// Je Bau ein Koerper (fest) und ein Kopf (dreht sich zum Ziel: Armbrust, Moerserrohr), beide mit Kontur im Comic-Stil der Karte (LOOK.stoff, LOOK.kontur). Keine Knochen.
// Formen werden je Art, Stufe, Weg und Besitzerfarbe einmal gebaut und von allen Bauten geteilt. Budget ohne Weg: Turm hoechstens 600 Dreiecke, Kaserne 900; mit Weg 900 und 1300.
// Turm-Upgrades (Runde 4): b.w1 und b.w2 geben jeder Stufe eine eigene Form (Abschnitt WEGE). Stil umschalten: ?b1=a (Anbauten) oder b (Zeichen und Farbe), gemerkt in davud_bauform, im Spiel BAU3D.stil('b').
// Look (Wahl des Nutzers B4): Turm und Moerser aus Stein und Bronze mit blauen Daechern (B4a), die Kaserne ist die Holz-Zeltkaserne mit Palisade (B4b).
// Geist: dieselbe Form halb durchsichtig in Gruen (Platz geht) oder Rot, dazu ein Ring am Boden und ein schwacher Durchblick (scheint durch Held und Mauern). Nur beim eigenen Spieler.
// Stufe 4: eigene Formen in bauten3d_stufe4.js, angemeldet in VIER (Turm und Moerser hoechstens 1500 Dreiecke, Kaserne 1900).
// Stufen: 2 groesser mit Fahne in der Spielerfarbe, 3 noch groesser mit Dach und goldener Spitze.
// =====================================================================================
const BAU3D=(()=>{
 const an=()=>typeof BAU!=='undefined'&&!!(Wv&&Wv.srv&&K3D.M);
 const GR=[1,1.12,1.25],GP=GR.map(g=>[g,g]),VIER={},GROB={};   // GR Groesse je Stufe (auch Menue und Lexikon), GP dasselbe als [Breite, Hoehe], Stufe 4: STUFE4.MASS. VIER[Bauart](w1,w2,fc) baut die Form der Stufe 4, GROB[Name](B) ihre grobe Form fuer den Schatten
 // ---------------------------------------------------------- BAUTEILE (lokal: Fuss in 0, y nach oben, Blick des Kopfes nach +x)
 let K=null;const C=h=>K.colL(h);
 const kast=(B,x0,x1,y0,y1,z0,z1,c,d)=>K.box(B,x0,x1,y0,y1,z0,z1,c,d||K.mul(c,.78),d||K.mul(c,.7));
 const saeule=(B,x,z,y0,y1,r0,r1,n,c,d,cap)=>K.prism(B,x,z,y0,y1,r0,r1,n,d||K.mul(c,.75),c,Math.PI/n,cap||c);
 // gedreht anhaengen: Teil S um rz (in x-y) und ry (um y) gedreht an Stelle x,y,z
 const dreh=(B,f,x,y,z,ry,rz)=>{const S=K.mkB(),n=B.p.length/3;f(S);K.an(B,S,x,y,z,1,ry||0,rz||0);if(S.L)B.L=(B.L||[]).concat(S.L.map(([a,b,v])=>[a+n,b+n,v]))};
 // zweiseitige Flaeche (Fahne, Tuch)
 const tuch=(B,a,b,c,d,f)=>{K.quad(B,a,b,c,d,f);K.quad(B,d,c,b,a,K.mul(f,.85))};
 // Fahne schraeg (45 Grad), damit man sie aus jeder Kamerarichtung sieht; Tuch heller als die Spielerfarbe, weil das Nachtlicht sie sonst schluckt
 function fahne(B,x,y0,y1,z,fc,lv){kast(B,x-.7,x+.7,y0,y1,z-.7,z+.7,C('#5a3a1e'));const w=Math.sin(lv)*1.2,f=K.mul(K.mixc(fc,[1,1,1],.15),1.45),d=.72;
  tuch(B,[x+.5,y1-1,z+.5],[x+10*d,y1-2+w,z+10*d],[x+10*d,y1-9+w,z+10*d],[x+.5,y1-9,z+.5],f);
  if(lv>2)saeule(B,x,z,y1,y1+5,1.4,0,5,C('#ffd040'),C('#c89020'))}
 function spitze(B,x,y,z,h){saeule(B,x,z,y,y+2,2.4,2.4,6,C('#ffd040'),C('#c89020'));saeule(B,x,z,y+2,y+h,2.2,0,6,C('#ffe880'),C('#d8a020'))}
 // ---------------------------------------------------------- BOGENTURM
 function turm(lv,fc,op={}){const B=K.mkB(),H=K.mkB();
  {const st=C('#a8b0ba'),sd=C('#737c88'),ba=C('#3f6f94'),ho=C('#8a5a32'),hd=C('#5a3a1e'),da=C(op.dach||'#2f86a8');
   saeule(B,0,0,0,24,11,9.6,8,st,sd);saeule(B,0,0,24,27,10.7,10.7,8,K.mul(fc,1.2));saeule(B,0,0,27,30,12.8,12.8,8,ho,hd);
   kast(B,-3,3,0,9,9.4,10.4,C('#2a1c12'));kast(B,-1,1,13,19,9.6,10.6,C('#1c1410'));
   for(let i=0;i<8;i++){const a=i/8*6.2832+.39,x=Math.cos(a)*11.4,z=Math.sin(a)*11.4;if(i%2)kast(B,x-1.8,x+1.8,30,34,z-1.8,z+1.8,st,sd)}
   if(lv>1)(op.fa||fahne)(B,-10,30,50,-3,fc,lv);
   if(lv>2){for(const[x,z]of[[8,8],[-8,8],[8,-8],[-8,-8]])kast(B,x-.8,x+.8,30,44,z-.8,z+.8,hd);saeule(B,0,0,44,56,15,0,8,da,K.mul(da,.7));spitze(B,0,56,0,9)}
   // Kopf: Drehteller und Armbrust (op.kopf 0: ohne, Stil b setzt dann einen eigenen)
   if(op.kopf===0)return{B,H,hy:30};saeule(H,0,0,0,2.4,5,5,6,hd);kast(H,-4,10,2.4,4.6,-1.2,1.2,ho,hd);kast(H,7,8.6,3,4.4,-7.5,7.5,C('#6a4a2a'));kast(H,8.6,9.2,3.4,4,-7,-6,C('#e8e0d0'));kast(H,8.6,9.2,3.4,4,6,7,C('#e8e0d0'));
   kast(H,6,13,3.8,4.4,-.35,.35,C('#d8e4ee'));kast(H,-4.5,-2.5,0,6,-2,2,C('#3a4450'))}
  return{B,H,hy:30}}
 // ---------------------------------------------------------- MOERSER
 function moerser(lv,fc,op={}){const B=K.mkB(),H=K.mkB(),ei=C('#4a4e5a'),br=C('#c8902c'),go=C(op.ring||'#ffd040');
  const rohr=(S,g)=>{saeule(S,0,0,0,14,5,5.8,8,ei,K.mul(ei,.7));saeule(S,0,0,12.5,15.5,6.6,6.6,8,g?go:br,null,C('#14161c'));saeule(S,0,0,4,6,6.2,6.2,8,g?go:br)};
  {const st=C('#a8b0ba'),sd=C('#737c88');
   saeule(B,0,0,0,9,13.5,12.4,10,st,sd);saeule(B,0,0,9,11,13.1,13.1,10,K.mul(fc,1.2));if(lv>1)for(let i=0;i<5;i++){const a=i/5*6.2832,x=Math.cos(a)*13.2,z=Math.sin(a)*13.2;kast(B,x-1,x+1,3,7,z-1,z+1,br)}
   if(lv>1)(op.fa||fahne)(B,-12,11,30,-5,fc,lv);if(lv>2)spitze(B,10,11,-8,10);
   kast(H,-5,5,0,3,-5,5,C('#5a3a1e'));kast(H,-5.5,-4.5,0,8,-5.5,5.5,ei);kast(H,4.5,5.5,0,8,-5.5,5.5,ei);if(op.doppel)for(const z of[5,-5])dreh(H,S=>rohr(S,1),0,4,z,0,-.8);else dreh(H,S=>rohr(S,lv>2||!!op.ring),0,4,0,0,-.8)}
  return{B,H,hy:11}}
 // ---------------------------------------------------------- KASERNE
 function kaserne(lv,fc,op={}){const B=K.mkB();
  {const ho=C('#a06e3c'),hd=C('#6a4422'),zt=op.dach?K.mixc(C('#e8d8b0'),C(op.dach),.55):C('#e8d8b0'),zd=op.dach?K.mul(zt,.68):C('#b8a478');
   for(let i=0;i<14;i++){const a=i/14*6.2832+.22;if(Math.abs(a-1.57)<.42)continue;const x=Math.cos(a)*16,z=Math.sin(a)*14;saeule(B,x,z,0,10+(i%2)*2,1.5,1.5,4,ho,hd);saeule(B,x,z,10+(i%2)*2,13+(i%2)*2,1.5,0,4,hd,hd)}
   saeule(B,0,-1,0,6,11,10,6,zt,zd);saeule(B,0,-1,6,24,10,0,6,zt,zd);for(let i=0;i<6;i++){const a=i/6*6.2832+Math.PI/6;kast(B,Math.cos(a)*10-.4,Math.cos(a)*10+.4,0,7,Math.sin(a)*10-1-.4,Math.sin(a)*10-1+.4,fc)}
   kast(B,-3,3,0,7,8.4,9.2,C('#3a2a1a'));saeule(B,0,-1,24,27,1,1,4,hd);(op.fa||fahne)(B,0,26,38,-1,fc,Math.max(2,lv));
   if(lv>1){saeule(B,-12,-8,0,4,6,5.6,6,zt,zd);saeule(B,-12,-8,4,15,5.6,0,6,zt,zd)}
   if(lv>2){saeule(B,12,-8,0,4,6,5.6,6,zt,zd);saeule(B,12,-8,4,15,5.6,0,6,zt,zd);spitze(B,0,38,-1,10)}}
  return{B,H:null,hy:0}}
 // ========================================================== WEGE (Turm-Upgrades): eigene Form je Weg. Felder b.w1 (Stufe 2) und b.w2 (Stufe 3), Schluessel wie SUPG.WK. Fehlen sie, gilt die Form oben unveraendert
 // Zwei Stile: B1a Anbauten (jeder Weg eigene Bauteile), B1b Zeichen und Farbe (Grundform, dazu Standarte mit Zeichen, Dach, Band und Leuchten in der Farbe des Wegs). Budget: Turm und Moerser 900 Dreiecke, Kaserne 1300
 // Eine Form liefert B Koerper, H Kopf, F und G = Teile ohne Kontur am Koerper und am Kopf (Flammen, Zeichen). gl: 0 beleuchtet, 0 bis 1 hellt auf, ab 1 leuchtet und pulsiert, ab 3 Flamme (Nachkomma = Hoehe, flackert im Shader)
 const WF={schnell:'#ffd23a',schwer:'#93a0b4',salve:'#ffb02e',eis:'#7fdcff',gift:'#6ee04a',sturm:'#b9a4ff',feuer:'#ff9a3a',flamme:'#ff5a1e',doppel:'#e8b048',splitter:'#ccd4e0',frost:'#8fe6ff',inferno:'#ff3010',ritter:'#dfe8f4',schuetze:'#5cc864',tank:'#d08038'};
 const TRA=['ritter','schuetze','tank'],W2={arrow:['schnell','schwer'],mortar:['feuer','flamme'],spawn:TRA},W3={schnell:['salve','eis'],schwer:['gift','sturm'],feuer:['doppel','splitter'],flamme:['frost','inferno'],ritter:TRA,schuetze:TRA,tank:TRA};
 let stil='a';try{const u=new URLSearchParams(location.search).get('b1');if(u==='a'||u==='b')store.set('davud_bauform',u);const s=store.get('davud_bauform');if(s==='a'||s==='b')stil=s}catch(e){}
 const TAU=6.28318,um=(n,f,a0=0)=>{for(let i=0;i<n;i++){const a=a0+i/n*TAU;f(a,Math.cos(a),Math.sin(a),i)}};
 // Drehkoerper ohne Deckel: P=[[y,r],...], C = Farbe je Ring. r=0 ist eine Spitze
 function rund(B,x,z,P,n,C,rot=0){for(let j=0;j<P.length-1;j++){const[y0,r0]=P[j],[y1,r1]=P[j+1],c=C[j]||C[C.length-1],d=C[j+1]||C[C.length-1];for(let i=0;i<n;i++){const a=rot+i/n*TAU,b=rot+(i+1)/n*TAU,p=(w,y,r)=>[x+Math.cos(w)*r,y,z+Math.sin(w)*r];
   if(r0<=0)K.quad(B,p(b,y0,0),p(a,y1,r1),p(b,y1,r1),p(b,y1,r1),c,d,d,d);else if(r1<=0)K.quad(B,p(b,y0,r0),p(a,y0,r0),p(a,y1,0),p(a,y1,0),c,c,d,d);else K.quad(B,p(b,y0,r0),p(a,y0,r0),p(a,y1,r1),p(b,y1,r1),c,c,d,d)}}}
 const kugel=(B,x,y,z,r,c,n=6)=>rund(B,x,z,[[y-r,0],[y-r*.5,r*.87],[y+r*.5,r*.87],[y+r,0]],n,[K.mul(c,.6),K.mul(c,.8),c,K.mul(c,1.25)]);
 // gl fuer alles, was f baut: Zahl oder Funktion der Hoehe
 const leucht=(B,v,f)=>{const a=B.p.length/3;f(B);(B.L||(B.L=[])).push([a,B.p.length/3,v])};
 // Flamme: gelber Fuss, rote Spitze, flackert
 const flamme=(F,x,y,z,h,r,c)=>{const[u,m,t]=(c||['#fff2a0','#ffa52a','#ff4a14']).map(C);leucht(F,p=>3+.9*Math.max(0,Math.min(1,(p-y)/h)),()=>rund(F,x,z,[[y,r*.65],[y+h*.3,r],[y+h*.62,r*.55],[y+h,0]],5,[u,u,m,t],x))};
 const EISF=['#e8fbff','#7fdcff','#2a8ad8'];
 // Kristall: Doppelspitze, Facetten hell und dunkel, leuchtet schwach
 const kristall=(B,x,y,z,h,r,ry=0,rz=0,c='#8fe0ff')=>{const a=C(c),l=K.mixc(a,[1,1,1],.6),d=K.mul(a,.55);leucht(B,1,()=>dreh(B,S=>{for(let i=0;i<4;i++){const u=i/4*TAU,v=(i+1)/4*TAU,p=(w,y,q)=>[Math.cos(w)*q,y,Math.sin(w)*q],f=i%2?a:l,g=i%2?d:a;K.quad(S,p(v,0,r*.6),p(u,0,r*.6),p(u,h*.4,r),p(v,h*.4,r),g,g,f,f);K.quad(S,p(v,h*.4,r),p(u,h*.4,r),[0,h,0],[0,h,0],f,f,l,l)}},x,y,z,ry,rz))};
 // Stachel entlang +x, gedreht um ry (Himmelsrichtung) und rz (hoch)
 const stachel=(B,x,y,z,l,r,ry,rz,c,n=4)=>dreh(B,S=>rund(S,0,0,[[0,r],[l,0]],n,[K.mul(c,.7),K.mul(c,1.3)]),x,y,z,ry,rz-Math.PI/2);
 const nagelring=(B,y,r,n,s,c)=>um(n,(a,x,z)=>kast(B,x*r-s,x*r+s,y-s,y+s,z*r-s,z*r+s,c),.2);
 // ---------------------------------------------------------- ZEICHEN: Vielecke in -1..1, stehen auf Bannern
 const bar=(a,b,c,d,w)=>{const l=Math.hypot(c-a,d-b)||1,x=-(d-b)/l*w/2,y=(c-a)/l*w/2;return[[a+x,b+y],[a-x,b-y],[c-x,d-y],[c+x,d+y]]},tri=(...p)=>[p[0],p[1],p[2],p[2]],schb=(x,y,r,n=8)=>{const L=[];for(let i=0;i<n;i+=2){const p=j=>[x+Math.cos(j/n*TAU)*r,y+Math.sin(j/n*TAU)*r];L.push([[x,y],p(i),p(i+1),p(i+2)])}return L};
 const flm=(x,y,s)=>[[[x,y+s],[x-s*.55,y-s*.25],[x,y-s*.9],[x+s*.5,y-s*.3]],tri([x-s*.55,y-s*.2],[x-s*.5,y+s*.45],[x-s*.1,y-s*.1])];
 const stern=(r,q,n)=>{const L=[];for(let i=0;i<n;i++){const a=i/n*TAU+.39,p=(w,s)=>[Math.cos(w)*s,Math.sin(w)*s];L.push([[0,0],p(a-.4,q),p(a,r),p(a+.4,q)])}return L};
 const flocke=()=>[0,1,2].flatMap(i=>{const a=i*TAU/6+.52,x=Math.cos(a),y=Math.sin(a);return[bar(-x*.95,-y*.95,x*.95,y*.95,.2),bar(x*.55,y*.55,x*.62-y*.35,y*.62+x*.35,.15),bar(-x*.55,-y*.55,-x*.62+y*.35,-y*.62-x*.35,.15)]});
 const Z={schnell:()=>[-.55,.25].flatMap(x=>[bar(x-.2,.75,x+.4,0,.3),bar(x+.4,0,x-.2,-.75,.3)]),schwer:()=>[bar(0,-.9,0,.3,.34),tri([-.62,.1],[.62,.1],[0,.95]),bar(-.4,-.85,.4,-.85,.22)],salve:()=>[-.62,0,.62].flatMap(x=>[bar(x*.35,-.85,x,.5,.2),tri([x-.26,.38],[x+.26,.38],[x*1.18,.95])]),
  eis:flocke,frost:flocke,gift:()=>[...schb(0,-.3,.6),tri([-.5,-.05],[.5,-.05],[0,.95])],sturm:()=>[tri([.35,.95],[-.6,-.12],[.2,-.02]),tri([-.35,-.95],[.6,.12],[-.2,.02])],feuer:()=>[-.75,-.05].flatMap(y=>[bar(-.65,y,0,y+.55,.3),bar(0,y+.55,.65,y,.3)]),flamme:()=>flm(0,0,.95),inferno:()=>[...flm(0,.1,.9),...flm(-.6,-.35,.6),...flm(.62,-.35,.6)],
  doppel:()=>[...schb(-.48,0,.42),...schb(.48,0,.42)],splitter:()=>stern(1,.36,8),ritter:()=>[bar(0,-.2,0,.7,.3),tri([-.15,.7],[.15,.7],[0,1]),bar(-.5,-.25,.5,-.25,.22),bar(0,-.3,0,-.9,.2)],schuetze:()=>[...schb(0,0,.95,10)],tank:()=>[[[-.7,.8],[.7,.8],[.7,-.1],[-.7,-.1]],[[-.7,-.1],[.7,-.1],[.1,-.95],[-.1,-.95]]]};
 // Zeichen k auf eine senkrechte Flaeche: Mitte m, Richtung d (x,z), Groesse s; beide Seiten
 function zeichen(F,k,m,d,s,c){const l=Math.hypot(d[0],d[1])||1,ux=d[0]/l,uz=d[1]/l,nx=-uz,nz=ux;const leg=(L,c,o)=>{for(let P of L){let a=0;for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4];a+=p[0]*q[1]-q[0]*p[1]}if(a<0)P=P.slice().reverse();for(const g of[1,-1]){const p=P.map(([u,v])=>[m[0]+ux*u*s+nx*g*o,m[1]+v*s,m[2]+uz*u*s+nz*g*o]);if(g<0)p.reverse();K.quad(F,...p,c)}}};
  leucht(F,.9,()=>{leg(Z[k](),c,.35);if(k==='schuetze'){leg(schb(0,0,.62,10),C('#e03028'),.5);leg(schb(0,0,.28,6),C('#ffe060'),.65)}if(k==='tank')leg([bar(0,-.7,0,.65,.2),bar(-.5,.25,.5,.25,.2)],C('#7a3c10'),.5)})}
 // Tuch in drei Lagen (dunkler Saum, Farbe vorn und hinten), L = Vielecke aus p(u,v). Liegt in F: die Kontur-Huelle deckt duenne Tuecher sonst halb zu
 function lagen(F,x,z,ux,uz,L,S,c){const nx=-uz,nz=ux,leg=(P,c,o)=>{for(const q of P)for(const g of[1,-1]){const v=q.map(([u,y])=>[x+ux*u+nx*g*o,y,z+uz*u+nz*g*o]);if(g<0)v.reverse();K.quad(F,...v,c)}};leg(S,C('#0b0d18'),.02);leucht(F,.66,()=>leg(L,c,.22))}
 // Standarte: Mast, Tuch b mal h mit Zeichen und Schwalbenschwanz, ri = Richtung des Tuchs
 function standarte(B,F,x,y,z,hm,b,h,c,k,zc,ri=[1,1]){const l=Math.hypot(...ri),ux=ri[0]/l,uz=ri[1]/l,y1=y+hm-1.5,y0=y1-h,m=y0+h*.22,q=.9,V=e=>[[[.5-e,m-e],[b+.5+e,m-e],[b+.5+e,y1+e],[.5-e,y1+e]],[[.5-e,y0-e*1.6],[b*.5+.5,m-e],[b*.5+.5,m],[.5-e,m]],[[b*.5+.5,m-e],[b+.5+e,y0-e*1.6],[b+.5+e,m],[b*.5+.5,m]]];
  kast(B,x-.7,x+.7,y,y+hm,z-.7,z+.7,C('#8a5a32'));kugel(B,x,y+hm+1,z,1.7,C('#ffd040'),5);lagen(F,x,z,ux,uz,V(0),V(q),c);zeichen(F,k,[x+ux*(b*.5+.5),y1-h*.4,z+uz*(b*.5+.5)],[ux,uz],Math.min(b,h*.8)*.42,zc||C('#ffffff'))}
 // Fahne des Spielers an Bauten mit Weg: wie fahne(), aber heller und ohne verdeckte Ecke
 function wimpel(B,F,x,y0,y1,z,fc,sp,ri=[1,1]){const l=Math.hypot(...ri),c=K.mixc(fc,[1,1,1],.12),t=y1-1,V=e=>[[[.5-e,t-8-e],[7+e,t-6.6-e],[7+e,t-1+e],[.5-e,t+e]],[[7,t-6.6-e],[11+e*2,t-4-e*.3],[11+e*2,t-4+e*.3],[7,t-1+e]]];kast(B,x-.7,x+.7,y0,y1,z-.7,z+.7,C('#8a5a32'));lagen(F,x,z,ri[0]/l,ri[1]/l,V(0),V(.8),c);if(sp)saeule(B,x,z,y1,y1+5,1.5,0,5,C('#ffd040'),C('#c89020'));else kugel(B,x,y1+.6,z,1.2,C('#ffd040'),5)}
 // Leuchtendes Band um einen Turm oder Sockel
 const band=(B,y,h,r,n,c)=>leucht(B,1.1,()=>rund(B,0,0,[[y,r],[y+h,r]],n,[c],Math.PI/n));
 // ---------------------------------------------------------- KOEPFE: Armbrust, Ballista, Rohr
 // o: z Versatz, y Hoehe, l Laenge vorn, w halbe Bogenbreite, d Dicke, ho Holz, bo Bogen, sp Spitze, gl Spitze leuchtet
 function armbrust(H,o){const{z=0,y=2.4,l=10,w=7.5,d=1.2,ry=0,bl=l+3}=o,ho=C(o.ho||'#8a5a32'),hd=K.mul(ho,.62),bo=C(o.bo||'#6a4a2a'),sp=C(o.sp||'#d8e4ee'),S=K.mkB();kast(S,-5,l,y,y+d*1.8,-d,d,ho,hd);
  for(const s of[1,-1]){dreh(S,Q=>kast(Q,-d*.75,d*.75,0,d*1.3,s>0?0:-w,s>0?w:0,bo),l-1.6,y+d*.5,0,s*.32,0);const ex=l-1.6-Math.sin(.32)*w,ez=s*w*Math.cos(.32);dreh(S,Q=>kast(Q,0,Math.hypot(ex+3,ez),-.2,.2,-.2,.2,C('#f0e8d8')),-3,y+d*2.2,0,-Math.atan2(ez,ex+3),0)}
  kast(S,-3,bl,y+d*1.9,y+d*1.9+d*.8,-d*.4,d*.4,o.sf?C(o.sf):C('#c8a060'));if(o.fe)for(const s of[1,-1])kast(S,-4.5,-1.5,y+d*1.8,y+d*3,s*d*.3-.15,s*d*.3+.15,C(o.fe));
  const spt=()=>stachel(S,bl-.5,y+d*2.3,0,o.sl||4,d*1.35,0,0,sp);const a=H.p.length/3;spt();K.an(H,S,0,0,z,1,ry,0);if(o.gl){const n=H.p.length/3;(H.L||(H.L=[])).push([n-24,n,1])}}
 const teller=(H,r,h,c)=>saeule(H,0,0,0,h,r,r,8,c);
 // ---------------------------------------------------------- BOGENTURM, Stil a: jeder Weg hat einen eigenen Baukoerper und eine eigene Waffe
 // Balken von p nach q; Viereck, das von m weg zeigt; Keil entlang x mit [oben, unten, halbe Breite] an beiden Enden; Schlauch entlang der Punkte P mit Dicke R; Rad mit Achse z
 const balken=(B,p,q,d,c,e)=>{const x=q[0]-p[0],y=q[1]-p[1],z=q[2]-p[2],h=Math.hypot(x,z);dreh(B,S=>kast(S,0,Math.hypot(h,y),-d,d,-d,d,c,e),p[0],p[1],p[2],-Math.atan2(z,x),Math.atan2(y,h))};
 const aus=(B,m,a,b,c,d,f,g=f)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],k=[0,1,2].reduce((s,i)=>s+n[i]*((a[i]+b[i]+c[i]+d[i])/4-m[i]),0);if(k>=0)K.quad(B,a,b,c,d,f,f,g,g);else K.quad(B,b,a,d,c,f,f,g,g)};
 const keil=(B,x0,x1,[o0,u0,b0],[o1,u1,b1],c)=>{const m=[(x0+x1)/2,(o0+u0+o1+u1)/4,0],a=[x0,o0,-b0],b=[x0,o0,b0],d=[x0,u0,-b0],e=[x0,u0,b0],f=[x1,o1,-b1],g=[x1,o1,b1],h=[x1,u1,-b1],i=[x1,u1,b1],k=K.mul(c,.75);aus(B,m,a,b,g,f,K.mul(c,1.15));aus(B,m,d,e,i,h,k);aus(B,m,b,e,i,g,c);aus(B,m,a,d,h,f,c);aus(B,m,a,b,e,d,k);aus(B,m,f,g,i,h,k)};
 const schlauch=(B,P,R,n,col)=>{const ri=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];let s=[-t[2],0,t[0]],l=Math.hypot(s[0],s[2]);s=l<.01?[0,0,1]:[s[0]/l,0,s[2]/l];const o=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],q=Math.hypot(...o)||1;return Array.from({length:n},(_,j)=>{const w=j/n*TAU+.3,c=Math.cos(w)*R[i],d=Math.sin(w)*R[i]/q;return[p[0]+s[0]*c+o[0]*d,p[1]+o[1]*d,p[2]+s[2]*c+o[2]*d]})});
  for(let i=0;i<P.length-1;i++){const m=[0,1,2].map(k=>(P[i][k]+P[i+1][k])/2);for(let j=0;j<n;j++){const u=(j+1)%n;aus(B,m,ri[i][j],ri[i][u],ri[i+1][u],ri[i+1][j],col(i,j))}}};
 const rad=(B,x,y,z,r,c,d)=>dreh(B,S=>{saeule(S,0,0,-.8,.8,r,r,8,c,K.mul(c,.6));saeule(S,0,0,-1.2,1.2,r*.68,r*.68,8,d);saeule(S,0,0,-1.7,1.7,r*.25,r*.25,5,c)},x,y,z,Math.PI/2,Math.PI/2);
 // Zickzack-Blitz von p nach q, w = Ausschlag, d = Dicke
 const blitz=(B,p,q,w,d,c,n=4)=>{let a=p;for(let i=1;i<=n;i++){const u=i/n,s=i===n?0:(i%2?w:-w),l=Math.hypot(q[0]-p[0],q[2]-p[2])||1,b=[p[0]+(q[0]-p[0])*u-(q[2]-p[2])/l*s,p[1]+(q[1]-p[1])*u+(l>8?s:0),p[2]+(q[2]-p[2])*u+(q[0]-p[0])/l*s];balken(B,a,b,d*(1-.5*u),c,c);a=b}};
 // Holzgeruest der leichten Tuerme (SCHNELL, SALVE)
 function geruest(B,fc,g){const ho=C('#b0783e'),hd=C('#7a4e28'),st=C('#a8b0ba'),k=(x,z,y)=>{const r=13-y*.19;return[x*r,y,z*r]},E=[[1,1],[-1,1],[-1,-1],[1,-1]];
  E.forEach(([x,z],i)=>{const[u,v]=E[(i+1)%4];kast(B,x*13-3,x*13+3,0,4,z*13-3,z*13+3,st);balken(B,k(x,z,1),k(x,z,28),1.7,ho,hd);balken(B,k(x,z,15),k(u,v,15),1,hd);balken(B,k(x,z,3),k(u,v,15),.8,ho,hd);balken(B,k(u,v,16),k(x,z,27),.8,ho,hd)});
  saeule(B,0,0,27,30,13.4,14.4,8,ho,hd,C('#c48a4c'));rund(B,0,0,[[25,13],[27.4,14.9]],8,[fc,K.mul(fc,1.25)],Math.PI/8);rund(B,0,0,[[28,14.8],[30.4,15]],8,[g],Math.PI/8)}
 // Quadratische Bastion der schweren Tuerme (SCHWER, GIFT)
 function bastion(B,fc,st,sd,ei,h){leucht(B,.3,()=>bast(B,fc,st,sd,ei,h))}
 function bast(B,fc,st,sd,ei,h){const r=1.414;saeule(B,0,0,0,h-5,14.6*r,11.6*r,4,st,sd);saeule(B,0,0,h-5,h-2.4,12.4*r,12.4*r,4,fc,K.mul(fc,.8));saeule(B,0,0,h-2.4,h,13.6*r,13.6*r,4,ei,K.mul(ei,.7),C('#5a5048'));
  for(const x of[-1,0,1])for(const z of[-1,0,1])if(x||z)kast(B,x*11.6-(x&&z?2.6:2),x*11.6+(x&&z?2.6:2),h,h+(x&&z?6:3.6),z*11.6-(x&&z?2.6:2),z*11.6+(x&&z?2.6:2),st,sd)}
 function turmA(lv,w1,w2,fc){const B=K.mkB(),H=K.mkB(),F=K.mkB(),G=K.mkB(),ei=C('#5c6880'),go=C('#ffd040'),hd=C('#5a3a1e'),st=C('#a8b0ba'),sd=C('#737c88');let hy=30;
  // SCHNELL: schlankes Holzgeruest, Repetier-Armbrust mit zwei Boegen, hohem Pfeilmagazin und Kurbelraedern
  if(w1==='schnell'&&!w2){const ge=C('#ffd23a');geruest(B,fc,go);for(const[x,z]of[[-11,-6],[-11,6],[6,11]]){saeule(B,x,z,30,36,2,2.6,5,C('#8a4a2a'));leucht(B,.8,()=>{for(const[u,v]of[[.9,.7],[-.9,.6],[0,-1]])kast(B,x+u-.6,x+u+.6,36,41,z+v-.6,z+v+.6,ge)})}
   wimpel(B,F,-3,26,50,-13.4,fc,0,[.5,-1]);teller(H,6.4,2.4,hd);kast(H,-3,3,2,5,-3.4,3.4,C('#8a5a32'));armbrust(H,{y:5,l:13,w:10,d:1.3,bo:'#d8a030',sp:'#ffe27a',sl:5,gl:1});dreh(H,S=>{for(const s of[1,-1])dreh(S,Q=>kast(Q,-1,1,0,1.6,s>0?0:-7,s>0?7:0,C('#d8a030')),5,5.4,0,s*.32,0)},0,0,0,0,0);
   keil(H,-4.4,2.4,[19,8,2.2],[17,8,2.2],go);for(const s of[1,-1])for(const y of[10,12.4,14.8])kast(H,-3.2,1.4,y,y+1.3,s*2.3-.25,s*2.3+.25,hd);leucht(H,.8,()=>{for(const x of[-3.2,-1,1.2])kast(H,x-.7,x+.7,17,22.4,-1.2,1.2,C('#fff0a0'))});for(const s of[1,-1])rad(H,-4.6,6.4,s*4.6,4,go,C('#7a4e28'))}
  // SALVE: Geruest mit Wimpelkranz, drei Pfeilwerfer als Faecher, aus jedem ragen vier gluehende Spitzen
  if(w2==='salve'){const or=C('#ff9a2e'),cr=C('#fff0d0'),kh=C('#9a5a2c');geruest(B,fc,go);leucht(F,.6,()=>um(16,(a,x,z,i)=>{const b=a+TAU/16,m=a+TAU/32,p=[x*15.4,28,z*15.4],q=[Math.cos(b)*15.4,28,Math.sin(b)*15.4],t=[Math.cos(m)*15.9,20.5,Math.sin(m)*15.9];K.quad(F,q,p,t,t,i%2?cr:or);K.quad(F,p,q,t,t,i%2?cr:or)}));
   for(const[x,z]of[[-11.5,-7],[-11.5,7]]){saeule(B,x,z,30,37,2.6,3.2,6,C('#8a4a2a'));um(4,(a,u,v)=>stachel(B,x+u*1.5,36,z+v*1.5,8,1.1,-a,1.35,go))}wimpel(B,F,0,26,60,-14.6,fc,1,[.5,-1]);
   teller(H,8.4,3,go);kast(H,-4,3,3,6,-8,8,hd);for(const s of[1,-1])rad(H,-1,6,s*10.4,5.6,go,kh);
   for(const i of[-1,0,1])dreh(H,S=>{const y=i?0:4.6;kast(S,-8,8,y,y+7.4,-3.5,3.5,kh,C('#6a3a1c'));kast(S,6.6,8.8,y-.7,y+8.1,-4.2,4.2,go,K.mul(go,.7));kast(S,-6.6,-4.6,y-.6,y+8,-4.1,4.1,go,K.mul(go,.7));kast(S,8.6,9,y+.7,y+6.7,-2.8,2.8,C('#2a1408'));leucht(S,1,()=>{for(const u of[-1,1])for(const v of[-1,1])stachel(S,8.8,y+3.7+u*1.7,v*1.6,6,1.35,0,0,or)})},0,6,i*6.4,-i*.3,.2)}
  // EIS: Saeule aus Eis mit Kristallkranz, als Bogen eine grosse Schneeflocke, durch die der Eisbolzen geht
  if(w2==='eis'){const e1=C('#d4f3ff'),e2=C('#74bff0'),e3=C('#3f86cc'),R=[[0,12.5],[7,8.6],[16,7.4],[23,9.6],[28,13.8],[30.4,13]];leucht(B,.45,()=>{for(let j=0;j<R.length-1;j++)for(let i=0;i<8;i++){const p=(i,j)=>{const w=(i+j*.35)/8*TAU,r=R[j][1]*(i%2?1:.88);return[Math.cos(w)*r,R[j][0],Math.sin(w)*r]};aus(B,[0,(R[j][0]+R[j+1][0])/2,0],p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),(i+j)%3?e2:e3,(i+j)%2?e1:e2)}});saeule(B,0,0,30,30.6,12.4,12.4,8,C('#e8f8ff'));
   rund(B,0,0,[[24.4,10.9],[27,13.2]],8,[fc,K.mul(fc,1.25)],Math.PI/8);um(6,(a,x,z,i)=>kristall(B,x*10,0,z*10,[21,13,17][i%3],[4,3,3.6][i%3],-a,-.34),.35);um(7,(a,x,z,i)=>kristall(B,x*12.4,28,z*12.4,i%2?14:10,2.8,-a,-.55),.2);um(8,(a,x,z,i)=>rund(B,x*12.6,z*12.6,[[18+(i%3)*2.4,0],[28,1.7]],4,[C('#e8fbff'),e2]));
   wimpel(B,F,-2,27,56,-13.6,fc,1,[.5,-1]);teller(H,6,2.4,C('#dff4ff'));leucht(H,.4,()=>keil(H,-3,5,[11,2,2.2],[11,2,2.2],e2));
   for(let i=0;i<6;i++){const a=i/6*TAU+TAU/12,y=Math.sin(a),z=Math.cos(a),P=(r,s)=>[7.5-r*.62,13+y*r+z*s,z*r-y*s];leucht(H,1,()=>{balken(H,P(1,0),P(12.6,0),1.15,C('#eefbff'),C('#8fdcff'));for(const s of[1,-1])balken(H,P(7,0),P(10.6,s*4.4),.85,C('#c8f0ff'),C('#6fc4f4'))})}
   leucht(H,1,()=>{dreh(H,S=>rund(S,0,0,[[0,0],[0,4.4],[3,4.4],[3,0]],6,[C('#ffffff'),C('#8fdcff'),C('#ffffff')]),6.6,13,0,0,Math.PI/2);stachel(H,14,13,0,9,3,0,0,C('#58c8ff'),5)});kast(H,-9,15,12.2,13.8,-.9,.9,C('#dff8ff'),e2)}
  // SCHWER: gedrungene Bastion mit Eisenkanten, Riesenballista hinter einem Panzerschild
  if(w1==='schwer'&&!w2){hy=22;const bz=C('#d89a3c');bastion(B,fc,C('#b4bcc8'),C('#7e8896'),C('#6a7690'),22);for(const x of[1,-1])for(const z of[1,-1]){balken(B,[x*15,0,z*15],[x*12,18,z*12],1.9,bz);kast(B,x*11.6-1.6,x*11.6+1.6,28,29.4,z*11.6-1.6,z*11.6+1.6,bz)}for(const s of[1,-1]){const r=13.6;kast(B,s*r-.7,s*r+.7,7,9.6,-r,r,ei);kast(B,-r,r,7,9.6,s*r-.7,s*r+.7,ei);leucht(B,.5,()=>{for(const[a,b]of[[s*14.6,0],[0,s*14.6]])rund(B,a,b,[[4,0],[8.4,3.4],[12.8,0]],4,[K.mul(bz,.7),C('#ffd880'),bz])})}
   wimpel(B,F,-2,18,44,-13.6,fc,0,[.5,-1]);teller(H,8,3,ei);kast(H,-8,4,3,7,-3.4,3.4,C('#7a5236'),hd);armbrust(H,{y:7,l:14,w:16,d:2.3,ho:'#7a5236',bo:'#9aa8c4',sf:'#c4d0e4',sp:'#f4faff',sl:11,bl:17,gl:1});for(const s of[1,-1]){rad(H,-5,7,s*5.6,5.4,bz,C('#7a5236'));dreh(H,S=>{kast(S,-.9,.9,3,16,-4.4,4.4,C('#a4b2cc'),C('#6a7690'));kast(S,-1.4,1.4,14.6,17,-4.8,4.8,bz);for(const y of[5.4,12])for(const z of[-2.8,2.8])kast(S,-1.6,1.6,y-.7,y+.7,z-.7,z+.7,C('#e8eef8'))},7.5,0,s*7.2,-s*.3,0)}}
  // GIFT: moosige Bastion, um die sich eine Schlange windet; ihr Kopf mit Nackenschild ragt ueber der Ballista auf und zielt mit
  if(w2==='gift'){hy=24;const gr=C('#5fd048'),gd=C('#2c8438'),ye=C('#d8f07a'),ne=C('#8dff4a');bastion(B,fc,C('#8a9a86'),C('#4e6050'),C('#46584a'),24);
   const N=24,P=[],R=[];for(let i=0;i<=N;i++){const u=i/N,a=2.2+u*TAU*1.55,r=i<4?23-i*1.2:18.6-u*1.8;P.push([Math.cos(a)*r,Math.max(2.4,1.2+u*24.5),Math.sin(a)*r]);R.push(i<5?.4+i*.62:3.1)}P.push([-6,26.6,-9],[-1,25.5,-3]);R.push(2.9,2.4);leucht(B,.42,()=>schlauch(B,P,R,5,(i,j)=>i%3===2?ye:j%2?gr:gd));
   leucht(F,1.05,()=>{for(const[x,z,r]of[[-19,9,7],[8,20,5.4],[-6,-21,5]])um(7,(a,u,v,i)=>{const b=a+TAU/7,k=i=>r*(1+.22*Math.sin(i*2.6+x));K.quad(F,[x,.7,z],[x+Math.cos(b)*k((i+1)%7),.5,z+Math.sin(b)*k((i+1)%7)],[x+u*k(i),.5,z+v*k(i)],[x+u*k(i),.5,z+v*k(i)],ne,gr)})});
   wimpel(B,F,6,20,52,-13.4,fc,1,[.5,-1]);teller(H,7,3,C('#46584a'));armbrust(H,{y:3,l:14,w:13,d:1.9,ho:'#4a5a34',bo:'#6f8a5c',sf:'#c8ff9a',sp:'#7dff4a',sl:9,bl:16,gl:1});
   leucht(H,.42,()=>{schlauch(H,[[-3,2,0],[-7,7,0],[-6.4,13,0],[-3,18,0],[0,21,0]],[3,3,3,2.8,2.6],5,(i,j)=>i%2?gr:gd);
    const L=[[4,0],[9,6.6],[15,9.4],[20,7],[24,2.4],[24,-2.4],[20,-7],[15,-9.4],[9,-6.6]],m=[-6.6,14,0];for(let i=0;i<L.length;i++){const[a,b]=L[i],[c,d]=L[(i+1)%L.length];aus(H,m,[-4,14,0],[-5.4,a,b],[-5.4,c,d],[-5.4,c,d],ye,gr);aus(H,m,[-9.6,14,0],[-7.6,a,b],[-7.6,c,d],[-7.6,c,d],gd,gr);aus(H,m,[-5.4,a,b],[-5.4,c,d],[-7.6,c,d],[-7.6,a,b],gr)}
    keil(H,-4,3,[25,19,2.8],[26,19.4,4.4],gr);keil(H,3,12,[26,20.4,4.4],[22.6,20.4,2.4],gr);keil(H,2,10.5,[19.4,17.2,3.4],[16.4,15,2],ye)});
   leucht(H,1,()=>{for(const s of[1,-1]){kugel(H,4.6,24.6,s*3.8,1.6,C('#ffe23a'),5);stachel(H,10.4,20.6,s*1.7,4.6,.8,0,-1.5,C('#ffffff'),3);dreh(H,S=>{K.quad(S,[0,3,0],[0,0,2],[0,-3,0],[0,0,-2],ne);K.quad(S,[0,0,-2],[0,-3,0],[0,0,2],[0,3,0],ne)},-9.8,15.5,s*4,s*.16,.12)}kugel(H,7,18.6,0,1.7,ne,5)})}
  // STURM: der Turm ist aufgebrochen, die obere Plattform schwebt ueber einem Blitzkern, der Bogen ist selbst ein Blitz
  if(w2==='sturm'){hy=32;const vi=C('#b9a4ff'),ws=C('#f4f0ff'),s1=C('#7c7aa4'),s2=C('#46446a');saeule(B,0,0,0,8,14.6,12.4,8,s1,s2);um(8,(a,x,z,i)=>dreh(B,S=>rund(S,0,0,[[0,4.6],[[6,3,8,4][i%4],2]],4,[s2,s1]),x*9.6,7,z*9.6,-a,.12),.39);
   leucht(B,1.1,()=>{rund(B,0,0,[[7,2],[11,3],[16.4,7],[21,4.4],[24,1.4]],7,[vi,vi,ws,vi]);um(4,(a,x,z)=>blitz(B,[x*8,9,z*8],[x*8.4,25,z*8.4],2.4,1.05,ws,4),.5)});
   um(5,(a,x,z,i)=>dreh(B,S=>rund(S,0,0,[[-3.4,0],[0,2.9],[3.4,0]],4,[s2,s1,K.mul(s1,1.3)]),x*16.6,[13,19,10,17,14][i],z*16.6,a,.5));
   rund(B,0,0,[[20.5,2],[24.5,8],[28,14]],8,[s2,s2,s1],Math.PI/8);saeule(B,0,0,28,32,14.4,14.4,8,s1,s2,C('#5a5880'));rund(B,0,0,[[28.6,14.9],[31,14.9]],8,[fc,K.mul(fc,1.25)],Math.PI/8);
   um(4,(a,x,z)=>{const X=x*13,Z1=z*13;rund(B,X,Z1,[[31,2.4],[40,1]],5,[C('#c07a40'),C('#e8a860')]);for(const y of[34,37])rund(B,X,Z1,[[y,2.8],[y+1,2.8]],5,[C('#e8a860')]);leucht(B,1.2,()=>kugel(B,X,42,Z1,2.5,ws,6))},.785);wimpel(B,F,0,30,60,-15,fc,1,[.5,-1]);
   teller(H,7.4,3,s2);keil(H,-9,2,[11,3,3.8],[8,3,3],s1);kast(H,-6,16,6,9.4,-1.9,1.9,C('#8a78c4'),s1);
   leucht(H,1.1,()=>{for(const s of[1,-1]){blitz(H,[14,8,s*1.6],[3,8,s*19],2.5,1.7,vi,4);balken(H,[3,8,s*18.6],[-5,9.6,0],.4,ws,ws)}stachel(H,19,10.4,0,13,3.4,0,0,ws,5)});kast(H,-5,20,9.4,11.2,-1,1,C('#e8e0ff'));for(const x of[-7.6,-3.6])rund(H,x,0,[[10,2.6],[17,1.2]],5,[C('#c07a40'),C('#e8a860')]);leucht(H,1.2,()=>{for(const x of[-7.6,-3.6])kugel(H,x,18.6,0,2.1,vi,6)})}
  return{B,H,F,G,hy}}
 // ---------------------------------------------------------- MOERSER, Stil a
 function moerserA(lv,w1,w2,fc){const B=K.mkB(),H=K.mkB(),F=K.mkB(),G=K.mkB(),fl=w1==='flamme',fr=w2==='frost',inf=w2==='inferno',ei=C('#4a4e5a'),br=C('#c8902c'),go=C('#ffd040'),st=C(fr?'#c4e2f2':inf?'#6a4a4a':fl?'#968a88':'#a8b0ba'),sd=C(fr?'#7fa8c8':inf?'#3a2426':fl?'#5c5052':'#737c88');
  saeule(B,0,0,0,9,13.5,12.4,10,st,sd,fr?C('#eefaff'):null);saeule(B,0,0,9,11,13.1,13.1,10,K.mul(fc,1.2),null,fr?C('#e4f6ff'):inf?C('#4a2c2c'):null);if(!inf&&w2!=='splitter')um(5,(a,x,z)=>kast(B,x*13.2-1,x*13.2+1,3,7,z*13.2-1,z*13.2+1,br));wimpel(B,F,-3,4,w2?37:32,-14.6,fc,w2,[.5,-1]);
  const balls=(x,z,c,s=2.5)=>{for(const[u,v,y]of[[-1,-1,1],[1,-1,1],[0,.9,1],[0,-.3,2.6]])kugel(B,x+u*s,y*s,z+v*s,s,c,6)};
  // Rohr: L Laenge, r Weite, c Farbe, g Ringe
  const rohr=(S,L,r,c,g,n=8)=>{rund(S,0,0,[[-2,r*.6],[0,r*.95],[L-1.5,r]],n,[K.mul(c,.6),K.mul(c,.8),c],Math.PI/n);saeule(S,0,0,L-2,L+1,r*1.2,r*1.2,n,g,K.mul(g,.75),C('#14161c'));rund(S,0,0,[[L*.3,r*1.1],[L*.3+2,r*1.1]],n,[g],Math.PI/n)};
  const wagen=(b,c=ei)=>{kast(H,-5,5,0,3,-b,b,C('#5a3a1e'));for(const s of[1,-1])kast(H,-3.4,3.4,0,8,s*b-.8,s*b+.8,c)},mund=(L,rz=-.8,y=4)=>[-Math.sin(rz)*L,y+Math.cos(rz)*L];
  if(!w2&&!fl){wagen(6.5);dreh(H,S=>{rohr(S,11,6.2,ei,go);for(const y of[6,8])rund(S,0,0,[[y,6.6],[y+.7,7.6],[y+1.2,6.6]],8,[br,go,br])},0,4,0,0,-.8);leucht(H,1.2,()=>dreh(H,S=>saeule(S,0,0,12.1,12.4,5,5,8,C('#ff8a2a'),null,C('#ffc040')),0,4,0,0,-.8));
   for(const s of[1,-1]){dreh(H,S=>{saeule(S,0,0,0,10,1.6,1.6,6,br);saeule(S,0,0,9,11,2.3,2.3,6,go,null,C('#14161c'))},-6,3,s*4,0,.25)}balls(14,9,C('#3a4050'));balls(-6,15,C('#3a4050'))}
  if(fl){const bl=fr?EISF:null;for(const s of[1,-1]){const x=-8,z=s*12.5,h=inf?20:17;kast(B,x-1,x+1,0,h-3,z-1,z+1,C('#3a2a22'));rund(B,x,z,[[h-4,1.4],[h,5.2]],7,[K.mul(br,.6),br]);rund(B,x,z,[[h,5.2],[h-1.4,3.6]],7,[go,C('#5a1c08')]);flamme(F,x,h-1.5,z,inf?15:12,4,bl);flamme(F,x+1.6,h-1.5,z+1,inf?9:7,2.4,bl)}}
  if(fl&&!w2){wagen(6.2);dreh(H,S=>rohr(S,14,5.4,C('#3c3436'),C('#e06a24')),0,4,0,0,-.8);const[x,y]=mund(15);flamme(G,x,y-.6,0,9,4);flamme(G,x+2,y-1,1.6,6,2.4)}
  if(w2==='doppel'){wagen(11,K.mul(br,.9));for(const s of[1,-1])dreh(H,S=>rohr(S,16,4.9,ei,go),0,4.5,s*5.4,0,-.8);kast(H,-6,-3,2,11,-10,10,br,K.mul(br,.7));kast(H,4,6,1,7,-10,10,ei);balls(13,10,C('#2c313e'));balls(13,-10,C('#2c313e'));balls(-9,15,C('#2c313e'));rund(B,0,0,[[9.3,13.5],[10.7,13.5]],10,[go],Math.PI/10)}
  if(w2==='splitter'){const sl=C('#dfe6f0');wagen(6.5);dreh(H,S=>{rohr(S,14,5.8,C('#5a6272'),sl);um(8,(a,x,z)=>dreh(S,Q=>rund(Q,0,0,[[0,1.7],[7,0]],4,[K.mul(sl,.6),K.mul(sl,1.2)]),x*6.6,14,z*6.6,-a,-.75),.2);um(6,(a,x,z)=>dreh(S,Q=>rund(Q,0,0,[[0,1.3],[4.5,0]],4,[K.mul(sl,.6),sl]),x*5.6,7,z*5.6,-a,-1.3))},0,4,0,0,-.8);
   um(12,(a,x,z,i)=>stachel(B,x*12.6,5,z*12.6,i%2?8:6,1.9,-a,.35,sl),.13);for(const[x,z]of[[15,13],[-8,17]]){kugel(B,x,4,z,3,ei,6);um(5,(a)=>stachel(B,x,4,z,6,1,-a,.3,sl,3));stachel(B,x,4,z,6,1,0,1.57,sl,3)}}
  if(fr){wagen(6.5,C('#6a9ac0'));dreh(H,S=>{rohr(S,14.5,5.6,C('#5a9ccc'),C('#e4f8ff'));um(5,(a,x,z)=>rund(S,x*6.8,z*6.8,[[7+Math.cos(a*2)*1.5,0],[13,1.5]],4,[C('#ffffff'),C('#b8ecff')]))},0,4,0,0,-.8);leucht(H,1.25,()=>dreh(H,S=>saeule(S,0,0,15.4,15.8,5,5,8,C('#7fe0ff'),null,C('#b8f4ff')),0,4,0,0,-.8));
   um(9,(a,x,z,i)=>{if(Math.abs(a-3.6)<.35)return;kristall(B,x*13,0,z*13,[13,9,17][i%3],[3.2,2.6,3.8][i%3],-a,-.38)},.3);band(B,9.3,1.5,13.3,10,C('#9fe8ff'))}
  if(inf){const ro=C('#8a1c14');wagen(6.8,ro);dreh(H,S=>{rohr(S,14,6.2,ro,go);for(const s of[1,-1])dreh(S,Q=>rund(Q,0,0,[[0,1.8],[5,1.3],[9,0]],5,[go,go,C('#fff0b0')]),0,12,s*6.4,0,.5)},0,4,0,0,-.8);const[x,y]=mund(15);flamme(G,x,y-1,0,15,5);flamme(G,x+2.6,y-1.6,2.4,10,3);flamme(G,x+1.6,y-1.6,-2.8,9,2.8);
   um(9,(a,x,z,i)=>{if(Math.abs(a-Math.PI)<.2)return;flamme(F,x*12.6,10.6,z*12.6,i%2?10:7,3)},.35);leucht(B,1.2,()=>um(8,(a)=>dreh(B,S=>{K.quad(S,[13.3,.5,1.3],[13.6,.5,-.7],[12.9,6,-1.4],[12.8,8.4,.6],C('#ff5a14'),C('#ff5a14'),C('#ffd050'),C('#ffb030'))},0,0,0,-a,0),.2))}
  return{B,H,F,G,hy:11}}
 // ---------------------------------------------------------- KASERNE, Stil a
 function schwert(B,x,y,z,h,ry=0,rz=0){dreh(B,S=>{const k=C('#e8f0fa'),g=C('#ffd040'),w=h*.085;kast(S,-w,w,h*.3,h*.86,-.6,.6,k,K.mul(k,.75));K.quad(S,[-w,h*.86,.6],[w,h*.86,.6],[0,h,0],[0,h,0],k);K.quad(S,[w,h*.86,-.6],[-w,h*.86,-.6],[0,h,0],[0,h,0],k);kast(S,-h*.2,h*.2,h*.25,h*.31,-1,1,g);kast(S,-.8,.8,h*.06,h*.26,-.8,.8,C('#6a3a1e'));kast(S,-1.4,1.4,0,h*.07,-1.4,1.4,g)},x,y,z,ry,rz)}
 function schild(B,x,y,z,b,h,ry,rz,c){dreh(B,S=>{const e=C('#5c6472'),g=C('#ffd040');for(const[o,k,t]of[[0,g,1],[.7,c,.84]]){const b1=b*t,h1=h*t,m=h*.5,p=[[-b1/2,m+h1*.5],[b1/2,m+h1*.5],[b1/2,m-h1*.1],[0,m-h1*.5],[-b1/2,m-h1*.1]],q=(j,d)=>[p[j][0],p[j][1],d];K.quad(S,q(4,o+.6),q(2,o+.6),q(1,o+.6),q(0,o+.6),k);K.quad(S,q(3,o+.6),q(2,o+.6),q(4,o+.6),q(4,o+.6),k);if(!o){K.quad(S,q(2,-.6),q(4,-.6),q(0,-.6),q(1,-.6),e);K.quad(S,q(3,-.6),q(4,-.6),q(2,-.6),q(2,-.6),e);for(let j=0;j<5;j++){const u=(j+1)%5;K.quad(S,q(j,.6),q(u,.6),q(u,-.6),q(j,-.6),K.mul(g,.75))}}}kugel(S,0,h*.52,1.6,b*.15,g,6)},x,y,z,ry,rz)}
 function zelt(B,x,z,r,h,zt,zd,sf){saeule(B,x,z,0,h*.28,r*1.04,r,6,zt,zd);rund(B,x,z,[[h*.28,r*1.12],[h,0]],6,[zd,zt],Math.PI/6);if(sf)um(6,(a,u,v)=>kast(B,x+u*r-.5,x+u*r+.5,0,h*.3,z+v*r-.5,z+v*r+.5,sf),Math.PI/6)}
 function kaserneA(lv,w1,w2,fc){const B=K.mkB(),F=K.mkB(),ho=C(w1==='tank'?'#8a6444':'#a06e3c'),hd=C('#6a4422'),go=C('#ffd040'),wf=C(WF[w1]),zt=C(w1==='schuetze'?'#cfe0a8':w1==='tank'?'#e0bc90':'#e8d8b0'),zd=C(w1==='schuetze'?'#7c9a58':w1==='tank'?'#a87444':'#b8a478'),el=!!w2,ei=C('#5c6472');
  um(14,(a,x,z,i)=>{if(Math.abs(a-1.57)<.42)return;const h=10+(i%2)*2;saeule(B,x*16,z*14,0,h,1.5,1.5,4,ho,hd);rund(B,x*16,z*14,[[h,1.6],[h+(el?4.5:3),0]],4,[el?go:hd],.785);if(w1==='tank'&&i%2)dreh(B,S=>kast(S,-2.6,2.6,3,9,-.5,.5,ei),x*17.4,0,z*15.4,Math.PI/2-a,0)},.22);
  saeule(B,0,-1,0,6,11,10,6,zt,zd);rund(B,0,-1,[[6,10.6],[24,0]],6,[zd,zt],Math.PI/6);um(6,(a,x,z)=>kast(B,x*10-.4,x*10+.4,0,7,z*10-1.4,z*10-.6,fc),Math.PI/6);rund(B,0,-1,[[6,10.9],[7.6,10.1]],6,[wf],Math.PI/6);kast(B,-3,3,0,7,8.4,9.2,C('#3a2a1a'));
  // Farbe des Spielers: Fahne auf dem Zelt, auf Stufe 3 eine goldene Standarte mit der zweiten Wahl darueber
  if(el){standarte(B,F,0,22,-1,31,14,14,K.mul(go,1.05),w2,C('#8a2a10'));wimpel(B,F,-8,0,36,-8,fc,0,[-1,.5]);rund(B,0,-1,[[14,6.4],[16,5.2]],6,[go],Math.PI/6)}else wimpel(B,F,0,22,40,-1,fc,w2);
   zelt(B,-12,-9,6,15,zt,zd);
  // Zeug der Truppenart vor dem Tor: links ein Banner mit Zeichen, rechts ihr Werkzeug
  const bc=w1==='ritter'?C('#3a62c8'):w1==='schuetze'?C('#2f8a44'):C('#a04a20');standarte(B,F,-17.4,0,14.6,29,11,16,bc,w1,null,[1,.1]);
  if(w1==='ritter'){schwert(B,14,0,14.5,30,.15,-.1);schwert(B,19,0,8,22,.5,-.3)}
  if(w1==='schuetze'){const X=14.5,Z1=15,sc=(r,o,c)=>leucht(B,.6,()=>dreh(B,S=>{const p=[];um(8,(a,x,y)=>p.push([x*r,y*r,o]));for(let i=0;i<8;i+=2)K.quad(S,[0,0,o],p[i],p[i+1],p[(i+2)%8],c)},X,11,Z1,.35,0));for(const s of[1,-1])dreh(B,S=>kast(S,-.8,.8,0,12,-1.4,-.2,hd),X+s*3.4,0,Z1-s*1.2,.35,s*.12);dreh(B,S=>{const p=[];um(8,(a,x,y)=>p.push([x*7,y*7]));for(let i=0;i<8;i++){const a=p[i],b=p[(i+1)%8];K.quad(S,[a[0],a[1],-1],[b[0],b[1],-1],[b[0],b[1],1],[a[0],a[1],1],C('#c8a060'));K.quad(S,[0,0,-1],[b[0],b[1],-1],[a[0],a[1],-1],[a[0],a[1],-1],C('#a88040'))}},X,11,Z1,.35,0);
   sc(7,1.05,C('#ffffff'));sc(5,1.3,C('#e03028'));sc(3.1,1.55,C('#ffffff'));sc(1.6,1.8,C('#e03028'));for(const[u,v]of[[1,1.4],[-1.8,-.6]])dreh(B,S=>kast(S,u-.3,u+.3,v-.3,v+.3,1.5,8,C('#e8d8b0')),X,11,Z1,.35,0);
   dreh(B,S=>{const w=C('#8a4a20');let p=[2,0];for(let i=1;i<=6;i++){const t=i/6,q=[2-Math.sin(t*Math.PI)*6,t*22];dreh(S,Q=>kast(Q,-.8,.8,0,Math.hypot(q[0]-p[0],q[1]-p[1])+.3,-.8,.8,w),p[0],p[1],0,0,-Math.atan2(q[0]-p[0],q[1]-p[1]));p=q}kast(S,1.8,2.2,0,22,-.2,.2,C('#fff8e8'))},21,0,8,.5,0)}
  if(w1==='tank'){schild(B,13.6,0,15.4,13,20,.2,0,C('#d87a30'));schild(B,22,0,8,11,16,.7,0,C('#d87a30'));kast(B,-5.4,-3.8,0,13,13,14.6,ei);kast(B,3.8,5.4,0,13,13,14.6,ei);kast(B,-5.4,5.4,12,14,13,14.6,ei)}
  // Stufe 3: zwei Ruestungsstaender
  if(el)for(const[x,z]of[[6.4,20],[-6.2,20]]){kast(B,x-.6,x+.6,0,8,z-.6,z+.6,hd);rund(B,x,z,[[6,2.2],[8,3],[12,3.8],[13.4,1.6]],6,[K.mul(go,.7),go,go,K.mul(go,1.2)]);kugel(B,x,15.6,z,2.4,go,6);kast(B,x-1.4,x+1.4,15,16,z+1.8,z+2.5,C('#1c1410'));for(const s of[1,-1])kugel(B,x+s*4,12,z,1.9,K.mul(go,.9),5);rund(B,x,z,[[17.4,1],[21,0]],4,[C('#e03028')])}
  return{B,H:null,F,G:null,hy:0}}
 // ---------------------------------------------------------- STIL b: Grundform wie bisher, dazu Farbe, Standarten mit Zeichen und Leuchten
 function formB(ty,lv,w1,w2,fc){const w=w2||w1,c=C(WF[w]),c1=C(WF[w1]),d=K.mul(c,.72),ink=C(w==='schnell'||w==='salve'||w==='ritter'||w==='splitter'||w==='doppel'?'#3a2010':'#ffffff'),ink1=C(w1==='schnell'||w1==='ritter'?'#3a2010':'#ffffff');let o;const F=K.mkB(),fa=(B,x,y0,y1,z,c,lv)=>ty==='spawn'?wimpel(B,F,x,y0,y1+2,z,c,lv>2):wimpel(B,F,-13,y0-6,y1-2,0,c,lv>2,[-1,.25]);
  if(ty==='spawn'){o=kaserne(lv,fc,{dach:WF[w1],fa});o.F=F;standarte(o.B,o.F,-17,0,13,33,13,17,K.mul(c1,.95),w1,ink1,[1,0]);if(w2)standarte(o.B,o.F,6,0,16,33,13,17,c,w2,ink,[1,0]);leucht(o.B,1.1,()=>kugel(o.B,-17,36,13,2.6,c1,6));if(w2)leucht(o.B,1.1,()=>kugel(o.B,6,36,16,2.6,c,6));return o}
  if(ty==='arrow'){o=turm(lv,fc,{dach:WF[w],kopf:w==='salve'?0:1,fa});o.F=F;band(o.B,20.4,2.4,10.3,8,c1);if(w2)band(o.B,7,2.4,11,8,c);const y=30;
   if(!w2)standarte(o.B,F,-2,24,13,36,14,17,c1,w1,ink1,[-.3,1]);else{standarte(o.B,F,-3,24,-13,30,12,15,c1,w1,ink1,[-.3,-1]);standarte(o.B,F,-3,24,13,38,15,18,c,w2,ink,[-.3,1])}
   if(w==='salve'){teller(o.H,6,2.4,C('#5a3a1e'));for(const i of[-1,0,1])armbrust(o.H,{z:i*4,ry:-i*.27,l:10,w:4.4,d:1,sp:WF.salve,y:i?2.4:3.6})}else leucht(o.H,1.1,()=>stachel(o.H,12,4.1,0,5,1.7,0,0,c));return o}
  o=moerser(lv,fc,{ring:WF[w],doppel:w==='doppel',fa});o.F=F;band(o.B,9.2,1.7,13.4,10,c);leucht(o.H,1.2,()=>{for(const z of w==='doppel'?[5,-5]:[0])dreh(o.H,S=>saeule(S,0,0,15.4,15.8,5,5,8,c,null,K.mul(c,1.2)),0,4,z,0,-.8)});
  if(!w2)standarte(o.B,F,-2,2,15,36,14,17,c1,w1,ink1,[-.3,1]);else{standarte(o.B,F,-3,2,-15,32,12,15,c1,w1,ink1,[-.3,-1]);standarte(o.B,F,-3,2,15,40,15,18,c,w2,ink,[-.3,1])}return o}
 // ---------------------------------------------------------- AUSWAHL DER FORM. Nur Wege, die zur Bauart und Stufe passen; sonst die alte Form
 const wege=b=>{const lv=b.lv||1,w1=lv>1&&W2[b.ty]&&W2[b.ty].includes(b.w1)?b.w1:'',w2=lv>2&&w1&&W3[w1].includes(b.w2)?b.w2:'';return[w1,w2]};
 const mitWeg=(ty,lv,w1,w2,fc)=>lv>3&&VIER[ty]?VIER[ty](w1,w2,fc):stil==='b'?formB(ty,w2?3:2,w1,w2,fc):{arrow:turmA,mortar:moerserA,spawn:kaserneA}[ty](w2?3:2,w1,w2,fc);
 // Dreiecke ohne Flaeche (Deckel und Spitzen aus K.quad) weglassen, gl je Ecke mitnehmen. Gold und Bronze hellen etwas auf, sonst schluckt sie das Nachtlicht
 function putze(B){const n=B.p.length/3,g=new Float32Array(n),P=B.p;for(const[a,b,v]of B.L||[])for(let i=a;i<b;i++)g[i]=typeof v==='function'?v(P[i*3+1]):v;const o={p:[],n:[],c:[],g:[]};
  for(let i=0;i<n;i+=3){const j=i*3,a=[P[j+3]-P[j],P[j+4]-P[j+1],P[j+5]-P[j+2]],b=[P[j+6]-P[j],P[j+7]-P[j+1],P[j+8]-P[j+2]];if(Math.hypot(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])<1e-4)continue;for(let k=0;k<3;k++){const c=B.c,q=j+k*3;if(!g[i+k]&&c[q]>.33&&c[q+1]>c[q]*.36&&c[q+2]<c[q]*.22)g[i+k]=.42}for(let k=0;k<9;k++){o.p.push(P[j+k]);o.n.push(B.n[j+k]);o.c.push(B.c[j+k])}o.g.push(g[i],g[i+1],g[i+2])}return o}
 const BAUER={arrow:turm,mortar:moerser,spawn:kaserne};
 const farbe=o=>typeof PCOL!=='undefined'&&PCOL[o]?PCOL[o]:'#4a8ad8';
 // Form einmal bauen (Netze und Kontur), danach geteilt
 // w1, w2 = Weg der Stufe 2 und 3 (leer oder weggelassen: Form wie bisher). Aufruf form(X,ty,lv,o) bleibt gueltig (Menue-Szene)
 const schl=(ty,lv,o,w1,w2)=>ty+lv+o+(w1?'|'+stil+w1+(w2?'+'+w2:''):'');
 function form(X,ty,lv,o,w1,w2){const k=schl(ty,lv,o,w1,w2);let F=X.F.get(k);if(F)return F;const fc=C(farbe(o)),f=w1?mitWeg(ty,lv,w1,w2,fc):BAUER[ty](lv,fc);
  const geo=(B,Z)=>{if(!B||!B.p.length)return null;let kn=B.p.length;if(w1){B=putze(B);kn=B.p.length;if(Z&&Z.p.length){const z=putze(Z);for(const j of['p','n','c','g'])for(const v of z[j])B[j].push(v)}}
   const m=K.mesh(B,X.mat),ko=K.LOOK.kontur(B,0,kn,.9);if(B.g)m.geometry.setAttribute('gl',new K.T.Float32BufferAttribute(B.g,1));return{g:m.geometry,kg:ko?ko.geometry:null,km:ko?ko.material:null,n:B.p.length/9}};
  F={k,b:geo(f.B,f.F),h:geo(f.H,f.G),hy:f.hy};F.n=F.b.n+(F.h?F.h.n:0);F.w=!!w1;X.F.set(k,F);return F}
 function netz(X,G,cast){const g=new K.T.Group(),m=new K.T.Mesh(G.g,X.mat);m.castShadow=cast;m.frustumCulled=false;g.add(m);if(G.kg){const k=new K.T.Mesh(G.kg,G.km);k.renderOrder=.2;k.frustumCulled=false;g.add(k)}return g}
 // ---------------------------------------------------------- EIN BAU IM BILD
 function neu(X,b){const F=form(X,b.ty,b.lv,b.o,...wege(b)),T=K.T,g=new T.Group(),o={key:F.k,g,kopf:null,F,h0:b.hp,wk:0,s:(b.id*7919%1000)/1000};
  o.k=new T.Group();g.add(o.k);o.k.add(netz(X,F.b,K.q>0&&!X.gr[grob(b)]));if(F.h){o.kopf=netz(X,F.h,false);o.kopf.position.y=F.hy;o.k.add(o.kopf)}X.g.add(g);return o}
 function weg(X,o){X.g.remove(o.g)}
 // Schatten der Stufe 4: je Bauart EIN unsichtbares Netz mit der groben Form (GROB) fuer alle Bauten zusammen. Die volle Form muesste sonst je Bau ein zweites Mal gezeichnet werden
 const NGR=40,grob=b=>b.lv<4?'':b.ty==='spawn'?'burg':b.ty==='arrow'?b.w1==='schwer'?'donner':'orkan':b.w1==='flamme'?'vulkan':'sperr';
 function grobNetze(X){X.gr={};if(!(K.q>0)||!STUFE4.an())return;const T=K.T,m=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});X.grM=m;
  for(const n in GROB){const B=K.mkB();GROB[n](B);const o=new T.InstancedMesh(K.mesh(B,m).geometry,m,NGR);o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.castShadow=true;o.frustumCulled=false;o.count=0;o.visible=false;X.gr[n]=o;X.g.add(o)}}
 function schatten(X,L){for(const n in X.gr)X.gr[n].count=0;for(const b of L){const m=X.gr[grob(b)],o=m&&X.inst.get(b.id);if(!o||m.count>=NGR)continue;o.g.updateMatrix();m.setMatrixAt(m.count++,o.g.matrix)}
  for(const n in X.gr){const m=X.gr[n];m.visible=m.count>0;if(m.count)m.instanceMatrix.needsUpdate=true}}
 // Ein einzelnes Modell fuer die Vorschau (survival_vorschau.js): gleiche Netze wie im Kampf, haengt an keiner Szene. Waffe und Tuer zeigen schraeg nach vorn. null = Bauten noch nicht aufgebaut
 function modell(q){const X=alt;if(!X||!K||!BAUER[q.ty])return null;const F=form(X,q.ty,q.lv||1,q.o|0,...wege(q)),g=new K.T.Group();g.add(netz(X,F.b,false));if(F.h){const k=netz(X,F.h,false);k.position.y=F.hy;k.rotation.y=-.62;g.add(k)}else g.rotation.y=.5;return g}
 const gros=b=>b.lv>3?STUFE4.MASS[b.ty==='spawn'?b.w1:b.w2]||GP[2]:GP[(b.lv||1)-1];   // [Breite, Hoehe]
 function stelle(o,b){const g=o.g,YS=K3D.YS,[m,s]=gros(b);g.position.set(b.x,b.z||K3D.hAt(b.x,b.y),b.y*YS);
  let sy=s,sx=m,dy=0,rz=0,rx=0;
  if(b.bl>0){const u=1-b.bl/BAU.BL,e=u<.7?u/.7:1+Math.sin((u-.7)/.3*Math.PI)*.08;sy=s*Math.max(.05,e);sx=m*(.85+.15*Math.min(1,u*1.4))}
  if(b.hp<o.h0&&!b.tot)o.wk=10;o.h0=b.hp;if(o.wk>0){o.wk--;const w=Math.sin(o.wk*1.6)*.05*o.wk/10;rz=w;sx*=1+Math.abs(w)}
  if(b.tot>0){const u=Math.min(1,b.tot/BAU.TOT),e=u*u;rz=(o.s<.5?-1:1)*e*.9;rx=(o.s-.5)*e*.6;dy=-e*s*26;sy*=1-e*.45}
  if(o.um){const u=(tick-o.um)/UMB;if(u>=1||u<0)o.um=0;else{const e=u<.55?1-Math.pow(1-u/.55,2):1+Math.sin((u-.55)/.45*Math.PI)*.07;sy*=.5+.5*e;sx*=.88+.12*Math.min(1.05,e);dy-=(1-Math.min(1,e))*7*s}}
  // Kaserne (ohne Kopf): Tuer zeigt zur Kartenmitte (b.aim beim Bauen); die anderen drehen nur den Kopf
  const ry=o.kopf?0:Math.atan2(Math.cos(b.aim||0),Math.sin(b.aim||0));g.scale.set(sx,sy,sx);g.position.y+=dy;g.rotation.set(rx,ry,rz);
  if(o.kopf){o.kopf.rotation.y=-(b.aim||0);const r=b.sh>0?Math.sin(b.sh/8*Math.PI)*1.4:0;o.kopf.position.x=-Math.cos(b.aim||0)*r;o.kopf.position.z=-Math.sin(b.aim||0)*r}
  else if(b.sh>0){const k=1+Math.sin(b.sh/20*Math.PI)*.06;g.scale.x*=k;g.scale.z*=k}}
 // KOENIGSBURG: steht der eigene Held oder ein Kumpan dahinter, wird sie in vier Stufen durchlaessig (ohne Kontur, die waere sonst eine schwarze Flaeche dahinter). Nur Bild, je Geraet
 const DS=4;function dahinter(b){const f=BAU.bild(b.x,b.y,b.z),t=BAU.bild(b.x,b.y,b.z+52*gros(b)[1]);if(!f||!t)return false;const h=f.y-t.y,w=h*.62;if(!(h>4))return false;
  const v=p=>{if(!p||p.down||p.gone||p.act==='die')return false;const q=BAU.bild(p.x,p.y,p.z||0);return!!q&&Math.abs(q.x-f.x)<w&&q.y<f.y-h*.16&&q.y>t.y-h*.05};
  if(v(Wv.P[mySlot()]))return true;for(const a of Wv.al)if(a.trp&&v(a))return true;return false}
 function durch(X,o,b){if(b.lv<4||b.ty!=='spawn')return;if(tick%6===((o.s*6)|0))o.hin=STUFE4.DURCH>0&&!b.tot&&!(b.bl>0)&&dahinter(b);const n=clamp((o.du|0)+(tick%3?0:o.hin?1:-1),0,DS);if(n===(o.du|0))return;o.du=n;
  const[m,k]=o.k.children[0].children;m.material=n?X.md[n-1]:X.mat;if(k)k.visible=!n}
 // ---------------------------------------------------------- UMBAU UND SCHUSS: kleine Effekte, nur aus b.lv, b.w1, b.w2 und b.sh gelesen (gilt darum auch beim Online-Gast)
 const UMB=30,FXW=()=>typeof FX3!=='undefined'&&FX3.an&&FX3.W&&K.q!==undefined?FX3.W:null,FEU=['#fff2a0','#ffa52a','#ff4a14'],
  FUNK={eis:['#ffffff','#7fdcff'],frost:['#ffffff','#7fdcff'],gift:['#d8ffb0','#6ee04a'],sturm:['#ffffff','#b9a4ff'],flamme:FEU,inferno:FEU};
 const klein=(b,f)=>{if(FX3.gross&&typeof KLAR3!=='undefined'&&Wv.P&&Wv.P[b.o])FX3.gross(KLAR3.fremd(Wv.P[b.o]),f);else f()};
 function umbau(b){const W=FXW();if(!W)return;const[w1,w2]=wege(b),c=WF[w2||w1]||'#ffd040',x=b.x,z=b.y*K3D.YS,g=b.z||K3D.hAt(b.x,b.y),R=b.ty==='spawn'?24:17;klein(b,()=>{
  for(let i=0,n=W.kn(16);i<n;i++){const a=i/n*TAU,v=W.rn(.7,1.7);W.ball(x+Math.cos(a)*R*.8,g+3,z+Math.sin(a)*R*.8,W.rn(3.4,6),W.ERDE(),{vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:W.rn(.2,.8),l:W.rn(24,38)})}
  W.bogen(1,x,g+1.4,z,{w:Math.PI,r0:8,r1:R*2.2,l:18,c,c2:'#ffffff'});W.stern(x,g+(b.ty==='spawn'?26:40),z,26,c,10);for(const h of[14,30])W.spane(x,g+h,z,12,['#ffffff',c,'#ffd060'],3.6,{h:1.1})})}
 // Muendung: Blitz und Rauch je Weg, Kopf der Form zeigt nach b.aim
 function schuss(b,o){const W=FXW();if(!W||!o.kopf)return;const[w1,w2]=wege(b),w=w2||w1;if(!w)return;const[m,s]=gros(b),D=b.lv>3?STUFE4.dichte():1,a=b.aim||0,L=(b.ty==='arrow'?15:11)*m,h=(o.F.hy+(b.ty==='arrow'?5:14))*s,x=b.x+Math.cos(a)*L,z=b.y*K3D.YS+Math.sin(a)*L,y=(b.z||K3D.hAt(b.x,b.y))+h,c=FUNK[w]||['#ffffff',WF[w]];klein(b,()=>{
  if(b.ty==='arrow'){W.spane(x,y,z,Math.ceil((w==='sturm'?9:4)*D),c,w==='sturm'?3.4:2,{a,w:.5,h:.25});if(w==='sturm')W.bogen(1,b.x,b.z||K3D.hAt(b.x,b.y),b.y*K3D.YS,{w:Math.PI,r0:10,r1:34,l:12,c:'#b9a4ff',c2:'#ffffff'});if(w==='gift'||w==='eis')W.ball(x,y,z,2.6,c[1],{l:16,vy:.1})}
  else{W.stern(x,y,z,w==='inferno'?24:17,c[1],7);W.spane(x,y,z,Math.ceil(6*D),c,2.6,{a,w:.6,h:1});for(let i=0;i<W.kn(4*D);i++)W.ball(x+W.rn(-2,2),y+W.rn(0,3),z+W.rn(-2,2),W.rn(2.6,4.4),w==='frost'?'#dff6ff':'#8a8890',{vx:Math.cos(a)*W.rn(.3,.9),vz:Math.sin(a)*W.rn(.3,.9),vy:W.rn(.3,.7),l:W.rn(20,32)})}})}
 // Ruhe: selten ein Woelkchen an Bauten mit Gift, Eis, Feuer (hoechstens eines je Bau in der Luft)
 const DUNST={gift:'#8fdc6a',eis:'#e4f8ff',frost:'#e4f8ff',feuer:'#8a8890',flamme:'#5a5058',inferno:'#4a3a40'};
 function ruhe(b,o){if(K.q===0||tick%46!==((o.s*46)|0)||b.tot||b.bl>0)return;const W=FXW(),[w1,w2]=wege(b),c=DUNST[w2||w1];if(!W||!c)return;const[m,s]=gros(b),a=W.rn(0,TAU),r=11*m;klein(b,()=>W.ball(b.x+Math.cos(a)*r,(b.z||K3D.hAt(b.x,b.y))+W.rn(b.ty==='arrow'?26:14,b.ty==='arrow'?34:20)*s,b.y*K3D.YS+Math.sin(a)*r,W.rn(2.4,3.8),c,{vy:w2==='eis'||w2==='frost'?-.12:.35,l:40}))}
 // ---------------------------------------------------------- GEIST beim Bauen: Ring am Boden und die Form der Stufe 1, durchsichtig in Gruen oder Rot
 function ringNetz(X){const B=K.mkB(true),c=C('#ffe08a'),n=28,R0=12.5,R1=15.5;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(r,w)=>[Math.cos(w)*r,0,Math.sin(w)*r];
   K.quad(B,p(R1,b),p(R1,a),p(R0,a),p(R0,b),K.wa(c,.0),K.wa(c,.0),K.wa(c,.95),K.wa(c,.95));K.quad(B,p(R0,b),p(R0,a),p(R0-5,a),p(R0-5,b),K.wa(c,.95),K.wa(c,.95),K.wa(c,.0),K.wa(c,.0));
   K.quad(B,[0,0,0],p(R0-5,b),p(R0-5,a),p(R0-5,a),K.wa(c,.14))}
  for(let i=0;i<4;i++){const w=i/4*6.2832+.78,ux=Math.cos(w),uz=Math.sin(w),vx=-uz,vz=ux,q=(r,s)=>[ux*r+vx*s,0,uz*r+vz*s];K.quad(B,q(6,-2.4),q(6,2.4),q(1.6,0),q(1.6,0),K.wa(C('#ffffff'),.8))}
  const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(B.p,3));g.setAttribute('color',new K.T.Float32BufferAttribute(B.c,4));return g}
 function geist(X){const G=typeof BAU.geist==='function'?BAU.geist():null;if(!G){if(X.gh)X.gh.g.visible=false;return}const k=G.ty+G.o;
  if(!X.gh||X.gh.k!==k){if(X.gh)X.g.remove(X.gh.g);const F=form(X,G.ty,1,G.o),T=K.T,g=new T.Group(),k2=new T.Group();g.add(k2);const m=new T.Mesh(F.b.g,X.ghM);m.renderOrder=4;k2.add(m);let kopf=null;
   const mx=new T.Mesh(F.b.g,X.ghX);mx.renderOrder=6;k2.add(mx);   // Durchblick: was Held oder Mauer verdecken, scheint schwach durch
   if(F.h){kopf=new T.Mesh(F.h.g,X.ghM);kopf.renderOrder=4;kopf.position.y=F.hy;k2.add(kopf);const kx=new T.Mesh(F.h.g,X.ghX);kx.renderOrder=6;kopf.add(kx)}const r=new T.Mesh(X.rg,X.ghR);r.renderOrder=3;r.scale.set(1.25,1,1.25);g.add(r);X.g.add(g);X.gh={k,g,k2,kopf,r}}
  const S=X.gh,M=K3D.M,aim=Math.atan2(M.h/2-G.y,M.w/2-G.x),h=K3D.hAt(G.x,G.y);S.g.visible=true;S.g.position.set(G.x,h+.4,G.y*K3D.YS);
  S.k2.rotation.y=S.kopf?0:Math.atan2(Math.cos(aim),Math.sin(aim));if(S.kopf)S.kopf.rotation.y=-aim;S.r.rotation.y=tick*.02;
  const c=G.ok?'#5aff8a':'#ff4a3a',a=.4+.1*Math.sin(tick*.15);X.ghM.color.set(c);X.ghM.opacity=a;X.ghX.color.set(c);X.ghR.color.set(c);X.ghR.opacity=.9}
 // ---------------------------------------------------------- HAENDLER-STAND in der Nische: Tisch mit Ware, Kisten, Laterne (die Figur selbst ist ein Knochenritter aus Wv.al)
 function stand(X){const B=K.mkB(),ho=C('#8a5a32'),hd=C('#5a3a1e'),tu=C('#7a2a8a');kast(B,-9,9,7,9,-5,5,ho,hd);for(const x of[-8,8])for(const z of[-4,4])kast(B,x-.8,x+.8,0,7,z-.8,z+.8,hd);
  tuch(B,[-9.2,9,5.2],[9.2,9,5.2],[9.2,4,5.6],[-9.2,4,5.6],tu);for(const[x,c]of[[-6,'#ff4060'],[-2,'#9fd8ff'],[2,'#ffd040'],[6,'#7dff9a']])saeule(B,x,0,9,12,1.8,1.2,6,C(c),K.mul(C(c),.6));
  for(const[x,z,s]of[[-14,-4,5],[-13,5,4],[13,-5,4.4]])kast(B,x-s,x+s,0,s*1.6,z-s,z+s,ho,hd);kast(B,-15,-14,0,26,-1,0,hd);tuch(B,[-14,26,-.5],[2,24,-.5],[2,18,-.5],[-14,20,-.5],tu);
  const ko=K.LOOK.kontur(B,0,B.p.length,.8),S=netz(X,{g:K.mesh(B,X.mat).geometry,kg:ko?ko.geometry:null,km:ko?ko.material:null},K.q>0);
  // Laterne: Messing, leuchtendes Glas und ein flackernder Schein, haengt neben der Hand des Haendlers
  const L=K.mkB(),go=C('#c8902c');kast(L,-1.6,1.6,0,.6,-1.6,1.6,go);kast(L,-1.3,1.3,.6,3.8,-1.3,1.3,C('#fff0a0'));saeule(L,0,0,3.8,5.4,1.8,.4,4,go);kast(L,-.2,.2,5.4,8,-.2,.2,go);
  const lg=new K.T.Group(),la=new K.T.Mesh(K.mesh(L,X.lm).geometry,X.lm),gl=new K.T.Mesh(X.gg,X.gm);gl.renderOrder=5;gl.position.y=2.2;lg.add(la);lg.add(gl);
  // Umhang fuer den Knochenritter (Rueckseite = lokal -x), mit Kapuzenrand und Saum in Gold
  const U=K.mkB(),um=C('#6a2a8a'),go2=C('#d8a030');tuch(U,[-5,44,-8],[-5,44,8],[-9,3,13],[-9,3,-13],um);tuch(U,[-5,44,-8.5],[-5,49,0],[-5,44,8.5],[-5,44,8.5],K.mul(um,.8));kast(U,-9.7,-8.3,2.5,4.5,-13,13,go2);
  const ug=new K.T.Group();ug.add(netz(X,{g:K.mesh(U,X.mat).geometry,kg:null},false));
  S.visible=lg.visible=ug.visible=false;X.g.add(S);X.g.add(lg);X.g.add(ug);return{g:S,lg,gl,ug}}
 function haendler(X){const h=typeof HAENDLER!=='undefined'&&HAENDLER.da?HAENDLER.da():null;if(!h){if(X.st)X.st.g.visible=X.st.lg.visible=X.st.ug.visible=false;return}if(!X.st)X.st=stand(X);
  const S=X.st,YS=K3D.YS,M=K3D.M,dx=M.w/2-h.x,dy=M.h/2-h.y,l=Math.hypot(dx,dy)||1,sx=h.x-dx/l*18,sy=h.y-dy/l*14;
  // Stand hinter dem Haendler (von der Mitte aus gesehen), Ware zur Mitte
  S.g.visible=S.lg.visible=true;S.g.position.set(sx,K3D.hAt(sx,sy),sy*YS);S.g.rotation.y=Math.atan2(dx,dy*YS);
  // die Figur selbst (Gast: Knochenritter mit o -1 und maxhp 1)
  const a=(Wv.al||[]).find(q=>q.hd||q.kind==='knight'&&q.o===-1&&q.maxhp===1),fx=a?a.x:h.x,fy=a?a.y:h.y,f=a&&a.f?a.f:h.f||1;
  S.ug.visible=!!a;if(a){S.ug.position.set(fx,K3D.hAt(fx,fy),fy*YS);S.ug.rotation.y=f>0?0:Math.PI;S.ug.rotation.z=Math.sin(tick*.06)*.03}
  const lx=fx+f*5;S.lg.position.set(lx,K3D.hAt(fx,fy)+19+Math.sin(tick*.07)*.8,fy*YS+12*f);S.lg.scale.setScalar(1.4);S.lg.rotation.z=Math.sin(tick*.05)*.12;   // Laterne seitlich in der Hand, nicht vor dem Bauch
  const k=1+.12*Math.sin(tick*.21)+.05*Math.sin(tick*.53);S.gl.scale.set(k,k,k)}
 // ---------------------------------------------------------- NETZE UND LEBEN
 let alt=null;   // Formen des letzten Aufbaus: Geometrien freigeben, auch wenn gerade kein Bau sie zeigt
 function frei(X){if(!X)return;for(const F of X.F.values())for(const G of[F.b,F.h])if(G){G.g.dispose();if(G.kg)G.kg.dispose()}X.F.clear();for(const n in X.gr||{}){X.gr[n].geometry.dispose();X.gr[n].dispose()}X.gr={};if(X.wg){X.wg.dispose();X.wg=null}}
 // Stoff der Bauten: Comic-Stoff der Karte, dazu gl je Ecke: leuchten (bis 1 gemischt, ab 1 mit Puls) und flackernde Flammen (ab 3). Ohne das Attribut (alte Formen) bleibt alles gleich
 function stoffL(zt,du=0){const m=K.LOOK.stoff({satt:1.25}),f=m.onBeforeCompile;m.onBeforeCompile=q=>{f(q);q.uniforms.uZt=zt;q.vertexShader='attribute float gl;varying float vGl;uniform float uZt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=gl;if(gl>2.5){float h=(gl-3.)/.9,p=position.x*.21+position.z*.17;transformed.x+=h*h*2.2*sin(uZt*.21+p);transformed.z+=h*h*2.2*cos(uZt*.17+p*1.7);transformed.y+=h*2.4*sin(uZt*.34+p*3.);}');
   q.fragmentShader='varying float vGl;uniform float uZt;\n'+q.fragmentShader.replace('#include <opaque_fragment>','if(vGl>2.5)outgoingLight=diffuseColor.rgb*1.3;else if(vGl>.01)outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.02+.14*step(.95,vGl)*sin(uZt*.08+vGl*9.)),min(1.,vGl));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'comicbau';if(du){m.transparent=true;m.opacity=1-du}return m}
 function netze(Kx,V,r){frei(alt);alt=null;if(!(K3D.M&&(K3D.M.srv||K3D.M.haendler))&&!(typeof Wv!=='undefined'&&Wv.srv))return;K=Kx;const T=K.T,X=r.bau={g:new T.Group(),F:new Map(),inst:new Map(),gh:null,st:null};r.g.add(X.g);
  X.zt={value:0};X.mat=stoffL(X.zt);X.md=STUFE4.DURCH&&STUFE4.an()?[1,2,3,4].map(i=>stoffL(X.zt,STUFE4.DURCH*i/DS)):[];{const w=new T.Mesh(new T.PlaneGeometry(1,1),X.mat);{const n=w.geometry.attributes.position.count;w.geometry.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3),3));w.geometry.setAttribute('gl',new T.Float32BufferAttribute(new Float32Array(n),1))}w.visible=false;X.g.add(w);X.wg=w.geometry;if(X.md.length){const w2=new T.Mesh(w.geometry,X.md[0]);w2.visible=false;X.g.add(w2)}}   // unsichtbar: damit der Stoff schon beim Laden uebersetzt wird, nicht erst beim ersten Bau
  X.rg=ringNetz(X);X.ghR=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9});X.ghM=new T.MeshBasicMaterial({color:new T.Color('#5aff8a'),transparent:true,opacity:.45,depthWrite:false});X.ghX=new T.MeshBasicMaterial({color:new T.Color('#5aff8a'),transparent:true,opacity:.3,depthWrite:false,depthTest:false});
  X.lm=new T.MeshBasicMaterial({vertexColors:true});X.gm=new T.MeshBasicMaterial({color:new T.Color('#ffb040'),transparent:true,opacity:.45,depthWrite:false,blending:T.AdditiveBlending});
  {const B=K.mkB();saeule(B,0,0,-4,4,4,4,8,[1,1,1]);saeule(B,0,0,4,7,4,0,8,[1,1,1]);saeule(B,0,0,-7,-4,0,4,8,[1,1,1]);X.gg=K.mesh(B,X.gm).geometry}
  grobNetze(X);if(X.grM)r.mats.push(X.grM);
  if(V&&V.srv)try{X.st=stand(X)}catch(e){console.error('BAU3D stand',e)}   // Stand, Laterne und Umhang des Haendlers schon beim Laden (unsichtbar), sonst ruckelt die erste Pause
  r.mats.push(X.mat,...X.md,X.ghR,X.ghM,X.ghX,X.lm,X.gm);alt=X}
 function lebe(r,V){const X=r.bau;if(!X||!an())return;K=r.bau.K||K;const L=V.bau||[],da=new Set();X.zt.value=tick%100000;
  for(const b of L){if(!BAU3D_OK(b))continue;let o=X.inst.get(b.id);const w=wege(b),k=schl(b.ty,b.lv,b.o,w[0],w[1]);let um=false;if(o&&o.key!==k){um=o.st!==b.lv+w.join()&&!b.tot&&!(b.bl>0);weg(X,o);o=null}
   if(!o){o=neu(X,b);o.st=b.lv+w.join();o.sh=b.sh|0;X.inst.set(b.id,o);if(um){o.um=tick;umbau(b)}}da.add(b.id);if((b.sh|0)>o.sh+2)schuss(b,o);o.sh=b.sh|0;ruhe(b,o);stelle(o,b);if(X.md.length)durch(X,o,b)}
  for(const[id,o]of X.inst)if(!da.has(id)){weg(X,o);X.inst.delete(id)}
  schatten(X,L);
  geist(X);haendler(X)}
 const BAU3D_OK=b=>b&&BAUER[b.ty]&&b.x===b.x&&b.y===b.y;
 {const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{netze(Kx,V,r);if(r.bau)r.bau.K=Kx}catch(e){console.error('BAU3D netze',e)}return r};
  KBILD.lebe=function(r,V,me){l0(r,V,me);try{lebe(r,V)}catch(e){console.error('BAU3D lebe',e)}}}
 // Fuer Tests: Dreiecke je Form (Koerper + Kopf), ohne Kontur
 function dreiecke(Kx){K=Kx;const out={};for(const ty of['arrow','mortar','spawn'])for(let lv=1;lv<=3;lv++){const f=BAUER[ty](lv,C('#4a8ad8'));out[ty+lv]=Math.round((f.B.p.length+(f.H?f.H.p.length:0))/9)}return out}
 // Fuer Tests und Bilder: Dreiecke aller Wege im Stil s
 function wegDreiecke(X,s){const s0=stil,out={};stil=s||stil;try{for(const ty in W2)for(const a of W2[ty])for(const c of['',...W3[a]]){const F=form(X,ty,c?3:2,0,a,c);out[ty+' '+a+(c?'+'+c:'')]=F.n}}finally{stil=s0}return out}
 return{VIER,GROB,gros,X:{k:()=>K,C,kast,saeule,dreh,rund,kugel,leucht,flamme,EISF,kristall,stachel,nagelring,standarte,wimpel,band,armbrust,teller,balken,aus,keil,schlauch,rad,blitz,schwert,um,TAU,WF},netze,lebe,form,modell,dreiecke,GR,W2,W3,WF,wege,wegDreiecke,FUNK,stil:v=>{if(v==='a'||v==='b'){stil=v;store.set('davud_bauform',v)}return stil}}})();
