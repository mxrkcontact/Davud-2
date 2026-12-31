// Fallen Thrones - SURVIVAL, Welt TOTENWALD (srv.w = 3): Zahlen und Verhalten der zehn Monster samt Mini-Bossen (Baumwaechter, Kopfloser Ritter). Spielregel, rechnet nur der Host
// =====================================================================================
// Haengt sich in survival_monster.js ein (MON.innen, MON.W, MON.WEL[3], MON.MW[3], MON.MEIDE). Atlantis und Magma bleiben unveraendert. Figuren: monster3d_totenwald.js. Effekte in 3D: effekte3d_totenwald.js. Bosse: survival_twboss.js.
// Alle Zahlen sind Startwerte fuer Welle 1, angelehnt an Magma. Kein Balance-Test.
// Die Zeitpunkte in den Haltungen (Griff zu bei 16, Flasche los bei 20 ...) gehoeren zur Figur: wer hier etwas aendert, aendert auch BEW in monster3d_totenwald.js.
// Bodenzeichen und Geschosse heissen a_tw... und stehen mit t,x,y,vx,vy,age,r,col im Schnappschuss, Laufzeiten fest je Art (LA), darum sehen Gaeste dasselbe.
const TWALD=(()=>{
 if(typeof MON==='undefined'||!MON.innen)return null;
 const YS=1.25,{NEU,FERN,geht,boden,eben,sicht,nah,tempo,schaden,alleZiele,slotVon,matt,bahn,quelle,LA}=MON.innen,{abst,geh,blick}=MON,ev=o=>SURV.ev(o),R=Math.round,cos=Math.cos,sin=Math.sin;
 const GIFT='#a8ff4a',LILA='#b98aff',GEIST='#ff8ad0';
 // ---------------------------------------------------------- ZAHLEN. Felder wie in survival_monster.js und survival_magma.js
 const W={
  twzombie:{n:'ZOMBIE',hp:34,dm:8,sp:.8,r:6,art:'twgreifer',reich:9,ws:16,wr:8,cd:46,geld:2,tot:28,schwer:false,gruppe:[4,6],halt:22},
  twspinne:{n:'GIFTSPINNE',hp:90,dm:12,sp:1.05,r:8,art:'twweberin',reich:11,ws:12,wr:12,cd:56,geld:7,tot:28,schwer:false,netz:24,rad:22,npause:250,an:{ab:112,min:34,ws:20,cd:150,push:2,stun:8}},
  twirrlicht:{n:'IRRLICHT',hp:38,dm:12,sp:1.15,r:6,art:'twlicht',reich:10,ws:14,wr:12,cd:60,geld:3,tot:24,schwer:false,gruppe:[2,3],rad:36},
  twhexe:{n:'HEXE',hp:80,dm:14,sp:.8,r:8,art:'twhexe',reich:12,ws:20,wr:12,cd:92,geld:9,tot:30,schwer:false,abst:130,rad:24,fluch:320,frad:32},
  twwolf:{n:'WERWOLF',hp:150,dm:20,sp:1.15,r:10,art:'twwolf',reich:14,ws:10,wr:12,cd:58,geld:10,tot:30,schwer:false,heul:420,an:{ab:132,min:44,v:6.2,t:18,ws:26,cd:200,push:4,stun:10}},
  twheiler:{n:'MOORHEILER',hp:130,dm:11,sp:.76,r:9,art:'twheiler',reich:12,ws:20,wr:10,cd:112,geld:14,tot:30,schwer:false,abst:138,sv:2.7,heil:.12,kreis:92,pause:220},
  twschuetze:{n:'KNOCHENSCHUETZE',hp:70,dm:16,sp:.85,r:8,art:'twschuetze',reich:12,ws:28,wr:8,cd:84,geld:8,tot:28,schwer:false,abst:160,sv:6.6,drei:300},
  twgraeber:{n:'GRABGRAEBER',hp:160,dm:22,sp:.85,r:10,art:'twgraeber',reich:15,ws:16,wr:14,cd:66,geld:12,tot:30,schwer:false,rad:28,oben:190},
  twwaechter:{n:'BAUMWAECHTER',hp:460,dm:32,sp:.52,r:13,art:'twwaechter',reich:20,ws:24,wr:18,cd:92,geld:26,tot:34,schwer:true,push:5,block:.22,bau:1.5,rad:48,weit:165,halt:34},
  twkopflos:{n:'KOPFLOSER RITTER',hp:430,dm:32,sp:.66,r:13,art:'twkopflos',elite:1,reich:22,ws:22,wr:16,cd:88,geld:26,tot:34,schwer:true,push:5,bau:1.4,fach:62,fw:1.05,kweit:150,an:{ab:155,min:58,v:4.5,t:34,ws:34,push:9,stun:26,cd:340}}};
 for(const k in W)W[k].fig=k;
 Object.assign(MON.W,W);
 MON.WEL[3]=[{art:'twzombie',ab:1,anteil:.11},{art:'twspinne',ab:1,anteil:.3},{art:'twirrlicht',ab:2,anteil:.08},{art:'twwolf',ab:2,anteil:.14},{art:'twschuetze',ab:3,anteil:.11},{art:'twhexe',ab:3,anteil:.1},{art:'twgraeber',ab:4,anteil:.09},{art:'twwaechter',ab:4,anteil:.035},{art:'twheiler',ab:5,anteil:.05},{art:'twkopflos',ab:6,anteil:.035}];
 MON.MW[3]=['twwaechter','twkopflos'];   // BW[3] traegt survival_twboss.js ein
 Object.assign(MON.MEIDE||(MON.MEIDE={}),{a_twweb:1,a_twgift:1});   // Flaechen, um die Mitspieler herumgehen (survival_bots.js)
 const NETZT=20,FLASCHE=30,KOPF=48;
 Object.assign(LA,{a_twnetz:NETZT,a_twweb:210,a_twflasche:FLASCHE,a_twgift:170,a_twfluch:40,a_twblitz:24,a_twspore:80,a_twheil:46,a_twpfeil:44,a_twerde:28,a_twwurzel:62,a_twstampf:26,a_twfaecher:30,a_twkopf:KOPF,a_twruf:34});
 // ---------------------------------------------------------- HELFER
 const zeichen=(m,x,y,r,la,wa)=>{const q={t:'a_mwarn',x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,la,col:0,mz:1};if(wa){q.mid=m.id;q.wa=wa}Wv.proj.push(q);return q};   // ohne wa: laeuft einfach ab (etwas ist schon in der Luft)
 const lege=(m,t,x,y,r,o)=>{const q=Object.assign({t,x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,col:0,mid:m.id,hs:[]},o);Wv.proj.push(q);return q};
 const linie=(m,w,L,r,wa)=>{const l=bahn(m,cos(w),sin(w),L),q={t:'a_mlinie',x:m.x,y:m.y,vx:cos(w)*l,vy:sin(w)*l/YS,r,o:slotVon(m.ziel),age:0,z:m.z||0,mid:m.id,wa,col:0};Wv.proj.push(q);return q};
 const dreh=(m,q,w,L)=>{const l=bahn(m,cos(w),sin(w),L);q.vx=cos(w)*l;q.vy=sin(w)*l/YS};
 const kreis=(m,x,y,r,dm,o,bau=1,je)=>{const z=K3D.hAt(x,y);let n=0;for(const p of alleZiele())if(Math.hypot(p.x-x,(p.y-y)*YS)<r+(p.bau?8:5)&&Math.abs((p.z||0)-z)<18){const g=SURV.treffer(m,p,dm*(p.bau?bau:1),o);if(g&&je)je(p);n++}return n};
 const grund=(...a)=>{GEFAHR='waechter';try{return kreis(...a)}finally{GEFAHR=''}};   // Schlag aus dem Boden: Seraphine schwebt darueber (passive.js)
 const schwebt=p=>p.ci===7&&p.pvF>0;
 // Festhalten: nur Helden, danach zweieinhalb Sekunden Ruhe, damit ein Schwarm niemanden dauerhaft festsetzt
 const halten=(p,n)=>{if(!p.isHero||p.bau||p.trp||p.down)return;const f=Wv.frame;if(p.twF>f&&p.twF<f+400)return;p.fest=Math.max(p.fest||0,n);p.twF=f+n+150};
 const bremsen=(p,n)=>{if(p.isHero&&!schwebt(p))p.langs=Math.max(p.langs||0,n)};
 const frei=(m,cd)=>{m.ma='';m.act='walk';m.at=0;m.rush=0;if(cd!=null)m.cd=cd};
 const an=(m,t,ma)=>{m.ma=ma;m.act='idle';m.at=0;m.rush=1;if(t)blick(m,t.x,t.y)};
 const winkel=(m,x,y)=>Math.atan2((y-m.y)*YS,x-m.x);
 // Bewegung des Ziels merken und den Punkt in f Schritten schaetzen, nie in einer Mauer
 const merk=(m,t)=>{m.wx=m.pt===t?clamp(t.x-m.px,-2,2):0;m.wy=m.pt===t?clamp(t.y-m.py,-2,2):0;m.pt=t;m.px=t.x;m.py=t.y};
 const vor=(m,t,f)=>{const x=t.x+m.wx*f,y=t.y+m.wy*f;return K3D.solid(x,y)?[t.x,t.y]:[x,y]};
 // Abstand halten wie der Schuetze in survival_monster.js. Wahr, wenn er steht und freie Sicht hat
 const halte=(m,t,d,K)=>{const S=sicht(m,t);
  if(d<K.abst-34){const dx=m.x-t.x,dy=(m.y-t.y)*YS,L=Math.hypot(dx,dy)||1;geh(m,m.x+dx/L*40,m.y+dy/L*40/YS,tempo(m,.9));m.act='walk';m.rush=0;return m.blk>6&&S}   // in die Ecke gedraengt: dann eben von hier
  if(d>K.abst+24||!S){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0;return false}
  m.act='idle';m.rush=1;blick(m,t.x,t.y);const s=(sin((m.id*37+Wv.frame)*.02)>0?1:-1)*tempo(m,.35),w=m.aim,x=m.x-sin(w)*s,y=m.y+cos(w)*s/YS;if(geht(x,y,m.z||0)){m.x=x;m.y=y;boden(m)}return true};
 // H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al, darum merkt sich HERDE vorher die ganze Liste (Moorheiler, Heulen des Werwolfs)
 const seite=m=>Wv.du&&typeof SDUELL!=='undefined'&&SDUELL.halb?SDUELL.halb(m):0;   // GEGENEINANDER: nur der eigenen Haelfte helfen
 let HERDE=[];if(typeof H3!=='undefined'&&H3.world){const w0=H3.world;H3.world=function(){const V=typeof Wv!=='undefined'&&Wv&&Wv.srv?Wv:null;HERDE=[];
   if(V)for(const a of V.al)if(a.mon&&W[a.art]){HERDE=V.al;break}
   for(const a of HERDE)if(a.twS){if(--a.twT<=0){a.sp=a.twS;a.twS=0}else if(a.twT%45===0&&a.act!=='die')ev({k:'spark',x:R(a.x),y:R(a.y-16),c:'#ff5a6a'})}
   return w0.apply(this,arguments)}}
 // ---------------------------------------------------------- ZOMBIE: schlurft im Schwarm heran, streckt die Arme aus (a1), greift bei 16 zu und haelt kurz fest. Wer beim Ausstrecken zuruecktritt, ist frei
 function twgreifer(m,t,d,K){const Rw=m.r+K.reich+9;
  if(m.ma==='a1'){m.act='idle';if(m.at<10)blick(m,t.x,t.y);if(m.at===16&&d<Rw+8&&eben(m,t)&&cos(winkel(m,t.x,t.y)-m.aim)>.3){if(SURV.treffer(m,t,schaden(m),{push:0}))halten(t,K.halt);ev({k:'sfx',s:'swing'})}if(m.at>=24)frei(m,K.cd);return}
  if(d>Rw-3||!eben(m,t)){geh(m,t.x,t.y,tempo(m,.86+.3*sin(Wv.frame*.05+m.id*2)));m.act='walk';m.rush=0;return}   // ungleichmaessiger Schritt
  if(m.cd<=0)an(m,t,'a1');else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 // ---------------------------------------------------------- GIFTSPINNE: spuckt ein Netz an die Stelle, wo das Ziel hinlaeuft (a1, los bei 17), wer darin steht, ist langsam. Danach springt sie (anlauf, sturm), am liebsten auf Gebremste
 function twweberin(m,t,d,K){const A=K.an;merk(m,t);if(m.nz===undefined)m.nz=(m.id%4)*20;if(m.nz>0)m.nz--;
  if(m.ma==='a1'){m.act='idle';if(m.at<14)blick(m,t.x,t.y);if(m.at===17){const[x,y]=vor(m,t,NETZT*.7);MON.schuss(m,{t:'a_twnetz',x:m.x,y:m.y,z:(m.z||0)+12,vx:(x-m.x)/NETZT,vy:(y-m.y)/NETZT,r:7,col:0,dmg:schaden(m)*.5,o:slotVon(t),mid:m.id,age:0,hs:[]});zeichen(m,x,y,K.netz,NETZT)}if(m.at>=26)frei(m,Math.min(m.cd,24));return}
  if(m.ma==='anlauf'){
   if(m.at===6){const w=winkel(m,t.x,t.y),l=bahn(m,cos(w),sin(w),Math.min(Math.max(8,d-6),A.ab));m.zx=m.x+cos(w)*l;m.zy=m.y+sin(w)*l/YS;m.st=clamp(R(l/7),8,14);blick(m,t.x,t.y);zeichen(m,m.zx,m.zy,K.rad,14+m.st,'anlauf sturm')}
   if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.sx=(m.zx-m.x)/m.st;m.sy=(m.zy-m.y)/m.st;ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){m.act='walk';const x=m.x+m.sx,y=m.y+m.sy;if(geht(x,y,m.z||0)){m.x=x;m.y=y;boden(m)}
   if(--m.st<=0){kreis(m,m.x,m.y,K.rad,schaden(m)*1.2,{push:A.push,stun:A.stun});ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'dust',x:m.x,y:m.y,d:-1});ev({k:'sfx',s:'heavy'});frei(m,A.cd);m.act='idle';m.ruhe=22}return}
  if(m.ruhe>0){m.ruhe--;m.act='idle';return}
  if(m.act!=='attack'){const S=d<150&&eben(m,t)&&sicht(m,t);
   if(S&&m.nz<=0&&!(t.langs>0)){
    if(d<52&&(m.rk=(m.rk|0)+1)<40){const w=winkel(t,m.x,m.y);geh(m,m.x+cos(w)*40,m.y+sin(w)*40/YS,tempo(m,1.25));m.act='walk';if(!(m.blk>4)){m.rush=0;return}}   // zu nah zum Spinnen: erst zurueckkrabbeln
    m.rk=0;m.nz=K.npause;an(m,t,'a1');return}
   if(S&&d<A.ab&&d>A.min&&(m.cd<=0||t.langs>0&&m.cd<70)){an(m,t,'anlauf');m.zx=t.x;m.zy=t.y;ev({k:'sfx',s:'roar'});return}}
  if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0}
 // ---------------------------------------------------------- IRRLICHT: schwebt in Boegen heran, leuchtet auf (wut, 40 Schritte, Kreis am Boden), blitzt und ist danach matt (a3)
 function twlicht(m,t,d,K){
  if(m.ma==='wut'){m.act='idle';if(m.at>=40){kreis(m,m.x,m.y,K.rad,schaden(m),{push:2,stun:6},1,p=>bremsen(p,50));lege(m,'a_twblitz',m.x,m.y,K.rad);ev({k:'sfx',s:'zap'});m.ma='a3';m.at=0;m.mt=40}return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=(m.mt||40))frei(m,K.cd);return}
  if(d<K.rad-10&&eben(m,t)&&m.cd<=0){an(m,t,'wut');zeichen(m,m.x,m.y,K.rad,40,'wut');ev({k:'sfx',s:'magic'});return}
  if(m.cd>0&&d<60){const w=winkel(t,m.x,m.y)+(m.id%2?.7:-.7);geh(m,t.x+cos(w)*64,t.y+sin(w)*64/YS,tempo(m,.8));m.act='walk';m.rush=0;return}   // zwischen zwei Blitzen umkreist es das Ziel
  const w=winkel(m,t.x,t.y),b=d>40?sin(Wv.frame*.045+m.id*1.9)*Math.min(46,d*.4):0;let x=t.x-sin(w)*b,y=t.y+cos(w)*b/YS;if(K3D.solid(x,y)){x=t.x;y=t.y}geh(m,x,y,tempo(m));m.act='walk';m.rush=0}
 // ---------------------------------------------------------- HEXE: wirft Flaschen im Bogen (a1, los bei 20), wo sie zerbrechen, bleibt eine Giftpfuetze. Ab und zu ein Fluchkreis unter dem Ziel (a2, wirkt bei 38): Schaden und langsame Beine
 function twhexe(m,t,d,K){merk(m,t);if(m.rz===undefined)m.rz=K.fluch*(.4+(m.id%5)*.1)|0;if(m.rz>0)m.rz--;
  if(m.ma==='a1'){m.act='idle';if(m.at<18)blick(m,t.x,t.y);if(m.at===20){const[x,y]=vor(m,t,FLASCHE*.6);MON.schuss(m,{t:'a_twflasche',x:m.x,y:m.y,z:(m.z||0)+14,vx:(x-m.x)/FLASCHE,vy:(y-m.y)/FLASCHE,r:6,col:0,dmg:schaden(m),o:slotVon(t),mid:m.id,age:0,hs:[]});zeichen(m,x,y,K.rad,FLASCHE)}if(m.at>=32)frei(m,K.cd);return}
  if(m.ma==='a2'){m.act='idle';if(m.at===38&&m.li){const{x,y}=m.li;grund(m,x,y,K.frad,schaden(m)*1.2,{push:1},1.2,p=>bremsen(p,90));lege(m,'a_twfluch',x,y,K.frad);ev({k:'shake',v:2});ev({k:'sfx',s:'heavy'})}if(m.at>=46){m.li=null;frei(m,Math.max(m.cd,50))}return}
  const b=halte(m,t,d,K);
  if(m.rz<=0&&d<K.abst+70&&sicht(m,t)){m.rz=K.fluch;an(m,t,'a2');const[x,y]=vor(m,t,14);m.li={x,y};zeichen(m,x,y,K.frad,38,'a2');ev({k:'sfx',s:'magic'});return}
  if(b&&m.cd<=0)an(m,t,'a1')}
 // ---------------------------------------------------------- WERWOLF: duckt sich, die Linie zeigt den Sprung (anlauf, die letzten 12 Schritte steht sie fest), reisst alles auf dem Weg um (sturm) und setzt mit zwei Pranken nach (a1, 10 und 16). Heult (a2): Monster in der Naehe werden schneller
 function twwolf(m,t,d,K){const A=K.an;if(m.rz===undefined)m.rz=30+(m.id%4)*25;if(m.rz>0)m.rz--;
  if(m.ma==='anlauf'){if(m.at<A.ws-12&&m.li){const w=winkel(m,t.x,t.y);m.sx=cos(w);m.sy=sin(w);blick(m,t.x,t.y);dreh(m,m.li,w,A.v*A.t)}if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.st=A.t;m.hs=[];m.li=null;ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){m.act='walk';const v=A.v*(m.slow>0?.6:1),x=m.x+m.sx*v,y=m.y+m.sy*v/YS,ok=geht(x,y,m.z||0);if(ok){m.x=x;m.y=y;boden(m)}
   for(const p of alleZiele())if(!m.hs.includes(p)&&abst(m,p)<m.r+(p.bau?16:12)&&eben(m,p)){m.hs.push(p);SURV.treffer(m,p,schaden(m)*1.1,{push:A.push,stun:A.stun})}
   if(--m.st<=0||!ok){m.cd=A.cd;if(d<46&&eben(m,t)){an(m,t,'a1');m.zw=K.cd}else{frei(m);m.act='idle';m.ruhe=26}}return}
  if(m.ma==='a1'){m.act='idle';if(m.at<8)blick(m,t.x,t.y);if((m.at===10||m.at===16)&&d<m.r+K.reich+18&&eben(m,t)&&cos(winkel(m,t.x,t.y)-m.aim)>.2){SURV.treffer(m,t,schaden(m)*.6,{push:1.5});ev({k:'sfx',s:'swing'})}if(m.at>=22){frei(m);m.act='idle';m.zw=K.cd;m.ruhe=14}return}
  if(m.ma==='a2'){m.act='idle';if(m.at===14){lege(m,'a_twruf',m.x,m.y,110);ev({k:'sfx',s:'roar'})}if(m.at===30)for(const a of HERDE)if(a.mon&&!a.boss&&seite(a)===seite(m)&&a.act!=='die'&&a.hp>0&&abst(m,a)<110){if(!a.twS){a.twS=a.sp;a.sp*=1.35}a.twT=240;ev({k:'spark',x:R(a.x),y:R(a.y-16),c:'#ff5a6a'})}if(m.at>=44)frei(m,Math.max(m.cd,20));return}
  if(m.ruhe>0){m.ruhe--;m.act='idle';return}
  if(m.zw>0)m.zw--;
  if(m.rz<=0&&d>50&&d<240){let n=0;for(const a of HERDE)if(a.mon&&a!==m&&a.act!=='die'&&a.hp>0&&!a.twS&&seite(a)===seite(m)&&abst(m,a)<110)n++;if(n>1){m.rz=K.heul;an(m,t,'a2');return}m.rz=40}
  if(m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){an(m,t,'anlauf');const w=winkel(m,t.x,t.y);m.sx=cos(w);m.sy=sin(w);m.li=linie(m,w,A.v*A.t,A.ws,'anlauf');ev({k:'sfx',s:'heavy'});return}
  if(d<m.r+K.reich+7&&eben(m,t)){if(!(m.zw>0))an(m,t,'a1');else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}return}
  geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0}
 // ---------------------------------------------------------- MOORHEILER: bleibt hinten, stoesst den Stab auf (a2, 38) und heilt Verwundete im Kreis, unterbrechbar. Sonst wirft er langsame Sporen (a1, 20)
 // Jedes Monster laesst sich nur begrenzt heilen (geh, gemeinsam mit dem Glutpriester aus Magma)
 const rest=a=>a.maxhp*(a.boss?.1:a.mini?.12:a.el?.2:.36)-(a.geh||0),wund=(m,a,K)=>a.mon&&a!==m&&a.act!=='die'&&a.hp>0&&a.hp<a.maxhp&&abst(m,a)<K.kreis&&seite(a)===seite(m);
 function twheiler(m,t,d,K){merk(m,t);if(m.rz===undefined)m.rz=60;if(m.rz>0)m.rz--;
  if(m.ma==='a2'){m.act='idle';if(m.at===38){for(const a of HERDE)if(wund(m,a,K)){const h=Math.min(a.maxhp*(a.boss?.025:a.mini?.03:a.el?.06:K.heil),rest(a));if(h<1)continue;a.geh=(a.geh||0)+h;a.hp=Math.min(a.maxhp,a.hp+h);ev({k:'num',x:R(a.x),y:R(a.y-34),v:'+'+R(h),c:GEIST});ev({k:'spark',x:R(a.x),y:R(a.y-12),c:GEIST})}ev({k:'sfx',s:'magic'})}if(m.at>=44){frei(m,Math.max(m.cd,30));m.rz=K.pause}return}
  if(m.ma==='a1'){m.act='idle';if(m.at<18)blick(m,t.x,t.y);if(m.at===20){const[x,y]=vor(m,t,Math.min(20,d/K.sv*.6)),w=winkel(m,x,y);MON.schuss(m,{t:'a_twspore',x:m.x+cos(w)*10,y:m.y+sin(w)*10/YS,z:(m.z||0)+12,vx:cos(w)*K.sv,vy:sin(w)*K.sv/YS,dmg:schaden(m),r:8,col:0,o:slotVon(t),mon:m.id,age:0,hs:[]})}if(m.at>=30)frei(m,K.cd);return}
  if(m.rz<=0){let n=0;for(const a of HERDE)if(wund(m,a,K)&&a.hp<a.maxhp*.82&&rest(a)>=1){n=1;break}if(n){an(m,t,'a2');lege(m,'a_twheil',m.x,m.y,K.kreis);ev({k:'sfx',s:'magic'});return}m.rz=20}
  if(halte(m,t,d,K)&&m.cd<=0)an(m,t,'a1')}
 // ---------------------------------------------------------- KNOCHENSCHUETZE: spannt den Bogen, eine Linie zeigt die Schussbahn. Ab 18 steht sie fest, der Pfeil fliegt bei 28 (a1). Ab und zu drei Pfeile im Faecher (a2, fest ab 24, los bei 36)
 const PW=300;
 function twschuetze(m,t,d,K){merk(m,t);if(m.rz===undefined)m.rz=K.drei*(.5+(m.id%4)*.15)|0;if(m.rz>0)m.rz--;
  if(m.ma==='a1'||m.ma==='a2'){m.act='idle';const drei=m.ma==='a2',fest=drei?24:18,los=drei?36:28;
   if(m.at<fest&&m.lis){const[x,y]=vor(m,t,8),w=winkel(m,x,y);m.zw=w;m.aim=w;m.f=cos(w)>=0?1:-1;m.lis.forEach((q,i)=>dreh(m,q,w+(drei?(i-1)*.28:0),PW*.8))}
   if(m.at===los&&m.lis){for(const q of m.lis){const w=Math.atan2(q.vy*YS,q.vx);MON.schuss(m,{t:'a_twpfeil',x:m.x+cos(w)*12,y:m.y+sin(w)*12/YS,z:(m.z||0)+12,vx:cos(w)*K.sv,vy:sin(w)*K.sv/YS,dmg:schaden(m)*(drei?.7:1),r:5,col:0,o:slotVon(t),mon:m.id,age:0,hs:[]})}m.lis=null}
   if(m.at>=(drei?48:36))frei(m,K.cd);return}
  const b=halte(m,t,d,K);if(!b||m.cd>0||!sicht(m,t))return;
  const drei=m.rz<=0,w=winkel(m,t.x,t.y);if(drei)m.rz=K.drei;an(m,t,drei?'a2':'a1');m.zw=w;m.lis=(drei?[-1,0,1]:[0]).map(i=>linie(m,w+i*.28,PW*.8,drei?36:28,m.ma));ev({k:'spark',x:m.x,y:m.y-14,c:LILA})}
 // ---------------------------------------------------------- GRABGRAEBER: schaufelt sich ein (a1), wuehlt sich unverwundbar zum Ziel (sturm, nur der Erdhuegel ist zu sehen), Kreis am Boden, kommt heraus und schlaegt mit der Schaufel zu (a2, Treffer bei 18). Danach ausser Atem (a3) und eine Weile zu Fuss
 // m.wo: Schritte bis zum Auftauchen, 0 = noch unterwegs. m.ob: Schritte, die er noch oben bleibt
 function twgraeber(m,t,d,K){if(m.ob===undefined)m.ob=30+(m.id%4)*25;
  if(m.ma==='a1'){m.act='idle';if(m.at%8===4)ev({k:'dust',x:m.x,y:m.y,d:m.at%16<8?1:-1});if(m.at>=30){m.ma='sturm';m.act='walk';m.at=0;m.wo=0;m.wpf=0;m.blk=0}return}
  if(m.ma==='sturm'){m.act='walk';
   if(m.wo>0){if(--m.wo<=0){an(m,t,'a2');ev({k:'sfx',s:'dash'})}return}
   if(d<12&&eben(m,t)||m.at>=68||m.blk>12){m.wo=14;zeichen(m,m.x,m.y,K.rad,32,'sturm a2');ev({k:'sfx',s:'roar'});return}
   geh(m,t.x,t.y,tempo(m,2.3));if(Wv.frame%6===0)ev({k:'dust',x:m.x,y:m.y,d:m.f>0?-1:1});return}
  if(m.ma==='a2'){m.act='idle';if(m.at===18){grund(m,m.x,m.y,K.rad,schaden(m)*1.3,{push:5,stun:16},1.3);lege(m,'a_twerde',m.x,m.y,K.rad);ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'})}if(m.at>=26){m.ma='a3';m.at=0;m.mt=40}return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=(m.mt||40)){frei(m,20);m.ob=K.oben}return}
  m.ob--;if(m.ob<=0&&m.act!=='attack'&&(d>36||m.ob<-200)&&d<330){an(m,t,'a1');ev({k:'dust',x:m.x,y:m.y,d:1});return}
  nah(m,t,d,K)}
 W.twgraeber.taucht='sturm';   // unten zielt niemand auf ihn: survival_tauchen.js (gemeinsam mit dem Hai)
 W.twgraeber.zu=m=>m.ma==='sturm'||m.ma==='a1'&&m.at>18;
 // ---------------------------------------------------------- BAUMWAECHTER: rammt die Faust in den Boden (a1, 31), Wurzeln laufen auf der angezeigten Bahn und halten fest, danach zieht er die Faust muehsam heraus (a3). Nah: stampft auf (a2, 28)
 function twwaechter(m,t,d,K){if(m.rz===undefined)m.rz=70;if(m.rz>0)m.rz--;
  if(m.ma==='a1'){m.act='idle';if(m.at<16&&m.li){const w=winkel(m,t.x,t.y);blick(m,t.x,t.y);dreh(m,m.li,w,K.weit)}
   if(m.at===31&&m.li){lege(m,'a_twwurzel',m.x,m.y,12,{vx:m.li.vx,vy:m.li.vy,dmg:schaden(m),halt:K.halt});ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'})}if(m.at>=44){m.li=null;m.ma='a3';m.at=0;m.mt=50}return}
  if(m.ma==='a2'){m.act='idle';if(m.at===28){grund(m,m.x,m.y,K.rad,schaden(m)*1.05,{push:7,stun:16},K.bau);lege(m,'a_twstampf',m.x,m.y,K.rad);ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'})}if(m.at>=38)frei(m,K.cd);return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=(m.mt||50))frei(m,40);return}
  if(m.act!=='attack'){
   if(m.rz<=0&&d>46&&d<K.weit-10&&eben(m,t)&&sicht(m,t)){m.rz=230;an(m,t,'a1');m.li=linie(m,winkel(m,t.x,t.y),K.weit,31,'a1');ev({k:'sfx',s:'roar'});return}
   if(m.cd<=0&&d<K.rad-6&&eben(m,t)&&!((m.zug=(m.zug|0)+1)%2)){an(m,t,'a2');zeichen(m,m.x,m.y,K.rad,28,'a2');ev({k:'sfx',s:'roar'});return}}
  nah(m,t,d,K)}
 // ---------------------------------------------------------- KOPFLOSER RITTER: Sturm auf der angezeigten Linie (NEU.wache, danach a3), Schwertfaecher vor ihm (a1, 22), wirft seinen Kopf (a2, los bei 24), der fliegt die Linie entlang und kommt zurueck
 function twkopflos(m,t,d,K){if(m.rz===undefined)m.rz=110;if(m.rz>0)m.rz--;
  if(m.ma==='a1'){m.act='idle';if(m.at===22&&m.li){const c=Math.atan2(m.li.vy,m.li.vx);for(const p of alleZiele()){const l=abst(m,p);if(l<K.fach+(p.bau?10:5)&&eben(m,p)&&(l<m.r+4||cos(winkel(m,p.x,p.y)-c)>cos(K.fw)))SURV.treffer(m,p,schaden(m)*1.1*(p.bau?K.bau:1),{push:K.push,stun:8})}ev({k:'shake',v:3});ev({k:'sfx',s:'swing'})}if(m.at>=30){m.li=null;frei(m,K.cd)}return}
  if(m.ma==='a2'){m.act='idle';if(m.at<14&&m.li){const w=winkel(m,t.x,t.y);blick(m,t.x,t.y);dreh(m,m.li,w,K.kweit)}
   if(m.at===24&&m.li){m.kf=lege(m,'a_twkopf',m.x,m.y,9,{vx:m.li.vx,vy:m.li.vy,x0:m.x,y0:m.y,ux:m.li.vx,uy:m.li.vy,z:(m.z||0)+14,dmg:schaden(m)*.75});m.li=null;ev({k:'sfx',s:'magic'})}
   if(m.at>=30&&m.kf&&!m.kf.dead)m.at=29;   // steht ohne Kopf da, bis er zurueck ist
   if(m.at>=40){m.kf=null;frei(m,Math.max(m.cd,40))}return}
  if(!m.ma&&m.act!=='attack'&&eben(m,t)){
   if(m.rz<=0&&d>50&&d<K.kweit&&sicht(m,t)){m.rz=290;an(m,t,'a2');m.kf=null;m.li=linie(m,winkel(m,t.x,t.y),K.kweit,24,'a2');ev({k:'sfx',s:'roar'});return}
   if(!(m.zw>1)&&d<K.fach-16&&(m.zug=(m.zug|0)+1)%2){an(m,t,'a1');m.zw=K.cd;const w=m.aim;m.li=lege(m,'a_twfaecher',m.x,m.y,K.fach,{vx:cos(w)*100,vy:sin(w)*100});ev({k:'sfx',s:'heavy'});return}}
  NEU.wache(m,t,d,K)}
 Object.assign(NEU,{twgreifer,twweberin,twlicht,twhexe,twwolf,twheiler,twschuetze,twgraeber,twwaechter,twkopflos});
 FERN.twhexe=FERN.twheiler=FERN.twschuetze=1;   // zielen auch auf Bauten und Truppen, wenn die naeher sind

 // ============================================================ GESCHOSSE UND BODENZEICHEN. UPD rechnet nur der Host. BILD: b am Boden, h = flache Tafel, wenn 3D nicht zeichnet
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,ende=t=>(q,o,k)=>{if(k>=LA[t])q.dead=true},lebt=q=>{const m=Wv.al.find(a=>a.id===q.mid);return m&&m.hp>0&&m.act!=='die'&&!(m.stun>0)&&!(m.frz>0)?m:null};
  for(const t of['a_twfluch','a_twblitz','a_twerde','a_twstampf','a_twruf'])UPD[t]=ende(t);
  UPD.a_twheil=(q,o,k)=>{const m=lebt(q);if(k>=LA.a_twheil||!m||m.ma!=='a2')q.dead=true};
  UPD.a_twfaecher=(q,o,k)=>{const m=lebt(q);if(k>=LA.a_twfaecher||!m||m.ma!=='a1')q.dead=true};
  // Im Bogen: Netz und Flasche fliegen ueber alles hinweg und wirken erst am Boden
  const bogen=(t,fn)=>{UPD[t]=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k<LA[t])return;q.dead=true;fn(q,quelle(q))}};
  const flaeche=(q,t,r,dmg)=>Wv.proj.push({t,x:q.x,y:q.y,vx:0,vy:0,r,o:q.o,age:0,col:0,dmg,mid:q.mid,hs:[]});
  bogen('a_twnetz',(q,m)=>{kreis(m,q.x,q.y,W.twspinne.netz,q.dmg,{},1,p=>bremsen(p,40));flaeche(q,'a_twweb',W.twspinne.netz,0);ev({k:'sfx',s:'swing'})});
  bogen('a_twflasche',(q,m)=>{kreis(m,q.x,q.y,W.twhexe.rad,q.dmg,{push:1},1.2);flaeche(q,'a_twgift',W.twhexe.rad,q.dmg*.22);ev({k:'sfx',s:'heavy'})});
  UPD.a_twweb=(q,o,k)=>{if(k>=LA.a_twweb){q.dead=true;return}if(k%6===0)for(const p of SURV.helden())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18)bremsen(p,12)};
  UPD.a_twgift=(q,o,k)=>{if(k>=LA.a_twgift){q.dead=true;return}if(k>0&&k%24===0)grund(quelle(q),q.x,q.y,q.r,q.dmg,{})};
  // Gerade Geschosse
  const gerade=(t,c,fn)=>{UPD[t]=(q,o,k)=>{if(k>LA[t]){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const g=K3D.hAt(q.x,q.y);if(K3D.solid(q.x,q.y)||g>(q.z||0)+6){q.dead=true;ev({k:'spark',x:q.x,y:q.y-10,c});return}
   for(const p of alleZiele())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+(p.bau?14:8)&&Math.abs((p.z||0)-(q.z||0)+10)<22){fn(q,p);ev({k:'spark',x:q.x,y:q.y-12,c});q.dead=true;return}}};
  gerade('a_twspore',GEIST,(q,p)=>{SURV.treffer(quelle(q),p,q.dmg,{push:1})});
  gerade('a_twpfeil',LILA,(q,p)=>{SURV.treffer(quelle(q),p,q.dmg,{push:2.5})});
  // Kopf: hin und zurueck in KOPF Schritten, trifft auf jedem Weg einmal. Stirbt der Ritter, faellt er weg
  UPD.a_twkopf=(q,o,k)=>{const m=Wv.al.find(a=>a.id===q.mid);if(k>=KOPF||!m||m.act==='die'||m.ma!=='a2'){q.dead=true;return}const h=KOPF/2,hin=k<=h,u=hin?sin(k/h*1.5708):cos((k-h)/h*1.5708);q.x=q.x0+q.ux*u;q.y=q.y0+q.uy*u;q.vx=q.ux*(hin?1:-1)/h;q.vy=q.uy*(hin?1:-1)/h;if(k===h+1)q.hs=[];
   for(const p of alleZiele())if(!q.hs.includes(p)&&Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+(p.bau?14:9)&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18){q.hs.push(p);SURV.treffer(m,p,q.dmg,{push:3,stun:8});ev({k:'spark',x:q.x,y:q.y-14,c:LILA})}};
  // Wurzeln laufen in 14 Schritten die Bahn entlang, jeder wird einmal getroffen und festgehalten
  UPD.a_twwurzel=(q,o,k)=>{if(k>=LA.a_twwurzel){q.dead=true;return}if(k>14)return;const l=Math.hypot(q.vx,q.vy*YS)||1,u=k/14,m=quelle(q);GEFAHR='waechter';
   try{for(const p of alleZiele()){if(q.hs.includes(p))continue;const X=p.x-q.x,Y=(p.y-q.y)*YS,s=(X*q.vx+Y*q.vy*YS)/l,n=Math.abs(X*q.vy*YS-Y*q.vx)/l;if(s<-6||s>l*u+8||n>q.r+(p.bau?10:6)||!eben({z:K3D.hAt(p.x,p.y)},p))continue;q.hs.push(p);if(SURV.treffer(m,p,q.dmg,{push:0}))halten(p,q.halt)}}finally{GEFAHR=''}};
  // ---- Bilder. Kleine, unregelmaessige Flecken statt grosser glatter Flaechen
  const ROTR='#ff3a30',aus=(k,t,a=8,b=24)=>Math.min(1,k/a,(LA[t]-k)/b),fleck=(q,r,f,l,a,s=0)=>{ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.beginPath();for(let i=0;i<=22;i++){const w=i/22*Math.PI*2,e=r*(1+.1*sin(w*3+q.x)+.07*sin(w*5+q.y+s));i?ctx.lineTo(q.x+cos(w)*e,q.y+sin(w)*e/YS):ctx.moveTo(q.x+cos(w)*e,q.y+sin(w)*e/YS)}ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(l){ctx.strokeStyle=l;ctx.lineWidth=2;ctx.stroke()}ctx.restore()};
  const kugel=(c,h,r)=>q=>{const x=q.x,y=q.y-16;circ(ctx,x,y,r+1.4,OUT);circ(ctx,x,y,r,c);circ(ctx,x,y,r*.5,h)},wurf=(t,c,h,H)=>(q,k)=>{const u=Math.min(1,k/LA[t]),y=q.y-14*(1-u)-H*4*u*(1-u)-4;circ(ctx,q.x,y,6,OUT);circ(ctx,q.x,y,4.8,c);circ(ctx,q.x,y,2.4,h)};
  const ring=(t,c,f)=>(q,k)=>{const u=Math.min(1,k/LA[t]),e=1-(1-u)*(1-u);oval(q.x,q.y,q.r*(.3+.75*e),null,c,.85*(1-u),4*(1-u)+1);if(f)oval(q.x,q.y,q.r*(.2+.7*e),f,null,.3*(1-u))};
  BILD.a_twnetz={B:0,H:[14,14,70,8],h:wurf('a_twnetz','#e8e4f4','#ffffff',26)};
  BILD.a_twflasche={B:0,H:[14,14,90,8],h:wurf('a_twflasche','#8adf3a','#efffc0',44)};
  BILD.a_twspore={B:0,H:[18,18,34,8],h:kugel('#ff7ac0','#ffe4f2',5.5)};
  BILD.a_twkopf={B:0,H:[18,18,34,8],h:kugel('#6a6f8a','#d8a0ff',7)};
  BILD.a_twpfeil={B:0,H:[20,20,34,8],h:q=>{const l=Math.hypot(q.vx,q.vy)||1,x=q.vx/l*9,y=q.vy/l*9;ctx.save();ctx.lineCap='round';for(const[c,b]of[[OUT,4.6],['#efe6cf',2.4]]){ctx.strokeStyle=c;ctx.lineWidth=b;ctx.beginPath();ctx.moveTo(q.x-x,q.y-16-y);ctx.lineTo(q.x+x,q.y-16+y);ctx.stroke()}ctx.restore();circ(ctx,q.x+x,q.y-16+y,2.6,LILA)}};
  // Netz: Speichen und durchhaengende Ringe
  BILD.a_twweb={B:q=>q.r+5,H:null,b:(q,k)=>{const a=aus(k,'a_twweb',5,40),n=9,P=(i,f)=>{const w=i/n*Math.PI*2+q.x*.07,e=q.r*f*(1+.12*sin(i*2.4+q.y));return[q.x+cos(w)*e,q.y+sin(w)*e/YS]};ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    for(const[c,b,al]of[['#2a2038',3.4,.45],['#f0ecff',1.5,.9]]){ctx.strokeStyle=c;ctx.lineWidth=b;ctx.globalAlpha=al*a;ctx.beginPath();for(let i=0;i<n;i++){const p=P(i,1.04);ctx.moveTo(q.x,q.y);ctx.lineTo(p[0],p[1])}for(const f of[.32,.62,.92])for(let i=0;i<n;i++){const p=P(i,f),r=P(i+1,f),m=P(i+.5,f*.8);ctx.moveTo(p[0],p[1]);ctx.quadraticCurveTo(m[0],m[1],r[0],r[1])}ctx.stroke()}ctx.restore();fleck(q,q.r*1.1,null,ROTR,.6*a)}};
  BILD.a_twgift={B:q=>q.r+5,H:null,b:(q,k)=>{const a=aus(k,'a_twgift',6,34);fleck(q,q.r,'#1f3a16','#3f6a22',.72*a);fleck(q,q.r*.84,'#6fc22a',null,.6*a,k*.03);fleck(q,q.r*.5,'#b6f04a',null,.42*a,k*.05);fleck(q,q.r,null,ROTR,.95*a);for(let i=0;i<4;i++){const u=(k*.02+i*.27)%1,w=i*1.9+q.x,l=q.r*(.25+.14*i);oval(q.x+cos(w)*l,q.y+sin(w)*l/YS,2+3*u,null,'#efffb0',.9*a*(1-u),1.4)}}};
  BILD.a_twfluch={B:q=>q.r+5,H:null,b:(q,k)=>{const a=aus(k,'a_twfluch',3,20);fleck(q,q.r*.8,null,LILA,a);fleck(q,q.r,null,ROTR,.95*a);ctx.save();ctx.globalAlpha=.85*a;ctx.strokeStyle='#d8b8ff';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=5;i++){const w=i*2.513+k*.02;const x=q.x+cos(w)*q.r*.8,y=q.y+sin(w)*q.r*.8/YS;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore()}};
  BILD.a_twblitz={B:q=>q.r*1.1+6,H:null,b:ring('a_twblitz','#ffd8ee','#ff8ad0')};
  BILD.a_twerde={B:q=>q.r*1.1+6,H:null,b:(q,k)=>{const a=aus(k,'a_twerde',2,18);fleck(q,q.r*.8,'#3a2a22','#6a4c36',.7*a)}};
  BILD.a_twstampf={B:q=>q.r*1.1+6,H:null,b:ring('a_twstampf','#d8b078')};
  BILD.a_twruf={B:q=>q.r*1.1+6,H:null,b:(q,k)=>{for(const o of[0,.22,.44]){const u=k/LA.a_twruf-o;if(u>0&&u<.7)oval(q.x,q.y,q.r*(.15+1.2*u),null,'#ff6a7a',.7*(1-u/.7),3)}}};
  BILD.a_twheil={B:q=>q.r+4,H:null,b:(q,k)=>{const a=Math.min(1,k/8,(LA.a_twheil-k)/6),u=k/LA.a_twheil;oval(q.x,q.y,q.r,null,GEIST,.8*a,2.5);oval(q.x,q.y,q.r*(1-u),null,'#ffd0e8',.6*a,2)}};
  BILD.a_twfaecher={B:q=>q.r+8,H:null,b:(q,k)=>{const c=Math.atan2(q.vy,q.vx),w=W.twkopflos.fw,u=Math.min(1,k/22),f=r=>{ctx.beginPath();ctx.moveTo(q.x,q.y);for(let i=0;i<=12;i++){const b=c-w+2*w*i/12;ctx.lineTo(q.x+cos(b)*r,q.y+sin(b)*r/YS)}ctx.closePath()};ctx.save();
    if(k<22){ctx.globalAlpha=.24;ctx.fillStyle='#ff3040';f(q.r);ctx.fill();ctx.globalAlpha=.42;ctx.fillStyle='#ff6040';f(q.r*u);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle='#e01020';ctx.lineWidth=3;f(q.r);ctx.stroke()}else{ctx.globalAlpha=.5*(1-(k-22)/8);ctx.fillStyle='#d8b0ff';f(q.r);ctx.fill()}ctx.restore()}};
  // Wurzeln: gezackte aufgebrochene Erde
  BILD.a_twwurzel={B:q=>Math.hypot(q.vx,q.vy)+22,H:null,b:(q,k)=>{const u=Math.min(1,k/14),a=Math.min(1,(LA.a_twwurzel-k)/20),n=10,l=Math.hypot(q.vx,q.vy)||1,nx=-q.vy/l,ny=q.vx/l;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    for(const[c,b,g]of[['#1e1712',q.r*1.8,.7],['#6b4a30',q.r*.9,.9],['#9fd84a',q.r*.28,.8]]){ctx.strokeStyle=c;ctx.lineWidth=b;ctx.globalAlpha=g*a;ctx.beginPath();for(let i=0;i<=n;i++){const v=i/n*u,z=i&&i<n?((i*7)%5-2)*2.4:0,x=q.x+q.vx*v+nx*z,y=q.y+q.vy*v+ny*z*.8;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}ctx.restore()}}}
 // ---------------------------------------------------------- KLANG je Art (STON, survival_ton.js, wird spaeter geladen)
 if(typeof startArena==='function'){const s0=startArena;startArena=function(...a){if(typeof STON!=='undefined'&&STON.ART&&!STON.ART.twzombie)Object.assign(STON.ART,{twzombie:{auf:'s_grollen',hol:null,tot:'s_knochen'},twspinne:{auf:'s_blasen',hol:null,tot:'s_tgift'},twirrlicht:{auf:'s_ruf',hol:null,tot:'s_tblitz'},twhexe:{auf:'s_ruf',hol:null,tot:'s_tgift'},twwolf:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},twheiler:{auf:'s_blasen',hol:null,tot:'s_tgift'},twschuetze:{auf:'s_knochen',hol:null,tot:'s_knochen'},twgraeber:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},twwaechter:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},twkopflos:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'}});return s0(...a)}}
 return{W,LA,KOPF,GIFT,LILA,GEIST}})();
