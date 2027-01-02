// Fallen Thrones - HELDEN, DIE NICHT MEHR WAEHLBAR SIND: 6 Lyra, 11 Ogruk, 12 Gretje. Alle Listen und Zufallsziehungen fragen hier nach
// =====================================================================================
// Die drei bleiben in CHARS stehen, nur versteckt: ihre Nummern stecken in Pokalen (davud_pokale), Spielstaenden (pause.js) und Netz-Nachrichten,
// und Tova (15) leiht sich Werte und Bewegungen von Ogruk. Wieder zeigen: Nummer aus AUS nehmen.
// =====================================================================================
const HWAHL=(()=>{
 const AUS=new Set([6,11,12]),GRUND=12,da=ci=>Number.isInteger(ci)&&ci>=0&&ci<CHARS.length&&!AUS.has(ci),bis=n=>[...Array(n).keys()].filter(da);
 const alle=()=>bis(CHARS.length),grund=()=>bis(GRUND);               // alle: auch die neuen aus dem 3 gegen 3 in 3D; grund: gibt es in jedem Modus
 const liste=()=>typeof NEU5!=='undefined'&&NEU5.frei()?reihe(alle()):grund();   // waehlbar im Modus, der gerade eingestellt ist
 const reihe=L=>[...L.filter(i=>!SELKARTE.legendaer(i)),...L.filter(i=>SELKARTE.legendaer(i))];   // wie sie ins Spiel kamen, die legendaeren zuletzt
 const platz=ci=>Math.max(0,liste().indexOf(ci));                     // Stelle in der Heldenreihe
 // Naechster Held in Richtung d (1 oder -1) in der Liste L; ein versteckter Held springt auf den naechsten sichtbaren
 const weiter=(ci,d,L=liste())=>{const i=L.indexOf(ci);if(i<0)return(d<0?[...L].reverse().find(v=>v<ci):L.find(v=>v>ci))??L[0];return L[(i+d+L.length)%L.length]};
 const zufall=(L=liste())=>L[Math.random()*L.length|0];
 return{AUS,da,alle,grund,liste,platz,weiter,zufall}})();
