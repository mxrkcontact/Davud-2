// Fallen Thrones - SURVIVAL: AUSBAU-WEGE der Bauten (Runde 4, Welle 2). Liste, Zahlen, Zeichen und die Tafel zum Waehlen. Wirkungen im Kampf, Kauf und Schnappschuss: survival_bau.js. 3D-Formen: bauten3d.js.
// Bau: b.lv 1 bis 3, b.w1 = Weg der Stufe 2, b.w2 = Weg der Stufe 3 (Schluessel aus WK). WK geht als Stelle ueber das Netz: nie umsortieren, Neues nur hinten anhaengen (elite und mehr gibt es nicht mehr, sie halten nur ihre Stelle).
// Alle Wege einer Stufe kosten gleich viel (BAU.ausZiel). Zahlen in Z sind Startwerte, kein Balance-Test.
// Tafel: Tipp oder Klick auf einen eigenen Bau, Knopf AUSBAU oder Taste E in der Naehe. Nur in der Pause. Karten 1 bis 3, E oder ZU schliesst, bei der Kaserne fuehrt KREIS (Taste C) zur Aufstellung der Truppen.
// Solange sie offen ist, gilt overlayUp: der Held steht, die Kamera dreht nicht. Zwei Varianten: U1a am Bau in der Welt, U1b fest unten. Schalter ?u1=a oder ?u1=b, Speicher davud_upgrade.
// =====================================================================================
const SUPG=(()=>{
 const YS=1.25,WK=['schnell','schwer','salve','eis','gift','sturm','feuer','flamme','doppel','splitter','frost','inferno','ritter','schuetze','tank','elite','mehr'];
 const TRP=['ritter','schuetze','tank'];   // Kaserne: auf Stufe 2 und 3 dieselbe Wahl, beide zusammen ergeben die Endform (TRUPPEN.paar)
 // Baum: [Wege der Stufe 2, {erster Weg: Wege der Stufe 3}]
 const BAUM={arrow:[['schnell','schwer'],{schnell:['salve','eis'],schwer:['gift','sturm']}],mortar:[['feuer','flamme'],{feuer:['doppel','splitter'],flamme:['frost','inferno']}],spawn:[['ritter','schuetze','tank'],{ritter:TRP,schuetze:TRP,tank:TRP}]};
 // n Name, d ein Satz Wirkung, c Farbe (auch der Geschosse und Flaechen)
 const WG={
  schnell:{n:'DAUERFEUER',d:'Schiesst fast doppelt so schnell',c:'#ffd84a'},schwer:{n:'DURCHSCHLAG',d:'Pfeil fliegt durch 3 Monster',c:'#c8d4e4'},
  salve:{n:'DREIERSALVE',d:'Drei Pfeile auf einmal im Faecher',c:'#ffa030'},eis:{n:'EISPFEILE',d:'Treffer machen Monster langsam',c:'#7fdcff'},
  gift:{n:'GIFTPFEILE',d:'Vergiftet, Schaden laeuft weiter',c:'#8ae04a'},sturm:{n:'STURMBOLZEN',d:'Riesiger Pfeil stoesst Monster weg',c:'#b48aff'},
  feuer:{n:'SCHNELLFEUER',d:'Wirft Granaten viel schneller',c:'#ffc040'},flamme:{n:'BRANDGRANATE',d:'Der Boden brennt nach dem Einschlag',c:'#ff6a2a'},
  doppel:{n:'DOPPELROHR',d:'Wirft zwei Granaten auf einmal',c:'#ffe070'},splitter:{n:'SPLITTER',d:'Sechs Splitter fliegen nach allen Seiten',c:'#e8b890'},
  frost:{n:'FROSTFELD',d:'Eis statt Feuer: Monster kriechen',c:'#8fe4ff'},inferno:{n:'INFERNO',d:'Groesseres Feuer, brennt viel laenger',c:'#ff4020'},
  ritter:{n:'RITTER',d:'Kaempfen mit dem Schwert, ausgewogen',c:'#7dff9a'},schuetze:{n:'SCHUETZE',d:'Schiessen Pfeile aus der Ferne',c:'#d8ff70'},tank:{n:'TANK',d:'Viel Leben, zieht Monster auf sich',c:'#70b8ff'},
  // Endformen der Kaserne (keine Wege, nur Anzeige: zeig)
  torwacht:{n:'TORWAECHTER',d:'Schlaegt sein Tor zu: Druckwelle wirft alle weg',c:'#a8c4e8'},kettenhammer:{n:'KETTENHAMMER',d:'Schleudert die Stachelkugel im Kreis',c:'#ff9a5a'},donnerschlund:{n:'DONNERSCHLUND',d:'Kanone, feuert eine riesige Glutkugel',c:'#ff7a2a'},
  riesenklinge:{n:'RIESENKLINGE',d:'Dreht sich, Klingen fliegen ringsum',c:'#ff6a5a'},speersturm:{n:'SPEERSTURM',d:'Nahkampf, dazu ein Blitzspeer durch alle',c:'#8fd8ff'},himmelsschuetze:{n:'HIMMELSSCHUETZE',d:'Schiesst weit, laesst Pfeile regnen',c:'#c8f070'}};
 // Was die Karte fuer Weg w an Bau b zeigt: bei der Kaserne auf dem Weg zu Stufe 3 die Endform
 const zeig=(b,w)=>b.ty==='spawn'&&(b.lv||1)===2?TRUPPEN.paar(b.w1,w):w;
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
 const cache={},werte=b=>{const A=cache[b.ty]||(cache[b.ty]={}),B=A[b.w1||'']||(A[b.w1||'']={});return B[b.w2||'']||(B[b.w2||'']=Object.assign({},GRUND[b.ty],Z[b.w1],Z[b.w2]))};   // laeuft je Bau und Schritt: kein zusammengesetzter Schluessel
 // Was steht an diesem Bau zur Wahl? Leer, wenn er voll ausgebaut ist
 const wege=b=>{const B=b&&BAUM[b.ty],lv=b&&b.lv||1;return!B||lv>2?[]:lv===1?B[0]:B[1][b.w1]||[]};

 // ---------------------------------------------------------- VARIANTE der Tafel. Empfehlung: b
 const KEY='davud_upgrade';let va='b';
 try{const u=new URLSearchParams(location.search).get('u1');if(u==='a'||u==='b')store.set(KEY,u);const s=store.get(KEY);if(s==='a'||s==='b')va=s}catch(e){}

 // ---------------------------------------------------------- BEDIENUNG. UI: id Bau der offenen Tafel, tap moeglicher Tipp (Finger)
 const UI={id:null,t0:0,tap:null,neu:0,s:null};
 const an=()=>typeof SURV!=='undefined'&&SURV.an(),ich=()=>Wv.P[mySlot()],geld=()=>Wv.srv.geld[mySlot()]|0;
 const bau=()=>UI.id==null||!an()?null:(Wv.bau||[]).find(b=>b.id===UI.id&&b.o===mySlot()&&BAU.lebt(b))||null;
 const laden=()=>typeof HAENDLER!=='undefined'&&HAENDLER.offen();
 const darf=()=>an()&&scene==='arena'&&BAU.pause()&&!!ich()&&!ich().gone&&!laden();
 const offen=()=>UI.id!=null&&darf()&&!!bau();
 function auf(b){if(!b||!darf()||b.o!==mySlot()||!BAU.lebt(b))return false;BAU.zu();if(typeof TRUPPEN!=='undefined')TRUPPEN.zu();UI.id=b.id;UI.t0=tick;UI.neu=1;UI.s=null;sfx('select');return true}
 function zu(){UI.id=null}
 function kreis(){const b=bau();zu();if(b&&b.ty==='spawn')TRUPPEN.wahl(b.id)}
 // Karte j: Weg kaufen oder (Stufe 3) reparieren. Reicht das Geld nicht, bleibt die Tafel offen
 function nimm(j){const b=bau();if(!b)return;const L=wege(b),z=BAU.ausZiel(b);if(L.length?!L[j]:j>0)return;if(!z||z.voll){sfx('block');return}if(BAU.wunschAus(b,L[j]))zu()}
 // Eigener Bau unter einem Bildpunkt. Steht eine eigene Truppe naeher am Finger, gehoert der Tipp ihr (survival_truppen.js), genauso Fahne und Knoepfe des Kreises
 const rIn=(q,r)=>q.x>=r[0]&&q.x<r[0]+r[2]&&q.y>=r[1]&&q.y<r[1]+r[3];
 function unter(q){if(!darf()||typeof A3D==='undefined'||!A3D.on||BAU.UI.wahl||BAU.UI.art||BAU.hudBei(q)||exitHit(q))return null;const s=mySlot();
  if(TOUCH.on&&btnLayout().some(b=>Math.hypot(q.x-b.x,q.y-b.y)<b.r+6))return null;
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
 {const e0=arEvoHit;arEvoHit=function(q){if(e0(q))return true;try{return offen()||!TOUCH.on&&!!unter(q)}catch(e){return false}}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);UI.id=UI.tap=null;return r}}

 // ---------------------------------------------------------- LAGE der Tafel: r = ganze Flaeche, K = Knoepfe ({k: 0..2 Karte, 'zu', 'kreis'}), pf = Pfeil zum Bau [Spitze, Seite] (nur U1a)
 // Am Handy weicht sie den Knoepfen und dem Steuerkreis aus, in U1a auch der Anzeige oben. U1a behaelt ihre Stelle, solange sie offen ist (UI.s)
 const CB=112,CH=84,KO=25,RA=6;
 // Naechste freie Stelle am Bau: nicht auf dem Bau selbst, nicht auf Finger-Knoepfen, Pause-Anzeige (oben links) und Knoepfen oben. f Fuss, o Dach des Baus im Bild
 function platz(w,h,f,o){const d=20*(f.s||1),C=[],B=TOUCH.on?btnLayout():[],m=(o.y+f.y)/2;
  for(let x=-OX+5;x+w<=W+OX-5;x+=6)for(let y=26;y+h<=H-4;y+=6){if(x<116&&y<62||x<f.x+d&&x+w>f.x-d&&y<f.y+8&&y+h>o.y-2)continue;if(B.some(k=>Math.hypot(clamp(k.x,x,x+w)-k.x,clamp(k.y,y,y+h)-k.y)<k.r+3))continue;
   C.push([x,y,Math.hypot(clamp(f.x,x,x+w)-f.x,clamp(m,y,y+h)-m)+Math.abs(x+w/2-f.x)*.1+Math.abs(y+h/2-m)*.1])}
  return C.sort((a,b)=>a[2]-b[2])[0]}
 function lage(){const b=bau(),n=Math.max(1,wege(b).length),cb=n>2&&TOUCH.on?104:CB,w=n>1?n*cb+(n-1)*RA+2*RA:2*cb+3*RA,h=KO+CH+RA,li=-OX+5,re=W+OX-5;let x=W/2-w/2,y=H-h-5,pf=null;
  if(TOUCH.on){const R=Math.min(...btnLayout().filter(k=>k.y+k.r>y&&k.x>W/2).map(k=>k.x-k.r));if(x+w>R-4)x=R-4-w}
  if(va==='a'){const o=BAU.bild(b.x,b.y,b.z+[52,60,70][b.lv-1]),f=BAU.bild(b.x,b.y,b.z);if(o&&f){if(!UI.s)UI.s=platz(w,h,f,o)||[x,y];x=UI.s[0];y=UI.s[1];const d=20*(f.s||1),m=(o.y+f.y)/2,px=clamp(f.x,x+12,x+w-12),py=clamp(m,y+12,y+h-12);
    pf={x:px,y:py,s:x>=f.x+d*.8?'l':x+w<=f.x-d*.8?'r':y+h<=o.y+6?'u':y>=f.y?'o':''}}}
  const K=[];for(let j=0;j<n;j++)K.push({k:j,r:[x+RA+j*(cb+RA),y+KO,n>1?cb:w-2*RA,CH]});K.push({k:'zu',r:[x+w-RA-40,y+2,40,21]});if(b.ty==='spawn')K.push({k:'kreis',r:[x+w-RA-98,y+2,54,21]});return{r:[x,y,w,h],K,pf}}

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
  himmelsschuetze(c){for(const[x,y]of[[-6,-1],[0,3],[6,-2]]){ctx.save();ctx.translate(x,y);pfeilB(c,1.5708,.7);ctx.restore()}}};
 function zeichen(w,x,y,k=1){const D=WG[w];if(!D||!MAL[w])return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(ctx,0,0,15.4,OUT);circ(ctx,0,0,14.2,shade(D.c,-.2));circ(ctx,0,0,12.8,shade(D.c,-.72));MAL[w](D.c);ctx.restore()}

 // ---------------------------------------------------------- TAFEL ZEICHNEN
 const flaeche=(r,c,g=6,d=0)=>{ctx.fillStyle=c;HUDK.pfad(r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d,g+d);ctx.fill()};
 // Preisfeld unten in der Karte
 function preisF(x,y,w,t,ok,gut){flaeche([x,y,w,16],gut?'#1e3a24':ok?'#4a3a10':'#3a1414',5);txt(t,x+w/2,y+4,8,gut?'#7dff9a':ok?'#ffd040':'#ff8080','center',null)}
 function karte(k,w,z){const[x,y,b,h]=k.r,D=WG[w],ok=geld()>=z.c,hv=!TOUCH.on&&inR(...k.r);flaeche(k.r,hv?'#fff0c0':ok?D.c:'#5a4a40',6,1.6);flaeche(k.r,hv?'#2a3444':ok?'#1a2432':'#191416');
  ctx.save();if(!ok)ctx.globalAlpha*=.6;zeichen(w,x+19,y+18);ANZ.zeile(D.n,x+36,y+14,b-39,'#ffffff','left');ANZ.zeilen(D.d,x+b/2,y+36,b-10,3,9,'#cfdce4');ctx.restore();
  preisF(x+4,y+h-19,b-8,(TOUCH.on?'':(k.k+1)+'   ')+z.c+'$',ok)}
 // Stufe 3: gewaehlte Wege, Leben, REPARIEREN
 function voll(k,b,z){const[x,y,w,h]=k.r,hv=!TOUCH.on&&!z.voll&&inR(...k.r);flaeche(k.r,hv?'#fff0c0':'#c8a050',6,1.6);flaeche(k.r,'#1a2432');
  if(b.ty==='spawn'){const v=TRUPPEN.artVon(b);zeichen(v,x+21,y+18,.9);ANZ.zeile(WG[v].n,x+38,y+14,w-46,WG[v].c,'left')}else[b.w1,b.w2].forEach((v,i)=>{if(!WG[v])return;const X=x+6+i*(w/2-3);zeichen(v,X+15,y+18,.9);ANZ.zeile(WG[v].n,X+31,y+14,w/2-38,WG[v].c,'left')});
  const u=clamp(b.hp/b.maxhp,0,1);flaeche([x+8,y+42,w-16,8],OUT,3,1);flaeche([x+8,y+42,Math.max(4,(w-16)*u),8],u>.5?'#5fe070':'#ff7050',3);txt('LEBEN '+Math.ceil(b.hp)+'/'+b.maxhp,x+w/2,y+53,6,'#cfdce4','center',null);
  preisF(x+4,y+h-19,w-8,z.voll?'VOLL AUSGEBAUT':'REPARIEREN '+z.c+'$',geld()>=z.c,z.voll)}
 // Marke am Bau: Ring am Fuss, bei Turm und Moerser dazu die Reichweite
 function marke(b){const T=BAU.TYP[b.ty],ring=(R,c,a,dash)=>{const P=[];for(let i=0;i<=40;i++){const w=i/40*6.2832,s=BAU.bild(b.x+Math.cos(w)*R,b.y+Math.sin(w)*R/YS,b.z+1);if(!s)return;P.push(s)}ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=dash?1.4:2.4;if(dash){ctx.setLineDash([5,4]);ctx.lineDashOffset=-tick*.3}ctx.beginPath();P.forEach((s,i)=>i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y));ctx.stroke();ctx.setLineDash([]);ctx.restore()};
  ring(19+Math.sin(tick*.12)*1.2,'#ffe9a0',.95);if(T.reich)ring(T.reich,'#ffe9a0',.45,1)}
 function malen(){if(!offen())return;const b=bau(),T=lage(),[x,y,w,h]=T.r,L=wege(b),z=BAU.ausZiel(b),N=BAU.SN;ctx.save();ctx.globalAlpha*=Math.min(1,(tick-UI.t0+1)/7);marke(b);
  const p=T.pf;if(p&&p.s){const d=9,q=p.s==='u'?[[p.x-d,y+h-1],[p.x+d,y+h-1],[p.x,y+h+d]]:p.s==='o'?[[p.x-d,y+1],[p.x+d,y+1],[p.x,y-d]]:p.s==='l'?[[x+1,p.y-d],[x+1,p.y+d],[x-d,p.y]]:[[x+w-1,p.y-d],[x+w-1,p.y+d],[x+w+d,p.y]];poly(ctx,q.map(([X,Y])=>({x:X,y:Y})),'#c8a050')}
  ST.tafel(x,y,w,h,{c:'#c8a050',bg:'rgba(5,13,23,.93)',lw:1.6});BAU.ikon(b.ty,x+15,y+18,.6);txt(BAU.TYP[b.ty].n,x+27,y+5,7,'#ffffff','left',null);txt(L.length?'STUFE '+N[b.lv]+' > '+N[b.lv+1]:'STUFE '+N[b.lv],x+27,y+15,6,'#ffe9a0','left',null);
  if(b.ty!=='spawn'||L.length>2)txt(geld()+'$',x+w-RA-(b.ty==='spawn'?104:46),y+9,7,'#ffd040','right',null);
  for(const k of T.K)if(k.k==='zu')ST.knopf(...k.r,'ZU',{art:'norm',g:7});else if(k.k==='kreis')ST.knopf(...k.r,TOUCH.on?'KREIS':'KREIS C',{art:'gruen',g:6});else if(L.length)karte(k,zeig(b,L[k.k]),z);else voll(k,b,z);
  ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();if(UI.id!=null&&typeof A3D!=='undefined'&&A3D.on){try{malen()}catch(e){console.error('SUPG zeichnen',e)}}return r}}
 return{WK,W:WG,zeig,Z,BAUM,GRUND,wege,werte,auf,zu,offen,nimm,kreis,unter,runter,weiter,hoch,lage,malen,zeichen,stepUI,UI,bau,gesehen:()=>!!UI.neu,variante:v=>{if(v==='a'||v==='b'){va=v;store.set(KEY,v)}return va}}})();
