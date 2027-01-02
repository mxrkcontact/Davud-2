// Fallen Thrones - RANGLISTE, SPEICHERDIENST: dieselben Eintraege fuer alle, auch ohne gemeinsamen Raum. AUS, solange ADRESSE leer ist
// =====================================================================================
// EINSCHALTEN: nur hier die oeffentliche Adresse des Workers eintragen, z. B. 'https://fallen-thrones.NAME.workers.dev'. Nie einen Schluessel. Quelle des Workers: dienst/rangliste_worker.js.
// VORHER den Text in datenschutz.js ergaenzen (DIENSTTEXT unten wird dann von selbst angehaengt) und lesen.
// Der Dienst ist nur ein weiterer Mitspieler im Abgleich: dieselben Karten und Eintraege, dieselben Unterschriften. Faellt er aus, bleibt die Liste auf dem Geraet, das Spiel wartet nie auf ihn.
// =====================================================================================
const RDIENST=(()=>{
 const ADRESSE='';
 const FRIST=6000,RUHE=60000,KEY='davud_rang_raus';   // FRIST: so lange darf eine Antwort dauern. RUHE: so lange gilt eine geholte Liste. KEY: was noch nicht angekommen ist
 const DIENSTTEXT='Zusaetzlich liegt die Rangliste bei Cloudflare, in einer Datenbank in der EU. Dein Geraet holt sie dort, auch wenn du nicht mitmachst, und schickt nur mit deinem JA deine Eintraege hin. Cloudflare sieht dabei technisch deine IP-Adresse und nimmt die Anfrage am naechsten Standort an. Wir speichern die IP-Adresse nicht.';
 // Nur am eigenen Rechner: ?rang=http://localhost:PORT zum Testen
 let U=ADRESSE;try{const q=new URLSearchParams(location.search).get('rang');if(q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(q))U=q}catch(e){}
 let zuletzt=-1e9,stand='',laeuft=false,sendet=false,mehr=false,warte=0;const an=()=>!!U;
 async function ruf(weg,o={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),FRIST);try{const r=await fetch(U+weg,Object.assign({signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'},o));if(!r.ok)throw Object.assign(new Error('Dienst '+r.status),{nr:r.status});return await r.json()}finally{clearTimeout(t)}}
 async function hole(){if(!an()||laeuft||performance.now()-zuletzt<RUHE)return;laeuft=true;if(stand!=='da')stand='laedt';try{const d=await ruf('/liste');if(Array.isArray(d.S))RANG.sperre(d.S);const E=Array.isArray(d.E)?d.E:[],K=Array.isArray(d.K)?d.K:[];
   for(let i=0;i<K.length;i+=40)await RANG.nimm(K.slice(i,i+40),[]);for(let i=0;i<E.length;i+=40)await RANG.nimm([],E.slice(i,i+40));zuletzt=performance.now();stand='da';sende()}catch(e){stand='weg';zuletzt=performance.now()-RUHE+8000}finally{laeuft=false}}
 const lies=()=>{try{const q=JSON.parse(store.get(KEY)||'{}');return{K:Array.isArray(q.K)?q.K:[],E:Array.isArray(q.E)?q.E:[]}}catch(e){return{K:[],E:[]}}};
 // Erst merken, dann senden: was nicht ankommt, geht beim naechsten Mal mit. Karten je Spieler und Eintraege je Runde nur in der neuesten Fassung
 function schicke(kk,ee){if(!an()||!kk.length&&!ee.length)return;const q=lies();q.K=q.K.filter(k=>!kk.some(x=>x.p===k.p)).concat(kk).slice(-24);q.E=q.E.filter(e=>!ee.some(x=>x.r===e.r)).concat(ee).slice(-12);store.set(KEY,JSON.stringify(q));sende()}
 async function sende(){const q=lies();if(sendet){mehr=true;return}if(!an()||!q.K.length&&!q.E.length||performance.now()<warte)return;sendet=true;try{await ruf('/neu',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(q)});const n=lies();n.K=n.K.filter(k=>!q.K.some(x=>x.s===k.s));n.E=n.E.filter(e=>!q.E.some(x=>x.q===e.q));store.set(KEY,JSON.stringify(n));stand='da'}
  catch(e){if(e.nr===400)store.set(KEY,'{}');else{stand='weg';warte=performance.now()+30000;setTimeout(sende,30500)}}finally{sendet=false;if(mehr){mehr=false;sende()}}}   // nach einem Ausfall von selbst noch einmal, sonst bliebe ein NEIN liegen
 const satz=()=>stand==='weg'?'ONLINE-LISTE GERADE NICHT ERREICHBAR':stand==='laedt'?'LAEDT...':'FUER ALLE SPIELER';
 if(an())setTimeout(sende,9000);
 return{hole,schicke,satz,DIENSTTEXT,get an(){return an()},get stand(){return stand}}})();
