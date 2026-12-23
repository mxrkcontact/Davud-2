// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: SYLVA, Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_sylva.js
// =====================================================================================
// 1A WURZELNETZ  1B EISENWURZEL  |  2A LEBENSBAUM  2B GIFTBLUETE  |  3A WELTENBAUM  3B WALDGEIST
// Jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// Der Samen fliegt 48 Bilder und platzt nach 66 (AH.FLUG + AH.ZUND): alles, was aus ihm waechst, kommt danach. Groesserer Kreis (1A) und laengere Wurzeln (1B) stecken schon in AH.evo.
// =====================================================================================
EVOS.neu(9,(()=>{
 const GR='#8fd83a',EI='#e0703a',GO='#ffc83a',GI='#b04ae8',WB='#ffe07a',GE='#6affe0',YS=1.25,cos=Math.cos,sin=Math.sin,PLATZ=()=>AH.FLUG+AH.ZUND;
 const am=(x,y,a,r)=>[x+cos(a)*r,y+sin(a)*r/YS];
 // Hirsch in Richtung a ab Stelle x,y
 const hirsch=(p,x,y,a,w,d,o)=>EK.flug(p,'eshirsch',a,w,5.8,17,d,GE,Object.assign({durch:1,ax:x,ay:y,kb:5,st:10},o));
 return{
 st:[[{n:'WURZELNETZ',d:'Wurzelarme spannen ein Netz aus Licht',c:GR,sk:{a:'Wurzeln laufen vom Samen weiter nach vorn',s:'Ein Kranz aus Wurzeln schiesst am Rand hoch',u:'Wurzeln springen auf Monster ausserhalb'}},
   {n:'EISENWURZEL',d:'Eisen in der Rinde, der Stab wird Hammer',c:EI,sk:{a:'Der Samen platzt in acht Eisensplitter',s:'Eisendornen schlagen ein zweites Mal zu',u:'Ein Eisenkaefig schliesst sich um alle'},fx:{hp:1.25}}],
  [{n:'LEBENSBAUM',d:'Ihr Geweih treibt Laub und Fruechte',c:GO,sk:{a:'Zwei Fruechte fliegen mit und suchen Ziele',s:'Ein junger Baum schlaegt um sich und heilt',u:'Es regnet leuchtende Fruechte vom Himmel'}},
   {n:'GIFTBLUETE',d:'Zwei hungrige Blueten wachsen aus ihr',c:GI,sk:{a:'Eine Giftwolke bleibt liegen',s:'Eine Riesenbluete klappt zu und beisst',u:'Giftblueten wachsen und platzen reihum'}}],
  [{n:'WELTENBAUM',d:'Ihre Krone traegt Mond und Stern',c:WB,sk:{a:'Ein Baum bricht hervor und stuerzt um',s:'Wurzeln brechen in zwei Ringen aus',u:'Der Weltenbaum waechst, dann regnen Sterne'},fx:{hp:1.9,dmg:1.66}},
   {n:'WALDGEIST',d:'Der weisse Hirsch leiht ihr sein Geweih',c:GE,sk:{a:'Drei Geisterhirsche rennen mit',s:'Sie stampft, ein Lichtring haelt alle fest',u:'Die wilde Jagd rennt durch das ganze Feld'},fx:{hp:1.75,spd:1.12}}]],

 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,q=EK.frisch(()=>alt(w3===0?Object.assign({},F,{k:F.k*1.35}):e.s>=2?Object.assign({},F,{k:F.k*1.12}):F),'a_samen')[0],x0=q?q.x+q.vx*AH.FLUG:p.x+cos(a)*120,y0=q?q.y+q.vy*AH.FLUG:p.y+sin(a)*96,T=PLATZ();
  if(w1===0)for(let i=0;i<3+(e.s>1?1:0);i++)EK.spaeter(p,T+4+i*5,()=>{const[x,y]=am(x0,y0,a,34+i*27);EK.leg(p,'eswurzel',x,y,20+i*2,17,GR,{ur:'l',kb:2})});
  if(w1===1)EK.spaeter(p,T,()=>{for(let i=0;i<8;i++)EK.flug(p,'essplitter',a+i*.7854,92,6.4,8,15,EI,{ur:'l',durch:1,kb:2,ax:x0,ay:y0})});
  if(w2===0)for(const s of[-1,1])EK.flug(p,'esfrucht',a+s*.42,230,4.4,9,10,GO,{ur:'l',such:1,knall:{r:26,d:5,o:{ur:'l',kb:1}}});
  if(w2===1)EK.spaeter(p,T+2,()=>{EK.leg(p,'esgift',x0,y0,46,4,GI,{ur:'l'}).n=132});
  if(w3===0)EK.spaeter(p,T-2,()=>EK.leg(p,'esbaum',x0,y0,30,44,Math.round(((a%6.2832+6.2832)%6.2832)*100),{ur:'l',kb:6,st:22}));
  if(w3===1)for(const s of[0,-1,1]){const[x,y]=am(p.x+cos(a+1.571)*s*22,p.y+sin(a+1.571)*s*22/YS,a,s?-6:12);EK.spaeter(p,s?5:0,()=>hirsch(p,x,y,a+s*.05,250,23,{ur:'l'}))}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_wurz')[0],x=q?q.x:p.x,y=q?q.y:p.y,R=q?q.r:50;
  if(w1===0)EK.spaeter(p,24,()=>EK.kranz(p,x,y,9,R+6,(X,Y)=>EK.leg(p,'eswurzel',X,Y,19,20,GR,{kb:2}),1));
  if(w1===1)EK.spaeter(p,46,()=>EK.leg(p,'eseisen',x,y,R*1.05,24,EI,{kb:1,st:10,nach:m=>EK.halt(m,60)}));
  if(w2===0)EK.spaeter(p,26,()=>EK.leg(p,'esjung',x,y,64,7,GO,{kb:4,st:8}).n=196);
  if(w2===1)EK.spaeter(p,18,()=>EK.leg(p,'esblume',x,y,Math.max(52,R),18,GI,{kb:0,st:14,nach:m=>EK.brems(m,70)}));
  if(w3===0)for(const[r,n,t]of[[42,7,24],[84,11,36]])EK.spaeter(p,t,()=>EK.kranz(p,x,y,n,r,(X,Y)=>EK.leg(p,'eswurzel',X,Y,24,36,WB,{kb:3,st:12}),0,r));
  if(w3===1)EK.spaeter(p,3,()=>EK.leg(p,'esring',p.x,p.y,128,38,GE,{kb:0,st:16,nach:m=>EK.halt(m,75)}))},

 u(p,alt,e){const a=p.aim,[w1,w2,w3]=e.w,q=EK.frisch(alt,'u_wurz')[0],x=q?q.x:p.x,y=q?q.y:p.y,R=q?q.r:80;
  // Vom Rand aus wandern Wurzeln in drei Schritten zu Monstern ausserhalb
  if(w1===0)EK.spaeter(p,42,()=>{let n=0;for(const m of EK.nah(p,x,y,R+150,14)){const b=Math.atan2((m.y-y)*YS,m.x-x),d=Math.hypot(m.x-x,(m.y-y)*YS);if(d<R-4||n>=6)continue;n++;for(let i=1;i<3;i++)EK.spaeter(p,i*4,()=>{const[X,Y]=am(x,y,b,R+(d-R)*i/3);EK.leg(p,'eswurzel',X,Y,13,9,GR,{ur:'u',kb:0})});EK.spaeter(p,13,()=>EK.leg(p,'eswurzel',m.x,m.y,24,36,GR,{ur:'u',kb:0,nach:g=>EK.halt(g,60)}))}if(n<5)EK.kranz(p,x,y,5,R+22,(X,Y)=>EK.leg(p,'eswurzel',X,Y,20,16,GR,{ur:'u'}),2)});
  if(w1===1)EK.spaeter(p,34,()=>EK.leg(p,'eskaefig',x,y,R,28,EI,{ur:'u',kb:0,st:30,nach:m=>EK.halt(m,80)}));
  if(w2===0)for(let i=0,n=e.s>2?4:6;i<n;i++)EK.spaeter(p,28+i*16,()=>{const b=i*2.399,r=R*(.35+.8*((i*.618)%1)),m=EK.nah(p,x,y,R*1.5,4)[i%4],[X,Y]=am(x,y,b,r);EK.leg(p,'esfall',m?m.x:X,m?m.y:Y,31,e.s>2?40:34,GO,{ur:'u',kb:4,st:14})});
  if(w2===1)for(let i=0,n=e.s>2?6:8;i<n;i++)EK.spaeter(p,22+i*10,()=>{const b=i*2.399,[X,Y]=am(x,y,b,R*1.12*Math.sqrt((i+.4)/n));EK.leg(p,'esbluete',X,Y,34,e.s>2?38:31,GI,{ur:'u',kb:3,nach:m=>EK.brems(m,60)})});
  if(w3===0){EK.spaeter(p,24,()=>EK.leg(p,'eswelt',x,y,138,118,WB,{ur:'u',kb:10,st:46}));for(let i=0;i<6;i++)EK.spaeter(p,64+i*11,()=>{const m=EK.nah(p,x,y,175,6)[i%6],[X,Y]=am(x,y,i*2.399,40+(i*37)%90);EK.leg(p,'esstern',m?m.x:X,m?m.y:Y,33,74,WB,{ur:'u',kb:3,st:14})})}
  // Wilde Jagd: drei Wellen zu drei Hirschen, quer ueber das ganze Feld in Zielrichtung
  if(w3===1)for(let w=0;w<3;w++)for(let i=-1;i<=1;i++)EK.spaeter(p,24+w*24+Math.abs(i)*5,()=>{const s=i*52+(w%2?18:-4),[X,Y]=am(x+cos(a+1.571)*s,y+sin(a+1.571)*s/YS,a,-190);hirsch(p,X,Y,a,390,72,{ur:'u',kb:6,st:16})})}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD}=AA,hit=(q,o,R,d=q.d)=>{let n=0;AA.alle(q,R,m=>{const v=EK.tr(o,m,d,Object.assign({sx:q.x,sy:q.y},q.eo));if(v){n++;if(q.nach)q.nach(m,v)}});return n},laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 // Wurzeln brechen aus dem Boden
 UPD.a_eswurzel=(q,o,k)=>{if(k===5){hit(q,o,q.r);if(q.r>18)laut(q,'heavy')}if(k>42)q.dead=true};
 UPD.a_essplitter=(q,o,k)=>UPD.a_esichel(q,o,k);UPD.a_esfrucht=(q,o,k)=>UPD.a_ekugel(q,o,k);UPD.a_eshirsch=(q,o,k)=>UPD.a_esichel(q,o,k);
 UPD.a_esgift=(q,o,k)=>{if(k%20===4)AA.alle(q,q.r,m=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo,{st:0,kb:0,dt:true})));if(k>q.n)q.dead=true};
 // Der Baum: waechst bis Bild 16, kippt in Richtung col/100 und schlaegt bei Bild 34 auf 120 Laenge ein
 UPD.a_esbaum=(q,o,k)=>{if(k===4){hit(q,o,q.r,q.d*.3);laut(q,'heavy',2)}if(k===34){const a=q.col/100,hs=[],x0=q.x,y0=q.y;for(let i=0;i<5;i++){q.x=x0+Math.cos(a)*(12+i*26);q.y=y0+Math.sin(a)*(12+i*26)/1.25;AA.alle(q,24+i*3,m=>{if(hs.includes(m))return;hs.push(m);EK.tr(o,m,q.d,Object.assign({sx:x0,sy:y0},q.eo))})}q.x=x0;q.y=y0;laut(q,'heavy',7)}if(k>64)q.dead=true};
 UPD.a_eseisen=(q,o,k)=>{if(k===5){hit(q,o,q.r);laut(q,'heavy',3)}if(k>84)q.dead=true};
 // Junger Baum: alle 28 Bilder ein Rundschlag, trifft er, heilt er Sylva
 UPD.a_esjung=(q,o,k)=>{if(k>10&&k%28===16){const n=hit(q,o,q.r);laut(q,'swing');if(n&&!o.down&&o.hp<o.maxhp){o.hp=Math.min(o.maxhp,o.hp+o.maxhp*.022);ev({k:'heal',x:r1(o.x),y:r1(o.y-30),c:'#b8ff6a'})}}if(k>q.n)q.dead=true};
 // Bluete: klappt bei Bild 20 zu, beisst bei 42 und 62 nach
 UPD.a_esblume=(q,o,k)=>{if(k===20||k===42||k===62){hit(q,o,q.r,k===20?q.d:q.d*.5);laut(q,k===20?'heavy':'hit',k===20?3:1)}if(k>84)q.dead=true};
 UPD.a_esring=(q,o,k)=>{const R=q.r*Math.min(1,k/14);AA.alle(q,R,m=>{if(q.hs.includes(m))return;q.hs.push(m);if(EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))&&q.nach)q.nach(m)});if(k===1)laut(q,'heavy',5);if(k>76)q.dead=true};
 // Kaefig: Staebe steigen bis 12, schliessen sich bei 26, Druck bei 60
 UPD.a_eskaefig=(q,o,k)=>{if(k===26||k===60){hit(q,o,q.r,k===26?q.d:q.d*.5);laut(q,'heavy',k===26?6:3)}if(k>108)q.dead=true};
 UPD.a_esfall=(q,o,k)=>{if(k===24){hit(q,o,q.r);laut(q,'heavy',2)}if(k>44)q.dead=true};UPD.a_esstern=(q,o,k)=>{if(k===20){hit(q,o,q.r);laut(q,'magic',3)}if(k>42)q.dead=true};
 UPD.a_esbluete=(q,o,k)=>{if(k===34){hit(q,o,q.r);laut(q,'hit',1)}if(k>50)q.dead=true};
 // Der Weltenbaum bricht bei Bild 14 durch, reisst alles hoch und bleibt stehen
 UPD.a_eswelt=(q,o,k)=>{if(k===1)laut(q,'magic',4);if(k===14){hit(q,o,q.r);laut(q,'ult',12);laut(q,'heavy')}if(k>120)q.dead=true}}
