// Fallen Thrones - SURVIVAL GEGENEINANDER: Einstieg. Wahl GEMEINSAM, 1 GEGEN 1 oder 2 GEGEN 2 auf dem Startbild, im SURVIVAL-Startmenue (survival_menue.js) und in der Wartelobby. Regeln: survival_duell.js
// Wert: 0 GEMEINSAM (Standard, das normale SURVIVAL), 1 = 1 GEGEN 1, 2 = 2 GEGEN 2, 3 und 4 = ARENA-KAMPF 2 GEGEN 2 und 3 GEGEN 3 (survival_duell_arena.js). Gemerkt in davud_srvduell. In einer Lobby gilt sel.gg, online waehlt der Host und schickt es mit (gg, gb in {t:'lobby'}).
// Wartelobby: links die eigene Seite 0, rechts Seite 1, dazwischen VS. sel.tm = Wunschseite je Spieler, ist sie voll, geht es auf die andere. Freie Plaetze spielt der Computer (sel.gb = seine Helden).
// wartelobby.js fragt an(), besetzung(), reihenfolge(), schild(), unten(), stand(); alles andere dort bleibt.
// =====================================================================================
const SDLOB=(()=>{
 const KEY='davud_srvduell',N=['GEMEINSAM','1 GEGEN 1','2 GEGEN 2','ARENA 2 GEGEN 2','ARENA 3 GEGEN 3'],JE=[2,1,2,2,3],FA=['#7dff9a','#ff9a8a','#ff9a8a','#ffd040','#ffd040'],SF=['#4fa8ff','#ff6a5a'];
 let M=null;const merk=()=>M??(M=clamp((+store.get(KEY)||0)|0,0,4));
 const inLobby=()=>!!sel&&scene==='select';
 const wert=()=>inLobby()?NET.role==='guest'?sel.gg|0:sel.gg??merk():merk();
 const je=()=>JE[wert()],ar=(v=wert())=>v>2;   // je: Plaetze je Seite, ar: mit Arena-Kaempfen
 function setz(v){v=clamp(v|0,0,4);if(NET.role==='guest')return;M=v;store.set(KEY,String(v));if(inLobby()){sel.gg=v;broadcastLobby()}}
 const weiter=()=>setz((wert()+1)%5),an=()=>!!sel&&!!sel.srv&&wert()>0;
 // ---------------------------------------------------------- BESETZUNG: Menschen auf ihre Wunschseite, dann fuellt der Computer beide Seiten auf. sd = Seite je Platz, -1 leer
 const menschen=()=>PLAETZE.filter(s=>sel.present[s]);
 function besetzung(){const k=je(),hum=PLAETZE.map(s=>!!sel.present[s]),c=PLAETZE.map(s=>hum[s]?sel.c[s]:HWAHL.liste()[s%NCH()]),sd=PLAETZE.map(()=>-1),bt=PLAETZE.map(()=>0),z=[0,0];
  for(const s of menschen().slice(0,k*2)){let t=sel.tm[s]?1:0;if(z[t]>=k)t=1-t;sd[s]=t;z[t]++}
  const F=PLAETZE.filter(s=>!hum[s]).slice(0,k*2-z[0]-z[1]),B=helden(menschen().map(s=>sel.c[s]),F.length);
  F.forEach((s,i)=>{const t=z[0]<k?0:1;sd[s]=t;z[t]++;bt[s]=1;c[s]=B[i]});return{c,tm:c.map(()=>0),hum,bt,sd}}
 // Helden des Computers: gewuerfelt, bis zur naechsten Lobby gemerkt, keiner doppelt
 const vorrat=()=>typeof NEU5!=='undefined'?HWAHL.alle():HWAHL.grund();
 function helden(weg,n){const B=sel.gb=sel.gb||[];if(NET.role==='guest')return[0,1,2,3,4].map(i=>B[i]??HWAHL.liste()[i]);const da=new Set(weg);for(let i=0;i<n;i++){if(B[i]==null||da.has(B[i])){const L=vorrat().filter(q=>!da.has(q)&&!B.some((b,j)=>j>i&&j<n&&b===q));B[i]=L[Math.random()*L.length|0]??0}da.add(B[i])}return B}
 // Vier Felder von links nach rechts, bei 3 GEGEN 3 sechs: 1 gegen 1 steht in der Mitte
 function reihenfolge(b){const L=[0,1].map(t=>PLAETZE.filter(s=>b.sd[s]===t));return wert()===1?[null,L[0][0],L[1][0],null]:[0,1].flatMap(t=>Array.from({length:je()},(_,i)=>L[t][i]))}
 // ---------------------------------------------------------- EINGABE. SBOT.lobby ist die Stelle, an der die Wartelobby im SURVIVAL nach Tipps auf Plaetze fragt
 const darf=()=>NET.role!=='guest';
 {const l0=SBOT.lobby;SBOT.lobby=function(R,b,platz){if(!sel.srv)return l0(R,b,platz);
   if(darf()&&(clickR(...WARTE.MOD())||anyP(['KeyQ']))){mouse.click=false;sfx('select');weiter();return true}
   if(!an())return l0(R,b,platz);const me=mySlot();
   for(let i=0;i<R.length;i++){const s=R[i];if(s==null)continue;const r=platz(i);if(!clickR(r[0],r[1]-96,r[2],r[3]+96))continue;mouse.click=false;
    if(s===me){seite(me);return true}
    if(b.bt[s]&&darf()){const j=PLAETZE.filter(q=>b.bt[q]).indexOf(s),B=sel.gb,A=vorrat(),W=menschen().map(q=>sel.c[q]);let c=B[j],g=40;do c=HWAHL.weiter(c,1,A);while(--g&&(W.includes(c)||B.some((q,k)=>k!==j&&q===c)));B[j]=c;sfx('tick');broadcastLobby();return true}}
   if(anyP(['KeyT'])){seite(me);return true}return false}}
 // Seite wechseln: gewechselt wird, was man sieht (die wirkliche Seite). Ist drueben kein Computer, tauscht im 1 gegen 1 der Host mit
 function seite(me){const t=besetzung().sd[me],alt=sel.tm[me];sel.tm[me]=t===1?0:1;if(darf())for(const s of menschen())if(s!==me&&wert()===1)sel.tm[s]=1-sel.tm[me];if(besetzung().sd[me]===t){sel.tm[me]=alt;sfx('block');return say('Diese Seite ist voll')}sfx('tick');syncPick(me)}
 {const c0=canStart;canStart=function(){return c0()&&!(an()&&menschen().length>je()*2)}}
 {const z0=zuVoll;zuVoll=function(){return sel&&sel.srv&&wert()>0?-1:z0()}}
 {const a0=arCfg;arCfg=function(){const c=a0();if(sel.srv&&an()&&c.srv){c.srv.du=WARTE.besetzung().sd.slice();if(ar())c.srv.ar=1}return c}}
 // Online: Wahl und Computer-Helden stehen in der Lobby-Nachricht
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='lobby'&&sel&&sel.srv){o.gg=wert();if(o.gg)o.gb=sel.gb||[]}return a0(o)}}
 {const o0=onGuestData;onGuestData=function(d){o0(d);if(d&&d.t==='lobby'&&sel){sel.gg=clamp(d.gg|0,0,4);sel.gb=Array.isArray(d.gb)?d.gb.filter(c=>CHARS[c]).slice(0,5):[]}}}
 // ---------------------------------------------------------- BILD
 {const h0=WARTE.helden;WARTE.helden=function(reihe){if(!an())return h0(reihe);const b=besetzung();return h0((L,...x)=>reihe(L.map(q=>Object.assign({},q,{c:SF[b.sd[+q.id.slice(1)]]||q.c})),...x))}}
 function schild(s,i,b,r){if(s==null)return;const[x,y,w,h]=r,cx=x+w/2,m=b.hum[s],ich=s===mySlot(),lo=sel.lock[s],c=SF[b.sd[s]]||'#8aa4b0';ctx.save();
  ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4,6);ctx.fill();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,ich?'rgba(20,52,74,.95)':'rgba(6,16,26,.92)');g.addColorStop(1,shade(c,ich?-.35:-.55));ctx.fillStyle=g;ST.rund(x,y,w,h,5);ctx.fill();ST.rahmen(x,y,w,h,5,ich?'#ffe48a':c);if(s===0&&NET.role!=='none')ST.marke('HOST',cx,y-11,{al:'center',g:6,c:GOLDF});
  ANZ.zeile(CHARS[b.c[s]].short,cx,y+4,w-6,'#ffffff');NAME.zeile(m?NAME.von(s):'COMPUTER',cx,y+14,w-6,m?ich?'#fff2c0':'#9fe8ff':'#8fa8b4');
  ANZ.zeile(m&&!lo?'WAEHLT NOCH':ich?wert()===1&&!darf()?'BEREIT':'SEITE WECHSELN':m?'BEREIT':darf()?'HELD WECHSELN':'',cx,y+24,w-6,m&&!lo?'#ffd060':ich?'#ffe48a':m?'#7dff9a':'#9fd0e4');ctx.restore();
  if(i===(je()>2?3:2)){ctx.save();ST.gross('VS',W/2,y+8,14,GOLDF);ctx.restore()}}
 // Feld MODUS links unten (auch im normalen SURVIVAL, tippen wechselt)
 function feld(){const[x,y,w,h]=WARTE.MOD(),v=wert(),d=darf();ST.form(x,y,w,h,{art:d?'norm':'aus',r:5});ST.rund(x+1,y+1,w-2,h-3,5);ctx.strokeStyle=v?'#ff8a6a':'#7dff9a';ctx.lineWidth=1.2;ctx.stroke();txt('SURVIVAL',x+w/2,y+6,6,'#a3c0cc','center',null);
  if(v){ANZ.zeile(ar()?'ARENA-KAMPF':'GEGENEINANDER',x+w/2,y+20,w-8,ar()?'#ffd040':'#ffb0a0');ST.gross(N[ar()?2:v].replace(/2/g,je()).replace(/1/g,je()),x+w/2,y+34,10,'#ffe9a0')}else{SHUD.schaedel(x+w/2,y+20,1);ANZ.zeile('GEMEINSAM',x+w/2,y+29,w-8,'#a8ffc0');ANZ.zeile('BIS ZU 4 SPIELER',x+w/2,y+41,w-14,'#ffffff')}
  ANZ.zeile(d?'TIPPEN ZUM WECHSELN':'WAEHLT DER HOST',x+w/2,y+54,w-10,d?'#9fd0e4':'#8aa4b0')}
 // Karte rechts daneben: beim Duell statt Rekord die Regeln
 function regeln(){const w=130+E2(),x=128-E2()+(256+2*E2())*.46+12,y=193;ctx.fillStyle='#06121c';ctx.fillRect(x,y,w-6,48);const t=(s,i,c)=>ANZ.zeile(s,x+w/2-3,y+3+i*12,w-10,c);const Z=ar()?['JE 4 WELLEN SURVIVAL',typeof BSTURM!=='undefined'&&BSTURM.gilt()?'DANN BURGSTURM':'DANN ARENA-KAMPF','2 SIEGE GEWINNEN']:['GLEICHE WELLEN','SEELEN SAMMELN','MONSTER SCHICKEN'];t(Z[0],0,'#9fe8ff');t(Z[1],1,ar()?'#ffd040':'#d8b8ff');t(Z[2],2,ar()?'#ffd040':'#d8b8ff');t(DIFF[sel.diff].n,3,DIFF[sel.diff].c)}
 const E2=()=>Math.min(OX,48);
 function stand(){const n=menschen(),v=wert(),off=n.filter(s=>!sel.lock[s]);if(NET.raus)return[RAUS_T,0];if(n.length>je()*2)return['HOECHSTENS '+je()*2+' SPIELER: WECHSLE DEN MODUS',0];if(off.length)return['WARTE AUF '+NAME.reihe(off),0];if(!darf())return['ALLE BEREIT: DER HOST STARTET',1];return[(n.length>1?N[v]+(n.length<je()*2?', COMPUTER FUELLT AUF':''):'DU GEGEN DEN COMPUTER')+': TIPPE START',1]}
 // ---------------------------------------------------------- STARTBILD: Zeile bei den Einstellungen, Text auf der Kachel
 {const e0=menuEinst;menuEinst=function(){const L=e0();if(menuModus()!=='srv')return L;const v=merk(),R=['gg','SPIELART',N[v],FA[v]];return v?[R,...L.filter(q=>q[0]!=='mit').map(q=>q[0]==='stufe'?['stufe','STUFE',q[2],q[3]]:q)]:[R,...L]}}
 {const s0=menuStell;menuStell=function(k){if(k==='gg'){sfx('tick');weiter();return}return s0(k)}}
 {const k0=menuKacheln;menuKacheln=function(l,A,S){const L=k0(l,A,S),q=L.find(q=>q.k==='srv');if(q&&!q.aus&&merk())q.d=(ar(merk())?'':'GEGENEINANDER ')+N[merk()];return L}}
 // Tipp in den Film startet sonst sofort das gemeinsame SURVIVAL (survival_einstieg.js). Ist GEGENEINANDER gewaehlt, startet er das Duell
 if(typeof EIN!=='undefined'){const t0=EIN.tipp;EIN.tipp=function(){if(!merk()||EIN.erst())return t0();sfx('select');ZULETZT.los();return true}}
 return{an,je,ar,wert,merk,setz,weiter,besetzung,reihenfolge,schild,feld,regeln,stand,N,FA}})();
