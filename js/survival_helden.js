// Fallen Thrones - SURVIVAL: HELDEN-WELLEN. Zu den Monstern der Welle kommen ein bis vier feindliche Helden durch die Tore und kaempfen wie die Bots des 3 gegen 3. Spielregel rechnet nur der Host
// =====================================================================================
// Technik: Mischung aus A und B. Jeder Gegnerheld besteht aus zwei verknuepften Teilen:
//  m = Eintrag in Wv.al wie jedes Monster (mon, art 'held'+Nummer, mini, el). Alles, was Monster kennt, trifft und zaehlt ihn ohne Aenderung: Helden, Mitspieler, Tuerme, Truppen, Thronlinge, Waren, Entwicklungen, Zielhilfe, Wellen-Zaehler, GEGENEINANDER.
//  p = echter Held (mkWP, feind, team 1, bot) mit Angriffen, Spezial, Dash, Ultimate, Passiv, Haltung und Effekten aus dem 3 gegen 3. m.fh = p, p.fm = m. Leben und Ort gelten bei m, p rechnet damit.
// Warum nicht nur p in Wv.P (A): Geld, Haendler, Bereit, Ergebnis, Tafeln und Lagerzahl gehen ueber Wv.P, der Gegner staende in jeder Liste. Warum nicht nur m (B): dann muesste jede Attacke neu gebaut werden.
// Wv.P[Platz] und Wv.en[Platz] finden den Gegner trotzdem (Geschosse merken sich nur den Platz): die Plaetze ab NP stehen im Prototyp der beiden Listen. Schleifen, map und forEach sehen sie nicht.
// Nur beim Zeichnen und im Schnappschuss (ein/aus) stehen sie wirklich in Wv.P. Darum kommen Haltung, Sprung, Ladung, Bremse und Passiv beim Gast ohne eigene Felder an.
// Fahrplan: S.hw naechste Helden-Welle, S.hk wie viele es schon gab, S.hv ausgeloste Helden dafuer, S.hd laufende Helden-Welle, S.hh ihre Aufstellung.
// STAERKE (Wunsch des Nutzers 24.12.2026: knapp unter uns, jedes Mal): jeder Gegnerheld hat W.teil = 80 % von dem, was unsere Helden in dem Augenblick haben, in dem er durch das Tor kommt (messe, baue). Waren und Entwicklungen stecken darin, Welle und Stufe nicht.
//  Leben: Durchschnitt von p.maxhp, Schutzgeist dazu. Schaden: st.dmg mal Donnerhammer mal FORM (neue Angriffe der Entwicklung) mal ZU (Sonderwirkungen der Waren), im Massstab der Werte-Tafel (SCHADEN im SURVIVAL).
//  Dazu 80 % der Ruestung, der Volltreffer, der Heilung je Sekunde und des Lauftempos, das wir ueber der Grundform haben. Nicht dabei: Phoenixfeder, Bremsen und Betaeuben, was nur beim Besiegen wirkt, Thronling.
//  Er schlaegt im selben Takt wie wir (SDAUER.takt) statt mit den drei Ladungen des 3 gegen 3.
//  Monster haben viel mehr Leben als Helden. Darum zaehlen Treffer am Gegnerhelden anders: Schlaege der Helden mit ihrem normalen Schaden, ohne den Zuschlag WU/WS gegen Monster (survival_evo.js).
//  Bauten, Truppen, Kumpane und Zusatzschaden der Waren sind auf Monster gerechnet: sie nehmen ihm denselben Anteil wie einem grossen Monster mit W.hp Leben (p.iz).
// Ausprobieren: ?swelle=10 beginnt direkt vor dieser Welle, ?shelden=2 macht die naechste Welle zur Helden-Welle. Ohne Rekord und Pokale.
// =====================================================================================
const SHELD=(()=>{
 const YS=1.25,WER=[0,1,2,3,4,8,9,10],NP=6,Z=Math.random;
 // Stellwerte, gerechnet, nicht getestet
 const W={erst:[9],von:6,bis:9,                // erste Helden-Welle (8 waere der Mini-Boss, frei() schoebe sie auf 9), danach Abstand in Wellen
  teil:.8,                                     // so viel von unserem Leben und Schaden hat jeder Gegnerheld
  mo:[.8,.7,.6,.5],                            // Anteil der Monster dieser Welle bei 1, 2, 3, 4 Helden
  zugl:[8,12],zuglDu:[6,8],                    // so viele Gegner (Helden mitgezaehlt) stehen hoechstens zugleich da, solange einer der Helden lebt: Handy, Computer (sonst 14, 20). zuglDu je Seite im GEGENEINANDER (sonst 9, 12). Der Rest wartet und kommt nach, die Welle bleibt gleich gross
  hp:500,                                      // fuer Bauten, Truppen und Waren ist er so zaeh wie ein Monster mit so viel Leben (Hai 400, Mini-Boss 460 mal 1,5)
  cap:.6,                                      // eine Ultimate nimmt einem Helden hoechstens so viel vom vollen Leben
  bau:1.4,uc0:25,uc:26*60,geld:26,tot:96};     // bau Schaden an Bauten, uc0 Ladung am Anfang, uc Schritte fuer eine volle Ladung ohne Treffer, tot Bilder bis der Besiegte verschwindet
 // FORM: Schaden an einem stehenden Gegnerhelden je Stufe 1, 2, 3 gegen die Grundform, ohne den Zuwachs von st.dmg. Einmal gemessen am 24.12.2026 (26 s je Form, beide Wege gemittelt), hoechstens 2
 const FORM={0:[1.19,1.31,1.52],1:[1.26,1.55,1.71],2:[1.1,1.3,1.3],3:[1.46,1.59,1.74],4:[1.29,1.58,1.68],5:[1.36,1.56,1.56],7:[1.34,1.52,1.52],8:[1.33,1.6,2],9:[1.46,1.79,2],10:[1.28,1.85,2],13:[1.4,1.61,2],14:[1.45,1.68,1.93],15:[1.3,1.55,1.9],16:[1.31,1.4,1.59]};
 // ZU: Sonderwirkung der Waren je Stufe (hoechstens 2) als Schaden. Ersten vier gemessen, kelch geschaetzt (+60 % unter 40 % Leben, etwa ein Viertel der Zeit). Trommel gilt fuers ganze Team. GEIST: Schutzgeist als Leben, geschaetzt
 const ZU={hammer:.024,zeit:.035,komet:.017,flamme:.011,kelch:.15},TROMMEL=.15,GEIST=.1,hat=(p,k)=>Math.min(2,HAENDLER.hat(p,k)|0);
 const form=p=>{const s=typeof EVOS!=='undefined'?EVOS.stufe(p.evo):0;return s>0?(FORM[p.ci]||[1.35,1.54,1.81])[s-1]:1};
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!!Wv.srv,gast=()=>NET.role==='guest';
 const HA=/^held\d+$/,nr=art=>+art.slice(4),ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS),halb=o=>o.y<K3D.M.h/2?0:1;
 for(const c of WER)Object.defineProperty(MON.W,'held'+c,{value:{n:CHARS[c].short||CHARS[c].n,fig:'held'+c,hp:W.hp,dm:30,sp:1,r:9,art:'held',reich:20,cd:60,geld:W.geld,tot:W.tot,schwer:false,held:1}});   // nicht aufzaehlbar: Lexikon und die Nummern im Netz sehen sie nicht
 if(!MT.bau)MT.bau={n:'Bau',r:12,h:50,k:'bau',boss:true};
 const zaehle=(L,f)=>{let n=0;for(const p of L)if(p&&f(p))n++;return n};

 // ---------------------------------------------------------- FAHRPLAN
 const frei=n=>{while(n%SWEL.BOSSALLE===0||n%SWEL.BOSSALLE===3)n++;return n};   // nie auf Boss oder Mini-Boss, dann eine Welle weiter
 function lose(S,weg=[]){const L=WER.slice();for(let i=L.length-1;i>0;i--){const k=Z()*(i+1)|0;[L[i],L[k]]=[L[k],L[i]]}return L.sort((a,b)=>weg.includes(a)-weg.includes(b)).slice(0,4)}
 function stand(){const S=Wv.srv;if(S.hw==null){S.hw=frei(W.erst[Z()*W.erst.length|0]);S.hk=0;S.hv=lose(S)}return S}
 const menschen=()=>{const V=Wv,P=(V.du?SDUELL.alleP():V.P).filter(p=>p&&!p.gone&&!p.bot);return V.du?Math.max(...[0,1].map(s=>zaehle(P,p=>p.side===s))):P.length};   // GEGENEINANDER: beide Seiten bekommen dieselbe Welle, es zaehlt die Seite mit mehr Menschen
 const zahl=()=>{const S=stand();return S.hz||Math.min((S.hk|0)+1,Math.max(2,menschen()),4)};
 const naechste=(S,n)=>{S.hw=frei(n+W.von+(Z()*(W.bis-W.von+1)|0));S.hv=lose(S,S.hv||[])};
 const p0=SWEL.plan;SWEL.plan=function(n){const S=stand();if(S.hh&&S.hh.n===n)return S.hh.L.map(e=>e.slice());
  if(n>S.hw)naechste(S,n-1);if(n!==S.hw)return p0(n);
  const k=zahl(),TZ=SURV.torZahl(),H=S.hv.slice(0,k),M=p0(n),L=M.slice(0,Math.max(3,Math.round(M.length*W.mo[k-1]))),weit=L.length/4;
  // Der erste kommt nach den ersten drei Monstern, die anderen verteilt danach. Nie mitten in einen Schwarm
  H.forEach((c,i)=>{let j=Math.min(L.length,Math.round(3+i*(weit+1)));while(L[j]&&L[j][3])j++;L.splice(j,0,['held'+c,(n+i)%TZ,0,0])});S.hh={n,L};S.hd=n;S.hk=(S.hk|0)+1;S.hz=0;naechste(S,n);
  SURV.ev({a:'helden',n,L:H});return L.map(e=>e.slice())};

 // Helden kosten viel Rechenzeit. Wv.al ist im GEGENEINANDER schon auf die eigene Seite verkleinert, darum gilt die Grenze dort je Seite von selbst
 const steht=()=>{for(const m of Wv.al)if(m.fh&&SURV.lebt(m))return true;return false};
 {const d0=SURV.deckel;SURV.deckel=()=>{const n=d0?d0():99;return an()&&steht()?Math.min(n,(Wv.du?W.zuglDu:W.zugl)[(K3D.handy&&K3D.handy())||TOUCH.on?0:1]):n}}

 // ---------------------------------------------------------- PLAETZE AB NP: im Prototyp von Wv.P und Wv.en
 let HV=null,PP=null,EP=null;
 function haken(V){if(HV===V)return;HV=V;PP=Object.create(Array.prototype);EP=Object.create(Array.prototype);V.fl=[];
  for(const[k,Q]of[['P',PP],['en',EP]]){let v=V[k];const setz=x=>{v=x;if(Array.isArray(x)&&Object.getPrototypeOf(x)!==Q)Object.setPrototypeOf(x,Q)};setz(v);Object.defineProperty(V,k,{configurable:true,enumerable:true,get:()=>v,set:setz})}}
 const da=()=>an()&&HV===Wv&&Wv.fl.length>0,lebt=p=>!!p&&!p.down&&p.fm&&p.fm.act!=='die';
 const verb=(m,p)=>{Object.defineProperty(m,'fh',{value:p,configurable:true,writable:true});Object.defineProperty(p,'fm',{value:m,configurable:true,writable:true})};
 // Zeichnen und Senden: die Gegner stehen wirklich in Wv.P
 let P0=null;
 function ein(V){if(P0||HV!==V||!V.fl.length)return false;const X=V.P.slice();let n=0;for(const p of V.fl)if(!p.weg){X[p.slot]=p;n++;if(gast()&&p.fm){p.x=p.fm.x;p.y=p.fm.y}}if(!n)return false;for(let i=V.P.length;i<X.length;i++)if(!X[i])X[i]=null;P0=V.P;V.P=X;return true}
 function aus(V){if(P0){V.P=P0;P0=null}}

 // ---------------------------------------------------------- ANLEGEN
 {const s0=SURV.spawn;SURV.spawn=function(art,t,el,wo){const m=s0(art,t,el,wo);if(m&&HA.test(art))try{baue(m)}catch(e){console.error('SHELD.baue',e)}return m}}
 // Was unsere Helden gerade haben, im Durchschnitt: Menschen, die stehen. Gibt es keine: Menschen am Boden, sonst die Mitspieler. GEGENEINANDER: nur die eigene Seite s
 function messe(s){const V=Wv,A=(V.du?SDUELL.alleP():V.P).filter(p=>p&&!p.gone&&!p.feind&&(!V.du||p.side===s)),L=[p=>!p.bot&&!p.down,p=>!p.bot,p=>!p.down,()=>true].map(f=>A.filter(f)).find(l=>l.length)||[],d=f=>L.reduce((a,p)=>a+f(p),0)/L.length;
  const tr=1+TROMMEL*A.reduce((a,p)=>a+hat(p,'trommel'),0),zu=p=>{let f=1;for(const k in ZU)f+=ZU[k]*hat(p,k);return f};
  return L.length?{hp:d(p=>p.maxhp*(1+GEIST*hat(p,'spiegel'))),dmg:tr*d(p=>p.st.dmg*arKraft(p)*(1+HAENDLER.plus(p,'takt'))*form(p)*zu(p)),ruest:d(p=>p.st.armor||0),krit:d(p=>Math.max(0,p.st.crit-.05)),
   tempo:d(p=>p.st.spd||1),heil:d(p=>(p.st.regen||0)/p.maxhp+.01*hat(p,'trank'))}:{hp:150,dmg:1,ruest:0,krit:0,tempo:1,heil:0}}
 function baue(m){const V=Wv,S=V.srv,ci=nr(m.art),s=V.du?halb(m):0,Q=messe(s),roh=m.maxhp;haken(V);
  let slot=NP+s*4;while(slot<NP+s*4+3&&V.fl.some(p=>p.slot===slot&&!p.weg))slot++;V.fl=V.fl.filter(p=>p.slot!==slot);
  m.hp=m.maxhp=Math.max(1,Math.round(Q.hp*W.teil));m.mini=1;m.el=1;m.r=9;
  const p=mkWP(slot,ci);Object.assign(p,{team:1,bot:true,feind:1,side:s,t:'hero',isHero:true,id:9900+slot,deaths:0,cd2:0,cd2m:1,rsp:9e8,item:null,stun:0,kvx:0,kvy:0,invis:0,evo:[-1,-1,-1,-1],evoQ:[],skin:90+(S.w===1?1:0),
   x:m.x,y:m.y,z:m.z,f:m.f,base:m.maxhp,maxhp:m.maxhp,hp:m.hp,uc:W.uc0,inv:36,cd:70,dcd:40,un:0,
   fk:Q.dmg*W.teil/REGEL.schaden,fb:m.dm/30*W.teil,iz:m.maxhp/roh});p.st.armor=Q.ruest*W.teil;p.st.crit=.05+Q.krit*W.teil;p.st.spd=1+Math.max(0,Q.tempo-1)*W.teil;p.st.regen=m.maxhp*Q.heil*W.teil;p.tkw=0;   // fk an Helden (hitArena rechnet dort REGEL.schaden dazu), fb an Bauten und Truppen: die wachsen mit der Welle
  H3.place(p);m.x=p.x;m.y=p.y;m.z=p.z;verb(m,p);PP[slot]=p;EP[slot]=[];V.fl.push(p);
  const T=SURV.tor(m.tor);p.ein={t:46,x:T.dx||0,y:T.dy||0};if(!p.ein.x&&!p.ein.y)p.ein.x=p.f;p.aim=p.la=Math.atan2(p.ein.y,p.ein.x);
  SURV.ev({k:'ring',x:r1(m.x),y:r1(m.y),r:34,c:'#ff4a5a'});SURV.ev({k:'num',x:r1(m.x),y:r1(m.y-70),v:CHARS[ci].short||CHARS[ci].n,c:'#ff8a90',b:true});SURV.ev({k:'sfx',s:'bossauftritt'});SURV.ev({k:'shake',v:4})}

 // ---------------------------------------------------------- SCHRITT: wie die Helden-Schleife in stepArena, vor dem Weltschritt (GEGENEINANDER: je Seite)
 const ziele=p=>{const V=Wv,L=V.P.filter(q=>q&&!q.down&&!q.gone),gut=o=>!V.du||halb(o)===p.side;for(const o of SURV.ziele())if(!o.isHero&&gut(o))L.push(o);for(const a of V.al)if(a.pet&&!a.down&&a.act!=='die'&&a.act!=='rise'&&gut(a))L.push(a);return V.du?L.filter(gut):L};
 {const e0=arEnemies;arEnemies=function(){e0();if(da()&&!gast())for(const p of Wv.fl)EP[p.slot]=lebt(p)?ziele(p):[]}}
 function schritt(p){const V=Wv,m=p.fm;
  if(p.down){if(p.stp>0)p.stp--;else p.at++;if(p.flash>0)p.flash--;H3.fall(p);return}
  if(!(m.hp>0)||m.act==='die'){stirb(p);return}
  p.hp=m.hp;p.maxhp=m.maxhp;p.x=m.x;p.y=m.y;
  if(typeof SFAEHIG!=='undefined'){SFAEHIG.vor(m);if(m.act==='die'){stirb(p);return}}
  if(m.act==='rise'&&m.at>=30){m.act='walk';m.at=0}
  // Zustaende der Monster auf den Helden uebertragen
  if(m.kvx||m.kvy){p.kvx+=m.kvx;p.kvy+=m.kvy;m.kvx=m.kvy=0}
  if(m.frz>0){p.stun=Math.max(p.stun,Math.ceil(m.frz*.5));m.frz=0}if(m.stun>p.stun)p.stun=Math.min(50,m.stun);
  if(m.slow>0){m.slow--;p.langs=Math.max(p.langs||0,2)}if(m.fest>0){m.fest--;p.fest=Math.max(p.fest||0,1)}
  let inp=V.phase!=='fight'?{ax:0,ay:0}:p.ein?rein(p):m.angst>0?flucht(p,m):botIn(p);
  if(p.zl>0&&--p.zl%3)return;
  if(p.stun>0){p.stun--;inp={ax:0,ay:0};if(p.stun%12===0)ev({k:'spark',x:p.x,y:p.y-48,c:'#ffe080'})}
  if((p.kvx||p.kvy)&&!(p.stp>0)){p.x+=p.kvx;p.y+=p.kvy;p.kvx*=.8;p.kvy*=.8;if(Math.abs(p.kvx)+Math.abs(p.kvy)<.1)p.kvx=p.kvy=0}
  if(!p.ein)abstand(p);
  if(V.phase==='fight'&&p.uc<100)p.uc=Math.min(100,p.uc+100/W.uc);inp.build=false;const a0=p.act,i0=p.aid;
  if(p.tkw>0)p.tkw--;p.amo=p.tkw>0?0:STEUER.N;   // Takt statt Ladungen, wie bei uns
  V.M=EP[p.slot]||[];H3.hero(p,inp);if(p.aid!==i0&&p.act==='light')p.tkw=SDAUER.takt(p);if(p.act==='ult'&&a0!=='ult')p.un++;if(p.invis>0)p.invis--;
  m.x=p.x;m.y=p.y;m.z=p.z;m.f=p.f;m.aim=p.aim;m.luft=!!p.luft;m.stun=p.stun;if(p.hp!==m.hp&&m.hp>0)m.hp=Math.min(m.maxhp,Math.max(1,p.hp));
  if(m.act!=='rise')m.act=isAtk(p)?'light':'walk'}
 // Durch das Tor herein: geradeaus, bis er in der Arena steht
 function rein(p){const e=p.ein,L=Math.hypot(e.x,e.y)||1;if(--e.t<=0)p.ein=null;return{ax:e.x/L,ay:e.y/L}}
 function flucht(p,m){m.angst--;const dx=p.x-m.angX,dy=(p.y-m.angY)*YS,L=Math.hypot(dx,dy)||1;return{ax:dx/L,ay:dy/L}}
 // Zwei Gegnerhelden stehen nie ineinander
 function abstand(p){for(const q of Wv.fl){if(q===p||q.side!==p.side||!lebt(q)||p.luft||q.luft)continue;const dx=p.x-q.x,dy=(p.y-q.y)*YS,d=Math.hypot(dx,dy);if(d<20){const w=d<.5?p.slot*2:Math.atan2(dy,dx),k=(20-d)*.05;p.x+=Math.cos(w)*k;p.y+=Math.sin(w)*k/YS}}}
 function stirb(p){const m=p.fm;Object.assign(p,{hp:0,down:true,act:'ko',at:0,mv:null,rush:null,spin:0,dash:0,buf:null,stp:0,lad:0,kt:0,ko:0,koT:0,zl:0,stun:0,luft:false,lu:null,stu:null,lh:0,langs:0,fest:0,wi:0,gf:null,br:0,invis:0,drain:null,kvx:0,kvy:0,uc:0,pv:0});p.x=m.x;p.y=m.y;
  ev({k:'puff',x:r1(p.x),y:r1(p.y-12),c:'#ffffff',n:16});ev({k:'num',x:r1(p.x),y:r1(p.y-64),v:'BESIEGT!',c:'#ffd040',b:true});ev({k:'sfx',s:'ko'})}
 {const w0=H3.world;H3.world=function(){const V=Wv;if(da()&&!gast()){for(const p of V.fl.slice()){if(p.weg||!V.al.includes(p.fm))continue;try{schritt(p)}catch(e){console.error('SHELD.schritt',e)}}
    // Lange weg: seine letzten Geschosse gehen mit ihm
    for(const p of V.fl)if(p.weg&&V.frame-p.weg>420){for(const q of V.proj)if(q.o===p.slot)q.dead=true;V.fl=V.fl.filter(q=>q!==p);if(PP[p.slot]===p){delete PP[p.slot];delete EP[p.slot]}}}
   return w0.apply(this,arguments)}}
 // Im Weltschritt laeuft fuer ihn nur die Uhr (kein Monster-Schritt)
 {const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].fh){const m=V.al[0];m.at++;if(m.act==='die'&&m.at>W.tot){m.fh.weg=V.frame;ev({k:'puff',x:r1(m.x),y:r1(m.y-8),c:'#c8d0e0',n:12});V.al=[]}return}return a0()}}

 // ---------------------------------------------------------- KOPF: der Bot des 3 gegen 3, dazu Bauten, Truppen und Thronlinge als Ziel. Kein Rueckzug, sie kaempfen bis zum Ende
 const HU=new WeakMap(),huelle=b=>{let h=HU.get(b);if(!h)HU.set(b,h=Object.create(b,{isHero:{value:true}}));return h};
 {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>{if(!p.feind)return z0(p,A,tg,bd);let b=null,w=(tg?bd:1e9)-18;for(const o of EP[p.slot]||[]){if(o.isHero||!(o.hp>0)||o.down)continue;const d=ab(p,o)-(A.nz===o?20:0)+(Math.abs(H3.hz(o)-H3.hz(p))>16?60:0);if(d<w){w=d;b=o}}A.nz=b;return b?huelle(b):null}}
 {const b0=SPIEL.bot;SPIEL.bot=(p,A,tg,bd)=>{if(!p.feind)return b0(p,A,tg,bd);if(tg&&bd<470)return null;let b=tg,w=1e9;if(!b)for(const q of Wv.P)if(q&&!q.down&&!q.gone){const d=ab(p,q);if(d<w){w=d;b=q}}return b?[b.x,b.y]:null}}
 {const w0=TB.weg;TB.weg=(p,...a)=>p.feind?null:w0(p,...a)}
 {const h0=TB.hilf;TB.hilf=(p,...a)=>p.feind?null:h0(p,...a)}
 // Mitspieler vom Computer weichen auch den Attacken der Gegnerhelden aus: erst wie bei Monstern (SBOT), dann wie im 3 gegen 3
 {const e0=TB.weich;TB.weich=(p,o,A)=>{e0(p,o,A);const V=Wv;if(p.feind||!p.bot||A.aw||!da())return;const x=ein(V);p.feind=1;try{e0(p,o,A)}finally{p.feind=0;if(x)aus(V)}}}

 // ---------------------------------------------------------- TREFFER
 let FA=null,FU=0;   // laufender Angreifer (Gegnerheld), FU 1 = Treffer seiner Ultimate
 {const h0=hitArena;hitArena=function(p,m,base,o){if(!m||!da())return h0(p,m,base,o);const f=m.fh;
   if(f){if(p&&p.feind||f.down||f.inv>0||f.luft)return 0;
    if(f.ci===0&&!(f.pvS>0)&&base>=3){f.pvS=PASSIV.PW.schild.a;f.inv=14;ev({k:'num',x:f.x,y:f.y-58,v:'ABGEFANGEN',c:'#9fd0ff'});ev({k:'pvschild',s:f.slot,x:r1(f.x),y:r1(f.y)});ev({k:'sfx',s:'block'});return 0}
    const d=h0(p,m,base*(p&&p.isHero&&!(o&&o.ware)?1:f.iz)*(1-f.st.armor),o);if(d>0){f.flash=8;f.hp=m.hp;AU.laden(f,Math.min(1,d/m.maxhp)*22)}return d}
   if(!p||!p.feind)return h0(p,m,base,o);
   if(m.mon)return 0;const q=o||{};
   if(!m.isHero){if(!(m.bau||m.trp||m.pet))return h0(p,m,base,o);if(!H3.canHit(p,m,q))return 0;const d=base*(q.mul||1)*(p.st.dmg||1)*arKraft(p)*p.fb*(m.bau?W.bau:1);AU.laden(p,2);return SURV.treffer(p.fm,m,d,{})||0}
   const a=FA,u=FU;FA=p;FU=q.ur==='u'||PJ&&PJ.o===p.slot&&/^u_/.test(PJ.t)?1:0;try{return h0(p,m,base,Object.assign({},q,{mul:(q.mul||1)*p.fk}))}finally{FA=a;FU=u}}}
 // Ein Treffer am Helden kommt fuer Waren (Schutzgeist, Titanenpanzer) vom Monster m. Die Ultimate nimmt je Einsatz hoechstens W.cap vom vollen Leben
 {const u0=hurtP;hurtP=function(p,dmg,src){const f=FA;if(!f||!p||!p.isHero||p.feind)return u0(p,dmg,src);if(!FU)return u0(p,dmg,src||f.fm);
   const k=f.slot+':'+f.un,U=p.fuS&&p.fuS.k===k?p.fuS:(p.fuS={k,n:0}),h=p.hp;u0(p,Math.min(dmg,Math.max(.01,p.maxhp*W.cap-U.n)),src||f.fm);U.n+=Math.max(0,h-p.hp)}}
 // Kein Kill, keine Erfahrung, keine Ansage fuer den Gegner. Helfer-Liste ohne ihn
 {const k0=arKO;arKO=function(v,k){if(v&&v.hb)for(const s in v.hb)if(+s>=NP)delete v.hb[s];return k0(v,k&&k.feind?null:k)}}
 {const g0=gainXP;gainXP=function(p,v){if(p&&p.feind)return;return g0(p,v)}}

 // ---------------------------------------------------------- ONLINE: gh = [Platz, Nummer in al, Ruestung] (nicht fh: so heisst schon der Ort des letzten Treffers aus arena.js), hw = [naechste Helden-Welle, laufende, Helden, Zahl]
 {const s0=sendArenaSnap;sendArenaSnap=function(){const V=Wv;if(NET.role!=='host'||!an()||!ein(V))return s0();try{return s0()}finally{aus(V)}}}
 {const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){const S=Wv.srv;if(S.hw!=null)o.hw=[S.hw,S.hd|0,S.hv,S.phase==='pause'?zahl():0];if(da())o.gh=Wv.fl.map(p=>[p.slot,p.weg?-1:Wv.al.indexOf(p.fm),p.skin])}return s0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!V.srv)return;const S=V.srv;if(d.hw){S.hw=d.hw[0];S.hd=d.hw[1];S.hv=d.hw[2]||[];S.hz=d.hw[3]}
   const L=d.gh;if(!L){if(HV===V&&V.fl.length){for(const p of V.fl)delete PP[p.slot];V.fl=[]}if(V.P.length>NP)V.P=V.P.slice(0,NP);return}
   haken(V);const alt=V.fl,F=[];for(const[s,i,sk]of L){let p=V.P.length>s&&Object.prototype.hasOwnProperty.call(V.P,s)?V.P[s]:null;if(!p){p=alt.find(q=>q.slot===s);if(!p)continue}
    p.feind=1;p.slot=s;p.skin=sk;p.weg=i<0?1:0;const m=i>=0&&V.al[i];if(m)verb(m,p);else if(i>=0)continue;PP[s]=p;F.push(p)}
   for(const p of alt)if(!F.some(q=>q.slot===p.slot))delete PP[p.slot];V.fl=F;if(V.P.length>NP)V.P=V.P.slice(0,NP)}}

 // ---------------------------------------------------------- VORBAU: die Figuren der naechsten Helden-Welle entstehen in der Pause davor, Stueck fuer Stueck (feind-Figuren in helden3d_feind.js)
 const kommen=()=>{const V=Wv;if(!an()||V.phase!=='fight')return[];const S=V.srv;if(S.hw==null||S.phase!=='pause'||S.welle+1!==S.hw)return[];return(S.hv||[]).slice(0,gast()?S.hz||2:zahl())};
 // Warnung: laeuft gerade die Pause vor einer Helden-Welle? Zahl der Helden
 const warnung=()=>kommen().length;

 // ---------------------------------------------------------- AUSPROBIEREN: ?swelle=, ?shelden=
 let PR=null;try{const u=new URLSearchParams(location.search),w=u.get('swelle'),h=u.get('shelden');if(w!=null||h!=null)PR={w:w==null?0:clamp(w|0,1,200),h:h==null?0:clamp(h|0,1,4)}}catch(e){}
 function probe(){const V=Wv,S=V.srv,n=PR.w||(PR.h?9:0);if(!n)return;const w=n-1;
  S.welle=w;S.ein=w;S.probe=1;S.phase='pause';S.pt=Math.max(S.pt|0,8*60);S.hw=null;stand();if(PR.h){S.hw=n;S.hz=PR.h}else{S.hk=n>9?1+Math.floor((n-10)/8.5):0;if(S.hw<n)naechste(S,n-1-W.von>0?n-1:n)}
  let g=0;for(let i=1;i<=w;i++)g+=(10+i*4)+SWEL.menge(i)*7*(1+i*.04);g=Math.round(g*DIFF[S.df].coin*.6);
  for(let s=0;s<V.P.length;s++){const p=V.P[s];if(!p||p.bot)continue;S.geld[s]=g}
  const G=typeof SEVO==='undefined'?[99,99,99]:V.du?SEVO.ABD:SEVO.AB,st=G.filter(x=>w>=x).length;if(typeof EVOS!=='undefined')for(const p of V.P)if(p&&EVOS.da(p.ci)){p.evo=[0,1,2,3].map(i=>i<st?p.evo[0]===1?1:Z()*2|0:-1);p.evoQ=[]}
  V.ex=[w,w]}
 {const n0=SREK.neu;SREK.neu=function(...a){return Wv&&Wv.srv&&Wv.srv.probe?false:n0.apply(this,a)}}
 // Erst beim ersten Schritt: dann stehen Seiten (GEGENEINANDER) und Plaetze schon fest
 if(PR){const s0=stepArena;stepArena=function(){const V=Wv;if(an()&&!gast()&&V.phase==='fight'&&!V.prb){V.prb=1;if(!(V.srv.ein|0))try{probe()}catch(e){console.error('SHELD.probe',e)}}return s0()}}
 return{WER,W,NP,messe,an,da,lebt,ein,aus,plan:SWEL.plan,stand,zahl,kommen,warnung,haken,frei,get L(){return da()?Wv.fl:[]},get probe(){return!!PR}}})();
