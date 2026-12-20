// Fallen Thrones - 3 gegen 3: Auszeichnungen am Ende. Vier Karten: bester Spieler, meiste K.o., meiste Vorlagen und eine passend zur Spielart
// Zuerst die Karten (ZEIT_K Bilder oder bis zum Tippen), danach die Tabelle aus warten.js mit den Pokalen. Rechnet jedes Geraet selbst aus den Zahlen der Helden: kills, ast, deaths, dmg, pkt
// =====================================================================================
const EHRUNG=(()=>{
 const ZEIT_K=230,N=v=>fmt(Math.round(v)),sek=v=>Math.round(v/60)+' SEK';
 // Auszeichnung je Spielart: [Titel, Wert eines Helden, Anzeige, Gewicht fuer den besten Spieler]
 const ART={ffa:['MEISTE UPGRADES',p=>p.kw||0,v=>'LEVEL '+(v+1)],kri:['KRISTALLSAMMLER',p=>p.pkt||0,v=>v+(v===1?' KRISTALL':' KRISTALLE')],ctp:['PRINZESSIN GEHOLT',p=>p.pkt||0,v=>v+' MAL'],ball:['TORSCHUETZE',p=>p.pkt||0,v=>v+(v===1?' TOR':' TORE')],aus:['AM LAENGSTEN DABEI',p=>p.pkt||0,sek],
  zone:['HERR DER ZONE',p=>p.pkt||0,sek],tresor:['TRESORKNACKER',p=>p.pkt||0,v=>N(v)+' SCHADEN']},SCHADEN=['MEISTER SCHADEN',p=>p.dmg||0,v=>N(v)];
 const art=V=>{const A=ART[V.am]||SCHADEN;return[A[0],p=>Math.round(A[1](p)),A[2]]};   // gerundet wie im Schnappschuss, damit Host und Gaeste dasselbe zeigen
 // Beitrag: K.o. und Vorlagen, dazu der Anteil am Schaden und am Ziel der Spielart. Das Siegerteam hat einen kleinen Vorsprung
 function beitrag(V,p){const L=V.P.filter(Boolean),f=art(V)[1],su=g=>L.reduce((s,q)=>s+g(q),0)||1,sieg=V.win===p.team;return p.kills*2+(p.ast||0)-p.deaths*.5+12*Math.round(p.dmg||0)/su(q=>Math.round(q.dmg||0))+(V.am in ART?14*f(p)/su(f):0)+(sieg?3:0)}
 function liste(V){const L=V.P.filter(p=>p&&!p.gone),top=f=>L.slice().sort((a,b)=>f(b)-f(a)||beitrag(V,b)-beitrag(V,a))[0],A=art(V),b=V.am==='ffa'&&SHOWDOWN.sieger(V)||top(p=>beitrag(V,p)),k=top(p=>p.kills),v=top(p=>p.ast||0),m=top(A[1]);if(!b)return[];
  return[{t:V.am==='ffa'?'PLATZ 1':'BESTER SPIELER',p:b,w:b.kills+' K.O.  '+(V.am==='ffa'?'LEVEL '+((b.kw|0)+1):(b.ast||0)+' VORL.'),c:'#ffd040',da:true},{t:'MEISTE K.O.',p:k,w:k.kills+' K.O.',c:'#ff7060',da:k.kills>0},{t:'MEISTE VORLAGEN',p:v,w:(v.ast||0)+(v.ast===1?' VORLAGE':' VORLAGEN'),c:'#9fe8ff',da:(v.ast||0)>0},{t:A[0],p:m,w:A[2](A[1](m)),c:SPIELART.FA[V.am]||GOLDF,da:A[1](m)>=1}]}
 const offen=V=>V.pt<ZEIT_K&&!V.weiter;
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena&&V.phase==='over'&&V.pt>30&&offen(V)&&(mouse.click||anyP(['Enter','Space','KeyF']))){V.weiter=1;sfx('tick')}s0()};
 // Vier Karten am unteren Rand, darueber jubelt das Siegerteam in 3D (schluss.js). Der beste Spieler steht vorn und gross, die anderen drei kleiner daneben.
 // Jede Karte springt mit Nachfedern herein (zurueck), ueber die grosse laeuft ein Glanzstreif, beim Erscheinen spruehen Funken
 const C1=1.70158,C3=C1+1,zurueck=x=>1+C3*Math.pow(x-1,3)+C1*Math.pow(x-1,2);
 function karte(V,E,i,x,y,w,h,t){const gross=!i,k=clamp(t/12,0,1),z=.55+.45*zurueck(k),me=E.da&&E.p.slot===mySlot(),bx=gross?54:40,tx=x+bx+(w-bx-2)/2,b=w-bx-6;
  ctx.save();ctx.globalAlpha=clamp(k*2,0,1);ctx.translate(x+w/2,y+h);ctx.scale(z,z);ctx.translate(-x-w/2,-y-h);
  if(gross){const g=.5+.5*Math.sin(tick*.08);ctx.save();ctx.globalAlpha*=.35+.25*g;ctx.fillStyle=E.c;ST.rund(x-4,y-4,w+8,h+8,9);ctx.fill();ctx.restore()}   // weiches Leuchten hinter dem Besten
  ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();ctx.fillStyle=gross?'#3a2a08':'#0c1e2e';ST.rund(x,y,w,h,5);ctx.fill();
  ctx.save();ST.rund(x,y,w,h,5);ctx.clip();const hg=ctx.createLinearGradient(0,y,0,y+h);hg.addColorStop(0,'rgba(255,255,255,.10)');hg.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=hg;ctx.fillRect(x,y,w,h);
  ctx.fillStyle=E.c;ctx.fillRect(x,y,w,gross?16:14);
  if(gross){const q=((V.pt-6)%150)/40;if(q>0&&q<1){const X=x-30+q*(w+60);ctx.globalAlpha*=.28;poly(ctx,[{x:X,y},{x:X+14,y},{x:X-8,y:y+h},{x:X-22,y:y+h}],'#ffffff')}}ctx.restore();
  ANZ.zeile(E.t,x+w/2,y+(gross?4.5:3.5),w-8,'#101418');ST.rahmen(x,y,w,h,5,me?'#ffffff':gross?'#ffe48a':shade(E.c,-.2));
  if(E.da){const ci=E.p.ci,F=B3D.foto(ci,'kopf'),py=y+(gross?20:18),ph=h-(gross?24:22),pw=bx-6;ctx.save();ST.rund(x+4,py,pw,ph,4);ctx.clip();const gl=ctx.createLinearGradient(0,py,0,py+ph);gl.addColorStop(0,'rgba(255,230,160,.34)');gl.addColorStop(1,'rgba(20,40,60,.5)');ctx.fillStyle=gl;ctx.fillRect(x+4,py,pw,ph);
    if(F){const s=Math.max(pw,ph)+6;ctx.drawImage(F,x+4+pw/2-s/2,py-3,s,s)}else drawFighter(ctx,lookC(ci,E.p.evo),x+4+pw/2,py+4+46*CHARS[ci].scale,1,IDLE,gross?1.05:.9);ctx.restore();
    const ny=y+(gross?22:18);if(gross)ST.gross(CHARS[ci].short,tx,ny-1,10,'#fff6d8');else ANZ.zeile(CHARS[ci].short,tx,ny,b,'#ffffff');ANZ.zeile(E.p.bot?'BOT':NAME.von(E.p.slot),tx,ny+(gross?13:10),b,me?tick%30<20?'#ffe9a0':'#ffffff':arCol(E.p));const Q=E.w.split('  ');
    Q.forEach((l,j)=>ANZ.zeile(l,tx,y+h-(Q.length>1?23-j*10:16),b,gross?'#ffe48a':E.c))}
  else ANZ.zeile('NIEMAND',x+w/2,y+h/2,w-8,'#7a8a94');ctx.restore();
  if(t>0&&t<18){const u=t/18;ctx.save();for(let j=0;j<(gross?14:8);j++){const a=j/(gross?14:8)*6.283+i,r=(gross?26:18)+u*(gross?44:30);ctx.globalAlpha=(1-u)*.9;circ(ctx,x+w/2+Math.cos(a)*r,y+h/2+Math.sin(a)*r*.6,gross?2:1.4,j%2?'#ffffff':E.c)}ctx.restore()}}
 // Varianten (UI_WAHL.ehrung): a = Bester gross vorn, drei kleiner, neue Tabelle. b = wie V48 (vier gleiche Karten, alte Tabelle aus warten.js). c = vier gleiche Karten, der Beste angehoben und leuchtend, neue Tabelle
 const EW=()=>typeof UI_WAHL!=='undefined'?UI_WAHL.ehrung:'a';
 function karten(V){const v=EW();if(v==='b')return kartenB(V);if(v==='d')return kartenD(V);const L=V.ehr||(V.ehr=liste(V)),g=6,breit=468+2*Math.min(OX,48),w=v==='c'?Math.min(132,(breit-3*g)/4):Math.min(124,(breit-3*g)/4.4),W0=v==='c'?w:w*1.4,x0=W/2-(W0+3*w+3*g)/2,unten=240;V.ehS=V.ehS||0;
  L.forEach((E,i)=>{const t=V.pt-6-i*14;if(t<=0)return;if(V.ehS<=i){V.ehS=i+1;sfx(i?'coin':'lvl')}const h=v==='c'?(i?62:66):i?58:76,x=i?x0+W0+g+(i-1)*(w+g):x0;karte(V,E,i,x,unten-h-(v==='c'&&!i?8:0),i?w:W0,h,t)});
  const u=clamp(V.pt/ZEIT_K,0,1);txt(TOUCH.on?'TIPPEN: WEITER ZUR TABELLE':'LEERTASTE: WEITER ZUR TABELLE',W/2,249,8,'#c8dce6','center');ST.balken(W/2-80,261,160,3,1-u,GOLDF)}
 // ---------------------------------------------------------- ERGEBNISTABELLE (nach den Karten). Ersetzt den Tabellenteil von arOver (warten.js) im 3 gegen 3 und Showdown.
 // Hier und nicht in einer eigenen Datei: pokale.js haengt sich vorher ein (Pokale unter der Tabelle, wird hier selbst gerufen), arena_nochmal.js danach (Knoepfe NOCHMAL, MENUE)
 {const a0=arOver;arOver=function(){const V=Wv;if(!V||!V.arena||offen(V)||EW()==='b')return a0();tabelle(V);POKALE.ende(W/2-118+OX*.15,211,350,true)}}
 function tabelle(V){const me=V.P[mySlot()],ffa=V.am==='ffa',un=V.win===-2,drei=SCHLUSS.arena(V);if(V.tab0===undefined)V.tab0=V.pt;const T=V.pt-V.tab0;
  const t=un?'UNENTSCHIEDEN':ffa?(V.duo?V.P.filter(p=>p.team===V.win).map(p=>arName(p)).join(' UND ')+' GEWINNEN!':me&&me.team===V.win?'DU GEWINNST!':arName(SHOWDOWN.sieger(V))+' GEWINNT!'):'TEAM '+TNM[V.win]+' GEWINNT!',c=un?GOLDF:ffa?arCol(SHOWDOWN.sieger(V)):TCOL[V.win],won=me&&V.win===me.team;
  ST.gross(un?'UNENTSCHIEDEN':won?'SIEG!':ffa&&me?'PLATZ '+me.pl+' VON '+SHOWDOWN.anzahl(V):'NIEDERLAGE',W/2,14,18,un?GOLDF:won?'#ffe070':ffa&&me&&me.pl<=5?'#c8e8ff':'#ff8a8a');if(!un)ANZ.zeile(t,W/2,37,300,c);
  let rows=V.P.filter(Boolean).slice().sort((a,b)=>ffa?a.pl-b.pl||a.team-b.team||b.kills-a.kills:(a.team===V.win?0:1)-(b.team===V.win?0:1)||a.team-b.team||b.kills-a.kills);if(ffa){rows=rows.slice(0,6);if(me&&!rows.includes(me)){rows[5]=me;const q=SHOWDOWN.partner(me);if(q){rows[4]=me;rows[5]=q}}}
  const gew=V.P.filter(p=>p&&(un||p.team===V.win)).sort((a,b)=>beitrag(V,b)-beitrag(V,a))[0];
  if(gew){const X=W/2-182-OX*.3,gy=184;if(!drei){ctx.save();ctx.beginPath();ctx.rect(X-60-OX*.2,50,122+OX*.35,145);ctx.clip();SIEGER.zeichne({w:V.world||0,ci:gew.ci,x:X,y:gy,gr:104,t:Math.min(V.pt,9999)});ctx.restore()}ST.marke('SIEGER',X,200,{al:'center',c:GOLDF});ANZ.zeile(arName(gew),X,217,112,arCol(gew));if(!gew.bot)ANZ.zeile(CHARS[gew.ci].short,X,229,112,'#c8dce6','center',6)}
  const x=W/2-118+OX*.15,R=x+350,k0=ease(clamp(T/10,0,1));ctx.save();ctx.globalAlpha=k0;ST.tafel(x-6,48,362,192,{bg:'rgba(5,13,23,.8)'});
  const kopf=[['SPIELER',x+16,'left'],[ffa?'K.O.':'KILLS',x+146,'center'],[ffa?'PLATZ':'TODE',x+192,'center'],[ffa?'LEVEL':'ASSISTS',x+243,'center'],['SCHADEN',R-6,'right']];kopf.forEach(([n,X,al])=>txt(n,X,54,6,'#8aa4b0',al));
  const g2=ctx.createLinearGradient(x,0,x+350,0);g2.addColorStop(0,'rgba(176,138,58,0)');g2.addColorStop(.5,'#d0a850');g2.addColorStop(1,'rgba(176,138,58,0)');ctx.fillStyle=g2;ctx.fillRect(x,63,350,1);ctx.restore();
  const mx=Math.max(1,...rows.map(p=>p.dmg||0));let y=67,vor=null;
  rows.forEach((p,i)=>{if(!ffa&&vor!==null&&p.team!==vor)y+=5;vor=p.team;const k=clamp((T-4-i*3)/10,0,1),e=zurueck(k),dx=(1-e)*60,sieg=un||p.team===V.win,c=arCol(p);
   ctx.save();ctx.globalAlpha=clamp(k*2,0,1)*(sieg?1:.82);ctx.translate(dx,0);
   const bg=ctx.createLinearGradient(x,0,x+350,0);bg.addColorStop(0,p===me?'rgba(240,208,128,.32)':shade(c,-.62));bg.addColorStop(.4,p===me?'rgba(240,208,128,.18)':'rgba(16,38,54,.85)');bg.addColorStop(1,'rgba(10,26,38,.85)');ctx.fillStyle=bg;ST.rund(x,y,350,20,4);ctx.fill();
   ctx.fillStyle=c;ST.rund(x,y,4,20,2);ctx.fill();if(p===me)ST.rahmen(x,y,350,20,4,'#ffe48a');
   if(p===gew)drawCrown(x+9,y+3,.45);
   txt(arName(p),x+16,y+2,8,'#ffffff');txt(p.bot?'BOT':CHARS[p.ci].short,x+16,y+11,6,c);
   [[p.kills,146,'#ffd040'],[ffa?p.pl:p.deaths,192,ffa?'#ffffff':'#ff9090'],[ffa?(p.kw|0)+1:p.ast||0,243,ffa?'#8dffb0':'#9fe8ff']].forEach(([v,X,col])=>txt(String(v),x+X,y+6,8,v?col:'#56707c','center'));
   const bw=60,bx=R-6-bw,q=(p.dmg||0)/mx;ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(bx,y+15,bw,2.5);ctx.fillStyle=sieg?'#7fd4ff':'#6a8a9a';ctx.fillRect(bx,y+15,bw*q*ease(clamp((T-10-i*3)/24,0,1)),2.5);txt(fmt(p.dmg),R-6,y+3,8,'#bfe8ff','right');
   ctx.restore();y+=22});
  const u=clamp(V.pt/ARENDE,0,1);txt((NET.role==='none'?'ZURUECK INS MENUE IN ':'ZURUECK IN DIE LOBBY IN ')+Math.max(1,Math.ceil((ARENDE-V.pt)/60)),W/2,243,8,'#ffffff','center');ST.balken(W/2-110,256,220,5,1-u,GOLDF)}
 // Variante d: der Beste steht gross in 3D (ui_ehrung.js), rechts daneben seine Tafel; die drei anderen Karten als flache Leiste unten
 function kartenD(V){const L=V.ehr||(V.ehr=liste(V)),E=L[0];V.ehS=V.ehS||0;
  {const t=V.pt-6;if(t>0){if(!V.ehS){V.ehS=1;sfx('lvl')}const k=zurueck(clamp(t/14,0,1)),x=W/2-6,y=70,me=E.da&&E.p.slot===mySlot();ctx.save();ctx.globalAlpha=clamp(t/8,0,1);ctx.translate((1-k)*60,0);
   ST.marke(E.t,x,y,{c:'#2a1a00',bg:'#ffd040',g:8});if(E.da){ST.gross(CHARS[E.p.ci].short,x,y+20,20,'#fff6d8','left');ANZ.zeile(E.p.bot?'BOT':NAME.von(E.p.slot),x,y+48,170,me?'#ffe9a0':arCol(E.p),'left');
    E.w.split('  ').forEach((l,j)=>ST.gross(l,x,y+64+j*18,12,'#ffe48a','left'))}else ANZ.zeile('NIEMAND',x,y+24,170,'#7a8a94','left');ctx.restore()}}
  const g=6,n=L.length-1,w=Math.min(150,(468+2*Math.min(OX,48)-(n-1)*g)/n),h=40,x0=W/2-(n*w+(n-1)*g)/2,y=200;
  L.slice(1).forEach((E,j)=>{const i=j+1,t=V.pt-22-j*8;if(t<=0)return;if(V.ehS<=i){V.ehS=i+1;sfx('coin')}const k=zurueck(clamp(t/12,0,1)),x=x0+j*(w+g);ctx.save();ctx.globalAlpha=clamp(t/6,0,1);ctx.translate(0,(1-k)*30);
   ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();ctx.fillStyle='#0c1e2e';ST.rund(x,y,w,h,5);ctx.fill();ctx.save();ST.rund(x,y,w,h,5);ctx.clip();ctx.fillStyle=E.c;ctx.fillRect(x,y,w,12);ctx.restore();
   ANZ.zeile(E.t,x+w/2,y+2.5,w-8,'#101418');if(E.da){const F=B3D.foto(E.p.ci,'kopf');ctx.save();ST.rund(x+3,y+14,24,24,3);ctx.clip();ctx.fillStyle='rgba(20,40,60,.8)';ctx.fillRect(x+3,y+14,24,24);if(F)ctx.drawImage(F,x+1,y+12,28,28);ctx.restore();
    ANZ.zeile(CHARS[E.p.ci].short,x+31,y+15,w-34,'#ffffff','left');ANZ.zeile(E.w.split('  ')[0],x+31,y+26,w-34,E.c,'left')}else ANZ.zeile('NIEMAND',x+w/2,y+20,w-8,'#7a8a94');ST.rahmen(x,y,w,h,5,shade(E.c,-.2));ctx.restore()});
  const u=clamp(V.pt/ZEIT_K,0,1);txt(TOUCH.on?'TIPPEN: WEITER ZUR TABELLE':'LEERTASTE: WEITER ZUR TABELLE',W/2,249,8,'#c8dce6','center');ST.balken(W/2-80,261,160,3,1-u,GOLDF)}
 // Variante b: die Karten aus Version 48, unveraendert
 function kartenB(V){const L=V.ehr||(V.ehr=liste(V)),g=5,w=Math.min(138,(468+2*Math.min(OX,48)-3*g)/4),h=62,x0=W/2-(4*w+3*g)/2,y=180;V.ehS=V.ehS||0;
  L.forEach((E,i)=>{const t=V.pt-6-i*16;if(t<=0)return;if(V.ehS<=i){V.ehS=i+1;sfx(i?'coin':'lvl')}const k=ease(clamp(t/12,0,1)),x=x0+i*(w+g),me=E.da&&E.p.slot===mySlot(),tx=x+42+(w-44)/2,b=w-46;ctx.save();ctx.globalAlpha=k;ctx.translate(0,(1-k)*40);
   ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();ctx.fillStyle=i?'#0c1e2e':'#33260a';ST.rund(x,y,w,h,5);ctx.fill();ctx.save();ST.rund(x,y,w,h,5);ctx.clip();ctx.fillStyle=E.c;ctx.fillRect(x,y,w,14);ctx.restore();ANZ.zeile(E.t,x+w/2,y+3.5,w-8,'#101418');if(me)ST.rahmen(x,y,w,h,5,'#ffffff');
   if(E.da){const ci=E.p.ci,F=B3D.foto(ci,'kopf');ctx.save();ST.rund(x+4,y+18,38,40,4);ctx.clip();const gl=ctx.createLinearGradient(0,y+18,0,y+58);gl.addColorStop(0,'rgba(255,230,160,.34)');gl.addColorStop(1,'rgba(20,40,60,.5)');ctx.fillStyle=gl;ctx.fillRect(x+4,y+18,38,40);if(F)ctx.drawImage(F,x+1,y+15,44,44);else drawFighter(ctx,lookC(ci,E.p.evo),x+23,y+22+46*CHARS[ci].scale,1,IDLE,.9);ctx.restore();
    ANZ.zeile(CHARS[ci].short,tx,y+18,b,'#ffffff');ANZ.zeile(E.p.bot?'BOT':NAME.von(E.p.slot),tx,y+28,b,me?tick%30<20?'#ffe9a0':'#ffffff':arCol(E.p));const Q=E.w.split('  ');Q.forEach((l,j)=>ANZ.zeile(l,tx,y+(Q.length>1?39+j*10:43),b,E.c))}
   else ANZ.zeile('NIEMAND',x+w/2,y+32,w-8,'#7a8a94');ctx.restore()});
  const u=clamp(V.pt/ZEIT_K,0,1);txt(TOUCH.on?'TIPPEN: WEITER ZUR TABELLE':'LEERTASTE: WEITER ZUR TABELLE',W/2,249,8,'#c8dce6','center');ST.balken(W/2-80,261,160,3,1-u,GOLDF)}
 return{offen,karten,liste,beitrag,ZEIT_K}})();
