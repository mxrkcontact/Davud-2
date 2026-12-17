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
 function beitrag(V,p){const L=V.P.filter(Boolean),f=art(V)[1],su=g=>L.reduce((s,q)=>s+g(q),0)||1,sieg=V.am==='ffa'?V.win===p.slot:V.win===p.team;return p.kills*2+(p.ast||0)-p.deaths*.5+12*Math.round(p.dmg||0)/su(q=>Math.round(q.dmg||0))+(V.am in ART?14*f(p)/su(f):0)+(sieg?3:0)}
 function liste(V){const L=V.P.filter(p=>p&&!p.gone),top=f=>L.slice().sort((a,b)=>f(b)-f(a)||beitrag(V,b)-beitrag(V,a))[0],A=art(V),b=V.am==='ffa'&&V.P[V.win]||top(p=>beitrag(V,p)),k=top(p=>p.kills),v=top(p=>p.ast||0),m=top(A[1]);if(!b)return[];
  return[{t:V.am==='ffa'?'PLATZ 1':'BESTER SPIELER',p:b,w:b.kills+' K.O.  '+(V.am==='ffa'?'LEVEL '+((b.kw|0)+1):(b.ast||0)+' VORL.'),c:'#ffd040',da:true},{t:'MEISTE K.O.',p:k,w:k.kills+' K.O.',c:'#ff7060',da:k.kills>0},{t:'MEISTE VORLAGEN',p:v,w:(v.ast||0)+(v.ast===1?' VORLAGE':' VORLAGEN'),c:'#9fe8ff',da:(v.ast||0)>0},{t:A[0],p:m,w:A[2](A[1](m)),c:SPIELART.FA[V.am]||GOLDF,da:A[1](m)>=1}]}
 const offen=V=>V.pt<ZEIT_K&&!V.weiter;
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena&&V.phase==='over'&&V.pt>30&&offen(V)&&(mouse.click||anyP(['Enter','Space','KeyF']))){V.weiter=1;sfx('tick')}s0()};
 // Vier Karten am unteren Rand, darueber jubelt das Siegerteam in 3D (schluss.js)
 function karten(V){const L=V.ehr||(V.ehr=liste(V)),g=5,w=Math.min(138,(468+2*Math.min(OX,48)-3*g)/4),h=62,x0=W/2-(4*w+3*g)/2,y=180;V.ehS=V.ehS||0;
  L.forEach((E,i)=>{const t=V.pt-6-i*16;if(t<=0)return;if(V.ehS<=i){V.ehS=i+1;sfx(i?'coin':'lvl')}const k=ease(clamp(t/12,0,1)),x=x0+i*(w+g),me=E.da&&E.p.slot===mySlot(),tx=x+42+(w-44)/2,b=w-46;ctx.save();ctx.globalAlpha=k;ctx.translate(0,(1-k)*40);
   ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();ctx.fillStyle=i?'#0c1e2e':'#33260a';ST.rund(x,y,w,h,5);ctx.fill();ctx.save();ST.rund(x,y,w,h,5);ctx.clip();ctx.fillStyle=E.c;ctx.fillRect(x,y,w,14);ctx.restore();ANZ.zeile(E.t,x+w/2,y+3.5,w-8,'#101418');if(me)ST.rahmen(x,y,w,h,5,'#ffffff');
   if(E.da){const ci=E.p.ci,F=B3D.foto(ci,'kopf');ctx.save();ST.rund(x+4,y+18,38,40,4);ctx.clip();const gl=ctx.createLinearGradient(0,y+18,0,y+58);gl.addColorStop(0,'rgba(255,230,160,.34)');gl.addColorStop(1,'rgba(20,40,60,.5)');ctx.fillStyle=gl;ctx.fillRect(x+4,y+18,38,40);if(F)ctx.drawImage(F,x+1,y+15,44,44);else drawFighter(ctx,lookC(ci,E.p.evo),x+23,y+22+46*CHARS[ci].scale,1,IDLE,.9);ctx.restore();
    ANZ.zeile(CHARS[ci].short,tx,y+18,b,'#ffffff');ANZ.zeile(me?'DAS BIST DU!':E.p.bot?'BOT':'SPIELER '+(E.p.slot+1),tx,y+28,b,me?tick%30<20?'#ffe9a0':'#ffffff':arCol(E.p));const Q=E.w.split('  ');Q.forEach((l,j)=>ANZ.zeile(l,tx,y+(Q.length>1?39+j*10:43),b,E.c))}
   else ANZ.zeile('NIEMAND',x+w/2,y+32,w-8,'#7a8a94');ctx.restore()});
  const u=clamp(V.pt/ZEIT_K,0,1);txt(TOUCH.on?'TIPPEN: WEITER ZUR TABELLE':'LEERTASTE: WEITER ZUR TABELLE',W/2,249,8,'#c8dce6','center');ST.balken(W/2-80,261,160,3,1-u,GOLDF)}
 return{offen,karten,liste,beitrag,ZEIT_K}})();
