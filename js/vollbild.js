// Fallen Thrones - VOLLBILD-HINWEIS: am Handy vor dem Hauptmenue, solange das Spiel noch nicht im Vollbild laeuft. Reihenfolge: quer halten, Hinweis, Hauptmenue
// Android und iPad bekommen den Knopf VOLLBILD. Das iPhone kann das nicht, es bekommt spaeter eine Anleitung (MAL.anleitung fehlt noch, darum erscheint dort nichts)
// Nie am Computer, nie im Vollbild oder vom Home-Bildschirm, nie mit Einladungslink. NICHT MEHR ZEIGEN merkt sich das Geraet: davud_vollbild = 0
// =====================================================================================
const VOLLB=(()=>{
 const KEY='davud_vollbild',nie=()=>store.get(KEY)==='0',M=W/2;let zu=false,nach=[],bild=null;
 const fassung=()=>GERAET==='iphone'?'anleitung':GERAET!=='computer'&&kannVoll()?'knopf':'';
 const raum=/[?&]raum=/.test(location.search)||!!LEITUNG.merk.da();   // Einladung, oder Safari hat die Seite des Hosts neu geladen: beides fuehrt direkt in den Raum
 if(nie())fullTried=true;   // wer den Hinweis abgestellt hat, wird auch spaeter nicht von selbst ins Vollbild geschickt
 // Offen, bis ein Knopf gedrueckt ist oder das Spiel auf anderem Weg ins Vollbild kommt
 const offen=()=>{if(zu)return false;if(raum||nie()||!MAL[fassung()]||istVoll()){schliesse();return false}return true};
 function schliesse(){if(zu)return;zu=true;bild=null;mouse.click=false;MDREH.tipp();const L=nach;nach=[];for(const f of L)f()}   // der Tipp gehoert dem Hinweis, nicht dem Helden dahinter
 // ---------------------------------------------------------- KNOEPFE: ausgeloest wird beim Klick, erst dann erlaubt der Browser das Vollbild
 const KN={voll:[M-110,166,220,42],nie:[M-166,220,160,32],weiter:[M+6,220,160,32]};let druck='';
 const bei=p=>Object.keys(KN).find(k=>inR2(p,KN[k]))||'',inR2=(p,[x,y,w,h])=>p.x>=x-3&&p.x<x+w+3&&p.y>=y-3&&p.y<y+h+3;
 function los(k){if(k==='nie')store.set(KEY,'0');fullTried=true;audio();sfx('select');if(k==='voll'){const r=goFull(true);if(r&&r.catch)r.catch(()=>say('Vollbild geht hier nicht'))}schliesse()}
 cv.addEventListener('pointerdown',e=>{druck=scene==='menu'&&offen()?bei(cpos(e)):''});
 cv.addEventListener('click',e=>{const k=druck;druck='';if(k&&scene==='menu'&&offen()&&bei(cpos(e))===k)los(k)});
 const step=()=>{if(!offen())return false;if(anyP(['Enter','Escape']))los('weiter');return true};   // true = das Hauptmenue ruht
 // ---------------------------------------------------------- BILD
 function symbolBild(x,y,s){if(!bild){bild=new Image();bild.src='icons/icon-192.png'}ctx.save();ST.rund(x-s/2,y-s/2,s,s,s*.22);ctx.clip();if(bild.complete&&bild.naturalWidth)ctx.drawImage(bild,x-s/2,y-s/2,s,s);ctx.restore();ctx.strokeStyle=GOLDF;ctx.lineWidth=1.2;ST.rund(x-s/2,y-s/2,s,s,s*.22);ctx.stroke()}
 function handy(x,y,w,h,f){ctx.fillStyle=ST.F.tinte;ST.rund(x-5,y-5,w+10,h+10,13);ctx.fill();ctx.strokeStyle='#6d8796';ctx.lineWidth=1.4;ST.rund(x-5,y-5,w+10,h+10,13);ctx.stroke();ctx.save();ST.rund(x,y,w,h,8);ctx.clip();f();ctx.restore()}
 function spiel(x,y,w,h){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#2a6a8e');g.addColorStop(1,'#0a2233');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);symbolBild(x+w/2,y+h/2,h*.62)}
 const MAL={
  knopf(){ST.gross('SPIEL IM VOLLBILD',M,14,16);const w=170,h=88,y=48,a=M-w-26,b=M+26;
   handy(a,y,w,h,()=>{spiel(a,y+20,w,h-32);ctx.fillStyle='#e8edf2';ctx.fillRect(a,y,w,20);ctx.fillStyle='#c4ced6';ST.rund(a+12,y+5,w-44,10,5);ctx.fill();for(const i of[-1,0,1])circ(ctx,a+w-16+i*2.8,y+10,1,'#1c2a36');ctx.fillStyle='#10161c';ctx.fillRect(a,y+h-12,w,12);ctx.fillStyle='#8a98a4';ST.rund(a+w/2-20,y+h-7,40,2.4,1);ctx.fill()});
   handy(b,y,w,h,()=>spiel(b,y,w,h));poly(ctx,[{x:M-7,y:y+h/2-11},{x:M+8,y:y+h/2},{x:M-7,y:y+h/2+11}],'#ffe48a');
   ST.marke('JETZT',a+w/2,y+h+8,{al:'center',c:'#c4d8e2'});ST.marke('VOLLBILD',b+w/2,y+h+8,{al:'center',c:ST.F.gruen});
   ST.knopf(...KN.voll,'VOLLBILD',{art:'gold',g:16,sym:'voll',hi:druck==='voll'});ST.knopf(...KN.nie,'NICHT MEHR ZEIGEN',{g:8,hi:druck==='nie'});ST.knopf(...KN.weiter,'WEITER',{g:8,hi:druck==='weiter'})}};
 // Das Hauptmenue ist darunter schon gemalt, so laedt es weiter. Seine Kacheln verschwinden, nur die Szene bleibt dunkel stehen
 function draw(){if(!offen())return;ctx.clearRect(-OX,0,CW,H);const d=dreiD()&&B3D.an;if(!d||B3D.da<1)MSZ(menuWelt(),!d);ctx.fillStyle='rgba(3,8,16,.66)';ctx.fillRect(-OX,0,CW,H);MAL[fassung()]()}
 return{offen,step,draw,danach:f=>nach.push(f),fassung,KN,KEY}})();
