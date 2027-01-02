// Fallen Thrones - RANGLISTE, REGELN: was ein Eintrag ist, was erlaubt ist, wer vor wem steht. Nur Rechnen, kein Spiel, kein Bild, kein Speicher.
// =====================================================================================
// Dieselben Regeln gelten ueberall: fuer die Liste auf dem Geraet, beim Abgleich im Online-Raum (rang.js) und im Speicherdienst (dienst/rangliste_worker.js enthaelt denselben Block, ein Test vergleicht beide).
// KARTE = der Spieler {p oeffentlicher Schluessel, n Username, t Sekunden, s Unterschrift} (ausweis.js). n leer = GELOESCHT.
// EINTRAG = eine Runde einer Gruppe:
//   r Kennung der Runde | g Menschen beim Start (1 SOLO, 2 DUO, 3 TRIO, 4 ZU VIERT) | f Stufe | w Welt | l erreichte Welle | s Sieg im FINALE | b Computer-Helden | z Sekunden | d Tag seit 1970
//   m je Mensch [Spieler oder '', Held, ausgestiegen, seine Unterschrift unter die Runde] | o wer den Eintrag unterschrieben hat | v Fassung (steigt) | q Unterschrift ueber alles
// WER NICHT GEFRAGT WURDE ODER NEIN SAGT, steht als '' drin und heisst MITSPIELER. Jeder ausser o braucht seine eigene Unterschrift unter die Runde: niemand kann einen anderen in eine Runde schreiben, in der er nicht war.
// Ehrlich: ganz verhindern laesst sich Schummeln nicht, denn das Spiel rechnet auf dem Geraet des Spielers. Die Grenzen hier halten Unsinn und fremde Aenderungen ab, mehr nicht.
// EINEN EINTRAG ENTFERNEN (Betreiber, ohne Dienst): Kennung des Spielers oder der Runde in SPERRE eintragen, ab der naechsten Version ist er ueberall weg. Die Kennung steht in der Liste, wenn man den Eintrag antippt.
// =====================================================================================
//<<REGELN
const RREG=(()=>{
 const SPERRE=[];
 const LISTEN=['SOLO','DUO','TRIO','ZU VIERT'],MAX=100,TAGE=365,WMIN=2,WMAX=200,TAKT=5,ZIEL=20;   // TAKT: schneller als so viele Sekunden je Welle geht es nicht. TAGE: danach faellt ein Eintrag heraus
 const ganz=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,tag=t=>Math.floor(t/864e5),PID=/^[\w-]{16}$/,PUB=/^[\w-]{86}$/,pid=p=>p.slice(0,16);
 // ---------------------------------------------------------- SCHIMPFWOERTER. Ziffern gelten als Buchstaben (4=A), Punkte und doppelte Buchstaben zaehlen nicht. TEIL: ueberall im Namen, GANZ: nur als eigenes Wort
 const TEIL='HITLER HEILHIT NAZI NIGER NEGER FICK FOTZE HURE WICHS ARSCHL SCHLAMPE MISTGEB MISSGEB SPAST KANAKE SCHWUCHTEL VERGEWALT HURENS FUCK CUNT WHORE SLUT FAGOT RAPIST PENIS VAGINA PORNO KINDERF JUDENS HOLOCAUST BITCH'.split(' ').map(eng),GANZ='ARSCH ASS SEX SS SA KKK TITTEN PIMMEL SCHWANZ NUTTE MUSCHI SCHEISSE SCHEISS PISSE KACKE DICK COCK PUSSY SHIT RAPE HH88 1488 ANAL IDIOT HURENSOHN'.split(' ');
 function eng(s){return s.replace(/0/g,'O').replace(/1/g,'I').replace(/3/g,'E').replace(/4/g,'A').replace(/5/g,'S').replace(/7/g,'T').replace(/8/g,'B').replace(/[^A-Z]/g,'').replace(/(.)\1+/g,'$1')}
 const boese=n=>{const e=eng(n);if(TEIL.some(w=>e.includes(w)))return true;const W=n.split(/[ _.-]+/);return W.some(w=>GANZ.includes(w)||w.length>2&&GANZ.some(g=>g.length>3&&eng(g)===eng(w)))||GANZ.some(g=>g.length>3&&eng(g)===e)};
 const name=n=>typeof n==='string'&&/^[A-Z0-9_.-][A-Z0-9 _.-]{0,10}[A-Z0-9_.-]$/.test(n)&&/[A-Z0-9]/.test(n);
 // ---------------------------------------------------------- FORM: saubere Abschrift oder null. Unbekannte Felder fallen weg
 const SIGN=/^[\w-]{86}$/;
 function karte(k,jetzt){if(!k||typeof k!=='object'||typeof k.p!=='string'||!PUB.test(k.p)||!(k.n===''||name(k.n))||!ganz(k.t,1,jetzt/1000+86400)||typeof k.s!=='string'||!SIGN.test(k.s)||SPERRE.includes(pid(k.p)))return null;return{p:k.p,n:k.n,t:k.t,s:k.s}}
 function eintrag(e,jetzt){if(!e||typeof e!=='object'||typeof e.r!=='string'||!/^[a-z0-9]{12}$/.test(e.r)||SPERRE.includes(e.r))return null;
  if(!ganz(e.g,1,4)||!ganz(e.f,0,2)||!ganz(e.w,0,9)||!ganz(e.l,WMIN,WMAX)||!ganz(e.s,0,1)||!ganz(e.b,0,4-e.g)||!ganz(e.z,0,1e6)||!ganz(e.v,1,999)||!ganz(e.d,tag(jetzt)-TAGE,tag(jetzt)+1))return null;
  if(e.s&&e.l<ZIEL||e.z<TAKT*(e.l-1))return null;
  if(!Array.isArray(e.m)||e.m.length!==e.g||typeof e.o!=='string'||!PID.test(e.o)||typeof e.q!=='string'||!SIGN.test(e.q)||SPERRE.includes(e.o))return null;
  const m=[],da=new Set();for(const x of e.m){if(!Array.isArray(x)||x.length!==4||typeof x[0]!=='string'||!(x[0]===''||PID.test(x[0]))||!ganz(x[1],0,60)||!ganz(x[2],0,1)||typeof x[3]!=='string')return null;if(x[0]&&da.has(x[0]))return null;if(x[0])da.add(x[0]);if(x[0]&&x[0]!==e.o?!SIGN.test(x[3]):x[3]!=='')return null;m.push(x.slice(0,4))}
  if(!da.has(e.o))return null;return{r:e.r,g:e.g,f:e.f,w:e.w,l:e.l,s:e.s,b:e.b,z:e.z,d:e.d,m,o:e.o,v:e.v,q:e.q}}
 // ---------------------------------------------------------- WAS UNTERSCHRIEBEN WIRD
 const kText=k=>'FT-K1|'+k.p+'|'+k.n+'|'+k.t,eText=e=>'FT-E1|'+JSON.stringify([e.r,e.g,e.f,e.w,e.l,e.s,e.b,e.z,e.d,e.m,e.o,e.v]),mText=r=>'FT-M1|'+r;
 // pruefe(p,text,s): prueft eine Unterschrift. K(pid): Karte eines Spielers
 const karteEcht=(k,pruefe)=>pruefe(k.p,kText(k),k.s);
 async function echt(e,K,pruefe){const o=K(e.o);if(!o||!await pruefe(o.p,eText(e),e.q))return false;for(const[p,,,s]of e.m)if(p&&p!==e.o){const k=K(p);if(!k||!await pruefe(k.p,mText(e.r),s))return false}return true}
 // ---------------------------------------------------------- NEUER: darf b an die Stelle von a? Nur aufwaerts, nur von demselben, und niemand faellt heraus oder wird ausgetauscht
 const karteNeuer=(a,b)=>!a||b.t>a.t;
 const neuer=(a,b)=>!a||b.v>a.v&&b.o===a.o&&b.l>=a.l&&b.s>=a.s&&b.g===a.g&&b.f===a.f&&b.w===a.w&&a.m.every((x,i)=>b.m[i][1]===x[1]&&(!x[0]||b.m[i][0]===x[0]));
 // ---------------------------------------------------------- REIHENFOLGE: Welle, Sieg, schwerere Stufe, weniger Computer, kuerzere Zeit, frueher
 const vgl=(a,b)=>b.l-a.l||b.s-a.s||b.f-a.f||a.b-b.b||a.z-b.z||a.d-b.d||(a.r<b.r?-1:a.r>b.r?1:0);
 const lebt=(p,K)=>{const k=p&&K(p);return!!(k&&k.n)};
 // Wer zusammen gespielt hat. Wer nicht mitmacht oder sich geloescht hat, zaehlt als unbekannt: sonst stuende dieselbe Gruppe zweimal da
 const gruppe=(e,K)=>e.m.map(x=>lebt(x[0],K)?x[0]:'').sort().join();
 // g: 1 bis 4, f: Stufe oder -1 fuer alle. Je Gruppe nur der beste Eintrag. Zu sehen, solange mindestens einer der Gruppe noch zustimmt
 function liste(E,K,g,f=-1,max=MAX){const da=new Set(),L=[];for(const e of E.filter(e=>e.g===g&&(f<0||e.f===f)&&e.m.some(x=>lebt(x[0],K))).sort(vgl)){const k=gruppe(e,K);if(da.has(k))continue;da.add(k);L.push(e);if(L.length>=max)break}return L}
 // Was ein Speicher behaelt: je Liste die besten MAX, je Stufe noch einmal die besten 40, dazu alles von mir. Gibt die Kennungen der Runden zurueck
 function behalte(E,K,ich,jetzt){const B=new Set(),T=tag(jetzt)-TAGE;E=E.filter(e=>e.d>=T);for(let g=1;g<5;g++)for(let f=-1;f<3;f++)for(const e of liste(E,K,g,f,f<0?MAX:40))B.add(e.r);if(ich)for(const e of E)if(e.m.some(x=>x[0]===ich)&&e.m.some(x=>lebt(x[0],K)))B.add(e.r);return B}
 // Kurzes Zeichen, das zwei gleiche Namen unterscheidet
 const kz=p=>{let h=7;for(const c of p)h=(h*31+c.charCodeAt(0))>>>0;const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return A[h%32]+A[(h>>>5)%32]+A[(h>>>10)%32]};
 const anzeige=k=>k&&k.n?boese(k.n)?'SPIELER '+kz(pid(k.p)):k.n:'MITSPIELER';
 return{SPERRE,LISTEN,MAX,TAGE,WMIN,WMAX,TAKT,tag,pid,name,boese,karte,eintrag,kText,eText,mText,karteEcht,echt,karteNeuer,neuer,vgl,gruppe,liste,behalte,kz,anzeige}})();
//REGELN>>
