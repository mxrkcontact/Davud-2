// Fallen Thrones - Menues und Lobby / Heldenwahl
// ---------------------------------------------------------- MENUES
let scene='menu',mi=0;   // Startbildschirm, Online-Party und Steuerung: menue.js, Beitreten: warten.js

// ---------------------------------------------------------- LOBBY / HELDENWAHL
let sel=null;
const PBS=[0,1,2].map(()=>({l:0,j:0,r:0,d:0,br:0,air:0}));
function mkPrev(ci){return{ci,act:'idle',at:0,mv:null,ground:true,demo:0}}
const mySlot=()=>NET.role==='guest'?NET.slot:0;
const keiner=()=>PLAETZE.map(()=>false);
function openLobby(ctrl,keep){
 scene='select';G=null;parts=[];texts=[];fxs=[];
 if(keep&&sel&&sel.ctrl===ctrl){sel.lock=keiner();sel.st=0;sel.wsel=false;sel.cpu=0;sel.mine=0;sel.desc=sel.c[ctrl==='online'?mySlot():0];if(NET.role==='host')broadcastLobby();if(NET.role==='guest')sendHost({t:'rec',r:REC});return}
 const c=[0,ctrl==='cpu'?5:1,2,3,4,5];
 sel={ctrl,gm:ctrl==='bots'?'arena':ctrl==='cpu'||ctrl==='local'?'duel':'waves',am:3,tm:[0,1,0,1,0,1],duo:false,du:[0,0,1,1,2,2],present:PLAETZE.map(s=>!s||s===1&&(ctrl==='cpu'||ctrl==='local')),c,lock:keiner(),pv:c.map(mkPrev),desc:0,st:0,cpu:0,mine:0,diff:1,lt:PLAETZE.map(()=>0),recs:PLAETZE.map(()=>null),ct:0,world:0,rnd:false,wsel:false,tab:-1,tt:0,v3:false,mp:0,evoOn:false,es:PLAETZE.map(()=>0),eb:PLAETZE.map(()=>[0,0,0,0])};
 if(k3an()&&K3D.webgl()&&NET.role!=='guest'){sel.v3=store.get('davud_ar3d')!=='0'}   // die Karte gehoert zur Welt, ein alter Wert in davud_armp zaehlt nicht mehr
 if(NET.role==='host')broadcastLobby();if(NET.role==='guest')sendHost({t:'rec',r:REC});
}
const NCH=()=>HWAHL.liste().length;
// HELDENREIHE = FAECHER unten: alle Helden in fester Reihenfolge (so, wie sie ins Spiel kamen, die legendaeren zuletzt), der gewaehlte ist gross, seine Nachbarn werden nach aussen kleiner
// Jeder Held hat seinen festen Platz, darum bleibt die Kachel beim Vergroessern unter dem Finger. Ueber die Reihe wischen waehlt der Reihe nach, ein Tipp auf den gewaehlten nimmt ihn
// da = der Faecher steht (nach BEREIT gehoert das Bild der Buehne). dy = so weit ruecken Tafel, Knoepfe und Buehne nach oben. ort(i) = [Groesse, x, y]
const FAECHER=(()=>{const GR=.95,SI=1.5,UNT=242;let g=null,gt=-1,zug=null,ziel=null,fest=false;
 const da=()=>!!sel&&!sel.wsel&&!stageMode(),dy=()=>da()?-45:0,wer=()=>sel.mS>0&&SBOT.leiste()?SBOT.wer(sel.mS):sel.c[pickerSide()];
 const mass=()=>{const n=HWAHL.liste().length,A=2*Math.min(W/2+OX-Math.max(6,RANDX+2),W/2+OX-Math.max(6,RANDR+2)),b=Math.min(.74,(A-106*GR)/(40*n-106));return{n,b,w:40*b,x:W/2-(n-1)*20*b}};
 const mitte=()=>{const z=HWAHL.platz(wer());if(g==null||tick-gt>20||tick<gt)g=z;else if(gt!==tick){g+=(z-g)*(1-Math.pow(.76,tick-gt));if(Math.abs(g-z)<.01)g=z}gt=tick;return g};
 function ort(i){if(!da())return[.01,-9999,-9999];const M=mass(),p=HWAHL.platz(i),d=p-mitte(),k=M.b+(GR-M.b)*Math.exp(-(d/SI)*(d/SI));return[k,M.x+p*M.w+53*(GR-M.b)*Math.tanh(1.18*d/SI)-18.5*k,UNT-42*k]}
 const trifft=(i,x,y)=>{const[k,X,Y]=ort(i);return x>=X-1&&x<X+37*k+1&&y>=Y-3&&y<UNT+4};
 function grund(){if(!da())return;const y=178,G=ctx.createLinearGradient(0,y,0,UNT+4);G.addColorStop(0,'rgba(3,9,17,0)');G.addColorStop(.5,'rgba(3,9,17,.55)');G.addColorStop(1,'rgba(3,9,17,.8)');ctx.fillStyle=G;ctx.fillRect(-OX,y,CW,H-y)}
 // Wischen: der Finger waehlt den Platz, ueber dem er steht. Auf dem gewaehlten Helden zaehlt der Tipp erst beim Loslassen, sonst naehme ihn jeder Wisch sofort
 const frei=()=>scene==='select'&&da()&&!sel.lock[pickerSide()]&&!SBOT.offen(),bei=x=>{if(trifft(wer(),x,UNT-4))return wer();const M=mass(),L=HWAHL.liste();return L[clamp(Math.round((x-M.x)/M.w),0,L.length-1)]};
 if(typeof cv!=='undefined'&&cv.addEventListener){cv.addEventListener('pointerdown',e=>{if(!frei())return;const p=cpos(e);fest=false;if(HWAHL.liste().some(i=>trifft(i,p.x,p.y)))zug={id:e.pointerId,x0:p.x,weg:false,ich:trifft(wer(),p.x,p.y)}});
  cv.addEventListener('pointermove',e=>{const z=zug;if(!z||z.id!==e.pointerId)return;const p=cpos(e);if(Math.abs(p.x-z.x0)>7)z.weg=true;if(z.weg)ziel=bei(p.x)});
  cv.addEventListener('pointerup',e=>{const z=zug;if(!z||z.id!==e.pointerId)return;zug=null;if(z.ich&&!z.weg)fest=true});cv.addEventListener('pointercancel',()=>{zug=null})}
 const tipp=i=>{const[k,x,y]=ort(i);mouse.x=x+18.5*k;mouse.y=y+21*k;mouse.click=true};
 function schritt(){if(!frei()){zug=ziel=null;fest=false;return}
  if(fest){fest=false;ziel=null;tipp(wer());return}
  if(zug&&zug.ich&&mouse.click&&trifft(wer(),mouse.x,mouse.y))mouse.click=false;
  if(ziel!=null){const i=ziel;ziel=null;if(i!==wer()&&!(sel.mS>0&&i===sel.c[0]))tipp(i)}}
 const malen=()=>{const w=wer(),L=HWAHL.liste();return[...L.filter(i=>i!==w),...L.filter(i=>i===w)]};   // der gewaehlte zuletzt, sein Rahmen liegt ueber den Nachbarn
 return{da,dy,ort,trifft,grund,schritt,wer,malen}})();
const KS=i=>FAECHER.ort(i)[0],PX=i=>FAECHER.ort(i)[1],PY=i=>FAECHER.ort(i)[2];
const RAUS_T='DIE RUNDE LAEUFT NOCH. BITTE WARTEN';   // Gast, der vor dem Ende zurueckgegangen ist (NET.raus)
function lobbySlots(){return sel.ctrl==='solo'||sel.ctrl==='bots'?[0]:sel.ctrl==='online'?PLAETZE.slice(0,maxPl()):[0,1]}
function slotLabel(s){if(s&&sel.ctrl==='cpu')return'CPU';if(s&&sel.ctrl==='local')return'SPIELER 2';return NAME.von(s)}
function setCur(side,i){if(sel.lock[side]||sel.c[side]===i)return;sel.c[side]=i;sel.ct=tick;sel.pv[side]=mkPrev(i);sel.desc=i;sfx('tick');syncPick(side)}
function lockCur(side,v=true){if(sel.lock[side]===v)return;sel.lock[side]=v;sfx(v?'select':'tick');if(v){const p=sel.pv[side];p.mv=getMove(p.ci,'special');p.act='special';p.at=0;sel.lt[side]=tick;charSfx(sel.c[side]);if(Math.random()<.55)djSay(DJ_LOCK[Math.random()*DJ_LOCK.length|0])}syncPick(side)}
function syncPick(side){if(NET.role==='guest'&&side===NET.slot){sel.mine=20;sendHost({t:'pick',c:sel.c[side],l:sel.lock[side],es:sel.es[side],eb:sel.eb[side],tm:sel.tm[side],du:sel.du[side]})}else if(NET.role==='host')broadcastLobby()}
// Team mit mehr als drei Spielern (0 blau, 1 rot), sonst -1. Wechseln darf jeder frei, damit zwei auch tauschen koennen; erst der Start verlangt 3 gegen 3
// SHOWDOWN ZU ZWEIT: sel.duo, sel.du = Wunschteam 0 bis 2 je Platz, hoechstens zwei Spieler je Team
const duoAn=()=>!!sel&&sel.gm==='arena'&&AMODES[sel.am].k==='ffa'&&!!sel.duo;
function zuVoll(){if(duoAn())return[0,1,2].findIndex(t=>PLAETZE.filter(s=>sel.present[s]&&sel.du[s]===t).length>2);if(sel.gm!=='arena'||AMODES[sel.am].k==='ffa')return-1;return[0,1].findIndex(t=>PLAETZE.filter(s=>sel.present[s]&&sel.tm[s]===t).length>3)}
function canStart(){const pr=PLAETZE.filter(s=>sel.present[s]);if(sel.gm==='duel'&&pr.length!==2||zuVoll()>=0||sel.srv&&pr.length>(SDLOB.an()?SDLOB.je()*2:4))return false;return pr.every(s=>sel.lock[s])}
// Wer im Kampf steht: die Besetzung der Wartelobby (wartelobby.js), genau wie dort gezeigt
// Entwicklung je Platz: Menschen waehlen, Bots wuerfeln. SHOWDOWN: gleiche Helden sehen gleich aus, sonst baut das Ladebild bis zu 20 statt 12 Figuren
function arEvo(c,hum){const M={},w=()=>Math.random()*2|0,ev=c.map((ci,s)=>hum[s]?AEVO.wahl(s):null);if(AMODES[sel.am].k!=='ffa')return ev.map(e=>e===null?w():e);
 ev.forEach((e,s)=>{if(e===0||e===1)M[c[s]]??=e});return ev.map((e,s)=>e===null?M[c[s]]??=w():e)}
function arCfg(){const{c,tm,hum,bt}=WARTE.besetzung();if(sel.srv)return{am:0,v3:true,mp:sel.world,wd:sel.world,df:sel.diff,c,tm,hum,ev:arEvo(c,hum),srv:{w:clamp(sel.world|0,0,3),df:sel.diff,bt}};   // SURVIVAL (survival.js)
 return{am:sel.am,...(duoAn()?{duo:1}:null),...(sel.v3?{v3:true,mp:sel.world}:null),wd:sel.world,df:sel.diff,c,tm,hum,ev:arEvo(c,hum)}}
function doStart(){if(sel.rnd)sel.world=Math.random()*4|0;   // ZUFALL: nur wer startet wuerfelt, alle bekommen dieselbe Karte
 if(sel.gm==='arena'){sel.wsel=false;const cfg=arCfg();if(NET.role==='host')sendAll({t:'start',gm:'arena',cfg});startArena(cfg);return}
 if(sel.gm==='waves'){sel.wsel=false;const c=sel.c.slice(0,3),pr=sel.present.slice(0,3);if(NET.role==='host')sendAll({t:'start',gm:'waves',c,pr,df:sel.diff,wd:sel.world});startWaves(c,pr,sel.diff,sel.world)}
 else{const opp=sel.ctrl==='online'?[1,2].find(s=>sel.present[s]):1;
  if(sel.evoOn&&sel.ctrl==='cpu'){sel.es[1]=sel.es[0];sel.eb[1]=[0,1,2,3].map(()=>Math.random()*2|0)}
  const ea=sel.evoOn?evoArr(0):null,eb=sel.evoOn?evoArr(opp):null;
  if(NET.role==='host'){sendAll({t:'start',gm:'duel',a:sel.c[0],b:sel.c[opp],opp,ea,eb,wd:sel.world});mode='host'}else mode=sel.ctrl;
  sel.wsel=false;startMatch(sel.c[0],sel.c[opp],ea,eb,sel.world);G.opp=opp}}
function backToLobby(){if(NET.role==='host'){sendAll({t:'sel'});openLobby('online',true)}else if(NET.role==='guest'){}else quitToMenu()}
function stepPrev(p){p.at++;
 if(p.act==='idle'&&p.at>45){const seq=['light','heavy','special'];p.mv=getMove(p.ci,seq[p.demo++%3]);p.act=p.mv.kind;p.at=0}
 else if(p.mv&&p.at>=p.mv.s+Math.min(p.mv.a,30)+p.mv.r+10){p.act='idle';p.mv=null;p.at=0}}
function shareRoom(){const url=location.origin+location.pathname+'?raum='+NET.code+HELDEN6.link;
 if(navigator.share)navigator.share({title:'Fallen Thrones',text:'Komm in meine Fallen-Thrones-Party! Code: '+NET.code,url}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>say('Link kopiert!')).catch(()=>say('Code: '+NET.code));}
// --- Daten fuer die Heldenvorschau
const STATS=[[3,3,3,4],[5,1,4,5],[5,2,4,4],[2,5,1,1],[3,3,5,3],[3,3,4,2],[3,4,3,2],[3,3,4,3],[3,3,5,3],[3,3,4,3],[2,5,3,1],[5,2,4,4]];
// ---------------------------------------------------------- ATTACKEN ERKLAERT: ein wahrer Satz je Attacke (hoechstens 78 Zeichen, zwei Zeilen). Wer eine Attacke aendert, aendert auch den Satz
// s1 Spezial und s2 Spezial 2 in Wellen und 3 gegen 3, u Ultimate im 3 gegen 3, d1 Spezial und du Ultimate im Duell, p Passiv im Duell, q Passiv sonst (passive.js; '' = wirkt nur im Duell)
const ERKL=[
 {s1:'Stuermt mit dem Schild vor und trifft jeden im Weg. Dabei trifft dich nichts.',s2:'Springt nach vorn. Die Landung trifft alle Gegner rundum mit Licht.',u:'Ein Riesenschwert faellt vom Himmel und trifft alle im Kreis.',d1:'Rammt mit dem Schild nach vorn. Kann nicht unterbrochen werden.',du:'Ein riesiges Schwert faellt vom Himmel auf den Gegner.',p:'Geblockte Treffer kosten dich kaum Leben.',q:'Dein Schild faengt alle paar Sekunden einen Treffer ganz ab.'},
 {s1:'Schlaegt auf den Boden. Trifft alle rundum und haelt sie kurz auf.',s2:'Wirft einen Felsen, der durch alle Gegner rollt und sie wegstoesst.',u:'Springt zum Gegner. Der Aufprall und eine zweite Welle treffen alle rundum.',d1:'Eine Schockwelle rollt ueber den Boden. Kann nicht unterbrochen werden.',du:'Riesensprung: Der Aufprall trifft alles am Boden. Springen hilft dagegen.',p:'Dein schwerer Schlag wird nicht unterbrochen.',q:'Dein schwerer Schlag wird nicht unterbrochen.'},
 {s1:'Wirbelt mit der Axt und trifft alle rundum mehrmals. Laufen geht dabei.',s2:'Die Kette trifft den ersten Gegner und zieht ihn zu dir. Bosse bleiben stehen.',u:'5 Sekunden Rausch: mehr Schaden, mehr Tempo, und Treffer heilen dich.',d1:'Wirbelt mit der Axt und trifft mehrmals nach beiden Seiten.',du:'7 Sekunden Rausch: mehr Schaden, mehr Tempo, und Treffer heilen dich.',p:'Mit wenig Leben (unter 35%) machst du 25% mehr Schaden.',q:'Mit wenig Leben (unter 35%) schlaegst du haerter zu.'},
 {s1:'Springt durch den Schatten zum naechsten Gegner und sticht hart zu.',s2:'Rauch verletzt Gegner darin. Beim Werfen trifft dich kurz nichts.',u:'Stuermt zum Gegner und schneidet blitzschnell alle in der Naehe.',d1:'Verschwindet und sticht hinter dem Gegner wieder zu.',du:'Trifft nur aus der Naehe: viele Schnitte, die man nicht blocken kann.',p:'Im Sprint laeufst du fast unsichtbar durch den Gegner.',q:'Dein Dash verletzt Gegner im Weg. In Wellen trifft dich dann kurz nichts.'},
 {s1:'Wirft einen Eisspeer durch alle Gegner. Wen er trifft, der friert kurz ein.',s2:'Legt eine Eisfalle. Wer hineintritt, friert ein. Zwei zugleich.',u:'Drei Geisterwoelfe stuermen los, beissen Gegner und bremsen sie.',d1:'Wirft einen Eisspeer, der den Gegner kurz einfriert.',du:'Ein Geisterwolf rennt durch, wirft den Gegner um und friert ihn ein.',p:'Dein Speer reicht weiter als jede andere Waffe.',q:'Dein Speer reicht weiter als jede andere Waffe.'},
 {s1:'Ruft einen Skelett-Knecht, der fuer dich kaempft. Anfangs bis zu zwei.',s2:'Ein Strahl saugt dem naechsten Gegner Leben ab und heilt dich.',u:'Drei Knochenhaende packen Gegner, halten sie fest und heilen dich.',d1:'Ruft einen Skelett-Knecht, der fuer dich kaempft. Immer nur einer.',du:'Eine Geisterhand packt den Gegner vom Boden aus und heilt dich.',p:'Jeder Treffer deines Knechts heilt dich ein wenig.',q:'Jeder Schlag deiner Knechte heilt dich ein wenig.'},
 {s1:'Wirbelt durch Gegner hindurch, trifft mehrmals und heilt dich dabei.',s2:'Wirft fuenf Dolche im Faecher. Jeder Treffer heilt dich ein wenig.',u:'Eine Blutsichel fliegt hin und zurueck. Ihre Treffer heilen dich.',d1:'Rast nach vorn und trifft den Gegner mehrmals.',du:'Eine grosse Blutsichel fliegt ueber das Feld und trifft mehrmals.',p:'Jeder Treffer heilt dich um 15% des Schadens.',q:'Jeder Treffer heilt dich ein klein wenig.'},
 {s1:'Drei Lichtkugeln suchen sich ihr Ziel von selbst.',s2:'Ein Lichtkreis heilt dein Team und verletzt Gegner, die darin stehen.',u:'Fuenf Lichtsaeulen treffen Gegner. Freunde in der Naehe werden geheilt.',d1:'Wirft ein Siegel aus Licht auf den Gegner. Geht auch in der Luft.',du:'Drei Lichtsaeulen schlagen nacheinander beim Gegner ein.',p:'Du kannst fliegen: in der Luft HOCH gedrueckt halten.',q:'Trifft dich eine Gefahr am Boden, schwebst du kurz darueber.'},
 {s1:'Drei Kugelblitze suchen sich ihr Ziel von selbst.',s2:'Stellt eine Spule auf. Sie trifft Gegner in der Naehe mit Blitzen.',u:'Eine Gewitterwolke laesst zwei Sekunden lang Blitze auf Gegner fallen.',d1:'Schiesst einen Kugelblitz auf den Gegner. Geht auch in der Luft.',du:'Drei Blitze schlagen nacheinander beim Gegner ein.',p:'Dein leichter Schlag ist ein Blitz und trifft von weitem.',q:'Dein leichter Schlag ist ein Blitz und trifft von weitem.'},
 {s1:'Wurzeln packen bis zu drei Gegner in der Naehe und halten sie fest.',s2:'Dornen wachsen rund um dich, gehen mit dir mit und verletzen Gegner.',u:'Wurzeln brechen in einem grossen Kreis aus und halten alle fest.',d1:'Wurzeln brechen unter dem Gegner aus und halten ihn fest.',du:'Eine Wurzelhand packt den Gegner vom Boden aus und heilt dich.',p:'Du heilst dich langsam von selbst.',q:'Du heilst dich langsam von selbst.'},
 {s1:'Ein Wirbelsturm zieht Gegner mit sich und trifft sie immer wieder.',s2:'Saust durch Gegner hindurch und trifft sie. Dabei trifft dich nichts.',u:'Drei Windsicheln fliegen los und schleudern Gegner weit weg.',d1:'Ein Wirbelsturm nimmt den Gegner mit und trifft ihn mehrmals.',du:'Eine Sturmsichel fliegt ueber das Feld und trifft mehrmals.',p:'Dein Sprint geht weiter als bei fast allen anderen.',q:'Dein Dash geht weiter. Danach laeufst du kurz schneller.'},
 {s1:'Stuermt vor wie ein Stier und trifft jeden im Weg. Dabei trifft dich nichts.',s2:'Stoesst alle rundum weg. Danach nimmst du kurz viel weniger Schaden.',u:'Drei Bebenwellen treffen alle rundum. Jede reicht weiter als die davor.',d1:'Stuermt vor wie ein Stier. Kann nicht unterbrochen werden.',du:'Riesensprung: Der Aufprall trifft alles am Boden. Springen hilft dagegen.',p:'Dein schwerer Schlag wird nicht unterbrochen.',q:'Dein schwerer Schlag wird nicht unterbrochen.'}];
// Reiter in der Heldenwahl: [Schluessel, Aufschrift, Farbe, Name]. Der zweite Wert von k ist die Vorfuehrung
function attTabs(ci){const C=CHARS[ci],du=sel.gm==='duel',E=ERKL[ci],L=[[du?'d1':'s1','SPEZIAL','#2a7ab0',C.sname.toUpperCase(),E[du?'d1':'s1']]];
 if(!du&&(sel.gm!=='arena'||REGEL.zweit))L.push(['s2','SPEZIAL 2','#7a40b0',S2[ci].n,E.s2]);if(sel.gm!=='waves')L.push([du?'du':'u','ULTIMATE','#b06a10',du?C.uname:AU.U[ci].n,E[du?'du':'u']]);
 L.push(['p','PASSIV','#2a8a60',C.passive.toUpperCase(),du?E.p:E.q||'Wirkt nur im Duell: '+E.p]);return L}
// Masse der Heldenwahl: links der Held in 3D bis RX, rechts die Spalte mit allem zum Lesen und Antippen. Auf breiten Bildschirmen waechst die Spalte mit (RW), gemalt und getroffen wird ueberall mit denselben Zahlen
const RX=262,RW=()=>212+Math.min(OX,48)|0;
const ATX=RX,ATW=n=>(RW()-(n-1)*3)/n;
// Breite der Reiter nach Laenge der Aufschrift, damit mit INFO fuenf nebeneinander passen und die Schrift gleich gross bleibt: [[x,w]...]
const ATR=L=>{const n=L.length,fr=RW()-(n-1)*3,z=L.reduce((a,l)=>a+l[1].length,0),po=Math.min(10,fr/n*.3),e=(fr-po*n)/z;let x=ATX;return L.map(l=>{const w=po+l[1].length*e,r=[x,w];x+=w+3;return r})};
const ruhig=l=>l[0]==='p'||l[0]==='i',infoAn=()=>{const L=attTabs(sel.desc);return sel.tab>=0&&L[Math.min(sel.tab,L.length-1)][0]==='i'};   // ruhig = ohne Vorfuehrung (Passiv, Info)
// Ohne Einstellungen darunter (Wellen, Duell ohne Entwicklungen) ist Platz fuer grosse Knoepfe und einen kleinen Film
const attPlatz=()=>sel.gm!=='arena'&&!(sel.gm==='duel'&&sel.evoOn),
 // Wellen und Duell sind 2D: ein angetippter Reiter zeigt die Faehigkeit links gross im Bild des Spiels. Dann gehoert der Platz des kleinen Films dem Text
 grossBild=()=>sel.gm!=='arena'&&sel.tab>=0&&!ruhig(attTabs(sel.desc)[sel.tab]||['p'])&&VORSCHAU.geht(),
 ATL=()=>sel.gm==='arena'?{y:139,h:22,n:167,s:182,z:13,m:4}:attPlatz()&&grossBild()?{y:124,h:24,n:154,s:170,z:13,m:5}:attPlatz()?{y:124,h:24,n:154,s:165,z:10,m:2}:{y:137,h:17,n:158,s:167,z:9,m:2};
function stepAtt(){const L=attTabs(sel.desc),B=ATR(L),A=ATL();if(sel.tab>=L.length)sel.tab=0;let n=-1;L.forEach((_,i)=>{if(clickR(B[i][0],A.y-2,B[i][1],A.h+4)||!sel.evoOn&&pressed.has('Digit'+(i+1)))n=i});
 if(n<0&&clickR(ATX,A.n-2,RW(),A.m*A.z+13))n=sel.tab<0?Math.max(0,L.findIndex(l=>!ruhig(l))):(sel.tab+1)%L.length;if(n<0)return;sel.tab=n;sel.tt=0;sfx('tick')}
// Was gerade vorgefuehrt wird: der angetippte Reiter, sonst nach kurzer Pause alle der Reihe nach. k leer = der Held steht nur da
function vorfuehr(ci){const L=attTabs(ci),n=L.filter(l=>!ruhig(l)).length;if(sel.tab>=0){const i=Math.min(sel.tab,L.length-1);return{L,i,t:sel.tt||0,k:ruhig(L[i])?'':L[i][0]}}
 const ab=Math.max(0,L.findIndex(l=>!ruhig(l))),D=L.slice(ab,ab+n).map(l=>VORSCHAU.dauer(ci,l[0]));const war=typeof BWL!=='undefined'&&BWL?BWL.warte(ci):0;let t=Math.max(0,(sel.tt||0)-war)%(D.reduce((a,b)=>a+b,0)+110)-110,i=0;if(t<0)return{L,i:ab,t:0,k:''};while(t>=D[i])t-=D[i++];return{L,i:ab+i,t,k:L[ab+i][0]}}
// Der Uebungskampf zur gezeigten Faehigkeit (vorschau.js), null = gerade keine
const vorspiel=(ci,side,V=vorfuehr(ci))=>KWAHL.offen()?KWAHL.lauf(ci):V.k?VORSCHAU.lauf(ci,V.k,selLook(ci,side),V.t,SEL3.da&&sel.gm==='arena'):null;
function drawAtt(ci){const V=vorfuehr(ci),L=V.L,B=ATR(L),A=ATL(),ak=V.i,sg=Math.min(...L.map((l,i)=>Math.min(8,(B[i][1]-5)/l[1].length)));
 L.forEach(([,tag,c],i)=>{const[x,w]=B[i],on=i===ak,y=A.y+(on?0:1.5);ctx.fillStyle=ST.F.tinte;ST.rund(x-1,y-1,w+2,A.h+3,5);ctx.fill();ctx.fillStyle=on?c:'#13222e';ST.rund(x,y,w,A.h,4);ctx.fill();ctx.fillStyle=on?'rgba(255,255,255,.28)':c;ctx.fillRect(x+4,y+(on?1:A.h-2.4),w-8,1.4);
  if(i===sel.tab)ST.rahmen(x,y,w,A.h,4);txt(tag,x+w/2,y+A.h/2-sg/2,sg,on?'#ffffff':'#a8c4d0','center')});
 const[,,,n,t]=L[ak];ANZ.zeile(n,ATX,A.n,RW(),ST.F.gold,'left');const inf=L[ak][0]==='i',Q=ANZ.passt(t,RW(),inf?6:A.m);Q.L.forEach((l,i)=>txt(l,ATX,inf?A.n+(Q.L.length>5?12:13)+i*(Q.L.length>5?10.4:11):A.s+i*A.z,Q.g,'#ffffff'));
 if(attPlatz()&&!grossBild()&&!inf)film(ci,V,RX,188,RW(),56)}
// Kleiner Film (Wellen und Duell): derselbe Uebungskampf wie im grossen Bild. Die Passive haben keinen, sie zeigt DEMO
function film(ci,V,x,y,w,h){const U=vorspiel(ci,pickerSide(),V);if(U)return VORSCHAU.fenster(U,x,y,w,h);ctx.save();ST.rund(x,y,w,h,4);ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#0d2233');g.addColorStop(1,'#1a3a4a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.fillStyle='#0a1620';ctx.fillRect(x,y+h-8,w,8);
 const k=V.L[V.i][0],s=h/68;ctx.translate(x+w/2-84*s,y+h-7);ctx.scale(s,s);const E=evoWidget(ci,pickerSide());DEMO.zeichne(ci,k,V.t,E?lookC(ci,evoArr(pickerSide())):CHARS[ci]);ctx.restore();ctx.strokeStyle='#2d5266';ctx.lineWidth=1;ST.rund(x+.5,y+.5,w-1,h-1,4);ctx.stroke()}
// Vorfuehrung: der Held zeigt die Attacke an einem Skelett. Alles folgt nur aus t, gemalt mit den echten Bildern aus dem Kampf. Mass: Boden y=0, Held x=30, Gegner x=122
const DEMO=(()=>{const HX=30,EX=122,FB={slot:0,team:0,x:HX,y:0,f:1,ci:0};
 function zeichne(ci,k,T,C){const lang=['s2','u'].includes(k)&&[7,8,9,5].includes(ci)||k==='u'&&ci===2,Z=lang?210:140,t=T%Z,H={x:HX,y:0,f:1,act:'idle',at:T,a:1},E={x:EX,f:-1,act:'idle',at:T+30,tint:null,fl:0},V=[],B=[];
  const an=(act,s=18)=>{const m=getMove(ci,act),r=Math.min(m.r,20),a=Math.min(m.a,act==='ult'?10:30);if(t>=s&&t<s+m.s+a+r){H.act=act;H.mv=m;H.at=t-s}return s+m.s},
   tr=(s,n=1,g=8,kb=3)=>{for(let i=0;i<n;i++){const u=t-s-i*g;if(u>=0&&u<9){E.fl=u<4?1:0;E.x+=kb*Math.sin(u/9*Math.PI);V.push(()=>{ctx.globalAlpha=1-u/9;ctx.strokeStyle='#fff2a0';ctx.lineWidth=2;for(let j=0;j<6;j++){const w=j*1.05+.3,r=5+u*1.6;ctx.beginPath();ctx.moveTo(E.x+Math.cos(w)*r,-24+Math.sin(w)*r);ctx.lineTo(E.x+Math.cos(w)*(r+5),-24+Math.sin(w)*(r+5));ctx.stroke()}ctx.globalAlpha=1})}}},
   ring=(x,s,r,c)=>{const u=(t-s)/18;if(u>=0&&u<1)B.push(()=>{ctx.globalAlpha=1-u;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,0,r*(.5+u*.5),r*(.5+u*.5)*.4,0,0,7);ctx.stroke();ctx.globalAlpha=1})},
   pj=(ty,s,L,o={})=>{const a=t-s;if(a<0||a>=L)return;const vx=o.vx||0,vy=o.vy||0,q=Object.assign({t:ty,age:Math.floor(a),o:0,r:40,hs:[]},o,{vx,vy,x:(o.x??HX)+vx*a,y:(o.y||0)+vy*a});if(o.w)o.w(q,a);if(ty.startsWith('u_'))B.push(()=>AU.boden(q));V.push(()=>drawWProj(q))},
   heil=(s,x=HX)=>{const u=(t-s)/26;if(u>=0&&u<1)V.push(()=>{ctx.globalAlpha=1-u;txt('+',x,-58-u*16,16,'#7dff9a','center');ctx.globalAlpha=1})},
   eis=(s,n)=>{if(t>=s&&t<s+n)E.tint='#a8dcff'},weg=(s,d)=>{const u=clamp((t-s)/14,0,1);if(u>0&&t<Z-14)E.x+=d*(1-(1-u)*(1-u))},
   puff=(x,s,c)=>{const u=(t-s)/16;if(u>=0&&u<1)V.push(()=>{ctx.globalAlpha=.6*(1-u);for(let i=0;i<7;i++)circ(ctx,x+Math.cos(i*.9)*(6+u*18),-22+Math.sin(i*.9)*(8+u*16),5-u*3,c);ctx.globalAlpha=1})},
   lauf=(s,n,z,act='dash')=>{const u=clamp((t-s)/n,0,1);if(u>0){H.x=lerp(HX,z,u);if(u<1){H.act=act;H.at=t-s;H.dashD=1;H.mv=null}}return u};
  if(k==='s1'||k==='d1')switch(ci){
   case 0:case 11:an('special');lauf(24,24,150);if(t>=24&&t<48){H.act='special';H.mv=getMove(ci,'special');H.at=8+(t-24)*.5}tr(43);weg(43,ci?14:10);break;
   case 1:{const s=an('special');if(k==='d1')pj('rock',s,24,{x:HX+14,vx:4});ring(HX,s,120,'#bfe8f0');ring(HX,s+4,80,'#ffffff');E.x=k==='d1'?EX:96;tr(k==='d1'?s+20:s+3);break}
   case 2:E.x=78;H.x=HX+clamp((t-20)/50,0,1)*16;an('special');for(let i=0;i<5;i++)ring(H.x,26+i*8,52,'#ffd0a0');tr(30,4,9);break;
   case 3:puff(HX,28,'#5b2a8c');if(t>=28&&t<Z-10){H.x=E.x+20;H.f=-1}an('special',18);if(t>=28&&t<34)H.a=.15;puff(E.x+20,34,'#5b2a8c');tr(38);break;
   case 4:{const s=an('special');pj('ice',s,60,{vx:4.4});tr(s+19);eis(s+20,50);break}
   case 5:{const s=an('special'),a=t-s;if(a>=0)V.push(()=>{const g=Math.max(0,a-30),x=Math.min(58+g*1.15,104),d=x>=104?(a-30-40)%44:-1;drawAlly({o:0,x,y:0,f:1,kind:'skel',act:a<30?'rise':d>=0&&d<30?'light':'walk',at:a<30?a:d>=0&&d<30?d:a})});for(const q of[84,128])if(q<Z-8){tr(q+s-30+30);heil(s+q)}break}
   case 6:an('special');lauf(22,26,150);if(t>=22&&t<48){H.act='special';H.mv=getMove(ci,'special');H.at=5+(t-22)*.4}tr(36,3,5);heil(42);heil(52);break;
   case 7:case 8:{const s=an('special');if(k==='d1'){pj('orb',s,20,{vx:4.6,col:C.pcol});tr(s+20)}else for(const i of[-1,0,1])pj('orb',s,28,{vx:3.2,col:C.pcol,w:(q,a)=>{q.y=i*26*Math.sin(a/28*Math.PI)}});if(k!=='d1')tr(s+27,3,6);break}
   case 9:{const s=an('special');pj('root',s,58,{x:EX});tr(s+18);eis(s+20,0);if(t>s+18&&t<s+56)E.at=0;break}
   case 10:{const s=an('special');pj('tornado',s,62,{x:HX+14,vx:2.3});if(t>s+34&&t<s+62)E.x=HX+14+(t-s)*2.3;else if(t>=s+62&&t<Z-12)E.x=HX+14+62*2.3;tr(s+36,4,7,0);break}}
  else if(k==='s2')switch(ci){
   case 0:lauf(22,22,96);ring(96,44,72,'#fff0a0');ring(96,47,44,'#ffffff');tr(46);break;
   case 1:an('heavy',12);pj('rock',26,46,{vx:3.4});tr(50);weg(50,26);break;
   case 2:{an('heavy',12);FB.x=HX;const a=t-26;pj('hook',26,36,{w:(q,b)=>{q.x=b<17?HX+10+b*4.6:lerp(88,HX+18,(b-17)/19);q.vx=7}});if(a>=17&&t<Z-10)E.x=lerp(EX-30,HX+26,clamp((a-17)/19,0,1));else E.x=EX-30;tr(43);break}
   case 3:puff(HX,20,'#8a8aa0');pj('smoke',20,104,{x:HX+26});E.x=HX+64;if(t>=20&&t<100)H.a=.35;tr(36,4,16,1);break;
   case 4:an('heavy',12);pj('trap',26,42,{x:74});E.x=t<30?EX:lerp(EX,76,clamp((t-30)/38,0,1));if(t>=30&&t<68)E.act='walk';ring(74,68,34,'#e0faff');tr(68,1,8,0);eis(68,56);break;
   case 5:if(t>=24&&t<150){H.act='special';H.mv=getMove(ci,'special');H.at=14;V.push(()=>{const a=H.x+8,b=E.x;ctx.lineCap='round';for(const[w,c,al]of[[5,'#3ddc84',.3],[2,'#b0ffc8',.9]]){ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=12;i++){const u=i/12,X=lerp(a,b,u),Y=-30+Math.sin(u*10+t*.4)*4*Math.sin(u*Math.PI);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()}ctx.globalAlpha=1})}tr(34,6,20,0);for(let i=0;i<4;i++)heil(40+i*28);break;
   case 6:an('heavy',12);for(const i of[-2,-1,0,1,2])pj('dagger',26,i?30:16,{vx:5,vy:i*.8});tr(42);heil(44);break;
   case 7:pj('sanct',22,170,{x:HX+36,r:62,w:(q,a)=>{q.age=a<150?Math.min(a,200):225+(a-150)*.75}});E.x=104;tr(42,6,22,0);for(let i=0;i<6;i++)heil(40+i*24);break;
   case 8:an('heavy',12);pj('coil',26,170,{x:66});for(let i=0;i<4;i++){const u=t-50-i*34;if(u>=0&&u<9)V.push(()=>{ctx.strokeStyle=u%4<2?'#ffffff':'#9fe8ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(66,-30);for(let j=1;j<5;j++)ctx.lineTo(66+j*(E.x-66)/5,-28+(j%2?7:-6));ctx.lineTo(E.x,-24);ctx.stroke()})}tr(50,4,34);break;
   case 9:{const a=clamp((t-30)/70,0,1);H.x=HX+a*34;if(a>0&&a<1)H.act='walk';pj('thorns',20,160,{r:52,w:(q,b)=>{q.x=H.x;q.age=b<140?Math.min(b,160):165+(b-140)*.7}});tr(74,5,20,1);break}
   case 10:lauf(22,13,156);tr(32);puff(HX,22,'#e0f8ff');break;
   case 11:an('heavy',12);ring(HX,26,100,'#ffb040');ring(HX,29,60,'#ffe0a0');E.x=84;tr(28);weg(28,34);if(t>30&&t<110)V.push(()=>{ctx.globalAlpha=.5+.2*Math.sin(t*.3);ctx.strokeStyle='#ffe080';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(H.x,-24,20,32,0,0,7);ctx.stroke();ctx.globalAlpha=1})}
  else if(k==='u'||k==='du'){const du=k==='du',sprung=du?ci===1||ci===11:ci===1;
   if(sprung){const u=lauf(24,30,96,'ult');if(u>0&&u<1){H.y=-Math.sin(u*Math.PI)*52;H.act='dash'}pj('u_beben',54,44,{x:96,r:60});tr(55);weg(55,18)}
   else if(ci===0){const s=an('ult');pj('u_schwert',s,88,{x:EX-4,r:40});tr(s+42)}
   else if(ci===2){const s=an('ult',14);E.x=74;pj('u_blut',s+2,170,{r:40});for(let i=0;i<5;i++){const q=s+22+i*26;an('light',q);tr(q+7);heil(q+10)}}
   else if(ci===3){if(t>=22)lauf(22,14,EX-16);if(t>=36&&t<100)H.a=t%6<3?.2:.9;pj('u_schnitt',36,62,{x:EX-6,r:40});tr(38,8,6,1);tr(90)}
   else if(ci===4){const s=an('ult',8);for(const i of du?[0]:[-1,0,1])pj('u_wolf',s,46,{x:HX+8,vx:4,vy:i*.7,r:14});tr(s+20);eis(s+22,50)}
   else if(ci===5||du&&ci===9){const s=an('ult',8);pj('u_hand',s,78,{x:EX,r:27});if(!du)pj('u_hand',s+26,78,{x:EX-30,r:24});tr(s+34);heil(s+38);if(t>s+34&&t<s+72)E.at=0}
   else if(ci===6){const s=an('ult',8);pj('u_mond',s,du?46:74,{r:30,w:(q,a)=>{const g=du||a<37;q.x=HX+(g?a:74-a)*3.6;q.vx=g?5:-5}});tr(s+22,2,6);if(!du){tr(s+46,2,6);heil(s+30);heil(s+54)}}
   else if(ci===7){const s=an('ult',8);for(let i=0;i<(du?3:5);i++)pj('u_licht',s+i*(du?26:22),46,{x:EX+(du?0:[0,-34,20,-60,6][i]),r:22});tr(s+26,du?3:2,du?26:44);if(!du)heil(s+14)}
   else if(ci===8){const s=an('ult',8);if(du)for(let i=0;i<3;i++)pj('u_blitz',s+i*26,24,{x:EX,r:20});else{pj('u_wolke',s,176,{x:EX-22,r:54});for(let i=0;i<6;i++)pj('u_blitz',s+20+i*20,24,{x:EX-[0,30,0,44,0,14][i],r:18})}tr(s+(du?14:34),3,du?26:40)}
   else if(ci===9){const s=an('ult',8);pj('u_wurz',s,150,{x:EX-22,r:58});tr(s+36);tr(s+60,3,24,0);if(t>s+36&&t<s+140)E.at=0}
   else if(ci===10){const s=an('ult',8);for(const i of du?[0]:[-1,0,1])pj('u_sturm',s,34,{x:HX+8,vx:5,vy:i*.9,r:22});tr(s+17);weg(s+17,du?8:30)}
   else{const s=an('ult',8);pj('u_wogen',s,92,{r:80});E.x=90;tr(s+12,3,26)}}
  else switch(ci){   // Passiv
   case 0:E.x=72;for(const q of[24,64]){if(t>=q&&t<q+32){E.act='light';E.mv=getMove(5,'light');E.at=(t-q)*.6;H.act='block'}const u=t-q-10;if(u>=0&&u<9)V.push(()=>{ctx.globalAlpha=1-u/9;circ(ctx,H.x+16,-28,4+u,'#fff2a0');ctx.globalAlpha=1})}break;
   case 1:case 11:{E.x=76;const s=an('heavy',22);if(t>=16&&t<36){E.act='light';E.mv=getMove(5,'light');E.at=t-16}if(t>=24&&t<30)H.fl=1;tr(s+1);weg(s+1,26);break}
   case 2:E.x=78;V.push(()=>{ctx.fillStyle=OUT;ctx.fillRect(H.x-17,-82,34,5);ctx.fillStyle='#ff4040';ctx.fillRect(H.x-16,-81,9,3)});B.push(()=>hdGlow(H.x,-26,32,'255,50,40',.35+.12*Math.sin(t*.2),1));for(const q of[24,54,84]){an('light',q);tr(q+7)}break;
   case 3:lauf(28,26,154);if(t>=28&&t<54)H.a=.25;break;
   case 4:{for(const q of[24,64]){const s=an('light',q);tr(s+1)}E.x=HX+58;B.push(()=>{ctx.strokeStyle='#bfe8ff';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(HX,4);ctx.lineTo(E.x,4);ctx.stroke();ctx.setLineDash([])});break}
   case 5:V.push(()=>{const d=(t-20)%44;drawAlly({o:0,x:100,y:0,f:1,kind:'skel',act:t>20&&d<30?'light':'walk',at:t>20&&d<30?d:0})});tr(34,3,44);for(const q of[38,82])heil(q);break;
   case 6:E.x=76;for(const q of[22,52,82]){an('light',q);tr(q+7);heil(q+10)}break;
   case 7:{const u=clamp((t-16)/20,0,1)*clamp((Z-12-t)/20,0,1);H.y=-u*34+Math.sin(t*.1)*2*u;H.flap=1;H.act=u>.2?'dash':'idle';H.dashD=1;H.at=t*.2;H.x=HX+Math.max(0,t-30)*.5;break}
   case 8:for(const q of[20,56,92]){const s=an('light',q);pj('zbolt',s,18,{vx:4.6});tr(s+18)}break;
   case 9:for(let i=0;i<4;i++)heil(12+i*32);B.push(()=>hdGlow(H.x,-24,28,'130,230,90',.3+.1*Math.sin(t*.1),1));break;
   case 10:lauf(24,14,156);puff(HX,24,'#e0f8ff');break}
  // Malen: Boden, Figuren, Wirkung. Wv ist hier leer oder alt, deshalb bekommt das Malen eine kleine eigene Welt
  const W0=Wv,ES=Object.assign({},SKEL,{scale:.9});FB.x=H.x;FB.ci=ci;Wv={arena:true,am:'tdm',P:[FB,FB,FB],world:0,proj:[],M:[]};
  try{for(const f of B){ctx.save();f();ctx.restore()}
   drawFighter(ctx,ES,E.x,0,E.f,poseOf({act:E.act,at:E.act==='idle'?E.at:E.at,mv:E.mv,ground:true}),1,{shadow:true,gy:0,tint:E.tint,flash:E.fl});
   drawFighter(ctx,C,H.x,H.y,H.f,poseOf({act:H.act,at:H.at,mv:H.mv,ci,ground:true,dashD:H.dashD}),Math.min(1,1.25/C.scale),{shadow:true,gy:0,alpha:H.a,flash:H.fl,flap:H.flap||0});
   for(const f of V){ctx.save();f();ctx.restore()}}finally{Wv=W0}}
 return{zeichne}})();
// --- Rekorde (pro Geraet, pro Schwierigkeit)
let REC={};try{REC=JSON.parse(store.get('davud_rec')||'{}')||{}}catch(e){REC={}}
const recTxt=r=>r&&CHARS[r.ci]?'W'+r.wave+' '+CHARS[r.ci].short:'---';
let newRec=false;
function bestRec(){let b=null,bd=-1;for(const d of[0,1,2]){const r=REC[d];if(r&&(!b||r.wave>b.wave||(r.wave===b.wave&&d>bd))){b=r;bd=d}}return b?{r:b,d:bd}:null}
function recFor(s,df){if(s===mySlot())return REC[df];return sel&&sel.recs&&sel.recs[s]?sel.recs[s][df]:null}
function checkRecord(){const o=Wv&&Wv.over;newRec=false;if(!o)return;const row=o.rows.find(r=>r.s===mySlot());if(!row)return;const d=o.df??1,cur=REC[d];
 if(!cur||o.wave>cur.wave||(o.wave===cur.wave&&row.dmg>cur.dmg)){newRec=true;REC[d]={wave:o.wave,ci:row.ci,dmg:row.dmg,w:o.wd||0,date:Date.now()};store.set('davud_rec',JSON.stringify(REC))}}
// --- Auswahl-Sounds pro Held
function charSfx(ci){if(!AC)return;switch(ci){
 case 0:noise(.3,.2,6000,4);tone(392,.18,'sawtooth',.045,0,0);tone(523,.18,'sawtooth',.045,0,.14);tone(659,.55,'sawtooth',.045,0,.28);tone(784,.6,'square',.025,0,.28);break;
 case 1:tone(60,.6,'sine',.22,.5);noise(.5,.6,120,.7);tone(45,.8,'sawtooth',.08,.6,.15);noise(.45,.45,200,.7,.32);tone(55,.5,'sine',.18,.5,.32);break;
 case 2:tone(110,.95,'sawtooth',.07,1.12);tone(165,.95,'sawtooth',.05,1.12);noise(.8,.4,250,.6,.35);tone(82,.8,'square',.04,.7,.4);break;
 case 3:noise(.35,.3,1400,.5);tone(2400,.25,'triangle',.04,.6,.28);noise(.15,.25,7000,3,.28);tone(3200,.25,'sine',.03,.8,.4);noise(.25,.15,900,.6,.55);break;
 case 4:noise(.9,.12,3000,.5);[1568,2093,2637].forEach((f,i)=>tone(f,.5,'sine',.03,0,i*.1));tone(440,.9,'sine',.05,1.6,.35);tone(700,.6,'sine',.03,.65,1.1);break;
 case 5:tone(73,1.4,'sawtooth',.07,.7);tone(110,1.2,'sine',.05,.6,.1);tone(116.5,1.2,'sine',.04,.6,.1);for(let i=0;i<6;i++)noise(.03,.32,2500,5,.45+i*.07);tone(622,.9,'sine',.02,.5,.2);break;
 case 6:noise(.12,.3,6500,4);noise(.12,.3,6500,4,.15);tone(587,.22,'square',.03,0,.28);tone(698,.22,'square',.03,0,.42);tone(880,.7,'sawtooth',.03,.5,.56);break;
 case 8:noise(.2,.3,5000,2);tone(880,.15,'square',.05,.3);tone(1760,.25,'sawtooth',.03,.5,.1);noise(.3,.25,7000,4,.25);tone(220,.6,'square',.03,1.5,.3);break;
 case 9:tone(196,.5,'triangle',.06,.8);noise(.4,.2,300,.5,.1);tone(294,.6,'sine',.04,0,.3);tone(392,.8,'sine',.03,0,.5);break;
 case 10:noise(1,.18,1200,.8);tone(660,.6,'sine',.03,1.5,.2);tone(990,.5,'sine',.025,1.3,.4);break;
 case 11:tone(70,.8,'sawtooth',.1,.6);noise(.7,.5,180,.6);tone(52,.9,'square',.05,.7,.2);break;
 case 7:[523,659,784,1047,1319].forEach((f,i)=>tone(f,.9,'sine',.04,0,i*.09));tone(523,1.5,'triangle',.03);tone(659,1.5,'triangle',.022);tone(784,1.5,'triangle',.022);noise(1.2,.05,9000,1);break;}}
// --- Grundhaltungen fuer die Warte-Buehne
const FINAL=[P({lean:0,fa1:.3,fa2:.15,wa:.02,ba1:.6,ba2:1.5,fl1:.3,bl1:-.3}),P({lean:-.05,fa1:2.5,fa2:4.4,wa:4.0,ba1:-.3,ba2:.3,fl1:.45,bl1:-.45,bl2:-.55}),
 P({lean:-.08,fa1:2.5,fa2:4.3,wa:4.1,ba1:.7,ba2:-.5,fl1:.45,bl1:-.45}),P({hy:5,lean:.3,fa1:1.3,fa2:2.5,wa:2.7,ba1:1.1,ba2:2.7,fl1:.8,fl2:-.2,bl1:-.7,bl2:-1.0}),
 P({fa1:.25,fa2:1.0,wa:3.1,ba1:.9,ba2:1.5,lean:0}),P({lean:-.05,fa1:.6,fa2:2.0,wa:3.05,ba1:.3,ba2:1.2}),
 P({hy:2,lean:.1,fa1:1.25,fa2:2.3,wa:2.3,ba1:1.0,ba2:2.5,fl1:.5,bl1:-.45,bl2:-.6}),P({fa1:.45,fa2:2.5,wa:3.0,ba1:.4,ba2:1.0,fl1:.2,fl2:.05,bl1:-.15,bl2:-.35}),
 P({lean:-.05,fa1:2.3,fa2:3.6,wa:3.4,ba1:.9,ba2:2.2,fl1:.3,bl1:-.3}),P({lean:-.05,fa1:.6,fa2:2.0,wa:3.05,ba1:.3,ba2:1.2}),P({hy:2,lean:.1,fa1:1.25,fa2:2.3,wa:2.3,ba1:1.0,ba2:2.5,fl1:.5,bl1:-.45,bl2:-.6}),P({lean:-.08,fa1:2.5,fa2:4.3,wa:4.1,ba1:.7,ba2:-.5,fl1:.45,bl1:-.45})];
function drawWaitChar(ci,x,y,T,k){const C=CHARS[ci],B=STANCE[ci],E=ease;let pose=FINAL[ci],alpha=1,yo=0,flap=0,ph=0;const br=Math.sin(tick*.07);
 switch(ci){
 case 0:if(T<36)pose=lp(B,RAISE,E(T/36));else if(T<80)pose=RAISE;else pose=lp(RAISE,FINAL[0],E(clamp((T-80)/20,0,1)));
  if(T>28&&T<100){const a=Math.sin((T-28)/72*Math.PI);ctx.save();ctx.globalAlpha=.35*a;ctx.fillStyle='#fff0a0';ctx.fillRect(x-7*k,-10,14*k,y+10);ctx.globalAlpha=.6*a;ctx.fillRect(x-2*k,-10,4*k,y+10);ctx.restore();for(let i=0;i<6;i++)circ(ctx,x+Math.sin(T*.2+i)*14*k,y-60*k+((T*2+i*20)%70),1.2,'#fff6c0')}break;
 case 1:if(T<26)pose=lp(B,H_WIND,E(T/26));else if(T<32)pose=lp(H_WIND,H_HIT,(T-26)/6);else if(T<70)pose=H_HIT;else pose=lp(H_HIT,FINAL[1],E(clamp((T-70)/25,0,1)));
  if(T>=32&&T<62){const q=(T-32)/30;ctx.save();ctx.globalAlpha=1-q;ctx.strokeStyle='#d8b080';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x+12*k,y,10+q*60,(10+q*60)*.25,0,0,7);ctx.stroke();for(let i=0;i<8;i++)rc(ctx,x+12*k+(i-4)*9*q*3,y-Math.sin(q*Math.PI)*(10+i%3*6),3,3,'#6b5236');ctx.restore()}break;
 case 2:if(T<20)pose=lp(B,ROAR,E(T/20));else if(T<75)pose=ROAR;else pose=lp(ROAR,FINAL[2],E(clamp((T-75)/22,0,1)));
  if(T>=16&&T<85){const a=Math.sin((T-16)/69*Math.PI);ctx.save();ctx.globalAlpha=.4*a;const g=ctx.createRadialGradient(x,y-30*k,4,x,y-30*k,46*k);g.addColorStop(0,'#ff2020');g.addColorStop(1,'rgba(255,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-50*k,y-80*k,100*k,90*k);
   ctx.globalAlpha=.7*a;ctx.strokeStyle='#ffb0a0';ctx.lineWidth=2;for(let j=0;j<3;j++){const r=((T*2+j*15)%45)*k;ctx.beginPath();ctx.arc(x+6*k,y-54*k,r,-.9,.9);ctx.stroke()}ctx.restore()}break;
 case 3:{if(T<18)alpha=1-T/18;else if(T<38)alpha=0;else if(T<50)alpha=(T-38)/12;pose=T<38?B:FINAL[3];
  for(const t0 of[0,38]){const q=(T-t0)/26;if(q>=0&&q<1){ctx.save();ctx.globalAlpha=.6*(1-q);for(let i=0;i<7;i++)circ(ctx,x+Math.cos(i*.9)*(8+q*18)*k,y-20*k+Math.sin(i*.9)*(6+q*12)*k-q*10,(3+q*5)*k,'#5b2a8c');ctx.restore()}}break}
 case 4:if(T<28)pose=lp(B,RAISE,E(T/28));else if(T<72)pose=RAISE;else pose=lp(RAISE,FINAL[4],E(clamp((T-72)/22,0,1)));
  if(T>=28&&T<80){const q=(T-28)/52;ctx.save();ctx.globalAlpha=1-q;for(let i=0;i<10;i++){const a=i*.628+q,r=(12+q*44)*k,xx=x+Math.cos(a)*r,yy=y-40*k+Math.sin(a)*r*.6;poly(ctx,[{x:xx,y:yy-4},{x:xx+2,y:yy},{x:xx,y:yy+4},{x:xx-2,y:yy}],'#e0faff')}ctx.restore()}
  for(let i=0;i<6;i++)circ(ctx,x-40*k+((i*37+T*.6)%80)*k,y-70*k+((i*23+T*1.2)%70)*k,1,'rgba(230,248,255,.7)');break;
 case 5:{if(T<24)pose=lp(B,RAISE,E(T/24));else if(T<60)pose=lp(RAISE,CAST,E(clamp((T-24)/10,0,1)));else pose=lp(CAST,FINAL[5],E(clamp((T-60)/20,0,1)));
  const sx=x+26*k,ry=clamp((T-20)/34,0,1);if(T>8){ctx.save();ctx.globalAlpha=T<70?.6:.25;ell(ctx,sx,y,14*k,4*k,'#3ddc84');ctx.restore()}
  if(ry>0){ctx.save();ctx.beginPath();ctx.rect(-OX,0,CW,y+1);ctx.clip();const sp=ry<1?IDLE:lp(IDLE,P({fa1:.9,fa2:1.9,wa:2.3}),.5+.5*Math.sin(tick*.05));drawFighter(ctx,SKEL,sx,y+50*SKEL.scale*k*(1-ry),1,sp,k,{shadow:ry>=1,gy:y});ctx.restore()}break}
 case 6:{if(T<46){pose=Object.assign({},B);pose.wa=1.57+T*.5;pose.fa1=pose.wa;pose.fa2=pose.wa;pose.ba2=pose.wa+3;
   ctx.save();for(let i=0;i<10;i++){const a=i*.628+T*.2,r=(16+T*.3)*k;ctx.globalAlpha=.7*(1-T/46);circ(ctx,x+Math.cos(a)*r,y-26*k+Math.sin(a)*r*.5,1.8,i%2?'#c01020':'#ff5060')}ctx.restore()}
  else pose=lp(B,FINAL[6],E(clamp((T-46)/18,0,1)));break}
 case 7:{if(T<30){yo=-22*E(T/30);flap=1}else if(T<70){yo=-22+Math.sin(T*.15)*2;flap=1}else if(T<95){yo=lerp(-22,-4,E((T-70)/25));flap=lerp(1,.35,(T-70)/25)}else{yo=-4+Math.sin(tick*.06)*1.5;flap=.35}
  pose=T<70?lp(B,RAISE,E(clamp(T/30,0,1))):lp(RAISE,FINAL[7],E(clamp((T-70)/25,0,1)));
  if(T>20&&T<90){const a=Math.sin((T-20)/70*Math.PI);ctx.save();ctx.globalAlpha=.25*a;ctx.fillStyle='#fff8d0';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*6,-10);ctx.lineTo(x+i*6+8,-10);ctx.lineTo(x+i*16+10,y);ctx.lineTo(x+i*16-6,y);ctx.fill()}ctx.restore()}
  if(T>40){ctx.save();ctx.strokeStyle='#ffe080';ctx.lineWidth=1.4;ctx.globalAlpha=Math.min(1,(T-40)/20);ctx.beginPath();ctx.ellipse(x+1.5*k,y+yo*k-62*k,5*k,1.8*k,0,0,7);ctx.stroke();ctx.restore()}break}
 default:{if(T<26)pose=lp(B,RAISE,E(T/26));else if(T<70)pose=RAISE;else pose=lp(RAISE,FINAL[ci]||IDLE,E(clamp((T-70)/22,0,1)));
  if(T>=20&&T<84){const q=(T-20)/64;ctx.save();ctx.globalAlpha=1-q;for(let i=0;i<10;i++){const a=i*.628+q*3,r=(10+q*40)*k;circ(ctx,x+Math.cos(a)*r,y-34*k+Math.sin(a)*r*.6,2,C.pcol||'#fff')}if(ci===8&&T<60&&tick%6<3){ctx.strokeStyle='#bfefff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y-60*k);ctx.lineTo(x+rnd(-14,14),y-90*k);ctx.lineTo(x+rnd(-20,20),-10);ctx.stroke()}if(ci===9)drawRoots(x+16*k,y,Math.sin(q*Math.PI)*1.2);ctx.restore()}break}}
 if(T>100&&ci!==6&&ci!==7){pose=Object.assign({},pose);pose.hy+=br*.8;pose.fa1+=br*.04}
 drawFighter(ctx,C,x,y+yo*k,1,pose,k,{alpha,shadow:true,gy:y,flap})}
// --- Frontalansicht (Held schaut dich an)
function drawHeadFront(c,C,x,y,s,t){const sk=C.skin||'#d8b89c',blink=(t%200)<7;
 const eyes=(dx,col,yy=y)=>{for(const sd of[-1,1]){if(blink)Lp(c,{x:x+sd*dx*s-.8*s,y:yy},{x:x+sd*dx*s+.8*s,y:yy},.7*s,'#222');else rc(c,x+sd*dx*s,yy,1.2*s,1.3*s,col)}};
 const mouth=()=>Lp(c,{x:x-1.1*s,y:y+2.4*s},{x:x+1.1*s,y:y+2.4*s},.6*s,'#7a3a2a');
 switch(C.helm){
 case'greathelm':c.strokeStyle=C.acc;c.lineWidth=2.2*s;c.beginPath();c.moveTo(x,y-5*s);c.quadraticCurveTo(x+1*s,y-12*s,x+5*s,y-11*s);c.stroke();
  rc(c,x,y,10.4*s,11.4*s,OUT);rc(c,x,y,9.4*s,10.4*s,C.col);rc(c,x,y-4.5*s,9.4*s,1.4*s,shade(C.col,.3));rc(c,x,y-.6*s,8*s,1.4*s,'#050505');rc(c,x,y+2.4*s,1*s,4*s,'#050505');eyes(2,'#ff3020',y-.6*s);break;
 case'bucket':rc(c,x,y,12.6*s,12.6*s,OUT);rc(c,x,y,11.6*s,11.6*s,shade(C.col,-.3));rc(c,x,y-1*s,11.6*s,2.2*s,C.col);rc(c,x,y-1*s,8*s,1.2*s,'#200');eyes(2,'#ff8a20',y-1*s);rc(c,x,y+2.6*s,1.1*s,4.5*s,'#0a0a0a');for(const d of[-4,4])circ(c,x+d*s,y-4*s,.8*s,'#bbb');break;
 case'horned':c.strokeStyle='#e0d6b8';c.lineWidth=2.4*s;for(const sd of[-1,1]){c.beginPath();c.moveTo(x+sd*4*s,y-3*s);c.quadraticCurveTo(x+sd*11*s,y-5*s,x+sd*8*s,y-14*s);c.stroke()}
  circ(c,x,y,5.9*s,OUT);circ(c,x,y,5.2*s,C.col);rc(c,x,y+1.4*s,6*s,4*s,'#140f0f');eyes(1.5,'#ff2a2a',y+.4*s);break;
 case'hood':poly(c,[{x:x-6*s,y:y-2*s},{x,y:y-10*s},{x:x+6*s,y:y-2*s}],'#211c2a');circ(c,x,y,6.2*s,OUT);circ(c,x,y,5.6*s,'#211c2a');ell(c,x,y+.8*s,3.8*s,3.4*s,'#050407');eyes(1.4,'#c07bff',y-.1*s);rc(c,x,y+3*s,6*s,2*s,C.acc);break;
 case'nasal':poly(c,[{x:x-3.6*s,y:y+2*s},{x:x+3.6*s,y:y+2*s},{x,y:y+9*s}],'#d0a050');circ(c,x,y,4.4*s,sk);c.fillStyle=C.col;c.beginPath();c.arc(x,y-.6*s,4.9*s,Math.PI,0);c.fill();rc(c,x,y+.8*s,1.1*s,4*s,C.col);eyes(1.7,'#111',y);break;
 case'crown':circ(c,x,y,4.7*s,'#d8cfb0');for(const sd of[-1,1]){circ(c,x+sd*1.7*s,y-.4*s,1.4*s,'#000');circ(c,x+sd*1.7*s,y-.4*s,.7*s,C.acc)}poly(c,[{x:x-.6*s,y:y+1.4*s},{x,y:y+.6*s},{x:x+.6*s,y:y+1.4*s}],'#222');rc(c,x,y+3.2*s,4*s,1.4*s,'#9a927a');
  for(let i=-1;i<=1;i++)poly(c,[{x:x+i*3*s-1.4*s,y:y-3.6*s},{x:x+i*3*s,y:y-(i?8:10)*s},{x:x+i*3*s+1.4*s,y:y-3.6*s}],'#2b2b2b');circ(c,x,y-5*s,.8*s,C.acc);break;
 case'skull':circ(c,x,y,4.2*s,'#d6cfb5');for(const sd of[-1,1]){circ(c,x+sd*1.6*s,y-.4*s,1.1*s,'#000');circ(c,x+sd*1.6*s,y-.4*s,.5*s,'#3ddc84')}rc(c,x,y+3*s,3.5*s,1.2*s,'#9a927a');break;
 case'hair':ell(c,x,y+2.5*s,5.8*s,7.4*s,'#1a0c0c');for(const sd of[-1,1])circ(c,x+sd*5*s,y+9*s,1.4*s,'#c01818');circ(c,x,y,4.3*s,sk);c.fillStyle='#1a0c0c';c.beginPath();c.arc(x,y-.6*s,4.7*s,Math.PI*1.02,Math.PI*1.98);c.fill();
  rc(c,x,y-2.8*s,9*s,.9*s,C.acc);eyes(1.6,'#c01010',y+.2*s);mouth();break;
 case'circlet':ell(c,x,y+4*s,6*s,9.5*s,'#f0ecf8');circ(c,x,y,4.3*s,sk);c.fillStyle='#f0ecf8';c.beginPath();c.arc(x,y-.6*s,4.7*s,Math.PI*1.02,Math.PI*1.98);c.fill();
  rc(c,x,y-2.6*s,9*s,.9*s,'#c8ccd8');circ(c,x,y-2.6*s,.9*s,'#4fa0ff');eyes(1.6,'#113',y+.2*s);mouth();break;
 default:circ(c,x,y,4.4*s,sk);eyes(1.6,'#111',y);mouth()}}
function drawFront(c,C,x,y,k,t,nod=0){
 const s=C.scale*k,B=bodyOf(C),K=C.kit&&KIT[C.kit],pal=K&&K.pal?K.pal(C):null,kit=C.kit||'',sk=C.skin||'#d8b89c',lb=C.leg||C.col,wv=C.wv||C.weapon;
 const arm=pal?pal.au:C.col,hand=pal?pal.af:shade(C.col,-.15),fist=(pal&&pal.hand)||hand,leg=pal?pal.lu:shade(lb,-.05),boot=pal?pal.ll:shade(lb,-.55),foot=(pal&&pal.ft)||shade(lb,-.7),armD=shade(C.col,-.38),armL=shade(C.col,.3);
 const bare=kit==='vorgath'||kit==='ogruk',body=bare?sk:kit==='sylva'?'#4a3420':kit==='zephira'?sk:C.col;
 const LH=B.lu+B.ll,br=Math.sin(t*.08)*.6*s,hipY=y-LH*s,shY=y-(LH+B.T-2)*s+br,hy=y-(LH+B.T+B.nk-1)*s+br+nod*s,sw=B.sw*s,ww=(B.ww+B.belly*.6)*s,hw=B.hw*s;
 c.save();c.lineCap='round';c.lineJoin='round';
 if(C.wings)for(const sd of[-1,1])poly(c,[{x:x+sd*3*s,y:shY},{x:x+sd*16*s,y:shY-12*s},{x:x+sd*22*s,y:shY-6*s},{x:x+sd*19*s,y:shY+8*s},{x:x+sd*12*s,y:shY+14*s},{x:x+sd*5*s,y:shY+8*s}],'#f0f2fa');
 const cp=kit==='ulric'?(C.cape||'#243a55'):kit==='voltar'||kit==='seraphine'?null:C.cape;
 if(cp){c.fillStyle=cp;c.beginPath();c.moveTo(x-sw,shY);c.lineTo(x+sw,shY);c.lineTo(x+sw*1.35,y-7*s);c.lineTo(x-sw*1.35,y-7*s);c.closePath();c.fill()}
 if(kit==='voltar')for(const sd of[-1,1]){Lp(c,{x:x+sd*4*s,y:shY},{x:x+sd*6.5*s,y:shY-11*s},3*s,OUT);Lp(c,{x:x+sd*4*s,y:shY},{x:x+sd*6.5*s,y:shY-11*s},1.7*s,'#b87333');ocirc(c,x+sd*6.5*s,shY-11*s,1.8*s,C.pcol||'#9fe8ff',s)}
 for(const sd of[-1,1]){const kn={x:x+sd*(hw*.55+.6*s),y:y-B.ll*s},ft={x:x+sd*(hw*.55+.8*s),y:y-1.5*s};part(c,{x:x+sd*hw*.52,y:hipY},kn,B.lt*s,leg,s);part(c,kn,ft,B.lf*s,boot,s);ell(c,ft.x+sd*.4*s,y-.5*s,(B.ft+.2)*s,1.6*s,foot)}
 const rh={x:x-sw-1*s,y:hipY+1*s},lh={x:x+sw+1*s,y:hipY+1*s};
 drawWeapon(c,wv,rh,Math.PI,1,s*1.05,C);if(C.weapon==='daggers'||C.weapon==='twin')drawWeapon(c,wv,lh,Math.PI,-1,s,C);
 const wY=(shY+hipY)/2;
 c.beginPath();c.moveTo(x-sw,shY);c.lineTo(x-ww,wY);c.lineTo(x-hw,hipY);c.lineTo(x+hw,hipY);c.lineTo(x+ww,wY);c.lineTo(x+sw,shY);c.closePath();c.fillStyle=body;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3*s;c.stroke();
 if(bare){for(const sd of[-1,1])Lp(c,{x:x+sd*sw*.2,y:shY+3*s},{x:x+sd*sw*.75,y:shY+5.5*s},1.2*s,C.acc);Lp(c,{x:x-sw*.9,y:shY+1*s},{x:x+ww*.9,y:wY+2*s},1.6*s,'#2a1c14')}
 else if(kit==='zephira')poly(c,[{x:x-sw,y:shY},{x:x+sw,y:shY},{x:x+ww*1.1,y:wY-1*s},{x:x-ww*1.1,y:wY-1*s}],C.col);
 else if(kit==='voltar')poly(c,[{x:x-sw*.6,y:shY+3*s},{x:x+sw*.6,y:shY+3*s},{x:x+hw*.9,y:hipY+6*s},{x:x-hw*.9,y:hipY+6*s}],'#6a4428');
 else if(kit==='morvak'){poly(c,[{x:x-ww*.6,y:wY-1*s},{x:x+ww*.6,y:wY-1*s},{x:x+hw*.7,y:hipY+8*s},{x,y:hipY+6*s},{x:x-hw*.7,y:hipY+8*s}],C.acc);rc(c,x,hipY-1*s,1.3*s,7*s,'#eadfc4');rc(c,x,hipY-2*s,4.6*s,1.3*s,'#eadfc4')}
 else if(kit==='malachar'){rc(c,x,shY+7*s,1*s,9*s,'#cfc6a8');for(let i=0;i<3;i++)rc(c,x,shY+4*s+i*2.4*s,(6-i)*s,.8*s,'#cfc6a8')}
 else poly(c,[{x:x-sw*.55,y:shY+2*s},{x:x+sw*.55,y:shY+2*s},{x:x+ww*.5,y:wY+1*s},{x:x-ww*.5,y:wY+1*s}],armL);
 Lp(c,{x:x-hw,y:hipY-1.5*s},{x:x+hw,y:hipY-1.5*s},2.2*s,bare||kit==='sylva'?'#3a2414':C.acc);
 if(kit==='malachar')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*2,y:y-1*s},{x:x+hw*.9,y:y-3*s},{x,y:y-.5*s},{x:x-hw*.9,y:y-3*s},{x:x-hw*2,y:y-1*s}],shade(C.col,-.12));
 else if(kit==='sylva')for(let i=0;i<5;i++){const lx=x-hw+i*hw*.5;poly(c,[{x:lx-2*s,y:hipY},{x:lx+2*s,y:hipY},{x:lx,y:hipY+(8+(i%2)*2)*s}],i%2?C.col:shade(C.col,-.15))}
 else if(kit==='seraphine')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*1.5,y:hipY+12*s},{x,y:hipY+9*s},{x:x-hw*1.5,y:hipY+12*s}],'#f6f7fb');
 else if(bare||kit==='brakk')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*.9,y:hipY+7*s},{x,y:hipY+9*s},{x:x-hw*.9,y:hipY+7*s}],kit==='vorgath'?C.acc:shade(lb,-.2));
 else if(C.sex==='f'||C.helm==='greathelm'||C.helm==='crown')poly(c,[{x:x-hw,y:hipY},{x:x+hw,y:hipY},{x:x+hw*1.2,y:hipY+6*s},{x:x-hw*1.2,y:hipY+6*s}],kit==='zephira'?C.acc:armD);
 for(const[sd,hd]of[[-1,rh],[1,lh]]){const el={x:x+sd*(sw+1.5*s),y:shY+B.au*s};part(c,{x:x+sd*(sw-1*s),y:shY+1*s},el,B.at*s,arm,s);part(c,el,hd,B.af*s,hand,s);
  if(kit==='voltar'){part(c,mix(el,hd,.2),hd,6.2*s,'#8a94a2',s);ocirc(c,hd.x,hd.y,3.5*s,'#8a94a2',s);circ(c,hd.x-.8*s,hd.y-1*s,1.3*s,'#d4dce6')}else ocirc(c,hd.x,hd.y,B.af*.5*s,fist,s)}
 if(C.shield)drawShield(c,C,{x:lh.x+1*s,y:lh.y-3*s},1,s*1.05,null);
 if(C.fur||kit==='ulric')for(let i=0;i<7;i++)circ(c,x-sw+i*sw/3,shY-1*s,2.4*s,kit==='ulric'?'#9aa2ac':'#3b2a1e');
 for(const sd of[-1,1]){ocirc(c,x+sd*sw,shY,C.pa*1.05*s,armD,s);circ(c,x+sd*sw,shY-.5*s,C.pa*.7*s,armL);if(C.spikes)poly(c,[{x:x+sd*sw-1.2*s,y:shY-C.pa*.6*s},{x:x+sd*sw,y:shY-(C.pa+3.5)*s},{x:x+sd*sw+1.2*s,y:shY-C.pa*.6*s}],'#aaa')}
 if(kit!=='brakk')part(c,{x,y:shY},{x,y:hy+3*s},2.6*s,sk,s);
 if(KITF[kit]){c.save();c.translate(x,hy);c.scale(s,s);KITF[kit](c,C,(t%200)<7);c.restore()}
 else{ocirc(c,x,hy,4.7*s,sk,s);drawHeadFront(c,C,x,hy,s*1.1,t)}
 c.restore()}
// --- Lobby
const BER=()=>[394,247,80+Math.min(OX,48)|0,21];   // BEREIT und START
const pickerSide=()=>sel.ctrl==='local'?(sel.lock[0]?1:0):mySlot();
const stageMode=()=>sel.ctrl==='local'?sel.lock[0]&&sel.lock[1]:sel.lock[mySlot()];
function stepSelect(){
 if(sel.mine>0)sel.mine--;stepDJ();
 sel.pv.forEach(stepPrev);if(!sel.dpv||sel.dpv.ci!==sel.desc){sel.dpv=mkPrev(sel.desc);sel.tt=0}stepPrev(sel.dpv);sel.tt++;
 const me=mySlot(),online=sel.ctrl==='online';
 if(sel.wsel){stepWorlds(online);if(toast&&toast.l>0)toast.l--;return}
 if(online&&clickR(302,0,74,18)){shareRoom();return}
 if(stageMode())for(const s of freieSlots())if(clickR(...TEILB(s))){shareRoom();return}
 const ctl=sel.ctrl==='local'?[[0,'p1'],[1,'p2']]:[[me,'p1'],[me,'p2']];
 for(const[side,set]of ctl){const nav=set==='p1'?['KeyA','KeyD']:['ArrowLeft','ArrowRight'];
  if(anyP([nav[0]]))setCur(side,HWAHL.weiter(sel.c[side],-1));if(anyP([nav[1]]))setCur(side,HWAHL.weiter(sel.c[side],1));
  const ok=set==='p1'?['KeyF','Space']:['Comma','Numpad1'];if(sel.ctrl!=='local')ok.push('Enter');else if(set==='p2')ok.push('Enter');
  if(anyP(ok)){if(!sel.lock[side])lockCur(side);else if(online&&NET.role==='host'&&side===0&&canStart())goStart()}}
 const mside=pickerSide(),ady=FAECHER.dy();mouse.y-=ady;stepEvoPick(mside);const kw=KWAHL.step(mside);if(!kw)AEVO.step(mside);if(sel.gm==='arena'&&sel.v3&&!sel.pre3&&A3D.preload){sel.pre3=1;A3D.preload()}if(!stageMode()&&!kw)stepAtt();mouse.y+=ady;
 for(const i of HWAHL.liste()){if(FAECHER.trifft(i,mouse.x,mouse.y)){if(mouse.moved&&!sel.lock[mside])sel.desc=i;if(mouse.click){if(sel.c[mside]===i&&!sel.lock[mside])lockCur(mside);else{setCur(mside,i);sel.desc=i}}}}
 if(clickR(6,248,80,22)||anyP(['Escape'])){if(online){quitToMenu();return}
  if(sel.lock[1]&&sel.ctrl==='local')lockCur(1,false);else if(sel.lock[0])sel.lock=keiner();else{scene='menu';return}}
 if(online&&NET.role==='host'&&stageMode()&&clickR(92,248,110,22))spielWeiter();
 if(sel.gm==='waves'&&(sel.ctrl==='solo'||NET.role==='host')&&(clickR(online?208:150,248,180,22)||anyP(['KeyQ']))){sel.diff=(sel.diff+1)%3;sfx('tick');broadcastLobby();if(sel.diff===2)djSay('Albtraum-Modus? Mutig. Ich hol Popcorn.')}
 if(sel.gm==='duel'&&(!online||NET.role==='host')&&(clickR(online?208:150,248,180,22)||anyP(['KeyQ']))){sel.evoOn=!sel.evoOn;if(sel.evoOn&&sel.es.every(v=>!v))sel.es=PLAETZE.map(()=>2);sfx('tick');broadcastLobby();if(sel.evoOn)djSay('Entwicklungen im Duell? Jetzt wird es wild.')}
 if(clickR(BER()[0],246,BER()[2],24)){
  if(online&&NET.role==='host'&&sel.lock[0]){if(canStart())goStart();else say(sel.gm==='duel'?'Duell braucht genau 2 Spieler':'Alle muessen BEREIT sein')}
  else if(sel.ctrl==='local'){if(!sel.lock[0])lockCur(0);else if(!sel.lock[1])lockCur(1)}
  else lockCur(me,!sel.lock[me])}
 if(sel.ctrl==='cpu'&&!sel.zum&&sel.lock[0]&&!sel.lock[1]){sel.cpu++;if(sel.cpu%4===0){const i=HWAHL.zufall();if(i!==sel.c[1]){sel.c[1]=i;sel.pv[1]=mkPrev(i);sfx('tick')}}if(sel.cpu>40)lockCur(1)}
 if(sel.zum){if((sel.ctrl==='local'?[0,1]:[0]).every(s=>sel.lock[s])){ZULETZT.merk();scene='menu'}return}
 if(!online&&lobbySlots().every(s=>sel.lock[s])){if(++sel.st>70){sel.st=0;goStart()}}else sel.st=0;
 if(toast&&toast.l>0)toast.l--;
}
// Online schaltet der Host zwischen den drei Spielen um, erst nach seiner Heldenwahl
// Online wechselt der Host reihum: 3 GEGEN 3, SURVIVAL (bis 4 Spieler, nur 3D), WELLEN, DUELL. Mit 4 Spielern geht es vom Survival zurueck zum 3 gegen 3
function spielWeiter(){const n=Object.keys(NET.conns).length+1;
 if(sel.gm==='arena'&&!sel.srv&&n<=4&&K3D.webgl()){sel.srv=true;sel.v3=true;sel.rnd=false;sel.world=0}else if(sel.srv&&n>3)sel.srv=false;else{sel.srv=false;sel.gm={waves:'duel',duel:'arena',arena:'waves'}[sel.gm];rueckeAuf()}
 sfx('tick');broadcastLobby()}
const evoArr=side=>[0,1,2,3].map(t=>t<sel.es[side]?sel.eb[side][t]:-1);
const EVB={x:RX,sy:191,lab:['BASIS','LV5','LV10','LV17','LV23'],
 tab:i=>[RX+i*(RW()+2)/5,190,(RW()+2)/5-2,14],weg:t=>[RX+(t%2)*(RW()+4)/2,207+(t>>1)*19,(RW()-4)/2,17]};   // Formen und Wege: [x, y, Breite, Hoehe]
const evoWidget=(ci,side)=>sel.gm==='duel'&&sel.evoOn&&ci===sel.c[side];
function stepEvoPick(side){const ci=sel.c[side];if(!evoWidget(sel.desc,side)||sel.lock[side])return;let ch=false;
 for(let i=0;i<5;i++)if(clickR(...EVB.tab(i))){sel.es[side]=i;ch=true}
 for(let t=0;t<sel.es[side];t++)if(clickR(...EVB.weg(t))){sel.eb[side][t]^=1;ch=true}
 if(anyP(['KeyE'])){sel.es[side]=(sel.es[side]+1)%5;ch=true}
 if(ch){sfx('tick');sel.dpv=null;syncPick(side)}}
function drawEvoPick(ci,side){const x=EVB.x,es=sel.es[side];
 for(let i=0;i<5;i++){const[bx,by,bw,bh]=EVB.tab(i),on=i===es;ctx.fillStyle=on?'#6a3aa0':'#1a1430';ST.rund(bx,by,bw,bh,3);ctx.fill();ctx.strokeStyle=on?'#e0c0ff':'#4a3a6a';ctx.lineWidth=1;ctx.stroke();ANZ.zeile(EVB.lab[i],bx+bw/2,by+3,bw-4,on?'#fff':'#9a8ab8')}
 if(!es){txt('Normale Form ohne Entwicklung',x,212,8,'#7a6a9a');ANZ.zeile('Hoehere Form = mehr Leben und Schaden',x,226,RW(),'#7a6a9a','left');return}
 for(let t=0;t<es;t++){const[bx,by,bw,bh]=EVB.weg(t),E=EVO[ci][t][sel.eb[side][t]],gc=E.look.glow||E.look.wg||'#c080ff';
  ctx.fillStyle='#120c22';ST.rund(bx,by,bw,bh,3);ctx.fill();ctx.strokeStyle=gc;ctx.lineWidth=1;ctx.stroke();
  txt(EVB.lab[t+1].slice(2),bx+4,by+5,8,'#9a8ab8');const b=bw-28,g=Math.min(8,b/E.n.length|0);ANZ.zeile(E.n,bx+23,by+5,b,'#fff','left');if(E.n.length*g+18<b)txt('<>',bx+bw-3,by+5,8,gc,'right')}}
function arCan(){return sel.ctrl!=='online'||NET.role==='host'}
// 3D-Ansicht: waehlbar, wenn freigegeben (K3D.an); Gaeste sehen die Wahl des Hosts auch ohne Freigabe
function k3an(){return typeof K3D!=='undefined'&&K3D.an()}
const ar3Rows=()=>k3an()||sel.v3;
// ---------------------------------------------------------- GROSSER HELD, dahinter seine Bestie
// Die Bestie wird auf eine eigene Flaeche gemalt und nur jedes zweite Bild erneuert. Sie macht die Schlaege des Helden mit (beastTarget)
const BUEHNE=(()=>{const BW=290,BH=190,FX=120,FY=176,B={cv:null,ci:-1,t:-9,st:{l:0,j:0,r:0,d:0,br:0,air:0},eye:[0,0],k:1};
 const MASS={dragon:[1.22,-8,0],trex:[1.2,-12,0],trike:[1.42,-40,-34],serpent:[.98,44,0],wolf:[1.5,-30,0]};   // Groesse, Versatz x und y, damit Kopf und Ruecken neben dem Helden zu sehen sind
 function bestie(ci,p,x,gy){const b=CHARS[ci].beast,[k,ox,oy]=MASS[b.type];if(!B.cv){B.cv=document.createElement('canvas');B.cv.width=BW*HDL;B.cv.height=BH*HDL;B.cv._ss=HDL}
  if(B.ci!==ci){B.ci=ci;B.t=-9;B.st={l:-.3,j:.8,r:0,d:0,br:0,air:0}}
  if(tick-B.t>1||tick<B.t){B.t=tick;const z=p?beastTarget(p,9):{l:0,j:0,r:0,d:0,br:0,air:0};z.br=0;z.air=0;if(!p||p.act==='idle'){z.l=.06*Math.sin(tick*.03);z.j=.12+.1*Math.sin(tick*.05)}lerpBS(B.st,z);
   const c=B.cv.getContext('2d');c.setTransform(HDL,0,0,HDL,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,BW,BH);c.save();c.translate(FX+ox,FY+oy);c.scale(k,k);c.translate(-B.st.r*14,0);const q=BEASTFN[b.type](c,b,B.st,tick);c.restore();
   c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,0,0,BH);const dunkel=b.type==='serpent'||b.type==='dragon'&&!b.beak;g.addColorStop(0,dunkel?'rgba(90,150,190,.2)':'rgba(8,26,44,.22)');g.addColorStop(1,'rgba(4,14,26,.75)');c.fillStyle=g;c.fillRect(0,0,BW,BH);c.globalCompositeOperation='source-over';B.eye=[ox+(q.eye[0]-B.st.r*14)*k,oy+q.eye[1]*k];B.k=k}
  ctx.drawImage(B.cv,x-FX,gy-FY,BW,BH);const ex=x+B.eye[0],ey=gy+B.eye[1],r=1.7*B.k;ctx.save();ctx.globalAlpha*=.35;circ(ctx,ex,ey,r*2.6,b.eye);ctx.globalAlpha=1;circ(ctx,ex,ey,r,b.eye);ctx.restore()}
 // x0..x1 ist die Flaeche links von der Spalte
 function zeichne(ci,C,p,side,x0,x1){const gy=234,m=(x0+x1)/2-8,w=x1-x0;ctx.save();ctx.beginPath();ctx.rect(x0,60,w,187);ctx.clip();
  const g=ctx.createRadialGradient(m,190,8,m,190,w*.62);g.addColorStop(0,'rgba(95,232,255,.3)');g.addColorStop(1,'rgba(95,232,255,0)');ctx.fillStyle=g;ctx.fillRect(x0,60,w,187);
  bestie(ci,p,m,gy-3);ell(ctx,m,gy+1,62,9,'rgba(2,8,16,.6)');ctx.strokeStyle=PCOL[side];ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(m,gy+1,62,9,0,0,7);ctx.stroke();
  const k=Math.min(2.5,158/(50*C.scale+12));drawFighter(ctx,C,m-6,gy,1,poseOf(p),k,{shadow:true,gy,trail:TRAIL.sel||(TRAIL.sel=[]),atk:isAtk(p),flap:C.fly&&p.act!=='idle'?1:0});ctx.restore()}
 return{zeichne,bestie}})();
// KLEINE WERTE (W1): KRAFT, TEMPO, REICHWEITE, RUESTUNG, wo die Entwicklungen den Platz der grossen Balken brauchen (eigener Held im 3 gegen 3 und SURVIVAL). Fuer Mitstreiter und in Wellen und Duell bleiben die grossen
// Eine Zeile ganz unten in der Tafel, die Buehne bleibt frei
const WNAM=['KRAFT','TEMPO','REICHW.','RUESTUNG'];
const WERTE1=(()=>{
 const balken=(ci,j,x,y,b,c)=>{const w=(b+1)/5;for(let i=0;i<5;i++){ctx.fillStyle=i<STATS[ci][j]?c:'#2a3e4e';ctx.fillRect(x+i*w,y,w-1,4)}};
 function mal(ci,c){const w=(RW()+8)/4,y=RW()<230?230.5:226.5;ctx.fillStyle='rgba(120,170,195,.28)';ctx.fillRect(RX,y,RW(),.8);WNAM.forEach((l,j)=>{const x=RX+j*w;txt(l,x,y+2.5,6,'#b4ccd8','left',null);balken(ci,j,x,y+9.5,w-8,c)})}   // schmal: ein Text mit vier Zeilen reicht bis 229
 return{mal}})();
const selLook=(ci,side)=>evoWidget(ci,side)?evoArr(side):AEVO.an()?AEVO.arr(side):null;
function drawDetail(ci,side){const C=CHARS[ci],p=sel.dpv,col=PCOL[side],x=RX,R=RX+RW(),x0=-OX,x1=RX-5,M=(x0+x1)/2;
 const EW=evoWidget(ci,side),AE=AEVO.an(),PC=EW?lookC(ci,evoArr(side)):AE?lookC(ci,AEVO.arr(side)):C;
 const V=vorfuehr(ci),wart=!SEL3.da&&dreiWartet(),VS=!wart&&(!SEL3.da&&(!attPlatz()||sel.tab>=0)||grossBild())?vorspiel(ci,side,V):null;
 if(VS)VORSCHAU.fenster(VS,x0+4,62,x1-x0-7,184);
 else if(!SEL3.da&&!wart){if(V.k&&!attPlatz()){const s=1.12;ctx.fillStyle='rgba(2,16,28,.6)';ctx.fillRect(x0,62,x1-x0,184);ctx.save();ctx.beginPath();ctx.rect(x0,78,x1-x0,168);ctx.clip();ctx.translate(M-82*s,224);ctx.scale(s,s);DEMO.zeichne(ci,V.k,V.t,PC);ctx.restore()}
  else if(p)BUEHNE.zeichne(ci,PC,p,side,x0,x1)}
 if(lobbySlots().length>1)ST.marke(slotLabel(side),M,SEL3.da&&!VS?231:64,{al:'center',c:col,rand:col});
 ST.tafel(x-6,62,R-x+12,184,{bg:'rgba(5,13,23,.84)'});
 const es=EW?sel.es[side]:0,HW=!es&&typeof HWERT!=='undefined'&&HWERT.wahl(ci),hp=es?Math.round(C.hp*(1+.1*es)):HW?HW.w.leben:C.hp,hl=String(hp).length*8+16;
 KWAHL.knopf(ci);if(KWAHL.offen())return KWAHL.tafel(ci);
 {const q=SELKARTE.gr(ci),pn=sel.gm!=='duel'?(String(POKALE.stand().p[ci]||0).length+4)*8+16:0,mw=ST.misst(q.n,8)+10,g=clamp((R-x-pn-mw-8)/C.short.length,10,16);
  ST.gross(C.short,x,66+(16-g)/2,g,ST.F.gold,'left');ST.marke(q.n,x+C.short.length*g+7,67,{c:q.r,rand:q.a})}   // Stufe neben dem Namen
 ANZ.zeile(C.title,x,86,R-x-hl-6,'#ffffff','left');
 herz(R-hl+5,90,es?'#7dff9a':'#ff7a84');txt(String(hp),R,86,8,es?'#7dff9a':'#ffd0d4','right');
 if(es)txt('SCHADEN +'+es*8+'%',R,97,8,'#7dff9a','right');
 if(AE)AEVO.draw(ci,side);else if(!(HW&&HWERT.gross(ci,x,attPlatz()?100:108,R-x,col))){const h=(R-x)/2,b=(h-54)/5;WNAM.forEach((l,j)=>{const xx=x+(j%2)*h,yy=(attPlatz()?100:108)+(j>>1)*11;txt(l,xx,yy+.5,6,'#a3bcc8','left',null);
   for(let i=0;i<5;i++){ctx.fillStyle=i<STATS[ci][j]?col:'#1c2c3a';ctx.fillRect(xx+50+i*b,yy,b-1.5,6)}})}
 drawAtt(ci);if(AE&&!infoAn())WERTE1.mal(ci,col);
 if(EW)drawEvoPick(ci,side)}
function herz(x,y,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y+4);ctx.bezierCurveTo(x-7,y-1,x-3,y-6,x,y-2);ctx.bezierCurveTo(x+3,y-6,x+7,y-1,x,y+4);ctx.fill()}
// ---------------------------------------------------------- DIE 3D-BUEHNE DER HELDENWAHL. da = das 3D-Bild steht, dann fallen die 2D-Figuren weg
const SEL3=(()=>{const S={da:false};let ci=-1,ab=-99,wi=1.1,wt=0,wiT=-1;
 const tF=()=>tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1);   // Zeit mit Bruchteil: Fallen und Drehen laufen bei 60 und 120 Hz gleich schnell und ohne Stufen
 const f2d=f=>H/2/(.2309*f);   // Abstand der Kamera, bei dem eine Laengeneinheit f Bildpunkte gross ist
 function wahl(side){const c=sel.desc,M=(-OX+RX-6)/2,V=vorfuehr(c),evo=selLook(c,side),ar=sel.gm==='arena',br=RX-6+OX;
  if(c!==ci){if(ci>=0&&tick-wt<30)ab=tick;ci=c}wt=tick;const fall=clamp((tF()-ab)/11,0,1),h={id:'ich',ci:c,y:(1-fall)*(1-fall)*34,evo};let f=2.35,x=0,demo=null,z=B3D.blick(c);
  const s=vorspiel(c,side,V);let pi=.05,bo=226+FAECHER.dy(),kz=0;
  if(s&&ar){const D=VORSCHAU.kamera(s,br);f=D.f;x=D.x;kz=D.z;z=VORSCHAU.BLICK;pi=.17;bo=198+FAECHER.dy()+f*8;demo={id:'ich',s}}
  else if(s){const p=s.held;if(isAtk(p))Object.assign(h,{act:p.act,at:p.at,mv:p.mv})}   // 2D-Spielarten: der grosse Held macht dieselbe Bewegung mit
  if(fall<1&&ab>0)h.act='jump';f=Math.min(f,140/B3D.hoch('ich'));{const t=tF(),d=wiT<0?1:clamp(t-wiT,0,5);wiT=t;wi+=(z-wi)*(1-Math.pow(.86,d))}h.a=wi;return{helden:[h],kam:{d:f2d(f),hh:33,pitch:pi,sx:M,sy:bo-33*f,x,z:kz},demo}}
 // Reihe von Helden nebeneinander: L=[{id,ci,x (Bildpunkte),al,lo (seit wann bereit),c Ringfarbe}], f Groesse, gy Boden, oben Platz fuer den Kopf
 function reihe(L,f,gy,oben=88){f=Math.min(f,...L.map(q=>(gy-oben)/B3D.hoch(q.id)));const d=f2d(f);return{helden:L.map(q=>{const x=(q.x-W/2)/f,t=q.lo==null?-1:tick-q.lo;return{id:q.id,ci:q.ci,x,a:q.a??B3D.blick(q.ci)+Math.atan(x/d),al:q.al??1,art:t>=0&&t<110?'sieg':undefined,ring:q.c,y:t>=0&&t<14?Math.sin(t/14*Math.PI)*9:0}}),kam:{d,hh:33,pitch:.05,sx:W/2,sy:gy-33*f,x:0}}}
 S.mal=side=>{const o=stageMode()?buehneHelden(reihe):wahl(side);if(o)o.welt=uiWelt();const d=!!o&&B3D.zeige(o);if(d&&o.demo)VORSCHAU.bild3(o.demo.s,B3D.punkt);for(const q of PLAETZE)if(sel.present[q])B3D.foto(sel.c[q],'ganz');S.da=d&&B3D.da>.5;if(!d||B3D.da<1){ctx.save();if(d)ctx.globalAlpha=1-B3D.da;uiBG(.6);ctx.restore()}
  if(d){ST.schleier('o',70,.75*B3D.da);ST.schleier('u',60,.6*B3D.da);ST.schleier('l',90,.4*B3D.da)}};
 return S})();
// Die ruhenden 2D-Koepfe (Wellen, Duell): je Held einmal gemalt, dann nur noch als Bild auf den Grund der Karte gesetzt
const KOEPFE=(()=>{let k='',da={};
 return{mal(i,x,y){const r=Math.min(4,cv.width/CW||1),q=r.toFixed(2);if(q!==k){k=q;da={}}let b=da[i];
  if(!b){b=document.createElement('canvas');b.width=Math.ceil(37*r);b.height=Math.ceil(42*r);const c=b.getContext&&b.getContext('2d');if(!c)return false;c.scale(r,r);drawFighter(c,CHARS[i],18.5,5+50*CHARS[i].scale*.95,1,IDLE,.95);da[i]=b}
  ctx.drawImage(b,x,y,37,42);return true}}})();
function drawSelect(){   // im 3 gegen 3 und Showdown gehoert der Bildschirm nach BEREIT der Wartelobby (wartelobby.js)
 if(sel.wsel){drawWorlds();meldung(150);return}
 const online=sel.ctrl==='online',me=mySlot(),ps=pickerSide();SEL3.mal(ps);
 const title={bots:sel.srv?SBOT.titel():'3 GEGEN 3 - WAEHLE DEINEN HELDEN',solo:'WELLEN - WAEHLE DEINEN HELDEN',cpu:'DUELL - WAEHLE DEINEN HELDEN',local:sel.lock[0]?'DUELL - SPIELER 2 WAEHLT':'DUELL - SPIELER 1 WAEHLT',online:'ONLINE-LOBBY'}[sel.ctrl];
 txt(title,6,3,8,'#f0d080');
 if(online){txt('CODE: '+NET.code,300,3,8,'#fff2c0','right');btn(306,0,66,15,'TEILEN',false);txt(sel.srv?'SURVIVAL':{waves:'WELLEN',duel:'DUELL',arena:'3 GEGEN 3'}[sel.gm],112,3,8,'#9fe8ff')}
 if(sel.gm==='waves'&&!online){const r=REC[sel.diff];txt('REKORD '+DIFF[sel.diff].n+': '+recTxt(r),474,3,8,'#ffd040','right')}
 if(FAECHER.da())FAECHER.grund();if(FAECHER.da())for(const i of FAECHER.malen()){const ks=KS(i),x=PX(i),y=PY(i),C=CHARS[i],front=i===sel.c[ps],vorn=i===FAECHER.wer(),F=B3D.foto(i,'kopf'),leer=!F&&dreiWartet();ctx.save();if(ks<1){ctx.translate(x,y);ctx.scale(ks,ks);ctx.translate(-x,-y)}
  if(F)SELKARTE.karte(ctx,i,x,y,vorn,F,vorn?Math.sin(clamp((tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1)-(sel.ct||0))/18,0,1)*Math.PI)*1.5:0);
  else if(leer){ctx.fillStyle='#0c2030';ST.rund(x,y,37,42,4);ctx.fill();const n=C.short||C.name,g=Math.min(6,33/n.length);txt(n,x+18.5,y+21-g/2,g,'#8fb4c4','center')}   // das 3D-Bild kommt gleich, bis dahin der Name, kein 2D-Kopf dazwischen
  else if(SELKARTE.grund(ctx,i,x,y),!front&&KOEPFE.mal(i,x,y)){}
  else{
   ctx.save();ctx.beginPath();ctx.rect(x,y,37,42);ctx.clip();const k=.95,gy=y+5+50*C.scale*k;
   if(front){const nod=Math.sin(clamp((tick-(sel.ct||0))/18,0,1)*Math.PI)*1.6;drawFront(ctx,C,x+18.5,gy,k,tick,nod)}else drawFighter(ctx,C,x+18.5,gy,1,IDLE,k);ctx.restore()}
  if(!F)SELKARTE.rand(ctx,i,x,y,vorn);
  const hier=lobbySlots().filter(s=>sel.present[s]&&sel.c[s]===i),eng=hier.length>4;if(lobbySlots().length>1)hier.forEach((s,j)=>{ctx.strokeStyle=PCOL[s];ctx.lineWidth=2;const o=j*2;ST.rund(x+1+o,y+1+o,35-o*2,40-o*2,4);ctx.stroke();
   });ctx.restore();if(lobbySlots().length>1)hier.filter(s=>sel.ctrl==='local'||s!==me).forEach((s,j)=>{const w=37*ks-3,ny=y+42*ks-9-j*8;ctx.fillStyle='rgba(3,9,17,.86)';ST.rund(x+1.5,ny,w,8,2);ctx.fill();   // wer hier steht: Schild im Fuss der Kachel, der eigene Held ist gross und braucht keins
   ANZ.zeile(sel.ctrl==='local'||/^SPIELER/.test(slotLabel(s))?'P'+(s+1):slotLabel(s).slice(0,5).trim()+(sel.lock[s]?'+':''),x+18.5*ks,ny+1.5,w-1,PCOL[s],'center',6)})}
 if(stageMode())drawStage();else{ctx.save();ctx.translate(0,FAECHER.dy());try{drawDetail(sel.desc,ps)}finally{ctx.restore()}}
 btn(6,250,80,18,'ZURUECK',false);
 const host=NET.role==='host',diffBtn=sel.gm==='waves'&&(sel.ctrl==='solo'||host);
 if(online&&host&&stageMode())btn(92,250,110,18,'SPIEL: '+{waves:'WELLEN',duel:'DUELL'}[sel.gm],false);
 if(diffBtn){const bx=online?208:150;btn(bx,250,180,18,'',false);txt('STUFE: '+DIFF[sel.diff].n,bx+90,255,8,DIFF[sel.diff].c,'center')}
 else if(online&&sel.gm==='waves')txt('STUFE: '+DIFF[sel.diff].n,W/2,255,8,DIFF[sel.diff].c,'center');
 else if(sel.srv&&SBOT.leiste()){}   // dort stehen DU und die zwei Mitstreiter (survival_bots.js)
 else if(sel.zum&&sel.gm==='arena')txt('Nochmal tippen = nehmen',W/2,255,8,'#7a9aaa','center');
 else if(sel.gm==='arena')txt(sel.srv?'Danach: Welle um Welle':'Danach: Modus und Karte',W/2,255,8,'#9fe8ff','center');
 else if(sel.gm==='duel'&&(!online||host)){const bx=online?208:150;btn(bx,250,180,18,'',false);txt('ENTWICKLUNGEN: '+(sel.evoOn?'AN':'AUS'),bx+90,255,8,sel.evoOn?'#c080ff':'#7a9aaa','center')}
 else if(online&&sel.gm==='duel'&&sel.evoOn)txt('ENTWICKLUNGEN: AN',W/2,255,8,'#c080ff','center');
 else if(online)txt(NET.status&&!NET.status.startsWith('Verbunden')?NET.status:'Host waehlt Modus',W/2,255,8,'#7a9aaa','center');
 else txt(sel.ctrl==='local'?'P1: A/D + F    P2: PFEILE + ,':'Tippen = waehlen, nochmal = bereit',W/2,255,8,'#7a9aaa','center');
 const ml=sel.lock[me],rl=sel.zum?'NEHMEN':online&&host&&ml?'START':ml&&sel.ctrl!=='local'?'BEREIT X':'BEREIT';
 {const st=rl==='START',aus=st&&!canStart();ST.knopf(...BER(),rl,{art:aus?'aus':st||!ml?'gold':'norm',g:8,hi:!TOUCH.on&&!aus&&(st||!ml)})}
 if(online&&host&&NET.status&&!NET.status.startsWith('Raum offen')){ctx.fillStyle='rgba(40,10,10,.92)';ctx.fillRect(-OX,44,CW,14);txt(NET.status,W/2,47,8,'#ffb0a0','center')}
 if(NET.raus){const m=(RX-5-OX)/2,b=Math.min(290,RX-5+OX-64);ST.tafel(m-b/2,81,b,14,{c:'#b08a3a',bg:'rgba(54,38,12,.9)'});ANZ.zeile(RAUS_T,m,84,b-8,'#ffe9a0')}
 meldung(150)
}

