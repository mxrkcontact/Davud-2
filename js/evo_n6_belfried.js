// Fallen Thrones - ENTWICKLUNGEN BELFRIED (17), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_belfried.js. Nur mit ?helden6=1
// 1A DOPPELSCHLAG  1B WEHRTURM  |  2A GEISTERGELAEUT  2B EISENTURM  |  3A HIMMELSGLOCKE  3B WELTENTURM.  Weg A laeutet, Weg B mauert
if(E6)EVOS.neu(17,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,schild,heile,zurueck,puls}=E6,GO='#ffc860',ST='#9fb0c8',MI='#6fffd0',OR='#ff9a50',HI='#fff0b0',BL='#4fc8ff';
 return{
 st:[[{n:'DOPPELSCHLAG',d:'Seine Glocke hallt jetzt zweimal nach',c:GO,sk:{a:'Jeder zweite Schlag hallt ein drittes Mal',s:'Die Glocke landet mit einer Druckwelle',u:'Lichtsaeulen steigen um dich auf'}},
   {n:'WEHRTURM',d:'Zinnen, Schiessscharten und dicke Mauern',c:ST,sk:{a:'Steine brechen vor dir hoch und schuetzen dich',s:'Um die Glocke waechst eine Mauer',u:'Das ganze Team bekommt Schilde'},fx:{hp:1.25,dmg:1.06}}],
  [{n:'GEISTERGELAEUT',d:'Geisterglocken schweben um den Turm',c:MI,sk:{a:'Eine Geisterglocke jagt den Gegner',s:'Zwei kleine Glocken fallen daneben',u:'Vier Glocken fallen rund um dich'}},
   {n:'EISENTURM',d:'Mit Eisen beschlagen, die Fugen gluehen',c:OR,sk:{a:'Jeder dritte Schlag reisst den Boden auf',s:'Gluehende Steine schlagen ein',u:'Zwei Ringe aus Zacken wachsen hoch'},fx:{hp:1.5,dmg:1.25,armor:.08}}],
  [{n:'HIMMELSGLOCKE',d:'Schwingen aus Gold tragen die Glocke',c:HI,sk:{a:'Zwei Glocken fallen auf deine Gegner',s:'Licht unter der Glocke heilt dein Team',u:'Acht Glocken laeuten den Himmel ein'}},
   {n:'WELTENTURM',d:'So hoch, dass Wolken an ihm haengen',c:BL,sk:{a:'Jeder Schlag schickt drei Beben los',s:'Drei Wellen laufen durch den Boden',u:'Die Welt bebt dreimal, immer weiter'},fx:{hp:1.95,dmg:1.6,armor:.12}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w;alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.25:1.12)}):F);
  if(w1===0&&n%2===0){const[x,y]=vorn(p,30);EK.spaeter(p,F.nach+16,()=>EK.welle(p,x,y,44,30,GO,{ur:'l',kb:3}))}
  if(w1===1){const[x,y]=vorn(p,34);EK.zacken(p,x,y,24,16,ST,{ur:'l',kb:4});p.shield=Math.max(p.shield|0,40)}
  if(w2===0)flug(p,a,175,3.8,14,24,MI,{ur:'l',such:1,durch:1,kb:2});
  if(w2===1&&n%3===0)EK.reihe(p,a,3,30,(x,y,i)=>EK.zacken(p,x,y,22+i*4,32,OR,{ur:'l',kb:3}),4);
  if(w3===0)ziele(p,2,170,(x,y)=>fall(p,x,y,32,17,HI,{ur:'l'}),6);
  if(w3===1)EK.reihe(p,a,3,40,(x,y,i)=>EK.welle(p,x,y,32+i*8,13,BL,{ur:'l',kb:5}),4)},
 s(p,F,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_glocke')[0],x=q?q.x:p.x,y=q?q.y:p.y,O={ur:'s1',kb:4};
  EK.spaeter(p,25,()=>{if(w1===0)EK.welle(p,x,y,70,20,GO,O);if(w1===1){EK.kranz(p,x,y,6,48,(X,Y)=>EK.zacken(p,X,Y,18,16,ST,O));p.shield=Math.max(p.shield|0,130)}
   if(w3===0){EK.saeule(p,x,y,62,30,HI,O);EK.spaeter(p,14,()=>heile(p,190,.1))}});
  if(w2===0)for(const s of[-1,1])EK.spaeter(p,12,()=>fall(p,x+s*52,y+6,30,28,MI,O));
  if(w2===1)EK.kranz(p,x,y,3,46,(X,Y)=>EK.komet(p,X,Y,28,22,OR,O),6,p.aim);
  if(w3===1)for(let i=0;i<3;i++)EK.spaeter(p,26+i*14,()=>EK.welle(p,x,y,56+i*32,17,BL,{ur:'s1',kb:5,st:14}))},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},im=(t,f)=>EK.spaeter(p,t,()=>f(p.x,p.y));alt();
  if(w1===0)im(28,(x,y)=>EK.kranz(p,x,y,5,66,(X,Y)=>EK.saeule(p,X,Y,26,22,GO,O),3));
  if(w1===1)im(44,()=>schild(p,220,200));
  if(w2===0)im(48,(x,y)=>EK.kranz(p,x,y,4,72,(X,Y)=>fall(p,X,Y,34,26,MI,O),4,.4));
  if(w2===1)for(const[r,n,t]of[[44,5,40],[84,7,60]])im(t,(x,y)=>EK.kranz(p,x,y,n,r,(X,Y)=>EK.zacken(p,X,Y,21,20,OR,O)));
  if(w3===0)im(82,(x,y)=>{EK.kranz(p,x,y,8,92,(X,Y)=>fall(p,X,Y,34,24,HI,O),3);heile(p,220,.12)});
  if(w3===1)for(let i=0;i<3;i++)im(80+i*18,(x,y)=>{EK.welle(p,x,y,84+i*36,13,BL,{ur:'u',kb:5,st:24});ev({k:'shake',v:8})})},
 // 2B: wer ihn trifft, trifft auf gluehendes Eisen. 3A und 3B: er laeutet von selbst
 schritt(p,e){if(e.w[1]===1)zurueck(p,45,()=>EK.zacken(p,p.x,p.y,48,28,OR,{kb:4}));if(e.w[2]>=0)puls(p,'laut',240,120,()=>EK.welle(p,p.x,p.y,112,36,e.w[2]?BL:HI,{kb:e.w[2]?6:3,st:16}))}}})());
