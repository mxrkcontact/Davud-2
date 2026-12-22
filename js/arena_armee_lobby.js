// Fallen Thrones - Spielart WILDE ARMEE: Wartelobby. Groesse der Teams (1, 2 oder 3 Helden), nur 3D, dazu der Satz auf dem Startbild. Regeln: arena_armee.js
// sel.ag = gewuenschte Groesse. Sind mehr Freunde da, als hineinpassen, waechst sie von selbst. Fehlende Spieler ersetzt der Computer. Online: Feld ag in der Lobby-Nachricht, Feld n in cfg
// =====================================================================================
const ARMEEL=(()=>{
 const KEY='davud_armee_n',k=()=>sel&&AMODES[sel.am]&&AMODES[sel.am].k==='armee',an=()=>!!sel&&sel.gm==='arena'&&!sel.srv&&k();
 const merk=()=>{const n=parseInt(store.get(KEY),10);return n>=1&&n<=3?n:3},wunsch=()=>sel&&sel.ag||merk();
 // Wirkliche Groesse: Platz fuer alle Menschen in ihrem Team
 function gr(){const z=[0,0];for(const s of PLAETZE)if(sel.present[s])z[sel.tm[s]?1:0]++;return clamp(Math.max(wunsch(),z[0],z[1]),1,3)}
 // Diese Plaetze sind besetzt (dieselbe Reihenfolge wie kuerze in arena_armee.js): Menschen, dann die ersten Bots je Team
 function dabei(b){const n=gr(),z=[0,0],D=[];for(let s=0;s<6;s++)if(b.hum[s]){D.push(s);z[b.tm[s]]++}for(let s=0;s<6;s++)if(!b.hum[s]&&z[b.tm[s]]<n){D.push(s);z[b.tm[s]]++}return new Set(D)}
 // Sechs Felder von links nach rechts, die besetzten stehen am VS
 function reihe(b,R){const D=dabei(b),t=s=>b.hum[s]?sel.tm[s]:b.tm[s],L=[0,1].map(q=>R.filter(s=>D.has(s)&&t(s)===q)),A=[null,null,null,null,null,null];L[0].slice(-3).forEach((s,i,l)=>A[3-l.length+i]=s);L[1].slice(0,3).forEach((s,i)=>A[3+i]=s);return A}
 {const h0=WARTE.helden;WARTE.helden=r=>h0((L,...a)=>r(L.filter(q=>q.ci!=null),...a))}
 {const c0=arCfg;arCfg=function(){const c=c0();if(!an())return c;c.n=gr();c.v3=true;if(c.mp==null)c.mp=sel.world;return c}}
 // Nur 3D: wer den Modus waehlt, bekommt die 3D-Ansicht. Geht 3D auf dem Geraet nicht, bleibt der erste Modus
 function nur3(){if(!an()||sel.v3||!arCan())return;if(K3D.webgl()){sel.v3=true;say('WILDE ARMEE gibt es nur in 3D')}else{sel.am=0;say('WILDE ARMEE geht nur in 3D')}broadcastLobby()}
 // ---------------------------------------------------------- KNOEPFE 1:1, 2:2, 3:3 unten im Feld MODUS
 const F=i=>{const[x,y,w,h]=WARTE.MOD();return[x+3+i*(w-4)/3,y+h-21,(w-4)/3-2,19]},offen=()=>an()&&WARTE.an()&&!(typeof SPIELART!=='undefined'&&SPIELART.an());
 function setz(n){if(n===wunsch()&&sel.ag)return;sel.ag=n;store.set(KEY,String(n));sfx('tick');if(gr()>n)say('Es sind mehr Spieler da: '+gr()+' gegen '+gr());broadcastLobby()}
 {const s0=stepSelect;stepSelect=function(){if(offen()){nur3();if(arCan()){for(let i=0;i<3;i++)if(clickR(...F(i))){mouse.click=false;setz(i+1);break}if(anyP(['KeyZ','KeyY']))setz(wunsch()%3+1)}}return s0()}}
 {const d0=drawSelect;drawSelect=function(){d0();if(!offen())return;const n=gr(),can=arCan();for(let i=0;i<3;i++){const[x,y,w,h]=F(i),j=i+1===n;ST.form(x,y,w,h-1,{art:j?'gold':can?'norm':'aus',r:4});txt((i+1)+' : '+(i+1),x+w/2,y+6,6,j?'#2a1400':can?'#d8ecf4':'#8aa4b0','center',null)}}}
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='lobby'&&sel)o.ag=wunsch();return a0(o)};const g0=onGuestData;onGuestData=function(d){const r=g0(d);if(d&&d.t==='lobby'&&sel)sel.ag=clamp(d.ag|0||3,1,3);return r}}
 {const k0=ZULETZT.klein;ZULETZT.klein=()=>{const A=ZULETZT.da();return A.m==='bots'&&AMODES[A.a].k==='armee'?merk()+' GEGEN '+merk():k0()}}
 return{an,gr,wunsch,setz,dabei,reihe,F}})();
