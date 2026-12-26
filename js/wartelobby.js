// Fallen Thrones - WARTELOBBY: nach der Heldenwahl im 3 gegen 3 und im Showdown. Oben stehen alle gewaehlten Helden, unten waehlt man Modus und Karte, dann START
// =====================================================================================
// an() = dieser Platz hat seinen Helden gewaehlt. Solo und Host stellen ein, Gaeste sehen alles live. Wellen und Duell gehen weiter den alten Weg (warten.js, menue.js)
// sel.bc = Held je Bot-Platz, schon vor dem Start ausgewuerfelt und gezeigt. arCfg (lobby.js) nimmt genau diese
const WARTE=(()=>{
 const an=()=>scene==='select'&&!!sel&&sel.gm==='arena'&&!sel.wsel&&!sel.zum&&stageMode(),srv=()=>!!sel&&!!sel.srv,ffa=()=>!srv()&&AMODES[sel.am].k==='ffa',zahl=()=>srv()?4:arZahl(AMODES[sel.am].k),E=()=>Math.min(OX,48);   // srv: SURVIVAL (survival.js), hoechstens 4 Spieler, ein Team, dazu Mitspieler vom Computer (survival_bots.js)
 const wIx=()=>sel.rnd?4:clamp(sel.world|0,0,3),gross3=()=>sel.v3||ffa(),name=i=>i===4?'ZUFALL':gross3()?K3D.MAPS[K3D.karte(i,ffa())].n:WORLDS[i].n,satz=i=>i===4?'Jedes Mal eine andere Karte':gross3()?K3D.MAPS[K3D.karte(i,ffa())].d:WORLDS[i].sub;
 // ---------------------------------------------------------- BESETZUNG: wer auf welchem Platz steht, Menschen zuerst, Bots fuellen auf
 function besetzung(){if(srv()){const hum=PLAETZE.map(s=>!!sel.present[s]),c=PLAETZE.map(s=>hum[s]?sel.c[s]:HWAHL.liste()[s%NCH()]),bt=SBOT.plaetze(hum,c);return{c,tm:c.map(()=>0),hum,bt}}const n=zahl(),hum=PLAETZE.map(s=>!!sel.present[s]),c=[],tm=[],cnt=[0,0],F=ffa(),D=duoAn(),cd=[0,0,0],dt=w=>{const t=w>=0&&cd[w]<2?w:cd.findIndex(v=>v<2);cd[t]++;return t},B=sel.bc=sel.bc||[],N=NCH();
  for(const s of PLAETZE)if(hum[s]){c[s]=sel.c[s];tm[s]=D?dt(sel.du[s]):F?s:cnt[sel.tm[s]]>2?1-sel.tm[s]:sel.tm[s];if(!F)cnt[tm[s]]++}
  const used=new Set(c.filter(v=>v!=null));
  for(let s=0;s<n;s++){if(hum[s])continue;if(used.size>=N)used.clear();if(NET.role!=='guest'&&(B[s]==null||used.has(B[s]))){const L=HWAHL.alle().filter(i=>!used.has(i)&&!B.some((b,j)=>j>s&&j<6&&!hum[j]&&b===i)),M=L.length?L:HWAHL.alle().filter(i=>!used.has(i));B[s]=M[Math.random()*M.length|0]}
   c[s]=B[s]??HWAHL.liste()[s%N];used.add(c[s]);if(D)tm[s]=s<6?dt(-1):s>>1;else if(F)tm[s]=s;else{const t=cnt[0]<=cnt[1]?0:1;tm[s]=t;cnt[t]++}}
  return{c,tm,hum}}
 // Sechs Plaetze von links nach rechts: im Teamkampf links blau, rechts rot. SHOWDOWN ZU ZWEIT: drei Paare
 function reihenfolge(b){if(srv()){const M=PLAETZE.filter(s=>b.hum[s]),F=PLAETZE.filter(s=>!b.hum[s]);return M.concat(F.filter(s=>b.bt[s]),F.filter(s=>!b.bt[s])).slice(0,Math.max(4,M.length))}const L=PLAETZE.slice(0,6),D=duoAn();if(ffa()&&!D)return L;const t=s=>b.hum[s]?D?sel.du[s]:sel.tm[s]:b.tm[s];return L.sort((x,y)=>t(x)-t(y)||x-y)}
 // ---------------------------------------------------------- MASSE
 const GY=133,SY=137,SH=33,platz=i=>{const e=E();if(srv()){if(typeof SDLOB!=='undefined'&&SDLOB.an()&&SDLOB.je()>2){const w=(468+2*e-44)/6;return[6-e+i*(w+4)+(i>2?24:0),SY,w,SH]}const w=(468+2*e-20-36)/4;return[6-e+i*(w+12),SY,w,SH]}const D=duoAn(),l=D?24:ffa()?0:16,w=(468+2*e-l-20)/6;return[6-e+i*(w+4)+(D?(i>>1)*12:i>2?l:0),SY,w,SH]};
 const KY=175,KH=68,MOD=()=>[6-E(),KY,118,ffa()?KH-25:KH],DUO=i=>[6-E()+i*60,KY+KH-23,58,23],KAR=()=>[128-E(),KY,256+2*E(),KH],SCH=i=>{const s=sel.v3&&ar3Rows()?17:23;return[388+E(),KY+i*s,86,s-1.5]};   // mit 3D vier Schalter: KAMERA kommt dazu (kamera_nah.js)
 const feld=i=>{const[x,y,w]=KAR(),b=(w-12)/5;return[x+6+i*b,y+20,b-3,44]},START=()=>[378+E(),247,96,21],ZUR=()=>[6-E(),250,112,18],SPIEL=()=>[122-E(),250,112,18],LEX=()=>[(NET.role==='host'?238:182)-E(),250,110,18],TEIL=()=>[408+E(),2,66,15];
 const kann=()=>arCan(),netz=()=>sel.ctrl==='online',bereit=()=>canStart();
 // ---------------------------------------------------------- EINGABE
 function dreh(i){if(i===wIx())return;sel.rnd=i===4;if(i<4)sel.world=i;sfx('tick');broadcastLobby()}
 function ansicht(){if(!sel.v3&&!K3D.webgl())return say('3D geht auf diesem Geraet nicht');sel.v3=!sel.v3;store.set('davud_ar3d',sel.v3?'1':'0');sfx('tick');broadcastLobby()}
 function zuZweit(v){if(!!sel.duo===v)return;sel.duo=v;sfx('tick');broadcastLobby()}
 const meins=(s,b)=>{const me=mySlot(),t=q=>b.hum[q]?sel.du[q]:b.tm[q];return duoAn()&&s!==me&&t(s)===t(me)},voll=v=>duoAn()?'Team '+(v+1)+' hat mehr als 2 Spieler':'Team '+TNM[v]+' hat mehr als 3 Spieler';
 function schritt(){stepDJ();if(toast&&toast.l>0)toast.l--;if(sel.mine>0)sel.mine--;sel.st=0;sel.pv.forEach(stepPrev);const me=mySlot(),can=kann(),host=NET.role==='host',neu=tick-(sel.lt[me]||0)<14&&tick>=(sel.lt[me]||0);
  if(sel.v3&&!sel.pre3&&A3D.preload){sel.pre3=1;A3D.preload()}
  if(neu)return;   // der Fingertipp auf BEREIT darf nicht gleich START druecken
  if(srv()&&typeof SMENUE!=='undefined'&&(clickR(...LEX())||anyP(['KeyL']))&&SMENUE.auf('lex',{lex:1,w:sel.world|0,ci:sel.c[me]}))return;   // LEXIKON: nur nachschlagen, auch fuer Gaeste
  if(clickR(...ZUR())||anyP(['Escape'])){sfx('tick');if(!netz()){ZULETZT.merk();scene='menu';return}return lockCur(me,false)}   // allein zurueck aufs Startbild, alles bleibt eingestellt
  if(netz()&&clickR(...TEIL()))return shareRoom();
  const b=besetzung(),R=reihenfolge(b);
  if(!ffa()&&!srv()){const i=R.indexOf(me);if(clickR(...platz(i))||anyP(['KeyT'])){sel.tm[me]^=1;sfx('tick');syncPick(me);return}}
  if(duoAn()&&netz()){const i=R.indexOf(me);if(clickR(...platz(i))||anyP(['KeyT'])){sel.du[me]=(sel.du[me]+1)%3;sfx('tick');syncPick(me);return}}
  if(srv()&&SBOT.lobby(R,b,platz))return;   // freier Platz: Mitspieler dazu, auf ihn getippt: Held wechseln oder entfernen
  if(netz())for(let i=0;i<6;i++)if(R[i]&&!sel.present[R[i]]&&clickR(...platz(i)))return shareRoom();
  if(sel.v3&&(clickR(...SCH(2))||anyP(['KeyG']))){if(K3D.grafikWeiter)K3D.grafikWeiter();else K3D.setQuality(K3D.quality()?0:1);sfx('tick');return}
  if(sel.v3&&ar3Rows()&&NET.role!=='guest'&&(clickR(...SCH(3))||anyP(['KeyK']))){KAMN.weiter();sfx('tick');broadcastLobby();return}   // allein je Geraet, online waehlt der Host fuer alle
  if(!can)return;
  if(!srv()&&(clickR(...MOD())||anyP(['KeyQ'])))return SPIELART.auf();
  if(ffa()){if(anyP(['KeyZ','KeyY']))return zuZweit(!sel.duo);for(const i of[0,1])if(clickR(...DUO(i)))return zuZweit(!!i)}
  if(host&&clickR(...SPIEL())){if(Object.keys(NET.conns).length>3&&!srv()){sfx('block');say('Mehr als 4 Spieler: nur 3 GEGEN 3')}else spielWeiter();return}
  if(clickR(...SCH(0))||anyP(['KeyE'])){sel.diff=(sel.diff+1)%3;sfx('tick');return broadcastLobby()}
  if(!srv()){if(ar3Rows()&&(clickR(...SCH(1))||anyP(['KeyV'])))return ansicht();
  for(let i=0;i<5;i++)if(clickR(...feld(i)))return dreh(i);
  if(anyP(['KeyD','ArrowRight','KeyK']))return dreh((wIx()+1)%5);if(anyP(['KeyA','ArrowLeft']))return dreh((wIx()+4)%5)}
  else if(clickR(...KAR())||anyP(['KeyD','ArrowRight']))return dreh(SRVK.weiter(sel.world));else if(anyP(['KeyA','ArrowLeft']))return dreh(SRVK.weiter(sel.world,-1));   // Survival: Tipp auf die Karte wechselt zur naechsten
  if(clickR(...START())||anyP(['Enter','Space','KeyF'])){if(bereit())doStart();else{sfx('block');say(srv()&&PLAETZE.filter(s=>sel.present[s]).length>(SDLOB.an()?SDLOB.je()*2:4)?'Zu viele Spieler fuer diese Spielart':zuVoll()>=0?voll(zuVoll()):'Alle muessen BEREIT sein')}}}
 // ---------------------------------------------------------- BILD
 // Kartenbild: Foto aus dem Spiel (KFOTO in warten.js)
 function bildK(i,x,y,w,h){ctx.save();ST.rund(x,y,w,h,3);ctx.clip();ctx.fillStyle='#0a1722';ctx.fillRect(x,y,w,h);
  if(i===4){const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#2c4a6a');g.addColorStop(1,'#5a3060');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);txt('?',x+w/2,y+h/2-12,24,'#ffe9a0','center')}
  else if(gross3())KFOTO.mal(K3D.karte(i,ffa()),x,y,w,h,1.5);
  else ctx.drawImage(ARNS[i],150,40,360,196,x+(w-h*1.84)/2,y,h*1.84,h);ctx.restore()}
 const helden=reihe=>{const b=besetzung(),R=reihenfolge(b);return reihe(R.map((s,i)=>{if(srv()&&!b.hum[s]&&!b.bt[s])return null;const[x,,w]=platz(i),m=b.hum[s],lo=!m||sel.lock[s];return{id:'p'+s,ci:b.c[s],x:x+w/2,al:m?lo?1:.5:.72,lo:m&&lo?sel.lt[s]||0:null,c:srv()?TCOL[0]:ffa()?(s===mySlot()?'#4fa8ff':meins(s,b)?'#5fe8d0':'#ff6a6a'):TCOL[m?sel.tm[s]:b.tm[s]]}}).filter(Boolean),1.6,GY,30)};
 function frei(i){const[x,y,w,h]=platz(i),cx=x+w/2,e=EIN(i);ctx.save();ctx.globalAlpha*=clamp(e*1.6,0,1)*.8;ST.tafel(x,y,w,h,{c:'#2d5266',bg:'rgba(6,16,26,.7)'});if(SBOT.kann()){SBOT.plus(x+16,y+h/2,19,'#8fd0e4');ANZ.zeile(netz()?'PLATZ FUER FREUND':'MITSPIELER',cx+12,y+8,w-36,'#cfe6ee');ANZ.zeile(netz()?'TIPPEN: COMPUTER':'TIPPEN',cx+12,y+19,w-36,'#7fa8b8')}else{ANZ.zeile('FREIER PLATZ',cx,y+6,w-6,'#8aa4b0');ANZ.zeile('TIPPEN: FREUND EINLADEN',cx,y+18,w-6,'#5f8090')};ctx.restore()}
 function schild(s,i,b){if(srv()&&!b.hum[s]&&!b.bt[s])return frei(i);const[x,y,w,h]=platz(i),cx=x+w/2,m=b.hum[s],ich=s===mySlot(),lo=sel.lock[s],F=ffa(),t=m?sel.tm[s]:b.tm[s],D=duoAn(),pa=meins(s,b),c=F?(ich?'#4fa8ff':pa?'#5fe8d0':'#8a5a5a'):TCOL[t],ci=b.c[s];
  if(!SEL3.da&&!dreiWartet()){ctx.save();ctx.beginPath();ctx.rect(x,30,w,GY-26);ctx.clip();ell(ctx,cx,GY+1,20,5,'rgba(0,0,0,.4)');if(m&&lo)drawWaitChar(ci,cx-4,GY,tick-(sel.lt[s]||0),passK(ci,66,1.15));else figur(ci,cx,GY,1,66,{alpha:m?.45:.7});ctx.restore()}
  const e=EIN(i),pu=m&&lo?clamp(1-(tick-(sel.lt[s]||-99))/14,0,1):0;ctx.save();ctx.globalAlpha*=clamp(e*1.6,0,1);ctx.translate(cx,y+h);const z=(.9+.1*e)*(1+.08*pu*pu);ctx.scale(z,z);ctx.translate(-cx,-y-h+(1-e)*22);
  ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();ctx.save();ST.rund(x,y,w,h,5);ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,ich?'rgba(20,52,74,.95)':'rgba(6,16,26,.9)');g.addColorStop(1,shade(c,ich?-.35:-.55));ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x,y,w,1.2);if(pu>0){ctx.globalAlpha*=pu*.6;ctx.fillStyle='#ffffff';ctx.fillRect(x,y,w,h)}ctx.restore();ST.rahmen(x,y,w,h,5,ich?'#ffe48a':c);if(s===0&&netz())ST.marke('HOST',cx,y-11,{al:'center',g:6,c:GOLDF});
  ANZ.zeile(CHARS[ci].short,cx,y+4,w-6,m?'#ffffff':'#b4c6d0');NAME.zeile(m?NAME.von(s):srv()?'MITSPIELER':netz()?'BOT - TEILEN':'BOT',cx,y+14,w-6,m?ich?'#fff2c0':'#9fe8ff':'#7f97a4');
  if(m&&!lo)ANZ.zeile('WAEHLT NOCH',cx,y+24,w-6,tick%40<28?'#ffd060':'#a88a40');else if(srv()&&ich)ANZ.zeile('DU',cx,y+24,w-6,'#ffe48a');else if((!F||D&&netz())&&ich)ANZ.zeile((D?'TEAM '+(sel.du[s]+1):'TEAM')+' <>'+(TOUCH.on?'':' [T]'),cx,y+24,w-6,c);else if(pa)ANZ.zeile('PARTNER',cx,y+24,w-6,c);else if(m)ANZ.zeile('BEREIT',cx,y+24,w-6,'#7dff9a');else if(srv()&&SBOT.kann()){ANZ.zeile('HELD WECHSELN',cx,y+24,w-10,'#9fd0e4');SBOT.malX([x,y,w,h])}ctx.restore()}
 function schalter(i,l,code,v,c,aktiv){const[x,y,w,h]=SCH(i),k=h<18;ST.form(x,y,w,h,{art:aktiv?'norm':'aus',r:4});txt(l+(aktiv&&!TOUCH.on?' ['+code+']':''),x+w/2,y+(k?2:2.5),k?5:6,'#a3c0cc','center',null);ANZ.zeile(v,x+w/2,y+(k?7.5:10),w-6,c,'center',k?6:8)}   // k: vier Schalter, kleinere Schrift
 function stand(){const L=PLAETZE.filter(s=>sel.present[s]),off=L.filter(s=>!sel.lock[s]),v=zuVoll(),n=L.length,F=ffa(),bots=zahl()-n;
  if(srv()){if(NET.raus)return[RAUS_T,0];if(n>4)return['HOECHSTENS 4 SPIELER IM SURVIVAL: SPIEL WECHSELN',0];if(off.length)return['WARTE AUF '+NAME.reihe(off),0];if(!kann())return['ALLE BEREIT: DER HOST STARTET',1];const mt=besetzung().bt.filter(Boolean).length,mw=mt+' MITSPIELER';if(netz())return[n+' VON 4 SPIELERN'+(mt?' UND '+mw+' VOM COMPUTER':n>3?' IN EINEM TEAM':'')+': TIPPE START',1];return[(n>1?n+' SPIELER'+(mt?' UND '+mw:' IN EINEM TEAM'):mt?'DU UND '+mw:'ALLEIN GEGEN DIE WELLEN')+': TIPPE START',1]}
  if(NET.raus)return[RAUS_T,0];if(v>=0)return[voll(v).toUpperCase(),0];if(off.length)return['WARTE AUF '+NAME.reihe(off),0];
  if(!kann())return['ALLE BEREIT: DER HOST WAEHLT UND STARTET',1];return[F?(duoAn()?'10 TEAMS ZU ZWEIT: ':'20 KAEMPFER: ')+(n>1?n+' SPIELER UND ':'DU UND ')+bots+' BOTS':bots?'WAEHLE MODUS UND KARTE, DANN START':'ALLE BEREIT: TIPPE START',1]}
 // Survival: links der Modus, in der Mitte die Karte der Welt mit Rekord, ein Tipp darauf wechselt sie
 function unten(){const[x,y,w,h]=MOD(),wd=clamp(sel.world|0,0,3),mp=SURV.karte(wd),r=SREK.wert(wd,sel.diff);ST.form(x,y,w,h,{art:'norm',r:5});ST.rund(x+1,y+1,w-2,h-3,5);ctx.strokeStyle='#ff8a6a';ctx.lineWidth=1.2;ctx.stroke();txt('MODUS',x+w/2,y+5,6,'#a3c0cc','center',null);SHUD.schaedel(x+w/2,y+24,1.6);ANZ.zeile('SURVIVAL',x+w/2,y+37,w-8,'#ffe9a0');ANZ.zeile('WELLE UM WELLE',x+w/2,y+53,w-10,'#9fd0e4');
  const[a,b,c,d]=KAR();ST.tafel(a,b,c,d-1,{c:'#3f7088',bg:'rgba(6,18,28,.9)'});txt(kann()?'KARTE <>':'KARTE',a+7,b+5,6,'#a3c0cc','left',null);ANZ.zeile(K3D.MAPS[mp]?K3D.MAPS[mp].n:WORLDS[wd].n,a+c/2+14,b+4,c-76,'#f0d080');
  const fx=a+6,fy=b+20,fw=c*.46,fh=44;ctx.save();ST.rund(fx,fy,fw,fh,3);ctx.clip();ctx.fillStyle='#0a1722';ctx.fillRect(fx,fy,fw,fh);KFOTO.mal(mp,fx,fy,fw,fh,1.5);ctx.restore();ST.rahmen(fx,fy,fw,fh,3);
  const tx=fx+fw+8,tw=a+c-tx-6;ANZ.zeile('BOSS ALLE 5 WELLEN',tx+tw/2,fy+4,tw,'#ff9a8a');ANZ.zeile(r?'REKORD: WELLE '+r:'NOCH KEIN REKORD',tx+tw/2,fy+18,tw,r?'#ffd040':'#8aa4b0');ANZ.zeile(DIFF[sel.diff].n,tx+tw/2,fy+32,tw,DIFF[sel.diff].c)}
 // Weich herein: beim Oeffnen gleiten die Schilder versetzt hoch und federn nach, das untere Feld blendet auf. Nach Zeit (mTF), damit es bei 120 Hz nicht ruckelt
 let T0=-99,zuletzt=-99;const C1=1.70158,C3=C1+1,zurueck=x=>1+C3*Math.pow(x-1,3)+C1*Math.pow(x-1,2),EIN=i=>zurueck(clamp((mTF()-T0-i*3)/14,0,1));
 function bild(){if(tick-zuletzt>20)T0=mTF();zuletzt=tick;const me=mySlot(),can=kann(),M=AMODES[sel.am],F=ffa(),b=besetzung(),R=reihenfolge(b),ix=wIx();SEL3.mal(me);ST.schleier('u',120,.75);
  txt(netz()?srv()?'WARTELOBBY - SURVIVAL':'WARTELOBBY':srv()?'SURVIVAL':'3 GEGEN 3',6-E(),4,8,'#f0d080');if(netz()){txt('CODE: '+NET.code,TEIL()[0]-8,5,8,'#fff2c0','right');btn(...TEIL(),'TEILEN',false)}
  const[t,ok]=stand(),tb=Math.min(270,t.length*8+20);ST.tafel(W/2-tb/2,netz()?20:3,tb,14,{c:ok?'#4fc878':'#b08a3a',bg:ok?'rgba(14,50,30,.86)':'rgba(54,38,12,.86)'});ANZ.zeile(t,W/2,netz()?23:6,tb-10,ok?'#a8ffc0':'#ffe9a0');
  R.forEach((s,i)=>schild(s,i,b));if(srv()){}else if(!F){const k=EIN(4),z=1+(1-k)*1.5;ctx.save();ctx.globalAlpha*=clamp(k*2,0,1);ctx.translate(W/2,SY+17);ctx.scale(z,z);ST.gross('VS',0,-8,16,GOLDF);ctx.restore()}else ST.marke('+ '+(zahl()-6)+' WEITERE BOTS',W+E()-6,SY-16,{al:'right',g:6,c:'#ffb0a0'});
  const ab=ease(clamp((mTF()-T0-6)/12,0,1));ctx.save();ctx.globalAlpha*=ab;ctx.translate(0,(1-ab)*16);
  if(srv())unten();else{
  // Modus
  {const[x,y,w,h]=MOD(),c=SPIELART.FA[M.k]||GOLDF;ST.form(x,y,w,h,{art:can?'norm':'aus',r:5});ST.rund(x+1,y+1,w-2,h-3,5);ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.stroke();txt('MODUS'+(can&&!TOUCH.on?' [Q]':''),x+w/2,y+5,6,'#a3c0cc','center',null);SPIELART.bild(M.k,x+w/2,y+(F?21:23),F?7.5:9.5);ANZ.zeile(M.n,x+w/2,y+(F?32:37),w-8,'#ffe9a0');
   if(F)for(const i of[0,1]){const[a,b,d,e]=DUO(i),j=!!sel.duo===!!i;ST.form(a,b,d,e-1,{art:j?'gold':can?'norm':'aus',r:4});txt(i?'ZU ZWEIT':'ALLEIN',a+d/2,b+7.5,6,j?'#2a1400':can?'#d8ecf4':'#8aa4b0','center',null)}
   else if(can)ANZ.zeile('TIPPEN ZUM WECHSELN',x+w/2,y+53,w-10,'#9fd0e4');else ANZ.zeile('WAEHLT DER HOST',x+w/2,y+53,w-10,'#8aa4b0')}
  // Karte
  {const[x,y,w,h]=KAR();ST.tafel(x,y,w,h-1,{c:'#3f7088',bg:'rgba(6,18,28,.9)'});txt('KARTE',x+7,y+5,6,'#a3c0cc','left',null);ANZ.zeile(name(ix),x+w/2+14,y+4,w-76,'#f0d080');
   for(let i=0;i<5;i++){const[a,c,d,e]=feld(i),jetzt=i===ix;bildK(i,a,c,d,e);if(!jetzt){ctx.fillStyle='rgba(2,8,16,.4)';ST.rund(a,c,d,e,3);ctx.fill()}ctx.strokeStyle=jetzt?'#ffe070':can?'#3f7088':'#26424f';ctx.lineWidth=jetzt?2:1;ST.rund(a,c,d,e,3);ctx.stroke();if(jetzt)ST.rahmen(a,c,d,e,3)}}}
  schalter(0,srv()?'STUFE':'BOTS','E',DIFF[sel.diff].n,DIFF[sel.diff].c,can);if(ar3Rows()){schalter(1,'ANSICHT','V',srv()?'NUR 3D':sel.v3?'3D':'2D',sel.v3?'#7dff9a':'#ffffff',can&&!srv());if(sel.v3){schalter(2,'GRAFIK','G',K3D.grafikName?K3D.grafikName():K3D.quality()?'HOCH':'NIEDRIG','#9fe8ff',true);schalter(3,'KAMERA','K',KAMN.name(),'#ffd27a',NET.role!=='guest')}}
  btn(...ZUR(),netz()?'HELD WECHSELN':'ZURUECK',false);if(NET.role==='host')btn(...SPIEL(),srv()?'SPIEL: SURVIVAL':'SPIEL: 3 GEGEN 3',false);else if(!netz()&&!srv())ANZ.zeile(satz(ix),(ZUR()[0]+112+START()[0])/2,255,START()[0]-ZUR()[0]-124,'#a8c4d0');
  if(srv()&&typeof SMENUE!=='undefined')btn(...LEX(),'LEXIKON',false);
  if(can)ST.knopf(...START(),'START',{art:bereit()?'gold':'aus',g:8,hi:bereit()&&!TOUCH.on});else txt(tick%60<40?'WARTE AUF DEN HOST':'',START()[0]+96,255,8,GOLDF,'right');
  ctx.restore();meldung(150)}
 // SURVIVAL GEGENEINANDER (survival_duell_lobby.js): eigene Besetzung mit zwei Seiten. Das Feld MODUS unten links wechselt auch im normalen SURVIVAL
 {const D=()=>srv()&&typeof SDLOB!=='undefined'&&SDLOB.an(),b0=besetzung,r0=reihenfolge,c0=schild,u0=unten,t0=stand;besetzung=()=>D()?SDLOB.besetzung():b0();reihenfolge=b=>D()?SDLOB.reihenfolge(b):r0(b);schild=(s,i,b)=>D()?SDLOB.schild(s,i,b,platz(i)):c0(s,i,b);stand=()=>D()?SDLOB.stand():t0();unten=()=>{u0();if(typeof SDLOB!=='undefined'){SDLOB.feld();if(D())SDLOB.regeln()}}}
 const s0=stepSelect;stepSelect=function(){return an()?schritt():s0()};
 const d0=drawSelect;drawSelect=function(){return an()?bild():d0()};
 // Nach jeder Runde wuerfeln neue Bots
 const o0=openLobby;openLobby=function(c,k){o0(c,k);if(sel&&NET.role!=='guest')sel.bc=null};
 {const r0=reihenfolge,c0=schild;reihenfolge=b=>typeof ARMEEL!=='undefined'&&ARMEEL.an()?ARMEEL.reihe(b,r0(b)):r0(b);schild=(s,i,b)=>{if(s!=null)c0(s,i,b)}}   // WILDE ARMEE (arena_armee_lobby.js): bei 1 gegen 1 und 2 gegen 2 bleiben Plaetze leer (null)
 return{LEX,an,besetzung,helden,platz,wo:s=>platz(reihenfolge(besetzung()).indexOf(s)),START,MOD,KAR:feld,ZUR,SPIEL}})();
