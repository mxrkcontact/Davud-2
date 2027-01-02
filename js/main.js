// Fallen Thrones - Hauptschleife
// ---------------------------------------------------------- HAUPTSCHLEIFE
function step(){
 if(PAUSE.step())return;   // Pause oder Countdown: das Spiel steht
 sfxCount=0;RUNDE.takt();
 for(const b of bubbles){b.y+=b.vy;if(b.y<-4){b.y=H+4;b.x=Math.random()*660-90}}
 // Abgelaufenes wird in derselben Liste ausgeraeumt (gleiche Reihenfolge wie filter), so entsteht pro Bild kein neuer Speichermuell
 {let j=0;for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l--;if(p.g>0&&p.y>=p.gy){p.y=p.gy;p.vx=0;p.vy=0}if(p.l>0)parts[j++]=p}parts.length=j;
  if(j>700){parts.copyWithin(0,j-700);parts.length=700}}
 {let j=0;for(const t of texts){t.y-=.45;t.l--;if(t.l>0)texts[j++]=t}texts.length=j;if(j>60){texts.copyWithin(0,j-60);texts.length=60}}
 {let j=0;for(const f of fxs){f.l--;if(f.l>0)fxs[j++]=f}fxs.length=j}
 if(shake>0)shake=Math.max(0,shake-.5);
 if(scene==='waves'&&Wv&&tick%3===0)for(const p of Wv.P)if(p&&!p.gone&&!p.down&&vis(p,'aura')>0){const a=Math.random()*6.28;parts.push({x:p.x+Math.cos(a)*15,y:p.y+Math.sin(a)*7,vx:rnd(-.2,.2),vy:rnd(-.9,-.4),l:rnd(14,24),c:Math.random()<.5?'#ff8a30':'#ffd060',s:1,g:-.01,gy:999})}
 MUS.want=musikWunsch();
 if(scene==='menu'){if(!VOLLB.step())stepMenu()}else if(scene==='controls')stepControls();else if(scene==='online')stepOnline();else if(scene==='joining')stepJoining();
 else if(scene==='select'){FAECHER.schritt();stepSelect()}else if(scene==='fight'&&G)stepFight();else if(scene==='waves'&&Wv)stepWaves();else if(scene==='arena'&&Wv){if(A3D.ohne()&&(mouse.click||anyP(['Enter','Escape']))){mouse.click=false;arEnd()}else if(A3D.raus()){sfx('select');quitToMenu()}else if(A3D.steht()){if(A3D.wartet())exitCheck()}else stepArena()}else if(scene==='stats')stepStats();   // wartet: die Karte baut noch, nur die Pause geht
}
function touchOverlay(){
 if(scene==='fight'&&G&&!(mode==='guest'&&NET.spect)){const F=G.F[mode==='guest'?1:0];drawTouch(id=>id==='special'?1-F.cd/CHARS[F.ci].cd:id==='ult'?F.ult/100:1)}
 else if(scene==='arena'&&Wv&&Wv.phase!=='over'&&!A3D.steht()){const me=Wv.P[mySlot()];if(me&&!me.down)drawTouch(id=>id==='ulti'?AU.ladung(me):id==='special'?1-me.cd/Math.max(1,me.cdm):id==='ult'?1-(me.cd2||0)/Math.max(1,me.cd2m||1):id==='dash'?1-me.dcd/AH.PAUSE:id==='build'?(me.item?1:.001):id==='heavy'&&me.lad>0?me.lad:1)}
 else if(scene==='waves'&&Wv&&!overlayUp()){const me=Wv.P[mySlot()];if(me&&!me.down&&!me.gone)drawTouch(id=>id==='special'?1-me.cd/Math.max(1,me.cdm):id==='dash'?1-me.dcd/60:id==='heavy'&&me.lad>0?me.lad:id==='ult'?1-(me.cd2||0)/Math.max(1,me.cd2m||1):id==='build'?(me.coins>=30?1:.001):id.length===2&&id[0]==='b'?(me.coins>=TWD[TWK[+id[1]]].c?1:.001):1)}}
function draw(){if(typeof hdFrame==='function')hdFrame();else{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,CW,H);ctx.setTransform(1,0,0,1,OX,0)}
 if(scene==='menu'){drawMenu();VOLLB.draw()}else if(scene==='controls')drawControls();else if(scene==='online')drawOnline();else if(scene==='joining')drawJoining();
 else if(scene==='select')drawSelect();else if(scene==='fight'&&G)drawFight();else if(scene==='waves'&&Wv)drawWaves();else if(scene==='arena'&&Wv)drawArena();else if(scene==='stats')drawStats();
 touchOverlay();PAUSE.draw();LEITUNG.draw()}
// Fester Takt von 60 Schritten je Sekunde. Liegt ein Bild nur knapp neben 1/60 Sekunde (Schwanken der Bildschirm-Uhr), zaehlt es als genau ein Schritt:
// sonst kommen abwechselnd 0 und 2 Schritte, und das Bild stockt. Ohne neuen Schritt (Bildschirme mit 90 oder 120 Hz) wird nicht neu gemalt, das Bild ist ja gleich.
// Seit dem Tempo-Umbau: laeuft der Bildschirm mit rund 60 oder 30 Bildern (mD = geglaettete Bilddauer), bekommt JEDES Bild gleich viele ganze Schritte. Schwankt die Uhr um ein paar ms, wartet der Rest in acc,
// erst wenn ein ganzer Schritt zusammenkommt, wird er ausgeglichen. In der Summe laeuft das Spiel genau so schnell wie die echte Zeit.
// Ausnahme: steht die 3D-Buehne (Hauptmenue, Heldenwahl, Siegerbild), wird jedes Bild gemalt, mit Zwischenbildern nach SCHRITTF (0..1 = wie weit die Zeit schon zum naechsten Schritt ist)
let last=performance.now(),acc=0,mD=1000/60,gemalt=false,SCHRITTF=1;const DT=1000/60;
function frame(now){let d=Math.min(100,now-last);last=now;mD+=(Math.min(d,40)-mD)*.05;const takt60=mD>14&&d>8;let n;
 if(takt60){n=Math.max(1,Math.round(d/DT));acc+=d-n*DT;if(acc>DT){n++;acc-=DT}else if(acc<-DT){n--;acc+=DT}}
 else{acc=Math.max(0,acc)+d;n=0;while(acc>=DT-1e-6){acc-=DT;n++}}
 for(let i=0;i<n;i++){try{step()}catch(e){console.error(e);RUNDE.fehler()}if(!PAUSE.steht())tick++;pressed.clear();mouse.click=false;mouse.moved=false}
 const weich=typeof B3D!=='undefined'&&B3D.an&&!PAUSE.steht();if(n||!gemalt||weich){gemalt=true;SCHRITTF=weich&&!takt60?Math.max(0,Math.min(1,acc/DT)):1;try{draw()}catch(e){console.error(e)}}requestAnimationFrame(frame)}
requestAnimationFrame(frame);
NAME.start();   // beim ersten Mal: Usernamen waehlen
// Erst wenn alle Skripte da sind: nach main.js kommen noch viele, auf langsamem Netz fehlten sie sonst. alt: Safari hat die Seite des Hosts neu geladen
{const q=new URLSearchParams(location.search).get('raum'),alt=LEITUNG.merk.da(),los=()=>setTimeout(()=>{if(alt){hostRoom(alt);say('Dein Raum ist wieder offen')}else joinRoom(q)},300);
 if(alt||q){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',los);else los()}}
