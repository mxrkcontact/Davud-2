// Fallen Thrones - Wellen: Bodenflaechen (FLUR) und der zweite Angriff der schweren Gegner (ZWEIT)
// Beides sind Geschosse in V.proj: sendWaveSnap schickt davon t,x,y,vx,vy,age,r,col. Online-Gaeste sehen Ansage und Treffer also ohne eigene Nachricht.
// ---------------------------------------------------------- FLUR: eine Form, vier Aufgaben (treffen, zeichnen, Rand, Fluchtrichtung)
// FLUR.F[t]={f:Form,...}. r ist immer die Dauer der Ansage in Bildern. Formen und ihre Masse:
//   kreis vx Radius | ring vx aussen, vy innen | kegel vx Winkel*100, vy Laenge, w halber Winkel | linie vx/vy Strecke, w halbe Breite | bahn vx/vy halbe Breite/Hoehe
// Laengen gelten wie in dist(): die Hoehe zaehlt 1,25-fach, ein Kreis ist also 0,8-mal so hoch wie breit
const FLUR=(()=>{
 const F={},{BY,clipA}=BP.H,wa=a=>Math.atan2(Math.sin(a),Math.cos(a)),ROT='255,48,90',GELB='255,178,40',BLAU='170,228,255';
 function innen(p,q,pad=0){const a=F[p.t],dx=q.x-p.x,dy=(q.y-p.y)*1.25,d=Math.hypot(dx,dy);switch(a.f){
  case'kreis':return d<p.vx+pad;case'ring':return d<p.vx+pad&&d>p.vy-pad;
  case'kegel':return d<p.vy+pad&&(d<6+pad||Math.abs(wa(Math.atan2(dy,dx)-p.vx/100))<a.w+pad/Math.max(20,d));
  case'linie':{const bx=p.vx,by=p.vy*1.25,L=Math.hypot(bx,by)||1,u=(dx*bx+dy*by)/L;return u>-pad&&u<L+pad&&Math.abs(dx*by-dy*bx)/L<a.w+pad}
  case'bahn':return Math.abs(q.x-p.x)<p.vx+pad&&Math.abs(q.y-p.y)<p.vy+pad}return false}
 // Umriss; g 0..1 laesst ihn bis zum Treffer wachsen
 function pfad(p,g=1){const a=F[p.t];switch(a.f){
  case'kreis':ctx.ellipse(p.x,p.y,Math.max(.5,p.vx*g),Math.max(.5,p.vx*g*BY),0,0,7);break;
  case'ring':{const i=p.vy,R=i+(p.vx-i)*g;ctx.ellipse(p.x,p.y,R,R*BY,0,0,Math.PI*2);ctx.moveTo(p.x+i,p.y);ctx.ellipse(p.x,p.y,i,i*BY,0,0,Math.PI*2,true);break}
  case'kegel':{const w=p.vx/100,R=Math.max(1,p.vy*g);ctx.moveTo(p.x,p.y);ctx.ellipse(p.x,p.y,R,R*BY,0,w-a.w,w+a.w);ctx.closePath();break}
  case'linie':{const L=Math.hypot(p.vx,p.vy*1.25)||1,nx=-p.vy*1.25/L*a.w,ny=p.vx/L*a.w*BY,ex=p.x+p.vx*g,ey=p.y+p.vy*g;ctx.moveTo(p.x+nx,p.y+ny);ctx.lineTo(ex+nx,ey+ny);ctx.lineTo(ex-nx,ey-ny);ctx.lineTo(p.x-nx,p.y-ny);ctx.closePath();break}
  case'bahn':{const s=p.col<0?-1:1,b=p.vx*2*g;ctx.rect(s>0?p.x-p.vx:p.x+p.vx-b,p.y-p.vy,b,p.vy*2)}}}
 const farbe=p=>F[p.t].c||ROT;
 // Ansage: dunkler Saum (auch auf hellem Boden lesbar), Rand sofort, die Fuellung waechst bis zum Treffer
 function ansage(p){const q=clamp(p.age/p.r,0,1),b=.5+.5*Math.sin(tick*.35),c=farbe(p);ctx.save();if(F[p.t].f!=='kreis')clipA();ctx.beginPath();pfad(p);ctx.fillStyle=`rgba(${c},${.1+.08*b})`;ctx.fill();
  ctx.strokeStyle='rgba(10,4,8,.5)';ctx.lineWidth=3.4;ctx.stroke();ctx.strokeStyle=`rgba(${c},${.68+.3*b})`;ctx.lineWidth=1.6;ctx.stroke();ctx.beginPath();pfad(p,q);ctx.fillStyle=`rgba(${c},.26)`;ctx.fill();ctx.restore()}
 function rand(p){ctx.save();if(F[p.t].f!=='kreis')clipA();ctx.beginPath();pfad(p);ctx.strokeStyle=`rgba(${farbe(p)},${.5+.25*Math.sin(tick*.35)})`;ctx.lineWidth=1.3;ctx.stroke();ctx.restore()}
 const raender=V=>{for(const p of V.proj)if(F[p.t]&&p.age<p.r)rand(p)};
 // Wohin muss q, um herauszukommen? null = steht sicher
 function flucht(p,q,pad=9){if(!F[p.t]||F[p.t].harmlos||!innen(p,q,pad))return null;const a=F[p.t],dx=q.x-p.x,dy=(q.y-p.y)*1.25,d=Math.hypot(dx,dy)||1,s=v=>v<0?-1:1;switch(a.f){
  case'kreis':return[dx/d||1,dy/d];case'ring':return d<(p.vx+p.vy)/2&&p.vy>14?[-dx/d,-dy/d]:[dx/d,dy/d];
  case'kegel':{const w=p.vx/100,k=s(wa(Math.atan2(dy,dx)-w));return[-Math.sin(w)*k,Math.cos(w)*k]}
  case'linie':{const L=Math.hypot(p.vx,p.vy*1.25)||1,k=s(p.vx*dy-p.vy*1.25*dx);return[-p.vy*1.25/L*k,p.vx/L*k]}
  default:return[0,p.y-ARENA.y0<p.vy+16?1:ARENA.y1-p.y<p.vy+16?-1:s(q.y-p.y)]}}
 // Alle Helden in der Flaeche. boden: Seraphine schwebt darueber
 function helden(p,k=1,boden=true,src=null){for(const q of Wv.P)if(q&&!q.down&&!q.gone&&innen(p,q)){GEFAHR=boden?'gf_feuer':'';hurtP(q,p.dmg*k,src);GEFAHR=''}}
 {const u0=BLICK.ueber;BLICK.ueber=V=>{if(V&&!V.arena)raender(V);u0(V)};
  const d0=RISK.dunkel;RISK.dunkel=()=>{d0();if(Wv&&!Wv.arena&&Wv.ri==='dunkel'&&Wv.phase==='fight')raender(Wv)}}
 return{F,ROT,GELB,BLAU,innen,pfad,ansage,rand,flucht,helden}})();

// ---------------------------------------------------------- ZWEIT: der zweite Angriff
// m.act='zwei' (steht im Schnappschuss), m.at laeuft ab 0. Bis W(m) holt der Gegner aus, dann folgt tat(m,T,k) mit k = Bilder seit dem Ausholen, nach `nach` Bildern ist er wieder frei.
// Waehrend der Ansage bricht ihn ein schwerer Treffer oder Einfrieren ab, danach steht er fest. Danach ist er kurz offen.
const ZWEIT=(()=>{
 const {T0,alive,boom,flame,zapfen,clipA,BY}=BP.H,F=FLUR.F,ZK={kraft:.88,pause:450,streu:140,abstand:75,ab:3};
 Object.assign(F,{gz_sturm:{f:'linie',w:13},gz_faecher:{f:'kegel',w:.56},gz_stampf:{f:'kreis'},gz_spalt:{f:'linie',w:11},gz_brocken:{f:'kreis'},gz_kranz:{f:'ring'},gz_sprung:{f:'kreis'},gz_wurzel:{f:'kreis'}});
 const SP=6.2,FLUG=24,LUFT=17,ang=(m,t)=>Math.atan2((t.y-m.y)*1.25,t.x-m.x);
 function neu(m,t,o){const p=Object.assign({t,x:m.x,y:m.y,vx:0,vy:0,age:0,r:W(m),o:-1,dmg:MT[m.t].dmg*ROLLE.kraft(m)*Z[m.t].d*ZK.kraft,m},o);Wv.proj.push(p);m.zw.push(p);return p}
 // Strecke der Laenge L Richtung a, am Rand der Arena gekuerzt
 function strecke(m,a,L){let x=Math.cos(a)*L,y=Math.sin(a)*L*BY,u=1;if(x>0)u=Math.min(u,(ARENA.x1-m.x)/x);if(x<0)u=Math.min(u,(ARENA.x0-m.x)/x);if(y>0)u=Math.min(u,(ARENA.y1-m.y)/y);if(y<0)u=Math.min(u,(ARENA.y0-m.y)/y);u=clamp(u,.25,1);return{vx:x*u,vy:y*u}}
 const wucht=(m,p,n=4)=>{FLUR.helden(p);for(const t of Wv.tw)if(FLUR.innen(p,t,6))t.hp-=p.dmg;ev({k:'shake',v:n});ev({k:'sfx',s:'heavy'})};
 const staub=(x,y)=>{ev({k:'dust',x,y,d:1});ev({k:'dust',x,y,d:-1})};
 const feuern=(m,f)=>{for(const p of m.zw)if(!p.los&&m.at>=p.r){p.los=1;f(p)}};

 // reich: aus welcher Entfernung, warn: Ansage, d: Schaden gegenueber dem normalen Schlag, nach: Bilder bis er wieder frei ist
 const Z={
  // Haikrieger: rennt die angezeigte Linie entlang
  hai:{reich:[40,165],warn:46,d:1.3,nach:66,an(m,t,d){neu(m,'gz_sturm',Object.assign(strecke(m,ang(m,t),clamp(d+55,115,180)),{hs:[]}))},
   tat(m,T,k){const p=m.zw[0];if(!p)return;const N=Math.ceil(Math.hypot(p.vx,p.vy)/SP);if(k===0){ev({k:'sfx',s:'dash'});ev({k:'sfx',s:'roar',x:m.x,y:m.y})}if(k>=N){if(!p.los){p.los=1;staub(m.x,m.y);m.at=Math.max(m.at,W(m)+30)}return}
    m.x+=p.vx/N;m.y+=p.vy/N;if(k%4===0)ev({k:'dust',x:m.x,y:m.y,d:m.f});
    for(const q of alive())if(!p.hs.includes(q)&&dist(m,q)<T.r+10){p.hs.push(q);hurtP(q,p.dmg,m)}for(const t of Wv.tw)if(!p.hs.includes(t)&&dist(m,t)<T.r+10){p.hs.push(t);t.hp-=p.dmg}},
   pose:(k,u)=>k<0?lp(IDLE,P({lean:.42,hy:5,fa1:-.5,fa2:.1,wa:-.4,ba1:-.8,ba2:-.4,fl1:.8,fl2:-.2,bl1:-.7,bl2:-1.2}),u):k<32?laufend(P({g2:0,lean:.72,hy:3,fa1:1.4,fa2:1.5,wa:1.5,ba1:-.9,ba2:-.5}),k):lp(HIT,IDLE,clamp((k-32)/30,0,1))},
  // Tiefseeritter: breiter Wasserfaecher aus dem Dreizack
  ritter:{reich:[0,74],warn:48,d:1.15,nach:30,an(m,t){neu(m,'gz_faecher',{vx:Math.round(ang(m,t)*100),vy:84})},tat(m){feuern(m,p=>{wucht(m,p);ev({k:'sfx',s:'swing'});ev({k:'puff',x:p.x+Math.cos(p.vx/100)*46,y:p.y+Math.sin(p.vx/100)*36,c:'#9fe8ff',n:22})})},pose:(k,u)=>stoss(k,u)},
  // Magmagolem: stampft, der Boden um ihn birst
  golem:{reich:[0,50],warn:52,d:1.15,nach:34,an(m){neu(m,'gz_stampf',{vx:54})},tat(m){feuern(m,p=>{wucht(m,p,6);staub(p.x,p.y);ev({k:'ring',x:p.x,y:p.y,r:54,c:'#ff8a30'})})},pose:(k,u)=>hieb(k,u)},
  // Obsidianritter: die Axt reisst eine gluehende Spalte auf
  obsidian:{reich:[26,135],warn:50,d:1.15,nach:34,an(m,t,d){neu(m,'gz_spalt',strecke(m,ang(m,t),clamp(d+45,100,160)))},tat(m){feuern(m,p=>{wucht(m,p,5);staub(p.x+p.vx*.5,p.y+p.vy*.5)})},pose:(k,u)=>hieb(k,u)},
  // Yeti: hebt einen Eisbrocken und wirft ihn auf die Stelle
  yeti:{reich:[42,185],warn:62,d:1.15,nach:24,an(m,t){neu(m,'gz_brocken',{x:t.x,y:t.y,vx:29,vy:m.x-t.x,col:m.y-t.y||.1})},tat(m){feuern(m,p=>{wucht(m,p,5);staub(p.x,p.y);ev({k:'puff',x:p.x,y:p.y-8,c:'#dff6ff',n:20});ev({k:'sfx',s:'freeze'})})},
   pose:(k,u)=>{const w=clamp((k+FLUG+14)/14,0,1);return k<-FLUG?lp(IDLE,P({g2:0,lean:-.22,fa1:2.9,fa2:3.1,wa:-2.6,ba1:2.7,ba2:3.0,hy:1}),clamp(u*2.2,0,1)):lp(P({g2:0,lean:.4,fa1:1.2,fa2:1.2,wa:-2.2,ba1:1.2,ba2:1.2,hy:3}),IDLE,clamp((k+FLUG-8)/22,0,1)*w)}},
  // Eisritter: ein Kranz aus Zapfen, dicht an ihm ist es sicher
  eisritter:{reich:[0,66],warn:54,d:1.15,nach:34,an(m){neu(m,'gz_kranz',{vx:70,vy:30})},tat(m){feuern(m,p=>{wucht(m,p);ev({k:'sfx',s:'freeze'})})},pose:(k,u)=>k<0?lp(IDLE,P({lean:.12,fa1:2.6,fa2:2.2,wa:.05,ba1:.7,ba2:1.2}),u):lp(P({lean:.35,hy:7,fa1:.9,fa2:.6,wa:.05,fl1:1.1,fl2:-.5,bl1:-.4,bl2:-1.5}),IDLE,clamp((k-12)/20,0,1))},
  // Werwolf: duckt sich und springt auf den Kreis
  werwolf:{reich:[38,150],warn:40,d:1.25,nach:46,plus:LUFT,an(m,t){const s=strecke(m,ang(m,t),Math.min(150,dist(m,t)));neu(m,'gz_sprung',{x:m.x+s.vx,y:m.y+s.vy,vx:27,r:W(m)+LUFT,ax:m.x,ay:m.y})},
   tat(m,T,k){const p=m.zw[0];if(!p)return;if(k===0)ev({k:'sfx',s:'roar',x:m.x,y:m.y});if(k<=LUFT){m.x=lerp(p.ax,p.x,k/LUFT);m.y=lerp(p.ay,p.y,k/LUFT)}feuern(m,p=>{FLUR.helden(p,1,false,m);for(const t of Wv.tw)if(dist(p,t)<p.vx+6)t.hp-=p.dmg;staub(p.x,p.y);ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'})})},
   pose:(k,u)=>k<0?lp(IDLE,P({g2:0,lean:.62,hy:9,fa1:-.5,fa2:-.1,wa:.5,ba1:-.8,ba2:-.3,fl1:1.4,fl2:-.5,bl1:-.2,bl2:-1.6}),u):k<LUFT?P({g2:0,lean:.5,fa1:2.4,fa2:2.2,wa:1.8,ba1:2.1,ba2:2,fl1:.4,fl2:-.6,bl1:-.9,bl2:-1.4}):lp(P({g2:0,lean:.62,hy:8,fa1:.9,fa2:.7,wa:1,ba1:.6,ba2:.6,fl1:1.2,fl2:-.4,bl1:-.4,bl2:-1.5}),IDLE,clamp((k-LUFT-6)/22,0,1))},
  // Baumwaechter: Wurzeln brechen eine nach der anderen auf den Helden zu
  baumwaechter:{reich:[24,150],warn:48,d:1.1,nach:70,an(m,t){const a=ang(m,t);for(let i=0;i<4;i++){const R=32+i*33,x=m.x+Math.cos(a)*R,y=m.y+Math.sin(a)*R*BY;if(i&&(x<ARENA.x0||x>ARENA.x1||y<ARENA.y0||y>ARENA.y1))break;neu(m,'gz_wurzel',{x,y,vx:18,r:W(m)+i*11})}},
   tat(m){feuern(m,p=>{wucht(m,p,3);ev({k:'puff',x:p.x,y:p.y-5,c:'#7a5a30',n:9})})},pose:(k,u)=>k<40?hieb(Math.min(k,4),u):hieb(k-36,u)}};
 const hieb=(k,u)=>k<0?lp(IDLE,P({lean:-.28,fa1:2.8,fa2:3.2,wa:3.8,ba1:2.6,ba2:3.0,fl1:.7,fl2:-.3}),u):lp(P({lean:.62,hy:7,fa1:1.0,fa2:.9,wa:.7,ba1:.8,ba2:.7,fl1:1.2,fl2:-.1,bl1:-.7,bl2:-1.2}),IDLE,clamp((k-12)/20,0,1));
 const stoss=(k,u)=>k<0?lp(IDLE,P({lean:-.18,fa1:-.7,fa2:1.2,wa:1.57,ba1:.6,ba2:1.4,fl1:.6,bl1:-.6}),u):lp(P({lean:.45,hy:3,fa1:1.55,fa2:1.57,wa:1.57,fl1:1,fl2:.1,bl1:-.8,bl2:-1}),IDLE,clamp((k-12)/18,0,1));
 const laufend=(p,k)=>{const s=Math.sin(k*.75);p.fl1=s*1.1;p.fl2=s*1.1-.5;p.bl1=-s*1.1;p.bl2=-s*1.1-.5;return p};
 // Dauer der Ansage: haengt nur an Sorte und Stufe, der Gast kennt sie also auch
 const W=m=>T0(Z[m.t].warn),ist=m=>m.act==='zwei'&&!!Z[m.t];

 function start(m,T,tgt,d){const z=Z[m.t],V=Wv;if(!z)return false;if(m.zc===undefined)m.zc=60+Math.random()*160|0;if(m.zc>0){m.zc--;return false}
  if(V.wave<ZK.ab||V.phase!=='fight'||tgt.isTw||d<z.reich[0]||d>z.reich[1]||m.spr)return false;
  if(V.M.filter(ist).length>=1+(V.wave>20&&V.wave%5?1:0)+(STARK.team()>2?1:0)||V.frame-(V.zwT??-999)<ZK.abstand)return false;
  V.zwT=V.frame;m.act='zwei';m.at=0;m.mk=0;m.f=tgt.x>m.x?1:-1;m.zw=[];z.an(m,tgt,d);ev({k:'sfx',s:'zweit',x:r1(m.x),y:r1(m.y)});return true}
 const ende=(m,c=1)=>{m.act='walk';m.at=0;m.cd=Math.max(m.cd,34);m.zc=Math.round((ZK.pause+Math.random()*ZK.streu)*[1.25,1,.85][Wv.df??1]*c)};
 function lauf(m,T){const z=Z[m.t];if(!z||!m.zw){ende(m);return}const k=m.at-W(m);if(k>=0)z.tat(m,T,k);if(m.act==='zwei'&&k>=z.nach)ende(m)}
 // Haelt der Gegner stand? (hitMon fragt): im Auftritt der Elite immer, sonst nach dem Ausholen oder gegen leichte Treffer
 const fest=(m,kb)=>m.act==='auf'||ist(m)&&(m.at>=W(m)||!(kb>3));
 // laeuft nach updWProj: Flaechen folgen ihrem Gegner im Takt, verfallen mit ihm
 const DA={gz_spalt:46,gz_sturm:26};
 function nach(){const V=Wv;if(!V||V.arena)return;for(const m of V.M)if(m.act==='zwei'&&m.frz>0){ende(m,.7);ev({k:'num',x:m.x,y:m.y-MT[m.t].h-8,v:'UNTERBROCHEN',c:'#a8dcff'})}
  let n=0;for(const p of V.proj){if(!p.t.startsWith('gz_'))continue;n=1;if(!p.los){if(p.m&&ist(p.m)&&p.m.zw.includes(p)&&V.M.includes(p.m))p.age=p.m.at;else p.dead=true}
   else{const k=p.age-p.r;if(p.t==='gz_spalt'&&k>0&&k<40&&k%14===0)FLUR.helden(p,.3);if(k>(DA[p.t]||26)+(p.t==='gz_sturm'?30:0))p.dead=true}}
  if(n)V.proj=V.proj.filter(p=>!p.dead)}
 {const u0=updWProj;updWProj=function(){u0();nach()}}

 // ---------------------------------------------------------- ZEICHNEN
 const pose=m=>{const w=W(m),k=m.at-w;return Z[m.t].pose(k,ease(clamp(m.at/(w*.6),0,1)))};
 function boden(p){const k=p.age-p.r;if(k<0||p.t==='gz_sturm'&&k<4){FLUR.ansage(p);if(p.t==='gz_sturm'){const q=clamp(p.age/p.r,0,1),L=Math.hypot(p.vx,p.vy)||1,x=p.vx/L,y=p.vy/L;ctx.save();clipA();for(let i=0;i<4;i++){const u=(i/4+tick*.012)%1;poly(ctx,[{x:p.x+p.vx*u-y*6,y:p.y+p.vy*u+x*5},{x:p.x+p.vx*u+x*8,y:p.y+p.vy*u+y*8},{x:p.x+p.vx*u+y*6,y:p.y+p.vy*u-x*5}],`rgba(${FLUR.ROT},${.3+.4*q})`)}ctx.restore()}return}
  ctx.save();switch(p.t){
  case'gz_sturm':ctx.globalAlpha=clamp((50-k)/24,0,1)*.4;clipA();ctx.beginPath();FLUR.pfad(p);ctx.fillStyle='rgba(190,225,240,.4)';ctx.fill();break;
  case'gz_spalt':ctx.globalAlpha=clamp((46-k)/12,0,1);clipA();riss(p,9,'#2a0a04');riss(p,5.5,'#ff5a14');riss(p,2.2,'#ffe08a');break;
  case'gz_stampf':ctx.globalAlpha=clamp((26-k)/14,0,1);for(let i=0;i<9;i++){const a=i*.698+.2,R=p.vx*(.7+(i%3)*.13),q=clamp(k/5,0,1);for(const[w,c]of[[4.4,'#1c0a06'],[2,'#ff7a20']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*8,p.y+Math.sin(a)*8*BY);ctx.lineTo(p.x+Math.cos(a+.16)*R*.55*q,p.y+Math.sin(a+.16)*R*.55*BY*q);ctx.lineTo(p.x+Math.cos(a)*R*q,p.y+Math.sin(a)*R*BY*q);ctx.stroke()}}break;
  case'gz_faecher':{ctx.globalAlpha=clamp((20-k)/14,0,1);const a=p.vx/100,R=p.vy*clamp(.3+k/9,0,1);for(const[f,w,c]of[[1,7,'rgba(60,150,200,.7)'],[.8,5,'rgba(130,215,245,.8)'],[.96,2,'#f0ffff']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(p.x,p.y,R*f,R*f*BY,0,a-F.gz_faecher.w,a+F.gz_faecher.w);ctx.stroke()}break}
  case'gz_brocken':case'gz_sprung':case'gz_wurzel':ctx.globalAlpha=clamp(1-k/24,0,1);ell(ctx,p.x,p.y,p.vx*(.8+k*.015),p.vx*(.8+k*.015)*BY,p.t==='gz_brocken'?'rgba(214,244,255,.55)':p.t==='gz_sprung'?'rgba(120,70,40,.45)':'rgba(50,34,16,.7)')}
  ctx.restore()}
 function riss(p,w,c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(p.x,p.y);for(let i=1;i<=7;i++){const u=i/7,s=(i%2?1:-1)*(i<7?3.4:0),L=Math.hypot(p.vx,p.vy)||1;ctx.lineTo(p.x+p.vx*u-p.vy/L*s,p.y+p.vy*u+p.vx/L*s)}ctx.stroke()}
 const eisblock=(x,y,k,a)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);poly(ctx,[{x:-13,y:-2},{x:-7,y:-13},{x:6,y:-13},{x:13,y:-3},{x:9,y:11},{x:-8,y:11}],'#1d4a68');poly(ctx,[{x:-11.6,y:-2},{x:-6,y:-11.6},{x:5,y:-11.6},{x:11.6,y:-3},{x:8,y:9.6},{x:-7,y:9.6}],'#8ccbe8');poly(ctx,[{x:-11.6,y:-2},{x:-6,y:-11.6},{x:5,y:-11.6},{x:1,y:-2}],'#eafaff');ctx.restore()};
 function oben(p){const k=p.age-p.r;ctx.save();switch(p.t){
  case'gz_brocken':if(k<0){const u=clamp((p.age-12)/20,0,1),hx=p.x+p.vy,hy=p.y+p.col-74;if(k<-FLUG){if(u>0)eisblock(hx,hy+(1-u)*54,.35+.65*u,u*.4)}else{const q=1+k/FLUG;eisblock(lerp(hx,p.x,q),lerp(hy,p.y-10,q)-Math.sin(q*Math.PI)*34,1,.4+q*5)}}
   else{ctx.globalAlpha=clamp(1-k/24,0,1);for(let i=0;i<6;i++){const a=i*1.047+.3,R=14+k*.5;zapfen(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY,16-k*.5)}}break;
  case'gz_spalt':if(k>=0){ctx.globalAlpha=clamp((46-k)/10,0,1);for(let i=1;i<8;i++)flame(p.x+p.vx*i/8,p.y+p.vy*i/8+3,(9+i%3*3)*clamp(k/5,0,1),i)}break;
  case'gz_stampf':if(k>=0&&k<22){ctx.globalAlpha=1-k/22;for(let i=0;i<8;i++){const a=i*.785,R=20+k*1.5,h=Math.sin(Math.min(1,k/18)*Math.PI)*20;circ(ctx,p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*BY-h,3.4-i%3*.7,i%2?'#3a2018':'#ff8a30')}}break;
  case'gz_kranz':if(k>=0){ctx.globalAlpha=clamp((26-k)/10,0,1);for(const[R,n]of[[p.vy+9,11],[(p.vx+p.vy)/2+4,15],[p.vx-5,19]])for(let i=0;i<n;i++){const a=i/n*6.283+R,x=p.x+Math.cos(a)*R,y=p.y+Math.sin(a)*R*BY;if(y>ARENA.y0-6&&y<ARENA.y1+8&&x>ARENA.x0-10&&x<ARENA.x1+10)zapfen(x,y+2,(13+i%3*4)*clamp(k/4,.2,1))}}break;
  case'gz_wurzel':if(k>=0){ctx.globalAlpha=clamp((26-k)/9,0,1);const h=clamp(k/4,0,1)*clamp((34-k)/18,0,1);for(const[d,H2,b]of[[-9,20,5],[0,32,-6],[9,23,4],[4,16,9]])for(const[w,c]of[[5.4,'#140c04'],[3.2,'#6a4a28'],[1.2,'#9a7a44']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x+d,p.y+3);ctx.quadraticCurveTo(p.x+d-b,p.y-H2*h*.5,p.x+d+b,p.y-H2*h);ctx.stroke()}}break;
  case'gz_sprung':if(k<0&&k>-LUFT){const u=1+k/LUFT;ell(ctx,p.x,p.y,10+8*u,(10+8*u)*.4,`rgba(0,0,0,${.2+.3*u})`)}else if(k>=0&&k<16){ctx.globalAlpha=1-k/16;ctx.strokeStyle='#ffe8c0';ctx.lineWidth=2;for(const s of[-6,0,6]){ctx.beginPath();ctx.moveTo(p.x+s-9,p.y-26);ctx.quadraticCurveTo(p.x+s+4,p.y-14,p.x+s-2,p.y+3);ctx.stroke()}}}
  ctx.restore()}
 {const w0=drawWProj;drawWProj=function(p){p.t.startsWith('gz_')?oben(p):w0(p)};
  const a0=arenaFX;arenaFX=function(){a0();if(scene==='waves'&&Wv&&!Wv.arena)for(const p of Wv.proj)if(p.t.startsWith('gz_'))boden(p)};
  const p0=monPose;monPose=function(m,T){return m.act==='zwei'&&Z[m.t]?pose(m):m.act==='auf'?lp(IDLE,ROAR,ease(clamp(m.at/10,0,1))*clamp((46-m.at)/8,0,1)):p0(m,T)};
  // Werwolf in der Luft, gluehender Saum beim Ausholen, Ausrufezeichen ueber dem Kopf
  const d0=drawMon;drawMon=function(m){if(!ist(m)||Wv.arena)return d0(m);const T=MT[m.t],w=W(m),k=m.at-w;if(k<0)hdGlow(m.x,m.y-T.h*.45,T.h*.62,'255,70,60',.12+.3*clamp(m.at/w,0,1),1);
   const h=m.t==='werwolf'&&k>0&&k<LUFT?Math.sin(k/LUFT*Math.PI)*34:0;ctx.save();ctx.translate(k<0&&k>-14?Math.sin(tick*1.9)*.7:0,-h);try{d0(m)}finally{ctx.restore()}
   if(k<0){const y=m.y-T.h*(m.el?1.2:1)-(m.el||T.ro?30:16),s=tick%14<7?'#ff4058':'#ffffff';ctx.fillStyle='#14040a';ctx.fillRect(m.x-2.6,y-9,5.2,13);ctx.fillStyle=s;ctx.fillRect(m.x-1.5,y-8,3,7);ctx.fillRect(m.x-1.5,y+.4,3,2.6)}}}
 SFXE.zweit=()=>{tone(92,.5,'sawtooth',.06,1.7);tone(138,.45,'square',.022,1.6,.05);noise(.4,.12,380,1.2,0,2.4)};SFXL.zweit=200;
 return{Z,ZK,start,lauf,fest,ist,W}})();
