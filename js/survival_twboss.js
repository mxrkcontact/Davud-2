// Fallen Thrones - SURVIVAL TOTENWALD (dritte Welt, srv.w = 3): SPINNENKOENIGIN (Welle 5), BAUMRIESE (Welle 10, der haerteste), LICHKOENIG (Welle 15). Spielregel, rechnet nur der Host
// =====================================================================================
// Haengt sich in den Ablauf der starken Bosse (survival_boss2.js): ZAHL, NAMEN, A (Angriffe), LAUF (Schritte). Warnzeichen und Phasen kommen von dort.
// Eigene Geschosse heissen a_tb... . Figuren: monster3d_twboss.js. Effekte: effekte3d_twboss.js.
const TWBOSS=(()=>{
 if(typeof BOSS2==='undefined'||!BOSS2||typeof MON==='undefined'||!MON.innen)return null;
 const{ZAHL,NAMEN,A,LAUF,TOT,platz,kreis,bahn,faecher,neu,wucht,los,rund,alle,trifft,inBahn,ma,hin,zieh,naechste,ph,wz,dreh,eben}=BOSS2,{alleZiele,LA}=MON.innen,{abst,blick}=MON,YS=1.25,R=Math.round,cos=Math.cos,sin=Math.sin,TAU=Math.PI*2,ev=o=>SURV.ev(o);
 // wu: Farbe der Wucht (BILD.a_mbw unten): 6 Gift, 7 Erde, 8 Seelen, jeweils die grosse ist +10
 const NEU={
  spinnkoenigin:{n:'SPINNENKOENIGIN',welt:3,platz:0,hp:3500,dm:42,sp:.78,r:28,cd:[64,46],ab:[.5],zug:[['a1','a2','a4','a3'],['a5','a1','a4','a2','a3']],raus:56,wu:16},
  baumriese:{n:'BAUMRIESE',welt:3,platz:1,hp:7500,dm:56,sp:.52,r:32,cd:[68,54,42],ab:[.66,.33],zug:[['a1','a2','a3','a4'],['a5','a1','a3','a2','a4'],['a6','a1','a5','a3','a2','a4']],wu:17},
  lichkoenig:{n:'LICHKOENIG',welt:3,platz:2,hp:4700,dm:46,sp:.7,r:26,cd:[62,46],ab:[.5],zug:[['a1','a2','a4','a3'],['a5','a1','a3','a2','a4']],abst:120,wu:18}};
 const ZU=new Set(['oben','sturz','unten']);   // hoch am Faden: kurz nicht zu treffen
 NAMEN[3]=[];
 for(const k in NEU){const Z=ZAHL[k]=NEU[k];NAMEN[3][Z.platz]=k;Object.defineProperty(MON.W,k,{enumerable:false,configurable:true,value:{n:Z.n,fig:k,hp:Z.hp,dm:Z.dm,sp:Z.sp,r:Z.r,art:'boss',reich:30,ws:34,wr:20,cd:Z.cd[0],gold:80,tot:TOT,schwer:true,boss:true,b2:Z,zu:m=>ZU.has(m.ma)}})}   // nicht aufzaehlbar wie in survival_boss2.js: die kurze Monsterform im Netz hat nur 31 Plaetze
 MON.BW[3]='spinnkoenigin';

 // ---------------------------------------------------------- HELFER
 // Kleine Spinne und Untoter kommen von survival_totenwald.js. Fehlen sie, springen zwei alte Arten ein
 const ART={spinne:'twspinne',toter:'twzombie'},ERSATZ={spinne:'graete',toter:'glutling'},art=k=>MON.W[ART[k]]?ART[k]:ERSATZ[k];
 const EI={hp:85,zeit:300,reif:80,max:6},GRAB=50,WAND=250,STRAHL={l:250,b:13},ROLL={v:6.2,b:21,max:250};
 // Einmaliges Bild (a_tbe): col 0 Wurzeln brechen aus dem Kreis, 1 Knochen, 2 Seelenfeuer, 3 Seide, 4 Wurzeln, die schnell wieder versinken
 const zeig=(m,x,y,r,col)=>neu(m,'a_tbe',x,y,{r,col});
 // Festhalten (p.fest) und bremsen (p.langs) wie bei den Helden-Attacken, nur echte Helden
 const halte=(p,n)=>{if(!p||p.bau||p.trp||p.down||p.luft)return;p.fest=Math.max(p.fest||0,n);p.dash=0};
 const frei1=(x,y,z)=>x>26&&y>22&&x<K3D.M.w-26&&y<K3D.M.h-22&&SURV.frei(x,y,z);
 const weit=(m,w,max)=>{let x=m.x,y=m.y,l=0,z=m.z||0;while(l<max){const a=x+cos(w)*6,b=y+sin(w)*6/YS;if(!frei1(a,b,z))break;x=a;y=b;l+=6;z=K3D.hAt(a,b)}return l};
 const lebt=q=>q&&q.hp>0&&q.act!=='die',meine=(m,L)=>(m[L]=(m[L]||[]).filter(lebt));
 // Neue Monster erst nach dem Weltschritt anlegen (wie RUF in survival_monster.js)
 const RUF=[];const ruf=(m,art,x,y,f)=>RUF.push({m,art,x,y,f});
 {const w0=H3.world;H3.world=function(){const r=w0.apply(this,arguments);if(RUF.length&&typeof Wv!=='undefined'&&Wv&&Wv.srv)for(const o of RUF.splice(0)){if(o.f!=='ei'&&SURV.zahl()>=SURV.MAX())continue;if(!SURV.frei(o.x,o.y,1e3)){const[x,y]=platz(o.x,o.y);o.x=x;o.y=y}const k=SURV.spawn(o.art,0,0,{x:o.x,y:o.y});if(!k)continue;if(o.f==='ei'){k.ez=0;k.mu=o.m.id;meine(o.m,'eier').push(k)}else if(o.f==='tot')meine(o.m,'tote').push(k)}return r}}
 {const s0=startArena;startArena=function(){RUF.length=0;GRAEBER.length=0;return s0.apply(this,arguments)}}

 // =====================================================================================
 // SPINNENKOENIGIN
 // =====================================================================================
 const sprung=(m,t)=>{const w=wz(m,t),l=clamp(abst(m,t),40,122),[x,y]=platz(m.x+cos(w)*l,m.y+sin(w)*l/YS);ma(m,'a1');blick(m,t.x,t.y);m.sx0=m.x;m.sy0=m.y;m.sx1=x;m.sy1=y;kreis(m,x,y,37,43,q=>{rund(m,q,1.1,{push:7,stun:18});wucht(m,q.x,q.y,37,6);los(0,'heavy',6)});ev({k:'sfx',s:'roar'})};
 const netz=(m,x,y,F)=>{neu(m,'a_tbn',m.x,m.y,{r:F,vx:(x-m.x)/F,vy:(y-m.y)/F});kreis(m,x,y,27,F,q=>{alle(p=>Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+5&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18,p=>{trifft(m,p,.35,{});halte(p,44)});zeig(m,q.x,q.y,27,3);neu(m,'a_tbg',q.x,q.y,{r:27});los(0,'shock',2)})};
 A.spinnkoenigin={
  a1:{da:(m,t,d)=>d<165&&eben(m,t),los(m,t){m.nz=ph(m)+1;sprung(m,t)}},
  a2:{da:(m,t,d)=>d<330,los(m){ma(m,'a2');ev({k:'sfx',s:'dash'})}},
  a3:{da:()=>1,los(m){ma(m,'a3');ev({k:'sfx',s:'waechter'})}},
  a4:{da:m=>meine(m,'eier').length<EI.max-2,los(m){ma(m,'a4');ev({k:'sfx',s:'ult'})}},
  a5:{da:()=>1,los(m){m.nz=2;ma(m,'hoch');ev({k:'sfx',s:'dash'})}}};
 LAUF.spinnkoenigin={
  a1(m,t,k){if(k>=32&&k<=44){const u=(k-31)/13;hin(m,m.sx0+(m.sx1-m.sx0)*u,m.sy0+(m.sy1-m.sy0)*u)}if(k<62)return;if(--m.nz>0){sprung(m,t);return}return true},
  a2(m,t,k){const n=ph(m)?4:3;if(k>=26&&(k-26)%14===0&&(k-26)/14<n){const i=(k-26)/14,h=naechste(m,i),w=i*2.1,l=i%2?34:0;netz(m,h.x+cos(w)*l,h.y+sin(w)*l/YS,38);if(!i)los(0,'dash',2)}return k>=82},
  // Giftregen: spuckt nach oben, jeder Tropfen hat seinen Kreis, unten bleibt eine Pfuetze
  a3(m,t,k){const n=ph(m)?12:8;if(k>=26&&(k-26)%5===0&&(k-26)/5<n){const i=(k-26)/5,h=naechste(m,i),w=i*2.4,l=i%3===0?0:32+(i%4)*15,x=clamp(h.x+cos(w)*l,24,K3D.M.w-24),y=clamp(h.y+sin(w)*l/YS,20,K3D.M.h-20),F=46;neu(m,'a_tbd',m.x,m.y,{r:F,vx:(x-m.x)/F,vy:(y-m.y)/F});kreis(m,x,y,23,F,q=>{rund(m,q,.7,{push:2,stun:8});wucht(m,q.x,q.y,23,6);neu(m,'a_tbp',q.x,q.y,{r:19,dmg:m.dm*.15});if(i%2===0)los(0,'shock',2)})}return k>=108},
  a4(m,t,k){if(k===34){const n=Math.min(ph(m)?4:3,EI.max-meine(m,'eier').length);for(let i=0;i<n;i++){const w=(m.aim||0)+Math.PI+(i-(n-1)/2)*.95,[x,y]=platz(m.x+cos(w)*58,m.y+sin(w)*58/YS);ruf(m,'spinnenei',x,y,'ei')}los(0,'heavy',3)}return k>=74},
  hoch(m,t,k){if(k===12){wucht(m,m.x,m.y,38,6);los(0,'dash',4)}if(k>=36){ma(m,'oben');m.sch=neu(m,'a_tbu',m.x,m.y,{r:46})}},
  // Am Faden: der Schatten folgt dem Ziel, dann steht das Zeichen fest
  oben(m,t,k){const L=zieh(m,t.x,t.y,3.5);if(m.sch){m.sch.x=m.x;m.sch.y=m.y}if((L>5||k<28)&&k<72)return;const[x,y]=platz(m.x,m.y);hin(m,x,y);if(m.sch){m.sch.dead=true;m.sch=null}ma(m,'sturz');kreis(m,x,y,60,44,q=>{rund(m,q,1.3,{push:10,stun:24});wucht(m,q.x,q.y,60,16);los(0,'heavy',9);for(let i=0;i<4;i++){const a=i*TAU/4+.7;neu(m,'a_tbp',q.x+cos(a)*46,q.y+sin(a)*46/YS,{r:19,dmg:m.dm*.15})}m.fer=1});ev({k:'sfx',s:'roar'})},
  sturz(m,t,k){hin(m,m.x,m.y);if(!(m.fer||k>62))return;m.fer=0;if(--m.nz>0){ma(m,'hoch');return}ma(m,'land')},
  land:(m,t,k)=>k>=34};
 // Ei: steht still, zappelt am Ende und platzt auf. Wer es vorher zerschlaegt, hat zwei Spinnen weniger
 Object.defineProperty(MON.W,'spinnenei',{enumerable:false,configurable:true,value:{n:'SPINNENEI',fig:'spinnenei',hp:EI.hp,dm:1,sp:0,r:10,art:'twei',reich:1,ws:10,wr:10,cd:99,geld:3,tot:20,schwer:true}});
 MON.innen.NEU.twei=m=>{m.act='idle';m.vx=m.vy=0;m.ez=(m.ez||0)+1;m.ma=m.ez>EI.zeit-EI.reif?'reif':'';if(m.ez<EI.zeit)return;for(const s of[-1,1])ruf(m,art('spinne'),m.x+s*9,m.y,'');zeig(m,m.x,m.y,20,3);ev({k:'puff',x:m.x,y:m.y-8,c:'#a8ff7a',n:14});ev({k:'sfx',s:'shock'});m.ma='';m.hp=0;m.act='die';m.at=0};

 // =====================================================================================
 // BAUMRIESE
 // =====================================================================================
 const ROW=236,reihe=(m,w,la)=>Object.assign(bahn(m,m.x+cos(w)*20,m.y+sin(w)*20/YS,w,ROW,16,la,q=>{alle(p=>inBahn(q,p,16),p=>{trifft(m,p,1,{stun:14});halte(p,24)},m.hs);neu(m,'a_tbw',q.x,q.y,{vx:q.vx,vy:q.vy,r:16});los(0,'heavy',4)}),{hz:m.z||0});
 const stamm=(m,t)=>{const w=wz(m,t),l=Math.max(54,weit(m,w,ROLL.max));m.wa=w;m.aim=w;m.f=cos(w)>=0?1:-1;bahn(m,m.x,m.y,w,l,ROLL.b,42,()=>{neu(m,'a_tbl',m.x+cos(w)*26,m.y+sin(w)*26/YS,{vx:cos(w)*ROLL.v,vy:sin(w)*ROLL.v/YS,r:ROLL.b,col:R((l-26)/ROLL.v)});los(0,'heavy',6)});ev({k:'sfx',s:'roar'})};
 const SF=[[74,0],[132,66],[104,0]];
 // Boden bricht auf: 60 Schritte Warnung, damit auch der langsamste Held zu Fuss herauskommt. Der naechste Aufbruch zeigt sich erst, wenn der vorige vorbei ist
 const WALD={ab:8,la:60,frei:78,je:64,ende:8+2*64+60+40};
 // Die Kreise eines Aufbruchs: einer unter jedem Helden, auch in der Ecke, dazu zwei Ringe um den Riesen. Stehen Helden dicht beisammen, bekommt nur der einen, der naeher am Rand steht: Kreise, die sich ueberdecken, wuerden sie an der Wand einsperren.
 // Ein Ringkreis, der einem Helden den Weg hinaus versperrt, faellt weg
 const aufbruch=(m,hs,i)=>{const L=[],M=K3D.M,nah=(A,x,y,r)=>A.some(q=>Math.hypot(q[0]-x,(q[1]-y)*YS)<r),rand=h=>Math.min(h.x,M.w-h.x,h.y*YS,(M.h-h.y)*YS),H=hs.filter(h=>abst(m,h)<330).sort((a,b)=>rand(a)-rand(b));
  for(const h of H)if(!nah(L,h.x,h.y,60))L.push([h.x,h.y]);
  const N=H.map(h=>[h.x,h.y]);for(const[r,n]of[[72,5],[142,8]])for(let j=0;j<n;j++){const w=j*TAU/n+i*TAU/n/3+r,x=m.x+cos(w)*r,y=m.y+sin(w)*r/YS;if(x>=24&&y>=20&&x<=M.w-24&&y<=M.h-20&&!nah(N,x,y,WALD.frei))L.push([x,y])}return L};
 A.baumriese={
  a1:{da:(m,t,d)=>d<235&&eben(m,t),los(m,t){ma(m,'a1');m.hs=[];const w=wz(m,t);m.wa=w;for(const v of[[0],[-.5,0,.5],[-.9,-.45,0,.45,.9]][ph(m)])reihe(m,w+v,42);ev({k:'sfx',s:'heavy'})}},
  a2:{da:(m,t,d)=>d<150&&eben(m,t),los(m){ma(m,'a2');ev({k:'sfx',s:'waechter'})}},
  a3:{da:(m,t,d)=>d<270&&eben(m,t),los(m){ma(m,'a3')}},
  a4:{da:(m,t,d)=>d<m.r+80&&eben(m,t),los(m){ma(m,'a4');kreis(m,m.x,m.y,98,38,q=>{rund(m,q,1.05,{push:12,stun:18});wucht(m,q.x,q.y,98,7);los(0,'heavy',7)});ev({k:'sfx',s:'dash'})}},
  a5:{da:()=>1,los(m){ma(m,'a5');ev({k:'sfx',s:'waechter'})}},
  a6:{da:()=>1,los(m){ma(m,'a6');ev({k:'sfx',s:'ult'})}}};
 LAUF.baumriese={
  a1:(m,t,k)=>k>=90,
  // Stampfer: Kreis, Ring, Kreis. Wer im Ring steht, geht zum Riesen hin
  a2(m,t,k){const n=ph(m)?3:2;for(let i=0;i<n;i++)if(k===2+i*46){const[r,in1]=SF[i];kreis(m,m.x,m.y,r,34,q=>{rund(m,q,1,{push:5,stun:16});wucht(m,q.x,q.y,r,17);los(0,'heavy',8)},in1)}return k>=n*46+8},
  a3(m,t,k){const n=ph(m)+1,i=Math.floor(k/58);if(i<n&&k%58===2){const h=naechste(m,i);if(h&&eben(m,h))stamm(m,h);else stamm(m,t)}return k>=n*58+4},
  a4:(m,t,k)=>k>=72,
  // Wurzelkaefig: erst greifen die Wurzeln, dann schlaegt derselbe Kreis zu
  a5(m,t,k){if(k===6)for(const h of SURV.helden())if(abst(m,h)<330){const x=h.x,y=h.y;kreis(m,x,y,44,44,q=>{rund(m,q,.45,{});alle(p=>Math.hypot(p.x-x,(p.y-y)*YS)<46&&Math.abs((p.z||0)-K3D.hAt(x,y))<18,p=>halte(p,32));zeig(m,x,y,44,0);los(0,'heavy',5);kreis(m,x,y,44,62,e=>{rund(m,e,1.15,{push:3,stun:20});wucht(m,x,y,44,17);los(0,'heavy',7)})})}return k>=118},
  // Der Wald erwacht: dreimal bricht ueberall der Boden auf, dazwischen bleiben Gassen. Zeiten in WALD, die Haltung in monster3d_twboss.js nimmt dieselben
  a6(m,t,k){for(let i=0;i<3;i++)if(k===WALD.ab+i*WALD.je){aufbruch(m,SURV.helden(),i).forEach(([x,y],j)=>kreis(m,x,y,27,WALD.la,q=>{rund(m,q,.9,{stun:14});zeig(m,q.x,q.y,27,4);if(!j)los(0,'heavy',6)}));los(0,'storm',4)}return k>=WALD.ende}};

 // =====================================================================================
 // LICHKOENIG
 // =====================================================================================
 // Wo zuletzt Monster fielen: dort oeffnen sich die Graeber
 const GRAEBER=[];
 {const h0=hitArena;hitArena=function(p,m,...r){const v=m&&m.mon&&m.act!=='die',d=h0(p,m,...r);if(v&&m.act==='die'&&typeof Wv!=='undefined'&&Wv&&Wv.srv){if(!m.boss&&!m.fh&&m.art!=='spinnenei'){GRAEBER.push([m.x,m.y]);if(GRAEBER.length>12)GRAEBER.shift()}
   // Mit der Koenigin sterben ihre Eier, alle eigenen Zeichen verschwinden
   if(NEU[m.art]){for(const e of Wv.al)if(e.art==='spinnenei'&&e.act!=='die'){e.hp=0;e.act='die';e.at=0;e.ma=''}for(const q of Wv.proj)if(q.mid===m.id&&q.t.startsWith('a_tb')&&q.t!=='a_tbe')q.dead=true}}return d}}
 // Beim LETZTEN SCHLAG steht die Welt still: erloschene Zeichen sofort wegraeumen, sonst liegen sie die ganze Szene lang im Bild. Haengt an der Kamera, weil survival_schlag.js spaeter laedt und stepArena anhaelt
 if(typeof arCam==='function'){const c0=arCam;arCam=function(){const r=c0.apply(this,arguments),V=typeof Wv!=='undefined'?Wv:null;if(V&&V.sl&&V.srv&&V.proj&&V.proj.some(q=>q.dead))V.proj=V.proj.filter(q=>!q.dead);return r}}
 const strahl=m=>{const w=m.wa,L=STRAHL.l,q=m.q;q.x=m.x+cos(w)*L/2;q.y=m.y+sin(w)*L/2/YS;q.vx=cos(w)*L/2;q.vy=sin(w)*L/2/YS;m.aim=w;m.f=cos(w)>=0?1:-1};
 const wand=(m,x,y,w,l)=>bahn(m,x-cos(w)*l/2,y-sin(w)*l/2/YS,w,l,12,36,q=>{alle(p=>inBahn(q,p,12),p=>trifft(m,p,.9,{push:4,stun:14}));neu(m,'a_tbk',q.x,q.y,{vx:q.vx,vy:q.vy,r:9,sd:{}});los(0,'heavy',6)});
 const NAHS=24+2+20;   // so weit reicht ein Seelenschaedel beim Start: 24 vor dem Lich, 2 im ersten Schritt, dazu sein Knall mit 20 (der Held zaehlt in inKreis mit 5 dazu)
 A.lichkoenig={
  a1:{da:(m,t,d)=>d<235&&eben(m,t),los(m,t){ma(m,'a1');m.wa=wz(m,t);m.aim=m.wa;m.f=cos(m.wa)>=0?1:-1;Object.assign(bahn(m,m.x,m.y,m.wa,STRAHL.l,STRAHL.b,42,()=>{m.q=neu(m,'a_tbs',m.x,m.y,{r:STRAHL.b});strahl(m);los(0,'storm',5)}),{hz:m.z||0});ev({k:'sfx',s:'ult'})}},
  a2:{da:m=>meine(m,'tote').length<5&&SURV.zahl()<SURV.MAX()-2,los(m){ma(m,'a2');const n=ph(m)?5:3,L=GRAEBER.filter(g=>Math.hypot(g[0]-m.x,(g[1]-m.y)*YS)<260).slice(-n);for(let i=L.length;i<n;i++){const w=i*TAU/n+m.zug;L.push(platz(m.x+cos(w)*72,m.y+sin(w)*72/YS))}for(const[x,y]of L)neu(m,'a_tbr',x,y,{r:15,fn:()=>ruf(m,art('toter'),x,y,'tot')});GRAEBER.length=0;ev({k:'sfx',s:'waechter'})}},
  a3:{da:(m,t,d)=>d<250&&Wv.proj.filter(q=>q.t==='a_tbk').length<2,los(m,t){ma(m,'a3');const w=wz(m,t),x=t.x+cos(w)*34,y=t.y+sin(w)*34/YS;wand(m,x,y,w+Math.PI/2,130);if(ph(m)){const s=m.zug%2?1:-1,b=w+s*Math.PI/2;wand(m,t.x+cos(b)*62-cos(w)*30,t.y+(sin(b)*62-sin(w)*30)/YS,w,110)}ev({k:'sfx',s:'heavy'})}},
  a4:{da:(m,t,d)=>d<330,los(m){ma(m,'a4');kreis(m,m.x,m.y,NAHS,26,()=>{});ev({k:'sfx',s:'magic'})}},
  a5:{da:(m,t,d)=>d<190,los(m,t){ma(m,'a5');m.wa=wz(m,t);ev({k:'sfx',s:'waechter'})}}};
 LAUF.lichkoenig={
  // Strahl: dreht sich langsam mit. Wer quer laeuft, ist schneller
  a1(m,t,k){const E=ph(m)?146:108;if(m.q&&k<E){m.wa=dreh(m.wa,wz(m,t),ph(m)?.0125:.0095);strahl(m)}if(k>=E&&m.q){m.q.dead=true;m.q=null}return k>=E+22},
  a2:(m,t,k)=>k>=90,
  a3:(m,t,k)=>k>=76,
  a4(m,t,k){const n=ph(m)?5:4;if(k>=26&&(k-26)%12===0&&(k-26)/12<n){const i=(k-26)/12,h=naechste(m,i),w=wz(m,h)+(i%2?.6:-.6);neu(m,'a_tbo',m.x+cos(w)*24,m.y+sin(w)*24/YS,{r:12,vx:cos(w)*2,vy:sin(w)*2/YS,ziel:h.slot});ev({k:'sfx',s:'magic'})}return k>=100},
  // Seelenernte: die Sense maeht vier Felder, danach genau die Luecken
  a5(m,t,k){for(let i=0;i<3;i++)if(k===3+i*52)for(let j=0;j<4;j++)faecher(m,m.wa+j*TAU/4+(i%2?TAU/8:0),180,.41,41,q=>{const c=Math.atan2(q.vy,q.vx);alle(p=>eben(m,p)&&BOSS2.inFach(q.x,q.y,c,q.r,.41,p),p=>trifft(m,p,1.1,{push:4,stun:14}),j?m.hs:(m.hs=[]));neu(m,'a_tbh',q.x,q.y,{r:q.r,vx:q.vx,vy:q.vy});if(!j)los(0,'heavy',7)});return k>=162}};

 // =====================================================================================
 // ZEICHEN UND FLAECHEN. UPD nur beim Host. BILD: b am Boden, h flache Tafel ohne 3D
 // =====================================================================================
 Object.assign(LA,{a_tbu:90,a_tbg:230,a_tbp:150,a_tbw:46,a_tbe:50,a_tbh:22,a_tbs:110,a_tbr:GRAB,a_tbk:WAND,a_tbo:210});
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,wer=q=>{const m=Wv.al.find(a=>a.id===q.mid);return lebt(m)?m:null},alt=t=>{UPD[t]=(q,o,k)=>{if(k>=LA[t])q.dead=true}};
  UPD.a_tbu=(q,o,k)=>{const m=wer(q);if(k>=LA.a_tbu||!m||m.ma!=='oben')q.dead=true};alt('a_tbw');alt('a_tbe');alt('a_tbh');
  for(const t of['a_tbn','a_tbd'])UPD[t]=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r||!wer(q))q.dead=true};
  UPD.a_tbg=(q,o,k)=>{if(k>=LA.a_tbg||!wer(q)){q.dead=true;return}const z=K3D.hAt(q.x,q.y);for(const p of SURV.helden())if(!p.luft&&!(p.dash>0)&&Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+2&&Math.abs((p.z||0)-z)<14)p.langs=Math.max(p.langs||0,4)};
  UPD.a_tbp=(q,o,k)=>{const m=wer(q);if(k>=LA.a_tbp||!m){q.dead=true;return}if(k>0&&k%24===0){const z=K3D.hAt(q.x,q.y);alle(p=>Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+4&&Math.abs((p.z||0)-z)<14,p=>SURV.treffer(m,p,q.dmg,{}))}};
  // Rollender Stamm: trifft jeden einmal, zerbricht am Ende seiner Bahn
  UPD.a_tbl=(q,o,k)=>{const m=wer(q);if(!m){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;alle(p=>Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+7&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18,p=>trifft(m,p,1.05,{push:8,stun:20}),q.hs);if(k%6===0)ev({k:'shake',v:2});if(k>=q.col){q.dead=true;wucht(m,q.x,q.y,30,7);los(0,'heavy',5)}};
  UPD.a_tbs=(q,o,k)=>{const m=wer(q);if(k>=LA.a_tbs||!m||m.ma!=='a1'){q.dead=true;return}if(k%8===0){q.hz=m.z||0;alle(p=>inBahn(q,p,q.r),p=>trifft(m,p,.36,{push:1}))}};
  UPD.a_tbr=(q,o,k)=>{if(!wer(q)){q.dead=true;return}if(k>=LA.a_tbr){q.dead=true;zeig({id:q.mid,ziel:null},q.x,q.y,16,1);if(q.fn)q.fn()}};
  // Knochenwall: Helden kommen nicht hindurch, im Sprung oder Ausweichen schon. An beiden Enden ist Platz
  UPD.a_tbk=(q,o,k)=>{if(k>=LA.a_tbk||!wer(q)){q.dead=true;return}const l=Math.hypot(q.vx,q.vy*YS)||1,ux=q.vx/l,uy=q.vy*YS/l,z=K3D.hAt(q.x,q.y),D=q.r+7,sd=q.sd||(q.sd={});for(const p of SURV.helden()){const dx=p.x-q.x,dy=(p.y-q.y)*YS,a=dx*ux+dy*uy,n=-dx*uy+dy*ux;if(p.luft||p.dash>0||Math.abs(a)>l+5||Math.abs((p.z||0)-z)>20){sd[p.slot]=0;continue}const s=sd[p.slot]||(n<0?-1:1);if(n*s<D){const x=q.x+a*ux-s*D*uy,y=q.y+(a*uy+s*D*ux)/YS;if(SURV.frei(x,y,p.z||0)){p.x=x;p.y=y}sd[p.slot]=s}else sd[p.slot]=n<0?-1:1}};
  // Seelenschaedel: fliegt dem Helden nach, dreht aber traege. Zerplatzt an Waenden
  UPD.a_tbo=(q,o,k)=>{const m=wer(q);if(k>=LA.a_tbo||!m){q.dead=true;return}const H=SURV.helden(),h=H.find(p=>p.slot===q.ziel)||H[0];if(h&&k>14){const b=Math.atan2(q.vy*YS,q.vx),w=dreh(b,Math.atan2((h.y-q.y)*YS,h.x-q.x),.055),v=1.1+.9*Math.max(0,cos(w-Math.atan2((h.y-q.y)*YS,h.x-q.x)));q.vx=cos(w)*v;q.vy=sin(w)*v/YS}q.x+=q.vx;q.y+=q.vy;const nah=H.some(p=>!p.luft&&Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+6&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<22);if(nah||k>20&&!SURV.frei(q.x,q.y,1e3)||q.x<10||q.y<10||q.x>K3D.M.w-10||q.y>K3D.M.h-10){q.dead=true;const e={t:'x',x:q.x,y:q.y,r:20};rund(m,e,.62,{push:4,stun:12});wucht(m,q.x,q.y,20,8);los(0,'shock',3)}};
  // ---- Bilder am Boden (klein) und Ersatz ohne 3D
  const lin=(q,b,c,a)=>{const e=typeof A3D!=='undefined'&&A3D.on?.55:.8;ctx.save();ctx.globalAlpha*=Math.max(0,a);ctx.strokeStyle=c;ctx.lineWidth=b;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(q.x-q.vx,q.y-q.vy*YS*e);ctx.lineTo(q.x+q.vx,q.y+q.vy*YS*e);ctx.stroke();ctx.restore()},auf=(k,la,n=10,m=24)=>Math.max(0,Math.min(1,k/n,(la-k)/m)),lang=q=>Math.hypot(q.vx,q.vy*YS)+q.r+6;
  const spinnetz=(x,y,r,a)=>{ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle='#f2ecff';ctx.lineWidth=1.6;ctx.beginPath();for(let i=0;i<8;i++){const w=i*TAU/8+.2;ctx.moveTo(x,y);ctx.lineTo(x+cos(w)*r,y+sin(w)*r*.55)}for(const u of[.34,.62,.9])for(let i=0;i<=8;i++){const w=i*TAU/8+.2;ctx[i?'lineTo':'moveTo'](x+cos(w)*r*u,y+sin(w)*r*u*.55)}ctx.stroke();ctx.restore()};
  BILD.a_tbg={B:q=>q.r+3,H:null,b:(q,k)=>{const a=auf(k,LA.a_tbg,6,40);oval(q.x,q.y,q.r,'#8a7ac8','#ff4050',.5*a,1.8);spinnetz(q.x,q.y,q.r,.95*a)}};
  BILD.a_tbp={B:q=>q.r+4,H:null,b:(q,k)=>{const a=auf(k,LA.a_tbp,8,30);oval(q.x,q.y,q.r,'#2c7a2a','#ff4050',.62*a,1.6);oval(q.x,q.y,q.r*.74,'#5ade3a',null,.6*a);for(let i=0;i<4;i++){const w=i*1.6+k*.01,p=.5+.5*sin(k*.1+i*2);oval(q.x+cos(w)*q.r*.42,q.y+sin(w)*q.r*.3,q.r*(.07+.09*p),'#d8ffa0',null,.8*a)}}};
  // Schatten der Koenigin am Faden: zieht sich zusammen, je naeher der Sturz kommt
  BILD.a_tbu={B:q=>q.r+6,H:null,b:(q,k)=>{const u=Math.min(1,k/60),p=.5+.5*sin(k*.35),z=q.r*(1.05-.25*u);oval(q.x,q.y,z,'#0a0414',null,.5+.2*u);oval(q.x,q.y,z,null,'#ff4050',.45+.4*p,2.4);oval(q.x,q.y,z*.55,'#0a0414',null,.35)}};
  BILD.a_tbn={B:0,H:q=>[14,14,120,4],h:(q,k)=>{const u=k/Math.max(1,q.r);spinnetz(q.x,q.y-90*4*u*(1-u)*.6-10,6+8*u,1)}};
  BILD.a_tbd={B:0,H:q=>[8,8,150,4],h:(q,k)=>{const u=k/Math.max(1,q.r),y=q.y-20-110*4*u*(1-u)*.7;ctx.fillStyle='#7aff4a';ctx.beginPath();ctx.arc(q.x,y,4.5,0,TAU);ctx.fill()}};
  BILD.a_tbw={B:lang,H:null,b:(q,k)=>lin(q,q.r*1.2,'#3a2620',.6*auf(k,LA.a_tbw,3,16))};
  BILD.a_tbe={B:q=>q.r+3,H:null,b:(q,k)=>{const a=auf(k,q.col===4?24:LA.a_tbe,3,20);oval(q.x,q.y,q.r,['#2c1c18','#1c2c24','#1c4a1e','#cfc4f0'][q.col]||'#2c1c18',null,.55*a)}};
  BILD.a_tbl={B:0,H:q=>[24,24,34,4],h:(q,k)=>{ctx.save();ctx.translate(q.x,q.y-10);ctx.rotate(Math.atan2(q.vx,-q.vy));ctx.fillStyle='#7a5a42';ctx.fillRect(-19,-7,38,14);ctx.fillStyle='#d8b88a';ctx.fillRect(-20,-6,3,12);ctx.fillRect(17,-6,3,12);ctx.restore()}};
  BILD.a_tbs={B:lang,H:null,b:(q,k)=>{const a=auf(k,LA.a_tbs,4,8);lin(q,q.r*2,'#ff3040',.85*a);lin(q,q.r*2-7,'#16331a',.9*a);lin(q,q.r*.9,'#3adf40',.35*a)}};
  BILD.a_tbr={B:q=>q.r+5,H:null,b:(q,k)=>{const u=k/LA.a_tbr;oval(q.x,q.y,q.r,'#140c20','#ff4050',.8*Math.min(1,k/8),2);oval(q.x,q.y,q.r*(.2+.7*u),'#3ad83f',null,.5+.2*sin(k*.4))}};
  BILD.a_tbk={B:lang,H:q=>[lang(q),lang(q),30,4],b:(q,k)=>lin(q,q.r*2,'#241a30',.55*auf(k,LA.a_tbk,4,16)),h:(q,k)=>{const n=9,a=auf(k,LA.a_tbk,6,14);ctx.fillStyle='#efe4c8';for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=q.x+q.vx*u,y=q.y+q.vy*u,h=(20+6*(i%3))*a;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+(i%2?2:-2),y-h);ctx.lineTo(x+4,y);ctx.fill()}}};
  BILD.a_tbo={B:q=>q.r+4,H:q=>[12,12,40,2],b:(q,k)=>oval(q.x,q.y,q.r+2,'#ff3040','#e01020',.32,2),h:(q,k)=>{const y=q.y-20+2*sin(k*.2);ctx.fillStyle='#f2e8cc';ctx.beginPath();ctx.arc(q.x,y,7,0,TAU);ctx.fill();ctx.fillRect(q.x-4,y+4,8,5);ctx.fillStyle='#1aa01e';ctx.fillRect(q.x-4,y-1,3,3);ctx.fillRect(q.x+1,y-1,3,3)}};
  BILD.a_tbh={B:q=>q.r+4,H:null,b:(q,k)=>{const c=Math.atan2(q.vy,q.vx),e=typeof A3D!=='undefined'&&A3D.on?.55:.8,a=1-k/LA.a_tbh;ctx.save();ctx.globalAlpha*=.55*Math.max(0,a);ctx.fillStyle='#5aff60';ctx.beginPath();ctx.moveTo(q.x,q.y);for(let i=0;i<=10;i++){const b=c-.41+.082*i;ctx.lineTo(q.x+cos(b)*q.r,q.y+sin(b)*q.r*e)}ctx.closePath();ctx.fill();ctx.restore()}};
  // Eigene Farben der Wucht: 6 Gift, 7 Erde, 8 Seelen, grosse +10
  const WF={6:['#c8ff8a','#4ac83a'],7:['#e8c890','#8a6a48'],8:['#d8ffd9','#3ad83f']},w0=BILD.a_mbw;if(w0){const b0=w0.b;w0.b=function(q,k){const F=WF[q.col%10];if(!(q.col>5)||!F)return b0.apply(this,arguments);const u=Math.min(1,k/LA.a_mbw),e=1-(1-u)*(1-u);oval(q.x,q.y,q.r*(.35+.75*e),null,F[0],.8*(1-u),5*(1-u)+1);oval(q.x,q.y,q.r*(.2+.6*e),F[1],null,.28*(1-u))}}}

 // ---------------------------------------------------------- MITSPIELER DES COMPUTERS: Kreise, Bahnen und Faecher kennt survival_boss2.js, hier kommen die eigenen Gefahren dazu. Eier werden zuerst zerschlagen (naechstes Ziel, sie stehen still)
 if(typeof TB!=='undefined'&&TB.weich){const AUS=[.5,.75,.92],WM=new WeakMap(),w0=TB.weich,klug=(q,p)=>{let e=WM.get(q);if(!e)WM.set(q,e={});return e[p.slot]??(e[p.slot]=Math.random()<(AUS[Wv.srv.df|0]??.75)?1:0)};
  const weg=(q,p)=>{const X=p.x-q.x,Y=(p.y-q.y)*YS,d=Math.hypot(X,Y)||1;if(q.t==='a_tbp'||q.t==='a_tbg')return d<q.r+8?[Math.atan2(Y,X),q.r+10-d]:null;
   if(q.t==='a_tbs'){const l=Math.hypot(q.vx,q.vy*YS)||1,ux=q.vx/l,uy=q.vy*YS/l,s=X*ux+Y*uy,n=-X*uy+Y*ux,b=q.r+20;return Math.abs(s)>l+8||Math.abs(n)>b?null:[Math.atan2(uy,ux)+(n>=0?1:-1)*Math.PI/2,b-Math.abs(n)+8]}
   if(q.t==='a_tbl'||q.t==='a_tbo'){const l=Math.hypot(q.vx,q.vy*YS)||1,ux=q.vx/l,uy=q.vy*YS/l,s=X*ux+Y*uy,n=-X*uy+Y*ux,b=q.r+14;return s<-10||s>(q.t==='a_tbl'?130:54)||Math.abs(n)>b?null:[Math.atan2(uy,ux)+(n>=0?1:-1)*Math.PI/2,b-Math.abs(n)]}return null};
  TB.weich=function(p,o,G){w0(p,o,G);if(!G||G.aw||!Wv.srv||p.feind||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;for(const q of Wv.proj){if(q.dead||!q.t.startsWith('a_tb')||!klug(q,p))continue;const g=weg(q,p);if(!g)continue;
   for(const w of[0,.5,-.5,1,-1,1.6,-1.6]){const x=cos(g[0]+w),y=sin(g[0]+w);if(!SURV.frei(p.x+x*18,p.y+y*15,p.z||0))continue;G.aw={x,y,t:Math.min(34,Math.ceil(g[1]/1.5+4))};o.ax=x;o.ay=y;return}}}}
 return{NEU,ART,EI,WALD,aufbruch,GRAEBER,LEBT:lebt,ruf,art,WAND,GRAB}})();
