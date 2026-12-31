// Fallen Thrones - ENTWICKLUNGEN MIRELLA (18), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_mirella.js. Aus mit ?helden6=0
// 1A SPLITTERTANZ  1B FROSTGLAS  |  2A PRISMA  2B SPIEGELPANZER  |  3A TAUSEND SPIEGEL  3B DIE ZERBROCHENE.  Weg A: viel Licht, viele Scherben. Weg B: Kaelte und grosse Splitter
if(E6)EVOS.neu(18,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,mitte,zurueck}=E6,HE='#bfeaff',FR='#6fc4ff',PR=['#ff7ad0','#ffe070','#70f0ff'],PI='#ff8ade',SI='#b8c8ff',WE='#ffffff',LI='#9a6cff',kalt=n=>m=>EK.brems(m,n);
 return{
 st:[[{n:'SPLITTERTANZ',d:'Kleine Scherben tanzen um sie herum',c:HE,sk:{a:'Zwei Splitter suchen sich selbst ein Ziel',s:'Der Spiegel schiesst Splitter rundum',u:'Splitter regnen auf deine Gegner'}},
   {n:'FROSTGLAS',d:'Ihr Glas ist so kalt, dass es brennt',c:FR,sk:{a:'Jeder zweite Wurf laesst Eis wachsen',s:'Kaelte um den Spiegel macht langsam',u:'Ein Kranz aus Eis bricht hervor'},fx:{hp:1.22}}],
  [{n:'PRISMA',d:'Licht bricht sich in ihr in drei Farben',c:PI,sk:{a:'Drei bunte Strahlen faechern sich auf',s:'Buntes Licht faellt auf den Spiegel',u:'Drei bunte Saeulen brennen nacheinander'}},
   {n:'SPIEGELPANZER',d:'Eine Ruestung aus dickem Spiegelglas',c:SI,sk:{a:'Eine schwere Klinge aus Glas fliegt mit',s:'Du bekommst ein Schild aus Glas',u:'Wer dir nah kommt, wird weggestossen'},fx:{hp:1.5,armor:.08}}],
  [{n:'TAUSEND SPIEGEL',d:'Schwingen aus Spiegeln, jeder zeigt sie',c:WE,sk:{a:'Fuenf Splitter jagen deine Gegner',s:'Licht springt von Gegner zu Gegner',u:'Der ganze Saal zerspringt in Licht'}},
   {n:'DIE ZERBROCHENE',d:'Aus jedem Riss waechst ein neuer Dorn',c:LI,sk:{a:'Ein riesiger Splitter faellt vom Himmel',s:'Der Boden wird zu einem Scherbenmeer',u:'Sieben riesige Splitter schlagen ein'},fx:{hp:1.85,dmg:1.65}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,eins=e.s<3||n%2===0,zwei=e.s<3||n%2===1;alt();
  if(w1===0&&eins)for(const s of[-.22,.22])flug(p,a+s,F.r,5.4,7,e.s===3?20:11,HE,{ur:'l',such:1});
  if(w1===1&&n%2===0)ziele(p,1,F.r,(x,y)=>EK.zacken(p,x,y,26,26,FR,{ur:'l',nach:kalt(90)}));
  if(w2===0&&zwei)PR.forEach((c,i)=>EK.sichel(p,a+(i-1)*.26,F.r*.9,5.6,11,e.s===3?22:12,c,{ur:'l'}));
  if(w2===1&&zwei)EK.sichel(p,a,F.r*.9,4.6,19,e.s===3?42:26,SI,{ur:'l',kb:4});
  if(w3===0)for(let i=0;i<5;i++)EK.spaeter(p,i*2,()=>flug(p,a+(i-2)*.24,F.r*1.2,6,8,13,WE,{ur:'l',such:1,durch:1}));
  if(w3===1)ziele(p,1,F.r*1.05,(x,y)=>fall(p,x,y,40,44,LI,{ur:'l',st:8}))},
 s(p,F,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_spiegel')[0],x=q?q.x:p.x,y=q?q.y:p.y,O={ur:'s1',kb:3};
  if(w1===0)EK.spaeter(p,10,()=>{for(let i=0;i<8;i++)flug(p,i/8*6.283,110,4.6,8,18,HE,{ur:'s1',durch:1,ax:x,ay:y})});
  if(w1===1&&w3!==1)EK.feld(p,x,y,62,220,5,FR,{ur:'s1',nach:kalt(70)});
  if(w2===0)PR.forEach((c,i)=>EK.spaeter(p,8+i*12,()=>EK.saeule(p,x+cos(i*2.09)*34,y+sin(i*2.09)*34/YS,34,18,c,O)));
  if(w2===1)p.shield=Math.max(p.shield|0,170);
  if(w3===0){const m=EK.nah(p,x,y,230,1)[0];if(m)EK.kette(p,m,7,46,WE,110,{ur:'s1'})}
  if(w3===1){EK.feld(p,x,y,96,240,9,LI,{ur:'s1',nach:kalt(60)});EK.kranz(p,x,y,5,56,(X,Y)=>EK.zacken(p,X,Y,26,30,LI,O),4)}},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},im=(t,f)=>EK.spaeter(p,t,()=>f(p.x,p.y));alt();
  if(w1===0)for(let i=0;i<4;i++)im(20+i*26,()=>ziele(p,2,220,(x,y)=>fall(p,x,y,28,16,HE,O),5));
  if(w1===1)im(14,(x,y)=>EK.kranz(p,x,y,7,58,(X,Y)=>EK.zacken(p,X,Y,26,28,FR,Object.assign({nach:kalt(120)},O)),2));
  if(w2===0)PR.forEach((c,i)=>im(40+i*30,()=>ziele(p,1,230,(x,y)=>EK.saeule(p,x,y,52,40,c,O))));
  if(w2===1)for(let i=0;i<4;i++)im(30+i*60,(x,y)=>EK.welle(p,x,y,84,18,SI,{ur:'u',kb:7,st:16}));
  if(w3===0)im(96,(x,y)=>{for(let i=0;i<14;i++)flug(p,i/14*6.283,190,5.6,10,26,WE,{ur:'u',such:i%2,durch:1});EK.welle(p,x,y,110,30,WE,O);ev({k:'shake',v:6})});
  if(w3===1)im(84,()=>ziele(p,7,240,(x,y)=>fall(p,x,y,44,36,LI,O),7))},
 // 2B: der Panzer wirft jeden Treffer zurueck
 schritt(p,e){if(e.w[1]===1)zurueck(p,40,m=>{EK.sichel(p,E6.zu(p,m),120,5,14,26,SI,{kb:4})})}}})());
