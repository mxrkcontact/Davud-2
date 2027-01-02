// Fallen Thrones - AUSWEIS: das Geraet merkt sich seinen Spieler. Zweite Sicherung fuer den Usernamen und ein geheimer Schluessel, mit dem nur dieses Geraet seine Eintraege in der RANGLISTE aendern kann
// =====================================================================================
// Warum nicht Geraetename oder IP: eine Webseite darf den Geraetenamen nicht lesen, und ohne Server sieht das Spiel keine IP (sie wechselt ausserdem, im selben WLAN haben alle dieselbe).
// SICHERUNG: was wichtig ist, liegt zweimal auf dem Geraet: im localStorage (wie bisher) und in der Datenbank davud_sicher (IndexedDB). Fehlt das eine, kommt es aus dem anderen zurueck.
//   Loescht jemand die Webseiten-Daten im Browser, ist beides weg. Dagegen hilft ohne Konto nichts.
// SCHLUESSEL: ein Paar (ECDSA P-256) aus reinem Zufall, erst nach dem JA zur Rangliste. Der geheime Teil (davud_ausweis) verlaesst das Geraet nie.
//   pid = die ersten 16 Zeichen des oeffentlichen Teils, das ist der Spieler. Hat nichts mit WIEDER (wieder.js) und davud_tok zu tun und darf damit nie verbunden werden.
// KARTE: {p oeffentlicher Schluessel, n Username, t Sekunden, s Unterschrift}. Sie ist die Zustimmung und der Name in einem. Die juengere gilt, eine Karte ohne Namen heisst GELOESCHT.
// =====================================================================================
const AUSWEIS=(()=>{
 const KEY='davud_ausweis',ALG={name:'ECDSA',namedCurve:'P-256'},SIG={name:'ECDSA',hash:'SHA-256'};
 const sub=()=>{try{return typeof crypto!=='undefined'&&crypto.subtle||null}catch(e){return null}},geht=()=>!!sub()&&typeof TextEncoder!=='undefined';
 // ---------------------------------------------------------- ZWEITE SICHERUNG. Wirft nie, im Zweifel gibt es sie eben nicht
 let P=null;const db=()=>P||(P=new Promise(r=>{try{if(typeof indexedDB==='undefined')return r(null);const q=indexedDB.open('davud_sicher',1);q.onupgradeneeded=()=>q.result.createObjectStore('w');q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>r(null)}catch(e){r(null)}}));
 const sichere=(k,v)=>db().then(d=>{if(d)try{const s=d.transaction('w','readwrite').objectStore('w');if(v==null)s.delete(k);else s.put(v,k)}catch(e){}});
 const zweite=k=>db().then(d=>!d?null:new Promise(r=>{try{const q=d.transaction('w').objectStore('w').get(k);q.onsuccess=()=>r(typeof q.result==='string'?q.result:null);q.onerror=()=>r(null)}catch(e){r(null)}}));
 // ---------------------------------------------------------- UNTERSCHRIFT
 const b64=b=>{let s='';for(const c of new Uint8Array(b))s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  roh=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),text=t=>new TextEncoder().encode(t);
 const pid=p=>p.slice(0,16),OK=new Map();   // OK: schon eingelesene oeffentliche Schluessel
 async function pruefe(p,t,s){try{let k=OK.get(p);if(!k){k=await sub().importKey('jwk',{kty:'EC',crv:'P-256',x:p.slice(0,43),y:p.slice(43)},ALG,false,['verify']);if(OK.size>400)OK.clear();OK.set(p,k)}return await sub().verify(SIG,k,roh(s),text(t))}catch(e){return false}}
 // ---------------------------------------------------------- DER EIGENE. J = {p,d,t}: t = Zeit der letzten Karte
 let J=null,K=null;
 const gut=j=>!!j&&/^[\w-]{86}$/.test(j.p)&&/^[\w-]{43}$/.test(j.d),lies=t=>{try{const j=JSON.parse(t);return gut(j)?j:null}catch(e){return null}};
 const merk=()=>{const t=JSON.stringify(J);store.set(KEY,t);sichere(KEY,t)};
 // Stand: '' noch nicht gefragt, 'nein', 'ja'
 const stand=()=>J?'ja':store.get(KEY)==='0'?'nein':'';
 J=lies(store.get(KEY));
 const fertig=(async()=>{if(J){sichere(KEY,JSON.stringify(J));return}if(stand()==='nein'||!geht())return;const t=await zweite(KEY),j=lies(t);if(j&&!J&&stand()===''){J=j;store.set(KEY,t)}})();
 async function neu(){if(J)return true;if(!geht())return false;try{const q=await sub().generateKey(ALG,true,['sign','verify']),w=await sub().exportKey('jwk',q.privateKey);if(J)return true;J={p:w.x+w.y,d:w.d,t:0};K=null;if(!gut(J)){J=null;return false}merk();return true}catch(e){return false}}
 async function unter(t){if(!J)return'';if(!K)K=await sub().importKey('jwk',{kty:'EC',crv:'P-256',x:J.p.slice(0,43),y:J.p.slice(43),d:J.d},ALG,false,['sign']);return b64(await sub().sign(SIG,K,text(t)))}
 const zeit=()=>{J.t=Math.max(Math.floor(Date.now()/1000),(J.t|0)+1);merk();return J.t};
 // NEIN: der geheime Teil ist weg, gemerkt wird nur das NEIN. Die Karte GELOESCHT muss vorher unterschrieben sein (RANG.nein)
 function weg(){J=K=null;store.set(KEY,'0');sichere(KEY,null)}
 return{geht,sichere,zweite,pruefe,pid,neu,unter,zeit,weg,stand,fertig,KEY,get p(){return J?J.p:''},get id(){return J?pid(J.p):''}}})();
