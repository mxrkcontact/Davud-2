// Fallen Thrones - NEUE MODELLE fuer Seraphine (7), Nell (14), Tova (15) und Eskarons Thronkanone ('k'). Nur Bild, nie Spielregel
// =====================================================================================
// Je Figur drei Modelle: 1 = das alte Modell aufgeraeumt, 2 und 3 = frei gestaltet. Seraphine hat dazu 4 Sonnengoettin, 5 Sturmgoettin, 6 Glasengel, 7 Himmelszentaurin, 8 Radengel, 9 Kathedrale, 10 Sechsarmige. 0 = das Modell von vorher (helden3d_b.js, helden3d_neu5.js).
// Umschalten: URL ?m7=2 ?m14=1 ?m15=3 ?mk=2, gemerkt in davud_modell, im Spiel NEULOOK.setze(7,2) und neu laden. Ohne Angabe gilt STD.
// Laden nach helden3d_neu5.js und vor helden3d_gefuehl.js und effekte3d_neu5.js. Bewegungen, Knochen und Masse bleiben die alten.
// =====================================================================================
const NEULOOK=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3F==='undefined'||!H3F)return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,ZUS,CAP,Q,nrm,quer,crs,rot,orte,D,FIG}=W,WB=W.WB,BAU=H3F.BAU;
 const SPAET=[],mischen=()=>{while(SPAET.length){const[a,c,f]=SPAET.pop(),q=W.farb(Q.col(c),f);a[0]=q[0];a[1]=q[1];a[2]=q[2]}};   // Farben, die schon beim Laden gebraucht werden: erst mischen, wenn THREE da ist
 const TAU=6.28318,S2=[-1,1],AUG=ZUS+7,SBK=ZUS+3,cos=Math.cos,sin=Math.sin,an=(k,g=0)=>{W.K=k;W.GL=g},ton=(c,f)=>{if(!Q.T){const a=[0,0,0];SPAET.push([a,c,f]);return a}return W.farb(Q.col(c),f)},fein=()=>W.fein>=1;
 const ARM=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BEIN=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]],GOLD='#e6b142';
 // SP: Sparfaktor fuer die Rundungen, damit auch reich geschmueckte Figuren unter der Grenze bleiben (7410 Dreiecke HOCH, 4548 NIEDRIG)
 let SP=1;const eck=(n,u)=>Math.max(u,Math.round(n*SP)),dreh=(P,o={})=>W.dreh(P,o.n<6?o:{...o,n:eck(o.n||12,6)}),kug=(x,y,z,a,b,c,f,o={})=>W.kug(x,y,z,a,b,c,f,{...o,n:o.n<6?o.n:eck(o.n||10,5),m:o.m<4?o.m:eck(o.m||6,4)}),rohr=(L,R,c,n=7)=>W.rohr(L,R,c,n<6?n:eck(n,5));
 // ---------------------------------------------------------- KLEINE HELFER
 // Saum an der vorderen Kante einer Haube: dieselben Reihen wie WB.kappe
 const kante=(E,R,r,c)=>{for(const s of S2)rohr(R.map(([y,d,a])=>{const u=(y-E.y)/E.ry,f=Math.sqrt(Math.max(0,1-u*u));return[E.x+cos(a)*(E.rx*f+d),y,s*sin(a)*(E.rz*f+d)]}),r,c,5)};
 const zacke=(a,b,c,r,f,n=5)=>rohr([a,b,c],[r,r*.72,.05],f,n);
 // flache Klinge (Feder, Blatt) von p aus in Richtung d: l lang, w breit, breit = Schulter bei der Spitze
 const blatt=(p,d,l,w,c,c2,o={})=>{const Y=nrm(d),X=quer(o.quer||[0,1,.01],Y);orte(p,[X,Y,crs(X,Y)],()=>WB.klinge([[0,-w*.35,w*.35,.28],[l*.45,-w*.9,w*.9,.42],[l*.8,-w*.75,w*.75,.3],[l,-w*.05,w*.05,.05]],c,c2||c,{m:.5}))};
 // Reif um die y-Achse eines Gliedes
 const reif=(y,r,h,c,gl=1,rz)=>{W.GL=gl;dreh([[y-h/2,r,rz||r],[y+h/2,r,rz||r]],{c,n:14,auf:1})};
 // Kreis aus einem Rohr in der Ebene quer zur x-Achse, Winkel a0 bis a1
 const kreis=(x,y,z,r,d,c,a0=0,a1=TAU,n=20,m=5)=>{const L=[],k=fein()?n:Math.ceil(n*.6);for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;L.push([x,y+sin(a)*r,z+cos(a)*r])}rohr(L,d,c,m)};
 // Stern mit vier langen Zacken, flach in der yz-Ebene
 const stern=(x,y,z,r,c)=>{for(const[dy,dz,l]of[[1,0,1],[-1,0,1],[0,1,.72],[0,-1,.72]])rohr([[x,y,z],[x,y+dy*r*l,z+dz*r*l]],[r*.26,.03],c,4)};

 // =====================================================================================
 // 7 SERAPHINE
 // =====================================================================================
 // Feder an einem Schwingenknochen: x Ort am Arm, w Winkel (0 haengt, groesser zeigt nach aussen), l lang, b breit, sp Farbe der Spitze
 const feder=(b,x,y,w,l,br,c,c2,z,sp)=>{an(b);const d=[sin(w),-cos(w),0];orte([x,y,z||0],[[cos(w),sin(w),0],d,[0,0,-1]],()=>{WB.klinge([[0,-br*.4,br*.4,.25],[l*.5,-br,br,.42],[l*.8,-br*.9,br*.9,.34],...(sp?[]:[[l,-br*.12,br*.12,.06]])],c,c2,{m:.5});if(sp){W.GL=2;WB.klinge([[l*.8,-br*.9,br*.9,.34],[l,-br*.1,br*.1,.06]],sp,sp,{m:.5});W.GL=0}})};
 // Zwei grosse Schwingen. o: hell, dunkel (Wechsel), arm, deck (Deckfedern), spitze, nur = nur diese Seite
 function schwingen(o){for(const sg of S2){if(o.nur&&o.nur!==sg)continue;const i=CAP+(sg>0?0:2),F=o.f||1;
  an(i);rohr([[-.8,0,0],[5,1.5,0],[11,.4,0]],[1.7,2,1.9],o.arm,8);an(i+1);rohr([[0,.4,0],[5,1.5,0],[10.6,.2,0],[13.4,-2.2,0]],[1.9,1.7,1.1,.1],o.arm,8);
  [[1.6,11.5,-.08],[5,13.4,.04],[8.4,15,.16]].forEach(([x,l,w],e)=>feder(i,x,0,w,l*F,2.75,e%2?o.dunkel:o.hell,o.hell,0,e?o.spitze:null));
  [[.6,17,.3],[3.4,18.8,.5],[6,19.2,.74],[8.4,18.2,1],[10.4,16,1.3]].forEach(([x,l,w],e)=>feder(i+1,x,0,w,l*F,2.6,e%2?o.dunkel:o.hell,o.hell,0,o.spitze));
  for(const z of[.62*sg]){[[2.4,.02],[6.6,.12]].forEach(([x,w])=>feder(i,x,.8,w,7.6,2.7,o.deck,o.hell,z));[[1.4,.36],[5,.62],[8.4,.95]].forEach(([x,w])=>feder(i+1,x,.8,w,7.8,2.5,o.deck,o.hell,z))}}}
 // Gesicht: E, haut, iris, haar (Brauen), mund
 function antlitz(E,o){an(HD);W.kopf(E,o.haut,{kinn:[1.9,2],nase:.5,wange:ton(o.haut,.86)});an(AUG);for(const s of S2)W.blick(E,s,{z:2.45,y:E.y-.2,w:1.6,h:1.12,iris:o.iris,schraeg:.32,lid:'#2c1c14',hoehle:ton(o.haut,.82)});
  an(HD);for(const s of S2)WB.braue(E,s,2.5,E.y+1.5,1.55,.4,.3,o.braue,.4);W.hart(E,E.y-3.4,1.15,o.mund||'#b0525a',.1)}
 // Beine mit Beinschienen
 function beineS(o){for(const[t,s,f]of BEIN){an(t);dreh([[-.8,2.8],[2,3],[7.6,2.3]],{c:o.hose,n:11});an(s,o.gl??1);kug(.5,0,0,2.5,2.4,2.4,o.knie,{n:9,m:5});dreh([[.6,2.45],[3.4,2.75],[7.8,1.9]],{c:o.schiene,n:12});
  an(f,.9);dreh([[-2.2,3.6,1.9,1.5],[-1.4,3.7,2.1,1.5],[.2,2.4,2,.5],[2.2,1.95,1.95,-.1]],{c:o.schiene,n:12});if(o.sporn)blatt([-1,1.4,0],[-.9,1,0],4.4,.9,o.sporn)}}
 // Gleve: Schaft, Ringe, Schwingen am Kopf, Klinge
 function gleve(o){an(WPN,.2);dreh([[-20,.95],[15,1]],{c:o.schaft,n:9});an(WPN,1);for(const y of[-18.6,-9,3.4,13.4])dreh([[y,1.4],[y+1.2,1.4]],{c:o.gold,n:10});dreh([[-23.6,.05],[-21,1.1],[-19.4,1.2]],{c:o.gold,n:8});kug(0,16.2,0,2,2,1.8,o.gold,{n:10,m:6});}

 // ---------- S1: aufgeraeumt. Gleiche Walkuere, ruhige Flaechen: glatter Helm mit EINEM Fluegelpaar, schlichter Heiligenschein, breite saubere Schwingen
 function sera1(){const st='#d6deee',st2='#9fb0d2',bl='#2b4ea6',bl2='#7fb2ff',tu='#f3f0ea',we=ton('#ffffff',1.2),ha='#f0cba8',hr='#f0d27a',hr2='#c99a3e',li='#ffd968';
  an(HIP);dreh([[-3.4,3.3,4],[0,3.8,4.6],[3.2,2.9,3.4]],{c:bl,n:14});an(HIP,1);dreh([[.4,4.35,5.05],[2.6,3.9,4.5]],{c:GOLD,n:16,auf:1});kug(4.4,1.5,0,.7,1.5,1.5,bl2,{n:10,m:5});
  an(HIP);WB.rock(ZUS+1,[[1.6,4.1,4.8,0],[-2.6,5.5,6.3,.4],[-8,6.9,8.1,.85],[-14,8.6,10,1]],tu,{a0:.72,a1:TAU-.72,n:22,innen:bl,fal:.35});an(HIP,.9);WB.rock(ZUS+1,[[-12.6,8.25,9.65,.96],[-14.1,8.7,10.1,1]],GOLD,{a0:.72,a1:TAU-.72,n:22,fal:.35});
  an(CH);dreh([[-1.2,2.8,3.4],[1.6,3,3.6],[3,3.5,4.1]],{c:bl,n:16});an(CH,1);dreh([[1.4,3.5,4.1],[4,4.3,4.9],[7,4.8,5.5],[9.6,3.9,5],[11,2.3,2.8]],{c:st,n:18});dreh([[1.1,3.65,4.25],[2.1,3.8,4.4]],{c:GOLD,n:16,auf:1});dreh([[10,3.5,4.4],[11.5,2.6,3.1]],{c:GOLD,n:16,auf:1});
  an(CH);dreh([[10.8,1.7,1.8],[13,1.6,1.7]],{c:ha,n:10});an(CH,1);kug(5.1,6.8,0,.5,2,2,GOLD,{n:12,m:5});an(CH,2);kug(5.5,6.8,0,.45,1.35,1.35,ton(bl2,1.15),{n:10,m:5});
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.3],[3,2.3],[6.8,1.9]],{c:bl,n:10});an(a,1);kug(0,-.1,s*.7,4.4,3.7,4.5,st,{n:14,m:7});reif(2,4.55,.9,GOLD,1,4.65);
   an(f);dreh([[-.4,1.9],[2.6,2]],{c:tu,n:9});an(f,1);dreh([[1.8,2.9],[3.4,2.5],[7,2]],{c:st,n:12});reif(2,2.98,.8,GOLD);an(h,.5);kug(0,0,0,2.3,2.2,2.3,st2,{n:10,m:6})}
  beineS({hose:bl,knie:GOLD,schiene:st});
  const E={x:.3,y:6.2,z:0,rx:5.9,ry:6.4,rz:5.6};antlitz(E,{haut:ha,iris:'#3a9cff',braue:hr2});
  an(HD);WB.kappe(E,[[-.4,.5,2],[2.4,.7,1.75],[5.6,.8,1.5],[8.4,.7,1.3],[10,.5,1.2]],hr,{n:18,w:.25});for(const s of S2)rohr([[1.6,6.4,s*5.6],[1,2,s*6.4],[.6,-3.4,s*6.2],[1.6,-8,s*5.4]],[1.2,1.7,1.4,.08],hr,7);W.strang(hr,hr2,[2,4.6],v=>(.6+.5*sin(Math.min(1,v+.1)*3))*(v>.96?.2:1),{welle:.03});
  an(HD,1);WB.kappe(E,[[7.8,1.1,1.25],[9,1.3,.5],[9.8,1.35,0],[11.6,1.3,0],[13.2,1.1,0],[14.2,.2,0]],st,{n:22,w:0});dreh([[8.4,7.1,6.8,.3],[9.8,6.8,6.5,.3]],{c:GOLD,n:20,auf:1});
  for(const s of S2){an(HD,1);kug(.2,8.6,s*6.7,1.7,1.7,.8,GOLD,{n:12,m:5});an(HD);const F=(w,l,b,c)=>blatt([-.2,8.8,s*7.1],[-sin(w),cos(w),s*.24],l,b,c,'#ffffff',{quer:[0,0,1]});F(.34,11.4,1.7,st2);F(.78,9.6,1.6,we);F(1.22,7.4,1.4,st2)}
  an(HD,2);kug(7.4,9.2,0,.5,1.1,.9,ton(bl2,1.2),{n:8,m:4});kreis(-6.8,10,0,8.6,.5,ton(li,1.2),0,TAU,24,5);
  schwingen({hell:we,dunkel:'#e6edfb',arm:we,deck:'#c3d3f4',spitze:'#ffdf6a'});
  gleve({schaft:'#34508e',gold:GOLD});for(const s of S2)rohr([[0,15.6,0],[s*3.6,16.4,0],[s*5,19.6,0]],[1.1,.9,.08],GOLD,6);
  an(WPN,.9);WB.klinge([[17,-1.2,1.6,.8],[21,-2,3.8,.95],[28,-2,4.6,.9],[34,-.6,3.4,.6],[39.4,1.6,1.8,.06]],st2,'#ffffff',{m:.3})}

 // ---------- S2: STERNENSERAPH. Sechs Schwingen (Ruecken, Huefte, Schlaefen), nachtblaues Kleid, Silberhaar, Strahlenstern hinter dem Kopf, Mondlanze
 function sera2(){const na='#232a63',na2='#3b3f92',vi='#7a78e8',si='#e8ecff',si2='#a9b2e6',ha='#e9cdbd',ho='#ffe08a',we=ton('#f4f6ff',1.18),hot=ton(ho,1.25);
  an(HIP);dreh([[-3.4,3.2,3.9],[0,3.7,4.4],[3.2,2.7,3.2]],{c:na,n:14});an(HIP,1);dreh([[1.4,3.7,4.3],[2.6,3.4,4]],{c:GOLD,n:16,auf:1});an(HIP,2);stern(4,1.6,0,2.6,hot);
  an(HIP);WB.rock(ZUS+1,[[1.4,4,4.7,0,na],[-3,5.4,6.2,.4,na],[-9,7.2,8.4,.85,na2],[-15,9.6,11,1,vi]],na,{a0:.62,a1:TAU-.62,n:24,innen:si2,fal:.5,zack:(u,i)=>-sin(u*3.1416)*1.6+(i%2?.7:0)});
  // Hueftschwingen: legen sich wie ein zweiter Rock nach hinten
  for(const s of S2){an(HIP);for(const[w,l,c]of[[.2,15,we],[.55,14,si2],[.9,12,we],[1.25,9.4,si2]])blatt([-2.6,1.6,s*3.6],[-.55-sin(w)*.5,-cos(w),s*(.5+w*.35)],l,2.1,c,'#ffffff',{quer:[1,0,s*.6]})}
  an(CH);dreh([[-1.2,2.6,3.2],[1.6,2.9,3.5],[5,4.1,4.7],[7.4,4.3,5],[9,3.7,4.6]],{c:na,n:18});an(CH,1);dreh([[8.6,3.9,4.75],[9.6,3.5,4.4]],{c:GOLD,n:16,auf:1});an(CH);dreh([[8.8,3.4,4.3],[10.6,2.2,2.8],[11.6,1.7,1.9],[13,1.6,1.7]],{c:ha,n:12});
  an(CH,1);for(const s of S2)rohr([[3.1,1.4,s*.4],[4.6,5,s*2.2],[3.4,9,s*3.6]],.34,GOLD,5);an(CH,2);kug(4.6,6.4,0,.4,.9,.9,hot,{n:8,m:4});if(fein())for(const[y,z]of[[3,2.4],[4.4,-2.9],[7.4,2.6],[2.2,-1.6],[7.6,-2.4]])kug(3.2+y*.13,y,z,.22,.26,.26,hot,{n:5,m:3});
  for(const[a,f,h,s]of ARM){an(a);kug(0,-.1,0,2.5,2.3,2.5,ha,{n:10,m:6});dreh([[-.4,2.2],[3,2.1],[6.8,1.8]],{c:ha,n:10});an(a,1);reif(2.4,2.35,.9,GOLD);an(a);for(const w of[-.5,.1,.7])blatt([0,-1,s*1.2],[sin(w)*.8-.2,.55,s*.9],5.6,1.4,w?we:si2,'#ffffff');
   an(f);dreh([[-.4,1.8],[2,1.9],[7,1.6]],{c:na,n:10});dreh([[1.2,2],[4.2,2.6],[7.4,3.4]],{c:na2,n:12,auf:1});an(f,1);reif(7.1,3.4,.6,GOLD);an(h);kug(0,0,0,1.9,1.9,1.9,ha,{n:9,m:6})}
  beineS({hose:na2,knie:GOLD,schiene:GOLD,gl:1,sporn:we});
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:'#8a8cff',braue:si2,mund:'#a8506a'});
  an(HD);WB.kappe(E,[[-.6,.5,2],[2,.8,1.75],[5.4,1,1.5],[8.2,1,1.15],[10.2,.9,.72],[12,.7,.3],[13,.2,0]],si,{n:22,w:.32});for(const s of S2){rohr([[3.6,10.6,s*2.6],[4,7.4,s*5.4],[2.4,1.6,s*6.6],[2.2,-5,s*6],[3.6,-11,s*5]],[1.2,1.6,1.7,1.3,.08],si,7);rohr([[4.8,11,s*.8],[5.6,9.2,s*3.4],[4,5.6,s*5.6]],[1.2,1.1,.2],si2,6)}W.strang(si,vi,[2.3,5.6],v=>(.7+.6*sin(Math.min(1,v+.1)*3))*(v>.96?.2:1),{welle:.05});
  an(HD,1);rohr([[5.4,9.6,-4],[6.7,9.2,0],[5.4,9.6,4]],.42,GOLD,5);an(HD,2);stern(6.9,9.8,0,2.2,hot);
  for(const s of S2){an(HD);for(const[w,l,c]of[[.5,10,we],[.95,9,si2],[1.4,7,we]])blatt([-1,8,s*6],[-sin(w)*.9,cos(w),s*.62],l,1.5,c,'#ffffff',{quer:[0,0,1]})}
  // Strahlenstern hinter dem Kopf: feiner Ring, acht Zacken, die senkrechten lang
  an(HD,2);kreis(-7.6,8,0,8.4,.34,hot,0,TAU,24,4);kreis(-7.6,8,0,6.6,.2,hot,0,TAU,20,4);for(let i=0;i<8;i++){const a=i/8*TAU+1.5708,l=i%4===0?8.6:i%2?2.6:4.8;rohr([[-7.6,8+sin(a)*8.2,cos(a)*8.2],[-7.8,8+sin(a)*(8.4+l),cos(a)*(8.4+l)]],[.75,.04],hot,4)}
  schwingen({hell:we,dunkel:'#d8ddfb',arm:we,deck:si2,spitze:vi,f:1.08});
  gleve({schaft:na2,gold:GOLD});an(WPN,1);for(const s of S2)rohr([[0,17,0],[s*4.6,18.4,0],[s*7.2,23,0],[s*6,28.6,0]],[1.3,1.5,1.1,.05],GOLD,7);an(WPN,2);for(const s of S2)rohr([[s*2,18.8,0],[s*4.8,20,0],[s*6,23.4,0]],[.3,.5,.05],hot,4);WB.klinge([[18,-1.4,1.4,.9],[25,-2.3,2.3,1],[39.4,-.05,.05,.05]],ton('#cfd4ff',1.05),ton('#ffffff',1.15),{m:.5})}

 // ---------- S3: DIE GEFALLENE. Schwarze Ruestung mit Glutrissen, Kapuze, zerbrochener Heiligenschein. Rechts eine weisse Schwinge, links nur noch Knochen mit Federn aus Glut
 function sera3(){const sw='#33303c',sw2='#1f1d27',el='#efe6d6',el2='#cdbfa8',gl='#ff8a2c',gh=ton('#ff9a3a',1.3),gg=ton('#ffd27a',1.3),ha='#e4c3ae',kn='#d9cdb8',we=ton('#fbf7ef',1.14),ro='#8c2430';
  const riss=(b,P,r=.24)=>{an(b,2);rohr(P,P.map((_,i)=>i&&i<P.length-1?r:r*.35),gh,4)};
  an(HIP);dreh([[-3.4,3.3,4],[0,3.8,4.6],[3.2,2.9,3.4]],{c:sw2,n:14});an(HIP,.9);dreh([[.4,4.35,5.05],[2.6,3.9,4.5]],{c:sw,n:14,auf:1});an(HIP,1);kug(4.3,1.5,0,.7,1.7,1.7,GOLD,{n:10,m:5});an(HIP,2);kug(4.8,1.5,0,.45,1,1,gh,{n:8,m:4});
  an(HIP);WB.rock(ZUS+1,[[1.6,4.1,4.8,0],[-3,5.5,6.3,.4],[-9,7.1,8.3,.85],[-14.5,8.8,10.2,1]],el,{a0:.7,a1:TAU-.7,n:22,innen:ro,fal:.5,zack:(u,i)=>[0,2.4,-.8,1.6,-1.8,2.8,.4][i%7]});
  an(HIP);orte([4.3,.4,0],rot(0,.05,0),()=>dreh([[-13,.2,1.4],[-11,.3,2.6],[-4,.3,2.4],[0,.3,2]],{c:ro,n:6}));an(HIP,2);stern(4.9,-6,0,2,gh);
  an(CH);dreh([[-1.2,2.8,3.4],[1.6,3,3.6],[3,3.5,4.1]],{c:sw2,n:14});an(CH,.9);dreh([[1.4,3.6,4.2],[4,4.5,5],[7,5,5.7],[9.6,4,5.1],[11,2.4,2.9]],{c:sw,n:16});an(CH,1);dreh([[1,3.7,4.3],[2,3.9,4.5]],{c:GOLD,n:16,auf:1});
  riss(CH,[[4.6,3.2,-1],[5.1,5,.3],[5.2,6.6,-.7],[5,8.2,.8],[4.3,9.6,.3]],.36);riss(CH,[[5.2,6.4,-.6],[4.9,7,-2.2],[4.1,7.4,-3.7]]);riss(CH,[[5.1,5,.3],[4.8,4.6,1.9],[4,5.2,3.3]]);
  // Kapuzenkragen
  an(CH);dreh([[8.2,5.6,6.9,-.5],[10.4,5,6,-.6],[12.4,3.6,4.2,-.9]],{c:el,n:16,a0:.35,a1:TAU-.35,auf:1});an(CH,1);kug(4.2,9.8,0,.6,1,1,GOLD,{n:8,m:4});
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.3],[3,2.3],[6.8,1.9]],{c:sw2,n:10});an(a,.9);for(const[y,r]of[[-.4,4.8],[1.5,4.2],[3.2,3.6]])orte([0,y,s*.6],rot(0,0,0),()=>dreh([[-2,r*.35],[-1,r*.86],[.4,r],[1.1,r*.98]],{c:sw,n:12,auf:1}));an(a,1);reif(.6,4.95,.5,GOLD,1,4.95);zacke([-.6,-1.4,s*3],[-1.2,-3.6,s*5.4],[-1,-6.4,s*6.4],1.3,sw);
   an(f,.9);dreh([[-.4,2],[2,3.2],[3.4,2.7],[7,2.1]],{c:sw,n:12});an(f,1);reif(2,3.25,.6,GOLD);riss(f,[[2.4,3,s*.6],[2.7,4.4,-s*.3],[2.2,6.2,s*.5]]);an(h,.6);kug(0,0,0,2.3,2.2,2.3,sw2,{n:9,m:6})}
  beineS({hose:sw2,knie:GOLD,schiene:sw});for(const[,s]of BEIN)riss(s,[[2.6,1.6,.4],[2.9,3.4,-.5],[2.3,5.6,.4]]);
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:gl,braue:'#8a7a68',mund:'#8a3c40'});
  // Goldene Halbmaske links, Glut im Riss
  an(HD,1);WB.fleck(E,[[-.5,9.6],[-3.4,10.2],[-5,7.6],[-4.9,4.6],[-3.6,2.8],[-3.9,4.7],[-2.4,4.6],[-1,5],[-.5,6.4]],.3,GOLD);an(AUG);W.blick(E,-1,{z:2.45,y:6,w:1.55,h:1.05,iris:gl,schraeg:.32,lid:'#2c1c14'});
  // Kapuze mit spitzem Schirm, helle Straehnen
  an(HD);WB.kappe(E,[[-1.4,1.5,1.7],[2,1.7,1.34],[5.6,1.8,1.14],[8.8,1.8,.98],[11,1.7,.62],[12.8,1.5,0],[14.2,.4,0]],el,{n:20,w:.1});rohr([[-.6,13,0],[-4.6,13.4,0],[-8.6,10.4,0]],[3.6,2.4,.1],el,8);
  for(const s of S2)rohr([[6.6,12,0],[6.3,10.4,s*3],[4.6,7.6,s*5.6],[3,2.4,s*6.4],[2.2,-1.6,s*5.6]],[.75,.8,.8,.8,.5],GOLD,5);for(const s of S2)rohr([[4.6,10.4,s*2.4],[4.4,6.6,s*4.9],[4.4,1,s*5.2],[4.8,-4.6,s*4.4]],[.8,1,.9,.08],'#e9dcc2',6);
  // Zerbrochener Heiligenschein: drei Stuecke, verschoben, dazwischen Funken
  an(HD,2);kreis(-7,11.4,0,8.8,.62,gg,.5,2.5,14,5);kreis(-7.6,10.4,1.4,8.8,.62,gg,2.8,4.1,9,5);kreis(-6.4,10,-1.6,8.8,.62,gh,4.7,6.2,10,5);for(const[y,z]of[[14.4,9],[8.8,-9.8],[1.8,3.4]])kug(-7,y,z,.45,.6,.45,gg,{n:5,m:3});
  // Rechte Schwinge weiss, linke: Knochen und Glut
  schwingen({hell:we,dunkel:el,arm:we,deck:el2,spitze:null,nur:1});
  const i=CAP+2;an(i);rohr([[-.8,0,0],[5,1.3,0],[11,.4,0]],[1,.8,1],kn,7);kug(11,.4,0,1.5,1.5,1.3,kn,{n:8,m:5});an(i+1);rohr([[0,.4,0],[5,1.3,0],[10.6,.2,0],[14.4,-3.4,0]],[.95,.75,.6,.06],kn,7);
  const glut=(b,x,w,l)=>{an(b);const d=[sin(w),-cos(w),0],q=[x+d[0]*l*.5,d[1]*l*.5,0],e=[x+d[0]*l,d[1]*l,0];rohr([[x,.2,0],[q[0]+.5,q[1],0],e],[.6,.4,.05],kn,5);W.GL=2;orte([x,0,0],[[cos(w),sin(w),0],d,[0,0,-1]],()=>WB.klinge([[l*.3,-.3,.3,.15],[l*.55,-1.5,1.5,.25],[l*.86,-1.1,1.1,.2],[l*1.12,-.05,.05,.04]],gh,gg,{m:.5}))};
  glut(i,3,0,10);glut(i,8,.14,13);[[1,.34,16],[4.4,.6,17],[7.6,.9,16],[10.4,1.28,13]].forEach(([x,w,l])=>glut(i+1,x,w,l));
  gleve({schaft:sw2,gold:GOLD});for(const s of S2)zacke([0,15.6,0],[s*3.4,17.6,0],[s*4.4,22,0],1.1,sw);an(WPN,.9);WB.klinge([[17,-1.4,1.8,.9],[21,-2.6,4.4,1],[28,-2,5.4,.95],[34,-.2,4,.6],[40,2.4,2.5,.06]],sw,el,{m:.35});an(WPN,2);for(const s of S2)rohr([[.2,19,s*1],[1,24,s*1.1],[1.2,30,s*.95],[2,35,s*.6]],[.2,.4,.35,.05],gh,4)}

 // ---------- S4: SONNENGOETTIN. Dunkle Haut, Flammenhaar, grosse Sonnenscheibe im Ruecken; statt Federn schweben goldene Strahlenklingen
 function sera4(){const ha='#9c6240',el='#fff2da',el2='#e2cfa8',ro='#b5281e',tk='#27b0a4',fl=[ton('#ff4a14',1.15),ton('#ff8a1e',1.25),ton('#ffd048',1.3)],hot=ton('#ffe27a',1.3);
  an(HIP);dreh([[-3.4,3.3,4],[0,3.8,4.6],[3.2,2.8,3.3]],{c:el,n:14});an(HIP,1);dreh([[.2,4.3,5],[2.8,3.7,4.3]],{c:GOLD,n:16,auf:1});an(HIP,2);kug(4.3,1.5,0,.6,1.5,1.5,hot,{n:12,m:5});
  an(HIP);WB.rock(ZUS+1,[[1.4,4.1,4.8,0],[-4,5.8,6.7,.45],[-10,7.6,8.9,.85],[-16,9.6,11.2,1]],el,{a0:.66,a1:TAU-.66,n:24,innen:ro,fal:.55});an(HIP,.9);WB.rock(ZUS+1,[[-14.4,9.15,10.7,.96],[-16.2,9.75,11.35,1]],GOLD,{a0:.66,a1:TAU-.66,n:24,fal:.55});
  orte([4.4,.4,0],null,()=>{W.K=ZUS+1;W.GL=0;dreh([[-15,.25,2.3],[-13,.3,2.3],[0,.3,1.9]],{c:ro,n:6});W.GL=1;dreh([[-14.6,.4,2.4],[-13.4,.4,2.4]],{c:GOLD,n:6})});
  an(CH);dreh([[-1.2,2.7,3.3],[1.6,3,3.6],[3,3.5,4.1]],{c:el,n:16});an(CH,1);dreh([[1.6,3.5,4.1],[4,4.3,4.9],[7,4.7,5.4],[9.4,3.9,5]],{c:GOLD,n:18});an(CH,2);kug(4.6,6,0,.45,1.3,1.3,hot,{n:12,m:4});for(let i=0;i<8;i++){const a=i/8*TAU;rohr([[4.7,6+sin(a)*1.7,cos(a)*1.7],[4.4,6+sin(a)*2.9,cos(a)*2.9]],[.34,.04],hot,4)}
  // Halskragen aus Reihen: Gold, Rot, Tuerkis
  for(const[y,a,b,c,g]of[[8.6,6.3,7.3,GOLD,1],[9.5,5.4,6.3,tk,.5],[10.4,4.4,5.2,ro,.4],[11.3,3.3,3.9,GOLD,1]]){an(CH,g);dreh([[y-.5,a,b],[y+.7,a-1,b-1.1]],{c,n:18,auf:1})}an(CH);dreh([[10.6,1.8,1.9],[13,1.6,1.7]],{c:ha,n:10});
  for(const[a,f,h,s]of ARM){an(a);kug(0,-.1,0,2.6,2.5,2.6,ha,{n:10,m:6});dreh([[-.4,2.3],[3,2.2],[6.8,1.85]],{c:ha,n:10});an(a,1);kug(0,-.9,s*1.1,3.7,2.5,3.5,GOLD,{n:12,m:5});for(const w of[-.6,0,.6])zacke([sin(w)*2.4,-1.6,s*3],[sin(w)*3.8,-2.6,s*5],[sin(w)*4.8,-2.6,s*7],.8,GOLD);reif(4.6,2.3,1.1,GOLD);
   an(f);dreh([[-.4,1.9],[2,2],[7,1.6]],{c:ha,n:10});an(f,1);dreh([[2.4,2.3],[4.6,2.6],[7,2]],{c:GOLD,n:12});an(f,.4);reif(4.6,2.72,.8,tk,.4);an(h);kug(0,0,0,2,1.95,2,ha,{n:9,m:6})}
  beineS({hose:el2,knie:GOLD,schiene:GOLD,gl:1});
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:'#ffc23a',braue:'#3a1c10',mund:'#7a2a24'});an(HD,1);for(const s of S2)WB.fleck(E,[[s*2.2,3.6],[s*3.2,3.9],[s*3,2.9]],.2,GOLD);
  // Flammenhaar: drei Schichten, lodert nach hinten oben
  an(HD);WB.kappe(E,[[1,.4,1.9],[4,.7,1.6],[7,.9,1.35],[9.4,.8,.95],[11.2,.6,.5],[12.6,.2,0]],'#d23a12',{n:18,w:.35});an(HD,2);
  for(const[y,z,l,h,k]of[[11.4,0,9,9.5,2],[10.8,2.6,8.6,7.6,1],[10.8,-2.6,8.6,7.6,1],[9,4.6,8.4,4.6,0],[9,-4.6,8.4,4.6,0],[6,5.4,8.6,1.4,1],[6,-5.4,8.6,1.4,1],[8.6,0,12,5,0],[5.4,2.6,11.4,1,2],[5.4,-2.6,11.4,1,2],[2.6,4.6,8.4,-2.6,0],[2.6,-4.6,8.4,-2.6,0]])rohr([[-1,y,z],[-3.6-l*.2,y+h*.15,z*1.25],[-3.4-l*.55,y+h*.7,z*1.2],[-3-l*.8,y+h,z*1.5]],[2.3,2.4,1.3,.05],fl[k],6);
  an(HD,1);kante(E,[[7.6,1.2,1.3],[9,1.3,.8],[9.4,1.35,0]],.5,GOLD);for(let i=-3;i<=3;i++){const a=i*.3;orte([5.4-Math.abs(i)*.5,9.2,i*1.35],null,()=>rohr([[0,0,0],[.5,(5.6-Math.abs(i)*.9)*cos(a),(5.6-Math.abs(i)*.9)*sin(a)]],[.62,.05],GOLD,5))}an(HD,2);kug(6.5,9.5,0,.5,1.1,1.1,hot,{n:10,m:4});
  // Sonnenscheibe im Ruecken
  an(CH,1);kreis(-7.4,9,0,15,.85,GOLD,0,TAU,28,6);an(CH,2);kreis(-7.4,9,0,13,.4,hot,0,TAU,24,4);for(let i=0;i<16;i++){const a=i/16*TAU,l=i%2?3.4:6.6;an(CH,i%2?2:1);rohr([[-7.4,9+sin(a)*15.4,cos(a)*15.4],[-7.6,9+sin(a)*(15.6+l),cos(a)*(15.6+l)]],[i%2?.8:1.25,.05],i%2?hot:GOLD,4)}
  // Strahlenklingen: schweben frei neben der Scheibe
  const strahl=(b,x,w,ab,l,br)=>{const d=[sin(w),-cos(w),0];orte([x+d[0]*ab,d[1]*ab,0],[[cos(w),sin(w),0],d,[0,0,-1]],()=>{W.K=b;W.GL=1;WB.klinge([[0,-.1,.1,.1],[l*.22,-br,br,.6],[l*.7,-br*.7,br*.7,.45],[l,-.05,.05,.05]],GOLD,'#ffe9a8',{m:.5});W.GL=2;for(const z of S2)rohr([[0,l*.18,z*.5],[0,l*.78,z*.42]],[.42,.1],hot,4)})};
  for(const i of[CAP,CAP+2]){strahl(i,8,.1,5,11,1.5);[[1,.42,6,15,1.7],[4,.78,6,17,1.8],[7,1.14,5,17,1.8],[9,1.5,4,15,1.6],[10,1.88,3,11,1.3]].forEach(q=>strahl(i+1,...q))}
  // Sonnenspeer
  gleve({schaft:'#7a2a1c',gold:GOLD});an(WPN,1);{const L=[];for(let i=0;i<=18;i++){const a=i/18*TAU;L.push([cos(a)*4.6,21+sin(a)*4.6,0])}rohr(L,.7,GOLD,5);for(let i=0;i<8;i++){const a=i/8*TAU;if(i!==2&&i!==6)rohr([[cos(a)*4.8,21+sin(a)*4.8,0],[cos(a)*7.4,21+sin(a)*7.4,0]],[.85,.05],GOLD,4)}}an(WPN,2);kug(0,21,0,2.7,2.7,.9,hot,{n:14,m:6});an(WPN,.9);WB.klinge([[25,-1.4,1.4,.8],[29,-2.2,2.2,.9],[40,-.05,.05,.05]],GOLD,'#fff0c0',{m:.5})}

 // ---------- S5: STURMGOETTIN. Gewitterwolken als Pelz und Saum, Trommelkranz im Ruecken, Schwingen und Speer aus Blitzen, Haar steht im Wind
 function sera5(){SP=.82;const ta='#2f4258',ta2='#20303f',st='#9fb4c6',cu='#c98a4a',ha='#e6c0a4',wo='#eef4fa',wo2='#a9bccd',wo3='#6f869c',bl=ton('#5fe6ff',1.3),bw=ton('#e8fdff',1.35),ge=ton('#ffe45a',1.3);
  const wolke=(b,L)=>{an(b);L.forEach(([x,y,z,r],i)=>kug(x,y,z,r,r*.8,r,[wo,wo2,wo3][i%3],{n:7,m:fein()?4:3}))};
  // Blitz von p in Richtung w (Ebene des Fluegels), Zickzack
  const zick=(p,d,q,l,r,c,n=5)=>{const L=[],R=[];for(let i=0;i<=n;i++){const t=i/n,k=(i%2?1:-1)*(i&&i<n?1:0)*r*1.7;L.push([p[0]+d[0]*l*t+q[0]*k,p[1]+d[1]*l*t+q[1]*k,p[2]+d[2]*l*t+q[2]*k]);R.push(i===n?.05:r*(1-t*.55))}rohr(L,R,c,4)};
  an(HIP);dreh([[-3.4,3.4,4.1],[0,3.8,4.6],[3.2,2.9,3.4]],{c:ta2,n:14});an(HIP,1);dreh([[.2,4.4,5.1],[2.6,3.9,4.5]],{c:cu,n:14,auf:1});an(HIP,2);zick([4.7,3.6,.6],[0,-1,0],[0,0,1],5,.5,ge,4);
  an(HIP);WB.rock(ZUS+1,[[1.6,4.1,4.8,0,ta],[-3,5.6,6.4,.4,ta],[-8,7.2,8.4,.85,'#4a6680'],[-12,8.6,10,1,wo3]],ta,{a0:.7,a1:TAU-.7,n:22,innen:ta2,fal:.6});
  wolke(ZUS+2,[[2.4,-12.6,9.4,2.9],[-2.6,-13.4,10,3.5]]);wolke(ZUS+4,[[-2.6,-13.4,-10,3.5],[2.4,-12.6,-9.4,2.9]]);wolke(ZUS+3,[[-7,-13.6,6,3.5],[-9.4,-13.4,0,3.9],[-7,-13.6,-6,3.5]]);
  an(CH);dreh([[-1.2,2.8,3.4],[1.6,3,3.6],[3,3.5,4.1]],{c:ta2,n:14});an(CH,.8);dreh([[1.4,3.6,4.2],[4,4.5,5],[7,4.9,5.6],[9.6,4,5],[11,2.4,2.9]],{c:st,n:16});an(CH,.4);for(const s of S2)orte([0,0,0],null,()=>rohr([[4,2,s*1],[5,5.4,s*3],[3.4,9.4,s*3.8]],[.5,.9,.6],ta,6));an(CH,2);zick([5.1,9.6,.5],[0,-1,0],[0,0,1],7,.55,bl,4);an(CH);dreh([[10.6,1.8,1.9],[13,1.6,1.7]],{c:ha,n:10});
  // Wolkenpelz auf den Schultern
  wolke(CH,[[-2.6,11.4,5,3.3],[1.4,11,5.6,2.6],[-4.6,11.6,1.8,3.2],[-4.6,11.6,-1.8,3.2],[1.4,11,-5.6,2.6],[-2.6,11.4,-5,3.3]]);
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.4],[3,2.3],[6.8,1.9]],{c:ta,n:10});wolke(a,[[0,-1,s*1.6,3.7],[2,.4,s*2.4,2.5],[-2,.6,s*2.4,2.6]]);an(f,.8);dreh([[-.4,1.9],[1.4,2.9],[3.4,2.6],[7,2]],{c:st,n:12});reif(1.6,3,.8,cu);an(f,2);zick([2.7,2.2,0],[0,1,0],[0,0,s],4.6,.36,bl,4);an(h);kug(0,0,0,2.1,2,2.1,ha,{n:9,m:6})}
  beineS({hose:ta,knie:cu,schiene:st});if(fein())for(const[,s]of BEIN)wolke(s,[[1.2,6.6,1.6,1.9],[1.2,6.4,-1.6,1.8],[-1.6,6.6,0,2.2]]);
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:'#4ae4ff',braue:'#7f98ac',mund:'#8a4a58'});an(HD,2);for(const s of S2)WB.band(E,[[s*2.6,4],[s*3.3,3.3],[s*3,2.4],[s*3.6,1.5]],[[s*2.2,3.8],[s*2.8,3.2],[s*2.5,2.3],[s*3.3,1.3]],.24,bl);
  // Haar: hell, vom Wind nach oben und hinten gerissen, mit Blitzstraehnen
  an(HD);WB.kappe(E,[[-.6,.5,2],[2.4,.9,1.75],[5.6,1.1,1.45],[8.4,1.1,1.05],[10.4,.9,.6],[12.2,.6,.2],[13,.1,0]],'#dfeaf4',{n:18,w:.4});
  for(const[y,z,l,h,c]of[[11.6,0,10,8.6,wo],[11,2.4,9,10,'#c9dcec'],[11,-2.4,9,10,'#c9dcec'],[9.4,4.6,10,6,wo],[9.4,-4.6,10,6,wo],[6.4,5.6,11,3,'#b4cbe0'],[6.4,-5.6,11,3,'#b4cbe0'],[3,5.2,11,-.6,wo],[3,-5.2,11,-.6,wo],[5,0,14,2,'#c9dcec']])rohr([[1-(y<8?2:0),y,z],[-3-l*.2,y+h*.35,z*1.3],[-3-l*.6,y+h*.6,z*1.25+(z?0:1)],[-3-l,y+h,z*1.7]],[2,2.2,1.2,.05],c,6);an(HD,2);for(const s of S2)zick([-2,10.4,s*3.4],nrm([-1,.75,s*.35]),[0,.5,.86*s],12,.55,bl,5);
  an(HD,1);rohr([[3.6,9,-4.6],[6.2,8.8,-2.2],[6.9,8.4,0],[6.2,8.8,2.2],[3.6,9,4.6]],.5,cu,5);an(HD,2);for(const s of S2)zick([6,9.2,s*2.4],nrm([.1,1,s*.45]),[0,0,1],7,.62,ge,4);kug(7.2,8.9,0,.5,.9,.9,bl,{n:8,m:4});
  // Trommelkranz: Kupferring mit sieben Trommeln, jede mit leuchtendem Fell
  an(CH,1);kreis(-8,8,0,15.4,.6,cu,-.55,3.69,24,5);for(let i=0;i<7;i++){const a=-.45+i*(4.04/6),y=8+sin(a)*15.4,z=cos(a)*15.4;orte([-8,y,z],[[0,1,0],[1,0,0],[0,0,-1]],()=>{W.K=CH;W.GL=.2;dreh([[-1.5,2.7],[0,3.1],[1.5,2.7]],{c:'#8a3a2c',n:10});W.GL=1;dreh([[1,3],[1.7,2.95]],{c:cu,n:10,auf:1});W.GL=0;dreh([[1.5,2.6],[1.75,2.6]],{c:'#f4ead2',n:10})});an(CH,2);zick([-6.1,y+1.8,z+.4],[0,-1,0],[0,0,1],3.6,.42,bl,3)}
  // Schwingen aus Blitzen, an der Wurzel Wolken
  for(const i of[CAP,CAP+2]){wolke(i,[[2,0,0,2.7],[5.6,.6,0,2.4],[9,.2,0,2]]);if(fein())wolke(i+1,[[1,.2,0,2],[4,.6,0,1.6]]);const b=(k,x,w,l,r,c)=>{an(k,2);zick([x,0,0],[sin(w),-cos(w),0],[cos(w),sin(w),0],l,r,c,5)};b(i,4,-.1,13,.95,bl);b(i,9,.1,16,1,bw);[[1.4,.36,19,1.1,bl],[3.6,.7,21,1.1,ge],[5.6,1.02,21,1.1,bl],[6.8,1.36,19,1,bw],[7.4,1.74,14,.85,bl]].forEach(q=>b(i+1,...q))}
  // Blitzspeer
  gleve({schaft:ta2,gold:cu});an(WPN,2);{const P=[[0,16.6],[-2.6,23],[.6,23.4],[-1.4,30],[1.8,30.2],[1.2,40.4]],B=[[2.4,17.4],[1.6,21.6],[4.6,22],[2.4,28.2],[5,28.6],[1.3,40.4]];for(const v of S2){W.neuesTeil();for(let j=0;j<5;j++){const q=[P[j],B[j],B[j+1],P[j+1]].map((p,k)=>W.tx([p[0],p[1],v*(j===4&&k>1?.05:.7)])),m=W.tx([1,28,-v*30]),c=j%2?bl:bw;W.dr(q[0],q[1],q[2],c,c,c,m);W.dr(q[0],q[2],q[3],c,c,c,m)}for(const R of[P,B])for(let j=0;j<5;j++){const a=R[j],e=R[j+1],q=[[a[0],a[1],.7],[e[0],e[1],j===4?.05:.7],[e[0],e[1],j===4?-.05:-.7],[a[0],a[1],-.7]].map(W.tx),m=W.tx([1.2,28,0]);if(v>0){W.dr(q[0],q[1],q[2],bl,bl,bl,m);W.dr(q[0],q[2],q[3],bl,bl,bl,m)}}}}an(WPN,1);for(const s of S2)zacke([0,15.8,0],[s*3.4,16.6,0],[s*4.6,20,0],1.1,cu)}

 // ---------- S6: GLASENGEL. Eine Heilige aus dem Kirchenfenster: Schwingen, Rock, Strahlenkranz und Klinge aus leuchtendem Buntglas in Blei gefasst
 function sera6(){SP=.84;const bl='#2b2733',po='#f5f1f6',po2='#d5cfe0',ha='#f1d6c6',hr='#8c2f35',hr2='#c0564a',G=['#e8384f','#3f74f0','#ffb638','#2fbf86','#9a55e6','#ff86b4'].map(c=>ton(c,1.12)),hell=G.map((_,i)=>ton(['#ff8a94','#8ab4ff','#ffdc8a','#8aeebf','#cfa4ff','#ffc4dc'][i],1.15));
  // Scheibe: ebenes Vieleck in der xy-Ebene, von beiden Seiten sichtbar
  const scheibe=(P,c,c2=c,z0=0,d=.22)=>{for(const v of S2){W.neuesTeil();const q=P.map(p=>W.tx([p[0],p[1],z0+v*d])),mx=P.reduce((a,p)=>a+p[0],0)/P.length,my=P.reduce((a,p)=>a+p[1],0)/P.length,mi=W.tx([mx,my,z0+v*(d+.12)]),m=W.tx([mx,my,z0-v*30]);for(let i=0;i<P.length;i++)W.dr(mi,q[i],q[(i+1)%P.length],c2,c,c,m)}};
  const blei=(b,P,r=.36)=>{if(!fein()&&(r<.34||P.length>4||P.length===3))return;an(b,.5);rohr(P.map(p=>[p[0],p[1],p[2]||0]),r,bl,4)};
  an(HIP);dreh([[-3.4,3.3,4],[0,3.8,4.6],[3.2,2.8,3.3]],{c:po,n:14});an(HIP,1);dreh([[.4,4.3,5],[2.4,3.8,4.4]],{c:GOLD,n:16,auf:1});
  // Rock: Bahnen aus Glas, dazwischen Blei
  an(HIP,2);WB.rock(ZUS+1,[[1.2,4.1,4.8,0,'#ffb638'],[-3.4,5.7,6.6,.42,'#e8384f'],[-9,7.4,8.7,.85,'#9a55e6'],[-15.4,9.7,11.3,1,'#3f74f0']],'#e8384f',{a0:.62,a1:TAU-.62,n:20,innen:'#4a3a7a',fal:.4});an(HIP,.5);for(const[y,x,z,w]of[[-3.4,5.78,6.68,.42],[-9,7.5,8.8,.85]])WB.rock(ZUS+1,[[y+.35,x,z,w],[y-.35,x+.12,z+.14,w]],bl,{a0:.62,a1:TAU-.62,n:20,fal:.4});an(HIP,1);WB.rock(ZUS+1,[[-14.6,9.5,11.1,.97],[-16,9.95,11.6,1]],GOLD,{a0:.62,a1:TAU-.62,n:20,fal:.4});
  // Glasbahn vorn zwischen den Beinen
  orte([4.9,.6,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>{const Y=[0,-4.6,-9.6];W.K=ZUS+1;for(const[k,c]of[[0,1],[1,3]])for(const v of S2){W.GL=2;scheibe([[0,Y[k]],[v*2.1,Y[k]],[v*2.3,Y[k+1]],[0,Y[k+1]]],G[(c+(v>0?1:0))%6],hell[(c+(v>0?1:0))%6])}W.GL=2;scheibe([[-2.3,-9.6],[2.3,-9.6],[0,-14.6]],G[0],hell[0]);W.GL=.5;rohr([[0,0,0],[0,-9.6,0]],.3,bl,4);for(const y of[-4.6,-9.6])rohr([[-2.2,y,0],[2.2,y,0]],.3,bl,4);W.GL=1;rohr([[-2.1,0,0],[-2.4,-9.6,0],[0,-15,0],[2.4,-9.6,0],[2.1,0,0]],.38,GOLD,4)});
  an(CH);dreh([[-1.2,2.7,3.3],[1.6,2.9,3.5],[3,3.4,4]],{c:bl,n:14});an(CH,.7);dreh([[1.4,3.5,4.1],[4,4.3,4.9],[7,4.8,5.5],[9.6,3.9,5],[11.2,2.2,2.6]],{c:po,n:18});an(CH,1);dreh([[1.1,3.65,4.25],[2.1,3.8,4.4]],{c:GOLD,n:16,auf:1});dreh([[10.4,3.1,3.8],[11.8,2.3,2.7]],{c:GOLD,n:14,auf:1});an(CH);dreh([[10.6,1.8,1.9],[13,1.6,1.7]],{c:ha,n:10});
  // Kleine Rosette auf der Brust
  an(CH,1);kreis(5,6.6,0,2.5,.3,GOLD,0,TAU,14,4);an(CH,2);for(let i=0;i<6;i++){const a=i/6*TAU;kug(4.95,6.6+sin(a)*1.5,cos(a)*1.5,.4,.72,.72,G[i],{n:7,m:3})}kug(5.2,6.6,0,.4,.7,.7,hell[2],{n:7,m:3});
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.3],[3,2.3],[6.8,1.9]],{c:po2,n:10});an(a,.7);kug(0,-.2,s*.8,4,3.4,4,po,{n:14,m:7});reif(1.8,4.05,.8,GOLD,1,4.15);an(a,2);for(let i=0;i<(fein()?3:1);i++){const w=-.7+i*.7;kug(sin(w)*2.7,-2,s*(1.6+cos(w)*2),.95,.8,.95,G[(i*2+(s>0?0:1))%6],{n:6,m:4})}
   an(f);dreh([[-.4,1.9],[2,2.1],[4,2.1]],{c:po2,n:9});an(f,2);for(let i=0;i<6;i++){const u=i/6*TAU;dreh([[3,2.3],[7,2.9]],{c:G[i],n:5,a0:u+.1,a1:u+TAU/6-.1,auf:1})}an(f,.5);reif(3,2.4,.5,bl,.5);an(f,1);reif(7.1,3,.6,GOLD);an(h);kug(0,0,0,1.95,1.9,1.95,ha,{n:9,m:6})}
  beineS({hose:po2,knie:GOLD,schiene:po,gl:.7});
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:'#4a86ff',braue:'#6a2428',mund:'#b2404e'});
  an(HD);WB.kappe(E,[[-.8,.5,2],[2.4,.7,1.7],[5.6,.8,1.42],[8.4,.8,1.05],[10.6,.7,.6],[12.2,.4,.2],[12.9,.1,0]],hr,{n:20,w:.26});for(const s of S2){rohr([[4.4,10.4,s*1.6],[4.8,8,s*4.4],[2.4,3,s*6.3],[1.6,-3,s*6.2],[2.6,-9.6,s*5.2]],[1.1,1.4,1.6,1.4,.08],hr,7);rohr([[3.4,7.6,s*5.2],[2.6,1,s*6.6],[3.4,-5.4,s*6]],[.5,.8,.06],hr2,5)}W.strang(hr,hr2,[2.2,5.2],v=>(.7+.55*sin(Math.min(1,v+.1)*3))*(v>.96?.2:1),{welle:.05});
  // Spitzbogen-Krone mit drei Fenstern
  an(HD,1);kante(E,[[8,1.1,1.45],[8.8,1.3,.8],[9,1.35,0]],.55,GOLD);for(const[z,h,b,c]of[[0,7,1.5,1],[2.9,5,1.2,0],[-2.9,5,1.2,4]])orte([6-Math.abs(z)*.42,9.2,z],[[0,0,1],[0,1,0],[-1,0,0]],()=>{W.K=HD;W.GL=2;scheibe([[-b,0],[b,0],[b,h*.45],[0,h],[-b,h*.45]],G[c],hell[c]);W.GL=1;rohr([[-b,0,0],[-b,h*.45,0],[0,h+.4,0],[b,h*.45,0],[b,0,0]],.36,GOLD,4)});
  // Rosettenfenster hinter dem Kopf
  orte([-7.6,8.6,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>{const n=8,R=(a,r)=>[cos(a)*r,sin(a)*r];for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+1)/n*TAU,m=(a+e)/2;W.K=HD;W.GL=2;scheibe([R(a,3.4),R(e,3.4),R(e,8),R(m,9.4),R(a,8)],G[i%6],hell[i%6]);if(fein())scheibe([R(a+TAU/16,9.6),R(m+.18,11.6),R(m,13.4),R(m-.18,11.6)],G[(i+2)%6],hell[(i+2)%6]);W.GL=.5;rohr([[...R(a,3.2),0],[...R(a,8.4),0]],.34,bl,4)}W.K=HD;W.GL=1;for(const[r,d]of[[3.3,.42],[9.6,.55]]){const L=[];for(let i=0;i<=24;i++)L.push([...R(i/24*TAU,r),0]);rohr(L,d,GOLD,5)}});
  // Schwingen: erst senkrechte Bahnen am Oberarm, dann ein Faecher, jede Reihe spitz zulaufend
  for(const i of[CAP,CAP+2]){const z=(b,P,c)=>{an(b,2);scheibe(P,G[c],hell[c])},X=[-.4,3.6,7.6,11.6],Y=[[.4,-5,-10,-13.4],[.6,-5.6,-11.4,-15],[.6,-6.2,-12.8,-16.8],[.2,-6.6,-13.6,-17.6]];
   for(let k=0;k<3;k++){for(let r=0;r<2;r++)z(i,[[X[k],Y[k][r]],[X[k+1],Y[k+1][r]],[X[k+1],Y[k+1][r+1]],[X[k],Y[k][r+1]]],(k*2+r*3)%6);z(i,[[X[k],Y[k][2]],[X[k+1],Y[k+1][2]],[(X[k]+X[k+1])/2+.4,Y[k+1][3]-1.4]],(k*2+4)%6)}
   for(let k=0;k<4;k++)blei(i,[[X[k],Y[k][0]],[X[k],Y[k][2]]]);for(let r=1;r<3;r++)blei(i,X.map((x,k)=>[x,Y[k][r]]));for(let k=0;k<3;k++)blei(i,[[X[k],Y[k][2]],[(X[k]+X[k+1])/2+.4,Y[k+1][3]-1.4],[X[k+1],Y[k+1][2]]],.3);
   const N=5,A=k=>.02+k*(1.82/N),rr=[2.2,8,14.6],P=(k,r)=>{const a=A(k),f=1+.12*sin(k/N*3.14);return[sin(a)*r*f+.2,-cos(a)*r*f]};
   for(let k=0;k<N;k++){z(i+1,[[.2,.2],P(k,rr[1]),P(k+1,rr[1])],(k*2+1)%6);z(i+1,[P(k,rr[1]),P(k+1,rr[1]),P(k+1,rr[2]),P(k,rr[2])],(k*2+4)%6);z(i+1,[P(k,rr[2]),P(k+1,rr[2]),P(k+.5,21)],(k*2+3)%6);blei(i+1,[P(k,rr[2]),P(k+.5,21),P(k+1,rr[2])],.3)}
   for(let k=0;k<=N;k++)blei(i+1,[[.2,.2],P(k,rr[2])]);for(const r of[1,2])blei(i+1,[...Array(N+1).keys()].map(k=>P(k,rr[r])));
   an(i,1);rohr([[-.8,.4,0],[5,1.6,0],[11.4,.7,0]],[.9,1.1,1],GOLD,6);an(i+1,1);rohr([[0,.6,0],[4,1.4,0],[9.6,2,0],[14.4,3.4,0]],[1,.9,.7,.06],GOLD,6)}
  // Klinge: Spitzbogenfenster
  gleve({schaft:po2,gold:GOLD});an(WPN,2);const F=[[-2.4,17.6],[2.4,17.6],[3.4,24],[-3.4,24]],M=[[-3.4,24],[3.4,24],[3,30.4],[-3,30.4]];scheibe([F[0],[0,17.6],[0,24],F[3]],G[1],hell[1],0,.45);scheibe([[0,17.6],F[1],F[2],[0,24]],G[4],hell[4],0,.45);scheibe([M[0],[0,24],[0,30.4],M[3]],G[0],hell[0],0,.4);scheibe([[0,24],M[1],M[2],[0,30.4]],G[2],hell[2],0,.4);scheibe([M[3],M[2],[0,39.6]],G[3],hell[3],0,.3);an(WPN,1);rohr([[-2.4,17.4,0],[-3.5,24,0],[-3.1,30.4,0],[0,40.4,0]],[.7,.7,.62,.1],GOLD,5);rohr([[2.4,17.4,0],[3.5,24,0],[3.1,30.4,0],[0,40.4,0]],[.7,.7,.62,.1],GOLD,5);blei(WPN,[[0,17.4],[0,31]]);blei(WPN,[[-3.4,24],[3.4,24]]);blei(WPN,[[-3,30.4],[3,30.4]])}

 // =====================================================================================
 // SERAPHINE, ganz andere Koerper (7 bis 10). Jedes Modell bringt in RIG7 eigene Masse, eine eigene Haltung und eigene Knochen mit (frei sind CAP+4 bis CAP+14)
 // =====================================================================================
 const FR=CAP+4,O7=W.OFS,{add,sub,mul,ap,mm,ik}=W,RIG7={};
 // Ebene Platte (Vieleck in der xy-Ebene), von beiden Seiten sichtbar
 const platte=(P,c,c2=c,z0=0,d=.2)=>{for(const v of S2){W.neuesTeil();const a=Q.col(c),b=Q.col(c2),q=P.map(p=>W.tx([p[0],p[1],z0+v*d])),mx=P.reduce((s,p)=>s+p[0],0)/P.length,my=P.reduce((s,p)=>s+p[1],0)/P.length,mi=W.tx([mx,my,z0+v*(d+.1)]),m=W.tx([mx,my,z0-v*30]);for(let i=0;i<P.length;i++)W.dr(mi,q[i],q[(i+1)%P.length],b,a,a,m)}};
 // Stoffbahn durch ein Netz von Punkten, me = Punkt auf der Innenseite je Reihe
 const netz=(S,c,me,o={})=>{W.neuesTeil();for(let j=0;j<S.length-1;j++)for(let i=0;i<S[j].length-1;i++){const k=W.farb(Q.col((o.f&&o.f(j,i))||c),(i+j)%2?1.04:.94),A=S[j].map(W.tx),B=S[j+1].map(W.tx),m=W.tx(me(j));W.dr(A[i],A[i+1],B[i+1],k,k,k,m);W.dr(A[i],B[i+1],B[i],k,k,k,m)}};
 // Rahmen am Umfang: Winkel a (0 vorn), Abstand rx/rz, Hoehe y. x = Breite, y = oben
 const aussen=(a,y,rx,rz,f,nei=0)=>orte([cos(a)*rx,y,sin(a)*rz],mm([[-sin(a),0,cos(a)],[0,1,0],[-cos(a),0,-sin(a)]],rot(0,0,0)),f);
 // Spitzbogenfenster: leuchtet, mit Rahmen
 const fenster=(b,h,c,c2,ra,r=.34)=>{const g=W.GL;W.GL=2;platte([[-b,0],[b,0],[b,h*.6],[b*.55,h*.86],[0,h],[-b*.55,h*.86],[-b,h*.6]],c,c2);W.GL=.3;rohr([[-b,-.2,0],[-b,h*.6,0],[-b*.55,h*.87,0],[0,h+.3,0],[b*.55,h*.87,0],[b,h*.6,0],[b,-.2,0]],r,ra,4);if(fein())rohr([[0,0,-.1],[0,h*.96,-.1]],r*.6,ra,4);W.GL=g};
 // Riss: leuchtende Zickzacklinie auf einem Drehkoerper, P = [[y, Winkel, rx, rz]]
 const riss=(P,c,r=.26)=>{if(!fein()&&r<.35)return;const g=W.GL;W.GL=2;rohr(P.map(([y,a,rx,rz])=>[cos(a)*(rx+.2),y,sin(a)*((rz??rx)+.2)]),P.map((_,i)=>i===0||i===P.length-1?.05:r),c,4);W.GL=g};
 // Glied aus zwei Knochen i und i+1 von a nach t, q = Richtung des Knicks
 const glied2=(x,i,a,t,l1,l2,q)=>{const[e,w]=ik(a,t,l1,l2,q);for(const[k,u,v]of[[i,a,e],[i+1,e,w]]){const Y=nrm(sub(v,u)),X=quer(q,Y);x.setz(k,[X,Y,crs(X,Y)],u)}return w};
 const setzZ=(Z,k,v)=>v.forEach((n,i)=>{if(n!==null)Z[O7[k]+i]=n}),ruhig=art=>art==='steh'||art==='lauf';

 // ---------- S7: HIMMELSZENTAURIN. Ritterin auf vier Hufen: weisser Pferdeleib mit Turnierdecke in Rot und Gold, Maehne und Schweif aus Morgenlicht, Turnierlanze
 const FELL='#f4efe8',FELL2='#d9cfc8',RO='#b3202c',RO2='#7a1420',MG=['#ff8fb0','#ffb878','#ffe59a'];
 RIG7[7]={mass:{hw:3.3,hh:16},
  bew(Z,art){if(ruhig(art)){Z[O7.s+2]=0;setzZ(Z,'A',[2.2,0,3.4,0]);setzZ(Z,'B',[6.4,5.6,-3.2,.9]);setzZ(Z,'y',[0,0,0]);setzZ(Z,'c',[-.12,-.03,0])}return Z},
  zusatz(x){const l=17,hin=add(x.hp,ap(x.Mh,[-l,0,0])),D0=x.lieg?x.Mh:(()=>{const X=nrm([l,x.hp[1]-17.6,0]);return[X,quer([0,1,0],X),[0,0,1]]})(),h=x.lieg?hin:add(x.hp,mul(D0[0],-l));x.setz(FR,D0,x.hp);
   for(const[i,s,v]of[[FR+1,1,-3.2],[FR+4,-1,1.4]]){const a=add(h,ap(D0,[1,-2,s*3.6])),t=x.lieg?add(a,ap(D0,[-9,-6,0])):[h[0]+v,2.2,s*3.9];glied2(x,i,a,t,8.4,8.6,[-1,.1,s*.1]);x.setz(i+2,x.lieg?D0:[[1,0,0],[0,1,0],[0,0,1]],t)}
   const Y=[[-.75,-.66,0],[-.4,-.92,0],[-.2,-.98,0]].map((v,i)=>nrm([v[0],v[1],.1*sin(x.tk*.05-i*.8)]));let p=add(x.hp,ap(D0,[-l-4.2,2,0]));Y.forEach((y,i)=>{const Yk=ap(D0,y),X=quer(D0[0],Yk);x.setz(FR+7+i,[X,Yk,crs(X,Yk)],p);p=add(p,mul(Yk,5.4))})}};
 function sera7(){SP=.86;const st='#e9e4e2',st2='#b9b2b8',ha='#e2ab82',hot=ton('#ffd98a',1.3),mg=MG.map(c=>ton(c,1.2));
  // Pferdeleib (Knochen FR, x nach vorn)
  an(FR);rohr([[6,-1.6,0],[4.4,-2,0],[.6,-2.4,0],[-5,-3,0],[-10.5,-2.6,0],[-15,-1.2,0],[-18.6,-1.2,0],[-21,-2,0]],[1.6,4,5.4,5.5,5.1,5.6,4.7,1.6],FELL,14);
  // Turnierdecke: liegt ueber Ruecken und Flanken, gezackter Goldsaum
  {const X=[-3.4,-7.6,-11.8,-16,-20],R=[6,5.9,5.8,6.1,5.2],Y0=[-3,-3,-2.4,-1.2,-1.6],U=[-1,-.86,-.66,-.4,0,.4,.66,.86,1],reihe=(j,e)=>U.map(u=>{const a=u*1.75,y=Y0[j]+cos(a)*(R[j]+e),z=sin(a)*(R[j]+e);return Math.abs(u)>.9?[X[j],Y0[j]-7.6-(j%2?1.8:0),Math.sign(u)*(R[j]+1.7+e)]:Math.abs(u)>.8?[X[j],Y0[j]-2.4,Math.sign(u)*(R[j]+.5+e)]:[X[j],y,z]});
   an(FR);netz([0,1,2,3,4].map(j=>reihe(j,.75)),RO,j=>[X[j],Y0[j],0],{f:(j,i)=>(j+(i>3?1:0))%2?RO:'#f3ead8'});
   an(FR,1);for(const s of S2)rohr([0,1,2,3,4].map(j=>[X[j],Y0[j]-7.6-(j%2?1.8:0),s*(R[j]+2)]),.55,GOLD,5);for(const j of[0,4])rohr(reihe(j,.9),.5,GOLD,5);an(FR,2);for(const s of S2)for(const j of[1,3])kug((X[j]+X[j+1])/2,Y0[j]+.4,s*(R[j]+1.1),1.2,1.2,.4,hot,{n:8,m:4})}
  // Brustpanzer des Pferdes mit Sonnenscheibe
  an(FR,1);kug(3.4,-2.6,0,4.2,5,5.4,st,{n:14,m:7});kug(7,-2.4,0,.9,2.7,2.7,GOLD,{n:14,m:5});an(FR,2);kug(7.7,-2.4,0,.5,1.5,1.5,hot,{n:10,m:4});an(FR,1);for(const s of S2)for(let i=0;i<3;i++)zacke([5.6-i*1.5,-.6-i*1.6,s*(3.8+i*.7)],[6.4-i*1.6,.6-i*1.6,s*(5.6+i*.6)],[6-i*2,2.6-i*1.4,s*(7.4+i*.5)],1,GOLD);
  // Schweif und Rueckenmaehne aus Licht
  for(let i=0;i<3;i++){an(FR+7+i,2);for(const[z,r,c]of[[0,2.5,i],[1.3,1.6,i+1],[-1.3,1.6,i+2]])rohr([[0,-.6,z*(.5+i*.3)],[.4,2.8,z*(1+i*.3)],[0,5.8,z*(1.2+i*.3)],...(i===2?[[-1,10,z*1.6]]:[])],i===2?[r,r,r*.7,.05]:[r*(i?1:.5),r*1.05,r],mg[c%3],6)}
  // Beine: vorn die Heldenbeine, hinten eigene
  const huf=(b,g)=>{an(b,1);dreh([[-2.2,2.5,2.2,.5],[-.6,2.2,2,.3],[.8,1.6,1.6]],{c:GOLD,n:10});an(b,2);dreh([[.9,1.9],[1.5,2.3],[2,1.8]],{c:g,n:9})};
  for(const[t,s,f]of BEIN){an(t);dreh([[-2.4,3],[1,3.4],[4.4,2.6],[7.8,1.8]],{c:FELL,n:10});an(s);kug(0,0,0,1.9,1.9,1.8,FELL2,{n:8,m:5});dreh([[0,1.7],[4,1.35],[7.8,1.5]],{c:FELL,n:9});an(s,1);dreh([[.4,2.2],[2.4,2],[5.8,1.7]],{c:st,n:10});kug(.8,.2,0,1.9,1.9,1.8,GOLD,{n:9,m:5});huf(f,mg[2])}
  for(const i of[FR+1,FR+4]){an(i);dreh([[-3,3.4,3],[1,4.4,3.2],[5,3,2.4],[8.4,1.8,1.7]],{c:FELL,n:11});an(i+1);kug(0,0,0,1.9,2,1.7,FELL2,{n:8,m:5});dreh([[0,1.7],[4,1.35],[8.6,1.5]],{c:FELL,n:9});an(i+1,1);dreh([[2.6,1.95],[7,1.75]],{c:st,n:10});huf(i+2,mg[2])}
  // Ritterin
  an(HIP);dreh([[-3.4,5,4.8],[-.6,4.4,4.6],[3.2,2.9,3.4]],{c:RO,n:14});an(HIP,1);dreh([[.2,4.5,4.9],[2.4,3.7,4.2]],{c:GOLD,n:14,auf:1});for(const a of[-1.5,-.75,0,.75,1.5])orte([cos(a)*4.6,.4,sin(a)*4.9],rot(-a,0,0),()=>blatt([0,0,0],[.35,-1,0],6.4,2.2,a?st:GOLD,'#ffffff',{quer:[0,0,1]}));
  an(CH);dreh([[-1.2,2.8,3.4],[1.6,3,3.6],[3,3.5,4.1]],{c:RO2,n:14});an(CH,1);dreh([[1.2,3.5,4.1],[4,4.4,4.9],[7,4.9,5.6],[9.6,4,5.1],[11.6,2.2,2.6]],{c:st,n:18});dreh([[10.2,3.4,4.3],[11.8,2.7,3.2]],{c:GOLD,n:14,auf:1});
  an(CH,.2);orte([4.75,2,0],null,()=>{W.neuesTeil();for(const[s,c]of[[1,RO],[-1,'#f3ead8']]){W.K=CH;netz([[[-.6,0,0],[-.7,0,s*1.7]],[[.5,3.4,0],[.2,3.4,s*2.4]],[[.5,6.4,0],[0,6.4,s*2.6]]],c,()=>[-9,3,0])}});an(CH,2);stern(5.5,6,0,1.9,hot);an(CH);dreh([[10.6,1.8,1.9],[13,1.6,1.7]],{c:ha,n:10});
  // Rueckentuch der Ritterin: kurzes Cape bis auf die Decke
  an(CH);netz([[-3.4,10.4,4.4],[-5.4,6,5.6],[-7.6,1,6.8],[-10.4,-3.4,8]].map(([x,y,b])=>[-1,-.5,0,.5,1].map((u,i)=>[x+(i%2?.8:0)+u*u*1.6,y,u*b])),RO,()=>[9,4,0]);
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.3],[3,2.3],[6.8,1.9]],{c:RO2,n:10});an(a,1);kug(0,-.2,s*.8,4.4,3.6,4.4,st,{n:14,m:7});reif(1.9,4.4,.9,GOLD,1,4.5);kug(.2,-3,s*1.4,2.6,1.5,2.8,GOLD,{n:10,m:5});an(f,1);dreh([[-.6,2.1],[1.6,2.9],[3.4,2.5],[7,2]],{c:st,n:12});reif(1.8,3,.7,GOLD);an(h,.6);kug(0,0,0,2.3,2.2,2.3,st2,{n:9,m:6})}
  const E={x:.3,y:6.2,z:0,rx:5.8,ry:6.4,rz:5.5};antlitz(E,{haut:ha,iris:'#d98a2a',braue:'#8a4a30',mund:'#a83a3e'});
  // Haar wie die Maehne, Turnierhelm offen mit Kronreif und hohem Kamm aus Licht
  an(HD,2);for(const s of S2)rohr([[2.4,7.4,s*5.4],[1.2,2,s*6.4],[.4,-4,s*6.2],[1.6,-9.6,s*5]],[1.1,1.7,1.4,.06],mg[1],6);W.GL=0;W.strang(MG[0],MG[2],[2.4,5],v=>(.7+.5*sin(Math.min(1,v+.1)*3))*(v>.96?.2:1),{welle:.05});
  an(HD,1);WB.kappe(E,[[1.4,1,1.95],[4,1.1,1.7],[7,1.2,1.35],[8.8,1.3,.7],[9.6,1.35,0],[11.6,1.3,0],[13.2,1,0],[14,.2,0]],st,{n:20,w:0});kante(E,[[1.4,1.1,1.95],[4,1.2,1.7],[7,1.3,1.35],[8.8,1.45,.7],[9.2,1.45,0]],.55,GOLD);
  for(let i=0;i<9;i++){const a=i/9*TAU;orte([cos(a)*6.6+.3,10.2,sin(a)*6.3],rot(-a,0,0),()=>rohr([[0,-.8,0],[.8,1.6,0],[1,4+(i?0:1.8),0]],[1,.75,.05],GOLD,5))}
  an(HD,2);for(let i=0;i<6;i++){const u=i/5;rohr([[4.4-u*9.6,13.4+sin(u*3.14)*1-u*2.4,0],[2-u*12,17+sin(u*3)*2.4-u*3,(i%2?.8:-.8)],[-2.4-u*12.4,19.6-u*6,0]],[1.7,1.5,.05],mg[i%3],5)}
  an(CH,2);kreis(-6.4,15.4,0,10.4,.42,hot,0,TAU,26,5);
  // Turnierlanze mit Wimpel
  an(WPN,.2);dreh([[-15,1.2],[-4,1.5],[3,1.3]],{c:RO2,n:9});an(WPN,1);dreh([[-17,1.6],[-14.6,2]],{c:GOLD,n:9});dreh([[2.4,1.6],[3.4,5],[5,4.2],[8,1.9]],{c:st,n:14});dreh([[2.9,5.1],[3.7,5.2]],{c:GOLD,n:14,auf:1});W.GL=.2;for(let i=0;i<5;i++)dreh([[8+i*4.6,1.9-i*.2],[12.6+i*4.6,1.7-i*.2]],{c:i%2?RO:'#f3ead8',n:10});an(WPN,1);dreh([[30.6,1.5],[31.8,1.6],[33,.9]],{c:GOLD,n:9});an(WPN,2);dreh([[32.6,1.1],[35,1.7],[41,.05]],{c:hot,n:6});
  an(WPN);platte([[-.8,30],[-11,28.4],[-8,26.6],[-11.4,24],[-.8,23.4]],RO,'#d8323e');an(WPN,2);orte([-4.8,26.8,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>stern(0,0,0,1.6,hot))}

 // ---------- S8: RADENGEL. Kein Engel aus dem Bilderbuch: Ritterin ohne Beine in drei kreisenden Goldraedern voller Augen, sechs Fluegel
 RIG7[8]={mass:{hh:17.4},
  bew(Z,art){if(ruhig(art)){Z[O7.s+2]=Math.max(6,Z[O7.s+2]+3);setzZ(Z,'y',[0,0,0])}return Z},
  zusatz(x){const t=x.tk*.012,m=add(x.cb,ap(x.Mc,[0,5,0]));x.setz(FR,mm(x.Mc,rot(0,-.08,t)),add(m,ap(x.Mc,[-8,3,0])));x.setz(FR+1,mm(x.Mh,mm(rot(0,.3,.24),rot(t*1.6,0,0))),add(x.hp,ap(x.Mh,[0,-1,0])));x.setz(FR+2,mm(x.Mh,mm(rot(0,-.26,-.4),rot(-t*1.3+1,0,0))),add(x.hp,ap(x.Mh,[0,-10,0])))}};
 function sera8(){SP=fein()?.7:.6;const na='#2a2160',na2='#4a3aa0',vi='#8a6cf0',po='#efe9f4',ha='#efe3ea',tk=ton('#3ff0dc',1.3),hot=ton('#ffe08a',1.3),we=ton('#fbf6ff',1.15),la='#cbb8f4';
  // Auge: Y zeigt nach aussen
  const auge=(o,Y,Xt,g)=>orte(o,[Xt,Y,crs(Xt,Y)],()=>{const k=W.K;W.K=k;W.GL=0;W.kug(0,0,0,2.3*g,1.5*g,1.6*g,'#fffaf2',{n:7,m:4});W.GL=2;dreh([[.9*g,1.1*g],[1.62*g,.62*g]],{c:tk,n:7});W.GL=0;dreh([[1.5*g,.4*g,.8*g],[1.78*g,.24*g,.5*g]],{c:'#120a20',n:5});W.GL=1;if(fein())for(const s of S2){rohr([[-2.7*g,.1,0],[-.9*g,.85*g,s*1.5*g],[.9*g,.85*g,s*1.5*g],[2.7*g,.1,0]],[.1,.5*g,.5*g,.1],GOLD,4)}});
  const rad=(b,r,n,vorn,d)=>{an(b,1);const L=[],M=[],k=fein()?(vorn?26:20):14;for(let i=0;i<=k;i++){const a=i/k*TAU,p=vorn?[0,sin(a),cos(a)]:[cos(a),0,sin(a)],q=vorn?[1,0,0]:[0,1,0];L.push(add(mul(p,r),mul(q,.9)));M.push(add(mul(p,r),mul(q,-.9)))}rohr(L,d,GOLD,4);if(vorn)rohr(M,d,'#c98a2a',4);
   for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,p=vorn?[0,sin(a),cos(a)]:[cos(a),0,sin(a)],t=vorn?[0,cos(a),-sin(a)]:[-sin(a),0,cos(a)];an(b);auge(add(mul(p,r),vorn?[1,0,0]:[0,0,0]),vorn?[1,0,0]:p,t,vorn?1.15:1);if(!vorn&&!fein())continue;an(b,1);const e=(i+1)/n*TAU,u=vorn?[0,sin(e),cos(e)]:[cos(e),0,sin(e)];rohr([mul(u,r+.4),mul(u,r+(vorn?4.6:2.8))],[1.1,.05],GOLD,4)}};
  rad(FR,18.4,fein()?8:6,true,.75);rad(FR+1,13.4,fein()?6:4,false,.75);rad(FR+2,9,fein()?4:3,false,.65);
  // Leib: Nachtkleid, laeuft unten in eine Flamme aus
  an(HIP);dreh([[-3.4,3.8,4.4],[0,3.8,4.5],[3.2,2.6,3.1]],{c:na,n:14});WB.rock(ZUS+1,[[1.4,4,4.7,0,na],[-4,4.9,5.7,.4,na],[-10,4.6,5.2,.7,na2],[-15,3,3.4,.9,vi],[-20,.5,.5,1,'#c8b4ff']],na,{n:16,fal:.7});an(HIP,1);dreh([[.8,4.2,4.9],[2.8,3.5,4.1]],{c:GOLD,n:16,auf:1});an(HIP,2);kug(4.2,1.8,0,.6,1.1,1.1,tk,{n:8,m:4});
  // Huftfluegel: verdecken den Schoss, wie es geschrieben steht
  for(const s of S2){an(HIP);for(const[w,l,c]of fein()?[[-.25,14.5,we],[.12,16,la],[.5,14.5,we],[.9,12,la]]:[[-.1,15,we],[.5,14.5,la]])blatt([1.6-w*3.4,1,s*4],[.32-w*.75,-1,s*(.1+w*.42)],l,2.2,c,'#ffffff',{quer:[1,0,s*.7]})}
  an(CH);dreh([[-1.2,2.5,3.1],[1.6,2.8,3.4],[3,3.4,4]],{c:na,n:14});an(CH,1);dreh([[1.4,3.4,4],[4,4.3,4.8],[7,4.7,5.4],[9.4,3.8,4.9]],{c:po,n:18});for(const s of S2)rohr([[3.4,1.6,s*.3],[4.9,4.6,s*2.4],[4.6,8,s*3.2],[2.6,10.6,s*3]],.42,GOLD,5);dreh([[9.4,3.7,4.7],[11.4,2.4,2.8],[12.6,2.1,2.3]],{c:GOLD,n:14,auf:1});an(CH);dreh([[10.6,1.7,1.8],[13,1.6,1.7]],{c:ha,n:10});orte([4.7,6.2,0],null,()=>auge([0,0,0],[1,0,0],[0,0,1],.95));
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.4,2.2],[3,2.1],[6.8,1.8]],{c:na,n:10});an(a,1);kug(0,-.2,s*.7,3.7,3.1,3.7,po,{n:13,m:6});for(const w of[-.7,0,.7])zacke([sin(w)*2.2,-1.8,s*1.6],[sin(w)*3.6,-3.6,s*3.4],[sin(w)*4.4,-6.4,s*4.4],1,GOLD);an(f);dreh([[-.4,1.8],[3,1.9],[7,1.6]],{c:na,n:10});an(f,1);dreh([[2,2.2],[4.4,2.7],[7,2.1]],{c:po,n:12});reif(4.4,2.8,.7,GOLD);an(h);kug(0,0,0,1.9,1.9,1.9,ha,{n:9,m:6})}
  // Gesicht: weisse, leere Augen; Kapuze; Strahlenkrone; zwei Fluegel an den Schlaefen
  const E={x:.3,y:6.2,z:0,rx:5.7,ry:6.4,rz:5.4};antlitz(E,{haut:ha,iris:'#8afff0',braue:'#6a5a90',mund:'#7a3a6a'});an(HD,2);WB.fleck(E,[[0,11],[.75,9.7],[0,8.3],[-.75,9.7]],.35,tk);for(const s of S2)WB.band(E,[[s*2.5,-.2+5],[s*2.6,3.6],[s*2.4,2]],[[s*2.2,4.8],[s*2.3,3.6],[s*2.3,2]],.24,hot);
  an(HD);WB.kappe(E,[[-3.4,1.4,1.5],[-.6,1.8,1.55],[3,1.9,1.45],[6.6,1.9,1.2],[9.4,1.9,.8],[11.6,1.7,.3],[13.4,1.1,0],[14.6,.2,0]],na,{n:20,w:.12});kante(E,[[-3.4,1.6,1.5],[-.6,2,1.55],[3,2.1,1.45],[6.6,2.1,1.2],[9.4,2.1,.8],[11.4,1.9,.3],[11.6,1.9,0]],.5,GOLD);
  an(HD,1);for(let i=-3;i<=3;i++){const a=i*.36;rohr([[2.6,12+cos(a)*1.4,sin(a)*4.6],[2.4,13+cos(a)*(8.6-Math.abs(i)*.9),sin(a)*(10.4)]],[.85,.05],GOLD,5)}
  for(const s of S2){an(HD);for(const[w,l,c]of fein()?[[.12,13.5,we],[.5,12,la],[.95,9.4,we]]:[[.12,13.5,we],[.7,10.6,la]])blatt([-1.4,7.6,s*6.8],[-.35-w*.3,cos(w),s*sin(w+.25)],l,1.9,c,'#ffffff',{quer:[0,0,1]})}
  schwingen({hell:we,dunkel:la,arm:we,deck:'#a78cf0',spitze:'#6af4e4',f:.92});
  // Stab: Auge in der Klinge
  gleve({schaft:na,gold:GOLD});an(WPN,1);for(const s of S2)rohr([[0,16.6,0],[s*3.8,19,0],[s*4.4,24,0],[s*2,28.4,0],[0,30.4,0]],[1.1,1.2,1.1,.9,.6],GOLD,6);for(const z of S2)orte([0,22.8,z*.3],null,()=>{W.K=WPN;auge([0,0,0],[0,0,z],[0,1,0],1.25)});an(WPN,2);WB.klinge([[29.4,-1.1,1.1,.7],[32.4,-1.9,1.9,.8],[41,-.05,.05,.05]],tk,ton('#d8fff8',1.3),{m:.5})}

 // ---------- S9: KATHEDRALE. Ruestung als Gotteshaus: Tuerme auf den Schultern, Fensterrose im Ruecken, Licht hinter den Fenstern, Laternenspiess. Geht fest auf dem Boden
 RIG7[9]={mass:{hw:3.6,sh:[8.8,7]},bew(Z,art){if(ruhig(art)){Z[O7.s+2]=0;if(art==='steh'){setzZ(Z,'A',[-2.4,0,4.4,0]);setzZ(Z,'B',[2.6,0,-4,0]);setzZ(Z,'H',[0,-.6,0])}}return Z},zusatz(){}};
 function sera9(){SP=fein()?.7:.6;const s1='#cfc4b2',s2='#a59884',s3='#6f6558',gr='#3f8f7c',gr2='#2c6a60',li=ton('#ffb640',1.3),li2=ton('#fff0b0',1.35),bl=ton('#5aa8ff',1.2),rt=ton('#ff5a4a',1.2),ha='#f0cdb2';
  // Turm: y0 Fuss, r Radius, h Hoehe, d Dach
  const turm=(x,y0,z,r,h,d,fe=1)=>orte([x,y0,z],null,()=>{const k=W.K;W.GL=0;dreh([[0,r*1.15],[.8,r*1.15],[.9,r],[h,r],[h+.1,r*1.22],[h+1,r*1.22]],{c:s1,n:8});dreh([[h+1,r*1.12],[h+1+d*.35,r*.6],[h+1+d,.05]],{c:gr,n:8,sh:[.8,1.3]});W.K=k;W.GL=1;rohr([[0,h+d-.6,0],[0,h+d+.8,0],[0,h+d+3.2,0]],[.3,.8,.04],GOLD,4);W.GL=0;if(fe)for(const a of fein()?[0,3.142,z>0?1.571:-1.571]:[0])aussen(a,h*.22,r*1.03,r*1.03,()=>fenster(r*.36,h*.62,li,li2,s3,.2))});
  // Rock: Mauerwerk mit Strebepfeilern und Fenstern
  an(HIP);dreh([[-3.4,4,4.6],[0,4.3,5],[3.2,3.5,4]],{c:s2,n:10});an(HIP,1);dreh([[1,4.7,5.4],[2.6,4.3,4.9]],{c:GOLD,n:12,auf:1});
  an(HIP);WB.rock(ZUS+1,[[1.4,4.6,5.3,0,gr],[-2,6.2,7.1,.35,gr],[-2.1,5.9,6.8,.35,s1],[-13,8.6,9.8,.95,s1],[-13.1,9.3,10.5,.95,s2],[-16.4,9.7,10.9,1,s2]],s1,{a0:.5,a1:TAU-.5,n:18,innen:s3,fal:.06});
  for(const[a,b]of[[.95,ZUS+2],[-.95,ZUS+4],[1.75,ZUS+2],[-1.75,ZUS+4],[2.6,ZUS+3],[-2.6,ZUS+3]]){an(b);aussen(a,-12.2,8.75,10,()=>{const R=rot(0,0,0);orte([0,0,0],[[1,0,0],nrm([0,1,.27]),nrm([0,-.27,1])],()=>fenster(1.9,8.6,Math.abs(a)===1.75?bl:li,li2,s3,.36))})}
  for(const[a,b]of[[.5,ZUS+1],[-.5,ZUS+1],[1.35,ZUS+2],[-1.35,ZUS+4],[2.17,ZUS+3],[-2.17,ZUS+3]]){an(b);const c=cos(a),d=sin(a);rohr([[c*9.8,-16.2,d*11],[c*8.8,-9,d*10],[c*6.6,-3,d*7.6]],[1.25,1.05,.8],s2,5);an(b,1);rohr([[c*7,-3.6,d*8],[c*8,-.2,d*9]],[.8,.05],GOLD,4)}
  // Rumpf: Hauptschiff mit grossem Portal aus Licht
  an(CH);dreh([[-1.2,3.3,3.9],[1.6,3.4,4],[3.4,4.2,4.9],[7,5,6.1],[9.6,4.3,5.6],[11.4,2.4,3]],{c:s1,n:10});an(CH);aussen(0,1.6,4.75,4.75,()=>fenster(2.1,7.4,li,li2,GOLD,.45));for(const s of S2)aussen(s*.75,3,4.75,5.4,()=>fenster(1,5,s>0?bl:rt,li2,s3,.28));
  an(CH,1);rohr([[3.4,9.6,-4.6],[4.8,11.6,0],[3.4,9.6,4.6]],[.4,.6,.4],GOLD,5);an(CH);dreh([[10.8,1.8,1.9],[13,1.6,1.7]],{c:ha,n:10});
  // Schultertuerme und Strebebogen nach hinten
  for(const s of S2){an(CH);turm(-.6,9.4,s*8.6,2.9,6.4,8.4);rohr([[-2.4,14,s*7.4],[-7,15,s*7],[-10.6,11,s*6.6],[-11.4,3,s*6.4]],[.8,.9,1,1.3],s2,5);if(fein())turm(-11.4,2,s*6.4,1.5,8,6,0)}
  // Fassade im Ruecken: Fensterrose unter einem Giebel
  orte([-9,17,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>{const n=8,R=(a,r)=>[cos(a)*r,sin(a)*r];W.K=CH;for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+1)/n*TAU,m=(a+e)/2;W.GL=2;platte([R(a+.06,2.6),R(e-.06,2.6),R(e-.06,6.8),R(m,8),R(a+.06,6.8)],[li,bl,li,rt][i%4],li2);W.GL=.2;rohr([[...R(a,2.2),0],[...R(a,8.6),0]],.42,s3,4)}W.GL=2;platte([0,1,2,3,4,5,6,7].map(i=>R(i/8*TAU,2.2)),li2);W.GL=0;const ri=(r,d,c,g)=>{W.GL=g;const L=[];for(let i=0;i<=22;i++)L.push([...R(i/22*TAU,r),0]);rohr(L,d,c,5)};ri(2.3,.4,GOLD,1);ri(9,1.1,s1,0);
   W.GL=0;rohr([[-10.6,3,0],[0,15,0],[10.6,3,0]],[1,1.15,1],s2,5);W.GL=1;rohr([[0,14.4,0],[0,16,0]],.7,GOLD,5);W.GL=2;for(const[u,v]of[[0,4],[0,-2.4],[2.6,0],[-2.6,0]])rohr([[0,17.6,0],[u,17.6+v,0]],[.9,.05],li2,4);if(fein())for(const s of S2)for(const u of[.25,.5,.75])rohr([[s*10.6*(1-u),3+12*u+.6,0],[s*(10.6*(1-u)+1.6),3+12*u+2.6,0]],[.7,.05],GOLD,4)});
  for(const[a,f,h,s]of ARM){an(a);dreh([[-.6,2.8],[3,2.7],[6.8,2.3]],{c:s2,n:8});dreh([[-1.4,3.9],[.4,4.1],[2,3.5]],{c:gr,n:8});an(a,1);reif(2,3.6,.7,GOLD);an(f);dreh([[-.6,2.3],[1.4,3],[6,2.7],[7.2,2.9]],{c:s1,n:8});aussen(0,1.8,2.95,2.95,()=>fenster(.9,3.8,li,li2,s3,.22));an(f,1);reif(7,3.05,.7,GOLD);an(h,.4);kug(0,0,0,2.4,2.3,2.4,s3,{n:9,m:6})}
  for(const[t,s,f]of BEIN){an(t);dreh([[-.8,3],[2,3.1],[7.6,2.5]],{c:s3,n:9});an(s,1);kug(.5,0,0,2.7,2.5,2.6,GOLD,{n:9,m:5});an(s);dreh([[.6,2.7],[3.4,3],[7.8,2.3]],{c:s1,n:8});an(f);dreh([[-2.2,4,2.4,1.5],[-1.2,4.1,2.5,1.5],[.4,2.8,2.4,.5],[2.2,2.4,2.4,-.1]],{c:s2,n:9})}
  // Kopf: Schleier aus Stein, Krone aus fuenf Tuermchen
  const E={x:.3,y:6.2,z:0,rx:5.7,ry:6.3,rz:5.4};antlitz(E,{haut:ha,iris:'#ffae3a',braue:'#7a5236',mund:'#a8504a'});
  an(HD);WB.kappe(E,[[-4.4,1.6,1.7],[-1,1.5,1.6],[3,1.4,1.42],[6.6,1.4,1.15],[9,1.4,.6],[9.6,1.4,0],[11.6,1.3,0],[12.8,.3,0]],s1,{n:18,w:.1});kante(E,[[-4.4,1.8,1.7],[-1,1.7,1.6],[3,1.6,1.42],[6.6,1.6,1.15],[9,1.6,.6],[9.4,1.6,0]],.5,GOLD);
  an(HD);dreh([[9.4,6.9,6.6,.3],[11.6,6.7,6.4,.3]],{c:s2,n:14,auf:1});for(let i=fein()?0:1;i<(fein()?7:6);i++){const a=(i-3)*.55,g=i===3?1:.55+.1*(3-Math.abs(i-3));an(HD);turm(cos(a)*5.9+.3,11,sin(a)*5.8,i===3?1.5:1.1,g*4.4,g*6.4,0);an(HD);if(fein())aussen(a,11.4,i===3?7.95:7.15,i===3?7.95:7,()=>fenster(.5,g*3,li,li2,s3,.12))}
  // Spiess: Laternenturm mit Licht darin
  an(WPN,.1);dreh([[-20,1.1],[13,1.2]],{c:s3,n:8});an(WPN,1);for(const y of[-18.6,-8,3.4])dreh([[y,1.6],[y+1.2,1.6]],{c:GOLD,n:8});dreh([[-23.6,.05],[-21,1.3],[-19.4,1.3]],{c:GOLD,n:8});an(WPN);dreh([[12.4,1.6],[14.6,3.6],[16,3.8]],{c:s1,n:8});an(WPN,2);dreh([[16,2],[19.6,2.5],[23.4,1.9]],{c:li2,n:8});an(WPN);for(let i=0;i<4;i++){const a=i/4*TAU+.785;rohr([[cos(a)*3.3,15.8,sin(a)*3.3],[cos(a)*3.3,23.8,sin(a)*3.3]],.55,s1,4)}dreh([[23.4,4],[24.6,4]],{c:s2,n:8});dreh([[24.6,3.7],[28,2],[33,.9]],{c:gr,n:8,sh:[.8,1.3]});an(WPN,1);WB.klinge([[32,-1,1,.7],[34.6,-1.7,1.7,.7],[42,-.05,.05,.05]],GOLD,'#fff0c0',{m:.5});for(const s of S2)zacke([s*2.6,24.6,0],[s*4.6,26,0],[s*5.4,30,0],.9,GOLD)}

 // ---------- S10: SECHSARMIGE. Lebende Marmorstatue mit Goldrissen, Augenbinde, sechs Armen mit Schwertern, Waage und Sonne. Steht auf einem schwebenden Bruchstueck ihres Sockels
 const ARM6=[[1,[-3.4,13.4,13.6]],[1,[-1,.4,16.4]],[-1,[-3.4,13.4,-13.6]],[-1,[1,1.6,-16.4]]];
 RIG7[10]={mass:{},bew(Z,art){if(ruhig(art)){Z[O7.s+2]=Math.max(7,Z[O7.s+2]+3.6);setzZ(Z,'A',[-1,-1,2.8,0]);setzZ(Z,'B',[2.4,-1,-2.6,0]);setzZ(Z,'y',[-.1,0,0])}return Z},
  zusatz(x){ARM6.forEach(([s,t],i)=>{const o=i%2,b=sin(x.tk*.045+i*1.3),a=add(x.cb,ap(x.Mc,[-1.8,o?6.2:8.6,s*(o?5.2:5.6)])),z=add(x.cm,ap(x.Mc,x.lieg?[-2,o?-6:2,s*13]:[t[0],t[1]+b*.6,t[2]]));glied2(x,FR+i*2,a,z,7.4,7.4,ap(x.Mc,[-.6,-.8,s*.5]))})}};
 function sera10(){SP=fein()?.72:.62;const ma='#f3eee6',ma2='#d4ccc4',ma3='#a9a2a4',go=ton('#ffc84a',1.35),hot=ton('#fff0b8',1.35),tu='#1f6f78',tu2='#123f4a';
  // Sockelbruchstueck: Trommel einer Saeule, darunter Splitter und Licht
  an(W.GND);dreh([[-3.6,6.4,6.6,.6],[-2.4,8,8.2,.2],[-1.6,8.4,8.4]],{c:ma2,n:14,sh:[.7,1]});dreh([[-1.6,9,9],[-.5,9,9]],{c:ma,n:16});an(W.GND,2);dreh([[-2.3,8.2,8.4,.2],[-1.9,8.5,8.6,.1]],{c:go,n:14,auf:1});an(W.GND);for(const[a,r,h]of[[.4,4,2.4],[2.2,5,2],[3.9,4.4,2.6],[5.3,5,1.8]])dreh([[-3.4-h,.1,.1,cos(a)*r,sin(a)*r],[-3.6,1.7,1.5,cos(a)*r,sin(a)*r]],{c:ma3,n:5});
  for(const[a,r,y,g]of[[.9,11.4,-1.6,1.3],[2.7,11.8,-.4,1],[4.4,11.6,-1.8,1.4],[5.7,11.2,.2,.9]])orte([cos(a)*r,y,sin(a)*r],rot(a,a,.5),()=>{W.K=W.GND;W.GL=0;dreh([[-g,.2],[0,g],[g,.3]],{c:ma2,n:5})});
  // Gewand aus Marmor, vorn offen; Schaerpe
  an(HIP);dreh([[-3.4,3.4,4.1],[0,3.9,4.7],[3.2,2.9,3.4]],{c:ma,n:14});WB.rock(ZUS+1,[[1.4,4.1,4.8,0],[-4,5.4,6.3,.4],[-10,6.6,7.7,.85],[-15.4,7.8,9,1]],ma,{a0:.66,a1:TAU-.66,n:24,innen:ma3,fal:.8,zack:(u,i)=>i%5===2?2.4:i%2?.6:0});
  an(HIP);dreh([[-.2,4.5,5.2],[2.6,3.9,4.5]],{c:tu,n:14,auf:1});an(HIP,1);kug(4.4,1.2,0,.8,1.7,1.7,GOLD,{n:10,m:5});orte([4.8,0,0],null,()=>{W.K=ZUS+1;W.GL=0;netz([[-.2,1.7],[-6,2],[-12.6,2.4]].map(([y,b])=>[-1,0,1].map(u=>[u?0:.5,y,u*b])),tu,()=>[-9,-5,0]);W.GL=1;rohr([[.1,-12.6,-2.5],[.5,-13,0],[.1,-12.6,2.5]],.5,GOLD,5)});
  W.K=ZUS+3;riss([[-3,2.7,5.8,6.6],[-5.6,2.9,6.2,7.1],[-7,2.6,6.7,7.6],[-10,2.9,7.2,8.4],[-13.4,2.5,8,9.1]],go,.34);W.K=ZUS+2;riss([[-4,1.5,5.9,6.8],[-7,1.7,6.6,7.5],[-8.4,1.35,6.8,7.9],[-12.6,1.6,7.6,8.9]],go,.34);W.K=ZUS+4;riss([[-5,-1.4,6.1,7],[-8,-1.7,6.7,7.7],[-11.6,-1.4,7.4,8.7]],go,.34);
  // Brust
  an(CH);dreh([[-1.2,2.7,3.3],[1.6,2.9,3.5],[4.4,4.1,4.6],[7,4.6,5.4],[9.4,3.7,4.9],[11.2,2,2.3],[13,1.7,1.8]],{c:ma,n:18});for(const s of S2)kug(2.9,6.2,s*2.1,2.3,2.1,2.1,ma,{n:12,m:6});an(CH);for(const s of S2)rohr([[3.6,1.2,s*2.6],[4.9,4.2,s*1.4],[4.6,7.6,s*3.4],[1,10.4,s*4.6]],[.7,.8,.8,.6],tu,5);an(CH,1);kug(4.9,4,0,.7,1.3,1.3,GOLD,{n:10,m:5});dreh([[10,3.3,4],[11,2.7,3.2]],{c:GOLD,n:14,auf:1});
  W.K=CH;riss([[9.8,-.55,3.9,4.8],[8.2,-.85,4.7,5.4],[7,-.5,5,5.5],[4.8,-.9,4.5,5],[3,-.6,3.8,4.2]],go,.42);riss([[8.2,-.85,4.7,5.4],[7.4,-1.3,4.7,5.4],[5.6,-1.5,4.4,5]],go,.36);riss([[3.6,.5,4,4.4],[2,.8,3.4,3.9],[.6,.5,3.1,3.6],[-.8,.7,2.9,3.4]],go,.4);riss([[9.4,2.6,3.9,5],[6.6,3,4.8,5.5],[4,2.7,4.2,4.9],[1,3.1,3.2,3.7]],go,.34);
  // Alle sechs Arme
  const armm=(a,f,s,e)=>{an(a);kug(0,-.1,0,2.5,2.4,2.5,ma,{n:10,m:6});dreh([[-.4,2.2],[3,2.1],[7.2,1.75]],{c:ma,n:10});an(a,1);reif(3.4,2.3,1,GOLD);an(f);if(e){an(f,2);rohr([[0,-1.4,0],[0,2.6,0]],[.3,.5],go,5);an(f);dreh([[1.4,1.6],[1.9,1.95],[4,1.9],[7,1.5]],{c:ma,n:9});for(const[x,y,z]of[[1.6,.2,.6],[-1.2,.9,1],[.4,-.2,-1.7]])orte([x,y,z],rot(x,y,z),()=>dreh([[-.7,.1],[0,.75],[.8,.15]],{c:ma2,n:4}))}else{kug(0,0,0,1.8,1.8,1.8,ma,{n:8,m:5});dreh([[0,1.75],[2.4,1.9],[7,1.5]],{c:ma,n:10})}an(f,1);dreh([[4.4,2.05],[6.6,1.85]],{c:GOLD,n:10})};
  armm(UAR,FAR,1);armm(UAL,FAL,-1);for(const h of[HAR,HAL]){an(h);kug(0,0,0,1.9,1.8,1.9,ma,{n:9,m:6})}W.K=UAR;riss([[.6,.3,2.3],[2.4,.8,2.2],[3,.2,2.15],[6,.6,1.9]],go,.24);
  ARM6.forEach(([s],i)=>{const a=FR+i*2,f=a+1;armm(a,f,s,i===3);an(f);kug(0,8,0,1.8,1.8,1.8,ma,{n:8,m:5});
   if(i===0||i===2){an(f,1);rohr([[-3.2,10.2,0],[3.2,10.2,0]],[.7,.7],GOLD,6);dreh([[5.6,.8],[10,.8]],{c:tu2,n:6});kug(0,5.2,0,1.1,1.1,1.1,GOLD,{n:7,m:4});an(f,2);WB.klinge([[10.6,-1.4,1.4,.55],[20,-1.15,1.15,.5],[25.4,-.05,.05,.05]],go,hot,{m:.5})}
   else if(i===1){an(f,1);dreh([[8.6,1],[10,2.6],[11.4,3.3]],{c:GOLD,n:10});an(f,2);kug(0,13.4,0,2.7,2.7,2.7,hot,{n:12,m:7});for(let j=0;j<8;j++){const w=j/8*TAU;rohr([[0,13.4+sin(w)*3,cos(w)*3],[0,13.4+sin(w)*5.8,cos(w)*5.8]],[.8,.05],go,4)}}
   // Waage: haengt am Unterarm, Balken quer
   else{an(f,1);rohr([[0,8,0],[0,14,0]],[.6,.5],GOLD,6);kug(0,14.4,0,.9,.9,.9,GOLD,{n:7,m:4});rohr([[-6.4,12.6,0],[-3,13.6,0],[0,13,0],[3,13.6,0],[6.4,12.6,0]],.5,GOLD,5);for(const u of S2){for(const v of S2)rohr([[u*6.4,12.6,0],[u*6.4-1,7.4,v*2]],.16,GOLD,4);dreh([[6.2,.8,.8,u*6.4-1],[7,2.3,2.3,u*6.4-1],[7.4,2.6,2.6,u*6.4-1]],{c:GOLD,n:10})}}});
  for(const[t,s,f,sg]of BEIN){an(t);dreh([[-.8,2.7],[2,2.9],[7.6,2.1]],{c:ma,n:11});an(s);kug(.3,0,0,2.1,2.1,2.1,ma,{n:9,m:5});dreh([[0,2.1],[3,2.35],[7.8,1.5]],{c:ma,n:11});W.K=s;riss([[.4,sg*.3,2.3],[2.6,-sg*.2,2.45],[3.6,sg*.4,2.4],[6.6,0,1.9]],go,.26);an(s,1);for(const y of[5,6.6])reif(y,2.1,.5,GOLD);an(f);dreh([[-2.2,3.4,1.8,1.4],[-1.2,3.2,1.8,1.3],[.4,2,1.7,.4],[2.2,1.6,1.6,-.1]],{c:ma,n:11});an(f,1);dreh([[-2.4,3.7,2,1.4],[-1.8,3.7,2,1.4]],{c:GOLD,n:11})}
  // Kopf: Augenbinde, Locken aus Stein, goldener Lorbeer, Doppelring
  const E={x:.3,y:6.2,z:0,rx:5.6,ry:6.4,rz:5.3};antlitz(E,{haut:ma,iris:'#ffd060',braue:ma3,mund:'#c9a49a'});an(HD);dreh([[4.7,6.75,6.1,.3],[5.8,6.75,6.15,.3],[7.6,6.4,6,.3]],{c:tu,n:18,auf:1});an(HD,1);for(const y of[4.4,7.7])dreh([[y-.25,y<6?6.95:6.5,6.25,.3],[y+.25,y<6?6.95:6.5,6.25,.3]],{c:GOLD,n:18,auf:1});W.strang(tu,'#4ac0c0',[.9,3.4],v=>v<.1?.7:v>.96?.4:1,{welle:.1});
  an(HD);WB.kappe(E,[[7.4,.7,1.5],[9,1,1.1],[10.6,1.1,.6],[12.2,.8,.2],[13.2,.1,0]],ma2,{n:20,w:.5});kug(-5.4,10.6,0,3.4,3.2,3.4,ma2,{n:11,m:6});for(const s of S2)for(let i=0;i<3;i++)kug(2.6-i*2.6,8.2-i*.5,s*(5.3+i*.2),1.6,1.6,1.3,i%2?ma2:ma,{n:7,m:4});
  an(HD,1);for(const s of S2)for(let i=0;i<5;i++){const a=.2+i*.42;blatt([cos(a)*6.4+.3,9.4+i*.2,s*sin(a)*6.1],[-sin(a)*.5+.2,.9,s*cos(a)*.6],3.6,1,GOLD,'#fff0b0')}
  an(HD,2);WB.band(E,[[-1.4,1.4],[-2.6,.2],[-2.2,-1]],[[-1.7,1.6],[-3,.1],[-2.5,-1]],.24,go);WB.band(E,[[-2.2,-1],[-3.2,-2.6]],[[-2.5,-.9],[-3.3,-2.4]],.24,go);
  an(CH,1);kreis(-6,16,0,13,.5,GOLD,0,TAU,28,5);an(CH,2);kreis(-6,16,0,11.4,.28,hot,0,TAU,26,4);an(CH,1);for(let i=0;i<12;i++){const a=i/12*TAU;rohr([[-6,16+sin(a)*13.4,cos(a)*13.4],[-6,16+sin(a)*(i%3?15.4:18),cos(a)*(i%3?15.4:18)]],[.75,.05],GOLD,4)}
  // Gleve aus Licht mit Marmorschaft
  an(WPN);dreh([[-20,1.05],[15,1.1]],{c:ma2,n:9});an(WPN,1);for(const y of[-18.6,-9,3.4,13.4])dreh([[y,1.5],[y+1.2,1.5]],{c:GOLD,n:10});dreh([[-23.6,.05],[-21,1.2],[-19.4,1.2]],{c:GOLD,n:8});for(const s of S2)rohr([[0,15.2,0],[s*3.6,16.8,0],[s*4.4,21,0]],[1.2,1,.06],GOLD,6);an(WPN,2);WB.klinge([[16.4,-1.2,1.6,.7],[21,-2.2,3.6,.85],[29,-2,4,.8],[35,-.6,2.8,.5],[40.4,1,1.2,.05]],go,hot,{m:.4})}

 // =====================================================================================
 // 15 TOVA: Panda (Koerper des Helden) und Reiterin
 // =====================================================================================
 // Panda-Grundfigur: o.ws hell, o.sw dunkel, o.pfote, o.kralle, o.iris, o.leucht. Rundere Flaechen, klare Trennung hell und dunkel, nichts ueberschneidet sich
 function panda(o){const ws=o.ws,sw=o.sw,kr=o.kralle||'#efe4cc';
  an(HIP);dreh([[-4.8,6.6,6],[-2,8,7.2],[1,8.8,8],[3.4,9,8.2]],{c:sw,n:16});
  an(CH);dreh([[-1.4,8.9,8.1],[2,10,9],[6,10.4,9.2],[9.4,9.9,8.7],[10.4,9.6,8.5]],{c:ws,n:18,sh:[.92,1.06]});dreh([[10,9.9,9.1],[11.6,9.6,8.9],[13.6,8.2,7.6],[15.8,5.6,5.2]],{c:sw,n:18});
  for(const[a,f,h,s]of ARM){an(a);kug(0,.2,0,5,5,5,sw,{n:12,m:7});dreh([[.6,4.7],[4,4.7],[7.8,4]],{c:sw,n:12});an(f);kug(0,0,0,4,3.8,4,sw,{n:10,m:5});dreh([[0,4],[4.4,4.5],[8.4,3.9]],{c:sw,n:12});
   an(h);kug(.6,.8,0,4.2,3.5,4.1,sw,{n:12,m:6});kug(1,2.9,0,2,1.2,2.2,o.pfote||'#6a5258',{n:9,m:4});an(h,.4);for(let i=0;i<4;i++){const z=(i-1.5)*1.75;rohr([[2.8,2.8,z],[4.7,3.5,z*1.08],[5.4,2.6,z*1.08]],[.75,.5,.05],kr,5)}}
  for(const[t,s,f]of BEIN){an(t);dreh([[-1.8,5.2],[2,5.6],[5.4,4.5]],{c:sw,n:12});an(s);dreh([[-.6,4.4],[3,4.6],[5.8,4.1]],{c:sw,n:12});an(f);kug(1.6,-1,0,5,2.4,4.2,sw,{n:12,m:6,e:.85});an(f,.4);if(fein())for(let i=-1;i<=1;i++)rohr([[5.6,-1.6,i*1.9],[7,-2.3,i*2]],[.65,.05],kr,5)}
  const E={x:1,y:4.6,z:0,rx:6.2,ry:5.7,rz:6.4};an(HD);kug(E.x,E.y,0,E.rx,E.ry,E.rz,ws,{n:18,m:11,sh:[.93,1.06]});for(const s of S2){kug(1.8,2.4,s*3.6,3.8,2.9,2.9,ws,{n:10,m:6,sh:[.95,1.02]});kug(-.6,9.8,s*4.8,2.3,2.4,1.5,sw,{n:12,m:6});kug(.7,9.7,s*4.8,1.2,1.4,.8,o.ohr||'#6a5258',{n:8,m:4})}
  an(HD);kug(5.6,2.8,0,3.6,2.6,3.2,ton(ws,1.02),{n:14,m:7});an(HD,.8);kug(8.7,4,0,1.3,1,1.7,'#17121a',{n:10,m:5});an(HD);WB.band({x:5.6,y:2.8,z:0,rx:3.6,ry:2.6,rz:3.2},[-1,0,1].map(u=>[u*1.5,1.7+u*u*.5]),[-1,0,1].map(u=>[u*1.5,1.35+u*u*.35]),.12,'#3a2226');
  for(const s of S2){an(HD);WB.fleck(E,[[s*1.4,6.8],[s*2.3,7.9],[s*3.7,7.6],[s*4.8,5.9],[s*5,4],[s*4,3.2],[s*2.7,3.9],[s*1.7,5.2]],.26,sw);WB.auge({...E,rx:E.rx+.25,ry:E.ry+.22,rz:E.rz+.25},s,{z:2.85,y:6,w:1.1,h:1.25,iris:o.iris||'#5a3418',schraeg:.12,lid:'#0a0608',leucht:o.leucht})}return E}
 // Reiterin: gebaut in kleiner Einheit um den Sattelpunkt, 1,75 mal vergroessert. o: jacke, jacke2, hose, stiefel, haut, saum, haar, iris, kopf(E), extra(x,y), lanze(lx,ly), schaft
 function reiterin(o){const s0=1.75,B=[-4.6,18.2,0];orte([B[0]*(1-s0),B[1]*(1-s0),0],[[s0,0,0],[0,s0,0],[0,0,s0]],()=>{const[x,y]=B,ht=o.haut||'#f3d3b6';
  an(CH);kug(x,y+.6,0,2.4,1.3,2.6,o.hose,{n:10,m:5});for(const s of S2){rohr([[x,y+.6,s*1.4],[x+2.6,y+.6,s*3.7],[x+4.2,y-.8,s*4]],[1.25,1.15,.9],o.hose,8);rohr([[x+3.8,y-.4,s*3.95],[x+4.7,y-1.9,s*4.1]],[1.1,1],o.stiefel,8);kug(x+5.4,y-2.2,s*4.15,1.4,.75,.95,o.stiefel,{n:8,m:4})}
  dreh([[y-.6,2.9,3.1,x],[y+.8,2.5,2.7,x],[y+3.2,2.2,2.5,x],[y+5.2,2.5,2.8,x],[y+6.4,1.6,1.8,x]],{c:o.jacke,n:14});an(CH,o.saumGl??.6);dreh([[y+1.3,2.55,2.75,x],[y+2.2,2.45,2.68,x]],{c:o.gurt,n:14,auf:1});an(CH,o.saumGl??.6);dreh([[y-.8,2.98,3.18,x],[y-.3,2.9,3.1,x]],{c:o.saum,n:14,auf:1});rohr([[x+2.3,y+5.8,.9],[x+2.55,y+3.8,-.1],[x+2.6,y+1.8,-.7]],.24,o.saum,4);
  an(CH);for(const s of S2)kug(x,y+5.4,s*2.6,1.25,1.15,1.2,o.jacke2,{n:9,m:5});
  rohr([[x,y+5.4,2.7],[x+1.4,y+3.9,4],[x+2.6,y+6.2,4.4]],[.95,.9,.75],o.jacke,7);an(CH,.6);kug(x+2.3,y+5.6,4.35,.95,.5,.95,o.saum,{n:8,m:3});an(CH);kug(x+2.7,y+6.6,4.4,.85,.85,.85,ht,{n:8,m:5});
  rohr([[x,y+5.4,-2.7],[x+1.7,y+3.5,-3.5],[x+3.5,y+3,-1.9]],[.95,.9,.75],o.jacke,7);kug(x+3.7,y+3,-1.7,.82,.82,.82,ht,{n:8,m:5});
  const lx=x+2.7,ly=y+6.6;an(CH,.1);rohr([[lx-.6,ly-6.4,4.2],[lx+.9,ly+11,4.7]],.42,o.schaft,8);o.lanze(lx,ly);
  const E={x:x+.3,y:y+9.5,z:0,rx:2.7,ry:2.8,rz:2.6};an(CH);rohr([[x,y+6,0],[x+.1,y+7.4,0]],.95,ht,7);kug(E.x,E.y,0,E.rx,E.ry,E.rz,ht,{n:16,m:10,sh:[.95,1.04]});kug(E.x+E.rx-.05,E.y-.5,0,.28,.28,.3,ton(ht,.93),{n:6,m:3});
  for(const s of S2){kug(E.x-.2,E.y-.1,s*2.55,.45,.7,.35,ht,{n:6,m:3});WB.auge(E,s,{z:1.05,y:E.y+.1,w:.62,h:.78,iris:o.iris,schraeg:.1,lid:'#1c1216'});an(CH);WB.fleck(E,WB.ov(s*1.7,E.y-1.05,.45,.26,6),.1,'#f0a094');WB.band(E,[[s*.5,E.y+1.35],[s*1.1,E.y+1.62],[s*1.7,E.y+1.35]],[[s*.5,E.y+1.12],[s*1.1,E.y+1.36],[s*1.7,E.y+1.12]],.14,o.braue||'#2a1a14')}
  WB.band(E,[-1,0,1].map(u=>[u*.55,E.y-1.45+u*u*.2]),[-1,0,1].map(u=>[u*.55,E.y-1.68+u*u*.12]),.14,'#a04848');o.kopf(E,x,y);if(o.extra)o.extra(x,y)})}
 // Haar der Reiterin: Kappe, Pony, Knoten
 function schopf(E,h,o={}){an(CH);WB.kappe(E,[[E.y-1.8,.25,1.9],[E.y,.4,1.5],[E.y+1.4,.45,1.15],[E.y+2.3,.4,.6],[E.y+2.9,.25,0],[E.y+3.1,.02,0]],h,{n:16,w:.14});for(let i=0;i<5;i++)zacke([E.x+1.6,E.y+2.5,(i-2)*.7],[E.x+2.6,E.y+1.9,(i-2)*.86],[E.x+2.75,E.y+1.15,(i-2)*.95],.42,h,5);for(const s of S2)rohr([[E.x+1,E.y+1.6,s*2.3],[E.x+1.3,E.y-.6,s*2.65],[E.x+1.1,E.y-2.6,s*2.4]],[.55,.5,.06],h,5);
  if(o.knoten)for(const s of S2)kug(E.x-.8,E.y+2.9,s*1.9,1.25,1.2,1.2,h,{n:10,m:6})}
 // Sattel: Decke, Sitz, Gurt vor dem Bauch (liegt ueberall aussen auf dem Fell)
 function sattel(o){an(CH);kug(-4.6,15.4,0,5.8,1.7,7,o.decke,{n:14,m:5});for(const s of S2){orte([-4.6,11.6,s*8.2],rot(0,0,s*.12),()=>{W.GL=0;dreh([[-3.6,4.2,.7],[-3,4.8,.9],[3.6,5,.9]],{c:o.decke,n:12,e:.6});W.GL=.8;dreh([[-3.9,4.3,.85],[-3.1,4.75,.98]],{c:o.rand,n:12,e:.6,auf:1})})}
  an(CH,.2);kug(-4.8,16.8,0,4.3,1.3,4.8,o.leder,{n:14,m:5});kug(-8.2,18,0,1.1,1.9,3.8,o.leder,{n:10,m:5});if(o.gurt){an(CH,.3);dreh([[7.2,10.75,9.55],[8.8,10.55,9.35]],{c:o.gurt,n:18,auf:1,a0:-1.75,a1:1.75})}}

 // ---------- T1: aufgeraeumt. Runder, klar gezeichneter Panda, rote Decke, Goldglocke; Tova mit zwei Haarknoten und Bambuslanze
 function tova1(){SP=0.95;const gr='#3f9a72',rt='#d03a30',go='#f0c452';
  panda({ws:'#faf7f0',sw:'#24222b'});an(CH,.2);dreh([[13.6,8.6,8],[15.2,7,6.6]],{c:rt,n:18,auf:1});an(CH,1);kug(8.3,13.2,0,1.7,1.8,1.7,go,{n:12,m:7});an(CH);kug(9.6,12.5,0,.5,.35,.8,'#3a2408',{n:6,m:3});
  sattel({decke:rt,rand:go,leder:'#7a4a2c'});
  reiterin({jacke:gr,jacke2:'#2f7a5a',hose:'#33333f',stiefel:'#6a3f28',saum:'#f6ecd2',gurt:rt,iris:'#5a3a22',schaft:'#b4c65a',
   lanze(lx,ly){an(CH);for(let i=0;i<4;i++){const t=.1+i*.24,p=[lx-.6+1.5*t,ly-6.4+17.4*t,4.2+.5*t];dreh([[p[1],.56,.56,p[0],p[2]],[p[1]+.35,.56,.56,p[0]+.03,p[2]]],{c:'#8a9c38',n:8,auf:1})}an(CH,1);dreh([[ly+10.4,.9,.7,lx+.86,4.7],[ly+11.4,.9,.7,lx+.9,4.7]],{c:go,n:8});orte([lx+.95,ly+11.2,4.7],rot(0,0,0),()=>WB.klinge([[0,-.7,.7,.4],[1.6,-1.3,1.3,.45],[5.4,-.04,.04,.04]],'#c6d0dc','#ffffff',{m:.5}));an(CH);for(const w of[.5,1.1])blatt([lx+.8,ly+10,4.7],[-.6,-.5*w,.8],3.2,.7,'#6fb84a','#9ad86a')},
   kopf(E){schopf(E,'#2a1c1c',{knoten:1});an(CH,.6);for(const s of S2)dreh([[E.y+1.9,.95,.95,E.x-.8,s*1.9],[E.y+2.3,.95,.95,E.x-.8,s*1.9]],{c:rt,n:10,auf:1});}})}

 // ---------- T2: KRIEGSPANDA. Roter Lackpanzer in Lamellen, Goldhelm mit Halbmond, zwei Fahnen im Ruecken; Tova als Rittmeisterin mit Schwertlanze
 function tova2(){SP=0.8;const rt='#b8262c',rt2='#7c161f',go='#eebc4a',sw='#26232c',st='#d2dae4';
  const E=panda({ws:'#f7f3ea',sw,iris:'#a8581c'});
  // Brustpanzer: drei Reihen Lamellen vorn, Goldkante je Reihe
  for(let r=0;r<3;r++){const y=1.4+r*3,a=10.7+[.1,.3,.1][r],b=9.5+[.1,.3,.1][r];an(CH,.5);dreh([[y,a+.35,b+.35],[y+3.3,a-.1,b-.1]],{c:r%2?rt2:rt,n:18,auf:1,a0:-1.45,a1:1.45});an(CH,1);dreh([[y-.3,a+.5,b+.5],[y+.35,a+.5,b+.5]],{c:go,n:18,auf:1,a0:-1.45,a1:1.45})}
  an(CH,1);kug(11,7.6,0,.8,2.4,2.4,go,{n:14,m:6});an(CH,.6);kug(11.6,7.6,0,.5,1.6,1.6,rt,{n:12,m:5});dreh([[13.4,8.9,8.2],[15.2,7.2,6.8]],{c:rt,n:18,auf:1});
  // Seil um die Huefte mit Quasten
  an(HIP);dreh([[1.2,9.5,8.7],[3.4,9.7,8.9]],{c:'#f2ead6',n:18,auf:1});for(const z of[-1.6,1.6]){rohr([[9.6,2.2,z*.4],[10.4,-1,z],[10,-5,z*1.2]],[.8,.6,.6],'#f2ead6',6);an(HIP,0);dreh([[-8.4,.9,.9,10,z*1.2],[-5,.5,.5,10,z*1.2]],{c:rt,n:7})}
  // Schulterplatten: je drei Platten uebereinander
  for(const[a,f,,s]of ARM){for(let r=0;r<3;r++)orte([0,-2.4+r*2.9,s*(3.6+r*.7)],rot(0,0,s*-.32),()=>{W.K=a;W.GL=.5;dreh([[-1.7,5.7-r*.3,1],[1.7,6-r*.3,1.1]],{c:r%2?rt2:rt,n:10,e:.45});W.GL=1;dreh([[1.2,6.15-r*.3,1.25],[1.9,6.15-r*.3,1.25]],{c:go,n:10,e:.45})});
   an(f,.5);dreh([[1.2,4.7],[4.4,5],[7,4.4]],{c:rt,n:12});reif(1.4,4.95,.9,go);reif(6.9,4.65,.9,go)}
  for(const[,s]of BEIN){an(s,.5);dreh([[.4,4.9],[3,5],[5.4,4.5]],{c:rt,n:12});reif(.8,5.1,.8,go)}
  // Helm mit Nackenschutz und Halbmond, Ohren schauen heraus
  an(HD,.6);WB.kappe(E,[[4,1.3,2.1],[7.4,1,1.3],[8.4,1.1,.6],[9,1.1,0],[10.6,.9,0],[11.4,.3,0]],rt,{n:18,w:0});an(HD,1);dreh([[8.3,5.9,6.1,1],[9.4,5.3,5.5,1]],{c:go,n:18,auf:1});for(const s of S2)rohr([[6.2,9.4,s*.4],[6.2,11,s*3.4],[5.6,14.4,s*5.2],[4.8,18,s*4.4]],[.9,1.2,.95,.05],go,7);kug(6.4,9.6,0,.7,1.3,1.3,go,{n:10,m:5});
  // Fahnen im Ruecken
  for(const s of S2){an(CH,.3);rohr([[-8,8,s*5],[-10.6,34,s*10.6]],.45,'#5a3a28',6);an(CH,1);kug(-10.7,34.6,s*10.7,.8,1.1,.8,go,{n:8,m:5});an(CH);W.neuesTeil();const P=(u,v)=>[-9.2-1.4*v-u*7.4+sin(u*4)*.2,20+13*v-u*(v>.5?1.6:-1),s*(8+2.4*v)+sin(u*5+v)*.9],n=4;for(let i=0;i<n;i++)for(const k of[1,-1]){const a=P(i/n,0),b=P((i+1)/n,i===n-1?.5:0),c=P((i+1)/n,i===n-1?.5:1),d=P(i/n,1),f=Q.col(i%2?rt2:rt),m=[a[0],a[1],a[2]-k*9];W.dr(W.tx(a),W.tx(b),W.tx(c),f,f,f,W.tx(m));W.dr(W.tx(a),W.tx(c),W.tx(d),f,f,f,W.tx(m))}}
  sattel({decke:rt2,rand:go,leder:'#4a2c20'});
  reiterin({jacke:rt,jacke2:go,hose:'#2e2a36',stiefel:'#3a2622',saum:go,saumGl:1,gurt:'#f2ead6',iris:'#8a4a1c',schaft:'#4a2a22',
   lanze(lx,ly){an(CH,1);for(const t of[-5.4,-1.6,4])dreh([[ly+t,.62,.62,lx+t*.09,4.4+t*.03],[ly+t+.6,.62,.62,lx+t*.09+.05,4.4+t*.03]],{c:go,n:8});kug(lx+.9,ly+11,4.7,.9,.8,.9,go,{n:9,m:5});an(CH,.9);orte([lx+.9,ly+11.2,4.7],rot(0,-.08,0),()=>WB.klinge([[0,-.6,.8,.4],[2,-1,2.2,.45],[5,-.6,2.6,.4],[8.4,1.2,1.4,.05]],'#aab6c4','#ffffff',{m:.35}));an(CH);rohr([[lx+.9,ly+10.4,4.9],[lx+.2,ly+8.6,5.8],[lx-.4,ly+6.8,5.8]],[.5,.75,.05],rt,6)},
   kopf(E){schopf(E,'#241a20');an(CH);rohr([[E.x-1,E.y+2.8,0],[E.x-2.4,E.y+4.8,0],[E.x-4.8,E.y+4,0],[E.x-6.2,E.y+.6,0]],[1,1.15,.95,.06],'#241a20',8);an(CH,1);dreh([[E.y+2.8,1.15,1.15,E.x-1.2],[E.y+3.5,1.05,1.05,E.x-1.5]],{c:go,n:10});rohr([[E.x+1.6,E.y+1.9,-2],[E.x+2.75,E.y+1.8,0],[E.x+1.6,E.y+1.9,2]],.26,go,5);kug(E.x+2.9,E.y+2,0,.3,.55,.5,rt,{n:7,m:4})}})}

 // ---------- T3: BERGGEIST. Uralter Panda aus dem Nebelwald: Moos auf Schultern und Kopf, Bambus waechst aus dem Ruecken, Jade leuchtet; Tova mit Kegelhut und Jadelaterne
 function tova3(){SP=.72;const ws='#e6ebdc',sw='#2c3f3a',mo='#6fa544',mo2='#4c7d36',ja=ton('#5cf0b0',1.25),st='#8d968f';
  const E=panda({ws,sw,iris:'#5cf0b0',leucht:1,pfote:'#5a7a68',ohr:'#5a7a68',kralle:'#d8e0d0'});
  const moos=(b,L)=>{an(b);L.forEach(([x,y,z,r],i)=>kug(x,y,z,r,r*.62,r,i%2?mo:mo2,{n:9,m:5}))};
  moos(CH,[[-1,15.4,7.4,3.8],[2.6,14.4,6.6,2.8],[-1,15.4,-7.4,3.8],[2.6,14.4,-6.6,2.8],[-6.6,14.2,4,3.4],[-6.6,14.2,-4,3.4]]);moos(UAR,[[0,-3.6,1.4,4],[2.2,-2.4,3,2.6]]);moos(UAL,[[0,-3.6,-1.4,4],[2.2,-2.4,-3,2.6]]);moos(HD,[[-1,10.4,0,3.8],[1.8,10,1.6,2.5],[1.4,9.9,-2,2.4]]);
  // Jadezeichen auf Bauch, Armen und Stirn
  an(CH,2);kreis(10.5,5.6,0,3,.34,ja,0,TAU,18,4);{const L=[];for(let i=0;i<=14;i++){const a=i/14*8,r=.4+i*.14;L.push([10.7,5.6+sin(a)*r,cos(a)*r])}rohr(L,.26,ja,4)}
  for(const[a,f]of ARM){an(f,2);for(const y of[2.6,4.6])dreh([[y,4.55],[y+.5,4.58]],{c:ja,n:12,auf:1});an(a,2);dreh([[5.6,4.6],[6.1,4.55]],{c:ja,n:12,auf:1})}an(HD,2);kug(6.5,8.4,0,.5,1.1,.75,ja,{n:7,m:4});
  // Kette aus Flusssteinen
  an(CH,.2);for(let i=0;i<9;i++){const a=-1.5+i*.375;kug(cos(a)*9.4,12.6-cos(a)*1.4,sin(a)*8.6,1.25,1.1,1.25,i===4?'#5cc49a':i%2?st:ton(st,.84),{n:8,m:5})}
  // Bambus aus dem Ruecken, mit Blaettern
  for(const[x,z,h,n]of[[-9,6,38,.1],[-10.4,1.6,33,-.02],[-9.2,-5.6,41,-.12],[-7.6,9,27,.24],[-7.6,-9,29,-.26]]){an(CH,.1);const P=t=>[x-t*2.4,9+(h-9)*t,z+n*24*t];rohr([P(0),P(.5),P(1)],[1,.9,.72],'#8dba4e',7);if(fein())for(const t of[.25,.5,.75]){const p=P(t);dreh([[p[1]-.25,1.12,1.12,p[0],p[2]],[p[1]+.25,1.12,1.12,p[0],p[2]]],{c:'#5f8a34',n:8,auf:1})}an(CH);const e=P(1),m=P(.72);for(const[p,d]of[[e,[-.2,.7,.7]],[e,[.5,.5,-.8]],[e,[-.7,.3,-.2]],[m,[-.4,.3,z>0?1:-1]]])blatt(p,d,6.4,1.15,mo2,mo)}
  sattel({decke:'#3c6a64',rand:'#bfe8c8',leder:'#6a5638'});
  reiterin({jacke:'#e9e2cc',jacke2:'#4e8f86',hose:'#3c5a5c',stiefel:'#5a4632',saum:'#4e8f86',gurt:'#4e8f86',iris:'#2f8a68',schaft:'#7a5a3a',
   lanze(lx,ly){const x=lx+.9,y=ly+11;an(CH,.1);rohr([[x,y,4.7],[x+1,y+2,4.7],[x+2.8,y+2,4.7],[x+3.4,y+.8,4.7]],[.42,.42,.36,.2],'#7a5a3a',6);an(CH,.8);dreh([[y+.2,.3,.3,x+3.4,4.7],[y-.4,1.5,1.5,x+3.4,4.7]],{c:'#5a6a60',n:8});dreh([[y-3.6,1.3,1.3,x+3.4,4.7],[y-3.1,1.4,1.4,x+3.4,4.7]],{c:'#5a6a60',n:8});an(CH,2);kug(x+3.4,y-1.8,4.7,1.15,1.4,1.15,ja,{n:9,m:6})},
   kopf(E){schopf(E,'#3a2a22');for(const s of S2){an(CH);rohr([[E.x-.4,E.y-1,s*2.5],[E.x+.8,E.y-3.6,s*2.9],[E.x+1.2,E.y-6,s*2.7]],[.75,.7,.35],'#3a2a22',6);an(CH,.4);kug(E.x+1.2,E.y-5.6,s*2.7,.5,.4,.5,'#5cc49a',{n:6,m:3})}
    an(CH);dreh([[E.y+1.5,6,6,E.x-.2],[E.y+2.3,4.4,4.4,E.x-.3],[E.y+3.6,2.2,2.2,E.x-.4],[E.y+4.9,.05,.05,E.x-.5]],{c:'#e4c27a',n:18,sh:[.86,1.12]});dreh([[E.y+1.3,6.1,6.1,E.x-.2],[E.y+1.75,5.8,5.8,E.x-.2]],{c:'#b88a44',n:18,auf:1});dreh([[E.y+2.9,3.45,3.45,E.x-.35],[E.y+3.4,2.65,2.65,E.x-.38]],{c:'#4e8f86',n:16,auf:1})}})}

 // =====================================================================================
 // 14 NELL: Kind (Koerper des Helden) und Schatten (Knochen SBK, als Monster BAU.monster und BAU.arm)
 // =====================================================================================
 // Kind: o.kleid, kleid2, saum, knopf, schuh, haar, haar2, iris, haut, kopf(E), extra()
 function kind(o){const ht=o.haut||'#f8dfcc';an(HIP);dreh([[-6.8,5.2,4.8],[-4.4,4.6,4.2],[-1,3.6,3.2],[1.6,2.9,2.6]],{c:o.kleid,n:18,sh:[.9,1.05]});an(HIP);dreh([[-7.1,5.35,4.95],[-6.1,5.15,4.75]],{c:o.saum,n:18,auf:1});
  an(CH);dreh([[-.6,2.9,2.6],[2.4,3.1,2.8],[4.6,3.4,3],[5.8,2.7,2.4],[6.6,1.5,1.5]],{c:o.kleid2||o.kleid,n:16});dreh([[5,3.4,3.2,.1],[6.2,2.4,2.3,.1]],{c:o.saum,n:16,auf:1});an(CH,.6);for(let i=0;i<2;i++)kug(3.3,2+i*1.7,0,.32,.45,.45,o.knopf,{n:7,m:4});
  for(const[a,f,h,s]of ARM){an(a);kug(0,.1,0,2,1.9,2,o.kleid,{n:9,m:5});dreh([[.2,1.8],[3.8,2]],{c:o.kleid,n:10});an(f);dreh([[-.6,2],[2.4,2.3],[3.1,2.2]],{c:o.kleid,n:10});dreh([[2.6,2.4],[3.3,2.4]],{c:o.saum,n:10,auf:1});an(h);kug(0,0,0,1.55,1.5,1.55,ht,{n:9,m:5})}
  for(const[t,s,f]of BEIN){an(t);dreh([[-.6,1.5],[3.8,1.35]],{c:o.hose||ht,n:9});an(s);dreh([[-.3,1.4],[4,1.3]],{c:o.hose||ht,n:9});an(f);kug(.9,-.3,0,2.7,1.5,1.8,o.schuh,{n:11,m:6});kug(2.6,.6,0,.7,.65,.7,o.bommel||'#ffffff',{n:7,m:4})}
  const E={x:.3,y:4.9,z:0,rx:4.6,ry:4.6,rz:4.5};an(HD);kug(E.x,E.y,0,E.rx,E.ry,E.rz,ht,{n:20,m:12,sh:[.95,1.04]});kug(E.x+E.rx,E.y-1,0,.42,.42,.46,ton(ht,.94),{n:7,m:4});
  for(const s of S2){an(HD);kug(-.1,E.y-.3,s*4.4,.7,1.1,.55,ht,{n:7,m:4});WB.auge(E,s,{z:1.85,y:E.y,w:1.15,h:1.45,iris:o.iris,schraeg:.05,lid:'#2a1a24'});an(HD);WB.fleck(E,WB.ov(s*3,E.y-1.9,.8,.48,7),.14,'#f4a6a2');W.brau(s,()=>WB.band(E,[[s*.9,E.y+2.35],[s*1.9,E.y+2.7],[s*2.9,E.y+2.3]],[[s*.9,E.y+2.05],[s*1.9,E.y+2.35],[s*2.9,E.y+2]],.3,o.haar2))}
  an(HD);WB.band(E,[-1,0,1].map(u=>[u*.75,E.y-2.5+u*u*.3]),[-1,0,1].map(u=>[u*.75,E.y-2.8+u*u*.18]),.2,'#a84a54');o.kopf(E);if(o.extra)o.extra()}
 // Haar: Kappe mit Pony und zwei Zoepfe mit Schleife
 function zoepfe(E,h,h2,sch){an(HD);WB.kappe(E,[[2,.3,2],[4.4,.5,1.62],[6.6,.6,1.2],[8.2,.5,.7],[9.2,.35,.2],[9.6,.1,0]],h,{n:20,w:.2});for(let i=0;i<5;i++)zacke([E.x+2.6,E.y+4,(i-2)*1.15],[E.x+4.2,E.y+3.1,(i-2)*1.35],[E.x+4.4,E.y+1.9,(i-2)*1.55],.75,i%2?h2:h,5);
  for(const s of S2){rohr([[-.6,6,s*4.3],[-.8,3,s*5.4],[.2,-.6,s*5.2],[1,-3.6,s*4.6],[1.4,-5.4,s*4.4]],[1.5,1.6,1.35,.9,.06],h,8);an(HD);for(const d of S2)kug(1+d*.9,-3,s*4.8,.95,.75,.5,sch,{n:7,m:4});kug(1,-3,s*4.9,.45,.45,.45,ton(sch,.8),{n:6,m:3})}}
 // Laterne in der rechten Hand: innen(): was leuchtet
 function laterne(c,innen){orte([0,-1,0],null,()=>{an(WPN,1);rohr([[0,0,0],[0,2.6,0]],.3,c,5);dreh([[2.4,1.2],[3.4,2.6],[4,2.6]],{c,n:10});dreh([[9,2.6],[9.6,2.4],[11,.4]],{c,n:10});for(let i=0;i<4;i++){const a=i/4*TAU+.8;rohr([[cos(a)*2.3,3.8,sin(a)*2.3],[cos(a)*2.3,9.2,sin(a)*2.3]],.22,c,4)}an(WPN,2);innen()})}
 const flamme=()=>{kug(0,6,0,1.5,2,1.5,ton('#ffcf5a',1.35),{n:9,m:6});kug(0,6.8,0,.8,1.5,.8,ton('#fff6cf',1.35),{n:7,m:5})};
 // Schatten in Ruheform und als Monster: f(o) baut den Koerper um x = 0, hy Hoehe des Kopfes 31. Arme: ruhe(o) am Koerper, BAU.arm haengend von der Schulter
 const stell=(b,x0,f)=>orte([x0,0,0],null,()=>{W.K=b;W.GL=0;f(b)});
 // Arm in Ruhe: L vier Punkte, Klauen
 const ruheArm=(b,o)=>{for(const q of S2){const L=[[1,21,q*10.6],[7,15.4,q*14],[12,9.4,q*13],[14.4,3.4,q*10.4]];an(b,.1);rohr(L,o.dick||[3.6,2.9,2.4,1.9],o.c,10);const e=L[3];kug(e[0]+.6,e[1]-.4,e[2],2.6,2.2,2.5,o.hand||o.c,{n:10,m:6});an(b,o.kgl??.6);for(let k=-1;k<=1;k++)rohr([[e[0]+1.6,e[1]-1,e[2]+k*1.35],[e[0]+3.6,e[1]-3.4,e[2]+k*1.6],[e[0]+4.2,e[1]-6.4,e[2]+k*1.6]],[.85,.6,.05],o.kralle,6)}};
 const hangArm=o=>{const L=[[0,0,0],[2.6,-9,.6],[4.2,-17,0],[4.4,-24,-.4]];an(0,.1);kug(0,0,0,4.6,4.8,4.6,o.c,{n:12,m:7});rohr(L,o.dickH||[3.8,3.1,2.6,2],o.c,11);const e=L[3];kug(e[0]+.4,e[1]-1.4,e[2],3,2.4,2.8,o.hand||o.c,{n:11,m:6});an(0,o.kgl??.6);for(let k=-1;k<=1;k++)rohr([[e[0]+1,e[1]-2.4,e[2]+k*1.6],[e[0]+3.4,e[1]-5,e[2]+k*1.9],[e[0]+4.4,e[1]-8.8,e[2]+k*1.9]],[1,.7,.05],o.kralle,6);if(o.zier)o.zier()};

 // ---------- N1: aufgeraeumt. Nachthemd, Schlafmuetze, Zoepfe; der Schatten als glatte Gestalt mit zwei grossen Augen, breitem Grinsen und geschwungenen Hoernern
 const NA={c:'#2b2140',c2:'#3d2f5c',kralle:'#b48cff',auge:ton('#c79aff',1.4)};
 function geist1(b){const c=NA.c,hy=31;an(b,.1);dreh([[-7.4,10,9],[-4,11.4,10.4],[4,11.6,10.6],[13,11.4,10.6],[20,10.8,11],[24.6,8.8,8.8],[28,7.4,7.6]],{c,n:20,sh:[.62,1.12]});kug(.6,hy,0,7.9,7.4,8,c,{n:20,m:12,sh:[1,1.16]});for(const q of S2)kug(-.2,21.4,q*9,5,4.6,5,c,{n:12,m:7});
  for(let i=0;i<9;i++){const a=i/9*TAU+.2;an(b);rohr([[cos(a)*8.6,-5.4,sin(a)*7.8],[cos(a)*12,-6.8,sin(a)*11.2],[cos(a)*15,-7.1,sin(a)*14]],[2.8,1.7,.08],i%2?NA.c2:c,7)}
  for(const q of S2){an(b,.5);rohr([[-.6,hy+5.4,q*4.4],[-1.4,hy+9.4,q*8.4],[-.4,hy+14,q*9.6],[2.4,hy+17.6,q*7.4]],[2.1,1.7,1.1,.06],'#574480',9)}
  const E={x:.6,y:hy,z:0,rx:7.9,ry:7.4,rz:8};for(const q of S2){an(b,2);WB.fleck(E,[[q*1.3,hy+.2],[q*2,hy+2.2],[q*3.8,hy+3.4],[q*5.4,hy+3.2],[q*5.2,hy+1.2],[q*3.6,hy-.2]],.3,NA.auge)}
  an(b,2);{const n=8,A=[],B=[];for(let i=0;i<=n;i++){const u=-1+2*i/n;A.push([u*5.2,hy-2.6+u*u*1.9]);B.push([u*5.2,hy-2.8-(1-u*u)*2.4+u*u*1.9])}WB.band(E,A,B,.3,NA.auge);an(b);for(let i=1;i<n;i++){const[z,y]=A[i],[,y2]=B[i];WB.band(E,[[z-.16,y+.1],[z+.16,y+.1]],[[z-.16,y2-.1],[z+.16,y2-.1]],.5,'#1a1228')}}}
 const n1={kind(){const ro='#f08aa8';kind({kleid:'#fbf8f2',saum:'#cfdcf8',knopf:ro,schuh:ro,haar:'#f4d06a',haar2:'#cf9c3a',iris:'#5a4a9a',
   kopf(E){zoepfe(E,'#f4d06a','#e2b84e',ro);an(HD);dreh([[8,4.75,4.65,.1],[9.4,4.3,4.2,-.1]],{c:'#ffffff',n:18,auf:1});rohr([[-.1,9,0],[-1.6,11.8,0],[-4.6,12.8,0],[-7.6,10.6,0],[-8.6,7.4,0]],[4,3.3,2.3,1.4,.6],'#a9c2f6',11);kug(-8.8,6.6,0,1.5,1.5,1.5,'#ffffff',{n:9,m:6})}});laterne(GOLD,flamme)},
  geist:geist1,arm:NA};

 // ---------- N2: DER GROSSE HASE. Ihr Schatten ist ihr Kuscheltier, nur riesig: Naehte, Knopfauge, geflicktes Grinsen, ein Ohr haengt. Nell traegt den kleinen Hasen im Arm
 const NB={c:'#3a2a4e',c2:'#55406e',innen:'#b0688e',naht:'#d9b8f0',kralle:'#e8def4',auge:ton('#d08aff',1.4)};NB.hand=NB.c2;NB.dick=[4,3.5,3.4,3.2];NB.dickH=[4.4,3.9,3.7,3.4];
 const stich=(b,P,l=1.1,q=[0,1,0],c=NB.naht)=>{an(b,.2);P.forEach(p=>rohr([[p[0]-q[0]*l,p[1]-q[1]*l,p[2]-q[2]*l],[p[0]+q[0]*l,p[1]+q[1]*l,p[2]+q[2]*l]],.24,c,4))};
 NB.zier=()=>stich(0,[[3.6,-3,0],[4.9,-6.4,.2],[5.6,-10,.3],[6.4,-13.6,.2]],1.2,[0,.1,1]);
 function geist2(b){const c=NB.c,hy=30;an(b);dreh([[-7.4,9.4,9],[-3,12,11.4],[4,12.6,12],[12,11.6,11.2],[19,9.8,10],[23.4,7,7.4]],{c,n:20,sh:[.8,1.1]});dreh([[-3,12.3,11.7],[3,13.2,12.4],[10,12.4,11.8],[15,11,10.8]],{c:NB.c2,n:12,a0:-.62,a1:.62,auf:1});for(const q of S2){kug(-.2,20.6,q*9.2,4.8,4.6,4.8,c,{n:12,m:7});kug(8,-4.6,q*8.6,6,3.6,4.6,c,{n:12,m:6});kug(13.2,-4.4,q*8.6,1,2.2,2.6,NB.innen,{n:10,m:5})}
  stich(b,[0,1,2,3,4,5,6].map(i=>[13.3-Math.abs(i-2)*.22,-1.6+i*2.6,0]),1,[0,.12,1]);
  // Flicken an der Seite
  an(b);orte([10.6,8.6,6.6],rot(-.62,0,.1),()=>{W.K=b;W.GL=0;kug(0,0,0,.7,2.8,2.6,NB.innen,{n:4,m:2,e:.5})});
  const E={x:1,y:hy,z:0,rx:8.6,ry:7.4,rz:9};an(b);kug(E.x,hy,0,E.rx,E.ry,E.rz,c,{n:20,m:12,sh:[.92,1.12]});kug(7.2,hy-2.6,0,3.8,3,4.6,NB.c2,{n:14,m:7});an(b,.4);kug(10.8,hy-1.4,0,1,.9,1.4,NB.innen,{n:9,m:5});
  // Naht-Maul mit Zaehnen
  const M={x:7.2,y:hy-2.6,z:0,rx:3.8,ry:3,rz:4.6};an(b);WB.band(M,[-1,-.5,0,.5,1].map(u=>[u*3.7,hy-3+u*u*.9]),[-1,-.5,0,.5,1].map(u=>[u*3.7,hy-4.4+u*u*1.4]),.25,'#170f22');for(let i=-2;i<=2;i++)WB.fleck(M,[[i*1.2-.5,hy-3+i*i*.08],[i*1.2+.5,hy-3+i*i*.08],[i*1.2,hy-4.2+i*i*.14]],.42,'#f4ecfa');
  // Knopfauge rechts, Glutauge links
  an(b,.9);orte([8.3,hy+2.2,4],rot(-.42,0,.2),()=>{W.K=b;W.GL=1;orte([0,0,0],[[0,1,0],[1,0,0],[0,0,-1]],()=>{});kug(0,0,0,.7,2.1,2.1,GOLD,{n:14,m:4});W.GL=.4;kug(.5,0,0,.4,1.5,1.5,'#b98420',{n:12,m:3});W.GL=0;for(const p of S2)for(const q of S2)kug(.9,p*.5,q*.5,.2,.3,.3,'#2a1808',{n:6,m:3})});
  an(b,2);WB.fleck(E,WB.ov(-3.9,hy+2.2,1.8,2.1,10),.3,NB.auge);an(b);WB.fleck(E,WB.ov(-3.7,hy+2,.55,1.2,8),.5,'#170f22');stich(b,[[6.1,hy+5.5,-3],[4.7,hy+5.6,-4.7]],1,[.1,.7,.5]);
  // Ohren: rechts steht, links knickt ab
  const ohr=(P,R)=>{an(b);rohr(P,R,c,11);an(b);rohr(P.map(([x,y,z])=>[x+1.5,y,z]),R.map(r=>r*.62),NB.innen,8)};ohr([[-.6,hy+5,4.4],[-1,hy+12,6],[-1.6,hy+20,7],[-1.4,hy+26,6.6]],[2.4,3.3,3,.5]);ohr([[-.6,hy+5,-4.4],[-1,hy+12,-6.4],[-.2,hy+16.4,-10],[2,hy+13,-14],[3,hy+8.4,-15.4]],[2.4,3.2,3,2.8,.6]);stich(b,[[1.4,hy+14.4,-8],[1.8,hy+15.6,-9.8]],1,[0,.7,.6])}
 const n2={kind(){const ro='#e87aa6';kind({kleid:'#cdb8ee',kleid2:'#cdb8ee',saum:'#ffffff',knopf:'#ffffff',schuh:'#ffffff',bommel:ro,haar:'#f0d9a0',haar2:'#c49a5c',iris:'#8a4ab8',hose:'#f6f0fa',
   kopf(E){zoepfe(E,'#f0d9a0','#dcbc78',ro);an(HD);WB.kappe(E,[[3.4,1.1,1.75],[6,1.2,1.35],[8.2,1.2,.95],[9.4,1.1,.5],[10.2,.7,0],[10.6,.1,0]],'#e4d8f6',{n:20,w:0});
    for(const s of S2){an(HD);rohr(s>0?[[-.4,7.6,s*2.2],[-1,12,s*3.2],[-1.6,16.4,s*3.6]]:[[-.4,7.6,s*2.2],[-1,12,s*3.6],[.4,13.8,s*6.2],[1.6,11.2,s*7.8]],s>0?[1.2,1.7,.3]:[1.2,1.6,1.5,.3],'#e4d8f6',9);rohr(s>0?[[.4,9.6,s*2.6],[-.1,12,s*3.2],[-.7,15.6,s*3.6]]:[[.4,9.6,s*2.6],[-.1,12,s*3.7],[1.2,13.6,s*6.2]],s>0?[.5,1,.1]:[.5,.95,.1],ro,7)}},
   extra(){const c=NB.c2;an(HAL);kug(.8,-1.4,1,1.7,2,1.7,c,{n:10,m:6});kug(1.2,1.2,1,1.7,1.5,1.7,c,{n:10,m:6});for(const z of[.3,1.8])rohr([[1,2.2,z],[.8,4.2,z*1.1],[.9,5.6,z*1.2]],[.45,.65,.1],c,6);an(HAL,1);kug(2.7,1.5,1.7,.3,.4,.4,GOLD,{n:7,m:4});an(HAL,2);kug(2.7,1.5,.4,.3,.38,.38,NB.auge,{n:7,m:4})}});laterne(GOLD,flamme)},
  geist:geist2,arm:NB};

 // ---------- N3: DIE NACHT SELBST. Der Schatten ist ein Stueck Sternenhimmel mit Mondsichel als Hoernern und einem Mondgesicht; Nell im Sternenumhang mit Sternlaterne
 const NC={c:'#1f2a5c',c2:'#33418a',kralle:ton('#ffe9a8',1.15),kgl:2,mond:ton('#fff0b8',1.22),st:ton('#ffffff',1.3)};
 const funkel=(b,L)=>{an(b,2);L.forEach(([x,y,z,r],i)=>kug(x,y,z,r,r,r,i%3?NC.st:NC.mond,{n:5,m:3}))};
 NC.zier=()=>funkel(0,[[3.9,-2,1,.45],[4.6,-7,-1.4,.4],[6.2,-11,1.2,.5],[6.6,-15,-1,.4],[3.4,-5,3.4,.4],[4,-13,-2.6,.35]]);
 function geist3(b){const c=NC.c,hy=30;an(b,.15);dreh([[-7.4,12,11,0,0,'#5a4aa8'],[-2,12.4,11.4,0,0,'#40409a'],[6,11.6,10.8,0,0,NC.c2],[14,10.8,10.6,0,0,c],[21,9.6,10.4,0,0,c],[26,7,7.6,0,0,'#18204a']],{c,n:20,sh:[1,1.05]});for(const q of S2)kug(-.2,21,q*9,4.8,4.6,4.8,c,{n:12,m:7});
  // Wolkensaum
  an(b);for(let i=0;i<11;i++){const a=i/11*TAU,r=i%2?4.2:3.3;kug(cos(a)*11.4,-5.6,sin(a)*10.6,r,r*.72,r,i%2?'#8d86d8':'#6f6ac4',{n:9,m:5})}
  // Kopf: dunkle Kapuze, darin das Mondgesicht
  an(b,.15);kug(-.6,hy,0,8.2,8,8.6,c,{n:20,m:12,sh:[1,1.1]});const E={x:2.4,y:hy-.4,z:0,rx:6.6,ry:6.4,rz:6.8};an(b,2);kug(E.x,E.y,0,E.rx,E.ry,E.rz,NC.mond,{n:20,m:11,sh:[.94,1.04]});an(b);for(const[z,y,r]of[[3.4,hy+3,1],[-4.4,hy-1.6,.8],[-2,hy+4.4,.6],[4.6,hy-2.6,.55]])WB.fleck(E,WB.ov(z,y,r,r*.9,8),.12,'#d8bf7a');
  for(const q of S2){WB.fleck(E,[[q*1,hy+.4],[q*1.8,hy+1.9],[q*3.2,hy+2.5],[q*4.2,hy+1.8],[q*3.6,hy+.3],[q*2.2,hy-.4]],.3,'#1a1f4a');an(b,2);WB.fleck(E,WB.ov(q*2.6,hy+1,.5,.55,6),.5,NC.st);an(b)}
  WB.band(E,[-1,-.5,0,.5,1].map(u=>[u*3.4,hy-2+u*u*1.3]),[-1,-.5,0,.5,1].map(u=>[u*3.4,hy-2.3-(1-u*u)*1.9+u*u*1.3]),.3,'#1a1f4a');
  // Grosse Mondsichel als Geweih
  an(b,2);{const L=[],R=[],n=16;for(let i=0;i<=n;i++){const a=Math.PI*(1.08-1.16*i/n)+Math.PI,u=i/n;L.push([-2,hy+17+sin(a)*12.4,cos(a)*12.4]);R.push(.12+2.5*Math.max(0,sin(u*3.1416))**1.3)}rohr(L,R,NC.mond,9);W.GL=2;rohr([[-2,hy+23,0],[-2,hy+19.6,0]],.14,NC.mond,4);stern(-2,hy+17,0,3.4,NC.st)}
  funkel(b,[[11.4,2,2.6,.5],[10.6,9,-4,.45],[9.8,14.4,3.6,.5],[11.9,-1,-3,.4],[8.6,17.6,-4.4,.4],[7.8,12,7.4,.45],[8.6,5,-8,.5],[9.4,6.6,6.6,.38],[10.9,12,.4,.36],[10.6,5.4,-.6,.6],[3,10,10.6,.5],[3,3,-11,.5],[-3,15,10,.45],[7.4,19.4,2,.35]]);an(b,2);if(fein())rohr([[10.6,5.4,-.6],[9.8,14.4,3.6],[10.6,9,-4],[10.6,5.4,-.6]],.1,'#aab4ff',3)}
 const n3={kind(){const na='#2f3f8c';kind({kleid:'#4a5cb4',kleid2:'#4a5cb4',saum:'#ffe9a8',knopf:'#ffe9a8',schuh:'#ffe08a',bommel:'#ffffff',haar:'#eef0ff',haar2:'#aeb6e4',iris:'#3a62c8',hose:'#e6eaff',
   kopf(E){zoepfe(E,'#eef0ff','#cdd4f6','#ffd86a');an(HD);WB.kappe(E,[[-.6,1.4,2],[3,1.5,1.62],[6,1.5,1.28],[8.2,1.5,.95],[9.8,1.3,.5],[10.8,.9,0],[11.4,.1,0]],na,{n:20,w:0});rohr([[-.6,10.8,0],[-3.4,13.4,0],[-7,12.6,0],[-9.2,9,0]],[3,2.2,1.3,.4],na,10);an(HD,2);stern(-9.4,8,.2,2,ton('#ffe08a',1.3));an(HD,1);kante(E,[[3,1.6,1.62],[6,1.6,1.28],[8.2,1.6,.95],[9.8,1.5,.5],[10.4,1.3,0]],.42,GOLD)},
   extra(){an(CH);dreh([[-7,6.4,6.2,-1],[-1,5,5,-.8],[4,4,4.2,-.4],[6.2,2.7,2.9,0]],{c:na,n:16,a0:.95,a1:TAU-.95,auf:1});an(CH,.8);dreh([[-7.3,6.5,6.3,-1],[-6.5,6.35,6.15,-1]],{c:GOLD,n:16,a0:.95,a1:TAU-.95,auf:1});an(CH,2);stern(3.6,5.4,0,1.5,ton('#ffe08a',1.3));if(fein())for(const[a,y]of[[2,-3],[2.7,1],[3.5,-4],[4.2,0]])kug(cos(a)*5.2-.9,y,sin(a)*5.2,.3,.35,.3,NC.st,{n:5,m:3})}});
   laterne(GOLD,()=>{const c=ton('#ffe08a',1.35);for(let i=0;i<5;i++){const a=i/5*TAU+1.5708;rohr([[0,6.2,0],[0,6.2+sin(a)*2.5,cos(a)*2.5]],[1,.08],c,5)}kug(0,6.2,0,.9,1,1,NC.st,{n:7,m:4})})},
  geist:geist3,arm:NC};
 const NELL={1:n1,2:n2,3:n3},figNell=n=>()=>{const N=NELL[n];SP=SPN[n];N.kind();stell(SBK,-10,b=>{N.geist(b);ruheArm(b,N.arm)})};

 // =====================================================================================
 // THRONKANONE: Fuss, zwei Fluegel (klappen nach aussen), Rohr (steht als Saeule, klappt nach vorn; Muendung bei y = 30)
 // =====================================================================================
 const OB='#3a3048',OB2='#241d30',LI='#b46aff',li=ton(LI,1.5),li2=ton('#e6c8ff',1.45);
 const kern=(y,r)=>{an(0);kug(0,y,0,r,.6,r,'#0e0814',{n:16,m:4});an(0,2);kug(0,y+.1,0,r*.76,.7,r*.76,li,{n:14,m:5});kug(0,y+.4,0,r*.42,.6,r*.42,li2,{n:12,m:4})};
 // ---------- K1: aufgeraeumt. Obsidianthron mit ruhigen Goldkanten, Rueckenlehne aus zwei glatten Tafeln, dickes Rohr mit Kronenmuendung
 const k1={fuss(){an(0,.3);kug(0,5.4,0,8,3.4,9.6,OB,{n:16,m:8,e:.4});an(0,1);dreh([[7.4,8.1,9.7],[8.8,8.2,9.8]],{c:GOLD,n:20,e:.42,auf:1});an(0);kug(.6,9.4,0,6.6,1.5,7.8,'#7a34a4',{n:16,m:6,e:.55});an(0,1);kug(8,5.2,0,.7,2.4,2.4,GOLD,{n:14,m:6});an(0,2);kug(8.6,5.2,0,.5,1.6,1.6,li,{n:12,m:5});
   for(const s of S2){an(0,.3);kug(.4,12.4,s*9.8,7.2,1.7,2,OB,{n:14,m:6,e:.55});dreh([[6,1.7,1.7,-3,s*9.6],[12,1.5,1.5,-3,s*9.8]],{c:OB2,n:10});dreh([[6,1.7,1.7,4,s*9.6],[12,1.5,1.5,4,s*9.8]],{c:OB2,n:10});an(0,1);kug(7.2,12.6,s*9.8,2.3,2.3,2.3,GOLD,{n:14,m:8});for(const q of S2){an(0,.3);kug(q*5.6,1.8,s*7.4,2.7,2.2,2.7,OB2,{n:12,m:6});an(0,1);for(let i=-1;i<=1;i++)zacke([q*5.6+1.8,1.4,s*7.4+i*1.3],[q*5.6+3.4,1.2,s*7.4+i*1.5],[q*5.6+4.4,0,s*7.4+i*1.5],.7,GOLD)}}},
  fluegel(s){an(0,.3);kug(-1,18,s*5.4,1.7,15,5.2,OB,{n:14,m:9,e:.45});an(0,1);kug(.4,18,s*5.4,.7,13.8,4.5,GOLD,{n:14,m:8,e:.45});an(0,.3);kug(.9,18,s*5.4,.6,12.8,3.6,OB2,{n:14,m:8,e:.45});an(0,2);kug(1.5,24,s*5.4,.5,2.4,1.7,li,{n:10,m:6});an(0,1);for(const y of[13,17])kug(1.4,y,s*5.4,.35,.7,.7,GOLD,{n:8,m:4});
   for(const[z,h]of[[2.4,9],[7.4,6.4]]){an(0,1);dreh([[31.4,1.9,1.9,-1,s*z],[32.6,1.9,1.9,-1,s*z]],{c:GOLD,n:10});rohr([[-1,32.4,s*z],[-1,32.4+h*.55,s*z*1.08],[-1,32.4+h,s*z*1.12]],[1.6,1.2,.05],GOLD,8);an(0,2);kug(-1,33.4+h,s*z*1.13,.8,1,.8,li,{n:8,m:5})}},
  rohr(){an(0,.3);kug(0,0,0,5.4,5.2,5.4,OB2,{n:16,m:9});dreh([[0,5.2],[5,5.6],[12,4.9],[22,4.4],[27,5]],{c:OB,n:20});for(const[y,r]of[[4.6,5.8],[14.4,5],[23,4.8]])reif(y,r,1.5,GOLD);an(0,1);dreh([[26.4,5.2],[28,6],[30.4,6]],{c:GOLD,n:20,auf:1});kern(30.2,5);for(let i=0;i<6;i++){const a=i/6*TAU+.52;an(0,1);rohr([[cos(a)*5.7,29.8,sin(a)*5.7],[cos(a)*6.5,32.4,sin(a)*6.5],[cos(a)*6.7,35.2,sin(a)*6.7]],[1.3,.95,.05],GOLD,6);an(0,2);kug(cos(a+.52)*6.1,29,sin(a+.52)*6.1,.55,.8,.55,li,{n:7,m:4})}for(let i=0;i<4;i++){const a=i/4*TAU;an(0,2);kug(cos(a)*4.8,18.6,sin(a)*4.8,.5,1.8,.7,li,{n:7,m:4})}}};
 // ---------- K2: DRACHENMAUL. Das Rohr ist ein Drachenhals aus Obsidian, der Kopf speit; die Lehne sind zwei Drachenfluegel, der Fuss eine Pranke voll Gold
 const DR='#3a2c54',DR2='#251b38',BA='#8a5ac4',HN='#e8dcc0',k2={fuss(){an(0,.3);kug(-.6,5,0,8.4,3.8,9.4,DR,{n:16,m:8,e:.6});an(0);kug(.6,8.8,0,6.4,1.6,7,'#7a34a4',{n:16,m:6,e:.6});an(0,1);dreh([[7.2,8.2,9.2],[8.3,8,9]],{c:GOLD,n:20,e:.6,auf:1});
   // Schwanz legt sich um den Thron
   an(0,.3);rohr([[-7,3.4,4],[-9,2.6,10],[-2,2.2,14],[6,2,13],[11,1.6,8.4],[12.6,1.4,4]],[3.2,2.8,2.4,1.9,1.2,.4],DR,10);an(0,.4);blatt([12.4,1.6,4.6],[.4,.1,-1],5.4,1.7,BA,li2,{quer:[0,.2,1]});for(let i=0;i<5;i++){const t=i/4,x=-8+t*17,z=11.4+sin(t*3.1)*2.6-t*1.6;zacke([x,4.2-t*1.2,z],[x-.4,6-t*1.4,z+.2],[x-1.2,7-t*1.6,z+.2],1,HN)}
   for(const s of S2){an(0,.3);rohr([[-2,9,s*8.6],[3,12,s*10],[7.6,11.6,s*9.6]],[2.6,2.3,2],DR,10);kug(8.4,11.2,s*9.6,2.4,1.9,2.6,DR,{n:12,m:6});an(0,.6);for(let i=-1;i<=1;i++)zacke([9.8,11.4,s*9.6+i*1.5],[12.2,11.4,s*9.6+i*1.7],[13.2,9.4,s*9.6+i*1.7],.9,HN);for(const q of S2){an(0,.3);kug(q*5.4,1.8,s*7,3,2.2,3,DR2,{n:12,m:6});an(0,.6);for(let i=-1;i<=1;i++)zacke([q*5.4+2,1.2,s*7+i*1.5],[q*5.4+4.2,1.2,s*7+i*1.7],[q*5.4+5.2,0,s*7+i*1.7],.75,HN)}}
   // Muenzen am Fuss
   an(0,1);for(const[x,y,z,w]of[[9.4,.6,-6,.2],[11,.5,-3,.1],[8.8,1.5,-4.4,.5],[-3,.6,-12,.1],[3,.6,-11.6,.3],[0,1.4,-11.4,.5]])orte([x,y,z],rot(0,w,w),()=>dreh([[-.35,1.5],[.35,1.5]],{c:GOLD,n:10}))},
  fluegel(s){// drei Finger, dazwischen Flughaut
   const F=[[[-1.6,8,s*3.6],[-2.6,24,s*5.6],[-2,40,s*3.4]],[[-1.6,8,s*3.6],[-2.8,22,s*10],[-2.4,34,s*13.4]],[[-1.6,8,s*3.6],[-2.4,17,s*12],[-2,22.6,s*17.4]]];
   an(0,.4);F.forEach((L,i)=>rohr(L,[1.9,1.35,.08],DR,8));an(0,.6);kug(-2.6,24,s*5.6,1.6,1.6,1.6,HN,{n:9,m:5});zacke([-2.6,24,s*5.6],[-.6,27,s*5.2],[1,28.4,s*4.4],1.1,HN);
   an(0);const N=5,mitte=[-1.6,8,s*3.6],am=(L,t)=>{const u=1-t;return[0,1,2].map(q=>u*u*L[0][q]+2*u*t*L[1][q]+t*t*L[2][q])};for(let f=0;f<2;f++){W.neuesTeil();for(let i=0;i<N;i++){const t=i/N,T=(i+1)/N,g=(x)=>{const a=am(F[f],x),b=am(F[f+1],x),m=[0,1,2].map(q=>(a[q]+b[q])/2+(mitte[q]-(a[q]+b[q])/2)*.2*x);m[0]-=1.2*x;return[a,m,b]},A=g(t),B=g(T);for(let k=0;k<2;k++)for(const v of S2){const c=Q.col(i>2?BA:'#6a3fa0'),q=[A[k],A[k+1],B[k+1],B[k]].map(W.tx),m=W.tx([v*40,20,s*8]);W.dr(q[0],q[1],q[2],c,c,c,m);W.dr(q[0],q[2],q[3],c,c,c,m)}}}},
  rohr(){an(0,.3);kug(0,0,0,5.2,5,5.2,DR2,{n:14,m:8});dreh([[0,5],[6,5.2],[13,4.5],[20,4.3]],{c:DR,n:18});// Bauchschuppen vorn, Rueckenstacheln hinten (x zeigt beim Schiessen nach unten)
   an(0,.6);for(let i=0;i<6;i++)dreh([[1.6+i*3,5.35-i*.12,3.6],[4+i*3,4.9-i*.12,3.3]],{c:HN,n:8,a0:-.75,a1:.75,auf:1});for(let i=0;i<5;i++)zacke([-4.4,3+i*3.8,0],[-6.4,4+i*3.8,0],[-7.8,3+i*3.8,0],1.4,HN);
   // Kopf: Oberkiefer (hinten, x < 0) und Unterkiefer offen, dazwischen Glut
   an(0,.3);kug(-.6,22.4,0,5.4,4.4,5.4,DR,{n:16,m:8});kug(-3.4,28,0,2.7,6.4,4.4,DR,{n:14,m:8,e:.8});kug(-4.2,32.6,0,2.2,2.4,3.6,DR,{n:12,m:6});orte([3.2,24,0],rot(0,.34,0),()=>{W.K=0;W.GL=.3;kug(.6,3.6,0,1.7,5.6,3.7,DR2,{n:12,m:7,e:.8})});
   for(const s of S2){an(0,2);kug(-4.4,25.4,s*3.7,1.1,1.5,.9,li2,{n:9,m:5});an(0,.3);rohr([[-5.4,23.4,s*3],[-6.2,26,s*4],[-5.6,28.4,s*3.6]],[1,1.1,.3],DR2,6);an(0,.6);rohr([[-3.6,21,s*4],[-6.4,17,s*6.4],[-7.4,11.4,s*7.4]],[1.7,1.3,.06],HN,8);rohr([[-1,20.6,s*5],[-1.6,18,s*7.4],[-1,15,s*8.4]],[1.1,.8,.05],HN,6);for(let i=0;i<3;i++){zacke([-1.8,27.4+i*2.4,s*3.4],[-.6,27.6+i*2.4,s*3.5],[.6,27.6+i*2.4,s*3.4],.7,HN);zacke([4.2,26.6+i*2,s*3],[3.2,26.8+i*2,s*3],[2,26.8+i*2,s*2.9],.6,HN)}an(0,2);kug(-6,33.6,s*1.5,.5,.6,.6,li,{n:6,m:3})}
   an(0,2);kug(.6,25,0,2.6,3.2,3.4,li,{n:12,m:7});kug(1,27.6,0,1.6,2.2,2,li2,{n:10,m:6})}};
 // ---------- K3: KRONENKANONE. Eine riesige umgestuerzte Koenigskrone als Lafette: die Kronenbuegel klappen auf, ein Kristall in goldenen Klauen schiesst
 const SA='#7a2f9c',k3={fuss(){an(0);dreh([[3.4,8.4,9.6],[7,9,10.2],[9.6,7.6,8.8],[11,4.4,5.2]],{c:SA,n:20});an(0,1);dreh([[0,9.6,10.8],[1.4,10,11.2],[4,9.4,10.6],[5.2,9.8,11],[6,9.7,10.9]],{c:GOLD,n:24});
   an(0);for(let i=0;i<16;i++){const a=i/16*TAU;kug(cos(a)*10,.9,sin(a)*11.2,1.7,1.3,1.7,i%2?'#f6f2ee':'#e4dcd6',{n:7,m:4})}for(let i=0;i<8;i++){const a=i/8*TAU;an(0,2);kug(cos(a)*9.7,3.2,sin(a)*10.9,.7,1.1,1.1,i%2?ton('#58d8c8',1.2):li,{n:8,m:4})}
   for(let i=0;i<8;i++){const a=(i+.5)/8*TAU,h=Math.abs(cos(a))>.8?5:6.4;an(0,1);rohr([[cos(a)*9.6,5.4,sin(a)*10.8],[cos(a)*10.8,5.4+h*.6,sin(a)*12],[cos(a)*11.2,5.4+h,sin(a)*12.4]],[1.7,1.3,.1],GOLD,7);kug(cos(a)*11.3,6.2+h,sin(a)*12.5,1,1,1,'#fbf6ea',{n:8,m:5})}},
  fluegel(s){an(0,1);// zwei Buegel je Seite, mit Perlen besetzt, oben ein halbes Kreuzblatt
   for(const[x,k]of[[4.6,.82],[-4.6,1]]){const P=t=>{const a=t*1.5;return[x*(1-t*.86),10.4+sin(a)*21.6*k,s*(9*cos(a*.96)+1.6)]};const L=[0,.2,.4,.6,.8,1].map(P);an(0,1);rohr(L,[1.8,1.7,1.5,1.35,1.2,1],GOLD,9);an(0,.6);for(let i=1;i<6;i++){const p=P(i/6);kug(p[0]+(x>0?1.2:-1.2),p[1]+.4,p[2]+s*.9,.85,.85,.85,'#fbf6ea',{n:8,m:5})}}
   an(0);kug(-3,17,s*4.4,1.4,9,3.8,SA,{n:12,m:7,e:.7});an(0,1);kug(-.2,33,s*2.6,1.7,1.7,1.7,GOLD,{n:10,m:6});rohr([[-.2,33.6,s*2.6],[-.2,37.4,s*3.6]],[1,1.5],GOLD,6);rohr([[-.2,35.8,s*3],[-.2,36.6,s*6.4]],[.9,1.4],GOLD,6);an(0,2);kug(.9,33,s*2.6,.8,.9,.9,li,{n:8,m:5})},
  rohr(){an(0,1);kug(0,0,0,4.8,4.8,4.8,GOLD,{n:14,m:8});an(0,.3);dreh([[2,3.8],[8,3.3],[16,3.2],[19,4]],{c:OB,n:18});an(0,1);for(const[y,r]of[[5,4.1],[12,3.8]])reif(y,r,1.2,GOLD);dreh([[17.6,4.2],[19.4,5.6],[21,5]],{c:GOLD,n:18});if(fein())rohr([0,1,2,3,4,5,6,7,8].map(i=>[cos(i*1.1)*3.6,5.6+i*1.45,sin(i*1.1)*3.6]),.45,GOLD,5);
   // Kristall: lang, sechseckig, leuchtet; Splitter daneben
   an(0,2);dreh([[18.8,2.6],[23,4.4],[27.6,3.8],[34.6,.05]],{c:ton('#a860ff',1.35),n:5,sh:[.8,1.3]});dreh([[20,1.6,1.6,.4],[24,2.6,2.6,.8],[32,.05,.05,.4]],{c:li2,n:5});
   for(let i=0;i<4;i++){const a=i/4*TAU+.785;an(0,1);rohr([[cos(a)*4.6,20,sin(a)*4.6],[cos(a)*7.6,23.4,sin(a)*7.6],[cos(a)*7,28,sin(a)*7],[cos(a)*4.2,30.6,sin(a)*4.2]],[1.5,1.35,1,.06],GOLD,8);an(0,2);dreh([[24.6,.05,.05,cos(a+.785)*7.4,sin(a+.785)*7.4],[26.6,.9,.9,cos(a+.785)*7.4,sin(a+.785)*7.4],[29.6,.05,.05,cos(a+.785)*7.4,sin(a+.785)*7.4]],{c:li2,n:5})}}};
 const KAN={1:k1,2:k2,3:k3};

 // ---------------------------------------------------------- WAHL
 const NAME={7:['VORHER','WALKUERE','STERNENSERAPH','DIE GEFALLENE','SONNENGOETTIN','STURMGOETTIN','GLASENGEL','HIMMELSZENTAURIN','RADENGEL','KATHEDRALE','SECHSARMIGE'],14:['VORHER','DER SCHATTEN','DER GROSSE HASE','DIE NACHT'],15:['VORHER','PANDAREITERIN','KRIEGSPANDA','BERGGEIST'],k:['VORHER','OBSIDIANTHRON','DRACHENMAUL','KRONENKANONE']};
 const STD={7:1,14:1,15:1,k:1},KEY='davud_modell',WAHL={};
 const ALT={7:FIG[7],14:FIG[14],15:FIG[15],bau:Object.assign({},BAU)},BILD={7:{1:sera1,2:sera2,3:sera3,4:sera4,5:sera5,6:sera6,7:sera7,8:sera8,9:sera9,10:sera10},14:{1:figNell(1),2:figNell(2),3:figNell(3)},15:{1:tova1,2:tova2,3:tova3}};
 const SPN={1:1,2:.88,3:.86};
 // Eigene Masse, Haltung und Knochen je Modell (RIG7)
 const D7=Object.assign({},D[7]),R7=()=>RIG7[WAHL[7]];{const z0=D7.zusatz,b0=W.BEW[7];D[7].zusatz=x=>{z0(x);const r=R7();if(r)r.zusatz(x)};D7.zusatz=D[7].zusatz;W.BEW[7]=(art,p,S,w)=>{const Z=b0(art,p,S,w),r=R7();return r&&Z?r.bew(Z.slice(),art,S,w,p):Z}}
 function setze(w,n,merken=true){n=+n>=0&&NAME[w][+n]?+n:STD[w];WAHL[w]=n;if(+w===7)Object.assign(D[7],D7,(RIG7[n]||{}).mass);
  if(w==='k'){for(const[k,f]of[['thronFuss','fuss'],['thronFluegel','fluegel'],['thronRohr','rohr']])BAU[k]=n?(...a)=>{mischen();SP=1;return KAN[n][f](...a)}:ALT.bau[k]}
  else{FIG[w]=n?C=>{mischen();SP=1;W.K=0;W.GL=0;BILD[w][n](C)}:ALT[w];if(+w===14){BAU.monster=n?()=>{mischen();SP=1;an(0);NELL[n].geist(0)}:ALT.bau.monster;BAU.arm=n?()=>{mischen();SP=1;return hangArm(NELL[n].arm)}:ALT.bau.arm}}
  if(merken)try{const o=JSON.parse(localStorage.getItem(KEY)||'{}')||{};o[w]=n;localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
  return NAME[w][n]}
 {let L={};try{L=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}const U=new URLSearchParams(location.search);for(const w in STD){const u=U.get('m'+w);setze(w,u??L[w]??STD[w],u!==null)}}
 return{setze,NAME,WAHL,STD}})();
