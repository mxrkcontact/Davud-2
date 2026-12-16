// Fallen Thrones - Wellen: die Raeume kaempfen mit. Jeder der 16 Raeume hat eine eigene Gefahr, die Helden UND Gegner trifft.
// Der Host wuerfelt sie aus, alles laeuft ueber Geschosse mit t='rg_...' (Formen in FLUR, gegner_angriffe.js). Gelber Rand: trifft jeden, also auch Gegner hineinlocken.
// Blauer Rand: tut nicht weh, bremst oder rutscht nur. In Boss-Wellen und in Welle 1 ist Ruhe, im Thronraum kommen sie seltener (dort wirft schon der Koenig).
const RGEF=(()=>{
 const {T0,alive,flame,zapfen,clipA,BY}=BP.H,F=FLUR.F,{GELB,BLAU}=FLUR,{pg,li,el}=KU,mitte=()=>(ARENA.y0+ARENA.y1)/2;
 // Stellwerte: erste Gefahr nach `erst`, dann alle `pause` Bilder (je + Zufall). held Schaden am Helden, mob Anteil vom vollen Leben eines Gegners, tick beides fuer Dauerschaden
 const RG={erst:[230,120],pause:[740,280],df:[1.3,1,.85],thron:1.5,held:6.5,mob:.5,tickH:2.2,tickM:.075,elite:.55};
 Object.assign(F,{rg_kiste:{f:'kreis'},rg_strudel:{f:'kreis'},rg_saeule:{f:'linie',w:12},rg_quelle:{f:'kreis'},rg_hammer:{f:'kreis'},rg_atem:{f:'bahn'},rg_lava:{f:'kreis'},rg_glut:{f:'kreis'},
  rg_ball:{f:'bahn'},rg_glatt:{f:'kreis',c:BLAU,harmlos:1},rg_zapfen:{f:'kreis'},rg_boe:{f:'bahn'},rg_kristall:{f:'linie',w:13},rg_wurzel:{f:'kreis'},rg_hand:{f:'kreis'},rg_netz:{f:'kreis',c:BLAU,harmlos:1},rg_mond:{f:'kreis'}});
 for(const k in F)if(k.startsWith('rg_')&&!F[k].c)F[k].c=GELB;
 const MIT=' Trifft auch Gegner!';
 // n Name, d Hinweis (hoechstens 56 Zeichen), los(n) legt die Flaechen. zahl() waechst leicht mit Welle und Gruppe
 const R=[[
   {n:'KISTEN FALLEN',d:'Lose Ladung stuerzt herab.'+MIT,los:()=>orte(zahl(3),56).forEach((o,i)=>neu('rg_kiste',{...o,vx:24,r:T0(66)+i*9}))},
   {n:'STRUDEL',d:'Er zieht alles in die Mitte.'+MIT,los:()=>orte(zahl(1),130,44).forEach(o=>neu('rg_strudel',{...o,vx:46,r:T0(62)}))},
   {n:'SAEULEN KIPPEN',d:'Weg aus der Fallrichtung.'+MIT,los:()=>orte(zahl(2),70).forEach((o,i)=>{const s=Math.random()<.5?1:-1,L=118,y=clamp(o.y,ARENA.y0+14,ARENA.y1-4),x=clamp(o.x-s*L*.5,s>0?ARENA.x0+6:ARENA.x0+L+6,s>0?ARENA.x1-L-6:ARENA.x1-6);neu('rg_saeule',{x,y,vx:s*L,vy:Math.round(rnd(-9,9)),r:T0(72)+i*14})})},
   {n:'FONTAENEN',d:'Wasser schiesst aus dem Boden.'+MIT,los:()=>orte(zahl(4),50).forEach((o,i)=>neu('rg_quelle',{...o,vx:22,r:T0(60)+i*13}))}],
  [{n:'DER GROSSE HAMMER',d:'Er schlaegt von selbst zu.'+MIT,los:()=>orte(zahl(1)+(Wv.wave>2?1:0),80).forEach((o,i)=>neu('rg_hammer',{...o,vx:35,r:T0(70)+i*26}))},
   {n:'DRACHENATEM',d:'Feuer fegt durch eine Bahn.'+MIT,los:()=>{const o=orte(1,0)[0];neu('rg_atem',{x:240,y:clamp(o.y,ARENA.y0+20,ARENA.y1-18),vx:(ARENA.x1-ARENA.x0)/2+8,vy:18,r:T0(78),col:Math.random()<.5?1:-1})}},
   {n:'LAVA BRICHT AUF',d:'Sie brennt noch eine Weile.'+MIT,los:()=>orte(zahl(2),64).forEach((o,i)=>neu('rg_lava',{...o,vx:27,r:T0(66)+i*12}))},
   {n:'GLUTREGEN',d:'Viele kleine Einschlaege.'+MIT,los:()=>orte(zahl(7),34).forEach((o,i)=>neu('rg_glut',{...o,vx:17,r:T0(58)+i*8}))}],
  [{n:'SCHNEEBALL',d:'Er rollt durch die ganze Bahn.'+MIT,los:()=>{const o=orte(1,0)[0],s=Math.random()<.5?1:-1;neu('rg_ball',{x:240,y:clamp(o.y,ARENA.y0+16,ARENA.y1-14),vx:(ARENA.x1-ARENA.x0)/2+8,vy:15,r:T0(72),col:s,hs:[]})}},
   {n:'GLATTEIS',d:'Auf Blau rutscht jeder. Zapfen treffen auch Gegner!',los:()=>{orte(2,100,40).forEach(o=>neu('rg_glatt',{...o,vx:46,r:T0(45),o:-2}));orte(zahl(3),46).forEach((o,i)=>neu('rg_zapfen',{...o,vx:19,r:T0(84)+i*12}))}},
   {n:'STURMBOE',d:'Der Wind schiebt alle zur Seite.'+MIT,los:()=>{const o=orte(1,0)[0];neu('rg_boe',{x:240,y:clamp(o.y,ARENA.y0+27,ARENA.y1-25),vx:(ARENA.x1-ARENA.x0)/2+8,vy:26,r:T0(60),col:o.x>240?-1:1})}},
   {n:'KRISTALLE BRECHEN AUF',d:'Eine Reihe quer durch den Saal.'+MIT,los:()=>orte(zahl(2),70).forEach((o,i)=>{const a=rnd(-.7,.7)+(i%2?Math.PI/2:0),c=Math.cos(a)*78,s=Math.sin(a)*78*BY;neu('rg_kristall',{x:o.x-c,y:o.y-s,vx:c*2,vy:s*2,r:T0(68)+i*16})})}],
  [{n:'WURZELN PACKEN ZU',d:'Sie halten fest, was sie fassen.'+MIT,los:()=>orte(zahl(2),72).forEach((o,i)=>neu('rg_wurzel',{...o,vx:29,r:T0(64)+i*10}))},
   {n:'KNOCHENHAENDE',d:'Sie greifen nach allen Beinen.'+MIT,los:()=>orte(zahl(2),72).forEach((o,i)=>neu('rg_hand',{...o,vx:31,r:T0(60)+i*10}))},
   {n:'NETZE FALLEN',d:'Auf Blau klebt jeder fest, auch Gegner.',los:()=>orte(zahl(3),76).forEach((o,i)=>neu('rg_netz',{...o,vx:33,r:T0(56)+i*9,o:-2}))},
   {n:'BLUTMONDLICHT',d:'Der Lichtkreis wandert umher.'+MIT,los:()=>orte(zahl(1),130).forEach(o=>{const z=alive()[0]||o,a=Math.atan2((z.y-o.y)||rnd(-1,1),(z.x-o.x)||rnd(-1,1));neu('rg_mond',{...o,vx:32,vy:Math.round(a*100),r:T0(66)})})}]];
 const zahl=n=>n+(Wv.wave%20>=8&&n>1?1:0)+(STARK.team()>1&&n>1?1:0),info=V=>R[V.world||0][REISE.raum(V.wave)];
 function neu(t,o){const V=Wv,n=V.wave;V.proj.push(Object.assign({t,vx:0,vy:0,age:0,o:-1,dmg:RG.held*STARK.dm(n)*STARK.je('td',n)*DIFF[V.df??1].dmg},o))}
 // Die erste Flaeche liegt bei einem Helden, die zweite bei Gegnern, der Rest verteilt sich. ab Mindestabstand, rnd Abstand zur Wand
 function orte(n,ab,wand=16){const V=Wv,P=alive(),M=V.M.filter(m=>m.act!=='die'&&!MT[m.t].boss),L=[];let s=0;const z=A=>A[Math.random()*A.length|0];
  while(L.length<n&&s++<60){const i=L.length,b=i%2===0&&P.length&&(i===0||Math.random()<.4)?z(P):M.length&&Math.random()<.75?z(M):{x:rnd(ARENA.x0,ARENA.x1),y:rnd(ARENA.y0,ARENA.y1)},j=i||s>20?22:8,
    o={x:r1(clamp(b.x+rnd(-j,j),ARENA.x0+wand,ARENA.x1-wand)),y:r1(clamp(b.y+rnd(-j,j)*.7,ARENA.y0+wand*.7,ARENA.y1-wand*.5))};if(L.every(q=>dist(q,o)>=ab*(s>40?.6:1)))L.push(o)}
  return L}

 // ---------------------------------------------------------- HOST: Takt
 function takt(V){if(V.phase!=='fight'||V.wave<2||V.wave%5===0||V.sg>0)return;if(V.rgW!==V.wave){V.rgW=V.wave;V.rgT=RG.erst[0]+Math.random()*RG.erst[1]}
  if(!V.M.some(m=>m.act!=='die')||!alive().length)return;if(--V.rgT>0)return;const th=REISE.raum(V.wave)===3?RG.thron:1;V.rgT=(RG.pause[0]+Math.random()*RG.pause[1])*RG.df[V.df??1]*th;info(V).los();
  ev({k:'raumgefahr',i:(V.world||0)*4+REISE.raum(V.wave)});ev({k:'sfx',s:'raumwarn'})}

 // ---------------------------------------------------------- HOST: Treffer
 const mobs=p=>Wv.M.filter(m=>m.act!=='die'&&!MT[m.t].boss&&!(m.nt>Wv.frame)&&FLUR.innen(p,m,MT[m.t].r*.45));
 // Wer den Gegner hineingelockt hat, bekommt ihn gutgeschrieben: der naechste Held
 function weh(m,k,st){const T=MT[m.t];let d=m.maxhp*k*(m.el?RG.elite:1);if(m.ei===4&&m.ez>0)d*=.3;m.hp-=d;m.flash=5;ev({k:'num',x:m.x,y:m.y-T.h-4,v:Math.round(d),c:'#ffc860'});
  if(m.hp<=0){let b=null,bd=1e9;for(const p of Wv.P)if(p&&!p.gone){const e=dist(p,m)+(p.down?900:0);if(e<bd){bd=e;b=p}}if(b)killMon(b,m);return}
  if(st&&!ZWEIT.fest(m,4)){m.act='hit';m.at=0;m.spr=null;m.vx=m.vy=0}}
 function knall(p,kH=1,kM=RG.mob,boden=true){FLUR.helden(p,kH,boden);for(const m of mobs(p))weh(m,kM,1)}
 const brenn=(p,kH=1,kM=1)=>{for(const q of alive())if(FLUR.innen(p,q)&&!(q.dash>0)){GEFAHR='gf_feuer';hurtP(q,p.dmg*RG.tickH/RG.held*kH,null);GEFAHR=''}for(const m of mobs(p))weh(m,RG.tickM*kM)};
 const krach=(p,c,n=16,v=4)=>{ev({k:'shake',v});ev({k:'sfx',s:'heavy'});ev({k:'puff',x:p.x,y:p.y-6,c,n});ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1})};
 // Bewegung veraendern: Vergleich mit dem Platz im letzten Schritt. Jeder wird je Schritt hoechstens einmal veraendert
 const alle=p=>[...alive().filter(q=>FLUR.innen(p,q)&&!(q.dash>0)&&!q.rush),...Wv.M.filter(m=>m.act!=='die'&&!MT[m.t].boss&&FLUR.innen(p,m))];
 const altP=q=>q.rgF===Wv.frame-1&&Math.abs(q.x-q.rgX)+Math.abs(q.y-q.rgY)<14;
 function bremse(p,kH,kM){for(const q of alle(p)){if(q.rgB===Wv.frame||!altP(q))continue;q.rgB=Wv.frame;const k=q.st?kH:kM;q.x=lerp(q.rgX,q.x,k);q.y=lerp(q.rgY,q.y,k)}}
 function schub(p,x,y){for(const q of alle(p)){const k=q.st?1:1.35;q.x=clamp(q.x+x*k,ARENA.x0,ARENA.x1);q.y=clamp(q.y+y*k,ARENA.y0,ARENA.y1)}}
 function rutsch(p){for(const q of alle(p)){if(q.rgB===Wv.frame||!altP(q))continue;q.rgB=Wv.frame;const x=q.x-q.rgX,y=q.y-q.rgY;if(q.rgS!==Wv.frame-1){q.rgVx=x;q.rgVy=y}q.rgS=Wv.frame;q.rgVx=q.rgVx*.955+x*.06;q.rgVy=q.rgVy*.955+y*.06;q.x=clamp(q.rgX+q.rgVx,ARENA.x0,ARENA.x1);q.y=clamp(q.rgY+q.rgVy,ARENA.y0,ARENA.y1)}}

 // dauer: Bilder nach dem Treffer, bis die Flaeche verschwindet. tu(p,k): k = Bilder seit dem Treffer
 const BALL=5.2,ballX=(p,k)=>p.x-p.col*p.vx+p.col*k*BALL;
 const A={
  rg_kiste:{dauer:26,tu(p,k){if(k===0){knall(p,1,RG.mob,false);krach(p,'#9a7040',18)}}},
  rg_strudel:{dauer:128,tu(p,k){if(k<112){for(const q of alle(p)){const x=p.x-q.x,y=p.y-q.y,L=Math.hypot(x,y);if(L>3){const s=q.st?.95:1.5;q.x+=x/L*Math.min(s,L);q.y+=y/L*Math.min(s,L)*.85}}}
    if(k===112){const v=p.vx;p.vx=28;knall(p,1.15,RG.mob*1.1);p.vx=v;krach(p,'#bff4ff',26,5);ev({k:'ring',x:p.x,y:p.y,r:40,c:'#9fe8ff'})}}},
  rg_saeule:{dauer:40,tu(p,k){if(k===0){knall(p,1.2,RG.mob*1.15,false);for(const u of[.25,.6,.95])krach({x:p.x+p.vx*u,y:p.y+p.vy*u},'#b8b0c0',9,6)}}},
  rg_quelle:{dauer:34,tu(p,k){if(k===0){knall(p,.95,RG.mob*.9);krach(p,'#bff4ff',14,2)}}},
  rg_hammer:{dauer:34,tu(p,k){if(k===0){knall(p,1.35,RG.mob*1.3,false);krach(p,'#ffb050',24,8);ev({k:'ring',x:p.x,y:p.y,r:48,c:'#ffb050'})}}},
  rg_atem:{dauer:44,tu(p,k){if(k===4){knall(p,1.1);ev({k:'shake',v:4});ev({k:'sfx',s:'roar'})}else if(k>4&&k<36&&k%14===0)brenn(p)}},
  rg_lava:{dauer:196,tu(p,k){if(k===0){knall(p,1,RG.mob*.8);krach(p,'#ff8a30',20)}else if(k<180&&k%26===0)brenn(p,.8,.6)}},
  rg_glut:{dauer:24,tu(p,k){if(k===0){knall(p,.75,RG.mob*.7);krach(p,'#ff9a40',9,2)}}},
  rg_ball:{dauer:106,tu(p,k){if(k===0){ev({k:'sfx',s:'heavy'});ev({k:'shake',v:3})}const x=ballX(p,k);if(Math.abs(x-p.x)>p.vx+12)return;if(k%5===0)ev({k:'dust',x,y:p.y+4,d:p.col});
    for(const q of alive())if(!p.hs.includes(q)&&Math.abs(q.x-x)<17&&Math.abs(q.y-p.y)<p.vy){p.hs.push(q);hurtP(q,p.dmg*1.1,null)}
    for(const m of Wv.M)if(m.act!=='die'&&!MT[m.t].boss&&!p.hs.includes(m)&&Math.abs(m.x-x)<19&&Math.abs(m.y-p.y)<p.vy+4){p.hs.push(m);weh(m,RG.mob,1);if(m.act==='hit'){m.vx=p.col*6;m.vy=m.y<p.y?-1:1}}}},
  rg_glatt:{dauer:430,tu:p=>rutsch(p)},
  rg_zapfen:{dauer:24,tu(p,k){if(k===0){knall(p,.9,RG.mob*.85,false);krach(p,'#dff6ff',12,2);ev({k:'sfx',s:'freeze'})}}},
  rg_boe:{dauer:112,tu(p,k){if(k<100){schub(p,p.col*1.75,0);if(k%33===0){brenn(p,1.1,1);ev({k:'sfx',s:'dash'})}}}},
  rg_kristall:{dauer:44,tu(p,k){if(k===0){knall(p,1.1);for(const u of[.2,.5,.8])krach({x:p.x+p.vx*u,y:p.y+p.vy*u},'#dff6ff',8,4);ev({k:'sfx',s:'freeze'})}}},
  rg_wurzel:{dauer:100,tu(p,k){if(k===0){knall(p,.8,RG.mob*.7);krach(p,'#7a5a30',14,3)}if(k<86)bremse(p,.5,0);if(k===43)brenn(p)}},
  rg_hand:{dauer:176,tu(p,k){if(k===0){knall(p,.6,RG.mob*.45);krach(p,'#d8cfb0',12,2)}if(k<164){bremse(p,.62,.45);if(k&&k%26===0)brenn(p)}}},
  rg_netz:{dauer:270,tu(p,k){if(k===0)ev({k:'sfx',s:'summon'});if(k<256)bremse(p,.55,.35)}},
  rg_mond:{dauer:250,tu(p,k){if(k===0)ev({k:'sfx',s:'magic'});if(k<236){let a=p.vy/100;p.x+=Math.cos(a)*.62;p.y+=Math.sin(a)*.5;if(p.x<ARENA.x0+24&&Math.cos(a)<0||p.x>ARENA.x1-24&&Math.cos(a)>0)a=Math.PI-a;if(p.y<ARENA.y0+16&&Math.sin(a)<0||p.y>ARENA.y1-14&&Math.sin(a)>0)a=-a;p.vy=Math.round(Math.atan2(Math.sin(a),Math.cos(a))*100);if(k%24===0)brenn(p,.9,1.1)}}}};
 function nach(){const V=Wv;if(!V||V.arena)return;takt(V);let n=0;for(const p of V.proj.slice())if(A[p.t]){n=1;const k=p.age-p.r;if(k>=0)A[p.t].tu(p,k);if(k>=A[p.t].dauer)p.dead=true}
  if(n)V.proj=V.proj.filter(p=>!p.dead);for(const q of V.P)if(q){q.rgX=q.x;q.rgY=q.y;q.rgF=V.frame}for(const m of V.M){m.rgX=m.x;m.rgY=m.y;m.rgF=V.frame}}
 {const u0=updWProj;updWProj=function(){u0();nach()}}

 // ---------------------------------------------------------- BILDER: einmal vorgezeichnet
 const S={},bild=(k,f)=>S[k]||(S[k]=f());
 const B={
  kiste:()=>KU.spr(34,34,17,28,g=>{pg(g,[[-13,-20],[10,-23],[14,-17],[13,3],[-10,5],[-14,0]],'#8a5c30','#1e1006',1.6);pg(g,[[-13,-20],[10,-23],[14,-17],[-9,-14]],'#c08a50','#1e1006',1);for(const y of[-9,-3])li(g,[[-9,y],[13,y-3]],'#4a2c12',1);li(g,[[-9,-13],[13,2]],'#5a3818',2.2);li(g,[[-9,4],[13,-16]],'#5a3818',2.2);for(const[x,y]of[[-8,-12],[12,-15],[-8,3],[12,0]])el(g,x,y,1,1,'#d8d0b0')}),
  saeule:()=>KU.spr(130,30,4,15,g=>{pg(g,[[0,-9],[112,-9],[112,9],[0,9]],KU.lg(g,0,-9,0,9,['#f4e8f4','#b8a8c4','#5c4a70']),'#1e1030',1.6);for(const y of[-5,-1,3])li(g,[[6,y],[108,y]],'rgba(60,40,84,.45)',1);pg(g,[[-2,-12],[8,-12],[8,12],[-2,12]],'#d8c8e0','#1e1030',1.4);pg(g,[[106,-12],[116,-10],[112,-4],[118,1],[113,6],[116,12],[106,12]],'#c8b8d4','#1e1030',1.4)}),
  hammer:()=>KU.spr(80,150,40,136,g=>{pg(g,[[-4,-134],[4,-134],[4,-34],[-4,-34]],'#5a3a22','#140804',1.6);for(let y=-128;y<-40;y+=14)li(g,[[-4,y],[4,y+4]],'#2c1a0e',1.4);pg(g,[[-30,-38],[30,-38],[34,-30],[32,0],[-32,0],[-34,-30]],KU.lg(g,-34,0,34,0,['#8a8c98','#565862','#2a2a32']),'#100a08',2);pg(g,[[-30,-38],[30,-38],[34,-30],[-34,-30]],'#b4b6c2');li(g,[[-32,-1.5],[32,-1.5]],'#ff9a30',3);for(const x of[-20,0,20])pg(g,[[x,-26],[x+5,-18],[x,-10],[x-5,-18]],'#ff7a20','#3a1004',1)}),
  ball:()=>KU.spr(44,44,22,22,g=>{el(g,0,0,20,20,'#3a5a78');el(g,0,0,18.6,18.6,KU.lg(g,-12,-18,10,18,['#ffffff','#dcecf8','#8fb4d0']));for(const[x,y,r]of[[-8,4,3],[7,-6,2.4],[4,9,3.4],[-5,-9,2]]){el(g,x,y,r,r*.8,'rgba(110,150,180,.5)')}for(const[x,y]of[[10,4],[-12,-3],[0,-2]])pg(g,[[x-2,y],[x,y-3],[x+3,y+1]],'#5a6a78')}),
  eis:()=>KU.spr(96,80,48,40,g=>{const p=[];for(let i=0;i<18;i++){const a=i/18*6.283,r=46*(.93+.07*Math.sin(i*2.7));p.push([Math.cos(a)*r,Math.sin(a)*r*BY])}pg(g,p,KU.lg(g,0,-36,0,36,['rgba(236,252,255,.85)','rgba(150,212,240,.75)','rgba(190,236,252,.85)']),'rgba(255,255,255,.9)',1.2);for(const q of[[[-30,-8],[-12,-4],[-2,-14],[10,-12]],[[8,16],[16,6],[30,8]],[[-20,18],[-10,12]]])li(g,q,'rgba(255,255,255,.8)',1);for(const[x,y,w]of[[-18,-18,16],[14,-4,22],[-8,8,14]])li(g,[[x,y],[x+w,y-5]],'rgba(255,255,255,.55)',2.4)}),
  netz:()=>KU.spr(70,58,35,29,g=>{g.strokeStyle='rgba(20,28,14,.6)';const netz=(w,c)=>{for(let i=0;i<10;i++){const a=i*.628;li(g,[[0,0],[Math.cos(a)*33,Math.sin(a)*33*BY]],c,w)}for(const f of[.28,.52,.76,.97]){g.beginPath();for(let i=0;i<=10;i++){const a=i*.628,x=Math.cos(a)*33*f,y=Math.sin(a)*33*f*BY,b=a-.314;i?g.quadraticCurveTo(Math.cos(b)*33*f*.82,Math.sin(b)*33*f*.82*BY,x,y):g.moveTo(x,y)}g.strokeStyle=c;g.lineWidth=w;g.stroke()}};netz(2.6,'rgba(16,26,12,.45)');netz(1.1,'#f0f6e8')}),
  lava:()=>KU.spr(64,54,32,27,g=>{const f=(r,c,j)=>{const p=[];for(let i=0;i<16;i++){const a=i/16*6.283,q=r*(.9+.1*Math.sin(i*j));p.push([Math.cos(a)*q,Math.sin(a)*q*BY])}pg(g,p,c)};f(30,'#1c0804',2.3);f(27,'#a82a08',2.3);f(22,'#ff6a14',3.1);f(13,'#ffc040',1.7);for(const[x,y]of[[-14,4],[12,-6],[4,10],[-4,-12]])pg(g,[[x-5,y],[x-1,y-3],[x+5,y],[x+1,y+3]],'#5a1606')})};
 const put=(k,...a)=>bild(k,B[k]).put(ctx,...a);

 // ---------------------------------------------------------- BODEN (unter den Figuren)
 const FALL={rg_kiste:20,rg_hammer:12,rg_zapfen:18,rg_glut:20};
 function boden(p){const k=p.age-p.r,t=p.t,aus=n=>clamp((A[t].dauer-k)/n,0,1);if(k<0){FLUR.ansage(p);vorher(p,k);return}ctx.save();switch(t){
  case'rg_strudel':{const r=p.vx;ctx.globalAlpha=aus(14);ell(ctx,p.x,p.y,r,r*BY,'rgba(6,40,66,.72)');for(let i=0;i<5;i++){const u=1-((tick*.018+i/5)%1),a=tick*.16+i*1.3;ctx.strokeStyle=i%2?'rgba(190,244,255,.85)':'rgba(80,180,220,.9)';ctx.lineWidth=2.4*u+.6;ctx.beginPath();ctx.ellipse(p.x,p.y,r*u,r*u*BY,0,a,a+3.6);ctx.stroke()}
    if(k<112){ctx.strokeStyle=`rgba(${GELB},${.5+.4*Math.sin(tick*.4)})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(p.x,p.y,28,28*BY,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(p.x,p.y,28*k/112,28*k/112*BY,0,0,7);ctx.fillStyle=`rgba(${GELB},.22)`;ctx.fill()}break}
  case'rg_lava':put('lava',p.x,p.y,0,(k<6?.4+k*.1:1),aus(24));ctx.globalAlpha=aus(24);saum(p);break;
  case'rg_glatt':put('eis',p.x,p.y,0,clamp(.5+k*.08,0,1),aus(40));break;
  case'rg_netz':put('netz',p.x,p.y,0,clamp(.5+k*.08,0,1),aus(24));break;
  case'rg_atem':clipA();ctx.globalAlpha=aus(12)*.7;ctx.fillStyle='rgba(90,20,6,.8)';ctx.fillRect(p.x-p.vx,p.y-p.vy,p.vx*2,p.vy*2);break;
  case'rg_ball':{clipA();const x=clamp(ballX(p,k),p.x-p.vx,p.x+p.vx),x0=p.x-p.col*p.vx;ctx.globalAlpha=aus(20)*.5;ctx.fillStyle='#e8f6ff';ctx.fillRect(Math.min(x,x0),p.y-9,Math.abs(x-x0),18);ctx.globalAlpha=aus(20);const v=p.x+p.col*p.vx;ctx.fillStyle=`rgba(${GELB},.14)`;ctx.fillRect(Math.min(x,v),p.y-p.vy,Math.abs(v-x),p.vy*2);ctx.strokeStyle=`rgba(${GELB},.7)`;ctx.lineWidth=1.4;ctx.strokeRect(Math.min(x,v),p.y-p.vy,Math.abs(v-x),p.vy*2);break}
  case'rg_boe':clipA();ctx.globalAlpha=aus(14);ctx.fillStyle='rgba(210,236,250,.2)';ctx.fillRect(p.x-p.vx,p.y-p.vy,p.vx*2,p.vy*2);ctx.strokeStyle='rgba(235,250,255,.6)';ctx.lineWidth=1.2;ctx.strokeRect(p.x-p.vx,p.y-p.vy,p.vx*2,p.vy*2);break;
  case'rg_kristall':ctx.globalAlpha=aus(14)*.6;clipA();ctx.beginPath();FLUR.pfad(p);ctx.fillStyle='rgba(120,190,230,.6)';ctx.fill();break;
  case'rg_wurzel':case'rg_hand':ctx.globalAlpha=aus(14);ell(ctx,p.x,p.y,p.vx,p.vx*BY,t==='rg_hand'?'rgba(24,12,38,.72)':'rgba(40,26,12,.66)');saum(p);break;
  case'rg_mond':{ctx.globalAlpha=aus(16);const g=.5+.2*Math.sin(tick*.1);ell(ctx,p.x,p.y,p.vx,p.vx*BY,`rgba(210,20,40,${g*.6})`);ell(ctx,p.x,p.y,p.vx*.62,p.vx*.62*BY,`rgba(255,110,90,${g*.55})`);saum(p);break}
  case'rg_quelle':ctx.globalAlpha=aus(16);ell(ctx,p.x,p.y,p.vx,p.vx*BY,'rgba(30,110,150,.6)');break;
  case'rg_hammer':ctx.globalAlpha=aus(16);ell(ctx,p.x,p.y,p.vx,p.vx*BY,'rgba(20,8,4,.6)');for(let i=0;i<8;i++){const a=i*.785;Lp(ctx,{x:p.x+Math.cos(a)*14,y:p.y+Math.sin(a)*11},{x:p.x+Math.cos(a+.1)*p.vx,y:p.y+Math.sin(a+.1)*p.vx*BY},1.8,'#ff8a30')}break;
  case'rg_glut':ctx.globalAlpha=aus(14);ell(ctx,p.x,p.y,p.vx,p.vx*BY,'rgba(40,12,4,.7)');ell(ctx,p.x,p.y,p.vx*.6,p.vx*.6*BY,'rgba(255,120,30,.7)')}
  ctx.restore()}
 const saum=p=>{ctx.strokeStyle=`rgba(${F[p.t].c},${.55+.25*Math.sin(tick*.3)})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(p.x,p.y,p.vx,p.vx*BY,0,0,7);ctx.stroke()};
 // waehrend der Ansage: Schatten des Fallenden, Pfeile in den Bahnen
 function vorher(p,k){const q=clamp(p.age/p.r,0,1);if(FALL[p.t]){ell(ctx,p.x,p.y,p.vx*.7*q,p.vx*.7*q*BY,'rgba(0,0,0,.34)');return}
  if(F[p.t].f==='bahn'){ctx.save();clipA();for(let i=0;i<9;i++){const u=(i/9+tick*.007)%1,x=p.x+p.col*(u*2-1)*p.vx;poly(ctx,[{x:x-p.col*5,y:p.y-7},{x:x+p.col*5,y:p.y},{x:x-p.col*5,y:p.y+7}],`rgba(${F[p.t].c},${.3+.35*q})`)}ctx.restore()}
  else if(p.t==='rg_lava')for(let i=0;i<5;i++){const a=i*1.26+p.x,R=p.vx*.8*q;Lp(ctx,{x:p.x,y:p.y},{x:p.x+Math.cos(a)*R,y:p.y+Math.sin(a)*R*BY},1.6,'#ff7a20')}
  else if(p.t==='rg_quelle')for(let i=0;i<4;i++){const u=(tick*.03+i*.25)%1;circ(ctx,p.x+Math.sin(i*2.4)*p.vx*.5,p.y-u*10,2.4*(1-u),'rgba(200,244,255,.8)')}}

 // ---------------------------------------------------------- OBEN (ueber den Figuren)
 function oben(p){const k=p.age-p.r,t=p.t;if(k<0&&!FALL[t]&&t!=='rg_saeule'&&t!=='rg_netz'&&t!=='rg_mond'&&t!=='rg_atem'&&t!=='rg_ball')return;ctx.save();const aus=n=>clamp((A[t].dauer-k)/n,0,1),faellt=k<0&&FALL[t]&&k>-FALL[t]?-k/FALL[t]:-1;switch(t){
  case'rg_kiste':if(faellt>=0)put('kiste',p.x,p.y-faellt*190,faellt*1.6);else if(k>=0){ctx.globalAlpha=aus(12);for(let i=0;i<6;i++){const a=i*1.047+.5,d=8+k*1.1;ctx.save();ctx.translate(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d*.6-Math.sin(Math.min(1,k/18)*Math.PI)*13);ctx.rotate(a+k*.12);ctx.fillStyle='#2c1808';ctx.fillRect(-7,-2.4,14,4.8);ctx.fillStyle=i%2?'#a8743c':'#8a5c30';ctx.fillRect(-6,-1.5,12,3);ctx.restore()}}break;
  case'rg_hammer':if(faellt>=0)put('hammer',p.x,p.y-faellt*faellt*170);else if(k>=0)put('hammer',p.x,p.y-(k>14?(k-14)*9:0),0,1,aus(10));else if(p.age>8)put('hammer',p.x,p.y-170,0,1,clamp(p.age/30,0,1)*.9);break;
  case'rg_zapfen':if(faellt>=0){ctx.translate(p.x,p.y-faellt*180);poly(ctx,[{x:-6,y:-30},{x:6,y:-30},{x:0,y:3}],'#2a5a80');poly(ctx,[{x:-4.6,y:-29},{x:4.6,y:-29},{x:0,y:1}],'#a8dcf4');poly(ctx,[{x:-4.6,y:-29},{x:0,y:-29},{x:0,y:1}],'#f0fcff')}else if(k>=0){ctx.globalAlpha=aus(12);for(let i=0;i<5;i++){const a=i*1.256;zapfen(p.x+Math.cos(a)*(8+k*.6),p.y+Math.sin(a)*(6+k*.45),12-k*.4)}}break;
  case'rg_glut':if(faellt>=0){const x=p.x+faellt*40,y=p.y-faellt*180;Lp(ctx,{x,y},{x:x+9,y:y-34},5,'rgba(255,110,30,.5)');circ(ctx,x,y,5.4,'#3a1004');circ(ctx,x,y,4.2,'#ff7a20');circ(ctx,x-1,y-1,2,'#ffe080')}else if(k>=0){ctx.globalAlpha=aus(10);flame(p.x,p.y+3,16-k*.5,1);flame(p.x-7,p.y+1,10-k*.3,2);flame(p.x+7,p.y+1,11-k*.3,3)}break;
  case'rg_saeule':{const s=p.vx<0?-1:1,a=Math.atan2(p.vy,Math.abs(p.vx)),u=k<0?clamp((k+26)/26,0,1):1,w=-Math.PI/2*(1-u*u)+a*u*u;ctx.globalAlpha=k<0?clamp(p.age/16,0,1)*(k<-14?.66:1):aus(14);ctx.translate(p.x,p.y-3+(k<-26?Math.sin(tick*1.7)*.8:0));ctx.scale(s,1);put('saeule',0,0,w+(k<-26?Math.sin(tick*.5)*.02:0));break}
  case'rg_quelle':if(k>=0){const h=62*Math.sin(clamp(k/30,0,1)*Math.PI);ctx.globalAlpha=.85;poly(ctx,[{x:p.x-11,y:p.y+3},{x:p.x-6,y:p.y-h*.7},{x:p.x-9,y:p.y-h},{x:p.x+9,y:p.y-h},{x:p.x+6,y:p.y-h*.7},{x:p.x+11,y:p.y+3}],'#3a9cc8');poly(ctx,[{x:p.x-5,y:p.y+2},{x:p.x-3,y:p.y-h*.9},{x:p.x+3,y:p.y-h*.9},{x:p.x+5,y:p.y+2}],'#c8f6ff');for(let i=0;i<7;i++)circ(ctx,p.x+(i-3)*5.2,p.y-h*(1-Math.abs(i-3)*.07)+Math.abs(i-3)*3,4-Math.abs(i-3)*.5,'#ecfdff')}break;
  case'rg_atem':if(k<0){const x=p.x-p.col*(p.vx-6),q=clamp(p.age/p.r,0,1);hdGlow(x,p.y-8,18+16*q,'255,140,40',.3+.6*q)}else{ctx.globalAlpha=aus(10);const n=24,w=p.vx*2/n;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const u=p.col>0?i/n:1-i/n;if(u>k/9)continue;flame(p.x-p.vx+w*(i+.5)+(r?w/2:0),p.y+(r?p.vy*.8:-p.vy*.2),(r?25:20)+Math.sin(i*2.3+tick*.2)*5,i+r*7)}}break;
  case'rg_lava':if(k<180){ctx.globalAlpha=aus(24);const z=k<8?24:0;for(let i=0;i<4;i++)flame(p.x+(i-1.5)*12,p.y+(i%2?6:-5),12+z+Math.sin(tick*.2+i*2)*3,i)}break;
  case'rg_ball':{const kk=Math.max(0,k),x=ballX(p,kk);if(k<0){if(p.age>p.r-30)put('ball',x+p.col*10,p.y-16+Math.sin(tick*1.6)*.8,0,clamp((p.age-p.r+30)/20,0,1))}else if(Math.abs(x-p.x)<p.vx+26){ell(ctx,x,p.y+3,18,6,'rgba(0,0,0,.35)');put('ball',x,p.y-14-Math.abs(Math.sin(k*.24))*4,p.col*k*.28)}break}
  case'rg_boe':clipA();ctx.globalAlpha=aus(14)*.85;ctx.strokeStyle='#f4fcff';ctx.lineCap='round';for(let i=0;i<22;i++){const v=(i*.618)%1,u=((tick*(.02+v*.012)+i*.37)%1),x=p.x+p.col*(u*2-1)*p.vx,y=p.y-p.vy+v*p.vy*2;ctx.lineWidth=.8+i%3*.5;ctx.beginPath();ctx.moveTo(x,y-8);ctx.quadraticCurveTo(x-p.col*14,y-10+Math.sin(i+tick*.1)*3,x-p.col*(24+i%4*6),y-8);ctx.stroke()}break;
  case'rg_kristall':if(k>=0){ctx.globalAlpha=aus(12);for(let i=0;i<11;i++){const u=(i+.5)/11,h=(20+(i*7)%11)*clamp((k-i*.5)/4,0,1)*(1-clamp((k-32)/12,0,1)),x=p.x+p.vx*u+(i%2?5:-5),y=p.y+p.vy*u+(i%3-1)*3;if(h<1)continue;poly(ctx,[{x:x-5.4,y:y+3},{x:x-1,y:y-h-1.5},{x:x+5.4,y:y+3}],'#1c4a70');poly(ctx,[{x:x-4.2,y:y+2},{x:x-1,y:y-h},{x:x+4.2,y:y+2}],'#7cc4ea');poly(ctx,[{x:x-4.2,y:y+2},{x:x-1,y:y-h},{x:x-.4,y:y+2}],'#eafaff')}}break;
  case'rg_wurzel':{ctx.globalAlpha=aus(12);const u=clamp(k/6,0,1)*clamp((100-k)/12,0,1);for(let i=0;i<8;i++){const a=i*.785+.3,x=p.x+Math.cos(a)*p.vx*.78,y=p.y+Math.sin(a)*p.vx*.78*BY,b=-Math.cos(a)*13,h=(22+i%3*6)*u;for(const[w,c]of[[4.8,'#140c04'],[3,'#6a4a28'],[1,'#a08048']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y+2);ctx.quadraticCurveTo(x-b*.4,y-h*.7,x+b+Math.sin(tick*.1+i)*2,y-h);ctx.stroke()}}break}
  case'rg_hand':{ctx.globalAlpha=aus(12);const u=clamp(k/8,0,1)*clamp((176-k)/12,0,1);for(let i=0;i<7;i++){const a=i*.898+.2,R=p.vx*(i%2?.8:.4),x=p.x+Math.cos(a)*R,y=p.y+Math.sin(a)*R*BY,w=Math.sin(tick*.12+i*1.7),h=17*u;ctx.save();ctx.translate(x,y+2);ctx.rotate(w*.16);for(const[l,c]of[[3.4,'#1a1220'],[1.9,'#e0d6b8']]){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*.6);for(let j=-1;j<3;j++){ctx.moveTo(0,-h*.6);ctx.lineTo(j*2.6-1.2,-h-2+Math.abs(j-.5)*1.4);ctx.lineTo(j*2.6-1.2+2.4*(.6+w*.4),-h-4.4+Math.abs(j-.5)*1.4)}ctx.stroke()}ctx.restore()}break}
  case'rg_netz':if(k<0&&k>-20)put('netz',p.x,p.y+k*8,k*.05,.5-k*.01,.9);break;
  case'rg_mond':{const u=k<0?clamp(p.age/p.r,0,1)*.6:aus(16);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=u*(.16+.05*Math.sin(tick*.1));poly(ctx,[{x:p.x+34,y:-10},{x:p.x+58,y:-10},{x:p.x+p.vx,y:p.y+3},{x:p.x-p.vx,y:p.y+3}],'#ff5048');break}}
  ctx.restore()}
 {const w0=drawWProj;drawWProj=function(p){A[p.t]?oben(p):w0(p)};
  const a0=arenaFX;arenaFX=function(){a0();if(scene==='waves'&&Wv&&!Wv.arena)for(const p of Wv.proj)if(A[p.t])boden(p)}}

 // ---------------------------------------------------------- HINWEIS beim ersten Mal je Raum, Zeile auf dem Tor beim Raumwechsel
 let NEU=null;EREIGNIS.raumgefahr=e=>{const V=Wv;if(!V)return;const S=V.rgS||(V.rgS={});if(S[e.i])return;S[e.i]=1;NEU={i:e.i,t0:tick,V}};
 function hinweis(){if(!NEU)return;if(AUFTRITT.an()||EIG.neu())NEU.t0=tick;const t=tick-NEU.t0;if(NEU.V!==Wv||t<0||t>230||Wv.phase!=='fight'){NEU=null;return}if(overlayUp()||AUFTRITT.an()||EIG.neu())return;
  const e=R[NEU.i>>2][NEU.i&3],q=ease(clamp(t/14,0,1))*clamp((230-t)/18,0,1),w=Math.max(e.d.length*8,e.n.length*8+40)+44,x=W/2-w/2,y=BLICK.frei()-(1-q)*20;ctx.save();ctx.globalAlpha=q;ctx.fillStyle='rgba(14,10,4,.92)';ctx.fillRect(x,y,w,28);ctx.fillStyle='#ffb228';ctx.fillRect(x,y,w,1.6);ctx.fillRect(x,y+26.4,w,1.6);
  poly(ctx,[{x:x+17,y:y+4},{x:x+28,y:y+23},{x:x+6,y:y+23}],'#ffb228');ctx.fillStyle='#1a1004';ctx.fillRect(x+15.8,y+10,2.4,6.5);ctx.fillRect(x+15.8,y+18.4,2.4,2.4);txt(e.n,x+36,y+5,8,'#ffc850');txt(e.d,x+36,y+16,8,'#f0ece0');ctx.restore()}
 {const z0=EIG.zeichne;EIG.zeichne=()=>{z0();hinweis()};
  const r0=REISE.zeichne;REISE.zeichne=V=>{r0(V);if(!REISE.wechsel(V)||V.pt<118||V.pt>=172)return;ctx.save();ctx.globalAlpha=clamp((V.pt-118)/12,0,1);txt('ACHTUNG: '+R[V.world||0][REISE.raum(V.wave+1)].n,W/2,163,8,'#ffc850','center');ctx.restore()}}
 SFXE.raumwarn=()=>{tone(196,.3,'triangle',.08,.75);tone(147,.5,'triangle',.08,.7,.16);noise(.5,.14,240,.8,0,1.6)};SFXL.raumwarn=300;
 return{R,RG,A,info,neu,orte,los:i=>R[i>>2][i&3].los(),S}})();
