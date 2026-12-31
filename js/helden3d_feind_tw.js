// Fallen Thrones - SURVIVAL: RUESTUNGEN DER FEINDLICHEN HELDEN im TOTENWALD (Skin 92). Nur Daten fuer FEIND3 (helden3d_feind.js, wird gleich danach geladen). Nur Bild, nie Spielregel
// Fehlt diese Datei, tragen die Gegner dort den Look von Atlantis
// =====================================================================================
const FEIND3_TW=(()=>{
 // Farben wie LOOK in helden3d_feind.js: m Metall und Grau, g Gold, r Rot, h Haut, Leder, Holz, b Blau und Violett, k Gruen, l leuchtet. Je [Farbe, Anteil, Helligkeit]
 // Grabstein statt Metall, Knochen statt Gold, Violett statt Rot, Leuchten immer giftgruen
 const LOOK={
  0:{m:['#75786a',.82,.5],g:['#e6dcc0',.85,1],r:['#5a2f86',.92,.75],h:['#93a886',.6,.75],b:['#241c30',.8,.75],l:['#7dff5a',1,1.15]},
  1:{m:['#6e7466',.82,.5],g:['#e6dcc0',.8,1],r:['#6a34a0',.85,.9],h:['#8a7a96',.85,.62],b:['#33244a',.8,.8],l:['#9dff5a',1,1.15]},
  2:{m:['#cfc6aa',.7,.8],g:['#b8c08a',.7,.8],r:['#5c8a34',.9,1.5],h:['#3a3230',.88,.6],b:['#4a2c70',.85,.8],l:['#b4ff6a',1,1.25]},
  3:{m:['#8c8a86',.7,.6],g:['#e6dcc0',.8,1],r:['#4e2a78',.93,.75],h:['#a8b496',.55,.78],b:['#241a34',.92,.6],l:['#7dff5a',1,1.15]},
  4:{m:['#74786a',.84,.52],g:['#e6dcc0',.85,1],r:['#5a3088',.9,.85],h:['#6a6850',.82,.7],b:['#432a66',.9,.7],l:['#9dff5a',1,1.2]},
  8:{m:['#6c7062',.86,.5],g:['#d8cca6',.8,.95],r:['#6a34a0',.85,.9],h:['#66704a',.93,.7],b:['#3e4e2c',.9,.75],l:['#7dff5a',1,1.2]},
  9:{m:['#8a8672',.7,.65],g:['#e6dcc0',.8,1],r:['#7a3cc0',.85,.95],h:['#40342e',.88,.55],b:['#33244a',.85,.8],k:['#5a3a7a',.88,.7],l:['#7dff5a',1,1.15]},
  10:{m:['#9a968c',.65,.7],g:['#e6dcc0',.8,1],r:['#7a3cc0',.8,.9],h:['#b4c0a6',.55,.85],b:['#42285e',.92,.72],k:['#42285e',.92,.72],l:['#b4ff6a',1,1.2]}};

 // Je Held zwei bis vier kleine Teile. Punkte im Raum des Knochens: x vorn, y oben, z rechts. W und BK kommen aus H3N und NEULOOK
 const teile=(W,BK)=>{const{HIP,CH,HD,UAR,HAR,UAL,HAL,WPN,SHD,orte}=W,{kug,rohr,dreh,an,fein}=BK,cos=Math.cos,sin=Math.sin,S2=[-1,1];
  const KN='#e6dcc0',KN2='#a89a78',MO='#587a30',MO2='#34481f',HO='#3a2c26',HO2='#57443a',NE='#d8dcea',GI='#7dff5a',GI2='#b4ff6a',VI='#8a4ae0',DU='#17121c';
  const vorn=[[0,0,-1],[0,1,0],[1,0,0]],seit=s=>[[s,0,0],[0,1,0],[0,0,s]],zu=(p,d,l,t)=>[p[0]+d[0]*l*t,p[1]+d[1]*l*t,p[2]+d[2]*l*t];
  // Knochendorn: Fuss p, Richtung d, leicht nach oben gebogen
  const dorn=(b,p,d,l,r,c=KN)=>{an(b,.3);const m=zu(p,d,l,.5);m[1]-=l*.1;rohr([p,m,zu(p,d,l,1)],[r,r*.75,.05],c,5);kug(...p,r*1.3,r,r*1.3,KN2,{n:5,m:3})};
  // Schaedel: Gesicht zeigt in die Ebene R nach aussen, Augen leuchten
  const schaedel=(b,o,R,r,au=GI)=>{an(b,.3);orte(o,R,()=>{kug(0,r*.2,0,r*.86,r*.84,r*.62,KN,{n:8,m:5});kug(0,-r*.62,r*.12,r*.5,r*.4,r*.46,KN2,{n:6,m:4,e:.8});an(b,0);for(const s of S2)kug(s*r*.36,r*.08,r*.5,r*.27,r*.25,r*.2,DU,{n:6,m:4});kug(0,-r*.3,r*.58,r*.12,r*.17,r*.1,DU,{n:4,m:3});an(b,2);for(const s of S2)kug(s*r*.36,r*.08,r*.68,r*.14,r*.14,r*.1,au,{n:5,m:3})})};
  // Moosfetzen haengt nach unten, unten zerrissen
  const fetzen=(b,p,l,s=1,c=MO,c2=MO2)=>{an(b,.05);rohr([p,[p[0]+.4*s,p[1]-l*.4,p[2]+.4*s],[p[0]-.2*s,p[1]-l,p[2]+.2*s]],[.8,1.15,.05],c,4);rohr([[p[0]+.3,p[1],p[2]-1.2],[p[0]-.3*s,p[1]-l*.36,p[2]-1.5],[p[0]+.3*s,p[1]-l*.68,p[2]-1.1]],[.7,.95,.05],c2,4)};
  const moos=(b,x,y,z,r,ry=r*.55,c=MO)=>{an(b,.05);kug(x,y,z,r,ry,r,c,{n:6,m:4,e:.85,sh:[.6,1.2]})};
  // Pilz: Hut violett, Rand leuchtet
  const pilz=(b,p,r,h,c=VI)=>{an(b,.1);rohr([p,[p[0],p[1]+h,p[2]]],[r*.34,r*.26],KN,4);orte([p[0],p[1]+h,p[2]],null,()=>{an(b,.4);dreh([[-r*.12,r],[r*.4,r*.78],[r*.75,.05]],{c,n:7});an(b,2);dreh([[-r*.22,r*.8],[-r*.1,r*1.03]],{c:GI,n:7,auf:1})})};
  // Krummer Ast mit zwei Zweigen
  const ast=(b,p,d,l,r,c=HO)=>{an(b,.05);const q=(t,y,z)=>{const v=zu(p,d,l,t);v[1]+=l*y;v[2]+=l*z*(d[2]<0?-1:1);return v};rohr([p,q(.35,-.06,.1),q(.65,.08,-.03),q(1,0,.08)],[r,r*.8,r*.6,.05],c,5);rohr([q(.35,-.06,.1),q(.6,-.04,.36),q(.8,.12,.42)],[r*.6,r*.45,.05],HO2,4);if(fein())rohr([q(.65,.08,-.03),q(.82,.24,-.16),q(.92,.42,-.14)],[r*.5,r*.35,.05],HO2,4)};
  // Spinnennetz in der Ebene R: a0 bis a1 Bogen
  const web=(b,o,R,r,a0=0,a1=6.28318,n=6)=>{an(b,.8);orte(o,R,()=>{const voll=a1-a0>6,P=(i,k)=>{const a=a0+(a1-a0)*i/n;return[cos(a)*r*k,sin(a)*r*k,(1-k)*.5]};for(let i=0;i<(voll?n:n+1);i++)rohr([[0,0,.5],P(i,1)],[.2,.13],NE,3);for(const k of fein()?[.42,.72,.95]:[.5,.92]){const L=[];for(let i=0;i<=n;i++){L.push(P(i,k));if(i<n){const v=P(i+.5,k*.86);L.push(v)}}rohr(L,.14,NE,3)}})};
  // Seelenflamme: leuchtende Kugel mit Zunge nach oben
  const seele=(b,x,y,z,r,c=GI)=>{an(b,2);kug(x,y,z,r,r,r,c,{n:6,m:4});rohr([[x,y+r*.5,z],[x-r*.4,y+r*1.7,z],[x+r*.2,y+r*2.9,z]],[r*.7,r*.42,.05],GI2,4)};

  return{
  // MORVAK: Schaedel am Schild, Knochendornen auf den Schultern, Moos am Guertel, Seelen an der Klinge
  0(){schaedel(SHD,[0,1.4,4.6],null,4.8);for(const s of S2){const b=s>0?UAR:UAL;dorn(b,[-.6,4.6,s*2.4],[-.25,.86,s*.45],7,1.5);dorn(b,[1.6,4,s*3.4],[.2,.66,s*.72],5,1.2)}fetzen(HIP,[1.5,2,5.6],9,1);fetzen(HIP,[-2,2,-5.4],9,-1);an(WPN,2);for(let i=0;i<4;i++)kug(0,8+i*6,0,.95,.95,.95,GI,{n:6,m:4})},
  // BRAKK: Schaedel als Guertelschnalle, Pilze auf den Schultern, Knochen am Hammer
  1(){schaedel(HIP,[8.8,1,0],vorn,3.6);for(const s of S2){const b=s>0?UAR:UAL;moos(b,-.6,5,s*4,3.8,2);pilz(b,[.6,6,s*4.6],2.6,2.4);pilz(b,[-2.6,5.8,s*2.8],1.7,2)}dorn(WPN,[0,36,0],[0,1,0],7,2);for(const s of S2)dorn(WPN,[2,30,s*7.6],[.2,.3,s*.93],5.4,1.6);fetzen(HD,[-3,9,5.4],9,1);fetzen(HD,[-4,9,-5.2],8,-1)},
  // VORGATH: morsche Aeste an den Hoernern, Seelen an den Spitzen, Netz an der Schulter
  2(){for(const s of S2){ast(HD,[1.4,11.4,s*12.6],[-.45,.86,s*.2],8,1.1);seele(HD,6.9,19.2,s*12.5,1.1)}web(UAL,[1.4,3.2,-5.2],seit(-1),4.2);dorn(UAR,[0,6,3.6],[-.1,.86,.5],6.4,1.5);dorn(UAR,[2,5,4.4],[.3,.6,.74],4.6,1.2);fetzen(WPN,[0,20,-1.4],9,1);seele(WPN,0,38,0,1.3)},
  // KAEL: Knochenkamm im Haar, kleiner Schaedel auf der Brust, Seelen am Griff
  3(){for(const s of S2){dorn(HD,[-1,11.4,s*2.6],[-.42,.84,s*.32],6.2,1.15);dorn(s>0?UAR:UAL,[-.4,2.4,s*2.2],[-.2,.66,s*.72],5.6,1.2)}dorn(HD,[-2,12.4,0],[-.5,.86,0],7.6,1.3);schaedel(CH,[5.6,8.4,0],vorn,2.5);fetzen(HIP,[-2.6,1.6,4.4],9,1);for(const b of[WPN,45]){an(b,2);kug(0,-5.4,0,1.3,1.3,1.3,GI,{n:6,m:4})}},
  // ULRIC: Netz und Schaedel auf dem Schild, Knochen am Speer, Moos am Helm
  4(){web(SHD,[0,2,3],null,7,0,6.28318,7);schaedel(SHD,[0,-5.6,2.6],null,3.2);for(const s of S2){dorn(WPN,[0,23,s*1.4],[.05,.72,s*.68],5.6,1.2);const b=s>0?UAR:UAL;moos(b,-.4,4,s*2.6,3,1.7);dorn(b,[-.8,3.6,s*3],[-.2,.8,s*.55],5.4,1.3)}seele(WPN,0,30,0,1.2);fetzen(HD,[-4,14,4.4],10,1)},
  // VOLTAR: ein wandelnder Grabhuegel: Moos, Pilze und tote Aeste auf den Schultern, Schaedel am Guertel
  8(){for(const s of S2){moos(CH,-1.4,14,s*11,4.6,2.4);pilz(CH,[.6,15,s*11.6],3,3);ast(CH,[-4,16.6,s*8],[-.3,.86,s*.45],10,1.4)}schaedel(HIP,[7.8,1.4,0],vorn,3);fetzen(HD,[3.4,-3,2.6],8,1);fetzen(HD,[3.4,-3,-2.6],7,-1);for(const b of[HAR,HAL]){an(b,2);kug(7,4.6,0,1.5,1.5,1.5,GI,{n:6,m:4})}},
  // SYLVA: toter Baum: kahle Aeste am Geweih, Seelen darin, Netz an der Brust, Moosrock
  9(){for(const s of S2){ast(HD,[-1,17,s*6.4],[-.1,.86,s*.5],8,.95);seele(HD,-3.4,24.6,s*9.5,1);seele(HD,2.9,20,s*12.5,.9);pilz(CH,[-3,12.6,s*5],2.2,2.2)}web(HD,[-1.2,16.5,0],vorn,6.4,.35,2.8,4);for(const[x,z]of[[4,5],[-3,6.4],[4,-5],[-3,-6.4]])fetzen(HIP,[x,1,z],10,z>0?1:-1)},
  // ZEPHIRA: Netz als Schleier hinter dem Kopf, Knochenkrone, Seelen an den Klingen
  10(){web(HD,[-3.4,8.6,0],vorn,10,-.3,3.44,6);for(const s of S2){dorn(HD,[-1.4,12,s*3.4],[-.3,.86,s*.36],5.6,1.05);fetzen(HIP,[0,.6,s*5.6],10,s,'#6a3aa6','#3c2260')}dorn(HD,[-1.6,13.4,0],[-.3,.95,0],7,1.15);schaedel(CH,[5.8,8.6,0],vorn,2.2);for(const b of[WPN,40]){an(b,2);kug(0,-6,0,1.4,1.4,1.4,GI,{n:6,m:4})}}}};
 return{LOOK,teile}})();
