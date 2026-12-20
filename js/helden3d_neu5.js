// Fallen Thrones - NEUE 3D-HELDEN 12 bis 16: Gretje, Rimor, Nell, Tova, Eskaron. Figur und Masse, die Bewegungen leihen sie von einem verwandten Helden (BASIS). Nur Bild, nie Spielregel
const H3F=(()=>{
 const W=H3N.W,{CRE,Q,klemm,D,FIG,BEW}=W,WB=W.WB;
 const BASIS={12:4,13:8,14:9,15:11,16:1};
 function look(ci,nr,o){const b=BASIS[ci];D[ci]=Object.assign({},D[b],o.mass||{});BEW[ci]=BEW[b];FIG[ci]=C=>{W.K=0;W.GL=0;o.bau(C)};W.neu(ci)}
 // Baukasten: Koerper, Kopf, Kleidung
const BKN=(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,CAP,ZUS,GND,Q,rot,orte,farb,dreh,kug,rohr,umhang,D}=W;
 const S2=[-1,1],g=(b,gl=0)=>{W.K=b;W.GL=gl},hei=(c,f)=>farb(Q.col(c),f);
 // Huefte: Becken/Guertel. o: b Breite, t Tiefe, c2 Guertel, sch Schnalle
 function huefte(c,o={}){const b=o.b||4.6,t=o.t||4,y0=o.y0??-3.6;g(HIP,o.gl||0);dreh([[y0,b*1.02,t*1.05],[-.6,b,t],[2.6,b*.92,t*.88]],{c,e:.9,n:14});
  if(o.c2){g(HIP,.1);dreh([[-.4,b+.25,t+.25],[1.6,b+.2,t+.2]],{c:o.c2,n:14,auf:1,e:.9});if(o.sch){g(HIP,1);kug(t+.3,.6,0,.7,1.3,1.4,o.sch,{e:.6,n:8})}}}
 // Rumpf: P Profil [[y, rx, rz]] auf CH
 function rumpf(c,P,o={}){g(CH,o.gl||0);dreh(P,{c,n:o.n||16,e:o.e||.92,a0:o.a0,a1:o.a1,auf:o.auf,sh:o.sh})}
 // Arme: o: r Dicke [Oberarm, Ellbogen, Unterarm, Handgelenk], co/cu Farben, hand Farbe, hr Handgroesse, faust
 function arme(co,cu,hand,o={}){const r=o.r||[2.4,2,2.1,1.5],B=D[o.ci],la=B.oa,lu=B.ua;for(const[a,f,h,sg]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){
   g(a,o.gl||0);dreh([[-1.2,r[0]*1.05],[1,r[0]*1.1],[la*.6,r[0]*.95],[la,r[1]]],{c:co,n:11});g(f,o.gl2||0);dreh([[-.3,r[1]],[lu*.35,r[2]],[lu,r[3]]],{c:cu,n:10});
   if(o.manschette){g(f,.1);dreh([[lu*.55,r[2]*1.25],[lu*.95,r[3]*1.35]],{c:o.manschette,n:10,auf:1})}
   if(hand){const hr=o.hr||1.7;g(h,o.hgl||0);kug(0,.3,0,hr*1.05,hr*1.15,hr,hand,{n:9,m:5,e:.85});if(o.daumen!==false)rohr([[.6,.2,sg*-hr*.7],[1.3,1.2,sg*-hr*.95]],[hr*.42,hr*.32],hand,5)}}}
 // Beine: o: r Dicke [Oberschenkel, Knie, Wade, Knoechel], ch Hose, cs Stiefel, sh Stiefelhoehe (ab Knoechel nach oben, Anteil der Wade)
 function beine(ch,cs,o={}){const r=o.r||[2.6,2.1,2.2,1.6],B=D[o.ci],ls=B.os,lu=B.us,kn=B.kn,fl=o.fl||4.4,fb=o.fb||2.4;for(const[t,s,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){
   g(t,0);dreh([[-1.2,r[0]*1.08],[ls*.5,r[0]],[ls,r[1]]],{c:ch,n:11});g(s,0);dreh([[-.2,r[1]],[lu*.35,r[2]],[lu,r[3]]],{c:o.sh?cs:ch,n:10});
   if(o.sh){g(s,.05);dreh([[lu*(1-o.sh),r[2]*1.12],[lu,r[3]*1.25]],{c:cs,n:10,auf:1})}
   g(f,o.sgl||.05);if(o.barfuss){kug(.8,-kn+1,0,fl*.55,1.3,fb*.9,o.barfuss,{n:9,m:4,e:.8});for(let i=-1;i<=1;i++)kug(fl*.62,-kn+.7,i*fb*.45,.8,.65,.6,o.barfuss,{n:6,m:3})}
   else{dreh([[-kn,fl*.5,fb,fl*.35],[-kn+1.4,fl*.52,fb*1.02,fl*.33],[-kn+2.6,fb*.9,fb*.95,.2]],{c:cs,n:12,e:.82});kug(0,0,0,r[3]*1.15,1.6,r[3]*1.15,cs,{n:8,m:4})}}}
 // Kopf mit Gesicht. o: E, haut, iris, lid, braue (Farbe), mund ('hart','mund','grins'), nase, kinn, blickH, w (Augenbreite)
 function gesicht(o){const{kopf,blick,braue,band,fleck,ov}=WB,E=o.E;g(HD,0);if(o.rund){kug(E.x,E.y,0,E.rx,E.ry,E.rz,o.haut,{n:18,m:11,sh:[.93,1.05]});kug(E.x+E.rx-.2,E.y-.9,0,.5,.6,.55,o.haut,{n:6,m:3})}else kopf(E,o.haut,{kinn:o.kinn||[2,2.2],nase:o.nase??.6,wange:o.wange});
  for(const s of S2){if(!o.ohnOhr)kug(-.5,E.y-.2,s*(E.rz-.2),.9,1.5,.7,o.haut,{n:7,m:4});
   if(!o.ohneAug)blick(E,s,{z:o.az||2.2,y:o.ay??E.y+.3,w:o.w||1.25,h:o.h||.8,iris:o.iris||'#5a8ab8',schraeg:o.schraeg??.25,lid:o.lid||'#2a1410',hoehle:o.hoehle,blind:o.blind,schlitz:o.schlitz});
   if(o.braue)braue(E,s,o.az||2.2,(o.ay??E.y+.3)+1.25,1.5,.42,o.bk??.25,o.braue,.35)}
  const my=E.y-3.4;if(o.mund==='grins')band(E,[-1,-.5,0,.5,1].map(u=>[u*1.8,my+u*u*.5+.35]),[-1,-.5,0,.5,1].map(u=>[u*1.8,my+u*u*.6-.45]),.28,'#5a1a1a');
  else if(o.mund==='offen'){fleck(E,ov(0,my,1.3,.8,8),.3,'#3a0e12')}
  else WB.hart(E,my,1.4,o.lippe||'#6a2a24',o.mk??.2,.3)}
 // Standhaltung nur fuers Auswahlbild: Felder der Pose ersetzen (R, L, W, E, H ...)
 function haltung(ci,P){const b0=H3N.BEW[ci],O=W.OFS;H3N.BEW[ci]=(a,p,S,w)=>{let Z=b0(a,p,S,w);if(a==='steh'){Z=Z.slice();for(const k in P)P[k].forEach((v,i)=>Z[O[k]+i]=v)}return Z}}
 return{g,hei,S2,huefte,rumpf,arme,beine,gesicht,haltung}})();
 // Baukasten im Stil der zwoelf alten Helden (Morvak, Ulric, Voltar, Ogruk, Brakk): dicke Glieder, Stiefel, Guertel, Pelz, Gold
const ALT=(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,Q,rot,orte,farb,dreh,kug,rohr,umhang,D}=W;
 const TAU=6.28318,S2=[-1,1],K=b=>{W.K=b},G=g=>{W.GL=g},ton=(c,f)=>farb(Q.col(c),f),cos=Math.cos,sin=Math.sin;
 const GOLD='#e0aa3c',GOLD2='#a8701e',LEDER='#5a3a24',LEDER2='#3c2616';
 const AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 const zacke=(a,b,c,r,f,n=4)=>rohr([a,b,c],[r,r*.72,.05],f,n);
 const stiefel=(b,f,c,so,gl=0)=>{K(b);G(gl);dreh([[-2.4,4.9*f,3.2*f,1.9*f],[-1.4,5.1*f,3.4*f,1.9*f],[.5,3.8*f,3*f,.9*f],[2.2,2.8*f,2.7*f,0]],{c,n:11,e:.82});G(0);dreh([[-2.5,5.1*f,3.4*f,1.9*f],[-1.7,5.2*f,3.5*f,1.9*f]],{c:so,n:11,e:.82})};
 // Arme: o.arm Aermel, o.unter Unterarm, o.ell, o.hand, o.f Dicke, o.hf Handgroesse, o.pad {c,s,rand,gl,niet,seite}, o.reif Goldreifen, o.ci fuer Laengen
 function arme(o){const f=o.f||1,B=D[o.ci],la=B.oa/7,lu=B.ua/7.2;for(const[a,fa,h,sg]of AR){
  K(a);G(o.glA||0);kug(0,-.2,0,3.6*f,3.4*f,3.6*f,o.arm,{n:9,m:5});dreh([[.6,3.1*f],[3.4*la,3.3*f],[7.2*la,2.8*f]],{c:o.arm,n:9});
  if(o.pad&&(o.pad.seite===undefined||o.pad.seite===sg)){const s=o.pad.s||1;G(o.pad.gl??.9);kug(.4,-.4,0,4.4*s,3.4*s,4.4*s,o.pad.c,{n:10,m:5});if(o.pad.rand){G(1);dreh([[.8,4.45*s],[1.8,4.55*s]],{c:o.pad.rand,n:10,auf:1})}
   if(o.pad.niet){G(1);for(let i=0;i<5;i++){const w=-1.2+i*.6;kug(cos(w)*4.2*s,1.6*s,sin(w)*4.2*s*sg,.45,.45,.45,o.pad.niet,{n:5,m:3})}}}
  K(fa);G(o.glU||0);kug(0,0,0,2.8*f,2.7*f,2.8*f,o.ell||o.unter,{n:8,m:4});dreh([[.8,2.8*f],[3*lu,3.4*f],[7*lu,2.8*f]],{c:o.unter,n:9});
  if(o.reif){G(1);for(const y of[1.6,5.8])dreh([[y*lu,(3.5-(y>2?.2:0))*f],[(y+1.1)*lu,(3.6-(y>2?.2:0))*f]],{c:o.reif,n:9,auf:1})}
  if(o.hand){K(h);G(o.glH||0);const hf=o.hf||1;kug(0,0,0,3.3*hf,3*hf,3.2*hf,o.hand,{n:9,m:5,e:.8})}}}
 // Beine: o.hose, o.stiefel, o.f, o.riemen, o.knie, o.schuh, o.fs Fussgroesse, o.schaft hohe Stiefel, o.sohle
 function beine(o){const f=o.f||1,B=D[o.ci],ls=B.os/6.7,lu=B.us/6.8;for(const[t,s,ft]of BE){
  K(t);G(o.glT||0);dreh([[-1.2,3.5*f],[2*ls,3.8*f],[6.8*ls,3.1*f]],{c:o.hose,n:9});
  K(s);G(o.glK||0);kug(.4,0,0,3*f,2.7*f,2.9*f,o.knie||o.hose,{n:8,m:4});G(o.glS||0);dreh([[.8,(o.schaft?4.3:3.1)*f],[2.6*lu,(o.schaft?4:3.3)*f],[6.8*lu,3.2*f]],{c:o.stiefel,n:10,sh:[1.1,.85]});
  if(o.riemen){G(0);for(const y of[3.4,5.4])dreh([[y*lu,(4.05-(y-3.4)*.2)*f],[(y+.8)*lu,(4-(y-3.4)*.2)*f]],{c:o.riemen,n:9,auf:1})}
  stiefel(ft,o.fs||.96,o.schuh||o.stiefel,o.sohle||LEDER2,o.glF||0)}}
 // Guertel mit Schnalle auf der Huefte
 function guertel(c,schnalle,o={}){K(HIP);G(0);const y=o.y??-.2,rx=o.rx||5.3,rz=o.rz||6.2;dreh([[y,rx,rz],[y+2.4,rx-.1,rz-.2]],{c,n:12,auf:1});if(schnalle){G(1);kug(rx-.1,y+1.2,0,.9,1.8,1.8,schnalle,{n:8,m:4})}}
 // Pelz auf den Schultern: zwei Reihen Zotteln am Brustknochen
 function pelz(c1,c2,o={}){K(CH);G(0);const y=o.y||10.6,rx=o.rx||5.8,rz=o.rz||8,vorn=o.vorn??.62;for(let r=0;r<2;r++){const n=W.fein<1?8:r?8:12;for(let i=0;i<n;i++){const a=(i+r*.5)/n*TAU,c=cos(a),d=sin(a);if(c>vorn)continue;orte([c*(rx-r*1.5)-.5,y+r*1.5,d*(rz-r*2.4)],rot(-a,.5-r*.2,0),()=>dreh([[-4.2,.1,.1,1.5],[-1,1.5,2.3,.5],[1.8,1.1,1.6,-.3]],{c:(i+r)%2?c1:c2,n:5,auf:1,sh:[.72,1.12]}))}}}
 const rumpf=(c,P,o={})=>{K(CH);G(o.gl||0);dreh(P,{c,n:o.n||14,e:o.e||.92,a0:o.a0,a1:o.a1,auf:o.auf,sh:o.sh})};
 const cape=(c,c2,saum)=>umhang(c,c2,saum);
 return{TAU,S2,K,G,ton,cos,sin,GOLD,GOLD2,LEDER,LEDER2,zacke,stiefel,arme,beine,guertel,pelz,rumpf,cape}})();
 const weg=()=>true,BAU={};   // BAU: Bauplaene fuer Effekte (effekte3d_neu5.js): Rimors Kopf, Nells Monster, Eskarons Thronkanone
 // ======================================================== 12 GRETJE: Feldhueterin im Stil der alten Helden. Sackkopf mit Glutaugen, Flickenmantel, Strohkragen, Strohhut mit Kraehe, Schaufel
(()=>{
 const CI=12,W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,Q,rot,orte,dreh,kug,rohr,mix}=W,WB=W.WB;
 const {TAU,S2,K,G,ton,cos,sin,GOLD,LEDER,LEDER2,zacke,arme,beine,guertel,pelz,rumpf,cape}=ALT,weg=()=>true;
 const kranz=(b,y,r,h,n,c1,c2)=>{K(b);G(0);for(let i=0;i<n;i++){const a=i/n*TAU;zacke([cos(a)*r*.6,y,sin(a)*r*.6],[cos(a)*r,y+h*.4,sin(a)*r],[cos(a)*r*1.25,y+h*(1+(i%3)*.25),sin(a)*r*1.25],.5,i%2?c1:c2,4)}};
 // Schaufel entlang y auf WPN
 function schaufel(o){K(WPN);G(0);dreh([[-12,.95],[24,.9]],{c:o.holz,n:8});for(const y of[-3,-1,1])dreh([[y,1.25],[y+1.1,1.25]],{c:LEDER,n:8,auf:1});
  G(1);dreh([[-14,.3],[-12.6,1.5],[-11.4,1.3]],{c:GOLD,n:8});rohr([[0,-13.6,-2],[0,-13.6,2]],.65,GOLD,6);dreh([[21.6,1.5],[24.6,1.6],[25.4,1.1]],{c:GOLD,n:8});
  G(.9);const P=[];for(let j=0;j<=6;j++){const t=j/6,b=t<.7?mix(3.6,4.4,t/.7):4.4*(1-(t-.7)/.3*.7);P.push([mix(25,35.6,t),.6,b])}
  dreh(P,{c:o.blatt,n:10,e:.55,sh:[.85,1.15]});G(1);for(const z of[-2.2,0,2.2])kug(.65,26.4,z,.4,.4,.4,GOLD,{n:5,m:3});
  G(0);for(const[y,z,r]of[[29,-2,.9],[32,1.4,.8],[27.6,2.4,.6]])kug(.55,y,z,.14,r,r*1.2,o.rost,{n:7,m:3});
  G(0);kug(0,19.6,0,1.5,1.8,1.5,o.band,{n:7,m:4});rohr([[0,19.6,1.3],[-.8,16.6,2.8],[-1.6,13.6,2.4]],[1,.7,.1],o.band,5)}
 // Kraehe auf dem Hut
 function kraehe(b,P,dr,f1,f2,auge){orte(P,rot(dr,0,0),()=>{K(b);G(.15);kug(0,2.4,0,3.4,2.5,2.3,f1,{n:9,m:5});kug(2.6,5,0,2,1.85,1.75,f1,{n:8,m:5});
  G(0);for(const q of S2)rohr([[-.6,3.2,q*2.1],[-3,2.4,q*2.5],[-5.4,.8,q*1.8]],[1.4,1,.1],f2,5);G(.6);dreh([[4.6,.75,.65,4,0],[5,.6,.5,5.6,0],[5.3,.05,.05,7.4,0]],{c:'#d9a43a',n:6});
  G(2);for(const q of S2)kug(3.9,5.6,q*1.25,.5,.5,.4,ton(auge,1.5),{n:5,m:3});G(0);for(let i=-1;i<=1;i++)rohr([[-2.4,1.6,i*.5],[-5.6,-.4+Math.abs(i)*.4,i*1.1]],[.75,.1],f2,4);for(const q of S2)rohr([[0,0,q*.8],[.4,-1.8,q*.8]],.22,'#d9a43a',4)})}
 // Sackkopf mit Naehten, Glutaugen, genaehtem Grinsen und Flicken
 function sackkopf(E,o){K(HD);G(0);kug(E.x,E.y,0,E.rx,E.ry,E.rz,o.sack,{n:18,m:11,sh:[.9,1.06]});kug(E.x+E.rx-.25,E.y-.6,0,.75,.9,.8,o.sack2,{n:7,m:4});
  G(.1);dreh([[.6,E.rx*.62,E.rz*.62],[1.6,E.rx*.66,E.rz*.66]],{c:o.kordel,n:12,auf:1});G(0);kug(E.x+E.rx*.55,1.1,1.6,.7,.7,.7,o.kordel,{n:6,m:3});
  for(const s of S2){const z=s*2.2,y=E.y+.5;G(0);WB.fleck(E,[[z-1.3*s,y+.9],[z+1.2*s,y+1.1],[z+1.4*s,y-.6],[z,y-1.2],[z-1.3*s,y-.5]],.2,'#1a0c06');G(2);WB.fleck(E,WB.ov(z+.1*s,y,.62,.72,8),.36,o.glut);G(0);
   for(const k of S2)WB.band(E,[[z+k*1.5,y+1.6],[z-k*1.3,y-1.5]],[[z+k*1.5+.25,y+1.6],[z-k*1.3+.25,y-1.5]],.42,o.naht)}
  const P=[];for(let i=0;i<=8;i++){const z=-3.4+i*.85;P.push([z,E.y-3.1+z*z*.12])}WB.band(E,P.map(q=>[q[0],q[1]+.32]),P.map(q=>[q[0],q[1]-.32]),.26,'#2a120a');for(let i=1;i<8;i++)WB.band(E,[[P[i][0]-.1,P[i][1]+.8],[P[i][0]-.1,P[i][1]-.8]],[[P[i][0]+.15,P[i][1]+.8],[P[i][0]+.15,P[i][1]-.8]],.36,o.naht);
  G(0);WB.fleck(E,WB.ov(-3.6,E.y-.4,1.3,1.6,6),.3,o.flick);WB.band(E,[[-4.8,E.y+.9],[-2.4,E.y+.9]],[[-4.8,E.y+.7],[-2.4,E.y+.7]],.36,o.naht)}
 // Strohhut: breite Krempe, Band, ausgefranster Rand, Feder
 function strohhut(o){orte([-.4,o.y,0],rot(0,0,o.seit),()=>{K(HD);G(0);const r=o.r;dreh([[-.3,r*.95,r*.92],[.3,r,r*.97],[.4,r*.9,r*.88],[.1,5.6,5.4]],{c:o.c2,n:20,e:.9});dreh([[0,5.7,5.5],[3,5.2,5],[4.8,3.8,3.6],[5.4,1.4,1.3]],{c:o.c,n:16,e:.9});
  G(0);dreh([[.3,5.85,5.65],[1.7,5.65,5.45]],{c:o.band,n:16,auf:1});for(let i=0;i<16;i++){const a=i/16*TAU+.2;zacke([cos(a)*r*.9,.2,sin(a)*r*.88],[cos(a)*r*1.06,.1+(i%2)*.3,sin(a)*r],[cos(a)*r*1.16,-.4,sin(a)*r*1.1],.38,o.c2,3)}
  G(0);rohr([[-1.6,1.2,5.2],[-3.4,5,6.2],[-5.6,8.6,5.4]],[.5,.7,.05],o.feder,5)})}
 const MASS={kk:.9,bl:1.08,hh:13.6,ta:2.8,ha:11.9,kh:18,sh:[9,8],bm:6,oa:7,ua:7.2,hw:3.4,os:6.7,us:6.8,kn:2.3,ro:4.8,kl:34,tuch:{x:-4.4,y:10.2,b:6.2,w:1,l:6.4,d:5.2}};
 look(CI,1,{mass:MASS,weg,bau(C){const sack='#d6b47c',sack2='#b8925e',naht='#3a2414',stroh='#ecc65c',stroh2='#b88a34',mantel='#a8432c',mantel2='#6a2618',senf='#d9a43a',blau='#3f6a9a',hose='#5e6a3a',hemd='#ece0c4',glut='#ffb030',kordel='#c9a060';
  // Huefte: Hose, Strickguertel mit Messingschnalle, Mantelschoesse vorn offen, Flicken
  K(HIP);G(0);dreh([[-3.4,4.9,5.8],[-.5,4.7,5.5],[3.4,4.3,5]],{c:hose,n:12,e:.9});guertel(kordel,GOLD,{y:-.4,rx:5.2,rz:6});
  K(HIP);G(0);dreh([[3,5.5,6.4],[-1.4,6.2,7.1],[-5.6,6.9,7.8],[-8.4,7.3,8.2]],{c:mantel,n:16,a0:.75,a1:TAU-.75,sh:[.8,1.08]});for(let i=0;i<9;i++){const a=.9+i/8*(TAU-1.8);zacke([cos(a)*7.2,-8.2,sin(a)*8.1],[cos(a)*7.5,-9.6,sin(a)*8.4],[cos(a)*7.6,-10.8-(i%3)*.6,sin(a)*8.5],.9,i%2?mantel:mantel2,4)}
  for(const[a,y,c]of[[2.2,-4.4,senf],[4,-2.2,blau],[1.2,-6.4,blau]]){G(0);orte([cos(a)*6.9,y,sin(a)*7.7],rot(-a,0,0),()=>{kug(0,0,0,.35,1.6,1.5,c,{n:6,m:3});rohr([[.3,-1,-1],[.3,1,1]],.12,naht,3);rohr([[.3,1,-1],[.3,-1,1]],.12,naht,3)})}
  // Brust: Mantel mit Revers, darunter helles Hemd, Messingknoepfe
  rumpf(mantel,[[-1.2,4.6,5.4],[2,5.3,6.3],[5.4,6.2,7.4],[8.6,6.3,7.7],[11,4.9,6.1],[12.4,3,4]],{a0:.62,a1:TAU-.62});
  rumpf(hemd,[[-1,4.3,5],[3,5,5.8],[8,5.9,7],[11,4.6,5.8],[12.6,2.6,3.6]],{a0:-.7,a1:.7,sh:[.95,1.05]});K(CH);G(0);for(const y of[1.4,4.4,7.4])dreh([[y,5.2+y*.1,6],[y+.7,5.3+y*.1,6.1]],{c:mantel2,n:6,a0:-.62,a1:.62,auf:1});
  G(0);for(const s of S2)rohr([[6.4,11,s*2.8],[7.4,7.6,s*3.3],[7,3.4,s*4.2]],[1,.8,.3],mantel2,5);G(1);for(const s of S2)for(const y of[2.4,5.4,8.2])kug(6.2+y*.05,y,s*4.3,.55,.55,.4,GOLD,{n:5,m:3});
  pelz(stroh,stroh2,{y:10.6,rx:6,rz:8.2});kranz(CH,12.2,3.2,2.2,10,stroh,stroh2);
  // Arme: Mantelaermel, Sackleinen am Unterarm mit Messingreifen, Lederhandschuhe, Stroh am Handgelenk
  arme({ci:CI,arm:mantel,unter:sack2,ell:mantel2,hand:LEDER,reif:GOLD,pad:{c:mantel2,s:.95,gl:.1,rand:senf}});for(const b of[FAR,FAL])kranz(b,6.2,2.4,1.6,W.fein<1?5:7,stroh,stroh2);
  K(UAR);G(0);kug(3.6,4,1.6,.35,1.4,1.3,blau,{n:6,m:3});
  // Beine: Flickenhose, hohe Stiefel mit Riemen, Stroh oben aus dem Stiefel
  beine({ci:CI,hose,stiefel:'#6a4630',riemen:LEDER2,schaft:1,schuh:'#5a3a24'});for(const b of[SHR,SHL])kranz(b,1.4,3.6,1.8,W.fein<1?5:8,stroh,stroh2);
  K(THR);G(0);kug(2.6,3.4,1,.35,1.6,1.6,senf,{n:6,m:3});
  // Kopf, Hut, Kraehe, Schaufel, Umhang
  sackkopf({x:.3,y:5.4,z:0,rx:5.7,ry:6.1,rz:5.4},{sack,sack2,naht,glut,flick:senf,kordel});
  strohhut({c:stroh,c2:stroh2,band:mantel,r:11,y:10.2,seit:.12,feder:'#3a3a4a'});kraehe(HD,[-3.2,11,-6.6],.5,'#24232e','#3c3a50','#ff7a20');
  schaufel({holz:'#7a5232',blatt:'#9aa2ae',rost:'#9a5a2a',band:mantel});cape(mantel,mantel2,senf)}});
})();
 // ======================================================== 13 RIMOR und 14 NELL
(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,GND,Q,rot,orte,farb,dreh,kug,rohr,umhang,mix}=W;
 const {g,hei,S2,huefte,rumpf,arme,beine,gesicht}=BKN,{kappe,band,fleck,ov,zacke}=WB,weg=()=>true,TAU=6.28318;
 const RK=W.ZUS+2,SBK=W.ZUS+3;   // eigene Knochen: Rimors Kopf an der Kette, Nells Schatten
 const ringX=(p,r,d,c,n=10)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;rohr([[p[0],p[1]+Math.cos(a)*r,p[2]+Math.sin(a)*r],[p[0],p[1]+Math.cos(b)*r,p[2]+Math.sin(b)*r]],d,c,4)}};
 const ringZ=(p,r,d,c,n=10)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;rohr([[p[0]+Math.sin(a)*r,p[1]+Math.cos(a)*r,p[2]],[p[0]+Math.sin(b)*r,p[1]+Math.cos(b)*r,p[2]]],d,c,4)}};
 // ======================================================== RIMOR
 const RI=13,RM={zier:false,kk:.9,bl:1.12,hh:12.8,ta:3,ha:11.4,kh:17,sh:[9.4,9.6],bm:5.8,oa:7.2,ua:7.4,hw:4,os:6,us:6.3,kn:2.6,ro:5.6,kl:1,tuch:{x:-5.2,y:10.6,b:7.4,w:1.1,l:6.6,d:6.2}};
 function kettenkopf(haut,bart,auge,o={}){const eisen=o.eisen||'#4a4e5a',C=o.C||[3.6,-8.6,8.8],r=4,KB=o.bone??HIP;
  const A=[1.6,1.6,6.4],B=[C[0],C[1]+r+.4,C[2]];g(KB,.9);if(o.kette!==false)for(let i=0;i<=5;i++){const t=i/5,p=[mix(A[0],B[0],t),mix(A[1],B[1],t),mix(A[2],B[2],t)];(i%2?ringX:ringZ)(p,.85,.26,eisen,8)}
  if(o.kaefig){g(KB,.9);for(let i=0;i<7;i++){const a=i/7*TAU;rohr([[C[0]+Math.cos(a)*3.4,C[1]+4.6,C[2]+Math.sin(a)*3.4],[C[0]+Math.cos(a)*4.6,C[1],C[2]+Math.sin(a)*4.6],[C[0]+Math.cos(a)*3.6,C[1]-4.8,C[2]+Math.sin(a)*3.6]],.3,eisen,4)}dreh([[C[1]+4.4,3.8,3.8,C[0],C[2]],[C[1]+5.2,2,2,C[0],C[2]]],{c:eisen,n:10});dreh([[C[1]-5.2,4,4,C[0],C[2]],[C[1]-4.6,4,4,C[0],C[2]]],{c:eisen,n:10});g(KB,2);for(let i=0;i<5;i++){const a=i*1.3;kug(C[0]+Math.cos(a)*4.6,C[1]-3+i*1.4,C[2]+Math.sin(a)*4.6,.3,.3,.3,hei(o.schein,1.5),{n:4,m:3})}}
  g(KB,0);kug(C[0],C[1],C[2],r,r*1.05,r*.95,haut,{n:16,m:10});kug(C[0]+r*.94,C[1]-.3,C[2],.6,.85,.55,farb(Q.col(haut),.88),{n:6,m:3});for(const s of S2)kug(C[0]+r*.6,C[1]-.4,C[2]+s*2.2,1.2,.9,.9,farb(Q.col(haut),.94),{n:6,m:3});
  kug(C[0]-.6,C[1]+1.3,C[2],r*1.02,r*.82,r,o.haar||bart,{n:14,m:8,sh:[.6,1.1]});for(let i=0;i<5;i++)zacke([C[0]-1,C[1]+2,C[2]+(i-2)*1.4],[C[0]-2.6,C[1]+1,C[2]+(i-2)*1.6],[C[0]-3.6,C[1]-2.6,C[2]+(i-2)*1.7],.8,o.haar||bart,4);
  for(const s of S2){g(KB,0);kug(C[0]+r*.78,C[1]+.6,C[2]+s*1.35,.6,.8,.75,'#120c14',{n:6,m:3});g(KB,2);kug(C[0]+r*.86,C[1]+.6,C[2]+s*1.35,.35,.5,.45,hei(auge,1.7),{n:6,m:3});g(KB,0);rohr([[C[0]+r*.92,C[1]+1.6,C[2]+s*.4],[C[0]+r*.84,C[1]+2.1,C[2]+s*1.4],[C[0]+r*.7,C[1]+1.9,C[2]+s*2.4]],[.42,.38,.15],o.braue||bart,4);
   rohr([[C[0]+r*.97,C[1]-1.1,C[2]+s*.2],[C[0]+r*.95,C[1]-1.4,C[2]+s*1.4],[C[0]+r*.8,C[1]-2.4,C[2]+s*2.4]],[.45,.38,.08],bart,4)}
  g(KB,0);for(let i=0;i<9;i++){const z=(i-4)*.62,l=7-Math.abs(i-4)*.9;rohr([[C[0]+r*.72,C[1]-1.4,C[2]+z],[C[0]+r*.98,C[1]-3.4,C[2]+z*1.1],[C[0]+r*.72,C[1]-1.6-l,C[2]+z*1.2]],[.8,.7,.05],i%2?bart:farb(Q.col(bart),.84),5)}
  if(o.frost){g(KB,1);for(let i=0;i<7;i++){const a=-1.4+i*.47;rohr([[C[0]-.6+Math.cos(a)*3,C[1]+3.2,C[2]+Math.sin(a)*3.2],[C[0]-.6+Math.cos(a)*3.6,C[1]+5.4+(i%2)*1.2,C[2]+Math.sin(a)*3.8]],[.5,.03],o.frost,4)}}}
 function seelenfeuer(c,c2,krone){g(HD,.9);dreh([[-.6,4.4],[1.4,4.9],[2.4,4.3]],{c:krone.eisen,n:14,auf:1});g(HD,1);for(let i=0;i<8;i++){const a=i/8*TAU;kug(Math.cos(a)*4.7,.4,Math.sin(a)*4.7,.45,.45,.45,krone.rand,{n:5,m:3})}
  g(HD,2);dreh([[0,3.6],[2,3.8],[4.4,2.8],[6.6,1.6],[8.4,.6],[9.4,.03]],{c:hei(c,1.5),n:12});dreh([[1.6,2],[3.8,1.8],[5.6,.8],[6.6,.03]],{c:hei(c2,1.8),n:10});for(let i=0;i<5;i++){const a=i*1.26+.3;dreh([[3,.9,.9,Math.cos(a)*2.4,Math.sin(a)*2.4],[5,.7,.7,Math.cos(a)*2.8,Math.sin(a)*2.8],[7.4,.03,.03,Math.cos(a)*2.6,Math.sin(a)*2.6]],{c:hei(c,1.5),n:6})}}
 function krone(c,c2,y=11.4,o={}){g(HD,o.gl??1);dreh([[y-1,4.1,3.9],[y+1,4.4,4.2]],{c,n:16,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU;g(HD,o.gl??1);rohr([[Math.cos(a)*4.2,y+.6,Math.sin(a)*4],[Math.cos(a)*4.4,y+(i%2?3.2:4.8),Math.sin(a)*4.2]],[.9,.05],c,5);if(!(i%2))kug(Math.cos(a)*4.45,y+5,Math.sin(a)*4.25,.5,.5,.5,c,{n:5,m:3});if(c2&&!(i%2)){g(HD,2);kug(Math.cos(a)*4.4,y,Math.sin(a)*4.2,.6,.6,.5,c2,{n:6,m:3})}}
  g(HD,2);for(let i=0;i<6;i++){const a=i/6*TAU+.3;kug(Math.cos(a)*5.6,y-1.6+Math.sin(i*2)*.6,Math.sin(a)*5.4,.25,.25,.25,hei(o.funke||'#ffffff',1.6),{n:4,m:3})}}
 function ruestung(st,st2,rand,o={}){huefte(st2,{b:6,t:4.8,c2:o.guertel||rand,sch:rand});g(HIP,1);kug(5.2,.6,0,.8,1.8,2.2,rand,{n:8,m:4});if(o.stein){g(HIP,2);kug(5.9,.6,0,.4,.9,.9,o.stein,{n:6,m:3})}
  g(HIP,.7);for(let r=0;r<3;r++)for(let i=0;i<18;i++){const a=i/18*TAU+r*.17;kug(Math.cos(a)*(6.2+r*.3),-3.2-r*1.6,Math.sin(a)*(5+r*.3),.75,.75,.75,o.kette||st2,{n:5,m:3})}
  rumpf(st,[[-1,5.8,4.8],[3,6.6,5.2],[7,8,6],[10.6,8.6,6.4],[13,7,5.4],[14.2,4,3.6]],{gl:.85});g(CH,1);dreh([[10.8,8.7,6.5],[11.8,8.2,6.2]],{c:rand,n:16,auf:1});dreh([[2.6,6.75,5.3],[3.4,6.85,5.35]],{c:rand,n:16,auf:1});
  g(CH,.85);for(let i=0;i<4;i++)dreh([[4.4+i*1.5,7.1+i*.32,5.6+i*.2],[5+i*1.5,7.2+i*.32,5.7+i*.2]],{c:st2,n:16,a0:-1,a1:1,auf:1});if(o.wappen)o.wappen();
  for(const s of S2){const b=s>0?UAR:UAL;g(b,.9);kug(.4,0,0,5.4,4.4,5.2,st,{n:12,m:6});dreh([[1.8,5.5,5.3],[2.8,5.6,5.4]],{c:rand,n:12,auf:1});g(b,1);for(let i=0;i<5;i++){const a=-1.2+i*.6;kug(Math.cos(a)*5.3,2.4,Math.sin(a)*5.2*s,.4,.4,.4,rand,{n:5,m:3})}
   g(b,.9);dreh([[-1.4,4.6,4.4],[-.4,4.8,4.6]],{c:st2,n:12,auf:1});
   if(o.zapfen)for(let i=0;i<5;i++){const a=-1.2+i*.6;g(b,.5);rohr([[Math.cos(a)*4.4,3,Math.sin(a)*4.4*s],[Math.cos(a)*5.2,8-(i%2)*1.6,Math.sin(a)*5.2*s]],[.9,.05],o.zapfen,5);rohr([[Math.cos(a)*5,-1.6,Math.sin(a)*5*s],[Math.cos(a)*5.2,-4.4-(i%2)*1.4,Math.sin(a)*5.2*s]],[.6,.03],o.zapfen,4)}
   if(o.zacken)for(let i=0;i<3;i++){g(b,.9);rohr([[0,-2.8,(i-1)*2],[-.6,-6.6,(i-1)*2.6]],[1,.05],o.zacken,5)}}
  arme(st2,st,st,{ci:RI,r:[2.9,2.5,2.9,2.4],hr:2.9,gl:.6,gl2:.85,hgl:.85,manschette:rand});for(const h of[HAR,HAL]){g(h,.9);for(let i=-1;i<=1;i++)rohr([[-.4,1.4,i*1.4],[-1.8,2,i*1.6]],[.5,.05],rand,4)}
  beine(st2,st,{ci:RI,r:[3.2,2.8,3,2.4],sh:.7,fl:5.4,fb:3,sgl:.85});for(const t of[THR,THL]){g(t,.9);kug(1.6,6,0,2.6,2.6,2.6,st,{n:9,m:5});g(t,1);rohr([[3.4,6,0],[5.2,6.4,0]],[.7,.05],rand,4)}}
 // 2 GEISTERKOENIG: alte gruene Ruestung, Geisterketten um die Arme, zerrissene Baender, Laternenauge, Kopf leuchtet im Kaefig
 look(RI,2,{mass:RM,weg,bau(C){const st='#5e7a72',st2='#3c5450',geist='#7affc8',rand='#b8c8a8';
  ruestung(st,st2,rand,{zacken:'#9ab0a4',kette:'#2e3a38',stein:hei(geist,1.4),wappen(){g(CH,.9);ringX([8.4,7.4,0],2.2,.3,rand,12);g(CH,2);kug(8.4,7.4,0,.5,1.4,1,hei(geist,1.5),{n:8,m:4});kug(8.6,7.4,0,.3,.8,.2,'#0a1a14',{n:5,m:3})}});
  g(HIP,0);for(let i=0;i<9;i++){const a=.9+i/8*4.5;rohr([[Math.cos(a)*6.8,-6.4,Math.sin(a)*5.6],[Math.cos(a)*7.4,-10,Math.sin(a)*6],[Math.cos(a)*7.2+.6,-13.4-(i%3)*1.4,Math.sin(a)*5.8]],[1,.8,.05],i%2?'#2a3a38':'#1e2c2a',5)}
  for(const b of[FAR,UAL]){g(b,.9);for(let i=0;i<5;i++)(i%2?ringX:ringZ)([3.2,1+i*1.3,0],.7,.2,'#8aa098',8)}g(FAR,.9);rohr([[2.6,5,2.6],[1,1.4,5],[-1,-2.6,6]],.2,'#8aa098',4);
  seelenfeuer('#5affb0','#e0fff0',{eisen:'#3c4a48',rand:rand});krone(hei(geist,1.4),null,11.4,{gl:2,funke:geist});
  g(CH,2);for(let i=0;i<8;i++){const a=i*1.7;kug(Math.cos(a)*9-2,4+i*2,Math.sin(a)*8,.35,.35,.35,hei(geist,1.4),{n:4,m:3})}
  kettenkopf('#9ab8ac','#5a7a70',geist,{kaefig:1,eisen:'#2e3634',haar:'#3a4a46',schein:'#7affc8',bone:RK});umhang('#2a3a38','#142220','#5affb0')}});
 // ======================================================== NELL
 const NI=14,NM={zier:false,kk:1,bl:.82,hh:8.6,ta:1.6,ha:6.4,kh:12,sh:[5.2,3.7],bm:3,oa:3.8,ua:4,hw:1.8,os:3.8,us:4,kn:1.4,ro:3,kl:6,griff:-1};
 const NE={x:.3,y:4.8,z:0,rx:4.3,ry:4.6,rz:4.1};
 function kind(haut,kleid,kleid2,haar,o={}){huefte(kleid,{b:2.6,t:2.2});rumpf(kleid,[[-.6,2.6,2.2],[2.4,2.8,2.3],[4.6,3.2,2.5],[5.8,2.4,2],[6.6,1.4,1.4]]);
  if(o.kragen){g(CH,0);for(const s of S2)kug(2.4,5.8,s*1.4,.4,1,1.8,o.kragen,{n:8,m:4})}if(o.knoepfe){g(CH,.5);for(let i=0;i<3;i++)kug(2.95,1.4+i*1.5,0,.25,.35,.35,o.knoepfe,{n:5,m:3})}
  g(HIP,0);WB.rock(HIP,[[1,2.8,2.4,0],[-2.6,3.8,3.3,.4],[-5.6,4.6,4,.8],[-(o.rl||6.8),5,4.4,1]],kleid2||kleid,{zack:o.zack});if(o.saum){g(HIP,0);const y=-(o.rl||6.8);for(let i=0;i<16;i++){const a=i/16*TAU;kug(Math.cos(a)*5+.5,y+.2,Math.sin(a)*4.4,.75,.5,.75,o.saum,{n:5,m:3})}}
  arme(kleid,o.arm||haut,haut,{ci:NI,r:[1.05,.9,.9,.72],hr:.95,manschette:o.manschette});beine(o.bein||haut,o.schuh||haut,{ci:NI,r:[1.2,1,1,.8],fl:2.4,fb:1.3,barfuss:o.schuh?null:haut});
  gesicht({E:NE,haut,iris:o.iris||'#2a2a3a',lid:'#1a1418',w:1.15,h:.95,az:1.9,ay:5,schraeg:.05,mund:'hart',mk:-.1,lippe:'#b06a6a',rund:1,braue:haar,bk:-.1});
  g(HD,0);for(const s of S2)kug(3.6,3.4,s*2.4,.8,.5,.8,'#f2a0a0',{n:6,m:3});if(o.sommer){for(const[y,z]of[[3.9,1.5],[3.6,2],[4,2.6],[3.9,-1.5],[3.6,-2],[4,-2.6]])kug(4.2,y,z,.15,.15,.15,o.sommer,{n:4,m:3})}}
 function kerze(o={}){orte([0,-6.4,0],[[1,0,0],[0,1,0],[0,0,1]],()=>{g(WPN,.8);dreh([[-.4,.3],[.3,.35],[.6,1.5,1.5],[.9,1.6,1.6],[1.05,1.2,1.2]],{c:o.halter||'#c9a04a',n:10});rohr([[1.3,.8,0],[1.9,1.4,0],[1.5,2,0]],.2,o.halter||'#c9a04a',4);g(WPN,0);dreh([[1,.55],[3,.5],[3.3,.4]],{c:o.wachs||'#f2ead8',n:8});kug(.45,2.2,0,.25,.5,.25,o.wachs||'#f2ead8',{n:4,m:3});g(WPN,2);dreh([[3.3,.2],[3.9,.5],[4.6,.32],[5.4,.03]],{c:hei(o.flamme||'#ffcf5a',1.6),n:7})})}
 // Schatten: grosse Gestalt hinter ihr mit Kopf, Schultern, langen Armen
 function schatten(c,auge,o={}){const x0=o.x0??-9,SB=o.bone??HIP;g(SB,0);dreh([[-7.2,12,10,x0],[-3,12.5,10.5,x0-.5],[8,12,10,x0-1],[20,11,9.4,x0-.6],[30,8.6,8,x0],[37,4.8,4.8,x0+.4],[39.6,.4,.4,x0+.6]],{c,n:18,e:.95,sh:[.6,1.25]});
  if(o.kopf!==false){g(SB,0);kug(x0+1,31,0,7.6,7.4,8,c,{n:14,m:8});for(const s of S2)kug(x0-1,21,s*9.6,5.4,5,5.4,c,{n:10,m:6})}
  for(let i=0;i<11;i++){const a=i/11*TAU;g(SB,0);rohr([[x0+Math.cos(a)*10,-7,Math.sin(a)*9],[x0+Math.cos(a)*14,-7.2,Math.sin(a)*13],[x0+Math.cos(a)*17,-7.3,Math.sin(a)*16]],[2,1.2,.1],c,5)}
  g(SB,0);for(let i=0;i<8;i++){const a=2.2+i*.6,y=8+i*3;zacke([x0+Math.cos(a)*9,y,Math.sin(a)*9.6],[x0+Math.cos(a)*10.8,y+1.2,Math.sin(a)*11],[x0+Math.cos(a)*11.2,y+3,Math.sin(a)*11.4],.7,c,4)}
  if(o.augen!==false){g(SB,2);for(const[y,z,r]of o.augen||[[31,-3.4,1.5],[31,3.4,1.5],[34.5,0,1],[27.6,-6.2,.9],[27.6,6.2,.9],[35.4,-4.6,.7],[35.4,4.6,.7],[24.6,-7.4,.6],[24.6,7.4,.6]]){const xr=x0+1+Math.sqrt(Math.max(0,1-Math.pow(z/8.4,2)-Math.pow((y-31)/8,2)))*7.6;kug(xr,y,z,r*.7,r*.75,r,hei(auge,1.6),{n:7,m:4});g(SB,0);kug(xr+.3,y,z,r*.3,r*.55,r*.25,'#0a0610',{n:5,m:3});g(SB,2)}}
  if(o.grinsen!==false){g(SB,0);const yz=o.mundY||24.6;for(let i=-4;i<=4;i++){const z=i*1.4,xr=x0+1+Math.sqrt(Math.max(0,1-Math.pow(z/9,2)))*8.2;rohr([[xr,yz+.6+Math.abs(i)*.3,z],[xr+.6,yz-1.4+Math.abs(i)*.3,z+.3]],[.55,.05],'#f2eef8',4);rohr([[xr,yz-2.6+Math.abs(i)*.3,z+.7],[xr+.6,yz-.8+Math.abs(i)*.3,z+.85]],[.5,.05],'#f2eef8',4)}}
  if(o.arm!==null)for(const s of S2){const L=[[x0+2,20,s*12],[x0+9,15,s*14],[x0+13.6,9,s*12.6],[x0+15.6,3,s*9.6]];g(SB,0);rohr(L,[2.8,2.2,1.7,1.2],c,7);const e=L[3];g(SB,0);kug(e[0]+.6,e[1]-.4,e[2],1.8,1.2,1.6,c,{n:7,m:4});g(SB,.3);for(let k=-1.5;k<=1.5;k++)rohr([[e[0]+1,e[1]-.4,e[2]+k*.8],[e[0]+3.4,e[1]-1.4+k*.6,e[2]+k*1.1-s*.6],[e[0]+5,e[1]-4+k*1,e[2]+k*1.2-s*1.8]],[.55,.4,.04],o.kralle||'#a77aff',5)}}
 // 1 NACHTHEMD: Spitzenhemd, Schlafmuetze mit Bommel, blonde Zoepfe, rosa Pantoffeln, Kerze. Schatten mit Hoernern, vielen Augen, Grinsen
 look(NI,1,{mass:NM,weg,bau(C){const haut='#f4dccb',haar='#f0cf78',haar2='#c9a24a',weiss='#f6f3ec',rosa='#f2a8c0';
  kind(haut,weiss,'#ece8e0',haar2,{iris:'#3a3050',kragen:'#ffffff',knoepfe:'#e8a0b8',saum:'#ffffff',zack:(u,i)=>i%2?-.4:0,schuh:rosa,manschette:'#ffffff'});
  for(const f of[FTR,FTL]){g(f,0);for(const s of S2)kug(.6,1.4,s*.5,.3,.9,.25,rosa,{n:5,m:3});kug(2.2,.2,0,.4,.35,.4,'#ffffff',{n:5,m:3})}
  g(HD,0);kappe(NE,[[2.6,.25,2],[4.6,.4,1.6],[6.6,.5,1.25],[8.4,.4,.7],[9.4,.1,0]],haar,{n:18,w:.3});for(const s of S2){rohr([[-1.6,6.6,s*3.8],[-1.8,3,s*4.6],[-1.2,-1,s*4.4],[-.6,-3.8,s*3.8]],[1.2,1.25,1.1,.6],haar2,6);g(HD,.2);kug(-.6,-4.2,s*3.8,.8,.8,.8,'#e06a8a',{n:6,m:3});g(HD,0)}
  g(HD,0);dreh([[7,4.6,4.4,-.4],[8.6,4.4,4.2,-.6]],{c:'#c8d8ff',n:16,auf:1});rohr([[-.6,8.6,0],[-3,11,0],[-5.4,10.6,0],[-6.4,8,0]],[4.2,3,1.8,.8],'#c8d8ff',8);kug(-6.6,7.2,0,1.2,1.2,1.2,'#ffffff',{n:7,m:4});
  kerze();schatten('#130d1c','#b77aff',{bone:SBK});g(SBK,0);for(const s of S2){rohr([[-8,35,s*5],[-8,37.4,s*9],[-7.6,40.6,s*11.6],[-6.8,45.4,s*12.2]],[1.9,1.5,.9,.1],'#241a30',6);for(let k=0;k<3;k++)ringX([-7.9,37+k*1.4,s*(8.4+k*1.3)],1.5-k*.3,.15,'#3a2a4a',8)}}});
 // ======================================================== BEWEGUNG: Rimors Kopf an der Kette, Nells Schatten
 const {add,sub,mul,dot,crs,len,nrm,ap,mm}=W,hat=(t,o)=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.proj&&Wv.proj.some(q=>q.t===t&&q.o===o&&!q.dead),KLEIN=[[1e-4,0,0],[0,1e-4,0],[0,0,1e-4]];
 // Drehung, die Richtung a auf Richtung b bringt (beide Laenge 1)
 const dreheZu=(a,b)=>{const c=dot(a,b),k=crs(a,b),s=len(k);if(s<1e-5){if(c>0)return v=>v;const u=nrm(Math.abs(a[0])<.9?crs(a,[1,0,0]):crs(a,[0,0,1]));return v=>sub(mul(u,2*dot(u,v)),v)}const u=mul(k,1/s);return v=>add(add(mul(v,c),mul(crs(u,v),s)),mul(u,dot(u,v)*(1-c)))};
 // Kopfschwung: Ausholen ueber den Kopf (rechts, hinten, links), Schlag vorn vorbei nach rechts, dann faellt der Kopf zurueck an die Hueste. q Winkel um die Figur, h Hoehe, w Anteil Hand
 const schwung=p=>{const m=p.mv;if(!m||p.act!=='light')return null;const k=p.at,s=Math.max(1,m.s),a=Math.max(1,m.a),r=Math.max(1,m.r);let ps,h,w;
  if(k<s){const u=k/s;ps=90+210*u;h=-.5+1.1*u;w=klemm(u/.5,0,1)}else if(k<s+a){const u=(k-s)/a;ps=300+150*u;h=.6-.8*u;w=1}else{const u=klemm((k-s-a)/r,0,1);ps=450+80*u;h=-.2-.6*u;w=1-u*u*(3-2*u)}
  return{q:ps*Math.PI/180,h,w}};
 const AN=[1.6,1.6,6.4],KC=[3.6,-8.6,8.8];
 {const b0=BEW[RI];BEW[RI]=(art,p,S,w)=>{let Z=b0(art,p,S,w);const g=art==='light'&&schwung(p);if(g&&!hat('a_kopf',p.slot)){Z=Z.slice();const o=W.OFS.R;Z[o]=3+4*Math.cos(g.q);Z[o+1]=7+3*g.h;Z[o+2]=2+4.6*Math.sin(g.q)}return Z}}
 {const z0=D[RI].zusatz;D[RI]=Object.assign(D[RI],{zusatz(x){if(z0)z0(x);const{Mh,hp,p,S}=x,Ah=add(hp,ap(Mh,AN));
   if(hat('a_kopf',p.slot)){x.setz(RK,KLEIN,Ah);return}                                        // der Kopf ist geworfen
   const v0=nrm(ap(Mh,sub(KC,AN)));let d=v0,A=Ah;
   if(!x.lieg){const ph=x.s.ph||0;d=nrm(add(v0,[-(x.vf||0)*.09+Math.sin(x.tk*.05+ph)*.05,0,-(x.vs||0)*.09+Math.sin(x.tk*.037+ph)*.07]));   // pendelt beim Laufen und im Stand
    const g=schwung(p);if(g&&!hat('a_kopf',p.slot)){const ds=nrm([Math.cos(g.q),g.h,Math.sin(g.q)]),u=g.w;d=nrm(add(mul(d,1-u),mul(ds,u)));A=add(mul(Ah,1-u),mul(x.wr,u))}}
   const R=dreheZu(v0,d),F=Mh.map(R);x.setz(RK,F,sub(A,ap(F,AN)))}})}
 {const z0=D[NI].zusatz;D[NI]=Object.assign(D[NI],{zusatz(x){if(z0)z0(x);const{Mh,hp,p}=x;
   if(hat('a_riese',p.slot)){x.setz(SBK,KLEIN,hp);return}                                    // der Schatten ist als Monster aufgestanden
   const ph=x.s.ph||0,F=x.lieg?Mh:mm(Mh,W.rot(Math.sin(x.tk*.031+ph)*.07,Math.sin(x.tk*.047+ph)*.025,Math.sin(x.tk*.023)*.03));x.setz(SBK,F,hp)}})}
 // Bauplaene fuer die Effekte: Rimors Kopf (Mitte 0), Nells Monster (Koerper am Boden, Arm haengt an der Schulter nach unten)
 BAU.kopf=()=>kettenkopf('#9ab8ac','#5a7a70','#7affc8',{kaefig:1,eisen:'#2e3634',haar:'#3a4a46',schein:'#7affc8',bone:0,C:[0,0,0],kette:false});
 BAU.monster=()=>{const c='#130d1c';schatten(c,'#b77aff',{bone:0,x0:0,arm:null});g(0,0);for(const s of S2){rohr([[1,35,s*5],[1,37.4,s*9],[1.4,40.6,s*11.6],[2.2,45.4,s*12.2]],[1.9,1.5,.9,.1],'#241a30',6);for(let k=0;k<3;k++)ringX([1.1,37+k*1.4,s*(8.4+k*1.3)],1.5-k*.3,.15,'#3a2a4a',8)}};
 BAU.arm=()=>{const c='#130d1c',L=[[0,0,0],[2.6,-9,.6],[4.2,-17,0],[4.4,-24,-.4]];g(0,0);kug(0,0,0,4.4,4.6,4.4,c,{n:10,m:6});rohr(L,[3.4,2.8,2.2,1.6],c,8);const e=L[3];kug(e[0]+.4,e[1]-1.4,e[2],2.6,2,2.4,c,{n:8,m:5});
  g(0,.4);for(let k=-1.5;k<=1.5;k++)rohr([[e[0]+1,e[1]-2,e[2]+k*1.1],[e[0]+3.6,e[1]-4.6,e[2]+k*1.5],[e[0]+5.2,e[1]-8.4,e[2]+k*1.7]],[.8,.55,.05],'#a77aff',5);
  g(0,2);for(let i=0;i<3;i++)kug(2.2+i*.6,-6-i*6,1.6+i*.2,.5,.6,.4,hei('#b77aff',1.6),{n:5,m:3})};
})();
 // ======================================================== 15 TOVA und 16 ESKARON
(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,GND,Q,rot,orte,farb,dreh,kug,rohr,umhang,mix}=W;
 const {g,hei,S2,huefte,rumpf}=BKN,{kappe,band,fleck,ov,zacke}=WB,weg=()=>true,TAU=6.28318;
 const ring=(x,y,z,r,d,c,n=12)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;rohr([[x,y+Math.cos(a)*r,z+Math.sin(a)*r],[x,y+Math.cos(b)*r,z+Math.sin(b)*r]],d,c,4)}};
 const D3=s=>[[s,0,0],[0,s,0],[0,0,s]];
 // Gesicht klein, in einem beliebigen Teil (aktuelles W.K). E Mitte und Radien
 function gsicht(E,haut,o={}){kug(E.x,E.y,E.z||0,E.rx,E.ry,E.rz,haut,{n:14,m:9});const z0=E.z||0,f=E.rx;
  kug(E.x+f*.95,E.y-f*.16,z0,f*.16,f*.22,f*.16,o.nase||farb(Q.col(haut),.92),{n:6,m:3});for(const s of S2)kug(E.x-f*.1,E.y,z0+s*E.rz*.95,f*.16,f*.3,f*.13,haut,{n:6,m:3});
  for(const s of S2){const ez=z0+s*f*.4,ey=E.y+f*.12;kug(E.x+f*.78,ey,ez,f*.16,f*.21,f*.18,'#ffffff',{n:7,m:4});const k=W.GL;W.GL=o.irisGl||0;kug(E.x+f*.87,ey,ez,f*.11,f*.16,f*.13,o.iris||'#3a5a7a',{n:6,m:3});W.GL=k;kug(E.x+f*.93,ey,ez,f*.06,f*.08,f*.07,'#0c0808',{n:5,m:3});
   kug(E.x+f*.96,ey+f*.05,ez+s*f*.03,f*.025,f*.03,f*.025,'#ffffff',{n:4,m:3});rohr([[E.x+f*.8,ey+f*.36,z0+s*f*.18],[E.x+f*.8,ey+f*.4+(o.boese?-.1*f:0),z0+s*f*.62]],f*.07,o.braue||'#3a2a1a',3);
   if(o.backe)kug(E.x+f*.72,E.y-f*.32,z0+s*f*.55,f*.15,f*.1,f*.15,o.backe,{n:5,m:3});if(o.farbe)rohr([[E.x+f*.84,E.y-f*.18,z0+s*f*.3],[E.x+f*.62,E.y-f*.26,z0+s*f*.8]],f*.06,o.farbe,3)}
  const m=o.mund||'#8a3a3a';if(o.grinsen)rohr([[E.x+f*.84,E.y-f*.5,z0-f*.3],[E.x+f*.9,E.y-f*.56,z0],[E.x+f*.82,E.y-f*.42,z0+f*.34]],f*.06,m,3);else rohr([[E.x+f*.84,E.y-f*.5,z0-f*.26],[E.x+f*.9,E.y-f*.53,z0],[E.x+f*.84,E.y-f*.5,z0+f*.26]],f*.06,m,3);
  if(o.sommer)for(const[y,z]of[[-.2,.35],[-.25,.5],[-.1,.45],[-.2,-.35],[-.25,-.5],[-.1,-.45]])kug(E.x+f*.88,E.y+y*f,z0+z*f,f*.025,f*.025,f*.025,o.sommer,{n:4,m:3})}
 // ======================================================== TOVA: Baer mit Sattel, Geschirr, Halsband und Zuegeln. Tova groesser und genauer
 const TI=15,TM={zier:false,kk:1,bl:1.05,hh:12,ta:3.6,ha:12.6,kh:11,sh:[9.4,10.6],bm:6,oa:7.8,ua:8.4,hw:4,os:5.4,us:5.8,kn:2.8,ro:6,kl:1,griff:undefined};
 const TE={x:1,y:4.4,z:0,rx:5.8,ry:5.4,rz:5.8};
 function baer(f1,f2,schnauze,o={}){const k=o.kralle||'#2a2a30';g(HIP,0);dreh([[-4.4,7.4,6.4],[-.6,8,7],[3,8.2,7.2]],{c:f2,n:14});
  rumpf(f1,[[-1,8,7],[4,9.4,8.2],[9,9.8,8.4],[13,8.6,7.4],[15.6,5.6,5]],{e:.95});g(CH,0);kug(3.6,5,0,5.6,6.6,6.4,o.bauch||f2,{n:12,m:6});
  g(CH,0);for(let i=0;i<10;i++){const a=1.7+i/9*2.9;rohr([[Math.cos(a)*7.4,15.4,Math.sin(a)*6.4],[Math.cos(a)*9.6,12.6,Math.sin(a)*8.4],[Math.cos(a)*10.2,9.4-(i%2),Math.sin(a)*8.8]],[1.7,1.3,.1],i%2?f1:f2,5)}
  g(CH,0);for(let i=0;i<7;i++){const z=(i-3)*1.6;zacke([7.4,7-Math.abs(i-3)*.3,z],[8.8,4.6,z*1.1],[8.2,2,z*1.1],.9,i%2?f2:o.bauch||f2,4)}
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){g(a,0);dreh([[-1.6,4.4],[2,4.6],[7.8,3.6]],{c:f1,n:11});for(let i=0;i<5;i++){const w=i/5*TAU;zacke([Math.cos(w)*3,6.6,Math.sin(w)*3],[Math.cos(w)*4.6,7.6,Math.sin(w)*4.6],[Math.cos(w)*4.4,9.4,Math.sin(w)*4.4],.8,f2,4)}
   g(f,0);dreh([[-.4,3.6],[4,3.9],[8.4,3.4]],{c:f2,n:11});g(h,0);kug(.6,.4,0,3.6,3,3.6,f1,{n:10,m:5,e:.85});g(h,0);kug(.4,1.6,0,2.4,1.4,2.6,o.ballen||'#3a2a2a',{n:8,m:4});g(h,.4);for(let i=0;i<4;i++)rohr([[2.6,1.6,(i-1.5)*1.6],[4.2,.6,(i-1.5)*1.8],[4.8,-1.4,(i-1.5)*1.8]],[.6,.45,.05],k,5)}
  for(const[t,s_,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){g(t,0);dreh([[-1.6,5],[2.6,5.2],[5.4,4]],{c:f1,n:11});g(s_,0);dreh([[-.4,4],[3,4.2],[5.8,3.6]],{c:f2,n:11});g(f,0);kug(1.4,-1.6,0,4.6,1.8,3.6,f1,{n:10,m:5,e:.8});g(f,.4);for(let i=0;i<4;i++)rohr([[5,-1.6,(i-1.5)*1.6],[6.6,-2.4,(i-1.5)*1.8]],[.55,.05],k,5)}
  // Kopf
  g(HD,0);kug(TE.x,TE.y,0,TE.rx,TE.ry,TE.rz,f1,{n:16,m:9});for(const s of S2)zacke([0,2,s*5],[1,0,s*6.6],[2.6,.6,s*6],1.2,f1,4);
  kug(5.4,2.6,0,3.8,2.7,3.2,schnauze,{n:12,m:6});rohr([[2.4,6,0],[5.6,4.6,0],[7.6,3.8,0]],[2.2,1.8,1.3],schnauze,8);g(HD,1);kug(9,3.6,0,1.25,1.05,1.7,'#141018',{n:8,m:4});
  g(HD,0);kug(5.2,-.2,0,2.6,1,2.3,f2,{n:8,m:4});kug(6,.6,0,2,.6,1.8,'#6a1a2a',{n:8,m:3});kug(6.4,.5,0,1.2,.4,1.1,'#e06a7a',{n:6,m:3});
  for(const s of S2){rohr([[7.1,1.5,s*1.5],[7.3,.2,s*1.5]],[.4,.03],'#f4f1ea',4);rohr([[6.6,-.3,s*1.4],[6.8,.6,s*1.4]],[.3,.03],'#f4f1ea',4);g(HD,0);kug(-.2,9.2,s*4.2,1.7,1.9,1.2,f1,{n:8,m:4});kug(.3,9.1,s*4.3,.9,1.1,.6,o.ohr||schnauze,{n:6,m:3});
   kug(4.4,7.2,s*2.5,1.4,.6,1.3,f2,{n:7,m:3});g(HD,o.augeGl||1);kug(4.9,6.3,s*2.6,.62,.72,.62,o.auge||'#140c0a',{n:6,m:3});if(!o.augeGl){g(HD,2);kug(5.4,6.6,s*2.5,.16,.18,.16,'#ffffff',{n:4,m:3})}g(HD,0)}
  // Halsband mit Ring, Brustgurt, Sattel, Steigbuegelriemen
  const L=o.leder||'#5a3a22',M=o.metall||'#c9a050';g(CH,.2);dreh([[14.2,7.4,6.6],[15.4,6.6,5.8]],{c:L,n:18,auf:1});g(CH,1);for(const s of S2)ring(5.6,14,s*3.2,1,.22,M,8);
  g(CH,.1);for(const s of S2)rohr([[7.6,14.6,s*4],[9.2,8,s*1.2],[8.4,1.6,-s*3.6]],.55,L,5);g(CH,1);kug(9.4,8,0,.9,.9,.9,M,{n:7,m:4});
  g(CH,.2);dreh([[7,9.6,8.4],[8.6,9.8,8.6]],{c:L,n:18,auf:1});
  g(CH,0);kug(-4.6,15.6,0,5.4,1.4,6.4,o.decke||'#8a2a2a',{n:14,m:4});for(const s of S2){g(CH,0);kug(-4.6,13.4,s*6.4,4.6,3,.6,o.decke||'#8a2a2a',{n:10,m:4});g(CH,1);rohr([[-8.6,11,s*6.9],[-.6,11,s*6.9]],.25,M,4)}
  g(CH,.2);kug(-4.8,16.8,0,4,1.2,4.6,L,{n:12,m:4});kug(-1.2,17.8,0,1,1.6,2.4,L,{n:8,m:4});kug(-8.4,18,0,1,2,3.6,L,{n:8,m:4});
  g(CH,.2);for(const s of S2){rohr([[-4.4,16.4,s*5.2],[-1.4,12.6,s*8],[1.6,9.8,s*8.8]],.3,L,4);g(CH,1);ring(1.8,9.4,s*8.8,.9,.25,M,8)}}
 // Tova: Bau in kleiner Einheit um B, wird um 1.75 vergroessert
 function tova(o){const s=1.75,B=[-4.6,17.6,0];orte([B[0]*(1-s),B[1]*(1-s),0],D3(s),()=>tova0(o,B))}
 function tova0(o,B){const[x0,y0]=B,haut=o.haut||'#f0cdb0',R=o.ruest,R2=o.ruest2||R;g(CH,0);
  kug(x0,y0+.8,0,2.3,1.3,2.5,o.hose,{n:10,m:5});dreh([[y0+1.2,2.1,2.3,x0],[y0+3.4,2.3,2.6,x0],[y0+5.4,2.6,2.8,x0],[y0+6.5,1.4,1.6,x0]],{c:R,n:14});g(CH,o.gurtGl??.6);dreh([[y0+1.3,2.25,2.45,x0],[y0+2,2.25,2.45,x0]],{c:o.gurt||'#5a3a22',n:14,auf:1});g(CH,1);kug(x0+2.2,y0+1.65,0,.25,.45,.55,o.metall||'#c9a050',{n:5,m:3});
  for(const s of S2){g(CH,0);rohr([[x0,y0+.7,s*1.5],[x0+3,y0-.3,s*4.1],[x0+4.2,y0-4.2,s*4.7]],[1.15,1,.85],o.hose,6);g(CH,.1);rohr([[x0+4.1,y0-2.4,s*4.6],[x0+4.3,y0-4.4,s*4.8]],[1.05,1.05],o.stiefel||'#3a2618',6);kug(x0+4.8,y0-4.9,s*4.8,1.4,.6,.9,o.stiefel||'#3a2618',{n:7,m:3})}
  if(o.brust)o.brust(x0,y0);
  // Umhang und Schild auf dem Ruecken
  g(CH,0);rohr([[x0-1.6,y0+6,0],[x0-3,y0+3,0],[x0-4.4,y0-.6,0],[x0-5.6,y0-3.4,0]],[2.8,3,3.2,3],o.umhang||R2,8);
  if(o.schild){g(CH,o.schildGl??0);orte([x0-2.4,y0+3.6,.6],rot(0,1.5708,0),()=>{kug(0,0,0,2.6,.35,2.6,o.schild,{n:14,m:4});W.GL=1;ring(0,0,0,0,.01,o.schild,3);kug(0,.35,0,.7,.4,.7,o.metall||'#c9a050',{n:7,m:4})});if(o.schildZ)o.schildZ(x0,y0)}
  // Arme: rechts Lanze, links Zuegel
  g(CH,0);for(const s of S2)kug(x0,y0+5.8,s*2.5,1.1,1,1.1,R2,{n:8,m:4});rohr([[x0,y0+5.6,2.6],[x0+1.2,y0+3.8,3.9],[x0+2.4,y0+6.2,4.4]],[.8,.72,.62],o.arm||R,6);kug(x0+2.5,y0+6.4,4.4,.75,.75,.75,haut,{n:7,m:4});
  rohr([[x0,y0+5.6,-2.6],[x0+1.6,y0+3.6,-3.4],[x0+3.4,y0+3,-1.8]],[.8,.72,.62],o.arm||R,6);kug(x0+3.5,y0+3,-1.7,.72,.72,.72,haut,{n:7,m:4});
  if(o.armband){g(CH,1);for(const p of[[x0+1.9,y0+5.2,4.3],[x0+2.8,y0+3.2,-2.4]])kug(p[0],p[1],p[2],.7,.5,.7,o.armband,{n:7,m:3})}
  g(CH,0);rohr([[x0+3.5,y0+3,-1.7],[x0+5.4,y0+1.4,-2.4],[x0+6.4,y0-1.6,-2.6]],.1,o.gurt||'#3a2618',3);
  const lx=x0+2.5,ly=y0+6.4;g(CH,.2);rohr([[lx-.6,ly-6,4.3],[lx+.9,ly+11,4.6]],.36,o.schaft||'#6a4a2a',6);if(o.wickel){g(CH,0);for(let i=0;i<4;i++)rohr([[lx+.5,ly+5+i*.6,4.1],[lx+.6,ly+5.3+i*.6,5.1]],.4,o.wickel,4)}
  g(CH,o.spitzeGl??1);dreh([[ly+10.6,.8,.55,lx+.9,4.6],[ly+12.2,1.15,.65,lx+.95,4.6],[ly+15.4,.05,.05,lx+1.1,4.6]],{c:o.spitze,n:6});if(o.lanze)o.lanze(lx,ly);
  // Kopf
  const E={x:x0+.3,y:y0+9.2,z:0,rx:2.3,ry:2.5,rz:2.2};g(CH,0);rohr([[x0,y0+6.4,0],[x0+.1,y0+7.4,0]],.9,haut,6);gsicht(E,haut,{iris:o.iris,braue:o.braue,backe:'#f09a9a',sommer:o.sommer,farbe:o.farbe,mund:'#a04a4a'});
  o.haar(E,x0,y0)}
 function zopf(P,r,c,c2){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];for(let k=0;k<3;k++){const t=k/3,q=[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];kug(q[0],q[1],q[2],r*(1-i*.08),r*1.2*(1-i*.08),r*(1-i*.08),(i*3+k)%2?c:c2,{n:6,m:4})}}}
 // ======================================================== ESKARON: lebende Koenige, mehr Schmuck an Thron und Haenden
 const EI=16,EM={zier:false,kk:.84,bl:1,hh:11.4,ta:2.2,ha:9.4,kh:9,sh:[9,10.6],bm:4,oa:9.4,ua:9.8,hw:6.4,os:5.4,us:5.8,kn:2.6,ro:7,kl:1,zwei:undefined,art:undefined};
 function steinhand(c,c2,glut,o={}){const P=o.p||[0,0,0],x=P[0],y=P[1],z=P[2],s=o.s||1;kug(x,y+1.8*s,z,3.4*s,1.9*s,3.8*s,c,{n:10,m:5,e:.7});
  for(let i=0;i<4;i++){const zz=z+(i-1.5)*1.75*s;rohr([[x+2.4*s,y+2*s,zz],[x+5*s,y+2.3*s,zz*1.02],[x+7*s,y+1.2*s,zz*1.04],[x+7.8*s,y-.2*s,zz*1.05]],[1*s,.95*s,.8*s,.55*s],i%2?c:c2,6);W.GL=Math.max(W.GL,.4);kug(x+8*s,y-.3*s,zz*1.05,.55*s,.5*s,.6*s,o.nagel||c2,{n:5,m:3});W.GL=0;
   if(i===1&&o.ring){const k=W.GL;W.GL=1;dreh([[-.5*s,1.15*s,1.15*s,x+4.6*s,zz*1.02],[.5*s,1.15*s,1.15*s,x+4.6*s,zz*1.02]].map(q=>[q[0]+y+2.25*s,q[1],q[2],q[3],q[4]]),{c:o.ring,n:8,auf:1});W.GL=2;kug(x+4.6*s,y+3.5*s,zz*1.02,.5*s,.4*s,.5*s,o.stein||o.ring,{n:6,m:3});W.GL=k}}
  rohr([[x+1,y+1.6*s,z-o.dz*3.6*s],[x+3.2*s,y+1*s,z-o.dz*5.4*s],[x+4.6*s,y-.1*s,z-o.dz*5.8*s]],[1.1*s,.9*s,.6*s],c2,6);
  if(o.reif){const k=W.GL;W.GL=1;dreh([[-.6*s,4*s,4.3*s,x-1.2*s,z],[.6*s,4.1*s,4.4*s,x-1.2*s,z]].map(q=>[q[0]+y+1.8*s,q[1],q[2],q[3],q[4]]),{c:o.reif,n:12,auf:1});W.GL=k}
  if(glut){W.GL=2;rohr([[x-1.6*s,y+3.5*s,z-2*s],[x+.4*s,y+3.6*s,z],[x+1.8*s,y+3.4*s,z+1.6*s]],.22*s,glut,4);W.GL=0}}
 function thron(st,st2,rand,flamme,o={}){
  g(HIP,.3);kug(0,1.2,0,7.2,2.2,9,st,{n:12,m:5,e:.45});g(HIP,.9);dreh([[2.8,7.3,9.1],[3.4,7.4,9.2]],{c:rand,n:16,e:.45,auf:1});g(HIP,.2);kug(3.6,-3.4,0,2.6,4.6,8.2,st2,{n:10,m:5,e:.45});
  g(HIP,.9);kug(6,-3.2,0,.6,2.2,2.2,rand,{n:10,m:5});g(HIP,2);kug(6.5,-3.2,0,.4,1.2,1.2,hei(o.juwel||flamme,1.4),{n:8,m:4});for(const s of S2){g(HIP,.9);kug(6,-3.2,s*5,.4,1,1,rand,{n:7,m:4})}
  if(o.kissen){g(HIP,0);kug(.6,3.6,0,5.6,1,7.4,o.kissen,{n:12,m:4,e:.5});g(HIP,1);for(const s of S2)for(const t of S2)kug(.6+s*5,3.6,t*7,.5,.7,.5,rand,{n:5,m:3})}
  g(HIP,.2);kug(8.6,-.6,0,2.4,1.2,4.2,st2,{n:10,m:4,e:.5});g(HIP,0);kug(8.6,.6,0,2,.6,3.6,o.kissen||st,{n:10,m:4,e:.5});
  g(CH,.3);kug(-6.2,11,0,1.9,13,9.4,st,{n:12,m:7,e:.45});g(CH,.9);kug(-4.4,11,0,.4,11.6,8.2,rand,{n:10,m:6,e:.45});g(CH,.3);kug(-4.1,11,0,.4,10.6,7.2,o.spiegel||st2,{n:10,m:6,e:.45});
  g(CH,.9);kug(-3.9,19.6,0,.5,2.4,2.4,rand,{n:10,m:5});g(CH,2);kug(-3.5,19.6,0,.4,1.5,1.3,hei(o.juwel||flamme,1.5),{n:8,m:4});
  for(let i=0;i<5;i++){const z=(i-2)*4.2,h=i===2?9:i%2?6:7.4;g(CH,.3);rohr([[-6.2,22,z],[-6.2,23+h*.5,z*1.06],[-6,22+h,z*1.1]],[1.9,1.3,.05],st,6);g(CH,.9);dreh([[21.6,2,2,-6.2,z],[22.4,2.1,2.1,-6.2,z]],{c:rand,n:10,auf:1});if(flamme){g(CH,2);for(const[d,f]of[[0,1],[.9,.7]])dreh([[22.5+h*.6,.8*f,.8*f,-6.2+d,z*1.1],[23.6+h*.8,1.3*f,1.3*f,-6.1+d,z*1.1],[25+h,.6*f,.6*f,-6.2+d,z*1.12],[26.6+h*1.1,.04,.04,-6.6+d,z*1.14]],{c:hei(d?'#ffffff':flamme,1.7),n:6})}}
  for(const s of S2){g(CH,.3);kug(1.4,4.6,s*9.6,6.4,1.4,1.7,st,{n:10,m:4,e:.5});g(CH,.9);kug(7,4.6,s*9.6,1.8,1.8,1.9,rand,{n:8,m:4});g(CH,2);kug(8.2,5.8,s*9.6,.5,.6,.6,hei(o.juwel||flamme,1.5),{n:6,m:3});g(CH,.9);rohr([[-4,4.6,s*9.6],[5.6,4.6,s*9.6]],.3,rand,4)}
  for(const[a,f,h,sg]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){g(a,.2);dreh([[-1.4,3.2],[4,3],[9.4,2.6]],{c:st2,n:9,e:.7});g(f,.2);dreh([[0,2.6],[5,2.4],[9.8,2.2]],{c:st,n:9,e:.7});g(f,.9);dreh([[7.6,2.7],[9,2.7]],{c:rand,n:10,auf:1});g(h,0);orte([0,0,0],[[0,1,0],[1,0,0],[0,0,-1]],()=>steinhand(st,st2,o.glut,{p:[-1.4,-3.4,0],s:1.25,dz:-sg,nagel:rand,ring:rand,stein:hei(o.juwel||flamme,1.4)}))}
  for(const[t,s_,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){g(t,.2);dreh([[-1,3.1],[5.4,2.7]],{c:st2,n:9,e:.7});g(s_,.2);dreh([[0,2.7],[5.8,2.4]],{c:st,n:9,e:.7});g(s_,.9);dreh([[4.6,2.6],[5.6,2.6]],{c:rand,n:10,auf:1});g(f,0);steinhand(st,st2,o.glut,{p:[-1,-2.6,0],s:1.25,dz:sg,nagel:rand})}
  if(o.banner){g(CH,.8);rohr([[-6,0,10.6],[-6,33,10.6]],.45,rand,6);kug(-6,33.6,10.6,.9,.9,.9,rand,{n:7,m:4});g(CH,0);W.neuesTeil();const k=Q.col(o.banner);for(let j=0;j<5;j++){const y0=31-j*3,y1=y0-3,w=a=>a*.6;W.dr([-6.4,y0,11],[-6.4-w(j)*.4,y1,11],[-6.4-w(j)*.4+.2,y1,17.2-(j===4?1.6:0)],farb(k,1),farb(k,.9),farb(k,.9));W.dr([-6.4,y0,11],[-6.4-w(j)*.4+.2,y1,17.2-(j===4?1.6:0)],[-6.4,y0,17.2],farb(k,1),farb(k,.9),farb(k,1))}
   g(CH,1);kug(-6.5,25,14.2,.3,1.6,1.6,o.wappen||rand,{n:8,m:4})}}
 // Koenig sitzt. Bau klein, um 1.65 vergroessert
 function koenig(o){orte([.3,1.2,0],D3(1.65),()=>koenig0(o))}
 function koenig0(o){const haut=o.haut,R=o.robe,R2=o.robe2||R,K=o.krone;
  g(HIP,0);kug(1.2,3.4,0,2.8,1.3,2.9,R,{n:10,m:5});for(const s of S2){rohr([[.6,3.8,s*1.4],[4.6,4,s*1.8],[5.4,.4,s*1.9]],[1.3,1.1,.9],o.hose||R,6);g(HIP,.3);kug(6,-.2,s*1.9,1.4,.8,.9,o.schuh||'#3a2a1a',{n:7,m:3});g(HIP,0)}
  g(CH,0);dreh([[0,2.4,2.8],[3,2.6,3],[5.4,2.8,3.2],[6.6,1.6,2]],{c:R,n:14});if(o.bauch){g(CH,0);kug(1.4,2.2,0,2.6,2.6,2.6,R,{n:10,m:6})}
  g(CH,0);dreh([[0,2.5,2.9],[6,2.9,3.3]],{c:R2,n:14,a0:-.32,a1:.32,auf:1});
  g(CH,0);for(let i=0;i<14;i++){const a=i/14*TAU;kug(Math.cos(a)*2.4,6.2,Math.sin(a)*3,1,.8,1,o.kragen||'#f4f0ea',{n:6,m:3})}if(o.punkte){g(CH,0);for(let i=0;i<7;i++){const a=i/7*TAU;kug(Math.cos(a)*3.1,6.4,Math.sin(a)*3.7,.2,.35,.2,o.punktC||'#141014',{n:4,m:3})}}
  g(CH,0);rohr([[-1.6,6,0],[-2.2,3,0],[-2.6,-1,0]],[2.4,2.8,3],o.mantel||R2,7);
  g(CH,1);for(let i=0;i<9;i++){const a=-1.1+i*.275;kug(Math.cos(a)*2.9+.2,5.8-Math.cos(a*1.4)*1.6,Math.sin(a)*3.2,.25,.25,.25,o.kette||'#f2c040',{n:4,m:3})}kug(3.2,3.6,0,.25,.65,.6,o.kette||'#f2c040',{n:6,m:3});g(CH,2);kug(3.4,3.6,0,.15,.35,.3,hei(o.stein,1.4),{n:5,m:3});
  g(CH,0);for(const s of S2)kug(.4,6,s*2.9,1,.9,1,R,{n:7,m:4});
  rohr([[.6,6,2.8],[2.2,3.6,3.7],[4,4.2,3.6]],[.8,.7,.6],R,6);kug(4.1,4.2,3.6,.65,.7,.65,haut,{n:6,m:3});rohr([[.6,6,-2.8],[2,3.6,-3.8],[4,3.4,-3.6]],[.8,.7,.6],R,6);kug(4.1,3.4,-3.6,.65,.7,.65,haut,{n:6,m:3});
  g(CH,1);for(const p of[[4.6,4.4,3.6],[4.6,3.6,-3.6]])kug(...p,.18,.18,.18,o.kette||'#f2c040',{n:4,m:3});
  g(CH,.9);rohr([[4.2,1.4,3.6],[4.4,11.4,5.6]],.35,o.zepter||K,5);kug(4.4,12,5.7,.9,.9,.9,o.zepter||K,{n:7,m:4});g(CH,2);kug(4.4,13.1,5.8,.55,.8,.55,hei(o.stein,1.5),{n:6,m:3});
  g(CH,.9);kug(4.6,4.6,-3.6,1,1,1,o.zepter||K,{n:9,m:5});g(CH,2);kug(4.9,5.2,-3.6,.5,.5,.5,hei(o.stein,1.5),{n:6,m:3});
  const E={x:.4,y:2.9,z:0,rx:2.3,ry:2.6,rz:2.2};g(HD,0);rohr([[0,0,0],[.2,1,0]],1.3,haut,6);gsicht(E,haut,{iris:o.iris,irisGl:o.irisGl,braue:o.braue,backe:o.backe,boese:o.boese,grinsen:o.grinsen,mund:o.mund,nase:o.nase});
  if(o.kopf)o.kopf(E,haut)}
 // ===== Runde 3
 // ESKARON 4 und 5: alter Koenig (Modell von Look 2) in den Farben von Look 1 (Obsidian)
 function altkoenig(c){return{haut:c.haut,robe:c.robe,robe2:c.robe2,krone:c.krone,stein:c.stein,iris:c.iris,irisGl:c.irisGl,braue:c.braue||c.bart,backe:c.backe,nase:c.nase,mund:c.mund||'#8a3a4a',kragen:c.pelz,punkte:1,punktC:c.punktC,bauch:1,mantel:c.mantel,hose:c.hose,schuh:c.schuh,kette:c.kette,zepter:c.zepter,boese:c.boese,
  kopf(E){const B=c.bart,B2=c.bart2;g(HD,0);kug(E.x-.7,E.y+.4,0,2.2,2.3,2.35,B,{n:10,m:6});for(let i=0;i<9;i++){const z=(i-4)*.5;zacke([E.x+1.6,E.y-.9,z],[E.x+2.4,E.y-2.8,z*1.1],[E.x+1.6,E.y-5.4+Math.abs(z)*.8,z*1.2],.55,i%2?B:B2,5)}
   for(const s of S2)rohr([[E.x+2.2,E.y-.5,s*.2],[E.x+2.3,E.y-.8,s*1.3],[E.x+1.9,E.y-.4,s*2.2]],[.35,.3,.12],B,4);
   g(HD,0);kug(0,5.6,0,2.4,1.8,2.4,c.kappe,{n:12,m:6});g(HD,1);dreh([[3.8,2.7,2.6],[5,2.9,2.8]],{c:c.krone,n:16,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU;g(HD,1);rohr([[Math.cos(a)*2.8,4.8,Math.sin(a)*2.7],[Math.cos(a)*2.9,6.8+(i%2?0:.8),Math.sin(a)*2.8]],[.5,.08],c.krone,4);kug(Math.cos(a)*2.9,7+(i%2?0:.8),Math.sin(a)*2.8,.35,.35,.35,c.krone,{n:5,m:3});g(HD,2);kug(Math.cos(a)*2.85,4.4,Math.sin(a)*2.75,.3,.35,.3,hei(i%2?c.stein:c.stein2,1.3),{n:5,m:3})}
   g(HD,0);for(let i=0;i<14;i++){const a=i/14*TAU;kug(Math.cos(a)*2.8,3.7,Math.sin(a)*2.7,.6,.45,.6,c.pelz,{n:5,m:3})}g(HD,2);kug(0,7.9,0,.65,.75,.65,hei(c.stein,1.4),{n:6,m:3})}}}
 // Thronkanone (Eskarons Spezial, effekte3d_neu5.js): Fuss mit Sitz und Lehnen, zwei Lehnenfluegel (klappen nach hinten) und das Rohr (steht als Saeule zwischen den Fluegeln, klappt nach vorn)
 {const st='#2a2530',st2='#1a161e',rand='#c8ccd8',fl='#b46aff',ki='#3a1a4a';
  BAU.thronFuss=()=>{g(0,.3);kug(0,6,0,7.4,2.4,9,st,{n:12,m:5,e:.45});g(0,.9);dreh([[7.6,7.5,9.1],[8.2,7.6,9.2]],{c:rand,n:16,e:.45,auf:1});g(0,.2);kug(3.8,2.6,0,2.4,3.4,8,st2,{n:10,m:5,e:.45});
   g(0,.9);kug(6,2.6,0,.6,2,2,rand,{n:10,m:5});g(0,2);kug(6.5,2.6,0,.4,1.1,1.1,hei(fl,1.4),{n:8,m:4});g(0,0);kug(.6,8.8,0,5.6,1,7.2,ki,{n:12,m:4,e:.5});g(0,1);for(const s of S2)for(const q of S2)kug(.6+s*5,8.8,q*7,.5,.7,.5,rand,{n:5,m:3});
   for(const s of S2){g(0,.3);kug(1,12,s*9.6,6.2,1.4,1.7,st,{n:10,m:4,e:.5});rohr([[1,11,s*9.6],[1,6,s*9]],1.2,st2,6);g(0,.9);kug(6.6,12,s*9.6,1.8,1.8,1.9,rand,{n:8,m:4});g(0,2);kug(7.8,13.2,s*9.6,.5,.6,.6,hei(fl,1.5),{n:6,m:3})}
   for(const s of S2)for(const q of S2){g(0,.2);kug(s*5,1.2,q*7,1.9,1.5,1.9,st2,{n:8,m:4});g(0,.9);for(let i=-1;i<=1;i++)rohr([[s*5+1.4,1,q*7+i*.9],[s*5+3,.2,q*7+i*1.1]],[.45,.05],rand,4)}};
  {const f0=BAU.thronFuss;BAU.thronFuss=()=>{f0();g(0,0);for(const s of S2){steinhand(st,st2,fl,{p:[1.4,11.2,s*9.6],s:.95,dz:s,nagel:rand});steinhand(st,st2,null,{p:[3.6,-.6,s*7],s:.8,dz:s,nagel:rand})}}}   // Steinhaende als Armlehnen und Fuesse wie beim echten Thron
  BAU.thronFluegel=s=>{g(0,.3);kug(-.4,14,s*6,1.6,14,4.2,st,{n:12,m:7,e:.45});g(0,.9);kug(.8,14,s*6,.35,12.6,3.6,rand,{n:10,m:6,e:.45});g(0,.3);kug(1.1,14,s*6,.3,11.6,2.9,st2,{n:10,m:6,e:.45});g(0,2);kug(1.3,20,s*6,.4,1.4,1.2,hei(fl,1.5),{n:8,m:4});
   for(const z of[3.4,8.4]){const h=z<5?9:7;g(0,.3);rohr([[-.4,26,s*z],[-.4,26+h*.5,s*z*1.06],[-.2,26+h,s*z*1.1]],[1.7,1.2,.05],st,6);g(0,.9);dreh([[25.6,1.9,1.9,-.4,s*z],[26.4,2,2,-.4,s*z]],{c:rand,n:10,auf:1});
    g(0,2);for(const[d,f]of[[0,1],[.9,.7]])dreh([[26.5+h*.6,.8*f,.8*f,-.4+d,s*z*1.1],[27.6+h*.8,1.3*f,1.3*f,-.3+d,s*z*1.1],[29+h,.6*f,.6*f,-.4+d,s*z*1.12],[30.6+h*1.1,.04,.04,-.8+d,s*z*1.14]],{c:hei(d?'#ffffff':fl,1.7),n:6})}};
  BAU.thronRohr=()=>{g(0,.2);kug(0,0,0,4.2,4.2,4.2,st2,{n:12,m:7});g(0,.4);dreh([[0,4.4],[4,4.8],[9,4.1],[20,3.6],[26,3.9],[28,4.7],[30,4.3]],{c:st,n:16});g(0,.9);for(const[y,q]of[[5,4.9],[17,3.8],[27.4,4.8]])dreh([[y-.6,q],[y+.6,q]],{c:rand,n:16,auf:1});
   g(0,2);for(let i=0;i<6;i++){const a=i/6*TAU;kug(Math.cos(a)*4.1,11,Math.sin(a)*4.1,.5,.7,.5,hei(fl,1.5),{n:5,m:3})}g(0,0);kug(0,30.2,0,3,.5,3,'#0a0610',{n:12,m:4});g(0,2);kug(0,29.8,0,2.3,.6,2.3,hei(fl,1.6),{n:10,m:4});
   g(0,.9);for(let i=0;i<8;i++){const a=i/8*TAU;rohr([[Math.cos(a)*4,29.4,Math.sin(a)*4],[Math.cos(a)*5.3,32.6+(i%2?0:1.8),Math.sin(a)*5.3]],[.8,.05],rand,5)}}}
 const OB=()=>thron('#2a2530','#1a161e','#c8ccd8','#b46aff',{glut:hei('#b46aff',1.3),banner:'#4a1a6a',wappen:'#c8ccd8',kissen:'#3a1a4a',juwel:'#b46aff'});
 look(EI,4,{mass:EM,weg,bau(C){OB();koenig(altkoenig({haut:'#efd8cc',robe:'#2a1e34',robe2:'#6a3a8a',krone:'#c8ccd8',stein:'#b46aff',stein2:'#e8d8ff',iris:'#7a5aa8',bart:'#f2eef6',bart2:'#d4cede',pelz:'#f4f0f6',kappe:'#5a2a7a',mantel:'#3a1a4a',hose:'#1a1420',schuh:'#c8ccd8',kette:'#c8ccd8',zepter:'#c8ccd8',backe:'#e8a8b8',nase:'#eab4b4'}))}});
 // ESKARON ZU FUSS (Schluessel 'ek'): der Koenig ohne Thron, solange der Thron als Kanone steht, zerstoert ist oder zurueckkommt. Gelaufen wird wie Brakk, der Zepter schlaegt wie dessen Hammer
 {const KO=altkoenig({haut:'#efd8cc',robe:'#2a1e34',robe2:'#6a3a8a',krone:'#c8ccd8',stein:'#b46aff',stein2:'#e8d8ff',iris:'#7a5aa8',bart:'#f2eef6',bart2:'#d4cede',pelz:'#f4f0f6',kappe:'#5a2a7a',mantel:'#3a1a4a',hose:'#1a1420',schuh:'#c8ccd8',kette:'#c8ccd8',zepter:'#c8ccd8',backe:'#e8a8b8',nase:'#eab4b4'});
  const R=KO.robe,R2=KO.robe2,M=KO.mantel||R2,P=KO.kragen||'#f4f0f6',SI='#c8ccd8',ST='#b46aff',haut=KO.haut;
  D.ek=Object.assign({},D[1],{zier:false,kk:.9,bl:1,hh:12.4,ta:2.4,ha:11,kh:15,sh:[8.4,7.4],bm:5,oa:7.4,ua:7.6,hw:4.2,os:6.2,us:6.4,kn:2.4,ro:5.2,kl:24});BEW.ek=BEW[1];
  FIG.ek=C=>{W.K=0;W.GL=0;
   huefte(R,{c2:SI,sch:ST});rumpf(R,[[-1,4.4,3.8],[3,4.8,4],[7,5.4,4.2],[10,5.8,4.3],[11.8,4.8,3.7],[13,2.6,2.4]]);
   rumpf(R2,[[1,4.9,4.1],[6,5.6,4.4],[10,6,4.5],[11.8,5.1,3.9]],{a0:.5,a1:5.78,auf:1});
   g(CH,1);for(let i=0;i<9;i++){const a=-1.1+i*.275;kug(Math.cos(a)*4.6+.4,10.6-Math.cos(a*1.4)*2.4,Math.sin(a)*4.4,.4,.4,.4,SI,{n:4,m:3})}g(CH,2);kug(5.4,6.8,0,.5,1.1,1,hei(ST,1.5),{n:6,m:3});
   rumpf(M,[[-9,7,5.8],[-2,6.6,5.4],[6,6.4,5],[11,6.2,4.8],[12.8,5.2,4.2]],{a0:2,a1:4.28,auf:1});
   g(CH,0);for(let i=0;i<16;i++){const a=i/16*TAU;kug(Math.cos(a)*4.3,12.4,Math.sin(a)*4.6,1.5,1.2,1.5,P,{n:6,m:3})}
   g(HIP,0);WB.rock(HIP,[[2,5,4.4,0],[-4,5.6,5,.3],[-8.6,6.2,5.6,.5],[-10.6,6.6,6,.6]],R2,{a0:.55,a1:5.73,innen:R});
   BKN.arme(R2,R2,haut,{ci:'ek',r:[2.3,1.9,2,1.5],manschette:P,hr:1.5});BKN.beine(KO.hose,KO.schuh,{ci:'ek',sh:.35,r:[2.3,1.9,1.9,1.4]});
   g(WPN,.9);rohr([[0,-10,0],[0,17.6,0]],.5,SI,6);for(const y of[-10.4,-2,8])dreh([[y-.4,.75,.75],[y+.4,.75,.75]],{c:SI,n:8,auf:1});kug(0,19.4,0,1.8,1.8,1.8,SI,{n:9,m:6});
   for(let i=0;i<6;i++){const a=i/6*TAU;rohr([[Math.cos(a)*1.5,20.4,Math.sin(a)*1.5],[Math.cos(a)*1.9,22.8+(i%2?0:.8),Math.sin(a)*1.9]],[.45,.05],SI,4)}g(WPN,2);kug(0,21.6,0,1,1.4,1,hei(ST,1.5),{n:7,m:4});
   orte([0,0,0],D3(1.65),()=>{const E={x:.4,y:2.9,z:0,rx:2.3,ry:2.6,rz:2.2};g(HD,0);rohr([[0,0,0],[.2,1,0]],1.3,haut,6);
    gsicht(E,haut,{iris:KO.iris,irisGl:KO.irisGl,braue:KO.braue,backe:KO.backe,boese:KO.boese,grinsen:KO.grinsen,mund:KO.mund,nase:KO.nase});if(KO.kopf)KO.kopf(E,haut)})};
  W.neu('ek');
  const h0=H3D.hero;H3D.hero=function(p,...r){if(p&&p.ci===16&&typeof NEU5!=='undefined'&&NEU5&&NEU5.fuss&&NEU5.fuss(p)){if(!LC0.ek){LC0.ek=lookC(16);EVO.ek=EVO[16];CHARS.ek=CHARS[16];GROESSE.ek=GROESSE[16]}p.ci='ek';try{return h0.call(this,p,...r)}finally{p.ci=16}}return h0.call(this,p,...r)}}
 // TOVA 6 PANDA: Riesenpanda mit roter Decke und Goldquasten. Tova mit Haarknoten und Goldnadeln, gruene Jacke, Bambuslanze mit Papierlaterne
 look(TI,6,{mass:TM,weg,bau(C){const ws='#f4f2ee',B='#1c1a1e',gold='#e8c060',rt='#c8302a',gr='#3a8a6a';
  baer(ws,B,ws,{leder:'#8a2a2a',metall:gold,decke:rt,bauch:ws,ohr:B,kralle:'#4a4a4a',ballen:'#2a2a2a',auge:'#2a1a10'});
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){g(a,0);dreh([[-1.7,4.55],[2,4.75],[7.9,3.75]],{c:B,n:11});g(h,0);kug(.6,.4,0,3.7,3.1,3.7,B,{n:10,m:5,e:.85})}
  for(const[t,f]of[[THR,FTR],[THL,FTL]]){g(t,0);dreh([[-1.7,5.1],[2.6,5.3],[5.5,4.1]],{c:B,n:11});g(f,0);kug(1.4,-1.6,0,4.7,1.9,3.7,B,{n:10,m:5,e:.8})}
  g(CH,0);dreh([[11.4,8.9,7.7],[13.4,8.1,7.1],[15,6.4,5.6]],{c:B,n:16});
  g(HD,0);for(const s of S2){kug(-.2,9.2,s*4.2,1.9,2.1,1.35,B,{n:8,m:4});kug(4.3,6.2,s*2.7,1.1,1.6,1.3,B,{n:8,m:4})}
  g(CH,1);for(const s of S2)for(let i=0;i<3;i++){rohr([[-1+i*-3.6,11,s*6.9],[-1+i*-3.6,8.6,s*7]],.2,gold,3);kug(-1+i*-3.6,8.2,s*7,.45,.8,.45,rt,{n:5,m:3})}
  tova({haut:'#f2d4b8',ruest:gr,ruest2:'#2a6a50',hose:'#2a2a30',iris:'#3a2a1a',braue:'#1a1414',gurt:gold,metall:gold,armband:gold,spitze:'#dfe3ea',spitzeGl:1,schaft:'#a8b850',wickel:rt,umhang:rt,stiefel:'#2a2a30',sommer:null,
   brust(x,y){g(CH,1);for(let i=0;i<4;i++)kug(x+2.4,y+2+i*1.1,-.6,.2,.3,.3,gold,{n:4,m:3});g(CH,0);rohr([[x+2.2,y+6.2,.4],[x+2.5,y+3,-.6],[x+2.3,y+1.4,-.6]],.22,gold,3);for(let i=0;i<8;i++){const a=i/8*TAU;kug(x+Math.cos(a)*2.3,y+6.2,Math.sin(a)*2.5,.55,.5,.55,'#2a6a50',{n:5,m:3})}
    g(CH,0);rohr([[x+.6,y+1.6,-3],[x+.8,y-.6,-3.2]],[.6,.6],'#a8b850',6);g(CH,0);dreh([[y+.6,.65,.65,x+.7,-3.1],[y+.8,.65,.65,x+.7,-3.1]],{c:'#7a8a30',n:8,auf:1})},
   lanze(lx,ly){const P=t=>[lx-.6+1.5*t,ly-6+17*t,4.3+.3*t];g(CH,0);for(let i=0;i<5;i++){const p=P(.12+i*.18);dreh([[p[1],.42,.42,p[0],p[2]],[p[1]+.3,.42,.42,p[0]+.03,p[2]]],{c:'#7a8a30',n:8,auf:1})}
    const q=P(.9);g(CH,0);rohr([[q[0],q[1],q[2]],[q[0]+.4,q[1]-.4,q[2]+1.6],[q[0]+.4,q[1]-1.8,q[2]+2]],.08,'#3a2a20',3);g(CH,2);kug(q[0]+.4,q[1]-3.2,q[2]+2,1,1.3,1,hei(rt,1.3),{n:9,m:6});g(CH,1);for(const d of[-1,1])dreh([[q[1]-3.2+d*1.25,.55,.55,q[0]+.4,q[2]+2],[q[1]-3.2+d*1.45,.45,.45,q[0]+.4,q[2]+2]],{c:gold,n:8});rohr([[q[0]+.4,q[1]-4.7,q[2]+2],[q[0]+.4,q[1]-5.6,q[2]+2]],[.2,.05],gold,3)},
   haar(E,x,y){const h='#1a1414';g(CH,0);kug(E.x-.6,E.y+.5,0,2.35,2.4,2.4,h,{n:10,m:6});for(let i=0;i<5;i++)zacke([E.x+1.2,E.y+2.1,(i-2)*.75],[E.x+2.1,E.y+1.6,(i-2)*.85],[E.x+2.2,E.y+.8,(i-2)*.95],.35,h,4);for(const s of S2)rohr([[E.x+.6,E.y+1,s*2.2],[E.x+.9,E.y-1.6,s*2.3]],[.5,.15],h,4);
    g(CH,0);kug(E.x-1.4,E.y+3,0,1.5,1.3,1.5,h,{n:9,m:6});g(CH,1);for(const s of S2)rohr([[E.x-2.6,E.y+3.6,s*1.6],[E.x-.2,E.y+2.6,-s*1.2]],.16,gold,3);for(const s of S2)kug(E.x-2.6,E.y+3.6,s*1.6,.3,.3,.3,gold,{n:4,m:3});
    g(CH,0);for(let i=0;i<5;i++){const a=i/5*TAU;kug(E.x-.2+Math.cos(a)*.5,E.y+2.4+Math.sin(a)*.5,2.2,.45,.45,.3,'#f08ab0',{n:5,m:3})}g(CH,1);kug(E.x-.2,E.y+2.4,2.4,.3,.3,.25,gold,{n:4,m:3})}})}});
})();
 // ---------- Schliff fuer die 3D-Angriffe (3 gegen 3, Heldenwahl-Vorschau, Startbildschirm)
 // Legt sich um die Bewegungen eines Helden: beim Ausholen kurz einfedern, im Treffer die Zeit kurz anhalten (Treffer-Halt),
 // dabei in die Huefte sacken; danach holt der Ausklang die Zeit wieder auf, die Gesamtdauer bleibt gleich.
 // halt: wie langsam die Zeit im Treffer laeuft (0..1), dip: Einfedern beim Ausholen, tief: Absacken im Treffer. Erben (12 von 4) bekommen eigene Eintraege
 const SCHLIFF={0:{halt:.3,dip:1,tief:1.3},4:{halt:.3,dip:1.1,tief:1.2},12:{halt:.32,dip:.9,tief:1.1},
  1:{halt:.45,dip:1.3,tief:1.4},ek:{halt:.45,dip:1,tief:1.1},16:{halt:.5,dip:.4,tief:.5},   // Brakk hat schon eigenes Halten: sanfter; Eskaron auf dem Thron nur angedeutet
  8:{halt:.3,dip:1,tief:1},13:{halt:.35,dip:.8,tief:.9},9:{halt:.35,dip:.8,tief:.9},14:{halt:.35,dip:.7,tief:.8},11:{halt:.3,dip:1.3,tief:1.5},15:{halt:.32,dip:1.1,tief:1.2},
  2:{halt:.28,dip:1.3,tief:1.4},3:{halt:.35,dip:.9,tief:.8},5:{halt:.45,dip:.5,tief:.6},6:{halt:.35,dip:.8,tief:.9},7:{halt:.38,dip:.7,tief:.9},10:{halt:.4,dip:.6,tief:.6}};   // wild, flink, ruhig, Fechterin, Gleve, Taenzerin
 const ANG={light:1,heavy:1,special:1};
 for(const c in SCHLIFF){const ci=isNaN(+c)?c:+c,o=SCHLIFF[ci],b0=BEW[ci];if(!b0||b0.schliff)continue;const O=W.OFS;
  const f=(art,p,S,w)=>{const m=p.mv,k=p.at;if(!m||!ANG[art]||typeof k!=='number')return b0(art,p,S,w);
   const s=m.s||1,e=s+(m.a||0)+(m.r||0),h0=s+.6,HL=2.4;let k2=k;
   if(e>h0+HL+2&&k>h0){if(k<h0+HL)k2=h0+(k-h0)*o.halt;else k2=h0+HL*o.halt+(k-h0-HL)*(e-h0-HL*o.halt)/(e-h0-HL)}
   let Z;p.at=k2;try{Z=b0(art,p,S,w)}finally{p.at=k}
   if(!Z)return Z;Z=Z.slice();
   if(k<s)Z[O.H+1]-=o.dip*Math.sin(Math.PI*klemm(k/s,0,1));                       // einfedern beim Ausholen
   const d=k-s;if(d>=0&&d<7)Z[O.H+1]-=o.tief*Math.sin(Math.PI*d/7)*(d<1.5?d/1.5:1);   // im Treffer kurz in die Huefte sacken
   return Z};
  f.schliff=1;BEW[ci]=f}
 return{BASIS,BAU}})();
