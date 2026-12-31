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
 // TAKTIK (Wunsch des Nutzers 26.12.2026: nicht direkt voll hineingehen). Drei Werte = [LEICHT, NORMAL, ALBTRAUM], Zeiten in Bildern (60 = 1 Sekunde). Jedes Warten und jeder Rueckzug hat ein Ende, die Welle haengt nie
 const TK={denk:[34,22,14],                    // so oft ueberlegt er neu, das ist seine Reaktionszeit
  klug:[.5,.85,1],                             // so oft wartet ein Nahkaempfer auf eine Luecke, statt gleich hineinzugehen
  sammel:200,naehe:170,                        // so lange wartet er insgesamt hoechstens auf seine Leute, so nah muessen sie sein
  ab:190,ring:98,lauer:[60,90,100],            // ab dieser Naehe umkreist er sein Ziel in diesem Abstand, hoechstens so lange. Dann greift er immer an
  an:[170,190,200],viel:.2,raus:[26,32,36],    // so lange bleibt er dran oder bis er dabei so viel Leben verloren hat, danach kurz Abstand
  sprung:[.3,.6,.8],                           // so oft beginnt er den Angriff mit einem Dash
  weg:[.22,.3,.34],wegP:[.4,.8,1],wegT:190,wegZ:2,wegR:900,   // Rueckzug: unter so viel Leben, wie oft, wie lange, hoechstens so viele Male, Pause dazwischen
  eng:76,engT:46,engR:150,                     // Fernkaempfer: ist ein Held naeher als eng, laeuft er kurz weg, dann so lange Pause
  turm:2,                                      // ab so vielen Tuermen in Reichweite geht er nicht zum Helden, sondern nimmt den aeussersten Bau
  spar:[0,70,100],sparU:[0,150,200],           // Spezial und Ultimate haelt er fuer einen guten Augenblick hoechstens so lange zurueck
  aus:[.35,.65,.85],ausD:[.15,.4,.65],         // so oft laeuft er aus einer Ultimate heraus, so oft mit Dash
  ernst:75*60};                                // so lange nach dem Tor hoert alles Warten auf: dann kaempft er bis zum Ende
 // FORM: Schaden an einem stehenden Gegnerhelden je Stufe 1, 2, 3 gegen die Grundform, ohne den Zuwachs von st.dmg. Einmal gemessen am 24.12.2026 (26 s je Form, beide Wege gemittelt), hoechstens 2
 const FORM={0:[1.19,1.31,1.52],1:[1.26,1.55,1.71],2:[1.1,1.3,1.3],3:[1.46,1.59,1.74],4:[1.29,1.58,1.68],5:[1.36,1.56,1.56],7:[1.34,1.52,1.52],8:[1.33,1.6,2],9:[1.46,1.79,2],10:[1.28,1.85,2],13:[1.4,1.61,2],14:[1.45,1.68,1.93],15:[1.3,1.55,1.9],16:[1.31,1.4,1.59]};
 // ZU: Sonderwirkung der Waren je Stufe (hoechstens 2) als Schaden. Ersten vier gemessen, kelch geschaetzt (+60 % unter 40 % Leben, etwa ein Viertel der Zeit). Trommel gilt fuers ganze Team. GEIST: Schutzgeist als Leben, geschaetzt
 const ZU={hammer:.024,zeit:.035,komet:.017,flamme:.011,kelch:.15},TROMMEL=.15,GEIST=.1,hat=(p,k)=>Math.min(2,HAENDLER.hat(p,k)|0);
 const form=p=>{const s=typeof EVOS!=='undefined'?EVOS.stufe(p.evo):0;return s>0?(FORM[p.ci]||[1.35,1.54,1.81])[s-1]:1};
 // ENTWICKLUNGEN DER GEGNER (Wunsch des Nutzers 27.12.2026): haben wir Entwicklungen, haben sie auch welche, im Schnitt dieselbe Stufe. Stark bleiben sie zu W.teil: Leben und Schaden kommen aus messe(),
 // und was die neuen Attacken von selbst mehr anrichten, teilt baue() wieder heraus (GFORM). Die Stufe steht fest, sobald die Welle beginnt (S.hs), der Weg haengt nur an Welle und Held: so baut auch der Gast in der Pause schon die richtige Figur
 // GFORM: Schaden an einem stehenden Helden von uns je Form [1A,1B,2A,2B,3A,3B] gegen die Grundform. Einmal gemessen am 27.12.2026 (55 s je Form). STARR: so viele Bilder Ruhe, bevor derselbe Held noch einmal eingefroren oder betaeubt werden kann (Ulric Stufe 3 traefe sonst jede halbe Sekunde)
 const STARR=200,GFORM={0:[1.15,1.14,1.51,1.34,1.73,1.73],1:[1.21,1.18,1.39,1.58,1.6,1.68],2:[1.34,1.16,1.48,1.61,1.48,1.6],3:[1.22,1.26,1.41,1.38,1.74,1.46],4:[1.38,1.22,1.7,1.53,1.97,2.05],8:[1.06,1.21,1.54,1.38,2.25,3.02],9:[1,2.62,1.47,1.4,2.22,2.38],10:[1.21,1.31,2.11,1.76,2.57,3.33]};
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
  H.forEach((c,i)=>{let j=Math.min(L.length,Math.round(3+i*(weit+1)));while(L[j]&&L[j][3])j++;L.splice(j,0,['held'+c,(n+i)%TZ,0,0])});S.hh={n,L};S.hs={n,L:[stufe(0),stufe(1)]};S.hd=n;S.hk=(S.hk|0)+1;S.hz=0;naechste(S,n);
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
 function unsere(s){const V=Wv,A=(V.du?SDUELL.alleP():V.P).filter(p=>p&&!p.gone&&!p.feind&&(!V.du||p.side===s));return[A,[p=>!p.bot&&!p.down,p=>!p.bot,p=>!p.down,()=>true].map(f=>A.filter(f)).find(l=>l.length)||[]]}
 // Stufe der Gegner: Durchschnitt der unseren, gerundet, mindestens 1, sobald einer von uns eine hat
 function stufe(s){if(typeof EVOS==='undefined')return 0;const L=unsere(s)[1].map(p=>EVOS.stufe(p.evo)),n=L.reduce((a,b)=>a+b,0);return n?Math.max(1,Math.round(n/L.length)):0}
 const evoVon=(ci,n,s)=>{const S=Wv.srv,k=typeof EVOS!=='undefined'&&EVOS.da(ci)?S.hs&&S.hs.n===n?S.hs.L[s]:stufe(s):0,h=n*5+ci*3;return[0,1,2,3].map(i=>i<k?h>>i&1:-1)};
 const gform=p=>{const s=typeof EVOS!=='undefined'?EVOS.stufe(p.evo):0;return s?(GFORM[p.ci]||[])[s*2-2+EVOS.weg(p.evo,s)]||form(p):1};
 function messe(s){const V=Wv,[A,L]=unsere(s),d=f=>L.reduce((a,p)=>a+f(p),0)/L.length;
  const tr=1+TROMMEL*A.reduce((a,p)=>a+hat(p,'trommel'),0),zu=p=>{let f=1;for(const k in ZU)f+=ZU[k]*hat(p,k);return f};
  return L.length?{hp:d(p=>p.maxhp*(1+GEIST*hat(p,'spiegel'))),dmg:tr*d(p=>p.st.dmg*arKraft(p)*(1+HAENDLER.plus(p,'takt'))*form(p)*zu(p)),ruest:d(p=>p.st.armor||0),krit:d(p=>Math.max(0,p.st.crit-.05)),
   tempo:d(p=>p.st.spd||1),heil:d(p=>(p.st.regen||0)/p.maxhp+.01*hat(p,'trank'))}:{hp:150,dmg:1,ruest:0,krit:0,tempo:1,heil:0}}
 function baue(m){const V=Wv,S=V.srv,ci=nr(m.art),s=V.du?halb(m):0,Q=messe(s),roh=m.maxhp;haken(V);
  let slot=NP+s*4;while(slot<NP+s*4+3&&V.fl.some(p=>p.slot===slot&&!p.weg))slot++;V.fl=V.fl.filter(p=>p.slot!==slot);
  m.hp=m.maxhp=Math.max(1,Math.round(Q.hp*W.teil));m.mini=1;m.el=1;m.r=9;
  const p=mkWP(slot,ci);Object.assign(p,{team:1,bot:true,feind:1,side:s,t:'hero',isHero:true,id:9900+slot,deaths:0,cd2:0,cd2m:1,rsp:9e8,item:null,stun:0,kvx:0,kvy:0,invis:0,evo:evoVon(ci,S.hd||S.welle,s),evoQ:[],skin:S.w===3?92:90+(S.w===1?1:0),
   x:m.x,y:m.y,z:m.z,f:m.f,base:m.maxhp,maxhp:m.maxhp,hp:m.hp,uc:W.uc0,inv:36,cd:70,dcd:40,un:0,geb:V.frame,
   fk:Q.dmg*W.teil/REGEL.schaden,fb:m.dm/30*W.teil,iz:m.maxhp/roh});{const g=gform(p);p.fk/=g;p.fb/=g}p.st.armor=Q.ruest*W.teil;p.st.crit=.05+Q.krit*W.teil;p.st.spd=1+Math.max(0,Q.tempo-1)*W.teil;p.st.regen=m.maxhp*Q.heil*W.teil;p.tkw=0;   // fk an Helden (hitArena rechnet dort REGEL.schaden dazu), fb an Bauten und Truppen: die wachsen mit der Welle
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
  V.M=EP[p.slot]||[];ran(p,inp);if(typeof SEVO!=='undefined'&&SEVO.nachher)SEVO.nachher(p);if(p.aid!==i0&&p.act==='light')p.tkw=SDAUER.takt(p);if(p.act==='ult'&&a0!=='ult')p.un++;if(p.invis>0)p.invis--;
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

 // ---------------------------------------------------------- KOPF: der Bot des 3 gegen 3, dazu Bauten, Truppen und Thronlinge als Ziel und eine eigene Taktik (Stellwerte TK)
 const HU=new WeakMap(),huelle=b=>{let h=HU.get(b);if(!h)HU.set(b,h=Object.create(b,{isHero:{value:true}}));return h};
 {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>{if(!p.feind)return z0(p,A,tg,bd);let b=null,w=tg?bd+(bd>60&&!ernst(p)&&tuerme(p,tg.x,tg.y)>=TK.turm?80:-18):1e9;for(const o of EP[p.slot]||[]){if(o.isHero||!(o.hp>0)||o.down)continue;const d=ab(p,o)-(A.nz===o?20:0)+(Math.abs(H3.hz(o)-H3.hz(p))>16?60:0);if(d<w){w=d;b=o}}A.nz=b;return b?huelle(b):null}}
 {const b0=SPIEL.bot;SPIEL.bot=(p,A,tg,bd)=>{if(!p.feind)return b0(p,A,tg,bd);if(tg&&bd<470)return null;let b=tg,w=1e9;if(!b)for(const q of Wv.P)if(q&&!q.down&&!q.gone){const d=ab(p,q);if(d<w){w=d;b=q}}return b?[b.x,b.y]:null}}
 // ---- TAKTIK. A.tk = Gedaechtnis je Held, Wv.tkG = gemeinsames Ziel und letzter Angriff je Seite
 const S=a=>a[Wv.df??1],ernst=p=>Wv.frame-(p.geb||0)>TK.ernst,held=o=>o&&!(o.bau||o.trp||o.pet)?o:null,fern=p=>AH.fern(p.ci);
 const gegner=p=>(EP[p.slot]||[]).filter(q=>q.isHero&&!q.down&&!(q.invis>0)),leute=p=>Wv.fl.filter(q=>q!==p&&q.side===p.side&&!q.weg&&!q.ein&&lebt(q));
 const tuerme=(p,x,y)=>zaehle(EP[p.slot]||[],o=>o.bau&&o.hp>0&&BAU.TYP[o.ty]&&BAU.TYP[o.ty].reich&&Math.hypot(o.x-x,(o.y-y)*YS)<BAU.TYP[o.ty].reich);
 const gruppe=p=>(Wv.tkG||(Wv.tkG=[0,1].map(()=>({f:-999,z:null,an:-999}))))[p.side|0],winkel=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 // Gemeinsames Ziel: nah an allen, geschwaecht, allein, nicht zwischen Tuermen
 function fokus(p){const g=gruppe(p),f=Wv.frame;if(f-g.f<S(TK.denk)*2&&g.z&&!g.z.down&&!g.z.gone)return g.z;g.f=f;const F=gegner(p),L=[p,...leute(p)];let b=null,w=1e9;
  for(const q of F){let s=L.reduce((a,l)=>a+ab(l,q),0)/L.length*.6+120*q.hp/q.maxhp+60*Math.min(2,tuerme(p,q.x,q.y))-(g.z===q?50:0);for(const o of F)if(o!==q&&ab(o,q)<120)s+=35;if(s<w){w=s;b=q}}return g.z=b}
 {const w0=TB.wert;TB.wert=(p,q,A)=>p.feind?(A.tg===q.slot?-40:0)+(q.inv>25?60:0)+40*q.hp/q.maxhp-(fokus(p)===q?90:0):w0(p,q,A)}
 // Guter Augenblick: das Ziel ist betaeubt, gebremst, mitten im Schlag, geschwaecht oder steht dicht bei einem anderen
 const moment=(p,m)=>m.stun>0||m.fest>0||m.langs>0||isAtk(m)||m.hp<m.maxhp*.5||gegner(p).some(q=>q.slot!==m.slot&&ab(q,m)<60);
 // Luecke fuer den Nahkaempfer: dazu Dash verbraucht, von Monstern bedraengt oder ein Mitstreiter greift gerade an
 function luecke(p,z,g){if(tuerme(p,z.x,z.y)>=TK.turm&&z.hp>z.maxhp*.35)return false;const d=Wv.frame-g.an;return moment(p,z)||z.dcd>40||d>8&&d<90||zaehle(Wv.al,m=>m.mon&&!m.fh&&m.act!=='die'&&ab(m,z)<45)>1}
 // Ein guter Platz. ring: um das Ziel herum, von der Seite oder von hinten, nicht dort, wo schon ein Mitstreiter steht. Sonst weg von den Helden: bei eng in Schussweite, bei weg zu den eigenen Leuten
 function ort(p,A,z,art){const T=A.tk,f=Wv.frame;if(T.oa===art&&T.o&&f<T.of&&Math.hypot(T.o[0]-p.x,T.o[1]-p.y)>7)return T.o;const G=gegner(p),L=leute(p),um=art==='ring'?z:p,R=art==='ring'?TK.ring:art==='weg'?92:64,ich=Math.atan2((p.y-z.y)*YS,p.x-z.x),re=TB.reich(p);let b=null,bw=-1e9;
  for(let i=0;i<12;i++){const a=(art==='ring'?ich:0)+i*Math.PI/6,x=um.x+Math.cos(a)*R,y=um.y+Math.sin(a)*R/YS;if(Wv.du&&halb({y})!==p.side||!H3.walk(um.x,um.y,um.z||0,x,y,10))continue;let w=-55*tuerme(p,x,y);
   if(art==='ring'){w-=Math.hypot(x-p.x,(y-p.y)*YS)*.4;w+=winkel(a,z.aim??(z.f>0?0:Math.PI))*14;const n=winkel(a,ich);if(n>.3&&n<1.2)w+=24;for(const l of L)if(ab(l,z)<170)w+=Math.min(2.2,winkel(a,Math.atan2((l.y-z.y)*YS,l.x-z.x)))*26;for(const q of G)if(q.slot!==z.slot&&Math.hypot(q.x-x,(q.y-y)*YS)<80)w-=40}
   else{let n=220;for(const q of G)n=Math.min(n,Math.hypot(q.x-x,(q.y-y)*YS));w+=n;if(H3.walk(x,y,um.z||0,x+Math.cos(a)*45,y+Math.sin(a)*45/YS,10))w+=18;if(art==='eng')w-=Math.max(0,Math.hypot(z.x-x,(z.y-y)*YS)-re*.92)*1.5;if(art==='weg'&&L.length)w-=Math.min(...L.map(l=>Math.hypot(l.x-x,(l.y-y)*YS)))*.15}
   if(w>bw){bw=w;b=[x,y,999]}}
  T.oa=art;T.o=b;T.of=f+S(TK.denk)*1.5;return b}
 // Wohin gerade? null = drauf (H3.bot geht selbst auf das Ziel los). Schiessen und Schlagen laeuft dabei weiter, sobald etwas in Reichweite ist
 function taktik(p,A,tg,bd){const T=A.tk||(A.tk={ph:'',bis:0,d:0,sb:TK.sammel,wegN:0,wegR:0,engR:0}),f=Wv.frame,z=held(tg),h=p.hp/p.maxhp,g=gruppe(p);if(!z||ernst(p)){T.ph='';return null}
  // Rueckzug mit wenig Leben, kurz und selten
  if(h<S(TK.weg)&&f>=T.wegR&&T.wegN<TK.wegZ){T.wegR=f+TK.wegR;T.wegN++;if(Z()<S(TK.wegP))T.weg=f+TK.wegT}
  if(f<(T.weg||0)){T.ph='';return bd>240?[p.x,p.y,999]:ort(p,A,z,'weg')}
  // Gemeinsam angreifen: auf Mitstreiter warten, solange niemand nah ist
  const L=leute(p),H=Wv.srv.hh,k=H?zaehle(H.L,e=>HA.test(e[0])):1;if(k>1&&T.sb>0&&bd>120&&h>.6){const nah=zaehle(L,q=>ab(q,p)<TK.naehe),kommt=f-p.geb<TK.sammel?k-1:L.length;if(nah<Math.min(kommt,k-1)){T.sb--;const q=L[0];if(q&&ab(q,p)>TK.naehe&&ab(q,z)>bd)return bd>250?[(p.x*3+q.x)/4,(p.y*3+q.y)/4,999]:[p.x,p.y,999];if(!q)return[p.x,p.y,999]}}
  if(fern(p)){if(bd<TK.eng&&f>=T.engR){T.eng=f+TK.engT;T.engR=f+TK.engT+TK.engR}return f<(T.eng||0)?ort(p,A,z,'eng'):null}
  if(T.ph==='an'){if((f<T.bis&&T.h0-h<TK.viel)||z.hp<z.maxhp*.3)return null;T.ph='raus';T.bis=f+S(TK.raus)}
  if(T.ph==='raus'){if(f<T.bis)return ort(p,A,z,'raus');T.ph=''}
  if(!T.ph){if(bd>TK.ab)return null;if(Z()<S(TK.klug)){T.ph='ring';T.bis=f+S(TK.lauer);T.d=f+S(TK.denk)}else los(p,A,T,h,bd,g)}
  if(T.ph==='ring'){if(f>=T.d){T.d=f+S(TK.denk);if(f>=T.bis||bd<46||luecke(p,z,g))los(p,A,T,h,bd,g)}if(T.ph==='ring')return ort(p,A,z,'ring')}
  return null}
 function los(p,A,T,h,bd,g){const f=Wv.frame;T.ph='an';T.bis=f+S(TK.an);T.h0=h;if(f-g.an>120)g.an=f;T.da=bd>64&&bd<150&&Z()<S(TK.sprung)?1:0}
 {const w0=TB.weg;TB.weg=(p,A,tg,bd,...a)=>p.feind?taktik(p,A,tg,bd):w0(p,A,tg,bd,...a)}
 // Spezial: zurueckhalten bis zum guten Augenblick, aber nie lange. Fernkaempfer nehmen es sofort, wenn jemand nah kommt
 {const h0=TB.hand;TB.hand=(p,o,A,m,bd,...a)=>{const T=p.feind&&A.tk;if(!T||!m)return h0(p,o,A,m,bd,...a);if(p.cd>0)T.sp=0;else if(!moment(p,m)&&!(fern(p)&&bd<125)&&p.hp>p.maxhp*.35&&(T.sp=(T.sp|0)+1)<=S(TK.spar)){const c=p.cd;p.cd=1;try{h0(p,o,A,m,bd,...a)}finally{p.cd=c}return}
   h0(p,o,A,m,bd,...a);if(T.da&&!o.special){T.da=0;if(!(p.dcd>0)){const L=bd||1;o.light=false;o.dash=true;o.zx=(m.x-p.x)/L;o.zy=(m.y-p.y)*YS/L}}}}
 // Ultimate: gegen zwei, gegen Geschwaechte, im guten Augenblick oder in Not. Sonst haelt er sie kurz fest (Ladung knapp unter voll, wie TB.ultiTrifft)
 function ultGut(p){const T=p.ai&&p.ai.tk;if(!T)return true;let n=0,gut=p.hp<p.maxhp*.4;for(const q of gegner(p))if(ab(p,q)<AU.U[p.ci].R*.9){n++;if(moment(p,q))gut=true}if(!n||gut||n>1)return true;return(T.ul=(T.ul|0)+1)>S(TK.sparU)}
 function ran(p,inp){if(!(p.uc>=100)||p.act==='ult'||ultGut(p)){if(p.act==='ult'&&p.ai&&p.ai.tk)p.ai.tk.ul=0;return H3.hero(p,inp)}const K=99.99;p.uc=K;try{H3.hero(p,inp)}finally{if(p.uc===K)p.uc=100}}
 {const h0=TB.hilf;TB.hilf=(p,...a)=>p.feind?null:h0(p,...a)}
 // Mitspieler vom Computer weichen auch den Attacken der Gegnerhelden aus: erst wie bei Monstern (SBOT), dann wie im 3 gegen 3
 {const e0=TB.weich;TB.weich=(p,o,A)=>{e0(p,o,A);const V=Wv;if(p.feind||!p.bot||A.aw||!da())return;const x=ein(V);p.feind=1;try{e0(p,o,A)}finally{p.feind=0;if(x)aus(V)}}}

 // Aus einer Ultimate unserer Helden herauslaufen. Je Geschoss faellt die Entscheidung einmal, nach seiner Reaktionszeit
 function gross(p,o,A){if(A.aw||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;const V=Wv;for(const q of V.proj){if(q.dead||!(q.o>=0&&q.o<NP)||typeof q.t!=='string'||q.t[0]!=='u'||q.t[1]!=='_')continue;const c=AA.einschlag(q)||q,r=(q.t==='u_wogen'?116:q.r||24)+14,X=p.x-c.x,Y=(p.y-c.y)*YS,d=Math.hypot(X,Y);if(d>=r)continue;
   const M=q.tk||(q.tk={}),e=M[p.slot]||(M[p.slot]={f:V.frame+S(TK.denk)*.6,ja:Z()<S(TK.aus)});if(!e.ja||V.frame<e.f)continue;const w=d<2?p.slot*2:Math.atan2(Y,X);
   for(const v of[0,.6,-.6,1.2,-1.2]){const x=Math.cos(w+v),y=Math.sin(w+v);if(!H3.walk(p.x,p.y,p.z,p.x+x*18,p.y+y*15,10))continue;A.aw={x,y,t:Math.min(40,Math.ceil((r-d)/1.5)+4)};if(!(p.dcd>0)&&!o.special&&Z()<S(TK.ausD)){o.dash=true;o.light=false;o.zx=x;o.zy=y}return}}}
 {const e0=TB.weich;TB.weich=(p,o,A)=>{if(p.feind&&p.fm)gross(p,o,A);e0(p,o,A)}}

 // ---------------------------------------------------------- TREFFER
 const V0=()=>Wv.frame;
 let FA=null,FU=0;   // laufender Angreifer (Gegnerheld), FU 1 = Treffer seiner Ultimate
 {const h0=hitArena;hitArena=function(p,m,base,o){if(!m||!da())return h0(p,m,base,o);const f=m.fh;
   if(f){if(p&&p.feind||f.down||f.inv>0||f.luft)return 0;
    if(f.ci===0&&!(f.pvS>0)&&base>=3){f.pvS=PASSIV.PW.schild.a;f.inv=14;ev({k:'num',x:f.x,y:f.y-58,v:'ABGEFANGEN',c:'#9fd0ff'});ev({k:'pvschild',s:f.slot,x:r1(f.x),y:r1(f.y)});ev({k:'sfx',s:'block'});return 0}
    const d=h0(p,m,base*(p&&p.isHero&&!(o&&o.ware)?1:f.iz)*(1-f.st.armor),o);if(d>0){f.flash=8;f.hp=m.hp;AU.laden(f,Math.min(1,d/m.maxhp)*22)}return d}
   if(!p||!p.feind)return h0(p,m,base,o);
   if(m.mon)return 0;const q=o||{};
   if(!m.isHero){if(!(m.bau||m.trp||m.pet))return h0(p,m,base,o);if(!H3.canHit(p,m,q))return 0;const d=base*(q.mul||1)*(p.st.dmg||1)*arKraft(p)*p.fb*(m.bau?W.bau:1);AU.laden(p,2);return SURV.treffer(p.fm,m,d,{})||0}
   const a=FA,u=FU,st0=m.stun||0;FA=p;FU=q.ur==='u'||PJ&&PJ.o===p.slot&&/^u_/.test(PJ.t)?1:0;try{return h0(p,m,base,Object.assign({},q,{mul:(q.mul||1)*p.fk}))}finally{FA=a;FU=u;if((m.stun||0)>st0+6&&EVOS.stufe(p.evo)>0){if(V0()<(m.fzT||0))m.stun=st0;else m.fzT=V0()+STARR}}}}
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
 return{WER,W,TK,NP,GFORM,messe,evoVon,stufe,an,da,lebt,ein,aus,plan:SWEL.plan,stand,zahl,kommen,warnung,haken,frei,get L(){return da()?Wv.fl:[]},get probe(){return!!PR}}})();
