// Fallen Thrones - VOLLBILD-HINWEIS: am Handy vor dem Hauptmenue, solange das Spiel noch nicht im Vollbild laeuft. Reihenfolge: quer halten, Hinweis, Hauptmenue
// Android und iPad bekommen den Knopf VOLLBILD. Das iPhone kann das nicht, es bekommt die Anleitung: drei Schritte zum Home-Bildschirm, rechts das Ziel
// Nie am Computer, nie im Vollbild oder vom Home-Bildschirm, nie mit Einladungslink. NICHT MEHR ZEIGEN merkt sich das Geraet: davud_vollbild = 0
// =====================================================================================
const VOLLB=(()=>{
 const KEY='davud_vollbild',nie=()=>store.get(KEY)==='0',M=W/2;let zu=false,nach=[],BI={};
 const fassung=()=>GERAET==='iphone'?'anleitung':GERAET!=='computer'&&kannVoll()?'knopf':'';
 const raum=/[?&]raum=/.test(location.search)||!!LEITUNG.merk.da();   // Einladung, oder Safari hat die Seite des Hosts neu geladen: beides fuehrt direkt in den Raum
 if(nie())fullTried=true;   // wer den Hinweis abgestellt hat, wird auch spaeter nicht von selbst ins Vollbild geschickt
 // Offen, bis ein Knopf gedrueckt ist oder das Spiel auf anderem Weg ins Vollbild kommt
 const offen=()=>{if(zu)return false;if(raum||nie()||!MAL[fassung()]||istVoll()){schliesse();return false}return true};
 function schliesse(){if(zu)return;zu=true;BI={};mouse.click=false;MDREH.tipp();const L=nach;nach=[];for(const f of L)f()}   // der Tipp gehoert dem Hinweis, nicht dem Helden dahinter
 // ---------------------------------------------------------- KNOEPFE: ausgeloest wird beim Klick, erst dann erlaubt der Browser das Vollbild
 const PL={knopf:{voll:[M-110,166,220,42],nie:[M-166,220,160,32],weiter:[M+6,220,160,32]},anleitung:{nie:[M-176,214,170,36],weiter:[M+6,214,170,36]}},KN=()=>PL[fassung()]||{};let druck='';   // je Fassung eigene Plaetze, alle in der Mitte: frei von Aussparung und Wischleiste
 const bei=p=>Object.keys(KN()).find(k=>inR2(p,KN()[k]))||'',inR2=(p,[x,y,w,h])=>p.x>=x-3&&p.x<x+w+3&&p.y>=y-3&&p.y<y+h+3;
 function los(k){if(k==='nie')store.set(KEY,'0');fullTried=true;audio();sfx('select');if(k==='voll'){const r=goFull(true);if(r&&r.catch)r.catch(()=>say('Vollbild geht hier nicht'))}schliesse()}
 cv.addEventListener('pointerdown',e=>{druck=scene==='menu'&&offen()?bei(cpos(e)):''});
 const fertig=(k,e)=>{druck='';if(k&&scene==='menu'&&offen()&&bei(cpos(e))===k)los(k)};
 cv.addEventListener('click',e=>fertig(druck,e));
 cv.addEventListener('pointercancel',()=>{druck=''});
 cv.addEventListener('pointerup',e=>{const k=druck;if(k)setTimeout(()=>{if(druck===k)fertig(k,e)},350)});   // Netz: bleibt der Klick aus, zaehlt das Loslassen. Kein Knopf darf haengen bleiben
 const step=()=>{if(!offen())return false;if(anyP(['Enter','Escape']))los('weiter');return true};   // true = das Hauptmenue ruht
 // ---------------------------------------------------------- BILD
 const hol=u=>{let b=BI[u];if(!b){b=BI[u]=new Image();b.src=u}return b.complete&&b.naturalWidth?b:null};   // null, solange es laedt oder wenn es fehlt
 function symbolBild(x,y,s){const b=hol('icons/icon-192.png');ctx.save();ST.rund(x-s/2,y-s/2,s,s,s*.22);ctx.clip();if(b)ctx.drawImage(b,x-s/2,y-s/2,s,s);ctx.restore();ctx.strokeStyle=GOLDF;ctx.lineWidth=1.2;ST.rund(x-s/2,y-s/2,s,s,s*.22);ctx.stroke()}
 function handy(x,y,w,h,f){ctx.fillStyle=ST.F.tinte;ST.rund(x-5,y-5,w+10,h+10,13);ctx.fill();ctx.strokeStyle='#6d8796';ctx.lineWidth=1.4;ST.rund(x-5,y-5,w+10,h+10,13);ctx.stroke();ctx.save();ST.rund(x,y,w,h,8);ctx.clip();f();ctx.restore()}
 function spiel(x,y,w,h){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#2a6a8e');g.addColorStop(1,'#0a2233');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);symbolBild(x+w/2,y+h/2,h*.62)}
 const pfeil=(x,y,s=1)=>poly(ctx,[{x:x-7*s,y:y-11*s},{x:x+8*s,y},{x:x-7*s,y:y+11*s}],'#ffe48a');
 // Ueberschrift beider Fassungen: VOLLBILD in Gold, ohne Kasten, sonst saehe es wie ein Knopf aus
 const TITEL=['SO SPIELST DU IM ','VOLLBILD'];
 function titel(y,g=16){const x=M-(TITEL[0].length+TITEL[1].length)*g/2;ST.gross(TITEL[0],x,y,g,'#fff6d8','left');ST.gross(TITEL[1],x+TITEL[0].length*g,y,g,'#ffc22e','left')}
 // Zeichen der iPhone-Menues: Teilen, Zum Home-Bildschirm, die beiden Menue-Zeichen (hinter einem davon steckt Teilen auf neuen iPhones)
 const strich=(w,c,...L)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';for(const P of L){ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}};
 const kachel=(x,y,s)=>{ctx.fillStyle='#f4f7fa';ST.rund(x-s/2,y-s/2,s,s,s*.24);ctx.fill()};
 const ZEI={
  teilen(x,y,s){kachel(x,y,s);const u=s/40;strich(2.6*u,'#1677f0',[[x-5*u,y-3*u],[x-10*u,y-3*u],[x-10*u,y+12*u],[x+10*u,y+12*u],[x+10*u,y-3*u],[x+5*u,y-3*u]],[[x,y+4*u],[x,y-13*u]],[[x-5*u,y-8.5*u],[x,y-13.5*u],[x+5*u,y-8.5*u]])},
  plus(x,y,s){kachel(x,y,s);const u=s/40,c='#1c2a36';ctx.strokeStyle=c;ctx.lineWidth=2.6*u;ST.rund(x-11*u,y-11*u,22*u,22*u,5*u);ctx.stroke();strich(2.6*u,c,[[x-5.5*u,y],[x+5.5*u,y]],[[x,y-5.5*u],[x,y+5.5*u]])},
  striche(x,y,s){kachel(x,y,s);strich(s*.07,'#1c2a36',...[-1,0,1].map(i=>[[x-s*.24,y+i*s*.18],[x+s*.24,y+i*s*.18]]))},
  punkte(x,y,s){kachel(x,y,s);for(const i of[-1,0,1])circ(ctx,x+i*s*.2,y,s*.07,'#1c2a36')},
  spiel(x,y,s){symbolBild(x,y,s)}};
 const SCHRITT=[['teilen','TEILEN','AUCH IM MENUE'],['plus','ZUM HOME-BILDSCHIRM','LISTE HOCHWISCHEN'],['spiel','VON DORT STARTEN','DAS NEUE SYMBOL ANTIPPEN']];
 // Das Bild der SURVIVAL-Kachel. Laedt es noch oder fehlt es, steht dort das Spielsymbol auf Blau
 function foto(x,y,w,h){const b=hol('karten/srv_kachel.webp');if(!b)return spiel(x,y,w,h);const k=Math.max(w/b.naturalWidth,h/b.naturalHeight),a=w/k,c=h/k;ctx.drawImage(b,(b.naturalWidth-a)/2,(b.naturalHeight-c)/2,a,c,x,y,w,h)}
 const MAL={
  // iPhone: links die drei Schritte, rechts gross das Ziel. Die Breite richtet sich nach dem freien Bild (kleines iPhone 464, mit Aussparung bis 524)
  anleitung(){titel(13);const B=Math.min(524,CW-2*Math.max(RANDX,RANDR)-16),x=M-B/2,y=46,w=Math.round(B*.4+58),h=47,dy=54;
   SCHRITT.forEach(([z,t,k],i)=>{const Y=y+i*dy,m=Y+h/2;ST.tafel(x,Y,w,h,{c:'#3f7088',bg:'rgba(5,15,25,.9)',r:8});circ(ctx,x+15,m,10.4,ST.F.tinte);circ(ctx,x+15,m,9,'#ffc63a');txt(String(i+1),x+15.5,m-3.6,8,'#2a1400','center',null);ZEI[z](x+47,m,35);txt(t,x+71,m-11,8,'#fff2c0','left',null);txt(k,x+71,m+5,6,'#a3c4d2','left',null);
    if(!i){ZEI.striche(x+w-41,m,19);ZEI.punkte(x+w-18,m,19)}else poly(ctx,[{x:x+41,y:Y-dy+h},{x:x+53,y:Y-dy+h},{x:x+47,y:Y-dy+h+7}],'#ffe48a')});
   const a=x+w+41,b=x+B-7-a,c=Math.round(b*.52),d=y+(2*dy+h-c)/2;pfeil(x+w+17,d+c/2,1.05);for(const[q,al]of[[11,.1],[7,.2],[4,.3]]){ctx.strokeStyle='rgba(255,198,58,'+al+')';ctx.lineWidth=q;ST.rund(a-5,d-5,b+10,c+10,13);ctx.stroke()}
   handy(a,d,b,c,()=>foto(a,d,b,c));ctx.strokeStyle='#ffc63a';ctx.lineWidth=2.2;ST.rund(a-5,d-5,b+10,c+10,13);ctx.stroke();
   const K=KN();ST.knopf(...K.nie,'NICHT MEHR ZEIGEN',{g:8,hi:druck==='nie'});ST.knopf(...K.weiter,'WEITER',{art:'gold',g:12,hi:druck==='weiter'})},
  knopf(){titel(14);const K=KN();const w=170,h=88,y=48,a=M-w-26,b=M+26;
   handy(a,y,w,h,()=>{spiel(a,y+20,w,h-32);ctx.fillStyle='#e8edf2';ctx.fillRect(a,y,w,20);ctx.fillStyle='#c4ced6';ST.rund(a+12,y+5,w-44,10,5);ctx.fill();for(const i of[-1,0,1])circ(ctx,a+w-16+i*2.8,y+10,1,'#1c2a36');ctx.fillStyle='#10161c';ctx.fillRect(a,y+h-12,w,12);ctx.fillStyle='#8a98a4';ST.rund(a+w/2-20,y+h-7,40,2.4,1);ctx.fill()});
   handy(b,y,w,h,()=>spiel(b,y,w,h));pfeil(M,y+h/2);
   ST.marke('JETZT',a+w/2,y+h+8,{al:'center',c:'#c4d8e2'});ST.marke('VOLLBILD',b+w/2,y+h+8,{al:'center',c:ST.F.gruen});
   ST.knopf(...K.voll,'VOLLBILD',{art:'gold',g:16,sym:'voll',hi:druck==='voll'});ST.knopf(...K.nie,'NICHT MEHR ZEIGEN',{g:8,hi:druck==='nie'});ST.knopf(...K.weiter,'WEITER',{g:8,hi:druck==='weiter'})}};
 // Das Hauptmenue ist darunter schon gemalt, so laedt es weiter. Seine Kacheln verschwinden, nur die Szene bleibt dunkel stehen
 function draw(){if(!offen())return;ctx.clearRect(-OX,0,CW,H);const d=dreiD()&&B3D.an;if(!d||B3D.da<1)MSZ(menuWelt(),!d);ctx.fillStyle='rgba(3,8,16,.66)';ctx.fillRect(-OX,0,CW,H);MAL[fassung()]()}
 return{offen,step,draw,danach:f=>nach.push(f),fassung,get KN(){return KN()},KEY}})();
