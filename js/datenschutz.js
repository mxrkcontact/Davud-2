// Fallen Thrones - DATENSCHUTZ: kleiner Knopf im Startbild, dahinter der kurze Text und der Schalter fuer das Zaehlen (statistik.js)
// =====================================================================================
// Ein echtes Textfenster ueber dem Spiel (wie das Namensfeld in namen.js): laesst sich am Handy gut lesen und schieben und haelt Abstand zur Kamera-Aussparung.
// Der Knopf haengt als Wrapper an drawMenu und stepMenu, menue.js bleibt unberuehrt. Beim allerersten Start (nur Film, Held und MENUE) fehlt er noch.
// Dazu der HINWEIS: ein einziges Mal, sobald das Startbild zum ersten Mal steht, mit nur einem Knopf OK. Gemerkt in davud_hinweis='1'. Er kommt nie, solange nichts gezaehlt wird.
// Der Text ist keine Rechtsberatung. WER, KONTAKT: Angaben des Betreibers, NUR HIER eintragen. Solange dort Klammern stehen, nicht live gehen.
const DSCHUTZ=(()=>{
 const WER='Mark L. (Macher von Fallen Thrones)',KONTAKT='mxrkcontact@gmail.com',STAND='Dezember 2026';
 const TEXT=[
  ['KURZ GESAGT','Das Spiel zaehlt, wie viel gespielt wird. Es weiss nicht, wer du bist. Wiedererkannt wirst du nur, wenn du JA gesagt hast. Keine Cookies, keine Werbung, kein Verkauf von Daten.'],
  ['WAS GEZAEHLT WIRD','Aufrufe des Spiels. Je Runde: Modus, Held, Dauer, Ergebnis, Welle, allein oder online und wie viele Menschen mitspielen. Dazu Handy, Tablet oder Computer, ob das Spiel vom Home-Bildschirm kam, die Spielversion und die Uhrzeit. Eine Zufallszahl haelt die Meldungen eines Besuchs zusammen. Sie wird nicht gespeichert und ist beim naechsten Laden eine andere.'],
  ['WAS NICHT GEZAEHLT WIRD','Dein Username, Raum-Codes und dein Ort.'],
  ['WIEDERERKENNEN, NUR MIT DEINEM JA','Sagst du JA, bekommst du einen zufaelligen Decknamen wie SPIELER K7F. Er ist der Anfang einer zufaelligen Kennung, die auf deinem Geraet gespeichert und bei jeder Meldung mitgeschickt wird. So sehen wir, ob jemand wiederkommt, was dieser Deckname spielt und wie lange. Wer du bist, sehen wir nicht. Grund ist deine Einwilligung (Artikel 6 Absatz 1 a DSGVO). JA gilt nur ab 16 Jahren. Du kannst hier unten jederzeit auf NEIN stellen, dann werden Deckname und Kennung von deinem Geraet geloescht. Sagst du NEIN, merkt sich das Geraet nur dieses NEIN. Willst du auch die alten Zahlen loeschen lassen, schreib dir vorher deine Kennung auf und schick sie uns.'],
  ['WOHIN DIE ZAHLEN GEHEN','An den Dienst PostHog, auf Server in Frankfurt. Wie bei jeder Internetseite sieht der Dienst dabei technisch deine IP-Adresse, die Art deines Browsers und dass die Meldung von dieser Seite kommt, ohne Raum-Code. Die IP-Adresse ist so eingestellt, dass sie nicht gespeichert wird. PostHog hebt die Zahlen ein Jahr lang auf. Bis sie danach geloescht sind, kann es rund zwei Monate dauern, in Sicherungskopien noch rund zwei Wochen laenger. Grund: Wir wollen wissen, ob und wie das Spiel genutzt wird (Artikel 6 Absatz 1 f DSGVO).'],
  ['WAS SONST NOCH LAEDT','Das Spiel liegt bei GitHub. Die Schrift kommt von Google, Teile der Technik von jsDelivr. Spielst du online, helfen PeerJS und Google beim Verbinden, und die Geraete der Mitspieler sprechen direkt miteinander. Alle diese Stellen sehen dabei deine IP-Adresse.'],
  ['WAS AUF DEINEM GERAET LIEGT','Username, Pokale, Spielstand und Einstellungen. Das braucht das Spiel. Dazu der Merker, dass du den Hinweis zum Zaehlen gesehen hast, und deine Antwort zum Wiedererkennen, bei JA mit der Kennung. Deinen Usernamen sehen online nur deine Mitspieler. Loeschst du die Webseiten-Daten im Browser, ist alles weg.'],
  ['DEINE RECHTE','Du kannst das Zaehlen hier ausschalten. Du darfst fragen, was gespeichert ist, es berichtigen oder loeschen lassen und dich bei einer Datenschutz-Behoerde beschweren. Ohne Kennung finden wir einzelne Meldungen meist nicht wieder.'],
  ['WER DAFUER ZUSTAENDIG IST',WER+'\nKontakt: '+KONTAKT+'\nStand: '+STAND]];
 let feld=null;
 const E=(t,css,txt)=>{const e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;return e},S='font-family:"Press Start 2P",monospace;',R=s=>`max(14px,calc(env(safe-area-inset-${s}) + 8px))`;
 const kn=(t,c)=>{const b=E('button','min-height:44px;padding:0 16px;border-radius:8px;border:2px solid transparent;cursor:pointer;font-size:12px;touch-action:manipulation;'+c+S,t);b.type='button';return b};
 const zu=()=>{if(!feld)return;feld.remove();feld=null;held.clear();pressed.clear();mouse.click=false};
 // Dunkler Grund und Karte in der Mitte. esc = was die Taste Escape tut
 function rahmen(name,b,esc){const D=feld=E('div',`position:fixed;inset:0;z-index:8;background:rgba(2,8,16,.9);display:flex;justify-content:center;align-items:center;padding:10px ${R('right')} max(10px,env(safe-area-inset-bottom)) ${R('left')};box-sizing:border-box;`);
  const K=E('div',`width:min(${b}px,100%);max-height:100%;box-sizing:border-box;background:#071420;border:2px solid #b08a3a;border-radius:12px;display:flex;flex-direction:column;overflow:hidden;color:#eaf4f8`);D.setAttribute('role','dialog');D.setAttribute('aria-modal','true');D.setAttribute('aria-label',name);
  for(const a of['keydown','keyup','pointerdown','touchmove'])D.addEventListener(a,e=>{if(a==='keydown'&&e.key==='Escape')esc();e.stopPropagation()});   // sonst steuern die Tasten nebenher das Menue
  D.append(K);document.body.append(D);return K}
 // ---------------------------------------------------------- HINWEIS: nur OK. Nicht beim ersten Film, nicht ueber dem Namensfeld, nicht auf dem Weg in einen Raum. Der Vollbild-Hinweis (VOLLB, vollbild.js) kommt zuerst
 const HKEY='davud_hinweis';let gesehen=false;try{gesehen=localStorage.getItem(HKEY)==='1'}catch(e){}
 const faellig=()=>!gesehen&&STATZ.zaehlt()&&!NAME.offen()&&!(typeof VOLLB!=='undefined'&&VOLLB.offen())&&!/[?&]raum=/.test(location.search);
 function hinweis(){if(feld)return;const ok=()=>{gesehen=true;try{localStorage.setItem(HKEY,'1')}catch(e){}sfx('select');zu()},K=rahmen('Hinweis',520,ok);
  const T=E('div','overflow-y:auto;padding:18px 20px 4px;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;'),B=kn('OK','background:#e8a02c;color:#2a1400;border-color:#ffe48a;min-width:200px;min-height:50px;outline:none;font-size:15px;');
  T.append(E('div','font-size:15px;color:#f0d080;margin-bottom:12px;'+S,'HINWEIS'),E('div','','Das Spiel zaehlt ohne deinen Namen, wie viel gespielt wird: zum Beispiel Modus, Held und Dauer einer Runde. So sehen wir, was gut ankommt.'),
   E('div','margin-top:10px;color:#fff2c0','Du kannst das Zaehlen jederzeit ausschalten: im Startbild oben auf DATENSCHUTZ tippen.'));
  const U=E('div','display:flex;justify-content:center;padding:14px 20px 18px;flex:none');U.append(B);K.append(T,U);B.addEventListener('click',ok);B.focus({preventScroll:true})}
 // ---------------------------------------------------------- FRAGE: duerfen wir dich wiedererkennen? (wieder.js, Entwurf E4) Vor dem Tipp auf JA wird nichts gespeichert. Escape schliesst ohne Antwort, dann kommt sie beim naechsten Besuch wieder
 let spaeter=false;
 function frage(){if(feld)return;const eng=innerHeight<350,t0=performance.now(),K=rahmen('Wiedererkennen',620,()=>{spaeter=true;zu()}),P=(c,x)=>E('div',(eng?'font-size:13px;line-height:1.3;':'font-size:14px;line-height:1.35;')+c,x);
  const T=E('div',`overflow-y:auto;padding:${eng?'8px 14px':'13px 18px'};outline:none;font:15px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;`),kasten=c=>E('div','background:#0c2030;border:1px solid #24506a;border-radius:10px;box-sizing:border-box;'+c);T.tabIndex=-1;
  const punkt=x=>{const l=P('display:flex;gap:8px;margin-bottom:3px;');l.append(E('span','flex:none;width:6px;height:6px;margin-top:7px;border-radius:3px;background:#9fe8ff;'),E('span','',x));return l};
  // Beide Knoepfe gleich gefaerbt. Die erste halbe Sekunde zaehlt kein Tipp: der koennte noch dem Spiel gegolten haben
  const F='background:#1d4a62;color:#fff;border-color:#8fd0e6;',J=kn('JA',F+`display:block;width:100%;margin-top:6px;height:${eng?44:56}px;font-size:${eng?18:22}px;`),N=kn('NEIN',F+'display:block;margin:0 auto;width:130px;height:44px;font-size:13px;');
  J.append(E('span','font-size:11px;margin-left:12px;vertical-align:middle;','(ICH BIN 16+)'));
  const antwort=f=>()=>{if(performance.now()-t0<500)return;f();sfx('select');zu()};J.addEventListener('click',antwort(()=>{if(!WIEDER.ja())spaeter=true}));N.addEventListener('click',antwort(()=>{WIEDER.nein();if(WIEDER.stand==='')spaeter=true}));
  const A=kasten(eng?'padding:6px 10px 7px;margin-top:5px;':'padding:9px 12px 10px;margin-top:8px;'),B=kasten(`width:260px;margin:${eng?5:8}px auto 0;padding:6px 10px 5px;text-align:center;`);
  A.append(punkt('Du bekommst einen zufaelligen Decknamen wie SPIELER K7F. Er wird auf deinem Geraet gespeichert.'),punkt('Wir sehen, ob er wiederkommt und was er spielt. Wer du bist, sehen wir nicht.'),J);B.append(N,E('div','font-size:12.5px;line-height:1.3;margin-top:4px;','Zaehlen nur ohne Decknamen.'));
  const U=P(`margin-top:${eng?5:8}px;color:#fff2c0;text-align:center;`),D=E('span','text-decoration:underline;cursor:pointer;padding:8px 4px;margin:-8px -4px;','DATENSCHUTZ');D.setAttribute('role','button');D.tabIndex=0;   // erst lesen, dann antworten: nach ZURUECK steht die Frage wieder da
  const lesen=()=>{sfx('select');zu();auf()};D.addEventListener('click',lesen);D.addEventListener('keydown',e=>{if(e.key==='Enter')lesen()});U.append('Bist du unter 16, tippe bitte auf NEIN. Aendern kannst du das jederzeit unter ',D,'.');
  T.append(E('div',`font-size:${eng?12:14}px;line-height:1.4;color:#f0d080;`+S,'DUERFEN WIR DICH WIEDERERKENNEN?'),P('margin-top:3px;'+(eng?'':'font-size:15px;'),'So sehen wir, welche Spielmodi wie gut ankommen.'),A,B,U);K.append(T);T.focus({preventScroll:true})}
 function auf(){if(feld)return;const K=rahmen('Datenschutz',720,()=>zu());
  const O=E('div','display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid #24506a;flex:none'),Z=kn('ZURUECK','background:#24506a;color:#e2f2f8;');O.append(E('div','font-size:15px;color:#f0d080;'+S,'DATENSCHUTZ'),Z);
  const T=E('div','overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:4px 16px 16px;-webkit-user-select:text;user-select:text;font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;');T.tabIndex=0;
  for(const[t,x]of TEXT)T.append(E('div','font-size:10px;line-height:1.6;color:#9fe8ff;margin:16px 0 5px;'+S,t),E('div','white-space:pre-line',x));
  const U=E('div','display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;padding:8px 14px;border-top:1px solid #24506a;flex:none'),J=kn('AN',''),N=kn('AUS',''),WJ=kn('JA',''),WN=kn('NEIN','');
  for(const[t,a,b]of[['ZAEHLEN',J,N],['WIEDER- ERKENNEN',WJ,WN]]){const B=E('div','display:flex;align-items:center;gap:8px');B.append(E('div','font-size:10px;line-height:1.6;color:#fff2c0;max-width:90px;'+S,t),a,b);U.append(B)}
  const KZ=E('div','white-space:pre-line;color:#fff2c0');T.children[7].after(KZ);   // die eigene Kennung, direkt unter dem Abschnitt WIEDERERKENNEN
  const zeig=()=>{KZ.textContent=WIEDER.id?'Dein Deckname: '+WIEDER.deck+'\nDeine Kennung: '+WIEDER.id.replace(/(.{4})(?=.)/g,'$1 '):'';WJ.disabled=!STATZ.an;WJ.style.opacity=STATZ.an?1:.45;for(const[b,w]of[[J,STATZ.an],[N,!STATZ.an],[WJ,WIEDER.stand==='ja'],[WN,WIEDER.stand!=='ja']]){b.style.background=w?'#e8a02c':'#12303f';b.style.color=w?'#2a1400':'#e2f2f8';b.style.borderColor=w?'#ffe48a':'#3a6a80';b.style.minWidth='76px';b.setAttribute('aria-pressed',w)}};zeig();
  J.addEventListener('click',()=>{STATZ.setze(true);zeig();sfx('select')});N.addEventListener('click',()=>{STATZ.setze(false);zeig();sfx('select')});
  WJ.addEventListener('click',()=>{WIEDER.ja();zeig();sfx('select')});WN.addEventListener('click',()=>{WIEDER.nein();zeig();sfx('select')});
  Z.addEventListener('click',()=>{sfx('tick');zu()});
  K.append(O,T,U);T.style.outline="none";T.focus({preventScroll:true})}
 // ---------------------------------------------------------- KNOPF: rechts neben dem Usernamen, unter dem kleinsten Bild bleiben 6 Bildpunkte bis VOLLBILD
 // Nur im Startbild selbst: SURVIVAL-Seiten mit Lexikon, ENTWICKLUNGEN, MODUS WAEHLEN und Mitstreiter liegen darueber (scene bleibt 'menu'), dort gehoert der Tipp ihnen. Auch HINWEIS und FRAGE warten so lange
 const X=W/2+66,Y=8,B=76,H_=16,da=()=>scene==='menu'&&!(typeof EIN!=='undefined'&&EIN.erst())&&!SMENUE.offen&&!(typeof MENEU!=='undefined'&&MENEU.e&&MENEU.seite==='srv')&&!(typeof MITTE_SRV!=='undefined'&&MITTE_SRV.offen)&&!EMENUE.offen&&!SPIELART.an()&&!SBOT.offen(),drin=()=>inR(X-3,0,B+6,31);
 {const d0=drawMenu;drawMenu=function(){d0();if(!da())return;const h=drin();ST.tafel(X,Y,B,H_,{bg:'rgba(5,13,23,.72)',c:h?'#ffe48a':'#2d5266',r:7});txt('DATENSCHUTZ',X+B/2,Y+5,6,h?'#fff2c0':'#b9d0dc','center')}}
 {const s0=stepMenu;stepMenu=function(){if(feld)return;if(da()&&faellig())return hinweis();if(da()&&!spaeter&&WIEDER.faellig())return frage();if(da()&&mouse.click&&drin()){mouse.click=false;sfx('select');return auf()}return s0()}}
 return{auf,offen:()=>!!feld,faellig:()=>!!feld||faellig()}})();
