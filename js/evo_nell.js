// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: NELL (14), Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_nell.js
// =====================================================================================
// 1A LANGE NACHT  1B SCHATTENHUNGER  |  2A MONDKIND  2B ALBTRAUM  |  3A MITTERNACHT  3B DER VERSCHLINGER
// Es bleiben ihre Attacken (Schattenhieb, Verschwinden, Riese), jede Stufe legt je Skill einen Zusatz drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// Laenger unsichtbar (1A) und Heilung im Dunkeln (1B) kommen schon aus AH.evo. Der Riese schlaegt bei Bild 15, 45, 75 ... bis 345.
// =====================================================================================
EVOS.neu(14,(()=>{
 const NB='#7f9aff',PU='#d01c44',SI='#8fb8ff',RO='#c23a40',VI='#7a62ff',OR='#e8303a',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 // Heilt den Besitzer je getroffenem Monster um n Hundertstel seines Lebens
 const frisst=(p,n)=>m=>EK.heil(p,m,p.maxhp*n/100);
 // Schwerpunkt der naechsten Monster um x,y
 const mitte=(p,x,y,R)=>{const L=EK.nah(p,x,y,R,5);if(!L.length)return null;let a=0,b=0;for(const m of L){a+=m.x;b+=m.y}return[a/L.length,b/L.length]};
 const takte=(p,ab,n,f)=>{for(let k=ab,i=0;k<350;k+=n,i++)EK.spaeter(p,k,()=>{if(!p.down&&p.riese>0)f(i)})};
 return{
 st:[[{n:'LANGE NACHT',d:'Ihr Schatten traegt einen Sternenmantel',c:NB,sk:{a:'Zwei Sternschnuppen fliegen mit',s:'Ein Sternenfeld bleibt liegen und bremst',u:'Der Riese wirft Sterne auf die Monster'}},
   {n:'SCHATTENHUNGER',d:'Ihr Schatten bekommt ein zweites Maul',c:PU,sk:{a:'Jeder zweite Hieb beisst zu und heilt',s:'Ein Maul frisst sich aus dem Boden',u:'Der Riese beisst zwischendurch zu'},fx:{hp:1.2}}],
  [{n:'MONDKIND',d:'Der Mond geht hinter dem Schatten auf',c:SI,sk:{a:'Zwei Mondsicheln fliegen und kehren zurueck',s:'Beim Auftauchen trifft eine Lichtsaeule',u:'Ein Mond faellt auf die Monster'}},
   {n:'ALBTRAUM',d:'Der Schatten hat jetzt Scherenhaende',c:RO,sk:{a:'Eine grosse Schere schneidet vor dir',s:'Drei Spielzeugkisten springen auf',u:'Der Riese stampft mit Druckwellen'},fx:{hp:1.45}}],
  [{n:'MITTERNACHT',d:'Dem Schatten wachsen Sternenschwingen',c:VI,sk:{a:'Eine riesige Mondklinge fliegt voraus',s:'Die Nacht faellt ein, Sterne schlagen ein',u:'Sonnenfinsternis: Strahlen bei jedem Schlag'}},
   {n:'DER VERSCHLINGER',d:'Sechs Arme und ein riesiges Maul',c:OR,sk:{a:'Das Riesenmaul schnappt vor dir zu',s:'Der Schatten taucht ab und beisst von unten',u:'Der Boden wird zum Maul und klappt zu'},fx:{hp:1.9,dmg:1.62}}]],

 // In Stufe 3 wechseln sich die Zusaetze aus Stufe 1 und 2 ab, damit nicht alles zugleich fliegt
 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,n=p.evA=(p.evA|0)+1,eins=e.s<3||n%2===0,zwei=e.s<3||n%2===1;
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.2:1.1),b:F.b*(e.s===3?1.5:1.2)}):F);
  if(w1===0&&eins)[-.13,.13].forEach((s,i)=>EK.spaeter(p,2+i*3,()=>EK.flug(p,'enstern',a+s,F.r*1.2,5.6,9,e.s===3?18:11,NB,{ur:'l',such:1})));
  if(w1===1&&n%2===0&&w3!==1){const[x,y]=vorn(p,46);EK.leg(p,'enbiss',x,y,32,34,PU,{ur:'l',kb:2,st:6,nach:frisst(p,1.2)})}
  if(w2===0&&zwei)for(const s of[-.34,.34]){const q=EK.flug(p,'enmond',a+s,900,5.4,12,e.s===3?16:11,SI,{ur:'l',durch:1,kb:1});q.mw=s>0?1:-1}
  if(w2===1&&zwei){const[x,y]=vorn(p,58);EK.leg(p,'enschere',x,y,36,e.s===3?34:24,RO,{ur:'l',kb:3,st:5})}
  if(w3===0)EK.flug(p,'enschwinge',a,230,6,24,42,VI,{ur:'l',durch:1,kb:4});
  if(w3===1){const[x,y]=vorn(p,60);EK.leg(p,'enbiss',x,y,50,w1===1?52:42,OR,{ur:'l',kb:5,st:14,nach:w1===1?frisst(p,.7):null})}},

 // Stufe 3 vom selben Weg ersetzt das kleine Feld oder Maul durch das grosse
 s(p,F,alt,e){const[w1,w2,w3]=e.w,x=p.x,y=p.y;alt();
  if(w1===0&&w3!==0)EK.leg(p,'ensternfeld',x,y,62,6,NB,{ur:'s1',st:0,kb:0,dt:true}).n=200;
  if(w1===1&&w3!==1){const[X,Y]=mitte(p,x,y,115)||[x,y];EK.leg(p,'enfrass',X,Y,54,40,PU,{ur:'s1',kb:5,st:16,nach:frisst(p,1.5)})}
  p.evLi=w2===0?1:0;
  if(w2===1)EK.kranz(p,x,y,3,60,(X,Y)=>EK.leg(p,'enkiste',X,Y,42,42,0,{ur:'s1',kb:5,st:16}),3,p.aim);
  if(w3===0){const[X,Y]=mitte(p,...vorn(p,70),150)||vorn(p,60);EK.leg(p,'ennacht',X,Y,112,0,VI);for(let i=0;i<7;i++)EK.spaeter(p,16+i*24,()=>{const L=EK.nah(p,X,Y,116,6),m=L[i%Math.max(1,L.length)],b=i*2.399,r=26+i*9;EK.leg(p,'ensturz',m?m.x:X+cos(b)*r,m?m.y:Y+sin(b)*r/YS,34,38,VI,{ur:'s1',kb:3,st:10})})}
  if(w3===1){const[X,Y]=mitte(p,...vorn(p,80),170)||vorn(p,80);EK.leg(p,'enschlund',X,Y,68,w1===1?120:95,OR,{ur:'s1',kb:7,st:30,nach:w1===1?frisst(p,1):null})}},

 // Die grossen Zusaetze kommen nacheinander, nie zugleich
 u(p,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_riese')[0],r0=q?q.r:72;
  if(q)q.r*=w3>=0?1.25:w2===1?1.18:w2===0?1.12:1;
  if(w1===0)takte(p,22,e.s===3?60:30,i=>{const L=EK.nah(p,p.x,p.y,235,6),m=L.length>1?L[L.length-1-i%Math.min(3,L.length)]:L[0],b=i*2.399;EK.leg(p,'ensturz',m?m.x:p.x+cos(b)*r0*1.2,m?m.y:p.y+sin(b)*r0*1.2/YS,30,e.s===3?34:18,NB,{ur:'u',kb:2})});
  if(w1===1)takte(p,e.s===3?120:30,60,()=>{const m=EK.nah(p,p.x,p.y,r0*1.6,1)[0];if(!m)return;EK.leg(p,'enbiss',m.x,m.y,36,30,PU,{ur:'u',kb:1,st:10,nach:frisst(p,1.4)})});
  if(w2===0)EK.spaeter(p,e.s===3?150:8,()=>{if(p.down)return;const[X,Y]=mitte(p,p.x,p.y,210)||vorn(p,60);EK.leg(p,'enmondfall',X,Y,80,85,SI,{ur:'u',kb:8,st:44})});
  if(w2===1)takte(p,e.s===3?105:15,60,()=>{EK.welle(p,p.x,p.y,116,16,RO,{ur:'u',kb:4,st:12});ev({k:'shake',v:5})});
  if(w3===0){EK.leg(p,'enfinster',p.x,p.y,130,0,VI);takte(p,45,60,i=>EK.leg(p,'enkranz',p.x,p.y,i?100:136,i?20:90,VI,{ur:'u',kb:i?4:9,st:i?6:36}))}
  if(w3===1)EK.spaeter(p,24,()=>{if(p.down)return;const[X,Y]=mitte(p,p.x,p.y,190)||[p.x,p.y];EK.leg(p,'enabgrund',X,Y,116,150,OR,{ur:'u',kb:7,st:36,nach:w1===1?frisst(p,.8):null})})},

 // 2A: sobald sie wieder sichtbar wird, faellt Mondlicht auf sie.
 schritt(p,e){const v=p.invis>0;if(p.evLi&&p.evIv&&!v&&!p.down){p.evLi=0;EK.leg(p,'enlicht',p.x,p.y,72,44,SI,{ur:'s1',kb:5,st:20})}p.evIv=v}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD,flieg}=AA,YS=1.25,hit=(q,o,R=q.r)=>AA.alle(q,R,m=>{const n=EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo));if(n&&q.nach)q.nach(m,n)}),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 const zieh=(q,R,k)=>{for(const m of Wv.M){if(!EK.lebt(m)||m.boss||m.kvx===undefined)continue;const dx=q.x-m.x,dy=q.y-m.y,L=Math.hypot(dx,dy*YS)||1;if(L<R&&L>10){m.kvx=dx/L*k;m.kvy=dy/L*k}}};
 UPD.a_enstern=(q,o,k)=>UPD.a_ekugel(q,o,k);
 UPD.a_enschwinge=(q,o)=>flieg(q,o,'#7a62ff');
 // Mondsichel: 15 Bilder im Bogen hinaus, dann zurueck zu Nell. Trifft auf jedem Weg einmal
 UPD.a_enmond=(q,o,k)=>{if(k<15){const a=Math.atan2(q.vy*YS,q.vx)-q.mw*.045,v=5.4;q.vx=Math.cos(a)*v;q.vy=Math.sin(a)*v/YS}else{if(k===15)q.hs=[];const dx=o.x-q.x,dy=(o.y-q.y)*YS,L=Math.hypot(dx,dy)||1;if(o.down||L<14||k>60){q.dead=true;return}q.vx+=(dx/L*6.6-q.vx)*.24;q.vy+=(dy/L*6.6/YS-q.vy)*.24;q.z=K3D.hAt(q.x,q.y)}flieg(q,o,'#8fb8ff')};
 UPD.a_ensternfeld=(q,o,k)=>{if(k%10===5)AA.alle(q,q.r,m=>EK.brems(m,22));if(k%40===20)hit(q,o);if(k>q.n)q.dead=true};
 UPD.a_ensturz=(q,o,k)=>{if(k===22){hit(q,o);laut(q,'heavy',2)}if(k>36)q.dead=true};
 UPD.a_enbiss=(q,o,k)=>{if(k<7&&q.r>44)zieh(q,q.r*1.2,1.6);if(k===7){hit(q,o);laut(q,'heavy',q.r>44?5:2)}if(k>21)q.dead=true};
 UPD.a_enfrass=(q,o,k)=>{if(k===20){hit(q,o);laut(q,'heavy',5)}if(k>40)q.dead=true};
 UPD.a_enlicht=(q,o,k)=>{if(k===12){hit(q,o);laut(q,'magic',4)}if(k>38)q.dead=true};
 UPD.a_enmondfall=(q,o,k)=>{if(k===36){hit(q,o);laut(q,'ult',12);laut(q,'heavy');AA.eis(q.x,q.y,q.r*.6)}if(k>70)q.dead=true};
 UPD.a_enschere=(q,o,k)=>{if(k===6){hit(q,o);laut(q,'swing',2)}if(k>18)q.dead=true};
 // Kiste: scharf ab Bild 12, springt auf, wenn ein Monster nah kommt, spaetestens nach 150 Bildern. col 1 = offen (sehen auch Gaeste)
 UPD.a_enkiste=(q,o,k)=>{if(!q.col){if(k>12&&EK.nah(o,q.x,q.y,34,1).length||k>150){q.col=1;q.auf=k;hit(q,o);laut(q,'heavy',3)}}else if(k>q.auf+34)q.dead=true};
 UPD.a_ennacht=(q,o,k)=>{if(k===1)laut(q,'magic',3);if(k%10===5)AA.alle(q,q.r,m=>EK.brems(m,20));if(k>210)q.dead=true};
 UPD.a_enfinster=(q,o,k)=>{q.x=o.x;q.y=o.y;if(k===1)laut(q,'magic');if(k>352||o.down)q.dead=true};
 UPD.a_enkranz=(q,o,k)=>{if(k===1){hit(q,o);if(q.r>110){laut(q,'ult',12);laut(q,'heavy')}}if(k>28)q.dead=true};
 UPD.a_enschlund=(q,o,k)=>{if(k>8&&k<30)zieh(q,q.r*1.2,1.8);if(k===36){hit(q,o);laut(q,'heavy',9);laut(q,'roar')}if(k>62)q.dead=true};
 UPD.a_enabgrund=(q,o,k)=>{if(k===1)laut(q,'roar',5);if(k>10&&k<48&&k%2===0)zieh(q,q.r*1.2,2.6);if(k===56){hit(q,o);laut(q,'ult',13);laut(q,'heavy')}if(k>90)q.dead=true}}
