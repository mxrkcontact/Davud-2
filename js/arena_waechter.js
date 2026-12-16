// Fallen Thrones - 3 gegen 3: der Waechter in der Mitte (Team-Deathmatch und Prinzessin, 2D und 3D; nicht bei jeder gegen jeden)
// Ein neutrales Ungeheuer, passend zur Welt. Wer ihn faellt (letzter Treffer), holt seinem Team fuer kurze Zeit den SEGEN: weniger Schaden und Heilung.
// Wer hinten liegt, bekommt den Segen staerker und laenger, trifft den Waechter haerter und wird von ihm seltener angegriffen. So hilft der Waechter beim Aufholen und macht den Fuehrenden nicht noch staerker.
// Haengt sich von aussen ein: arPickups (Takt), arEnemies (Ziel fuer alle), hitArena (Schaden und Schutz), arFree, MITTE.ziel und botIn (Bots),
// drawArenaBG, drawWPlayer, drawArena, arenaHUD, H3.mini (Anzeige), sendAll und applyArenaSnap (Online). arena3d.js zeichnet ueber WAECHTER.* mit.
// =====================================================================================
// Wv.wa = {t,x,y,gz,da,rt,hp,maxhp,f,ak,k,tx,ty,cd,flash}: da 0 = angekuendigt (rt Bilder bis er erwacht), 1 = wach, 2 = faellt, 3 = geht
//         ak Angriff (0 keiner, 1 Stampfen um sich herum, 2 Schlag auf die Stelle tx,ty), k Bilder seit Beginn
// Held: ws = restliche Bilder des Segens, wq = Staerke des Schutzes (.2 = 20% weniger Schaden). An p.st wird nichts geaendert
MT.waechter={n:'Waechter',r:17,h:74,k:'waechter',boss:true};
const WAECHTER=(()=>{
 // Takt: V.mt zaehlt arena_mitte.js. Das Kraftfeld kommt bei 3600, 7200, ... (Ansage 300 vorher) und bleibt hoechstens bis 5520. Der Waechter liegt immer dazwischen:
 // erste Ansage bei 900, danach 1950 nach jedem Kraftfeld; spaetestens 60 Bilder vor der naechsten Kraftfeld-Ansage geht er wieder
 const ZYK=3600,ERST=900,SPAET=1950,VOR=300,WEG=3240,C='#ffb84a',CS='#ffd98a',E=.55,TAU=Math.PI*2;
 const HP=560,SEH=150,A=[null,{r:66,w:52,d:24,n:30},{r:36,w:50,d:20,n:26}],PAUSE=46;                       // Angriffe: Radius, Vorwarnung, Schaden, Nachlauf
 const SEG={t:840,je:100,min:420,max:1500,s:.15,js:.05,ms:.45,heil:.012},ZORN=.15;                                             // Segen: Dauer, je Punkt Rueckstand, mindestens, hoechstens; Schutz ebenso; Heilung je Sekunde. ZORN: so viel mehr Schaden am Waechter je Punkt Rueckstand
 const ORT={'2d':[350,230],tempel:[380,256],schmiede:[380,256]};
 const hz=p=>typeof p.z==='number'?p.z:Wv.v3?K3D.hAt(p.x,p.y):0,eben=(p,w)=>!Wv.v3||Math.abs(hz(p)-w.gz)<=16.5;
 const lebt=p=>p&&!p.down&&!p.gone,wach=()=>Wv&&Wv.wa&&Wv.wa.da===1?Wv.wa:null,in_=(p,x,y,r)=>Math.hypot(p.x-x,(p.y-y)/.8)<=r+5;
 const rueck=t=>{const V=Wv,d=V.score[1-t]-V.score[t];return V.am==='ctp'?d*3:d};                           // Rueckstand von Team t in Kills (ein Prinzessin-Punkt zaehlt wie drei)

 function takt(){const V=Wv;if(!REGEL.waechter||V.am==='ffa')return;for(const p of V.P)if(p&&p.ws>0){p.ws--;if(!p.down&&p.ws%30===0&&p.hp<p.maxhp){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*SEG.heil*.5*(1+p.wq));if(p.ws%60===0)ev({k:'heal',x:p.x,y:p.y-30,c:C})}}
  const w=V.wa;if(V.phase!=='fight'){if(w&&w.da===1){w.ak=0;w.k=0}return}
  const c=(V.mt||0)%ZYK,n=V.mt<ZYK?ERST:SPAET;
  if(!w){if(c===n&&V.timer>VOR+900){const q=ORT[V.v3?K3D.M.id:'2d']||ORT['2d'],g=V.v3?K3D.hAt(q[0],q[1]):0;V.wa={t:'waechter',rt:VOR,x:q[0],y:q[1],gz:g,z:g,da:0,hp:1,maxhp:1,f:1,ak:0,k:0,tx:0,ty:0,cd:60,flash:0};
    AU.ansage('DER WAECHTER ERWACHT IN 5',C,1);ev({k:'sfx',s:'waechter'})}return}
  if(w.da===0){if(w.rt>60||!V.mi)w.rt--;if(w.rt%60===0&&w.rt>0)ev({k:'shake',v:2});if(w.rt<=0)erwache(w);return}
  if(w.da>1){if(--w.rt<=0)V.wa=null;return}
  if(w.flash>0)w.flash--;schieben(w);if(c>=WEG||c<n){w.da=3;w.rt=50;w.ak=0;AU.ansage('DER WAECHTER ZIEHT SICH ZURUECK',C);ev({k:'puff',x:w.x,y:w.y-20,c:'#8090a0',n:24});return}
  denke(w)}
 function erwache(w){const V=Wv,L=V.P.filter(Boolean),lv=L.reduce((s,p)=>s+(p.lvl||1),0)/L.length;w.da=1;w.hp=w.maxhp=Math.round(HP*(1+.03*(lv-1))*[.85,1,1.15][V.df??1]);
  Object.assign(w,{id:3900,act:'idle',cd:70});AU.ansage('DER WAECHTER IST DA!',C,1);ev({k:'ring',x:w.x,y:w.y,r:90,c:C});ev({k:'puff',x:w.x,y:w.y-20,c:WF[V.world|0].a,n:34});ev({k:'shake',v:6});ev({k:'sfx',s:'waechter'})}
 // Niemand steht in ihm drin
 function schieben(w){for(const p of Wv.P){if(!lebt(p)||!eben(p,w))continue;const dx=p.x-w.x||.1,dy=p.y-w.y,d=Math.hypot(dx,dy);if(d<20){p.x+=dx/d*(20-d)*.5;p.y+=dy/d*(20-d)*.5}}}
 function denke(w){const V=Wv,a=A[w.ak];
  if(a){w.k++;if(w.k===a.w)schlag(w,a);if(w.k>=a.w+a.n){w.ak=0;w.k=0;w.cd=PAUSE}return}
  const L=V.P.filter(p=>lebt(p)&&eben(p,w)&&!(p.invis>0)&&dist(p,w)<SEH).sort((p,q)=>dist(p,w)-dist(q,w));if(L.length)w.f=L[0].x>=w.x?1:-1;if(--w.cd>0||!L.length)return;
  const nah=L.filter(p=>in_(p,w.x,w.y,A[1].r-8)).length;w.lz=nah&&(w.lz!==1||nah>1&&Math.random()<.5||nah===L.length&&Math.random()<.35)?1:2;
  const v=L.filter(p=>rueck(p.team)<0),Lz=v.length&&Math.random()<.6?v:L,z=Lz[Math.random()*Lz.length|0];w.ak=w.lz;w.k=0;w.tx=r1(w.lz===1?w.x:z.x);w.ty=r1(w.lz===1?w.y:z.y);w.f=w.tx>=w.x?1:-1;ev({k:'sfx',s:'charge'})}
 function schlag(w,a){const V=Wv,x=w.tx,y=w.ty;ev({k:'ring',x,y,r:a.r,c:CS});ev({k:'puff',x,y:y-6,c:WF[V.world|0].a,n:18});ev({k:'dust',x,y,d:1});ev({k:'dust',x,y,d:-1});ev({k:'shake',v:5});ev({k:'sfx',s:'heavy'});
  for(const p of V.P){if(!lebt(p)||!eben(p,w)||!in_(p,x,y,a.r))continue;const h=p.hp;V.M=V.en[p.slot]||[];GEFAHR='waechter';hurtP(p,a.d*(p.ws>0?1-p.wq:1),null);GEFAHR='';if(p.hp===h)continue;
   const dx=p.x-w.x,dy=p.y-w.y,L=Math.hypot(dx,dy)||1;p.kvx=dx/L*4;p.kvy=dy/L*3;if(p.down){p.wmU='w';arKO(p,null)}}V.M=[]}
 function gefaellt(w,p){const V=Wv,t=p.team,d=rueck(t),n=clamp(SEG.t+SEG.je*d,SEG.min,SEG.max),q=clamp(SEG.s+SEG.js*d,.04,SEG.ms);w.hp=0;w.act='die';w.da=2;w.rt=70;w.ak=0;V.wz=[t,V.score[t]-V.score[1-t]];
  for(const o of V.P)if(o&&!o.gone&&o.team===t){o.ws=Math.round(n);o.wq=r2(q);if(!o.down){ev({k:'ring',x:o.x,y:o.y,r:32,c:C});ev({k:'num',x:o.x,y:o.y-66,v:'SEGEN!',c:C,b:true})}}
  AU.ansage('TEAM '+TNM[t]+' FAELLT DEN WAECHTER',TCOL[t],1);ev({k:'ring',x:w.x,y:w.y,r:100,c:TCOL[t]});ev({k:'puff',x:w.x,y:w.y-30,c:WF[V.world|0].a,n:44});ev({k:'puff',x:w.x,y:w.y-14,c:WF[V.world|0].b,n:30});ev({k:'shake',v:9});ev({k:'sfx',s:'waechtertod'})}
 const r2=x=>Math.round(x*100)/100;

 const p0=arPickups;arPickups=function(){p0();takt()};
 const e0=arEnemies;arEnemies=function(){e0();const w=wach();if(w)for(const L of Wv.en)if(L)L.push(w)};
 const h0=hitArena;hitArena=function(p,m,base,o={}){
  if(m&&m.t==='waechter'){if(m.da!==1)return 0;const r=p?rueck(p.team):0,d=h0(p,m,base,r>0?Object.assign({},o,{mul:(o.mul||1)*(1+ZORN*Math.min(6,r))}):o);if(d>0&&m.hp<=0&&m.da===1)gefaellt(m,p);return d}
  return h0(p,m,base,m&&m.ws>0&&m.isHero?Object.assign({},o,{mul:(o.mul||1)*(1-m.wq)}):o)};
 const f0=arFree;arFree=function(){const w=Wv.wa;let q=f0();if(w&&!Wv.v3)for(let i=0;i<12&&dist(q,w)<46;i++)q=f0();return q};

 // ---------------------------------------------------------- BOTS. Wer zu schwach ist oder die Prinzessin traegt, bleibt weg. Das fuehrende Team schickt zwei, sonst kommen alle
 const geht=p=>lebt(p)&&p.bot&&p.hp>=p.maxhp*.42&&!Wv.prin.some(q=>q.car===p.slot);
 function trupp(w){const V=Wv;if(w.wf!==undefined&&V.frame-w.wf<45)return w.w;w.wf=V.frame;w.w=[];
  for(const t of[0,1]){const L=V.P.filter(q=>q&&q.team===t&&geht(q)),n=V.am==='ctp'?rueck(t)>0?2:1:rueck(t)<-2?2:3;w.w.push(...L.sort((a,b)=>dist(a,w)-dist(b,w)).slice(0,n).map(q=>q.slot))}return w.w}
 const z0=MITTE.ziel;MITTE.ziel=function(p){const V=Wv,w=V.wa;if(!w||w.da>1||!p.bot||w.da===0&&w.rt>240||!trupp(w).includes(p.slot)||!geht(p))return z0(p);
  const C0=CHARS[p.ci],R=w.da?C0.ranged?96:Math.max(24,C0.reach*.7*p.st.range+10):78,a=Math.atan2((p.y-w.y)/.8,p.x-w.x)+.16*(p.slot%2?1:-1)+(p.slot%3-1)*.1;return{x:w.x+Math.cos(a)*R,y:w.y+Math.sin(a)*R*.8}};
 const b0=botIn;botIn=function(p){const o=b0(p),w=wach(),a=p.ai;if(!w||!a||p.down||!eben(p,w))return o;const V=Wv,d=dist(p,w);
  // Zuschlagen, solange kein Gegner dichter steht
  const C0=CHARS[p.ci],R=C0.ranged?TB.SCHUSS:C0.reach*1.05*p.st.range,g=V.P.some(q=>lebt(q)&&q.team!==p.team&&!(q.invis>0)&&dist(p,q)<Math.max(58,d));
  if(!g&&(w.w||[]).includes(p.slot)&&d-MT.waechter.r<R&&!o.light&&!o.heavy)TB.hand(p,o,a,w,Math.max(0,d-MT.waechter.r),R,false);
  // Warnkreis verlassen: Leicht merkt es selten, Albtraum fast immer
  const k=A[w.ak];if(k&&w.k<k.w&&in_(p,w.tx,w.ty,k.r+4)&&!(p.stun>0)){const id=V.frame-w.k;if(a.wi!==id){a.wi=id;a.wj=Math.random()<[.3,.6,.85][V.df??1]?10+Math.random()*16:99}
   if(w.k>=a.wj){const x=p.x-w.tx,y=p.y-w.ty,L=Math.hypot(x,y)||1,ax=x/L||1,ay=y/L;if(!V.v3||H3.walk(p.x,p.y,p.z,p.x+ax*26,p.y+ay*20,10)){o.ax=ax;o.ay=ay;o.light=o.heavy=false;if(p.dcd<=0&&w.k>k.w-14)o.dash=true}}}
  return o};

 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P){const w=Wv.wa;o.wa=w?[w.x,w.y,w.da,w.da===1?0:w.rt,Math.ceil(w.hp),w.maxhp,w.f,w.ak,w.k,w.tx,w.ty,w.flash]:0;if(Wv.P.some(p=>p&&p.ws>0))o.ws=Wv.P.map(p=>p&&p.ws>0?[p.ws,p.wq]:0)}return s0(o)};
 const a0=applyArenaSnap;applyArenaSnap=function(d){a0(d);const V=Wv;if(!V||!V.arena)return;const w=d.wa;V.wa=w?{t:'waechter',x:w[0],y:w[1],gz:V.v3?K3D.hAt(w[0],w[1]):0,da:w[2],rt:w[3],hp:w[4],maxhp:w[5],f:w[6],ak:w[7],k:w[8],tx:w[9],ty:w[10],flash:w[11]}:null;
  V.P.forEach((p,i)=>{if(p){const s=d.ws&&d.ws[i];p.ws=s?s[0]:0;p.wq=s?s[1]:0}})};

 // ---------------------------------------------------------- ZEICHNEN
 // Farben je Welt: h hell, m mittel, d dunkel (Stein), a Leuchten, b Zierde
 const WF=[{h:'#5fa6b4',m:'#357586',d:'#1d4a5a',a:'#6ff0ff',b:'#ff7a5a'},{h:'#6a5850',m:'#463632',d:'#281c1a',a:'#ff8a30',b:'#ffd060'},{h:'#cfeaf8',m:'#8fbcd8',d:'#4f7c9c',a:'#bff4ff',b:'#ffffff'},{h:'#7a6a4a',m:'#54462e',d:'#30281a',a:'#9aff6a',b:'#5a8a34'}];
 const oval=(x,y,r,f,s,al,lw)=>{ctx.save();ctx.globalAlpha=clamp(al,0,1);ctx.beginPath();ctx.ellipse(x,y,Math.max(0,r),Math.max(0,r*E),0,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw||1.5;ctx.stroke()}ctx.restore()};
 // Siegel am Boden: Ankuendigung, Platz des Waechters
 function boden(w){const{x,y}=w,f=WF[Wv.world|0],pu=.5+.5*Math.sin(tick*.14);if(w.da>1){oval(x,y,30+(70-w.rt)*.6,f.a,null,.3*w.rt/70);return}
  const u=w.da?1:1-w.rt/VOR;oval(x,y,40*u,f.d,null,.35);oval(x,y,40,null,C,w.da?.45:.4+.5*pu,1.6);ctx.save();ctx.globalAlpha=w.da?.35:.3+.5*u;ctx.strokeStyle=C;ctx.lineWidth=1.3;ctx.beginPath();
  for(let i=0;i<6;i++){const a=i*TAU/6+(w.da?0:tick*.012),b=a+TAU/3;ctx.moveTo(x+Math.cos(a)*34*u,y+Math.sin(a)*34*u*E);ctx.lineTo(x+Math.cos(b)*34*u,y+Math.sin(b)*34*u*E)}ctx.stroke();ctx.restore()}
 // Warnkreis seines Angriffs (eigener Boden, weil er an anderer Stelle liegen kann)
 function warn(w){const a=A[w.ak];if(!a||w.da!==1)return;const{tx:x,ty:y}=w;if(w.k<a.w){oval(x,y,a.r,'#ff4050','#ff4050',.16,1);oval(x,y,a.r*w.k/a.w,'#ff6040',null,.28);oval(x,y,a.r,null,'#ff5040',.9,1.8)}
  else{const q=(w.k-a.w)/a.n;oval(x,y,a.r*(1+q*.15),WF[Wv.world|0].a,'#ffffff',.5*(1-q),2.5)}}
 // Die Figur: Fuesse bei 0,0, Blick nach rechts, 74 hoch. s: {ak,u,n,da,flash,t}, u Vorwarnung 0..1, n Nachlauf 0..1
 function figur(c,wd,s){const f=WF[wd],W1=s.flash>0&&s.flash%4>1,M=W1?'#ffffff':f.m,Hh=W1?'#ffffff':f.h,D=W1?'#e8e8e8':f.d,T=s.t,br=Math.sin(T*.05)*1.2,P=(p,col)=>{poly(c,p.map(([x,y])=>({x,y})),col);c.strokeStyle=OUT;c.lineWidth=1.8;c.lineJoin='round';c.stroke()};
  const u=s.u||0,n=s.n||0,heb=s.ak?u<1?u*u*(3-2*u):Math.max(0,1-n*5):0,run=s.ak&&u>=1?Math.min(1,n*6)*(1-Math.max(0,n-.55)/.45):0,by=-br*.4+run*5-heb*2,gl=.55+.3*Math.sin(T*.09)+heb*.4;
  // Arm: Schulter, Ellbogen, Faust. vorn 1/hinten 0
  const arm=v=>{const sx=v?19:-13,sy=(v?-46:-50)+by,hb=s.ak===1||v?heb:0,rr=s.ak===1||v?run:0,a=lerp(lerp(.25,v?-3.75:-2.5,hb),.75,rr),ex=sx+Math.sin(a)*15+(v?4:-4),ey=sy+Math.cos(a)*15,b=lerp(lerp(.1,v?-3.35:-2.9,hb),.95,rr),hx=ex+Math.sin(b)*17,hy=Math.min(-7,ey+Math.cos(b)*17);
   c.lineCap='round';for(const[l,col]of[[12.5,OUT],[9.5,v?M:D]]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke()}
   circ(c,hx,hy,9.2,OUT);circ(c,hx,hy,7.6,v?Hh:M);c.strokeStyle=f.a;c.globalAlpha=clamp(gl,0,1);c.lineWidth=1.6;c.beginPath();c.moveTo(hx-4,hy-1);c.lineTo(hx,hy+2);c.lineTo(hx+4,hy-2);c.stroke();c.globalAlpha=1;
   P([[sx-9,sy+5],[sx-10,sy-6],[sx-2,sy-12],[sx+8,sy-9],[sx+10,sy+3],[sx+2,sy+8]],v?Hh:M);schulter(sx,sy-9,v)};
  // Zierde auf der Schulter, je Welt
  const schulter=(x,y,v)=>{if(wd===0){c.strokeStyle=f.b;c.lineWidth=2.2;c.lineCap='round';c.beginPath();for(const[a,b]of[[-4,-9],[1,-13],[6,-8]]){c.moveTo(x+1,y+2);c.lineTo(x+a,y+b)}c.moveTo(x+.6,y-6);c.lineTo(x+5,y-12);c.stroke()}
   else if(wd===1)for(let i=0;i<3;i++){const h=8+4*Math.sin(T*.2+i*2+v);poly(c,[{x:x-6+i*4,y:y+1},{x:x-3+i*4,y:y-h},{x:x+i*4,y:y+1}],i%2?f.b:f.a)}
   else if(wd===2)for(const[a,h]of[[-5,9],[0,15],[5,10]])P([[x+a-3,y+2],[x+a*1.4,y-h],[x+a+3,y+2]],a?f.h:f.b);
   else{for(const[a,r]of[[-5,4],[1,5],[6,3.6]]){circ(c,x+a,y,r+1,OUT);circ(c,x+a,y,r,f.b)}if(v){rc(c,x+2,y-6,2.4,5,'#e8e0c8');ell(c,x+2,y-9,5,2.8,'#c04030')}}};
  c.save();if(s.da===2){const q=clamp(1-s.t2/70,0,1);c.globalAlpha=1-q*q;c.translate(0,q*16);c.scale(1+q*.12,1-q*.55)}else if(s.da===3){c.globalAlpha=clamp(s.t2/50,0,1);c.translate(0,(1-s.t2/50)*20)}else if(s.da===0){c.translate(0,0)}
  arm(0);
  for(const v of[0,1]){const x=v?9:-9;P([[x-7,-24+by],[x+7,-24+by],[x+8,-5],[x+11,0],[x-8,0],[x-8,-5]],v?M:D)}
  // Rumpf mit leuchtendem Kern
  P([[-16,-24+by],[-21,-46+by],[-15,-59+by],[15,-59+by],[22,-46+by],[16,-24+by],[0,-19+by]],M);poly(c,[{x:-19,y:-46+by},{x:-14,y:-57+by},{x:2,y:-57+by},{x:-5,y:-40+by}],Hh);
  hdGlow(c===ctx?3:3,-40+by,20,wd===1?'255,130,40':wd===3?'150,255,100':'120,235,255',.5*clamp(gl,0,1),1);P([[3,-49+by],[10,-40+by],[3,-31+by],[-4,-40+by]],f.a);poly(c,[{x:3,y:-46+by},{x:6,y:-40+by},{x:3,y:-35+by},{x:0,y:-40+by}],'#ffffff');
  c.strokeStyle=wd===1?f.a:D;c.globalAlpha=wd===1?clamp(gl,0,1):.8;c.lineWidth=1.4;c.beginPath();for(const[a,b,d,e,g,h]of[[-14,-40,-9,-34,-11,-27],[14,-50,17,-44,13,-36],[-6,-28,0,-25,6,-28]]){c.moveTo(a,b+by);c.lineTo(d,e+by);c.lineTo(g,h+by)}c.stroke();c.globalAlpha=1;
  // Kopf: kantiger Helm mit Krone, glimmende Augen
  const hy=-60+by+run*3,hx=5+run*3;P([[hx-11,hy+3],[hx-11,hy-9],[hx-5,hy-15],[hx+7,hy-15],[hx+12,hy-7],[hx+10,hy+4]],Hh);P([[hx-5,hy-2],[hx+11,hy-5],[hx+9,hy+6],[hx-3,hy+6]],D);
  for(const a of[1,7]){circ(c,hx+a,hy-4,3.2,W1?'#ffffff':f.a);circ(c,hx+a+.4,hy-4,1.4,'#ffffff')}
  if(wd===0)P([[hx-8,hy-14],[hx-9,hy-23],[hx-3,hy-18],[hx+1,hy-26],[hx+5,hy-18],[hx+11,hy-23],[hx+9,hy-13]],'#d8b04a');
  else if(wd===1)for(const d of[-1,1])P([[hx+d*7,hy-13],[hx+d*15,hy-17],[hx+d*17,hy-27],[hx+d*10,hy-22],[hx+d*3,hy-15]],'#1c1412');
  else if(wd===2)P([[hx-9,hy-13],[hx-7,hy-25],[hx-3,hy-17],[hx+1,hy-29],[hx+5,hy-17],[hx+9,hy-24],[hx+10,hy-12]],f.b);
  else{for(const[l,col]of[[5,OUT],[2.8,f.h]]){c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.beginPath();for(const d of[-1,1]){c.moveTo(hx+d*5,hy-14);c.lineTo(hx+d*12,hy-23);c.lineTo(hx+d*10,hy-31);c.moveTo(hx+d*12,hy-23);c.lineTo(hx+d*19,hy-27)}c.stroke()}}
  arm(1);c.restore()}
 const lage=w=>{const a=A[w.ak];return{ak:w.ak,u:a?Math.min(1,w.k/a.w):0,n:a?clamp((w.k-a.w)/a.n,0,1):0,da:w.da,flash:w.flash,t:tick,t2:w.rt}};
 // Stehend: erst ein Beben im Siegel, dann die Figur mit Name und Leben
 // ohne=1: ohne Name und Leben, die malt die 3D-Anzeige selbst (arena3d.js)
 function hoch(w,ohne){const{x,y}=w,wd=Wv.world|0,f=WF[wd];if(w.da===0){const u=1-w.rt/VOR;ctx.save();ctx.globalAlpha=.25+.3*u;ctx.fillStyle=f.a;ctx.fillRect(x-10*u-2,y-90*u,20*u+4,90*u);ctx.restore();for(let i=0;i<7;i++){const v=(tick*.02+i*.37)%1;circ(ctx,x+Math.cos(i*2.1)*26,y+Math.sin(i*2.1)*12-v*44*u,2*(1-v)+.4,i%2?f.a:f.m)}
   if(w.rt<60){ctx.save();ctx.beginPath();ctx.rect(x-44,y-110,88,112);ctx.clip();ctx.translate(x,y+78*w.rt/60);figur(ctx,wd,lage(w));ctx.restore()}return}
  oval(x,y+1,25,'#000000',null,w.da===1?.35:.15);ctx.save();ctx.translate(x,y);ctx.scale(w.f<0?-1:1,1);figur(ctx,wd,lage(w));ctx.restore();if(w.da===1&&!ohne){const q=pj(x,y),Y=q.y-102*q.s;leben(w,x,y-102+(platz(q.x,Y)-Y)/q.s)}}
 function leben(w,x,y){ctx.fillStyle=OUT;ctx.fillRect(x-27,y-1,54,6);ctx.fillStyle='#3a1410';ctx.fillRect(x-26,y,52,4);ctx.fillStyle=C;ctx.fillRect(x-26,y,52*clamp(w.hp/w.maxhp,0,1),4);txt('WAECHTER',x,y-11,8,C,'center')}
 // Liegt oben die Ansage oder der Spielstand, rutscht die Leiste weich darunter (x,y im Bild). leiste: 3D-Anzeige
 let yl=0,tl=-9;function platz(x,y){const a=AU.kasten(),fr=(u,b)=>Math.abs(x-W/2)<u+30&&y-12<b&&y>0?b+12:0,z=Math.max(y,fr(78,44),a?fr(a.w/2,a.y+12):0);yl=tick-tl>20?z:yl+(z-yl)*.25;tl=tick;return Math.max(y,yl)}
 const leiste=(w,x,y)=>leben(w,x,platz(x,y));
 // Bild fuer "Besiegt vom Waechter" (warten.js)
 function bild(x,y,k,t){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ell(ctx,0,1,26,6,'rgba(0,0,0,.4)');figur(ctx,Wv?Wv.world|0:0,{ak:1,u:Math.min(1,(t%110)/52),n:clamp((t%110-52)/30,0,1),da:1,flash:0,t});ctx.restore()}
 // Segen am Helden: goldener Schild-Ring; in den letzten 3 Sekunden blinkt er
 const an=p=>p.ws>0&&!p.down&&(p.ws>180||tick%16<10);
 const ring=p=>{oval(p.x,p.y+1,19,C,null,.16);oval(p.x,p.y+1,19,null,C,.9,1.8)};
 function schild(p){for(let i=0;i<3;i++){const a=i*TAU/3+tick*.05,x=p.x+Math.cos(a)*19,y=p.y-20+Math.sin(a)*7,k=Math.sin(a)>0?1:.6;ctx.save();ctx.globalAlpha=.55+.4*k;for(const[g,col]of[[1.2,OUT],[0,i%2?CS:C]])poly(ctx,[{x:x-3.6*k-g,y:y-4*k-g},{x:x+3.6*k+g,y:y-4*k-g},{x:x+3*k+g,y:y+2*k},{x,y:y+5.5*k+g},{x:x-3*k-g,y:y+2*k}],col);ctx.restore()}}
 const v0=drawWPlayer;drawWPlayer=function(p){const V=Wv,j=V&&V.arena&&!A3D.on&&an(p);if(j)ring(p);v0(p);if(j)schild(p)};
 const g0=drawArenaBG;drawArenaBG=function(){g0();const w=Wv.wa;if(!w)return;withP(w.x,w.y,()=>boden(w));if(w.ak)withP(w.tx,w.ty,()=>warn(w))};
 // 2D: die Figur steht zwischen den Helden. Sie reist als Beute-Eintrag in der nach Tiefe sortierten Liste mit
 const d0=drawArena,k0=drawPickup;drawPickup=function(k){k.wa?hoch(k.wa):k0(k)};
 drawArena=function(){const V=Wv,w=V.wa;if(!w||A3D.on)return d0();const L=V.pk;V.pk=L.concat({k:'waechter',x:w.x,y:w.y,wa:w});try{d0()}finally{V.pk=L}};
 function karte(x,y){const w=Wv.wa;if(w.da>1||!w.da&&tick%30>=20)return;const r=3.6+Math.sin(tick*.16)*.8;circ(ctx,x,y,r+1.4,'#04131c');circ(ctx,x,y,r,C);for(const d of[-1,1])poly(ctx,[{x:x+d*r*.3,y:y-r*.7},{x:x+d*r*1.5,y:y-r*1.7},{x:x+d*r*1.1,y:y-r*.1}],C)}
 const m0=H3.mini;H3.mini=function(){const r=m0(),V=Wv;if(V.wa){const M=K3D.M,v=K3D.view(V,mySlot()),YS=K3D.YS,tw=v?M.h*YS:M.w,th=v?M.w:M.h*YS,s=v?84/th:98/tw,[a,b]=K3D.toView(v,V.wa.x-M.w/2,(V.wa.y-M.h/2)*YS);karte(W-4-tw*s/2+a*s,4+th*s/2+b*s)}return r};
 const u0=arenaHUD;arenaHUD=function(){const V=Wv,me=V.P[mySlot()],w=V.wa;u0();if(V.phase==='over')return;if(w&&!V.v3)karte(W-102+w.x*98/AW.w,4+w.y*64/AW.h);
  if(me&&me.ws>0&&!me.down){const y=me.mb>0?183:200;ctx.fillStyle='rgba(2,16,28,.85)';ctx.fillRect(70,y,76,15);txt('SEGEN '+Math.ceil(me.ws/60),144,y+2,8,an(me)?C:'#8a6428','right');ctx.fillStyle=C;ctx.fillRect(72,y+12,72*clamp(me.ws/SEG.max,0,1),2)}};
 return{HP,SEG,A,takt,boden,warn,hoch,leiste,figur,bild,ring,schild,an,wach}})();
