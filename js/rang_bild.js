// Fallen Thrones - RANGLISTE SURVIVAL GEMEINSAM: die Seite mit SOLO, DUO, TRIO, ZU VIERT und der Hinweis nach der Runde. Daten und Regeln: rang.js, rang_regeln.js
// =====================================================================================
// Hinein: Knopf RANGLISTE am Lagerfeuer (menue_neu.js) und der Hinweis im Ergebnis. Die Seite liegt wie MITTENDRIN ueber dem Bild, scene bleibt.
// Drei Entwuerfe, nur das Aussehen: ?rl=1 TAFEL, ?rl=2 PODEST (Empfehlung, steht jetzt), ?rl=3 BAENDER. STIL ist der gewaehlte, alles andere ist gemeinsam.
// Fremde Namen werden nur als Text auf das Canvas gemalt, nie als HTML.
// =====================================================================================
const RLIST=(()=>{
 const GELB='#ffe48a',GOLD='#ffd040',DUN='#0a1620',MED=['#ffd040','#cfdde6','#e0935a'],STUFEN=['ALLE STUFEN','LEICHT','NORMAL','ALBTRAUM'];
 let STIL=2;try{const q=new URLSearchParams(location.search).get('rl');if(q==='1'||q==='2'||q==='3')STIL=+q}catch(e){}
 let offen=false,von='',g=1,f=-1,sc=0,fok='zu',t0=0,tl=0,genau=null;
 const da=()=>offen&&(scene===von)&&(von!=='arena'||!!(Wv&&Wv.phase==='over'));
 const X0=()=>-OX+Math.max(10,RANDX+4),X1=()=>W+OX-Math.max(10,RANDR+4),Y0=62,Y1=232;
 // ---------------------------------------------------------- DATEN, nur neu gerechnet, wenn sich etwas geaendert hat
 let M={k:''};
 function daten(){const k=g+'|'+f+'|'+RANG.nr+'|'+A();if(M.k===k)return M;const L=RANG.liste(g,f),n=new Map();for(const e of L)for(const[p]of e.m){const c=p&&RANG.karte(p);if(c&&c.n){if(!n.has(c.n))n.set(c.n,new Set());n.get(c.n).add(p)}}
  const wer=p=>{const c=p?RANG.karte(p):null,t=RREG.anzeige(c);return c&&n.has(c.n)&&n.get(c.n).size>1&&t===c.n?t+' '+RREG.kz(p):t};
  M={k,ich:-1,L:L.map((e,i)=>({e,i,ich:e.m.some(x=>x[0]&&x[0]===A()),L:e.m.map(x=>({n:wer(x[0]),ci:x[1],raus:x[2],ich:x[0]&&x[0]===A()}))}))};M.ich=M.L.findIndex(z=>z.ich);return M}
 const A=()=>AUSWEIS.id,welt=w=>{try{return(w===0||w===1||w===3)&&SDOCK.name(w)||WORLDS[w].n}catch(e){return'?'}},tag=d=>{const q=new Date(d*864e5),z=v=>String(v).padStart(2,'0');return z(q.getUTCDate())+'.'+z(q.getUTCMonth()+1)+'.'+z(q.getUTCFullYear()%100)};
 const pc=e=>e.b?'+'+e.b+' COMPUTER':'',zusatz=(e,kurz)=>[welt(e.w),DIFF[e.f].n,pc(e),kurz?'':tag(e.d)].filter(Boolean).join(' - '),wellen=n=>n===1?'NOCH 1 WELLE':'NOCH '+n+' WELLEN';
 // ---------------------------------------------------------- AUF UND ZU
 function auf(o={}){offen=true;von=scene;g=o.g||g;f=-1;sc=0;t0=tl=tick;genau=null;fok='g'+g;mouse.click=false;if(typeof RDIENST!=='undefined')RDIENST.hole();sfx('select');zeigMich()}
 function zu(){offen=false;genau=null;sfx('tick')}
 const sicht=()=>Y1-Y0,hoch=()=>STIL===1?28:STIL===2?g<3?24:g===3?31:39:30,erste=()=>STIL===2?3:0,lang=()=>Math.max(0,(daten().L.length-erste())*(hoch()+3)-3-sicht());
 const zeigMich=()=>{const i=daten().ich-erste();sc=i<0?0:clamp(i*(hoch()+3)-sicht()/2+hoch()/2,0,lang())};
 function reiter(n){g=clamp(n,1,4);tl=tick;genau=null;zeigMich();fok='g'+g;sfx('tick')}
 // ---------------------------------------------------------- KNOEPFE
 function knoepfe(){const a=X0(),b=X1(),L=[{k:'zu',x:a,y:6,w:76,h:24}],bw=Math.min(84,(b-a-118-12)/4);for(let i=1;i<5;i++)L.push({k:'g'+i,x:a+(i-1)*(bw+4),y:34,w:bw,h:23});L.push({k:'st',x:b-110,y:34,w:110,h:23});
  if(RANG.stand()!=='ja'&&RANG.geht())L.push({k:'mit',x:b-110,y:238,w:110,h:26});return L}
 function tu(k){if(k==='zu')return genau?(genau=null,sfx('tick')):zu();if(k[0]==='g')return reiter(+k[1]);if(k==='st'){f=f>1?-1:f+1;tl=tick;genau=null;zeigMich();return sfx('tick')}if(k==='mit'){sfx('select');return DSCHUTZ.rang()}}
 function schritt(){if(typeof DSCHUTZ!=='undefined'&&DSCHUTZ.offen()){mouse.click=false;return}if(anyP(['Escape','Backspace']))return tu('zu');const L=knoepfe();
  if(anyP(['ArrowRight','KeyD']))return reiter(g%4+1);if(anyP(['ArrowLeft','KeyA']))return reiter((g+2)%4+1);if(held.has('ArrowDown')||held.has('KeyS'))sc=clamp(sc+3,0,lang());if(held.has('ArrowUp')||held.has('KeyW'))sc=clamp(sc-3,0,lang());
  if(mouse.moved){const q=L.find(q=>inR(q.x,q.y,q.w,q.h));fok=q?q.k:''}if(anyP(['Enter','Space','KeyF'])&&fok)return tu(fok);
  if(mouse.click){mouse.click=false;if(tick-t0>6){const q=L.find(q=>inR(q.x-2,q.y-3,q.w+4,q.h+6));if(q)tu(q.k)}}}
 // Liste schieben, Tipp auf einen Eintrag zeigt ihn genau
 let zug=null;const wo=p=>{if(p.y<Y0||p.y>Y1)return-1;const D=daten().L;if(STIL===2&&p.x<PX()){const i=pod().findIndex(q=>p.x>=q.x&&p.x<=q.x+q.w);return i<0?-1:pod()[i].i<D.length?pod()[i].i:-1}const i=Math.floor((p.y-Y0+sc)/(hoch()+3))+erste();return i<D.length?i:-1};
 if(typeof cv!=='undefined'&&cv.addEventListener){const frei=()=>da()&&!(typeof DSCHUTZ!=='undefined'&&DSCHUTZ.offen());
  cv.addEventListener('pointerdown',e=>{zug=null;if(!frei())return;const p=cpos(e);if(p.y>=Y0-2&&p.y<=Y1+2)zug={id:e.pointerId,y:p.y,sc,w:0}});
  cv.addEventListener('pointermove',e=>{if(!zug||e.pointerId!==zug.id||!frei())return;const d=cpos(e).y-zug.y;if(Math.abs(d)>4)zug.w=1;if(zug.w&&!genau)sc=clamp(zug.sc-d,0,lang())});
  const los=e=>{const z=zug;zug=null;if(!z||z.w||e.type==='pointercancel'||!frei()||tick-t0<7)return;if(genau){genau=null;return sfx('tick')}const i=wo(cpos(e));if(i>=0){genau=daten().L[i];sfx('tick')}};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los);
  cv.addEventListener('wheel',e=>{if(frei()){sc=clamp(sc+e.deltaY*.4,0,lang());e.preventDefault()}},{passive:false})}

 // ---------------------------------------------------------- BAUSTEINE
 function kopf(z,x,y,d,c){circ(ctx,x,y,d/2+1.9,DUN);circ(ctx,x,y,d/2+1,z.ich?GELB:c||'#5d8ba0');if(CHARS[z.ci])SBOT.kopf(z.ci,x,y,d);else{circ(ctx,x,y,d/2,'#22404f');txt('?',x,y-d*.24,d*.5,'#bfe0ea','center',null)}if(z.raus){circ(ctx,x,y,d/2,'rgba(8,14,20,.62)')}}
 const namen=z=>z.L.map(q=>q.n).join(', '),farbN=z=>z.ich?GELB:'#ffffff';
 function platz(i,x,y,k=1){if(i<3){circ(ctx,x,y,9.4*k,DUN);circ(ctx,x,y,8.4*k,MED[i]);circ(ctx,x,y-.5,6.6*k,shade(MED[i],-.18));txt(String(i+1),x+.5,y-4*k,8*k,'#2a1400','center',null)}else{const t=String(i+1);txt(t,x,y-4,t.length>2?6:8,'#9fc4d4','center',null)}}
 function welle(e,x,y,c,gr=14){const t=String(e.l);txt('WELLE',x,y,5,'#9fc4d4','right',null);ST.gross(t,x,y+7,gr,c,'right');if(e.s)drawCrown(x-t.length*gr-11,y+14,.85)}
 const schmal=(x,y,w,h,s)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w-s,y+h);ctx.lineTo(x,y+h);ctx.closePath()};
 const grund=(z,i)=>z.ich?'#4a380e':i%2?'#10283a':'#143247';
 // ---------------------------------------------------------- R1 TAFEL: ruhige Zeilen ueber die ganze Breite
 function zeile1(z,x,y,w,h){const e=z.e,n=z.L.length;HUDK.platte(x,y,w,h,{f:grund(z,z.i),r:6,rand:z.ich?GOLD:z.i<3?MED[z.i]:null});platz(z.i,x+15,y+h/2);z.L.forEach((q,j)=>kopf(q,x+39+j*20,y+h/2,18));
  const X=x+44+n*20,b=w-(X-x)-78;ANZ.zeile(namen(z),X,y+5.5,b,farbN(z),'left',8);ANZ.zeile(zusatz(e),X,y+17,b,'#9fc4d4','left',6);welle(e,x+w-9,y+4,z.i<3?MED[z.i]:'#ffffff')}
 // ---------------------------------------------------------- R2 PODEST: die ersten drei gross links, der Rest rechts
 const PX=()=>X0()+(X1()-X0())*.5,pod=()=>{const a=X0(),b=(PX()-8-a)/3;return[{i:1,x:a,w:b,h:58},{i:0,x:a+b,w:b,h:76},{i:2,x:a+2*b,w:b,h:48}]};
 function podest(D){for(const q of pod()){const z=D[q.i],y=Y1-q.h,c=MED[q.i],x=q.x+2,w=q.w-4;ctx.fillStyle=DUN;ST.rund(x-1.2,y-1.2,w+2.4,q.h+1.2,5);ctx.fill();const v=ctx.createLinearGradient(0,y,0,Y1);v.addColorStop(0,shade(c,-.28));v.addColorStop(1,shade(c,-.72));ctx.fillStyle=v;ST.rund(x,y,w,q.h,4);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x+4,y+.8,w-8,1.2);
   if(!z){ST.gross(String(q.i+1),x+w/2,y+q.h/2-10,18,shade(c,-.2));txt('FREI',x+w/2,y-12,7,'#7f9dac','center');continue}
   const e=z.e,cx=x+w/2,n=z.L.length,d=n<2?34:n<3?27:n<4?23:19,s=Math.min(d+3,(w-d)/Math.max(1,n-1));ST.gross(String(e.l),cx,y+13,q.i?18:22,'#ffffff');txt('WELLE',cx,y+5,5,'#fff4d0','center',null);ANZ.zeile(DIFF[e.f].n,cx,y+q.h-(q.h>50?20:11),w-6,'#fff4d0','center',6);if(q.h>50){ANZ.zeile(welt(e.w),cx,y+q.h-11,w-6,'#fff4d0','center',5)}
   z.L.forEach((p,j)=>kopf(p,cx+(j-(n-1)/2)*s,y-d/2-4,d,c));z.L.forEach((p,j)=>ANZ.zeile(p.n,cx,y-d-9-(n-j)*9,q.w-3,p.ich?GELB:'#ffffff','center',n<2?8:7));if(e.s)drawCrown(cx,y-d-n*9-11,1);if(z.ich)ST.rahmen(x,y,w,q.h,4,GOLD)}}
 function zeile2(z,x,y,w,h){const e=z.e,n=z.L.length;HUDK.platte(x,y,w,h,{f:grund(z,z.i),r:5,rand:z.ich?GOLD:null});platz(z.i,x+14,y+h/2);const d=n<3?16:15,kx=x+33;z.L.forEach((q,j)=>kopf(q,kx+j*(d+1),y+h/2,d));const X=kx+n*(d+1)-2,b=w-(X-x)-52;
  const zh=n<2?0:8.4,yy=n<2?y+4:y+(h-n*zh)/2+.6;z.L.forEach((q,j)=>ANZ.zeile(q.n,X,yy+j*zh,b,q.ich?GELB:'#ffffff','left',n<2?8:7));if(n<2)ANZ.zeile(zusatz(e,1),X,y+h-9,b,'#9fc4d4','left',5);welle(e,x+w-7,y+h/2-11,'#ffffff',12)}
 // ---------------------------------------------------------- R3 BAENDER: wie der Zwischenstand im Kampf. Je laenger das Band, desto weiter die Gruppe
 function zeile3(z,x,y,w,h,mx){const e=z.e,n=z.L.length,c=z.ich?GOLD:z.i<3?MED[z.i]:'#3f8ba8',t=clamp((tick-tl-z.i%8*3)/16,0,1),k=ease(t),mind=Math.min(w,158+n*22+Math.min(namen(z).length*7,170)),b=Math.max(mind,w*(.55+.45*e.l/mx))*(.4+.6*k);
  ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=DUN;schmal(x-1.5,y-1.5,b+5,h+3,10);ctx.fill();const v=ctx.createLinearGradient(x,0,x+b,0);v.addColorStop(0,shade(c,-.62));v.addColorStop(.55,shade(c,-.74));v.addColorStop(1,shade(c,-.45));ctx.fillStyle=v;schmal(x,y,b,h,10);ctx.fill();ctx.fillStyle='rgba(255,255,255,.1)';schmal(x,y,b-3,h*.42,4);ctx.fill();ctx.fillStyle=c;ctx.fillRect(x,y,4,h);
  if(z.i)ST.gross(String(z.i+1),x+19,y+h/2-6,z.i>98?8:11,z.i<3?MED[z.i]:'#cfe6ee');else drawCrown(x+19,y+h/2+3,1.1);z.L.forEach((q,j)=>kopf(q,x+47+j*22,y+h/2,21,c));const X=x+40+n*22,q=b-(X-x)-74;
  ANZ.zeile(namen(z),X,y+6,q,farbN(z),'left',8);ANZ.zeile(zusatz(e),X,y+19,q,'#bcd6e2','left',6);welle(e,x+b-14,y+4,z.i<3?MED[z.i]:'#ffffff',15);ctx.restore()}
 // ---------------------------------------------------------- EIN EINTRAG GENAU
 function einzeln(z){const e=z.e,n=z.L.length,w=Math.min(360,CW-60),h=96+n*25,x=W/2-w/2,y=Math.max(8,H/2-h/2);ctx.fillStyle='rgba(2,8,16,.72)';ctx.fillRect(-OX,0,CW,H);ST.tafel(x,y,w,h,{bg:'rgba(7,20,32,.98)',c:z.i<3?MED[z.i]:'#3f8ba8',r:9,lw:2});ST.gross('PLATZ '+(z.i+1),x+16,y+12,12,z.i<3?MED[z.i]:GELB,'left');ANZ.zeile(RREG.LISTEN[e.g-1],x+18,y+29,120,'#9fc4d4','left',6);welle(e,x+w-16,y+9,'#ffffff',18);
  z.L.forEach((q,j)=>{const Y=y+53+j*25;kopf(q,x+30,Y,20);ANZ.zeile(q.n,x+48,Y-8,w-70,q.ich?GELB:'#ffffff','left',8);ANZ.zeile((CHARS[q.ci]?CHARS[q.ci].short:'NEUER HELD')+(q.raus?' - VORHER AUSGESTIEGEN':''),x+48,Y+3,w-70,q.raus?'#ffb0a0':'#9fc4d4','left',6)});
  const Y=y+46+n*25;ANZ.zeile([welt(e.w),DIFF[e.f].n,pc(e)].filter(Boolean).join(' - '),x+18,Y,w-36,'#eaf4f8','left',7);ANZ.zeile([tag(e.d),'ZEIT '+SFINALE.uhr(e.z),e.s?'FINALE GEWONNEN':''].filter(Boolean).join(' - '),x+18,Y+12,w-36,'#bcd6e2','left',6);txt('KENNUNG '+e.r,x+18,Y+25,5,'#6f93a4','left',null)}
 // ---------------------------------------------------------- SEITE
 const dienst=()=>typeof RDIENST!=='undefined'&&RDIENST.an?RDIENST.satz():'GLEICHT SICH MIT FREUNDEN IM ONLINE-RAUM AB';
 function mal(){const D=daten(),L=knoepfe(),hi=k=>fok===k&&!TOUCH.on,a=X0(),b=X1(),q=k=>L.find(z=>z.k===k),k=ease(clamp((tick-t0)/12,0,1));ctx.save();ctx.globalAlpha*=k;ctx.fillStyle='rgba(3,9,17,.8)';ctx.fillRect(-OX,0,CW,H);ST.schleier('o',60,.7);ST.schleier('u',60,.8);
  ST.knopf(q('zu').x,6,76,24,'ZURUECK',{g:8,hi:hi('zu')});ST.gross('RANGLISTE',a+88,7,14,GELB,'left');ANZ.zeile('SURVIVAL GEMEINSAM',a+89,24.5,150,'#cfe6ee','left',6);ANZ.zeile(dienst(),b,13,Math.max(60,b-a-260),'#8fb0c0','right',5);
  for(let i=1;i<5;i++){const z=q('g'+i),t=RREG.LISTEN[i-1];ST.knopf(z.x,z.y,z.w,z.h,t,{art:g===i?'an':'norm',g:Math.min(8,(z.w-8)/t.length),hi:hi(z.k)})}{const z=q('st'),t=STUFEN[f+1];ST.knopf(z.x,z.y,z.w,z.h,t,{g:Math.min(8,(z.w-10)/t.length),hi:hi('st'),art:f<0?'norm':'an'})}
  const P=STIL===2,x=P?PX()+2:a,w=b-x-(lang()>0?7:0),h=hoch(),n0=erste();sc=clamp(sc,0,lang());
  if(!D.L.length){ST.gross('NOCH KEIN EINTRAG',W/2,118,12,'#cfe6ee');ANZ.zeile('SPIELT SURVIVAL GEMEINSAM UND HOLT EUCH PLATZ 1',W/2,140,CW-60,'#9fc4d4','center',6)}
  else{if(P)podest(D.L);ctx.save();ctx.beginPath();ctx.rect(x-3,Y0-2,b-x+6,Y1-Y0+4);ctx.clip();const mx=D.L[0].e.l;for(let i=Math.max(n0,Math.floor(sc/(h+3))+n0);i<D.L.length;i++){const y=Y0+(i-n0)*(h+3)-sc;if(y>Y1)break;(P?zeile2:STIL===3?zeile3:zeile1)(D.L[i],x,y,w,h,mx)}ctx.restore();
   if(P&&D.L.length<4)ANZ.zeile('AB PLATZ 4 GEHT ES HIER WEITER',(x+b)/2,140,b-x-10,'#7f9dac','center',6);
   if(lang()>0){const s=sicht(),l=Math.max(18,s*s/(s+lang())),y=Y0+(s-l)*sc/lang();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(b-3,Y0,3,s);ctx.fillStyle='#8fd0e6';ctx.fillRect(b-3,y,3,l)}}
  // Unten: wo stehe ich
  {const m=q('mit'),z=D.ich>=0?D.L[D.ich]:null,bb=b-a-(m?120:0);let t,c='#cfe6ee';if(z){const v=D.L[z.i-1];t=z.i?'DU BIST AUF PLATZ '+(z.i+1)+' - '+wellen(v.e.l-z.e.l+1)+' BIS PLATZ '+z.i:'DU BIST AUF PLATZ 1';c=GELB}else t=m?RANG.stand()==='nein'?'DU MACHST NICHT MIT':'TRAG DICH EIN, WENN DU MAGST':'DU STEHST HIER NOCH NICHT';ANZ.zeile(t,a+2,247,bb,c,'left',8);if(m)ST.knopf(m.x,m.y,m.w,m.h,'MITMACHEN',{art:'gold',g:8,hi:hi('mit')})}
  if(genau)einzeln(genau);ctx.restore()}

 // ---------------------------------------------------------- NACH DER RUNDE: links oben im Ergebnis
 const HX=()=>-OX+Math.max(8,RANDX+3),feld=u=>{const frag=RANG.stand()===''&&u.i>=0;return{x:HX(),y:7,w:Math.min(206,W/2-62-HX()),h:frag?64:44,frag}};
 const t1=new WeakMap(),reif=()=>{const u=RANG.akt();if(!u||EHRUNG.offen(Wv))return null;if(!SFINALE.feiert()&&!(Wv.srv.erg&&tick>Wv.srv.erg.t+24))return null;if(!t1.has(u.d))t1.set(u.d,tick);return u};
 let S={};const stelle=u=>{const k=u.r+u.d.l+u.d.m.map(x=>x[0]).join()+RANG.nr+A();if(S.k!==k)S={k,s:RANG.stelle(u.d)};return S.s};
 function hinweis(){const u=reif();if(!u)return;const s=stelle(u),q=feld(u),t=tick-t1.get(u.d),e=ease(clamp(t/14,0,1)),j=RANG.stand()==='ja',G=RREG.LISTEN[u.d.g-1];ctx.save();ctx.globalAlpha*=e;ctx.translate(-(1-e)*40,0);
  const top=s.pl<4;ST.tafel(q.x,q.y,q.w,q.h,{bg:'rgba(7,20,32,.92)',c:top?MED[s.pl-1]:'#3f8ba8',r:8,lw:1.6});platz(s.pl-1,q.x+19,q.y+20,1.25);const X=q.x+37,b=q.w-44;
  let a,z;if(s.neu){a=(j?'PLATZ ':'DAS WAERE PLATZ ')+s.pl+(top?'!':'');z=s.pl===1?'NIEMAND KAM WEITER':wellen(s.bis)+' BIS PLATZ '+s.ziel}else{a='ES BLEIBT PLATZ '+s.pl;z='EUER BESTER: WELLE '+s.best.l;if(u.d.g===1)z='DEIN BESTER: WELLE '+s.best.l;if(s.pl>1)z+=' - '+wellen(s.bis)+' BIS '+s.ziel}
  ANZ.zeile(a,X,q.y+6,b,top?MED[s.pl-1]:'#ffffff','left',9);ANZ.zeile(z,X,q.y+19,b,'#eaf4f8','left',6);ANZ.zeile('RANGLISTE '+G+' - '+s.von+(s.von===1?' EINTRAG':' EINTRAEGE'),X,q.y+30,b,'#8fb0c0','left',5);
  if(q.frag){ST.knopf(q.x+37,q.y+40,q.w-46,20,'EINTRAGEN',{art:'gold',g:8})}ctx.restore()}
 function tipp(){const u=reif();if(!u||!mouse.click||tick-t1.get(u.d)<20)return;const q=feld(u);if(!inR(q.x-3,q.y-5,q.w+6,q.h+8))return;mouse.click=false;if(q.frag){sfx('select');DSCHUTZ.rang()}else auf({g:u.d.g})}

 // ---------------------------------------------------------- EINHAENGEN
 {const s0=stepMenu;stepMenu=function(){return da()?schritt():s0.apply(this,arguments)};const d0=drawMenu;drawMenu=function(){d0.apply(this,arguments);if(da())mal()};const m0=MENEU.mal;MENEU.mal=function(){if(!da())return m0.apply(this,arguments)}}
 {const s0=stepArena;stepArena=function(){if(Wv&&Wv.phase==='over'&&Wv.srv){if(typeof DSCHUTZ!=='undefined'&&DSCHUTZ.offen()){mouse.click=false;pressed.clear()}else if(da()){schritt();mouse.click=false;pressed.clear()}else tipp()}return s0.apply(this,arguments)};
  const o0=arOver;arOver=function(){o0.apply(this,arguments);if(Wv&&Wv.srv){hinweis();if(da())mal()}}}
 {const s0=step;step=function(){if(offen&&!da())offen=false;return s0.apply(this,arguments)}}
 return{auf,zu,reiter,stil:v=>{if(v)STIL=v;return STIL},daten,genau:i=>{genau=i==null?null:daten().L[i]},schieb:v=>{sc=v},feld,get offen(){return da()}}})();
