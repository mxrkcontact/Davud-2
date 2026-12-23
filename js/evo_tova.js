// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: TOVA, Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_tova.js
// =====================================================================================
// 1A LANGE LANZE  1B PANDAWUT  |  2A DRACHENLANZE  2B DONNERTATZE  |  3A HIMMELSDRACHE  3B BERGGOTT
// Jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// Laengere Lanze (1A) und schnelleres Schlagen nach dem Ansturm (1B) stecken schon in arena_neu5.js (AH.evo), hier kommt nur das Neue obendrauf.
// =====================================================================================
EVOS.neu(15,(()=>{
 const RO='#ff4a2e',OR='#ff8a1e',JA='#27d391',LI='#8a6cff',HI='#5fe6b4',BG='#ffb93a',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 // Ding am Boden, das eine Richtung zeigt: der Winkel reist wie beim Gebruell in col mit (vx, vy werden online zu grob gerundet)
 const legR=(p,t,x,y,r,d,c,a,o)=>{const q=EK.leg(p,t,x,y,r,d,c,o);q.col=Math.round(a*100)/100;return q};
 // Punkt i im Kegel des Gebruells: zuerst auf die Monster, dann feste Stellen
 const ziele=(p,n,R)=>{const[x,y]=vorn(p,R*.6),L=EK.nah(p,x,y,R*.72,n),Z=[];for(let i=0;i<n;i++){const m=L[i];Z.push(m?[m.x,m.y]:vorn(p,R*(.38+.5*((i*.618)%1)),((i*.382)%1-.5)*1.15))}return Z};
 return{
 st:[[{n:'LANGE LANZE',d:'Eine Turnierlanze so lang wie der Panda',c:RO,sk:{a:'Der Stich schickt eine Luftspitze los',s:'Am Ende bohrt sich die Lanze weiter',u:'Lanzen fallen auf alle vor dir'}},
   {n:'PANDAWUT',d:'Dickes Fell, Eisenkrallen, Kriegstrommeln',c:OR,sk:{a:'Die Tatze schlaegt gleich zweimal zu',s:'Der Ansturm laesst gluehende Spuren zurueck',u:'Das Gebruell kommt in drei Ringen'},fx:{hp:1.25,dmg:1.08}}],
  [{n:'DRACHENLANZE',d:'Ein Drachenkopf an der Lanze spuckt Feuer',c:JA,sk:{a:'Der Drachenkopf spuckt gruene Flammen',s:'Ein Jadedrache stuermt neben dir her',u:'Saeulen mit Drachenkoepfen speien Feuer'}},
   {n:'DONNERTATZE',d:'Der Panda traegt Faeuste aus Runenstein',c:LI,sk:{a:'Der Hieb reisst den Boden vor dir auf',s:'Am Ende rollt ein Runenstein weiter',u:'Ein Trommelwirbel laesst die Erde beben'},fx:{hp:1.5,dmg:1.28}}],
  [{n:'HIMMELSDRACHE',d:'Ein Drache aus Jade kaempft an ihrer Seite',c:HI,sk:{a:'Die Lichtlanze durchbohrt die ganze Reihe',s:'Der Drache schraubt sich durch alle',u:'Der Drache stuerzt vom Himmel herab'}},
   {n:'BERGGOTT',d:'Stark wie ein Berg, mit Gong und Felsfaust',c:BG,sk:{a:'Eine Welle aus Fels und Bambus rollt los',s:'Am Ende rollt eine Felslawine weiter',u:'Ein Berggipfel bricht aus dem Boden'},fx:{hp:1.95,dmg:1.6,armor:.08}}]],

 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w;
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.28:1.12),r2:F.r2*(e.s===3?1.2:1.08),r3:F.r3*(e.s===3?1.2:1.08)}):F);
  if(w1===0)EK.flug(p,'etstich',a,185,7.4,10,17,RO,{ur:'l',durch:1});
  if(w1===1)EK.spaeter(p,6,()=>{const[x,y]=vorn(p,30);legR(p,'etkralle',x,y,38,18,OR,p.aim,{ur:'l',kb:3})});
  if(w2===0)EK.flug(p,'etflamme',a,135,5.4,19,18,JA,{ur:'l',durch:1,kb:1});
  if(w2===1)EK.reihe(p,a,3,36,(x,y)=>legR(p,'etriss',x,y,27,18,LI,a,{ur:'l',st:8,kb:2}),4);
  if(w3===0)EK.flug(p,'etlicht',a,265,10.5,17,30,HI,{ur:'l',durch:1,kb:3});
  if(w3===1)EK.reihe(p,a,4,38,(x,y,i)=>legR(p,'etfels',x,y,28+i*4,28,BG,a,{ur:'l',kb:4}),4)},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,a=p.aim;let k=0;alt();
  if(w2===0&&w3!==0)EK.flug(p,'etdrache',a,F.r+90,F.v*1.18,24,22,JA,{durch:1,kb:3});   // in Stufe 3A waechst er zur Spirale
  if(w3===0)EK.flug(p,'etspirale',a,F.r+130,F.v*1.4,36,w2===0?62:40,HI,{durch:1,kb:5,st:16});
  EK.sturm(p,{
   schritt(){if(++k%8===0&&w1===1)legR(p,'etspur',p.x,p.y,20,9,OR,a,{kb:0,st:0})},
   ende(){
    if(w1===0)EK.flug(p,'etbohr',a,110,5.6,17,18,RO,{durch:1,kb:5,st:10});
    if(w2===1)EK.flug(p,'etkugel',a,130,4.6,22,30,LI,{durch:1,kb:7,st:14});
    if(w3===1)for(let i=0;i<5;i++){const s=(i-2)*.24;EK.flug(p,'etlawine',a+s,190+(i%2)*30,4.4+(i%3)*.5,17,24,BG,{durch:1,kb:7,st:14})}}})},

 u(p,alt,e){const[w1,w2,w3]=e.w,R=AH.W[15].u.r,a=p.aim;alt();
  if(w1===0)ziele(p,7,R).forEach(([x,y],i)=>EK.spaeter(p,4+i*4,()=>legR(p,'etlanze',x,y,25,30,RO,a,{ur:'u',kb:2})));
  if(w1===1)for(let i=0;i<3;i++)EK.spaeter(p,2+i*11,()=>EK.leg(p,'etring',p.x,p.y,95+i*28,13,OR,{ur:'u',kb:3}));
  if(w2===0)[0,-.52,.52].forEach((q,i)=>{const[x,y]=vorn(p,R*(i?.66:.86),q);EK.spaeter(p,14+i*6,()=>legR(p,'etsaeule',x,y,50,46,JA,a,{ur:'u',kb:4,st:20}))});
  if(w2===1)for(let i=0;i<5;i++)EK.spaeter(p,12+i*8,()=>EK.leg(p,'etbeben',p.x,p.y,70+i*24,i===4?20:9,LI,{ur:'u',kb:i===4?6:1,st:i===4?30:8}));
  if(w3===0){const[x,y]=vorn(p,86);EK.spaeter(p,6,()=>legR(p,'etsturz',x,y,112,112,HI,a,{ur:'u',kb:9,st:36}))}
  if(w3===1){const[x,y]=vorn(p,92);EK.spaeter(p,4,()=>legR(p,'etgipfel',x,y,96,114,BG,a,{ur:'u',kb:9,st:40}))}}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD}=AA,hit=(q,o,R)=>AA.alle(q,R,m=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 // Fliegende Arten: gerade, gehen durch alle hindurch
 for(const t of['etstich','etflamme','etlicht','etdrache','etspirale','etbohr','etkugel','etlawine'])UPD['a_'+t]=(q,o,k)=>UPD.a_esichel(q,o,k);
 // Liegende Arten: [Bild des Treffers, Ende, Klang, Wackeln]
 const liegt=(t,s,n,ton,v)=>{UPD['a_'+t]=(q,o,k)=>{if(k===s){hit(q,o,q.r);laut(q,ton,v)}if(k>n)q.dead=true}};
 liegt('etkralle',2,14,'swing',2);liegt('etriss',4,34,'heavy',2);liegt('etfels',5,38,'heavy',2);liegt('etspur',6,46,'swing',0);
 liegt('etlanze',18,46,'heavy',2);liegt('etsaeule',14,54,'heavy',4);
 for(const t of['etring','etbeben'])UPD['a_'+t]=(q,o,k)=>UPD.a_ewelle(q,o,k);
 // Der grosse Drache stuerzt: Schlag bei Bild 32. Der Gipfel bricht bei Bild 14 hervor
 UPD.a_etsturz=(q,o,k)=>{if(k===2)laut(q,'roar');if(k===32){hit(q,o,q.r);laut(q,'ult',12);laut(q,'heavy')}if(k>70)q.dead=true};
 UPD.a_etgipfel=(q,o,k)=>{if(k===14){hit(q,o,q.r);laut(q,'ult',12);laut(q,'heavy')}if(k>78)q.dead=true}}
