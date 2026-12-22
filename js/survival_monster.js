// Fallen Thrones - SURVIVAL: Monster-Zahlen und Verhalten (Laeufer, Schuetze, Stuermer; kein Flieger). Spielregel, rechnet nur der Host
// =====================================================================================
// Schnittstelle: .claude/auftraege/survival_schnittstellen.md, Abschnitte 1 bis 3. GERUEST (survival.js) legt Monster ueber SURV.spawn in Wv.al an und ruft je Schritt MON.step(m,V).
// Hier wird nur ueber SURV.* gearbeitet (treffer, weg, frei, naechster, ev, schuss). Bild: monster3d_a.js (Figuren), Geschosse und Bodenzeichen unten (AA.UPD, AA.BILD).
// Alle Zahlen sind gerechnete Startwerte fuer Welle 1 (aus MT in wellen.js, auf die 3-gegen-3-Helden umgerechnet: Leben x3, Schaden x2,2). Kein Balance-Test.
// Felder, die Gaeste sehen muessen, stehen im Monster-Objekt: act, at, f, ma (Sonderhaltung: anlauf, sturm, wut, a1, a2, a3), aim, rush, el, boss, wut.
// Runde 4 (gewaehlt am 22.12.2026: W1, W2, Q2, P2, M2): Muschelritter und Haikrieger (Elite: blocken von vorn, stuermen mit Warnlinie), Koenigsqualle (Giftblasen, ruft Graetenfische), Graetenfisch (Schwarm), Einsiedler (zu, rollt, explodiert). Figuren: monster3d_b.js
const MON=(()=>{
 const YS=1.25,ELD=1.35;   // Elite trifft haerter (Leben setzt GERUEST beim Anlegen)
 // ---------------------------------------------------------- ZAHLEN (Welle 1). ws = Vorwarnung in Schritten bis zum Treffer, cd = Pause danach, reich = Nahkampf-Reichweite ueber den Radius hinaus
 //  art: laeufer | schuetze | stuermer | wache | hexe | roller. block = Anteil des Schadens, der von vorn noch durchkommt. bau = Faktor gegen Bauten. geld = Lohn statt 6/15. abst = Wunschabstand des Schuetzen, sv = Geschosstempo. an = Anlauf (Stuermer): ab Abstand, Tempo, Schritte, Rueckstoss, Betaeubung. tot = Schritte bis zum Entfernen nach dem Tod
 const W={
  fisch:{n:'FISCHKRIEGER',fig:'fisch',hp:90,dm:13,sp:.9,r:8,art:'laeufer',reich:14,ws:16,wr:13,cd:62,gold:2,tot:30,schwer:false},
  krabbe:{n:'RIESENKRABBE',fig:'krabbe',hp:165,dm:20,sp:.62,r:11,art:'stuermer',reich:12,ws:18,wr:13,cd:80,gold:3,tot:30,schwer:false,an:{ab:120,min:34,v:3.4,t:42,ws:34,push:7,stun:24,cd:200}},
  aal:{n:'BLITZAAL',fig:'aal',hp:66,dm:15,sp:.95,r:8,art:'schuetze',reich:12,ws:22,wr:18,cd:100,gold:3,tot:30,schwer:false,abst:118,sv:3.6,la:70},
  ritter:{n:'TIEFSEERITTER',fig:'ritter',hp:285,dm:26,sp:.66,r:11,art:'laeufer',reich:18,ws:22,wr:14,cd:84,gold:6,tot:30,schwer:true,push:4},
  mritter:{n:'MUSCHELRITTER',fig:'mritter',hp:460,dm:30,sp:.54,r:13,art:'wache',reich:20,ws:24,wr:16,cd:92,geld:26,tot:30,schwer:true,push:5,block:.2,bau:1.5,an:{ab:130,min:46,v:3.9,t:40,ws:46,push:9,stun:30,cd:420}},   // die Mauer: blockt fast alles von vorn, stuermt selten und kurz
  hai:{n:'HAIKRIEGER',fig:'hai',hp:400,dm:34,sp:.66,r:13,art:'wache',reich:20,ws:22,wr:16,cd:86,geld:26,tot:30,schwer:true,push:5,block:.55,bau:1.5,an:{ab:195,min:46,v:4.7,t:52,ws:42,push:10,stun:36,cd:240}},   // der Rammbock: blockt schwach, stuermt oft und weit
  qualle:{n:'KOENIGSQUALLE',fig:'qualle',hp:150,dm:16,sp:.8,r:10,art:'hexe',reich:12,ws:30,wr:18,cd:130,geld:14,tot:30,schwer:false,abst:126,sv:3.2,ruf:540},
  graete:{n:'GRAETENFISCH',fig:'graete',hp:30,dm:7,sp:1.55,r:6,art:'laeufer',reich:9,ws:8,wr:11,cd:30,geld:2,tot:22,schwer:false,gruppe:[4,6]},
  krebs:{n:'EINSIEDLER',fig:'krebs',hp:60,dm:34,sp:.85,r:8,art:'roller',reich:10,ws:14,wr:15,cd:60,geld:5,tot:16,schwer:false,roll:1.9,rad:34,bau:1.8},
  kraken:{n:'KRAKEN',fig:'kraken',hp:3300,dm:40,sp:.36,r:30,art:'boss',reich:30,ws:34,wr:20,cd:70,gold:80,tot:100,schwer:true,boss:true}};
 // ---------------------------------------------------------- WELLEN je Welt (0 = Atlantis): ab welcher Welle, Anteil an der Welle. Boss alle 5 Wellen
 const WEL=[[{art:'fisch',ab:1,anteil:.42},{art:'graete',ab:2,anteil:.1},{art:'krabbe',ab:2,anteil:.17},{art:'aal',ab:3,anteil:.14},{art:'krebs',ab:4,anteil:.12},{art:'mritter',ab:4,anteil:.035},{art:'hai',ab:5,anteil:.035},{art:'qualle',ab:5,anteil:.1},{art:'ritter',ab:6,anteil:.08}]];
 const wellen=welt=>WEL[welt]||WEL[0];
 // Weitere Welten tragen sich selbst ein (survival_magma.js): WEL[welt], BW[welt] Boss, MW[welt] zwei Mini-Bosse
 const BW=['kraken'],MW=[['mritter','hai']],boss=welt=>BW[welt]||BW[0];
 // Mini-Boss in den Wellen 3, 8, 13 ...: abwechselnd Muschelritter und Haikrieger (Auftritt: BOSSE.mini)
 const mini=(welt,n)=>(MW[welt]||MW[0])[Math.floor(n/5)%2];
 // ---------------------------------------------------------- TEMPO: Lauftempo aller Monster (der Held bleibt gleich). Die Pause zwischen den Wellen steht in survival_wellen.js
 const TEMPO=1.15;
 // ---------------------------------------------------------- HELFER
 const an=()=>typeof SURV!=='undefined'&&!!SURV;
 const abst=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS);
 // Hoehe: Monster gehen nur auf Boden, der hoechstens 8 hoeher oder tiefer liegt (Rampen ja, Kanten nein), m.z folgt dem Boden
// Hauptchat 21.12.: geht() liess nur 8 Einheiten Hoehenunterschied zu, also auch kein Hinunterspringen; die Wegfindung (H3.way) plant aber wie bei Helden mit Absprung. Jetzt: hoch hoechstens 8, runter immer.
 const geht=(x,y,z)=>K3D.hAt(x,y)-z<=8&&SURV.frei(x,y,z),boden=m=>{m.z=K3D.hAt(m.x,m.y)},eben=(m,t)=>Math.abs((t.z||0)-(m.z||0))<17;
 const sicht=(m,p)=>typeof H3==='undefined'||!H3.los||H3.los(m.x,m.y,(m.z||0)+8,p.x,p.y);   // freie Schussbahn (Hoehen und Mauern aus arena_hoehen.js)
 const blick=(m,x,y)=>{m.aim=Math.atan2((y-m.y)*YS,x-m.x);m.f=Math.cos(m.aim)>=0?1:-1};
 // Laufen zum Punkt: Wegpunkte von SURV.weg (Hoehen und Rampen), jeder Schritt mit SURV.frei geprueft, an Kanten entlang rutschen
 function geh(m,tx,ty,sp){if(!m.wp||--m.wpf<=0||Math.hypot(m.wp[0]-m.x,(m.wp[1]-m.y)*YS)<6){const w=SURV.weg(m,tx,ty),q=w&&Array.isArray(w[0])?w[0]:w;m.wp=q&&q.length>1&&q[0]===q[0]?[q[0],q[1]]:[tx,ty];m.wpf=(Math.hypot(m.wp[0]-tx,m.wp[1]-ty)<4?10:Math.min(160,20+Math.hypot(m.wp[0]-m.x,(m.wp[1]-m.y)*YS)/Math.max(.3,sp)))+(m.id&3)}   // SURV.weg: Wegliste [[x,y],...] oder [x,y]. Zwischenpunkt festhalten (sonst pendelt es an Zellgrenzen), bei freier Sicht aufs Ziel oft neu
  const gx=m.wp[0],gy=m.wp[1],dx=gx-m.x,dy=(gy-m.y)*YS,L=Math.hypot(dx,dy);if(L<.5)return false;const ux=dx/L,uy=dy/L,s=Math.min(sp,L),nx=m.x+ux*s,ny=m.y+uy*s/YS,z=m.z||0;
  let ok=true;if(geht(nx,ny,z)||!geht(m.x,m.y,z)){m.x=nx;m.y=ny}else if(Math.abs(ux)>.2&&geht(m.x+Math.sign(ux)*s,m.y,z))m.x+=Math.sign(ux)*s;else if(Math.abs(uy)>.2&&geht(m.x,m.y+Math.sign(uy)*s/YS,z))m.y+=Math.sign(uy)*s/YS;else{ok=false;m.wpf=0}   // steckt es schon fest (Tor, Kiste), darf es heraus
  if(ok)boden(m);if(ok&&!m.rush)blick(m,gx,gy);m.blk=ok?0:(m.blk|0)+1;return ok}
 const zuf=(m,x,y)=>{if(geht(x,y,m.z||0)){m.x=x;m.y=y;boden(m)}};
 // Ziel: naechster lebender Held, alle 30 Schritte neu (Zufallsversatz je Monster), sofort neu wenn das Ziel faellt
 function ziel(m){const t=m.ziel,weg=t&&t.invis>0;if(weg&&(m.act==='attack'||m.ma))return t;   // Nell im Dunkeln: ein begonnener Angriff laeuft zu Ende, dann verliert das Monster sie
  if(!t||t.down||t.gone||weg||(m.zt=(m.zt|0)-1)<=0){m.ziel=SURV.ziel?SURV.ziel(m):SURV.naechster(m);if(FERN[(W[m.art]||{}).art])m.ziel=nahziel(m,m.ziel);m.zt=30+(m.id%7)*3}return m.ziel}   // BAUTEN: SURV.ziel (survival_bau.js) waehlt auch Bauten und Truppen, wenn sie naeher sind
 // Auch Fernkaempfer nehmen Bauten und Truppen aufs Korn, wenn sie naeher sind als der Held (SURV.ziel laesst sie beim Helden, weil der Blitz frueher nur Helden traf)
 const FERN={schuetze:1,hexe:1},alleZiele=()=>SURV.ziele?SURV.ziele():SURV.helden(),slotVon=t=>{const s=t&&(t.slot??t.bes),P=Wv.P;return s!=null&&P[s]?s:Math.max(0,P.findIndex(p=>p))};
 function nahziel(m,b){const w=t=>abst(m,t)+(eben(m,t)?0:60);let bd=b?w(b):1e9;for(const t of alleZiele()){if(!t||t.down||t.gone||t.flug>0||t.invis>0)continue;const d=w(t);if(d<bd){bd=d;b=t}}return b}
 // Zustaende der Helden-Attacken: frz eingefroren, stun betaeubt, slow gebremst. Gibt true, wenn das Monster in diesem Schritt nichts tun darf
 // Zeiten zaehlt survival.js (SURV.schritt) schon herunter, dann hier nicht noch einmal
 const fremd=()=>!!SURV.schritt;
 function zustand(m){const z=fremd()?0:1;if(m.slow>0)m.slow-=z;if(m.frz>0){m.frz-=z;m.rush=0;return true}if(m.stun>0){m.stun-=z;m.rush=0;if(m.act!=='die'){m.act='hit';m.at=0}return true}if(m.act==='hit'){m.act='walk';m.at=0}return false}
 const tempo=(m,f=1)=>m.sp*f*TEMPO*(m.slow>0?.5:1);
 // Elite schlaegt haerter (ELD). Hat survival.js dm beim Anlegen schon erhoeht (dm deutlich ueber Grundwert x Wellenfaktor), nicht noch einmal: einmal je Monster geprueft
 const elk=m=>{if(m.elk==null){let k=ELD;try{if(fremd()&&typeof SWEL!=='undefined'&&SWEL.faktor&&Wv.srv&&W[m.art]){const b=W[m.art].dm*SWEL.faktor(Wv.srv.welle,!!m.boss).dm;if(b>0&&m.dm>b*1.17)k=1}}catch(e){}m.elk=k}return m.elk};
 const schaden=m=>m.dm*(m.el?elk(m):1);
 // ---------------------------------------------------------- LAEUFER: hin, kurz ausholen (die Figur zeigt den Schlag vorher), zuschlagen
 function nah(m,t,d,K){const R=m.r+K.reich+9;
  if(m.act==='attack'){blick(m,t.x,t.y);if(m.at===K.ws&&t&&!t.down&&abst(m,t)<R+10&&Math.abs((t.z||0)-(m.z||0))<17)SURV.treffer(m,t,schaden(m),{push:K.push||1.5});if(m.at>=K.ws+K.wr){m.act='walk';m.at=0;m.cd=K.cd;m.rush=0}return}
  if(d>R-4||!eben(m,t)){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0;return}   // andere Hoehe: weiter ueber die Rampe
  if(m.cd<=0){m.act='attack';m.at=0;m.rush=1;blick(m,t.x,t.y);if(K.schwer)SURV.ev({k:'sfx',s:'heavy'})}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 // ---------------------------------------------------------- SCHUETZE: Abstand halten, vorhalten, Blitz ueber SURV.schuss
 function fern(m,t,d,K){
  if(m.act==='attack'){blick(m,m.zx??t.x,m.zy??t.y);if(m.at===K.ws&&K.wurf)K.wurf(m,t,d);else if(m.at===K.ws&&K.art==='hexe')blase(m,t);else if(m.at===K.ws){const vx=t.x-(m.px??t.x),vy=t.y-(m.py??t.y),T=Math.min(30,d/K.sv),zx=t.x+vx*T,zy=t.y+vy*T,dx=zx-m.x,dy=(zy-m.y)*YS,L=Math.hypot(dx,dy)||1;
    schuss(m,{t:'a_mblitz',x:m.x+dx/L*8,y:m.y+dy/L*8/YS,z:(m.z||0)+10,vx:dx/L*K.sv,vy:dy/L*K.sv/YS,dmg:schaden(m),r:7,o:slotVon(t),mon:m.id,age:0,hs:[]})}
   if(m.at>=K.ws+K.wr){m.act='walk';m.at=0;m.cd=K.cd;m.rush=0}m.px=t.x;m.py=t.y;return}
  m.px=t.x;m.py=t.y;const S=sicht(m,t);   // erst hier: beim Ausholen braucht er die Sichtlinie nicht
  if(d<K.abst-30){const dx=m.x-t.x,dy=(m.y-t.y)*YS,L=Math.hypot(dx,dy)||1;geh(m,m.x+dx/L*40,m.y+dy/L*40/YS,tempo(m,.9));m.act='walk';m.rush=0;return}   // zu nah: zurueck
  if(d>K.abst+24||!S){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0;return}
  if(m.cd<=0&&S){m.act='attack';m.at=0;m.rush=1;m.zx=t.x;m.zy=t.y;blick(m,t.x,t.y);SURV.ev({k:'spark',x:m.x,y:m.y-14,c:K.fb||(K.art==='hexe'?'#8ae85a':'#e8ff60')})}
  else{m.act='idle';m.rush=1;blick(m,t.x,t.y);const s=Math.sin((m.id*37+Wv.frame)*.02)>0?1:-1,dx=t.x-m.x,dy=(t.y-m.y)*YS,L=Math.hypot(dx,dy)||1;zuf(m,m.x-dy/L*tempo(m,.35)*s,m.y+dx/L*tempo(m,.35)*s/YS)}}   // seitlich pendeln
 // ---------------------------------------------------------- STUERMER: naeher kommen, Anlauf ansagen (Ring, Figur hebt die Scheren), dann geradeaus rennen; trifft mit Rueckstoss und Betaeubung. Nah dran zwickt er
 function sturm(m,t,d,K){const A=K.an;
  if(m.ma==='anlauf'){blick(m,m.zx,m.zy);if(m.at>=A.ws){const dx=m.zx-m.x,dy=(m.zy-m.y)*YS,L=Math.hypot(dx,dy)||1;m.sx=dx/L;m.sy=dy/L;m.ma='sturm';m.act='walk';m.at=0;m.st=A.t;m.hs=[];SURV.ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){const v=A.v*(m.slow>0?.6:1),nx=m.x+m.sx*v,ny=m.y+m.sy*v/YS;m.act='walk';
   if(--m.st<=0||!geht(nx,ny,m.z||0)){if(m.st>0){SURV.ev({k:'shake',v:3});SURV.ev({k:'puff',x:m.x,y:m.y-6,c:'#c8b090',n:10})}m.ma='';m.act='idle';m.at=0;m.cd=A.cd;m.rush=0;m.ruhe=26;return}
   m.x=nx;m.y=ny;boden(m);if(Wv.frame%3===0)SURV.ev({k:'dust',x:m.x,y:m.y,d:m.sx>0?-1:1});
   for(const p of SURV.helden())if(!m.hs.includes(p.slot)&&abst(m,p)<m.r+12&&Math.abs((p.z||0)-(m.z||0))<17){m.hs.push(p.slot);SURV.treffer(m,p,schaden(m)*1.25,{push:A.push,stun:A.stun})}return}
  if(m.ruhe>0){m.ruhe--;m.act='idle';return}   // nach dem Anlauf kurz verschnaufen (Zeit zum Zurueckschlagen)
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){m.ma='anlauf';m.act='idle';m.at=0;m.zx=t.x;m.zy=t.y;m.rush=1;blick(m,t.x,t.y);SURV.ev({k:'ring',x:m.x,y:m.y,r:22,c:'#ff4050'});SURV.ev({k:'sfx',s:'heavy'});return}
  if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0}   // eigener Takt fuers Zwicken, der Anlauf hat cd
 // ---------------------------------------------------------- WACHE (Muschelritter, Haikrieger): Nahkampf und Sturmangriff. Vorwarnung: Linie am Boden (a_mlinie) zeigt den ganzen Weg, die letzten 18 Schritte steht sie fest.
 // Trifft Helden, Bauten und Truppen je einmal. Danach erschoepft (a3): kein Block, mehr Schaden, die Luecke zum Zurueckschlagen
 const bahn=(m,ux,uy,L)=>{let x=m.x,y=m.y,z=m.z||0,l=0;while(l<L){const nx=x+ux*8,ny=y+uy*8/YS;if(!geht(nx,ny,z))break;x=nx;y=ny;z=K3D.hAt(x,y);l+=8}return Math.max(16,l)};
 function richten(m,t,A){const dx=t.x-m.x,dy=(t.y-m.y)*YS,L=Math.hypot(dx,dy)||1;m.sx=dx/L;m.sy=dy/L;blick(m,t.x,t.y);if(m.li){const l=bahn(m,m.sx,m.sy,A.v*A.t);m.li.vx=m.sx*l;m.li.vy=m.sy*l/YS}}
 function matt(m,A,n){m.ma='a3';m.act='idle';m.at=0;m.mt=n;m.cd=A.cd;m.rush=1;m.li=null}
 function wache(m,t,d,K){const A=K.an;
  if(m.ma==='anlauf'){if(m.at<A.ws-18)richten(m,t,A);if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.st=A.t;m.hs=[];m.li=null;SURV.ev({k:'sfx',s:'dash'});SURV.ev({k:'shake',v:2})}return}
  if(m.ma==='sturm'){const v=A.v*(m.slow>0?.6:1),nx=m.x+m.sx*v,ny=m.y+m.sy*v/YS;m.act='walk';
   if(--m.st<=0||!geht(nx,ny,m.z||0)){const wand=m.st>0;if(wand){SURV.ev({k:'shake',v:5});SURV.ev({k:'puff',x:m.x,y:m.y-10,c:'#c8b090',n:16});SURV.ev({k:'sfx',s:'heavy'})}matt(m,A,wand?95:65);return}
   m.x=nx;m.y=ny;boden(m);if(Wv.frame%3===0)SURV.ev({k:'dust',x:m.x,y:m.y,d:m.sx>0?-1:1});
   for(const p of alleZiele())if(!m.hs.includes(p)&&abst(m,p)<m.r+(p.bau?16:13)&&eben(m,p)){m.hs.push(p);SURV.treffer(m,p,schaden(m)*1.3*(p.bau?K.bau:1),{push:A.push,stun:A.stun});SURV.ev({k:'shake',v:4});if(p.bau){matt(m,A,80);return}}return}   // an einem Bau bleibt er haengen
  if(m.ma==='a3'){m.act='idle';if(m.at>=m.mt){m.ma='';m.act='walk';m.at=0;m.rush=0}return}
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){m.ma='anlauf';m.act='idle';m.at=0;m.rush=1;m.li={t:'a_mlinie',x:m.x,y:m.y,vx:0,vy:0,r:A.ws,o:slotVon(t),age:0,z:m.z||0,mid:m.id};richten(m,t,A);Wv.proj.push(m.li);SURV.ev({k:'ring',x:m.x,y:m.y,r:26,c:'#ff4050'});SURV.ev({k:'sfx',s:'roar'});return}
  if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0}
 // ---------------------------------------------------------- HEXE (Koenigsqualle): Abstand halten wie der Schuetze, Giftblase im Bogen mit Vorhalten, dazu ab und zu zwei Graetenfische rufen
 const FLUG=40,WOLKE=26;
 function blase(m,t){const vx=clamp(t.x-(m.px??t.x),-2,2),vy=clamp(t.y-(m.py??t.y),-2,2);let x=t.x+vx*FLUG*.6,y=t.y+vy*FLUG*.6;if(K3D.solid(x,y)){x=t.x;y=t.y}
  schuss(m,{t:'a_mblase',x:m.x,y:m.y,z:(m.z||0)+8,vx:(x-m.x)/FLUG,vy:(y-m.y)/FLUG,r:FLUG,col:WOLKE,dmg:schaden(m),o:slotVon(t),mid:m.id,age:0,hs:[]})}
 const RUF=[];let ANZ=0;
 function hexe(m,t,d,K){if(m.rz===undefined)m.rz=K.ruf*.45|0;if(m.rz>0)m.rz--;
  if(m.ma==='a2'){m.act='idle';if(m.at===24){RUF.push(m);SURV.ev({k:'ring',x:m.x,y:m.y,r:30,c:'#ffd84e'})}if(m.at>=50){m.ma='';m.act='walk';m.at=0;m.rush=0;m.cd=Math.max(m.cd,40)}return}
  if(m.rz<=0&&m.act!=='attack'&&d<K.abst+90){if(ANZ<SURV.MAX()-1&&(m.kd||[]).filter(k=>k.hp>0&&k.act!=='die').length<4){m.ma='a2';m.act='idle';m.at=0;m.rush=1;m.rz=K.ruf;blick(m,t.x,t.y);SURV.ev({k:'sfx',s:'magic'});return}m.rz=60}
  fern(m,t,d,K)}
 // Gerufene erst nach dem Weltschritt anlegen: H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al, Neues ginge verloren
 function rufe(){for(const m of RUF.splice(0)){if(!(m.hp>0)||m.act==='die')continue;m.kd=(m.kd||[]).filter(k=>k.hp>0&&k.act!=='die');for(const s of[-1,1]){if(SURV.zahl()>=SURV.MAX())break;const a=(m.aim||0)+s*1.2,q=[[22],[16],[10],[0]].map(([l])=>[m.x+Math.cos(a)*l,m.y+Math.sin(a)*l/YS]).find(([x,y])=>SURV.frei(x,y,m.z||0)),k=q&&SURV.spawn('graete',m.tor|0,0);if(!k)continue;k.x=q[0];k.y=q[1];k.z=K3D.hAt(k.x,k.y);m.kd.push(k);SURV.ev({k:'puff',x:k.x,y:k.y-6,c:'#8af0f0',n:12})}}}
 if(typeof H3!=='undefined'&&H3.world){const w0=H3.world;H3.world=function(){const S=typeof Wv!=='undefined'&&Wv&&Wv.srv;if(!S||!an())return w0.apply(this,arguments);ANZ=SURV.zahl();const r=w0.apply(this,arguments);if(RUF.length)rufe();return r}}
 // ---------------------------------------------------------- ROLLER (Einsiedler): krabbelt an, macht zu (a1), rollt schnell und unverwundbar (sturm), geht am Ziel auf und zuendet (wut). Wer ihn vorher erlegt oder betaeubt, verhindert die Explosion
 const ZUEND=40;
 function roller(m,t,d,K){const R=m.r+(t.r||9)+9;if(m.rz>0)m.rz--;
  if(m.ma==='a1'){m.act='idle';if(m.at>=22){m.ma='sturm';m.act='walk';m.at=0;m.wpf=0;SURV.ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){m.act='walk';if(d<R&&eben(m,t)||m.at>=75){m.ma='';m.at=0;m.rz=200;if(d>=R+14)return}else{geh(m,t.x,t.y,tempo(m,K.roll));if(Wv.frame%4===0)SURV.ev({k:'dust',x:m.x,y:m.y,d:m.f>0?-1:1});return}}
  if(m.ma==='wut'){m.act='idle';if(m.at>=ZUEND)knall(m,K);return}
  if(d<R+4&&eben(m,t)){m.ma='wut';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);Wv.proj.push({t:'a_mwarn',x:m.x,y:m.y,vx:0,vy:0,r:K.rad,o:slotVon(t),age:0,la:ZUEND,col:0,mz:1,mid:m.id});SURV.ev({k:'sfx',s:'heavy'});return}
  if(!(m.rz>0)&&(d<125&&d>R+20&&sicht(m,t)||m.hp<m.maxhp*.65)){m.ma='a1';m.act='idle';m.at=0;m.rush=0;SURV.ev({k:'spark',x:m.x,y:m.y-8,c:'#ecdcb4'});return}
  geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0}
 function knall(m,K){for(const p of alleZiele())if(abst(m,p)<K.rad+(p.r||8)*.6&&eben(m,p))SURV.treffer(m,p,schaden(m)*(p.bau?K.bau:1),{push:6,stun:12});
  SURV.ev({k:'ring',x:m.x,y:m.y,r:K.rad,c:'#ff8a3a'});SURV.ev({k:'puff',x:m.x,y:m.y-8,c:'#ffb060',n:22});SURV.ev({k:'shake',v:4});SURV.ev({k:'sfx',s:'heavy'});m.ma='';m.hp=0;m.act='die';m.at=0}
 // Wer festgefroren oder betaeubt ist, ist nicht mehr geschuetzt (Version 59): sonst blieb ein Einsiedler im Panzer oder ein Lavawurm im Boden unverwundbar, solange Frost und Schockfackel ihn hielten
 const zu=m=>{const K=W[m.art];return!!K&&!(m.frz>0||m.stun>0)&&(K.zu?K.zu(m):(m.ma==='a1'||m.ma==='sturm')&&K.art==='roller')};
 // Betaeubt oder eingefroren (survival.js laesst den Schritt dann aus): Anlauf, Sturm, Ruf und Zuendung brechen ab
 function abbruch(m,K){if(!m.ma)return;if(K.an){m.cd=Math.max(m.cd,K.an.cd*.5);m.li=null}m.ma='';m.act='walk';m.at=0;m.rush=0;if(K.art==='roller')m.rz=90}
 // ---------------------------------------------------------- SCHRITT je Monster (GERUEST ruft ihn fuer jedes Monster in Wv.al)
 const NEU={wache,hexe,roller};
 function step(m,V){if(!an()||!m||m.act==='die')return;const K=W[m.art]||W.fisch;if(m.sf===V.frame)return;m.sf=V.frame;
  if(m.boss){if(typeof BOSSE!=='undefined'&&BOSSE)return BOSSE.step(m,V);}
  if(m.act==='rise'){if(m.at>=30){m.act='walk';m.at=0}return}
  if(m.cd>0&&!fremd())m.cd--;if(zustand(m))return;
  if(m.lf!==undefined&&V.frame-m.lf>1&&NEU[K.art])abbruch(m,K);m.lf=V.frame;
  const t=ziel(m);if(!t){m.act='idle';m.rush=0;if(m.ma==='sturm'||m.ma==='anlauf'||NEU[K.art])m.ma='';return}
  const d=abst(m,t);
  if(K.art==='schuetze')fern(m,t,d,K);else if(K.art==='stuermer')sturm(m,t,d,K);else if(NEU[K.art])NEU[K.art](m,t,d,K);else nah(m,t,d,K);
  if(m.blk>40){m.blk=0;m.wp=null;m.wpf=0}}
 // Geschoss: GERUEST legt es ueber SURV.schuss an (V.proj des 3 gegen 3); ohne SURV.schuss direkt
 function schuss(m,o){const q=SURV.schuss?SURV.schuss(m,o):null;   // survival.js legt a_-Geschosse unveraendert ab, Treffer prueft UPD.a_mblitz
  if(!q)Wv.proj.push(o);else if(q!==o)Object.assign(q,{t:o.t,x:o.x,y:o.y,z:o.z,vx:o.vx,vy:o.vy,o:o.o,dmg:o.dmg,hs:[]});   // aelteres survival.js: eigenes Geschoss, dann prueft es selbst (q.src)
  SURV.ev({k:'sfx',s:o.t==='a_mblase'?'magic':'zap'})}

 // ---------------------------------------------------------- GESCHOSSE UND BODENZEICHEN (a_-Geschosse wie die neuen Helden: stehen im Schnappschuss, Gaeste sehen sie)
 // q.o = Slot eines lebenden Helden (sonst loescht AA das Geschoss sofort), Schaden nur ueber SURV.treffer. Laufzeiten fest je Art, weil der Schnappschuss q.la nicht mitschickt
 const LA={a_mblitz:70,a_mwarn:40,a_mtinte:300,a_mgift:150};
 const quelle=q=>Wv.al.find(a=>a.id===(q.src??q.mon??q.mid))||{x:q.x,y:q.y,z:q.z||0,mon:true};
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA;
  UPD.a_mblitz=(q,o,k)=>{   // Treffer auf Helden prueft survival.js (q.src), nur ohne SURV.schuss hier
  if(k>LA.a_mblitz){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const g=K3D.hAt(q.x,q.y);if(K3D.solid(q.x,q.y)||g>(q.z||0)+6){q.dead=true;SURV.ev({k:'spark',x:q.x,y:q.y-10,c:'#e8ff60'});return}
   if(q.src==null)for(const p of alleZiele())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+(p.bau?14:8)&&Math.abs((p.z||0)-(q.z||0)+8)<20){SURV.treffer(quelle(q),p,q.dmg,{push:1,stun:6});SURV.ev({k:'spark',x:q.x,y:q.y-12,c:'#e8ff60'});q.dead=true;return}};
  // Bodenzeichen des Bosses: nur Zeit, Schaden rechnet survival_bosse.js
  UPD.a_mwarn=(q,o,k)=>{if(k>=(q.la||LA.a_mwarn)||q.mid!=null&&!wach(q,q.wa||'wut'))q.dead=true};   // wa: zu welchen Haltungen das Zeichen gehoert ('anlauf sturm'), 'attack' = solange er zuschlaegt
  // Zeichen eines Monsters (q.mid) verschwindet, wenn es faellt, betaeubt oder eingefroren wird
  const wach=(q,ma)=>{const m=Wv.al.find(a=>a.id===q.mid);return!!m&&m.hp>0&&m.act!=='die'&&(ma==='attack'?m.act==='attack':!!m.ma&&ma.includes(m.ma))&&!(m.stun>0)&&!(m.frz>0)};
  UPD.a_mlinie=(q,o,k)=>{if(k>=q.r||q.mid!=null&&!wach(q,q.wa||'anlauf'))q.dead=true};
  // Giftblase: fliegt q.r Schritte im Bogen, wirkt erst beim Aufschlag. Wolke: q.r = Radius, wirkt alle 24 Schritte auf Helden, Bauten und Truppen
  const imKreis=(q,r,f)=>{const z=K3D.hAt(q.x,q.y);for(const p of alleZiele())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<r+(p.bau?8:4)&&Math.abs((p.z||0)-z)<17)f(p)};
  UPD.a_mblase=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k<q.r)return;q.dead=true;const r=q.col||WOLKE;imKreis(q,r,p=>SURV.treffer(quelle(q),p,q.dmg,{push:1.5}));Wv.proj.push({t:'a_mgift',x:q.x,y:q.y,vx:0,vy:0,r,o:q.o,age:0,col:0,dmg:q.dmg*.3,mid:q.mid,hs:[]});SURV.ev({k:'puff',x:q.x,y:q.y-6,c:'#8ae85a',n:14});SURV.ev({k:'sfx',s:'s_tgift'})};
  UPD.a_mgift=(q,o,k)=>{if(k>=LA.a_mgift){q.dead=true;return}if(k>0&&k%24===0)imKreis(q,q.r,p=>SURV.treffer(quelle(q),p,q.dmg,{}))};
  BILD.a_mblase={B:0,H:[12,12,40,8],h:(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r)),y=q.y-16-60*u*(1-u);circ(ctx,q.x,y,7,OUT);circ(ctx,q.x,y,5.8,'#8ae85a');circ(ctx,q.x-2,y-2,1.8,'#f0ffd8')}};
  BILD.a_mgift={B:q=>q.r+4,H:null,b:(q,k)=>{const a=Math.min(1,k/8,(LA.a_mgift-k)/24);oval(q.x,q.y,q.r,'#2f7a2a','#b4ff7a',.5*a,2.5);for(let i=0;i<6;i++){const w=i*1.05+k*.012,l=q.r*(.35+.3*(i%2));oval(q.x+Math.cos(w)*l,q.y+Math.sin(w)*l/YS,q.r*(.16+.05*Math.sin(k*.1+i*2)),'#8ae85a','#e0ffc0',.55*a,1)}}};
  BILD.a_mlinie={B:q=>Math.hypot(q.vx,q.vy)+20,H:null,b:(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r));ctx.save();ctx.lineCap='round';ctx.strokeStyle='#ff3a28';ctx.globalAlpha=.25+.2*u;ctx.lineWidth=20;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+q.vx,q.y+q.vy);ctx.stroke();ctx.globalAlpha=.6;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+q.vx*u,q.y+q.vy*u);ctx.stroke();ctx.restore()}};
  UPD.a_mtinte=(q,o,k)=>{if(k>=LA.a_mtinte){q.dead=true;return}if(k%6===0)for(const p of SURV.helden())if(!(p.ci===7&&p.pvF>0)&&Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r)p.langs=Math.max(p.langs||0,12)};
  BILD.a_mblitz={B:0,H:[18,18,34,8],h:q=>{const x=q.x,y=q.y-16,r=5+Math.sin(q.age*.9)*1;if(typeof hdGlow==='function')hdGlow(x,y,16,'232,255,96',.55,1);circ(ctx,x,y,r+1.4,OUT);circ(ctx,x,y,r,'#e8ff60');circ(ctx,x,y,r*.5,'#ffffff');
   ctx.save();ctx.strokeStyle='#fffbd0';ctx.lineWidth=1.3;for(let i=0;i<3;i++){const a=i*2.1+q.age*.7;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.lineTo(x+Math.cos(a+.5)*(r+5),y+Math.sin(a+.5)*(r+5));ctx.stroke()}ctx.restore()}};
  BILD.a_mwarn={B:q=>q.r+3,H:null,b:(q,k)=>{const L=q.la||LA.a_mwarn,u=Math.min(1,k/L),c='#ff3040';oval(q.x,q.y,q.r,c,null,.22+.14*u);oval(q.x,q.y,q.r*u,'#ff6040',null,.5);oval(q.x,q.y,q.r,null,'#e01020',.95,3);oval(q.x,q.y,q.r-3,null,'#fff0e0',.5,1.5)}};
  BILD.a_mtinte={B:q=>q.r+4,H:[30,30,26,6],b:(q,k)=>{const a=Math.min(1,k/10,(LA.a_mtinte-k)/30);oval(q.x,q.y,q.r,'#120a1a','#9a5ab8',.78*a,3);for(let i=0;i<6;i++){const w=i*1.7+q.x*.1;oval(q.x+Math.cos(w)*q.r*.5,q.y+Math.sin(w)*q.r*.3,q.r*.3,'#2a1438',null,.55*a)}},
   h:(q,k)=>{const a=Math.min(1,k/10,(LA.a_mtinte-k)/30);for(let i=0;i<5;i++){const u=(k*.012+i*.2)%1,w=i*2.3;ctx.save();ctx.globalAlpha=(1-u)*.7*a;circ(ctx,q.x+Math.cos(w)*q.r*.5,q.y-4-u*18,2.2+u*3,'#3a1a4a');ctx.restore()}}}}
 // Helden-Attacken: Einfrieren und Betaeuben wirken auch auf Monster (hitArena setzt sie nur bei Helden)
 // Vorher: zu und rollend = unverwundbar (Einsiedler), Block von vorn (Muschelritter, Haikrieger) und mehr Schaden, solange sie erschoepft sind
 const meld=(m,v,c)=>{if(Wv.frame-(m.bl0??-99)<26)return;m.bl0=Wv.frame;SURV.ev({k:'num',x:Math.round(m.x),y:Math.round(m.y-44),v,c});SURV.ev({k:'spark',x:Math.round(m.x+Math.cos(m.aim||0)*12),y:Math.round(m.y-14),c})};
 const vorn=(p,m,o)=>{const x=o.sx??(p&&p.x),y=o.sy??(p&&p.y);if(x==null||y==null)return false;const a=Math.atan2((y-m.y)*YS,x-m.x)-(m.aim??(m.f<0?Math.PI:0));return Math.cos(a)>.34};
 function schutz(p,m,o){const K=W[m.art];if(!K||m.act==='die'||!an())return 1;if(zu(m)){meld(m,'ZU','#ecdcb4');return 0}
  if(m.ma==='a3'&&!m.boss)return 1.25;if(!K.block)return 1;if(m.act==='attack'||m.act==='rise'||m.act==='hit'||m.stun>0||m.frz>0||!vorn(p,m,o))return 1;meld(m,'BLOCK','#cfe8ff');return K.block}
 if(typeof hitArena==='function'){const h0=hitArena;hitArena=function(p,m,b,o={}){if(m&&m.mon){const f=schutz(p,m,o||{});if(!f)return 0;b*=f}const d=h0(p,m,b,o);if(d>0&&m&&m.mon&&m.act!=='die'){if(o.frz)m.frz=Math.max(m.frz|0,Math.min(m.boss?20:60,o.frz*.5));if(o.st&&!m.boss)m.stun=Math.max(m.stun|0,Math.min(30,o.st*6));if(o.brems||o.slow)m.slow=Math.max(m.slow|0,90)}return d}}
 // Trefferradius fuer die Helden-Attacken (MT[m.t].r): ein Eintrag fuer alle Monster, wie MT.knecht in arena_neu5.js
 if(typeof MT!=='undefined'&&!MT.mon)MT.mon={n:'Monster',r:9,h:30,k:'mon'};   // survival.js legt mon, mons, monb selbst an
 // Klaenge der neuen Monster (STON, survival_ton.js, wird spaeter geladen)
 if(typeof startArena==='function'){const s0=startArena;startArena=function(...a){if(typeof STON!=='undefined'&&STON.ART&&!STON.ART.mritter)Object.assign(STON.ART,{mritter:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'},hai:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'},qualle:{auf:'s_blasen',hol:null,tot:'s_tgift'},graete:{auf:'s_knochen',hol:null,tot:'s_knochen'},krebs:{auf:'s_knochen',hol:null,tot:'s_twucht'}});return s0(...a)}}
 // innen: Bausteine fuer die Welten in eigenen Dateien (survival_magma.js)
 return{innen:{NEU,FERN,geht,boden,eben,sicht,nah,fern,sturm,tempo,schaden,alleZiele,slotVon,matt,bahn,richten,quelle,LA},BW,MW,W,WEL,wellen,boss,mini,TEMPO,step,schuss,ELD,LA,abst,geh,blick,ziel,zustand,fremd}})();
