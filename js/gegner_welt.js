// Fallen Thrones - Wellen: jede Welt kaempft anders (WELTK)
// Atlantis: Fischkrieger tauchen ab. Aschenreich: Lava-Imps platzen beim Tod. Eiskrone: Frostskelette werden zum Knochenhaufen. Totenwald: Giftspinnen weben Netze.
// Nur der Host rechnet. Zustaende stehen in m.act und m.at, Flaechen sind Geschosse t='gw_...' in V.proj: beides steht schon im Schnappschuss, der Gast braucht nichts Neues.
// ART[act] = {tu(m,T,V) jeden Schritt, fest(m,kb) haelt Treffern stand, zaehlt(m) ist gerade eine Besonderheit, treffer(p,m,base,o) neuer Schaden, pose(m,T), mal(m,T,d0)}
// A[t]     = {dauer Bilder nach der Ansage, tu(p,k), boden(p,k), oben(p,k), zaehlt}. k = Bilder seit dem Ende der Ansage (davor negativ)
// gegner_team.js (Zusammenspiele) haengt sich an dieselben Listen
const WELTK=(()=>{
 const {T0,clipA,BY,flame}=BP.H,F=FLUR.F,ART={},A={},START=[],TREFF=[],AN=()=>Wv&&!Wv.arena;
 // Stellwerte. ab: erste Welle je Welt (passt zu den Tafeln NEU, hoechstens drei je Pause). pause: Bilder zwischen zwei Anfaengen, allein und ueber alle
 const WK={ab:[2,2,3,3],pause:170,tauch:{weg:16,schwimm:38,warn:46,luft:14,offen:46,r:25,d:1.1,pause:430},platz:{warn:50,r:34,held:1.1,mob:.5},haufen:{zeit:240,hp:.2,neu:.45},netz:{warn:44,dauer:400,lang:92,held:.5,mob:.62,pause:520}};
 Object.assign(F,{gw_pfuetze:{f:'kreis'},gw_platz:{f:'kreis',c:FLUR.GELB},gw_netz:{f:'linie',w:11,c:FLUR.BLAU,harmlos:1}});

 // ---------------------------------------------------------- UEBERSICHT: nie mehr als zwei Besonderheiten zugleich, in Bosswellen eine
 // Es zaehlen Eigenarten, Zusammenspiele, zweite Angriffe und die Raumgefahr
 function zahl(V){let n=0,raum=0;for(const m of V.M){const a=ART[m.act];if(a?a.zaehlt(m):ZWEIT.ist(m))n++}for(const p of V.proj){const a=A[p.t];if(a){if(a.zaehlt(p))n++}else if(p.t.startsWith('rg_'))raum=1}return n+raum}
 const frei=V=>V.phase==='fight'&&!(V.sg>0)&&zahl(V)<(V.wave%5?2:1),an=(V,w)=>(V.world||0)===w&&V.wave>=WK.ab[w];
 // Darf m jetzt anfangen? Jeder wartet erst eine Weile, danach alle zusammen. Gibt true und merkt sich den Anfang
 function darf(V,m,pause,k='wkT'){if(m.wf===undefined)m.wf=V.frame+30+(Math.random()*100|0);if(m.wf>V.frame||(V[k]||0)>V.frame||!frei(V))return false;const s=[1.2,1,.88][V.df??1];m.wf=V.frame+Math.round((pause+Math.random()*160)*s);V[k]=V.frame+Math.round(WK.pause*s);return true}
 const neu=(t,o)=>{const p=Object.assign({t,vx:0,vy:0,age:0,o:-1},o);Wv.proj.push(p);return p},ruhig=m=>{m.mk=0;m.wz=0;m.cd=Math.max(m.cd,24)},frei1=m=>{m.act='walk';m.at=0;m.cd=Math.max(m.cd,26)};

 // ---------------------------------------------------------- ATLANTIS: abtauchen, unter Wasser heran, Pfuetze (rot), heraus. Danach ist er kurz offen
 const TA=WK.tauch,t1=TA.weg,t2=t1+TA.schwimm,t3=()=>t2+T0(TA.warn),unter=m=>m.act==='tauch'&&m.at>=t1-4&&m.at<t3();
 START.push((m,T,z,d)=>{const V=Wv;if(m.t!=='fisch'||m.ei||d<46||d>210||!an(V,0)||!darf(V,m,TA.pause))return false;m.act='tauch';m.at=0;m.ps=null;m.wp=null;ruhig(m);ev({k:'puff',x:m.x,y:m.y-4,c:'#9fe8ff',n:14});return true});
 ART.tauch={zaehlt:m=>m.at<t3()+TA.luft,fest:()=>true,
  tu(m,T,V){ruhig(m);if(m.at<t1-4){if(m.frz>0)frei1(m);return}if(m.at<t3()){m.frz=0;m.nt=V.frame+2;m.vx=m.vy=0}const z=monTarget(m);
   if(m.at<t2){if(z){const dx=z.x-m.x,dy=z.y-m.y,L=Math.hypot(dx,dy)||1,s=Math.min(2.7,L);m.x+=dx/L*s;m.y+=dy/L*s*.85;m.f=dx>0?1:-1}return}
   if(!m.wp){const q=m.wp=neu('gw_pfuetze',{x:r1(clamp(m.x,ARENA.x0+12,ARENA.x1-12)),y:r1(clamp(m.y,ARENA.y0+8,ARENA.y1-8)),vx:TA.r,r:T0(TA.warn),dmg:T.dmg*ROLLE.kraft(m)*TA.d,m});ev({k:'sfx',s:'zweit',x:q.x,y:q.y})}
   if(m.at<t3()+TA.luft){m.x=m.wp.x;m.y=m.wp.y}else if(m.at>=t3()+TA.luft+TA.offen){m.wp=null;frei1(m)}},
  pose:(m,T)=>{const k=m.at-t3();return k<0?HIT:k<TA.luft?lp(H_WIND,H_HIT,clamp((k-5)/6,0,1)):lp(HIT,IDLE,.35+.2*Math.sin(m.at*.22))},
  mal(m,T,d0){const k=m.at-t3();if(m.at<t1){ctx.save();ctx.beginPath();ctx.rect(-OX,0,CW,m.y+3);ctx.clip();ctx.translate(0,(m.at/t1)**1.6*T.h*1.1);try{d0(m)}finally{ctx.restore()}welle(m.x,m.y,15,.8);return}
   if(m.at<t2){welle(m.x,m.y,11+Math.sin(tick*.3)*1.5,.75);poly(ctx,[{x:m.x-m.f*5,y:m.y},{x:m.x+m.f*1,y:m.y-9},{x:m.x+m.f*5,y:m.y}],'#0c3a44');poly(ctx,[{x:m.x-m.f*3.6,y:m.y-.6},{x:m.x+m.f*1,y:m.y-7.4},{x:m.x+m.f*3.6,y:m.y-.6}],'#3fa8a0');return}
   if(k<0)return;const h=k<TA.luft?Math.sin(k/TA.luft*Math.PI)*24:0;ctx.save();ctx.translate(0,-h);try{d0(m)}finally{ctx.restore()}if(k>=TA.luft)sterne(m,T)}};
 A.gw_pfuetze={dauer:22,zaehlt:()=>false,tu(p,k){if(k===0){FLUR.helden(p,1,false,p.m);for(const t of Wv.tw)if(FLUR.innen(p,t,6))t.hp-=p.dmg;ev({k:'puff',x:p.x,y:p.y-8,c:'#9fe8ff',n:26});ev({k:'ring',x:p.x,y:p.y,r:p.vx+6,c:'#bff4ff'});ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'})}},weg:p=>p.age<p.r&&!(p.m&&p.m.act==='tauch'&&Wv.M.includes(p.m)),
  boden(p,k){const u=k<0?clamp(p.age/14,0,1):1-k/22,r=p.vx*.92*u;if(r<1)return;ell(ctx,p.x,p.y,r+1.5,(r+1.5)*BY,'rgba(4,26,46,.8)');ell(ctx,p.x,p.y,r,r*BY,'#1c6f94');ell(ctx,p.x-r*.2,p.y-r*.14,r*.6,r*.38*BY,'rgba(150,232,255,.55)');if(k<0){FLUR.ansage(p);for(let i=0;i<5;i++){const v=(tick*.035+i*.21)%1;circ(ctx,p.x+Math.sin(i*2.4)*r*.6,p.y+Math.cos(i*1.9)*r*.3-v*7,2.6*(1-v)*(.6+.6*p.age/p.r),'rgba(225,252,255,.9)')}}},
  oben(p,k){if(k<0||k>16)return;ctx.save();ctx.globalAlpha=1-k/17;for(let i=0;i<8;i++){const a=i*.785+.3,R=8+k*1.7,h=Math.sin(Math.min(1,k/15)*Math.PI)*(20+i%3*6);circ(ctx,p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY-h,3-i%3*.6,i%2?'#e8fdff':'#6fd0ee')}ctx.restore()}};

 // ---------------------------------------------------------- ASCHENREICH: der tote Imp glueht (gelb: trifft jeden) und platzt. Trifft er andere Imps, geht es weiter
 const impWill=(V,m)=>m.t==='imp'&&!m.ei&&an(V,1)&&frei(V);
 function gluehe(m){RGEF.neu('gw_platz',{x:r1(m.x),y:r1(m.y),vx:WK.platz.r*(m.el?1.2:1),vy:m.f,r:T0(WK.platz.warn),o:-1});ev({k:'sfx',s:'raumwarn'})}
 A.gw_platz={dauer:20,zaehlt:p=>p.age<p.r,weg:p=>p.age<p.r&&Wv.phase!=='fight',
  tu(p,k){if(k===0){RGEF.knall(p,WK.platz.held,WK.platz.mob);ev({k:'ring',x:p.x,y:p.y,r:p.vx+6,c:'#ffb050'});ev({k:'puff',x:p.x,y:p.y-10,c:'#ff8a30',n:26});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'})}},
  boden(p,k){if(k<0)FLUR.ansage(p);else{ctx.save();ctx.globalAlpha=1-k/20;ell(ctx,p.x,p.y,p.vx,p.vx*BY,'rgba(40,12,4,.7)');ell(ctx,p.x,p.y,p.vx*.6,p.vx*.6*BY,'rgba(255,120,30,.75)');ctx.restore()}},
  oben(p,k){if(k<0){const u=clamp(p.age/p.r,0,1),b=tick%(u>.6?6:12)<(u>.6?3:5);ctx.save();ctx.translate(p.x+Math.sin(tick*1.9)*u*1.4,p.y);ctx.scale(1+u*.22,1+u*.16);ctx.translate(-p.x,-p.y);try{drawMon({t:'imp',x:p.x,y:p.y,f:p.vy<0?-1:1,act:'glut',at:p.age,hp:1,maxhp:1,id:0,frz:0,flash:b?3:0,ps:null,zg:0})}finally{ctx.restore()}
    hdGlow(p.x,p.y-17,15+20*u,'255,150,40',.25+.6*u,1);for(let i=0;i<3;i++)flame(p.x+(i-1)*7,p.y+2,6+12*u+Math.sin(tick*.3+i*2)*2,i)}
   else{ctx.save();ctx.globalAlpha=1-k/20;hdGlow(p.x,p.y-12,30+k*2,'255,170,60',.9*(1-k/20),1);for(let i=0;i<9;i++){const a=i*.698+.2,R=8+k*1.9;flame(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY,15-k*.6,i)}ctx.restore()}}};
 ART.glut={zaehlt:()=>false,fest:()=>true,tu(){},pose:m=>lp(HIT,P({g2:0,lean:.5,hy:7,fa1:1.9,fa2:2.5,wa:2.4,ba1:1.7,ba2:2.4,fl1:1,fl2:-.6,bl1:-.4,bl2:-1.5}),clamp(m.at/10,0,1)),mal(m,T,d0){d0(m)}};

 // ---------------------------------------------------------- EISKRONE: erster Tod = Knochenhaufen. Er lebt weiter (zaehlt bei den acht mit) und steht nach vier Sekunden auf, wenn ihn keiner zerschlaegt
 const HA=WK.haufen,skelWill=(V,m)=>m.t==='fskel'&&!m.ei&&!m.hf&&an(V,2)&&frei(V);
 function zerfalle(m){m.hf=1;m.act='haufen';m.at=0;m.hp=Math.max(1,m.maxhp*HA.hp);m.ps=null;m.frz=0;m.stp=0;m.spr=null;m.vx=m.vy=0;m.nt=Wv.frame+16;ruhig(m);ev({k:'puff',x:m.x,y:m.y-10,c:'#dff6ff',n:14});ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'sfx',s:'block'})}
 ART.haufen={zaehlt:()=>true,fest:()=>true,
  tu(m,T,V){ruhig(m);m.vx=m.vy=0;if(m.at<HA.zeit)return;m.maxhp*=HA.neu;m.hp=m.maxhp;m.ps=null;m.frz=0;m.nt=V.frame+10;frei1(m);m.cd=34;ev({k:'ring',x:m.x,y:m.y,r:30,c:'#bff4ff'});ev({k:'puff',x:m.x,y:m.y-14,c:'#bff4ff',n:22});ev({k:'sfx',s:'summon'})},
  pose:()=>KO,mal:m=>knochen(m)};
 // Zum Ausgleich fuer das zweite Aufstehen haben sie von da an etwas weniger Leben
 {const s0=spawnMon;spawnMon=function(e){s0(e);const V=Wv,m=V.M[V.M.length-1];if(AN()&&m&&m.t==='fskel'&&an(V,2))m.hp=m.maxhp*=.85}}
 // Schaedel und Knochen; in der letzten Sekunde klappern sie und heben sich
 function knochen(m){const u=clamp(m.at/HA.zeit,0,1),e=clamp((m.at-HA.zeit+60)/60,0,1),x=m.x,y=m.y,z=e>0?Math.sin(tick*1.7)*1.1*e:0,w=m.flash>0?'#ffffff':'#e8eef0',o='#16222c',be=(a,b,c,d)=>{Lp(ctx,{x:a,y:b},{x:c,y:d},4.4,o);Lp(ctx,{x:a,y:b},{x:c,y:d},2.6,w);for(const[q,r]of[[a,b],[c,d]]){circ(ctx,q,r,1.9,w)}};
  ctx.save();ell(ctx,x,y+1,15,4.6,'rgba(0,0,0,.4)');hdGlow(x,y-6,18+14*u,'140,220,255',.18+.45*u);
  ctx.strokeStyle='rgba(8,20,34,.6)';ctx.lineWidth=3.6;ctx.beginPath();ctx.ellipse(x,y+1,17,7,0,0,7);ctx.stroke();ctx.strokeStyle='#bff4ff';ctx.lineWidth=1.9;ctx.beginPath();ctx.ellipse(x,y+1,17,7,0,-1.57,-1.57+6.283*u);ctx.stroke();
  be(x-11,y-1-e*5+z,x+3,y-4-e*9);be(x+11,y-1-e*6-z,x-3,y-5-e*8);be(x-7,y-6-e*12,x+8,y-7-e*13+z);for(const s of[-1,1]){ctx.strokeStyle=o;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+s*3,y-7-e*15,4.4,s>0?-1.2:1.9,s>0?1.2:4.4);ctx.stroke();ctx.strokeStyle=w;ctx.lineWidth=1.5;ctx.stroke()}
  const sy=y-13-e*20+z;circ(ctx,x+m.f,sy,6.2,o);circ(ctx,x+m.f,sy,5.2,w);ctx.fillStyle=o;ctx.fillRect(x+m.f-2.6,sy+3.4,5.2,3.4);ctx.fillStyle=w;ctx.fillRect(x+m.f-1.9,sy+3.2,3.8,2.6);const g=e>0||tick%50<30?'#4fe0ff':'#1a3040';for(const s of[-2,2])circ(ctx,x+m.f*1.6+s,sy-.2,1.5,g);
  if(m.hp<m.maxhp*HA.hp-.5){ctx.fillStyle='#200';ctx.fillRect(x-9,sy-12,18,2);ctx.fillStyle='#e6eef2';ctx.fillRect(x-9,sy-12,18*clamp(m.hp/(m.maxhp*HA.hp),0,1),2)}ctx.restore()}

 // ---------------------------------------------------------- TOTENWALD: ein Netz quer ueber den Weg. Blau: bremst jeden ausser Spinnen. Dash und Schlaege zerreissen es
 const NE=WK.netz;
 START.push((m,T,z,d)=>{const V=Wv;if(m.t!=='spinne'||m.ei||d<64||d>200||!an(V,3)||V.proj.filter(p=>p.t==='gw_netz').length>=2)return false;
  const a=Math.atan2((m.y-z.y)*1.25,m.x-z.x),R=Math.max(34,d*.5),cx=z.x+Math.cos(a)*R,cy=z.y+Math.sin(a)*R*BY,hx=-Math.sin(a)*NE.lang/2,hy=Math.cos(a)*NE.lang/2*BY,x0=r1(clamp(cx-hx,ARENA.x0+2,ARENA.x1-2)),y0=r1(clamp(cy-hy,ARENA.y0,ARENA.y1)),x1=r1(clamp(cx+hx,ARENA.x0+2,ARENA.x1-2)),y1=r1(clamp(cy+hy,ARENA.y0,ARENA.y1));
  if(Math.hypot(x1-x0,(y1-y0)*1.25)<50||V.proj.some(p=>p.t==='gw_netz'&&dist({x:p.x+p.vx/2,y:p.y+p.vy/2},{x:cx,y:cy})<60)||!darf(V,m,NE.pause))return false;
  m.act='web';m.at=0;ruhig(m);m.wp=neu('gw_netz',{x:x0,y:y0,vx:r1(x1-x0),vy:r1(y1-y0),r:T0(NE.warn),o:-2,m});ev({k:'sfx',s:'magic'});return true});
 ART.web={zaehlt:()=>false,fest:()=>false,tu(m){ruhig(m);if(m.frz>0||m.at>=T0(NE.warn)+4)frei1(m)},pose:m=>poseOf({act:'walk',at:m.at,ground:true}),mal(m,T,d0){d0(m)}};
 A.gw_netz={dauer:NE.dauer,zaehlt:()=>true,weg:p=>p.age<p.r&&!(p.m&&p.m.act==='web'&&p.m.wp===p&&Wv.M.includes(p.m)),
  tu(p){const V=Wv;for(const q of V.P){if(!q||q.down||q.gone||!FLUR.innen(p,q,2))continue;if(q.dash>0||q.rush||q.spin>0){reisse(p);return}hemme(q,NE.held)}
   for(const m of V.M)if(m.t!=='spinne'&&m.act!=='die'&&!ART[m.act]&&!MT[m.t].boss&&FLUR.innen(p,m,1))hemme(m,NE.mob);
   for(const q of V.proj)if(q.o>=0&&(q.vx||q.vy)&&q.t!=='hook'&&FLUR.innen(p,q,3)){reisse(p);return}},
  boden(p,k){netz(p,k<0?clamp(p.age/p.r,0,1):1,k<0?.85:clamp((NE.dauer-k)/30,0,1))},oben(p,k){if(k<0&&p.m){const u=clamp(p.age/p.r,0,1);Lp(ctx,{x:p.m.x,y:p.m.y-8},{x:p.x+p.vx*u,y:p.y+p.vy*u-4},1,'rgba(240,248,232,.9)')}}};
 const hemme=(q,k)=>{const V=Wv;if(q.rgB===V.frame||q.wkF!==V.frame-1||Math.abs(q.x-q.wkX)+Math.abs(q.y-q.wkY)>14)return;q.rgB=V.frame;q.x=lerp(q.wkX,q.x,k);q.y=lerp(q.wkY,q.y,k);q.rgX=q.x;q.rgY=q.y};
 function reisse(p){if(p.dead||p.age<p.r)return;p.dead=true;for(const u of[.2,.5,.8])ev({k:'puff',x:p.x+p.vx*u,y:p.y+p.vy*u-5,c:'#f0f6e8',n:9});ev({k:'sfx',s:'swing'})}
 // Schlag eines Helden: alles im Schwung und in Reichweite reisst
 {const d0=doStrike;doStrike=function(p,kind){d0(p,kind);if(!AN())return;const C=CHARS[p.ci],R=kind==='special'?70:C.ranged&&kind==='light'?20:C.reach*(kind==='heavy'?1.3:1.05)*p.st.range;
   for(const q of Wv.proj)if(q.t==='gw_netz'&&!q.dead){const L2=q.vx*q.vx+q.vy*q.vy*1.5625||1,u=clamp(((p.x-q.x)*q.vx+(p.y-q.y)*1.5625*q.vy)/L2,0,1),dx=q.x+q.vx*u-p.x,dy=(q.y+q.vy*u-p.y)*1.25,d=Math.hypot(dx,dy);
    if(d<22||d<R+8&&(kind==='special'||Math.cos(Math.atan2(dy,dx)-p.aim)>.45))reisse(q)}}}
 function netz(p,g,al){const L=Math.hypot(p.vx,p.vy*1.25)||1,ux=p.vx/L,uy=p.vy/L,nx=-p.vy*1.25/L,ny=p.vx/L*BY,w=F.gw_netz.w,Q=(a,b)=>[p.x+ux*a+nx*b,p.y+uy*a+ny*b],n=7,E=L*g;ctx.save();ctx.globalAlpha*=al;ctx.lineCap='round';
  ctx.beginPath();for(const[a,b]of[[0,-w],[E,-w],[E,w],[0,w]])ctx.lineTo(...Q(a,b));ctx.closePath();ctx.fillStyle='rgba(170,228,255,.13)';ctx.fill();
  for(const[lw,c]of[[2.8,'rgba(14,26,20,.5)'],[1.2,'#f2f8ea']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(...Q(0,0));ctx.lineTo(...Q(E,0));
   for(const b of[-w,-w*.5,w*.5,w])for(let i=0;i<n;i++){const a=E*i/n,e=E*(i+1)/n;ctx.moveTo(...Q(a,b));ctx.quadraticCurveTo(...Q((a+e)/2,b*.45),...Q(e,b))}   // durchhaengende Faeden
   for(let i=0;i<=n;i++){const a=E*i/n,k=i%2?3.5:-3.5;ctx.moveTo(...Q(a-k,-w*1.15));ctx.lineTo(...Q(a+k,w*1.15))}ctx.stroke()}
  for(const a of[0,E]){const[x,y]=Q(a,0);circ(ctx,x,y,3,'#14201a');circ(ctx,x,y,1.8,'#bfe8ff')}ctx.restore()}

 // ---------------------------------------------------------- GEMEINSAME ZEICHEN
 function welle(x,y,r,a){ctx.save();ctx.globalAlpha*=a;ell(ctx,x,y,r,r*.42,'rgba(10,60,90,.6)');ctx.strokeStyle='rgba(200,246,255,.9)';ctx.lineWidth=1.3;for(const k of[.65,1]){ctx.beginPath();ctx.ellipse(x,y,r*k,r*k*.42,0,0,7);ctx.stroke()}ctx.restore()}
 // kleine Sterne ueber dem Kopf: jetzt zuschlagen
 function sterne(m,T){const y=m.y-T.h*(m.el?1.2:1)-5;for(let i=0;i<3;i++){const a=tick*.13+i*2.094,x=m.x+Math.cos(a)*9,z=y+Math.sin(a)*3;poly(ctx,[{x,y:z-3},{x:x+1.1,y:z-1},{x:x+3,y:z},{x:x+1.1,y:z+1},{x,y:z+3},{x:x-1.1,y:z+1},{x:x-3,y:z},{x:x-1.1,y:z-1}],'#ffe27a')}}

 // ---------------------------------------------------------- HAKEN
 {const l0=ROLLE.lauf;ROLLE.lauf=function(m,T,z){if(ART[m.act])return;if(!z.isTw&&!m.spr&&!(m.mk>0&&m.cd<=0)&&Wv.wave>1){const d=dist(m,z);for(const f of START)if(f(m,T,z,d)){m.f=z.x>m.x?1:-1;return}}l0(m,T,z)};
  const s0=ZWEIT.start;ZWEIT.start=function(m,T,z,d){if(Wv&&zahl(Wv)>=2){if(m.zc>0)m.zc--;return false}return s0(m,T,z,d)};
  const f0=ZWEIT.fest;ZWEIT.fest=(m,kb)=>{const a=ART[m.act];return a?a.fest(m,kb):f0(m,kb)};
  const h0=hitMon;hitMon=function(p,m,base,o){if(!AN()||!p||m.act==='die')return h0(p,m,base,o);const a=ART[m.act];if(a){if(m.nt>Wv.frame)return 0;if(a.treffer)base=a.treffer(p,m,base,o||{})}for(const f of TREFF)base=f(p,m,base,o||{});return h0(p,m,base,o)};
  const k0=killMon;killMon=function(p,m){const V=Wv;if(!AN()||MT[m.t].boss||m.act==='die')return k0(p,m);if(skelWill(V,m)){zerfalle(m);return}
   if(m.act==='haufen'){const r=k0(p,m);if(m.act==='die'){m.at=24;ev({k:'puff',x:m.x,y:m.y-8,c:'#e8eef0',n:18})}return r}
   if(impWill(V,m)){const T=MT[m.t],t=T.tod;T.tod=false;let r;try{r=k0(p,m)}finally{T.tod=t}if(m.act==='die'){m.at=24;gluehe(m)}return r}return k0(p,m)};
  // Abgetauchte sind kein Ziel
  const n0=nearestMon;nearestMon=function(p,r,ex){if(AN()&&Wv.M.some(unter)){ex=new Set(ex||[]);for(const m of Wv.M)if(unter(m))ex.add(m)}return n0(p,r,ex)};
  const u0=updMons;updMons=function(){u0();const V=Wv;if(AN())for(const m of V.M){const a=ART[m.act];if(!a)continue;if(m.at>900){frei1(m);continue}a.tu(m,MT[m.t],V);m.x=clamp(m.x,ARENA.x0-8,ARENA.x1+8);m.y=clamp(m.y,ARENA.y0,ARENA.y1)}};   // 900: niemand haengt fest, jede Welle endet
  const w0=updWProj;updWProj=function(){const V=Wv;if(AN()&&V.rgW===V.wave&&V.rgT<=1&&zahl(V)>=2)V.rgT=2;w0();if(AN())nach(V)};
  const d0=drawMon;drawMon=function(m){const a=ART[m.act];if(!a||!AN())return d0(m);a.mal(m,MT[m.t],d0)};
  const p0=monPose;monPose=function(m,T){const a=ART[m.act];return a?a.pose(m,T):p0(m,T)};
  const z0=drawWProj;drawWProj=function(p){const a=A[p.t];if(!a)return z0(p);if(a.oben)a.oben(p,p.age-p.r)};
  const a0=arenaFX;arenaFX=function(){a0();if(scene==='waves'&&AN())for(const p of Wv.proj){const a=A[p.t];if(a&&a.boden)a.boden(p,p.age-p.r)}}}
 function nach(V){let n=0;for(const p of V.proj.slice()){const a=A[p.t];if(!a||p.dead)continue;n=1;const k=p.age-p.r;if(a.weg&&a.weg(p)){p.dead=true;continue}if(a.vor)a.vor(p,k);if(k>=0&&a.tu)a.tu(p,k);if(k>=a.dauer)p.dead=true}
  if(n)V.proj=V.proj.filter(p=>!p.dead);for(const L of[V.P,V.M])for(const q of L)if(q){q.wkX=q.x;q.wkY=q.y;q.wkF=V.frame}}

 // ---------------------------------------------------------- NEU in der Pause (RUHE.neues)
 const TAFEL=[['fisch','ABTAUCHEN','Raus aus der Pfuetze, dann schlag zu!','#7fdcff'],['imp','GLUT-TOD','Imps platzen. Trifft auch Gegner!','#ffc850'],['fskel','KNOCHENHAUFEN','Zerschlag ihn, sonst steht er auf.','#bff4ff'],['spinne','SPINNENNETZE','Bremsen dich. Schlag sie kaputt!','#bfe8ff']],TAFELN=[(w,n)=>n===WK.ab[w]?TAFEL[w]:null];
 const hinweise=(w,n)=>TAFELN.map(f=>f(w,n)).filter(Boolean).map(([t,N,d,c])=>({a:'mob',t:MT[t],n:N,d,c}));
 return{WK,ART,A,START,TREFF,TAFELN,AN,zahl,frei,darf,neu,ruhig,frei1,sterne,unter,hinweise}})();
