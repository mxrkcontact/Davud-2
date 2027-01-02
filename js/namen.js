// Fallen Thrones - USERNAMEN: beim ersten Start waehlt jeder einen Namen, das Geraet merkt ihn sich. Dazu die Namen der Mitspieler und das Eingabefeld
// Speicher davud_name, dazu dieselbe Angabe in der zweiten Sicherung (ausweis.js): raeumt der Browser nur das eine weg, kommt der Name aus dem anderen zurueck. Online schickt jeder Gast {t:'name'}, der Host verteilt alle Namen mit der Lobby (NET.nm je Platz). Bots haben keinen Namen
// =====================================================================================
const NAME=(()=>{
 const KEY='davud_name',MIN=2,MAX=12,TABU=['BOT','CPU','DU','HOST'];
 // Nur Zeichen, die die Spielschrift kennt. Gilt auch fuer alles, was von anderen Geraeten kommt
 const sauber=s=>typeof s!=='string'?'':s.slice(0,60).toUpperCase().replace(/Ä/g,'AE').replace(/Ö/g,'OE').replace(/Ü/g,'UE').normalize('NFD').replace(/[^A-Z0-9 _.-]/g,'').replace(/\s+/g,' ').trim().slice(0,MAX).trim();
 const gut=s=>s.length>=MIN&&/[A-Z0-9]/.test(s)&&!TABU.includes(s);
 let mein=sauber(store.get(KEY));if(!gut(mein))mein='';
 // Kommt der Name erst aus der zweiten Sicherung (ein paar Millisekunden spaeter), geht eine schon offene Frage wieder zu, ausser es wurde schon getippt
 let weg=null;const AUS=typeof AUSWEIS!=='undefined'?AUSWEIS:null;
 const geholt=(async()=>{if(!AUS)return;if(mein){AUS.sichere(KEY,mein);return}const n=sauber(await AUS.zweite(KEY));if(mein||!gut(n))return;merke(n);if(weg)weg()})().catch(()=>{});
 // ---------------------------------------------------------- WER IST WER: s = Platz
 const ich=()=>NET.role==='guest'&&NET.nm[NET.slot]||mein||'SPIELER '+(mySlot()+1);
 const von=s=>s===mySlot()?ich():NET.role!=='none'&&NET.nm[s]||'SPIELER '+(s+1);
 // Nie breiter als b Bildpunkte: erst kleinere Schrift, dann gekuerzt
 const kurz=(n,c)=>n.length>c?n.slice(0,Math.max(1,c-1)).trim()+'.':n;
 const zeile=(t,x,y,b,f,al,g)=>ANZ.zeile(kurz(t,Math.floor(b/5)),x,y,b,f,al,g);
 // WARTE AUF ...: bis zwei Namen, sonst die Anzahl. L = Plaetze
 const reihe=L=>{const i=L.includes(mySlot());if(L.length<3)return L.map(s=>s===mySlot()?'DICH':von(s)).join(' UND ');return i?'DICH UND '+(L.length-1)+' ANDERE':L.length+' SPIELER'};
 // Duell: i = Seite 0 oder 1
 const duell=i=>mode==='local'?i?'SPIELER 2':ich():mode==='cpu'?i?'CPU':ich():von(i?G&&G.opp||1:0);
 // ---------------------------------------------------------- ONLINE: gleiche Namen bekommen beim Host eine Zahl
 function frei(n,s){const da=PLAETZE.filter(q=>q!==s&&(q===0||NET.conns[q])).map(von);if(!da.includes(n))return n;for(let i=2;i<9;i++){const m=n.slice(0,MAX-1).trim()+i;if(!da.includes(m))return m}return n}
 function kommt(s,n){n=sauber(n);NET.nm[s]=gut(n)?frei(n,s):'';if(scene==='select')broadcastLobby()}
 const alle=()=>PLAETZE.map(s=>s?NET.nm[s]||'':ich()),setze=L=>{if(Array.isArray(L))NET.nm=PLAETZE.map(s=>sauber(L[s]))};
 const schicke=()=>{if(mein)sendHost({t:'name',n:mein})};
 // ---------------------------------------------------------- EIGENER NAME
 function merke(n){mein=n;store.set(KEY,n);if(AUS)AUS.sichere(KEY,n);try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}   // bittet den Browser, den Speicher nicht von selbst zu leeren
  if(NET.role==='guest')schicke();else if(NET.role==='host'&&scene==='select')broadcastLobby()}
 // ---------------------------------------------------------- EINGABE: ein echtes Textfeld ueber dem Spiel, damit die Handytastatur aufgeht. Beim ersten Mal ohne ABBRECHEN
 let feld=null;
 function frage(){if(feld)return;const E=(t,css,txt)=>{const e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;return e},S='font-family:"Press Start 2P",monospace;',neu=!mein;
  const D=feld=E('div','position:fixed;inset:0;z-index:8;background:rgba(2,8,16,.86);display:flex;align-items:flex-start;justify-content:center;padding:max(10px,5vh) 12px 12px;box-sizing:border-box;overflow:auto;'+S);
  const K=E('form','width:min(520px,100%);box-sizing:border-box;background:#071420;border:2px solid #b08a3a;border-radius:12px;padding:16px 18px;text-align:center;color:#eaf4f8;margin:0');
  const R=E('div','display:flex;gap:8px;margin-top:14px'),I=E('input','flex:1;min-width:0;box-sizing:border-box;height:46px;padding:0 12px;border-radius:8px;border:2px solid #3a8aa0;background:#02101c;color:#fff2c0;font-size:16px;text-transform:uppercase;outline:none;-webkit-user-select:text;user-select:text;touch-action:manipulation;'+S);
  const kn=(t,c)=>E('button','height:46px;padding:0 16px;border-radius:8px;border:0;cursor:pointer;font-size:12px;touch-action:manipulation;'+c+S,t),OKB=kn('OK','background:#e8a02c;color:#2a1400;'),AB=neu?null:kn('ABBRECHEN','background:#24506a;color:#e2f2f8;');
  const M=E('div','font-size:10px;line-height:1.7;margin-top:12px;min-height:17px;color:#a3bcc8');const hin='2 BIS 12 ZEICHEN. DEIN GERAET MERKT SICH DEN NAMEN.';M.textContent=hin;
  I.type='text';I.maxLength=24;I.autocomplete='off';I.spellcheck=false;I.setAttribute('autocapitalize','characters');I.setAttribute('autocorrect','off');I.setAttribute('enterkeyhint','done');I.setAttribute('aria-label','Username');I.value=mein;OKB.type='submit';if(AB)AB.type='button';
  R.append(I,OKB);if(AB)R.append(AB);K.append(E('div','font-size:15px;color:#f0d080;line-height:1.6',neu?'WAEHLE DEINEN USERNAMEN':'USERNAMEN AENDERN'),R,M);D.append(K);
  const zu=()=>{I.blur();D.remove();feld=weg=null;held.clear();pressed.clear();mouse.click=false;try{scrollTo(0,0)}catch(e){}setTimeout(fit,250)};
  weg=()=>{if(!I.value)zu()};
  for(const a of['keydown','keyup','pointerdown','touchmove'])D.addEventListener(a,e=>{if(a==='keydown'&&e.key==='Escape'&&!neu){zu()}e.stopPropagation()});   // sonst steuern die Tasten nebenher das Menue
  I.addEventListener('input',()=>{M.textContent=hin;M.style.color='#a3bcc8'});if(AB)AB.addEventListener('click',zu);
  K.addEventListener('submit',e=>{e.preventDefault();const n=sauber(I.value);if(!gut(n)){M.textContent=TABU.includes(n)?'DIESER NAME GEHT NICHT. NIMM EINEN ANDEREN.':'MINDESTENS 2 BUCHSTABEN ODER ZAHLEN.';M.style.color='#ff9a8a';I.focus();return}audio();merke(n);zu();sfx('select')});
  document.body.append(D);I.focus()}
 // Kann das Geraet 3D, wartet die Frage: der allererste Start zeigt den Film zum Reinspringen (survival_einstieg.js), gefragt wird nach der ersten Runde. Einladungen (?raum=) brauchen den Namen sofort
 const spaet=()=>{try{return typeof srv3==='function'&&srv3()&&!/[?&]raum=/.test(location.search)}catch(e){return false}};
 const start=jetzt=>{if(VOLLB.offen())return VOLLB.danach(()=>start(jetzt));if(!mein&&!feld&&(jetzt===true||!spaet()))try{frage()}catch(e){feld=null}};
 // ---------------------------------------------------------- IM KAMPF: sehr klein und blassweiss ueber dem Kopf, die Farbe zeigt der Balken. x Mitte, y Oberkante, a Deckkraft
 const KG=5,KH=7;   // Schriftgroesse und Platz nach oben
 function klein(n,x,y,a=.6,gr=KG){const g=ctx.globalAlpha;ctx.globalAlpha=g*a;txt(n,x,y,gr,'#f2f8fb','center','#02101c');ctx.globalAlpha=g}
 return{von,ich,mein:()=>mein,sauber,gut,kurz,zeile,reihe,duell,kommt,alle,setze,schicke,merke,frage,start,offen:()=>!!feld,geholt,klein,KG,KH,MAX}})();
