// Fallen Thrones - SURVIVAL: 3D-FORMEN DER STUFE 4 (Bauten). Nur Bild, nie Spielregel. Werte und Namen: survival_stufe4.js
// =====================================================================================
// Gleicher Baukasten wie bauten3d.js (dessen Bauteile kommen aus BAU3D.X), angemeldet in BAU3D.VIER. Die Form folgt aus w1, der Schmuck in der Farbe von w2 zeigt, was Stufe 3 gebracht hat.
//  Turm:    schnell PFEILORKAN (Saeule mit drehendem Kranz aus Pfeilen, vier Armbrueste im Kreuz), schwer DONNERTURM (dunkle Festung, vier Blitzmasten, riesiger Donnerbolzen)
//  Moerser: feuer SPERRFEUER (runde Batterie mit sechs Rohren ringsum und Dreierrohr), flamme VULKAN (Lavaberg mit Rohr im Krater, bei FROSTFELD aus Eis)
//  Kaserne: KOENIGSBURG aus Stein, vier Ecktuerme und Krone. Banner und Waffen zeigen den Kumpan (w1)
// Budget: Turm und Moerser hoechstens 1500 Dreiecke, Kaserne 1900.
// =====================================================================================
(()=>{
 if(typeof BAU3D==='undefined'||!BAU3D.VIER)return;
 const{k:KK,C,kast,saeule,dreh,rund,kugel,leucht,flamme,EISF,kristall,stachel,standarte,wimpel,band,armbrust,teller,balken,rad,blitz,schwert,um,TAU,WF}=BAU3D.X,mal=(c,f)=>KK().mul(c,f),neu=()=>KK().mkB();
 const GOLD='#ffd040';

 // ---------------------------------------------------------- TURM
 // PFEILORKAN: weisse Saeule mit goldenen Rippen, ringsum zwei Reihen gluehender Pfeilspitzen, oben ein Kreuz aus vier Armbruesten unter einem Windrad
 function orkan(w2,fc){const B=neu(),H=neu(),F=neu(),G=neu(),go=C(GOLD),ac=C(WF[w2]||GOLD),st=C('#e4dcc8'),sd=C('#9a8e78'),ho=C('#8a5a32'),hd=C('#5a3a1e');
  saeule(B,0,0,0,5,14.2,13,8,C('#a8b0ba'),C('#737c88'));saeule(B,0,0,5,32,10.4,8.2,8,st,sd);
  um(4,(a,x,z)=>{balken(B,[x*13.4,2,z*13.4],[x*8.6,26,z*8.6],1.5,go,mal(go,.7));kugel(B,x*13.2,6,z*13.2,2.3,go,5)},.785);
  // zwei Kraenze aus Pfeilen
  for(const[y,r,n,o,l]of[[14.5,11.4,8,.39,8],[25.5,11.8,12,.13,9]]){saeule(B,0,0,y-2.4,y+2.4,r-.6,r-.6,8,ho,hd,go);rund(B,0,0,[[y-2.6,r+.2],[y-1.4,r+.2]],8,[go],Math.PI/8);leucht(B,1.05,()=>um(n,(a,x,z)=>stachel(B,x*(r-1),y+.6,z*(r-1),l,1.7,-a,.1,ac,4),o))}
  rund(B,0,0,[[30,9],[34,13.4]],8,[fc,mal(fc,1.25)],Math.PI/8);saeule(B,0,0,34,36.4,13.6,13.6,8,go,mal(go,.7),C('#c48a4c'));um(8,(a,x,z)=>kast(B,x*12.2-1.4,x*12.2+1.4,36,39.2,z*12.2-1.4,z*12.2+1.4,st,sd),.39);
  wimpel(B,F,-3,30,62,-12.6,fc,1,[.5,-1]);
  if(w2==='eis'){um(6,(a,x,z,i)=>kristall(B,x*11.8,0,z*11.8,i%2?14:10,2.7,-a,-.35),.4);um(8,(a,x,z,i)=>rund(B,x*13.2,z*13.2,[[25+(i%3)*2,0],[34,1.7]],4,[C('#e8fbff'),C('#74bff0')]))}
  else leucht(F,.7,()=>um(16,(a,x,z,i)=>{const b=a+TAU/16,m=a+TAU/32,p=[x*14,34,z*14],q=[Math.cos(b)*14,34,Math.sin(b)*14],t=[Math.cos(m)*14.5,28,Math.sin(m)*14.5];KK().quad(F,q,p,t,t,i%2?C('#fff0d0'):ac);KK().quad(F,p,q,t,t,i%2?C('#fff0d0'):ac)}));
  // Waffe: vorn eine grosse Repetier-Armbrust, dazu drei kleine nach den anderen Seiten
  teller(H,9,3,go);saeule(H,0,0,3,9,5.6,4.6,8,ho,hd);armbrust(H,{y:6,l:14,w:11,d:1.8,bo:'#d8a030',sp:WF[w2]||'#ffe27a',sl:7,bl:16,gl:1});for(const i of[1,2,3])armbrust(H,{y:5,l:9.6,w:6,d:1.1,ry:i*Math.PI/2,bo:'#d8a030',sp:WF[w2]||'#ffe27a',sl:5,gl:1});
  if(w2==='salve')for(const s of[1,-1])armbrust(H,{z:s*4.4,y:9.4,l:11.4,w:5,d:1.2,ry:-s*.2,bo:'#d8a030',sp:'#ff9a2e',sl:6,gl:1});
  // Windrad: acht geschwungene Klingen um eine leuchtende Kugel
  saeule(H,0,0,9,20,1.7,1.2,6,go);leucht(H,.9,()=>um(8,(a,x,z,i)=>{const b=a+.62,c=i%2?ac:C('#fff6dc'),p=[x*3,20.6,z*3],q=[Math.cos(a+.2)*9.4,18.4,Math.sin(a+.2)*9.4],r=[Math.cos(b)*13,21.6,Math.sin(b)*13],s=[Math.cos(b)*5,22.4,Math.sin(b)*5];KK().quad(H,p,q,r,s,c,c,mal(c,1.15),c);KK().quad(H,s,r,q,p,mal(c,.75))}));
  leucht(H,1.2,()=>kugel(H,0,22.4,0,3.6,ac,6));stachel(H,0,25,0,7,1.4,0,1.57,go);return{B,H,F,G,hy:36.4}}

 // DONNERTURM: schwere dunkle Festung, an den Ecken Kupfermasten mit Blitzkugeln, in der Mitte ein Bolzen, der selbst ein Blitz ist
 function donner(w2,fc){const B=neu(),H=neu(),F=neu(),G=neu(),gi=w2==='gift',ac=C(WF[w2]||'#8fb4ff'),bl=C(gi?'#8dff4a':'#9fc8ff'),st=C(gi?'#5d7060':'#5a6484'),sd=C(gi?'#334238':'#2e3550'),go=C(GOLD),ku=C('#c07a40'),ku2=C('#e8a860'),ei=C('#3a4258'),r=1.414;
  leucht(B,.3,()=>{saeule(B,0,0,0,7,13.4*r,12.2*r,4,mal(st,.85),sd);saeule(B,0,0,7,24,10.4*r,8.9*r,4,st,sd);saeule(B,0,0,24,27,9.9*r,10.6*r,4,fc,mal(fc,.8));saeule(B,0,0,27,30,11.6*r,11.6*r,4,ei,mal(ei,.7),C('#4a4658'));for(const x of[-1,0,1])for(const z of[-1,0,1])if(!!x!==!!z)kast(B,x*10-2.2,x*10+2.2,30,34,z*10-2.2,z*10+2.2,st,sd)});
  // Tore mit Blitz-Zeichen auf allen vier Seiten
  for(const[x,z]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=(u,y,o)=>[x*(o)+z*u,y,z*(o)-x*u];leucht(B,1.1,()=>{balken(B,p(2.4,22.4,10.3),p(-2.4,15,11),.9,bl,bl);balken(B,p(-2.4,15,11),p(2.4,15.6,11),.9,bl,bl);balken(B,p(2.4,15.6,11),p(-1.6,8.4,11.8),.9,bl,bl)})}
  // Blitzmasten
  um(4,(a,x,z)=>{const X=x*15.6,Z=z*15.6;saeule(B,X,Z,0,30,2.7,2,6,ku,mal(ku,.6));for(const y of[8,16,24])rund(B,X,Z,[[y,3.1],[y+1.6,3.1]],6,[ku2]);rund(B,X,Z,[[30,3.2],[33,1.7],[42,1.1]],6,[go,ku2,ku2]);leucht(B,1.2,()=>kugel(B,X,44.6,Z,3,C('#ffffff'),6));leucht(B,1.05,()=>rund(B,X,Z,[[43.8,3.8],[44.6,4.5],[45.4,3.8]],6,[ac]))},.785);
  leucht(F,1.1,()=>um(4,(a,x,z,i)=>{const b=a+TAU/4;if(i===1)return;blitz(F,[x*15.6,44.6,z*15.6],[Math.cos(b)*15.6,44.6,Math.sin(b)*15.6],1.7,.75,i%2?ac:bl,4)},.785));
  wimpel(B,F,0,30,62,-12,fc,1,[.5,-1]);if(gi)um(7,(a,x,z,i)=>{leucht(B,1.05,()=>kugel(B,x*16.6,1.4,z*16.6,i%2?2.9:2.1,C('#8dff4a'),5))},.2);
  // Waffe: Eisenlafette, Fluegel als Blitze, der Bolzen traegt eine Donnerkugel
  teller(H,9,3,ei);kast(H,-10,6,3,8,-4.4,4.4,C('#4a4e6a'),ei);for(const s of[1,-1]){rad(H,-4,8,s*6.6,6,go,ku);kast(H,-9,16,8,10.4,s*3.6-.9,s*3.6+.9,go,mal(go,.7))}
  leucht(H,1.1,()=>{for(const s of[1,-1]){blitz(H,[13,10,s*2],[1,12,s*18.5],2.6,1.9,ac,4);blitz(H,[9,13,s*2],[-4,16.4,s*13.4],2.1,1.2,bl,3)}dreh(H,S=>rund(S,0,0,[[-11,1.6],[11.6,1.6],[12.6,4.2],[22.5,0]],5,[bl,ac,C('#ffffff'),C('#ffffff')]),0,12.4,0,0,-Math.PI/2);kugel(H,-9,17.4,0,4.6,gi?C('#c8ff7a'):C('#ffffff'),7)});
  um(4,(a,x,z)=>balken(H,[-9+x*5.4,8,z*5.4],[-9+x*3,20.4,z*3],.7,go),.785);rund(H,-9,0,[[20,3.6],[21.4,3.6],[27,0]],6,[go,go,ku2]);return{B,H,F,G,hy:30}}

 // ---------------------------------------------------------- MOERSER
 // Rohr entlang +y: L Laenge, r Weite, c Farbe, g Ringe
 const rohr=(S,L,r,c,g,n=8)=>{rund(S,0,0,[[-2,r*.6],[0,r*.95],[L-1.5,r]],n,[mal(c,.6),mal(c,.8),c],Math.PI/n);saeule(S,0,0,L-2,L+1,r*1.22,r*1.22,n,g,mal(g,.75),C('#14161c'));rund(S,0,0,[[L*.3,r*1.1],[L*.3+2,r*1.1]],n,[g],Math.PI/n)};
 // SPERRFEUER: gepanzerte Drehbatterie. Sechs Rohre zeigen im Kranz nach aussen, oben drei grosse Rohre
 function sperr(w2,fc){const B=neu(),H=neu(),F=neu(),G=neu(),go=C(GOLD),ac=C(WF[w2]||GOLD),ei=C('#4a5264'),el=C('#8a96aa'),br=C('#c8902c'),st=C('#a8b0ba'),sd=C('#737c88'),sp=w2==='splitter';
  saeule(B,0,0,0,5,15.6,14.4,12,st,sd);saeule(B,0,0,5,12,12.6,11.4,12,ei,mal(ei,.6));saeule(B,0,0,12,14,12.8,12.8,12,mal(fc,1.2),null,br);band(B,9.8,1.4,12.2,12,ac);
  um(6,(a,x,z)=>{dreh(B,S=>rohr(S,8,3.1,ei,go,7),x*10.4,6,z*10.4,-a,-1.02);leucht(B,1.2,()=>dreh(B,S=>saeule(S,0,0,9.1,9.4,2.5,2.5,6,ac,null,C('#fff0b0')),x*10.4,6,z*10.4,-a,-1.02));kast(B,x*14.8-1.2,x*14.8+1.2,4,6.2,z*14.8-1.2,z*14.8+1.2,go)},.52);
  for(const[a,s]of[[1.05,2.2],[2.1,2.2],[4.2,2.2]]){const x=Math.cos(a)*16.4,z=Math.sin(a)*16.4;for(const[u,v,y]of[[-1,-1,1],[1,-1,1],[0,.9,1],[0,-.2,2.5]])kugel(B,x+u*s,y*s,z+v*s,s,C('#2c313e'),5)}
  if(sp)um(6,(a,x,z,i)=>stachel(B,x*12.6,12.6,z*12.6,i%2?8:6,2,-a,.5,C('#dfe6f0')),.26);
  wimpel(B,F,-4,12,42,-12.4,fc,1,[.5,-1]);
  // Waffe: Panzerwiege mit drei Rohren und Schild
  teller(H,9.6,2.6,br);for(const s of[1,-1]){kast(H,-6,6,3,14,s*8.6-1.1,s*8.6+1.1,el,ei);rad(H,-1,8,s*10.4,4.4,go,C('#7a4e28'))}kast(H,-7,-3,3,11,-7.8,7.8,ei);
  for(const[z,L,r,y]of[[-5.3,13,3.9,5],[5.3,13,3.9,5],[0,16,4.5,7]]){dreh(H,S=>{rohr(S,L,r,z?ei:C('#39404f'),go);if(sp)um(5,(a,x,q)=>dreh(S,Q=>rund(Q,0,0,[[0,1.5],[6,0]],4,[C('#8a96aa'),C('#eef4fc')]),x*r*1.1,L-2,q*r*1.1,-a,-.7),.3)},0,y,z,0,-.8);leucht(H,1.2,()=>dreh(H,S=>saeule(S,0,0,L+1.1,L+1.4,r*.86,r*.86,8,ac,null,C('#fff0b0')),0,y,z,0,-.8))}
  return{B,H,F,G,hy:14}}

 // VULKAN: Berg aus Schollen mit Glutadern, im Krater sitzt ein Rohr mit Zaehnen. FROSTFELD: Gletscher statt Lava
 function vulkan(w2,fc){const B=neu(),H=neu(),F=neu(),G=neu(),eis=w2==='frost',g1=C(eis?'#a8d8f4':'#5c4644'),g2=C(eis?'#5a9ad0':'#372628'),g3=C(eis?'#dff6ff':'#7a5c54'),gl=C(eis?'#7fe8ff':'#ff6a1a'),gh=C(eis?'#ffffff':'#ffd850'),go=C(GOLD),fl=eis?EISF:null,N=12,R=[[0,17],[4,14.4],[9,12.3],[14,10.3],[17.4,9.8]];
  // Schollen: jeder zweite Keil springt vor, dazwischen laufen Glutadern
  const P=(i,j)=>{const a=i/N*TAU,o=(i*7+j*5)%4*.5,r=R[j][1]*(i%2?1.07:.94)+o;return[Math.cos(a)*r,R[j][0]+(j?((i*5+j*3)%3-1)*.7:0),Math.sin(a)*r]};
  leucht(B,eis?.4:.22,()=>{for(let j=0;j<R.length-1;j++)for(let i=0;i<N;i++){const k=(i+1)%N,c=(i+j)%3?g2:g1,d=(i+j)%2?g1:g3;KK().quad(B,P(k,j),P(i,j),P(i,j+1),P(k,j+1),c,c,d,d)}});
  leucht(B,1.15,()=>{for(let i=1;i<N;i+=2){for(let j=0;j<R.length-1;j++){const p=P(i,j),q=P(i,j+1),k=1.035,s=i%4===1&&j%2?.8:1.25;balken(B,[p[0]*k,p[1]+.3,p[2]*k],[q[0]*k,q[1]+.3,q[2]*k],s*(1-j*.12),j>1?gh:gl,gl)}}saeule(B,0,0,15.8,16.6,9.2,9.2,10,gl,null,gh)});
  um(9,(a,x,z,i)=>{const X=x*(16+i%3*1.1),Z=z*(16+i%3*1.1);if(eis)kristall(B,X,0,Z,[11,7,15][i%3],[2.9,2.3,3.5][i%3],-a,-.36);else{dreh(B,S=>rund(S,0,0,[[0,2.8],[[6.4,4,9][i%3],0]],5,[g2,g3]),X,0,Z,-a,-.3);if(i%3===0)flamme(F,X*.86,7,Z*.86,6,2)}},.3);
  um(5,(a,x,z,i)=>flamme(F,x*9.9,16.4,z*9.9,i%2?6.5:9,2.7,fl),.9);if(w2==='inferno')um(6,(a,x,z,i)=>flamme(F,x*13,7.6,z*13,i%2?5.5:8,2.2),.2);
  rund(B,0,0,[[17.8,10.1],[19.2,11],[20.4,9.8]],10,[mal(fc,1.2),mal(fc,1.35),mal(fc,.9)]);wimpel(B,F,-5,13,42,-10.8,fc,1,[.5,-1]);
  // Rohr als Drachenmaul
  const rc=C(eis?'#3f7fb8':'#8a1c14');for(const s of[1,-1])kast(H,-4,4,0,8,s*7-.9,s*7+.9,C(eis?'#7fb8dc':'#4a3a40'));
  dreh(H,S=>{rund(S,0,0,[[-3,4],[0,7.2],[12,6.6],[16,8.4],[19,8.4]],8,[mal(rc,.5),mal(rc,.8),rc,mal(rc,1.2),go],Math.PI/8);saeule(S,0,0,18.4,19.4,8.6,8.6,8,go,mal(go,.7),C('#1a0c0a'));um(8,(a,x,z)=>dreh(S,Q=>rund(Q,0,0,[[0,1.6],[6.4,0]],4,[C('#f4ead8'),C('#ffffff')]),x*7.4,19,z*7.4,-a,.22),.39);for(const s of[1,-1]){dreh(S,Q=>rund(Q,0,0,[[0,2.4],[7,1.7],[13,0]],5,[go,go,C('#fff0b0')]),-6,13,s*5,s*.5,.75);leucht(S,1.2,()=>kugel(S,-7,15.4,s*3.4,1.7,gh,5))}for(const y of[3,7.4])rund(S,0,0,[[y,7.6],[y+1.6,7.6]],8,[go],Math.PI/8);for(let i=0;i<S.p.length;i++)S.p[i]*=.78},0,5,0,0,-.72);
  leucht(H,1.2,()=>dreh(H,S=>saeule(S,0,0,15.2,15.5,5.5,5.5,8,gl,null,gh),0,5,0,0,-.72));const mx=Math.sin(.72)*15.9,my=5+Math.cos(.72)*15.9;flamme(G,mx,my-1.4,0,9,4.4,fl);flamme(G,mx+2,my-2,2.4,6.5,2.8,fl);flamme(G,mx+1,my-2,-2.6,6,2.5,fl);
  return{B,H,F,G,hy:16.6}}

 // ---------------------------------------------------------- KASERNE
 // KOENIGSBURG: Bergfried mit Krone, vier Ecktuerme, grosses goldenes Tor (zeigt nach +z). Dach und Tuch in der Farbe des Besitzers, Banner und Waffen in der des Kumpans
 function burg(w1,w2,fc){const B=neu(),F=neu(),go=C(GOLD),gd=mal(go,.68),wf=C(WF[w1]||GOLD),st=C('#c4c8d0'),sd=C('#7e8696'),su=C('#5c6474'),da=mal(fc,1.15),dd=mal(fc,.7),ho=C('#6a4426'),r=1.414;
  saeule(B,0,0,0,2.4,21*r,20.4*r,4,su,mal(su,.7));
  // Mauern mit Zinnen, Ecktuerme mit spitzen Daechern
  for(const s of[1,-1]){kast(B,s*15-1.8,s*15+1.8,2,14,-14,14,st,sd);for(const z of[-8,-2.6,2.6,8])kast(B,s*15-2,s*15+2,14,17,z-1.5,z+1.5,st,sd)}kast(B,-14,14,2,14,-16.4,-12.8,st,sd);for(const s of[1,-1])kast(B,s*10-4.6,s*10+4.6,2,14,12.8,16.4,st,sd);
  um(4,(a,x,z,i)=>{const X=x*21,Z=z*20.6,v=z>0;saeule(B,X,Z,0,21,4.6,4.2,8,st,sd);saeule(B,X,Z,19,23,5.4,5.4,8,st,sd);rund(B,X,Z,[[14,4.9],[15.6,4.9]],8,[go],.39);rund(B,X,Z,[[22.6,6.4],[36,0]],8,[dd,da],.39);kugel(B,X,37,Z,1.5,go,5);leucht(B,1.1,()=>kast(B,X-1,X+1,9,13,Z+(v?4:-4.6),Z+(v?4.6:-4),C('#ffd870')))},.785);
  // Torhaus: Bogen, zwei Fluegel aus Gold und Holz, darueber das Fallgitter
  kast(B,-7.6,7.6,2,21,12,17.6,st,sd);for(const x of[-6,-2,2,6])kast(B,x-1.3,x+1.3,21,24,13,17.6,st,sd);kast(B,-5.4,5.4,2,14.6,17.4,18.4,go,gd);kast(B,-4.4,4.4,2,13.6,18.2,18.8,ho);for(const x of[-2.9,0,2.9])kast(B,x-.35,x+.35,2,13.6,18.6,19.2,go);for(const y of[5,10])kast(B,-4.4,4.4,y,y+.9,18.6,19.2,go);leucht(B,1.1,()=>rund(B,0,18,[[15.6,0],[18.2,2.4],[20.8,0]],4,[wf]));
  // Bergfried mit Krone
  saeule(B,0,-3,2,26,9.6,8.4,8,st,sd);saeule(B,0,-3,24.6,29,10,10.4,8,st,sd);rund(B,0,-3,[[20,9.2],[22.4,9]],8,[wf],.39);leucht(B,1.1,()=>um(8,(a,x,z,i)=>{if(i%2)kast(B,x*8.8-1.1,x*8.8+1.1,12,17,z*8.8-4.1,z*8.8-1.9,C('#ffd870'))},0));
  rund(B,0,-3,[[29,10.8],[38,6.4],[40,6.4]],8,[dd,da,go],.39);leucht(B,.55,()=>{rund(B,0,-3,[[40,6],[43,7.4],[44.4,7.4]],10,[gd,go,go]);um(5,(a,x,z)=>{rund(B,x*6.8,z*6.8-3,[[43.6,1.9],[51,0]],4,[go,C('#fff0b0')])},.31)});leucht(B,1.15,()=>{um(5,(a,x,z)=>kugel(B,x*7.4,42.6,z*7.4-3,1.3,wf,5),.94);kugel(B,0,46.6,-3,3,wf,6)});
  wimpel(B,F,-15,20,50,-15,fc,1,[-1,.5]);
  // Banner des Kumpans links und rechts vom Tor, dazu seine Waffe
  for(const s of[1,-1])standarte(B,F,s*11,2,20,28,10,16,mal(wf,.72),w1,null,[s,.12]);
  if(w1==='ritter')for(const s of[1,-1])schwert(B,s*18,0,20.5,26,s*.3,-s*.12);
  if(w1==='schuetze')for(const s of[1,-1]){saeule(B,s*18,20.5,0,8,2.6,3.2,6,C('#8a4a2a'),C('#5a2c16'));leucht(B,1.05,()=>um(5,(a,x,z)=>stachel(B,s*18+x*1.6,7,20.5+z*1.6,9,1.2,-a,1.3,C('#ffb03a')),.2))}
  if(w1==='tank')for(const s of[1,-1]){dreh(B,S=>{rund(S,0,0,[[0,4.6],[6,5.4],[12,3.6],[15,0]],6,[C('#4e5a5e'),C('#7d8a8c'),C('#98a6a8')]);leucht(S,1.1,()=>{for(const q of[1,-1])kugel(S,q*1.7,9.4,4.2,1.1,wf,5);balken(S,[-3.4,2.4,5],[1,5.6,5.4],.55,wf);balken(S,[1,5.6,5.4],[3.6,3,5],.55,wf)})},s*18,0,20.5,0,0)}
  return{B,H:null,F,G:null,hy:0}}

 // GROBE FORM je Bauart, nur fuer den Schatten: unsichtbar, haengt in bauten3d.js als ein Netz fuer alle Bauten der Stufe 4. Gleicher Umriss, rund ein Zehntel der Dreiecke
 const g=[1,1,1],T=(B,x,z,y0,y1,r0,r1,n)=>saeule(B,x,z,y0,y1,r0,r1,n,g);
 Object.assign(BAU3D.GROB,{
  orkan(B){T(B,0,0,0,5,14.2,13,6);T(B,0,0,5,32,10.8,9,6);T(B,0,0,30,39,11,14,6);balken(B,[-3,34,-12.6],[-3,62,-12.6],.8,g)},
  donner(B){const r=1.414;T(B,0,0,0,7,13.4*r,12.2*r,4);T(B,0,0,7,34,10.6*r,11*r,4);um(4,(a,x,z)=>T(B,x*15.6,z*15.6,0,47,2.7,2,4),.785);balken(B,[0,34,-12],[0,62,-12],.8,g)},
  sperr(B){T(B,0,0,0,5,15.6,14.4,8);T(B,0,0,5,14,13,12.8,8);um(6,(a,x,z)=>balken(B,[x*10,6,z*10],[x*18,11,z*18],3,g),.52);balken(B,[-4,14,-12.4],[-4,42,-12.4],.8,g)},
  vulkan(B){T(B,0,0,0,4,17.6,14.8,8);T(B,0,0,4,20,14.8,10,8);um(5,(a,x,z)=>T(B,x*16,z*16,0,9,2.8,.1,4),.3);balken(B,[-5,16,-10.8],[-5,42,-10.8],.8,g)},
  burg(B){const r=1.414;T(B,0,0,0,15,16.6*r,16.4*r,4);um(4,(a,x,z)=>{T(B,x*21,z*20.6,0,22,4.9,4.9,6);T(B,x*21,z*20.6,22,36,6.4,0,6)},.785);kast(B,-7.6,7.6,2,23,12,17.6,g);T(B,0,-3,2,29,9.8,10,6);T(B,0,-3,29,40,10.8,6.4,6);T(B,0,-3,40,49,6.4,7,5)}});
 BAU3D.VIER.arrow=(w1,w2,fc)=>w1==='schwer'?donner(w2,fc):orkan(w2,fc);
 BAU3D.VIER.mortar=(w1,w2,fc)=>w1==='flamme'?vulkan(w2,fc):sperr(w2,fc);
 BAU3D.VIER.spawn=burg;
})();
