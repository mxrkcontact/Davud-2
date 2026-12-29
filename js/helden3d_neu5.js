// Fallen Thrones - NEUE 3D-HELDEN 12 bis 16: Gretje, Rimor, Nell, Tova, Eskaron. Figur und Masse, die Bewegungen leihen sie von einem verwandten Helden (BASIS). Nur Bild, nie Spielregel
const H3F=(()=>{
 const W=H3N.W,{CRE,Q,klemm,D,FIG,BEW}=W,WB=W.WB;
 const BASIS={12:4,13:8,14:9,15:11,16:1};
 function look(ci,nr,o){const b=BASIS[ci];D[ci]=Object.assign({},D[b],o.mass||{});BEW[ci]=BEW[b];FIG[ci]=C=>{W.K=0;W.GL=0;o.bau(C)};W.neu(ci)}
 // Kleine Helfer: Knochen und Glanz setzen, Farbe aufhellen, Rumpf als Profil auf CH
const BKN=(()=>{
 const W=H3N.W,{CH,Q,farb,dreh}=W;
 const S2=[-1,1],g=(b,gl=0)=>{W.K=b;W.GL=gl},hei=(c,f)=>farb(Q.col(c),f);
 function rumpf(c,P,o={}){g(CH,o.gl||0);dreh(P,{c,n:o.n||16,e:o.e||.92,a0:o.a0,a1:o.a1,auf:o.auf,sh:o.sh})}
 return{g,hei,S2,rumpf}})();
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
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,Q,rot,orte,dreh,kug,rohr,mix}=W,WB=W.WB;
 const {TAU,S2,K,G,ton,cos,sin,GOLD,LEDER2,zacke,arme,beine,guertel,rumpf,cape}=ALT,weg=()=>true,g=(b,gl=0)=>{W.K=b;W.GL=gl};
 const RK=W.ZUS+2,SBK=W.ZUS+3;   // eigene Knochen: Rimors Kopf an der Kette, Nells Schatten
 const ringX=(p,r,d,c,n=8)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;rohr([[p[0],p[1]+cos(a)*r,p[2]+sin(a)*r],[p[0],p[1]+cos(b)*r,p[2]+sin(b)*r]],d,c,4)}};
 const ringZ=(p,r,d,c,n=8)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;rohr([[p[0]+sin(a)*r,p[1]+cos(a)*r,p[2]],[p[0]+sin(b)*r,p[1]+cos(b)*r,p[2]]],d,c,4)}};
 // ======================================================== RIMOR: Smaragdkoenig, gruene Ruestung mit Gold, Purpurumhang, kleines Seelenfeuer auf dem Halsstumpf, Kopf mit Bart und Krone in der rechten Hand
 const RI=13,RM={zier:false,kk:.9,bl:1.12,hh:12.8,ta:3,ha:11.4,kh:17,sh:[9.4,9.6],bm:5.8,oa:7.2,ua:7.4,hw:4,os:6,us:6.3,kn:2.6,ro:5.6,kl:1,tuch:{x:-5.4,y:10.8,b:7.4,w:1.15,l:6.8,d:6.4}};
 const HA=[0,0,0],HK=[4.8,-6.6,-.4];   // Kette beginnt an der Faust (HA), Mitte des Kopfes HK
 // Kopf an der Kette: o haut, bart, haar, auge, eisen, reif (Krone), bone, C Mitte, kette
 function kettenkopf(o){const C=o.C||HK,r=4.2,KB=o.bone??RK,B=[C[0]-.6,C[1]+r+.6,C[2]];
  if(o.kette!==false){K(KB);G(.9);for(let i=0;i<=4;i++){const t=i/4,p=[mix(HA[0],B[0],t),mix(HA[1],B[1],t),mix(HA[2],B[2],t)];(i%2?ringX:ringZ)(p,.9,.3,o.eisen,6)}}
  K(KB);G(0);const E={x:C[0],y:C[1],z:C[2],rx:r,ry:r*1.08,rz:r*.95};kug(E.x,E.y,E.z,E.rx,E.ry,E.rz,o.haut,{n:14,m:9,sh:[.85,1.08]});kug(E.x+r*.95,E.y-.4,E.z,.6,.9,.55,ton(o.haut,.9),{n:6,m:3});
  for(const s of S2){G(0);kug(E.x+r*.62,E.y+.5,E.z+s*1.5,.9,.95,.9,'#0c1210',{n:6,m:3});G(2);kug(E.x+r*.78,E.y+.5,E.z+s*1.5,.42,.55,.5,ton(o.auge,1.7),{n:6,m:3});G(0);(o.bone===undefined?W.brau:(s,f)=>f())(s,()=>rohr([[E.x+r*.95,E.y+1.6,E.z+s*.4],[E.x+r*.85,E.y+2.2,E.z+s*1.5],[E.x+r*.68,E.y+2,E.z+s*2.6]],[.5,.45,.15],o.bart,4))}
  G(0);kug(E.x-.7,E.y+1.6,E.z,r*1.02,r*.78,r,o.haar,{n:12,m:7,sh:[.65,1.1]});for(let i=0;i<5;i++)zacke([E.x-1,E.y+2,E.z+(i-2)*1.4],[E.x-2.8,E.y+1,E.z+(i-2)*1.6],[E.x-3.8,E.y-2.8,E.z+(i-2)*1.7],.8,o.haar,4);
  for(let i=0;i<7;i++){const z=(i-3)*.75,l=6.6-Math.abs(i-3)*1;rohr([[E.x+r*.75,E.y-1.4,E.z+z],[E.x+r*1.02,E.y-3.4,E.z+z*1.1],[E.x+r*.7,E.y-1.6-l,E.z+z*1.2]],[.85,.75,.05],i%2?o.bart:ton(o.bart,.84),5)}
  for(const s of S2)rohr([[E.x+r*.98,E.y-1,E.z+s*.2],[E.x+r*.95,E.y-1.3,E.z+s*1.5],[E.x+r*.75,E.y-2.6,E.z+s*2.4]],[.45,.38,.08],o.bart,4);
  G(1);dreh([[C[1]+2.4,r*.98,r*.92,C[0]-.2,C[2]],[C[1]+3.4,r*.96,r*.9,C[0]-.3,C[2]]],{c:o.reif,n:12,auf:1});for(let i=0;i<5;i++){const a=-1.3+i*.65;rohr([[C[0]-.2+cos(a)*r*.98,C[1]+3.2,C[2]+sin(a)*r*.92],[C[0]-.2+cos(a)*r,C[1]+6.4+(i%2?0:1.4),C[2]+sin(a)*r*.95]],[.8,.05],o.reif,4)}}
 // Seelenfeuer auf dem Halsstumpf, klein gebaut und um .62 verkleinert
 function seele(c,c2){orte([0,-1,0],[[.62,0,0],[0,.5,0],[0,0,.62]],()=>{K(HD);G(2);dreh([[-1,4.2],[1.2,4.8],[3.2,4.2],[5.4,2.6],[7.6,1.2],[9.8,.03,.03,-1.4]],{c:ton(c,1.45),n:10});dreh([[1.4,2.6],[3.6,2.2],[5.6,1],[7,.03,.03,-.6]],{c:ton(c2,1.7),n:8});
  for(let i=0;i<6;i++){const a=i*1.05+.3,h=i%2?7:9.4;dreh([[1.6,1.3,1.3,cos(a)*3,sin(a)*3],[4,1,1,cos(a)*4.2-.4,sin(a)*4.2],[h,.03,.03,cos(a)*3.6-1.4,sin(a)*3.6]],{c:ton(i%2?c2:c,1.5),n:5})}
  G(2);for(const s of S2)kug(2.8,3.4,s*1.3,.8,.5,.55,ton(c2,1.8),{n:6,m:3})})}
 // Ruestung: o st, st2, rand, geist, tuch (Waffenrock), wappen
 function koerper(o){const f=1,F=.68;
  K(HIP);G(.5);dreh([[-3.6,5.4,6.4],[-.5,6,7],[3.4,6,7]],{c:o.st2,n:12});guertel(LEDER2,o.rand,{y:.2,rx:6.2,rz:7.2});K(HIP);G(2);kug(6.4,1.4,0,.5,1,1,ton(o.geist,1.4),{n:6,m:3});
  for(const[a0,a1]of[[-.6,.6],[.9,1.9],[-1.9,-.9]]){K(HIP);G(.85);dreh([[0,6.4,7.4],[-3,6.9,7.9],[-5.6,7.2,8.2]],{c:o.st,n:6,a0,a1});G(1);dreh([[-5.6,7.25,8.25],[-6.4,7.3,8.3]],{c:o.rand,n:6,a0,a1})}
  K(HIP);G(0);dreh([[0,5.9,6.9],[-4,6.4,7.4],[-9,6.8,7.8]],{c:o.tuch,n:6,a0:-.42,a1:.42});G(1);dreh([[-9,6.85,7.85],[-9.8,6.9,7.9]],{c:o.rand,n:6,a0:-.42,a1:.42});
  const RU=[[-2,6.2,7.2],[1.4,7.3,8.2],[5,7.7,8.9],[8.6,7.3,9.1],[11,5.5,7.3],[12.4,3.4,4.2]];
  rumpf(o.st,RU,{gl:.9,n:16});K(CH);G(1);dreh([[8.8,7.45,9.25],[9.8,7.2,9]],{c:o.rand,n:16,auf:1});dreh([[-1.4,6.5,7.5],[-.4,6.9,7.9]],{c:o.rand,n:16,auf:1});
  G(.85);for(let i=0;i<3;i++)dreh([[.6+i*1.4,6.95+i*.18,7.95+i*.15],[1.2+i*1.4,7.15+i*.18,8.15+i*.15]],{c:o.st2,n:14,a0:-1.1,a1:1.1,auf:1});
  K(CH);G(1);for(const s of S2)rohr([[7.8,9,s*.2],[8.1,5.4,s*2.4],[7.4,1.6,s*.3]],.35,o.rand,4);G(2);kug(8.2,6.2,0,.5,1.6,1.3,ton(o.geist,1.5),{n:8,m:4});kug(8.4,6.2,0,.3,.9,.3,'#0a1a14',{n:5,m:3});
  // Halsring, aus dem das Feuer steigt
  K(CH);G(.9);dreh([[11.4,5,6],[12.8,4.6,5.4],[13.8,4.2,4.6]],{c:o.st,n:14,auf:1});G(1);dreh([[13.6,4.3,4.7],[14.2,4.4,4.8]],{c:o.rand,n:14,auf:1});G(1);for(let i=0;i<8;i++){const a=i/8*TAU;kug(cos(a)*5.2,12.4,sin(a)*5.8,.45,.45,.45,o.rand,{n:5,m:3})}
  // Schulterplatten in drei Lagen, Nieten
  for(const[a,s]of[[UAR,1],[UAL,-1]]){K(a);G(.85);dreh([[-3.4,2.8,3.2,0,s*.8],[-1.8,5.4,5.6,0,s*1],[.8,6.1,6.2,0,s*1.2],[2,5.8,5.9,0,s*1.2]],{c:o.st,n:10,e:.85});G(1);dreh([[1.2,6.3,6.4,0,s*1.2],[2.2,6.1,6.2,0,s*1.2]],{c:o.rand,n:10,e:.85,auf:1});
   G(.85);for(let l=0;l<2;l++)dreh([[2.4+l*1.6,5.7-l*.4,5.8-l*.4,0,s*1.2],[3.6+l*1.6,5.4-l*.4,5.5-l*.4,0,s*1.2]],{c:l?o.st:o.st2,n:10,e:.85,auf:1});G(1);for(const q of[-1,0,1])kug(q*3.8,-1.2,s*(5.4-Math.abs(q)*1.3),.75,.75,.75,o.rand,{n:5,m:3})}
  // Arme mit Handschuhen und Geisterketten
  for(const[a,fa,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){K(a);G(.5);kug(0,.7,0,3.7,3.3,3.7,o.st2,{n:9,m:4});dreh([[1,3.2],[4,3.4],[7.4,2.7]],{c:o.st2,n:9});
   K(fa);G(.85);dreh([[-.6,2.8],[2.6,3]],{c:o.st2,n:8});dreh([[.6,3.4],[2,4.4],[7.4,4]],{c:o.st,n:10,e:.9});G(1);dreh([[1.4,4.7],[2.8,4.7]],{c:o.rand,n:10});
   if(W.fein>=1){G(2);for(let i=0;i<3;i++)(i%2?ringX:ringZ)([3.6,3.4+i*1.4,0],.75,.22,ton(o.geist,1.3),6)}
   K(h);G(.9);kug(0,4.2,0,5.2*F,4.8*F,5.5*F,o.st,{n:10,m:6,e:.72});G(1);dreh([[-1.6,4.4*F,4.6*F],[.4,4.7*F,4.9*F]],{c:o.rand,n:12,e:.9});G(.9);for(let i=0;i<4;i++)kug(0,8.2*F,(i-1.5)*2.8*F,2.4*F,1.8*F,1.4*F,i%2?o.st:ton(o.st,1.15),{n:6,m:4,e:.8});orte([2.4,4.4,-s*5.2*F],rot(s*.5,0,-s*.4),()=>kug(0,0,0,2*F,3.2*F,1.8*F,o.st,{n:7,m:4,e:.85}));
   G(1);for(let i=0;i<4;i++)kug(2.2*F,8.6*F,(i-1.5)*2.8*F,.5,.5,.5,o.rand,{n:4,m:3})}
  // Beine: Beinschienen, goldene Kniekacheln, Eisenschuhe
  for(const[t,s,ft]of[[THR,SHR,FTR],[THL,SHL,FTL]]){K(t);G(.6);dreh([[-1,3.9],[2,4.2],[6.2,3.4]],{c:o.st2,n:9});K(s);G(1);kug(.2,0,0,3.4,3.2,3.4,o.rand,{n:8,m:4});G(.9);dreh([[1,3.4],[3,3.9],[6.2,3.4]],{c:o.st,n:10});
   K(ft);G(.9);dreh([[-2.6,5,3.4,1.5],[-1.5,5.2,3.6,1.5],[.6,3.8,3.2,.6],[2.4,3.1,3.1,0]],{c:o.st,n:12,e:.85});G(1);dreh([[-2.5,5.1,3.5,1.5],[-1.9,5.25,3.65,1.5]],{c:o.rand,n:12,e:.85,auf:1})}}
 const RKO={haut:'#a8c8bc',bart:'#e8efe8',haar:'#c8d4cc',auge:'#6affc0',eisen:'#3a4440',reif:GOLD};
 look(RI,1,{mass:RM,weg,bau(C){const geist='#6affc0';koerper({st:'#4f8a7a',st2:'#2a4a44',rand:GOLD,geist,tuch:'#5a2a7a'});seele(geist,'#e0fff0');kettenkopf(RKO);cape('#4a2268','#22102e',GOLD)}});
 // ======================================================== NELL: Kind im weissen Nachthemd mit blonden Zoepfen, hellblauer Muetze und Laterne. Dahinter der fast schwarze Schatten mit Geweih, violetten Augen und Grinsen
 const NI=14,NM={zier:false,kk:1,bl:.86,hh:8.8,ta:1.6,ha:6.4,kh:12,sh:[5.2,4.2],bm:3,oa:3.8,ua:4,hw:2,os:3.8,us:4,kn:1.4,ro:3,kl:6,griff:-1};
 function kind(o){K(HIP);G(0);dreh([[-1.6,2.9,2.6],[1.6,2.8,2.5]],{c:o.kleid,n:12});
  rumpf(o.kleid,[[-.6,2.9,2.5],[2.4,3.1,2.7],[4.6,3.5,2.9],[5.8,2.7,2.3],[6.6,1.5,1.5]],{n:12});
  K(CH);G(0);for(let i=0;i<10;i++){const a=i/10*TAU;kug(cos(a)*2.4+.2,5.9,sin(a)*2.3,.9,.5,.9,o.kragen,{n:5,m:3})}
  K(CH);G(.6);for(let i=0;i<3;i++)kug(3.3,1.6+i*1.4,0,.3,.38,.38,o.knoepfe,{n:5,m:3});
  K(HIP);G(0);const RL=6.6;dreh([[1,3,2.7],[-2,3.9,3.5],[-4.6,4.6,4.1],[-RL,5,4.5]],{c:o.kleid2,n:14,auf:1,sh:[.86,1.06]});
  K(HIP);G(0);for(let i=0;i<14;i++){const a=i/14*TAU;kug(cos(a)*5,-RL+.1,sin(a)*4.5,.8,.5,.8,o.saum,{n:5,m:3})}
  arme({ci:NI,arm:o.kleid,unter:o.haut,ell:o.kleid,hand:o.haut,f:.46,hf:.52,reif:o.manschette});
  beine({ci:NI,hose:o.haut,stiefel:o.schuh,f:.42,fs:.52,schuh:o.schuh,sohle:ton(o.schuh,.7)});
  for(const f of[FTR,FTL]){K(f);G(0);kug(2.2,.4,0,.7,.6,.7,o.bommel,{n:6,m:3})}
  // Kopf mit grossen runden Augen
  const E={x:.3,y:4.8,z:0,rx:4.3,ry:4.5,rz:4.1};K(HD);G(0);kug(E.x,E.y,0,E.rx,E.ry,E.rz,o.haut,{n:16,m:10,sh:[.93,1.05]});kug(E.x+1.4,E.y-2.8,0,2.4,1.5,2.4,o.haut,{n:8,m:4});kug(E.x+E.rx-.15,E.y-.9,0,.42,.45,.45,ton(o.haut,.93),{n:6,m:3});
  for(const s of S2){kug(-.3,E.y-.2,s*(E.rz-.1),.7,1.1,.5,o.haut,{n:6,m:3});WB.auge(E,s,{z:1.6,y:E.y+.2,w:1.05,h:1.2,iris:o.iris,schraeg:.12,lid:'#2a1a20'});G(0);WB.fleck(E,WB.ov(s*2.6,E.y-1.6,.75,.45,6),.16,'#f0a0a0');
   G(0);W.brau(s,()=>rohr([[E.x+E.rx-.4,E.y+2.1,s*.7],[E.x+E.rx-.7,E.y+2.4,s*1.8],[E.x+E.rx-1.4,E.y+2.2,s*2.8]],[.25,.3,.12],o.braue,4))}
  G(0);WB.band(E,[-1,0,1].map(u=>[u*.8,E.y-2.4+u*u*.25]),[-1,0,1].map(u=>[u*.8,E.y-2.7+u*u*.1]),.22,'#a04a50');
  // Haar: blonde Zoepfe mit Schleifen, Schlafmuetze mit Bommel
  K(HD);G(0);WB.kappe(E,[[2.6,.3,2],[4.8,.45,1.6],[6.8,.5,1.25],[8.6,.4,.7],[9.4,.1,0]],o.haar,{n:16,w:.3});
  for(const s of S2){rohr([[-1.6,6.4,s*3.8],[-1.8,3,s*4.6],[-1.2,-1,s*4.4],[-.6,-3.6,s*3.8]],[1.3,1.2,1,.6],o.haar2,6);G(0);kug(-.6,-3.8,s*3.8,.8,.8,.8,'#e06a8a',{n:5,m:3})}
  G(0);dreh([[7.2,4.7,4.5,-.4],[8.8,4.4,4.2,-.6]],{c:o.muetze,n:14,auf:1});rohr([[-.6,8.8,0],[-3,11.2,0],[-5.6,10.8,0],[-6.6,8,0]],[4.2,3,1.8,.8],o.muetze,7);kug(-6.8,7.2,0,1.2,1.2,1.2,'#ffffff',{n:6,m:4})}
 // Laterne auf WPN (die Hand haelt sie, griff -1)
 function laterne(fl){orte([0,-1,0],null,()=>{K(WPN);G(1);rohr([[0,0,0],[0,3,0]],.25,GOLD,4);dreh([[3,1.9],[3.6,2.1]],{c:GOLD,n:8});dreh([[8.4,2.1],[9,1.7],[9.8,.4]],{c:GOLD,n:8});
  G(2);kug(0,6,0,1.7,2.4,1.7,ton(fl,1.4),{n:8,m:4});G(1);for(let i=0;i<4;i++){const a=i/4*TAU+.4;rohr([[cos(a)*2,3.4,sin(a)*2],[cos(a)*2,8.6,sin(a)*2]],.2,GOLD,4)}})}
 // Schatten: o c Farbe, c2 Kante, horn, auge, zahn, kralle, augen [[y,z,r]], bone, x0, arme
 const NS={c:'#16101f',c2:'#2c2140',horn:'#2e2440',auge:'#b77aff',zahn:'#f2eef8',kralle:'#a77aff',augen:[[31,-3.4,1.5],[31,3.4,1.5],[34.5,0,1],[27.6,-6.2,.9],[27.6,6.2,.9],[35.4,-4.6,.7],[35.4,4.6,.7],[24.6,-7.4,.6],[24.6,7.4,.6]]};
 function schatten(o){const x0=o.x0??-9,c=o.c,c2=o.c2,KB=o.bone??SBK,hy=31;orte([x0,0,0],null,()=>{K(KB);G(.15);
  dreh([[-7.4,8,7,0],[-4,11,9.6,-.5],[4,12,10.4,-1],[14,11.4,9.8,-.8],[24,9.6,8.4,-.3],[30,6.4,6,0],[33,2.4,2.4,.4]],{c,n:14,sh:[.7,1.15]});
  for(let i=0;i<10;i++){const a=i/10*TAU;rohr([[cos(a)*9,-6.6,sin(a)*8],[cos(a)*13,-7,sin(a)*12],[cos(a)*16,-7.2,sin(a)*15]],[2.2,1.3,.1],i%2?c:c2,5)}
  for(const q of S2)kug(-.4,22,q*9.8,5.6,5,5.6,c,{n:9,m:5});kug(.6,hy,0,7.4,7.2,7.8,c,{n:12,m:7,sh:[.75,1.1]});
  // Geweih mit leuchtenden Spitzen
  for(const q of S2){G(.45);rohr([[-1,hy+5,q*4],[-2.4,hy+11,q*7],[-3,hy+17,q*9.6]],[1.5,1.1,.2],o.horn,6);rohr([[-2.2,hy+10,q*6.6],[1.4,hy+14,q*9]],[.9,.15],o.horn,5);rohr([[-2.8,hy+14.4,q*8.4],[-6.4,hy+17,q*10.4]],[.8,.1],o.horn,5);G(2);kug(-3,hy+17,q*9.6,.6,.6,.6,ton(o.auge,1.5),{n:5,m:3});kug(1.4,hy+14,q*9,.5,.5,.5,ton(o.auge,1.5),{n:5,m:3})}
  // viele Augen und Grinsen
  G(2);for(const[y,z,r]of o.augen){const xr=1.2+Math.sqrt(Math.max(0,1-((y-hy)/8)**2-(z/8.4)**2))*7.2;kug(xr,y,z,r*.6,r,r,ton(o.auge,1.6),{n:6,m:3});G(0);kug(xr+r*.3,y,z,r*.35,r*.5,r*.25,'#0a0610',{n:4,m:2});G(2)}
  G(0);for(let i=-4;i<=4;i++){const z=i*1.3,xr=1.6+Math.sqrt(Math.max(0,1-(z/9)**2))*6.4,y=hy-4.2+Math.abs(i)*.3;zacke([xr,y+.5,z],[xr+.8,y-.6,z],[xr+.6,y-1.8+Math.abs(i)*.1,z],.55,o.zahn,4)}
  // lange Arme mit Krallen
  if(o.arme!==false)for(const q of S2){const L=[[1,20,q*12],[8,15,q*14],[12.6,9,q*12.6],[14.6,3,q*9.6]];G(.15);rohr(L,[3,2.4,1.9,1.3],c,7);const e=L[3];kug(e[0]+.6,e[1]-.4,e[2],2.2,1.8,2,c,{n:7,m:4});G(.5);for(let k=-1;k<=1;k++)rohr([[e[0]+1.4,e[1]-1,e[2]+k*1.1],[e[0]+3.4,e[1]-3.6,e[2]+k*1.4],[e[0]+4.4,e[1]-6.4,e[2]+k*1.5]],[.7,.5,.05],o.kralle,5)}})}
 look(NI,1,{mass:NM,weg,bau(C){kind({haut:'#f4dccb',haar:'#f0cf78',haar2:'#c9a24a',kleid:'#f6f3ec',kleid2:'#ece8e0',kragen:'#ffffff',knoepfe:'#e8a0b8',saum:'#ffffff',schuh:'#f2a8c0',bommel:'#ffffff',manschette:'#ffffff',iris:'#3a3050',braue:'#c9a24a',muetze:'#c8d8ff'});
  laterne('#ffd86a');schatten(NS)}});
 // ======================================================== BEWEGUNG: Rimors Kopf an der Kette in der Hand, Nells Schatten
 const {add,sub,mul,dot,crs,len,nrm,ap,mm}=W,hat=(t,o)=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.proj&&Wv.proj.some(q=>q.t===t&&q.o===o&&!q.dead),KLEIN=[[1e-4,0,0],[0,1e-4,0],[0,0,1e-4]];
 // Drehung, die Richtung a auf Richtung b bringt (beide Laenge 1)
 const dreheZu=(a,b)=>{const c=dot(a,b),k=crs(a,b),s=len(k);if(s<1e-5){if(c>0)return v=>v;const u=nrm(Math.abs(a[0])<.9?crs(a,[1,0,0]):crs(a,[0,0,1]));return v=>sub(mul(u,2*dot(u,v)),v)}const u=mul(k,1/s);return v=>add(add(mul(v,c),mul(crs(u,v),s)),mul(u,dot(u,v)*(1-c)))};
 // Kopfschwung: Ausholen ueber den Kopf (rechts, hinten, links), Schlag vorn vorbei nach rechts, dann haengt der Kopf wieder an der Faust. q Winkel um die Figur, h Hoehe, w Anteil Hand
 const schwung=p=>{const m=p.mv;if(!m)return null;const e=typeof AG3!=='undefined'&&AG3&&AG3.kopf(p);if(e)return e;if(p.act!=='light')return null;const k=p.at,s=Math.max(1,m.s),a=Math.max(1,m.a),r=Math.max(1,m.r);let ps,h,w;
  if(k<s){const u=k/s;ps=90+210*u;h=-.5+1.1*u;w=klemm(u/.5,0,1)}else if(k<s+a){const u=(k-s)/a;ps=300+150*u;h=.6-.8*u;w=1}else{const u=klemm((k-s-a)/r,0,1);ps=450+80*u;h=-.2-.6*u;w=1-u*u*(3-2*u)}
  return{q:ps*Math.PI/180,h,w}};
 const HG=[.6,-2.6,1.2];   // Anker an der rechten Faust, vom Handgelenk aus
 {const b0=BEW[RI];BEW[RI]=(art,p,S,w)=>{let Z=b0(art,p,S,w);const g=art==='light'&&schwung(p);if(g&&!hat('a_kopf',p.slot)){Z=Z.slice();const o=W.OFS.R;Z[o]=3+4*Math.cos(g.q);Z[o+1]=7+3*g.h;Z[o+2]=2+4.6*Math.sin(g.q)}return Z}}
 {const z0=D[RI].zusatz;D[RI]=Object.assign(D[RI],{zusatz(x){if(z0)z0(x);const{Mh,p}=x,Ah=add(x.wr,ap(Mh,HG));
   const gf=typeof GEF!=='undefined'&&GEF;if(hat('a_kopf',p.slot)){x.setz(RK,KLEIN,Ah);if(gf)gf.folge(x,KLEIN,Ah);return}   // das Gesicht (helden3d_gefuehl.js) folgt dem Kopf an der Kette                                        // der Kopf ist geworfen
   const v0=nrm(ap(Mh,sub(HK,HA)));let d=v0,A=Ah;
   if(!x.lieg){const ph=x.s.ph||0;d=nrm(add(v0,[-(x.vf||0)*.09+Math.sin(x.tk*.05+ph)*.05,0,-(x.vs||0)*.09+Math.sin(x.tk*.037+ph)*.07]));   // pendelt beim Laufen und im Stand
    const g=schwung(p);if(g&&!hat('a_kopf',p.slot)){const ds=nrm([Math.cos(g.q),g.h,Math.sin(g.q)]),u=g.w;d=nrm(add(mul(d,1-u),mul(ds,u)));A=add(mul(Ah,1-u),mul(x.wr,u))}}
   const R=dreheZu(v0,d),F=Mh.map(R),O=sub(A,ap(F,HA));x.setz(RK,F,O);if(gf)gf.folge(x,F,O)}})}
 {const z0=D[NI].zusatz;D[NI]=Object.assign(D[NI],{zusatz(x){if(z0)z0(x);const{Mh,hp,p}=x;
   if(hat('a_riese',p.slot)){x.setz(SBK,KLEIN,hp);return}                                    // der Schatten ist als Monster aufgestanden
   const ph=x.s.ph||0,F=x.lieg?Mh:mm(Mh,W.rot(Math.sin(x.tk*.031+ph)*.07,Math.sin(x.tk*.047+ph)*.025,Math.sin(x.tk*.023)*.03));x.setz(SBK,F,hp)}})}
 // Bauplaene fuer die Effekte: Rimors Kopf (Mitte 0), Nells Monster (Koerper am Boden, Arm haengt an der Schulter nach unten)
 BAU.kopf=()=>kettenkopf(Object.assign({},RKO,{bone:0,C:[0,0,0],kette:false}));
 BAU.monster=()=>schatten(Object.assign({},NS,{bone:0,x0:0,arme:false}));
 BAU.arm=()=>{const c=NS.c,L=[[0,0,0],[2.6,-9,.6],[4.2,-17,0],[4.4,-24,-.4]];g(0,0);kug(0,0,0,4.4,4.6,4.4,c,{n:10,m:6});rohr(L,[3.4,2.8,2.2,1.6],c,8);const e=L[3];kug(e[0]+.4,e[1]-1.4,e[2],2.6,2,2.4,c,{n:8,m:5});
  g(0,.4);for(let k=-1.5;k<=1.5;k++)rohr([[e[0]+1,e[1]-2,e[2]+k*1.1],[e[0]+3.6,e[1]-4.6,e[2]+k*1.5],[e[0]+5.2,e[1]-8.4,e[2]+k*1.7]],[.8,.55,.05],NS.kralle,5);
  g(0,2);for(let i=0;i<3;i++)kug(2.2+i*.6,-6-i*6,1.6+i*.2,.5,.6,.4,ton(NS.auge,1.6),{n:5,m:3})};
})();
 // ======================================================== 15 TOVA und 16 ESKARON
(()=>{
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,GND,Q,rot,orte,farb,dreh,kug,rohr,umhang,mix}=W;
 const {g,hei,S2,rumpf}=BKN,{zacke}=WB,weg=()=>true,TAU=6.28318;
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
 // ======================================================== TOVA: Panda von Tova 1 mit Sattel, Decke und Halsband. Tova groesser und genauer
 const TI=15,TM={zier:false,kk:1,bl:1.05,hh:12,ta:3.6,ha:12.6,kh:11,sh:[9.4,10.6],bm:6,oa:7.8,ua:8.4,hw:4,os:5.4,us:5.8,kn:2.8,ro:6,kl:1,griff:undefined};
 // Panda im Stil von Ogruk: dicker Bauch, kurze dicke Glieder, grosse Pranken, rotes Halsband mit Goldglocke
 function panda(o){const{K,G,GOLD}=ALT,ton=hei,ws=o.ws,sw=o.sw,kr='#e8dcc4';
  K(HIP);G(0);dreh([[-4.6,7.6,6.6],[-.6,8.2,7.2],[3,8.4,7.4]],{c:sw,n:14});
  rumpf(ws,[[-1,8.2,7.2],[4,9.6,8.4],[9,10,8.6],[13,8.8,7.6],[15.8,5.8,5.2]],{n:14,e:.95});K(CH);G(0);kug(4.2,5.4,0,5.8,6.6,6.4,ton(ws,.96),{n:12,m:6});
  K(CH);G(0);dreh([[10.6,9.7,8.4],[13.2,8.9,7.6],[15.6,6,5.3]],{c:sw,n:14,e:.95,auf:1});for(const s of S2)kug(.6,12.4,s*8.2,4.4,4.6,3.6,sw,{n:9,m:5});
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){K(a);G(0);kug(0,0,0,4.8,4.6,4.8,sw,{n:10,m:5});dreh([[.6,4.6],[3.6,4.8],[7.8,3.9]],{c:sw,n:10});
   K(f);G(0);dreh([[-.4,3.9],[4,4.2],[8.4,3.7]],{c:sw,n:10});
   K(h);G(0);kug(.6,.6,0,3.9,3.3,3.9,sw,{n:10,m:5,e:.85});kug(.6,2,0,2.4,1.2,2.6,'#4a3a3a',{n:8,m:4});G(.5);for(let i=0;i<4;i++){const z=(i-1.5)*1.6;rohr([[2.6,2.8,z],[4.4,3.6,z*1.1],[5.2,2.6,z*1.1]],[.7,.5,.05],kr,4)}}
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){K(t);G(0);dreh([[-1.6,5.2],[2.6,5.4],[5.4,4.2]],{c:sw,n:10});K(s);G(0);dreh([[-.4,4.2],[3,4.4],[5.8,3.8]],{c:sw,n:10});K(f);G(0);kug(1.6,-1.4,0,4.8,2,3.8,sw,{n:10,m:5,e:.8});G(.5);if(W.fein>=1)for(let i=0;i<3;i++)rohr([[5.4,-1.6,(i-1)*1.6],[6.8,-2.4,(i-1)*1.8]],[.6,.05],kr,4)}
  // Kopf: weiss, schwarze Ohren und Augenflecken, Schnauze, Nase
  const E={x:1,y:4.6,z:0,rx:6,ry:5.6,rz:6};K(HD);G(0);kug(E.x,E.y,0,E.rx,E.ry,E.rz,ws,{n:14,m:9,sh:[.9,1.06]});for(const s of S2){kug(-.4,9.6,s*4.4,1.9,2.1,1.3,sw,{n:8,m:4});kug(0,9.6,s*4.4,1,1.2,.6,'#5a4a4a',{n:6,m:3})}
  kug(5.6,2.8,0,3.6,2.6,3.2,ton(ws,.97),{n:12,m:6});G(.8);kug(8.8,3.8,0,1.3,1,1.6,'#141018',{n:8,m:4});G(0);WB.band({x:5.6,y:2.8,z:0,rx:3.6,ry:2.6,rz:3.2},[-1,0,1].map(u=>[u*1.4,1.6+u*u*.4]),[-1,0,1].map(u=>[u*1.4,1.2+u*u*.2]),.12,'#2a1a1a');
  for(const s of S2){G(0);WB.fleck(E,[[s*1.2,6.8],[s*2.6,7.8],[s*4.2,6.8],[s*4.4,5],[s*3,4.2],[s*1.6,5]],.12,sw);WB.auge(E,s,{z:2.8,y:6.2,w:.95,h:1.1,iris:o.auge,schraeg:.2,lid:'#0a0608'})}
  K(CH);G(.2);dreh([[14.4,7.6,6.8],[15.6,6.8,6]],{c:o.kragen,n:12,auf:1});G(1);kug(7.4,13.6,0,1.4,1.4,1.4,GOLD,{n:8,m:5});G(0);kug(8.6,13.2,0,.5,.3,.6,'#2a1a0a',{n:5,m:3})}
 // Sattel und Decke mit Quasten, Brustgurt mit Ringen
 function sattel(o){const{K,G,LEDER}=ALT,L=LEDER;K(CH);G(0);kug(-4.6,15.6,0,5.6,1.4,6.6,o.decke,{n:12,m:4});for(const s of S2){kug(-4.6,13.2,s*6.6,4.8,3.2,.6,o.decke,{n:10,m:4});G(1);rohr([[-9,10.8,s*7],[-.4,10.8,s*7]],.4,o.rand,4);if(W.fein>=1)for(let i=0;i<3;i++){const x=-8+i*3.4;rohr([[x,10.8,s*7],[x,9,s*7.1]],.25,o.rand,3);kug(x,8.6,s*7.1,.6,.9,.6,o.quaste,{n:5,m:3})}G(0)}
  G(.2);kug(-4.8,16.8,0,4.2,1.2,4.8,L,{n:12,m:4});kug(-1.2,17.8,0,1,1.6,2.4,L,{n:8,m:4});kug(-8.4,18,0,1,2,3.6,L,{n:8,m:4});G(1);kug(-.6,18.6,0,.5,.5,.5,o.rand,{n:5,m:3});
  G(.2);dreh([[7,9.8,8.6],[8.6,10,8.8]],{c:L,n:18,auf:1});G(.2);for(const s of S2){rohr([[-4.4,16.4,s*5.2],[-1.4,12.6,s*8],[1.6,9.8,s*8.9]],.3,L,4);if(W.fein>=1){G(1);ring(1.8,9.4,s*8.9,.9,.25,o.rand,8)}G(.2)}}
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
 // ======================================================== ESKARON: alter Koenig mit grossem weissem Bart, Goldkrone und Purpurrobe auf dem lebenden Thron aus Obsidian und Gold
 const EI=16,EM={zier:false,kk:.84,bl:1,hh:11.4,ta:2.2,ha:9.4,kh:12,sh:[9,10.6],bm:4,oa:9.4,ua:9.8,hw:6.4,os:5.4,us:5.8,kn:2.6,ro:7,kl:1,zwei:undefined,art:undefined};
 const EF={st:'#2e2638',st2:'#1c1724',rand:ALT.GOLD,ju:'#b46aff',kissen:'#6a2a8a',robe:'#5a2a7a',robe2:'#8a4ab0',pelz:'#f4f0f6',haut:'#f0d4c0',schuh:'#3a2a40',bart:'#f4f2f6',bart2:'#d8d2e0',iris:'#7a5aa8',mantel:'#3a1a4e'};
 function steinhand(c,c2,glut,o={}){const P=o.p||[0,0,0],x=P[0],y=P[1],z=P[2],s=o.s||1;kug(x,y+1.8*s,z,3.4*s,1.9*s,3.8*s,c,{n:10,m:5,e:.7});
  for(let i=0;i<4;i++){const zz=z+(i-1.5)*1.75*s;rohr([[x+2.4*s,y+2*s,zz],[x+5*s,y+2.3*s,zz*1.02],[x+7*s,y+1.2*s,zz*1.04],[x+7.8*s,y-.2*s,zz*1.05]],[1*s,.95*s,.8*s,.55*s],i%2?c:c2,6);W.GL=Math.max(W.GL,.4);kug(x+8*s,y-.3*s,zz*1.05,.55*s,.5*s,.6*s,o.nagel||c2,{n:5,m:3});W.GL=0;
   if(i===1&&o.ring){const k=W.GL;W.GL=1;dreh([[-.5*s,1.15*s,1.15*s,x+4.6*s,zz*1.02],[.5*s,1.15*s,1.15*s,x+4.6*s,zz*1.02]].map(q=>[q[0]+y+2.25*s,q[1],q[2],q[3],q[4]]),{c:o.ring,n:8,auf:1});W.GL=2;kug(x+4.6*s,y+3.5*s,zz*1.02,.5*s,.4*s,.5*s,o.stein||o.ring,{n:6,m:3});W.GL=k}}
  rohr([[x+1,y+1.6*s,z-o.dz*3.6*s],[x+3.2*s,y+1*s,z-o.dz*5.4*s],[x+4.6*s,y-.1*s,z-o.dz*5.8*s]],[1.1*s,.9*s,.6*s],c2,6);
  if(o.reif){const k=W.GL;W.GL=1;dreh([[-.6*s,4*s,4.3*s,x-1.2*s,z],[.6*s,4.1*s,4.4*s,x-1.2*s,z]].map(q=>[q[0]+y+1.8*s,q[1],q[2],q[3],q[4]]),{c:o.reif,n:12,auf:1});W.GL=k}
  if(glut){W.GL=2;rohr([[x-1.6*s,y+3.5*s,z-2*s],[x+.4*s,y+3.6*s,z],[x+1.8*s,y+3.4*s,z+1.6*s]],.22*s,glut,4);W.GL=0}}
 // Thron = Koerper (Bewegungen von Brakk): Sitz, Lehne mit Kronenzacken, Armlehnen, Steinarme mit grossen Steinhaenden, Klauenfuesse
 function thron(o){const{K,G}=ALT,ton=hei,st=o.st,st2=o.st2,ra=o.rand,ju=ton(o.ju,1.5);
  K(HIP);G(.35);kug(0,1.2,0,7.2,2.3,9,st,{n:10,m:4,e:.45});G(1);dreh([[2.8,7.3,9.1],[3.5,7.4,9.2]],{c:ra,n:14,e:.45,auf:1});G(.3);kug(3.4,-3.4,0,2.6,4.4,8.2,st2,{n:10,m:5,e:.45});
  G(1);kug(5.8,-3.2,0,.6,2.4,2.4,ra,{n:10,m:5});G(2);kug(6.3,-3.2,0,.4,1.3,1.3,ju,{n:8,m:4});G(1);for(const s of S2)kug(5.9,-3.2,s*5.2,.5,1.1,1.1,ra,{n:7,m:4});
  G(0);kug(.4,3.7,0,5.6,1,7.4,o.kissen,{n:12,m:4,e:.5});G(1);if(W.fein>=1)for(const s of S2)for(const t of S2)kug(.4+s*5,3.7,t*7,.55,.7,.55,ra,{n:5,m:3});
  K(CH);G(.35);kug(-6.4,11,0,2,13.4,9.6,st,{n:10,m:5,e:.45});G(1);kug(-4.6,11,0,.45,11.8,8.4,ra,{n:10,m:5,e:.45});G(.3);kug(-4.3,11,0,.45,10.8,7.4,st2,{n:10,m:5,e:.45});
  G(1);kug(-4,20,0,.5,2.6,2.6,ra,{n:10,m:5});G(2);kug(-3.6,20,0,.4,1.6,1.4,ju,{n:8,m:4});
  for(let i=0;i<5;i++){const z=(i-2)*4.2,h=i===2?9:i%2?6:7.4;G(.35);rohr([[-6.4,22,z],[-6.4,23+h*.5,z*1.06],[-6.2,22+h,z*1.1]],[2,1.4,.05],st,5);G(1);dreh([[21.6,2.1,2.1,-6.4,z],[22.4,2.2,2.2,-6.4,z]],{c:ra,n:8});if(W.fein>=1)kug(-6.2,22.4+h,z*1.1,.7,.7,.7,ra,{n:5,m:3})}
  for(const s of S2){K(CH);G(.35);kug(1.2,4.4,s*9.6,6.4,1.4,1.8,st,{n:10,m:4,e:.5});G(1);kug(7,4.4,s*9.6,1.9,1.9,2,ra,{n:8,m:4});G(2);kug(8.3,5.6,s*9.6,.5,.6,.6,ju,{n:5,m:3})}
  for(const[a,f,h,sg]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){K(a);G(.25);kug(0,0,0,4,3.8,4,st2,{n:9,m:5,e:.7});dreh([[-1.4,3.4],[4,3.2],[9.4,2.8]],{c:st2,n:9,e:.7});G(1);dreh([[3.6,3.4],[4.6,3.4]],{c:ra,n:9,e:.7,auf:1});
   K(f);G(.25);dreh([[0,2.8],[5,2.6],[9.8,2.4]],{c:st,n:9,e:.7});G(1);dreh([[7.6,2.8],[9,2.9]],{c:ra,n:9,e:.7,auf:1});
   K(h);G(.3);kug(0,1.8,0,3.4,2,3.8,st,{n:10,m:5,e:.7});for(let i=0;i<4;i++){const zz=(i-1.5)*1.75;rohr([[2.4,2,zz],[5,2.3,zz*1.02],[7,1.2,zz*1.04],[7.8,-.2,zz*1.05]],[1,.95,.8,.55],i%2?st:st2,5)}
   rohr([[1,1.6,-sg*3.6],[3.2,1,-sg*5.4],[4.6,-.1,-sg*5.8]],[1.1,.9,.6],st2,6);G(1);dreh([[1.6,1.15,1.15,4.6,-.9],[2.6,1.15,1.15,4.6,-.9]],{c:ra,n:8,auf:1});G(2);kug(4.6,2.1,.2,.45,.5,.4,ju,{n:5,m:3});
   G(1);dreh([[1.2,4.1,4.4,-1.2,0],[2.4,4.2,4.5,-1.2,0]],{c:ra,n:12,auf:1})}
  for(const[t,s_,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){K(t);G(.25);dreh([[-1,3.2],[5.4,2.8]],{c:st2,n:9,e:.7});K(s_);G(.25);dreh([[0,2.8],[5.8,2.5]],{c:st,n:9,e:.7});G(1);dreh([[4.4,2.7],[5.4,2.7]],{c:ra,n:9,e:.7,auf:1});
   K(f);G(.3);kug(1.4,-1,0,4.2,1.8,3.4,st2,{n:10,m:4,e:.6});G(1);for(let i=-1;i<=1;i++)rohr([[4.6,-1.2,i*1.8],[6.6,-2.2,i*2.2]],[.8,.1],ra,4)}}
 // Kopf des Koenigs auf HD (alter Gesichtsstil): Bart bis auf die Brust, Haar hinten, Goldkrone mit violetten Steinen
 function kopfE(o){const{K,G,GOLD}=ALT,ton=hei,E={x:.8,y:4.8,z:0,rx:4.8,ry:5.4,rz:4.6},h=o.haut,B=o.bart,B2=o.bart2;K(HD);G(0);W.kopf(E,h,{kinn:[2,2.4],nase:1.1,wange:ton(h,.8)});for(const s of S2)kug(-.4,E.y,s*4.5,.9,1.5,.6,h,{n:7,m:4});
  for(const s of S2){W.blick(E,s,{z:2.1,y:E.y+.3,w:1.15,h:.62,iris:o.iris,schraeg:.2,lid:'#3a2a30',hoehle:ton(h,.78)});G(0);rohr([[E.x+E.rx-.2,E.y+1.4,s*.5],[E.x+E.rx-.3,E.y+2,s*2],[E.x+E.rx-1.6,E.y+1.8,s*3.8]],[.8,1,.4],B,5)}
  G(0);W.band(E,[[-3,E.y+2.4],[-1,E.y+2.9],[1,E.y+2.9],[3,E.y+2.4]],[[-3,E.y+2.15],[-1,E.y+2.65],[1,E.y+2.65],[3,E.y+2.15]],.22,ton(h,.75));
  G(0);dreh([[-2,2.6,3.6,2.2],[.4,4.4,5,1.4],[2.4,4.9,5.2,.8],[3.6,4.7,5,.4]],{c:B,n:11,a0:-1.5,a1:1.5,auf:1});kug(4.4,.4,0,2.6,2.4,4,B,{n:9,m:4});
  for(const s of S2)rohr([[E.x+E.rx+.4,E.y-1.8,s*.3],[E.x+E.rx+.3,E.y-2.2,s*2.2],[E.x+E.rx-.8,E.y-3.6,s*3.8],[E.x+E.rx-.6,E.y-5.6,s*4.2]],[1,1.2,.9,.1],B2,5);const lo=W.fein<1;
  for(let i=lo?1:0;i<(lo?6:7);i++){const z=(i-3)*1.2,l=Math.abs(i-3);rohr([[4.6,1.4-l*.3,z],[6.2,-2.4,z*1.05],[5.6,-6.6+l*1.2,z*1.1],[4.8,-9.6+l*1.6,z*1.05]],[1.5,1.6,1.1,.08],i%2?B:B2,4)}
  G(0);WB.kappe(E,[[3.6,.4,1.7],[6.2,.55,1.3],[8.6,.5,.7],[10,.2,0]],B,{n:14,w:.4});for(let i=0;i<4;i+=lo?3:1){const z=(i-1.5)*2.4;rohr([[-1.6,8.6,z],[-4.4,5,z*1.1],[-4.6,0,z*1.05]],[1.6,1.7,.2],i%2?B:B2,4)}
  G(1);dreh([[8.4,4.7,4.5,.4],[10,4.9,4.7,.4]],{c:GOLD,n:16,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU,hc=3.6;G(1);rohr([[Math.cos(a)*4.8+.4,9.6,Math.sin(a)*4.6],[Math.cos(a)*5.2+.4,10.6+(i%2?hc*.55:hc),Math.sin(a)*5]],[1.1,.06],GOLD,4);if(!(i%2)&&!(lo&&i%4)){kug(Math.cos(a)*5.2+.4,10.9+hc,Math.sin(a)*5,.55,.55,.55,GOLD,{n:5,m:3});G(2);kug(Math.cos(a)*4.95+.4,9.2,Math.sin(a)*4.75,.45,.55,.3,ton(o.ju,1.5),{n:5,m:3})}}}
 // Koenig sitzt auf dem Sitz: Koerper fest auf HIP und CH, Zepter rechts, Reichsapfel links
 function koenig(o){const{K,G,GOLD}=ALT,ton=hei,R=o.robe,R2=o.robe2,P=o.pelz,gk=GOLD;
  K(HIP);for(const s of S2){G(0);rohr([[-1,5.2,s*2.6],[5.4,5.6,s*3],[6.8,1.2,s*3.2]],[2.3,2,1.8],R2,6);G(.4);kug(7.6,.2,s*3.2,2.4,1.2,1.8,o.schuh,{n:8,m:4});G(1);kug(5.6,6.2,s*3,1.2,.8,1.4,gk,{n:6,m:3})}
  G(0);dreh([[3.4,5.2,6],[6.6,5.6,6.4]],{c:R,n:12,a0:-1.1,a1:1.1});G(0);dreh([[6.6,5.2,6,0],[2,6.6,7,1]],{c:R,n:10,a0:-.9,a1:.9,auf:1});
  rumpf(R,[[2.4,4.4,5.2],[5,4.9,5.8],[8,5.3,6.2],[10,4.2,5],[11,2.4,2.8]],{n:14});K(CH);G(0);dreh([[2.6,4.6,5.4],[9.8,5.4,6.3]],{c:R2,n:6,a0:-.38,a1:.38,auf:1});
  const lo=W.fein<1,nh=lo?7:10;K(CH);G(0);for(let i=0;i<nh;i++){const a=i/nh*TAU;kug(Math.cos(a)*4.6-.4,10.2,Math.sin(a)*5.6,1.9,1.2,1.9,P,{n:6,m:3})}G(0);if(!lo)for(let i=0;i<5;i++)kug(.4+Math.cos(i)*1,9.6,(i-2)*2.4,.25,.5,.25,'#1a1418',{n:4,m:2});
  G(1);if(!lo)for(let i=0;i<6;i++){const a=-1.1+i*.44;kug(Math.cos(a)*5.3-.2,9.4-Math.cos(a*1.4)*2.6,Math.sin(a)*5.9,.45,.45,.45,gk,{n:4,m:3})}kug(5,6.2,0,.5,1.1,1,gk,{n:6,m:3});G(2);kug(5.4,6.2,0,.35,.6,.5,ton(o.ju,1.5),{n:5,m:3});
  for(const s of S2){G(0);kug(-.8,9.4,s*5.6,2.2,2,2.2,R,{n:8,m:4});rohr([[-.8,9,s*5.8],[1.4,6,s*6.6],[4.4,6.2,s*6.8]],[1.9,1.7,1.5],R,6);G(0);dreh([[5.8,1.9,1.9,1.4,s*6.8],[7,2.1,2.1,1.4,s*6.8]],{c:P,n:8});kug(5.2,6.4,s*6.8,1.4,1.4,1.4,o.haut,{n:7,m:4})}
  G(1);rohr([[5,4,6.8],[5.4,17,7.6]],.45,gk,6);kug(5.4,17.8,7.6,1.2,1.2,1.2,gk,{n:7,m:4});G(2);kug(5.4,19.4,7.6,.8,1.1,.8,ton(o.ju,1.5),{n:6,m:3});G(1);for(let i=0;i<4;i++){const a=i/4*TAU;rohr([[5.4,17.8,7.6],[5.4+Math.cos(a)*1.8,18.8,7.6+Math.sin(a)*1.8]],.2,gk,3)}
  G(1);kug(5.6,8.2,-6.8,1.6,1.6,1.6,gk,{n:9,m:5});G(2);kug(5.9,8.6,-6.8,.9,.9,.9,ton(o.ju,1.5),{n:6,m:3});G(1);rohr([[5.6,9.8,-6.8],[5.6,11.2,-6.8]],.25,gk,4);rohr([[5.6,10.6,-7.5],[5.6,10.6,-6.1]],.25,gk,4);
  K(CH);G(0);dreh([[2,5.6,7.4,-2.6],[9,5.8,7.8,-2.4],[11,4.2,5.6,-1.8]],{c:o.mantel,n:12,a0:1.6,a1:4.68,auf:1});G(1);dreh([[1.6,5.7,7.5,-2.6],[2.4,5.75,7.55,-2.6]],{c:gk,n:12,a0:1.6,a1:4.68,auf:1});
  kopfE(o)}
 // Thronkanone (Eskarons Spezial, effekte3d_neu5.js): Fuss mit Sitz und Lehnen, zwei Lehnenfluegel (klappen nach hinten) und das Rohr (steht als Saeule zwischen den Fluegeln, klappt nach vorn)
 {const st=EF.st,st2=EF.st2,rand=EF.rand,fl=EF.ju,ki=EF.kissen;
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
 look(EI,1,{mass:EM,weg,bau(C){thron(EF);koenig(EF)}});
 // ESKARON ZU FUSS (Schluessel 'ek'): der Koenig ohne Thron, solange der Thron als Kanone steht, zerstoert ist oder zurueckkommt. Gelaufen wird wie Brakk, der Zepter schlaegt wie dessen Hammer
 {const{K,G,GOLD,arme,beine,guertel}=ALT,R=EF.robe,R2=EF.robe2,M=EF.mantel,P=EF.pelz,ST=EF.ju,haut=EF.haut;
  D.ek=Object.assign({},D[1],{zier:false,kk:.84,bl:1,hh:12.4,ta:2.4,ha:11,kh:16,sh:[8.4,7.4],bm:5,oa:7.4,ua:7.6,hw:4.2,os:6.2,us:6.4,kn:2.4,ro:5.2,kl:24});BEW.ek=BEW[1];
  FIG.ek=C=>{W.K=0;W.GL=0;
   // Robe mit Goldguertel, vorn heller Streifen, Hermelinkragen, Goldkette mit violettem Stein, Mantel hinten
   K(HIP);G(0);dreh([[-3.6,5,4.6],[-.5,5.2,4.8],[3,5,4.6]],{c:R,n:12,e:.9});guertel(EF.st2,GOLD,{y:-.2,rx:5.3,rz:4.9});
   rumpf(R,[[-1,5,4.6],[3,5.4,4.8],[7,6,5],[10,6.2,5],[11.8,5,4.2],[13,2.8,2.6]],{n:14});K(CH);G(0);dreh([[-1,5.1,4.7],[10,6.3,5.1]],{c:R2,n:6,a0:-.38,a1:.38,auf:1});
   K(CH);G(0);for(let i=0;i<12;i++){const a=i/12*TAU;kug(Math.cos(a)*4.8,12,Math.sin(a)*4.6,1.8,1.2,1.8,P,{n:6,m:3})}for(let i=0;i<5;i++)kug(1+Math.cos(i)*1,11.4,(i-2)*2,.25,.5,.25,'#1a1418',{n:4,m:2});
   G(1);for(let i=0;i<7;i++){const a=-1.1+i*.367;kug(Math.cos(a)*5.6,10.8-Math.cos(a*1.4)*2.6,Math.sin(a)*5.2,.45,.45,.45,GOLD,{n:4,m:3})}kug(6,7.6,0,.55,1.2,1.1,GOLD,{n:6,m:3});G(2);kug(6.4,7.6,0,.38,.65,.55,hei(ST,1.5),{n:5,m:3});
   K(CH);G(0);dreh([[-8.6,7,6.2,-1.4],[-2,6.6,5.8,-1.2],[6,6.4,5.4,-1],[11,6.2,5.2,-.8],[12.6,5.2,4.4,-.6]],{c:M,n:12,a0:1.9,a1:4.38,auf:1});G(1);dreh([[-8.8,7.05,6.25,-1.4],[-8,7.05,6.25,-1.4]],{c:GOLD,n:12,a0:1.9,a1:4.38,auf:1});
   K(HIP);G(0);WB.rock(HIP,[[2,5.4,5,0],[-4,6,5.6,.3],[-8.6,6.6,6.2,.5],[-10.6,7,6.6,.6]],R2,{a0:.55,a1:5.73,innen:R});G(1);dreh([[-10.4,7,6.6,.6],[-9.6,6.9,6.5,.55]],{c:GOLD,n:14,a0:.55,a1:5.73,auf:1});
   // Arme in weiten Aermeln mit Goldreifen, Beine mit Stiefeln
   arme({ci:'ek',arm:R,unter:R2,ell:R,hand:haut,f:.82,hf:.62,reif:GOLD,pad:{c:P,s:.82,gl:0}});
   beine({ci:'ek',hose:'#2a1a30',stiefel:EF.schuh,f:.78,fs:.82,schuh:EF.schuh,riemen:GOLD});
   // Zepter aus Gold mit violettem Stein
   K(WPN);G(1);rohr([[0,-10,0],[0,17.6,0]],.5,GOLD,6);for(const y of[-10.4,-2,8])dreh([[y-.4,.75,.75],[y+.4,.75,.75]],{c:GOLD,n:8,auf:1});kug(0,19.4,0,1.8,1.8,1.8,GOLD,{n:9,m:6});
   for(let i=0;i<6;i++){const a=i/6*TAU;rohr([[Math.cos(a)*1.5,20.4,Math.sin(a)*1.5],[Math.cos(a)*1.9,22.8+(i%2?0:.8),Math.sin(a)*1.9]],[.45,.05],GOLD,4)}G(2);kug(0,21.6,0,1,1.4,1,hei(ST,1.5),{n:7,m:4});
   kopfE(EF)};
  W.neu('ek');
  const h0=H3D.hero;H3D.hero=function(p,...r){if(p&&p.ci===16&&typeof NEU5!=='undefined'&&NEU5&&NEU5.fuss&&NEU5.fuss(p)){if(!LC0.ek){LC0.ek=lookC(16);EVO.ek=EVO[16];CHARS.ek=CHARS[16];GROESSE.ek=GROESSE[16]}p.ci='ek';try{return h0.call(this,p,...r)}finally{p.ci=16}}return h0.call(this,p,...r)}}
 // TOVA: Panda im Stil der alten Helden mit rotem Halsband, Goldglocke und roter Decke. Tova mit Haarknoten und Goldnadeln, gruene Jacke, Bambuslanze mit Papierlaterne
 look(TI,6,{mass:TM,weg,bau(C){const ws='#f4f2ee',B='#1c1a1e',gold='#e8c060',rt='#c8302a',gr='#3a8a6a';
  panda({ws,sw:B,kragen:rt,auge:'#3a2414'});sattel({decke:rt,rand:ALT.GOLD,quaste:'#f2c040'});
  tova({haut:'#f2d4b8',ruest:gr,ruest2:'#2a6a50',hose:'#2a2a30',iris:'#3a2a1a',braue:'#1a1414',gurt:gold,metall:gold,armband:gold,spitze:'#dfe3ea',spitzeGl:1,schaft:'#a8b850',wickel:rt,umhang:rt,stiefel:'#2a2a30',sommer:null,
   brust(x,y){g(CH,1);if(W.fein>=1)for(let i=0;i<4;i++)kug(x+2.4,y+2+i*1.1,-.6,.2,.3,.3,gold,{n:4,m:3});g(CH,0);rohr([[x+2.2,y+6.2,.4],[x+2.5,y+3,-.6],[x+2.3,y+1.4,-.6]],.22,gold,3);for(let i=0;i<8;i++){const a=i/8*TAU;kug(x+Math.cos(a)*2.3,y+6.2,Math.sin(a)*2.5,.55,.5,.55,'#2a6a50',{n:5,m:3})}
    g(CH,0);rohr([[x+.6,y+1.6,-3],[x+.8,y-.6,-3.2]],[.6,.6],'#a8b850',6);g(CH,0);dreh([[y+.6,.65,.65,x+.7,-3.1],[y+.8,.65,.65,x+.7,-3.1]],{c:'#7a8a30',n:8,auf:1})},
   lanze(lx,ly){const P=t=>[lx-.6+1.5*t,ly-6+17*t,4.3+.3*t];g(CH,0);for(let i=0;i<5;i++){const p=P(.12+i*.18);dreh([[p[1],.42,.42,p[0],p[2]],[p[1]+.3,.42,.42,p[0]+.03,p[2]]],{c:'#7a8a30',n:8,auf:1})}
    const q=P(.9);g(CH,0);rohr([[q[0],q[1],q[2]],[q[0]+.4,q[1]-.4,q[2]+1.6],[q[0]+.4,q[1]-1.8,q[2]+2]],.08,'#3a2a20',3);g(CH,2);kug(q[0]+.4,q[1]-3.2,q[2]+2,1,1.3,1,hei(rt,1.3),{n:9,m:6});g(CH,1);for(const d of[-1,1])dreh([[q[1]-3.2+d*1.25,.55,.55,q[0]+.4,q[2]+2],[q[1]-3.2+d*1.45,.45,.45,q[0]+.4,q[2]+2]],{c:gold,n:8});rohr([[q[0]+.4,q[1]-4.7,q[2]+2],[q[0]+.4,q[1]-5.6,q[2]+2]],[.2,.05],gold,3)},
   haar(E,x,y){const h='#1a1414';g(CH,0);kug(E.x-.6,E.y+.5,0,2.35,2.4,2.4,h,{n:10,m:6});for(let i=0;i<5;i++)zacke([E.x+1.2,E.y+2.1,(i-2)*.75],[E.x+2.1,E.y+1.6,(i-2)*.85],[E.x+2.2,E.y+.8,(i-2)*.95],.35,h,4);for(const s of S2)rohr([[E.x+.6,E.y+1,s*2.2],[E.x+.9,E.y-1.6,s*2.3]],[.5,.15],h,4);
    g(CH,0);kug(E.x-1.4,E.y+3,0,1.5,1.3,1.5,h,{n:9,m:6});g(CH,1);for(const s of S2)rohr([[E.x-2.6,E.y+3.6,s*1.6],[E.x-.2,E.y+2.6,-s*1.2]],.16,gold,3);for(const s of S2)kug(E.x-2.6,E.y+3.6,s*1.6,.3,.3,.3,gold,{n:4,m:3});
    g(CH,0);const nb=W.fein<1?3:5;for(let i=0;i<nb;i++){const a=i/nb*TAU;kug(E.x-.2+Math.cos(a)*.5,E.y+2.4+Math.sin(a)*.5,2.2,.45,.45,.3,'#f08ab0',{n:5,m:3})}g(CH,1);kug(E.x-.2,E.y+2.4,2.4,.3,.3,.25,gold,{n:4,m:3})}})}});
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
