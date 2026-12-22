// Fallen Thrones - Spielart SHOWDOWN (Schluessel 'ffa'): 20 Kaempfer, jeder fuer sich, einer bleibt stehen. Oder ZU ZWEIT: 10 Teams mit je 2 (Wv.duo). 2D und 3D
// =====================================================================================
// Kisten und Besiegte lassen UPGRADES fallen. Held: kw = Zahl der Upgrades, sein Level ist 1 + kw. Je Upgrade 10 Prozent mehr Schaden und Leben, hoechstens 10 Upgrades (AT.kw und AT.KWMAX in arena_team.js)
// Liegende Upgrades stehen in Wv.pk: {k:'kraft',x,y,a Alter in Bildern,vx,vy Weg vom Ursprung her}. Das Gift kommt aus arena_runden.js (Wv.au.g = Bilder seit Beginn)
// team = eigene Nummer je Held, ZU ZWEIT haben beide Partner dieselbe. Darum gilt ueberall: gewonnen hat, wessen team gleich Wv.win ist
// ZU ZWEIT: Upgrades zaehlen fuer beide, wenn beide stehen. Wer faellt, kommt nach WIEDER Bildern ohne Upgrades beim Partner zurueck, solange der noch steht
// Wer faellt, kommt sonst nicht wieder: pl = Platz (ZU ZWEIT der Platz des Teams), zu = wem er zusieht. Karten: karten_showdown.js, Karte 4 + Welt
const SHOWDOWN=(()=>{
 const START=20*60,WIEDER=15*60,SCHUTZ=180,KISTE=100,NIMM=22,MAXW=5,C='#5dff86',GOLD='#ffd040',Z=Math.random,S=a=>a[Wv.df??1],lebt=SPIEL.lebt,an=()=>SPIEL.an('ffa');
 const steht=q=>!!q&&!q.down,leben=()=>Wv.P.filter(lebt),ichW=()=>{const me=Wv.P[mySlot()];return me&&me.down&&steht(Wv.P[me.zu])?Wv.P[me.zu]:me},partner=p=>Wv.duo&&p?Wv.P.find(q=>q&&q!==p&&q.team===p.team):null,
  // dabei = steht oder kommt gleich wieder. teams = Nummern der Teams, von denen noch jemand steht
  dabei=p=>lebt(p)||!!p&&!p.gone&&lebt(partner(p)),menschen=()=>Wv.P.filter(p=>!p.bot&&dabei(p)),teams=()=>[...new Set(leben().map(p=>p.team))],
  anzahl=V=>V.duo?V.np/2:V.np,sieger=V=>V.P.filter(p=>p&&p.team===V.win).sort((a,b)=>b.kills-a.kills||b.dmg-a.dmg)[0];
 // Ohne neue Listen, laeuft jeden Schritt: hoechstens ein Team steht noch (wie teams().length<=1), noch ein Mensch dabei (wie menschen().length>0)
 const einTeam=()=>{let t,n=0;for(const p of Wv.P)if(lebt(p)){if(!n++)t=p.team;else if(p.team!==t)return false}return true},mensch=()=>{for(const p of Wv.P)if(!p.bot&&dabei(p))return true;return false};
 // ---------------------------------------------------------- AUFBAU
 // Startplaetze auslosen, bevor startArena die Helden aufstellt
 // ZU ZWEIT: zehn Plaetze, die weit auseinander liegen, die Partner stehen nebeneinander. Nach einem K.o. geht es neben dem Partner weiter
 {const s0=arSpawnPos,frei=(x,y)=>!H3.bl(x,y,K3D.hAt(x,y)+2)&&!H3.objAt(x,y),daneben=(p,q,R)=>{const a0=p.slot&1?0:Math.PI;for(const r of R)for(const d of[0,.8,-.8,1.6,-1.6,2.4,-2.4,3.1]){const x=q.x+Math.cos(a0+d)*r,y=q.y+Math.sin(a0+d)*r/1.25;if(frei(x,y)){p.x=x;p.y=y;return}}p.x=q.x;p.y=q.y};
  arSpawnPos=function(p){const V=Wv;if(V.am!=='ffa')return s0(p);
   if(!V.sp0){const F=K3D.M.ffa,L=F.map((_,i)=>i);for(let i=L.length-1;i>0;i--){const j=Z()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}
    if(V.duo){const W=[L.shift()],nah=i=>Math.min(...W.map(w=>Math.hypot(F[i][0]-F[w][0],F[i][1]-F[w][1])));while(W.length<V.np/2)W.push(L.splice(L.reduce((b,v,i)=>nah(v)>nah(L[b])?i:b,0),1)[0]);V.sp0=V.P.map(q=>W[q.team])}else V.sp0=L}
   s0(p);if(!V.duo)return;const q=partner(p);if(V.frame>0&&lebt(q))daneben(p,q,[34,24,14]);else daneben(p,{x:p.x,y:p.y},[17,10]);p.f=p.x<arSz().w/2?1:-1;if(V.v3)H3.place(p)}}
 // Zurueck im Kampf: ohne Upgrades, drei Sekunden geschuetzt, bis zum ersten eigenen Schlag (sz, arena_regeln.js)
 {const r0=arRespawn;arRespawn=function(p){if(!an()||!Wv.duo)return r0(p);p.kw=0;p.gz=0;p.zu=-1;recalcHP(p);r0(p);p.inv=SCHUTZ;p.sz=Wv.frame+SCHUTZ;if(p.ai)p.ai=null;if(!p.bot)ev({k:'sfx',s:'lvl',x:r1(p.x),y:r1(p.y)})}}
 function init(V){V.au={n:1,g:0};V.timer=START;V.mz=0;for(const c of V.cr){c.hp=c.maxhp=KISTE;c.z=c.gz}   // z: die Bots vergleichen Hoehen
  for(const p of V.P){p.kw=0;p.pl=0;p.zu=-1;p.gz=0}H3.nav()}
 // ---------------------------------------------------------- UPGRADES
 function fallen(x,y,n){const V=Wv,w0=Z()*6.283;for(let i=0;i<n;i++){let X=x,Y=y;if(n>1)for(const r of[26,18,10]){const a=w0+i*6.283/n,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/1.25;if(!H3.bl(u,v,K3D.hAt(x,y)+2)){X=u;Y=v;break}}V.pk.push({k:'kraft',x:X,y:Y,a:0,vx:r1(x-X),vy:r1(y-Y)})}}
 function nimm(p,k){k.dead=true;plus(p);const q=partner(p);if(lebt(q))plus(q)}
 function plus(p){if((p.kw|0)>=AT.KWMAX){ev({k:'num',x:r1(p.x),y:r1(p.y-64),v:'LEVEL MAX',c:GOLD,b:true});return}p.kw=(p.kw|0)+1;recalcHP(p);ev({k:'ring',x:r1(p.x),y:r1(p.y),r:26,c:C});ev({k:'puff',x:r1(p.x),y:r1(p.y-16),c:C,n:12});ev({k:'num',x:r1(p.x),y:r1(p.y-64),v:'LEVEL '+(p.kw+1),c:C,b:true});ev({k:'sfx',s:p.bot?'coin':'lvl',x:r1(p.x),y:r1(p.y)})}
 const b0=arBreak;arBreak=function(c){b0(c);if(an())fallen(c.x,c.y,1)};
 // ---------------------------------------------------------- ABLAUF
 function nachKo(v){const V=Wv,q=partner(v);fallen(v.x,v.y,Math.min(MAXW,1+Math.floor((v.kw|0)/3)));v.zu=-1;if(lebt(q)){v.rsp=WIEDER;return}
  for(const p of q?[v,q]:[v]){p.rsp=RUNDEN.WEG;p.pl=teams().length+1}}
 function zusehen(V,p){const q=partner(p);if(lebt(q)){p.zu=q.slot;return}if(lebt(V.P[p.zu]))return;const k=p.wm&&V.P[p.wm[0]];if(p.zu<0&&lebt(k)){p.zu=k.slot;return}const L=leben().sort((a,b)=>(a.bot?1:0)-(b.bot?1:0)||dist(a,p)-dist(b,p));p.zu=L[0]?L[0].slot:-1}
 // Der Rest wird nach Level und Leben gewertet, wenn niemand mehr selbst spielt
 function beenden(V){const su=(t,f)=>leben().reduce((s,p)=>s+(p.team===t?f(p):0),0),L=teams().map(t=>[t,su(t,p=>p.kw),su(t,p=>p.hp/p.maxhp)]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]);
  for(const[t]of L.slice(0,-1)){const n=teams().length;for(const p of V.P)if(p.team===t)Object.assign(p,{pl:n,hp:0,down:true,act:'ko',at:200,mv:null,rsp:RUNDEN.WEG})}arCheckWin()}
 function takt(V){const A=V.au;
  if(V.timer===300)AU.ansage('GIFT IN 5 SEKUNDEN',RUNDEN.C,1);
  if(V.timer<=0){if(!A.g++){AU.ansage('DAS GIFT KOMMT',RUNDEN.C,1);ev({k:'sfx',s:'matchball'})}
   if(A.g%6===0){const q=RUNDEN.frei(),s=Z()*4|0,u=rnd(-1,1);ev({k:'puff',x:r1(q.x+(s<2?u:s===2?-1:1)*q.w),y:r1(q.y+(s<2?(s?1:-1):u)*q.h),c:RUNDEN.C,n:5})}}
  for(const p of V.P){if(!lebt(p))continue;p.pkt=(p.pkt||0)+1;
   // Erst nach anderthalb Sekunden im Gift gibt es Schaden, dann immer mehr. Gerechnet vom Leben ohne Upgrades
   if(!RUNDEN.imGift(p))p.gz=Math.max(0,(p.gz|0)-3);else if(++p.gz>=90&&p.gz%30===0)RUNDEN.gift(p,p.base*(.06+.12*RUNDEN.frei().f))}
  for(const k of V.pk){if(k.k!=='kraft'||k.dead||++k.a<18)continue;let b=null,bd=NIMM;for(const p of V.P)if(lebt(p)&&H3.lvl(p,k.x,k.y)){const d=dist(p,k);if(d<bd){bd=d;b=p}}if(b)nimm(b,k)}
  for(const p of V.P)if(p&&p.down&&!p.bot)zusehen(V,p);
  if(V.phase!=='fight')return;if(einTeam())return arCheckWin();
  if(mensch())V.mz=0;else if(++V.mz>=(NET.role==='host'?300:900))beenden(V)}
 const sieg=V=>{const T=teams();if(T.length>1)return-1;const w=T.length?T[0]:V.P.find(p=>p&&p.pl===1)?.team;if(w===undefined)return-2;for(const p of V.P)if(p.team===w)p.pl=1;return w};
 // Abbrechen: nur, wenn kein anderer Mensch mehr spielt
 const darf=()=>an()&&NET.role!=='guest'&&Wv.phase==='fight'&&Wv.mz>0,   // mz zaehlt takt. Nicht selbst zaehlen: beim Zeichnen gilt als gone, wer im Busch steckt
  KN=[W/2+42,H-32,74,20];
 const t0=stepArena;stepArena=function(){if(an()&&darf()&&Wv.P[mySlot()].at>40&&(clickR(...KN)||anyP(['Enter']))){sfx('select');mouse.click=false;beenden(Wv)}t0()};
 // ---------------------------------------------------------- BOTS: aus dem Gift, dann Upgrades, dann Kisten. Gekaempft wird, wer nah kommt
 const sicher=q=>!RUNDEN.imGift(q,40);
 // ZU ZWEIT: wem dieser Bot nachlaeuft. Ein Mensch fuehrt immer, unter zwei Bots der mit der kleineren Nummer
 const chef=p=>{const q=partner(p);return lebt(q)&&(!q.bot||q.slot<p.slot)?q:null},LEINE=150;
 function ziel(p,A,tg,bd){const V=Wv;if(RUNDEN.imGift(p,40)||tg&&bd<(A.kz?110:170))return A.kz=null;if(A.kz&&A.kz.hp>0&&sicher(A.kz)&&V.frame<A.kf)return A.kz;if((V.frame+p.slot*7)%30)return A.kz=null;
  const q0=chef(p);if(q0&&dist(p,q0)>LEINE)return null;
  let b=null,s=S([300,480,600]);for(const c of V.cr){if(c.hp<=0||!sicher(c)||q0&&dist(c,q0)>LEINE+40)continue;let d=dist(p,c);if(V.P.some(q=>lebt(q)&&q.team!==p.team&&q.ai&&q.ai.kz===c))d+=160;if(d<s){s=d;b=c}}A.kz=b;A.kf=V.frame+900;return b}
 function bot(p,A,tg,bd){const V=Wv,g=RUNDEN.innen(p,50);if(g){A.ret=false;return g}
  const q0=chef(p),d0=q0?dist(p,q0):0;if(q0&&d0>(tg&&!tg.isCrate&&bd<140?LEINE+90:LEINE))return[q0.x,q0.y];
  let k=null,s=tg&&!tg.isCrate&&bd<130?70:S([180,260,320]);for(const q of V.pk){if(q.k!=='kraft'||q.dead||!sicher(q))continue;const d=dist(p,q);if(d<s){s=d;k=q}}if(k)return[k.x,k.y];
  if(tg&&tg.isCrate)return bd>380?[tg.x,tg.y]:null;if(tg&&bd<(tg.hp<tg.maxhp*.5||(tg.kw|0)+2<(p.kw|0)||V.au.g>0?280:170))return null;   // Streit sucht er nur mit Schwaecheren, sonst sammelt er weiter
  
  if(q0){const s=q0.slot&1?1:-1,x=q0.x+s*38,y=q0.y+22;return d0>70&&!H3.bl(x,y,1e9)?[x,y]:d0>70?[q0.x,q0.y]:[p.x,p.y]}
  if(!A.sx||V.frame>A.sf||Math.hypot(p.x-A.sx,p.y-A.sy)<30||RUNDEN.imGift({x:A.sx,y:A.sy},70)){const q=RUNDEN.frei();A.sf=V.frame+500;for(let i=0;i<14;i++){A.sx=q.x+(Z()*2-1)*Math.max(20,q.w-90)*.85;A.sy=q.y+(Z()*2-1)*Math.max(20,q.h-80)*.85;if(H3.nav().reach[K3D.idx(A.sx,A.sy)]&&!H3.bl(A.sx,A.sy,1e9)&&!H3.objAt(A.sx,A.sy))break}}
  return[A.sx,A.sy]}
 // Bots, die gerade kein Mensch sieht, denken nur jedes zweite Bild nach und laufen dazwischen weiter. Das spart auf dem Handy viel
 {const i0=botIn;botIn=function(p){const V=Wv;if(!an()||V.phase!=='fight')return i0(p);if((V.frame+p.slot)&1&&p.li&&!V.P.some(q=>!q.bot&&dist(lebt(V.P[q.zu])&&q.down?V.P[q.zu]:q,p)<340))return{ax:p.li[0],ay:p.li[1]};const o=i0(p);p.li=[o.ax||0,o.ay||0];return o}}
 // ---------------------------------------------------------- NUR WAS NAH IST: Klang, Wackeln und Funken von weit weg stoeren nicht
 // wo = wer gerade handelt. Ereignisse ohne Ort bekommen seinen Ort mit
 let wo=null;const mit=(p,fn)=>{const a=wo;wo=p;try{return fn()}finally{wo=a}};
 {const h=H3.hero;H3.hero=function(p,i){if(!an())return h(p,i);const a=wo;wo=p;try{return h(p,i)}finally{wo=a}};
  const u=updWProj;updWProj=function(){return an()&&Wv.proj.length===1?mit(Wv.proj[0],u):u()};
  const k=arKO;arKO=function(v,q){return an()?mit(v,()=>k(v,q)):k(v,q)};const a=arBreak;arBreak=function(c){return an()?mit(c,()=>a(c)):a(c)};
  const e0=ev;ev=function(e){if(an()&&wo&&e.x===undefined&&(e.k==='sfx'||e.k==='shake')){e.x=r1(wo.x);e.y=r1(wo.y)}return e0(e)};
  const ort=e=>typeof e.x==='number'?e:e.a&&e.a.length===2?{x:e.a[0],y:e.a[1]}:e.p&&e.p[0]?{x:e.p[0][0],y:e.p[0][1]}:null;
  const fern=(e,q,R)=>{const o=ort(e);return!!(o&&q&&Math.hypot(o.x-q.x,(o.y-q.y)*1.25)>R)};
  const x0=execEvent;execEvent=function(e){if(an()&&scene==='arena'&&Wv.phase!=='over'&&fern(e,ichW(),e.k==='shake'?190:e.k==='sfx'?330:430))return;return x0(e)};
  // ONLINE: jeder Gast bekommt nur die Helden in seiner Naehe, die anderen reihum. 0 = unveraendert
  const voll=(V,o,i,f,s,n)=>{const p=V.P[i];return i===s||p===f||p.team===f.team||p.team===V.P[s].team||i===n%V.np||dist(p,f)<480||p.down&&p.at<12};
  NET.knapp=function(m,s){const V=Wv;if(!V||!an()||m.t!=='as')return m;
   // Vorspann und Schluss: niemand bewegt sich, alle zusammen gehen nur zu Beginn und danach dreimal je Sekunde hinaus
   if(m.ph!=='fight'){const K=V.kz=V.kz||{},k=K[s]&&K[s][0]===m.ph?K[s]:K[s]=[m.ph,0];return k[1]++<4||k[1]%10===0?m:{...m,P:m.P.map((o,i)=>i===s?o:0)}}
   const me=V.P[s],f=me&&me.down&&lebt(V.P[me.zu])?V.P[me.zu]:me;if(!f)return m;const n=(V.kn=V.kn||{})[s]=(V.kn[s]|0)+1;
   return{...m,P:m.P.map((o,i)=>!o||voll(V,o,i,f,s,n)?o:0),pr:m.pr.filter(a=>Math.hypot(a[1]-f.x,a[2]-f.y)<480),e:(m.e||[]).filter(e=>!fern(e,f,440))}};
  const g0=applyArenaSnap;applyArenaSnap=function(d){const V=Wv;if(V&&V.P&&d.P)d.P.forEach((o,i)=>{const p=V.P[i];if(o===0&&p)d.P[i]=Object.assign({},p,{mk:p.mv?p.mv.kind:0,flash:0})});g0(d)}}
 // ---------------------------------------------------------- ZUSCHAUEN
 {const b1=MB.blick;MB.blick=()=>b1()||(!an()?null:Wv.phase==='over'?Wv.P.find(p=>p.team===Wv.win&&!p.down)||sieger(Wv)||null:Wv.phase==='fight'&&ichW()!==Wv.P[mySlot()]?ichW():null)}   // am Schluss geht die Kamera zum Sieger
 {const k1=drawKO;drawKO=function(V,me){if(!an()||V.duo&&me.rsp<=WIEDER)return k1(V,me);const z=ichW(),zu=z!==me,kn=darf()&&me.at>40;const v=HUDKO.wer(V,me);HUDKO.ko({bild:HUDKO.bild(V,me,me.at|0),t:me.at|0,titel:'BESIEGT VON '+v.name,name:'PLATZ '+me.pl+' VON '+anzahl(V),nf:'#ffe070',unten:zu?'DU SIEHST '+arName(z)+' ZU':''});if(kn)ST.knopf(...KN,'ERGEBNIS',{art:'gold',g:8});}}
 // ---------------------------------------------------------- BILD
 // Level ueber dem Kopf: gruener Stein und Zahl
 const stein=(x,y,r,hell)=>{poly(ctx,[{x,y:y-r-1.3},{x:x+r*.8+1.2,y},{x,y:y+r+1.3},{x:x-r*.8-1.2,y}],'#04200e');poly(ctx,[{x,y:y-r},{x:x+r*.8,y},{x,y:y+r},{x:x-r*.8,y}],hell?'#eafff0':'#2fd463');poly(ctx,[{x,y:y-r},{x:x+r*.8,y},{x,y},{x:x-r*.8,y}],hell?'#ffffff':'#8dffb0')};
 function kopf(p,x,y){const t='LV '+((p.kw|0)+1),b=t.length*6+15,c=p.kw>=8?GOLD:p.kw>0?'#b8ffcc':'#ffffff';ctx.fillStyle='rgba(3,16,12,.86)';ST.rund(x-b/2,y-2.5,b,11,5);ctx.fill();ctx.strokeStyle=p.kw>0?'#2fd463':'#5a7482';ctx.lineWidth=.9;ctx.stroke();stein(x-b/2+7,y+3,3.6);txt(t,x-b/2+12.5,y,6,c)}
 const d0=drawPickup;drawPickup=function(k){if(k.k!=='kraft')return d0(k);const u=clamp((k.a??40)/18,0,1),x=k.x+(k.vx||0)*(1-u),y=k.y+(k.vy||0)*(1-u)-Math.sin(u*Math.PI)*22,b=Math.sin(tick*.09+k.x)*2;
  ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#03180a';ctx.beginPath();ctx.ellipse(x,k.y+1,8,3,0,0,7);ctx.fill();ctx.restore();const g=ctx.createRadialGradient(x,y-13+b,1,x,y-13+b,19);g.addColorStop(0,'rgba(93,255,134,.75)');g.addColorStop(1,'rgba(93,255,134,0)');ctx.fillStyle=g;ctx.fillRect(x-19,y-32+b,38,38);stein(x,y-13+b,9.5,tick%50<4)};
 // Lebensbalken angeschlagener Kisten. ort(x,y) liefert den Punkt im Bild mit s = Groesse
 function kisten(ort){for(const c of Wv.cr)if(c.hp>0&&c.hp<c.maxhp){const q=ort(c.x,c.y);if(!q.s||q.x<-OX-20||q.x>W+OX+20||q.y<0||q.y>H+40)continue;ST.balken(q.x-13*q.s,q.y-34*q.s,26*q.s,3.2*q.s,c.hp/c.maxhp,C)}}
 const a1=arenaHUD;arenaHUD=function(){if(an()&&Wv.phase==='fight'&&!A3D.on)kisten(pj);a1()};
 // Punktetafel oben: eigenes Level, Gift, wie viele noch leben. Beim Zeichnen gilt als gone, wer im Busch steckt (arena_busch.js), darum zaehlt hier steht und nicht lebt
 function tafelO(V,me){const z=ichW()||me,g=V.au?V.au.g:0,n=V.duo?new Set(V.P.filter(steht).map(p=>p.team)).size:V.P.filter(steht).length;txt(String((z?z.kw|0:0)+1),W/2-50,16,16,C,'center');txt('LEVEL',W/2-50,33,6,'#9ab8c4','center');txt(String(n),W/2+50,16,16,n<=3?GOLD:'#ffffff','center');txt(V.duo?'TEAMS':'UEBRIG',W/2+50,33,6,'#9ab8c4','center');
  txt(g?'GIFT':fmtT(V.timer),W/2,21,8,g?(tick%40<26?'#e0a0ff':RUNDEN.C):V.timer<300?'#ff8080':'#f0d080','center');if(!g)txt('BIS GIFT',W/2,33,5,'#9ab8c4','center');else txt(z?z.kills+' K.O.':'',W/2,33,5,'#f0d080','center')}
 // ZU ZWEIT: oben links der Partner mit Level und Leben, am Bildrand ein Pfeil zu ihm, wenn er nicht im Bild ist
 function freund(V,me){const q=partner(me);if(!q)return;const c=arCol(q),x=4-Math.min(OX,48),y=6,w=104,h=26,da=steht(q),kommt=q.rsp<=WIEDER&&steht(me);ST.tafel(x,y,w,h,{c:da?c:'#a04050',bg:'rgba(4,16,26,.8)'});
  ANZ.zeile(arName(q),x+6,y+4,w-(da?44:12),da?'#ffffff':'#c8a0a0','left',6);
  if(da){stein(x+w-31,y+7,3.2);txt('LV '+((q.kw|0)+1),x+w-5,y+4,6,C,'right');ST.balken(x+6,y+15,w-12,5,clamp(q.hp/q.maxhp,0,1),c)}
  else{ANZ.zeile(kommt?'KOMMT IN '+Math.max(1,Math.ceil(q.rsp/60)):'BESIEGT',x+6,y+14,w-12,kommt?'#ffd060':'#ff8080','left',6);if(kommt)ST.balken(x+6,y+22,w-12,2,1-q.rsp/WIEDER,'#ffd060')}
  if(!da||!steht(me))return;const dx=q.x-me.x,dy=(q.y-me.y)/1.25,bx=W/2+OX-26,by=H/2-34;if(Math.abs(dx)<bx*.72&&Math.abs(dy)<by*.72)return;
  const f=Math.min(bx/Math.max(1,Math.abs(dx)),by/Math.max(1,Math.abs(dy))),X=W/2+dx*f,Y=clamp(H/2+dy*f,46,H-52),a=Math.atan2(dy,dx);ctx.save();ctx.translate(X,Y);ctx.rotate(a);const g=9+Math.sin(tick*.12);
  poly(ctx,[{x:g+3,y:0},{x:-g*.7-2,y:-g*.8-2},{x:-g*.25,y:0},{x:-g*.7-2,y:g*.8+2}],'#04161e');poly(ctx,[{x:g,y:0},{x:-g*.7,y:-g*.8},{x:-g*.1,y:0},{x:-g*.7,y:g*.8}],c);ctx.restore();
  txt(Math.round(dist(q,me)/20)+' M',X-Math.cos(a)*17,Y-Math.sin(a)*13-3,6,'#ffffff','center')}
 function hud(V){const me=V.P[mySlot()];if(V.duo&&me&&V.phase==='fight'&&V.au)freund(V,me);if(V.phase!=='fight'||!lebt(me)||!V.au)return;
  if(RUNDEN.imGift(me)){ctx.save();ctx.globalAlpha=.2+.1*Math.sin(tick*.25);ctx.fillStyle=RUNDEN.C;ctx.fillRect(-OX,0,CW,H);ctx.restore();SPIEL.schild('RAUS AUS DEM GIFT!',tick%20<12?'#ffffff':'#e0a0ff',46)}
  else if(V.au.g&&V.au.g<200)SPIEL.schild('GIFT! AB IN DIE MITTE',RUNDEN.C,46);else if(V.frame<420)SPIEL.schild('KISTEN AUFSCHLAGEN: UPGRADES!',C,46)}
 function mini(V,at){if(!V.au||!V.au.g)return;const q=RUNDEN.frei(),[a,b]=at(q.x-q.w,q.y-q.h),[c,d]=at(q.x+q.w,q.y+q.h);ctx.strokeStyle='#d070ff';ctx.lineWidth=1.2;ctx.strokeRect(Math.min(a,c),Math.min(b,d),Math.abs(c-a),Math.abs(d-b))}
 const lohn1=pl=>pl<=1?10:pl<=3?8:pl<=5?7:pl<=8?6:pl<=12?4:pl<=16?3:2;
 SPIEL.neu('ffa',{init,takt,sieg,bot,ziel,nachKo,hat:()=>false,boden:RUNDEN.boden,hud,mini,kopf,netz:RUNDEN.netz,lebt:RUNDEN.lebt3,schluss:()=>Wv.duo?'EIN TEAM STEHT NOCH!':'NUR EINER STEHT NOCH!',snap:V=>[V.au.g],lies:(V,a)=>{V.au={n:1,g:a[0]}}});
 TIPPS.duo=['Bleibt zusammen: Zu zweit seid ihr viel staerker.','Ein Upgrade zaehlt fuer euch beide, wenn beide stehen.','Faellt dein Partner, kommt er nach 15 Sekunden zu dir zurueck. Halte so lange durch!','Der Pfeil am Rand zeigt dir, wo dein Partner ist.','Wer zurueckkommt, hat seine Upgrades verloren, ist aber kurz geschuetzt.'];
 TIPPS.ffa=['Schlag Kisten auf: Jedes Upgrade macht dich staerker.','Im Busch sieht dich nur, wer ganz nah ist.','Das Gift kommt vom Rand. Bleib nicht zu lange aussen.','Besiegte lassen Upgrades fallen. Starke Gegner lassen mehr fallen.','Du hast nur ein Leben. Weglaufen ist erlaubt.'];
 // Pokale nach Platz
 const lohn=(pl,duo)=>lohn1(duo?pl*2-1:pl);
 return{an,tafel:tafelO,kisten,stein,ichW,lohn,beenden,leben,teams,partner,anzahl,sieger,WIEDER}})();
