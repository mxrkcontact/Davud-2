// Fallen Thrones - 3 gegen 3: Modus KRONEN (voreingestellt, intern weiter 'kri' und KRI), 2D und 3D
// In der Mitte springen laufend kleine Kronen heraus (im Code heissen sie weiter Kristalle). Wer sie beruehrt, traegt sie ueber dem Kopf und verliert alle beim K.o.
// Haelt ein Team mindestens ZIEL und mehr als der Gegner, laeuft ein Countdown. Faellt es darunter oder gleicht der Gegner aus, ist er weg.
// =====================================================================================
// Wv.kl = [{x,y,x0,y0,a,id}] liegende Kristalle (x0,y0 Absprung, a Alter in Bildern), Wv.kc = {t Team, n Bilder} oder null, Wv.kt = Bilder bis zum naechsten
// Held: kr = getragene Kristalle. V.score wird in jedem Bild daraus gezaehlt, deshalb stimmen Anzeige und Sieg immer ueberein
const KRI=(()=>{
 const ZIEL=10,HALT=15*60,ALLE=410,MAX=14,FLUG=26,NAH=19,C='#ffd040',CD='#a8700c',CH='#fff0a0',TAU=Math.PI*2,r1_=v=>Math.round(v*10)/10;
 const an=()=>!!(Wv&&Wv.arena&&Wv.am==='kri'),mitte=()=>{if(Wv.v3){const[x,y]=K3D.M.mitte;return{x,y}}const M=arSz();return{x:M.w/2,y:M.h/2}},lebt=q=>q&&!q.down&&!q.gone;
 const frei=(x0,y0,x,y)=>{const V=Wv,M=arSz();if(x<40||y<44||x>M.w-40||y>M.h-34)return false;if(V.v3)return H3.walk(x0,y0,K3D.hAt(x0,y0),x,y,10);
  return APIL.every(q=>Math.hypot(q[0]-x,q[1]-y)>30)&&V.cr.every(c=>c.hp<=0||Math.hypot(c.x-x,c.y-y)>28)};
 // Kristall von x0,y0 an einen freien Platz im Abstand r0 bis r1 springen lassen
 function wurf(x0,y0,r0,r1){const V=Wv;let x=x0,y=y0;for(let i=0;i<24;i++){const a=Math.random()*TAU,r=r0+(r1-r0)*Math.random()*(1-i/40),X=x0+Math.cos(a)*r,Y=y0+Math.sin(a)*r*.8;if(frei(x0,y0,X,Y)){x=X;y=Y;break}}
  V.kn=(V.kn||0)+1;V.kl.push({x:r1_(x),y:r1_(y),x0:r1_(x0),y0:r1_(y0),a:0,id:V.kn})}
 function verlier(p){const n=p.kr|0;p.kr=0;if(!n||!an())return;for(let i=0;i<n;i++)wurf(p.x,p.y,12,30+n*2.5);ev({k:'puff',x:p.x,y:p.y-30,c:C,n:14})}
 const summe=t=>Wv.P.reduce((s,p)=>s+(p&&p.team===t?p.kr|0:0),0);
 const traeger=(t,sicht)=>{let b=null;for(const p of Wv.P)if(lebt(p)&&p.team===t&&p.kr>0&&!(sicht&&p.invis>0)&&(!b||p.kr>b.kr))b=p;return b};
 // ---------------------------------------------------------- REGELN (nur der Host)
 const i0=startArena;startArena=function(cfg){i0(cfg);if(an()){Wv.kl=[];Wv.kc=null;Wv.kt=90;for(const p of Wv.P)p.kr=0}};
 function takt(){const V=Wv;if(V.phase!=='fight')return;const m=mitte();
  if(V.kl.length+summe(0)+summe(1)<MAX*2&&--V.kt<=0&&V.kl.length<MAX){V.kt=ALLE;wurf(m.x,m.y,26,58);ev({k:'ring',x:m.x,y:m.y,r:26,c:C});ev({k:'sfx',s:'magic'})}
  for(const p of V.P)if(p&&(p.down||p.gone)&&p.kr>0)verlier(p);
  for(const k of V.kl){k.a++;if(k.a<FLUG)continue;let b=null,bd=NAH;for(const p of V.P){if(!lebt(p)||V.v3&&!H3.lvl(p,k.x,k.y))continue;const d=Math.hypot(p.x-k.x,(p.y-k.y)*1.25);if(d<bd){bd=d;b=p}}
   if(b){b.kr=(b.kr|0)+1;b.pkt=(b.pkt||0)+1;k.weg=1;ev({k:'ring',x:b.x,y:b.y-20,r:14,c:C});ev({k:'sfx',s:'select'})}}
  V.kl=V.kl.filter(k=>!k.weg);V.score[0]=summe(0);V.score[1]=summe(1);
  const[a,b]=V.score,t=a>=ZIEL&&a>b?0:b>=ZIEL&&b>a?1:-1;
  if(t<0){if(V.kc){AU.ansage('GESTOPPT!','#ffffff',1);ev({k:'sfx',s:'hit'})}V.kc=null}
  else if(!V.kc||V.kc.t!==t){V.kc={t,n:HALT};ev({k:'sfx',s:'matchball'})}
  else{if(V.kc.n%60===0)ev({k:'sfx',s:'tick'});if(--V.kc.n<=0)arCheckWin()}}
 // Sieg: Countdown abgelaufen. Ist die Zeit um, gewinnt die groessere Zahl; ein laufender Countdown darf noch zu Ende gehen, bei Gleichstand gibt es 20 Sekunden Verlaengerung
 const c0=arCheckWin;arCheckWin=function(){if(!an())return c0();const V=Wv;if(V.phase!=='fight')return;const[a,b]=V.score;let w=-1;
  if(V.kc&&V.kc.n<=0)w=V.kc.t;else if(V.timer<=0&&!V.kc){if(a!==b)w=a>b?0:1;else if((V.kv=(V.kv||0)+1)>1200)w=-2}
  if(w===-1)return;V.win=w;V.phase='over';V.pt=0;if(w>=0){const p=traeger(w);if(p)V.fh=[r1_(p.x),r1_(p.y),r1_(p.z||0)];MB.schluss()}else ev({k:'sfx',s:'ult'});ev({k:'shake',v:8})};
 const p0=arPickups;arPickups=function(){p0();if(an())takt()};
 const k0=arKO;arKO=function(v,k){if(an()&&Wv.phase==='fight')verlier(v);k0(v,k)};

 // ---------------------------------------------------------- BOTS: Wegziel [x,y] oder [x,y,r] (r: dabei nur kaempfen, wer so nah ist) oder null = normal kaempfen
 // Sammeln, den Traeger schuetzen, fremde Traeger jagen, mit vielen Kristallen zurueckziehen
 function bot(p,A,tg,bd){const V=Wv,m=mitte(),B=arBs(p.team),t=p.team,S=V.score[t],G=V.score[1-t],ich=p.kr|0,kc=V.kc,lv=[.5,.8,1][V.df??1];
  const hin=(q,u)=>[q.x+(B.x-q.x)*u,q.y+(B.y-q.y)*u],mein=traeger(t),feind=traeger(1-t,1);if(feind)A.fz=[feind.x,feind.y];
  // Das andere Team gewinnt gleich: alle auf den Traeger
  if(kc&&kc.t!==t&&feind&&ich<4)return bd<70&&tg&&tg!==feind&&!(tg.kr>0)?null:[feind.x,feind.y,80];
  if(kc&&kc.t!==t&&!feind&&A.fz&&ich<4&&bd>110){if(Math.hypot(A.fz[0]-p.x,A.fz[1]-p.y)<30)A.fz=null;else return[A.fz[0],A.fz[1],80]}   // versteckt: dort suchen, wo er zuletzt war
  // Viele Kristalle: hinter die Mitte, solange die Mehrheit steht oder Gegner draengen. Beim eigenen Countdown ganz zurueck
  if(ich>=3&&(kc&&kc.t===t||S>=ZIEL)){const[x,y]=hin(m,.55),a=p.slot*2.1+V.frame*.01;return[x+Math.cos(a)*26,y+Math.sin(a)*22,56]}
  if(ich>=5*lv+1&&bd<190&&p.hp<p.maxhp*.75){const[x,y]=hin(m,.6);return[x,y,50]}
  // Liegende Kristalle: je Stein laufen hoechstens die zwei naechsten des Teams hin
  let z=null,zd=360;for(const k of V.kl){const d=Math.hypot(k.x-p.x,(k.y-p.y)*1.25);if(d>=zd)continue;let vor=0;for(const q of V.P)if(lebt(q)&&q!==p&&q.team===t&&Math.hypot(q.x-k.x,(q.y-k.y)*1.25)<d-8)vor++;if(vor>1||vor&&d>90&&bd<200)continue;zd=d;z=k}
  if(z&&(zd<60||bd>90||zd<bd*.9))return[z.x,z.y];
  // Das andere Team liegt vorn: gemeinsam an den Traeger
  if(feind&&G>=6&&G>S&&ich<4&&bd>80)return[feind.x,feind.y];
  // Eigenen Traeger schuetzen: zwischen ihn und den naechsten Gegner stellen
  if(mein&&mein!==p&&mein.kr>=4&&(kc&&kc.t===t||S>G)&&bd>120){let n=null,nd=260;for(const q of V.P)if(lebt(q)&&q.team!==t&&!(q.invis>0)){const d=dist(q,mein);if(d<nd){nd=d;n=q}}
   if(n)return[n.x,n.y];if(kc&&kc.t===t)return[mein.x+(m.x-mein.x)*.3+(p.slot&1?26:-26)*.4,mein.y+(p.slot&1?30:-30)]}
  if(feind&&feind.kr>=3&&dist(p,feind)<[180,280,360][V.df??1]&&bd>80)return[feind.x,feind.y];
  if(bd>210){const a=p.slot*1.05+V.frame*.008,q=hin(m,ich>=4?.22:.06);return[q[0]+Math.cos(a)*38,q[1]+Math.sin(a)*34]}
  return null}

 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){o.kl=(Wv.kl||[]).map(k=>[k.x,k.y,k.x0,k.y0,Math.min(k.a,99),k.id]);o.kc=Wv.kc?[Wv.kc.t,Wv.kc.n]:0;o.kp=Wv.P.map(p=>p?p.kr|0:0)}return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(!an()||!d.kl)return;const V=Wv;V.kl=d.kl.map(a=>({x:a[0],y:a[1],x0:a[2],y0:a[3],a:a[4],id:a[5]}));V.kc=d.kc?{t:d.kc[0],n:d.kc[1]}:null;V.P.forEach((p,i)=>{if(p)p.kr=d.kp[i]})};

 // ---------------------------------------------------------- ZEICHNEN
 // Ein Kristall: Mitte x,y, halbe Hoehe r
 // Der Gegenstand ist eine kleine Krone (seit der Ueberarbeitung der Anzeige, frueher ein Kristall). Mitte x,y, halbe Hoehe r, dreh: Breite beim Drehen
 const DK='#1a0e04';
 function krone(x,y,r,dreh=1){const w=r*1.05*Math.max(.55,Math.abs(dreh)),h=r*.95,o=Math.max(1,r*.16),b=y+h*.55;
  const P=(k,e)=>[{x:x-w-e,y:b+e},{x:x-w-e,y:y-h*.35-e},{x:x-w*.5,y:y+h*.05-e},{x,y:y-h-e*1.3},{x:x+w*.5,y:y+h*.05-e},{x:x+w+e,y:y-h*.35-e},{x:x+w+e,y:b+e}];
  poly(ctx,P(0,o),DK);poly(ctx,P(0,0),'#ffc828');poly(ctx,[{x:x-w,y:b},{x:x-w,y:b-h*.42},{x:x+w,y:b-h*.42},{x:x+w,y:b}],'#e09a10');
  poly(ctx,[{x:x-w,y:b-h*.42},{x:x-w,y:y-h*.35},{x:x-w*.5,y:y+h*.05},{x,y:y-h}],'#fff0a0');
  circ(ctx,x,b-h*.21,r*.2,'#ff3048');circ(ctx,x-w*.62,b-h*.21,r*.13,'#49b4ff');circ(ctx,x+w*.62,b-h*.21,r*.13,'#49b4ff');circ(ctx,x,y-h-o*.2,r*.15,'#ffffff')}
 const stein=krone;
 // Dieselbe Krone von vorn als fertiges Bild (SPR): fest = steht still in der Tafel oben, sonst wandert sie mit einem Kopf
 const kroneB=(x,y,r,fest)=>{const n=r*1.45+1,mal=()=>krone(x,y,r);if(fest)SPR.mal('kr|'+r,x-n,y-n,2*n,2*n,mal);else if(!SPR.frei('kr|'+r,x-n,y-n,2*n,2*n,mal))mal()};
 // Liegende Krone: springt im Bogen an seinen Platz und schwebt dort. Der Bogen gilt nur fuers Bild
 function liegt(k){const u=Math.min(1,k.a/FLUG),x=k.x0+(k.x-k.x0)*u,y=k.y0+(k.y-k.y0)*u,h=Math.sin(Math.PI*u)*34+(u>=1?3+Math.sin(tick*.09+k.id)*1.6:0);
  ctx.save();ctx.globalAlpha*=.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,y+1,6,2.4,0,0,7);ctx.fill();ctx.restore();stein(x,y-9-h,8,Math.cos(tick*.05+k.id))}
 // Schacht in der Mitte: Ring am Boden, der sich bis zum naechsten Kristall fuellt
 function boden(q){const r=24,u=clamp(1-(Wv.kt??ALLE)/ALLE,0,1);ctx.save();ctx.beginPath();ctx.ellipse(q.x,q.y,r,r*.55,0,0,TAU);ctx.fillStyle='rgba(60,40,6,.5)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#2a1a04';ctx.stroke();ctx.lineWidth=1.8;ctx.strokeStyle=C;ctx.stroke();
  ctx.globalAlpha=.55;ctx.beginPath();ctx.ellipse(q.x,q.y,r*.78*u,r*.43*u,0,0,TAU);ctx.fillStyle=C;ctx.fill();ctx.restore()}
 // Getragene Kristalle ueber dem Kopf: Stein und Zahl, Mitte x, Mitte y
 function kopf(p,x,y){const n=p.kr|0;if(!n||p.down)return;const s=String(n),b=s.length*8+13;ctx.save();ctx.fillStyle='rgba(20,2,18,.78)';ctx.fillRect(x-b/2,y-6.5,b,13);ctx.restore();kroneB(x-b/2+6,y,5.4);txt(s,x-b/2+12,y-3.5,8,'#ffffff')}
 const b0=drawArenaBG;drawArenaBG=function(){b0();if(!an()||A3D.on)return;const q=mitte();withP(q.x,q.y,()=>boden(q))};
 // 2D: liegende Steine mit den Helden nach Tiefe sortieren geht ueber V.prin (drawArena kennt nur seine Listen); darum hier als Aufsatz auf drawPickup
 const d0=drawPickup;drawPickup=function(k){if(k.k!=='kri')return d0(k);liegt(k.s)};
 const a0=drawArena;drawArena=function(){const V=Wv;if(!an()||A3D.on||!V.kl)return a0();const pk=V.pk;V.pk=pk.concat(V.kl.map(s=>({k:'kri',x:s.x,y:s.y,s})));try{a0()}finally{V.pk=pk}};
 const w0=drawWPlayer;drawWPlayer=function(p){w0(p);if(an()&&!A3D.on)kopf(p,p.x,p.y-50*lookC(p.ci,p.evo).scale*AH.BILD-(p.slot===mySlot()?25:17)-ANZ.nh(p)+ANZ.dy(p))};
 // Kopfzeile: Steine neben den Zahlen; der Countdown gross darunter
 const h0=arenaHUD;arenaHUD=function(){h0();const V=Wv;if(!an()||V.phase==='over'&&V.pt>=0)return;if(V.phase==='over')return;ANZ.oben(()=>{kroneB(W/2-20,30,6,1);kroneB(W/2+20,30,6,1)});
  if(V.kc&&V.phase==='fight'){const s=Math.ceil(V.kc.n/60),c=TCOL[V.kc.t],k=V.kc.n%60>48&&s<=5?1:0;ctx.save();HUDK.platte(W/2-22,25,44,23,{r:6,rand:c});ctx.fillStyle=HUDK.DUN;HUDK.pfad(W/2-17,43,34,3,1.5);ctx.fill();ctx.fillStyle=c;HUDK.pfad(W/2-17,43,34*V.kc.n/HALT,3,1.5);ctx.fill();txt(String(s),W/2,28+(k?-1:0),16,k?'#ffffff':c,'center','#02101c');ctx.restore()}};
 const m0=H3.mini;H3.mini=function(){const V=Wv,pk=V.pk;if(!an()||!V.kl)return m0();V.pk=V.kl.map(k=>({k:'kri',x:k.x,y:k.y}));try{return m0()}finally{V.pk=pk}};
 return{an,ZIEL,HALT,C,mitte,bot,traeger,liegt,boden,kopf,stein}})();
