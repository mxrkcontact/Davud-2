// Fallen Thrones - BALANCE-VORSCHLAG (Werkstatt, Standard AUS): Leben, Schaden, Heilung und Ladezeit je Held, getrennt fuer SURVIVAL und 3 GEGEN 3. Rechnet nur der Host
// =====================================================================================
// Einschalten: Adresse ?bal=1 (oder ?empf=1 = alles, was der Chat BALANCE empfiehlt), merken: BALANCE.an(true). Ohne Schalter tut diese Datei nichts, das Spiel ist genau wie vorher.
// Alles sind FAKTOREN auf die heutigen Werte (1 = wie heute), damit nichts ueberschrieben wird: AH.W, SEVO.WU und SEVO.WS bleiben stehen.
// hp Leben | a Angriff | s Spezial | u Ultimate | br Schaden im Blutrausch (kommt auf a, s, u dazu) | heil Heilung durch Treffer | lade Ladezeit (nur ohne SURVIVAL, dort gibt es keine Ladungen)
// viele, rest: ein einzelner Rundumschlag trifft so viele Gegner voll, jeder weitere bekommt nur den Anteil rest
// a, s, u gelten im SURVIVAL nur gegen Monster. Gegen Helden zaehlt immer die Spalte ARENA. WELLEN und DUELL kommen hier nie vorbei (nur Wv.arena), SHOWDOWN auch nicht (dort ist nichts gemessen)
// =====================================================================================
const BALANCE=(()=>{
 const SURVIVAL={
  2:{hp:.92,heil:.4,viele:3,rest:.4,u:.8,br:.8},   // Vorgath
  3:{hp:1.15},                // Kael
  4:{a:1.12,s:1.12,u:1.12},   // Ulric
  7:{hp:1.12,a:1.3,s:1.3,u:1.25},   // Seraphine
  8:{a:1.1,s:1.1},            // Voltar
  14:{hp:1.1},                // Nell
  15:{a:1.2,s:1.2,u:1.1},     // Tova
 },ARENA={
  1:{hp:.93,a:.88},           // Brakk
  2:{hp:.93,a:.9},            // Vorgath
  3:{hp:1.12},                // Kael
  4:{hp:1.12,a:1.12},         // Ulric
  5:{a:.93},                  // Malachar
  8:{hp:1.04,a:1.12},         // Voltar
  9:{a:.95},                  // Sylva
  10:{hp:1.1,a:1.12},         // Zephira
  13:{hp:1.12,a:1.12},        // Rimor
  14:{hp:1.12},               // Nell
  15:{hp:.96,a:.97},          // Tova
  16:{hp:.94,a:.93},          // Eskaron
 };
 let AN=false;try{const q=new URLSearchParams(location.search);AN=q.get('bal')==='1'||q.get('empf')==='1'||q.get('bal')===null&&q.get('empf')===null&&localStorage.getItem('davud_bal')==='1'}catch(e){}
 const an=()=>AN&&typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&Wv.am!=='ffa',T=()=>Wv.srv?SURVIVAL:ARENA,held=p=>p&&p.isHero&&!p.feind&&typeof p.ci==='number';
 const art=o=>o&&(o.ur==='u'||o.critx===1e-9)||PJ&&PJ.t==='a_riese'?'u':o&&o.ur==='s1'?'s':'a';
 // Heilung durch Treffer, auch wenn sie erst nach dem Treffer kommt (EK.heil aus den Entwicklungen). tief: nicht doppelt rechnen
 let tief=0;
 function heilt(p,f){const w=an()&&held(p)?T()[p.ci]:null;if(!w||w.heil===undefined||w.heil===1||tief)return f();const h=p.hp;tief++;let r;try{r=f()}finally{tief--}if(p.hp>h&&!p.down)p.hp=h+(p.hp-h)*w.heil;return r}
 {const h0=hitArena;hitArena=function(p,m,b,o){if(!an()||!held(p)||!m||o&&o.ware)return h0(p,m,b,o);const t=(m.mon&&!m.fh?SURVIVAL:ARENA)[p.ci];
   if(!t||m.mon&&!Wv.srv)return heilt(p,()=>h0(p,m,b,o));let f=t[art(o)]??1;if(p.br>0&&t.br)f*=t.br;
   if(t.viele&&!(o&&o.evo)&&p.act==='light'&&!PJ){if(p.baF!==Wv.frame){p.baF=Wv.frame;p.baN=0}if(++p.baN>t.viele)f*=t.rest}
   return heilt(p,()=>h0(p,m,b*f,o))}}
 if(typeof EK!=='undefined'){const h0=EK.heil;if(h0)EK.heil=function(p,...r){return heilt(p,()=>h0(p,...r))}}
 {const l0=AH.lade;AH.lade=function(p){const v=l0(p);if(!an()||Wv.srv||!p)return v;const w=ARENA[p.ci];return w&&w.lade?Math.round(v*w.lade):v}}
 // Leben: einmal beim Aufstellen. Alles Spaetere (Waren, Entwicklungen) rechnet weiter mit Faktoren darauf
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(an()&&NET.role!=='guest')for(const p of Wv.P){const w=held(p)?T()[p.ci]:null;if(w&&w.hp&&p.st&&!p.balh){p.balh=w.hp;p.st.hp*=w.hp;recalcHP(p);p.hp=p.maxhp}}return r}}
 return{SURVIVAL,ARENA,anzeige(ci,m){const w=AN&&m!=='ffa'&&(m==='srv'?SURVIVAL:ARENA)[ci]||{};return{hp:w.hp||1,a:w.a||1}},get da(){return AN},an(v){AN=!!v;try{localStorage.setItem('davud_bal',v?'1':'0')}catch(e){}return AN},setze(v){AN=!!v}}})();
