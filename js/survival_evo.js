// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: Erfahrung, Auswahl, Verwandlung, Grundwerte, Online (rechnet der Host). Verzeichnis: evo.js
// =====================================================================================
// ERFAHRUNG: Wv.ex = [Seite 0, Seite 1], gezaehlt in WELLEN: jedes besiegte Monster gibt 1/Monster der Welle (Elite und Boss mehr), am Ende einer Welle steht der Zaehler mindestens auf ihrer Nummer. Ohne GEGENEINANDER zaehlt nur Seite 0.
// Wer im Team mehr besiegt als der Durchschnitt, ist bis zu VORN Wellen frueher dran (p.evB, ex(p) = Zaehler der Seite + evB). Spaeter als AB ist niemand dran.
// So gilt AB unabhaengig von Stufe und Zahl der Helden. gainXP und REGEL.level bleiben unberuehrt.
// AUSWAHL: ist eine Stufe reif, leuchtet ENTWICKELN (Taste 1 oder 2). Zwei Karten, das Spiel laeuft weiter. In der Pause geht die Auswahl einmal von selbst auf. Der Gast schickt nur {t:'sev',w}, der Host prueft.
// VERWANDLUNG: Geschoss a_ewandel am Helden (steht im Schnappschuss, Gaeste sehen es), nach WM Bildern steht die neue Figur (p.evo).
// WIRKUNG: AA.A, AA.S, AU.U, hitArena und H3.hero rufen die Haken a, s, u, treffer, schritt des Helden, nur wenn EVOS.an() und Stufe >= 1.
// e = {s:Stufe, w:[Weg1,Weg2,Weg3]} (-1 = nicht da). alt() = die bisherige Attacke, alt(F2) = dieselbe mit anderer Form (Reichweite, Breite, Schaden d).
// =====================================================================================
const SEVO=(()=>{
 const AB=[7,13,19],ABD=[1,3,5],VORN=1.3;                            // so viele Wellen bis Stufe 1, 2, 3 (Wunsch des Nutzers 23.12.2026: nach Welle 7, 13 und 19). ABD: GEGENEINANDER
 // Grundwerte je Stufe, gerechnet und nicht gemessen: Leben wie im Auftrag, Schaden nur der Grundanteil, den Rest der Staerke bringen die neuen Wirkungen. form.fx ueberschreibt einzelne Werte
 const FX=[{hp:1.15,dmg:1.12,spd:1},{hp:1.35,dmg:1.35,spd:1.03},{hp:1.7,dmg:1.75,spd:1.06}];
 // SPEZIAL UND ULTIMATE (Wunsch des Nutzers 23.12.2026: mehr Wucht, seltener, der Bildschirm bleibt frei). Index = Stufe 0 bis 3
 // LT Sekunden, die zwischen zwei Ultimates mindestens vergehen. RT Ladezeit der Spezialattacke mal. WU, WS Schaden mal je Held: [Grundform, 1A,1B, 2A,2B, 3A,3B], gegen die Monster der Wellen 12, 21 und 31 gemessen (damals kamen die Stufen nach 11, 20, 30). Gilt nicht gegen feindliche Helden (m.fh)
 const LT=[6,18,22,26],RT=[1,1.12,1.25,1.4],
  WU={0:[1.7,3.4,3.6,5.6,5.7,7.2,6.2],1:[1.9,3.7,3.8,5.7,5.7,6.5,5.3],2:[4.4,4.6,6.3,5.5,10.6,6.8,5.9],3:[7.7,12,8.7,12,12,12,12],4:[1.9,3.9,3.8,6.1,6.1,7.1,7.4],5:[1.4,2.4,2.9,3.9,4.8,5.2,5.9],7:[1.3,2.4,2.5,4,3.8,4.7,4.5],8:[2,2.8,3.3,5,3.6,4,4.9],9:[1.8,3.9,3.5,4.5,5.1,3.9,4.8],10:[1.6,3.1,3.4,5,4.6,5.1,5.8],13:[5.9,9.8,7.5,12,6.3,8.6,5.7],14:[1,1.1,1.1,1.6,1.6,1.9,2.2],15:[3.7,4.7,6.4,6.7,8.2,6.6,8.3],16:[2.3,4.7,4.7,7,7.3,7.9,8.7],
   17:[2,4,4,6.5,6.5,10,10],18:[2,6,8,8,12,12,12],19:[2,3.5,3.5,5,5,6,6],20:[2,3,3,4,5,4,5],21:[2,3.5,3.5,5,5,6,6],22:[2,3.5,3.5,5,5,6,6]},
  WS={0:[1,5.7,6,6,6,6,6],1:[1,2.3,2.3,3.4,4.7,4.2,5.8],2:[1,1.1,1.4,1.8,2,2.4,2.3],3:[1,2.6,1.9,4,2.7,4,3],4:[1,3.9,2.1,6,3.5,6,4.4],5:[1,2.1,1.7,2.4,1,2.7,1],7:[1,2.4,2.4,4.4,3.5,4.9,4.3],8:[1,3,1.5,4,2.9,2.4,2.4],9:[1,2.6,2.2,3.3,3.2,3.2,3.7],10:[1,3.5,4.7,4.9,3.8,4.6,4.2],13:[1,3,1.8,3.4,3.3,3.9,3.4],14:[1,6,4.3,5.3,4.6,2.8,3.3],15:[1,3.1,2.6,4.7,4.9,4.6,6],16:[1,5,2.3,3.3,2.8,2.9,2.8],
   17:[1,2.5,2.5,3.5,3.5,4,4],18:[1,2.5,2.5,3.5,3.5,4,4],19:[1,2.5,2.5,3.5,3.5,4,4],20:[1,2.5,2.5,3.5,3.5,4,4],21:[1,2.5,2.5,3.5,3.5,4,4],22:[1,2.5,2.5,3.5,3.5,4,4]};
 const GEW={norm:1,schwer:1.5,elite:2.5,boss:5};
 const WT=92,WM=46,YS=1.25;                                          // Verwandlung: Dauer, ab wann die neue Figur steht
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena,gast=()=>NET.role==='guest',me=()=>Wv.P[mySlot()];
 const seite=p=>Wv.du&&p?p.side===1?1:0:0,ex=p=>Wv.ex?(Wv.ex[seite(p)]||0)+(p&&p.evB||0):0,grenze=()=>Wv.du?ABD:AB;
 const reif=p=>{const g=grenze(),x=ex(p)+.001;return x>=g[2]?3:x>=g[1]?2:x>=g[0]?1:0};
 const kann=p=>!!p&&!p.gone&&!p.down&&!p.ew&&EVOS.da(p.ci)&&EVOS.stufe(p.evo)<Math.min(3,reif(p));   // eine Stufe wartet
 const fxVon=p=>{const s=EVOS.stufe(p.evo),f=EVOS.form(p.ci,p.evo);return s?Object.assign({},FX[s-1],f&&f.fx):null};

 // ---------------------------------------------------------- ERFAHRUNG (Haken in survival.js tot)
 function kill(m){const V=Wv;if(!V||!V.srv||!V.ex)return;const z=V.du?SDUELL.halb(m):0,w=m.boss?GEW.boss:m.el?GEW.elite:m.t==='mons'?GEW.schwer:GEW.norm;
  V.ex[z]=Math.max(V.ex[z],Math.min(V.srv.welle+.2,V.ex[z]+w/Math.max(6,V.srv.tot|0)))}
 // Vorsprung je Held aus seinen Kills (p.kills), verglichen mit dem Durchschnitt seiner Seite. Allein gibt es keinen
 function vorsprung(){const V=Wv;for(const z of V.du?[0,1]:[0]){const L=V.P.filter(p=>p&&!p.gone&&seite(p)===z),n=L.reduce((a,p)=>a+(p.kills|0),0)/(L.length||1);for(const p of L)p.evB=V.du||L.length<2||n<8?0:Math.round(clamp(((p.kills|0)/n-1)*2,0,1)*VORN*100)/100}}
 // ---------------------------------------------------------- WERTE: p.ef merkt, was schon eingerechnet ist (wie p.wf beim Haendler), so vertraegt es sich mit Waren, Bots und K.o.
 function werte(p){const k=EVOS.stufe(p.evo)*2+EVOS.weg(p.evo,EVOS.stufe(p.evo)||1),o=p.ef||(p.ef={hp:1,dmg:1,spd:1,k:-1});if(o.k===k)return;o.k=k;const n=fxVon(p)||{hp:1,dmg:1,spd:1},s=p.st;
  if(n.hp!==o.hp){const h=p.hp;s.hp*=n.hp/o.hp;recalcHP(p);if(p.down)p.hp=h}s.dmg*=n.dmg/o.dmg;s.spd*=n.spd/o.spd;if(n.crit)s.crit+=n.crit-(o.crit||0);if(n.armor)s.armor=1-(1-s.armor)*(1-n.armor)/(1-(o.armor||0));Object.assign(o,{hp:n.hp,dmg:n.dmg,spd:n.spd,crit:n.crit||o.crit||0,armor:n.armor||o.armor||0})}
 // Fuer die Werte-Tafel (survival_werte.js), auch beim Gast: Leben steht schon in p.maxhp
 const roh=(p,r)=>{const f=EVOS.an()&&fxVon(p);if(f&&r){r=Object.assign({},r);if(r.schaden)r.schaden*=f.dmg;if(r.tempo)r.tempo*=f.spd}return r};

 // ---------------------------------------------------------- VERWANDLUNG (Host)
 function wandle(p,w,still){if(!p||w!==0&&w!==1||p.ew||!EVOS.da(p.ci))return false;const s=EVOS.stufe(p.evo)+1;if(s>3)return false;
  if(still){p.evo=p.evo.slice();p.evo[s-1]=w;werte(p);return true}
  if(!kann(p))return false;p.ew={t:0,s,w};p.inv=Math.max(p.inv||0,WT+20);const F=EVOS.held(p.ci).st[s-1][w];
  AA.stelle(p,'ewandel',p.x,p.y,[46,62,84][s-1],{col:zahl(F.c),evs:s});ev({k:'sfx',s:'magic',x:r1(p.x),y:r1(p.y)});SURV.ev({a:'evo',s:p.slot,st:s,w,ci:p.ci});return true}
 function wandelt(p){const E=p.ew;E.t++;p.inv=Math.max(p.inv||0,12);if(E.t===WM){p.evo=p.evo.slice();p.evo[E.s-1]=E.w;const h=p.hp;werte(p);p.hp=Math.min(p.maxhp,Math.max(p.hp,h)+p.maxhp*.3);
   const R=[70,95,130][E.s-1];for(const m of SURV.alle()){if(!SURV.lebt(m))continue;const dx=m.x-p.x,dy=(m.y-p.y)*YS,d=Math.hypot(dx,dy)||1;if(d>R)continue;if(!m.boss){m.kvx=dx/d*(9-d*.03);m.kvy=dy/d*(9-d*.03)/YS;m.stun=Math.max(m.stun|0,m.el?16:34)}EK.tr(p,m,40*E.s,{kb:0,st:0})}
   ev({k:'ring',x:r1(p.x),y:r1(p.y),r:R,c:EVOS.form(p.ci,p.evo).c});ev({k:'shake',v:3+E.s*3});ev({k:'sfx',s:E.s===3?'ult':'lvl',x:r1(p.x),y:r1(p.y)});if(E.s===3)ev({k:'sfx',s:'roar',x:r1(p.x),y:r1(p.y)})}
  if(E.t>=WT)p.ew=null}
 const zahl=c=>parseInt(String(c||'#ffe080').slice(1),16)||0xffe080;

 // ---------------------------------------------------------- SCHRITT DES HOSTS
 function rechne(){const V=Wv,S=V.srv;if(V.phase!=='fight'||!V.ex)return;
  if(S.phase==='pause'&&S.welle>0)for(const z of V.du?[0,1]:[0])if(V.ex[z]<S.welle)V.ex[z]=S.welle;
  if(V.frame%30===0)vorsprung();
  for(const p of V.P){if(!p||p.gone)continue;werte(p);if(p.ew){if(p.down){p.evo=p.evo.slice();p.evo[p.ew.s-1]=p.ew.w;p.ew=null}else wandelt(p)}
   else if(p.bot&&kann(p)){p.evW=(p.evW??Math.round(40+Math.random()*160))-1;if(p.evW<=0){p.evW=undefined;wandle(p,Math.random()*2|0)}}
   nachher(p)}}
 // Verzoegerte Wirkungen (EK.spaeter). In der Runde ruft rechne(), im Uebungskampf der Vorschau evo_menue.js
 function nachher(p){const Q=p.evq;if(Q&&Q.length)for(let i=Q.length-1;i>=0;i--)if(--Q[i][0]<=0){const f=Q.splice(i,1)[0][1];if(!p.down)sicht(p,f)}}
 // Spaetere Schlaege (EK.spaeter) brauchen dieselbe Sicht wie der Held selbst: V.M = seine Gegner
 function sicht(p,f){const V=Wv,M=V.M,los=()=>{V.M=V.en&&V.en[p.slot]||SURV.alle();try{f()}finally{V.M=M}};V.du&&typeof SDUELL!=='undefined'?SDUELL.mit(p.side,los):los()}

 // ---------------------------------------------------------- HAKEN AN DEN DREI SKILLS
 const da=p=>EVOS.an()&&p&&p.isHero&&EVOS.stufe(p.evo)>0&&EVOS.held(p.ci)||null,E=p=>({s:EVOS.stufe(p.evo),w:[EVOS.weg(p.evo,1),EVOS.weg(p.evo,2),EVOS.weg(p.evo,3)]});
 const sicher=(n,alt,f)=>{let lief=false;const a=(...x)=>{lief=true;return alt(...x)};try{return f(a)}catch(e){if(!sicher[n]){sicher[n]=1;console.error('ENTWICKLUNG',n,e)}if(!lief)return alt()}};
 for(const ci of Object.keys(AA.A)){const f0=AA.A[ci];AA.A[ci]=function(p,F,w){const H=da(p);return H&&H.a?sicher('a'+ci,F2=>f0(p,F2||F,w),a=>H.a(p,F,a,E(p))):f0(p,F,w)}}
 for(const ci of Object.keys(AA.S)){const f0=AA.S[ci];AA.S[ci]=function(p,F,w){const H=da(p);return H&&H.s?sicher('s'+ci,F2=>f0(p,F2||F,w),a=>H.s(p,F,a,E(p))):f0(p,F,w)}}
 for(const ci of Object.keys(AU.U)){const U=AU.U[ci],f0=U.f;U.f=function(p){p.uF=Wv.frame;const H=da(p);return H&&H.u?sicher('u'+ci,()=>f0(p),a=>H.u(p,a,E(p))):f0(p)}}
 // SELTENER: die Ultimate laedt hoechstens so schnell, dass LT Sekunden seit der letzten vergehen. ZEITGLAS verkuerzt das. Die Spezialattacke ruht je Stufe laenger
 const ruhe=p=>LT[EVOS.stufe(p.evo)]*60*(1-.12*Math.min(3,p.it&&p.it.zeit|0));
 {const l0=AU.laden;AU.laden=function(p,v){if(!an()||!p||!p.isHero)return l0(p,v);const u=p.uc||0,T=ruhe(p),M=T>0?(Wv.frame-(p.uF||0))/T*100:100;if(u<M)l0(p,Math.min(v,M-u))}}
 {const s0=startWAtk;startWAtk=function(p,k){const c=p&&p.aid,r=s0(p,k);if(k==='special'&&an()&&p&&p.isHero&&p.aid!==c&&p.cdm){const f=RT[EVOS.stufe(p.evo)];if(f!==1){p.cdm=Math.round(p.cdm*f);p.cd=p.cdm}}return r}}
 // MEHR WUCHT: WU und WS. Ultimate = AU.hau (critx 1e-9), Zugaben mit ur 'u' und Nells Riese
 const wucht=(p,o)=>{const u=o&&(o.ur==='u'||o.critx===1e-9)||PJ&&PJ.t==='a_riese',L=u?WU[p.ci]:o&&o.ur==='s1'?WS[p.ci]:null;if(!L||o&&o.ware)return 1;const s=EVOS.stufe(p.evo);return s?L[s*2-1+EVOS.weg(p.evo,s)]:L[0]};
 {const h0=hitArena;hitArena=function(p,m,b,o){return m&&m.mon&&!m.fh&&p&&p.isHero&&an()&&!Wv.ka?h0(p,m,b*wucht(p,o),o):h0(p,m,b,o)}}
 // Nach jedem Treffer auf ein Monster. Treffer aus dem Baukasten (o.evo) loesen den Haken nicht noch einmal aus. q = Geschoss oder null
 {const h0=hitArena;hitArena=function(p,m,base,o){const H=m&&(m.mon||p&&p.feind&&m.isHero)&&!(o&&o.evo)?da(p):null;if(!H||!H.treffer)return h0(p,m,base,o);const q=PJ,d=h0(p,m,base,o);if(d>0)sicher('t'+p.ci,()=>{},()=>H.treffer(p,m,d,o||{},E(p),q));return d}}
 {const h0=H3.hero;H3.hero=function(p,i){const r=h0(p,i),H=da(p);if(H&&H.schritt&&!p.down&&!p.gone&&Wv.phase==='fight')sicher('r'+p.ci,()=>{},()=>H.schritt(p,E(p)));return r}}

 // ---------------------------------------------------------- START: alle beginnen in der Grundform. Wer spaeter einsteigt (EIN.SZ), bringt nur die Erfahrung mit und waehlt die faelligen Stufen selbst
 {const s0=startArena;startArena=function(c){const r=s0(c),V=Wv;zu();ANS=null;autoK='';if(V&&V.srv){const v=c&&c.srv&&typeof EIN!=='undefined'&&EIN.SZ[c.srv.sz]?EIN.SZ[c.srv.sz].vor:0;V.ex=[v,v];
   for(const p of V.P)if(p){p.evo=[-1,-1,-1,-1];p.evoQ=[];p.ef=null;p.ew=null;p.evq=null;p.evB=0;p.evs=0;p.uF=0;if(!gast())werte(p),p.hp=p.maxhp}}return r}}
 // ---------------------------------------------------------- ONLINE: se = Erfahrung je Seite (mal 100), wer sich gerade verwandelt, Vorsprung je Platz
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&Wv.ex)o.se=[Math.round(Wv.ex[0]*100),Math.round(Wv.ex[1]*100),Wv.P.reduce((n,p,i)=>p&&p.ew?n|1<<i:n,0),Wv.P.map(p=>p&&p.evB?Math.round(p.evB*100):0)];return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(d&&d.se&&Wv){Wv.ex=[d.se[0]/100,d.se[1]/100];Wv.P.forEach((p,i)=>{if(p){p.ew=d.se[2]>>i&1?{t:0}:null;p.evB=d.se[3]&&d.se[3][i]/100||0}})}}}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='sev'){if(an()&&Wv.phase==='fight'){const p=Wv.P[slot];if(p&&d.w===-1)p.evs=1;else if(p&&!p.bot&&kann(p))wandle(p,d.w===1?1:0)}return}h0(slot,d)}}

 // ---------------------------------------------------------- AUSWAHL
 let offen=false,t0=0,autoK='',warte=-99,ANS=null;
 const zu=()=>{offen=false};
 const auf=()=>{if(offen||!frei())return;offen=true;t0=tick;sfx('select')};
 const belegt=()=>typeof HAENDLER!=='undefined'&&HAENDLER.offen()||typeof BAU!=='undefined'&&BAU.offen()||typeof SDBILD!=='undefined'&&Wv.du&&SDBILD.offen&&SDBILD.offen();
 // Offene Live-Karte: der Knopf bleibt da (unten in der Mitte, die Karte liegt links oben). Von selbst geht die Auswahl dann nicht auf, und solange sie offen ist, ruht die Karte (survival_duell_karte.js)
 const live=()=>typeof SDKARTE!=='undefined'&&!!Wv.du&&SDKARTE.offen();
 const frei=()=>an()&&scene==='arena'&&Wv.phase==='fight'&&kann(me())&&tick-warte>70;
 const KW=150,KH=168,KY=58,karte=i=>[W/2+(i?4:-KW-4),KY,KW,KH];
 const KN=()=>TOUCH.on?[W/2-56,210,112,30]:[W/2-116,205,112,24];        // unten in der Mitte: links steuert der Daumen, rechts liegen die Kampfknoepfe, oben stehen Welle und BEREIT
 const SP=()=>[W/2-40,KY+KH+5,80,19];                                 // SPAETER, unter den Karten
 function waehle(i){offen=false;warte=tick;sfx('select');if(gast())sendHost({t:'sev',w:i});else wandle(me(),i)}
 // SPAETER: nach dem Einstieg mittendrin ruht die Uhr dann nicht mehr auf diesen Spieler (EIN.haelt)
 const spaet=()=>{const p=me();if(p)p.evs=1;if(gast())sendHost({t:'sev',w:-1});zu()};
 function bedienen(){if(!an()||scene!=='arena')return;if(offen&&!frei())zu();if(!frei())return;const S=Wv.srv,k=S.welle+':'+EVOS.stufe(me().evo);
  if(S.phase==='pause'&&autoK!==k&&!offen&&!belegt()&&!live()){if(autoK!==k+'w'){autoK=k+'w';auf.n=tick}else if(tick-auf.n>50){autoK=k;auf();return}}
  if(belegt()){zu();return}
  const eins=pressed.has('Digit1'),zwei=pressed.has('Digit2');
  if(!offen){if(eins||zwei&&!live()){pressed.delete('Digit1');pressed.delete('Digit2');auf()}else if(mouse.click&&clickR(...KN())){mouse.click=false;auf()}return}
  if(tick-t0>8&&(eins||zwei)){pressed.delete('Digit1');pressed.delete('Digit2');return waehle(zwei?1:0)}
  if(pressed.has('Escape')){pressed.delete('Escape');return spaet()}
  if(mouse.click){for(const i of[0,1])if(clickR(...karte(i))){mouse.click=false;if(tick-t0>8)waehle(i);return}if(clickR(...SP())){mouse.click=false;spaet()}}}
 // Auch Bauten und Truppen fragen hier nach (survival_upgrade.js, survival_truppen.js): ein Tipp auf die Karte darf nicht den Turm dahinter treffen
 const ueber=q=>{if(!q||!frei())return false;const in_=r=>q.x>=r[0]&&q.x<=r[0]+r[2]&&q.y>=r[1]&&q.y<=r[1]+r[3];return offen?in_(SP())||in_(karte(0))||in_(karte(1)):in_(KN())};
 {const s0=stepArena;stepArena=function(){try{bedienen()}catch(e){if(!bedienen.f){bedienen.f=1;console.error('ENTWICKELN',e)}}s0();if(an()&&!gast())try{rechne()}catch(e){if(!rechne.f){rechne.f=1;console.error('ENTWICKLUNG',e)}}}}
 {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||ueber(q)}}

 // ---------------------------------------------------------- BILD: Balken, Knopf, Karten, Ansage
 const HELL='#ffffff',MATT='#b8c8d8';
 function fuell(p){const g=grenze(),s=EVOS.stufe(p.evo),x=ex(p);if(s>=3)return-1;const a=s?g[s-1]:0;return clamp((x-a)/(g[s]-a),0,1)}
 // Kleiner Balken unter dem eigenen Leben (HUDK.balken kommt aus arena3d.js mit me = eigener Held)
 const balkenHaken=()=>{if(balkenHaken.da||typeof HUDK==='undefined')return;balkenHaken.da=1;const b0=HUDK.balken;HUDK.balken=function(x,y,w,h,p,c,ich){const r=b0.apply(this,arguments);if(ich&&an()&&p&&p.isHero!==false&&EVOS.da(p.ci)&&!p.down){const f=fuell(p);if(f>=0){const v=y+12.4,voll=f>=1,b=w-4;ctx.fillStyle='#02101c';ctx.fillRect(x-b/2-.8,v-.8,b+1.6,3.4);ctx.fillStyle='#2c2348';ctx.fillRect(x-b/2,v,b,1.8);ctx.fillStyle=voll?tick%30<15?'#fff2b0':'#ffd040':'#b48cff';ctx.fillRect(x-b/2,v,b*f,1.8)}}return r}};
 function karteMalen(i,p){const s=EVOS.stufe(p.evo),F=EVOS.held(p.ci).st[s][i],[x,y,w,h]=karte(i),e=ease(clamp((tick-t0-i*3)/12,0,1)),ueb=!TOUCH.on&&mouse.x>=x&&mouse.x<=x+w&&mouse.y>=y&&mouse.y<=y+h;ctx.save();ctx.globalAlpha*=e;ctx.translate(0,(1-e)*24-(ueb?2:0));
  HUDK.platte(x,y,w,h,{f:'#101c2c',r:9,a:.94,rand:F.c});const g=ctx.createLinearGradient(0,y,0,y+76);g.addColorStop(0,F.c);g.addColorStop(1,'rgba(16,28,44,0)');ctx.save();ctx.globalAlpha*=.42;ctx.fillStyle=g;HUDK.pfad(x+2,y+2,w-4,80,8);ctx.fill();ctx.restore();
  let B=null;try{B=typeof EVO3!=='undefined'&&EVO3.bild?EVO3.bild(p.ci,s+1,i):null}catch(q){}
  if(B){const k=Math.min(70/B.width,76/B.height);ctx.imageSmoothingEnabled=true;ctx.drawImage(B,x+38-B.width*k/2,y+80-B.height*k,B.width*k,B.height*k)}
  else{const cx=x+38,cy=y+44;ctx.save();ctx.translate(cx,cy);ctx.rotate(tick*.01);ctx.fillStyle=F.c;for(let j=0;j<8;j++){ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(0,j%2?-20:-30);ctx.lineTo(5,0);ctx.fill()}ctx.restore();circ(ctx,cx,cy,13,'#101c2c');ST.gross(String(s+1),cx,cy-7,13,F.c)}
  ANZ.zeile(F.n,x+w/2,y+6,w-12,HELL);ANZ.zeilen(F.d,x+(w+76)/2-2,y+26,w-84,6,8,'#e8f2ff');
  ctx.fillStyle='rgba(200,220,255,.2)';ctx.fillRect(x+8,y+84,w-16,.8);
  [['a','ANGRIFF'],['s','SPEZIAL'],['u','ULTIMATE']].forEach(([k,n],j)=>{const v=y+88+j*25.5;txt(n,x+9,v,5,F.c,'left',null);ANZ.zeilen(F.sk[k],x+w/2,v+7.5,w-14,2,7,MATT)});
  if(!TOUCH.on){circ(ctx,x+w-11,y+11,6.5,'#02101c');txt(String(i+1),x+w-11,y+8,6,F.c,'center',null)}ctx.restore()}
 function malen(){if(!an())return;ansage();if(!frei()||typeof overlayUp==='function'&&overlayUp())return;const p=me(),[x,y,w,h]=KN(),s=EVOS.stufe(p.evo)+1;ctx.save();
  if(offen){ctx.fillStyle='rgba(2,8,18,.34)';ctx.fillRect(-OX,KY-16,CW,KH+22);ANZ.zeile('STUFE '+s+' - WAEHLE DEINEN WEG',W/2,KY-12,300,'#ffe48a');karteMalen(0,p);karteMalen(1,p);
   ST.knopf(...SP(),'SPAETER',{art:'norm',g:6})}
  else if(!belegt()){const g=.5+.5*Math.sin(tick*.12);ctx.save();ctx.globalAlpha*=.35+.4*g;ctx.shadowColor='#ffd040';ctx.shadowBlur=0;ctx.strokeStyle='#ffe48a';ctx.lineWidth=2+g*2;HUDK.pfad(x-3-g,y-3-g,w+6+2*g,h+6+2*g,9);ctx.stroke();ctx.restore();ST.knopf(x,y,w,h,TOUCH.on?'ENTWICKELN':'ENTWICKELN [1]',{art:'gold',g:TOUCH.on?8:6})}
  ctx.restore()}
 // Ansage: Stufe 3 gross und fuer alle, Stufe 1 und 2 klein nur beim eigenen Helden
 const hoer=e=>{if(!e||e.a!=='evo'||!EVOS.da(e.ci))return;const F=EVOS.held(e.ci).st[e.st-1][e.w],ich=e.s===mySlot();if(e.st<3&&!ich)return;ANS={t:tick+(e.st===3?WM-10:20),D:e.st===3?150:90,n:F.n,c:F.c,g:e.st===3,wer:ich?'DU BIST':CHARS[e.ci].short||CHARS[e.ci].n}};
 function ansage(){const A=ANS;if(!A)return;const d=tick-A.t;if(d<0)return;if(d>A.D){ANS=null;return}
  if(!A.g){HUDA.banner(A.n,A.c,62,d,A.D,8);return}
  const e=ease(clamp(d/8,0,1)),o=ease(clamp((A.D-d)/14,0,1)),y=74;ctx.save();ctx.globalAlpha*=Math.min(e,o);const g=ctx.createLinearGradient(-OX,0,W+OX,0);g.addColorStop(0,'rgba(4,8,20,0)');g.addColorStop(.5,'rgba(4,8,20,.72)');g.addColorStop(1,'rgba(4,8,20,0)');ctx.fillStyle=g;ctx.fillRect(-OX,y-24,CW,46);
  ctx.fillStyle=A.c;ctx.globalAlpha*=.9;ctx.fillRect(W/2-150*e,y-24,300*e,1.4);ctx.fillRect(W/2-150*e,y+21,300*e,1.4);const k=1+(1-ease(clamp(d/12,0,1)))*1.6,z=d<24?Math.sin(d*1.9)*(24-d)/24*2:0;ctx.translate(W/2+z,y);ctx.scale(k,k);txt(A.wer,0,-19,6,'#e8f2ff','center','#02101c');ST.gross(A.n,0,-9,A.n.length>15?16:21,A.c);ctx.restore()}
 if(typeof SURV!=='undefined'&&SURV.hoer)SURV.hoer(hoer);
 {const d0=drawArena;drawArena=function(){balkenHaken();const r=d0();try{malen()}catch(e){if(!malen.f){malen.f=1;console.error('ENTWICKELN-BILD',e)}}return r}}

 return{ueber,AB,ABD,LT,RT,WU,WS,FX,WT,WM,kill,werte,roh,wandle,kann,reif,ex,fxVon,karte,KN,auf,zu,sicht,nachher,E,get offen(){return offen},bereit:()=>an()&&frei()&&!offen&&!belegt(),hoer}})();

// =====================================================================================
// EK: BAUKASTEN fuer neue Wirkungen. Alles sind Geschosse a_e..., stehen also im Schnappschuss (Gaeste sehen sie) und treffen ueber AA.tr. Farbe = col als Zahl. Schaden d in Prozent wie in AH.W.
// Jeder Baustein: Regel (UPD), flaches Ersatzbild (BILD) und 3D-Bild (FX3.PROJ). o = Zugaben fuer den Treffer (kb Stoss, st Betaeubung, frz Frost, ur 'l'|'s1'|'u'), dazu nach(m) nach jedem Treffer.
//  EK.welle(p,x,y,R,d,c,o)     Druckwelle, trifft jeden einmal, wenn die Front ihn erreicht
//  EK.saeule(p,x,y,r,d,c,o)    Lichtsaeule: 14 Bilder Kreis, dann schlaegt sie ein
//  EK.komet(p,x,y,r,d,c,o)     faellt 24 Bilder vom Himmel, Einschlag mit Krater
//  EK.blitz(p,x,y,r,d,c,o)     Blitz von oben, sofort
//  EK.zacken(p,x,y,r,d,c,o)    Spitzen brechen aus dem Boden (Eis, Stein, Knochen)
//  EK.feld(p,x,y,r,n,d,c,o)    Flaeche fuer n Bilder, alle 20 Bilder d
//  EK.sichel(p,a,w,v,b,d,c,o)  fliegende Klinge, geht durch alle
//  EK.kugel(p,a,w,v,b,d,c,o)   Kugel, o.such = sucht das naechste Monster, o.durch, o.knall = {r,d}
//  EK.kette(p,m,n,d,c,R,o)     springt von m aus n mal weiter, Reichweite R
//  EK.reihe(p,a,n,ab,f)        n Punkte in Richtung a im Abstand ab, f(x,y,i) kommt nacheinander
//  EK.kranz(p,x,y,n,R,f)       n Punkte rundum im Abstand R
//  EK.spaeter(p,n,f)           f nach n Bildern. EK.nah(p,x,y,R,n) die n naechsten Monster. EK.takt(p,k,n) wahr alle n Bilder
//  EK.frisch(alt,t) ruft alt() und gibt die neuen Geschosse. EK.sturm(p,{schritt,je,ende}) haengt sich an einen laufenden Ansturm (p.stu)
//  EK.brems, EK.starr, EK.halt, EK.heil wie in survival_faehig.js
// =====================================================================================
const EK=(()=>{
 const YS=1.25,TAU=Math.PI*2,{stelle,schuss,alle,flieg,UPD,BILD}=AA,zahl=c=>typeof c==='number'?c:parseInt(String(c).slice(1),16)||0xffffff,hex=n=>'#'+((n|0)&0xffffff).toString(16).padStart(6,'0');
 const tr=(p,m,d,o)=>AA.tr(p,m,d,Object.assign({evo:1,ur:'s1',st:2,kb:1.4},o)),lebt=m=>!!m&&(m.hp>0)&&m.act!=='die'&&m.act!=='rise'&&!m.down&&!m.gone;
 const zug=(q,m,x)=>Object.assign({sx:q.x,sy:q.y},q.eo,x);
 const trifft=(q,o,m)=>{const n=tr(o,m,q.d,zug(q,m));if(n&&q.nach)q.nach(m,n);return n};
 const leg=(p,t,x,y,r,d,c,o={})=>{const{nach,...eo}=o;return stelle(p,t,x,y,r,{d,col:zahl(c),eo,nach,k3:0})};
 const spaeter=(p,n,f)=>{if(n<=0)return f();(p.evq||(p.evq=[])).push([n,f])};
 const welle=(p,x,y,R,d,c,o)=>leg(p,'ewelle',x,y,R,d,c,o),saeule=(p,x,y,r,d,c,o)=>leg(p,'esaeule',x,y,r,d,c,o),komet=(p,x,y,r,d,c,o)=>leg(p,'ekomet',x,y,r,d,c,o),blitz=(p,x,y,r,d,c,o)=>leg(p,'eblitz',x,y,r,d,c,o),zacken=(p,x,y,r,d,c,o)=>leg(p,'ezack',x,y,r,d,c,o);
 const feld=(p,x,y,r,n,d,c,o)=>{const q=leg(p,'efeld',x,y,r,d,c,o);q.n=n;return q};
 const flug=(p,t,a,w,v,b,d,c,o={})=>{const{nach,durch,such,knall,z,ax,ay,...eo}=o,q=schuss(p,t,a,w,v,b,d,{col:zahl(c),durch,such,knall,nach,o1:Object.assign({evo:1,ur:'s1',st:2,kb:1.4},eo)});if(ax!==undefined){q.x=ax;q.y=ay}return q};
 const sichel=(p,a,w,v,b,d,c,o)=>flug(p,'esichel',a,w,v,b,d,c,Object.assign({durch:1},o)),kugel=(p,a,w,v,b,d,c,o)=>flug(p,'ekugel',a,w,v,b,d,c,o);
 const nah=(p,x,y,R,n=1,ohne)=>{const L=[];for(const m of Wv.M||[]){if(!lebt(m)||ohne&&ohne.includes(m))continue;const d=Math.hypot(m.x-x,(m.y-y)*YS);if(d<R)L.push([d,m])}return L.sort((a,b)=>a[0]-b[0]).slice(0,n).map(e=>e[1])};
 function kette(p,m,n,d,c,R=90,o={}){const L=[m];let v=m,x=p.x,y=p.y;for(let i=0;i<=n&&v;i++){const q=leg(p,'ekette',x,y,8,d,c,o);q.vx=v.x-x;q.vy=v.y-y;const w=v;if(i||!o.erstohne)tr(p,w,d*Math.pow(.88,i),Object.assign({sx:x,sy:y},q.eo));if(o.nach)o.nach(w);x=v.x;y=v.y;v=nah(p,x,y,R,1,L)[0];if(v)L.push(v)}ev({k:'sfx',s:'zap',x:r1(m.x),y:r1(m.y)})}
 const reihe=(p,a,n,ab,f,takt=4)=>{const x0=p.x,y0=p.y;for(let i=0;i<n;i++)spaeter(p,i*takt,()=>f(x0+Math.cos(a)*ab*(i+1),y0+Math.sin(a)*ab*(i+1)/YS,i))};
 const kranz=(p,x,y,n,R,f,takt=0,dreh=0)=>{for(let i=0;i<n;i++){const a=dreh+i/n*TAU,g=()=>f(x+Math.cos(a)*R,y+Math.sin(a)*R/YS,i,a);takt?spaeter(p,i*takt,g):g()}};
 // Geschosse, die alt() gerade neu gelegt hat (t = Art oder leer): so findet man die Stelle der Ultimate
 const frisch=(alt,t)=>{const L=Wv.proj.length;alt();return Wv.proj.slice(L).filter(q=>!t||q.t===t)};
 // Nach alt() eines Ansturms (p.stu): eigene Teile an schritt, je Treffer und Ende haengen
 const sturm=(p,o)=>{const S=p.stu;if(!S)return false;for(const k of['schritt','je','ende'])if(o[k]){const f0=S[k];S[k]=x=>{const r=f0&&f0(x);o[k](x,S);return r}}return true};
 const takt=(p,k,n)=>{const Q=p.evt||(p.evt={});if(Q[k]===undefined||Q[k]>n)Q[k]=n;if(--Q[k]<=0){Q[k]=n;return true}return false};
 const laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 // ---------------------------------------------------------- REGELN
 UPD.a_ewandel=(q,o,k)=>{q.x=o.x;q.y=o.y;if(k>SEVO.WT||o.down)q.dead=true};
 UPD.a_ewelle=(q,o,k)=>{const D=16,R=q.r*Math.min(1,k/D);alle(q,R,m=>{if(q.hs.includes(m))return;q.hs.push(m);trifft(q,o,m)});if(k===1)laut(q,'heavy',2);if(k>D+8)q.dead=true};
 UPD.a_esaeule=(q,o,k)=>{if(k===14){alle(q,q.r,m=>trifft(q,o,m));laut(q,'magic',1)}if(k>34)q.dead=true};
 UPD.a_ekomet=(q,o,k)=>{if(k===24){alle(q,q.r,m=>trifft(q,o,m));laut(q,'heavy',3);AA.eis(q.x,q.y,q.r*.5)}if(k>46)q.dead=true};
 UPD.a_eblitz=(q,o,k)=>{if(k===3){alle(q,q.r,m=>trifft(q,o,m));laut(q,'zap',1)}if(k>16)q.dead=true};
 UPD.a_ezack=(q,o,k)=>{if(k===5){alle(q,q.r,m=>trifft(q,o,m));laut(q,'heavy',1)}if(k>44)q.dead=true};
 UPD.a_efeld=(q,o,k)=>{if(k%20===4)alle(q,q.r,m=>{const n=tr(o,m,q.d,zug(q,m,{st:0,kb:0,dt:true}));if(n&&q.nach)q.nach(m,n)});if(k>q.n)q.dead=true};
 UPD.a_ekette=(q,o,k)=>{if(k>12)q.dead=true};
 UPD.a_esichel=(q,o)=>{flieg(q,o,hex(q.col))};
 UPD.a_ekugel=(q,o,k)=>{if(q.such&&k>4){if(!lebt(q.zi)||q.hs.includes(q.zi)){q.zi=null;if(k%4===0){let b=null,bd=170;for(const m of Wv.M){if(!lebt(m)||q.hs.includes(m))continue;const d=Math.hypot(m.x-q.x,(m.y-q.y)*YS);if(d<bd){bd=d;b=m}}q.zi=b}}
   if(q.zi){const v=Math.hypot(q.vx,q.vy*YS)||3,dx=q.zi.x-q.x,dy=(q.zi.y-q.y)*YS,L=Math.hypot(dx,dy)||1,w=.22;let vx=q.vx+(dx/L*v-q.vx)*w,vy=q.vy*YS+(dy/L*v-q.vy*YS)*w;const l=Math.hypot(vx,vy)||1;q.vx=vx/l*v;q.vy=vy/l*v/YS;q.z=K3D.hAt(q.x,q.y)}}
  flieg(q,o,hex(q.col));if(q.dead&&q.knall)welle(o,q.x,q.y,q.knall.r,q.knall.d,q.col,q.knall.o)};
 // ---------------------------------------------------------- FLACHES ERSATZBILD (SURVIVAL laeuft nur in 3D, das hier sieht man hoechstens beim Laden)
 for(const t of['ewandel','ewelle','esaeule','ekomet','eblitz','ezack','efeld','ekette','esichel','ekugel'])BILD['a_'+t]={B:q=>q.r+4,H:null,b:(q,k)=>{ctx.strokeStyle=hex(q.col);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x,q.y,q.r,q.r*.6,0,0,7);ctx.stroke()}};

 // ---------------------------------------------------------- 3D
 const B3={};                                                         // Netze, auch fuer die Heldendateien: EK.B3.klinge.zeig(x,y,z,{a,n,r,s,c})
 if(typeof FX3!=='undefined'&&FX3.an!==undefined&&typeof H3N!=='undefined'&&H3N){
  const{decke,modell:modell0,ball,spane,brocken,bogen,stern,rn,hg,ERDE,STEIN}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,W='#ffffff',sin=Math.sin,cos=Math.cos,
   // Netze erst bauen, wenn wirklich eine Runde mit Entwicklungen laeuft: die anderen Spielarten zahlen nichts dafuer
   modell=(bau,n,o)=>{const m=modell0(bau,n,o),t=FX3.TEIL[FX3.TEIL.length-1],n0=t.netze,j0=t.je,w0=t.weg;let A0=null,da=false;t.netze=(...a)=>{A0=a;da=false;if(EVOS.an()){da=true;n0(...a)}};t.je=k=>{if(!da&&A0&&EVOS.an()){da=true;n0(...A0)}if(da)j0(k)};t.weg=sc=>{if(da)w0(sc);da=false;A0=null};return m},
   glut=(f,n,o)=>modell(()=>{H.GL=2;f()},n,Object.assign({rand:.3,schatten:false},o));
  // Alle weiss gebaut, die Farbe kommt je Kopie. Masse: rund 10 gross
  B3.klinge=glut(()=>{for(let i=0;i<9;i++){const a=(i-4)*.3,b=(i-3)*.3;if(i<8){const u=1-Math.abs(i-3.5)/4.4,r0=10-u*4.6;H.rohr([[cos(a)*8.6-2,0,sin(a)*10.5],[cos(b)*8.6-2,0,sin(b)*10.5]],[1.2*u+.25,1.2*(1-Math.abs(i-2.5)/4.4)+.25],i%2?'#ffffff':'#f2f6ff',5)}}},60,{rand:.35});
  B3.kugel=glut(()=>H.kug(0,0,0,5,5,5,W,{n:11,m:8}),90,{rand:.6});
  B3.funke=glut(()=>H.kug(0,0,0,1,1,1,W,{n:6,m:4}),160,{rand:.18});
  B3.strahl=glut(()=>H.dreh([[0,1],[10,.86]],{c:W,n:10,sh:[.94,1.05]}),40,{rand:.05});       // 10 hoch, Halbmesser 1: s = [r,h/10,r]
  B3.zacke=modell(()=>{H.GL=1;H.dreh([[-1,2.3],[2,2],[10,.08]],{c:W,n:5,sh:[.66,1.18]})},170,{rand:.35});
  B3.zack=glut(()=>H.rohr([[0,0,0],[1.5,2.4,.3],[-.7,4,-.3],[1.3,6.6,.4],[-.4,8,0],[.4,10,0]],[.3,.6,.6,.6,.5,.3],W,4),60,{rand:.25});
  B3.stein=modell(()=>H.kug(0,0,0,5,4.4,5,W,{n:7,m:5,e:.8}),40,{rand:.5});
  B3.flamme=glut(()=>H.dreh([[-.6,.2],[.6,1.35],[1.8,1.5],[3.4,.95],[5,.4],[6.6,.03]],{c:W,n:7,sh:[1,.86]}),150,{rand:.28});
  B3.schwert=glut(()=>{H.dreh([[0,.05],[3,1.5,.5],[24,1.9,.6],[27,1.4,.5]],{c:W,n:6,sh:[.84,1.1]});H.rohr([[0,27.5,-5],[0,27.5,5]],[1,1],'#ffe08a',5);H.rohr([[0,27.5,0],[0,34,0]],[.8,.9],'#8a6a3a',5)},40,{rand:.4});   // Spitze unten am Nullpunkt
  B3.feder=glut(()=>H.dreh([[-3,.15,.1],[-1,.5,.25],[2,1.9,.3,-.2],[6,2.2,.3,-.5],[9.6,1.1,.25,-1.1],[11.6,.05,.05,-1.8]],{c:W,n:7,sh:[.8,1.15]}),120,{rand:.3});
  const mixh=(a,b,t)=>{const A=zahl(a),B=zahl(b);let r=0;for(const s of[16,8,0])r|=Math.round((A>>s&255)+((B>>s&255)-(A>>s&255))*t)<<s;return hex(r)},HE=new Map(),hell=c=>{let r=HE.get(c);if(!r)HE.set(c,r=mixh(c,'#ffffff',.55));return r},DU=new Map(),dunkel=c=>{let r=DU.get(c);if(!r)DU.set(c,r=mixh(c,'#000000',.6));return r},HX=new Map(),fa=n=>{let r=HX.get(n);if(!r)HX.set(n,r=hex(n));return r};
  Object.assign(B3,{hell,dunkel,fa,mixh});
  // P(name,f): f(p Geschoss, m Gedaechtnis, g Boden, z, k Alter, neu erstes Bild, c Farbe, jung wahr, wenn dieses Bild ein neuer Spielschritt ist)
  const P=B3.P=(t,f)=>{WEG['a_'+t]=true;PROJ['a_'+t]=(p,m,g,z)=>{if(typeof A3D!=='undefined'&&!A3D.on&&!Wv.evoV)return;const neu=!m.e,k=p.age,jung=m.k!==k;m.e=1;m.k=k;f(p,m,g,z,k,neu,fa(p.col),jung)}};
  const kreis=(m,n,art,x,y,z,o)=>{let b=m[n];if(!b||b.t>=b.l)b=m[n]=decke(art,x,y,z,Object.assign({l:9999,aus:10,g:8},o));b.x=x;b.y=y;b.z=z;b.m=FX3.W.bt();return b};B3.kreis=kreis;
  // VERWANDLUNG: Licht sammelt sich, Saeule bis in den Himmel, Einschlag mit Ringen und Splittern
  P('ewandel',(p,m,g,z,k,neu,c,jung)=>{const x=p.x,r=p.r,M=SEVO.WM,h=hell(c);kreis(m,'d',2,x,g+1,z,{r:r*.9,c,c2:'#ffffff',g:20});
   if(k<M){const u=k/M;for(let i=0;i<10;i++){const a=i*.628+k*.09,q=r*(1.15-u)*(.75+.25*sin(i*3));B3.funke.zeig(x+cos(a)*q,g+4+u*40*((i*.37)%1)+u*u*20,z+sin(a)*q,{s:1.6+u*1.8,c:i%2?c:h})}
    B3.strahl.zeig(x,g,z,{s:[(1-u)*2+u*u*r*.14,26*u,(1-u)*2+u*u*r*.14],c:h});if(jung&&k%6===0)bogen(1,x,g+1.5,z,{w:3.1416,r0:r*1.2,r1:r*.3,l:12,c,c2:h})}
   else{const u=Math.min(1,(k-M)/26),b=(1-u)*(1-u);if(b>.01){B3.strahl.zeig(x,g,z,{s:[r*.34*b,30,r*.34*b],c:h})}
    if(!m.b){m.b=1;bogen(2,x,g,z,{l:44,w:3.1416,r0:r*.5,r1:r*.42,h:0,st:150,c});for(const[f,l,q]of[[1.6,24,c],[1.1,16,'#ffffff'],[2.2,34,c]])bogen(1,x,g+1.5,z,{w:3.1416,r0:5,r1:r*f,l,c:q,c2:h});stern(x,g+24,z,r*.9,c,12);stern(x,g+24,z,r*.5,'#ffffff',8);spane(x,g+18,z,34,['#ffffff',h,c],5.2);brocken(x,g+3,z,8,STEIN(),1.8);FX3.staub(x,g,z,14,ERDE(),1.8)}
    for(let i=0;i<8;i++){const a=i*.785+k*.05,q=r*(.3+u*.5);B3.funke.zeig(x+cos(a)*q,g+6+((k*1.3+i*11)%60),z+sin(a)*q,{s:2.4*(1-u*.8),c:i%2?c:h})}}});
  P('ewelle',(p,m,g,z,k,neu,c)=>{if(!neu)return;const r=p.r;bogen(1,p.x,g+1.4,z,{w:3.1416,r0:6,r1:r*1.18,l:18,c,c2:hell(c)});bogen(1,p.x,g+1.6,z,{w:3.1416,r0:4,r1:r*.8,l:12,c:hell(c),c2:c});if(k<8){decke(0,p.x,g+1,z,{r:r*.8,l:40,c,c2:dunkel(c)});spane(p.x,g+5,z,14,['#ffffff',c],3.6);brocken(p.x,g+3,z,5,STEIN(),1.5)}});
  P('esaeule',(p,m,g,z,k,neu,c)=>{const r=p.r;if(k<14){kreis(m,'d',2,p.x,g+1,z,{r,c,c2:'#ffffff',g:10});B3.strahl.zeig(p.x,g,z,{s:[.7,24*(k/14),.7],c:hell(c)});return}
   if(!m.b){m.b=1;if(m.d)m.d.l=m.d.t+14;bogen(2,p.x,g,z,{l:22,w:3.1416,r0:r*.9,r1:r*.7,h:0,st:110,c});bogen(1,p.x,g+1.4,z,{w:3.1416,r0:4,r1:r*1.4,l:14,c,c2:hell(c)});stern(p.x,g+8,z,r*.9,c,9);spane(p.x,g+6,z,10,['#ffffff',c],3.4,{h:1.4})}
   const u=(k-14)/20,b=Math.max(0,1-u);B3.strahl.zeig(p.x,g,z,{s:[r*.42*b*b+.01,22,r*.42*b*b+.01],c:hell(c)})});
  P('ekomet',(p,m,g,z,k,neu,c,jung)=>{const r=p.r;if(k<24){kreis(m,'d',2,p.x,g+1,z,{r,c,c2:'#ffffff',g:14});const u=k/24,y=g+(1-u*u)*190,x=p.x-(1-u*u)*70,s=r*.055+.7;B3.stein.zeig(x,y,z,{a:k*.3,n:k*.22,s:s*1.1,c:dunkel(c)});B3.kugel.zeig(x+1.2,y-1.5,z,{s:s*.95,c:hell(c)});for(let i=1;i<6;i++)B3.flamme.zeig(x-i*3.4*s,y+i*8*s,z+sin(k+i)*1.5,{a:i,n:-.4,s:[s*(2.6-i*.36),s*2.4,s*(2.6-i*.36)],c:i%2?c:hell(c)});return}
   if(!m.b){m.b=1;if(m.d)m.d.l=m.d.t+6;decke(3,p.x,g+1,z,{r:r*1.05,l:60,c,c2:'#1c0e06'});decke(0,p.x,g+1.2,z,{r:r*.95,l:46,c,c2:dunkel(c)});bogen(1,p.x,g+1.5,z,{w:3.1416,r0:5,r1:r*1.5,l:20,c,c2:hell(c)});stern(p.x,g+10,z,r*1.15,c,10);spane(p.x,g+8,z,20,['#ffffff',hell(c),c],4.8);brocken(p.x,g+3,z,11,STEIN(),2);FX3.staub(p.x,g,z,8,ERDE(),1.5)}});
  P('eblitz',(p,m,g,z,k,neu,c)=>{const b=k<10&&k%4<3;if(b)for(let i=0;i<2;i++)B3.zack.zeig(p.x+(i?rn(-3,3):0),g,z,{a:(k>>1)*2.1+i,s:[(i?1.6:2.8)*(1-k*.05),17,(i?1.6:2.8)*(1-k*.05)],c:i?c:hell(c)});if(neu){bogen(1,p.x,g+1.4,z,{w:3.1416,r0:3,r1:p.r*1.2,l:12,c,c2:'#ffffff'});stern(p.x,g+6,z,p.r*.9,c,8);spane(p.x,g+5,z,10,['#ffffff',c],3.8);decke(3,p.x,g+1,z,{r:p.r*.6,l:30,c,c2:'#10131f'})}});
  P('ezack',(p,m,g,z,k,neu,c)=>{const r=p.r,n=Math.min(13,5+(r/6|0)),e=k<5?k/5*.4:k<9?1.12:k<34?1:Math.max(0,1-(k-34)/9);for(let i=0;i<n;i++){const w=i*2.399+p.x,q=i?r*.82*Math.sqrt(i/n):0,h=(i?.75+.5*((i*.618)%1):1.55)*(r*.045+.75);B3.zacke.zeig(p.x+cos(w)*q,g-1,z+sin(w)*q,{a:w,n:i?-.34*q/r:0,s:[h*.95,h*2.1*e+.01,h*.95],c:i%3?c:hell(c)})}
   if(k>=5&&!m.b){m.b=1;decke(0,p.x,g+1,z,{r:r*1.1,l:42,c,c2:dunkel(c)});bogen(1,p.x,g+1.4,z,{w:3.1416,r0:4,r1:r*1.25,l:13,c,c2:hell(c)});spane(p.x,g+6,z,9,['#ffffff',c],3.4);brocken(p.x,g+3,z,5,STEIN(),1.5)}});
  P('efeld',(p,m,g,z,k,neu,c,jung)=>{const r=p.r;kreis(m,'d',1,p.x,g+.8,z,{r,c,c2:dunkel(c)});const n=Math.min(9,3+(r/9|0));for(let i=0;i<n;i++){const w=i*2.399+(k*.012),q=r*.85*Math.sqrt((i+.5)/n),h=.8+.5*sin(k*.2+i*1.7);B3.flamme.zeig(p.x+cos(w)*q,g,z+sin(w)*q,{a:w,s:[1.3,1.1+h,1.3],c:i%3?c:hell(c)})}if(jung&&k%20===4)bogen(1,p.x,g+1.4,z,{w:3.1416,r0:r*.4,r1:r,l:12,c,c2:c,le:.5})});
  P('ekette',(p,m,g,z,k,neu,c)=>{if(k>9)return;const dx=p.vx,dz=p.vy*YS,L=Math.hypot(dx,dz)||1,y=g+18;B3.zack.zeig(p.x,y,z,{a:Math.atan2(dz,dx),n:-1.5708,s:[1.9-k*.12,L/10,1.9-k*.12],c:k%4<2?hell(c):c});if(neu){stern(p.x+dx,y,z+dz,16,c,7);spane(p.x+dx,y,z+dz,5,['#ffffff',c],2.8)}});
  P('esichel',(p,m,g,z,k,neu,c,jung)=>{const a=Math.atan2(p.vy*YS,p.vx),s=p.r/10*1.25,y=g+11;B3.klinge.zeig(p.x,y,z,{a,r:sin(k*.4)*.12,s:[s,s*1.5,s],c:hell(c)});B3.klinge.zeig(p.x-cos(a)*4*s,y-1,z-sin(a)*4*s,{a,s:[s*.95,s,s*.92],c});if(jung&&k%2===0)spane(p.x,y,z,2,['#ffffff',c],1.8,{a:a+3.14,w:.5})});
  P('ekugel',(p,m,g,z,k,neu,c,jung)=>{const a=Math.atan2(p.vy*YS,p.vx),s=Math.max(.5,p.r/9),y=g+15+sin(k*.25)*1.5;B3.kugel.zeig(p.x,y,z,{s:s*(1+.08*sin(k*.8)),c:hell(c)});for(let i=1;i<5;i++)B3.kugel.zeig(p.x-cos(a)*i*4.6*s,y+sin(k*.5+i)*.8,z-sin(a)*i*4.6*s,{s:s*(.86-i*.17),c});if(jung&&k%3===0)ball(p.x,y,z,2.2*s,c,{l:14})})}
 const F=typeof SFAEHIG!=='undefined'?SFAEHIG:{};
 return{tr,lebt,leg,spaeter,welle,saeule,komet,blitz,zacken,feld,flug,sichel,kugel,kette,reihe,kranz,nah,takt,frisch,sturm,zahl,hex,B3,um:alle,brems:F.brems,starr:F.starr,halt:F.halt,heil:F.heil}})();
