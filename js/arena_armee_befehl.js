// Fallen Thrones - Spielart WILDE ARMEE: Befehle. Ein grosser Knopf schaltet HALTEN / ANGRIFF, die Fahne stellt den Kreis. Regeln: arena_armee.js
// Fahne antippen: Kreis an den eigenen Fuessen. Fahne ziehen: Kreis dorthin, wo der Finger loslaesst. Eigenes Monster antippen (Handy): wie bei der Kaserne erscheint die Fahne am Kreis und laesst sich ziehen
// Tasten: V schaltet um, C Kreis hierher. Gaeste schicken nur den Wunsch {t:'armee',m,x,y}; WU zeigt ihn, bis der Host ihn bestaetigt
// ART 1 grosser Knopf mit Fahne (gewaehlt), 2 breite Leiste unten in der Mitte (nur zum Vergleich gebaut)
// =====================================================================================
const ARMEEU=(()=>{
 const YS=1.25,TAU=6.2832,ROT='#ff5a4a',GRUEN='#6dffa0';let ART=1;
 const an=()=>ARMEE.an()&&scene==='arena',ich=()=>Wv.P[mySlot()],darf=()=>an()&&Wv.phase==='fight'&&!!ich()&&!ich().gone;
 const UI={zieh:null,halt:null,tap:null,wo:null,sx:0,sy:0,x:0,y:0,ok:false,offen:0,wu:null,seh:-999,drk:-99,tipp:0};
 const B=()=>{const w=UI.wu,b=ARMEE.kreis(mySlot());return w&&tick-w.t<45?Object.assign({},b,w):b};
 // ---------------------------------------------------------- WUNSCH: hier oder beim Host
 function wunsch(m,x,y){if(!darf())return;const s=mySlot();UI.seh=UI.drk=tick;UI.tipp=2;sfx(m?'am_sturm':'am_halt');
  if(ARMEE.gast()){const b={m,t:tick};if(x!=null){const q=ARMEE.stelle(x,y,60);b.x=q[0];b.y=q[1]}UI.wu=b;sendHost(x!=null?{t:'armee',m,x:Math.round(x),y:Math.round(y)}:{t:'armee',m})}
  else ARMEE.befehl(s,m,x,y);say(m?'ARMEE GREIFT AN':x!=null?'ARMEE SAMMELT SICH HIER':'ARMEE HAELT DEN KREIS')}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='armee'){if(ARMEE.an())ARMEE.befehl(slot,d.m?1:0,d.x,d.y);return}h0(slot,d)}}
 const um=()=>wunsch(B().m?0:1),hier=()=>{const p=ich();if(p)wunsch(0,p.x,p.y)};
 // ---------------------------------------------------------- KNOEPFE. Rechts ueber den Angriffsknoepfen, mit dem Daumen zu erreichen
 const re=()=>W+OX,LEISTE=()=>[W/2-108,H-(TOUCH.on?34:76),216,26];
 const G1=()=>TOUCH.on?{x:re()-KNOPFX()-32,y:97,r:23}:{x:re()-34,y:H-40,r:23},F1=()=>TOUCH.on?{x:re()-KNOPFX()-104,y:140,r:17}:{x:re()-84,y:H-34,r:17};
 const in_=(q,k)=>Math.hypot(q.x-k.x,q.y-k.y)<k.r+5;
 function auf(q){if(!darf())return null;if(ART===2){const[x,y,w,h]=LEISTE();if(q.x<x-3||q.x>x+w+3||q.y<y-4||q.y>y+h+4)return null;return['fahne','halt','los'][clamp((q.x-x)/w*3|0,0,2)]}return in_(q,G1())?'um':in_(q,F1())?'fahne':null}
 const druck=k=>k==='um'?um():k==='halt'?wunsch(0):k==='los'?wunsch(1):hier();
 const bild=(x,y)=>{if(!A3D.on)return null;const q=A3D.toScreen(x,y);return q&&q.s>0?q:null};
 // Fahne am Kreis (nach Antippen eines eigenen Monsters)
 const fahne=()=>{if(!UI.offen||!darf())return null;const b=B(),q=bild(b.x,b.y);return{x:clamp(q?q.x:W/2,-OX+20,re()-20),y:clamp(q?q.y:H/2,60,H-20)}};
 function meins(q){let b=null,bd=1;const s=mySlot();for(const m of Wv.al)if(ARMEE.lebt(m)&&m.her===s){const p=A3D.on&&A3D.toScreen(m.x,m.y,(m.z||0)+14);if(!p||!(p.s>0))continue;const d=Math.hypot(q.x-p.x,(q.y-p.y)*.8)/Math.max(11,15*p.s);if(d<bd){bd=d;b=m}}return b}
 // Boden unter dem Finger. Ueber dem Horizont oder ausserhalb gilt die naechste erreichbare Stelle
 function ziehe(){const b=BAU.boden(UI.sx,UI.sy),M=K3D.M;UI.ok=!!b;if(b){const q=ARMEE.stelle(clamp(b[0],8,M.w-8),clamp(b[1],8,M.h-8),70);UI.x=q[0];UI.y=q[1]}}
 function runter(q,p,finger){if(!darf())return false;const k=auf(q),f=fahne();
  if(k||f&&Math.hypot(q.x-f.x,q.y-f.y)<18){UI.halt=p;UI.wo=k;if(!k||k==='fahne'){UI.zieh=p;UI.sx=UI.x0=q.x;UI.sy=UI.y0=q.y;UI.weit=!k;if(!k)ziehe()}else{UI.zieh=null;druck(k)}return true}
  UI.tap=finger&&!Object.values(TOUCH.btn).includes(p)&&meins(q)?{p,x:q.x,y:q.y,t:tick}:null;return false}
 function weiter(q,p){if(UI.zieh===p){UI.sx=q.x;UI.sy=q.y;if(Math.hypot(q.x-UI.x0,q.y-UI.y0)>16)UI.weit=true;if(UI.weit)ziehe()}else if(UI.tap&&UI.tap.p===p&&Math.hypot(q.x-UI.tap.x,q.y-UI.tap.y)>7)UI.tap=null}
 function hoch(p,ab){if(UI.zieh===p){if(!ab){if(!UI.weit)hier();else if(UI.wo==='fahne'&&auf({x:UI.sx,y:UI.sy})==='fahne');else if(UI.ok)wunsch(0,UI.x,UI.y);else sfx('block')}UI.zieh=null;UI.offen=0}
  if(UI.tap&&UI.tap.p===p){if(!ab&&tick-UI.tap.t<18&&darf()){UI.offen=UI.offen?0:tick;UI.seh=tick;sfx('tick')}UI.tap=null}if(UI.halt===p)UI.halt=null}
 if(typeof cv!=='undefined'&&cv&&cv.addEventListener){
  cv.addEventListener('pointerdown',e=>{if(!an()||e.pointerType!=='touch'&&e.button)return;if(runter(cpos(e),e.pointerId,e.pointerType==='touch'))mouse.click=false});
  cv.addEventListener('pointermove',e=>{if(UI.zieh!=null||UI.tap)weiter(cpos(e),e.pointerId)});
  cv.addEventListener('pointerup',e=>hoch(e.pointerId));cv.addEventListener('pointercancel',e=>hoch(e.pointerId,1))}
 {const e0=arEvoHit;arEvoHit=function(q){if(e0(q))return true;if(!q||!an())return false;if(auf(q))return true;const f=fahne();return!!f&&Math.hypot(q.x-f.x,q.y-f.y)<18||!TOUCH.on&&UI.zieh!=null}}
 {const s0=stepArena;stepArena=function(){if(an()){if(darf()){if(pressed.has('KeyV'))um();else if(pressed.has('KeyC'))hier();if(UI.offen&&tick-UI.offen>360&&UI.zieh==null)UI.offen=0;if(!UI.tipp&&tick%20===0&&ARMEE.meine(mySlot()).length){UI.tipp=1;UI.seh=tick;UI.tt=tick}}else{UI.zieh=null;UI.offen=0}}s0()}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);Object.assign(UI,{zieh:null,halt:null,tap:null,offen:0,wu:null,seh:-999,drk:-99,tipp:0,tt:-999});return r}}
 // ---------------------------------------------------------- ZEICHNEN
 const schwert=(r,c)=>{for(const s of[-1,1]){ctx.save();ctx.rotate(s*.78);ctx.fillStyle='#02101c';ctx.fillRect(-r*.17,-r*.95,r*.34,r*1.75);ctx.fillStyle='#f0f6fa';ctx.fillRect(-r*.09,-r*.87,r*.18,r*1.2);ctx.fillStyle=c;ctx.fillRect(-r*.34,r*.3,r*.68,r*.17);ctx.fillRect(-r*.08,r*.45,r*.16,r*.32);ctx.restore()}};
 const schildB=(r,c)=>{for(const[k,f]of[[1,'#02101c'],[.86,'#f0f6fa'],[.68,c]]){const w=r*.72*k,h=r*.9*k;ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(-w,-h*.8);ctx.lineTo(0,-h);ctx.lineTo(w,-h*.8);ctx.lineTo(w,h*.1);ctx.quadraticCurveTo(w*.8,h*.7,0,h);ctx.quadraticCurveTo(-w*.8,h*.7,-w,h*.1);ctx.closePath();ctx.fill()}};
 const fahneB=(r,c)=>{ctx.fillStyle='#02101c';ctx.fillRect(-r*.52,-r*.95,r*.3,r*1.9);ctx.fillStyle='#f0e0b0';ctx.fillRect(-r*.45,-r*.88,r*.16,r*1.76);for(const[k,f]of[[1.2,'#02101c'],[1,c]]){ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(-r*.3,-r*.4-r*.46*k);ctx.lineTo(r*.68*k,-r*.4);ctx.lineTo(-r*.3,-r*.4+r*.46*k);ctx.closePath();ctx.fill()}};
 const nimm=(x,y,f,...a)=>{ctx.save();ctx.translate(x,y);f(...a);ctx.restore()};
 function rund(k,c,fn,t,taste){const u=clamp((tick-UI.drk)/10,0,1),r=k.r*(1+.12*(1-u)*(k.r>20?1:0));circ(ctx,k.x,k.y,r+2,'rgba(2,16,28,.85)');circ(ctx,k.x,k.y,r,c);circ(ctx,k.x,k.y,r-2.4,'rgba(12,26,38,.94)');nimm(k.x,k.y-(t?3:0),fn,k.r*.62,c);if(t)txt(t,k.x,k.y+k.r-9.5,6,'#ffffff','center','#02101c');if(taste&&!TOUCH.on)txt(taste,k.x,k.y+k.r+4,6,'#c8d8e0','center')}
 function male(V){if(!darf())return;const b=B(),n=ARMEE.meine(mySlot()).length,c=b.m?ROT:GRUEN;ctx.save();if(!n&&UI.zieh==null)ctx.globalAlpha*=.5;
  if(ART===2){const[x,y,w,h]=LEISTE(),T=[['HIER',fahneB,'#ffe9a0',0],['HALTEN',schildB,GRUEN,!b.m],['ANGRIFF',schwert,ROT,b.m]];HUDK.platte(x-2,y-2,w+4,h+4,{f:'#0f1a26',r:9,a:.92});T.forEach(([t,fn,f,j],i)=>{const X=x+i*w/3;if(j){ctx.fillStyle=f;HUDK.pfad(X+1,y,w/3-2,h,7);ctx.fill();ctx.fillStyle='rgba(8,20,30,.86)';HUDK.pfad(X+2.5,y+1.5,w/3-5,h-3,6);ctx.fill()}nimm(X+12,y+h/2,fn,8,f);txt(t,X+22,y+h/2-3,6,j?'#ffffff':'#a8bcc8','left')})}
  else{rund(G1(),c,b.m?schwert:schildB,b.m?'ANGRIFF':'HALTEN','V');txt('ARMEE',G1().x,G1().y-G1().r-9,6,'#ffffff','center','#02101c');const f=F1();if(UI.zieh==null||UI.wo!=='fahne'||!UI.weit)rund(f,'#ffe9a0',fahneB,'','C');if(n){const g=G1();circ(ctx,g.x+g.r*.78,g.y-g.r*.74,8,'#02101c');circ(ctx,g.x+g.r*.78,g.y-g.r*.74,6.8,TCOL[ich().team]);txt(String(n),g.x+g.r*.78,g.y-g.r*.74-3.5,7,'#ffffff','center')}}
  ctx.restore();
  const f=UI.zieh!=null&&UI.weit?{x:UI.sx,y:UI.sy}:fahne();if(f){const C=UI.zieh!=null&&!UI.ok?ROT:GRUEN;circ(ctx,f.x,f.y,12.5,'#02101c');circ(ctx,f.x,f.y,11,C);circ(ctx,f.x,f.y,9,'#15302a');nimm(f.x,f.y,fahneB,7,C);if(UI.zieh==null)txt('FAHNE ZIEHEN',f.x,f.y+15,6,'#ffe9a0','center','#02101c')}
  if(UI.tipp===1&&tick-UI.tt<420){const t=TOUCH.on?'FAHNE: HIER SAMMELN   GROSSER KNOPF: ANGRIFF':'C: HIER SAMMELN   V: ANGRIFF',w=t.length*6.1+16;HUDK.platte(W/2-w/2,H-(TOUCH.on?30:64),w,14,{f:'#0f1a26',r:7,rand:'#ffe9a0',a:.92});txt(t,W/2,H-(TOUCH.on?26:60),6,'#ffe9a0','center')}}
 // ---------------------------------------------------------- KREIS AM BODEN (3D): Ring und weicher Innensaum, folgt der Hoehe. Hell beim Ziehen und kurz nach einem Befehl, sonst blass. Bei ANGRIFF weg
 const NS=60;
 function netz(R){const T=R.K.T,g=new T.BufferGeometry(),p=[],c=[],ix=[];for(let i=0;i<=NS;i++)for(let j=0;j<5;j++){p.push(0,0,0);c.push(1,1,1,[0,.95,.95,.2,0][j])}for(let i=0;i<NS;i++)for(let j=0;j<4;j++){const a=i*5+j,b=a+5;ix.push(a,b,a+1,b,b+1,a+1)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4));g.setIndex(ix);const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending}),n=new T.Mesh(g,m);n.renderOrder=3;n.frustumCulled=false;n.visible=false;R.mats.push(m);R.g.add(n);R.kr={n,m,g,k:''}}
 function lebe(R,V){const X=R.kr;if(!X)return;const b=darf()?B():null,z=UI.zieh!=null&&UI.weit;if(!b||!z&&(b.m||!ARMEE.meine(mySlot()).length&&tick-UI.seh>200)){X.n.visible=false;return}const x=z?UI.x:b.x,y=z?UI.y:b.y,r=b.r,k=Math.round(x)+','+Math.round(y)+','+Math.round(r);
  if(k!==X.k){X.k=k;const a=X.g.attributes.position,A=a.array,M=K3D.M;let q=0;for(let i=0;i<=NS;i++){const w=i/NS*TAU;for(const e of[r+2.4,r+.8,r-1.2,r-2.6,r*.6]){const u=x+Math.cos(w)*e,v=y+Math.sin(w)*e/YS;A[q++]=u;A[q++]=K3D.hAt(clamp(u,1,M.w-1),clamp(v,1,M.h-1))+1.3;A[q++]=v*YS}}a.needsUpdate=true}
  const hell=z||UI.offen||tick-UI.seh<150;X.m.color.set(z&&!UI.ok?ROT:GRUEN);X.m.opacity=hell?.85+.15*Math.sin(tick*.12):.38;X.n.visible=true}
 return{UI,an,auf,wunsch,um,hier,runter,weiter,hoch,male,netz,lebe,kreis:B,schwert,schildB,fahneB,art:n=>{if(n)ART=n;return ART}}})();
