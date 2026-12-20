// Fallen Thrones - Auswahl der UI-Varianten (Sammelentscheidung des Nutzers). Nummern: 1 Startbild, 2 Rundenstart, 3 Jubel, 4 Siegerehrung, 5 Heldenwahl
// Standard = Empfehlung. Zum Ansehen: ?ui=1b,2c setzt einzelne Punkte. Nach der Entscheidung wird der nicht gewaehlte Code entfernt und diese Datei mit ihm
// =====================================================================================
const UI_WAHL={jubel:'a',ehrung:'a'};   // Startbild, Rundenstart und Heldenwahl sind fest (Empfehlung a), nur 3 und 4 sind noch zu waehlen
(()=>{const K=['startbild','auftritt','jubel','ehrung','wahl'];try{const m=/[?&]ui=([^&]*)/.exec(location.search);if(m)m[1].split(',').forEach(s=>{const k=K[+s[0]-1];if(k&&/^[abcd]$/.test(s[1]))UI_WAHL[k]=s[1]})}catch(e){}})();
