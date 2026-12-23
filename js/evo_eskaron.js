// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: ESKARON, Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_eskaron.js
// =====================================================================================
// 1A WACHE  1B HOFSTAAT  |  2A KRIEGSTHRON  2B SEELENKOENIG  |  3A SCHATTENKAISER  3B THRONBESTIE
// Jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// Auf dem Thron: Koenigswort (Welle). Zu Fuss: Zepterhieb, dazu eine Klinge. Spezial stellt den Thron ab (a_thron, arena_neu5.js), was er zusaetzlich tut, steht unten in thronE.
// Zweiter Druck: Sprung zurueck auf den Thron, die Landung wird je Stufe staerker. Schneller schiessen (1A) und laenger stehen (1B) kommt schon aus AH.evo.
// =====================================================================================
EVOS.neu(16,(()=>{
 const ST='#8fa8ff',WR='#ff3f5e',KR='#b44aff',SE='#4fdcff',KA='#ffc234',BE='#ff2f9e',YS=1.25,cos=Math.cos,sin=Math.sin,PI2=Math.PI*2;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],fuss=p=>NEU5.fuss(p);
 // Bombe im Bogen von (x0,y0) nach (x1,y1), schlaegt nach 26 Bildern ein
 const bombe=(p,x0,y0,x1,y1,r,d,o)=>{const q=EK.leg(p,'ekbombe',x0,y0,r,d,KR,o);q.vx=(x1-x0)/26;q.vy=(y1-y0)/26;return q};
 const salve=(p,x,y,n,R,r,d,o,dreh=0)=>{for(let i=0;i<n;i++){const a=dreh+i/n*PI2;bombe(p,x,y,x+cos(a)*R,y+sin(a)*R/YS,r,d,o)}};
 return{bombe,
 st:[[{n:'WACHE',d:'Zwei Geisterwachen stehen auf dem Thron',c:ST,sk:{a:'Die Wachen stossen mit Hellebarden zu',s:'Der Thron schiesst aus zwei Rohren',u:'Beide Wachen springen mit und schlagen ein'}},
   {n:'HOFSTAAT',d:'Baldachin, Fahnen und zwei Schattendiener',c:WR,sk:{a:'Die Diener werfen Dolche und Becher',s:'Diener rennen um den Thron und beissen',u:'Der Hofstaat verbeugt sich: zweite Welle'}}],
  [{n:'KRIEGSTHRON',d:'Kanonen, Rammbock und Eisenstacheln',c:KR,sk:{a:'Zwei Kanonenkugeln fliegen mit',s:'Der Thron feuert Salven auf drei Ziele',u:'Bei der Landung kracht es ringsum'}},
   {n:'SEELENKOENIG',d:'Rippen und Seelen wachsen aus dem Thron',c:SE,sk:{a:'Drei Seelen jagen deine Gegner',s:'Ein Kreis aus Seelen zieht Leben zu dir',u:'Haende aus dem Boden halten alle fest'}}],
  [{n:'SCHATTENKAISER',d:'Der Thron schwebt, hinter ihm die Krone',c:KA,sk:{a:'Eine Klinge aus Nacht folgt der Welle',s:'Der Thron schiesst aus allen Fenstern',u:'Eine Riesenkrone stuerzt vom Himmel'}},
   {n:'THRONBESTIE',d:'Der Thron erwacht: Maul, Hoerner, Krallen',c:BE,sk:{a:'Die Zunge schnellt vor und reisst heran',s:'Die Bestie laeuft los, beisst und frisst',u:'Ein Maul unter dem Feld verschlingt alle'},fx:{hp:1.9,dmg:1.62}}]],

 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,zf=fuss(p),g=e.s===3?1.28:e.s===2?1.12:1,r0=p.st.range;let q=null;
  try{if(zf)p.st.range=r0*g;q=EK.frisch(()=>alt(g>1?Object.assign({},F,{r:F.r*g,b:F.b*g}):F),'a_welle')[0]||null}finally{p.st.range=r0}
  if(q)q.t='a_ekwelle';else if(zf)EK.sichel(p,a,64+e.s*22,5,11+e.s*4,6+e.s*3,[w1===0?ST:WR,w2===0?KR:SE,w3===0?KA:BE][e.s-1],{ur:'l'});
  if(w1===0)for(const s of[-1,1]){const[x,y]=vorn(p,14,s*1.571);EK.flug(p,'eklanze',a,112,7,9,9,ST,{ur:'l',durch:1,ax:x,ay:y})}
  if(w1===1)for(let i=0;i<3;i++)EK.spaeter(p,i*3,()=>EK.flug(p,'ekdolch',a+(i-1)*.24,140,5.2,8,7,WR,{ur:'l',such:1}));
  if(w2===0)for(const s of[-1,1]){const[x,y]=vorn(p,17,s*1.4);EK.flug(p,'ekball',a+s*.07,145,5.2,9,4,KR,{ur:'l',kb:3,ax:x,ay:y,knall:{r:36,d:7,o:{ur:'l',kb:3}}})}
  if(w2===1)for(let i=0;i<3;i++)EK.spaeter(p,6+i*5,()=>{const[x,y]=q&&!q.dead?[q.x,q.y]:vorn(p,24);EK.flug(p,'ekseele',a+(i-1)*.8,170,4.6,9,7,SE,{ur:'l',such:1,ax:x,ay:y})});
  if(w3===0)EK.spaeter(p,5,()=>EK.flug(p,'eknacht',a,205,5.4,30,28,KA,{ur:'l',durch:1,kb:3}));
  if(w3===1){const L=EK.nah(p,p.x,p.y,200,8).filter(m=>{const w=Math.atan2((m.y-p.y)*YS,m.x-p.x)-a;return Math.abs(Math.atan2(sin(w),cos(w)))<.9}),m=L[L.length-1];
   const z=EK.leg(p,'ekzunge',p.x,p.y,10,28,BE,{ur:'l',kb:0}),[X,Y]=m?[m.x,m.y]:vorn(p,130);z.vx=X-p.x;z.vy=Y-p.y;z.zi=m||null}},

 s(p,F,alt,e){const T=NEU5.eigen(p,'a_thron'),da=!!T&&T.col!==2,[w1,w2,w3]=e.w;alt();
  if(!da||!p.luft)return;const x=T.x,y=T.y;   // Sprung zurueck auf den Thron: 22 Bilder, dann die Landung
  EK.spaeter(p,23,()=>{EK.welle(p,x,y,w1===0?66:78,12,w1===0?ST:WR,{kb:5});
   if(w3<0&&w2===0)salve(p,x,y,6,64,30,8,{kb:3});if(w3<0&&w2===1)EK.leg(p,'ekhand',x,y,74,3,SE,{kb:0,st:0}).n=60;
   if(w3===0)EK.leg(p,'eksiegel',x,y,92,24,KA,{kb:5,st:20});if(w3===1){EK.leg(p,'ekkralle',x,y,80,24,BE,{kb:7,st:20})}})},

 u(p,alt,e){const[w1,w2,w3]=e.w,a=p.aim;alt();const l=p.lu;if(!l||!p.luft)return;const x=l.x,y=l.y,T=l.T||40;
  if(w1===0)for(const s of[-1,1]){const X=x+cos(a+s*1.571)*58,Y=y+sin(a+s*1.571)*58/YS;EK.leg(p,'ekwache',X,Y,42,14,ST,{ur:'u',kb:4,st:20})}
  if(w1===1)EK.spaeter(p,T+3,()=>EK.leg(p,'ekdiener',x,y,94,13,WR,{ur:'u',kb:1,st:34}));
  if(w2===0)EK.spaeter(p,T+4,()=>salve(p,x,y,8,72,44,20,{ur:'u',kb:4}));
  if(w2===1)EK.spaeter(p,T+2,()=>{EK.leg(p,'ekhand',x,y,114,5,SE,{ur:'u',kb:0,st:0}).n=104});
  if(w3===0)EK.leg(p,'ekkrone',x,y,134,44,KA,{ur:'u',kb:3,st:44});
  if(w3===1)EK.spaeter(p,T+2,()=>EK.leg(p,'ekmaul',x,y,130,40,BE,{ur:'u',kb:0,st:30}))}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD}=AA,YS=1.25,PI2=Math.PI*2,cos=Math.cos,sin=Math.sin,hit=(q,o,R,d=q.d,x)=>AA.alle(q,R,m=>EK.tr(o,m,d,Object.assign({sx:q.x,sy:q.y},q.eo,x))),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 const zieh=(q,m,k)=>{if(m.boss||m.kvx===undefined)return;const dx=q.x-m.x,dy=q.y-m.y,L=Math.hypot(dx,dy*YS)||1;if(L>12){m.kvx=dx/L*k;m.kvy=dy/L*k}};
 const satt=(o,f)=>{if(o.down||!(o.hp<o.maxhp))return;o.hp=Math.min(o.maxhp,o.hp+o.maxhp*f);ev({k:'heal',x:r1(o.x),y:r1(o.y-30),c:'#7df4ff'})};
 UPD.a_ekwelle=(q,o,k)=>UPD.a_welle(q,o,k);
 for(const t of['eklanze','ekdolch','ekball','ekseele','eknacht','eklicht'])UPD['a_'+t]=(q,o,k)=>UPD.a_ekugel(q,o,k);
 UPD.a_ekbombe=(q,o,k)=>{if(k<=26){q.x+=q.vx;q.y+=q.vy;if(k===26){q.vx=q.vy=0;hit(q,o,q.r);laut(q,'heavy',2);AA.eis(q.x,q.y,q.r*.5)}}if(k>44)q.dead=true};
 UPD.a_eksiegel=(q,o,k)=>{if(k===15){hit(q,o,q.r);laut(q,'magic',2)}if(k>34)q.dead=true};
 UPD.a_ekkralle=(q,o,k)=>{if(k===3){hit(q,o,q.r);laut(q,'swing')}if(k>16)q.dead=true};
 // Zunge: trifft nach 5 Bildern, dann reisst sie das Ziel zu Eskaron
 UPD.a_ekzunge=(q,o,k)=>{const m=q.zi;q.x=o.x;q.y=o.y;if(m){if(!EK.lebt(m))q.zi=null;else{q.vx=m.x-q.x;q.vy=m.y-q.y;if(k===5){EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo));laut(m,'hit')}if(k>5&&k<17)zieh(q,m,Math.min(6,Math.hypot(q.vx,q.vy)*.11))}}if(k>20)q.dead=true};
 UPD.a_ekwache=(q,o,k)=>{if(k===44){hit(q,o,q.r);laut(q,'heavy',4);AA.eis(q.x,q.y,q.r*.5)}if(k>76)q.dead=true};
 UPD.a_ekdiener=(q,o,k)=>{if(k===26){hit(q,o,q.r);laut(q,'magic',4)}if(k>62)q.dead=true};
 // Haende aus dem Boden: greifen zu, halten fest und druecken
 UPD.a_ekhand=(q,o,k)=>{if(k===7){laut(q,'magic',4);AA.alle(q,q.r,m=>EK.halt(m,q.n-10))}if(k>7&&k%24===12)hit(q,o,q.r,q.d,{dt:true});if(k>q.n)q.dead=true};
 // Riesenkrone: faellt waehrend des Sprungs, schlaegt kurz nach der Landung ein, dann bricht sie auf
 UPD.a_ekkrone=(q,o,k)=>{if(k===54){hit(q,o,q.r);laut(q,'ult',12);laut(q,'heavy');AA.eis(q.x,q.y,q.r*.5)}if(k===96){hit(q,o,q.r,q.d*.5,{kb:7});laut(q,'magic',7)}if(k>118)q.dead=true};
 // Maul unter dem Feld: zieht alle herein, schnappt zu, dann platzt es
 UPD.a_ekmaul=(q,o,k)=>{if(k===1)laut(q,'roar',3);if(k<34&&k%3===0)for(const m of Wv.M)if(EK.lebt(m)&&dist(q,m)<q.r*1.15)zieh(q,m,2.9);if(k===34){hit(q,o,q.r);laut(q,'heavy',10);satt(o,.05)}if(k===54){hit(q,o,q.r,q.d*.6,{kb:10});laut(q,'ult',11)}if(k>80)q.dead=true};
 // Hofstaat und Seelenkreis haengen am stehenden Thron (q.th) und gehen mit ihm
 const amThron=q=>{const t=q.th;if(!t||t.dead||t.col===2){q.dead=true;return false}q.x=t.x;q.y=t.y;return true};
 UPD.a_ekhof=(q,o,k)=>{if(amThron(q)&&k%30===16)hit(q,o,q.r,q.d,{dt:true,st:4})};
 UPD.a_ekkreis=(q,o,k)=>{if(!amThron(q)||k%30!==18)return;const n=hit(q,o,q.r,q.d,{dt:true,st:0,kb:0});for(const m of Wv.M)if(EK.lebt(m)&&dist(q,m)<q.r)EK.brems(m,34);if(n)satt(o,.004*Math.min(4,n))};
 UPD.a_ekbiss=(q,o,k)=>{if(k===4){hit(q,o,q.r);laut(q,'hit',1)}if(k>18)q.dead=true};

 // ---------------------------------------------------------- WAS DER STEHENDE THRON JE FORM ZUSAETZLICH TUT. n0 = so viele Geschosse gab es vor seinem Schritt
 const bombe=EVOS.held(16).bombe,frei=(x,y)=>{try{return AA.frei(x,y)}catch(e){return false}};
 function thronE(q,o,k,n0){const E=o.evo,s=EVOS.stufe(E),w1=E[0],w2=s>1?E[1]:-1,w3=s>2?E[2]:-1;
  if(w1===0)for(const b of Wv.proj.slice(n0))if(b.t==='a_thronschuss'&&b.o===o.slot){const L=Math.hypot(b.vx,b.vy*YS)||1,nx=-b.vy*YS/L*6,ny=b.vx/L*6/YS,x=b.x,y=b.y;b.x+=nx;b.y+=ny;EK.spaeter(o,7,()=>AA.stelle(o,'thronschuss',x-nx,y-ny,6,{vx:b.vx,vy:b.vy,n:b.n,d:b.d*.45,k3:1,z:b.z,gerade:1,o1:Object.assign({evo:1},b.o1)}))}
  if(w1===1&&!q.evH){q.evH=1;EK.leg(o,'ekhof',q.x,q.y,58,4,'#ff3f5e',{ur:'s1',kb:1}).th=q}
  if(w2===0&&k%84===50){const L=EK.nah(o,q.x,q.y,190,3);for(let i=0;i<3&&L.length;i++){const m=L[i%L.length],j=i>=L.length?16:0;bombe(o,q.x,q.y,m.x+cos(i*2.1)*j,m.y+sin(i*2.1)*j,34,9,{kb:3})}}
  if(w2===1&&!q.evK){q.evK=1;EK.leg(o,'ekkreis',q.x,q.y,88,3,'#4fdcff',{ur:'s1'}).th=q}
  if(w3===0&&k%46===28){const L=EK.nah(o,q.x,q.y,210,3);if(L.length){const a0=Math.atan2((L[0].y-q.y)*YS,L[0].x-q.x);for(let i=0;i<8;i++){const m=i<L.length?L[i]:null,a=m?Math.atan2((m.y-q.y)*YS,m.x-q.x):a0+i*.785,b=EK.flug(o,'eklicht',a,190,6,8,9,'#ffc234',{ur:'s1',durch:1,ax:q.x+cos(a)*14,ay:q.y+sin(a)*14/YS});b.z=K3D.hAt(q.x,q.y)}laut(q,'magic')}}
  if(w3===1)bestie(q,o,k)}
 // Die Thronbestie laeuft selbst zum naechsten Monster (nie weiter als 260 von Eskaron weg), beisst und frisst Schwache. Schritt fuer Schritt nur ueber freien Boden
 function bestie(q,o,k){if(k<22){q.vx=q.vy=0;return}if(q.evB>0){q.evB--;q.vx*=.5;q.vy*=.5;return}
  const weit=dist(q,o)>260,m=weit?null:EK.nah(o,q.x,q.y,230,1)[0],z=m||(dist(q,o)>70?o:null);if(!z){q.vx=q.vy=0;return}
  const dx=z.x-q.x,dy=(z.y-q.y)*YS,L=Math.hypot(dx,dy)||1;
  if(m&&L<34){const b=EK.leg(o,'ekbiss',m.x,m.y,30,9,'#ff2f9e',{ur:'s1',kb:2,st:6});b.vx=dx/L*.01;b.vy=dy/L*.01;q.evB=30;if(!m.boss&&!m.el&&m.hp<m.maxhp*.12)EK.spaeter(o,5,()=>{if(EK.lebt(m)){EK.tr(o,m,150,{kb:0});satt(o,.02);ev({k:'num',x:r1(m.x),y:r1(m.y-56),v:'GEFRESSEN!',c:'#ff8ad0'})}});return}
  const v=2.1,vx=dx/L*v,vy=dy/L*v/YS;for(const[a,b]of[[vx,vy],[vx,0],[0,vy]])if((a||b)&&frei(q.x+a,q.y+b)){q.vx=a;q.vy=b;q.x+=a;q.y+=b;return}q.vx=q.vy=0}
 {const u0=UPD.a_thron;UPD.a_thron=(q,o,k)=>{const n0=Wv.proj.length,r=u0(q,o,k);if(o&&o.ci===16&&!o.down&&!q.dead&&EVOS.an()&&EVOS.stufe(o.evo)){if(q.col===2)return r;try{thronE(q,o,k,n0)}catch(e){if(!thronE.laut){thronE.laut=1;console.error('ESKARON Thron',e)}}}return r}}}
