// Fallen Thrones - 3D-Karten im 3 gegen 3: Hoehen-Regeln, zerstoerbare Mauern, Faesser, Wegfindung der Bots
// Gehoert zur Spiel-Logik. Liest die Karten aus karten3d.js (K3D). Alles hier wirkt NUR, wenn Wv.v3 wahr ist.
// Aufgerufen aus arena.js (H3....); Funktionen aus wellen.js werden am Dateiende von aussen umwickelt.
Object.assign(MT,{mauer:{n:'Mauer',r:10,h:26,k:'mauer',boss:true},fass:{n:'Fass',r:9,h:20,k:'fass',boss:true}});
const H3=(()=>{
 const SU=6,HZ=16.5,BR=5,YS=1.25;   // SU erlaubter Anstieg je Schritt, HZ halbe Stufe, BR halbe Koerperbreite
 const WHP=120,BHP=30,BOOM=70,BDMG=45;
 const ctxv={pc:null,tg:null,down:false}; // laufendes Geschoss, letztes nearestMon-Ziel, Schlag darf nach unten treffen
 const hz=m=>typeof m.z==='number'?m.z:m.gz!==undefined?m.gz:K3D.hAt(m.x,m.y);
 // ---------------------------------------------------------- AUFBAU
 function init(V,mp){const M=K3D.use(mp);V.v3=true;V.map3d=M.i;ARENA.x0=8;ARENA.x1=M.w-8;ARENA.y0=8;ARENA.y1=M.h-8;
  V.cr=M.crates.map(([x,y],i)=>({x,y,hp:60,maxhp:60,t:'crate',isCrate:true,id:2000+i,act:'idle',flash:0,gz:K3D.hAt(x,y)}));
  V.wl=M.mauern.map((w,n)=>{const o={id:3000+n,x:w.x,y:w.y,w:w.w,h:w.h,ht:w.ht,flut:w.flut,hp:WHP,maxhp:WHP,t:'mauer',isWall:true,act:'idle',flash:0,gz:K3D.hAt(w.x,w.y),sg:[]};
   for(let y=w.y-w.h/2+8;y<w.y+w.h/2;y+=16)for(let x=w.x-w.w/2+10;x<w.x+w.w/2;x+=20)o.sg.push({id:4000+n*20+o.sg.length,x,y,t:'mauer',isCrate:true,wl:o,act:'idle',gz:o.gz});return o});
  V.bar=M.barrels.map(([x,y],n)=>({id:3100+n,x,y,hp:BHP,maxhp:BHP,t:'fass',isCrate:true,isBar:true,act:'idle',flash:0,gz:K3D.hAt(x,y),fuse:0,by:-1}));
  V.prin.forEach(q=>{const h=M.prin[q.t];q.hx=q.x=h[0];q.hy=q.y=h[1]});LEBEN.init(V);SPRUNG.init(V)}
 function place(p){p.z=K3D.hAt(p.x,p.y);p.vz=0;p.lx=p.x;p.ly=p.y;p.la=p.aim=p.f>0?0:Math.PI;p.eisx=p.eisy=0}
 // ---------------------------------------------------------- BEWEGUNG
 // Grosse Karten (SHOWDOWN): Mauern, Kisten und Faesser stehen in Feldern von 80 Einheiten, gesucht wird nur im eigenen Feld. Gleiche Reihenfolge, gleiches Ergebnis
 const LEER=[[],[],[]];let RV=null,RC=null,RF=null,RB=0;
 function raster(V){RV=V.bar;RC=V.cr;RB=Math.ceil(K3D.M.w/80)+2;RF=new Map();[V.wl,V.cr,V.bar].forEach((L,n)=>{for(const q of L){const a=(n?18:q.w/2+20),b=(n?18:q.h/2+20);for(let j=Math.floor((q.y-b)/80);j<=Math.floor((q.y+b)/80);j++)for(let i=Math.floor((q.x-a)/80);i<=Math.floor((q.x+a)/80);i++){const k=(j+1)*RB+i+1;let f=RF.get(k);if(!f)RF.set(k,f=[[],[],[]]);f[n].push(q)}}})}
 const im=(x,y)=>{const V=Wv;if(K3D.M.w<=1000)return null;if(RV!==V.bar||RC!==V.cr)raster(V);return RF.get((Math.floor(y/80)+1)*RB+Math.floor(x/80)+1)||LEER};
 const wallAt=(x,y,px,py)=>{const f=im(x,y);for(const w of f?f[0]:Wv.wl)if(Math.abs(x-w.x)<w.w/2+px&&Math.abs(y-w.y)<w.h/2+py&&w.hp>0&&!LEBEN.weg(w))return w;return null};
 // Fester Fels an einem der vier Punkte (x-BR,y) (x+BR,y) (x,y-4) (x,y+4), wie viermal K3D.solid, aber Karte und Zellen nur einmal nachgesehen (haeufigste Frage im ganzen Schritt)
 function sol(x,y){const M=K3D.M;if(!(x>=BR&&y>=4&&x+BR<M.w&&y+4<M.h))return true;const S=M.sol,nx=M.nx,my=M.ny-1,X=K3D.CX,Y=K3D.CY,z=Math.min(my,Math.floor(y/Y))*nx,s=Math.min(nx-1,Math.floor(x/X));
  return S[z+Math.min(nx-1,Math.floor((x-BR)/X))]===1||S[z+Math.min(nx-1,Math.floor((x+BR)/X))]===1||S[Math.min(my,Math.floor((y-4)/Y))*nx+s]===1||S[Math.min(my,Math.floor((y+4)/Y))*nx+s]===1}
 const bl=(x,y,z)=>sol(x,y)||K3D.hAt(x,y)>z+SU||!!wallAt(x,y,BR,4);
 // Grosse Karten (SHOWDOWN) haben dafuer schon das Raster (im), dort bleibt es bei bl, objAt, wallAt.
 // Kandidaten einer Strecke von (x0,y0) nach (x1,y1): S.w Mauern (wie wallAt mit px,py), S.c Kisten, S.b Faesser. LEBEN.hind (Laternen, Tresor) wird immer voll gefragt, andere Dateien haengen sich dort an.
 // Rahmen mit 2 Einheiten Zugabe: was hier fehlt, kann an keinem Pruefpunkt der Strecke treffen. Reihenfolge wie in Wv.wl, Wv.cr, Wv.bar
 const SW={w:[],c:[],b:[]},SL={w:[],c:[],b:[]},SS={w:[],c:[],b:[]};
 // fuer slide: im Rahmen die Kandidaten, ausserhalb die volle Suche (bl, objAt)
 const inS=(x,y)=>x>=SS.ax&&x<=SS.bx&&y>=SS.ay&&y<=SS.by,blS=(x,y,z)=>inS(x,y)?sol(x,y)||K3D.hAt(x,y)>z+SU||!!wIn(SS,x,y,BR,4):bl(x,y,z);
 const objS=(x,y)=>{if(!inS(x,y))return objAt(x,y);for(const c of SS.c)if(Math.abs(x-c.x)<17&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<17)return{c,R:17};for(const c of SS.b)if(Math.abs(x-c.x)<14&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<14)return{c,R:14};return LEBEN.hind(x,y)};
 function nahe(S,x0,y0,x1,y1,px,py,nurW){const V=Wv,ax=S.ax=Math.min(x0,x1)-2,bx=S.bx=Math.max(x0,x1)+2,ay=S.ay=Math.min(y0,y1)-2,by=S.by=Math.max(y0,y1)+2,W=S.w;W.length=0;
  for(const w of V.wl){const a=w.w/2+px,b=w.h/2+py;if(w.x+a>ax&&w.x-a<bx&&w.y+b>ay&&w.y-b<by)W.push(w)}if(nurW)return false;
  const C=S.c,B=S.b;C.length=B.length=0;for(const c of V.cr)if(c.x+18>ax&&c.x-18<bx&&c.y+15>ay&&c.y-15<by)C.push(c);for(const c of V.bar)if(c.x+15>ax&&c.x-15<bx&&c.y+12>ay&&c.y-12<by)B.push(c);}
 const wIn=(S,x,y,px,py)=>{for(const w of S.w)if(Math.abs(x-w.x)<w.w/2+px&&Math.abs(y-w.y)<w.h/2+py&&w.hp>0&&!LEBEN.weg(w))return w;return null};
 const oIn=(S,x,y)=>{for(const c of S.c)if(Math.abs(x-c.x)<17&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<17)return true;for(const c of S.b)if(Math.abs(x-c.x)<14&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<14)return true;return!!LEBEN.hind(x,y)};
 const objAt=(x,y)=>{const f=im(x,y);for(const c of f?f[1]:Wv.cr)if(Math.abs(x-c.x)<17&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<17)return{c,R:17};for(const c of f?f[2]:Wv.bar)if(Math.abs(x-c.x)<14&&c.hp>0&&Math.hypot(x-c.x,(y-c.y)*YS)<14)return{c,R:14};return LEBEN.hind(x,y)};
 // naechster freier Punkt um (x,y)
 function near(x,y,zm=1e9){for(let r=0;r<200;r+=10)for(let i=0;i<(r?12:1);i++){const a=i*Math.PI/6,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*.8;if(!bl(X,Y,zm)&&!objAt(X,Y))return[X,Y]}return[x,y]}
 // Schiebt e von (x0,y0) zu seiner Wunschposition (e.x,e.y): an Hindernissen entlang, nie eine Kante hoch. Liefert den geschafften Anteil 0..1
 function slide(e,x0,y0,z){const dx=e.x-x0,dy=e.y-y0,L=Math.hypot(dx,dy*YS);
  if(bl(x0,y0,1e9)){[e.x,e.y]=near(x0,y0);return 1}
  if(L>30){if(bl(e.x,e.y,z+8))[e.x,e.y]=near(e.x,e.y,z+8);return 1}
  if(L<.001){const o=objAt(x0,y0);if(!o)return 1}
  const n=Math.max(1,Math.ceil(L/4)),sx=dx/n,sy=dy/n;let x=x0,y=y0;if(K3D.M.w>1000)SS.ax=SS.ay=1,SS.bx=SS.by=0;else nahe(SS,Math.min(x0,e.x)-40,Math.min(y0,e.y)-40,Math.max(x0,e.x)+40,Math.max(y0,e.y)+40,BR,4);
  for(let i=0;i<n;i++){let nx=x+sx,ny=y+sy;
   if(blS(nx,ny,z)){if(Math.abs(sx)>.01&&!blS(nx,y,z))ny=y;else if(Math.abs(sy)>.01&&!blS(x,ny,z))nx=x;else break}
   const o=objS(nx,ny);if(o){const ex=nx-o.c.x||.1,ey=(ny-o.c.y)*YS,d=Math.hypot(ex,ey)||1,X=o.c.x+ex/d*o.R,Y=o.c.y+ey/d*o.R/YS;if(blS(X,Y,z))break;nx=X;ny=Y}
   x=nx;y=ny;const g=K3D.hAt(x,y);if(g>z||z-g<=5)z=g}
  e.x=x;e.y=y;return L<.001?1:Math.hypot(x-x0,(y-y0)*YS)/L}
 function fall(p){const g=K3D.hAt(p.x,p.y);if(typeof p.z!=='number'||g>=p.z||p.z-g<=5&&!(p.vz>0)){p.z=g;p.vz=0;return}
  p.vz=(p.vz||0)+.6;p.z-=p.vz;if(p.z<=g){p.z=g;if(p.vz>2.5){ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1})}p.vz=0}}
 function hero(p,inp){if(SPRUNG.unterwegs(p))return;const x0=p.lx??p.x,y0=p.ly??p.y;LEBEN.trage(p);const ax=inp.ax||0,ay=inp.ay||0,mag=Math.hypot(ax,ay);if(mag>.2)p.la=Math.atan2(ay,ax);
  const kx=p.x-x0,ky=p.y-y0,frei=!(p.stp>0);updWP(p,inp);LEBEN.schritt(p,x0,y0,kx,ky,frei);const L=Math.hypot(p.x-x0,(p.y-y0)*YS),q=slide(p,x0,y0,p.z);LEBEN.stoss(p,q);
  if(q<.35&&L>1.5){if(p.dash>0){p.dash=0;p.act='idle';p.at=0}if(p.rush)p.rush.t=Math.min(p.rush.t,1);p.kvx=p.kvy=0}
  p.lx=p.x;p.ly=p.y;fall(p);
  if(mag>.2&&!p.down&&!p.rush&&!(p.dash>0)&&!isAtk(p)){let a=p.la;if(Math.abs(Math.cos(a))<=.15)a=(Math.sin(a)>0?1:-1)*(Math.PI/2-.02*p.f);else p.f=Math.cos(a)>0?1:-1;p.aim=a}}
 // Steuerung drehen: Bild-Richtung der Tasten/des Joysticks in Spiel-Richtung
 function steer(i){const v=K3D.view(Wv,mySlot());if(!v&&!K3D.dreh)return;const[a,b]=K3D.toWorldD(v,i.ax||0,i.ay||0);i.ax=a;i.ay=b;if(!v)return;
  const{rp,lp,up,dp,r,l,uh,block}=i;if(v===1)Object.assign(i,{rp:up,dp:rp,lp:dp,up:lp,r:uh,block:r,l:block,uh:l});else Object.assign(i,{rp:dp,up:rp,lp:up,dp:lp,r:block,uh:r,l:uh,block:l})}
 // ---------------------------------------------------------- KAMPF
 const lvl=(p,x,y)=>Math.abs(hz(p)-K3D.hAt(x,y))<=HZ;
 function targets(L){const V=Wv;for(const w of V.wl)if(w.hp>0&&!LEBEN.weg(w))for(const s of w.sg)L.push(s);for(const b of V.bar)if(b.hp>0)L.push(b);for(const l of V.lat)L.push(l)}
 // Darf der Schlag von p (oder von der Stelle o.sx/o.sy) das Ziel m treffen?
 function canHit(p,m,o){if(ctxv.pc)return true;const d=hz(m)-(o.sx!=null?K3D.hAt(o.sx,o.sy):hz(p));return d<=HZ&&(d>=-HZ||ctxv.down||!!(p.drain&&p.drain.tg===m))}
 function hitWall(w,p){const V=Wv;if(w.hp<=0||w.hf===V.frame&&w.hb===p.slot)return false;w.hf=V.frame;w.hb=p.slot;return true}
 function broke(m,p){const V=Wv;m.hp=0;if(m.isBar){if(!(m.fuse>0)){m.fuse=1;m.by=p?p.slot:-1}return}
  for(const s of m.sg){ev({k:'puff',x:s.x,y:s.y-8,c:'#9a9084',n:12})}ev({k:'dust',x:m.x,y:m.y,d:1});ev({k:'dust',x:m.x,y:m.y,d:-1});ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'});if(p&&p.isHero)gainXP(p,15)}
 function boom(b){const V=Wv,by=V.P[b.by]||null,inR=m=>dist(b,m)<BOOM+(MT[m.t]?MT[m.t].r:0)&&Math.abs(hz(m)-b.gz)<=HZ*1.5;
  LEBEN.brich(b.x,b.y,BOOM*.6);ev({k:'ring',x:b.x,y:b.y,r:BOOM,c:'#ff8a30'});ev({k:'ring',x:b.x,y:b.y,r:BOOM*.6,c:'#ffe080'});ev({k:'puff',x:b.x,y:b.y-10,c:'#ff9a30',n:34});ev({k:'puff',x:b.x,y:b.y-16,c:'#3a3030',n:16});ev({k:'shake',v:8});ev({k:'sfx',s:'ko'});
  for(const q of V.P){if(!q||q.down||q.gone||!inR(q))continue;const h0=q.hp;V.M=V.en[q.slot]||[];hurtP(q,BDMG,null);if(q.hp===h0)continue;const foe=by&&!arFriend(by,q);if(foe)by.dmg+=h0-Math.max(0,q.hp);
   const dx=q.x-b.x,dy=q.y-b.y,L=Math.hypot(dx,dy)||1;q.kvx=dx/L*4;q.kvy=dy/L*3.2;if(q.down)arKO(q,foe?by:null)}
  for(const a of V.al)if(a.isComp&&a.act!=='die'&&inR(a)){a.hp-=BDMG;a.flash=5;if(a.hp<=0){a.act='die';a.at=0}}
  for(const t of V.tw)if(!t.dead&&inR(t))t.hp-=BDMG;
  for(const c of V.cr)if(c.hp>0&&inR(c)){c.hp-=BDMG;c.flash=5;if(c.hp<=0)arBreak(c)}
  for(const w of V.wl)if(w.hp>0&&w.sg.some(inR)){w.hp-=BDMG;w.flash=5;if(w.hp<=0)broke(w,null)}
  for(const c of V.bar)if(c!==b&&c.hp>0&&inR(c)){c.hp=0;c.fuse=9;c.by=b.by}}
 // ---------------------------------------------------------- GESCHOSSE (einzeln, jedes nur gegen Ziele auf passender Hoehe)
 const FLY={zbolt:28,rock:70,hook:0,dagger:40,ice:90,orb:0,arrow:60,tornado:0},LAY=['trap','coil','smoke','sanct','thorns','crack'];
 function pin(p){const V=Wv,o=V.P[p.o];p.k3=p.t in FLY?1:p.t==='shell'?2:0;
  if(p.k3){const t=V.tw.find(t=>t.o===p.o&&t.x===p.x&&t.y===p.y);p.z=t?K3D.hAt(t.x,t.y):o?hz(o):K3D.hAt(p.x,p.y);if(p.k3===2){p.z0=p.z;p.z1=K3D.hAt(p.x+p.vx*p.r,p.y+p.vy*p.r)}}
  else if(o&&!o.down&&LAY.includes(p.t)&&(K3D.solid(p.x,p.y)||wallAt(p.x,p.y,0,0)||K3D.hAt(p.x,p.y)>hz(o)+HZ)){p.x=o.x;p.y=o.y}}
 const fit=(m,z,dn)=>{const d=hz(m)-z;return d<=HZ&&(d>=-HZ||dn&&!m.isCrate)};
 function flight(p){if(p.k3===2){p.z=lerp(p.z0,p.z1,Math.min(1,p.age/p.r));return}if(p.k3!==1||p.t==='hook'&&p.back)return;
  const g=K3D.hAt(p.x,p.y);let b=K3D.solid(p.x,p.y)||g>p.z+14;if(!b){const w=wallAt(p.x,p.y,0,0);b=!!w&&Math.abs(w.gz-p.z)<=HZ}
  if(b){ev({k:'spark',x:p.x-p.vx,y:p.y-p.vy-16,c:'#ffe0a0'});if(p.t==='hook')p.back=true;else if(p.t==='tornado'){p.x-=p.vx;p.y-=p.vy;p.vx=p.vy=0;p.life=0}else p.dead=true;return}
  if(g>p.z||p.t==='rock'||p.t==='tornado')p.z=g;
  // von oben nach unten: +15% Reichweite (einmal je Geschoss)
  if(!p.hb&&p.z-g>=16){p.hb=1;if(p.t==='hook')p.lim=Math.round((p.lim||24)*1.15)}const lim=FLY[p.t];if(p.hb===1&&lim&&p.age>=lim-1){p.hb=2;p.age-=Math.round(lim*.15)}}
 const ZI=[],LEERL=[],EIN=[];   // EIN: Wv.al mit nur einem Eintrag waehrend updAllies. ZI: Zielliste des laufenden Geschosses (wiederverwendet), LEERL: nie beschreiben
 function projs(){const V=Wv,src=V.proj,out=[],E=V.en,F=[];
  for(const p of src){if(p.dead)continue;if(p.k3===undefined)pin(p);const z=p.k3===1?p.z:K3D.hAt(p.x,p.y),dn=p.k3===1?p.t!=='tornado':p.t==='coil';
   F.length=0;if(p.o>=0){ZI.length=0;F[p.o]=ZI;if(!(p.k3===2&&p.age<p.r-1))for(const m of E[p.o]||LEERL)if(fit(m,z,dn))ZI.push(m)}V.en=F;V.proj=[p];ctxv.pc=p;
   try{updWProj()}finally{ctxv.pc=null;V.en=E}
   if(p.t==='hook'&&p.tg&&p.tg.isHero){const t=p.tg;t.lx=t.x;t.ly=t.y;t.z=Math.max(hz(t),K3D.hAt(t.x,t.y))}
   for(const q of V.proj)if(q!==p)out.push(q);if(!p.dead){flight(p);if(!p.dead)out.push(p)}}
  V.proj=out}
 // ---------------------------------------------------------- TUERME, BEGLEITER, FAESSER
 // liv (Ziele ohne Kisten) erst, wenn ein Turm oder Begleiter eines Helden sie braucht. Monster und Truppen (o -1) bekommen lauter leere Listen, immer dieselben
 function world(){const V=Wv,E=V.en,tw=[],al=[],leer=E.map(()=>LEERL);let L0=null;const liv=()=>L0||(L0=E.map(L=>L.filter(m=>!m.isCrate)));
  for(const t of V.tw){const z=K3D.hAt(t.x,t.y);V.en=liv().map((L,s)=>s===t.o?t.ty==='mortar'?L:L.filter(m=>fit(m,z,true)):LEERL);V.tw=[t];updTowers();if(V.tw.length)tw.push(t)}V.tw=tw;
  for(const a of V.al){const z=K3D.hAt(a.x,a.y),x0=a.x,y0=a.y,o=V.P[a.o],fly=a.ct==='fee'||a.ct==='drache';V.en=a.o>=0?liv().map((L,s)=>s===a.o?L.filter(m=>fit(m,z,fly)):LEERL):leer;EIN.length=1;EIN[0]=a;V.al=EIN;updAllies();if(V.al.length)al.push(a);
   if(a.act==='die')continue;const L=Math.hypot(a.x-x0,(a.y-y0)*YS),q=slide(a,x0,y0,z);a.bk=L>.3&&q<.4?(a.bk||0)+1:Math.max(0,(a.bk||0)-.5);
   if(o&&!o.down&&!o.gone){const d=dist(a,o);if(d>230||a.bk>50&&d>30){[a.x,a.y]=near(o.x-o.f*16,o.y);if(Math.abs(K3D.hAt(a.x,a.y)-hz(o))>HZ){a.x=o.x;a.y=o.y}a.bk=0;ev({k:'puff',x:a.x,y:a.y-10,c:'#ffffff',n:10})}}}
  V.al=al;V.en=E;projs();
  for(const b of V.bar)if(b.fuse>0&&--b.fuse===0)boom(b)}
 // ---------------------------------------------------------- WEGENETZ: Zellen mit gerichteten Kanten (runter ueberall, hoch nur ueber Treppen)
 let N=null;
 const ccx=k=>(k%K3D.M.nx+.5)*K3D.CX,ccy=k=>(Math.floor(k/K3D.M.nx)+.5)*K3D.CY;
 // Das Netz haengt nur an der Karte: einmal je Karte gebaut, danach wiederverwendet (sonst ruckelt jeder Rundenstart, im SHOWDOWN deutlich)
 const NETZ=new Map();
 function nav(){const M=K3D.M;if(N&&N.M===M&&N.V===Wv)return N;const S=NETZ.get(M.i)||netz(M);NETZ.set(M.i,S);return N={M,V:Wv,n:S.n,rev:S.rev,fw:S.fw,reach:S.reach,free:S.free,F:new Map(),st:-1,ob:null,fr:-1,bud:0}}
 function netz(M){const nx=M.nx,ny=M.ny,n=nx*ny,E=new Map(),J=SPRUNG.kanten(),rev=Array.from({length:n},()=>[]),fw=Array.from({length:n},()=>[]);
  const ok=(a,dx,dy)=>{const x=a%nx,y=(a-x)/nx,X=x+dx,Y=y+dy;if(X<0||Y<0||X>=nx||Y>=ny)return-1;const b=Y*nx+X;if(M.sol[a]||M.sol[b])return-1;
   const mx=(x+.5+dx/2)*K3D.CX,my=(y+.5+dy/2)*K3D.CY,r=K3D.hAt(mx+dx*.5,my+dy*.5)-K3D.hAt(mx-dx*.5,my-dy*.5);return r>4?-1:b};
  for(const[a,b]of J){fw[a].push(b);rev[b].push([a,40,-1,-1])}
  for(let a=0;a<n;a++)if(!J.has(a))for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const b=ok(a,dx,dy);if(b>=0){const c=10+(K3D.hAt(ccx(a),ccy(a))-K3D.hAt(ccx(b),ccy(b))>20?6:0)+LEBEN.kante(ccx(a),ccy(a),dx,dy);fw[a].push(b);rev[b].push([a,c,-1,-1])}}
  for(let a=0;a<n;a++)if(!J.has(a))for(const[dx,dy]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const c=ok(a,dx,0),d=ok(a,0,dy);if(c<0||d<0||J.has(c)||J.has(d))continue;const b=ok(c,0,dy);if(b<0||ok(d,dx,0)!==b)continue;rev[b].push([a,14+LEBEN.kante(ccx(a),ccy(a),dx,dy),c,d])}
  const reach=new Uint8Array(n),q=[K3D.idx(M.base[0].x,M.base[0].y)];reach[q[0]]=1;while(q.length){const a=q.pop();for(const b of fw[a])if(!reach[b]){reach[b]=1;q.push(b)}}
  const free=[];for(let a=0;a<n;a++){const x=ccx(a),y=ccy(a);if(!reach[a]||M.rp[a]>=0||M.sol[a]||x<M.w*.2||x>M.w*.8||y<M.h*.12||y>M.h*.88||fw[a].length<4)continue;if(fw[a].some(b=>M.rp[b]>=0||M.lv[b]!==M.lv[a]))continue;free.push(a)}
  return{n,rev,fw,reach,free}}
 // Hindernisse: Kiste/Fass gesperrt, neben Faessern teuer, intakte Mauer sehr teuer (muss zerschlagen werden)
 function obst(G){const V=Wv;let s=0;for(const c of V.cr)s+=c.hp>0;for(const c of V.wl)s+=c.hp>0;for(const c of V.bar)s+=c.hp>0;s+=LEBEN.sig();if(s===G.st)return;G.st=s;for(const f of G.F.values())weg(f);G.F.clear();const o=G.ob?G.ob.fill(0):G.ob=new Int16Array(G.n),nx=K3D.M.nx;
  for(const b of V.bar)if(b.hp>0){const k=K3D.idx(b.x,b.y);for(const d of[-nx-1,-nx,-nx+1,-1,1,nx-1,nx,nx+1])if(o[k+d]>=0)o[k+d]+=15;o[k]=-1}
  for(const c of V.cr)if(c.hp>0)o[K3D.idx(c.x,c.y)]=-1;for(const w of V.wl)if(w.hp>0&&!LEBEN.weg(w))for(const g of w.sg)o[K3D.idx(g.x,g.y)]=250;LEBEN.kosten(o)}
 // Verworfene Felder leihen ihre Zahlenreihen dem naechsten neuen Feld (nur way() fragt Felder ab und behaelt keines)
 let VR=[];const weg=f=>{if(VR.length&&VR[0].D.length!==f.D.length)VR=[];if(VR.length<42)VR.push(f)};
 // Flussfeld zum Ziel: nx[k] = naechste Zelle. Eimer-Dijkstra rueckwaerts, gemerkt je Zielzelle, hoechstens 2 neue je Runde
 function field(goal,von=-1){const G=nav(),V=Wv;obst(G);let f=G.F.get(goal);if(f)return bis(G,f,von);if(G.fr!==V.frame){G.fr=V.frame;G.bud=2}if(G.bud<=0)return null;G.bud--;
  if(G.F.size>40){const k=G.F.keys().next().value;weg(G.F.get(k));G.F.delete(k)}const v=VR.length&&VR[0].D.length===G.n?VR.pop():null,D=(v?v.D:new Int32Array(G.n)).fill(1e9),X=(v?v.X:new Int16Array(G.n)).fill(-1),B=[[goal]];D[goal]=0;
  f={D,X,B,c:0,goal};G.F.set(goal,f);return bis(G,f,von)}
 // Rechnet nur so weit, bis der Weg von der Zelle von feststeht, und beim naechsten Frager dort weiter (grosse Karten). von -1 = ganz
 function bis(G,f,von){const{D,X,B,goal}=f,o=G.ob;for(;f.c<B.length&&(von<0||D[von]>f.c);f.c++){const c=f.c,L=B[c];if(!L)continue;for(const b of L){if(D[b]!==c)continue;const add=b===goal?0:o[b];const R=G.rev[b];for(let i=0;i<R.length;i++){const e=R[i],a=e[0],w=e[1],s=e[2],t=e[3];if(o[a]<0&&a!==goal)continue;if(s>=0&&(o[s]<0||o[t]<0||o[s]>=250||o[t]>=250))continue;const d=c+w+add;if(d<D[a]){D[a]=d;X[a]=b;(B[d]||(B[d]=[])).push(a)}}}B[c]=null}
  return f}
 // Gerade Strecke begehbar?
 // Pruefpunkte nur gegen Mauern, Kisten, Faesser und Laternen, die der Strecke ueberhaupt nahe kommen (gleiche Reihenfolge, gleiches Ergebnis wie bl und objAt)
 function walk(x,y,z,X,Y,up=1e9){const L=Math.hypot(X-x,(Y-y)*YS),n=Math.max(1,Math.ceil(L/5));if(L>240)return false;if(K3D.M.w>1000){for(let i=1;i<=n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(bl(a,b,z)||objAt(a,b))return false;const g=K3D.hAt(a,b);if(z-g>up)return false;z=g}return true}nahe(SW,x,y,X,Y,BR,4);
  for(let i=1;i<=n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(sol(a,b))return false;const g=K3D.hAt(a,b);if(g>z+SU||wIn(SW,a,b,BR,4)||oIn(SW,a,b))return false;if(z-g>up)return false;z=g}return true}
 // wie walk, aber ohne Absprung und mit Abstand zu Kanten (fuer Abkuerzungen zwischen Wegpunkten)
 function safe(x,y,z,X,Y){if(!walk(x,y,z,X,Y,10))return false;const dx=X-x,dy=(Y-y)*YS,L=Math.hypot(dx,dy)||1,ox=-dy/L*7,oy=dx/L*7/YS,n=Math.ceil(L/10);for(let i=1;i<=n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n,g=K3D.hAt(a,b);if(g-K3D.hAt(a+ox,b+oy)>12||g-K3D.hAt(a-ox,b-oy)>12)return false}return true}
 // Freie Schussbahn (Geschoss auf Hoehe z)?
 function los(x,y,z,X,Y){const n=Math.ceil(Math.hypot(X-x,(Y-y)*YS)/8);const G=K3D.M.w>1000;if(n>1&&!G)nahe(SL,x,y,X,Y,0,0,1);for(let i=1;i<n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n,g=K3D.hAt(a,b);if(K3D.solid(a,b)||g>z+14)return false;const w=G?wallAt(a,b,0,0):wIn(SL,a,b,0,0);if(w&&Math.abs(w.gz-z)<=HZ)return false;if(g>z)z=g}return true}
 // Naechster Wegpunkt von p zum Ziel: [x,y,Mauer-im-Weg]
 // SURVIVAL: eine gerade Strecke, die knapp an der Ecke einer Treppe oder Erhoehung vorbeifuehrt, gilt dort nur bei einem tieferen Ziel. Sonst faellt die Figur seitlich
 //  von der Treppe und laeuft endlos im Kreis (Truppe, die auf die Terrasse will). Andere Karten unveraendert
 function way(p,gx,gy){if(walk(p.x,p.y,p.z,gx,gy)&&!LEBEN.teuer(p,gx,gy)&&!(K3D.M.srv&&K3D.hAt(gx,gy)>p.z-6&&!safe(p.x,p.y,p.z,gx,gy)))return[gx,gy,null];const G=nav();let goal=K3D.idx(gx,gy),k=K3D.idx(p.x,p.y);const f=field(goal,k);if(!f)return null;
  if(f.D[k]>=1e9){let bd=1e9,bk=-1;for(const b of G.fw[k])if(f.D[b]<bd){bd=f.D[b];bk=b}if(bk<0)return[gx,gy,null];return[ccx(bk),ccy(bk),null]}
  let best=null,w=null;for(let i=0;i<9;i++){const n=f.X[k];if(n<0)break;k=n;if(i<2&&G.ob[k]>=250){w=wallAt(ccx(k),ccy(k),1,1);if(w&&!best)best=[ccx(k),ccy(k)];break}if(G.ob[k]>=250)break;if(!best||safe(p.x,p.y,p.z,ccx(k),ccy(k))&&!LEBEN.teuer(p,ccx(k),ccy(k)))best=[ccx(k),ccy(k)];else if(i>3)break}
  return best?[best[0],best[1],w]:[gx,gy,null]}
 function free(){const G=nav(),V=Wv,M=K3D.M;for(let i=0;i<40&&G.free.length;i++){const k=G.free[Math.random()*G.free.length|0],x=ccx(k),y=ccy(k);if([...V.cr,...V.bar].every(c=>c.hp<=0||Math.hypot(c.x-x,c.y-y)>32)&&!wallAt(x,y,16,14)&&V.pk.every(c=>Math.hypot(c.x-x,c.y-y)>40))return{x,y}}return{x:M.eggs[0][0],y:M.eggs[0][1]}}
 const egg=()=>{const E=K3D.M.eggs,q=E[Math.random()*E.length|0];return{x:q[0],y:q[1]}};
 // ---------------------------------------------------------- BOTS
 function bot(p){const V=Wv,M=K3D.M,o={ax:0,ay:0};if(p.down||p.flug>0)return o;
  const A=p.ai||(p.ai={wt:0,wx:M.w/2,wy:M.h/2,role:V.P.filter(q=>q&&q.team===p.team&&q.slot<p.slot).length,st:p.slot,cx:p.x,cy:p.y,sn:0,esc:0,mv:0,way:null,wf:0});
  const C=CHARS[p.ci],rgd=!!C.ranged,z=p.z;let tg=null,bd=1e9,bs=1e9;
  for(const q of V.P){if(!q||q.down||q.gone||q.team===p.team||q.invis>0||q.flug>0)continue;const d=dist(p,q),dz=q.z-z,s=d+(dz>HZ||dz<-HZ&&!rgd?90:0)+TB.wert(p,q,A);if(s<bs){bs=s;bd=d;tg=q}}A.tg=tg?tg.slot:-1;
  let gx=null,gy=null;const carrying=V.prin.some(q=>q.car===p.slot),hilf=TB.hilf(p,A,carrying);if(hilf){tg=hilf;bd=dist(p,tg);A.tg=tg.slot}else if(!carrying){const z=SPIEL.ziel(p,A,tg,bd);if(z){tg=z;bd=dist(p,z)-MT[z.t].r}}
  const z0=hilf?null:V.am==='ctp'?TB.prinz(p,A,carrying):V.am==='kri'?KRI.bot(p,A,tg,bd):SPIEL.bot(p,A,tg,bd);if(z0){gx=z0[0];gy=z0[1]}
  if(!carrying&&!hilf&&bd>110){let pd=190;for(const k of V.pk){const d=dist(k,p)+(lvl(p,k.x,k.y)?0:60);if(d<pd&&(k.k==='egg'||!p.item)){pd=d;gx=k.x;gy=k.y}}}
  if(!carrying&&!hilf){const z=MITTE.ziel(p);if(z){gx=z.x;gy=z.y}}   // Kraftfeld in der Mitte (arena_mitte.js)
  const rz=TB.weg(p,A,tg,bd,carrying,z0);if(rz){gx=rz[0];gy=rz[1]}
  if(gx===null&&!(tg&&bd<260)){const l=LEBEN.wunsch(p);if(l){gx=l.x;gy=l.y}}
  const fight=tg&&(rz?bd<rz[2]:bd<(gx===null?480:90)&&!(carrying&&bd>40)),dz=tg?tg.z-z:0,can=tg&&TB.frei(p,tg,bd,dz);
  let still=false;
  if(fight){const reach=TB.reich(p),want=reach*AH.W[p.ci].ab;
   if(rz){}else if(can&&bd<=want+8){const[sx,sy]=TB.platz(p,A,tg,bd,want);still=true;if(walk(p.x,p.y,z,sx,sy,10)){gx=sx;gy=sy}else{A.st+=.6;gx=p.x;gy=p.y}}else{gx=tg.x;gy=tg.y}
   if(can)TB.hand(p,o,A,tg,bd,reach,!rz&&!still&&walk(p.x,p.y,z,tg.x,tg.y,10))}else if(can&&!carrying)TB.hand(p,o,A,tg,bd,TB.reich(p),false);   // unterwegs schiesst er auch
  if(gx===null){if(--A.wt<=0||Math.hypot(A.wx-p.x,A.wy-p.y)<20){A.wt=300;const q=tg&&Math.random()<.6?tg:free();A.wx=q.x;A.wy=q.y}gx=A.wx;gy=A.wy}
  if(p.item&&tg&&bd<190&&!K3D.rampAt(p.x,p.y)&&Math.random()<.02)o.build=true;
  // Haenger: kommt der Bot trotz Laufwunsch nicht voran, kurz ausweichen und neu planen
  if(p.stun>0||isAtk(p)||still||A.way&&A.way[2]&&A.way[2].hp>0)A.mv=0;else if(++A.mv>=30){const d=Math.hypot(p.x-A.cx,(p.y-A.cy)*YS),far=Math.hypot(gx-p.x,(gy-p.y)*YS)>14;A.mv=0;A.sn=d<9&&far?A.sn+1:0;
   if(A.sn>=2){A.way=null;const R=[];for(let i=0;i<12;i++){const a=i*Math.PI/6,x=p.x+Math.cos(a)*36,y=p.y+Math.sin(a)*29;if(walk(p.x,p.y,z,x,y))R.push([x,y])}if(R.length){A.ep=R[Math.random()*R.length|0];A.esc=24}if(A.sn>=4)A.wt=0}}
  if(A.mv===0){A.cx=p.x;A.cy=p.y}
  let wall=null;{const u=!still&&!(A.esc>0)&&SPRUNG.umweg(p,gx,gy,tg,bd);if(u){gx=u[0];gy=u[1]}}
  if(A.esc>0){A.esc--;gx=A.ep[0];gy=A.ep[1]}
  else if(!still){if(!A.way||--A.wf<=0||Math.hypot(A.way[0]-p.x,A.way[1]-p.y)<7){const w=way(p,gx,gy);if(w){A.way=w;A.wf=8+(p.slot&3)}}if(A.way){gx=A.way[0];gy=A.way[1];wall=A.way[2]}}
  const dx=gx-p.x,dy=(gy-p.y)*YS,L=Math.hypot(dx,dy);if(L>(still?3:2)){o.ax=dx/L;o.ay=dy/L}
  if(wall&&wall.hp>0&&L<36&&Math.random()<.2)o.light=true;
  // Abstand zu Faessern, sobald ein Gegner in der Naehe ist; keinen Nahkampf direkt daneben
  if(bd<200)for(const b of V.bar)if(b.hp>0&&Math.abs(b.gz-z)<=HZ){const ex=p.x-b.x,ey=(p.y-b.y)*YS,d=Math.hypot(ex,ey);if(d<62&&d>0&&walk(p.x,p.y,z,p.x+ex/d*14,p.y+ey/d*11,10)){o.ax+=ex/d*.75;o.ay+=ey/d*.75}if(d<40&&!AH.fern(p.ci)&&bd>30)o.light=false}
  const m=Math.hypot(o.ax,o.ay);if(m>1){o.ax/=m;o.ay/=m}TB.weich(p,o,A);LEBEN.bot(p,o,A,tg,bd);return o}
 // ---------------------------------------------------------- MINIMAP (dreht sich mit der Kamera). Liefert die Unterkante fuer die Kill-Liste
 let mc=null,mk='';
 function mini(){const V=Wv,M=K3D.M,me=V.P[mySlot()],v=K3D.view(V,mySlot()),tw=v?M.h*YS:M.w,th=v?M.w:M.h*YS,s=(v?84/th:(V.am==='ffa'?84:98)/tw)*(TOUCH.on?.8:1),w=tw*s,h=th*s,X=W-4-w,Y=4,P=AP[V.world]||AP[0];
  const at=(x,y)=>{const[a,b]=K3D.toView(v,x-M.w/2,(y-M.h/2)*YS);return[X+w/2+a*s,Y+h/2+b*s]};
  const al=V.wl.filter(q=>q.hp>0&&!LEBEN.weg(q)).length,key=[M.id,v,V.world,al,LEBEN.mk()].join();
  if(key!==mk){mk=key;const q=4;mc=document.createElement('canvas');mc.width=Math.round(w*q);mc.height=Math.round(h*q);const c=mc.getContext('2d'),cs=20*s*q;
   const cell=(x,y,col)=>{const[a,b]=at(x,y);c.fillStyle=col;c.fillRect((a-X)*q-cs/2-.3,(b-Y)*q-cs/2-.3,cs+.6,cs+.6)},base=['#14323e','#2c5a66','#5a929a'];
   for(let k=0;k<M.nx*M.ny;k++){const r=M.rp[k];cell(ccx(k),ccy(k),M.sol[k]?'#c8d4d8':r<0?LEBEN.zelle(k)||base[M.lv[k]]:(M.ramps[r].dir==='e'||M.ramps[r].dir==='w'?k%M.nx:k/M.nx|0)%2?'#c0a050':'#8a7038')}
   for(const b of M.bush)if(!LEBEN.weg(b))for(let y=b.y0+8;y<b.y1;y+=16)for(let x=b.x0+10;x<b.x1;x+=20)cell(x,y,'#3f9a58');for(const o of V.wl)if(o.hp>0&&!LEBEN.weg(o))for(const g of o.sg)cell(g.x,g.y,'#b0683a')}
  ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(X-1,Y-1,w+2,h+2);ctx.save();ctx.globalAlpha=.9;ctx.drawImage(mc,X,Y,w,h);ctx.restore();ctx.strokeStyle='#1f4a5a';ctx.lineWidth=1;ctx.strokeRect(X-.5,Y-.5,w+1,h+1);
  const dot=(x,y,r,c)=>{const[a,b]=at(x,y);circ(ctx,a,b,r,c)};
  if(V.am!=='ffa')M.base.forEach((B,t)=>{ctx.globalAlpha=.45;dot(B.x,B.y,5,TCOL[t]);ctx.globalAlpha=1});
  for(const c of V.cr)if(c.hp>0){const[a,b]=at(c.x,c.y);ctx.fillStyle='#8a6a3c';ctx.fillRect(a-1,b-1,2,2)}for(const b of V.bar)if(b.hp>0)dot(b.x,b.y,1.3,'#ff5a20');
  LEBEN.punkte(dot);SPRUNG.punkte(dot);
  for(const k of V.pk)if(k.k!=='busch')dot(k.x,k.y,1.6,k.k==='egg'?'#e0b0ff':k.k==='kri'?KRI.C:k.c||'#ffd040');for(const q of V.prin)dot(q.x,q.y,2,'#ffb0d8');
  SPIEL.mini(at);   // SHOWDOWN: nur wer nah ist, steht auf der Karte
  for(const p of V.P)if(p&&!p.down&&!(p.invis>0&&me&&p.team!==me.team)&&!(V.am==='ffa'&&p!==me&&(!me||dist(p,me)>300||p.hm>>me.slot&1))){dot(p.x,p.y,2.2,arCol(p));if(p===me){const[a,b]=at(p.x,p.y);ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(a,b,3.5,0,7);ctx.stroke()}}
  return Y+h}
 // ---------------------------------------------------------- NOTBILD ohne WebGL: Waende, Mauern, Faesser im alten Schraegbild
 function flat(L){const V=Wv,M=K3D.M;for(const w of M.walls)L.push({y:w.y+w.h/2,f:()=>wandZ(V.world|0,w)});
  LEBEN.flach(L);for(const w of V.wl)if(w.hp>0&&!LEBEN.weg(w))L.push({y:w.y+w.h/2,f:()=>{aBox(w.x,w.y,w.w,w.h,w.ht,'#b0a494','#8a7e70','#5a5048');if(w.flash>0)w.flash--}});for(const b of V.bar)if(b.hp>0)L.push({y:b.y+6,f:()=>{aBox(b.x,b.y,14,12,20,'#d03018','#8a3a20','#5a2010');if(b.flash>0)b.flash--}})}
 function floor(){const M=K3D.M;LEBEN.boden2();SPRUNG.boden2();ctx.save();for(let y=0;y<M.ny;y++){let a=0;for(let x=1;x<=M.nx;x++){const k=y*M.nx+a,c=k=>M.rp[k]>=0?9:M.lv[k];if(x<M.nx&&c(y*M.nx+x)===c(k))continue;const t=c(k);if(t){const y0=y*16,y1=y0+16,p=pj(a*20,y0),q=pj(x*20,y0),r=pj(x*20,y1),s=pj(a*20,y1);if(r.y>-5&&p.y<H+5)qd(p,q,r,s,t===9?'rgba(220,180,80,.3)':t===2?'rgba(255,255,255,.26)':'rgba(255,255,255,.12)')}a=x}}ctx.restore()}
 return Object.assign(ctxv,{hz,init,place,hero,fall,steer,lvl,targets,canHit,hitWall,broke,boom,world,free,egg,bot,mini,flat,floor,way,walk,los,nav,bl,objAt,field})})();
// ---------------------------------------------------------- VON AUSSEN EINGEHAENGT (nur bei Wv.v3 wirksam)
// Zielwahl: nichts, was zu hoch steht; Lebendes vor Mauern, Kisten und Faessern
{const n0=nearestMon;nearestMon=function(p,maxd,ex){if(!Wv||!Wv.v3)return n0(p,maxd,ex);
  const z=H3.hz(p),hero=!!p.isHero,rg=hero&&CHARS[p.ci].ranged,pen=hero?(rg?140:60):0;let nb=null,bs=1e9;
  for(const m of Wv.M){if(m.act==='die'||m.down||(ex&&ex.has(m)))continue;const d=dist(p,m)-MT[m.t].r;if(d>=maxd)continue;const e=H3.hz(m)-z;if(e>16.5||e<-16.5&&m.isCrate)continue;const s=d+(m.isCrate?pen:0)+(e<-16.5&&hero&&!rg?80:0);if(s<bs){bs=s;nb=m}}
  H3.tg=nb;return nb};
 const s0=zielW;zielW=function(p){s0(p);if(Wv&&Wv.v3&&!H3.tg&&p.la!=null){p.aim=p.la;if(Math.abs(Math.cos(p.la))>.15)p.f=Math.cos(p.la)>0?1:-1}};
 const c0=coopSpecial;coopSpecial=function(p){if(!Wv||!Wv.v3)return c0(p);H3.down=CHARS[p.ci].special==='shadowstep';try{c0(p)}finally{H3.down=false}}}
