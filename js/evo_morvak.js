// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: MORVAK, Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_morvak.js
// =====================================================================================
// 1A STURMBRECHER  1B BOLLWERK  |  2A ORDENSANSTURM  2B UNZERBRECHLICH  |  3A HIMMELSRICHTER  3B ORDENSTITAN
// Muster fuer alle Helden: jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]).
// Schaden der Zugaben (Prozent wie in AH.W): zusammen rund +20% nach Stufe 1, +40% nach Stufe 2, +70% nach Stufe 3 auf ein Ziel, dazu der Grundschaden aus SEVO.FX.
// =====================================================================================
EVOS.neu(0,(()=>{
 const GO='#ffb52e',BL='#6fb4e8',WE='#ffe9a0',RO='#e8304a',HI='#fff0b0',TI='#4fa8ff',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 return{
 st:[[{n:'STURMBRECHER',d:'Jeder Hieb schickt eine Klinge aus Licht los',c:GO,sk:{a:'Jeder zweite Hieb wirft eine Klinge nach vorn',s:'Der Ansturm bebt und endet in einer Welle',u:'Vier kleine Schwerter schlagen mit ein'}},
   {n:'BOLLWERK',d:'Eine Mauer aus Stahl, die zurueckschlaegt',c:BL,sk:{a:'Der Schild stoesst hinterher und schuetzt dich',s:'Stahlplatten brechen aus dem Weg hervor',u:'Betaeubt alle und gibt dem Team Schilde'},fx:{hp:1.25,dmg:1.06}}],
  [{n:'ORDENSANSTURM',d:'Heilige Schwingen, Licht auf jedem Schritt',c:WE,sk:{a:'Zwei Lichtklingen kreuzen sich vor dir',s:'Lichtsaeulen brennen auf deinem Weg',u:'Ein zweites Schwert faellt gleich hinterher'}},
   {n:'UNZERBRECHLICH',d:'Stacheln und Zorn, wer dich trifft blutet',c:RO,sk:{a:'Jeder dritte Hieb laesst Dornen wachsen',s:'Beim Aufprall platzt ein Kranz aus Dornen',u:'Zwei Ringe aus Dornen brechen hervor'},fx:{hp:1.5,dmg:1.25,armor:.08}}],
  [{n:'HIMMELSRICHTER',d:'Sechs Schwingen, ein Kreis aus Schwertern',c:HI,sk:{a:'Drei Himmelsschwerter jagen deine Gegner',s:'Du stuermst zweimal, Licht regnet nieder',u:'Das Juengste Gericht: zwoelf Schwerter'}},
   {n:'ORDENSTITAN',d:'Ein Berg aus Stahl, die Erde gehorcht dir',c:TI,sk:{a:'Jeder Hieb spaltet die Erde bis zum Rand',s:'Nichts haelt dich auf, Kristalle ragen auf',u:'Drei Titanenbeben, dann stuerzt der Himmel'},fx:{hp:1.95,dmg:1.6,armor:.12}}]],

 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w;
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.28:1.12)}):F);
  if(w1===0&&n%2===0)EK.sichel(p,a,150,5.2,17,32,GO,{ur:'l'});
  if(w1===1){const[x,y]=vorn(p,26);EK.welle(p,x,y,34,17,BL,{ur:'l',kb:4});p.shield=Math.max(p.shield|0,40)}
  if(w2===0)for(const s of[-1,1])EK.sichel(p,a+s*.3,130,4.8,13,15,WE,{ur:'l'});
  if(w2===1&&n%3===0)EK.reihe(p,a,3,30,(x,y,i)=>EK.zacken(p,x,y,20+i*4,46,RO,{ur:'l',kb:3}),4);
  if(w3===0){const L=EK.nah(p,p.x,p.y,190,3);for(let i=0;i<3;i++){const m=L[i%Math.max(1,L.length)],b=m?Math.atan2((m.y-p.y)*YS,m.x-p.x):a+(i-1)*.35;EK.flug(p,'emschwert',b+(L.length<2?(i-1)*.2:0),200,6.4,12,24,HI,{ur:'l',such:1,durch:1})}}
  if(w3===1)EK.reihe(p,a,4,34,(x,y,i)=>EK.welle(p,x,y,30+i*7,24,TI,{ur:'l',kb:5}),3)},

 s(p,F,alt,e){const[w1,w2,w3]=e.w;let k=0;alt();
  const los=zweit=>EK.sturm(p,{
   schritt(){if(++k%6)return;if(w1===0&&k%12===0)EK.welle(p,p.x,p.y,34,12,GO);if(w1===1){for(const s of[-1,1]){const[x,y]=vorn(p,18,s*1.57);EK.zacken(p,x,y,15,12,BL,{kb:3})}}
    if(w2===0&&k%12===0)EK.saeule(p,p.x,p.y,27,26,WE);if(w3===1){const[x,y]=vorn(p,14);EK.zacken(p,x,y,30,26,TI,{kb:4,st:20})}},
   ende(){if(w1===0)EK.welle(p,p.x,p.y,62,24,GO,{kb:6});if(w1===1)p.shield=Math.max(p.shield|0,170);
    if(w2===1)EK.kranz(p,p.x,p.y,7,42,(x,y)=>EK.zacken(p,x,y,22,38,RO,{kb:4}));
    if(w3===0){const x=p.x,y=p.y;EK.kranz(p,x,y,6,52,(X,Y)=>EK.saeule(p,X,Y,30,34,HI),3);if(!zweit&&!p.down){p.aim+=0;AA.sturm(p,F.r*.8,F.v*1.15,{w:F.b,d:F.d*.6,o1:{kb:7},schild:1});los(true)}}
    if(w3===1)EK.welle(p,p.x,p.y,105,48,TI,{kb:8,st:30})}});
  los(false)},

 u(p,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'u_schwert')[0],x=q?q.x:p.x,y=q?q.y:p.y;
  if(w1===0)EK.kranz(p,x,y,4,58,(X,Y)=>EK.spaeter(p,26,()=>EK.flugschwert(p,X,Y,26,42,GO)),4);
  if(w1===1)EK.spaeter(p,43,()=>{EK.welle(p,x,y,88,24,BL,{ur:'u',st:50,kb:2});for(const f of Wv.P)if(f&&!f.down&&!f.gone&&dist(p,f)<220)f.shield=Math.max(f.shield|0,240)});
  if(w2===0){const a=p.aim;EK.spaeter(p,34,()=>EK.flugschwert(p,x+cos(a)*46,y+sin(a)*46/YS,46,62,WE))}
  if(w2===1)for(const[r,n,t]of[[40,7,44],[78,12,54]])EK.spaeter(p,t,()=>EK.kranz(p,x,y,n,r,(X,Y)=>EK.zacken(p,X,Y,22,38,RO,{ur:'u',kb:3})));
  if(w3===0){EK.spaeter(p,46,()=>EK.kranz(p,x,y,5,46,(X,Y)=>EK.flugschwert(p,X,Y,34,58,HI),3));EK.spaeter(p,68,()=>EK.kranz(p,x,y,7,96,(X,Y)=>EK.flugschwert(p,X,Y,34,58,HI),3,.3));EK.spaeter(p,104,()=>{EK.saeule(p,x,y,96,60,HI,{ur:'u'});ev({k:'shake',v:9})})}
  if(w3===1){for(let i=0;i<3;i++)EK.spaeter(p,44+i*18,()=>{EK.welle(p,x,y,80+i*36,40,TI,{ur:'u',kb:5,st:24});ev({k:'shake',v:8})});EK.spaeter(p,84,()=>{const L=EK.nah(p,x,y,170,6);for(let i=0;i<6;i++){const m=L[i],a=i*1.05;EK.spaeter(p,i*5,()=>EK.komet(p,m?m.x:x+cos(a)*70,m?m.y:y+sin(a)*56,38,46,TI,{ur:'u'}))}})}},

 // Stufe 2B: wer dich trifft, laeuft in Dornen. Stufe 3B: alle vier Sekunden eine Druckwelle, solange Monster nah sind
 schritt(p,e){if(e.w[1]===1){if(p.evH>p.hp&&EK.takt(p,'dorn',1)){const L=EK.nah(p,p.x,p.y,52,1);if(L.length&&!(p.evD>Wv.frame)){p.evD=Wv.frame+45;EK.zacken(p,p.x,p.y,46,30,RO,{kb:4})}}p.evH=p.hp}
  if(e.w[2]===1&&EK.takt(p,'titan',240)){if(EK.nah(p,p.x,p.y,120,1).length)EK.welle(p,p.x,p.y,110,40,TI,{kb:6,st:18});else p.evt.titan=20}}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE: jagendes Himmelsschwert und Schwert, das vom Himmel faellt (22 Bilder, dann Einschlag)
{const{UPD,BILD}=AA;UPD.a_emschwert=(q,o,k)=>UPD.a_ekugel(q,o,k);BILD.a_emschwert=BILD.a_ekugel;
 UPD.a_emfall=(q,o,k)=>{if(k===22){AA.alle(q,q.r,m=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo)));ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});ev({k:'shake',v:3})}if(k>50)q.dead=true};BILD.a_emfall=BILD.a_ekomet;
 EK.flugschwert=(p,x,y,r,d,c,o)=>EK.leg(p,'emfall',x,y,r,d,c,Object.assign({ur:'u',kb:3},o))}
