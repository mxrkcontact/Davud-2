// Fallen Thrones - SURVIVAL: EIGENES STARTMENUE (L3a RING, vom Nutzer gewaehlt am 22.12.2026) mit Kartenwahl und Lexikon. Inhalte und Vorfuehrung des Lexikons: survival_lexikon.js
// =====================================================================================
// Kein eigener Bildschirm (scene bleibt 'menu' oder 'select'), sondern eine Seite darueber: SMENUE.offen. Startet der Host eine Runde, wechselt scene und die Seite ist von selbst weg.
// Wege hinein: zweiter Tipp auf die Kachel SURVIVAL (menuWahl in menue.js) und der Knopf LEXIKON in der Wartelobby (wartelobby.js, auch fuer Gaeste: nur nachschlagen, am Raum aendert sich nichts).
// SPIELEN und der Tipp ins Bild auf dem Startbild gehen weiter direkt ins Spiel. Von allein geht dieses Menue nie auf.
// Seiten: start (GEMEINSAM: Ring KAEMPFEN, BAUEN, KAUFEN, in der Mitte der Boss. GEGENEINANDER: drei Zeilen, was dort anders ist), karte (Karte und Stufe, gilt auch fuers Startbild: ZULETZT), lex (GEGNER, BAUEN, HAENDLER).
// Bilder im Ring: karten/srv_ring.webp, aus dem Spiel fotografiert, je Welt eine Zeile mit KAMPF, BAU, BOSS. Geladen erst beim ersten Oeffnen.
// Bilder der drei Zeilen: karten/srv_gegen.webp, je Welt eine Zeile mit DU, DU UND PARTNER, GEGNER, ZWEI GEGNER, GESCHICKTES MONSTER. Geladen erst, wenn GEGENEINANDER gezeigt wird.
// =====================================================================================
const SMENUE=(()=>{
 const GELB='#ffe48a',G3=[['gegner','GEGNER'],['bauen','BAUEN'],['waren','HAENDLER']];
 let offen=false,von='',seite='start',fok='',t0=0,gr='gegner',nr=0,LI=[],W0=0,CI=0,nurLex=false,wer='',netz=false;   // wer = angetipptes Monster im Gruppenbild
 const da=()=>ZULETZT.da(),welt=()=>nurLex?W0:da().sw,L0=()=>-OX,R0=()=>W+OX;
 // Auf schmalen Bildschirmen (iPad, OX klein) rueckt alles zusammen: k = Anteil des vollen Rands
 const rand=()=>Math.min(OX,48);
 const ist=()=>offen&&scene===von;
 // ---------------------------------------------------------- AUF UND ZU
 function auf(s,o={}){if(typeof srv3==='function'&&!srv3())return false;offen=true;von=scene;seite=s||'start';nurLex=!!o.lex;W0=o.w|0;CI=o.ci??da().h;t0=tick;fok=seite==='start'?'los':'';wisch=null;mouse.click=false;if(seite==='lex')gruppe('gegner');if(!o.leise)sfx('select');return true}
 function zu(){offen=false;SLEX.zu();LI=[]}
 function gruppe(g,id){gr=g;wer='';LI=SLEX.liste(g);nr=id?Math.max(0,LI.findIndex(e=>e.id===id)):g==='gegner'?Math.max(0,LI.findIndex(e=>e.w===welt())):0;t0=tick}
 function lexikon(g,id){seite='lex';fok='';gruppe(g,id)}
 function zurueck(){sfx('tick');if(seite==='start'||nurLex)return zu();if(seite==='lex')SLEX.zu();seite='start';fok='los';t0=tick}
 function weiter(d){if(!LI.length)return;nr=(nr+d+LI.length)%LI.length;t0=tick;wer='';sfx('tick')}

 // ---------------------------------------------------------- KNOEPFE je Seite [{k,x,y,w,h}]. Dieselbe Liste fuer Finger, Maus und Tasten
 const XR=()=>338-(48-rand())*.7,BR=()=>184-(48-rand())*.33;
 const RX=()=>130+(48-rand())*.44,RY=151;
 const RING=()=>{const x=RX();return[{k:'kampf',x,y:62,r:40},{k:'bau',x:x+95,y:196,r:40},{k:'kauf',x:x-95,y:196,r:40},{k:'boss',x,y:154,r:33}]};
 const kn=(k,x,y,w,h,o)=>Object.assign({k,x,y,w,h},o),ZU=()=>kn('zu',L0()+6,5,72,24);
 const knopfe=()=>{const L=[ZU()],x=XR(),b=BR();
  if(seite==='start'){for(const q of gg()?ZEILEN():RING())L.push(kn(q.k,q.x-q.r,q.y-q.r,q.r*2,q.r*2,{rund:q.r}));L.push(...(gg()?[kn('karte',x,42,b,35),kn('gg0',x,84,b/2-3,26),kn('gg1',x+b/2+3,84,b/2-3,26),kn('a0',x,115,b/2-3,26),kn('a1',x+b/2+3,115,b/2-3,26),kn('e1',x,146,b/2-3,34),kn('e2',x+b/2+3,146,b/2-3,34),kn('lex',x,186,b*.4-3,25),kn('evos',x+b*.4+3,186,b*.6-3,25),kn('los',x,217,b,43)]:[kn('karte',x,42,b,38),kn('gg0',x,86,b/2-3,30),kn('gg1',x+b/2+3,86,b/2-3,30),kn('lex',x,122,b*.4-3,28),kn('evos',x+b*.4+3,122,b*.6-3,28),kn('netz',x,156,b,38),kn('los',x,201,b,56)]))}   // gg0, gg1: GEMEINSAM oder GEGENEINANDER, a0, a1: MONSTER schicken oder ARENA-KAMPF, e1, e2: die beiden Groessen dazu (survival_duell_lobby.js), netz: mit Freunden online, GEMEINSAM bis 4 Spieler
  else if(seite==='karte'){const w=welten(),n=w.length,bw=Math.min(230,(CW-40-(n-1)*16)/n),x0=W/2-(n*bw+(n-1)*16)/2;w.forEach((v,i)=>L.push(kn('w'+v,x0+i*(bw+16),40,bw,132)));DIFF.slice(0,3).forEach((D,i)=>L.push(kn('d'+i,W/2-207+i*140,190,134,36)));L.push(kn('gut',W/2-67,234,134,30))}
  else{G3.forEach(([k],i)=>L.push(kn('g'+k,R0()-8-(3-i)*96,6,92,26)));if(gr==='gegner'){const n=LI.length>1;if(n)L.push(kn('links',L0()+8,218,70,46),kn('rechts',R0()-78,218,70,46));for(const o of orte())L.push(kn('m'+o.q.id,o.x-(o.q.r?21:52),o.o,o.q.r?42:104,o.ny+5-o.o,{art:'fig',o}))}
   else{const v=gr==='bauen'&&STUFE4.an()?8:0;L.push(kn('links',LX()-88,206+v,82,54-v),kn('rechts',LX()+6,206+v,82,54-v));for(const p of marken())L.push(p)}}
  return L};
 const gg=()=>typeof SDLOB!=='undefined'?SDLOB.merk():0;let ggz=1;const aren=()=>gg()>2,gr2=i=>i+(aren()?1:0);   // ggz: zuletzt gewaehlte Spielart, aren: ARENA-KAMPF, gr2: Helden je Seite auf Knopf e1 und e2
 const welten=()=>SDOCK.wahl(),LX=()=>392-(48-rand())*.55;
 // Gruppenbild: Rahmen und Plaetze der Monster. Ohne 3D stehen gemalte Zeichen in denselben Reihen
 const GB=()=>({x:W/2,y:125,w:CW-16,h:174});
 function orte(){const O=SLEX.orte();if(O.length&&B3D.da>0)return O;const e=LI[nr],L=[];if(!e||!e.R)return L;e.R.forEach((R,r)=>R.forEach((q,i)=>{const y=[76,112,150,190][r];L.push({q,x:W/2+(i-(R.length-1)/2)*(r?96+r*14:150),y,ny:y+5,o:y-(r?30:36)})}));return L}
 // Marken unter dem Satz: Punkte (HAENDLER) oder der Ausbau-Baum (BAUEN)
 function marken(){const L=[],cx=LX();
  if(gr==='bauen'){const v4=STUFE4.an(),tys=[...new Set(LI.map(e=>e.ty))],e=LI[nr];if(!e)return L;tys.forEach((ty,i)=>{const j=LI.findIndex(q=>q.ty===ty&&q.lv===1);L.push(kn('n'+j,cx+(i-(tys.length-1)/2)*62-15,v4?114:116,30,v4?23:28,{j,art:'baum'}))});
   for(const[lv,y]of v4?[[2,137],[3,160],[4,183]]:[[2,146],[3,175]]){const R=LI.map((q,j)=>[q,j]).filter(([q])=>q.ty===e.ty&&q.lv===lv),n=R.length,s=Math.min(62,244/n);R.forEach(([q,j],i)=>L.push(kn('n'+j,cx+(i-(n-1)/2)*s-s/2+1,y,s-2,v4?23:27,{j,art:'baum'})))}return L}
  const s=Math.min(18,250/LI.length);LI.forEach((e,j)=>L.push(kn('n'+j,cx+(j-LI.length/2)*s,150,s,24,{j,art:'punkt'})));return L}

 // ---------------------------------------------------------- BEDIENUNG
 function los(k){if(k==='zu')return zurueck();
  if(k==='los'){sfx('select');zu();return ZULETZT.los()}
  if(k==='gg0'||k==='gg1'||k==='a0'||k==='a1'||k==='e1'||k==='e2'){sfx('select');if(k==='gg0'&&neuNah()){SDLOB.setz(0);return zu()}if(gg())ggz=gg();const a=aren();SDLOB.setz(k==='gg0'?0:k==='gg1'?ggz:k==='a0'?a?2:gg():k==='a1'?a?gg():3:+k[1]+(a?2:0));return}
  if(k==='karte'){sfx('select');seite='karte';fok='w'+da().sw;t0=tick;return}
  if(k==='netz'){sfx('select');zu();ZULETZT.setz({m:'srv'});scene='online';oi=0;netz=true;return}
  if(k==='evos')return EMENUE.auf(da().h);
  if(k==='lex'){sfx('select');return lexikon('gegner')}
  if(k==='seelen'||k==='schick'||k==='gegner'){sfx('select');return lexikon('gegner')}
  if(k==='kampf'){sfx('select');return lexikon('gegner')}
  if(k==='bau'){sfx('select');return lexikon('bauen')}
  if(k==='kauf'){sfx('select');return lexikon('waren')}
  if(k==='boss'){sfx('select');lexikon('gegner');wer='m'+welt()+MON.boss(welt());return SLEX.huepf(wer)}
  if(k==='gut')return zurueck();
  if(k==='links')return weiter(-1);if(k==='rechts')return weiter(1);
  if(k[0]==='m'){const j=k.slice(1);wer=wer===j?'':j;if(wer)SLEX.huepf(wer);sfx('tick');return}
  if(k[0]==='g'){sfx('tick');return gruppe(k.slice(1))}
  if(k[0]==='n'){const j=+k.slice(1);if(j!==nr){nr=j;t0=tick}sfx('tick');return}
  if(k[0]==='w'){sfx('select');ZULETZT.setz({sw:+k.slice(1)});return}
  if(k[0]==='d'){sfx('select');ZULETZT.setz({df:+k.slice(1)});return}}
 // Wischen: beginnt der Finger nicht auf einem Knopf, blaettert ein Zug nach links oder rechts
 let wisch=null;const trifft=(q,x,y,p=2)=>q.rund?Math.hypot(x-q.x-q.rund,y-q.y-q.rund)<=q.rund+p:x>=q.x-p&&x<=q.x+q.w+p&&y>=q.y-p&&y<=q.y+q.h+p;
 if(typeof cv!=='undefined'&&cv.addEventListener){cv.addEventListener('pointerdown',e=>{wisch=null;if(!ist()||seite!=='lex')return;const p=cpos(e);if(!knopfe().some(q=>q.art!=='punkt'&&q.art!=='fig'&&trifft(q,p.x,p.y)))wisch=p});
  const hoch=e=>{const w=wisch;wisch=null;if(!w||!ist()||seite!=='lex'||e.type==='pointercancel')return;const p=cpos(e),dx=p.x-w.x;if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(p.y-w.y)*1.4)weiter(dx<0?1:-1)};cv.addEventListener('pointerup',hoch);cv.addEventListener('pointercancel',hoch)}
 function schritt(){const L=knopfe();if(anyP(['Escape','Backspace']))return zurueck();
  if(seite==='lex'){if(anyP(['ArrowRight','KeyD']))return weiter(1);if(anyP(['ArrowLeft','KeyA']))return weiter(-1);const j=G3.findIndex(g=>g[0]===gr);if(anyP(['ArrowDown','KeyS','KeyE','Tab']))return los('g'+G3[(j+1)%3][0]);if(anyP(['ArrowUp','KeyW','KeyQ']))return los('g'+G3[(j+2)%3][0])}
  else{let a=L.find(q=>q.k===fok);if(!a){a=L[L.length-1];fok=a.k}for(const[K,x,y]of[[['KeyW','ArrowUp'],0,-1],[['KeyS','ArrowDown'],0,1],[['KeyA','ArrowLeft'],-1,0],[['KeyD','ArrowRight'],1,0]])if(anyP(K)){const b=richtung(L,a,x,y);if(b){fok=b.k;a=b;sfx('tick')}}
   if(anyP(['Enter','Space','KeyF','Comma']))return los(fok)}
  if(mouse.moved)for(const q of L)if(q.art!=='punkt'&&q.art!=='fig'&&trifft(q,mouse.x,mouse.y)&&fok!==q.k){fok=q.k;break}
  // Im Gruppenbild zaehlt die vordere Figur. Bei den kleinen Marken zaehlt die naechste, sonst der Knopf unter dem Finger. In der Mitte des Rings liegt der Boss oben
  if(mouse.click){const T=L.filter(q=>trifft(q,mouse.x,mouse.y,q.art==='fig'?0:q.art?3:4));if(T.length){const m=q=>Math.hypot(q.x+q.w/2-mouse.x,q.y+q.h/2-mouse.y);T.sort((a,b)=>(a.art?1:0)-(b.art?1:0)||(a.o&&b.o?b.o.q.r-a.o.q.r:0)||m(a)-m(b));mouse.click=false;fok=T[0].k;los(T[0].k)}}}

 // ---------------------------------------------------------- MALEN
 const v=(x0,y0,x1,y1,...s)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);for(const[o,c]of s)g.addColorStop(o,c);return g},ra=(x,y,a,b,...s)=>{const g=ctx.createRadialGradient(x,y,a,x,y,b);for(const[o,c]of s)g.addColorStop(o,c);return g};
 const scheibe=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,7)};
 // Nachthimmel. loch = Kreis, durch den die 3D-Buehne scheint
 function nacht(loch){ctx.beginPath();ctx.rect(-OX-2,-2,CW+4,H+4);if(loch&&loch.w)ctx.rect(loch.x-loch.w/2,loch.y-loch.h/2,loch.w,loch.h);else if(loch){ctx.moveTo(loch.x+loch.r,loch.y);ctx.arc(loch.x,loch.y,loch.r,0,Math.PI*2,true)}ctx.fillStyle=v(0,0,0,H,[0,'#123a52'],[1,'#071827']);ctx.fill('evenodd')}
 function deck(b,x,y,w,h,sx=0,sy=0,sw=b.naturalWidth,sh=b.naturalHeight){const f=Math.max(w/sw,h/sh),bw=w/f,bh=h/f;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,sx+(sw-bw)/2,sy+(sh-bh)/2,bw,bh,x,y,w,h)}
 function rund(x,y,r,c,f,hi){ctx.fillStyle='#05080f';scheibe(x,y+2,r+5);ctx.fill();ctx.fillStyle=hi?'#ffffff':c;scheibe(x,y,r+2.5);ctx.fill();if(f){ctx.save();scheibe(x,y,r-1);ctx.clip();f();ctx.restore()}}
 function bogen(cx,cy,rx,ry,a,b,c){const P=[];for(let i=0;i<=24;i++){const w=(a+(b-a)*i/24)*Math.PI/180;P.push([cx+Math.cos(w)*rx,cy+Math.sin(w)*ry])}const e=P[24],q=P[22],w=Math.atan2(e[1]-q[1],e[0]-q[0]);ctx.lineCap='round';ctx.lineJoin='round';for(const[f,d]of[['#05080f',9],[c,5]]){ctx.strokeStyle=f;ctx.lineWidth=d;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.beginPath();ctx.moveTo(e[0]-Math.cos(w-.65)*11,e[1]-Math.sin(w-.65)*11);ctx.lineTo(e[0],e[1]);ctx.lineTo(e[0]-Math.cos(w+.65)*11,e[1]-Math.sin(w+.65)*11);ctx.stroke()}}
 function pille(t,x,y,g,c='#fff'){const w=t.length*g+14,h=g+9;ctx.fillStyle='rgba(5,8,15,.92)';ST.rund(x-w/2,y-h/2,w,h,h/2);ctx.fill();txt(t,x,y-g/2,g,c,'center')}
 // Bilder des Rings: 3 Spalten (Kampf, Bau, Boss), je Welt eine Zeile
 let RB=null;const ring=()=>{if(!RB&&typeof Image!=='undefined'){RB=new Image();RB.src='karten/srv_ring.webp'}return RB&&RB.complete&&RB.naturalWidth?RB:null};
 function ringBild(i,x,y,r){const b=ring(),w=welt();ctx.fillStyle=ra(x,y,2,r*1.2,[0,'#2a5a70'],[1,'#0c2434']);ctx.fillRect(x-r,y-r,r*2,r*2);if(b){const n=b.naturalWidth/3,z=Math.min(w,Math.round(b.naturalHeight/n)-1);deck(b,x-r,y-r,r*2,r*2,i*n,z*n,n,n)}else {const g=SLEX.liste('gegner').find(e=>e.w===w);SLEX.zeichen(i===1?SLEX.liste('bauen')[0]:i===2?g.R[0][0]:g.R[3][0],x,y,r*.6)}}
 function laden(x,y,r){const q=r/40;ctx.fillStyle=ra(x,y,4,r*1.1,[0,'#9a58c8'],[1,'#38184e']);ctx.fillRect(x-r,y-r,r*2,r*2);const I=HAENDLER.HK.ikon;if(I){I('gold',x-15*q,y-2*q,'#ffd040',.95*q);I('trank',x+17*q,y-3*q,'#6aff8a',.85*q)}}
 // ---------------------------------------------------------- GEGENEINANDER (V1c DREI ZEILEN, vom Nutzer gewaehlt am 23.12.2026): statt des Rings drei Zeilen mit je zwei Bildern und einem Satz
 const BLAU='#4fa8ff',ROT='#ff6a5a',LILA='#c79bff',GRUEN='#7dff9a',ZY=[66,142,218],ZR=30,ZD=68,ZX=()=>L0()+38+rand()*.25;
 const ZEILEN=()=>{const x=ZX(),r=ZR;if(aren())return[{k:'kampf',x,y:ZY[0],r},{k:'schick',x:x+ZD,y:ZY[0],r},{k:'bau',x,y:ZY[1],r}];return[{k:'kampf',x,y:ZY[0],r},{k:'gegner',x:x+ZD,y:ZY[0],r},{k:'seelen',x,y:ZY[1],r},{k:'schick',x:x+ZD,y:ZY[1],r}]};
 let GP=null;const gegenBild=()=>{if(!GP&&typeof Image!=='undefined'){GP=new Image();GP.src='karten/srv_gegen.webp'}return GP&&GP.complete&&GP.naturalWidth?GP:null};
 // Spalten: 0 du, 1 du und dein Partner, 2 Gegner, 3 zwei Gegner, 4 geschicktes Monster
 function gBild(i,x,y,r,grau){const b=gegenBild();ctx.fillStyle=ra(x,y,2,r*1.2,[0,'#2a5a70'],[1,'#0c2434']);ctx.fillRect(x-r,y-r,r*2,r*2);if(b){const n=b.naturalWidth/5,z=Math.min(welt(),Math.round(b.naturalHeight/n)-1);deck(b,x-r,y-r,r*2,r*2,i*n,z*n,n,n)}if(grau){ctx.fillStyle='rgba(6,14,24,.62)';ctx.fillRect(x-r,y-r,r*2,r*2)}}
 const seelen=(x,y,r)=>{ctx.fillStyle=ra(x,y,3,r*1.1,[0,'#6a35a8'],[1,'#221040']);ctx.fillRect(x-r,y-r,r*2,r*2);SDBILD.seele(x-r*.42,y+r*.22,r*.17);SDBILD.seele(x+r*.44,y+r*.18,r*.17);SDBILD.seele(x,y-r*.05,r*.3)};
 // Figuren auf den Knoepfen 1 GEGEN 1 und 2 GEGEN 2: eigene Seite blau, Gegner rot
 const mann=(x,y,r,c)=>{for(const[f,d]of[['#05080f',1.6],[c,0]]){ctx.fillStyle=f;scheibe(x,y-r*.95,r*.62+d);ctx.fill();ctx.beginPath();ctx.moveTo(x-r-d,y+r+d);ctx.quadraticCurveTo(x-r-d,y-r*.25-d,x,y-r*.25-d);ctx.quadraticCurveTo(x+r+d,y-r*.25-d,x+r+d,y+r+d);ctx.closePath();ctx.fill()}};
 function seiten(b,n,t,an){const m=b.x+b.w/2,y=b.y+14,d=n>2?9.5:14,r=n>2?4.6:6,o=n>2?14:17;for(let i=n-1;i>=0;i--){mann(m-o-i*d,y,r,BLAU);mann(m+o+i*d,y,r,ROT)}txt('VS',m,y-3,6,an?GELB:'#d8ecf4','center');txt(t,m,b.y+24,6,an?GELB:'#ffffff','center')}
 function pfeil(x0,y0,x1,y1,c){const w=Math.atan2(y1-y0,x1-x0),z=8;ctx.lineCap='round';ctx.lineJoin='round';for(const[f,d]of[['#05080f',8],[c,4.4]]){ctx.strokeStyle=f;ctx.lineWidth=d;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.moveTo(x1-Math.cos(w-.7)*z,y1-Math.sin(w-.7)*z);ctx.lineTo(x1,y1);ctx.lineTo(x1-Math.cos(w+.7)*z,y1-Math.sin(w+.7)*z);ctx.stroke()}}
 const krone=(x,y,s)=>{ctx.beginPath();[[-9,5],[-10,-5],[-5,0],[0,-8],[5,0],[10,-5],[9,5]].forEach((p,i)=>i?ctx.lineTo(x+p[0]*s,y+p[1]*s):ctx.moveTo(x+p[0]*s,y+p[1]*s));ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle='#05080f';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#ffd040';ctx.fill()};
 function gegen(hi){const A=aren(),z=gg()>1?1:0,x=ZX(),x2=x+ZD,[a,b,c]=ZY,R=ZR,l=x-R-8,re=XR()-14,tx=x2+R+12,tb=re-6-tx;
  (A?[['4 WELLEN SURVIVAL','IHR WERDET STARK',GELB],typeof BSTURM!=='undefined'&&BSTURM.gilt()?['DANN BURGSTURM','STUERMT IHREN THRON',LILA]:['DANN ARENA-KAMPF','EURE TUERME KOMMEN MIT',LILA],['HOLT 2 SIEGE','DANN GEWINNT IHR',GRUEN]]:[['GLEICHE WELLE',z?'2 GEGEN 2':'DU GEGEN 1 GEGNER',GELB],['SCHICKE MONSTER','MIT SEELEN AUS DEM KAMPF',LILA],['HALTE LAENGER DURCH',z?'DANN GEWINNT IHR':'DANN GEWINNST DU',GRUEN]]).forEach(([t,u,f],i)=>{const y=ZY[i],Z=wrap(t,Math.floor(tb/12)),g=Math.min(12,(tb-8)/Math.max(...Z.map(q=>q.length))),h=Z.length*15,m=tx+tb/2;
   ctx.fillStyle='rgba(255,255,255,.05)';ST.rund(l,y-35,re-l,70,35);ctx.fill();Z.forEach((q,j)=>ST.gross(q,m,y-h/2-6+j*15,g,f));txt(u,m,y+h/2-1,Math.min(6,(tb-8)/u.length),'#d8ecf4','center')});
  rund(x,a,R,BLAU,()=>gBild(z,x,a,R),hi('kampf'));
  if(A){rund(x2,a,R,'#ff9a50',()=>gBild(4,x2,a,R),hi('schick'));rund(x,b,R,BLAU,()=>ringBild(1,x,b,R),hi('bau'));rund(x2,b,R,ROT,()=>gBild(3,x2,b,R));ST.gross('VS',x+ZD/2,b-6,12,GELB)}
  else{rund(x2,a,R,ROT,()=>gBild(2+z,x2,a,R),hi('gegner'));rund(x,b,R,LILA,()=>seelen(x,b,R),hi('seelen'));rund(x2,b,R,ROT,()=>gBild(4,x2,b,R),hi('schick'));pfeil(x+26,b,x+42,b,LILA)}
  rund(x2,c,R-3,'#5a4a50',()=>gBild(2+z,x2,c,R-3,1));rund(x,c,R,'#ffd040',()=>gBild(z,x,c,R));krone(x,c-R+1,1.1)}
 const FN=()=>da().df,wand=(b,x,y,w,h,hell)=>{ctx.save();ST.rund(x,y,w,h,6);ctx.clip();ctx.fillStyle='#16384a';ctx.fillRect(x,y,w,h);if(b)deck(b,x,y,w,h);ctx.fillStyle=v(0,y,0,y+h,[0,'rgba(2,6,14,.08)'],[.45,'rgba(2,6,14,.2)'],[1,hell?'rgba(2,6,14,.7)':'rgba(2,6,14,.82)']);ctx.fillRect(x,y,w,h);ctx.restore()};
 function start(L){const hi=k=>fok===k&&!TOUCH.on,x=RX(),q=k=>L.find(b=>b.k===k);nacht();
  if(gg())gegen(hi);else{
  ctx.fillStyle=ra(x,154,10,95,[0,'rgba(255,80,50,.35)'],[1,'rgba(255,80,50,0)']);ctx.fillRect(x-100,54,200,200);
  bogen(x,RY,110,89,-60,-2,GELB);bogen(x,RY,110,89,62,118,GELB);bogen(x,RY,110,89,182,240,GELB);
  const[a,b,c,d]=RING();rund(a.x,a.y,a.r,'#5fd8ff',()=>ringBild(0,a.x,a.y,a.r),hi('kampf'));rund(b.x,b.y,b.r,'#7dff9a',()=>ringBild(1,b.x,b.y,b.r),hi('bau'));rund(c.x,c.y,c.r,'#c080ff',()=>laden(c.x,c.y,c.r),hi('kauf'));rund(d.x,d.y,d.r,'#ff6a50',()=>ringBild(2,d.x,d.y,d.r),hi('boss'));
  pille('KAEMPFEN',a.x,100,8);pille('BAUEN',b.x,236,8);pille('KAUFEN',c.x,236,8);pille('BOSS',d.x,188,8,'#ffb0a0');txt('JEDE '+SWEL.BOSSALLE+'. WELLE',d.x,203,6,'#ffb0a0','center');}
  const k=q('karte'),e=q('lex'),s=q('los');ST.gross('SURVIVAL',k.x+k.w/2,14,18,GELB);
  ctx.fillStyle='#05080f';ST.rund(k.x-2,k.y-2,k.w+4,k.h+5,7);ctx.fill();wand(KACHEL.srvBild(welt()),k.x,k.y,k.w,k.h);ctx.strokeStyle=hi('karte')?'#ffffff':'#8fc4dc';ctx.lineWidth=hi('karte')?2:1.3;ST.rund(k.x,k.y,k.w,k.h,6);ctx.stroke();{const e=k.h<40?4:0;ST.gross(SDOCK.name(welt()),k.x+k.w/2,k.y+9-e,12,'#fff');txt(DIFF[FN()].n,k.x+k.w/2,k.y+28-e*1.3,8,GELB,'center')}
  for(const[i,n,j]of[['gg0','GEMEINSAM',!gg()],['gg1','GEGENEINANDER',gg()>0],['a0','MONSTER',gg()===1||gg()===2],['a1','ARENA-KAMPF',aren()],...[1,2].map(i=>['e'+i,gr2(i)+' GEGEN '+gr2(i),gg()===i+(aren()?2:0)])]){const b=q(i);if(b)ST.knopf(b.x,b.y,b.w,b.h,i[0]==='e'?'':n,{art:j?'an':'norm',g:Math.min(8,(b.w-8)/n.length),hi:hi(i)});if(b&&i[0]==='e')seiten(b,gr2(+i[1]),n,j)}
  ST.knopf(e.x,e.y,e.w,e.h,'LEXIKON',{g:Math.min(9,(e.w-8)/7),hi:hi('lex')});{const b=q('evos');ST.knopf(b.x,b.y,b.w,b.h,'ENTWICKLUNGEN',{g:Math.min(9,(b.w-8)/13),hi:hi('evos')})}{const b=q('netz');if(b){ST.knopf(b.x,b.y,b.w,b.h,'',{hi:hi('netz')});ANZ.zeile('MIT FREUNDEN ONLINE',b.x+b.w/2,b.y+8,b.w-12,'#ffffff');ANZ.zeile('BIS ZU 4 SPIELER',b.x+b.w/2,b.y+22,b.w-12,'#7dff9a')}}
  ST.knopf(s.x,s.y,s.w,s.h,'SPIELEN',{art:'gold',g:20,hi:hi('los')})}
 function karten(L){nacht();ST.gross('KARTE UND STUFE',W/2,10,12,GELB);const hi=k=>fok===k&&!TOUCH.on;
  for(const q of L){if(q.k[0]==='w'){const w=+q.k.slice(1),ja=da().sw===w,r=SREK.wert(w,FN());ctx.fillStyle='#05080f';ST.rund(q.x-3,q.y-3,q.w+6,q.h+8,9);ctx.fill();wand(KACHEL.srvBild(w),q.x,q.y,q.w,q.h,true);ctx.strokeStyle=ja?'#ffd040':hi(q.k)?'#ffffff':'#4a7488';ctx.lineWidth=ja?3.5:1.5;ST.rund(q.x,q.y,q.w,q.h,6);ctx.stroke();ST.gross(SDOCK.name(w),q.x+q.w/2,q.y+q.h-43,16,ja?GELB:'#ffffff');txt(r?'REKORD: WELLE '+r:'NOCH KEIN REKORD',q.x+q.w/2,q.y+q.h-17,8,r?'#ffffff':'#a8c4d0','center')}
   else if(q.k[0]==='d'){const i=+q.k.slice(1);ST.knopf(q.x,q.y,q.w,q.h,DIFF[i].n,{art:FN()===i?'an':'norm',g:Math.min(12,(q.w-14)/DIFF[i].n.length),hi:hi(q.k)})}else if(q.k==='gut')ST.knopf(q.x,q.y,q.w,q.h,'FERTIG',{art:'gold',g:12,hi:hi('gut')})}}
 const KX=()=>118-(48-rand())*.29,KREIS={x:0,y:146,r:96};
 const reiter=(L)=>{for(const[k,n]of G3){const b=L.find(q=>q.k==='g'+k);ST.knopf(b.x,b.y,b.w,b.h,n,{art:gr===k?'gold':'norm',g:8,hi:fok===b.k&&!TOUCH.on})}},pfeile=L=>{for(const[k,t]of[['links','<'],['rechts','>']]){const b=L.find(q=>q.k===k);if(b)ST.knopf(b.x,b.y,b.w,b.h,t,{g:20,hi:fok===k&&!TOUCH.on})}};
 // GEGNER: Gruppenbild der Karte. Unten der Name der Karte, nach einem Tipp auf ein Monster dessen Name und Satz
 function bande(L){const e=LI[nr],B=GB(),z=SLEX.zeig(e,CI,e.w,B.x,B.y,B);nacht(z>0?B:null);
  if(z<1){ctx.save();ctx.globalAlpha=1-z;ctx.fillStyle=v(0,B.y-B.h/2,0,B.y+B.h/2,[0,'#0c2434'],[1,'#235066']);ST.rund(B.x-B.w/2,B.y-B.h/2,B.w,B.h,7);ctx.fill();if(z<=0)for(const o of orte())SLEX.zeichen(o.q,o.x,o.y-(o.q.r?14:20),o.q.r?13:22);ctx.restore()}
  ctx.strokeStyle='#05080f';ctx.lineWidth=5;ST.rund(B.x-B.w/2,B.y-B.h/2,B.w,B.h,7);ctx.stroke();ctx.strokeStyle=e.c;ctx.lineWidth=2.2;ST.rund(B.x-B.w/2,B.y-B.h/2,B.w,B.h,7);ctx.stroke();
  for(const o of orte()){const a=o.q.id===wer;if(o.q.r||e.R[0].length>1)txt(o.q.n,o.x,o.ny-3,6,a?'#ffd040':o.q.r?'#ffffff':'#ff9a80','center');else{const x=o.x+(z>0?52:30),y=B.y-B.h/2+16;ST.gross(o.q.n,x+o.q.n.length*5,y,10,a?'#ffd040':'#ff9a80');txt('BOSS',x,y+16,6,'#ffd0c0')}}
  const q=wer&&e.alle.find(q=>q.id===wer),bx=CW-180;if(q){ST.gross(q.n,W/2,218,12,q.r?'#ffffff':'#ff9a80');const Z=wrap(q.d,Math.floor(bx/8)).slice(0,2);Z.forEach((t,i)=>txt(t,W/2,(Z.length>1?238:242)+i*12,8,'#d8ecf4','center'))}else{ST.gross(e.n,W/2,222,20,e.c);txt('TIPP EINEN GEGNER AN',W/2,251,6,'#9fc0d0','center')}
  reiter(L);pfeile(L)}
 function lex(L){if(gr==='gegner'&&LI[nr])return bande(L);const e=LI[nr];KREIS.x=KX();const K=KREIS,q=k=>L.find(b=>b.k===k);if(!e){nacht();txt('GERADE LEER',W/2,130,8,'#a8c4d0','center');return}
  const w=e.w??welt(),z=SLEX.zeig(e,CI,w,K.x,K.y,K.r);nacht(z>0?K:null);
  // Ring um das Bild, solange 3D noch fehlt mit einem gemalten Zeichen
  ctx.lineWidth=4;ctx.strokeStyle='#05080f';scheibe(K.x,K.y+1.5,K.r+4);ctx.stroke();ctx.lineWidth=3.4;ctx.strokeStyle=e.c;scheibe(K.x,K.y,K.r+1);ctx.stroke();
  if(z<1){ctx.save();ctx.globalAlpha=1-z;ctx.fillStyle=ra(K.x,K.y,10,K.r,[0,'#2a5a70'],[1,'#0c2434']);scheibe(K.x,K.y,K.r-.6);ctx.fill();SLEX.zeichen(e,K.x,K.y,46);if(B3D.da<=0&&dreiD()&&tick-t0>20)txt('LAEDT'+'.'.repeat((tick/20|0)%4),K.x-22,K.y+66,8,'#a8c4d0');ctx.restore()}
  reiter(L);
  const cx=LX(),bx=Math.min(cx-(K.x+K.r+10),R0()-8-cx)*2,g=Math.min(20,Math.floor(bx/e.n.length)),o=gr==='bauen'?0:12;ST.gross(e.n,cx,44+o*.7+(20-g)/2,g,e.c);
  txt(e.u,cx,68+o*.8,6,'#9fc0d0','center');
  if(e.d){const m=Math.min(24,Math.floor(bx/12)),Z=wrap(e.d,m).slice(0,3);Z.forEach((t,i)=>txt(t,cx,(Z.length>2?79:83)+o*1.2+i*(Z.length>2?13:16),Z.length>2?10:12,'#ffffff','center'))}
  if(e.v)txt(e.v,cx,132,8,e.c,'center');
  if(gr==='bauen')baum(L,e);else for(const p of L)if(p.art){const a=p.j===nr;ctx.fillStyle=a?'#ffffff':'rgba(255,255,255,.36)';scheibe(p.x+p.w/2,p.y+p.h/2,a?4.4:2.8);ctx.fill()}
  pfeile(L)}
 // Ausbau-Baum: drei Bauten, darunter die Wege des gezeigten Baus. Linien zeigen, was woraus wird
 function baum(L,e){const P=L.filter(p=>p.art).map(p=>({p,e:LI[p.j],x:p.x+p.w/2,y:p.y+p.h/2})),R=P.filter(o=>o.e.lv===1),M=P.filter(o=>o.e.lv===2),U=P.filter(o=>o.e.lv===3),V=P.filter(o=>o.e.lv===4),w=R.find(o=>o.e.ty===e.ty),her=(m,u)=>u.e.w1===m.e.w1||e.ty==='spawn'&&u.e.w2===m.e.w1;
  const an=o=>o.e===e||o.e.lv===1&&o.e.ty===e.ty||o.e.lv===2&&e.lv>2&&(o.e.w1===e.w1||e.ty==='spawn'&&e.lv===3&&o.e.w1===e.w2)||o.e.lv===3&&e.lv===4&&o.e.w1===e.w1,li=(a,b,j)=>{ctx.strokeStyle=j?'#ffd040':'rgba(143,196,220,.28)';ctx.lineWidth=j?2.4:1.4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()};
  for(const j of[false,true]){for(const m of M)if(an(m)===j)li(w,m,j);for(const u of U)for(const m of M)if(her(m,u)&&(u.e===e||e.lv===4&&u.e.w1===e.w1&&m.e.w1===e.w1)===j)li(m,u,j);for(const v of V)for(const u of U)if(u.e.w1===v.e.w1&&(v.e===e)===j)li(u,v,j)}
  for(const o of P){const a=o.e===e,b=an(o),r=STUFE4.an()?a?12:10.4:a?13:11;ctx.fillStyle='#05080f';scheibe(o.x,o.y,r+1.6);ctx.fill();ctx.fillStyle=a?'#ffffff':b?'#ffd040':'#5f8496';scheibe(o.x,o.y,r);ctx.fill();ctx.fillStyle='#12303f';scheibe(o.x,o.y,r-1.8);ctx.fill();ctx.save();if(!b&&!a&&o.e.lv>1)ctx.globalAlpha=.75;SLEX.zeichen(o.e,o.x,o.y,o.e.lv===1?r*.82:r*.98);ctx.restore()}}
 function mal(){const L=knopfe(),u=seite==='lex'?1:clamp((tick-t0)/6,0,1);if(seite!=='lex')B3D.halt();ctx.save();if(seite==='start')start(L);else if(seite==='karte')karten(L);else lex(L);const z=L[0];ST.knopf(z.x,z.y,z.w,z.h,'ZURUECK',{g:8,hi:fok==='zu'&&!TOUCH.on});
  if(u<1){ctx.fillStyle='rgba(5,16,26,'+(1-u)*.7+')';ctx.fillRect(-OX,0,CW,H)}ctx.restore();meldung(120,true)}

 // ---------------------------------------------------------- EINHAENGEN. Steht etwas darueber (Namensfrage, Fenster), kommt es nach uns dran
 const weg=()=>{if(offen&&scene!==von)zu();return!offen};
 {const s0=stepMenu;stepMenu=function(){return weg()?s0():schritt()};const d0=drawMenu;drawMenu=function(){return weg()?d0():mal()}}
 {const s0=stepSelect;stepSelect=function(){return weg()?s0():schritt()};const d0=drawSelect;drawSelect=function(){return weg()?d0():mal()}}
 {const s0=step;step=function(){weg();return s0()}}
 // ONLINE von hier aus geoeffnet: ZURUECK fuehrt wieder auf diese Seite, nicht aufs Startbild
 {const s0=stepOnline;stepOnline=function(){const n=netz;s0();if(scene==='online')return;netz=false;if(n&&scene==='menu')auf('start',{leise:1})}}
 return{auf,zu,gegen(){SDLOB.setz(ggz);auf('start')},lexikon,weiter,knopfe,los,gruppe,get offen(){return offen},stand:()=>({offen,von,seite,gr,nr,fok,wer,n:LI.length,nurLex,id:LI[nr]&&LI[nr].id}),LI:()=>LI}})();
