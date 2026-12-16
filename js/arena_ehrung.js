// Fallen Thrones - 3 gegen 3: Auszeichnungen am Ende. Vier Karten: bester Spieler, meiste K.o., meiste Vorlagen und eine passend zur Spielart
// Zuerst die Karten (ZEIT_K Bilder oder bis zum Tippen), danach die Tabelle aus warten.js mit den Pokalen. Rechnet jedes Geraet selbst aus den Zahlen der Helden: kills, ast, deaths, dmg, pkt
// =====================================================================================
const EHRUNG=(()=>{
 const ZEIT_K=230,N=v=>fmt(Math.round(v)),sek=v=>Math.round(v/60)+' SEK';
 // Auszeichnung je Spielart: [Titel, Wert eines Helden, Anzeige, Gewicht fuer den besten Spieler]
 const ART={kri:['KRISTALLSAMMLER',p=>p.pkt||0,v=>v+(v===1?' KRISTALL':' KRISTALLE')],ctp:['PRINZESSIN GEHOLT',p=>p.pkt||0,v=>v+' MAL'],ball:['TORSCHUETZE',p=>p.pkt||0,v=>v+(v===1?' TOR':' TORE')],aus:['AM LAENGSTEN DABEI',p=>p.pkt||0,sek],
  zone:['HERR DER ZONE',p=>p.pkt||0,sek],tresor:['TRESORKNACKER',p=>p.pkt||0,v=>N(v)+' SCHADEN']},SCHADEN=['MEISTER SCHADEN',p=>p.dmg||0,v=>N(v)];
 const art=V=>{const A=ART[V.am]||SCHADEN;return[A[0],p=>Math.round(A[1](p)),A[2]]};   // gerundet wie im Schnappschuss, damit Host und Gaeste dasselbe zeigen
 // Beitrag: K.o. und Vorlagen, dazu der Anteil am Schaden und am Ziel der Spielart. Das Siegerteam hat einen kleinen Vorsprung
 function beitrag(V,p){const L=V.P.filter(Boolean),f=art(V)[1],su=g=>L.reduce((s,q)=>s+g(q),0)||1,sieg=V.am==='ffa'?V.win===p.slot:V.win===p.team;return p.kills*2+(p.ast||0)-p.deaths*.5+12*Math.round(p.dmg||0)/su(q=>Math.round(q.dmg||0))+(V.am in ART?14*f(p)/su(f):0)+(sieg?3:0)}
 function liste(V){const L=V.P.filter(p=>p&&!p.gone),top=f=>L.slice().sort((a,b)=>f(b)-f(a)||beitrag(V,b)-beitrag(V,a))[0],A=art(V),b=top(p=>beitrag(V,p)),k=top(p=>p.kills),v=top(p=>p.ast||0),m=top(A[1]);if(!b)return[];
  return[{t:'BESTER SPIELER',p:b,w:b.kills+' K.O.  '+(b.ast||0)+' VORL.',c:'#ffd040',da:true},{t:'MEISTE K.O.',p:k,w:k.kills+' K.O.',c:'#ff7060',da:k.kills>0},{t:'MEISTE VORLAGEN',p:v,w:(v.ast||0)+(v.ast===1?' VORLAGE':' VORLAGEN'),c:'#9fe8ff',da:(v.ast||0)>0},{t:A[0],p:m,w:A[2](A[1](m)),c:SPIELART.FA[V.am]||GOLDF,da:A[1](m)>=1}]}
 const offen=V=>V.pt<ZEIT_K&&!V.weiter;
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena&&V.phase==='over'&&V.pt>30&&offen(V)&&(mouse.click||anyP(['Enter','Space','KeyF']))){V.weiter=1;sfx('tick')}s0()};
 function karten(V){const L=V.ehr||(V.ehr=liste(V)),w=110,h=142,g=6,x0=W/2-(4*w+3*g)/2,y=56;V.ehS=V.ehS||0;
  L.forEach((E,i)=>{const t=V.pt-6-i*16;if(t<=0)return;if(V.ehS<=i){V.ehS=i+1;sfx(i?'coin':'lvl')}const k=ease(clamp(t/12,0,1)),x=x0+i*(w+g),me=E.da&&E.p.slot===mySlot();ctx.save();ctx.globalAlpha=k;ctx.translate(x+w/2,y+h/2);ctx.scale(1.25-.25*k,1.25-.25*k);ctx.translate(-x-w/2,-y-h/2);
   tafel(x,y,w,h,{c:me?'#ffffff':E.c,ecke:E.c,bg:i?'rgba(8,22,36,.94)':'rgba(52,38,8,.94)'});ctx.fillStyle=E.c;ctx.fillRect(x+2,y+2,w-4,15);{let z=8;while(z>5&&E.t.length*z>w-8)z--;txt(E.t,x+w/2,y+6+(8-z)/2,z,'#101418','center',E.c)}   // dunkle Schrift, Schatten in der Farbe des Balkens
   
   if(E.da){const gl=ctx.createRadialGradient(x+w/2,y+62,4,x+w/2,y+62,48);gl.addColorStop(0,'rgba(255,230,160,.32)');gl.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=gl;ctx.fillRect(x+2,y+18,w-4,82);
    ctx.save();ctx.beginPath();ctx.rect(x+2,y+18,w-4,86);ctx.clip();figur(E.p.ci,x+w/2-4,y+100,1,66,{C:lookC(E.p.ci,E.p.evo),v:i*31});ctx.restore();if(!i)drawCrown(x+w/2,y+29+Math.sin(tick*.08)*1.5,1.1);
    ANZ.zeile(CHARS[E.p.ci].short,x+w/2,y+106,w-8,'#ffffff');ANZ.zeile(me?'DAS BIST DU!':E.p.bot?'BOT':'SPIELER '+(E.p.slot+1),x+w/2,y+117,w-8,me?tick%30<20?'#ffe9a0':'#ffffff':arCol(E.p));ANZ.zeile(E.w,x+w/2,y+129,w-8,E.c)}
   else{txt('-',x+w/2,y+54,24,'#4a5a64','center');ANZ.zeile('NIEMAND',x+w/2,y+117,w-8,'#7a8a94')}ctx.restore()});
  const u=clamp(V.pt/ZEIT_K,0,1);txt(TOUCH.on?'TIPPEN: WEITER ZUR TABELLE':'LEERTASTE: WEITER ZUR TABELLE',W/2,212,8,'#a8c4d0','center');balken(W/2-80,226,160,3,1-u)}
 return{offen,karten,liste,beitrag,ZEIT_K}})();
