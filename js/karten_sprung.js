// Fallen Thrones - 3D-Karten im 3 gegen 3: SPRUNGPLATTEN (Atlantis, Eiskrone) und PORTALE (Totenwald). Regeln, Bots, Online, flaches Bild
// Plaetze stehen in karten3d.js (sprung, portal), das 3D-Bild in karten_bild.js. Je Karte nur eine Sorte. Wirkt NUR, wenn Wv.v3 wahr ist.
// =====================================================================================
// Sprungplatte: drauftreten, im Bogen zum markierten Landeplatz. Portal: drauftreten, kurz eintauchen, am anderen Ende wieder heraus.
// Unterwegs (p.flug > 0, Bilder bis zum Ende) trifft einen nichts, und man kann selbst nichts tun. Wer die Prinzessin traegt, kann nur springen.
// Held: flug, fl = {x0,y0,z0,x,y,z,n,po}, fw = muss erst von der Platte herunter. Wv.lb.po[i] = Bilder, bis Paar i wieder offen ist; an[i] = Bilder bis jemand aus Portal i kommt
const SPRUNG=(()=>{
 const YS=1.25,R=13,DAUER=44,HOCH=72,TAUCH=34,ZU=120;
 const an=()=>!!(Wv&&Wv.arena&&Wv.v3&&Wv.lb&&K3D.M&&(K3D.M.sprung.length||K3D.M.portal.length)),lebt=q=>q&&!q.down&&!q.gone;
 const L=()=>Wv.lb,auf=(p,x,y,r)=>Math.hypot(p.x-x,(p.y-y)*YS)<r,traegt=p=>Wv.prin.some(q=>q.car===p.slot);
 function init(V){const n=K3D.M.portal.length;V.lb.po=new Array(n>>1).fill(0);V.lb.an=new Array(n).fill(0)}
 function los(p,x,y,n,po){Object.assign(p,{flug:n,fl:{x0:p.x,y0:p.y,z0:p.z,x,y,z:K3D.hAt(x,y),n,po},dash:0,rush:null,mv:null,buf:null,act:po?'idle':'dash',at:0,dashD:1,kvx:0,kvy:0,vz:0,eisx:0,eisy:0,fw:true});z1(po?'portal':'sprung')}
 const z1=k=>{const z=LEBEN.zaehl;z[k]=(z[k]||0)+1};
 // H3.hero ruft das zuerst: true = der Held ist unterwegs, sonst nichts mit ihm tun
 function unterwegs(p){if(!an())return false;if(p.flug>0){const f=p.fl,t=1-(--p.flug)/f.n;
   if(f.po){const h=.5;if(t<h){p.z=f.z0-Math.max(0,t/h-.35)*62}else{p.x=f.x;p.y=f.y;p.z=f.z-(1-(t-h)/h)*42}}
   else{p.x=f.x0+(f.x-f.x0)*t;p.y=f.y0+(f.y-f.y0)*t;p.z=f.z0+(f.z-f.z0)*t+HOCH*4*t*(1-t)}
   p.lx=p.x;p.ly=p.y;if(f.x!==f.x0)p.f=f.x>f.x0?1:-1;
   if(p.flug<=0){p.x=p.lx=f.x;p.y=p.ly=f.y;p.z=f.z;p.vz=0;p.fl=null;p.act='idle';p.ai&&(p.ai.way=null);ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'dust',x:p.x,y:p.y,d:-1});ev({k:'ring',x:p.x,y:p.y,r:f.po?34:26,c:f.po?'#c08aff':'#ffe14a'});ev({k:'sfx',s:f.po?'magic':'heavy'})}
   return true}
  if(Wv.phase!=='fight'||!lebt(p)||p.stun>0||p.drain||p.rush||isAtk(p)||p.z>K3D.hAt(p.x,p.y)+6)return false;const M=K3D.M;
  if(p.fw){if(!M.sprung.some(s=>auf(p,s.x,s.y,R+9))&&!M.portal.some(s=>auf(p,s[0],s[1],R+9)))p.fw=false;return false}
  for(const s of M.sprung)if(auf(p,s.x,s.y,R)){los(p,s.X,s.Y,DAUER,0);ev({k:'ring',x:s.x,y:s.y,r:30,c:'#ffe14a'});ev({k:'puff',x:s.x,y:s.y-6,c:M.flut?'#d8f8ff':'#fff0b0',n:16});ev({k:'sfx',s:'dash'});return true}
  for(let i=0;i<M.portal.length;i++){const s=M.portal[i],q=M.portal[i^1],j=i>>1;if(L().po[j]>0||!auf(p,s[0],s[1],R)||traegt(p))continue;p.x=s[0];p.y=s[1];los(p,q[0],q[1],TAUCH,1);L().po[j]=ZU+TAUCH;L().an[i^1]=TAUCH;
   for(const a of[s,q])ev({k:'ring',x:a[0],y:a[1],r:40,c:'#c08aff'});ev({k:'sfx',s:'magic'});return true}
  return false}
 // Unterwegs steht niemand in einer Gegnerliste, und kein Treffer zaehlt
 const e0=arEnemies;arEnemies=function(){e0();if(!an())return;const l=L();for(const k of['po','an'])for(let i=0;i<l[k].length;i++)if(l[k][i]>0)l[k][i]--;if(Wv.P.some(p=>p&&p.flug>0))Wv.en=Wv.en.map(E=>E.filter(m=>!(m.flug>0)))};
 const h0=hitArena;hitArena=function(p,m,base,o){return m&&m.flug>0?0:h0(p,m,base,o)};
 const p0=hurtP;hurtP=function(p,d,s){if(p&&p.flug>0)return;return p0(p,d,s)};
 const r0=arRespawn;arRespawn=function(p){p.flug=0;p.fl=null;r0(p)};
 // ---------------------------------------------------------- BOTS
 // Wegenetz: eine Platte fuehrt nur zu ihrem Landeplatz (Zelle -> Zelle)
 const kanten=()=>new Map(K3D.M.sprung.map(s=>[K3D.idx(s.x,s.y),K3D.idx(s.X,s.Y)]));
 // Portal nehmen, wenn es deutlich kuerzer ist: liefert den Platz des Portals oder null
 function umweg(p,x,y,tg,bd){if(!an()||!K3D.M.portal.length||p.fw||tg&&bd<170||traegt(p))return null;const P=K3D.M.portal,d=(a,b,c,e)=>Math.hypot(a-c,(b-e)*YS),g=d(p.x,p.y,x,y);for(let i=0;i<P.length;i++){if(L().po[i>>1]>40)continue;const a=P[i],b=P[i^1];if(d(p.x,p.y,a[0],a[1])+d(b[0],b[1],x,y)+70<g*.8)return a}return null}
 // ---------------------------------------------------------- ONLINE (Platz und Hoehe stehen schon im Schnappschuss)
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){if(Wv.P.some(p=>p&&p.flug>0))o.fg=Wv.P.map(p=>p&&p.flug||0);const l=L();if(l.po.some(v=>v>0))o.po=[l.po,l.an]}return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(!an())return;Wv.P.forEach((p,i)=>{if(p)p.flug=d.fg?d.fg[i]:0});const l=L();if(d.po)[l.po,l.an]=d.po;else{l.po.fill(0);l.an.fill(0)}};
 // ---------------------------------------------------------- BILD
 // Die getragene Prinzessin fliegt mit
 const mit=()=>{for(const q of Wv.prin){const c=q.st==='carried'&&Wv.P[q.car];q.z=c&&c.flug>0?c.z:undefined}};
 // zu(i) = 0 offen bis 1 gerade benutzt; fuer den Traeger der Prinzessin immer zu
 const zu=i=>{const me=Wv.P[mySlot()];return me&&traegt(me)?1:Math.min(1,L().po[i>>1]/ZU)},kommt=i=>L().an[i]>0;
 function boden2(){if(!an())return;const M=K3D.M,u=.5+.5*Math.sin(tick*.1);for(const s of M.sprung){gPoly(s.x,s.y,15,'#4a3a10','#ffe14a',2.5);gPoly(s.x,s.y,6+3*u,'#ffe14a',null);gPoly(s.X,s.Y,17,'rgba(255,225,74,.16)','#ffe14a',2);gPoly(s.X,s.Y,4,'#ffe14a',null);
   ctx.fillStyle='#ffe14a';for(let i=1;i<9;i++){const t=(i+tick*.03%1)/9,q=pj(s.x+(s.X-s.x)*t,s.y+(s.Y-s.y)*t);ctx.fillRect(q.x-1.5,q.y-HOCH*4*t*(1-t)*q.s-1.5,3,3)}}
  M.portal.forEach((s,i)=>{const z=zu(i),k=kommt(i);gPoly(s[0],s[1],17,z>0&&!k?'rgba(60,50,80,.7)':'rgba(150,80,255,.55)',k&&tick%8<4?'#ffffff':'#c08aff',3);if(!z||k)gPoly(s[0],s[1],5+9*u,null,'#e8d0ff',2)})}
 const d0=drawWPlayer;drawWPlayer=function(p){if(!(p&&p.flug>0)||!an()||A3D.on)return d0(p);ctx.save();ctx.translate(0,-Math.max(0,(p.z||0)-K3D.hAt(p.x,p.y)));try{d0(p)}finally{ctx.restore()}};
 const punkte=dot=>{if(!an())return;for(const s of K3D.M.sprung)dot(s.x,s.y,1.7,'#ffe14a');for(const s of K3D.M.portal)dot(s[0],s[1],2,'#c08aff')};
 return{an,init,HOCH,DAUER,unterwegs,kanten,umweg,mit,zu,kommt,boden2,punkte}})();
