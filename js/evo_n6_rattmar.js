// Fallen Thrones - ENTWICKLUNGEN RATTMAR (19), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_rattmar.js. Aus mit ?helden6=0
// 1A GROSSE MEUTE  1B GIFTZAHN  |  2A KRONENRATTEN  2B SEUCHENHERR  |  3A RATTENKAISER  3B DIE PLAGE.  Weg A: mehr Ratten, mehr Gold, Kaese vom Himmel. Weg B: Gift und Heilung
if(E6)EVOS.neu(19,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,mitte,frisst,puls}=E6,BR='#d8a868',GI='#8fe040',GO='#ffcf40',SE='#5fc060',KA='#ffe27a',PL='#b0ff50';
 // Echte Ratten vom Grundangriff: laufen um Ecken und suchen selbst
 const ratte=(p,x,y,a,d,n=80)=>{const F=AH.form(p,'light');AA.stelle(p,'ratte',x,y,F.b,{vx:cos(a)*F.v,vy:sin(a)*F.v/YS,d,n,v:F.v,a,mul:1})};
 return{
 st:[[{n:'GROSSE MEUTE',d:'Immer mehr Ratten wollen zum Koenig',c:BR,sk:{a:'Eine zweite Ratte laeuft gleich mit',s:'Aus dem Rudel brechen Ratten aus',u:'Nach der Flut kommen noch acht Ratten'}},
   {n:'GIFTZAHN',d:'Gruene Zaehne, gruener Schaum am Maul',c:GI,sk:{a:'Jeder zweite Biss laesst Gift liegen',s:'Das Rudel zieht eine Spur aus Gift',u:'Die Flut laesst drei Giftpfuetzen liegen'},fx:{hp:1.2}}],
  [{n:'KRONENRATTEN',d:'Jede Ratte traegt jetzt ihre eigene Krone',c:GO,sk:{a:'Eine goldene Ratte springt durch Gegner',s:'Am Ende platzt das Rudel in Gold',u:'Fuenf goldene Ratten rennen voraus'}},
   {n:'SEUCHENHERR',d:'Aus seinem Mantel steigt gruener Rauch',c:SE,sk:{a:'Die Seuche springt von Gegner zu Gegner',s:'Giftsaeulen steigen auf, Bisse heilen dich',u:'Ein Kranz aus Gift bricht hervor'},fx:{hp:1.45}}],
  [{n:'RATTENKAISER',d:'Ein Thron aus Kaese, tausend Untertanen',c:KA,sk:{a:'Ein Stueck Kaese faellt auf den Gegner',s:'Drei Kaeselaibe schlagen ein',u:'Der groesste Kaese der Welt faellt'}},
   {n:'DIE PLAGE',d:'Kein Koenig mehr, nur noch Hunger',c:PL,sk:{a:'Drei Ratten auf einmal, Gift ueberall',s:'Ein Giftmeer, das dich heilt',u:'Alles versinkt in Gift und Zaehnen'},fx:{hp:1.85,dmg:1.62}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,eins=e.s<3||n%2===0,zwei=e.s<3||n%2===1,wd=AH.W[19].d;alt();
  if(w1===0)ratte(p,...vorn(p,8,.8),a+.35,wd*.38);
  if(w1===1&&n%2===0)ziele(p,1,F.r,(x,y)=>EK.feld(p,x,y,30,110,6,GI,{ur:'l'}));
  if(w2===0&&eins)flug(p,a,F.r*1.1,4.6,11,e.s===3?34:20,GO,{ur:'l',such:1,durch:1});
  if(w2===1&&zwei){const m=EK.nah(p,p.x,p.y,F.r,1)[0];if(m)EK.kette(p,m,e.s===3?4:3,e.s===3?26:18,SE,85,{ur:'l'})}
  if(w3===0)ziele(p,1,F.r*1.1,(x,y)=>fall(p,x,y,38,36,KA,{ur:'l',st:8}));
  if(w3===1){for(const s of[-.4,.4])ratte(p,...vorn(p,8,s*2),a+s,wd*.3);if(n%2)ziele(p,1,F.r,(x,y)=>EK.feld(p,x,y,38,120,9,PL,{ur:'l',nach:frisst(p,.4)}))}},
 s(p,F,alt,e){const[w1,w2,w3]=e.w,O={ur:'s1',kb:4},da=(t,f)=>EK.spaeter(p,t,()=>f(p.x,p.y)),L=F.la;alt();
  if(w1===0)for(let i=0;i<4;i++)da(12+i*14,(x,y)=>ratte(p,x,y,p.aim+i*1.57,26));
  if(w1===1&&w3!==1)for(let i=0;i<4;i++)da(6+i*18,(x,y)=>EK.feld(p,x,y,28,150,8,GI,{ur:'s1'}));
  if(w2===0)da(L-4,(x,y)=>{EK.welle(p,x,y,74,34,GO,O);for(let i=0;i<4;i++)flug(p,i*1.57+.4,120,4.6,10,18,GO,{ur:'s1',such:1})});
  if(w2===1)for(let i=0;i<3;i++)da(16+i*20,(x,y)=>EK.saeule(p,x,y,34,22,SE,Object.assign({nach:frisst(p,1.4)},O)));
  if(w3===0)da(L-20,()=>ziele(p,3,190,(x,y)=>fall(p,x,y,46,34,KA,{ur:'s1',kb:4,st:20}),8));
  if(w3===1)da(L-10,(x,y)=>{EK.feld(p,x,y,92,220,11,PL,{ur:'s1',nach:frisst(p,.6)});EK.welle(p,x,y,92,30,PL,O)})},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},x=p.x,y=p.y,a=p.aim,V=r=>[x+cos(a)*r,y+sin(a)*r/YS];alt();
  if(w1===0)EK.spaeter(p,40,()=>{for(let i=0;i<8;i++)ratte(p,p.x,p.y,a+(i-3.5)*.3,34,110)});
  if(w1===1)EK.reihe(p,a,3,74,(X,Y)=>EK.feld(p,X,Y,42,220,12,GI,{ur:'u'}),18);
  if(w2===0)for(let i=0;i<5;i++)EK.spaeter(p,8+i*3,()=>flug(p,a+(i-2)*.2,300,5.4,14,34,GO,{ur:'u',durch:1,kb:3}));
  if(w2===1)EK.spaeter(p,50,()=>EK.kranz(p,...V(120),6,54,(X,Y)=>EK.zacken(p,X,Y,26,28,SE,O),3));
  if(w3===0)EK.spaeter(p,56,()=>{const[X,Y]=mitte(p,...V(110),160)||V(110);fall(p,X,Y,92,120,KA,{ur:'u',kb:8,st:44})});
  if(w3===1)EK.spaeter(p,60,()=>{const[X,Y]=mitte(p,...V(110),160)||V(110);EK.feld(p,X,Y,112,260,16,PL,{ur:'u',nach:frisst(p,.7)});for(let i=0;i<3;i++)EK.spaeter(p,i*16,()=>EK.welle(p,X,Y,70+i*24,24,PL,O))})},
 // 3A: alle vier Sekunden kommt von selbst eine Ratte dazu, solange Gegner da sind
 schritt(p,e){if(e.w[2]===0)puls(p,'hof',150,190,()=>ratte(p,p.x,p.y,p.aim+2.4,30,110))}}})());
