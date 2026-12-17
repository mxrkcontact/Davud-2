// Fallen Thrones - Duell-Kulissen der vier Welten (gehoert dem Chat WELTEN)
// =====================================================================================
// Seitenansicht, Breite x -90..570, Bodenlinie GROUND (236). Reihenfolge je Bild:
//  ferne Ebene (DFERN) - ferne Bewegung - die zwei Titanen - nahe Ebene (DNAH, erst ab y DNY) - nahe Bewegung
// wd = 0 Atlantis, 1 Aschenreich, 2 Eiskrone, 3 Totenwald; beasts = Titanen fuer renderBeasts oder null (Menue)
// Der gefallene Thron steht fern in der Bildmitte, dort bleibt zwischen den Titanen Platz. Motive (Saeule, Amboss, Baum ...): welten.js
const DNY=120,DTHX=240,DTON=['rgba(10,60,90,.42)','rgba(70,20,10,.46)','rgba(64,108,156,.42)','rgba(12,38,28,.5)'];
// Boden in Fluchtsicht: Linien laufen auf (240, 40) zu
const flucht=(g,y0,y1,st,c,w)=>{for(let x=-90-st*4;x<570+st*4;x+=st)KU.li(g,[[x,y0],[240+(x-240)*(y1-40)/(y0-40),y1]],c,w)};
const DFERN=[
 // ---------------------------------------------------------- ATLANTIS: der Thron unter der zersprungenen Kuppel
 g=>{const r=KU.rng(13),{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,0,0,GROUND,['#021629','#05385a','#0a6880','#0f7488']);g.fillRect(-90,0,660,H);KU.gl(g,250,-10,300,'180,245,255',.5,170);
  for(let i=0;i<26;i++){const x=r()*700-110,h=34+r()*70,w=12+r()*18,c=i%2?'#0b4a66':'#09415c';g.fillStyle=c;g.fillRect(x,196-h,w,h);if(r()<.5){g.beginPath();g.arc(x+w/2,196-h,w/2,Math.PI,0);g.fill();li(g,[[x+w/2,196-h-w/2],[x+w/2,196-h-w/2-9]],c,1.4)}else pg(g,[[x-2,196-h],[x+w/2,196-h-24],[x+w+2,196-h]],c);g.fillStyle='rgba(255,214,120,.45)';for(let j=0;j<5;j++)g.fillRect(x+2+r()*(w-5),192-r()*(h-8),1.4,2.4)}
  // Kuppel, rechts oben offen
  g.save();g.beginPath();[[-90,210],[-90,0],[268,0],[262,40],[282,52],[290,40],[304,70],[322,66],[334,92],[352,88],[366,118],[384,114],[398,150],[570,140],[570,210]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();
  const bo=(rx,ry,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(240,204,rx,ry,0,Math.PI,0);g.stroke()};g.fillStyle='rgba(3,38,58,.45)';g.beginPath();g.ellipse(240,204,178,160,0,Math.PI,0);g.fill();
  for(const q of[140,92,40]){bo(q,157,'#12506a',6);bo(q-1,156,'#33809a',1.4)}for(const y of[150,104,66]){const x=178*Math.sqrt(1-((204-y)/160)**2);li(g,[[240-x,y],[240+x,y]],'#12506a',4);li(g,[[240-x,y-1.6],[240+x,y-1.6]],'#33809a',1)}
  bo(178,160,'#082c3e',18);bo(178,160,'#24687f',14);bo(184,166,'#62a8ba',1.6);bo(171,153,'#b08a3a',2);for(let i=0;i<23;i++){const a=Math.PI*(1+i/22);li(g,[[240+Math.cos(a)*171,204+Math.sin(a)*153],[240+Math.cos(a)*185,204+Math.sin(a)*167]],'rgba(6,34,48,.6)',1.2)}g.restore();
  for(const[x,h,w,q]of[[112,74,13,0],[78,128,17,1],[26,96,20,0],[-30,158,24,1],[-74,90,22,0],[352,58,13,0],[392,132,17,1],[440,74,19,0],[486,160,24,1],[546,110,24,0]])saeule(g,x,204,h,w,q,r,['#3f8294','#225869','#113c4c']);
  // Treppe zum Thron
  const D=KU.grat(r,-90,570,10,200,196,206,5);pg(g,[...D,[570,H],[-90,H]],lg(g,0,196,0,240,['#1c5566','#0d3442']));for(let i=0;i<4;i++){const w=96-i*15,y=206-i*5;pg(g,[[240-w,y],[240-w+3,y-5],[240+w-3,y-5],[240+w,y]],i%2?'#2f7083':'#3a8094','#0a2732',.8);li(g,[[240-w+3,y-5],[240+w-3,y-5]],'#8cc4d0',1)}
  KU.gl(g,240,120,80,'190,248,255',.35,110);KU.thron(g,DTHX,188,.66,0);for(const[x,n,c]of[[150,10,'#a8506a'],[322,9,'#a86a44'],[60,11,'#7a4a98'],[420,11,'#a8506a']])coral(g,x,206,n,r()*.3-.15,4,c)},
 // ---------------------------------------------------------- ASCHENREICH: Thron vor dem Vulkan, seitlich die Schmiede
 g=>{const r=KU.rng(29),{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,0,0,210,['#0c0203','#320a06','#822a0a','#b8480f']);g.fillRect(-90,0,660,H);KU.gl(g,240,74,210,'255,130,40',.6,120);
  for(let i=0;i<14;i++)KU.gl(g,r()*660-90,30+r()*60,50+r()*60,'30,10,10',.5,8+r()*9);for(const[a,b,c]of[[-150,120,40],[-40,104,150],[330,108,500],[440,124,640]])pg(g,[[a,206],[(a+c)/2-18,b+16],[(a+c)/2,b],[(a+c)/2+24,b+20],[c,206]],'#300e09');
  pg(g,[[52,208],[126,146],[176,104],[208,74],[222,70],[240,77],[256,71],[270,75],[304,106],[352,148],[428,208]],lg(g,60,0,420,0,['#4a1d15','#33120d','#180705']),'#100303',1.2);li(g,[[126,146],[176,104],[208,74]],'rgba(255,150,80,.35)',1.6);
  for(const p of[[[216,74],[206,96],[190,112],[186,136],[160,158],[152,206]],[[262,74],[274,98],[288,112],[290,138],[318,160],[330,206]],[[240,78],[236,96],[244,112]]]){li(g,p,'rgba(255,80,10,.32)',13);li(g,p,'#f05a12',5);li(g,p,'#ffc860',1.8)}el(g,239,74,20,4.4,'#ffb848');
  // Schmiede links und rechts: Platten, Rohre, Lavafaelle
  KU.paar(g,(g,sd)=>{pg(g,[[-90,212],[-90,40],[48,40],[62,56],[62,212]],lg(g,-90,0,62,0,['#0c0504','#1d0f0c','#2e1a15']),'#080303',1.4);for(let y=72;y<206;y+=33){li(g,[[-90,y],[61,y]],'#0a0403',2);li(g,[[-90,y+1.6],[61,y+1.6]],'rgba(200,100,60,.2)',.9);niet(g,Array.from({length:13},(_,i)=>[-86+i*12,y-5]),'#6a4234')}
   for(const x of[-18,50]){g.fillStyle=lg(g,x-5,0,x+5,0,['#5c3e32','#2a1813']);g.fillRect(x-5,40,10,170);for(const y of[80,130,180])pg(g,[[x-7,y],[x+7,y],[x+7,y+6],[x-7,y+6]],'#6a4838','#0a0403',.8)}
   pg(g,[[8,92],[38,92],[35,104],[11,104]],'#5c3e32','#080404',1.2);g.fillStyle=lg(g,0,100,0,208,['#ffd060','#ff7a1c','#d03808']);g.fillRect(15,102,16,106);KU.gl(g,23,170,60,'255,110,30',.5,80);
   g.fillStyle=lg(g,0,46,0,62,['#70503f','#3e2820','#1c100d']);g.fillRect(-90,46,226,14);g.fillStyle='#0a0403';g.fillRect(-90,60,226,1.6);for(let x=-84;x<130;x+=24)li(g,[[x,58],[x+12,49]],'rgba(10,4,3,.7)',2.4);niet(g,Array.from({length:10},(_,i)=>[-80+i*24,49.5]));pg(g,[[126,42],[138,42],[138,66],[126,66]],'#54382c','#080303',1.2);el(g,98,104,34,34,'rgba(8,3,2,.55)')});
  // Lavasee und Sockel des Throns
  g.fillStyle=lg(g,0,202,0,236,['#ffb040','#e04c10','#7a1c06']);g.fillRect(-90,204,660,40);for(let i=0;i<34;i++){const x=r()*660-90,y=207+r()*22;pg(g,[[x,y],[x+6+r()*16,y-1.4],[x+14+r()*22,y+1],[x+8,y+2.6]],'rgba(44,12,6,.62)')}
  pg(g,[[138,214],[158,202],[186,198],[200,192],[282,192],[296,199],[324,203],[344,214]],lg(g,0,190,0,214,['#3c2a25','#150b09']),'#080303',1.2);KU.thron(g,DTHX,194,.7,1)},
 // ---------------------------------------------------------- EISKRONE: Thron auf dem Gipfel, Riesen im Eis
 g=>{const r=KU.rng(37),{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,0,0,210,['#020717','#0a2048','#2a5688','#7caacb']);g.fillRect(-90,0,660,H);for(let i=0;i<170;i++){g.globalAlpha=.2+r()*.7;const q=.35+r()*.6;el(g,r()*660-90,r()*120,q,q,'#fff')}g.globalAlpha=1;
  for(const[x,w,h]of[[-70,220,96],[60,210,84],[190,200,112],[320,220,90],[440,210,108],[570,220,90]])berg(g,x,206,w,h,r,['#a8c8de','#4c7aa0','#356086']);KU.gl(g,240,200,360,'190,224,244',.5,40);
  for(const[x,w,h]of[[-40,200,74],[106,180,62],[376,200,66],[520,190,78]])berg(g,x,208,w,h,r,['#f0f9ff','#8ab2ce','#5c88ab']);
  pg(g,[...KU.grat(r,-90,570,10,200,196,206,6),[570,H],[-90,H]],lg(g,0,196,0,240,['#eef8ff','#9cc0d6']));pg(g,[[150,210],[176,202],[200,192],[222,187],[262,187],[286,194],[306,203],[332,210]],lg(g,0,186,0,212,['#ffffff','#a8cce0']));
  for(const[x,h,w,a]of[[196,44,14,-.22],[178,26,10,-.3],[292,48,15,.2],[312,28,10,.32],[140,20,9,-.1],[346,22,9,.14],[-40,70,20,-.06],[528,64,19,.08]]){g.save();g.translate(x,206);g.rotate(a);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[w*.34,-h*.62],[w/2,0]],'#78b0d2','#2f5e82',.9);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[-w*.06,0]],'#d8f0fc');g.restore()}
  for(const[x,k,v]of[[18,1.9,0],[464,1.9,1],[-66,1.5,2],[548,1.5,0]]){g.save();g.translate(x,212);g.scale(k,k);eiskrieger(g,v);g.restore()}
  KU.thron(g,DTHX,190,.68,2);for(const[x,y]of DBANNER){li(g,[[x,208],[x,y-8]],'#10243a',5);li(g,[[x,208],[x,y-8]],'#7a6a58',2.8);li(g,[[x-3,y],[x+32,y]],'#10243a',3.6);li(g,[[x-3,y],[x+32,y]],'#8a7862',1.8);pg(g,[[x-3.4,y-7],[x,y-17],[x+3.4,y-7]],'#dff4ff','#14283c',.8);el(g,x,208,12,3.4,'#f6fcff')}},
 // ---------------------------------------------------------- TOTENWALD: Thron vor dem grossen Mond
 g=>{const r=KU.rng(53),{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,0,0,212,['#02050a','#07161c','#16302c','#2c4a3c']);g.fillRect(-90,0,660,H);KU.gl(g,240,112,170,'206,236,200',.6,150);el(g,240,112,48,48,'#dfe9cc');for(const[x,y,q]of[[222,96,9],[256,122,7],[250,88,5],[214,122,5],[262,102,4],[236,134,6]]){el(g,x,y,q,q*.92,'rgba(150,172,140,.5)');el(g,x+1,y+1,q*.8,q*.74,'rgba(206,220,186,.5)')}
  for(const[c,n,d,h0]of[['#1b3430',24,5,66],['#0f211d',18,7,84]])for(let i=0;i<n;i++){const x=-96+i*672/n+r()*18,h=h0+r()*30;if(Math.abs(x-240)<58)continue;pg(g,[[x-d*.8,210],[x-d*.3,210-h],[x+d*.3,210-h],[x+d*.8,210]],c);for(const a of[-.8,0,.75])ast(g,x,210-h,h*.36,a,d*.45,c,r)}KU.gl(g,240,204,380,'130,170,140',.38,30);
  pg(g,[...KU.grat(r,-90,570,9,203,198,208,5),[570,H],[-90,H]],lg(g,0,198,0,236,['#1c2614','#0c1208']));pg(g,[[146,212],[172,202],[204,193],[276,193],[304,201],[336,212]],'#1c2614');for(let i=0;i<150;i++){const x=r()*660-90,y=205+r()*4;li(g,[[x,y],[x+(r()-.5)*5,y-4-r()*7]],i%3?'#27381a':'#40542a',1)}
  for(const[x,h,w,q]of[[-58,150,40,1],[26,146,44,1],[454,150,46,1],[544,140,40,1],[128,92,17,0],[356,96,18,0]]){const a=baum(g,x,212,h,w,r,['#4a3828','#291d14','#100b07'],q);if(a)DAUGEN.push([...a,DAUGEN.length])}
  for(const s of[0,1]){g.save();if(s){g.translate(W,0);g.scale(-1,1)}const p=[[-90,34],[-20,44],[40,52],[96,50],[140,58],[176,55]];li(g,p,'#0a0705',12);li(g,p,'#2c2015',9);li(g,p.map(([x,y])=>[x,y-2.4]),'#4a3826',2.4);for(const[x,a,l]of[[60,2.6,24],[108,.4,26],[150,2.4,22],[170,1.2,24],[10,.3,22]])ast(g,x,52,l,a,4,'#21170f',r);netz(g,70,54,40,.15,1.5);g.restore()}
  for(const[x,y,k,t,a]of[[168,207,.9,0,-.08],[190,203,.7,1,.1],[296,203,.75,2,-.06],[318,208,.9,1,.1],[96,211,1.1,2,.08],[388,211,1.1,0,-.1]])grab(g,x,y,k,t,a);KU.thron(g,DTHX,196,.7,3)}
];
// ---------------------------------------------------------- NAHE EBENE: alles, was vor den Titanen steht, und der Kampfboden
const DNAH=[
 g=>{const r=KU.rng(17),{pg,li,el,lg}=KU;pg(g,[...KU.grat(r,-90,570,9,216,210,222,5),[570,H],[-90,H]],lg(g,0,208,0,236,['#1a5060','#0c3240']));
  for(const[x,h,w]of[[110,24,15],[352,20,15],[430,32,18],[-44,42,20],[522,30,20]])saeule(g,x,GROUND+1,h,w,0,r);g.save();g.translate(452,231);g.rotate(1.45);saeule(g,0,18,44,15,1,r);g.restore();
  // Kopf der Koenigsstatue im Sand, Dreizack dahinter
  li(g,[[-10,212],[92,232]],'#0c2a36',6);li(g,[[-10,212],[92,232]],'#c09a44',3.6);for(const d of[-9,0,9])li(g,[[-4,213+d*.5],[-14,211+d],[-28,208+d]],'#e0bc5c',2.6);g.save();g.translate(44,219);g.rotate(-1.15);g.scale(1.05,1.05);koenig(g);g.restore();
  for(const[x,n,c]of[[140,9,'#c8466a'],[330,8,'#e07a3a'],[408,9,'#a050c0'],[-66,11,'#e07a3a'],[552,11,'#c8466a']])coral(g,x,GROUND+1,n,r()*.3-.15,4,c);for(const[x,h,a]of[[478,30,.12],[488,20,.4],[468,17,-.3],[-14,22,-.2],[-6,14,.2]]){g.save();g.translate(x,GROUND);g.rotate(a);KU.gl(g,0,-h*.6,h,'95,232,255',.4);pg(g,[[-4,0],[-4.6,-h*.7],[0,-h],[4.6,-h*.66],[4,0]],'#4fc0d8','#0c3a48',.9);pg(g,[[-4,0],[-4.6,-h*.7],[0,-h],[-.6,0]],'#c8f6ff');g.restore()}
  // Mosaikboden
  g.fillStyle=lg(g,0,GROUND,0,H,['#256072','#123a48']);g.fillRect(-90,GROUND,660,H-GROUND);for(let j=0,y=GROUND+3;y<H;j++,y+=6+j*1.6){for(let i=-16;i<18;i++){if((i+j)&1){const q=(y-40)/196,q2=(y+6+j*1.6-40)/196,a=240+i*28*q,b=240+(i+1)*28*q;pg(g,[[a,y],[b,y],[240+(i+1)*28*q2,y+6+j*1.6],[240+i*28*q2,y+6+j*1.6]],r()<.12?'rgba(176,138,58,.35)':'rgba(10,40,52,.42)')}}li(g,[[-90,y],[570,y]],'rgba(6,26,36,.6)',.9)}flucht(g,GROUND+2,H,28,'rgba(6,26,36,.5)',.9);
  for(const[x,y,w,h]of[[20,240,90,9],[470,241,90,9],[210,272,120,8],[-70,258,60,16],[548,258,60,16]])KU.gl(g,x,y,w,'196,178,132',.55,h);g.fillStyle='#d4b050';g.fillRect(-90,GROUND-1,660,1.6);g.fillStyle='rgba(4,20,28,.6)';g.fillRect(-90,GROUND+.8,660,1.4);
  for(const[x,y,k,c,a]of[[84,252,1.2,'#f0c8b0',.4],[404,258,1.1,'#f0b0b8',-.3],[-40,250,1.3,'#e8e0d0',.2],[526,256,1.3,'#f0c8b0',.1]])muschel(g,x,y,k,c,a);seestern(g,176,262,1,'#c8684a');seestern(g,452,256,1.1,'#c8506a')},
 g=>{const r=KU.rng(19),{pg,li,el,lg}=KU;pg(g,[...KU.grat(r,-90,570,11,224,217,230,9),[570,H],[-90,H]],lg(g,0,216,0,236,['#241612','#0e0706']));
  KU.gl(g,404,GROUND,70,'0,0,0',.6,10);g.save();g.translate(410,GROUND);g.scale(-1.02,.96);amboss(g);g.restore();g.save();g.translate(52,GROUND+1);g.rotate(-.46);g.scale(1.05,1.05);hammer(g);g.restore();
  for(const[x,w,h]of[[92,20,11],[116,13,8],[350,14,8],[462,18,10],[-30,22,13],[520,24,13]])KU.stein(g,x,GROUND+2,w,h,KMAT[1],r()*.4-.2);for(const s of[0,1]){g.save();if(s){g.translate(W,0);g.scale(-1,1)}for(const x of[-74,-30,4]){pg(g,[[x-3.4,GROUND],[x-3,GROUND-30],[x+3,GROUND-30],[x+3.4,GROUND]],'#3c2820','#080303',1);el(g,x,GROUND-32,4,4,'#7a5240')}for(const[a,b]of[[-74,-30],[-30,4]]){const p=[];for(let i=0;i<=10;i++)p.push([a+(b-a)*i/10,GROUND-27+Math.sin(i/10*Math.PI)*9]);li(g,p,'#0a0403',3.4);g.save();g.setLineDash([2.6,2]);li(g,p,'#8a5e48',1.6);g.restore()}g.restore()}
  // Eisenboden: Platten, Nieten, schmale Glutfuge ganz vorn
  g.fillStyle=lg(g,0,GROUND,0,H,['#4a332a','#241612','#120a08']);g.fillRect(-90,GROUND,660,H-GROUND);flucht(g,GROUND+2,H,56,'#0c0504',1.8);flucht(g,GROUND+2.4,H,56,'rgba(200,120,80,.12)',.8);for(const y of[248,261])li(g,[[-90,y],[570,y]],'#0c0504',1.6);for(const[y,d]of[[242,56],[255,56]])niet(g,Array.from({length:17},(_,i)=>[240+(i-8)*d*(y-40)/196+6,y]),'#8a5e48');
  for(let i=0;i<30;i++){const x=r()*660-90,y=240+r()*28;li(g,[[x,y],[x+6+r()*12,y+r()-.5]],'rgba(230,170,130,.12)',.8)}g.fillStyle='#8a5a40';g.fillRect(-90,GROUND-1,660,1.6);g.fillStyle='#0a0403';g.fillRect(-90,GROUND+.8,660,1.6);g.fillStyle='#a83a0c';g.fillRect(-90,261,660,1.1)},
 g=>{const r=KU.rng(43),{pg,li,el,lg}=KU;pg(g,[...KU.grat(r,-90,570,11,221,214,228,7),[570,H],[-90,H]],lg(g,0,212,0,236,['#dceefa','#86aeca']));
  for(const[x,h,w,a]of[[96,26,12,-.16],[112,16,9,.2],[366,22,11,.14],[384,30,13,-.1],[-58,40,18,-.1],[540,36,17,.12],[446,17,9,.24],[34,18,9,-.26]]){g.save();g.translate(x,GROUND+1);g.rotate(a);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[w*.34,-h*.62],[w/2,0]],'#8cc2e0','#2f5e82',.9);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[-w*.06,0]],'#eefaff');g.restore()}
  // halb verschneiter Schild und Schwert eines Kriegers
  li(g,[[424,GROUND+2],[416,206]],'#16304a',4);li(g,[[424,GROUND+2],[416,206]],'#b8ccd8',2.2);li(g,[[411,213],[423,210]],'#16304a',4);li(g,[[411,213],[423,210]],'#8a7a5a',2.2);g.save();g.translate(66,229);g.rotate(-.3);el(g,0,0,14,14,'#16304a');el(g,0,0,12.4,12.4,'#5c7c98');el(g,0,0,9,9,'#2c4a7e');el(g,0,0,3.4,3.4,'#c8d8e2');g.restore();
  for(const[x,w,h]of[[62,40,8],[420,44,8],[-60,60,13],[540,60,13],[200,34,4],[300,40,4]])el(g,x,GROUND+1,w,h,'#f4fbff');
  // Eisboden mit Spiegelung und Rissen
  g.fillStyle=lg(g,0,GROUND,0,H,['#9cc2da','#6f9cbc','#4b7899']);g.fillRect(-90,GROUND,660,H-GROUND);for(const[x,w]of[[40,50],[130,26],[240,64],[352,30],[440,54],[-50,50],[540,50]])pg(g,[[x-w/2,GROUND],[x+w/2,GROUND],[x+w*.36,H],[x-w*.36,H]],'rgba(236,249,255,.13)');
  for(let i=0;i<16;i++){const x=r()*660-90;let a=x,y=GROUND+2;const p=[[a,y]];while(y<H){a+=(a-240)*.05+(r()-.5)*22;y+=4+r()*8;p.push([a,y])}li(g,p.map(([u,v])=>[u+.8,v+.6]),'rgba(246,253,255,.5)',1);li(g,p,'rgba(32,74,112,.5)',1)}for(const y of[244,256])li(g,KU.grat(r,-90,570,18,y,y-2,y+2,3),'rgba(32,74,112,.3)',1);
  for(let i=0;i<26;i++){const x=r()*660-90,y=240+r()*28;li(g,[[x,y],[x+8+r()*20,y-1]],'rgba(255,255,255,.28)',.9)}g.fillStyle='#ffffff';g.fillRect(-90,GROUND-1,660,1.8);for(const[x,y,w,h]of[[6,268,70,9],[474,268,70,9],[-70,244,60,12],[550,244,60,12]])KU.gl(g,x,y,w,'250,254,255',.9,h)},
 g=>{const r=KU.rng(61),{pg,li,el,lg}=KU;pg(g,[...KU.grat(r,-90,570,11,223,217,229,6),[570,H],[-90,H]],lg(g,0,214,0,236,['#1a2412','#0a0f06']));
  for(const[x,k,t,a]of[[66,1.2,1,-.1],[92,1.05,0,.08],[378,1.1,2,.08],[412,1.25,0,-.1],[-44,1.4,0,.1],[-12,1.1,2,-.1],[494,1.2,1,.12],[532,1.4,2,-.06],[140,.85,2,.14],[340,.85,0,.1]])grab(g,x,GROUND+1,k,t,a);
  for(const[x,s]of[[-90,1],[570,-1]])for(const[o,l]of[[0,22],[8,15]]){const p=[[x,200+o*2]];let a=x,b=200+o*2;for(let i=0;i<6;i++){a+=s*(l*.9+r()*8);b+=4+r()*4;p.push([a,Math.min(b,GROUND+1)])}for(let i=0;i<6;i++){li(g,[p[i],p[i+1]],'#0a0705',11-i*1.5);li(g,[p[i],p[i+1]],'#3a2a1b',8-i*1.2)}}
  for(let i=0;i<120;i++){const x=r()*660-90;li(g,[[x,GROUND+1],[x+(r()-.5)*6,GROUND-4-r()*7]],i%3?'#31451c':'#4c672c',1.1)}
  // Waldboden mit altem Steinweg
  g.fillStyle=lg(g,0,GROUND,0,H,['#2c2d1b','#1c1f13','#10140c']);g.fillRect(-90,GROUND,660,H-GROUND);for(let i=0;i<60;i++)KU.gl(g,r()*660-90,240+r()*30,16+r()*26,['52,42,24','10,13,8','44,56,28'][i%3],.4,3+r()*4);
  for(let j=0,y=241;y<H;j++,y+=8)for(let i=-13;i<14;i++){const q=(y-40)/196,x=240+(i+(j%2)*.5)*30*q,w=12*q+r()*3,h=2.6+j*.5;if(r()<.16)continue;pg(g,[[x-w,y],[x-w*.7,y-h],[x+w*.5,y-h*1.1],[x+w,y-h*.2],[x+w*.6,y+h],[x-w*.6,y+h*.9]],['#3a4036','#42483b','#343a30'][r()*3|0],'rgba(6,8,4,.8)',.9);li(g,[[x-w*.7,y-h],[x+w*.5,y-h*1.1],[x+w,y-h*.2]],'rgba(196,208,176,.22)',.9)}
  g.fillStyle='#55702f';g.fillRect(-90,GROUND-1,660,1.8);for(let i=0;i<70;i++)el(g,r()*660-90,239+r()*30,1.5+r()*1.6,.7+r()*.5,['#6a4a22','#7a3e1e','#4a4a20'][i%3],r()*3);for(const[x,c]of[[24,'#8ade6a'],[32,'#6ad0c0'],[462,'#6ad0c0'],[472,'#8ade6a'],[-64,'#8ade6a'],[552,'#6ad0c0']]){KU.gl(g,x,GROUND-5,16,'150,240,120',.45);li(g,[[x,GROUND+1],[x,GROUND-6]],'#d8d0b4',2.2);g.fillStyle=c;g.beginPath();g.ellipse(x,GROUND-6,5.4,4,0,Math.PI,0);g.fill()}}
];
// ---------------------------------------------------------- BEWEGUNG fern (hinter den Titanen) und nah (davor)
const DBANNER=[[164,122,52,'#7a2438'],[300,128,46,'#2c4a7e']],DAUGEN=[[118,186,.6,8],[372,180,.6,9],[196,180,.45,10]],DLAMPE=[[104,56,0],[166,60,1],[314,60,2],[376,56,3],[-28,48,4],[508,48,5]],
 DLAVA=[[23,104,15],[457,104,15]],DKETTE=[[-50,120,0],[74,66,1],[118,44,2],[362,44,3],[406,66,4],[530,120,5]],DKRAEHEN=[[168,188],[318,187],[92,186],[388,190],[148,52],[330,52]],DTANG=[[-76,237,60],[-60,238,42],[18,237,24],[128,237,22],[316,237,20],[392,237,26],[540,238,56],[556,238,40]];
const DWEIT=[
 ()=>{strahlen(6,'180,240,255',.12,214);{const t=tick%2300/1800;if(t<1)wal(ctx,-200+t*880,86+Math.sin(t*5)*10,1.05,1,.6,'#04304a')}const a=(tick*.4)%820-130,b=(tick*.3+260)%860-170;schwarm(a,74,10,1,1,1);ctx.save();ctx.translate(W,0);ctx.scale(-1,1);schwarm(b,118,9,1,1,2);ctx.restore()},
 ()=>{ausbruch(239,74,1);lavaFluss(DLAVA,206);ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#ffd070';ctx.beginPath();for(let i=0;i<18;i++){const x=((KU.h(i,21)*700+tick*(.1+KU.h(i,22)*.16))%700)-110;ctx.rect(x,208+KU.h(i,23)*20,8+KU.h(i,24)*16,.9)}ctx.fill();ctx.restore();
  const a=tick*.005;RAD[0].put(ctx,98,104,a,1.35);RAD[1].put(ctx,138,78,-a*14/9+.2,1.3);RAD[0].put(ctx,382,104,-a,1.35);RAD[1].put(ctx,342,78,a*14/9-.2,1.3);ctx.save();ctx.translate(166,50);ctx.rotate(Math.sin(tick*.014)*.05);kettenHang([[0,36,6]],0,1.3);TIEGEL.put(ctx,0,32,0,1.3);ctx.restore();KU.gl(ctx,166,110,30,'255,140,40',.35+.1*Math.sin(tick*.07),16);kettenHang(DKETTE,60,1.4)},
 ()=>{polarlicht(34,84,1);{const t=tick%1900/1500;if(t<1)wyrm(610-t*760,92-Math.sin(t*3.14)*26,1.5,-1,.85)}DBANNER.forEach(([x,y,l,c],i)=>fahne(x,y,l,c,i,1.6))},
 ()=>{wolken(240,112,1.25);augen(DAUGEN);kraehen(DKRAEHEN,1200,1.1);nebel(4,192,208,'150,190,165',.34,130,13)}
],DVORN=[
 ()=>{tang(DTANG,['#16604a','#46a878'],1.2);ketten([[70,236],[400,236],[-50,236],[520,236]],190);ctx.save();ctx.globalAlpha=.07;ctx.fillStyle='#bff8ff';for(let i=0;i<4;i++){const x=((tick*.18*(i+1)+i*140)%(W+200))-100;ctx.beginPath();ctx.ellipse(x,242+i*7,80,4,0,0,7);ctx.fill()}ctx.restore();drawBubbles()},
 ()=>{const p=.5+.5*Math.sin(tick*.04);for(const x of[-60,40,140,240,340,440,540])KU.gl(ctx,x,262,70,'255,90,20',.16+.1*p,9);glutFunken(40,274,280)},
 ()=>{schnee(72,262)},
 ()=>{laternen(DLAMPE,1.25);nebel(5,226,262,'165,200,172',.2,130,11);irrlichter(12,-60,540,150,246)}
];
// ---------------------------------------------------------- AUSGABE: Ebenen entstehen beim ersten Gebrauch und bleiben gemerkt
const DEBENE=[null,null,null,null];
function duellEbene(wd){if(DEBENE[wd])return DEBENE[wd];const b=document.createElement('canvas');b.width=660*HDL;b.height=(H-DNY)*HDL;b._ss=HDL;const g=b.getContext('2d');g.scale(HDL,HDL);g.translate(90,-DNY);DNAH[wd](g);return DEBENE[wd]=[mkLayer(DFERN[wd]),b]}
function drawDuelBG(wd,beasts){wd=clamp(wd|0,0,3);const[f,n]=duellEbene(wd),D=DBUEHNE.an();ctx.save();if(D)DBUEHNE.ebene(.3);ctx.drawImage(f,-90,0);DWEIT[wd]();ctx.restore();
 if(beasts){ctx.save();if(D)DBUEHNE.ebene(.55);renderBeasts(beasts,.85,DTON[wd]);ctx.restore()}ctx.save();if(D)DBUEHNE.ebene(1);ctx.drawImage(n,-90,DNY);DVORN[wd]();ctx.restore()}
