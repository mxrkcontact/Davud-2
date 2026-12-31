// Fallen Thrones - SURVIVAL: der HAENDLER (Chat BAUTEN). Kommt nach JEDER Welle in der Pause (Version 59) und steht in der Nische (K3D.M.haendler).
// Figur: ein Knochenritter aus Wv.al (hd:1, keine neue Figur), dazu Stand, Umhang und Laterne aus bauten3d.js. Nur nach dem Boss (Welle 5, 10, ...) ist die Pause EXTRA Bilder laenger und der Haendler etwas Besonderes:
// dann gibt es BOSS-WAREN (KAT.boss, Liste BOSS, 6 Stueck, je 2 Stufen), die es sonst nie gibt. Die ersten BOSSN = 2 Plaetze sind Boss-Waren, der dritte eine normale. NEU lost auch sie neu aus und zeigt moeglichst andere. Sind sie ausgekauft, fuellt das normale Angebot auf. Entscheidet der Host, Gaeste sehen es am Angebot (Bit 8 in shd).
// Jeder Spieler bekommt eigene 3 Waren aus LISTE (12 Stueck). Jede Ware hat Stufen: 1 und 2 geben Besonderheit und Grundwert, 3 bis 5 (MEISTER) nur noch Grundwert. Trank, Goldnase und Feder bleiben bei 2.
// Grundwerte aller Waren: Tabelle WERT, die einzige Stelle. Laden (Text), Tafel im Kampf (survival_werte.js), Takt (survival_dauer.js) und die Wirkung am Helden (rechne) lesen alle daraus.
// Katalog KAT = WARE (wellen_handel.js) mit Survival-Texten (AEND) plus neue Waren (NEU).
// WARE selbst bleibt unveraendert: ihre Laenge steht im Spielstand der Wellen (pause.js). Die Stelle in KAT geht ueber das Netz, neue Waren darum nur hinten anhaengen.
// Preise wie im Wellenmodus: PREIS.ware(Welle) * Teamfaktor * Ware.p, ab Stufe 2 +50 %, danach steigt der Aufschlag nicht weiter, weil MEISTER-Stufen nur noch den Grundwert geben (Ausnahme THRONLING: der dritte Kauf bringt die letzte Form, p3 = sein Preisfaktor, d3 = sein Text); NEU WUERFELN wie neuPreis. Bezahlt wird mit Wv.srv.geld[Platz].
// Wirkungen, Begleiter und Dauer: survival_waren.js (haengt sich mit HK.gekauft ein), Bilder der Waren: waren_bilder.js (HK.karte, HK.ikon), am Helden: effekte3d_srv.js, begleiter3d.js, begleiter_figuren.js. Feldschmiede in survival_bau.js.
// Oeffnen: Tipp auf den Haendler, Knopf HAENDLER (Pause) oder Taste T. Gekaufte Waren stehen in der Tafel rechts oben (survival_werte.js).
// Online: der Gast schickt {t:'skf',j} (0..2 kaufen, 3 neu wuerfeln), der Host entscheidet; Angebot und Waren kommen mit dem Schnappschuss (shd, sit).
// Fenster: Leiste rechts (B5b, vom Nutzer gewaehlt), der Haendler und das Spiel bleiben sichtbar. Ein Tipp aufs Bild schliesst sie.
// =====================================================================================
const HAENDLER=(()=>{
 // ---------------------------------------------------------- KATALOG: w = Dauer in Wellen (fehlt: bis zum Rundenende). Preise p sind Startwerte
 const AEND={spiegel:{n:'SCHUTZGEIST',d:'Faengt alle 7s einen Treffer ab'},stiefel:{d:'Dash viel oefter bereit'},hammer:{d:'Jeder 3. Treffer: Blitz mit Flaeche'},
  fackel:{n:'SONNENFACKEL',d:'Blendet alle 7s Monster um dich',c:'#ffe070'},trommel:{d:'Team +15% Schaden, Schlag stoesst weg'}};
 const NEU=[{k:'flamme',n:'FLAMMENKLINGE',d:'Treffer setzen Monster 3s in Brand',c:'#ff7a20',p:1.2},{k:'frost',n:'FROSTHERZ',d:'Treffer bremsen, jeder 5. friert ein',c:'#8fe4ff',p:1.1},
  {k:'trank',n:'LEBENSTRANK',d:'Voll geheilt, 3 Wellen 1% je Sekunde',c:'#6aff8a',p:.8,w:3},{k:'gold',n:'GOLDNASE',d:'4 Wellen +50% Geld je Kill',c:'#ffd040',p:.8,w:4},
  {k:'tier',n:'THRONLING',d:'Thronling hilft. 2x und 3x: neue Form',c:'#ffb070',p:1.4,p3:2,d3:'LETZTE FORM mit neuer Attacke'},
  // BOSS-WAREN: nur nach dem Boss. Wirkung in survival_waren.js, Bild am Helden und Ausloeser in boss_waren3d.js
  {k:'seele',n:'SEELENBOMBE',d:'Was du besiegst, explodiert',c:'#c07aff',p:1.8,boss:1},{k:'sog',n:'MAHLSTROM',d:'Alle 8s: Sog friert Monster vor dir ein',c:'#38c0ff',p:1.8,boss:1},
  {k:'panzer',n:'TITANENPANZER',d:'Wer dich trifft, fliegt verletzt weg',c:'#d8a868',p:1.8,boss:1},{k:'komet',n:'HIMMELSKOMET',d:'Alle 6s: Komet auf das staerkste Monster',c:'#ff8a40',p:1.9,boss:1},
  {k:'quell',n:'LEBENSQUELL',d:'Jedes besiegte Monster heilt dich 2%',c:'#4affa8',p:1.7,boss:1},{k:'zeit',n:'ZEITGLAS',d:'Spezial und Ultimate laden viel schneller',c:'#ffe27a',p:1.8,boss:1}];
 const KAT=[...WARE.map(D=>Object.assign({},D,AEND[D.k])),...NEU],I=k=>KAT.findIndex(D=>D.k===k);
 const LISTE=['stiefel','flamme','frost','hammer','spiegel','trank','gold','tier','fackel','trommel','feder','kelch'].map(I),BOSS=KAT.map((D,i)=>D.boss?i:-1).filter(i=>i>=0),ALLE=[...LISTE,...BOSS];
 // ---------------------------------------------------------- GRUNDWERTE: Ware -> [Wert, Summe nach Stufe 1, 2, 3, 4, 5]. Anteile (.12 = +12 %), regen = Anteil des Lebens je Sekunde
 const WERT={hammer:['takt',.12,.22,.30,.37,.43],stiefel:['tempo',.12,.20,.26,.31,.35],flamme:['schaden',.12,.24,.36,.48,.60],kelch:['schaden',.08,.16,.24,.32,.40],
  frost:['leben',.12,.24,.36,.48,.60],tier:['leben',.10,.20,.30,.40,.50],spiegel:['ruest',.08,.15,.20,.24,.27],trommel:['ruest',.05,.09,.12,.15,.17],fackel:['krit',.06,.12,.17,.21,.25],
  gold:['krit',.05,.10],trank:['leben',.10,.20],feder:['regen',.004,.008],
  // Boss-Waren: eine Stufe zaehlt etwa so viel wie anderthalb bis zwei normale
  seele:['schaden',.18,.32],sog:['leben',.25,.45],panzer:['ruest',.10,.18],komet:['krit',.10,.18],quell:['regen',.005,.010],zeit:['takt',.10,.18]};
 // Deckel je Wert (Summe aller Waren). takt und tempo: mehr halten Bewegung und Treffer-Bilder nicht aus
 const GW={leben:{n:'LEBEN',max:1.8},ruest:{n:'RUESTUNG',max:.5},schaden:{n:'SCHADEN',max:1.4},takt:{n:'ANGRIFFSTEMPO',max:.5},tempo:{n:'LAUFTEMPO',max:.35},krit:{n:'VOLLTREFFER',max:.5},regen:{n:'HEILUNG',max:.018}};
 const stufen=k=>WERT[k]?WERT[k].length-1:2,anteil=(k,n)=>{const w=WERT[k];return w&&n>0?w[Math.min(n,w.length-1)]:0};
 const proz=(g,v)=>'+'+(g==='regen'?String(Math.round(v*1000)/10).replace('.',','):Math.round(v*100))+'%';
 // Fuers Lexikon und alles, was Waren nur zeigt: erst die normalen, dann die Boss-Waren
 const katalog=()=>ALLE.map(i=>{const D=KAT[i],[g,...s]=WERT[D.k];return{k:D.k,n:D.n,d:D.d,c:D.c,boss:!!D.boss,dauer:D.w||0,stufen:s.length,g,wert:GW[g].n,summe:s,text:s.map(v=>proz(g,v))}});
 // Summe eines Werts ueber alle Waren des Helden. mehr = {k:+Stufen}: was waere, wenn
 const plus=(p,g,mehr)=>{let s=0;for(const k in WERT)if(WERT[k][0]===g)s+=anteil(k,(p&&p.it?p.it[k]|0:0)+(mehr?mehr[k]|0:0));return Math.min(GW[g].max,s)};
 const summe=p=>{let n=0;if(p&&p.it)for(const k in WERT)n+=p.it[k]|0;return n};
 // Am Helden (Host): p.wf merkt, was schon eingerechnet ist, so gehen auch Waren mit Ablauf sauber wieder weg
 function rechne(p){if(!p||!p.it&&!p.wf)return;const o=p.wf||(p.wf={leben:0,ruest:0,schaden:0,tempo:0,krit:0,regen:0}),s=p.st;
  for(const g in o){const n=plus(p,g),a=o[g];if(n===a)continue;o[g]=n;if(g==='leben'){const h=p.hp;s.hp*=(1+n)/(1+a);recalcHP(p);if(p.down)p.hp=h;else if(n<a)p.hp=Math.max(1,Math.min(h,p.maxhp))}
   else if(g==='schaden')s.dmg*=(1+n)/(1+a);else if(g==='tempo')s.spd*=(1+n)/(1+a);else if(g==='ruest')s.armor=1-(1-s.armor)*(1-n)/(1-a);else if(g==='krit')s.crit+=n-a;else if(g==='regen')s.regen+=p.base*(n-a)}}
 const BOSSN=2;   // so viele Boss-Waren liegen nach dem Boss im Laden
 const EXTRA=600,YS=K3D.YS,HK={gekauft:null,ikon:null,karte:null};   // HK: Haken fuer survival_waren.js und waren_bilder.js
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena;
 const S=()=>Wv.srv,gast=()=>NET.role==='guest',me=()=>Wv.P[mySlot()];
 const hat=(p,k)=>p&&p.it&&p.it[k]|0;
 const bossW=w=>w>0&&w%5===0;
 const pause=()=>an()&&Wv.phase==='fight'&&(S().phase==='pause'||!!Wv.du&&SDUELL.markt());   // markt: GEGENEINANDER, eine Seite ist schon fertig (survival_duell.js)
 const da=()=>pause()&&Wv.hdl?Wv.hdl:null;
 const team=()=>[1,1,.75,.6,.5][Math.min(4,Wv.P.filter(p=>p&&!p.gone&&!p.bot).length)];   // MITSPIELER kaufen nichts und zaehlen nicht mit
 const preis=(p,i)=>{const D=KAT[i];const h=hat(p,D.k);return rund(PREIS.ware(S().welle)*team()*D.p*(h===2&&D.p3||1+.5*Math.min(1,h)))};
 const neuPreis=s=>{const A=Wv.hdl&&Wv.hdl.A[s];return rund(PREIS.neu(S().welle)*team()*(1+(A?A.r:0)))};
 // g: 0 normale Pause, 1 nach dem Boss. alt = bisheriges Angebot bei NEU: diese Boss-Waren kommen erst wieder dran, wenn es keine anderen gibt
 const ziehe=(p,g,alt=[])=>{const z=L=>L.filter(i=>hat(p,KAT[i].k)<stufen(KAT[i].k)).sort(()=>Math.random()-.5);return[...(g?z(BOSS).sort((a,b)=>alt.includes(a)-alt.includes(b)).slice(0,BOSSN):[]),...z(LISTE)].slice(0,typeof KRONE!=='undefined'?KRONE.waren(3):3)};   // DORNENKRONEN: mit Krone 2 nur zwei
 const ort=()=>{const M=K3D.M,q=M.haendler||[M.w/2,M.h/2];return{x:q[0],y:q[1]}};

 // ---------------------------------------------------------- HOST: kommen, gehen, kaufen
 function kommt(){const V=Wv,q=ort(),gr=bossW(S().welle),g=gr?1:0;V.hdl={x:q.x,y:q.y,f:q.x<K3D.M.w/2?1:-1,w:S().welle,A:V.P.map(p=>p&&!p.gone?{a:ziehe(p,g),b:[0,0,0],r:0,g}:0)};if(gr)S().pt+=EXTRA;
  V.al=V.al.filter(a=>!a.hd);   // nie zwei
  V.al.push({id:++V.mid,kind:'knight',o:-1,hd:1,knecht:0,   /* knecht 0: kein Lebensbalken */t:'knecht',team:0,x:q.x,y:q.y,z:K3D.hAt(q.x,q.y),f:V.hdl.f,vx:0,vy:0,act:'idle',at:0,cd:0,hp:1,maxhp:1,dm:0,sp:0,reich:0,life:1e9,flash:0});
  if(!gr){ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c080ff',n:14});return}   // nach einer normalen Welle ohne grossen Auftritt
  ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'SCHAETZE VOM BOSS!',c:'#ffd040',b:true});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:40,c:'#ffd040'});ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c080ff',n:26});ev({k:'sfx',s:'haendler'});SURV.ev({a:'haendler'})}
 function geht(){const V=Wv;if(V.hdl){const q=V.hdl;ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c080ff',n:20})}V.hdl=null;V.al=V.al.filter(a=>!a.hd)}
 function kauf(s,j){const V=Wv,p=V.P[s],H=da();if(!H||!p||p.gone)return false;const A=H.A[s];if(!A)return false;const G=S().geld;
  if(j===3){const c=neuPreis(s);if((G[s]|0)<c)return false;G[s]-=c;A.r++;A.a=ziehe(p,A.g,A.a);A.b=[0,0,0];ev({k:'sfx',s:'kauf'});SURV.ev({a:'kauf',s,neu:1});return true}
  if(!(j>=0&&j<3)||A.b[j]||A.a[j]==null)return false;const i=A.a[j],D=KAT[i],c=preis(p,i);if((G[s]|0)<c||hat(p,D.k)>=stufen(D.k))return false;G[s]-=c;A.b[j]=1;p.it=p.it||{};p.it[D.k]=(p.it[D.k]|0)+1;
  if(D.k==='herz'){p.st.hp*=1.35;recalcHP(p);p.hp=p.maxhp}else if(D.k==='feder')p.st.phoenix=(p.st.phoenix||0)+1;rechne(p);if(HK.gekauft)HK.gekauft(p,D);
  ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:D.n+'!',c:D.c,b:true});ev({k:'ring',x:r1(p.x),y:r1(p.y),r:44,c:D.c});ev({k:'puff',x:r1(p.x),y:r1(p.y-12),c:D.c,n:20});ev({k:'sfx',s:'kauf'});SURV.ev({a:'kauf',s,w:D.k});return true}
 // jedes Bild beim Host: Grundwerte nachziehen, Haendler kommt nach jeder Welle und geht mit der neuen
 function schritt(){const V=Wv,s=S();for(const p of V.P)if(p)rechne(p);if(pause()&&s.welle>0&&V.hdlW!==s.welle){V.hdlW=s.welle;kommt()}if(V.hdl&&!pause())geht();}
 {const s0=stepArena;stepArena=function(){s0();if(an()&&!gast())try{schritt()}catch(e){console.error('HAENDLER',e)}}}
 // Der Haendler steht still und schaut zum naechsten Helden (nicht updAllies: der wuerde ihn zum Besitzer ziehen)
 {const u0=updAllies;updAllies=function(...r){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].hd){const a=V.al[0];a.at++;a.act='idle';let b=null,bd=1e9;for(const p of V.P)if(p&&!p.gone){const d=Math.hypot(p.x-a.x,p.y-a.y);if(d<bd){bd=d;b=p}}if(b)a.f=b.x>a.x?1:-1;return}return u0(...r)}}
 // Neue Runde: kein Haendler, keine Waren (die Helden sind neu)
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(Wv&&Wv.arena){Wv.hdl=null;Wv.hdlW=0}UI.auf=0;return r}}

 // ---------------------------------------------------------- BEDIENUNG
 const UI={auf:0,t0:0,wahl:0};
 const offen=()=>!!(UI.auf&&da()&&me()&&!me().gone);
 function auf(){if(!da())return;UI.auf=1;UI.t0=tick;UI.wahl=0;if(BAU.offen())BAU.zu();sfx('select')}
 function zu(){UI.auf=0}
 function tu(j){const s=mySlot(),p=me(),H=da();if(!H||!p)return;const A=H.A[s];if(!A)return;
  if(gast()){const c=j===3?neuPreis(s):A.a[j]!=null?preis(p,A.a[j]):1e9,ok=(S().geld[s]|0)>=c&&!(j<3&&A.b[j]);sfx(ok?'select':'block');sendHost({t:'skf',j})}else if(!kauf(s,j))sfx('block')}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='skf'){if(an())kauf(slot,d.j|0);return}h0(slot,d)}}
 // Wo was liegt: Leiste links (Wunsch vom 22.12.: rechts lagen die Kampfknoepfe darueber)
 function felder(){const F=[],w=206,x=-OX+12+Math.min(6,OX*.2),y0=26;for(let j=0;j<3;j++)F.push({j,r:[x,y0+18+j*55,w,51]});F.push({j:3,r:[x,y0+18+3*55+1,w-50,24]});F.push({j:9,r:[x+w-46,y0+18+3*55+1,46,24]});return{x,y0,w,F}}
 function stepUI(){if(!an()||scene!=='arena')return;const H=da();if(!H){UI.auf=0;return}const p=me();if(!p||p.gone)return;
  if(pressed.has('KeyT')){if(UI.auf)zu();else auf();return}
  if(!UI.auf){if(mouse.click&&typeof A3D!=='undefined'&&A3D.on&&!BAU.offen()&&!(typeof SHUD!=='undefined'&&SHUD.knopfDa&&SHUD.knopfDa())){const s=A3D.toScreen(H.x,H.y,K3D.hAt(H.x,H.y)+20);if(s&&s.s>0&&Math.hypot(mouse.x-s.x,(mouse.y-s.y)*.8)<Math.max(20,34*s.s)){mouse.click=false;auf()}}return}
  if(tick-UI.t0<6){mouse.click=false;return}
  const{F}=felder();let j=-1;['Digit1','Digit2','Digit3','Digit4'].forEach((k,n)=>{if(pressed.has(k))j=n});
  if(mouse.click){j=-2;for(const f of F)if(inR(...f.r)){j=f.j;break}mouse.click=false}   // Tipp aufs Bild schliesst
  if(mouse.moved)for(const f of F)if(inR(...f.r))UI.wahl=f.j;
  if(j===9||j===-2)zu();else if(j>=0)tu(j)}
 {const s0=stepArena;stepArena=function(){try{stepUI()}catch(e){console.error('HAENDLER UI',e)}s0()}}
 if(typeof SURV!=='undefined')SURV.pause.knoepfe.push({n:'HAENDLER',c:'#ffd040',da:()=>!!da(),kann:()=>true,los:()=>offen()?zu():auf()});
 {const o0=overlayUp;overlayUp=function(){return!!(scene==='arena'&&offen())||o0()}}
 // Solange die Leiste offen ist, ruhen die Handy-Knoepfe sowieso: dann werden sie auch nicht darueber gemalt
 {const t0=drawTouch;drawTouch=function(...a){if(scene==='arena'&&an()&&offen())return;return t0(...a)}}

 // ---------------------------------------------------------- ZEICHNEN
 const knopfF=(r,t,hv,aus,c)=>{const[x,y,w,h]=r;ctx.fillStyle=hv?'#f0d080':aus?'#4a4040':c||'#7ab0c0';HUDK.pfad(x-1.5,y-1.5,w+3,h+3,6);ctx.fill();ctx.fillStyle=hv?'#2a2110':'#121a22';HUDK.pfad(x,y,w,h,5);ctx.fill();ANZ.zeile(t,x+w/2,y+h/2-4,w-8,aus?'#8a7a70':'#ffffff')};
 // Eine Ware: Bild, Name mit Stufe, Besonderheit, Preis, darunter gruen, was sie an den eigenen Werten aendert (HWERT, helden_werte.js)
 // Boss-Waren sehen sofort anders aus: violetter Grund, doppelter Goldrand mit Ecksteinen, eigene Bildkachel (waren_bilder.js) und ein Lichtstreif, der langsam darueber laeuft
 function schatz(x,y,w,h,j){ctx.save();const v=ctx.createLinearGradient(x,y,x+w,y+h);v.addColorStop(0,'#43206e');v.addColorStop(.55,'#26123f');v.addColorStop(1,'#3a1a5c');ctx.fillStyle=v;HUDK.pfad(x,y,w,h,6);ctx.fill();
  HUDK.pfad(x,y,w,h,6);ctx.clip();const u=(tick*.9+j*40)%340-40;ctx.globalAlpha*=.13;ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.moveTo(x+u,y);ctx.lineTo(x+u+18,y);ctx.lineTo(x+u,y+h);ctx.lineTo(x+u-18,y+h);ctx.closePath();ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,208,64,.5)';ctx.lineWidth=.8;HUDK.pfad(x+2,y+2,w-4,h-4,4.5);ctx.stroke();for(const[a,b]of[[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){ctx.fillStyle='#ffd040';ctx.beginPath();ctx.moveTo(a,b-3.6);ctx.lineTo(a+3.6,b);ctx.lineTo(a,b+3.6);ctx.lineTo(a-3.6,b);ctx.closePath();ctx.fill()}}
 function zeile(j,r,p,A){const[x,y,w,h]=r,i=A.a[j];if(i==null)return;const D=KAT[i],c=preis(p,i),weg=A.b[j],ok=(S().geld[mySlot()]|0)>=c,n=hat(p,D.k),hv=UI.wahl===j&&!TOUCH.on,bo=!!D.boss,st=weg?n:n+1,mei=!weg&&n>=(D.d3?3:2)&&stufen(D.k)>2;
  ctx.fillStyle=hv?'#f0d080':weg?'#4a4436':bo?'#ffd040':shade(D.c,-.2);HUDK.pfad(x-1.5,y-1.5,w+3,h+3,7);ctx.fill();if(bo&&!weg)schatz(x,y,w,h,j);else{ctx.fillStyle=hv?'#2a2110':'#17120a';HUDK.pfad(x,y,w,h,6);ctx.fill()}
  ctx.save();ctx.globalAlpha*=weg?.35:1;if(!(HK.karte&&HK.karte(D.k,x+21,y+20,36))){circ(ctx,x+21,y+20,14,shade(D.c,-.65));ikon(D.k,x+21,y+20,D.c,.75)}
  ANZ.zeile(D.n,x+42,y+4,w-96,bo?'#ffe49a':'#ffffff','left',7);txt('STUFE '+st,x+w-6,y+5,5,n?'#7dff9a':bo?'#ffd040':'#a89c80','right',null);
  ANZ.zeilen(mei?'Meisterstufe: nur der Grundwert':n===2&&D.d3||D.d,x+42+(w-98)/2,y+15,w-98,2,9,bo?'#e6d8f6':'#d8ccb0');ctx.restore();
  ctx.fillStyle=weg?'#1e3a24':ok?'#4a3a10':'#3a1414';HUDK.pfad(x+w-52,y+16,46,15,5);ctx.fill();txt(weg?'OK':(TOUCH.on?'':(j+1)+' ')+c+'$',x+w-29,y+20,7,weg?'#7dff9a':ok?'#ffd040':'#ff8080','center',null);
  const W=typeof HWERT!=='undefined'&&HWERT.kauf(p,D.k,1);if(W){ctx.fillStyle='rgba(90,220,130,.13)';HUDK.pfad(x+4,y+36,w-8,12,4);ctx.fill();txt(W.n,x+9,y+39,6,'#b8e8c4','left',null);if(weg)txt(W.alt,x+w-9,y+39,6,'#7dff9a','right',null);else{txt(W.neu,x+w-9,y+39,6,'#7dff9a','right',null);txt(W.alt+' >',x+w-13-W.neu.length*6,y+39,6,'#c8d4cc','right',null)}}}
 function zeichne(){if(!offen())return;const p=me(),H=da(),A=H.A[mySlot()];if(!A)return;const L=felder(),{x,y0,w}=L,g=S().geld[mySlot()]|0,rest=Math.max(0,Math.ceil(S().pt/60)),u=Math.min(1,(tick-UI.t0)/8),nr=neuPreis(mySlot());ctx.save();ctx.globalAlpha=u;
  ST.tafel(x-6,y0,w+12,222,{c:A.g?'#ffd040':'#c8a050'});txt(A.g?'SCHATZ VOM BOSS':'DER HAENDLER',x+4,y0+5,9,A.g?'#ffd040':'#f0d080','left',null);txt(g+'$',x+w-4,y0+6,8,'#ffd040','right',null);
  for(let j=0;j<3;j++)zeile(j,L.F[j].r,p,A);knopfF(L.F[3].r,(TOUCH.on?'':'4 ')+'NEU '+nr+'$',UI.wahl===3&&!TOUCH.on,g<nr);knopfF(L.F[4].r,'ZU',UI.wahl===9&&!TOUCH.on,false,'#a08060');
  txt((A.a.some(i=>KAT[i]&&KAT[i].boss)?'OBEN: NUR NACH DEM BOSS - ':'')+(Wv.du&&SDUELL.frueh()?'DEIN GEGNER KAEMPFT NOCH':'NOCH '+rest+'s'),x+w/2,y0+212,5,A.g?'#ffd040':'#c8b890','center',null);ctx.restore()}
 // Hinweis ueber dem Haendler, solange das Fenster zu ist
 function schild(){const H=da();if(!H||offen()||typeof A3D==='undefined'||!A3D.on)return;const s=A3D.toScreen(H.x,H.y,K3D.hAt(H.x,H.y)+78);if(!s||!(s.s>0))return;const a=.75+.25*Math.sin(tick*.12);ctx.save();ctx.globalAlpha=a;
  HUDK.platte(s.x-34,s.y-9,68,14,{f:'#3a2a10',r:7,rand:'#ffd040'});txt(TOUCH.on?'HAENDLER':'T HAENDLER',s.x,s.y-6,6,'#ffe9a0','center',null);ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();if(an()&&scene==='arena'&&Wv.phase==='fight'&&!(typeof SCHLAG!=='undefined'&&SCHLAG.an()))try{schild();zeichne()}catch(e){console.error('HAENDLER zeichnen',e)}return r}}
 const ikon=(k,x,y,c,z)=>HK.ikon&&HK.ikon(k,x,y,c,z)||HANDEL.ware(k,x,y,c,z);

 // ---------------------------------------------------------- ONLINE: Haendler, Angebot und Waren im Schnappschuss
 // shd = 0 oder [x,y,f, je Platz 0 oder [a0,a1,a2,gekauft-Bits,r]]; sit = je Platz die Waren als Zeichenkette (Index in KAT, je Stueck ein Buchstabe)
 const IT=i=>String.fromCharCode(97+i);
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){const V=Wv,H=V.hdl;o.shd=H&&pause()?[r1(H.x),r1(H.y),H.f,...H.A.map(A=>A?[...[0,1,2].map(j=>A.a[j]==null?-1:A.a[j]),A.b[0]|A.b[1]<<1|A.b[2]<<2|(A.g|0)<<3,A.r]:0)]:0;
   if(V.P.some(p=>p&&p.it))o.sit=V.P.map(p=>{if(!p||!p.it)return'';let t='';KAT.forEach((D,i)=>{for(let k=0;k<(p.it[D.k]|0);k++)t+=IT(i)});return t})}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!V.srv)return;
   if('shd' in d){const z=d.shd;V.hdl=z?{x:z[0],y:z[1],f:z[2],A:z.slice(3).map(a=>a?{a:a.slice(0,3).map(i=>i<0?null:i),b:[a[3]&1,a[3]>>1&1,a[3]>>2&1],g:a[3]>>3,r:a[4]}:0)}:null}
   if(d.sit)d.sit.forEach((t,s)=>{const p=V.P[s];if(!p)return;const it={};for(const ch of t){const D=KAT[ch.charCodeAt(0)-97];if(D)it[D.k]=(it[D.k]|0)+1}p.it=it})}}
 return{WERT,GW,stufen,anteil,plus,summe,rechne,proz,katalog,ikon,malen:()=>{schild();zeichne()},offen,auf,zu,da,kauf,preis,neuPreis,hat,felder,UI,KAT,LISTE,BOSS,ALLE,EXTRA,HK,schritt}})();
