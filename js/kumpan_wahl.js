// Fallen Thrones - SURVIVAL: DER THRONLING IN DER HELDENWAHL (im Code heisst er weiter Kumpan). Kleiner Knopf mit Bild auf der Buehne, erst nach dem Tippen gross: Tafel mit allen drei Formen, Hauptangriff und Spezialattacke. Aufrufe: lobby.js
// =====================================================================================
// Nur in der Auswahl fuer SURVIVAL, sonst gibt es keine Kumpane. sel.kp = null (Held) oder {f Form 1/2/3, s Spezialattacke (erst ab Form 2), t seit wann}. Die Vorfuehrung kommt aus vorschau.js (Schluessel k1 k2 k3 ks kt), die Texte aus begleiter_spezial.js.
// =====================================================================================
const KWAHL=(()=>{
 const an=()=>sel&&sel.gm==='arena'&&!!sel.srv&&!stageMode(),offen=()=>an()&&!!sel.kp,N=3,Z=(ci,f)=>f>2?KUMPAN.SPEZ3[KUMPAN.nr(ci)]:KUMPAN.SPEZ[KUMPAN.nr(ci)];
 const kn=()=>[-OX+Math.max(6,RANDX+2),155,50,42];   // unten links ueber SKINS, rechts neben der Kamera-Aussparung des iPhones (RANDX, kern.js)
 const karte=i=>{const w=(RW()-(N-1)*4)/N;return[RX+i*(w+4),100,w,34]},reiter=i=>{const w=ATW(2);return[RX+i*(w+3),139,w,22]};
 const setz=(f,s)=>{sel.kp={f,s,t:tick};sfx('tick')};
 // wahr = der Kumpan ist offen, die Tafel des Helden bekommt keine Eingaben
 function step(){if(!an())return false;if(clickR(...kn())||anyP(['KeyK'])){if(sel.kp)sel.kp=null;else sel.kp={f:N,s:true,t:tick};sel.tt=0;sfx('select');return true}
  const K=sel.kp;if(!K)return false;if(K.ci!==undefined&&K.ci!==sel.desc)K.t=tick;K.ci=sel.desc;
  for(let i=0;i<N;i++)if(clickR(...karte(i)))setz(i+1,i>0&&K.s);
  if(clickR(...reiter(0)))setz(K.f,false);else if(clickR(...reiter(1)))setz(Math.max(2,K.f),true);return true}
 const lauf=ci=>{const K=sel.kp;return SEL3.da?VORSCHAU.lauf(ci,K.s?(K.f>2?'kt':'ks'):'k'+K.f,null,tick-K.t,true):null};
 const bild=(ci,f,x,y,w,h)=>{const F=B3D.foto(ci,'kum'+f);if(F){const k=Math.min(w/F.width,h/F.height);ctx.drawImage(F,x+w/2-F.width*k/2,y+h-F.height*k,F.width*k,F.height*k)}};
 function knopf(ci){if(!an())return;const[x,y,w,h]=kn(),o=!!sel.kp;ctx.save();ctx.fillStyle=ST.F.tinte;ST.rund(x-1,y-1,w+2,h+3,6);ctx.fill();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o?'#3a2a10':'#17364a');g.addColorStop(1,o?'#1c1408':'#0b1c28');ctx.fillStyle=g;ST.rund(x,y,w,h,5);ctx.fill();
  if(o){const F=B3D.foto(ci,'kopf');if(F){const k=Math.min((w-6)/F.width,(h-14)/F.height);ctx.drawImage(F,x+w/2-F.width*k/2,y+2.5,F.width*k,F.height*k)}}else {const r=ctx.createRadialGradient(x+w/2,y+16,2,x+w/2,y+16,25);r.addColorStop(0,'rgba(120,200,232,.62)');r.addColorStop(1,'rgba(120,200,232,0)');ctx.fillStyle=r;ctx.fillRect(x+1,y+1,w-2,h-12);bild(ci,1,x+2,y+1.5,w-4,h-13)}   // heller Schein: dunkle Thronlinge (Malachar, Lyra) heben sich ab
  ctx.fillStyle='rgba(4,10,16,.8)';ctx.fillRect(x+1,y+h-11,w-2,10);ANZ.zeile(o?'HELD':'THRONLING',x+w/2,y+h-10,w-4,o?'#ffffff':ST.F.gold,'center');ST.rahmen(x,y,w,h,5);ctx.restore()}
 function tafel(ci){const K=sel.kp,S=Z(ci,K.f);ST.gross((K.f>1?S.n:S.a).toUpperCase(),RX,66,14,ST.F.gold,'left');ANZ.zeile('Thronling von '+CHARS[ci].short,RX,85,RW(),'#ffffff','left');
  for(let i=0;i<N;i++){const[x,y,w,h]=karte(i),on=K.f===i+1;ctx.fillStyle=on?'#3a2a10':'#0f1a22';ctx.fillRect(x,y,w,h);ctx.strokeStyle=on?'#ffb070':'#2c4452';ctx.lineWidth=on?2:1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);bild(ci,i+1,x+2,y+2,30,h-4);const b=w-36;ANZ.zeile('FORM '+(i+1),x+34,y+8,b,on?'#ffffff':'#8aa4b0','left');ANZ.zeile((i+1)+'. Kauf',x+34,y+19,b,on?'#ffd8a8':'#6e8692','left')}
  [['ANGRIFF','#2a7ab0'],['SPEZIAL','#b06a10']].forEach(([n,c],i)=>{const[x,y0,w,h]=reiter(i),on=!!K.s===!!i,y=y0+(on?0:1.5);ctx.fillStyle=ST.F.tinte;ST.rund(x-1,y-1,w+2,h+3,5);ctx.fill();ctx.fillStyle=on?c:'#13222e';ST.rund(x,y,w,h,4);ctx.fill();ctx.fillStyle=on?'rgba(255,255,255,.28)':c;ctx.fillRect(x+4,y+(on?1:h-2.4),w-8,1.4);ANZ.zeile(n,x+w/2,y+h/2-4,w-6,on?'#ffffff':'#a8c4d0','center')});
  ANZ.zeile(K.s?'Alle 6 Sekunden, ab der 2. Form':'Immer, wenn ein Monster nah ist',RX,167,RW(),ST.F.gold,'left');const Q=ANZ.passt(K.s?S.t:K.f>1&&S.h2||S.h,RW(),4);Q.L.forEach((l,i)=>txt(l,RX,182+i*13,Q.g,'#ffffff'))}
 return{an,offen,step,lauf,knopf,tafel}})();
