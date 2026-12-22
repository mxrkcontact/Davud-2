// Fallen Thrones - 3 gegen 3: Spielart NUR EIN THRON (381), 2D und 3D
// Teil 1: zwei Minuten normales 3 gegen 3, das Team mit mehr K.o. kommt weiter (Gleichstand: das naechste K.o. entscheidet).
// Teil 2: aus der Mitte steigt ein Thron. Die drei Sieger kaempfen 30 Sekunden jeder gegen jeden. Wer auf dem Thron sitzt, sammelt Zeit und laesst sich herunterstossen. Die drei Verlierer stehen am Rand und duerfen je einmal werfen: Heilung oder Stein, auf wen sie wollen
// =====================================================================================
// TEAMNUMMERN: im Teil 2 hat jeder eine eigene (2 + Platz), damit alle Stellen mit q.team!==p.team von selbst stimmen. t0(p) = das alte Team. Vor dem Ende bekommen alle ihr altes Team zurueck, darum bleiben Jubel, Tabelle und Pokale wie sie sind: Wv.win = Team des Koenigs, Wv.kg = Platz des Koenigs
// Wv.th = {T Team der Sieger, f Plaetze der drei, x,y Thron, s wer sitzt oder -1, z Bilder auf dem Thron je Platz, b 1 = Teil 2 laeuft, a Wertung 'a' oder 'b', w fliegende Wuerfe, d wer schon geworfen hat, e 1 = Zeit um, wer sitzt gewinnt}
// p.thR = steht am Rand: nicht angreifbar, bewegt sich nicht, wirft
// Wertung: J3a LAENGSTE ZEIT (Empfehlung) oder J3b WER AM ENDE SITZT. ?j3=a|b, der Host bestimmt
const NURTHRON=(()=>{
 // Startwerte, kein Balance-Test. NAH Abstand zum Hinsetzen, STURZ Anteil Leben bis zum Herunterfallen, SPERR Bilder bis zum naechsten Hinsetzen, WEG Bilder nach einem K.o., HEIL und STEIN Anteil vom vollen Leben
 const ZEIT1=120*60,ZEIT2=30*60,NACHSP=20*60,NAH=17,STURZ=.2,SPERR=75,WEG=150,HEIL=.45,STEIN=.22,FLUG=44,YS=1.25,G='#ffd040',GD='#a8700c',ROT='#ff5a5a',BLAU='#4fa8ff',TAU=6.2832,Z=Math.random;
 let art='a';try{const u=new URLSearchParams(location.search).get('j3');if(u==='a'||u==='b')art=u}catch(e){}
 const ich=()=>Wv&&Wv.P&&Wv.P[mySlot()],an=()=>SPIEL.an('thron'),lebt=SPIEL.lebt,TH=()=>an()?Wv.th:null,teil2=()=>{const t=TH();return t&&t.b?t:null};
 const t0=(p,V=Wv)=>p.team<2?p.team:V.th&&V.th.f.includes(p.slot)?V.th.T:1-(V.th?V.th.T:0),sitzt=p=>{const t=teil2();return!!t&&!!p&&t.s===p.slot},dabei=p=>{const t=TH();return!!t&&!!p&&t.f.includes(p.slot)},weit=(p,q)=>Math.hypot(p.x-q.x,(p.y-q.y)*YS);
 // Alte Stellen, die mit der Teamnummer in Listen greifen: Farben ab 2 sind rot, der Startplatz bleibt der des alten Teams
 for(let i=2;i<8;i++){Object.defineProperty(TCOL,i,{value:ROT,enumerable:false,configurable:true});Object.defineProperty(TNM,i,{value:'ROT',enumerable:false,configurable:true})}
 const basis=t=>{const p=Wv.P[t-2];return p?t0(p):0};
 if(typeof K3D!=='undefined'){const v0=K3D.view;K3D.view=function(V,s){const p=V&&V.P&&V.P[s];if(!p||p.team<2||V.am!=='thron')return v0.call(K3D,V,s);const t=p.team;p.team=t0(p,V);try{return v0.call(K3D,V,s)}finally{p.team=t}}}

 // ---------------------------------------------------------- TEIL 1
 const init=V=>{V.timer=ZEIT1;V.th=null;V.kg=-1;V.kx=Array.from({length:6},()=>Array(6).fill(0));for(const p of V.P)p.thR=0};   // kx[Opfer][Taeter]
 function ko(v,k){const V=Wv;if(!k||!k.isHero||k===v)return;if(V.kx)V.kx[v.slot][k.slot]++;if(!V.th)V.score[k.team]++}
 function takt(V){const t=V.th;if(t)return t.b?takt2(V,t):0;if(V.timer<=0&&!V.vl&&V.score[0]===V.score[1])SPIEL.verlaengern(V,'NAECHSTES K.O. ENTSCHEIDET')}
 function sieg(V){if(V.kg>=0)return V.th.T;if(V.th)return-1;const[a,b]=V.score;if(V.timer>0)return-1;
  if(a!==b)start(V,a>b?0:1);else if(V.vl>60*60){const d=t=>V.P.reduce((s,p)=>s+(p.team===t?p.dmg:0),0);start(V,d(0)>=d(1)?0:1)}return-1}

 // ---------------------------------------------------------- UEBERGANG: Ansage, dann stehen die drei gleich weit vom Thron
 function start(V,T){const m=SPIEL.mitte();V.vl=0;V.th={T,f:V.P.filter(p=>p&&p.team===T).map(p=>p.slot),x:m.x,y:m.y,s:-1,z:Array(6).fill(0),b:0,a:art,w:[],d:Array(6).fill(0),e:0,sch:0};
  AU.ansage('NUR EINER WIRD KOENIG',G,1);ev({k:'sfx',s:'matchball'});ev({k:'kam',x:m.x,y:m.y,z:1.2,t:150});ev({k:'shake',v:6});ev({k:'ring',x:m.x,y:m.y,r:60,c:G});ev({k:'puff',x:m.x,y:m.y-8,c:G,n:30});SPIEL.pause(V,210,60,T)}
 const ok=(x,y,h)=>{const M=arSz();if(x<34||y<34||x>M.w-34||y>M.h-34)return false;if(!Wv.v3)return APIL.every(q=>Math.hypot(q[0]-x,q[1]-y)>26);return K3D.inside(x,y)&&!H3.bl(x,y,K3D.hAt(x,y)+2)&&!H3.objAt(x,y)&&!!H3.nav().reach[K3D.idx(x,y)]&&(h==null||Math.abs(K3D.hAt(x,y)-h)<3)};
 const um=(t,r,a)=>[t.x+Math.cos(a)*r,t.y+Math.sin(a)*r/YS];
 // Drei Plaetze mit genau demselben Abstand, moeglichst im gleichen Winkel zueinander
 function ring(t){const D=Wv.v3?K3D.toWorldD(K3D.view(Wv,t.f[0]),0,1):[0,1],a0=Math.atan2(D[1]*YS,D[0]);
  for(const eben of[1,0])for(const r of[120,105,135,90,75,150])for(let i=0;i<24;i++){const a=a0+(i&1?1:-1)*(i+1>>1)/24*TAU,L=[0,1,2].map(k=>um(t,r,a+k*TAU/3)),h=Wv.v3?K3D.hAt(L[0][0],L[0][1]):0;if(L.every(q=>ok(q[0],q[1],eben?h:null)))return L}return[0,1,2].map(k=>um(t,60,k*TAU/3))}
 // Verlierer: weit draussen, aber so, dass der Thron im Bild bleibt
 function rand(t,weg){const L=[];for(const r of[190,175,160,145,130,110])for(let i=0;i<30&&L.length<3;i++){const q=um(t,r,i/30*TAU+.2);if(ok(q[0],q[1])&&weg.concat(L).every(k=>Math.hypot(k[0]-q[0],(k[1]-q[1])*YS)>80))L.push(q)}while(L.length<3)L.push(um(t,100,L.length*2+1));return L}
 function hin(p,q,t){p.x=p.lx=q[0];p.y=p.ly=q[1];if(Wv.v3)H3.place(p);p.f=t.x>=p.x?1:-1;p.aim=p.la=p.lr=Math.atan2((t.y-p.y)*YS,t.x-p.x);Object.assign(p,{kvx:0,kvy:0,mv:null,rush:null,buf:null,fl:null,flug:0})}
 function neu(V){const t=V.th;if(!t)return;t.b=1;V.timer=ZEIT2;V.tb=Array.from({length:8},()=>({f:-99,s:-1}));V.al=[];V.tw=[];V.pk=[];V.mi=null;V.mt=0;
  for(const c of V.cr)if(c.hp>0&&weit(c,t)<150){c.hp=0;arBreak(c)}if(V.v3)for(const w of V.wl)if(w.hp>0&&Math.hypot(w.x-t.x,(w.y-t.y)*YS)<150)H3.broke(w,null);
  t.r=ring(t);const R=rand(t,t.r),A=V.P.filter(p=>p&&t.f.includes(p.slot)),B=V.P.filter(p=>p&&!t.f.includes(p.slot));A.sort((a,b)=>a.bot-b.bot).forEach((p,i)=>hin(p,t.r[i%3],t));B.forEach((p,i)=>{hin(p,R[i%3],t);p.thR=1;p.thW=240+(Z()*3+i*2.4)*150|0});
  for(const p of V.P)if(p){p.team=2+p.slot;p.kr=p.kr|0;p.item=null;p.pkt=0;if(p.ai)p.ai=null}}
 // Nach einem K.o. zurueck auf einen der drei Plaetze, dort wo gerade am wenigsten los ist
 {const s0=arSpawnPos;arSpawnPos=function(p){const t=teil2();if(!t||!t.r)return s0(p);const V=Wv,L=t.r.map(q=>[q,Math.min(...V.P.filter(o=>o&&o!==p&&lebt(o)&&!o.thR).map(o=>Math.hypot(o.x-q[0],(o.y-q[1])*YS)),999)]).sort((a,b)=>b[1]-a[1]);hin(p,L[0][0],t)}}

 // ---------------------------------------------------------- TEIL 2. Beim Hinsetzen rutscht der Held zehn Bilder nach vorn (t.n), so dreht er sich zum Betrachter
 function ab(p,wucht,von){const t=Wv.th;t.s=-1;t.sch=0;p.thS=Wv.frame+SPERR;if(!wucht)return;const a=von?Math.atan2((p.y-von.y)*YS,p.x-von.x):Z()*TAU;p.kvx=Math.cos(a)*7;p.kvy=Math.sin(a)*7/YS;p.stun=Math.max(p.stun||0,18);ev({k:'num',x:r1(p.x),y:r1(p.y-64),v:'HERUNTER!',c:ROT,b:true});ev({k:'ring',x:r1(t.x),y:r1(t.y),r:34,c:'#ffffff'});ev({k:'sfx',s:'heavy',x:r1(t.x),y:r1(t.y)});ev({k:'shake',v:4})}
 function hoch(p){const t=Wv.th;t.s=p.slot;t.n=0;t.sch=0;t.hp=p.hp;p.inv=Math.min(p.inv,8);p.kvx=p.kvy=0;ev({k:'ring',x:r1(t.x),y:r1(t.y),r:40,c:G});ev({k:'puff',x:r1(t.x),y:r1(t.y-20),c:G,n:16});ev({k:'sfx',s:'lvl',x:r1(t.x),y:r1(t.y)})}
 function takt2(V,t){wuerfe(V,t);const p=t.s>=0?V.P[t.s]:null;
  if(p){if(!lebt(p)||p.luft||p.flug>0)ab(p);else{t.sch+=Math.max(0,t.hp-p.hp);t.hp=p.hp;if(t.sch>=p.maxhp*STURZ)ab(p,1,p.wm&&V.P[p.wm[0]]);else{const n=Math.max(0,10-++t.n),D=n&&V.v3?K3D.toWorldD(K3D.view(V,p.slot),0,1):[0,1];p.x=p.lx=t.x-D[0]*n;p.y=p.ly=t.y-D[1]*n;p.kvx=p.kvy=0;t.z[p.slot]++;p.pkt=t.z[p.slot];if(t.e)return kroenen(V,p.slot)}}}
  if(t.s<0){let b=null,d=NAH;for(const s of t.f){const q=V.P[s];if(!lebt(q)||q.luft||q.flug>0||q.stun>0||(q.thS||0)>V.frame)continue;const e=weit(q,t);if(e<d){d=e;b=q}}if(b)hoch(b)}
  for(const q of V.P)if(q&&q.thR&&q.bot&&!t.d[q.slot])botWurf(V,t,q);
  if(V.timer===600)AU.ansage(t.a==='b'?'NOCH 10 SEKUNDEN: WER AM ENDE SITZT, GEWINNT':'NOCH 10 SEKUNDEN',G,1);
  if(V.timer>0)return;const L=t.f.slice().sort((a,b)=>t.z[b]-t.z[a]);
  if(!t.e){if(t.a==='b'){if(t.s>=0)return kroenen(V,t.s)}else if(t.z[L[0]]>0&&t.z[L[0]]>t.z[L[1]])return kroenen(V,L[0]);t.e=1;SPIEL.verlaengern(V,'WER SICH SETZT, GEWINNT')}
  else if(V.vl>NACHSP)kroenen(V,t.f.slice().sort((a,b)=>t.z[b]-t.z[a]||V.P[b].hp/V.P[b].maxhp-V.P[a].hp/V.P[a].maxhp)[0])}
 function kroenen(V,s){const t=V.th;V.kg=s;t.s=s;t.w=[];for(const p of V.P)if(p)p.team=t0(p);V.fh=[r1(t.x),r1(t.y),SPIEL.hAt(t.x,t.y)];ev({k:'puff',x:t.x,y:t.y-30,c:G,n:40});arCheckWin()}
 // Im Jubel sitzt der Koenig auf dem Thron, seine zwei Mitspieler stehen daneben (arena_jubel.js hat die drei schon aufgestellt)
 function thronen(V){const t=V.th;V.jt=1;const v=V.v3?K3D.view(V,V.kg):0,D=V.v3?K3D.toWorldD(v,1,0):[1,0],l=Math.hypot(D[0],D[1])||1;let i=0;for(const s of t.f){const p=V.P[s];if(!p)continue;const k=s===V.kg?0:i++?-1:1;p.x=p.lx=t.x+D[0]/l*48*k;p.y=p.ly=t.y+D[1]/l*48*k/YS;if(V.v3)p.z=K3D.hAt(p.x,p.y)}}
 // Eingabe: wer sitzt, laeuft nicht, ein DASH springt herunter. Wer am Rand steht, tut nichts ausser werfen
 const nichts=()=>({ax:0,ay:0});
 function filter(p,i){if(!i||!teil2())return i;if(p.thR)return nichts();if(!sitzt(p))return i;if(i.dash&&!(p.dcd>0)){ab(p);return i}return Object.assign({},i,{ax:0,ay:0,dash:false})}
 {const h0=H3.hero;H3.hero=function(p,i){return h0(p,filter(p,i))};const u0=updWP;updWP=function(p,i){return u0(p,Wv&&Wv.v3?i:filter(p,i))}}
 {const e0=arEnemies;arEnemies=function(){e0();if(teil2())Wv.en=Wv.en.map((L,s)=>Wv.P[s]&&Wv.P[s].thR?[]:L.filter(q=>!q.thR))}
  const h1=hitArena;hitArena=function(p,m,b,o){return teil2()&&(m&&m.thR||p&&p.thR&&!WU)?0:h1(p,m,b,o)};const u1=hurtP;hurtP=function(p,d,s){return teil2()&&p&&p.thR?undefined:u1(p,d,s)}}

 // ---------------------------------------------------------- WERFEN. a: 0 Heilung, 1 Stein. z: Platz des Ziels
 let WU=false;const NW=['HEILUNG','STEIN'];
 const kann=(p,z)=>{const t=teil2();return!!t&&Wv.phase==='fight'&&!!p&&!!p.thR&&!t.d[p.slot]&&(z===undefined||t.f.includes(z)&&lebt(Wv.P[z]))};
 function werfen(s,a,z,grund){const V=Wv,p=V.P[s];a=a?1:0;if(!kann(p,z))return false;const t=V.th,q=V.P[z];t.d[s]=1;t.w.push({a,o:s,z,x:p.x,y:p.y,n:0});p.f=q.x>=p.x?1:-1;
  AU.ansage((a?arName(p)+' WIRFT EINEN STEIN AUF ':arName(p)+' HEILT ')+arName(q)+(grund?': '+grund:''),a?'#ff9a70':'#8dffb0',0);ev({k:'sfx',s:'swing',x:r1(p.x),y:r1(p.y)});return true}
 function wuerfe(V,t){for(const w of t.w){w.n++;if(w.n<FLUG)continue;w.weg=1;const q=V.P[w.z],p=V.P[w.o];if(!lebt(q))continue;
   if(!w.a){q.hp=Math.min(q.maxhp,q.hp+q.maxhp*HEIL);if(t.s===q.slot)t.hp=q.hp;ev({k:'heal',x:r1(q.x),y:r1(q.y-30),c:'#7dff9a'});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:34,c:'#7dff9a'});ev({k:'num',x:r1(q.x),y:r1(q.y-60),v:'+'+Math.round(q.maxhp*HEIL),c:'#7dff9a',b:true});ev({k:'sfx',s:'magic',x:r1(q.x),y:r1(q.y)})}
   else{q.inv=0;const oben=t.s===q.slot;WU=true;try{hurtP(q,q.maxhp*STEIN,null)}finally{WU=false}ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#a8a098',n:26});ev({k:'num',x:r1(q.x),y:r1(q.y-50),v:Math.round(q.maxhp*STEIN),c:'#ffb090',b:true});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});ev({k:'shake',v:3});if(oben)ab(q,1,p);else q.stun=Math.max(q.stun||0,24);if(q.hp<=0||q.down){q.down=true;arKO(q,null)}}}
  t.w=t.w.filter(w=>!w.weg)}
 // Bots: Heilung fuer den, der sie am wenigsten besiegt hat, Stein auf den, der sie am meisten besiegt hat. Der Grund steht in der Ansage
 const mal=(n,a)=>n===0?'HAT MICH NIE BESIEGT':a?'HAT MICH '+n+' MAL BESIEGT':'HAT MICH NUR '+n+' MAL BESIEGT';
 function botWurf(V,t,p){const seit=ZEIT2-V.timer;if(seit<p.thW)return;const K=V.kx[p.slot],L=t.f.slice().sort((a,b)=>K[a]-K[b]||t.z[a]-t.z[b]),lieb=L[0],boes=L[2],F=V.P[lieb],B=V.P[boes],eilig=seit>ZEIT2-420;
  const stein=K[boes]>0&&lebt(B)&&(t.s===boes||eilig),heil=lebt(F)&&(F.hp<F.maxhp*.6||eilig);if(stein&&(!heil||Z()<.6))werfen(p.slot,1,boes,mal(K[boes],1));else if(heil)werfen(p.slot,0,lieb,mal(K[lieb],0))}
 {const o0=onHostData;onHostData=function(s,d){if(d&&d.t==='wurf'){if(teil2())werfen(s,d.a?1:0,d.z|0);return}o0(s,d)}}
 // Mensch am Rand: erst HEILUNG oder STEIN, dann das Gesicht. Zwei Tipps. Tasten 1 und 2, dann 1 bis 3
 let wahl=-1,AUS=false;const frei=()=>{AUS=true;try{return!overlayUp()}finally{AUS=false}};   // frei: keine andere Tafel offen
 // Am Handy gehoert am Rand der ganze Bildschirm der Auswahl: ohne das wuerde die linke Haelfte zum Steuerkreis und HEILUNG waere nicht zu treffen
 {const o0=overlayUp;overlayUp=function(){const me=!AUS&&scene==='arena'&&teil2()&&ich();return!!(me&&me.thR&&Wv.phase==='fight')||o0()}}
 const KN=[[W/2-104,H-48,100,34],[W/2+4,H-48,100,34]],GE=i=>[W/2-108+i*74,H-64,68,56];
 function eingabe(){const me=ich(),t=teil2();if(!kann(me)){wahl=-1;return}const zi=[1,2,3].findIndex(n=>anyP(['Digit'+n]));
  if(wahl<0){let k=KN.findIndex(r=>clickR(...r));if(k<0&&zi>=0&&zi<2)k=zi;if(k>=0){wahl=k;sfx('select');mouse.click=false}return}
  if(anyP(['Escape'])||clickR(W/2-30,H-86,60,18)){wahl=-1;mouse.click=false;return}
  let i=t.f.findIndex((s,j)=>clickR(...GE(j)));if(i<0&&zi>=0)i=zi;if(i<0||!kann(me,t.f[i]))return;mouse.click=false;const a=wahl,z=t.f[i];wahl=-1;sfx('dash');if(NET.role==='guest'){sendHost({t:'wurf',a,z});t.d[me.slot]=1}else werfen(me.slot,a,z)}
 {const s0=stepArena;stepArena=function(){if(teil2()&&frei())eingabe();s0();const V=Wv;if(V&&V.am==='thron'&&V.jb&&!V.jt&&V.kg>=0&&NET.role!=='guest')thronen(V)}}
 // Am Rand schaut die Kamera auf den Thron, die Kampfknoepfe sind weg
 {const b0=STEUER.blick;STEUER.blick=function(me){const t=teil2(),u=!t&&TH();if(u&&Wv.phase==='pause')return{x:u.x,y:u.y,z:SPIEL.hAt(u.x,u.y)};return t&&me&&me.thR&&Wv.phase!=='over'?{x:t.x+(me.x-t.x)*.18,y:t.y+(me.y-t.y)*.18,z:SPIEL.hAt(t.x,t.y)}:b0(me)};
  const l0=btnLayout;btnLayout=function(){const me=ich();return scene==='arena'&&teil2()&&me&&me.thR?[]:l0()};
  const d0=drawTouch;drawTouch=function(...a){const me=ich();if(scene==='arena'&&teil2()&&me&&me.thR)return;return d0(...a)}}

 // ---------------------------------------------------------- BOTS
 function bot(p,A,tg,bd){const t=teil2();if(!t)return null;if(p.thR)return[p.x,p.y,1];if(t.s===p.slot)return[p.x,p.y,1];A.ret=false;
  if(t.s>=0){const d=weit(p,t);return tg&&tg.slot===t.s&&bd<90?null:[t.x,t.y,d>70?50:20]}if((p.thS||0)>Wv.frame+20)return null;return[t.x,t.y,4]}
 const wert=q=>sitzt(q)?200:0;

 // ---------------------------------------------------------- ONLINE
 const snap=V=>{const t=V.th;return[V.kg,t?[t.T,t.f,r1(t.x),r1(t.y),t.s,t.z,t.b,t.a,t.w.map(w=>[w.a,w.o,w.z,r1(w.x),r1(w.y),w.n]),t.d,t.e,V.kx]:0]};
 function lies(V,d){V.kg=d[0];const a=d[1];if(!a){V.th=null;return}V.th={T:a[0],f:a[1],x:a[2],y:a[3],s:a[4],z:a[5],b:a[6],a:a[7],w:a[8].map(w=>({a:w[0],o:w[1],z:w[2],x:w[3],y:w[4],n:w[5]})),d:a[9],e:a[10],};if(a[11])V.kx=a[11];for(const p of V.P)if(p)p.thR=V.th.b&&!V.th.f.includes(p.slot)?1:0}

 // ---------------------------------------------------------- BILD
 // Wie weit ist der Thron schon aus dem Boden: 0..1. Wackelt beim Aufsteigen
 const hochU=V=>{const t=V.th;if(!t)return 0;if(t.b||V.phase!=='pause'||!V.pa)return 1;return ease(clamp((210-V.pa.n-25)/105,0,1))};
 const sek=(V,s)=>(V.th.z[s]/60).toFixed(1);
 function gesicht(p,x,y,g){if(typeof SBOT!=='undefined'&&SBOT.kopf)SBOT.kopf(p.ci,x,y,g);else circ(ctx,x,y,g/2,CHARS[p.ci].col)}
 function krone(x,y,r){const P=[[-1,.6],[-1,-.4],[-.5,.1],[0,-1],[.5,.1],[1,-.4],[1,.6]];ctx.beginPath();P.forEach(([a,b],i)=>i?ctx.lineTo(x+a*r,y+b*r):ctx.moveTo(x+a*r,y+b*r));ctx.closePath();ctx.fillStyle=G;ctx.strokeStyle='#2a1600';ctx.lineWidth=1.4;ctx.stroke();ctx.fill()}
 // Tafel oben (statt der Punkte): Uhr in der Mitte, darunter drei Gesichter mit ihrer Thronzeit
 function tafel(V){const s=Math.ceil(V.timer/60);HUDK.platte(W/2-26,17,52,24,{r:8});krone(W/2-13,29,5.5);txt(String(s),W/2+8,22,16,s<=10&&V.timer%60<30?'#ff7060':'#ffffff','center')}
 function hud(V){const t=V.th;if(!t||!t.b)return;const me=ich(),L=t.f,mx=Math.max(...t.z),w=58,x0=W/2-(w*3+8)/2;
  L.forEach((s,i)=>{const p=V.P[s],x=x0+i*(w+4),y=44,da=t.s===s,c=p===me?BLAU:ROT;ctx.save();if(p.down)ctx.globalAlpha*=.5;HUDK.platte(x,y,w,20,{f:da?'#5a420c':undefined,r:6,rand:da?G:c});gesicht(p,x+11,y+10,16);if(da)krone(x+11,y-1,5);txt(t.a==='b'?da?'SITZT':'-':sek(V,s),x+w-5,y+7,t.a==='b'?6:8,da||mx>0&&t.z[s]===mx?'#ffe48a':'#ffffff','right',null);ctx.restore()});
  if(V.phase!=='fight'||!frei())return;if(me&&me.thR)return randBild(V,t,me);
  const b=me&&!me.down&&V.timer>ZEIT2-260?t.a==='b'?'SITZE AM ENDE AUF DEM THRON':'SITZE AM LAENGSTEN AUF DEM THRON':sitzt(me)?TOUCH.on?'DU SITZT! DASH = HERUNTER':'DU SITZT! LEER = HERUNTER':'';if(b&&!V.vl)SPIEL.schild(b,G,84)}
 function randBild(V,t,me){if(t.d[me.slot]){SPIEL.schild('DU HAST GEWORFEN. WER WIRD KOENIG?','#c8dce6',H-22);return}
  const q=.5+.5*Math.sin(tick*.12);if(wahl<0){SPIEL.schild('EIN WURF GEHOERT DIR','#ffe48a',H-66);KN.forEach((r,i)=>{ctx.save();if(V.timer<600)ctx.globalAlpha*=.7+.3*q;ST.knopf(...r,NW[i],{g:8,art:i?'norm':'an'});ctx.restore()});return}
  SPIEL.schild(wahl?'WEN SOLL DER STEIN TREFFEN?':'WEN WILLST DU HEILEN?',wahl?'#ff9a70':'#8dffb0',H-104);ST.knopf(W/2-30,H-86,60,18,'ZURUECK',{g:6});
  t.f.forEach((s,i)=>{const p=V.P[s],[x,y,w,h]=GE(i),n=V.kx?V.kx[me.slot][s]:0;ctx.save();if(!lebt(p))ctx.globalAlpha*=.4;ST.tafel(x,y,w,h,{c:wahl?'#ff9a70':'#8dffb0',bg:'rgba(8,24,38,.94)'});gesicht(p,x+w/2,y+16,24);ANZ.zeile(arName(p),x+w/2,y+30,w-6,'#ffffff','center',6);if(n)ANZ.zeile(n+'X BESIEGT',x+w/2,y+41,w-6,'#ffb0a0','center',6);ctx.restore()})}
 const kopf=(p,x,y)=>{if(sitzt(p))krone(x,y-2+Math.sin(tick*.1),6)};
 // 2D: Thron und Wuerfe stehen aufrecht im Feld
 function malThron(t,u){return()=>{const x=t.x,y=t.y,h=1-u;ctx.save();ctx.beginPath();ctx.rect(x-50,y-110,100,116);ctx.clip();ctx.translate(Math.sin(tick*1.7)*(u<1?1:0),h*84);ctx.fillStyle='#1a0e04';ST.rund(x-21,y-72,42,76,6);ctx.fill();ctx.fillStyle=G;ST.rund(x-19,y-70,38,72,5);ctx.fill();ctx.fillStyle='#7a1a30';ST.rund(x-14,y-64,28,52,3);ctx.fill();ctx.fillStyle=GD;ctx.fillRect(x-24,y-26,7,28);ctx.fillRect(x+17,y-26,7,28);krone(x,y-78,9);ctx.restore()}}
 const bahn=(w,V)=>{const q=V.P[w.z],u=clamp(w.n/FLUG,0,1);return q?{x:w.x+(q.x-w.x)*u,y:w.y+(q.y-w.y)*u,h:18+Math.sin(u*Math.PI)*70,u}:null};
 const steht=V=>{const t=V.th;if(!t)return[];const L=[{x:t.x,y:t.y-1,f:malThron(t,hochU(V))}];for(const w of t.w){const b=bahn(w,V);if(b)L.push({x:b.x,y:b.y+1,f:()=>{if(w.a){circ(ctx,b.x,b.y-b.h,7,'#2a2622');circ(ctx,b.x,b.y-b.h,5.6,'#9a9288')}else{circ(ctx,b.x,b.y-b.h,7,'#0c3018');circ(ctx,b.x,b.y-b.h,5.6,'#5fe080');ctx.fillStyle='#fff';ctx.fillRect(b.x-1.2,b.y-b.h-3.6,2.4,7.2);ctx.fillRect(b.x-3.6,b.y-b.h-1.2,7.2,2.4)}}})}return L};
 const boden=V=>{if(V.th){const u=hochU(V);gPoly(V.th.x,V.th.y,40*u+2,'rgba(255,208,64,.18)',G,2)}};
 const punkte=V=>V.th?[[V.th.x,V.th.y,G]]:[];
 // 3D: Sitzblock mit Lehne, Armlehnen und Krone. Der Block verdeckt die Beine, darum sitzt jeder Held von selbst. Er dreht sich zu dem, der zuschaut
 function netz(R,V){const{K}=R,{colL,mul,wa,prism,box,quad}=K,g=colL(G),gd=colL(GD),gh=colL('#fff0b0'),r=colL('#8a1c38'),st=colL('#5a5470'),dk=colL('#2c2440');
  const T=R.thron=SPIEL.teil(R,B=>{prism(B,0,0,0,3,35,33,10,mul(st,.7),st);prism(B,0,0,3,6,28,27,10,mul(st,.8),mul(st,1.15));box(B,-16,16,6,19,-12,15,dk,mul(dk,.8));box(B,-14,14,19,22,-10,14.5,r,mul(r,.7));box(B,-13,13,7,18,14.6,16,r,mul(r,.8));
   box(B,-18,18,6,50,-18,-11,gd,mul(gd,.8));box(B,-14,14,22,46,-11.2,-9.6,r,mul(r,.75));for(const s of[-1,1]){box(B,s*18-3.4,s*18+3.4,6,31,-16,13,g,mul(gd,.9));prism(B,s*18,13,24,33,4.4,4.4,7,g,gh);prism(B,s*18,-14.5,6,54,4,3.4,7,gd,g);prism(B,s*18,-14.5,54,62,4.6,0,7,g,gh)}
   box(B,-15,15,50,53,-17.5,-11.5,g,gh);for(const[x,h]of[[-9,9],[0,15],[9,9]])prism(B,x,-14.5,53,53+h,4,0,5,g,gh);prism(B,0,-10,46,51,3.4,2.6,6,colL('#ff3048'),colL('#ff90a0'))},'lack',1.6);T.visible=false;
  R.licht=SPIEL.teil(R,B=>{for(let i=0;i<36;i++){const a=i/36*TAU,b=(i+1)/36*TAU,p=(t,r)=>[Math.cos(t)*r,0,Math.sin(t)*r];quad(B,p(b,46),p(a,46),p(a,42),p(b,42),wa(g,.9));quad(B,p(b,42),p(a,42),p(a,30),p(b,30),wa(g,.2))}},'klar');R.licht.visible=false;
  R.wu=[0,1].map(a=>Array.from({length:3},()=>{const q=SPIEL.teil(R,B=>{const c=a?colL('#9a9288'):colL('#5fe080'),d=mul(c,.6),h=mul(c,1.25);SPIEL.kugel(B,K,a?8:7,(v,w)=>a?(Math.sin(v*9+w*13)>.2?d:c):v<.3?h:v>.7?d:c,a?7:12,a?5:8);if(!a){box(B,-1.6,1.6,-9,9,-1.6,1.6,colL('#ffffff'),colL('#ffffff'));box(B,-9,9,-1.6,1.6,-1.6,1.6,colL('#ffffff'),colL('#ffffff'))}},'lack',1.5);q.visible=false;return q}))}
 function lebt3(R,V){const t=V.th,T=R.thron;if(!T)return;T.visible=R.licht.visible=!!t;for(const L of R.wu)for(const q of L)q.visible=false;if(!t)return;const u=hochU(V),h=K3D.hAt(t.x,t.y),D=K3D.toWorldD(K3D.view(V,mySlot()),0,1);if(R.wi===undefined||V.phase==='over'&&MB.jubel())R.wi=Math.atan2(D[0],D[1]*YS);
  T.position.set(t.x+(u<1?Math.sin(tick*1.9)*.8:0),h-74*(1-u),t.y*YS);T.rotation.y=R.wi;const k=u*(t.s>=0?1+.08*Math.sin(tick*.2):1);R.licht.position.set(t.x,h+1.2,t.y*YS);R.licht.scale.set(k,1,k);
  const n=[0,0];for(const w of t.w){const b=bahn(w,V),q=b&&R.wu[w.a][n[w.a]++];if(!q)continue;q.visible=true;q.position.set(b.x,K3D.hAt(b.x,b.y)+b.h,b.y*YS);q.rotation.set(b.u*9,b.u*5,0)}}

 // ---------------------------------------------------------- ENDE
 const koenig=V=>V&&V.am==='thron'&&V.kg>=0?V.P[V.kg]:null,titel=V=>{const k=koenig(V);return k?k===V.P[mySlot()]?'DU BIST KOENIG!':arName(k)+' IST KOENIG!':''};
 const lohn=(V,me)=>{const k=koenig(V);return!k?6:me===k?10:t0(me,V)===V.th.T?6:3};   // Startwerte wie in den anderen Spielarten: Sieg 10, Niederlage 4
 SPIEL.neu('thron',{init,takt,sieg,ko,neu,bot,wert,nachKo:v=>{if(teil2()){v.rsp=WEG;v.thS=0}},snap,lies,boden,steht,kopf,hud,punkte,netz,lebt:lebt3,schluss:()=>'DER KOENIG STEHT FEST!',bereit:V=>V.th&&V.th.a==='b'?'WER AM ENDE SITZT, WIRD KOENIG':'WER AM LAENGSTEN SITZT, WIRD KOENIG',meldung:V=>['NUR EIN THRON','TEAM '+TNM[V.pa.w]+' IST WEITER. JETZT JEDER GEGEN JEDEN']});
 return{an,teil2,t0,basis,sitzt,dabei,koenig,titel,lohn,tafel,werfen,kann,krone,wahl:()=>wahl,art:v=>{if(v==='a'||v==='b')art=v;return art},ZEIT1,ZEIT2,FLUG}})();
