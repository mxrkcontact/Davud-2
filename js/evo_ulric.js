// Fallen Thrones - ENTWICKLUNGEN ULRIC (4): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(4,...)
// =====================================================================================
// 1A DREIZACK  1B PERMAFROST  |  2A SPEERHAGEL  2B EISSTURM  |  3A WINTERKOENIG  3B BLIZZARD. Baukasten EK: survival_evo.js, Bild: evo3d_ulric.js
// Eigene Geschosse (Regeln unten): a_eulspeer Wurfspeer, a_eulsplit Eissplitter, a_eulfall Speer vom Himmel, a_eulsaul Eissaeule, die am Ende zersplittert,
// a_eulfeld Eisboden, a_eulwirb Schneewirbel, a_eulkopf Drachenkopf aus Schnee, a_eulriese Rieseneisspeer, a_eulstrm Blizzard. Die drei Woelfe der Ultimate kommen immer (alt)
// Schaden d in Prozent wie in AH.W (Angriff 62, Spezial 90, Ultimate 3 Woelfe zu 42). Zusaetze auf EIN Ziel: rund +20 / +40 / +70 % je Stufe
// =====================================================================================
EVOS.neu(4,(()=>{
 const ME='#58e0d4',PF='#8fd4ff',SH='#6fb2ff',ES='#d4f0ff',WK='#7fe2ff',BZ='#58b4ff',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 const kalt=n=>m=>{if(EK.lebt(m)&&!m.boss)m.frz=Math.max(m.frz|0,n)};
 // Mitte des Geschehens: das naechste Monster vor dem Helden, sonst ein Punkt in Blickrichtung
 const mitte=(p,r)=>{const[x,y]=vorn(p,r),m=EK.nah(p,x,y,120,1)[0];return m?[m.x,m.y]:[x,y]};
 const fall=(p,x,y,r,d,c,o)=>EK.leg(p,'eulfall',x,y,r,d,c,o),saeule=(p,x,y,r,d,c,o)=>EK.leg(p,'eulsaul',x,y,r,d,c,o);
 // Faecher aus Splittern: gemeinsame Trefferliste, jedes Monster spuert ihn nur einmal
 const faecher=(p,a,n,sp,w,v,b,d,c,o,hs=[])=>{for(let i=0;i<n;i++)EK.flug(p,'eulsplit',a+(i-(n-1)/2)*sp,w,v,b,d,c,Object.assign({durch:1},o)).hs=hs};
 return{
 st:[[{n:'DREIZACK',d:'Jaeger der Tiefe, er wirft immer zu dritt',c:ME,sk:{a:'Zwei Eisspeere fliegen neben deinem her',s:'Drei Frostspeere im Faecher',u:'Zwei Reihen Speere neben den drei Woelfen'}},
   {n:'PERMAFROST',d:'Ein Koenig im ewigen Eis, zaeh und kalt',c:PF,sk:{a:'Jeder dritte Speer laesst ein Eisfeld zurueck',s:'Friert laenger ein und trifft im Umkreis',u:'Der Boden vor dir gefriert'},fx:{hp:1.22,dmg:1.06}}],
  [{n:'SPEERHAGEL',d:'Sieben Speere im Ruecken, keiner bleibt dort',c:SH,sk:{a:'Zwei Speere fallen dazu vom Himmel',s:'Eine Reihe Speere folgt dem Frost',u:'Speere hageln auf deine Gegner'}},
   {n:'EISSTURM',d:'Ein Greis aus Schnee, der Sturm gehorcht ihm',c:ES,sk:{a:'Beim Einschlag spritzen Eissplitter weiter',s:'Ein Schneewirbel zieht weiter nach vorn',u:'Ein Sturm um dich bremst alle Gegner'},fx:{hp:1.42,dmg:1.26,armor:.04}}],
  [{n:'WINTERKOENIG',d:'Koenig aus Gletschereis mit schwebendem Thron',c:WK,sk:{a:'Dein Speer durchbohrt, Eissaeulen wachsen',s:'Eine Eislinie bis zum Rand, die zerspringt',u:'EISZEIT: Eissaeulen, dann der Riesenspeer'}},
   {n:'BLIZZARD',d:'Ein Eisdrache auf zwei Beinen',c:BZ,sk:{a:'Eisatem: ein Faecher aus Splittern',s:'Ein Drachenkopf aus Schnee friert alles ein',u:'BLIZZARD: Hagel, Frost und ein letzter Knall'},fx:{hp:1.8,dmg:1.62,armor:.08}}]],

 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,q=EK.frisch(()=>alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.2:1.08)}):F),'a_speer')[0];
  if(q){q.evN=n;if(w3===0){q.durch=1;q.evK=0}}
  if(w1===0)for(const s of[-1,1])EK.flug(p,'eulspeer',a+s*.15,F.r*.95,F.v,6,11,ME,{ur:'l'});
  if(w2===0){const[x,y]=vorn(p,120),L=EK.nah(p,x,y,110,2);for(let i=0;i<(e.s===3?1:2);i++){const m=L[i%Math.max(1,L.length)],[X,Y]=m?[m.x,m.y]:vorn(p,90+i*50);EK.spaeter(p,8+i*6,()=>fall(p,X+(L.length<2?i*10:0),Y,22,e.s===3?12:9,SH,{ur:'l'}))}}
  if(w3===1)EK.spaeter(p,2,()=>faecher(p,a,w1===0||w2===1?3:4,w1===0||w2===1?.26:.2,150,5.6,11,24,BZ,{ur:'l',kb:2.4,nach:m=>EK.brems(m,50)}))},

 // Einschlag des Speers (a_speer) und des Frosts (a_frost)
 treffer(p,m,d,o,e,q){if(!q)return;const[w1,w2,w3]=e.w,v=Math.atan2((q.vy||0)*YS,q.vx||0);
  if(q.t==='a_speer'){
   if(w1===1&&q.evN%3===0&&!q.evF){q.evF=1;const f=EK.leg(p,'eulfeld',m.x,m.y,40,5,PF,{ur:'l'});f.n=130}
   if(w2===1&&!q.evS){q.evS=1;const hs=[m];const z=e.s===3?2:4;for(let i=0;i<z;i++)EK.flug(p,'eulsplit',v+(i-(z-1)/2)*.5,70,4.6,8,e.s===3?24:14,ES,{ur:'l',ax:m.x,ay:m.y,durch:1}).hs=hs;if(e.s<3)EK.welle(p,m.x,m.y,24,9,ES,{ur:'l',kb:0})}
   if(w3===0&&q.evK<2){q.evK++;const x=m.x+cos(v)*12,y=m.y+sin(v)*12/YS;EK.spaeter(p,3,()=>saeule(p,x,y,21,14,WK,{ur:'l',kb:0,frz:40}))}}
  if(q.t==='a_frost'&&w1===1&&!(q.evF&&q.evF.includes(m))){(q.evF||(q.evF=[])).push(m);EK.welle(p,m.x,m.y,46,17,PF,{frz:120,kb:0,nach:kalt(100)});kalt(100)(m)}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,a=p.aim;
  const L=EK.frisch(()=>alt(w1===0?Object.assign({},F,{n:3,sp:.2}):F),'a_frost');for(const q of L)q.hs=L[0].hs;   // der Faecher trifft jeden nur einmal
  if(w2===0)EK.reihe(p,a,e.s===3?3:5,e.s===3?60:38,(x,y,i)=>fall(p,x,y,23,e.s===3?16:13,SH,{frz:40}),4);
  if(w2===1){const[x,y]=vorn(p,34),f=EK.leg(p,'eulwirb',x,y,34,7,ES,{kb:0});f.vx=cos(a)*1.5;f.vy=sin(a)*1.5/YS;f.n=130}
  if(w3===0)EK.reihe(p,a,w2===0?5:6,w2===0?50:42,(x,y,i)=>saeule(p,x+(i%2?5:-5)*sin(a),y+(i%2?-5:5)*cos(a),28,15,WK,{frz:120,kb:0,nach:kalt(70)}),2);
  if(w3===1)EK.spaeter(p,5,()=>EK.flug(p,'eulkopf',a,265,4.1,27,26,BZ,{durch:1,frz:130,kb:3,nach:kalt(90),knall:{r:66,d:16,o:{frz:110,kb:5}}}))},

 u(p,alt,e){const[w1,w2,w3]=e.w,a=p.aim,U={ur:'u'};alt();
  if(w1===0)for(const s of[-.22,.22])EK.reihe(p,a+s,e.s===1?4:2,e.s===1?46:70,(x,y)=>fall(p,x,y,25,e.s===1?14:12,ME,U),6);
  if(w1===1){const[x,y]=mitte(p,88),f=EK.leg(p,'eulfeld',x,y,86,e.s===3?2:3,PF,U);f.n=170}
  if(w2===0){const[x,y]=mitte(p,110),n=e.s===3?4:6;EK.spaeter(p,14,()=>EK.kranz(p,x,y,n,50,(X,Y,i)=>fall(p,i%3?X:x+(i?14:-14),i%3?Y:y,26,n===4?14:13,SH,U),5))}
  if(w2===1){const f=EK.leg(p,'eulwirb',p.x,p.y,92,e.s===3?2:3,ES,U);f.n=150;for(const m of EK.nah(p,p.x,p.y,300,40))EK.brems(m,150)}
  if(w3===0){const[x,y]=mitte(p,96),n=6;EK.spaeter(p,w2===0?40:20,()=>EK.kranz(p,x,y,n,72,(X,Y)=>saeule(p,X,Y,32,22,WK,{ur:'u',frz:80,kb:0}),2,.3));
   EK.spaeter(p,54,()=>EK.leg(p,'eulriese',x,y,112,44,WK,{ur:'u',frz:90,kb:6}))}
  if(w3===1){const[x,y]=mitte(p,100);EK.spaeter(p,12,()=>{const f=EK.leg(p,'eulstrm',x,y,108,2,BZ,U);f.n=170});
   for(let i=0;i<9;i++)EK.spaeter(p,40+i*14,()=>{const L=EK.nah(p,x,y,112,8),m=L.length&&i%3===0?L[i/3%L.length]:null,w=i*2.4,R=30+(i*37)%66;fall(p,m?m.x:x+cos(w)*R,m?m.y:y+sin(w)*R/YS,25,8,BZ,{ur:'u',frz:36})});
   EK.spaeter(p,184,()=>{EK.welle(p,x,y,128,26,BZ,{ur:'u',frz:120,kb:8});EK.kranz(p,x,y,6,62,(X,Y)=>saeule(p,X,Y,28,14,BZ,{ur:'u',kb:3}));ev({k:'shake',v:9})})}}}})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD,BILD,alle}=AA,zug=(q,x)=>Object.assign({sx:q.x,sy:q.y},q.eo,x),hau=(q,o,r,d,x)=>alle(q,r,m=>{const n=EK.tr(o,m,d,zug(q,x));if(n&&q.nach)q.nach(m,n)}),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 for(const t of['eulspeer','eulsplit','eulkopf']){UPD['a_'+t]=(q,o,k)=>UPD.a_ekugel(q,o,k);BILD['a_'+t]=BILD.a_ekugel}
 // Speer vom Himmel: Einschlag bei Bild 15, bleibt kurz stecken
 UPD.a_eulfall=(q,o,k)=>{if(k===15){hau(q,o,q.r,q.d);laut(q,'heavy',1)}if(k>34)q.dead=true};
 // Eissaeule: waechst (Bild 5), steht, zersplittert (Bild 52, kleine im Angriff Bild 30) mit halbem Schaden
 UPD.a_eulsaul=(q,o,k)=>{const N=q.r<22?30:52;if(k===5){hau(q,o,q.r,q.d);laut(q,'heavy',1)}if(k===N){hau(q,o,q.r*1.25,q.d*.45,{frz:0,kb:2});laut(q,'freeze',0)}if(k>N+2)q.dead=true};
 UPD.a_eulriese=(q,o,k)=>{if(k===30){hau(q,o,q.r,q.d);laut(q,'heavy',12)}if(k>96)q.dead=true};
 // Eisboden, Schneewirbel, Blizzard: alle 20 Bilder Schaden, dabei gebremst. q.n Dauer
 const zone=(q,o,k,f)=>{if(k%20===4)alle(q,q.r,m=>{EK.tr(o,m,q.d,zug(q,{st:0,kb:0,dt:true}));EK.brems(m,f)});if(k>q.n)q.dead=true};
 UPD.a_eulfeld=(q,o,k)=>zone(q,o,k,40);UPD.a_eulstrm=(q,o,k)=>{if(k%40===1)laut(q,'storm',2);zone(q,o,k,50)};
 UPD.a_eulwirb=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;zone(q,o,k,45)};
 for(const t of['eulfall','eulsaul','eulriese','eulfeld','eulstrm','eulwirb'])BILD['a_'+t]=BILD.a_efeld}
