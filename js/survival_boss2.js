// Fallen Thrones - SURVIVAL: die starken Bosse der Wellen 10 und 15 (danach alle 15 Wellen wieder). Spielregel, rechnet nur der Host
// =====================================================================================
// Welle 10: ABGRUNDSCHLANGE (Atlantis), LAVADRACHE (Magma), der haerteste Kampf, drei Phasen. Welle 15: TIEFENKOENIGIN, SCHMIEDEKOLOSS, zwei Phasen. Welle 5, 20, 35 ... bleiben Kraken und Titan.
// Jeder Schlag haengt an seinem Warnzeichen: das Zeichen traegt Dauer und Form im Schnappschuss (Gaeste sehen dasselbe), laeuft es ab, trifft er genau diese Flaeche.
// Sichtbar fuer Gaeste: act, at, ma, wut, hp (Bruch). Figuren: monster3d_boss2.js. Effekte: effekte3d_boss2.js. Ohne 3D malen die flachen Bilder unten.
const BOSS2=(()=>{
 if(typeof MON==='undefined'||!MON.innen||typeof BOSSE==='undefined'||typeof SURV==='undefined')return null;
 // ---------------------------------------------------------- ZAHLEN. Gerechnet am Kraken (hp 3300, dm 40): Welle 10 = 2,2 x Leben und 1,4 x Schaden, Welle 15 = 1,4 x und 1,15 x. Das Wachstum je Welle kommt wie immer aus SWEL.faktor
 // cd: Pause zwischen zwei Angriffen je Phase. ab: Phasenwechsel bei diesem Anteil Leben. zug: Reihenfolge der Angriffe je Phase
 const ZAHL={
  schlange:{n:'ABGRUNDSCHLANGE',welt:0,platz:1,hp:7260,dm:56,sp:.66,r:30,cd:[66,52,40],ab:[.66,.33],zug:[['a1','a2','a3','a4'],['a1','a3','a2','a4'],['a5','a1','a3','a2','a4']]},
  drache:{n:'LAVADRACHE',welt:1,platz:1,hp:7260,dm:56,sp:.6,r:30,cd:[66,52,40],ab:[.66,.33],zug:[['a1','a2','a4','a3'],['a5','a1','a3','a4','a2'],['a6','a1','a2','a4','a3','a5']]},
  koenigin:{n:'TIEFENKOENIGIN',welt:0,platz:2,hp:4620,dm:46,sp:.74,r:26,cd:[62,46],ab:[.5],zug:[['a1','a2','a3','a4'],['a5','a1','a3','a2','a4']],abst:120},
  koloss:{n:'SCHMIEDEKOLOSS',welt:1,platz:2,hp:4620,dm:46,sp:.5,r:30,cd:[64,48],ab:[.5],zug:[['a1','a4','a2','a3'],['a5','a1','a3','a4','a2']]}};
 const TOT=130,BRUELL=54,YS=1.25,R=Math.round,{alleZiele,slotVon,eben,LA}=MON.innen,{geh,blick,abst}=MON,ev=o=>SURV.ev(o),cos=Math.cos,sin=Math.sin,TAU=Math.PI*2;
 for(const k in ZAHL){const Z=ZAHL[k];Object.defineProperty(MON.W,k,{enumerable:false,configurable:true,value:{n:Z.n,fig:k,hp:Z.hp,dm:Z.dm,sp:Z.sp,r:Z.r,art:'boss',reich:30,ws:34,wr:20,cd:Z.cd[0],gold:80,tot:TOT,schwer:true,boss:true,b2:Z,zu:m=>ZU.has(m.ma)}})}   // nicht aufzaehlbar: die kurze Monsterform im Netz hat nur 31 Plaetze, Bosse gehen in der langen
 const ZU=new Set(['unten','lauer','ring','oben','sturz']);   // unter der Erde oder hoch am Himmel: nicht zu treffen, immer nur kurz
 const ist=m=>!!(m&&ZAHL[m.art]);
 // Welcher Boss kommt: Welle 5 der alte, 10 der starke, 15 der mittlere, dann von vorn. Ohne Welle der alte (Film, Lexikon, Gegner schicken)
 const NAMEN=[[],[]];for(const k in ZAHL)NAMEN[ZAHL[k].welt][ZAHL[k].platz]=k;
 {const b0=MON.boss;MON.boss=(w,n)=>{const i=n>0?(Math.floor(n/5)-1+3)%3:0;return i&&(NAMEN[w]||NAMEN[0])[i]||b0(w)}}

 // ---------------------------------------------------------- HELFER
 const eins=(q)=>{Wv.proj.push(q);return q},neu=(m,t,x,y,o)=>eins(Object.assign({t,x,y,vx:0,vy:0,r:0,o:slotVon(m.ziel),age:0,col:0,mid:m.id,hs:[],mz:1},o));
 // Warnzeichen. la Dauer, fn laeuft beim Ablauf, wenn der Boss noch lebt. kreis: innen>0 = Ring, die Mitte ist sicher. bahn: x,y Mitte, halbe Strecke. faecher: Winkel w, halbe Breite h
 const kreis=(m,x,y,r,la,fn,innen=0)=>neu(m,'a_mbk',x,y,{r,vx:la,vy:innen,fn});
 const bahn=(m,x,y,w,l,b,la,fn)=>neu(m,'a_mbl',x+cos(w)*l/2,y+sin(w)*l/2/YS,{vx:cos(w)*l/2,vy:sin(w)*l/2/YS,r:la,col:b,fn});
 const faecher=(m,w,r,h,la,fn)=>neu(m,'a_mbf',m.x,m.y,{r,vx:cos(w)*100,vy:sin(w)*100,col:la*1000+R(h*100),fn});
 const wucht=(m,x,y,r,k)=>neu(m,'a_mbw',x,y,{r,col:k});   // nur Bild: 0 Wasser, 1 Wasser gross, 2 Blitz, 3 Feuer, 4 Feuer gross, 5 Stahl
 const los=(o,laut='heavy',v=5)=>{ev({k:'sfx',s:laut});if(v)ev({k:'shake',v})};
 // Treffer. Wer im roten Feld steht und auf gleicher Hoehe ist. hs: jeder nur einmal je Schlag
 const trifft=(m,p,dm,o,bau=1.3)=>{GEFAHR='waechter';try{SURV.treffer(m,p,m.dm*dm*(p.bau?bau:1),o)}finally{GEFAHR=''}};   // GEFAHR: Schlag am Boden, Seraphine schwebt darueber (passive.js)
 const inKreis=(q,p,pl=0)=>{const d=Math.hypot(p.x-q.x,(p.y-q.y)*YS);return d<q.r+(p.bau?8:5)+pl&&d>=(q.vy||0)-(q.t==='a_mbk'?3:1e9)&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18};
 const inBahn=(q,p,b)=>{const hx=q.vx,hy=q.vy*YS,l=Math.hypot(hx,hy)||1,X=p.x-q.x,Y=(p.y-q.y)*YS,s=(X*hx+Y*hy)/l,n=Math.abs(X*hy-Y*hx)/l;return Math.abs(s)<l+5&&n<b+(p.bau?9:5)&&eben(q.hz==null?p:{z:q.hz},p)};
 const inFach=(x,y,w,r,h,p)=>{const dx=p.x-x,dy=(p.y-y)*YS,l=Math.hypot(dx,dy);return l<r+5&&(l<14||cos(Math.atan2(dy,dx)-w)>cos(h+4/Math.max(20,l)))};
 const alle=(f,g,hs)=>{for(const p of alleZiele())if(f(p)&&!(hs&&hs.includes(p))){if(hs)hs.push(p);g(p)}};
 const rund=(m,q,dm,o)=>alle(p=>inKreis(q,p),p=>trifft(m,p,dm,o));
 const wz=(m,t)=>Math.atan2((t.y-m.y)*YS,t.x-m.x),dreh=(a,b,v)=>{const d=Math.atan2(sin(b-a),cos(b-a));return a+clamp(d,-v,v)};
 const lava=(m,x,y,r,dm)=>neu(m,'a_mlava',x,y,{r,dmg:m.dm*dm});
 // Freier Platz nah bei x,y (Landen, Auftauchen): Ringe nach aussen, Rand der Karte bleibt frei
 function platz(x,y){const M=K3D.M,g=(a,b)=>a>34&&b>30&&a<M.w-34&&b<M.h-30&&SURV.frei(a,b,1e3)&&SURV.frei(a+13,b,1e3)&&SURV.frei(a-13,b,1e3);x=clamp(x,36,M.w-36);y=clamp(y,32,M.h-32);if(g(x,y))return[x,y];
  for(let r=12;r<150;r+=12)for(let i=0;i<12;i++){const a=x+cos(i*.5236)*r,b=y+sin(i*.5236)*r/YS;if(g(a,b))return[a,b]}return[x,y]}
 // Freie Bewegung (tauchen, fliegen): die Wandpruefung nach dem Schritt (H3.world) gilt dann nicht, darum setzt der Haken unten den Ort danach noch einmal
 const hin=(m,x,y)=>{x=clamp(x,24,K3D.M.w-24);y=clamp(y,20,K3D.M.h-20);m.x=x;m.y=y;m.z=K3D.hAt(x,y);m.fl_=[x,y]};
 const zieh=(m,x,y,v)=>{const dx=x-m.x,dy=(y-m.y)*YS,L=Math.hypot(dx,dy);if(L<=v){hin(m,x,y);return 0}hin(m,m.x+dx/L*v,m.y+dy/L*v/YS);return L-v};
 const ma=(m,s,act='attack')=>{m.ma=s;m.act=act;m.at=0},ph=m=>m.wut|0;
 const naechste=(m,i)=>{const H=SURV.helden().filter(p=>abst(m,p)<330);return H.length?H[i%H.length]:m.ziel};

 // =====================================================================================
 // ANGRIFFE. da(m,t,d): geht er jetzt? los(m,t,d): Beginn. Dann je Schritt die Haltung aus LAUF (k Schritte seit Beginn, true = fertig)
 // =====================================================================================
 const A={},LAUF={};
 // ============================================================ ABGRUNDSCHLANGE
 const biss=(m,t,la)=>{const w=wz(m,t),l=clamp(abst(m,t),46,104),x=m.x+cos(w)*l,y=m.y+sin(w)*l/YS;blick(m,t.x,t.y);kreis(m,x,y,31,la,q=>{rund(m,q,1,{push:7,stun:16});wucht(m,q.x,q.y,31,0);los()});ev({k:'sfx',s:'roar'})};
 const strahl=(m,q,b)=>{neu(m,'a_mbs',q.x,q.y,{vx:q.vx,vy:q.vy,r:b,col:36,hz:m.z||0});los(0,'storm',4)};
 const LS=236;
 A.schlange={
  a1:{da:(m,t,d)=>d<128&&eben(m,t),los(m,t){ma(m,ph(m)?'a1b':'a1');biss(m,t,34)}},
  a2:{da:(m,t,d)=>d<230&&eben(m,t),los(m,t){ma(m,'a2');const w=wz(m,t);m.wa=w;m.ziele=(ph(m)?[0,-.62,.62]:[0]).map(v=>Object.assign(bahn(m,m.x,m.y,w+v,LS,15,46,q=>strahl(m,q,15)),{dw:v,hz:m.z||0}));ev({k:'sfx',s:'storm'})}},
  a3:{da:()=>1,los(m){m.nz=ph(m)+1;m.nx='tau';ma(m,'ab');ev({k:'sfx',s:'roar'})}},
  a4:{da:()=>1,los(m){m.nz=1;m.nx='um';ma(m,'ab');ev({k:'sfx',s:'roar'})}},
  a5:{da:()=>1,los(m,t){ma(m,'a5');m.wa=wz(m,t);ev({k:'sfx',s:'waechter'})}}};
 LAUF.schlange={
  a1:(m,t,k)=>k>=68,
  a1b(m,t,k){if(k===46)biss(m,t,28);return k>=106},
  a2(m,t,k){if(k<28&&m.ziele){m.wa=dreh(m.wa,wz(m,t),.03);m.aim=m.wa;m.f=cos(m.wa)>=0?1:-1;for(const q of m.ziele){const w=m.wa+q.dw;q.vx=cos(w)*LS/2;q.vy=sin(w)*LS/2/YS;q.x=m.x+q.vx;q.y=m.y+q.vy}}return k>=100},
  ab(m,t,k){if(k===10)wucht(m,m.x,m.y,40,0);if(k<26)return;ma(m,'unten');m.tx=t.x;m.ty=t.y},
  // Unter der Erde: eilt zum Ziel, das Kielwasser zeigt den Weg. Dann steht der Kreis fest
  unten(m,t,k){const L=zieh(m,t.x,t.y,3.4);if(k%5===0)ev({k:'dust',x:m.x,y:m.y,d:m.f});if(L>6&&k<64)return;
   if(m.nx==='um'){ma(m,'ring');const[x,y]=platz(m.x,m.y);hin(m,x,y);kreis(m,x,y,84,74,q=>{rund(m,q,1.35,{push:4,stun:30});wucht(m,q.x,q.y,84,1);los(0,'heavy',9);m.fer=1});ev({k:'sfx',s:'storm'})}
   else{ma(m,'lauer');const[x,y]=platz(m.x,m.y);hin(m,x,y);kreis(m,x,y,50,m.nz<ph(m)+1?30:38,q=>{rund(m,q,1.2,{push:9,stun:22});wucht(m,q.x,q.y,50,1);los(0,'heavy',7);m.fer=1});ev({k:'sfx',s:'heavy'})}},
  lauer(m,t,k){hin(m,m.x,m.y);if(m.fer||k>50){m.fer=0;ma(m,'auf');blick(m,t.x,t.y)}},
  ring(m,t,k){hin(m,m.x,m.y);if(m.fer||k>90){m.fer=0;ma(m,'auf');blick(m,t.x,t.y)}},
  auf(m,t,k){if(k<30)return;if(--m.nz>0){m.nx='tau';ma(m,'ab');return}return true},
  a5(m,t,k){for(let i=0;i<3;i++)if(k===2+i*46){const hs=[];for(let j=0;j<6;j++)Object.assign(bahn(m,m.x,m.y,m.wa+j*TAU/6+i*TAU/12,214,13,46,q=>{alle(p=>inBahn(q,p,13),p=>trifft(m,p,.95,{push:5,stun:10}),hs);neu(m,'a_mbs',q.x,q.y,{vx:q.vx,vy:q.vy,r:13,col:14,hz:q.hz,aus:1});if(!j){los(0,'heavy',6);wucht(m,m.x,m.y,46,1)}}),{hz:m.z||0})}return k>=166}};

 // ============================================================ LAVADRACHE
 const AT={r:158,fach:.86,h:.2,ab:46,bis:112},FL={l:290,b:25};
 const landen=(m,x,y)=>{const[a,b]=platz(x,y);hin(m,a,b)};
 A.drache={
  a1:{da:(m,t,d)=>d<AT.r-14&&eben(m,t),los(m,t){ma(m,'a1');m.wa=wz(m,t);m.sg=m.zug%2?1:-1;m.aim=m.wa;m.f=cos(m.wa)>=0?1:-1;m.q=faecher(m,m.wa,AT.r,AT.fach,AT.bis);ev({k:'sfx',s:'roar'})}},
  a2:{da:()=>1,los(m){m.nz=ph(m)>1?2:1;m.nx='sturz';ma(m,'hoch');ev({k:'sfx',s:'dash'})}},
  a3:{da:(m,t,d)=>d<270,los(m){m.nz=ph(m)?2:1;m.nx='flug';ma(m,'hoch');ev({k:'sfx',s:'dash'})}},
  a4:{da:(m,t,d)=>d<m.r+62&&eben(m,t),los(m){ma(m,'a4');kreis(m,m.x,m.y,m.r+54,34,q=>{rund(m,q,.95,{push:11,stun:18});wucht(m,q.x,q.y,q.r,3);los(0,'heavy',6)});ev({k:'sfx',s:'heavy'})}},
  a5:{da:()=>1,los(m){ma(m,'a5');ev({k:'sfx',s:'waechter'})}},
  a6:{da:()=>1,los(m){ma(m,'a6');ev({k:'sfx',s:'waechter'})}}};
 LAUF.drache={
  a1(m,t,k){const u=clamp((k-AT.ab)/(AT.bis-AT.ab),0,1),w=m.wa+m.sg*(AT.fach-AT.h)*(k<AT.ab?-Math.min(1,k/26):-1+2*u);m.aim=w;m.f=cos(w)>=0?1:-1;
   if(k===AT.ab){m.h=neu(m,'a_mbh',m.x,m.y,{r:AT.r,col:R(AT.h*100)});los(0,'storm',4)}
   if(m.h&&k>=AT.ab&&k<=AT.bis){m.h.vx=cos(w)*100;m.h.vy=sin(w)*100;if(k%7===0)alle(p=>eben(m,p)&&inFach(m.x,m.y,w,AT.r,AT.h+.05,p),p=>trifft(m,p,.42,{push:1.5}));if(k%22===0)lava(m,m.x+cos(w)*AT.r*.72,m.y+sin(w)*AT.r*.72/YS,19,.16)}
   if(k===AT.bis+1&&m.h){m.h.dead=true;m.h=null}return k>=AT.bis+16},
  // Steigt auf, danach je nach Angriff Sturz oder Flug
  hoch(m,t,k){if(k===12)wucht(m,m.x,m.y,38,5);if(k<34)return;
   if(m.nx==='sturz'){ma(m,'oben');return}
   const w=wz(m,t)+(m.nz<2&&ph(m)?(m.zug%2?.9:-.9):0),x=t.x-cos(w)*FL.l*.56,y=t.y-sin(w)*FL.l*.56/YS;m.wa=w;m.sx0=x;m.sy0=y;ma(m,'oben')},
  // Hoch am Himmel: der Schatten folgt dem Ziel, dann steht das Zeichen fest
  oben(m,t,k){if(m.nx==='sturz'){const L=zieh(m,t.x,t.y,3.8);if((L>5||k<26)&&k<70)return;landen(m,m.x,m.y);ma(m,'sturz');kreis(m,m.x,m.y,56,42,q=>{rund(m,q,1.35,{push:10,stun:24});wucht(m,q.x,q.y,56,4);los(0,'heavy',9);for(let i=0;i<4;i++){const a=i*TAU/4+.6;lava(m,q.x+cos(a)*42,q.y+sin(a)*42/YS,19,.16)}m.fer=1});return}
   const L=zieh(m,m.sx0,m.sy0,7);if(L>0&&k<60)return;m.aim=m.wa;m.f=cos(m.wa)>=0?1:-1;ma(m,'ziel');m.hs=[];bahn(m,m.sx0,m.sy0,m.wa,FL.l,FL.b,46,()=>{m.fer=1})},
  ziel(m,t,k){hin(m,m.x,m.y);if(m.fer||k>70){m.fer=0;ma(m,'flug');los(0,'dash',4)}},
  flug(m,t,k){const v=FL.l/32,x=m.x+cos(m.wa)*v,y=m.y+sin(m.wa)*v/YS;hin(m,x,y);alle(p=>Math.hypot(p.x-m.x,(p.y-m.y)*YS)<FL.b+9,p=>trifft(m,p,1.05,{push:6,stun:14}),m.hs);if(k%4===0){lava(m,m.x,m.y,21,.17);if(k%8===0)ev({k:'shake',v:3})}if(k<32)return;
   if(--m.nz>0){m.nx='flug';ma(m,'hoch');m.at=20;return}landen(m,m.x,m.y);ma(m,'land')},
  sturz(m,t,k){hin(m,m.x,m.y);if(!(m.fer||k>60))return;m.fer=0;if(--m.nz>0){ma(m,'hoch');return}ma(m,'land')},
  land:(m,t,k)=>k>=30,
  a4:(m,t,k)=>k>=62,
  // Lavaregen: der Reihe nach auf jeden Helden und drum herum (Kometen aus survival_magma.js)
  a5(m,t,k){const n=ph(m)>1?10:7;if(k>=26&&(k-26)%6===0&&(k-26)/6<n){const i=(k-26)/6,h=naechste(m,i),w=i*2.4,l=i%3===0?0:30+(i%4)*13,x=h.x+cos(w)*l,y=h.y+sin(w)*l/YS,F=48;neu(m,'a_mkomet',m.x,m.y,{r:F,vx:(x-m.x)/F,vy:(y-m.y)/F,z:(m.z||0)+60,dmg:m.dm*.75});kreis(m,x,y,25,F);if(!i)los(0,'heavy',6)}return k>=104},
  a6(m,t,k){[[2,0,54,48],[24,54,102,56],[52,102,152,60]].forEach(([a,i,r,la],n)=>{if(k===a)kreis(m,m.x,m.y,r,la,q=>{rund(m,q,1,{push:3,stun:10});wucht(m,q.x,q.y,r,4);los(0,'heavy',7)},i)});return k>=132}};

 // ============================================================ TIEFENKOENIGIN: haelt Abstand, zwingt zum Laufen
 const speere=(m,D,la)=>{const w=m.wa;for(const d of D)Object.assign(bahn(m,m.x,m.y,w+d,232,12,la,q=>{alle(p=>inBahn(q,p,12),p=>trifft(m,p,1,{push:6,stun:12}),m.hs);neu(m,'a_mbs',q.x,q.y,{vx:q.vx,vy:q.vy,r:11,col:12,hz:q.hz,aus:1});if(d===D[0])los(0,'heavy',4)}),{hz:m.z||0})};
 const QU={zahl:[4,6],la:320,v:.62,r:28,nah:17,scharf:34},SO={r:54,la:156,zug:.85,kern:17};
 A.koenigin={
  a1:{da:(m,t,d)=>d<225&&eben(m,t),los(m,t){ma(m,ph(m)?'a1b':'a1');m.wa=wz(m,t);m.hs=[];speere(m,[-.36,0,.36],42);ev({k:'sfx',s:'storm'})}},
  a2:{da:()=>1,los(m,t){ma(m,'a2');const x=t.x,y=t.y;kreis(m,x,y,SO.r,44,()=>{neu(m,'a_mbq',x,y,{r:SO.r,col:SO.la});los(0,'storm',5)});ev({k:'sfx',s:'storm'})}},
  a3:{da:()=>1,los(m){ma(m,'a3');ev({k:'sfx',s:'waechter'})}},
  a4:{da:()=>Wv.proj.filter(q=>q.t==='a_mbo').length<6,los(m){ma(m,'a4');ev({k:'sfx',s:'ult'})}},
  a5:{da:(m,t,d)=>d<190,los(m){ma(m,'a5');kreis(m,m.x,m.y,140,66,q=>{rund(m,q,1.35,{push:4,stun:22});wucht(m,q.x,q.y,140,1);los(0,'heavy',9)},50);ev({k:'sfx',s:'waechter'})}}};
 LAUF.koenigin={
  a1:(m,t,k)=>k>=70,
  a1b(m,t,k){if(k===46){m.wa=wz(m,t);m.hs=[];blick(m,t.x,t.y);speere(m,[-.54,-.18,.18,.54],36)}return k>=108},
  a2:(m,t,k)=>k>=74,
  a3(m,t,k){const n=ph(m)?4:3;for(let i=0;i<n;i++)if(k===10+i*20)for(const h of SURV.helden())if(abst(m,h)<330){const g=(x,y)=>kreis(m,x,y,24,36,q=>{rund(m,q,.85,{stun:14});wucht(m,q.x,q.y,24,2);los(0,'shock',3)});g(h.x,h.y);if(ph(m)){const w=i*2.1+h.slot;g(h.x+cos(w)*46,h.y+sin(w)*46/YS)}}return k>=44+n*20},
  a4(m,t,k){if(k===34){const n=QU.zahl[ph(m)];for(let i=0;i<n;i++){const w=i*TAU/n+.4;neu(m,'a_mbo',m.x+cos(w)*40,m.y+sin(w)*40/YS,{r:QU.r,vx:cos(w)*.8,vy:sin(w)*.8/YS,col:i})}los(0,'ult',4)}return k>=66},
  a5(m,t,k){if(k===70)kreis(m,m.x,m.y,58,48,q=>{rund(m,q,1.1,{push:9,stun:16});wucht(m,q.x,q.y,58,2);los(0,'heavy',7)});return k>=136}};

 // ============================================================ SCHMIEDEKOLOSS: schwer und langsam, jeder Schlag raeumt eine Flaeche
 const WL={v:6.4,b:23,max:250};
 const frontal=(m,w)=>{let x=m.x,y=m.y,l=0,z=m.z||0;while(l<WL.max){const a=x+cos(w)*6,b=y+sin(w)*6/YS;if(a<26||b<22||a>K3D.M.w-26||b>K3D.M.h-22||!SURV.frei(a,b,z))break;x=a;y=b;l+=6;z=K3D.hAt(a,b)}return l};
 const walze=(m,t)=>{ma(m,'a3');m.wa=wz(m,t);m.aim=m.wa;m.f=cos(m.wa)>=0?1:-1;m.len=Math.max(48,frontal(m,m.wa));m.hs=[];m.fer=0;bahn(m,m.x,m.y,m.wa,m.len+24,WL.b,46,()=>{m.fer=1});ev({k:'sfx',s:'roar'})};
 A.koloss={
  a1:{da:(m,t,d)=>d<112&&eben(m,t),los(m,t){ma(m,'a1');blick(m,t.x,t.y);const w=wz(m,t),l=clamp(abst(m,t),44,66),x=m.x+cos(w)*l,y=m.y+sin(w)*l/YS;m.wa=w;kreis(m,x,y,40,38,q=>{rund(m,q,1.2,{push:6,stun:22});wucht(m,q.x,q.y,40,5);los(0,'heavy',8);const L=ph(m)?[-.42,.42,0]:[0];for(const d of L)Object.assign(bahn(m,x,y,w+d,158,13,30,e=>{alle(p=>inBahn(e,p,13),p=>trifft(m,p,.85,{push:3,stun:12}));for(let i=1;i<5;i++)wucht(m,x+cos(w+d)*i*34,y+sin(w+d)*i*34/YS,17,5);los(0,'heavy',5)}),{hz:m.z||0})});ev({k:'sfx',s:'heavy'})}},
  a2:{da:()=>1,los(m){ma(m,'a2');ev({k:'sfx',s:'heavy'})}},
  a3:{da:(m,t,d)=>d<250&&eben(m,t),los(m,t){m.nz=ph(m)+1;walze(m,t)}},
  a4:{da:(m,t,d)=>d<112&&eben(m,t),los(m){ma(m,'a4');m.hs=[];kreis(m,m.x,m.y,104,46,q=>{rund(m,q,1,{push:8,stun:16});wucht(m,q.x,q.y,104,5);los(0,'heavy',6)},46);ev({k:'sfx',s:'dash'})}},
  a5:{da:(m,t,d)=>d<190,los(m,t){ma(m,'a5');m.wa=wz(m,t)+.6;m.sg=m.zug%2?1:-1;m.aim=m.wa;for(let i=0;i<3;i++)faecher(m,m.wa+i*TAU/3,142,.24,46);ev({k:'sfx',s:'waechter'})}}};
 LAUF.koloss={
  a1:(m,t,k)=>k>=86,
  a2(m,t,k){const n=ph(m)?9:6;if(k>=20&&(k-20)%8===0&&(k-20)/8<n){const i=(k-20)/8,h=naechste(m,i),w=i*2.4+1,l=i%3===0?0:28+(i%4)*14,[x,y]=[h.x+cos(w)*l,h.y+sin(w)*l/YS];neu(m,'a_mba',x,y,{r:46});kreis(m,x,y,27,46,q=>{rund(m,q,.9,{push:3,stun:16});wucht(m,q.x,q.y,27,5);los(0,'heavy',4)})}return k>=78+n*6},
  a3(m,t,k){if(m.fer||k>60){m.fer=0;ma(m,'rollt');m.wg=0;los(0,'dash',5)}},
  rollt(m,t,k){const v=Math.min(WL.v,2+k*.5);m.wg+=v;hin(m,m.x+cos(m.wa)*v,m.y+sin(m.wa)*v/YS);alle(p=>Math.hypot(p.x-m.x,(p.y-m.y)*YS)<WL.b+9,p=>trifft(m,p,1.1,{push:9,stun:20}),m.hs);if(k%6===0)ev({k:'shake',v:3});if(m.wg<m.len&&k<70)return;wucht(m,m.x,m.y,46,5);los(0,'heavy',9);if(--m.nz>0){const[x,y]=platz(m.x,m.y);hin(m,x,y);walze(m,t);return}const[x,y]=platz(m.x,m.y);hin(m,x,y);ma(m,'matt','idle')},
  matt:(m,t,k)=>k>=80,
  a4(m,t,k){if(ph(m)&&k===50)kreis(m,m.x,m.y,104,38,q=>{rund(m,q,1,{push:8,stun:16});wucht(m,q.x,q.y,104,5);los(0,'heavy',6)},46);return k>=(ph(m)?108:70)},
  a5(m,t,k){const E=176,w=m.wa+(k<46?0:(k-46)*.0135*m.sg);m.aim=w;m.f=cos(w)>=0?1:-1;if(k===46){m.h=[0,1,2].map(i=>neu(m,'a_mbh',m.x,m.y,{r:142,col:24,vx:cos(w+i*TAU/3)*100,vy:sin(w+i*TAU/3)*100}));los(0,'storm',6)}if(m.h&&k<=E){m.h.forEach((q,i)=>{const a=w+i*TAU/3;q.vx=cos(a)*100;q.vy=sin(a)*100;if(k%8===0)alle(p=>eben(m,p)&&inFach(m.x,m.y,a,142,.27,p),p=>trifft(m,p,.42,{push:1}))})}if(k===E+1&&m.h){for(const q of m.h)q.dead=true;m.h=null}return k>=E+18}};

 // =====================================================================================
 // ABLAUF. BOSSE.step reicht die neuen Bosse hierher
 // =====================================================================================
 const frei=m=>{const Z=ZAHL[m.art];m.ma='';m.act='walk';m.at=0;m.rush=0;m.fl_=null;m.ziele=null;m.q=m.h=null;m.cd=Z.cd[Math.min(ph(m),Z.cd.length-1)]};
 function wahl(m,t,d){const L=ZAHL[m.art].zug[ph(m)],B=A[m.art],n=L.length;for(let i=0;i<n;i++){const a=L[(m.zug+i)%n];if(B[a]&&B[a].da(m,t,d)){m.zug+=i+1;m.rush=1;m.fer=0;blick(m,t.x,t.y);B[a].los(m,t,d);return true}}return false}
 function step(m,V){if(m.act==='die')return;if(m.bf===V.frame)return;m.bf=m.sf=V.frame;const Z=ZAHL[m.art];m.fl_=null;
  if(m.act==='rise'){if(m.at>=BOSSE.AUF){m.act='walk';m.at=0}return}
  if(!m.da_){m.da_=1;m.zug=0;ma(m,'bruell');m.rush=1;const t=MON.ziel(m);if(t)blick(m,t.x,t.y);los(0,'roar',8);return}
  if(m.cd>0&&!MON.fremd())m.cd--;const t=MON.ziel(m);
  if(!t){if(m.ma&&!ZU.has(m.ma))frei(m);m.act='idle';return}
  if(m.ma==='bruell'||m.ma==='wut'){if(m.at>=BRUELL){frei(m);m.cd=16}return}
  if(m.ma){const f=LAUF[m.art][m.ma];if(!f||f(m,t,m.at)===true)frei(m);return}
  // Naechste Phase: bruellt, wird schneller und bekommt neue Angriffe. Immer erst nach dem laufenden Angriff
  let p=0;while(p<Z.ab.length&&m.hp<=m.maxhp*Z.ab[p])p++;
  if(p>ph(m)){m.wut=p;m.zug=0;ma(m,'wut');m.rush=1;los(0,'roar',9);ev({k:'num',x:R(m.x),y:R(m.y-90),v:p>1?'RASEREI!':'WUT!',c:'#ff4050',b:true});wucht(m,m.x,m.y,m.r+40,Z.wu??(Z.welt?4:1));return}
  const d=abst(m,t);if(m.cd<=0&&d<420&&wahl(m,t,d))return;
  const v=m.sp*(1+.22*ph(m))*(m.slow>0?.6:1);
  // Abstandhalterin: weicht zurueck, aber nicht in den Rand der Karte
  if(Z.abst){m.act='walk';m.rush=0;if(d<Z.abst-34){const M=K3D.M,dx=m.x-t.x,dy=(m.y-t.y)*YS,L=Math.hypot(dx,dy)||1,rx=1-m.x/M.w*2,ry=1-m.y/M.h*2,X=dx/L+rx**5*3,Y=dy/L+ry**5*3,l=Math.hypot(X,Y)||1;geh(m,m.x+X/l*40,m.y+Y/l*40/YS,v)}else if(d>Z.abst+26||!eben(m,t))geh(m,t.x,t.y,v);else{const s=sin((m.id*37+V.frame)*.012)>0?1:-1,w=wz(m,t)+s*1.57;geh(m,m.x+cos(w)*30,m.y+sin(w)*30/YS,v*.6)}blick(m,t.x,t.y);return}
  // Steht der Held unter ihr (nach einem Sprung), tritt sie zurueck, bis man ihn wieder sieht. Sie nimmt die Richtung mit dem meisten Platz, moeglichst geradeaus nach hinten
  if(Z.raus&&d<Z.raus&&eben(m,t)){const alt=m.rz&&V.frame-m.rz[2]<30&&Math.hypot(m.x-m.rz[3],m.y-m.rz[4])>.05?m.rz:null;if(alt){alt[3]=m.x;alt[4]=m.y}else{const w=d>3?Math.atan2((m.y-t.y)*YS,m.x-t.x):(m.aim||0)+Math.PI,z=m.z||0;let b=null,bl=-1;for(const q of[0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.6,-2.6,3.1]){let l=0;while(l<75&&SURV.frei(m.x+cos(w+q)*(l+15),m.y+sin(w+q)*(l+15)/YS,z)&&Math.abs(K3D.hAt(m.x+cos(w+q)*(l+15),m.y+sin(w+q)*(l+15)/YS)-z)<3)l+=15;if(l>bl){bl=l;b=w+q}}m.rz=[cos(b),sin(b),V.frame,m.x+9,m.y]}
   geh(m,m.x+m.rz[0]*40,m.y+m.rz[1]*40/YS,v*1.7);m.act='walk';m.rush=0;blick(m,t.x,t.y);return}
  if(d>m.r+34||!eben(m,t)){geh(m,t.x,t.y,v);m.act='walk';m.rush=0}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 {const s0=BOSSE.step,a0=BOSSE.auftritt;BOSSE.step=function(m,V){return ist(m)?step(m,V):s0.apply(this,arguments)};
  BOSSE.auftritt=function(m){if(!ist(m))return a0.apply(this,arguments);Object.assign(m,{t:'mboss',act:'rise',at:0,ma:'',wut:0,cd:60,zug:0,boss:true,da_:0});const[x,y]=platz(m.x,m.y);m.x=x;m.y=y;m.z=K3D.hAt(x,y);los(0,'bossauftritt',9);wucht(m,m.x,m.y,60,ZAHL[m.art].wu??(ZAHL[m.art].welt?4:1))}}
 // Einfrieren und Betaeuben bremst die starken Bosse nur (sonst liefen Schlag und Bild auseinander). Und: sie zerfallen TOT Schritte lang, survival.js raeumte sie nach 30 weg
 {const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1&&ist(V.al[0])){const m=V.al[0];if(m.act==='die'){if(m.at<TOT){m.at++;return}}else if(m.frz>0||m.stun>0){m.slow=Math.max(m.slow|0,60);m.frz=m.stun=0}}return a0.apply(this,arguments)}}
 {const w0=H3.world;H3.world=function(){const r=w0.apply(this,arguments),V=typeof Wv!=='undefined'&&Wv;if(V&&V.srv)for(const m of V.al)if(m.fl_&&m.act!=='die'){m.x=m.fl_[0];m.y=m.fl_[1];m.z=K3D.hAt(m.x,m.y);m.bk=0}return r}}
 // Grosser Tod: drei Schlaege, dann der letzte. BOSSE ruft K.eigen nicht, darum hier. m.weg_ haelt den Kraken-Tod aus survival_bosse.js zurueck
 {const h0=hitArena;hitArena=function(p,m,...r){if(ist(m)&&m.act!=='die')m.weg_=1;const d=h0(p,m,...r);if(ist(m)&&m.act==='die'&&!m.weg2){m.weg2=1;m.ma='';m.fl_=null;const W=ZAHL[m.art];m.z=K3D.hAt(m.x,m.y);const knall=()=>{los(0,'waechtertod',12);wucht(m,m.x,m.y,m.r+70,W.wu??(W.welt?4:1))};if(typeof SCHLAG!=='undefined')SCHLAG.spaeter(m,knall);else knall();for(const q of Wv.proj)if(q.mid===m.id&&(q.t==='a_mbk'||q.t==='a_mbl'||q.t==='a_mbf'||q.t==='a_mbh'||q.t==='a_mbq'||q.t==='a_mbo'||q.t==='a_mbs'))q.dead=true}return d}}

 // =====================================================================================
 // ZEICHEN UND FLAECHEN. UPD nur beim Host. BILD: b am Boden, h flache Tafel ohne 3D
 // =====================================================================================
 Object.assign(LA,{a_mbw:26,a_mbh:140,a_mbo:QU.la});
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,wer=q=>{const m=Wv.al.find(a=>a.id===q.mid);return m&&m.hp>0&&m.act!=='die'?m:null};
  const ab=(q,la,k)=>{if(k<la&&wer(q))return;q.dead=true;if(k>=la&&q.fn&&wer(q))q.fn(q)};
  UPD.a_mbk=(q,o,k)=>ab(q,q.vx,k);UPD.a_mbl=(q,o,k)=>ab(q,q.r,k);UPD.a_mbf=(q,o,k)=>ab(q,Math.floor(q.col/1000),k);
  UPD.a_mbw=(q,o,k)=>{if(k>=LA.a_mbw)q.dead=true};
  UPD.a_mbh=(q,o,k)=>{const m=wer(q);if(k>=LA.a_mbh||!m||m.ma!=='a1'&&m.ma!=='a5')q.dead=true};
  // Wasserstrahl: col Schritte lang, trifft alle 8 Schritte. aus = nur Bild (Sternflut hat schon getroffen)
  UPD.a_mbs=(q,o,k)=>{const m=wer(q);if(k>=q.col||!m){q.dead=true;return}if(!q.aus&&k%8===0)alle(p=>inBahn(q,p,q.r),p=>trifft(m,p,.42,{push:2}))};
  // Strudel: zieht zur Mitte, schwaecher als ein Schritt. Nur der Kern tut weh
  UPD.a_mbq=(q,o,k)=>{const m=wer(q);if(k>=q.col||!m){q.dead=true;return}const z=Math.min(1,k/20);for(const p of SURV.helden()){if(p.luft||p.dash>0||!eben({z:K3D.hAt(q.x,q.y)},p))continue;const X=q.x-p.x,Y=(q.y-p.y)*YS,d=Math.hypot(X,Y);if(d>q.r||d<3)continue;const v=SO.zug*z,x=p.x+(X/d-Y/d*.35)*v,y=p.y+(Y/d+X/d*.35)*v/YS;if(SURV.frei(x,y,p.z||0)){p.x=x;p.y=y}}if(k%20===10)alle(p=>Math.hypot(p.x-q.x,(p.y-q.y)*YS)<SO.kern+4,p=>trifft(m,p,.4,{}))};
  // Quallen-Mine: treibt zum naechsten Helden, platzt bei Beruehrung
  UPD.a_mbo=(q,o,k)=>{const m=wer(q);if(k>=QU.la||!m){q.dead=true;return}let b=null,bd=1e9;for(const p of SURV.helden()){const d=Math.hypot(p.x-q.x,(p.y-q.y)*YS);if(d<bd){bd=d;b=p}}if(b&&k>QU.scharf){const w=Math.atan2((b.y-q.y)*YS,b.x-q.x),f=QU.v;q.vx+=(cos(w)*f-q.vx)*.05;q.vy+=(sin(w)*f/YS-q.vy)*.05;if(bd<QU.nah){q.dead=true;const e={t:'x',x:q.x,y:q.y,r:QU.r};rund(m,e,.9,{push:5,stun:20});wucht(m,q.x,q.y,QU.r,2);los(0,'shock',4);return}}else{q.vx*=.97;q.vy*=.97}q.x+=q.vx;q.y+=q.vy};
  UPD.a_mba=(q,o,k)=>{if(k>=q.r||!wer(q))q.dead=true};
  // ---- Bilder
  const fl=()=>typeof A3D!=='undefined'&&A3D.on?.55:.8,RT='#ff3040',HE='#ff6040',RD='#e01020';
  const ring=(x,y,r,i,c,a)=>{ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,TAU);if(i>0)ctx.ellipse(x,y,i,i*.55,0,0,TAU,true);ctx.fill();ctx.restore()};
  BILD.a_mbk={B:q=>q.r+3,H:null,b:(q,k)=>{const u=Math.min(1,k/Math.max(1,q.vx)),i=q.vy||0;ring(q.x,q.y,q.r,i,RT,.22+.14*u);ring(q.x,q.y,i+(q.r-i)*u,i,HE,.45);oval(q.x,q.y,q.r,null,RD,.95,3);oval(q.x,q.y,q.r-3,null,'#fff0e0',.5,1.5);if(i>0){oval(q.x,q.y,i,null,RD,.95,3);oval(q.x,q.y,i-3,null,'#d8ffe0',.7,1.5)}}};
  // Die Bodentafel in 3D ist auf .55 gestaucht (arena3d.js), ohne 3D gilt der Blick .8
  const streif=(q,b)=>{const e=fl(),l=Math.hypot(q.vx,q.vy*YS)||1,nx=-q.vy*YS/l*b,ny=q.vx/l*b*e,vy=q.vy*YS*e;return(u0,u1)=>{ctx.beginPath();ctx.moveTo(q.x+q.vx*u0+nx,q.y+vy*u0+ny);ctx.lineTo(q.x+q.vx*u1+nx,q.y+vy*u1+ny);ctx.lineTo(q.x+q.vx*u1-nx,q.y+vy*u1-ny);ctx.lineTo(q.x+q.vx*u0-nx,q.y+vy*u0-ny);ctx.closePath()}};
  BILD.a_mbl={B:q=>Math.hypot(q.vx,q.vy*YS)+q.col+4,H:null,b:(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r)),f=streif(q,q.col);ctx.save();ctx.globalAlpha=.24+.12*u;ctx.fillStyle=RT;f(-1,1);ctx.fill();ctx.globalAlpha=.45;ctx.fillStyle=HE;f(-1,-1+2*u);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle=RD;ctx.lineWidth=3;ctx.lineJoin='round';f(-1,1);ctx.stroke();ctx.restore()}};
  const fach=(q,h,r)=>{const c=Math.atan2(q.vy,q.vx);ctx.beginPath();ctx.moveTo(q.x,q.y);for(let i=0;i<=12;i++){const b=c-h+2*h*i/12;ctx.lineTo(q.x+cos(b)*r,q.y+sin(b)*r*fl())}ctx.closePath()};
  BILD.a_mbf={B:q=>q.r+5,H:null,b:(q,k)=>{const la=Math.floor(q.col/1000),h=(q.col%1000)/100,u=Math.min(1,k/46);ctx.save();ctx.globalAlpha=.26;ctx.fillStyle=RT;fach(q,h,q.r);ctx.fill();if(k<46){ctx.globalAlpha=.4;ctx.fillStyle=HE;fach(q,h,q.r*u);ctx.fill()}ctx.globalAlpha=.95;ctx.strokeStyle=RD;ctx.lineWidth=3;fach(q,h,q.r);ctx.stroke();ctx.restore()}};
  BILD.a_mbh={B:q=>q.r+5,H:null,b:(q,k)=>{const h=q.col/100;ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#e8301a';fach(q,h+.05,q.r);ctx.fill();ctx.globalAlpha=.5;ctx.fillStyle='#ffa030';fach(q,h*.7,q.r*(.8+.06*sin(k*.7)));ctx.fill();ctx.restore()}};
  BILD.a_mbs={B:q=>Math.hypot(q.vx,q.vy*YS)+q.r+6,H:null,b:(q,k)=>{const a=Math.min(1,k/3,(q.col-k)/8),f=streif(q,q.r*(1+.08*sin(k*.9))),g=streif(q,q.r*.5);ctx.save();ctx.globalAlpha=.75*a;ctx.fillStyle='#2a8ad8';f(-1,1);ctx.fill();ctx.fillStyle='#c8f8ff';g(-1,1);ctx.fill();ctx.restore()}};
  BILD.a_mbq={B:q=>q.r+4,H:null,b:(q,k)=>{const a=Math.min(1,k/10,(q.col-k)/16),t=k*.09;oval(q.x,q.y,q.r,'#1a5a9a',null,.4*a);ctx.save();ctx.globalAlpha=.8*a;ctx.lineCap='round';for(let i=0;i<5;i++){ctx.strokeStyle=i%2?'#c8f8ff':'#6ad0ff';ctx.lineWidth=2.6;ctx.beginPath();for(let j=0;j<=10;j++){const u=j/10,w=i*TAU/5+t+u*2.6,r=q.r*(1-u*.86);ctx[j?'lineTo':'moveTo'](q.x+cos(w)*r,q.y+sin(w)*r*.55)}ctx.stroke()}ctx.restore();oval(q.x,q.y,SO.kern,'#081c3a','#ff3040',.8*a,2);oval(q.x,q.y,q.r,null,'#ff4050',.8*a,2.4)}};
  BILD.a_mbo={B:q=>q.r+3,H:q=>[13,13,30,2],b:(q,k)=>{const a=Math.min(1,k/12,(QU.la-k)/16);oval(q.x,q.y,k<QU.scharf?q.r*k/QU.scharf:q.r,'#ff3040','#e01020',.3*a+.06*sin(k*.3),2)},h:(q,k)=>{const y=q.y-16+2*sin(k*.12);ctx.fillStyle='#c89aff';ctx.beginPath();ctx.ellipse(q.x,y,9,8,0,Math.PI,0);ctx.fill();ctx.fillStyle='#6affea';for(let i=-2;i<=2;i++)ctx.fillRect(q.x+i*3.4-.7,y,1.4,8+2*sin(k*.2+i))}};
  BILD.a_mba={B:0,H:q=>[16,16,170,4],h:(q,k)=>{const u=k/q.r,y=q.y-150*(1-u*u);ctx.fillStyle='#5a6276';ctx.fillRect(q.x-12,y-14,24,7);ctx.fillRect(q.x-5,y-7,10,5);ctx.fillRect(q.x-9,y-2,18,4)}};
  const WF=[['#8fe8ff','#2a8ad8'],['#c8f8ff','#2a8ad8'],['#fff8c0','#8ad8ff'],['#ffb040','#ff6a1a'],['#ffe070','#ff6a1a'],['#e8ecf4','#8a90a0']];
  BILD.a_mbw={B:q=>q.r*1.2+6,H:null,b:(q,k)=>{const u=Math.min(1,k/LA.a_mbw),e=1-(1-u)*(1-u),[c,d]=WF[q.col]||WF[0];oval(q.x,q.y,q.r*(.35+.75*e),null,c,.8*(1-u),5*(1-u)+1);oval(q.x,q.y,q.r*(.2+.6*e),d,null,.28*(1-u))}}}

 // ---------------------------------------------------------- MITSPIELER DES COMPUTERS weichen auch den neuen Zeichen aus (survival_bots.js kennt nur Kreise). Je Zeichen einmal gewuerfelt
 if(typeof TB!=='undefined'&&TB.weich){const AUS=[.5,.75,.92],SPAET=[16,10,6],WM=new WeakMap(),w0=TB.weich;
  const klug=(q,p)=>{let e=WM.get(q);if(!e)WM.set(q,e={});return e[p.slot]??(e[p.slot]=Math.random()<(AUS[(Wv.srv.df|0)]??.75)?1:0)};
  const weg=(q,p)=>{const X=p.x-q.x,Y=(p.y-q.y)*YS,d=Math.hypot(X,Y)||1;   // [Richtung, Weg] oder null
   if(q.t==='a_mbk'){const r=q.r+12,i=q.vy||0;if(d>=r||i>0&&d<i-10)return null;const a=Math.atan2(Y,X);return i>0&&d-i+12<r-d?[a+Math.PI,d-i+12]:[d<2?p.slot*2+1:a,r-d]}
   if(q.t==='a_mbl'||q.t==='a_mbs'){const hx=q.vx,hy=q.vy*YS,l=Math.hypot(hx,hy)||1,b=(q.t==='a_mbl'?q.col:q.r)+12,s=(X*hx+Y*hy)/l,n=(Y*hx-X*hy)/l;if(Math.abs(s)>l+8||Math.abs(n)>b)return null;return[Math.atan2(hy,hx)+(n>=0?1:-1)*Math.PI/2,b-Math.abs(n)]}
   if(q.t==='a_mbf'){const h=(q.col%1000)/100+.12,c=Math.atan2(q.vy,q.vx),a=Math.atan2(sin(Math.atan2(Y,X)-c),cos(Math.atan2(Y,X)-c));if(d>q.r+10||Math.abs(a)>h)return null;const s=(h-Math.abs(a))*d,o=q.r+12-d;return o<s?[Math.atan2(Y,X),o]:[c+(a>=0?1:-1)*(Math.PI/2+.3)+a*.5,s]}
   if(q.t==='a_mbo')return d<q.r+8?[Math.atan2(Y,X),q.r+10-d]:null;
   if(q.t==='a_mbq')return d<46?[Math.atan2(Y,X),30]:null;return null};
  TB.weich=function(p,o,G){w0(p,o,G);if(!G||G.aw||!Wv.srv||p.feind||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;
   for(const q of Wv.proj){if(q.dead||!q.t.startsWith('a_mb')||q.t==='a_mbw'||q.t==='a_mbh')continue;if(q.age<(SPAET[Wv.srv.df|0]??10)||!klug(q,p))continue;const g=weg(q,p);if(!g)continue;
    for(const w of[0,.5,-.5,1,-1,1.6,-1.6]){const x=cos(g[0]+w),y=sin(g[0]+w);if(!SURV.frei(p.x+x*18,p.y+y*15,p.z||0))continue;G.aw={x,y,t:Math.min(44,Math.ceil(g[1]/1.5+4))};const rest=(q.t==='a_mbl'?q.r:q.t==='a_mbk'?q.vx:99)-q.age;if(rest<16&&!(p.dcd>0)&&!o.special&&Math.random()<.4){o.dash=true;o.light=false;o.zx=x;o.zy=y}break}
    if(G.aw){o.ax=G.aw.x;o.ay=G.aw.y;return}}}}
 return{ZAHL,NAMEN,A,LAUF,AT,FL,TOT,BRUELL,ist,platz,kreis,bahn,faecher,neu,wucht,los,rund,alle,trifft,QU,SO,inBahn,inFach,ma,hin,zieh,naechste,ph,wz,dreh,eben,zug:(k,a)=>{const m=Wv.al.find(ist);if(m)m.zug=ZAHL[m.art].zug[ph(m)].indexOf(a)}}})();
