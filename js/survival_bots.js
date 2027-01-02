// Fallen Thrones - SURVIVAL: MITSPIELER, die der Computer steuert (Chat FILM UND THRON). Echte Helden (p.bot) mit den Bots des 3 gegen 3 (H3.bot, TB, SPIEL). Rechnet nur der Host.
// Teil 1 WER: drei Plaetze, jeder an oder aus, dazu ihre Helden. Gespeichert in davud_mit (an = Schalter je Platz, n = wie viele an sind, c = Helden). Alte Werte ohne an: die ersten n sind an. Nie gewaehlt: Nummer 1 und 2 sind an, so wie der Film sie zeigt.
// Der Film des Startbilds, der Einstieg aus dem Film, die Wartelobby und die Runde nehmen alle dabei(): genau die eingeschalteten.
// Teil 2 KAMPF: Monster als Ziele, Spezial, Dash, Ultimate, Ausweichen (rote Kreise, Tinte, Blitze, Anlauf der Krabbe), beim Menschen bleiben, in der Pause beiseite gehen.
// Teil 3 REGELN: bauen und kaufen nichts, ihr Geld geht zu gleichen Teilen an die Menschen (Haken in SURV geld), in der Pause druecken sie selbst BEREIT (botsBereit in survival_wellen.js). Sie zaehlen halb in SWEL.team.
// Teil 4 BEDIENUNG: Auswahl auf dem Startbild und in der Wartelobby (J2a Zaehler, J2b Koepfe), dazu die zwei Mitstreiter in der Heldenauswahl.
// cfg.srv.bt = je Platz 1, wenn dort ein Mitspieler steht (sein Held in cfg.c). Online schickt der Host die Liste in der Lobby mit (mt).
// =====================================================================================
const SBOT=(()=>{
 const YS=1.25,KEY='davud_mit',MAXN=3,TEAM=[0,8,4,10,1,3,2,5,7,9];
 const an=()=>typeof SURV!=='undefined'&&SURV.an();
 // ---------------------------------------------------------- TEIL 1: WER
 let D=null;
 function da(){if(D)return D;let o=null;try{o=JSON.parse(store.get(KEY))}catch(e){}o=o&&typeof o==='object'?o:{};const c=Array.isArray(o.c)?o.c:[];
  const n=Number.isInteger(o.n)?clamp(o.n,0,MAXN):2,s=Array.isArray(o.an)&&o.an.length===MAXN?o.an.map(v=>v?1:0):[0,1,2].map(i=>i<n?1:0);
  return D={n:s.filter(Boolean).length,an:s,c:[0,1,2].map(i=>HWAHL.da(c[i])?c[i]:null)}}
 const sichern=()=>store.set(KEY,JSON.stringify(da()));
 // Drei verschiedene Helden, keiner davon in weg (die Helden der Menschen). Selbst gewaehlte zuerst, der Rest aus TEAM
 function helden(weg){const W0=new Set(Array.isArray(weg)?weg:[weg]),o=[null,null,null],A=da();
  A.c.forEach((c,i)=>{if(c!=null&&!W0.has(c)&&(c<12||typeof NEU5==='undefined'||srv3())){o[i]=c;W0.add(c)}});
  for(let i=0;i<3;i++)if(o[i]==null){const c=TEAM.find(q=>!W0.has(q));o[i]=c;W0.add(c)}return o}
 const netz=()=>!!sel&&scene==='select'&&sel.ctrl==='online',kann=()=>!netz()||NET.role==='host';
 const ichCi=()=>scene==='select'&&sel?sel.c[mySlot()]:ZULETZT.da().h;
 // Schalter je Platz. Online faengt jeder Raum ohne Mitspieler an, allein gilt der gemerkte Wert
 const schalter=()=>netz()?sel.mitA||(sel.mitA=[0,0,0]):da().an,zahl=()=>schalter().filter(Boolean).length;
 function setzAn(j,v){schalter()[j]=v?1:0;if(!netz()){da().n=zahl();sichern()}melde()}
 // Auf n Mitspieler bringen: der erste freie Platz geht an, der letzte belegte aus
 function setzZahl(n){n=clamp(n,0,MAXN);const S=schalter();while(zahl()<n)S[S.indexOf(0)]=1;while(zahl()>n)S[S.lastIndexOf(1)]=0;if(!netz()){da().n=n;sichern()}melde()}
 // Nummern der eingeschalteten Plaetze und ihre Helden
 const dran=()=>[0,1,2].filter(i=>schalter()[i]),dabei=weg=>{const L=helden(weg);return dran().map(i=>L[i])};
 const melde=()=>{if(NET.role==='host'&&sel)broadcastLobby()};
 // Held j (0 bis 2) festlegen. Hat ihn schon ein anderer Mitspieler, tauschen die beiden
 function setzHeld(j,ci,ich=ichCi()){const L=helden(ich),k=L.indexOf(ci);if(k>=0&&k!==j)L[k]=L[j];L[j]=ci;da().c=L;sichern();melde()}
 const weg=j=>setzAn(j,0);
 // Besetzung der Wartelobby: fuellt c fuer die Plaetze der Mitspieler und liefert bt. Menschen gehen vor, zusammen hoechstens vier
 function plaetze(hum,c){const bt=PLAETZE.map(()=>0),n=hum.filter(Boolean).length,F=PLAETZE.filter(s=>!hum[s]);
  const L=NET.role==='guest'?(sel.mtL||[]):dabei(PLAETZE.filter(s=>hum[s]).map(s=>c[s]));
  L.slice(0,Math.max(0,4-n)).forEach((ci,i)=>{const s=F[i];if(s==null)return;bt[s]=1;c[s]=ci});return bt}
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='lobby'&&sel&&sel.srv){const h=PLAETZE.filter(s=>sel.present[s]);o.mt=dabei(h.map(s=>sel.c[s])).slice(0,Math.max(0,4-h.length))}return a0(o)}}
 {const o0=onGuestData;onGuestData=function(d){o0(d);if(d&&d.t==='lobby'&&sel)sel.mtL=Array.isArray(d.mt)?d.mt.filter(c=>CHARS[c]).slice(0,3):[]}}

 // ---------------------------------------------------------- TEIL 2: KAMPF
 const ab=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS),Z=Math.random,S=a=>a[Wv.df??1],mit=p=>!!p&&p.bot&&!p.feind&&an(),lebt=p=>p&&!p.down&&!p.gone;
 const menschen=()=>Wv.P.filter(p=>p&&!p.bot&&!p.gone),pause=()=>Wv.srv.phase==='pause';
 const geht=(p,x,y)=>H3.walk(p.x,p.y,p.z,x,y,10);
 // Die Bots zielen nur auf Gegner mit isHero genau und nehmen nur gegen sie Spezial und Dash. Sie bekommen das Monster darum durch diese Huelle zu sehen (alle Werte kommen vom Monster selbst)
 const HU=new WeakMap(),huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h};
 // Ziel: das naechste Monster, das bisherige lieber, eine andere Hoehe kostet, Schuetzen zaehlen fuer Fernkaempfer etwas mehr
 function ziel(p,A){let b=null,bs=1e9;for(const m of Wv.al){if(!SURV.lebt(m)||m.act==='rise'&&!m.boss)continue;const d=ab(p,m)-(m.boss?24:0),s=d+(Math.abs(H3.hz(m)-H3.hz(p))>16?70:0)-(A.mz===m.id?35:0)+(m.hp<m.maxhp*.3?-15:0);if(s<bs){bs=s;b=m}}
  A.mz=b?b.id:-1;return b?huelle(b):null}
 function naechster(p){let b=null,bd=1e9;for(const q of Wv.P)if(lebt(q)&&!q.bot){const d=ab(p,q);if(d<bd){bd=d;b=q}}return b}
 // Pause (oder kein Monster zu sehen): lose beim Menschen stehen, nie direkt neben ihm, nicht beim Haendler, nicht auf einem anderen Mitspieler
 function warte(p,A,h){if(!h)return[p.x,p.y];const d=ab(p,h),eng=d<34;
  if(A.wo&&!eng&&ab({x:A.wo[0],y:A.wo[1]},h)<130&&Wv.frame-A.wf0<900)return A.wo;
  if(!A.wo&&!eng&&d<110){A.wo=[p.x,p.y];A.wf0=Wv.frame;return A.wo}
  const hd=K3D.M.haendler,w0=eng?Math.atan2((p.y-h.y)*YS,p.x-h.x):p.slot*2.1+.6;
  for(const r of[66,84,50])for(const w of[0,.7,-.7,1.4,-1.4,2.2,-2.2,3.1]){const x=h.x+Math.cos(w0+w)*r,y=h.y+Math.sin(w0+w)*r/YS;
   if(!H3.walk(h.x,h.y,h.z,x,y)||hd&&Math.hypot(x-hd[0],(y-hd[1])*YS)<52||Wv.P.some(q=>q&&q!==p&&q.bot&&!q.gone&&q.ai&&q.ai.wo&&Math.hypot(q.ai.wo[0]-x,(q.ai.wo[1]-y)*YS)<30))continue;A.wo=[x,y];A.wf0=Wv.frame;return A.wo}
  A.wo=[p.x,p.y];A.wf0=Wv.frame;return A.wo}
 // Wegziel. null = H3.bot geht selbst auf das Ziel los
 function wohin(p,A,tg,bd){const h=naechster(p);if(!tg||pause())return warte(p,A,h);A.wo=null;const d=h?ab(p,h):0;
  if(h&&d>300&&bd>120)return[h.x,h.y];if(bd<440)return null;return h&&d>200?[h.x,h.y]:[tg.x,tg.y]}
 // Rueckzug mit wenig Leben: dorthin, wo am wenigsten Monster sind, lieber zu den anderen. Danach stehen und heilen
 function rueck(p,A,tg,bd){const h=p.hp/p.maxhp;if(h>=.55)A.sr=0;else if(h<.28&&!A.sr)A.sr=Z()<S([.5,.8,1])?1:0;if(!A.sr||!tg)return null;if(bd>170)return[p.x,p.y,36];
  if(A.fl&&Wv.frame<A.ft&&Math.hypot(A.fl[0]-p.x,A.fl[1]-p.y)>10)return[A.fl[0],A.fl[1],30];
  const M=SURV.alle(),F=Wv.P.filter(q=>q!==p&&lebt(q));let b=null,bw=-1e9;for(let i=0;i<12;i++){const a=i*Math.PI/6,x=p.x+Math.cos(a)*80,y=p.y+Math.sin(a)*64;if(!geht(p,x,y))continue;
   let w=Math.min(170,...M.map(m=>Math.hypot(m.x-x,(m.y-y)*YS)));if(F.length)w-=Math.min(...F.map(q=>Math.hypot(q.x-x,(q.y-y)*YS)))*.12;if(w>bw){bw=w;b=[x,y]}}
  if(!b)return null;A.fl=b;A.ft=Wv.frame+45;return[b[0],b[1],30]}
 // ---- Ausweichen. Je Gefahr und Mitspieler faellt die Entscheidung einmal. spaet = so viele Bilder braucht er zum Reagieren
 const AUS=[.5,.75,.92],SPAET=[16,10,6],DASH=[.1,.3,.55],ENT=new WeakMap();
 const klug=(q,p)=>{let m=ENT.get(q);if(!m)ENT.set(q,m={});return m[p.slot]??(m[p.slot]=Z()<S(AUS)?1:0)};
 function weich(p,o,A){if(p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0){A.aw=null;return}const V=Wv;
  const los=(a,t,eil)=>{let g=null;for(const w of[0,.5,-.5,1,-1,1.6,-1.6]){const x=Math.cos(a+w),y=Math.sin(a+w);if(geht(p,p.x+x*18,p.y+y*15)){g=[x,y];break}}if(!g)return false;A.aw={x:g[0],y:g[1],t:Math.ceil(t)};
    if(eil&&!(p.dcd>0)&&!o.special&&Z()<S(DASH)){o.dash=true;o.light=false;o.zx=g[0];o.zy=g[1]}return true};
  const kreis=(q,x,y,r,rest)=>{const d=Math.hypot(p.x-x,(p.y-y)*YS);if(d>=r)return false;return los(d<2?p.slot*2+1:Math.atan2((p.y-y)*YS,p.x-x),Math.min(40,(r-d)/1.5+4),rest<16)};
  const bahn=(x,y,vx,vy,r,weit)=>{const v=Math.hypot(vx,vy);if(!(v>=.05))return false;const X=p.x-x,Y=(p.y-y)*YS,l=(X*vx+Y*vy)/v,k=(Y*vx-X*vy)/v;if(l<-6||l>weit||Math.abs(k)>r)return false;return los(Math.atan2(vy,vx)+(k>=0?1:-1)*Math.PI/2,(r-Math.abs(k))/1.5+5,l/v<14)};
  if(!A.aw)for(const q of V.proj){if(q.dead)continue;
   if(q.t==='a_mwarn'){if(q.age<S(SPAET)||!klug(q,p))continue;if(kreis(q,q.x,q.y,q.r+13,(q.la||40)-q.age))break}
   else if(q.t==='a_mtinte'||q.t==='a_mlava'||MON.MEIDE&&MON.MEIDE[q.t]){if(klug(q,p)&&kreis(q,q.x,q.y,q.r+4,99))break}
   else if(q.mon!=null&&(q.vx||q.vy)){if(klug(q,p)&&bahn(q.x,q.y,q.vx,q.vy*YS,(q.r||7)+13,Math.hypot(q.vx,q.vy*YS)*26))break}}
  if(!A.aw)for(const m of V.al){if(!m.mon||m.act==='die')continue;
   if(m.ma==='anlauf'&&m.at>=S(SPAET)){const li=m.li,k=li||(m.zx*1000+m.zy|0);if(m.akz!==k){m.akz=k;m.akl={}}if((m.akl[p.slot]??(m.akl[p.slot]=Z()<S(AUS)?1:0))&&(li?bahn(m.x,m.y,m.sx,m.sy,m.r+16,Math.hypot(li.vx,li.vy*YS)+20):bahn(m.x,m.y,m.zx-m.x,(m.zy-m.y)*YS,m.r+16,150)))break}   // li: Muschelritter und Haikrieger zeigen ihren Sturm als Linie (a_mlinie), Richtung in sx,sy
   else if(m.ma==='sturm'&&m.akl&&m.akl[p.slot]&&bahn(m.x,m.y,m.sx,m.sy,m.r+16,120))break}
  const a=A.aw;if(!a)return;if(a.t--<=0||!geht(p,p.x+a.x*12,p.y+a.y*10)){A.aw=null;return}o.ax=a.x;o.ay=a.y}
 // Ultimate: gegen drei Monster, gegen den Boss oder in Not. arena_ulti.js fragt sonst nur nach Helden
 function ulti(p,o){if(!(p.uc>=100)||p.act==='ult'||p.stun>0||pause())return;const R=AU.U[p.ci].R,hz=H3.hz(p);let n=0,b=false;for(const m of Wv.al)if(SURV.lebt(m)&&m.act!=='rise'&&ab(p,m)-(m.boss?20:0)<R*.85&&Math.abs(H3.hz(m)-hz)<=16){n++;if(m.boss)b=true}
  if((b||n>=3||n&&p.hp<p.maxhp*.35)&&Z()<.08)o.ulti=true}
 // ---- Einhaengen: nur fuer Mitspieler im Survival, sonst laeuft alles wie im 3 gegen 3
 {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>mit(p)?ziel(p,A):z0(p,A,tg,bd)}
 {const b0=SPIEL.bot;SPIEL.bot=(p,A,tg,bd)=>mit(p)?wohin(p,A,tg,bd):b0(p,A,tg,bd)}
 {const w0=TB.weg;TB.weg=(p,A,tg,bd,tr,z)=>mit(p)?rueck(p,A,tg,bd):w0(p,A,tg,bd,tr,z)}
 {const h0=TB.hilf;TB.hilf=(p,A,tr)=>mit(p)?null:h0(p,A,tr)}
 {const e0=TB.weich;TB.weich=(p,o,A)=>mit(p)?weich(p,o,A):e0(p,o,A)}
 {const b0=botIn;botIn=function(p){const o=b0(p);if(mit(p)&&lebt(p)){o.build=false;ulti(p,o)}return o}}

 // ---------------------------------------------------------- TEIL 3: REGELN
 // Geld eines Mitspielers: zu gleichen Teilen an die Menschen, ein Rest bleibt fuer das naechste Mal stehen. false = kein Mitspieler
 function geld(s,n){const p=Wv.P[s];if(!p||!p.bot)return false;const L=menschen(),Q=Wv.srv;if(!L.length)return true;Q.mr=(Q.mr||0)+n;const g=Math.floor(Q.mr/L.length);if(g>0){Q.mr-=g*L.length;for(const h of L)SURV.geld(h.slot,g)}return true}
 // Startplaetze: erst die Menschen (survival.js zaehlt nur sie), dahinter die Mitspieler
 {const x0=arSpawnXY;arSpawnXY=function(p){x0(p);const V=Wv;if(!p.bot||!V||!V.srv)return;const L=SURV.start(),i=V.P.filter(q=>q&&(!q.bot||q.slot<p.slot)).length,q=L[i%L.length];p.x=q[0]+(i>=L.length?12:0);p.y=q[1];p.f=1}}
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(an())for(const p of Wv.P)if(p&&p.bot)arSpawnPos(p);return r}}

 // ---------------------------------------------------------- TEIL 4: BEDIENUNG
 // J2a: Zeile mit Zaehler (tippen schaltet weiter), in der Lobby wechselt ein Tipp auf den Mitspieler reihum den Helden. J2b (Empfehlung): drei Koepfe, ein Tipp oeffnet die Auswahl
 let art='b';try{const q=/[?&]j2=([ab])/.exec(location.search);if(q)art=q[1]}catch(e){}
 const kopf=(ci,x,y,g,al=1)=>{const F=typeof B3D!=='undefined'&&B3D.foto(ci,'kopf');ctx.save();ctx.globalAlpha*=al;ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.clip();const q=ctx.createLinearGradient(0,y-g/2,0,y+g/2);q.addColorStop(0,'#3a86a8');q.addColorStop(1,'#0c2030');ctx.fillStyle=q;ctx.fillRect(x-g/2,y-g/2,g,g);
  if(F)ctx.drawImage(F,x-g*.58,y-g*.6,g*1.16,g*1.16);else{const C=CHARS[ci],k=g/46;drawFighter(ctx,C,x,y+g*.62+18*k,1,IDLE,k*1.25)}ctx.restore()};
 const plus=(x,y,g,c)=>{ctx.save();ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.setLineDash([2.5,2.5]);ctx.beginPath();ctx.arc(x,y,g/2-.6,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-g*.2,y);ctx.lineTo(x+g*.2,y);ctx.moveTo(x,y-g*.2);ctx.lineTo(x,y+g*.2);ctx.stroke();ctx.restore()};
 const ring=(x,y,g,c)=>{ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.stroke()};
 const ZT=['ALLEIN','1 MITSPIELER','2 MITSPIELER','3 MITSPIELER'];
 // ---- Startbild: Zeile in den Einstellungen rechts (menuEinst, menuStell in menue.js)
 const zeile=()=>['mit','MITSPIELER',ZT[da().n],da().n?'#7dff9a':'#a8c4d0'];
 const kx=(q,i)=>q.x+q.w-14-(2-i)*24;
 function stell(q){if(art==='a'||!q){setzZahl((da().n+1)%4);sfx('tick');return}
  const i=mouse.click?[0,1,2].find(i=>Math.abs(mouse.x-kx(q,i))<12):null;if(i==null){setzZahl((da().n+1)%4);sfx('tick');return}
  if(!da().an[i]){setzAn(i,1);sfx('select')}else auf(i)}
 // Malt den Inhalt der Zeile fuer J2b. false = die uebliche Zeile (J2a)
 function malZeile(q,hi){if(art==='a')return false;const L=helden(ichCi()),{n,an:S}=da(),fr=S.indexOf(0),cy=q.y+q.h/2;const e=q.h<30?2:0;ANZ.zeile('MITSPIELER',q.x+7,q.y+6,45,'#a3c0cc','left',6);ANZ.zeile(n?n+' DABEI':'ALLEIN',q.x+7,q.y+18-e,45,n?'#7dff9a':'#ffffff','left');
  for(let i=0;i<3;i++){const x=kx(q,i);if(S[i]){kopf(L[i],x,cy,21);ring(x,cy,21,'#7dff9a')}else plus(x,cy,20,i===fr?'#cfe6ee':'#5f8090')}return true}
 // ---- Auswahlfenster (Startbild und Lobby): alle Helden, ENTFERNEN, ZURUECK
 let W1=null;   // {j, t}
 function auf(j){W1={j,t:tick,sc:scene};sfx('select')}
 const offen=()=>{if(W1&&W1.sc!==scene)W1=null;return !!W1};
 const HL=()=>typeof NEU5!=='undefined'?HWAHL.alle():HWAHL.grund(),HN=()=>HL().length;
 const felder=()=>{const L=HL(),n=L.length,z=Math.ceil(n/2),g=40,w=z*g+16,x=W/2-w/2,y=62,F=[];for(let i=0;i<n;i++)F.push([L[i],x+8+(i%z)*g+(i>=z&&n%2?g/2:0),y+24+(i/z|0)*50,g-3,46]);return{x,y,w,h:158,F,weg:[x+8,y+130,96,20],zu:[x+w-104,y+130,96,20]}};
 function stepWahl(){const f=felder();stepDJ();if(tick-W1.t<4){mouse.click=false;return}
  if(anyP(['Escape'])||clickR(...f.zu)){W1=null;sfx('tick');mouse.click=false;return}
  if(clickR(...f.weg)){const j=W1.j;W1=null;weg(j);sfx('tick');mouse.click=false;return}
  for(const[i,x,y,w,h]of f.F)if(clickR(x,y,w,h)){if(belegt().includes(i)){sfx('block');mouse.click=false;return}setzHeld(W1.j,i);W1=null;sfx('select');charSfx(i);mouse.click=false;return}
  if(mouse.click&&!inR(f.x,f.y,f.w,f.h)){W1=null;sfx('tick')}mouse.click=false}
 const belegt=()=>scene==='select'&&sel?PLAETZE.filter(s=>sel.present[s]).map(s=>sel.c[s]):[ZULETZT.da().h];
 function malWahl(){const f=felder(),e=ease(clamp((tick-W1.t)/8,0,1)),B=belegt(),L=helden(B),j=W1.j;ctx.save();ctx.globalAlpha*=e;ctx.fillStyle='rgba(2,8,16,.62)';ctx.fillRect(-OX,0,CW,H);ST.tafel(f.x,f.y,f.w,f.h,{c:'#3f7088',bg:'rgba(5,13,23,.96)'});ST.gross('MITSPIELER '+(j+1),W/2,f.y+6,12,'#ffe9a0');
  for(const[i,x,y,w,h]of f.F){const ich=B.includes(i),k=L.indexOf(i),da_=k>=0&&!!schalter()[k];ctx.save();if(ich)ctx.globalAlpha*=.35;kopf(i,x+w/2,y+18,34);ring(x+w/2,y+18,34,k===j?'#ffd040':da_?'#7dff9a':'#2d5266');ANZ.zeile(CHARS[i].short,x+w/2,y+38,w,k===j?'#ffe48a':'#d8e8ee',undefined,CHARS[i].short.length>8?5:6);ctx.restore()}
  ST.knopf(...f.weg,'ENTFERNEN',{g:7});ST.knopf(...f.zu,'ZURUECK',{g:7});ctx.restore()}
 {const s0=stepMenu;stepMenu=function(){return offen()?stepWahl():s0()}}
 {const s0=stepSelect;stepSelect=function(){return offen()?stepWahl():s0()}}
 {const d0=drawMenu;drawMenu=function(){d0();if(offen())malWahl()}}
 {const d0=drawSelect;drawSelect=function(){d0();if(offen())malWahl()}}
 // ---- Wartelobby: Tipp auf einen Platz. true = erledigt. R = Reihenfolge der Plaetze, b = Besetzung
 const xf=r=>[r[0]+r[2]-15,r[1]-3,18,16];
 function lobby(R,b,platz){if(!kann())return false;const D1=dran();let k=-1;for(let i=0;i<4;i++){const s=R[i];if(s==null||b.hum[s])continue;const r=platz(i);
   if(!b.bt[s]){if(clickR(...r)){setzZahl(zahl()+1);sfx('select');mouse.click=false;return true}continue}const j=D1[++k];if(j==null)continue;
   if(clickR(...xf(r))){weg(j);sfx('tick');mouse.click=false;return true}
   if(clickR(r[0],r[1]-96,r[2],r[3]+96)){mouse.click=false;if(art==='b'){auf(j);return true}const B=belegt(),L=helden(B),A=HL();let c=L[j];do c=HWAHL.weiter(c,1,A);while(B.includes(c)||dran().some(q=>L[q]===c));setzHeld(j,c);sfx('tick');return true}}
  return false}
 function malX(r){if(!kann())return;const[x,y,w,h]=xf(r),cx=x+w/2,cy=y+h/2;circ(ctx,cx,cy,7,'#02101c');circ(ctx,cx,cy,6,'#7a2a2a');ctx.strokeStyle='#ffd8d0';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(cx-2.4,cy-2.4);ctx.lineTo(cx+2.4,cy+2.4);ctx.moveTo(cx+2.4,cy-2.4);ctx.lineTo(cx-2.4,cy+2.4);ctx.stroke()}

 // ---- HELDENAUSWAHL im SURVIVAL (Wunsch des Nutzers 22.12.): unten stehen DU und die Mitstreiter. Antippen waehlt aus, dann oben einen Helden nehmen. Nochmal antippen schaltet den Mitstreiter aus, der naechste Tipp wieder ein.
 // Nummer 3 (nur ueber das Startbild oder die Wartelobby) steht hier, wenn er beim Oeffnen an ist. RUHE: so viele Schritte zaehlt ein zweiter Tipp auf dasselbe Feld nicht (Doppeltipp)
 const RUHE=30;
 const leiste=()=>scene==='select'&&!!sel&&!!sel.srv&&sel.ctrl!=='online'&&!sel.wsel&&!stageMode(),reihe=()=>(sel.m3=sel.m3||!!da().an[2])?[0,1,2,3]:[0,1,2],cf=i=>sel.m3?[92+i*75,247,72,21]:[92+i*100,247,96,21];
 let echt=null;   // beim Malen steht der Mitstreiter kurz in sel.c[0], dann ist hier der eigene Held
 const wer=i=>{const c=echt??sel.c[0];return i?helden(c)[i-1]:c},an1=i=>!i||!!da().an[i-1];
 const titel=()=>sel.mS>0&&leiste()?'SURVIVAL - WAEHLE MITSTREITER '+sel.mS:'SURVIVAL - WAEHLE DEINEN HELDEN';
 const zeig=i=>{sel.mS=i;sel.desc=wer(i);sel.tab=-1;sel.tt=0};
 function tippe(i){if(sel.mI===i&&tick-sel.mT<RUHE)return;sel.mI=i;sel.mT=tick;
  if(i&&an1(i)&&sel.mS===i){setzAn(i-1,0);zeig(0);sfx('tick');return}   // aus: zurueck zum eigenen Helden
  if(i&&!an1(i))setzAn(i-1,1);zeig(i);sfx('select')}
 function stepLeiste(s0){for(const i of reihe())if(clickR(...cf(i))){tippe(i);mouse.click=false;break}
  if(sel.mS&&!an1(sel.mS))zeig(0);
  const m=sel.mS|0;if(!m)return s0();const c=wer(m),nimm=i=>{setzHeld(m-1,i,sel.c[0]);sel.desc=i;sel.ct=tick;sel.tt=0;sfx('tick')};
  for(const[K,d]of[[['KeyA','ArrowLeft'],-1],[['KeyD','ArrowRight'],1]])if(anyP(K)){let i=c;do i=HWAHL.weiter(i,d);while(i===sel.c[0]);nimm(i);for(const k of K)pressed.delete(k)}
  if(mouse.click)for(const i of HWAHL.liste())if(FAECHER.trifft(i,mouse.x,mouse.y)){mouse.click=false;if(i===sel.c[0]){sfx('block');say('Das ist schon dein Held')}else if(i===c){zeig(0);sfx('select')}else nimm(i);break}
  const a=AEVO.step;AEVO.step=()=>{};try{s0()}finally{AEVO.step=a}}   // Entwicklungen waehlt man nur fuer sich selbst
 function malLeiste(){const R=reihe(),eng=R.length>3;for(const i of R)if(i&&an1(i)){const x=PX(wer(i))+31*KS(wer(i)),y=PY(wer(i))+5;circ(ctx,x,y,5.4,HUDK.DUN);circ(ctx,x,y,4.5,'#2a8a50');txt(String(i),x+.3,y-3,6,'#ffffff','center',null)}
  for(const i of R){const[x,y,w,h]=cf(i),c=wer(i),j=(sel.mS|0)===i,an=an1(i),cy=y+h/2-.5,n=(eng?'MITSTR. ':'MITSTREITER ')+i;ST.form(x,y,w,h,{art:!an?'aus':j?'an':'norm',r:5});
   if(!an){kopf(c,x+12,cy,17);circ(ctx,x+12,cy,8.6,'rgba(16,24,30,.78)');ring(x+12,cy,17,'#5a6870');txt(n,x+24,y+3.5,5,'#7f8d96','left',null);txt('AUS',x+24,y+10.5,7,'#a9b6be','left',null);continue}
   kopf(c,x+12,cy,17);ring(x+12,cy,17,i?'#7dff9a':'#ffd040');txt(i?j?eng?'TIPP: AUS':'NOCHMAL: AUS':n:'DU',x+24,y+3.5,5,j?'#fff2c0':'#a3c0cc','left',null);ANZ.zeile(CHARS[c].short,x+24,y+10.5,w-28,'#ffffff','left',7);if(j)ST.rahmen(x,y,w,h,5,'#ffe48a')}}
 {const s0=stepSelect;stepSelect=function(){return leiste()&&!offen()?stepLeiste(s0):s0()}}
 {const d0=drawSelect;drawSelect=function(){if(!leiste())return d0();const m=sel.mS|0,c=sel.c[0];if(m){const a=AEVO.an;const w=wer(m);echt=c;sel.c[0]=w;AEVO.an=()=>false;try{d0()}finally{sel.c[0]=c;echt=null;AEVO.an=a}}else d0();malLeiste()}}

 return{leiste,wer,titel,da,helden,dabei,zahl,setzAn,setzZahl,setzHeld,weg,plaetze,kann,geld,menschen,zeile,stell,malZeile,lobby,malX,auf,offen,kopf,plus,ring,belegt,art:v=>v?art=v:art,neu:()=>{D=null},ziel,ZT,HN}})();
