// Fallen Thrones - UEBERGANG: weiche Wechsel zwischen den Bildschirmen. Als letzte Datei laden (nach main.js), umwickelt draw().
// Nur Bild: der neue Bildschirm ist sofort bedienbar, das alte Bild verschwindet darueber. Nie mehr als 16 Bilder, kein Warten, nichts an Online-Ablaeufen.
(()=>{
 const d0=draw;draw=function(){d0();B3D.ende()};
})();
