// Fallen Thrones - SURVIVAL GEGENEINANDER: KLEINE LIVE-KARTE der Gegnerseite. Nur Bild und Wuensche, nie Spielregel (die steht in survival_duell.js).
// Auf und zu: Knopf GEGNER links unter der Gegnerleiste, Tipp auf die Leiste selbst oder Taste G. Jederzeit, auch mitten in der Welle. Das eigene Spiel laeuft weiter:
//  sie gehoert NICHT zu overlayUp, nur ein Tipp auf sie selbst ist fuer Steuerkreis und Angriff gesperrt (arEvoHit). Laufen und Knoepfe gehen mit den anderen Fingern weiter.
// Gemalt in 2D aus Wv (al, bau, P, proj beider Seiten stehen auch beim Gast im Schnappschuss), kein zweites 3D-Bild. Der Boden ist ein fertiges Bild (hd.js SPR).
// Tipp auf die Karte: hinueber zum Gegner, zuschauen und von dort schicken (SDBILD.auf). Ist eine Sorte gewaehlt (UI.i >= 0, nochmal tippen nimmt sie zurueck), schickt der Tipp sie von hier aus, ohne das eigene Spiel zu verlassen:
// sie kommt sofort in die laufende Welle, oder in die naechste, wenn der Gegner schon fertig ist. Was davon gilt, steht oben auf der Karte.
// LAGE: zwei Fassungen. 'b' links unter der Leiste, Sorten daneben (gewaehlt: verdeckt weder Helden noch Laufkreis noch Knoepfe). 'a' groesser oben in der Mitte, verdeckt dort den Blick nach vorn.
// =====================================================================================
const SDKARTE=(()=>{
 const D=SDUELL,F=D.FARB,HELL='#ecdcff',ROT='#ff6a5a',GR='#7dff9a',S=()=>Wv.srv;
 const UI={an:false,i:-1,nein:null,t0:0,art:'b',ok:null};
 const me=()=>D.da()?D.alleP()[mySlot()]:null,z=()=>1-D.ich();
 // Haendler, Ausbau, Bauauswahl und die grosse Ansicht der Pause gehen vor
 const sperre=()=>HAENDLER.offen()||SUPG.offen()||SDBILD.offen()||BAU.offen();
 const kann=()=>D.da()&&!Wv.du.ar&&scene==='arena'&&Wv.phase==='fight'&&!!me()&&!me().gone&&S().phase!=='aus',evo=()=>typeof SEVO!=='undefined'&&SEVO.offen,offen=()=>UI.an&&kann()&&!sperre()&&!evo();   // evo: die Auswahl der Entwicklung liegt ueber der Karte, danach ist die Karte wieder da
 // ---------------------------------------------------------- LAGE: Rahmen, Karte, neun Sorten (Bildmasse)
 const LX=()=>-OX+6+Math.min(6,OX*.2),halbH=()=>K3D.M.nischen[0][1]*2;
 // UNTEN: hier beginnt der gemalte Laufkreis (duell.js drawTouch), so weit darf die Karte reichen
 const UNTEN=181;
 function lage(){const v=K3D.M.w/(halbH()*1.25),L=[];
  // neun Sorten, drei mal drei, rechts neben der Karte
  const a=UI.art==='a',x=a?115:LX(),y=a?4:ANZ.obR(0,66+SDBILD.hoehe()+42,1,1)[1]+2,kh=a?94:Math.min(70,UNTEN-y-19),kw=Math.round(kh*v),g=2,sw=a?28:23,sh=(kh-2*g)/3;
  for(let i=0;i<9;i++)L.push({i,r:[x+4+kw+3+(i%3)*(sw+g),y+15+Math.floor(i/3)*(sh+g),sw,sh]});return{R:[x,y,4+kw+3+3*sw+2*g+4,15+kh+4],K:[x+4,y+15,kw,kh],L}}
 const drin=(q,[x,y,w,h],r=0)=>q.x>=x-r&&q.x<=x+w+r&&q.y>=y-r&&q.y<=y+h+r;
 const hin=(K,o)=>[K[0]+o.x/K3D.M.w*K[2],K[1]+(o.y-(z()?K3D.M.h-halbH():0))/halbH()*K[3]],her=(K,X,Y)=>[(X-K[0])/K[2]*K3D.M.w,(Y-K[1])/K[3]*halbH()+(z()?K3D.M.h-halbH():0)];
 // ---------------------------------------------------------- KNOPF links (Masse von ANZ.oben). In der gemeinsamen Pause steht dort SCHICKEN, dann oeffnet die Leiste
 let KN=null,ST_=null,kt=-9,lt=-9;
 const streif=(x,y,w,h)=>{ST_=ANZ.obR(x,y,w,h);lt=tick;if(UI.an){ctx.save();ctx.strokeStyle=F;ctx.lineWidth=1.4;HUDK.pfad(x-.5,y-.5,w+1,h+1,6);ctx.stroke();ctx.restore()}};
 function auge(x,y,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(-6,0);ctx.quadraticCurveTo(0,-6.4,6,0);ctx.quadraticCurveTo(0,6.4,-6,0);ctx.fill();circ(ctx,0,0,2.7,'#7a3cd0');circ(ctx,0,0,1.2,'#14062a');ctx.restore()}
 function knopf(x,y){if(!kann())return;const zu=UI.an&&!evo(),r=[x,y,128,20];KN=ANZ.obR(...r);kt=tick;const n=mySlot(),i=D.sorten().some(k=>k.ab<=D.zielW(n)&&k.p<=D.seelen(n)),a=i&&!UI.an?.5+.5*Math.sin(tick*.1):0;
  if(a>0){ctx.save();ctx.globalAlpha*=a*.5;ctx.fillStyle=F;HUDK.pfad(r[0]-2,r[1]-2,r[2]+4,r[3]+4,8);ctx.fill();ctx.restore()}
  HUDK.platte(...r,{f:UI.an?'#2c1450':'#5a2a9a',r:7,rand:F,o:.2});auge(x+13,y+10,1);txt(zu?'KARTE ZU':'GEGNER LIVE',x+24,y+(zu?6.5:3.5),7,'#ffffff','left',null);txt(zu?'':i?'MONSTER SCHICKEN':'ZUSEHEN',x+24,y+12,5,HELL,'left',null);if(!TOUCH.on)txt('G',x+118,y+6.5,7,F,'center',null)}
 const amKnopf=q=>kann()&&!sperre()&&(KN&&tick-kt<3&&drin(q,KN,2)||ST_&&tick-lt<3&&drin(q,ST_,1));
 const trifft=q=>!!q&&(amKnopf(q)||offen()&&drin(q,lage().R,2));
 // ---------------------------------------------------------- BEDIENUNG
 function um(){const da=UI.an&&evo();if(evo()){SEVO.zu();UI.an=true}else UI.an=!UI.an;UI.t0=tick;UI.nein=null;if(!da)UI.i=-1;sfx(UI.an?'select':'tick')}
 function tipp(q){const{K,L}=lage();for(const{i,r}of L)if(drin(q,r,1)){UI.i=UI.i===i?-1:i;return sfx('tick')}if(!drin(q,K,2))return;if(UI.i<0)return SDBILD.auf();
  const[x,y]=her(K,clamp(q.x,K[0]+2,K[0]+K[2]-2),clamp(q.y,K[1]+2,K[1]+K[3]-2)),g=D.darf(mySlot(),UI.i),o=D.stelle(x,y,z());if(g||!o){UI.nein={s:g||'HIER NICHT',t:tick};return sfx('block')}
  if(D.wunsch(UI.i,o[0],o[1])){UI.ok={x:o[0],y:o[1],t:tick};UI.nein=null;sfx('kauf')}}
 // Der Tipp auf die Karte wird beim Aufsetzen gemerkt: drueckt ein anderer Finger im selben Bild ANGRIFF, steht mouse schon woanders
 let TP=null;cv.addEventListener('pointerdown',e=>{if(!D.da()||scene!=='arena')return;const q=cpos(e);if(trifft(q))TP={x:q.x,y:q.y}});
 function step(){const q=TP||(mouse.click?mouse:null);TP=null;if(!kann()){UI.an=false;return}if(sperre())return;
  if(pressed.has('KeyG')&&D.echt()!=='pause'){pressed.delete('KeyG');um();return}
  if(offen()&&D.laeuft()&&!D.frueh())   // Taste 1 gehoert dem Knopf ENTWICKELN, solange er da ist
   for(let i=typeof SEVO!=='undefined'&&SEVO.bereit()?1:0;i<9;i++)if(pressed.has('Digit'+(i+1)))UI.i=UI.i===i?-1:i;
  if(!q)return;if(amKnopf(q)){mouse.click=false;um()}else if(offen()&&drin(q,lage().R,2)){mouse.click=false;tipp({x:q.x,y:q.y})}}
 {const s0=stepArena;stepArena=function(){try{if(D.da())step()}catch(e){console.error('LIVE-KARTE',e)}s0()}}   // vor allen anderen, mit dem ganzen Wv
 {const e0=arEvoHit;arEvoHit=function(q){return D.da()&&scene==='arena'&&trifft(q)||e0(q)}}
 // ---------------------------------------------------------- BILD
 const BO=[['#1f5062','#225669','#0a1a26'],['#5e3026','#66352a','#1c0c0c'],,['#2f4a34','#35523a','#0e1612']];
 function boden(K){const M=K3D.M,C=BO[M.welt|0]||BO[0],s=z(),[x,y,w,h]=K;SPR.mal('sdk|'+M.id+'|'+s+'|'+w,x,y,w,h,()=>{ctx.fillStyle=C[2];ctx.fillRect(x,y,w,h);const G=H3.nav(),n=M.nx,rh=G.n/n,y0=s?rh-Math.round(halbH()/16):0,ny=Math.round(halbH()/16),cw=w/n,ch=h/ny;
   for(let j=0;j<ny;j++)for(let i=0;i<n;i++){const k=(j+y0)*n+i;if(!G.reach[k])continue;ctx.fillStyle=(i>>2)+(j>>2)&1?C[0]:C[1];ctx.fillRect(x+i*cw,y+j*ch,cw+.3,ch+.3)}})}
 const fleck=(x,y,r,c)=>{circ(ctx,x,y,r+1,HUDK.DUN);circ(ctx,x,y,r,c)};
 // ---------------------------------------------------------- BAUTEN: gelbes Schild mit dunklem Zeichen (Held: roter Kreis, Monster: gruener Punkt), darunter je Stufe ein Punkt. BS halbe Breite des Schilds
 const BGELB='#ffc83a',BD='#2a1606',eck=(x,y,k,L)=>{ctx.fillStyle=BD;ctx.beginPath();L.forEach(([a,b],i)=>i?ctx.lineTo(x+a*k,y+b*k):ctx.moveTo(x+a*k,y+b*k));ctx.closePath();ctx.fill()};
 function zeichenBau(ty,x,y,k){
  if(ty==='arrow')eck(x,y,k,[[-3,4],[-2.2,-1],[-3.4,-1],[-3.4,-4],[-1.8,-4],[-1.8,-2.6],[-.8,-2.6],[-.8,-4],[.8,-4],[.8,-2.6],[1.8,-2.6],[1.8,-4],[3.4,-4],[3.4,-1],[2.2,-1],[3,4]]);   // Turm mit Zinnen
  else if(ty==='mortar'){eck(x,y,k,[[-4,4],[-3.4,1.4],[3.4,1.4],[4,4]]);eck(x,y,k,[[-3,.8],[.2,-3.2],[2.6,-1.4],[0,2.4]]);circ(ctx,x+3*k,y-3.4*k,1.25*k,BD)}   // schraeges Rohr mit Kugel
  else{eck(x,y,k,[[0,-3.6],[4.2,4],[1.3,4],[0,.6],[-1.3,4],[-4.2,4]]);eck(x,y,k,[[-.4,-5],[2.6,-4.2],[-.4,-3.3]])}}   // Zelt mit Fahne
 // Plaetze auf der Karte: stehen zwei Bauten zu eng, ruecken die Schilder hoechstens SCHUB auseinander
 const SCHUB=4;
 function lageBau(K){const B=(Wv.bau||[]).slice().sort((a,b)=>a.id-b.id),n=UI.art==='a'?6.5:5.5,L=B.map(b=>{const[x,y]=hin(K,b);return{b,x,y,x0:x,y0:y,n}});
  for(let g=0;g<4;g++)for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){const a=L[i],c=L[j],dx=a.x-c.x||.1,dy=a.y-c.y,ox=2*n+1-Math.abs(dx),oy=2*n+2-Math.abs(dy);if(ox<=0||oy<=0)continue;if(ox<oy){const d=ox/2*Math.sign(dx);a.x+=d;c.x-=d}else{const d=oy/2*(Math.sign(dy)||1);a.y+=d;c.y-=d}}
  for(const q of L){q.x=clamp(clamp(q.x,q.x0-SCHUB,q.x0+SCHUB),K[0]+n+1,K[0]+K[2]-n-1);q.y=clamp(clamp(q.y,q.y0-SCHUB,q.y0+SCHUB),K[1]+n+1,K[1]+K[3]-n-2.5)}return L}
 function bauten(K){for(const{b,x,y,n}of lageBau(K)){const tot=b.tot||!(b.hp>0),k=n/5.5;
   if(tot){ctx.save();ctx.globalAlpha*=.8;HUDK.platte(x-n,y-n,2*n,2*n,{f:'#4a4048',r:2.5});for(const s of[-1,1])Lp(ctx,{x:x-3*k,y:y-3*k*s},{x:x+3*k,y:y+3*k*s},1.6,'#ff7a6a');ctx.restore();continue}   // gerade zerstoert, verschwindet mit dem Bau
   const eng=b.hp<b.maxhp*.35&&tick%30<15;ctx.fillStyle=HUDK.DUN;HUDK.pfad(x-n-1,y-n-1,2*n+2,2*n+2,3);ctx.fill();ctx.fillStyle=eng?'#ff7a4a':BGELB;HUDK.pfad(x-n,y-n,2*n,2*n,2.5);ctx.fill();zeichenBau(b.ty,x,y,k);
   const v=clamp(b.lv||1,1,4);for(let i=0;i<v;i++){const u=x+(i-(v-1)/2)*3.4;circ(ctx,u,y+n+.6,1.7,HUDK.DUN);circ(ctx,u,y+n+.6,1.05,'#ffffff')}}}
 function inhalt(K){const V=Wv,s=z(),P=o=>hin(K,o);
  if(V.hdl){const[x,y]=P(V.hdl);fleck(x,y,3,'#ffd040')}
  for(const q of Wv.du.q)if(q.z===s){const[x,y]=P(q);ctx.strokeStyle=F;ctx.lineWidth=1.2;ctx.setLineDash([2,1.5]);ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.stroke();ctx.setLineDash([])}
  for(const q of V.proj)if(q.t==='a_dseele'&&!q.dead){const[x,y]=P(q),u=(tick%20)/20;ctx.strokeStyle=F;ctx.lineWidth=1.6;ctx.globalAlpha=1-u*.6;ctx.beginPath();ctx.arc(x,y,3+u*6,0,7);ctx.stroke();ctx.globalAlpha=1;circ(ctx,x,y,2,F)}
  for(const a of V.al){if(a.act==='die'||a.hd)continue;const[x,y]=P(a);if(a.trp||!a.mon&&a.o>=0&&!a.boss)fleck(x,y,1.7,'#ffb0a0');else fleck(x,y,a.boss?4.6:a.mini?3.6:2.1,a.ge?'#b45cff':a.boss?'#4fe0a8':'#9fe0c8')}
  bauten(K);   // ueber den Monstern, damit man sie im Gedraenge sieht, unter den Helden
  for(const p of V.P){if(!p||p.gone)continue;const[x,y]=P(p),r=3.7;if(p.down){fleck(x,y,r,'#4a3038');txt('X',x,y-3,6,'#ff9a90','center',null);continue}fleck(x,y,r+.8,'#ffffff');circ(ctx,x,y,r,'#e03a3a');const h=clamp(p.hp/p.maxhp,0,1);ctx.fillStyle=HUDK.DUN;ctx.fillRect(x-7,y-10,14,3);ctx.fillStyle=h<.35?'#ff9a40':'#ff5a5a';ctx.fillRect(x-6.4,y-9.4,12.8*h,1.8)}}
 function sorte(k,i,r){const[x,y,w,h]=r,n=mySlot(),g=D.darf(n,i),an=UI.i===i,frueh=D.zielW(n)<k.ab,arm=D.seelen(n)<k.p;ctx.save();if(an){ctx.fillStyle='#ffffff';HUDK.pfad(x-1.2,y-1.2,w+2.4,h+2.4,6);ctx.fill()}
  HUDK.platte(x,y,w,h,{f:frueh?'#1a1a26':g?'#2a1c40':'#4a2488',r:5,rand:an?null:frueh?'#3a3a4c':k.st===3?ROT:k.st?'#ffd040':F});if(frueh)ctx.globalAlpha*=.4;SHUD.zeichen(k.a,x+w/2,y+h*.36,h/30,k.st);ctx.globalAlpha=1;if(k.z>1)txt('x'+k.z,x+w-2,y+1.5,5,'#ffffff','right',HUDK.DUN);
  if(frueh)txt('W'+k.ab,x+w/2,y+h-8,5,'#b0b0c8','center',null);else txt(String(k.p),x+w/2,y+h-8,6,arm?'#ff9090':HELL,'center',null);
  ctx.restore()}
 function malen(){const{R,K,L}=lage(),n=mySlot(),u=ease(clamp((tick-UI.t0)/8,0,1)),so=D.sofort(n),pz=D.echt()==='pause',wa=D.wartend(z());ctx.save();ctx.globalAlpha*=u;HUDK.platte(...R,{f:'#160c26',r:8,a:.9,rand:F});
  const a=UI.nein&&tick-UI.nein.t<70?UI.nein.s+(UI.nein.s.startsWith('BRAUCHE')?' SEELEN':''):'',t=a||(so?'KOMMT SOFORT'+(wa>0?' - '+wa+' WARTEN':''):'KOMMT IN WELLE '+D.zielW(n));
  // links was gilt, rechts die Seelen. WARTEN: Geschickte, die noch keinen Platz haben und nachruecken
  ANZ.zeile(t,R[0]+6,R[1]+4.5,R[2]-48,a?'#ff9a90':so?GR:'#ffd070','left',6);SDBILD.seele(R[0]+R[2]-36,R[1]+9,3.4);txt(String(D.seelen(n)),R[0]+R[2]-30,R[1]+5.5,6,HELL,'left',null);
  ctx.save();ctx.beginPath();ctx.rect(...K);ctx.clip();boden(K);D.mit(z(),()=>inhalt(K));
  if(UI.ok&&tick-UI.ok.t<24){const[x,y]=hin(K,UI.ok),q=(tick-UI.ok.t)/24;ctx.strokeStyle='#ffffff';ctx.globalAlpha=1-q;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,3+q*12,0,7);ctx.stroke();ctx.globalAlpha=1}
  if(!TOUCH.on&&UI.i>=0&&drin(mouse,K)){const k=D.darf(n,UI.i);ctx.strokeStyle=k?ROT:'#ffffff';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(mouse.x,mouse.y,5,0,7);ctx.stroke()}
  if(UI.i<0){const s='TIPPEN: HINUEBER',p=.75+.25*Math.sin(tick*.1);ctx.globalAlpha*=p;HUDK.platte(K[0]+K[2]/2-s.length*2.5-6,K[1]+2,s.length*5+12,11,{f:'#3a1668',r:5,rand:F});txt(s,K[0]+K[2]/2,K[1]+5,5,'#ffffff','center',null);ctx.globalAlpha/=p}
  if(!so&&!pz){const s='GEGNER IST SCHON FERTIG';HUDK.platte(K[0]+K[2]/2-s.length*2.5-6,K[1]+K[3]-13,s.length*5+12,11,{f:'#123a22',r:5});txt(s,K[0]+K[2]/2,K[1]+K[3]-10,5,GR,'center',null)}
  ctx.restore();D.sorten().forEach((k,i)=>sorte(k,i,L[i].r));ctx.restore()}
 {const h0=arenaHUD;arenaHUD=function(){h0();if(D.da()&&offen())try{malen()}catch(e){if(!malen.f){malen.f=1;console.error('LIVE-KARTE Bild',e)}}}}
 {const s0=startArena;startArena=function(c){UI.an=false;UI.nein=UI.ok=null;KN=ST_=null;return s0(c)}}
 return{UI,lageBau,um,offen,lage,knopf,streif,hin,her,trifft}})();
