// Fallen Thrones - SURVIVAL GEGENEINANDER: Anzeige und Bedienung (Regeln: survival_duell.js). Nur Bild und Wuensche, nie Spielregel. Liest Wv.du, das auch der Gast hat.
// Im Kampf: Seelen neben dem Gold, darunter die Gegnerseite (Leben je Held, restliche Monster), Ansagen. survival_hud.js ruft leiste() und pause(), die eigene Haelfte ist die ganze Welt (Zeichnen in SDUELL.nimm).
// SCHICKEN in der Pause: die Kamera schaut von oben auf die Gegnerhaelfte, links die Sorten, ein Tipp auf den Boden schickt die gewaehlte. Tipp auf ein eigenes Zeichen nimmt es zurueck (Seelen kommen zurueck).
// =====================================================================================
const SDBILD=(()=>{
 const D=SDUELL,F=D.FARB,HELL='#ecdcff',ROT='#ff6a5a',GR='#7dff9a',Q=()=>Wv.du,S=()=>Wv.srv;
 const UI={an:false,i:0,t0:0,nein:null,dreh:0};
 const pause=()=>D.da()&&Wv.phase==='fight'&&D.echt()==='pause',me=()=>D.da()?D.alleP()[mySlot()]:null,offen=()=>UI.an&&pause()&&scene==='arena';
 // ---------------------------------------------------------- ZEICHEN der Seele: Flamme mit zwei Augen
 function seele(x,y,r){ctx.save();ctx.translate(x,y);ctx.scale(r/5,r/5);const f=(k,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-.4*k,-6.4*k);ctx.bezierCurveTo(1.2*k,-3.6*k,4.6*k,-2*k,4.4*k,1.6*k);ctx.bezierCurveTo(4.2*k,5.6*k,-4.2*k,5.6*k,-4.4*k,1.6*k);ctx.bezierCurveTo(-4.5*k,-.6*k,-2.6*k,-1.6*k,-2.4*k,-3.4*k);ctx.bezierCurveTo(-1.6*k,-3*k,-.6*k,-4*k,-.4*k,-6.4*k);ctx.fill()};
  f(1.22,HUDK.DUN);f(1,'#9a5cf0');f(.7,F);for(const s of[-1.5,1.5]){ctx.fillStyle='#2a0c4a';ctx.beginPath();ctx.ellipse(s,1.4,.85,1.25,0,0,7);ctx.fill()}ctx.restore()}
 // ---------------------------------------------------------- LEISTE links oben (in ANZ.oben, x,y = linke obere Ecke der Wellen-Tafel, w Breite)
 const gegner=()=>D.seite(1-D.ich());
 function leiste(x,y,w){const n=D.seelen(mySlot()),X=x+w/2+2,B=w/2-2;HUDK.platte(X,y+29,B,14,{f:'#2c1450',r:7,rand:'#7a48c0'});seele(X+10,y+37,3.8);txt(String(n),X+18,y+32,6,HELL,'left',null);
  // Gegnerseite: Leben je Held, dahinter die restlichen Monster (oder FERTIG)
  const G=gegner(),R=Q().s[1-D.ich()],yy=y+46,k=!pause(),h=6+G.length*9;HUDK.platte(x,yy,w,Math.max(15,h),{f:'#401420',r:6,rand:'#8a3a48'});
  G.forEach((p,i)=>{const z=yy+(G.length>1?4:5)+i*9,tot=p.down||p.gone,fr=tot?0:clamp(p.hp/p.maxhp,0,1);ANZ.zeile(arName(p),x+6,z-.5,42,tot?'#a07078':'#ffd0c8','left');const bx=x+50,bw=w-50-(k?28:8);ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,z-1,bw+2,7,3);ctx.fill();ctx.fillStyle='#2a0c10';HUDK.pfad(bx,z,bw,5,2);ctx.fill();if(fr>0){ctx.fillStyle=fr<.35?'#ff9a40':'#ff5a5a';HUDK.pfad(bx,z,Math.max(3,bw*fr),5,2);ctx.fill()}else txt(p.gone?'WEG':'K.O.',bx+bw/2,z-.5,5,'#ff9a90','center',null)});
  if(k){const z=yy+Math.max(15,h)/2;if(R.done)txt('OK',x+w-15,z-3,6,GR,'center',null);else{SHUD.schaedel(x+w-20,z,.6);txt(String(R.uebrig|0),x+w-14,z-3,6,'#ffffff','left',null)}}
  SDKARTE.streif(x,yy,w,Math.max(15,h));if(k&&!D.frueh())SDKARTE.knopf(x,66+hoehe()+2)}
 const hoehe=()=>gegner().length>1?26:17;                       // so viel rutschen die Pause-Knoepfe nach unten
 // Knopf SCHICKEN unter den Pause-Knoepfen, gross und violett (Rechteck in den Massen von ANZ.oben)
 const KN=x=>[x,66+hoehe()+21,128,24];let kx=0;
 function knopf(x){if(!pause())return SDKARTE.knopf(x,66+hoehe()+21);kx=x;const p=me();if(!p||p.gone)return;const r=KN(x),n=D.seelen(mySlot()),geht=D.sorten().some((k,i)=>!D.darf(mySlot(),i)),m=D.meine(mySlot()).length,a=geht&&!m?.5+.5*Math.sin(tick*.12):0;
  if(a>0){ctx.save();ctx.globalAlpha*=a*.6;ctx.fillStyle=F;HUDK.pfad(r[0]-2.5,r[1]-2.5,r[2]+5,r[3]+5,8);ctx.fill();ctx.restore()}
  HUDK.platte(...r,{f:'#5a2a9a',r:7,rand:F,o:.2});seele(r[0]+13,r[1]+13,5);txt('SCHICKEN',r[0]+24,r[1]+5,7,'#ffffff','left',null);txt(m?m+' UNTERWEGS':geht?'MONSTER ZUM GEGNER':'SAMMLE SEELEN',r[0]+24,r[1]+14.5,5,m?GR:HELL,'left',null)}
 const imKnopf=q=>{if(!pause()||UI.an||!me()||me().gone||sperre())return false;const[a,b,w,h]=ANZ.obR(...KN(kx));return q.x>=a-2&&q.x<=a+w+2&&q.y>=b-1&&q.y<=b+h+3};
 const sperre=()=>HAENDLER.offen()||SUPG.offen();
 // Fertig, aber der Gegner kaempft noch: Zeile in der Mitte oben
 // Er sitzt da, wo in der Pause BEREIT steht. War die eigene Seite frueher fertig, sagt eine Ansage, wenn die gemeinsame Pause beginnt
 let VT=false;function warten(){const f=D.frueh();if(VT&&!f&&pause())AN={s:'GEGNER FERTIG - PAUSE LAEUFT',t:tick,c:F};VT=f;if(!f||HAENDLER.offen())return;const n=Q().s[1-D.ich()].uebrig|0,b=150,x=W/2-b/2,p=.5+.5*Math.sin(tick*.1);HUDK.platte(x,22,b,25,{f:'#123a22',r:8,rand:GR});txt('GEGNER KAEMPFT NOCH: '+n,W/2,26,6,'#ffd0c8','center',null);ctx.save();ctx.globalAlpha*=.7+.3*p;txt('JETZT EINKAUFEN',W/2,36,7,'#a8ffc0','center',null);ctx.restore()}
 // ---------------------------------------------------------- ANSAGEN: der Gegner hat etwas geschickt
 let AN=null;
 SURV.hoer(e=>{if(!D.da()||!e)return;if(e.a==='schick'){const alt=AN&&AN.n&&tick-AN.t<110?AN:null,n=e.n+(alt?alt.n:0),st=Math.max(e.st|0,alt?alt.st:0);AN={n,st,s:st===3?'DER GEGNER SCHICKT DIR EINEN BOSS':st===2?'DER GEGNER SCHICKT DIR EINEN MINI-BOSS':'DER GEGNER SCHICKT DIR '+n+' MONSTER',t:tick+(e.l?0:60),c:F}}});
 function ansage(){if(!AN)return;const d=tick-AN.t;if(d<0)return;if(d>150){AN=null;return}const a=ease(clamp(d/10,0,1))*ease(clamp((150-d)/14,0,1)),w=AN.s.length*7+40;ctx.save();ctx.globalAlpha*=a;HUDK.platte(W/2-w/2,80,w,20,{f:'#3a1668',r:10,rand:F});seele(W/2-w/2+13,91,5);txt(AN.s,W/2+8,86.5,7,HELL,'center',null);ctx.restore()}
 // ---------------------------------------------------------- SCHICKEN: Kamera
 const RAND=()=>-OX+6+Math.min(6,OX*.2),LB=162,mitteX=()=>(RAND()+LB+W+OX)/2,breit=()=>W+OX-RAND()-LB-10;
 // Bildschirm-Einheiten je Welt-Einheit: die Haelfte (800 breit, 352*1,25 tief) passt neben die Leiste
 const mass=()=>Math.min(breit()/830,(H-6)/(M_().h*.4*1.25*.98+36)),M_=()=>K3D.M;
 const NEIG=74*Math.PI/180,ZOOM=1.03;                            // ZOOM wie arena3d.js: Einheiten je Welt-Einheit bei Abstand 1
 {const n0=KAMN.neigung,a0=KAMN.abstand,v0=KAMN.vorn,k0=KAMN.an;
  KAMN.neigung=()=>{if(offen())K3D.dreh=UI.dreh;const r=n0();if(!offen())return r;K3D.dreh=UI.dreh=-Math.PI/2;return NEIG};
  KAMN.abstand=()=>offen()?ZOOM/mass()*KAM.zoom():a0();KAMN.vorn=()=>offen()?0:v0();KAMN.an=()=>offen()||k0()}
 {const b0=STEUER.blick;STEUER.blick=function(p){if(!offen())return b0(p);const m=M_(),z=1-D.ich(),y=m.h*(z?.8:.2);return{x:m.w/2-(mitteX()-W/2)/mass(),y,z:0}}}
 // ---------------------------------------------------------- SCHICKEN: Bedienung
 function auf(){if(!pause()||!me()||me().gone)return;UI.an=true;UI.t0=tick;UI.nein=null;UI.dreh=-Math.PI/2;if(BAU.offen())BAU.zu();if(D.darf(mySlot(),UI.i)){const j=D.sorten().findIndex((k,i)=>!D.darf(mySlot(),i));if(j>=0)UI.i=j}sfx('select')}
 function zu(){if(!UI.an)return;UI.an=false;K3D.dreh=KAMN.ziel()||0;mouse.click=false;sfx('tick')}
 const felder=()=>{const x=RAND(),L=[],w=(LB-10)/3;for(let i=0;i<D.sorten().length;i++)L.push({i,r:[x+(i%3)*(w+4),34+Math.floor(i/3)*57,w,53]});return{x,L,zu:[x,208,LB-2,30]}};
 const zeichenBei=(X,Y)=>{let b=null,bd=15;for(const q of D.meine(mySlot())){const s=A3D.toScreen(q.x,q.y,K3D.hAt(q.x,q.y));if(!s)continue;const d=Math.hypot(s.x-X,s.y-6-Y);if(d<bd){bd=d;b=q}}return b};
 function tipp(X,Y){const f=felder();for(const{i,r}of f.L)if(inR(...r)){UI.i=i;sfx(D.sorten()[i].ab>S().welle+1?'block':'tick');return}if(inR(...f.zu))return zu();if(X<f.x+LB)return;
  const q=zeichenBei(X,Y);if(q){D.weg(q.id);sfx('tick');return}
  const b=BAU.boden(X,Y),o=b&&platz(b[0],b[1]),g=D.darf(mySlot(),UI.i);if(g||!o){UI.nein={s:g||'HIER NICHT',x:X,y:Y,t:tick};sfx('block');return}
  if(D.wunsch(UI.i,o[0],o[1]))sfx('kauf')}
 const platz=(x,y)=>{return D.stelle(x,y,1-D.ich())};
 function stepUI(){if(!D.da()||scene!=='arena'){UI.an=false;return}if(UI.an&&!pause()){zu();return}
  if(!UI.an){if(pause()&&!sperre()&&(pressed.has('KeyG')||mouse.click&&imKnopf(mouse))){mouse.click=false;auf()}return}
  if(pressed.has('Escape')||pressed.has('KeyG'))return void(pressed.clear(),zu());D.sorten().forEach((k,i)=>{if(pressed.has('Digit'+(i+1)))UI.i=i});
  if(mouse.click){mouse.click=false;if(tick-UI.t0>8)tipp(mouse.x,mouse.y)}pressed.clear()}
 // Nach aussen: die Bedienung laeuft vor allem anderen, mit dem ganzen Wv
 {const s0=stepArena;stepArena=function(){try{stepUI()}catch(e){console.error('SCHICKEN',e)}s0()}}
 {const o0=overlayUp;overlayUp=function(){return offen()||o0()}}
 {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&D.da()&&scene==='arena'&&(offen()||imKnopf(q))}}
 {const t0=touchOverlay;touchOverlay=function(){if(!offen())t0()}}
 // ---------------------------------------------------------- SCHICKEN: Bild
 function karte(k,i,r){const[x,y,w,h]=r,g=D.darf(mySlot(),i),zuFrueh=S().welle+1<k.ab,an=UI.i===i,arm=!!g&&!zuFrueh;ctx.save();if(an){ctx.fillStyle='#ffffff';HUDK.pfad(x-2,y-2,w+4,h+4,8);ctx.fill()}
  HUDK.platte(x,y,w,h,{f:zuFrueh?'#1a1a26':arm?'#2a1c40':'#4a2488',r:7,rand:an?null:zuFrueh?'#3a3a4c':k.st===3?ROT:k.st?'#ffd040':F});if(zuFrueh)ctx.globalAlpha*=.45;SHUD.zeichen(k.a,x+w/2,y+15,k.st>1?1.4:1.25,k.st);if(k.z>1)txt('x'+k.z,x+w-6,y+5,6,'#ffffff','right',HUDK.DUN);ctx.globalAlpha=1;
  ANZ.zeile(k.n,x+w/2,y+29,w-4,zuFrueh?'#8a8aa0':'#ffffff','center');if(zuFrueh)txt('AB WELLE '+k.ab,x+w/2,y+41,5,'#b0b0c8','center',null);else{seele(x+w/2-9,y+44,4);txt(String(k.p),x+w/2-1,y+39.5,7,D.seelen(mySlot())>=k.p?HELL:'#ff9090','left',null)}ctx.restore()}
 function punkt(q,mein){const z=K3D.hAt(q.x,q.y),s=A3D.toScreen(q.x,q.y,z),k=D.sorten()[q.i];if(!s||!k)return;const r=20*s.s,fest=q.f;mein=mein&&!fest;ctx.save();ctx.strokeStyle=mein||fest&&q.o===mySlot()?F:'#9fe8ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(s.x,s.y,r,r*.95,0,0,7);ctx.globalAlpha=.28;ctx.fillStyle=mein?'#8a3cff':'#2a7aa0';ctx.fill();ctx.globalAlpha=1;ctx.stroke();SHUD.zeichen(k.a,s.x,s.y-6,1.1,k.st);if(mein){circ(ctx,s.x+9,s.y-14,4.6,HUDK.DUN);circ(ctx,s.x+9,s.y-14,3.8,'#c03040');Lp(ctx,{x:s.x+7.4,y:s.y-15.6},{x:s.x+10.6,y:s.y-12.4},1.2,'#ffffff');Lp(ctx,{x:s.x+10.6,y:s.y-15.6},{x:s.x+7.4,y:s.y-12.4},1.2,'#ffffff')}ctx.restore()}
 function bild(){const f=felder(),K=D.sorten(),n=D.seelen(mySlot()),u=ease(clamp((tick-UI.t0)/10,0,1)),m=D.meine(mySlot());
  for(const q of Q().q)if(q.z===1-D.ich())punkt(q,q.o===mySlot());
  if(!TOUCH.on&&mouse.x>f.x+LB){const b=BAU.boden(mouse.x,mouse.y),o=b&&platz(b[0],b[1]),s=o&&A3D.toScreen(o[0],o[1],K3D.hAt(o[0],o[1]));if(s){ctx.save();ctx.globalAlpha=.7;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.4;ctx.setLineDash([4,3]);ctx.beginPath();ctx.ellipse(s.x,s.y,20*s.s,19*s.s,0,0,7);ctx.stroke();ctx.restore()}}
  ctx.save();ctx.translate(-(1-u)*150,0);HUDK.platte(f.x-4,3,LB+6,H-26,{f:'#160c26',r:9,a:.93,rand:'#5a3a90'});
  ST.gross('SCHICKEN',f.x+3,8,9,'#e8d4ff','left');txt('NOCH '+Math.ceil(S().pt/60)+' S',f.x+3,21,6,S().pt<360?ROT:'#c8b8dc','left',null);seele(f.x+LB-36,22,5);txt(String(n),f.x+LB-27,17,8,HELL,'left',null);
  K.forEach((k,i)=>karte(k,i,f.L[i].r));ST.knopf(...f.zu,'FERTIG',{art:'gruen',g:9});ctx.restore();
  const k=K[UI.i],g=D.darf(mySlot(),UI.i),t=g?(g.startsWith('BRAUCHE')?g+' SEELEN':g):m.length?'TIPP AUF DEN BODEN ODER ZURUECKNEHMEN  '+m.length:'TIPPE AUF DEN BODEN: '+k.n+' KOMMT DORT HERAUS',w=t.length*6+22;HUDK.platte(mitteX()-w/2,H-21,w,16,{f:g?'#3a1414':'#2c1450',r:8,rand:g?ROT:F});txt(t,mitteX(),H-16,6,g?'#ffd0c8':HELL,'center',null);
  {const s='SEITE DES GEGNERS',w=s.length*6+18;HUDK.platte(mitteX()-w/2,5,w,14,{f:'#401420',r:7,rand:'#ff8a7a'});txt(s,mitteX(),9,6,'#ffe0d8','center',null)}
  const z=UI.nein;if(z&&tick-z.t<50){ctx.save();ctx.globalAlpha=clamp((50-(tick-z.t))/15,0,1);const w=z.s.length*6+14,x=clamp(z.x,f.x+LB+w/2,W+OX-w/2-4);HUDK.platte(x-w/2,z.y-24,w,14,{f:'#3a1414',r:7,rand:ROT});txt(z.s,x,z.y-20,6,'#ffd0c8','center',null);ctx.restore()}}
 {const h0=arenaHUD;arenaHUD=function(){if(offen())return bild();h0();if(D.da()&&Wv.phase==='fight')try{warten();ansage()}catch(e){console.error('DUELL Anzeige',e)}}}
 // ---------------------------------------------------------- ZEICHNEN: die Welt der eigenen Seite, beim SCHICKEN die der Gegnerseite (der eigene Held bleibt als Blickpunkt da)
 // Beim Laden steht das ganze Wv da: dann baut das 3D-Bild gleich alle Helden
 {const d0=drawArena;drawArena=function(){if(!D.da()||D.akt()>=0||!A3D.on||Wv.phase!=='fight')return d0();const s=D.ich();if(!offen()){D.nimm(s);try{return d0()}finally{D.voll()}}
  D.nimm(1-s,mySlot());const V=Wv,h=V.hdl;V.hdl=null;try{return d0()}finally{V.hdl=h;D.voll()}}}   // ohne hdl: kein Schild ueber dem Haendler
 // Ring am Boden unter Monstern, die der Gegner geschickt hat (m.ge): violett, eine InstancedMesh wie survival_kreise.js
 {const MAX=32,NS=28;let K=null;
  const netz=X=>{const T=K.T,g=new T.RingGeometry(.8,1.12,NS);g.rotateX(-Math.PI/2);const m=new T.MeshBasicMaterial({color:'#b070ff',transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,fog:false}),n=new T.InstancedMesh(g,m,MAX);n.instanceMatrix.setUsage(T.DynamicDrawUsage);n.frustumCulled=false;n.castShadow=n.receiveShadow=false;n.renderOrder=3;n.count=0;n.visible=false;X.n=n;X.m=m};
  const lebe=X=>{const n=X.n,A=n.instanceMatrix.array;let c=0;for(const m of Wv.al){if(!m.ge||!m.mon||m.act==='die'||c>=MAX)continue;const r=(m.r||9)+3+Math.sin(tick*.1+m.id)*.8,o=c++*16;for(let i=0;i<16;i++)A[o+i]=0;A[o]=A[o+10]=r;A[o+5]=A[o+15]=1;A[o+12]=m.x;A[o+13]=K3D.hAt(m.x,m.y)+1.6;A[o+14]=m.y*K3D.YS}n.count=c;n.visible=c>0;if(c)n.instanceMatrix.needsUpdate=true};
  if(typeof KBILD!=='undefined'){const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{if(D.da()){K=Kx;const X=r.duell={};netz(X);r.g.add(X.n);r.mats.push(X.m)}}catch(e){console.error('DUELL Ring',e)}return r};
   KBILD.lebe=function(r,V,me){l0(r,V,me);if(r.duell)lebe(r.duell)}}}
 {const s0=startArena;startArena=function(c){UI.an=false;AN=null;return s0(c)}}
 return{leiste,knopf,hoehe,seele,offen,auf,zu,UI,felder}})();
