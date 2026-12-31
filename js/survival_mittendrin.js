// Fallen Thrones - SURVIVAL: Seite MITTENDRIN. Hinter dem kleinen Knopf unter SPIELEN (menue.js): acht Stationen zum Durchtippen, dahinter laeuft der Film der Station, LOS startet genau dort.
// =====================================================================================
// Film: MENUE_SRV.zeig(Name) (menue_srv.js). Filme 1 bis 4 sind die des Startbilds, 5 bis 8 stehen in menue_srv_szenen.js und je Welt in deren Datei.
// Runde: EIN.start(sz) (survival_einstieg.js), dort stehen Muenzen, Bauten, Waren und Entwicklungen je Station (EIN.SZ). EIN.kasse(sz) nennt sie vorher.
// WELTEN: STA sind die acht Stationen fuer alle Welten. Eine Welt kann eigene Filme oder Worte mitbringen: MITTE_SRV.dazu(welt,{5:{film:'boss'},10:{wort:'..'}}). Was fehlt, kommt aus STA, und ein Film, den es in der Welt nicht gibt, wird durch einen der ersten vier ersetzt (ERSATZ in menue_srv.js).
// Wellen: 1, 3, 5, 7, 10, 12, 14, 16. Jede hat etwas Eigenes: Start, Mini-Boss, Boss, die Welle vor der ersten Entwicklung, zweiter Boss, Ansturm auf die Bauten, die Welle nach der zweiten Entwicklung, Gegnerhelden.
// =====================================================================================
const MITTE_SRV=(()=>{
 const STA=[{w:1,sz:'w1',film:'lauf',wort:'VON VORN',c:'#9fe8ff'},{w:3,sz:'w3',film:'kampf',wort:'MINI-BOSS',c:'#ffb060'},{w:5,sz:'w5',film:'boss',wort:'BOSS',c:'#ff6a50',boss:1},{w:7,sz:'w7',film:'evo',wort:'ENTWICKLUNG',c:'#d8a8ff'},
  {w:10,sz:'w10',film:'boss2',wort:'BOSS',c:'#ff6a50',boss:1},{w:12,sz:'w12',film:'tuerme',wort:'BELAGERUNG',c:'#7dff9a'},{w:14,sz:'w14',film:'sturm',wort:'ANSTURM',c:'#ffb060'},{w:16,sz:'w16',film:'helden',wort:'GEGNERHELDEN',c:'#ff7a9a'}];
 const SATZ={1:'ALLES BEGINNT HIER',3:'DER ERSTE GROSSE GEGNER',5:'DIREKT IN DEN BOSSKAMPF',7:'DANACH ENTWICKELST DU DICH',10:'EIN NEUER BOSS WARTET',12:'HALTE DEINE TUERME',14:'ES WERDEN IMMER MEHR',16:'SIE KAEMPFEN WIE DU'};
 const WELT=[];let offen=false,nr=0,t0=0,tw=0,fok='los',von=0,rt=-99;
 const welt=()=>ZULETZT.da().sw,station=i=>Object.assign({satz:SATZ[STA[i].w]},STA[i],(WELT[welt()]||{})[STA[i].w]),da=()=>offen&&scene==='menu'&&menuModus()==='srv';
 const L0=()=>-OX+Math.max(10,RANDX+4),R0=()=>W+OX-Math.max(10,RANDR+4),klemm=(v,a,b)=>v<a?a:v>b?b:v;
 const GELB='#ffe48a',Y=204,HO=54;
 function auf(){if(!srv3()){sfx('block');return say('Survival gibt es nur in 3D')}sfx('select');if(typeof EIN!=='undefined')EIN.ab();offen=true;t0=tw=tick;fok='los';von=0;film()}
 function zu(leise){if(!offen)return;offen=false;if(typeof EIN!=='undefined'&&!leise)EIN.ab();if(typeof MENUE_SRV!=='undefined')MENUE_SRV.zeig(null);if(!leise)sfx('tick')}
 const film=()=>{if(typeof MENUE_SRV!=='undefined')MENUE_SRV.zeig(station(nr).film)};
 function geh(i){i=klemm(i,0,STA.length-1);if(i===nr)return;if(EIN.wartet())EIN.ab();von=i>nr?1:-1;nr=i;tw=tick;sfx('tick');film()}
 const los=()=>EIN.start(station(nr).sz)||sfx('block');

 // ---------------------------------------------------------- KNOEPFE
 function knoepfe(){const l=L0(),r=R0(),p=22,g=4,x0=l+p+g+2,b=(r-p-g-2-x0-g*7)/8,L=[{k:'zu',x:l,y:6,w:86,h:22},{k:'los',x:r-138,y:139,w:138,h:46},{k:'-',x:l,y:Y,w:p,h:HO,aus:nr===0},{k:'+',x:r-p,y:Y,w:p,h:HO,aus:nr===STA.length-1}];
  STA.forEach((s,i)=>L.push({k:'s'+i,i,x:x0+i*(b+g),y:Y,w:b,h:HO}));return L}
 function tu(q){if(q.k==='zu')return zu();if(q.k==='los')return los();if(q.k==='-')return geh(nr-1);if(q.k==='+')return geh(nr+1);if(q.i===nr)return;geh(q.i)}
 // Wischen auf dem Bild: nach links zur naechsten Station, nach rechts zurueck
 let wisch=null;if(typeof cv!=='undefined'&&cv.addEventListener){cv.addEventListener('pointerdown',e=>{wisch=null;if(!da())return;const p=cpos(e);if(!knoepfe().some(q=>p.x>=q.x-3&&p.x<=q.x+q.w+3&&p.y>=q.y-3&&p.y<=q.y+q.h+3))wisch={x:p.x,y:p.y,id:e.pointerId}});
  const hoch=e=>{const w=wisch;wisch=null;if(!w||!da()||e.pointerId!==w.id||e.type==='pointercancel')return;const p=cpos(e),dx=p.x-w.x;if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(p.y-w.y)*1.3)geh(nr+(dx<0?1:-1))};cv.addEventListener('pointerup',hoch);cv.addEventListener('pointercancel',hoch)}
 function schritt(){film();if(anyP(['Escape','Backspace']))return zu();if(anyP(['ArrowRight','KeyD']))return geh(nr+1);if(anyP(['ArrowLeft','KeyA']))return geh(nr-1);
  for(let i=0;i<STA.length;i++)if(anyP(['Digit'+(i+1)]))return geh(i);
  if(anyP(['Enter','Space','KeyF','Comma']))return los();const L=knoepfe();
  if(mouse.moved){const q=L.find(q=>inR(q.x,q.y,q.w,q.h));fok=q?q.k:''}
  if(mouse.click&&tick-t0>6){const q=L.find(q=>inR(q.x-2,q.y-3,q.w+4,q.h+6));if(q){mouse.click=false;tu(q)}}}

 // ---------------------------------------------------------- BILDER DER KARTEN: karten/srv_stationen.webp, acht Spalten, je Welt eine Zeile (aus den Filmen fotografiert). Solange es fehlt: Zahl auf Farbe
 let BI=null;const bild=()=>{if(!BI&&typeof Image!=='undefined'){BI=new Image();BI.src='karten/srv_stationen.webp'}return BI&&BI.complete&&BI.naturalWidth?BI:null};
 const muenze=(x,y,r)=>{circ(ctx,x,y,r+1,'#05080f');circ(ctx,x,y,r,'#e08f1e');circ(ctx,x,y-.4,r*.78,'#ffd45e');ctx.fillStyle='#a8620c';ctx.fillRect(x-.8,y-r*.45,1.6,r*.9)};
 const stern=(x,y,r,c)=>{for(const[R,f]of[[r+1.6,'#05080f'],[r,c]]){const P=[];for(let i=0;i<8;i++){const a=i*.7854-1.5708,q=i%2?R*.42:R;P.push({x:x+Math.cos(a)*q,y:y+Math.sin(a)*q})}poly(ctx,P,f)}};
 function karte(q,an){const s=station(q.i),ja=q.i===nr,{x,w,h}=q,y=q.y-(ja?5:an?1:0),b=bild();ctx.fillStyle=ST.F.tinte;ST.rund(x-1.5,y-1.5,w+3,h+4.5,6);ctx.fill();ctx.fillStyle=ja?'#a8761c':'#12222e';ST.rund(x,y+2.5,w,h,5);ctx.fill();
  ctx.save();ST.rund(x,y,w,h,5);ctx.clip();const z=welt(),n=b?Math.round(b.naturalHeight/(b.naturalWidth/8)/.9):0;
  if(b&&z<Math.max(1,n)){const bw=b.naturalWidth/8,bh=b.naturalHeight/Math.max(1,n),f=Math.max(w/bw,h/bh),sw=w/f,sh=h/f;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,q.i*bw+(bw-sw)/2,z*bh+(bh-sh)/2,sw,sh,x,y,w,h)}
  else{const g=ctx.createLinearGradient(x,y,x+w*.4,y+h);g.addColorStop(0,z?'#7a2a18':'#1c6478');g.addColorStop(1,z?'#240a0c':'#081c2a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}
  if(!ja){ctx.fillStyle='rgba(4,8,16,.4)';ctx.fillRect(x,y,w,h)}const u=ctx.createLinearGradient(0,y+h*.35,0,y+h);u.addColorStop(0,'rgba(4,6,14,0)');u.addColorStop(1,'rgba(4,6,14,.92)');ctx.fillStyle=u;ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y,w,1.2);
  if(s.boss){ctx.fillStyle='#d8341e';ctx.fillRect(x,y+h-2.4,w,2.4)}ctx.restore();
  if(ja)ST.rahmen(x,y,w,h,5,GELB);else if(an)ST.rahmen(x,y,w,h,5,'#9fe8ff');
  const g=Math.min(16,w*.34);ST.gross(String(s.w),x+w/2,y+h-g-13,g,ja?'#fff2c0':'#ffffff');const t=s.wort,k=Math.min(6,(w-3)/t.length);txt(t,x+w/2,y+h-9.5,Math.max(4,k),ja?GELB:'#cfe0e8','center')}

 // ---------------------------------------------------------- MALEN. steht = das 3D-Bild dahinter ist da
 function mal(steht){const s=station(nr),L=knoepfe(),q=k=>L.find(b=>b.k===k),l=L0(),hi=k=>fok===k&&!TOUCH.on,t=mTF(),e=ease(klemm((t-tw)/14,0,1)),wart=EIN.wartet();
  {const a=(t-t0)/12;if(a<1){ctx.fillStyle=`rgba(3,7,14,${.6*(1-a)})`;ctx.fillRect(-OX,0,CW,H)}}
  ST.schleier('l',CW*.42,.66);ST.schleier('r',CW*.3,.4);ST.schleier('u',112,.86);ST.schleier('o',44,.6);
  if(!steht)txt('LAEDT'+'.'.repeat((tick/20|0)%4),W/2-20,120,8,'#d8e8ee');
  ST.gross('MITTENDRIN EINSTEIGEN',W/2,10,Math.min(12,(CW-2*(l+OX)-190)/21),GELB);
  {const n=SDOCK.name(welt()),d=DIFF[ZULETZT.da().df],r=R0();ANZ.zeile(n,r,8,96,'#ffffff','right');ANZ.zeile('STUFE '+d.n,r,19,96,d.c,'right',6)}
  // Links gross: die Welle, das Stichwort, darunter womit man anfaengt
  ctx.save();ctx.globalAlpha*=.25+.75*e;ctx.translate(von*(1-e)*16,0);ST.gross('WELLE',l+2,42,12,'#ffffff','left');ST.gross(String(s.w),l,56,46,s.c,'left');const g=Math.min(14,190/s.wort.length);ST.gross(s.wort,l+2,109,g,'#ffffff','left');ANZ.zeile(s.satz,l+2,127,200,'#cfe4ee','left',6);
  const K=EIN.kasse(s.sz),Z=[];if(K){if(s.w>1)Z.push([()=>muenze(l+8,0,5.4),K.geld+' MUENZEN','#ffe08a']);if(K.bauten)Z.push([()=>BAU.ikon('arrow',l+8,1,.62),K.bauten===1?'1 BAU':K.bauten+' BAUTEN','#bff0c8']);if(K.waren)Z.push([()=>HAENDLER.ikon('trank',l+8,0,'#6aff8a',.42),K.waren===1?'1 WARE':K.waren+' WAREN','#c8dcff']);if(K.evo)Z.push([()=>stern(l+8,0,6.4,'#d8a8ff'),K.evo===1?'1 ENTWICKLUNG WAEHLEN':K.evo+' ENTWICKLUNGEN WAEHLEN','#e8ccff'])}
  if(s.w===1)Z.push([()=>stern(l+8,0,5.4,'#9fe8ff'),'BEI NULL ANFANGEN','#cfe4ee']);
  const spalte=Z.length>2?2:1;Z.forEach(([f,n,c],i)=>{const v=spalte>1?[0,0,1,1][i]:i,u=spalte>1&&i%2&&i<3?1:0,b=spalte>1?[108,82]:[190,0],x=u?112:0,y=147+v*18;if(spalte>1&&i===3){}ctx.save();ctx.translate(x,y+4);try{f()}catch(_){}ctx.restore();ANZ.zeile(n,l+19+x,y,spalte>1&&i<2?b[u]-12:180,c,'left')});ctx.restore();
  for(const b of L)if(b.i!==undefined&&b.i!==nr)karte(b,hi(b.k));karte(q('s'+nr),false);
  for(const[k,z]of[['-','<'],['+','>']]){const b=q(k);ST.knopf(b.x,b.y,b.w,b.h,z,{g:14,hi:hi(k)&&!b.aus,art:b.aus?'aus':'norm'})}
  {const b=q('zu');ST.knopf(b.x,b.y,b.w,b.h,'ZURUECK',{g:8,hi:hi('zu')})}
  {const b=q('los'),z=1+.012*Math.sin(t*.08)+(hi('los')?.02:0);ctx.save();ctx.translate(b.x+b.w/2,b.y+b.h/2);ctx.scale(z,z);ctx.translate(-b.w/2,-b.h/2);ST.form(0,0,b.w,b.h,{art:'gold',r:9,lippe:6});if(hi('los'))ST.rahmen(0,0,b.w,b.h,9);
   txt(wart?'GLEICH':'LOS',b.w/2,8,16,'#2a1400','center','rgba(255,246,200,.8)');txt(wart?'KARTE LAEDT':'AB WELLE '+s.w,b.w/2,28,6,'#5a2c00','center',null);if(wart&&!EIN.bereit()){const u=klemm(EIN.info().vz,0,1);ctx.fillStyle='rgba(42,20,0,.4)';ctx.fillRect(12,37,b.w-24,2.4);ctx.fillStyle='#fff6c8';ctx.fillRect(12,37,(b.w-24)*u,2.4)}ctx.restore();
   if(s.w>1)ANZ.zeile('KRONEN GIBT ES NUR VON VORN',b.x+b.w/2,b.y+b.h+4,b.w,'#a8c4d0','center',5)}}

 // Der kleine Knopf im Startbild, unter SPIELEN
 function knopf(q,an){const{x,y,w,h}=q,A=ST.form(x,y,w,h,{art:'norm',r:6});ctx.fillStyle='rgba(255,208,64,.12)';ST.rund(x+1,y+1,w-2,h-4,5);ctx.fill();if(an)ST.rahmen(x,y,w,h,6);const m=y+(h-3)/2;symbol('mitte',x+17,m,'#ffd45e',.95);txt('MITTENDRIN',x+33,m-7.5,8,'#ffffff','left');txt('WELLE 1 BIS 16 WAEHLEN',x+33,m+3,5,'#9fd4e4','left',null)}
 {const s0=step;step=function(){if(offen&&scene!=='menu')zu(true);return s0()}}
 return{auf,zu,geh,los,schritt,mal,knopf,knoepfe,station,STA,dazu:(w,d)=>{WELT[w]=Object.assign(WELT[w]||{},d)},get offen(){return da()},get nr(){return nr}}})();
