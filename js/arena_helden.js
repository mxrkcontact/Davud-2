// Fallen Thrones - 3 gegen 3: WERTE DER HELDEN. Nur Zahlen und Formen, alles an einer Stelle. CHARS (Wellen, Duell) bleibt davon unberuehrt.
// Wie die Attacken wirken und aussehen: arena_attacken.js. Zielen: arena_steuer.js. Bots: arena_bots.js. Texte und Vorfuehrung: arena_texte.js
// =====================================================================================
const AH=(()=>{
 // TEMPO: ein Feld sind rund 22 Punkte. Gelaufen wird mit 2,2 bis 3 Feldern je Sekunde (in 3D 6 % mehr, arena_neu5.js), Schuesse fliegen rund 10 bis 12 Felder je Sekunde.
 // Wer laeuft, kann also einem Schuss aus der Ferne noch ausweichen, und jeder Angriff ist einzeln zu sehen.
 // 100 Prozent Schaden sind EINS Punkte auf dem Balken des Gegners (REGEL.schaden ist schon drin). Es wird seltener geschossen als frueher, dafuer zaehlt jeder Treffer mehr:
 // gerechnet, nicht gemessen: 27 Punkte je Treffer bei 153 Leben, also 5 bis 6 Treffer. Der Schaden auf Dauer ist derselbe wie vorher (EINS 25 bei 1,5 mal so schnellem Nachladen)
 const EINS=38,LEBEN=1.4,LAUF=1;    // LEBEN: Leben im Kampf = hp * LEBEN. LAUF: so schnell laeuft man waehrend einer Attacke (1 = wie immer)
 const FLUG=48,ZUND=18;             // Wurf: Bilder in der Luft, dann bis zur Explosion
 const MAUER=.66;                   // Anteil des Schadens an Mauern: sie halten so viele Treffer aus wie frueher
 const PAUSE=240,DASHV=.77,DASHT=2; // Dash: Bilder bis zum naechsten (4 s, frueher 3 s), Tempo gegenueber den Wellen, Bilder laenger
 const RUHE=1.4;                    // Spezial: so viel laenger laedt es als in den Wellen
 const BILD=.74;                    // Groesse der Figuren im Bild (Wellen: .82). Getroffen wird unveraendert
 const SPR={2:30,3:12};             // Sprung der Spezialattacke: Bilder in der Luft je Held (Vorgath, Kael)
 // Je Held: v Lauftempo, Punkte je Bild. In den Attacken: v Flugtempo je Bild. Formen: faecher {r Laenge, w halber Winkel}, linie {r, b halbe Breite, n Anzahl, sp Winkel dazwischen}, wurf und sprung {r Weite, k Wirkkreis}, kreis {k um den Helden}
 // hp Leben, d Schaden einer Ladung in Prozent, lade Bilder je Ladung, a Angriff, s Spezial (d Schaden), u Ultimate, ab Abstand, den ein Bot haelt (Anteil der Reichweite)
 const W=[
  {hp:135,v:.9, d:78, lade:96, ab:.7, a:{f:'faecher',r:58,w:.95},      s:{f:'linie',r:165,b:16,d:105,v:4},       u:{f:'wurf',r:210,k:48}},             // Morvak
  {hp:170,v:.8, d:100,lade:120,ab:.7, a:{f:'faecher',r:62,w:1.05},     s:{f:'linie',r:150,b:22,d:120,v:3.8},     u:{f:'sprung',r:190,k:74}},           // Brakk
  {hp:150,v:.86,d:92, lade:102,ab:.6, a:{f:'faecher',r:50,w:Math.PI},  s:{f:'sprung',r:120,k:50,d:60,w:22},      u:{f:'kreis',k:58}},                  // Vorgath
  {hp:95, v:1.04,d:80,lade:66, ab:.6, a:{f:'faecher',r:44,w:.6},       s:{f:'sprung',r:150,k:34,d:100},          u:{f:'linie',r:170,b:14}},            // Kael
  {hp:78, v:.9, d:62, lade:118,ab:.85,a:{f:'linie',r:225,b:6,nah:.7,v:4.7}, s:{f:'linie',r:215,b:8,d:90,v:4.6}, u:{f:'linie',r:300,b:14,n:3,sp:.4}},  // Ulric
  {hp:82, v:.88,d:72, lade:115,ab:.8, a:{f:'wurf',r:185,k:32},         s:{f:'wurf',r:90,k:20,d:0},               u:{f:'wurf',r:220,k:46}},             // Malachar
  {hp:95, v:.97,d:85, lade:96, ab:.5, a:{f:'faecher',r:110,w:.46,v:4.2}, s:{f:'linie',r:140,b:18,d:19,v:3.9},    u:{f:'linie',r:225,b:34}},            // Lyra
  {hp:90, v:.92,d:66, lade:102,ab:.8, a:{f:'linie',r:175,b:6,n:3,sp:.15,v:3.9},s:{f:'wurf',r:165,k:46,d:90},     u:{f:'wurf',r:220,k:62}},             // Seraphine
  {hp:88, v:.9, d:58, lade:96, ab:.8, a:{f:'linie',r:190,b:6,v:4.3},   s:{f:'linie',r:200,b:10,d:110,v:3.6},     u:{f:'wurf',r:210,k:88}},             // Voltar
  {hp:80, v:.9, d:66, lade:118,ab:.8, a:{f:'wurf',r:185,k:34},         s:{f:'wurf',r:170,k:40,d:70},             u:{f:'wurf',r:200,k:80}},             // Sylva
  {hp:88, v:1,  d:64, lade:84, ab:.75,a:{f:'linie',r:165,b:11,v:4},    s:{f:'linie',r:190,b:24,d:60,v:2.6},      u:{f:'linie',r:280,b:24,n:3,sp:.3}},  // Zephira
  {hp:160,v:.83,d:92, lade:112,ab:.7, a:{f:'faecher',r:55,w:.85},      s:{f:'linie',r:175,b:18,d:110,v:4},       u:{f:'kreis',k:116}},                 // Ogruk
  // Die neuen fuenf (Startwerte, nicht gemessen). Eigene Felder: a.d2 Schaden der Faust (Rimor ohne Kopf), s.la Bilder (Grube liegt, Kopf liegt, Thron steht, unsichtbar),
  // s.fest Bilder festgehalten, s.mul staerkere Angriffe im Dunkeln (Nell), u.d Schaden, u.la Bilder (Wall, Riese), u.st Bilder erstarrt, u.fl Bilder auf der Flucht
  {hp:100,v:.9, d:60, lade:108,ab:.75,a:{f:'linie',r:160,b:7,v:4,bla:40,brems:.75},s:{f:'wurf',r:150,k:24,d:55,la:480,fest:60}, u:{f:'linie',r:130,b:66,d:30,la:480}},   // Gretje: a.bla Bilder gebremst nach Klumpen-Treffer, a.brems Tempo dabei
  {hp:122,v:.86,d:82, lade:102,ab:.55,a:{f:'faecher',r:72,w:1.1,d2:56},   s:{f:'wurf',r:170,k:30,d:70,la:300},      u:{f:'faecher',r:170,w:.55,d:40,st:50}},  // Rimor
  {hp:86, v:.96,d:66, lade:96, ab:.75,a:{f:'linie',r:150,b:10,v:5.2},    s:{f:'kreis',k:20,d:0,la:180,mul:1.45},   u:{f:'kreis',k:72,d:30,la:360}},           // Nell
  {hp:165,v:.84,d:90, lade:100,ab:.65,a:{f:'faecher',r:64,w:.8,r2:125,r3:150,la:.4,la3:.5}, s:{f:'linie',r:180,b:20,d:75,v:4.4,wd:15,wk:10,wu:16,pw:120}, u:{f:'faecher',r:150,w:.7,d:40,fl:90}},   // Tova: a.r2/r3 Lanze (LANGE LANZE), a.la/la3 Anteil der Lanze am Schaden; s.wd/wk/wu Seitwurf am Ende des Ansturms (Schaden, Wucht, Bilder betaeubt), s.pw Bilder PANDAWUT
  {hp:160,v:.78,d:94, lade:120,ab:.6, a:{f:'linie',r:115,b:22,v:3.6},    s:{f:'kreis',k:120,d:34,la:360},          u:{f:'sprung',r:150,k:90,d:60,st:50}}];   // Eskaron
 // SCHNELLER: alle Helden laufen um denselben Faktor schneller als die v oben (Wunsch nach etwas mehr Tempo). Gleicher Faktor fuer alle, damit die Verhaeltnisse bleiben.
 // Geschosse, Dash und Spezial-Spruenge bleiben gleich schnell. Auf 3 Stellen gerundet, damit das Verhaeltnis zwischen den Helden genau bleibt
 const SCHNELL=1.04;W.forEach(w=>w.v=Math.round(w.v*SCHNELL*1000)/1000);
 // ENTWICKLUNG (vor dem Kampf gewaehlt, p.evo[0] = 0 oder 1): veraendert die Spezialattacke. e = andere Masse, n/d = Karte in der Heldenwahl. Das Aussehen kommt weiter aus EVO
 const EV=[
  [{n:'STURMBRECHER',d:'Der Sturm reicht weiter und wirft Gegner weg.',e:{r:215}},{n:'BOLLWERK',d:'Nach dem Sturm schuetzt dich kurz ein Schild.'}],
  [{n:'NACHBEBEN',d:'Der Erdriss bricht kurz danach noch einmal auf.'},{n:'WEITES BEBEN',d:'Der Riss ist breiter und bremst laenger.',e:{b:32}}],
  [{n:'WIRBELSTURM',d:'Du wirbelst laenger und laeufst dabei schneller.'},{n:'BLUTKLINGE',d:'Jeder Treffer im Wirbel heilt dich.'}],
  [{n:'DOPPELSCHATTEN',d:'Danach kannst du sofort noch einmal springen.'},{n:'GIFTKLINGE',d:'Getroffene verlieren noch kurz Leben.'}],
  [{n:'DREIZACK',d:'Du wirfst drei Frostspeere im Faecher.',e:{n:3,sp:.2}},{n:'PERMAFROST',d:'Der Speer fliegt durch Gegner und bremst sie danach.'}],
  [{n:'LEGION',d:'Du rufst zwei Knechte statt einem.'},{n:'KNOCHENRITTER',d:'Du rufst einen Ritter, der viel mehr Schaden macht.'}],
  [{n:'BLUTRAUSCH',d:'Du wirbelst viel weiter.',e:{r:195}},{n:'VAMPIRKUSS',d:'Der Wirbel heilt dich doppelt.'}],
  [{n:'LICHTREGEN',d:'Das Siegel leuchtet noch ein zweites Mal auf.'},{n:'HEILIGES FEUER',d:'Das Siegel brennt zwei Sekunden weiter.'}],
  [{n:'STURMKUGELN',d:'Der Kugelblitz springt fuenfmal statt dreimal.'},{n:'EXPLOSIVLADUNG',d:'Der erste Treffer explodiert im Umkreis.'}],
  [{n:'WURZELNETZ',d:'Der Wurzelkreis ist viel groesser.',e:{k:56}},{n:'EISENWURZEL',d:'Die Wurzeln halten laenger und verletzen mehr.'}],
  [{n:'ORKAN',d:'Der Sturm ist groesser und weht weiter.',e:{r:225,b:33}},{n:'ZWILLINGSSTURM',d:'Zwei Wirbelstuerme statt einem.',e:{n:2,sp:.36}}],
  [{n:'STAMPEDE',d:'Du stuermst weiter und schneller.',e:{r:235,v:4.8}},{n:'PANZERHORN',d:'Im Sturm nimmst du viel weniger Schaden.'}],
  [{n:'TIEFE GRUBE',d:'Wer in die Grube faellt, steckt doppelt so lang fest.',e:{fest:120}},{n:'ZWEI GRUBEN',d:'Du kannst zwei Gruben zugleich legen.'}],
  [{n:'WEITWURF',d:'Der Kopf fliegt viel weiter.',e:{r:230}},{n:'BOESER BLICK',d:'Der Kopf beisst alle in der Naehe, solange er liegt.'}],
  [{n:'LANGE NACHT',d:'Du bleibst laenger unsichtbar.',e:{la:270}},{n:'SCHATTENHUNGER',d:'Im Dunkeln heilt dich jeder Treffer.'}],
  [{n:'LANGE LANZE',d:'Die Lanze reicht viel weiter und sticht haerter.'},{n:'PANDAWUT',d:'Nach dem Ansturm greifst du 2 Sekunden schneller an.'}],
  [{n:'WACHE',d:'Der Schattenthron schiesst schneller.'},{n:'HOFSTAAT',d:'Der Thron steht laenger und kommt schneller wieder.',e:{la:540}}]];
 W.forEach((w,i)=>EV[i].forEach(v=>v.s=Object.assign({},w.s,v.e)));
 // Namen: [Angriff, Spezial]. Ultimates heissen wie in arena_ulti.js
 const NAME=[['SCHWERTBOGEN','SCHILDSTURM'],['HAMMERSCHLAG','ERDRISS'],['RUNDSCHLAG','AXTSPRUNG'],['DOPPELSTICH','SCHATTENSPRUNG'],['SPEERWURF','FROSTSPEER'],['KNOCHENBOMBE','KNECHTE RUFEN'],
  ['BLUTSPLITTER','BLUTWIRBEL'],['LICHTFEDERN','LICHTSIEGEL'],['BLITZSCHUSS','KUGELBLITZ'],['SAMENBOMBE','WURZELKREIS'],['WINDSICHEL','WIRBELSTURM'],['AXTSCHLAG','STIERANSTURM'],
  ['SCHLAMMKLUMPEN','GRUBE'],['KOPFSCHWUNG','KOPF WERFEN'],['KRALLE','LICHT AUS'],['TATZE UND LANZE','ANSTURM'],['KOENIGSWORT','SCHATTENTHRON']];
 const KURZ={light:'a',special:'s',ulti:'u',ult:'u'},DASH={f:'linie',r:52,b:9},DASHZ={f:'linie',r:68,b:9};
 // Form einer Aktion (light, special, ulti, dash) fuer genau diesen Helden, die gewaehlte Entwicklung eingerechnet
 const evo=(p,i)=>!!(p.evo&&p.evo[0]===i);
 const form=(p,k)=>k==='dash'?p.ci===10?DASHZ:DASH:k==='special'&&p.evo&&EV[p.ci][p.evo[0]]?EV[p.ci][p.evo[0]].s:W[p.ci][KURZ[k]];
 return{EINS,LEBEN,LAUF,SCHNELL,FLUG,ZUND,MAUER,PAUSE,DASHV,DASHT,RUHE,BILD,SPR,W,EV,NAME,form,evo,reich:(p,k)=>{const F=form(p,k);return F.r||F.k},lade:p=>W[p.ci].lade,fern:ci=>W[ci].a.f!=='faecher'||W[ci].a.r>80,bogen:F=>F.f==='wurf'||F.f==='sprung'}})();
