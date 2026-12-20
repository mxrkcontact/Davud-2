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
function drawJoining(){const J=joinStand();saalGrund(.5);titel('RAUM BEITRETEN',8);const gy=214;
 const hx=W/2-196-OX*.4;ell(ctx,hx,gy+1,34,6,'rgba(0,0,0,.45)');figur(sel?sel.c[mySlot()]:4,hx,gy,1,70,{p:J.err?null:laufPose(4)});djFigur(W/2+196+OX*.4,gy);
 // Raum-Code in vier Feldern
 for(let i=0;i<4;i++){const x=W/2-82+i*42;tafel(x,34,38,38,{c:J.err?'#c04050':GOLDF});txt(NET.code[i]||'',x+20,42,24,J.err?'#ffb0b0':'#fff2c0','center')}
 tafel(W/2-146,82,292,76);['Server erreichen','Raum '+NET.code+' finden','Lobby laden'].forEach((t,i)=>{const y=92+i*22,da=i<joS,jetzt=i===joS,bad=jetzt&&J.err,c=da?'#7dff9a':bad?'#ff7070':jetzt?GOLDF:'#5a7482';
  circ(ctx,W/2-128,y+4,7,c);if(da){Lp(ctx,{x:W/2-131.5,y:y+4},{x:W/2-129,y:y+7},1.8,'#08120c');Lp(ctx,{x:W/2-129,y:y+7},{x:W/2-124.5,y:y+1},1.8,'#08120c')}else txt(bad?'X':String(i+1),W/2-127.5,y,8,'#0c0c0c','center',null);
  txt(t,W/2-112,y,8,da||jetzt?'#ffffff':'#7a94a2');txt(da?'OK':bad?'FEHLER':jetzt?'.'.repeat(1+(tick/20|0)%3):'',W/2+136,y,8,c,'right')});
 if(J.err){tafel(W/2-160,166,320,40,{c:'#c04050',ecke:'#c04050',bg:'rgba(40,8,14,.9)'});txt(J.hilfe[0],W/2,174,8,'#ffd0d0','center');txt(J.hilfe[1],W/2,189,8,'#ffffff','center');btn(JB[0],222,98,22,'NOCHMAL',true);btn(JB[1],222,98,22,'NEUER CODE',false);btn(JB[2],222,98,22,'ABBRECHEN',false)}
 else{txt('Das dauert nur ein paar Sekunden.',W/2,176,8,'#d8e8ee','center');txt('Klappt es nicht: VPN ausschalten.',W/2,192,8,'#a8c4d0','center');btn(W/2-60,222,120,22,'ABBRECHEN',false);djZeile(W/2-200,254)}}

// ---------------------------------------------------------- LOBBY-BUEHNE: alle, die schon gewaehlt haben
const PLY=190,PLH=56;   // Wellen und Duell online: drei Plaetze nebeneinander, oben der Held, unten sein Schild. 3 gegen 3 und Showdown: wartelobby.js
const PLATZ=s=>{const n=3,e=Math.min(OX,48),w=Math.min(150,(468+2*e-(n-1)*4)/n),x=W/2-(n*w+(n-1)*4)/2+s*(w+4);return[x,PLY,w,PLH]};
const TEILB=s=>{const[x,y,w]=PLATZ(s);return[x+3,y+33,w-6,21]};   // freier Platz: teilen
const freieSlots=()=>sel.ctrl==='online'?lobbySlots().filter(s=>s&&!sel.present[s]):[];
function buehneText(){const host=NET.role==='host',da=PLAETZE.filter(s=>sel.present[s]),off=da.filter(s=>!sel.lock[s]),n=da.length;
 if(off.length)return['WARTE AUF '+NAME.reihe(off),off.includes(mySlot())?'Waehle deinen Helden und tippe BEREIT.':off.length>1?'Sie waehlen noch ihren Helden.':'Dieser Spieler waehlt noch seinen Helden.',0];
 if(sel.gm==='duel'&&n<2)return['WARTE AUF EINEN GEGNER','Teile den Code '+NET.code+' oder schick den Link.',0];
 if(sel.gm==='duel'&&n>2)return['DUELL GEHT NUR ZU ZWEIT',host?'Waehle unten ein anderes Spiel.':'Der Host muss das Spiel wechseln.',0];
 if(host)return n<3?['DU KANNST STARTEN','Oder warte: noch '+(3-n)+(n===2?' Platz frei.':' Plaetze frei.'),1]:['ALLE BEREIT: TIPPE START','Danach waehlst du die Karte.',1];
 return['ALLE BEREIT: DER HOST STARTET','Du musst nichts tun.',1]}
// Welche Helden auf der 3D-Buehne stehen (SEL3 in lobby.js). reihe(L,Groesse,Boden)
function buehneHelden(reihe){if(WARTE.an())return WARTE.helden(reihe);if(sel.ctrl==='online'){return reihe(PLAETZE.filter(s=>s<3&&sel.present[s]).map(s=>{const[x,,w]=PLATZ(s),lo=sel.lock[s];return{id:'p'+s,ci:sel.c[s],x:x+w/2,al:lo?1:.5,lo:lo?sel.lt[s]||0:null,c:PCOL[s]}}),1.6,184)}
 const S=lobbySlots();if(S.length===1)return reihe([{id:'ich',ci:sel.c[0],x:W/2,lo:sel.lt[0]||0,c:PCOL[0]}],2.3,232);
 return reihe(S.filter(s=>sel.lock[s]).map(s=>({id:s?'p1':'ich',ci:sel.c[s],x:W/2+(s?104:-104),a:s?Math.PI-.75:.75,lo:sel.lt[s]||0,c:PCOL[s]})),2.05,230)}
// Schild unter dem Helden: Name, Held, Stand und der eigene Knopf
function platzSchild(s,pu){const[x,y,w,h]=PLATZ(s),cx=x+w/2,da=sel.present[s],lo=sel.lock[s],c=PCOL[s];
 if(!da){ST.tafel(x,y,w,h,{c:'#33505e',bg:'rgba(4,10,18,.74)'});ctx.save();ctx.globalAlpha=.22+.12*pu;circ(ctx,cx,134,8,'#9fe8ff');ctx.fillStyle='#9fe8ff';ctx.beginPath();ctx.arc(cx,166,18,Math.PI,0);ctx.fill();ctx.restore();
  ANZ.zeile('PLATZ '+(s+1)+' FREI',cx,y+6,w-6,'#c4e4f0');ANZ.zeile('CODE '+NET.code,cx,y+19,w-6,'#fff2c0');ST.knopf(...TEILB(s),'TEILEN',{art:'an',g:8});return}
 const ci=sel.c[s];if(!SEL3.da&&!dreiWartet()){const gy=184;ctx.save();ctx.beginPath();ctx.rect(x,88,w,102);ctx.clip();ell(ctx,cx,gy+1,34,5,lo?'rgba(255,215,120,.22)':'rgba(0,0,0,.4)');if(lo)drawWaitChar(ci,cx-4,gy,tick-(sel.lt[s]||0),passK(ci,70,1.15));else figur(ci,cx,gy,1,70,{alpha:.45});ctx.restore()}
 ST.tafel(x,y,w,h,{c,bg:'rgba(5,13,23,.86)',lw:s===mySlot()?2:1.2});{const du=s===mySlot();if(!s||du)ST.marke(s?'DU':du?'DU - HOST':'HOST',cx,y-11,{al:'center',g:6,c:GOLDF})}
 ANZ.zeile(slotLabel(s),cx,y+4,w-6,PCOL[s]);ANZ.zeile(CHARS[ci].short,cx,y+14,w-6,'#ffffff');ANZ.zeile(lo?'BEREIT':'WAEHLT',cx,y+24,w-6,lo?'#7dff9a':tick%40<28?'#ffd060':'#a88a40');
 if(sel.gm==='waves')ANZ.zeile(recTxt(recFor(s,sel.diff)),cx,y+41,w-6,'#e0b860');else if(sel.evoOn)ANZ.zeile(sel.es[s]?'FORM '+EVB.lab[sel.es[s]]:'NORMALE FORM',cx,y+41,w-6,'#c080ff')}
function drawStage(){if(sel.ctrl!=='online')return drawAufmarsch();const[t,u,ok]=buehneText(),pu=.5+.5*Math.sin(tick*.1);
 ST.tafel(W/2-180,61,360,26,{c:ok?'#4fc878':'#b08a3a',bg:ok?`rgba(18,64,36,${.8+.1*pu})`:`rgba(54,38,12,${.8+.1*pu})`});ANZ.zeile(t,W/2,65,350,ok?'#a8ffc0':'#ffe9a0');ANZ.zeile(u,W/2,76,350,'#ffffff');
 for(const s of PLAETZE)if(s<3)platzSchild(s,pu)}
// "Gleich geht es los" (solo, Bots, CPU, zu zweit am Geraet): der Held jubelt, im Duell stehen sich zwei gegenueber
function drawAufmarsch(){const gy=230,S=lobbySlots(),solo=S.length===1,voll=S.every(s=>sel.lock[s]);
 S.forEach(s=>{const f=s?-1:1,X=solo?W/2:W/2+(s?104:-104),lo=sel.lock[s],ci=sel.c[s];if(SEL3.da&&lo)return;const k=passK(ci,solo?108:92,1.9);ell(ctx,X,gy+1,44,7,'rgba(0,0,0,.4)');if(!lo){drawFighter(ctx,CHARS[ci],X,gy,f,poseOf({act:'idle',at:tick,ground:true,ci}),k,{alpha:.5});return}ctx.save();ctx.translate(X,0);ctx.scale(f,1);drawWaitChar(ci,0,gy,tick-(sel.lt[s]||0),k);ctx.restore()});
 const b=solo?CHARS[sel.c[0]].short:voll?'GLEICH GEHT ES LOS':'DIE CPU WAEHLT';ST.gross(b,W/2,66,16,solo?'#fff6d8':ST.F.gold);if(voll)ST.balken(W/2-90,88,180,5,sel.st/70,'#ffc93a');if(solo)txt('GLEICH GEHT ES LOS',W/2,98,8,'#ffe9a0','center');
 if(!solo){ST.gross('VS',W/2,146,24);S.forEach(s=>{const X=s?W/2+104:W/2-104;ST.marke(slotLabel(s)+' - '+CHARS[sel.c[s]].short,X,98,{al:'center',c:'#ffffff',rand:PCOL[s]})})}}

// ---------------------------------------------------------- KARTENFOTOS: echte Bilder aus dem Spiel (karten/<id>.webp, hohe Grafik, herausgezoomt). Fuer Ladebild und Wartelobby
// da(nr) = fertig geladenes Bild oder null, mal = fuellt ein Feld (z = wie nah heran), waehrend des Ladens bleibt das Feld dunkel
const KFOTO=(()=>{const L=new Map();
 function da(nr){const m=K3D.MAPS[nr|0];if(!m||typeof Image==='undefined')return null;let b=L.get(m.id);if(!b){b=new Image();L.set(m.id,b);b.src='karten/'+m.id+'.webp'}return b.complete&&b.naturalWidth?b:null}
 function mal(nr,x,y,w,h,z=1,px=.5){const b=da(nr);if(!b)return false;const f=Math.min(b.naturalWidth/w,b.naturalHeight/h)/z,bw=w*f,bh=h*f;ctx.imageSmoothingEnabled=true;ctx.drawImage(b,(b.naturalWidth-bw)*px,(b.naturalHeight-bh)/2,bw,bh,x,y,w,h);return true}
 return{da,mal}})();

// ---------------------------------------------------------- 3D-LADEBILD: u = Fortschritt 0..1, acc = Akzentfarbe der Welt. Das Kartenfoto fuellt das ganze Bild und zieht langsam vorbei
// Bleibt leicht: ein fertiges Bild, wenige Flaechen. Nebenher wird die 3D-Welt gebaut.
let ladeT=-9;   // zuletzt gemalt: solange bleiben die Daumenknoepfe weg (schluss.js)
function drawLade3D(V,u,acc){ladeT=tick;const MP=K3D.MAPS[V.map3d|0]||K3D.MAPS[0];
 if(KFOTO.mal(V.map3d,-OX,0,CW,H,1.12,.5+.5*Math.sin(tick*.004))){for(const[y,h,a,b]of[[0,96,.82,0],[H-150,150,0,.92]]){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(2,8,16,${a})`);g.addColorStop(1,`rgba(2,8,16,${b})`);ctx.fillStyle=g;ctx.fillRect(-OX,y,CW,h)}}else weltBild(V.world,.6);
 ST.gross(MP.n,W/2,28,16);txt(MP.d,W/2,50,8,'#ffffff','center');
 const by=202;balken(W/2-110,by,220,6,u,acc);txt('KARTE WIRD AUFGEBAUT '+Math.round(u*100)+'%',W/2,by+12,8,'#ffffff','center');
 tafel(W/2-230,by+28,460,30);txt('TIPP',W/2-220,by+39,8,'#ffd040');const L=wrap(tipp([...(V.duo?['duo']:TIPPS[V.am]?[V.am]:[]),'hoch','arena'],tick/280|0),50);L.slice(0,2).forEach((l,i)=>txt(l,W/2-178,by+(L.length>1?34:39)+i*11,8,'#ffffff'));
 drawExit()}

// ---------------------------------------------------------- PAUSE ZWISCHEN DEN WELLEN: Tafel rechts oben an der Wand, der Boden bleibt frei
function drawPause(V){const P=V.P.filter(p=>p&&!p.gone),off=P.filter(p=>wahlOffen(p)),rest=Math.max(0,V.bt-V.pt),n=V.wave+1,boss=n%5===0,x=W-236,y=54,w=232,h=57;
 tafel(x,y,w,h,{c:boss?'#ff5040':'#2a4a5a',ecke:boss?'#ff5040':'#b08a3a',bg:'rgba(4,12,22,.86)'});
 txt('NAECHSTE: WELLE '+n,x+8,y+6,8,'#ffffff');txt(rest>0?Math.ceil(rest/60)+'s':'JETZT',x+w-8,y+6,8,GOLDF,'right');
 ANZ.zeile(off.length?'WARTE AUF '+NAME.reihe(off.map(p=>p.slot)):boss?'BOSS: '+MT[REISE.boss(V.world||0,n)].sn:rest>30?'Jetzt kannst du bauen.':'Macht euch bereit!',x+8,y+19,w-16,off.length?'#ffd060':boss?(tick%30<20?'#ff7060':'#ffb0a0'):'#a8c4d0','left');
 PAUSW.knoepfe();ctx.fillStyle=boss?'#ff7050':GOLDF;ctx.fillRect(x+1,y+h-3,(w-2)*clamp(rest/Math.max(1,off.length?BREAK:720),0,1),2);RUHE.hinweise(V,x,y+h+3,w)}

// ---------------------------------------------------------- 3 GEGEN 3: BESIEGT, WARTEN AUF DIE RUECKKEHR
// Kleine Leiste unten in der Mitte: links der Gegner in Pose, daneben sein Name, rechts die Sekunden bis zur Rueckkehr. Das Feld bleibt frei
function drawKO(V,me){if(!HUDKO.look())return drawKO0(V,me);const ges=V.duo?SHOWDOWN.WIEDER:REGEL.rsp,t=ges-me.rsp,w=HUDKO.wer(V,me);
 HUDKO.ko({bild:HUDKO.bild(V,me,t),t,q:clamp(me.rsp/ges,0,1),sek:Math.max(1,Math.ceil(me.rsp/60)),titel:w.k||V.am!=='ffa'?'BESIEGT VON':'BESIEGT',name:w.name,nf:w.nf,unten:w.k&&!w.k.bot?CHARS[w.k.ci].short:''})}
function drawKO0(V,me){const ges=V.duo?SHOWDOWN.WIEDER:REGEL.rsp,q=clamp(me.rsp/ges,0,1),t=ges-me.rsp,w=196,h=36,x=W/2-w/2,y=H-h-5,m=me.wm,k=m&&V.P[m[0]],c=k?arCol(k):'#ffa060',cx=x+w-20,cy=y+h/2;
 tafel(x,y,w,h,{c:'#a03040',ecke:'#ff6060',bg:'rgba(28,6,12,.86)'});
 ctx.save();ctx.beginPath();ctx.rect(x+2,y-16,52,h+14);ctx.clip();
 if(k&&WUCHT.bild(k,x+2,y-13,52,h+12,t));   // Kopf und Schultern im neuen Look (arena_wucht.js)
 else if(k)drawFighter(ctx,lookC(k.ci,k.evo),x+26,y+h-3,1,WOMIT.pose(k.ci,m[1],t),passK(k.ci,44),{shadow:false,gy:y+h-3});
 else if(V.am==='ffa'){for(const[a,b,r]of[[19,17,8],[32,14,9],[26,24,10]])circ(ctx,x+a,y+b+Math.sin(tick*.06+a),r,RUNDEN.C);for(const[a,b,r]of[[18,15,3.5],[30,11,4],[25,21,4]])circ(ctx,x+a,y+b,r,'#e0a0ff')}   // im Gift gefallen: im SHOWDOWN gibt es keine Faesser
 else{ctx.translate(x+26,y+20);ctx.fillStyle=OUT;ctx.fillRect(-9,-13,18,27);ctx.fillStyle='#a8542a';ctx.fillRect(-7.5,-11.5,15,24);ctx.fillStyle='#3a2a20';for(const v of[-7,0,7])ctx.fillRect(-7.5,v-1,15,2)}
 ctx.restore();if(k&&!k.bot){ANZ.zeile('VON '+NAME.von(k.slot),x+58,y+8,w-102,c,'left');ANZ.zeile(CHARS[k.ci].short,x+58,y+20,w-102,'#c8b0b0','left',6)}else ANZ.zeile(k?'VON '+CHARS[k.ci].short:V.am==='ffa'?'IM GIFT':'FASS',x+58,y+h/2-4,w-102,c,'left');
 ctx.strokeStyle='#3a1018';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,12,0,7);ctx.stroke();ctx.strokeStyle='#ff6060';ctx.beginPath();ctx.arc(cx,cy,12,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-q));ctx.stroke();txt(String(Math.max(1,Math.ceil(me.rsp/60))),cx+.5,cy-4,8,'#ffffff','center')}

// ---------------------------------------------------------- 3 GEGEN 3: ERGEBNIS
function arOver(){const V=Wv,me=V.P[mySlot()],ffa=V.am==='ffa',un=V.win===-2,drei=SCHLUSS.arena(V);
 const t=un?'UNENTSCHIEDEN':ffa?(V.duo?V.P.filter(p=>p.team===V.win).map(p=>arName(p)).join(' UND ')+' GEWINNEN!':me&&me.team===V.win?'DU GEWINNST!':arName(SHOWDOWN.sieger(V))+' GEWINNT!'):'TEAM '+TNM[V.win]+' GEWINNT!',c=un?GOLDF:ffa?arCol(SHOWDOWN.sieger(V)):TCOL[V.win],won=me&&V.win===me.team;
 ST.gross(un?'UNENTSCHIEDEN':won?'SIEG!':ffa&&me?'PLATZ '+me.pl+' VON '+SHOWDOWN.anzahl(V):'NIEDERLAGE',W/2,18,EHRUNG.offen(V)?24:16,un?GOLDF:won?'#ffe070':ffa&&me&&me.pl<=5?'#c8e8ff':'#ff8a8a');if(!un)ANZ.zeile(t,W/2,EHRUNG.offen(V)?46:38,300,c);if(EHRUNG.offen(V))return EHRUNG.karten(V);
 let rows=V.P.filter(Boolean).slice().sort((a,b)=>ffa?a.pl-b.pl||a.team-b.team||b.kills-a.kills:a.team-b.team||b.kills-a.kills);if(ffa){const vor=rows;rows=rows.slice(0,6);if(me&&!rows.includes(me)){rows[5]=me;const q=SHOWDOWN.partner(me);if(q){rows[4]=me;rows[5]=q}}}   // SHOWDOWN: die ersten sechs Plaetze, der eigene ist immer dabei
 const gew=V.P.filter(p=>p&&(un||p.team===V.win)).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a))[0];   // wie bei den Auszeichnungen
 // Bester des Siegerteams auf dem Podest
 if(gew){const X=W/2-182-OX*.3,gy=184;if(!drei){ctx.save();ctx.beginPath();ctx.rect(X-60-OX*.2,50,122+OX*.35,145);ctx.clip();SIEGER.zeichne({w:V.world||0,ci:gew.ci,x:X,y:gy,gr:104,t:Math.min(V.pt,9999)});ctx.restore()}ST.marke('SIEGER',X,200,{al:'center',c:GOLDF});ANZ.zeile(arName(gew),X,217,112,arCol(gew));if(!gew.bot)ANZ.zeile(CHARS[gew.ci].short,X,229,112,'#c8dce6','center',6)}
 const x=W/2-118+OX*.15,R=x+350;ST.tafel(x-6,50,362,188,{bg:'rgba(5,13,23,.72)'});txt('SPIELER',x+16,56,8,'#8aa4b0');txt(ffa?'K.O.':'KILLS',x+146,56,8,'#8aa4b0','center');txt(ffa?'PLATZ':'TODE',x+192,56,8,'#8aa4b0','center');txt(ffa?'LEVEL':'ASSISTS',x+243,56,8,'#8aa4b0','center');txt('SCHADEN',R-6,56,8,'#8aa4b0','right');ctx.fillStyle='#b08a3a';ctx.fillRect(x,66,350,1);
 rows.forEach((p,i)=>{const y=71+i*23;ctx.fillStyle=p===me?'rgba(240,208,128,.24)':'rgba(16,38,54,.8)';ST.rund(x,y,350,21,3);ctx.fill();ctx.fillStyle=arCol(p);ctx.fillRect(x,y+1,3,19);
  txt(arName(p),x+16,y+2,8,'#ffffff');txt(p.bot?'BOT':CHARS[p.ci].short,x+16,y+12,8,arCol(p));[[p.kills,146,'#ffd040'],[ffa?p.pl:p.deaths,192,ffa?'#ffffff':'#ff9090'],[ffa?(p.kw|0)+1:p.ast||0,243,ffa?'#8dffb0':'#9fe8ff']].forEach(([v,dx,col])=>txt(String(v),x+dx,y+7,8,col,'center'));txt(fmt(p.dmg),R-6,y+7,8,'#bfe8ff','right')});
 const u=clamp(V.pt/ARENDE,0,1);txt((NET.role==='none'?'ZURUECK INS MENUE IN ':'ZURUECK IN DIE LOBBY IN ')+Math.max(1,Math.ceil((ARENDE-V.pt)/60)),W/2,243,8,'#ffffff','center');ST.balken(W/2-110,256,220,5,1-u,GOLDF)}

// ---------------------------------------------------------- WELLEN: ERGEBNIS + MVP
const SB=[[170,244,140,22],[322,244,110,22]];   // Knoepfe NOCHMAL und MENUE
const SBT=[[168,244,108,22],[282,244,100,22],[388,244,88,22]];   // nach einem Sieg: WEITER, NOCHMAL, MENUE
const thronSieg=()=>!!(Wv&&Wv.over&&Wv.over.sieg);
function stepStats(){statT++;if(statT===1)checkRecord();const host=NET.role!=='guest',sg=thronSieg(),[bn,bm]=sg?[SBT[1],SBT[2]]:SB,ok=statT>60&&anyP(['Enter','KeyF','Space']);
 if(sg&&host&&(clickR(...SBT[0])||ok)){sfx('select');REISE.weiter();return}
 if(host&&(clickR(...bn)||ok)){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else{sel.lock=keiner();ZULETZT.merk();ZULETZT.los()}return}   // allein geht es sofort wieder los
 if(clickR(...bm)||anyP(['Escape']))zurAuswahl()}
function drawStats(){const o=Wv&&Wv.over;if(!o){scene='menu';return}const df=o.df??1,wd=o.wd||0;
 const mv=o.rows.find(r=>r.s===o.mvp)||o.rows[0],X=W/2-156-OX*.3,drei=SCHLUSS.wellen(o,mv,X,()=>{ctx.drawImage(ARNS[wd],-90,0);arenaFX();ctx.fillStyle='rgba(2,8,16,.74)';ctx.fillRect(-OX,0,CW,H)});
 ST.gross(o.sieg?'DER THRON IST EROBERT':'GAME OVER',W/2,o.sieg?9:5,o.sieg?16:24,o.sieg?GOLDF:'#ff7a7a');txt('WELLE '+o.wave+(o.sieg?' GESCHAFFT  -  ':' ERREICHT  -  ')+DIFF[df].n+'  -  '+WORLDS[wd].n,W/2,34,8,'#ffffff','center');
 if(statT>15){const r=REC[df];txt(newRec?'NEUER REKORD!':'DEIN REKORD: '+(r?'WELLE '+r.wave+' MIT '+CHARS[r.ci].short:'-'),W/2,46,8,newRec?(tick%30<20?'#ffd040':'#ff9a20'):'#c8a050','center')}
 const C=lookC(mv.ci,mv.evo),gy=204,k=passK(mv.ci,92,1.6),pop=Math.min(1,statT/40);
 if(drei);else if(o.sieg){ctx.save();ctx.beginPath();ctx.rect(-OX,56,164+OX,164);ctx.clip();SIEGER.zeichne({w:wd,ci:mv.ci,C,x:X,y:gy,gr:136,t:statT});ctx.restore()}
 else{const g=ctx.createRadialGradient(X,150,4,X,150,74);g.addColorStop(0,'rgba(255,210,80,.38)');g.addColorStop(1,'rgba(255,210,80,0)');ctx.fillStyle=g;ctx.fillRect(X-74,76,148,148);ctx.fillStyle='#3a2a10';ctx.fillRect(X-46,gy,92,12);ctx.fillStyle='#b08a3a';ctx.fillRect(X-46,gy,92,2);
 drawFighter(ctx,C,X,gy,1,poseOf({act:'idle',at:tick,ground:true,ci:mv.ci}),k,{shadow:true,gy});if(statT>30)drawCrown(X,82-(1-pop)*20+Math.sin(tick*.08)*2,1.6)}
 ST.gross('MVP',X,216,16,'#ffd040');ANZ.zeile(NAME.von(mv.s),X,237,130,PCOL[mv.s]);ANZ.zeile(C.short,X,249,130,'#c8dce6','center',6);
 const x0=168;ST.tafel(x0,58,308,124,{});[['SPIELER',176,'left'],['SCHADEN',322,'right'],['KILLS',368,'right'],['GOLD',418,'right'],['TURM',468,'right']].forEach(([l,x,a])=>txt(l,x,68,8,'#8aa4b0',a));ctx.fillStyle='#b08a3a';ctx.fillRect(176,79,292,1);
 const prog=Math.min(1,statT/70);
 o.rows.slice().sort((a,b)=>b.dmg-a.dmg).forEach((r,i)=>{const y=86+i*31;ctx.fillStyle=r.s===o.mvp?'rgba(255,210,80,.15)':'rgba(255,255,255,.04)';ctx.fillRect(171,y-2,302,28);ctx.fillStyle=PCOL[r.s];ctx.fillRect(171,y-2,3,28);
  ANZ.zeile(NAME.von(r.s),180,y+2,98,'#ffffff','left');ANZ.zeile(CHARS[r.ci].short+' LV'+(r.lvl||1),180,y+14,122,PCOL[r.s],'left');txt('REKORD '+recTxt(recFor(r.s,df)),468,y+14,8,'#c8a050','right');
  txt(fmt(r.dmg*prog),322,y+2,8,'#ffd040','right');txt(String(Math.round(r.kills*prog)),368,y+2,8,'#ffffff','right');txt(String(Math.round(r.coins*prog)),418,y+2,8,'#ffd040','right');txt(String(r.tw),468,y+2,8,'#ffffff','right')});
 const host=NET.role!=='guest';POKALE.ende(x0,187,308);if(!host)txt('WARTE AUF DEN HOST'+'.'.repeat((tick/20|0)%4),x0+4,251,8,GOLDF);
 const raus=NET.role==='none'?'MENUE':'AUSWAHL';if(o.sieg){if(host){ST.knopf(...SBT[0],'WEITER',{art:'gold',g:8});btn(...SBT[1],'NOCHMAL',false)}btn(...SBT[2],raus,false)}else{if(host)ST.knopf(...SB[0],'NOCHMAL',{art:'gold',g:8});btn(...SB[1],raus,false)}}
