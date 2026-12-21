// Fallen Thrones - SURVIVAL: Anzeige im Kampf (Chat GERUEST), im Stil von hud_kampf.js (HUDK-Platten, HUDA-Ansagen). Nur Bild, liest nur Wv.srv und Wv.al (beim Gast aus dem Schnappschuss).
// Oben Welle, Gegner uebrig, Geld; in der Pause der Zaehler mit WEITER (und Platz fuer weitere Knoepfe aus SURV.pause.knoepfe); bei der Bosswelle ein Boss-Balken mit Namen.
// Varianten S5a (Tafel in der Mitte wie die Punktetafel des 3 gegen 3) und S5b (Leiste links oben, Fortschrittsbalken der Welle). ?s5=b
// =====================================================================================
// Varianten von SCHLIFF (F2 Toene, F3 Startkarte und Ansagen; Nutzer entscheidet gesammelt): ?f3=b oder Speicher davud_schliff {"f3":"b"}. Ohne Angabe gilt die Empfehlung
const FVAR=(()=>{const Q=new URLSearchParams(location.search),EMPF={f2:'a',f3:'a'};let S={};try{S=JSON.parse(store.get('davud_schliff')||'{}')||{}}catch(e){S={}}
 const v=k=>{const q=Q.get(k);return q&&/^[abc]$/.test(q)?q:S[k]||EMPF[k]||'a'};
 return{v,setz(k,x){S[k]=x;store.set('davud_schliff',JSON.stringify(S))},EMPF}})();

const SHUD=(()=>{
 const GOLD='#ffd040',ROT='#ff5a4a',GR='#7dff9a';
 const S=()=>Wv&&Wv.srv;
 const boss=()=>Wv.al.find(a=>a.mon&&a.boss&&a.act!=='die'&&a.hp>0)||null;
 const geld=()=>{const s=S();return s&&s.geld?s.geld[mySlot()]|0:0};
 // Muenze und Totenkopf, klein von Hand gemalt
 function muenze(x,y,r){circ(ctx,x,y,r+1,HUDK.DUN);circ(ctx,x,y,r,'#c8901c');circ(ctx,x,y,r*.72,GOLD);ctx.fillStyle='#fff4b0';ctx.fillRect(x-r*.35,y-r*.5,r*.3,r*.9)}
 function schaedel(x,y,s,c='#e8e0d0'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(ctx,0,-1,5.4,HUDK.DUN);circ(ctx,0,-1,4.6,c);ctx.fillStyle=c;ctx.fillRect(-2.8,1.5,5.6,3.4);ctx.fillStyle=HUDK.DUN;circ(ctx,-1.8,-1,1.3,HUDK.DUN);circ(ctx,1.8,-1,1.3,HUDK.DUN);ctx.fillRect(-.4,1.2,.8,1.6);for(const v of[-1.6,0,1.6])ctx.fillRect(v-.3,3.4,.6,1.6);ctx.restore()}
 // ---------------------------------------------------------- ANSAGEN (HUDA): beim Wechsel von Welle oder Phase, auf jedem Geraet selbst erkannt
 // Wellen-Ansage mit Monster-Zeichen und Boss-Ansage (Chat SCHLIFF): Was kommt, schickt der Host als Ereignis {a:'mz',n,L:[[art,anzahl,elite],...]}, weil die Warteliste nicht im Schnappschuss steht.
 // F3a: Pille wie im 3 gegen 3, darunter die Zeichen. F3b: breites Band quer durchs Bild, Zeichen groesser. Boss in beiden: rotes Band mit Namen gross
 let aW=null,aK='',A=null,MZ=null;
 function hoer(e){if(!e||!e.a||!Wv||!Wv.srv)return;const S=Wv.srv;
  if((e.a==='welle'||e.a==='boss')&&NET.role!=='guest'){const Z={};for(const[art,,el]of S.warte||[]){const z=Z[art]||(Z[art]=[art,0,0]);z[1]++;if(el)z[2]++}SURV.ev({a:'mz',n:e.n,L:Object.values(Z).sort((a,b)=>b[1]-a[1])})}
  else if(e.a==='mz')MZ={n:e.n,L:Array.isArray(e.L)?e.L:[]}}
 if(typeof SURV!=='undefined'&&SURV.hoer)SURV.hoer(hoer);
 // Deckel fuer die Monsterzahl aus der Grafik-Automatik (arena3d.js A3D.deckel): MAX() in survival.js nimmt ihn, sobald der Chat BAUTEN die Zeile dort einbaut
 if(typeof SURV!=='undefined')SURV.deckel=()=>typeof A3D!=='undefined'&&A3D.deckel?A3D.deckel():99;
 function ansagen(){const s=S();if(aW!==Wv){aW=Wv;aK='';A=null;MZ=null}const k=s.welle+':'+s.phase;if(k===aK)return;const alt=aK;aK=k;if(!alt&&s.phase==='pause'){A={s:'SURVIVAL - '+DIFF[s.df].n,c:GOLD,t:tick,D:150};return}
  if(s.phase==='kampf')A={s:'WELLE '+s.welle,c:'#9fe8ff',t:tick,D:FVAR.v('f3')==='b'?120:130,w:s.welle};else if(s.phase==='boss')A={s:'WELLE '+s.welle,c:ROT,t:tick,D:170,w:s.welle,boss:1};else if(s.phase==='pause'&&s.welle>0)A={s:'WELLE '+s.welle+' GESCHAFFT - PAUSE',c:GR,t:tick,D:130}}
 const bossArt=()=>{const b=boss();if(b)return b.art;try{return SWEL&&typeof MON!=='undefined'&&MON.boss?MON.boss(Wv.srv.w):'boss'}catch(e){return'boss'}};
 // ---------------------------------------------------------- MONSTER-ZEICHEN: klein von Hand gemalt, s = Massstab (1 = rund 14 Punkte hoch), el = Goldrand
 const MF={fisch:['#2f8a7a','#9fe0c8'],krabbe:['#c8502c','#ffb080'],aal:['#3a78b0','#e8ff60'],ritter:['#3c6a80','#8ae0f0'],kraken:['#6a2a8a','#e080ff'],skel:['#d8d0c0','#5a5040'],knight:['#6a7080','#d8d0c0'],giant:['#a89878','#4a4030'],boss:['#a89878','#ff4040']};
 function zeichen(art,x,y,s=1,el=0){const[a,b]=MF[art]||MF.skel,D=HUDK.DUN;ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(ctx,0,0,8.5,el?'#ffd040':D);circ(ctx,0,0,7.2,'#0c1a26');
  if(art==='fisch'){ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(-.5,.5,5,3.6,0,0,7);ctx.fill();poly(ctx,[{x:3.5,y:.5},{x:6.5,y:-3},{x:6.5,y:4}],a);poly(ctx,[{x:-3,y:-3},{x:0,y:-6},{x:1.5,y:-3}],b);circ(ctx,-3,-.4,1,b);ctx.fillStyle=b;ctx.fillRect(-6,-5,.9,9);ctx.fillRect(-7,-5,3,.9)}
  else if(art==='krabbe'){ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(0,1.5,4.6,3,0,0,7);ctx.fill();for(const q of[-1,1]){circ(ctx,q*5,-2.4,2.2,a);ctx.fillStyle='#0c1a26';ctx.fillRect(q*5-.4-(q>0?0:0),-4.6,.9,2);ctx.fillStyle=a;ctx.fillRect(q*3.4-.5,-1,1,2);for(const k of[0,1.6])ctx.fillRect(q*4+(q>0?0:-2),2.6+k,2,.8)}circ(ctx,-1.4,-.6,.8,b);circ(ctx,1.4,-.6,.8,b)}
  else if(art==='aal'){ctx.strokeStyle=a;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5.5,3);ctx.quadraticCurveTo(-3,-5,0,0);ctx.quadraticCurveTo(3,5,5.5,-3);ctx.stroke();for(const[q,w]of[[-3.6,0],[0,0],[3.6,0]])circ(ctx,q,w,.9,b);circ(ctx,5.4,-3.2,1.1,b)}
  else if(art==='ritter'||art==='knight'){ctx.fillStyle=a;ctx.beginPath();ctx.moveTo(-4.5,5);ctx.lineTo(-4.5,-2);ctx.quadraticCurveTo(0,-7,4.5,-2);ctx.lineTo(4.5,5);ctx.closePath();ctx.fill();ctx.fillStyle=b;ctx.fillRect(-3.2,-1,6.4,1.4);ctx.fillRect(-.5,.4,1,3);if(art==='ritter')poly(ctx,[{x:-1,y:-5.6},{x:0,y:-8},{x:1,y:-5.6}],b)}
  else if(art==='kraken'){circ(ctx,0,-1.6,4.4,a);for(const q of[-4,-2,0,2,4]){ctx.fillStyle=a;ctx.fillRect(q-.6,1.6,1.3,4-Math.abs(q)*.3)}circ(ctx,-1.6,-1.6,1.1,b);circ(ctx,1.6,-1.6,1.1,b)}
  else{ctx.restore();schaedel(x,y+.5,s*(art==='giant'||art==='boss'?1.05:.85),a);return}
  ctx.restore()}
 // Reihe der Zeichen mit Anzahl, Mitte (x,y). g = Groesse der Ziffern
 function reihe(L,x,y,s,g){const n=L.length,bw=(16+g*2.4)*s,b=n*bw;L.forEach(([art,z,el],i)=>{const X=x-b/2+i*bw+9*s;zeichen(art,X,y,s,el>0);txt('x'+z,X+9*s,y-g/2,g,el>0?GOLD:'#ffffff','left',HUDK.DUN)})}
 function ansage(){if(!A)return;const d=tick-A.t;if(d>A.D){A=null;return}const sb=SVAR.v('s5')==='b',L=MZ&&MZ.n===A.w?MZ.L.filter(z=>!(SURV.W(z[0])||{}).boss):null;
  if(A.boss)return bossAnsage(d);
  if(A.w&&FVAR.v('f3')==='b')return band(d,L);
  HUDA.banner(A.s,A.c,sb?36:62,d,A.D,A.c===ROT?10:8);
  if(A.w&&L&&L.length){const e=ease(clamp((d-6)/10,0,1))*ease(clamp((A.D-d)/10,0,1));if(e<=0)return;ctx.save();ctx.globalAlpha*=e;const y=(sb?36:62)+29,n=L.length,b=n*40+10;HUDK.platte(W/2-b/2,y-13,b,26,{r:13});reihe(L,W/2,y,1.35,7);ctx.restore()}}
 // F3b: Band quer, WELLE gross, Zeichen darunter
 function band(d,L){const D=A.D,e=ease(clamp(d/10,0,1)),o=ease(clamp((D-d)/12,0,1)),y=96;if(e*o<=0)return;ctx.save();ctx.globalAlpha*=Math.min(e,o);const X=(1-e)*-60+(1-o)*60;
  ctx.fillStyle='rgba(4,14,24,.82)';ctx.fillRect(-OX,y-30,CW,L&&L.length?66:44);ctx.fillStyle=A.c;ctx.fillRect(-OX,y-30,CW,2);ctx.fillRect(-OX,y+(L&&L.length?34:12),CW,2);
  ctx.translate(X,0);ST.gross(A.s,W/2,y-24,20,'#ffffff');if(L&&L.length)reihe(L,W/2,y+16,1.3,8);ctx.restore()}
 // Boss: rotes Band, BOSS klein, Name gross, kurz zitternd, das Zeichen links
 function bossAnsage(d){const D=A.D,e=ease(clamp(d/8,0,1)),o=ease(clamp((D-d)/14,0,1)),y=92,art=bossArt(),n=(SURV.W(art)||{}).n||'BOSS';if(e*o<=0)return;
  ctx.save();ctx.globalAlpha*=Math.min(e,o);const z=d<30?Math.sin(d*1.7)*(30-d)/30*2:0;
  const g=ctx.createLinearGradient(0,y-34,0,y+34);g.addColorStop(0,'rgba(60,4,12,.0)');g.addColorStop(.25,'rgba(70,6,14,.88)');g.addColorStop(.75,'rgba(70,6,14,.88)');g.addColorStop(1,'rgba(60,4,12,0)');ctx.fillStyle=g;ctx.fillRect(-OX,y-34,CW,68);
  ctx.fillStyle=ROT;ctx.fillRect(-OX,y-26,CW,1.5);ctx.fillRect(-OX,y+25,CW,1.5);
  const k=1+(1-ease(clamp(d/14,0,1)))*1.4;ctx.translate(W/2+z,y);ctx.scale(k,k);txt('WELLE '+A.w+' - BOSS',0,-22,7,'#ffb0a0','center',HUDK.DUN);ST.gross(n,0,-11,24,'#ffe0d8');
  const wb=n.length*12+20;zeichen(art,-wb-8,1,1.6);zeichen(art,wb+8,1,1.6);ctx.restore()}
 // ---------------------------------------------------------- S5a: Tafel oben in der Mitte (Welle | Gegner | Geld)
 function tafelA(V,s){const y=17,ph=s.phase,pz=ph==='pause';ANZ.tafel(W/2-66,y,132,24,true);   // so breit wie die 3-gegen-3-Tafel: die Lupe links bleibt frei
  HUDK.platte(W/2-66,y,40,24,{f:ph==='boss'?'#8a2030':'#1c4a6a',r:7});txt('WELLE',W/2-46,y+3,5,'#c8e4f0','center',null);HUDK.gross(String(Math.max(1,s.welle+(pz?1:0))),W/2-46,y+9,12,'#ffffff',1,HUDK.DUN);
  HUDK.platte(W/2-24,y,48,24,{r:8});if(pz){txt('PAUSE',W/2,y+3,5,'#a8ffc0','center',null);HUDK.gross(String(Math.ceil(s.pt/60)),W/2,y+9,12,s.pt<300&&s.pt%60<30?'#ffe070':'#ffffff',1+.2*Math.max(0,1-(s.pt%60)/10),HUDK.DUN)}
  else{schaedel(W/2-12,y+13,1);HUDK.gross(String(s.uebrig|0),W/2+7,y+7,12,'#ffffff',1,HUDK.DUN)}
  HUDK.platte(W/2+26,y,40,24,{f:'#5a420c',r:7});muenze(W/2+34,y+12,4);ANZ.zeile(String(geld()),W/2+51,y+8,22,GOLD,'center');
  if(s.rekord>0)txt('REKORD '+s.rekord,W/2,y+27,5,'#a3c0cc','center',HUDK.DUN)}
 // ---------------------------------------------------------- S5b: Leiste links oben, Balken zeigt, wie viel der Welle geschafft ist
 function tafelB(V,s){const x=-OX+6+Math.min(6,OX*.2),y=19,w=128,ph=s.phase,pz=ph==='pause';
  HUDK.platte(x,y,w,26,{f:ph==='boss'?'#5a1424':'#132a3c',r:8,rand:ph==='boss'?'#ff6a5a':null});
  ST.gross(pz?'PAUSE':'WELLE '+s.welle,x+8,y+3,10,pz?'#a8ffc0':'#ffffff','left');
  if(pz)txt('NAECHSTE: WELLE '+(s.welle+1)+' IN '+Math.ceil(s.pt/60),x+8,y+16,5,'#c8e4f0','left',null);
  else{const fr=clamp(1-(s.uebrig|0)/Math.max(s.tot|0,s.uebrig|0,1),0,1),bx=x+8,bw=w-40,by=y+17;ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,by-1,bw+2,6,3);ctx.fill();ctx.fillStyle='#24384a';HUDK.pfad(bx,by,bw,4,2);ctx.fill();ctx.fillStyle=ph==='boss'?ROT:'#5fd0ff';HUDK.pfad(bx,by,Math.max(4,bw*fr),4,2);ctx.fill();schaedel(x+w-24,y+18,.7);txt(String(s.uebrig|0),x+w-17,y+15,6,'#ffffff','left',null)}
  HUDK.platte(x,y+29,w,14,{f:'#3a2a08',r:7});muenze(x+10,y+36,3.6);txt(String(geld()),x+18,y+32,6,GOLD,'left',null);if(s.rekord>0)txt('REKORD '+s.rekord,x+w-8,y+33,5,'#c8b080','right',null)}
 // ---------------------------------------------------------- BOSS-BALKEN mit Namen
 function bossBalken(s){const b=boss();if(!b)return;const B=SVAR.v('s5')==='b',w=B?116:200,x=W/2-w/2,y=B?22:51,fr=clamp(b.hp/b.maxhp,0,1);
  HUDK.platte(x-4,y-1,w+8,B?20:18,{f:'#3a0c14',r:6,rand:'#ff6a5a'});txt(SURV.W(b.art).n,W/2,y+1,6,'#ffd0c8','center',HUDK.DUN);
  const by=y+9;ctx.fillStyle=HUDK.DUN;HUDK.pfad(x-1,by-1,w+2,(B?8:6)+2,4);ctx.fill();ctx.fillStyle='#2a0c10';HUDK.pfad(x,by,w,B?8:6,3);ctx.fill();ctx.fillStyle=fr<.5?'#ff3030':ROT;HUDK.pfad(x,by,Math.max(4,w*fr),B?8:6,3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+2,by+1,Math.max(0,w*fr-4),1.5)}
 // ---------------------------------------------------------- PAUSE: WEITER und weitere Knoepfe (SURV.pause.knoepfe: {n, kann(), los(), c})
 const KW=()=>SVAR.v('s5')==='b'?[W/2-50,21,100,20]:[W/2-50,80,100,20];   // A: unter der Ansage (HUDA), die nach jeder Welle kurz dort steht
 const knoepfe=()=>{const L=SURV.pause.knoepfe.filter(k=>!k.da||k.da()),[x,y,w,h]=KW();return L.map((k,i)=>({k,r:[x-(i+1)*(w*.8+6),y,w*.8,h]}))};
 function pause(V,s){if(s.phase!=='pause'||V.phase!=='fight')return;const me=V.P[mySlot()];if(!me)return;const[x,y,w,h]=KW(),P=V.P.filter(p=>p&&!p.gone),n=P.filter(p=>p.rd).length;
  ST.knopf(x,y,w,h,me.rd?(P.length>1?'BEREIT '+n+'/'+P.length:'BEREIT'):TOUCH.on?'WEITER':'WEITER [ENTER]',{art:me.rd?'aus':'gruen',g:7});
  for(const{k,r}of knoepfe())ST.knopf(...r,k.n,{art:k.kann&&!k.kann()?'aus':'norm',g:7})}
 function klick(){const V=Wv,s=S();if(!s||V.phase!=='fight'||s.phase!=='pause'||s.welle<0)return;const me=V.P[mySlot()];if(!me||me.gone)return;
  if(clickR(...ANZ.obR(...KW()))||anyP(['Enter'])){mouse.click=false;SWEL.weiter();return}for(const{k,r}of knoepfe())if(clickR(...ANZ.obR(...r))){mouse.click=false;if(!k.kann||k.kann())k.los()}}   // obR: die Knoepfe werden in ANZ.oben gemalt (kleiner, weiter oben), der Klick kommt in Bildmassen (Hauptchat 21.12.)
 {const s0=stepArena;stepArena=function(){s0();if(scene==='arena'&&S())klick()}}
 // ---------------------------------------------------------- EINHAENGEN (HUDK und drawKO kommen nach dieser Datei, also erst beim Rundenstart)
 let ok=false;
 function haken(){if(ok||typeof HUDK==='undefined')return;ok=true;
  const t0=HUDK.tafel;HUDK.tafel=function(V,me){const s=S();if(!s)return t0(V,me);if(s.phase==='aus'||V.phase==='intro')return;   // Ergebnis steht oder Startkarte laeuft: keine Tafel darueber
  ansagen();(SVAR.v('s5')==='b'?tafelB:tafelA)(V,s);if(s.phase==='boss'||boss())bossBalken(s);pause(V,s);ansage()};
  const k0=drawKO;drawKO=function(V,me){if(!S())return k0(V,me);const t=me.at|0;
   HUDKO.ko({titel:'K.O.',name:'WARTE AUF DAS WELLENENDE',nf:'#ffb0b8',q:null,unten:'DEIN TEAM KAEMPFT WEITER',t:Math.max(1,t),bild:(x,y,w,h)=>schaedel(x+w/2,y+h*.5,w/12,'#e8d8d0')})}}
 // Liegt die Maus (mouse.x, mouse.y) auf WEITER oder einem Pause-Knopf? (Hauptchat 21.12.: BAU und HAENDLER fragen das, bevor sie einen Klick auf der Karte nehmen, sonst schnappen die Bauplatz-Ringe hinter den Knoepfen den Klick weg)
 const knopfDa=()=>{const s=S();if(!s||s.phase!=='pause'||!Wv||Wv.phase!=='fight')return false;if(inR(...ANZ.obR(...KW())))return true;for(const{r}of knoepfe())if(inR(...ANZ.obR(...r)))return true;return false};
 return{haken,muenze,schaedel,KW,zeichen,reihe,knopfDa}})();
