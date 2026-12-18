// Fallen Thrones - Angriffs-Animationen: jeder Held hat eine eigene Grundhaltung und eigene Bewegungen
// fuer leichten Angriff (light), schweren Angriff (heavy) und Spezial (special).
//
// Eine Animation besteht aus Schluesselposen in drei Phasen:
//   w = Ausholen   h = Schlag (ab dem Moment, in dem der Angriff trifft)   r = Ausklang
//   e = Zugabe auf die End-Haltung (z.B. -TAU, wenn sich die Waffe einmal ganz herumgedreht hat)
// Jede Pose nennt nur, was sich gegenueber der Grundhaltung aendert. [zeit, pose] setzt den Zeitpunkt
// innerhalb der Phase (0..1) selbst, sonst werden die Posen gleichmaessig verteilt.
// Zwischen den Posen wird mit einer weichen Kurve (Catmull-Rom) ueberblendet - das macht die Bewegung fluessig.
// Winkel: 0 = nach unten, 1.57 = nach vorn, 3.14 = nach oben. wa = Waffe, fa/ba = vorderer/hinterer Arm,
// fl/bl = vorderes/hinteres Bein, lean = Oberkoerper, hx = Schritt nach vorn, hy = in die Knie (minus = Sprung),
// hd = Kopf, wbo = zweite Waffe, g2 = hintere Hand am Schaft (1) oder frei (0).
const TAU=Math.PI*2;
// Laufbeine fuer Sturmangriffe
const runFx=amp=>q=>{const ph=q*.62,sn=Math.sin(ph);return{fl1:sn*amp,fl2:sn*amp-.7*Math.max(0,Math.sin(ph+1.6)),bl1:-sn*amp,bl2:-sn*amp-.7*Math.max(0,-Math.sin(ph+1.6)),hy:Math.abs(Math.cos(ph))*1.2,hx:0}};
const HERO_ANIM=[
// 0 MORVAK - disziplinierter Ritter: Schild vorn, Schwert bereit
{st:{lean:.08,fa1:.45,fa2:1.7,wa:2.35,ba1:.8,ba2:1.75,fl1:.42,fl2:.05,bl1:-.36,bl2:-.5},
 light:{ // Hieb von oben: Schild vor, Schwert hoch hinter den Kopf, Ausfallschritt mit sauberem Durchzug, kurz halten, zurueck in die Deckung
  w:[[.4,{lean:.12,hy:.8,fa1:1.2,fa2:2.2,wa:3,ba1:1.15,ba2:1.95}],[1,{lean:-.12,hx:-1.6,hy:-.3,fa1:2.3,fa2:3.1,wa:4,ba1:1.2,ba2:1.95,hd:-.1}]],
  h:[[.3,{lean:.3,hx:3.4,hy:1,fa1:1.4,fa2:1.3,wa:1.15,ba1:.45,ba2:1.5,fl1:.66,bl1:-.58,bl2:-.78,hd:.1}],[1,{lean:.34,hx:3.8,hy:1.2,fa1:1,fa2:.95,wa:.72,ba1:.35,ba2:1.5,fl1:.68,bl1:-.6,bl2:-.8,hd:.12}]],
  r:[[.35,{lean:.26,hx:3,hy:.8,fa1:.85,fa2:.9,wa:.7}],[.75,{lean:.1,hx:1,fa1:.5,fa2:1.5,wa:2,ba1:.85,ba2:1.8}]]},
 heavy:{ // weit ausgeholter Stoss mit Ausfallschritt
  w:[{lean:-.1,hx:-2.4,fa1:-.5,fa2:.9,wa:1.55,ba1:1.3,ba2:1.8,fl1:.3,bl1:-.3},{lean:-.18,hx:-3.4,hy:1,fa1:-.9,fa2:.75,wa:1.6,ba1:1.4,ba2:1.75}],
  h:[{lean:.42,hx:6.5,hy:1.5,fa1:1.5,fa2:1.57,wa:1.57,ba1:-.2,ba2:.9,fl1:.98,fl2:.12,bl1:-.8,bl2:-1},{lean:.46,hx:7,hy:1.5,fa1:1.56,fa2:1.6,wa:1.6,ba1:-.4,ba2:.6,fl1:1,fl2:.12,bl1:-.84,bl2:-1.02}],
  r:[{lean:.3,hx:4,fa1:1.2,fa2:1.5,wa:1.7,fl1:.8,bl1:-.6,bl2:-.8},{lean:.14,hx:1.4,fa1:.7,fa2:1.6,wa:2.1}]},
 special:{hd:3,fx:runFx(.95), // Schildsturm: tief hinter den Schild ducken, Anlauf nehmen, durchrennen, mit Gegenstemmen abbremsen, Schwert zurueck in die Garde
  w:[[.4,{lean:.3,hy:2.6,hx:-.6,ba1:1.2,ba2:1.9,fa1:.1,fa2:.9,wa:.6,fl1:.8,fl2:-.2,bl1:-.35,bl2:-.95,hd:.15}],[1,{lean:.18,hy:2.2,hx:-2,ba1:1.4,ba2:1.8,fa1:-.6,fa2:.1,wa:-.6,fl1:.6,fl2:-.1,bl1:-.4,bl2:-1,hd:.05}]],
  h:[{lean:.52,ba1:1.5,ba2:1.65,fa1:-.9,fa2:-.5,wa:-1.25,hd:.1}],
  r:[[.3,{lean:-.12,hx:3,hy:2,ba1:1.4,ba2:1.6,fa1:-.4,fa2:.2,wa:-.6,fl1:1,fl2:.1,bl1:-.7,bl2:-.9,hd:-.1}],[.7,{lean:.16,hx:1.2,hy:.6,ba1:1,ba2:1.6,fa1:.3,fa2:1.4,wa:1.8,fl1:.55,bl1:-.45}]]}},
// 1 BRAKK - Hammer liegt auf der Schulter, alles langsam und wuchtig
{st:{lean:.16,fa1:.85,fa2:2.5,wa:3.55,fl1:.5,fl2:0,bl1:-.45,bl2:-.5,hd:-.1},
 light:{ // Hammerschlag: weit ueber die Schulter ausholen, mit ganzem Gewicht herunter, beim Treffer kurz stocken, dann zurueckfedern
  w:[[.4,{lean:.06,hy:1,fa1:1.6,fa2:2.6,wa:3.5}],[1,{lean:-.24,hx:-2,hy:-.4,fa1:2.6,fa2:3.3,wa:4.3,hd:-.15,fl1:.38,bl1:-.4}]],
  h:[[.3,{lean:.5,hx:4.5,hy:2.2,fa1:1.3,fa2:1.15,wa:.95,hd:.18,fl1:.86,fl2:.05,bl1:-.72,bl2:-.92}],[1,{lean:.54,hx:5,hy:2.6,fa1:1.22,fa2:1.08,wa:.88,hd:.22,fl1:.9,fl2:.05,bl1:-.74,bl2:-.94}]],
  r:[[.35,{lean:.42,hx:4,hy:1.6,fa1:1.2,fa2:1.3,wa:1.1,fl1:.8,bl1:-.65,bl2:-.85}],[.75,{lean:.08,hx:1,hy:-.4,fa1:.8,fa2:2.3,wa:3.1}]]},
 heavy:{ // Schmetterschlag ueber den Kopf
  w:[{lean:0,hy:-.5,fa1:2.2,fa2:2.9,wa:3.5},{lean:-.28,hx:-2.5,hy:-1,fa1:2.9,fa2:3.5,wa:4.35,hd:-.2,fl1:.3,bl1:-.35}],
  h:[{lean:.42,hx:3.5,hy:1.5,fa1:1.5,fa2:1.3,wa:1.05,fl1:.85,fl2:.05,bl1:-.7,bl2:-.9},{lean:.6,hx:5,hy:3,fa1:1.15,fa2:.95,wa:.92,hd:.25,fl1:.95,fl2:.05,bl1:-.75,bl2:-1}],
  r:[[.3,{lean:.58,hx:5,hy:3.2,fa1:1.15,fa2:.97,wa:.95,fl1:.95,fl2:.05,bl1:-.75,bl2:-1}],[.7,{lean:.3,hx:2,hy:1,fa1:.8,fa2:1.5,wa:2}]]},
 special:{hd:2, // Erdbeben: zweimal tief einfedern, hochspringen, Hammer in den Boden rammen, beim Aufprall noch tiefer sacken, halten, Hammer zurueck auf die Schulter wuchten
  w:[[.3,{lean:.34,hy:3.4,fa1:.8,fa2:1.6,wa:2.4,fl1:.95,fl2:-.4,bl1:-.18,bl2:-1.1,hd:.1}],[.55,{lean:.3,hy:3,fa1:.9,fa2:1.7,wa:2.5,fl1:.9,fl2:-.35,bl1:-.15,bl2:-1.05}],[1,{lean:-.15,hy:-9,fa1:2.9,fa2:3.3,wa:3.7,fl1:.8,fl2:-.6,bl1:.25,bl2:-.9,hd:-.2}]],
  h:[[.25,{lean:.6,hy:4.2,fa1:1.15,fa2:.85,wa:.75,fl1:1.1,fl2:0,bl1:-.85,bl2:-1.2,hd:.25}],[1,{lean:.55,hy:3.5,fa1:1.2,fa2:.9,wa:.8,fl1:1.05,fl2:0,bl1:-.8,bl2:-1.15,hd:.2}]],
  r:[[.35,{lean:.52,hy:3.3,fa1:1.2,fa2:.92,wa:.83,fl1:1.05,fl2:0,bl1:-.8,bl2:-1.15}],[.65,{lean:.2,hy:1.2,fa1:1.4,fa2:2.2,wa:2.8,hd:-.1}],[.85,{lean:.14,hy:.2,fa1:.9,fa2:2.5,wa:3.5}]]}},
// 2 VORGATH - wilder Axtkaempfer
{st:{lean:.14,hy:.5,fa1:.55,fa2:1.85,wa:2.55,fl1:.52,fl2:0,bl1:-.48,bl2:-.6},
 light:{ // wilder Hieb: in die Knie, Axt hoch in den Nacken, kleiner Satz nach vorn, mit Wucht herunter, kurzes Stocken, die Axt prallt zurueck
  w:[[.35,{lean:.22,hy:1.6,fa1:1.3,fa2:2.4,wa:3,hd:.1}],[1,{lean:-.2,hx:-1.4,hy:-1.2,fa1:2.7,fa2:3.4,wa:4.2,hd:-.2,fl1:.6,fl2:-.2,bl1:-.3,bl2:-.7}]],
  h:[[.3,{lean:.42,hx:3.8,hy:2,fa1:1.25,fa2:1.1,wa:.9,hd:.2,fl1:.8,fl2:.05,bl1:-.68,bl2:-.88}],[1,{lean:.46,hx:4.2,hy:2.4,fa1:1.1,fa2:.95,wa:.78,hd:.25,fl1:.82,fl2:.05,bl1:-.7,bl2:-.9}]],
  r:[[.3,{lean:.34,hx:3.4,hy:1.6,fa1:1.35,fa2:1.5,wa:1.4,hd:.05}],[.7,{lean:.1,hx:1.2,hy:.2,fa1:.7,fa2:2,wa:2.8,hd:-.08}]]},
 heavy:{ // tief geduckt, dann Aufwaertshaken, der den Gegner hochschleudert
  w:[[.5,{lean:.3,hy:2,hx:-1,fa1:.2,fa2:.2,wa:.3}],[1,{lean:.5,hy:3.5,hx:-2.5,fa1:-.5,fa2:-.9,wa:-1.1,fl1:.85,fl2:-.15,bl1:-.55,bl2:-1,hd:.2}]],
  h:[{lean:.15,hy:0,hx:3,fa1:1.5,fa2:1.9,wa:2,fl1:.7,bl1:-.6,bl2:-.7},{lean:-.25,hy:-4,hx:4.5,fa1:2.7,fa2:3.2,wa:3.9,hd:-.3,fl1:.5,fl2:-.2,bl1:-.3,bl2:-.5}],
  r:[[.35,{lean:-.2,hy:-1,hx:3.5,fa1:2.6,fa2:3.2,wa:3.9}],[.75,{lean:.05,hx:1.2,fa1:1.2,fa2:2.4,wa:3}]]},
 special:{hd:2, // Klingenwirbel: Axt tief quer vor den Koerper ziehen, dann kreist sie drei Mal, danach taumelt er kurz und faengt sich
  fx:q=>{const a=q*TAU/10,w=1.57+a%TAU,c=Math.cos(a);return{wa:w,fa1:w-.25,fa2:w,lean:.1+Math.sin(a)*.18,hy:2+Math.cos(a*2)*.6,fl1:.6*c,fl2:.6*c-.3,bl1:-.6*c,bl2:-.6*c-.3,hx:0}},
  w:[[.4,{lean:.25,hy:2,hx:-.5,fa1:.2,fa2:1,wa:1.6,fl1:.6,bl1:-.5,bl2:-.7}],[1,{lean:-.12,hx:-1.6,hy:1.6,fa1:-.5,fa2:.4,wa:.9,hd:-.1,fl1:.55,bl1:-.55}]],
  h:[{lean:.1,hy:2,fa1:1.4,fa2:1.57,wa:1.57,fl1:.6,fl2:.3,bl1:-.6,bl2:-.9}],
  r:[[.3,{lean:-.05,hx:1.2,hy:1.4,fa1:1.2,fa2:1.4,wa:1.5,hd:.15,fl1:.7,bl1:-.4}],[.6,{lean:.3,hx:1.2,hy:1.2,fa1:.9,fa2:1.3,wa:1.4,hd:-.12}],[.85,{lean:.16,hx:.5,hy:.7,fa1:.6,fa2:1.7,wa:2.3}]]}},
// 3 KAEL - tief geduckt, Dolche verkehrt herum
{st:{lean:.3,hy:1.5,fa1:.95,fa2:2.15,wa:1,ba1:-.55,ba2:.75,wbo:-2.6,fl1:.78,fl2:-.15,bl1:-.62,bl2:-.98},
 light:{ // Eins-Zwei: tief zusammenziehen, Stich vorn, sofort der Schnitt mit der hinteren Hand, geduckt nachgleiten
  w:[[.4,{lean:.4,hy:2.4,fa1:.6,fa2:1.8,wa:1.2,ba1:-.8,ba2:.5,hd:.05}],[1,{lean:.18,hx:-1.4,hy:2,fa1:.15,fa2:1.3,wa:1.45,ba1:-1,ba2:.3,hd:-.05,fl1:.85,bl1:-.7}]],
  h:[[.25,{lean:.5,hx:4.8,hy:2,fa1:1.55,fa2:1.57,wa:1.57,ba1:-1.1,ba2:-.4,fl1:.98,bl1:-.82,bl2:-1.06,hd:.1}],[1,{lean:.54,hx:5.3,hy:2.2,fa1:.45,fa2:2,wa:2.3,ba1:1.45,ba2:1.55,wbo:-.45,fl1:1,bl1:-.84,bl2:-1.08,hd:.12}]],
  r:[[.35,{lean:.46,hx:4,hy:2,fa1:.6,fa2:2.1,wa:2.1,ba1:1.1,ba2:1.4,wbo:-.8}],[.75,{lean:.34,hx:1.4,hy:1.7,fa1:.85,fa2:2.1,wa:1.2,ba1:0,ba2:.9,wbo:-2}]]},
 heavy:{hd:2, // Stichhagel: beide Dolche abwechselnd
  fx:q=>{const z=Math.sin(q*1.3);return{fa1:.9+z*.6,fa2:1.75-z*.2,wa:1.57,ba1:.9-z*.6,ba2:1.75+z*.2,wbo:-.7,lean:.45+Math.cos(q*1.3)*.05,hx:4+z*.8}},
  w:[{lean:.15,hx:-2,hy:2.5,fa1:-.3,fa2:1.2,wa:1.5,ba1:-.6,ba2:1,wbo:-.3}],
  h:[{lean:.45,hx:4,fa1:1.5,fa2:1.57,wa:1.57,ba1:.3,ba2:1.4,wbo:-.5,fl1:.9,bl1:-.75,bl2:-1}],
  r:[{lean:.35,hx:2,fa1:1,fa2:2,wa:1.3,ba1:0,ba2:1,wbo:-1.6}]},
 special:{ // Schattensprung: tief zusammenkauern, verschwinden, aus der Luft mit gekreuzten Dolchen auftauchen, X-Schnitt auseinander, geduckt landen und die Dolche zurueckdrehen
  w:[[.3,{lean:.42,hy:3,fa1:1.1,fa2:2.5,wa:1.8,ba1:.5,ba2:2,wbo:0,fl1:.95,fl2:-.3,bl1:-.4,bl2:-1.1,hd:.2}],[.7,{lean:.55,hy:5,fa1:1.3,fa2:2.8,wa:2.4,ba1:1.1,ba2:2.7,wbo:.4,fl1:1.05,fl2:-.45,bl1:-.3,bl2:-1.25,hd:.35}],[1,{lean:.58,hy:5.4,fa1:1.35,fa2:2.85,wa:2.45,ba1:1.15,ba2:2.75,wbo:.4,fl1:1.08,fl2:-.48,bl1:-.3,bl2:-1.28,hd:.38}]],
  h:[[.2,{lean:.32,hy:-1.5,hx:3.5,fa1:2.4,fa2:2.6,wa:2.6,ba1:2.3,ba2:2.6,wbo:.2,fl1:.7,fl2:-.6,bl1:-.2,bl2:-.9}],[.55,{lean:.4,hy:0,hx:4.2,fa1:1.7,fa2:1.5,wa:1.3,ba1:1.5,ba2:1.75,wbo:-.4,fl1:.9,bl1:-.8,bl2:-1}],[1,{lean:.22,hy:-1,hx:4.6,fa1:2.5,fa2:2.9,wa:3.3,ba1:-.9,ba2:-.5,wbo:-1,fl1:.9,bl1:-.8,bl2:-1}]],
  r:[[.35,{lean:.42,hy:2.6,hx:3.6,fa1:1.6,fa2:2.4,wa:2.4,ba1:-.7,ba2:.1,wbo:-1.6,fl1:.95,fl2:-.2,bl1:-.65,bl2:-1.05}],[.75,{lean:.32,hy:1.7,hx:1.2,fa1:1.1,fa2:2.2,wa:1.3,ba1:-.55,ba2:.6,wbo:-2.4}]]}},
// 4 ULRIC - Speer und Schild
{st:{lean:.1,fa1:.25,fa2:1.25,wa:1.72,ba1:.85,ba2:1.7,fl1:.45,fl2:.05,bl1:-.4,bl2:-.5},
 light:{ // Speerstoss: Schild vor, Speer weit zurueckziehen, Ausfallschritt mit voller Streckung, kurz halten, Speer zurueckreissen
  w:[[.4,{lean:.18,hy:1.2,fa1:-.2,fa2:1,wa:1.66,ba1:1.15,ba2:1.8}],[1,{lean:-.06,hx:-2,hy:.6,fa1:-.75,fa2:.7,wa:1.6,ba1:1.1,ba2:1.8,hd:-.05,fl1:.5,bl1:-.4}]],
  h:[[.25,{lean:.36,hx:5,hy:1.2,fa1:1.48,fa2:1.57,wa:1.57,ba1:.45,ba2:1.5,fl1:.8,bl1:-.66,bl2:-.82,hd:.1}],[1,{lean:.38,hx:5.4,hy:1.3,fa1:1.52,fa2:1.58,wa:1.57,ba1:.45,ba2:1.5,fl1:.82,bl1:-.68,bl2:-.84,hd:.1}]],
  r:[[.35,{lean:.22,hx:3,hy:.8,fa1:-.3,fa2:.9,wa:1.62,ba1:.8,ba2:1.7}],[.75,{lean:.08,hx:.8,fa1:.35,fa2:1.3,wa:1.72}]]},
 heavy:{ // Speer ueber die Schulter, tiefer Ausfallstoss von oben
  w:[[.5,{lean:-.05,hx:-1.5,fa1:1.6,fa2:2.4,wa:1.9}],[1,{lean:-.22,hx:-3,fa1:2.6,fa2:2.1,wa:1.28,ba1:1.2,ba2:1.6,hd:-.1,fl1:.3,bl1:-.3}]],
  h:[{lean:.42,hx:6,hy:1,fa1:1.9,fa2:1.35,wa:1.3,ba1:.4,ba2:1.3,fl1:1,fl2:.1,bl1:-.85,bl2:-1.05},{lean:.5,hx:7,hy:1.5,fa1:1.75,fa2:1.25,wa:1.22,ba1:.3,ba2:1.2,fl1:1.02,fl2:.1,bl1:-.9,bl2:-1.08}],
  r:[[.3,{lean:.42,hx:5.5,hy:1,fa1:1.6,fa2:1.3,wa:1.3,fl1:.9,bl1:-.75,bl2:-.95}],[.7,{lean:.18,hx:2,fa1:.7,fa2:1.3,wa:1.6}]]},
 special:{hd:2, // Frostspeer: Schildarm zielt auf den Gegner, weit zurueck in die Hueftdrehung, Wurf mit Peitschenarm, voll durchziehen, ausrollen
  w:[[.35,{lean:.02,hy:.8,hx:-.8,fa1:1.2,fa2:1.9,wa:1.75,ba1:1.2,ba2:1.6}],[.7,{lean:-.2,hx:-2.6,hy:.4,fa1:2.4,fa2:2.4,wa:1.8,ba1:1.5,ba2:1.55,hd:-.08,fl1:.35,bl1:-.42}],[1,{lean:-.34,hx:-3.6,hy:.2,fa1:3,fa2:2.25,wa:1.78,ba1:1.55,ba2:1.57,hd:-.15,fl1:.3,bl1:-.4}]],
  h:[[.25,{lean:.46,hx:5,hy:1,fa1:1.35,fa2:1,wa:1.25,ba1:-.3,ba2:.6,fl1:.9,bl1:-.75,bl2:-.95,hd:.1}],[1,{lean:.54,hx:5.6,hy:1.3,fa1:.6,fa2:.4,wa:1.1,ba1:-.5,ba2:.3,fl1:.92,bl1:-.77,bl2:-.97,hd:.12}]],
  r:[[.35,{lean:.44,hx:4.8,hy:1,fa1:.4,fa2:.5,wa:1.15,ba1:-.3,ba2:.6,fl1:.85,bl1:-.72,bl2:-.92}],[.75,{lean:.16,hx:1.6,hy:.3,fa1:.25,fa2:1.05,wa:1.55,ba1:.6,ba2:1.5}]]}},
// 5 MALACHAR - steht aufrecht, Sense wie ein Stab
{st:{lean:.03,fa1:.45,fa2:1.75,wa:3.02,fl1:.2,fl2:.05,bl1:-.2,bl2:-.3,hd:.05},
 light:{ // Sensenhaken: Sense ruhig zurueckneigen, Oberkoerper dreht mit, kurzer harter Zug nach vorn, Klinge kurz stehen lassen, gelassen zurueckfuehren
  w:[[.4,{lean:.1,hy:.8,fa1:.8,fa2:1.9,wa:2.9,hd:.05}],[1,{lean:-.1,hx:-1.4,hy:-.3,fa1:1.4,fa2:2.4,wa:2.95,hd:-.08,fl1:.3,bl1:-.3}]],
  h:[[.3,{lean:.28,hx:3,hy:.8,fa1:1.5,fa2:1.4,wa:1.2,fl1:.55,bl1:-.48,bl2:-.62,hd:.1}],[1,{lean:.32,hx:3.4,hy:1,fa1:1.3,fa2:1.2,wa:1,fl1:.56,bl1:-.5,bl2:-.64,hd:.12}]],
  r:[[.35,{lean:.24,hx:2.6,hy:.6,fa1:1,fa2:.95,wa:.85}],[.75,{lean:.08,hx:.8,fa1:.55,fa2:1.6,wa:2.4}]]},
 heavy:{ // weite Ernte: von hinten oben durchziehen und den Gegner heranreissen
  w:[[.5,{lean:-.1,hx:-1.2,fa1:1.9,fa2:2.9,wa:3.6}],[1,{lean:-.26,hx:-2.5,fa1:2.5,fa2:3.5,wa:4.5,hd:-.15}]],
  h:[{lean:.36,hx:4.5,fa1:1.6,fa2:1.45,wa:1.15,fl1:.6,bl1:-.55,bl2:-.7},{lean:.3,hx:3.5,fa1:1.3,fa2:1.2,wa:.85,fl1:.6,bl1:-.55,bl2:-.7}],
  r:[[.35,{lean:.08,hx:.8,hy:1,fa1:.9,fa2:1.3,wa:.75}],[.7,{lean:.02,fa1:.5,fa2:1.2,wa:1.8}]]},
 special:{hd:2, // Knechtruf: Hand steigt langsam in die Hoehe, Kopf in den Nacken, dann mit einem Ruck nach unten befehlen und in die Knie, halten, sich langsam wieder aufrichten
  w:[[.35,{lean:.02,hy:.6,ba1:1.2,ba2:2.2,g2:0,hd:-.05,fa1:.5,fa2:1.8}],[.7,{lean:-.12,hy:-.6,fa1:.6,fa2:2,wa:3.1,ba1:2.5,ba2:3,g2:0,hd:-.3}],[1,{lean:-.18,hy:-1.2,fa1:.7,fa2:2.1,wa:3.15,ba1:2.9,ba2:3.14,g2:0,hd:-.4}]],
  h:[[.3,{lean:.26,hy:2,fa1:.6,fa2:1.5,wa:3,ba1:1.4,ba2:1.05,g2:0,hd:.2,fl1:.5,bl1:-.4,bl2:-.6}],[1,{lean:.28,hy:2.2,fa1:.6,fa2:1.5,wa:3,ba1:1.35,ba2:1,g2:0,hd:.22,fl1:.52,bl1:-.42,bl2:-.62}]],
  r:[[.4,{lean:.18,hy:1.4,ba1:1.1,ba2:1.2,g2:0,hd:.1}],[.8,{lean:.05,hy:.2,ba1:.7,ba2:1.6,g2:.4,hd:0}]]}},
// 6 LYRA - Fechterin mit zwei Saebeln
{st:{lean:.1,hy:1,fa1:1.05,fa2:1.95,wa:2.05,ba1:-.75,ba2:-1.15,wbo:-1,fl1:.55,fl2:.05,bl1:-.5,bl2:-.7},
 light:{ // Fecht-Ausfall: federnd ansetzen, Saebel zurueck, hintere Hand zur Balance raus, tiefer Ausfall, halten, mit einem Schwung zurueck in die Garde
  w:[[.4,{lean:.04,hy:1.8,fa1:.7,fa2:2.4,wa:2.3,ba1:-1,ba2:-1.4,hd:.05}],[1,{lean:-.08,hx:-1.8,hy:1.2,fa1:.3,fa2:2.5,wa:2,ba1:-1.2,ba2:-1.5,fl1:.6,bl1:-.5}]],
  h:[[.25,{lean:.4,hx:6,hy:2.2,fa1:1.52,fa2:1.57,wa:1.57,ba1:-1.4,ba2:-1.7,fl1:1.05,fl2:.1,bl1:-.9,bl2:-1.04,hd:.1}],[1,{lean:.42,hx:6.4,hy:2.3,fa1:1.56,fa2:1.6,wa:1.6,ba1:-1.42,ba2:-1.72,fl1:1.06,fl2:.1,bl1:-.92,bl2:-1.06,hd:.1}]],
  r:[[.35,{lean:.3,hx:4,hy:1.8,fa1:1.4,fa2:2.2,wa:2.6,ba1:-1.1,ba2:-1.4}],[.75,{lean:.12,hx:1,hy:1,fa1:1.1,fa2:2.1,wa:2.2}]]},
 heavy:{ // beide Klingen von unten nach oben gerissen, mit Sprung
  w:[[.5,{lean:.3,hy:3,fa1:.5,fa2:.8,wa:.9,ba1:.2,ba2:.6,wbo:-.6}],[1,{lean:.42,hy:4.5,hx:-1.5,fa1:-.2,fa2:.1,wa:-.1,ba1:.5,ba2:.3,wbo:-.5,fl1:.9,fl2:-.2,bl1:-.5,bl2:-1.1,hd:.2}]],
  h:[{lean:.1,hy:0,hx:2.5,fa1:1.6,fa2:1.8,wa:1.9,ba1:1.3,ba2:1.5,wbo:-.4},{lean:-.2,hy:-5,hx:3.5,fa1:2.8,fa2:3.1,wa:3.4,ba1:2.3,ba2:2.7,wbo:.1,hd:-.3,fl1:.7,fl2:-.5,bl1:-.1,bl2:-.5}],
  r:[[.35,{lean:-.12,hy:-2,hx:3,fa1:2.7,fa2:3.1,wa:3.5,ba1:2.2,ba2:2.7,wbo:.1,fl1:.6,fl2:-.3,bl1:-.2,bl2:-.5}],[.75,{lean:.05,hy:1.5,hx:1,fa1:1.6,fa2:2.4,wa:2.6,ba1:.3,ba2:.2,wbo:-.8}]]},
 special:{hd:2,e:{ba1:TAU,ba2:TAU}, // Blutwirbel: Klingen sammeln, weit ausbreiten, Pirouette mit ausgestreckten Klingen, ausdrehen und in die Garde gleiten
  fx:q=>{const a=q*TAU/6,w=1.57+a%TAU,c=Math.cos(a);return{wa:w,fa1:w-.1,fa2:w,ba1:w+3.04,ba2:w+3.14,wbo:-.5,lean:.3,hy:1,fl1:.5*c,fl2:.5*c-.2,bl1:-.5*c,bl2:-.5*c-.4,hx:0}},
  w:[[.4,{lean:.2,hy:2.2,fa1:1.3,fa2:2.4,wa:2.6,ba1:.2,ba2:.8,wbo:-.2}],[1,{lean:-.08,hy:2.2,fa1:1.9,fa2:2.9,wa:3.3,ba1:1.5,ba2:2.7,wbo:.3,bl1:.2,bl2:-.8,hd:-.1}]],
  h:[{lean:.3,hy:1,fa1:1.47,fa2:1.57,wa:1.57,ba1:4.61,ba2:4.71,wbo:-.5,fl1:.5,fl2:.3,bl1:-.5,bl2:-.9}],
  r:[[.35,{lean:.36,hx:1.6,hy:1.6,fa1:1.6,fa2:1.7,wa:1.6,ba1:4.88,ba2:4.58,wbo:-.7,fl1:.7,bl1:-.6,bl2:-.8}],[.75,{lean:.14,hx:.8,hy:1.1,fa1:1.2,fa2:2.1,wa:2.2,ba1:5.48,ba2:5.08,wbo:-.95}]]}},
// 7 SERAPHINE - Gleve in beiden Haenden
{st:{lean:.04,fa1:.5,fa2:2.35,wa:2.9,fl1:.2,fl2:.05,bl1:-.15,bl2:-.35},
 light:{ // schraeger Schnitt: Gleve hoch ueber die Schulter, leicht auf die Zehen, schraeg durchziehen, kurz halten, in weitem Bogen zurueck
  w:[[.4,{lean:.12,hy:1,fa1:1,fa2:2.5,wa:3.1}],[1,{lean:-.12,hx:-1.4,hy:-.6,fa1:1.9,fa2:2.9,wa:3.8,hd:-.1,fl1:.35,bl1:-.3}]],
  h:[[.3,{lean:.3,hx:3.4,hy:1,fa1:1.4,fa2:1.2,wa:1.05,fl1:.6,bl1:-.52,bl2:-.68,hd:.1}],[1,{lean:.34,hx:3.8,hy:1.2,fa1:1.1,fa2:.95,wa:.82,fl1:.62,bl1:-.54,bl2:-.7,hd:.12}]],
  r:[[.35,{lean:.26,hx:3,hy:.8,fa1:.75,fa2:.8,wa:.6}],[.75,{lean:.08,hx:1,fa1:.55,fa2:1.9,wa:2.5}]]},
 heavy:{hd:8,e:{wa:-TAU}, // Rundumschlag: die Gleve dreht einen vollen Kreis ueber dem Kopf
  w:[[.5,{lean:.1,hy:1.5,fa1:1.2,fa2:2,wa:2.4}],[1,{lean:-.08,hy:-2,fa1:2.75,fa2:3.14,wa:4.71,hd:-.1}]],
  h:[[.5,{lean:.08,hy:-3,fa1:2.8,fa2:3.14,wa:1.57}],[1,{lean:0,hy:-3,fa1:2.8,fa2:3.14,wa:-1.57}]],
  r:[[.4,{lean:.06,hy:0,fa1:1.6,fa2:2.6,wa:-2.6}]]},
 special:{hd:2, // Heiliges Siegel: Licht in der Hand sammeln und hoch ueber den Kopf heben, auf die Zehen, dann mit einem Schritt nach vorn stossen, Hand stehen lassen, sanft zurueck
  w:[[.35,{lean:.02,hy:.6,fa1:.3,fa2:1.4,wa:2.85,ba1:1.1,ba2:2,g2:0,hd:.05}],[.7,{lean:-.1,hy:-.8,fa1:-.1,fa2:1,wa:2.8,ba1:2.3,ba2:2.9,g2:0,hd:-.2}],[1,{lean:-.18,hy:-1.6,hx:-.8,fa1:-.25,fa2:.85,wa:2.75,ba1:2.7,ba2:3.05,g2:0,hd:-.28}]],
  h:[[.25,{lean:.28,hx:2.6,hy:.6,fa1:-.3,fa2:.7,wa:2.5,ba1:1.55,ba2:1.57,g2:0,hd:.08,fl1:.5,bl1:-.4,bl2:-.55}],[1,{lean:.3,hx:2.9,hy:.7,fa1:-.3,fa2:.7,wa:2.5,ba1:1.57,ba2:1.6,g2:0,hd:.1,fl1:.52,bl1:-.42,bl2:-.57}]],
  r:[[.4,{lean:.2,hx:1.8,hy:.4,fa1:-.1,fa2:.9,wa:2.6,ba1:1.3,ba2:1.5,g2:0}],[.8,{lean:.06,hx:.4,ba1:.8,ba2:1.9,g2:.5}]]}},
// 8 VOLTAR - Boxer mit Metallfaeusten
{st:{lean:.14,hy:.5,fa1:.7,fa2:2.05,wa:2.3,ba1:.35,ba2:1.9,fl1:.5,fl2:0,bl1:-.45,bl2:-.55},
 light:{ // gerade Linke: Schulter zurueckziehen, kurz federn, explosiv durchstrecken, Faust stehen lassen (der Blitz), schnell zurueck in die Deckung
  w:[[.45,{lean:.2,hy:1.2,fa1:.5,fa2:2.3,ba1:.5,ba2:2.2,hd:.08}],[1,{lean:-.04,hx:-1.4,hy:.6,fa1:.15,fa2:2.4,ba1:.45,ba2:2.3,hd:-.05,fl1:.45,bl1:-.42}]],
  h:[[.25,{lean:.34,hx:4,hy:.8,fa1:1.55,fa2:1.57,ba1:.35,ba2:2.5,fl1:.74,bl1:-.64,bl2:-.74,hd:.12}],[1,{lean:.36,hx:4.3,hy:.9,fa1:1.57,fa2:1.6,ba1:.35,ba2:2.5,fl1:.75,bl1:-.65,bl2:-.75,hd:.12}]],
  r:[[.3,{lean:.24,hx:2.4,hy:.6,fa1:.9,fa2:2.3,ba1:.4,ba2:2.2}],[.7,{lean:.1,hx:.6,hy:.3,fa1:.6,fa2:2.1}]]},
 heavy:{ // Hammerfaust: die hintere Faust kommt in weitem Bogen ueber den Kopf
  w:[[.5,{lean:0,hx:-1.5,ba1:2.2,ba2:3,fa1:1.2,fa2:2.2}],[1,{lean:-.25,hx:-3,ba1:3.5,ba2:4.2,fa1:1.4,fa2:2,hd:-.15,fl1:.3,bl1:-.35}]],
  h:[{lean:.4,hx:5,hy:1.5,ba1:1.75,ba2:1.35,fa1:-.3,fa2:.8,fl1:.95,fl2:.05,bl1:-.8,bl2:-1},{lean:.55,hx:6,hy:2.5,ba1:1.15,ba2:.6,fa1:-.5,fa2:.5,hd:.15,fl1:1,fl2:.05,bl1:-.85,bl2:-1.02}],
  r:[[.3,{lean:.5,hx:5,hy:2.5,ba1:1,ba2:.55,fa1:-.3,fa2:.8,fl1:.95,bl1:-.8,bl2:-1}],[.7,{lean:.25,hx:2,ba1:.7,ba2:1.6,fa1:.6,fa2:2}]]},
 special:{hd:2, // Kugelblitz: Faeuste kreisen zueinander, tief in die Knie und zurueck, Blitz zwischen den Faeusten, explosiv nach vorn stossen, Rueckstoss, zurueck in die Deckung
  w:[[.35,{lean:.1,hy:1.5,fa1:.5,fa2:1.5,ba1:.6,ba2:1.3,fl1:.6,bl1:-.5,bl2:-.65}],[.7,{lean:-.04,hy:2.6,hx:-1.4,fa1:-.2,fa2:1.1,ba1:.1,ba2:1.1,fl1:.68,bl1:-.58,bl2:-.72,hd:.05}],[1,{lean:-.12,hy:3,hx:-2.2,fa1:-.55,fa2:.85,ba1:-.25,ba2:.85,fl1:.7,bl1:-.6,bl2:-.75,hd:.12}]],
  h:[[.2,{lean:.36,hy:1.4,hx:3.8,fa1:1.56,fa2:1.57,ba1:1.42,ba2:1.5,fl1:.88,bl1:-.72,bl2:-.92,hd:.1}],[1,{lean:.3,hy:1.5,hx:3.4,fa1:1.6,fa2:1.65,ba1:1.45,ba2:1.55,fl1:.86,bl1:-.7,bl2:-.9,hd:.05}]],
  r:[[.35,{lean:.08,hy:1.2,hx:2,fa1:1.3,fa2:1.9,ba1:1,ba2:1.8,fl1:.75,bl1:-.6,bl2:-.8}],[.75,{lean:.18,hx:.8,hy:.6,fa1:.8,fa2:2.1,ba1:.5,ba2:1.9}]]}},
// 9 SYLVA - Stab in einer Hand, die andere zaubert
{st:{lean:.05,fa1:.65,fa2:1.95,wa:3.06,ba1:-.25,ba2:.45,fl1:.22,fl2:.05,bl1:-.2,bl2:-.35},
 light:{ // Stabhieb: Stab hoch zurueck, freie Hand sammelt Kraft, mit Schwung herunter, kurz halten, in einem Bogen zurueck
  w:[[.4,{lean:.12,hy:.8,fa1:1,fa2:2.2,wa:3.1,ba1:-.5,ba2:.2}],[1,{lean:-.1,hx:-1.4,hy:-.4,fa1:1.8,fa2:2.8,wa:3.8,ba1:-.6,ba2:0,hd:-.08,fl1:.3,bl1:-.3}]],
  h:[[.3,{lean:.28,hx:3,hy:.8,fa1:1.4,fa2:1.25,wa:1.15,ba1:-.75,ba2:-.25,fl1:.55,bl1:-.48,bl2:-.62,hd:.1}],[1,{lean:.32,hx:3.4,hy:1,fa1:1.1,fa2:1,wa:.95,ba1:-.85,ba2:-.35,fl1:.56,bl1:-.5,bl2:-.64,hd:.12}]],
  r:[[.35,{lean:.24,hx:2.6,hy:.6,fa1:.8,fa2:.9,wa:.8,ba1:-.6,ba2:0}],[.75,{lean:.08,hx:.8,fa1:.6,fa2:1.8,wa:2.6,ba1:-.3,ba2:.4}]]},
 heavy:{ // Wurzelpeitsche: tief von hinten nach vorn oben
  w:[[.5,{lean:.05,hy:1,fa1:.1,fa2:.6,wa:1.2}],[1,{lean:-.12,hx:-2.5,hy:2,fa1:-.7,fa2:-1,wa:-1.5,ba1:1,ba2:1.6,fl1:.5,bl1:-.4,bl2:-.7}]],
  h:[{lean:.3,hx:4,hy:2.5,fa1:.8,fa2:.9,wa:.75,ba1:-.4,ba2:.1,fl1:.8,bl1:-.7,bl2:-.9},{lean:.2,hx:4.5,hy:1,fa1:1.7,fa2:2,wa:2.2,ba1:-.8,ba2:-.3,fl1:.8,bl1:-.7,bl2:-.9}],
  r:[[.4,{lean:.1,hx:2.5,fa1:1.7,fa2:2.4,wa:2.9}]]},
 special:{hd:2, // Wurzelfalle: Stab in drei Zuegen hoch ueber den Kopf, kleiner Sprung, kniend in den Boden rammen, halten, langsam aufstehen
  w:[[.35,{lean:.08,hy:1,fa1:1.2,fa2:2.2,wa:3.1,ba1:.6,ba2:1.4}],[.7,{lean:-.06,hy:-.4,fa1:2.2,fa2:2.8,wa:3.12,ba1:1.8,ba2:2.6,hd:-.15}],[1,{lean:-.14,hy:-2,fa1:2.8,fa2:3.08,wa:3.14,ba1:2.5,ba2:3,hd:-.32,fl1:.4,bl1:-.1}]],
  h:[[.25,{lean:.36,hy:4.6,fa1:1,fa2:1.35,wa:3.2,ba1:.7,ba2:.3,hd:.28,fl1:1.12,fl2:-.25,bl1:-.4,bl2:-1.45}],[1,{lean:.34,hy:4.4,fa1:1,fa2:1.35,wa:3.2,ba1:.6,ba2:.2,hd:.22,fl1:1.1,fl2:-.25,bl1:-.4,bl2:-1.45}]],
  r:[[.4,{lean:.3,hy:4,fa1:1,fa2:1.4,wa:3.2,ba1:.5,ba2:.4,hd:.15,fl1:1.05,fl2:-.2,bl1:-.38,bl2:-1.35}],[.8,{lean:.1,hy:.8,fa1:.75,fa2:1.85,wa:3.1,ba1:-.1,ba2:.5}]]}},
// 10 ZEPHIRA - Taenzerin, immer auf den Zehenspitzen
{st:{lean:.12,fa1:1.25,fa2:2.4,wa:2.7,ba1:-.85,ba2:-1.35,wbo:-.9,fl1:.5,fl2:-.1,bl1:-.4,bl2:-.8},
 light:{ // Drehschnitt: auf die Zehen, beide Sicheln hoch, erst die vordere, dann die hintere, kurz halten, tanzend zurueck
  w:[[.4,{lean:.2,hy:1.2,fa1:1.6,fa2:2.6,wa:3.2,ba1:-.6,ba2:-1}],[1,{lean:-.08,hx:-1.2,hy:-.8,fa1:2.1,fa2:3.1,wa:3.9,ba1:-.4,ba2:-.6,hd:-.08}]],
  h:[[.3,{lean:.3,hx:4.2,hy:.6,fa1:1.4,fa2:1.15,wa:.9,ba1:-1.3,ba2:-1.6,fl1:.82,bl1:-.7,bl2:-.9,hd:.1}],[1,{lean:.34,hx:4.6,hy:.8,fa1:.65,fa2:.25,wa:-.15,ba1:1.75,ba2:1.95,wbo:-.55,fl1:.84,bl1:-.72,bl2:-.92,hd:.12}]],
  r:[[.35,{lean:.28,hx:3.4,hy:.5,fa1:.5,fa2:.6,wa:.4,ba1:1.4,ba2:1.5,wbo:-.7}],[.75,{lean:.14,hx:1.2,hy:-.2,fa1:1,fa2:2.1,wa:2.4,ba1:-.4,ba2:-.9,wbo:-.85}]]},
 heavy:{ // Sicheltritt: hoher Tritt, der den Gegner hochschleudert
  w:[[.5,{lean:.1,hy:2,fa1:.6,fa2:1.6,ba1:-.3,ba2:-.4,fl1:.5,fl2:-.4}],[1,{lean:.2,hy:3,hx:-1.5,fa1:.3,fa2:1.2,wa:2,ba1:.4,ba2:.9,fl1:.3,fl2:-.7,bl1:-.3,bl2:-.7}]],
  h:[{lean:-.3,hy:-1,fl1:1.7,fl2:1.5,bl1:-.05,bl2:-.2,fa1:-.5,fa2:-.2,wa:.4,ba1:-1.1,ba2:-1.4,hd:.1},{lean:-.5,hy:-3,fl1:2.5,fl2:2.4,bl1:.05,bl2:-.1,fa1:-.8,fa2:-.5,wa:0,ba1:-1.3,ba2:-1.6,hd:.25}],
  r:[[.35,{lean:-.3,hy:-1,fl1:2,fl2:1.2,bl1:0,bl2:-.2,fa1:-.4,fa2:0,wa:.6}],[.7,{lean:.05,hy:1,fl1:.8,fl2:-.3,fa1:.8,fa2:1.9,wa:2.2}]]},
 special:{hd:2, // Wirbelsturm: Pirouette auf einem Bein, beide Arme nach vorn schleudern und nachschwingen lassen
  w:[[.5,{lean:-.05,hy:-1,fa1:1.7,fa2:2.8,wa:3.2,ba1:1.4,ba2:2.6,wbo:.4,bl1:.3,bl2:-.9}],[1,{lean:-.18,hy:-2,fa1:2.4,fa2:3.3,wa:3.9,ba1:2.1,ba2:3.1,wbo:.5,bl1:.6,bl2:-1,hd:-.15}]],
  h:[[.3,{lean:.3,hx:3,fa1:1.6,fa2:1.35,wa:1.1,ba1:1.25,ba2:1,wbo:-.2,fl1:.8,bl1:-.7,bl2:-.9,hd:.1}],[1,{lean:.36,hx:3.4,hy:.4,fa1:1.45,fa2:1.2,wa:.95,ba1:1.15,ba2:.9,wbo:-.2,fl1:.82,bl1:-.72,bl2:-.92,hd:.12}]],
  r:[[.35,{lean:.32,hx:3,fa1:1.2,fa2:.8,wa:.5,ba1:.9,ba2:.5,wbo:-.2,fl1:.8,bl1:-.7,bl2:-.9}],[.75,{lean:.15,hx:1.2,fa1:1,fa2:1.8,wa:2,ba1:0,ba2:-.2,wbo:-.6}]]}},
// 11 OGRUK - schleift die Knochenaxt hinter sich her
{st:{lean:.22,hy:.5,fa1:.1,fa2:.6,wa:-1.52,fl1:.55,fl2:0,bl1:-.45,bl2:-.55,hd:-.15},
 light:{e:{fa1:-TAU,fa2:-TAU,wa:-TAU}, // Windmuehlen-Hieb: Axt tief hinter sich herziehen, hochreissen, einmal ganz herum, schwer aufschlagen und kurz liegen lassen
  w:[[.4,{lean:.3,hy:1.4,fa1:-.9,fa2:-1.3,wa:-2,hd:-.05}],[1,{lean:-.05,hx:-1.5,hy:-.6,fa1:-2.6,fa2:-3.1,wa:-3.3,hd:-.2,fl1:.45,bl1:-.4}]],
  h:[[.3,{lean:.45,hx:4,hy:1.6,fa1:-4.85,fa2:-5.05,wa:-5.3,hd:.15,fl1:.8,bl1:-.68,bl2:-.85}],[1,{lean:.5,hx:4.4,hy:2,fa1:-5.1,fa2:-5.25,wa:-5.5,hd:.2,fl1:.82,bl1:-.7,bl2:-.87}]],
  r:[[.35,{lean:.42,hx:3.4,hy:1.5,fa1:-5.6,fa2:-5.7,wa:-6}],[.75,{lean:.26,hx:1.2,hy:.3,fa1:-6.2,fa2:-6.6,wa:-7.4,hd:-.12}]]},
 heavy:{ // Rundschlag: weit hinten ausholen, flach nach vorn und hoch durchziehen
  w:[[.5,{lean:.1,hx:-1.5,fa1:-.6,fa2:-.7,wa:-1.4}],[1,{lean:-.18,hx:-3,fa1:-1.1,fa2:-1.5,wa:-2.1,hd:-.1,fl1:.35,bl1:-.4}]],
  h:[{lean:.36,hx:4,hy:2,fa1:.8,fa2:.95,wa:.9,fl1:.9,fl2:.05,bl1:-.75,bl2:-.95},{lean:.12,hx:5,hy:0,fa1:2,fa2:2.5,wa:3,hd:-.2,fl1:.9,fl2:.05,bl1:-.75,bl2:-.95}],
  r:[[.3,{lean:0,hx:4,fa1:2.5,fa2:3,wa:3.7}],[.7,{lean:.15,hx:1.5,fa1:1.2,fa2:1.6,wa:1.6}]]},
 special:{hd:3,fx:runFx(1), // Stieransturm: mit dem Fuss scharren, Kopf runter, durch, schwer abbremsen, Kopf schuetteln
  w:[[.4,{lean:.3,hy:1.5,hx:-.5,hd:.2,fa1:0,fa2:.4,wa:-1.5,fl1:.3,fl2:-.6,bl1:-.4,bl2:-.6}],[1,{lean:.5,hy:2.8,hx:-2.4,hd:.4,fa1:-.5,fa2:-.1,wa:-1.7,fl1:.95,fl2:-.45,bl1:-.3,bl2:-1.05}]],
  h:[{lean:.8,hy:1.5,hd:-.3,fa1:-.8,fa2:-.4,wa:-2.05}],
  r:[[.3,{lean:-.05,hx:3,hy:2,hd:.1,fa1:-.2,fa2:.3,wa:-1.4,fl1:1.05,fl2:.1,bl1:-.75,bl2:-.95}],[.6,{lean:.3,hx:1.5,hy:.8,hd:-.3,fa1:.15,fa2:.6,wa:-1.5,fl1:.6,bl1:-.5,bl2:-.6}],[.85,{lean:.2,hx:.6,hy:.4,hd:.05}]]}}];
// ---------------------------------------------------------- SCHLAGFOLGE: zweiter und dritter leichter Schlag (Wellen und 3 gegen 3)
// [light2, light3] je Held. light2 kommt aus der anderen Richtung zurueck, light3 ist der grosse Abschluss
[
// 0 MORVAK: Rueckhand nach oben, dann Sprunghieb
[{w:[{lean:.14,hx:.5,fa1:.1,fa2:.3,wa:.1,ba1:.7,ba2:1.7}],
  h:[{lean:.2,hx:3.5,fa1:1.4,fa2:1.7,wa:1.9,ba1:.3,ba2:1.5,fl1:.6,bl1:-.55,bl2:-.75},{lean:.04,hx:4,hy:-1,fa1:2.2,fa2:2.7,wa:3.1,ba1:.2,ba2:1.4,fl1:.6,bl1:-.5,bl2:-.7}],r:[{lean:.1,hx:2,fa1:1.4,fa2:2.3,wa:2.8}]},
 {hd:3,w:[[.5,{lean:.1,hy:2,fa1:1.4,fa2:2.4,wa:3}],[1,{lean:-.25,hy:-6,hx:1,fa1:2.8,fa2:3.4,wa:4.3,ba1:1.2,ba2:1.9,fl1:1,fl2:-.4,bl1:.1,bl2:-.9}]],
  h:[{lean:.4,hx:6.5,hy:0,fa1:1.6,fa2:1.4,wa:1.2,ba1:-.2,ba2:.9,fl1:.95,fl2:.05,bl1:-.75,bl2:-.95},{lean:.56,hx:7.5,hy:3,fa1:1,fa2:.85,wa:.55,ba1:-.4,ba2:.6,fl1:1,fl2:.05,bl1:-.85,bl2:-1.05}],
  r:[[.35,{lean:.52,hx:7,hy:3,fa1:1,fa2:.85,wa:.6,fl1:.98,fl2:.05,bl1:-.82,bl2:-1.02}],[.75,{lean:.2,hx:2,fa1:.6,fa2:1.4,wa:1.8}]]}],
// 1 BRAKK: Haken von unten, dann Hammer mit ganzem Gewicht
[{w:[{lean:.2,hx:-1,fa1:-.4,fa2:.1,wa:.2}],
  h:[{lean:.22,hx:4,fa1:1.2,fa2:1.5,wa:1.6,fl1:.7,bl1:-.6,bl2:-.7},{lean:.02,hx:4.5,fa1:2,fa2:2.5,wa:2.9,fl1:.7,bl1:-.6,bl2:-.7}],r:[{lean:.08,hx:2,fa1:1.5,fa2:2.6,wa:3.3}]},
 {hd:3,w:[[.5,{lean:-.1,hx:-2,fa1:2.2,fa2:3,wa:3.8}],[1,{lean:-.3,hy:-3,hx:-2,fa1:3,fa2:3.6,wa:4.5,fl1:.7,fl2:-.3,bl1:-.2,bl2:-.6}]],
  h:[{lean:.5,hx:6,hy:2,fa1:1.5,fa2:1.2,wa:.95,fl1:.95,fl2:.05,bl1:-.8,bl2:-1},{lean:.66,hx:7,hy:4,fa1:1.05,fa2:.8,wa:.7,hd:.25,fl1:1.05,fl2:.05,bl1:-.85,bl2:-1.1}],
  r:[[.4,{lean:.62,hx:6.5,hy:4,fa1:1.05,fa2:.82,wa:.74,fl1:1.05,fl2:.05,bl1:-.85,bl2:-1.1}],[.75,{lean:.3,hx:2,fa1:.8,fa2:1.6,wa:2.2}]]}],
// 2 VORGATH: Rueckhand quer, dann Axt mit Drehung
[{w:[{lean:.16,hx:-.5,fa1:-.2,fa2:.2,wa:-.1}],
  h:[{lean:.22,hx:3.5,fa1:1.3,fa2:1.6,wa:1.8,fl1:.7,bl1:-.6,bl2:-.8},{lean:-.05,hx:4,hy:-1,fa1:2.2,fa2:2.8,wa:3.3,fl1:.66,bl1:-.55,bl2:-.75}],r:[{lean:.08,hx:2,fa1:1.5,fa2:2.4,wa:2.9}]},
 {hd:4,e:{wa:-TAU},w:[[.5,{lean:.05,hy:2,fa1:1.6,fa2:2.6,wa:3.4}],[1,{lean:-.24,hx:-2,hy:-2,fa1:2.7,fa2:3.3,wa:4.4,fl1:.5,bl1:-.4}]],
  h:[[.5,{lean:.3,hx:5,hy:1,fa1:1.6,fa2:1.5,wa:1.4,fl1:.9,bl1:-.75,bl2:-.95}],[1,{lean:.5,hx:7,hy:3,fa1:.7,fa2:.3,wa:-.3,fl1:1,fl2:.05,bl1:-.85,bl2:-1.05}]],
  r:[[.4,{lean:.4,hx:5,hy:2,fa1:.2,fa2:-.2,wa:-1.2,fl1:.9,bl1:-.75,bl2:-.95}]]}],
// 3 KAEL: Schnitt mit links, dann Kreuzschnitt im Vorspringen
[{w:[{lean:.3,hx:1,fa1:1.4,fa2:2.4,wa:2.4,ba1:-1.2,ba2:-.6,wbo:-1}],
  h:[{lean:.48,hx:5,fa1:.2,fa2:1.6,wa:1.8,ba1:1.4,ba2:1.57,wbo:0,fl1:.95,bl1:-.8,bl2:-1.05},{lean:.44,hx:5,fa1:0,fa2:1.4,wa:1.6,ba1:2,ba2:2.4,wbo:.2,fl1:.95,bl1:-.8,bl2:-1.05}],r:[{lean:.36,hx:2.5,fa1:.7,fa2:2,wa:1.3,ba1:.5,ba2:1.4,wbo:-1.6}]},
 {hd:3,w:[[1,{lean:.1,hy:-2,hx:-1,fa1:2.6,fa2:3.2,wa:3.6,ba1:2.5,ba2:3.1,wbo:.2,fl1:1,fl2:-.4,bl1:0,bl2:-1}]],
  h:[{lean:.5,hx:7,hy:1,fa1:1.5,fa2:1.3,wa:1.1,ba1:1.4,ba2:1.6,wbo:-.2,fl1:1.05,bl1:-.9,bl2:-1.1},{lean:.62,hx:8.5,hy:2.5,fa1:.4,fa2:.2,wa:-.2,ba1:.5,ba2:.1,wbo:.4,fl1:1.1,bl1:-.95,bl2:-1.15}],
  r:[[.4,{lean:.55,hx:7,hy:2.5,fa1:.3,fa2:.2,wa:0,ba1:.2,ba2:0,wbo:0,fl1:1,bl1:-.85,bl2:-1.1}]]}],
// 4 ULRIC: Schaft quer, dann Stoss mit vollem Ausfall
[{w:[{lean:.05,hx:-1,fa1:1.5,fa2:2.4,wa:3}],
  h:[{lean:.24,hx:3.5,fa1:1.3,fa2:1.4,wa:1.3,ba1:.5,ba2:1.5,fl1:.65,bl1:-.55,bl2:-.75},{lean:.3,hx:4,fa1:.9,fa2:.9,wa:.7,ba1:.4,ba2:1.4,fl1:.68,bl1:-.58,bl2:-.78}],r:[{lean:.16,hx:1.5,fa1:.4,fa2:1.1,wa:1.4}]},
 {hd:3,w:[[1,{lean:-.2,hx:-4,hy:2,fa1:-1.1,fa2:.5,wa:1.57,ba1:1.4,ba2:1.8,fl1:.2,bl1:-.4,bl2:-.7}]],
  h:[{lean:.48,hx:8,hy:2.5,fa1:1.5,fa2:1.57,wa:1.57,ba1:-.3,ba2:.7,fl1:1.1,fl2:.15,bl1:-.95,bl2:-1.15},{lean:.54,hx:9.5,hy:3,fa1:1.57,fa2:1.6,wa:1.6,ba1:-.6,ba2:.4,fl1:1.15,fl2:.15,bl1:-1,bl2:-1.2}],
  r:[[.4,{lean:.46,hx:8,hy:2.5,fa1:1.4,fa2:1.55,wa:1.6,fl1:1.05,bl1:-.9,bl2:-1.1}],[.75,{lean:.2,hx:2.5,fa1:.6,fa2:1.3,wa:1.65}]]}],
// 5 MALACHAR: Gegenhaken, dann Sense in hohem Bogen
[{w:[{lean:.1,hx:0,fa1:.2,fa2:.6,wa:.3}],
  h:[{lean:.18,hx:3,fa1:1.3,fa2:1.6,wa:1.8,fl1:.5,bl1:-.45,bl2:-.6},{lean:.02,hx:3,fa1:2,fa2:2.6,wa:3,fl1:.5,bl1:-.45,bl2:-.6}],r:[{lean:.04,hx:1.5,fa1:1.2,fa2:2.2,wa:3}]},
 {hd:4,e:{wa:-TAU},w:[[.5,{lean:-.05,hy:1,fa1:1.8,fa2:2.8,wa:3.8}],[1,{lean:-.25,hx:-2,hy:-2,fa1:2.6,fa2:3.5,wa:4.7,hd:-.15}]],
  h:[[.5,{lean:.32,hx:5,fa1:1.6,fa2:1.5,wa:1.3,fl1:.75,bl1:-.65,bl2:-.8}],[1,{lean:.46,hx:6,hy:2,fa1:.6,fa2:.2,wa:-.5,fl1:.8,bl1:-.7,bl2:-.85}]],
  r:[[.4,{lean:.25,hx:4,hy:1,fa1:.3,fa2:.3,wa:-1.6,fl1:.6,bl1:-.5,bl2:-.7}]]}],
// 6 LYRA: zweiter Saebel, dann gedrehter Doppelstich
[{w:[{lean:.1,hx:0,fa1:1.4,fa2:2.6,wa:2.6,ba1:-1.2,ba2:-.8,wbo:-.4}],
  h:[{lean:.34,hx:5,hy:1.5,fa1:-.4,fa2:.2,wa:.6,ba1:1.45,ba2:1.57,wbo:0,fl1:.95,bl1:-.8,bl2:-.95},{lean:.3,hx:5.5,hy:1.5,fa1:-.6,fa2:0,wa:.5,ba1:2,ba2:2.3,wbo:.3,fl1:.95,bl1:-.8,bl2:-.95}],r:[{lean:.2,hx:2.5,fa1:.6,fa2:1.6,wa:1.8,ba1:.4,ba2:.4,wbo:-.6}]},
 {hd:3,w:[[1,{lean:-.16,hx:-3,hy:2,fa1:-.4,fa2:1.2,wa:1.4,ba1:-.6,ba2:1,wbo:0,fl1:.3,bl1:-.5,bl2:-.8}]],
  h:[{lean:.46,hx:8,hy:3,fa1:1.5,fa2:1.57,wa:1.57,ba1:1.35,ba2:1.57,wbo:0,fl1:1.15,fl2:.15,bl1:-1,bl2:-1.15},{lean:.5,hx:9.5,hy:3,fa1:1.8,fa2:2,wa:2.1,ba1:1.1,ba2:1,wbo:0,fl1:1.18,fl2:.15,bl1:-1.05,bl2:-1.2}],
  r:[[.4,{lean:.4,hx:7,hy:2.5,fa1:1.7,fa2:2,wa:2.1,ba1:.6,ba2:.4,wbo:-.3,fl1:1,bl1:-.85,bl2:-1}]]}],
// 7 SERAPHINE: Gleve zurueck nach oben, dann Sturzschlag auf Schwingen
[{w:[{lean:.14,hx:0,fa1:.3,fa2:.5,wa:.2}],
  h:[{lean:.16,hx:3,fa1:1.3,fa2:1.7,wa:1.9,fl1:.5,bl1:-.45,bl2:-.6},{lean:-.04,hx:3.5,hy:-1.5,fa1:2.1,fa2:2.7,wa:3.2,fl1:.5,bl1:-.4,bl2:-.6}],r:[{lean:.04,hx:1.5,fa1:1.4,fa2:2.5,wa:3}]},
 {hd:3,w:[[1,{lean:-.2,hy:-9,hx:0,fa1:2.8,fa2:3.3,wa:4.2,fl1:.6,fl2:-.5,bl1:.2,bl2:-.8,hd:-.15}]],
  h:[{lean:.4,hx:6,hy:0,fa1:1.6,fa2:1.4,wa:1.1,fl1:.85,bl1:-.75,bl2:-.95},{lean:.5,hx:7,hy:3,fa1:1.05,fa2:.85,wa:.6,fl1:.95,bl1:-.8,bl2:-1.05}],
  r:[[.4,{lean:.45,hx:6,hy:3,fa1:1.05,fa2:.9,wa:.65,fl1:.92,bl1:-.78,bl2:-1}],[.75,{lean:.15,hx:2,fa1:.8,fa2:1.8,wa:2.2}]]}],
// 8 VOLTAR: rechte Gerade, dann beide Faeuste mit voller Ladung
[{w:[{lean:.1,hx:0,fa1:.9,fa2:2.3,ba1:-.2,ba2:1.6}],
  h:[{lean:.34,hx:3.5,fa1:.4,fa2:2.3,ba1:1.5,ba2:1.57,fl1:.7,bl1:-.6,bl2:-.7},{lean:.36,hx:4,fa1:.4,fa2:2.3,ba1:1.55,ba2:1.6,fl1:.72,bl1:-.62,bl2:-.72}],r:[{lean:.22,hx:2,fa1:.6,fa2:2.1,ba1:.9,ba2:2}]},
 {hd:3,w:[[.5,{lean:0,hy:2,hx:-2,fa1:-.3,fa2:1,ba1:-.5,ba2:.9}],[1,{lean:-.16,hy:3,hx:-3.5,fa1:-.9,fa2:.6,ba1:-1,ba2:.5,fl1:.7,bl1:-.6,bl2:-.8}]],
  h:[{lean:.42,hx:6,hy:2,fa1:1.5,fa2:1.57,ba1:1.4,ba2:1.5,fl1:1,bl1:-.85,bl2:-1.05},{lean:.46,hx:6.5,hy:2,fa1:1.6,fa2:1.65,ba1:1.5,ba2:1.6,fl1:1.02,bl1:-.88,bl2:-1.08}],
  r:[[.4,{lean:.3,hx:4,hy:1,fa1:1.7,fa2:1.9,ba1:1.6,ba2:1.85,fl1:.85,bl1:-.7,bl2:-.9}]]}],
// 9 SYLVA: Stab von unten, dann mit beiden Haenden niederschlagen
[{w:[{lean:.1,hx:0,fa1:0,fa2:.3,wa:.1}],
  h:[{lean:.2,hx:3,fa1:1.3,fa2:1.6,wa:1.8,ba1:-.7,ba2:-.2,fl1:.5,bl1:-.45,bl2:-.6},{lean:.02,hx:3,fa1:2,fa2:2.5,wa:2.9,ba1:-.9,ba2:-.4,fl1:.5,bl1:-.45,bl2:-.6}],r:[{lean:.05,hx:1.5,fa1:1.3,fa2:2.2,wa:2.9}]},
 {hd:3,w:[[1,{lean:-.2,hy:-3,hx:-1.5,fa1:2.7,fa2:3.2,wa:4.2,ba1:2.4,ba2:2.9,hd:-.2,fl1:.4,fl2:-.3,bl1:-.1,bl2:-.6}]],
  h:[{lean:.4,hx:5,hy:1.5,fa1:1.5,fa2:1.3,wa:1.1,ba1:1.3,ba2:1.1,fl1:.85,bl1:-.7,bl2:-.95},{lean:.52,hx:6,hy:3.5,fa1:1,fa2:.8,wa:.65,ba1:.8,ba2:.5,fl1:.95,bl1:-.75,bl2:-1.1}],
  r:[[.4,{lean:.46,hx:5,hy:3.5,fa1:1,fa2:.85,wa:.7,ba1:.7,ba2:.5,fl1:.9,bl1:-.72,bl2:-1.05}],[.75,{lean:.16,hx:1.5,fa1:.8,fa2:1.7,wa:2.4}]]}],
// 10 ZEPHIRA: Gegendrehung, dann Pirouette mit beiden Sicheln
[{w:[{lean:0,hx:0,fa1:-.4,fa2:-.2,wa:-.2,ba1:2,ba2:2.8,wbo:.2}],
  h:[{lean:.26,hx:4,fa1:1.3,fa2:1.6,wa:1.8,ba1:1.2,ba2:1,wbo:-.2,fl1:.8,bl1:-.7,bl2:-.9},{lean:.1,hx:4.5,hy:-1.5,fa1:2.2,fa2:2.8,wa:3.2,ba1:-.6,ba2:-.9,wbo:-.6,fl1:.8,bl1:-.6,bl2:-.9}],r:[{lean:.1,hx:2.5,fa1:1.7,fa2:2.6,wa:3,ba1:-.8,ba2:-1.2,wbo:-.8}]},
 {hd:5,e:{wa:-TAU},w:[[1,{lean:-.1,hy:-4,hx:-1,fa1:2.4,fa2:3.1,wa:4.2,ba1:1.8,ba2:2.8,wbo:.3,fl1:.4,fl2:-.7,bl1:.2,bl2:-.8}]],
  h:[[.35,{lean:.2,hx:4,hy:-3,fa1:1.5,fa2:1.5,wa:1.6,ba1:1.3,ba2:1.4,wbo:-.2,fl1:.9,fl2:-.1,bl1:-.5,bl2:-.9}],[1,{lean:.4,hx:7.5,hy:1.5,fa1:.2,fa2:-.2,wa:-1,ba1:1.8,ba2:2,wbo:-.4,fl1:1.05,bl1:-.9,bl2:-1.1}]],
  r:[[.4,{lean:.3,hx:5.5,hy:1,fa1:0,fa2:-.3,wa:-2,ba1:1,ba2:1,wbo:-.6,fl1:.9,bl1:-.8,bl2:-1}]]}],
// 11 OGRUK: Axt zurueckreissen, dann Ueberkopfhieb in den Boden
[{w:[{lean:.4,hx:0,hy:1,fa1:.8,fa2:.7,wa:.4}],
  h:[{lean:.2,hx:3.5,fa1:1.5,fa2:1.8,wa:2,fl1:.75,bl1:-.65,bl2:-.8},{lean:-.06,hx:4,fa1:2.4,fa2:2.9,wa:3.5,hd:-.2,fl1:.7,bl1:-.6,bl2:-.75}],r:[{lean:.06,hx:2,fa1:1.5,fa2:2,wa:2.2}]},
 {hd:3,w:[[.5,{lean:-.05,hx:-1.5,fa1:1.6,fa2:2.4,wa:3}],[1,{lean:-.32,hy:-3,hx:-2,fa1:2.9,fa2:3.5,wa:4.4,hd:-.2,fl1:.7,fl2:-.3,bl1:-.2,bl2:-.6}]],
  h:[{lean:.5,hx:6,hy:2,fa1:1.5,fa2:1.25,wa:1,fl1:.98,bl1:-.82,bl2:-1.02},{lean:.68,hx:7,hy:4,fa1:1,fa2:.75,wa:.6,hd:.2,fl1:1.08,fl2:.05,bl1:-.88,bl2:-1.12}],
  r:[[.4,{lean:.62,hx:6.5,hy:4,fa1:1,fa2:.78,wa:.6,fl1:1.06,bl1:-.86,bl2:-1.1}],[.75,{lean:.4,hx:2,fa1:.5,fa2:.8,wa:-.4}]]}]
].forEach((a,i)=>{HERO_ANIM[i].light2=a[0];HERO_ANIM[i].light3=a[1]});
// Grundhaltungen (auch fuer Laufen, Stehen und die Lobby)
const STANCE=HERO_ANIM.map(h=>P(h.st));
// Schluesselposen vorbereiten: jede Animation wird zu einer Zeitleiste von 0 (Start) bis 3 (wieder Grundhaltung)
for(let ci=0;ci<HERO_ANIM.length;ci++){const H=HERO_ANIM[ci],B=STANCE[ci];
 for(const kind of['light','light2','light3','heavy','special','ult']){const A=H[kind];if(!A)continue;const K=[{t:0,p:B}];
  const add=(arr,t0,sp)=>(arr||[]).forEach((e,i)=>{const own=Array.isArray(e);K.push({t:t0+(own?e[0]:(i+1)/(arr.length+sp)),p:Object.assign({},B,own?e[1]:e)})});
  add(A.w,0,0);add(A.h,1,0);add(A.r,2,1);const E=Object.assign({},B);for(const k in A.e||{})E[k]+=A.e[k];K.push({t:3,p:E});A.K=K}}
// Pose zum Zeitpunkt t auf der Zeitleiste (weiche Kurve durch alle Schluesselposen)
function animAt(K,t){let i=0;while(i<K.length-2&&t>=K[i+1].t)i++;
 const a=K[i],b=K[i+1],z=K[i?i-1:0],d=K[Math.min(K.length-1,i+2)],dt=(b.t-a.t)||1,u=clamp((t-a.t)/dt,0,1),u2=u*u,u3=u2*u,last=i+1===K.length-1,o={};
 for(const k of PK){const p0=a.p[k],p1=b.p[k],m0=i?(p1-z.p[k])/(b.t-z.t):(p1-p0)/dt,m1=last?0:(d.p[k]-p0)/(d.t-a.t);
  o[k]=(2*u3-3*u2+1)*p0+(u3-2*u2+u)*dt*m0+(-2*u3+3*u2)*p1+(u3-u2)*dt*m1}
 return o}
// Helden-Angriff: liefert die Pose oder null, wenn es fuer diesen Zug keine eigene Animation gibt
const WINKEL=new Set(['wa','fa1','fa2','ba1','ba2','wbo']);
function heroAtkPose(F){const m=F.mv,H=HERO_ANIM[F.ci],A=H&&(m.ko>1&&H[m.kind+m.ko]||H[m.kind]);if(!A)return null;
 const k=F.at,q=k-m.s,hd=A.hd||Math.min(m.a,4);let t;
 if(q<0)t=k/m.s;else if(q<m.a)t=1+Math.min(1,(q+1)/hd);else t=2+Math.min(1,(q-m.a+1)/(m.r+1));
 const p=animAt(A.K,t);
 if(A.fx&&q>=0&&q<m.a){const o=A.fx(q,m,F),w=Math.min(1,(q+1)/3,(m.a-q)/3);   // Sturm und Wirbel blenden am Ende weich aus statt zu springen
 for(const j in o){let v=o[j];if(WINKEL.has(j))v-=TAU*Math.round((v-p[j])/TAU);p[j]+=(v-p[j])*w}}   // Winkel auf dem kurzen Weg mischen: keine Rueckwaerts-Drehung beim Ein- und Ausblenden
 if(m.lw>0&&q<0){p.hy+=1.5;p.lean+=Math.sin(tick*1.1)*.025;p.fa2+=Math.sin(tick*1.7)*.03}   // Aufladen: gespannt, leichtes Zittern
 if(F.ground===false&&!m.leap){p.fl1=1.1;p.fl2=.1;p.bl1=.4;p.bl2=-.6;p.hx=0;p.hy=Math.min(0,p.hy)}
 return p}
