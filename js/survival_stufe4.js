// Fallen Thrones - SURVIVAL: STUFE 4 der Bauten. ALLE Werte, Namen und Texte der Stufe 4 stehen nur hier (Startwerte, gerechnet, kein Balance-Test).
// =====================================================================================
// Wunsch des Nutzers 30.12.2026: Turm und Moerser je 2 Formen, Kaserne 1 Form und 3 neue Kumpane.
// Keine neue Wahl: die Form folgt aus dem Weg der Stufe 2 (b.w1), die Wirkung aus Stufe 3 (b.w2) bleibt und wird staerker. Gespeichert wird nur b.lv = 4, w1 und w2 bleiben stehen.
//  Turm: DAUERFEUER -> PFEILORKAN, DURCHSCHLAG -> DONNERTURM. Moerser: SCHNELLFEUER -> SPERRFEUER, BRANDGRANATE -> VULKAN. Kaserne: KOENIGSBURG, der Kumpan folgt aus RITTER, SCHUETZE oder TANK
// Wer liest das: survival_bau.js (Preis, Leben, Kampf), survival_upgrade.js (Tafel), survival_truppen.js (Kumpane), survival_lexikon.js. Bilder: bauten3d_stufe4.js, truppen3d_stufe4.js, effekte3d_stufe4.js
// SCHALTER in der Adresse, gilt bis zum naechsten Laden: ?stufe4=0 = Stufe 3 ist wieder die hoechste, alles wie in Version 75. Im Spiel: STUFE4.setze(0). Online gilt die Wahl des Hosts (cfg.s4 im Startpaket).
// Muss vor survival_bau.js geladen sein.
// =====================================================================================
const STUFE4=(()=>{
 // ---------------------------------------------------------- KAUF UND LEBEN
 const AB=10,                    // frei in der Pause nach Welle AB (dort faellt der zweite Boss)
  PREIS=9,                       // mal Grundpreis der Bauart und Wellen-Aufschlag. Zum Vergleich: Stufe 2 kostet 2.2, Stufe 3 kostet 4.5
  HP=4.2,                        // Leben des Baus mal Grundwert (Stufe 3: 2.7)
  TAKT=840,                      // Kaserne: Bilder, bis ein gefallener Kumpan ersetzt wird (Stufe 3: 960)
  MISCH=1,                       // Kaserne: 1 = ein Kumpan und eine Endform der Stufe 3, 0 = zwei Kumpane
  LEB=3.2,SCH=3,                 // Leben und Schaden der Truppen auf Stufe 4 mal Grundwert (Stufe 3: 2.16 und 2.1)
  KOPF=48,SCHILD=84,             // Hoehe der Schussluke (Stufe 3: 46), Hoehe des Preisschilds (Stufe 3: 80)
  // Groesse im Bild je Form [Breite, Hoehe]. Schluessel: Turm und Moerser w2, Kaserne w1. Wunsch des Nutzers 30.12.2026: nur minimal groesser als dieselbe Stufe 3, Umriss hoechstens 5 bis 10 Prozent
  MASS={salve:[1.24,1.26],eis:[1.26,1.16],gift:[1.3,1.23],sturm:[1.27,1.27],doppel:[1.26,1.17],splitter:[1.24,1.17],frost:[1.24,1.16],inferno:[1.22,1.17],ritter:[.98,1.04],schuetze:[.98,1.04],tank:[.96,1.04]},
  DURCH=.54;                     // so durchlaessig wird die Koenigsburg, wenn der eigene Held oder ein Kumpan dahinter steht (0 = nie)
 // ---------------------------------------------------------- FORMEN: Weg der Stufe 2 -> Form
 const FORM={arrow:{schnell:'orkan',schwer:'donner'},mortar:{feuer:'sperrfeuer',flamme:'vulkan'},spawn:{ritter:'drachenritter',schuetze:'phoenix',tank:'golem'}};
 // Kampf. mf = Schaden mal Stufe 3
 //  orkan: jeder jede-te Schuss schickt dazu rund Pfeile ringsum, jeder mit rf vom normalen Schaden
 //  donner: der erste Treffer jedes Pfeils springt als Blitz auf bis zu sprung Monster im Umkreis sr, mit sf vom Schaden
 //  sperrfeuer: jeder jede-te Schuss wirft dazu salve Granaten im Ring sr um das Ziel, jede mit vf vom Schaden
 //  vulkan: jede Bodenflaeche bricht am Ende aus: Schaden af im Umkreis Flaeche + ar, dann fliegen brocken Stueck bis weite weit (Radius bk, Schaden bf). Eis betaeubt dabei (st mal 6 Bilder, nicht beim Boss)
 const Z={orkan:{mf:1.35,jede:6,rund:12,rf:.8},donner:{mf:1.4,sprung:3,sr:62,sf:.4},sperrfeuer:{mf:1.3,jede:4,salve:6,sr:44,vf:.7},vulkan:{mf:1.3,ar:8,af:.8,st:8,brocken:3,bf:.45,bk:26,weite:62}};
 // Kumpane, gleiche Felder wie ZA in survival_truppen.js. sz.art stampf = Kreis um sich herum, ohne Drehung. sz.breit = halbe Breite des Flugs
 const TRUPP={
  drachenritter:{n:'DRACHENRITTER',fig:'t_drache',hp:2500,dm:80,sp:1,r:12,reich:32,ws:14,wr:14,cd:15,kb:4,viele:4,sz:{t:'a_tdrache',art:'kegel',R:98,f:2.8,ws:20,wr:26,cd:420}},
  phoenix:{n:'PHOENIXSCHUETZE',fig:'t_phoenix',hp:1100,dm:70,sp:1,r:9,weit:180,abst:72,ws:18,wr:12,cd:20,sv:8,durch:4,sz:{t:'a_tphoenix',art:'linie',R:250,weit:200,breit:16,f:2.8,ws:20,wr:16,cd:420}},
  golem:{n:'STEINGOLEM',fig:'t_golem',hp:4600,dm:54,sp:.66,r:14,reich:24,ws:18,wr:18,cd:36,kb:9,st:6,viele:5,spott:110,fest:1,sz:{t:'a_tbeben',art:'stampf',R:84,f:2.6,ws:24,wr:26,cd:470}}};
 // ---------------------------------------------------------- TEXTE wie WG in survival_upgrade.js: n Name, d ein Satz, k dasselbe kurz, c Farbe
 const W={
  orkan:{n:'PFEILORKAN',d:'Ab und zu fliegen Pfeile nach allen Seiten',k:'Pfeile nach allen Seiten',c:'#ffc83a'},
  donner:{n:'DONNERTURM',d:'Treffer springen als Blitz auf andere Monster',k:'Blitz springt weiter',c:'#8fb4ff'},
  sperrfeuer:{n:'SPERRFEUER',d:'Ab und zu regnen viele Granaten auf einmal',k:'Regen aus Granaten',c:'#ffb43a'},
  vulkan:{n:'VULKAN',d:'Feuer und Eis am Boden explodieren am Ende',k:'Boden explodiert am Ende',c:'#ff5a2a'},
  drachenritter:{n:'DRACHENRITTER',d:'Speit eine breite Welle aus Drachenfeuer',k:'Speit Drachenfeuer',c:'#ff6a3a'},
  phoenix:{n:'PHOENIXSCHUETZE',d:'Schickt einen Feuervogel durch alle Monster',k:'Feuervogel fliegt durch alle',c:'#ffc04a'},
  golem:{n:'STEINGOLEM',d:'Stampft auf: Die Erde bebt, alle stehen still',k:'Erdbeben haelt alle an',c:'#8fd8c0'}};
 const welle=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv?Wv.srv.welle|0:0;
 // Form eines Baus auf dem Weg zu oder auf Stufe 4 (Schluessel aus W), '' = keine
 const form=b=>b&&FORM[b.ty]&&FORM[b.ty][b.w1]||'';
 // AN = Wahl auf diesem Geraet, RUNDE = was in der laufenden Runde gilt (beim Gast die Wahl des Hosts, fehlt sie: aus)
 let AN=1,RUNDE=null;try{if(new URLSearchParams(location.search).get('stufe4')==='0')AN=0}catch(e){}
 {const s0=sendAll;sendAll=function(o){if(o&&o.t==='start'&&o.cfg&&o.cfg.srv){if(AN)o.cfg.s4=1;else delete o.cfg.s4}return s0(o)}}
 {const s0=startArena;startArena=function(cfg){RUNDE=NET.role==='guest'?cfg&&cfg.s4?1:0:null;return s0(cfg)}}
 const an=()=>!!(typeof scene!=='undefined'&&scene==='arena'&&RUNDE!==null?RUNDE:AN);
 const frei=()=>an()&&welle()>=AB;
 // Nur Bild: wie viel Rauch, Funken und Spuren ein Geschoss der Stufe 4 bekommt. Bis fuenf Tuerme und Moerser der Stufe 4 voll (1), darueber teilen sie sich dieselbe Menge. Geschoss, Treffer und Trefferkreis bleiben
 const DICHT=5,DMIN=.3;let dT=-1,dW=null,dV=1;const dichte=()=>{if(dT!==tick||dW!==Wv){dT=tick;dW=Wv;let n=0;for(const b of Wv&&Wv.bau||[])if(b.lv>3&&b.ty!=='spawn'&&!b.tot)n++;dV=n>DICHT?Math.max(DMIN,DICHT/n):1}return dV};
 return{dichte,an,setze(v){AN=v?1:0},AB,PREIS,HP,TAKT,MISCH,LEB,SCH,KOPF,SCHILD,MASS,DURCH,FORM,Z,TRUPP,W,form,frei}})();
