// Fallen Thrones - ENTWICKLUNGEN SERAPHINE (7): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(7,...)
// =====================================================================================
// 1A LICHTREGEN  1B HEILIGES FEUER  |  2A ENGELSCHOR  2B ERZENGEL  |  3A SERAPHIM  3B GOETTLICHER ZORN. Bild: evo3d_seraphine.js, Baukasten EK: survival_evo.js
// Schaden der Zugaben auf ein Ziel (Prozent wie in AH.W): rund +20% nach Stufe 1, +40% nach Stufe 2, +70% nach Stufe 3. Grundlage: Angriff 66, Siegel 90, fuenf Lichter zu 42
// Das Siegel trug bisher den Weg der alten Entwicklung (q.e: zweiter Blitz oder Brennen). Das ersetzen hier die eigenen Wirkungen
// =====================================================================================
EVOS.neu(7,(()=>{
 const BL='#7fd4ff',FE='#ff7a1e',GO='#ffd76a',ST='#8fd0ff',LI='#fff0b4',ZO='#ffb02a',YS=1.25,S2=[-1,1],TAU=Math.PI*2,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 // n Ziele um eine Stelle: erst Monster, dann Punkte im Kreis
 const ziele=(p,x,y,R,n)=>{const L=EK.nah(p,x,y,R,n),l=L.length,A=[];for(let i=0;i<n;i++){const m=L[i],w=i*2.399+.4,r=R*.7*Math.sqrt((i-l+1)/n);A.push(m?[m.x,m.y]:[x+cos(w)*r,y+sin(w)*r/YS])}return A};
 const heile=(p,x,y,R,h)=>{for(const f of Wv.P)if(f&&!f.down&&!f.gone&&(f===p||arFriend(p,f))&&dist({x,y},f)<R&&f.hp<f.maxhp){f.hp=Math.min(f.maxhp,f.hp+f.maxhp*h);ev({k:'heal',x:r1(f.x),y:r1(f.y-30),c:'#7dff9a'})}};
 return{
 st:[[{n:'LICHTREGEN',d:'Ein Bogen aus Licht, der Himmel schiesst mit',c:'#8fe0ff',sk:{a:'Mehr Federn, jede zweite Salve regnet Licht',s:'Lichtpfeile regnen auf das Siegel',u:'Zwei Lichter mehr fallen vom Himmel'},fx:{hp:1.12,dmg:1.14}},
   {n:'HEILIGES FEUER',d:'Ihre Schwingen und ihre Lanze brennen',c:'#ff8a3a',sk:{a:'Deine Federn setzen den Boden in Brand',s:'Das Siegel brennt lange weiter',u:'Die Einschlaege lassen Feuer zurueck'}}],
  [{n:'ENGELSCHOR',d:'Zwei Masken singen und kaempfen mit dir',c:'#ffe08a',sk:{a:'Zwei Engelsmasken schiessen Toene mit',s:'Drei Siegel liegen in einer Reihe',u:'Drei Lichtwellen, die dein Team heilen'},fx:{hp:1.4,dmg:1.3}},
   {n:'ERZENGEL',d:'Schwerter in den Schwingen, ein Lichtschwert',c:'#7ecbff',sk:{a:'Eine Sichel aus Licht schneidet durch alle',s:'Ein Schwert stoesst ins Siegel und bebt',u:'Schwerter fallen mit den Lichtern'},fx:{hp:1.45,dmg:1.35,armor:.06}}],
  [{n:'SERAPHIM',d:'Sechs Schwingen, zwei Ringe, ein Goldkranz',c:'#fff0b0',sk:{a:'Drei goldene Federn suchen ihre Ziele selbst',s:'Fuenf Saeulen, dann die grosse Lichtsaeule',u:'HIMMELSTOR: Lichtsaeulen und das Urteil'},fx:{hp:1.65,dmg:1.75}},
   {n:'GOETTLICHER ZORN',d:'Sonnenkranz, Flammenschwert, Glut im Panzer',c:'#ffb02a',sk:{a:'Zwei Feuersicheln, dazu stuerzt ein Komet',s:'Eine Sonne faellt auf das Siegel',u:'ZORN: sechs Sonnen stuerzen, dann der Blitz'},fx:{hp:1.75,dmg:1.75,armor:.08}}]],

 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w;alt();
  // Hoechstens rund 6 Geschosse je Salve: Regen, Masken und die Zugabe der Stufe 3 wechseln sich ab. pk: 1 Regen, 2 Masken, 3 blaue Pfeile, 0 Zugabe der Stufe 3
  const s=e.s,dr=s===3,pk=dr?w1===0&&n%4===0?1:w2===0&&n%4===2?2:0:w1===0&&n%2===0?1:w2===0?2:w1===0?3:0;
  if(pk===3)for(const v of[-2,2])EK.flug(p,'eserpfeil',a+v*F.sp,F.r,F.v,F.b,9,BL,{ur:'l'});
  if(pk===1){const m=EK.nah(p,p.x,p.y,F.r,1)[0],[x,y]=m?[m.x,m.y]:vorn(p,F.r*.6);EK.kranz(p,x,y,w2===1?2:3,13,(X,Y,i)=>EK.spaeter(p,4+i*4,()=>EK.leg(p,'eserregen',X,Y,22,s<2?7:w2===1?8:10,BL,{ur:'l'})))}
  if(pk===2)for(const v of S2)EK.spaeter(p,v>0?8:3,()=>{const w=a+v*1.5,[x,y]=[p.x+cos(w)*19,p.y+sin(w)*19/YS];EK.flug(p,'eserton',a+v*.2,F.r*1.05,4.2,8,s<3?w1===0?14:11:16,GO,{ur:'l',such:1,ax:x,ay:y})});
  if(w2===1&&!(w3===1&&n%3===0))EK.flug(p,'esersichel',a,F.r*.95,4.6,17,15,ST,{ur:'l',durch:1});
  if(w3===0&&!pk)for(let i=0,k=w2===1?2:3;i<k;i++)EK.spaeter(p,2+i*3,()=>EK.flug(p,'eserfeder',a+(i-(k-1)/2)*.6,F.r*1.25,4.6,9,30/k,LI,{ur:'l',such:1}));
  if(w3===1&&!pk){for(const s of S2)EK.spaeter(p,s>0?5:0,()=>EK.flug(p,'eserflamme',p.aim+s*.09,F.r*1.05,4.8,20,8,ZO,{ur:'l',durch:1}));
   if(n%3===0){const m=EK.nah(p,p.x,p.y,F.r*1.1,1)[0],[x,y]=m?[m.x,m.y]:vorn(p,F.r*.65);EK.leg(p,'esersonne',x,y,38,24,ZO,{ur:'l',kb:3})}}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_siegel')[0];if(!q)return;q.e=-1;q.col=0;const x=q.x,y=q.y,r=q.r,a=p.aim;
  if(w1===0)for(let i=0,k=e.s<3?6:3;i<k;i++)EK.spaeter(p,14+i*5,()=>{const w=i*2.399,R=r*.55*Math.sqrt(i/k);EK.leg(p,'eserregen',x+cos(w)*R,y+sin(w)*R/YS,24,30/k,BL)});
  if(w1===1)EK.spaeter(p,24,()=>EK.leg(p,'eserglut',x,y,r*.95,3,FE,{}));
  if(w2===0)for(const s of[-1,1])EK.spaeter(p,s<0?6:12,()=>EK.leg(p,'eserkreis',x+cos(a)*s*r*1.25,y+sin(a)*s*r*1.25/YS,r*.72,18,GO));
  if(w2===1)EK.spaeter(p,16,()=>EK.leg(p,'eserschwert',x,y,r*1.25,19,ST,{kb:4,st:12}));
  if(w3===0){EK.spaeter(p,20,()=>EK.kranz(p,x,y,5,r*.85,(X,Y)=>EK.leg(p,'esersaeule',X,Y,24,8,LI),3));EK.spaeter(p,46,()=>EK.leg(p,'esersaeule',x,y,r*1.1,20,LI,{kb:3,st:14}))}
  if(w3===1)EK.spaeter(p,14,()=>EK.leg(p,'esersonne',x,y,r*1.15,28,ZO,{kb:4,st:12}))},

 u(p,alt,e){const[w1,w2,w3]=e.w,Q=EK.frisch(alt,'u_licht'),z=AA.punkt(p),x=z.x,y=z.y,R=AH.W[7].u.k;
  if(w1===0)ziele(p,x,y,R+9,2).forEach(([X,Y],i)=>EK.spaeter(p,12+i*14,()=>EK.leg(p,'eserlicht',X,Y,30,26,BL,{ur:'u',frz:40})));
  if(w1===1)Q.forEach((q,i)=>{if(e.s<3||i%2===0)EK.spaeter(p,27+Math.max(0,-q.age),()=>EK.leg(p,'eserglut',q.x,q.y,26,e.s<3?3:5,FE,{ur:'u'}))});
  if(w2===0)for(let i=0;i<3;i++)EK.spaeter(p,18+i*20,()=>{EK.leg(p,'eserchor',x,y,R*(.95+i*.2),14,GO,{ur:'u',kb:2});heile(p,p.x,p.y,220,.04)});
  if(w2===1)ziele(p,x,y,R+9,e.s<3?4:3).forEach(([X,Y],i)=>EK.spaeter(p,14+i*7,()=>EK.leg(p,'eserschwert',X,Y,34,e.s<3?16:21,ST,{ur:'u',kb:3})));
  if(w3===0){EK.spaeter(p,34,()=>EK.leg(p,'esertor',x,y,R*1.15,0,LI,{ur:'u'}));
   ziele(p,x,y,R*1.2,7).forEach(([X,Y],i)=>EK.spaeter(p,56+i*5,()=>EK.leg(p,'esersaeule',X,Y,28,9,LI,{ur:'u'})));
   EK.spaeter(p,98,()=>EK.leg(p,'esersaeule',x,y,R*1.25,44,LI,{ur:'u',kb:4,st:24}))}
  if(w3===1){ziele(p,x,y,R*1.25,6).forEach(([X,Y],i)=>EK.spaeter(p,22+i*10,()=>EK.leg(p,'esersonne',X,Y,38,12,ZO,{ur:'u',kb:3})));
   EK.spaeter(p,66,()=>EK.leg(p,'eserglut',x,y,R,2,FE,{ur:'u'}));EK.spaeter(p,96,()=>EK.leg(p,'eserzorn',x,y,R*1.4,42,ZO,{ur:'u',kb:5,st:30}))}},

 // Weg 1B: die erste Feder jeder zweiten Salve, die trifft, laesst Feuer am Boden
 treffer(p,m,d,o,e,q){if(e.w[0]!==1||!q||q.t!=='a_feder'||p.evG===p.evA||p.evA%2)return;p.evG=p.evA;EK.leg(p,'eserglut',m.x,m.y,24,5,FE,{ur:'l'})}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE. Zahl = Bild des Einschlags
{const{UPD,BILD}=AA,laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 const schlag=(t,T,ende,s,v)=>{UPD['a_'+t]=(q,o,k)=>{if(k===T){AA.alle(q,q.r,m=>{if(q.d>0)EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))});laut(q,s,typeof v==='function'?v(q):v)}if(k>ende)q.dead=true};BILD['a_'+t]=BILD.a_esaeule};
 const wie=(t,u,b)=>{UPD['a_'+t]=(q,o,k)=>UPD[u](q,o,k);BILD['a_'+t]=BILD[b||u]};
 wie('eserpfeil','a_ekugel');wie('eserton','a_ekugel');wie('eserfeder','a_ekugel');wie('esersichel','a_esichel');wie('eserflamme','a_esichel');
 schlag('eserregen',12,26,'magic',0);schlag('eserlicht',26,46,'magic',3);schlag('eserkreis',22,50,'magic',1);schlag('eserschwert',18,54,'heavy',3);schlag('esersaeule',18,44,'magic',q=>q.r>60?9:1);
 schlag('esersonne',26,56,'heavy',q=>q.r>50?6:3);schlag('esertor',12,106,'magic',4);schlag('eserzorn',20,56,'ult',11);
 // Feuerfeld: 100 Bilder, alle 20 Bilder ein Treffer. Chorwelle: trifft jeden einmal, wenn die Front ihn erreicht
 UPD.a_eserglut=(q,o,k)=>{q.n=100;UPD.a_efeld(q,o,k)};BILD.a_eserglut=BILD.a_efeld;
 UPD.a_eserchor=(q,o,k)=>UPD.a_ewelle(q,o,k);BILD.a_eserchor=BILD.a_ewelle}
