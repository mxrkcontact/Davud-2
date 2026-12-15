// Davud 3 - Wellen-Modus: Welten, Gegner, Bosse, Upgrades, Entwicklungen, Bauen, Statistik
// ---------------------------------------------------------- WELLEN-MODUS (Koop)
const ARENA={x0:18,x1:462,y0:102,y1:262};
const PCOL=['#ff5a5a','#4fa8ff','#5fe070','#ffd040','#c060ff','#ff9a3a'];
const SEAKC={scale:1.1,helm:'greathelm',weapon:'trident',shield:'round',col:'#2a6a7a',leg:'#16343e',acc:'#ff7a5a',pa:3.2,sex:'m'};
const SHADOWC={scale:.95,helm:'hood',weapon:'daggers',col:'#1a1428',leg:'#0e0a18',acc:'#8040ff',pa:2,sex:'m',glow:'#8040ff'};
const MT={
 fisch:{n:'Fischkrieger',hp:30,spd:.8,dmg:6,coin:2,r:7,range:18,wind:22,cd:70,dr:'f',C:FISHC,from:1,cost:1,h:44},
 krabbe:{n:'Riesenkrabbe',hp:55,spd:.5,dmg:9,coin:3,r:11,range:18,wind:28,cd:80,dr:'crab',from:1,cost:1.6,h:26},
 aal:{n:'Blitzaal',hp:22,spd:1.45,dmg:7,coin:3,r:7,range:16,wind:14,cd:55,dr:'eel',from:2,cost:1.3,h:20},
 qualle:{n:'Feuerqualle',hp:26,spd:.45,dmg:6,coin:3,r:8,range:24,wind:30,cd:90,dr:'jelly',aoe:true,from:3,cost:1.5,h:40},
 sirene:{n:'Sirene',hp:24,spd:.6,dmg:7,coin:4,r:7,range:120,wind:30,cd:110,dr:'f',C:SIRENC,ranged:true,from:3,cost:1.8,h:48},
 hai:{n:'Haikrieger',hp:150,spd:.55,dmg:16,coin:9,r:12,range:22,wind:34,cd:90,dr:'f',C:SHARKC,from:5,cost:4,h:66},
 kraken:{n:'Kraken',hp:1100,spd:.3,dmg:18,coin:80,r:30,range:0,dr:'kraken',boss:true,h:80},
 kugel:{n:'Kugelfisch',hp:18,spd:.95,dmg:18,coin:3,r:8,range:20,wind:40,cd:999,dr:'puffer',kami:true,from:4,cost:1.4,h:24},
 ritter:{n:'Tiefseeritter',hp:95,spd:.6,dmg:12,coin:6,r:10,range:20,wind:30,cd:85,dr:'f',C:SEAKC,shield:true,from:6,cost:2.6,h:58},
 levia:{n:'Leviathan',hp:1500,spd:.3,dmg:22,coin:120,r:34,range:0,dr:'levia',boss:true,h:96}};
for(const k in MT)MT[k].k=k;
// ---------------------------------------------------------- WELTEN: GEGNER, BOSSE, ARENEN
const IMPC={scale:.72,helm:'horned',weapon:'trident',col:'#8a2a1a',leg:'#3a1208',acc:'#ffb020',pa:1.8,sex:'m',skin:'#c0402a'};
const GOLEMC={scale:1.25,helm:'bucket',weapon:'hammer',col:'#3a2a26',leg:'#1e1412',acc:'#ff6a20',pa:4,sex:'m',spikes:true,glow:'#ff5010'};
const SHAMC={scale:.85,helm:'hood',weapon:'staff',col:'#5a1a10',leg:'#2a0a06',acc:'#ff8a20',pa:1.8,sex:'m'};
const OBSC={scale:1.15,helm:'greathelm',weapon:'axe',shield:'round',col:'#2c2632',leg:'#120e16',acc:'#ff5020',pa:3.2,sex:'m'};
const MAGMAC={scale:2.3,helm:'bucket',weapon:'hammer',col:'#2a1a16',leg:'#160c0a',acc:'#ff6a10',pa:5,sex:'m',spikes:true,glow:'#ff4010'};
const FSKELC={scale:.8,helm:'skull',weapon:'sword',col:'#5a7a90',leg:'#3a4a58',acc:'#bff4ff',pa:1.8,sex:'m',skin:'#e0f0f8'};
const YETIC={scale:1.35,helm:'horned',weapon:'hammer',col:'#dfe8f0',leg:'#a8b8c8',acc:'#4fa0ff',pa:4.4,sex:'m',fur:true,skin:'#b8c8d4'};
const ICEARCHC={scale:.85,helm:'nasal',weapon:'bow',col:'#7a98b0',leg:'#3a4a58',acc:'#bff4ff',pa:1.8,sex:'m'};
const ICEKC={scale:1.12,helm:'greathelm',weapon:'sword',shield:'kite',col:'#a8c8e0',leg:'#4a6a80',acc:'#4fa0ff',pa:3.2,sex:'m'};
const FROSTGC={scale:2.3,helm:'horned',weapon:'axe',col:'#c8dcec',leg:'#7a90a4',acc:'#4fa0ff',pa:5,sex:'m',fur:true,skin:'#9ab0c4',glow:'#9fe8ff'};
const ZOMBC={scale:.9,helm:'skull',weapon:'rusty',col:'#3a4a2a',leg:'#22281a',acc:'#6a8a3a',pa:1.8,sex:'m',skin:'#8aa070'};
const WEREC={scale:1.3,helm:'horned',weapon:'daggers',col:'#3a2a1e',leg:'#22180e',acc:'#c0a040',pa:3.6,sex:'m',fur:true,skin:'#5a4030'};
const WITCHC={scale:.88,helm:'hood',weapon:'staff',col:'#2a1a3a',leg:'#140a20',acc:'#a040ff',pa:1.8,sex:'f'};
const ENTC={scale:1.45,helm:'bucket',weapon:'hammer',col:'#4a3a22',leg:'#2a2012',acc:'#3a8a2a',pa:4.6,sex:'m',fur:true,spikes:true};
const LICHC={scale:2.1,helm:'crown',weapon:'staff',col:'#1a1420',leg:'#0e0a12',acc:'#9a3aff',pa:4,sex:'m',cape:'#120a1a',glow:'#9a3aff',skin:'#d8cfb0'};
Object.assign(MT.kraken,{ai:'slam',sum:['fisch','fisch','aal'],bar:'#d040a0',by:122,sn:'KRAKEN'});
Object.assign(MT.levia,{ai:'beam',sum:['aal','aal','kugel'],bc:'#40e0ff',fin:'#3ae0c0',col:'#1f6a7a',bar:'#30c0e0',by:124,sn:'LEVIATHAN'});
Object.assign(MT,{
 imp:{n:'Lava-Imp',w:1,hp:28,spd:.95,dmg:6,coin:2,r:7,range:18,wind:20,cd:65,dr:'f',C:IMPC,from:1,cost:1,h:38},
 golem:{n:'Magmagolem',w:1,hp:80,spd:.45,dmg:12,coin:5,r:12,range:20,wind:32,cd:90,dr:'f',C:GOLEMC,from:1,cost:2.2,h:64},
 glutbat:{n:'Glutfledermaus',w:1,hp:18,spd:1.6,dmg:6,coin:3,r:7,range:16,wind:12,cd:50,dr:'bat',col:'#5a1a10',eye:'#ffb020',from:2,cost:1.2,h:30},
 glutgeist:{n:'Glutgeist',w:1,hp:16,spd:1.0,dmg:18,coin:3,r:8,range:20,wind:36,cd:999,dr:'wisp',col:'#ff8a30',kami:true,from:3,cost:1.4,h:28},
 schamane:{n:'Flammenschamane',w:1,hp:24,spd:.6,dmg:8,coin:4,r:7,range:120,wind:30,cd:110,dr:'f',C:SHAMC,ranged:true,pc:'#ff7a30',from:3,cost:1.8,h:46},
 obsidian:{n:'Obsidianritter',w:1,hp:100,spd:.6,dmg:13,coin:6,r:10,range:22,wind:30,cd:85,dr:'f',C:OBSC,shield:true,from:5,cost:2.8,h:60},
 magmatitan:{n:'Magmatitan',sn:'MAGMATITAN',w:1,hp:1250,spd:.3,dmg:20,coin:90,r:32,range:0,dr:'giant',C:MAGMAC,boss:true,ai:'slam',sum:['imp','imp','glutgeist'],h:120,bar:'#ff6a20',by:150},
 ignaroth:{n:'Feuerdrache Ignaroth',sn:'IGNAROTH',w:1,hp:1550,spd:.3,dmg:22,coin:120,r:34,range:0,dr:'levia',boss:true,ai:'beam',col:'#8a2a14',fin:'#ffb020',bc:'#ff7a20',sum:['glutbat','glutbat','glutgeist'],h:96,bar:'#ff4010',by:124},
 fskel:{n:'Frostskelett',w:2,hp:28,spd:.85,dmg:6,coin:2,r:7,range:18,wind:22,cd:70,dr:'f',C:FSKELC,from:1,cost:1,h:40},
 eiswolf:{n:'Eiswolf',w:2,hp:26,spd:1.45,dmg:7,coin:3,r:9,range:18,wind:14,cd:55,dr:'wolfs',col:'#c8d8e8',eye:'#4fe0ff',from:1,cost:1.3,h:24},
 frostgeist:{n:'Frostgeist',w:2,hp:26,spd:.5,dmg:6,coin:3,r:8,range:24,wind:30,cd:90,dr:'ghost',col:'#bff4ff',aoe:true,from:2,cost:1.5,h:38},
 eisschuetze:{n:'Eisschuetze',w:2,hp:24,spd:.6,dmg:7,coin:4,r:7,range:125,wind:30,cd:105,dr:'f',C:ICEARCHC,ranged:true,pc:'#bff4ff',from:3,cost:1.8,h:44},
 yeti:{n:'Yeti',w:2,hp:150,spd:.55,dmg:16,coin:9,r:13,range:22,wind:34,cd:90,dr:'f',C:YETIC,from:4,cost:4,h:68},
 eisritter:{n:'Eisritter',w:2,hp:95,spd:.6,dmg:12,coin:6,r:10,range:20,wind:30,cd:85,dr:'f',C:ICEKC,shield:true,from:6,cost:2.6,h:58},
 frostriese:{n:'Frostriese',sn:'FROSTRIESE',w:2,hp:1250,spd:.3,dmg:20,coin:90,r:32,range:0,dr:'giant',C:FROSTGC,boss:true,ai:'slam',sum:['fskel','fskel','eiswolf'],h:120,bar:'#9fe8ff',by:150},
 eiswyrm:{n:'Eiswyrm',sn:'EISWYRM',w:2,hp:1550,spd:.3,dmg:22,coin:120,r:34,range:0,dr:'levia',boss:true,ai:'beam',col:'#6a9ac0',fin:'#e8f8ff',bc:'#bff4ff',sum:['eiswolf','eiswolf','frostgeist'],h:96,bar:'#bff4ff',by:124},
 zombie:{n:'Zombie',w:3,hp:32,spd:.7,dmg:7,coin:2,r:7,range:18,wind:24,cd:70,dr:'f',C:ZOMBC,from:1,cost:1,h:42},
 spinne:{n:'Giftspinne',w:3,hp:22,spd:1.5,dmg:7,coin:3,r:9,range:16,wind:14,cd:55,dr:'spider',col:'#2a2a1a',from:1,cost:1.3,h:18},
 irrlicht:{n:'Irrlicht',w:3,hp:16,spd:1.0,dmg:18,coin:3,r:8,range:20,wind:36,cd:999,dr:'wisp',col:'#9aff6a',kami:true,from:2,cost:1.3,h:28},
 hexe:{n:'Hexe',w:3,hp:24,spd:.6,dmg:8,coin:4,r:7,range:120,wind:30,cd:105,dr:'f',C:WITCHC,ranged:true,pc:'#b060ff',from:2,cost:1.8,h:46},
 werwolf:{n:'Werwolf',w:3,hp:140,spd:.75,dmg:15,coin:9,r:12,range:22,wind:26,cd:80,dr:'f',C:WEREC,from:4,cost:3.6,h:66},
 baumwaechter:{n:'Baumwaechter',w:3,hp:120,spd:.45,dmg:14,coin:7,r:12,range:22,wind:34,cd:95,dr:'f',C:ENTC,shield:true,from:5,cost:3,h:72},
 arachna:{n:'Spinnenkoenigin Arachna',sn:'ARACHNA',w:3,hp:1250,spd:.3,dmg:20,coin:90,r:32,range:0,dr:'spiderq',col:'#1e1a14',boss:true,ai:'slam',sum:['spinne','spinne','spinne'],h:70,bar:'#9aff6a',by:136},
 lich:{n:'Lichkoenig',sn:'LICHKOENIG',w:3,hp:1550,spd:.3,dmg:22,coin:120,r:30,range:0,dr:'giant',C:LICHC,float:true,boss:true,ai:'beam',bc:'#b060ff',sum:['zombie','zombie','irrlicht'],h:130,bar:'#b060ff',by:150}});
for(const k in MT)MT[k].k=k;
const WORLDS=[{n:'ATLANTIS',sub:'Das versunkene Koenigreich',c:'#5fe8ff',boss:['kraken','levia']},
 {n:'ASCHENREICH',sub:'Die Vulkanschmiede',c:'#ff7a30',boss:['magmatitan','ignaroth']},
 {n:'EISKRONE',sub:'Der ewige Frostgipfel',c:'#bff4ff',boss:['frostriese','eiswyrm']},
 {n:'TOTENWALD',sub:'Der verfluchte Hain',c:'#9aff6a',boss:['arachna','lich']}];
function mkArena(th){return mkLayer(g=>{
 const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,th.sky[0]);gr.addColorStop(1,th.sky[1]);g.fillStyle=gr;g.fillRect(-90,0,660,100);th.back(g);
 g.fillStyle=th.trim;g.fillRect(-90,12,660,3);g.fillStyle=th.band;g.fillRect(-90,15,660,7);
 for(let x=-98;x<W+90;x+=36){if(x>196&&x<276)continue;th.column(g,x)}
 g.fillStyle=th.trim;g.fillRect(206,24,68,4);g.fillStyle=th.gate;g.beginPath();g.moveTo(213,98);g.lineTo(213,50);g.arc(240,50,27,Math.PI,0);g.lineTo(267,98);g.fill();
 g.fillStyle=th.rune;for(let i=0;i<5;i++)g.fillRect(222+i*8,38-Math.abs(i-2)*3,3,3);
 for(let i=0;i<3;i++){g.fillStyle=th.steps[i%2];g.fillRect(-90,88+i*3,660,3)}
 let yy=97,h=9,row=0;while(yy<H){const off=(row%2)*12;for(let x=-120+off;x<W+90;x+=24){g.fillStyle=((x+120-off)/24+row)%2?th.tile[0]:th.tile[1];g.fillRect(x,yy,24,h);g.fillStyle=th.grout;g.fillRect(x,yy,1,h)}g.fillStyle=th.grout;g.fillRect(-90,yy,660,1);yy+=h;h=Math.min(16,h+1);row++}
 th.floor(g);
 g.save();g.translate(240,182);g.scale(1,.55);g.fillStyle=th.trim;g.beginPath();g.arc(0,0,76,0,7);g.fill();g.fillStyle=th.em[0];g.beginPath();g.arc(0,0,72,0,7);g.fill();g.strokeStyle=th.em[1];g.lineWidth=2;for(let r=18;r<70;r+=12){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}th.sym(g);g.restore();
 for(const sd of[0,1]){const x=sd?W-14:0;g.fillStyle=th.trim;g.fillRect(sd?x-3:x+13,140,3,72);g.fillStyle=th.gate;g.fillRect(x,146,14,64);g.fillStyle=th.rune;g.fillRect(sd?x+2:x+9,170,3,3)}
 for(const sd of[0,1]){const x0=sd?W:-90,wg=g.createLinearGradient(sd?W:0,0,sd?W+90:-90,0);wg.addColorStop(0,th.wall[0]);wg.addColorStop(1,th.wall[1]);g.fillStyle=wg;g.fillRect(x0,96,90,174);g.fillStyle=th.trim;g.fillRect(sd?W:-2,96,2,174)}
 th.deco(g);
 const vg=g.createRadialGradient(240,175,130,240,175,340);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,th.vig);g.fillStyle=vg;g.fillRect(-90,0,660,H)})}
const TH_FIRE={sky:['#140302','#4a1206'],trim:'#b8501a',band:'#2a120a',gate:'#080201',rune:'rgba(255,130,40,.85)',steps:['#3a2018','#2a1610'],tile:['#2c1d18','#241713'],grout:'#120a08',em:['#2a1008','#ff6a20'],wall:['#2a1410','#0a0402'],vig:'rgba(20,4,0,.6)',
 back:g=>{g.fillStyle='#1e0a06';for(const[a,b,c]of[[-90,30,150],[140,8,340],[320,36,570]]){g.beginPath();g.moveTo(a,100);g.lineTo((a+c)/2,b);g.lineTo(c,100);g.fill()}
  const lg=g.createRadialGradient(240,10,2,240,10,60);lg.addColorStop(0,'rgba(255,120,30,.8)');lg.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=lg;g.fillRect(180,-20,120,90);
  g.strokeStyle='#ff5a10';g.lineWidth=2;g.beginPath();g.moveTo(240,10);g.lineTo(232,40);g.lineTo(240,60);g.lineTo(228,100);g.stroke()},
 column:(g,x)=>{g.fillStyle='#2a1a16';g.beginPath();g.moveTo(x-1,86);g.lineTo(x+1,24);g.lineTo(x+6,18);g.lineTo(x+12,26);g.lineTo(x+13,86);g.fill();g.fillStyle='#3a2620';g.fillRect(x+2,26,2,58);
  g.strokeStyle='rgba(255,100,20,.8)';g.lineWidth=1;g.beginPath();g.moveTo(x+8,30);g.lineTo(x+6,44);g.lineTo(x+9,58);g.lineTo(x+7,76);g.stroke()},
 floor:g=>{g.strokeStyle='rgba(255,90,20,.7)';g.lineWidth=1.2;for(let i=0;i<16;i++){let x=sr()*660-90,y=110+sr()*150;g.beginPath();g.moveTo(x,y);for(let s=0;s<5;s++){x+=sr()*16-6;y+=sr()*8-4;g.lineTo(x,y)}g.stroke()}},
 sym:g=>{g.fillStyle='#ff8a30';g.beginPath();g.moveTo(0,-48);g.quadraticCurveTo(26,-10,12,30);g.quadraticCurveTo(0,40,-12,30);g.quadraticCurveTo(-26,-10,0,-48);g.fill();g.fillStyle='#ffd060';g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(12,4,6,24);g.lineTo(-6,24);g.quadraticCurveTo(-12,4,0,-20);g.fill()},
 deco:g=>{for(const[x,y]of[[22,252],[458,252],[40,118],[440,118]]){const lg=g.createRadialGradient(x,y,2,x,y,26);lg.addColorStop(0,'rgba(255,140,40,.9)');lg.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=lg;g.beginPath();g.ellipse(x,y,26,10,0,0,7);g.fill();g.fillStyle='#ff6a10';g.beginPath();g.ellipse(x,y,14,5,0,0,7);g.fill()}}};
const TH_ICE={sky:['#06122a','#2a5a8a'],trim:'#d0ecff',band:'#5a8ab0',gate:'#081a2c',rune:'rgba(200,245,255,.9)',steps:['#6a88a2','#5a7892'],tile:['#6d8aa4','#64809a'],grout:'#4a6680',em:['#5a7a96','#cfeeff'],wall:['#7a9ab8','#3a5a78'],vig:'rgba(0,10,30,.5)',
 back:g=>{for(let i=0;i<3;i++){g.strokeStyle=['rgba(90,255,160,.25)','rgba(160,100,255,.2)','rgba(90,220,255,.2)'][i];g.lineWidth=8;g.beginPath();for(let x=-90;x<=570;x+=10){const y=18+i*12+Math.sin(x*.02+i)*8;x===-90?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
  g.fillStyle='#d8e8f4';for(const[a,b,c]of[[-90,60,150],[120,20,330],[300,40,570]]){g.beginPath();g.moveTo(a,100);g.lineTo((a+c)/2,b);g.lineTo(c,100);g.fill()}
  g.fillStyle='#a8c0d4';for(const[a,b,c]of[[-40,70,90],[380,64,520]]){g.beginPath();g.moveTo(a,100);g.lineTo((a+c)/2,b);g.lineTo(c,100);g.fill()}},
 column:(g,x)=>{g.fillStyle='#8ab8d8';g.beginPath();g.moveTo(x,86);g.lineTo(x+2,30);g.lineTo(x+6,16);g.lineTo(x+10,30);g.lineTo(x+12,86);g.fill();g.fillStyle='#e8f8ff';g.beginPath();g.moveTo(x+3,84);g.lineTo(x+4,32);g.lineTo(x+6,20);g.lineTo(x+5,84);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x+8,40,1,30)},
 floor:g=>{g.fillStyle='rgba(225,240,255,.35)';for(let i=0;i<18;i++){g.beginPath();g.ellipse(sr()*660-90,110+sr()*150,8+sr()*18,3+sr()*4,0,0,7);g.fill()}},
 sym:g=>{g.strokeStyle='#4fa0ff';g.lineWidth=4;for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a);g.beginPath();g.moveTo(0,0);g.lineTo(c*48,s*48);g.moveTo(c*28,s*28);g.lineTo(Math.cos(a+.4)*38,Math.sin(a+.4)*38);g.moveTo(c*28,s*28);g.lineTo(Math.cos(a-.4)*38,Math.sin(a-.4)*38);g.stroke()}},
 deco:g=>{g.fillStyle='#eef8ff';for(const[x,y,r]of[[20,262,34],[460,262,34],[30,112,20],[450,112,20]]){g.beginPath();g.ellipse(x,y,r,r*.35,0,0,7);g.fill()}
  g.fillStyle='#cfe8f8';for(let x=-80;x<560;x+=13){if(x>206&&x<274)continue;g.beginPath();g.moveTo(x,96);g.lineTo(x+3,100+sr()*8);g.lineTo(x+6,96);g.fill()}}};
const TH_FOREST={sky:['#020406','#0e1a14'],trim:'#4a6a2a',band:'#14200e',gate:'#010201',rune:'rgba(150,255,100,.8)',steps:['#222a1a','#1a2014'],tile:['#1c2618','#182214'],grout:'#0c120a',em:['#141e10','#5a9a2a'],wall:['#141c10','#040604'],vig:'rgba(0,4,0,.65)',
 back:g=>{const mg=g.createRadialGradient(380,28,4,380,28,50);mg.addColorStop(0,'rgba(220,240,200,.35)');mg.addColorStop(1,'rgba(220,240,200,0)');g.fillStyle=mg;g.fillRect(320,-20,120,100);circ(g,380,28,13,'#e8f0d8');
  g.fillStyle='#07100a';for(let i=0;i<16;i++){const x=sr()*660-90,h=40+sr()*40;g.fillRect(x,100-h,4,h);g.beginPath();g.moveTo(x-12,118-h);g.lineTo(x+2,86-h);g.lineTo(x+16,118-h);g.fill()}},
 column:(g,x)=>{g.fillStyle='#2a1e14';g.fillRect(x-1,22,14,66);g.fillStyle='#3a2a1c';g.fillRect(x+1,22,3,66);g.strokeStyle='#1a120a';g.lineWidth=1;for(let y=30;y<86;y+=9){g.beginPath();g.moveTo(x+6,y);g.lineTo(x+9,y+4);g.stroke()}
  g.fillStyle='#0e1e0e';for(const[dx,dy,r]of[[6,12,14],[-4,18,10],[16,18,10]]){g.beginPath();g.arc(x+dx,dy,r,0,7);g.fill()}
  g.fillStyle='#2a1e14';g.beginPath();g.moveTo(x-1,86);g.lineTo(x-6,90);g.lineTo(x+2,88);g.fill();g.beginPath();g.moveTo(x+13,86);g.lineTo(x+18,90);g.lineTo(x+11,88);g.fill()},
 floor:g=>{for(let i=0;i<34;i++){const x=sr()*660-90,y=104+sr()*160;g.strokeStyle='#2a4a1a';g.lineWidth=1;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x+j*2,y);g.lineTo(x+j*3,y-4-sr()*3);g.stroke()}}},
 sym:g=>{g.strokeStyle='#7aca3a';g.lineWidth=3;g.beginPath();g.arc(0,0,42,0,7);g.stroke();g.beginPath();g.arc(0,0,22,0,7);g.stroke();for(let i=0;i<3;i++){const a=i*Math.PI*2/3-Math.PI/2;g.beginPath();g.moveTo(Math.cos(a)*42,Math.sin(a)*42);g.lineTo(Math.cos(a+Math.PI*2/3)*42,Math.sin(a+Math.PI*2/3)*42);g.stroke()}},
 deco:g=>{for(const[x,y]of[[24,258],[456,256],[60,116],[420,118],[30,180],[452,190]]){const c2=sr()<.5?'#9aff6a':'#6ad0ff',lg=g.createRadialGradient(x,y-6,1,x,y-6,14);lg.addColorStop(0,'rgba(150,255,100,.35)');lg.addColorStop(1,'rgba(150,255,100,0)');g.fillStyle=lg;g.fillRect(x-14,y-20,28,28);
  g.fillStyle='#e8e0c8';g.fillRect(x-1,y-6,2,6);g.fillStyle=c2;g.beginPath();g.ellipse(x,y-6,5,3,0,Math.PI,0);g.fill()}}};
const ARNS=[ARN,mkArena(TH_FIRE),mkArena(TH_ICE),mkArena(TH_FOREST)];
function arenaFX(){const w=Wv?Wv.world||0:0;
 if(w===0){ctx.save();ctx.globalAlpha=.05;ctx.fillStyle='#c8faff';for(let i=0;i<7;i++){const x=(i*83+tick*.25*(i%3+1))%(W+80)-40,y=110+(i*47%150)+Math.sin(tick*.02+i)*8;ctx.beginPath();ctx.ellipse(x,y,40,9,.2,0,7);ctx.fill()}ctx.restore();drawBubbles()}
 else if(w===1){ctx.save();for(let i=0;i<40;i++){const x=(i*53+tick*.2*(i%3+1))%600-60,y=270-((i*37+tick*(.5+(i%4)*.2))%300);ctx.globalAlpha=.5+.5*Math.sin(tick*.1+i);ctx.fillStyle=i%3?'#ff8a30':'#ffd060';ctx.fillRect(x|0,y|0,1+(i%2),1+(i%2))}ctx.restore()}
 else if(w===2){ctx.save();ctx.fillStyle='#ffffff';for(let i=0;i<60;i++){const x=((i*61+Math.sin(tick*.01+i)*20+tick*.3)%640)-80,y=((i*29+tick*(.5+(i%3)*.3))%300)-10;ctx.globalAlpha=.5+(i%3)*.2;const z=i%3===0?2:1;ctx.fillRect(x|0,y|0,z,z)}ctx.restore()}
 else{ctx.save();for(let i=0;i<24;i++){const x=(i*71)%520-20+Math.sin(tick*.02+i)*20,y=110+(i*37)%150+Math.cos(tick*.025+i)*12;ctx.globalAlpha=(Math.sin(tick*.08+i*1.7)+1)/2;circ(ctx,x,y,3,'rgba(200,255,100,.25)');circ(ctx,x,y,1,'#e8ff9a')}
  ctx.globalAlpha=.06;ctx.fillStyle='#c8e8c0';for(let i=0;i<4;i++){const fx=((tick*.15*(i+1)+i*140)%(W+200))-100;ctx.beginPath();ctx.ellipse(fx,160+i*24,90,8,0,0,7);ctx.fill()}ctx.restore()}}
// --- neue Gegner-Zeichnungen
function drawBat(m,T,col){const x=m.x,y=m.y-22+Math.sin(m.at*.15)*4,f=m.f,fl=Math.sin(m.at*.6);
 for(const sd of[-1,1])poly(ctx,[{x,y},{x:x+sd*10,y:y-6-fl*6},{x:x+sd*16,y:y-2-fl*4},{x:x+sd*12,y:y+3},{x:x+sd*7,y:y+1}],shade(T.col,.15));
 circ(ctx,x,y,5.4,OUT);circ(ctx,x,y,4.6,col);for(const sd of[-1,1])poly(ctx,[{x:x+sd*1,y:y-3},{x:x+sd*3,y:y-9},{x:x+sd*4,y:y-2}],col);
 for(const sd of[-1,1])circ(ctx,x+f*1.4+sd*1.6,y-.6,1,T.eye||'#ffb020');poly(ctx,[{x:x+f*.5-1,y:y+2},{x:x+f*.5,y:y+4},{x:x+f*.5+1,y:y+2}],'#fff')}
function drawWisp(m,T,col){const inf=m.act==='wind'?Math.min(1,m.at/T.wind):0,x=m.x,y=m.y-16+Math.sin(m.at*.12)*3,r=6+inf*5;
 ctx.save();const g=ctx.createRadialGradient(x,y,1,x,y,r*2.6);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha*=.6;ctx.fillStyle=g;ctx.fillRect(x-r*3,y-r*3,r*6,r*6);ctx.restore();
 poly(ctx,[{x:x-r*.8,y},{x:x+Math.sin(tick*.3)*2,y:y-r*2.4},{x:x+r*.8,y}],col);circ(ctx,x,y,r,col);circ(ctx,x,y,r*.55,'#ffffff');
 for(const sd of[-1,1])rc(ctx,x+sd*1.8+m.f,y-.5,1.2,2,'#201010');if(inf>.6&&tick%6<3){ctx.strokeStyle='#ff3030';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke()}}
function drawGhost(m,T,col){const x=m.x,y=m.y-24+Math.sin(m.at*.08)*3,gl=m.act==='wind'?m.at/T.wind:0;
 ctx.save();ctx.globalAlpha*=.8;if(gl>0){circ(ctx,x,y+4,16+gl*6,`rgba(190,244,255,${.15+gl*.3})`)}ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,10,Math.PI,0);
 for(let i=0;i<=5;i++)ctx.lineTo(x+10-i*4,y+14+(i%2?-3:0)+Math.sin(m.at*.2+i)*1.5);ctx.closePath();ctx.fill();ctx.restore();
 ell(ctx,x-3+m.f,y-1,1.6,2.6,'#1a2a3a');ell(ctx,x+3+m.f,y-1,1.6,2.6,'#1a2a3a');ell(ctx,x+m.f,y+5,2,1.6,'#1a2a3a')}
function drawWolfS(m,T,col){const x=m.x,y=m.y,f=m.f,ph=m.at*.5,lw=m.act==='wind'?Math.min(1,m.at/T.wind):0,lx=x+f*lw*4,dk=shade(T.col,-.4);
 for(let i=0;i<4;i++){const bx=lx+f*(-8+i*5),sw=Math.sin(ph+i*1.6)*3;Lp(ctx,{x:bx,y:y-10},{x:bx+sw,y},2.4,i%2?dk:col)}
 sline(ctx,3,col,lx-f*10,y-13,lx-f*16,y-18,lx-f*19,y-14);ell(ctx,lx,y-13,12,6.6,OUT);ell(ctx,lx,y-13,11,5.6,col);
 const hx=lx+f*12,hy=y-17;circ(ctx,hx,hy,5.2,OUT);circ(ctx,hx,hy,4.4,col);poly(ctx,[{x:hx+f*2,y:hy-1},{x:hx+f*9,y:hy+1},{x:hx+f*2,y:hy+3.4}],col);circ(ctx,hx+f*9,hy+1,1,'#111');
 poly(ctx,[{x:hx-f*2,y:hy-3},{x:hx-f*1,y:hy-9},{x:hx+f*1.5,y:hy-3}],dk);circ(ctx,hx+f*2,hy-1,1.2,T.eye||'#4fe0ff')}
function drawSpider(m,T,col,k=1){const x=m.x,y=m.y-6*k,f=m.f,ph=m.at*.5,dk=shade(T.col,.25);
 for(const sd of[-1,1])for(let i=0;i<4;i++){const s=Math.sin(ph+i*1.4+(sd>0?1:0)),bx=x+f*(i-1.5)*2*k,kx=x+f*(i-1.5)*5*k+sd*4*k,ky=y-7*k+s*2*k,fx=x+f*(i-1.5)*7*k+sd*8*k,fy=m.y+s*k;
  ctx.strokeStyle=OUT;ctx.lineWidth=2.4*k;ctx.beginPath();ctx.moveTo(bx,y);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();ctx.strokeStyle=dk;ctx.lineWidth=1.4*k;ctx.stroke()}
 ell(ctx,x-f*7*k,y-2*k,9*k,7*k,OUT);ell(ctx,x-f*7*k,y-2*k,8*k,6*k,col);ell(ctx,x-f*7*k,y-4*k,3*k,2*k,T.boss?'#9aff6a':'#7a1a1a');
 ell(ctx,x+f*2*k,y-1*k,5.4*k,4.4*k,OUT);ell(ctx,x+f*2*k,y-1*k,4.6*k,3.6*k,col);for(let i=0;i<4;i++)circ(ctx,x+f*(4+(i%2))*k,y-(2+(i>>1)*1.6)*k,.7*k,'#ff3030');
 if(T.boss)drawCrown(x+f*2*k,y-5*k,.5*k)}
function giantBob(m){return MT[m.t].float?Math.sin(m.at*.05)*4-12:0}
function drawGiantBoss(m,T){const gc=T.C.glow||T.bar,gy=m.y+giantBob(m)-55;ctx.save();ctx.globalAlpha*=.35+.1*Math.sin(tick*.08);const gg=ctx.createRadialGradient(m.x,gy,6,m.x,gy,70);gg.addColorStop(0,gc);gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(m.x-70,gy-70,140,140);ctx.restore();
 const pose=m.bm?CAST:(T.ai==='slam'&&m.cd<18)?H_WIND:poseOf({act:'walk',at:m.at,ground:true});
 drawFighter(ctx,T.C,m.x,m.y+giantBob(m),m.f,pose,1,{flash:m.flash,tint:m.frz>0?'#a8dcff':null,shadow:true,gy:m.y})}
function bossMouth(m){const T=MT[m.t];if(T.dr==='giant'){const C=T.C,S=skel(m.x,m.y+giantBob(m),m.f,C.scale,CAST),L=26*C.scale*1.05;return{x:S.fh.x+m.f*Math.sin(S.wa)*L,y:S.fh.y+Math.cos(S.wa)*L}}return leviMouth(m)}
function drawBeam(m,T){const[tx,ty,bt]=m.bm,mo=bossMouth(m),bc=T.bc||'#40e0ff';
 if(bt<48){ctx.save();ctx.globalAlpha=.3+.3*Math.sin(tick*.6);Lp(ctx,mo,{x:tx,y:ty},1.4,'#ff3060');ctx.globalAlpha=.5;circ(ctx,mo.x,mo.y,3+bt/7,bc);ctx.restore()}
 else if(bt<76){const w=8+Math.random()*3;ctx.save();ctx.globalAlpha=.45;Lp(ctx,mo,{x:tx,y:ty},w*2,bc);ctx.globalAlpha=.9;Lp(ctx,mo,{x:tx,y:ty},w*.7,'#ffffff');ctx.globalAlpha=.8;circ(ctx,mo.x,mo.y,9,bc);ctx.restore()}}
// --- Welt-Auswahl
const WX=i=>8+i*117,SLAMC=[['#7a2a7a','#9a4a9a'],['#8a2a10','#ffa040'],['#6a9ac0','#e8f8ff'],['#2a1e14','#6aaa3a']];
function drawWorlds(){ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(4,62,472,184);ctx.strokeStyle='#1f4a5a';ctx.strokeRect(4.5,62.5,471,183);
 const can=sel.ctrl!=='online'||NET.role==='host';txt(can?(sel.gm==='arena'?'WAEHLE DIE ARENA':'WAEHLE DIE WELT'):'DER HOST WAEHLT DIE WELT...',W/2,66,8,'#f0d080','center');
 for(let i=0;i<4;i++){const Wd=WORLDS[i],x=WX(i),hv=i===sel.world,y=78-(hv?3:0);
  if(hv){ctx.save();ctx.globalAlpha=.3+.2*Math.sin(tick*.12);ctx.fillStyle=Wd.c;ctx.fillRect(x-5,y-5,120,170);ctx.restore()}
  ctx.fillStyle=hv?Wd.c:'#1f4a5a';ctx.fillRect(x-2,y-2,114,164);ctx.fillStyle='#061420';ctx.fillRect(x,y,110,160);
  ctx.drawImage(ARNS[i],150,40,360,200,x+3,y+3,104,58);ctx.strokeStyle='#000';ctx.strokeRect(x+3.5,y+3.5,103,57);
  txt(Wd.n,x+55,y+67,8,Wd.c,'center');wrap(Wd.sub,13).slice(0,2).forEach((l,j)=>txt(l,x+55,y+79+j*9,8,'#9ab8c4','center'));
  if(sel.gm==='waves'){txt('BOSSE',x+55,y+104,8,'#7a8a94','center');Wd.boss.forEach((b,j)=>txt(MT[b].sn,x+55,y+115+j*10,8,'#ffb0a0','center'))}
  if(hv)txt(tick%40<28?'GEWAEHLT':'',x+55,y+144,8,'#f0d080','center')}}
function stepWorlds(online){const can=!online||NET.role==='host';
 if(clickR(6,250,80,16)||anyP(['Escape'])){if(online&&!can){quitToMenu();return}sel.wsel=false;if(!online)sel.lock=[false,false,false];sfx('tick');broadcastLobby();return}
 if(!can)return;let w=sel.world;
 if(anyP(['KeyA','ArrowLeft']))w=(w+3)%4;if(anyP(['KeyD','ArrowRight']))w=(w+1)%4;
 for(let i=0;i<4;i++)if(clickR(WX(i)-2,70,114,170)){if(w===i)return doStart();w=i}
 if(w!==sel.world){sel.world=w;sfx('tick');broadcastLobby()}
 if(sel.gm==='waves'&&clickR(online?208:150,250,180,16)){sel.diff=(sel.diff+1)%3;sfx('tick');broadcastLobby()}
 if(clickR(394,250,80,16)||anyP(['Enter','KeyF','Space']))doStart()}
function goStart(){if(sel.gm!=='duel'){sel.wsel=true;sfx('select');broadcastLobby();djSay('Welche Welt? Ich tipp auf Atlantis... oder doch Vulkan?')}else doStart()}


// --- Seltenheiten + Upgrades (stapeln sich)
const RAR=[{n:'GEWOEHNLICH',c:'#b8c4cc',m:1},{n:'SELTEN',c:'#4fa8ff',m:2.2},{n:'EPISCH',c:'#c060ff',m:4},{n:'MYTHISCH',c:'#ff4060',m:6.5},{n:'LEGENDAER',c:'#ffc020',m:10}];
const UPG=[
 {k:'hp',n:'LEBEN',b:4,u:'%',c:'#ff5a6a',sym:'+',d:'Mehr maximales Leben'},
 {k:'spd',n:'TEMPO',b:3,u:'%',c:'#5fe0a0',sym:'>',d:'Schneller laufen'},
 {k:'dmg',n:'SCHADEN',b:4,u:'%',c:'#ff9a3a',sym:'!',d:'Mehr Schaden'},
 {k:'as',n:'ANGRIFFSTEMPO',b:4,u:'%',c:'#ffd040',sym:'>>',d:'Schneller zuschlagen'},
 {k:'crit',n:'KRIT-CHANCE',b:3,u:'%',c:'#ff3030',sym:'*',d:'Chance auf kritischen Treffer'},
 {k:'critd',n:'KRIT-SCHADEN',b:12,u:'%',c:'#ff7070',sym:'**',d:'Krits treffen haerter'},
 {k:'light',n:'BLITZKETTE',b:4,u:'%',c:'#9fd8ff',sym:'Z',d:'Chance: Blitz springt ueber'},
 {k:'ls',n:'LEBENSRAUB',b:1.5,u:'%',c:'#e0304a',sym:'V',d:'Heilt bei Schaden'},
 {k:'regen',n:'REGENERATION',b:.6,u:'/s',c:'#7dff9a',sym:'+',d:'Heilt jede Sekunde'},
 {k:'range',n:'REICHWEITE',b:4,u:'%',c:'#c0a0ff',sym:'<>',d:'Groessere Angriffe'},
 {k:'coin',n:'MUENZREGEN',b:6,u:'%',c:'#ffd040',sym:'$',d:'Mehr Muenzen'},
 {k:'armor',n:'RUESTUNG',b:3,u:'%',c:'#a0b8c8',sym:'#',d:'Weniger Schaden nehmen'},
 {k:'cdr',n:'ABKLINGZEIT',b:4,u:'%',c:'#7a8aff',sym:'@',d:'Spezial schneller bereit'},
 {k:'aura',n:'FLAMMENAURA',b:4,u:'/s',c:'#ff6020',sym:'^',d:'Feuerring verbrennt Gegner'},
 {k:'poison',n:'GIFTKLINGE',b:5,u:'%',c:'#5aff6a',sym:'~',d:'Chance: Gift ueber Zeit'},
 {k:'frost',n:'FROSTSCHLAG',b:3,u:'%',c:'#bfefff',sym:'o',d:'Chance: Gegner einfrieren'},
 {k:'double',n:'DOPPELSCHLAG',b:4,u:'%',c:'#ffe0a0',sym:'2x',d:'Chance: Treffer doppelt'},
 {k:'boom',n:'EXPLOSION',b:6,u:'%',c:'#ff8a30',sym:'O',d:'Gegner explodieren beim Tod'},
 {k:'thorns',n:'DORNEN',b:15,u:'%',c:'#a0c060',sym:'^^',d:'Wirft Schaden zurueck'},
 {k:'shade',n:'SCHATTENRUF',b:1,u:'',c:'#a060ff',sym:'S',d:'Schattenkrieger alle paar Schlaege'},
 {k:'orbit',n:'KLINGENRING',b:1,u:'',c:'#d0d8ff',sym:'O',d:'Klingen kreisen um dich'},
 {k:'exec',n:'HINRICHTUNG',b:3,u:'%',c:'#c02030',sym:'X',d:'Toetet Gegner mit wenig Leben sofort'},
 {k:'xp',n:'WEISHEIT',b:8,u:'%',c:'#c9a2ff',sym:'XP',d:'Mehr Erfahrung pro Kill'},
 {k:'dashd',n:'STURMLAUF',b:10,u:'',c:'#9fe8ff',sym:'>>',d:'Dash verletzt Gegner im Weg'},
 {k:'falcon',n:'GEISTERFALKE',b:1,u:'',c:'#7fffd4',sym:'F',d:'Geisterfalken jagen Gegner'},
 {k:'guard',n:'SCHUTZGEIST',b:1,u:'',c:'#ffe080',sym:'G',d:'Regelmaessig ein Schutzschild'},
 {k:'meteor',n:'METEORREGEN',b:1,u:'',c:'#ff5020',sym:'M',d:'Meteore fallen auf Gegner',leg:true},
 {k:'hole',n:'SCHWARZES LOCH',b:1,u:'',c:'#8040ff',sym:'@',d:'Saugt Gegner ein und zerquetscht sie',leg:true},
 {k:'phoenix',n:'PHOENIX',b:1,u:'',c:'#ffb020',sym:'P',d:'Einmal wieder auferstehen',leg:true}];
const CAP={crit:.8,light:.9,armor:.6,cdr:.6,poison:.9,frost:.5,double:.6,boom:1,exec:.3};
const upVal=ch=>{const U=UPG[ch.i];if(U.leg)return 1;const v=U.b*RAR[ch.r].m;return U.k==='regen'?Math.round(v*10)/10:Math.round(v)};
const upTxt=ch=>{const U=UPG[ch.i];return U.leg?'+1':'+'+upVal(ch)+U.u};
// --- Entwicklungen: Level 5 und Level 10, je 2 Wege
const EVO=[
 [[{n:'STURMBRECHER',d:'Schildsturm laenger, breiter, +30% Schaden',look:{acc:'#2a6aff',cape:'#1a2a6a',wg:'#6ab0ff'}},{n:'BOLLWERK',d:'Nach dem Sturm: Schild, -60% Schaden',look:{col:'#c8b070',wg:'#ffd060'}}],
  [{n:'ORDENSANSTURM',d:'Sturm endet mit heiliger Druckwelle',look:{mark:'halo',glow:'#fff0a0',wings:true}},{n:'UNZERBRECHLICH',d:'Sturm friert ein, 40% kuerzere Abklingzeit',look:{spikes:true,glow:'#ff4040',mark:'eyes',sc:1.08}}]],
 [[{n:'NACHBEBEN',d:'Erdbeben schlaegt zweimal zu',look:{acc:'#40c0ff',wg:'#80e0ff'}},{n:'WEITES BEBEN',d:'Erdbeben-Radius +50%',look:{col:'#8a7a6a',fur:true,wg:'#ffa040'}}],
  [{n:'ERDSPALTE',d:'Hinterlaesst brennende Erdspalten',look:{mark:'flames',glow:'#ff6020'}},{n:'TITAN',d:'Brakk wird riesig, Beben +60% Schaden',look:{mark:'crown',glow:'#ffd060',sc:1.15}}]],
 [[{n:'WIRBELSTURM',d:'Wirbel laenger und zieht Gegner an',look:{acc:'#4ad0ff',wg:'#9ff0ff'}},{n:'BLUTKLINGE',d:'Jeder Wirbeltreffer heilt dich',look:{acc:'#ff2020',wg:'#ff3030',cape:'#5a0a0a'}}],
  [{n:'TORNADO',d:'Riesiger, schneller Wirbel',look:{mark:'eyes',glow:'#9ff0ff'}},{n:'BERSERKER',d:'Wirbel macht +80% Schaden',look:{mark:'flames',glow:'#ff2020',sc:1.06}}]],
 [[{n:'DOPPELSCHATTEN',d:'Springt zu 2 Gegnern nacheinander',look:{acc:'#a060ff',wg:'#c080ff'}},{n:'GIFTKLINGE',d:'Schattensprung vergiftet das Ziel',look:{acc:'#3ddc84',wg:'#5aff8a'}}],
  [{n:'SCHATTENKETTE',d:'Springt zu 4 Gegnern',look:{mark:'eyes',glow:'#8030ff',cape:'#1a0a2a'}},{n:'TODESMARKE',d:'Krit x4, richtet Gegner unter 20% hin',look:{mark:'flames',glow:'#ff2040',col:'#1e1620'}}]],
 [[{n:'DREIZACK',d:'Wirft 3 Frostspeere',look:{acc:'#4fd0ff',wg:'#bff4ff'}},{n:'PERMAFROST',d:'Laenger eingefroren, Eis zerspringt',look:{col:'#a8d8f0',wg:'#ffffff'}}],
  [{n:'SPEERHAGEL',d:'Wirft 5 Frostspeere',look:{mark:'crown',glow:'#9fe8ff',cape:'#2a4a6a'}},{n:'EISSTURM',d:'Speer explodiert zu einer Frostnova',look:{mark:'halo',glow:'#e0faff',fur:true,sc:1.05}}]],
 [[{n:'LEGION',d:'Ruft 2 Knechte, bis zu 4 im Feld',look:{acc:'#7dffb0',wg:'#3ddc84'}},{n:'KNOCHENRITTER',d:'Groesserer Knecht mit Schwert und Schild',look:{col:'#5a5448',spikes:true,wg:'#3ddc84'}}],
  [{n:'TOTENHEER',d:'Ruft 3 Knechte, bis zu 6 im Feld',look:{mark:'crown',glow:'#3ddc84',cape:'#0a2a10'}},{n:'KNOCHENGIGANT',d:'Ein riesiger Skelett-Gigant mit Axt',look:{mark:'flames',glow:'#7dff9a',sc:1.08}}]],
 [[{n:'BLUTRAUSCH',d:'Blutwirbel laenger, mehr Treffer',look:{acc:'#ff4060',wg:'#ff3050'}},{n:'VAMPIRKUSS',d:'Blutwirbel heilt doppelt',look:{col:'#4a1020',cape:'#2a0010',wg:'#c02040'}}],
  [{n:'BLUTSTURM',d:'Wirbel endet mit Klingenexplosion',look:{mark:'flames',glow:'#ff2040'}},{n:'UNSTERBLICH',d:'Unverwundbar im Wirbel, +5% Lebensraub',look:{wings:true,mark:'crown',glow:'#ffd040'}}]],
 [[{n:'LICHTREGEN',d:'5 Lichtkugeln statt 3',look:{acc:'#fff2a0',wg:'#fff2a0'}},{n:'HEILIGES FEUER',d:'Kugeln explodieren beim Treffer',look:{acc:'#ff9a40',wg:'#ffb060'}}],
  [{n:'ENGELSCHOR',d:'8 Kugeln, springen weiter',look:{mark:'halo',glow:'#fff8c0'}},{n:'ERZENGEL',d:'Kugeln +30% Schaden und heilen Team',look:{col:'#e8d090',mark:'halo',glow:'#ffd040',sc:1.06}}]],
 [[{n:'STURMKUGELN',d:'5 Kugelblitze statt 3',look:{acc:'#9fe8ff',wg:'#9fe8ff'}},{n:'EXPLOSIVLADUNG',d:'Kugelblitze explodieren beim Treffer',look:{acc:'#ffb040',glow:'#ffb040'}}],
  [{n:'GEWITTERFRONT',d:'8 Kugeln, springen weiter',look:{mark:'eyes',glow:'#9fe8ff',orbs:'#bfefff'}},{n:'HEILSTROM',d:'Kugeln +30% Schaden und heilen Team',look:{mark:'halo',glow:'#7dff9a',sc:1.05}}]],
 [[{n:'WURZELNETZ',d:'Trifft bis zu 5 Gegner',look:{acc:'#c0ff60',wg:'#c0ff60'}},{n:'EISENWURZEL',d:'Gegner bleiben laenger gefangen',look:{col:'#5a4a2a',fur:true}}],
  [{n:'NACHWUCHS',d:'Wurzeln brechen ein zweites Mal hervor',look:{mark:'flames',glow:'#9ae04a'}},{n:'LEBENSBAUM',d:'Jeder Treffer heilt dich',look:{mark:'halo',glow:'#c0ff60',sc:1.05}}]],
 [[{n:'ORKAN',d:'Groesserer, laengerer Wirbelsturm',look:{acc:'#9ff0ff',wg:'#9ff0ff'}},{n:'ZWILLINGSSTURM',d:'Zwei Wirbelstuerme auf einmal',look:{col:'#c8e0f0',cape:'#4a8aa0'}}],
  [{n:'STURMBRUCH',d:'Wirbelsturm explodiert am Ende',look:{mark:'eyes',glow:'#bff4ff'}},{n:'SUCHWIND',d:'Wirbelsturm verfolgt Gegner',look:{wings:true,glow:'#e0f8ff'}}]],
 [[{n:'STAMPEDE',d:'Ansturm laenger, breiter, +30% Schaden',look:{acc:'#ffb040',wg:'#ffb040'}},{n:'PANZERHORN',d:'Nach dem Ansturm: Schild, -60% Schaden',look:{col:'#6a6a60',spikes:true}}],
  [{n:'ERDBRECHER',d:'Ansturm endet mit Druckwelle',look:{mark:'flames',glow:'#ff8020'}},{n:'FROSTHORN',d:'Ansturm friert ein, 40% kuerzere Abklingzeit',look:{mark:'eyes',glow:'#9fe8ff',sc:1.05}}]]];

// --- Entwicklungen Stufe 3 (Level 17) und Stufe 4 (Level 23)
const EVO_HI=[
 [[{n:'KREUZRITTER',d:'+25% Schaden, +8% Krit',fx:{dmg:1.25,crit:.08},look:{col:'#d8d8e8',acc:'#ffd040',cape:'#8a1010',wg:'#ffe080',mark:'halo',glow:'#ffe080'}},{n:'EISENWALL',d:'+35% Leben, +12% Ruestung',fx:{hp:1.35,armor:.12},look:{col:'#6a7480',spikes:true,acc:'#40a0ff',wg:'#80c0ff',mark:'eyes',glow:'#40a0ff'}}],
  [{n:'HIMMELSRICHTER',d:'Schildsturm loest doppelt aus, +20% Schaden',fx:{dmg:1.2},pas:'echo',look:{wings:true,mark:'halo',glow:'#fff0a0',orbs:'#fff0a0',sigil:'#ffd040',sc:1.08,col:'#f0e6c8',acc:'#ffd040',wg:'#fff2a0'}},{n:'ORDENSTITAN',d:'Alle 4s heilige Druckwelle, +25% Leben',fx:{hp:1.25},pas:'nova',look:{sc:1.1,mark:'crown',glow:'#40a0ff',sigil:'#40a0ff',horns:'#c8d8e8',col:'#4a5a70',spikes:true,wg:'#80c0ff'}}]],
 [[{n:'MAGMAFAUST',d:'+30% Schaden',fx:{dmg:1.3},look:{acc:'#ff6020',wg:'#ff8040',glow:'#ff5010',mark:'flames'}},{n:'STEINHAUT',d:'+40% Leben, +10% Ruestung',fx:{hp:1.4,armor:.1},look:{col:'#7a7a70',spikes:true,fur:true,glow:'#c0b090',mark:'eyes'}}],
  [{n:'VULKANKOENIG',d:'Alle 4s Feuer-Druckwelle, +20% Schaden',fx:{dmg:1.2},pas:'nova',look:{sc:1.06,mark:'flames',glow:'#ff4010',sigil:'#ff6020',horns:'#2a1a10',col:'#3a2a20',acc:'#ff6020',wg:'#ff8040'}},{n:'BERGRIESE',d:'Erdbeben loest doppelt aus, +20% Leben',fx:{hp:1.2},pas:'echo',look:{sc:1.1,mark:'crown',glow:'#ffd060',sigil:'#c0a060',fur:true,col:'#8a7a5a',orbs:'#c0a060'}}]],
 [[{n:'SCHLAECHTER',d:'+20% Angriffstempo, +15% Schaden',fx:{as:1.2,dmg:1.15},look:{acc:'#ff2020',wg:'#ff4040',mark:'eyes',glow:'#ff2020',cape:'#3a0505'}},{n:'STURMHUENE',d:'+30% Reichweite, +25% Leben',fx:{range:1.3,hp:1.25},look:{acc:'#4ad0ff',wg:'#9ff0ff',fur:true,glow:'#4ad0ff',mark:'eyes'}}],
  [{n:'KRIEGSGOTT',d:'Wirbel loest doppelt aus, +10% Lebensraub',fx:{ls:.1},pas:'echo',look:{sc:1.08,horns:'#e0d8c0',mark:'flames',glow:'#ff2020',sigil:'#ff2020',orbs:'#ff6040'}},{n:'GEWITTERFUERST',d:'Alle 3s schlagen Blitze ein',fx:{as:1.1},pas:'storm',look:{sc:1.08,horns:'#9ff0ff',mark:'eyes',glow:'#9ff0ff',orbs:'#bfefff',sigil:'#4ad0ff',wg:'#bfefff'}}]],
 [[{n:'NACHTKLINGE',d:'+15% Krit, +50% Krit-Schaden',fx:{crit:.15,critd:.5},look:{col:'#140e1e',acc:'#a060ff',wg:'#c080ff',mark:'eyes',glow:'#8030ff'}},{n:'PHANTOM',d:'+20% Tempo, +15% Ruestung',fx:{spd:1.2,armor:.15},look:{acc:'#60e0ff',wg:'#9ff0ff',glow:'#60e0ff',cape:'#0a1a2a',mark:'eyes'}}],
  [{n:'SCHATTENFUERST',d:'Schattensprung doppelt, +20% Schaden',fx:{dmg:1.2},pas:'echo',look:{sc:1.05,horns:'#2a1a3a',mark:'eyes',glow:'#a040ff',orbs:'#a040ff',sigil:'#6020c0',cape:'#0a0014'}},{n:'SEELENJAEGER',d:'Alle 3s Seelenblitze, +10% Krit',fx:{crit:.1},pas:'storm',look:{sc:1.05,mark:'flames',glow:'#40ffd0',orbs:'#40ffd0',sigil:'#20a090',wings:true}}]],
 [[{n:'GLETSCHERSPEER',d:'+25% Schaden, +15% Reichweite',fx:{dmg:1.25,range:1.15},look:{acc:'#4fd0ff',wg:'#e0faff',mark:'eyes',glow:'#9fe8ff'}},{n:'FROSTPANZER',d:'+35% Leben, +10% Ruestung',fx:{hp:1.35,armor:.1},look:{col:'#a8d8f0',fur:true,spikes:true,glow:'#bff4ff',mark:'eyes'}}],
  [{n:'WINTERKOENIG',d:'Speerwurf doppelt, +15% Schaden',fx:{dmg:1.15},pas:'echo',look:{sc:1.08,mark:'crown',horns:'#e0faff',glow:'#9fe8ff',orbs:'#e0faff',sigil:'#4fa0ff',cape:'#1a3a5a'}},{n:'BLIZZARD',d:'Alle 4s Frostnova, +20% Leben',fx:{hp:1.2},pas:'nova',look:{sc:1.06,mark:'halo',glow:'#e0faff',wings:true,sigil:'#bff4ff',fur:true}}]],
 [[{n:'KNOCHENFUERST',d:'+30% Schaden',fx:{dmg:1.3},look:{col:'#1a1a14',acc:'#7dff9a',mark:'eyes',glow:'#3ddc84',spikes:true}},{n:'SEUCHENBRINGER',d:'+15% Abklingzeit, +2 Leben/s',fx:{cdr:.15,regen:2},look:{acc:'#a0ff40',wg:'#c0ff60',glow:'#a0ff40',cape:'#1a2a05',mark:'eyes'}}],
  [{n:'LICHGOTT',d:'Beschwoerung doppelt, +15% Schaden',fx:{dmg:1.15},pas:'echo',look:{sc:1.08,mark:'crown',horns:'#d8cfb0',glow:'#3ddc84',orbs:'#7dff9a',sigil:'#3ddc84',cape:'#051a0a'}},{n:'SEELENSTURM',d:'Alle 3s Seelenblitze',fx:{cdr:.1},pas:'storm',look:{sc:1.06,mark:'flames',glow:'#a0ff40',orbs:'#c0ff60',sigil:'#5a9a2a',wings:true}}]],
 [[{n:'BLUTSAENGERIN',d:'+6% Lebensraub, +15% Schaden',fx:{ls:.06,dmg:1.15},look:{acc:'#ff2040',wg:'#ff3050',mark:'eyes',glow:'#ff2040'}},{n:'DORNENROSE',d:'+40% Dornen, +25% Leben',fx:{thorns:.4,hp:1.25},look:{col:'#3a0a1a',spikes:true,acc:'#c02060',glow:'#c02060',mark:'eyes'}}],
  [{n:'BLUTGOETTIN',d:'Blutwirbel doppelt, +10% Schaden',fx:{dmg:1.1},pas:'echo',look:{sc:1.06,wings:true,mark:'crown',glow:'#ff2040',orbs:'#ff4060',sigil:'#a01020'}},{n:'NACHTMONDIN',d:'Alle 4s Blutnova, +4% Lebensraub',fx:{ls:.04},pas:'nova',look:{sc:1.06,horns:'#3a0010',mark:'flames',glow:'#c02060',sigil:'#ff2040',orbs:'#ff90b0'}}]],
 [[{n:'SONNENSCHWINGE',d:'+25% Schaden, +10% Krit',fx:{dmg:1.25,crit:.1},look:{acc:'#ffd040',wg:'#fff2a0',mark:'halo',glow:'#ffd040'}},{n:'HEILIGER SCHILD',d:'+30% Leben, +3 Leben/s',fx:{hp:1.3,regen:3},look:{col:'#e8e0d0',acc:'#80c0ff',glow:'#80c0ff',mark:'halo'}}],
  [{n:'SERAPHIM',d:'Lichtkugeln doppelt, +15% Schaden',fx:{dmg:1.15},pas:'echo',look:{sc:1.08,mark:'halo',glow:'#fff8c0',orbs:'#fff2a0',sigil:'#ffd040',col:'#f0e8d0'}},{n:'GOETTLICHER ZORN',d:'Alle 3s Himmelsblitze',fx:{crit:.05},pas:'storm',look:{sc:1.08,mark:'crown',glow:'#80c0ff',orbs:'#bfefff',sigil:'#80c0ff'}}]],
 [[{n:'BLITZFAUST',d:'+25% Schaden, +10% Krit',fx:{dmg:1.25,crit:.1},look:{acc:'#9fe8ff',mark:'eyes',glow:'#9fe8ff',wg:'#9fe8ff'}},{n:'FARADAY-PANZER',d:'+35% Leben, +12% Ruestung',fx:{hp:1.35,armor:.12},look:{col:'#6a7488',spikes:true,glow:'#ffd040',mark:'eyes'}}],
  [{n:'DONNERGOTT',d:'Kugelblitz doppelt, +20% Schaden',fx:{dmg:1.2},pas:'echo',look:{sc:1.08,mark:'crown',glow:'#9fe8ff',orbs:'#bfefff',sigil:'#9fe8ff',horns:'#ffd040'}},{n:'STURMHERZ',d:'Alle 3s Blitzeinschlaege',fx:{as:1.1},pas:'storm',look:{sc:1.06,mark:'eyes',glow:'#ffd040',orbs:'#ffe080',sigil:'#ffd040',wings:true}}]],
 [[{n:'DORNENHAUT',d:'+30% Leben, +3 Leben/s',fx:{hp:1.3,regen:3},look:{spikes:true,glow:'#9ae04a',mark:'eyes'}},{n:'GIFTBLUETE',d:'+25% Schaden, +10% Krit',fx:{dmg:1.25,crit:.1},look:{acc:'#d040ff',wg:'#d040ff',glow:'#d040ff',mark:'eyes'}}],
  [{n:'WELTENBAUM',d:'Alle 4s Wurzel-Druckwelle',fx:{hp:1.2},pas:'nova',look:{sc:1.08,horns:'#6a4a2a',mark:'crown',glow:'#9ae04a',sigil:'#7aca3a',orbs:'#c0ff60'}},{n:'WALDGEIST',d:'Wurzelfalle doppelt, +15% Schaden',fx:{dmg:1.15},pas:'echo',look:{sc:1.06,wings:true,mark:'halo',glow:'#c0ff60',sigil:'#9ae04a'}}]],
 [[{n:'WINDKLINGE',d:'+20% Angriffstempo, +15% Schaden',fx:{as:1.2,dmg:1.15},look:{wg:'#e0f8ff',glow:'#bff4ff',mark:'eyes'}},{n:'NEBELTAENZERIN',d:'+20% Tempo, +15% Ruestung',fx:{spd:1.2,armor:.15},look:{cape:'#e0f0ff',glow:'#e0f8ff',mark:'eyes'}}],
  [{n:'STURMKOENIGIN',d:'Wirbelsturm doppelt, +15% Schaden',fx:{dmg:1.15},pas:'echo',look:{sc:1.05,wings:true,mark:'crown',glow:'#bff4ff',orbs:'#e0f8ff',sigil:'#9ff0ff'}},{n:'HIMMELSZORN',d:'Alle 3s schlagen Blitze ein',fx:{crit:.1},pas:'storm',look:{sc:1.05,mark:'halo',glow:'#ffffff',orbs:'#bfefff',sigil:'#bff4ff'}}]],
 [[{n:'URBESTIE',d:'+30% Schaden',fx:{dmg:1.3},look:{fur:true,glow:'#ff8020',mark:'eyes'}},{n:'STEINHORN',d:'+40% Leben, +10% Ruestung',fx:{hp:1.4,armor:.1},look:{col:'#7a7a6a',spikes:true,glow:'#c0b090',mark:'eyes'}}],
  [{n:'STEPPENKOENIG',d:'Alle 4s Beben-Druckwelle, +20% Schaden',fx:{dmg:1.2},pas:'nova',look:{sc:1.06,mark:'crown',glow:'#ffb040',sigil:'#c0a040'}},{n:'BESTIENGOTT',d:'Ansturm doppelt, +20% Leben',fx:{hp:1.2},pas:'echo',look:{sc:1.08,mark:'flames',glow:'#ff4010',horns:'#e0d8c0',orbs:'#ffb040',sigil:'#ff6020'}}]]];

EVO.forEach((e,i)=>e.push(...EVO_HI[i]));
const EVOLV=[5,10,17,23];
function applyEvoFx(p,E){const st=p.st,f=E.fx||{};for(const k in f){const v=f[k];
  if(k==='hp'){st.hp*=v;recalcHP(p)}else if(k==='dmg'||k==='as'||k==='spd'||k==='range')st[k]*=v;
  else if(k in CAP)st[k]=Math.min(CAP[k],st[k]+v);else st[k]+=v}
 if(E.pas)p.pas=E.pas}
function evoCol(p){for(let t=3;t>=0;t--)if(p.evo[t]>=0){const L=EVO[p.ci][t][p.evo[t]].look;return L.glow||L.wg||'#c080ff'}return'#c080ff'}
function updUpg2(p,C){const st=p.st,V=Wv;if(V.phase!=='fight')return;
 if(st.orbit>0){const n=st.orbit;for(let i=0;i<n;i++){const a=V.frame*.08+i*Math.PI*2/n,bx=p.x+Math.cos(a)*26,by=p.y+Math.sin(a)*14;
  for(const m of V.M)if(m.act!=='die'&&!(m.obT>V.frame)&&Math.hypot(m.x-bx,(m.y-by)*1.25)<MT[m.t].r+6){m.obT=V.frame+20;hitMon(p,m,5+n*1.5,{kb:1,chain:true,col:'#d0d8ff',sx:p.x,sy:p.y})}}}
 if(st.falcon>0&&++p.falT>=Math.max(24,84-st.falcon*14)){p.falT=0;const m=nearestMon(p,200);if(m){hitMon(p,m,13,{chain:true,col:'#7fffd4',kb:1.5});ev({k:'streak',a:[p.x,p.y-48],b:[m.x,m.y-MT[m.t].h*.5],c:'#7fffd4'})}}
 if(st.guard>0&&++p.grdT>=Math.max(240,780-st.guard*120)){p.grdT=0;p.shield=Math.max(p.shield,100);ev({k:'ring',x:p.x,y:p.y,r:26,c:'#ffe080'});ev({k:'sfx',s:'block'})}
 if(st.hole>0&&++p.holT>=Math.max(300,660-st.hole*120)){p.holT=0;const al=V.M.filter(m=>m.act!=='die');if(al.length){const m=al[Math.random()*al.length|0];V.proj.push({t:'hole',x:m.x,y:m.y,vx:0,vy:0,age:0,o:p.slot,dmg:10+V.wave*1.2});ev({k:'sfx',s:'magic'})}}}
function updPassive(p,C){if(p.echo>0&&--p.echo===0&&!p.down)coopSpecial(p);
 if(!p.pas||Wv.phase!=='fight')return;p.pasT=(p.pasT||0)+1;const col=evoCol(p);
 if(p.pas==='nova'&&p.pasT>=240){p.pasT=0;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<78+MT[m.t].r)hitMon(p,m,32*C.str,{kb:3,chain:true,col});
  ev({k:'ring',x:p.x,y:p.y,r:78,c:col});ev({k:'ring',x:p.x,y:p.y,r:50,c:'#ffffff'});ev({k:'puff',x:p.x,y:p.y-12,c:col,n:22});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'})}
 if(p.pas==='storm'&&p.pasT>=180){p.pasT=0;const al=Wv.M.filter(m=>m.act!=='die'&&dist(p,m)<190).sort(()=>Math.random()-.5).slice(0,3);
  for(const m of al){hitMon(p,m,26*C.str,{chain:true,col,kb:1});ev({k:'zap',p:[[m.x+rnd(-10,10),m.y-90],[m.x,m.y-T0(m)]],c:col})}if(al.length)ev({k:'sfx',s:'zap'})}}
const T0=m=>MT[m.t].h*.5;
function lookC(ci,evo){const C=CHARS[ci];if(!evo||evo.every(v=>v<0))return C;const c=Object.assign({},C);
 for(let t=0;t<evo.length;t++)if(evo[t]>=0){const L=EVO[ci][t][evo[t]].look;for(const k in L){if(k==='sc')c.scale*=L.sc;else c[k]=L[k]}}return c}
const SKELK={scale:.95,helm:'skull',weapon:'sword',shield:'kite',col:'#5a5448',acc:'#3ddc84',pa:2.4,sex:'m',skin:'#d6cfb5',spikes:true};
const SKELG={scale:1.3,helm:'skull',weapon:'axe',col:'#3a3a34',acc:'#3ddc84',pa:3.6,sex:'m',skin:'#e0d8c0',spikes:true,glow:'#3ddc84'};
const TRSW={scale:.62,helm:'nasal',weapon:'sword',col:'#7a6a50',leg:'#3a3020',acc:'#d4b050',pa:1.6,sex:'m'},TRMG={scale:.7,helm:'hood',weapon:'staff',col:'#3a4aa0',leg:'#1a2050',acc:'#9fe8ff',pa:1.6,sex:'f'},TRSH={scale:.62,helm:'greathelm',weapon:'sword',shield:'kite',col:'#8a8a90',leg:'#3a3a40',acc:'#d4b050',pa:2.4,sex:'m'};
const ALLY={sword:{C:TRSW,k:.95,dmg:10,cd:36,reach:20,troop:1},mage:{C:TRMG,k:.95,dmg:0,cd:150,reach:90,troop:1,mage:1},shieldm:{C:TRSH,k:.95,dmg:6,cd:50,reach:18,troop:1,tank:1},pet:{C:SKEL,k:1,dmg:0,cd:99,reach:0},skel:{C:SKEL,k:.9,dmg:8,cd:45,reach:24},knight:{C:SKELK,k:.9,dmg:18,cd:40,reach:28},giant:{C:SKELG,k:.9,dmg:35,cd:55,reach:36,cleave:true},shadow:{C:SHADOWC,k:.85,dmg:10,cd:32,reach:24,alpha:.75}};
const BREAK=1500;
let Wv=null,upgSel=0,localPicked=-1,localEvo='',statT=0,boomDepth=0;
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.25);
const towerCost=p=>25+p.towers*15;
const xpNeed=l=>40+l*30;
const vis=(p,k)=>p.st?p.st[k]:(p[k]||0);
function mkWP(slot,ci){const C=CHARS[ci],hp=Math.round(C.hp*1.2);return{slot,ci,x:190+slot*50,y:200,f:1,aim:0,hp,maxhp:hp,base:hp,act:'idle',at:0,mv:null,
 cd:0,cdm:1,dcd:0,dash:0,dashA:0,dashD:1,dashS:5.2,tapK:'',tapT:-99,inv:0,flash:0,coins:0,earned:0,dmg:0,kills:0,towers:0,built:0,down:false,rv:0,gone:false,
 lvl:1,xp:0,evo:[-1,-1,-1,-1],evoQ:[],stk:{},shield:0,after:0,metT:0,hitN:0,
 st:{hp:1,spd:1,dmg:1,as:1,crit:.05,critd:0,light:0,ls:0,regen:0,range:1,coin:1,armor:0,cdr:0,aura:0,poison:0,frost:0,double:0,boom:0,thorns:0,meteor:0,phoenix:0,shade:0,orbit:0,exec:0,xp:0,dashd:0,falcon:0,guard:0,hole:0},falT:0,grdT:0,holT:0,cd2:0,cd2m:1,invis:0,ups:[],choices:null,picked:true,rush:null,spin:0,auraT:0}}
function startWaves(chars,present,df=1,wd=0){
 ARENA.x0=18;ARENA.x1=462;ARENA.y0=102;ARENA.y1=262;
 Wv={df,world:wd||0,P:[0,1,2].map(s=>present[s]?mkWP(s,chars[s]):null),M:[],proj:[],tw:[],al:[],wave:0,phase:'intro',pt:0,bt:BREAK,q:[],spT:0,banner:'',bsub:'',frame:0,mid:0,np:present.filter(Boolean).length,over:null,qn:0};
 parts=[];texts=[];fxs=[];localPicked=-1;localEvo='';scene='waves';if(NET.role!=='guest')nextWave();
}
function buildWave(n){const D=DIFF[Wv.df??1],pool=Object.values(MT).filter(t=>!t.boss&&(t.w||0)===(Wv.world||0)&&n>=t.from-(Wv.df===2?1:0)),q=[];let b=(5+n*3.2)*D.cnt;
 while(b>0){const t=pool[Math.random()*pool.length|0];q.push(t.k);b-=t.cost}q.sort(()=>Math.random()-.5);if(n%5===0)q.unshift(WORLDS[Wv.world||0].boss[(n/5)%2?0:1]);return q}
function nextWave(){const V=Wv;V.wave++;for(const p of V.P)if(p)p.buf=null;V.phase='intro';V.pt=0;V.q=buildWave(V.wave);V.spT=0;V.banner='WELLE '+V.wave;V.bsub=V.wave%5===0?'BOSS: '+MT[WORLDS[V.world||0].boss[(V.wave/5)%2?0:1]].n.toUpperCase():V.wave===1?WORLDS[V.world||0].n+' - '+WORLDS[V.world||0].sub.toUpperCase():'';ev({k:'sfx',s:'wave'})}
function spawnMon(t){const T=MT[t],V=Wv,n=V.wave;let x,y;const g=Math.random()*3|0;
 if(T.boss){x=240;y=122}else if(g===0){x=12;y=178+rnd(-25,25)}else if(g===1){x=468;y=178+rnd(-25,25)}else{x=240+rnd(-18,18);y=104}
 const D=DIFF[V.df??1],el=!T.boss&&Math.random()<D.elite+(D.elite?n*.004:0),hp=T.hp*(1+(n-1)*.2)*(1+.6*(V.np-1))*D.hp*(el?2.5:1);
 V.M.push({id:++V.mid,t,x,y,vx:0,vy:0,hp,maxhp:hp,f:x<240?1:-1,act:'walk',at:0,cd:30+rnd(0,40),frz:0,flash:0,dm:(1+(n-1)*.09)*D.dmg*(el?1.35:1),sp:(1+Math.min(.5,(n-1)*.025))*D.spd,sumT:0,ps:null,el:el?1:0,bm:0});
 ev({k:'puff',x,y:y-6,c:T.boss?(T.bar||'#ff70b0'):WORLDS[V.world||0].c,n:T.boss?40:10});if(T.boss){ev({k:'sfx',s:'roar'});ev({k:'shake',v:10})}}
function recalcHP(p){const nm=Math.round(p.base*p.st.hp*(1+.04*(p.lvl-1)));p.hp+=nm-p.maxhp;p.maxhp=nm}
function gainXP(p,v){if(!p||p.gone)return;p.xp+=v*(1+(p.st.xp||0));while(p.lvl<30&&p.xp>=xpNeed(p.lvl)){p.xp-=xpNeed(p.lvl);p.lvl++;levelUp(p)}}
function levelUp(p){recalcHP(p);p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.2);
 ev({k:'num',x:p.x,y:p.y-62,v:'LEVEL '+p.lvl+'!',c:'#ffd040',b:true});ev({k:'ring',x:p.x,y:p.y,r:40,c:'#ffd040'});ev({k:'puff',x:p.x,y:p.y-10,c:'#ffe080',n:16});ev({k:'sfx',s:'lvl'});
 const ti=EVOLV.indexOf(p.lvl);if(ti>=0)p.evoQ.push(ti);const t2=EVOLV2.indexOf(p.lvl);if(t2>=0)p.evoQ.push(4+t2)}
function chooseEvo(slot,i){const p=Wv&&Wv.P[slot];if(!p||!p.evoQ.length||(i!==0&&i!==1))return;if(p.evoQ[0]>=4){const t=p.evoQ.shift()-4;p.e2=p.e2||[-1,-1,-1,-1];p.e2[t]=i;const E=S2E(p.ci,t,i);
  ev({k:'num',x:p.x,y:p.y-62,v:E.n+'!',c:S2[p.ci].c,b:true});ev({k:'ring',x:p.x,y:p.y,r:50,c:S2[p.ci].c});ev({k:'sfx',s:'ult'});return}const t=p.evoQ.shift();p.evo[t]=i;const E=EVO[p.ci][t][i];
 if(p.ci===6&&t===1&&i===1)p.st.ls+=.05;if(t>=2)applyEvoFx(p,E);
 ev({k:'num',x:p.x,y:p.y-62,v:E.n+'!',c:'#c080ff',b:true});ev({k:'ring',x:p.x,y:p.y,r:55,c:'#c080ff'});ev({k:'puff',x:p.x,y:p.y-14,c:E.look.glow||E.look.wg||'#c080ff',n:30});ev({k:'sfx',s:'ult'})}
function hurtP(p,dmg,src){if(p.inv>0||p.down||p.gone)return;dmg*=(1-p.st.armor);if(p.shield>0)dmg*=.4;p.hp-=dmg;p.flash=6;p.inv=12;p.buf=null;
 ev({k:'blood',x:p.x,y:p.y-22,d:Math.random()<.5?-1:1,gy:p.y+2});ev({k:'num',x:p.x,y:p.y-46,v:'-'+Math.round(dmg),c:'#ff6060'});ev({k:'sfx',s:'hit'});
 if(src&&p.st.thorns>0&&src.act!=='die'){hitMon(p,src,dmg*p.st.thorns/p.st.dmg,{chain:true,col:'#c0e080'})}
 if(p.hp<=0){if(p.st.phoenix>0){p.st.phoenix--;p.hp=p.maxhp*.5;p.inv=90;ev({k:'num',x:p.x,y:p.y-62,v:'PHOENIX!',c:'#ffb020',b:true});ev({k:'ring',x:p.x,y:p.y,r:60,c:'#ff8020'});ev({k:'puff',x:p.x,y:p.y-14,c:'#ffb020',n:40});ev({k:'sfx',s:'ult'});
   for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<60)hitMon(p,m,30,{chain:true,kb:4});return}
  p.hp=0;p.down=true;p.buf=null;p.stp=0;if(src&&!PJ){wucht(p,8,0);wucht(src,8,0)}p.rv=0;p.act='ko';p.at=0;p.mv=null;p.rush=null;p.spin=0;ev({k:'sfx',s:'ko'});ev({k:'shake',v:6})}}
function hitMon(p,m,base,o={}){
 if(Wv&&Wv.arena)return hitArena(p,m,base,o);
 if(!p||m.act==='die')return 0;const T=MT[m.t],st=p.st,crit=Math.random()<st.crit*(o.critx||1);
 let d=base*st.dmg*(1+.03*(p.lvl-1))*(crit?2+st.critd:1)*(o.mul||1);
 if(T.shield&&!o.chain&&Math.sign(p.x-m.x)===m.f){d*=.45;if(Math.random()<.4)ev({k:'spark',x:m.x+m.f*8,y:m.y-28,c:'#cfefff'})}
 m.hp-=d;m.flash=5;p.dmg+=d;
 if(!T.boss&&o.kb){const dx=m.x-(o.sx??p.x),dy=m.y-(o.sy??p.y),L=Math.hypot(dx,dy)||1;m.vx=dx/L*o.kb;m.vy=dy/L*o.kb*.8;if(m.act!=='wind'||o.kb>3){m.act='hit';m.at=0}}
 if(o.frz)m.frz=Math.max(m.frz,T.boss?o.frz*.25:o.frz);
 if(crit){ev({k:'num',x:m.x+16,y:m.y-T.h-2,v:Math.round(d)+'!',c:'#ff2a2a',b:true});ev({k:'crit',x:m.x,y:m.y-T.h*.55})}
 else ev({k:'num',x:m.x,y:m.y-T.h-4,v:Math.round(d),c:o.col||'#ffffff'});
 if(st.ls>0)p.hp=Math.min(p.maxhp,p.hp+d*st.ls);if(o.heal)p.hp=Math.min(p.maxhp,p.hp+d*o.heal);
 if(!o.chain){
  if(st.shade>0&&++p.hitN>=Math.max(5,17-st.shade*2)){p.hitN=0;spawnShade(p)}
  if(st.light>0&&Math.random()<st.light)chainLight(p,m);
  if(st.poison>0&&Math.random()<st.poison&&m.hp>0){m.ps={d:5*st.dmg,t:180,o:p.slot};ev({k:'puff',x:m.x,y:m.y-10,c:'#5aff6a',n:6})}
  if(st.frost>0&&!T.boss&&Math.random()<st.frost&&m.hp>0){m.frz=Math.max(m.frz,70);ev({k:'puff',x:m.x,y:m.y-12,c:'#d8f6ff',n:8});ev({k:'sfx',s:'freeze'})}
  if(st.double>0&&m.hp>0&&Math.random()<st.double)hitMon(p,m,base,Object.assign({},o,{chain:true,col:'#ffe0a0'}))}
 if(st.exec>0&&m.hp>0&&!T.boss&&m.act!=='die'&&m.hp<m.maxhp*st.exec){m.hp=0;ev({k:'num',x:m.x,y:m.y-T.h-12,v:'HINGERICHTET',c:'#ff3040'});ev({k:'crit',x:m.x,y:m.y-T.h*.55})}
 treffer(p,m,o,crit,T.boss&&m.hp<=0);if(m.hp<=0&&m.act!=='die')killMon(p,m);return d}
function killMon(p,m){const T=MT[m.t],V=Wv;m.act='die';m.at=0;p.kills++;const xm=m.el?3:1,c=Math.max(1,Math.round(T.coin*p.st.coin*(1+V.wave*.04)*DIFF[V.df??1].coin*xm));p.coins+=c;p.earned+=c;
 ev({k:'num',x:m.x-10,y:m.y-T.h-16,v:'+'+c+'$',c:'#ffd040'});ev({k:'puff',x:m.x,y:m.y-8,c:T.boss?'#ff70b0':'#9fe8ff',n:T.boss?60:12});ev({k:'sfx',s:'coin'});
 gainXP(p,T.coin*5*xm);for(const q of V.P)if(q&&q!==p)gainXP(q,T.coin*2*xm);
 if(T.boss){ev({k:'shake',v:14});ev({k:'sfx',s:'ko'})}
 if(p.st.boom>0&&boomDepth<6&&Math.random()<p.st.boom){boomDepth++;ev({k:'ring',x:m.x,y:m.y,r:44,c:'#ff8a30'});ev({k:'puff',x:m.x,y:m.y-8,c:'#ff9a30',n:18});ev({k:'sfx',s:'heavy'});
  for(const o of V.M)if(o!==m&&o.act!=='die'&&dist(o,m)<44+MT[o.t].r)hitMon(p,o,16,{chain:true,kb:2.5,sx:m.x,sy:m.y});boomDepth--}}
function chainLight(p,m){const pts=[[m.x,m.y-14]],hs=new Set([m]);let last=m;
 for(let k=0;k<3;k++){let nb=null,bd=85;for(const o of Wv.M){if(o.act==='die'||hs.has(o))continue;const d=dist(last,o);if(d<bd){bd=d;nb=o}}if(!nb)break;hs.add(nb);pts.push([nb.x,nb.y-14]);hitMon(p,nb,12,{chain:true,col:'#bfefff'});last=nb}
 if(pts.length===1)pts.push([m.x+rnd(-14,14),m.y-40]);ev({k:'zap',p:pts});ev({k:'sfx',s:'zap'})}
function nearestMon(p,maxd,ex){let nb=null,bd=maxd;for(const m of Wv.M){if(m.act==='die'||(ex&&ex.has(m)))continue;const d=dist(p,m)-MT[m.t].r;if(d<bd){bd=d;nb=m}}return nb}
function startWAtk(p,kind){const C=CHARS[p.ci],t=nearestMon(p,150);
 p.aim=t?Math.atan2((t.y-p.y)*1.25,t.x-p.x):(p.f>0?0:Math.PI);p.f=Math.cos(p.aim)>=0?1:-1;
 p.mv=getMove(p.ci,kind);p.act=kind;p.at=0;p.hitC=false;p.aid=(p.aid||0)+1;
 if(kind==='special'){p.cdm=Math.round(C.cd*1.6*(1-p.st.cdr));p.cd=p.cdm;ev({k:'sfx',s:'magic'})}else ev({k:'sfx',s:'swing'})}
function doStrike(p,kind){
 const C=CHARS[p.ci];if(kind==='special'){coopSpecial(p);if(p.pas==='echo')p.echo=36;return}
 if(kind==='light'&&C.ranged){Wv.proj.push({t:'zbolt',x:p.x+Math.cos(p.aim)*10,y:p.y+Math.sin(p.aim)*8,vx:Math.cos(p.aim)*6,vy:Math.sin(p.aim)*4.8,dmg:11*C.str,o:p.slot,age:0,aid:p.aid});ev({k:'sfx',s:'zap'});return}
 const heavy=kind==='heavy',reach=C.reach*(heavy?1.3:1.05)*p.st.range,arc=heavy?(C.heavy.both?3.3:1.05):.7,base=(heavy?24:10)*C.str;let any=false;
 for(const m of Wv.M){if(m.act==='die')continue;const T=MT[m.t],dx=m.x-p.x,dy=(m.y-p.y)*1.25,d=Math.hypot(dx,dy);if(d>reach+T.r)continue;
  const da=Math.abs(((Math.atan2(dy,dx)-p.aim)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(da>arc&&d>T.r+8)continue;
  if(hitMon(p,m,base,{kb:heavy?4:1.6,st:heavy?4:2}))any=p.hitC=true}
 ev({k:'arc',x:p.x,y:p.y-14,a:p.aim,r:reach,w:arc,c:heavy?'#fff2c0':'#cfefff'});if(any)ev({k:'sfx',s:heavy?'heavy':'hit'});if(heavy&&any)ev({k:'shake',v:3})}
function quakeAt(p,r,mul){for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<r+MT[m.t].r)hitMon(p,m,34*CHARS[p.ci].str*mul,{kb:3,frz:40});
 ev({k:'ring',x:p.x,y:p.y,r,c:'#bfe8f0'});ev({k:'shake',v:7});ev({k:'sfx',s:'heavy'});ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1})}
function coopSpecial(p){
 const C=CHARS[p.ci],s=C.str,e1=p.evo[0],e2=p.evo[1];
 switch(C.special){
 case'shieldrush':p.rush={t:e1===0?24:16,a:p.aim,hs:[],dmg:30*s*(e1===0?1.3:1),kb:6,step:5.2,w:e1===0?24:15,end:e2===0?'nova':null,frz:e2===1?60:0};
  if(e1===1)p.shield=260;if(e2===1)p.cd=Math.round(p.cd*.6);p.mv=null;ev({k:'sfx',s:'dash'});break;
 case'bloodwhirl':p.rush={t:e1===0?26:16,a:p.aim,hs:[],dmg:9*s,kb:1.5,step:5.5,w:15,multi:4,heal:e1===1?.4:.2,end:e2===0?'blades':null,inv:e2===1};p.mv=null;ev({k:'sfx',s:'dash'});break;
 case'quake':{const r=82*(e1===1?1.5:1),mul=e2===1?1.6:1;quakeAt(p,r,mul);if(e1===0)p.after=30;
  if(e2===0)Wv.proj.push({t:'crack',x:p.x,y:p.y,r:r*.75,dmg:8*s,o:p.slot,age:0});break}
 case'spin':p.spin=e1===0?70:40;break;
 case'shadowstep':{const n=e2===0?4:e1===0?2:1,used=new Set();let lx=p.x,ly=p.y;const pts=[[p.x,p.y-16]];ev({k:'puff',x:p.x,y:p.y-16,c:'#5b2a8c'});
  for(let i=0;i<n;i++){const t=nearestMon({x:lx,y:ly},260,used);if(!t)break;used.add(t);
   hitMon(p,t,55*s,{kb:3,critx:e2===1?4:2.5});if(e1===1&&t.act!=='die')t.ps={d:10*s*p.st.dmg,t:240,o:p.slot};
   if(e2===1&&t.act!=='die'&&!t.down&&t.hp>0&&!MT[t.t].boss&&t.hp<t.maxhp*.2){ev({k:'num',x:t.x,y:t.y-50,v:'HINRICHTUNG',c:'#ff2040'});if(Wv.arena){t.inv=0;hitArena(p,t,9999,{chain:true})}else{t.hp=0;killMon(p,t)}}   // Arena: echter K.o. ueber hitArena, killMon kennt nur Monster
   ev({k:'slash',x:t.x,y:t.y-18});lx=t.x;ly=t.y;pts.push([t.x,t.y-16])}
  if(used.size){const sd=Math.sign(lx-p.x)||1;p.x=clamp(lx+sd*14,ARENA.x0,ARENA.x1);p.y=ly;p.f=-sd;p.aim=p.f>0?0:Math.PI;p.inv=20;if(pts.length>2)ev({k:'zap',p:pts,c:'#b070ff'});ev({k:'puff',x:p.x,y:p.y-16,c:'#5b2a8c'})}else p.cd=30;break}
 case'frostspear':{const n=e2===0?5:e1===0?3:1;for(let i=0;i<n;i++){const a=p.aim+(i-(n-1)/2)*.22;
  Wv.proj.push({t:'ice',x:p.x,y:p.y,vx:Math.cos(a)*6,vy:Math.sin(a)*6/1.25,dmg:26*s,frz:e1===1?180:100,shat:e1===1,boom:e2===1,o:p.slot,hs:[],age:0})}ev({k:'sfx',s:'freeze'});break}
 case'summon':{const n=e2===0?3:e1===0?2:1,max=e2===0?6:e1===0?4:2,kind=e2===1?'giant':e1===1?'knight':'skel';
  for(let i=0;i<n;i++){const mine=Wv.al.filter(a=>a.o===p.slot&&a.life>0&&a.act!=='die');if(mine.length>=max)mine[0].life=0;
   const x=clamp(p.x+p.f*16+(i-(n-1)/2)*14,ARENA.x0,ARENA.x1),y=clamp(p.y+(i%2?8:-4),ARENA.y0,ARENA.y1);Wv.al.push({o:p.slot,x,y,f:p.f,act:'rise',at:0,cd:20,life:1500,kind});ev({k:'puff',x,y,c:'#3ddc84'})}break}
 case'seal':{const n=e2===0?8:e1===0?5:3;for(let i=0;i<n;i++){const a=p.aim+(i-(n-1)/2)*(n>5?.45:.6);
  Wv.proj.push({t:'orb',x:p.x,y:p.y,vx:Math.cos(a)*3,vy:Math.sin(a)*3,dmg:20*s*(e2===1?1.3:1),o:p.slot,age:0,boom:e1===1,bounce:e2===0?2:0,heal:e2===1,col:C.pcol})}break}
 case'roots':{const n=e1===0?5:3,used=new Set();let any=0;for(let i=0;i<n;i++){const t=nearestMon(p,170,used);if(!t)break;used.add(t);any=1;
  Wv.proj.push({t:'root',x:t.x,y:t.y,o:p.slot,age:0,dmg:26*s,fz:e1===1?160:90,again:e2===0,heal:e2===1,vx:0,vy:0})}
  if(!any)Wv.proj.push({t:'root',x:p.x+Math.cos(p.aim)*40,y:p.y+Math.sin(p.aim)*32,o:p.slot,age:0,dmg:26*s,fz:90,vx:0,vy:0});ev({k:'sfx',s:'summon'});break}
 case'gust':{const n=e1===1?2:1;for(let i=0;i<n;i++){const a=p.aim+(n>1?(i-.5)*.5:0);Wv.proj.push({t:'tornado',x:p.x+Math.cos(a)*14,y:p.y+Math.sin(a)*11,vx:Math.cos(a)*2.6,vy:Math.sin(a)*2.1,o:p.slot,age:0,dmg:7*s,big:e1===0,boom:e2===0,home:e2===1,life:e1===0?140:95})}ev({k:'sfx',s:'dash'});break}}
}
function drawRoots(x,y,e){if(e<=0)return;for(let i=-2;i<=2;i++){const h=(18-Math.abs(i)*4)*e,bx=x+i*4;poly(ctx,[{x:bx-3,y},{x:bx+i*1.5,y:y-h},{x:bx+3,y}],OUT);poly(ctx,[{x:bx-2,y},{x:bx+i*1.5,y:y-h+1},{x:bx+2,y}],i%2?'#6a4a2a':'#8a6a3a');if(e>.8)circ(ctx,bx+i*1.5,y-h+2,1.5,'#9ae04a')}}
function rushEnd(p,R){if(!R.end)return;const r=R.end==='nova'?72:62;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<r+MT[m.t].r)hitMon(p,m,(R.end==='nova'?40:30)*CHARS[p.ci].str,{kb:4});
 ev({k:'ring',x:p.x,y:p.y,r,c:R.end==='nova'?'#fff0a0':'#ff2040'});ev({k:'puff',x:p.x,y:p.y-10,c:R.end==='nova'?'#fff0a0':'#ff2040',n:24});ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'})}
// Tasten merken: letzter Angriff/Dash eines Helden (p.buf); Doppeltippen zaehlt als Dash mit fester Richtung
function bufW(p,inp){if(!inp)return;const k=bufKey(inp);if(k)p.buf={k,t:BUFN};
 for(const[kk,aa]of[['rp',0],['lp',Math.PI],['up',-Math.PI/2],['dp',Math.PI/2]])if(inp[kk]){if(p.tapK===kk&&Wv.frame-p.tapT<15){const back=(kk==='rp'&&p.f<0)||(kk==='lp'&&p.f>0);
  p.buf={k:'dash',t:BUFN,a:aa,s:back?3.9:kk==='rp'||kk==='lp'?5.8:4.8,d:back?-1:1};p.tapK=''}else{p.tapK=kk;p.tapT=Wv.frame}}}
// Wucht: haelt nur diese eine Figur n Bilder an. Danach Pause (gap), damit Dauertreffer niemanden festhalten; ein staerkerer Treffer geht vor
function wucht(e,n,gap){const t=Wv.frame;if(!e||!n||(t<(e.stN||0)&&n<=(e.stV||0)))return;e.stp=Math.max(e.stp||0,n);e.stV=n;e.stN=t+n+gap}
// Treffer von Held p auf m: st=4 schwer, 2 leicht, krit zaehlt wie schwer, K.o./Boss-Tod 8. Geschosse (PJ) halten den Schuetzen nicht an, Turm-Pfeile und Dauertreffer (o.dt) niemanden
let PJ=null;
function treffer(p,m,o,crit,ko){if(o.chain||o.dt||(PJ&&PJ.t==='arrow'))return;const n=ko?8:crit?4:o.st||0;if(!n)return;wucht(m,n,ko?0:30);if(!PJ)wucht(p,n,12)}
function updWP(p,inp){
 const C=CHARS[p.ci];if(p.gone)return;
 if(p.flash>0)p.flash--;if(p.inv>0)p.inv--;if(p.cd>0)p.cd--;if(p.dcd>0)p.dcd--;if(p.shield>0)p.shield--;
 if(p.down){p.buf=null;if(p.stp>0)p.stp--;else p.at++;return}
 bufW(p,inp);if(p.stp>0){p.stp--;return}if(p.buf&&--p.buf.t<0)p.buf=null;
 {const rg=p.st.regen+(C.regen||0);if(rg>0)p.hp=Math.min(p.maxhp,p.hp+rg/60)}
 if(p.st.aura>0&&++p.auraT>=30){p.auraT=0;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<40+MT[m.t].r)hitMon(p,m,p.st.aura*.5,{chain:true,col:'#ffa060'})}
 updPassive(p,C);updUpg2(p,C);updS2(p,C);
 if(p.st.meteor>0&&Wv.phase==='fight'&&++p.metT>=Math.max(110,420-p.st.meteor*90)){p.metT=0;const al=Wv.M.filter(m=>m.act!=='die');if(al.length){const m=al[Math.random()*al.length|0];Wv.proj.push({t:'meteor',x:m.x,y:m.y,o:p.slot,dmg:45,age:0})}}
 if(p.after>0&&--p.after===0)quakeAt(p,82*(p.evo[0]===1?1.5:1),.7*(p.evo[1]===1?1.6:1));
 inp=inp||{ax:0,ay:0};
 const ax=inp.ax||0,ay=inp.ay||0,mag=Math.hypot(ax,ay),nx=mag>1?ax/mag:ax,ny=mag>1?ay/mag:ay,spd=C.speed*.85*p.st.spd*(p.spin>0&&p.evo[1]===0?1.4:1);
 if(p.dash>0){if(p.st.dashd>0){if(!p.dashHit||p.dash>=10)p.dashHit=[];for(const m of Wv.M)if(m.act!=='die'&&!p.dashHit.includes(m.id)&&dist(p,m)<MT[m.t].r+14){p.dashHit.push(m.id);hitMon(p,m,p.st.dashd,{kb:3,chain:true,col:'#9fe8ff'});ev({k:'spark',x:m.x,y:m.y-16,c:'#9fe8ff'})}}
  p.dash--;p.x+=Math.cos(p.dashA)*(p.dashS||5.2);p.y+=Math.sin(p.dashA)*(p.dashS||5.2)*.8;p.act='dash';p.at++;if(p.dash===0){p.act='idle';p.at=0}}
 else if(p.rush){const R=p.rush;R.t--;p.x+=Math.cos(R.a)*R.step;p.y+=Math.sin(R.a)*R.step*.8;p.act='dash';p.at++;p.inv=Math.max(p.inv,R.inv?4:2);
  for(const m of Wv.M){if(m.act==='die'||dist(p,m)>MT[m.t].r+R.w)continue;if(R.multi){if(R.t%R.multi===0)hitMon(p,m,R.dmg,{kb:R.kb,heal:R.heal,dt:true})}else if(!R.hs.includes(m.id)){R.hs.push(m.id);hitMon(p,m,R.dmg,{kb:R.kb,frz:R.frz})}}
  if(R.t%3===0)ev({k:'dust',x:p.x,y:p.y,d:Math.cos(R.a)>0?1:-1});if(R.t<=0){p.rush=null;p.act='idle';p.at=0;rushEnd(p,R)}}
 else{
  // Dash: hier jederzeit, auch mitten im Schlag (nur dcd bremst). Die Treffer-Regel gilt nur im Duell
  const B=p.buf,bk=B?B.k:'';let dA=null,dS=5.2,dD=1;
  if(bk==='dash'&&p.dcd<=0){if(B.a!=null){dA=B.a;dS=B.s;dD=B.d}else dA=mag>.2?Math.atan2(ny,nx):(p.f>0?0:Math.PI)}
  if(dA!==null){p.buf=null;p.dash=dD<0?9:11;p.dashA=dA;p.dashS=dS;p.dashD=dD;p.inv=14;p.dcd=32;p.at=0;p.act='dash';p.mv=null;if(dD>0&&Math.abs(Math.cos(dA))>.5)p.f=Math.cos(dA)>0?1:-1;ev({k:'sfx',s:'dash'});ev({k:'dust',x:p.x,y:p.y,d:Math.cos(p.dashA)>0?1:-1})}
  else{const atk=isAtk(p),mul=atk?.35:1;
   p.x+=nx*spd*mul;p.y+=ny*spd*.8*mul;
   if(!atk){if(mag>.2){if(p.act!=='walk')p.act='walk';if(Math.abs(nx)>.15)p.f=nx>0?1:-1}else if(p.act==='walk'||p.act==='dash')p.act='idle'}
   if(p.spin>0){p.spin--;const rr=p.evo[1]===0?62:44;
    if(p.evo[0]===0)for(const m of Wv.M)if(m.act!=='die'&&!MT[m.t].boss&&dist(p,m)<rr+40){const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy)||1;if(L>14){m.x+=dx/L*1.1;m.y+=dy/L*.9}}
    if(p.spin%8===0){let h=0;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<rr+MT[m.t].r){hitMon(p,m,10*C.str,{kb:2,dt:true,mul:p.evo[1]===1?1.8:1});h++}
     if(h&&p.evo[0]===1)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.015*Math.min(h,4));ev({k:'ring',x:p.x,y:p.y,r:rr,c:p.evo[0]===1?'#ff4040':'#ffd0a0'})}}
   if(atk){const m=p.mv,prev=p.at;p.at+=(m.kind==='special'?1:p.st.as);if(prev<m.s&&p.at>=m.s)doStrike(p,m.kind);if(p.mv&&p.at>=m.s+m.a+m.r){p.act='idle';p.mv=null;p.at=0}}
   else{p.at++;if(bk==='light'||bk==='heavy'||(bk==='special'&&p.cd<=0)){p.buf=null;startWAtk(p,bk)}else if(bk==='ult'&&!(p.cd2>0)){p.buf=null;special2(p)}}
   }}
 p.x=clamp(p.x,ARENA.x0,ARENA.x1);p.y=clamp(p.y,ARENA.y0,ARENA.y1);if(p.bot)p.buf=null;
}
const TWD={arrow:{n:'BOGENTURM',c:30,hp:170,ic:'#d4b050'},mortar:{n:'MOERSER',c:50,hp:200,ic:'#ff8a30'},pet:{n:'BEGLEITER',c:75,ic:'#c080ff'},spawn:{n:'KASERNE',c:90,hp:220,ic:'#7dff9a'}},TWK=['arrow','mortar','pet','spawn'];
const BM={open:false};
function tryBuild(p,k){const D=TWD[k];if(!D||!Wv||!p||p.down||p.gone)return;const no=v=>ev({k:'num',x:p.x,y:p.y-56,v,c:'#ff9090'});
 if(k==='pet'){if(Wv.al.some(a=>a.kind==='pet'&&a.o===p.slot&&a.act!=='die'))return no('HAST SCHON EINEN');if(p.coins<D.c)return no('BRAUCHE '+D.c+'$');
  p.coins-=D.c;p.built++;const b=CHARS[p.ci].beast;Wv.al.push({o:p.slot,x:clamp(p.x-p.f*22,ARENA.x0,ARENA.x1),y:p.y+4,f:p.f,act:'walk',at:0,cd:40,life:1e9,kind:'pet',tx:0,ty:0});
  ev({k:'puff',x:p.x-p.f*22,y:p.y-10,c:b.eye,n:34});ev({k:'ring',x:p.x-p.f*22,y:p.y+4,r:40,c:b.eye});ev({k:'num',x:p.x,y:p.y-60,v:b.name+'!',c:b.eye,b:true});ev({k:'sfx',s:'ult'});return}
 if(p.towers>=4)return no('MAX 4 BAUTEN');if(p.coins<D.c)return no('BRAUCHE '+D.c+'$');if(Wv.tw.some(t=>dist(t,p)<24))return no('ZU NAH');
 p.coins-=D.c;p.towers++;p.built++;Wv.tw.push({o:p.slot,ty:k,x:p.x,y:p.y,hp:D.hp,maxhp:D.hp,cd:20,f:p.f,sh:0,isTw:true,spT:90,bl:100});ev({k:'ring',x:p.x,y:p.y,r:34,c:'#ffffff'});ev({k:'sfx',s:'build'});ev({k:'puff',x:p.x,y:p.y,c:D.ic,n:16})}
function stepBuildMenu(I){if(!Wv)return;const me=Wv.P[mySlot()];const b=I.all.build;I.all.build=false;if(!me||me.gone||me.down||overlayUp()){BM.open=false;return}
 if(b){BM.open=!BM.open;sfx('tick')}if(!BM.open)return;let k=-1;
 ['Digit1','Digit2','Digit3','Digit4'].forEach((c,i)=>{if(pressed.has(c))k=i});if(I.kt.bsel)k=I.kt.bsel-1;
 if(!TOUCH.on)for(let i=0;i<4;i++)if(clickR(150,BMY(i),180,15))k=i;
 if(k>=0){BM.open=false;const key=TWK[k];if(NET.role==='guest')sendHost({t:'bld',k:key});else tryBuild(me,key)}}
const BMY=i=>150+i*18;
function drawBuildMenu(me){ctx.fillStyle='rgba(2,16,28,.88)';ctx.fillRect(144,134,192,90);ctx.strokeStyle='#b08a3a';ctx.strokeRect(144.5,134.5,191,89);txt('BAUEN  (B = zu)',240,137,8,'#f0d080','center');
 TWK.forEach((k,i)=>{const D=TWD[k],y=BMY(i),ok=me.coins>=D.c,hv=inR(150,y,180,15);ctx.fillStyle=hv?'#1a3a4a':'#0a1a26';ctx.fillRect(150,y,180,15);circ(ctx,159,y+7,5,ok?D.ic:'#3a4a5a');
  txt((i+1)+' '+(k==='pet'?'BEGLEITER: '+CHARS[me.ci].beast.name:D.n),168,y+3,8,ok?'#fff':'#6a7a8a');txt(D.c+'$',326,y+3,8,ok?'#ffd040':'#6a7a8a','right')})}
function spawnTroops(t){const V=Wv,r=Math.random()*3|0,kind=['sword','mage','shieldm'][r],n=[3,2,3][r];
 for(let i=0;i<n;i++)V.al.push({o:t.o,x:clamp(t.x+(i-(n-1)/2)*13,ARENA.x0,ARENA.x1),y:clamp(t.y+10,ARENA.y0,ARENA.y1),f:t.f,act:'rise',at:0,cd:20+i*12,life:900,kind});
 ev({k:'puff',x:t.x,y:t.y,c:'#7dff9a',n:14});ev({k:'num',x:t.x,y:t.y-44,v:['SCHWERTKAEMPFER!','STURMMAGIERINNEN!','SCHILDTRAEGER!'][r],c:'#7dff9a'});ev({k:'sfx',s:'summon'})}
function updPet(a,p){const V=Wv,b=CHARS[p.ci].beast,roar=b.breath==='roar',R=roar?62:150,dmg=(12+V.wave*1.8)*(roar?1.3:1);
 if(p.gone){a.act='die';a.at=0;return}const t=nearestMon(a,R+40);
 if(a.act==='atk'){if(t&&a.at<20){a.tx=t.x;a.ty=t.y;a.f=t.x>a.x?1:-1}
  if(a.at===22){if(roar){for(const m of V.M)if(m.act!=='die'&&dist(a,m)<R+MT[m.t].r)hitMon(p,m,dmg,{kb:4,chain:true,sx:a.x,sy:a.y,col:'#ffd0a0'});ev({k:'ring',x:a.x,y:a.y,r:R,c:'#ffd0a0'});ev({k:'shake',v:4});ev({k:'sfx',s:'roar'})}
   else{const mo={x:a.x+a.f*18,y:a.y-16};for(const m of V.M)if(m.act!=='die'&&segDist(m.x,m.y-10,mo.x,mo.y,a.tx,a.ty-10)<12+MT[m.t].r)hitMon(p,m,dmg,{chain:true,col:b.breath,kb:1.5});ev({k:'sfx',s:'magic'})}}
  if(a.at>=46){a.act='walk';a.at=0;a.cd=80}return}
 let gx,gy;if(t&&dist(a,t)<R){a.f=t.x>a.x?1:-1;if(a.cd<=0){a.act='atk';a.at=0;a.tx=t.x;a.ty=t.y;return}gx=a.x;gy=a.y}
 else if(t&&dist(a,p)<130){gx=t.x-Math.sign(t.x-a.x||1)*R*.6;gy=t.y}else{gx=p.x-p.f*26;gy=p.y+6}
 const dx=gx-a.x,dy=gy-a.y,L=Math.hypot(dx,dy);if(L>4){a.x+=dx/L*Math.min(1.6,L*.1);a.y+=dy/L*Math.min(1.25,L*.1);a.act='walk';if(Math.abs(dx)>3&&!(t&&dist(a,t)<R))a.f=dx>0?1:-1}else a.act='idle';
 a.x=clamp(a.x,ARENA.x0,ARENA.x1);a.y=clamp(a.y,ARENA.y0,ARENA.y1)}
function updMage(a,p,K){const V=Wv,t=nearestMon(a,260);
 if(a.act==='light'){if(a.at===16&&p)V.proj.push({t:'cloud',x:a.tx,y:a.ty,vx:0,vy:0,age:0,o:a.o,dmg:7+V.wave*1.1});if(a.at>=30){a.act='walk';a.at=0}return}
 let gx=p?p.x-p.f*20:a.x,gy=p?p.y-14:a.y;if(t){const d=dist(a,t);a.f=t.x>a.x?1:-1;if(a.cd<=0&&d<140){a.act='light';a.at=0;a.cd=K.cd;a.tx=t.x;a.ty=t.y;ev({k:'sfx',s:'magic'});return}
  if(d>110){gx=t.x;gy=t.y}else if(d<60){gx=a.x-(t.x-a.x);gy=a.y-(t.y-a.y)}else{gx=a.x;gy=a.y}}
 const dx=gx-a.x,dy=gy-a.y,L=Math.hypot(dx,dy);if(L>5){a.x+=dx/L*1.05;a.y+=dy/L*.9;a.act='walk'}else a.act='idle';a.x=clamp(a.x,ARENA.x0,ARENA.x1);a.y=clamp(a.y,ARENA.y0,ARENA.y1)}
function updShield(a,p,K){const V=Wv;if(!p)return;const mine=V.al.filter(o=>o.kind==='shieldm'&&o.o===a.o&&o.act!=='die'),idx=mine.indexOf(a),t=nearestMon(p,170);
 let dx=p.f,dy=0;if(t){const L=Math.hypot(t.x-p.x,t.y-p.y)||1;dx=(t.x-p.x)/L;dy=(t.y-p.y)/L}const off=(idx-(mine.length-1)/2)*15,gx=p.x+dx*30-dy*off,gy=p.y+dy*24+dx*off*.7;
 if(a.act==='light'){if(a.at===14){const m=nearestMon(a,K.reach+14);if(m){hitMon(p,m,K.dmg*(1+V.wave*.08),{kb:4,chain:true,sx:a.x,sy:a.y});ev({k:'spark',x:m.x,y:m.y-14,c:'#ffe080'})}}if(a.at>=30){a.act='walk';a.at=0}}
 else{const ex=gx-a.x,ey=gy-a.y,L=Math.hypot(ex,ey);if(L>3){a.x+=ex/L*Math.min(1.7,L*.15);a.y+=ey/L*Math.min(1.4,L*.15);a.act='walk'}else a.act='idle';a.f=t?(t.x>a.x?1:-1):p.f;
  const m=nearestMon(a,K.reach+6);if(m&&a.cd<=0){a.act='light';a.at=0;a.cd=K.cd}}
 for(const m of V.M){if(m.act==='die'||MT[m.t].boss)continue;const ex=m.x-a.x,ey=m.y-a.y,L=Math.hypot(ex,ey);if(L<MT[m.t].r+9&&L>.1){m.x+=ex/L*1.4;m.y+=ey/L*1.1}}
 a.x=clamp(a.x,ARENA.x0,ARENA.x1);a.y=clamp(a.y,ARENA.y0,ARENA.y1)}
function monTarget(m){let tgt=null,bd=1e9;for(const p of Wv.P){if(!p||p.down||p.gone)continue;const d=dist(m,p);if(d<bd){bd=d;tgt=p}}for(const t of Wv.tw){const d=dist(m,t)*1.4;if(d<bd){bd=d;tgt=t}}return tgt}
function monAttack(m,T,tgt){
 if(T.kami){for(const p of Wv.P)if(p&&!p.down&&dist(m,p)<38)hurtP(p,T.dmg*m.dm,null);for(const t of Wv.tw)if(dist(m,t)<38)t.hp-=T.dmg*m.dm;ev({k:'ring',x:m.x,y:m.y,r:38,c:T.col||'#ffb040'});ev({k:'puff',x:m.x,y:m.y-10,c:T.col||'#ffd060',n:20});ev({k:'sfx',s:'heavy'});ev({k:'shake',v:4});m.act='die';m.at=0;return}
 if(T.ranged){if(!tgt)return;const dx=tgt.x-m.x,dy=tgt.y-m.y,L=Math.hypot(dx,dy)||1;Wv.proj.push({t:'wball',x:m.x+m.f*8,y:m.y,vx:dx/L*3,vy:dy/L*3,dmg:T.dmg*m.dm,o:-1,age:0,src:m.id,col:T.pc});ev({k:'sfx',s:'magic'})}
 else if(T.aoe){for(const p of Wv.P)if(p&&!p.down&&dist(m,p)<T.range+10)hurtP(p,T.dmg*m.dm,m);for(const t of Wv.tw)if(dist(m,t)<T.range+10)t.hp-=T.dmg*m.dm;ev({k:'ring',x:m.x,y:m.y,r:T.range+10,c:T.col||'#ff9af0'});ev({k:'sfx',s:'zap'})}
 else if(tgt){if(tgt.isTw){if(dist(m,tgt)<T.range+16)tgt.hp-=T.dmg*m.dm}else if(dist(m,tgt)<T.range+10)hurtP(tgt,T.dmg*m.dm,m)}}
function krakenAI(m){const alive=Wv.P.filter(p=>p&&!p.down&&!p.gone);m.act='walk';
 m.y+=((MT[m.t].by||122)-m.y)*.05;if(alive.length){const cx=alive.reduce((s,p)=>s+p.x,0)/alive.length;m.x+=clamp(cx-m.x,-.4,.4);m.f=cx>m.x?1:-1}m.x=clamp(m.x,110,370);
 if(--m.cd<=0&&alive.length){const p=alive[Math.random()*alive.length|0];Wv.proj.push({t:'slam',x:p.x,y:p.y,age:0,dmg:MT[m.t].dmg*m.dm,o:-1});m.cd=Math.max(45,110-Wv.wave*2)}
 if(++m.sumT>=420){m.sumT=0;Wv.q.push(...MT[m.t].sum)}
 for(const p of alive)if(dist(m,p)<36&&m.at%40===0)hurtP(p,8*m.dm,m)}
function updMons(){
 const V=Wv;
 for(const m of V.M){const T=MT[m.t];if(m.flash>0)m.flash--;if(m.stp>0){m.stp--;continue}m.at++;if(m.act==='die')continue;
  if(m.ps){m.ps.t--;if(m.ps.t%30===0){const p=V.P[m.ps.o];if(p){m.hp-=m.ps.d;p.dmg+=m.ps.d;m.flash=3;ev({k:'num',x:m.x+rnd(-6,6),y:m.y-T.h,v:Math.round(m.ps.d),c:'#5aff6a'});if(m.hp<=0){killMon(p,m);continue}}}if(m.ps&&m.ps.t<=0)m.ps=null}
  if(m.frz>0){m.frz--;m.x+=m.vx;m.y+=m.vy;m.vx*=.8;m.vy*=.8;continue}
  if(T.boss){(typeof bossAI==='function'?bossAI:T.ai==='beam'?leviAI:krakenAI)(m);continue}
  const tgt=monTarget(m);m.cd--;
  if(m.act==='hit'){m.x+=m.vx;m.y+=m.vy;m.vx*=.85;m.vy*=.85;if(m.at>10){m.act='walk';m.at=0}}
  else if(m.act==='wind'){if(m.at>=T.wind){monAttack(m,T,tgt);if(m.act!=='die'){m.act='atk';m.at=0;m.cd=T.cd}}}
  else if(m.act==='atk'){if(m.at>8){m.act='walk';m.at=0}}
  else if(tgt){const dx=tgt.x-m.x,dy=tgt.y-m.y,d=dist(m,tgt);m.f=dx>0?1:-1;
   let mv=1;if(T.ranged&&d<T.range*.55)mv=-1;else if(d<=T.range*(T.ranged?.9:.8))mv=0;
   if(mv){const L=Math.hypot(dx,dy)||1,sp=T.spd*m.sp;m.x+=dx/L*sp*mv;m.y+=dy/L*sp*mv*.85}
   if(d<=T.range+6&&m.cd<=0){m.act='wind';m.at=0}}}
 const L=V.M.filter(m=>m.act!=='die');
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],mn=MT[a.t].r+MT[b.t].r,dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>mn||Math.abs(dy)>mn)continue;const d=Math.hypot(dx,dy)||.1;
  if(d<mn){const pu=(mn-d)/2,ux=dx/d,uy=dy/d;if(!MT[a.t].boss){a.x-=ux*pu;a.y-=uy*pu}if(!MT[b.t].boss){b.x+=ux*pu;b.y+=uy*pu}}}
 for(const m of V.M){m.x=clamp(m.x,ARENA.x0-8,ARENA.x1+8);m.y=clamp(m.y,ARENA.y0,ARENA.y1)}
 V.M=V.M.filter(m=>!(m.act==='die'&&m.at>24));
}
function updWProj(){
 const V=Wv;
 for(const p of V.proj){PJ=p;p.age++;if(V.arena)V.M=(p.o>=0&&V.en[p.o])||[];const owner=p.o>=0?V.P[p.o]:null;
  switch(p.t){
  case'root':{const T=18;if(p.age===T||(p.again&&p.age===T+40)){if(owner)for(const m of V.M){if(m.act==='die'||m.down||m.isCrate||m.isTw)continue;if(dist(p,m)<MT[m.t].r+16){hitMon(owner,m,p.dmg,{frz:p.fz,chain:true,col:'#9ae04a'});if(m.isHero)m.stun=Math.max(m.stun||0,Math.min(60,p.fz*.4));if(p.heal)owner.hp=Math.min(owner.maxhp,owner.hp+5)}}ev({k:'puff',x:p.x,y:p.y-6,c:'#7a5a30',n:12});ev({k:'sfx',s:'heavy'})}if(p.age>(p.again?T+80:T+40))p.dead=true;break}
  case'tornado':{if(p.home){const t=nearestMon(p,140);if(t){const dx=t.x-p.x,dy=t.y-p.y,L=Math.hypot(dx,dy)||1;p.vx+=(dx/L*2.6-p.vx)*.08;p.vy+=(dy/L*2.1-p.vy)*.08}}
   p.x+=p.vx;p.y+=p.vy;const R=p.big?34:24;if(owner)for(const m of V.M){if(m.act==='die'||m.down||(MT[m.t].boss&&!m.isHero))continue;const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy);if(L<R+MT[m.t].r){if(L>3){m.x+=dx/L*1.2;m.y+=dy/L}if(p.age%8===0)hitMon(owner,m,p.dmg,{chain:true,col:'#bff4ff'})}}
   if(p.age>p.life||p.x<ARENA.x0-10||p.x>ARENA.x1+10||p.y<ARENA.y0-10||p.y>ARENA.y1+10){p.dead=true;if(p.boom&&owner){for(const m of V.M)if(m.act!=='die'&&!m.down&&dist(p,m)<50+MT[m.t].r)hitMon(owner,m,p.dmg*4,{kb:5,chain:true,col:'#bff4ff'});ev({k:'ring',x:p.x,y:p.y,r:50,c:'#bff4ff'});ev({k:'sfx',s:'heavy'})}}break}
  case'zbolt':{p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die'||m.down)continue;if(dist(p,m)<MT[m.t].r+5){if(hitMon(owner,m,p.dmg,{kb:1.2,st:2})&&p.aid===owner.aid)owner.hitC=true;ev({k:'spark',x:p.x,y:p.y-16,c:'#9fe8ff'});p.dead=true;break}}if(p.age>28)p.dead=true;break}
  case'coil':{if(p.age%30===15&&owner){const t=nearestMon(p,125);if(t){hitMon(owner,t,p.dmg,{chain:true,col:'#9fe8ff'});ev({k:'zap',p:[[p.x,p.y-30],[t.x,t.y-T0(t)]],c:'#9fe8ff'})}}if(p.age>p.life)p.dead=true;break}
  case'thorns':{if(owner){p.x=owner.x;p.y=owner.y}if(p.age%20===0&&owner)for(const m of V.M)if(m.act!=='die'&&!m.down&&!m.isCrate&&!m.isTw&&dist(p,m)<p.r+MT[m.t].r)hitMon(owner,m,p.dmg,{frz:20,chain:true,col:'#9ae04a'});if(p.age>180)p.dead=true;break}
  case'rock':{p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die'||m.down||p.hs.includes(m.id))continue;if(dist(p,m)<MT[m.t].r+9){p.hs.push(m.id);hitMon(owner,m,p.dmg,{kb:5,sx:p.x-p.vx*4,sy:p.y-p.vy*4})}}
    if(p.age%6===0)ev({k:'dust',x:p.x,y:p.y,d:p.vx>0?-1:1});if(p.age>70||p.x<ARENA.x0-10||p.x>ARENA.x1+10||p.y<ARENA.y0-10||p.y>ARENA.y1+10){p.dead=true;ev({k:'puff',x:p.x,y:p.y-6,c:'#8a7a6a',n:12})}break}
  case'hook':{if(!owner||owner.down){p.dead=true;break}if(!p.back){p.x+=p.vx;p.y+=p.vy;for(const m of V.M){if(m.act==='die'||m.down)continue;if(dist(p,m)<MT[m.t].r+6){hitMon(owner,m,p.dmg,{});if(!MT[m.t].boss)p.tg=m;p.back=true;ev({k:'sfx',s:'hit'});break}}if(p.age>(p.lim||24))p.back=true}
    else{const dx=owner.x-p.x,dy=owner.y-p.y,L=Math.hypot(dx,dy);if(L<16){p.dead=true;if(p.tg){if(p.tg.isHero)p.tg.stun=Math.max(p.tg.stun||0,p.sn||30);else p.tg.frz=Math.max(p.tg.frz||0,(p.sn||30)+10)}break}
     p.vx=dx/L*8;p.vy=dy/L*8;p.x+=p.vx;p.y+=p.vy;if(p.tg&&p.tg.act!=='die'&&!p.tg.down&&p.tg.hp>0){p.tg.x=p.x;p.tg.y=p.y}}break}
  case'smoke':{if(p.age%15===0&&owner)for(const m of V.M)if(m.act!=='die'&&!m.down&&!m.isCrate&&!m.isTw&&dist(p,m)<(p.r||44)+MT[m.t].r)hitMon(owner,m,p.dmg,{chain:true,col:'#b0b0d0'});
    if(owner&&dist(p,owner)<(p.r||44))owner.invis=Math.max(owner.invis||0,12);if(p.age>210)p.dead=true;break}
  case'trap':{if(p.age>30&&owner)for(const m of V.M){if(m.act==='die'||m.down||m.isCrate||m.isTw)continue;if(dist(p,m)<MT[m.t].r+10){hitMon(owner,m,p.dmg,{frz:p.fz||110,chain:true,col:'#bfefff'});if(m.isHero)m.stun=Math.max(m.stun||0,(p.fz||110)*.6);
     ev({k:'ring',x:p.x,y:p.y,r:30,c:'#e0faff'});ev({k:'puff',x:p.x,y:p.y-8,c:'#e0faff',n:20});ev({k:'sfx',s:'freeze'});p.dead=true;break}}if(p.age>900)p.dead=true;break}
  case'dagger':{p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die'||m.down)continue;if(dist(p,m)<MT[m.t].r+5){hitMon(owner,m,p.dmg,{kb:1,chain:true,col:'#ff4060'});owner.hp=Math.min(owner.maxhp,owner.hp+2);p.dead=true;break}}if(p.age>40)p.dead=true;break}
  case'sanct':{if(p.age%20===0&&owner){for(const q of V.P)if(q&&!q.down&&!q.gone&&arFriend(owner,q)&&dist(p,q)<(p.r||54)){q.hp=Math.min(q.maxhp,q.hp+q.maxhp*.035);ev({k:'heal',x:q.x,y:q.y-24,c:'#fff0a0'})}
    for(const m of V.M)if(m.act!=='die'&&!m.down&&!m.isCrate&&!m.isTw&&dist(p,m)<(p.r||54)+MT[m.t].r)hitMon(owner,m,p.dmg,{chain:true,col:'#fff0a0'})}if(p.age>240)p.dead=true;break}
  case'shell':p.x+=p.vx;p.y+=p.vy;if(p.age>=p.r){if(owner)for(const m of V.M)if(m.act!=='die'&&dist(p,m)<36+MT[m.t].r)hitMon(owner,m,p.dmg,{kb:3,chain:true,sx:p.x,sy:p.y,col:'#ffb060'});
    ev({k:'ring',x:p.x,y:p.y,r:36,c:'#ff8a30'});ev({k:'puff',x:p.x,y:p.y-8,c:'#ffb060',n:18});ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1});ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'});p.dead=true}break;
  case'cloud':{const tg=nearestMon(p,60);if(tg){p.x+=Math.sign(tg.x-p.x)*.5;p.y+=Math.sign(tg.y-p.y)*.4}
    if(p.age%25===12){let any=false;if(owner)for(const m of V.M)if(m.act!=='die'&&dist(p,m)<28+MT[m.t].r){hitMon(owner,m,p.dmg,{chain:true,col:'#bfefff'});ev({k:'zap',p:[[p.x+rnd(-8,8),p.y-54],[m.x,m.y-T0(m)]],c:'#bfefff'});any=true}
     if(!any)ev({k:'zap',p:[[p.x+rnd(-8,8),p.y-54],[p.x+rnd(-14,14),p.y]],c:'#9fd8ff'})}
    if(p.age>160)p.dead=true;break}
  case'hole':{if(owner){for(const m of V.M){if(m.act==='die'||MT[m.t].boss)continue;const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy);if(L<80&&L>4){m.x+=dx/L*1.6;m.y+=dy/L*1.3}}
    if(p.age%20===0)for(const m of V.M)if(m.act!=='die'&&dist(p,m)<34+MT[m.t].r)hitMon(owner,m,p.dmg,{chain:true,col:'#c080ff'});
    if(p.age===150){for(const m of V.M)if(m.act!=='die'&&dist(p,m)<56+MT[m.t].r)hitMon(owner,m,p.dmg*4,{kb:5,chain:true,col:'#c080ff'});ev({k:'ring',x:p.x,y:p.y,r:56,c:'#c080ff'});ev({k:'puff',x:p.x,y:p.y-10,c:'#8040ff',n:30});ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'})}}
   if(p.age>150)p.dead=true;break}
  case'wball':{p.x+=p.vx;p.y+=p.vy;const src=V.M.find(m=>m.id===p.src);for(const a of V.al)if(a.kind==='shieldm'&&a.act!=='rise'&&a.act!=='die'&&dist(p,a)<12){p.dead=true;ev({k:'spark',x:a.x,y:a.y-14,c:'#ffe080'});ev({k:'sfx',s:'block'});break}if(p.dead)break;for(const q of V.P)if(q&&!q.down&&!q.gone&&dist(p,q)<11){hurtP(q,p.dmg,src);p.dead=true;break}
   if(!p.dead)for(const t of V.tw)if(dist(p,t)<12){t.hp-=p.dmg;p.dead=true;break}if(p.age>220)p.dead=true;break}
  case'slam':if(p.age===40){for(const q of V.P)if(q&&!q.down&&dist(p,q)<30)hurtP(q,p.dmg,null);for(const t of V.tw)if(dist(p,t)<30)t.hp-=p.dmg;ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'});ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1})}if(p.age>54)p.dead=true;break;
  case'ice':p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die'||p.hs.includes(m.id))continue;if(dist(p,m)<MT[m.t].r+7){p.hs.push(m.id);
    hitMon(owner,m,p.dmg,{frz:p.frz,kb:1,sx:p.x-p.vx,sy:p.y-p.vy,mul:p.shat&&m.frz>0?1.6:1});
    if(p.boom){for(const o of V.M)if(o.act!=='die'&&dist(o,p)<52+MT[o.t].r){o.frz=Math.max(o.frz,MT[o.t].boss?30:120);if(o!==m)hitMon(owner,o,p.dmg*.6,{chain:true,col:'#bfefff'})}
     ev({k:'ring',x:p.x,y:p.y,r:52,c:'#e0faff'});ev({k:'puff',x:p.x,y:p.y-12,c:'#e0faff',n:24});ev({k:'sfx',s:'freeze'});p.dead=true;break}}}if(p.age>90)p.dead=true;break;
  case'orb':{if(!p.tg||p.tg.act==='die')p.tg=nearestMon(p,260,p.hit);if(p.tg){const dx=p.tg.x-p.x,dy=p.tg.y-p.y,L=Math.hypot(dx,dy)||1;p.vx+=(dx/L*4.2-p.vx)*.12;p.vy+=(dy/L*4.2-p.vy)*.12}
   p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die'||(p.hit&&p.hit.has(m)))continue;if(dist(p,m)<MT[m.t].r+6){hitMon(owner,m,p.dmg,{kb:1.5});ev({k:'spark',x:p.x,y:p.y-16,c:'#fff8c0'});
    if(p.boom){for(const o of V.M)if(o!==m&&o.act!=='die'&&dist(o,p)<32+MT[o.t].r)hitMon(owner,o,p.dmg*.6,{chain:true,col:'#ffb060'});ev({k:'ring',x:p.x,y:p.y,r:32,c:'#ffb060'})}
    if(p.heal){let lo=null;for(const q of V.P)if(q&&!q.down&&!q.gone&&(!lo||q.hp/q.maxhp<lo.hp/lo.maxhp))lo=q;if(lo){lo.hp=Math.min(lo.maxhp,lo.hp+4);ev({k:'heal',x:lo.x,y:lo.y-24,c:'#fff0a0'})}}
    if(p.bounce>0){p.bounce--;(p.hit||(p.hit=new Set())).add(m);p.tg=null;p.vx*=-.5;p.vy*=-.5}else p.dead=true;break}}if(p.age>220)p.dead=true;break}
  case'arrow':p.x+=p.vx;p.y+=p.vy;if(owner)for(const m of V.M){if(m.act==='die')continue;if(dist(p,m)<MT[m.t].r+5){hitMon(owner,m,p.dmg,{kb:1,sx:p.x-p.vx,sy:p.y-p.vy});p.dead=true;break}}if(p.age>60)p.dead=true;break;
  case'crack':if(owner&&p.age%20===0)for(const m of V.M)if(m.act!=='die'&&dist(p,m)<p.r+MT[m.t].r)hitMon(owner,m,p.dmg,{chain:true,col:'#ffa040'});if(p.age>200)p.dead=true;break;
  case'meteor':if(p.age===30&&owner){for(const m of V.M)if(m.act!=='die'&&dist(p,m)<42+MT[m.t].r)hitMon(owner,m,p.dmg,{kb:3,chain:true,col:'#ffb060'});
    ev({k:'ring',x:p.x,y:p.y,r:42,c:'#ff6020'});ev({k:'puff',x:p.x,y:p.y-8,c:'#ff8030',n:26});ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'})}if(p.age>44)p.dead=true;break;}
  const aw=V.v3?K3D.M:V.arena?AW:null;if(aw?p.x<-30||p.x>aw.w+30||p.y<-20||p.y>aw.h+20:p.x<-30||p.x>W+30||p.y<60||p.y>H+20)p.dead=true}
 PJ=null;V.proj=V.proj.filter(p=>!p.dead);
}
function updTowers(){const V=Wv;
 for(const t of V.tw){if(V.arena)V.M=V.en[t.o]||[];t.cd--;if(t.bl>0)t.bl--;if(t.sh>0)t.sh--;const ty=t.ty||'arrow';if(ty==='spawn'){if(--t.spT<=0){t.spT=600;spawnTroops(t)}}
  let nb=null,bd=ty==='mortar'?215:ty==='spawn'?0:175;for(const m of V.M){if(m.act==='die')continue;const d=dist(t,m);if(d<bd&&(ty!=='mortar'||d>28)){bd=d;nb=m}}
  if(nb&&ty==='mortar'){t.f=nb.x>t.x?1:-1;if(t.cd<=0){const F=48;V.proj.push({t:'shell',x:t.x,y:t.y,vx:(nb.x-t.x)/F,vy:(nb.y-t.y)/F,age:0,r:F,o:t.o,dmg:18+V.wave*2.2});t.cd=105;t.sh=12;ev({k:'sfx',s:'heavy'})}}
  else if(nb){t.f=nb.x>t.x?1:-1;if(t.cd<=0){const dx=nb.x-t.x,dy=nb.y-t.y,L=Math.hypot(dx,dy)||1;V.proj.push({t:'arrow',x:t.x,y:t.y,vx:dx/L*6,vy:dy/L*6,dmg:9+V.wave*1.3,o:t.o,age:0});t.cd=36;t.sh=8}}
  if(t.hp<=0&&!t.dead){t.dead=true;const p=V.P[t.o];if(p)p.towers=Math.max(0,p.towers-1);ev({k:'puff',x:t.x,y:t.y-10,c:'#8aa8b0',n:20});ev({k:'sfx',s:'heavy'})}}
 V.tw=V.tw.filter(t=>!t.dead)}
function updAllies(){const V=Wv;
 for(const a of V.al){a.at++;a.life--;if(V.arena)V.M=V.en[a.o]||[];if(a.cd>0)a.cd--;const p=V.P[a.o],K=ALLY[a.kind||'skel'];
  if(a.act==='rise'){if(a.at>30){a.act='walk';a.at=0}continue}
  if(a.act==='die')continue;if(a.life<=0){a.act='die';a.at=0;continue}
  if(a.kind==='comp'){updComp(a,p);continue}if(a.kind==='pet'){if(p)updPet(a,p);else{a.act='die';a.at=0}continue}if(K.mage){updMage(a,p,K);continue}if(K.tank){updShield(a,p,K);continue}
  const t=nearestMon(a,300);if(!t){a.act='idle';continue}
  const d=dist(a,t);a.f=t.x>a.x?1:-1;
  if(a.act==='light'){if(a.at===14&&p){if(K.cleave){for(const m of V.M)if(m.act!=='die'&&dist(a,m)<K.reach+MT[m.t].r)hitMon(p,m,K.dmg,{kb:3,chain:true,sx:a.x,sy:a.y});ev({k:'ring',x:a.x,y:a.y,r:K.reach,c:'#7dff9a'})}
    else if(d<K.reach+MT[t.t].r)hitMon(p,t,K.dmg*(a.kind==='shadow'&&p.st?1+p.st.shade*.15:1)*(K.troop?1+V.wave*.08:1),{kb:1.5,chain:true,sx:a.x,sy:a.y});p.hp=Math.min(p.maxhp,p.hp+1)}if(a.at>=30){a.act='walk';a.at=0}}
  else if(d>K.reach-6+MT[t.t].r){const dx=t.x-a.x,dy=t.y-a.y,L=Math.hypot(dx,dy)||1,sp=a.kind==='giant'?.85:1.15;a.x+=dx/L*sp;a.y+=dy/L*sp*.85;a.act='walk'}
  else if(a.cd<=0){a.act='light';a.at=0;a.cd=K.cd}}
 V.al=V.al.filter(a=>!(a.act==='die'&&a.at>30))}
function genChoices(n){const legP=.015+n*.0015,idx=[...UPG.keys()].filter(i=>!UPG[i].leg).sort(()=>Math.random()-.5).slice(0,3);
 return idx.map(i=>{const r=Math.random(),rr=r<legP?4:r<legP+.035?3:r<legP+.035+.11?2:r<legP+.035+.11+.25?1:0;
  if(rr===4&&Math.random()<.45){const LG=[...UPG.keys()].filter(j=>UPG[j].leg),L=LG[Math.random()*LG.length|0];if(!idx.includes(L))i=L}return{i,r:rr}})}
function applyUp(p,ch){const U=UPG[ch.i],v=upVal(ch),st=p.st;
 switch(U.k){case'hp':st.hp+=v/100;recalcHP(p);break;case'regen':case'aura':st[U.k]+=v;break;case'meteor':case'phoenix':case'hole':st[U.k]+=1;break;case'shade':st.shade+=v;break;case'orbit':st.orbit=Math.min(8,st.orbit+Math.min(3,v));break;case'falcon':case'guard':st[U.k]=Math.min(5,st[U.k]+Math.min(2,v));break;case'dashd':st.dashd+=v;break;
  default:if(U.k in CAP)st[U.k]=Math.min(CAP[U.k],st[U.k]+v/100);else st[U.k]+=v/100}
 p.stk[U.k]=(p.stk[U.k]||0)+1}
function chooseUp(slot,i){const p=Wv&&Wv.P[slot];if(!p||p.picked||!p.choices)return;const ch=p.choices[i];if(!ch)return;applyUp(p,ch);p.ups.push(ch);p.picked=true;
 ev({k:'num',x:p.x,y:p.y-60,v:UPG[ch.i].n+' '+upTxt(ch),c:RAR[ch.r].c});ev({k:'upfx',s:slot,u:UPG[ch.i].k,c:UPG[ch.i].c,x:p.x,y:p.y});ev({k:'sfx',s:'select'});if(ch.r>=3){ev({k:'ring',x:p.x,y:p.y,r:50,c:RAR[ch.r].c});ev({k:'sfx',s:'ult'})}}
function waveClear(){const V=Wv;V.phase='break';V.pt=0;V.proj=V.proj.filter(p=>p.o>=0&&p.t!=='meteor');const upRound=V.wave%2===0;
 for(const p of V.P){if(!p||p.gone)continue;const b=Math.round((10+V.wave*2)*p.st.coin);p.coins+=b;p.earned+=b;gainXP(p,15+V.wave*4);
  if(p.down){p.down=false;p.buf=null;p.hp=p.maxhp*.3;p.act='idle';p.at=0;p.inv=60}else p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.25);
  if(upRound){p.choices=genChoices(V.wave);p.picked=false}else{p.choices=null;p.picked=true}}
 V.bt=V.P.some(p=>p&&!p.gone&&(!p.picked||p.evoQ.length))?BREAK:360;
 V.banner='WELLE '+V.wave+' GESCHAFFT!';V.bsub=upRound?'UPGRADE-RUNDE!':'Upgrades nach Welle '+(V.wave+1);ev({k:'sfx',s:'select'})}
function makeSummary(){const V=Wv,rows=V.P.filter(Boolean).map(p=>({s:p.slot,ci:p.ci,dmg:Math.round(p.dmg),kills:p.kills,coins:p.earned,tw:p.built,lvl:p.lvl,evo:p.evo.slice()}));
 let mvp=rows[0];for(const r of rows)if(r.dmg>mvp.dmg||(r.dmg===mvp.dmg&&r.kills>mvp.kills))mvp=r;
 V.over={wave:V.wave,rows,mvp:mvp.s,df:V.df,wd:V.world||0};const best=+store.get('davud_best')||0;if(V.wave>best)store.set('davud_best',V.wave)}
function stepWaves(){
 const I=inputsAll();
 if(exitCheck()){quitToMenu();return}
 stepUpgInput();stepBuildMenu(I);
 if(NET.role==='guest'){sendIn(overlayUp()?{ax:0,ay:0}:I.all);return}
 const V=Wv;V.frame++;
 const ins=[0,1,2].map(s=>!V.P[s]?null:s===0?(overlayUp()?{ax:0,ay:0}:I.all):remoteIn(s));
 if(V.phase==='over'){V.pt++;for(const p of V.P)if(p&&p.down)p.at++;if(V.pt>=150&&scene==='waves'){scene='stats';statT=0}sendWaveSnap();return}
 if(V.phase==='intro'){V.pt++;if(V.pt>=100){V.phase='fight';V.banner='';V.bsub=''}}
 else if(V.phase==='fight'){const alive=V.M.filter(m=>m.act!=='die').length;
  if(V.q.length&&--V.spT<=0&&alive<45){spawnMon(V.q.shift());V.spT=Math.max(8,40-V.wave*1.5)*rnd(.6,1.3)/DIFF[V.df??1].spd}
  if(!V.q.length&&!alive)waveClear()}
 else if(V.phase==='break'){V.pt++;if(V.pt===110){V.banner='';V.bsub=''}
  const pend=V.P.filter(p=>p&&!p.gone&&(!p.picked||p.evoQ.length));
  if((!pend.length&&V.pt>=150)||V.pt>=V.bt){for(const p of pend){while(p.evoQ.length)chooseEvo(p.slot,Math.random()*2|0);if(!p.picked)chooseUp(p.slot,Math.random()*3|0)}nextWave()}}
 V.P.forEach((p,s)=>p&&updWP(p,ins[s]));
 updMons();updWProj();updTowers();updAllies();
 for(const p of V.P){if(!p||p.gone||!p.down)continue;let near=false;for(const q of V.P)if(q&&q!==p&&!q.down&&!q.gone&&dist(p,q)<30)near=true;
  if(near){p.rv++;if(p.rv>=120){p.down=false;p.buf=null;p.hp=p.maxhp*.4;p.inv=60;p.act='idle';p.at=0;ev({k:'heal',x:p.x,y:p.y-20});ev({k:'num',x:p.x,y:p.y-56,v:'WIEDERBELEBT!',c:'#7dff9a'})}}else p.rv=Math.max(0,p.rv-2)}
 const any=V.P.some(p=>p&&!p.gone),alive=V.P.some(p=>p&&!p.gone&&!p.down);
 if(any&&!alive){V.phase='over';V.pt=0;V.banner='GAME OVER';V.bsub='Welle '+V.wave+' erreicht';makeSummary();ev({k:'sfx',s:'ko'})}
 sendWaveSnap();
}
const r1=v=>Math.round(v*10)/10;
function sendWaveSnap(){const V=Wv;if(NET.role!=='host'||V.frame%2&&V.phase!=='over')return;
 sendAll({t:'ws',df:V.df,wd:V.world,w:V.wave,ph:V.phase,pt:V.pt,bt:V.bt,b:V.banner,bs:V.bsub,q:V.q.length,ov:V.over,
  P:V.P.map(p=>p&&{ci:p.ci,x:r1(p.x),y:r1(p.y),f:p.f,act:p.act,at:r1(p.at),mk:p.mv?p.mv.kind:0,hp:Math.ceil(p.hp),maxhp:p.maxhp,cd:p.cd,cdm:p.cdm,dcd:p.dcd,coins:p.coins,dmg:Math.round(p.dmg),
   kills:p.kills,towers:p.towers,down:p.down,rv:p.rv,gone:p.gone,flash:p.flash,inv:p.inv,dashD:p.dashD,choices:p.choices,picked:p.picked,ups:p.ups.length,
   lvl:p.lvl,xp:Math.round(p.xp),evo:p.evo,evoQ:p.evoQ,stk:p.stk,shield:p.shield,aura:p.st.aura,light:p.st.light,orbit:p.st.orbit,falcon:p.st.falcon,spin:p.spin,cd2:p.cd2,cd2m:p.cd2m,dr:p.drain?[r1(p.drx),r1(p.dry)]:0}),
  M:V.M.map(m=>[m.t,r1(m.x),r1(m.y),m.f,m.act,m.at,Math.round(m.hp),Math.round(m.maxhp),m.frz,m.flash,m.ps?1:0,m.bm||0,m.el||0]),
  pr:V.proj.map(p=>[p.t,r1(p.x),r1(p.y),r1(p.vx||0),r1(p.vy||0),p.age,p.r||0,p.col||0]),
  tw:V.tw.map(t=>[t.o,t.x,t.y,t.f,Math.round(t.hp),t.maxhp,t.sh,t.ty,t.bl|0]),al:V.al.map(a=>[r1(a.x),r1(a.y),a.f,a.act,a.at,a.kind,a.o,a.tx|0,a.ty|0]),e:outEv});outEv=[]}
function applyWaveSnap(d){
 if(!Wv)startWaves([0,1,2],[true,true,true]);if(scene!=='waves'&&scene!=='stats')scene='waves';
 const V=Wv;if(d.w!==V.wave)localPicked=-1;V.df=d.df;V.world=d.wd||0;V.wave=d.w;V.phase=d.ph;V.pt=d.pt;V.bt=d.bt;V.banner=d.b;V.bsub=d.bs;V.qn=d.q;V.over=d.ov;
 V.P=d.P.map((o,s)=>o?Object.assign(o,{slot:s,mv:o.mk?getMove(o.ci,o.mk):null,ups:{length:o.ups}}):null);
 V.M=d.M.map(a=>({t:a[0],x:a[1],y:a[2],f:a[3],act:a[4],at:a[5],hp:a[6],maxhp:a[7],frz:a[8],flash:a[9],ps:a[10],bm:a[11],el:a[12]}));
 V.proj=d.pr.map(a=>({t:a[0],x:a[1],y:a[2],vx:a[3],vy:a[4],age:a[5],r:a[6],col:a[7]||0}));
 V.tw=d.tw.map(a=>({o:a[0],x:a[1],y:a[2],f:a[3],hp:a[4],maxhp:a[5],sh:a[6],ty:a[7],bl:a[8]}));V.al=d.al.map(a=>({x:a[0],y:a[1],f:a[2],act:a[3],at:a[4],kind:a[5],o:a[6],tx:a[7],ty:a[8]}));
 for(const e of d.e)execEvent(e);
 if(V.phase==='over'&&V.pt>=150&&scene==='waves'){scene='stats';statT=0}}
// --- Auswahl: Entwicklung (Level 5/10) und Upgrades
const CARDX=i=>44+i*136,EVX=i=>58+i*190;
function evoOverlay(){if(scene!=='waves'||!Wv||Wv.phase!=='break')return false;const p=Wv.P[mySlot()];return!!(p&&!p.gone&&p.evoQ&&p.evoQ.length&&localEvo!==Wv.wave+'-'+p.evoQ[0])}
function upgOverlay(){if(scene!=='waves'||!Wv||Wv.phase!=='break'||evoOverlay())return false;const p=Wv.P[mySlot()];
 if(p&&p.evoQ&&p.evoQ.length&&localEvo!==Wv.wave+'-'+p.evoQ[0])return false;return!!(p&&!p.gone&&!p.picked&&p.choices&&localPicked!==Wv.wave)}
function overlayUp(){return evoOverlay()||upgOverlay()}
function stepUpgInput(){
 if(evoOverlay()){const p=Wv.P[mySlot()];if(anyP(['KeyA','ArrowLeft','KeyD','ArrowRight'])){upgSel=1-Math.min(1,upgSel);sfx('tick')}
  let pick=-1;['Digit1','Digit2'].forEach((k,i)=>{if(pressed.has(k))pick=i});if(anyP(['KeyF','Enter','Space']))pick=Math.min(1,upgSel);
  for(let i=0;i<2;i++)if(inR(EVX(i),52,174,168)){if(mouse.moved)upgSel=i;if(mouse.click)pick=i}
  if(pick>=0){localEvo=Wv.wave+'-'+p.evoQ[0];upgSel=0;if(NET.role==='guest'){sendHost({t:'evo',i:pick});p.evoQ=p.evoQ.slice(1)}else chooseEvo(0,pick)}return}
 if(!upgOverlay())return;
 if(anyP(['KeyA','ArrowLeft'])){upgSel=(upgSel+2)%3;sfx('tick')}if(anyP(['KeyD','ArrowRight'])){upgSel=(upgSel+1)%3;sfx('tick')}
 let pick=-1;['Digit1','Digit2','Digit3'].forEach((k,i)=>{if(pressed.has(k))pick=i});if(anyP(['KeyF','Enter','Space']))pick=upgSel;
 for(let i=0;i<3;i++){const x=CARDX(i);if(inR(x,64,116,120)){if(mouse.moved)upgSel=i;if(mouse.click)pick=i}}
 if(pick>=0){localPicked=Wv.wave;sfx('select');if(NET.role==='guest')sendHost({t:'up',i:pick});else chooseUp(0,pick)}}
function drawEvo(){const p=Wv.P[mySlot()],t=p.evoQ[0],C=CHARS[p.ci],S2T=t>=4;ctx.fillStyle='rgba(6,4,20,.82)';ctx.fillRect(-OX,0,CW,H);
 txt(S2T?'LEVEL '+EVOLV2[t-4]+' - SPEZIAL 2':'LEVEL '+EVOLV[t]+' - '+(t>=2?'AUFSTIEG':'ENTWICKLUNG'),W/2,12,16,S2T?S2[p.ci].c:'#c080ff','center');txt('Waehle den Weg fuer '+(S2T?S2[p.ci].n:C.sname.toUpperCase()),W/2,32,8,'#bfa8e8','center');
 for(let i=0;i<2;i++){const E=S2T?S2E(p.ci,t-4,i):EVO[p.ci][t][i],x=EVX(i),hv=i===upgSel,y=50-(hv?3:0),ev2=S2T?p.evo:p.evo.map((v,j)=>j===t?i:v),LC=lookC(p.ci,ev2),gc=S2T?S2[p.ci].c:E.look.glow||E.look.wg||'#c080ff';
  ctx.save();ctx.globalAlpha=.25+.15*Math.sin(tick*.1+i);ctx.fillStyle=gc;ctx.fillRect(x-5,y-5,184,178);ctx.restore();
  ctx.fillStyle=hv?'#f0d080':'#6a4a9a';ctx.fillRect(x-2,y-2,178,172);ctx.fillStyle=hv?'#1a1230':'#100a20';ctx.fillRect(x,y,174,168);
  txt('WEG '+(i+1),x+87,y+5,8,'#bfa8e8','center');txt(E.n,x+87,y+17,8,'#fff','center');
  const g=ctx.createRadialGradient(x+87,y+80,4,x+87,y+80,50);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(x,y+28,174,100);
  drawFighter(ctx,LC,x+87,y+122,1,poseOf({act:'idle',at:tick+i*30,ground:true}),1.25,{shadow:true,gy:y+122});
  wrap(E.d,20).slice(0,3).forEach((l,j)=>txt(l,x+87,y+132+j*11,8,'#e8dcff','center'))}
 txt('Tippen / 1 2',W/2,228,8,'#8a7aaa','center')}
function drawUpg(){const p=Wv.P[mySlot()];ctx.fillStyle='rgba(2,12,24,.78)';ctx.fillRect(-OX,0,CW,H);
 txt('WAEHLE EIN UPGRADE',W/2,22,16,'#f0d080','center');txt('noch '+Math.max(0,Math.ceil((Wv.bt-Wv.pt)/60))+'s  -  Tippen / 1 2 3  -  Upgrades stapeln sich',W/2,44,8,'#8ab','center');
 p.choices.forEach((ch,i)=>{const U=UPG[ch.i],R=RAR[ch.r],x=CARDX(i),hv=i===upgSel,y=64-(hv?3:0),val=upTxt(ch),have=(p.stk&&p.stk[U.k])||0;
  if(ch.r>=2){ctx.save();ctx.globalAlpha=.3+.2*Math.sin(tick*.15);ctx.fillStyle=R.c;ctx.fillRect(x-5,y-5,126,130);ctx.restore()}
  ctx.fillStyle=R.c;ctx.fillRect(x-2,y-2,120,124);ctx.fillStyle=hv?'#10283a':'#0a1a26';ctx.fillRect(x,y,116,120);
  if(ch.r===4)for(let k=0;k<5;k++){const a=tick*.05+k*1.26;circ(ctx,x+58+Math.cos(a)*22,y+36+Math.sin(a)*18,1.2,'#fff6c0')}
  txt(R.n,x+58,y+6,8,R.c,'center');circ(ctx,x+58,y+36,15,shade(U.c,-.5));circ(ctx,x+58,y+36,12,U.c);txt(U.sym,x+58,y+29,16,'#081018','center',null);
  txt(U.n,x+58,y+56,8,'#fff','center');txt(val,x+58,y+68,val.length>5?8:16,'#f0d080','center');
  wrap(U.d,13).slice(0,2).forEach((l,j)=>txt(l,x+58,y+88+j*10,8,'#9ab8c8','center'));
  if(have)txt('HAST: '+have+'x',x+58,y+109,8,'#7dff9a','center')})}

// ---------------------------------------------------------- SCHWIERIGKEIT, LEVIATHAN, NEUE GEGNER, UPGRADE-EFFEKTE
const DIFF=[{n:'LEICHT',hp:.7,dmg:.65,cnt:.85,spd:.9,coin:.9,elite:0,c:'#7dff9a'},{n:'NORMAL',hp:1,dmg:1,cnt:1,spd:1,coin:1,elite:.03,c:'#f0d080'},{n:'ALBTRAUM',hp:1.6,dmg:1.5,cnt:1.3,spd:1.15,coin:1.35,elite:.14,c:'#ff4060'}];
const segDist=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;const t=clamp(((px-ax)*dx+(py-ay)*dy)/L,0,1);return Math.hypot(px-ax-t*dx,py-ay-t*dy)};
const leviHead=m=>({x:m.x+m.f*22,y:m.y-84}),leviMouth=m=>({x:m.x+m.f*48,y:m.y-78});
function leviAI(m){const alive=Wv.P.filter(p=>p&&!p.down&&!p.gone);m.act='walk';m.y+=((MT[m.t].by||124)-m.y)*.05;
 if(!m.bm){m.dir=m.dir||1;m.x+=m.dir*.5;if(m.x>370||m.x<110)m.dir*=-1;if(alive.length){const cx=alive.reduce((s,p)=>s+p.x,0)/alive.length;m.f=cx>m.x?1:-1}}
 m.x=clamp(m.x,110,370);
 if(m.bm){m.bm[2]++;const bt=m.bm[2],mo=bossMouth(m),[tx,ty]=m.bm;
  if(bt===48){ev({k:'shake',v:6});ev({k:'sfx',s:'roar'})}
  if(bt>=48&&bt<74&&bt%8===0){for(const p of alive)if(segDist(p.x,p.y-14,mo.x,mo.y,tx,ty)<13)hurtP(p,14*m.dm,m);for(const tw of Wv.tw)if(segDist(tw.x,tw.y-14,mo.x,mo.y,tx,ty)<13)tw.hp-=14*m.dm}
  if(bt>=76)m.bm=0}
 else if(--m.cd<=0&&alive.length){const p=alive[Math.random()*alive.length|0],mo=bossMouth(m),dx=p.x-mo.x,dy=(p.y-14)-mo.y,L=Math.hypot(dx,dy)||1;m.bm=[Math.round(mo.x+dx/L*440),Math.round(mo.y+dy/L*440),0];m.cd=Math.max(70,150-Wv.wave*2);ev({k:'sfx',s:'magic'})}
 if(++m.sumT>=380){m.sumT=0;Wv.q.push(...MT[m.t].sum)}
 if(m.at%220===110&&alive.length){const p=alive[Math.random()*alive.length|0];Wv.proj.push({t:'slam',x:p.x,y:p.y,age:0,dmg:MT[m.t].dmg*m.dm*.8,o:-1})}
 for(const p of alive)if(dist(m,p)<40&&m.at%40===0)hurtP(p,10*m.dm,m)}
function spawnShade(p){const mine=Wv.al.filter(a=>a.o===p.slot&&a.kind==='shadow'&&a.act!=='die');if(mine.length>=4)mine[0].life=0;
 const x=clamp(p.x-p.f*14,ARENA.x0,ARENA.x1);Wv.al.push({o:p.slot,x,y:p.y,f:p.f,act:'rise',at:0,cd:10,life:480,kind:'shadow'});ev({k:'puff',x,y:p.y-10,c:'#8040ff',n:14})}
function bez(p0,p1,p2,u){const a=1-u;return[a*a*p0[0]+2*a*u*p1[0]+u*u*p2[0],a*a*p0[1]+2*a*u*p1[1]+u*u*p2[1]]}
function drawLevia(m,col,T){const fin=(T&&T.fin)||'#3ae0c0';const x=m.x,y=m.y,f=m.f,t=m.at,h=leviHead(m),dk=shade(col,-.4),lt=shade(col,.35);
 ell(ctx,x-f*30,y+2,70,14,'rgba(10,40,70,.6)');ell(ctx,x-f*30,y+2,54,9,'rgba(120,220,240,.18)');
 const P0=[x-f*64,y+4],P1=[x-f*34,y-78+Math.sin(t*.04)*4],P2=[x-f*4,y+4],P3=[x+f*24,y-40],H=[h.x-f*6,h.y+8],a1=[],a2=[];
 for(let i=0;i<=12;i++){a1.push(bez(P0,P1,P2,i/12));a2.push(bez(P2,P3,H,i/12))}
 const seg=(arr,w0,w1)=>{for(let i=0;i<arr.length-1;i++){const w=w0+(w1-w0)*i/(arr.length-1);sline(ctx,w+2.5,OUT,arr[i][0],arr[i][1],arr[i+1][0],arr[i+1][1]);sline(ctx,w,i%2?col:shade(col,-.12),arr[i][0],arr[i][1],arr[i+1][0],arr[i+1][1])}};
 seg(a1,8,15);for(let i=2;i<11;i+=2){const[a,b]=a1[i];poly(ctx,[{x:a-4,y:b-6},{x:a-f*2,y:b-16},{x:a+4,y:b-6}],fin)}
 seg(a2,15,12);for(let i=1;i<12;i+=2){const[a,b]=a2[i];circ(ctx,a,b+3,2,lt)}
 const jaw=m.bm?Math.min(1,m.bm[2]/30):0;
 ctx.save();ctx.translate(h.x,h.y);ctx.scale(f,1);
 ctx.save();ctx.translate(-6,6);ctx.rotate(jaw*.5);pl(ctx,[[-1,-1],[29,1],[27,9],[-1,9]],OUT);pl(ctx,[[0,0],[28,2],[26,8],[0,8]],dk);for(let i=0;i<5;i++)pl(ctx,[[5+i*5,1],[7+i*5,-3],[9+i*5,1]],'#eee');ctx.restore();
 pl(ctx,[[-15,-13],[10,-11],[29,-4],[31,5],[-11,9]],OUT);pl(ctx,[[-13,-11],[10,-9],[27,-3],[29,3],[-9,7]],col);
 for(let i=0;i<4;i++)pl(ctx,[[6+i*5,3],[8+i*5,7],[10+i*5,3]],'#eee');
 sline(ctx,3,'#d8e8e0',-8,-10,-20,-22,-30,-20);sline(ctx,2.5,'#d8e8e0',-2,-11,-8,-26,-16,-32);pl(ctx,[[-14,-6],[-26,-14],[-22,0]],fin);
 circ(ctx,8,-4,3.4,OUT);circ(ctx,8,-4,2.6,m.bm?'#ffffff':'#7fffd0');rc(ctx,8,-4,1,4,'#033');ctx.restore();}
function drawPuffer(m,T,col){const inf=m.act==='wind'?Math.min(1,m.at/T.wind):0,x=m.x,y=m.y-12+Math.sin(m.at*.1)*1.5,r=7+inf*6,f=m.f;
 for(let i=0;i<12;i++){const a=i*.524;Lp(ctx,{x:x+Math.cos(a)*r,y:y+Math.sin(a)*r},{x:x+Math.cos(a)*(r+3+inf*2),y:y+Math.sin(a)*(r+3+inf*2)},1.2,'#8a6a18')}
 poly(ctx,[{x:x-f*r,y},{x:x-f*(r+7),y:y-5},{x:x-f*(r+7),y:y+5}],'#c09a30');
 circ(ctx,x,y,r+.8,OUT);circ(ctx,x,y,r,col);ell(ctx,x,y+r*.35,r*.7,r*.45,'#fff4c0');
 circ(ctx,x+f*r*.45,y-r*.3,2.4,'#fff');circ(ctx,x+f*r*.55,y-r*.3,1.2,'#111');circ(ctx,x+f*r*.85,y+r*.15,1.3,'#7a3a10');
 if(inf>.6&&tick%6<3){ctx.strokeStyle='#ff3030';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r+6,0,7);ctx.stroke()}}
function drawUpFx(f){const p=Wv&&Wv.P[f.s];if(!p||p.gone)return;const q=1-f.l/50,x=p.x,y=p.y,cy=y-20,c=f.c;
 ctx.save();ctx.globalAlpha=Math.min(1,f.l/14);
 ctx.save();ctx.globalAlpha*=.35*(1-q*.5);const g=ctx.createRadialGradient(x,cy,2,x,cy,30);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-30,cy-30,60,60);ctx.restore();
 switch(f.u){
 case'spd':case'dashd':for(let i=0;i<6;i++){const yy=y-6-i*7,len=10+((i*7+tick*3)%14);Lp(ctx,{x:x-p.f*(8+q*6),y:yy},{x:x-p.f*(8+q*6+len),y:yy},1.5,i%2?'#4fa8ff':'#bfefff')}break;
 case'light':for(let j=0;j<3;j++){let a=rnd(0,6.28),xx=x+Math.cos(a)*12,yy=cy+Math.sin(a)*18;ctx.strokeStyle=j%2?'#fff':'#9fe8ff';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(xx,yy);for(let s=0;s<4;s++){xx+=rnd(-6,6);yy+=rnd(-6,6);ctx.lineTo(xx,yy)}ctx.stroke()}break;
 case'aura':{const r=10+q*30;ctx.strokeStyle='#ff7a20';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.5,0,0,7);ctx.stroke();for(let i=0;i<8;i++){const a=i*.785+q*2,fx=x+Math.cos(a)*r,fy=y+Math.sin(a)*r*.5;poly(ctx,[{x:fx-2,y:fy},{x:fx,y:fy-8},{x:fx+2,y:fy}],i%2?'#ff6a20':'#ffd040')}break}
 case'crit':case'critd':{const r=8+q*16;ctx.strokeStyle='#ff3030';ctx.lineWidth=2;for(let i=0;i<8;i++){const a=i*.785+q*3;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.4,cy+Math.sin(a)*r*.4);ctx.lineTo(x+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke()}break}
 case'hp':case'regen':case'ls':for(let i=0;i<4;i++)txt('+',x-12+i*8,cy+10-((q*40+i*9)%40),8,f.u==='ls'?'#ff4060':'#7dff9a','center',null);break;
 case'armor':case'thorns':ctx.strokeStyle=f.u==='armor'?'#e0f0ff':'#a0c060';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,cy,14+q*4,24+q*4,0,0,7);ctx.stroke();break;
 case'coin':for(let i=0;i<5;i++){const a=i*1.26+q*4,xx=x+Math.cos(a)*14,yy=cy-q*20+Math.sin(a)*6;circ(ctx,xx,yy,2.6,'#b08a1a');circ(ctx,xx,yy,1.8,'#ffd040')}break;
 case'frost':for(let i=0;i<6;i++){const a=i*1.05+q,xx=x+Math.cos(a)*16,yy=cy+Math.sin(a)*20;poly(ctx,[{x:xx,y:yy-4},{x:xx+2,y:yy},{x:xx,y:yy+4},{x:xx-2,y:yy}],'#e0faff')}break;
 case'poison':for(let i=0;i<6;i++)circ(ctx,x-10+i*4,cy+12-((q*30+i*7)%34),1.5+i%2,'#5aff6a');break;
 case'shade':for(let i=0;i<6;i++){const a=i*1.05-q*3;circ(ctx,x+Math.cos(a)*(10+q*8),cy+Math.sin(a)*14,3,'rgba(120,60,220,.6)')}break;
 case'as':{ctx.strokeStyle='#ffd040';ctx.lineWidth=2;for(let i=0;i<2;i++){const a=q*12+i*Math.PI;ctx.beginPath();ctx.arc(x,cy,14,a,a+1.2);ctx.stroke()}break}
 case'orbit':for(let i=0;i<4;i++){const a=q*10+i*1.57,r=10+q*20;rc(ctx,x+Math.cos(a)*r-1,cy+Math.sin(a)*r*.6-5,2,10,'#e8f0ff')}break;
 case'exec':{const r=6+q*12;ctx.strokeStyle='#ff3040';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-r,cy-r);ctx.lineTo(x+r,cy+r);ctx.moveTo(x+r,cy-r);ctx.lineTo(x-r,cy+r);ctx.stroke();break}
 case'falcon':for(let i=0;i<3;i++){const fx=x-14+i*14,fy=cy-q*40-i*4;poly(ctx,[{x:fx,y:fy},{x:fx-7,y:fy-4},{x:fx+7,y:fy-4}],'#7fffd4')}break;
 case'hole':{const r=8+q*22;circ(ctx,x,cy,r,'rgba(40,10,80,.6)');circ(ctx,x,cy,r*.5,'#05000a');break}
 default:{const r=8+q*26;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(x,cy,r*.6,r*.8,0,0,7);ctx.stroke()}}
 ctx.restore()}

// ---------------------------------------------------------- DJ-ZAUBERER (Lobby-Begleiter)
const DJL=['Yo! Waehlt schneller, der Drop kommt gleich!','Du kommst hier nicht vorbei... ohne Bass!','Ein Zauberer kommt nie zu spaet. Nur der Beat.',
 'Flieht, ihr Narren! ...auf die Tanzflaeche!','Der Kraken hat 8 Arme und null Rhythmus.','Atlantis? Eher Atlan-TECHNO.','Mein Stab hat mehr Bass als deine Boxen.',
 'Pfeifenkraut und 140 BPM. Perfekt.','Kael ist so schnell, der ueberholt den Beat.','Malachar sammelt Knochen. Ich Schallplatten.','Upgrades stapeln sich. Wie meine Vinyls.',
 'Psst! Das ist mein Lieblingssong!','Ich bin nicht alt. Ich bin VINTAGE.','Ein Bass, sie alle zu knechten...','Die Haie hassen Techno. Gut so.',
 'Brakk tanzt wie ein Erdbeben. Respekt.','Albtraum-Modus? Mutig. Ich hol Popcorn.','Der Leviathan hat mal meine Kopfhoerer geklaut.','Seraphine fliegt. Ich auch. Innerlich.',
 'Level 5? Da fuehlt man sich wie neu gemixt.','Drueck BEREIT. Der DJ wartet nicht ewig.','Noch eine Runde? Immer noch eine Runde.'];
const DJ_LOCK=['Gute Wahl! ...glaub ich.','Uh, der ist stark. Wie mein Bass.','Mutig! Gefaellt mir.','Den haett ich auch genommen. Vielleicht.'];
const DJ={t:0,msg:'',shown:0,order:[]};
function djSay(m){DJ.msg=m;DJ.shown=0;DJ.t=0}
function stepDJ(){DJ.t++;if(DJ.shown<DJ.msg.length)DJ.shown+=.7;if(DJ.t>330||(!DJ.msg&&DJ.t>50)){if(!DJ.order.length)DJ.order=[...DJL.keys()].sort(()=>Math.random()-.5);djSay(DJL[DJ.order.pop()])}}
function drawDJ(X,Y){const t=tick,beat=Math.sin(t*.29),bob=Math.max(0,beat)*2.2,dance=(t%660)>460,smoke=(t%780)>650,sw=Math.sin(t*.145)*(dance?3:1.2),hue=(t*4)%360;
 ctx.save();ctx.translate(X,Y);ctx.scale(.82,.82);
 ell(ctx,0,1,15,3,'rgba(0,0,0,.45)');
 for(let i=0;i<3;i++){const ph=((t*.6+i*40)%120)/120,nx=-16+i*7+Math.sin(ph*6+i)*4,ny=-52-ph*30,nc=`hsl(${(t*3+i*120)%360},90%,70%)`;ctx.save();ctx.globalAlpha=1-ph;circ(ctx,nx,ny,1.9,nc);Lp(ctx,{x:nx+1.7,y:ny},{x:nx+1.7,y:ny-7},1,nc);Lp(ctx,{x:nx+1.7,y:ny-7},{x:nx+4,y:ny-5},1,nc);ctx.restore()}
 const x=sw,hb=-bob,lift=dance?Math.max(0,Math.sin(t*.29))*4:Math.max(0,beat)*2;
 ell(ctx,x-5,-1-lift,4.5,2.2,'#2a2018');ell(ctx,x+5,-1,4.5,2.2,'#2a2018');
 const pump=dance?Math.abs(Math.sin(t*.29))*7:Math.max(0,beat)*3,sx=x+13,sy=-24-pump;
 Lp(ctx,{x:sx-1,y:sy+22},{x:sx+2,y:sy-18},2.6,'#5a3a22');
 const g=ctx.createRadialGradient(sx+2,sy-20,1,sx+2,sy-20,11);g.addColorStop(0,`hsla(${hue},100%,75%,.9)`);g.addColorStop(1,`hsla(${hue},100%,60%,0)`);ctx.fillStyle=g;ctx.fillRect(sx-9,sy-31,22,22);circ(ctx,sx+2,sy-20,2.8,`hsl(${hue},100%,82%)`);
 poly(ctx,[{x:x-8.5,y:-35+hb},{x:x+8.5,y:-35+hb},{x:x+14,y:0},{x:x-14,y:0}],OUT);poly(ctx,[{x:x-7.5,y:-34+hb},{x:x+7.5,y:-34+hb},{x:x+13,y:-1},{x:x-13,y:-1}],'#5d5e6e');
 poly(ctx,[{x:x-2,y:-30+hb},{x:x+2,y:-30+hb},{x:x+4,y:-1},{x:x-4,y:-1}],'#4a4b5a');rc(ctx,x,-20+hb*.5,22,2.5,'#2a2a30');rc(ctx,x+3,-20+hb*.5,3,3,'#d4b050');
 const ly=-31+hb;
 if(smoke){part(ctx,{x:x-8,y:ly},{x:x-6,y:-23+hb},3.4,'#5d5e6e',1);part(ctx,{x:x-6,y:-23+hb},{x:x+3,y:-36+hb},3,'#5d5e6e',1)}
 else{const ah=dance?Math.sin(t*.29+1)*8:0;part(ctx,{x:x-8,y:ly},{x:x-13,y:-22+hb-ah},3.4,'#5d5e6e',1);part(ctx,{x:x-13,y:-22+hb-ah},{x:x-15,y:-12+hb-ah*1.6},3,'#5d5e6e',1);circ(ctx,x-15,-12+hb-ah*1.6,1.9,'#e2c2a6')}
 part(ctx,{x:x+8,y:ly},{x:sx-2,y:sy+2},3.4,'#5d5e6e',1);circ(ctx,sx-1,sy+1,2,'#e2c2a6');
 const hx=x+1+(dance?Math.sin(t*.29)*1.5:0),hy=-40+hb*1.4+Math.max(0,Math.sin(t*.58))*1.2;
 ocirc(ctx,hx,hy,5,'#e2c2a6',1);
 poly(ctx,[{x:hx-5,y:hy},{x:hx+5,y:hy},{x:hx+3+sw*.3,y:hy+15},{x:hx+sw*.6,y:hy+20},{x:hx-3+sw*.3,y:hy+14}],'#f2f2f2');poly(ctx,[{x:hx-4,y:hy+2},{x:hx+4,y:hy+2},{x:hx+1,y:hy+6}],'#dadada');
 Lp(ctx,{x:hx-3,y:hy-1},{x:hx-1,y:hy-1},.9,'#3a2a20');Lp(ctx,{x:hx+1.5,y:hy-1},{x:hx+3.5,y:hy-1},.9,'#3a2a20');rc(ctx,hx-2,hy-2.6,3.6,1.3,'#eee');rc(ctx,hx+2.5,hy-2.6,3.6,1.3,'#eee');
 poly(ctx,[{x:hx-11,y:hy-4},{x:hx+11,y:hy-4},{x:hx+9,y:hy-6.8},{x:hx-9,y:hy-6.8}],'#4a4b58');
 poly(ctx,[{x:hx-6,y:hy-6},{x:hx+6,y:hy-6},{x:hx+1+sw*.8,y:hy-22},{x:hx-5+sw,y:hy-31}],'#5d5e6e');rc(ctx,hx,hy-7.5,12,2,'#2a2a30');
 ctx.strokeStyle='#111';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(hx-6,hy-1);ctx.quadraticCurveTo(hx,hy-16,hx+6,hy-1);ctx.stroke();
 for(const sd of[-1,1]){rc(ctx,hx+sd*6,hy,4.6,6.4,'#151515');rc(ctx,hx+sd*6.6,hy,1.5,4,`hsl(${(hue+180)%360},100%,60%)`)}
 if(smoke){Lp(ctx,{x:hx+1,y:hy+3},{x:hx+8,y:hy+5},1.3,'#4a2a10');rc(ctx,hx+8.6,hy+3.5,3,3.6,'#5a3418');circ(ctx,hx+8.6,hy+2,1.2,`rgba(255,${120+Math.random()*80|0},40,.9)`)}
 const sp=(t%780)-640;if(sp>0)for(let i=0;i<5;i++){const a=((sp*1.2+i*14)%70)/70;ctx.save();ctx.globalAlpha=(1-a)*.5;circ(ctx,hx+9+a*10+Math.sin(a*8+i)*3,hy-a*30,2+a*5,'#cfd4dc');ctx.restore()}
 ctx.restore();
 if(DJ.msg&&DJ.t<250){const lines=wrap(DJ.msg,20),wd=Math.max(...lines.map(l=>l.length))*8+10,hh=lines.length*10+7,bx=clamp(X+24-wd,4,W-4-wd),by=Y-66-hh;
  ctx.fillStyle=OUT;ctx.fillRect(bx-1,by-1,wd+2,hh+2);ctx.fillStyle='#f4ecd8';ctx.fillRect(bx,by,wd,hh);poly(ctx,[{x:X-7,y:by+hh},{x:X+2,y:by+hh},{x:X-3,y:by+hh+7}],'#f4ecd8');
  let left=Math.floor(DJ.shown);lines.forEach((l,i)=>{txt(l.slice(0,Math.max(0,left)),bx+5,by+4+i*10,8,'#2a1a10','left',null);left-=l.length+1})}}

// ---------------------------------------------------------- WELLEN: ZEICHNEN
function monPose(m,T){if(m.act==='die')return lp(HIT,KO,clamp(m.at/16,0,1));if(m.act==='hit')return lp(HIT,IDLE,clamp(m.at/10,0,1)*.5);
 if(m.act==='wind')return lp(IDLE,T.ranged?L_WIND:H_WIND,ease(clamp(m.at/T.wind,0,1)));if(m.act==='atk')return lp(T.ranged?CAST:H_HIT,IDLE,clamp(m.at/8,0,1));
 return poseOf({act:'walk',at:m.at,ground:true})}
function drawCrab(m,T,col){const x=m.x,y=m.y,w=m.act==='wind'?Math.min(1,m.at/T.wind):m.act==='atk'?1-m.at/8:0,ph=m.at*.4;
 ctx.lineCap='round';for(let i=0;i<3;i++)for(const sd of[-1,1]){const lx=x+sd*(5+i*3);Lp(ctx,{x:lx,y:y-6},{x:lx+sd*5,y:y+Math.sin(ph+i+sd)*1.5},1.8,'#6a2010')}
 for(const sd of[-1,1]){const cx=x+sd*14,cy=y-12-w*7;Lp(ctx,{x:x+sd*8,y:y-9},{x:cx,y:cy},3.2,'#a03a1c');circ(ctx,cx,cy-2,5.6,OUT);circ(ctx,cx,cy-2,4.8,col);poly(ctx,[{x:cx-1,y:cy-6},{x:cx+sd*6,y:cy-10-w*3},{x:cx+sd*2,y:cy-3}],'#b04420')}
 ell(ctx,x,y-9,13.5,8.5,OUT);ell(ctx,x,y-9,12.5,7.5,col);ell(ctx,x-2,y-12,7,3,'rgba(255,210,170,.4)');
 for(const sd of[-1,1]){Lp(ctx,{x:x+sd*3,y:y-14},{x:x+sd*4,y:y-20},1.3,'#6a2010');circ(ctx,x+sd*4,y-21,1.8,'#111')}}
function drawEel(m,T,col){const x=m.x,y=m.y-7,f=m.f,ph=m.at*.3,pts=[];for(let i=0;i<10;i++)pts.push([x-f*(i*3.4-9),y+Math.sin(ph-i*.7)*3*(i/10+.3)]);
 for(let i=pts.length-1;i>0;i--){const w=6.5-i*.45;sline(ctx,w+1.5,OUT,pts[i][0],pts[i][1],pts[i-1][0],pts[i-1][1]);sline(ctx,w,col,pts[i][0],pts[i][1],pts[i-1][0],pts[i-1][1])}
 for(let i=1;i<8;i+=2)circ(ctx,pts[i][0],pts[i][1]-1,1.1,'#e8ff60');const[hx,hy]=pts[0],o=m.act==='wind'?.7:.15;
 poly(ctx,[{x:hx,y:hy-3},{x:hx+f*8,y:hy-1-o*3},{x:hx,y:hy+1}],col);poly(ctx,[{x:hx,y:hy},{x:hx+f*7,y:hy+1+o*3},{x:hx,y:hy+3}],'#1f5a38');circ(ctx,hx+f*2,hy-2,1.3,'#ffea60')}
function drawJelly(m,T,col){const bob=Math.sin(m.at*.08)*3,x=m.x,y=m.y-22+bob,gl=m.act==='wind'?m.at/T.wind:0;
 ctx.save();ctx.globalAlpha*=.8;for(let i=0;i<5;i++){const tx=x-8+i*4;ctx.strokeStyle='#ffb0e8';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(tx,y);for(let j=1;j<=4;j++)ctx.lineTo(tx+Math.sin(m.at*.15+i+j)*2,y+j*4.5);ctx.stroke()}
 circ(ctx,x,y-2,14+gl*7,`rgba(255,120,220,${.15+gl*.35})`);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,11,Math.PI,0);ctx.quadraticCurveTo(x,y+5,x-11,y);ctx.fill();ctx.restore();
 circ(ctx,x-3,y-5,2.2,'#fff6ff');if(gl>.5&&tick%4<2)Lp(ctx,{x:x+rnd(-14,14),y:y+rnd(0,16)},{x:x+rnd(-14,14),y:y+rnd(0,16)},1,'#fff')}
function drawKraken(m,col){const x=m.x,y=m.y,t=m.at;ell(ctx,x,y,64,14,'rgba(10,40,70,.6)');ell(ctx,x,y,48,9,'rgba(120,200,230,.18)');
 for(let i=0;i<8;i++){const sd=i<4?-1:1,k=i%4,pts=[];for(let j=0;j<=10;j++){const u=j/10;pts.push([x+sd*(16+u*(40+k*13)),y-6-Math.sin(u*Math.PI)*(16+k*7)+Math.sin(t*.06+i+u*4)*6*u])}
  for(let j=0;j<10;j++){const w=10-j*.85;sline(ctx,w+2,OUT,pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1]);sline(ctx,w,j%2?col:'#8a3a8a',pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1])}
  for(let j=2;j<9;j+=2)circ(ctx,pts[j][0],pts[j][1]+2,1.2,'#ffb0d8')}
 ell(ctx,x,y-38,31,35,OUT);ell(ctx,x,y-38,29,33,col);ell(ctx,x-8,y-52,12,10,'rgba(255,160,230,.25)');for(let i=0;i<6;i++)circ(ctx,x-18+i*7,y-60+(i%2)*10,2.2,'#5a1a5a');
 for(const sd of[-1,1]){circ(ctx,x+sd*11,y-28,6.5,OUT);circ(ctx,x+sd*11,y-28,5.6,'#ffd040');rc(ctx,x+sd*11,y-28,1.6,8,'#111')}
 ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-12,y-16);ctx.quadraticCurveTo(x,y-10,x+12,y-16);ctx.stroke()}
function drawMon(m){const T=MT[m.t],alpha=m.act==='die'?Math.max(0,1-m.at/24):1;ctx.save();ctx.globalAlpha=alpha;
 if(m.el){ctx.save();ctx.globalAlpha=alpha*(.35+.15*Math.sin(tick*.2));ell(ctx,m.x,m.y,T.r+9,5,'#ffd040');ctx.restore()}
 if(!T.boss){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(m.x,m.y+1,T.r+2,3,0,0,7);ctx.fill()}
 const tint=m.flash>0?'#fff':m.frz>0?'#a8dcff':m.ps&&tick%20<6?'#9aff9a':null;
 const hdf=typeof HDMON!=='undefined'&&HD.on&&(HDMON[m.t]||HDMON[T.dr]);
 if(hdf)hdf(m,T,tint);else switch(T.dr){
 case'f':drawFighter(ctx,T.C,m.x,m.y,m.f,monPose(m,T),m.el?1.2:1,{flash:m.flash,psh:1,gy:m.y,tint:m.frz>0?'#a8dcff':m.ps&&tick%20<6?'#9aff9a':null});break;
 case'crab':drawCrab(m,T,tint||'#d8562e');break;case'eel':drawEel(m,T,tint||'#2f8a58');break;case'jelly':drawJelly(m,T,tint||'#ff8ad8');break;
 case'kraken':drawKraken(m,tint||'#7a2a7a');break;case'levia':drawLevia(m,tint||T.col||'#1f6a7a',T);break;case'puffer':drawPuffer(m,T,tint||'#e8c040');break;
 case'bat':drawBat(m,T,tint||T.col);break;case'wisp':drawWisp(m,T,tint||T.col);break;case'ghost':drawGhost(m,T,tint||T.col);break;case'wolfs':drawWolfS(m,T,tint||T.col);break;
 case'spider':drawSpider(m,T,tint||T.col,1);break;case'spiderq':drawSpider(m,T,tint||T.col,3.8);break;case'giant':drawGiantBoss(m,T);break}
 if(T.ai==='beam'&&m.bm&&!(m.bm[3]>1)&&m.act!=='die')drawBeam(m,T);
 if(m.el&&m.act!=='die')drawCrown(m.x,m.y-T.h*(T.dr==='f'?1.2:1)-8,.5);
 if(m.ps&&tick%10<5)circ(ctx,m.x+rnd(-6,6),m.y-T.h*.6+rnd(-6,6),1.5,'#5aff6a');
 if(m.frz>0){ctx.globalAlpha=alpha*.35;ell(ctx,m.x,m.y-T.h*.45,T.r+5,T.h*.55,'#d8f6ff')}
 if(m.act==='wind'&&!T.boss&&tick%6<3){ctx.globalAlpha=1;circ(ctx,m.x,m.y-T.h-2,2,'#ff4040')}
 ctx.restore();
 if(!T.boss&&m.hp<m.maxhp&&m.act!=='die'){const w=18,y=m.y-T.h-6;ctx.fillStyle='#200';ctx.fillRect(m.x-w/2,y,w,2);ctx.fillStyle=m.ps?'#5aff6a':'#e04040';ctx.fillRect(m.x-w/2,y,w*Math.max(0,m.hp/m.maxhp),2)}}
function drawTowerHL(t){const P=Wv.P[t.o],col=P?arCol(P):'#ffffff',pu=.3+.12*Math.sin(tick*.1+t.x);ctx.save();ctx.globalAlpha=pu;ell(ctx,t.x,t.y+1,20,6.5,col);ctx.globalAlpha=.95;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(t.x,t.y+1,18,5.6,0,0,7);ctx.stroke();ctx.restore();
 const ty=t.y-(t.ty==='mortar'?44:70)+Math.sin(tick*.08+t.x)*2;poly(ctx,[{x:t.x,y:ty-6},{x:t.x+5,y:ty},{x:t.x,y:ty+6},{x:t.x-5,y:ty}],OUT);poly(ctx,[{x:t.x,y:ty-4.5},{x:t.x+3.6,y:ty},{x:t.x,y:ty+4.5},{x:t.x-3.6,y:ty}],col)}
function drawTowerBlink(t){if(!(t.bl>0))return;const on=(t.bl%16)<8,a=Math.min(1,t.bl/30);if(!on)return;ctx.save();ctx.globalAlpha=.55*a;ctx.fillStyle='#ffffff';ctx.fillRect(t.x-15,t.y-72,30,74);ctx.globalAlpha=.9*a;ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(t.x,t.y+1,22+(100-t.bl)*.15,7,0,0,7);ctx.stroke();ctx.restore()}
function drawMortar(t){const x=t.x,y=t.y,rc2=t.sh>0?t.sh/12:0;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+1,14,3.5,0,0,7);ctx.fill();
 ctx.fillStyle=OUT;ctx.fillRect(x-13,y-13,26,14);ctx.fillStyle='#6a6a70';ctx.fillRect(x-12,y-12,24,12);ctx.fillStyle='#8a8a92';ctx.fillRect(x-12,y-12,24,3);ctx.fillStyle='#4a4a50';for(let i=0;i<3;i++)ctx.fillRect(x-12+i*9,y-7,1,7);
 ctx.save();ctx.translate(x,y-13);ctx.scale(t.f,1);ctx.rotate(-.75+rc2*.25);ctx.fillStyle=OUT;ctx.fillRect(-5,-1,20,10);ctx.fillStyle='#4a4a56';ctx.fillRect(-4,0,18,8);ctx.fillStyle='#6a6a78';ctx.fillRect(-4,1,18,2);ctx.fillStyle='#d4b050';ctx.fillRect(4,0,2,8);ctx.fillStyle='#111';ctx.fillRect(12,1,2,6);ctx.restore();
 if(t.sh>8){circ(ctx,x+t.f*12,y-26,6,'rgba(255,180,80,.6)');circ(ctx,x+t.f*12,y-26,3,'#fff0a0')}
 rc(ctx,x-t.f*10,y-26,1,14,'#5a4a3a');poly(ctx,[{x:x-t.f*10,y:y-31},{x:x-t.f*3,y:y-28},{x:x-t.f*10,y:y-25}],PCOL[t.o]);
 if(t.hp<t.maxhp){ctx.fillStyle='#200';ctx.fillRect(x-10,y-38,20,2);ctx.fillStyle='#d4b050';ctx.fillRect(x-10,y-38,20*t.hp/t.maxhp,2)}}
function drawBarracks(t){const x=t.x,y=t.y;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+1,16,4,0,0,7);ctx.fill();
 ctx.fillStyle=OUT;ctx.fillRect(x-15,y-21,30,22);ctx.fillStyle='#6a4a2a';ctx.fillRect(x-14,y-20,28,20);ctx.fillStyle='#7e5a34';for(let i=0;i<4;i++)ctx.fillRect(x-14,y-18+i*5,28,1);
 poly(ctx,[{x:x-18,y:y-19},{x:x,y:y-36},{x:x+18,y:y-19}],OUT);poly(ctx,[{x:x-16,y:y-20},{x,y:y-34},{x:x+16,y:y-20}],'#8a2a1a');poly(ctx,[{x:x-16,y:y-20},{x,y:y-34},{x:x-6,y:y-20}],'#a03a22');
 ctx.fillStyle='#1a0e06';ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x-5,y-9);ctx.arc(x,y-9,5,Math.PI,0);ctx.lineTo(x+5,y);ctx.fill();
 const pu=.5+.5*Math.sin(tick*.1);ctx.fillStyle=`rgba(125,255,154,${.25+pu*.35})`;ctx.fillRect(x-11,y-15,4,4);ctx.fillRect(x+7,y-15,4,4);
 rc(ctx,x,y-48,1,14,'#5a4a3a');poly(ctx,[{x,y:y-48},{x:x+9+Math.sin(tick*.15)*1.5,y:y-45},{x,y:y-42}],PCOL[t.o]);
 for(const sd of[-1,1]){ctx.save();ctx.translate(x+sd*12,y-24);ctx.rotate(sd*.5);rc(ctx,-.5,-6,1.2,12,'#c9d0d9');ctx.restore()}
 if(t.hp<t.maxhp){ctx.fillStyle='#200';ctx.fillRect(x-12,y-54,24,2);ctx.fillStyle='#d4b050';ctx.fillRect(x-12,y-54,24*t.hp/t.maxhp,2)}}
function drawPet(a){const P=Wv.P[a.o],ci=P?P.ci:0,b=CHARS[ci].beast,k=.27,air=b.type==='dragon'?.55:0,bob=a.act==='walk'?Math.abs(Math.sin(tick*.2))*2:Math.sin(tick*.06)*1;
 let alpha=a.act==='die'?Math.max(0,1-a.at/30):1;const q=a.act==='atk'?a.at:0,st={l:q<20?q/20*.6:q<44?.6*(1-(q-20)/24):0,j:q>=14&&q<44?1:0,r:0,d:0,br:0,air};
 ctx.save();ctx.globalAlpha=alpha*.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(a.x,a.y+1,15,3.5,0,0,7);ctx.fill();ctx.globalAlpha=alpha*.7;ctx.strokeStyle=PCOL[a.o];ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(a.x,a.y+1,13,3,0,0,7);ctx.stroke();ctx.restore();
 ctx.save();ctx.globalAlpha=alpha;ctx.translate(a.x,a.y-bob-air*45*k);ctx.scale(a.f*k,k);const r=BEASTFN[b.type](ctx,b,st,tick+a.o*40);ctx.restore();
 if(q>=20&&q<40&&alpha>0){const mx=a.x+a.f*k*r.mouth[0],my=a.y-bob-air*45*k+k*r.mouth[1],e=Math.min(1,(q-20)/4)*(q>34?(40-q)/6:1);
  if(b.breath==='roar'){ctx.save();ctx.strokeStyle='rgba(255,220,170,.7)';ctx.lineWidth=2;for(let j=0;j<3;j++){const rr=((q-20)*3+j*12)%44;ctx.globalAlpha=e*(1-rr/44);ctx.beginPath();ctx.ellipse(a.x,a.y,rr*1.4,rr*.7,0,0,7);ctx.stroke()}ctx.restore()}
  else{const tx=a.tx||mx+a.f*120,ty=(a.ty||my)-10,dx=tx-mx,dy=ty-my,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w1=(8+Math.random()*4);ctx.save();ctx.globalAlpha=.75*e;
   poly(ctx,[{x:mx+nx,y:my+ny},{x:tx+nx*w1,y:ty+ny*w1},{x:tx-nx*w1,y:ty-ny*w1},{x:mx-nx,y:my-ny}],b.breath);ctx.globalAlpha=.8*e;poly(ctx,[{x:mx,y:my},{x:tx+nx*w1*.35,y:ty+ny*w1*.35},{x:tx-nx*w1*.35,y:ty-ny*w1*.35}],'#ffffff');ctx.restore()}}}
function drawCloud(p){const a=Math.min(1,p.age/15)*(p.age>145?(160-p.age)/15:1),fl=p.age%25>=12&&p.age%25<16;ctx.save();ctx.globalAlpha=a*.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(p.x,p.y+1,22,5,0,0,7);ctx.fill();
 ctx.globalAlpha=a*.9;for(const[dx,dy,r]of[[-12,0,9],[0,-4,12],[12,0,9],[-5,4,8],[6,4,8]])circ(ctx,p.x+dx,p.y-56+dy+Math.sin(tick*.05+dx)*1,r,fl?'#8aa8c8':'#3a4458');ctx.globalAlpha=a*.5;circ(ctx,p.x-3,p.y-62,6,'#6a7a90');ctx.restore()}
function drawTower(t){const x=t.x,y=t.y;if(t.ty==='mortar')return drawMortar(t);if(t.ty==='spawn')return drawBarracks(t);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+1,12,3,0,0,7);ctx.fill();
 ctx.fillStyle=OUT;ctx.fillRect(x-9,y-25,18,26);ctx.fillStyle='#7a98a2';ctx.fillRect(x-8,y-24,16,24);ctx.fillStyle='#9ab8c2';ctx.fillRect(x-8,y-24,3,24);ctx.fillStyle='#5a7880';ctx.fillRect(x-8,y-14,16,1);ctx.fillRect(x-8,y-6,16,1);
 ctx.fillStyle=OUT;ctx.fillRect(x-12,y-29,24,6);ctx.fillStyle='#b8d0d8';ctx.fillRect(x-11,y-28,22,4);ctx.fillStyle='#b08a3a';ctx.fillRect(x-11,y-25,22,1);
 rc(ctx,x+(t.f>0?-10:10),y-34,1,10,'#5a4a3a');poly(ctx,[{x:x+(t.f>0?-10:10),y:y-39},{x:x+(t.f>0?-3:3),y:y-36},{x:x+(t.f>0?-10:10),y:y-33}],PCOL[t.o]);
 drawFighter(ctx,ARCHERC,x,y-28,t.f,t.sh>0?lp(BOWP,IDLE,1-t.sh/8):BOWP,1,{gy:y-28});
 if(t.hp<t.maxhp){ctx.fillStyle='#200';ctx.fillRect(x-10,y-62,20,2);ctx.fillStyle='#d4b050';ctx.fillRect(x-10,y-62,20*t.hp/t.maxhp,2)}}
function drawAlly(a){if(a.kind==='pet')return drawPet(a);const K=ALLY[a.kind||'skel'],pf={act:a.act==='light'?'light':a.act==='walk'?'walk':'idle',at:a.at,mv:a.act==='light'?{s:14,a:3,r:13,pw:a.kind==='giant'?H_WIND:L_WIND,ph:a.kind==='giant'?H_HIT:L_HIT}:null,ground:true};
 let y=a.y,alpha=1;const hh=50*K.C.scale*K.k;if(a.act==='rise')y=a.y+hh*(1-a.at/30);if(a.act==='die')alpha=1-a.at/30;
 ctx.save();if(a.act==='rise'){ctx.beginPath();ctx.rect(-OX,0,CW,a.y+1);ctx.clip()}circ(ctx,a.x,a.y-hh*.3,hh*.28,a.kind==='shadow'?'rgba(128,64,255,.18)':K.troop?'rgba(240,208,128,.12)':'rgba(61,220,132,.12)');if(K.troop){ctx.strokeStyle=PCOL[a.o]||'#fff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(a.x,a.y+1,7,2,0,0,7);ctx.stroke()}
 drawFighter(ctx,K.C,a.x,y,a.f,a.act==='die'?lp(IDLE,KO,a.at/30):poseOf(pf),K.k,{alpha:alpha*(K.alpha||1),shadow:a.act!=='rise',gy:a.y});ctx.restore()}
function drawAura(p){const v=vis(p,'aura');if(v<=0)return;const n=8+Math.min(10,v|0),R=15+Math.min(8,v*.4);
 ctx.save();const g=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,R+10);g.addColorStop(0,'rgba(255,120,30,.35)');g.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,R+10,(R+10)*.55,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(255,140,40,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(p.x,p.y,R,R*.5,0,0,7);ctx.stroke();
 for(let i=0;i<n;i++){const a=tick*.06+i*Math.PI*2/n,fx=p.x+Math.cos(a)*R,fy=p.y+Math.sin(a)*R*.5,h=5+Math.sin(tick*.35+i*1.7)*2.5;
  poly(ctx,[{x:fx-2.2,y:fy},{x:fx+Math.sin(tick*.2+i)*1.2,y:fy-h},{x:fx+2.2,y:fy}],i%2?'#ff6a20':'#ffb040');poly(ctx,[{x:fx-1,y:fy},{x:fx,y:fy-h*.55},{x:fx+1,y:fy}],'#fff2a0')}ctx.restore()}
function drawWPlayer(p){const C=lookC(p.ci,p.evo),col=Wv&&Wv.arena?arCol(p):PCOL[p.slot],k=.82;
 drawAura(p);
 ctx.strokeStyle=col;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y+1,11,3.5,0,0,7);ctx.stroke();
 const pf={act:p.down?'ko':p.act,at:p.at,mv:p.mv,ground:true,stunMax:12,dashD:p.dashD||1,ci:p.ci};
 if(p.act==='dash'&&!p.down){const gd=-p.f*(p.dashD||1);for(const[o2,a2]of[[2,.14],[1,.26]])drawFighter(ctx,C,p.x+gd*o2*8,p.y,p.f,poseOf(pf),k,{alpha:a2,tint:'#9fe8ff',gy:p.y})}
 drawFighter(ctx,C,p.x,p.y,p.f,poseOf(pf),k,{trail:TRAIL['w'+p.slot]||(TRAIL['w'+p.slot]=[]),atk:isAtk(p)&&p.at>=p.mv.s-1&&p.at<p.mv.s+p.mv.a+3,shadow:true,gy:p.y,flash:p.flash,alpha:p.inv>0&&!p.down&&tick%4<2?.55:1});
 const h=50*C.scale*k;
 if(vis(p,'light')>0&&!p.down&&tick%14<4){ctx.save();ctx.strokeStyle='#bfefff';ctx.lineWidth=1;for(let j=0;j<2;j++){let x=p.x+rnd(-10,10),y=p.y-rnd(8,h);ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<3;s++){x+=rnd(-5,5);y+=rnd(-5,5);ctx.lineTo(x,y)}ctx.stroke()}ctx.restore()}
 if(!(Wv&&Wv.arena))drawDrain(p);
 const ob=vis(p,'orbit');if(ob>0&&!p.down)for(let i=0;i<ob;i++){const a=tick*.08+i*Math.PI*2/ob,bx=p.x+Math.cos(a)*26,by=p.y+Math.sin(a)*14-12;ctx.save();ctx.translate(bx,by);ctx.rotate(a+Math.PI/2);rc(ctx,-1,-7,2,10,'#e8f0ff');poly(ctx,[{x:-1.5,y:-7},{x:0,y:-10},{x:1.5,y:-7}],'#ffffff');rc(ctx,-3,2,6,1.5,'#d4b050');ctx.restore()}
 const fa=vis(p,'falcon');if(fa>0&&!p.down)for(let i=0;i<fa;i++){const a=tick*.05+i*Math.PI*2/fa,fx=p.x+Math.cos(a)*18,fy=p.y-52+Math.sin(a)*5,fl=Math.sin(tick*.5+i)*3;ctx.save();ctx.globalAlpha=.85;poly(ctx,[{x:fx,y:fy},{x:fx-7,y:fy-3-fl},{x:fx-3,y:fy+1}],'#7fffd4');poly(ctx,[{x:fx,y:fy},{x:fx+7,y:fy-3-fl},{x:fx+3,y:fy+1}],'#7fffd4');circ(ctx,fx,fy,1.6,'#e0fff4');ctx.restore()}
 if(p.shield>0){ctx.save();ctx.globalAlpha=.35+.15*Math.sin(tick*.3);ctx.strokeStyle='#ffe080';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y-h*.45,15,h*.55,0,0,7);ctx.stroke();ctx.restore()}
 const top=p.y-(p.down?22:h+8);txt(Wv&&Wv.arena?arName(p)+' L'+(p.lvl||1):'P'+(p.slot+1)+' L'+(p.lvl||1),p.x,top-10,8,col,'center');ctx.fillStyle='#200';ctx.fillRect(p.x-11,top,22,3);ctx.fillStyle=col;ctx.fillRect(p.x-11,top,22*Math.max(0,p.hp/p.maxhp),3);
 if(p.down&&!(Wv&&Wv.arena)){ctx.strokeStyle='#7dff9a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y-8,13,-Math.PI/2,-Math.PI/2+Math.PI*2*(p.rv/120));ctx.stroke();if(tick%40<26)txt('HILFE!',p.x,p.y-36,8,'#ff9090','center')}}
function drawWProj(p){switch(p.t){
 case'wball':{const c=p.col||'#9fe8ff';ctx.save();ctx.globalAlpha=.3;circ(ctx,p.x,p.y-16,6,c);ctx.globalAlpha=.5;circ(ctx,p.x-p.vx*2,p.y-16-p.vy*2,2,c);ctx.restore();circ(ctx,p.x,p.y-16,3.2,c);circ(ctx,p.x,p.y-16,1.4,'#fff');break}
 case'slam':{const a=Math.min(1,p.age/40);if(p.age<40){ctx.save();ctx.globalAlpha=.25+.35*a;ctx.strokeStyle='#ff3060';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y,30*a+4,(30*a+4)*.55,0,0,7);ctx.stroke();ell(ctx,p.x,p.y,30,16.5,'rgba(255,40,80,.12)');ctx.restore()}
  else if(typeof hdSlam==='function'&&HD.on&&hdSlam(p,(p.age-40)/14)){}
  else{const q=(p.age-40)/14;ctx.save();ctx.globalAlpha=1-q;const sc=SLAMC[Wv.world||0];sline(ctx,12,sc[0],p.x-40,p.y-90,p.x-10,p.y-30,p.x,p.y);sline(ctx,6,sc[1],p.x-40,p.y-90,p.x-10,p.y-30,p.x,p.y);ell(ctx,p.x,p.y,34*(1+q),12,'rgba(200,230,255,.3)');ctx.restore()}break}
 case'ice':{const a=Math.atan2(p.vy,p.vx);ctx.save();ctx.translate(p.x,p.y-16);ctx.rotate(a);rc(ctx,-6,0,16,2,'#6a4428');poly(ctx,[{x:2,y:-3},{x:12,y:0},{x:2,y:3}],'#cfeeff');ctx.restore();circ(ctx,p.x,p.y-16,7,'rgba(160,220,255,.25)');break}
 case'shell':{const h=Math.sin(Math.PI*Math.min(1,p.age/p.r))*70,bx=p.x,by=p.y-h-8;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(p.x,p.y,4+h*.03,1.6,0,0,7);ctx.fill();ctx.restore();
  const tx=p.x+p.vx*(p.r-p.age),ty=p.y+p.vy*(p.r-p.age);ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle='#ff8a30';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(tx,ty,36*(1-p.age/p.r)+4,(36*(1-p.age/p.r)+4)*.55,0,0,7);ctx.stroke();ctx.restore();
  circ(ctx,bx,by,4,OUT);circ(ctx,bx,by,3,'#3a3a40');circ(ctx,bx-1,by-1,1,'#8a8a92');if(tick%4<2)circ(ctx,bx+2,by-3,1.5,'#ffd060');break}
 case'cloud':drawCloud(p);break;
 case'root':{const T=18,q=p.age;if(q<T){ctx.save();ctx.globalAlpha=.4+.3*Math.sin(tick*.5);ctx.strokeStyle='#7a5a30';ctx.lineWidth=1.5;for(let i=0;i<4;i++){const a=i*1.57+.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+Math.cos(a)*10,p.y+Math.sin(a)*5);ctx.stroke()}ctx.restore()}
  else drawRoots(p.x,p.y,Math.min(1,(q-T)/5)*(q>T+30?Math.max(0,1-(q-T-30)/10):1));if(p.again&&q>=T+40)drawRoots(p.x+6,p.y+2,Math.min(1,(q-T-40)/5)*(q>T+70?Math.max(0,1-(q-T-70)/10):1));break}
 case'tornado':{const R=p.big?1.4:1;ctx.save();for(let i=0;i<7;i++){const h=i*6*R,w=(5+i*2.4)*R,a=tick*.4+i*.8;ctx.globalAlpha=.55-i*.04;ctx.strokeStyle=i%2?'#e0f8ff':'#9fd8f0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x+Math.sin(a)*2*R,p.y-h,w,w*.32,0,0,7);ctx.stroke()}ctx.restore();break}
 case'zbolt':{ctx.save();ctx.strokeStyle='#9fe8ff';ctx.lineWidth=2;ctx.beginPath();let x=p.x,y=p.y-18;ctx.moveTo(x,y);for(let i=0;i<4;i++){x-=p.vx*1.2;y-=p.vy*1.2+rnd(-2.5,2.5);ctx.lineTo(x,y)}ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();ctx.restore();circ(ctx,p.x,p.y-18,2.6,'#fff');break}
 case'coil':{ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(p.x,p.y+1,8,2.4,0,0,7);ctx.fill();rc(ctx,p.x,p.y-12,4,24,'#4a5468');for(let i=0;i<4;i++)rc(ctx,p.x,p.y-6-i*5,9,2,'#c87a30');circ(ctx,p.x,p.y-28,4,'#bfefff');if(tick%8<4){ctx.strokeStyle='#9fe8ff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y-28);ctx.lineTo(p.x+rnd(-8,8),p.y-34+rnd(-4,4));ctx.stroke()}break}
 case'thorns':{const r=p.r||52;ctx.save();ctx.globalAlpha=Math.min(1,p.age/10)*(p.age>165?(180-p.age)/15:1);ctx.strokeStyle='#4a6a20';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.55,0,0,7);ctx.stroke();for(let i=0;i<14;i++){const a=i/14*Math.PI*2+p.age*.02,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r*.55;poly(ctx,[{x:x-2,y},{x,y:y-7},{x:x+2,y}],'#7aca3a')}ctx.restore();break}
 case'rock':{const a=p.age*.3;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(p.x,p.y,9,2.5,0,0,7);ctx.fill();ctx.restore();circ(ctx,p.x,p.y-8,8.4,OUT);circ(ctx,p.x,p.y-8,7.4,'#7a6a5a');ctx.strokeStyle='#4a3e32';ctx.lineWidth=1.2;for(let i=0;i<3;i++){const b=a+i*2.1;ctx.beginPath();ctx.moveTo(p.x+Math.cos(b)*2,p.y-8+Math.sin(b)*2);ctx.lineTo(p.x+Math.cos(b)*6.5,p.y-8+Math.sin(b)*6.5);ctx.stroke()}circ(ctx,p.x-2,p.y-11,2,'#9a8a7a');break}
 case'hook':{const o=Wv.P[p.o];if(o){const hx=o.x,hy=o.y-24,n=9;for(let i=1;i<n;i++){const u=i/n;circ(ctx,hx+(p.x-hx)*u,hy+(p.y-16-hy)*u,1.4,i%2?'#a0a0a8':'#d0d0d8')}}ctx.save();ctx.translate(p.x,p.y-16);ctx.rotate(Math.atan2(p.vy,p.vx));poly(ctx,[{x:6,y:0},{x:-2,y:-4},{x:0,y:0},{x:-2,y:4}],'#d8d8e0');ctx.restore();break}
 case'smoke':{const a=Math.min(1,p.age/10)*(p.age>190?(210-p.age)/20:1);ctx.save();for(let i=0;i<9;i++){const an=i*.7+p.age*.01,r=20+Math.sin(i*1.7)*10;ctx.globalAlpha=a*.42;circ(ctx,p.x+Math.cos(an)*r,p.y-10+Math.sin(an)*r*.5-((p.age*.2+i*5)%14),13+Math.sin(p.age*.05+i)*3,i%2?'#5a5a6a':'#7a7a8c')}ctx.restore();break}
 case'trap':{const a=p.age<30?p.age/30:1,pu=.5+.5*Math.sin(tick*.15);ctx.save();ctx.globalAlpha=a*.8;ctx.strokeStyle='#bfefff';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(p.x,p.y,11,6,0,0,7);ctx.stroke();ctx.globalAlpha=a*(.4+pu*.4);for(let i=0;i<6;i++){const an=i*1.047;poly(ctx,[{x:p.x+Math.cos(an)*4-1.5,y:p.y+Math.sin(an)*2.2},{x:p.x+Math.cos(an)*7,y:p.y+Math.sin(an)*3.8-6},{x:p.x+Math.cos(an)*4+1.5,y:p.y+Math.sin(an)*2.2}],'#e0faff')}ctx.restore();break}
 case'dagger':{const a=Math.atan2(p.vy,p.vx);ctx.save();ctx.translate(p.x,p.y-16);ctx.rotate(a);ctx.fillStyle='#e8e0e0';ctx.fillRect(-5,-1,7,2);poly(ctx,[{x:2,y:-2},{x:7,y:0},{x:2,y:2}],'#ff4060');ctx.restore();break}
 case'sanct':{const a=Math.min(1,p.age/15)*(p.age>225?(240-p.age)/15:1);ctx.save();const SR=p.r||54;ctx.globalAlpha=a*.22;ell(ctx,p.x,p.y,SR,SR*.55,'#fff0a0');ctx.globalAlpha=a*.8;ctx.strokeStyle='#ffe080';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y,SR,SR*.55,0,0,7);ctx.stroke();
  for(let i=0;i<5;i++){const an=tick*.03+i*1.257,x=p.x+Math.cos(an)*40,y=p.y+Math.sin(an)*22;ctx.globalAlpha=a*.3;ctx.fillStyle='#fff8d0';ctx.fillRect(x-2,y-40,4,40)}ctx.restore();break}
 case'hole':{const q=Math.min(1,p.age/20)*(p.age>140?(150-p.age)/10:1),r=30*q;ctx.save();ctx.globalAlpha=.5*q;circ(ctx,p.x,p.y-6,r+10,'#2a0a50');ctx.globalAlpha=q;circ(ctx,p.x,p.y-6,r*.55,'#05000a');ctx.strokeStyle='#c080ff';ctx.lineWidth=1.5;for(let i=0;i<4;i++){const a=-tick*.15+i*1.57;ctx.beginPath();ctx.arc(p.x,p.y-6,r*.75,a,a+1.1);ctx.stroke()}ctx.restore();break}
 case'orb':if(p.col){ctx.save();ctx.globalAlpha=.3;circ(ctx,p.x,p.y-16,7,p.col);ctx.restore();circ(ctx,p.x,p.y-16,3.5,'#ffffff');circ(ctx,p.x,p.y-16,2,p.col);break}circ(ctx,p.x,p.y-16,7,'rgba(255,240,170,.3)');circ(ctx,p.x,p.y-16,3.5,'#fffbe0');break;
 case'arrow':{const a=Math.atan2(p.vy,p.vx);ctx.save();ctx.translate(p.x,p.y-20);ctx.rotate(a);rc(ctx,-4,0,10,1.2,'#d8c090');poly(ctx,[{x:1,y:-2},{x:5,y:0},{x:1,y:2}],'#eee');ctx.restore();break}
 case'crack':{const r=p.r||60,a=p.age>170?(200-p.age)/30:1;ctx.save();ctx.globalAlpha=a*(.6+.25*Math.sin(tick*.3));ctx.strokeStyle='#ff7a20';ctx.lineWidth=2;
  for(let i=0;i<6;i++){const an=i*1.05;ctx.beginPath();ctx.moveTo(p.x,p.y);let x=p.x,y=p.y;for(let s=1;s<=4;s++){x=p.x+Math.cos(an+Math.sin(s*3+i)*.3)*r*s/4;y=p.y+Math.sin(an+Math.sin(s*3+i)*.3)*r*s/4*.55;ctx.lineTo(x,y)}ctx.stroke()}
  ell(ctx,p.x,p.y,r*.5,r*.25,'rgba(255,90,20,.18)');ctx.restore();break}
 case'meteor':{if(p.age<30){const q=p.age/30;ctx.save();ctx.globalAlpha=.3+.4*q;ctx.strokeStyle='#ff4020';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y,42*q+4,(42*q+4)*.55,0,0,7);ctx.stroke();ctx.restore();
   const mx=p.x+70*(1-q),my=p.y-170*(1-q)-10;for(let i=1;i<6;i++)circ(ctx,mx+i*4,my-i*9,6-i,i%2?'rgba(255,120,30,.6)':'rgba(255,220,80,.6)');circ(ctx,mx,my,7,'#ff6020');circ(ctx,mx,my,4,'#fff0a0')}break}}}
function drawFX(){for(const f of fxs){if(f.k==='upfx'){drawUpFx(f);continue}ctx.save();ctx.globalAlpha=Math.min(1,f.l/8);
 if(f.k==='zap'){const col=f.c||'#9fe8ff';if(!f.seg){f.seg=[];for(let i=1;i<f.p.length;i++){const[a,b]=f.p[i-1],[x,y]=f.p[i],pts=[[a,b]];for(let s=1;s<6;s++)pts.push([a+(x-a)*s/6+rnd(-6,6),b+(y-b)*s/6+rnd(-6,6)]);pts.push([x,y]);f.seg.push(pts)}}
  for(const[w,c,al]of[[7,col,.25],[3,col,.8],[1.2,'#ffffff',1]]){ctx.globalAlpha=Math.min(1,f.l/8)*al;ctx.strokeStyle=c;ctx.lineWidth=w;for(const s of f.seg){ctx.beginPath();ctx.moveTo(s[0][0],s[0][1]);for(const q of s)ctx.lineTo(q[0],q[1]);ctx.stroke()}}
  ctx.globalAlpha=Math.min(1,f.l/8);for(const[x,y]of f.p){circ(ctx,x,y,7,'rgba(160,230,255,.35)');circ(ctx,x,y,2.5,'#fff')}}
 else if(f.k==='streak'){const[a,b]=f.a,[x2,y2]=f.b,q=f.l/14,mx=a+(x2-a)*(1-q),my=b+(y2-b)*(1-q);ctx.strokeStyle=f.c;ctx.lineWidth=2;ctx.globalAlpha=q;ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo((a+x2)/2,Math.min(b,y2)-30,x2,y2);ctx.stroke();for(const sd of[-1,1])poly(ctx,[{x:mx,y:my},{x:mx+sd*6,y:my-3},{x:mx+sd*3,y:my+1}],f.c);circ(ctx,mx,my,2,'#fff')}
 else if(f.k==='arc'){ctx.translate(f.x,f.y);ctx.scale(1,.8);ctx.strokeStyle=f.c;ctx.lineWidth=3*f.l/8;ctx.beginPath();ctx.arc(0,0,f.r*.9,f.a-f.w,f.a+f.w);ctx.stroke()}
 else if(f.k==='ring'){const r=f.r*(1-f.l/18*.5);ctx.strokeStyle=f.c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.55,0,0,7);ctx.stroke()}
 else if(f.k==='crit'){const r=6+(10-f.l)*1.6;ctx.strokeStyle='#ff3030';ctx.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*r*.4,f.y+Math.sin(a)*r*.4);ctx.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r);ctx.stroke()}circ(ctx,f.x,f.y,3,'#fff')}
 ctx.restore()}
 for(const t of texts){ctx.save();ctx.globalAlpha=Math.min(1,t.l/14);const sc=t.b&&t.l>34?1+(t.l-34)*.06:1;if(sc>1){ctx.translate(t.x,t.y);ctx.scale(sc,sc);txt(String(t.v),0,0,t.b?16:8,t.c,'center','#012')}else txt(String(t.v),t.x,t.y,t.b?16:8,t.c,'center','#012');ctx.restore()}}
function drawWaves(){const V=Wv;
 ctx.save();if(shake>0)ctx.translate(rnd(-shake,shake)|0,rnd(-shake,shake)|0);
 ctx.drawImage(ARNS[Wv.world||0],-90,0);arenaFX();
 for(const p of V.proj)if((p.t==='slam'&&p.age<40)||p.t==='crack'||p.t==='meteor'||p.t==='trap'||p.t==='sanct'||p.t==='thorns')drawWProj(p);
 const L=[];V.P.forEach(p=>p&&!p.gone&&L.push({y:p.y,f:()=>drawWPlayer(p)}));V.M.forEach(m=>L.push({y:MT[m.t].boss?m.y-40:m.y,f:()=>drawMon(m)}));
 V.tw.forEach(t=>L.push({y:t.y,f:()=>{drawTower(t);drawTowerBlink(t)}}));V.al.forEach(a=>L.push({y:a.y,f:()=>drawAlly(a)}));
 L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 for(const p of V.proj)if(!((p.t==='slam'&&p.age<40)||p.t==='crack'||p.t==='meteor'||p.t==='trap'||p.t==='sanct'||p.t==='thorns'))drawWProj(p);
 for(const p of parts){ctx.fillStyle=p.c;ctx.fillRect(p.x|0,p.y|0,p.s,p.s)}
 drawFX();ctx.restore();
 wavesHUD();
 if(evoOverlay())drawEvo();
 else if(upgOverlay())drawUpg();
 else{if(V.phase==='break'&&V.pt>110){const n=V.P.filter(p=>p&&!p.gone).length,dn=V.P.filter(p=>p&&!p.gone&&p.picked&&!p.evoQ.length).length;txt((V.wave%2===0?'UPGRADES '+dn+'/'+n+'  -  ':'')+'NAECHSTE WELLE IN '+Math.max(0,Math.ceil((V.bt-V.pt)/60))+'s',W/2,40,8,'#9fd8ff','center')}
  if(V.banner){txt(V.banner,W/2,96,V.banner.length<10?24:16,V.banner==='GAME OVER'?'#ff5050':'#f0d060','center','#012');if(V.bsub)txt(V.bsub,W/2,124,8,V.bsub.startsWith('UPGRADE')?'#ffd040':'#e8f4f8','center')}}
 drawExit();
}
function wavesHUD(){const V=Wv,me=V.P[mySlot()];
 ctx.fillStyle='rgba(2,16,28,.75)';ctx.fillRect(4,4,150,30);ctx.strokeStyle='#b08a3a';ctx.strokeRect(4.5,4.5,149,29);
 txt('WELLE '+V.wave,10,8,8,'#f0d080');txt(DIFF[V.df??1].n,148,8,8,DIFF[V.df??1].c,'right');
 const left=V.M.filter(m=>m.act!=='die').length+(NET.role==='guest'?V.qn:V.q.length);txt(V.phase==='break'?'PAUSE':V.phase==='intro'?'MACHT EUCH BEREIT':'GEGNER: '+left,10,21,8,'#9fd8ff');
 if(me&&me.stk){let i=0;for(const U of UPG){const n=me.stk[U.k];if(!n)continue;const x=10+(i%8)*28,y=42+(i/8|0)*14;circ(ctx,x,y,5.5,shade(U.c,-.5));circ(ctx,x,y,4.5,U.c);txt(U.sym.slice(0,1),x,y-3,6,'#081018','center',null);txt('x'+n,x+7,y-3,6,'#fff','left');i++}}
 const rows=V.P.filter(Boolean).slice().sort((a,b)=>b.dmg-a.dmg).slice(0,3);
 ctx.fillStyle='rgba(2,16,28,.75)';ctx.fillRect(W-134,4,130,14+rows.length*11);ctx.strokeStyle='#b08a3a';ctx.strokeRect(W-133.5,4.5,129,13+rows.length*11);
 txt('TOP SCHADEN',W-69,7,8,'#f0d080','center');
 rows.forEach((p,i)=>{const y=19+i*11;if(i===0&&p.dmg>0)drawCrown(W-122,y+6,.55);else txt((i+1)+'.',W-128,y,8,'#9ab');circ(ctx,W-108,y+3,3,PCOL[p.slot]);txt(CHARS[p.ci].short.slice(0,8),W-102,y,8,'#fff');txt(fmt(p.dmg),W-8,y,8,'#ffd040','right')});
 const k=V.M.find(m=>MT[m.t].boss&&m.act!=='die');
 if(k){ctx.fillStyle='#200';ctx.fillRect(162,18,156,6);ctx.fillStyle=MT[k.t].bar||'#d040a0';ctx.fillRect(162,18,156*Math.max(0,k.hp/k.maxhp),6);ctx.strokeStyle='#f0d080';ctx.strokeRect(161.5,17.5,157,7);txt(MT[k.t].n.toUpperCase(),W/2,27,8,shade(MT[k.t].bar||'#d040a0',.45),'center')}
 if(me){const x=150,y=252,w=180;ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(x-4,y-24,w+8,36);ctx.fillStyle='#200';ctx.fillRect(x,y,w,7);
  ctx.fillStyle=me.hp/me.maxhp>.35?'#3ad0b0':'#e03040';ctx.fillRect(x,y,w*Math.max(0,me.hp/me.maxhp),7);txt(Math.ceil(me.hp)+'/'+me.maxhp,x+w/2,y,8,'#fff','center',null);
  ctx.fillStyle='#1a0a2a';ctx.fillRect(x,y+8,w,2);ctx.fillStyle='#b070ff';ctx.fillRect(x,y+8,w*Math.min(1,(me.xp||0)/xpNeed(me.lvl||1)),2);
  txt('LV'+(me.lvl||1),x-6,y,8,'#c9a2ff','right');
  circ(ctx,x+5,y-8,4.5,'#b08a1a');circ(ctx,x+5,y-8,3.4,'#ffd040');txt(String(me.coins),x+13,y-12,8,'#ffd040');
  const sp=me.cd<=0;txt(sp?CHARS[me.ci].sname.toUpperCase():'SPEZIAL ...',x+w,y-21,8,sp?'#bfe8ff':'#4a6a7a','right');const s2=!(me.cd2>0);txt(s2?S2[me.ci].n:'SPEZ2 ...',x+w,y-12,8,s2?S2[me.ci].c:'#4a6a7a','right');
  if(!TOUCH.on){if(BM.open)drawBuildMenu(me);else{ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(x+30,y-38,120,13);txt('BAUEN [B]',x+90,y-36,8,me.coins>=30?'#f0d080':'#5a6a7a','center')}}}
}

// ---------------------------------------------------------- STATISTIK + MVP
function stepStats(){statT++;if(statT===1)checkRecord();const host=NET.role!=='guest';
 if(host&&(clickR(150,248,120,16)||(statT>60&&anyP(['Enter','KeyF','Space'])))){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else openLobby('solo',true);return}
 if(clickR(290,248,110,16)||anyP(['Escape']))quitToMenu()}
function drawStats(){const o=Wv&&Wv.over;if(!o){scene='menu';return}
 ctx.drawImage(ARNS[Wv.world||0],-90,0);arenaFX();ctx.fillStyle='rgba(2,10,22,.8)';ctx.fillRect(-OX,0,CW,H);
 txt('GAME OVER',W/2,8,16,'#ff6a6a','center');txt('WELLE '+o.wave+' ERREICHT  -  '+DIFF[o.df??1].n+'  -  '+WORLDS[o.wd||0].n,W/2,28,8,DIFF[o.df??1].c,'center');
 if(statT>15){const r=REC[o.df??1];txt(newRec?'NEUER REKORD!':'DEIN REKORD: '+(r?'Welle '+r.wave+' mit '+CHARS[r.ci].short:'-'),322,44,8,newRec?(tick%30<20?'#ffd040':'#ff9a20'):'#c8a050','center')}
 const mv=o.rows.find(r=>r.s===o.mvp)||o.rows[0],C=lookC(mv.ci,mv.evo),k=1.6,gy=212,pop=Math.min(1,statT/40);
 const g=ctx.createRadialGradient(86,150,4,86,150,70);g.addColorStop(0,'rgba(255,210,80,.35)');g.addColorStop(1,'rgba(255,210,80,0)');ctx.fillStyle=g;ctx.fillRect(10,70,152,150);
 drawFighter(ctx,C,86,gy,1,poseOf({act:'idle',at:tick,ground:true}),k,{shadow:true,gy});
 if(statT>30){const cy=gy-50*C.scale*k-14-(1-pop)*30+Math.sin(tick*.08)*2;drawCrown(86,cy,1.9)}
 txt('MVP',86,218,16,'#ffd040','center');txt(C.short+' (P'+(mv.s+1)+')',86,238,8,PCOL[mv.s],'center');
 [[176,'SPIELER','left'],[322,'SCHADEN','right'],[368,'KILLS','right'],[418,'GOLD','right'],[468,'TURM','right']].forEach(([x,l,a])=>txt(l,x,58,8,'#8ab',a));
 ctx.fillStyle='#b08a3a';ctx.fillRect(176,69,292,1);
 const prog=Math.min(1,statT/70);
 o.rows.slice().sort((a,b)=>b.dmg-a.dmg).forEach((r,i)=>{const y=78+i*26;if(r.s===o.mvp){ctx.fillStyle='rgba(255,210,80,.12)';ctx.fillRect(172,y-5,300,22)}
  circ(ctx,182,y+3,3.5,PCOL[r.s]);txt(CHARS[r.ci].short,190,y,8,'#fff');txt('P'+(r.s+1)+' - LV '+(r.lvl||1),190,y+10,8,PCOL[r.s]);txt('REK '+recTxt(recFor(r.s,o.df??1)),270,y+10,8,'#c8a050');
  txt(fmt(r.dmg*prog),322,y,8,'#ffd040','right');txt(String(Math.round(r.kills*prog)),368,y,8,'#fff','right');txt(String(Math.round(r.coins*prog)),418,y,8,'#ffd040','right');txt(String(r.tw),468,y,8,'#fff','right')});
 const host=NET.role!=='guest';if(host)btn(150,248,120,16,'NOCHMAL',true);else txt('Warte auf Host...',210,252,8,'#8ab','center');btn(290,248,110,16,'MENUE',false);
}

