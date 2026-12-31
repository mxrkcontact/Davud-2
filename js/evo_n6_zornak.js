// Fallen Thrones - ENTWICKLUNGEN ZORNAK (22, legendaer), Regeln. Werkzeug: evo_n6.js. Bild: evo3d_n6_zornak.js. Aus mit ?helden6=0
// 1A FEUERHERZ  1B PANZERDRACHE  |  2A STURMSCHWINGE  2B DORNENDRACHE  |  3A WELTENBRAND  3B DRACHENKAISER.  Weg A: Feuer und Flug. Weg B: Panzer, Dornen, seine Ahnen kaempfen mit
if(E6)EVOS.neu(22,(()=>{const{YS,cos,sin,vorn,fall,flug,ziele,mitte,schild,zurueck,puls}=E6,FE='#ff7a24',PA='#b8c0d0',ST='#ffc23a',DO='#d8304a',WB='#ff3a12',KA='#ffe08a';
 return{
 st:[[{n:'FEUERHERZ',d:'In seiner Brust brennt offenes Feuer',c:FE,sk:{a:'Klauen brennen, der Atem laesst Feuer liegen',s:'Die Landung wirft Flammen hoch',u:'Neben dem Schatten schlagen Flammen hoch'}},
   {n:'PANZERDRACHE',d:'Noch mehr Platten, noch mehr Gold',c:PA,sk:{a:'Der Schwanz stoesst alle weg und schuetzt',s:'Die Landung gibt dir ein Schild',u:'Dein Team bekommt Schilde'},fx:{hp:1.25,dmg:1.08}}],
  [{n:'STURMSCHWINGE',d:'Goldene Schwingen, jeder Schlag ein Sturm',c:ST,sk:{a:'Jeder zweite Hieb wirft zwei Windklingen',s:'Beim Landen fegen Klingen rundum',u:'Klingen aus Sturm begleiten den Flug'}},
   {n:'DORNENDRACHE',d:'Aus jeder Schuppe waechst ein Dorn',c:DO,sk:{a:'Der Schwanz laesst Dornen wachsen',s:'Beim Landen bricht ein Dornenkranz auf',u:'Dornen wachsen im Schatten des Drachen'},fx:{hp:1.5,dmg:1.28,armor:.08}}],
  [{n:'WELTENBRAND',d:'Er brennt am ganzen Leib und lacht',c:WB,sk:{a:'Feuer faellt vom Himmel, bei jedem Hieb',s:'Er schlaegt ein wie ein Komet',u:'Der ganze Himmel brennt und faellt'}},
   {n:'DRACHENKAISER',d:'Die Ahnen der Drachen folgen ihm',c:KA,sk:{a:'Ein Ahnendrache fliegt auf den Gegner',s:'Vier Ahnen stuerzen mit dir herab',u:'Die Ahnen fliegen mit dir'},fx:{hp:1.95,dmg:1.62,armor:.12}}]],
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,k=p.s6||1,a=p.aim,[w1,w2,w3]=e.w;alt(e.s>=2&&k<3?Object.assign({},F,{r:F.r*(e.s===3?1.28:1.12)}):F);
  if(w1===0){if(k===3)EK.reihe(p,a,3,40,(x,y)=>EK.feld(p,x,y,24,120,8,FE,{ur:'l'}),6);else{const[x,y]=vorn(p,34);EK.saeule(p,x,y,30,18,FE,{ur:'l'})}}
  if(w1===1&&k===2){EK.welle(p,p.x,p.y,78,34,PA,{ur:'l',kb:6});p.shield=Math.max(p.shield|0,90)}
  if(w2===0&&n%2===0)for(const s of[-.24,.24])EK.sichel(p,a+s,170,5.8,15,22,ST,{ur:'l'});
  if(w2===1&&k===2)EK.kranz(p,p.x,p.y,6,46,(x,y)=>EK.zacken(p,x,y,22,40,DO,{ur:'l',kb:3}));
  if(w3===0)ziele(p,2,180,(x,y)=>EK.komet(p,x,y,30,19,ST,{ur:'l'}),6);
  if(w3===1)flug(p,a,210,5,16,34,KA,{ur:'l',such:1,durch:1,kb:3})},
 // Die Zusaetze des Spezials kommen bei der Landung, siehe schritt
 s(p,F,alt,e){alt();p.evFl=1},
 u(p,alt,e){const[w1,w2,w3]=e.w,O={ur:'u',kb:3},q=EK.frisch(alt,'a_dflug')[0],a=p.aim,x=p.x,y=p.y,bahn=(n,ab,takt,quer,f)=>{for(let i=0;i<n;i++)EK.spaeter(p,24+i*takt,()=>{const r=20+i*ab,s=(i%2?1:-1)*quer;f(x+cos(a)*r-sin(a)*s,y+(sin(a)*r+cos(a)*s)/YS,i)})};
  if(w1===0)bahn(8,36,7,46,(X,Y)=>EK.saeule(p,X,Y,28,20,FE,O));
  if(w1===1)schild(p,230,220);
  if(w2===0)bahn(5,58,11,0,(X,Y)=>{for(const s of[-1,1])EK.sichel(p,a+s*1.4,120,5.4,15,20,ST,{ur:'u',ax:X,ay:Y})});
  if(w2===1)bahn(7,42,8,0,(X,Y)=>EK.zacken(p,X,Y,34,26,DO,O));
  if(w3===0)EK.spaeter(p,70,()=>{const V=[x+cos(a)*130,y+sin(a)*130/YS],[X,Y]=mitte(p,...V,190)||V;EK.kranz(p,X,Y,9,78,(U,V2)=>EK.komet(p,U,V2,38,28,ST,O),4);EK.spaeter(p,34,()=>EK.komet(p,X,Y,70,64,ST,{ur:'u',kb:7,st:30}));ev({k:'shake',v:8})});
  if(w3===1)for(let i=0;i<6;i++)EK.spaeter(p,30+i*7,()=>{const s=(i%2?1:-1)*(30+i*9);flug(p,a,330,6,18,44,KA,{ur:'u',durch:1,kb:3,ax:x-sin(a)*s,ay:y+cos(a)*s/YS})})},
 schritt(p,e){const[w1,w2,w3]=e.w;if(p.evFl&&p.luft)p.evFl=2;
  if(p.evFl===2&&!p.luft){p.evFl=0;const x=p.x,y=p.y,O={ur:'s1',kb:4};
   if(w1===0)EK.kranz(p,x,y,5,50,(X,Y)=>EK.saeule(p,X,Y,26,20,FE,O),2);
   if(w1===1){p.shield=Math.max(p.shield|0,190);EK.welle(p,x,y,80,20,PA,O)}
   if(w2===0)for(let i=0;i<8;i++)EK.sichel(p,i*.785,140,5.4,14,22,ST,{ur:'s1'});
   if(w2===1)EK.kranz(p,x,y,8,60,(X,Y)=>EK.zacken(p,X,Y,24,24,DO,O),1);
   if(w3===0){EK.welle(p,x,y,118,54,WB,{ur:'s1',kb:7,st:28});EK.feld(p,x,y,80,180,12,WB,{ur:'s1'});ev({k:'shake',v:8})}
   if(w3===1)for(let i=0;i<4;i++)EK.spaeter(p,i*5,()=>fall(p,x+cos(i*1.57+.8)*62,y+sin(i*1.57+.8)*50,42,34,KA,O))}
  if(w2===1)zurueck(p,45,()=>EK.zacken(p,p.x,p.y,52,32,DO,{kb:4}));
  if(w3===0)puls(p,'brand',150,110,()=>EK.kranz(p,p.x,p.y,5,56,(x,y)=>EK.saeule(p,x,y,22,18,WB,{kb:1})));
  if(w3===1)puls(p,'ahn',170,200,()=>flug(p,p.aim+2,210,5,15,30,KA,{such:1,durch:1}))}}})());
