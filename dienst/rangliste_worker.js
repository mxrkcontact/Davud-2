// Fallen Thrones - SPEICHERDIENST der Rangliste (Cloudflare Worker mit D1). Gehoert NICHT zum Spiel, das Spiel laedt diese Datei nie. Ganz in den Worker einfuegen, so wie sie ist.
// =====================================================================================
// Braucht im Worker: Bindung DB (D1-Datenbank, Gerichtsbarkeit EU) und das Geheimnis CHEF (mindestens 16 Zeichen). Kein Geheimnis gehoert in diese Datei. Tabellen legt er selbst an.
// GET /liste  alles fuer die Rangliste. POST /neu  Karten und Eintraege {K,E}. GET und POST /chef  Seite zum Entfernen.
// Jede Karte und jeder Eintrag ist unterschrieben, der Dienst prueft das noch einmal selbst. Niemand kann ueber ihn fremde Eintraege aendern oder loeschen, nur der Betreiber mit CHEF.
// Alles liegt in EINER Zeile (Tabelle D, k='liste'), v zaehlt die Fassung: schreiben zwei zugleich, faengt der zweite neu an. So kostet ein Abruf nur eine gelesene Zeile.
// IP-Adressen stehen nur kurz im Arbeitsspeicher, als Grenze gegen Dauerfeuer. Sie werden nie gespeichert.
// Der Block REGELN ist eine Abschrift aus js/rang_regeln.js. Wer dort etwas aendert, aendert es auch hier (Test: dienst_test.js).
// =====================================================================================
const HERKUNFT=['https://mxrkcontact.github.io'];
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
const ALG={name:'ECDSA',namedCurve:'P-256'},JE_TAG=80,JE_IP=40,FENSTER=6e5,GROSS=65536;   // JE_TAG: Meldungen je Spieler und Tag. JE_IP: Meldungen je Anschluss in 10 Minuten
const roh=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),text=t=>new TextEncoder().encode(t);
async function pruefe(p,t,s){try{const k=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:p.slice(0,43),y:p.slice(43)},ALG,false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,roh(s),text(t))}catch(e){return false}}
const IP=new Map();
function zuviel(art,ip,max){const n=Date.now(),k=art+ip;if(IP.size>5000)IP.clear();let z=IP.get(k);if(!z||n-z.t>FENSTER)IP.set(k,z={t:n,n:0});return++z.n>max}
let bereit=false;
async function tabellen(db){if(bereit)return;await db.batch([db.prepare('CREATE TABLE IF NOT EXISTS D(k TEXT PRIMARY KEY,v INTEGER NOT NULL,j TEXT NOT NULL)'),db.prepare('CREATE TABLE IF NOT EXISTS Z(tag INTEGER NOT NULL,p TEXT NOT NULL,n INTEGER NOT NULL,PRIMARY KEY(tag,p))'),db.prepare("INSERT OR IGNORE INTO D(k,v,j) VALUES('liste',1,'{\"K\":[],\"E\":[],\"S\":[]}')")]);bereit=true}
const lies=db=>db.prepare("SELECT v,j FROM D WHERE k='liste'").first();
// f bekommt {K:Map,E:Map,S:Set} und gibt true zurueck, wenn sich etwas geaendert hat
async function aendere(db,f){for(let i=0;i<4;i++){const z=await lies(db),q=JSON.parse(z.j),D={K:new Map(q.K.map(k=>[RREG.pid(k.p),k])),E:new Map(q.E.map(e=>[e.r,e])),S:new Set(q.S)};if(!await f(D))return true;
  const jetzt=Date.now(),B=RREG.behalte([...D.E.values()],p=>D.K.get(p),'',jetzt),E=[...D.E.values()].filter(e=>B.has(e.r)),P=new Set(E.flatMap(e=>e.m.map(x=>x[0]))),alt=jetzt/1000-RREG.TAGE*86400,K=[...D.K].filter(([p,k])=>P.has(p)||!k.n&&k.t>alt).map(x=>x[1]);
  const r=await db.prepare("UPDATE D SET v=v+1,j=? WHERE k='liste' AND v=?").bind(JSON.stringify({K,E,S:[...D.S]}),z.v).run();if(r.meta.changes)return true}return false}
const tot=(S,e)=>S.has(e.r)||S.has(e.o);
async function neu(req,env,ip){if(zuviel('n',ip,JE_IP))return[429,{f:'zu viel'}];if(+(req.headers.get('content-length')||0)>GROSS)return[413,{f:'zu gross'}];const t=await req.text();if(t.length>GROSS)return[413,{f:'zu gross'}];
 let q;try{q=JSON.parse(t)}catch(e){return[400,{f:'kein JSON'}]}if(!q||!Array.isArray(q.K)||!Array.isArray(q.E)||q.K.length>24||q.E.length>12)return[400,{f:'Form'}];const jetzt=Date.now();
 const KK=q.K.map(k=>RREG.karte(k,jetzt)).filter(k=>k&&!RREG.boese(k.n)),EE=q.E.map(e=>RREG.eintrag(e,jetzt)).filter(Boolean),gut=[];for(const k of KK)if(await RREG.karteEcht(k,pruefe))gut.push(k);
 // Grenze je Spieler: gezaehlt wird, wer unterschrieben hat
 const wer=new Set(EE.map(e=>e.o).concat(EE.length?[]:gut.map(k=>RREG.pid(k.p)))),tag=RREG.tag(jetzt);if(!wer.size)return[200,{n:0}];
 // Erst die Unterschriften, dann zaehlen: sonst koennte jemand das Kontingent eines anderen verbrauchen
 const z=JSON.parse((await lies(env.DB)).j),bek=new Map(z.K.map(k=>[RREG.pid(k.p),k]));for(const k of gut){const p=RREG.pid(k.p),a=bek.get(p);if(!a||a.p===k.p&&k.t>a.t)bek.set(p,k)}const echt=[];for(const e of EE)if(await RREG.echt(e,p=>bek.get(p),pruefe))echt.push(e);
 const voll=new Set();for(const p of new Set(echt.map(e=>e.o).concat(EE.length?[]:gut.map(k=>RREG.pid(k.p))))){const r=await env.DB.prepare('INSERT INTO Z(tag,p,n) VALUES(?,?,1) ON CONFLICT(tag,p) DO UPDATE SET n=n+1 RETURNING n').bind(tag,p).first();if(r.n>JE_TAG)voll.add(p);if(r.n===1)await env.DB.prepare('DELETE FROM Z WHERE tag<?').bind(tag-1).run()}
 let n=0;const ok=await aendere(env.DB,async D=>{n=0;for(const k of gut){const p=RREG.pid(k.p),a=D.K.get(p);if(D.S.has(p)||voll.has(p)&&k.n||a&&(a.p!==k.p||k.t<=a.t)||!a&&!k.n)continue;D.K.set(p,k);n++}
  for(const e of echt){if(tot(D.S,e)||voll.has(e.o)||!RREG.neuer(D.E.get(e.r),e)||!await RREG.echt(e,p=>D.K.get(p),pruefe))continue;D.E.set(e.r,e);n++}return n>0});
 return ok?[200,{n}]:[503,{f:'besetzt'}]}
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',text(s)))].join();
async function chef(req,env,ip){if(!env.CHEF||env.CHEF.length<16)return[503,{f:'CHEF fehlt oder ist zu kurz'}];if(zuviel('s',ip,100))return[429,{f:'zu viel'}];let q;try{q=JSON.parse((await req.text()).slice(0,2000))}catch(e){return[400,{f:'kein JSON'}]}
 if(!q||await hash(String(q.w))!==await hash(env.CHEF)){if(zuviel('c',ip,8))return[429,{f:'zu oft falsch, 10 Minuten warten'}];return[403,{f:'Chef-Wort stimmt nicht'}]}const k=String(q.k||'');if(!/^[a-z0-9]{12}$|^[\w-]{16}$/.test(k))return[400,{f:'Kennung stimmt nicht'}];
 await aendere(env.DB,D=>{if(q.zur)return D.S.delete(k);D.S.add(k);D.K.delete(k);for(const[r,e]of D.E)if(tot(D.S,e))D.E.delete(r);return true});return[200,{ok:1}]}
const SEITE=`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Rangliste</title><style>body{font:16px/1.5 system-ui;background:#071420;color:#eaf4f8;max-width:820px;margin:20px auto;padding:0 14px}input,button{font:inherit;padding:9px 12px;border-radius:7px;border:1px solid #3a6a80;background:#12303f;color:#fff;margin:3px}input{width:min(300px,90%)}li{margin:8px 0;padding:8px;background:#0c2030;border-radius:8px;list-style:none}ul{padding:0}#m{color:#ffd45e;min-height:24px}</style><h1>Rangliste aufraeumen</h1><p><input id="w" type="password" placeholder="Chef-Wort" autocomplete="off"> <input id="k" placeholder="Kennung" autocomplete="off"> <button id="b">ENTFERNEN</button> <button id="z">WIEDER ERLAUBEN</button><p id="m"><ul id="l"></ul><script>
const $=i=>document.getElementById(i),tu=async(k,zur)=>{$('m').textContent='...';try{const r=await fetch('/chef',{method:'POST',body:JSON.stringify({w:$('w').value,k,zur})}),d=await r.json();$('m').textContent=d.ok?'Erledigt: '+k:d.f}catch(e){$('m').textContent='Nicht erreichbar'}lade()};
async function lade(){const d=await(await fetch('/liste')).json(),n={};for(const k of d.K)n[k.p.slice(0,16)]=k.n;$('l').replaceChildren(...d.E.sort((a,b)=>b.l-a.l).map(e=>{const li=document.createElement('li'),kn=(t,k)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>confirm(t+'?')&&tu(k);return b};li.append(['','SOLO','DUO','TRIO','ZU VIERT'][e.g]+' Welle '+e.l+', Kennung '+e.r+' ',kn('Runde entfernen',e.r));for(const[p]of e.m)if(p&&n[p])li.append(kn('Spieler '+n[p]+' sperren',p));return li}))}
$('b').onclick=()=>tu($('k').value.trim());$('z').onclick=()=>tu($('k').value.trim(),1);lade()</script></html>`;
export default{async fetch(req,env){const u=new URL(req.url),o=req.headers.get('origin')||'',lokal=env.LOKAL==='1'&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o),darf=HERKUNFT.includes(o)||lokal,ip=req.headers.get('cf-connecting-ip')||'-';
 const H={'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',vary:'Origin',...(darf?{'access-control-allow-origin':o}:{})},gib=(s,b)=>new Response(typeof b==='string'?b:JSON.stringify(b),{status:s,headers:H});
 try{if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...H,'access-control-allow-methods':'GET, POST','access-control-max-age':'86400'}});
  if(u.pathname==='/chef'&&req.method==='GET')return new Response(SEITE,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'",'referrer-policy':'no-referrer'}});
  await tabellen(env.DB);
  if(u.pathname==='/liste'&&req.method==='GET'){if(zuviel('l',ip,300))return gib(429,{f:'zu viel'});return gib(200,(await lies(env.DB)).j)}
  if(u.pathname==='/neu'&&req.method==='POST')return darf?gib(...await neu(req,env,ip)):gib(403,{f:'Herkunft'});
  if(u.pathname==='/chef'&&req.method==='POST')return o===u.origin?gib(...await chef(req,env,ip)):gib(403,{f:'Herkunft'});
  return gib(404,{f:'gibt es nicht'})}catch(e){return gib(503,{f:'gerade nicht'})}}};
