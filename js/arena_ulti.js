// Fallen Thrones - 3 gegen 3: Ultimates (2D und 3D), Kill-Serien, Kopfgeld und Assists
// Haengt sich von aussen ein: updWP, doStrike, hitArena, arKO, updWProj, drawWProj, drawArenaBG, drawWPlayer, arenaHUD,
// sendAll und applyArenaSnap. Ausgeloest wird ueber inp.ulti (Taste R, Touch-Knopf, Bots entscheiden hier selbst).
// =====================================================================================
// Felder am Helden: uc Aufladung 0..100, sr Serie ohne Tod, mn/mT Mehrfach-Kill, ast Assists, hb letzte Treffer {slot:Bild},
//                   br Blutrausch-Bilder, uS Schaden dieses Einsatzes je Ziel
// Der Tastendruck liegt wie jeder andere im Puffer p.buf (k:'ulti') und wird hier ausgewertet, nicht in updWP selbst.
// Alles Sichtbare sind Geschosse mit t='u_...': t,x,y,vx,vy,age,r,col,o stehen schon im Schnappschuss, Gaeste sehen also alles.
const AU=(()=>{
 // Aufladung je vollem Lebensbalken des Opfers (ausgeteilt KD, eingesteckt KT), je Kill, Kopfgeld, Assist. Ultimate-Schaden selbst laedt nicht.
 // Gemessen am Lebensanteil statt an Schadenspunkten, damit hohe Level nicht schneller laden. KD 34: rund 3 volle Lebensbalken Schaden bis voll (mit 26 waren es 3,85)
 const KD=34,KT=0,KILL=10,BOUNTY=10,ASSIST=0,AT=300,MT_=300,CAP=.6;   // CAP: hoechstens 60% des vollen Lebens je Einsatz und Ziel
 const XA=45,XB=120;                                                     // XP fuer Assist und Kopfgeld
 const GOLD='#ffd040',TAU=Math.PI*2;
 let now=false,out=[];
 const hz=m=>typeof m.z==='number'?m.z:K3D.hAt(m.x,m.y);
 const laden=(p,v)=>{if(p&&p.isHero&&!p.gone)p.uc=Math.min(100,(p.uc||0)+v)};
 const nm=p=>arName(p);
 function ansage(s,c,w,nur){const V=Wv,a=[s,c||GOLD,w|0];if(nur!==undefined)a.push(nur);   // nur = Platz, der die Ansage allein sieht
  out.push(a);zeige(V,a)}
 function zeige(V,a){if(a[3]!==undefined&&a[3]!==mySlot())return;const Q=V.an||(V.an=[]);Q.push({s:a[0],c:a[1],w:a[2],t:-1});while(Q.length>4){const i=Q.findIndex((q,j)=>j&&!q.w);Q.splice(i<0?1:i,1)}}

 // ---------------------------------------------------------- ZIELEN
 const ok=(p,q)=>!q.down&&!q.gone&&!(q.invis>0)&&(!Wv.v3||hz(q)-hz(p)<=16.5);
 function ziele(p,R){const L=[];for(const q of Wv.P)if(q&&!arFriend(p,q)&&ok(p,q)){const d=dist(p,q);if(d<R)L.push([d,q])}return L.sort((a,b)=>a[0]-b[0]).map(a=>a[1])}
 // Richtung und Stelle kommen aus der Steuerung (von Hand gezogen oder Zielhilfe): p.aim und p.zL, siehe STEUER.ziele in arena_steuer.js
 const winkel=p=>typeof p.aim==='number'?p.aim:p.f>0?0:Math.PI,ort=p=>AA.punkt(p);
 // Ist von (x,y) aus der Weg um L Punkte in Richtung (ux,uy) frei? 2D: Rand und Saeulen, 3D: Mauern, Felsen und Stufen
 function frei(x,y,ux,uy,L){const A=arSz(),X=x+ux*L,Y=y+uy*L;if(X<14||Y<14||X>A.w-14||Y>A.h-14)return false;
  if(Wv.v3)return H3.los(x,y,K3D.hAt(x,y),X,Y);return!APIL.some(([a,b])=>Math.hypot(a-X,b-Y)<16)}
 function neu(p,t,x,y,o){const q=Object.assign({t:'u_'+t,x,y,vx:0,vy:0,age:0,r:0,o:p.slot,S:p.uS||(p.uS=[]),hs:[]},o);Wv.proj.push(q);return q}
 // Ein Treffer: nie kritisch, loest keine Extras aus, und je Einsatz hoechstens CAP vom vollen Leben
 function hau(p,q,m,base,o){const S=q.S;if(m.isHero){const st=p.st||{},f=REGEL.schaden*(st.dmg||1)*arKraft(p)*(p.br>0?1.35:1),rest=m.maxhp*CAP-(S[m.slot]||0);base*=.75/REGEL.schaden;if(rest<1)base=.01;else base=Math.min(base,rest/f)}
  now=true;let d=0;try{d=hitArena(p,m,base,Object.assign({critx:1e-9,chain:true,col:'#ffe080'},o))}finally{now=false}
  if(m.isHero)S[m.slot]=(S[m.slot]||0)+d;return d}
 function alle(q,R,fn){let n=0;for(const m of Wv.M){if(m.act==='die'||m.down||m.gone||m.dead)continue;if(dist(q,m)<R+MT[m.t].r){fn(m);n++}}return n}
 const wumm=(q,r,c,s)=>{ev({k:'ring',x:q.x,y:q.y,r,c});ev({k:'puff',x:q.x,y:q.y-8,c,n:22});ev({k:'shake',v:s||5});ev({k:'sfx',s:'heavy'})};

 // ---------------------------------------------------------- DIE 12 ULTIMATES (R = Reichweite, in der Bots sie einsetzen)
 const lauf=(p,t,a,v,o)=>neu(p,t,p.x+Math.cos(a)*10,p.y+Math.sin(a)*8,Object.assign({vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8},o));
 // Brakk: weiter Sprung ueber Mauern. Die Landung zerschlaegt zerstoerbare Mauern im Umkreis
 function satz(p){const a=ort(p);AA.sprung(p,a.x,a.y,44,86,()=>{p.inv=Math.max(p.inv,8);neu(p,'beben',p.x,p.y,{r:74});if(Wv.v3)for(const w of Wv.wl)if(w.hp>0&&!LEBEN.weg(w)&&w.sg.some(s=>dist(p,s)<74)){w.hp=0;H3.broke(w,p)}})}
 // Kael: springt fuenfmal von Gegner zu Gegner, zuerst entlang der gezielten Linie
 function jagd(p){const S=p.uS,L=p.zL||0,a=p.aim,hs=[];let n=0;const C=Math.cos(a),I=Math.sin(a);
  const wahl=()=>{let b=null,bs=1e9;for(const m of Wv.P){if(!m||!ok(p,m)||m.luft||arFriend(p,m))continue;const dx=m.x-p.x,dy=(m.y-p.y)/.8,d=Math.hypot(dx,dy);if(d>(n?130:AH.W[3].u.r+20))continue;if(!n&&(dx*C+dy*I<-12||Math.abs(dy*C-dx*I)>34))continue;const s=d+hs.filter(h=>h===m).length*200;if(s<bs){bs=s;b=m}}return b};
  const los=()=>{const m=n<5?wahl():null;if(!m){if(!n){n=9;const R=AH.W[3].u.r;AA.sprung(p,p.x+C*R,p.y+I*R*.8,18,4,()=>{p.inv=Math.max(p.inv,6)})}else p.inv=Math.max(p.inv,10);return}
   n++;hs.push(m);const w=Math.atan2((m.y-p.y)/.8,m.x-p.x),x0=p.x,y0=p.y;AA.sprung(p,m.x+Math.cos(w)*15,m.y+Math.sin(w)*12,10,6,()=>{const q={x:p.x,y:p.y,S};if(!m.down&&dist(p,m)<46){hau(p,q,m,24,{frz:40,kb:n===5?5:0,sx:x0,sy:y0,col:'#d0a0ff',ur:'u'});ev({k:'slash',x:m.x,y:m.y-20})}ev({k:'puff',x:r1(p.x),y:r1(p.y-14),c:'#5b2a8c',n:8});p.f=m.x>=p.x?1:-1;p.aim=Math.atan2((m.y-p.y)/.8,m.x-p.x);if(Wv.phase==='fight')los()})};los()}
 // n Einschlaege nacheinander um die gezielte Stelle F: zuerst auf Gegner, die dort im Umkreis R stehen, sonst verteilt
 const folge=(p,t,n,R,gap,o)=>{const F=ort(p),L=Wv.P.filter(q=>q&&!arFriend(p,q)&&ok(p,q)&&!q.luft&&dist(F,q)<R+9);for(let i=0;i<n;i++){const z=L.length?L[i%L.length]:null,a=i*2.4,x=z?z.x:F.x+(i?Math.cos(a)*R*.6:0),y=z?z.y:F.y+(i?Math.sin(a)*R*.48:0);neu(p,t,x,y,Object.assign({age:-(L.length?Math.floor(i/L.length):i*.5)*gap|0,z2:z},o))}};
 const U=[
  {n:'FALL DES ORDENS',R:190,f:p=>{const a=ort(p);neu(p,'schwert',a.x,a.y,{r:48})}},
  {n:'BERGSTURZ',R:150,weg:1,f:satz},
  {n:'BLUTRAUSCH',R:85,f:p=>{p.br=300;neu(p,'blut',p.x,p.y,{r:58})}},
  {n:'TAUSEND SCHNITTE',R:135,weg:1,f:jagd},
  {n:'FENRISKS JAGD',R:210,weg:1,f:p=>{const a=winkel(p);for(const d of[-.4,0,.4])lauf(p,'wolf',a+d,3.5,{r:14})}},
  {n:'SEELENERNTE',R:200,f:p=>folge(p,'hand',3,AH.W[5].u.k,24,{r:27})},
  {n:'ROTE MONDSICHEL',R:170,weg:1,f:p=>lauf(p,'mond',winkel(p),3.9,{r:34})},
  {n:'URTEIL DES HIMMELS',R:210,f:p=>{folge(p,'licht',5,AH.W[7].u.k,24,{r:28});const F=ort(p);for(const q of Wv.P)if(q&&!q.down&&!q.gone&&arFriend(p,q)&&(dist(p,q)<110||dist(F,q)<90)){q.hp=Math.min(q.maxhp,q.hp+q.maxhp*.15);ev({k:'heal',x:q.x,y:q.y-30,c:'#7dff9a'})}}},
  {n:'GEWITTERZORN',R:190,f:p=>{const a=ort(p);neu(p,'wolke',a.x,a.y,{r:88})}},
  {n:'WURZELGRIFF',R:180,f:p=>{const a=ort(p);neu(p,'wurz',a.x,a.y,{r:80})}},
  {n:'STURMSICHEL',R:180,weg:1,f:p=>{const a=winkel(p);for(const d of[-.3,0,.3])lauf(p,'sturm',a+d,4.8,{r:24})}},
  {n:'BESTIENBEBEN',R:75,f:p=>neu(p,'wogen',p.x,p.y,{r:116})}];

 function start(p){const m=getMove(p.ci,'ult');m.a=Math.min(m.a,10);m.r=Math.min(m.r,18);p.mv=m;p.act='ult';p.at=0;p.hitC=false;p.aid=(p.aid||0)+1;p.buf=null;
  STEUER.ziele(p,'ulti');ev({k:'sfx',s:'magic'});ev({k:'ring',x:p.x,y:p.y,r:34,c:GOLD})}
 function feuer(p){const u=U[p.ci];AA.nach(p,'ulti');p.uc=0;p.uS=[];ev({k:'puff',x:p.x,y:p.y-24,c:GOLD,n:18});ev({k:'sfx',s:'ult'});ev({k:'kam',x:r1(p.x),y:r1(p.y),z:1.16,t:42,wer:[p.slot],kl:1});u.f(p)}
 function ende(p){p.br=0}
 // Bots: nur mit passendem Ziel, freiem Weg und nicht auf fast Besiegte oder gerade Geschuetzte
 // t = naechstes Ziel, n = Zahl der Ziele in Reichweite (wie ziele(), aber ohne Liste: fragt jeder Bot mit voller Ladung jeden Schritt)
 function botWill(p){const u=U[p.ci];let t=null,td=0,n=0;for(const q of Wv.P)if(q&&!arFriend(p,q)&&ok(p,q)){const d=dist(p,q);if(d<u.R){n++;if(!t||d<td){td=d;t=q}}}if(!t||t.inv>15)return false;if(n<2&&t.hp<t.maxhp*.2)return false;
  if(u.weg&&Wv.v3&&!H3.los(p.x,p.y,hz(p),t.x,t.y))return false;if(p.ci===2&&p.hp<p.maxhp*.25)return false;return Math.random()<[.02,.035,.05][Wv.df??1]*(n>1?2:1)}

 // ---------------------------------------------------------- HELD: ausloesen, Sprung, Blutrausch
 const w0=updWP;updWP=function(p,inp){const V=Wv;if(!V||!V.arena||p.down||p.gone)return w0(p,inp);
  if(p.br>0)p.br--;
  // Ohne volle Ladung zaehlt die Taste nicht (sie wuerde sonst einen gemerkten Schlag verdraengen). Waehrend Dash und Sturmlauf bleibt ein Druck gemerkt
  if(inp&&inp.ulti&&!(p.uc>=100))inp.ulti=false;const B=p.buf&&p.buf.k==='ulti'?p.buf:null;if(B&&(p.dash>0||p.rush))B.t=BUFN;
  const fr=V.phase==='fight'&&p.uc>=100&&!p.rush&&!(p.dash>0)&&!(p.stp>0)&&!(p.stun>0)&&(!isAtk(p)||(p.act!=='ult'&&p.at>=p.mv.s+p.mv.a));
  if(fr&&(inp&&inp.ulti||B||(p.bot&&botWill(p)))){start(p);if(inp)inp.ulti=false}
  // Dash: im Ausholen bricht er die Ultimate ab, die Ladung bleibt (sie geht erst mit feuer() weg)
  if(p.br>0){const s=p.st,a=s.spd,b=s.as,A=s.spd=a*1.3,B=s.as=b*1.35;try{w0(p,inp)}finally{s.spd=s.spd===A?a:s.spd/1.3;s.as=s.as===B?b:s.as/1.35}}else w0(p,inp)};
 const d0=doStrike;doStrike=function(p,kind){if(kind==='ult'&&Wv&&Wv.arena)return feuer(p);return d0(p,kind)};

 // ---------------------------------------------------------- GESCHOSSE
 function upd(q){const V=Wv,o=V.P[q.o],k=q.age;if(!o){q.dead=true;return}
  switch(q.t){
  case'u_schwert':if(k===42){alle(q,q.r,m=>hau(o,q,m,100,{kb:5,frz:90,sx:q.x,sy:q.y}));wumm(q,q.r,'#dfe6ff',8)}if(k>88)q.dead=true;return;
  case'u_beben':if(k===1){alle(q,q.r,m=>{q.hs.push(m);hau(o,q,m,78,{kb:7,frz:60,sx:q.x,sy:q.y})});wumm(q,q.r,'#d8a060',8);ev({k:'puff',x:q.x,y:q.y-4,c:'#7a5432',n:30})}
   if(k===14){alle(q,q.r+44,m=>{if(!q.hs.includes(m))hau(o,q,m,34,{kb:5,sx:q.x,sy:q.y})});ev({k:'ring',x:q.x,y:q.y,r:q.r+44,c:'#d8a060'})}if(k>44)q.dead=true;return;
  case'u_wogen':for(let i=0;i<3;i++)if(k===12+i*26){const r=[54,86,116][i];alle(q,r,m=>hau(o,q,m,44,{kb:3,frz:40,sx:q.x,sy:q.y}));wumm(q,r,'#c8a070',6)}if(k>92)q.dead=true;return;
  case'u_blut':if(o.down||!(o.br>0)){q.dead=true;return}q.x=o.x;q.y=o.y;if(k===1){alle(q,q.r,m=>hau(o,q,m,24,{kb:6}));wumm(q,q.r,'#ff3040',5)}if(k%40===0)ev({k:'ring',x:q.x,y:q.y,r:20,c:'#ff3040'});return;
  case'u_wolf':{const v=3.5,t=ziele({x:q.x,y:q.y,team:o.team,slot:o.slot,z:hz(o)},120).find(m=>m!==o&&!q.hs.includes(m));let a=Math.atan2(q.vy/.8,q.vx);if(t){const d=Math.atan2((t.y-q.y)/.8,t.x-q.x)-a;a+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-.055,.055)}
   q.vx=Math.cos(a)*v;q.vy=Math.sin(a)*v*.8;if(!flug(q))return;alle(q,q.r,m=>{if(q.hs.includes(m))return;q.hs.push(m);if(hau(o,q,m,42,{kb:3,frz:50,sx:q.x-q.vx*3,sy:q.y-q.vy*3}))ev({k:'slash',x:m.x,y:m.y-20})});if(k%7===0)ev({k:'dust',x:q.x,y:q.y,d:q.vx>0?-1:1});if(k>104)aus(q,'#bfe8ff');return}
  case'u_hand':case'u_licht':{const h=q.t==='u_hand',T=h?34:26;if(k<=0){if(q.z2&&!q.z2.down&&!(q.z2.invis>0)){q.x=q.z2.x;q.y=q.z2.y}return}
   if(k===T){const n=alle(q,q.r,m=>{const d=hau(o,q,m,h?64:42,h?{frz:140}:{kb:2,frz:40});if(h&&d&&m.isHero&&!o.down)o.hp=Math.min(o.maxhp,o.hp+14)});wumm(q,q.r,h?'#3ddc84':'#fff2a0',4);if(h&&n)ev({k:'heal',x:o.x,y:o.y-30,c:'#3ddc84'})}if(k>(h?78:46))q.dead=true;return}
  case'u_wolke':if(k>=18&&k<=150&&k%18===0){const L=Wv.M.filter(m=>m.isHero&&!m.down&&dist(q,m)<q.r+6),t=L[Math.random()*L.length|0],a=Math.random()*TAU,d=Math.sqrt(Math.random())*q.r*.8;V.proj.push({t:'u_blitz',x:t?t.x:q.x+Math.cos(a)*d,y:t?t.y:q.y+Math.sin(a)*d*.8,vx:0,vy:0,age:0,r:22,o:q.o,S:q.S,hs:[]})}if(k>176)q.dead=true;return;
  case'u_blitz':if(k===14){alle(q,q.r,m=>hau(o,q,m,27,{frz:45,col:'#9fe8ff'}));ev({k:'zap',p:[[q.x+rnd(-10,10),q.y-92],[q.x,q.y]],c:'#9fe8ff'});ev({k:'spark',x:q.x,y:q.y-6,c:'#ffffff'});ev({k:'shake',v:3});ev({k:'sfx',s:'zap'})}if(k>24)q.dead=true;return;
  case'u_wurz':if(k===36){alle(q,q.r,m=>hau(o,q,m,44,{frz:150,col:'#9ae04a'}));wumm(q,q.r,'#7a5a30',6)}else if(k>36&&k<=132&&(k-36)%24===0)alle(q,q.r,m=>hau(o,q,m,12,{frz:40,col:'#9ae04a'}));if(k>150)q.dead=true;return;
  case'u_mond':{if(!q.zu&&k>57)q.zu=1;if(q.zu){const dx=o.x-q.x,dy=(o.y-q.y)/.8,L=Math.hypot(dx,dy);if(o.down||L<14||k>210){aus(q,'#ff4060');return}q.vx=dx/L*4.2;q.vy=dy/L*4.2*.8}
   if(!flug(q,()=>{if(q.zu)return true;q.zu=1;return false}))return;if(k%11===0)alle(q,q.r,m=>hau(o,q,m,30,{kb:1,heal:.35,dt:true,col:'#ff6070'}));return}
  case'u_sturm':if(!flug(q))return;alle(q,q.r,m=>{if(q.hs.includes(m))return;q.hs.push(m);hau(o,q,m,50,{kb:9,sx:q.x-q.vx*4,sy:q.y-q.vy*4,col:'#bff4ff'})});if(k>60)aus(q,'#bff4ff');return}}
 const aus=(q,c)=>{q.dead=true;ev({k:'puff',x:q.x,y:q.y-14,c,n:12})};
 // Weiterfliegen; an Mauer, Felswand oder Rand zerplatzen (oder stopp() entscheidet). false = diesen Schritt nicht bewegt
 function flug(q,stopp){const L=Math.hypot(q.vx,q.vy)||1;if(frei(q.x,q.y,q.vx/L,q.vy/L,17)){q.x+=q.vx;q.y+=q.vy;return true}if(!stopp||stopp())aus(q,'#d0d8e0');return false}
 const p0=updWProj;updWProj=function(){const V=Wv;if(!V||!V.arena)return p0();let da=false;for(const q of V.proj)if(q.t.startsWith('u_')){da=true;break}if(!da)return p0();const L=V.proj.filter(q=>q.t.startsWith('u_'));p0();
  const M=V.M;for(const q of L){V.M=V.en[q.o]||[];PJ=q;upd(q)}PJ=null;V.M=M;V.proj=V.proj.filter(q=>!q.dead)};

 // ---------------------------------------------------------- AUFLADUNG, SERIEN, KOPFGELD, ASSISTS
 const h0=hitArena;hitArena=function(p,m,base,o={}){if(p&&p.br>0)o=Object.assign({},o,{mul:(o.mul||1)*1.35,heal:(o.heal||0)+.2});
  const dd=h0(p,m,base,o);if(dd>0&&m&&m.isHero&&p&&p.isHero){const s=dd/m.maxhp;if(!now)laden(p,s*KD);laden(m,s*KT);if(!m.down)(m.hb||(m.hb={}))[p.slot]=Wv.frame}return dd};
 const SER={3:'MACHT JAGD',5:'BRINGT DEN STURM',7:'BEHERRSCHT DIE TIEFE'};
 const k0=arKO;arKO=function(v,k){const V=Wv,S=v.sr||0,hb=v.hb||{};k0(v,k);ende(v);v.sr=0;v.mn=0;v.hb=null;v.stun=0;
  const kk=k&&k.isHero&&k!==v?k:null;
  if(kk)laden(kk,KILL);if(kk&&REGEL.kopfgeld){kk.sr=(kk.sr||0)+1;kk.mn=kk.mn&&V.frame-kk.mT<=MT_?kk.mn+1:1;kk.mT=V.frame;
   if(S>=3){gainXP(kk,XB+30*Math.min(4,S-3));laden(kk,BOUNTY);ansage('KOPFGELD: '+nm(kk)+' HOLT '+nm(v),GOLD,1);ev({k:'num',x:kk.x,y:kk.y-78,v:'KOPFGELD!',c:GOLD,b:true})}
   if(kk.mn>1)ansage(nm(kk)+': '+(kk.mn===2?'DOPPEL-KILL':kk.mn===3?'DREIFACH-KILL':'MEGA-KILL'),arCol(kk),1,kk.slot);
   if(SER[kk.sr]&&!(kk.mn>1))ansage(nm(kk)+' '+SER[kk.sr],arCol(kk),1,kk.slot)}
  for(const s in hb){const q=V.P[s];if(!q||q===kk||q===v||q.gone||arFriend(q,v)||V.frame-hb[s]>AT)continue;q.ast=(q.ast||0)+1;gainXP(q,XA);laden(q,ASSIST);if(!q.down)ev({k:'num',x:q.x,y:q.y-64,v:'ASSIST',c:'#9fe8ff'})}};

 // ---------------------------------------------------------- ONLINE: Zusatzfelder am Arena-Schnappschuss (u je Held, an neue Ansagen)
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P){o.u=Wv.P.map(p=>p?[Math.floor(p.uc||0),p.sr||0,p.ast||0]:0);if(out.length)o.an=out;out=[]}return s0(o)};
 const a0=applyArenaSnap;applyArenaSnap=function(d){a0(d);const V=Wv;if(!V||!V.arena||!d.u)return;d.u.forEach((u,i)=>{const p=V.P[i];if(p&&u){p.uc=u[0];p.sr=u[1];p.ast=u[2]}});if(d.an)for(const a of d.an)zeige(V,a)};

 // ---------------------------------------------------------- ZEICHNEN: Boden-Teil (flach) und stehender Teil
 const E=.55,feind=q=>{const me=Wv.P[mySlot()],o=Wv.P[q.o];return!me||!o||!arFriend(me,o)};
 const oval=(x,y,r,f,s,a,lw)=>{ctx.save();ctx.globalAlpha=clamp(a,0,1);ctx.beginPath();ctx.ellipse(x,y,Math.max(0,r),Math.max(0,r*E),0,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw||1.5;ctx.stroke()}ctx.restore()};
 // Warnkreis: rot fuer Gegner, hell fuer das eigene Team; die innere Scheibe waechst bis zum Einschlag
 const warn=(q,r,u)=>{const c=feind(q)?'#ff4050':'#7fd0ff';oval(q.x,q.y,r,c,c,.16,1);oval(q.x,q.y,r*clamp(u,0,1),c,null,.26);oval(q.x,q.y,r,null,c,.9,1.6)};
 function boden(q){const k=q.age;switch(q.t){
  case'u_schwert':if(k<42)warn(q,q.r,k/42);else{oval(q.x,q.y,q.r*(1+(k-42)*.02),'#dfe6ff','#ffffff',.4*(1-(k-42)/46));riss(q,q.r,'#e8ecff',1-(k-42)/46)}return;
  case'u_beben':{const f=1-k/44;oval(q.x,q.y,q.r,'#5a3a20','#ffcf90',.45*f,2);riss(q,q.r,'#ffb060',f);if(k<22)oval(q.x,q.y,q.r+(44*k/14),null,'#ffd8a0',.8*(1-k/22),3);return}
  case'u_wogen':for(let i=0;i<3;i++){const T=12+i*26,r=[54,86,116][i];if(k<T&&k>=T-26)warn(q,r,(k-T+26)/26);else if(k>=T&&k<T+18){const f=1-(k-T)/18;oval(q.x,q.y,r,'#6a4a2a','#ffd8a0',.5*f,3);riss(q,r,'#ffb060',f)}}return;
  case'u_blut':oval(q.x,q.y,18+Math.sin(tick*.25)*2,'#ff2030','#ff6070',.4,1.5);return;
  case'u_schnitt':oval(q.x,q.y,q.r,'#3a1060','#d0a0ff',.4*(1-Math.max(0,k-48)/14),1.5);return;
  case'u_hand':if(k>0)k<34?warn(q,q.r,k/34):oval(q.x,q.y,q.r,'#103a20','#3ddc84',.5*(1-(k-34)/44));return;
  case'u_licht':if(k>0)k<26?warn(q,q.r,k/26):oval(q.x,q.y,q.r*1.1,'#fff2a0','#ffffff',.7*(1-(k-26)/20));return;
  case'u_wolke':{const c=feind(q)?'#ff4050':'#7fd0ff',a=Math.min(1,k/12,(176-k)/14);oval(q.x,q.y,q.r,'#102038',c,.3*a,1);oval(q.x,q.y,q.r,null,c,.8*a,1.5);return}
  case'u_blitz':if(k<14)warn(q,q.r,k/14);else oval(q.x,q.y,q.r,'#dff6ff','#ffffff',.7*(1-(k-14)/10));return;
  case'u_wurz':if(k<36)warn(q,q.r,k/36);else{const a=Math.min(1,(150-k)/20);oval(q.x,q.y,q.r,'#2a3a10','#9ae04a',.4*a,1.5);ctx.save();ctx.globalAlpha=.8*clamp(a,0,1);ctx.strokeStyle='#6a4a2a';ctx.lineWidth=2.5;for(let i=0;i<9;i++){const w=i*TAU/9+.3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.quadraticCurveTo(q.x+Math.cos(w+.5)*q.r*.5,q.y+Math.sin(w+.5)*q.r*.5*E,q.x+Math.cos(w)*q.r*.93,q.y+Math.sin(w)*q.r*.93*E);ctx.stroke()}ctx.restore()}return;
  case'u_wolf':oval(q.x,q.y,16,'#80c0ff',null,.25);return;
  case'u_mond':oval(q.x,q.y,q.r,'#ff2040',null,.22);return;
  case'u_sturm':oval(q.x,q.y,q.r,'#a0f0ff',null,.2);return}}
 function riss(q,r,c,a){if(a<=0)return;ctx.save();ctx.globalAlpha=clamp(a,0,1);ctx.strokeStyle=c;ctx.lineWidth=2;for(let i=0;i<8;i++){const w=i*TAU/8+.2;ctx.beginPath();ctx.moveTo(q.x+Math.cos(w)*r*.15,q.y+Math.sin(w)*r*.15*E);ctx.lineTo(q.x+Math.cos(w+.16)*r*.5,q.y+Math.sin(w+.16)*r*.5*E);ctx.lineTo(q.x+Math.cos(w-.05)*r*.95,q.y+Math.sin(w-.05)*r*.95*E);ctx.stroke()}ctx.restore()}
 const zacken=(q,b,h,n,c1,c2)=>{if(h<=0)return;for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*2,x=q.x+u*b,g=h*(1-Math.abs(u)*.55)*(i%2?1:.7),y=q.y+(i%2?3:-2);poly(ctx,[{x:x-6,y},{x:x+u*5,y:y-g},{x:x+6,y}],OUT);poly(ctx,[{x:x-4.5,y},{x:x+u*5,y:y-g+2},{x:x+.5,y}],c1);poly(ctx,[{x:x+.5,y},{x:x+u*5,y:y-g+2},{x:x+4.5,y}],c2)}};
 function sichel(q,r,c1,c2){ctx.save();ctx.translate(q.x,q.y-18);ctx.rotate(Math.atan2(q.vy,q.vx));for(let i=2;i>=0;i--){ctx.globalAlpha=i?.22/i+.05:.92;ctx.fillStyle=i?c1:c1;ctx.beginPath();ctx.arc(-i*9,0,r,-1.35,1.35);ctx.arc(-i*9-r*.42,0,r*.92,1.12,-1.12,true);ctx.closePath();ctx.fill()}
  ctx.globalAlpha=.95;ctx.strokeStyle=c2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r-.5,-1.25,1.25);ctx.stroke();ctx.restore()}
 function hoch(q){const k=q.age,x=q.x,y=q.y,c=ctx;switch(q.t){
  case'u_schwert':{const u=(k-28)/14;if(u<0)return;const L=k>=42,a=L?clamp((88-k)/24,0,1):1,Y=y+2-(L?0:150*(1-u));c.save();c.globalAlpha=a;hdGlow(x,Y-46,46,'190,205,255',.5*a,1.4);
   poly(c,[{x:x-9,y:Y-76},{x:x+9,y:Y-76},{x:x+7,y:Y-12},{x,y:Y},{x:x-7,y:Y-12}],OUT);poly(c,[{x:x-7,y:Y-76},{x,y:Y-76},{x,y:Y-3},{x:x-5.5,y:Y-12}],'#f4f7ff');poly(c,[{x,y:Y-76},{x:x+7,y:Y-76},{x:x+5.5,y:Y-12},{x,y:Y-3}],'#aebbe6');
   rc(c,x,Y-79,40,8,OUT);rc(c,x,Y-79,37,5,'#d4b050');rc(c,x,Y-92,7,20,OUT);rc(c,x,Y-92,4.5,18,'#4a3a5a');circ(c,x,Y-104,5,OUT);circ(c,x,Y-104,3.6,'#c02030');c.restore();return}
  case'u_beben':zacken(q,q.r*.62,42*Math.min(1,k/4)*clamp((44-k)/16,0,1),9,'#b08a5a','#6a4a2a');return;
  case'u_wogen':for(let i=0;i<3;i++){const T=12+i*26;if(k>=T&&k<T+22)zacken(q,[54,86,116][i]*.62,(26+i*8)*Math.min(1,(k-T)/3)*clamp((T+22-k)/10,0,1),7+i*2,'#c8a070','#7a5432')}return;
  case'u_blut':hdGlow(x,y-24,34,'255,40,50',.34+.12*Math.sin(tick*.3),1.2);for(let i=0;i<7;i++){const v=(tick*.035+i*.37)%1,a=i*.9+tick*.05,X=x+Math.cos(a)*15,Y=y-v*46;c.save();c.globalAlpha=(1-v)*.85;poly(c,[{x:X-2.5,y:Y},{x:X,y:Y-9},{x:X+2.5,y:Y}],i%2?'#ff4050':'#ff9040');c.restore()}return;
  case'u_schnitt':{const a=clamp((62-k)/10,0,1);c.save();c.globalAlpha=a;hdGlow(x,y-20,46,'150,70,230',.3*a,1);for(let i=0;i<6;i++){const s=Math.sin((k>>1)*12.9+i*78.2)*43758.5,u=s-Math.floor(s),w=u*Math.PI,r=24+u*22,X=x+Math.cos(i*2.1+k)*14,Y=y-22+Math.sin(i*1.7+k)*10;c.strokeStyle=i%2?'#ffffff':'#c890ff';c.lineWidth=i%2?1.4:2.6;c.beginPath();c.moveTo(X-Math.cos(w)*r,Y-Math.sin(w)*r*.6);c.lineTo(X+Math.cos(w)*r,Y+Math.sin(w)*r*.6);c.stroke()}c.restore();return}
  case'u_wolf':{const sg=q.vx<0?-1:1,ph=k*.5,A=clamp((84-k)/12,0,1)*Math.min(1,k/5);c.save();c.globalAlpha=.9*A;hdGlow(x,y-20,30,'140,210,255',.4*A,1);c.translate(x,y);c.scale(sg*.78,.78);
   for(const[g,col]of[[3,OUT],[0,'#bfe8ff']]){el(c,0,-26,22+g*.6,10+g*.6,0,col);el(c,18,-32,10+g*.6,9+g*.6,0,col);if(!g){pl(c,[[22,-36],[38,-30],[38,-26],[22,-26]],col);pl(c,[[12,-38],[15,-50],[20,-38]],col);pl(c,[[18,-38],[22,-49],[25,-36]],'#8fc8f0')}for(const[lx,o]of[[-14,0],[-8,1.6],[10,3.1],[16,4.7]])sline(c,4+g*.6,col,lx,-20,lx+Math.sin(ph+o)*9,-1)}
   tail(c,[[-20,-28],[-32,-34],[-42,-32]],8,'#bfe8ff');circ(c,27,-34,1.8,'#2060ff');c.restore();return}
  case'u_hand':{if(k<34)return;const r=Math.min(1,(k-34)/6),top=y-54*r,f=clamp((78-k)/14,0,1);c.save();c.globalAlpha=f;hdGlow(x,y-24,34,'60,220,130',.4*f,1.1);rc(c,x,(y+top+18)/2,14,y-top-18,OUT);rc(c,x,(y+top+18)/2,10.5,y-top-18,'#9fd8a8');rc(c,x,top+12,23,15,OUT);rc(c,x,top+12,19.5,12,'#cfe8d0');
   for(let i=0;i<4;i++){const a=x-8+i*5.2,b=x-9.5+i*6,t=top-8+Math.abs(i-1.5)*3+Math.min(6,(k-40)*.5);Lp(c,{x:a,y:top+8},{x:b,y:t},4.6,OUT);Lp(c,{x:a,y:top+8},{x:b,y:t},2.6,'#e8f4e8')}c.restore();return}
  case'u_licht':{if(k<=0)return;if(k<26){c.save();c.globalAlpha=.55;Lp(c,{x,y:y-140},{x,y},1.2,'#fff2a0');c.restore();return}const f=clamp((46-k)/14,0,1),w=16*Math.min(1,f+.3);c.save();c.globalAlpha=.4*f;c.fillStyle='#ffe890';c.fillRect(x-w,y-140,w*2,141);c.globalAlpha=.95*f;c.fillStyle='#fffdf0';c.fillRect(x-w*.45,y-140,w*.9,141);c.restore();hdGlow(x,y-8,40,'255,240,160',.7*f,.6);return}
  case'u_wolke':{const a=clamp(Math.min(k/14,(176-k)/14),0,1);c.save();c.globalAlpha=.8*a;for(const[l,col]of[[2.5,OUT],[0,'#3a4a6a'],[-4,'#5a6e94']])for(let i=0;i<9;i++){const u=i/8-.5;circ(c,x+u*128+Math.sin(tick*.04+i*2)*3,y-98+(i%2?5:-3)-(l<0?3:0),Math.max(2,17-Math.abs(u)*12+l),col)}c.restore();if(tick%9<2)hdGlow(x+Math.sin(tick)*40,y-96,30,'190,230,255',.8*a,.7);return}
  case'u_blitz':if(k>=14){const f=1-(k-14)/10;c.save();c.globalAlpha=clamp(f,0,1);for(const[w,col]of[[6,'#5fb8ff'],[2.4,'#ffffff']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x+6,y-92);for(let i=1;i<6;i++)c.lineTo(x+(i===5?0:Math.sin(i*7.3+q.x)*9),y-92+i*18.4);c.stroke()}c.restore();hdGlow(x,y-6,28,'170,225,255',.8*f,.7)}return;
  case'u_wurz':{if(k<36)return;const e=Math.min(1,(k-36)/7)*clamp((150-k)/18,0,1);for(const[a,b]of[[-52,-3],[-26,4],[0,-4],[26,5],[52,-2]])drawRoots(x+a,y+b,e);return}
  case'u_mond':hdGlow(x,y-18,44,'255,40,70',.4,1);sichel(q,30,'#d01030','#ffb0b8');return;
  case'u_sturm':hdGlow(x,y-18,30,'150,240,255',.35,1);sichel(q,21,'#8fe8f8','#ffffff');return}}
 const b0=drawArenaBG;drawArenaBG=function(){b0();for(const q of Wv.proj)if(q.t.startsWith('u_'))withP(q.x,q.y,()=>boden(q))};
 const z0=drawWProj;drawWProj=function(q){if(q.t.startsWith('u_'))return hoch(q);return z0(q)};
 // Platzbedarf der beiden Teile fuer die 3D-Darstellung: f flach am Boden (Radius), h stehend [links,rechts,oben,unten]
 const HB={schwert:[26,26,262,8],beben:[58,58,50,10],wogen:[84,84,50,10],blut:[38,38,66,12],schnitt:[58,58,62,22],wolf:[38,38,50,8],hand:[34,34,72,10],licht:[42,42,142,22],wolke:[92,92,126,4],blitz:[30,30,96,20],wurz:[66,66,30,12],mond:[46,46,64,28],sturm:[36,36,50,16]};
 function box(q){const n=q.t.slice(2),k=q.age,r=n==='beben'?q.r+46:n==='wogen'?[54,86,116][k<12?0:k<38?1:2]+4:n==='blut'?22:n==='wolf'?17:q.r*1.1+3,
   h=n==='schwert'?k>=28:n==='hand'?k>=34:n==='licht'?k>0:n==='blitz'?k>=14:n==='wurz'?k>=36:n==='wogen'?k>=12:true,H=HB[n];
  return{f:(n==='hand'||n==='licht')&&k<=0?0:r,h:h?n==='schwert'&&k>=42?[46,46,112,8]:n==='schwert'?[26,26,112+150*(1-(k-28)/14),8]:H:null}}
 // Kopfgeld-Zeichen: Goldmuenze mit Totenkopf, Mitte bei (x,y)
 function schild(x,y,n){const b=Math.sin(tick*.12)*.6;circ(ctx,x,y+b,5.4,'#3a2400');circ(ctx,x,y+b,4.5,n>=7?'#ff9030':n>=5?'#ffb838':GOLD);circ(ctx,x,y-.6+b,2.7,'#fff8e0');ctx.fillStyle='#fff8e0';ctx.fillRect(x-1.4,y+1.2+b,2.8,1.8);ctx.fillStyle='#3a2400';ctx.fillRect(x-1.7,y-1+b,1.3,1.4);ctx.fillRect(x+.5,y-1+b,1.3,1.4)}
 const dx=p=>-26;
 const v0=drawWPlayer;drawWPlayer=function(p){v0(p);const V=Wv;if(!V||!V.arena||A3D.on||!(p.sr>=3)||p.down)return;schild(p.x+dx(p),p.y-(50*lookC(p.ci,p.evo).scale*AH.BILD+8)-6-ANZ.nh(p)+ANZ.dy(p),p.sr)};

 // ---------------------------------------------------------- HUD: goldene Leiste, Assists, Ansagen
 // Platz der laufenden Ansage {y,w} oder null
 function kasten(){const V=Wv,a=V.an&&V.an[0];return a&&V.phase!=='over'?{y:arEvoPending()?94:V.am==='ctp'?42:V.kc?53:30,w:a.s.length*8+14}:null}
 function hud(){const V=Wv,me=V.P[mySlot()];
  if(me&&V.phase!=='over'){const u=clamp((me.uc||0)/100,0,1),full=u>=1;if(full&&!V.uR&&V.phase==='fight')sfx('select');V.uR=full;}   // gezeichnet wird die Ladung von ANZ (anzeige.js)
  const Q=V.an;if(!Q||!Q.length||V.phase==='over')return;const a=Q[0];if(a.t<0)a.t=tick;const d=tick-a.t,D=Q.length>1?50:105;if(d>=D){Q.shift();return}
  HUDA.banner(a.s,a.c,kasten().y-3,d,D)}   // Bild: hud_ansage.js
 const r0=arenaHUD;arenaHUD=function(){r0();hud()};
 return{U,hau,ok,winkel,start,feuer,laden,ansage,kasten,boden,box,schild,dx,ladung:p=>clamp((p&&p.uc||0)/100,.001,1)}})();
