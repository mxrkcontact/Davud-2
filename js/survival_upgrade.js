// Fallen Thrones - SURVIVAL: AUSBAU-WEGE der Bauten (Runde 4, Welle 2). Liste, Zahlen, Zeichen und die Tafel zum Waehlen. Wirkungen im Kampf, Kauf und Schnappschuss: survival_bau.js. 3D-Formen: bauten3d.js.
// Bau: b.lv 1 bis 3, b.w1 = Weg der Stufe 2, b.w2 = Weg der Stufe 3 (Schluessel aus WK). WK geht als Stelle ueber das Netz: nie umsortieren, Neues nur hinten anhaengen (elite und mehr gibt es nicht mehr, sie halten nur ihre Stelle).
// Stufe 4 (b.lv 4): keine neue Wahl, w1 und w2 bleiben. wege() gibt auf Stufe 3 den Weg b.w2 zurueck, sobald Stufe 4 frei ist. Namen, Texte und Zahlen: survival_stufe4.js (STUFE4).
// Alle Wege einer Stufe kosten gleich viel (BAU.ausZiel). Zahlen in Z sind Startwerte, kein Balance-Test.
// Tafel: Tipp oder Klick auf einen eigenen Bau, Knopf AUSBAU oder Taste E in der Naehe. Nur in der Pause. Karten 1 bis 3, E oder ZU schliesst, bei der Kaserne fuehrt KREIS (Taste C) zur Aufstellung der Truppen.
// Sie steht links wie die Leiste des Haendlers (Wunsch des Nutzers 22.12., Anordnung nach Bloons TD 6): oben der Bau, wie er gerade aussieht, darunter die Wege mit einer Vorschau des echten Modells (BAUFOTO, survival_vorschau.js), bei der Kaserne die Truppe, die herauskommt.
// Solange sie offen ist, gilt overlayUp: der Held steht, die Kamera dreht nicht. Vom Nutzer gewaehlt: Aufbau V1b (Logos links, Kaufknopf mit grossem Bild rechts) und Farben V2b (Flaeche in den Farben der Typen, Kombis mit Verlauf).
// =====================================================================================
const SUPG=(()=>{
 const YS=1.25,WK=['schnell','schwer','salve','eis','gift','sturm','feuer','flamme','doppel','splitter','frost','inferno','ritter','schuetze','tank','elite','mehr'];
 const TRP=['ritter','schuetze','tank'];   // Kaserne: auf Stufe 2 und 3 dieselbe Wahl, beide zusammen ergeben die Endform (TRUPPEN.paar)
 // Baum: [Wege der Stufe 2, {erster Weg: Wege der Stufe 3}]
 const BAUM={arrow:[['schnell','schwer'],{schnell:['salve','eis'],schwer:['gift','sturm']}],mortar:[['feuer','flamme'],{feuer:['doppel','splitter'],flamme:['frost','inferno']}],spawn:[['ritter','schuetze','tank'],{ritter:TRP,schuetze:TRP,tank:TRP}]};
 // n Name, d ein Satz Wirkung, k dasselbe ganz kurz (fuer flache Zeilen), c Farbe (auch der Geschosse und Flaechen)
 const WG={
  schnell:{n:'DAUERFEUER',d:'Schiesst fast doppelt so schnell',c:'#ffd84a'},schwer:{n:'DURCHSCHLAG',d:'Pfeil fliegt durch 3 Monster',c:'#c8d4e4'},
  salve:{n:'DREIERSALVE',d:'Drei Pfeile auf einmal im Faecher',c:'#ffa030'},eis:{n:'EISPFEILE',d:'Treffer machen Monster langsam',c:'#7fdcff'},
  gift:{n:'GIFTPFEILE',d:'Vergiftet, Schaden laeuft weiter',c:'#8ae04a'},sturm:{n:'STURMBOLZEN',d:'Riesiger Pfeil stoesst Monster weg',c:'#b48aff'},
  feuer:{n:'SCHNELLFEUER',d:'Wirft Granaten viel schneller',c:'#ffc040'},flamme:{n:'BRANDGRANATE',d:'Der Boden brennt nach dem Einschlag',c:'#ff6a2a'},
  doppel:{n:'DOPPELROHR',d:'Wirft zwei Granaten auf einmal',c:'#ffe070'},splitter:{n:'SPLITTER',d:'Sechs Splitter fliegen nach allen Seiten',c:'#e8b890'},
  frost:{n:'FROSTFELD',d:'Eis statt Feuer: Monster kriechen',c:'#8fe4ff'},inferno:{n:'INFERNO',d:'Groesseres Feuer, brennt viel laenger',c:'#ff4020'},
  ritter:{n:'RITTER',d:'Kaempfen mit dem Schwert, ausgewogen',k:'Nahkampf mit dem Schwert',c:'#ff7a5e'},schuetze:{n:'SCHUETZE',d:'Schiessen Pfeile aus der Ferne',k:'Fernkampf mit Pfeilen',c:'#8fe05a'},tank:{n:'TANK',d:'Viel Leben, zieht Monster auf sich',k:'Zieht Monster auf sich',c:'#5fb0ff'},
  // Endformen der Kaserne (keine Wege, nur Anzeige: zeig)
  torwacht:{n:'TORWAECHTER',d:'Schlaegt sein Tor zu: Druckwelle wirft alle weg',k:'Druckwelle wirft alle weg',c:'#a8c4e8'},kettenhammer:{n:'KETTENHAMMER',d:'Schleudert die Stachelkugel im Kreis',k:'Stachelkugel im Kreis',c:'#ff9a5a'},donnerschlund:{n:'DONNERSCHLUND',d:'Kanone, feuert eine riesige Glutkugel',k:'Feuert riesige Glutkugel',c:'#ff7a2a'},
  riesenklinge:{n:'RIESENKLINGE',d:'Dreht sich, Klingen fliegen ringsum',k:'Klingen fliegen ringsum',c:'#ff6a5a'},speersturm:{n:'SPEERSTURM',d:'Nahkampf, dazu ein Blitzspeer durch alle',k:'Nahkampf und Blitzspeer',c:'#8fd8ff'},himmelsschuetze:{n:'HIMMELSSCHUETZE',d:'Schiesst weit, laesst Pfeile regnen',k:'Laesst Pfeile regnen',c:'#c8f070'},
  ...STUFE4.W};
 // Was die Karte fuer Weg w an Bau b zeigt: bei der Kaserne auf dem Weg zu Stufe 3 die Endform
 const zeig=(b,w)=>(b.lv||1)===3?STUFE4.form(b)||w:b.ty==='spawn'&&(b.lv||1)===2?TRUPPEN.paar(b.w1,w):w;
 // ---------------------------------------------------------- ZAHLEN. f Schaden mal Grundwert (TYP.dm), cd Takt in Bildern. Der zweite Weg ueberschreibt den ersten
 //  Turm: durch Monster je Pfeil, weit fliegt bis ans Ende der Reichweite, faecher Winkel, v Tempo, kb Rueckstoss, brems bremst (90 Bilder), gift Schaden je Sekunde als Anteil am Treffer, gt Dauer in Bildern
 //  Moerser: kreis Radius, zwei zweite Granate, split Schaden je Splitter als Anteil, fl Bodenflaeche {art, r Radius, t Bilder, d Schaden je Sekunde als Anteil am Treffer}
 //  Kaserne: nichts, ihre Zahlen stehen in survival_truppen.js
 const GRUND={arrow:{f:1,cd:36},mortar:{f:1,cd:105,kreis:34},spawn:{}};
 const Z={schnell:{f:1.15,cd:20},schwer:{f:1.9,cd:36,durch:3,weit:1},
  salve:{f:1.1,cd:22,faecher:[0,-.17,.17],weit:1},eis:{f:1.6,cd:19,brems:1},gift:{f:2.1,cd:34,durch:3,weit:1,gift:.3,gt:240},sturm:{f:3.6,cd:46,durch:5,weit:1,v:8,kb:9,gross:1},
  feuer:{f:1.2,cd:62,kreis:38},flamme:{f:1.5,cd:105,kreis:40,fl:{art:'flamme',r:36,t:240,d:.3}},
  doppel:{f:1.6,cd:64,kreis:42,zwei:1},splitter:{f:1.8,cd:62,kreis:42,split:.5},frost:{f:2.3,cd:100,kreis:46,fl:{art:'frost',r:50,t:300}},inferno:{f:2.1,cd:100,kreis:46,fl:{art:'inferno',r:54,t:420,d:.35}},
  ritter:{},schuetze:{},tank:{}};
 const cache={},hoch4={},werte4=b=>{const F=STUFE4.form(b),k=F+(b.w2||'');if(hoch4[k])return hoch4[k];const A=Object.assign({},GRUND[b.ty],Z[b.w1],Z[b.w2]),q=STUFE4.Z[F]||{};A.f*=q.mf||1;Object.assign(A,q);if(q.rund)A.ring={weit:1,durch:A.durch};return hoch4[k]=A};
 const werte=b=>{if(b.lv>3&&STUFE4.form(b))return werte4(b);const A=cache[b.ty]||(cache[b.ty]={}),B=A[b.w1||'']||(A[b.w1||'']={});return B[b.w2||'']||(B[b.w2||'']=Object.assign({},GRUND[b.ty],Z[b.w1],Z[b.w2]))};   // laeuft je Bau und Schritt: kein zusammengesetzter Schluessel
 // Was steht an diesem Bau zur Wahl? Leer, wenn er voll ausgebaut ist
 const wege=b=>{const B=b&&BAUM[b.ty],lv=b&&b.lv||1;return!B||lv>3?[]:lv===3?STUFE4.form(b)&&b.w2&&STUFE4.frei()?[b.w2]:[]:lv===1?B[0]:B[1][b.w1]||[]};

 // ---------------------------------------------------------- BEDIENUNG. UI: id Bau der offenen Tafel, tap moeglicher Tipp (Finger)
 const UI={id:null,t0:0,tap:null,neu:0};
 const an=()=>typeof SURV!=='undefined'&&SURV.an(),ich=()=>Wv.P[mySlot()],geld=()=>Wv.srv.geld[mySlot()]|0;
 const bau=()=>UI.id==null||!an()?null:(Wv.bau||[]).find(b=>b.id===UI.id&&b.o===mySlot()&&BAU.lebt(b))||null;
 const laden=()=>typeof HAENDLER!=='undefined'&&HAENDLER.offen();
 const darf=()=>an()&&!Wv.ka&&scene==='arena'&&BAU.pause()&&!!ich()&&!ich().gone&&!laden();
 const offen=()=>UI.id!=null&&darf()&&!!bau();
 function auf(b){if(!b||!darf()||b.o!==mySlot()||!BAU.lebt(b))return false;BAU.zu();if(typeof TRUPPEN!=='undefined')TRUPPEN.zu();UI.id=b.id;UI.t0=tick;UI.neu=1;sfx('select');return true}
 function zu(){UI.id=null}
 function kreis(){const b=bau();zu();if(b&&b.ty==='spawn')TRUPPEN.wahl(b.id)}
 // Karte j: Weg kaufen oder reparieren (Stufe 3 mit freier Stufe 4: Karte 0 kauft, 1 repariert). Reicht das Geld nicht, bleibt die Tafel offen
 function nimm(j){const b=bau();if(!b)return;const L=wege(b),z=BAU.ausZiel(b,L.length?0:1);if(L.length&&b.lv===3&&j===1){const r=BAU.ausZiel(b,1);if(!r||r.voll)sfx('block');else if(BAU.wunschAus(b))zu();return}if(L.length?!L[j]:j>0)return;if(!z||z.voll){sfx('block');return}if(BAU.wunschAus(b,L[j]))zu()}
 // Eigener Bau unter einem Bildpunkt. Steht eine eigene Truppe naeher am Finger, gehoert der Tipp ihr (survival_truppen.js), genauso Fahne und Knoepfe des Kreises
 const rIn=(q,r)=>q.x>=r[0]&&q.x<r[0]+r[2]&&q.y>=r[1]&&q.y<r[1]+r[3];
 function unter(q){if(!darf()||typeof A3D==='undefined'||!A3D.on||BAU.UI.wahl||BAU.UI.art||BAU.hudBei(q)||exitHit(q)||typeof SEVO!=='undefined'&&SEVO.ueber(q))return null;const s=mySlot();
  if(TOUCH.on&&!offen()&&btnLayout().some(b=>Math.hypot(q.x-b.x,q.y-b.y)<b.r+6))return null;
  if(TRUPPEN.offen()){const f=TRUPPEN.fahne();if(f&&Math.hypot(q.x-f.x,q.y-f.y)<18||TRUPPEN.knoepfe().some(k=>rIn(q,k.r)))return null}
  let b=null,bd=1;const pr=(x,y,z,R,k,o)=>{const p=BAU.bild(x,y,z);if(!p)return;const d=Math.hypot(q.x-p.x,(q.y-p.y)*.8)/Math.max(R,k*p.s);if(d<bd){bd=d;b=o}};
  for(const k of Wv.bau||[])if(k.o===s&&BAU.lebt(k))pr(k.x,k.y,k.z+(k.ty==='arrow'?26:16),16,24,k);
  for(const a of Wv.al)if(a.trp&&a.bes===s&&a.act!=='die')pr(a.x,a.y,K3D.hAt(a.x,a.y)+14,11,15,null);return b}
 // Druck und Loslassen. Laeuft VOR den Zuhoerern von system.js und survival_truppen.js (window, capture): ist die Tafel dann offen, nimmt der Truppen-Kreis den Tipp nicht (BAU.offen)
 function runter(q,p,finger){UI.tap=null;if(offen())return false;const b=unter(q);if(!b)return false;if(finger){UI.tap={p,id:b.id,x:q.x,y:q.y,t:tick};return false}return auf(b)}
 function weiter(q,p){if(UI.tap&&UI.tap.p===p&&Math.hypot(q.x-UI.tap.x,q.y-UI.tap.y)>7)UI.tap=null}   // gezogen: Steuerkreis oder Kamera
 function hoch(p,ab){const T=UI.tap;if(!T||T.p!==p)return false;UI.tap=null;return!ab&&tick-T.t<18&&auf((Wv.bau||[]).find(b=>b.id===T.id))}
 if(typeof cv!=='undefined'&&cv&&typeof addEventListener==='function'){const h=(n,f)=>addEventListener(n,e=>{if(e.target===cv&&an()&&scene==='arena')f(e)},true);
  h('pointerdown',e=>{if(e.pointerType==='touch'||!e.button)runter(cpos(e),e.pointerId,e.pointerType==='touch')});h('pointermove',e=>{if(UI.tap)weiter(cpos(e),e.pointerId)});h('pointerup',e=>hoch(e.pointerId));h('pointercancel',e=>hoch(e.pointerId,1))}
 function stepUI(){if(UI.id==null)return;if(!offen()){zu();return}
  if(pressed.has('KeyE')){pressed.delete('KeyE');sfx('select');return zu()}
  if(pressed.has('KeyC')&&bau().ty==='spawn'){pressed.delete('KeyC');return kreis()}
  for(let j=0;j<3;j++)if(pressed.has('Digit'+(j+1))){pressed.delete('Digit'+(j+1));return nimm(j)}
  if(!mouse.click)return;if(tick-UI.t0<6){mouse.click=false;return}
  const T=lage(),q={x:mouse.x,y:mouse.y};if(rIn(q,T.r)){mouse.click=false;const k=T.K.find(k=>rIn(q,k.r));if(k){if(k.k==='zu'){sfx('select');zu()}else if(k.k==='kreis')kreis();else nimm(k.k)}return}
  if(BAU.hudBei(q))return;   // WEITER, AUSBAU, HAENDLER: survival_hud.js
  mouse.click=false;const b=unter(q);if(b&&b.id!==UI.id)auf(b);else{sfx('select');zu()}}   // Tipp auf einen anderen Bau wechselt, daneben schliesst
 {const s0=stepArena;stepArena=function(){try{stepUI()}catch(e){console.error('SUPG',e)}s0()}}
 {const o0=overlayUp;overlayUp=function(){return offen()||o0()}}
 // Solange die Tafel offen ist, ruhen die Handy-Knoepfe sowieso: dann werden sie auch nicht gemalt (wie beim Haendler)
 {const t0=drawTouch;drawTouch=function(...a){if(scene==='arena'&&offen())return;return t0(...a)}}
 {const e0=arEvoHit;arEvoHit=function(q){if(e0(q))return true;try{return offen()||!TOUCH.on&&!!unter(q)}catch(e){return false}}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);UI.id=UI.tap=null;return r}}

 // ---------------------------------------------------------- LAGE der Tafel, fest links: r = ganze Flaeche, kopf = Bild des Baus, K = Knoepfe ({k: 0..2 Weg (0 auch REPARIEREN), 'zu', 'kreis'}), Z = Zeilen der schon gekauften Wege (nur voll ausgebaut)
 const TW=188,TY=28,KH=54,ZY=TY+91,ZH=143;
 function lage(){const b=bau(),x=-OX+12+Math.min(6,OX*.2),n=wege(b).length,K=[],Z=[],g=3;
  if(n&&b.lv===3)K.push({k:0,r:[x,ZY,TW,ZH-26-g]},{k:1,rep:1,r:[x,ZY+ZH-26,TW,26]});
  else if(n){const h=(ZH-(n-1)*g)/n;for(let j=0;j<n;j++)K.push({k:j,r:[x,ZY+j*(h+g),TW,h]})}
  else{const m=b.ty==='spawn'&&!(b.lv>3&&STUFE4.MISCH&&TRUPPEN.zahl(b)>1)?1:2,h=(ZH-26-m*g)/m;for(let j=0;j<m;j++)Z.push([x,ZY+j*(h+g),TW,h]);K.push({k:0,r:[x,ZY+ZH-26,TW,26]})}
  K.push({k:'zu',r:[x+TW-34,TY+3,34,17]});if(b.ty==='spawn')K.push({k:'kreis',r:[x+TW-58,TY+59,58,17]});
  return{r:[x-6,TY,TW+12,ZY+ZH-TY+5],x,kopf:[x,TY+23,72,KH],K,Z}}

 // ---------------------------------------------------------- ZEICHEN je Weg, klein von Hand gemalt (rund 20 Punkte)
 const li=(c,w,...p)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<p.length;i+=2)i?ctx.lineTo(p[i],p[i+1]):ctx.moveTo(p[0],p[1]);ctx.stroke()};
 const fl=(c,...p)=>{const L=[];for(let i=0;i<p.length;i+=2)L.push({x:p[i],y:p[i+1]});poly(ctx,L,c)};
 function pfeilB(c,w=0,k=1){ctx.save();ctx.rotate(w);ctx.scale(k,k);li(OUT,3.6,-8,0,6,0);li('#e8d8b0',1.8,-8,0,6,0);fl(OUT,11,0,3.4,-4.6,3.4,4.6);fl(c,9.4,0,4.4,-3,4.4,3);fl(c,-6,0,-10,-3.4,-8.4,0,-10,3.4);ctx.restore()}
 function bombe(x,y,r,c){circ(ctx,x,y,r+1.2,OUT);circ(ctx,x,y,r,'#4a4e5a');circ(ctx,x-r*.35,y-r*.35,r*.3,'#c0c8d8');li(c,1.8,x+r*.6,y-r*.7,x+r*1.1,y-r*1.4)}
 function flammeB(x,y,k,c){ctx.save();ctx.translate(x,y);ctx.scale(k,k);fl(OUT,0,-11,5,-4,7,2,5,8,-5,8,-7,2,-3,-3);fl(c,0,-8.6,3.6,-3,5.6,2,4,6.8,-4,6.8,-5.6,2,-2,-1.6);fl('#ffe070',0,-2,2.6,3,1.6,6.4,-1.6,6.4,-2.6,3);ctx.restore()}
 function flocke(c,k=1){for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*1.0472);ctx.scale(k,k);li(c,2,0,-9,0,9);for(const s of[-1,1])li(c,1.5,-3,s*7.6,0,s*4.6,3,s*7.6);ctx.restore()}}
 const schild=(x,c)=>{fl(OUT,x-7,-9,x+7,-9,x+7,2,x,10,x-7,2);fl(c,x-5.4,-7.4,x+5.4,-7.4,x+5.4,1.4,x,7.8,x-5.4,1.4);li('#ffffff',1.6,x,-5,x,4);li('#ffffff',1.6,x-3,-2,x+3,-2)};
 const MAL={
  schnell(c){for(const[x,y]of[[-1,-5],[2,1],[-2,7]]){ctx.save();ctx.translate(x,y);pfeilB(c,0,.72);ctx.restore()}},
  schwer(c){circ(ctx,-1,0,6.6,'#5a4a70');circ(ctx,-1,0,4.4,'#241a34');ctx.save();ctx.translate(1,0);pfeilB(c,0,1.12);ctx.restore()},
  salve(c){for(const w of[-.55,0,.55]){ctx.save();ctx.translate(-7,0);ctx.rotate(w);ctx.translate(8,0);pfeilB(c,0,.74);ctx.restore()}},
  eis(c){flocke(shade(c,-.25),.95);pfeilB(c,-.6,.95)},
  gift(c){pfeilB(c,-.6,.95);for(const[x,y,r]of[[-6,-6,2.6],[6,6,3.2],[1,8,1.8]]){circ(ctx,x,y,r+1,OUT);circ(ctx,x,y,r,c)}},
  sturm(c){pfeilB(c,0,1.2);for(const[y,s]of[[-7,1],[7,-1]]){li(c,1.6,-9,y,1,y,4,y-2*s,2,y-4*s)}},
  feuer(c){bombe(3,2,5.6,c);for(const y of[-5,0,5])li(c,1.8,-11,y,-6,y)},
  flamme(c){flammeB(0,-1,1.05,c);li(c,2,-9,8.6,9,8.6)},
  doppel(c){bombe(-5,2,5,c);bombe(5,-1,5,c)},
  splitter(c){for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*1.0472+.3);fl(OUT,11.4,0,4,-3.2,4,3.2);fl(c,10,0,5,-2,5,2);ctx.restore()}circ(ctx,0,0,3.6,'#ffb040')},
  frost(c){ctx.save();ctx.translate(0,-2);flocke(c,.95);ctx.restore();li('#d8f8ff',2,-9,9,9,9)},
  inferno(c){flammeB(-6,2,.7,c);flammeB(6,2,.7,c);flammeB(0,-2,1.05,c)},
  ritter(c){li(OUT,4.6,-6,7,7,-8);li('#e8f0f8',2.6,-5,6,7,-8);li(OUT,4,-7,1,-1,7);li(c,2.2,-7,1,-1,7);li('#8a5a30',2.6,-8,9,-5,6)},
  schuetze(c){ctx.strokeStyle=OUT;ctx.lineWidth=4.2;ctx.beginPath();ctx.arc(-4,0,9,-1.25,1.25);ctx.stroke();ctx.strokeStyle='#a8703a';ctx.lineWidth=2.4;ctx.stroke();li('#f0e8d0',1,-1,-8.6,-1,8.6);pfeilB(c,0,.85)},
  tank(c){schild(0,c)},
  torwacht(c){for(const s of[-1,1]){fl(OUT,s*1,-9.4,s*9.6,-6.4,s*9.6,9.4,s*1,9.4);fl('#8a5a30',s*2.2,-7.6,s*8.4,-5.4,s*8.4,8.2,s*2.2,8.2);li(c,2,s*2.4,-2.4,s*8.2,-2.4);li(c,2,s*2.4,4.6,s*8.2,4.6)}},
  kettenhammer(c){li(OUT,4,-9,-8,-3,-3);li('#c8d0dc',2,-9,-8,-3,-3);for(let i=0;i<8;i++){const a=i*.7854;fl(OUT,3+Math.cos(a)*10,3+Math.sin(a)*10,3+Math.cos(a+.5)*5,3+Math.sin(a+.5)*5,3+Math.cos(a-.5)*5,3+Math.sin(a-.5)*5)}circ(ctx,3,3,6.6,OUT);circ(ctx,3,3,5.4,c);circ(ctx,1.2,1.2,1.6,'#ffffff')},
  donnerschlund(c){ctx.save();ctx.rotate(-.5);fl(OUT,-9,-5,4,-6,4,6,-9,5);fl('#5a6274',-7.8,-3.6,2.8,-4.6,2.8,4.6,-7.8,3.6);li('#e0aa3c',2,-3,-4,-3,4);ctx.restore();circ(ctx,6,-4,5.4,OUT);circ(ctx,6,-4,4.2,c);circ(ctx,6,-4,2,'#ffe070')},
  riesenklinge(c){for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*1.5708+.4);fl(OUT,2,-1,11,-4.6,5,3.4);fl('#e8f0f8',3.6,-.6,9,-3,5,2);ctx.restore()}circ(ctx,0,0,3.8,OUT);circ(ctx,0,0,2.6,c)},
  speersturm(c){li(OUT,4,-9,9,4,-4);li('#a8703a',2,-9,9,4,-4);fl(OUT,10.4,-10.4,7.4,.4,-.4,-7.4);fl('#e8f0f8',8.4,-8.4,6,-1.4,1.4,-6);li(OUT,3.6,-8,-6,-3,-3,-6,0,0,3);li(c,2,-8,-6,-3,-3,-6,0,0,3)},
  himmelsschuetze(c){for(const[x,y]of[[-6,-1],[0,3],[6,-2]]){ctx.save();ctx.translate(x,y);pfeilB(c,1.5708,.7);ctx.restore()}},
  // Stufe 4
  orkan(c){for(let i=0;i<8;i++){ctx.save();ctx.rotate(i*.7854+.2);fl(OUT,12.4,0,6.4,-3.6,7.6,-1,2,-1,2,1,7.6,1,6.4,3.6);fl(i%2?c:'#fff0b0',10.8,0,7.4,-2,7.4,2);ctx.restore()}circ(ctx,0,0,3.4,OUT);circ(ctx,0,0,2.2,c)},
  donner(c){fl(OUT,2,-12.4,-7.6,1.6,-1.4,1.6,-3.6,12.4,7.6,-2.6,1.4,-2.6,6.4,-12.4);fl(c,2.8,-10.6,-4.6,.2,.6,.2,-1,7.6,4.6,-1.2,-.8,-1.2,3.8,-10.6);for(const s of[-1,1])li('#ffffff',1.6,s*10,-4*s,s*7.4,0,s*10.4,4)},
  sperrfeuer(c){for(const[x,y]of[[-6,-5],[6,-6],[0,1],[-6,7],[7,6]])bombe(x,y,3.7,c)},
  vulkan(c){fl(OUT,-12,10.4,-4.6,-3.4,4.6,-3.4,12,10.4);fl('#6a4a48',-9.6,9,-3.6,-2,3.6,-2,9.6,9);fl(c,-3.6,-2,3.6,-2,2,3.4,.4,1,-1.4,5.4);for(const[x,y,r]of[[0,-8,2.6],[-6,-6,1.8],[6,-7,1.9]]){circ(ctx,x,y,r+1.1,OUT);circ(ctx,x,y,r,'#ffc040')}},
  drachenritter(c){fl(OUT,-11,-3,-6,-10.6,-2.4,-6,6,-7,12,-1.4,5,1,11.4,4,2,9.6,-7.6,8);fl(c,-8.6,-2.6,-5.6,-7.6,-2,-4.2,5.4,-5.2,9,-1.8,2,.6,7.4,4.4,1.4,7.4,-6,6.2);circ(ctx,-.6,-1.4,1.8,'#fff0a0')},
  phoenix(c){fl(OUT,0,-11.4,3,-4,12.4,-7.4,8,3.4,3.4,4.4,0,12,-3.4,4.4,-8,3.4,-12.4,-7.4,-3,-4);fl(c,0,-8.4,2,-2.2,9.6,-4.8,6.6,2,2.4,3,0,8.6,-2.4,3,-6.6,2,-9.6,-4.8,-2,-2.2);fl('#fff0a0',0,-4,1.8,1,0,5,-1.8,1)},
  golem(c){fl(OUT,-6,-11,6,-11,9.6,-4,8,8,-8,8,-9.6,-4);fl('#7d8a8c',-5,-9.4,5,-9.4,8,-3.6,6.6,6.4,-6.6,6.4,-8,-3.6);for(const s of[-1,1])circ(ctx,s*3,-3.4,1.8,c);li(c,1.8,-1,1,1.4,3,-.6,6);li(c,2,-11,10.6,11,10.6)}};
 function zeichen(w,x,y,k=1){const D=WG[w];if(!D||!MAL[w])return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(ctx,0,0,15.4,OUT);circ(ctx,0,0,14.2,shade(D.c,-.2));circ(ctx,0,0,12.8,shade(D.c,-.72));MAL[w](D.c);ctx.restore()}

 // ---------------------------------------------------------- KATEGORIEN der Kaserne (Wunsch des Nutzers 22.12.): NAHKAMPF (ritter), FERNKAMPF (schuetze), TANK. Zwei davon ergeben die Endform
 const KAT={ritter:'NAH',schuetze:'FERN',tank:'TANK'};
 // Logo: Wappen in der Farbe der Kategorie. Ohne Art ein leerer Platz mit Fragezeichen. k = 1: rund 30 hoch
 function logo(a,x,y,k=1){const c=KAT[a]?WG[a].c:'#46566a',W=(d,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(-13+d,-14+d);ctx.lineTo(13-d,-14+d);ctx.lineTo(13-d,3);ctx.quadraticCurveTo(12-d,11-d*.6,0,16-d*1.2);ctx.quadraticCurveTo(-12+d,11-d*.6,-13+d,3);ctx.closePath();ctx.fill()};
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);W(-1.4,OUT);W(0,c);W(2.2,KAT[a]?shade(c,-.72):'#1a2430');if(a==='tank'){ctx.save();ctx.scale(.86,.86);MAL.tank(c);ctx.restore()}else if(KAT[a]){ctx.save();ctx.translate(a==='schuetze'?1:0,-.5);ctx.scale(.98,.98);MAL[a](c);ctx.restore()}else txt('?',0,-6,10,'#7a8a9c','center',null);ctx.restore()}
 const plus=(x,y,s)=>{li(OUT,s*.9+1.6,x-s,y,x+s,y);li(OUT,s*.9+1.6,x,y-s,x,y+s);li('#ffffff',s*.9,x-s,y,x+s,y);li('#ffffff',s*.9,x,y-s,x,y+s)};
 // Kombi a + b, Mitte (x,y), nebeneinander oder (hoch) untereinander
 function kombi(a,b,x,y,k,hoch){const d=(hoch?20:19)*k;if(hoch){logo(a,x,y-d,k);logo(b,x,y+d,k)}else{logo(a,x-d,y,k);logo(b,x+d,y,k)}plus(x,y+(hoch?0:-1*k),Math.max(1.9,3.6*k))}
 // Satz wie ANZ.zeilen, aber mit groesster Schrift g
 const satz=(t,x,y,b,n,z,f,g)=>{const q=ANZ.passt(t,b,n,g);q.L.forEach((l,j)=>txt(l,x,y+j*z,q.g,f,'center'))};

 // ---------------------------------------------------------- TAFEL ZEICHNEN
 const flaeche=(r,c,g=6,d=0)=>{ctx.fillStyle=c;HUDK.pfad(r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d,g+d);ctx.fill()};
 const RO=['','I','II','III','IV'],FOTO=()=>typeof BAUFOTO!=='undefined'?BAUFOTO:null;
 // Preisfeld
 const preisF=(x,y,w,h,t,ok,gut)=>{flaeche([x,y,w,h],gut?'#1e3a24':ok?'#4a3a10':'#3a1414',5);ANZ.zeile(t,x+w/2,y+h/2-4,w-6,gut?'#7dff9a':ok?'#ffd040':'#ff8080')};
 // Kachel hinter einem Modell: Farbe des Wegs, oben hell, weiche Strahlen
 function kachel(r,c,g=5){const[x,y,w,h]=r,v=ctx.createRadialGradient(x+w/2,y+h*.45,2,x+w/2,y+h*.5,w*.75);v.addColorStop(0,shade(c,-.12));v.addColorStop(.6,shade(c,-.5));v.addColorStop(1,shade(c,-.74));flaeche(r,OUT,g,1.4);flaeche(r,v,g);
  ctx.save();HUDK.pfad(x,y,w,h,g);ctx.clip();ctx.globalAlpha*=.16;ctx.fillStyle='#ffffff';for(let i=0;i<8;i++){const a=i*.7854+.2,R=w+h;ctx.beginPath();ctx.moveTo(x+w/2,y+h*.55);ctx.lineTo(x+w/2+Math.cos(a)*R,y+h*.55+Math.sin(a)*R);ctx.lineTo(x+w/2+Math.cos(a+.3)*R,y+h*.55+Math.sin(a+.3)*R);ctx.fill()}ctx.restore()}
 // Bild des Baus b, wie er nach Weg w aussieht (ohne w: wie er gerade ist). Bei der Kaserne mit w die Truppe
 const fotoBau=(b,w)=>{const F=FOTO();if(!F)return null;if(!w)return F.bau(b.ty,b.lv||1,b.o,b.w1||'',b.w2||'');if(b.ty==='spawn')return F.truppe(zeig(b,w),b.o);return(b.lv||1)<2?F.bau(b.ty,2,b.o,w):F.bau(b.ty,b.lv+1,b.o,b.w1,w)};
 // Modell in den Kasten, solange das Foto noch fehlt das gemalte Zeichen
 const modell=(c,w,r,k)=>{if(FOTO()&&FOTO().mal(c,r,k))return;if(w)zeichen(w,r[0]+r[2]/2,r[1]+r[3]/2,Math.min(r[2],r[3])/34)};
 // Stufen-Punkte: n gefuellt von m, untereinander oder nebeneinander
 const punkte=(x,y,n,m,dx,dy,s=4)=>{for(let i=0;i<m;i++){const X=x+i*dx,Y=y+i*dy,q=[[X,Y-s],[X+s,Y],[X,Y+s],[X-s,Y]].map(([u,v])=>({x:u,y:v})),q2=[[X,Y-s-1.4],[X+s+1.4,Y],[X,Y+s+1.4],[X-s-1.4,Y]].map(([u,v])=>({x:u,y:v}));poly(ctx,q2,OUT);poly(ctx,q,i<n?'#ffd040':'#2c3a48')}};
 // Kopf: Bild des Baus, wie er gerade ist, Stufe, Name der Form, Leben. Bei der Kaserne steht die jetzige Truppe davor
 function kopf(b,T){const[x,y,w,h]=T.kopf,lv=b.lv||1,X=x+w+7,B=TW-w-7,sp=b.ty==='spawn',w1=sp?TRUPPEN.artVon(b):lv>3&&STUFE4.form(b)||b.w2||b.w1,D=WG[w1];kachel(T.kopf,sp?lv>1&&WG[b.w1]?WG[b.w1].c:'#7f93b4':BAU.TYP[b.ty].col||'#6a8ab0');
  if(sp){modell(fotoBau(b),null,[x+2,y+2,w*.68,h-4]);const F=FOTO();if(F)F.mal(F.truppe(w1,b.o),[x+w*.5,y+h*.3,w*.5-2,h*.7-2])}else{const c=fotoBau(b);if(c)modell(c,null,[x+3,y+2,w-6,h-4]);else BAU.ikon(b.ty,x+w/2,y+h/2+4,1.5)}
  txt('STUFE '+RO[lv],X,y+1,7,'#ffe9a0','left',null);STUFE4.an()?punkte(x+TW-34,y+4.5,lv,4,10,0,3.1):punkte(x+TW-31,y+4.5,lv,3,12,0,3.4);
  ANZ.zeile(sp?lv>3&&STUFE4.MISCH?D.n:TRUPPEN.zahl(b)+'x '+D.n:D?D.n:'GRUNDFORM',X,y+12,B,D?D.c:'#cfdce4','left',7);
  const u=clamp(b.hp/b.maxhp,0,1);const bh=sp?10:7,by=sp?y+22:y+25;flaeche([X,by,B,bh],OUT,3,1);flaeche([X,by,Math.max(4,B*u),bh],sp?u>.5?'#2f9a44':'#b83a28':u>.5?'#5fe070':'#ff7050',3);
  if(sp){txt(Math.ceil(b.hp)+'/'+b.maxhp,X+B/2,by+2,6,'#ffffff','center',null);kombi(b.w1,b.w2,X+22,y+44.5,.6)}else{txt('LEBEN '+Math.ceil(b.hp)+'/'+b.maxhp,X,y+36,5,'#cfdce4','left',null)}}
 // Farben einer Zeile. c1, c2 = Farben der beiden Typen (Turm und Moerser: zweimal die Farbe des Wegs). g Flaeche [links, Mitte, rechts], quer: Verlauf von links nach rechts, r Rand, l Leiste links, t Satz, p Preisfeld [Flaeche, Schrift]
 const FARB=(c1,c2)=>({g:[shade(c1,-.6),shade(c1===c2?c1:Q2(c1,c2),-.66),shade(c2,-.6)],quer:1,r:[shade(c1,-.1),shade(c2,-.1)],l:'#141c28',t:'#f2ece0',p:['rgba(8,10,16,.72)','#ffd040']});
 const Q2=(a,b)=>'#'+[1,3,5].map(i=>Math.round((parseInt(a.slice(i,i+2),16)+parseInt(b.slice(i,i+2),16))/2).toString(16).padStart(2,'0')).join('');
 const ARM={g:['#4a464a','#383438','#262226'],r:['#5a5254','#5a5254'],l:'#1c1a1e',t:'#c8c0c0',p:['#3a1414','#ff8080']};   // Geld reicht nicht
 const verlauf=(r,L,quer)=>{const v=quer?ctx.createLinearGradient(r[0],0,r[0]+r[2],0):ctx.createLinearGradient(0,r[1],0,r[1]+r[3]);L.forEach((c,i)=>v.addColorStop(i/(L.length-1),c));return v};
 // Zeile: links Logos oder Stand des Wegs, rechts der Kaufknopf mit grossem Bild (Anordnung nach Bloons TD 6)
 function zeile(b,r,w,o){const[x,y,W0,h]=r,D=WG[w],s=30,k=[x+s+3,y,W0-s-3,h],hv=o.kauf&&!TOUCH.on&&inR(...r),an=o.ok||o.gut,f=an?FARB(...(o.kat?[WG[o.kat[0]].c,WG[o.kat[1]||o.kat[0]].c]:[D.c,D.c])):ARM;
  flaeche([x,y,s,h],OUT,5,1.2);flaeche([x,y,s,h],f.l,5);if(o.kat){if(o.kat[1])kombi(o.kat[0],o.kat[1],x+s/2,y+h/2,h>90?.72:.54,1);else{logo(o.kat[0],x+s/2,y+h/2-4,.76);txt(KAT[o.kat[0]],x+s/2,y+h-11,6,WG[o.kat[0]].c,'center',null)}}else{zeichen(o.weg,x+s/2,y+h*.32,.68);punkte(x+s/2,y+h*.7,o.n,o.n>2?o.n:2,0,9,3.2)}
  flaeche(k,OUT,6,2.6);flaeche(k,hv?'#fff0c0':verlauf(k,f.r,1),6,1.5);flaeche(k,verlauf(k,f.g,f.quer),6);ctx.save();ctx.globalAlpha*=hv?.3:.16;flaeche([k[0]+3,y+2,k[2]-6,2],'#ffffff',1);ctx.restore();
  const bb=h>90?78:Math.min(62,h*1.26),q=[k[0]+4,y+4,bb,h-8],tx=q[0]+bb+5,tw=k[0]+k[2]-tx-4;ctx.save();if(!an)ctx.globalAlpha*=.62;kachel(q,D.c);modell(o.foto,w,[q[0]+1,q[1]-5,q[2]-2,q[3]+4],1);if(o.mal)txt(o.mal+'x',q[0]+3,q[1]+3,6,'#ffffff','left');
  ANZ.zeile(D.n,tx+tw/2,y+3,tw,'#ffffff');satz(o.satz||o.kauf&&h<55&&D.k||D.d,tx+tw/2,y+(h<55?13:15),tw,o.kauf?h<55?2:h>90?6:3:Math.max(4,Math.floor((h-18)/9)),h<55?7.5:10,f.t,h<55?6:7);ctx.restore();
  if(o.kauf){const P=[tx+4,y+h-(h<55?15.5:18),tw-8,h<55?13:14];flaeche(P,OUT,5,1);flaeche(P,f.p[0],5);{const g=(o.j+1)+'   '+o.c+'$',t=TOUCH.on?o.c+'$':g.length*8>P[2]-6?(o.j+1)+' '+o.c+'$':g;ANZ.zeile(t,P[0]+P[2]/2,P[1]+P[3]/2-4,P[2]-6,f.p[1])}}}
 // Marke am Bau: Ring am Fuss, bei Turm und Moerser dazu die Reichweite
 function marke(b){const T=BAU.TYP[b.ty],ring=(R,c,a,dash)=>{const P=[];for(let i=0;i<=40;i++){const w=i/40*6.2832,s=BAU.bild(b.x+Math.cos(w)*R,b.y+Math.sin(w)*R/YS,b.z+1);if(!s)return;P.push(s)}ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=dash?1.4:2.4;if(dash){ctx.setLineDash([5,4]);ctx.lineDashOffset=-tick*.3}ctx.beginPath();P.forEach((s,i)=>i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y));ctx.stroke();ctx.setLineDash([]);ctx.restore()};
  ring(19+Math.sin(tick*.12)*1.2,'#ffe9a0',.95);if(T.reich)ring(T.reich,'#ffe9a0',.45,1)}
 function malen(){if(!offen())return;const b=bau(),T=lage(),[x,y,w,h]=T.r,L=wege(b),z=BAU.ausZiel(b,L.length?0:1),lv=b.lv||1,sp=b.ty==='spawn',ok=geld()>=z.c,zwei=sp&&lv>2&&STUFE4.MISCH&&STUFE4.form(b)&&TRUPPEN.zahl(b)>1;ctx.save();ctx.globalAlpha*=Math.min(1,(tick-UI.t0+1)/7);marke(b);
  ST.tafel(x,y,w,h,{c:'#c8a050',bg:'rgba(5,13,23,.93)',lw:1.6});txt(BAU.TYP[b.ty].n,T.x+2,y+7,9,'#f0d080','left',null);txt(geld()+'$',T.x+TW-40,y+8,8,'#ffd040','right',null);kopf(b,T);
  const rest=Math.max(0,Math.ceil(Wv.srv.pt/60));const bald=!L.length&&lv===3&&STUFE4.an()&&STUFE4.form(b);txt(L.length?'AUSBAU AUF STUFE '+RO[lv+1]:bald?'STUFE IV AB WELLE '+STUFE4.AB:'VOLL AUSGEBAUT',T.x+2,ZY-10,6,L.length||bald?'#ffe9a0':'#7dff9a','left',null);txt('NOCH '+rest+'s',T.x+TW-1,ZY-10,6,'#c8b890','right',null);
  for(const k of T.K)if(k.k==='zu')ST.knopf(...k.r,'ZU',{art:'norm',g:7});else if(k.k==='kreis')ST.knopf(...k.r,TOUCH.on?'KREIS':'KREIS C',{art:'gruen',g:6});
   else if(L.length&&!k.rep){const v=L[k.k];zeile(b,k.r,zeig(b,v),{kauf:1,j:k.k,c:z.c,ok,foto:fotoBau(b,v),weg:v,n:lv-1,kat:sp?lv>2?[b.w1]:lv>1?[b.w1,v]:[v]:null,mal:sp?zwei?1:lv>2?TRUPPEN.zahl(b):2:0,satz:zwei?WG[zeig(b,v)].k+'. '+WG[TRUPPEN.artVon(b)].n+' bleibt':''})}
   else{const q=k.rep?BAU.ausZiel(b,1):z,hv=!TOUCH.on&&!q.voll&&inR(...k.r);flaeche(k.r,hv?'#fff0c0':q.voll?'#3a5a44':'#c8a050',6,1.6);preisF(...k.r,q.voll?'ALLES HEIL':'REPARIEREN '+q.c+'$',geld()>=q.c,q.voll)}
  T.Z.forEach((r,i)=>{const v4=lv>3&&STUFE4.form(b),v=sp?TRUPPEN.artVon(b,i):i?b.w2:v4||b.w1;if(WG[v])zeile(b,r,v,{gut:1,foto:sp?FOTO()&&FOTO().truppe(v,b.o):FOTO()&&(v4?i?FOTO().bau(b.ty,3,b.o,b.w1,b.w2):fotoBau(b):i?fotoBau(b):FOTO().bau(b.ty,2,b.o,b.w1)),weg:v,n:v4&&!i?3:i+1,kat:sp?v4&&!i?[b.w1]:[b.w1,b.w2]:null,mal:sp?v4?zwei?1:TRUPPEN.zahl(b):2:0})});
  ctx.restore()}
 // Vorab in der Pause: Fotos fuer die eigenen Bauten und ihre naechsten Wege machen, damit beim Oeffnen alles da ist
 function vorab(){const F=FOTO();if(!F||tick%20||F.wunsch.length||!darf())return;for(const b of Wv.bau||[]){if(b.o!==mySlot()||!BAU.lebt(b))continue;fotoBau(b);if(b.ty==='spawn')F.truppe(TRUPPEN.artVon(b),b.o);for(const w of wege(b))fotoBau(b,w);if(F.wunsch.length)return}}
 {const d0=drawArena;drawArena=function(){const r=d0();try{vorab()}catch(e){}if(UI.id!=null&&typeof A3D!=='undefined'&&A3D.on&&!(typeof SCHLAG!=='undefined'&&SCHLAG.an())){try{malen()}catch(e){console.error('SUPG zeichnen',e)}}return r}}
 return{WK,W:WG,zeig,Z,BAUM,GRUND,wege,werte,auf,zu,offen,nimm,kreis,unter,runter,weiter,hoch,lage,malen,zeichen,stepUI,UI,bau,gesehen:()=>!!UI.neu}})();
