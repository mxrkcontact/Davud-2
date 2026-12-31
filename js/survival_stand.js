// Fallen Thrones - SURVIVAL: ZWISCHENSTAND (N40). Nach Welle 3, 6, 9 ... haelt das Spiel rund 3 Sekunden an und zeigt mitten im Spielbild Kills und Schaden aller Spieler. Danach geht es von selbst weiter. Vom Nutzer gewaehlt: RANGLISTE LINKS
// Gezaehlt wird seit Beginn der Runde, dieselben Zahlen wie im Ergebnis (p.kills und p.dmg, stehen auch im Schnappschuss, also hat sie jeder Gast).
// ANHALTEN: Wv.ss = {t Schritte, n Welle}. Solange es da ist, rechnet niemand: Wellenzeit, Bilderzaehler, Abklingzeiten, Gegner, Schuesse und Bauten bleiben genau stehen. Online haelt nur der Host an und schickt das Feld ssz im Schnappschuss,
// die Gaeste stehen und laufen also mit demselben Stand. Was waehrenddessen gedrueckt wird, verfaellt, ein gehaltener Finger wirkt danach einfach weiter, ein losgelassener nicht mehr.
// Offene Tafeln (BAUEN, AUSBAU, HAENDLER, ENTWICKELN) treten solange zurueck und sind danach wieder da. Nur gemeinsames SURVIVAL, nie GEGENEINANDER oder ARENA-KAMPF.
// ALLE WERTE ZUM AENDERN stehen in W0. ?stand=0 schaltet es aus (online entscheidet der Host)
// =====================================================================================
const SSTAND=(()=>{
 const W0={ALLE:3,       // alle wie viele Wellen (3 = nach Welle 3, 6, 9 ...)
  AB:30,                 // Schritte nach dem Ende der Welle, bis das Spiel anhaelt (60 = 1 Sekunde)
  DAUER:190,             // so lange steht es (190 = gut 3 Sekunden)
  EIN:12,AUS:14,         // Ein- und Ausblenden
  DUNKEL:.34,            // so viel dunkler wird die Arena, die Anzeige bleibt hell
  LANG:[118,168],        // Laenge des ersten Bandes: so kurz, wie Name und Zahlen es zulassen
  KURZ:34};              // so viel kuerzer kann ein Band werden (die Laenge zeigt den Schaden)
 let AUS=false;
 try{AUS=new URLSearchParams(location.search).get('stand')==='0'}catch(e){}
 const GOLD='#ffd040',HELL='#eaf6ff',DUN='#0a1620',gast=()=>NET.role==='guest';
 const zahl=v=>fmt(Math.round(v||0)),st=(a,b,t)=>ease(clamp((t-a)/(b-a),0,1));
 const ok=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena&&!Wv.du&&!Wv.ka&&scene==='arena',da=()=>ok()&&Wv.ss?Wv.ss:null;
 // DER GEZEIGTE SCHADEN, nur hier zusammengesetzt
 const schaden=p=>p.dmg||0;
 // Reihenfolge wie im Ergebnis: Kills, dann Schaden. Wer gegangen ist, steht nicht mehr darin
 const helden=V=>V.P.filter(p=>p&&!p.gone).sort((a,b)=>(b.kills|0)-(a.kills|0)||schaden(b)-schaden(a));
 // ---------------------------------------------------------- ANHALTEN (Host) und MITGEHEN (Gast)
 {const s0=stepArena;stepArena=function(){const V=Wv,S=da();if(!S){if(ZU)her();s0();if(Wv===V&&ok()&&!gast())wache(V);return}
   inputsAll();weg();if(exitCheck()){V.ss=null;zurAuswahl();return}mouse.click=false;
   if(gast()){sendIn({ax:0,ay:0});if(++S.t>W0.DAUER+40)V.ss=null;arCam();return}   // faellt die Verbindung aus, haengt der Gast nicht fest
   for(const k in NET.rin){NET.rin[k].p=0;NET.rin[k].z=null}
   if(++S.t>=W0.DAUER)V.ss=null;
   if(!V.ss||S.t%2===0){const f=V.frame;V.frame=f+(f&1);try{sendArenaSnap()}finally{V.frame=f}}arCam()}}   // wie im Spiel jeden zweiten Schritt, das Ende sofort. Der Bilderzaehler selbst steht
 function wache(V){const s=V.srv,ph=V.sph;V.sph=s.phase;if(s.phase!=='pause'||V.phase!=='fight'){V.sw=0;return}if(typeof SCHLAG!=='undefined'&&SCHLAG.an&&SCHLAG.an())return;   // erst der letzte Schlag, dann der Stand
  if((ph==='kampf'||ph==='boss')&&!AUS&&s.welle>0&&s.welle%W0.ALLE===0)V.sw=W0.AB;else if(V.sw>0&&--V.sw===0)V.ss={t:0,n:s.welle}}
 {const a0=sendAll;sendAll=function(o){const S=o&&o.t==='as'&&da();if(S)o.ssz=[S.t,S.n];return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena)return;const q=d&&d.ssz;if(!q){V.ss=null;return}if(!V.ss)V.ss={t:q[0],n:q[1]};else if(Math.abs(V.ss.t-q[0])>4)V.ss.t=q[0]}}
 // Offene Tafeln: zu Beginn merken und schliessen, danach wieder oeffnen. Was waehrenddessen aufgeht (Tipp auf einen Turm), schliesst gleich wieder
 let ZU=null;
 const TAF=()=>[[typeof HAENDLER!=='undefined'&&HAENDLER.UI,'auf',0],[typeof SUPG!=='undefined'&&SUPG.UI,'id',null],[typeof BAU!=='undefined'&&BAU.UI,'wahl',0],[typeof BAU!=='undefined'&&BAU.UI,'art',null]].filter(t=>t[0]);
 function weg(){const neu=!ZU;if(neu)ZU={V:Wv,L:[],evo:0};for(const[o,k,leer]of TAF())if(o[k]!=null&&o[k]!==leer){if(neu)ZU.L.push([o,k,o[k]]);o[k]=leer}
  if(typeof SEVO!=='undefined'&&SEVO.offen){if(neu)ZU.evo=1;SEVO.zu()}}
 function her(){const z=ZU;ZU=null;if(z.V!==Wv||!ok()||Wv.srv.phase!=='pause')return;for(const[o,k,v]of z.L)o[k]=v;if(z.evo)SEVO.auf()}
 // ---------------------------------------------------------- BAUSTEINE
 let T=0;   // Uhr der laufenden Einblendung
 const an=()=>st(0,W0.EIN,T)*(1-st(W0.DAUER-W0.AUS,W0.DAUER-1,T)),reihe=i=>st(5+i*6,19+i*6,T),hoch=(v,i)=>zahl(v*st(12+i*6,44+i*6,T));   // die Spieler kommen nacheinander, die Zahlen laufen hoch
 // Kopf im Kreis: Portraet aus dem Vorspann (arena_wucht.js), sonst das Foto oder der gemalte Kopf (survival_helden_bild.js)
 function kopf(p,x,y,g,c){circ(ctx,x,y,g/2+1.8,DUN);circ(ctx,x,y,g/2+1,c);ctx.save();ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.clip();const q=ctx.createLinearGradient(0,y-g/2,0,y+g/2);q.addColorStop(0,'#3a86a8');q.addColorStop(1,'#0c2030');ctx.fillStyle=q;ctx.fillRect(x-g/2,y-g/2,g,g);
  const w=typeof WUCHT!=='undefined'&&WUCHT.bild(p,x-g/2,y-g*.46,g,g);ctx.restore();if(!w)SBOT.kopf(p.ci,x,y,g)}
 function schwert(x,y,k){if(typeof SWERT!=='undefined'&&SWERT.sym)return SWERT.sym('schaden',x,y,k);ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.rotate(.785);ctx.fillStyle=HELL;ctx.fillRect(-.9,-4.4,1.8,6);ctx.fillRect(-2.6,1.4,5.2,1.3);ctx.fillRect(-.7,2.6,1.4,2);ctx.restore()}
 // Ueberschrift mit der Restzeit als Strich
 // Sie steht dort, wo sonst BEREIT ist: das wirkt im Stillstand ohnehin nicht
 function titel(){const x=W/2,b=106,y=4;HUDK.platte(x-b/2,y,b,19,{f:'#54400c',r:8,rand:GOLD});txt('NACH WELLE '+Wv.ss.n,x,y+4,7,'#ffffff','center',null);const w=(b-20)*(1-clamp(T/W0.DAUER,0,1));ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-(b-20)/2,y+14.2,b-20,1.6);ctx.fillStyle=GOLD;ctx.fillRect(x-(b-20)/2,y+14.2,w,1.6)}
 const farbe=(p,i,me)=>i?p===me?'#1f4a68':'#14303f':'#5c460c';
 // ---------------------------------------------------------- RANGLISTE LINKS: Baender kommen vom Rand herein, die Laenge zeigt den Schaden. Neben der Kamera-Aussparung (RANDX), unter BAUEN und HAENDLER, ueber dem Steuerkreis
 function rang(L,me){const x0=-OX+Math.max(6,RANDX+2),zh=22,g=3,mx=Math.max(1,...L.map(schaden)),kn=ANZ.obR(0,66,128,18),y0=Math.max(74,kn[1]+kn[3]+5),
   sx=Math.max(80,62+6*Math.max(...L.map(p=>String(p.kills|0).length))),mind=p=>Math.max(54+7*arName(p).length,sx+17+6*zahl(schaden(p)).length),lang=clamp(Math.max(...L.map(mind)),...W0.LANG);
  L.forEach((p,i)=>{const e=reihe(i);if(e<=0)return;const b=Math.max(Math.min(lang,mind(p)),lang-W0.KURZ*(1-schaden(p)/mx)*st(12+i*6,44+i*6,T)),X=x0-(1-e)*200,Y=y0+i*(zh+g),s=7;ctx.save();ctx.globalAlpha*=e;
   const pf=(d,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(X-d,Y-d);ctx.lineTo(X+b+d*1.6,Y-d);ctx.lineTo(X+b-s+d*1.2,Y+zh+d);ctx.lineTo(X-d,Y+zh+d);ctx.closePath();ctx.fill()};
   pf(1.6,i?DUN:GOLD);pf(0,farbe(p,i,me));ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(X,Y,b-3,zh*.42);ctx.fillStyle=i?arCol(p):GOLD;ctx.fillRect(X,Y,3,zh);
   if(i)txt(String(i+1),X+12,Y+7,8,'#9fc4d4','center',null);else drawCrown(X+12,Y+zh/2+1,.85);kopf(p,X+31,Y+zh/2,17,i?arCol(p):GOLD);
   ANZ.zeile(arName(p),X+44,Y+3.4,b-52,p===me?'#ffe48a':'#ffffff','left',7);
   SHUD.schaedel(X+47,Y+16.2,.6);txt(hoch(p.kills,i),X+53,Y+13,6,HELL,'left',null);schwert(X+sx,Y+16.2,.72);txt(hoch(schaden(p),i),X+sx+7,Y+13,6,HELL,'left',null);ctx.restore()})}
 // ---------------------------------------------------------- MALEN: erst die Arena etwas dunkler, dann die normale Anzeige hell darueber, dann der Stand
 {const h0=arenaHUD;arenaHUD=function(){const S=da();if(S){T=S.t;ctx.fillStyle='rgba(4,12,24,'+W0.DUNKEL*an()+')';ctx.fillRect(-OX-2,-2,CW+4,H+4)}return h0()}}
 {const d0=drawArena;drawArena=function(){const r=d0(),S=da();if(!S)return r;T=S.t;const a=an(),V=Wv,g=ctx.globalAlpha;if(a<=.01)return r;   // ganz zuletzt, sonst liegt der Hinweis HAENDLER darueber
   try{const me=V.P[mySlot()],L=helden(V);if(!L.length)return r;ctx.save();try{ctx.globalAlpha=g*a;rang(L,me);titel()}finally{ctx.restore()}}catch(e){if(!da.f){da.f=1;console.error('ZWISCHENSTAND',e)}}return r}}
 if(typeof HUDA!=='undefined'){const b0=HUDA.banner;HUDA.banner=function(...a){if(!da())return b0.apply(this,a)}}   // WELLE GESCHAFFT macht dem Stand Platz
 return{W:W0,helden,schaden,an:()=>!!da(),get da(){return!!da()},get n(){return da()?Wv.ss.n:0}}})();
