// Fallen Thrones - 3 gegen 3: Kampf um die Mitte (Kraftfeld), alle drei Spielarten, 2D und 3D
// Haengt sich von aussen ein: arPickups (Takt), updWP und hitArena (Kraft), arKO (Ende beim Tod), arFree (Ei nie in den Ring),
// drawArenaBG, drawWPlayer, arenaHUD, H3.mini (Anzeige), sendAll und applyArenaSnap (Online). arena3d.js zeichnet ueber MITTE.* mit.
// =====================================================================================
// Wv.mi = {x,y,da,t,pr,tm,cf}: da 0 = angekuendigt (t Bilder bis zum Erscheinen), da 1 = offen (t Bilder bis zum Verfall),
//         pr Fortschritt 0..CAPT, tm Besitzer des Fortschritts (Team, bei FFA der Platz), cf 1 = umkaempft
// Held: mb = restliche Bilder der Kraft. An p.st wird nichts dauerhaft geaendert, deshalb stimmen die Werte danach exakt.
const MITTE=(()=>{
 const EVERY=3600,VOR=300,LIFE=1500,CAPT=120,BUFF=1200,R=36,HZ=16.5,DMG=1.2,SPD=1.1,C='#40f0d0',E=.55,TAU=Math.PI*2;
 // Moegliche Plaetze je Karte, abwechselnd benutzt. Alle liegen gleich weit von beiden Basen und neben den festen Ei-Plaetzen:
 // Tempelhof auf dem oberen Plateau, Aschenschmiede auf dem Steg ueber der Grube
 const ORT={'2d':[[480,310],[480,252],[480,368]],tempel:[[560,306],[560,398]],schmiede:[[560,300],[560,404]]};
 const hz=p=>typeof p.z==='number'?p.z:K3D.hAt(p.x,p.y),seite=p=>Wv.am==='ffa'?p.slot:p.team,farbe=t=>Wv.am==='ffa'?FFAC[t]:TCOL[t];
 const drin=(p,m)=>!!p&&!p.down&&!p.gone&&dist(p,m)<=R&&(!Wv.v3||Math.abs(hz(p)-K3D.hAt(m.x,m.y))<=HZ);
 function platz(){const V=Wv,L=ORT[V.v3?K3D.M.id:'2d']||ORT['2d'],n=V.mn=(V.mn||0)+1,nah=(o,d)=>q=>Math.hypot(o.x-q[0],(o.y-q[1])*1.25)<d;
  for(let i=0;i<L.length;i++){const q=L[(n-1+i)%L.length];if(V.pk.some(k=>nah(k,R+22)(q))||V.prin.some(k=>k.st!=='carried'&&nah(k,R+10)(q)))continue;return q}return L[(n-1)%L.length]}
 function takt(){const V=Wv;if(!REGEL.kraftfeld)return;if(V.phase!=='fight'){if(V.phase==='over')V.mi=null;return}
  for(const p of V.P)if(p&&p.mb>0)p.mb--;
  V.mt=(V.mt||0)+1;const m=V.mi;
  if(!m){if(V.mt%EVERY===EVERY-VOR&&V.timer>VOR+600){const q=platz();V.mi={x:q[0],y:q[1],da:0,t:VOR,pr:0,tm:-1,cf:0};AU.ansage('KRAFTFELD IN DER MITTE IN 5',C,1);ev({k:'sfx',s:'magic'})}return}
  if(!m.da){if(--m.t<=0){m.da=1;m.t=LIFE;AU.ansage('KRAFTFELD IST DA!',C,1);ev({k:'ring',x:m.x,y:m.y,r:R+20,c:C});ev({k:'puff',x:m.x,y:m.y-14,c:C,n:26});ev({k:'sfx',s:'wave'})}return}
  m.t--;const L=V.P.filter(p=>drin(p,m)),S=[...new Set(L.map(seite))];m.cf=S.length>1?1:0;
  if(S.length===1){if(m.tm!==S[0]){m.pr=Math.max(0,m.pr-3);if(!m.pr)m.tm=S[0]}else if(++m.pr>=CAPT)return nimm(m,L)}
  else if(!S.length){if(V.mt%2===0&&m.pr>0&&!--m.pr)m.tm=-1}
  // Ohne Einnahme verfaellt es nach 25 Sekunden; laeuft gerade eine Einnahme, noch bis zu 7 Sekunden laenger
  if(m.t<=0&&(!L.length||m.t<-420)){ev({k:'puff',x:m.x,y:m.y-10,c:'#8090a0',n:16});V.mi=null}}
 function nimm(m,L){const V=Wv,W1=V.am==='ffa'?L.slice(0,1):V.P.filter(p=>p&&!p.gone&&!p.down&&p.team===m.tm);
  for(const p of W1){p.mb=BUFF;ev({k:'ring',x:p.x,y:p.y,r:30,c:C});ev({k:'num',x:p.x,y:p.y-66,v:'KRAFT!',c:C,b:true})}
  AU.ansage((V.am==='ffa'?CHARS[V.P[m.tm].ci].short:'TEAM '+TNM[m.tm])+' HAT DIE KRAFT',farbe(m.tm),1);ev({k:'ring',x:m.x,y:m.y,r:R+30,c:farbe(m.tm)});ev({k:'sfx',s:'lvl'});V.mi=null}
 const p0=arPickups;arPickups=function(){p0();takt()};
 // Das magische Ei (2D: freier Platz) nie in den Ring legen
 const f0=arFree;arFree=function(){const m=Wv.mi;let q=f0();if(m&&!Wv.v3)for(let i=0;i<12&&dist(q,m)<R+24;i++)q=f0();return q};

 // ---------------------------------------------------------- KRAFT: +20% Schaden, +10% Tempo. Tempo nur waehrend des einen Schritts, danach der alte Wert
 const w0=updWP;updWP=function(p,inp){const V=Wv;if(!V||!V.arena||!(p.mb>0)||p.down)return w0(p,inp);const st=p.st,a=st.spd,b=st.spd=a*SPD;try{w0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/SPD}};
 const h0=hitArena;hitArena=function(p,m,base,o={}){return h0(p,m,base,p&&p.mb>0?Object.assign({},o,{mul:(o.mul||1)*DMG}):o)};
 const k0=arKO;arKO=function(v,k){v.mb=0;return k0(v,k)};

 // ---------------------------------------------------------- BOTS: Ziel oder null. Anschluss in botIn (arena.js) und H3.bot (arena_hoehen.js)
 // Je Team gehen die zwei naechsten Bots hin (Prinzessin: einer), bei FFA die drei naechsten. Traeger und fast Besiegte nicht.
 function ziel(p){const V=Wv,m=V.mi;if(!m||!p.bot||p.mb>240||p.hp<p.maxhp*.3||V.prin.some(q=>q.car===p.slot))return null;
  if(m.wf===undefined||V.frame-m.wf>=45){m.wf=V.frame;m.w=[];const n=V.am==='ctp'?1:V.am==='ffa'?3:2,G=V.am==='ffa'?[V.P]:[0,1].map(t=>V.P.filter(q=>q&&q.team===t));
   for(const g of G)m.w.push(...g.filter(q=>q&&q.bot&&!q.down&&!q.gone&&q.hp>=q.maxhp*.3&&!V.prin.some(c=>c.car===q.slot)).sort((a,b)=>dist(a,m)-dist(b,m)).slice(0,n).map(q=>q.slot))}
  if(!m.w.includes(p.slot))return null;const a=p.slot*1.05+V.frame*.012;return{x:m.x+Math.cos(a)*16,y:m.y+Math.sin(a)*12}}

 // ---------------------------------------------------------- ONLINE: mi und Kraft am Arena-Schnappschuss
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P){const m=Wv.mi;o.mi=m?[m.x,m.y,m.da,m.t,m.pr,m.tm,m.cf]:0;if(Wv.P.some(p=>p&&p.mb>0))o.mb=Wv.P.map(p=>p&&p.mb||0)}return s0(o)};
 const a0=applyArenaSnap;applyArenaSnap=function(d){a0(d);const V=Wv;if(!V||!V.arena)return;const m=d.mi;V.mi=m?{x:m[0],y:m[1],da:m[2],t:m[3],pr:m[4],tm:m[5],cf:m[6]}:null;V.P.forEach((p,i)=>{if(p)p.mb=d.mb?d.mb[i]:0})};

 // ---------------------------------------------------------- ZEICHNEN
 const oval=(x,y,r,f,s,a,lw,a0,a1)=>{ctx.save();ctx.globalAlpha=a;ctx.beginPath();ctx.ellipse(x,y,r,r*E,0,a0??0,a1??TAU);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke()}ctx.restore()};
 // Boden: Ring mit laufenden Boegen; der dicke Kreis innen zeigt den Stand in Teamfarbe
 function boden(m){const{x,y}=m,pu=.5+.5*Math.sin(tick*.12);
  if(!m.da){const u=1-m.t/VOR;oval(x,y,R*u,C,null,.14);for(let i=0;i<10;i++){const a=i*TAU/10+tick*.015;oval(x,y,R,null,C,.35+.4*pu,1.6,a,a+.34)}return}
  const fl=m.t<300&&tick%30<12?.5:1,c=m.cf?'#ffffff':m.tm>=0?farbe(m.tm):C;oval(x,y,R,C,null,.17*fl);if(m.pr>0)oval(x,y,R*m.pr/CAPT,farbe(m.tm),null,.3);
  for(let i=0;i<4;i++){const a=i*TAU/4+tick*.03;oval(x,y,R+3,null,C,.8*fl,1.5,a,a+.95)}oval(x,y,R,null,m.cf&&tick%16<8?'#ff5050':c,.95*fl,2);
  if(m.pr>0){oval(x,y,R-5,null,'#04131c',.6,5);oval(x,y,R-5,null,farbe(m.tm),1,3.4,-TAU/4,-TAU/4+TAU*m.pr/CAPT)}}
 // Stehend: Lichtsaeule und schwebender Kristall
 function hoch(m){const{x,y}=m,c=ctx,u=m.da?1:.35+.3*Math.sin(tick*.2),b=Math.sin(tick*.07)*2.5,Y=y-32+b,k=m.tm>=0&&m.pr>0?farbe(m.tm):C;
  c.save();c.globalAlpha=.2*u;c.fillStyle=k;c.fillRect(x-9,y-78,18,78);c.globalAlpha=.3*u;c.fillRect(x-3.5,y-78,7,78);c.restore();hdGlow(x,Y,24,'64,240,208',.5*u,1);if(!m.da)return;
  const w=7*Math.max(.35,Math.abs(Math.cos(tick*.05)));poly(c,[{x,y:Y-13},{x:x+w+1.5,y:Y},{x,y:Y+13},{x:x-w-1.5,y:Y}],OUT);poly(c,[{x,y:Y-11},{x:x+w,y:Y},{x,y:Y+11},{x:x-w,y:Y}],k);poly(c,[{x,y:Y-11},{x:x+w*.3,y:Y},{x,y:Y+11},{x:x-w,y:Y}],'#d8fff6')}
 // Kraft am Helden: Ring am Boden und aufsteigende Pfeile; in den letzten 3 Sekunden blinkt es
 const an=p=>p.mb>0&&!p.down&&(p.mb>180||tick%16<10);
 const ring=p=>{oval(p.x,p.y+1,17,C,null,.2);for(let i=0;i<3;i++){const a=i*TAU/3-tick*.07;oval(p.x,p.y+1,17,null,C,.95,2,a,a+1.3)}};
 function pfeile(p){for(let i=0;i<4;i++){const v=(tick*.022+i*.27)%1,x=p.x+[-15,13,-9,17][i],y=p.y-2-v*38;ctx.save();ctx.globalAlpha=(1-v)*.9;ctx.strokeStyle=C;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-3.4,y+3);ctx.lineTo(x,y);ctx.lineTo(x+3.4,y+3);ctx.stroke();ctx.restore()}}
 const zeichen=(x,y)=>{ctx.save();for(const[w,c]of[[4,'#04131c'],[1.8,C]]){ctx.strokeStyle=c;ctx.lineWidth=w;for(const d of[-2.5,1.5]){ctx.beginPath();ctx.moveTo(x-3.5,y+d+3);ctx.lineTo(x,y+d);ctx.lineTo(x+3.5,y+d+3);ctx.stroke()}}ctx.restore()};
 const b0=drawArenaBG;drawArenaBG=function(){b0();const m=Wv.mi;if(m)withP(m.x,m.y,()=>{boden(m);hoch(m)})};
 const v0=drawWPlayer;drawWPlayer=function(p){const V=Wv,j=V&&V.arena&&!A3D.on&&an(p);if(j)ring(p);v0(p);if(j){pfeile(p);zeichen(p.x-AU.dx(p),p.y-(50*lookC(p.ci,p.evo).scale*.82+8)-7+ANZ.dy(p))}};
 // Minikarte: pulsierende Raute, schon waehrend der Ankuendigung
 function karte(x,y){const m=Wv.mi,r=3.4+Math.sin(tick*.16)*.9,c=m.tm>=0&&m.pr>0?farbe(m.tm):C;if(!m.da&&tick%30>=20)return;poly(ctx,[{x,y:y-r-1.2},{x:x+r+1.2,y},{x,y:y+r+1.2},{x:x-r-1.2,y}],'#04131c');poly(ctx,[{x,y:y-r},{x:x+r,y},{x,y:y+r},{x:x-r,y}],c)}
 const m0=H3.mini;H3.mini=function(){const r=m0(),V=Wv;if(V.mi){const M=K3D.M,v=K3D.view(V,mySlot()),YS=K3D.YS,tw=v?M.h*YS:M.w,th=v?M.w:M.h*YS,s=v?84/th:98/tw,[a,b]=K3D.toView(v,V.mi.x-M.w/2,(V.mi.y-M.h/2)*YS);karte(W-4-tw*s/2+a*s,4+th*s/2+b*s)}return r};
 const u0=arenaHUD;arenaHUD=function(){const V=Wv,me=V.P[mySlot()],m=V.mi;u0();if(V.phase==='over')return;if(m&&!V.v3)karte(W-102+m.x*98/AW.w,4+m.y*64/AW.h);
  if(me&&me.mb>0&&!me.down){const u=me.mb/BUFF;ctx.fillStyle='rgba(2,16,28,.85)';ctx.fillRect(70,200,76,15);txt('KRAFT '+Math.ceil(me.mb/60),144,202,8,an(me)?C:'#2a8070','right');ctx.fillStyle=C;ctx.fillRect(72,212,72*u,2)}
  if(m&&m.da&&me&&!me.down&&drin(me,m)){const s=m.cf?'UMKAEMPFT':'EINNEHMEN '+Math.floor(m.pr/CAPT*100)+'%';txt(s,W/2,200,8,m.cf?tick%20<12?'#ff7070':'#ffffff':m.pr>0?farbe(m.tm):C,'center')}};
 return{R,C,takt,ziel,boden,hoch,ring,pfeile,zeichen,an,drin}})();
