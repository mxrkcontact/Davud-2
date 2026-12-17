// Fallen Thrones - Startbildschirm: Logo, Thron, Hauptmenue, Online-Party, Steuerung und Kartenwahl (gehoert dem Chat MENUE)
// ---------------------------------------------------------- GEMEINSAMER STIL DER MENUES
const GOLDF='#f0d080',REICH=[{c:'#5fe8ff',dk:'#04202e'},{c:'#ff7a30',dk:'#1c0804'},{c:'#bff4ff',dk:'#0c1c34'},{c:'#9aff6a',dk:'#08160a'}];
// Welche Welt zeigt der Hintergrund gerade? (hd.js nimmt danach auch das Licht auf den Figuren)
const MWELT=540;
function uiWelt(){if(scene==='select'&&sel)return sel.rnd&&sel.wsel?(tick/100|0)%4:clamp(sel.world|0,0,3);return scene==='menu'?menuWelt():(tick/MWELT|0)%4}
// Weicher Wechsel: das letzte Bild der alten Welt wird einmal festgehalten und ueber der neuen ausgeblendet
const BL_=document.createElement('canvas');let blW=-1,blT=-99;
function blende(w,fn){if(blW!==w){if(blW>=0){HD.light=HDLIGHT[blW];fn(blW);HD.light=HDLIGHT[w];BL_.width=cv.width;BL_.height=cv.height;BL_.getContext('2d').drawImage(cv,0,0);blT=tick}blW=w}
 fn(w);const q=1-(tick-blT)/45;if(q>0&&q<=1&&BL_.width>1){ctx.save();ctx.globalAlpha=q;ctx.drawImage(BL_,-OX,0,CW,H);ctx.restore()}}
function uiBG(dunkel=.7){blende(uiWelt(),w=>drawDuelBG(w,null));ctx.fillStyle=`rgba(2,8,16,${dunkel})`;ctx.fillRect(-OX,0,CW,H)}
// Tafel und Titel kommen aus dem gemeinsamen Stil (stil.js)
function tafel(x,y,w,h,o={}){ST.tafel(x,y,w,h,{c:o.c,bg:o.bg})}
function titel(t,y=10){ST.gross(t,W/2,y,16)}
// Kurze Meldung (toast) als Balken. zaehl=true: hier laeuft auch ihre Zeit ab
function meldung(y,zaehl){if(!toast||toast.l<=0)return;if(zaehl)toast.l--;const w=Math.min(CW-8,toast.t.length*8+20);ST.tafel(W/2-w/2,y,w,18,{bg:'rgba(70,12,24,.95)',c:'#ff6a78',r:6});txt(toast.t,W/2,y+5,8,'#ffe0e0','center')}
// Figur in eine feste Hoehe einpassen; f=-1 schaut nach links
const passK=(ci,h,max=1.3)=>Math.min(max,h/(54*CHARS[ci].scale));
// In den Menues das freigestellte 3D-Bild des Helden, wenn es schon da ist, sonst (und im Kampf) die 2D-Figur
function figur(ci,x,gy,f,h,o={}){const C=o.C||CHARS[ci];if(!o.C&&['online','joining','select'].includes(scene)){const a=o.p?'lauf':'ganz';if(B3D.foto(ci,a)){ell(ctx,x,gy,h*.3,h*.07,'rgba(0,0,0,.35)');B3D.bild(ci,a,x,gy-(o.p?Math.abs(Math.sin(tick*.16+(o.v||0)))*3:Math.sin(tick*.05+(o.v||0))*.6),h*1.08,f,o.alpha??1);return}}drawFighter(ctx,C,x,gy,f,o.p||poseOf({act:'idle',at:tick+(o.v||0),ground:true,ci}),passK(ci,h),{shadow:true,gy,alpha:o.alpha??1})}
const laufPose=(ci,v=0)=>poseOf({act:'walk',at:tick+v,ground:true,ci,vx:1,f:1});

// ---------------------------------------------------------- THRON: einmal je Welt vorgerendert (Boden, Truemmer, Thron)
const TH_GY=178,THRON=[null,null,null,null];
const TMAT=[{l:'#7fa6b0',m:'#4a727f',d:'#234552',k:'#0a1a22',tr:'#d4b050',e1:'#1e4350',e2:'#06141c',top:'#5c8894',gl:'95,232,255'},
 {l:'#5a5358',m:'#332d32',d:'#1a1519',k:'#080507',tr:'#8a4a2a',e1:'#2a1a18',e2:'#0a0504',top:'#58392e',gl:'255,110,30'},
 {l:'#eaf8ff',m:'#9ccbe6',d:'#4f86ae',k:'#17344e',tr:'#ffffff',e1:'#7ba6c4',e2:'#142a42',top:'#f2faff',gl:'190,240,255'},
 {l:'#8a6a44',m:'#5c4229',d:'#352416',k:'#120b06',tr:'#6a8a3a',e1:'#27301a',e2:'#080d06',top:'#4d6a2a',gl:'150,255,100'}];
function bauThron(wd){const M=TMAT[wd];let s=91+wd*37;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 const pl=(g,a,col,ln=1.2)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=col;g.fill();if(ln){g.strokeStyle=M.k;g.lineWidth=ln;g.lineJoin='round';g.stroke()}};
 const lin=(g,a,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
 // Brocken mit heller Oberkante
 const stein=(g,x,y,w,h,a=0)=>{g.save();g.translate(x,y);g.rotate(a);pl(g,[[-w/2,0],[-w/2+w*.08,-h*.8],[-w*.1,-h],[w/2-w*.1,-h*.86],[w/2,-h*.1],[w*.3,0]],M.m);pl(g,[[-w/2+w*.08,-h*.8],[-w*.1,-h],[w/2-w*.1,-h*.86],[w*.22,-h*.62],[-w*.2,-h*.6]],M.l,0);pl(g,[[w*.22,-h*.62],[w/2-w*.1,-h*.86],[w/2,-h*.1],[w*.3,0]],M.d,0);g.restore()};
 return mkLayer(g=>{
  // Boden: Huegel aus Truemmern
  const gr=g.createLinearGradient(0,TH_GY-14,0,H);gr.addColorStop(0,M.e1);gr.addColorStop(.5,M.e2);gr.addColorStop(1,M.e2);
  const by=x=>TH_GY-Math.exp(-Math.pow((x-240)/72,2))*9+Math.sin(x*.07)*1.2+Math.sin(x*.19)*.7;
  g.fillStyle=gr;g.beginPath();g.moveTo(-90,H);for(let x=-90;x<=570;x+=4)g.lineTo(x,by(x));g.lineTo(570,H);g.fill();
  lin(g,Array.from({length:166},(_,i)=>[-90+i*4,by(-90+i*4)]),M.top,wd===2?3:1.4);
  for(let i=0;i<46;i++){const x=-90+r()*660,y=TH_GY+6+r()*26;g.fillStyle=i%2?M.d:M.k;g.globalAlpha=.55;g.fillRect(x,y,4+r()*12,1.4)}g.globalAlpha=1;
  // hintere Truemmer
  for(const[x,w,h,a]of[[186,30,20,-.2],[168,18,12,.3],[296,34,22,.18],[318,20,13,-.25],[206,24,26,.1],[276,24,25,-.12]])stein(g,x,by(x)+3,w,h,a);
  // Thron, 8 Grad gekippt
  g.save();g.translate(238,by(238)+3);g.rotate(.14);
  const gk=g.createLinearGradient(-34,0,34,0);gk.addColorStop(0,M.l);gk.addColorStop(.3,M.m);gk.addColorStop(1,M.d);
  // Rueckenlehne: links und rechts ganze Zacken, die mittlere ist abgebrochen
  pl(g,[[-27,-14],[-29,-74],[-31,-80],[-23,-112],[-15,-82],[-10,-84],[-9,-95],[-5,-91],[-1,-98],[3,-90],[8,-94],[10,-84],[15,-82],[23,-112],[31,-80],[29,-74],[27,-14]],gk,1.8);
  pl(g,[[-19,-34],[-20,-72],[0,-80],[20,-72],[19,-34]],M.d,1);pl(g,[[-15,-34],[-16,-69],[0,-75],[16,-69],[15,-34]],M.k,0);
  // Zierleiste und Wappen mit Riss
  lin(g,[[-23,-18],[-25,-73],[-23,-103]],M.tr,1.6);lin(g,[[23,-18],[25,-73],[23,-103]],M.tr,1.6);lin(g,[[-20,-72],[0,-80],[20,-72]],M.tr,1.8);
  for(const[x,y]of[[-23,-112],[23,-112]]){g.fillStyle=M.tr;g.beginPath();g.arc(x,y+1,2.6,0,7);g.fill();g.strokeStyle=M.k;g.lineWidth=.8;g.stroke()}
  pl(g,[[0,-67],[7,-58],[0,-46],[-7,-58]],`rgb(${M.gl})`,1);pl(g,[[0,-67],[0,-46],[-7,-58]],'rgba(255,255,255,.45)',0);
  // Armlehnen und Sitz
  for(const sd of[-1,1]){const t=sd<0?M.l:M.d,x=sd*33;pl(g,[[x-7,2],[x-6,-38],[x+6,-38],[x+7,2]],t,1.4);pl(g,[[x-9,-37],[x-8,-44],[x+8,-44],[x+9,-37]],M.m,1.4);lin(g,[[x-7,-40.5],[x+7,-40.5]],M.tr,1.4);g.fillStyle=M.tr;g.beginPath();g.arc(x,-47,4,0,7);g.fill();g.strokeStyle=M.k;g.lineWidth=1;g.stroke()}
  pl(g,[[-28,4],[-28,-22],[28,-22],[28,4]],gk,1.4);pl(g,[[-31,-21],[-27,-31],[27,-31],[31,-21]],M.l,1.4);lin(g,[[-27,-17],[27,-17]],M.tr,1.6);for(const x of[-16,0,16])lin(g,[[x,-12],[x,0]],M.k,1.2);
  // Material der Welt
  if(wd===0){for(const[x,y,q]of[[-27,-20,'#d05a7a'],[30,-6,'#e07a3a'],[-14,-82,'#a050c0']]){coral(g,x,y,6,-.2,4,q)}g.fillStyle='rgba(60,150,120,.6)';for(const[x,y,w]of[[-22,-31,12],[10,-31,9],[-38,-44,9]])g.fillRect(x,y,w,2.2)}
  if(wd===1)for(const a of[[[-26,-30],[-20,-42],[-24,-56],[-18,-68],[-22,-84]],[[24,-24],[20,-40],[26,-58],[21,-76]],[[-12,-20],[-6,-10],[-10,2]],[[34,-34],[31,-20],[36,-6]],[[6,-19],[12,-8],[8,2]]]){lin(g,a,'rgba(255,80,10,.35)',4);lin(g,a,'#ff6a18',1.8);lin(g,a,'#ffd070',.7)}
  if(wd===2){for(const[x,y,w]of[[-33,-50,18],[33,-50,18],[0,-32,50],[-23,-112,7],[23,-112,7],[0,-96,15]]){g.fillStyle='#ffffff';g.beginPath();g.ellipse(x,y,w/2,2.6,0,0,7);g.fill()}for(const[x,y,h]of[[-24,-21,9],[-10,-21,6],[7,-21,10],[20,-21,7],[-38,-37,8],[38,-37,9]])pl(g,[[x-2,y],[x+2,y],[x,y+h]],'#dff6ff',0)}
  if(wd===3){for(const a of[[[-36,4],[-40,-18],[-30,-34],[-36,-58],[-26,-78]],[[36,4],[40,-14],[32,-30],[38,-52],[29,-70]],[[-20,4],[-12,-12],[4,-16],[16,-30]]]){lin(g,a,M.k,5);lin(g,a,'#6a4a2c',3);lin(g,a,'#8a6a40',1)}
   for(const[x,y,w]of[[-33,-49,15],[8,-32,26],[-18,-84,10],[30,-80,8]]){g.fillStyle='#4d7a2a';g.beginPath();g.ellipse(x,y,w/2,3,0,0,7);g.fill();g.fillStyle='#86b84a';g.beginPath();g.ellipse(x-1,y-1,w/3,1.4,0,0,7);g.fill()}}
  // Risse
  lin(g,[[2,-91],[-2,-84],[3,-78],[-1,-70]],M.k,1.3);lin(g,[[-29,-66],[-22,-62],[-24,-54]],M.k,1.1);lin(g,[[14,-30],[10,-25],[13,-20]],M.k,1.1);
  g.restore();
  // abgebrochene Mittelzacke liegt vorn, dazu kleine Brocken
  g.save();g.translate(292,by(292)+4);g.rotate(1.25);pl(g,[[-6,0],[-3,-5],[0,-1],[4,-6],[7,0],[1,-30]].map(([x,y])=>[x,y+8]),M.l,1.4);g.fillStyle=M.tr;g.beginPath();g.arc(1,-22,2.6,0,7);g.fill();g.restore();
  for(const[x,w,h,a]of[[200,20,10,.1],[222,14,8,-.2],[262,18,9,.15],[182,11,6,0],[330,12,7,.2],[150,10,6,-.1],[118,14,7,.1],[372,15,8,-.1],[40,16,8,.1],[446,18,9,.2],[-30,20,10,0],[520,18,9,-.1]])stein(g,x,by(x)+5,w,h,a);
  if(wd===2){g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<26;i++){g.beginPath();g.ellipse(-90+r()*660,TH_GY+3+r()*6,6+r()*14,1.6,0,0,7);g.fill()}}
  if(wd===3){g.strokeStyle='#5a7a30';g.lineWidth=1;for(let i=0;i<90;i++){const x=-90+r()*660,y=by(x)+1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*4,y-3-r()*4);g.stroke()}}
  if(wd===0){coral(g,134,by(134)+2,8,.1,4,'#c8466a');coral(g,352,by(352)+2,7,-.1,4,'#e07a3a');coral(g,-58,TH_GY,9,.1,4,'#a050c0');coral(g,536,TH_GY,9,-.1,4,'#d05a7a')}
  if(wd===1){for(let i=0;i<16;i++){const x=-80+r()*640;lin(g,[[x,TH_GY+4],[x+6,TH_GY+9],[x+3+r()*12,TH_GY+15]],'rgba(255,96,20,.75)',1.3)}}
 })}

// ---------------------------------------------------------- LOGO: gezeichneter Schriftzug, einmal vorgerendert
// Buchstaben als Flaechen in einem 40 hohen Feld. b = Breite, p = Flaechen (o: Loch im Buchstaben)
const STAMM=(x,w=8)=>[[x-3,0],[x+w+3,0],[x+w,5],[x+w,35],[x+w+3,40],[x-3,40],[x,35],[x,5]];
const LB={F:{b:28,p:[STAMM(3),[[3,0],[28,0],[27,11],[23,6],[11,6]],[[11,17],[20,17],[23,13],[23,26],[20,22],[11,22]]]},
 A:{b:34,p:[[[14,0],[19,0],[8,35],[11,40],[-2,40],[2,35]],[[13,0],[21,0],[32,35],[36,40],[21,40],[23,35]],[[8,24],[25,24],[26,29],[7,29]]]},
 L:{b:27,p:[STAMM(3),[[3,40],[27,40],[28,27],[23,34],[11,34]]]},
 E:{b:28,p:[STAMM(3),[[3,0],[27,0],[27,11],[22,6],[11,6]],[[11,17],[18,17],[21,13],[21,26],[18,22],[11,22]],[[3,40],[28,40],[29,28],[23,34],[11,34]]]},
 N:{b:33,p:[STAMM(3,5),[[25,5],[22,0],[34,0],[31,5],[31,40],[25,40]],[[0,0],[11,0],[31,40],[24,40]]]},
 T:{b:32,p:[STAMM(12),[[0,0],[32,0],[33,12],[28,6],[4,6],[-1,12]]]},
 H:{b:33,p:[STAMM(3),STAMM(22),[[10,17],[23,17],[23,23],[10,23]]]},
 R:{b:32,p:[STAMM(3),[[3,0],[20,0],[28,5],[29,12],[27,19],[20,23],[10,23],[10,17],[17,17],[20,14],[20,9],[17,6],[10,6]],[[13,21],[21,20],[30,35],[35,40],[23,40]]]},
 O:{b:33,p:[[[16,-1],[25,2],[32,10],[34,20],[32,30],[25,38],[16,41],[8,38],[1,30],[-1,20],[1,10],[8,2]]],o:[[16,6],[21,9],[24,20],[21,31],[16,34],[12,31],[8,20],[12,9]]},
 S:{b:28,p:[[[22,2],[26,-1],[27,12],[22,7],[15,5],[10,8],[10,12],[14,15],[23,18],[29,24],[29,32],[23,39],[13,41],[7,38],[2,41],[0,27],[6,33],[13,35],[19,33],[20,29],[16,25],[7,22],[1,16],[2,7],[8,1],[15,-1]]]}};
let LOGO=null;
function bauLogo(){const q=HDL,w=452,h=66,mk=()=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);return[c,g]};
 const[c,g]=mk(),[m,mg]=mk(),[t,tg]=mk();let x=6,ox=0;const L=[];
 for(const b of'FALLEN THRONES'){if(b===' '){x+=13;continue}const D=LB[b],P2=new Path2D();
  for(const p of D.p){p.forEach(([a,e],i)=>i?P2.lineTo(x+a*.98,18+e):P2.moveTo(x+a*.98,18+e));P2.closePath()}
  const lo=D.o&&new Path2D();if(lo){D.o.forEach(([a,e],i)=>i?lo.lineTo(x+a*.98,18+e):lo.moveTo(x+a*.98,18+e));lo.closePath();ox=x+16}
  L.push({P2,lo,n:L.length});x+=D.b*.98+4.2}
 // Maske aller Buchstaben; Kerben an den Kanten machen das Metall kaputt
 mg.fillStyle='#fff';for(const l of L){mg.fill(l.P2);if(l.lo){mg.globalCompositeOperation='destination-out';mg.fill(l.lo);mg.globalCompositeOperation='source-over'}}
 mg.globalCompositeOperation='destination-out';
 const K=(a)=>{mg.beginPath();a.forEach(([X,Y],i)=>i?mg.lineTo(X,Y):mg.moveTo(X,Y));mg.closePath();mg.fill()};
 K([[31,17],[35,21],[38,17]]);K([[96,60],[100,54],[104,60]]);K([[196,17],[199,23],[204,17]]);K([[252,60],[255,55],[260,60]]);K([[424,17],[427,22],[431,17]]);K([[58,60],[60,56],[64,60]]);
 mg.globalCompositeOperation='source-over';
 // Koerper: dunkle Tiefe nach unten, dann Umriss
 const dunkel=(col)=>{tg.save();tg.setTransform(1,0,0,1,0,0);tg.clearRect(0,0,t.width,t.height);tg.drawImage(m,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=col;tg.fillRect(0,0,t.width,t.height);tg.restore()};
 const put=(dx,dy)=>g.drawImage(t,dx,dy,w,h);
 dunkel('#080406');for(let a=0;a<12;a++)put(Math.cos(a*.5236)*2.1,Math.sin(a*.5236)*2.1);for(let i=1;i<6;i++){put(-1.6,i);put(1.6,i);put(0,i)}
 dunkel('#3a2410');for(let i=1;i<4;i++)put(0,i);
 // Metall: FALLEN aus kaltem Stahl, THRONES aus altem Gold
 tg.save();tg.setTransform(q,0,0,q,0,0);tg.clearRect(0,0,w,h);tg.drawImage(m,0,0,w,h);tg.globalCompositeOperation='source-in';
 const ver=(S)=>{const v=tg.createLinearGradient(0,17,0,59);S.forEach(([o,k])=>v.addColorStop(o,k));return v},mid=205;
 const st=ver([[0,'#ffffff'],[.3,'#c3d2de'],[.49,'#7d90a2'],[.52,'#3f4e5e'],[.6,'#8fa3b4'],[1,'#dce8f0']]),go=ver([[0,'#fffbe0'],[.28,'#f4cf6a'],[.49,'#c08a2c'],[.52,'#6e4210'],[.62,'#d89c38'],[1,'#ffe9a0']]);
 const beide=document.createElement('canvas');beide.width=t.width;beide.height=t.height;const bg=beide.getContext('2d');bg.scale(q,q);bg.fillStyle=st;bg.fillRect(0,0,mid,h);bg.fillStyle=go;bg.fillRect(mid,0,w-mid,h);tg.drawImage(beide,0,0,w,h);
 // Fase: helle Kante oben links, dunkle unten rechts; Risse
 tg.globalCompositeOperation='source-atop';tg.lineJoin='round';
 for(const l of L){tg.save();tg.clip(l.P2);const z=p=>{tg.save();tg.translate(.9,1.1);tg.strokeStyle='rgba(255,255,255,.75)';tg.lineWidth=1.1;tg.stroke(p);tg.translate(-1.8,-2.2);tg.strokeStyle='rgba(40,18,4,.55)';tg.lineWidth=1.2;tg.stroke(p);tg.restore()};if(l.lo)z(l.lo);tg.restore()}
 tg.restore();
 const kante=(dx,dy,col)=>{const[a,ag]=mk();ag.drawImage(m,0,0,w,h);ag.globalCompositeOperation='destination-out';ag.drawImage(m,dx,dy,w,h);ag.globalCompositeOperation='source-in';ag.fillStyle=col;ag.fillRect(0,0,w,h);return a};
 put(0,0);g.drawImage(kante(1,1.1,'rgba(255,255,255,.85)'),0,0,w,h);g.drawImage(kante(-1,-1.1,'rgba(40,18,4,.6)'),0,0,w,h);
 const[r,rg]=mk(),Z=(a)=>{for(const[dx,dy,col,lw]of[[.8,.8,'rgba(255,255,255,.6)',1],[0,0,'#120806',1.5]]){rg.strokeStyle=col;rg.lineWidth=lw;rg.beginPath();a.forEach(([X,Y],i)=>i?rg.lineTo(X+dx,Y+dy):rg.moveTo(X+dx,Y+dy));rg.stroke()}};
 Z([[8,30],[13,34],[11,39],[16,44]]);Z([[46,60],[50,50],[47,45],[52,38]]);Z([[80,17],[84,27],[81,33],[86,42]]);Z([[143,40],[148,45],[146,52],[151,60]]);Z([[166,17],[172,26],[169,31],[177,42],[175,50],[182,60]]);
 Z([[228,17],[232,28],[229,36],[235,46]]);Z([[290,17],[294,24],[291,30]]);Z([[306,58],[311,49],[308,43]]);Z([[ox+12,22],[ox+8,30],[ox+14,36],[ox+9,46],[ox+13,56]]);Z([[372,17],[378,27],[375,35],[383,46],[381,60]]);Z([[436,26],[431,32],[437,39],[433,47]]);
 rg.globalCompositeOperation='destination-in';rg.drawImage(m,0,0,w,h);g.drawImage(r,0,0,w,h);
 // Zerbrochene Krone, schief auf dem O
 g.save();g.translate(ox+1,18);g.rotate(-.16);const kr=(a,f,s=1)=>{g.beginPath();a.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath();g.fillStyle=f;g.fill();if(s){g.strokeStyle='#1a0c04';g.lineWidth=1.4;g.lineJoin='round';g.stroke()}};
 kr([[-14,0],[-16,-12],[-8,-5],[-4,-9],[-1,-6],[2,-10],[4,-6],[8,-5],[16,-13],[14,0]],go);const kg=g.createLinearGradient(0,-13,0,0);kg.addColorStop(0,'#fff2b0');kg.addColorStop(.6,'#e0a838');kg.addColorStop(1,'#8a5a18');kr([[-14,0],[-16,-12],[-8,-5],[-4,-9],[-1,-6],[2,-10],[4,-6],[8,-5],[16,-13],[14,0]],kg);
 g.fillStyle='#ffe9a0';g.fillRect(-13,-2.6,26,1);for(const[X,C]of[[-8,'#e02040'],[0,'#40a0ff'],[8,'#40e080']]){g.fillStyle=C;g.beginPath();g.arc(X,-2,1.3,0,7);g.fill()}for(const X of[-16,16]){g.fillStyle='#fff2b0';g.beginPath();g.arc(X,X<0?-12.5:-13.5,1.7,0,7);g.fill()}
 kr([[18,-16],[21,-21],[23,-15]],'#f4cf6a');g.restore();
 LOGO={c,m,w,h,s:t,sg:tg,q}}
function drawLogo(y,x0,br){if(!LOGO)bauLogo();const L=LOGO,w=br||L.w,h=w*L.h/L.w,x=x0??W/2-w/2+3;ctx.drawImage(L.c,x,y,w,h);
 const u=(tick%420)/55;if(u<1){const g=L.sg,X=-60+u*(L.w+90);g.setTransform(L.q,0,0,L.q,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,L.w,L.h);const v=g.createLinearGradient(X,0,X+44,16);v.addColorStop(0,'rgba(255,255,255,0)');v.addColorStop(.5,'rgba(255,255,255,.9)');v.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=v;g.fillRect(0,0,L.w,L.h);
  g.globalCompositeOperation='destination-in';g.drawImage(L.m,0,0,L.w,L.h);ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(L.s,x,y,w,h);ctx.restore()}}

// ---------------------------------------------------------- SYMBOLE (16x16, Mitte x/y)
function symbol(k,x,y,c,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';ctx.lineJoin='round';const l=(a,w=1.8,col=c)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();a.forEach(([X,Y],i)=>i?ctx.lineTo(X,Y):ctx.moveTo(X,Y));ctx.stroke()},kopf=(X,Y,r=2.4,col=c)=>{circ(ctx,X,Y,r,col);ctx.fillStyle=col;ctx.beginPath();ctx.arc(X,Y+r*2.5,r*1.6,Math.PI,0);ctx.fill()};
 switch(k){
 case'wellen':for(let i=0;i<3;i++){ctx.strokeStyle=c;ctx.globalAlpha=1-i*.25;ctx.lineWidth=2;ctx.beginPath();for(let j=0;j<=16;j++){const X=-8+j,Y=-4.5+i*4.5+Math.sin(j*.8+tick*.06+i)*1.7;j?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()}break;
 case'party':kopf(-5,-1,2,'#8fb4c4');kopf(5,-1,2,'#8fb4c4');kopf(0,-3.5,2.9);break;
 case'team':for(const[sd,q]of[[-1,TCOL[0]],[1,TCOL[1]]]){l([[sd*3,-7],[sd*3,7]],1.6);poly(ctx,[{x:sd*3,y:-7},{x:sd*8.5,y:-4.5+Math.sin(tick*.1)*.6},{x:sd*3,y:-1.5}],q)}break;
 case'cpu':ctx.fillStyle=c;ctx.fillRect(-5.5,-5.5,11,11);ctx.fillStyle='#08121c';ctx.fillRect(-3.5,-2,7,3);ctx.fillStyle=tick%90<45?'#ff4040':'#ff9060';ctx.fillRect(-2.6+(Math.sin(tick*.05)+1)*1.6,-1.6,2,2.2);for(const i of[-3.5,0,3.5]){l([[i,-7.5],[i,-6]],1.2);l([[i,6],[i,7.5]],1.2);l([[-7.5,i],[-6,i]],1.2);l([[6,i],[7.5,i]],1.2)}break;
 case'duell':for(const sd of[-1,1]){l([[sd*6.5,-7],[-sd*4,4]],2);l([[-sd*6.5,1.8],[-sd*2,6.4]],1.6,GOLDF);l([[-sd*4.4,4.4],[-sd*7,7]],2,'#b08a3a')}break;
 case'tasten':ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,8,5,0,0,7);ctx.fill();circ(ctx,-5.4,2.6,3,c);circ(ctx,5.4,2.6,3,c);l([[-5.5,-.4],[-2.5,-.4]],1.4,'#08121c');l([[-4,-1.9],[-4,1.1]],1.4,'#08121c');circ(ctx,3,-1.2,1.1,'#ff5a5a');circ(ctx,5.2,.8,1.1,'#5fe070');break;
 case'haus':poly(ctx,[{x:-7,y:0},{x:0,y:-7},{x:7,y:0}],c);ctx.fillStyle=c;ctx.fillRect(-4.6,0,9.2,6.5);ctx.fillStyle='#08121c';ctx.fillRect(-1.4,2,2.8,4.5);break;
 case'schluessel':ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(-4,0,3,0,7);ctx.stroke();l([[-1,0],[7,0],[7,3.4]],2);l([[4,0],[4,2.8]],1.8);break;
 case'note':{l([[-2,4],[-2,-6],[5,-7.5],[5,2.5]],1.6);ell(ctx,-4,4.2,2.6,2,c);ell(ctx,3,2.8,2.6,2,c);break}
 case'voll':for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])l([[a*6,b*2.2],[a*6,b*5.4],[a*2.4,b*5.4]],1.7);break;
 case'wuerfel':ctx.rotate(Math.sin(tick*.07)*.22);ctx.fillStyle=c;ctx.fillRect(-6,-6,12,12);for(const[a,b]of[[-3,-3],[3,-3],[0,0],[-3,3],[3,3]])circ(ctx,a,b,1.25,'#1a1004');break}
 ctx.restore()}

// ---------------------------------------------------------- ZULETZT GESPIELT: davud_zuletzt merkt Modus, Helden und Einstellungen des letzten Starts. SPIELEN beginnt genau damit
const ZULETZT=(()=>{
 const KEY='davud_zuletzt',MOD=['solo','bots','cpu','local'],g=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d;
 function lies(){let o=null;try{o=JSON.parse(store.get(KEY))}catch(e){}if(!o||typeof o!=='object')o={};const N=CHARS.length-1,ev=a=>[0,1,2,3].map(i=>Array.isArray(a)?g(a[i],0,1,0):0),am=AMODES.findIndex(A=>A.k===o.a);
  return{m:MOD.includes(o.m)?o.m:'bots',h:g(o.h,0,N,0),h2:g(o.h2,0,N,1),a:am<0?3:am,t:g(o.t,0,1,0),duo:o.duo?1:0,df:g(o.df,0,2,1),w:g(o.w,-1,3,-1),v3:o.v3!==0,ev:o.ev?1:0,eb:ev(o.eb),es:g(o.es,0,7,0)}}
 let Z=null;const da=()=>Z||(Z=lies());
 const s0=doStart;doStart=function(){if(sel){const s=mySlot(),off=MOD.includes(sel.ctrl),A=da();Z=Object.assign({},A,{h:sel.c[s]},off?{m:sel.ctrl,df:sel.diff,w:sel.rnd?-1:sel.world}:{},off&&sel.gm==='duel'?{h2:sel.c[1],ev:sel.evoOn?1:0,es:sel.es[0]}:{},sel.gm==='arena'?{a:sel.am,t:sel.tm[s],duo:sel.duo?1:0,v3:sel.v3?1:0,eb:sel.eb[s].slice()}:{});
   store.set(KEY,JSON.stringify(Object.assign({},Z,{a:AMODES[Z.a].k})))}s0()};
 // Eine Lobby mit den gemerkten Werten fuellen (auch beim Antippen einer Kachel: der letzte Held steht schon da)
 function fuelle(){const A=da();sel.c[0]=A.h;sel.desc=A.h;sel.pv[0]=mkPrev(A.h);if(sel.ctrl!==A.m)return;sel.diff=A.df;if(A.w<0)sel.rnd=true;else sel.world=A.w;
  if(sel.gm==='arena'){if(AMODES[A.a])sel.am=A.a;sel.tm[0]=A.t;sel.duo=!!A.duo;sel.v3=sel.v3&&!!A.v3;sel.eb[0]=A.eb.slice()}
  if(sel.gm==='duel'){sel.evoOn=!!A.ev;sel.es[0]=A.es;sel.c[1]=A.h2;if(sel.ctrl==='cpu')do sel.c[1]=Math.random()*CHARS.length|0;while(sel.c[1]===A.h);sel.pv[1]=mkPrev(sel.c[1])}}
 function los(){openLobby(da().m);fuelle();sel.rnd=da().w<0;doStart()}
 const name=()=>da().m==='bots'&&AMODES[da().a].k==='ffa'?'SHOWDOWN':({solo:'WELLEN',bots:'3 GEGEN 3',cpu:'DUELL GEGEN CPU',local:'DUELL ZU ZWEIT'})[da().m],klein=()=>{const A=da();return A.m==='bots'?AMODES[A.a].k==='ffa'?A.duo?'ZU ZWEIT':'GEGEN 19 BOTS':AMODES[A.a].n:A.m==='solo'?'STUFE '+DIFF[A.df].n:A.m==='local'?'GEGEN '+CHARS[A.h2].short:'SOFORT KAEMPFEN'};
 return{da,fuelle,los,name,klein,neu:()=>{Z=null},held:ci=>{da().h=ci}}})();

// ---------------------------------------------------------- HAUPTMENUE: links die Modi als Kacheln, in der Mitte dein Held vor dem Thron, rechts der grosse Knopf
const vollDa=()=>TOUCH.on||IOS;
function choose(k){sfx('select');if(k==='online'){scene='online';oi=0}else if(k==='tasten')scene='controls';else{openLobby(k);ZULETZT.fuelle()}}
// Alles Anklickbare: k Schluessel, Flaeche, los. Neu berechnet, weil die Breite vom Geraet abhaengt
const MKB=150,MLX=()=>-OX+8+Math.min(10,OX*.2),MRX=()=>W+OX-8-Math.min(10,OX*.2)-MKB;
function menuPunkte(){const l=MLX(),r=MRX(),S=RUNDE.info(),L=[
  {k:'solo',x:l,y:42,w:MKB,h:66,n:'WELLEN',d:'GEGEN BOSSE'},{k:'bots',x:l,y:112,w:MKB,h:66,n:'3 GEGEN 3',d:'UND SHOWDOWN'},
  {k:'cpu',x:l,y:182,w:73,h:40,n:'DUELL',d:'GEGEN CPU'},{k:'local',x:l+77,y:182,w:73,h:40,n:'DUELL',d:'ZU ZWEIT'},{k:'online',x:l,y:226,w:MKB,h:36,n:'ONLINE-PARTY',d:'BIS ZU 6 FREUNDE'},
  {k:'name',x:W/2-60,y:6,w:120,h:20},{k:'held',x:W/2-56,y:240,w:112,h:20},{k:'spiel',x:r,y:206,w:MKB,h:56}];
 if(S)L.push({k:'weiter',x:r,y:164,w:MKB,h:36,S});const e=W+OX-8;L.push({k:'mus',x:e-24,y:6,w:24,h:22});L.push({k:'tasten',x:e-52,y:6,w:24,h:22});if(vollDa())L.push({k:'voll',x:e-80,y:6,w:24,h:22});return L}   // VOLLBILD kommt erst mit dem ersten Fingertipp dazu und darf dabei keinen Knopf verschieben
let mFok='',mfS=false;
function menuLos(k){if(k==='mus')return toggleMusic();if(k==='voll')return goFull();if(k==='name'){sfx('tick');return NAME.frage()}if(k==='spiel'){sfx('select');ZULETZT.los()}else if(k==='weiter'){sfx('select');RUNDE.laden()}else if(k==='held'){sfx('select');openLobby(ZULETZT.da().m);ZULETZT.fuelle()}else choose(k)}
// Pfeile springen zum naechsten Knopf in dieser Richtung
function richtung(L,a,dx,dy){let b=null,bd=1e9;const ax=a.x+a.w/2,ay=a.y+a.h/2;for(const q of L){if(q===a)continue;const x=q.x+q.w/2-ax,y=q.y+q.h/2-ay,v=x*dx+y*dy,s=Math.abs(x*dy)+Math.abs(y*dx);if(v<=4||s>v*2.2+14)continue;const d=v+s*1.8;if(d<bd){bd=d;b=q}}return b}
function stepMenu(){const L=menuPunkte(),S=!!RUNDE.info();if(S&&!mfS)mFok='weiter';mfS=S;let a=L.find(q=>q.k===mFok);if(!a){mFok=S?'weiter':'spiel';a=L.find(q=>q.k===mFok)}
 for(const[K,x,y]of[[['KeyW','ArrowUp'],0,-1],[['KeyS','ArrowDown'],0,1],[['KeyA','ArrowLeft'],-1,0],[['KeyD','ArrowRight'],1,0]])if(anyP(K)){const b=richtung(L,a,x,y);if(b){mFok=b.k;a=b;sfx('tick')}}
 for(const q of L)if(inR(q.x-2,q.y-2,q.w+4,q.h+4)){if(mouse.moved&&mFok!==q.k){mFok=q.k;sfx('tick')}if(mouse.click){mFok=q.k;return menuLos(q.k)}}
 if(inR(W/2-52,62,104,172)&&mouse.click)return menuLos('held');   // auch der Held selbst laesst sich antippen
 if(anyP(['Enter','Space','KeyF','Comma']))menuLos(mFok)}
const menuWelt=()=>{const w=ZULETZT.da().w;return w<0?(MW0??(MW0=Math.random()*4|0)):w};let MW0=null;
// 2D-Bild, solange 3D laedt oder fehlt
function menuSzene(w){const M=TMAT[w];drawDuelBG(w,null);if(!THRON[w])THRON[w]=bauThron(w);
 const pu=.8+.2*Math.sin(tick*.04),g=ctx.createRadialGradient(W/2,120,8,W/2,120,118);g.addColorStop(0,`rgba(${M.gl},${.42*pu})`);g.addColorStop(1,`rgba(${M.gl},0)`);ctx.fillStyle=g;ctx.fillRect(W/2-120,0,240,H);
 ctx.save();ctx.translate(W/2,232);ctx.scale(1.35,1.35);ctx.drawImage(THRON[w],-90-W/2,-TH_GY-14);ctx.restore();ell(ctx,W/2,234,62,9,'rgba(0,0,0,.45)');drawWaitChar(ZULETZT.da().h,W/2,234,9999,passK(ZULETZT.da().h,112,2.4))}

// ---------------------------------------------------------- KACHELN: jede hat ihr eigenes Bild, einmal gemalt und gemerkt. Kommen die 3D-Helden dazu, wird neu gemalt
const KACHEL=(()=>{
 const M=new Map(),TON={solo:['#0b3a52','#1f9fc0'],bots:['#3a1f6a','#8a5ad8'],cpu:['#4a1c14','#c85a2a'],local:['#5a1830','#d04a6a'],online:['#12483a','#2fae7a']};
 const held=(ci,art,x,y,h,f)=>B3D.bild(ci,art,x,y,h,f)||(drawFighter(ctx,CHARS[ci],x,y,f,poseOf({act:art==='lauf'?'walk':'idle',at:art==='lauf'?9:ci*7,ground:true,ci,vx:1,f:1}),h/(54*CHARS[ci].scale),{shadow:true,gy:y,alpha:1}),0);
 const HE={solo:[[0,'lauf',44,62,52,1]],bots:[[7,'ganz',16,60,38,1],[0,'ganz',36,64,46,1],[11,'ganz',134,60,42,-1],[6,'ganz',112,64,44,-1]],cpu:[[4,'ganz',22,39,36,1],[2,'ganz',53,39,36,-1]],local:[[3,'ganz',21,39,35,1],[10,'ganz',53,39,35,-1]],online:[[9,'lauf',84,36,32,1],[1,'lauf',104,37,35,1],[8,'lauf',124,36,32,1],[5,'lauf',141,37,32,1]]};
 function mal(k,w,h){const[a,b]=TON[k],g=ctx.createLinearGradient(0,0,w*.5,h);g.addColorStop(0,b);g.addColorStop(1,a);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);const wd=menuWelt();
  if(k==='solo'){ctx.save();ctx.globalAlpha=.75;ctx.drawImage(ARNS[wd],130,30,400,176,0,0,w,h);ctx.restore();const v=ctx.createRadialGradient(108,30,4,108,30,52);v.addColorStop(0,'rgba(120,10,30,.75)');v.addColorStop(1,'rgba(120,10,30,0)');ctx.fillStyle=v;ctx.fillRect(40,0,110,h);
   ctx.save();ctx.translate(112,60);ctx.scale(.5,.5);const W0=Wv;try{Wv=Wv||{P:[],M:[],proj:[],world:wd,wave:5,tw:[],al:[]};drawMon({t:WORLDS[wd].boss[0],x:0,y:0,f:-1,at:40,act:'walk',hp:1,maxhp:1,vx:0,vy:0,hv:0,id:1})}catch(e){}finally{Wv=W0}ctx.restore()}
  if(k==='bots'){ctx.save();for(const[s,c]of[[0,TCOL[0]],[1,TCOL[1]]]){poly(ctx,s?[{x:84,y:0},{x:w,y:0},{x:w,y:h},{x:64,y:h}]:[{x:0,y:0},{x:82,y:0},{x:62,y:h},{x:0,y:h}],c);}ctx.restore();ctx.fillStyle='rgba(8,8,30,.38)';ctx.fillRect(0,0,w,h);for(let i=0;i<9;i++){const x=i*19,y=(i*37)%30;poly(ctx,[{x:x+5,y},{x:x+9,y:y+6},{x:x+5,y:y+12},{x:x+1,y:y+6}],'rgba(255,255,255,.07)')}
   for(const[x,y,q]of[[74,40,1.7],[66,50,1],[83,52,1.15]]){poly(ctx,[{x,y:y-11*q},{x:x+6*q,y:y-2*q},{x:x+3.5*q,y:y+8*q},{x:x-3.5*q,y:y+8*q},{x:x-6*q,y:y-2*q}],'#1a0830');poly(ctx,[{x,y:y-9*q},{x:x+4.6*q,y:y-2*q},{x:x+2.6*q,y:y+6.6*q},{x:x-2.6*q,y:y+6.6*q},{x:x-4.6*q,y:y-2*q}],'#c060ff');poly(ctx,[{x,y:y-9*q},{x:x+.6*q,y:y+6*q},{x:x-2.6*q,y:y+6.6*q},{x:x-4.6*q,y:y-2*q}],'#e8b0ff')}}
  if(k==='cpu'||k==='local'){ctx.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<9;i++){const a=i/9*6.283;poly(ctx,[{x:w/2,y:20},{x:w/2+Math.cos(a)*70,y:20+Math.sin(a)*70},{x:w/2+Math.cos(a+.3)*70,y:20+Math.sin(a+.3)*70}],'rgba(255,255,255,.10)')}}
  if(k==='online'){ctx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(112,44,20+i*18,0,7);ctx.arc(112,44,12+i*18,0,7,true);ctx.fill()}}
  for(const q of HE[k])held(...q)}
 const dabei=k=>HE[k].every(([c,a])=>B3D.foto(c,a));
 // Vor allem anderen im Bild rufen: malt hoechstens eine Kachel in die Ecke des leeren Canvas, merkt sie sich und wischt die Ecke wieder frei
 function vor(L){for(const q of L){if(!q.n)continue;const{k,w,h}=q;if(k==='solo')HE.solo[0][0]=ZULETZT.da().h;if(B3D.an)dabei(k);const key=w+'x'+h+'/'+cv.height+(k==='solo'?ZULETZT.da().h+':'+menuWelt():''),e=M.get(k);if(e&&e.key===key&&(e.drei||!dabei(k)))continue;
   const s=cv.height/H,drei=dabei(k),C=e&&e.C||document.createElement('canvas');C.width=Math.ceil(w*s);C.height=Math.ceil(h*s);ctx.save();ctx.beginPath();ctx.rect(-OX,0,w,h);ctx.clip();ctx.translate(-OX,0);try{mal(k,w,h)}catch(f){}ctx.restore();C.getContext('2d').drawImage(cv,0,0,C.width,C.height,0,0,C.width,C.height);ctx.clearRect(-OX,0,w,h);M.set(k,{C,key,drei});return}}
 // Aeussere Form und Schrift kommen jedes Bild frisch, das Bild selbst aus dem Zwischenspeicher
 const mal1=(q,an)=>{const{k,x,y,w,h,n,d}=q,e=M.get(k);
  const dy=an?-1.5:0;ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5+dy,w+3,h+4.5,7);ctx.fill();ctx.fillStyle=an?'#a8761c':'#12222e';ST.rund(x,y+2.5+dy,w,h,6);ctx.fill();
  ctx.save();ST.rund(x,y+dy,w,h,6);ctx.clip();const z=an?1.06+.01*Math.sin(tick*.08):1;if(e)ctx.drawImage(e.C,x-w*(z-1)/2,y+dy-h*(z-1),w*z,h*z);const u=ctx.createLinearGradient(0,y+dy+h*.45,0,y+dy+h);u.addColorStop(0,'rgba(4,6,14,0)');u.addColorStop(1,'rgba(4,6,14,.82)');ctx.fillStyle=u;ctx.fillRect(x,y+dy,w,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y+dy,w,1.4);ctx.restore();
  if(an)ST.rahmen(x,y+dy,w,h,6,'#ffe48a');const gr=h>60?12:8;ST.gross(n,x+7,y+dy+h-gr-(h>38?12:11),gr,'#ffffff','left');if(d)txt(d,x+7,y+dy+h-9.5,6,an?'#ffe9a0':'#cfe0e8','left',null)};
 return{vor,mal:mal1}})();

function drawMenu(){const w=menuWelt(),Z=ZULETZT.da(),L=menuPunkte(),u=ease(clamp((tick-mT)/22,0,1));if(tick-mTick>20||tick<mTick)mT=tick;mTick=tick;KACHEL.vor(L);
 const drei=B3D.zeige({welt:w,helden:[{id:'ich',ci:Z.h,a:B3D.blick(Z.h),...menuGeste(Z.h)}],kam:{d:Math.max(268,4.15*B3D.hoch('ich')),hh:33,pitch:.035,sx:240,sy:172}});
 if(!drei||B3D.da<1){ctx.save();if(drei)ctx.globalAlpha=1-B3D.da;blende(w,menuSzene);ctx.restore()}
 const b=CW*.42;ST.schleier('l',b,.8);ST.schleier('r',b,.72);ST.schleier('u',70,.7);ST.schleier('o',46,.5);
 // Logo klein oben links
 drawLogo(5,MLX()-3,MKB+Math.min(34,OX*.4+18));
 const p=k=>L.find(q=>q.k===k),an=k=>mFok===k;ctx.save();ctx.translate(-(1-u)*26,0);for(const q of L)if(q.n)KACHEL.mal(q,an(q.k));ctx.restore();
 ctx.save();ctx.translate((1-u)*26,0);
 const r=MRX(),s=p('spiel'),A=POKALE.aufgabe(),f=POKALE.fertig(),tw=wrap(A.t,16).slice(0,2);
 ST.tafel(r,38,MKB,46,{c:f?'#3a8a58':'#8a6a2a'});txt(f?'GESCHAFFT':'HEUTE',r+8,45,8,f?'#7dff9a':'#ffd040');if(!f)txt('+15',r+MKB-21,45,8,'#ffd040','right');POKALE.pokal(r+MKB-13,49,f?'#7dff9a':'#ffd040',.95);tw.forEach((t,i)=>txt(t,r+8,59+i*11,8,'#e2eef4'));
 const br=bestRec();if(br){ST.tafel(r,90,MKB,24,{});txt('REKORD',r+8,98,8,'#8fb0c0');txt('WELLE '+br.r.wave,r+MKB-8,98,8,ST.F.gold,'right')}
 const q=p('weiter');if(q){ST.knopf(q.x,q.y,q.w,q.h,'WEITERSPIELEN',{art:'gruen',klein:'WELLE '+q.S.wave+' - '+CHARS[q.S.ci].short,hi:an('weiter')})}
 // Der grosse Knopf atmet leicht
 const z=1+.012*Math.sin(tick*.08)+(an('spiel')?.02:0);ctx.save();ctx.translate(s.x+s.w/2,s.y+s.h/2);ctx.scale(z,z);ctx.translate(-s.w/2,-s.h/2);ST.form(0,0,s.w,s.h,{art:'gold',r:9,lippe:6});if(an('spiel'))ST.rahmen(0,0,s.w,s.h,9);
 const gl=(tick%210)/34;if(gl<1){ctx.save();ST.rund(0,0,s.w,s.h-6,9);ctx.clip();ctx.fillStyle='rgba(255,255,255,.35)';const X=-40+gl*(s.w+60);poly(ctx,[{x:X,y:0},{x:X+16,y:0},{x:X-6,y:s.h},{x:X-22,y:s.h}],'rgba(255,255,255,.35)');ctx.restore()}
 txt('SPIELEN',s.w/2,11,16,'#2a1400','center','rgba(255,246,200,.8)');txt(ZULETZT.name(),s.w/2,31,8,'#5a2c00','center',null);const kl=ZULETZT.klein();txt(kl,s.w/2,41,6,'#6a3a08','center',null);ctx.restore();
 ctx.restore();
 const C=CHARS[Z.h];ST.gross(C.short,W/2,217,16,'#fff6d8');const h=p('held');ST.knopf(h.x,h.y,h.w,h.h,'HELD WECHSELN',{hi:an('held'),g:8});
 {const e=p('name'),n=NAME.ich(),x=W/2-n.length*4-6;ST.tafel(e.x,e.y,e.w,e.h,{bg:'rgba(5,13,23,.72)',c:an('name')?'#ffe48a':'#2d5266',r:8});txt(n,x,e.y+6,8,'#fff2c0');const u=x+n.length*8+6,v=e.y+12;Lp(ctx,{x:u,y:v},{x:u+5,y:v-5},2.2,'#8fb4c4');circ(ctx,u-.6,v+.6,.9,'#fff2c0')}   // eigener Username mit Stift: antippen aendert ihn
 for(const k of['mus','voll','tasten']){const e=p(k);if(!e)continue;ST.knopf(e.x,e.y,e.w,e.h,'',{sym:{mus:'note',voll:'voll',tasten:'tasten'}[k],hi:an(k),art:k==='mus'&&!MUS.on?'aus':'norm'});if(k==='mus'&&!MUS.on)Lp(ctx,{x:e.x+5,y:e.y+16},{x:e.x+19,y:e.y+4},1.8,'#ff6060')}
 if(IOS&&!STANDALONE&&tick%720>360)txt('Vollbild: Teilen > Zum Home-Bildschirm',W/2,262,6,'#c4d8e2','center');
 meldung(120,true)}
let mT=-99,mTick=-9;
// Der Held steht nicht nur da: alle paar Sekunden zeigt er seine Waffe
function menuGeste(ci){const t=tick%560;if(t<330||!B3D.an)return{};const k=tick%1120<560?'light':'special',m=getMove(ci,k),n=m.s+m.a+m.r;return t-330<n?{act:k==='special'&&ci===0?'light':k,at:t-330,mv:Object.assign(k==='special'&&ci===0?getMove(ci,'light'):m,{kind:'light'})}:{}}

// ---------------------------------------------------------- ONLINE-PARTY
// Thronsaal als ruhiger Grund fuer ONLINE, STEUERUNG und BEITRETEN: dieselbe Buehne wie im Menue, nur dunkler. Ohne 3D das alte Weltbild
function saalGrund(a){if(!['online','controls','joining'].includes(scene))return uiBG(a);const d=B3D.zeige({welt:menuWelt(),helden:[],kam:{d:330,hh:40,pitch:.05,sx:240,sy:150}});if(!d||B3D.da<1){ctx.save();if(d)ctx.globalAlpha=1-B3D.da;uiBG(a);ctx.restore()}if(d){ctx.fillStyle=`rgba(3,8,16,${a*B3D.da})`;ctx.fillRect(-OX,0,CW,H)}}
let oi=0;const OKX=[W/2-222,W/2+8],OKY=38,OKW=214,OKH=134;
function stepOnline(){let pick=-1;
 if(anyP(['KeyA','ArrowLeft'])){oi=0;sfx('tick')}if(anyP(['KeyD','ArrowRight'])){oi=1;sfx('tick')}if(anyP(['KeyS','ArrowDown'])){oi=2;sfx('tick')}if(anyP(['KeyW','ArrowUp'])){oi=oi===2?0:oi;sfx('tick')}
 if(anyP(['Enter','Space','KeyF']))pick=oi;
 for(let i=0;i<2;i++)if(inR(OKX[i],OKY,OKW,OKH)){if(mouse.moved)oi=i;if(mouse.click)pick=i}
 if(inR(6,246,90,20)){if(mouse.moved)oi=2;if(mouse.click)pick=2}if(anyP(['Escape']))pick=2;
 if(pick===0){sfx('select');hostRoom()}else if(pick===1){sfx('select');frageCode()}else if(pick===2){scene='menu';sfx('tick')}}
function frageCode(){const c=prompt('Raum-Code eingeben (4 Zeichen):','');held.clear();if(c&&c.trim().length>=4)joinRoom(c.trim());else if(c)say('Der Code hat 4 Zeichen')}
function drawOnline(){saalGrund(.5);titel('ONLINE-PARTY');
 [['RAUM ERSTELLEN','haus','Du bekommst einen Code','und teilst ihn.'],['RAUM BEITRETEN','schluessel','Du hast einen Code?','Hier eintippen.']].forEach(([n,k,a,b],i)=>{const x=OKX[i],s=oi===i;
  tafel(x,OKY,OKW,OKH,{c:s?GOLDF:'#2a4a5a',bg:s?'rgba(34,26,10,.86)':'rgba(4,12,22,.82)'});ctx.save();ctx.beginPath();ctx.rect(x+2,OKY+2,OKW-4,OKH-4);ctx.clip();
  const gy=OKY+78;ell(ctx,x+OKW/2,gy+1,84,7,'rgba(0,0,0,.4)');if(i===0){figur(4,x+OKW/2,gy,1,62)}else{figur(10,x+OKW/2-44,gy,1,56,{p:s?laufPose(10):null});figur(2,x+OKW/2+10,gy,1,62,{p:s?laufPose(2,9):null,v:30})}ctx.restore();
  symbol(k,x+OKW-20,OKY+20,s?'#fff2c0':'#8fb4c4',1.25);txt(n,x+OKW/2,OKY+88,8,s?'#fff2c0':'#ffffff','center');txt(a,x+OKW/2,OKY+104,8,'#a8c4d0','center');txt(b,x+OKW/2,OKY+116,8,'#a8c4d0','center')});
 tafel(W/2-222,180,444,58);
 [['1','Einer erstellt den Raum.'],['2','Alle anderen geben den Code ein.'],['3','Keine Verbindung? VPN ausschalten.']].forEach(([n,t],i)=>{const y=188+i*16;circ(ctx,W/2-206,y+4,6.5,'#b08a3a');txt(n,W/2-205.5,y,8,'#140c02','center',null);txt(t,W/2-190,y,8,i===2?'#ffc0a0':'#d8e8ee')});
 btn(6,246,90,20,'ZURUECK',oi===2);txt('Bis zu 6 Spieler, Handy und PC.',W/2+50,252,8,'#8aa4b0','center');meldung(160,true)}

// ---------------------------------------------------------- STEUERUNG, nach Modus gegliedert
let ci_=0;const CTAB=['WELLEN','3 GEGEN 3','DUELL','HANDY'],CTX=i=>W/2-230+i*116;
const CT=[
 [[['W','A','S','D'],'Laufen'],[['F'],'Angriff'],[['G'],'Schwerer Angriff'],[['H'],'Spezial'],[['J'],'Spezial 2'],[['LEER'],'Dash (2x Richtung)'],[['B'],'Bauen, dann 1-4'],[['1','2','3'],'Karte waehlen']],
 [[['W','A','S','D'],'Laufen'],[['F'],'Angriff'],[['G'],'Schwerer Angriff'],[['H'],'Spezial'],[['J'],'Spezial 2'],[['R'],'ULTIMATE bei 100%'],[['LEER'],'Dash (2x Richtung)'],[['B'],'Item aufstellen'],[['1','2'],'Entwicklung']]];
const CDU=[['Laufen',['A','D'],['<','>']],['Springen',['W'],['HOCH']],['Blocken',['S'],['RUNTER']],['Leicht',['F'],[',']],['Schwer',['G'],['.']],['Spezial',['H'],['-']],['Ultimate',['J'],['SHIFT R.']]];
// Schlaege in Wellen und 3 gegen 3 (Werte: KF in kampf.js)
const CSL=[['F F F: Der dritte Schlag ist fast doppelt so stark.','#ffffff'],['G HALTEN: Der schwere Schlag laedt sich auf.','#ffb060'],['DASH KURZ VOR DEM TREFFER: Dein naechster Schlag ist fast doppelt so stark.','#7df4ff']];
const CHA=[['JOYSTICK','Links ziehen: laufen. Duell: hoch = springen, runter = blocken'],['ANGRIFF','3x tippen: Der dritte Schlag ist stark. Im Duell heisst der Knopf LEICHT'],['SCHWER','Schwerer Schlag. Gehalten laedt er sich auf (nicht im Duell)'],['SPEZIAL','Spezial-Attacke, SPEZ2 ist die zweite'],['DASH','Ausweichen. Kurz vor dem Treffer: Dein naechster Schlag wird stark'],['BAUEN','Baumenue in Wellen. In 3 gegen 3: ITEM'],['ULTI','Ultimate in 3 gegen 3 und im Duell']];
function taste(x,y,l,c){const w=Math.max(15,l.length*8+7);ctx.fillStyle='#03080e';ctx.fillRect(x,y+1,w,14);ctx.fillStyle=c||'#2c4858';ctx.fillRect(x,y,w,13);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x+1,y+1,w-2,1);txt(l,x+w/2+.5,y+3,8,'#ffffff','center');return w+3}
function stepControls(){const t=d=>{ci_=(ci_+d+4)%4;sfx('tick')};
 if(anyP(['KeyA','ArrowLeft']))t(3);if(anyP(['KeyD','ArrowRight']))t(1);for(let i=0;i<4;i++)if(clickR(CTX(i),28,112,20)||anyP(['Digit'+(i+1)]))t(i-ci_);
 if(anyP(['Escape','Enter','Space'])||clickR(6,246,90,20)){scene='menu';sfx('tick')}}
function drawControls(){saalGrund(.6);titel('STEUERUNG',6);
 CTAB.forEach((n,i)=>btn(CTX(i),28,112,20,n,i===ci_));tafel(W/2-230,52,460,188);const X=W/2-218;
 if(ci_<2){CT[ci_].forEach(([k,t],i)=>{const x=X+(i%2)*226,y=62+(i/2|0)*21;let a=x;for(const q of k)a+=taste(a,y,q,q==='R'?'#9a6a10':null);txt(t,a+4,y+3,8,q_(t))});
  const L=ci_===0?[...CSL,['Kills geben Muenzen zum Bauen. Entwicklung: Taste 1 oder 2.','#ffd040'],['Mitspieler am Boden? Stell dich neben ihn.','#7dff9a']]:[...CSL,['Ultimate laedt durch Treffer, Kills und Vorlagen.','#ffd040']];
  let y=ci_===0?150:174;ctx.fillStyle='#1f4a5a';ctx.fillRect(X,y-5,436,1);for(const[t,c]of L)for(const l of wrap(t,54)){txt(l,X,y,8,c);y+=12}}
 else if(ci_===2){txt('SPIELER 1',X+120,60,8,PCOL[0]);txt('SPIELER 2',X+270,60,8,PCOL[1]);CDU.forEach(([t,a,b],i)=>{const y=72+i*17;if(i%2===0){ctx.fillStyle='rgba(255,255,255,.04)';ctx.fillRect(X-6,y-2,448,17)}txt(t,X,y+3,8,'#d8e8ee');let x=X+120;for(const q of a)x+=taste(x,y,q);x=X+270;for(const q of b)x+=taste(x,y,q)});
  txt('2x nach vorn = Sprint, 2x zurueck = Ausweichen',X,194,8,'#ffd040');txt('BLOCK-LEISTE: Geblockte Treffer leeren sie.',X,208,8,'#9fe8ff');txt('Ist sie leer, bist du kurz wehrlos.',X,220,8,'#9fe8ff')}
 else CHA.forEach(([k,t],i)=>{const y=60+i*25;taste(X,y+3,k);wrap(t,44).slice(0,2).forEach((l,j,a)=>txt(l,X+86,y+(a.length>1?1:6)+j*11,8,'#d8e8ee'))});
 btn(6,246,90,20,'ZURUECK',false);let x=W/2-60;x+=taste(x,249,'M');txt('Musik',x+2,252,8,'#a8c4d0');x+=58;x+=taste(x,249,'P');txt('Pause',x+2,252,8,'#a8c4d0');x+=58;x+=taste(x,249,'F2');txt('HD-Look',x+2,252,8,'#a8c4d0')}
const q_=t=>t.startsWith('ULTIMATE')?'#ffd040':'#d8e8ee';

// ---------------------------------------------------------- KARTENWAHL (Wellen, 3 gegen 3, Duell)
const WCW=116,WCH=102,WCY=40,WX=i=>{const p=clamp((CW-6)/4,119,132);return W/2+(i-1.5)*p-WCW/2},WZY=146;   // Karten, darunter der Balken ZUFALL
const wIdx=()=>sel.rnd?4:clamp(sel.world|0,0,3),wKann=()=>sel.ctrl!=='online'||NET.role==='host';
// Vorschau der Duell-Kulisse: je Welt einmal auf das Bild gemalt, klein gemerkt und danach ueberdeckt (hoechstens eine pro Bild)
const DVOR=[null,null,null,null];
function duellVorschau(){const i=DVOR.indexOf(null);if(i<0)return;ctx.save();drawDuelBG(i,null);ctx.restore();const c=document.createElement('canvas');c.width=110*HDL;c.height=60*HDL;const s=cv.height/H;c.getContext('2d').drawImage(cv,(OX+10)*s,24*s,460*s,232*s,0,0,c.width,c.height);DVOR[i]=c}
function waehleWelt(i){if(i===wIdx())return;sel.rnd=i===4;if(i<4)sel.world=i;sfx('tick');broadcastLobby()}
const wTeil=()=>PLAETZE.filter(s=>sel.present[s]);
function drawWorlds(){const du=sel.gm==='duel',can=wKann(),ix=wIdx(),w=uiWelt();if(du)duellVorschau();
 blende(w,v=>{if(du)drawDuelBG(v,null);else ctx.drawImage(ARNS[v],-90,0)});
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(2,8,16,.9)');g.addColorStop(.6,'rgba(2,8,16,.72)');g.addColorStop(1,'rgba(2,8,16,.5)');ctx.fillStyle=g;ctx.fillRect(-OX,0,CW,H);
 titel(du?'WAEHLE DIE ARENA':'WAEHLE DIE WELT',5);txt(can?(ix===4?'Das Schicksal entscheidet.':'Nochmal auf die Karte tippen = START'):'Der Host waehlt gerade. Du siehst live, was er markiert.',W/2,26,8,can?'#a8c4d0':GOLDF,'center');
 for(let i=0;i<4;i++){const Wd=WORLDS[i],x=WX(i),hv=i===ix,y=WCY;
  ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,WCW+3,WCH+5,6);ctx.fill();ctx.fillStyle=hv?REICH[i].dk:'#0a1722';ST.rund(x,y,WCW,WCH,5);ctx.fill();ctx.strokeStyle=hv?Wd.c:'#2a4a5a';ctx.lineWidth=hv?1.8:1;ctx.stroke();if(hv)ST.rahmen(x,y,WCW,WCH,5,Wd.c);
  if(du){if(DVOR[i])ctx.drawImage(DVOR[i],x+3,y+3,110,60)}else ctx.drawImage(ARNS[i],150,40,360,196,x+3,y+3,110,60);
  if(!hv){ctx.fillStyle='rgba(2,8,16,.42)';ctx.fillRect(x+3,y+3,110,60)}
  txt(Wd.n,x+WCW/2+.5,y+68,8,hv?'#ffffff':Wd.c,'center');wrap(Wd.sub,14).forEach((l,j)=>txt(l,x+WCW/2+.5,y+81+j*10,8,hv?'#dfeaf0':'#9ab8c4','center'))}
 const zx=WX(0),zw=WX(3)+WCW-zx,z=ix===4;ST.form(zx,WZY,zw,18,{art:z?'an':'norm',r:4});if(z)ST.rahmen(zx,WZY,zw,18,4);symbol('wuerfel',W/2-48,WZY+8,z?'#fff2c0':'#a8c4d0',.85);txt('ZUFALL',W/2+6,WZY+4,8,z?'#fff2c0':'#c4d8e2','center');
 // Unten: wer kaempft, und was einen dort erwartet
 const S=wTeil(),gy=240;
 if(du){const a=S[0],b=S.find(s=>s!==a)??1,A=sel.c[a],B=sel.c[b];ell(ctx,W/2,gy+1,190,7,'rgba(0,0,0,.4)');const h=60;
  figur(A,W/2-150-OX*.3,gy,1,h);figur(B,W/2+150+OX*.3,gy,-1,h,{v:40});tafel(W/2-98,178,196,52,{bg:'rgba(4,10,18,.82)'});txt(CHARS[A].short,W/2-90,186,8,PCOL[a]);txt(CHARS[B].short,W/2+90,186,8,PCOL[b],'right');txt('VS',W/2,194,16,GOLDF,'center','#2a1a00');
  ANZ.zeile(slotLabel(a),W/2-90,216,86,'#a8c4d0','left');ANZ.zeile(slotLabel(b),W/2+90,216,86,'#a8c4d0','right')}
 else{const eng=S.length>3,sch=eng?(120+OX*.2)/(S.length-1):60+OX*.1;   // ab vier Spielern in zwei Reihen
  S.map((s,i)=>[s,i]).sort((a,b)=>b[1]%2-a[1]%2).forEach(([s,i])=>figur(sel.c[s],W/2-196-OX*.4+i*sch,eng&&i%2?gy-16:gy,1,eng?46:58,{v:s*33}));const x=W/2-16,wb=254;tafel(x,172,wb,66,{bg:'rgba(4,10,18,.84)'});
  const L=sel.gm==='waves'?[[ix===4?'ZUFALL':WORLDS[ix].n,ix===4?GOLDF:WORLDS[ix].c],['BOSSE ALLE 5 WELLEN:','#a8c4d0'],[ix===4?'LASS DICH UEBERRASCHEN':WORLDS[ix].boss.map(b=>MT[b].sn).join(' + '),'#ffb0a0'],['STUFE: '+DIFF[sel.diff].n,DIFF[sel.diff].c]]
   :[[ix===4?'ZUFALL':WORLDS[ix].n,ix===4?GOLDF:WORLDS[ix].c],[AMODES[sel.am].n,'#ffffff'],[sel.v3?ix===4?'3D-ANSICHT':K3D.MAPS[ix].n:'ANSICHT: 2D','#9fe8ff'],['BOTS: '+DIFF[sel.diff].n,DIFF[sel.diff].c]];
  L.forEach(([t,c],i)=>txt(t,x+10,180+i*14,8,c))}
 btn(6,250,90,18,can?'ZURUECK':'VERLASSEN',false);if(can)ST.knopf(W-96,247,90,21,'START',{art:'gold',g:8});
 if(sel.gm==='waves'&&can){btn(150,250,180,18,'',false);txt('STUFE: '+DIFF[sel.diff].n,240,255,8,DIFF[sel.diff].c,'center')}
 else if(!can)txt(tick%60<40?'WARTE AUF DEN HOST':'',W/2+50,255,8,GOLDF,'center');else if(!TOUCH.on)txt('A / D waehlen, ENTER startet',W/2,255,8,'#a8c4d0','center')}
function stepWorlds(online){const can=wKann();
 if(clickR(6,248,90,22)||anyP(['Escape'])){if(online&&!can){quitToMenu();return}sel.wsel=false;if(!online)sel.lock=keiner();sfx('tick');broadcastLobby();return}
 if(!can)return;const ix=wIdx();
 if(anyP(['KeyA','ArrowLeft']))waehleWelt((ix+4)%5);if(anyP(['KeyD','ArrowRight']))waehleWelt((ix+1)%5);if(anyP(['KeyS','ArrowDown']))waehleWelt(4);if(anyP(['KeyW','ArrowUp'])&&ix===4)waehleWelt(sel.world);
 for(let i=0;i<4;i++)if(clickR(WX(i),WCY,WCW,WCH)){if(ix===i)return doStart();waehleWelt(i)}
 if(clickR(WX(0),WZY-1,WX(3)+WCW-WX(0),20)){if(ix===4)return doStart();waehleWelt(4)}
 if(sel.gm==='waves'&&(clickR(150,248,180,22)||anyP(['KeyQ']))){sel.diff=(sel.diff+1)%3;sfx('tick');broadcastLobby()}
 if(clickR(W-96,248,90,22)||anyP(['Enter','KeyF','Space']))doStart()}
function goStart(){if(sel.gm==='arena')return doStart();sel.wsel=true;sfx('select');broadcastLobby()}
