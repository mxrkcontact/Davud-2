// Fallen Thrones - Startbildschirm: Logo, Thron, Hauptmenue, Online-Party, Steuerung und Kartenwahl (gehoert dem Chat MENUE)
// ---------------------------------------------------------- GEMEINSAMER STIL DER MENUES
const GOLDF='#f0d080',REICH=[{c:'#5fe8ff',dk:'#04202e'},{c:'#ff7a30',dk:'#1c0804'},{c:'#bff4ff',dk:'#0c1c34'},{c:'#9aff6a',dk:'#08160a'}];
// Welche Welt zeigt der Hintergrund gerade? (hd.js nimmt danach auch das Licht auf den Figuren)
const MWELT=540;
function uiWelt(){if(scene==='select'&&sel)return sel.rnd?sel.wsel?(tick/100|0)%4:zufallWelt():clamp(sel.world|0,0,3);return menuWelt()}
// ---------------------------------------------------------- EIN LOOK JE MODUS: jedes Menue sieht aus wie das Spiel, das gleich startet. Nur das 3 gegen 3 ist 3D, Wellen und Duell sind 2D
// dreiD() fragt die Buehne (buehne3d.js) vor jedem 3D-Bild und jedem 3D-Foto. Sagt sie nein, malt der Bildschirm von selbst seine 2D-Figuren
const srv3=()=>typeof K3D!=='undefined'&&K3D.webgl();   // SURVIVAL braucht nur WebGL, nicht die 3D-Freigabe des 3 gegen 3
function dreiD(){if(typeof K3D==='undefined'||!K3D.webgl())return false;if(scene==='arena')return!!(Wv&&Wv.v3&&!Wv.flach);if(scene==='select')return!!sel&&sel.gm==='arena'&&!!sel.v3;return['menu','online','controls','joining'].includes(scene)&&(ZULETZT.da().m==='bots'&&ZULETZT.drei()||ZULETZT.da().m==='srv')}   // SURVIVAL gibt es nur in 3D: hier immer wahr (ohne WebGL steht oben schon false)
// 3D soll kommen, steht aber noch nicht: dann bleibt der Platz kurz leer, statt erst den 2D-Helden zu zeigen. Kommt es in 8 Sekunden nicht, doch die 2D-Figur
const DREIW={t:0,l:-9};function dreiWartet(){if(!dreiD()||A3D.state()<0)return false;if(tick-DREIW.l>30||tick<DREIW.l)DREIW.t=tick;DREIW.l=tick;return tick-DREIW.t<480}
// Welcher 2D-Grund passt: der Boden aus den Wellen oder die Duell-Kulisse
function grundBild(w){if(dreiWartet())return szeneLaedt(w);const g=scene==='select'&&sel?sel.gm:{solo:'waves',bots:'arena',srv:'arena'}[ZULETZT.da().m];if(g==='waves'||g==='arena')ctx.drawImage(ARNS[w],-90,0);else drawDuelBG(w,null)}
// Weicher Wechsel: das letzte Bild der alten Welt wird einmal festgehalten und ueber der neuen ausgeblendet
const BL_=document.createElement('canvas');let blW=-1,blT=-99;
function blende(w,fn){if(blW!==w){if(blW>=0){HD.light=HDLIGHT[blW];fn(blW);HD.light=HDLIGHT[w];BL_.width=cv.width;BL_.height=cv.height;BL_.getContext('2d').drawImage(cv,0,0);blT=mTF()}blW=w}
 fn(w);const q=1-(mTF()-blT)/20;   // Weltwechsel: rund 1/3 Sekunde, nach der Zeit mit Bruchteil (weich bei 120 Hz)
if(q>0&&q<=1&&BL_.width>1){ctx.save();ctx.globalAlpha=q;ctx.drawImage(BL_,-OX,0,CW,H);ctx.restore()}}
function uiBG(dunkel=.7){blende(uiWelt(),grundBild);ctx.fillStyle=`rgba(2,8,16,${dunkel})`;ctx.fillRect(-OX,0,CW,H)}
// Tafel und Titel kommen aus dem gemeinsamen Stil (stil.js)
function tafel(x,y,w,h,o={}){ST.tafel(x,y,w,h,{c:o.c,bg:o.bg})}
function titel(t,y=10){ST.gross(t,W/2,y,16)}
// Kurze Meldung (toast) als Balken. zaehl=true: hier laeuft auch ihre Zeit ab
function meldung(y,zaehl){if(!toast||toast.l<=0)return;if(zaehl)toast.l--;const w=Math.min(CW-8,toast.t.length*8+20);ST.tafel(W/2-w/2,y,w,18,{bg:'rgba(70,12,24,.95)',c:'#ff6a78',r:6});txt(toast.t,W/2,y+5,8,'#ffe0e0','center')}
// Figur in eine feste Hoehe einpassen; f=-1 schaut nach links
const passK=(ci,h,max=1.3)=>Math.min(max,h/(54*CHARS[ci].scale));
// In den Menues das freigestellte 3D-Bild des Helden, wenn es schon da ist, sonst (und im Kampf) die 2D-Figur
function figur(ci,x,gy,f,h,o={}){const C=o.C||CHARS[ci];if(!o.C&&['online','joining','select'].includes(scene)){const a=o.p?'lauf':'ganz';if(B3D.foto(ci,a)){ell(ctx,x,gy,h*.3,h*.07,'rgba(0,0,0,.35)');B3D.bild(ci,a,x,gy-(o.p?Math.abs(Math.sin(tick*.16+(o.v||0)))*3:Math.sin(tick*.05+(o.v||0))*.6),h*1.08,f,o.alpha??1);return}if(dreiWartet())return}drawFighter(ctx,C,x,gy,f,o.p||poseOf({act:'idle',at:tick+(o.v||0),ground:true,ci}),passK(ci,h),{shadow:true,gy,alpha:o.alpha??1})}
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
 case'mitte':{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();for(const y of[4,8]){ctx.moveTo(-9,y);for(let i=0;i<3;i++)ctx.quadraticCurveTo(-7.5+i*6,y-(y<6?3.4:2.6),-6+i*6,y),ctx.quadraticCurveTo(-4.5+i*6,y+(y<6?2.2:1.8),-3+i*6,y)}ctx.stroke();l([[-7,-6.5],[-1.5,-8],[2.4,-4.6],[2.6,-1]],2.2);poly(ctx,[{x:-1.6,y:-2.2},{x:6.6,y:-2.2},{x:2.6,y:2.6}],c);break}   // Pfeil springt in die Welle
 case'wuerfel':ctx.rotate(Math.sin(tick*.07)*.22);ctx.fillStyle=c;ctx.fillRect(-6,-6,12,12);for(const[a,b]of[[-3,-3],[3,-3],[0,0],[-3,3],[3,3]])circ(ctx,a,b,1.25,'#1a1004');break}
 ctx.restore()}

const ctrlVon=m=>m==='srv'?'bots':m;   // SURVIVAL oeffnet die Lobby des 3 gegen 3 (sel.srv)
// ---------------------------------------------------------- ZULETZT GESPIELT: davud_zuletzt merkt Modus, Helden und Einstellungen des letzten Starts. SPIELEN beginnt genau damit
const ZULETZT=(()=>{
 const KEY='davud_zuletzt',MOD=['solo','bots','cpu','local','srv'],duell=m=>m==='cpu'||m==='local',g=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d;
 function lies(){let o=null;try{o=JSON.parse(store.get(KEY))}catch(e){}if(!o||typeof o!=='object')o={};const N=CHARS.length-1,ev=a=>[0,1,2,3].map(i=>Array.isArray(a)?g(a[i],0,1,0):0),am=AMODES.findIndex(A=>A.k===(o.a==='tresor'?'burg':o.a));   // TRESOR steht nicht mehr zur Wahl (arena_wahl.js)
  return{m:MOD.includes(o.m)?o.m:'bots',d:duell(o.m)?o.m:o.d==='local'?'local':'cpu',h:g(o.h,0,N,0),h2:g(o.h2,0,N,1),a:am<0?3:am,t:g(o.t,0,1,0),duo:o.duo?1:0,df:g(o.df,0,2,1),w:g(o.w,-1,3,-1),v3:o.v3!==0,ev:o.ev?1:0,eb:ev(o.eb),es:g(o.es,0,7,0),sw:g(o.sw,0,3,0)}}   // sw: Welt im SURVIVAL
 // Die Helden 12 bis 16 gibt es nur im 3 gegen 3 in 3D: in jedem anderen Modus steht wieder der erste Held da
 let Z=null;const da=()=>{const z=Z||(Z=lies());if(z.h>=12&&!(z.m==='bots'&&z.v3&&store.get('davud_ar3d')!=='0'&&k3an()||z.m==='srv'&&srv3()))z.h=0;if(!HWAHL.da(z.h))z.h=0;if(z.h2>=12||!HWAHL.da(z.h2))z.h2=1;return z};
 const speichern=()=>store.set(KEY,JSON.stringify(Object.assign({},Z,{a:AMODES[Z.a].k})));
 // Aus der Lobby merken: Held und Einstellungen. Modus, Stufe und Welt nur, wenn man allein oder am selben Geraet spielt
 function merk(){if(!sel)return;const s=mySlot(),off=MOD.includes(sel.ctrl),A=da();if(sel.srv){Z=Object.assign({},A,{h:sel.c[s]},off?{m:'srv',df:sel.diff,sw:clamp(sel.world|0,0,3)}:{},{eb:sel.eb[s].slice()});speichern();return}Z=Object.assign({},A,{h:sel.c[s]},off?{m:sel.ctrl,df:sel.diff,w:sel.rnd?-1:sel.world}:{},off&&sel.gm==='duel'?{d:sel.ctrl,ev:sel.evoOn?1:0,es:sel.es[0]}:{},sel.ctrl==='local'?{h2:sel.c[1]}:{},sel.gm==='arena'?{a:sel.am,t:sel.tm[s],duo:sel.duo?1:0,v3:sel.v3?1:0,eb:sel.eb[s].slice()}:{});speichern()}
 // Vom Startbild aus aendern
 function setz(o){Z=Object.assign({},da(),o);if(duell(Z.m))Z.d=Z.m;speichern()}
 const drei=()=>k3an()&&store.get('davud_ar3d')!=='0'&&!!da().v3;
 // Der naechste Gegner im Duell gegen die CPU steht schon auf dem Startbild. Nach jedem Duell kommt ein neuer
 let geg=-1;const gegner=()=>{const A=da();if(A.m==='local')return A.h2;if(geg<0||geg===A.h)do geg=HWAHL.zufall(HWAHL.grund());while(geg===A.h);return geg};
 // ZUFALL: gestartet wird in der Welt, die das Startbild gerade zeigt. Danach wuerfelt es eine neue
 const s0=doStart;doStart=function(){if(!sel)return s0();merk();const z=sel.rnd&&MOD.includes(sel.ctrl);if(z){sel.world=zufallWelt();sel.rnd=false}s0();if(z){sel.rnd=true;MW0=null}geg=-1};
 // Eine Lobby mit den gemerkten Werten fuellen (auch beim Antippen einer Kachel: der letzte Held steht schon da)
 function fuelle(){const A=da();sel.c[0]=A.h;sel.desc=A.h;sel.pv[0]=mkPrev(A.h);const on=sel.ctrl==='online';if(on)sel.gm={solo:'waves',bots:'arena',srv:'arena'}[A.m]||'duel';else if(sel.ctrl!==ctrlVon(A.m))return;sel.diff=A.df;if(A.w<0)sel.rnd=true;else sel.world=A.w;
  if(A.m==='srv'){sel.srv=true;sel.v3=true;sel.rnd=false;sel.world=A.sw;sel.eb[0]=A.eb.slice();return}   // SURVIVAL: Lobby des 3 gegen 3 mit sel.srv, immer 3D
  if(sel.gm==='arena'){if(AMODES[A.a])sel.am=A.a;sel.tm[0]=A.t;sel.duo=!!A.duo;sel.v3=sel.v3&&!!A.v3;sel.eb[0]=A.eb.slice()}
  if(sel.gm==='duel'){sel.evoOn=!!A.ev;sel.es[0]=A.es;if(!on){sel.c[1]=gegner();sel.pv[1]=mkPrev(sel.c[1])}}}
 function los(){if(da().m==='srv'&&!srv3()){sfx('block');return say('Survival gibt es nur in 3D')}if(da().m==='srv'&&!srvHat(da().sw)){sfx('block');return say('Diese Welt kommt bald')}openLobby(ctrlVon(da().m));fuelle();doStart()}
 const name=()=>da().m==='srv'?'SURVIVAL':da().m==='bots'?AMODES[da().a].n.length>15?AMODES[da().a].s:AMODES[da().a].n:({solo:'WELLEN',cpu:'DUELL',local:'DUELL'})[da().m];
 const klein=()=>{const A=da();return A.m==='srv'?'STUFE '+DIFF[A.df].n:A.m==='bots'?AMODES[A.a].k==='ffa'?A.duo?'ZU ZWEIT':'GEGEN 19 BOTS':'3 GEGEN 3':A.m==='solo'?'STUFE '+DIFF[A.df].n:A.m==='local'?'ZU ZWEIT':'GEGEN DIE CPU'};
 return{da,fuelle,los,name,klein,merk,setz,drei,gegner,duell,neu:()=>{Z=null},held:ci=>{da().h=ci}}})();

// ---------------------------------------------------------- STARTBILD: links waehlt man den Modus, sofort wechseln Held und Hintergrund dazu. Rechts stehen die Einstellungen dieses Modus und der grosse Knopf
const vollDa=()=>TOUCH.on||IOS;
const srvHat=w=>typeof SRVK==='undefined'?!w:SRVK.hat(w);   // SURVIVAL: hat die Welt schon eine eigene Karte (karten_survival.js laedt spaeter)
let MW0=null;const zufallWelt=()=>MW0??(MW0=Math.random()*4|0),menuWelt=()=>{const A=ZULETZT.da();if(A.m==='srv')return A.sw;const w=A.w;return w<0?zufallWelt():w};
const menuModus=()=>{const m=ZULETZT.da().m;return ZULETZT.duell(m)?'duell':m};
// Alles Anklickbare: k Schluessel, Flaeche, los. Neu berechnet, weil die Breite vom Geraet abhaengt
// MLX, MRX: linke Kante der Kacheln und der Einstellungen. Am iPhone beide neben der Kamera-Aussparung (RANDX, RANDR in kern.js)
const MKB=150,MLX=()=>-OX+Math.max(8+Math.min(10,OX*.2),RANDX+2),MRX=()=>W+OX-Math.max(8+Math.min(10,OX*.2),RANDR+2)-MKB;
// Einstellungen je Modus: [Schluessel, Aufschrift, Wert, Farbe, oeffnet ein Fenster statt weiterzuschalten]
function menuEinst(){const A=ZULETZT.da(),d=dreiD(),ffa=AMODES[A.a].k==='ffa',w=A.w<0?'ZUFALL':menuModus()==='bots'&&(d||ffa)?K3D.MAPS[K3D.karte(A.w,ffa)].n:WORLDS[A.w].n,wc=A.w<0?GOLDF:WORLDS[A.w].c,m=menuModus();
 if(m==='solo'){const r=REC[A.df];return[['welt','WELT',w,wc],['stufe','STUFE'+(r?' - REKORD WELLE '+r.wave:''),DIFF[A.df].n,DIFF[A.df].c]]}
 if(m==='srv'){const r=(typeof SREK!=='undefined'?SREK.wert(A.sw,A.df):0);return[...(typeof EMENUE!=='undefined'?[['evos','ALLE FORMEN','ENTWICKLUNGEN','#d8a8ff',1]]:[]),['stufe','STUFE'+(r?' - REKORD WELLE '+r:''),DIFF[A.df].n,DIFF[A.df].c],...(typeof SBOT!=='undefined'?[SBOT.zeile()]:[])]}   // SURVIVAL: die Welt waehlt man am Bild (SDOCK). Zweite Zeile: MITSPIELER (survival_bots.js)
 if(m==='bots')return[['art','SPIELART',AMODES[A.a].n,SPIELART.FA[AMODES[A.a].k]||GOLDF,1],['welt','KARTE',w,wc],['mehr','TEAM, BOTS, ANSICHT','MEHR','#9fe8ff',1]];
 return[['gegen','GEGNER',A.m==='local'?'ZU ZWEIT':'CPU','#ffb08a'],['welt','ARENA',w,wc],['evo','ENTWICKLUNGEN',A.ev?'AN':'AUS',A.ev?'#c080ff':'#a8c4d0']]}
// 3 GEGEN 3 und SURVIVAL sind die grossen Kacheln untereinander in voller Breite (S1b), WELLEN und DUELL klein darunter, ONLINE unten
// So viele Menschen passen in einen SURVIVAL-Raum: GEMEINSAM 4, GEGENEINANDER je nach Groesse 2 bis 6
const srvMax=()=>typeof SDLOB!=='undefined'&&SDLOB.merk()>0?SDLOB.je()*2:4;
function menuKacheln(l,A,S){const h2=MKB/2-2,r=(typeof SREK!=='undefined'?SREK.wert(A.sw,A.df):0),sd=!srvHat(A.sw)?WORLDS[A.sw].n+' - BALD':'1 BIS '+srvMax()+' SPIELER'+(r?' - REKORD '+r:'');
 const G=[[l,38,MKB,58],[l,100,MKB,58],162,56,222,40];
 return[{k:'bots',x:G[0][0],y:G[0][1],w:G[0][2],h:G[0][3],n:'3 GEGEN 3',d:AMODES[A.a].n},{k:'srv',x:G[1][0],y:G[1][1],w:G[1][2],h:G[1][3],n:'SURVIVAL',d:srv3()?sd:'NUR IN 3D',aus:!srv3()},
  {k:'solo',x:l,y:G[2],w:h2,h:G[3],n:'WELLEN',d:S?'WELLE '+S.wave:'MONSTER'},{k:'duell',x:l+MKB/2+2,y:G[2],w:h2,h:G[3],n:'DUELL',d:'1 GEGEN 1'},{k:'online',x:l,y:G[4],w:MKB,h:G[5],n:'ONLINE',d:A.m==='srv'?'SURVIVAL: BIS '+srvMax()+' SPIELER':'MIT BIS ZU 5 FREUNDEN'}]}
const neuAn=()=>typeof MENEU!=='undefined'&&MENEU.an(),neuNah=()=>typeof MENEU!=='undefined'&&MENEU.nah();   // menue_neu.js laedt spaeter als das erste Bild
function menuPunkte(){if(neuAn())return MENEU.punkte();const l=MLX(),r=MRX(),S=RUNDE.info(),m=menuModus(),A=ZULETZT.da(),L=[...menuKacheln(l,A,S),
  {k:'name',x:W/2-60,y:6,w:120,h:20},...(m==='srv'?SDOCK.punkte():[{k:'held',x:W/2-56,y:240,w:112,h:20}]),...(m==='srv'&&typeof MITTE_SRV!=='undefined'&&srv3()?[{k:'spiel',x:r,y:189,w:MKB,h:48},{k:'mitte',x:r,y:240,w:MKB,h:25}]:[{k:'spiel',x:r,y:206,w:MKB,h:56}])],eng=L.some(q=>q.k==='mitte');
 menuEinst().forEach((e,i,E)=>L.push(eng?{k:'e_'+e[0],x:r,y:E.length>3?81.5+i*26.5:86+(i+3-E.length)*32.3,w:MKB,h:E.length>3?25:29,e}:E.length>3?{k:'e_'+e[0],x:r,y:86+i*29.5,w:MKB,h:27,e}:{k:'e_'+e[0],x:r,y:88+(i+(m==='srv'?3-E.length:0))*37,w:MKB,h:33,e}));   // SURVIVAL: die Zeilen stehen unten beim grossen Knopf; sind es vier, werden sie flacher, damit die Karte HEUTE frei bleibt
 if(S&&m==='solo')L.push({k:'weiter',x:r,y:163,w:MKB,h:36,S});const e=W+OX-8;L.push({k:'mus',x:e-24,y:6,w:24,h:22});L.push({k:'tasten',x:e-52,y:6,w:24,h:22});if(vollDa())L.push({k:'voll',x:e-80,y:6,w:24,h:22});return L}   // VOLLBILD kommt erst mit dem ersten Fingertipp dazu und darf dabei keinen Knopf verschieben
// SURVIVAL: Leiste unter dem Film. In der Mitte der runde Knopf HELD mit seinem Bild, links und rechts die Welten als Bilder, darueber gross TIPPE INS BILD. Gleiche Form beim allerersten Start (survival_einstieg.js)
const SDOCK=(()=>{const Y=212,erst=()=>typeof EIN!=='undefined'&&!!EIN.erst(),wahl=()=>WORLDS.map((w,i)=>i).filter(srvHat),NAMEN={0:'ATLANTIS',1:'MAGMA',3:'TOTENWALD'},name=w=>NAMEN[w]||WORLDS[w].n,da=()=>{const A=ZULETZT.da();if(!srvHat(A.sw))ZULETZT.setz({sw:0});return ZULETZT.da()};
 const breit=()=>erst()?CW-20:2*Math.min(W/2-MLX()-MKB,MRX()-W/2)-12;   // die Leiste steht mittig: die engere Seite zaehlt
 // Ab drei Welten steht der Held links, daneben die Karten (die Nummern haben eine Luecke: 2 gibt es im SURVIVAL nicht)
 function punkte(){da();const Q=wahl();const n=Q.length,b=breit(),wn=Math.min(84,(b-56-n*6)/n);if(n>2&&wn<40){const w=(b-42)/n-4,x=W/2-b/2-2;return[{k:'held',x,y:Y,w:42,h:54,g:36},...Q.map((i,j)=>({k:'w'+i,x:x+46+j*(w+4),y:Y+6,w,h:46,wi:i,mx:x+44+n*(w+4)/2}))]}   // 16 zu 9: alle Welten kleiner, der Name der gewaehlten steht darueber (mx)
  if(n>2){const w=wn,x=W/2-(56+n*(w+6))/2;return[{k:'held',x,y:Y,w:56,h:54},...Q.map((i,j)=>({k:'w'+i,x:x+62+j*(w+6),y:Y+6,w,h:46,wi:i}))]}
  const w=Math.min(96,(breit()-68)/2),L=[{k:'held',x:W/2-28,y:Y,w:56,h:54}];Q.forEach((i,j)=>L.push({k:'w'+i,x:j?W/2+34:W/2-34-w,y:Y+6,w,h:46,wi:i}));return L}
 function welt(i){if(ZULETZT.da().sw===i)return sfx('tick');sfx('select');if(typeof EIN!=='undefined')EIN.ab();ZULETZT.setz({sw:i});wT=tick}
 let wT=-99,ab0=-99,ab1=-9;
 function karte(q,an){const{x,y,w,h,wi}=q,ja=ZULETZT.da().sw===wi,b=KACHEL.srvBild(wi),dy=an?-1:0;ctx.fillStyle=ST2.tinte;ST.rund(x-1.5,y-1.5+dy,w+3,h+4.5,6);ctx.fill();ctx.fillStyle=ja?'#a8761c':'#12222e';ST.rund(x,y+2.5+dy,w,h,5);ctx.fill();
  ctx.save();ST.rund(x,y+dy,w,h,5);ctx.clip();ctx.imageSmoothingEnabled=true;ctx.fillStyle=wi===3?'#16301c':wi?'#3a1410':'#0c3442';ctx.fillRect(x,y+dy,w,h);if(b){const f=Math.min(b.naturalWidth/w,b.naturalHeight/h),bw=w*f,bh=h*f;ctx.drawImage(b,(b.naturalWidth-bw)/2,(b.naturalHeight-bh)/2,bw,bh,x,y+dy,w,h)}else if(typeof SURV!=='undefined')KFOTO.mal(SURV.karte(wi),x,y+dy,w,h,1.3);
  if(!ja){ctx.fillStyle='rgba(4,8,16,.46)';ctx.fillRect(x,y+dy,w,h)}const u=ctx.createLinearGradient(0,y+dy+h*.4,0,y+dy+h);u.addColorStop(0,'rgba(4,6,14,0)');u.addColorStop(1,'rgba(4,6,14,.88)');ctx.fillStyle=u;ctx.fillRect(x,y+dy,w,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y+dy,w,1.2);
  const la=ja&&typeof MENUE_SRV!=='undefined'&&MENUE_SRV.anteil?MENUE_SRV.anteil(wi):1;if(la<1){ctx.fillStyle='rgba(2,10,18,.8)';ctx.fillRect(x,y+dy+h-3,w,3);ctx.fillStyle='#ffd040';ctx.fillRect(x,y+dy+h-3,w*la,3)}ctx.restore();
  if(ja)ST.rahmen(x,y+dy,w,h,5,'#ffe48a');else if(an)ST.rahmen(x,y+dy,w,h,5,'#9fe8ff');if(q.mx){if(ja)ST.gross(name(wi),q.mx,y-13,9,'#fff2c0');return}ST.gross(name(wi),x+w/2,y+dy+h-14,w>=84?9:Math.min(8,(w-6)/Math.max(...wahl().map(i=>name(i).length))),ja?'#fff2c0':'#d4e4ec')}
 const ST2={tinte:'#050a12'};
 function held(q,an){const ci=ZULETZT.da().h,x=q.x+q.w/2,g=q.g||48,y=q.y+25+(48-g)/3,z=1+(an?.05:0)+.012*Math.sin(tick*.07);ctx.save();ctx.translate(x,y);ctx.scale(z,z);ctx.fillStyle=ST2.tinte;ctx.beginPath();ctx.arc(0,1.5,g/2+3.5,0,7);ctx.fill();ctx.fillStyle='#a8761c';ctx.beginPath();ctx.arc(0,1.5,g/2+1.8,0,7);ctx.fill();if(typeof SBOT!=='undefined')SBOT.kopf(ci,0,0,g);ctx.strokeStyle=an?'#fff6d8':'#ffd86a';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,0,g/2,0,7);ctx.stroke();
  ctx.restore();ST.knopf(x-q.w/2+(q.g?0:5),q.y+41,q.g?q.w:46,14,'HELD',{hi:an,g:q.g?7:8})}
 // Filmtitel: kommt gross herein, atmet, ein Glanz laeuft darueber. Dazu Ringe im Bild, da, wo man tippen soll
 function titel(){const wart=typeof EIN!=='undefined'&&EIN.wartet(),I=typeof EIN!=='undefined'&&EIN.filmDa();if(!I||!erst()&&!wart)return;const t=mTF();if(tick-ab1>20||tick<ab1)ab0=tick;ab1=tick;const e=ease(clamp((t-ab0)/26,0,1)),b=breit(),ein=erst()&&b>470;
  const Z=wart?['GLEICH GEHT','ES LOS']:ein?['TIPPE INS BILD UND SPIELE MIT']:['TIPPE INS BILD','UND SPIELE MIT'],g=ein&&!wart?Math.min(17,b/31):Math.min(16,b/16.5),h=g*1.32,y0=Y-9-h*Z.length,z=(1+.02*Math.sin(t*.075))*(1.3-.3*e);
  if(!wart){const q=(t%110)/110;for(const o of[0,.16]){const u=(q-o)/.5;if(u>0&&u<1){ctx.save();ctx.globalAlpha=(1-u)*.55*e;ctx.strokeStyle='#fff2c0';ctx.lineWidth=2.4*(1-u)+.6;ctx.beginPath();ctx.ellipse(W/2,118,10+u*44,(10+u*44)*.8,0,0,7);ctx.stroke();ctx.restore()}}}
  ctx.save();ctx.globalAlpha*=e;ctx.translate(W/2,y0+h*Z.length/2);ctx.scale(z,z);const mal=c=>Z.forEach((s,i)=>ST.gross(s,0,-h*Z.length/2+i*h,g,c));mal(wart?'#ffe48a':'#fff6d8');
  const gl=(t%170)/60;if(gl<1){const w=b*.62,X=-w+gl*w*2;ctx.save();ctx.beginPath();ctx.moveTo(X,-h*2);ctx.lineTo(X+30,-h*2);ctx.lineTo(X+10,h*2);ctx.lineTo(X-20,h*2);ctx.clip();mal('#ffc83a');ctx.restore()}ctx.restore();
  if(wart&&!EIN.bereit()){const w=110,u=clamp(EIN.info().vz,0,1);ctx.fillStyle='rgba(2,10,18,.8)';ctx.fillRect(W/2-w/2,Y-7,w,3);ctx.fillStyle='#ffd040';ctx.fillRect(W/2-w/2,Y-7,w*u,3)}}
 function mal(L,an){titel();for(const q of L)if(q.wi!==undefined)karte(q,an(q.k));const h=L.find(q=>q.k==='held');if(h)held(h,an('held'))}
 return{Y,punkte,welt,mal,name,wahl,seit:()=>tick-wT}})();
let mFok='',mfS=false,mMT=-99;   // mMT: wann zuletzt Modus oder Welt wechselte
// Erster Tipp auf eine Kachel waehlt den Modus (das Bild dahinter wechselt), der zweite Tipp auf dieselbe Kachel geht wie in einer Online-Party gleich zur Heldenwahl,
// danach weiter zur Karte und zum Modus (3 GEGEN 3: Wartelobby, WELLEN: Weltauswahl). Kurz nach dem Wechsel zaehlt ein zweiter Tipp noch nicht (Doppeltipp aus Versehen)
function menuWahl(k){const A=ZULETZT.da();if(k==='srv'&&k===menuModus()&&!srv3()){sfx('block');return say('Survival gibt es nur in 3D')}if(k==='srv'&&k===menuModus()&&tick-mMT>12&&(neuAn()&&MENEU.hin()||typeof SMENUE!=='undefined'&&SMENUE.auf()))return;if(k===menuModus()&&(k==='bots'||k==='solo'||k==='srv')&&tick-mMT>12){sfx('select');openLobby(ctrlVon(k));ZULETZT.fuelle();return}sfx(k===menuModus()?'tick':'select');if(k===menuModus())return;ZULETZT.setz({m:k==='duell'?A.d:k});mMT=tick}
function menuStell(k){const A=ZULETZT.da();if(k==='mit')return SBOT.stell(menuPunkte().find(q=>q.k==='e_mit'));if(k==='art')return SPIELART.auf();if(k==='evos')return EMENUE.auf(A.h);
 if(k==='mehr'){sfx('select');openLobby('bots');ZULETZT.fuelle();sel.lock[0]=true;sel.lt[0]=-99;return}
 sfx('tick');if(k==='welt'){MW0=null;ZULETZT.setz({w:A.w>=3?-1:A.w+1});mMT=tick}else if(k==='stufe')ZULETZT.setz({df:(A.df+1)%3});else if(k==='gegen'){ZULETZT.setz({m:A.m==='cpu'?'local':'cpu'});mMT=tick}else if(k==='evo')ZULETZT.setz({ev:A.ev?0:1,es:A.es||2})}
// HELD WECHSELN: Heldenwahl im Look des Modus. Nach BEREIT geht es zurueck aufs Startbild (sel.zum)
function heldWahl(){sfx('select');if(typeof EIN!=='undefined')EIN.ab();openLobby(ctrlVon(ZULETZT.da().m));ZULETZT.fuelle();sel.zum='menu'}
function menuLos(k){if(k==='mus')return toggleMusic();if(k==='voll')return goFull();if(k==='name'){sfx('tick');return NAME.frage()}if(k==='spiel'){if(neuAn())return MENEU.hin();sfx('select');return ZULETZT.los()}if(k==='mitte')return MITTE_SRV.auf();if(k==='weiter'){sfx('select');return RUNDE.laden()}if(k==='held')return heldWahl();if(k[0]==='w'&&k.length===2)return SDOCK.welt(+k[1]);
 if(k==='tasten'){sfx('select');ci_=TOUCH.on?3:{solo:0,bots:1,duell:2,srv:1}[menuModus()];scene='controls';return}if(k==='online'){sfx('select');scene='online';oi=0;return}if(k.startsWith('e_'))return menuStell(k.slice(2));menuWahl(k)}
// Pfeile springen zum naechsten Knopf in dieser Richtung
function richtung(L,a,dx,dy){let b=null,bd=1e9;const ax=a.x+a.w/2,ay=a.y+a.h/2;for(const q of L){if(q===a)continue;const x=q.x+q.w/2-ax,y=q.y+q.h/2-ay,v=x*dx+y*dy,s=Math.abs(x*dy)+Math.abs(y*dx);if(v<=4||s>v*2.2+14)continue;const d=v+s*1.8;if(d<bd){bd=d;b=q}}return b}
function stepMenu(){if(typeof EIN!=='undefined'){if(EIN.schritt()||EIN.stepErst())return;if(typeof MITTE_SRV!=='undefined'&&MITTE_SRV.offen)return MITTE_SRV.schritt();if(mouse.click&&EIN.wartet()&&!mouseFrei())EIN.ab()}if(neuNah())return MENEU.schritt();const L=menuPunkte(),S=L.some(q=>q.k==='weiter');if(S&&!mfS&&(!mFok||mFok==='spiel'))mFok='weiter';mfS=S;let a=L.find(q=>q.k===mFok);if(!a){mFok=S?'weiter':'spiel';a=L.find(q=>q.k===mFok)}
 for(const[K,x,y]of[[['KeyW','ArrowUp'],0,-1],[['KeyS','ArrowDown'],0,1],[['KeyA','ArrowLeft'],-1,0],[['KeyD','ArrowRight'],1,0]])if(anyP(K)){const b=richtung(L,a,x,y);if(b){mFok=b.k;a=b;sfx('tick')}}
 const tq=L.find(q=>inR(q.x,q.y,q.w,q.h))||L.find(q=>inR(q.x-2,q.y-2,q.w+4,q.h+4));   // genau getroffen geht vor, der Rand von 2 zaehlt nur daneben
 if(tq){const q=tq;if(mouse.moved&&mFok!==q.k){mFok=q.k;sfx('tick')}if(mouse.click){mFok=q.k;return menuLos(q.k)}}
 if(MDREH.tipp()&&menuModus()!=='srv')return heldWahl();   // auch der Held selbst laesst sich antippen. SURVIVAL: dahinter laeuft nur noch der Film, ein Tipp startet nichts (Wunsch des Nutzers 31.12.2026)
 if(anyP(['Enter','Space','KeyF','Comma']))menuLos(mFok)}
// Liegt der Klick neben allen Knoepfen? (Tipp ins Bild)
const mouseFrei=()=>!menuPunkte().some(q=>inR(q.x-2,q.y-2,q.w+4,q.h+4));
// ---------------------------------------------------------- 2D-BILDER DES STARTBILDS. Wellen: der Held auf dem Boden der Welt, dahinter ihr Boss. Duell: beide Kaempfer vor der Duell-Kulisse
// fn malt in einer leeren Spielwelt w, damit Gegner und bewegte Teile ihre Farben finden
function mitWelt(w,fn){const W0=Wv;ctx.save();try{Wv={P:[],M:[],proj:[],world:w,wave:5,tw:[],al:[],ps:[],cr:[],phase:'fight',frame:tick,pt:0};fn()}catch(e){}finally{Wv=W0;ctx.restore()}}
const mMon=(t,x,y,f,k,al=1)=>{ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.scale(k,k);drawMon({t,x:0,y:0,f,at:tick+x|0,act:'walk',hp:1,maxhp:1,vx:0,vy:0,hv:0,id:1});ctx.restore()};
const MOBS=[['sirene','hai'],['schamane','golem'],['eisschuetze','yeti'],['hexe','werwolf']];
function mHeld(ci,x,gy,h,f=1,al=1){const C=CHARS[ci],g=menuGeste(ci);drawFighter(ctx,C,x,gy,f,poseOf({act:'idle',at:tick+ci*17,ground:true,ci,...g}),passK(ci,h,2.4),{shadow:true,gy,alpha:al})}
function szeneWellen(w){ctx.drawImage(ARNS[w],-90,0);mitWelt(w,()=>arenaFX());
 const g=ctx.createRadialGradient(W/2,170,10,W/2,170,150);g.addColorStop(0,`rgba(${TMAT[w].gl},.3)`);g.addColorStop(1,`rgba(${TMAT[w].gl},0)`);ctx.fillStyle=g;ctx.fillRect(W/2-150,20,300,H-20);
 mitWelt(w,()=>mMon(WORLDS[w].boss[0],W/2+26,152,-1,.82,.96));mitWelt(w,()=>mMon(MOBS[w][0],W/2-62,176,1,.95));mitWelt(w,()=>mMon(MOBS[w][1],W/2+70,184,-1,.95));
 ell(ctx,W/2,213,46,8,'rgba(0,0,0,.45)');mHeld(ZULETZT.da().h,W/2-4,214,88)}
function szeneDuell(w){drawDuelBG(w,null);const A=ZULETZT.da(),b=ZULETZT.gegner(),gy=212,x=46+Math.min(22,OX*.3);
 for(const[ci,s]of[[A.h,-1],[b,1]]){ell(ctx,W/2+s*x,gy,36,6,'rgba(0,0,0,.45)');mHeld(ci,W/2+s*x,gy,82,-s)}}
// 3D laedt noch: das Foto der gewaehlten Karte, ohne Figur
function szeneLaedt(w){const A=ZULETZT.da();if(scene==='menu'&&A.m==='srv'&&KACHEL.srvBild()){const b=KACHEL.srvBild(),f=Math.max(CW/b.naturalWidth,H/b.naturalHeight)*1.04,bw=b.naturalWidth*f,bh=b.naturalHeight*f;ctx.imageSmoothingEnabled=true;ctx.drawImage(b,W/2-bw/2,H/2-bh/2,bw,bh);if(!B3D.da&&!(typeof EIN!=='undefined'&&EIN.erst()))txt('LAEDT'+'.'.repeat((tick/20|0)%4),W/2-20,150,8,'#d8e8ee');return}   // SURVIVAL: das Bild der Kachel fuellt den Schirm, bis der Film steht
 if(scene!=='select'&&A.m==='srv'&&typeof SURV!=='undefined'){if(!KFOTO.mal(SURV.karte(A.sw),-OX,0,CW,H,1.12)){ctx.fillStyle='#0a1722';ctx.fillRect(-OX,0,CW,H)}ctx.fillStyle='rgba(2,8,16,.42)';ctx.fillRect(-OX,0,CW,H);if(!B3D.da)txt('LAEDT'+'.'.repeat((tick/20|0)%4),W/2-20,150,8,'#d8e8ee');return}
 if(!KFOTO.mal(K3D.karte(w,AMODES[scene==='select'&&sel?sel.am:ZULETZT.da().a].k==='ffa'),-OX,0,CW,H,1.12)){ctx.fillStyle='#0a1722';ctx.fillRect(-OX,0,CW,H)}ctx.fillStyle='rgba(2,8,16,.5)';ctx.fillRect(-OX,0,CW,H);txt('LAEDT'+'.'.repeat((tick/20|0)%4),W/2-20,150,8,'#d8e8ee')}
// 3 gegen 3 in der 2D-Ansicht: der Boden der Welt und beide Teams
function szeneFlach(w){ctx.drawImage(ARNS[w],-90,0);mitWelt(w,()=>arenaFX());const h=ZULETZT.da().h;[[-58,182,1],[58,182,-1]].forEach(([x,y,f],i)=>{ell(ctx,W/2+x,y,20,5,TCOL[i]);mHeld(HWAHL.grund()[(HWAHL.grund().indexOf(h)+3+i*4)%HWAHL.grund().length],W/2+x,y,56,f,.9)});ell(ctx,W/2,213,46,8,TCOL[0]);mHeld(h,W/2,214,88)}
function menuSzene(w){const m=menuModus();if(m==='solo')szeneWellen(w);else if(m==='duell')szeneDuell(w);else if(dreiWartet())szeneLaedt(w);else szeneFlach(w)}

// ---------------------------------------------------------- KACHELN: jede zeigt ihren Modus in seinem Look, einmal gemalt und gemerkt. Kommen die 3D-Helden dazu, wird neu gemalt
const KACHEL=(()=>{
 const M=new Map(),TON={solo:['#0b3a52','#1f9fc0'],bots:['#3a1f6a','#8a5ad8'],duell:['#4a1c14','#c85a2a'],online:['#12483a','#2fae7a'],srv:['#3a0c16','#b8402a']},HE=[[7,18,52,36,1],[0,42,56,44,1],[2,134,53,42,-1],[8,109,56,40,-1]];
 const flach=(ci,x,y,h,f,act='idle')=>drawFighter(ctx,CHARS[ci],x,y,f,poseOf({act,at:act==='walk'?9:ci*7,ground:true,ci,vx:1,f:1}),h/(54*CHARS[ci].scale),{shadow:true,gy:y,alpha:1});
 const foto=()=>HE.every(([c])=>B3D.fertig(c,'ganz')),karte=w=>KFOTO.da(K3D.karte(w,false)),drei=()=>K3D.webgl()&&ZULETZT.drei();
 // SURVIVAL (Atlantis): ein Bild aus der lebenden Szene (menue_srv.js, Film 4, Schritt 112, eigene Kamera, 900 x 348): der Kraken bruellt, davor das Team. Solange es laedt und in den anderen Welten das gemalte Tor
 const SF=[];const SFN={0:'srv_kachel',1:'srv_kachel_magma',3:'srv_kachel_totenwald'},srvBild=w=>{w=w??ZULETZT.da().sw;if(!SFN[w]||typeof Image==='undefined')return null;let b=SF[w];if(!b){b=SF[w]=new Image();b.src='karten/'+SFN[w]+'.webp'}return b.complete&&b.naturalWidth?b:null};
 function mal(k,w,h){const[a,b]=TON[k],g=ctx.createLinearGradient(0,0,w*.5,h),A=ZULETZT.da(),wd=menuWelt();g.addColorStop(0,b);g.addColorStop(1,a);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const sm=w<100,gy=h*.66,hz=Math.min(38,h*.7);   // sm: kleine Kachel (WELLEN, DUELL)
  if(k==='solo'){ctx.save();ctx.globalAlpha=.8;ctx.drawImage(ARNS[wd],sm?190:130,40,sm?200:400,150,0,0,w,h);ctx.restore();if(sm){mitWelt(wd,()=>mMon(WORLDS[wd].boss[0],w*.7,gy,-1,.34*hz/38));flach(A.h,w*.28,gy+2,hz,1,'walk')}else{mitWelt(wd,()=>mMon(WORLDS[wd].boss[0],114,52,-1,.42));flach(A.h,46,53,44,1,'walk')}}
  if(k==='bots'){const d=drei();if(d&&karte(wd))KFOTO.mal(K3D.karte(wd,false),0,0,w,h,1.2);else if(!d){ctx.globalAlpha=.8;ctx.drawImage(ARNS[wd],130,40,400,150,0,0,w,h);ctx.globalAlpha=1}
   ctx.save();ctx.globalAlpha*=.5;poly(ctx,[{x:0,y:0},{x:84,y:0},{x:64,y:h},{x:0,y:h}],TCOL[0]);poly(ctx,[{x:86,y:0},{x:w,y:0},{x:w,y:h},{x:66,y:h}],TCOL[1]);ctx.restore();
   const g=h>60?Math.min(1.4,h/56*.6):1;ctx.save();if(h>60){ctx.translate(w/2,h*.72);ctx.scale(g,g);ctx.translate(-75,-54)}   // grosse Kachel: Helden groesser und tiefer, ueber der Schrift
   if(!d)for(const[ci,x,y,z,f]of HE)flach(ci,x,y,z,f);else if(foto())for(const[ci,x,y,z,f]of HE)B3D.roh(ci,'ganz',x,y,z,f);SPIELART.bild(AMODES[A.a].k,76,24,11);ctx.restore()}
  if(k==='srv'&&srvBild()){const b=srvBild(),f=Math.min(b.naturalWidth/w,b.naturalHeight/h),bw=w*f,bh=h*f;ctx.imageSmoothingEnabled=true;ctx.drawImage(b,(b.naturalWidth-bw)/2,0,bw,bh,0,0,w,h)}
  else if(k==='srv'){const d=drei()&&typeof SURV!=='undefined',mp=d?SURV.karte(A.sw):-1,gk=h>60?Math.min(1.5,h/60*.75):1;if(d&&KFOTO.da(mp)){ctx.globalAlpha=.7;KFOTO.mal(mp,0,0,w,h,1.25);ctx.globalAlpha=1}   // SURVIVAL: Tor mit Gitter, davor Knochenriese und Skelette, in der Mitte der eigene Held
   const R=ctx.createRadialGradient(w/2,h*.4,4,w/2,h*.4,w*.8);R.addColorStop(0,'rgba(255,90,40,.28)');R.addColorStop(1,'rgba(30,0,8,.55)');ctx.fillStyle=R;ctx.fillRect(0,0,w,h);
   const tw=Math.min(w*.5,44),th=Math.min(h*.55,46),tx=w/2-tw/2,ty=h*.1;ctx.fillStyle='#120608';ctx.beginPath();ctx.moveTo(tx,ty+th);ctx.lineTo(tx,ty+tw/2);ctx.arc(w/2,ty+tw/2,tw/2,Math.PI,0);ctx.lineTo(tx+tw,ty+th);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a4a40';ctx.lineWidth=2.5;ctx.stroke();
   ctx.strokeStyle='rgba(150,120,90,.75)';ctx.lineWidth=1.2;for(let i=1;i<5;i++){const x=tx+tw*i/5;ctx.beginPath();ctx.moveTo(x,ty+4);ctx.lineTo(x,ty+th);ctx.stroke()}ctx.fillStyle='rgba(255,140,60,.7)';for(const s of[-1,1]){circ(ctx,w/2+s*(tw/2+5),ty+th*.45,2.2,'#ffb050')}
   const gy=h*.9,kn=(kd,x,f,z,at)=>{const K=ALLY[kd];drawFighter(ctx,K.C,x,gy,f,poseOf({act:'walk',at,ground:true}),z,{shadow:true,gy})};
   kn('skel',w*.17,1,.62*gk,3);kn('giant',w*.83,-1,.62*gk,9);if(w>100)kn('knight',w*.3,1,.6*gk,6);
   if(d&&B3D.fertig(A.h,'ganz'))B3D.roh(A.h,'ganz',w/2,gy,Math.min(h*.6,48*gk),1);else flach(A.h,w/2,gy,Math.min(h*.55,44*gk),1)}
  if(k==='duell'){ctx.save();ctx.globalAlpha=.8;const v=DVOR[wd];if(v)ctx.drawImage(v,0,-12,w,w*60/110);ctx.restore();for(let i=0;i<9;i++){const a=i/9*6.283;poly(ctx,[{x:w/2,y:26},{x:w/2+Math.cos(a)*90,y:26+Math.sin(a)*90},{x:w/2+Math.cos(a+.3)*90,y:26+Math.sin(a+.3)*90}],'rgba(255,255,255,.07)')}if(sm){flach(A.h,w*.3,gy+2,hz,1);flach(ZULETZT.gegner(),w*.72,gy+2,hz,-1)}else{flach(A.h,42,53,45,1);flach(ZULETZT.gegner(),108,53,45,-1)}}
  if(k==='online'){ctx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(120,24,20+i*18,0,7);ctx.arc(120,24,12+i*18,0,7,true);ctx.fill()}symbol('party',122,17,'#e0fff0',1.7)}}
 const skz=()=>typeof SKINS!=='undefined'?SKINS.n():0;   // steigt mit jedem Skinwechsel: die Kachel zeigt dann das neue Bild
 const stand=k=>k==='online'?'':k==='srv'?srvBild()?'foto'+ZULETZT.da().sw:[ZULETZT.da().sw,ZULETZT.da().h,drei(),drei()&&typeof SURV!=='undefined'&&!!KFOTO.da(SURV.karte(ZULETZT.da().sw)),drei()&&B3D.fertig(ZULETZT.da().h,'ganz'),skz()].join():k==='bots'?[menuWelt(),ZULETZT.da().a,drei(),drei()&&!!karte(menuWelt()),drei()&&foto(),skz()].join():[menuWelt(),ZULETZT.da().h,k==='duell'?ZULETZT.gegner()+(DVOR[menuWelt()]?'b':''):''].join();
 // Vor allem anderen im Bild rufen: malt hoechstens eine Kachel in die Ecke des leeren Canvas, merkt sie sich und wischt die Ecke wieder frei
 function vor(L){if(!DVOR[menuWelt()]&&M.size>3){duellVorschau(menuWelt());ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.restore();return}
  if(dreiD()){for(const[c]of HE)B3D.foto(c,'ganz');B3D.foto(ZULETZT.da().h,'ganz')}
  for(const q of L){if(!q.n)continue;const{k,w,h}=q,key=w+'x'+h+'/'+cv.height+':'+stand(k),e=M.get(k);if(e&&e.key===key)continue;
   const s=cv.height/H,C=e&&e.C||document.createElement('canvas');C.width=Math.ceil(w*s);C.height=Math.ceil(h*s);ctx.save();ctx.beginPath();ctx.rect(-OX,0,w,h);ctx.clip();ctx.translate(-OX,0);try{mal(k,w,h)}catch(f){}ctx.restore();C.getContext('2d').drawImage(cv,0,0,C.width,C.height,0,0,C.width,C.height);ctx.clearRect(-OX,0,w,h);M.set(k,{C,key});return}}
 // Aeussere Form und Schrift kommen jedes Bild frisch, das Bild selbst aus dem Zwischenspeicher. ja = dieser Modus ist gewaehlt, die anderen treten zurueck
 const mal1=(q,an,ja)=>{const{k,w,h,n,d}=q,e=M.get(k),x=q.x+(ja&&w>100?6:0);
  const dy=an?-1:0;ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,q.y-1.5+dy,w+3,h+4.5,7);ctx.fill();ctx.fillStyle=ja?'#a8761c':'#12222e';ST.rund(x,q.y+2.5+dy,w,h,6);ctx.fill();const y=q.y;
  ctx.save();ST.rund(x,y+dy,w,h,6);ctx.clip();if(e)ctx.drawImage(e.C,x,y+dy,w,h);if(q.aus){ctx.fillStyle='rgba(30,34,40,.72)';ctx.fillRect(x,y+dy,w,h)}if(!ja&&!an&&k!=='online'){ctx.fillStyle='rgba(4,10,20,.42)';ctx.fillRect(x,y+dy,w,h)}const u=ctx.createLinearGradient(0,y+dy+h*.4,0,y+dy+h);u.addColorStop(0,'rgba(4,6,14,0)');u.addColorStop(1,'rgba(4,6,14,.86)');ctx.fillStyle=u;ctx.fillRect(x,y+dy,w,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y+dy,w,1.4);ctx.restore();
  if(ja)ST.rahmen(x,y+dy,w,h,6,'#ffe48a');else if(an)ST.rahmen(x,y+dy,w,h,6,'#9fe8ff');const gr=Math.min(h>100&&w>100?15:w<100?(h<40?9:h>100?11:10):h>50?12:8,(w-12)/n.length);   // langer Name in schmaler Kachel: kleiner, damit er hineinpasst
  ST.gross(n,x+7,y+dy+h-gr-(h>38?12:11),gr,ja?'#fff2c0':'#ffffff','left');if(d)ANZ.zeile(d,x+7,y+dy+h-9.5,w-14,ja?'#ffe9a0':'#cfe0e8','left',6);
  if(ja){poly(ctx,[{x:x+w-15,y:y+dy+6},{x:x+w-7,y:y+dy+11},{x:x+w-15,y:y+dy+16}],'#ffe48a')}};
 return{vor,mal:mal1,srvBild}})();

// Zeile mit einer Einstellung: oben klein, was es ist, darunter der Wert. Antippen schaltet weiter
function menuZeile(q,an){const{x,y,w,h,e}=q,[k,l,v,c,fenster]=e;ST.tafel(x,y,w,h,{c:an?'#ffe48a':'#3f7088',bg:an?'rgba(26,52,70,.94)':'rgba(5,15,25,.84)',r:6});const n=h<30?2:0;if(k==='mit'&&SBOT.malZeile(n?{...q,y:y-n,h:h+2*n}:q))return;ANZ.zeile(l,x+8,y+6-n,w-26,'#8fb0c0','left',6);ANZ.zeile(v,x+8,y+17-n*1.5,w-28,c,'left');
 const u=x+w-12,m=y+h/2;ctx.fillStyle=an?'#ffe48a':'#8fb4c4';if(fenster){for(const i of[-5,0,5]){ctx.beginPath();ctx.arc(u,m+i,1.5,0,7);ctx.fill()}}else poly(ctx,[{x:u-3,y:m-5},{x:u+4,y:m},{x:u-3,y:m+5}],ctx.fillStyle)}
// Startbildschirm: den Helden mit Maus oder Finger drehen. Laeuft nach, dreht sich nach einer Weile sanft zurueck
const MDREH=(()=>{const D={w:0,z:0,v:0,an:null,t:-999,lt:performance.now()};   // z Ziel, w gezeigte Drehung (klebt am Finger, laeuft nach dem Loslassen weich nach)
 // SURVIVAL: die ganze freie Szene zwischen den Knoepfen dreht die Kamera und nimmt den Tipp zum Reinspringen, sonst nur der Held in der Mitte
 const weit=()=>menuModus()==='srv'&&typeof EIN!=='undefined',feld=(p,b)=>weit()?p.x>(EIN.erst()?-OX:MLX()+MKB+8)&&p.x<(EIN.erst()?W+OX:MRX()-8):Math.abs(p.x-W/2)<b;
 const drin=p=>scene==='menu'&&!SPIELART.an()&&!(typeof MITTE_SRV!=='undefined'&&MITTE_SRV.offen)&&feld(p,64)&&p.y>32&&p.y<(weit()?SDOCK.Y-4:236);   // SURVIVAL: unten beginnt die Leiste mit Welten und Held. Liegt MODUS WAEHLEN darueber, gehoert der Finger der Karte, nicht dem Helden dahinter
 cv.addEventListener('pointerdown',e=>{const p=cpos(e);D.tap=0;if(drin(p)){D.an={x:p.x,y:p.y,id:e.pointerId,weg:0};D.v=0}});
 cv.addEventListener('pointermove',e=>{if(!D.an||e.pointerId!==D.an.id)return;const p=cpos(e),d=p.x-D.an.x;D.an.x=p.x;D.an.weg+=Math.abs(d);if(D.an.weg<6)return;D.z+=d*.03;D.v=d*.03;D.t=tick});
 const los=e=>{if(D.an&&e.pointerId===D.an.id){const p=cpos(e);if(e.type==='pointerup'&&D.an.weg<6&&scene==='menu'&&feld(p,52)&&p.y>(weit()?32:62)&&p.y<234)D.tap=tick+1;D.an=null}};   // Tipp auf den Helden (ohne Ziehen) oeffnet die Heldenwahl erst beim Loslassen
 D.tipp=()=>{const t=D.tap;D.tap=0;return!!t&&tick-t<4};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los);
 D.je=()=>{const n=performance.now(),f=Math.min(4,(n-D.lt)/16.67);D.lt=n;if(D.an){D.w=D.z;return D.w}if(!D.an){D.z+=D.v*f;D.v*=Math.pow(.9,f);if(tick-D.t>120){const z=Math.atan2(Math.sin(D.z),Math.cos(D.z));D.w+=z-D.z;D.z=z*Math.pow(.95,f)}}D.w+=(D.z-D.w)*(1-Math.pow(.62,f));return D.w};
 return D})();
function drawMenu(){const w=menuWelt(),Z=ZULETZT.da(),L=menuPunkte(),mo=menuModus(),u=ease(clamp((mTF()-mT)/12,0,1));if(tick-mTick>20||tick<mTick)mT=tick;mTick=tick;KACHEL.vor(L);
 // SURVIVAL: statt des Helden auf der Buehne laeuft dahinter die lebende Szene (menue_srv.js). Der Finger dreht dort die Kamera um den Helden
 const dreh=MDREH.je(),sz=mo==='srv'&&typeof MENUE_SRV!=='undefined'&&!MENUE_SRV.tot&&MENUE_SRV.hat(Z.sw)?MENUE_SRV:null;if(sz)sz.welt(Z.sw);
 // Hinter der Szene steht schon versteckt der Thronsaal von 3 GEGEN 3 bereit: beim Wechsel ist er sofort da
 const drei=dreiD()&&B3D.zeige({welt:sz?(Z.w<0?zufallWelt():Z.w):w,szene:sz,dreh,helden:[{id:'ich',ci:Z.h,a:B3D.blick(Z.h)+dreh,sofort:true,...(typeof BWL!=='undefined'&&BWL&&BWL.gesten(Z.h)?{}:menuGeste(Z.h))}],kam:{d:Math.max(268,4.15*B3D.hoch('ich')),hh:33,pitch:.035,sx:240,sy:172}});
 if(!drei||B3D.da<1){ctx.save();if(drei)ctx.globalAlpha=1-B3D.da;MSZ(w,!drei);ctx.restore()}
 if(typeof MITTE_SRV!=='undefined'&&MITTE_SRV.offen&&mo==='srv'){MITTE_SRV.mal(!!sz&&drei&&B3D.da>=1);return meldung(120,true)}
 if(typeof EIN!=='undefined'&&EIN.malErst())return meldung(120,true);   // allererster Start: nur Film, Held und MENUE
 {const q=(mTF()-mMT)/10;if(q>=0&&q<1){ctx.fillStyle=`rgba(3,7,14,${.9*(1-q)*(1-q)})`;ctx.fillRect(-OX,0,CW,H)}}   // Moduswechsel: kurz dunkel, dann steht das neue Bild
 if(neuAn()){MENEU.mal(L);return meldung(120,true)}   // SURVIVAL: weite Ansicht und Ansicht am Feuer (menue_neu.js)
 const b=CW*.42;ST.schleier('l',b,sz?.62:.8);ST.schleier('r',b,sz?.56:.72);ST.schleier('u',mo==='srv'?104:70,mo==='srv'?.82:.7);ST.schleier('o',46,.5);
 // Logo klein oben links
 drawLogo(5,MLX()-3,MKB+Math.min(34,OX*.4+18));
 const p=k=>L.find(q=>q.k===k),an=k=>mFok===k;ctx.save();ctx.translate(-(1-u)*26,0);for(const q of L)if(q.n){ctx.globalAlpha=mo==='srv'&&q.k!==mo&&!an(q.k)?.8:1;KACHEL.mal(q,an(q.k),q.k===mo)}ctx.restore();   // SURVIVAL: das Bild ist die Hauptsache, die anderen Kacheln treten zurueck
 ctx.save();ctx.translate((1-u)*26,0);
 const r=MRX(),s=p('spiel'),A=POKALE.aufgabe(),f=POKALE.fertig(),tg=[8,7,6].find(g=>wrap(A.t,Math.floor((MKB-14)/g)).length<3)||6,tw=wrap(A.t,Math.floor((MKB-14)/tg)).slice(0,2),eng4=L.filter(q=>q.e).length>3&&!!p('mitte');
 ST.tafel(r,36,MKB,eng4?43:46,{c:f?'#3a8a58':'#8a6a2a'});txt(f?'GESCHAFFT':'HEUTE',r+8,43,8,f?'#7dff9a':'#ffd040');if(!f)txt('+15',r+MKB-21,43,8,'#ffd040','right');POKALE.pokal(r+MKB-13,47,f?'#7dff9a':'#ffd040',.95);tw.forEach((t,i)=>txt(t,r+8,57+i*11,tg,'#e2eef4'));
 for(const q of L)if(q.e)menuZeile(q,an(q.k));
 const q=p('weiter');if(q){ST.knopf(q.x,q.y,q.w,q.h,'WEITERSPIELEN',{art:'gruen',klein:'WELLE '+q.S.wave+' - '+CHARS[q.S.ci].short,hi:an('weiter')})}
 // Der grosse Knopf atmet leicht
 const z=1+.012*Math.sin(mTF()*.08)+(an('spiel')?.02:0);ctx.save();ctx.translate(s.x+s.w/2,s.y+s.h/2);ctx.scale(z,z);ctx.translate(-s.w/2,-s.h/2);ST.form(0,0,s.w,s.h,{art:'gold',r:9,lippe:6});if(an('spiel'))ST.rahmen(0,0,s.w,s.h,9);
 const gl=(mTF()%210)/34;if(gl<1){ctx.save();ST.rund(0,0,s.w,s.h-6,9);ctx.clip();ctx.fillStyle='rgba(255,255,255,.35)';const X=-40+gl*(s.w+60);poly(ctx,[{x:X,y:0},{x:X+16,y:0},{x:X-6,y:s.h},{x:X-22,y:s.h}],'rgba(255,255,255,.35)');ctx.restore()}
 {const v=s.h<54?3.5:0;txt(q?'NEU STARTEN':'SPIELEN',s.w/2,(q?14:11)-v,q?12:16,'#2a1400','center','rgba(255,246,200,.8)');ANZ.zeile(ZULETZT.name(),s.w/2,31-v*1.5,s.w-14,'#5a2c00','center');txt(ZULETZT.klein(),s.w/2,41-v*1.7,6,'#6a3a08','center',null)}ctx.restore();
 {const m=p('mitte');if(m)MITTE_SRV.knopf(m,an('mitte'))}
 ctx.restore();
 const C=CHARS[Z.h];if(mo==='duell'){const x=46+Math.min(22,OX*.3),g=CHARS[ZULETZT.gegner()];ST.gross('VS',W/2,150,16,GOLDF);ANZ.zeile(C.short,W/2-x,222,76,PCOL[0]);ANZ.zeile(g.short,W/2+x,222,76,PCOL[1])}else if(mo!=='srv')ST.gross(C.short,W/2,217,16,'#fff6d8');
 if(mo==='srv')SDOCK.mal(L,an);else{const h=p('held');ST.knopf(h.x,h.y,h.w,h.h,Z.m==='local'?'HELDEN WAEHLEN':'HELD WECHSELN',{hi:an('held'),g:8})}
 {const e=p('name'),n=NAME.ich(),x=W/2-n.length*4-6;ST.tafel(e.x,e.y,e.w,e.h,{bg:'rgba(5,13,23,.72)',c:an('name')?'#ffe48a':'#2d5266',r:8});txt(n,x,e.y+6,8,'#fff2c0');const u=x+n.length*8+6,v=e.y+12;Lp(ctx,{x:u,y:v},{x:u+5,y:v-5},2.2,'#8fb4c4');circ(ctx,u-.6,v+.6,.9,'#fff2c0')}   // eigener Username mit Stift: antippen aendert ihn
 for(const k of['mus','voll','tasten']){const e=p(k);if(!e)continue;ST.knopf(e.x,e.y,e.w,e.h,'',{sym:{mus:'note',voll:'voll',tasten:'tasten'}[k],hi:an(k),art:k==='mus'&&!MUS.on?'aus':'norm'});if(k==='mus'&&!MUS.on)Lp(ctx,{x:e.x+5,y:e.y+16},{x:e.x+19,y:e.y+4},1.8,'#ff6060')}
 meldung(120,true)}
let mT=-99,mTick=-9;
const mTF=()=>tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1);   // Zeit mit Bruchteil: Ein- und Ueberblenden im Menue laufen bei 120 Hz weich statt in ganzen Spielschritten
// Sparen am Handy (oder wenn hd.js schon Ruckeln gemessen hat): das 2D-Startbild wird nur jedes zweite Bild neu gemalt, dazwischen kommt die Kopie
const MSZ=(()=>{let C=null,key='',t=-9;return(w,ganz)=>{const spar=TOUCH.on||HD.qs<1,k=[w,menuModus(),ZULETZT.da().h,ZULETZT.gegner(),cv.width,cv.height,OX].join();
 if(spar&&ganz&&C&&key===k&&tick===t+1&&(tick&1)){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(C,0,0);ctx.restore();return}
 blende(w,menuSzene);if(!spar||!ganz)return;C=C||document.createElement('canvas');if(C.width!==cv.width||C.height!==cv.height){C.width=cv.width;C.height=cv.height}const g=C.getContext('2d');g.clearRect(0,0,C.width,C.height);g.drawImage(cv,0,0);key=k;t=tick}})();
// Der Held steht nicht nur da: alle paar Sekunden zeigt er seine Waffe
function menuGeste(ci){const t=(tick+ci*40)%560;if(t<330)return{};const k=(tick+ci*40)%1120<560?'light':'special',m=getMove(ci,k),n=m.s+m.a+m.r;return t-330<n?{act:k==='special'&&ci===0?'light':k,at:t-330,mv:Object.assign(k==='special'&&ci===0?getMove(ci,'light'):m,{kind:'light'})}:{}}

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
function drawOnline(){saalGrund(.5);titel('ONLINE-PARTY');txt('MODUS: '+{solo:'WELLEN',bots:'3 GEGEN 3',duell:'DUELL',srv:'SURVIVAL'}[menuModus()],W/2,28,8,'#9fe8ff','center');
 [['RAUM ERSTELLEN','haus','Du bekommst einen Code','und teilst ihn.'],['RAUM BEITRETEN','schluessel','Du hast einen Code?','Hier eintippen.']].forEach(([n,k,a,b],i)=>{const x=OKX[i],s=oi===i;
  tafel(x,OKY,OKW,OKH,{c:s?GOLDF:'#2a4a5a',bg:s?'rgba(34,26,10,.86)':'rgba(4,12,22,.82)'});ctx.save();ctx.beginPath();ctx.rect(x+2,OKY+2,OKW-4,OKH-4);ctx.clip();
  const gy=OKY+78;ell(ctx,x+OKW/2,gy+1,84,7,'rgba(0,0,0,.4)');if(i===0){figur(4,x+OKW/2,gy,1,62)}else{figur(10,x+OKW/2-44,gy,1,56,{p:s?laufPose(10):null});figur(2,x+OKW/2+10,gy,1,62,{p:s?laufPose(2,9):null,v:30})}ctx.restore();
  symbol(k,x+OKW-20,OKY+20,s?'#fff2c0':'#8fb4c4',1.25);txt(n,x+OKW/2,OKY+88,8,s?'#fff2c0':'#ffffff','center');txt(a,x+OKW/2,OKY+104,8,'#a8c4d0','center');txt(b,x+OKW/2,OKY+116,8,'#a8c4d0','center')});
 tafel(W/2-222,180,444,58);
 [['1','Einer erstellt den Raum.'],['2','Alle anderen geben den Code ein.'],['3','Keine Verbindung? VPN ausschalten.']].forEach(([n,t],i)=>{const y=188+i*16;circ(ctx,W/2-206,y+4,6.5,'#b08a3a');txt(n,W/2-205.5,y,8,'#140c02','center',null);txt(t,W/2-190,y,8,i===2?'#ffc0a0':'#d8e8ee')});
 btn(6,246,90,20,'ZURUECK',oi===2);txt(ZULETZT.da().m==='srv'?'SURVIVAL: bis zu '+srvMax()+' Spieler, Handy und PC.':'Bis zu 6 Spieler, Handy und PC.',W/2+50,252,8,'#8aa4b0','center');meldung(160,true)}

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
function duellVorschau(i=DVOR.indexOf(null)){if(i<0||DVOR[i])return;ctx.save();drawDuelBG(i,null);ctx.restore();const c=document.createElement('canvas');c.width=110*HDL;c.height=60*HDL;const s=cv.height/H;c.getContext('2d').drawImage(cv,(OX+10)*s,24*s,460*s,232*s,0,0,c.width,c.height);DVOR[i]=c}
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
