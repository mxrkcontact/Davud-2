// Fallen Thrones - ENTWICKLUNGEN FINSTRA (21, legendaer), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_finstra.js. Aus mit ?helden6=0
// 1A MONDSCHATTEN  1B SONNENDIEBIN  |  2A STERNENFALL  2B SONNENSTURM  |  3A EWIGE NACHT  3B SCHWARZES LOCH.  Weg A: Nacht und Sterne. Weg B: gestohlenes Feuer, dann Schwerkraft
if(E6)EVOS.neu(21,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,mitte,frisst,puls}=E6,MO='#b8a0ff',SO='#ffb030',ST='#8fb0ff',SW='#ff7a2a',NA='#7a4aff',LO='#ff5ad0';
 // Zieht kleine Gegner zu x,y. Bosse und Elite bleiben stehen
 const zieh=(x,y,R,k)=>{for(const m of Wv.M||[]){if(!EK.lebt(m)||m.boss||m.el||m.kvx===undefined)continue;const dx=x-m.x,dy=y-m.y,L=Math.hypot(dx,dy*YS)||1;if(L<R&&L>12){m.kvx=dx/L*k;m.kvy=dy/L*k}}};
 const sog=(p,x,y,R,n,k)=>{for(let i=0;i<n;i++)EK.spaeter(p,i*2+1,()=>zieh(x,y,R,k))};
 return{
 st:[[{n:'MONDSCHATTEN',d:'Eine Mondsichel legt sich um die Sonne',c:MO,sk:{a:'Eine Mondsichel fliegt durch alle hindurch',s:'Beim Zuenden schneiden Sicheln rundum',u:'Mondlicht faellt auf deine Gegner'}},
   {n:'SONNENDIEBIN',d:'Gestohlenes Feuer brennt in ihren Haenden',c:SO,sk:{a:'Die dritte Sonne laesst Feuer liegen',s:'Die Sonne brennt, bevor sie platzt',u:'Feuer brennt, wo der Strahl beginnt'},fx:{dmg:1.18}}],
  [{n:'STERNENFALL',d:'Um sie kreisen eingefangene Sterne',c:ST,sk:{a:'Ein Stern faellt auf den naechsten Gegner',s:'Beim Zuenden fallen vier Sterne',u:'Es regnet Sterne, solange es dunkel ist'}},
   {n:'SONNENSTURM',d:'Flammenzungen schlagen aus ihrem Kranz',c:SW,sk:{a:'Zwei Feuerkugeln fliegen im Bogen mit',s:'Beim Zuenden bricht ein Ring aus Feuer aus',u:'Drei Feuerstuerme fegen ueber das Feld'},fx:{hp:1.4,dmg:1.42}}],
  [{n:'EWIGE NACHT',d:'Schwingen aus Nacht, eine Krone aus Mond',c:NA,sk:{a:'Drei Sterne jagen, bis sie treffen',s:'Ein Sternbild schlaegt auf die Gegner ein',u:'Der Mond selbst faellt herab'}},
   {n:'SCHWARZES LOCH',d:'Selbst das Licht kommt nicht mehr weg',c:LO,sk:{a:'Ein kleines Loch reisst Gegner zusammen',s:'Die Sonne zieht staerker und platzt dreimal',u:'Alles stuerzt in die Mitte'},fx:{hp:1.75,dmg:1.85}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,drei=(p.s6||1)===3,a=p.aim,[w1,w2,w3]=e.w,eins=e.s<3||n%2===0,zwei=e.s<3||n%2===1;alt();
  if(w1===0&&eins)EK.sichel(p,a,F.r,5.2,16,e.s===3?34:20,MO,{ur:'l'});
  if(w1===1&&drei)ziele(p,1,F.r,(x,y)=>EK.feld(p,x,y,36,130,11,SO,{ur:'l'}));
  if(w2===0&&zwei)ziele(p,1,F.r*1.1,(x,y)=>fall(p,x,y,30,e.s===3?38:24,ST,{ur:'l'}));
  if(w2===1&&zwei)for(const s of[-.5,.5])flug(p,a+s,F.r*1.2,4.8,10,e.s===3?24:14,SW,{ur:'l',such:1,knall:{r:24,d:6,o:{ur:'l'}}});
  if(w3===0)for(let i=0;i<3;i++)EK.spaeter(p,i*3,()=>flug(p,a+(i-1)*.4,240,5.8,9,17,NA,{ur:'l',such:1,durch:1}));
  if(w3===1)ziele(p,1,F.r,(x,y)=>{sog(p,x,y,80,8,3);EK.spaeter(p,16,()=>EK.welle(p,x,y,46,34,LO,{ur:'l',kb:0}))})},
 // Zweiter Druck = die Sonne platzt. Nur dann kommen die Zusaetze, beim Setzen faengt sie an zu brennen oder zu ziehen
 s(p,F,alt,e){const[w1,w2,w3]=e.w,t=NEU5.eigen(p,'a_sonne'),O={ur:'s1',kb:4},zuendet=!!t&&t.age>16&&!t.los,L=EK.frisch(alt,'a_sonne')[0];
  if(L){if(w1===1)EK.feld(p,L.x,L.y,46,160,7,SO,{ur:'s1'});if(w3===1)sog(p,L.x,L.y,150,60,2.4);return}if(!zuendet)return;const x=t.x,y=t.y;
  if(w1===0)for(let i=0;i<6;i++)EK.sichel(p,i*1.047,120,4.8,14,20,MO,{ur:'s1',ax:x,ay:y});
  if(w2===0)EK.kranz(p,x,y,4,44,(X,Y)=>fall(p,X,Y,32,22,ST,O),4);
  if(w2===1)EK.kranz(p,x,y,6,54,(X,Y)=>EK.saeule(p,X,Y,26,20,SW,O),2);
  if(w3===0)for(let i=0;i<7;i++)EK.spaeter(p,8+i*7,()=>{const m=EK.nah(p,x,y,150,7)[i%7],b=i*2.399;fall(p,m?m.x:x+cos(b)*50,m?m.y:y+sin(b)*40,34,24,NA,O)});
  if(w3===1)for(let i=0;i<3;i++)EK.spaeter(p,10+i*18,()=>EK.welle(p,x,y,66+i*22,24,LO,{ur:'s1',kb:i<2?0:6,st:12}))},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},im=(t,f)=>EK.spaeter(p,t,()=>f(p.x,p.y));alt();
  if(w1===0)for(let i=0;i<3;i++)im(26+i*36,()=>ziele(p,2,230,(x,y)=>EK.saeule(p,x,y,34,28,MO,O),6));
  if(w1===1)im(20,(x,y)=>EK.kranz(p,x,y,6,58,(X,Y)=>EK.feld(p,X,Y,26,180,9,SO,{ur:'u'})));
  if(w2===0)for(let i=0;i<8;i++)im(24+i*20,()=>ziele(p,1,240,(x,y)=>fall(p,x+(i%3-1)*14,y,30,22,ST,O)));
  if(w2===1)for(let i=0;i<3;i++)im(40+i*44,()=>{for(let j=0;j<5;j++)flug(p,p.aim+j*1.257+i*.4,210,4.6,13,17,SW,{ur:'u',durch:1})});
  if(w3===0)im(150,(x,y)=>{const[X,Y]=mitte(p,x,y,220)||[x,y];fall(p,X,Y,100,125,NA,{ur:'u',kb:8,st:44})});
  if(w3===1)im(110,(x,y)=>{const[X,Y]=mitte(p,x,y,220)||[x,y];sog(p,X,Y,210,45,3.6);EK.feld(p,X,Y,70,100,16,LO,{ur:'u'});EK.spaeter(p,96,()=>{EK.welle(p,X,Y,130,86,LO,{ur:'u',kb:9,st:40});ev({k:'shake',v:9})})})}}})());
