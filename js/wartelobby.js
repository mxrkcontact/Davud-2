// Fallen Thrones - WARTELOBBY: nach der Heldenwahl im 3 gegen 3 und im Showdown. Oben stehen alle gewaehlten Helden, unten waehlt man Modus und Karte, dann START
// =====================================================================================
// an() = dieser Platz hat seinen Helden gewaehlt. Solo und Host stellen ein, Gaeste sehen alles live. Wellen und Duell gehen weiter den alten Weg (warten.js, menue.js)
// sel.bc = Held je Bot-Platz, schon vor dem Start ausgewuerfelt und gezeigt. arCfg (lobby.js) nimmt genau diese
const WARTE=(()=>{
 const an=()=>scene==='select'&&!!sel&&sel.gm==='arena'&&!sel.wsel&&stageMode(),ffa=()=>AMODES[sel.am].k==='ffa',zahl=()=>arZahl(AMODES[sel.am].k),E=()=>Math.min(OX,48);
 const wIx=()=>sel.rnd?4:clamp(sel.world|0,0,3),gross3=()=>sel.v3||ffa(),name=i=>i===4?'ZUFALL':gross3()?K3D.MAPS[K3D.karte(i,ffa())].n:WORLDS[i].n,satz=i=>i===4?'Jedes Mal eine andere Karte':gross3()?K3D.MAPS[K3D.karte(i,ffa())].d:WORLDS[i].sub;
 // ---------------------------------------------------------- BESETZUNG: wer auf welchem Platz steht, Menschen zuerst, Bots fuellen auf
 function besetzung(){const n=zahl(),hum=PLAETZE.map(s=>!!sel.present[s]),c=[],tm=[],cnt=[0,0],F=ffa(),B=sel.bc=sel.bc||[],N=NCH();
  for(const s of PLAETZE)if(hum[s]){c[s]=sel.c[s];tm[s]=F?s:cnt[sel.tm[s]]>2?1-sel.tm[s]:sel.tm[s];if(!F)cnt[tm[s]]++}
  const used=new Set(c.filter(v=>v!=null));
  for(let s=0;s<n;s++){if(hum[s])continue;if(used.size>=N)used.clear();if(NET.role!=='guest'&&(B[s]==null||used.has(B[s]))){const L=CHARS.map((_,i)=>i).filter(i=>!used.has(i)&&!B.some((b,j)=>j>s&&j<6&&!hum[j]&&b===i)),M=L.length?L:CHARS.map((_,i)=>i).filter(i=>!used.has(i));B[s]=M[Math.random()*M.length|0]}
   c[s]=B[s]??s%N;used.add(c[s]);if(F)tm[s]=s;else{const t=cnt[0]<=cnt[1]?0:1;tm[s]=t;cnt[t]++}}
  return{c,tm,hum}}
 // Sechs Plaetze von links nach rechts: im Teamkampf links blau, rechts rot
 function reihenfolge(b){const L=PLAETZE.slice(0,6);if(ffa())return L;const t=s=>b.hum[s]?sel.tm[s]:b.tm[s];return L.sort((x,y)=>t(x)-t(y)||x-y)}
 // ---------------------------------------------------------- MASSE
 const GY=133,SY=137,SH=33,platz=i=>{const e=E(),F=ffa(),l=F?0:16,w=(468+2*e-l-20)/6;return[6-e+i*(w+4)+(i>2?l:0),SY,w,SH]};
 const KY=175,KH=68,MOD=()=>[6-E(),KY,118,KH],KAR=()=>[128-E(),KY,256+2*E(),KH],SCH=i=>[388+E(),KY+i*23,86,21.5];
 const feld=i=>{const[x,y,w]=KAR(),b=(w-12)/5;return[x+6+i*b,y+20,b-3,44]},START=()=>[378+E(),247,96,21],ZUR=()=>[6-E(),250,112,18],SPIEL=()=>[122-E(),250,112,18],TEIL=()=>[408+E(),2,66,15];
 const kann=()=>arCan(),netz=()=>sel.ctrl==='online',bereit=()=>canStart();
 // ---------------------------------------------------------- EINGABE
 function dreh(i){if(i===wIx())return;sel.rnd=i===4;if(i<4)sel.world=i;sfx('tick');broadcastLobby()}
 function ansicht(){if(!sel.v3&&!K3D.webgl())return say('3D geht auf diesem Geraet nicht');sel.v3=!sel.v3;store.set('davud_ar3d',sel.v3?'1':'0');sfx('tick');broadcastLobby()}
 function schritt(){stepDJ();if(toast&&toast.l>0)toast.l--;if(sel.mine>0)sel.mine--;sel.st=0;sel.pv.forEach(stepPrev);const me=mySlot(),can=kann(),host=NET.role==='host',neu=tick-(sel.lt[me]||0)<14&&tick>=(sel.lt[me]||0);
  if(sel.v3&&!sel.pre3&&A3D.preload){sel.pre3=1;A3D.preload()}
  if(neu)return;   // der Fingertipp auf BEREIT darf nicht gleich START druecken
  if(clickR(...ZUR())||anyP(['Escape'])){sfx('tick');return lockCur(me,false)}
  if(netz()&&clickR(...TEIL()))return shareRoom();
  const b=besetzung(),R=reihenfolge(b);
  if(!ffa()){const i=R.indexOf(me);if(clickR(...platz(i))||anyP(['KeyT'])){sel.tm[me]^=1;sfx('tick');syncPick(me);return}}
  if(netz())for(let i=0;i<6;i++)if(R[i]&&!sel.present[R[i]]&&clickR(...platz(i)))return shareRoom();
  if(sel.v3&&(clickR(...SCH(2))||anyP(['KeyG']))){if(K3D.grafikWeiter)K3D.grafikWeiter();else K3D.setQuality(K3D.quality()?0:1);sfx('tick');return}
  if(!can)return;
  if(clickR(...MOD())||anyP(['KeyQ']))return SPIELART.auf();
  if(host&&clickR(...SPIEL())){if(Object.keys(NET.conns).length>2){sfx('block');say('Mehr als 3 Spieler: nur 3 GEGEN 3')}else spielWeiter();return}
  if(clickR(...SCH(0))||anyP(['KeyE'])){sel.diff=(sel.diff+1)%3;sfx('tick');return broadcastLobby()}
  if(ar3Rows()&&(clickR(...SCH(1))||anyP(['KeyV'])))return ansicht();
  for(let i=0;i<5;i++)if(clickR(...feld(i)))return dreh(i);
  if(anyP(['KeyD','ArrowRight','KeyK']))return dreh((wIx()+1)%5);if(anyP(['KeyA','ArrowLeft']))return dreh((wIx()+4)%5);
  if(clickR(...START())||anyP(['Enter','Space','KeyF'])){if(bereit())doStart();else{sfx('block');say(zuVoll()>=0?'Team '+TNM[zuVoll()]+' hat mehr als 3 Spieler':'Alle muessen BEREIT sein')}}}
 // ---------------------------------------------------------- BILD
 // Kartenbild: je Bild entsteht hoechstens ein neuer Plan
 let gebaut=-1;const da=new Set();function plan(i,x,y,w,h){ctx.save();ST.rund(x,y,w,h,3);ctx.clip();ctx.fillStyle='#0a1722';ctx.fillRect(x,y,w,h);
  if(i===4){const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#2c4a6a');g.addColorStop(1,'#5a3060');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);txt('?',x+w/2,y+h/2-12,24,'#ffe9a0','center')}
  else if(gross3()){const k=K3D.karte(i,ffa()),s=k+'|'+i;if(da.has(s)||gebaut!==tick){if(!da.has(s)){da.add(s);gebaut=tick}const G=A3D.plan(k,i),f=Math.max(w/G.width,h/G.height);ctx.drawImage(G,x+(w-G.width*f)/2,y+(h-G.height*f)/2,G.width*f,G.height*f)}}
  else ctx.drawImage(ARNS[i],150,40,360,196,x+(w-h*1.84)/2,y,h*1.84,h);ctx.restore()}
 const helden=reihe=>{const b=besetzung(),R=reihenfolge(b);return reihe(R.map((s,i)=>{const[x,,w]=platz(i),m=b.hum[s],lo=!m||sel.lock[s];return{id:'p'+s,ci:b.c[s],x:x+w/2,al:m?lo?1:.5:.72,lo:m&&lo?sel.lt[s]||0:null,c:ffa()?(s===mySlot()?'#4fa8ff':'#ff6a6a'):TCOL[m?sel.tm[s]:b.tm[s]]}}),1.6,GY,30)};
 function schild(s,i,b){const[x,y,w,h]=platz(i),cx=x+w/2,m=b.hum[s],ich=s===mySlot(),lo=sel.lock[s],F=ffa(),t=m?sel.tm[s]:b.tm[s],c=F?(ich?'#4fa8ff':'#8a5a5a'):TCOL[t],ci=b.c[s];
  if(!SEL3.da){ctx.save();ctx.beginPath();ctx.rect(x,30,w,GY-26);ctx.clip();ell(ctx,cx,GY+1,20,5,'rgba(0,0,0,.4)');if(m&&lo)drawWaitChar(ci,cx-4,GY,tick-(sel.lt[s]||0),passK(ci,66,1.15));else figur(ci,cx,GY,1,66,{alpha:m?.45:.7});ctx.restore()}
  ST.tafel(x,y,w,h,{c,bg:ich?'rgba(14,44,66,.92)':'rgba(5,13,23,.84)',lw:ich?2:1.1});if(s===0&&netz())ST.marke('HOST',cx,y-11,{al:'center',g:6,c:GOLDF});
  ANZ.zeile(CHARS[ci].short,cx,y+4,w-6,m?'#ffffff':'#b4c6d0');ANZ.zeile(m?ich?lo?'DU':'DU WAEHLST':'SPIELER '+(s+1):netz()?'BOT - TEILEN':'BOT',cx,y+14,w-6,m?ich?'#fff2c0':'#9fe8ff':'#7f97a4');
  if(m&&!lo)ANZ.zeile('WAEHLT NOCH',cx,y+24,w-6,tick%40<28?'#ffd060':'#a88a40');else if(!F&&ich)ANZ.zeile('TEAM <>'+(TOUCH.on?'':' [T]'),cx,y+24,w-6,c);else if(m)ANZ.zeile('BEREIT',cx,y+24,w-6,'#7dff9a')}
 function schalter(i,l,code,v,c,aktiv){const[x,y,w,h]=SCH(i);ST.form(x,y,w,h,{art:aktiv?'norm':'aus',r:4});txt(l+(aktiv&&!TOUCH.on?' ['+code+']':''),x+w/2,y+2.5,6,'#a3c0cc','center',null);ANZ.zeile(v,x+w/2,y+10,w-6,c)}
 function stand(){const L=PLAETZE.filter(s=>sel.present[s]),off=L.filter(s=>!sel.lock[s]),v=zuVoll(),n=L.length,F=ffa(),bots=zahl()-n;
  if(v>=0)return['TEAM '+TNM[v]+' HAT MEHR ALS 3 SPIELER',0];if(off.length)return['WARTE AUF '+off.map(s=>s?'SPIELER '+(s+1):'DEN HOST').join(', '),0];
  if(!kann())return['ALLE BEREIT: DER HOST WAEHLT UND STARTET',1];return[F?'20 KAEMPFER: '+(n>1?n+' SPIELER UND ':'DU UND ')+bots+' BOTS':bots?'WAEHLE MODUS UND KARTE, DANN START':'ALLE BEREIT: TIPPE START',1]}
 function bild(){const me=mySlot(),can=kann(),M=AMODES[sel.am],F=ffa(),b=besetzung(),R=reihenfolge(b),ix=wIx();SEL3.mal(me);ST.schleier('u',120,.75);
  txt('WARTELOBBY',6-E(),4,8,'#f0d080');if(netz()){txt('CODE: '+NET.code,TEIL()[0]-8,5,8,'#fff2c0','right');btn(...TEIL(),'TEILEN',false)}
  const[t,ok]=stand(),tb=Math.min(270,t.length*8+20);ST.tafel(W/2-tb/2,netz()?20:3,tb,14,{c:ok?'#4fc878':'#b08a3a',bg:ok?'rgba(14,50,30,.86)':'rgba(54,38,12,.86)'});ANZ.zeile(t,W/2,netz()?23:6,tb-10,ok?'#a8ffc0':'#ffe9a0');
  R.forEach((s,i)=>schild(s,i,b));if(!F)ST.gross('VS',W/2,SY+9,16,GOLDF);else ST.marke('+ '+(zahl()-6)+' WEITERE BOTS',W+E()-6,SY-16,{al:'right',g:6,c:'#ffb0a0'});
  // Modus
  {const[x,y,w,h]=MOD(),c=SPIELART.FA[M.k]||GOLDF;ST.form(x,y,w,h,{art:can?'norm':'aus',r:5});ST.rund(x+1,y+1,w-2,h-3,5);ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.stroke();txt('MODUS'+(can&&!TOUCH.on?' [Q]':''),x+w/2,y+5,6,'#a3c0cc','center',null);SPIELART.bild(M.k,x+w/2,y+23,9.5);ANZ.zeile(M.n,x+w/2,y+37,w-8,'#ffe9a0');
   if(can)ANZ.zeile('TIPPEN ZUM WECHSELN',x+w/2,y+53,w-10,'#9fd0e4');else ANZ.zeile('WAEHLT DER HOST',x+w/2,y+53,w-10,'#8aa4b0')}
  // Karte
  {const[x,y,w,h]=KAR();ST.tafel(x,y,w,h-1,{c:'#3f7088',bg:'rgba(6,18,28,.9)'});txt('KARTE',x+7,y+5,6,'#a3c0cc','left',null);ANZ.zeile(name(ix),x+w/2+14,y+4,w-76,'#f0d080');
   for(let i=0;i<5;i++){const[a,c,d,e]=feld(i),jetzt=i===ix;plan(i,a,c,d,e);if(!jetzt){ctx.fillStyle='rgba(2,8,16,.4)';ST.rund(a,c,d,e,3);ctx.fill()}ctx.strokeStyle=jetzt?'#ffe070':can?'#3f7088':'#26424f';ctx.lineWidth=jetzt?2:1;ST.rund(a,c,d,e,3);ctx.stroke();if(jetzt)ST.rahmen(a,c,d,e,3)}}
  schalter(0,'BOTS','E',DIFF[sel.diff].n,DIFF[sel.diff].c,can);if(ar3Rows()){schalter(1,'ANSICHT','V',sel.v3?'3D':'2D',sel.v3?'#7dff9a':'#ffffff',can);if(sel.v3)schalter(2,'GRAFIK','G',K3D.grafikName?K3D.grafikName():K3D.quality()?'HOCH':'NIEDRIG','#9fe8ff',true)}
  btn(...ZUR(),'HELD WECHSELN',false);if(NET.role==='host')btn(...SPIEL(),'SPIEL: 3 GEGEN 3',false);else if(!netz())ANZ.zeile(satz(ix),(ZUR()[0]+112+START()[0])/2,255,START()[0]-ZUR()[0]-124,'#a8c4d0');
  if(can)ST.knopf(...START(),'START',{art:bereit()?'gold':'aus',g:8,hi:bereit()&&!TOUCH.on});else txt(tick%60<40?'WARTE AUF DEN HOST':'',START()[0]+96,255,8,GOLDF,'right');
  meldung(150)}
 const s0=stepSelect;stepSelect=function(){return an()?schritt():s0()};
 const d0=drawSelect;drawSelect=function(){return an()?bild():d0()};
 // Nach jeder Runde wuerfeln neue Bots
 const o0=openLobby;openLobby=function(c,k){o0(c,k);if(sel&&NET.role!=='guest')sel.bc=null};
 return{an,besetzung,helden,platz,wo:s=>platz(reihenfolge(besetzung()).indexOf(s)),START,MOD,KAR:feld,ZUR,SPIEL}})();
