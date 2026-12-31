// Fallen Thrones - 3 gegen 3: TEXTE UND VORFUEHRUNG in der Heldenwahl. Haengt sich an attTabs, DEMO, AEVO, stepPrev und drawDetail (js/lobby.js)
// =====================================================================================
// Ein wahrer Satz je Attacke (hoechstens 78 Zeichen). Wer in arena_attacken.js oder arena_ulti.js etwas aendert, aendert auch den Satz
(()=>{
 const T=[
  ['Ein breiter Bogen mit dem Schwert trifft alle vor dir.','Stuermt geradeaus. Das Schild haelt Schuesse von vorn ab, Mauern stoppen dich.','Ein Riesenschwert faellt auf die Stelle, die du waehlst.'],
  ['Ein breiter, langsamer Schlag. Er macht viel Schaden und stoesst weg.','Ein Riss laeuft nach vorn durch den Boden und macht Getroffene langsam.','Weiter Sprung ueber Mauern. Die Landung zerbricht Mauern und trifft alle.'],
  ['Die Axt schwingt einmal rundum und trifft alle in der Naehe.','Springt ueber Mauern und landet wirbelnd. Wer nah ist, wird oft getroffen.','5 Sekunden Rausch: mehr Schaden, mehr Tempo, und Treffer heilen dich.'],
  ['Zwei schnelle Stiche. Kurze Reichweite, aber laedt am schnellsten nach.','Springt durch den Schatten an die gewaehlte Stelle, auch ueber Mauern.','Jagt mit bis zu fuenf Spruengen durch die Gegner.'],
  ['Wirft den Speer am weitesten von allen. Weiter weg trifft er staerker.','Ein Speer aus Eis friert den ersten Getroffenen kurz ein.','Drei Geisterwoelfe stuermen los, beissen Gegner und bremsen sie.'],
  ['Wirft eine Knochenbombe ueber Mauern. Danach bleibt eine Giftpfuetze liegen.','Ruft einen Skelett-Knecht an die gewaehlte Stelle. Er kaempft fuer dich.','Drei Geisterhaende packen an der gewaehlten Stelle zu und heilen dich.'],
  ['Ein Faecher aus Blutsplittern. Nah trifft er hart, weit weg nur schwach.','Wirbelt durch Gegner hindurch, trifft mehrmals und heilt dich dabei.','Eine Mondsichel fliegt hin und zurueck, schneidet durch alle und heilt dich.'],
  ['Wirft drei Lichtfedern nebeneinander. Nah treffen alle drei.','Ein Siegel am Boden verletzt Gegner und heilt dein Team darin.','Lichtstrahlen fallen auf die gewaehlte Stelle. Dein Team dort wird geheilt.'],
  ['Ein schneller Blitz fliegt geradeaus.','Eine Blitzkugel springt vom ersten Gegner auf die naechsten ueber.','Eine Gewitterwolke laesst an der gewaehlten Stelle Blitze fallen.'],
  ['Wirft eine Samenbombe ueber Mauern. Sie explodiert nach kurzer Zeit.','Wurzeln brechen an der gewaehlten Stelle aus und halten Gegner fest.','Ein grosses Wurzelfeld haelt alle darin fest und verletzt sie.'],
  ['Die Sichel fliegt hin und zurueck und kann zweimal treffen.','Ein Wirbelsturm schiebt Gegner vor sich her und von dir weg.','Drei Sturmsicheln fliegen los und schleudern Gegner weit weg.'],
  ['Ein kraeftiger Schlag mit der Axt nach vorn.','Stuermt geradeaus. Getroffene taumeln, Mauern stoppen dich.','Drei Bebenwellen treffen alle rundum. Jede reicht weiter als die davor.'],
  ['Wirft einen Schlammklumpen. Wer getroffen ist, laeuft kurz langsamer.','Legt eine Grube, die Gegner nicht sehen. Wer hineinfaellt, steckt fest.','Ein Erdwall waechst vor dir. Gegner und ihre Schuesse kommen nicht durch.'],
  ['Schwingt den Kopf an der Kette in einem weiten Bogen.','Wirft den Kopf weit, auch in Buesche. Nochmal druecken: du springst hin.','Der Blick des Kopfes laesst alle Gegner vor dir kurz erstarren.'],
  ['Der Schatten kratzt in einer langen Linie und trifft alle darauf.','Pustet die Kerze aus: 3 Sekunden unsichtbar, der Schatten trifft haerter.','Der riesige Schatten steht auf und schlaegt 6 Sekunden um sich.'],
  ['Tatze breit vorn, dazu sticht die lange Lanze weit nach vorn.','Der Panda stuermt los und wirft den ersten Getroffenen zur Seite.','Ein Gebruell nach vorn: getroffene Gegner fliehen kurz vor dir.'],
  ['Eine violette Welle laeuft nach vorn und trifft alle darin.','Ein Schattenthron steht eine Weile und schiesst. Nochmal: er fliegt zu dir.','Der Thron springt und landet. Alle Gegner im Kreis muessen knien.']];
 // Passive, die sich auf den schweren Schlag bezogen haben
 const P={1:'Nichts bringt dich ins Taumeln, solange du gerade angreifst.',8:'Dein Angriff ist ein Blitz und trifft von weitem.',11:'Nichts bringt dich ins Taumeln, solange du gerade angreifst.',
  12:'Deine Gruben sieht der Gegner nicht.',13:'Liegt dein Kopf woanders, schlaegst du mit der Faust.',14:'Du bist klein und flink, hast aber wenig Leben.',
  15:'Nichts bringt dich ins Taumeln, solange du gerade angreifst.',16:'Steht dein Schattenthron, laeufst du schneller.'};
 AH.TEXT=T;AH.PTEXT=P;   // weitere Helden tragen sich hier ein (arena_neu6.js)
 const an=()=>!!sel&&sel.gm==='arena';
 const t0=attTabs;attTabs=function(ci){const L=t0(ci);if(!an())return L;const N=AH.NAME[ci],Q=L.filter(l=>l[0]!=='s1');for(const l of Q){if(l[0]==='u'){l[0]='a_u';l[4]=T[ci][2]}if(l[0]==='p'&&P[ci])l[4]=P[ci]}
  return[['a_a','ANGRIFF','#a83a2a',N[0],T[ci][0]],['a_s','SPEZIAL','#2a7ab0',N[1],T[ci][1]],...Q]};
 // Ohne offene Vorfuehrung zeigt der Held oben nur, was es im 3 gegen 3 gibt
 const p0=stepPrev;stepPrev=function(p){p0(p);if(an()&&p.act==='heavy'&&p.at===0){p.mv=getMove(p.ci,'light');p.act='light'}};
 // Leben und Entwicklungen kommen im 3 gegen 3 aus AH. Nur waehrend des Malens getauscht, CHARS und EVO bleiben unveraendert
 const d0=drawDetail;drawDetail=function(ci,side){if(!an())return d0(ci,side);const C=CHARS[ci],E=EVO[ci][0],h=C.hp,A=E.map(e=>[e.n,e.d]);try{C.hp=AH.W[ci].hp;E.forEach((e,i)=>{e.n=AH.EV[ci][i].n;e.d=AH.EV[ci][i].d});d0(ci,side)}finally{C.hp=h;E.forEach((e,i)=>{[e.n,e.d]=A[i]})}};

 // Zwei Knoepfe mit den Namen, darunter in lesbarer Schrift, was die gewaehlte Entwicklung tut. Getroffen werden die Flaechen aus AEVO.step (y 107 bis 134)
 AEVO.draw=function(ci,side){const a=AEVO.wahl(side),w=(RW()-4)/2;txt('ENTWICKLUNG',RX,97,8,'#d8b8ff');if(!TOUCH.on)txt('[X]',RX+RW(),98,6,'#9a8ab8','right');
  for(let i=0;i<2;i++){const E=EVO[ci][0][i],x=RX+i*(w+4),on=i===a,c=E.look.glow||E.look.wg||'#c080ff';ctx.fillStyle=ST.F.tinte;ST.rund(x-1,106,w+2,15,4);ctx.fill();ctx.fillStyle=on?'#4a2a86':'#181228';ST.rund(x,107,w,13,3);ctx.fill();ctx.strokeStyle=on?c:'#4a3c6a';ctx.lineWidth=on?1.6:1;ctx.stroke();ANZ.zeile(E.n,x+w/2,110,w-8,on?'#ffffff':'#a99cc0')}
  const Q=ANZ.passt(EVO[ci][0][a].d,RW(),2);Q.L.forEach((l,i)=>txt(l,RX,122+i*7+(Q.L.length<2?3:0),Math.min(Q.g,7),'#e8dcff'))};

 // ---------------------------------------------------------- VORFUEHRUNG. Wie DEMO: alles folgt nur aus t, gemalt mit den echten Bildern aus dem Kampf. Boden y=0, Held x=30, Gegner x=122
 const HX=30,EX=122,FB={slot:0,team:0,x:HX,y:0,f:1,ci:0},FL=AH.FLUG;
 function vor(ci,k,TT,C){const Z=k==='a_a'?130:ci===5?210:140,t=TT%Z,H={x:HX,y:0,act:'idle',at:TT,a:1},E={x:EX,f:-1,act:'idle',at:TT+30,fl:0,tint:null},V=[],B=[];
  const ani=(act,s=14)=>{const m=getMove(ci,act),r=Math.min(m.r,18),a=Math.min(m.a,10);if(t>=s&&t<s+m.s+a+r){H.act=act;H.mv=m;H.at=t-s}return s+m.s},
   tr=(s,n=1,g=8,kb=3)=>{for(let i=0;i<n;i++){const u=t-s-i*g;if(u>=0&&u<9){E.fl=u<4?1:0;E.x+=kb*Math.sin(u/9*Math.PI);V.push(()=>{ctx.globalAlpha=1-u/9;ctx.strokeStyle='#fff2a0';ctx.lineWidth=2;for(let j=0;j<6;j++){const w=j*1.05+.3,r=5+u*1.6;ctx.beginPath();ctx.moveTo(E.x+Math.cos(w)*r,-24+Math.sin(w)*r);ctx.lineTo(E.x+Math.cos(w)*(r+5),-24+Math.sin(w)*(r+5));ctx.stroke()}})}}},
   gs=(ty,s,L,o={})=>{const a=Math.floor(t-s);if(a<0||a>=L)return;const vx=o.vx||0,vy=o.vy||0,q=Object.assign({t:ty,o:0,r:20,col:0,hs:[]},o,{age:a,vx,vy,x:(o.x??HX)+vx*a,y:(o.y||0)+vy*a});if(o.w)o.w(q,a);B.push(()=>AA.ist(q)?AA.boden(q):AU.boden(q));V.push(()=>drawWProj(q))},
   bogen=(s,r,c)=>{const u=(t-s)/12;if(u>=0&&u<1)V.push(()=>{ctx.globalAlpha=1-u;ctx.strokeStyle=c;ctx.lineWidth=4*(1-u)+1;ctx.beginPath();ctx.ellipse(H.x,-18,r,r*.6,0,-1.1,-1.1+2.2*Math.min(1,u*2.5));ctx.stroke()})},
   ring=(x,s,r,c)=>{const u=(t-s)/18;if(u>=0&&u<1)B.push(()=>{ctx.globalAlpha=1-u;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,0,r*(.5+u*.5),r*(.5+u*.5)*.5,0,0,7);ctx.stroke()})},
   heil=(s,x)=>{const u=(t-s)/26;if(u>=0&&u<1)V.push(()=>{ctx.globalAlpha=1-u;txt('+',x??H.x,-58-u*16,16,'#7dff9a','center')})},
   puff=(x,s,c)=>{const u=(t-s)/16;if(u>=0&&u<1)V.push(()=>{ctx.globalAlpha=.6*(1-u);for(let i=0;i<7;i++)circ(ctx,x+Math.cos(i*.9)*(6+u*18),-22+Math.sin(i*.9)*(8+u*16),5-u*3,c)})},
   lauf=(s,n,z,h=0)=>{const u=clamp((t-s)/n,0,1);if(u>0){H.x=lerp(HX,z,u);if(u<1){H.y=-h*4*u*(1-u);H.act='dash';H.at=t-s;H.dashD=1;H.mv=null}}return u},
   weg=(s,d)=>{const u=clamp((t-s)/14,0,1);if(u>0&&t<Z-10)E.x+=d*(1-(1-u)*(1-u))},
   wurf=(ty,x,s,L,o)=>gs(ty,s,L,Object.assign({w:(q,a)=>{q.vx=a<FL?(x-HX)/FL:0;q.x=a<FL?HX+q.vx*a:x}},o)),
   mauer=x=>V.unshift(()=>{ctx.fillStyle=OUT;ctx.fillRect(x-8,-29,16,31);ctx.fillStyle='#7a8a94';ctx.fillRect(x-6.5,-27,13,27);ctx.fillStyle='#a8b8c0';ctx.fillRect(x-6.5,-27,13,5)});
  if(k==='a_a')switch(ci){
   case 0:case 1:case 11:{E.x=76;const s=ani('light');bogen(s,44,'#ffe8b0');tr(s);if(ci===1){ring(70,s,28,'#d8b080');weg(s,18)}break}
   case 2:{E.x=72;const s=ani('light');ring(HX,s,50,'#ffb0a0');ring(HX,s+3,36,'#ffe0d8');tr(s);break}
   case 3:{E.x=66;const s=ani('light');bogen(s,34,'#d8b0ff');bogen(s+7,38,'#ffffff');tr(s);tr(s+7);break}
   case 4:{const s=ani('light');gs('a_speer',s,11,{vx:7.6});tr(s+11);break}
   case 5:{const s=ani('light');mauer(76);wurf('a_knochen',EX,s,FL+10,{r:26});gs('a_gift',s+FL,46,{x:EX,r:26});tr(s+FL);tr(s+FL+24,1,0,0);break}
   case 6:{const s=ani('light');for(let i=-2;i<=2;i++)gs('a_splitter',s,i?22:12,{vx:6.4,vy:i*.75});tr(s+12,2,3);break}
   case 7:{const s=ani('light');for(let i=-1;i<=1;i++)gs('a_feder',s,i?20:14,{vx:6.2,vy:i*.8});tr(s+13);break}
   case 8:{const s=ani('light');gs('a_blitz',s,13,{vx:6.6});tr(s+13);break}
   case 9:{const s=ani('light');mauer(76);wurf('a_samen',EX,s,FL+AH.ZUND+14,{r:28});tr(s+FL+AH.ZUND);break}
   case 10:{const s=ani('light');E.x=100;gs('a_sichel',s,44,{vx:6,r:11,w:(q,a)=>{q.x=HX+(a<22?a:44-a)*5.6;q.vx=a<22?6:-6}});tr(s+12);tr(s+31);break}}
  else if(k==='a_s')switch(ci){
   case 0:gs('a_blitz',18,16,{x:EX+24,vx:-4.6,w:(q,a)=>{if(q.x<H.x+16)q.x=1e4}});E.x=EX+14;lauf(24,20,112);tr(44);weg(44,16);{const u=t-31;if(u>=0&&u<9)V.push(()=>{ctx.globalAlpha=1-u/9;circ(ctx,H.x+18,-24,5+u,'#ffffff')})}break;
   case 11:E.x=EX+6;lauf(24,20,108);tr(44);weg(44,18);if(t>46&&t<90)V.push(()=>{for(let i=0;i<3;i++)circ(ctx,E.x+Math.cos(t*.2+i*2.1)*12,-58+Math.sin(t*.2+i*2.1)*3,2.2,'#ffe080')});break;
   case 1:{const s=ani('special',12);for(let i=0;i<5;i++)gs('a_spalt',s+i*4,41,{x:HX+24+i*20,r:20});tr(s+16);break}
   case 2:mauer(72);lauf(16,22,104,44);E.x=EX+6;if(t>=38)gs('a_wirbel',38,72,{x:104,r:46});tr(38,4,18,1);break;
   case 3:mauer(72);puff(HX,18,'#5b2a8c');if(t>=18&&t<27){H.a=.2}lauf(18,9,104,4);puff(104,27,'#5b2a8c');tr(28);break;
   case 4:{const s=ani('special',12);gs('a_frost',s,13,{vx:6.8});tr(s+12);if(t>=s+13&&t<s+70)E.tint='#a8dcff';break}
   case 5:{const s=ani('special',12),a=t-s;if(a>=0&&t<Z-8)V.push(()=>{const d=a>=40?(a-40)%44:-1;drawAlly({o:0,x:100,y:0,f:1,kind:'skel',act:a<30?'rise':d>=0&&d<30?'light':'walk',at:a<30?a:d>=0&&d<30?d:a})});for(let i=0;i<3;i++)tr(s+54+i*44);break}
   case 6:for(let i=0;i<4;i++)ring(HX+i*34,22+i*6,26,'#ff3050');lauf(20,25,160);tr(34,3,5);heil(38);heil(48);break;
   case 7:{const s=ani('special',12),x=84;E.x=108;gs('a_siegel',s,44,{x,r:42});V.unshift(()=>{ctx.globalAlpha=.8;drawFighter(ctx,CHARS[0],62,0,1,poseOf({act:'idle',at:TT,ground:true}),.8,{shadow:true,gy:0})});tr(s+22);heil(s+23,62);break}
   case 8:{const s=ani('special',12);E.x=92;V.unshift(()=>drawFighter(ctx,SKEL,148,0,-1,poseOf({act:'idle',at:TT+9,ground:true}),.9,{shadow:true,gy:0,flash:t>=s+21&&t<s+25?1:0}));gs('a_kugel',s,21,{vx:5.4,r:10});tr(s+11);break}
   case 9:{const s=ani('special',12);mauer(70);gs('a_wurz',s,100,{x:EX,r:36});tr(s+20,1,0,0);if(t>s+20&&t<s+96)E.at=0;break}
   case 10:{const s=ani('special',12);E.x=88;gs('a_wind',s,44,{vx:3,r:24});if(t>s+14)E.x=Math.min(158,88+(t-s-14)*3);tr(s+14,1,0,0);break}}
  else{const s=ani('ult',10);E.x=104;let x=HX;const zu=[[0,118],[12,88],[24,120],[36,86],[48,118]];for(const[d,z]of zu){const u=clamp((t-s-d)/8,0,1);if(u>0){if(u<1){H.x=lerp(x,z,u);H.act='dash';H.at=t-s-d;H.dashD=1;H.mv=null;H.a=.7}else H.x=z;H.f=z>104?-1:1}x=z;puff(z,s+d+8,'#5b2a8c')}tr(s+8,5,12,1)}   // Kael: Jagd durch die Gegner
  const W0=Wv,ES=Object.assign({},SKEL,{scale:.9});FB.x=H.x;FB.ci=ci;Wv={arena:true,am:'tdm',P:[FB,FB,FB],world:0,proj:[],M:[]};
  try{for(const f of B){ctx.save();f();ctx.restore()}
   drawFighter(ctx,ES,E.x,0,E.f,poseOf({act:E.act,at:E.at,ground:true}),1,{shadow:true,gy:0,tint:E.tint,flash:E.fl});
   drawFighter(ctx,C,H.x,H.y,H.f||1,poseOf({act:H.act,at:H.at,mv:H.mv,ci,ground:true,dashD:H.dashD}),Math.min(1,1.25/C.scale),{shadow:true,gy:0,alpha:H.a});
   for(const f of V){ctx.save();f();ctx.restore()}}finally{Wv=W0}}
 const z0=DEMO.zeichne;DEMO.zeichne=function(ci,k,TT,C){if(k==='a_u'&&ci!==3)return z0(ci,'u',TT,C);return k.startsWith('a_')?vor(ci,k,TT,C):z0(ci,k,TT,C)};
})();
