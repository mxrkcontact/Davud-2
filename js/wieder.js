// Fallen Thrones - WIEDERERKENNEN (Idee 469): nur wer JA sagt, bekommt eine zufaellige Kennung auf sein Geraet. Ohne JA bleibt es beim Zaehlen ohne Kennung (statistik.js)
// =====================================================================================
// davud_wieder: fehlt = noch nicht gefragt, '0' = NEIN (nur die Antwort, keine Kennung), sonst die Kennung (16 Zeichen). Vor dem JA wird dafuer nichts gespeichert und nichts gesendet.
// Jedes Mal frisch gelesen: sagt jemand in einem zweiten Fenster NEIN, gilt das sofort ueberall. NEIN oder ZAEHLEN AUS loescht die Kennung, ein spaeteres JA ergibt eine neue.
// Die Kennung ist reiner Zufall, nichts daran kommt vom Geraet oder vom Usernamen. Der DECKNAME sind ihre ersten drei Zeichen, zum Beispiel SPIELER K7F.
// Das FENSTER mit der Frage steht in datenschutz.js (frage), faellig() sagt, wann es kommen darf.
const WIEDER=(()=>{
 const KEY='davud_wieder',ZEI='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',ECHT=/^[A-HJ-NP-Z2-9]{16}$/;   // ohne I, O, 0 und 1: laesst sich vorlesen
 const lies=()=>{try{return localStorage.getItem(KEY)}catch(e){return'0'}};   // gesperrter Speicher: wie NEIN, nie fragen
 const id=()=>{const w=lies();return w&&ECHT.test(w)?w:''};
 const alt=(()=>{try{return localStorage.getItem('davud_hinweis')==='1'}catch(e){return false}})();   // der HINWEIS zum Zaehlen war schon bei einem frueheren Besuch da
 function ja(){if(id())return true;try{const Z=crypto.getRandomValues(new Uint8Array(16));localStorage.setItem(KEY,Array.from(Z,z=>ZEI[z&31]).join(''))}catch(e){}return!!id()}
 function nein(){try{localStorage.setItem(KEY,'0')}catch(e){try{localStorage.removeItem(KEY)}catch(f){}}}
 // Wann die Frage kommen darf: nie beim ersten Besuch, nie direkt nach HINWEIS oder Vollbild-Hinweis, erst wenn in diesem Besuch eine Runde gespielt ist und das Startbild wieder steht
 const faellig=()=>alt&&scene==='menu'&&STATZ.zaehlt()&&STATZ.gespielt>0&&lies()===null&&!NAME.offen()&&!DSCHUTZ.offen()&&!(typeof VOLLB!=='undefined'&&VOLLB.offen());
 return{ja,nein,faellig,KEY,get deck(){const w=id();return w?'SPIELER '+w.slice(0,3):''},get id(){return id()},get stand(){return id()?'ja':lies()===null?'':'nein'}}})();
