// Fallen Thrones - Wellen: Gegner im Team (zwei Zusammenspiele je Welt). Braucht gegner_welt.js: dieselben Listen, dieselbe Grenze von zwei Besonderheiten
// Wurf: der Grosse packt einen kleinen Jaeger (m.act='wurf' und 'pack') und wirft ihn auf den roten Kreis. Ein schwerer Treffer vorher, Einfrieren oder viel Schaden laesst ihn ausfallen.
// Schildwall: der Schildtraeger stellt sich fest vor seinen Schuetzen (m.act='wall'). Von hinten oder mit einem schweren Schlag bricht der Wall.
// Wessen Plan platzt, der taumelt (m.act='wank') und ist offen. In Bosswellen gibt es keine Zusammenspiele.
const TEAMK=(()=>{
 const {ART,A,START,TREFF,TAFELN,AN,darf,neu,ruhig,frei1,sterne}=WELTK,{T0,BY}=BP.H;
 const TK={wurf:{ab:8,greif:24,warn:52,flug:20,nach:24,r:27,d:1.3,nah:125,pause:520,aus:.16},wall:{ab:7,dauer:270,nah:78,dreh:.011,vorn:1.2,held:.55,selbst:.75,pause:480},wank:54};
 const PAAR={hai:'aal',golem:'glutbat',yeti:'eiswolf',werwolf:'spinne'},GROSS={};for(const k in PAAR)GROSS[PAAR[k]]=k;
 Object.assign(FLUR.F,{gt_wurf:{f:'kreis'}});
 const da=m=>!!m&&m.act!=='die'&&Wv.M.includes(m),wank=m=>{m.act='wank';m.at=0;m.vx=m.vy=0;ruhig(m)},wurfZeit=()=>TK.wurf.greif+T0(TK.wurf.warn);
 const ausruf=(m,T)=>{const y=m.y-T.h*(m.el?1.2:1)-(m.el||T.ro?30:16),s=tick%14<7?'#ff4058':'#ffffff';ctx.fillStyle='#14040a';ctx.fillRect(m.x-15.6,y-9,5.2,13);ctx.fillStyle=s;ctx.fillRect(m.x-14.5,y-8,3,7);ctx.fillRect(m.x-14.5,y+.4,3,2.6)};

 ART.wank={zaehlt:()=>false,fest:()=>true,tu(m){ruhig(m);if(m.at>=TK.wank)frei1(m)},pose:m=>lp(HIT,IDLE,.3+.22*Math.sin(m.at*.2)),mal(m,T,d0){d0(m);sterne(m,T)}};

 // ---------------------------------------------------------- WURF
 const W=TK.wurf;
 START.push((m,T,z,d)=>{const V=Wv,kl=PAAR[m.t];if(!kl||m.ei===6||V.wave<W.ab||V.wave%5===0||d<58||d>235)return false;
  let k=null,bd=W.nah;for(const o of V.M)if(o.t===kl&&o.act==='walk'&&!o.spr&&!(o.frz>0)&&o.ei!==6){const e=dist(o,m);if(e<bd){bd=e;k=o}}if(!k||!darf(V,m,W.pause,'gtT'))return false;
  m.act='wurf';m.at=0;m.tk=k;m.tp=null;m.bx=m.x;m.by=m.y;m.h0=m.hp;ruhig(m);k.act='pack';k.at=0;k.tr=m;k.px=k.x;k.py=k.y;k.vx=k.vy=0;ruhig(k);ev({k:'sfx',s:'zweit',x:r1(m.x),y:r1(m.y)});return true});
 ART.wurf={zaehlt:m=>m.at<wurfZeit()+W.flug,fest:(m,kb)=>m.at>=wurfZeit()||!(kb>3),
  tu(m,T,V){ruhig(m);const tw=wurfZeit(),k=m.tk;if(m.at<tw&&(m.frz>0||m.h0-m.hp>m.maxhp*W.aus||!da(k)||k.act!=='pack')){wank(m);return}
   m.x=m.bx;m.y=m.by;if(m.at>=W.greif&&!m.tp){const z=monTarget(m)||m;m.f=z.x>m.x?1:-1;m.tp=neu('gt_wurf',{x:r1(clamp(z.x,ARENA.x0+10,ARENA.x1-10)),y:r1(clamp(z.y,ARENA.y0+6,ARENA.y1-6)),vx:W.r,r:T0(W.warn)+W.flug,dmg:MT[k.t].dmg*ROLLE.kraft(k)*W.d,m:k})}
   if(m.at>=tw&&!m.los){m.los=1;ev({k:'sfx',s:'dash'});ev({k:'dust',x:m.x,y:m.y,d:-m.f})}if(m.at>=tw+W.nach){m.los=0;m.tk=m.tp=null;frei1(m);m.cd=Math.max(m.cd,40)}},
  pose(m){const k=m.at-wurfZeit(),hoch=P({g2:0,lean:-.2,fa1:2.9,fa2:3.1,wa:-2.6,ba1:2.7,ba2:3,hy:1});return m.at<W.greif?lp(P({g2:0,lean:.5,hy:6,fa1:.9,fa2:.8,wa:.4,ba1:.9,ba2:.8}),hoch,ease(m.at/W.greif)):k<-6?hoch:k<0?lp(hoch,P({g2:0,lean:-.42,fa1:3.1,fa2:3.4,wa:-2.8,ba1:2.9,ba2:3.3,hy:3}),(k+6)/6):lp(P({g2:0,lean:.5,fa1:1.2,fa2:1.2,wa:-2,ba1:1.2,ba2:1.2,hy:4}),IDLE,clamp((k-8)/16,0,1))},
  mal(m,T,d0){const v=m.at<wurfZeit();if(v)hdGlow(m.x,m.y-T.h*.5,T.h*.6,'255,70,60',.12+.28*m.at/wurfZeit(),1);d0(m);if(v)ausruf(m,T)}};
 // Der Gepackte: hinauf, oben zappeln, fliegen. Hoehe haengt nur an m.at, der Gast sieht also dasselbe
 const hoehe=m=>{const H=MT[GROSS[m.t]].h*1.02,tw=wurfZeit(),u=(m.at-tw)/W.flug;return m.at<W.greif?H*ease(m.at/W.greif):u<0?H+Math.sin(m.at*.5)*1.4:H*(1-u)+Math.sin(clamp(u,0,1)*Math.PI)*24};
 ART.pack={zaehlt:()=>false,fest:()=>true,
  tu(m,T,V){ruhig(m);m.vx=m.vy=0;m.frz=0;const b=m.tr,tw=wurfZeit();if(m.at<tw){if(!da(b)||b.act!=='wurf'){if(da(b)&&b.act==='hit')wank(b);wank(m);m.tr=null;ev({k:'num',x:m.x,y:m.y-30,v:'UNTERBROCHEN',c:'#a8dcff'});ev({k:'sfx',s:'block'});return}
    m.at=b.at;m.f=b.f;const u=ease(clamp(m.at/W.greif,0,1));m.x=lerp(m.px,b.bx,u);m.y=lerp(m.py,b.by+.5,u);m.wx=m.x;m.wy=m.y;m.tp=b.tp;return}
   const p=m.tp,u=clamp((m.at-tw)/W.flug,0,1);if(!p){frei1(m);return}m.x=lerp(m.wx,p.x,u);m.y=lerp(m.wy,p.y,u);if(u>=1){m.tr=m.tp=null;frei1(m);m.cd=44}},
  pose:(m,T)=>poseOf({act:'walk',at:m.at*2,ground:true}),
  mal(m,T,d0){const h=hoehe(m),u=clamp((m.at-wurfZeit())/W.flug,0,1);ell(ctx,m.x,m.y+1,T.r+2,3.4,'rgba(0,0,0,.3)');ctx.save();ctx.translate(m.x,m.y-h-T.h*.4);if(u>0)ctx.rotate(m.f*u*6.283);else ctx.rotate(Math.sin(m.at*.6)*.12);ctx.translate(-m.x,-(m.y-T.h*.4));const f0=FARB.merkmal;FARB.merkmal=()=>'';try{d0(m)}finally{FARB.merkmal=f0;ctx.restore()}}};   // ohne Rollenring und Zeichen, sonst kreisen sie im Flug mit
 A.gt_wurf={dauer:20,zaehlt:()=>false,vor:p=>{if(p.m&&p.m.act==='pack')p.age=Math.max(1,p.m.at-W.greif)},weg:p=>p.age<p.r&&!(da(p.m)&&p.m.act==='pack'),
  tu(p,k){if(k===0){FLUR.helden(p,1,false,p.m);for(const t of Wv.tw)if(FLUR.innen(p,t,6))t.hp-=p.dmg;ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1});ev({k:'ring',x:p.x,y:p.y,r:p.vx+6,c:'#ffe8c0'});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'})}},
  boden(p,k){if(k<0)FLUR.ansage(p);else{ctx.save();ctx.globalAlpha=1-k/21;ell(ctx,p.x,p.y,p.vx*(.8+k*.015),p.vx*(.8+k*.015)*BY,'rgba(110,80,50,.45)');ctx.restore()}}};

 // ---------------------------------------------------------- SCHILDWALL. Die Richtung m.wr dreht langsam mit: wer herumlaeuft, kommt dahinter
 const S=TK.wall,wa=a=>Math.atan2(Math.sin(a),Math.cos(a)),zu=(a,b)=>Math.atan2((b.y-a.y)*1.25,b.x-a.x);
 START.push((m,T,z,d)=>{const V=Wv,s=m.wa;if(T.ro!=='schild'||m.ei===6||V.wave<S.ab||V.wave%5===0||d<44||d>240||!da(s)||MT[s.t].ro!=='schuss'||ART[s.act]||dist(m,s)>S.nah||V.M.some(o=>o.act==='wall')||!darf(V,m,S.pause,'gtT'))return false;
  m.act='wall';m.at=0;m.wd=s;m.wr=zu(s,z);ruhig(m);m.tp=neu('gt_wall',{x:r1(m.x),y:r1(m.y),vx:Math.round(m.wr*100),r:18,o:-2,m});ev({k:'sfx',s:'block'});return true});
 ART.wall={zaehlt:()=>true,fest:()=>true,
  tu(m,T,V){ruhig(m);m.vx=m.vy=0;const s=m.wd,p=m.tp;if(m.frz>0){brich(m);return}if(!da(s)||m.at>=S.dauer){m.wd=m.tp=null;frei1(m);return}
   const z=monTarget(s);if(z){const a=wa(zu(s,z)-m.wr);m.wr=wa(m.wr+clamp(a,-S.dreh,S.dreh))}
   const x=clamp(s.x+Math.cos(m.wr)*23,ARENA.x0,ARENA.x1),y=clamp(s.y+Math.sin(m.wr)*23*BY,ARENA.y0,ARENA.y1),dx=x-m.x,dy=y-m.y,L=Math.hypot(dx,dy);if(L>1){const v=Math.min(1.7,L);m.x+=dx/L*v;m.y+=dy/L*v}
   m.f=Math.cos(m.wr)>=0?1:-1;p.x=r1(m.x);p.y=r1(m.y);p.vx=Math.round(m.wr*100)},
  pose:m=>lp(IDLE,P({lean:.26,hy:6,fa1:.9,fa2:1.5,wa:1.2,ba1:1.3,ba2:1.5,fl1:1,fl2:-.1,bl1:-.7,bl2:-1.1}),ease(clamp(m.at/14,0,1))),mal(m,T,d0){d0(m)}};
 function brich(m){wank(m);m.wd=m.tp=null;ev({k:'num',x:m.x,y:m.y-MT[m.t].h-12,v:'WALL BRICHT',c:ROLC.schild});ev({k:'ring',x:m.x,y:m.y,r:34,c:ROLC.schild});ev({k:'puff',x:m.x,y:m.y-18,c:ROLC.schild,n:22});ev({k:'shake',v:3});ev({k:'sfx',s:'block'})}
 // Jeder Treffer auf Schildtraeger oder Schuetzling: von vorn gedaempft, von hinten oder schwer bricht der Wall
 TREFF.push((p,m,base,o)=>{const T=MT[m.t];if(m.act!=='wall'&&T.ro!=='schuss')return base;const g=m.act==='wall'?m:Wv.M.find(q=>q.act==='wall'&&q.wd===m);if(!g)return base;
  const vorn=Math.abs(wa(zu(g,{x:o.sx??p.x,y:o.sy??p.y})-g.wr))<S.vorn;if(o.kb>3||!vorn&&g===m&&!o.chain){brich(g);return base}
  if(!vorn)return base;if(Math.random()<.5)ev({k:'spark',x:g.x+Math.cos(g.wr)*14,y:g.y-24,c:'#8ac4ff'});return base*(g===m?S.selbst:S.held)});
 A.gt_wall={dauer:1e6,zaehlt:()=>false,weg:p=>!(da(p.m)&&p.m.act==='wall'&&p.m.tp===p),
  boden(p){const a=p.vx/100,u=clamp(p.age/p.r,0,1);ctx.save();ctx.globalAlpha=u;ctx.beginPath();ctx.moveTo(p.x-Math.cos(a)*10,p.y-Math.sin(a)*8);ctx.ellipse(p.x,p.y,25,25*BY,0,a-S.vorn,a+S.vorn);ctx.closePath();ctx.fillStyle='rgba(90,168,255,.2)';ctx.fill();
   for(const[w,c]of[[4.6,'rgba(6,16,34,.65)'],[2.4,'#7dbcff']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(p.x,p.y,25,25*BY,0,a-S.vorn,a+S.vorn);ctx.stroke()}ctx.restore();if(Math.sin(a)<-.15)platten(p,a,u)},
  oben(p){const a=p.vx/100;if(Math.sin(a)>=-.15)platten(p,a,clamp(p.age/p.r,0,1))}};
 // drei durchsichtige Schilde nebeneinander vor dem Traeger, hintere zuerst
 function platten(p,a,u){ctx.save();ctx.lineJoin='round';const L=[-1,0,1].map(i=>{const w=a+i*.8;return[p.x+Math.cos(w)*25,p.y+Math.sin(w)*25*BY,Math.max(.62,Math.abs(Math.sin(w)))]}).sort((x,y)=>x[1]-y[1]);
  for(const[x,y,b]of L){const h=24*u,w=8.5*b,q=k=>[{x:x-w*k,y:y-h*k},{x:x,y:y-h*k-2*u},{x:x+w*k,y:y-h*k},{x:x+w*k,y:y-h*.34},{x,y:y+1-(1-k)*8},{x:x-w*k,y:y-h*.34}];ctx.globalAlpha=.9*u;poly(ctx,q(1.14),'#0b1c34');ctx.globalAlpha=.8*u;poly(ctx,q(1),'#8cc4ff');poly(ctx,q(.78),'#2f6cb4');ctx.globalAlpha=.9*u;Lp(ctx,{x,y:y-h*.82},{x,y:y-h*.25},1.4,'#cfe8ff')}ctx.restore()}

 // ---------------------------------------------------------- NEU in der Pause
 const SCH=['ritter','obsidian','eisritter','baumwaechter'],GR=['hai','golem','yeti','werwolf'];
 TAFELN.push((w,n)=>n===S.ab?[SCH[w],'SCHILDWALL','Geh herum oder schlag schwer zu.',ROLC.schild]:null,(w,n)=>n===W.ab?[GR[w],'WURF','Grosse werfen Kleine. Triff sie hart!','#ff5a6a']:null);
 return{TK,PAAR,wurfZeit,brich}})();
