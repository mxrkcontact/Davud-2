// Fallen Thrones - 3 gegen 3: WERTE DER HELDEN. Nur Zahlen und Formen, alles an einer Stelle. CHARS (Wellen, Duell) bleibt davon unberuehrt.
// Wie die Attacken wirken und aussehen: arena_attacken.js. Zielen: arena_steuer.js. Bots: arena_bots.js. Texte und Vorfuehrung: arena_texte.js
// =====================================================================================
const AH=(()=>{
 // 100 Prozent Schaden sind EINS Punkte auf dem Balken des Gegners (REGEL.schaden ist schon drin).
 // Gerechnet, nicht gemessen: vorher nahm ein Held im Schnitt 16,8 Punkte je Sekunde bei 156 Leben (9,3 s), jetzt sind es 16,4 bei 153 (9,3 s)
 const EINS=25,LEBEN=1.4,LAUF=.8;   // LEBEN: Leben im Kampf = hp * LEBEN. LAUF: so schnell laeuft man waehrend einer Attacke (vorher .35)
 const FLUG=34,ZUND=14;             // Wurf: Bilder in der Luft, dann bis zur Explosion
 // v = Flugtempo je Bild. Formen: faecher {r Laenge, w halber Winkel}, linie {r, b halbe Breite, n Anzahl, sp Winkel dazwischen}, wurf und sprung {r Weite, k Wirkkreis}, kreis {k um den Helden}
 // hp Leben, d Schaden einer Ladung in Prozent, lade Bilder je Ladung, a Angriff, s Spezial (d Schaden), u Ultimate, ab Abstand, den ein Bot haelt (Anteil der Reichweite)
 const W=[
  {hp:135,d:78, lade:60,ab:.7, a:{f:'faecher',r:58,w:.95},      s:{f:'linie',r:165,b:16,d:105,v:5.8},     u:{f:'wurf',r:210,k:48}},             // Morvak
  {hp:170,d:100,lade:78,ab:.7, a:{f:'faecher',r:62,w:1.05},     s:{f:'linie',r:150,b:22,d:120,v:6},     u:{f:'sprung',r:190,k:74}},           // Brakk
  {hp:150,d:92, lade:66,ab:.6, a:{f:'faecher',r:50,w:Math.PI},  s:{f:'sprung',r:120,k:50,d:60,w:22},  u:{f:'kreis',k:58}},                  // Vorgath
  {hp:95, d:80, lade:42,ab:.6, a:{f:'faecher',r:44,w:.6},       s:{f:'sprung',r:150,k:34,d:130},      u:{f:'linie',r:170,b:14}},            // Kael
  {hp:78, d:62, lade:90,ab:.85,a:{f:'linie',r:225,b:6,nah:.55,v:7.6}, s:{f:'linie',r:215,b:8,d:90,v:6.8},         u:{f:'linie',r:300,b:14,n:3,sp:.4}},  // Ulric
  {hp:82, d:55, lade:90,ab:.8, a:{f:'wurf',r:185,k:32},         s:{f:'wurf',r:90,k:20,d:0},           u:{f:'wurf',r:220,k:46}},             // Malachar
  {hp:95, d:85, lade:60,ab:.5, a:{f:'faecher',r:110,w:.46,v:7}, s:{f:'linie',r:140,b:18,d:24,v:5.6},        u:{f:'linie',r:225,b:34}},            // Lyra
  {hp:90, d:66, lade:66,ab:.8, a:{f:'linie',r:175,b:6,n:3,sp:.15,v:6.2},s:{f:'wurf',r:165,k:46,d:90},       u:{f:'wurf',r:220,k:62}},             // Seraphine
  {hp:88, d:58, lade:60,ab:.8, a:{f:'linie',r:190,b:6,v:6.6},   s:{f:'linie',r:200,b:10,d:110,v:5.4},      u:{f:'wurf',r:210,k:88}},             // Voltar
  {hp:80, d:66, lade:90,ab:.8, a:{f:'wurf',r:185,k:34},         s:{f:'wurf',r:170,k:40,d:70},         u:{f:'wurf',r:200,k:80}},             // Sylva
  {hp:88, d:64, lade:54,ab:.75,a:{f:'linie',r:165,b:11,v:6.4},  s:{f:'linie',r:190,b:24,d:60,v:3.8},       u:{f:'linie',r:280,b:24,n:3,sp:.3}},  // Zephira
  {hp:160,d:92, lade:72,ab:.7, a:{f:'faecher',r:55,w:.85},      s:{f:'linie',r:175,b:18,d:110,v:5.8},     u:{f:'kreis',k:116}}];                // Ogruk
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
  [{n:'STAMPEDE',d:'Du stuermst weiter und schneller.',e:{r:235,v:7}},{n:'PANZERHORN',d:'Im Sturm nimmst du viel weniger Schaden.'}]];
 W.forEach((w,i)=>EV[i].forEach(v=>v.s=Object.assign({},w.s,v.e)));
 // Namen: [Angriff, Spezial]. Ultimates heissen wie in arena_ulti.js
 const NAME=[['SCHWERTBOGEN','SCHILDSTURM'],['HAMMERSCHLAG','ERDRISS'],['RUNDSCHLAG','AXTSPRUNG'],['DOPPELSTICH','SCHATTENSPRUNG'],['SPEERWURF','FROSTSPEER'],['KNOCHENBOMBE','KNECHTE RUFEN'],
  ['BLUTSPLITTER','BLUTWIRBEL'],['LICHTFEDERN','LICHTSIEGEL'],['BLITZSCHUSS','KUGELBLITZ'],['SAMENBOMBE','WURZELKREIS'],['WINDSICHEL','WIRBELSTURM'],['AXTSCHLAG','STIERANSTURM']];
 const KURZ={light:'a',special:'s',ulti:'u',ult:'u'},DASH={f:'linie',r:57,b:9},DASHZ={f:'linie',r:78,b:9};
 // Form einer Aktion (light, special, ulti, dash) fuer genau diesen Helden, die gewaehlte Entwicklung eingerechnet
 const evo=(p,i)=>!!(p.evo&&p.evo[0]===i);
 const form=(p,k)=>k==='dash'?p.ci===10?DASHZ:DASH:k==='special'&&p.evo&&EV[p.ci][p.evo[0]]?EV[p.ci][p.evo[0]].s:W[p.ci][KURZ[k]];
 return{EINS,LEBEN,LAUF,FLUG,ZUND,W,EV,NAME,form,evo,reich:(p,k)=>{const F=form(p,k);return F.r||F.k},lade:p=>W[p.ci].lade,fern:ci=>W[ci].a.f!=='faecher'||W[ci].a.r>80,bogen:F=>F.f==='wurf'||F.f==='sprung'}})();
