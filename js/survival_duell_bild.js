// Fallen Thrones - SURVIVAL GEGENEINANDER: Anzeige und Bedienung (Regeln: survival_duell.js). Nur Bild und Wuensche, nie Spielregel. Liest Wv.du, das auch der Gast hat.
// Im Kampf: Seelen neben dem Gold, darunter die Gegnerseite (Leben je Held, restliche Monster), Ansagen. survival_hud.js ruft leiste() und pause(), die eigene Haelfte ist die ganze Welt (Zeichnen in SDUELL.nimm).
// ZUSCHAUEN in der Welle: Tipp auf die kleine Live-Karte oeffnet dieselbe Ansicht mitten im Kampf (UI.live). Der eigene Held kaempft so lange allein (SDUELL.allein), Bild und Ton kommen von drueben (SDUELL.sehe).
//  Finger auf den Boden: die Truppe schwebt durchsichtig darueber, Loslassen laesst sie fallen (Figuren: survival_duell_geist.js). Schnelle Tipps warten in UI.los und gehen nacheinander raus.
// SCHICKEN in der Pause: die Kamera schaut von oben auf die Gegnerhaelfte, links die Sorten, ein Tipp auf den Boden schickt die gewaehlte. Tipp auf ein eigenes Zeichen nimmt es zurueck (Seelen kommen zurueck).
// =====================================================================================
const SDBILD=(()=>{
 const D=SDUELL,F=D.FARB,HELL='#ecdcff',ROT='#ff6a5a',GR='#7dff9a',Q=()=>Wv.du,S=()=>Wv.srv;
 const UI={an:false,i:0,t0:0,nein:null,dreh:0,live:false,los:[],lt:-99};
 const pause=()=>D.da()&&Wv.phase==='fight'&&D.echt()==='pause',me=()=>D.da()?D.alleP()[mySlot()]:null,kann=()=>D.da()&&Wv.phase==='fight'&&S().phase!=='aus'&&!!me()&&!me().gone,offen=()=>UI.an&&scene==='arena'&&kann()&&(UI.live||pause());
 // ---------------------------------------------------------- ZEICHEN der Seele: Flamme mit zwei Augen
 function seele(x,y,r){ctx.save();ctx.translate(x,y);ctx.scale(r/5,r/5);const f=(k,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-.4*k,-6.4*k);ctx.bezierCurveTo(1.2*k,-3.6*k,4.6*k,-2*k,4.4*k,1.6*k);ctx.bezierCurveTo(4.2*k,5.6*k,-4.2*k,5.6*k,-4.4*k,1.6*k);ctx.bezierCurveTo(-4.5*k,-.6*k,-2.6*k,-1.6*k,-2.4*k,-3.4*k);ctx.bezierCurveTo(-1.6*k,-3*k,-.6*k,-4*k,-.4*k,-6.4*k);ctx.fill()};
  f(1.22,HUDK.DUN);f(1,'#9a5cf0');f(.7,F);for(const s of[-1.5,1.5]){ctx.fillStyle='#2a0c4a';ctx.beginPath();ctx.ellipse(s,1.4,.85,1.25,0,0,7);ctx.fill()}ctx.restore()}
 // ---------------------------------------------------------- LEISTE links oben (in ANZ.oben, x,y = linke obere Ecke der Wellen-Tafel, w Breite)
 const gegner=()=>D.seite(1-D.ich());
 function leiste(x,y,w){const n=D.seelen(mySlot()),X=x+w/2+2,B=w/2-2,ar=Q().ar;if(!ar)HUDK.platte(X,y+29,B,14,{f:'#2c1450',r:7,rand:'#7a48c0'}),seele(X+10,y+37,3.8),txt(String(n),X+18,y+32,6,HELL,'left',null);
  // Gegnerseite: Leben je Held, dahinter die restlichen Monster (oder FERTIG)
  const G=gegner(),R=Q().s[1-D.ich()],yy=y+46,k=!pause(),h=6+G.length*9;HUDK.platte(x,yy,w,Math.max(15,h),{f:'#401420',r:6,rand:'#8a3a48'});
  G.forEach((p,i)=>{const z=yy+(G.length>1?4:5)+i*9,tot=p.down||p.gone,fr=tot?0:clamp(p.hp/p.maxhp,0,1);ANZ.zeile(arName(p),x+6,z-.5,42,tot?'#a07078':'#ffd0c8','left');const bx=x+50,bw=w-50-(k?28:8);ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,z-1,bw+2,7,3);ctx.fill();ctx.fillStyle='#2a0c10';HUDK.pfad(bx,z,bw,5,2);ctx.fill();if(fr>0){ctx.fillStyle=fr<.35?'#ff9a40':'#ff5a5a';HUDK.pfad(bx,z,Math.max(3,bw*fr),5,2);ctx.fill()}else txt(p.gone?'WEG':'K.O.',bx+bw/2,z-.5,5,'#ff9a90','center',null)});
  if(k){const z=yy+Math.max(15,h)/2;if(R.done)txt('OK',x+w-15,z-3,6,GR,'center',null);else{SHUD.schaedel(x+w-20,z,.6);txt(String(R.uebrig|0),x+w-14,z-3,6,'#ffffff','left',null)}}
  if(ar)return SDARENA.zeile(x,yy+Math.max(15,h)+3,w);SDKARTE.streif(x,yy,w,Math.max(15,h));if(k&&!D.frueh())SDKARTE.knopf(x,66+hoehe()+2)}
 const hoehe=()=>Q().ar?Wv.ka?0:gegner().length*9+33:gegner().length>1?26:17;                       // so viel rutschen die Pause-Knoepfe nach unten
 // Knopf SCHICKEN unter den Pause-Knoepfen, gross und violett (Rechteck in den Massen von ANZ.oben)
 const KN=x=>[x,66+hoehe()+21,128,24];let kx=0;
 function knopf(x){if(Q().ar)return;if(!pause())return SDKARTE.knopf(x,66+hoehe()+21);kx=x;const p=me();if(!p||p.gone)return;const r=KN(x),n=D.seelen(mySlot()),geht=D.sorten().some((k,i)=>!D.darf(mySlot(),i)),m=D.meine(mySlot()).length,a=geht&&!m?.5+.5*Math.sin(tick*.12):0;
  if(a>0){ctx.save();ctx.globalAlpha*=a*.6;ctx.fillStyle=F;HUDK.pfad(r[0]-2.5,r[1]-2.5,r[2]+5,r[3]+5,8);ctx.fill();ctx.restore()}
  HUDK.platte(...r,{f:'#5a2a9a',r:7,rand:F,o:.2});seele(r[0]+13,r[1]+13,5);txt('SCHICKEN',r[0]+24,r[1]+5,7,'#ffffff','left',null);txt(m?m+' UNTERWEGS':geht?'MONSTER ZUM GEGNER':'SAMMLE SEELEN',r[0]+24,r[1]+14.5,5,m?GR:HELL,'left',null)}
 const imKnopf=q=>{if(!pause()||Q().ar||UI.an||!me()||me().gone||sperre())return false;const[a,b,w,h]=ANZ.obR(...KN(kx));return q.x>=a-2&&q.x<=a+w+2&&q.y>=b-1&&q.y<=b+h+3};
 const sperre=()=>HAENDLER.offen()||SUPG.offen();
 // Fertig, aber der Gegner kaempft noch: Zeile in der Mitte oben
 // Er sitzt da, wo in der Pause BEREIT steht. War die eigene Seite frueher fertig, sagt eine Ansage, wenn die gemeinsame Pause beginnt
 let VT=false;function warten(){const f=D.frueh();if(VT&&!f&&pause())AN={s:'GEGNER FERTIG - PAUSE LAEUFT',t:tick,c:F};VT=f;if(!f||HAENDLER.offen())return;const n=Q().s[1-D.ich()].uebrig|0,b=150,x=W/2-b/2,p=.5+.5*Math.sin(tick*.1);HUDK.platte(x,22,b,25,{f:'#123a22',r:8,rand:GR});txt('GEGNER KAEMPFT NOCH: '+n,W/2,26,6,'#ffd0c8','center',null);ctx.save();ctx.globalAlpha*=.7+.3*p;txt('JETZT EINKAUFEN',W/2,36,7,'#a8ffc0','center',null);ctx.restore()}
 // ---------------------------------------------------------- ANSAGEN: der Gegner hat etwas geschickt
 let AN=null;
 SURV.hoer(e=>{if(!D.da()||!e)return;if(e.a==='schick'){const alt=AN&&AN.n&&tick-AN.t<110?AN:null,n=e.n+(alt?alt.n:0),st=Math.max(e.st|0,alt?alt.st:0);AN={n,st,s:st===3?'DER GEGNER SCHICKT DIR EINEN BOSS':st===2?'DER GEGNER SCHICKT DIR EINEN MINI-BOSS':'DER GEGNER SCHICKT DIR '+n+' MONSTER',t:tick+(e.l?0:60),c:F}}});
 function ansage(){if(!AN)return;const d=tick-AN.t;if(d<0)return;if(d>150){AN=null;return}const a=ease(clamp(d/10,0,1))*ease(clamp((150-d)/14,0,1)),w=AN.s.length*7+40;ctx.save();ctx.globalAlpha*=a;HUDK.platte(W/2-w/2,73,w,20,{f:'#3a1668',r:10,rand:F});seele(W/2-w/2+13,84,5);txt(AN.s,W/2+8,79.5,7,HELL,'center',null);ctx.restore()}
 // ---------------------------------------------------------- SCHICKEN: Kamera
 const RAND=()=>-OX+6+Math.min(6,OX*.2),LB=162,mitteX=()=>(RAND()+LB+W+OX)/2,breit=()=>W+OX-RAND()-LB-10;
 // Bildschirm-Einheiten je Welt-Einheit: die Haelfte (800 breit, 352*1,25 tief) passt neben die Leiste
 const mass=()=>Math.min(breit()/850,(H-6)/(M_().h*.4*1.25*Math.sin(NEIG)+36)),M_=()=>K3D.M;
 const NEIG=66*Math.PI/180,ZOOM=1.03;                            // ZOOM wie arena3d.js: Einheiten je Welt-Einheit bei Abstand 1
 {const n0=KAMN.neigung,a0=KAMN.abstand,v0=KAMN.vorn,k0=KAMN.an;
  KAMN.neigung=()=>{if(offen())K3D.dreh=UI.dreh;const r=n0();if(!offen())return r;K3D.dreh=UI.dreh=-Math.PI/2;return NEIG};
  KAMN.abstand=()=>offen()?ZOOM/mass()*KAM.zoom():a0();KAMN.vorn=()=>offen()?0:v0();KAMN.an=()=>offen()||k0()}
 {const b0=STEUER.blick;STEUER.blick=function(p){if(!offen())return b0(p);const m=M_(),z=1-D.ich(),y=m.h*(z?.8:.2);return{x:m.w/2-(mitteX()-W/2)/mass(),y,z:0}}}
 // ---------------------------------------------------------- SCHICKEN: Bedienung
 // i: gleich diese Sorte waehlen (Tipp auf die kleine Karte)
 function auf(i){if(!kann()||UI.an||Q().ar)return;UI.an=true;UI.live=!pause();UI.los=[];ZG.clear();TOUCH.stick=null;TOUCH.btn={};if(i>=0)UI.i=i;UI.t0=tick;UI.nein=null;UI.dreh=-Math.PI/2;if(BAU.offen())BAU.zu();if(D.darf(mySlot(),UI.i)){const j=D.sorten().findIndex((k,i)=>!D.darf(mySlot(),i));if(j>=0)UI.i=j}sfx('select')}
 function zu(){if(!UI.an)return;UI.an=UI.live=false;UI.los=[];ZG.clear();K3D.dreh=KAMN.ziel()||0;mouse.click=false;sfx('tick')}
 const felder=()=>{const x=RAND(),L=[],w=(LB-10)/3;for(let i=0;i<D.sorten().length;i++)L.push({i,r:[x+(i%3)*(w+4),34+Math.floor(i/3)*57,w,53]});return{x,L,zu:[x,208,LB-2,30]}};
 const zeichenBei=(X,Y)=>{let b=null,bd=15;for(const q of D.meine(mySlot())){const s=A3D.toScreen(q.x,q.y,K3D.hAt(q.x,q.y));if(!s)continue;const d=Math.hypot(s.x-X,s.y-6-Y);if(d<bd){bd=d;b=q}}return b};
 function tipp(X,Y){const f=felder();for(const{i,r}of f.L)if(inR(...r)){UI.i=i;sfx(D.sorten()[i].ab>D.zielW(mySlot())?'block':'tick');return}if(inR(...f.zu))return zu();if(X<f.x+LB)return;
  const q=pause()&&zeichenBei(X,Y);if(q){D.weg(q.id);sfx('tick');return}
  const o=ort(X,Y),g=D.darf(mySlot(),UI.i);if(g&&g!=='ZU SCHNELL'||!o){UI.nein={s:g||'HIER NICHT',x:X,y:Y,t:tick};sfx('block');return}
  if(UI.los.length<6)UI.los.push({i:UI.i,x:o[0],y:o[1]})}
 const ort=(X,Y)=>{const b=BAU.boden(X,Y);return b&&platz(b[0],b[1])};
 // Was losgelassen wurde, geht der Reihe nach raus: in der Welle mit kurzem Abstand (SPERRE des Hosts), sonst sofort
 function raus(){const q=UI.los[0];if(!q)return;const w=D.laeuft()?D.SPERRE+(NET.role==='guest'?8:1):0;if(tick-UI.lt<w)return;const g=D.darf(mySlot(),q.i);if(g==='ZU SCHNELL')return;UI.los.shift();if(g||!D.wunsch(q.i,q.x,q.y)){UI.nein={s:g||'HIER NICHT',x:mitteX(),y:H/2,t:tick};return void sfx('block')}UI.lt=tick;sfx('kauf')}
 // Finger oder Maustaste auf dem Boden. los: wo losgelassen wurde (dort faellt es), das Bild zeichnet ZG
 const ZG=new Map(),HOCH=[];
 cv.addEventListener('pointerdown',e=>{if(!offen()||e.pointerType!=='touch'&&e.button)return;const q=cpos(e);if(q.x>=RAND()+LB)ZG.set(e.pointerId,{x:q.x,y:q.y})});
 cv.addEventListener('pointermove',e=>{const z=ZG.get(e.pointerId);if(!z)return;const q=cpos(e);z.x=q.x;z.y=q.y});
 cv.addEventListener('pointerup',e=>{if(ZG.delete(e.pointerId)&&offen())HOCH.push(cpos(e))});cv.addEventListener('pointercancel',e=>ZG.delete(e.pointerId));
 const platz=(x,y)=>{return D.stelle(x,y,1-D.ich())};
 function stepUI(){HOCH.length>8&&HOCH.splice(0);if(!D.da()||scene!=='arena'){UI.an=UI.live=false;HOCH.length=0;return}if(UI.live&&pause())UI.live=false;if(UI.an&&!offen())zu();   // aus der Welle in die Pause bleibt sie offen, mit dem Start der naechsten Welle geht sie zu
  D.sehe(offen()&&UI.live?1-D.ich():-1);D.allein(offen()&&UI.live)
  ;if(!UI.an){HOCH.length=0;if(pause()&&!sperre()&&(pressed.has('KeyG')||mouse.click&&imKnopf(mouse))){mouse.click=false;auf()}return}
  if(pressed.has('Escape')||pressed.has('KeyG'))return void(pressed.clear(),zu());D.sorten().forEach((k,i)=>{if(pressed.has('Digit'+(i+1)))UI.i=i});
  if(mouse.click){mouse.click=false;if(tick-UI.t0>8&&mouse.x<RAND()+LB)tipp(mouse.x,mouse.y)}for(const q of HOCH.splice(0))if(UI.an&&tick-UI.t0>8)tipp(Math.max(q.x,RAND()+LB),q.y);if(UI.an)raus();pressed.clear()}
 // Nach aussen: die Bedienung laeuft vor allem anderen, mit dem ganzen Wv
 {const s0=stepArena;stepArena=function(){try{stepUI()}catch(e){console.error('SCHICKEN',e)}s0()}}
 {const o0=overlayUp;overlayUp=function(){return offen()||o0()}}
 {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&D.da()&&scene==='arena'&&(offen()||imKnopf(q))}}
 {const t0=touchOverlay;touchOverlay=function(){if(!offen())t0()}}
 // ---------------------------------------------------------- SCHICKEN: Bild
 function karte(k,i,r){const[x,y,w,h]=r,g=D.darf(mySlot(),i).replace('ZU SCHNELL',''),zuFrueh=D.zielW(mySlot())<k.ab,an=UI.i===i,arm=!!g&&!zuFrueh;ctx.save();if(an){ctx.fillStyle='#ffffff';HUDK.pfad(x-2,y-2,w+4,h+4,8);ctx.fill()}
  HUDK.platte(x,y,w,h,{f:zuFrueh?'#1a1a26':arm?'#2a1c40':'#4a2488',r:7,rand:an?null:zuFrueh?'#3a3a4c':k.st===3?ROT:k.st?'#ffd040':F});if(zuFrueh)ctx.globalAlpha*=.45;SHUD.zeichen(k.a,x+w/2,y+15,k.st>1?1.4:1.25,k.st);if(k.z>1)txt('x'+k.z,x+w-6,y+5,6,'#ffffff','right',HUDK.DUN);ctx.globalAlpha=1;
  ANZ.zeile(k.n,x+w/2,y+29,w-4,zuFrueh?'#8a8aa0':'#ffffff','center');if(zuFrueh)txt('AB WELLE '+k.ab,x+w/2,y+41,5,'#b0b0c8','center',null);else{seele(x+w/2-9,y+44,4);txt(String(k.p),x+w/2-1,y+39.5,7,D.seelen(mySlot())>=k.p?HELL:'#ff9090','left',null)}ctx.restore()}
 function punkt(q,mein,fig){const z=K3D.hAt(q.x,q.y),s=A3D.toScreen(q.x,q.y,z),k=D.sorten()[q.i];if(!s||!k)return;const r=20*s.s,fest=q.f;mein=mein&&!fest;ctx.save();ctx.strokeStyle=mein||fest&&q.o===mySlot()?F:'#9fe8ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(s.x,s.y,r,r*.95,0,0,7);ctx.globalAlpha=.28;ctx.fillStyle=mein?'#8a3cff':'#2a7aa0';ctx.fill();ctx.globalAlpha=1;ctx.stroke();SHUD.zeichen(k.a,s.x,fig?s.y:s.y-6,fig?.8:1.1,k.st);if(mein){circ(ctx,s.x+9,s.y-14,4.6,HUDK.DUN);circ(ctx,s.x+9,s.y-14,3.8,'#c03040');Lp(ctx,{x:s.x+7.4,y:s.y-15.6},{x:s.x+10.6,y:s.y-12.4},1.2,'#ffffff');Lp(ctx,{x:s.x+10.6,y:s.y-15.6},{x:s.x+7.4,y:s.y-12.4},1.2,'#ffffff')}ctx.restore()}
 // Zuschauen: der eigene Held in der Leiste, damit man sieht, wann man zurueck muss
 function held(f){const p=me(),y=21,x=f.x+3,w=74,h=p.down?0:clamp(p.hp/p.maxhp,0,1),eng=h<.35&&tick%24<12;if(D.frueh())return txt('WELLE GESCHAFFT',x,y,6,GR,'left',null);txt('ICH',x,y,6,eng?ROT:'#c8b8dc','left',null);const u=x+21;ctx.fillStyle=HUDK.DUN;HUDK.pfad(u-1,y-1,w+2,8,3);ctx.fill();ctx.fillStyle='#10203a';HUDK.pfad(u,y,w,6,2);ctx.fill();if(h>0){ctx.fillStyle=h<.35?(eng?'#ffffff':ROT):'#4aa8ff';HUDK.pfad(u,y,Math.max(3,w*h),6,2);ctx.fill()}else txt('K.O.',u+w/2,y,5,'#ff9a90','center',null);SHUD.schaedel(f.x+LB-34,12,.55);txt(String(D.seite(D.ich()).length?Q().s[D.ich()].uebrig|0:0),f.x+LB-27,9,6,'#ffffff','left',null)}
 // Wo gerade etwas schwebt: unter dem Finger (oder der Maus) und was noch in der Reihe wartet. Auch die Figuren kommen daher
 function ziele(){const L=[],K=D.sorten(),nimm=(x,y)=>{const b=BAU.boden(x,y);if(!b)return;const o=platz(b[0],b[1]),g=D.darf(mySlot(),UI.i);L.push({i:UI.i,x:o?o[0]:b[0],y:o?o[1]:b[1],r:16+((SURV.W(K[UI.i].a)||{}).r||9),ok:!!o&&(!g||g==='ZU SCHNELL'),zieh:1})};
  if(ZG.size){for(const z of ZG.values()){nimm(z.x,z.y);break}}else if(!TOUCH.on&&mouse.x>RAND()+LB)nimm(mouse.x,mouse.y);for(const q of UI.los)L.push({i:q.i,x:q.x,y:q.y,r:16+((SURV.W(K[q.i].a)||{}).r||9),ok:true});return L}
 function bild(){const live=UI.live,f=felder(),K=D.sorten(),n=D.seelen(mySlot()),u=ease(clamp((tick-UI.t0)/10,0,1)),m=D.meine(mySlot());
  for(const q of Q().q)if(q.z===1-D.ich())punkt(q,q.o===mySlot(),SDGEIST.hat(q));
  for(const z of ziele()){const s=A3D.toScreen(z.x,z.y,K3D.hAt(z.x,z.y));if(!s)continue;const r=(z.r+4)*s.s,c=z.ok?F:ROT;ctx.save();ctx.beginPath();ctx.ellipse(s.x,s.y,r,r*.86,0,0,7);ctx.globalAlpha=.26;ctx.fillStyle=c;ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle=c;ctx.lineWidth=2;if(z.zieh){ctx.setLineDash([5,3]);ctx.lineDashOffset=-tick*.3}ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=.9;SHUD.zeichen(D.sorten()[z.i].a,s.x,s.y,.8,D.sorten()[z.i].st);ctx.restore()}
  ctx.save();ctx.translate(-(1-u)*150,0);HUDK.platte(f.x-4,3,LB+6,H-26,{f:'#160c26',r:9,a:.93,rand:'#5a3a90'});
  ST.gross('SCHICKEN',f.x+3,8,9,'#e8d4ff','left');if(live)held(f);else txt('NOCH '+Math.ceil(S().pt/60)+' S',f.x+3,21,6,S().pt<360?ROT:'#c8b8dc','left',null);seele(f.x+LB-36,22,5);txt(String(n),f.x+LB-27,17,8,HELL,'left',null);
  K.forEach((k,i)=>karte(k,i,f.L[i].r));ST.knopf(...f.zu,live?'ZURUECK':'FERTIG',{art:'gruen',g:9});ctx.restore();
  const k=K[UI.i],g=D.darf(mySlot(),UI.i).replace('ZU SCHNELL',''),wa=D.wartend(1-D.ich()),t=g?(g.startsWith('BRAUCHE')?g+' SEELEN':g):live?(D.sofort(mySlot())?(wa>0?wa+' WARTEN AUF PLATZ':'ZIEHEN UND LOSLASSEN: '+k.n+' FAELLT DORT'):'GEGNER IST FERTIG: KOMMT IN WELLE '+D.zielW(mySlot())):m.length?'TIPP AUF DEN BODEN ODER ZURUECKNEHMEN  '+m.length:'TIPPE AUF DEN BODEN: '+k.n+' FAELLT DORT',w=t.length*6+22;HUDK.platte(mitteX()-w/2,H-21,w,16,{f:g?'#3a1414':'#2c1450',r:8,rand:g?ROT:F});txt(t,mitteX(),H-16,6,g?'#ffd0c8':HELL,'center',null);
  {const s=live?'LIVE BEIM GEGNER':'SEITE DES GEGNERS',w=s.length*6+18;HUDK.platte(mitteX()-w/2,5,w,14,{f:'#401420',r:7,rand:'#ff8a7a'});txt(s,mitteX(),9,6,'#ffe0d8','center',null);if(live&&tick%50<30)circ(ctx,mitteX()-w/2-6,12,2.6,ROT)}
  if(live){const p=me();if(!p.down&&p.hp<p.maxhp*.35&&!D.frueh()){const s='DEIN HELD IST IN NOT',w=s.length*6+22;ctx.save();ctx.globalAlpha*=.65+.35*Math.sin(tick*.25);HUDK.platte(mitteX()-w/2,24,w,15,{f:'#7a1420',r:7,rand:'#ffb0a0'});txt(s,mitteX(),28.5,6,'#ffffff','center',null);ctx.restore()}ctx.save();ctx.translate(mitteX()-W/2,-28);ansage();ctx.restore()}
  const z=UI.nein;if(z&&tick-z.t<50){ctx.save();ctx.globalAlpha=clamp((50-(tick-z.t))/15,0,1);const w=z.s.length*6+14,x=clamp(z.x,f.x+LB+w/2,W+OX-w/2-4);HUDK.platte(x-w/2,z.y-24,w,14,{f:'#3a1414',r:7,rand:ROT});txt(z.s,x,z.y-20,6,'#ffd0c8','center',null);ctx.restore()}}
 {const h0=arenaHUD;arenaHUD=function(){if(offen())return bild();h0();if(D.da()&&Wv.phase==='fight')try{warten();ansage()}catch(e){console.error('DUELL Anzeige',e)}}}
 // ---------------------------------------------------------- ZEICHNEN: die Welt der eigenen Seite, beim SCHICKEN die der Gegnerseite (der eigene Held bleibt als Blickpunkt da)
 // Beim Laden steht das ganze Wv da: dann baut das 3D-Bild gleich alle Helden
 {const d0=drawArena;drawArena=function(){if(!D.da()||Wv.ka||D.akt()>=0||!A3D.on||Wv.phase!=='fight')return d0();const s=D.ich();if(!offen()){D.nimm(s);try{return d0()}finally{D.voll()}}
  D.nimm(1-s,mySlot());const V=Wv,h=V.hdl;V.hdl=null;try{return d0()}finally{V.hdl=h;D.voll()}}}   // ohne hdl: kein Schild ueber dem Haendler
 // Ring am Boden unter Monstern, die der Gegner geschickt hat (m.ge): violett, eine InstancedMesh wie survival_kreise.js
 {const MAX=32,NS=28;let K=null;
  const netz=X=>{const T=K.T,g=new T.RingGeometry(.8,1.12,NS);g.rotateX(-Math.PI/2);const m=new T.MeshBasicMaterial({color:'#b070ff',transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,fog:false}),n=new T.InstancedMesh(g,m,MAX);n.instanceMatrix.setUsage(T.DynamicDrawUsage);n.frustumCulled=false;n.castShadow=n.receiveShadow=false;n.renderOrder=3;n.count=0;n.visible=false;X.n=n;X.m=m};
  const lebe=X=>{const n=X.n,A=n.instanceMatrix.array;let c=0;for(const m of Wv.al){if(!m.ge||!m.mon||m.act==='die'||c>=MAX)continue;const r=(m.r||9)+3+Math.sin(tick*.1+m.id)*.8,o=c++*16;for(let i=0;i<16;i++)A[o+i]=0;A[o]=A[o+10]=r;A[o+5]=A[o+15]=1;A[o+12]=m.x;A[o+13]=K3D.hAt(m.x,m.y)+1.6;A[o+14]=m.y*K3D.YS}n.count=c;n.visible=c>0;if(c)n.instanceMatrix.needsUpdate=true};
  if(typeof KBILD!=='undefined'){const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{if(D.da()){K=Kx;const X=r.duell={};netz(X);r.g.add(X.n);r.mats.push(X.m)}}catch(e){console.error('DUELL Ring',e)}return r};
   KBILD.lebe=function(r,V,me){l0(r,V,me);if(r.duell)lebe(r.duell)}}}
 {const s0=startArena;startArena=function(c){UI.an=UI.live=false;UI.los=[];ZG.clear();AN=null;return s0(c)}}
 return{leiste,knopf,hoehe,seele,offen,kann,auf,zu,UI,ZG,felder,ziele}})();
