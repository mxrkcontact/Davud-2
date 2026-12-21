// Fallen Thrones - SURVIVAL: Monster-Zahlen und Verhalten (Laeufer, Schuetze, Stuermer; kein Flieger). Spielregel, rechnet nur der Host
// =====================================================================================
// Schnittstelle: .claude/auftraege/survival_schnittstellen.md, Abschnitte 1 bis 3. GERUEST (survival.js) legt Monster ueber SURV.spawn in Wv.al an und ruft je Schritt MON.step(m,V).
// Hier wird nur ueber SURV.* gearbeitet (treffer, weg, frei, naechster, ev, schuss). Bild: monster3d_a.js (Figuren), Geschosse und Bodenzeichen unten (AA.UPD, AA.BILD).
// Alle Zahlen sind gerechnete Startwerte fuer Welle 1 (aus MT in wellen.js, auf die 3-gegen-3-Helden umgerechnet: Leben x3, Schaden x2,2). Kein Balance-Test.
// Felder, die Gaeste sehen muessen, stehen im Monster-Objekt: act, at, f, ma (Sonderhaltung: sturm, wut, a1, a2), aim, rush, el, boss, wut.
const MON=(()=>{
 const YS=1.25,ELD=1.35;   // Elite trifft haerter (Leben setzt GERUEST beim Anlegen)
 // ---------------------------------------------------------- ZAHLEN (Welle 1). ws = Vorwarnung in Schritten bis zum Treffer, cd = Pause danach, reich = Nahkampf-Reichweite ueber den Radius hinaus
 //  art: laeufer | schuetze | stuermer. abst = Wunschabstand des Schuetzen, sv = Geschosstempo. an = Anlauf (Stuermer): ab Abstand, Tempo, Schritte, Rueckstoss, Betaeubung. tot = Schritte bis zum Entfernen nach dem Tod
 const W={
  fisch:{n:'FISCHKRIEGER',fig:'fisch',hp:90,dm:13,sp:.9,r:8,art:'laeufer',reich:14,ws:16,wr:13,cd:62,gold:2,tot:30,schwer:false},
  krabbe:{n:'RIESENKRABBE',fig:'krabbe',hp:165,dm:20,sp:.62,r:11,art:'stuermer',reich:12,ws:18,wr:13,cd:80,gold:3,tot:30,schwer:false,an:{ab:120,min:34,v:3.4,t:42,ws:34,push:7,stun:24,cd:200}},
  aal:{n:'BLITZAAL',fig:'aal',hp:66,dm:15,sp:.95,r:8,art:'schuetze',reich:12,ws:22,wr:18,cd:100,gold:3,tot:30,schwer:false,abst:118,sv:3.6,la:70},
  ritter:{n:'TIEFSEERITTER',fig:'ritter',hp:285,dm:26,sp:.66,r:11,art:'laeufer',reich:18,ws:22,wr:14,cd:84,gold:6,tot:30,schwer:true,push:4},
  kraken:{n:'KRAKEN',fig:'kraken',hp:3300,dm:40,sp:.36,r:30,art:'boss',reich:30,ws:34,wr:20,cd:70,gold:80,tot:100,schwer:true,boss:true}};
 // ---------------------------------------------------------- WELLEN je Welt (0 = Atlantis): ab welcher Welle, Anteil an der Welle. Boss alle 5 Wellen
 const WEL=[[{art:'fisch',ab:1,anteil:.55},{art:'krabbe',ab:2,anteil:.2},{art:'aal',ab:3,anteil:.17},{art:'ritter',ab:6,anteil:.08}]];
 const wellen=welt=>WEL[welt]||WEL[0];
 const boss=welt=>'kraken';
 // ---------------------------------------------------------- HELFER
 const an=()=>typeof SURV!=='undefined'&&!!SURV;
 const abst=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS);
 // Hoehe: Monster gehen nur auf Boden, der hoechstens 8 hoeher oder tiefer liegt (Rampen ja, Kanten nein), m.z folgt dem Boden
// Hauptchat 21.12.: geht() liess nur 8 Einheiten Hoehenunterschied zu, also auch kein Hinunterspringen; die Wegfindung (H3.way) plant aber wie bei Helden mit Absprung. Jetzt: hoch hoechstens 8, runter immer.
 const geht=(x,y,z)=>SURV.frei(x,y,z)&&K3D.hAt(x,y)-z<=8,boden=m=>{m.z=K3D.hAt(m.x,m.y)},eben=(m,t)=>Math.abs((t.z||0)-(m.z||0))<17;
 const sicht=(m,p)=>typeof H3==='undefined'||!H3.los||H3.los(m.x,m.y,(m.z||0)+8,p.x,p.y);   // freie Schussbahn (Hoehen und Mauern aus arena_hoehen.js)
 const blick=(m,x,y)=>{m.aim=Math.atan2((y-m.y)*YS,x-m.x);m.f=Math.cos(m.aim)>=0?1:-1};
 // Laufen zum Punkt: Wegpunkte von SURV.weg (Hoehen und Rampen), jeder Schritt mit SURV.frei geprueft, an Kanten entlang rutschen
 function geh(m,tx,ty,sp){if(!m.wp||--m.wpf<=0||Math.hypot(m.wp[0]-m.x,(m.wp[1]-m.y)*YS)<6){const w=SURV.weg(m,tx,ty),q=w&&Array.isArray(w[0])?w[0]:w;m.wp=q&&q.length>1&&q[0]===q[0]?[q[0],q[1]]:[tx,ty];m.wpf=(Math.hypot(m.wp[0]-tx,m.wp[1]-ty)<4?10:Math.min(160,20+Math.hypot(m.wp[0]-m.x,(m.wp[1]-m.y)*YS)/Math.max(.3,sp)))+(m.id&3)}   // SURV.weg: Wegliste [[x,y],...] oder [x,y]. Zwischenpunkt festhalten (sonst pendelt es an Zellgrenzen), bei freier Sicht aufs Ziel oft neu
  const gx=m.wp[0],gy=m.wp[1],dx=gx-m.x,dy=(gy-m.y)*YS,L=Math.hypot(dx,dy);if(L<.5)return false;const ux=dx/L,uy=dy/L,s=Math.min(sp,L),nx=m.x+ux*s,ny=m.y+uy*s/YS,z=m.z||0;
  let ok=true;if(geht(nx,ny,z)||!geht(m.x,m.y,z)){m.x=nx;m.y=ny}else if(Math.abs(ux)>.2&&geht(m.x+Math.sign(ux)*s,m.y,z))m.x+=Math.sign(ux)*s;else if(Math.abs(uy)>.2&&geht(m.x,m.y+Math.sign(uy)*s/YS,z))m.y+=Math.sign(uy)*s/YS;else{ok=false;m.wpf=0}   // steckt es schon fest (Tor, Kiste), darf es heraus
  if(ok)boden(m);if(ok&&!m.rush)blick(m,gx,gy);m.blk=ok?0:(m.blk|0)+1;return ok}
 const zuf=(m,x,y)=>{if(geht(x,y,m.z||0)){m.x=x;m.y=y;boden(m)}};
 // Ziel: naechster lebender Held, alle 30 Schritte neu (Zufallsversatz je Monster), sofort neu wenn das Ziel faellt
 function ziel(m){const t=m.ziel;if(!t||t.down||t.gone||(m.zt=(m.zt|0)-1)<=0){m.ziel=SURV.ziel?SURV.ziel(m):SURV.naechster(m);m.zt=30+(m.id%7)*3}return m.ziel}   // BAUTEN: SURV.ziel (survival_bau.js) waehlt auch Bauten und Truppen, wenn sie naeher sind
 // Zustaende der Helden-Attacken: frz eingefroren, stun betaeubt, slow gebremst. Gibt true, wenn das Monster in diesem Schritt nichts tun darf
 // Zeiten zaehlt survival.js (SURV.schritt) schon herunter, dann hier nicht noch einmal
 const fremd=()=>!!SURV.schritt;
 function zustand(m){const z=fremd()?0:1;if(m.slow>0)m.slow-=z;if(m.frz>0){m.frz-=z;m.rush=0;return true}if(m.stun>0){m.stun-=z;m.rush=0;if(m.act!=='die'){m.act='hit';m.at=0}return true}if(m.act==='hit'){m.act='walk';m.at=0}return false}
 const tempo=(m,f=1)=>m.sp*f*(m.slow>0?.5:1);
 // Elite schlaegt haerter (ELD). Hat survival.js dm beim Anlegen schon erhoeht (dm deutlich ueber Grundwert x Wellenfaktor), nicht noch einmal: einmal je Monster geprueft
 const elk=m=>{if(m.elk==null){let k=ELD;try{if(fremd()&&typeof SWEL!=='undefined'&&SWEL.faktor&&Wv.srv&&W[m.art]){const b=W[m.art].dm*SWEL.faktor(Wv.srv.welle,!!m.boss).dm;if(b>0&&m.dm>b*1.17)k=1}}catch(e){}m.elk=k}return m.elk};
 const schaden=m=>m.dm*(m.el?elk(m):1);
 // ---------------------------------------------------------- LAEUFER: hin, kurz ausholen (die Figur zeigt den Schlag vorher), zuschlagen
 function nah(m,t,d,K){const R=m.r+K.reich+9;
  if(m.act==='attack'){blick(m,t.x,t.y);if(m.at===K.ws&&t&&!t.down&&abst(m,t)<R+10&&Math.abs((t.z||0)-(m.z||0))<17)SURV.treffer(m,t,schaden(m),{push:K.push||1.5});if(m.at>=K.ws+K.wr){m.act='walk';m.at=0;m.cd=K.cd;m.rush=0}return}
  if(d>R-4||!eben(m,t)){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0;return}   // andere Hoehe: weiter ueber die Rampe
  if(m.cd<=0){m.act='attack';m.at=0;m.rush=1;blick(m,t.x,t.y);if(K.schwer)SURV.ev({k:'sfx',s:'heavy'})}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 // ---------------------------------------------------------- SCHUETZE: Abstand halten, vorhalten, Blitz ueber SURV.schuss
 function fern(m,t,d,K){const S=sicht(m,t);
  if(m.act==='attack'){blick(m,m.zx??t.x,m.zy??t.y);if(m.at===K.ws){const vx=t.x-(m.px??t.x),vy=t.y-(m.py??t.y),T=Math.min(30,d/K.sv),zx=t.x+vx*T,zy=t.y+vy*T,dx=zx-m.x,dy=(zy-m.y)*YS,L=Math.hypot(dx,dy)||1;
    schuss(m,{t:'a_mblitz',x:m.x+dx/L*8,y:m.y+dy/L*8/YS,z:(m.z||0)+10,vx:dx/L*K.sv,vy:dy/L*K.sv/YS,dmg:schaden(m),r:7,o:t.slot,mon:m.id,age:0,hs:[]})}
   if(m.at>=K.ws+K.wr){m.act='walk';m.at=0;m.cd=K.cd;m.rush=0}m.px=t.x;m.py=t.y;return}
  m.px=t.x;m.py=t.y;
  if(d<K.abst-30){const dx=m.x-t.x,dy=(m.y-t.y)*YS,L=Math.hypot(dx,dy)||1;geh(m,m.x+dx/L*40,m.y+dy/L*40/YS,tempo(m,.9));m.act='walk';m.rush=0;return}   // zu nah: zurueck
  if(d>K.abst+24||!S){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0;return}
  if(m.cd<=0&&S){m.act='attack';m.at=0;m.rush=1;m.zx=t.x;m.zy=t.y;blick(m,t.x,t.y);SURV.ev({k:'spark',x:m.x,y:m.y-14,c:'#e8ff60'})}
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
 // ---------------------------------------------------------- SCHRITT je Monster (GERUEST ruft ihn fuer jedes Monster in Wv.al)
 function step(m,V){if(!an()||!m||m.act==='die')return;const K=W[m.art]||W.fisch;if(m.sf===V.frame)return;m.sf=V.frame;
  if(m.boss){if(typeof BOSSE!=='undefined'&&BOSSE)return BOSSE.step(m,V);}
  if(m.act==='rise'){if(m.at>=30){m.act='walk';m.at=0}return}
  if(m.cd>0&&!fremd())m.cd--;if(zustand(m))return;
  const t=ziel(m);if(!t){m.act='idle';m.rush=0;if(m.ma==='sturm'||m.ma==='anlauf')m.ma='';return}
  const d=abst(m,t);
  if(K.art==='schuetze')fern(m,t,d,K);else if(K.art==='stuermer')sturm(m,t,d,K);else nah(m,t,d,K);
  if(m.blk>40){m.blk=0;m.wp=null;m.wpf=0}}
 // Geschoss: GERUEST legt es ueber SURV.schuss an (V.proj des 3 gegen 3); ohne SURV.schuss direkt
 function schuss(m,o){const q=SURV.schuss?SURV.schuss(m,o):null;   // survival.js legt a_-Geschosse unveraendert ab, Treffer prueft UPD.a_mblitz
  if(!q)Wv.proj.push(o);else if(q!==o)Object.assign(q,{t:o.t,x:o.x,y:o.y,z:o.z,vx:o.vx,vy:o.vy,o:o.o,dmg:o.dmg,hs:[]});   // aelteres survival.js: eigenes Geschoss, dann prueft es selbst (q.src)
  SURV.ev({k:'sfx',s:'zap'})}

 // ---------------------------------------------------------- GESCHOSSE UND BODENZEICHEN (a_-Geschosse wie die neuen Helden: stehen im Schnappschuss, Gaeste sehen sie)
 // q.o = Slot eines lebenden Helden (sonst loescht AA das Geschoss sofort), Schaden nur ueber SURV.treffer. Laufzeiten fest je Art, weil der Schnappschuss q.la nicht mitschickt
 const LA={a_mblitz:70,a_mwarn:40,a_mtinte:300};
 const quelle=q=>Wv.al.find(a=>a.id===(q.src??q.mon))||{x:q.x,y:q.y,z:q.z||0,mon:true};
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA;
  UPD.a_mblitz=(q,o,k)=>{   // Treffer auf Helden prueft survival.js (q.src), nur ohne SURV.schuss hier
  if(k>LA.a_mblitz){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const g=K3D.hAt(q.x,q.y);if(K3D.solid(q.x,q.y)||g>(q.z||0)+6){q.dead=true;SURV.ev({k:'spark',x:q.x,y:q.y-10,c:'#e8ff60'});return}
   if(q.src==null)for(const p of SURV.helden())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+8&&Math.abs((p.z||0)-(q.z||0)+8)<20){SURV.treffer(quelle(q),p,q.dmg,{push:1,stun:6});SURV.ev({k:'spark',x:q.x,y:q.y-12,c:'#e8ff60'});q.dead=true;return}};
  // Bodenzeichen des Bosses: nur Zeit, Schaden rechnet survival_bosse.js
  UPD.a_mwarn=(q,o,k)=>{if(k>=(q.la||LA.a_mwarn))q.dead=true};
  UPD.a_mtinte=(q,o,k)=>{if(k>=LA.a_mtinte){q.dead=true;return}if(k%6===0)for(const p of SURV.helden())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r)p.langs=Math.max(p.langs||0,12)};
  BILD.a_mblitz={B:0,H:[18,18,34,8],h:q=>{const x=q.x,y=q.y-16,r=5+Math.sin(q.age*.9)*1;if(typeof hdGlow==='function')hdGlow(x,y,16,'232,255,96',.55,1);circ(ctx,x,y,r+1.4,OUT);circ(ctx,x,y,r,'#e8ff60');circ(ctx,x,y,r*.5,'#ffffff');
   ctx.save();ctx.strokeStyle='#fffbd0';ctx.lineWidth=1.3;for(let i=0;i<3;i++){const a=i*2.1+q.age*.7;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.lineTo(x+Math.cos(a+.5)*(r+5),y+Math.sin(a+.5)*(r+5));ctx.stroke()}ctx.restore()}};
  BILD.a_mwarn={B:q=>q.r+3,H:null,b:(q,k)=>{const L=q.la||LA.a_mwarn,u=Math.min(1,k/L),c='#ff3040';oval(q.x,q.y,q.r,c,null,.22+.14*u);oval(q.x,q.y,q.r*u,'#ff6040',null,.5);oval(q.x,q.y,q.r,null,'#e01020',.95,3);oval(q.x,q.y,q.r-3,null,'#fff0e0',.5,1.5)}};
  BILD.a_mtinte={B:q=>q.r+4,H:[30,30,26,6],b:(q,k)=>{const a=Math.min(1,k/10,(LA.a_mtinte-k)/30);oval(q.x,q.y,q.r,'#120a1a','#9a5ab8',.78*a,3);for(let i=0;i<6;i++){const w=i*1.7+q.x*.1;oval(q.x+Math.cos(w)*q.r*.5,q.y+Math.sin(w)*q.r*.3,q.r*.3,'#2a1438',null,.55*a)}},
   h:(q,k)=>{const a=Math.min(1,k/10,(LA.a_mtinte-k)/30);for(let i=0;i<5;i++){const u=(k*.012+i*.2)%1,w=i*2.3;ctx.save();ctx.globalAlpha=(1-u)*.7*a;circ(ctx,q.x+Math.cos(w)*q.r*.5,q.y-4-u*18,2.2+u*3,'#3a1a4a');ctx.restore()}}}}
 // Helden-Attacken: Einfrieren und Betaeuben wirken auch auf Monster (hitArena setzt sie nur bei Helden)
 if(typeof hitArena==='function'){const h0=hitArena;hitArena=function(p,m,b,o={}){const d=h0(p,m,b,o);if(d>0&&m&&m.mon&&m.act!=='die'){if(o.frz)m.frz=Math.max(m.frz|0,Math.min(m.boss?20:60,o.frz*.5));if(o.st&&!m.boss)m.stun=Math.max(m.stun|0,Math.min(30,o.st*6));if(o.brems||o.slow)m.slow=Math.max(m.slow|0,90)}return d}}
 // Trefferradius fuer die Helden-Attacken (MT[m.t].r): ein Eintrag fuer alle Monster, wie MT.knecht in arena_neu5.js
 if(typeof MT!=='undefined'&&!MT.mon)MT.mon={n:'Monster',r:9,h:30,k:'mon'};   // survival.js legt mon, mons, monb selbst an
 return{W,WEL,wellen,boss,step,schuss,ELD,LA,abst,geh,blick,ziel,zustand,fremd}})();
