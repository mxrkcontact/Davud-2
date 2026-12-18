// Fallen Thrones - Helden-Daten, Duell-Attacken und Animationen (poseOf)
// ---------------------------------------------------------- HELDEN
const CHARS=[
{name:'GRAF MORVAK',short:'MORVAK',title:'Der Gefallene Ritter',origin:'Ordensburg Valkreuz',sex:'m',scale:1,hp:115,speed:1.5,dash:4.2,str:1,reach:44,
 kit:'morvak',wv:'longsword',body:{sw:6.4,ww:4.6,hw:5,at:4.1,af:3.7,lt:4.8,lf:4.2,hr:5},helm:'greathelm',weapon:'sword',shield:'kite',cape:'#4a0d10',col:'#8a919e',leg:'#3a3f4a',acc:'#b01818',pa:3.4,chip:.04,
 heavy:{dmg:13},special:'shieldrush',sname:'Schildsturm',cd:200,ult:'swordfall',uname:'FALL DES ORDENS',passive:'Ordensschild',
 beast:{type:'dragon',name:'NYXAROTH',col:'#2c2733',eye:'#ff3020',breath:'#ff6a20'},
 lore:'Vom eigenen Orden dem Drachen Nyxaroth geopfert. Der Drache verschonte ihn. Nun raechen sie sich gemeinsam.'},
{name:'BRAKK',short:'BRAKK',title:'Der Koloss von Gral',origin:'Minen von Gral',sex:'m',scale:1.45,hp:155,speed:.9,dash:3.2,str:1.45,reach:54,
 kit:'brakk',wv:'maul',grip:-8,body:{lu:9,ll:9,T:21,au:11,al:11,nk:5.2,hr:4.6,sw:9.6,ww:7.6,hw:6.8,ch:1.05,at:5.6,af:5.2,lt:6,lf:5.2,ft:3.6},helm:'bucket',weapon:'hammer',col:'#6a5e52',leg:'#3a2e24',acc:'#d07a20',pa:4.6,spikes:true,skin:'#b88a6a',
 heavy:{armor:true},special:'quake',sname:'Erdbeben',cd:220,ult:'mountain',uname:'BERGSTURZ',passive:'Steinhaut',
 beast:{type:'trex',name:'GROLLZAHN',col:'#4a3a2c',eye:'#ffb020',breath:'roar'},
 lore:'Bergriese, 300 Jahre in den Minen von Gral versklavt. Mit dem Urzeit-Koenig Grollzahn brach er aus der Tiefe.'},
{name:'VORGATH',short:'VORGATH',title:'Hornfuerst der Oede',origin:'Aschesteppe von Khar',sex:'m',scale:1.35,hp:140,speed:1.1,dash:3.6,str:1.3,reach:52,
 kit:'vorgath',wv:'greataxe',grip:-8,body:{lu:11.5,ll:11.5,T:17.5,au:10,al:9.6,sw:7.8,ww:4.5,hw:5,at:4.7,af:4.1,lt:5,lf:4.3,ft:3.1},helm:'horned',weapon:'axe',col:'#4e4644',leg:'#2e2422',acc:'#a01e1e',pa:4,fur:true,zorn:true,skin:'#a8826a',
 heavy:{launch:-4.5},special:'spin',sname:'Klingenwirbel',cd:240,ult:'berserk',uname:'BLUTRAUSCH',passive:'Zorn',
 beast:{type:'trike',name:'HORNBRECHER',col:'#4a4038',acc:'#8e2a1a',eye:'#ff4020',breath:'roar'},
 lore:'Kriegsherr der Hornclans aus der Aschesteppe. Er bezwang Hornbrecher mit blossen Haenden und traegt dessen Hoerner.'},
{name:'KAEL',short:'KAEL',title:'Die Schattenklinge',origin:'Nebelstadt Umbra',sex:'m',scale:.95,hp:88,speed:2.4,dash:6.5,str:.8,reach:34,
 kit:'kael',wv:'kris',body:{lu:11.5,ll:12,T:15,sw:4.8,ww:3.2,hw:3.9,at:3.1,af:2.8,lt:3.9,lf:3.2,ft:2.4,hr:4.4},helm:'hood',weapon:'daggers',col:'#34303e',leg:'#1e1b26',acc:'#7038b0',pa:2.2,ghost:true,
 heavy:{s:7,a:12,r:12,multi:5,dmg:4,kb:1.5,pw:L_WIND,ph:L_HIT,flurry:true},special:'shadowstep',sname:'Schattensprung',cd:170,ult:'cuts',uname:'TAUSEND SCHNITTE',passive:'Schattenschritt',
 beast:{type:'serpent',name:"VEL'SHAAR",col:'#2a1f3a',acc:'#7b3fd0',eye:'#c07bff',breath:'#9b4bff'},
 lore:"Waise der Assassinengilde. Die Schlange Vel'Shaar lebt in seinem Schatten und laesst ihn durch Dunkelheit springen."},
{name:'ULRIC',short:'ULRIC',title:'Speer des Nordens',origin:'Frostfjord Hrimgard',sex:'m',scale:1.05,hp:110,speed:1.6,dash:4.4,str:.95,reach:62,
 kit:'ulric',wv:'nordspear',body:{sw:6.4,ww:4.7,hw:5,at:4,af:3.6,lt:4.8,lf:4.3,ft:3.1},helm:'nasal',weapon:'spear',shield:'round',col:'#6a7e94',leg:'#3a4048',acc:'#2d6aa8',pa:3,
 heavy:{rm:1.35,dmg:11,pw:L_WIND,ph:L_HIT},special:'frostspear',sname:'Frostspeer',cd:200,ult:'wolf',uname:'FENRISKS JAGD',passive:'Nordwind',
 beast:{type:'wolf',name:'FENRISK',col:'#6f8094',eye:'#9fe0ff',breath:'#9fd8ff'},
 lore:'Jarl aus dem ewigen Winter. Der Frostwolf Fenrisk ist sein Blutsbruder, seit beide in einer Eisnacht fast starben.'},
{name:'MALACHAR',short:'MALACHAR',title:'Der Knochenrufer',origin:'Gruft von Ossmoor',sex:'m',scale:1,hp:100,speed:1.35,dash:4,str:1,reach:52,
 kit:'malachar',wv:'reaper',grip:11,body:{lu:11,ll:12.5,T:18.5,au:10,al:10,sw:5,ww:3,hw:3.8,at:3.2,af:2.4,lt:3.4,lf:3,ft:2.4,hr:4.3},helm:'crown',weapon:'scythe',cape:'#10140f',col:'#2e3428',leg:'#1a1e16',acc:'#3ddc84',pa:3,skin:'#cfc6a8',
 heavy:{pull:true,kb:3,rm:1.25},special:'summon',sname:'Knechtruf',cd:300,ult:'harvest',uname:'SEELENERNTE',passive:'Seelenfresser',
 beast:{type:'dragon',bone:true,name:'OSSUAR',col:'#34352e',head:'#cfc8b0',eye:'#3ddc84',breath:'#3ddc84'},
 lore:'Er studierte den Tod, bis der Tod ihn studierte. Er erweckte den Knochendrachen Ossuar und befehligt die Toten.'},
{name:'LYRA BLUTDORN',short:'LYRA',title:'Die Rote Klinge',origin:'Blutmondinsel Carmesin',sex:'f',scale:.98,hp:94,speed:2.05,dash:5.5,str:.92,reach:42,
 kit:'lyra',wv:'saber',body:{lu:11.5,ll:12,T:15.5,sw:4.6,ww:2.7,hw:4.4,at:3.1,af:2.8,lt:4.1,lf:3.3,ft:2.4,hr:4.2},helm:'hair',weapon:'twin',col:'#8a2626',leg:'#2a1418',acc:'#e0b040',pa:2.4,lifesteal:.15,skin:'#ecc6aa',
 heavy:{launch:-5,pw:UP_W,ph:UP_H},special:'bloodwhirl',sname:'Blutwirbel',cd:180,ult:'crescent',uname:'ROTE MONDSICHEL',passive:'Blutdurst',
 beast:{type:'dragon',bat:true,name:'SANGUIS',col:'#4a1418',eye:'#ffd040',breath:'#e01828'},
 lore:'Letzte Tochter eines Vampirhauses. Sie trinkt die Kraft ihrer Feinde, behuetet von der Blutwyvern Sanguis.'},
{name:'SERAPHINE',short:'SERAPHINE',title:'Die Hexenjaegerin',origin:'Himmelsabtei Aurel',sex:'f',scale:1,hp:100,speed:1.7,dash:4.6,str:1,reach:58,
 kit:'seraphine',wv:'angelglaive',grip:-9,body:{lu:11.5,ll:11.5,T:16.5,sw:5,ww:3,hw:4.8,at:3.4,af:3.1,lt:4.2,lf:3.6,ft:2.6,hr:4.2},helm:'circlet',weapon:'glaive',cape:'#8a8fa0',col:'#a8b0c4',leg:'#4b5262',acc:'#cfe0ff',pa:2.8,fly:true,wings:true,skin:'#f0d4bc',
 heavy:{both:true,a:8,rm:.95},special:'seal',sname:'Heiliges Siegel',cd:150,ult:'judgement',uname:'URTEIL DES HIMMELS',passive:'Silberschwingen',
 beast:{type:'dragon',beak:true,name:'AURELION',col:'#b8a070',eye:'#fff2a0',breath:'#fff0b0'},
 lore:'Gefallene Engelsritterin. Auf Silberschwingen jagt sie Hexen, an ihrer Seite der Lichtgreif Aurelion.'},
{name:'VOLTAR',short:'VOLTAR',title:'Der Sturmschmied',origin:'Donnerschmiede Kargrim',sex:'m',scale:1.05,hp:104,speed:1.55,dash:4.4,str:1,reach:46,
 kit:'voltar',body:{lu:9.5,ll:9.5,T:18.5,au:10,al:9,nk:4.6,hr:4.8,sw:8,ww:6.3,hw:5.8,ch:1.08,at:5,af:4.8,lt:5.3,lf:4.7,ft:3.4},helm:'nasal',weapon:'none',cape:'#1a2a4a',col:'#4a5468',leg:'#2a3040',acc:'#ffd040',pa:3.4,skin:'#c89a7a',mh:true,ranged:true,pcol:'#9fe8ff',
 heavy:{dmg:14,kb:6},special:'seal',sname:'Kugelblitz',cd:170,ult:'judgement',uname:'GEWITTERZORN',passive:'Leitfaehig',
 beast:{type:'serpent',name:'FULGOR',col:'#24304a',acc:'#ffd040',eye:'#9fe8ff',breath:'#9fe8ff'},
 lore:'Ein Blitz nahm dem Schmied beide Haende. Er schmiedete sich neue aus Sturmmetall. Seither gehorcht ihm der Donner.'},
{name:'SYLVA',short:'SYLVA',title:'Die Wurzelhexe',origin:'Hain der tausend Wurzeln',sex:'f',scale:.96,hp:102,speed:1.5,dash:4.3,str:.95,reach:50,
 kit:'sylva',wv:'rootstaff',body:{lu:10.5,ll:11,T:15.5,sw:4.4,ww:2.9,hw:4.8,at:2.9,af:2.6,lt:3.8,lf:3.1,ft:2.4,hr:4.1},helm:'hood',weapon:'staff',cape:'#2a3a18',col:'#4a5a2a',leg:'#2a2a14',acc:'#9ae04a',pa:2.4,skin:'#d8c0a0',regen:1,pcol:'#7aca3a',wg:'#9ae04a',
 heavy:{rm:1.2},special:'roots',sname:'Wurzelfalle',cd:190,ult:'harvest',uname:'WURZELGRIFF',passive:'Wurzelwerk',
 beast:{type:'serpent',name:'YGGRA',col:'#3a4a22',acc:'#7aca3a',eye:'#c0ff60',breath:'#7aca3a'},
 lore:'Sie schlief hundert Jahre unter einer Eiche. Als sie erwachte, waren die Wurzeln ihre Waffen und der Waldwurm Yggra ihr Waechter.'},
{name:'ZEPHIRA',short:'ZEPHIRA',title:'Die Sturmtaenzerin',origin:'Wolkenzinnen von Aeris',sex:'f',scale:.95,hp:92,speed:2.1,dash:6.2,str:.9,reach:46,
 kit:'zephira',wv:'sickle',body:{lu:12,ll:12.5,T:14,au:8.8,al:9,sw:4.2,ww:2.4,hw:4.2,at:2.8,af:2.5,lt:3.8,lf:3,ft:2.3,hr:4.1},helm:'hair',weapon:'twin',cape:'#a8d8e8',col:'#e0e8f0',leg:'#5a7a8a',acc:'#40c0d0',pa:2,skin:'#f0d8c0',pcol:'#bff4ff',wg:'#bff4ff',
 heavy:{launch:-4,pw:UP_W,ph:UP_H},special:'gust',sname:'Wirbelsturm',cd:170,ult:'crescent',uname:'STURMSICHEL',passive:'Windlaeufer',
 beast:{type:'wolf',name:'NIMBRA',col:'#a8c0d8',eye:'#ffffff',breath:'#e0f8ff'},
 lore:'Sie tanzt auf den Wolken ueber Aeris. Ihr Begleiter ist der Wolkenwolf Nimbra, schneller als jeder Sturm.'},
{name:'OGRUK',short:'OGRUK',title:'Der Bestienbaendiger',origin:'Steppen von Urdan',sex:'m',scale:1.35,hp:150,speed:1,dash:3.4,str:1.35,reach:54,
 kit:'ogruk',wv:'boneaxe',grip:-7,body:{lu:9.5,ll:9.5,T:19.5,au:11,al:10.6,nk:5.6,hr:5,sw:8.6,ww:7.4,hw:7,belly:2.6,at:5.5,af:5,lt:5.9,lf:5,ft:3.6},helm:'horned',weapon:'axe',col:'#5a4630',leg:'#2e2418',acc:'#c0a040',pa:4.4,fur:true,spikes:true,skin:'#9c8456',pcol:'#ffb040',
 heavy:{armor:true},special:'shieldrush',sname:'Stieransturm',cd:210,ult:'mountain',uname:'BESTIENBEBEN',passive:'Bestienblut',
 beast:{type:'trike',name:'GROMHORN',col:'#4a3a28',acc:'#c0a040',eye:'#ff6020',breath:'roar'},
 lore:'Als Kind ritt er auf dem Panzerhorn Gromhorn durch die Steppe. Heute stuermen beide gemeinsam in jede Schlacht.'},
];
// Die neuen fuenf (12 bis 16): nur im 3 gegen 3 und im SHOWDOWN in 3D. Wellen, Duell und 2D zeigen sie nicht (NEU5.frei in arena_neu5.js).
// Was hier fehlt (Duell-Attacken, Bestie, Koerper), kommt vom verwandten Helden, damit nichts ins Leere greift
[[4,{name:'GRETJE',short:'GRETJE',title:'Die Vogelscheuche',origin:'Aecker von Dornfeld',sex:'f',kit:'',wv:'nordspear',helm:'hood',weapon:'spear',shield:null,cape:'#3a442c',col:'#4e5a3c',leg:'#4a5a7a',acc:'#d9b45a',skin:'#c9a873',
   sname:'Grube',uname:'ERDWALL',passive:'Versteckt',lore:'Ein Bauer stellte sie gegen die Kraehen auf. Eine Kraehe blieb und fluestert ihr seither, wo sie graben soll.'}],
 [8,{name:'RIMOR',short:'RIMOR',title:'Der Geisterkoenig',origin:'Versunkene Gruft von Ral',sex:'m',kit:'',helm:'crown',weapon:'none',cape:'#2a3a38',col:'#5e7a72',leg:'#3c5450',acc:'#7affc8',skin:'#9ab8ac',ranged:false,
   sname:'Kopf werfen',uname:'DER BLICK',passive:'Kopflos',lore:'Seine Krieger schlugen ihm den Kopf ab. Er hob ihn auf, legte ihn in Ketten und herrscht weiter.'}],
 [9,{name:'NELL',short:'NELL',title:'Das Kind mit dem Schatten',origin:'Dachkammer im Nebelhaus',sex:'f',scale:.8,kit:'',wv:'rootstaff',helm:'hair',weapon:'staff',cape:null,col:'#f6f3ec',leg:'#c8d8f0',acc:'#b77aff',skin:'#f4dccb',regen:0,
   sname:'Licht aus',uname:'ER STEHT AUF',passive:'Klein',lore:'Nell hat keine Angst im Dunkeln. Ihr Schatten passt auf sie auf, und er ist sehr gross.'}],
 [11,{name:'TOVA',short:'TOVA',title:'Die Pandareiterin',origin:'Bambushoehen von Shan',sex:'f',kit:'',wv:'nordspear',helm:'hair',weapon:'spear',col:'#3a8a6a',leg:'#1c1a1e',acc:'#e8c060',skin:'#f0cdb0',fur:false,spikes:false,
   sname:'Ansturm',uname:'GEBRUELL',passive:'Fester Sitz',lore:'Sie fand den Panda als Junges im Bambus. Heute traegt er sie in jede Schlacht und frisst danach ihr Abendessen.'}],
 [1,{name:'ESKARON',short:'ESKARON',title:'Der Thronkoenig',origin:'Obsidianhalle von Vael',sex:'m',kit:'',helm:'crown',weapon:'none',cape:'#3a1a4a',col:'#2a2530',leg:'#1a161e',acc:'#b46aff',skin:'#efd8cc',spikes:false,
   sname:'Schattenthron',uname:'KNIET NIEDER',passive:'Thronlauf',lore:'Er ist zu alt zum Laufen, also laeuft sein Thron. Wer vor ihm nicht kniet, den zwingt er dazu.'}]
].forEach(([b,o])=>CHARS.push(Object.assign({},CHARS[b],{basis:b},o)));
const PASSIVE={Leitfaehig:'Leichte Angriffe sind Blitze (Fernkampf)',Wurzelwerk:'Regeneriert staendig Leben',Windlaeufer:'Riesiger Dash',Bestienblut:'Schwere Angriffe unaufhaltsam',Ordensschild:'Blocken kostet kaum Leben',Steinhaut:'Schwere Angriffe unaufhaltsam',Zorn:'Mehr Schaden bei wenig Leben',
 Schattenschritt:'Sprint macht unsichtbar',Nordwind:'Groesste Reichweite',Seelenfresser:'Knechte heilen ihn',Blutdurst:'Heilt sich bei Treffern',Silberschwingen:'Kann fliegen (Duell)'};
const SKEL={scale:.75,helm:'skull',weapon:'rusty',col:'#4a463e',acc:'#3ddc84',pa:1.6,sex:'m',skin:'#d6cfb5'};
const FISHC={scale:.82,helm:'fish',weapon:'trident',col:'#2a7a78',leg:'#1e4a50',acc:'#c0a040',pa:2,sex:'m',skin:'#5fb0a6'};
const SHARKC={scale:1.3,helm:'shark',weapon:'axe',col:'#4a5a6e',leg:'#2a3440',acc:'#a02020',pa:3.6,sex:'m',skin:'#7c8c9c',spikes:true};
const SIRENC={scale:.88,helm:'siren',weapon:'staff',col:'#2a6a8a',leg:'#1a3a4a',acc:'#7fe0ff',pa:1.8,sex:'f',skin:'#a8d8d4'};
const ARCHERC={scale:.62,helm:'nasal',weapon:'bow',col:'#7a6a4a',leg:'#3a3020',acc:'#2d8aa8',pa:1.8,sex:'m'};

// ---------------------------------------------------------- DUELL-ATTACKEN
const BASE={light:{s:5,a:4,r:9,dmg:6,kb:2.4,stun:13,rm:1,pw:L_WIND,ph:L_HIT},heavy:{s:13,a:5,r:18,dmg:12,kb:5,stun:20,rm:1.15,pw:H_WIND,ph:H_HIT}};
const SPECIAL={
 shieldrush:{s:6,a:16,r:14,dmg:11,kb:6,stun:24,rm:.75,move:5.2,armor:true,pw:BLOCK,ph:BLOCK},
 quake:{s:16,a:4,r:20,proj:'wave',armor:true,shake:6,pw:H_WIND,ph:H_HIT},
 spin:{s:4,a:30,r:12,dmg:5,kb:2,stun:12,rm:.85,multi:7,move:1.6,both:true,spinFx:true},
 shadowstep:{s:12,a:5,r:14,dmg:12,kb:4,stun:22,rm:1.1,tele:true},
 frostspear:{s:10,a:2,r:16,proj:'icespear',pw:H_WIND,ph:CAST},
 summon:{s:14,a:2,r:16,summon:true,pw:RAISE,ph:CAST},
 bloodwhirl:{s:4,a:12,r:14,dmg:5,kb:1.5,stun:12,rm:.9,move:6.5,multi:4,flurry:true},
 seal:{s:10,a:2,r:14,proj:'holy',ph:CAST,air:true},
 roots:{s:12,a:2,r:16,proj:'root',pw:RAISE,ph:CAST},
 gust:{s:8,a:2,r:14,proj:'tornado',pw:H_WIND,ph:H_HIT}};
const ULT={
 swordfall:{s:14,a:2,r:24,proj:'bigsword',pw:IDLE,ph:RAISE},
 mountain:{s:6,a:200,r:18,leap:true,armor:true,pw:UP_W,ph:H_WIND},
 berserk:{s:24,a:2,r:10,buff:true,pw:ROAR,ph:ROAR},
 cuts:{s:10,a:54,r:16,cuts:true},
 wolf:{s:16,a:2,r:20,proj:'wolf',pw:RAISE,ph:CAST},
 harvest:{s:16,a:2,r:24,proj:'hand',pw:RAISE,ph:CAST},
 crescent:{s:14,a:4,r:20,proj:'crescent',pw:H_WIND,ph:H_HIT},
 judgement:{s:12,a:2,r:24,proj:'pillar',pw:CAST,ph:RAISE,air:true}};
function getMove(ci,kind){
 const C=CHARS[ci];let m;
 if(kind==='special')m=Object.assign({},SPECIAL[C.special]);
 else if(kind==='ult')m=Object.assign({},ULT[C.ult]);
 else{m=Object.assign({},BASE[kind]);const fs=C.scale>1.2?1.25:C.weapon==='daggers'?.8:1;
  m.s=Math.round(m.s*fs);m.r=Math.round(m.r*fs);m.dmg*=C.str;m.kb*=Math.sqrt(C.str);
  if(kind==='heavy')Object.assign(m,C.heavy);if(kind==='light'&&C.ranged)m.proj='bolt'}
 m.kind=kind;return m;
}
const isAtk=F=>!!F.mv&&(F.act==='light'||F.act==='heavy'||F.act==='special'||F.act==='ult');
// Die Grundhaltungen (STANCE) und alle Helden-Animationen stehen in animationen.js
function poseOf(F){
 const B=(F.ci!==undefined&&STANCE[F.ci])||IDLE,k=F.at,a=F.act;
 if(a==='ko')return lp(HIT,KO,ease(clamp(k/20,0,1)));
 if(a==='hit')return lp(HIT,B,clamp(k/(F.stunMax||12),0,1)*.5);
 if(a==='block')return BLOCK;
 if(a==='dash'){const p=Object.assign({},F.dashD>=0?DASHF:DASHB);if(F.dashD>=0){const ph=k*.5;p.fl1+=Math.sin(ph)*.4;p.bl1-=Math.sin(ph)*.4}return p}
 if(isAtk(F)){
  const m=F.mv,W1=m.pw||L_WIND,H1=m.ph||L_HIT;
  if(m.leap&&!F.ground&&k>=m.s)return Object.assign({},H_WIND,{fl1:1.1,fl2:.1,bl1:.4,bl2:-.6});
  if(F.ci!==undefined){const hp=heroAtkPose(F);if(hp)return hp}
  let p;
  if(k<m.s)p=lp(B,W1,ease(k/m.s));
  else if(k<m.s+m.a){const u=(k-m.s+1)/2;p=lp(W1,H1,u<1?u*1.18:1.18-Math.min(.18,(u-1)*.09))}
  else p=lp(H1,B,ease(clamp((k-m.s-m.a)/m.r,0,1)));
  const act=k>=m.s&&k<m.s+m.a;
  if(m.spinFx&&act){p.wa=1.57+(k-m.s)*.55;p.fa1=p.wa;p.fa2=p.wa}
  if(m.flurry&&act){const q=Math.sin((k-m.s)*1.2);p.wa=1.57+q*1.2;p.fa2=1.4+q*.8;p.ba2=1.6-q*.8}
  if(F.ground===false&&!m.leap){p.fl1=1.1;p.fl2=.1;p.bl1=.4;p.bl2=-.6}
  return p;
 }
 if(F.ground===false)return Object.assign({},F.flying?FLY:JUMP);
 const p=Object.assign({},B);
 if(a==='walk'){const ph=k*.22,sn=Math.sin(ph);p.fl1=sn*.55;p.fl2=p.fl1-.45*Math.max(0,Math.sin(ph+1.6));p.bl1=-sn*.55;p.bl2=p.bl1-.45*Math.max(0,-Math.sin(ph+1.6));
  p.fa1=B.fa1+sn*.3;p.ba1=B.ba1-sn*.38;p.lean=B.lean+.09;p.hy=B.hy*.5+Math.abs(Math.cos(ph))*1.1;return p}
 const br=Math.sin(k*.07);p.hy=B.hy+1+br*.8;p.fa1=B.fa1+br*.05;p.ba1=B.ba1-br*.06;p.lean=B.lean+Math.sin(k*.035)*.03;return p;
}

