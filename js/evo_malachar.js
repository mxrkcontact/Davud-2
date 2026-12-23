// Fallen Thrones - ENTWICKLUNGEN MALACHAR (5): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(5,...)
// =====================================================================================
// 1A LEGION  1B KNOCHENRITTER  |  2A TOTENHEER  2B KNOCHENGIGANT  |  3A LICHGOTT  3B SEELENSTURM
// Knechte: Anzahl und Art (Skelett, Ritter, Riese) waehlt schon der alte Skill nach p.evo. Hier wachsen Leben (maxhp) und Schaden (a.pw), hoechstens MAX je Spieler. Groesse und Schein: evo3d_malachar.js
// Eigene Knechte tragen a.evM (Stufe). Der Knecht selbst steht im Schnappschuss, die Marke braucht nur der Host.
// =====================================================================================
(()=>{
 if(typeof EVOS==='undefined'||typeof EK==='undefined')return;
 const RO='#ff5a48',KN='#ffe2a0',GR='#3df08a',GL='#ff9c3a',LI='#8dff4a',TU='#45f0e6',YS=1.25,TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,MAX=6,LEB=[1,1.15,1.3,1.5],WUCHT=[1,1.08,1.18,1.3];
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],meins=(p,a)=>a.o===p.slot&&!a.mon&&!a.pet&&!a.trp&&!a.isComp&&(a.kind==='skel'||a.kind==='knight'||a.kind==='giant'),lebend=a=>a.act!=='die'&&a.life>0&&!(a.maxhp>0&&a.hp<=0);
 const wurf=(p,x,y,r,d,c)=>AA.wurf(p,'emalwurf',x,y,{r,d,col:EK.zahl(c),eo:{ur:'l',kb:1},k3:0});
 // Knechte nach dem Ruf staerken und die aeltesten entlassen, wenn es zu viele werden
 function staerke(p,L,s){for(const a of L){if(!meins(p,a))continue;a.evM=s;a.hp=a.maxhp=Math.round((a.maxhp||p.maxhp*.3)*LEB[s]);a.pw=WUCHT[s]/(1+Wv.wave*.08)}   // mit a.pw rechnet wellen.js die Wellennummer dazu, das hier hebt es auf
 
  let n=0;for(const a of Wv.al)if(meins(p,a)&&lebend(a))n++;for(const a of Wv.al){if(n<=MAX)break;if(meins(p,a)&&lebend(a)&&!L.includes(a)){a.life=0;n--}}}

 EVOS.neu(5,{
 st:[[{n:'LEGION',d:'Dein Heer folgt der roten Fahne',c:RO,sk:{a:'Der Knochen teilt sich in drei Schaedel',s:'Du rufst einen Knecht mehr als vorher',u:'Eine vierte Hand greift aus dem Boden'}},
   {n:'KNOCHENRITTER',d:'Ein Ritter aus Gebein, hart wie Stahl',c:KN,sk:{a:'Wo der Knochen trifft, wachsen Zacken',s:'Ein Knochenritter bricht aus dem Boden',u:'Die Haende halten ihre Opfer fest'},fx:{hp:1.25,dmg:1.06}}],
  [{n:'TOTENHEER',d:'Ein Strom aus Toten traegt den Koenig',c:GR,sk:{a:'Zwei Schaedel suchen sich ihre Opfer',s:'Mehr Knechte, eine Gruft haelt alle auf',u:'Kleine Haende brechen in zwei Ringen aus'}},
   {n:'KNOCHENGIGANT',d:'Tausend Knochen, zwei riesige Pranken',c:GL,sk:{a:'Deine Pranke schlaegt eine Reihe Zacken',s:'Ein Knochenriese stampft fuer dich los',u:'Eine Riesenhand schlaegt von oben zu'},fx:{hp:1.5,dmg:1.25,armor:.08}}],
  [{n:'LICHGOTT',d:'Vier Arme, eine Krone, Herr aller Toten',c:LI,sk:{a:'Drei brennende Schaedel fallen herab',s:'Feuerkreis, gefallene Knechte platzen',u:'Juengster Tag: Seelen, Haende, Schaedel'}},
   {n:'SEELENSTURM',d:'Kein Koerper mehr, nur Sturm und Seelen',c:TU,sk:{a:'Ein Seelenstrahl springt von Feind zu Feind',s:'Ein Geisterwirbel folgt und zieht sie an',u:'Ein riesiger Sturm, Geister jagen einzeln'}}]],

 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,T=AA.FLUG,z=AA.punkt(p);
  const q=EK.frisch(alt,'a_knochen')[0],x=q?q.x+q.vx*T:z.x,y=q?q.y+q.vy*T:z.y;
  if(w1===0)for(const s of[-1,1])wurf(p,x+cos(a+s*1.57)*27,y+sin(a+s*1.57)*27/YS,22,8,RO);
  if(w1===1)EK.spaeter(p,T,()=>EK.zacken(p,x,y,30,11,KN,{ur:'l',kb:3}));
  if(w2===0)for(const s of[-1,1])EK.flug(p,'emalschaedel',a+s*.5,210,4.4,9,7,GR,{ur:'l',such:1});
  if(w2===1){const[X,Y]=vorn(p,34);EK.leg(p,'emalpranke',X,Y,30,11,GL,{ur:'l',kb:5}).col=EK.zahl(GL);EK.spaeter(p,6,()=>EK.reihe(p,a,3,34,(u,v,i)=>EK.zacken(p,u+cos(a)*30,v+sin(a)*30/YS,19+i*4,10,GL,{ur:'l',kb:3}),4))}
  if(w3===0){const L=EK.nah(p,x,y,95,3);for(let i=0;i<3;i++){const m=L[i],b=a+i*2.1;EK.spaeter(p,8+i*7,()=>EK.leg(p,'emalkomet',m&&EK.lebt(m)?m.x:x+cos(b)*(L.length?26:18),m&&EK.lebt(m)?m.y:y+sin(b)*(L.length?20:14),34,9,LI,{ur:'l',kb:3}))}}
  if(w3===1)strahl(p,a,18)},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,n=Wv.al.length;alt();const L=Wv.al.slice(n);staerke(p,L,e.s);
  const m=L.filter(a=>meins(p,a));let x=p.x,y=p.y;if(m.length){x=m.reduce((s,a)=>s+a.x,0)/m.length;y=m.reduce((s,a)=>s+a.y,0)/m.length}
  if(w1===0&&m.length)EK.welle(p,x,y,44,12,RO,{kb:3});
  if(w1===1)for(const a of m)EK.spaeter(p,18,()=>EK.zacken(p,a.x,a.y,26,16,KN,{kb:4}));
  if(w2===0){const q=EK.leg(p,'emalgruft',x,y,50,4,GR,{nach:o=>EK.brems&&EK.brems(o,30)});q.n=170}
  if(w2===1)EK.spaeter(p,30,()=>{EK.welle(p,x,y,72,20,GL,{kb:7,st:22});ev({k:'shake',v:5})});
  if(w3===0){const q=EK.leg(p,'emalkreis',x,y,66,12,LI,{kb:2});q.n=150}
  if(w3===1){const q=EK.leg(p,'emalwirbel',x,y,46,5,TU,{kb:0,st:0});q.n=230}},

 u(p,alt,e){const[w1,w2,w3]=e.w,H=EK.frisch(alt,'u_hand'),{x,y}=AA.punkt(p),R=AH.W[5].u.k;
  if(w1===0&&H.length){const L=EK.nah(p,x,y,R+60,8),m=L.find(m=>!H.some(h=>h.z2===m))||L[0];Wv.proj.push(Object.assign({},H[0],{x:m?m.x:x-cos(p.aim)*30,y:m?m.y:y-sin(p.aim)*24,z2:m||null,age:-14,hs:[]}))}
  if(w1===1)for(const h of H)EK.spaeter(p,35-h.age,()=>{EK.zacken(p,h.x,h.y,30,14,KN,{ur:'u',kb:0});EK.um(h,h.r+12,m=>{if(EK.halt)EK.halt(m,130)})});
  if(w2===0){EK.spaeter(p,26,()=>ring(p,x,y,w3<0?5:6,48,22,16,GR,2));if(w3<0)EK.spaeter(p,46,()=>ring(p,x,y,7,88,22,16,GR,2,.4))}
  if(w2===1)EK.spaeter(p,34,()=>EK.leg(p,'emalriese',x,y,66,26,GL,{ur:'u',kb:6,st:40}));
  if(w3===0){EK.spaeter(p,58,()=>EK.leg(p,'emalsaeule',x,y,62,9,LI,{ur:'u',kb:1}));for(const i of[0,1])EK.spaeter(p,74+i*36,()=>ring(p,x,y,6,98,25,12,LI,2,i*.52));
   EK.spaeter(p,130,()=>{const L=EK.nah(p,x,y,150,6);for(let i=0;i<6;i++){const m=L[i],b=i*1.05+.3;EK.spaeter(p,i*5,()=>EK.leg(p,'emalauf',m&&EK.lebt(m)?m.x:x+cos(b)*62,m&&EK.lebt(m)?m.y:y+sin(b)*50,36,16,LI,{ur:'u',kb:4}))}})}
  if(w3===1){const q=EK.leg(p,'emalsturm',x,y,112,3,TU,{ur:'u'});q.n=170;
   for(let i=0;i<11;i++)EK.spaeter(p,22+i*13,()=>{const b=i*2.4,g=EK.flug(p,'emalgeist',b+1.6,260,4.6,10,12,TU,{ur:'u',such:1,ax:x+cos(b)*70,ay:y+sin(b)*56});g.z=K3D.hAt(g.x,g.y)});
   EK.spaeter(p,172,()=>{EK.leg(p,'emalknall',x,y,124,24,TU,{ur:'u',kb:8,st:40});ev({k:'shake',v:10})})}},

 // Knechte im Kampf: der Riese laesst Zacken wachsen (Stufe 2B), gefallene Knechte platzen (3A)
 schritt(p,e){const[,w2,w3]=e.w;if(w2!==1&&w3!==0)return;for(const a of Wv.al){if(!a.evM||a.o!==p.slot)continue;
   if(w2===1&&a.act==='light'&&a.at===14&&a.kind==='giant')EK.zacken(p,a.x+a.f*24,a.y,28,10,GL,{kb:4});
   if(w3===0&&a.act==='die'&&!a.evPl){a.evPl=1;EK.leg(p,'emalplatz',a.x,a.y,52,14,LI,{kb:5})}}}
 });

 // n kleine Haende rundum
 function ring(p,x,y,n,R,r,d,c,takt,dreh=0){EK.kranz(p,x,y,n,R,(X,Y)=>EK.leg(p,'emalhand',X,Y,r,d,c,{ur:'u',kb:0,st:16}),takt,dreh)}
 // Seelenstrahl: trifft den ersten in Blickrichtung und springt fuenfmal weiter, alle 4 Bilder
 function strahl(p,a,d){const R=AH.W[5].a.r+20,hs=[];let m=null,b=1e9;for(const q of EK.nah(p,p.x,p.y,R,40)){const w=Math.atan2((q.y-p.y)*YS,q.x-p.x)-a,g=Math.abs(Math.atan2(sin(w),cos(w))),s=dist(p,q)*(1+g*2.4);if(g<.6&&s<b){b=s;m=q}}
  const leg=(x,y,X,Y,i)=>{const q=EK.leg(p,'emalstrahl',x,y,10,0,TU);q.vx=X-x;q.vy=Y-y;q.age=0;ev({k:'sfx',s:'zap',x:r1(X),y:r1(Y)})};
  if(!m){leg(p.x,p.y,p.x+cos(a)*R*.8,p.y+sin(a)*R*.8/YS,0);return}
  const spring=(x,y,z,i)=>{leg(x,y,z.x,z.y,i);EK.tr(p,z,d*Math.pow(.9,i),{ur:'l',kb:1,sx:x,sy:y});hs.push(z);if(i<5)EK.spaeter(p,4,()=>{const v=EK.nah(p,z.x,z.y,105,1,hs)[0];if(v)spring(z.x,z.y,v,i+1)})};spring(p.x,p.y,m,0)}

 // ---------------------------------------------------------- EIGENE GESCHOSSE
 const{UPD,BILD}=AA,hit=(q,o,x)=>EK.um(q,q.r,m=>{const n=EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo,x));if(n&&q.nach)q.nach(m,n)}),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},DAUER={st:0,kb:0,dt:true};
 UPD.a_emalwurf=(q,o,k)=>{const T=AA.FLUG;if(k<=T){q.x+=q.vx;q.y+=q.vy;if(k<T)return;q.vx=q.vy=0;hit(q,o);laut(q,'block')}if(k>T+8)q.dead=true};
 UPD.a_emalschaedel=UPD.a_emalgeist=(q,o,k)=>UPD.a_ekugel(q,o,k);
 UPD.a_emalpranke=(q,o,k)=>{if(k===6){hit(q,o);laut(q,'heavy',4)}if(k>36)q.dead=true};
 UPD.a_emalkomet=(q,o,k)=>{if(k===24){hit(q,o);laut(q,'heavy',3)}if(k>44)q.dead=true};
 UPD.a_emalstrahl=(q,o,k)=>{if(k>14)q.dead=true};
 UPD.a_emalgruft=(q,o,k)=>{if(k%22===10)hit(q,o,DAUER);if(k===1)laut(q,'summon');if(k>q.n)q.dead=true};
 UPD.a_emalkreis=(q,o,k)=>{if(k===12){hit(q,o);laut(q,'magic',4)}else if(k>12&&k%26===12)EK.um(q,q.r,m=>EK.tr(o,m,q.d*.4,Object.assign({sx:q.x,sy:q.y},q.eo,DAUER)));if(k>q.n)q.dead=true};
 // Geisterwirbel: laeuft dem naechsten Monster nach und zieht alle im Umkreis zur Mitte. Boss und Elite stehen fester
 UPD.a_emalwirbel=(q,o,k)=>{if(k%6===1||!EK.lebt(q.zi))q.zi=EK.nah(o,q.x,q.y,190,1)[0]||null;if(q.zi){const dx=q.zi.x-q.x,dy=(q.zi.y-q.y)*YS,L=Math.hypot(dx,dy);if(L>6){const X=q.x+dx/L*1.15,Y=q.y+dy/L*1.15/YS;if(!Wv.v3||!K3D.solid(X,Y)){q.x=X;q.y=Y}}}
  if(k%3===0)EK.um(q,q.r*1.7,m=>{if(m.boss)return;const dx=q.x-m.x,dy=(q.y-m.y)*YS,L=Math.hypot(dx,dy);if(L<8)return;const v=m.el?.7:1.7;m.kvx=dx/L*v;m.kvy=dy/L*v/YS});if(k%18===9)hit(q,o,DAUER);if(k===1)laut(q,'magic');if(k>q.n)q.dead=true};
 UPD.a_emalhand=(q,o,k)=>{if(k===12){hit(q,o);laut(q,'block',1)}if(k>38)q.dead=true};
 UPD.a_emalriese=(q,o,k)=>{if(k===30){hit(q,o);laut(q,'heavy',10);AA.eis(q.x,q.y,q.r*.6)}if(k>72)q.dead=true};
 UPD.a_emalsaeule=(q,o,k)=>{if(k===14||k===34||k===54){hit(q,o);laut(q,'magic',4)}if(k>78)q.dead=true};
 UPD.a_emalauf=(q,o,k)=>{if(k===46){hit(q,o);laut(q,'heavy',4)}if(k>66)q.dead=true};
 UPD.a_emalsturm=(q,o,k)=>{if(k%20===10)hit(q,o,DAUER);if(k===2)laut(q,'magic',5);if(k>q.n)q.dead=true};
 UPD.a_emalknall=(q,o,k)=>{if(k===2){hit(q,o);laut(q,'ult')}if(k>30)q.dead=true};
 UPD.a_emalplatz=(q,o,k)=>{if(k===4){hit(q,o);laut(q,'heavy',2)}if(k>24)q.dead=true};
 for(const t of['wurf','pranke','komet','strahl','gruft','kreis','wirbel','hand','riese','saeule','auf','sturm','knall','platz'])BILD['a_emal'+t]=BILD.a_ekomet;BILD.a_emalschaedel=BILD.a_emalgeist=BILD.a_ekugel;
})();
