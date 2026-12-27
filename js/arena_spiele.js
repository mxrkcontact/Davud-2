// Fallen Thrones - 3 gegen 3: gemeinsames Geruest fuer neue Spielarten (Ball, Ausscheiden, Zone, Tresor), 2D und 3D
// =====================================================================================
// Eine Spielart meldet sich mit SPIEL.neu(k,{...}) an, k = AMODES[..].k. Alle Teile sind freiwillig, V = Wv:
//  REGELN (nur Host)  init(V) | takt(V) je Bild im Kampf | immer(V) je Bild auch in der Pause | ko(v,k) vor dem K.o. | nachKo(v,k) | neu(V) Neustart nach Tor/Runde
//                     sieg(V) liefert Sieger 0/1, -2 unentschieden, -1 geht weiter. Gerufen nach jedem K.o., bei Punkten und in jedem Bild nach Ablauf der Zeit
//  BOTS               bot(p,A,tg,bd) Wegziel [x,y] oder [x,y,r] oder null | ziel(p,A,tg,bd) anderes Angriffsziel oder null | hand(p,o) letzte Aenderung der Eingabe | wert(q) wie wichtig ist Gegner q (0..200)
//  ONLINE             snap(V) liefert ein kleines Objekt, lies(V,d) liest es beim Gast
//                     bereit(V) Text statt des Punktestands, kurz bevor es nach der Pause weitergeht
//  BILD               boden(V) flach in 2D | steht(V) [{x,y,f}] aufrecht in 2D | kopf(p,x,y) ueber dem Kopf | hud(V) | punkte(V) [[x,y,Farbe]] Minikarte | netz(R,V), lebt(R,V) eigene 3D-Teile | schluss Text beim Sieg | hat(i) fehlt Seite i nur noch wenig (MATCHBALL)
// Pause: Wv.phase==='pause' haelt alle Helden an und nimmt jeden Schaden weg. Wv.pa = {n Bilder bis es weitergeht, m Bild des Neustarts, w Team mit dem Punkt oder -1}
// Wv.vl = Bilder seit Beginn der Verlaengerung (0 = keine). Held: pkt = Punkte der Spielart (Tore, Zonenbilder, Tresorschaden, Kristalle), nur fuer Auszeichnungen
const SPIEL=(()=>{
 const R={},YS=1.25,S=()=>Wv&&Wv.arena&&R[Wv.am]||null,lebt=q=>!!q&&!q.down&&!q.gone,neu=(k,o)=>R[k]=o;
 const mitte=()=>KRI.mitte(),hAt=(x,y)=>Wv.v3?K3D.hAt(x,y):0,weit=(ax,ay,bx,by)=>Math.hypot(ax-bx,(ay-by)*YS);
 // ---------------------------------------------------------- REGELN
 const i0=startArena;startArena=function(cfg){i0(cfg);const V=Wv,s=S();V.pa=null;V.vl=0;for(const p of V.P)p.pkt=0;if(s&&s.init)s.init(V)};
 function pause(V,n,m,w=-1){V.phase='pause';V.pa={n,m,w};for(const p of V.P)if(p){p.buf=null;p.zl=0}}
 // Alle an ihren Startplatz, volle Kraft, keine Geschosse mehr in der Luft
 function aufstellen(V){V.proj=[];for(const p of V.P)if(p&&!p.gone){arRespawn(p);p.inv=40;if(p.ai){p.ai.way=null;p.ai.td=p.deaths;p.ai.wb=0;p.ai.rw=0;p.ai.ret=false}}}
 const frei=p=>{p.sr=0;p.mn=0;p.hb=null};   // Serien und letzte Treffer vergessen
 // Verlaengerung: einmal ansagen, danach zaehlt V.vl
 function verlaengern(V,text){if(V.vl||V.phase!=='fight')return;V.vl=1;AU.ansage('VERLAENGERUNG: '+text,'#ffd040',1);ev({k:'sfx',s:'matchball'});ev({k:'shake',v:4})}
 const p0=arPickups;arPickups=function(){p0();const V=Wv,s=S();if(!s)return;
  if(V.phase==='pause'&&V.pa){V.pa.n--;if(V.pa.n===V.pa.m){aufstellen(V);if(s.neu)s.neu(V)}if(V.pa.n<=0){V.phase='fight';V.pa=null;ev({k:'sfx',s:'wave'})}}
  else if(V.phase==='fight'){if(V.vl)V.vl++;if(s.takt)s.takt(V)}if(s.immer&&V.phase!=='over')s.immer(V)};
 const c0=arCheckWin;arCheckWin=function(){const V=Wv,s=S();if(!s||!s.sieg)return c0();if(V.phase!=='fight')return;const w=s.sieg(V);if(w===-1)return;
  V.win=w;V.phase='over';V.pt=0;if(w>=0)MB.schluss();else ev({k:'sfx',s:'ult'});ev({k:'shake',v:8})};
 const k0=arKO;arKO=function(v,k){const s=S(),an=s&&Wv.phase==='fight';if(an&&s.ko)s.ko(v,k);k0(v,k);if(an&&s.nachKo)s.nachKo(v,k)};
 const h0=hitArena;hitArena=function(p,m,b,o){return Wv.phase==='pause'?0:h0(p,m,b,o)};
 const u0=hurtP;hurtP=function(p,d,s){if(Wv&&Wv.arena&&Wv.phase==='pause')return;return u0(p,d,s)};
 // ---------------------------------------------------------- BOTS
 const bot=(p,A,tg,bd)=>{const s=S();return s&&s.bot?s.bot(p,A,tg,bd):null},ziel=(p,A,tg,bd)=>{const s=S();return s&&s.ziel?s.ziel(p,A,tg,bd):null},wert=q=>{const s=S();return s&&s.wert?s.wert(q):0};
 const b0=botIn;botIn=function(p){const o=b0(p),s=S();if(s&&s.hand&&!p.down)s.hand(p,o);return o};
 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.arena){const V=Wv,s=S();if(V.P.some(p=>p&&p.pkt))o.px=V.P.map(p=>p?Math.round(p.pkt||0):0);if(s)o.sp=[V.pa?[V.pa.n,V.pa.m,V.pa.w]:0,V.vl|0,s.snap?s.snap(V):0]}return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena)return;if(d.px)V.P.forEach((p,i)=>{if(p)p.pkt=d.px[i]});const s=S();if(!s||!d.sp)return;const[a,v,z]=d.sp;V.pa=a?{n:a[0],m:a[1],w:a[2]}:null;V.vl=v;if(s.lies&&z)s.lies(V,z)};
 // ---------------------------------------------------------- BILD: 2D
 const bg0=drawArenaBG;drawArenaBG=function(){bg0();const s=S();if(s&&s.boden&&!A3D.on)s.boden(Wv)};
 const d0=drawPickup;drawPickup=function(k){return k.k==='sp'?k.f():d0(k)};
 const a0=drawArena;drawArena=function(){const V=Wv,s=S();if(!s||!s.steht||A3D.on)return a0();const pk=V.pk;V.pk=pk.concat(s.steht(V).map(q=>({k:'sp',x:q.x,y:q.y,f:q.f})));try{a0()}finally{V.pk=pk}};
 // mini(V,at) zeichnet auf die Minikarte, at(x,y) liefert den Punkt im Bild
 const mini=at=>{const s=S();if(s&&s.mini)s.mini(Wv,at)};
 const kopf=(p,x,y)=>{const s=S();if(s&&s.kopf&&!p.down)s.kopf(p,x,y)};
 const w0=drawWPlayer;drawWPlayer=function(p){w0(p);if(!A3D.on&&S())kopf(p,p.x,p.y-50*lookC(p.ci,p.evo).scale*AH.BILD-(p.slot===mySlot()?25:17)-ANZ.nh(p)+ANZ.dy(p))};
 // Anzeige: Minikarte bekommt die Punkte der Spielart, in der Pause steht gross, was passiert ist
 const A0=arenaHUD;arenaHUD=function(){const V=Wv,s=S();if(!s)return A0();const pk=V.pk;V.pk=pk.filter(k=>k.k!=='sp').concat(s.punkte?s.punkte(V).map(([x,y,c])=>({k:'sp',x,y,c})):[]);try{A0()}finally{V.pk=pk}
  if(V.phase==='over'||V.phase==='intro')return;if(s.hud)s.hud(V);if(V.vl&&V.phase==='fight'&&!AU.kasten())schild('VERLAENGERUNG','#ffd040',44);   // erst wenn die grosse Ansage weg ist, beide stehen an derselben Stelle
  if(V.phase==='pause'&&V.pa)meldung(V,s)};
 // Steht gerade MATCHBALL in der Punkteanzeige (arena_team.js)? Dann bleibt die Mitte dort frei
 const mb=V=>V.phase==='fight'&&V.score.some((s,i)=>MB.hat(i));
 function schild(t,c,y){HUDA.banner(t,c,y-19,99,0,6)}   // Bild: hud_ansage.js
 function meldung(V,s){const[t,u]=s.meldung?s.meldung(V):['WEITER',''],w=V.pa.w,c=w>=0?TCOL[w]:'#ffd040',vor=V.pa.n>V.pa.m,k=vor?1:Math.min(1,V.pa.n/12);ctx.save();ctx.globalAlpha=k;ctx.fillStyle='rgba(2,10,18,.62)';ctx.fillRect(-OX,78,CW,50);ctx.fillStyle=c;ctx.fillRect(-OX,78,CW,2);ctx.fillRect(-OX,126,CW,2);
  txt(vor?t:'BEREIT?',W/2,86,24,c,'center','#02101c');txt(vor?u:s.bereit?s.bereit(V):V.score[0]+' : '+V.score[1],W/2,114,8,'#ffffff','center');ctx.restore()}
 // ---------------------------------------------------------- BILD: 3D. R = {K Werkzeuge aus arena3d.js, g Gruppe, mats Stoffe zum Aufraeumen}
 const n3=KBILD.netze;KBILD.netze=function(K,V,g){const r=n3(K,V,g),s=R[V.am];if(s&&s.netz){const q=r.spielart={K,g:new K.T.Group(),mats:[]};r.g.add(q.g);s.netz(q,V);r.mats.push(...q.mats)}return r};
 const l3=KBILD.lebe;KBILD.lebe=function(r,V,me){l3(r,V,me);const s=S();if(r.spielart&&s&&s.lebt)s.lebt(r.spielart,V)};
 // Ein Teil bauen: fn(B) fuellt das Netz. art: lack (beleuchtet, mit Kontur), licht (leuchtet), klar (durchsichtig, Farben mit Deckkraft)
 function teil(r,fn,art='lack',rand=1.4){const{K}=r,{T,LOOK}=K,B=K.mkB(art==='klar'?1:0),G=new T.Group();fn(B);
  const m=art==='lack'?LOOK.stoff({satt:1.3}):art==='licht'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});r.mats.push(m);
  const q=K.mesh(B,m);if(q){if(art==='klar')q.renderOrder=1.3;if(art==='lack')q.castShadow=K.q>0;G.add(q)}if(art==='lack'&&rand>0){const k=LOOK.kontur(B,0,B.p.length,rand);if(k)G.add(k)}G.userData.m=m;r.g.add(G);return G}
 // Kugel um den Nullpunkt, farbe(Breite 0..1, Laenge 0..1)
 function kugel(B,K,r,farbe,n=14,h=9){const P=(i,j)=>{const a=j/h*Math.PI,b=i/n*6.2832;return[Math.sin(a)*Math.cos(b)*r,Math.cos(a)*r,Math.sin(a)*Math.sin(b)*r]};for(let j=0;j<h;j++)for(let i=0;i<n;i++)K.quad(B,P(i+1,j+1),P(i,j+1),P(i,j),P(i+1,j),farbe((j+.5)/h,(i+.5)/n))}
 return{mb,neu,S,an:k=>!!(Wv&&Wv.arena&&Wv.am===k),lebt,mitte,hAt,weit,pause,frei,aufstellen,verlaengern,bot,ziel,wert,kopf,mini,schild,teil,kugel,YS,hat:i=>{const s=S();return s&&s.hat?s.hat(i):null},schluss:()=>{const s=S();const t=s&&s.schluss;return typeof t==='function'?t():t||''}}})();
