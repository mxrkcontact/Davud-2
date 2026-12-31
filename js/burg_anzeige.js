// Fallen Thrones - BURG GEGEN BURG: Anzeige (abschaltbar mit ?burg=0). Erklaerung vor dem ersten Sturm, wer stuermt, Uhr, Leben des Throns, Ansagen, Namen und Leben der Burg-Dinge. Nur Bild und der Knopf LOS. Regeln: burg_sturm.js
// Oben in der Mitte und links sitzt die Tafel an denselben Stellen wie im ARENA-KAMPF (survival_hud.js ruft SDARENA.hud), damit bleibt sie auch neben der Kamera-Aussparung des iPhones frei.
// =====================================================================================
const BSHUD=(()=>{
 const B=BSTURM,BLAU='#4fa8ff',ROT='#ff6a5a',GOLD='#ffd040',GR='#7dff9a',WEISS='#e8f2f8';
 const stuermt=K=>K.an===SDUELL.ich(),LX=()=>-OX+6+Math.min(6,OX*.2),pro=v=>Math.round(v*100)+'%',sek=t=>Math.max(0,Math.ceil(t/60));
 function balken(x,y,w,h,f,c){ctx.fillStyle=HUDK.DUN;HUDK.pfad(x-1,y-1,w+2,h+2,h/2);ctx.fill();ctx.fillStyle='#16222e';HUDK.pfad(x,y,w,h,h/2);ctx.fill();if(f>0){ctx.fillStyle=c;HUDK.pfad(x,y,Math.max(h,w*Math.min(1,f)),h,h/2);ctx.fill()}}
 const punkte=(x,y,n,c)=>{for(let i=0;i<SDARENA.SIEGE;i++){circ(ctx,x+i*9,y,3.4,HUDK.DUN);circ(ctx,x+i*9,y,2.6,i<n?c:'#33485a')}};
 // ---------------------------------------------------------- TAFEL oben: links Kampf und Siege, in der Mitte wer stuermt, Uhr und Thron
 // Was der zweite Sturm schlagen muss
 const ziel=K=>{const e=K.erg[0];return!e?'':e.weg?'SCHNELLER ALS '+sek(e.zeit)+' S':e.sch<.005?'1 TREFFER AM THRON':'MEHR ALS '+pro(e.sch)+' SCHADEN'};
 const kurz=K=>{const e=K.erg[0],w=stuermt(K);return e.weg?(w?'IHR HABT ':'SIE HABEN ')+sek(e.zeit)+' S':(w?'IHR BRAUCHT ':'SIE BRAUCHEN ')+(e.sch<.005?'1 TREFFER':pro(e.sch))};
 function tafel(V){const K=V.ka,i=SDUELL.ich(),x=LX(),an=stuermt(K),c=an?GOLD:BLAU,t=K.thron,f=Math.max(0,t.hp)/t.maxhp,zi=K.st?ziel(K):'',h=zi?41:33;
  HUDK.platte(x,19,128,26,{f:'#3a2410',r:8,rand:'#c08a30'});ST.gross('BURGSTURM',x+8,22,10,'#ffe9a0','left');txt('STURM '+(K.st+1)+' VON 2',x+8,35,5,'#e8d0a0','left',null);punkte(x+86,37,V.du.siege[i],BLAU);punkte(x+108,37,V.du.siege[1-i],ROT);
  HUDK.platte(W/2-58,19,116,h,{f:an?'#3a2a0c':'#102c48',r:9,rand:c});txt(an?'IHR STUERMT':'IHR VERTEIDIGT',W/2-51,23.5,5,an?'#ffe48a':'#a8d8ff','left',null);const z=K.ph==='kampf'?sek(K.t):0;txt(K.ph==='kampf'?z+' S':K.ph==='zeig'?'IN '+sek(K.t):'ENDE',W/2+52,22.5,K.ph==='kampf'?7:5,z&&z<=10?ROT:'#ffffff','right',null);
  drawCrown(W/2-45,42,.62);balken(W/2-34,36,86,8,f,f<.35?ROT:GOLD);txt(pro(f),W/2+9,37.4,5,'#ffffff','center',HUDK.DUN);if(zi)ANZ.zeile(kurz(K),W/2,48.5,106,'#ffd8a0','center',5);
  if(AN){const d=tick-AN.t;if(d>AN.D||d<0)AN=null;else HUDA.banner(AN.s,AN.c,h+26,d,AN.D,8)}}
 let AN=null,NACH=null;const sag=(s,c,D=130)=>{AN={s,c,t:tick,D}};
 B.hoer((a,x)=>{const K=B.ka(),an=K&&stuermt(K);
  if(a==='los')sag(an?'STUERMT DIE BURG!':'SCHUETZT DEN THRON!',an?GOLD:BLAU);
  else if(a==='torweg')sag(an?'DAS TOR IST OFFEN - ZUM THRON!':'DAS TOR IST GEFALLEN!',an?GR:ROT);
  else if(a==='steinweg')sag('SCHILDSTEIN ZERSTOERT - NOCH '+B.steine(),an?GR:ROT);
  else if(a==='welle')sag('DER THRON SCHLAEGT ZURUECK!',GOLD);
  else if(a==='fertig'){const w=x.w;NACH={t:tick,s:w<0?'UNENTSCHIEDEN - KEIN SIEG':w===SDUELL.ich()?'BURGSTURM GEWONNEN!':'BURGSTURM VERLOREN',c:w<0?'#c8dce6':w===SDUELL.ich()?GR:ROT}}});
 // ---------------------------------------------------------- NAMEN UND LEBEN an den Dingen selbst
 function schild(x,y,z,s,c,f,g=5,oben=0,u=B.ka().st?80:72){const q=A3D.on?A3D.toScreen(x,y,z):null;if(!q||q.x<-OX+20||q.x>W+OX-20||q.y>H-14)return;if(q.y<u){if(!oben||q.y<u-oben)return;q.y=u}   // Tor und Thron: ragt das Schild unter die Tafel oben, rutscht es darunter
  const b=Math.max(34,s.length*g+8),h=f==null?g+5:g+11;HUDK.platte(q.x-b/2,q.y-h,b,h,{f:'#0c1824',r:4,a:.8});txt(s,q.x,q.y-h+2.4,g,c,'center',null);if(f!=null)balken(q.x-b/2+4,q.y-6,b-8,3.4,f,f<.35?ROT:c)}
 function dinge(K){if(K.ph==='ende')return;const an=stuermt(K),hc=an?'#ffb0a0':'#a8d8ff';
  for(const o of K.ob)if(B.lebt(o))schild(o.x,o.y,o.z+(o.burg==='thron'?86:o.burg==='tor'?66:62),o.name,o.burg==='thron'?GOLD:hc,o.hp/o.maxhp,5,o.burg==='stein'?0:60);
  const kreis=(q,s,geht)=>schild(q.x+(an?22:-22),q.y,K3D.hAt(q.x,q.y),q.ruhe>0?s+' '+sek(q.ruhe):s,geht?GR:'#8fa4b0',null);
  if(an){if(B.hat('katapult'))kreis(K.kata,'KATAPULT',!(K.kata.ruhe>0))}else{if(B.hat('pech'))kreis(K.kessel,'PECH GIESSEN',!(K.kessel.ruhe>0));if(B.lebt(K.tor)&&K.tor.hp<K.tor.maxhp&&K.flick.rest>0)kreis(K.flick,'TOR FLICKEN',true)}}
 // ---------------------------------------------------------- ERKLAERUNG vor dem ersten Sturm: ein Bild und drei Zeilen
 const P={w:308,h:186},px=()=>W/2-P.w/2,py=44,KN=()=>[W/2-44,py+P.h-27,88,21],lang=K=>K.n===1&&!K.st&&K.ph==='zeig';
 function haus(x,y,k,f){ctx.save();ctx.translate(x,y);ctx.scale(k,k);f();ctx.restore()}
 const re=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},vieleck=(L,c)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
 function figur(x,y,c,r){circ(ctx,x,y-12,4.4,HUDK.DUN);circ(ctx,x,y-12,3.5,'#f0c8a0');vieleck([[x-5.4,y+1],[x-4,y-8.4],[x+4,y-8.4],[x+5.4,y+1]],HUDK.DUN);vieleck([[x-4.2,y],[x-3.2,y-7.6],[x+3.2,y-7.6],[x+4.2,y]],c);Lp(ctx,{x:x+r*4,y:y-4},{x:x+r*11,y:y-12},2.6,HUDK.DUN);Lp(ctx,{x:x+r*4,y:y-4},{x:x+r*11,y:y-12},1.4,'#f0f6fa')}
 function pfeil(x,y,b,c){const d=Math.sin(tick*.14)*2;vieleck([[x+d,y],[x+9+d,y-8],[x+9+d,y-3.4],[x+b+d,y-3.4],[x+b+d,y+3.4],[x+9+d,y+3.4],[x+9+d,y+8]],c)}
 // Von der Seite: links der Thron unter der Kuppel, Turm, Mauer mit Tor, rechts die Angreifer mit Pfeil
 function bild(x,y,w,h,an,hat=B.hat){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#1c3a5c');g.addColorStop(1,'#3a6a84');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);const b=y+h-10;re(x,b,w,10,'#4a5a44');re(x,b,w,2,'#6a8058');
  const tx=x+46;if(hat('steine')){ctx.globalAlpha=.3;ctx.fillStyle='#8fe0ff';ctx.beginPath();ctx.arc(tx,b,33,Math.PI,0);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#bff0ff';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(tx,b,33,Math.PI,0);ctx.stroke()}
  re(tx-12,b-4,24,4,'#6c727c');re(tx-9,b-28,6,25,'#f0c040');re(tx-9,b-14,17,4,'#b02838');re(tx+5,b-14,3,11,'#f0c040');vieleck([[tx-10,b-28],[tx-10,b-35],[tx-7.5,b-31],[tx-6,b-37],[tx-4.5,b-31],[tx-2,b-35],[tx-2,b-28]],'#ffe070');
  for(const u of[92,-0])if(u){re(x+u,b-34,16,34,'#8a909a');for(const v of[0,6,12])re(x+u+v-.5,b-39,4.5,5,'#a4a8ae');re(x+u+6,b-26,4,8,'#22303c')}
  figur(x+126,b,an?ROT:BLAU,1);figur(x+142,b,an?ROT:BLAU,1);
  re(x+164,b-40,12,40,'#7a828c');re(x+194,b-40,12,40,'#7a828c');re(x+162,b-45,16,6,'#d0a040');re(x+192,b-45,16,6,'#d0a040');re(x+176,b-32,18,32,'#8a5a30');for(const v of[-26,-14,-5])re(x+176,b+v,18,2.6,'#4a4e58');
  for(const u of[244,260,276])figur(x+u,b,an?BLAU:ROT,-1);pfeil(x+209,b-22,26,an?GOLD:ROT);ctx.restore();ctx.strokeStyle='#5f8090';ctx.lineWidth=1;ctx.strokeRect(x,y,w,h)}
 // Welche Kreise es gibt, je nachdem was angeschaltet ist
 const kreise=an=>{const p=B.hat('pech'),f=B.hat('flicken');return an?B.hat('katapult')?['STELL DICH IN DEN KREIS: DAS KATAPULT SCHIESST','KREIS AM KATAPULT: STEIN WERFEN']:['WER FAELLT, KOMMT AM TOR WIEDER','']:p&&f?['STELL DICH IN DIE KREISE: PECH UND TOR FLICKEN','KREISE AM TOR: PECH GIESSEN UND TOR FLICKEN']:p?['STELL DICH IN DEN KREIS: PECH GIESSEN','KREIS AM TOR: PECH GIESSEN']:f?['STELL DICH IN DEN KREIS: TOR FLICKEN','KREIS AM TOR: TOR FLICKEN']:['WER FAELLT, KOMMT AM THRON WIEDER','']};
 function erklaerung(K){const d=K.t0-K.t,u=ease(clamp(d/12,0,1)),an=stuermt(K),x=px(),y=py;if(u<=0)return;ctx.save();ctx.globalAlpha*=u*.55;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=u;ST.tafel(x,y,P.w,P.h,{c:an?GOLD:BLAU,bg:'rgba(6,18,30,.95)'});
  ST.gross(an?'STUERMT IHRE BURG':'SCHUETZT EURE BURG',W/2,y+8,13,an?GOLD:'#a8d8ff');bild(x+10,y+29,P.w-20,62,an);
  [an?'BRECHT DAS TOR AUF UND ZERSTOERT DEN THRON':'HALTET DAS TOR UND DEN THRON',(an?'DANACH STUERMEN SIE EURE BURG':'DANACH STUERMT IHR IHRE BURG')+' - SCHNELLER GEWINNT',kreise(an)[0]].forEach((s,i)=>{const Y=y+99+i*18;circ(ctx,x+18,Y+4,6.4,HUDK.DUN);circ(ctx,x+18,Y+4,5.4,an?'#a87820':'#2a6aa8');txt(String(i+1),x+18.3,Y+.8,6,'#ffffff','center',null);ANZ.zeile(s,x+30,Y,P.w-40,WEISS,'left',7)});
  {const n=B.menschen().length,da=n-Math.max(0,B.offen(K)<0?n:B.offen(K)),ich=K.los&&K.los[mySlot()];ST.knopf(...KN(),n>1&&da?(ich?'WARTE ':'LOS  ')+da+'/'+n+'  '+sek(K.t):'LOS  '+sek(K.t),{art:ich&&n>1?'aus':'gruen',g:n>1&&da?7:8})}ctx.restore()}
 // Zwischen den Stuermen: gross, wer jetzt dran ist
 function gross(s,c,u1,d,D,u2){const e=ease(clamp(d/14,0,1)),o=ease(clamp((D-d)/12,0,1));ctx.save();ctx.globalAlpha*=Math.min(e,o);ST.schleier('o',120,.5);const k=1+(1-e)*1.4;ctx.save();ctx.translate(W/2,92);ctx.scale(k,k);ST.gross(s,0,-12,s.length>16?15:19,c);ctx.restore();if(u1){const b=u1.length*7+22;HUDK.platte(W/2-b/2,116,b,17,{f:'#0c1c2c',r:8});txt(u1,W/2,121,7,WEISS,'center',null)}if(u2){const b=u2.length*6+22;HUDK.platte(W/2-b/2,136,b,15,{f:'#0c1c2c',r:7});txt(u2,W/2,140.5,6,GR,'center',null)}ctx.restore()}
 function mitte(K){const an=stuermt(K);if(K.ph==='zeig'){if(lang(K))return erklaerung(K);const d=K.t0-K.t,zi=ziel(K);gross(an?'JETZT STUERMT IHR!':'JETZT VERTEIDIGT IHR!',an?GOLD:BLAU,zi?(an?'EUER ZIEL: ':'GEGNER BRAUCHT: ')+zi:'START IN '+sek(K.t),d,K.t0,kreise(an)[1])}
  else if(K.ph==='ende'){const e=K.erg[K.st],gut=e.weg===an;gross(e.weg?'THRON ZERSTOERT!':'DER THRON HAELT!',gut?GR:ROT,e.weg?'NACH '+sek(e.zeit)+' SEKUNDEN':pro(e.sch)+' SCHADEN AM THRON',B.WERTE.ENDE-K.t,B.WERTE.ENDE)}}
 const imKnopf=q=>{const K=B.ka();if(!K||!lang(K)||scene!=='arena')return false;const[x,y,w,h]=KN();return q.x>=x-4&&q.x<=x+w+4&&q.y>=y-4&&q.y<=y+h+4};
 {
  {const h0=SDARENA.hud;SDARENA.hud=function(V,S){return V.ka&&V.ka.sturm?V.ka.ob&&tafel(V):h0(V,S)}}
  // Kleine Tafel links im Survival: wann der naechste Sturm kommt
  {const z0=SDARENA.zeile;SDARENA.zeile=function(x,y,w){if(!B.gilt())return z0(x,y,w);const V=Wv,A=SDARENA.ALLE,i=SDUELL.ich(),n=(Math.max(V.du.kw|0,0)+1)*A,j=n<V.srv.welle?Math.ceil(V.srv.welle/A)*A:n;HUDK.platte(x,y,w,22,{f:'#2a2210',r:6,rand:'#8a6a20'});txt(SDARENA.dran()?'GLEICH: BURGSTURM':'BURGSTURM NACH WELLE '+j,x+w/2,y+4,5,GOLD,'center',null);txt('SIEGE',x+w/2,y+13,5,'#e8d0a0','center',null);punkte(x+w/2-30,y+15.5,V.du.siege[i],BLAU);punkte(x+w/2+21,y+15.5,V.du.siege[1-i],ROT)}}
  {const h0=arenaHUD;arenaHUD=function(){const K=B.ka();if(K&&K.ob&&Wv.phase==='fight')dinge(K);h0();try{if(K&&K.ob&&Wv.phase==='fight')mitte(K);else if(NACH){const d=tick-NACH.t;if(d>210||d<0||!Wv||!Wv.du)NACH=null;else if(Wv.phase==='fight')HUDA.banner(NACH.s,NACH.c,62,d,210,9)}}catch(e){console.error('BURG Anzeige',e)}}}
  // Solange Erklaerung oder Ankuendigung stehen, bleiben Entwicklungs-Karten, ihr Knopf und die Live-Karte zu (survival_evo.js und survival_duell_karte.js fragen SDBILD.offen)
  {const o0=SDBILD.offen;SDBILD.offen=()=>{const K=B.ka();return!!K&&K.ph==='zeig'||o0()}}
  // LOS: Finger, Maus, Enter oder Leertaste
  {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&imKnopf(q)}}
  {const s0=stepArena;stepArena=function(){const K=B.ka();if(K&&lang(K)&&scene==='arena'&&(mouse.click&&imKnopf(mouse)||pressed.has('Enter')||pressed.has('Space'))){mouse.click=false;pressed.delete('Enter');pressed.delete('Space');B.weiter();sfx('select')}return s0()}}
  // K.o.: im Sturm sagt die Tafel, wann es weitergeht
  {const k0=HUDKO.ko;HUDKO.ko=function(o){const K=B.ka(),me=K&&SDUELL.alleP()[mySlot()];if(me&&me.down&&me.bgR>0)o=Object.assign({},o,{name:'GLEICH ZURUECK',unten:me.side===K.an?'AM TOR':'AM THRON',sek:Math.max(1,sek(me.rsp)),q:clamp(me.rsp/me.bgR,0,1)});return k0(o)}}
  {const s0=startArena;startArena=function(c){AN=NACH=null;return s0(c)}}
 }
 return{KN,imKnopf,balken,schild,bild,gross}})();   // balken, schild, bild, gross auch fuer burg_3g3_bild.js
