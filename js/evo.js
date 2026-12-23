// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: das gemeinsame Verzeichnis. Nur Daten und kleine Fragen, keine Regeln und kein Bild
// =====================================================================================
// Drei Stufen, je Stufe zwei Wege. p.evo = [Weg Stufe 1, Weg Stufe 2, Weg Stufe 3, -1], -1 = noch nicht entwickelt. p.evo steht schon im Schnappschuss.
// Helden melden sich an: EVOS.neu(ci,{st:[[form,form],[form,form],[form,form]],a,s,u,treffer,schritt}) in evo_<held>.js (Regeln) und EVO3.neu(ci,{...}) in evo3d_<held>.js (Bild).
// form = {n Name, d ein Satz, c Farbe, sk:{a,s,u} je ein kurzer Satz fuer Angriff, Spezial, Ultimate, fx:{...} Grundwerte}
// Regeln, Auswahl, Online: survival_evo.js. Figuren, Bewegungen, Effekte: evo3d.js. Menue und Vorschau: evo_menue.js
// =====================================================================================
const EVOS=(()=>{
 const H={},an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&(!!Wv.srv||!!Wv.evoV);   // evoV: Uebungskampf der Vorschau
 const neu=(ci,o)=>{H[ci]=Object.assign(H[ci]||{},o)},held=ci=>H[ci]||null,da=ci=>!!(H[ci]&&H[ci].st);
 const stufe=e=>{let n=0;if(e)for(let i=0;i<3;i++)if(e[i]===0||e[i]===1)n=i+1;else break;return n};          // 0 bis 3
 const weg=(e,s)=>e&&(e[s-1]===0||e[s-1]===1)?e[s-1]:-1;                                                    // Weg der Stufe s (1 bis 3)
 const form=(ci,e)=>{const s=stufe(e);return s&&da(ci)?H[ci].st[s-1][weg(e,s)]:null};                        // die Form, die man gerade traegt
 const hat=(p,s,w)=>an()&&weg(p.evo,s)===w;
 return{H,neu,held,da,an,stufe,weg,form,hat}})();
