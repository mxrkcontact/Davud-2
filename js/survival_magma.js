// Fallen Thrones - SURVIVAL, Welt MAGMA: Zahlen und Verhalten der zehn Magma-Monster, Mini-Bosse (Obsidianritter, Gluthenker) und Boss VULKANTITAN. Spielregel, rechnet nur der Host
// =====================================================================================
// Haengt sich in survival_monster.js ein (MON.innen, MON.W, MON.WEL[1], MON.BW, MON.MW) und in survival_bosse.js (K.eigen). Atlantis bleibt unveraendert. Figuren: monster3d_magma.js. Effekte in 3D: effekte3d_magma.js.
// Alle Zahlen sind gerechnete Startwerte fuer Welle 1, angelehnt an die Monster der Welt Atlantis. Kein Balance-Test. Mehr Leben gegen den Dauerangriff: survival_dauer.js.
// Bodenzeichen und Geschosse (a_m...) stehen mit t,x,y,vx,vy,age,r,col im Schnappschuss, Laufzeiten sind fest je Art (LA), darum sehen Gaeste dasselbe.
const MAGMA=(()=>{
 if(typeof MON==='undefined'||!MON.innen)return null;
 const YS=1.25,{NEU,FERN,geht,boden,eben,sicht,nah,fern,tempo,schaden,alleZiele,slotVon,matt,quelle,LA}=MON.innen,{abst,geh,blick}=MON,ev=o=>SURV.ev(o),R=Math.round,TAU=Math.PI*2;
 // ---------------------------------------------------------- ZAHLEN. Felder wie in survival_monster.js. elite: zaehlt als grosses Elite-Monster (hoechstens 1 + n/5 je Welle)
 const W={
  glutling:{n:'GLUTLING',fig:'glutling',hp:30,dm:7,sp:1.5,r:6,art:'laeufer',reich:9,ws:8,wr:11,cd:30,geld:2,tot:26,schwer:false,gruppe:[4,6]},
  schlacker:{n:'SCHLACKER',fig:'schlacker',hp:95,dm:14,sp:.9,r:8,art:'laeufer',reich:15,ws:16,wr:14,cd:60,geld:6,tot:30,schwer:false},
  kettenhund:{n:'KETTENHUND',fig:'kettenhund',hp:140,dm:20,sp:1.05,r:10,art:'springer',reich:12,ws:14,wr:13,cd:66,geld:9,tot:30,schwer:false,an:{ab:150,min:0,ws:26,cd:180,rad:24,push:4,stun:14}},
  schamane:{n:'FLAMMENSCHAMANE',fig:'schamane',hp:66,dm:15,sp:.86,r:8,art:'flamme',reich:12,ws:24,wr:18,cd:104,geld:9,tot:30,schwer:false,abst:122,sv:3.3,fb:'#ffb040',saeule:330,rad:24},
  golem:{n:'MAGMAGOLEM',fig:'golem',hp:320,dm:30,sp:.5,r:13,art:'stampfer',reich:20,ws:32,wr:24,cd:92,geld:18,tot:30,schwer:true,push:6,rad:32,bau:1.6},
  blaeher:{n:'LAVABLASE',fig:'blaeher',hp:62,dm:34,sp:.92,r:8,art:'platzer',reich:10,ws:14,wr:12,cd:60,geld:5,tot:22,schwer:false,rad:36,bau:1.8,zuend:40},
  lavawurm:{n:'LAVAWURM',fig:'lavawurm',hp:150,dm:22,sp:.95,r:10,art:'graeber',reich:16,ws:22,wr:16,cd:70,geld:12,tot:30,schwer:false,sv:3.1,fb:'#ffb040',rad:25,oben:150},
  glutpriester:{n:'GLUTPRIESTER',fig:'glutpriester',hp:130,dm:11,sp:.78,r:8,art:'priester',reich:12,ws:26,wr:16,cd:120,geld:14,tot:30,schwer:false,abst:138,sv:2.9,fb:'#5affc8',heil:.12,kreis:92,pause:210},
  obsidian:{n:'OBSIDIANRITTER',fig:'obsidian',hp:450,dm:32,sp:.56,r:13,art:'wache',reich:22,ws:24,wr:16,cd:90,geld:26,tot:30,schwer:true,push:5,block:.22,bau:1.5,an:{ab:150,min:46,v:4.1,t:40,ws:46,push:9,stun:30,cd:380}},
  henker:{n:'GLUTHENKER',fig:'henker',hp:420,dm:32,sp:.64,r:13,art:'wirbler',elite:1,reich:24,ws:24,wr:18,cd:86,geld:26,tot:30,schwer:true,push:5,bau:1.4,an:{ab:120,min:0,ws:40,t:90,cd:330,rad:36,push:3,stun:0}},
  titan:{n:'VULKANTITAN',fig:'titan',hp:3500,dm:42,sp:.4,r:30,art:'boss',reich:30,ws:40,wr:24,cd:66,gold:80,tot:100,schwer:true,boss:true}};
 Object.assign(MON.W,W);
 MON.WEL[1]=[{art:'schlacker',ab:1,anteil:.34},{art:'glutling',ab:1,anteil:.1},{art:'kettenhund',ab:2,anteil:.15},{art:'schamane',ab:2,anteil:.12},{art:'blaeher',ab:3,anteil:.1},{art:'golem',ab:4,anteil:.08},{art:'lavawurm',ab:4,anteil:.09},{art:'obsidian',ab:4,anteil:.035},{art:'glutpriester',ab:5,anteil:.05},{art:'henker',ab:6,anteil:.035}];
 MON.BW[1]='titan';MON.MW[1]=['obsidian','henker'];
 // Laufzeiten fest je Art
 Object.assign(LA,{a_mfeuer:75,a_mlava:150,a_msaeule:46,a_mriss:120,a_mheil:70,a_mwelle:26,a_mschneise:96});
 // ---------------------------------------------------------- HELFER
 const zeichen=(m,x,y,r,la,wa)=>{const q={t:'a_mwarn',x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,la,col:0,mz:1,mid:m.id,wa};Wv.proj.push(q);return q};   // Warnkreis, gehoert zur Haltung wa und verschwindet mit ihr
 const lege=(m,t,x,y,r,o)=>{const q=Object.assign({t,x,y,vx:0,vy:0,r,o:slotVon(m.ziel),age:0,col:0,mid:m.id,hs:[]},o);Wv.proj.push(q);return q};
 const kreis=(m,x,y,r,dm,o,bau=1)=>{const z=K3D.hAt(x,y);let n=0;for(const p of alleZiele())if(Math.hypot(p.x-x,(p.y-y)*YS)<r+(p.bau?8:5)&&Math.abs((p.z||0)-z)<18){SURV.treffer(m,p,dm*(p.bau?bau:1),o);n++}return n};
 const grund=(...a)=>{GEFAHR='waechter';try{return kreis(...a)}finally{GEFAHR=''}};   // angesagter Schlag aus dem Boden: Seraphine schwebt darueber (passive.js)
 // H3.world stellt waehrend updAllies nur den einen Eintrag in Wv.al, darum merkt sich HERDE vorher die ganze Liste (fuer den Priester)
 let HERDE=[];if(typeof H3!=='undefined'&&H3.world){const w0=H3.world;H3.world=function(){HERDE=typeof Wv!=='undefined'&&Wv&&Wv.srv&&Wv.srv.w===1?Wv.al:[];return w0.apply(this,arguments)}}
 const frei=m=>{m.ma='';m.act='walk';m.at=0;m.rush=0};
 // Feuerkugel, gerade mit etwas Vorhalten. col 1 = kalte Flamme des Priesters. mon gesetzt: Mitspieler weichen aus
 const feuer=(m,t,d,K,col,f=1,hoch=10)=>{const vx=clamp(t.x-(m.px??t.x),-2,2),vy=clamp(t.y-(m.py??t.y),-2,2),T=Math.min(26,d/K.sv),dx=t.x+vx*T-m.x,dy=(t.y+vy*T-m.y)*YS,L=Math.hypot(dx,dy)||1;
  MON.schuss(m,{t:'a_mfeuer',x:m.x+dx/L*9,y:m.y+dy/L*9/YS,z:(m.z||0)+hoch,vx:dx/L*K.sv,vy:dy/L*K.sv/YS,dmg:schaden(m)*f,r:7,col,o:slotVon(t),mon:m.id,age:0,hs:[]})};
 W.schamane.wurf=(m,t,d)=>feuer(m,t,d,W.schamane,0);W.glutpriester.wurf=(m,t,d)=>feuer(m,t,d,W.glutpriester,1);
 FERN.flamme=FERN.priester=1;   // zielen auch auf Bauten und Truppen, wenn die naeher sind
 // ---------------------------------------------------------- KETTENHUND: duckt sich (anlauf, Ziel steht die letzten 12 Schritte fest, Kreis am Landepunkt), springt (sturm), reisst alles im Kreis um
 function springer(m,t,d,K){const A=K.an;
  if(m.ma==='anlauf'){if(m.at===A.ws-14){let x=t.x,y=t.y;const dx=x-m.x,dy=(y-m.y)*YS,L=Math.hypot(dx,dy)||1,l=Math.min(L-6,A.ab);let g=0,X=m.x,Y=m.y,z=m.z||0;while(g<l){const nx=X+dx/L*8,ny=Y+dy/L*8/YS;if(!geht(nx,ny,z))break;X=nx;Y=ny;z=K3D.hAt(X,Y);g+=8}
     m.zx=X;m.zy=Y;m.st=clamp(R(g/6.4),9,26);blick(m,t.x,t.y);zeichen(m,X,Y,A.rad,14+m.st,'anlauf sturm')}
    if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.sx=(m.zx-m.x)/m.st;m.sy=(m.zy-m.y)/m.st;ev({k:'sfx',s:'dash'});ev({k:'dust',x:m.x,y:m.y,d:-m.f})}return}
  if(m.ma==='sturm'){m.act='walk';const nx=m.x+m.sx,ny=m.y+m.sy,z=K3D.hAt(nx,ny);if(z-(m.z||0)<=8&&SURV.frei(nx,ny,m.z||0)){m.x=nx;m.y=ny;boden(m)}
   if(--m.st<=0){kreis(m,m.x,m.y,A.rad,schaden(m)*1.2,{push:A.push,stun:A.stun});ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'dust',x:m.x,y:m.y,d:-1});ev({k:'sfx',s:'heavy'});ev({k:'shake',v:2});frei(m);m.act='idle';m.cd=A.cd;m.ruhe=24}return}
  if(m.ruhe>0){m.ruhe--;m.act='idle';return}
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&d>A.min&&eben(m,t)&&sicht(m,t)){m.ma='anlauf';m.act='idle';m.at=0;m.rush=1;m.zx=t.x;m.zy=t.y;blick(m,t.x,t.y);ev({k:'sfx',s:'roar'});return}
  if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0}
 // ---------------------------------------------------------- FLAMMENSCHAMANE: Feuerkugeln aus der Ferne, ab und zu eine Feuersaeule unter dem Ziel (a2, 44 Schritte Vorwarnung)
 function flamme(m,t,d,K){if(m.rz===undefined)m.rz=K.saeule*(.4+(m.id%5)*.1)|0;if(m.rz>0)m.rz--;
  if(m.ma==='a2'){m.act='idle';if(m.at===44&&m.li){const{x,y}=m.li;grund(m,x,y,K.rad,schaden(m)*1.5,{push:3,stun:10},1.2);lege(m,'a_msaeule',x,y,K.rad);ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'})}if(m.at>=60){frei(m);m.li=null;m.cd=Math.max(m.cd,50)}return}
  if(m.rz<=0&&m.act!=='attack'&&d<K.abst+70&&sicht(m,t)){m.ma='a2';m.act='idle';m.at=0;m.rush=1;m.rz=K.saeule;blick(m,t.x,t.y);const f=16,x=t.x+clamp(t.x-(m.px??t.x),-1.6,1.6)*f,y=t.y+clamp(t.y-(m.py??t.y),-1.6,1.6)*f,ok=!K3D.solid(x,y);m.li={x:ok?x:t.x,y:ok?y:t.y};zeichen(m,m.li.x,m.li.y,K.rad,44,'a2');ev({k:'sfx',s:'magic'});return}
  fern(m,t,d,K)}
 // ---------------------------------------------------------- MAGMAGOLEM: beide Faeuste in den Boden, der Kreis vor ihm ist 32 Schritte vorher zu sehen
 function stampfer(m,t,d,K){const n=m.r+K.reich+9;
  if(m.act==='attack'){if(m.at===K.ws&&m.li){grund(m,m.li.x,m.li.y,K.rad,schaden(m),{push:K.push,stun:12},K.bau);ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'});lege(m,'a_mwelle',m.li.x,m.li.y,K.rad)}
   if(m.at>=K.ws+K.wr){frei(m);m.li=null;m.cd=K.cd}return}
  if(m.cd<=0&&d<n&&eben(m,t)){m.act='attack';m.at=0;m.rush=1;blick(m,t.x,t.y);const l=Math.min(d,m.r+14);m.li={x:m.x+Math.cos(m.aim)*l,y:m.y+Math.sin(m.aim)*l/YS};zeichen(m,m.li.x,m.li.y,K.rad,K.ws,'attack');return}
  if(d>n-6||!eben(m,t)){geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 // ---------------------------------------------------------- LAVABLASE: rennt an, blaeht sich auf (wut), platzt und laesst eine Lavapfuetze liegen. Wer sie vorher erlegt oder betaeubt, verhindert es
 function platzer(m,t,d,K){
  if(m.ma==='wut'){m.act='idle';if(m.at>=K.zuend){const x=m.x,y=m.y;kreis(m,x,y,K.rad,schaden(m),{push:6,stun:12},K.bau);lege(m,'a_mlava',x,y,26,{dmg:schaden(m)*.2});lege(m,'a_mwelle',x,y,K.rad,{col:1});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'});m.ma='';m.hp=0;m.act='die';m.at=0}return}
  if(d<m.r+(t.r||9)+13&&eben(m,t)){m.ma='wut';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);zeichen(m,m.x,m.y,K.rad,K.zuend,'wut');ev({k:'sfx',s:'heavy'});return}
  geh(m,t.x,t.y,tempo(m));m.act='walk';m.rush=0}
 // ---------------------------------------------------------- LAVAWURM: taucht ab (a1), wuehlt sich unverwundbar zum Ziel (sturm, nur der Huegel ist zu sehen), Kreis am Boden, bricht heraus (a2), bleibt oben und ist verwundbar
 // m.wo: Phase unter der Erde. 0 unterwegs, >0 Schritte bis zum Ausbruch. m.ob: Schritte, die er noch oben bleibt
 function graeber(m,t,d,K){if(m.ob===undefined)m.ob=20;
  if(m.ma==='a1'){m.act='idle';if(m.at>=20){m.ma='sturm';m.act='walk';m.at=0;m.wo=0;m.wpf=0}return}
  if(m.ma==='sturm'){m.act='walk';
   if(m.wo>0){if(--m.wo<=0){m.ma='a2';m.act='idle';m.at=0;m.rush=1;grund(m,m.x,m.y,K.rad,schaden(m)*1.3,{push:5,stun:18},1.3);ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'});lege(m,'a_mwelle',m.x,m.y,K.rad,{col:1})}return}
   if(d<10&&eben(m,t)||m.at>=170){m.wo=30;zeichen(m,m.x,m.y,K.rad,30,'sturm');ev({k:'sfx',s:'roar'});return}
   geh(m,t.x,t.y,tempo(m,1.85));if(Wv.frame%5===0)ev({k:'dust',x:m.x,y:m.y,d:m.f>0?-1:1});if(m.blk>12)m.at=170;return}
  if(m.ma==='a2'){m.act='idle';if(m.at>=16){m.ma='';m.at=0;m.ob=K.oben;m.cd=24;blick(m,t.x,t.y)}return}
  if(m.act==='attack'){blick(m,t.x,t.y);if(m.at===K.ws){if(d<m.r+K.reich+14&&eben(m,t))SURV.treffer(m,t,schaden(m),{push:2});else for(const a of[-.2,0,.2]){const s=Math.sin(a),c=Math.cos(a),dx=t.x-m.x,dy=t.y-m.y;feuer(m,{x:m.x+dx*c-dy*s,y:m.y+dx*s+dy*c,slot:t.slot,bes:t.bes},d,K,0,.45,16)}}
   if(m.at>=K.ws+K.wr){m.act='idle';m.at=0;m.cd=K.cd}m.px=t.x;m.py=t.y;return}
  m.act='idle';m.rush=1;blick(m,t.x,t.y);m.px=t.x;m.py=t.y;m.ob--;
  if(m.ob<=0||d>190){m.ma='a1';m.at=0;m.rush=0;ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'dust',x:m.x,y:m.y,d:-1});return}
  if(m.cd<=0&&d<165&&sicht(m,t)){m.act='attack';m.at=0}}
 W.lavawurm.zu=m=>m.ma==='sturm'||m.ma==='a1'&&m.at>10;
 // ---------------------------------------------------------- GLUTPRIESTER: bleibt hinten, heilt verwundete Monster im Kreis (a2, 70 Schritte, unterbrechbar), sonst eine schwache kalte Flamme
 // Jedes Monster laesst sich in seinem Leben nur begrenzt heilen (rest, Version 59): sonst heilte er einen Elite schneller, als ein Held allein ihn traf, und der starb nie
 const rest=a=>a.maxhp*(a.boss?.1:a.mini?.12:a.el?.2:.36)-(a.geh||0);
 function priester(m,t,d,K){if(m.rz===undefined)m.rz=60;if(m.rz>0)m.rz--;
  if(m.ma==='a2'){m.act='idle';if(m.at===40){for(const a of HERDE)if(a.mon&&a!==m&&a.act!=='die'&&a.hp>0&&a.hp<a.maxhp&&abst(m,a)<K.kreis){const h=Math.min(a.maxhp*(a.boss?.025:a.mini?.03:a.el?.06:K.heil),rest(a));if(h<1)continue;a.geh=(a.geh||0)+h;a.hp=Math.min(a.maxhp,a.hp+h);ev({k:'num',x:R(a.x),y:R(a.y-34),v:'+'+R(h),c:'#5affc8'});ev({k:'spark',x:R(a.x),y:R(a.y-12),c:'#5affc8'})}ev({k:'sfx',s:'magic'})}if(m.at>=70){frei(m);m.rz=K.pause;m.cd=Math.max(m.cd,30)}return}
  if(m.rz<=0&&m.act!=='attack'){let n=0;for(const a of HERDE)if(a.mon&&a!==m&&a.act!=='die'&&a.hp>0&&a.hp<a.maxhp*.82&&abst(m,a)<K.kreis&&rest(a)>=1){n=1;break}
   if(n){m.ma='a2';m.act='idle';m.at=0;m.rush=1;blick(m,t.x,t.y);lege(m,'a_mheil',m.x,m.y,K.kreis);ev({k:'sfx',s:'magic'});return}m.rz=20}
  fern(m,t,d,K)}
 // ---------------------------------------------------------- GLUTHENKER: Nahkampf mit der Axt. Holt weit aus (anlauf), dreht sich 1,5 Sekunden auf das Ziel zu (sturm), trifft alle 18 Schritte im Kreis. Danach schwindlig (a3): mehr Schaden
 function wirbler(m,t,d,K){const A=K.an;
  if(m.ma==='anlauf'){m.act='idle';m.zx=t.x;m.zy=t.y;if(m.at<A.ws-12)blick(m,t.x,t.y);if(m.at>=A.ws){m.ma='sturm';m.act='walk';m.at=0;m.wpf=0;ev({k:'sfx',s:'dash'})}return}
  if(m.ma==='sturm'){m.act='walk';if(d>8)geh(m,t.x,t.y,tempo(m,1.5));if(m.at%18===8){kreis(m,m.x,m.y,A.rad,schaden(m)*.5,{push:A.push},K.bau);ev({k:'sfx',s:'swing'})}if(m.at>=A.t)matt(m,A,85);return}
  if(m.ma==='a3'){m.act='idle';if(m.at>=m.mt)frei(m);return}
  if(m.act!=='attack'&&m.cd<=0&&d<A.ab&&eben(m,t)&&sicht(m,t)){m.ma='anlauf';m.act='idle';m.at=0;m.rush=1;m.zx=t.x;m.zy=t.y;blick(m,t.x,t.y);zeichen(m,m.x,m.y,A.rad,A.ws,'anlauf');ev({k:'sfx',s:'roar'});return}
  if(m.zw>0)m.zw--;const c0=m.cd;m.cd=m.zw|0;nah(m,t,d,K);m.zw=m.cd;m.cd=c0}
 Object.assign(NEU,{springer,flamme,stampfer,platzer,graeber,priester,wirbler});

 // ============================================================ VULKANTITAN. BOSSE.step ruft angriff, dann je Schritt wirkt (true = fertig). Zeiten gehoeren zur Figur (BEW.titan)
 //  a1 LAVASPALTEN: Faust in den Boden, drei Risse laufen zum Ziel. a2 KOMETEN: der Vulkan auf dem Ruecken bricht aus. a4 STAMPFER: nur nah. a3 FEUERSCHNEISE: Feueratem, erst in der Wut
 const ENDE={a1:64,a2:80,a3:104,a4:58},SPALT=165,ATEM={weit:140,w:.34,ab:44,bis:96};
 W.titan.eigen={weit:235,
  auftritt(m){ev({k:'sfx',s:'bossauftritt'});ev({k:'shake',v:8});ev({k:'puff',x:m.x,y:m.y-10,c:'#ffb060',n:30})},
  angriff(m,t,K,d){const L=m.wut?['a1','a2','a3','a4']:['a1','a2','a4'],n=L.length,ok=c=>c==='a1'?d<SPALT:c==='a2'||(c==='a3'?d<ATEM.weit:d<m.r+58);let a='a2';
   for(let i=0;i<n;i++){const c=L[(m.zug+i)%n];if(ok(c)){a=c;m.zug+=i;break}}m.zug++;m.ma=a;m.act='attack';m.at=0;m.rush=1;m.ziele=null;blick(m,t.x,t.y);m.zx=t.x;m.zy=t.y;const w=Math.atan2((t.y-m.y)*YS,t.x-m.x);
   if(a==='a1'){m.ziele=[0,-.36,.36].map(v=>[Math.cos(w+v)*SPALT,Math.sin(w+v)*SPALT/YS]);for(const z of m.ziele)Wv.proj.push({t:'a_mlinie',x:m.x+z[0]*.14,y:m.y+z[1]*.14,vx:z[0]*.86,vy:z[1]*.86,r:40,o:slotVon(t),age:0,z:m.z||0,mid:m.id,wa:'a1',col:0});ev({k:'sfx',s:'roar'})}
   if(a==='a2')ev({k:'sfx',s:'storm'});
   if(a==='a3'){m.li=lege(m,'a_mschneise',m.x,m.y,ATEM.weit,{vx:Math.cos(w)*100,vy:Math.sin(w)*100});ev({k:'sfx',s:'roar'})}
   if(a==='a4'){zeichen(m,m.x,m.y,m.r+50,36,'a4');ev({k:'sfx',s:'heavy'})}},
  wirkt(m,t,K,d){const a=m.ma,k=m.at,dm=m.dm;
   if(a==='a1'&&k===40&&m.ziele){const hs=[];for(const z of m.ziele)lege(m,'a_mriss',m.x+z[0]*.14,m.y+z[1]*.14,11,{vx:z[0]*.86,vy:z[1]*.86,dmg:dm,hs});ev({k:'shake',v:7});ev({k:'sfx',s:'heavy'})}
   if(a==='a2'){if(k<40)blick(m,t.x,t.y);const n=m.wut?7:5;if(k>=46&&(k-46)%4===0&&(k-46)/4<n){const i=(k-46)/4,H=SURV.helden(),h=H.length?H[i%H.length]:t,s=i<H.length?0:1,w=i*2.4,l=s*(26+(i%3)*14),x=h.x+Math.cos(w)*l,y=h.y+Math.sin(w)*l/YS,F=48;lege(m,'a_mkomet',m.x,m.y,F,{vx:(x-m.x)/F,vy:(y-m.y)/F,z:(m.z||0)+60,dmg:dm*.8});Wv.proj.push({t:'a_mwarn',x,y,vx:0,vy:0,r:25,o:slotVon(h),age:0,la:F,col:0,mz:1});if(i===0){ev({k:'shake',v:6});ev({k:'sfx',s:'heavy'})}}}
   if(a==='a3'&&m.li){const w=Math.atan2((t.y-m.y)*YS,t.x-m.x),o=m.li;let c=Math.atan2(o.vy,o.vx);const f=Math.atan2(Math.sin(w-c),Math.cos(w-c));c+=clamp(f,-.013,.013)*(k<ATEM.ab-14?3:k<ATEM.ab?0:1);o.vx=Math.cos(c)*100;o.vy=Math.sin(c)*100;m.aim=c;m.f=o.vx>=0?1:-1;   // mal 100, weil der Schnappschuss nur eine Nachkommastelle schickt
   
    if(k===ATEM.ab){ev({k:'shake',v:5});ev({k:'sfx',s:'storm'})}if(k>=ATEM.ab&&k<ATEM.bis&&(k-ATEM.ab)%10===0)for(const p of alleZiele()){const dx=p.x-m.x,dy=(p.y-m.y)*YS,l=Math.hypot(dx,dy);if(l<ATEM.weit+6&&(l<m.r||Math.cos(Math.atan2(dy,dx)-c)>Math.cos(ATEM.w)))SURV.treffer(m,p,dm*.3,{push:1.2})}}
   if(a==='a4'&&k===36){grund(m,m.x,m.y,m.r+50,dm*.95,{push:9,stun:24},1.4);lege(m,'a_mwelle',m.x,m.y,m.r+50,{col:2});ev({k:'shake',v:9});ev({k:'sfx',s:'heavy'})}
   if(k>=(ENDE[a]||60)){m.li=null;return true}return false},
  ende(m){m.li=null;ev({k:'sfx',s:'waechtertod'});ev({k:'shake',v:11});ev({k:'puff',x:m.x,y:m.y-30,c:'#4a3c50',n:40});ev({k:'puff',x:m.x,y:m.y-10,c:'#ffb060',n:30});lege(m,'a_mwelle',m.x,m.y,m.r+60,{col:2})}};

 // survival.js raeumt Gefallene nach 30 Schritten weg, der Titan zerfaellt aber 100 Schritte lang
 let langT=0;const langerTod=()=>{if(langT||typeof updAllies!=='function')return;langT=1;const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1){const m=V.al[0];if(m.mon&&m.act==='die'&&m.art==='titan'&&m.at<W.titan.tot){m.at++;return}}return a0.apply(this,arguments)}};   // erst beim Rundenstart, damit es vor dem Schritt aus survival.js drankommt

 // ============================================================ GESCHOSSE UND BODENZEICHEN. UPD rechnet nur der Host. BILD: b am Boden (auch unter der 3D-Karte), h = flache Tafel, wenn 3D nicht zeichnet
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,lebt=q=>{const m=Wv.al.find(a=>a.id===q.mid);return m&&m.hp>0&&m.act!=='die'&&!(m.stun>0)&&!(m.frz>0)?m:null};
  UPD.a_mfeuer=(q,o,k)=>{if(k>LA.a_mfeuer){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const g=K3D.hAt(q.x,q.y),c=q.col?'#5affc8':'#ffb040';if(K3D.solid(q.x,q.y)||g>(q.z||0)+6){q.dead=true;ev({k:'spark',x:q.x,y:q.y-10,c});return}
   for(const p of alleZiele())if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.r+(p.bau?14:8)&&Math.abs((p.z||0)-(q.z||0)+8)<22){SURV.treffer(quelle(q),p,q.dmg,{push:1.5});ev({k:'spark',x:q.x,y:q.y-12,c});ev({k:'puff',x:q.x,y:q.y-10,c,n:8});q.dead=true;return}};
  // Lava: wirkt alle 24 Schritte
  UPD.a_mlava=(q,o,k)=>{if(k>=LA.a_mlava){q.dead=true;return}if(k>0&&k%24===0)kreis(quelle(q),q.x,q.y,q.r,q.dmg,{})};
  UPD.a_msaeule=(q,o,k)=>{if(k>=LA.a_msaeule)q.dead=true};UPD.a_mwelle=(q,o,k)=>{if(k>=LA.a_mwelle)q.dead=true};
  UPD.a_mheil=(q,o,k)=>{const m=lebt(q);if(k>=LA.a_mheil||!m||m.ma!=='a2')q.dead=true};
  UPD.a_mschneise=(q,o,k)=>{const m=lebt(q);if(k>=LA.a_mschneise||!m||m.ma!=='a3')q.dead=true};
  // Komet: q.r Schritte im Bogen, Aufschlag mit kleiner Lavapfuetze
  UPD.a_mkomet=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k<q.r)return;q.dead=true;const m=quelle(q);kreis(m,q.x,q.y,25,q.dmg,{push:4,stun:10},1.3);Wv.proj.push({t:'a_mlava',x:q.x,y:q.y,vx:0,vy:0,r:18,o:q.o,age:0,col:0,dmg:q.dmg*.16,mid:q.mid,hs:[]});Wv.proj.push({t:'a_mwelle',x:q.x,y:q.y,vx:0,vy:0,r:25,o:q.o,age:0,col:1,mid:q.mid,hs:[]});ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'})};
  // Riss: laeuft in 14 Schritten die Strecke vx,vy entlang (jeder wird einmal voll getroffen, hs teilen sich alle drei), glueht danach nach
  UPD.a_mriss=(q,o,k)=>{if(k>=LA.a_mriss){q.dead=true;return}const l=Math.hypot(q.vx,q.vy*YS)||1,u=Math.min(1,k/14),voll=k<=14,tick=!voll&&k%26===0&&k<LA.a_mriss-16;if(!voll&&!tick)return;const m=quelle(q);
   for(const p of alleZiele()){const X=p.x-q.x,Y=(p.y-q.y)*YS,s=(X*q.vx+Y*q.vy*YS)/l,n=Math.abs(X*q.vy*YS-Y*q.vx)/l;if(s<-8||s>l*u+8||n>q.r+(p.bau?10:6)||!eben({z:K3D.hAt(p.x,p.y)},p))continue;if(voll){if(q.hs.includes(p))continue;q.hs.push(p);SURV.treffer(m,p,q.dmg,{push:4,stun:18})}else SURV.treffer(m,p,q.dmg*.14,{})}};
  // ---- Bilder am Boden
  const glut=(q,a,r)=>{oval(q.x,q.y,r*1.06,'#2a1016','#5a2a24',.75*a,2);oval(q.x,q.y,r*.94,'#e8501c',null,.9*a);oval(q.x,q.y,r*.7,'#ff9a2c',null,.85*a)};
  BILD.a_mfeuer={B:0,H:[18,18,34,8],h:q=>{const x=q.x,y=q.y-16,A=q.col?['90,255,200','#5affc8','#e6fff4']:['255,150,40','#ff8a2a','#fff0a0'];if(typeof hdGlow==='function')hdGlow(x,y,16,A[0],.55,1);circ(ctx,x,y,6.4,OUT);circ(ctx,x,y,5,A[1]);circ(ctx,x,y,2.6,A[2])}};
  BILD.a_mlava={B:q=>q.r+5,H:null,b:(q,k)=>{const a=Math.min(1,k/8,(LA.a_mlava-k)/30);glut(q,a,q.r);for(let i=0;i<5;i++){const w=i*1.26+k*.008,l=q.r*(.3+.3*(i%2)),p=.5+.5*Math.sin(k*.09+i*2);oval(q.x+Math.cos(w)*l,q.y+Math.sin(w)*l/YS,q.r*(.1+.1*p),'#fff0a0',null,.75*a)}}};
  BILD.a_msaeule={B:q=>q.r+4,H:null,b:(q,k)=>{glut(q,Math.min(1,(LA.a_msaeule-k)/16),q.r*(1-.25*k/LA.a_msaeule))}};
  BILD.a_mwelle={B:q=>q.r*1.2+6,H:null,b:(q,k)=>{const u=Math.min(1,k/LA.a_mwelle),e=1-(1-u)*(1-u);oval(q.x,q.y,q.r*(.35+.75*e),null,'#ff9a30',.9*(1-u),5*(1-u)+1);oval(q.x,q.y,q.r*(.2+.6*e),'#ff6a1a',null,.35*(1-u))}};
  BILD.a_mheil={B:q=>q.r+4,H:null,b:(q,k)=>{const a=Math.min(1,k/10,(LA.a_mheil-k)/10),u=(k%35)/35;oval(q.x,q.y,q.r,'#1a8a6a','#5affc8',.22*a,2.5);oval(q.x,q.y,q.r*u,null,'#a8ffe4',.8*a*(1-u),3)}};
  BILD.a_mkomet={B:0,H:[16,16,90,8],h:(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r)),y=q.y-16-60*(1-u)-260*u*(1-u);circ(ctx,q.x,y,8,OUT);circ(ctx,q.x,y,6.6,'#ff8a2a');circ(ctx,q.x,y,3.4,'#fff0a0')}};
  // Riss als gezackte Spalte: dunkler Rand, Glut, heller Kern
  BILD.a_mriss={B:q=>Math.hypot(q.vx,q.vy)+22,H:null,b:(q,k)=>{const u=Math.min(1,k/14),a=Math.min(1,(LA.a_mriss-k)/40),n=9,l=Math.hypot(q.vx,q.vy)||1,nx=-q.vy/l,ny=q.vx/l;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    for(const[c,b,al]of[['#1c0a12',q.r*2.1,.85],['#f0581c',q.r*1.25,.95],['#ffd860',q.r*.5,.95]]){ctx.strokeStyle=c;ctx.lineWidth=b*(c==='#1c0a12'?1:.55+.45*a);ctx.globalAlpha=al*a;ctx.beginPath();for(let i=0;i<=n;i++){const v=i/n*u,z=i&&i<n?((i*7)%5-2)*2.6:0,x=q.x+q.vx*v+nx*z,y=q.y+q.vy*v+ny*z*.8;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}ctx.restore()}};
  // Schneise: erst Warnung (Faecher fuellt sich), dann verbrannter Boden
  BILD.a_mschneise={B:q=>q.r+10,H:null,b:(q,k)=>{const c=Math.atan2(q.vy,q.vx),w=ATEM.w,warn=k<ATEM.ab,u=warn?k/ATEM.ab:1,f=r=>{ctx.beginPath();ctx.moveTo(q.x,q.y);for(let i=0;i<=10;i++){const b=c-w+2*w*i/10;ctx.lineTo(q.x+Math.cos(b)*r,q.y+Math.sin(b)*r/YS)}ctx.closePath()};ctx.save();
    if(warn){ctx.globalAlpha=.24;ctx.fillStyle='#ff3040';f(q.r);ctx.fill();ctx.globalAlpha=.42;ctx.fillStyle='#ff6040';f(q.r*u);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle='#e01020';ctx.lineWidth=3;f(q.r);ctx.stroke()}else{const a=Math.min(1,(ATEM.bis-k)/12);ctx.globalAlpha=.6*a;ctx.fillStyle='#c8401a';f(q.r);ctx.fill();ctx.globalAlpha=.6*a;ctx.fillStyle='#ffa030';f(q.r*(.7+.08*Math.sin(k*.6)));ctx.fill()}ctx.restore()}}}
 // ---------------------------------------------------------- KLANG je Art (STON, survival_ton.js, wird spaeter geladen)
 if(typeof startArena==='function'){const s0=startArena;startArena=function(...a){langerTod();if(typeof STON!=='undefined'&&STON.ART&&!STON.ART.glutling)Object.assign(STON.ART,{glutling:{auf:'s_knochen',hol:null,tot:'s_knochen'},schlacker:{auf:'s_grollen',hol:'s_zweit',tot:'s_knochen'},kettenhund:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},schamane:{auf:'s_ruf',hol:null,tot:'s_tblitz'},golem:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},blaeher:{auf:'s_blasen',hol:null,tot:'s_twucht'},lavawurm:{auf:'s_grollen',hol:'s_zweit',tot:'s_twucht'},glutpriester:{auf:'s_ruf',hol:null,tot:'s_tblitz'},obsidian:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'},henker:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'}});return s0(...a)}}
 return{W,ATEM,LA,SPALT}})();
