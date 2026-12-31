// Fallen Thrones - SURVIVAL, Welt ATLANTIS: neue Angriffe fuer Riesenkrabbe, Blitzaal, Tiefseeritter und Haikrieger, dazu zwei neue Monster: SIRENE und KUGELFISCH. Spielregel, rechnet nur der Host
// =====================================================================================
// Haengt sich vor MON.step (survival_monster.js). Gilt nur mit Wv.srv (SURVIVAL, GEGENEINANDER, BURG): im 3 GEGEN 3 (arena_armee.js) kaempfen dieselben Arten wie bisher.
// Leben, Schaden und Tempo der alten Arten bleiben. Ausschalten: ?mobs=0 (alte Angriffe, die zwei neuen kommen nicht). Alle Zahlen sind gerechnete Startwerte, kein Balance-Test.
// Figuren: monster3d_atlantis.js. Effekte: effekte3d_atlantis.js. Gaeste sehen alles aus act, at, ma, aim und den Bodenzeichen im Schnappschuss.
const ATLANTIS=(()=>{
 if(typeof MON==='undefined'||!MON.innen)return null;
 let an=true;try{an=new URLSearchParams(location.search).get('mobs')!=='0'}catch(e){}
 const YS=1.25,{FERN,geht,boden,eben,sicht,nah,fern,schaden,alleZiele,slotVon,matt,bahn,richten,quelle,tempo,LA}=MON.innen,{abst,geh,blick,W}=MON,ev=o=>SURV.ev(o),R=Math.round,cos=Math.cos,sin=Math.sin,TAU=Math.PI*2;
 // ---------------------------------------------------------- ZAHLEN. fest: so viele Schritte vor dem Treffer steht das Zeichen still. Der langsamste Held geht rund .81 je Schritt
 const N={
  krabbe:{fest:28,wand:46},                                                          // Anlauf, Tempo und Schaden stehen in MON.W.krabbe.an
  aal:{reihe:16,ws:40,fest:22,v:1,t:165,br:7,dm:1.15,stun:8,aus:26},                          // Blitzstrahl: t Laenge, br halbe Breite
  ritter:{ab:128,min:30,ws:40,nach:9,ende:84,rad:18,ab0:32,je:34,n:3,dm:.95,push:3,stun:10,cd:230},   // drei Wassersaeulen hintereinander
  hai:{tauch:20,kreis:44,laenger:60,weit:62,v:3.3,lauer:38,flug:14,rad:23,dm:1.3,push:8,stun:20,matt:75},
  nixe:{auf:18,dauer:170,pause:190,zahl:3,kreis:118,leine:190,sp:1.3,dm:1.25},       // Lied: staerkt bis zu drei andere, solange sie singt
  kugler:{nah:56,ws:46,strahlen:6,weit:100,v:3.4,br:4,matt:80,cd:120}};
 Object.assign(W,{
  nixe:{n:'SIRENE',fig:'nixe',hp:110,dm:11,sp:.76,r:8,art:'saenger',reich:12,ws:26,wr:16,cd:120,geld:14,tot:30,schwer:false,abst:140,sv:2.8,fb:'#ff9ae0'},
  kugler:{n:'KUGELFISCH',fig:'kugler',hp:120,dm:18,sp:.84,r:9,art:'stachler',reich:12,ws:20,wr:12,cd:80,geld:9,tot:30,schwer:false}});
 FERN.saenger=1;                                                                     // zielt auch auf Bauten und Truppen, wenn die naeher sind
 if(an)MON.WEL[0].push({art:'kugler',ab:3,anteil:.09},{art:'nixe',ab:7,anteil:.045});   // die Zahl der Monster je Welle steht in survival_wellen.js und bleibt
 Object.assign(LA,{a_mton:75,a_mstrahl:18,a_mfontaene:40,a_mplatsch:26,a_mstachel:34});
 // ---------------------------------------------------------- HELFER (wie in survival_magma.js)
 const zeichen=(m,x,y,r,la,wa)=>{const q={t:'a_mwarn',x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,la,col:0,mz:1,mid:m.id,wa};Wv.proj.push(q);return q};
 const lege=(m,t,x,y,r,o)=>{const q=Object.assign({t,x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,col:0,mid:m.id,hs:[]},o);Wv.proj.push(q);return q};
 const grund=(m,x,y,r,dm,o,hs)=>{const z=K3D.hAt(x,y);GEFAHR='waechter';try{for(const p of alleZiele())if(!(hs&&hs.includes(p))&&Math.hypot(p.x-x,(p.y-y)*YS)<r+(p.bau?8:5)&&Math.abs((p.z||0)-z)<18){if(hs)hs.push(p);SURV.treffer(m,p,dm,o)}}finally{GEFAHR=''}};   // Schlag aus dem Boden: Seraphine schwebt darueber (passive.js)
 const frei=m=>{m.ma='';m.act='walk';m.at=0;m.rush=0};
 const zwickt=(m,t,d,K)=>{if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0};       // eigener Takt fuer den Nahkampf
 // GEGENEINANDER: nur die eigene Haelfte
 const seite=m=>Wv.du&&typeof SDUELL!=='undefined'&&SDUELL.halb?SDUELL.halb(m):0;
 // H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al: die ganze Herde vorher merken (fuer die Sirene)
 let HERDE=[];if(typeof H3!=='undefined'&&H3.world){const w0=H3.world;H3.world=function(){HERDE=typeof Wv!=='undefined'&&Wv&&Wv.srv?Wv.al:[];return w0.apply(this,arguments)}}
 const EIG={};
 // ---------------------------------------------------------- RIESENKRABBE: seitlicher Anlauf auf einer Linie, die man vorher sieht. Rennt sie gegen eine Wand, liegt sie kurz hilflos da (a3, mehr Schaden)
 EIG.krabbe=(m,t,d,K)=>{const A=K.an;
  if(m.ma==='anlauf'){m.act='idle';if(m.at<A.ws-N.krabbe.fest)richten(m,t,A);if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.st=A.t;m.hs=[];m.li=null;ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){const v=A.v*(m.slow>0?.6:1),nx=m.x+m.sx*v,ny=m.y+m.sy*v/YS;m.act='walk';
   if(--m.st<=0||!geht(nx,ny,m.z||0)){if(m.st>0){ev({k:'shake',v:3});ev({k:'puff',x:m.x,y:m.y-6,c:'#c8b090',n:10});ev({k:'sfx',s:'heavy'});matt(m,A,N.krabbe.wand);return}frei(m);m.act='idle';m.cd=A.cd;m.ruhe=26;return}
   m.x=nx;m.y=ny;boden(m);if(Wv.frame%3===0)ev({k:'dust',x:m.x,y:m.y,d:m.sx>0?-1:1});
   for(const p of SURV.helden())if(!m.hs.includes(p.slot)&&abst(m,p)<m.r+12&&Math.abs((p.z||0)-(m.z||0))<17){m.hs.push(p.slot);SURV.treffer(m,p,schaden(m)*1.25,{push:A.push,stun:A.stun})}return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=m.mt)frei(m);return}
  if(m.ruhe>0){m.ruhe--;m.act='idle';return}
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){linie(m,t,A);ev({k:'sfx',s:'heavy'});return}
  zwickt(m,t,d,K)};
 // Beginn eines Anlaufs: Linie am Boden (a_mlinie), Richtung in sx,sy. Mitspieler weichen ihr aus
 function linie(m,t,A){m.ma='anlauf';m.act='idle';m.at=0;m.rush=1;m.li={t:'a_mlinie',x:m.x,y:m.y,vx:0,vy:0,r:A.ws,o:slotVon(t),age:0,z:m.z||0,mid:m.id};richten(m,t,A);Wv.proj.push(m.li)}
 // ---------------------------------------------------------- BLITZAAL: richtet sich auf, laedt vom Schwanz bis zum Kopf, dann ein Blitzstrahl die Linie entlang. Trifft alle darauf einmal
 EIG.aal=(m,t,d,K)=>{const A=N.aal;
  if(m.ma==='anlauf'){m.act='idle';if(m.at<A.ws-A.fest)richten(m,t,A);if(m.at>=A.ws){const vx=m.li?m.li.vx:m.sx*A.t,vy=m.li?m.li.vy:m.sy*A.t/YS,l=Math.hypot(vx,vy*YS)||1,dm=schaden(m)*A.dm;
    for(const p of alleZiele()){const X=p.x-m.x,Y=(p.y-m.y)*YS,s=X*m.sx+Y*m.sy,n=Math.abs(X*m.sy-Y*m.sx);if(s>-4&&s<l+6&&n<A.br+(p.bau?9:5)&&Math.abs((p.z||0)-(m.z||0))<20)SURV.treffer(m,p,dm,{push:1.5,stun:A.stun})}
    lege(m,'a_mstrahl',m.x,m.y,A.br,{vx,vy});ev({k:'sfx',s:'zap'});ev({k:'shake',v:2});m.ma='a2';m.at=0;m.li=null}return}
  if(m.ma==='a2'){m.act='idle';if(m.at>=A.aus){frei(m);m.cd=K.cd}return}
  if(m.cd<=0&&d>K.abst-30&&d<=K.abst+24&&eben(m,t)&&sicht(m,t)&&!HERDE.some(a=>a!==m&&a.art==='aal'&&a.ma==='anlauf'&&a.at<A.reihe)){linie(m,t,A);ev({k:'spark',x:m.x,y:m.y-14,c:'#e8ff60'});return}
  const c=m.cd;m.cd=Math.max(1,c);fern(m,t,d,K);m.cd=c};                              // laufen und Abstand halten wie bisher
 // ---------------------------------------------------------- TIEFSEERITTER: rammt den Dreizack in den Boden (a1), drei Wassersaeulen brechen nacheinander vor ihm auf. Nah dran sticht er wie bisher
 EIG.ritter=(m,t,d,K)=>{const A=N.ritter;
  if(m.ma==='a1'){m.act='idle';const L=m.sl||[];for(let i=0;i<L.length;i++)if(m.at===A.ws+i*A.nach){const[x,y]=L[i];grund(m,x,y,A.rad,schaden(m)*A.dm,{push:A.push,stun:A.stun},m.hs);lege(m,'a_mfontaene',x,y,A.rad);ev({k:'shake',v:i?2:4});ev({k:'sfx',s:i?'magic':'heavy'})}
   if(m.at>=A.ende){frei(m);m.cd=A.cd;m.sl=null}return}
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){blick(m,t.x,t.y);const c=cos(m.aim),s=sin(m.aim),l=bahn(m,c,s,A.ab0+(A.n-1)*A.je);m.sl=[];m.hs=[];
    for(let i=0;i<A.n;i++){const w=A.ab0+i*A.je;if(i&&w>l+6)break;m.sl.push([m.x+c*w,m.y+s*w/YS]);zeichen(m,m.x+c*w,m.y+s*w/YS,A.rad,A.ws+i*A.nach,'a1')}
    m.ma='a1';m.act='idle';m.at=0;m.rush=1;ev({k:'sfx',s:'roar'});return}
  zwickt(m,t,d,K)};
 // ---------------------------------------------------------- HAIKRIEGER: taucht ab (a1), nur die Flosse kreist um das Ziel (sturm, unverwundbar), lauert am Kreis, springt heraus (a2). Danach erschoepft (a3): kein Block, mehr Schaden
 // m.tau: 1 = unter Wasser. m.ld: Schritte bis zum Sprung
 EIG.hai=(m,t,d,K)=>{const A=N.hai,rad=A.rad+(m.r-K.r);
  if(m.ma==='a1'){m.act='idle';if(m.at>=A.tauch){m.ma='sturm';m.act='walk';m.at=0;m.tau=1;m.ld=0;m.wi=Math.atan2((m.y-t.y)*YS,m.x-t.x);m.dr=m.id%2?1:-1;m.sx=cos(m.aim||0);m.sy=sin(m.aim||0)}return}
  if(m.ma==='sturm'){m.act='walk';m.tau=1;
   if(m.ld>0){m.ld--;const X=m.zx-m.x,Y=(m.zy-m.y)*YS,l=Math.hypot(X,Y);if(l>44)schwimm(m,X/l,Y/l,2);else blick(m,m.zx,m.zy);
    if(m.ld<=0){m.ma='a2';m.act='walk';m.at=0;m.tau=0;m.st=A.flug;m.wx=(m.zx-m.x)/A.flug;m.wy=(m.zy-m.y)/A.flug;blick(m,m.zx,m.zy);ev({k:'sfx',s:'dash'});lege(m,'a_mplatsch',m.x,m.y,20)}return}
   m.wi+=m.dr*A.v/A.weit*(m.slow>0?.6:1);const X=t.x+cos(m.wi)*A.weit-m.x,Y=(t.y-m.y)*YS+sin(m.wi)*A.weit,l=Math.hypot(X,Y)||1;let fest=0;
   if(l>2&&!schwimm(m,X/l,Y/l,Math.min(l,A.v*1.15*(m.slow>0?.6:1)))){m.dr=-m.dr;m.fw=(m.fw|0)+1;fest=m.fw>5}
   const P=m.at>=A.kreis||fest?landung(m,t):null;
   if(!P&&m.at>=A.kreis+A.laenger){m.fw=0;m.tau=0;frei(m);m.cd=90;lege(m,'a_mplatsch',m.x,m.y,22);return}          // findet keine freie Bahn: taucht auf, wo er gerade schwimmt
   if(P){m.fw=0;m.zx=P[0];m.zy=P[1];m.ld=A.lauer+(m.r>K.r?8:0);zeichen(m,m.zx,m.zy,rad,m.ld+A.flug,'sturm a2');ev({k:'sfx',s:'roar'})}return}
  if(m.ma==='a2'){m.act='walk';if(m.st>0){m.st--;const nx=m.x+m.wx,ny=m.y+m.wy;if(K3D.hAt(nx,ny)-(m.z||0)<=8&&SURV.frei(nx,ny,m.z||0)){m.x=nx;m.y=ny;boden(m)}}
   if(m.st<=0){grund(m,m.zx,m.zy,rad,schaden(m)*A.dm,{push:A.push,stun:A.stun});lege(m,'a_mplatsch',m.zx,m.zy,rad,{col:1});ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'});matt(m,K.an,A.matt)}return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=m.mt)frei(m);return}
  if(m.act!=='attack'&&m.cd<=0&&d<K.an.ab&&d>K.an.min&&eben(m,t)&&sicht(m,t)){m.ma='a1';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);lege(m,'a_mplatsch',m.x,m.y,22);ev({k:'sfx',s:'s_blasen'});return}
  zwickt(m,t,d,K)};
 const schwimm=(m,ux,uy,v)=>{const nx=m.x+ux*v,ny=m.y+uy*v/YS;m.sx=ux;m.sy=uy;if(!geht(nx,ny,m.z||0))return false;m.x=nx;m.y=ny;boden(m);m.aim=Math.atan2(uy,ux);m.f=ux>=0?1:-1;return true};
 // Wo er landet: genau beim Ziel, vor einem Bau an dessen Rand. Nur, wenn der ganze Weg dorthin frei ist (keine Mauer, Kiste, Kante). So liegt der Kreis immer dort, wo er wirklich trifft
 function landung(m,t){const X=t.x-m.x,Y=(t.y-m.y)*YS,L=Math.hypot(X,Y);if(L<1)return null;const ux=X/L,uy=Y/L,S=Math.max(0,L-(t.bau?(t.r||14)+m.r:0));let x=m.x,y=m.y,z=m.z||0,l=0;
  while(l<S){const w=Math.min(6,S-l),nx=x+ux*w,ny=y+uy*w/YS;if(!geht(nx,ny,z))break;x=nx;y=ny;z=K3D.hAt(x,y);l+=w}return S-l<=9?[x,y]:null}
 if(an)W.hai.taucht='sturm';                                                         // solange zielt niemand auf ihn (survival_tauchen.js)
 {const z0=W.hai.zu;W.hai.zu=m=>!!m.tau&&m.ma==='sturm'||!!z0&&z0(m)}
 // ---------------------------------------------------------- SIRENE: bleibt hinten und singt im Stehen (a2). Bis zu drei andere werden schneller und schlagen haerter, solange sie singt. Tod, Betaeubung und Frost beenden das Lied sofort
 // Bosse, Mini-Bosse und andere Sirenen staerkt sie nicht, zwei Lieder zaehlen nicht doppelt. a_mlied = Band von ihr zum gestaerkten Monster (steht im Schnappschuss)
 const taugt=(m,a,w)=>a&&a.mon&&a!==m&&a.art!=='nixe'&&!a.boss&&!a.mini&&a.hp>0&&a.act!=='die'&&a.act!=='rise'&&abst(m,a)<w&&seite(a)===seite(m);
 function waehle(m,n){const L=[];for(const a of HERDE)if(taugt(m,a,N.nixe.kreis)&&!(a.lied>Wv.frame)&&!(m.ch||[]).includes(a))L.push(a);return L.sort((a,b)=>abst(m,a)-abst(m,b)).slice(0,n)}
 EIG.nixe=(m,t,d,K)=>{const A=N.nixe;if(m.rz===undefined)m.rz=70;if(m.rz>0)m.rz--;
  if(m.ma==='a2'){m.act='idle';m.ch=(m.ch||[]).filter(a=>taugt(m,a,A.leine));if(m.ch.length<A.zahl&&m.at%30===15)m.ch.push(...waehle(m,A.zahl-m.ch.length));
   if(m.at>=A.auf)for(const a of m.ch){a.lied=Wv.frame+3;if(!a.lb||a.lb.dead||a.lb.mid!==m.id)a.lb=lege(m,'a_mlied',a.x,a.y,a.r,{za:a.id,vx:m.x-a.x,vy:m.y-a.y})}
   if(m.at>=A.dauer||!m.ch.length&&m.at>A.auf){frei(m);m.ch=null;m.rz=A.pause;m.cd=Math.max(m.cd,40)}return}
  if(m.rz<=0&&m.act!=='attack'){m.ch=null;const L=waehle(m,A.zahl);if(L.length){m.ch=L;m.ma='a2';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);ev({k:'ring',x:m.x,y:m.y,r:30,c:'#ff9ae0'});ev({k:'sfx',s:'magic'});return}m.rz=20}
  fern(m,t,d,K)};
 W.nixe.wurf=(m,t,d)=>{const K=W.nixe,vx=clamp(t.x-(m.px??t.x),-2,2),vy=clamp(t.y-(m.py??t.y),-2,2),T=Math.min(26,d/K.sv),dx=t.x+vx*T-m.x,dy=(t.y+vy*T-m.y)*YS,L=Math.hypot(dx,dy)||1;
  MON.schuss(m,{t:'a_mton',x:m.x+dx/L*9,y:m.y+dy/L*9/YS,z:(m.z||0)+10,vx:dx/L*K.sv,vy:dy/L*K.sv/YS,dmg:schaden(m),r:7,o:slotVon(t),mon:m.id,age:0,hs:[]})};
 // ---------------------------------------------------------- KUGELFISCH: kommt nah heran, blaeht sich auf (a1, sechs Pfeile am Boden), schiesst Stacheln in alle Pfeilrichtungen (a2). Zwischen den Pfeilen ist es sicher. Danach klein und schlapp (a3, mehr Schaden)
 EIG.kugler=(m,t,d,K)=>{const A=N.kugler;
  if(m.ma==='a1'){m.act='idle';if(m.at>=A.ws){const q=m.stern||{vx:100,vy:0},w=Math.atan2(q.vy,q.vx),len=[];for(let i=0;i<A.strahlen;i++){const a=w+i/A.strahlen*TAU;len.push(bahn(m,cos(a),sin(a),A.weit))}
    lege(m,'a_mstachel',m.x,m.y,A.weit,{vx:q.vx,vy:q.vy,len,dmg:schaden(m)});if(m.stern)m.stern.dead=true;m.stern=null;m.ma='a2';m.at=0;ev({k:'sfx',s:'heavy'});ev({k:'shake',v:3})}return}
  if(m.ma==='a2'){m.act='idle';if(m.at>=12)matt(m,A,A.matt);return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=m.mt)frei(m);return}
  if(m.cd<=0&&d<A.nah+(t.bau?14:0)&&eben(m,t)&&sicht(m,t)){m.ma='a1';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);m.stern=lege(m,'a_mstern',m.x,m.y,A.weit,{vx:R(cos(m.aim)*1000)/10,vy:R(sin(m.aim)*1000)/10});ev({k:'sfx',s:'s_blasen'});return}
  if(d>A.nah-14||!eben(m,t)){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}};
 // ---------------------------------------------------------- SCHRITT: Ablauf wie MON.step, nur mit den Angriffen von hier
 const abbruch=m=>{if(!m.ma)return;const K=W[m.art];m.cd=Math.max(m.cd,K.an?K.an.cd*.5:70);if(m.art==='nixe'){m.rz=Math.max(m.rz|0,110);m.ch=null}m.li=m.sl=m.stern=null;m.tau=0;m.ld=0;frei(m)};
 function schritt(m,V){if(m.act==='die'||m.sf===V.frame)return;m.sf=V.frame;const K=W[m.art];if(m.act==='rise'){if(m.at>=30){m.act='walk';m.at=0}return}
  if(m.cd>0&&!MON.fremd())m.cd--;if(MON.zustand(m))return;
  if(m.lf!==undefined&&V.frame-m.lf>1)abbruch(m);m.lf=V.frame;                        // war betaeubt oder eingefroren: der Angriff ist vorbei
  const t=MON.ziel(m);if(!t){abbruch(m);m.act='idle';m.rush=0;return}
  EIG[m.art](m,t,abst(m,t),K);if(m.blk>40){m.blk=0;m.wp=null;m.wpf=0}}
 {const s0=MON.step;MON.step=function(m,V){if(!V||!V.srv||!m||m.boss||m.act==='die')return s0.apply(this,arguments);
   const L=m.lied>V.frame;let sp,dm;if(L){schaden(m);sp=m.sp;dm=m.dm;m.sp*=N.nixe.sp;m.dm*=N.nixe.dm}                                  // schaden() vorher: merkt sich den Elite-Faktor mit den echten Werten
   try{return EIG[m.art]&&(an||m.art==='nixe'||m.art==='kugler')?schritt(m,V):s0.apply(this,arguments)}finally{if(L){m.sp=sp;m.dm=dm}}}}

 // ============================================================ GESCHOSSE UND BODENZEICHEN. UPD rechnet nur der Host, BILD ist die flache Tafel fuer den Notfall (in 3D zeichnet effekte3d_atlantis.js)
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,wer=id=>Wv.al.find(a=>a.id===id),lebt=(q,ma)=>{const m=wer(q.mid);return m&&m.hp>0&&m.act!=='die'&&!(m.stun>0)&&!(m.frz>0)&&m.ma===ma?m:null};
  UPD.a_mton=(q,o,k)=>{if(k>LA.a_mton){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const c='#ff9ae0';if(K3D.solid(q.x,q.y)||K3D.hAt(q.x,q.y)>(q.z||0)+6){q.dead=true;ev({k:'spark',x:q.x,y:q.y-10,c});return}
   for(const p of alleZiele())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+(p.bau?14:8)&&Math.abs((p.z||0)-(q.z||0)+8)<22){SURV.treffer(quelle(q),p,q.dmg,{push:1.5});ev({k:'spark',x:q.x,y:q.y-12,c});q.dead=true;return}};
  for(const t of['a_mstrahl','a_mfontaene','a_mplatsch'])UPD[t]=(q,o,k)=>{if(k>=LA[t])q.dead=true};
  UPD.a_mlied=q=>{const m=lebt(q,'a2'),a=m&&wer(q.za);if(!a||a.act==='die'||!(a.lied>=Wv.frame-2)){q.dead=true;return}q.x=a.x;q.y=a.y;q.vx=m.x-a.x;q.vy=m.y-a.y};
  UPD.a_mstern=q=>{if(!lebt(q,'a1'))q.dead=true};
  // Stacheln: vx,vy = erste Richtung (mal 100), die anderen gleichmaessig herum. len = Weg je Stachel bis zur Wand. Jeder wird hoechstens einmal getroffen
  UPD.a_mstachel=(q,o,k)=>{const A=N.kugler,n=A.strahlen,w=Math.atan2(q.vy,q.vx),l1=k*A.v+8,l0=l1-A.v-7;if(l1>q.r+10||k>=LA.a_mstachel){q.dead=true;return}
   for(const p of alleZiele()){if(q.hs.includes(p)||Math.abs((p.z||0)-K3D.hAt(q.x,q.y))>19)continue;const X=p.x-q.x,Y=(p.y-q.y)*YS,l=Math.hypot(X,Y);if(l<l0-4||l>l1+4)continue;const g=((Math.atan2(Y,X)-w)/TAU*n%n+n)%n,i=R(g)%n,a=(g-R(g))/n*TAU;
    if(Math.abs(l*sin(a))<A.br+(p.bau?12:4)&&l<q.len[i]+8){q.hs.push(p);SURV.treffer(quelle(q),p,q.dmg,{push:3,stun:6})}}};
  const strich=(q,vx,vy,b,c,a)=>{ctx.save();ctx.lineCap='round';ctx.strokeStyle=c;ctx.globalAlpha=a;ctx.lineWidth=b;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+vx,q.y+vy);ctx.stroke();ctx.restore()},
   strahlen=(q,f)=>{const w=Math.atan2(q.vy,q.vx),n=N.kugler.strahlen;for(let i=0;i<n;i++)f(cos(w+i/n*TAU),sin(w+i/n*TAU)/YS)};
  BILD.a_mton={B:0,H:[16,16,34,8],h:q=>{const y=q.y-16;circ(ctx,q.x,y,6.4,OUT);circ(ctx,q.x,y,5,'#ff9ae0');circ(ctx,q.x-1.6,y-1.6,1.8,'#fff0fa')}};
  BILD.a_mstrahl={B:q=>Math.hypot(q.vx,q.vy)+20,H:null,b:(q,k)=>{const a=1-k/LA.a_mstrahl;strich(q,q.vx,q.vy,12,'#6af4ff',.6*a);strich(q,q.vx,q.vy,5,'#ffffff',a)}};
  BILD.a_mfontaene={B:q=>q.r+4,H:null,b:(q,k)=>oval(q.x,q.y,q.r*(.6+.4*Math.min(1,k/8)),'#5ac8f0','#e8fbff',.6*(1-k/LA.a_mfontaene),2.5)};
  BILD.a_mplatsch={B:q=>q.r*1.3+4,H:null,b:(q,k)=>{const u=Math.min(1,k/LA.a_mplatsch);oval(q.x,q.y,q.r*(.4+.8*u),null,'#c8f4ff',.9*(1-u),4*(1-u)+1)}};
  BILD.a_mlied={B:q=>Math.max(q.r+6,Math.hypot(q.vx,q.vy)+8),H:null,b:(q,k)=>{oval(q.x,q.y,q.r+5,null,'#ff7ad8',.7+.2*sin(k*.2),2.5);strich(q,q.vx,q.vy,3,'#ff9ae0',.6)}};
  BILD.a_mstern={B:q=>q.r+6,H:null,b:(q,k)=>strahlen(q,(c,s)=>strich(q,c*q.r,s*q.r,8,'#ff3a28',.3+.3*Math.min(1,k/N.kugler.ws)))};
  BILD.a_mstachel={B:q=>q.r+10,H:null,b:(q,k)=>strahlen(q,(c,s)=>{const l=k*N.kugler.v;ctx.save();ctx.strokeStyle='#ffe9a0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q.x+c*l,q.y+s*l-8);ctx.lineTo(q.x+c*(l+9),q.y+s*(l+9)-8);ctx.stroke();ctx.restore()})}}
 // ---------------------------------------------------------- KLANG, sobald survival_ton.js da ist
 if(typeof startArena==='function'){const s0=startArena;startArena=function(...a){if(typeof STON!=='undefined'&&STON.ART&&!STON.ART.nixe)Object.assign(STON.ART,{nixe:{auf:'s_ruf',hol:null,tot:'s_tgift'},kugler:{auf:'s_blasen',hol:null,tot:'s_tgift'}});return s0(...a)}}
 return{an,N,EIG,LA,ARTEN:['nixe','kugler']}})();
