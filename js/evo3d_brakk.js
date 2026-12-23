// Fallen Thrones - ENTWICKLUNGEN BRAKK (1): sechs Figuren, Bewegungen und Effekte. NUR BILD. Anmelden: EVO3.neu(1,...)
// =====================================================================================
// 1A NACHBEBEN Grubenlampe, Bohrhammer | 1B WEITES BEBEN Trommelhammer, Klangring | 2A ERDSPALTE Lavarisse, Kristalle | 2B TITAN Marmorplatten, Saeulenhammer
// 3A VULKANKOENIG Vulkan auf der Felsschulter, Obsidiankrone | 3B BERGRIESE Schneegipfel auf den Schultern, Berghammer. Regeln: evo_brakk.js
// Jede Form ist die GRUNDFIGUR (grund) mit groesserer Waffe und Anbauten. Von hinten bleiben Glatze, Brillenband und Schultern frei
// Knochen: ZUS bis ZUS+3 Ketten, ZUS+4 und ZUS+5 Bart (alt, y zeigt nach unten) | 3A Rauch CAP bis CAP+2, Lavatropfen CAP+4 bis CAP+7 | 3B Wolken CAP bis CAP+2, Voegel ZUS+6 und ZUS+7
// =====================================================================================
(()=>{
 if(typeof EVO3==='undefined'||typeof NEULOOK==='undefined'||!NEULOOK||!NEULOOK.BK.faust||typeof BWG==='undefined'||!BWG)return;
 const B=NEULOOK.BK,{W,TAU,S2,cos,sin,an,ton,fein,ARM,BEIN,dreh,zacke,blatt,reif,kreis,XV,lohe}=B,{HIP,CH,HD,WPN,ZUS,CAP,TAB,Q,OFS:O,orte,rot,nrm,quer,crs,add,ap,mi}=W,{P,bahn,huegel,wipp,leben,tritt,fuesse}=BWG;

 // ---------------------------------------------------------- BAUTEILE
 // NIEDRIG: Kugeln unter KL fallen weg, Rohre unter RL werden dreieckig
 let KL=0,RL=0;const kug=(x,y,z,a,b,c,f,o)=>{if(fein()||Math.max(a,b,c)>=KL)B.kug(x,y,z,a,b,c,f,o)},rohr=(L,R,c,n)=>B.rohr(L,R,c,!fein()&&(Array.isArray(R)?Math.max(...R):R)<RL?3:n);
 const SF=[.72,1.22],fels=(b,x,y,z,a,h,c,f,n=7,m=5,e=.8)=>{if(!fein()&&Math.max(a,h,c)<KL*1.3)return;an(b);kug(x,y,z,a,h,c,f,{n:n/B.SP,m:fein()?Math.min(m,n>7?5:4)/B.SP:4,e,sh:SF})};
 const kri=(b,p,d,l,r,c,gl=1)=>{const Y=nrm(d),X=quer([.3,.1,1],Y);orte(p,[X,Y,crs(X,Y)],()=>{an(b,gl);dreh(fein()?[[-1,r*.7],[l*.2,r],[l*.72,r*.82],[l,.05]]:[[-1,r*.8],[l*.6,r],[l,.05]],{c,n:fein()?5:4,auf:1,sh:[.72,1.3]})})};
 const ader=(b,L,r,c)=>{if(!fein()&&r<.65)return;an(b,2);rohr(L,L.map((_,i)=>i&&i<L.length-1?r:.06),c,fein()?4:3)};
 const feder=(b,x,z,y0,y1,r,d,n,c)=>{const L=[],k=n*(fein()?7:5);for(let i=0;i<=k;i++){const a=i/k*n*TAU;L.push([x+cos(a)*r,y0+(y1-y0)*i/k,z+sin(a)*r])}an(b,1);rohr(L,d,c,4)};
 const niet=(b,L,c,r=.6)=>{an(b,1);for(const[x,y,z]of L)kug(x,y,z,r,r,r,c,{n:5,m:3})};
 const kiefer=(b,p,d,h,c,c2,n=3,st='#5a3a24')=>{const Y=nrm(d),X=quer([.3,.1,1],Y);orte(p,[X,Y,crs(X,Y)],()=>{an(b);dreh([[-1,h*.06],[h*.3,h*.05]],{c:st,n:5});if(!fein())n=Math.min(n,2);for(let i=0;i<n;i++){const u=i/n,r=h*(.3-.18*u),y=h*(.16+.62*u);dreh([[y,r],[y+h*(.42-.1*u)*(n<3?1.15:1),.05]],{c:i%2?c2:c,n:fein()?6/B.SP:5,sh:[.7,1.2]})}})};

 // =====================================================================================
 // GRUNDFIGUR: Masse und Farben wie FIG[1] in helden3d_a.js. Jede Form ist dieser Brakk, darunter je Form nur Waffe und Anbauten
 // o: eis = Farbe der Eisenteile, gurt = Farbe der Ringe und Naegel, glut = Leuchten in Fels und Schnalle, perle/spitze = Bartringe und Bartenden (spitzeG Leuchten), kette = [Farbe,Leuchten], dorn = false ohne Stacheln, fels = Farbe der Felsschulter
 // =====================================================================================
 const FA=(C,o={})=>{const fels=Q.mixh('#77716a',C.col,.35);return{eis:o.eis||Q.mixh(C.col,'#9aa0a8',.42),hell:o.gurt||Q.sd('#8f949c',.16),dun:'#3b3d44',haut:Q.mixh(C.skin||'#b88a6a','#d8925a',.3),led:'#5c3a22',led2:'#3c2616',fels:o.fels||fels,fels2:Q.sd('#77716a',.2),g0:o.glut||W.farb(Q.col(C.wg||C.acc),1.25),kup:o.kup||C.acc,bart:'#2b1d1a',bart2:'#4a322a',gold:'#d99a3a'}};
 function* grund(C,o={}){const{eis,hell,dun,haut,led,led2,fels:fe,fels2:fe2,g0,kup,bart,bart2,gold}=FA(C,o);
  an(HIP);dreh([[-4.4,5.6,7.4],[-1,7,8.8],[3,7.4,9.2]],{c:led2,e:.9,n:12});dreh([[-.6,7.4,9.3],[2.6,7.7,9.5]],{c:led,e:.9,n:12,auf:1});an(HIP,1);kug(7.4,1,0,1.3,2.5,2.9,hell,{e:.6,n:8,m:4});an(HIP,2);kug(8.2,1,0,.8,1.2,1.4,g0,{n:6,m:4});
  for(const[b,y0,y1,q]of[[TAB,.4,-6,3.4],[TAB+1,.2,-3.6,2.7]]){an(b);kug(0,(y0+y1)/2,0,.8,(y0-y1)/2+.6,q,led,{e:.5,n:7,m:4})}
  an(CH);dreh([[-1.6,6.6,8.6],[2,7.8,9.6],[6,8.6,11],[9,7.8,10.6],[11.4,5,7]],{c:haut,n:14,e:.92});dreh([[-.6,7.4,9.4],[1.2,8,9.9]],{c:led,n:12,auf:1,e:.92});
  an(CH,.7);dreh([[1.4,8.5,10.2],[5,9.3,11.3],[8.8,8.6,10.8],[9.8,7.6,9.6]],{c:eis,n:9,a0:-.95,a1:.95,e:.9});niet(CH,[-.75,-.25,.25,.75].flatMap(a=>[[cos(a)*8.9,2.6,sin(a)*10.8],[cos(a)*8.9,8.2,sin(a)*11.2]]),hell,.7);an(CH,2);kug(9.5,5.6,0,.7,2,2,g0,{n:8,m:4});
  for(const[x,y,z,r,c]of[[-6.4,8.4,-3,4.4,fe],[-7,5,2.6,3.7,fe2],[-6,10.4,3,3.1,fe]])fels(CH,x,y,z,r,r*.85,r,c,6,4);yield;
  for(const[a,f,h,s]of ARM){an(a);dreh([[-1.4,3.6],[2.4,4.9],[6,4.4],[8.4,3.4]],{c:haut,n:9});
   if(s>0){an(a,.9);kug(.2,-.6,0,5.9,4.9,5.9,eis,{n:11,m:6});an(a,1);dreh([[.9,5.9,5.9],[2.3,6,6]],{c:kup,n:11,auf:1});if(o.dorn!==false)kri(a,[-.4,-4.6,1.6],[-.3,-1,.5],5,1.5,hell,1)}
   else{fels(a,0,-1.2,0,7.6,6.4,7.4,fe,7,5,.85);fels(a,1.8,-5,-2.4,4,3.4,3.8,fe2,6,4,.85);fels(a,-3.4,-3.8,3,3.4,3,3.2,fe,6,4);an(a,2);for(const[q,t]of[[[6.4,-3.4,-3.6],[7.4,.6,-1]],[[7.4,.6,-1],[5.6,3.2,2.6]],[[2,-6.4,4.4],[5,-3.2,5.2]]])rohr([q,t],[.6,.45],g0,4);if(o.dorn!==false)for(const[x,z]of[[-4,-3],[0,-5.6],[3.4,1]])kri(a,[x,-5,z],[x*.12,-1,z*.12],4.4,1,hell,1)}
   an(f);dreh([[-.8,3.5],[2.6,4.7],[6.4,4],[8,3.4]],{c:haut,n:9});an(f,1);dreh([[4.6,4.9],[5.4,5.3],[8.2,5.1],[8.8,4.5]],{c:dun,n:9});dreh([[6,5.5],[7.4,5.5]],{c:hell,n:9,auf:1});an(h);kug(0,0,0,4.9,4.5,4.7,haut,{n:9,m:5,e:.75})}
  // gesprengte Ketten
  for(let b=0;b<4;b++){const q=b%2,L=[],n=fein()?6:5;for(let i=0;i<=n;i++){const t=i/n*TAU;L.push([q?0:cos(t)*1.5,1.9+sin(t)*2.3,q?cos(t)*1.5:0])}an(ZUS+b,o.kette?o.kette[1]:1);B.rohr(L,.62,o.kette?o.kette[0]:q?hell:'#6c7078',fein()?4:3)}yield;
  for(const[t,s,f]of BEIN){an(t);dreh([[-1.6,5],[2,5.3],[6,4.4]],{c:C.leg,n:9});an(s,.9);kug(1.4,.2,0,3.8,3.2,4,eis,{n:8,m:4});an(s);dreh([[.4,4.1],[3,4.5],[6,3.9]],{c:led,n:9});an(s,.8);dreh([[1.6,4.9],[5.4,4.6]],{c:eis,n:7,a0:-1.1,a1:1.1});an(f);dreh([[-2.4,6.3,4.1,2.4],[-1.4,6.5,4.35,2.4],[.5,4.9,3.8,1.2],[2.2,3.6,3.5,0]],{c:led2,n:10,e:.82});dreh([[-2.5,6.5,4.35,2.4],[-1.7,6.6,4.5,2.4]],{c:dun,n:10,e:.82})}yield;
  // Kopf: Glatze, Narbe, schwere Brauen, Ohrringe, Schutzbrille auf der Stirn, geflochtener Bart
  const E={x:.2,y:5.6,z:0,rx:6.1,ry:6.2,rz:6},tief=ton(haut,.72);an(HD);W.kopf(E,haut,{kinn:[2.4,3.6],nase:1.35,wange:ton(haut,.66)});kug(6.5,4.3,.4,1.5,1.2,1.7,ton(haut,.9),{n:7,m:4});dreh([[10.2,4.9,4.7],[11.4,2.8,2.8],[12,.4,.4]],{c:ton(haut,1.12),n:11});
  for(const s of S2){an(HD);kug(-.6,5.4,s*6.1,1.2,2,.8,haut,{n:7,m:4});if(fein()){an(HD,1);rohr([0,1,2,3,4].map(i=>[-.4+cos(i*1.4)*1.2,3+sin(i*1.4)*1.2,s*6.6]),.35,gold,4)}an(HD);W.blick(E,s,{z:2.6,y:6,w:1.2,h:.72,iris:W.farb(Q.col('#ffc04a'),1.2),schraeg:.3,lid:'#6a3820',hoehle:tief})}
  an(HD);kug(5.1,8.1,0,1.6,1.05,4.6,ton(haut,.9),{n:9,m:4,e:.8});for(const s of S2)W.brau(s,()=>rohr([[6.7,7.9,s*.9],[6.3,8.6,s*2.8],[4.8,8,s*4.8]],[.8,.95,.2],bart,5));
  if(fein()){const na=ton(haut,1.5);W.band(E,[[-4.4,10.4],[-3.6,7.8],[-3.2,4.4]],[[-3.7,10.4],[-2.9,7.8],[-2.6,4.4]],.7,na);for(const y of[9.6,7,5.4])W.band(E,[[-4.6,y+.4],[-2.4,y]],[[-4.6,y],[-2.4,y-.4]],.75,na)}
  an(HD);dreh([[8.8,6,5.9],[10,5.6,5.5]],{c:led2,n:13,auf:1});for(const s of S2)orte([5,9.9,s*2.3],XV,()=>{an(HD,1);dreh([[-.6,2,2],[1.5,2,2]],{c:gold,n:9});dreh([[1.4,1.5,1.5],[1.8,1.2,1.2]],{c:'#7fd0ff',n:8})});
  an(HD);dreh([[-1.6,3,4.4,3.4],[.4,4.9,5.9,1.6],[2.6,5.6,6.2,.8],[4,5.4,6,.4]],{c:bart,n:10,a0:-1.5,a1:1.5,auf:1});kug(5.2,1.2,0,2.6,2.2,4.5,bart,{n:9,m:4});for(const s of S2)rohr([[6.9,3.2,s*.4],[6.8,2.6,s*2.4],[5.6,.6,s*4.6],[5.8,-1.8,s*5.2]],[1.2,1.35,1.1,.2],bart2,5);
  for(const[z,l]of[[-3.1,0],[0,1],[3.1,0]]){an(ZUS+4);kug(0,.2,z,1.9,1.6,1.9,bart2,{n:7,m:4});kug(0,2.8,z*1.04,1.8,1.6,1.8,bart,{n:7,m:4});an(ZUS+5);if(l){kug(0,.8,0,1.7,1.5,1.7,bart2,{n:7,m:4});kug(0,3,0,1.5,1.4,1.5,bart,{n:7,m:4})}else kug(0,.7,z*1.06,1.6,1.4,1.6,bart2,{n:7,m:4});const y=l?4:1.7;an(ZUS+5,1);dreh([[y,1.7,1.7,0,z*1.08],[y+1.3,1.7,1.7,0,z*1.08]],{c:o.perle||gold,n:7});an(ZUS+5,o.spitzeG||0);dreh([[y+1.2,1.3,1.3,0,z*1.08],[y+(o.spitze?5.4:4),.1,.1,0,z*1.08]],{c:o.spitze||bart,n:5})}yield}
 // liegender Ring um die y-Achse
 const rund0=(y,r,d,c,n=16,m=4)=>{const L=[],k=fein()?n:Math.ceil(n*.6);for(let i=0;i<=k;i++){const a=i/k*TAU;L.push([cos(a)*r,y,sin(a)*r])}B.rohr(L,d,c,m)};
 // Sein Steinhammer, g mal so gross. o: st Stein, ka Endplatten, ba Mittelband, li Runen, gr Griffringe
 function hammer(C,g=1,o={}){const F=FA(C,o),y=25.4+(g-1)*7,st=o.st||'#86817a';an(WPN);dreh([[-13.4,1.6],[y-6,1.75]],{c:F.led,n:7});for(const q of[-11,-8.4,-1.6,1])dreh([[q,2.15],[q+1.2,2.15]],{c:o.gr||F.led2,n:7});an(WPN,1);kug(0,-14.4,0,2.4,2,2.4,F.hell,{n:8,m:4});an(WPN,.1);kug(0,y,0,9.6*g,7.2*g,6.8*g,st,{e:.34,n:12,m:6});
  if(o.platte!==false){an(WPN,.3);for(const s of o.platte||S2)orte([s*7.2*g,y,0],XV,()=>dreh([[-1.7*g,7.9*g,7.5*g],[1.7*g,7.9*g,7.5*g]],{c:o.ka||'#5a5e68',n:12,e:.4}))}an(WPN,o.bg??.6);orte([0,y,0],XV,()=>dreh([[-1.5*g,7.6*g,7.2*g],[1.5*g,7.6*g,7.2*g]],{c:o.ba||F.kup,n:12,e:.4,auf:1}));
  if(o.spitz!==false){an(WPN,1);dreh([[y+7*g,2.6*g],[y+8.2*g,2.2*g],[y+12.2*g,.1]],{c:F.hell,n:6})}an(WPN,2);if(o.runen!==false)for(const s of S2)for(const x of[-3.9,3.9])B.rohr([[x-1.2,-2.8,7],[x+.7,-.4,7.2],[x-.7,.6,7.2],[x+1.2,3.2,7]].map(p=>[p[0]*g,y+p[1]*g,p[2]*s*g]),.62*g,o.li||F.g0,fein()?4:3);return y}

 // =====================================================================================
 // 1A NACHBEBEN: Grubenlampe an der Stirn, Bohrhammer (vorn Schlagplatte auf Federn, hinten Bohrer), Federn an den Handgelenken
 // =====================================================================================
 function* f1a(C){B.SP=.86;const li=ton('#ffe27a',1.35),ku='#dd7a36',me='#f0b84a',ei='#9aa4b2';yield*grund(C);
  // Lampe auf einem Kupferband ueber die Glatze
  an(HD,1);rohr([[5.6,10.6,0],[3.4,12.3,0],[-1,12.6,0],[-4.6,10.6,0],[-6,8.6,0]],[1,.9,.9,.9,.7],ku,5);orte([5.2,13.4,0],XV,()=>{an(HD,1);dreh([[-2.4,1.6],[-1.4,2.8],[1.4,3.4],[2,3.4]],{c:me,n:11});an(HD,2);dreh([[2,2.8],[2.6,.1]],{c:li,n:11})});
  for(const[,f]of ARM){feder(f,0,0,.6,4.6,5.2,.7,2.5,me)}yield;
  const g=1.12,y=hammer(C,g,{platte:[],spitz:false,li});
  orte([8*g,y,0],[[0,1,0],[1,0,0],[0,0,1]],()=>{an(WPN,1);dreh([[-1.4,8.4,8],[1,8.4,8]],{c:ku,n:12,e:.4});feder(WPN,0,0,1,7,5.6,1.15,3,me);an(WPN);dreh([[0,2.8],[7,2.8]],{c:'#5a626e',n:7});an(WPN,.4);dreh([[6.8,9.4,9],[8,10,9.6],[11,9.6,9.2]],{c:'#5a5e68',n:12,e:.4});an(WPN,1);dreh([[8.4,10.4,10],[9.8,10.4,10]],{c:ku,n:12,e:.4,auf:1})});
  orte([-8*g,y,0],[[0,-1,0],[-1,0,0],[0,0,1]],()=>{an(WPN,1);dreh([[-1.6,8.4,8],[1.4,8.4,8]],{c:ku,n:12,e:.4});dreh([[1.4,6.2],[3,6.6],[17,.05]],{c:ei,n:9});const L=[],n=fein()?16:11;for(let i=0;i<=n;i++){const a=i/n*TAU*2.4,q=2.4+i/n*13,r=6.9*(1-(q-2.6)/14.6);L.push([cos(a)*r,q,sin(a)*r])}an(WPN,1);B.rohr(L,L.map((_,i)=>i<n?1:.1),'#e6ecf4',4)})}

 // =====================================================================================
 // 1B WEITES BEBEN: Trommelhammer, unten am Ruecken ein offener Klangring mit kleinem Gong, tuerkise Baender
 // =====================================================================================
 function* f1b(C){B.SP=.86;const tk='#2fb8a8',tk2='#1b7a78',go='#e8b23c',cr='#f0e4c4',li=ton('#8effe0',1.3),F=FA(C);yield*grund(C,{perle:tk});
  orte([-11.6,1.4,0],[[0,1,0],[-1,0,0],[0,0,1]],()=>{an(CH,1);rund0(0,10.4,1.4,tk,20,5);an(CH,2);rund0(1.2,10.4,.55,li,20,3);an(CH,1);dreh([[-.8,5],[.6,5.4],[1,3],[2.2,2],[2.6,.1]],{c:go,n:13});for(let i=0;i<4;i++){const a=i*1.571+.785;rohr([[cos(a)*4.6,0,sin(a)*4.6],[cos(a)*10,0,sin(a)*10]],.6,go,4);an(CH,2);kug(cos(a)*10.4,1,sin(a)*10.4,1.5,1.3,1.5,li,{n:6,m:4});an(CH,1)}});an(CH);for(const s of S2)rohr([[-10.6,10,s*7.6],[-8.6,11.4,s*7],[-3,11.8,s*6]],[.8,1,.8],F.led,5);
  for(const[a,f,,s]of ARM){an(f);dreh([[.6,4.6],[3.8,5]],{c:tk,n:10,auf:1});an(f,1);reif(2.2,5.1,.8,go);if(s>0){an(a,1);dreh([[-1.4,6.2,6.2],[.2,6.3,6.3]],{c:tk,n:11,auf:1})}}yield;
  // Trommel liegt quer am Stiel: Fass, Felle, Schnuere
  const y=27;an(WPN);dreh([[-13.4,1.6],[19,1.75]],{c:F.led,n:7});for(const q of[-11,-8.4,-1.6,1])dreh([[q,2.15],[q+1.2,2.15]],{c:tk2,n:7});an(WPN,1);kug(0,-14.4,0,2.4,2,2.4,go,{n:8,m:4});dreh([[13,2.6],[17,4.4]],{c:go,n:9});
  orte([0,y,0],XV,()=>{const n=fein()?14:10;an(WPN);dreh([[-11.4,8.6],[-6,10],[0,10.5],[6,10],[11.4,8.6]],{c:'#8a5230',n,sh:[.8,1.12]});an(WPN,.6);dreh([[-1.4,11],[1.4,11]],{c:'#5a5e68',n,auf:1});for(const s of S2){an(WPN,1);dreh(s>0?[[8.8,9.9],[11.8,9.4]]:[[-11.8,9.4],[-8.8,9.9]],{c:tk,n,auf:1});an(WPN);dreh(s>0?[[11.4,9],[12.4,8],[12.7,.1]]:[[-12.7,.1],[-12.4,8],[-11.4,9]],{c:cr,n});an(WPN,2);rund0(s*12.8,5,.7,li,14,3);const L=[];for(let i=0;i<=n;i++){const a=i/n*TAU,q=i%2;L.push([cos(a)*(q?10.9:10.4),s*(q?2:8.6),sin(a)*(q?10.9:10.4)])}an(WPN);B.rohr(L,.45,cr,3)}})}

 // =====================================================================================
 // 2A ERDSPALTE: Lavarisse in Panzer, Felsschulter und Hammer, linker Arm bis zur Hand im Fels, Lavakristalle links und rechts am Ruecken (Mitte frei)
 // =====================================================================================
 const LV=()=>[ton('#ff4a10',1.25),ton('#ff9424',1.35),ton('#ffe486',1.4)];
 // Risse auf dem Hammerkopf, g Groesse, y Mitte
 const hrisse=(y,g,c,d,r=.9)=>{for(const s of S2){const z=7.5*g*s;for(const[L,q]of[[[[-9,2,.93],[-5,-1,1],[-2,3,1],[2,-2,1],[5,2,1],[9,-1,.93]],c],[[[-2,3,1],[-1,5.6,.9],[-3,7.2,.6]],d],[[[2,-2,1],[1,-5.4,.9],[3,-7,.6]],d]]){an(WPN,2);B.rohr(L.map(p=>[p[0]*g,y+p[1]*g,z*p[2]]),L.map((_,i)=>(i&&i<L.length-1?r:.1)*g),q,fein()?4:3)}}};
 function* f2a(C){B.SP=.8;const[l1,l2,l3]=LV(),F=FA(C),ob='#4a3f46';yield*grund(C,{glut:l2,kette:[l1,2],spitze:l2,spitzeG:2});
  for(const L of[[[9.4,9.4,-3],[9.9,7.6,-1.4],[10.2,5.6,0],[9.8,3.6,1.6],[9,1.6,1]],[[10,7.4,-1.4],[9.4,8,3],[8,9,6.4]],[[9.8,3.6,1.6],[8.8,3,-4.6],[7.6,4.4,-7.6]],[[9.4,4.6,3],[8,4,7.4]]])ader(CH,L,.75,l2);
  // Schulterplatte rechts gluht in den Fugen, Kristalle auf beiden Seiten nach aussen
  {const a=ARM[0][0];for(const q of[0,2.1,4.2])ader(a,[[cos(q)*2,-5.4,sin(q)*2],[cos(q+.3)*4.8,-3.6,sin(q+.3)*4.8],[cos(q)*6.1,-.8,sin(q)*6.1],[cos(q+.3)*6,1.2,sin(q+.3)*6]],.6,l2)}
  for(const s of S2){fels(CH,-7.4,5.4,s*6.6,4.4,4.6,4.2,ob,6,4);for(const[x,y,z,d,l,r,c]of[[-8,8,7.4,[-.7,1,.62],15,2.7,l2],[-9,5.4,8.4,[-.8,.55,.85],12.5,2.4,l1],[-9.6,3,5.6,[-1,.2,.5],10,2.2,l2],[-9,8,4.6,[-1,.62,.2],8.4,1.7,l3]])kri(CH,[x,y,s*z],[d[0],d[1],s*d[2]],l,r,c,2)}yield;
  // Fels waechst den linken Arm hinab
  {const[a,f,h,s]=ARM[1];fels(a,1,4.4,s*1.4,5.4,4,5.2,F.fels2,7,4);an(f,2);dreh([[.4,4.6],[8.6,5.6]],{c:l1,n:8});for(let i=0;i<5;i++){const w=i/5*TAU;fels(f,cos(w)*4.2,2.6,sin(w)*4.2,3,3,3,i%2?F.fels:ob,6,4);fels(f,cos(w+.6)*4.8,6.8,sin(w+.6)*4.8,3.3,2.9,3.3,i%2?F.fels2:F.fels,6,4)}for(let i=0;i<4;i++)fels(h,2.8,2.6,(i-1.5)*2.8,2.6,2.8,1.5,i%2?ob:F.fels2,6,4);kri(f,[-3,4,s*4.4],[-.6,-.7,s*.8],7,1.6,l2,2)}yield;
  const g=1.34,y=hammer(C,g,{glut:l2,spitz:false,runen:false,ba:l1,bg:2});hrisse(y,g,l2,l3);for(const s of S2){kri(WPN,[s*11,y+2,0],[s,.24,0],8,2.8,l2,2);kri(WPN,[s*10.6,y-4,3],[s,-.35,.35],5.6,2,l1,2);kri(WPN,[s*5,y+8.4,-1],[s*.4,1,-.1],6.4,2,s>0?l3:l1,2)}}

 // =====================================================================================
 // 2B TITAN: Marmorplatten mit Goldrand auf Schultern, Brust, Armen und Knien, Lorbeer um die Glatze, Hammerkopf aus einer liegenden Saeule
 // =====================================================================================
 function* f2b(C){B.SP=.78;const m='#f1ece2',m2='#d4ccbe',go='#e8b43a',go2='#b47a1c',l=ton('#ffd45a',1.35),ma=[.78,1.08],F=FA(C);yield*grund(C,{eis:m,gurt:go,glut:l,kette:[go,1],kup:go,dorn:false,fels:'#cfc7ba'});
  const gold=(b,L,r=.45)=>{if(!fein()&&r<.5)return;an(b,1);rohr(L,L.map((_,i)=>i&&i<L.length-1?r:.06),go,4)};
  an(CH,1);for(const y of[1.6,9.4])rohr([-1,-.5,0,.5,1].map(u=>[cos(u)*(y<5?9:8.9),y,sin(u)*(y<5?10.8:11)]),.75,go,4);for(const s of S2)gold(CH,[[9.6,7.4,s*2],[9.2,7,s*4.6],[8,8,s*7.4]],.5);
  // Schultern: drei Lagen Marmor, jede mit Goldrand, oben eine Sonne
  for(const[a,f,h,s]of ARM){for(let i=0;i<3;i++)orte([-.3*i,-3.4+i*2.9,s*(.9+i*.5)],rot(0,0,0),()=>{const r=8.8-i*.9;an(a);dreh(i?[[-1.6,r*.86,r*.84],[1.6,r,r*.97]]:[[-4,1.4,1.4],[-3.2,4.6,4.4],[-1,7.6,7.4],[1.6,r,r*.97]],{c:i%2?m2:m,n:11,auf:1,sh:ma});an(a,1);dreh([[1,r*1.03,r],[2.1,r*1.05,r*1.02]],{c:go,n:11,auf:1})});an(a,1);kug(-.2,-7.4,s*.9,1.9,1.4,1.9,go,{n:7,m:4});if(fein())for(let i=0;i<3;i++){const w=i*2.094+.5;gold(a,[[cos(w)*2.6,-6.8,s+sin(w)*2.6],[cos(w+.2)*5.6,-5.2,s+sin(w+.2)*5.6],[cos(w)*7.8,-3,s+sin(w)*7.6]],.5)}
   an(f);dreh([[.4,4.6],[1.2,5.3],[8.6,5.1]],{c:m,n:11,sh:ma});an(f,1);for(const y of[1.2,8.4])reif(y,5.3,1,go);dreh([[3.6,5.6],[5,5.6]],{c:go2,n:11,auf:1});an(f,2);kug(5,4.4,0,.9,1.4,1.4,l,{n:7,m:4})}yield;
  for(const[,s]of BEIN){an(s,1);dreh([[-1.8,3.4,3.6,1.6],[-1,4.3,4.5,1.6]],{c:go,n:10,auf:1})}
  // Lorbeer ueber dem Brillenband, offen auf der Glatze
  an(HD,1);for(const s of S2)for(let i=0;i<6;i++){const a=.62+i*.44,r=6;blatt([cos(a)*r,10.2+(i%2)*.5,s*sin(a)*r],[-sin(a)*.75+cos(a)*.42,.85,s*(cos(a)*.75+sin(a)*.42)],4.8,1.3,go,'#ffdc72')}yield;
  // Saeulenhammer
  const y=28;an(WPN);dreh([[-13.4,1.6],[22,1.9]],{c:F.led,n:8});an(WPN,1);kug(0,-14.6,0,2.7,2.5,2.7,go,{n:9,m:5});for(const q of[-11,-5,1,7,13])reif(q,2.3,1.3,go);dreh([[18,2.6],[21.6,5.2]],{c:go,n:10});
  orte([0,y,0],XV,()=>{const n=fein()?13:10;an(WPN);dreh([[-13,7],[-9,6.4],[9,6.4],[13,7]],{c:m,n,sh:ma});for(let i=0;i<9;i++){const a=i/9*TAU;if(fein()||i%2)rohr([[cos(a)*6.6,-10.6,sin(a)*6.6],[cos(a)*6.6,10.6,sin(a)*6.6]],.8,m2,4)}an(WPN,1);dreh([[-2.2,7.8],[2.2,7.8]],{c:go,n,auf:1});for(const s of S2){const q=L=>s>0?L:L.map(p=>[-p[0],p[1]]).reverse();an(WPN,1);dreh(q([[10.4,7.9],[11.8,7.9]]),{c:go,n,auf:1});an(WPN);dreh(q([[12,8],[13.6,10.2],[16.4,10.2],[16.6,.1]]),{c:m,n,e:.5,sh:ma});an(WPN,1);dreh(q([[14.2,10.6],[15.6,10.6]]),{c:go2,n,e:.5,auf:1});an(WPN,2);rund0(s*16.8,5.4,.75,l,14,3);an(WPN,1);dreh(q([[16.6,2.6],[17.3,1.8],[17.5,.1]]),{c:go,n:8})}});an(WPN,2);for(const s of S2)orte([0,y,s*7.8],XV,()=>kug(0,0,0,2,2,.8,l,{n:8,m:4}))}

 // =====================================================================================
 // 3A VULKANKOENIG: aus seiner Felsschulter waechst ein Vulkan, die Eisenschulter ist aufgeschmolzen, Obsidiankrone um die Glatze, Lava laeuft den Ruecken hinab, Glut im Bart, brennender Riesenhammer
 // =====================================================================================
 function* f3a(C){B.SP=.72;const[l1,l2,l3]=LV(),ba='#54484e',ba2='#3c3038',ob='#2c2144',F=FA(C);yield*grund(C,{glut:l2,kette:[l1,2],perle:l3,spitze:l1,spitzeG:2,dorn:false});
  // Vulkan ueber der linken Schulter (am Rumpf, bleibt aufrecht)
  {const X=-2.4,Z=-14.6;an(CH);dreh([[3,9.4,9.4,X,Z],[8.6,8.2,8.2,X,Z],[14,5.8,5.8,X,Z-.4],[18.4,4.5,4.5,X,Z-.8],[19.4,3.6,3.6,X,Z-.8]],{c:ba,n:9/B.SP,sh:SF});an(CH,2);kug(X,19.2,Z-.8,3.7,1.1,3.7,l3,{n:9,m:4});for(let i=0;i<5;i++){const a=i*1.257+.5,c=cos(a),d=sin(a),z=Z-.8,l=[1,.72,.9,.6,.84][i];rohr([[X+c*3.4,19.4,z+d*3.4],[X+c*5,18,z+d*5],[X+c*6.6,18-l*5,z+d*6.6],[X+c*8.6,18-l*10,z+d*8.6]],[1.5,2,1.7,.1],i%2?l1:l2,5)}for(const[x,z,q]of[[5,-6,4],[-8,-3,4.4],[-3,-8.4,4.2]])fels(CH,X+x,4.4,Z+z*.8,q,q*1.05,q,ba2,6,4);for(const[a,h,l]of[[2.2,5,8],[4.1,6,9],[5.6,4,7]])kri(CH,[X+cos(a)*7.4,h,Z+sin(a)*7.4],[cos(a),.75,sin(a)],l,2,ob,.9)}yield;
  // rechte Eisenschulter: oben aufgerissen
  {const a=ARM[0][0];an(a);dreh([[-8.6,3.6,3.6,-.2,.8],[-6.6,5,5,-.2,.6],[-2.6,7,7,0,.4]],{c:ba,n:8/B.SP,sh:[1.2,.75]});an(a,2);kug(-.2,-8.6,.8,3.1,.9,3.1,l3,{n:8,m:4});for(let i=0;i<4;i++){const w=i*1.571+.3;ader(a,[[cos(w)*3.2,-8.8,sin(w)*3.2+.8],[cos(w)*5.4,-6,sin(w)*5.4+.6],[cos(w+.3)*7.2,-2.8,sin(w+.3)*7.2],[cos(w)*6.4,.6,sin(w)*6.4]],.9,i%2?l1:l2)}for(const w of[.9,2.6,4.4])kri(a,[cos(w)*5,-5.4,sin(w)*5],[cos(w)*.7,-1,sin(w)*.7],6.4,1.6,ob,.9)}
  // Ruecken: Lavabach zwischen niedrigen Obsidianzacken
  an(CH,2);rohr([[-6.6,11.4,.6],[-11,8,-.6],[-11,3.4,1],[-10.4,-1,-.6],[-9.6,-5,.2]],[1.4,2.9,2.4,2.2,.3],l2,6);rohr([[-10,9.8,.2],[-13.3,7.4,-.5],[-12.9,3,.9],[-12,-.6,-.4]],[.6,1.5,1.2,.1],l3,5);for(const s of S2)for(const[y,z,l]of[[7,5.4,8],[2.6,6.4,7.4],[-1,4.4,6]])kri(CH,[-8,y,s*z],[-1,.35,s*.4],l,2.1,ob,.9);
  for(const L of[[[9.4,9.4,-3],[9.9,7.6,-1.4],[10.3,5.6,0],[9.8,3.6,1.6],[9,1.6,1]],[[10,7.4,-1.4],[9.4,8,3],[8,9,6.4]],[[9.8,3.6,1.6],[8.8,3,-4.6],[7.6,4.4,-7.6]]])ader(CH,L,1,l2);yield;
  // Krone aus Obsidian, dazwischen Glut; hinten niedriger, die Glatze bleibt zu sehen
  an(HD,.9);dreh([[9.8,6.2,6.1,-.2],[11.4,6.3,6.2,-.3]],{c:ob,n:11,auf:1});for(let i=0;i<9;i++){const a=i/9*TAU,v=Math.abs(Math.atan2(sin(a),cos(a))),l=v<.4?10:v<1.2?8:v<2?6.8:5;kri(HD,[-.3+cos(a)*5.9,10.4,sin(a)*5.8],[cos(a)*.45,1,sin(a)*.45],l,1.8,ob,1);if(v>.3){an(HD,2);const b=a+.35;rohr([[-.3+cos(b)*6,10.8,sin(b)*5.9],[-.3+cos(b)*7.2,10.8+l*.5,sin(b)*7.1]],[1,.05],i%2?l1:l2,4)}}
  // Glutstraehnen im Bart
  for(const z of[-4,-1.5,1.5,4]){an(HD,2);rohr([[6.6-Math.abs(z)*.3,2,z],[7.6-Math.abs(z)*.4,.2,z*1.05],[6.8-Math.abs(z)*.4,-1.8,z*1.05]],[.2,.75,.2],Math.abs(z)>3?l1:l2,4)}
  for(const[, ,f]of BEIN){an(f,2);dreh([[-2.7,6.9,4.8,2.4],[-2,6.8,4.7,2.4]],{c:l1,n:10,auf:1})}for(const[,f]of ARM)for(const w of[.4,2.5,4.6])ader(f,[[cos(w)*5.2,4.6,sin(w)*5.2],[cos(w+.3)*5.8,6.6,sin(w+.3)*5.8],[cos(w)*5.2,8.6,sin(w)*5.2]],.8,l2);yield;
  // Rauch und Lavatropfen (steigen in zusatz auf)
  for(let i=0;i<3;i++){an(CAP+i);kug(0,0,0,4.4,3.8,4.4,i%2?'#6a5a66':'#554853',{n:8,m:5});kug(2.4,1.4,1.8,2.8,2.6,2.8,'#7a6a74',{n:7,m:4})}for(let i=0;i<4;i++){an(CAP+4+i,2);kug(0,0,0,1.6,1.8,1.6,i%2?l2:l3,{n:6,m:4})}yield;
  // Lavahammer: sein Hammer, riesig, der Stein gerissen, oben schlagen Flammen heraus
  const g=1.44,y=hammer(C,g,{glut:l2,spitz:false,runen:false,st:'#6a5c60',ka:ba2,ba:l2,bg:2,gr:l1});hrisse(y,g,l2,l3,1);for(const s of S2){for(const[q,z]of[[5,-4],[-5,4]])kri(WPN,[s*9.6,y+q*1.7,z*1.7],[s,q*.05,z*.05],7.4,2.5,ob,.9);orte([s*9.4*g,y,0],[[0,1,0],[s,0,0],[0,0,1]],()=>{an(WPN,.4);dreh([[-.8,6],[1,5]],{c:ob,n:8,auf:1});an(WPN,2);dreh([[.3,5.2],[.7,.1]],{c:l1,n:8});kug(0,.7,0,2.8,.8,2.8,l3,{n:7,m:3});for(let i=0;i<4;i++){const a=i*1.571+.6;B.rohr([[cos(a)*5,.4,sin(a)*5],[cos(a+.25)*7.6,.1,sin(a+.25)*7.6],[cos(a)*10,-.8,sin(a)*9.6]],[.9,.8,.1],i%2?l1:l2,fein()?4:3)}})}for(const[x,z,h,r]of[[0,0,14,4.4],[6.4,2,10,3.2],[-6.4,-2,11,3.4],[2,-5,8,2.6]])lohe(WPN,[x,y+10.4,z],h,r,l1,l3,-x*.04,z*.04)}

 // =====================================================================================
 // 3B BERGRIESE: links ein Schneegipfel auf seiner Felsschulter, rechts ein kleinerer mit Kiefern, Wasserfall am Ruecken, Schnee im Bart, Berghammer mit Baum
 // =====================================================================================
 function* f3b(C){B.SP=.74;const st='#8a8f98',st2='#686c76',st3='#a8aeb8',sn=ton('#ffffff',1.12),sn2='#d6e6f6',gr='#6cae4a',gr2='#4a8438',ki='#2f7a4c',ki2='#1f5a3c',er='#6a4a34',er2='#4c3324',wa=ton('#58c8f4',1.2),wa2=ton('#e4fbff',1.25),li=ton('#8fe8ff',1.35),F=FA(C);yield*grund(C,{glut:li,perle:li,spitze:sn,dorn:false});
  // Gipfel am Rumpf: Fels, Grasfuss, Schneekappe mit Zapfen
  const gipfel=(X,Z,y0,r,h,n)=>{if(!fein())n=4;const zs=Math.sign(Z);an(CH);dreh([[y0,r,r,X,Z],[y0+h*.36,r*.8,r*.8,X,Z],[y0+h*.68,r*.45,r*.45,X-.3,Z+zs*.6],[y0+h,.1,.1,X-.4,Z+zs*1.2]],{c:st,n:8/B.SP,sh:SF});const a0=y0+h*.52,R=r*.66;dreh([[a0,R,R,X-.2,Z+zs*.3],[a0+h*.22,R*.56,R*.56,X-.3,Z+zs*.7],[y0+h*1.05,.05,.05,X-.4,Z+zs*1.2]],{c:sn,n:8/B.SP,auf:1,sh:[.88,1.06]});for(let i=0;i<n;i++){const a=i/n*TAU+.2,l=(i%3+1)*h*.07;zacke([X+cos(a)*R*.86,a0+1,Z+sin(a)*R*.86],[X+cos(a)*R*1.04,a0-l*.4,Z+sin(a)*R*1.04],[X+cos(a)*R*1.2,a0-l*1.5,Z+sin(a)*R*1.2],R*.3,i%2?sn2:sn,4)}};
  gipfel(-2.6,-14.4,4.4,9,20.4,7);fels(CH,3.6,7,-16,4,5,4,st3,6,4);fels(CH,-8.6,6,-13,4.4,5,4.6,st2,6,4);fels(CH,-3,4.6,-20.6,5,3.8,4,st2,6,4);for(const[x,y,z,h]of(fein()?[[4.6,10,-13.6,8.4],[-8.6,9.4,-17.4,8]]:[[-8.6,9.4,-17.4,8]]))kiefer(CH,[x,y,z],[x*.03,1,z*.012],h,ki,ki2,2);yield;
  gipfel(-2.6,14,4.4,7.6,14.6,6);an(CH);for(let i=0;i<4;i++){const a=i*1.571+.5;kug(-2.6+cos(a)*6,6.6,14+sin(a)*6,3.4,1.9,3.4,i%2?gr:gr2,{n:7,m:4,sh:[.7,1.2]})}kiefer(CH,[3.4,7.4,16],[.14,1,.16],10,ki,ki2,3);if(fein())kiefer(CH,[-8,7,12.4],[-.2,1,.1],8,ki2,ki,2);yield;
  // Wasserfall zwischen den Schulterblaettern, unten Gischt
  an(CH,2);rohr([[-7.6,11,0],[-11.4,8.6,.2],[-11.6,3,-.3],[-10.8,-2.4,0]],[1.4,2.5,2.4,2],wa,6);for(const z of[-1.1,1.1])rohr([[-9,10.8,z],[-13.2,7.6,z],[-13.2,3,z*1.2],[-12.2,-2,z]],[.3,.85,.8,.4],wa2,4);an(CH);for(let i=0;i<5;i++)kug(-11-(i%2)*1.2,-3+(i%3)*.5,(i-2)*1.9,1.9,1.5,1.9,i%2?'#ffffff':'#d8f4ff',{n:6,m:4});for(const s of S2){fels(CH,-9,7,s*5,3.6,4,3.2,st2,6,4);an(CH);kug(-9.4,10.2,s*5,3,1.4,2.8,gr,{n:7,m:4,sh:[.7,1.2]})}
  // Schnee auf Brauen und Bart, Eis an den Armschienen, Fels an den Knien
  an(HD);for(const s of S2)kug(5.9,9,s*2.9,1,.55,2,sn,{n:6,m:3});for(const z of[-3.6,0,3.6])kug(6.6-Math.abs(z)*.34,.4,z,1.3,1.1,1.6,sn,{n:6,m:4});for(const[,f,h,s]of ARM){for(const w of[.5,2.6,4.7])kri(f,[cos(w)*4.6,6.6,sin(w)*4.6],[cos(w),-.75,sin(w)],5.6,1.5,li,1.6);if(fein())for(let i=0;i<4;i++)fels(h,2.8,2.6,(i-1.5)*2.8,2.5,2.7,1.45,i%2?st:st3,6,4)}for(const[,s]of BEIN)fels(s,2,-.4,0,4.4,3.6,4.6,st,7,4);yield;
  // Wolken und Voegel (kreisen in zusatz)
  for(let i=0;i<3;i++){an(CAP+i);for(const[x,y,z,r]of fein()?[[0,0,0,2.6],[.3,-.3,3,2],[-.2,-.3,-3,2.1]]:[[0,0,1.4,2.6],[.3,-.3,-1.8,2.2]])kug(x,y,z,r*.8,r*.72,r,'#ffffff',{n:7,m:4,sh:[.82,1.06]})}for(const b of[ZUS+6,ZUS+7]){an(b);for(const s of S2)rohr([[.2,0,0],[0,1.1,s*2],[-.7,.4,s*3.8]],[.6,.45,.05],'#ffffff',4)}yield;
  // Berghammer: sein Hammer mit Eisenband, der Stein ist ein Berg mit Wurzeln, Wiese und Kiefer
  const g=1.36,y=hammer(C,g,{platte:false,runen:false,spitz:false,st,gr:er2});an(WPN);for(const s of S2){fels(WPN,s*10,y+.4,s*1,6.6,8.2,8,s>0?st3:st2,7,5);fels(WPN,s*5,y-5,-s*5,5,4.6,4.6,st2,6,4)}an(WPN,.4);for(const s of S2)orte([s*7,y,0],XV,()=>dreh([[-1.2,11.4,10.9],[1.2,11.4,10.9]],{c:'#5a5e68',n:11,e:.45,auf:1}));for(let i=0,n=fein()?5:3;i<n;i++){const a=i/n*TAU,l=5+(i%3)*2;an(WPN);rohr([[cos(a)*4.6,y-8,sin(a)*4.6],[cos(a)*5.4,y-12-l*.2,sin(a)*5.4],[cos(a+.5)*4,y-14-l,sin(a+.5)*4]],[1.7,1.1,.06],i%2?er:er2,5)}
  an(WPN);kug(0,y+9.4,0,12.6,2.8,9,gr,{n:10,m:5,sh:[.65,1.2]});for(let i=0,n=fein()?7:4;i<n;i++){const a=i/n*TAU+.2;zacke([cos(a)*10.6,y+9.4,sin(a)*7.4],[cos(a)*12.8,y+7.6,sin(a)*9.2],[cos(a)*13,y+4.8-(i%2)*2,sin(a)*9.8],2,i%2?gr2:gr,4)}for(const s of S2){an(WPN);kug(s*10,y+9.8,s*1.6,4.8,2.2,5,sn,{n:7,m:4})}kiefer(WPN,[0,y+10,0],[0,1,0],16,ki,ki2,4);if(fein())kiefer(WPN,[6,y+10,2.6],[.12,1,.1],8.4,ki2,ki,2);for(const s of S2)for(const[q,z,l]of[[3,-3,8],[-3,3,6.4]])kri(WPN,[s*14.6,y+q,z],[s,q*.09,z*.09],l,2.1,li,1.7)}

 // =====================================================================================
 // EIGENE KNOCHEN. Koerpermasse, Ketten und Bart bleiben die der Grundfigur (alt)
 // =====================================================================================
 const BF=[[1,0,0],[0,1,0],[0,0,1]],gross=(R,f)=>R.map(v=>[v[0]*f,v[1]*f,v[2]*f]);
 const Z3={
  // Rauch und Lavatropfen steigen aus dem Vulkan auf der Schulter, nach aussen weg vom Kopf
  '3.0'(x){const S=x.S,t=x.tk,art=x.art,ho=art==='ult'||art==='sprung'||art==='sieg'?1:0;S.brH=(S.brH||0)+(ho-(S.brH||0))*Math.min(1,.18*x.dt);const hoch=S.brH,T=add(x.cb,ap(x.Mc,[-2.4,19.4,-15.4])),A=ap(x.Mc,[-.5,0,-1]);x.s.brT=x.we(T);
   for(let i=0;i<4;i++){const u=(t*.0085+i*.3334)%1,f=(.3+u*.95)*(u>.75?(1-u)*4:1)*Math.min(1,u*8),v=u*TAU+i*2;if(i<3)x.setz(CAP+i,gross(rot(v,0,0),Math.max(.02,f)),[T[0]+A[0]*u*u*16+sin(v)*1.4,T[1]+2+u*21,T[2]+A[2]*u*u*16+cos(v*.8+i)*2]);
    const p=t*(.02+hoch*.012)+i*.25+.1,w=p%1,a=i*1.7+Math.floor(p)*2.1,g=(1-w*.4)*Math.min(1,w*10);x.setz(CAP+4+i,gross(BF,Math.max(.02,g)),[T[0]+cos(a)*w*9,Math.max(1,T[1]+w*(30+hoch*14)-w*w*(40+hoch*10)),T[2]+sin(a)*w*9+A[2]*w*4])}},
  // Wolken um die Gipfel, zwei Voegel
  '3.1'(x){const t=x.tk,L=add(x.cb,ap(x.Mc,[-3,15,-15])),R=add(x.cb,ap(x.Mc,[-3,12.6,14.6]));x.s.brT=x.we(add(x.cb,ap(x.Mc,[-3,26,0])));for(let i=0;i<3;i++){const T=i<2?L:R,a=-t*.012+i*3.1416,r=i<2?8.6:7;x.setz(CAP+i,gross(rot(-a,0,0),i<2?.95:.8),[T[0]+cos(a)*r,T[1]+i*1.6+sin(t*.03+i)*.7,T[2]+sin(a)*r])}
   for(let i=0;i<2;i++){const a=t*.035+i*2.6,r=9+i*3;x.setz(ZUS+6+i,rot(-a-1.57,.1,.35),[L[0]+cos(a)*r,L[1]+12+i*2.6+sin(t*.06+i*2)*1.4,L[2]+sin(a)*r])}}};
 // Stufe 3 steht etwas breiter und haelt die Waffe weiter weg
 const breit=(Z,r,f)=>{for(let i=0;i<3;i++){Z[O.R+i]*=r;Z[O.L+i]*=r}Z[O.A+2]*=f;Z[O.B+2]*=f;return Z};
 const HALT={'3.0':X=>breit(X.Z,1.06,1.1),'3.1':X=>breit(X.Z,1.06,1.1)};

 // =====================================================================================
 // BEWEGUNGEN. Treffer: Angriff Bild 8 (Ende 40), Spezial Bild 10 (Ende 28), Ultimate Absprung Bild 6, Flug 44 Bilder, dann Landung
 // =====================================================================================
 const POS={},po=(X,id,L)=>POS[id]||(POS[id]=L.map(q=>P(X.I,q)));
 const steh=(id,L,l)=>{const f=X=>{X.S.frei=1;return leben(X,po(X,id,L)[0],l)};f.I=X=>po(X,id,L)[0];return f};
 // Schlagfolge: L = Ausholen, Durchzug, Treffer, Nachschwung, Ruhe. nach = Bild des zweiten Aufpralls (1A)
 const schlag=(X,I,L,o={})=>{const{k,s,e}=X,[A,D,T,F,N]=L;X.S.frei=o.frei??1;X.S.bwB=o.tief||0;const K=[[0,I,'h'],[s-(o.hol||2),A],[s-.6,D],[s+.1,T],[s+2.4,F]];if(o.nach)K.push([s+o.nach-4,o.nach2,'h'],[s+o.nach-.6,o.nach2],[s+o.nach+.6,T],[s+o.nach+3,F]);K.push([Math.max(s+(o.ruh||8),s+(o.nach||0)+8),N,'h'],[e+2,mi(N,I,.94),'h']);
  const Z=bahn(K,k,o.vor||[1.2,.6,.3,0,-.4,.8]);if(o.fuss){tritt(Z,o.fuss,k,1,s,o.hub||2.6);tritt(Z,o.fuss,k,e-11,e,1.6)}return fuesse(X,Z,6.4,3.6,o.br||6)};
 const S1A=steh('1as',[{H:[0,-.2,0],y:[-.24,.06,0],c:[-.1,.06,0],R:[6,1,12],L:[4,-8,-15],W:[-.62,.44,.65],E:[.55,.83,0]}],{g:1,b:1.3,w:.5}),
  S1B=steh('1bs',[{H:[0,-.2,0],y:[-.2,.02,0],c:[-.1,.02,0],R:[8.6,-4,12],L:[5,-7,-15],W:[-.55,.42,.72],E:[.55,.83,0]}],{g:1.2,b:1.3,w:.6}),
  S2A=steh('2as',[{H:[.6,-1,0],y:[-.24,.14,0],c:[-.1,.1,0],n:[.1,-.12,0],R:[7,-2,13],L:[7,-10,-14],W:[-.62,.4,.68],E:[.55,.83,0],A:[-3,0,7.6,0],B:[4,0,-7.2,0]}],{g:1,b:1.6,w:0}),
  S2B=steh('2bs',[{H:[0,.4,0],y:[-.3,-.05,0],c:[-.12,-.06,0],n:[.3,0,0],R:[5,-3.4,12.6],L:[2,-9,-14],W:[-.52,.44,.73],E:[.6,.8,0],A:[-3,0,6.6,0],B:[4,0,-6,0]}],{g:.6,b:1,w:.3}),
  S3A=steh('3as',[{H:[0,-.6,0],y:[-.16,.08,0],c:[-.08,.06,0],n:[.05,-.06,0],R:[6,-4,14.6],L:[7,-8,-14.6],W:[-.56,.3,.77],E:[.5,.86,0],A:[-2,0,7,0],B:[3,0,-7,0]}],{g:1,b:2,w:.4}),
  S3B=steh('3bs',[{H:[0,-.6,0],y:[-.14,.1,0],c:[-.08,.08,0],n:[.05,-.1,0],R:[6,-4,15],L:[5,-10,-15],W:[-.5,.2,.84],E:[.35,.93,0],A:[-2,0,7,0],B:[3,0,-7,0]}],{g:1.4,b:2,w:.3,t:.036});
 // Ueber den Kopf und in den Boden. h = Sprunghoehe, v = wie weit die linke Hand mithilft
 const kopf=(h=0,l=-12)=>[{H:[-3,1,.6],y:[-.42,-.3,.06],c:[-.44,-.36,.08],n:[.2,.22,0],R:[-3,14.6,7],L:[8,2,l],W:[-.82,.56,.15],E:[.56,.82,0],A:[-6,h*.4,7,.2],B:[4,h*.3,-6.6,0],s:[1.09,0,h*.5]},
  {H:[2,-.4,.2],y:[0,.1,0],c:[0,.06,0],R:[8,12.6,5],L:[6,0,l-1],W:[.42,.9,.05],E:[.9,-.42,0],A:[-7,h*.5,7,.4],B:[8,h*.5,-6.6,-.1],s:[1.07,0,h]},
  {H:[5,-5,0],y:[.2,.44,-.03],c:[.24,.36,-.05],n:[-.06,-.16,0],R:[13,-2.6,1.4],L:[1,-2,l-2],W:[.95,-.2,-.05],E:[-.2,-.95,0],A:[-7.6,0,7,.55],B:[9,0,-6.6,0],s:[.87,0,0]},
  {H:[5,-5.6,0],y:[.26,.5,-.04],c:[.32,.42,-.06],n:[-.1,-.24,0],R:[12,-4,0],L:[-1,-1,l-2],W:[.94,-.24,-.12],E:[-.24,-.94,0],A:[-7.6,0,7,.6],B:[9.4,0,-6.6,0],s:[.84,0,0]},
  {H:[3,-3,0],y:[.1,.24,0],c:[.14,.18,0],n:[-.05,-.12,0],R:[11,-2,6],L:[2,-5,l-2],W:[.7,.6,.16],E:[.6,-.7,0],A:[-6,0,7,.3],B:[7.6,0,-6.6,0]}];
 // Weiter Schwung von rechts hinten flach nach links vorn
 const rund=(l=-12)=>[{H:[-3,-2.4,1.4],y:[-1,.02,.08],c:[-.8,-.04,.12],n:[.4,.04,-.07],R:[-8,5,12],L:[10,2,-6],W:[-.84,.42,.36],E:[.4,.85,0],A:[-7,0,7,0],B:[4,0,-6.6,0],s:[.95,0,0]},
  {H:[2,-3.4,.4],y:[-.1,.2,0],c:[-.2,.12,.02],R:[7,1.6,14],L:[5,-1,l],W:[.42,.02,.92],E:[.2,-.5,-1],A:[-8,0,7,.3],B:[9,1.2,-6.6,-.1],s:[1.04,0,0]},
  {H:[5.6,-4.6,-.2],y:[.4,.34,-.05],c:[.42,.28,-.08],n:[-.16,-.12,0],R:[14,-1.6,2],L:[0,-3,l-1],W:[.98,-.12,-.1],E:[0,-.6,-1],A:[-9,0,7,.6],B:[11,0,-6.6,0],s:[.95,0,0]},
  {H:[5.8,-4.8,-1],y:[.74,.3,-.1],c:[.9,.22,-.15],n:[-.3,-.06,.06],R:[7,-2.6,-8],L:[-3,-4,l-1],W:[.1,-.04,-1],E:[-1,-.3,0],A:[-9,0,7,.75],B:[12,0,-6.6,0],s:[.96,0,0]},
  {H:[3.6,-3,-.6],y:[.44,.2,-.05],c:[.5,.14,-.08],n:[-.14,-.04,0],R:[8,-2,-5],L:[0,-5,l-1],W:[.2,.5,-.84],E:[-.8,-.3,-.4],A:[-7,0,7,.5],B:[9.6,0,-6.6,0]}];
 // Linke Faust in den Boden, die Waffe bleibt hinten
 const faustL=(w=[-.1,.94,.3])=>[{H:[-2.4,.4,-1],y:[.6,-.22,-.06],c:[.6,-.26,-.1],n:[-.3,.14,0],R:[5,-3,13],L:[-3,14,-11],W:w,A:[4,0,7,0],B:[-6,0,-7,.2],s:[1.07,0,1]},
  {H:[2,-.6,0],y:[.1,.1,0],c:[.14,.06,0],R:[3,-3,14],L:[9,12,-6],W:w,A:[7,.8,7,0],B:[-7,0,-7,.4],s:[1.06,0,1.6]},
  {H:[5.4,-5.4,0],y:[-.3,.46,.04],c:[-.3,.4,.06],n:[.1,-.2,0],R:[-1,-2,15],L:[14,-9,-3.6],W:w,A:[8.6,0,7,0],B:[-8,0,-7,.6],s:[.86,0,0]},
  {H:[5.4,-6,0],y:[-.36,.5,.04],c:[-.36,.44,.06],n:[.12,-.28,0],R:[-2,-2,15],L:[13,-10,-2],W:w,A:[8.6,0,7,0],B:[-8,0,-7,.6],s:[.83,0,0]},
  {H:[3,-3.4,0],y:[-.2,.26,0],c:[-.18,.22,0],n:[.05,-.16,0],R:[2,-4,15],L:[11,-8,-9],W:w,A:[7,0,7,0],B:[-6,0,-7,.3]}];
 const mal=(L,f)=>L.map((q,i)=>Object.assign({},q,f(q,i)||{}));
 // Zug ohne Rueckweg (Spezial): [[Bild,Pose],...]
 const zug=(X,id,L,T,I)=>{const Q=po(X,id,L);X.S.frei=1;return bahn([[0,I,'h'],...T.map(([t,i,w])=>[t,Q[i],w]),[X.e+2,mi(Q[T[T.length-1][1]],I,.9),'h']],X.k,[.6,.4,.2,0,-.3,.3])};
 // Absprung, Flug und Landung einer Form. L = Hocke, Aufstieg, Scheitel, Sturz, Einschlag, Nachspiel
 const sprung=(id,L,o={})=>({ult(X){const Q=po(X,id,L);X.S.frei=1;const Z=bahn([[0,X.I,'h'],[X.s-1,Q[0]],[X.s+9,Q[0],'h']],X.k);Z[O.H+2]+=.5*sin(X.k*2.4)*huegel(X.k,1,7);return Z},
  sprung(X){const Q=po(X,id,L),t=X.k;X.S.frei=o.frei??1;let Z=bahn([[0,Q[0]],[5,Q[1]],[18,Q[2]],[o.sturz||32,Q[2]],[40,Q[3]],[44,Q[4]],[60,Q[4]]],t,[0,0,0,0,0,0]);return o.flug?o.flug(X,Z,t)||Z:Z},
  landung(X){const Q=po(X,id,L),t=X.tk-(X.S.lT??X.tk);X.S.frei=1;X.S.bwB=4;const Z=bahn([[0,Q[4]],[3,Q[4]],[9,Q[5]],[26,Q[5],'h']],t);Z[O.H+1]-=1.6*wipp(t,.9,.2);return Z}});
 const hocke={H:[-1.6,-6.4,0],y:[-.2,.42,0],c:[-.1,.28,0],n:[0,-.3,0],R:[2,-6,12],L:[6,-8,-13],W:[-.86,-.2,.4],E:[0,-1,0],A:[-5,0,8,.3],B:[4.4,0,-8,0],s:[.76,0,0]},
  auf={H:[0,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,.2,0],R:[3,13,9],L:[4,11,-13],W:[-.6,.8,.1],E:[.8,.6,0],A:[-5,1,6,.9],B:[-2,2,-6,.8],s:[1.14,0,0]},
  scheitel={H:[0,2,0],y:[-.1,-.16,0],c:[0,-.4,0],n:[0,.3,0],R:[-2,15.4,6],L:[2,14,-11],W:[-.95,.2,0],E:[.2,.95,0],A:[-3,6,7,.5],B:[2,7,-7,.4],s:[1.04,0,0]},
  sturz={H:[2,1,0],y:[0,.2,0],c:[0,.16,0],n:[0,-.1,0],R:[8,13.6,3],L:[6,11,-8],W:[.3,.95,0],E:[.95,-.3,0],A:[-4,4,7.6,.4],B:[4,5,-7.6,0],s:[1.12,0,0]},
  tief={H:[4,-7.4,0],y:[0,.52,0],c:[0,.44,0],n:[0,-.34,0],R:[13,-2.6,3],L:[12,-8,-8],W:[.92,-.22,0],E:[-.22,-.92,0],A:[-7.4,0,9.4,.5],B:[7.4,0,-9.4,0],s:[.7,0,0]},
  bruell={H:[1,-1,0],y:[0,-.12,0],c:[0,-.32,0],n:[0,.34,0],R:[2,2,18],L:[2,2,-18],W:[-.1,.95,.3],E:[1,.1,0],A:[-4,0,8.6,.1],B:[4,0,-8.6,0],s:[1.05,0,0]};
 const flugL=f=>{const L=[hocke,auf,scheitel,sturz,tief,bruell];for(const i in f)L[i]=Object.assign({},L[i],f[i]);return L};

 const BW={
  // Steinbrecher: hoch ueber den Kopf, die Federn werfen den Hammer zurueck und er schlaegt ein zweites Mal ein
  '1.0':{steh:S1A,light(X){const r=X.nr%2,L=po(X,'1al'+r,r?mal(rund(-13),(q,i)=>i>1?{W:[[.98,-.12,-.1],[.8,-.2,-.5],[.5,.6,-.4]][i-2],R:[[14,-1.6,2],[12,-3,-2],[10,-1,0]][i-2]}:0):kopf(2,-13)),[n]=po(X,'1an',[{H:[1,-.6,0],y:[.06,-.06,0],c:[.04,-.12,0],n:[0,.04,0],R:[8,9.6,4],L:[5,1,-13],W:[.3,.95,.05],E:[.95,-.3,0],A:[-7,0,7,.3],B:[8,0,-6.6,0],s:[1.08,0,1]}]);return schlag(X,S1A.I(X),L,{nach:14,nach2:n,fuss:'B',tief:3})}},
  // Bergwanderer: der Kloeppel schlaegt hinten den Gong an und dann vorn in den Boden, der Koerper schwingt nach
  '1.1':{steh:S1B,light(X){const r=X.nr%2,L=po(X,'1bl'+r,mal(r?rund(-14):kopf(3,-14),(q,i)=>i?0:{R:[-7,11,r?9:4],W:[-.96,.1,r?-.2:-.1],c:[r?-.5:.1,-.4,0],n:[r?.4:-.1,.2,0]})),Z=schlag(X,S1B.I(X),L,{fuss:r?'A':'B',ruh:12,tief:3}),q=huegel(X.k,X.s+1,X.e-6)*sin((X.k-X.s)*1.3);Z[O.c]+=.05*q;Z[O.n+2]+=.05*q;Z[O.s]+=.02*q;return Z}},
  // Spaltenreisser: Keil an der Kette, abwechselnd von oben und als weiter Bogen, die linke Felsfaust reisst mit auf
  '2.0':{steh:S2A,light(X){const r=X.nr%2,L=po(X,'2al'+r,r?mal(kopf(6,-12),(q,i)=>({L:[[-2,14,-10],[7,12,-7],[13,-8,-6],[13,-9.6,-5],[10,-10,-11]][i]})):mal(rund(-13),(q,i)=>({H:[q.H[0],q.H[1]-1.4,q.H[2]],L:[[8,-9,-12],[6,-10,-12],[4,-11,-13],[4,-11.6,-13],[7,-12,-13]][i]})));return schlag(X,S2A.I(X),L,{fuss:'B',hub:3.4,tief:3,br:7.6,hol:2.6})},
   special(X){return zug(X,'2az',[Object.assign({},kopf(5)[0],{L:[-1,15,-9]}),Object.assign({},tief,{L:[13,-10,-6]}),Object.assign({},tief,{y:[-.4,.5,0],L:[13,-11,-13],R:[10,-6,12],W:[.8,-.3,.5]})],[[X.s-3,0],[X.s+.2,1],[X.s+3,1],[X.s+9,2,'h'],[X.e-5,2]],S2A.I(X))},
   ...sprung('2au',flugL({5:{H:[1,-3,0],y:[0,.2,0],c:[0,.02,0],n:[0,.1,0],R:[8,-2,18],L:[8,-10,-17],W:[.8,-.4,.5]}}))},
  // Titan: Saeule wie ein Schlagholz, jeder zweite Schlag von oben mit einem Schritt
  '2.1':{steh:S2B,light(X){const r=X.nr%2,L=po(X,'2bl'+r,r?mal(rund(-13),(q,i)=>({y:[q.y[0]*1.15,q.y[1],q.y[2]],L:[[9,6,2],[8,0,2],[8,-2,-8],[-2,-3,-13],[0,-5,-14]][i]})):kopf(5,-6));return schlag(X,S2B.I(X),L,{fuss:'B',hub:4,tief:4,hol:1.8,ruh:10,vor:[1.4,.8,.4,0,-.3,.8]})},
   special(X){return zug(X,'2bz',[Object.assign({},kopf(4)[0],{L:[1,14,0]}),Object.assign({},tief,{L:[9,-4,4]}),{H:[3,-2,0],y:[-.1,.1,0],c:[-.1,-.1,0],n:[0,.1,0],R:[10,2,8],L:[12,8,-12],W:[.5,.86,.1],E:[.86,-.5,0],A:[-6,0,7,.3],B:[7,0,-7,0]}],[[X.s-3,0],[X.s+.2,1],[X.s+4,1],[X.s+11,2,'h'],[X.e-3,2]],S2B.I(X))},
   ...sprung('2bu',flugL({2:{L:[-1,15,0]},3:{L:[8,12,0]},4:{L:[10,-4,5]},5:{H:[0,.4,0],c:[0,-.2,0],R:[5,-3,14],L:[8,13,-12],W:[-.3,.9,.3]}}))},
  // Vulkankoenig: Hammer von oben, dann die linke Felsfaust; die Lavaarme werfen mit (zusatz)
  '3.0':{steh:S3A,light(X){const r=X.nr%2,L=po(X,'3al'+r,r?faustL([.05,.9,.4]):kopf(2,-15));return schlag(X,S3A.I(X),L,{fuss:r?'A':'B',hub:3.6,tief:5,br:8.4,ruh:11,vor:[1.6,.9,.5,0,-.3,.6]})},
   special(X){return zug(X,'3az',[{H:[-3.4,-1,0],y:[0,-.3,0],c:[0,-.46,0],n:[0,.36,0],R:[-2,13,14],L:[-2,13,-14],W:[-.7,.7,.2],E:[.7,.7,0],A:[-5,0,8,.2],B:[4,0,-8,0],s:[1.1,0,0]},{H:[5,-6.4,0],y:[0,.56,0],c:[0,.44,0],n:[0,-.3,0],R:[13,-4,8],L:[13,-9,-8],W:[.92,-.2,.1],E:[-.2,-.92,0],A:[-7.6,0,9,.5],B:[7.6,0,-9,0],s:[.78,0,0]},{H:[4.4,-5.6,0],y:[0,.44,0],c:[0,.3,0],n:[0,-.02,0],R:[12,-5,10],L:[12,-10,-10],W:[.9,-.1,.2],E:[-.1,-.9,0],A:[-7.4,0,9,.5],B:[7.6,0,-9,0],s:[.92,0,0]}],[[X.s-3,0],[X.s-1.6,0],[X.s+.2,1],[X.s+4,2,'h'],[X.e-4,2]],S3A.I(X))},
   ...sprung('3au',flugL({1:{R:[1,12,15],L:[1,12,-15]},2:{R:[-2,14,13],L:[-2,14,-14],W:[-.8,.5,.3]},5:{H:[1,-1.6,0],c:[0,-.4,0],n:[0,.42,0],R:[4,8,18],L:[4,10,-18],W:[-.2,.95,.25]}}))},
  // Bergriese: Hammer als flacher Schwung, dann die linke Faust; schwer und mit langem Nachdruck
  '3.1':{steh:S3B,light(X){const r=X.nr%2,L=po(X,'3bl'+r,r?faustL([.1,.96,.26]):mal(rund(-15),(q,i)=>({R:[q.R[0],q.R[1]+(i<2?2:1),q.R[2]]})));return schlag(X,S3B.I(X),L,{fuss:r?'A':'B',hub:4.4,tief:5,br:8.4,ruh:13,hol:1.6,vor:[1.8,1,.5,0,-.2,.6]})},
   // beide Faeuste in den Boden, dann hebt er die Bergkette hoch
   special(X){return zug(X,'3bz',[{H:[1,-7,0],y:[0,.5,0],c:[0,.44,0],n:[0,-.3,0],R:[12,-9,10],L:[12,-11,-10],W:[-.5,.8,.3],E:[.8,.5,0],A:[-5,0,9,.3],B:[5,0,-9,0],s:[.76,0,0]},{H:[1.6,1,0],y:[0,-.16,0],c:[0,-.34,0],n:[0,.24,0],R:[9,12,14],L:[9,12,-14],W:[-.2,.96,.2],E:[1,.2,0],A:[-5,0,8.6,.2],B:[5,0,-8.6,0],s:[1.1,0,0]}],[[X.s-4,0],[X.s-1,0],[X.s+3,1],[X.s+10,1],[X.e-2,1,'h']],S3B.I(X))},
   // faellt wie ein Berg: Knie angezogen, beide Faeuste ueber dem Kopf, kein Ueberschlag
   ...sprung('3bu',flugL({0:{H:[-1,-7.6,0],R:[6,-10,11],L:[6,-12,-11],W:[-.6,.7,.3]},2:{R:[0,15,6],L:[0,15,-7],W:[-.9,.3,.1],A:[2,7,8,0],B:[3,7,-8,0]},3:{R:[7,14,4],L:[7,14,-5],A:[2,6,8.6,0],B:[3,6,-8.6,0]},4:{R:[13,-4,6],L:[13,-10,-7],y:[0,.56,0]},5:{H:[2,-3,0],y:[0,.14,0],c:[0,-.1,0],n:[0,.16,0],R:[8,0,17],L:[9,-9,-16],W:[.2,.95,.2]}}),{sturz:34,flug(X,Z,t){Z[O.y+2]+=.06*sin(t*.5)*huegel(t,4,40)}})}};

 // =====================================================================================
 // EFFEKTE
 // =====================================================================================
 const{decke,ball,spane,brocken,bogen,stern,rn,ERDE,STEIN}=FX3.W,PI=3.1416,YS=1.25,modell=(f,n,o)=>EVO3.modell(1,()=>{B.SP=1;KL=RL=0;f()},n,o);
 const M={
  // Stueck einer gluehenden Spalte, 12 lang
  spalt:modell(()=>{W.GL=2;B.rohr([[-8,.6,.6],[-3,.8,-1.2],[2,.8,1.4],[8,.6,-.5]],[.8,2.6,2.6,.8],'#ff6a14',5);B.rohr([[-5,1.4,.2],[0,1.8,0],[5,1.4,0]],[.3,1.5,.3],'#ffe48a',4);W.GL=0;for(const[x,z,h,s]of[[-4,-3.6,3,-1],[2,-4,5,-1],[-1,4,4.4,1],[5,3.6,2.8,1]])B.dreh([[-1,2.2,1.8,x,z],[h*.6,1.3,1.1,x,z+s*1.2],[h,.05,.05,x,z+s*2]],{c:'#54474c',n:5,sh:[.7,1.25]})},130,{rand:.35}),
  // Berg mit Schneekappe, 26 hoch
  berg:modell(()=>{W.GL=0;B.dreh([[-2,11],[6,8],[14,4.8],[21,1.8],[26,.05]],{c:'#8892a0',n:7,sh:[.7,1.2]});for(const[x,z,h,r]of[[7,4,13,5],[-6,6,11,5],[-3,-8,15,5.4],[8,-5,9,4.4]])B.dreh([[-2,r,r,x,z],[h*.55,r*.55,r*.55,x*.9,z*.9],[h,.05,.05,x*.8,z*.8]],{c:'#707a8a',n:6,sh:[.7,1.2]});W.GL=2;B.dreh([[15,4.9],[20,2.8],[26.6,.05]],{c:'#ffffff',n:7,auf:1,sh:[.9,1.05]});for(let i=0;i<5;i++){const a=i*1.257;B.zacke([cos(a)*3.8,16,sin(a)*3.8],[cos(a)*4.9,14,sin(a)*4.9],[cos(a)*5.8,11.4-i%2*1.6,sin(a)*5.8],1.4,'#eaf4ff',4)}},100,{rand:.5}),
  // Marmorsaeule mit Goldring, 34 hoch, oben abgebrochen
  saul:modell(()=>{W.GL=0;B.dreh([[-3,8.4],[2,8.4],[3,6.4]],{c:'#d4ccbe',n:10,sh:[.8,1.1]});B.dreh([[2,5.4],[28,4.7]],{c:'#f1ece2',n:12,sh:[.78,1.08]});for(let i=0;i<7;i++){const a=i*.8976;B.rohr([[cos(a)*5.3,4,sin(a)*5.3],[cos(a)*4.7,26,sin(a)*4.7]],.62,'#cfc6b6',4)}for(let i=0;i<4;i++){const a=i*1.57+.4;B.zacke([cos(a)*2.4,27,sin(a)*2.4],[cos(a)*2.8,30,sin(a)*2.8],[cos(a)*2.2,32+i%2*3,sin(a)*2.2],2,'#f1ece2',5)}W.GL=1;for(const y of[4,25])B.reif(y,y<9?5.9:5.4,1.6,'#e8b43a')},40,{rand:.45}),
  // Lavabrocken: gluehende Kugel mit dunklen Schollen, Halbmesser 6
  glut:modell(()=>{W.GL=2;B.kug(0,0,0,5.2,5.2,5.2,'#ff8a1c',{n:9,m:6});B.kug(0,0,0,5.5,2.2,3,'#ffe27a',{n:8,m:4});W.GL=0;for(const[x,y,z,q]of[[3,3,1,3],[-3,2.6,2.4,3],[0,-3.4,3,3],[-2,2,-4,3],[3.4,-2,-3,3],[-4,-2.4,-1,2.8]])B.kug(x,y,z,q,q*.86,q,'#54444c',{n:6,m:4,e:.8,sh:[.7,1.25]})},40,{rand:.45}),
  // Lavasaeule, 100 hoch, unten 20 breit: heller Kern, gedrehte Straenge
  lava:modell(()=>{W.GL=2;B.dreh([[-2,20],[8,14],[26,10.4],[80,10],[100,13]],{c:'#ff8a1c',n:12,auf:1,sh:[.95,1.08]});for(let i=0;i<6;i++){const L=[];for(let j=0;j<=7;j++){const a=i*1.047+j*.52,y=j*14.2,q=[19,13,10.8,10.4,10.2,10.2,11,13.4][j];L.push([cos(a)*q,y,sin(a)*q])}B.rohr(L,[3.4,3.2,2.8,2.6,2.6,2.8,3,2.4],i%3?i%3===1?'#ffe486':'#ff4a14':'#ffc23a',5)}for(let i=0;i<8;i++){const a=i*.785;B.zacke([cos(a)*11,97,sin(a)*11],[cos(a)*16,106,sin(a)*16],[cos(a)*24,103-i%2*7,sin(a)*24],3.4,i%2?'#ffc23a':'#ff5a18',5)}},6,{rand:.5,schatten:false}),
  // Marmorsplitter mit Goldkante, 12 lang
  split:modell(()=>{W.GL=0;B.dreh([[-6,.05],[-1,2.6,1.7],[3,1.9,1.3],[7,.05]],{c:'#f4efe6',n:5,sh:[.74,1.15]});W.GL=1;B.rohr([[1.6,-3,.6],[2.4,0,.8],[1.2,4,.6]],[.1,.6,.1],'#ffc83a',4)},60,{rand:.35}),
  // Findling mit Grasnarbe und Schnee, Halbmesser 8
  fels:modell(()=>{W.GL=0;B.kug(0,0,0,8,7,8,'#8892a0',{n:8,m:5,e:.8,sh:[.7,1.2]});B.kug(4,-3,3,4.6,4.4,4.6,'#6b7584',{n:6,m:4,e:.8,sh:[.7,1.2]});B.kug(-3.4,1,-4,4.4,4,4.4,'#aab4c0',{n:6,m:4,e:.8,sh:[.7,1.2]});B.kug(0,4.6,0,6.8,3,6.8,'#6cae4a',{n:8,m:4,sh:[.7,1.2]});W.GL=2;B.kug(-.6,6.4,.4,4,1.8,4,'#ffffff',{n:7,m:4})},24,{rand:.55})};
 // zeig() merkt sich die Angaben bis zum Ende des Bildes, darum ein Vorrat statt eines einzigen Satzes
 const VO=Array.from({length:700},()=>({a:0,n:0,r:0,s:[1,1,1],c:'#ffffff'}));let vi=0;const zei=(m,x,y,z,a,sx,sy,n,r,c)=>{const o=VO[vi=(vi+1)%700];o.a=a;o.n=n||0;o.r=r||0;o.s[0]=o.s[2]=sx;o.s[1]=sy===undefined?sx:sy;o.c=c||'#ffffff';m.zeig(x,y,z,o)};
 // Flug mit Spur am Boden: merkt sich alle acht Punkte eine Stelle
 const spur=(p,f,g,z,ab)=>{const L=f.L||(f.L=[]);let v=L[L.length-1];if((p.vx||p.vy)&&(!v||Math.hypot(p.x-v[0],z-v[2])>=ab)){L.push(v=[p.x,g,z,p.age,Math.atan2(p.vy*YS,p.vx)]);f.nn=1}else f.nn=0;if(!p.vx&&!p.vy&&!f.aus)f.aus=p.age;return L},jung=(p,f)=>{const j=f.kk!==p.age;f.kk=p.age;return j};
 const LA=['#fff0a0','#ffa52a','#ff4a14'],GOL=['#ffffff','#ffe08a','#ffc22e'],TU=['#ffffff','#b8fff0','#3fd0b0'];
 const PR={
  a_ebrriss(p,f,g,z){const L=spur(p,f,g,z,10),b=f.aus?Math.max(0,1-(p.age-f.aus)/14):1,r=p.r/14;for(let i=0;i<L.length;i++){const q=L[i],u=Math.min(1,(p.age-q[3]+1)/4),h=(u<1?u*1.3:1)*b;zei(M.spalt,q[0],q[1]+.4,q[2],q[4]+(i%2?.24:-.24),r*(.9+.1*b),r*h+.02)}
   const j=jung(p,f);if(j&&f.nn){spane(p.x,g+4,z,3,LA,2.8,{h:1.5});if(L.length%2)ball(p.x,g+3,z,3.4,LA[1],{l:12,vy:1.4});if(L.length%4===2)brocken(p.x,g+2,z,1,'#54474c',1.3)}if(!f.aus){const F=EK.B3.flamme;for(let i=0;i<3;i++)zei(F,p.x-Math.sign(p.vx)*i*2,g,z+(i-1)*4,i,r*1.7,r*(3-i*.4)+.5*sin(p.age+i),0,0,LA[i])}},
  a_ebrlawine(p,f,g,z){const L=spur(p,f,g,z,17),b=f.aus?Math.max(0,1-(p.age-f.aus)/14):1,E=EK.B3,a=Math.atan2(p.vy*YS,p.vx),R=p.r/30;for(let i=0;i<L.length;i++){const q=L[i],u=Math.min(1,(p.age-q[3]+1)/5),h=(u<1?u*1.25:1)*b,s=(.62+Math.min(6,i)*.06)*R*(.75+.4*((i*.618)%1));for(const w of S2)zei(M.berg,q[0]-sin(q[4])*w*(9+i*1.6),q[1]-1,q[2]+cos(q[4])*w*(9+i*1.6),i*1.7+w,s*(i%2===(w>0?1:0)?1:.78),s*h*1.05+.01,-.12)}
   if(!f.aus)for(let i=0;i<5;i++){const w=(i-2)*8*R,h=Math.abs(sin(p.age*.35+i*1.3))*10;zei(E.stein,p.x-cos(a)*Math.abs(i-2)*4-sin(a)*w,g+5+h,z-sin(a)*Math.abs(i-2)*4+cos(a)*w,p.age*.2+i,(1.25-Math.abs(i-2)*.18)*R,undefined,p.age*.3+i,0,i%2?'#8892a0':'#c8d2dc')}
   if(jung(p,f)&&!f.aus){FX3.staub(p.x,g,z,2,i2(p.age)?'#ffffff':'#dfeaf4',1.7);if(f.nn){brocken(p.x,g+4,z,2,'#8892a0',2);spane(p.x,g+8,z,3,['#ffffff','#8fe8ff'],3.4)}}},
  a_ebrsplit(p,f,g,z){const a=Math.atan2(p.vy*YS,p.vx),s=p.r/9;zei(M.split,p.x,g+14,z,a,s*1.2,s*1.3,-1.57+.2*sin(p.age*.4),p.age*.5);if(jung(p,f)&&p.age%2===0)spane(p.x,g+14,z,1,GOL,1.4)},
  a_ebrlava(p,f,g,z){const E=EK.B3,a=Math.atan2(p.vy*YS,p.vx),s=p.r/10,t=p.age,u=Math.min(1,t/14),y=g+16+(1-u)*52+34*sin(u*PI)+sin(t*.4);zei(M.glut,p.x,y,z,t*.35,s*(1.3+.08*sin(t)),undefined,t*.25);for(let i=1;i<5;i++)zei(E.flamme,p.x-cos(a)*i*4*s,y+1-i*.4,z-sin(a)*i*4*s,a,s*(2.7-i*.45),s*(1.9-i*.2),1.4,0,i%2?LA[1]:LA[2]);if(jung(p,f)&&t%2===0)ball(p.x,y,z,2.4*s,LA[1+t%4/2|0],{l:12,vy:.5})},
  a_ebrsee(p,f,g,z){const E=EK.B3,r=p.r,t=p.age;E.kreis(f,'d',1,p.x,g+.8,z,{r:r*1.12,c:LA[1],c2:'#c42a08',aus:16});const n=r>28?6:4;for(let i=0;i<n;i++){const w=i*2.399+p.x,q=r*.78*Math.sqrt((i+.6)/n),b=(t*.035+i*.37)%1;if(i%2)zei(E.flamme,p.x+cos(w)*q,g,z+sin(w)*q,w,1.5,1.3+.7*sin(t*.23+i*1.7),0,0,i%3?LA[1]:LA[0]);else{const s=b<.8?b*.9:Math.max(.01,(1-b)*2);zei(E.kugel,p.x+cos(w)*q,g+1.4,z+sin(w)*q,0,s,undefined,0,0,LA[0])}}
   if(jung(p,f)){if(t===1||!f.b){f.b=1;stern(p.x,g+8,z,r*.8,LA[1],8);spane(p.x,g+5,z,9,LA,3.4,{h:1.4})}if(t%20===4)spane(p.x+rn(-r,r)*.5,g+3,z+rn(-r,r)*.5,4,LA,2,{h:1.8});if(t%14===7)ball(p.x+rn(-r,r)*.5,g+6,z+rn(-r,r)*.5,3,'#5a4a52',{l:30,vy:.9})}},
  a_ebrnach(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,h=.45+r/76,e=t<5?t/5*1.2:t<15?1:Math.max(0,1-(t-15)/10);if(!f.b){f.b=1;decke(0,p.x,g+1,z,{r:r*1.15,l:40,c:'#ffb050',c2:'#3a2414'});for(const[q,l]of[[1.25,16],[.8,11]])bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*q,l,c:'#e08a3c',c2:'#ffe2b0'});stern(p.x,g+8,z,r*.8,'#ffb050',9);brocken(p.x,g+3,z,8,STEIN(),2);spane(p.x,g+6,z,12,['#ffffff','#ffb050','#e08a3c'],4);FX3.staub(p.x,g,z,8,ERDE(),1.6)}for(let i=0;i<9;i++){const w=i*.698+p.x,q=r*(.5+.3*(i%2));zei(E.zacke,p.x+cos(w)*q,g-1,z+sin(w)*q,w,1.7*h,(2.2+i%3*.6)*h*e+.01,-.5,0,i%3?'#9a8f84':'#e08a3c')}},
  a_ebrschall(p,f,g,z){const t=p.age,r=p.r;if(jung(p,f)&&(t<=1||!f.b||t===5||t===9)){const e=!f.b;f.b=1;bogen(1,p.x,g+9-(t>4?5:0),z,{w:PI,r0:6,r1:r*.98,l:17,c:'#8effe0',c2:'#3fd0b0'});bogen(1,p.x,g+1.5,z,{w:PI,r0:4,r1:r*1.1,l:19,c:e?'#ffd86a':'#3fd0b0',c2:'#b8fff0'});if(e){stern(p.x,g+16,z,r*.5,'#8effe0',9);spane(p.x,g+14,z,10,TU,4.4,{h:.5})}}const u=Math.min(1,t/14),b=1-Math.max(0,t-14)/12;for(let i=0;i<14;i++){const w=i*.4488+t*.02,q=r*u;zei(EK.B3.funke,p.x+cos(w)*q,g+9+5*sin(i*2.6+t*.8),z+sin(w)*q,0,2.2*b+.01,undefined,0,0,i%2?'#8effe0':'#ffd86a')}},
  // Welle aus Boden: Kupfer = Zackenring, Gold = Saeulenring, Schnee = Gebirgsring
  a_ebrwoge(p,f,g,z){const t=p.age,r=p.r,u=Math.min(1,t/20),R=r*u,E=EK.B3,c=E.fa(p.col),ar=c==='#8fe8ff'?2:c==='#ffd870'?1:0,b=t<20?1:Math.max(0,1-(t-20)/15),n=[24,14,18][ar];
   if(!f.b){f.b=1;bogen(1,p.x,g+1.5,z,{w:PI,r0:8,r1:r*1.1,l:24,c,c2:'#ffffff'});stern(p.x,g+12,z,60,c,12);brocken(p.x,g+4,z,8,STEIN(),2.8);FX3.staub(p.x,g,z,10,ERDE(),2.2);if(ar<2||r<130)decke(0,p.x,g+1,z,{r:Math.min(84,r*.6),l:50,c,c2:'#2a1c14'})}
   for(let i=0;i<n;i++){const w=i/n*TAU+(i%2?.06:0),q=R-(i%2)*8,x=p.x+cos(w)*q,y=z+sin(w)*q,h=b*(.86+.2*sin(i*2.1+t*.4))*Math.min(1,t/4);if(ar===0){zei(E.zacke,x,g-1,y,w,2.4,3.6*h+.01,-.35,0,i%3?'#a3988c':c);if(t>5)zei(E.zacke,p.x+cos(w+.1)*(q-15),g-1,z+sin(w+.1)*(q-15),w,1.8,2*h+.01,-.3,0,'#7c7268')}else if(ar===1)zei(M.saul,x,g-2,y,i,1.15,1.25*h+.01,-.2);else{const s=.72+r*.003;zei(M.berg,x,g-1,y,i*1.3,s,s*1.25*h+.01,-.22)}}
   if(jung(p,f)&&t<20&&t%2===0)for(let i=0;i<4;i++){const w=rn(0,TAU);ball(p.x+cos(w)*R,g+4,z+sin(w)*R,rn(3,5.4),ar===2?'#ffffff':ERDE(),{l:20,vy:.8,vx:cos(w)*1.6,vz:sin(w)*1.6});if(i<2)spane(p.x+cos(w)*R,g+8,z+sin(w)*R,1,['#ffffff',c],3)}},
  a_ebrsaul(p,f,g,z){const t=p.age,s=p.r/19,e=t<4?t/4*.5:t<8?1.14:t<36?1:Math.max(0,1-(t-36)/12);zei(M.saul,p.x,g-2,z,p.x,s,s*e*1.1+.01,t>36?.05*sin(t*2):0);for(let i=0;i<4;i++){const w=i*1.57+p.x;zei(EK.B3.zacke,p.x+cos(w)*p.r*.6,g-1,z+sin(w)*p.r*.6,w,1.4,1.5*e+.01,-.5,0,'#d4ccbe')}
   if(t>=4&&!f.b){f.b=1;decke(0,p.x,g+1,z,{r:p.r*1.1,l:44,c:'#ffd870',c2:'#5a4a2a'});bogen(1,p.x,g+1.5,z,{w:PI,r0:4,r1:p.r*1.4,l:14,c:'#ffd870',c2:'#ffffff'});spane(p.x,g+20,z,10,GOL,3.8,{h:1.2});brocken(p.x,g+3,z,5,'#e8e0d2',1.8);FX3.staub(p.x,g,z,6,'#f1ece2',1.4)}if(t===51&&jung(p,f)){brocken(p.x,g+12,z,5,'#f1ece2',1.4);FX3.staub(p.x,g,z,6,'#f1ece2',1.5)}f.kk=t},
  a_ebrberg(p,f,g,z){const t=p.age,s=p.r/15,e=t<5?t/5*.6:t<11?1.16:t<46?1+.02*sin(t*.5)*Math.max(0,1-t/40):Math.max(0,1-(t-46)/14);zei(M.berg,p.x,g-2,z,p.x*.7,s*.86,s*.56*e+.01);for(let i=0;i<3;i++){const w=i*2.1+p.x;zei(M.berg,p.x+cos(w)*p.r*.75,g-2,z+sin(w)*p.r*.6,w,s*.44,s*.3*e+.01)}
   if(t>=5&&!f.b){f.b=1;decke(0,p.x,g+1,z,{r:p.r*1.3,l:80,c:'#8fe8ff',c2:'#2a3440'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:p.r*1.6,l:16,c:'#8fe8ff',c2:'#ffffff'});stern(p.x,g+20,z,p.r*1.1,'#c8f4ff',10);brocken(p.x,g+6,z,7,'#8892a0',2.4);spane(p.x,g+26,z,10,['#ffffff','#8fe8ff'],3.4);FX3.staub(p.x,g,z,9,'#e8f2fa',1.9)}if(jung(p,f)&&t<80&&t%6===3)spane(p.x+rn(-8,8),g+26*s,z+rn(-8,8),1,'#ffffff',.8)},
  a_ebrsaeule(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,e=Math.min(1,t/5),b=t<50?1:Math.max(0,1-(t-50)/15),w=e*b*(1+.07*sin(t*.9));
   if(!f.b){f.b=1;decke(3,p.x,g+.9,z,{r:r*1.5,l:80,c:'#ff7a20',c2:'#1c0a06'});decke(0,p.x,g+1.1,z,{r:r*1.7,l:76,c:'#ff8a1c',c2:'#2a0c06'});for(const[q,l,c]of[[2.4,26,'#ff4a14'],[1.7,18,'#ffa52a'],[1.1,12,'#ffffff']])bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r*q,l,c,c2:'#ffe27a'});stern(p.x,g+30,z,r*2,'#ff8a1c',14);stern(p.x,g+30,z,r,'#fff0a0',9);spane(p.x,g+16,z,30,LA,6,{h:1.6});brocken(p.x,g+6,z,14,'#54444c',3.4)}
   E.kreis(f,'d',1,p.x,g+1,z,{r:r*.95*e,c:LA[0],c2:LA[2],aus:20});const b2=Math.max(.01,w)*r/50;zei(M.lava,p.x,g,z,t*.22,b2*1.1,1.55*e*(t<50?1+.05*sin(t*.7):1));
   for(let i=0;i<10;i++){const a=i*.628,q=r*.62;zei(E.flamme,p.x+cos(a)*q,g,z+sin(a)*q,a,3.4*w+.01,(3.6+1.6*sin(t*.4+i*2))*w+.01,-.2,0,i%2?LA[1]:LA[2]);zei(E.zacke,p.x+cos(a+.3)*r*1.02,g-1,z+sin(a+.3)*r*1.02,a+.3,2.8,(3+i%3)*Math.min(1,e*b*1.4)+.01,-.55,0,'#54444c');const v=(t*.028+i*.1)%1,k=a*3.7+i;zei(E.kugel,p.x+cos(k)*v*r*1.6,g+150*v*(1.35-v)*e,z+sin(k)*v*r*1.6,0,(1.5-v*.7)*b+.01,undefined,0,0,LA[i%3])}
   if(jung(p,f)){if(t%2===0)ball(p.x+rn(-12,12),g+rn(90,170)*e,z+rn(-12,12),rn(6,10),i2(t>>1)?'#5a4a52':'#3e3238',{l:34,vy:1.2,vx:rn(-1.4,1.4),vz:rn(-1.4,1.4)});if(t%5===0)spane(p.x,g+60,z,5,LA,4,{h:1.4});if(t===20||t===37)bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r*1.8,l:18,c:'#ff8a1c',c2:'#ffe27a'})}},
  a_ebrkomet(p,f,g,z){const E=EK.B3,t=p.age,r=p.r,s=r*.045+.5;if(t<24){E.kreis(f,'d',2,p.x,g+1,z,{r,c:'#ff7a20',c2:'#ffe27a',g:14});const u=t/24,h=(1-u*u),x=p.x-h*64,y=g+4+h*185;zei(M.glut,x,y,z,t*.3,s*1.15,undefined,t*.22);for(let i=1;i<6;i++)zei(E.flamme,x-i*3.2*s,y+i*8*s,z+sin(t+i)*2,i,s*(3-i*.42),s*2.4,-.4,0,LA[i%3]);if(jung(p,f)&&t%3===0)ball(x-10*s,y+26*s,z,rn(3,5),'#5a4a52',{l:18,vy:.4});return}
   if(!f.b){f.b=1;if(f.d)f.d.l=f.d.t+5;decke(3,p.x,g+.9,z,{r:r*1.05,l:44,c:'#ff7a20',c2:'#1c0a06'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*1.6,l:18,c:'#ff7a20',c2:'#ffe27a'});stern(p.x,g+10,z,r*1.2,'#ff8a1c',10);spane(p.x,g+8,z,14,LA,4.6,{h:1.2});brocken(p.x,g+3,z,6,'#54444c',2.2);ball(p.x,g+8,z,7,'#5a4a52',{l:30,vy:1.1})}const b=Math.max(0,1-(t-24)/20);for(let i=0;i<5;i++){const w=i*1.257+p.x;zei(E.flamme,p.x+cos(w)*r*.5,g,z+sin(w)*r*.5,w,2.2*b+.01,(2+.8*sin(t*.4+i))*b+.01,0,0,LA[i%3])}zei(E.stein,p.x,g+1,z,p.x,s*1.3*Math.min(1,b*2)+.01,undefined,.4,0,'#54444c')},
  a_ebrfels(p,f,g,z){const t=p.age,s=p.r/12;if(t<20){EK.B3.kreis(f,'d',2,p.x,g+1,z,{r:p.r,c:'#8fe8ff',c2:'#ffffff',g:12});const u=t/20,y=g+8+(1-u*u)*190;zei(M.fels,p.x-(1-u)*26,y,z,t*.12,s,undefined,t*.1);if(jung(p,f)&&t%2)ball(p.x-(1-u)*26,y+14,z,4,'#dfeaf4',{l:12});return}
   if(!f.b){f.b=1;if(f.d)f.d.l=f.d.t+5;decke(3,p.x,g+.9,z,{r:p.r*1.1,l:44,c:'#8fe8ff',c2:'#20303c'});decke(0,p.x,g+1.1,z,{r:p.r*1.1,l:44,c:'#c8f4ff',c2:'#2a3440'});bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:p.r*1.7,l:18,c:'#8fe8ff',c2:'#ffffff'});stern(p.x,g+12,z,p.r*1.2,'#c8f4ff',10);brocken(p.x,g+5,z,9,'#8892a0',2.8);spane(p.x,g+8,z,12,['#ffffff','#8fe8ff','#6cae4a'],4.2);FX3.staub(p.x,g,z,9,ERDE(),1.9)}const b=t<44?1:Math.max(0,1-(t-44)/10);zei(M.fels,p.x,g+3*b+1.4*Math.max(0,sin((t-20)*.5))*Math.max(0,1-(t-20)/12)*3,z,2.2,s*b+.01,undefined,.4)}};
 const i2=k=>k%2===0;

 // Effekte an der Figur. x.s.br* setzt der Zusatz: brT = Kraterrand oder Gipfel, brK = Keil
 const FX={
  // Federn: Dampf und Funken beim Zurueckfedern
  '1.0'(p,s,S,art,o,k,q){const c=['#ffffff','#ffc070','#e08a3c'];if(art==='light'&&q){if(k>5&&k<11)spane(q[0],q[1],q[2],3,c,1.8);if(k===12||k===23){for(let i=0;i<4;i++)ball(q[0]+rn(-6,6),q[1]+rn(-3,6),q[2]+rn(-6,6),rn(2.4,4),'#f2ece0',{l:18,vy:.9});spane(q[0],q[1],q[2],6,c,2.6,{h:1.2})}}else if((art==='sprung'||art==='special')&&q)spane(q[0],q[1],q[2],1,c,1.4)},
  // Klangring: heller Klang am Ruecken bei jedem Schlag
  '1.1'(p,s,S,art,o,k,q){const m=art==='light'?6:art==='special'?8:-9,x=o.x-cos(o.a)*15,z=o.z-sin(o.a)*15,g=o.y+(p.lh||0);if(k===m||k===m+6||art==='landung'&&S.t0===FX3.W.bt()){stern(x,g+22,z,24,'#8effe0',8);bogen(1,x,g+20,z,{w:PI,r0:6,r1:36,l:14,c:'#3fd0b0',c2:'#ffffff'});spane(x,g+24,z,6,['#ffffff','#ffd86a','#8effe0'],2.8)}if(q&&(art==='light'&&k>4&&k<12||art==='sprung'))ball(q[0],q[1],q[2],3.4,i2(k)?'#8effe0':'#3fd0b0',{l:10,vy:0})},
  // Glut tropft vom Hammer, Funken steigen aus den Kristallen
  '2.0'(p,s,S,art,o,k,q){const t=FX3.W.bt(),hz=art==='light'||art==='special'||art==='sprung'||art==='ult';if(q){if(hz){for(let i=0;i<2;i++)ball(q[0]+rn(-5,5),q[1]+rn(-3,3),q[2]+rn(-5,5),rn(3.4,5.6),LA[(t+i)%3],{l:13,vy:.6});spane(q[0],q[1],q[2],2,LA,1.8)}else if(t%6===0)ball(q[0]+rn(-5,5),q[1]+3,q[2]+rn(-5,5),2.4,LA[1+t%2],{l:16,vy:.7})}if(t%6===0){const w=t%12?14:-14;spane(o.x-cos(o.a)*12-sin(o.a)*w,o.y+(p.lh||0)+36,o.z-sin(o.a)*12+cos(o.a)*w,1,LA,.9,{h:2.4})}if(art==='landung'&&S.t0===t){stern(o.x,o.y+14,o.z,70,'#ff6a1c',12);spane(o.x,o.y+8,o.z,18,LA,5)}},
  // Goldstaub, weisser Zug hinter der Saeule
  '2.1'(p,s,S,art,o,k,q){const t=FX3.W.bt();if(q&&(art==='light'&&k>5&&k<13||art==='sprung'||art==='special'&&k<13)){ball(q[0],q[1],q[2],5.4,'#fffaf0',{l:11,vy:0});spane(q[0],q[1],q[2],2,GOL,1.5)}if(art==='light'&&k===8||art==='landung'&&S.t0===t){FX3.staub(o.x+cos(o.a)*30,o.y,o.z+sin(o.a)*30,6,'#f1ece2',1.6)}if(t%7===0)spane(o.x+rn(-9,9),o.y+(p.lh||0)+rn(16,44),o.z+rn(-9,9),1,GOL,.6,{h:2})},
  // Glut steigt immer, beim Schlag spuckt der Vulkan auf der Schulter, jeder Schritt gluet nach
  '3.0'(p,s,S,art,o,k,q){const T=s.brT,t=FX3.W.bt(),hz=art==='light'||art==='special'||art==='ult'||art==='sprung';
   if(q&&(hz||t%3===0))for(let i=0;i<(hz?3:1);i++)ball(q[0]+rn(-9,9),q[1]+rn(-4,10),q[2]+rn(-9,9),hz?rn(4.6,8):rn(3,4.6),LA[(t+i)%3],{l:hz?16:14,vy:hz?.9:1.5});if(q&&hz)spane(q[0],q[1],q[2],2,LA,2.4);
   if(T){if(t%5===0)spane(T[0],T[1],T[2],1,LA,1.5,{h:2.6});if(art==='light'&&k===8||art==='special'&&k===10||art==='landung'&&(t-S.t0===4||t-S.t0===10)){stern(T[0],T[1]+4,T[2],34,'#ff8a1c',9);spane(T[0],T[1],T[2],14,LA,4.4,{h:2.4});for(let i=0;i<4;i++)ball(T[0]+rn(-6,6),T[1]+4,T[2]+rn(-6,6),rn(5,8),i%2?'#5a4a52':LA[1],{l:26,vy:1.8,vx:rn(-1,1),vz:rn(-1,1)})}}
   if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.brL){S.brL=h;const d=h%2?11:-11,x=o.x-sin(o.a)*d,z=o.z+cos(o.a)*d;decke(0,x,o.y+1,z,{r:16,l:34,c:'#ff7a20',c2:'#2a0c06'});spane(x,o.y+3,z,4,LA,1.8,{h:1.4})}}if(art==='light'&&k===8){const x=o.x+cos(o.a)*36,z=o.z+sin(o.a)*36;stern(x,o.y+10,z,54,'#ff7a20',11);decke(3,x,o.y+1,z,{r:36,l:40,c:'#ff7a20',c2:'#1c0a06'});brocken(x,o.y+4,z,7,'#54444c',2.6);spane(x,o.y+6,z,16,LA,4.8)}},
  // Schnee rieselt von den Gipfeln, jeder Schritt laesst die Erde beben
  '3.1'(p,s,S,art,o,k,q){const T=s.brT,t=FX3.W.bt();if(T&&t%3===0)ball(T[0]+rn(-20,20),T[1]+rn(-6,8),T[2]+rn(-20,20),rn(.8,1.5),'#ffffff',{l:46,vy:-.7,vx:.35,d:1});if(t%9===0)ball(o.x-cos(o.a)*17+rn(-3,3),o.y+(p.lh||0)+16,o.z-sin(o.a)*17+rn(-3,3),2.2,'#e4fbff',{l:16,vy:.3});
   if(q&&(art==='light'&&k>4&&k<13&&S.nr%2===0||art==='sprung')){ball(q[0],q[1],q[2],rn(5,8),i2(t)?'#ffffff':'#dfeaf4',{l:14,vy:0});spane(q[0],q[1],q[2],2,['#ffffff','#6cae4a','#8fe8ff'],2)}if(art==='light'&&k===8){const x=o.x+cos(o.a)*36,z=o.z+sin(o.a)*36;stern(x,o.y+10,z,54,'#8fe8ff',11);brocken(x,o.y+4,z,9,'#8892a0',2.8);FX3.staub(x,o.y,z,9,'#e8f2fa',2)}
   if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.brL){S.brL=h;const d=h%2?12:-12,x=o.x-sin(o.a)*d,z=o.z+cos(o.a)*d;bogen(1,x,o.y+1.3,z,{w:PI,r0:4,r1:24,l:12,c:'#ffffff',c2:ERDE()});brocken(x,o.y+2,z,2,'#8892a0',1.1)}}if(art==='special'&&k>8&&k<20&&t%2)FX3.staub(o.x+cos(o.a)*20,o.y,o.z+sin(o.a)*20,2,'#e8f2fa',1.4)}};

 // Stufe 3: sein eigener Lauf, nur schwerer und etwas aufrechter
 BW['3']={lauf(X){const Z=X.Z.slice(),q=X.S.ph*TAU;Z[O.y+1]*=.6;Z[O.c+1]*=.6;Z[O.n+1]*=.6;Z[O.y+2]+=.06*sin(q);Z[O.H+2]+=1*sin(q);return Z}};
 const BAUT={'1.0':f1a,'1.1':f1b,'2.0':f2a,'2.1':f2b,'3.0':f3a,'3.1':f3b},SPAR={'1.0':[1.3,1],'1.1':[1.3,1],'2.0':[1.6,1.2],'2.1':[1.6,1.2],'3.0':[1.85,1.6],'3.1':[1.9,1.6]};
 // Wird in Stuecken gebaut: KL und RL vor jedem Stueck neu setzen
 function* bau(C,q,s,w){const g=BAUT[s+'.'+w](C),[a,b]=SPAR[s+'.'+w]||[0,0];for(;;){KL=a;RL=b;const r=g.next();KL=RL=0;if(r.done)return;yield}}
 EVO3.neu(1,{k:[1.05,1.14,1.24],bau,zusatz(x,s,w,alt){alt();const f=Z3[s+'.'+w];if(f)f(x)},haltung:X=>{const f=HALT[X.st+'.'+X.wg];return f?f(X):X.Z},bew:BW,proj:PR,
  fx(p,s,S,art,o,e,alt){alt();if(!e.f||e.skin)return;const f=FX[e.f];if(f)f(p,s,S,art,o,p.at|0,s.spitze)}});
})();
