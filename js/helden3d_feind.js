// Fallen Thrones - SURVIVAL: RUESTUNGEN DER FEINDLICHEN HELDEN. Acht Helden, je ein Look fuer Atlantis (90) und Magma (91). Nur Bild, nie Spielregel
// =====================================================================================
// Die Figur ist die Grundfigur des Helden: gleiche Form, gleiche Bewegung, gleiche Effekte. Nur die Farben werden umgemischt (Tabelle LOOK) und zwei bis vier kleine Teile kommen dazu (Tabelle TEILE).
// Angemeldet wird ueber NEULOOK.skin wie jeder Skin, danach aus NEULOOK.SELTEN gestrichen: damit steht er in keiner Auswahl, in keinem Faecher, auf keinem Foto, wird nie gemerkt und von SKINS.gut aus dem Netz abgelehnt.
// Nur Helden mit p.feind (survival_helden.js) duerfen ihn tragen (SKINS.von). Die Form entsteht in der Pause davor (arbeite, in kleinen Stuecken), nie mitten im Kampf.
// Grenze je Figur: 7410 Dreiecke auf HOCH, 4548 auf NIEDRIG. Wird es zu viel, fallen die kleinsten Grundteile weg (spar).
// =====================================================================================
const FEIND3=(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK||typeof H3N==='undefined'||!H3N)return{an:()=>false};
 const N=NEULOOK,W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,Q,orte,FIG}=W,BK=N.BK,{kug,rohr,dreh,zacke,blatt,platte,an,fein}=BK,cos=Math.cos,sin=Math.sin,TAU=6.28318,S2=[-1,1],ATL=90,MAG=91;

 // ---------------------------------------------------------- FARBEN: jede Farbe der Grundfigur gehoert zu einer Klasse und wandert ein Stueck auf ihre neue Farbe zu. Hell und dunkel bleiben, darum bleibt die Figur dieselbe
 // m Metall und Grau, g Gold, r Rot (Umhang, Schild), h Haut, Leder, Holz, b Blau und Violett, k Gruen, l leuchtet. Je [Farbe, Anteil, Helligkeit]
 const LOOK={
  0:[{m:['#4fb3ae',.62,.9],g:['#ff8f6e',.75,1],r:['#0d7f8c',.92,1.1],h:['#8fd0bd',.35,1],b:['#0e4a5e',.6,1],l:['#8dfff0',1,1.1]},{m:['#4a3f42',.85,.42],g:['#ff7a1e',.75,.95],r:['#c2320c',.6,.75],h:['#7a5a50',.55,.7],b:['#2a1c1e',.7,.8],l:['#ffb23a',1,1.2]}],
  1:[{m:['#59a79c',.6,.95],g:['#ffb48e',.6,1],r:['#e8694f',.6,1],h:['#5fae9f',.52,.9],b:['#1c6a7c',.6,1],l:['#7dfff0',1,1.1]},{m:['#4b4148',.8,.5],g:['#ff8a2a',.7,1],r:['#ff5a1e',.7,1],h:['#5c4642',.74,.55],b:['#33262c',.7,.8],l:['#ffa42e',1,1.2]}],
  2:[{m:['#7fc6bf',.5,1],g:['#8ae0cf',.6,1],r:['#ff7d66',.8,1.35],h:['#2b7f86',.7,1],b:['#1c5f74',.7,1],l:['#8dfff0',1,1.2]},{m:['#5c4a4a',.7,.62],g:['#d8925a',.5,.8],r:['#ff5414',.7,1.1],h:['#4a2f2c',.78,.62],b:['#2c1d20',.7,.8],l:['#ffae34',1,1.3]}],
  3:[{m:['#9fe0d6',.6,1],g:['#ffc9a8',.6,1],r:['#ff7a6c',.8,1.25],h:['#a8dcc8',.3,1],b:['#12606e',.8,1.15],l:['#7dfff0',1,1.1]},{m:['#6a5c60',.6,.62],g:['#ff8a2a',.7,1],r:['#ff5a14',.75,1.05],h:['#8a6a5c',.45,.8],b:['#2e2024',.85,.72],l:['#ffa42e',1,1.2]}],
  4:[{m:['#7cc4bc',.55,.95],g:['#ff9c7c',.7,1],r:['#ff7a66',.7,1],h:['#4f8f86',.5,1],b:['#0f7f86',.8,1.1],l:['#9dfff4',1,1.1]},{m:['#5a4c4e',.8,.52],g:['#ff8420',.7,1],r:['#e0480e',.7,1],h:['#5a3c34',.6,.7],b:['#7a2412',.85,1.05],l:['#ffb23a',1,1.2]}],
  8:[{m:['#58aeb2',.6,.95],g:['#ffb08c',.75,1],r:['#ff6f5e',.65,1.05],h:['#3f8c86',.42,1],b:['#0f5b70',.7,1.05],l:['#8dfff0',1,1.1]},{m:['#4c4146',.82,.5],g:['#ff7a1c',.75,.95],r:['#ff5a10',.55,1.1],h:['#5a3a30',.6,.7],b:['#2c1f24',.8,.75],l:['#ffa42e',1,1.25]}],
  9:[{m:['#6fbcae',.6,1],g:['#ff9a86',.7,1],r:['#ff8272',.8,1.1],h:['#a8505a',.62,1.15],b:['#1f6a78',.7,1],k:['#0f8a80',.82,1.15],l:['#7dfff0',1,1.1]},{m:['#4c4044',.8,.6],g:['#ff8a2a',.7,1],r:['#ff5a14',.7,1],h:['#2e2322',.84,.62],b:['#2c1f24',.8,.8],k:['#8a2a10',.85,1],l:['#ffa02a',1,1.2]}],
  10:[{m:['#d8f0e6',.55,1],g:['#ffc0a0',.6,1],r:['#ff7a6c',.7,1],h:['#a8dcc8',.3,1],b:['#8fdcd6',.72,1.6],k:['#8fdcd6',.72,1.6],l:['#7dfff0',1,1.1]},{m:['#5e5054',.7,.6],g:['#ff8a2a',.7,1],r:['#ff5a14',.7,1],h:['#8a6a5c',.4,.8],b:['#7e1f12',.88,.95],k:['#7e1f12',.88,.95],l:['#ffb23a',1,1.2]}]};
 const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
 function klasse(r,g,b,gl){if(gl>1.5)return'l';const s=v=>Math.pow(Math.max(0,v),.4545),R=s(r),G=s(g),B=s(b),mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn,sat=mx?d/mx:0;if(sat<.24)return'm';let h=mx===R?((G-B)/d+6)%6:mx===G?(B-R)/d+2:(R-G)/d+4;h*=60;
  if(h<16||h>335)return sat>.55?'r':'h';if(h<65)return gl>=.6?'g':'h';if(h<165)return'k';return'b'}
 function mische(M,i0,L,mag){const C=M.c,G=M.gl,I=M.i,nass=!mag;for(let i=i0;i<C.length/3;i++){const o=i*3,r=C[o],g=C[o+1],b=C[o+2],k=klasse(r,g,b,G[i]),z=L[k]||L.b;if(!z)continue;const t=z.t||(z.t=Q.col(z[0]).slice()),v=lum([r,g,b])/(lum(t)||1)*z[2],q=k==='l'?Math.max(.75,Math.min(1.3,v)):Math.min(1.6,v),a=z[1];
   C[o]=r*(1-a)+t[0]*q*a;C[o+1]=g*(1-a)+t[1]*q*a;C[o+2]=b*(1-a)+t[2]*q*a;
   const kn=I[i*4],fuss=kn===FTR||kn===FTL?.42:kn===SHR||kn===SHL?.2:0;if(fuss&&k!=='l'){const f=mag?[.2,.18,.18]:[.02,.16,.1];for(let j=0;j<3;j++)C[o+j]=C[o+j]*(1-fuss)+f[j]*fuss}   // Magma: Asche an den Beinen, Atlantis: Algen
   if(nass&&(k==='m'||k==='h')&&G[i]<.5&&kn!==HIP&&(kn<17||kn>=40))G[i]=.5}}                                                              // nasser Glanz

 // ---------------------------------------------------------- KLEINE TEILE
 const KO='#ff7f6a',KO2='#ffb8a0',AL='#1f9a6a',AL2='#0c5a48',MU='#ffe6d2',MU2='#f2a893',LI='#7dfff0',SL='#2b2326',SL2='#4a3c3e',GL='#ff7a14',GL2='#ffc24a';
 // Korallenast: b Knochen, p Fuss, d Richtung, l Laenge
 const koralle=(b,p,d,l,c=KO,c2=KO2)=>{an(b,.5);const q=(t,s,h)=>[p[0]+d[0]*l*t+s[0]*l*h,p[1]+d[1]*l*t+s[1]*l*h,p[2]+d[2]*l*t+s[2]*l*h],u=Math.abs(d[1])>.8?[1,0,0]:[0,1,0],v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],r=l*.13;
  rohr([p,q(.5,v,.06),q(1,v,-.04)],[r,r*.85,r*.6],c,5);rohr([q(.35,v,.03),q(.62,v,.34),q(.95,v,.42)],[r*.7,r*.65,r*.5],c,5);if(fein())rohr([q(.55,v,.04),q(.78,v,-.26),q(1.02,v,-.34)],[r*.65,r*.6,r*.45],c,5);
  for(const e of[q(1.03,v,-.04),q(.98,v,.43)].concat(fein()?[q(1.05,v,-.35)]:[]))kug(...e,r*.95,r*.95,r*.95,c2,{n:6,m:4})};
 // Muschel: Faecher in der Ebene quer zu n. R dreht sie auf ihren Platz
 const muschel=(b,o,R,r,c=MU,c2=MU2)=>{an(b,.8);orte(o,R,()=>{const P=[[-r*.18,-r*.35]],n=fein()?6:4;for(let i=0;i<=n;i++){const a=2.75-i/n*2.36;P.push([cos(a)*r,sin(a)*r*.95]);if(i<n){const e=a-1.18/n;P.push([cos(e)*r*.9,sin(e)*r*.86])}}P.push([r*.18,-r*.35]);platte(P,c2,c,0,r*.16);for(let i=1;i<n;i++){const a=2.75-i/n*2.36;rohr([[0,-r*.2,r*.12],[cos(a)*r*.86,sin(a)*r*.82,r*.16]],[r*.05,r*.1],c,4)}kug(0,-r*.32,r*.08,r*.2,r*.16,r*.16,c2,{n:6,m:4})})};
 // Algenblatt haengt nach unten
 const alge=(b,p,l,s=1,c=AL,c2=AL2)=>{an(b,.5);rohr([p,[p[0]+.5*s,p[1]-l*.33,p[2]+.5*s],[p[0]-.3*s,p[1]-l*.68,p[2]+.2*s],[p[0]+.4*s,p[1]-l,p[2]+.7*s]],[.55,.95,.8,.05],c,4);if(fein())rohr([[p[0]+.4,p[1],p[2]-1],[p[0]-.3*s,p[1]-l*.4,p[2]-1.4],[p[0]+.3*s,p[1]-l*.74,p[2]-1]],[.45,.75,.05],c2,4)};
 const perle=(b,x,y,z,r,c='#eafff8')=>{an(b,1);kug(x,y,z,r,r,r,c,{n:7,m:5})};
 const stern5=(b,o,R,r,c=KO,c2=KO2)=>{an(b,.5);orte(o,R,()=>{for(let i=0;i<5;i++){const a=i/5*TAU+.3;rohr([[0,0,0],[cos(a)*r*.6,sin(a)*r*.6,.1],[cos(a)*r,sin(a)*r,0]],[r*.3,r*.2,.05],c,4)}kug(0,0,r*.12,r*.3,r*.3,r*.2,c2,{n:6,m:4})})};
 const flosse=(b,p,d,l,w,c,c2,quer)=>{an(b,.7);blatt(p,d,l,w,c,c2,{quer})};
 // Magma: Schlacke-Brocken, Glutader, Splitter
 const brocken=(b,x,y,z,r,c=SL,ry=r*.8)=>{an(b,.15);kug(x,y,z,r,ry,r*.92,c,{n:5,m:3,e:.8,sh:[.7,1.35]})};
 const ader=(b,P,r=.42,c=GL)=>{an(b,2);rohr(P,P.map((_,i)=>i&&i<P.length-1?r:r*.35),c,4)};
 const splitter=(b,p,d,l,r,c=SL,s=GL2)=>{an(b,.6);const q=t=>[p[0]+d[0]*l*t,p[1]+d[1]*l*t,p[2]+d[2]*l*t];rohr([p,q(.45),q(1)],[r,r*.8,.05],c,4);if(s){an(b,2);rohr([q(.62),q(1.02)],[r*.42,.05],s,4)}};
 const glut=(b,x,y,z,r,c=GL2)=>{an(b,2);kug(x,y,z,r,r,r,c,{n:6,m:4})};
 const vorn=[[0,0,1],[0,1,0],[-1,0,0]],seit=s=>[[s,0,0],[0,1,0],[0,0,s]],schulter=s=>[[1,0,0],[0,.82,-.57*s],[0,.57*s,.82]];   // Ebene nach vorn, zur Seite, schraeg auf der Schulter

 // Je Held zwei bis vier kleine Teile. Punkte im Raum des Knochens: x vorn, y oben, z rechts
 const TEILE={
  // MORVAK: Muschel am Schild, Koralle auf der Schulter, Algen am Guertel | Risse im Schild, Hoerner aus Schlacke auf der Schulter, Glut an der Klinge
  0:[()=>{muschel(SHD,[0,1,4.4],null,5.2);koralle(UAR,[-1,5.4,1.5],[-.2,.9,.35],6.4);koralle(UAR,[1.6,5,2.6],[.35,.8,.5],4.2);alge(HIP,[1.5,2,5.6],8,1);alge(HIP,[-2,2,-5.4],9,-1);for(let i=0;i<4;i++)perle(WPN,0,8+i*6,0,.95,LI)},
   ()=>{ader(SHD,[[-6,8,3.6],[-2.6,4,4.4],[-4,0,4.3],[.6,-4,4.5],[-1,-10,3.7]],.62);ader(SHD,[[-2.6,4,4.4],[3,5.6,4.3],[6.6,2,3.6]],.5);for(const s of S2){const b=s>0?UAR:UAL;splitter(b,[-.6,4.6,s*2.4],[-.25,.86,s*.45],6.6,1.7);splitter(b,[1.6,4,s*3.4],[.2,.66,s*.72],4.4,1.3)}ader(WPN,[[1,6,.6],[-.8,14,.6],[.9,22,.6],[0,34,.5]],.55);brocken(HD,-3.6,12.4,0,2.2)}],
  // BRAKK: Seepocken-Platten, Koralle auf dem Hammer, Muschel als Guertelschnalle | Magmafugen in der Haut, Hammer mit glühendem Kern
  1:[()=>{muschel(HIP,[8.6,1,0],vorn,3.6);koralle(WPN,[0,37,0],[0,1,.1],6.6);koralle(WPN,[2,30,7.6],[.2,.35,.9],5);for(const s of S2){const b=s>0?UAR:UAL;muschel(b,[0,4.4,s*5.2],schulter(s),4.6,'#e6fff6','#8fd8cc')}alge(HD,[-3,9,5.4],9,1);alge(HD,[-4,9,-5.2],8,-1)},
   ()=>{for(const s of S2){const b=s>0?UAR:UAL;ader(b,[[2,6,s*5],[4.6,1.6,s*4.6],[3.4,-3,s*5.2],[4.6,-7,s*3.6]],.62);brocken(b,-1,7,s*4.4,3.4)}ader(CH,[[9.6,9,-3],[10.3,6,-.6],[9.4,3,1.8],[8.4,0,.6]],.6);splitter(WPN,[0,36,0],[0,1,0],6,2.2);for(const s of S2)ader(WPN,[[-7,24,s*7.9],[-1,28,s*8.3],[2,24,s*8.3],[7,30,s*7.9]],.7);glut(HD,-3,11.6,0,1.5)}],
  // VORGATH: Hoerner als Koralle, Algenmaehne, Seestern | gluehende Hornspitzen, Risse auf der Brust, Schlacke auf der Schulter
  2:[()=>{for(const s of S2){koralle(HD,[1.4,11.4,s*12.6],[-.45,.86,s*.2],6.4);alge(HD,[-3.4,9,s*4.6],11,s)}stern5(UAL,[1.4,3.4,-5],seit(-1),4.4);alge(WPN,[0,20,-1.4],9,1);perle(HD,9.4,2,2.2,.8);perle(HD,9.4,2,-2.2,.8)},
   ()=>{for(const s of S2){glut(HD,6.9,19.2,s*12.5,1);ader(HD,[[4.8,16.6,s*15.2],[6.2,18.2,s*14],[7.2,20,s*12.3]],.8,GL2);brocken(s>0?UAR:UAL,-.6,5.4,s*3.6,3)}splitter(UAR,[0,6,3.6],[-.1,.86,.5],6,1.6);ader(CH,[[8.8,10,-4],[9.4,6.6,-1],[8.6,3.4,-2.6]],.55);ader(CH,[[9,9,4.6],[9.2,6,2],[8.4,2.6,3]],.55);ader(WPN,[[8,24,.9],[10,29,.8],[8,35,.7]],.6,GL2)}],
  // KAEL: Flossen am Kopf und an den Armen, Muschelmaske | Glutstreifen, Obsidiansplitter im Haar
  3:[()=>{for(const s of S2){flosse(HD,[-.6,6.6,s*5.6],[-.5,.45,s*.75],8.4,2.6,'#ff8f7c','#ffd0be',[0,0,1]);const b=s>0?FAR:FAL;flosse(b,[-2,1,s*1.6],[-.72,.5,s*.4],6.4,1.7,'#17858c','#8df0e2',[0,0,1])}muschel(CH,[5.2,8.4,0],vorn,2.9);alge(HIP,[-2.6,1.6,4.4],9,1);for(const b of[WPN,45])perle(b,0,-5.4,0,1.1,LI)},
   ()=>{for(const s of S2){splitter(HD,[-1,11.4,s*2.6],[-.42,.84,s*.32],6.2,1.3);splitter(s>0?UAR:UAL,[-.4,2.4,s*2.2],[-.2,.66,s*.72],5.4,1.4)}splitter(HD,[-2,12.4,0],[-.5,.86,0],7.4,1.5);ader(CH,[[5,10,-2.6],[5.7,7,0],[5,4,2],[4.6,1,.4]],.5);for(const b of[WPN,45])ader(b,[[1.4,3,.9],[-1,8,.9],[1,13,.8],[0,18,.6]],.5,GL2)}],
  // ULRIC: Speer mit Korallenkrone, Muschel auf dem Schild, Perlen im Bart | Schild aus Schlacke mit Glutrissen, gluehende Speerspitze
  4:[()=>{muschel(SHD,[0,-6.2,2.2],null,3.8);for(const s of S2)koralle(WPN,[0,23,s*1.4],[.05,.72,s*.68],5);stern5(CH,[7.6,8.4,4.4],vorn,2.6);alge(HD,[-4,14,4.4],10,1)},
   ()=>{ader(SHD,[[-7.6,4,1.4],[-3.4,3,2.6],[-4.4,-3,2.4],[-1,-8,1.5]],.6);ader(SHD,[[3,3.4,2.6],[5.4,.6,2.1],[8.4,2,1.3]],.55);splitter(WPN,[0,30,0],[0,1,0],8.4,1.5,SL,GL2);for(const s of S2)splitter(s>0?UAR:UAL,[-.8,3.6,s*3],[-.2,.8,s*.55],5.6,1.6);ader(HD,[[7.6,14,-3],[8.6,16.4,0],[7.6,14,3]],.45)}],
  // VOLTAR: Muschelschultern, Korallen statt Spitzen, Algen am Bart | Schlackefaeuste mit Glutfugen, Schmiedeesse auf dem Ruecken
  8:[()=>{for(const s of S2){muschel(CH,[-1,14.5,s*11.6],schulter(s),4.8);koralle(CH,[-4,17,s*8.6],[-.2,.86,s*.45],6)}stern5(HAR,[7,4.6,0],vorn,3.6);perle(HAL,7,4.6,0,1.7,LI);alge(HD,[3.4,-3,2.6],8,1);alge(HD,[3.4,-3,-2.6],7,-1)},
   ()=>{for(const b of[HAR,HAL]){ader(b,[[6.4,8,-3.6],[7.6,5,-1],[6.8,2,1.4],[5.6,-1,.6]],.62,GL2);brocken(b,1,10,0,2.8)}for(const s of S2){splitter(CH,[-5,16,s*7],[-.32,.86,s*.4],8,2.1);brocken(CH,-1.4,13.6,s*12,3.2)}glut(HIP,7.6,1.8,0,1.4)}],
  // SYLVA: das Geweih ist eine Koralle, Algenrock, Seestern | verkohlter Baum, Glut in den Aesten
  9:[()=>{for(const s of S2){koralle(HD,[-1,17,s*6.4],[-.1,.86,s*.5],7.4);koralle(HD,[1.6,12,s*8],[.2,.5,s*.84],5)}muschel(CH,[6,8,0],vorn,3);for(const[x,z]of[[4,5],[-3,6.4],[4,-5],[-3,-6.4]])alge(HIP,[x,1,z],10,z>0?1:-1);stern5(WPN,[2.8,20,0],vorn,3.4)},
   ()=>{for(const s of S2){glut(HD,-3.4,24.6,s*9.5,.95);glut(HD,2.9,20,s*12.5,.95);ader(HD,[[0,12,s*4],[-1,16,s*6],[-1.6,20,s*7.4]],.6);const b=s>0?UAR:UAL;ader(b,[[1.6,6,s*1],[2,2,s*1.4],[1.4,-3,s*1.6]],.42)}splitter(CH,[-3,13,5],[-.4,.8,.45],6,1.5);splitter(CH,[-3,13,-5],[-.4,.8,-.45],6,1.5);ader(HIP,[[5.4,-1,-3],[6.2,-5,-1],[6.6,-10,-2]],.5);ader(HIP,[[5.4,-1,3],[6.2,-4,1.6],[6.8,-9,2.6]],.5)}],
  // ZEPHIRA: Flossenkrone, Quallensaum, Perlen | Tuch mit Glutsaum, Splitter an den Klingen
  10:[()=>{flosse(HD,[-1,13,0],[-.5,.86,0],8.6,2.6,KO,KO2,[0,0,1]);for(const s of S2){flosse(HD,[-1.4,10.4,s*5.6],[-.5,.5,s*.7],7.6,2.3,KO,KO2,[0,0,1]);alge(HIP,[0,.6,s*5.6],9,s,KO,KO2)}muschel(CH,[5.6,8.6,0],vorn,2.7);for(const b of[WPN,40])perle(b,0,-6,0,1.2,LI)},
   ()=>{for(const s of S2){splitter(HD,[-1.4,12,s*3.4],[-.46,.8,s*.36],6.6,1.3);brocken(s>0?UAR:UAL,0,2,s*2,2.7);ader(HIP,[[4.4,.4,s*4],[4.8,-3,s*5],[4.2,-6.6,s*5.8]],.42)}splitter(HD,[-2,13.4,0],[-.5,.86,0],7.6,1.5);for(const b of[WPN,40])ader(b,[[0,5,1],[2.4,11,1],[6.4,16,1],[10,18.6,.8]],.5,GL2)}]};

 // Zu viele Dreiecke: die kleinsten Grundteile fallen weg (Nieten, Schnallen), nie am Kopf und nie, was leuchtet
 function spar(M,i0,i1,max){let n=M.c.length/9-max;if(n<=0)return;const T=new Map();for(let i=i0;i<i1;i++){const t=M.teil[i];let e=T.get(t);if(!e)T.set(t,e={t,n:0,a:[99,99,99],b:[-99,-99,-99],gut:true});e.n++;const b=M.i[i*4];if(M.gl[i]>1.5||b===HD||b>=48||b>=17&&b<40)e.gut=false;for(let k=0;k<3;k++){const v=M.p[i*3+k];if(v<e.a[k])e.a[k]=v;if(v>e.b[k])e.b[k]=v}}
  const L=[...T.values()].filter(e=>e.gut).map(e=>(e.g=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1],e.b[2]-e.a[2]),e)).sort((a,b)=>a.g-b.g),weg=new Set();for(const e of L){if(n<=0)break;weg.add(e.t);n-=e.n/3}
  const S={p:3,n:3,c:3,gn:3,gl:1,i:4,w:4,fest:1,teil:1},m=M.teil.slice();for(const k in S){const s=S[k],A=M[k];let j=0;for(let i=0;i<m.length;i++)if(!weg.has(m[i])||i<i0||i>=i1){for(let q=0;q<s;q++)A[j*s+q]=A[i*s+q];j++}A.length=j*s}}
 for(const ci of[0,1,2,3,4,8,9,10]){const w0=N.WAHL[ci]|0;if(N.NAME[ci]&&w0)N.setze(ci,0,false);const F0=FIG[ci];if(N.NAME[ci]&&w0)N.setze(ci,w0,false);
  [ATL,MAG].forEach((nr,w)=>N.skin(ci,nr,{name:w?'MAGMA':'ATLANTIS',rar:9,bau(C){const S=BK.W.stand,M=S().M,i0=M.teil.length;F0(C);const i1=M.teil.length;mische(M,i0,LOOK[ci][w],w);W.K=0;W.GL=0;BK.SP=.8;TEILE[ci][w]();BK.SP=1;W.K=0;W.GL=0;spar(M,i0,i1,fein()?7120:4300)}}));
  for(const nr of[ATL,MAG])delete N.SELTEN[ci][nr]}

 // ---------------------------------------------------------- VORBAUEN in der Pause vor der Helden-Welle: je Bild hoechstens ein Stueck, eine Figur dauert wenige Bilder
 const FO=()=>H3D.form;
 let letzt=0;
 function arbeite(){if(!FO().da||typeof SHELD==='undefined'||tick-letzt<20&&tick>=letzt)return;const L=SHELD.kommen();if(!L.length)return;const nr=Wv.srv.w===1?MAG:ATL;
  for(const ci of L){const k=FO().schl({ci,evo:[-1,-1,-1,-1],skin:nr,feind:1});if(FO().hat(k))continue;letzt=tick;try{FO().setz(k,H3D.NEU[ci].bau(CHARS[ci],FO().q))}catch(e){console.error('FEIND3 '+k,e);FO().setz(k,H3D.NEU[ci].bau(CHARS[ci],0))}return}}
 {const b0=H3D.begin;H3D.begin=function(){b0.apply(this,arguments);arbeite()}}
 return{an:()=>true,ATL,MAG,LOOK,TEILE,arbeite}})();
