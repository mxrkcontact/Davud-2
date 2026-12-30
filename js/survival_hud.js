// Fallen Thrones - SURVIVAL: Anzeige im Kampf (Chat GERUEST), im Stil von hud_kampf.js (HUDK-Platten, HUDA-Ansagen). Nur Bild, liest nur Wv.srv und Wv.al (beim Gast aus dem Schnappschuss).
// Oben Welle, Gegner uebrig, Geld; in der Pause der Zaehler mit BEREIT (0/2) (und Platz fuer weitere Knoepfe aus SURV.pause.knoepfe); bei der Bosswelle ein Boss-Balken mit Namen.
// Gewaehlt am 21.12.2026: S5b (Leiste links oben, Fortschrittsbalken der Welle) und Wellen-Ansage F3a (Pille plus Platte mit Monster-Zeichen). Schalter davud_survvar/davud_schliff entfernt.
// =====================================================================================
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
 // F3a: Pille wie im 3 gegen 3, darunter die Zeichen. Boss: rotes Band mit Namen gross
 let aW=null,aK='',A=null,MZ=null;
 function hoer(e){if(!e||!e.a||!Wv||!Wv.srv)return;const S=Wv.srv;
  if((e.a==='welle'||e.a==='boss')&&NET.role!=='guest'){const Z={};for(const[art,,el]of S.warte||[]){const z=Z[art]||(Z[art]=[art,0,0]);z[1]++;if(el)z[2]++}SURV.ev({a:'mz',n:e.n,L:Object.values(Z).sort((a,b)=>b[1]-a[1])})}
  else if(e.a==='mz')MZ={n:e.n,L:Array.isArray(e.L)?e.L:[]}}
 if(typeof SURV!=='undefined'&&SURV.hoer)SURV.hoer(hoer);
 // Deckel fuer die Monsterzahl aus der Grafik-Automatik (arena3d.js A3D.deckel): MAX() in survival.js nimmt ihn, sobald der Chat BAUTEN die Zeile dort einbaut
 if(typeof SURV!=='undefined')SURV.deckel=()=>typeof A3D!=='undefined'&&A3D.deckel?A3D.deckel():99;
 const vor=()=>!!Wv.du&&SDUELL.frueh();   // GEGENEINANDER: eigene Welle geschafft, der Gegner kaempft noch
 function ansagen(){const s=S();if(aW!==Wv){aW=Wv;aK='';A=null;MZ=null}const k=s.welle+':'+s.phase;if(k===aK)return;const alt=aK;aK=k;if(!alt&&s.ein)return;   // mitten hinein aus dem Film (survival_einstieg.js): keine Ansage ueber dem Kampf
  if(!alt&&s.phase==='pause'){A={s:(Wv.du?'GEGENEINANDER - ':'SURVIVAL - ')+DIFF[s.df].n,c:GOLD,t:tick,D:150};return}
  if(s.phase==='kampf')A={s:'WELLE '+s.welle,c:'#9fe8ff',t:tick,D:130,w:s.welle};else if(s.phase==='boss')A={s:'WELLE '+s.welle,c:ROT,t:tick,D:170,w:s.welle,boss:1};else if(s.phase==='pause'&&s.welle>0&&!vor())A={s:'WELLE '+s.welle+' GESCHAFFT - PAUSE',c:GR,t:tick,D:130}}
 const bossArt=()=>{const b=boss();if(b)return b.art;try{return SWEL&&typeof MON!=='undefined'&&MON.boss?MON.boss(Wv.srv.w,Wv.srv.welle):'boss'}catch(e){return'boss'}};
 // ---------------------------------------------------------- MONSTER-ZEICHEN: klein von Hand gemalt, s = Massstab (1 = rund 14 Punkte hoch), el = Goldrand
 const MF={fisch:['#2f8a7a','#9fe0c8'],krabbe:['#c8502c','#ffb080'],aal:['#3a78b0','#e8ff60'],ritter:['#3c6a80','#8ae0f0'],kraken:['#6a2a8a','#e080ff'],skel:['#d8d0c0','#5a5040'],knight:['#6a7080','#d8d0c0'],giant:['#a89878','#4a4030'],boss:['#a89878','#ff4040']};
 function zeichen(art,x,y,s=1,el=0){const[a,b]=MF[art]||MF.skel,D=HUDK.DUN;ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(ctx,0,0,8.5,el?'#ffd040':D);circ(ctx,0,0,7.2,'#0c1a26');
  if(typeof MZEICHEN!=='undefined'&&MZEICHEN[art]){MZEICHEN[art]();ctx.restore();return}   // survival_zeichen.js: Magma und Runde 4
  if(art==='fisch'){ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(-.5,.5,5,3.6,0,0,7);ctx.fill();poly(ctx,[{x:3.5,y:.5},{x:6.5,y:-3},{x:6.5,y:4}],a);poly(ctx,[{x:-3,y:-3},{x:0,y:-6},{x:1.5,y:-3}],b);circ(ctx,-3,-.4,1,b);ctx.fillStyle=b;ctx.fillRect(-6,-5,.9,9);ctx.fillRect(-7,-5,3,.9)}
  else if(art==='krabbe'){ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(0,1.5,4.6,3,0,0,7);ctx.fill();for(const q of[-1,1]){circ(ctx,q*5,-2.4,2.2,a);ctx.fillStyle='#0c1a26';ctx.fillRect(q*5-.4-(q>0?0:0),-4.6,.9,2);ctx.fillStyle=a;ctx.fillRect(q*3.4-.5,-1,1,2);for(const k of[0,1.6])ctx.fillRect(q*4+(q>0?0:-2),2.6+k,2,.8)}circ(ctx,-1.4,-.6,.8,b);circ(ctx,1.4,-.6,.8,b)}
  else if(art==='aal'){ctx.strokeStyle=a;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5.5,3);ctx.quadraticCurveTo(-3,-5,0,0);ctx.quadraticCurveTo(3,5,5.5,-3);ctx.stroke();for(const[q,w]of[[-3.6,0],[0,0],[3.6,0]])circ(ctx,q,w,.9,b);circ(ctx,5.4,-3.2,1.1,b)}
  else if(art==='ritter'||art==='knight'){ctx.fillStyle=a;ctx.beginPath();ctx.moveTo(-4.5,5);ctx.lineTo(-4.5,-2);ctx.quadraticCurveTo(0,-7,4.5,-2);ctx.lineTo(4.5,5);ctx.closePath();ctx.fill();ctx.fillStyle=b;ctx.fillRect(-3.2,-1,6.4,1.4);ctx.fillRect(-.5,.4,1,3);if(art==='ritter')poly(ctx,[{x:-1,y:-5.6},{x:0,y:-8},{x:1,y:-5.6}],b)}
  else if(art==='kraken'){circ(ctx,0,-1.6,4.4,a);for(const q of[-4,-2,0,2,4]){ctx.fillStyle=a;ctx.fillRect(q-.6,1.6,1.3,4-Math.abs(q)*.3)}circ(ctx,-1.6,-1.6,1.1,b);circ(ctx,1.6,-1.6,1.1,b)}
  else{ctx.restore();schaedel(x,y+.5,s*(art==='giant'||art==='boss'?1.05:.85),a);return}
  ctx.restore()}
 // Reihe der Zeichen mit Anzahl, Mitte (x,y). g = Groesse der Ziffern
 function reihe(L,x,y,s,g){const n=L.length,bw=(16+g*2.4)*s,b=n*bw;L.forEach(([art,z,el],i)=>{const X=x-b/2+i*bw+9*s;zeichen(art,X,y,s,el>0);txt('x'+z,X+9*s,y-g/2,g,el>0?GOLD:'#ffffff','left',HUDK.DUN)})}
 function ansage(){if(!A)return;const d=tick-A.t;if(d>A.D){A=null;return}const L=MZ&&MZ.n===A.w?MZ.L.filter(z=>!(SURV.W(z[0])||{}).boss):null;
  if(A.boss)return bossAnsage(d);if(A.w&&typeof SHELDB!=='undefined'&&SHELDB.ist(A.w)){A.D=170;return SHELDB.ansage(d,A)}   // Helden-Welle (survival_helden_bild.js)
  HUDA.banner(A.s,A.c,36,d,A.D,A.c===ROT?10:8);
  if(A.w&&L&&L.length){const e=ease(clamp((d-6)/10,0,1))*ease(clamp((A.D-d)/10,0,1));if(e<=0)return;ctx.save();ctx.globalAlpha*=e;const y=36+29,n=L.length,b=n*40+10;HUDK.platte(W/2-b/2,y-13,b,26,{r:13});reihe(L,W/2,y,1.35,7);ctx.restore()}}
 // Boss: rotes Band, BOSS klein, Name gross, kurz zitternd, das Zeichen links
 function bossAnsage(d){const D=A.D,e=ease(clamp(d/8,0,1)),o=ease(clamp((D-d)/14,0,1)),y=92,art=bossArt(),n=(SURV.W(art)||{}).n||'BOSS';if(e*o<=0)return;
  ctx.save();ctx.globalAlpha*=Math.min(e,o);const z=d<30?Math.sin(d*1.7)*(30-d)/30*2:0;
  const g=ctx.createLinearGradient(0,y-34,0,y+34);g.addColorStop(0,'rgba(60,4,12,.0)');g.addColorStop(.25,'rgba(70,6,14,.88)');g.addColorStop(.75,'rgba(70,6,14,.88)');g.addColorStop(1,'rgba(60,4,12,0)');ctx.fillStyle=g;ctx.fillRect(-OX,y-34,CW,68);
  ctx.fillStyle=ROT;ctx.fillRect(-OX,y-26,CW,1.5);ctx.fillRect(-OX,y+25,CW,1.5);
  const k=1+(1-ease(clamp(d/14,0,1)))*1.4;ctx.translate(W/2+z,y);ctx.scale(k,k);txt('WELLE '+A.w+' - BOSS',0,-22,7,'#ffb0a0','center',HUDK.DUN);ST.gross(n,0,-11,24,'#ffe0d8');
  const wb=n.length*12+20;zeichen(art,-wb-8,1,1.6);zeichen(art,wb+8,1,1.6);ctx.restore()}
 // ---------------------------------------------------------- Leiste links oben (S5b), Balken zeigt, wie viel der Welle geschafft ist
 const LX=()=>-OX+6+Math.min(6,OX*.2);
 const laden=()=>typeof HAENDLER!=='undefined'&&HAENDLER.offen()||typeof SUPG!=='undefined'&&SUPG.offen();   // die Leiste des Haendlers und das Ausbau-Fenster liegen links darueber: Leiste und Pause-Knoepfe so lange weg
 function tafel(V,s){const x=LX(),y=19,w=128,ph=s.phase,pz=ph==='pause';
  HUDK.platte(x,y,w,26,{f:ph==='boss'?'#5a1424':'#132a3c',r:8,rand:ph==='boss'?'#ff6a5a':null});
  ST.gross(pz?vor()?'GESCHAFFT':'PAUSE':'WELLE '+s.welle,x+8,y+3,10,pz?'#a8ffc0':'#ffffff','left');
  if(pz)txt(vor()?'JETZT EINKAUFEN':(V.du&&V.du.ar&&SDARENA.dran()?typeof BSTURM!=='undefined'&&BSTURM.gilt()?'BURGSTURM':'ARENA-KAMPF':'NAECHSTE: WELLE '+(s.welle+1))+' IN '+Math.ceil(s.pt/60),x+8,y+16,5,'#c8e4f0','left',null);
  else{const fr=clamp(1-(s.uebrig|0)/Math.max(s.tot|0,s.uebrig|0,1),0,1),bx=x+8,bw=w-40,by=y+17;ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,by-1,bw+2,6,3);ctx.fill();ctx.fillStyle='#24384a';HUDK.pfad(bx,by,bw,4,2);ctx.fill();ctx.fillStyle=ph==='boss'?ROT:'#5fd0ff';HUDK.pfad(bx,by,Math.max(4,bw*fr),4,2);ctx.fill();schaedel(x+w-24,y+18,.7);txt(String(s.uebrig|0),x+w-17,y+15,6,'#ffffff','left',null)}
  HUDK.platte(x,y+29,w,14,{f:'#3a2a08',r:7});muenze(x+10,y+36,3.6);txt(String(geld()),x+18,y+32,6,GOLD,'left',null);if(s.rekord>0)txt('REKORD '+s.rekord,x+w-8,y+33,5,'#c8b080','right',null);if(V.du)SDBILD.leiste(x,y,w)}   // GEGENEINANDER (survival_duell_bild.js): Seelen neben dem Gold, darunter die Gegnerseite
 // ---------------------------------------------------------- BOSS-BALKEN mit Namen
 function bossBalken(s){const b=boss();if(!b)return;const w=116,x=W/2-w/2,y=22,fr=clamp(b.hp/b.maxhp,0,1);
  HUDK.platte(x-4,y-1,w+8,20,{f:'#3a0c14',r:6,rand:'#ff6a5a'});txt(SURV.W(b.art).n,W/2,y+1,6,'#ffd0c8','center',HUDK.DUN);
  const by=y+9;ctx.fillStyle=HUDK.DUN;HUDK.pfad(x-1,by-1,w+2,10,4);ctx.fill();ctx.fillStyle='#2a0c10';HUDK.pfad(x,by,w,8,3);ctx.fill();ctx.fillStyle=fr<.5?'#ff3030':ROT;HUDK.pfad(x,by,Math.max(4,w*fr),8,3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+2,by+1,Math.max(0,w*fr-4),1.5)}
 // ---------------------------------------------------------- PAUSE: BEREIT mit Zaehler (wie viele von allen, Mitspieler vom Computer zaehlen mit) und weitere Knoepfe (SURV.pause.knoepfe: {n, kann(), los(), c})
 const KW=()=>[W/2-50,21,100,20];   // oben in der Mitte (die Leiste steht links)
 // BAUEN, HAENDLER usw. stehen in einer Reihe direkt unter der Leiste links oben, so breit wie sie (links daneben liegt der Zoom-Knopf, rechts WEITER)
 const knoepfe=()=>{const L=SURV.pause.knoepfe.filter(k=>!k.da||k.da()),n=L.length,g=4,bw=(128-(n-1)*g)/Math.max(1,n),x=LX();return L.map((k,i)=>({k,r:[x+i*(bw+g),66+(Wv.du?SDBILD.hoehe():0),bw,18]}))};
 function pause(V,s){if(s.phase!=='pause'||V.phase!=='fight')return;const me=V.P[mySlot()];if(!me)return;const[x,y,w,h]=KW(),P=(V.du?SDUELL.alleP():V.P).filter(p=>p&&!p.gone),n=P.filter(p=>p.rd).length;
  if(!vor())ST.knopf(x,y,w,h,(V.ka?'KAMPF ('+n+'/'+P.length+')':'BEREIT ('+n+'/'+P.length+')'),{art:me.rd?'aus':'gruen',g:7});
  if(!laden())for(const{k,r}of knoepfe())ST.knopf(...r,k.n,{art:k.kann&&!k.kann()?'aus':'norm',g:6});if(V.du&&!laden())SDBILD.knopf(LX())}
 function klick(){const V=Wv,s=S();if(!s||V.phase!=='fight'||s.phase!=='pause'||s.welle<0)return;const me=V.P[mySlot()];if(!me||me.gone)return;
  if(!vor()&&(clickR(...ANZ.obR(...KW()))||anyP(['Enter']))){mouse.click=false;SWEL.weiter();return}if(!laden())for(const{k,r}of knoepfe())if(clickR(...ANZ.obR(...r))){mouse.click=false;if(!k.kann||k.kann())k.los()}}   // obR: die Knoepfe werden in ANZ.oben gemalt (kleiner, weiter oben), der Klick kommt in Bildmassen (Hauptchat 21.12.)
 {const s0=stepArena;stepArena=function(){s0();if(scene==='arena'&&S())Wv.du?SDUELL.eigen(klick):klick()}}
 // ---------------------------------------------------------- EINHAENGEN (HUDK und drawKO kommen nach dieser Datei, also erst beim Rundenstart)
 let ok=false;
 function haken(){if(ok||typeof HUDK==='undefined')return;ok=true;
  // Am Handy nimmt ein Tipp links unterhalb von y 50 sonst den Steuerkreis (system.js): Tipps auf die Pause-Knoepfe gehoeren wie der Zoom-Knopf nicht der Steuerung
  if(typeof arEvoHit==='function'){const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&triff(q.x,q.y)}}
  const t0=HUDK.tafel;HUDK.tafel=function(V,me){const s=S();if(!s)return t0(V,me);if(s.phase==='aus'||V.phase==='intro')return;   // Ergebnis steht oder Startkarte laeuft: keine Tafel darueber
  if(V.ka){SDARENA.hud(V,s);return pause(V,s)}   // Arena-Kampf (survival_duell_arena.js): eigene Tafel
  ansagen();if(!laden())tafel(V,s);if(s.phase==='boss'||boss())bossBalken(s);pause(V,s);if(s.phase==='pause'&&!A&&typeof SHELDB!=='undefined')SHELDB.warnung(W/2,45);ansage()};
  const k0=drawKO;drawKO=function(V,me){if(!S())return k0(V,me);const t=me.at|0;
   HUDKO.ko({titel:'K.O.',name:V.ka?'NAECHSTE RUNDE':'WARTE AUF DAS WELLENENDE',nf:'#ffb0b8',q:null,unten:V.ka?SDARENA.zuschau():'DEIN TEAM KAEMPFT WEITER',t:Math.max(1,t),bild:(x,y,w,h)=>schaedel(x+w/2,y+h*.5,w/12,'#e8d8d0')})}}
 // Liegt die Maus (mouse.x, mouse.y) auf WEITER oder einem Pause-Knopf? (Hauptchat 21.12.: BAU und HAENDLER fragen das, bevor sie einen Klick auf der Karte nehmen, sonst schnappen die Bauplatz-Ringe hinter den Knoepfen den Klick weg)
 const triff=(x,y)=>{const s=S();if(!s||s.phase!=='pause'||!Wv||Wv.phase!=='fight')return false;const in_=r=>{const[a,b,w,h]=ANZ.obR(...r);return x>=a&&x<=a+w&&y>=b&&y<=b+h};if(!vor()&&in_(KW()))return true;if(!laden())for(const{r}of knoepfe())if(in_(r))return true;return false};
 const knopfDa=()=>triff(mouse.x,mouse.y);
 return{haken,muenze,schaedel,KW,zeichen,reihe,knopfDa}})();
