// Fallen Thrones - SURVIVAL: der HAENDLER (Chat BAUTEN). Kommt nach jedem Boss (Welle 5, 10, ...) in der Pause und steht in der Nische (K3D.M.haendler).
// Figur: ein Knochenritter aus Wv.al (hd:1, keine neue Figur), dazu Stand, Umhang und Laterne aus bauten3d.js. Die Pause nach dem Boss ist dafuer EXTRA Bilder laenger.
// Jeder Spieler bekommt eigene 3 Waren aus WARE (wellen_handel.js, ohne ALTES BUCH: Karten gibt es im Survival nicht), je Ware hoechstens 2x.
// Preise wie im Wellenmodus: PREIS.ware(Welle) * Teamfaktor * Ware.p, jede schon gekaufte Ware +50%; NEU WUERFELN wie neuPreis. Bezahlt wird mit Wv.srv.geld[Platz].
// Wirkungen auf die Werte des 3D-Kampfs uebertragen (Rechnung nur beim Host): Kelch/Jaeger/Trommel als Schadensfaktor gegen Monster, Donnerhammer jeder 6. Treffer,
// Sanduhr und Fackel beim Kill, Spiegel haelt einen Monstertreffer ab, Frostkrone friert alle 8 s, Stiefel Tempo und Dash, Herz Leben, Feder Phoenix, Feldschmiede in survival_bau.js.
// Oeffnen: Tipp auf den Haendler, Knopf HAENDLER (Pause) oder Taste T. Gekaufte Waren als kleine Zeichen neben dem eigenen Lebensbalken (nur beim eigenen Helden).
// Online: der Gast schickt {t:'skf',j} (0..2 kaufen, 3 neu wuerfeln), der Host entscheidet; Angebot und Waren kommen mit dem Schnappschuss (shd, sit).
// Varianten B5 (BVAR in survival_bau.js): a KARTEN (drei grosse Karten ueber dem Bild), b SEITE (Leiste rechts, der Haendler bleibt sichtbar).
// =====================================================================================
const HAENDLER=(()=>{
 const EXTRA=600,LISTE=[...WARE.keys()].filter(i=>WARE[i].k!=='buch'),YS=K3D.YS;
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena;
 const S=()=>Wv.srv,gast=()=>NET.role==='guest',me=()=>Wv.P[mySlot()];
 const hat=(p,k)=>p&&p.it&&p.it[k]|0;
 const bossW=w=>w>0&&w%5===0;
 const pause=()=>an()&&Wv.phase==='fight'&&S().phase==='pause';
 const da=()=>pause()&&Wv.hdl?Wv.hdl:null;
 const team=()=>[1,1,.75,.6,.5][Math.min(4,Wv.P.filter(p=>p&&!p.gone).length)];
 const preis=(p,i)=>{const D=WARE[i];return rund(PREIS.ware(S().welle)*team()*D.p*(1+.5*hat(p,D.k)))};
 const neuPreis=s=>{const A=Wv.hdl&&Wv.hdl.A[s];return rund(PREIS.neu(S().welle)*team()*(1+(A?A.r:0)))};
 const ziehe=p=>LISTE.filter(i=>hat(p,WARE[i].k)<2).sort(()=>Math.random()-.5).slice(0,3);
 const ort=()=>{const M=K3D.M,q=M.haendler||[M.w/2,M.h/2];return{x:q[0],y:q[1]}};

 // ---------------------------------------------------------- HOST: kommen, gehen, kaufen
 function kommt(){const V=Wv,q=ort();V.hdl={x:q.x,y:q.y,f:q.x<K3D.M.w/2?1:-1,w:S().welle,A:V.P.map(p=>p&&!p.gone?{a:ziehe(p),b:[0,0,0],r:0}:0)};S().pt+=EXTRA;
  V.al.push({id:++V.mid,kind:'knight',o:-1,hd:1,knecht:0,   /* knecht 0: kein Lebensbalken */t:'knecht',team:0,x:q.x,y:q.y,z:K3D.hAt(q.x,q.y),f:V.hdl.f,vx:0,vy:0,act:'idle',at:0,cd:0,hp:1,maxhp:1,dm:0,sp:0,reich:0,life:1e9,flash:0});
  ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'DER HAENDLER IST DA!',c:'#ffd040',b:true});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:40,c:'#ffd040'});ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c080ff',n:26});ev({k:'sfx',s:'haendler'});SURV.ev({a:'haendler'})}
 function geht(){const V=Wv;if(V.hdl){const q=V.hdl;ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c080ff',n:20})}V.hdl=null;V.al=V.al.filter(a=>!a.hd)}
 function kauf(s,j){const V=Wv,p=V.P[s],H=da();if(!H||!p||p.gone)return false;const A=H.A[s];if(!A)return false;const G=S().geld;
  if(j===3){const c=neuPreis(s);if((G[s]|0)<c)return false;G[s]-=c;A.r++;A.a=ziehe(p);A.b=[0,0,0];ev({k:'sfx',s:'kauf'});SURV.ev({a:'kauf',s,neu:1});return true}
  if(!(j>=0&&j<3)||A.b[j]||A.a[j]==null)return false;const i=A.a[j],D=WARE[i],c=preis(p,i);if((G[s]|0)<c||hat(p,D.k)>=2)return false;G[s]-=c;A.b[j]=1;p.it=p.it||{};p.it[D.k]=(p.it[D.k]|0)+1;
  if(D.k==='herz'){p.st.hp*=1.35;recalcHP(p);p.hp=p.maxhp}else if(D.k==='stiefel')p.st.spd*=1.12;else if(D.k==='feder')p.st.phoenix=(p.st.phoenix||0)+1;
  ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:D.n+'!',c:D.c,b:true});ev({k:'ring',x:r1(p.x),y:r1(p.y),r:44,c:D.c});ev({k:'puff',x:r1(p.x),y:r1(p.y-12),c:D.c,n:20});ev({k:'sfx',s:'kauf'});SURV.ev({a:'kauf',s,w:D.k});return true}
 // jedes Bild beim Host: Haendler kommt nach dem Boss, geht mit der neuen Welle; Waren wirken
 function schritt(){const V=Wv,s=S();if(pause()&&bossW(s.welle)&&V.hdlW!==s.welle){V.hdlW=s.welle;kommt()}if(V.hdl&&!pause())geht();
  if(V.phase!=='fight')return;for(const p of V.P){if(!p||p.gone||p.down||!p.it)continue;
   if(hat(p,'stiefel')&&p.dcd>0&&V.frame%2===0)p.dcd--;
   const sp=hat(p,'spiegel');if(sp&&!p.spR&&++p.spT>=420/sp){p.spT=0;p.spR=1;ev({k:'ring',x:r1(p.x),y:r1(p.y),r:24,c:'#9fd8ff'})}
   const k=hat(p,'krone');if(k&&s.phase!=='pause'&&++p.krT>=480/k){p.krT=0;let n=0;for(const m of SURV.alle())if(m.act!=='die'&&m.act!=='rise'&&Math.hypot(m.x-p.x,(m.y-p.y)*YS)<84+(m.r||9)){hitArena(p,m,12,{chain:true,frz:90});n++}
    if(n){ev({k:'ring',x:r1(p.x),y:r1(p.y),r:84,c:'#d8f6ff'});ev({k:'puff',x:r1(p.x),y:r1(p.y-12),c:'#d8f6ff',n:24});ev({k:'sfx',s:'freeze'})}else p.krT=440}}}
 {const s0=stepArena;stepArena=function(){s0();if(an()&&!gast())try{schritt()}catch(e){console.error('HAENDLER',e)}}}
 // Der Haendler steht still und schaut zum naechsten Helden (nicht updAllies: der wuerde ihn zum Besitzer ziehen)
 {const u0=updAllies;updAllies=function(...r){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].hd){const a=V.al[0];a.at++;a.act='idle';let b=null,bd=1e9;for(const p of V.P)if(p&&!p.gone){const d=Math.hypot(p.x-a.x,p.y-a.y);if(d<bd){bd=d;b=p}}if(b)a.f=b.x>a.x?1:-1;return}return u0(...r)}}
 // Wirkung: Schaden der Helden an Monstern, Hammer, Kill-Waren
 {const h0=hitArena;hitArena=function(p,m,base,o={}){if(!an()||!m||!m.mon||!p||!p.isHero)return h0(p,m,base,o);const V=Wv;let t=0;for(const q of V.P)if(q&&!q.gone)t+=hat(q,'trommel');
   let f=1+.15*t;const k=hat(p,'kelch');if(k&&p.hp<p.maxhp*.4)f*=1+.6*k;const j=hat(p,'jaeger');if(j&&(m.el||m.boss))f*=1+.4*j;
   const hp0=m.hp,d=h0(p,m,base*f,o);if(!(d>0))return d;
   const h=hat(p,'hammer');if(h&&!(o&&o.chain)&&++p.haN>=6){p.haN=0;const w=1+S().welle*.08;for(const q of SURV.alle())if(q!==m&&q.act!=='die'&&Math.hypot(q.x-m.x,(q.y-m.y)*YS)<46)hitArena(p,q,20*h*w,{chain:true,kb:2,sx:m.x,sy:m.y});
    ev({k:'zap',p:[[r1(m.x),r1(m.y-110)],[r1(m.x),r1(m.y-26)]],c:'#9fb8ff'});ev({k:'ring',x:r1(m.x),y:r1(m.y),r:46,c:'#9fb8ff'});ev({k:'sfx',s:'zap'});if(m.act!=='die'&&m.hp>0)hitArena(p,m,30*h*w,{chain:true})}
   if(hp0>0&&m.hp<=0){const u=hat(p,'uhr'),fa=hat(p,'fackel');if(u){p.cd=Math.max(0,p.cd-28*u);if(p.cd2>0)p.cd2=Math.max(0,p.cd2-28*u)}if(fa&&!p.down)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.02*fa)}
   return d}}
 // Spiegelschild: ein Monstertreffer prallt ab
 {const u0=hurtP;hurtP=function(p,dmg,src){if(an()&&p&&p.isHero&&p.spR&&src&&src.mon&&!(p.inv>0)&&!p.down&&!p.gone){p.spR=0;p.spT=0;p.inv=20;ev({k:'ring',x:r1(p.x),y:r1(p.y),r:34,c:'#9fd8ff'});ev({k:'spark',x:r1(p.x),y:r1(p.y-22),c:'#cfefff'});ev({k:'num',x:r1(p.x),y:r1(p.y-50),v:'ABGEWEHRT',c:'#9fd8ff'});ev({k:'sfx',s:'block'});return}return u0(p,dmg,src)}}
 // Neue Runde: kein Haendler, keine Waren (die Helden sind neu)
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(Wv&&Wv.arena){Wv.hdl=null;Wv.hdlW=0}UI.auf=0;hudHaken();return r}}

 // ---------------------------------------------------------- BEDIENUNG
 const UI={auf:0,t0:0,wahl:0};
 const offen=()=>!!(UI.auf&&da()&&me()&&!me().gone);
 function auf(){if(!da())return;UI.auf=1;UI.t0=tick;UI.wahl=0;if(BAU.offen())BAU.zu();sfx('select')}
 function zu(){UI.auf=0}
 function tu(j){const s=mySlot(),p=me(),H=da();if(!H||!p)return;const A=H.A[s];if(!A)return;
  if(gast()){const c=j===3?neuPreis(s):A.a[j]!=null?preis(p,A.a[j]):1e9,ok=(S().geld[s]|0)>=c&&!(j<3&&A.b[j]);sfx(ok?'select':'block');sendHost({t:'skf',j})}else if(!kauf(s,j))sfx('block')}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='skf'){if(an())kauf(slot,d.j|0);return}h0(slot,d)}}
 // Wo was liegt: B5a drei Karten, B5b Leiste rechts
 function felder(){const B=BVAR.v('b5')==='b',F=[];
  if(B){const w=188,x=W+OX-w-6,y0=30;for(let j=0;j<3;j++)F.push({j,r:[x,y0+18+j*52,w,48]});F.push({j:3,r:[x,y0+18+3*52+2,w-50,24]});F.push({j:9,r:[x+w-46,y0+18+3*52+2,46,24]});return{B,x,y0,w,F}}
  const X=i=>W/2-202+i*136;for(let j=0;j<3;j++)F.push({j,r:[X(j),58,128,122]});F.push({j:3,r:[W/2-92,188,184,24]});F.push({j:9,r:[W/2+100,188,56,24]});return{B,F}}
 function stepUI(){if(!an()||scene!=='arena')return;const H=da();if(!H){UI.auf=0;return}const p=me();if(!p||p.gone)return;
  if(pressed.has('KeyT')){if(UI.auf)zu();else auf();return}
  if(!UI.auf){if(mouse.click&&typeof A3D!=='undefined'&&A3D.on&&!BAU.offen()&&!(typeof SHUD!=='undefined'&&SHUD.knopfDa&&SHUD.knopfDa())){const s=A3D.toScreen(H.x,H.y,K3D.hAt(H.x,H.y)+20);if(s&&s.s>0&&Math.hypot(mouse.x-s.x,(mouse.y-s.y)*.8)<Math.max(20,34*s.s)){mouse.click=false;auf()}}return}
  if(tick-UI.t0<6){mouse.click=false;return}
  const{F}=felder();let j=-1;['Digit1','Digit2','Digit3','Digit4'].forEach((k,n)=>{if(pressed.has(k))j=n});
  if(mouse.click){j=-2;for(const f of F)if(inR(...f.r)){j=f.j;break}mouse.click=false;if(j===-2&&BVAR.v('b5')==='a')j=-1}   // B5b: Tipp aufs Bild schliesst
  if(mouse.moved)for(const f of F)if(inR(...f.r))UI.wahl=f.j;
  if(j===9||j===-2)zu();else if(j>=0)tu(j)}
 {const s0=stepArena;stepArena=function(){try{stepUI()}catch(e){console.error('HAENDLER UI',e)}s0()}}
 if(typeof SURV!=='undefined')SURV.pause.knoepfe.push({n:'HAENDLER',c:'#ffd040',da:()=>!!da(),kann:()=>true,los:()=>offen()?zu():auf()});
 {const o0=overlayUp;overlayUp=function(){return!!(scene==='arena'&&offen())||o0()}}

 // ---------------------------------------------------------- ZEICHNEN
 const knopfF=(r,t,hv,aus,c)=>{const[x,y,w,h]=r;ctx.fillStyle=hv?'#f0d080':aus?'#4a4040':c||'#7ab0c0';HUDK.pfad(x-1.5,y-1.5,w+3,h+3,6);ctx.fill();ctx.fillStyle=hv?'#2a2110':'#121a22';HUDK.pfad(x,y,w,h,5);ctx.fill();ANZ.zeile(t,x+w/2,y+h/2-4,w-8,aus?'#8a7a70':'#ffffff')};
 function karte(j,r,p,A){const[x,y,w,h]=r,i=A.a[j];if(i==null)return;const D=WARE[i],c=preis(p,i),weg=A.b[j],ok=(S().geld[mySlot()]|0)>=c,n=hat(p,D.k),hv=UI.wahl===j&&!TOUCH.on;
  if(!weg){ctx.save();ctx.globalAlpha=.2+.12*Math.sin(tick*.1+j);ctx.fillStyle=D.c;HUDK.pfad(x-4,y-4,w+8,h+8,9);ctx.fill();ctx.restore()}
  ctx.fillStyle=hv?'#f0d080':weg?'#4a4436':D.c;HUDK.pfad(x-2,y-2,w+4,h+4,8);ctx.fill();ctx.fillStyle=hv?'#2a2110':'#17120a';HUDK.pfad(x,y,w,h,7);ctx.fill();
  ctx.save();ctx.globalAlpha=weg?.3:1;circ(ctx,x+w/2,y+26,19,shade(D.c,-.65));HANDEL.ware(D.k,x+w/2,y+26,D.c);ANZ.zeile(D.n,x+w/2,y+50,w-10,'#ffffff');ANZ.zeilen(D.d,x+w/2,y+63,w-12,4,10,'#d8ccb0');ctx.restore();
  ctx.fillStyle=weg?'#1e3a24':ok?'#4a3a10':'#3a1414';HUDK.pfad(x+6,y+h-21,w-12,16,5);ctx.fill();txt(weg?'GEKAUFT':(TOUCH.on?'':(j+1)+'  ')+c+'$',x+w/2,y+h-17,8,weg?'#7dff9a':ok?'#ffd040':'#ff8080','center',null);
  if(n&&!weg)txt('HAST '+n+'x',x+w/2,y+4,6,'#7dff9a','center',null)}
 function zeile(j,r,p,A){const[x,y,w,h]=r,i=A.a[j];if(i==null)return;const D=WARE[i],c=preis(p,i),weg=A.b[j],ok=(S().geld[mySlot()]|0)>=c,n=hat(p,D.k),hv=UI.wahl===j&&!TOUCH.on;
  ctx.fillStyle=hv?'#f0d080':weg?'#4a4436':shade(D.c,-.2);HUDK.pfad(x-1.5,y-1.5,w+3,h+3,7);ctx.fill();ctx.fillStyle=hv?'#2a2110':'#17120a';HUDK.pfad(x,y,w,h,6);ctx.fill();
  ctx.save();ctx.globalAlpha=weg?.3:1;circ(ctx,x+22,y+h/2,16,shade(D.c,-.65));HANDEL.ware(D.k,x+22,y+h/2,D.c,.85);txt(D.n,x+44,y+5,7,'#ffffff','left',null);ANZ.zeilen(D.d,x+44+(w-100)/2,y+17,w-100,3,9,'#d8ccb0');ctx.restore();
  ctx.fillStyle=weg?'#1e3a24':ok?'#4a3a10':'#3a1414';HUDK.pfad(x+w-52,y+h/2-8,46,16,5);ctx.fill();txt(weg?'OK':(TOUCH.on?'':(j+1)+' ')+c+'$',x+w-29,y+h/2-4,7,weg?'#7dff9a':ok?'#ffd040':'#ff8080','center',null);
  if(n&&!weg)txt('HAST '+n+'x',x+w-29,y+h/2+10,5,'#7dff9a','center',null)}
 function zeichne(){if(!offen())return;const p=me(),H=da(),A=H.A[mySlot()];if(!A)return;const L=felder(),g=S().geld[mySlot()]|0,rest=Math.max(0,Math.ceil(S().pt/60)),u=Math.min(1,(tick-UI.t0)/8),nr=neuPreis(mySlot());ctx.save();ctx.globalAlpha=u;
  if(L.B){const{x,y0,w}=L;ST.tafel(x-6,y0,w+12,230,{c:'#c8a050'});txt('DER HAENDLER',x+4,y0+5,9,'#f0d080','left',null);txt(g+'$',x+w-4,y0+6,8,'#ffd040','right',null);
   for(let j=0;j<3;j++)zeile(j,L.F[j].r,p,A);knopfF(L.F[3].r,(TOUCH.on?'':'4 ')+'NEU '+nr+'$',UI.wahl===3&&!TOUCH.on,g<nr);knopfF(L.F[4].r,'ZU',UI.wahl===9&&!TOUCH.on,false,'#a08060');
   txt('Noch '+rest+'s',x+w/2,y0+222,6,'#c8b890','center',null)}
  else{ctx.fillStyle='rgba(10,8,4,.8)';ctx.fillRect(-OX,0,CW,H);txt('DER HAENDLER',W/2,25,13,'#f0d080','center');txt('Kommt nach jedem Boss. Noch '+rest+'s',W/2,43,7,'#c8b890','center');
   circ(ctx,W/2+170,31,4.5,'#b08a1a');circ(ctx,W/2+170,31,3.4,'#ffd040');txt(String(g),W/2+179,27,8,'#ffd040');
   for(let j=0;j<3;j++)karte(j,L.F[j].r,p,A);knopfF(L.F[3].r,(TOUCH.on?'':'4  ')+'ANDERE WARE '+nr+'$',UI.wahl===3&&!TOUCH.on,g<nr);knopfF(L.F[4].r,'ZU',UI.wahl===9&&!TOUCH.on,false,'#a08060');
   txt(TOUCH.on?'Tippen zum Kaufen':'1 2 3 kaufen - 4 andere Ware - T zu',W/2,219,6,'#a89870','center')}
  ctx.restore()}
 // Hinweis ueber dem Haendler, solange das Fenster zu ist
 function schild(){const H=da();if(!H||offen()||typeof A3D==='undefined'||!A3D.on)return;const s=A3D.toScreen(H.x,H.y,K3D.hAt(H.x,H.y)+78);if(!s||!(s.s>0))return;const a=.75+.25*Math.sin(tick*.12);ctx.save();ctx.globalAlpha=a;
  HUDK.platte(s.x-34,s.y-9,68,14,{f:'#3a2a10',r:7,rand:'#ffd040'});txt(TOUCH.on?'HAENDLER':'T HAENDLER',s.x,s.y-6,6,'#ffe9a0','center',null);ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();if(an()&&scene==='arena'&&Wv.phase==='fight')try{schild();zeichne()}catch(e){console.error('HAENDLER zeichnen',e)}return r}}
 // Gekaufte Waren: kleine Zeichen rechts neben dem eigenen Lebensbalken (hud_kampf.js laedt nach dieser Datei: Haken beim Rundenstart)
 function hudHaken(){if(typeof HUDK==='undefined'||HUDK._hd)return;HUDK._hd=1;const b0=HUDK.balken;HUDK.balken=function(x,y,w,h,p,c,meins){const r=b0(x,y,w,h,p,c,meins);try{if(an()&&p&&p===me()&&p.it)zeichen(p,x+w/2+5,y+h/2)}catch(e){}return r}}
 function zeichen(p,x,y){let n=0;for(const D of WARE){const k=p.it[D.k]|0;if(!k)continue;const cx=x+7+n*13;circ(ctx,cx,y,6.4,'rgba(0,0,0,.6)');HANDEL.ware(D.k,cx,y,D.c,.32);if(k>1)txt('2',cx+5,y+1,5,'#ffffff','left',null);if(++n>=8)break}}

 // ---------------------------------------------------------- ONLINE: Haendler, Angebot und Waren im Schnappschuss
 // shd = 0 oder [x,y,f, je Platz 0 oder [a0,a1,a2,gekauft-Bits,r]]; sit = je Platz die Waren als Zeichenkette (Index in WARE, je Stueck ein Buchstabe)
 const IT=i=>String.fromCharCode(97+i);
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){const V=Wv,H=V.hdl;o.shd=H&&pause()?[r1(H.x),r1(H.y),H.f,...H.A.map(A=>A?[...A.a.map(i=>i==null?-1:i),A.b[0]|A.b[1]<<1|A.b[2]<<2,A.r]:0)]:0;
   if(V.P.some(p=>p&&p.it))o.sit=V.P.map(p=>{if(!p||!p.it)return'';let t='';WARE.forEach((D,i)=>{for(let k=0;k<(p.it[D.k]|0);k++)t+=IT(i)});return t})}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!V.srv)return;
   if('shd' in d){const z=d.shd;V.hdl=z?{x:z[0],y:z[1],f:z[2],A:z.slice(3).map(a=>a?{a:a.slice(0,3).map(i=>i<0?null:i),b:[a[3]&1,a[3]>>1&1,a[3]>>2&1],r:a[4]}:0)}:null}
   if(d.sit)d.sit.forEach((t,s)=>{const p=V.P[s];if(!p)return;const it={};for(const ch of t){const D=WARE[ch.charCodeAt(0)-97];if(D)it[D.k]=(it[D.k]|0)+1}p.it=it})}}
 return{malen:()=>{schild();zeichne()},offen,auf,zu,da,kauf,preis,neuPreis,hat,felder,UI,LISTE,EXTRA,schritt}})();
