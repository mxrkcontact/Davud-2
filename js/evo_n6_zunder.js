// Fallen Thrones - ENTWICKLUNGEN ZUNDER (20), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_zunder.js. Aus mit ?helden6=0
// 1A OFFENE GLUT  1B GUSSEISEN  |  2A HOCHOFEN  2B DAMPFKESSEL  |  3A BLAUE GLUT  3B VULKAN.  Weg A: weiter und heisser. Weg B: schwer, Druck, Lava
if(E6)EVOS.neu(20,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,mitte,schild,zurueck,puls}=E6,FE='#ff8a30',EI='#a8b4c8',HO='#ffb82a',DA='#e8eef6',BL='#5fc0ff',LA='#ff4a1a';
 return{
 st:[[{n:'OFFENE GLUT',d:'Die Feuertuer steht jetzt weit offen',c:FE,sk:{a:'Jeder zweite Stoss schiesst Flammen weiter',s:'Nach dem Pusten brennt der Boden',u:'Zwischen den Kohlen schlagen Flammen hoch'}},
   {n:'GUSSEISEN',d:'Dicke Platten, kaum kaputt zu kriegen',c:EI,sk:{a:'Dein Bauch stoesst Gegner weg',s:'Du bekommst ein Schild aus Eisen',u:'Eisen bricht rund um dich hervor'},fx:{hp:1.25,dmg:1.06}}],
  [{n:'HOCHOFEN',d:'Zwei Rohre mehr, die Glut wird weiss',c:HO,sk:{a:'Gluehende Kohlen fallen auf den Gegner',s:'Das Pusten wirft Feuerbaelle rundum',u:'Drei grosse Brocken fallen dazu'}},
   {n:'DAMPFKESSEL',d:'Er steht so unter Druck, dass er pfeift',c:DA,sk:{a:'Jeder dritte Stoss ist ein Dampfschlag',s:'Der Dampf betaeubt alle ringsum',u:'Der Kessel pfeift: vier Dampfwellen'},fx:{hp:1.5,dmg:1.25,armor:.08}}],
  [{n:'BLAUE GLUT',d:'Heisser geht es nicht, alles brennt blau',c:BL,sk:{a:'Drei blaue Feuerbaelle suchen ihr Ziel',s:'Eine blaue Feuersbrunst bleibt liegen',u:'Ein blauer Stern faellt vom Himmel'}},
   {n:'VULKAN',d:'Sein Kessel ist jetzt ein Berg aus Lava',c:LA,sk:{a:'Lava bricht in einer Reihe hervor',s:'Der Boden platzt in drei Ringen',u:'Der Vulkan bricht aus'},fx:{hp:1.95,dmg:1.6,armor:.1}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,zwei=e.s<3||n%2===1;alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.25:1.12)}):F);
  if(w1===0&&n%2===0)EK.sichel(p,a,170,5.4,17,30,FE,{ur:'l'});
  if(w1===1){const[x,y]=vorn(p,24);EK.welle(p,x,y,36,16,EI,{ur:'l',kb:5});p.shield=Math.max(p.shield|0,40)}
  if(w2===0&&zwei)ziele(p,2,160,(x,y)=>fall(p,x,y,26,e.s===3?24:14,HO,{ur:'l'}),5);
  if(w2===1&&n%3===0){const[x,y]=vorn(p,44);EK.saeule(p,x,y,42,50,DA,{ur:'l',kb:5,st:12})}
  if(w3===0)for(let i=0;i<3;i++)EK.spaeter(p,i*3,()=>flug(p,a+(i-1)*.36,200,5.6,10,15,BL,{ur:'l',such:1,knall:{r:26,d:7,o:{ur:'l'}}}));
  if(w3===1)EK.reihe(p,a,3,38,(x,y,i)=>EK.saeule(p,x,y,28+i*5,17,LA,{ur:'l',kb:4}),5)},
 s(p,F,alt,e){const[w1,w2,w3]=e.w,O={ur:'s1',kb:4};alt();EK.spaeter(p,F.zug+1,()=>{const x=p.x,y=p.y;
   if(w1===0&&w3!==0)EK.kranz(p,x,y,5,46,(X,Y)=>EK.feld(p,X,Y,24,130,7,FE,{ur:'s1'}));
   if(w1===1)p.shield=Math.max(p.shield|0,180);
   if(w2===0)for(let i=0;i<8;i++)flug(p,i*.785,150,5,10,20,HO,{ur:'s1',durch:1});
   if(w2===1)EK.welle(p,x,y,96,34,DA,{ur:'s1',kb:5,st:46});
   if(w3===0){EK.feld(p,x,y,96,200,13,BL,{ur:'s1'});EK.welle(p,x,y,100,34,BL,O)}
   if(w3===1)for(let i=0;i<3;i++)EK.spaeter(p,i*12,()=>EK.kranz(p,x,y,4+i*2,30+i*32,(X,Y)=>EK.saeule(p,X,Y,24,17,LA,O),0,i*.5))})},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},q=EK.frisch(alt,'a_kregen')[0],x=q?q.x:p.x,y=q?q.y:p.y;
  if(w1===0)EK.kranz(p,x,y,5,52,(X,Y)=>EK.saeule(p,X,Y,26,20,FE,O),12);
  if(w1===1){EK.kranz(p,p.x,p.y,6,40,(X,Y)=>EK.zacken(p,X,Y,22,22,EI,O),2);schild(p,200,160)}
  if(w2===0)EK.kranz(p,x,y,3,44,(X,Y)=>EK.spaeter(p,24,()=>fall(p,X,Y,48,40,HO,O)),16,.6);
  if(w2===1)for(let i=0;i<4;i++)EK.spaeter(p,16+i*24,()=>EK.welle(p,p.x,p.y,100,17,DA,{ur:'u',kb:5,st:18}));
  if(w3===0)EK.spaeter(p,84,()=>{const[X,Y]=mitte(p,x,y,120)||[x,y];fall(p,X,Y,92,110,BL,{ur:'u',kb:7,st:36});EK.spaeter(p,24,()=>EK.feld(p,X,Y,80,180,14,BL,{ur:'u'}))});
  if(w3===1)EK.spaeter(p,70,()=>{EK.saeule(p,x,y,84,60,LA,{ur:'u',kb:7,st:30});EK.kranz(p,x,y,8,92,(X,Y)=>EK.komet(p,X,Y,34,22,HO,O),4);ev({k:'shake',v:9})})},
 // 2B: Schlaege lassen Dampf ab. 3A und 3B: bei voller Hitze brodelt es um ihn herum
 schritt(p,e){if(e.w[1]===1)zurueck(p,50,()=>EK.welle(p,p.x,p.y,58,26,DA,{kb:6,st:14}));if(e.w[2]>=0&&(p.hz|0)>=5)puls(p,'glut',80,80,()=>EK.welle(p,p.x,p.y,72,20,e.w[2]?LA:BL,{kb:2}))}}})());
