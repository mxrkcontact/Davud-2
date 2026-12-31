// Fallen Thrones - SURVIVAL: TRUPPEN der Kaserne. Wenige grosse Kaempfer: eine auf Stufe 1, zwei ab Stufe 2. Aufstellungs-Kreis, Bedienung. Nur 3D.
// Stufe 1 RITTER, Stufe 2 RITTER, SCHUETZE oder TANK (b.w1), Stufe 3 aus beiden Wahlen (b.w1 + b.w2, Reihenfolge egal) eine von sechs Endformen mit eigener Spezialattacke (PAAR). Stufe 4: drei neue Kumpane nach der ersten Wahl (b.w1), Zahlen in survival_stufe4.js.
// Regel rechnet nur der Host. Gaeste schicken den Wunsch {t:'skreis',id,rx,ry,rr} und sehen Truppen (al, dazu Feld tr) und Kreise (Feld tk) im Schnappschuss.
// Truppen sind Eintraege in Wv.al: trp:1, knecht:1, o:-1, bes Besitzer (Slot), kas Nummer der Kaserne, art, kind Figur (t_ritter, t_tor, ...), sl Platz im Kreis, kr der Kreis selbst, scd Pause bis zur Spezialattacke, sz sie laeuft gerade.
// Kreis: {x,y,r,v,n}, n = Plaetze. Er haengt an der Kaserne (b.kr) und ist fuer alle ihre Truppen dasselbe Objekt; faellt die Kaserne, behalten die Truppen ihn. v zaehlt bei jeder Aenderung hoch.
// Verhalten: am Platz stehen (bei MITTEL und GROSS ab und zu ein paar Schritte), Monster im Kreis oder bis VOR davor angreifen, danach zurueck. Zahlen sind Startwerte (kein Balance-Test).
// Wichtig: H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al. SURV.alle() ist dort leer, darum merkt sich dieses Modul die Listen vor dem Weltschritt (MO, TL).
// Aufrufen: TRUPPEN.spawn(kaserne, art, slot). slot = Platz 0..zahl(kaserne)-1 im Kreis, weggelassen = der erste freie. Figuren und Bodenring: truppen3d.js, Bilder der Spezialattacken: effekte3d_truppen.js.
// =====================================================================================
const TRUPPEN=(()=>{
 const YS=1.25,VOR=40,MAXK=2,DREH=26,REGEN=26,GR=[25,60,110],GN=['KLEIN','MITTEL','GROSS'];
 // ---------------------------------------------------------- ZAHLEN (Welle 1, Kaserne Stufe 1). reich Nahkampf ueber den Radius des Monsters hinaus, ws Schritte bis zum Treffer, wr danach, cd Pause
 //  weit Schussweite, abst Wunschabstand, sv Pfeiltempo (SCHUETZE). kb Rueckstoss, st Betaeubung (mal 6 Schritte, nicht beim Boss), viele Monster je Stoss, spott Anziehung auf Monster (TANK)
 //  durch Pfeil fliegt durch so viele Monster, fest laesst sich nicht unterbrechen, kugel Eisenkugel statt Pfeil (Wert = Radius des Einschlags)
 //  sz Spezialattacke: t Geschoss, art wie gezielt wird (kegel, kreis, punkt, linie), R Radius oder Laenge, weit Reichweite, f Schaden mal dm, ws Schritte bis zum Ausloesen, wr danach, cd Pause. Sie kommt nur, wenn sie sich lohnt (lohnt)
 const ZA={
  ritter:{n:'RITTER',fig:'t_ritter',hp:1560,dm:78,sp:.98,r:10,reich:22,ws:13,wr:13,cd:14,kb:2,viele:2},
  schuetze:{n:'SCHUETZE',fig:'t_schuetze',hp:840,dm:66,sp:.95,r:9,weit:145,abst:62,ws:18,wr:12,cd:22,sv:7,durch:2},
  tank:{n:'TANK',fig:'t_tank',hp:3840,dm:56,sp:.7,r:12,reich:20,ws:15,wr:16,cd:36,kb:6,st:5,viele:4,spott:70,fest:1},
  // ENDFORMEN (Stufe 3)
  torwacht:{n:'TORWAECHTER',fig:'t_tor',hp:4200,dm:52,sp:.68,r:13,reich:22,ws:15,wr:16,cd:34,kb:8,st:5,viele:4,spott:90,fest:1,sz:{t:'a_ttor',art:'kegel',R:76,f:2.5,ws:20,wr:20,cd:480}},
  kettenhammer:{n:'KETTENHAMMER',fig:'t_ketten',hp:2700,dm:64,sp:.8,r:12,reich:30,ws:15,wr:15,cd:22,kb:5,st:4,viele:4,spott:60,fest:1,sz:{t:'a_tkugel',art:'kreis',R:58,f:2.2,ws:14,wr:34,cd:450}},
  donnerschlund:{n:'DONNERSCHLUND',fig:'t_donner',hp:2500,dm:78,sp:.72,r:12,weit:128,abst:34,ws:18,wr:16,cd:42,sv:6,kugel:22,spott:50,fest:1,sz:{t:'a_tglut',art:'punkt',R:52,weit:150,f:3,ws:26,wr:22,cd:540}},
  riesenklinge:{n:'RIESENKLINGE',fig:'t_riese',hp:1700,dm:84,sp:1.05,r:10,reich:30,ws:14,wr:14,cd:14,kb:3,viele:4,sz:{t:'a_tklinge',art:'kreis',R:62,f:2.6,ws:16,wr:20,cd:450}},
  speersturm:{n:'SPEERSTURM',fig:'t_speer',hp:1400,dm:80,sp:1.05,r:10,reich:32,ws:12,wr:12,cd:14,kb:2,viele:2,sz:{t:'a_tblitz',art:'linie',R:210,weit:170,f:2.4,ws:18,wr:16,cd:420}},
  himmelsschuetze:{n:'HIMMELSSCHUETZE',fig:'t_himmel',hp:960,dm:66,sp:.98,r:9,weit:170,abst:70,ws:18,wr:12,cd:20,sv:8,durch:3,sz:{t:'a_tregen',art:'punkt',R:50,weit:175,hoch:1,f:.8,ws:24,wr:18,cd:540}},
  ...STUFE4.TRUPP};
 // Zwei Wahlen ergeben eine Endform, die Reihenfolge ist egal
 const PAAR={'ritter+ritter':'riesenklinge','ritter+schuetze':'speersturm','ritter+tank':'kettenhammer','schuetze+schuetze':'himmelsschuetze','schuetze+tank':'donnerschlund','tank+tank':'torwacht'};
 const paar=(a,b)=>PAAR[[a||'ritter',b||a||'ritter'].sort().join('+')]||'ritter';
 // Art der Truppe auf Platz sl. Stufe 4: Platz 0 ist der neue Kumpan, Platz 1 bleibt die Endform der Stufe 3 (STUFE4.MISCH 0: beide Plaetze Kumpan)
 const artVon=(b,sl=0)=>(b.lv||1)>3&&STUFE4.form(b)&&!(sl===1&&STUFE4.MISCH)?STUFE4.form(b):(b.lv||1)>2?paar(b.w1,b.w2):b.lv>1&&ZA[b.w1]?b.w1:'ritter',zahl=b=>(b.lv||1)>1&&!(b.kf>1)?MAXK:1;   // b.kf 2: eine doppelt starke Truppe statt zwei (survival_zahl.js)
 const LEB=[1,1.15,2.16,STUFE4.LEB],SCH=[1,1.1,2.1,STUFE4.SCH];   // Leben und Schaden je Stufe der Kaserne. Zusammen mit der Zahl der Truppen mindestens so stark wie frueher sechs kleine
 const ART={};for(const k in ZA)ART[ZA[k].fig]=k;
 const an=()=>typeof SURV!=='undefined'&&SURV.an(),gast=()=>NET.role==='guest',S=()=>Wv&&Wv.srv;
 const ab=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS);
 const lebtT=a=>a&&a.trp&&!a.down&&a.act!=='die'&&a.hp>0,lebtM=m=>m&&m.mon&&m.act!=='die'&&m.act!=='rise'&&m.hp>0;
 let MO=[],TL=[],drin=false;
 const alle=()=>drin?TL.filter(lebtT):Wv.al.filter(lebtT),alleM=()=>drin?MO:Wv.al,alleT=()=>drin?TL:Wv.al;   // alleM, alleT: ohne neue Liste, dann lebtM oder lebtT selbst pruefen
 const da=a=>a.act!=='rise';

 // ---------------------------------------------------------- KREIS
 const boden=(x,y)=>SURV.frei(x,y)&&!!H3.nav().reach[K3D.idx(x,y)];
 // Naechste begehbare Stelle um (x,y), hoechstens R weg, oder null
 function naechsteStelle(x,y,R=40){const M=K3D.M;x=clamp(x,8,M.w-8);y=clamp(y,8,M.h-8);if(boden(x,y))return[x,y];for(let r=6;r<=R;r+=6)for(let i=0,n=Math.max(8,Math.round(r/3));i<n;i++){const a=i/n*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(u>4&&v>4&&u<M.w-4&&v<M.h-4&&boden(u,v))return[Math.round(u),Math.round(v)]}return null}
 // Plaetze im Kreis: einer allein in der Mitte, zwei links und rechts davon. Nur Boden, den man von der Mitte aus gerade erreicht, mit Abstand zueinander
 function plaetze(x,y,r,n=MAXK){if(n<2)return[[x,y]];const z=K3D.hAt(x,y),R=Math.max(14,r*.5),L=[];
  for(const w0 of[Math.PI,0]){let b=null;for(const f of[1,.75,.5])for(const d of[0,.4,-.4,.8,-.8,1.2,-1.2]){if(b)break;const u=x+Math.cos(w0+d)*R*f,v=y+Math.sin(w0+d)*R*f/YS;if(!boden(u,v)||Math.abs(K3D.hAt(u,v)-z)>8||L.some(q=>Math.hypot(q[0]-u,(q[1]-v)*YS)<18)||!H3.walk(x,y,z,u,v,10))continue;b=[u,v]}
   L.push(b||[x,y])}return L}
 const nr=r=>{let b=0;GR.forEach((g,i)=>{if(Math.abs(g-r)<Math.abs(GR[b]-r))b=i});return b};
 // Der Kreis einer Kaserne; beim ersten Mal ein mittlerer vor dem Eingang (Richtung Kartenmitte)
 function kreisVon(b){const n=zahl(b);if(b.kr){if(b.kr.n!==n){b.kr.n=n;b.kr.v++}return b.kr}const dx=K3D.M.w/2-b.x,dy=(K3D.M.h/2-b.y)*YS,l=Math.hypot(dx,dy)||1,q=naechsteStelle(b.x+dx/l*36,b.y+dy/l*36/YS,60)||[b.x,b.y];return b.kr={x:q[0],y:q[1],r:GR[1],v:1,n}}
 // Alle Gruppen: Kaserne mit ihren Truppen, auch Truppen ohne Kaserne. id = Nummer der Kaserne, o = Besitzer
 function gruppen(){const V=Wv;if(gast())return V.tkr||[];const G=new Map();for(const b of V.bau||[])if(b.ty==='spawn'&&BAU.lebt(b))G.set(b.id,{id:b.id,o:b.o,kr:kreisVon(b)});for(const a of V.al)if(lebtT(a)&&a.kr&&!G.has(a.kas))G.set(a.kas,{id:a.kas,o:a.bes,kr:a.kr});return[...G.values()]}
 const gruppe=id=>gruppen().find(g=>g.id===id)||null;
 // Kreis einer Gruppe (beim Gast kurz der eigene Wunsch, bis der Host ihn bestaetigt)
 function kreis(id){const g=gruppe(id);if(!g)return null;const w=UI.wu;if(gast()&&w&&w.id===id&&tick-w.t<45)return w;return g.kr}
 // Host: Kreis setzen. s = Spieler, der es will
 function setzKreis(s,id,x,y,r){const V=Wv;if(!an()||gast()||V.phase!=='fight')return false;x=+x;y=+y;r=+r;if(!(isFinite(x)&&isFinite(y)&&isFinite(r)))return false;const g=gruppe(id),p=V.P[s];if(!g||g.o!==s||!p||p.gone)return false;
  const q=naechsteStelle(x,y);if(!q)return false;Object.assign(g.kr,{x:q[0],y:q[1],r:GR[nr(r)],v:g.kr.v+1});ev({k:'ring',x:r1(q[0]),y:r1(q[1]),r:Math.min(40,g.kr.r),c:'#7dff9a'});return true}
 function wunsch(id,x,y,r){const s=mySlot();if(gast()){const g=gruppe(id),q=naechsteStelle(x,y);if(!g||g.o!==s||!q)return false;UI.wu={id,x:q[0],y:q[1],r:GR[nr(r)],v:tick,t:tick};sendHost({t:'skreis',id,rx:Math.round(x),ry:Math.round(y),rr:GR[nr(r)]});return true}return setzKreis(s,id,x,y,r)}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='skreis'){if(an())setzKreis(slot,d.id|0,d.rx,d.ry,d.rr);return}h0(slot,d)}}

 // ---------------------------------------------------------- KOMMEN UND GEHEN (Host)
 const schmied=s=>{const p=Wv.P[s];return p&&p.it?p.it.schmied|0:0};
 const vonKas=id=>Wv.al.filter(a=>lebtT(a)&&a.kas===id);
 function spawn(b,art='ritter',slot){const V=Wv;if(art!==null&&!ZA[art]||!b||b.tot||gast())return null;const L=vonKas(b.id);   // art null: was die Kaserne auf diesem Platz stellt
  if(slot==null){slot=0;while(L.some(a=>a.sl===slot))slot++}if(slot<0||slot>=zahl(b)||L.some(a=>a.sl===slot))return null;if(art===null)art=artVon(b,slot);const K=ZA[art];
  const C=kreisVon(b),lv=(b.lv||1)-1,f=1+(Math.max(1,S().welle)-1)*.08,dx=C.x-b.x,dy=(C.y-b.y)*YS,l=Math.hypot(dx,dy)||1,s=zahl(b)>1?slot*26-13:0,q=naechsteStelle(b.x+dx/l*18-dy/l*s,b.y+(dy/l*18+dx/l*s)/YS,50);if(!q)return null;
  const kf=b.kf||1,hp=Math.round(K.hp*LEB[lv]*f*kf),a={id:++V.mid,kind:K.fig,art,o:-1,bes:b.o,kas:b.id,sl:slot,kr:C,trp:1,knecht:1,t:'knecht',team:0,x:q[0],y:q[1],z:K3D.hAt(q[0],q[1]),r:K.r,f:dx>0?1:-1,aim:Math.atan2(dy,dx),rush:1,vx:0,vy:0,
   act:'rise',at:0,cd:20,hp,maxhp:hp,kf,dm:K.dm*SCH[lv]*f*kf*(1+.5*schmied(b.o)),sp:K.sp,life:1e9,flash:0,hc:0,scd:120+slot*140};V.al.push(a);return a}
 function stirb(a){a.act='die';a.at=0;a.down=true;a.hp=0;a.rush=0;a.sz=0;ev({k:'puff',x:r1(a.x),y:r1(a.y-10),c:'#d8d0c0',n:10})}
 // Monster treffen eine Truppe (SURV.treffer -> BAU.trifft -> hier). Kurzer Halt, wer fest ist, steht
 function trifft(m,a,dmg){if(!lebtT(a)||!(dmg>0))return 0;a.hp-=dmg;a.flash=5;if(a.hp<=0)stirb(a);else if(!ZA[a.art].fest&&a.act!=='attack'&&a.act!=='rise'&&!(a.hc>0)){a.act='hit';a.at=0;a.hc=45}return dmg}
 // Zielwahl der Monster: die Truppe, die wirkungsvoll naeher ist als bd, oder null. Der TANK zieht Monster in der Naehe auf sich
 function ziel(m,bd){const hz=H3.hz(m);let b=null;for(const a of alleT()){if(!lebtT(a)||!da(a))continue;const d=ab(m,a),K=ZA[a.art],w=d+(Math.abs((a.z||0)-hz)>16?60:0)-(K.spott&&d<110?K.spott:0);if(w<bd){bd=w;b=a}}return b}

 // ---------------------------------------------------------- VERHALTEN (Host, je Truppe ein Schritt)
 const quelle=(a,x,y)=>({x,y,o:a.bes,st:{},t:'bau',bau:1});   // wie die Bauten: Kill und Geld gehen an den Besitzer
 const hau=(q,m,dm,o)=>lebtM(m)?hitArena(q,m,dm,Object.assign({chain:true,sx:q.x,sy:q.y},o)):0;
 const schau=(a,x,y)=>{a.aim=Math.atan2((y-a.y)*YS,x-a.x);a.f=Math.cos(a.aim)>=0?1:-1};
 const eben=(a,m)=>Math.abs(K3D.hAt(m.x,m.y)-a.z)<=18;
 // Laufen: Wegpunkte ueber Rampen und um Mauern (MON.geh, prueft jeden Schritt mit SURV.frei). Springt das Ziel weit, wird neu geplant
 // Haengt sie an einer Ecke (MON.geh weicht dort nicht aus, wenn sie fast genau waagrecht oder senkrecht laeuft), geht sie erst ein kurzes Stueck zur Seite: um = [Schritt x, y, Anzahl], geprueft wird genau dieser Weg
 function umgehe(a,x,y,sp){const w0=Math.atan2((y-a.y)*YS,x-a.x),frei=(u,v)=>SURV.frei(u,v,a.z),v0=a.fest&1?-1:1;for(const d of[5,9,14,20])for(const e of[.9,1.57,2.3])for(const g of[v0,-v0]){const w=w0+e*g,c=Math.cos(w)*sp,q=Math.sin(w)*sp/YS,n=Math.ceil(d/sp);let ok=true;for(let i=1;i<=n&&ok;i++)ok=frei(a.x+c*i,a.y+q*i);
   if(!ok)continue;const X=a.x+c*n,Y=a.y+q*n,f=Math.cos(w0),h=Math.sin(w0)/YS;for(let i=1;i<=8&&ok;i++)ok=frei(X+f*i,Y+h*i);if(ok){a.um=[c,q,n];return}}}
 function geh(a,x,y,sp){if(a.um){const[c,q]=a.um,X=a.x+c,Y=a.y+q;if(a.um[2]-->0&&SURV.frei(X,Y,a.z)){a.x=X;a.y=Y;a.z=K3D.hAt(X,Y);a.rush=0;if(a.act!=='walk'){a.act='walk';a.at=0}return true}a.um=null;a.wp=null;a.wpf=0}
  if(a.gx==null||Math.hypot(a.gx-x,a.gy-y)>24)a.wpf=0;a.gx=x;a.gy=y;a.rush=0;if(a.act!=='walk'){a.act='walk';a.at=0}const ok=typeof MON!=='undefined'&&MON.geh?MON.geh(a,x,y,sp):SURV.lauf(a,x,y,sp);if(a.blk===5&&a.wp)umgehe(a,a.wp[0],a.wp[1],sp);if(a.blk>40){a.blk=0;a.wp=null;a.wpf=0;a.fest=(a.fest|0)+1}return ok}
 const steh=a=>{if(a.act!=='idle'){a.act='idle';a.at=0}a.rush=1};
 // Truppen weichen einander leicht aus. Helden und Monster schieben sie nicht und werden nicht geschoben
 function weiche(a){for(const b of TL){const R=(a.r+b.r)*.95;let dx=a.x-b.x;if(dx>=R||dx<=-R)continue;let dy=(a.y-b.y)*YS;if(dy>=R||dy<=-R||b===a||!lebtT(b)||!da(b))continue;let d=Math.hypot(dx,dy);if(d>=R)continue;if(d<.05){const w=a.id*2.4;dx=Math.cos(w);dy=Math.sin(w);d=1}
   const k=Math.min(.7,(R-Math.min(d,R))*.25),x=a.x+dx/d*k,y=a.y+dy/d*k/YS;if(SURV.frei(x,y,a.z)&&Math.abs(K3D.hAt(x,y)-a.z)<=8){a.x=x;a.y=y}}}
 const sicht=(a,m)=>H3.los(a.x,a.y,a.z+8,m.x,m.y);
 // Monster, um die sich die Truppe kuemmert: im Kreis oder bis VOR davor, der SCHUETZE dazu alles in Schussweite. Mehrere Truppen verteilen sich auf mehrere Monster
 const gilt=(a,m,C,K,mehr=0)=>ab(C,m)<=C.r+VOR+mehr||!!K.weit&&ab(a,m)<=K.weit+mehr;
 function waehle(a,C,K){if(!MO.length)return null;const L=K.weit?[]:null;let n=null,nw=0;   // Nahkampf: der erste mit dem kleinsten Wert, Schuetze: Liste nach Wert
  for(const m of MO){if(Math.abs(m.x-C.x)>C.r+VOR&&!(K.weit&&Math.abs(m.x-a.x)<=K.weit)||!lebtM(m)||!gilt(a,m,C,K))continue;const d=ab(a,m),h=!eben(a,m);if(h&&!K.weit&&ab(C,m)>C.r)continue;let w=d+(h&&!K.weit?60:0);for(const b of TL)if(b!==a&&b.zl===m)w+=12;if(K.spott&&m.ziel&&m.ziel!==a)w-=20;if(L)L.push([w,m]);else if(!n||w<nw){n=m;nw=w}}
  if(!L)return n;L.sort((p,q)=>p[0]-q[0]);for(const[,m]of L.slice(0,5))if(ab(a,m)<=K.weit&&sicht(a,m))return m;for(const[,m]of L)if(ab(C,m)<=C.r+VOR)return m;return null}
 // Heimplatz im Kreis. Bei MITTEL und GROSS geht die Truppe ab und zu ein paar Schritte (nur wenn nichts los ist)
 function heim(a,C,K){if(a.pv!==C.v){a.pv=C.v;const L=C.pl&&C.pl.v===C.v?C.pl.L:(C.pl={v:C.v,L:plaetze(C.x,C.y,C.r,C.n)}).L;[a.hx,a.hy]=L[a.sl]||[C.x,C.y];a.px=a.hx;a.py=a.hy;a.pt=240+a.id%5*60;a.ruht=0;a.fest=0}
  if(C.r>=GR[1]&&a.ruht&&--a.pt<=0){a.pt=260+(a.id*37+Wv.frame)%240;const w=Math.random()*6.2832,d=C.r*.24*Math.random(),x=a.hx+Math.cos(w)*d,y=a.hy+Math.sin(w)*d/YS;if(ab(C,{x,y})<C.r*.92&&boden(x,y)&&H3.walk(a.x,a.y,a.z,x,y,10)){a.px=x;a.py=y;a.ruht=0;a.bum=1}}
  const d=Math.hypot(a.px-a.x,(a.py-a.y)*YS);
  if(a.ruht?d<13:d<3){if(!a.ruht){a.ruht=1;a.bum=0}steh(a);if(C.bl===undefined||C.bv!==C.v){C.bv=C.v;let t=null,td=1e9;for(let i=0;i<SURV.torZahl();i++){const q=SURV.tor(i),e=ab(C,q);if(e<td){td=e;t=q}}C.bl=t?Math.atan2((t.y-C.y)*YS,t.x-C.x):0}a.aim=C.bl;a.f=Math.cos(a.aim)>=0?1:-1;return}   // Blick zum naechsten Tor
  a.ruht=0;if(a.fest>3){a.fest=0;a.hx=a.px=C.x;a.hy=a.py=C.y}   // Platz nicht erreichbar: in die Mitte
  geh(a,a.px,a.py,K.sp*(a.bum?.55:1))}
 function nahkampf(a,t,C,K){const d=ab(a,t),R=K.reich+(t.r||9);
  if(d>R-2||!eben(a,t)){geh(a,t.x,t.y,K.sp);return}
  schau(a,t.x,t.y);if(a.cd<=0){a.act='attack';a.at=0;a.rush=1}else steh(a)}
 function schlag(a,K){const t=a.zl;if(lebtM(t)&&a.at<=K.ws)schau(a,t.x,t.y);
  if(a.at===K.ws){const q=quelle(a,a.x,a.y),o={kb:K.kb,sx:a.x,sy:a.y};if(K.st)o.st=K.st;let n=0;const L=[t,...(K.viele>1?MO.filter(m=>m!==t):[])];
   for(const m of L){if(n>=K.viele)break;if(!lebtM(m)||ab(a,m)>K.reich+(m.r||9)+8||!eben(a,m))continue;const w=Math.atan2((m.y-a.y)*YS,m.x-a.x)-a.aim;if(m!==t&&Math.cos(w)<.2)continue;if(hau(q,m,a.dm,o)>0)n++}
   if(n){ev({k:'sfx',s:K.st?'heavy':'hit',x:r1(a.x),y:r1(a.y)});if(K.st)ev({k:'ring',x:r1(a.x+Math.cos(a.aim)*14),y:r1(a.y+Math.sin(a.aim)*11),r:16,c:'#ffe9a0'})}}
  if(a.at>=K.ws+K.wr){a.act='idle';a.at=0;a.cd=K.cd}}
 // SCHUETZE: schiesst, sobald er darf; dazwischen haelt er Abstand, bleibt dabei aber im Kreis
 function fernkampf(a,t,C,K){const d=ab(a,t),s=d<=K.weit&&sicht(a,t);
  if(s&&a.cd<=0){schau(a,t.x,t.y);a.act='attack';a.at=0;a.rush=1;return}
  if(d<K.abst){const w0=Math.atan2((a.y-t.y)*YS,a.x-t.x);for(const e of[0,.7,-.7,1.4,-1.4]){const x=a.x+Math.cos(w0+e)*22,y=a.y+Math.sin(w0+e)*22/YS;if(ab(C,{x,y})<=Math.max(C.r,18)&&boden(x,y)&&H3.walk(a.x,a.y,a.z,x,y,10)){geh(a,x,y,K.sp*.9);return}}}
  if(!s&&ab(C,a)<C.r-3&&ab(C,t)<=C.r+VOR){geh(a,t.x,t.y,K.sp);return}
  if(!s)return heim(a,C,K);schau(a,t.x,t.y);steh(a)}
 function schuss(a,K){const t=a.zl;if(lebtM(t)&&a.at<=K.ws)schau(a,t.x,t.y);
  if(a.at===K.ws&&lebtM(t)){const T=Math.min(26,ab(a,t)/K.sv),x=t.x+clamp(t.bvx||0,-3,3)*T*.8,y=t.y+clamp(t.bvy||0,-3,3)*T*.8,dx=x-a.x,dy=(y-a.y)*YS,l=Math.hypot(dx,dy)||1,tz=K3D.hAt(t.x,t.y);
   Wv.proj.push({t:K.kugel?'a_teisen':'a_tpfeil',x:a.x+dx/l*7,y:a.y+dy/l*7/YS,vx:dx/l*K.sv,vy:dy/l*K.sv/YS,age:0,r:Math.max(3,Math.ceil(l/K.sv)),col:Math.round(Math.max(12,18+a.z-tz)),o:Wv.P[a.bes]?a.bes:Wv.P.findIndex(p=>p),z:tz,k3:0,hs:[],d:a.dm,bes:a.bes,n:K.durch||1});
   ev({k:'sfx',s:K.kugel?'moerser':'bogen',x:r1(a.x),y:r1(a.y)})}
  if(a.at>=K.ws+K.wr){a.act='idle';a.at=0;a.cd=K.cd}}

 // ---------------------------------------------------------- SPEZIALATTACKEN (Host). Geschosse a_t...: x, y Ort, col Blickwinkel oder Hoehe, r Radius oder Flugbilder, age. Nur diese Felder sieht auch der Gast
 // Wie viele Monster traefe sie, wenn sie auf m zielt? Ein einzelnes zaehlt doppelt, wenn es gross genug ist (Boss oder mehr Leben, als die Attacke nimmt)
 const drin_=(a,m,w,L,b)=>{const dx=m.x-a.x,dy=(m.y-a.y)*YS,l=dx*Math.cos(w)+dy*Math.sin(w);return l>0&&l<=L&&Math.abs(dy*Math.cos(w)-dx*Math.sin(w))<=b+(m.r||9)};
 function lohnt(a,Z,m){const w=Math.atan2((m.y-a.y)*YS,m.x-a.x);let n=0;for(const q of MO){if(!lebtM(q))continue;const d=ab(a,q);
   const ja=Z.art==='kreis'||Z.art==='stampf'?d<=Z.R+(q.r||9)-4&&eben(a,q):Z.art==='kegel'?d<=Z.R+(q.r||9)-6&&eben(a,q)&&Math.cos(Math.atan2((q.y-a.y)*YS,q.x-a.x)-w)>.55:Z.art==='linie'?drin_(a,q,w,Z.R,Z.breit||5):ab(m,q)<=Z.R+(q.r||9)-6;
   if(ja)n+=q.boss||q.hp>a.dm*Z.f*1.3?2:1}return n}
 function beginne(a,C,K){const Z=K.sz;let b=null,bn=1;for(const m of MO){if(!lebtM(m)||!gilt(a,m,C,K,14))continue;const d=ab(a,m);if(d>(Z.weit||Z.R)||Z.weit&&!Z.hoch&&!sicht(a,m)||!Z.weit&&!eben(a,m))continue;const n=lohnt(a,Z,m);if(n>bn){bn=n;b=m;if(Z.art==='kreis')break}}
  if(!b)return false;a.zl=b;a.act='attack';a.at=0;a.sz=1;a.rush=1;a.um=null;schau(a,b.x,b.y);for(const q of TL)if(q!==a&&q.kas===a.kas)q.scd=Math.max(q.scd|0,90);   // die beiden wechseln sich ab
  return true}
 const wirf=(a,Z,o)=>Wv.proj.push(Object.assign({t:Z.t,x:a.x,y:a.y,vx:0,vy:0,age:0,r:Z.R,col:Math.round(a.aim*100)/100,o:Wv.P[a.bes]?a.bes:Wv.P.findIndex(p=>p),z:a.z,k3:0,hs:[],d:a.dm*Z.f,bes:a.bes,wer:a},o));
 const LOS={
  kegel(a,Z){wirf(a,Z);ev({k:'sfx',s:'heavy',x:r1(a.x),y:r1(a.y)});ev({k:'shake',v:3})},
  kreis(a,Z){wirf(a,Z);a.dreh=a.aim;ev({k:'sfx',s:Z.t==='a_tkugel'?'storm':'swing',x:r1(a.x),y:r1(a.y)})},
  stampf(a,Z){wirf(a,Z);ev({k:'sfx',s:'finalhit',x:r1(a.x),y:r1(a.y)});ev({k:'shake',v:5})},
  linie(a,Z){const c=Math.cos(a.aim),s=Math.sin(a.aim),v=9;wirf(a,Z,{x:a.x+c*10,y:a.y+s*10/YS,vx:c*v,vy:s*v/YS,r:Math.round(Z.R/v)});ev({k:'sfx',s:Z.breit?'fire':'zap',x:r1(a.x),y:r1(a.y)})},
  punkt(a,Z,t){const x=t?t.x:a.zx,y=t?t.y:a.zy;if(x==null)return;if(Z.hoch){wirf(a,Z,{x,y,z:K3D.hAt(x,y)});ev({k:'sfx',s:'bogen',x:r1(a.x),y:r1(a.y)});return}
   const c=Math.cos(a.aim),s=Math.sin(a.aim),v=5.5,l=Math.max(8,ab(a,{x,y})-16);wirf(a,Z,{x:a.x+c*16,y:a.y+s*16/YS,vx:c*v,vy:s*v/YS,r:Math.max(2,Math.round(l/v))});ev({k:'sfx',s:'moerser',x:r1(a.x),y:r1(a.y)});ev({k:'shake',v:2})}};
 function spezial(a,K){const Z=K.sz,t=lebtM(a.zl)?a.zl:null;if(t){a.zx=t.x;a.zy=t.y;if(a.at<Z.ws)schau(a,t.x,t.y)}
  if(a.at===Z.ws){LOS[Z.art](a,Z,t);a.scd=Z.cd}
  if(Z.art==='kreis'&&a.at>Z.ws&&a.at<=Z.ws+DREH)a.aim=a.dreh+(a.at-Z.ws)/DREH*6.2832;   // eine ganze Drehung
  if(a.at>=Z.ws+Z.wr){a.act='idle';a.at=0;a.sz=0;a.cd=K.cd}}

 function schritt(a){const V=Wv,K=ZA[a.art]||ZA.ritter;a.at++;if(a.cd>0)a.cd--;if(a.flash>0)a.flash--;if(a.hc>0)a.hc--;if(a.scd>0)a.scd--;
  if(a.act==='die'){if(a.at>40)a.raus=1;return}if(a.act==='rise'){if(a.at>24){a.act='idle';a.at=0}return}
  if(!(a.hp>0)){stirb(a);return}a.z=K3D.hAt(a.x,a.y);const C=a.kr;
  if(a.act==='hit'){if(a.at>=9){a.act='idle';a.at=0}return}
  if(a.act==='attack'){if(a.sz)spezial(a,K);else if(K.weit)schuss(a,K);else schlag(a,K);return}
  const zc=ab(C,a);if(zc>C.r+VOR+20)a.weg_=1;else if(zc<C.r*.9)a.weg_=0;   // zu weit draussen (Kreis verschoben): erst zurueck
  let t=a.zl;if(t&&(!lebtM(t)||!gilt(a,t,C,K,14)))t=null;if(!t||(V.frame+a.id)%15===0)t=waehle(a,C,K);if(a.weg_)t=null;a.zl=t;if(t&&K.sz&&!(a.scd>0)&&(V.frame+a.id)%8===0&&beginne(a,C,K))return;
  if(!t)heim(a,C,K);else{a.ruht=0;a.bum=0;if(K.weit)fernkampf(a,t,C,K);else nahkampf(a,t,C,K)}
  weiche(a)}
 {const u0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].trp){const a=V.al[0];try{schritt(a)}catch(e){console.error('TRUPPEN',e)}if(a.raus)V.al=[];return}return u0()}}
 // Vor dem Weltschritt die ganzen Listen merken (siehe Kopf)
 {const w0=H3.world;H3.world=function(){if(!an()||gast())return w0();const L=Wv.al;MO=L.filter(lebtM);TL=L.filter(lebtT);drin=true;try{return w0()}finally{drin=false}}}

 // ---------------------------------------------------------- PFEIL a_tpfeil: r = Flugbilder bis zum Ziel, col = Starthoehe ueber dem Ziel. Fliegt danach noch kurz weiter
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,drehe}=AA,ph=(q,k)=>q.col+(13-q.col)*Math.min(1,k/Math.max(1,q.r))+Math.sin(Math.min(1,k/Math.max(1,q.r))*3.1416)*q.r*.35;
  UPD.a_tpfeil=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r+(q.n>1?12:5)||K3D.solid(q.x,q.y)||K3D.hAt(q.x,q.y)>q.z+q.col+8){q.dead=true;return}
   for(const m of alleM())if(lebtM(m)&&!q.hs.includes(m)&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<(m.r||9)+5){q.hs.push(m);hau(quelle(q,q.x-q.vx*3,q.y-q.vy*3),m,q.d);ev({k:'spark',x:r1(q.x),y:r1(q.y-14),c:'#d8ffb0'});if(--q.n<1){q.dead=true;return}}};
  // DONNERSCHLUND: Eisenkugel, kleiner Einschlag. Alle hier: hs = schon getroffen, triff schlaegt alle, fuer die wo(m, Abstand) gilt, je einmal
  const triff=(q,x,y,wo,f,o)=>{let n=0;const s=quelle(q,x,y);for(const m of alleM()){if(!lebtM(m)||q.hs.includes(m))continue;const d=Math.hypot(m.x-x,(m.y-y)*YS);if(!wo(m,d))continue;q.hs.push(m);if(hau(s,m,q.d*f,o)>0)n++}return n};
  const flach=(q,m)=>Math.abs(K3D.hAt(m.x,m.y)-q.z)<=20,stoss=q=>K3D.solid(q.x,q.y)||K3D.hAt(q.x,q.y)>q.z+26,an_=q=>alleM().some(m=>lebtM(m)&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<(m.r||9)+6);
  // Beide Kugeln bleiben nach dem Einschlag kurz liegen (vx = vy = 0): so sieht ihn auch, wer die Kugel nie fliegen sah (Ziel ganz nah, Gast zwischen zwei Paketen)
  const liegt=q=>{if(!q.aus)return false;if(--q.aus<1)q.dead=true;return true},platz=q=>{q.vx=q.vy=0;q.aus=10};
  UPD.a_teisen=(q,o,k)=>{if(liegt(q))return;q.x+=q.vx;q.y+=q.vy;const M=ZA.donnerschlund;if(!an_(q)&&k<q.r+4&&!(K3D.solid(q.x,q.y)||K3D.hAt(q.x,q.y)>q.z+q.col+8))return;triff(q,q.x,q.y,(m,d)=>d<=M.kugel+(m.r||9)-4,1,{kb:3,st:2});ev({k:'sfx',s:'hit',x:r1(q.x),y:r1(q.y)});platz(q)};
  // TORSCHLAG: Druckwelle im Kegel, laeuft in 12 Bildern bis zum Rand
  UPD.a_ttor=(q,o,k)=>{if(k<=13)triff(q,q.x,q.y,(m,d)=>d-(m.r||9)<=q.r*k/12&&d<=q.r+(m.r||9)&&flach(q,m)&&(d<14||Math.cos(Math.atan2((m.y-q.y)*YS,m.x-q.x)-q.col)>.45),1,{kb:12,st:8});if(k>30)q.dead=true};
  // KUGELKREIS: die Kugel laeuft einmal ganz herum, getroffen wird, wo sie gerade vorbeikommt
  UPD.a_tkugel=(q,o,k)=>{const a=q.wer;if(!lebtT(a)){q.dead=true;return}q.x=a.x;q.y=a.y;const w=k/DREH*6.2832;if(k<=DREH+1)triff(q,q.x,q.y,(m,d)=>{if(d>q.r+(m.r||9)||!flach(q,m))return false;let e=(Math.atan2((m.y-q.y)*YS,m.x-q.x)-q.col)%6.2832;if(e<0)e+=6.2832;return e<=w||d<12},1,{kb:7,st:6});if(k>DREH+6)q.dead=true};
  // KLINGENRING: Klingen fahren ringsum nach aussen
  UPD.a_tklinge=(q,o,k)=>{if(k<=12)triff(q,q.x,q.y,(m,d)=>d-(m.r||9)<=q.r*k/11&&d<=q.r+(m.r||9)&&flach(q,m),1,{kb:3,st:6});if(k>30)q.dead=true};
  // GLUTKUGEL: fliegt flach zum dichtesten Haufen und platzt
  UPD.a_tglut=(q,o,k)=>{if(liegt(q))return;q.x+=q.vx;q.y+=q.vy;if(!an_(q)&&k<q.r&&!stoss(q))return;if(K3D.solid(q.x,q.y)){q.x-=q.vx;q.y-=q.vy}const R=ZA.donnerschlund.sz.R;triff(q,q.x,q.y,(m,d)=>d<=R+(m.r||9)-4,1,{kb:9,st:6});ev({k:'sfx',s:'finalhit',x:r1(q.x),y:r1(q.y)});ev({k:'shake',v:4});platz(q)};
  // BLITZSPEER: durch alle hindurch, von jedem Treffer springt ein Blitz auf bis zu zwei Nachbarn (a_tfunke, nur Bild: vx, vy fuehren in 8 Bildern zum Ziel)
  UPD.a_tblitz=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r||stoss(q)){q.dead=true;return}
   for(const m of alleM()){if(!lebtM(m)||q.hs.includes(m)||Math.hypot(m.x-q.x,(m.y-q.y)*YS)>(m.r||9)+8)continue;q.hs.push(m);hau(quelle(q,q.x-q.vx*2,q.y-q.vy*2),m,q.d,{kb:2,st:5});let n=0;
    for(const e of alleM()){if(n>1)break;if(!lebtM(e)||e===m||q.hs.includes(e))continue;const d=ab(m,e);if(d>48)continue;n++;q.hs.push(e);hau(quelle(q,m.x,m.y),e,q.d*.5,{st:4});Wv.proj.push({t:'a_tfunke',x:m.x,y:m.y,vx:(e.x-m.x)/8,vy:(e.y-m.y)/8,age:0,r:8,col:0,o:q.o,z:K3D.hAt(m.x,m.y),k3:0,hs:[]})}
    if(n)ev({k:'sfx',s:'zap',x:r1(m.x),y:r1(m.y)})}};
  // STUFE 4. DRACHENFEUER: Feuerwelle im Kegel, laeuft in 16 Bildern bis zum Rand. PHOENIX: Feuervogel fliegt breit durch alle hindurch. ERDBEBEN: Welle ringsum, wer sie abbekommt, steht still
  UPD.a_tdrache=(q,o,k)=>{if(k<=17)triff(q,q.x,q.y,(m,d)=>d-(m.r||9)<=q.r*k/16&&d<=q.r+(m.r||9)&&flach(q,m)&&(d<14||Math.cos(Math.atan2((m.y-q.y)*YS,m.x-q.x)-q.col)>.55),1,{kb:6,st:3});if(k>34)q.dead=true};
  UPD.a_tphoenix=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r||stoss(q)){q.dead=true;return}triff(q,q.x,q.y,(m,d)=>d<=(m.r||9)+ZA.phoenix.sz.breit,1,{kb:4,st:3})};
  UPD.a_tbeben=(q,o,k)=>{if(k<=13)triff(q,q.x,q.y,(m,d)=>d-(m.r||9)<=q.r*k/12&&d<=q.r+(m.r||9)&&flach(q,m),1,{kb:4,st:14});if(k>34)q.dead=true};
  UPD.a_tfunke=(q,o,k)=>{if(k<=8){q.x+=q.vx;q.y+=q.vy}if(k>14)q.dead=true};
  // PFEILREGEN: erst der Schatten am Boden, dann vier Schauer
  UPD.a_tregen=(q,o,k)=>{if(k>=REGEN&&k<REGEN+32&&(k-REGEN)%8===0){q.hs=[];const n=triff(q,q.x,q.y,(m,d)=>d<=q.r+(m.r||9)-4,1,{st:2});if(n)ev({k:'sfx',s:'hit',x:r1(q.x),y:r1(q.y)})}if(k>REGEN+44)q.dead=true};
  for(const t of['teisen','ttor','tkugel','tklinge','tglut','tblitz','tfunke','tregen','tdrache','tphoenix','tbeben'])BILD['a_'+t]={B:0,H:0};   // Bilder nur in 3D: effekte3d_truppen.js
  const li=(c,w,f,x0,x1)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,0);c.lineTo(x1,0);c.stroke()};
  BILD.a_tpfeil={B:0,H:q=>[20,20,Math.max(30,(q.col|0)+q.r*.35+14),8],h:(q,k)=>drehe(q,ph(q,k),c=>{li(c,3,OUT,-8,7);li(c,1.4,'#e0c890',-8,7);poly(c,[{x:11,y:0},{x:5,y:-2.8},{x:5,y:2.8}],OUT);poly(c,[{x:10,y:0},{x:6,y:-1.6},{x:6,y:1.6}],'#e8f0f8');poly(c,[{x:-7,y:0},{x:-11,y:-3},{x:-9,y:0},{x:-11,y:3}],'#7dff9a')})}}
 // 2D-Zeichner kennt die Truppen nicht (Survival gibt es nur in 3D)
 {const d0=drawAlly;drawAlly=function(a){if(a&&ART[a.kind])return;return d0(a)}}

 // ---------------------------------------------------------- ONLINE: tr = je Truppe [Index in al, Besitzer, Kaserne, Blick x20, 1 haelt den Blick + 2 Spezialattacke], tk = Kreise [Kaserne, x, y, r, Besitzer, Plaetze]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.srv&&Wv.bau){const L=[];Wv.al.forEach((a,i)=>{if(a.trp)L.push([i,a.bes,a.kas,Math.round((a.aim||0)*20),(a.rush?1:0)+(a.sz?2:0)])});if(L.length)o.tr=L;const G=gruppen();if(G.length)o.tk=G.map(g=>[g.id,Math.round(g.kr.x),Math.round(g.kr.y),g.kr.r,g.o,g.kr.n||1])}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!d.sv)return;for(const[i,bes,kas,aim,rush]of d.tr||[]){const a=V.al[i];if(a)Object.assign(a,{trp:1,knecht:1,art:ART[a.kind],bes,kas,aim:aim/20,rush:rush&1,sz:rush>>1,down:a.act==='die'})}
   V.tkr=(d.tk||[]).map(k=>({id:k[0],o:k[4],kr:{x:k[1],y:k[2],r:k[3],n:k[5]||1,v:k[1]+'_'+k[2]+'_'+k[3]}}))}}

 // ---------------------------------------------------------- BEDIENUNG: Tipp oder Klick auf eine eigene Truppe oder Kaserne (Taste C: die naechste) zeigt ihren Kreis, in der Pause und im Kampf
 // An der Fahne in der Mitte ziehen verschiebt den Kreis (R1a), der Rest des Bildes bleibt Steuerkreis und Angriff.
 // Handy: kurzer Tipp auf die Truppe oeffnet (gehalten oder gezogen bleibt es der Steuerkreis). Finger auf Fahne oder Knopf: overlayUp gilt, die Kamera dreht nicht mit (wie SETZEN beim Bauen).
 // UI: id Gruppe, zieh Zeiger an der Fahne, zx/zy sein Bildpunkt, x/y Vorschau, halt Zeiger auf einem Knopf, tap moeglicher Tipp, wu eigener Wunsch beim Gast
 const UI={id:null,t0:0,tl:0,zieh:null,zx:0,zy:0,ox:0,oy:0,x:0,y:0,halt:null,tap:null,wu:null,tipp:0};
 const ZEIT=720;   // im Kampf schliesst sich der Kreis von selbst (Schritte ohne Eingabe)
 const pause=()=>an()&&S().phase==='pause',ich=()=>Wv.P[mySlot()];
 const darf=()=>an()&&scene==='arena'&&Wv.phase==='fight'&&typeof A3D!=='undefined'&&A3D.on&&!!ich()&&!ich().gone&&!BAU.offen()&&!(typeof HAENDLER!=='undefined'&&HAENDLER.offen());
 const offen=()=>UI.id!=null&&an();
 const bild=(x,y,z)=>{const q=A3D.toScreen(x,y,z);return q&&q.s>0?q:null};
 const hudBei=q=>{if(typeof SHUD==='undefined'||!SHUD.knopfDa)return false;const mx=mouse.x,my=mouse.y;mouse.x=q.x;mouse.y=q.y;try{return!!SHUD.knopfDa()}finally{mouse.x=mx;mouse.y=my}};
 // Eigene Gruppe unter einem Bildpunkt oder null. Mit der Maus gewinnt der Angriff, wenn ein Monster nahe am Helden oder unter dem Zeiger ist (Taste C geht immer)
 function unter(q){if(!darf()||hudBei(q)||typeof SEVO!=='undefined'&&SEVO.ueber(q))return null;const V=Wv,s=mySlot();let b=null,bd=1;const pr=(x,y,z,R,k,id)=>{const p=bild(x,y,z);if(!p)return;const d=Math.hypot(q.x-p.x,(q.y-p.y)*.8)/Math.max(R,k*p.s);if(d<bd){bd=d;b=id}};
  for(const a of V.al)if(lebtT(a)&&a.bes===s)pr(a.x,a.y,K3D.hAt(a.x,a.y)+14,11,15,a.kas);for(const k of V.bau||[])if(k.ty==='spawn'&&k.o===s&&BAU.lebt(k))pr(k.x,k.y,k.z+16,16,24,k.id);
  if(b!=null&&!TOUCH.on)for(const m of V.al)if(lebtM(m)){if(ab(ich(),m)<95)return null;const p=bild(m.x,m.y,K3D.hAt(m.x,m.y)+14);if(p&&Math.hypot(q.x-p.x,(q.y-p.y)*.8)<16*p.s)return null}return b}
 function wahl(id){if(id==null||UI.id===id)return zu();const C=kreis(id);if(!C)return zu();UI.id=id;UI.t0=UI.tl=tick;UI.x=C.x;UI.y=C.y;UI.zieh=null;sfx('select')}
 function zu(){UI.id=null;UI.zieh=null}
 // Was gezeichnet wird: der gewaehlte Kreis, beim Ziehen die Vorschau. ok = dort geht es
 function bildKreis(){if(!offen())return null;const C=kreis(UI.id);if(!C)return null;const g=gruppe(UI.id),n=g&&g.kr.n||1;if(UI.zieh==null)return{x:C.x,y:C.y,r:C.r,n,ok:true,zieh:false};const q=naechsteStelle(UI.x,UI.y);return{x:q?q[0]:UI.x,y:q?q[1]:UI.y,r:C.r,n,ok:!!q,zieh:true}}
 const LI=()=>-OX,RE=()=>W+OX;
 // Fahne in der Bildmitte des Kreises (am Bildrand festgehalten, wenn die Mitte nicht zu sehen ist)
 function fahne(){const K=bildKreis();if(!K)return null;const s=bild(K.x,K.y,K3D.hAt(K.x,K.y)),x=s?s.x:W/2,y=s?s.y:H/2,X=clamp(x,LI()+22,RE()-22),Y=clamp(y,46,H-24);return{x:X,y:Y,rand:!s||Math.hypot(X-x,Y-y)>2}}
 // Knoepfe: drei Groessen und OK, an der Fahne, nie unter den Angriffsknoepfen
 function knoepfe(){if(!offen())return[];const f=fahne();if(!f)return[];const w=34,h=26,g=4,B=4*w+3*g,re=TOUCH.on?RE()-KNOPFX()-150:RE()-6,x=clamp(f.x-B/2,LI()+6,re-B);let y=f.y+20;if(y+h>H-(TOUCH.on?6:42))y=f.y-24-h;
  return[0,1,2,3].map(i=>({k:i<3?i:'ok',r:[x+i*(w+g),y,w,h]}))}
 const rIn=(q,r)=>q.x>=r[0]-1&&q.x<r[0]+r[2]+1&&q.y>=r[1]-1&&q.y<r[1]+r[3]+1;
 const anFahne=q=>{if(!offen())return false;const f=fahne();return!!f&&Math.hypot(q.x-f.x,q.y-f.y)<18};
 const aufKnopf=q=>knoepfe().find(k=>rIn(q,k.r));
 function druck(k){UI.tl=tick;if(k==='ok'){sfx('select');return zu()}const C=kreis(UI.id);if(!C)return zu();sfx(wunsch(UI.id,C.x,C.y,GR[k])?'select':'block')}
 const ziehe=()=>{const b=BAU.boden(UI.zx+UI.ox,UI.zy+UI.oy);if(b){const M=K3D.M;UI.x=clamp(b[0],8,M.w-8);UI.y=clamp(b[1],8,M.h-8)}};
 // Zeiger. Gibt true, wenn der Druck zum Kreis gehoert
 function runter(q,p,finger){if(!darf())return false;
  if(offen()){const k=aufKnopf(q);if(k){UI.halt=p;druck(k.k);return true}
   if(anFahne(q)){const f=fahne();UI.zieh=UI.halt=p;UI.zx=q.x;UI.zy=q.y;UI.ox=f.rand?0:f.x-q.x;UI.oy=f.rand?0:f.y-q.y;UI.tl=tick;ziehe();return true}}
  if(finger){const id=unter(q);UI.tap=id!=null&&!Object.values(TOUCH.btn).includes(p)?{p,id,x:q.x,y:q.y,t:tick}:null;return false}
  const id=unter(q);if(id!=null){wahl(id);return true}return false}
 function weiter(q,p){if(UI.zieh===p){UI.zx=q.x;UI.zy=q.y;UI.tl=tick}else if(UI.tap&&UI.tap.p===p&&Math.hypot(q.x-UI.tap.x,q.y-UI.tap.y)>7)UI.tap=null}
 function hoch(p,ab_){if(UI.zieh===p){ziehe();const C=kreis(UI.id);if(C&&!ab_)sfx(wunsch(UI.id,UI.x,UI.y,C.r)?'select':'block');UI.zieh=null;UI.tl=tick}
  if(UI.tap&&UI.tap.p===p){if(!ab_&&tick-UI.tap.t<18&&darf())wahl(UI.tap.id);UI.tap=null}if(UI.halt===p)UI.halt=null}
 if(typeof cv!=='undefined'&&cv&&cv.addEventListener){
  cv.addEventListener('pointerdown',e=>{if(!an()||scene!=='arena'||e.pointerType!=='touch'&&e.button)return;if(runter(cpos(e),e.pointerId,e.pointerType==='touch'))mouse.click=false});
  cv.addEventListener('pointermove',e=>{if(UI.zieh!=null||UI.tap)weiter(cpos(e),e.pointerId)});
  cv.addEventListener('pointerup',e=>hoch(e.pointerId));cv.addEventListener('pointercancel',e=>hoch(e.pointerId,1))}
 // Was dem Kreis gehoert, ist weder Steuerkreis noch Angriff. overlayUp: Finger auf Fahne oder Knopf
 {const e0=arEvoHit;arEvoHit=function(q){if(e0(q))return true;try{if(scene==='arena'&&an()&&darf()){if(offen()&&(aufKnopf(q)||anFahne(q)))return true;if(!TOUCH.on&&unter(q)!=null)return true}}catch(e){}return false}}
 {const o0=overlayUp;overlayUp=function(){return!!(scene==='arena'&&an()&&UI.halt!=null)||o0()}}
 function stepUI(){if(!an()||scene!=='arena'){if(UI.id!=null)zu();UI.halt=null;return}
  if(pressed.has('KeyC')&&darf()){if(offen())zu();else{const p=ich(),s=mySlot(),L=gruppen().filter(g=>g.o===s).sort((a,b)=>ab(p,a.kr)-ab(p,b.kr));if(L[0])wahl(L[0].id)}}
  if(!UI.tipp&&tick%20===0&&darf()&&Wv.al.some(a=>lebtT(a)&&da(a)&&a.bes===mySlot())){UI.tipp=1;say(TOUCH.on?'TRUPPE ANTIPPEN = AUFSTELLEN':'TRUPPE ANKLICKEN ODER C = AUFSTELLEN')}   // einmal je Lauf
  if(UI.id==null)return;const g=gruppe(UI.id);if(!g||g.o!==mySlot()||!darf()){zu();return}if(UI.zieh!=null)ziehe();if(!pause()&&UI.zieh==null&&tick-UI.tl>ZEIT)zu()}
 {const s0=stepArena;stepArena=function(){stepUI();s0()}}

 // ---------------------------------------------------------- ZEICHNEN (2D ueber dem 3D-Bild, der Ring am Boden kommt aus truppen3d.js)
 function malen(){if(!offen()||!darf())return;const K=bildKreis();if(!K)return;const u=Math.min(1,(tick-UI.t0)/8),C=kreis(UI.id),akt=nr(C.r),f=fahne(),c=K.ok?'#7dff9a':'#ff6a5a';ctx.save();ctx.globalAlpha*=u;
  if(f){const r=10+(K.zieh?2:Math.sin(tick*.12)*.7);circ(ctx,f.x,f.y,r+1.6,OUT);circ(ctx,f.x,f.y,r,c);circ(ctx,f.x,f.y,r-2,'#15302a');
   const x=f.x-2,y=f.y+5;Lp(ctx,{x,y},{x,y:y-12},2.6,OUT);Lp(ctx,{x,y},{x,y:y-12},1.3,'#f0e0b0');poly(ctx,[{x,y:y-12},{x:x+8,y:y-9},{x,y:y-6}],c);
   for(let i=0;i<4;i++){const a=i*1.5708,X=f.x+Math.cos(a)*(r+6),Y=f.y+Math.sin(a)*(r+6),e=2.6;poly(ctx,[{x:X+Math.cos(a)*e,y:Y+Math.sin(a)*e},{x:X-Math.sin(a)*e,y:Y+Math.cos(a)*e},{x:X+Math.sin(a)*e,y:Y-Math.cos(a)*e}],c)}}
  if(!K.zieh)for(const k of knoepfe()){const[x,y,w,h]=k.r;if(k.k==='ok'){ST.knopf(x,y,w,h,'OK',{art:'gruen',g:7});continue}const ja=k.k===akt;ctx.fillStyle=ja?'#f0d080':'#02101c';HUDK.pfad(x-1.5,y-1.5,w+3,h+3,7);ctx.fill();ctx.fillStyle=ja?'#2c5a44':'rgba(20,32,44,.94)';HUDK.pfad(x,y,w,h,6);ctx.fill();
   const R=[2.4,4.4,6.6][k.k];ctx.strokeStyle=ja?'#aaffc0':'#c8d8e0';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(x+w/2,y+9.5,R*1.5,R,0,0,7);ctx.stroke();txt(GN[k.k],x+w/2,y+h-7.5,5,ja?'#ffffff':'#c8d8e0','center',null)}
  const t=K.zieh?(K.ok?'LOSLASSEN = HIER AUFSTELLEN':'HIER GEHT ES NICHT'):tick-UI.t0<200?'FAHNE ZIEHEN = TRUPPEN HIERHER':'';
  if(t){const w=t.length*6.1+14,y=30;HUDK.platte(W/2-w/2,y,w,14,{f:'#0f1a26',r:7,rand:c,a:.9});txt(t,W/2,y+4,6,K.ok?'#ffe9a0':'#ffb0a0','center',null)}
  ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();if(offen()&&Wv.phase==='fight'&&scene==='arena'&&!(typeof SCHLAG!=='undefined'&&SCHLAG.an())){try{malen()}catch(e){console.error('TRUPPEN zeichnen',e)}}return r}}
 // Rundenstart: Bedienung leer. Lebensbalken der Truppen: eigene gruen, die der Mitspieler blau, gegen eine andere Seite (Wv.du: GEGENEINANDER, ARENA-KAMPF, Burgsturm) die der Gegner rot (Monster sind lila)
 const gegner=i=>{const D=Wv.du;return!!D&&(D.sl[i]===1)!==(D.sl[mySlot()]===1)},balkenF=a=>a.bes===mySlot()?'#5fe070':gegner(a.bes)?'#ff5a5a':'#4fa8ff';
 let hud=0;
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);zu();UI.halt=UI.tap=UI.wu=null;UI.tipp=0;MO=[];TL=[];if(Wv)Wv.tkr=[];if(!hud&&typeof HUDK!=='undefined'){hud=1;const b0=HUDK.balken;HUDK.balken=function(x,y,w,h,p,c,me){if(p&&p.trp&&typeof SCHLAG!=='undefined'&&SCHLAG.an())return;return b0(x,y,w,h,p,p&&p.trp?balkenF(p):c,me)}}return r}}
 return{W:ZA,GR,GN,MAXK,DREH,REGEN,VOR,PAAR,paar,artVon,zahl,LEB,SCH,ART,spawn,schritt,kreis,setzKreis,wunsch,wahl,zu,ziel,trifft,alle,gruppen,plaetze,naechsteStelle,vonKas,UI,balkenF,offen,bildKreis,fahne,knoepfe,unter,runter,weiter,hoch,druck,stepUI,malen}})();
