// Fallen Thrones - Wartebildschirme: Beitreten, Lobby-Buehne, 3D-Ladebild, Wellen-Pause, K.o., Ergebnisse (gehoert dem Chat MENUE)
// Jeder Bildschirm sagt: Worauf warte ich? Wer ist schon bereit? Was kann ich tun?
// ---------------------------------------------------------- TIPPS (nur, was im Spiel wirklich so ist)
const TIPPS={wellen:['Kills geben Muenzen. Damit baust du in der Pause.','Mitspieler am Boden? Stell dich neben ihn.','Wuetender Boss: Meide die roten Flaechen am Boden.','Jede fuenfte Welle bringt einen Boss.','Nach jeder Welle waehlst du genau eine Sache.','Gruenes Kreuz: Der Heiler muss zuerst weg.','Der Haendler kommt nach jedem Boss.','Bauten kannst du zweimal ausbauen.','Jede Karte hat einen Partner. Zusammen koennen sie mehr.'],
 arena:['Ultimate laedt durch Treffer, Kills und Vorlagen.','Deine Entwicklung waehlst du vor dem Kampf in der Heldenwahl.','Bleib bei deinem Team: Zu zweit seid ihr viel staerker.'],
 ball:['Mit dem Ball kannst du nicht zuschlagen: ANGRIFF schiesst.','Wer springt oder besiegt wird, verliert den Ball.','Schiess den Ball zu deinen Mitspielern, wenn es eng wird.'],
 hoch:['Hoch nur ueber Treppen, runter springst du ueberall.','Fernangriffe nach unten fliegen weiter.','Nahkampf trifft nur auf etwa gleicher Hoehe.','Mauern stoppen Geschosse. Stell dich dahinter.','Faesser explodieren und verletzen auch dein Team.'],
 duell:['2x nach vorn: Sprint. 2x zurueck: Ausweichen.','Ist die Block-Leiste leer, bist du kurz wehrlos.','Ein Druck waehrend eines Schlags wird kurz gemerkt.']};
const tipp=(arten,n)=>{const L=arten.flatMap(a=>TIPPS[a]);return L[((n%L.length)+L.length)%L.length]};
// DJ-Zauberer ohne Sprechblase: sein Spruch steht in einer eigenen Zeile und verdeckt nichts
function djFigur(x,y){const m=DJ.msg;DJ.msg='';drawDJ(x,y);DJ.msg=m}
function djZeile(x,y){if(DJ.msg&&DJ.t<300)txt('DJ: '+DJ.msg.slice(0,Math.floor(DJ.shown)),x,y,8,'#e8dcc0')}
function balken(x,y,w,h,u,c=GOLDF){ctx.fillStyle='#000';ctx.fillRect(x-1,y-1,w+2,h+2);ctx.fillStyle='#12303c';ctx.fillRect(x,y,w,h);ctx.fillStyle=c;ctx.fillRect(x,y,w*clamp(u,0,1),h)}
function weltBild(w,d=.72){ctx.drawImage(ARNS[clamp(w|0,0,3)],-90,0);ctx.fillStyle=`rgba(2,8,16,${d})`;ctx.fillRect(-OX,0,CW,H)}

// ---------------------------------------------------------- BEITRETEN
let joS=0;
function joinStand(){const s=NET.status||'',err=/fehler|nicht gefunden|keine verbindung/i.test(s);if(!err)joS=s.startsWith('Verbunden')?2:s.startsWith('Suche')?1:0;
 return{err,hilfe:/nicht gefunden/i.test(s)?['Diesen Raum gibt es nicht.','Stimmt der Code? Ist der Host noch da?']:/fehler: /i.test(s)?['Der Server ist nicht erreichbar.','Pruefe dein Internet.']:['Der Host antwortet nicht.','VPN ausschalten oder ins gleiche WLAN.']}}
const JB=[W/2-154,W/2-48,W/2+58];   // Knoepfe bei Fehler: NOCHMAL, ANDERER CODE, ABBRECHEN
function stepJoining(){stepDJ();const E=joinStand().err;
 if(E&&(clickR(JB[0],222,98,22)||anyP(['Enter','Space']))){sfx('select');joinRoom(NET.code);return}
 if(E&&clickR(JB[1],222,98,22)){sfx('select');frageCode();return}
 if(anyP(['Escape'])||clickR(E?JB[2]:W/2-60,222,E?98:120,22))leaveNet('')}
function drawJoining(){const J=joinStand();uiBG(.58);titel('RAUM BEITRETEN',8);const gy=214;
 const hx=W/2-196-OX*.4;ell(ctx,hx,gy+1,34,6,'rgba(0,0,0,.45)');figur(sel?sel.c[mySlot()]:4,hx,gy,1,70,{p:J.err?null:laufPose(4)});djFigur(W/2+196+OX*.4,gy);
 // Raum-Code in vier Feldern
 for(let i=0;i<4;i++){const x=W/2-82+i*42;tafel(x,34,38,38,{c:J.err?'#c04050':GOLDF});txt(NET.code[i]||'',x+20,42,24,J.err?'#ffb0b0':'#fff2c0','center')}
 tafel(W/2-146,82,292,76);['Server erreichen','Raum '+NET.code+' finden','Lobby laden'].forEach((t,i)=>{const y=92+i*22,da=i<joS,jetzt=i===joS,bad=jetzt&&J.err,c=da?'#7dff9a':bad?'#ff7070':jetzt?GOLDF:'#5a7482';
  circ(ctx,W/2-128,y+4,7,c);if(da){Lp(ctx,{x:W/2-131.5,y:y+4},{x:W/2-129,y:y+7},1.8,'#08120c');Lp(ctx,{x:W/2-129,y:y+7},{x:W/2-124.5,y:y+1},1.8,'#08120c')}else txt(bad?'X':String(i+1),W/2-127.5,y,8,'#0c0c0c','center',null);
  txt(t,W/2-112,y,8,da||jetzt?'#ffffff':'#7a94a2');txt(da?'OK':bad?'FEHLER':jetzt?'.'.repeat(1+(tick/20|0)%3):'',W/2+136,y,8,c,'right')});
 if(J.err){tafel(W/2-160,166,320,40,{c:'#c04050',ecke:'#c04050',bg:'rgba(40,8,14,.9)'});txt(J.hilfe[0],W/2,174,8,'#ffd0d0','center');txt(J.hilfe[1],W/2,189,8,'#ffffff','center');btn(JB[0],222,98,22,'NOCHMAL',true);btn(JB[1],222,98,22,'NEUER CODE',false);btn(JB[2],222,98,22,'ABBRECHEN',false)}
 else{txt('Das dauert nur ein paar Sekunden.',W/2,176,8,'#d8e8ee','center');txt('Klappt es nicht: VPN ausschalten.',W/2,192,8,'#a8c4d0','center');btn(W/2-60,222,120,22,'ABBRECHEN',false);djZeile(W/2-200,254)}}

// ---------------------------------------------------------- LOBBY-BUEHNE: alle, die schon gewaehlt haben
const PLX=i=>W/2-234+i*122,PLY=92,PLW=118,PLH=141,sechs=()=>sel.gm==='arena';   // drei Plaetze nebeneinander, im 3 gegen 3 sechs in zwei Reihen
const P6H=69,P6=s=>[PLX(s%3),PLY+(s/3|0)*(P6H+3)],TEILB=s=>{if(!sechs())return[PLX(s)+9,PLY+96,100,22];const[x,y]=P6(s);return[x+9,y+40,100,22]};   // Teilen-Knopf im freien Platz
const TEAMB=s=>{const[x,y]=P6(s);return[x+44,y+43,71,22]},teamKnopf=()=>sechs()&&AMODES[sel.am].k!=='ffa';   // eigenes Team wechseln, auch wenn man schon bereit ist
const freieSlots=()=>sel.ctrl==='online'?lobbySlots().filter(s=>s&&!sel.present[s]):[];
function buehneText(){const host=NET.role==='host',da=PLAETZE.filter(s=>sel.present[s]),voll=zuVoll(),off=da.filter(s=>!sel.lock[s]),n=da.length;
 if(off.length)return['WARTE AUF '+off.map(s=>s===0?'P1 (HOST)':'P'+(s+1)).join(' UND '),off.length>1?'Sie waehlen noch ihren Helden.':'Dieser Spieler waehlt noch seinen Helden.',0];
 if(sel.gm==='duel'&&n<2)return['WARTE AUF EINEN GEGNER','Teile den Code '+NET.code+' oder schick den Link.',0];
 if(sel.gm==='duel'&&n>2)return['DUELL GEHT NUR ZU ZWEIT',host?'Waehle unten einen anderen Modus.':'Der Host muss den Modus wechseln.',0];
 if(voll>=0)return['TEAM '+TNM[voll]+' HAT MEHR ALS 3 SPIELER','Einer muss das Team wechseln: Knopf auf der eigenen Karte.',0];
 if(host&&sechs())return n<6?['DU KANNST STARTEN','Noch '+(6-n)+(n===5?' Platz frei, dort spielt ein Bot.':' Plaetze frei, dort spielen Bots.'),1]:['ALLE BEREIT: TIPPE START','Danach waehlst du die Karte.',1];
 if(host)return n<3?['DU KANNST STARTEN','Oder warte: noch '+(3-n)+(n===2?' Platz frei.':' Plaetze frei.'),1]:['ALLE BEREIT: TIPPE START','Danach waehlst du die Karte.',1];
 return['ALLE BEREIT: DER HOST STARTET','Du musst nichts tun.',1]}
// Ein Platz im 3 gegen 3: links der Held, rechts Name, Stand und Team. Der Rahmen hat die Teamfarbe
function platz6(s,pu){const[x,y]=P6(s),cx=x+PLW/2,tx=x+80,da=sel.present[s],lo=sel.lock[s],ffa=!teamKnopf(),c=ffa?PCOL[s]:TCOL[sel.tm[s]],gy=y+P6H-6;
 tafel(x,y,PLW,P6H,{c:da?c:'#33505e',ecke:da?c:'#33505e',bg:da?'rgba(8,22,34,.82)':'rgba(4,10,18,.7)'});
 if(!da){txt('PLATZ '+(s+1)+' FREI',cx,y+9,8,'#c4e4f0','center');txt('sonst ein Bot',cx,y+24,6,'#8aa4b0','center');btn(...TEILB(s),'TEILEN',true);return}
 const ci=sel.c[s];ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,PLW-2,P6H-2);ctx.clip();ell(ctx,x+23,gy+1,17,4,lo?'rgba(255,215,120,.22)':'rgba(0,0,0,.4)');
 if(lo)drawWaitChar(ci,x+21,gy,tick-(sel.lt[s]||0),passK(ci,44,.9));else figur(ci,x+23,gy,1,44,{alpha:.45});ctx.restore();
 ctx.fillStyle='rgba(2,8,16,.6)';ctx.fillRect(x+43,y+2,PLW-45,P6H-4);if(s===0)txt('HOST',x+5,y+5,6,GOLDF);
 ANZ.zeile(slotLabel(s),tx,y+7,70,PCOL[s]);ANZ.zeile(CHARS[ci].short,tx,y+19,70,'#ffffff');ANZ.zeile(lo?'BEREIT':'WAEHLT',tx,y+31,70,lo?'#7dff9a':tick%40<28?'#ffd060':'#a88a40');
 if(ffa)ANZ.zeile('KEIN TEAM',tx,y+50,70,'#8aa4b0');else if(s===mySlot()){btn(...TEAMB(s),'',false);txt(TNM[sel.tm[s]]+' <>',tx,y+50,8,c,'center')}else ANZ.zeile('TEAM '+TNM[sel.tm[s]],tx,y+50,70,c)}
function drawStage(){if(sel.ctrl!=='online')return drawAufmarsch();
 tafel(W/2-236,62,472,184,{bg:'rgba(2,12,22,.5)'});const[t,u,ok]=buehneText(),pu=.5+.5*Math.sin(tick*.1);
 ctx.fillStyle=ok?`rgba(40,110,60,${.55+.2*pu})`:`rgba(90,66,20,${.5+.2*pu})`;ctx.fillRect(W/2-234,64,468,25);txt(t,W/2,67,8,ok?'#a8ffc0':'#ffe9a0','center');txt(u,W/2,79,8,'#ffffff','center');
 if(sechs())for(const s of PLAETZE)platz6(s,pu);else for(let s=0;s<3;s++){const x=PLX(s),cx=x+PLW/2,da=sel.present[s],lo=sel.lock[s],gy=PLY+88;
  tafel(x,PLY,PLW,PLH,{c:da?PCOL[s]:'#33505e',ecke:da?PCOL[s]:'#33505e',bg:da?'rgba(8,22,34,.82)':'rgba(4,10,18,.7)'});
  if(!da){ctx.save();ctx.globalAlpha=.16+.08*pu;circ(ctx,cx,PLY+22,8,'#9fe8ff');ctx.fillStyle='#9fe8ff';ctx.beginPath();ctx.arc(cx,PLY+50,17,Math.PI,0);ctx.fill();ctx.restore();
   txt('FREI',cx,PLY+26,16,'#c4e4f0','center');txt('CODE',cx,PLY+58,8,'#8aa4b0','center');txt(NET.code,cx,PLY+71,16,'#fff2c0','center');const[a,b,w,h]=TEILB(s);btn(a,b,w,h,'TEILEN',true);txt('Platz '+(s+1),cx,PLY+126,8,'#6a8a9a','center');continue}
  const ci=sel.c[s];ctx.save();ctx.beginPath();ctx.rect(x+1,PLY+1,PLW-2,PLH-2);ctx.clip();ell(ctx,cx,gy+1,34,6,lo?'rgba(255,215,120,.22)':'rgba(0,0,0,.4)');
  if(lo)drawWaitChar(ci,cx-6,gy,tick-(sel.lt[s]||0),passK(ci,62,1.15));else figur(ci,cx,gy,1,62,{alpha:.45});ctx.restore();
  if(s===0)txt('HOST',x+6,PLY+6,8,GOLDF);ctx.fillStyle='rgba(2,8,16,.75)';ctx.fillRect(x+2,PLY+95,PLW-4,PLH-97);
  txt(slotLabel(s),cx,PLY+98,8,PCOL[s],'center');txt(CHARS[ci].short,cx,PLY+109,8,'#ffffff','center');txt(lo?'BEREIT':'WAEHLT'+'.'.repeat((tick/20|0)%4),lo?cx:cx-32,PLY+120,8,lo?'#7dff9a':'#ffd060',lo?'center':'left');
  if(sel.gm==='waves')txt(recTxt(recFor(s,sel.diff)),cx,PLY+131,8,'#c8a050','center');else if(sel.gm==='arena')txt(AMODES[sel.am].k==='ffa'?'KEIN TEAM':'TEAM '+TNM[sel.tm[s]],cx,PLY+131,8,AMODES[sel.am].k==='ffa'?'#8aa4b0':TCOL[sel.tm[s]],'center');else if(sel.evoOn)txt(sel.es[s]?'FORM '+EVB.lab[sel.es[s]]:'NORMALE FORM',cx,PLY+131,8,'#c080ff','center')}
 const ix=W/2+132,iw=102;djFigur(ix+iw/2,PLY+PLH-3);tafel(ix,PLY,iw,62);
 txt('MODUS',ix+6,PLY+6,8,'#8aa4b0');txt({waves:'WELLEN',duel:'DUELL',arena:'3 GEGEN 3'}[sel.gm],ix+6,PLY+17,8,'#ffffff');txt('KARTE',ix+6,PLY+34,8,'#8aa4b0');txt(sel.gm==='arena'&&sel.v3?'3D'+' + WELT':NET.role==='host'?'NACH START':'HOST WAEHLT',ix+6,PLY+45,8,'#9fe8ff');
 djZeile(W/2-230,236)}
// "Gleich geht es los" (solo, Bots, CPU, zu zweit am Geraet): die Helden marschieren ein
function drawAufmarsch(){const gy=224,S=lobbySlots(),bots=sel.ctrl==='bots',solo=S.length===1;
 tafel(W/2-236,62,472,184,{bg:'rgba(2,12,22,.34)'});const g=ctx.createRadialGradient(W/2,gy,10,W/2,gy,230);g.addColorStop(0,'rgba(255,220,140,.2)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(W/2-234,120,468,124);ell(ctx,W/2,gy+3,200,12,'rgba(0,0,0,.35)');
 ctx.save();ctx.beginPath();ctx.rect(W/2-235,63,470,182);ctx.clip();
 if(bots){const ffa=AMODES[sel.am].k==='ffa';[[-178,1],[-120,1],[96,-1],[144,-1],[192,-1]].forEach(([dx,f],i)=>{const ci=(sel.c[0]+i*2+1)%NCH();ell(ctx,W/2+dx,gy-9,18,4,ffa?'rgba(255,255,255,.16)':dx<0===(sel.tm[0]===0)?'rgba(79,168,255,.35)':'rgba(255,80,80,.35)');figur(ci,W/2+dx,gy-10,f,54,{alpha:.4,v:i*31});txt('?',W/2+dx,gy-82,16,'#c4d8e2','center')})}
 const geh=(s,f,ziel)=>{const ci=sel.c[s],lo=sel.lock[s],T=lo?tick-(sel.lt[s]||0):0,q=clamp(T/34,0,1),x=lo?lerp(ziel-f*150,ziel,ease(q)):ziel,k=passK(ci,solo&&!bots?92:78,1.5);
  if(!lo)drawFighter(ctx,CHARS[ci],x,gy,f,poseOf({act:'idle',at:tick,ground:true,ci}),k,{alpha:.45});
  else if(q<1)drawFighter(ctx,CHARS[ci],x,gy,f,poseOf({act:'walk',at:T*2,ground:true,ci}),k,{shadow:true,gy});
  else{ctx.save();ctx.translate(x,0);ctx.scale(f,1);drawWaitChar(ci,0,gy,T-34,k);ctx.restore()}};
 if(solo)geh(0,1,W/2-(bots?34:60));else{geh(0,1,W/2-104);geh(1,-1,W/2+104)}
 if(solo&&!bots)djFigur(W/2+150,gy);ctx.restore();
 ctx.fillStyle='rgba(2,8,16,.8)';ctx.fillRect(W/2-234,64,468,30);const voll=S.every(s=>sel.lock[s]);
 txt(voll?'GLEICH GEHT ES LOS':'DIE CPU WAEHLT IHREN HELDEN...',W/2,69,8,'#ffe9a0','center');if(voll)balken(W/2-90,83,180,4,sel.st/70);else txt(CHARS[sel.c[1]].short,W/2,81,8,'#ffffff','center');
 if(!solo){txt('VS',W/2,150,24,GOLDF,'center','#2a1a00');S.forEach(s=>{const l=s===0;txt(CHARS[sel.c[s]].short,l?W/2-226:W/2+226,104,8,PCOL[s],l?'left':'right');txt(slotLabel(s),l?W/2-226:W/2+226,116,8,'#a8c4d0',l?'left':'right')})}
 txt('Als Naechstes: Kartenwahl',W/2,235,8,'#ffffff','center')}

// ---------------------------------------------------------- 3D-LADEBILD: u = Fortschritt 0..1, G = Grundriss-Canvas, acc = Akzentfarbe der Welt
// Bleibt leicht: ein fertiges Bild, zwei Figuren, wenige Flaechen. Nebenher wird die 3D-Welt gebaut.
function drawLade3D(V,u,G,acc){const MP=K3D.MAPS[V.map3d|0]||K3D.MAPS[0],me=V.P[mySlot()]||V.P[0],wen=V.P.find(p=>p&&p!==me&&(V.am==='ffa'||p.team!==me.team));weltBild(V.world,.74);
 txt(MP.n,W/2,30,16,GOLDF,'center','#2a1a00');txt(MP.d,W/2,50,8,'#d8e8ee','center');
 const w=140,h=w*G.height/G.width,x=W/2-w/2,y=64,f=Math.round(G.height*u)/G.height;tafel(x-5,y-5,w+10,h+10,{c:acc});ctx.save();ctx.globalAlpha=.16;ctx.drawImage(G,x,y,w,h);ctx.globalAlpha=1;
 if(f>0){ctx.drawImage(G,0,G.height*(1-f),G.width,G.height*f,x,y+h*(1-f),w,h*f);if(f<1){ctx.fillStyle=acc;ctx.fillRect(x-4,y+h*(1-f)-.5,w+8,1)}}ctx.restore();
 const gy=170,dx=152+OX*.3;for(const[p,sd]of[[me,-1],[wen,1]]){if(!p)continue;const X=W/2+sd*dx;ell(ctx,X,gy+1,30,5,'rgba(0,0,0,.45)');figur(p.ci,X,gy,-sd,66,{p:laufPose(p.ci,sd*12)});txt(CHARS[p.ci].short,X,gy+8,8,arCol(p),'center');
  for(let i=0;i<4;i++){const q=((tick*2+i*23)%90)/90;ctx.fillStyle=`rgba(255,255,255,${.25*(1-q)})`;ctx.fillRect(X+sd*(8+q*46),gy-3-i*4,9,1)}}
 const by=y+h+14;balken(W/2-110,by,220,6,u);txt('KARTE WIRD AUFGEBAUT '+Math.round(u*100)+'%',W/2,by+12,8,'#ffffff','center');
 tafel(W/2-230,by+28,460,30);txt('TIPP',W/2-220,by+39,8,'#ffd040');const L=wrap(tipp([...(TIPPS[V.am]?[V.am]:[]),'hoch','arena'],tick/280|0),50);L.slice(0,2).forEach((l,i)=>txt(l,W/2-178,by+(L.length>1?34:39)+i*11,8,'#ffffff'));
 drawExit()}

// ---------------------------------------------------------- PAUSE ZWISCHEN DEN WELLEN: Tafel rechts oben an der Wand, der Boden bleibt frei
function drawPause(V){const P=V.P.filter(p=>p&&!p.gone),off=P.filter(p=>wahlOffen(p)),rest=Math.max(0,V.bt-V.pt),n=V.wave+1,boss=n%5===0,x=W-236,y=54,w=232,h=57;
 tafel(x,y,w,h,{c:boss?'#ff5040':'#2a4a5a',ecke:boss?'#ff5040':'#b08a3a',bg:'rgba(4,12,22,.86)'});
 txt('NAECHSTE: WELLE '+n,x+8,y+6,8,'#ffffff');txt(rest>0?Math.ceil(rest/60)+'s':'JETZT',x+w-8,y+6,8,GOLDF,'right');
 ANZ.zeile(off.length?'WARTE AUF '+off.map(p=>p.slot===mySlot()?'DICH':'P'+(p.slot+1)).join(' UND '):boss?'BOSS: '+MT[REISE.boss(V.world||0,n)].sn:rest>30?'Jetzt kannst du bauen.':'Macht euch bereit!',x+8,y+19,w-16,off.length?'#ffd060':boss?(tick%30<20?'#ff7060':'#ffb0a0'):'#a8c4d0','left');
 PAUSW.knoepfe();ctx.fillStyle=boss?'#ff7050':GOLDF;ctx.fillRect(x+1,y+h-3,(w-2)*clamp(rest/Math.max(1,off.length?BREAK:720),0,1),2);RUHE.hinweise(V,x,y+h+3,w)}

// ---------------------------------------------------------- 3 GEGEN 3: BESIEGT, WARTEN AUF DIE RUECKKEHR
// Kleine Leiste unten in der Mitte: links der Gegner in Pose, daneben sein Name, rechts die Sekunden bis zur Rueckkehr. Das Feld bleibt frei
function drawKO(V,me){const ges=REGEL.rsp,q=clamp(me.rsp/ges,0,1),t=ges-me.rsp,w=196,h=36,x=W/2-w/2,y=H-h-5,m=me.wm,k=m&&V.P[m[0]],c=k?arCol(k):'#ffa060',cx=x+w-20,cy=y+h/2;
 tafel(x,y,w,h,{c:'#a03040',ecke:'#ff6060',bg:'rgba(28,6,12,.86)'});
 ctx.save();ctx.beginPath();ctx.rect(x+2,y-16,52,h+14);ctx.clip();
 if(k)drawFighter(ctx,lookC(k.ci,k.evo),x+26,y+h-3,1,WOMIT.pose(k.ci,m[1],t),passK(k.ci,44),{shadow:false,gy:y+h-3});
 else{ctx.translate(x+26,y+20);ctx.fillStyle=OUT;ctx.fillRect(-9,-13,18,27);ctx.fillStyle='#a8542a';ctx.fillRect(-7.5,-11.5,15,24);ctx.fillStyle='#3a2a20';for(const v of[-7,0,7])ctx.fillRect(-7.5,v-1,15,2)}
 ctx.restore();ANZ.zeile(k?'VON '+(k.bot?'':'P'+(k.slot+1)+' ')+CHARS[k.ci].short:'FASS',x+58,y+h/2-4,w-102,c,'left');
 ctx.strokeStyle='#3a1018';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,12,0,7);ctx.stroke();ctx.strokeStyle='#ff6060';ctx.beginPath();ctx.arc(cx,cy,12,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-q));ctx.stroke();txt(String(Math.max(1,Math.ceil(me.rsp/60))),cx+.5,cy-4,8,'#ffffff','center')}

// ---------------------------------------------------------- 3 GEGEN 3: ERGEBNIS
function arOver(){const V=Wv,me=V.P[mySlot()],ffa=V.am==='ffa',un=V.win===-2;weltBild(V.world,.78);
 const t=un?'UNENTSCHIEDEN':ffa?(V.P[V.win]===me?'DU GEWINNST!':arName(V.P[V.win])+' GEWINNT!'):'TEAM '+TNM[V.win]+' GEWINNT!',c=un?GOLDF:ffa?FFAC[V.win]:TCOL[V.win],won=me&&(ffa?V.win===me.slot:V.win===me.team);
 txt(t,W/2,14,16,c,'center');txt(un?'KEIN SIEGER':won?'SIEG!':'NIEDERLAGE',W/2,36,8,un?'#ffffff':won?'#7dff9a':'#ff9090','center');if(EHRUNG.offen(V))return EHRUNG.karten(V);
 const rows=V.P.filter(Boolean).slice().sort((a,b)=>(ffa?0:a.team-b.team)||b.kills-a.kills),gew=V.P.filter(p=>p&&(un||(ffa?p.slot===V.win:p.team===V.win))).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a))[0];   // wie bei den Auszeichnungen
 // Bester des Siegerteams auf dem Podest
 if(gew){const X=W/2-182-OX*.3,gy=184;ctx.save();ctx.beginPath();ctx.rect(X-60-OX*.2,50,122+OX*.35,145);ctx.clip();SIEGER.zeichne({w:V.world||0,ci:gew.ci,x:X,y:gy,gr:104,t:Math.min(V.pt,9999)});ctx.restore();txt('SIEGER',X,200,8,'#ffd040','center');txt(CHARS[gew.ci].short,X,211,8,arCol(gew),'center')}
 const x=W/2-118+OX*.15,R=x+350;txt('HELD',x+16,56,8,'#8aa4b0');txt('KILLS',x+146,56,8,'#8aa4b0','center');txt('TODE',x+192,56,8,'#8aa4b0','center');txt('ASSISTS',x+243,56,8,'#8aa4b0','center');txt('SCHADEN',R-6,56,8,'#8aa4b0','right');ctx.fillStyle='#b08a3a';ctx.fillRect(x,66,350,1);
 rows.forEach((p,i)=>{const y=71+i*23;ctx.fillStyle=p===me?'rgba(240,208,128,.2)':'rgba(6,20,32,.78)';ctx.fillRect(x,y,350,21);ctx.fillStyle=arCol(p);ctx.fillRect(x,y,3,21);
  txt(CHARS[p.ci].name,x+16,y+2,8,'#ffffff');txt(p.bot?'BOT':arName(p),x+16,y+12,8,arCol(p));[[p.kills,146,'#ffd040'],[p.deaths,192,'#ff9090'],[p.ast||0,243,'#9fe8ff']].forEach(([v,dx,col])=>txt(String(v),x+dx,y+7,8,col,'center'));txt(fmt(p.dmg),R-6,y+7,8,'#bfe8ff','right')});
 const u=clamp(V.pt/ARENDE,0,1);txt('ZURUECK IN DIE LOBBY IN '+Math.max(1,Math.ceil((ARENDE-V.pt)/60)),W/2,236,8,'#ffffff','center');balken(W/2-110,250,220,5,1-u)}

// ---------------------------------------------------------- WELLEN: ERGEBNIS + MVP
const SB=[[170,244,140,22],[322,244,110,22]];   // Knoepfe NOCHMAL und MENUE
const SBT=[[168,244,108,22],[282,244,100,22],[388,244,88,22]];   // nach einem Sieg: WEITER, NOCHMAL, MENUE
const thronSieg=()=>!!(Wv&&Wv.over&&Wv.over.sieg);
function stepStats(){statT++;if(statT===1)checkRecord();const host=NET.role!=='guest',sg=thronSieg(),[bn,bm]=sg?[SBT[1],SBT[2]]:SB,ok=statT>60&&anyP(['Enter','KeyF','Space']);
 if(sg&&host&&(clickR(...SBT[0])||ok)){sfx('select');REISE.weiter();return}
 if(host&&(clickR(...bn)||ok)){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else openLobby('solo',true);return}
 if(clickR(...bm)||anyP(['Escape']))quitToMenu()}
function drawStats(){const o=Wv&&Wv.over;if(!o){scene='menu';return}const df=o.df??1,wd=o.wd||0;
 ctx.drawImage(ARNS[wd],-90,0);arenaFX();ctx.fillStyle='rgba(2,8,16,.74)';ctx.fillRect(-OX,0,CW,H);
 if(o.sieg)txt('DER THRON IST EROBERT',W/2,10,16,tick%60<8?'#fff6c0':GOLDF,'center','#2a1a00');else txt('GAME OVER',W/2,10,16,'#ff6a6a','center');txt('WELLE '+o.wave+(o.sieg?' GESCHAFFT  -  ':' ERREICHT  -  ')+DIFF[df].n+'  -  '+WORLDS[wd].n,W/2,32,8,'#ffffff','center');
 if(statT>15){const r=REC[df];txt(newRec?'NEUER REKORD!':'DEIN REKORD: '+(r?'WELLE '+r.wave+' MIT '+CHARS[r.ci].short:'-'),W/2,46,8,newRec?(tick%30<20?'#ffd040':'#ff9a20'):'#c8a050','center')}
 const mv=o.rows.find(r=>r.s===o.mvp)||o.rows[0],C=lookC(mv.ci,mv.evo),X=W/2-156-OX*.3,gy=204,k=passK(mv.ci,92,1.6),pop=Math.min(1,statT/40);
 if(o.sieg){ctx.save();ctx.beginPath();ctx.rect(-OX,56,164+OX,164);ctx.clip();SIEGER.zeichne({w:wd,ci:mv.ci,C,x:X,y:gy,gr:136,t:statT});ctx.restore()}
 else{const g=ctx.createRadialGradient(X,150,4,X,150,74);g.addColorStop(0,'rgba(255,210,80,.38)');g.addColorStop(1,'rgba(255,210,80,0)');ctx.fillStyle=g;ctx.fillRect(X-74,76,148,148);ctx.fillStyle='#3a2a10';ctx.fillRect(X-46,gy,92,12);ctx.fillStyle='#b08a3a';ctx.fillRect(X-46,gy,92,2);
 drawFighter(ctx,C,X,gy,1,poseOf({act:'idle',at:tick,ground:true,ci:mv.ci}),k,{shadow:true,gy});if(statT>30)drawCrown(X,82-(1-pop)*20+Math.sin(tick*.08)*2,1.6)}
 txt('MVP',X,220,16,'#ffd040','center');txt(C.short+' (P'+(mv.s+1)+')',X,240,8,PCOL[mv.s],'center');
 const x0=168;tafel(x0,60,308,122);[['SPIELER',176,'left'],['SCHADEN',322,'right'],['KILLS',368,'right'],['GOLD',418,'right'],['TURM',468,'right']].forEach(([l,x,a])=>txt(l,x,68,8,'#8aa4b0',a));ctx.fillStyle='#b08a3a';ctx.fillRect(176,79,292,1);
 const prog=Math.min(1,statT/70);
 o.rows.slice().sort((a,b)=>b.dmg-a.dmg).forEach((r,i)=>{const y=86+i*31;ctx.fillStyle=r.s===o.mvp?'rgba(255,210,80,.15)':'rgba(255,255,255,.04)';ctx.fillRect(171,y-2,302,28);ctx.fillStyle=PCOL[r.s];ctx.fillRect(171,y-2,3,28);
  txt(CHARS[r.ci].short,180,y+2,8,'#ffffff');txt('P'+(r.s+1)+' LV '+(r.lvl||1),180,y+14,8,PCOL[r.s]);txt('REKORD '+recTxt(recFor(r.s,df)),468,y+14,8,'#c8a050','right');
  txt(fmt(r.dmg*prog),322,y+2,8,'#ffd040','right');txt(String(Math.round(r.kills*prog)),368,y+2,8,'#ffffff','right');txt(String(Math.round(r.coins*prog)),418,y+2,8,'#ffd040','right');txt(String(r.tw),468,y+2,8,'#ffffff','right')});
 const host=NET.role!=='guest';POKALE.ende(x0,187,308);if(!host)txt('WARTE AUF DEN HOST'+'.'.repeat((tick/20|0)%4),x0+4,251,8,GOLDF);
 if(o.sieg){if(host){btn(...SBT[0],'WEITER',true);btn(...SBT[1],'NOCHMAL',false)}btn(...SBT[2],'MENUE',false)}else{if(host)btn(...SB[0],'NOCHMAL',true);btn(...SB[1],'MENUE',false)}}
