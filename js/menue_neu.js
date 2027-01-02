// Fallen Thrones - STARTBILD MIT SURVIVAL (vom Nutzer am 31.12.2026 gewaehlt: 1a, weiter weg, mit Kamerafahrt). Zwei Ansichten derselben Szene LAGER (menue_srv_varianten.js):
//   WEIT = Hauptmenue: die ganze Halle von oben mit streifenden Monstern. Rechts nur noch SPIELEN, unten HELD und die Welten.
//   NAH  = SURVIVAL-Menue: SPIELEN faehrt die Kamera ans Feuer. Dort waehlt man Helden, Mitspieler, Spielart und Stufe, das zweite SPIELEN startet.
// HELD oeffnet in beiden Ansichten die Heldenauswahl (Entwicklungen, Werte, Skins, Thronling, Mitstreiter). Ohne 3D und beim allerersten Start gilt das alte Startbild (an() ist dann falsch).
const MENEU=(()=>{
 const GELB='#ffe48a',GRUEN='#7dff9a',TINTE='#05080f',DAUER=66,da=()=>ZULETZT.da(),R=()=>MRX()+MKB;
 let nahe=false,u=0,ut=-9,fok='los';   // u: 0 weit, 1 am Feuer
 const an=()=>menuModus()==='srv'&&typeof MENUE_SRV!=='undefined'&&!MENUE_SRV.tot&&MENUE_SRV.fest==='lager'&&srv3()&&MENUE_SRV.hat(da().sw)&&!(typeof EIN!=='undefined'&&(EIN.erst()||EIN.wartet()));
 const nah=()=>nahe&&scene==='menu'&&an(),weich=x=>x*x*x*(x*(x*6-15)+10);
 function uhr(){if(ut===tick)return;const n=clamp(tick-ut,0,4);ut=tick;u=clamp(u+(nahe?n:-n)/DAUER,0,1)}
 const jetzt=()=>weich(clamp(u+(typeof SCHRITTF==='number'&&u>0&&u<1?(SCHRITTF-1)*(nahe?1:-1)/DAUER:0),0,1));
 function hin(){if(!an())return false;if(!nahe){nahe=true;fok='los';ut=tick;sfx('select')}return true}
 function zurueck(){nahe=false;ut=tick;mFok='spiel';sfx('tick')}
 if(typeof MENUE_SRV!=='undefined'){MENUE_SRV.weite=()=>1-jetzt();MENUE_SRV.versatz=()=>{const q=jetzt();return[24+(0-24)*q,-2-46*q,1]}}
 // Eine Runde beginnt: danach steht wieder das Hauptmenue da
 {const s0=step;step=function(){if(nahe&&!['menu','select','online','controls','joining'].includes(scene)){nahe=false;u=0}return s0()}}

 // ---------------------------------------------------------- PUNKTE
 const X0=()=>-OX+Math.max(12,RANDX+4),X1=()=>W+OX-Math.max(12,RANDR+4);
 function weitP(){const L=[...menuKacheln(MLX(),da(),RUNDE.info()),{k:'name',x:W/2-60,y:6,w:120,h:20},...SDOCK.punkte(),{k:'spiel',x:MRX(),y:214,w:MKB,h:48}],e=W+OX-8;L.push({k:'mus',x:e-24,y:6,w:24,h:22},{k:'tasten',x:e-52,y:6,w:24,h:22});if(vollDa())L.push({k:'voll',x:e-80,y:6,w:24,h:22});return L}
 const KARTEN=[['gem','GEMEINSAM','BIS 4 HELDEN'],['netz','MIT FREUNDEN','ONLINE BIS 4'],['geg','GEGENEINANDER','BIS 3 GEGEN 3'],['mitte','MITTENDRIN','WELLE 1 BIS 16']];
 function nahP(){const x=X0(),w=X1()-x,b=(w-24)/4,hb=Math.min(164,w*.29),gb=Math.min(164,w*.29),sb=(w-hb-gb-24)/3,L=[{k:'zu',x,y:6,w:76,h:24},{k:'lex',x:X1()-80,y:6,w:80,h:24},{k:'rang',x:X1()-184,y:6,w:96,h:24}];
  KARTEN.forEach(([k],i)=>L.push({k,x:x+i*(b+8),y:158,w:b,h:48}));L.push({k:'held',x,y:214,w:hb,h:48});for(let i=0;i<3;i++)L.push({k:'d'+i,x:x+hb+12+i*sb,y:226,w:sb-4,h:34});L.push({k:'los',x:X1()-gb,y:214,w:gb,h:48});
  if(u>.95){const O=MENUE_SRV.orte||[],P=plaetze();O.forEach((o,i)=>{if(!i||P[i-1]==null||o.o.x<-900)return;const n=CHARS[o.ci].short.length*6+28;L.push({k:'t'+P[i-1],x:o.o.x-n/2,y:clamp(o.o.y-15,34,130),w:n,h:15,ci:o.ci,schild:1})});
   {const T=L.filter(q=>q.schild).sort((a,b)=>a.x-b.x);for(let i=1;i<T.length;i++){const e=T[i-1].x+T[i-1].w+4-T[i].x;if(e>0){T[i-1].x-=e/2;T[i].x+=e/2}}}   // Schilder ruecken auseinander, statt sich zu verdecken
   if(P.length<3&&MENUE_SRV.platz){const p=MENUE_SRV.platz(P.length);if(p&&p.x>-900)L.push({k:'plus',x:p.x-15,y:Math.min(p.y-15,122),w:30,h:30,schild:1})}}
  return L}
 const plaetze=()=>SBOT.da().an.map((v,i)=>v?i:-1).filter(i=>i>=0);
 const punkte=()=>nah()?nahP():weitP();

 // ---------------------------------------------------------- BEDIENUNG der nahen Ansicht (die weite laeuft ueber menuLos in menue.js)
 function los(k){if(k==='zu')return zurueck();if(k==='held')return heldWahl();
  if(k==='los'){sfx('select');SDLOB.setz(0);return ZULETZT.los()}
  if(k==='gem')return sfx('tick');
  if(k==='netz'){sfx('select');SDLOB.setz(0);scene='online';oi=0;return}
  if(k==='geg')return SMENUE.gegen();
  if(k==='mitte')return MITTE_SRV.auf();
  if(k==='rang')return RLIST.auf();
  if(k==='lex')return SMENUE.auf('lex',{lex:1,w:da().sw});
  if(k==='plus'){const i=SBOT.da().an.indexOf(0);SBOT.setzAn(i,1);return sfx('select')}
  if(k[0]==='t')return SBOT.auf(+k[1]);
  if(k[0]==='d'){sfx('tick');ZULETZT.setz({df:+k[1]})}}
 function schritt(){if(anyP(['Escape','Backspace']))return zurueck();if(u<.6){mouse.click=false;return}const L=nahP();let a=L.find(q=>q.k===fok);if(!a){fok='los';a=L.find(q=>q.k==='los')}
  for(const[K,x,y]of[[['KeyW','ArrowUp'],0,-1],[['KeyS','ArrowDown'],0,1],[['KeyA','ArrowLeft'],-1,0],[['KeyD','ArrowRight'],1,0]])if(anyP(K)){const b=richtung(L,a,x,y);if(b){fok=b.k;a=b;sfx('tick')}}
  const t=[...L].reverse().find(q=>{const r=q.schild?5:2;return inR(q.x-r,q.y-r,q.w+2*r,q.h+2*r)});MDREH.tipp();
  if(t){if(mouse.moved&&fok!==t.k){fok=t.k;sfx('tick')}if(mouse.click){mouse.click=false;fok=t.k;return los(t.k)}}
  if(anyP(['Enter','Space','KeyF','Comma']))los(fok)}

 // ---------------------------------------------------------- MALEN
 const BI={},hol=n=>{let b=BI[n];if(!b){b=BI[n]=new Image();b.src='karten/'+n+'.webp'}return b.complete&&b.naturalWidth?b:null};
 function deck(b,x,y,w,h,sx,sy,sw,sh){const f=Math.max(w/sw,h/sh),bw=w/f,bh=h/f;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,sx+(sw-bw)/2,sy+(sh-bh)*.32,bw,bh,x,y,w,h)}
 // Bild einer Spielart: Ausschnitte aus den Bildern, die es schon gibt (srv_gegen: 5 Spalten je Welt, srv_ring: 3 Spalten je Welt, srv_stationen: 8 Spalten)
 function bild(k,x,y,w,h){const b=hol(k==='mitte'?'srv_stationen_'+da().sw:k==='netz'?'srv_ring':'srv_gegen');if(!b)return;const n=k==='mitte'?8:k==='netz'?3:5,s=b.naturalWidth/n,z=k==='mitte'?0:Math.min(da().sw,Math.round(b.naturalHeight/s)-1),hh=k==='mitte'?b.naturalHeight:s;deck(b,x,y,w,h,(k==='gem'?1:k==='mitte'?6:0)*s,z*s,s,hh);
  if(k==='geg'){ctx.save();ctx.beginPath();ctx.moveTo(x+w*.56,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x+w*.44,y+h);ctx.clip();deck(b,x+w*.42,y,w*.6,h,2*s,z*s,s,s);ctx.restore();ctx.strokeStyle='#fff2c0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+w*.56,y);ctx.lineTo(x+w*.44,y+h);ctx.stroke()}}
 function karte(q,t,s,ja,hi){const{x,y,w,h}=q;ctx.fillStyle=TINTE;ST.rund(x-1.6,y-1.6,w+3.2,h+5,8);ctx.fill();ctx.fillStyle=ja?'#a8761c':'#12222e';ST.rund(x,y+2.6,w,h,7);ctx.fill();ctx.save();ST.rund(x,y,w,h,7);ctx.clip();ctx.fillStyle='#123a4c';ctx.fillRect(x,y,w,h);bild(q.k,x,y,w,h);
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(4,6,14,.1)');g.addColorStop(1,'rgba(4,6,14,.92)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x,y,w,1.2);ctx.restore();
  if(ja){ctx.strokeStyle='#ffd040';ctx.lineWidth=2.4;ST.rund(x-.4,y-.4,w+.8,h+.8,7);ctx.stroke()}else if(hi)ST.rahmen(x,y,w,h,7,'#9fe8ff');const f=Math.min(9,(w-8)/t.length);ST.gross(t,x+w/2,y+h-12-f,f,ja?'#fff2c0':'#ffffff');txt(s,x+w/2,y+h-9,Math.min(6,(w-6)/s.length),'#bfe0ea','center')}
 function gold(q,t,hi,g=16){const z=1+.012*Math.sin(mTF()*.08)+(hi?.02:0),{w,h}=q;ctx.save();ctx.translate(q.x+w/2,q.y+h/2);ctx.scale(z,z);ctx.translate(-w/2,-h/2);ST.form(0,0,w,h,{art:'gold',r:9,lippe:6});if(hi)ST.rahmen(0,0,w,h,9);
  const l=(mTF()%210)/34;if(l<1){ctx.save();ST.rund(0,0,w,h-6,9);ctx.clip();const X=-40+l*(w+60);poly(ctx,[{x:X,y:0},{x:X+16,y:0},{x:X-6,y:h},{x:X-22,y:h}],'rgba(255,255,255,.35)');ctx.restore()}txt(t,w/2,(h-6)/2-g/2+.5,g,'#2a1400','center','rgba(255,246,200,.8)');ctx.restore()}
 function schild(q,hi){const{x,y,w,h}=q,c=hi?'#ffffff':GRUEN;if(q.k==='plus'){const X=x+15,Y=y+15;ctx.save();ctx.fillStyle='rgba(5,13,23,.66)';ctx.beginPath();ctx.arc(X,Y,13,0,7);ctx.fill();ctx.strokeStyle=hi?'#ffffff':'#cfe6ee';ctx.lineWidth=1.6;ctx.setLineDash([3.4,3]);ctx.beginPath();ctx.arc(X,Y,12.4,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X-5,Y);ctx.lineTo(X+5,Y);ctx.moveTo(X,Y-5);ctx.lineTo(X,Y+5);ctx.stroke();ctx.restore();return}
  ctx.fillStyle='rgba(5,13,23,.86)';ST.rund(x,y,w,h,h/2);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.1;ctx.stroke();poly(ctx,[{x:x+w/2-4,y:y+h},{x:x+w/2+4,y:y+h},{x:x+w/2,y:y+h+4}],c);txt(CHARS[q.ci].short,x+7,y+4.8,6,'#eafff0','left',null);const X=x+w-10,Y=y+h/2;ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(X,Y,3.4,.5,5.4);ctx.stroke();poly(ctx,[{x:X+1,y:Y-4.5},{x:X+5.5,y:Y-3},{x:X+2,y:Y+.5}],c)}
 function malWeit(a){const L=weitP(),hi=k=>!nahe&&mFok===k,p=k=>L.find(q=>q.k===k);ctx.save();ctx.globalAlpha=a;ST.schleier('l',CW*.36,.55);ST.schleier('u',78,.66);ST.schleier('o',42,.42);
  ctx.save();ctx.translate(-(1-a)*40,0);drawLogo(5,MLX()-3,MKB+Math.min(34,OX*.4+18));for(const q of L)if(q.n)KACHEL.mal(q,hi(q.k),q.k==='srv');ctx.restore();
  ctx.save();ctx.translate(0,(1-a)*30);SDOCK.mal(L,hi);gold(p('spiel'),'SPIELEN',hi('spiel'));ctx.restore();
  const n=NAME.ich(),b=n.length*8+30,x=W/2-n.length*4-6;ST.tafel(W/2-b/2,6,b,20,{bg:'rgba(5,13,23,.66)',c:hi('name')?'#ffe48a':'#2d5266',r:10});txt(n,x,12,8,'#fff2c0');const s=x+n.length*8+6;Lp(ctx,{x:s,y:18},{x:s+5,y:13},2.2,'#8fb4c4');
  for(const k of['mus','voll','tasten']){const e=p(k);if(!e)continue;ST.knopf(e.x,e.y,e.w,e.h,'',{sym:{mus:'note',voll:'voll',tasten:'tasten'}[k],hi:hi(k),art:k==='mus'&&!MUS.on?'aus':'norm'});if(k==='mus'&&!MUS.on)Lp(ctx,{x:e.x+5,y:e.y+16},{x:e.x+19,y:e.y+4},1.8,'#ff6060')}ctx.restore()}
 function malNah(a){const L=nahP(),hi=k=>nahe&&!TOUCH.on&&fok===k,p=k=>L.find(q=>q.k===k);ctx.save();ctx.globalAlpha=a;ST.schleier('o',52,.55);ST.schleier('u',138,.9);
  const z=p('zu'),x=p('lex');ST.knopf(z.x,z.y,z.w,z.h,'ZURUECK',{g:8,hi:hi('zu')});ST.knopf(x.x,x.y,x.w,x.h,'LEXIKON',{g:8,hi:hi('lex')});{const r=p('rang');ST.knopf(r.x,r.y,r.w,r.h,'RANGLISTE',{art:'an',g:8,hi:hi('rang')})}ST.gross('SURVIVAL',z.x+z.w+12,7,14,GELB,'left');txt(SDOCK.name(da().sw),z.x+z.w+13,25,6,'#cfe6ee','left');
  for(const q of L)if(q.schild)schild(q,hi(q.k));
  ctx.save();ctx.translate(0,(1-a)*36);KARTEN.forEach(([k,t,s])=>karte(p(k),t,s,k==='gem',hi(k)));
  const h=p('held');ST.form(h.x,h.y,h.w,h.h,{art:'an',r:9,lippe:5});ST.rahmen(h.x,h.y,h.w,h.h,9,hi('held')?'#ffffff':'#ffd86a');{const X=h.x+25,Y=h.y+21.5;ctx.fillStyle=TINTE;ctx.beginPath();ctx.arc(X,Y+1,19.5,0,7);ctx.fill();SBOT.kopf(da().h,X,Y,35);ctx.strokeStyle='#ffd86a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y,17.8,0,7);ctx.stroke();const l=h.x+49,b=h.w-55,n=CHARS[da().h].short;txt(n,l,h.y+9,Math.min(10,b/n.length),'#fff2c0','left');const s='HELD WAEHLEN';txt(s,l,h.y+26,Math.min(7,b/s.length),GELB,'left')}
  const d=p('d0');txt('STUFE',d.x+2,216,6,'#8fb0c0','left');for(let i=0;i<3;i++){const q=p('d'+i),t=DIFF[i].n;ST.knopf(q.x,q.y,q.w,q.h,t,{art:da().df===i?'an':'norm',g:Math.min(8,(q.w-8)/t.length),hi:hi(q.k)})}gold(p('los'),'SPIELEN',hi('los'));ctx.restore();ctx.restore()}
 function mal(){uhr();const q=jetzt();if(q<.5)malWeit(clamp(1-q*2.2,0,1));if(q>.5)malNah(clamp((q-.55)*2.3,0,1))}
 return{an,nah,hin,zurueck,punkte,schritt,mal,los,stand:()=>({nahe,u,fok})}})();
