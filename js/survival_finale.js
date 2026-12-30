// Fallen Thrones - SURVIVAL: DAS FINALE (N36). Wer GEMEINSAM den Boss der Welle 20 besiegt, hat gewonnen: Siegesfeier auf dem Thron, danach AUFHOEREN oder WEITER OHNE ENDE
// =====================================================================================
// Ablauf (rechnet nur der Host, halt() ruft survival_wellen.js je Schritt):
//  1. Der Boss der Welle ZIEL faellt. Mit ihm fallen alle restlichen Monster (ohne Lohn), nichts kommt mehr nach, die Helden sind ab da unverwundbar. S.fw zaehlt die Schritte.
//  2. Warten, bis der Boss zerfallen ist und der letzte Schlag vorbei ist (SCHLAG.laeuft() oder SCHLAG.an(), falls es das gibt), hoechstens WARTE Schritte.
//  3. feiere(): S.sieg entsteht und bleibt bis zum Ende der Runde, S.fei = 1 solange die Feier steht. Wv.phase ist dabei 'over', darum ruhen Kampf, Anzeige und Laufstick von selbst.
//  4. WEITER: zurueck auf 'fight' und in die normale Pause nach der Welle (Lohn, Aufstehen, Haendler). AUFHOEREN: Menue, online Lobby. Online entscheidet der Host (V).
// Wv.win bleibt -1: sonst zaehlte die Tagesaufgabe GEWINNE EIN 3 GEGEN 3 mit (pokale.js). Der Sieg steht nur in S.sieg. Wer danach faellt, behaelt ihn (survival_ende.js, statistik.js).
// Rekord und Pokale gibt es schon bei der Feier. Danach zaehlen die Pokale nur noch, was dazukommt (bezahlt).
// Online: eigenes Feld fin im Schnappschuss, [Feier an, Zeit in Sekunden, zaehlt fuer die DORNENKRONEN]. Jedes Geraet merkt seinen Rekord selbst.
// Gilt nie in GEGENEINANDER und ARENA-KAMPF (Wv.du).
// =====================================================================================
const SFINALE=(()=>{
 const W0={AN:true,ZIEL:20,WARTE:600,RUHE:24};   // AN false = SURVIVAL ohne Ende wie frueher. ZIEL: Boss-Welle, nach der man gewonnen hat. RUHE: Schritte Stille vor der Feier
 const GOLD='#ffd040',VA=['1','2'];let va='1';   // Siegesfeier: 1 Thron links, Zahlen rechts. 2 Thron in der Mitte, eine Karte je Held darunter. Schalter ?feier=1, 2 zum Vergleichen
 try{const u=new URLSearchParams(location.search).get('feier');if(VA.includes(u))va=u;if(/[?&]finale=0/.test(location.search))W0.AN=false}catch(e){}   // ?finale=0: SURVIVAL ohne Finale wie frueher
 const srv=()=>typeof Wv!=='undefined'&&Wv&&Wv.arena&&Wv.srv&&!Wv.du?Wv.srv:null,gast=()=>NET.role==='guest';
 const feiert=()=>{const S=srv();return!!(S&&S.fei&&Wv.phase==='over')};
 // ---------------------------------------------------------- HOST: der Boss faellt. true = die Welle steht still, survival_wellen.js macht in diesem Schritt nichts
 const schlag=()=>{try{if(typeof SCHLAG==='undefined'||!SCHLAG)return false;const f=SCHLAG.laeuft||SCHLAG.an;return typeof f==='function'&&!!f()}catch(e){return false}};
 function halt(){const S=srv(),V=Wv;if(!S||!W0.AN||S.sieg||S.welle!==W0.ZIEL)return false;
  if(!S.fw){if(S.phase!=='boss')return false;let da=false;for(const m of V.al)if(m.boss&&SURV.lebt(m)){da=true;break}if(da){S.fb=1;return false}
   if(!S.fb)return false;S.warte=[];for(const m of SURV.alle()){m.hp=0;ev({k:'puff',x:r1(m.x),y:r1(m.y-10),c:'#ffe27a',n:10})}V.proj=V.proj.filter(q=>!q.mon&&!q.mz&&q.o!==-1)}
  S.fw=(S.fw|0)+1;S.uebrig=0;for(const p of V.P)if(p&&!p.down)p.inv=Math.max(p.inv|0,10);
  if(S.fw<W0.WARTE){if(schlag()||V.al.some(m=>m.boss)){S.fr=0;return true}if((S.fr=(S.fr|0)+1)<W0.RUHE)return true}
  feiere();return true}
 function feiere(){const V=Wv,S=V.srv;S.sieg={zeit:Math.round((S.zt|0)/60),za:typeof KRONE!=='undefined'&&KRONE.zaehlt(S)?1:0};S.fei=1;S.phase='aus';V.phase='over';V.win=-1;V.pt=0;SURV.ev({a:'zu'});if(typeof TORE!=='undefined'&&TORE.zu)try{TORE.zu()}catch(e){console.error('TORE',e)}
  ev({k:'sfx',s:'thronsieg'});ev({k:'shake',v:5})}
 function weiter(){const V=Wv,S=srv();if(!S||!S.fei||gast())return;S.fei=0;V.phase='fight';V.pt=0;V.weiter=0;SWEL.welleAus()}
 // ---------------------------------------------------------- JEDES GERAET: einmal je Sieg Rekord merken und den Beginn der Feier
 function stand(){const S=srv(),G=S.sieg;if(G.t==null){const z=Math.max(1,S.welle-(S.ein|0));G.t=tick;G.alt=SREK.wert(S.w,S.df);G.neu=SREK.neu(S.w,S.df,z);G.n=S.welle;if(typeof KRONE!=='undefined')KRONE.sieg(S)}Wv.weiter=1;return G}
 // Pokale: so viele Wellen sind mit der Siegesfeier schon bezahlt (pokale.js zieht sie am Ende ab)
 const bezahlt=V=>{const S=V&&V.srv;return S&&S.sieg&&!S.fei?Math.max(0,W0.ZIEL-(S.ein|0)):0};
 {const s0=stepArena;stepArena=function(){const S=srv();
   if(S&&!gast()&&Wv.phase==='fight'&&scene==='arena')S.zt=(S.zt|0)+1;
   if(feiert()){stand();if(!gast()&&Wv.pt>50){if(clickR(...NOCHMAL.KN())||anyP(['Enter'])){mouse.click=false;pressed.clear();sfx('select');weiter();return s0()}
     if(clickR(...NOCHMAL.KL())){mouse.click=false;sfx('select');arEnd();return}}
    for(const k of['KeyN','Enter'])pressed.delete(k);if(clickR(...NOCHMAL.KN())||clickR(...NOCHMAL.KL()))mouse.click=false}   // sonst griffe hier NOCHMAL (arena_nochmal.js)
   s0()}}
 // ---------------------------------------------------------- ONLINE
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'){const S=srv();if(S&&S.sieg)o.fin=[S.fei?1:0,S.sieg.zeit|0,S.sieg.za|0]}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const S=srv();if(!S||!d.fin)return;S.sieg=S.sieg||{};S.sieg.zeit=d.fin[1];S.sieg.za=d.fin[2]|0;S.fei=d.fin[0]}}
 // ---------------------------------------------------------- SIEGESFEIER
 const uhr=s=>{s=Math.max(0,s|0);const h=s/3600|0,m=(s/60|0)%60,z=v=>String(v).padStart(2,'0');return h?h+':'+z(m)+':'+z(s%60):m+':'+z(s%60)};
 // Der Beste sitzt auf dem Thron (die Sitzflaeche verdeckt die Beine, wie im Spiel DER THRON), die anderen stehen auf den Stufen davor, tiefer als er. Masse der Buehne: THRONZ und THRONY in buehne3d.js
 const TZ=-205,TY=24,SITZ=[0,TY+21,TZ+7],NEBEN=[[-50,13,TZ+90],[62,13,TZ+92],[8,2,TZ+122]],KOPF=TY+88,HOCH={16:17},KROH={15:20,16:null};   // HOCH: Eskaron bringt seinen eigenen Thron mit und steht darum auf der Sitzflaeche. KROH: so viel hoeher sitzt die Krone (Tova reitet), null = traegt schon eine
 function buehne(V,G,L,o){const t=tick-G.t,k=ease(clamp(t/90,0,1)),hel=L.slice(0,4).map((p,i)=>{let[x,y,z]=i?NEBEN[i-1]:SITZ;if(!i)y+=HOCH[p.ci]||0;return{id:'f'+p.slot,ci:p.ci,evo:p.evo&&p.evo.some(v=>v>=0)?p.evo:null,x,y,z,a:i?B3D.blick(p.ci)-(x<0?.35:-.35):Math.PI/2,ring:null,art:i?'sieg':undefined}});
  const w=clamp(V.world|0,0,3),kam={d:o.d+(1-k)*150,hh:o.hh,pitch:.05,yaw:o.yaw||0,sx:o.sx,sy:o.sy,x:0,z:TZ+10};
  return B3D.vor(w)&&B3D.zeige({sieg:true,welt:w,helden:hel,kam,schnell:t<2,spot:{x:SITZ[0],z:SITZ[2],h:KOPF,k:k*.55}})}
 // Goldstaub, der langsam faellt: nur Bild, haengt allein an der Zeit
 function staub(t){ctx.save();ctx.globalAlpha*=ease(clamp(t/40,0,1));for(let i=0;i<34;i++){const x=-OX+((i*97.3+Math.sin(tick*.012+i*1.7)*14)%CW+CW)%CW,y=((i*61.7+tick*(.32+i%5*.09))%(H+20))-10,b=.4+.6*Math.abs(Math.sin(tick*.05+i));ctx.fillStyle=i%4?`rgba(255,214,92,${.75*b})`:`rgba(255,246,206,${.9*b})`;ctx.fillRect(x,y,i%3?1.3:2.1,i%3?2.2:1.3)}ctx.restore()}
 // Titel: SIEG! waechst herein, darunter Welle, Karte, Stufe und die Zeit
 function titel(V,G,x,y,g,t,kurz){const S=V.srv,a=ease(clamp(t/14,0,1)),k=1+(1-a)*1.6;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y+g*.6);ctx.scale(k,k);ST.gross('SIEG!',0,-g*.6,g,GOLD);ctx.restore();
  ctx.save();ctx.globalAlpha*=ease(clamp((t-16)/12,0,1));ANZ.zeile('WELLE '+G.n+' GESCHAFFT - '+WORLDS[S.w].n+' '+DIFF[S.df].n,x,y+g+8,230,'#fff2c0');
  const z=(S.ein?'ZEIT AB DEM EINSTIEG ':'ZEIT ')+uhr(G.zeit)+(kurz&&G.neu?' - NEUER REKORD!':''),b=z.length*7+20,Y=y+g+20;HUDK.platte(x-b/2,Y,b,15,{f:'#3a2a08',r:7,rand:GOLD});txt(z,x,Y+4,7,'#ffe9a0','center',null);
  if(!kurz)ANZ.zeile(G.neu?'NEUER REKORD!':'REKORD: WELLE '+Math.max(G.alt,G.n-(S.ein|0)),x,Y+19,200,G.neu?GOLD:'#a8c4d0');ctx.restore()}
 function knoepfe(V){const k=ease(clamp((V.pt-40)/12,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha*=k;
  if(gast())ANZ.zeile('DER HOST ENTSCHEIDET, OB ES WEITERGEHT',W/2,260,240,tick%60<40?GOLD:'#c8a850','center',6);
  else{const[x,y,w,h]=NOCHMAL.KN(),L=NOCHMAL.KL();ST.knopf(x,y,w,h,'WEITER OHNE ENDE',{art:'gold',g:6});ST.knopf(...L,'AUFHOEREN',{g:8})}ctx.restore()}
 function krone(t,p){const s=p.slot,h=KROH[p.ci];if(t<26||!B3D.an||h===null)return;const q=B3D.punkt(SITZ[0],SITZ[1]+B3D.hoch('f'+s)*.98+(h||0),SITZ[2]);ctx.save();ctx.globalAlpha*=B3D.da;drawCrown(q.x,q.y-5+Math.sin(tick*.08)*1.2,1.25);ctx.restore()}
 function karte(V,p,x,y,w,i,me,t){const e=ease(clamp((t-18-i*6)/12,0,1)),g=V.srv.geld?V.srv.geld[p.slot]|0:0;ctx.save();ctx.globalAlpha*=e;ctx.translate(0,(1-e)*14);HUDK.platte(x,y,w,36,{f:p===me?'#3a2c0c':'#10283a',r:6,rand:i?p===me?GOLD:null:GOLD});
  ANZ.zeile(arName(p),x+w/2,y+4,w-10,p===me?'#ffe48a':'#9fe8ff');[[p.kills,'KILLS'],[p.dmg,'SCHADEN'],[g,'GELD']].forEach(([v,l],j)=>{const cx=x+w*(.18+j*.32);txt(fmt(Math.round(v||0)),cx,y+16,7,'#ffffff','center',null);txt(l,cx,y+26,4,'#8aa4b0','center',null)});ctx.restore()}
 function malen(V){const G=stand(),t=tick-G.t,L=SERG.helden(V),me=V.P[mySlot()],n=Math.min(4,L.length);if(!n)return;
  const zwei=va==='2',lx=Math.min(W/2-122+OX*.15-46,-OX+(CW*.5-OX*.1)/2+10),ok=buehne(V,G,L,zwei?{d:420,hh:84,sx:W/2,sy:112}:{d:410,hh:80,yaw:.06,sx:lx,sy:122});
  if(!ok){ctx.fillStyle='rgba(2,8,16,.78)';ctx.fillRect(-OX,0,CW,H)}
  if(zwei){ST.schleier('u',130,.85);ST.schleier('o',90,.7);staub(t);if(ok)krone(t,L[0]);titel(V,G,W/2,6,22,t,1);const g=6,w=Math.min(118,(CW-60-(n-1)*g)/n),x0=W/2-(n*w+(n-1)*g)/2;L.slice(0,4).forEach((p,i)=>karte(V,p,x0+i*(w+g),168,w,i,me,t))}
  else{ST.schleier('r',CW*.6,.86);ST.schleier('u',70,.75);staub(t);if(ok){krone(t,L[0])}const R=W/2+60;titel(V,G,R,21,26,t);L.slice(0,4).forEach((p,i)=>SERG.zeile(V,p,R-110,102+i*20,220,i,me,G.t+6))}
  if(typeof KRONE!=='undefined'&&KRONE.feier)KRONE.feier(V,G,t);
  POKALE.ende(W/2-118+OX*.15,211,350,true);knoepfe(V)}
 // Steht die Buehne, wird der Kampf dahinter nicht mehr gemalt (sonst scheinen Namen und Lebensbalken durch), wie in schluss.js
 {const a0=drawArena;drawArena=function(){if(!feiert()||!B3D.vor(clamp(Wv.world|0,0,3)))return a0();ctx.save();try{arOver()}finally{ctx.restore()}drawExit()}}
 {const a0=arOver;arOver=function(){return feiert()?malen(Wv):a0()}}
 return{W:W0,halt,feiert,feiere,weiter,bezahlt,stand,uhr,GOLD,setze:v=>{if(VA.includes(v))va=v;return va},hat:V=>!!(V&&V.srv&&V.srv.sieg)}})();
