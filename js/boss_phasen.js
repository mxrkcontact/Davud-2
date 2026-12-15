// Fallen Thrones - Boss-Phasen im Wellen-Modus: ab halbem Leben wuetend, schneller und mit eigenem Spezialangriff
// wellen.js ruft bossAI(m) auf, sobald es die Funktion gibt. Alles andere haengt sich am Dateiende von aussen ein.
// Die Angriffe sind Geschosse mit t='bp_...'. sendWaveSnap schickt davon t,x,y,vx,vy,age,r,col: Online-Gaeste sehen
// Vorwarnung und Treffer also ohne eigene Nachricht. vx/vy sind hier Masse oder Winkel (*100 bzw. *1000, weil der
// Schnappschuss auf eine Nachkommastelle rundet), r ist immer die Dauer der Vorwarnung in Bildern.
const BP=(()=>{
 const BY=.8,RED='255,48,90';           // BY: ein Bodenkreis ist 0.8 mal so hoch wie breit (passt genau zu dist())
 const DF=[{t:1.25,every:560,h:1/6},{t:1,every:430,h:1/4},{t:.9,every:350,h:1/3}]; // je Schwierigkeit: Laenge der Vorwarnung, Abstand der Spezialangriffe, Tempo-Zuschlag
 const alive=()=>Wv.P.filter(p=>p&&!p.down&&!p.gone),df=()=>DF[Wv.df??1],T0=n=>Math.round(n*df().t);
 const some=L=>L[Math.random()*L.length|0],name=m=>(MT[m.t].bn||MT[m.t].sn||MT[m.t].n).toUpperCase();
 // Phasen: SP[k].ph nennt die Lebens-Anteile, bei denen die naechste beginnt (ohne Angabe: eine bei der Haelfte). m.p2 = erreichte Phase.
 // SP[k].L ist eine Liste von Angriffen mit ab (ab welcher Phase), sie kommen reihum; SP[k].sofort: Spezialangriffe schon vor der ersten Wut
 const PH=k=>SP[k]&&SP[k].ph||[.5],stufe=m=>{const q=m.hp/m.maxhp;let n=0;for(const v of PH(m.t))if(q<=v)n++;return n};
 const raged=m=>!!(MT[m.t]&&MT[m.t].boss&&m.act!=='die'&&m.hp<=m.maxhp*PH(m.t)[0]);
 const naechster=m=>{const S=SP[m.t];if(!S.L)return S;const L=S.L.filter(a=>(a.ab||0)<=(m.p2||0));if(m.bpNeu){const a=L.find(a=>a===m.bpNeu);m.bpNeu=null;if(a)return a}m.bpI=((m.bpI??-1)+1)%L.length;return L[m.bpI]};
 const ART={};                          // weitere Angriffsarten: ART['bp_name']={upd(p,k),ground(p,k),top(p,k)}, k = Bilder seit dem Treffer (vorher negativ)
 const add=(m,t,o)=>Wv.proj.push(Object.assign({t,x:m.x,y:m.y,vx:0,vy:0,age:0,r:T0(60),o:-1,dmg:MT[m.t].dmg*m.dm*.9},o));
 // Im Team zielt ein Boss auf mehrere: einer sicher, die anderen meist, wenn sie weit genug weg stehen
 const ziele=()=>{const Z=[];for(const p of alive().sort(()=>Math.random()-.5))if(!Z.length||Math.random()<.65&&Z.every(q=>dist(p,q)>60))Z.push(p);return Z};
 const mid=()=>(ARENA.y0+ARENA.y1)/2;

 // ---------------------------------------------------------- SPEZIALANGRIFFE (n Name, d Dauer ohne normale Angriffe, f(m) Start, s{Bild:f} spaetere Schuebe)
 const SP={
  // Kraken: Tentakel schlagen in jede zweite Bahn, danach in die anderen
  kraken:{n:'TENTAKELWALD',d:150,f:m=>bahnen(m,0),s:{66:m=>bahnen(m,1)}},
  // Leviathan: zwei Wasserwaende laufen ueber das ganze Feld, jede hat eine Luecke
  levia:{n:'FLUTWELLE',d:190,f:m=>welle(m,Math.random()<.5?1:-1),s:{80:m=>welle(m,-m.bpS)}},
  // Magmatitan: Spalten strahlen vom Titan aus, der zweite Schub trifft die Zwischenraeume
  magmatitan:{n:'LAVASPALTEN',d:150,f:m=>{const p=some(alive());m.bpA=Math.atan2((p.y-m.y)*1.25,p.x-m.x);spalten(m,0)},s:{78:m=>spalten(m,.21)}},
  // Ignaroth: Feuer fegt nacheinander durch drei waagerechte Bahnen
  ignaroth:{n:'FEUERSCHNEISE',d:200,f:m=>feuer(m),s:{66:m=>feuer(m),132:m=>feuer(m)}},
  // Frostriese: drei Stampfer, jeder schickt einen Ring aus Eiszapfen mit einer Luecke los
  frostriese:{n:'FROSTBEBEN',d:200,f:m=>{const p=some(alive());m.bpA=Math.atan2((p.y-m.y)*1.25,p.x-m.x)+rnd(-.5,.5);ring(m)},s:{48:m=>ring(m),96:m=>ring(m)}},
  // Eiswyrm: Gletscherbrocken fallen auf die Helden und zerspringen in Splitter
  eiswyrm:{n:'GLETSCHERSTURZ',d:170,f:m=>brocken(m),s:{30:m=>brocken(m),60:m=>brocken(m)}},
  // Arachna: klebrige Netze bremsen, kurz darauf sticht sie genau dort zu
  arachna:{n:'TODESNETZ',d:170,f:m=>{const L=alive();for(let i=0;i<3;i++){const p=L[i%L.length],k=i<L.length?0:1;add(m,'bp_netz',{x:clamp(p.x+k*rnd(-90,90),40,440),y:clamp(p.y+k*rnd(-60,60),ARENA.y0+12,ARENA.y1-6),vx:38,r:T0(55)})}}},
  // Lichkoenig: ein Kreuz aus Seelenstrahlen dreht sich langsam um die Feldmitte
  lich:{n:'SEELENKREUZ',d:250,f:m=>{const p=some(alive()),a=Math.atan2((p.y-185)*1.25,p.x-240)+Math.PI/4;add(m,'bp_kreuz',{x:240,y:185,vx:Math.random()<.5?9:-9,vy:Math.round(a*100),r:T0(70),dmg:MT[m.t].dmg*m.dm*.45})}}};
 function bahnen(m,k){const w=(ARENA.x1-ARENA.x0)/7;for(let i=k;i<7;i+=2)add(m,'bp_feld',{x:ARENA.x0+w*(i+.5),y:mid(),vx:w/2-1,vy:(ARENA.y1-ARENA.y0)/2})}
 function welle(m,s){m.bpS=s;const p=some(alive());add(m,'bp_welle',{x:s>0?ARENA.x0:ARENA.x1,y:clamp(p.y+rnd(-50,50),ARENA.y0+28,ARENA.y1-28),vx:s*2.6,vy:28,r:T0(62),hs:[]})}
 function spalten(m,off){for(let i=-3;i<=3;i++){const a=m.bpA+off+i*.42;if(Math.sin(a)<-.25)continue;add(m,'bp_spalt',{x:m.x,y:m.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300*BY,r:T0(55)})}}
 function feuer(m){const h=(ARENA.y1-ARENA.y0)/3,p=some(alive());if(!p)return;const i=clamp(Math.floor((p.y-ARENA.y0)/h),0,2);add(m,'bp_bahn',{x:240,y:ARENA.y0+h*(i+.5),vx:(ARENA.x1-ARENA.x0)/2,vy:h/2-1,col:m.x<240?1:-1,dmg:MT[m.t].dmg*m.dm*.72})}
 function ring(m){add(m,'bp_ring',{vx:Math.round(m.bpA*100),vy:48,r:T0(55),hs:[]});m.bpA+=rnd(.25,.5)*(Math.random()<.5?-1:1);if(Math.sin(m.bpA)<.35)m.bpA=Math.PI/2+rnd(-.6,.6)}
 function brocken(m){for(const p of ziele())add(m,'bp_eis',{x:clamp(p.x,30,450),y:p.y,vx:34})}

 // ---------------------------------------------------------- VERHALTEN
 const oldAI=m=>(MT[m.t].ai==='beam'||m.t==='levia'?leviAI:krakenAI)(m);
 function wut(m){const V=Wv,S=SP[m.t];m.p2=Math.max(1,stufe(m));const neu=S.L?S.L.find(a=>(a.ab||0)===m.p2):S;m.bpNeu=S.L?neu:null;m.bm=0;m.bpW=T0(80);m.bpC=m.bpW+60;m.bpT=-1;V.proj=V.proj.filter(p=>!(p.t==='slam'&&p.o===-1));
  add(m,'bp_wut',{r:110,dmg:0});V.banner=name(m)+(m.p2>1?' GIBT ALLES':' WIRD WUETEND');V.bsub=neu?'NEUER ANGRIFF: '+neu.n:'';
  ev({k:'sfx',s:'roar'});ev({k:'sfx',s:'ko'});ev({k:'shake',v:14});ev({k:'puff',x:m.x,y:m.y-40,c:MT[m.t].bar||'#ff3050',n:60});ev({k:'ring',x:m.x,y:m.y,r:120,c:'#ff3050'});ev({k:'ring',x:m.x,y:m.y,r:70,c:MT[m.t].bar||'#ffffff'});ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'dust',x:m.x,y:m.y,d:-1})}
 function ai(m){const V=Wv,S=SP[m.t];if(!S)return oldAI(m);
  if(stufe(m)>(m.p2|0))wut(m);else if(!m.p2&&!S.sofort)return oldAI(m);
  if(m.bpC===undefined){m.bpC=200;m.bpT=-1;m.bpW=0}
  if(m.bpW>0){if(--m.bpW%26===13){ev({k:'shake',v:6});ev({k:'sfx',s:'roar'})}return}
  if(m.bpT>=0){if(!alive().length)return;const A=m.bpG||S;m.bpT++;if(A.s&&A.s[m.bpT]){A.s[m.bpT](m);ev({k:'sfx',s:'magic'})}if(m.bpT>=Math.round(A.d*Math.max(1,df().t))){m.bpT=-1;m.bpC=Math.round(df().every*(m.p2>1?.8:m.p2||!S.sofort?1:1.15));m.cd=Math.max(m.cd,40)}return}
  if(--m.bpC<=0&&!m.bm&&alive().length){const A=m.bpG=naechster(m);m.bpT=0;A.f(m);ev({k:'num',x:m.x,y:m.y-MT[m.t].h*.6,v:A.n+'!',c:'#ff6080',b:true});ev({k:'sfx',s:'roar'});return}
  oldAI(m);if(!m.p2)return;m.bpQ=(m.bpQ||0)+df().h*(m.p2>1?1.4:1);if(m.bpQ>=1){m.bpQ--;if(!m.bm)m.cd--;m.sumT++}                       // wuetend: etwas schnellere Schlaege und Rufe
  if(!m.bm)m.x=clamp(m.x+(MT[m.t].ai==='beam'||m.t==='levia'?(m.dir||0)*.25:m.f*.15),110,370)}

 // ---------------------------------------------------------- TREFFER (laeuft nach updWProj, das schon age hochzaehlt)
 const hurt=(p,hit,k=1)=>{GEFAHR=p.t;for(const q of Wv.P)if(q&&!q.down&&!q.gone&&hit(q))hurtP(q,p.dmg*k,null);GEFAHR=''};
 const tower=(p,hit)=>{for(const t of Wv.tw)if(hit(t))t.hp-=p.dmg};
 const spaltHit=p=>q=>{const ax=q.x-p.x,ay=(q.y-p.y)*1.25,bx=p.vx,by=p.vy*1.25,L=Math.hypot(bx,by),u=(ax*bx+ay*by)/(L*L);return u>.03&&u<1&&Math.abs(ax*by-ay*bx)/L<4+9*u};
 const wa=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const ringR=p=>(p.age-p.r)*2.4,kreuzA=p=>p.vy/100+Math.max(0,p.age-p.r)*p.vx/1000;
 function upd(p){const V=Wv,k=p.age-p.r;
  switch(p.t){
  case'bp_wut':if(p.age>=p.r){p.dead=true;if(/ (WIRD WUETEND|GIBT ALLES)$/.test(V.banner)){V.banner='';V.bsub=''}}return;
  case'bp_feld':{const h=q=>Math.abs(q.x-p.x)<p.vx;if(k===0){hurt(p,h);tower(p,h);boom(p.x,p.y+30,0);boom(p.x,p.y-40,1)}if(k>18)p.dead=true;return}
  case'bp_bahn':{const h=q=>Math.abs(q.y-p.y)<p.vy;if(k===0){hurt(p,h);tower(p,h);ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'})}else if(k>0&&k<30&&k%12===0)hurt(p,h,.2);if(k>36)p.dead=true;return}
  case'bp_welle':if(k<0)return;if(k===0)ev({k:'sfx',s:'heavy'});p.x+=p.vx;hurt(p,q=>!p.hs.includes(q.slot)&&Math.abs(q.x-p.x)<9&&Math.abs(q.y-p.y)>p.vy&&!(q.inv>0)&&p.hs.push(q.slot));
   if(p.x<ARENA.x0-12||p.x>ARENA.x1+12)p.dead=true;return;
  case'bp_spalt':{const h=spaltHit(p);if(k===0){hurt(p,h);tower(p,h);ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'});for(const u of[.3,.6])ev({k:'puff',x:p.x+p.vx*u,y:p.y+p.vy*u,c:'#ff8a30',n:8})}else if(k>0&&k<40&&k%14===0)hurt(p,h,.35);if(k>44)p.dead=true;return}
  case'bp_ring':{if(k<0)return;if(k===0){ev({k:'shake',v:7});ev({k:'sfx',s:'heavy'});ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1})}const R=ringR(p);
   hurt(p,q=>!p.hs.includes(q.slot)&&Math.abs(dist(p,q)-R)<8&&Math.abs(wa(Math.atan2((q.y-p.y)*1.25,q.x-p.x)-p.vx/100))>p.vy/100&&!(q.inv>0)&&p.hs.push(q.slot));if(R>340)p.dead=true;return}
  case'bp_eis':{const h=q=>dist(p,q)<p.vx;if(k===0){hurt(p,h);tower(p,h);boom(p.x,p.y,0);ev({k:'puff',x:p.x,y:p.y-8,c:'#dff6ff',n:26});ev({k:'sfx',s:'freeze'});const a0=Math.random()*6.28;
    for(let i=0;i<6;i++){const a=a0+i*Math.PI/3;V.proj.push({t:'wball',x:p.x+Math.cos(a)*18,y:p.y+Math.sin(a)*14,vx:Math.cos(a)*1.7,vy:Math.sin(a)*1.36,dmg:p.dmg*.4,o:-1,age:110,src:-1,col:'#bff4ff'})}}if(k>20)p.dead=true;return}
  case'bp_netz':{const h=q=>dist(p,q)<p.vx;if(k>=0&&k<90)for(const q of V.P)if(q&&!q.down&&!q.gone){if(q.bpF===V.frame)continue;if(h(q)&&!(q.dash>0)&&!q.rush&&q.bpG===V.frame-1){q.x=lerp(q.bpX,q.x,.6);q.y=lerp(q.bpY,q.y,.6);q.bpF=V.frame}}
   if(k>=0)p.last=1;if(k===0)ev({k:'sfx',s:'summon'});if(k===90){hurt(p,h,1.15);tower(p,h);boom(p.x,p.y,0);ev({k:'puff',x:p.x,y:p.y-8,c:'#9aff6a',n:16})}if(k>106)p.dead=true;return}
  case'bp_kreuz':{if(k===0){ev({k:'shake',v:6});ev({k:'sfx',s:'ult'})}if(k>=0&&k<180){const a=kreuzA(p),c=Math.cos(a),s=Math.sin(a);hurt(p,q=>{const x=q.x-p.x,y=(q.y-p.y)*1.25;return Math.min(Math.abs(x*s-y*c),Math.abs(x*c+y*s))<8})}if(k>192)p.dead=true;return}
  default:if(ART[p.t])ART[p.t].upd(p,k)}}
 function boom(x,y,i){ev({k:'dust',x,y,d:1});ev({k:'dust',x,y,d:-1});if(!i){ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'})}}
 function after(){const V=Wv;if(!V||V.arena)return;let n=0;for(const p of V.proj)if(p.t.startsWith('bp_')){n++;upd(p)}
  if(!n)return;if(!V.M.some(m=>MT[m.t].boss&&m.act!=='die'))for(const p of V.proj)if(p.t.startsWith('bp_')&&!p.kw){if(p.t==='bp_wut')p.age=p.r,upd(p);p.dead=true} // Boss tot: alles Angekuendigte verfaellt
  for(const q of V.P)if(q){q.bpX=q.x;q.bpY=q.y;q.bpG=V.frame}V.proj=V.proj.filter(p=>!p.dead)}

 // ---------------------------------------------------------- ZEICHNEN: Boden (unter den Figuren)
 const q01=p=>clamp(p.age/p.r,0,1);
 // Warnflaeche: Umriss sofort, die Fuellung waechst bis zum Treffer
 let UR=0;const NURRAND=new Set(['bp_feld','bp_bahn','bp_spalt','bp_eis','bp_netz']);   // UR: nur der Rand, noch einmal ueber den Figuren (ueberblick.js)
 const rand=p=>{if(!NURRAND.has(p.t))return;UR=1;try{ground(p)}finally{UR=0}};
 function warn(p,path,grow){if(UR){ctx.save();ctx.beginPath();path();ctx.strokeStyle=`rgba(${RED},${.5+.25*Math.sin(tick*.35)})`;ctx.lineWidth=1.3;ctx.stroke();ctx.restore();return}const q=q01(p),b=.5+.5*Math.sin(tick*.35);ctx.save();ctx.beginPath();path();ctx.fillStyle=`rgba(${RED},${.1+.08*b})`;ctx.fill();ctx.strokeStyle=`rgba(${RED},${.65+.3*b})`;ctx.lineWidth=1.6;ctx.stroke();ctx.beginPath();grow(q);ctx.fillStyle=`rgba(${RED},.24)`;ctx.fill();ctx.restore()}
 const circle=(p,R)=>ctx.ellipse(p.x,p.y,Math.max(.5,R),Math.max(.5,R*BY),0,0,7);
 const spaltP=(p,w)=>{const L=Math.hypot(p.vx,p.vy*1.25),nx=-p.vy*1.25/L,ny=p.vx/L*BY;ctx.moveTo(p.x+p.vx*.03+nx*4*w,p.y+p.vy*.03+ny*4*w);ctx.lineTo(p.x+p.vx+nx*13*w,p.y+p.vy+ny*13*w);ctx.lineTo(p.x+p.vx-nx*13*w,p.y+p.vy-ny*13*w);ctx.lineTo(p.x+p.vx*.03-nx*4*w,p.y+p.vy*.03-ny*4*w);ctx.closePath()};
 const clipA=()=>{ctx.beginPath();ctx.rect(ARENA.x0-8,ARENA.y0-6,ARENA.x1-ARENA.x0+16,ARENA.y1-ARENA.y0+12);ctx.clip()};
 function ground(p){const k=p.age-p.r;ctx.save();switch(p.t){
  case'bp_wut':{const q=q01(p);for(let i=0;i<3;i++){const u=(q*2.2+i/3)%1;ctx.globalAlpha=(1-u)*.7*(1-q*.6);ctx.strokeStyle=i%2?'#ffb0a0':'#ff3050';ctx.lineWidth=3;ctx.beginPath();circle(p,30+u*170);ctx.stroke()}break}
  case'bp_feld':case'bp_bahn':if(k<0)warn(p,()=>ctx.rect(p.x-p.vx,p.y-p.vy,p.vx*2,p.vy*2),q=>p.t==='bp_feld'?ctx.rect(p.x-p.vx*q,p.y-p.vy,p.vx*2*q,p.vy*2):ctx.rect(p.col>0?p.x-p.vx:p.x+p.vx-p.vx*2*q,p.y-p.vy,p.vx*2*q,p.vy*2));
   else if(p.t==='bp_bahn'){ctx.globalAlpha=clamp((36-k)/10,0,1);ctx.fillStyle='rgba(120,26,6,.55)';ctx.fillRect(p.x-p.vx,p.y-p.vy,p.vx*2,p.vy*2);ctx.fillStyle='rgba(255,110,20,.28)';ctx.fillRect(p.x-p.vx,p.y-p.vy*.6,p.vx*2,p.vy*1.2)}break;
  case'bp_welle':{clipA();const s=Math.sign(p.vx),a=p.y-p.vy,b=p.y+p.vy;if(k<0){const q=q01(p),u=.5+.5*Math.sin(tick*.35);for(const[y0,y1]of[[ARENA.y0,a],[b,ARENA.y1]]){if(y1-y0<2)continue;ctx.fillStyle=`rgba(${RED},${.1+.07*u})`;ctx.fillRect(ARENA.x0,y0,ARENA.x1-ARENA.x0,y1-y0);
     ctx.fillStyle=`rgba(${RED},.4)`;for(let i=0;i<9;i++){const x=p.x+s*(((i/9+tick*.006)%1)*440),y=(y0+y1)/2;poly(ctx,[{x:x-s*5,y:y-7},{x:x+s*5,y},{x:x-s*5,y:y+7}],`rgba(${RED},${.25+.3*q})`)}}}
    ctx.globalAlpha=k<0?1:.55;ctx.strokeStyle='#8dffc0';ctx.lineWidth=1.5;ctx.setLineDash([6,4]);const x0=s>0?Math.max(ARENA.x0,p.x):ARENA.x0,w=s>0?ARENA.x1-x0:Math.min(ARENA.x1,p.x)-ARENA.x0;ctx.fillStyle='rgba(120,255,190,.12)';ctx.fillRect(x0,a,w,p.vy*2);ctx.strokeRect(x0,a,w,p.vy*2);ctx.setLineDash([]);break}
  case'bp_spalt':clipA();if(k<0)warn(p,()=>spaltP(p,1),q=>spaltP(p,q));else{ctx.globalAlpha=clamp((44-k)/12,0,1);ctx.beginPath();spaltP(p,1);ctx.fillStyle='#3a0c04';ctx.fill();ctx.beginPath();spaltP(p,.7);ctx.fillStyle='#ff5a14';ctx.fill();ctx.beginPath();spaltP(p,.32);ctx.fillStyle='#ffe08a';ctx.fill()}break;
  case'bp_ring':{clipA();const g=p.vx/100,h=p.vy/100,px=(a,R)=>[p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY];
   if(k<130){ctx.fillStyle='rgba(120,255,190,.1)';ctx.strokeStyle='#8dffc0';ctx.lineWidth=1.3;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(p.x,p.y);for(let i=0;i<=8;i++)ctx.lineTo(...px(g-h+i/8*2*h,340));ctx.closePath();ctx.fill();ctx.stroke();ctx.setLineDash([])}
   if(k<0){const q=q01(p);for(let i=1;i<=4;i++){ctx.strokeStyle=`rgba(${RED},${(.25+.6*q)*(1.1-i*.2)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y,i*24*(.6+.4*q),i*24*(.6+.4*q)*BY,0,g+h,g-h+Math.PI*2);ctx.stroke()}}break}
  case'bp_eis':if(k<0){warn(p,()=>circle(p,p.vx),q=>circle(p,p.vx*q));ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();circle(p,p.vx*.5*q01(p));ctx.fill()}else{ctx.globalAlpha=clamp(1-k/20,0,1);ctx.beginPath();circle(p,p.vx*(1+k*.02));ctx.fillStyle='rgba(210,244,255,.5)';ctx.fill()}break;
  case'bp_netz':{const R=p.vx;if(k<0)warn(p,()=>circle(p,R),q=>circle(p,R*q));else{const al=k>90?clamp((106-k)/16,0,1):clamp(k/8,0,1);ctx.globalAlpha=al*.85;ctx.strokeStyle='#e8f0e0';ctx.lineWidth=1.1;ctx.beginPath();for(let i=0;i<9;i++){const a=i*.698;ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY)}
     for(const f of[.33,.62,.95])for(let i=0;i<=9;i++){const a=i*.698,x=p.x+Math.cos(a)*R*f,y=p.y+Math.sin(a)*R*f*BY;if(!i)ctx.moveTo(x,y);else{const b=a-.349;ctx.quadraticCurveTo(p.x+Math.cos(b)*R*f*.84,p.y+Math.sin(b)*R*f*BY*.84,x,y)}}ctx.stroke();
     if(k>35&&k<90){const q=(k-35)/55;ctx.globalAlpha=1;ctx.strokeStyle=`rgba(${RED},.9)`;ctx.lineWidth=1.6;ctx.beginPath();circle(p,R);ctx.stroke();ctx.beginPath();circle(p,R*q);ctx.fillStyle=`rgba(${RED},.28)`;ctx.fill()}}break}
  case'bp_kreuz':{clipA();const a=kreuzA(p),q=q01(p),on=k>=0,f=on?clamp((192-k)/12,0,1):1;ctx.globalAlpha=f;for(let i=0;i<4;i++){const b=a+i*Math.PI/2,e={x:p.x+Math.cos(b)*300,y:p.y+Math.sin(b)*300*BY};if(!on){Lp(ctx,p,e,16*q+1,`rgba(${RED},.2)`);Lp(ctx,p,e,1.4,`rgba(${RED},${.5+.4*Math.sin(tick*.4)})`)}
      else{const F=p.col==='feuer';Lp(ctx,p,e,18,F?'rgba(220,50,10,.4)':'rgba(110,40,220,.35)');Lp(ctx,p,e,11,F?'rgba(255,130,30,.7)':'rgba(176,96,255,.6)');Lp(ctx,p,e,4+Math.random()*2,F?'#fff0b0':'#f0e0ff')}}
    if(k<150){const s=Math.sign(p.vx);ctx.strokeStyle='#ffd0e0';ctx.lineWidth=1.5;for(let i=0;i<4;i++){const b=a+i*Math.PI/2+s*.2;ctx.beginPath();ctx.ellipse(p.x,p.y,44,44*BY,0,s>0?b:b-.5,s>0?b+.5:b);ctx.stroke();const t=b+s*.5,x=p.x+Math.cos(t)*44,y=p.y+Math.sin(t)*44*BY;circ(ctx,x,y,2.4,'#ffd0e0')}}break}
  default:if(ART[p.t]&&ART[p.t].ground)ART[p.t].ground(p,k)}
  ctx.restore()}
 // ---------------------------------------------------------- ZEICHNEN: Aufragendes (ueber den Figuren)
 const flame=(x,y,h,i)=>{const s=Math.sin(tick*.4+i*1.9)*2;poly(ctx,[{x:x-5,y},{x:x-3+s,y:y-h*.5},{x:x+s*1.5,y:y-h},{x:x+3+s*.5,y:y-h*.45},{x:x+5,y}],'#ff5a14');poly(ctx,[{x:x-2.6,y},{x:x+s*.8,y:y-h*.6},{x:x+2.6,y}],'#ffd060')};
 const zapfen=(x,y,h)=>{poly(ctx,[{x:x-4,y:y+1},{x:x-.5,y:y-h},{x:x+4,y:y+1}],'#7ab8dc');poly(ctx,[{x:x-1,y:y+1},{x:x-.5,y:y-h},{x:x+4,y:y+1}],'#e4f8ff')};
 function top(p){const k=p.age-p.r;ctx.save();switch(p.t){
  case'bp_feld':if(k>=0){const c=SLAMC[0],q=clamp(k/18,0,1);ctx.globalAlpha=1-q*q;for(let i=0;i<3;i++){const y=p.y-p.vy+26+i*52,x=p.x,s=i%2?-1:1;ell(ctx,x,y,28*(1+q*.4),11,'rgba(200,230,255,.35)');sline(ctx,16,OUT,x-s*26,y-96,x-s*18,y-34,x+s*4,y);sline(ctx,13,c[0],x-s*26,y-96,x-s*18,y-34,x+s*4,y);sline(ctx,6,c[1],x-s*27,y-96,x-s*20,y-36,x+s*2,y-2);for(let j=0;j<4;j++)circ(ctx,x-s*(15-j*5),y-28+j*8,1.8,'#f0b8d8')}}
   else if(p.age>p.r-16){const c=SLAMC[0],u=(p.age-p.r+16)/16;ctx.globalAlpha=u*.8;for(let i=0;i<3;i++){const y=p.y-p.vy+26+i*52,s=i%2?-1:1;sline(ctx,11,c[0],p.x-s*30,y-130,p.x-s*34,y-90,p.x-s*20,y-70)}}break;
  case'bp_bahn':if(k>=0){ctx.globalAlpha=clamp((36-k)/8,0,1);const n=26,w=p.vx*2/n;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const u=p.col>0?i/n:1-i/n;if(k<8&&u>k/8)continue;flame(p.x-p.vx+w*(i+.5)+(r?w/2:0),p.y+(r?p.vy*.75:-p.vy*.1),(r?22:18)+Math.sin(i*2.3+tick*.2)*5,i+r*7)}}break;
  case'bp_welle':if(k>=0){const s=Math.sign(p.vx);for(const[y0,y1]of[[ARENA.y0-4,p.y-p.vy],[p.y+p.vy,ARENA.y1+6]]){if(y1-y0<3)continue;for(let y=y0;y<y1;y+=7){const h=30+Math.sin(y*.3+tick*.3)*4,x=p.x;ctx.globalAlpha=.82;poly(ctx,[{x:x-s*20,y:y+4},{x:x-s*8,y:y-h*.7},{x:x+s*5,y:y-h},{x:x+s*12,y:y-h*.72},{x:x+s*4,y:y-h*.6},{x:x+s*7,y:y+4}],y%14<7?'#1c6a94':'#2a86b0');ctx.globalAlpha=.95;circ(ctx,x+s*8,y-h*.86,3.4,'#e8fbff')}}}break;
  case'bp_spalt':if(k>=0){clipA();ctx.globalAlpha=clamp((44-k)/10,0,1);for(let i=1;i<9;i++){const u=i/9;flame(p.x+p.vx*u,p.y+p.vy*u+3,10+14*u*(k<10?k/10:1),i)}}break;
  case'bp_ring':if(k>=0){const R=ringR(p),g=p.vx/100,h=p.vy/100,n=clamp(Math.round(R/3.2),8,70);for(let i=0;i<=n;i++){const a=g+h+i/n*(Math.PI*2-2*h),x=p.x+Math.cos(a)*R,y=p.y+Math.sin(a)*R*BY;if(y<ARENA.y0-6||y>ARENA.y1+8||x<ARENA.x0-10||x>ARENA.x1+10)continue;zapfen(x,y,14+(i%3)*5)}}break;
  case'bp_eis':if(k<0&&p.age>p.r-26){const u=(p.r-p.age)/26,x=p.x+u*40,y=p.y-14-u*190;circ(ctx,x,y,16,'rgba(190,240,255,.3)');poly(ctx,[{x:x-12,y:y-4},{x:x-5,y:y-15},{x:x+8,y:y-13},{x:x+13,y:y},{x:x+4,y:y+14},{x:x-8,y:y+10}],'#8ccbe8');poly(ctx,[{x:x-5,y:y-15},{x:x+8,y:y-13},{x:x+1,y:y+1},{x:x-12,y:y-4}],'#e8faff')}else if(k>=0){ctx.globalAlpha=1-k/20;for(let i=0;i<7;i++){const a=i*.9;zapfen(p.x+Math.cos(a)*18,p.y+Math.sin(a)*13,20-k*.6)}}break;
  case'bp_netz':if(k>82){const q=clamp((k-82)/8,0,1);ctx.globalAlpha=clamp((106-k)/14,0,1);for(const s of[-1,0,1]){const x=p.x+s*15,y=p.y+(s?4:-6),u=(1-q)*70;sline(ctx,7,'#0c0a06',x+s*26+8,y-110-u,x+s*20+6,y-46-u,x,y-u);sline(ctx,3.4,'#3a3226',x+s*26+8,y-110-u,x+s*20+6,y-46-u,x,y-u)}}break;
  case'bp_kreuz':{const r=7+4*q01(p)+Math.sin(tick*.2)*1.5,y=p.y-10;const F=p.col==='feuer';circ(ctx,p.x,y,r*2.4,F?'rgba(255,110,30,.3)':'rgba(150,70,255,.25)');circ(ctx,p.x,y,r,F?'#ff8a20':'#b060ff');circ(ctx,p.x,y,r*.5,'#fff');break}
  default:if(ART[p.t]&&ART[p.t].top)ART[p.t].top(p,k)}
  ctx.restore()}
 // Wut-Zeichen am Boss (haengt nur am Leben, gilt also auch beim Online-Gast)
 function glut(m){const T=MT[m.t],u=.5+.5*Math.sin(tick*.18);ctx.save();hdGlow(m.x,m.y-T.h*.45,T.h*.75,'255,60,40',.28+.16*u,1.1);
  for(let i=0;i<14;i++){const a=i*.7+tick*.03,v=(tick*.02+i*.37)%1,x=m.x+Math.cos(a)*(T.r+18),y=m.y+Math.sin(a)*(T.r+18)*.4-v*T.h*.8;ctx.globalAlpha=1-v;ctx.fillStyle=i%2?'#ff5060':'#ffb080';ctx.fillRect(x,y,2,4)}ctx.restore()}
 function balken(k,x,y,w){ctx.fillStyle='#fff';for(const v of PH(k.t)){ctx.fillRect(x-.5+w*v,y,1,2.5);ctx.fillRect(x-.5+w*v,y+8.5,1,2.5)}}   // Phasen-Marken, gemalt von BLICK.leiste
 return{ai,after,upd,ground,rand,top,glut,balken,raged,stufe,SP,ART,H:{add,alive,some,ziele,T0,df,mid,hurt,tower,boom,warn,circle,clipA,flame,zapfen,q01,BY,RED},start(m,i){m.p2||wut(m);m.bpW=0;m.bm=0;m.bpT=0;const S=SP[m.t],A=m.bpG=S.L?S.L[i||0]:S;A.f(m)}}})();
function bossAI(m){BP.ai(m)}
// ---------------------------------------------------------- VON AUSSEN EINGEHAENGT
{const u0=updWProj;updWProj=function(){u0();BP.after()};
 const d0=drawWProj;drawWProj=function(p){p.t.startsWith('bp_')?BP.top(p):d0(p)};
 const a0=arenaFX;arenaFX=function(){a0();if(scene==='waves'&&Wv&&!Wv.arena)for(const p of Wv.proj)if(p.t.startsWith('bp_'))BP.ground(p)};
 const m0=drawMon;drawMon=function(m){if(BP.raged(m))BP.glut(m);m0(m)};
}
