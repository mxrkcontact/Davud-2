// Fallen Thrones - ENTWICKLUNGEN VOLTAR (8): sechs Figuren, Bewegungen und Effekte. NUR BILD. Regeln: evo_voltar.js, Erklaerung der Felder: evo3d.js
// =====================================================================================
// 1A STURMKUGELN  1B EXPLOSIVLADUNG  |  2A GEWITTERFRONT  2B BLITZFAUST  |  3A DONNERGOTT  3B STURMHERZ
// MUSTER fuer die anderen Helden: gemeinsame Koerperteile oben (gesicht, rumpf, hose, arm, bein), darunter je Form nur, was sie ausmacht. Eigene Knochen: FR bis FR+10 (nur ohne Umhang)
// =====================================================================================
EVO3.neu(8,(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK)return{};
 const B=NEULOOK.BK,{W,WB,TAU,S2,cos,sin,an,ton,ARM,BEIN,dreh,kug,rohr,zacke,kreis,XV}=B,{HIP,CH,HD,CAP,CRE,ZUS,rot,orte,add,ap,mm,mul}=W,FR=CAP+4,AUG=ZUS+7,EIN=[[1,0,0],[0,1,0],[0,0,1]];
 const gross=(M,f)=>[mul(M[0],f),mul(M[1],f),mul(M[2],f)],klein=(f,F,o=[0,0,0])=>orte(o,gross(EIN,f),F);   // klein: baut F verkleinert, um den Knochen (oder um o)
 // ---------------------------------------------------------- KOERPERTEILE
 // Zackiger Blitz durch die Punkte L, leuchtet
 const blz=(b,L,r,c)=>{an(b,2);rohr(L,L.map((_,i)=>i===L.length-1?.05:r*(1-i/L.length*.45)),c,4)};
 const wolke=(b,L,g=.05)=>{an(b,g);for(const[x,y,z,r,c]of L)kug(x,y,z,r,r*.86,r,c,{n:9,m:6,sh:[.66,1.18]})};
 // Voltars Kopf: wuchtige Stirn, Haarkamm, schwerer Bart. o: haut, bart, bart2, iris, glut (Bartspitzen leuchten), kamm (false = keiner)
 function gesicht(o){const E={x:.3,y:6,z:0,rx:6.3,ry:6.3,rz:6.1},{haut,bart,bart2}=o;an(HD);W.kopf(E,haut,{kinn:[1.6,3],nase:1.05,wange:ton(haut,.72)});dreh([[-2,4],[1,4.2]],{c:haut,n:8});
  an(AUG);for(const s of S2)W.blick(E,s,{z:2.6,y:5.8,w:1.45,h:1,iris:o.iris,schraeg:.42,lid:'#2a1008',hoehle:ton(haut,.5)});
  an(HD);for(const s of S2){rohr([WB.auf3(E,s*.5,7,.5),WB.auf3(E,s*2.6,8.1,1.1),WB.auf3(E,s*5,8.7,.5)],[1.25,1.35,.2],bart2,5);kug(-.4,5.6,s*6,1.3,1.9,.9,haut,{n:7,m:4})}
  if(o.kamm!==false)for(let i=0;i<6;i++){const a=.5+i*.36,c=cos(a),d=sin(a);for(const s of i%2?[0]:S2)zacke([E.x+c*5.9,E.y+d*5.9,s*1.1],[E.x+c*8.4-.8,E.y+d*8.6,s*1.5],[E.x+c*9.6-4.2,E.y+d*11.4,s*1.7],1.9,i%2?bart2:bart)}
  if(o.kamm!==false&&o.glut){an(HD,2);for(let i=1;i<6;i+=2){const a=.5+i*.36,c=cos(a),d=sin(a);rohr([[E.x+c*9-2.6,E.y+d*9.9,0],[E.x+c*10-5.4,E.y+d*12.8,0]],[.9,.05],o.glut,4)}an(HD)}
  kug(1.8,-.4,0,5.6,4.2,5.6,bart,{n:10,m:5,sh:[.75,1.05],e:.9});for(const s of S2){an(HD);rohr([[.6,7.4,s*5.9],[2,4,s*6.1],[3.8,.6,s*5]],[1,1.9,1.7],bart,5);rohr([[6.9,3.2,s*.4],[6.6,2.2,s*2.6],[5.6,-1,s*4.4],[5.2,-4.6,s*4.4]],[1,1.5,1.1,.06],ton(bart,.92),5);zacke([4.6,-1.4,s*4],[8.2,-5,s*5.6],[8.8,-10,s*5.8],2.2,bart2);if(o.glut){an(HD,2);rohr([[8.6,-7.6,s*5.75],[8.9,-11.4,s*5.85]],[1,.05],o.glut,4)}}
  an(HD);W.strang(bart,bart2,[2.4,4.6],v=>v>.94?.06:1.12-.8*v,{n:6,welle:.12});return E}
 // Eisenreif mit Stirnstein
 function reifen(E,c,c2,li){an(HD,1);dreh([[9.2,6,5.9],[10.4,5.5,5.4]],{c,n:12,auf:1});orte(WB.auf3(E,0,9.7,.3),rot(0,1.06,0),()=>dreh([[-.5,2.1,2.6],[.6,1.7,2.2]],{c:c2,n:6}));an(HD,2);kug(...WB.auf3(E,0,9.7,.9),.8,1,1,li,{n:6,m:3})}
 function rumpf(o){an(HIP);dreh([[-3.6,5,6],[-.5,6.2,7.2],[3.4,6.2,7.2]],{c:o.hose,n:12});an(HIP,.3);dreh([[.4,6.7,7.7],[3,6.7,7.7]],{c:o.gurt,n:12,auf:1});an(HIP,1);orte([7,1.7,0],XV,()=>dreh([[-.6,2.9],[.6,2.7]],{c:o.gold,n:8,e:.8}));an(HIP,2);kug(7.8,1.7,0,.5,1.4,1.4,o.li,{n:7,m:4});
  an(CH,o.gl||0);dreh([[-2,6,7],[1.4,7.2,8],[5,7.4,8.8],[8.6,6.8,9],[11,5,7],[12.4,3,3.8]],{c:o.hemd,n:14})}
 function arm(a,f,s,o){an(a);kug(0,.7,0,3.9,3.4,3.9,o.haut,{n:9,m:4});dreh([[1,3.3],[4,3.5],[7.4,2.6]],{c:o.haut,n:9});an(f);dreh([[-.6,2.7],[2.6,2.9]],{c:o.haut,n:8});an(f,1);dreh([[.6,3.4],[2,4.6],[7.4,4.2]],{c:o.stulpe,n:10,e:.9});dreh([[1.4,4.9],[2.8,4.9]],{c:o.gold,n:10})}
 function bein([t,s,f],o){an(t);dreh([[-1,3.9],[2,4.2],[6.4,3.4]],{c:o.hose,n:9});an(s);kug(0,0,0,3.3,3.1,3.3,o.hose,{n:7,m:4});dreh([[1,3.3],[3,3.9],[6.2,3.4]],{c:o.stiefel,n:9});an(s,.9);dreh([[1,4],[2.4,4.2]],{c:o.gold,n:9,auf:1});an(f);dreh([[-2.6,5,3.4,1.5],[-1.5,5.2,3.6,1.5],[.6,3.8,3.2,.6],[2.4,3.1,3.1,0]],{c:o.stiefel,n:11,e:.9});an(f,1);dreh([[-2.4,2.6,3,4.2],[-.8,2.4,2.9,4],[.2,1.2,1.8,3.4]],{c:o.kappe,n:8,e:.9})}
 // Stahlfaust mit vier Knoecheln. m = Groesse
 function faust(h,s,o,m=1){an(h,.9);kug(0,4.4,0,5.7*m,5.2*m,6*m,o.stahl,{n:11,m:6,e:.72});an(h,1);dreh([[-1.6,4.7*m,4.9*m],[.4,5*m,5.2*m]],{c:o.gold,n:11,e:.9});for(let i=0;i<4;i++)kug(0,4.4+4.4*m,(i-1.5)*3*m,2.7*m,1.9*m,1.5*m,i%2?o.hell:o.stahl,{n:6,m:4,e:.8});orte([2.6,4.6,-s*5.6*m],rot(s*.5,0,-s*.4),()=>kug(0,0,0,2.2*m,3.4*m,1.9*m,o.hell,{n:7,m:4,e:.85}))}
 // Spule: Kegel aus Kupferringen mit leuchtender Spitze, in y-Richtung
 function spule(h,r,o,n=4){W.GL=1;dreh([[-1,r],[1,r*.86],[h,r*.46]],{c:o.stahl,n:8});for(let i=0;i<n;i++){const y=1.4+i*(h-2)/n,q=r*(1.2-.5*y/h);dreh([[y-.6,q],[y+.5,q]],{c:o.kupfer,n:9})}W.GL=2;kug(0,h+r*.7,0,r*.85,r*.85,r*.85,o.li,{n:9,m:6});W.GL=1}

 // ---------------------------------------------------------- 1A STURMKUGELN: ein stehender Kupferreif im Ruecken, darauf kreisen sechs Blitzkugeln. Spulen auf Schultern und Armen
 function*f1a(q){B.SP=q?1:.84;const li=ton('#5fe4ff',1.3),we=ton('#e6fbff',1.3),o={haut:'#e8a880',bart:'#e0662a',bart2:'#a83a18',iris:'#3fd8ff',hemd:'#1f5f8c',hose:'#1c2c4a',gurt:'#6a3c20',gold:'#f0b838',li,stulpe:'#3f5f92',stiefel:'#6a3c20',kappe:'#8fb2dc',stahl:'#6f94c6',hell:'#c8e2ff',kupfer:'#e88a3c'};
  rumpf(o);an(CH,.8);dreh([[1,7.7,8.7],[5,7.9,9.4],[9,7.1,9.4]],{c:o.stulpe,n:11,auf:1,a0:-1.1,a1:1.1});an(CH,1);orte([8,5.4,0],XV,()=>{dreh([[-.8,3.4],[.5,3.4],[.7,2.4]],{c:o.kupfer,n:12});W.GL=2;kug(0,.6,0,2.3,1.3,2.3,li,{n:10,m:5})});yield;
  const E=gesicht(Object.assign({glut:li},o));reifen(E,o.stulpe,o.gold,li);yield;
  for(const[a,f,h,s]of ARM){arm(a,f,s,o);an(a,.9);dreh([[-2.6,3,3.2,0,s*.8],[-1,5.4,5.6,0,s],[1.4,5.8,5.9,0,s]],{c:o.stulpe,n:10,e:.8});an(a,1);dreh([[.8,6,6.1,0,s],[1.8,5.8,5.9,0,s]],{c:o.kupfer,n:10,auf:1});
   orte([0,-2,s*1.4],rot(0,0,s*2.7),()=>spule(6,2.6,o,3));an(f,1);for(const y of[3.8,5.4,7])dreh([[y-.6,5.3],[y+.6,5.3]],{c:o.kupfer,n:11});
   faust(h,s,o);an(h,2);for(const x of S2)rohr([[x*5.5,1.4,-1.9],[x*6,4.4,0],[x*5,7.2,1.9]],[.6,.8,.5],li,4);kug(0,4.4,s*6,2.4,2.4,.9,li,{n:9,m:4});yield}
  for(const b of BEIN)bein(b,o);yield;
  // Reif mit Kugeln (dreht sich auf FR), Halterung an der Brust
  an(CH,.8);dreh([[0,2.6,4,-7.2],[8,2.8,4.4,-7.2]],{c:o.stulpe,n:8,e:.7});for(const s of S2)rohr([[-7,7,s*2],[-9.4,7.8,s*2.8]],[1.3,1],o.kupfer,5);
  an(FR,1);kreis(0,0,0,16,1.15,o.kupfer,0,TAU,26,6);kreis(0,0,0,13.2,.5,o.gold,0,TAU,22,4);kug(0,0,0,1.6,3.4,3.4,o.stahl,{n:9,m:4});for(let i=0;i<3;i++){const a=i/3*TAU+.5;rohr([[0,sin(a)*3,cos(a)*3],[0,sin(a)*15,cos(a)*15]],.7,o.stahl,4)}
  for(let i=0;i<6;i++){const a=i/6*TAU,y=sin(a)*16,z=cos(a)*16;an(FR,2);kug(0,y,z,3.3,3.3,3.3,li,{n:10,m:6});kug(1.1,y,z,2.6,2.2,2.2,we,{n:8,m:5});an(FR,1);orte([0,y,z],rot(0,0,a),()=>dreh([[-.7,3.8],[.7,3.8]],{c:o.kupfer,n:9,auf:1}))}}

 // ---------------------------------------------------------- 1B EXPLOSIVLADUNG: Pulverfaesser auf dem Ruecken, Bomben als Faeuste, Patronengurt, Schweissbrille
 function*f1b(q){B.SP=q?1:.84;const li=ton('#ff8a1e',1.35),gl=ton('#ffe07a',1.35),o={haut:'#dc9468',bart:'#d8481c',bart2:'#7a2210',iris:'#ffa020',hemd:'#4a2a2c',hose:'#2c2228',gurt:'#7a4a22',gold:'#f0a828',li,stulpe:'#5a4a4c',stiefel:'#54301c',kappe:'#a89890',stahl:'#3a3238',hell:'#6c5e64',kupfer:'#d8743a'};
  const lunte=(b,L)=>{an(b);rohr(L,.7,'#c8a878',4);const e=L[L.length-1];an(b,2);kug(...e,1.7,1.7,1.7,gl,{n:7,m:4});for(let i=0;i<5;i++){const a=i/5*TAU;rohr([e,[e[0]+cos(a)*3.4,e[1]+1.6+(i%2)*1.8,e[2]+sin(a)*3.4]],[.7,.05],i%2?gl:li,4)}};
  const fass=(b,x,y,z,r,h)=>orte([x,y,z],EIN,()=>{an(b);dreh([[-h,r*.82],[-h*.4,r],[h*.4,r],[h,r*.82]],{c:'#a3282a',n:13,sh:[.78,1.12]});an(b,1);for(const k of[-.72,0,.72])dreh([[h*k-.8,r*1.03],[h*k+.8,r*1.03]],{c:'#3a3238',n:13,auf:1});an(b);dreh([[h*.98,r*.66],[h*1.06,r*.6]],{c:'#5e331c',n:9})});
  rumpf(o);an(CH);rohr([[4,11.6,6.4],[7.8,6.4,1.6],[7.2,1,-4],[2,-1,-7.4]],1.6,o.gurt,5);for(let i=0;i<5;i++){const u=i/4,x=5.4+2.8*sin(u*2.6),y=10-u*8.6,z=5-u*8.6;an(CH,.6);kug(x+.8,y,z,1.7,1.7,1.7,o.stahl,{n:8,m:5});an(CH,2);kug(x+2.1,y+.5,z,.55,.6,.6,li,{n:5,m:3})}yield;
  const E=gesicht(Object.assign({glut:li},o));an(HD,.4);dreh([[8.9,6.2,6.1],[10.3,5.7,5.6]],{c:o.gurt,n:12,auf:1});for(const s of S2)orte([5,10.4,s*2.6],rot(s*-.4,.5,0),()=>orte([0,0,0],XV,()=>{an(HD,1);dreh([[-1,2.4],[1,2.4],[1.1,1.8]],{c:o.kupfer,n:11,auf:1});an(HD,2);dreh([[.3,1.9],[.8,.1]],{c:li,n:9})}));yield;
  for(const[a,f,h,s]of ARM){arm(a,f,s,o);an(a,.7);dreh([[-3,2.6,2.8,0,s*.8],[-1.4,5.2,5.4,0,s],[1.4,5.8,5.9,0,s]],{c:o.stahl,n:9,e:.8});an(a,1);for(const w of[-1,0,1])rohr([[w*2.4,-1.4,s*3.6],[w*3.4,-5,s*6]],[1.2,.06],o.kappe,5);
   // Bombe: schwarze Kugel, gluehende Risse, Kappe mit Lunte
   an(h,.7);kug(0,4.6,0,6.8,6.6,6.8,'#28242c',{n:15,m:10,sh:[.8,1.2]});an(h,1);dreh([[-2.6,4.6],[-.6,5.4],[.4,5.2]],{c:o.kupfer,n:12});for(let i=0;i<4;i++){const c=i*1.571+.5;blz(h,[[cos(c)*5,.4,sin(c)*5],[cos(c+.3)*6.9,3.4,sin(c+.3)*6.9],[cos(c-.1)*6.95,5,sin(c-.1)*6.95],[cos(c+.25)*5.7,8.6,sin(c+.25)*5.7]],.62,li)}
   an(h,.8);for(let i=0;i<3;i++)kug(5.4,6.8-i*2.6,-s*1,2.2,1.4,3.4,o.haut,{n:7,m:4});an(h,1);orte([-2.4,9.6,s*3.6],rot(0,.3,s*.5),()=>dreh([[-1,2.2],[1.6,2]],{c:o.kupfer,n:9}));lunte(h,[[-2.8,10.4,s*4.2],[-3.8,12.2,s*4.6],[-3.4,13.8,s*3.6]]);yield}
  for(const b of BEIN)bein(b,o);yield;
  fass(CH,-11,6,0,6,8.6);yield;for(const s of S2)fass(CH,-8.8,10.8,s*8,3.5,5.2);an(CH,.3);for(const y of[2.6,10.4])rohr([[-5,y,-7],[-12,y+.4,-7],[-17.4,y,0],[-12,y+.4,7],[-5,y,7]],.9,o.gurt,4);
  lunte(CH,[[-11,14.8,0],[-12,17.6,1.4],[-10.4,19.8,2]]);for(const s of S2)lunte(CH,[[-8.8,15.8,s*8],[-9.8,18,s*8.8]]);
  an(CH,2);orte([-16.7,6.2,0],EIN,()=>{for(const[y,z]of[[2.4,0],[-1.4,-2],[-1.4,2]])kug(0,y,z,.8,1.7,1.7,li,{n:6,m:3})})}

 // ---------------------------------------------------------- 2A GEWITTERFRONT: Trommelkranz hinter den Schultern, Kragen und Schurz aus Gewitterwolken, Blitzhoerner
 function*f2a(q){B.SP=q?.8:.68;const li=ton('#c08aff',1.35),we=ton('#f0dcff',1.3),w1='#3a3664',w2='#5a5494',w3='#8c86c8',w4='#cfcaf0',o={haut:'#7a6cc0',bart:'#ece4ff',bart2:'#a898e0',iris:'#ffe36a',hemd:'#6a5cb0',hose:'#241f48',gurt:'#3a2a6a',gold:'#f2bc3c',li,stulpe:'#322c5c',stiefel:'#322c5c',kappe:'#f2bc3c',stahl:'#4a4480',hell:'#b8b0ec'};
  rumpf(o);an(CH);for(const s of S2)kug(5.2,7,s*3.8,3,2.8,3.8,o.haut,{n:10,m:6});for(const y of[3.4,.8])for(const s of S2)kug(6,y,s*1.8,1.7,1.3,1.8,o.haut,{n:7,m:4});blz(CH,[[8.4,10,-3],[9,7,.4],[9.2,6.4,-1.6],[8.6,2.4,1.4]],.8,li);
  wolke(HIP,[[3.4,-1.6,4,4.4,w1],[3.4,-1.6,-4,4.4,w1],[5.4,-1.8,0,4,w2],[-3.6,-1.4,4,4.6,w1],[-3.6,-1.4,-4,4.6,w1],[0,-2,6.6,3.8,w2],[0,-2,-6.6,3.8,w2],[-6,-2,0,4,w2]]);for(let i=0;i<7;i+=q?1:2){const a=i/7*TAU,l=5+((i*4)%5);blz(HIP,[[cos(a)*5,-4,sin(a)*6],[cos(a)*5.8,-4.6-l*.5,sin(a)*6.2],[cos(a)*4.8,-5-l*.55,sin(a)*6.4],[cos(a)*5.6,-5-l,sin(a)*6.8]],.6,li)}yield;
  const E=gesicht(Object.assign({glut:li},o));reifen(E,o.gold,o.gold,li);for(const s of S2){blz(HD,[[2,10.4,s*3.4],[3.2,12.6,s*6],[1.6,13.2,s*5.2],[2.8,16,s*7.8],[1.2,16.4,s*7],[2,19.4,s*8.6]],1.4,li)}yield;
  klein(.9,()=>wolke(CH,[[4.4,10.8,6,4.4,w2],[4.4,10.8,-6,4.4,w2],[-2,12.4,8,5.2,w3],[-2,12.4,-8,5.2,w3],[-7,11,3.6,5.4,w2],[-7,11,-3.6,5.4,w2],[1.8,13,8.6,3.4,w4],[1.8,13,-8.6,3.4,w4],[-5,14.6,6,3.4,w4],[-5,14.6,-6,3.4,w4]]));yield;
  for(const[a,f,h,s]of ARM){arm(a,f,s,o);wolke(a,[[0,-.6,s*.6,4.6,w2],[-2.2,-2.4,s*2,3,w4],[2.6,1.6,s*1,2.8,w3]]);faust(h,s,o,1.02);wolke(h,[[2,-.6,s*3.2,2.6,w3],[-2.6,0,s*2.6,2.9,w2],[-1.4,-.6,-s*3.2,2.7,w2],[3.2,0,-s*1.6,2.4,w4]]);blz(h,[[4,8.6,s*2],[6,10.4,0],[5.2,10.8,-1],[6.6,13,-s*1.4]],.9,li);an(h,2);for(const z of[-3,0,3])kug(0,10.6,z,1.9,.9,.8,li,{n:6,m:3});yield}
  for(const b of BEIN)bein(b,o);yield;
  // Trommelkranz auf FR: ein Bogen aus Gold, sieben Trommeln mit leuchtendem Fell
  an(FR,1);kreis(0,0,0,19,.95,o.gold,-.75,TAU/2+.75,24,5);if(q)kreis(0,0,0,21.6,.5,'#a8701e',-.7,TAU/2+.7,22,4);
  for(let i=0;i<7;i++){const a=-.62+i/6*(TAU/2+1.24),y=sin(a)*20.4,z=cos(a)*20.4;orte([0,y,z],XV,()=>{an(FR,.3);dreh([[-2.6,3.6],[0,4.5],[2.6,3.6]],{c:i%2?'#8a2a5c':'#5a2a8c',n:11,sh:[.8,1.1]});an(FR,1);for(const k of[-2.4,2.4])dreh([[k-.5,4.1],[k+.5,4.1]],{c:o.gold,n:11,auf:1});an(FR,2);dreh([[2.6,3.5],[2.9,.1]],{c:we,n:10});an(FR,.2);dreh([[2.95,1.7],[3.1,.1]],{c:w1,n:7})});if(i%3===1)yield}
  an(CH,1);for(const s of S2)rohr([[-6,8,s*3],[-9.8,9.4,s*6]],[1.4,1],o.gold,5)}

 // ---------------------------------------------------------- 2B BLITZFAUST: zwei Rammhaemmer mit Kolben, Helm mit Sehschlitz, Motor im Ruecken. Kleine Beine, riesige Arme
 function*f2b(q){B.SP=q?1.1:.95;const li=ton('#ffd23a',1.35),we=ton('#fff6c0',1.3),gb='#f2b21c',dk='#2a2f3c',st='#7c879a',hl='#c4cede',o={haut:'#e0a078',bart:'#e0662a',bart2:'#a83a18',iris:'#ffd23a',hemd:'#3a4254',hose:'#232838',gurt:'#1c202c',gold:gb,li,stulpe:st,stiefel:'#3a4254',kappe:gb,stahl:st,hell:hl,kamm:false};
  rumpf(o);an(CH,.85);dreh([[-1,7.2,8.2],[3,8.2,9.2],[7.4,8.4,10.4],[10.6,6.6,9]],{c:gb,n:14,e:.88,auf:1});an(CH,.5);for(const s of S2)rohr([[8.4,9.4,s*2.4],[8.6,5,s*4.4],[7.6,.4,s*6]],[1.1,1.2,1],dk,4);an(CH,1);orte([8.6,5.6,0],XV,()=>{dreh([[-1,3.3],[.8,3.1],[.9,2.4]],{c:dk,n:8});W.GL=2;dreh([[.5,2.4],[1.2,.1]],{c:li,n:8})});yield;
  gesicht(o);an(HD,.9);dreh([[5.6,7.2,7,-.2],[8,7.3,7.1,-.2],[11.4,5.6,5.6,-.5],[13,2.6,2.6,-.6],[13.2,.1,.1,-.6]],{c:st,n:14});dreh([[5,7.6,7.4,-.2],[6.6,7.6,7.4,-.2]],{c:gb,n:14,auf:1});an(HD,.6);dreh([[6.4,8,7.4,-.2],[8.4,7.9,7.2,-.2]],{c:dk,n:9,auf:1,a0:-.9,a1:.9});an(HD,1);zacke([3,12.6,0],[-1,16.4,0],[-7,17,0],2.4,gb);for(const s of S2){kug(-.4,7,s*7.2,2.2,2.6,1.2,gb,{n:8,m:4});blz(HD,[[-1,9,s*7.6],[-2,12,s*9.2],[-3,12,s*8.4],[-4.2,15.8,s*9.8]],1.1,li)}yield;
  for(const[a,f,h,s]of ARM){an(a);dreh([[-1,3.4],[4,3.6],[7.6,2.9]],{c:o.haut,n:9});// Schultermotor
    klein(.84,()=>{an(a,.85);dreh([[-6,3.6,4,0,s*1.2],[-4.4,6.2,6.6,0,s*1.6],[1.6,7,7.2,0,s*1.8],[3,6.2,6.4,0,s*1.6]],{c:gb,n:11,e:.78});an(a,1);dreh([[1.4,7.3,7.5,0,s*1.8],[2.8,7,7.2,0,s*1.8]],{c:dk,n:11,e:.78,auf:1});for(const x of S2)orte([x*3,-5.4,s*2],rot(0,0,s*.35),()=>{an(a,.9);dreh([[-6,1.5],[0,1.7]],{c:st,n:7});an(a,2);dreh([[-6.6,1],[-5.9,1.2]],{c:li,n:6})})});
    an(f,.9);dreh([[-1,3.4],[.6,5.4],[5,5.8],[7.4,5.2]],{c:dk,n:11,e:.86});an(f,1);for(const w of[.785,2.356,3.927,5.498])rohr([[cos(w)*5.6,-1.6,sin(w)*5.6],[cos(w)*5.6,8.4,sin(w)*5.6]],1.15,hl,5);dreh([[2,6.4],[3.4,6.4]],{c:gb,n:11,auf:1});yield;
    // Hammerkopf: Achtkant, Stirnplatte, Warnstreifen
    klein(.77,()=>{an(h,.9);dreh([[-2.4,6.6],[-1,8.4],[8.4,8.6],[9.6,7.8]],{c:st,n:8,e:.8,sh:[.82,1.1]});an(h,1);dreh([[9.4,8],[10.8,8.9],[13,8.9],[14,7.6]],{c:hl,n:8,e:.8});for(const y of[.2,7])dreh([[y-.9,8.95],[y+.9,8.95]],{c:gb,n:8,e:.8,auf:1});for(let i=0;i<8;i++){const w=i/8*TAU+.39;an(h,.4);rohr([[cos(w)*8.4,2,sin(w)*8.4],[cos(w+.3)*8.4,5.4,sin(w+.3)*8.4]],[1,1],i%2?dk:gb,4)}
    an(h,2);orte([0,14,0],EIN,()=>{for(const z of S2)blz(h,[[-4.6,.2,z*1],[-1,.5,z*3.4],[.6,.5,z*.6],[4.8,.2,z*3]],.75,li);kug(0,.2,0,2.2,.8,2.2,we,{n:8,m:3})});for(const x of S2)kug(x*8.4,3.6,0,.8,1.6,2.4,li,{n:7,m:4})});yield}
  for(const b of BEIN)bein(b,o);an(CH,.8);dreh([[-1,3.6,6.4,-8.4],[9,4,7,-8.4],[11,3,6,-8.4]],{c:dk,n:9,e:.7});for(const s of S2){an(CH,1);rohr([[-9.6,3,s*4],[-11.8,6,s*5],[-11.2,12,s*6.2],[-12,16,s*6.8]],[1.7,1.7,1.7,2],hl,7);an(CH,2);kug(-12.1,16.4,s*6.8,1.5,.7,1.5,li,{n:7,m:3});an(CH,1);for(const y of[2,5,8])dreh([[y-.6,1.4,2.6,-11.4,s*2],[y+.6,1.4,2.6,-11.4,s*2]],{c:gb,n:7})}}

 // ---------------------------------------------------------- 3A DONNERGOTT: kein Fuss beruehrt mehr den Boden. Wolkenschweif statt Beine, Rad aus acht Blitzen, Krone und Bart aus Licht
 function*f3a(q){B.SP=q?.8:.58;const li=ton('#7ad2ff',1.35),we=ton('#f2fcff',1.35),go='#ffc83a',go2='#b8761a',haut='#4c6ad0',h2='#6c8cf0',w1='#2c3866',w2='#48589a',w3='#8ea4dc',w4='#e2ecff';
  // Becken: Goldguertel, Lendentuch aus Wolken
  an(HIP);dreh([[-4,5.6,6.4],[0,6.6,7.6],[3.6,6,7]],{c:haut,n:12});an(HIP,1);dreh([[-.6,7.1,8.1],[2.8,6.9,7.9]],{c:go,n:14,auf:1});orte([7.4,1.2,0],XV,()=>{dreh([[-.8,3.8],[.8,3.6]],{c:go2,n:10});W.GL=2;kug(0,.9,0,2.6,1,2.6,li,{n:9,m:4})});klein(.84,()=>{for(const s of S2)rohr([[5,-.4,s*5.6],[6.4,-5,s*6.6],[5,-11,s*6.4]],[2.2,2,.1],go,5); wolke(HIP,[[3.6,-3.4,3.4,5,w2],[3.6,-3.4,-3.4,5,w2],[-3.6,-3,4,5.4,w1],[-3.6,-3,-4,5.4,w1],[0,-3.6,7,4.4,w3],[0,-3.6,-7,4.4,w3],[-7,-3,0,4.4,w3],[6.6,-4.2,0,3.8,w4]])});yield;
  // Schweif: fuenf Glieder
  for(let i=0;i<5;i++){const r=[6.6,5.6,4.4,3.1,1.9][i],k=FR+1+i;wolke(k,[[0,0,0,r,i%2?w2:w1],[r*.55,-.6,r*.62,r*.62,w3],[r*.5,-.6,-r*.66,r*.6,w2],[-r*.7,.2,r*.3,r*.6,i%2?w4:w2]]);an(k,2);const P=[];for(let j=0;j<=6;j++){const a=j/6*5.2+i*1.3;P.push([cos(a)*r*1.12,2.4-j*.8+(j%2?1:-1),sin(a)*r*1.12])}if(q)rohr(P,P.map((_,j)=>.62*(1-j/8)),i%2?we:li,4);if(i===1||i===3)yield}
  yield;
  // Brust: nackt, goldene Brustplatte mit Blitz
  klein(.92,()=>{an(CH);dreh([[-2,5.6,6.6],[1.4,6.8,7.8],[5,8,9.8],[8.6,7.6,10.4],[11.4,5,7.4],[13,3.2,4]],{c:haut,n:16});for(const s of S2)kug(5.4,7.2,s*4.2,3.2,3,4.2,h2,{n:11,m:6});for(const y of[3.2,.4])for(const s of S2)kug(6-(3-y)*.2,y,s*2,1.8,1.4,2,h2,{n:8,m:4});for(const s of S2)blz(CH,[[6.6,-1,s*5],[8,1.6,s*4.4],[7.4,2,s*6],[8.4,5,s*6.6]],.6,li);
  an(CH,1);dreh([[9.4,8.6,11],[11.6,6.8,9],[13.4,4.6,5.4]],{c:go,n:16,auf:1});dreh([[8.8,8.7,11.1],[9.8,8.8,11.2]],{c:go2,n:16,auf:1});blz(CH,[[9.4,12.4,-2.6],[10.4,8,1.4],[10.6,7.4,-1.4],[9.6,1.8,1.4]],1.5,we)});yield;
  // Kopf: Bart und Haar aus Licht, Krone mit fuenf Blitzen
  const E={x:.3,y:6,z:0,rx:6.3,ry:6.3,rz:6.1};an(HD);W.kopf(E,haut,{kinn:[1.6,3],nase:1.05,wange:ton(haut,.75)});dreh([[-2,4],[1,4.2]],{c:haut,n:8});an(AUG);for(const s of S2)W.blick(E,s,{z:2.6,y:5.8,w:1.7,h:1.15,iris:'#bff4ff',schraeg:.5,lid:'#141c3c',hoehle:'#22306c'});
  an(HD,2);for(const s of S2)rohr([WB.auf3(E,s*.5,7.2,.6),WB.auf3(E,s*2.8,8.6,1.2),WB.auf3(E,s*6,10.6,1.4)],[1.1,1.3,.05],we,4);
  an(HD);kug(1.8,-.4,0,5.2,4,5.2,'#bfe2ff',{n:10,m:5,sh:[.8,1.1]});for(const s of S2){blz(HD,[[2,4,s*6],[5,-1,s*6.4],[3.6,-1.6,s*7],[6,-7.4,s*7.4]],1.8,li);blz(HD,[[6.8,3,s*1],[8,-.6,s*4.6],[6.6,-1,s*4],[9.4,-8,s*5.4]],1.7,we)}blz(HD,[[6.4,-1,0],[9.4,-6,1.4],[7.6,-6.6,-1],[9.4,-12,.2]],2,li);
  for(let i=0;i<4;i++){const r=2.9-i*.55;an(CRE+i,2);dreh([[-3.6,r*.4,r*.7],[0,r*.8,r*1.3],[1.4,r*.6,r]],{c:i%2?we:li,n:7})}yield;
  an(HD,1);dreh([[8.6,6.9,6.7],[10.8,6.6,6.4]],{c:go,n:15,auf:1});for(let i=0;i<5;i++){const w=(i-2)*.72,c=cos(w),d=sin(w),h=[3.4,4.2,5.2,4.2,3.4][i];an(HD,1);orte([c*6.6,10,d*6.5],rot(-w,0,0),()=>{dreh([[-1.4,1,1.7],[1.4,.8,1.5],[3.6,.1,.1]],{c:go,n:5})});blz(HD,[[c*6,11,d*6],[c*7.2,11+h*.42,d*7.4],[c*6,11+h*.5,d*6.2],[c*7.2,11+h,d*8]],1.3,i%2?li:we)}
  for(let i=0;i<5;i++){const w=2+i*.57;blz(HD,[[cos(w)*5.4,9,sin(w)*5.4],[cos(w)*7.4-.8,11+(i%2),sin(w)*7],[cos(w)*7-1.4,10.4,sin(w)*6.4],[cos(w)*9.6-1.8,13+(i%2)*2,sin(w)*8.8]],1.4,i%2?li:we)}yield;
  for(const[a,f,h,s]of ARM){an(a);kug(0,.7,0,4.4,4,4.4,haut,{n:10,m:6});dreh([[1,3.8],[4,4],[7.4,2.9]],{c:haut,n:10});blz(a,[[3.6,-1,s*2],[4.4,2,s*1],[3.8,2.4,s*2.6],[3.6,6,s*1]],.6,li);
   // schwebende Schulterplatten mit Blitzdornen
   klein(.8,()=>{an(a,1);dreh([[-7.4,1.4,1.8,0,s*3],[-6,5.4,5.8,0,s*3.4],[-3,7,7.4,0,s*4],[-1.4,7,7.4,0,s*4]],{c:go,n:12,e:.85,auf:1});dreh([[-2,7.4,7.8,0,s*4],[-.8,7.3,7.7,0,s*4]],{c:go2,n:12,e:.85,auf:1});for(const x of[-1,0,1])blz(a,[[x*3,-6,s*4.6],[x*4,-8.4,s*6.4],[x*3.4,-9,s*5.4],[x*4.6,-12+Math.abs(x)*2,s*7]],1.3,x?li:we)});
   an(f);dreh([[-.6,2.9],[2.6,3.2]],{c:haut,n:9});an(f,1);dreh([[.6,3.8],[2,5.2],[7.6,4.6]],{c:go,n:12,e:.9});dreh([[1.2,5.6],[2.6,5.6]],{c:go2,n:12,auf:1});an(f,2);dreh([[4,5.35],[5,5.3]],{c:li,n:12,auf:1});
   an(h,2);kug(0,4.4,0,5.4,5.2,5.6,li,{n:12,m:8,sh:[.86,1.1]});kug(1.2,5.2,0,4.6,4.2,4.8,we,{n:10,m:6});for(let i=0;i<4;i++)kug(.6,8.8,(i-1.5)*3,2.5,1.9,1.4,i%2?we:li,{n:6,m:4});an(h,1);dreh([[-1.8,4.9],[.2,5.4]],{c:go,n:12});if(q)for(let i=0;i<4;i++){const w=i*1.571+.4;blz(h,[[cos(w)*4.8,3,sin(w)*4.8],[cos(w)*6.6,5.6,sin(w)*6.6],[cos(w)*5.9,6.4,sin(w)*5.9],[cos(w)*6.4,9.6,sin(w)*6.4]],.7,li)}yield}
  // Blitzrad auf FR: nur der Reif, innen offen. Im Spiel sieht man ihn meist von hinten, Ruecken und Haare muessen frei bleiben
  const R=12.4;an(FR,1);kreis(0,0,0,R,.95,go,0,TAU,28,6);yield;for(let i=0;i<8;i++){const a=i/8*TAU,L=i%2?4:5.4,p=(r,d)=>[0,sin(a+d)*r,cos(a+d)*r];blz(FR,[p(R-.4,0),p(R-.4+L*.45,.1),p(R-.4+L*.42,-.05),p(R-.4+L,.04)],1.6,i%2?li:we);an(FR,1);kug(...p(R,0),1.4,1.7,1.7,go,{n:7,m:4});an(FR,2);kug(1.1,...p(R,0).slice(1),.9,1,1,li,{n:6,m:3})}}

 // ---------------------------------------------------------- 3B STURMHERZ: ein laufendes Kraftwerk. In der offenen Brust schlaegt das Herz des Sturms, Voltar steckt oben im Kragen, Greifer statt Haenden
 function*f3b(q){B.SP=q?.95:.78;const li=ton('#ff4ac8',1.35),we=ton('#ffd0f4',1.35),vi=ton('#a04aff',1.3),p1='#2c2042',p2='#4a3870',p3='#7a66a8',hl='#cabcec',ku='#e07a50',o={haut:'#dc9a80',bart:'#ff6a3a',bart2:'#b02a3a',iris:'#ff5ad0'};
  const KF=.79;   // Panzer eng am Koerper: alles an der Brust um diesen Faktor
  klein(.8,()=>{an(HIP,.7);dreh([[-6,5,6],[-2,8.4,9.6],[2.4,9,10.4]],{c:p1,n:12,e:.85});an(HIP,1);dreh([[-1.4,9.1,10.4],[1,9.6,11]],{c:ku,n:12,e:.85,auf:1});for(const s of S2){an(HIP,.9);kug(0,-2.4,s*8.4,4.4,4.4,3,p2,{n:9,m:5});an(HIP,2);kug(0,-2.4,s*11,2,2,.7,vi,{n:7,m:3})}});yield;
  // Kessel: hinten geschlossen, vorn offen
  klein(KF,()=>{an(CH,.85);dreh([[-3,8,9],[0,11.4,12.6],[6,13,14.4],[12,11.6,13.4],[16,7.6,9.6]],{c:p2,n:18,a0:.62,a1:TAU-.62,sh:[.74,1.14]});an(CH,.3);dreh([[-2,7.4,8],[6,10.4,11.4],[14,8,9]],{c:'#160c24',n:10})});yield;
  klein(KF,()=>{an(CH,1);orte([9.6,6.4,0],XV,()=>{const n=16;dreh([[-2,8.6],[.6,9.4],[2,8.4],[2.2,7]],{c:p3,n,auf:1});dreh([[.4,9.7],[1.5,9.4]],{c:ku,n,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU+.39;W.GL=1;kug(cos(a)*8.6,1.7,sin(a)*8.6,1.1,.9,1.1,hl,{n:6,m:3})}})});yield;
  // Das Herz auf FR+6: schlaegt
  an(FR+6,2);for(const s of S2)kug(0,1.4,s*2.4,2.9,3.3,3.3,li,{n:11,m:7});dreh([[-6,.1,.1],[-3,2,2.6],[0,3,4.8],[1.6,2.8,5]],{c:li,n:11});kug(1.8,2.2,-1.4,1.7,1.5,1.6,we,{n:8,m:5});for(let i=0;i<6;i++){const a=i/6*TAU+.3;rohr([[0,sin(a)*4,cos(a)*4],[-.6,sin(a+.25)*6.4,cos(a+.25)*6.4],[.4,sin(a)*8.6,cos(a)*8.6]],[.75,.5,.3],i%2?we:vi,4)}yield;
  // Rippenklammern vor dem Herzen, Rohre
  klein(KF,()=>{for(const s of S2)for(const[y,k]of[[12.6,-.5],[6.4,0],[.4,.5]]){an(CH,1);rohr([[7.6,y,s*12],[14,y+k*1.6,s*9.4],[16,y+k*3.4,s*4.6]],[2,1.5,.08],hl,6)}for(const s of S2){an(CH,.8);rohr([[4,16,s*8],[-2,19,s*10],[-9,16,s*8]],[1.6,1.6,1.6],ku,6);an(CH,2);dreh([[2,.7,13.3],[3.4,.7,13.6]],{c:vi,n:12,auf:1,a0:.9,a1:TAU-.9});break}});yield;
  // Kopf im Stahlkragen, Glaskuppel nur als Reif angedeutet
  const E=gesicht(Object.assign({glut:li},o));reifen(E,p3,ku,li);an(HD,2);for(const s of S2)blz(HD,[[-2,10.4,s*4.4],[-2.8,13.2,s*6.6],[-4,13,s*5.8],[-4.4,16.8,s*7.2]],1.2,li);klein(KF,()=>{an(CH,1);dreh([[14,8.4,10],[17,9,10.4],[19.4,8.4,9.6]],{c:p3,n:14,auf:1,a0:1,a1:TAU-1});dreh([[18.8,8.7,9.9],[20,8.5,9.7]],{c:ku,n:14,auf:1,a0:1,a1:TAU-1})});yield;
  for(const[a,f,h,s]of ARM){klein(.78,()=>{an(a,.85);kug(0,-.6,s*1.4,8.4,7.6,8,p2,{n:13,m:8,sh:[.76,1.14]});an(a,1);dreh([[1.4,8.5,8.2,0,s*1.4],[3,8.2,7.9,0,s*1.4]],{c:ku,n:13,auf:1});for(const[x,l]of[[-3.6,8],[0,11],[3.6,8]])rohr([[x,-6,s*3],[x*1.3,-7-l*.5,s*6],[x*1.2-1,-7-l,s*6.6]],[2,1.5,.06],hl,6);an(a,2);kug(4.4,-1,s*7,2.4,2.4,1.6,li,{n:8,m:4});an(a,.4);dreh([[2,4],[8,3.6]],{c:p1,n:9})});yield;
   klein(.82,()=>{an(f,.85);dreh([[-1.4,4],[1,6.4],[5,7.2],[7.8,6.6]],{c:p2,n:12,e:.88});an(f,1);dreh([[1.2,7],[2.4,7.2]],{c:ku,n:12,auf:1});an(f,2);for(const y of[3.8,5.4])dreh([[y-.4,7.3],[y+.4,7.35]],{c:vi,n:12,auf:1})});
   // Greifer: Nabe mit leuchtender Handflaeche, vier Krallen
   klein(.66,()=>{an(h,.9);dreh([[-2,5.6],[.6,7],[3,6.6],[3.6,4.6]],{c:p3,n:11});an(h,2);kug(0,4,0,4,2,4,li,{n:10,m:5});kug(0,5.2,0,2.4,1.5,2.4,we,{n:8,m:4});for(let i=0;i<4;i++){const w=i/4*TAU+.785,c=cos(w),d=sin(w);an(h,1);rohr([[c*5.4,1.6,d*5.4],[c*9.4,5,d*9.4],[c*8.6,10.4,d*8.6],[c*3.6,14.4,d*3.6]],[2.3,2.1,1.6,.06],hl,6);an(h,.9);kug(c*9.2,5.2,d*9.2,2.2,2.2,2.2,p2,{n:7,m:4})}});yield}
  for(const[t,s,f]of BEIN){klein(.86,()=>{an(t,.8);dreh([[-1,5],[3,5.6],[6.6,4.6]],{c:p1,n:10});an(s,1);kug(.8,0,0,4.6,4.2,4.6,p3,{n:9,m:5});an(s,.85);dreh([[.6,4.6],[3.4,6],[7,5.4]],{c:p2,n:11,e:.88});an(s,2);kug(5.4,3.6,0,.8,1.8,1.4,vi,{n:6,m:3});an(f,.85);dreh([[-2.8,6.8,5.6,1],[-1.2,6.6,5.4,1],[1.4,4.6,4.4,0]],{c:p2,n:11,e:.85});an(f,1);for(const z of[-3.4,0,3.4])rohr([[5,-1,z],[8.6,-.8,z*1.2],[10.6,-2.7,z*1.3]],[2,1.7,.1],hl,5)});}yield;
  // Reaktortuerme auf dem Ruecken
  klein(KF,()=>{for(const s of S2)orte([-10.6,10,s*7],rot(0,-.22,s*.22),()=>{an(CH,.85);dreh([[-6,3.4],[0,4.4],[9,3.8],[11,3]],{c:p1,n:10});an(CH,1);for(const y of[-1,3.4,7.8])dreh([[y-.8,4.9],[y+.8,4.8]],{c:y===3.4?ku:p3,n:11});an(CH,2);dreh([[10.6,2.8],[14,3.2],[16.4,1.6],[19.6,.05]],{c:li,n:8,sh:[1.05,.9]});dreh([[10.8,1.6,1.6,.9],[15,1.7,1.7,.9],[17.4,.05,.05,.4]],{c:we,n:6})})});}

 // ---------------------------------------------------------- MASSE UND EIGENE KNOCHEN
 const mass=(s,w)=>s===3?(w?{hh:12.8,sh:[9.8,10.8],os:6.1,us:6.4,ha:12.2,bm:6,oa:7.1,ua:7.3,hw:4.1,ro:5.8,zier:false}:{hh:11.8,sh:[9.5,10],oa:7.1,ua:7.3,zier:false}):s===2&&w===1?{oa:7.1,ua:7.3,sh:[9.3,10],zier:false}:{zier:false};
 function zusatz(x,s,w,alt){alt();if(!x.s.bones)return;const an_=(v)=>add(x.cb,ap(x.Mc,v)),t=x.tk,art=x.art,los=art==='light'||art==='special'||art==='ult',S=x.S,lad=S.evLad=(S.evLad||0)+((los?1:0)-(S.evLad||0))*Math.min(1,.12*(x.dt||0));
  S.evDr=(S.evDr||0)+(x.dt||0)*(s===3?.018:.03)*(1+lad*(s===3?5:3));
  if(s===1&&w===0)x.setz(FR,gross(mm(x.Mc,rot(0,0,S.evDr)),.8),an_([-10.4,8.4,0]));
  if(s===2&&w===0)x.setz(FR,gross(mm(x.Mc,rot(.03*sin(t*.05),-.1+.04*sin(t*.06),.03*sin(t*.04))),.72),an_([-10,8.6+.4*sin(t*.06),0]));
  if(s===3&&w===0){x.setz(FR,gross(mm(x.Mc,rot(0,-.06,S.evDr)),1+.12*lad),an_([-9.8,7.3+.4*sin(t*.06),0]));
   const v=Math.min(1,(x.v||0)*.5);S.evSw=(S.evSw||0)+(v-(S.evSw||0))*Math.min(1,.1*(x.dt||0));let a=-.1+S.evSw*.8,o=add(x.hp,ap(x.Mh,[-1,-4.6,0]));for(let i=0;i<5;i++){a+=.3+.12*sin(t*.07-i*.8);const q=sin(t*.055-i*.9)*(.12+i*.07);x.setz(FR+1+i,gross(mm(x.Mh,rot(q+t*.02*(i%2?1:-1),0,q*.6)),.78),o);o=add(o,ap(x.Mh,[-sin(a)*(4.6-i*.5),-cos(a)*(3.6-i*.4),sin(t*.055-i*.9)*(.4+i*.4)]))}}
  if(s===3&&w===1){const b=(t*(.05+.09*lad))%1,p=1+.16*Math.exp(-b*9)+.1*Math.exp(-Math.abs(b-.28)*14)+.25*lad;x.setz(FR+6,gross(x.Mc,p*.79),an_([8.2,5.1,0]))}}

 // ---------------------------------------------------------- BEWEGUNGEN
 const G=BWG,P=(X,o)=>G.P(X.I,o),sch=X=>X.nr%2,O=()=>G.O;
 // Beine der Pose beim Schlagen, im Lauf der Laufschritt
 const fu=(X,Z,g=6,h=4,b=5)=>G.fuesse(X,Z,g,h,b),mitte=(X,Z,o)=>G.plus(Z,o);
 const bew={
  '1.0':{ // Kugelwerfer: aus der Drehung abwechselnd aus der Huefte schleudern
   light(X){const s=X.s,r=sch(X)?1:-1,I=X.I,re=r>0?'R':'L',li=r>0?'L':'R';const A=P(X,{H:[-3,-2.6,r],y:[-r*.95,.02,r*.1],c:[-r*.75,-.04,r*.08],[re]:[-8,3.6,r*10],[li]:[9.6,4,-r*4],A:[-7,0,6,0],B:[6,0,-5.6,0],s:[.93,0,0]}),Q=P(X,{H:[5.4,-1.6,-r*.4],y:[r*.6,.24,0],c:[r*.8,.2,0],n:[0,-.02,0],[re]:[14.4,5,r*3.4],[li]:[-3,-1,-r*11],A:[r>0?-8:9,0,5.6,.4],B:[r>0?9:-8,0,-5,.4],s:[1.08,0,0]});return fu(X,G.bahn([[0,I],[s-1.6,A],[s,Q,'x'],[s+3,G.plus(Q,{R:[-1,-1,0],L:[-1,-1,0]})],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,k=X.k,q=k*.75,A=P(X,{H:[-2.6,-2.4,0],y:[.2,-.1,0],c:[.2,-.16,0],n:[0,-.1,0],R:[5+cos(q)*5,5+sin(q)*7,8],L:[5-cos(q)*5,5-sin(q)*7,-8],A:[-6,0,6.4,0],B:[6,0,-6,0]}),Q=P(X,{H:[5,-2.6,0],y:[0,.24,0],c:[0,.2,0],R:[14.6,4.6,4],L:[14.6,4.6,-4],A:[-7,0,6,.5],B:[9,0,-5.6,0],s:[1.08,0,0]});return G.bahn([[0,I],[2.5,A],[s-1,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+3,I]],k)}},
  '1.1':{ // Bombenwurf: von oben ueber den Kopf, dann wie eine Kegelkugel
   light(X){const s=X.s,r=sch(X)?1:-1,I=X.I,re=r>0?'R':'L',li=r>0?'L':'R';const A=P(X,{H:[-3,.4,0],y:[-r*.5,-.3,0],c:[-r*.4,-.34,0],n:[0,-.16,0],[re]:[-5,17,r*7],[li]:[9,2,-r*6],A:[-5,0,6,0],B:[6,0,-5.6,0],s:[1.08,0,0]}),Q=P(X,{H:[5,-4.4,0],y:[r*.4,.54,0],c:[r*.4,.42,0],n:[0,-.3,0],[re]:[13.4,-2.4,r*4],[li]:[-3,1,-r*11],A:[-7,0,6,.6],B:[9,0,-5.4,0],s:[.9,0,0]});return fu(X,G.bahn([[0,I],[s-1.4,A],[s,Q,'x'],[s+3.4,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,A=P(X,{H:[-4,-5,0],y:[-.9,.5,.1],c:[-.6,.3,0],n:[.3,-.3,0],R:[-11,-1,8],L:[-7,-2,-2],A:[-8,0,6,.2],B:[7,0,-6,0],s:[.85,0,0]}),Q=P(X,{H:[6,-4,0],y:[.4,.5,0],c:[.5,.3,0],n:[-.3,-.4,0],R:[14,2.6,3],L:[13,1.6,-5],A:[-10,1,5,.9],B:[10,0,-5.4,0],s:[1,0,0]});return G.bahn([[0,I],[s-1.4,A],[s+.6,Q,'x'],[X.e-2,G.plus(Q,{R:[0,5,0],L:[0,5,0]})],[X.e+3,I]],X.k)}},
  '2.0':{ // Trommler: beide Schlaege kommen von den Trommeln hinter ihm
   light(X){const s=X.s,I=X.I,r=sch(X)?1:-1,A=P(X,{H:[-3,1,0],y:[r*.2,-.34,0],c:[r*.2,-.4,0],n:[0,-.1,0],R:[-6,14,14],L:[-6,14,-14],A:[-5,0,6.4,0],B:[5,0,-6,0],s:[1.08,0,0]}),Q=P(X,{H:[5,-3.4,0],y:[-r*.12,.42,0],c:[-r*.1,.34,0],n:[0,-.26,0],R:[13.6,2.6,5.4],L:[13.6,2.6,-5.4],A:[r>0?-7:9,0,6,.4],B:[r>0?9:-7,0,-5.6,.4],s:[.92,0,0]});return fu(X,G.bahn([[0,I],[s-1.2,A],[s,Q,'x'],[s+3,Q],[X.e,I]],X.k))},
   ult(X){const I=X.I,s=X.s,k=X.k,q=sin(k*1.25),D=P(X,{H:[-1,-.6,0],y:[0,-.12,0],c:[q*.2,-.2,q*.06],n:[0,-.24,0],R:[-3,9+q*6.4,15],L:[-3,9-q*6.4,-15],A:[1,0,7,0],B:[-1,0,-7,0]}),U=P(X,{H:[0,2,0],y:[0,-.3,0],c:[0,-.3,0],n:[0,-.4,0],R:[0,17,7],L:[0,17,-7],s:[1.12,0,6]}),Q=P(X,{H:[3,-5,0],y:[0,.5,0],c:[0,.4,0],n:[0,-.4,0],R:[13,-2,8],L:[13,-2,-8],A:[-6,0,7,.6],B:[6,0,-7,0],s:[.86,0,0]});return G.bahn([[0,I],[2.4,D],[s-3.4,D],[s-1,U],[s+1,Q,'x'],[s+7,Q],[X.e,D],[X.e+7,I]],k)}},
  '2.1':{ // Rammhammer: schwere Schritte, jeder Schlag wirft den ganzen Koerper
   steh(X){const Z=G.leben(X,P(X,{H:[-1,-2,0],y:[-.2,.16,0],c:[-.1,.2,0],R:[7.6,-4,12],L:[9.6,-3.6,-11.6],A:[-6,0,6.8,0],B:[6.4,0,-6.4,0]}),{t:.06,b:1.2});return Z},
   light(X){const s=X.s,r=sch(X)?1:-1,I=X.I,re=r>0?'R':'L',li=r>0?'L':'R';const A=P(X,{H:[-5,-3.4,r*1.4],y:[-r*1.2,.08,r*.12],c:[-r*.9,0,r*.12],n:[r*.6,0,0],[re]:[-11,1,r*11],[li]:[9,-1,-r*6],A:[-9,0,7,.2],B:[7,0,-6.4,0],s:[.88,0,0]}),Q=P(X,{H:[9,-3,-r],y:[r*.8,.4,0],c:[r*1,.24,0],n:[-r*.7,-.1,0],[re]:[17,4.4,r*2],[li]:[-8,-1,-r*11],A:[r>0?-11:11,0,6.4,.8],B:[r>0?11:-11,0,-6,.8],s:[1.12,0,0]});return fu(X,G.bahn([[0,I],[s-1.6,A,'h'],[s,Q,'x'],[s+4,Q],[X.e,I]],X.k))},
   special(X){const s=X.s,I=X.I,z=sin(X.k*2.8)*.5,A=P(X,{H:[-5,-5,0],y:[0,.3,0],c:[0,.2,0],n:[0,-.2,0],R:[-8,0,13+z],L:[-8,0,-13-z],A:[-8,0,7,0],B:[4,0,-6.6,0],s:[.82,0,0]}),Q=P(X,{H:[9,-3,0],y:[0,.36,0],c:[0,.2,0],n:[0,-.14,0],R:[17,4,4.4],L:[17,4,-4.4],A:[-11,0,6,.8],B:[11,0,-6,0],s:[1.12,0,0]});return G.bahn([[0,I],[s-2,A],[s-.8,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+3,I]],X.k)},
   ult(X){const I=X.I,s=X.s,U=P(X,{H:[-2,4,0],y:[0,-.5,0],c:[0,-.4,0],n:[0,-.3,0],R:[-5,17,6],L:[-5,17,-6],A:[-3,3,6,1],B:[-6,5,-6,1.2],s:[1.14,0,22]}),D=P(X,{H:[-2,-7,0],y:[0,.3,0],c:[0,.3,0],R:[2,-6,14],L:[2,-6,-14],s:[.78,0,0]}),Q=P(X,{H:[6,-7,0],y:[0,.8,0],c:[0,.5,0],n:[0,-.7,0],R:[14,-6,5],L:[14,-6,-5],A:[-9,0,8,.6],B:[7,0,-8,0],s:[.8,0,0]});return G.bahn([[0,I],[3.4,D],[s-3,U],[s-1.2,U],[s+1,Q,'x'],[s+10,Q],[X.e+7,I]],X.k)}},
  '3.0':{ // Gott: schwebt, wirft Speere aus der ganzen Drehung, fliegt waagerecht
   steh(X){const t=X.tk,a=sin(t*.045);return P(X,{H:[0,a*1.1,sin(t*.03)*1.2],y:[-.2,.02,0],c:[-.1,.02+.03*a,0],n:[.12*sin(t*.02),.1,0],R:[4,-1.5+1.4*sin(t*.045-.7),14.6],L:[7,.5+1.4*sin(t*.045-1.1),-14],s:[1+.012*a,0,0]})},
   lauf(X){const t=X.tk;return P(X,{H:[2,.8*sin(t*.09),0],y:[0,.42,.05*sin(t*.08)],c:[0,.14,0],n:[0,-.44,0],R:[-3+sin(t*.1),1,15],L:[-3-sin(t*.1),1,-15]})},
   dash(X){const r=X.p.dashD<0;return r?P(X,{H:[-2,2,0],y:[0,-.4,0],c:[0,-.2,0],n:[0,.4,0],R:[12,4,8],L:[12,4,-8]}):P(X,{H:[4,-1,0],y:[0,1.15,.2*sin(X.k*.6)],c:[0,.1,0],n:[0,-.9,0],R:[5,16,5],L:[-6,-7,-9],s:[1.06,0,0]})},
   light(X){const s=X.s,r=sch(X)?1:-1,I=X.I,re=r>0?'R':'L',li=r>0?'L':'R';const A=P(X,{H:[-4,3.4,0],y:[-r*1.1,-.34,0],c:[-r*.7,-.3,r*.14],n:[r*.7,0,0],[re]:[-12,14,r*9],[li]:[13,8,-r*3],s:[1.1,0,0]}),Q=P(X,{H:[7,-1.6,0],y:[r*.75,.5,0],c:[r*.8,.36,0],n:[-r*.6,-.3,0],[re]:[17,1,r*1],[li]:[-10,3,-r*12],s:[1.06,0,0]});return G.bahn([[0,I],[s-1.6,A],[s,Q,'x'],[s+4,Q],[X.e,I]],X.k)},
   special(X){const s=X.s,I=X.I,q=X.k*.6,A=P(X,{H:[-2,4,0],y:[0,-.3,0],c:[0,-.34,0],n:[0,-.3,0],R:[1+cos(q)*2,17,9+sin(q)*3],L:[1-cos(q)*2,17,-9-sin(q)*3],s:[1.1,0,0]}),Q=P(X,{H:[6,-2,0],y:[0,.5,0],c:[0,.34,0],n:[0,-.4,0],R:[14,3,11],L:[14,3,-11],s:[1.04,0,0]});return G.bahn([[0,I],[s-2,A],[s-.8,A],[s+.4,Q,'x'],[X.e-2,Q],[X.e+3,I]],X.k)},
   ult(X){const I=X.I,s=X.s,k=X.k,u=G.stufe(k,2,s-2)*(1-G.stufe(k,s-1,s+2)),A=P(X,{H:[0,8,0],y:[0,-.3,0],c:[0,-.44,0],n:[0,-.5,0],R:[-1,17,11],L:[-1,17,-11],s:[1.16,0,10]}),Q=P(X,{H:[2,1,0],y:[0,.34,0],c:[0,.3,0],n:[0,-.3,0],R:[13,-6,13],L:[13,-6,-13],s:[1.02,0,3]}),Z=G.bahn([[0,I],[s-2.4,A],[s-.8,A],[s+1,Q,'x'],[s+10,Q],[X.e+8,I]],k);X.S.bwR=u*TAU;return Z},
   sieg(X){const t=X.t,a=sin(t*.08);return P(X,{H:[0,3+a*1.4,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.24,0],R:[1,16+a,10],L:[7,-3,-11]})}},
  '3.1':{ // Koloss: stampft, reisst die Brust auf
   steh(X){const t=X.tk,b=sin(t*.05);return G.leben(X,P(X,{H:[-1,-1.4,0],y:[-.16,.06,0],c:[-.06,.06,0],n:[0,.06,0],R:[6.4,-8.4+b*.7,13.6],L:[8.4,-8-b*.7,-13.2],A:[-5,0,8.6,0],B:[6,0,-8.4,0]}),{t:.05,b:1.3})},
   lauf(X){const S=X.S,ph=S.ph,c=cos(ph*TAU),s=sin(ph*TAU),d=cos(ph*TAU*2),Z=G.beine(P(X,{}),ph,8.4,5.4,7.6,X.w);return G.P(Z,{H:[1,-1.2+1.1*d,1.6*s],y:[-.16*c,.16,.11*s],c:[.26*c,.1,-.07*s],n:[-.1*c,.02,-.04*s],R:[5-5*c,-7,14],L:[5+5*c,-7,-14]})},
   light(X){const s=X.s,I=X.I,A=P(X,{H:[-3,-3.6,0],y:[0,.36,0],c:[0,.44,0],n:[0,.2,0],R:[12,1,3.4],L:[12,1,-3.4],A:[-6,0,9,0],B:[5,0,-8.6,0],s:[.88,0,0]}),Q=P(X,{H:[4,.6,0],y:[0,-.34,0],c:[0,-.4,0],n:[0,-.1,0],R:[-2,3,20],L:[-2,3,-20],A:[-8,0,9,.3],B:[7,0,-8.6,0],s:[1.1,0,0]});return fu(X,G.bahn([[0,I],[s-1.4,A],[s,Q,'x'],[s+4,Q],[X.e,I]],X.k),7,4,8)},
   special(X){const s=X.s,I=X.I,z=sin(X.k*3)*.6,A=P(X,{H:[-3,-3,0],y:[0,.2,0],c:[0,.3,0],n:[0,.34,0],R:[13,-1+z,3],L:[13,-1-z,-3],s:[.9,0,0]}),Q=P(X,{H:[7,-3,0],y:[0,.26,0],c:[0,.06,0],n:[0,-.2,0],R:[19,6,7],L:[19,6,-7],A:[-9,0,9,.6],B:[10,0,-8.6,0],s:[1.06,0,0]});return G.bahn([[0,I],[s-2.4,A],[s-.8,A],[s+.6,Q,'x'],[X.e-1,Q],[X.e+4,I]],X.k)},
   ult(X){const I=X.I,s=X.s,k=X.k,z=sin(k*3.4)*.9,A=P(X,{H:[-2,-7,z*.4],y:[0,.5,0],c:[0,.6,0],n:[0,.4,0],R:[11,-3+z,3],L:[11,-3-z,-3],A:[-6,0,10,0],B:[6,0,-10,0],s:[.78,0,0]}),Q=P(X,{H:[0,3,0],y:[0,-.5,0],c:[0,-.5,0],n:[0,-.4,0],R:[-5,9,20],L:[-5,9,-20],A:[-3,0,10,0],B:[3,0,-10,0],s:[1.16,0,5]});return G.bahn([[0,I],[4,A],[s-1,A],[s+1,Q,'x'],[X.e,G.plus(Q,{H:[0,-3,0],s:[-.12,0,-5]})],[X.e+8,I]],k)}}};
 // Der Donnergott schwebt in jeder Bewegung
 const haltung=X=>{if(X.st!==3||X.wg)return X.Z;const S=X.S,z=X.art==='ko'?0:1;S.evHoch=(S.evHoch??1)+(z-(S.evHoch??1))*Math.min(1,.08*X.dt);return G.plus(X.Z,{H:[0,(1.6+.6*sin(X.tk*.05))*S.evHoch,0]})};

 // ---------------------------------------------------------- EFFEKTE
 let F=null,E=null;const los=f=>(...a)=>{if(!F){F=FX3B;E=FX3.W}return f(...a)};
 const FA={'1.0':['#2fc8ff','#c8f6ff'],'1.1':['#ff7a1e','#ffe07a'],'2.0':['#9a5cff','#e6d0ff'],'2.1':['#ffb81e','#fff2b0'],'3.0':['#3fa8ff','#ffffff'],'3.1':['#ff3ac0','#ffc8f0']},fa=e=>FA[e.f]||FA['1.0'],YS=1.25,zu=x=>F.zu(x);
 const neuB=f=>{if(f.m===F.uhr())return false;f.m=F.uhr();return true};
 const funken=(x,y,z,n,v,c)=>E.spane(x,y,z,n,c,v);
 const knall=(x,y,z,r,c,h)=>{E.stern(x,y,z,r,c,9);E.stern(x,y,z,r*.55,'#ffffff',7);E.bogen(1,x,y-r*.3,z,{w:3.1416,r0:3,r1:r*1.2,l:12,c,c2:h});funken(x,y,z,8,3.6,['#ffffff',h,c])};
 // Strang aus Blitz mit hellem Kopf
 const strahl=(p,f,g,z,c,h,b,l0)=>{const v=F.richt(p),y=F.hoehe(p,g)+17,l=Math.min(l0,10+p.age*8);F.hier(p,f,p.x,y,z);F.blitz([p.x-v[0]*l,y,z-v[2]*l],[p.x+v[0]*5,y,z+v[2]*5],b,b*2.4,c,6,1);F.blitz([p.x-v[0]*l*.7,y,z-v[2]*l*.7],[p.x+v[0]*3,y,z+v[2]*3],b*.5,b*4.4,h,5,7);const r=b*1.9+sin(p.age*2)*.8;F.zeig('blase',p.x,y,z,[0,1,0],[1,0,0],r,r,r,'#ffffff');F.zeig('kristall',p.x+v[0]*3,y,z+v[2]*3,v,[0,1,0],b*5,b*5.6,b*5,h);if(neuB(f)&&F.uhr()%2===0)funken(p.x-v[0]*8,y,z-v[2]*8,1,1.6,[c,h]);return[v,y]};
 // Fluegel aus Dingen: der grosse Speer, die fliegende Faust, der Hammer, das Herz
 const M_FAUST=EVO3.modell(8,()=>{an(0,.9);orte([0,0,0],XV,()=>{dreh([[-8,6],[-6,8],[6,8.4],[8,7.4]],{c:'#7c879a',n:8,e:.8});W.GL=1;dreh([[7.6,7.8],[9,8.8],[12,8.8],[13,7]],{c:'#d4dcec',n:8,e:.8});for(const y of[-4,3])dreh([[y-1,8.8],[y+1,8.8]],{c:'#f2b21c',n:8,e:.8,auf:1});W.GL=2;dreh([[-16,.1],[-11,4],[-7.6,5]],{c:ton('#ffd23a',1.3),n:8});kug(0,13.2,0,3,1,3,ton('#fff6c0',1.3),{n:8,m:3})})},24,{rand:.5});
 const M_HAMMER=EVO3.modell(8,()=>{const go='#ffc83a',li=ton('#7ad2ff',1.35);an(0,1);dreh([[0,.1],[1.4,6],[3,8],[11,8.2],[13,6.6],[13.6,3]],{c:'#5a74c8',n:8,e:.82});for(const y of[3.4,10.6])dreh([[y-1.2,8.8],[y+1.2,8.8]],{c:go,n:8,e:.82,auf:1});dreh([[13,2],[36,1.6]],{c:'#7a4a2a',n:6});for(const y of[20,28,35])dreh([[y-1,2.4],[y+1,2.4]],{c:go,n:6});W.GL=2;for(let i=0;i<4;i++){const a=i*1.571+.39;rohr([[cos(a)*8.4,4.6,sin(a)*8.4],[cos(a+.24)*8.7,7.4,sin(a+.24)*8.7],[cos(a-.05)*8.7,6.8,sin(a-.05)*8.7],[cos(a+.1)*8.4,9.6,sin(a+.1)*8.4]],[.8,.8,.8,.3],li,4)}kug(0,1,0,4,1.2,4,li,{n:8,m:3})},24,{rand:.5});
 const M_HERZ=EVO3.modell(8,()=>{const li=ton('#ff4ac8',1.35),we=ton('#ffe0f8',1.35);an(0,2);for(const s of S2)kug(0,1.6,s*2.6,3,3.6,3.7,li,{n:11,m:7});dreh([[-7,.1,.1],[-3.4,2.1,3],[0,3,5.4],[2,2.8,5.6]],{c:li,n:11});kug(2,2.6,-1.6,1.6,1.6,1.7,we,{n:7,m:4})},12,{rand:.6});

 const proj={
  a_blitz:los((p,f,g,z,e,alt)=>{const[c,h]=fa(e);if(e.s===3&&!e.w[2]){ // Donnerspeer
     const[v,y]=strahl(p,f,g,z,c,'#ffe9a0',3.6,74);F.zeig('kristall',p.x-v[0]*6,y,z-v[2]*6,v,[0,1,0],16,46,16,'#ffd860');F.zeig('ring',p.x-v[0]*10,y,z-v[2]*10,v,[0,1,0],13,9,13,h);F.zeig('ring',p.x-v[0]*24,y,z-v[2]*24,v,[0,1,0],9,7,9,c);return}
   if(e.s===3){const[v,y]=strahl(p,f,g,z,c,h,3.2,50);F.zeig('kugel',p.x,y,z,[sin(p.age),1,cos(p.age)],[1,0,0],7,7,7,c);return}
   const[v,y]=strahl(p,f,g,z,c,h,e.s===2?3:2.4,e.s===2?54:46);
   if(e.w[0]===0){const a=p.age*.7;for(let i=0;i<3;i++){const q=a+i*2.094;F.zeig('blase',p.x-v[2]*cos(q)*9-v[0]*4,y+sin(q)*9,z+v[0]*cos(q)*9-v[2]*4,[0,1,0],[1,0,0],2.8,2.8,2.8,'#9ff0ff')}}
   if(e.w[0]===1){F.zeig('kugel',p.x,y,z,[sin(p.age*.6),1,cos(p.age*.6)],[1,0,0],6.4,6.4,6.4,'#3a2c30');F.zeig('kristall',p.x-v[0]*8,y+3,z-v[2]*8,[-v[0],.5,-v[2]],[0,1,0],9,15,9,'#ffb030');if(F.uhr()%2===0)E.ball(p.x-v[0]*8,y+3,z-v[2]*8,3.4,'#5a4a4c',{l:18})}}),
  a_kugel:los((p,f,g,z,e,alt)=>{const[c,h]=fa(e),v=F.richt(p),k=F.kl(p.age/5,.35,1),r=p.r*k,a=p.age*.3,herz=e.s===3&&e.w[2]===1,y=F.kugelblitz(p,f,g,z,{c,h,d:{'1.0':'#1450c8','1.1':'#a02a10','2.0':'#4a1ea8','2.1':'#a85a08','3.0':'#1450c8','3.1':'#8a1470'}[e.f],n:e.s===3?7:5,b:e.s===3?4:3,kern:!herz});
   if(herz)M_HERZ.zeig(p.x,y,z,{a:a*.6,s:r*.3*(1+.14*sin(p.age*.8)),c:'#ffffff'});
   if(e.w[0]===0)for(let i=0;i<3;i++){const q=a*1.4+i*2.094;F.zeig('blase',p.x+cos(q)*r*2.1,y+sin(q*2)*4,z+sin(q)*r*2.1,[0,1,0],[1,0,0],r*.36,r*.36,r*.36,'#b8f4ff')}
   if(e.w[0]===1)for(let i=0;i<4;i++){const q=a+i*1.571;F.zeig('kristall',p.x+cos(q)*r*.9-v[0]*4,y+r*.6,z+sin(q)*r*.9-v[2]*4,[-v[0]*.7,.9,-v[2]*.7],[0,1,0],r*.7,r*1.7,r*.7,i%2?'#ff8a1e':'#ffd860')}
   if(e.w[1]===1)F.mal(3,p.x,g+1.2,z,p.r*3.4,p.age*.16,.55,c,h);
   if(neuB(f)&&F.uhr()%2===0)funken(p.x-v[0]*6,y,z-v[2]*6,2,1.8,[c,h])}),
  u_wolke:los((p,f,g,z,e,alt)=>{alt();const k=p.age,[c,h]=fa(e),a=F.kl(Math.min(k/12,(176-k)/14),0,1);if(a<=0)return;F.mal(6,p.x,g+1.5,z,p.r*(1.02+.02*sin(k*.2)),.6,.7*a,c,h);
   if(e.s>=2)F.mal(3,p.x,g+1.1,z,p.r*.96,-k*.05,.5*a,c,h);if(e.s===3){for(let i=0;i<5;i++){const w=k*.045+i*1.257,q=p.r*.96;F.blitz([p.x+cos(w)*q,g+2,z+sin(w)*q],[p.x+cos(w+.16)*q*.96,g+60,z+sin(w+.16)*q*.96],1.7*a,7,c,6,i*7)}if(e.w[2]===0)F.hose(p.x,g+2,z,p.r*.34,70,k*.2,.34*a,c,'#ffffff')}}),
  u_blitz:los((p,f,g,z,e,alt)=>{alt();const k=p.age,[c]=fa(e);if(k>=14&&k<20&&e.s>=2){const u=(k-14)/6;F.blitz([p.x-5,g+100,z+3],[p.x,g+2,z],(e.s===3?5:3.6)*(1-u),12,c,8,21)}}),
  // fliegende Riesenfaust
  a_evfaust:los((p,f,g,z,e)=>{const[c,h]=FA['2.1'],v=F.richt(p),y=F.hoehe(p,g)+17,s=.95+Math.min(.45,p.age*.05);F.hier(p,f,p.x,y,z);M_FAUST.zeig(p.x,y,z,{a:Math.atan2(v[2],v[0]),s,c:'#ffffff'});for(const q of[0,1])F.zeig('ring',p.x-v[0]*(10+q*10),y,z-v[2]*(10+q*10),v,[0,1,0],14-q*4,10,14-q*4,q?c:h);for(let i=0;i<3;i++)F.blitz([p.x-v[0]*8,y,z-v[2]*8],[p.x-v[0]*(26+i*6)-v[2]*(i-1)*9,y+(i-1)*5,z-v[2]*(26+i*6)+v[0]*(i-1)*9],1.5,5,c,4,i*9);if(neuB(f)){E.ball(p.x-v[0]*14,y,z-v[2]*14,4,'#8a8f9c',{l:16});funken(p.x,y,z,1,2,[c,h])}}),
  // Gewitterwolke, die liegen bleibt und zuschlaegt
  a_evwolke:los((p,f,g,z,e)=>{const k=p.age,n=p.n||130,a=F.kl(Math.min(k/8,(n-k)/12),0,1);if(a<=0)return;F.hier(p,f,p.x,g+40,z);const[c,h]=FA['2.0'],y=g+60+sin(k*.08)*1.6;F.mal(5,p.x,g+1.2,z,p.r,k*.02,.8*a,'#2a2458',c,0);for(let i=0;i<6;i++){const w=i*1.047+k*.02,q=p.r*.74,s=(i%2?9:11)*a;   // Kranz mit offener Mitte: die Monster darunter bleiben zu sehen
   F.zeig('wolke',p.x+cos(w)*q,y+(i%3)*2.4,z+sin(w)*q*.8,[0,1,0],[-sin(w),0,cos(w)],s*1.2,s*.9,s,k%9<3&&i===(k/9|0)%6?'#d8c4ff':['#5a4e9c','#463c80','#7a6cc0'][i%3])}if(k%9<4)F.blitz([p.x-8,y-4,z],[p.x+10,y-6,z+4],1.2,6,c,5,3)}),
  // Sturz vom Himmel: Faust (Stufe 2B) oder Donnerhammer (3A). Trifft bei Bild 22
  a_evfall:los((p,f,g,z,e)=>sturz(p,f,g,z,M_FAUST,FA['2.1'],1)),
  a_evdonner:los((p,f,g,z,e)=>sturz(p,f,g,z,M_HAMMER,['#4fb4ff','#ffe9a0'],0)),
  // Das Herz bleibt stehen und schiesst Boegen
  a_evherz:los((p,f,g,z,e)=>{const k=p.age,n=p.n||150,a=F.kl(Math.min(k/8,(n-k)/8),0,1),[c,h]=FA['3.1'],y=g+26+sin(k*.08)*2,b=(k%28)/28,s=(1.9+.5*Math.exp(-b*7)+.25*Math.exp(-Math.abs(b-.3)*12))*a;if(a<=0)return;F.hier(p,f,p.x,y,z);M_HERZ.zeig(p.x,y,z,{a:k*.03,s,c:'#ffffff'});F.mal(6,p.x,g+1.4,z,p.r,.6,.5*a,c,h);F.mal(3,p.x,g+1.1,z,p.r*.94,-k*.05,.4*a,c,'#a04aff');for(const q of[0,1,2])F.zeig('ring',p.x,y,z,[sin(k*.06+q*2.1),.8,cos(k*.06+q*2.1)],[1,0,0],s*10,s*8,s*10,q?h:'#a04aff');for(let i=0;i<4;i++){const w=k*.05+i*1.571;F.blitz([p.x+cos(w)*8,y,z+sin(w)*8],[p.x+cos(w+.5)*p.r*.5,g+2,z+sin(w+.5)*p.r*.5],1.2*a,6,c,5,i*7)}}),
  // Supernova: 34 Bilder zieht sich alles zusammen, dann reisst es auf
  a_evnova:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['3.1'],y=g+22;F.hier(p,f,p.x,y,z);if(k<34){const u=k/34;F.mal(3,p.x,g+1.3,z,p.r*(1.05-u*.5),k*.22,.9*u,c,'#a04aff');F.mal(7,p.x,g+1.5,z,p.r,u,.8,c,h);const r=3+u*17+sin(k*1.7)*1.4;F.zeig('kugel',p.x,y,z,[0,1,0],[1,0,0],r,r,r,'#3a0a4a');F.zeig('ring',p.x,y,z,[.3,1,.1],[1,0,0],r*2,r*1.3,r*2,c);F.zeig('ring',p.x,y,z,[-.4,1,.3],[1,0,0],r*2.6,r*1.3,r*2.6,h);
     for(let i=0;i<9;i++){const w=i*.698+k*.1,q=p.r*(1-((u*1.6+i*.31)%1));F.blitz([p.x+cos(w)*q,g+4+((i*7)%20),z+sin(w)*q],[p.x+cos(w+.3)*q*.6,y,z+sin(w+.3)*q*.6],1.4,5,i%2?c:'#a04aff',4,i*5)}if(neuB(f)){const w=E.rn(0,TAU),q=p.r*.9;E.spane(p.x+cos(w)*q,g+8,z+sin(w)*q,2,[c,h],3.4,{a:w+3.14,w:.2})}return}
   const u=(k-34)/26;if(!f.a){f.a=1;for(const[m,l,q]of[[1.15,26,c],[.86,20,'#ffffff'],[1.4,34,'#a04aff']])E.bogen(1,p.x,g+2,z,{w:3.1416,r0:6,r1:p.r*m,l,c:q,c2:h});E.bogen(2,p.x,g,z,{l:30,w:3.1416,r0:p.r*.5,r1:p.r*.42,h:0,st:140,c});E.stern(p.x,y,z,p.r*.9,c,14);E.stern(p.x,y,z,p.r*.5,'#ffffff',10);funken(p.x,y,z,34,6.4,['#ffffff',h,c]);E.brocken(p.x,g+3,z,12,E.STEIN(),2.2);FX3.staub(p.x,g,z,12,E.ERDE(),1.8)}
   if(u<1){const r=p.r*(.2+.7*Math.sqrt(u));F.zeig('blase',p.x,y,z,[0,1,0],[1,0,0],r*.5*(1-u),r*.5*(1-u),r*.5*(1-u),h);F.mal(2,p.x,g+1.4,z,p.r*.9,1,1-u,c,h);for(let i=0;i<10;i++){const w=i*.628;F.blitz([p.x+cos(w)*r*.3,y,z+sin(w)*r*.3],[p.x+cos(w+.1)*r*1.1,g+4,z+sin(w+.1)*r*1.1],3*(1-u),9,i%2?c:h,6,i*3)}}})};
 function sturz(p,f,g,z,M,[c,h],faust){const k=p.age,r=p.r;F.hier(p,f,p.x,g,z);const s=r*.042+.5;if(k<22){const u=k/22,y=g+(1-u*u)*210;F.mal(7,p.x,g+1.5,z,r,u,.9,c,h);if(k>4){M.zeig(p.x,y+(faust?14*s:0),z,{n:faust?1.571:0,a:faust?0:k*.14,s,c:'#ffffff'});F.blitz([p.x,y+80,z],[p.x,y+20,z],3,9,c,6,2);for(const q of S2)F.blitz([p.x+q*10*s,y+66,z],[p.x+q*7*s,y+12,z],1.4,6,h,5,q*5)}return}
  const u=(k-22)/26;if(!f.a){f.a=1;E.stern(p.x,g+10,z,r*1.1,c,12);E.stern(p.x,g+10,z,r*.6,'#ffffff',9);E.bogen(1,p.x,g+1.6,z,{w:3.1416,r0:5,r1:r*1.4,l:18,c,c2:h});E.bogen(1,p.x,g+1.8,z,{w:3.1416,r0:4,r1:r,l:12,c:'#ffffff',c2:c});funken(p.x,g+8,z,20,5,['#ffffff',h,c]);E.brocken(p.x,g+3,z,10,E.STEIN(),2.1);FX3.staub(p.x,g,z,9,E.ERDE(),1.6)}
  if(u<1){F.mal(2,p.x,g+1.4,z,r*1.15,1,1-u,c,'#ffffff');const v=u<.6?1:1-(u-.6)/.4;M.zeig(p.x,g+(faust?12*s:-1),z,{n:faust?1.571:0,a:faust?0:.6,s:s*Math.max(.01,v),c:'#ffffff'});if(u<.6)for(let i=0;i<6;i++){const w=i*1.047+(k>>2);F.blitz([p.x+cos(w)*8,g+8,z+sin(w)*8],[p.x+cos(w)*r,g+2,z+sin(w)*r],2*(1-u),7,i%2?c:h,5,i*3)}}}
 const ende={
  a_blitz:los((q,e,alt)=>{const[c,h]=fa(e);knall(q.x,q.y,q.z,e.s===3?34:e.s===2?25:20,c,h)}),
  a_kugel:los((q,e,alt)=>{const[c,h]=fa(e);knall(q.x,q.y,q.z,28+e.s*8,c,h)}),
  a_evfaust:los(q=>knall(q.x,q.y,q.z,34,'#ffb81e','#fff2b0')),
  a_evherz:los(q=>knall(q.x,q.y,q.z,44,'#ff3ac0','#ffc8f0'))};
 // An der Figur: was die Form ausmacht, hoert nie ganz auf
 const fx=los((p,s,S,art,o,e,alt)=>{alt();if(e.skin)return;const g=o.y,t=F.uhr(),[c,h]=fa(e),U=s.faust; if(!U)return;const rn=E.rn,vx=cos(o.a),vz=sin(o.a);
  if(e.f==='1.0'&&t%14===0)funken(o.x-vx*10,g+rn(18,36),o.z-vz*10,2,1.4,[c,h]);
  if(e.f==='1.1'){if(t%3===0)E.spane(o.x-vx*11,g+38,o.z-vz*11,1,[c,h],1.4,{h:1.4});if(t%7===0)E.ball(o.x-vx*11,g+38,o.z-vz*11,2.6,'#6a5a5c',{l:30})}
  if(e.f==='2.0'&&t%22<5){const w=(t/22|0)*2.4;F.blitz([o.x-vx*10+vz*17*cos(w),g+28+15*Math.abs(sin(w)),o.z-vz*10-vx*17*cos(w)],[o.x-vx*10+vz*17*cos(w+1.1),g+28+15*Math.abs(sin(w+1.1)),o.z-vz*10-vx*17*cos(w+1.1)],1.3,5,c,5,3)}
  if(e.f==='2.1'){if(t%6===0)for(const q of S2)E.ball(o.x-vx*13-vz*q*7,g+34,o.z-vz*13+vx*q*7,1.8,'#6a707e',{l:26});if(art==='light'&&p.mv&&p.at<p.mv.s)for(const f of U)F.blitz(f,[f[0]+rn(-8,8),f[1]+rn(-8,8),f[2]+rn(-8,8)],1.2,4,c,4,p.at)}
  if(e.f==='3.0'){F.mal(6,o.x,g+1.3,o.z,16+1.4*sin(t*.1),.7,.45,c,h);for(let i=0;i<2;i++){const w=t*.06+i*3.14;F.blitz([o.x+cos(w)*6,g+8,o.z+sin(w)*6],[o.x+cos(w*1.3)*13,g+1.5,o.z+sin(w*1.3)*13],1,5,c,5,i*9)}for(const f of U)if((t+(f===U[0]?0:7))%16<6)F.blitz(f,[f[0]+rn(-1,1)+6*cos(t),f[1]+9,f[2]+6*sin(t)],1.3,5,h,4,2);if(t%5===0)E.ball(o.x+rn(-9,9),g+3,o.z+rn(-9,9),2.4,t%10?'#8ea4dc':'#e2ecff',{l:26});if(art==='ult'&&p.at<p.mv.s)for(let i=0;i<4;i++){const w=i*1.571+t*.2;F.blitz([o.x+cos(w)*30,g+2,o.z+sin(w)*30],[o.x+cos(w)*6,g+66,o.z+sin(w)*6],2,8,i%2?c:h,7,i*4)}}
  if(e.f==='3.1'){const x=o.x+vx*11,y=g+27,z=o.z+vz*11;F.mal(6,o.x,g+1.3,o.z,18+1.6*sin(t*.12),.6,.4,c,h);if(t%3<2){const f=U[(t>>4)%2];F.blitz([x,y,z],f,1.5,6,(t>>4)%2?c:'#a04aff',5,1)}if(t%3===0)for(const q of S2)E.ball(o.x-vx*11-vz*q*8,g+44,o.z-vz*11+vx*q*8,1.8,q>0?c:'#a04aff',{l:20});if(art==='ult'&&p.at<p.mv.s)for(let i=0;i<5;i++){const w=i*1.257+t*.3;F.blitz([o.x+cos(w)*46,g+4+i*8,o.z+sin(w)*46],[x,y,z],1.6,7,i%2?c:'#a04aff',6,i*4)}}
 });
 return{bau(C,q,s,w){return[[f1a,f1b],[f2a,f2b],[f3a,f3b]][s-1][w](q)},mass,zusatz,haltung,bew,proj,ende,fx,k:[1,1.02,1.04],proj2d:{a_evfaust:'#ffb81e',a_evwolke:'#9a5cff',a_evfall:'#ffb81e',a_evdonner:'#4fb4ff',a_evherz:'#ff3ac0',a_evnova:'#ff3ac0'}}
})());
