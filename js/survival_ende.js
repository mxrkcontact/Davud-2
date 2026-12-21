// Fallen Thrones - SURVIVAL: Ergebnis nach der Runde (Chat GERUEST). Erreichte Welle, Kills und Schaden je Held, Rekord (neuer Rekord gross), Pokale, Knoepfe NOCHMAL und MENUE (online LOBBY).
// Rekord je Welt und Stufe in davud_survival (SREK in survival.js), jedes Geraet merkt seinen eigenen. Knoepfe und ihr Verhalten kommen aus arena_nochmal.js (NOCHMAL.KN, NOCHMAL.KL).
// Gewaehlt am 21.12.2026: S6b (3D-Buehne, rechts die Zahlen). Ohne 3D-Buehne faellt es auf die Tafel mit allen Helden zurueck.
// =====================================================================================
const SERG=(()=>{
 const GOLD='#ffd040',fmtZ=v=>fmt(Math.round(v||0));
 // Einmal je Runde und Geraet: Rekord pruefen und merken
 // Niederlage-Ansage (Chat SCHLIFF): erst NL Bilder GEFALLEN gross ueber der Runde, dann blendet das Ergebnis ein (t = Beginn des Ergebnisses, t0 = Beginn der Ansage)
 const NL=80;
 function stand(V){const s=V.srv;if(!s.erg){const n=Math.max(1,s.welle);s.erg={n,alt:SREK.wert(s.w,s.df),neu:SREK.neu(s.w,s.df,n),t:tick+NL,t0:tick};V.weiter=1}return s.erg}
 function gefallen(V,E){const d=tick-E.t0,e=ease(clamp(d/10,0,1)),o=ease(clamp((NL-d)/12,0,1));ctx.save();ctx.fillStyle=`rgba(30,2,6,${.55*e})`;ctx.fillRect(-OX,0,CW,H);ST.schleier('o',90,.6*e);ST.schleier('u',90,.6*e);
  ctx.globalAlpha*=o;const k=1+(1-ease(clamp(d/16,0,1)))*1.8;ctx.translate(W/2,H/2-24);ctx.scale(k,k);ST.gross('GEFALLEN',0,-16,30,'#ff6a5a');ctx.restore();
  ctx.save();ctx.globalAlpha*=ease(clamp((d-12)/10,0,1))*o;ANZ.zeile('IN WELLE '+E.n+(E.neu?' - NEUER REKORD!':''),W/2,H/2+18,300,E.neu?GOLD:'#ffd0c8');ctx.restore()}
 // Waehrend der Ansage greifen NOCHMAL und MENUE noch nicht (arena_nochmal.js prueft V.pt)
 {const s0=stepArena;stepArena=function(){ruhig();const V=Wv;if(V&&V.srv&&V.phase==='over'&&V.srv.erg&&tick<V.srv.erg.t)V.pt=Math.min(V.pt,12);s0()}}
 const helden=V=>V.P.filter(Boolean).sort((a,b)=>(b.kills|0)-(a.kills|0)||(b.dmg||0)-(a.dmg||0));
 // Kopfzeile: GEFALLEN IN WELLE n, darunter Rekord
 function kopf(V,E,x,y,k){const t=tick-E.t,a=ease(clamp(t/16,0,1));ctx.save();ctx.globalAlpha*=a;ST.gross('GEFALLEN IN WELLE '+E.n,x,y,k?14:18,'#ffb0a0');
  if(E.neu){const p=1+.06*Math.sin(tick*.15);ctx.save();ctx.translate(x,y+(k?30:36));ctx.scale(p,p);ST.gross('NEUER REKORD!',0,-9,k?16:20,GOLD);ctx.restore();if(E.alt>0)ANZ.zeile('VORHER WELLE '+E.alt,x,y+(k?42:50),200,'#c8b080')}
  else ANZ.zeile('REKORD: WELLE '+E.alt+' - '+WORLDS[V.srv.w].n+' '+DIFF[V.srv.df].n,x,y+(k?24:28),260,'#a8c4d0');ctx.restore()}
 function zeile(V,p,x,y,w,i,me){const c=p===me?'#ffe48a':'#9fe8ff',g=V.srv.geld?V.srv.geld[p.slot]|0:0,e=ease(clamp((tick-V.srv.erg.t-10-i*5)/12,0,1));ctx.save();ctx.globalAlpha*=e;ctx.translate((1-e)*20,0);
  HUDK.platte(x,y,w,17,{f:p===me?'#3a2c0c':'#10283a',r:6,rand:p===me?'#ffd040':null});ANZ.zeile(arName(p),x+8,y+5,w*.34,c,'left');
  const col=[[fmtZ(p.kills),'KILLS'],[fmtZ(p.dmg),'SCHADEN'],[fmtZ(g),'GELD']];col.forEach(([v,l],j)=>{const cx=x+w*.46+j*w*.19;txt(v,cx,y+3,8,'#ffffff','center',null);txt(l,cx,y+11.5,4,'#8aa4b0','center',null)});ctx.restore()}
 function knoepfe(V){const k=ease(clamp((V.pt-14)/12,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha*=k;
  if(NOCHMAL.da()){ST.knopf(...NOCHMAL.KN(),'NOCHMAL',{art:'gold',g:8});ST.knopf(...NOCHMAL.KL(),NET.role==='host'?'LOBBY':'MENUE',{g:8})}else if(NET.role==='guest')txt(tick%60<40?'WARTE AUF DEN HOST':'',W/2,252,8,GOLDF,'center');ctx.restore()}
 // ---------------------------------------------------------- Tafel (Ersatz, wenn die 3D-Buehne nicht steht)
 function tafelA(V,E){const me=V.P[mySlot()],L=helden(V);ctx.fillStyle='rgba(2,8,16,.72)';ctx.fillRect(-OX,0,CW,H);ST.schleier('o',80,.6);
  kopf(V,E,W/2,10,false);const w=300,x=W/2-w/2,y0=E.neu?74:58;L.forEach((p,i)=>zeile(V,p,x,y0+i*20,w,i,me));
  const yS=y0+L.length*20+4;txt('ALLE KILLS '+fmtZ(V.srv.kills),W/2,yS,6,'#c8dce6','center',HUDK.DUN);
  POKALE.ende(W/2-118+OX*.15,211,350,true);knoepfe(V)}
 // ---------------------------------------------------------- S6b: der beste Held gross in 3D, rechts Welle in einer Medaille und die Zahlen
 function tafelB(V,E){const me=V.P[mySlot()],L=helden(V),b=L[0];if(!b)return tafelA(V,E);
  const w=clamp(V.world|0,0,3),hm=Math.max(50,B3D.hoch('s'+b.slot)),f=Math.min(2.2,120/hm),gy=196,X=-OX+90+Math.min(30,OX*.4);
  const kam={d:H/2/(.2309*f),hh:33,pitch:.06,sx:X,sy:gy-33*f,x:0},held={id:'s'+b.slot,ci:b.ci,evo:b.evo&&b.evo.some(v=>v>=0)?b.evo:null,x:0,z:0,y:0,a:B3D.blick(b.ci)+.3,ring:'#ffd040'};
  const d=B3D.vor(w)&&B3D.zeige({sieg:true,welt:w,helden:[held],kam});if(!d)return tafelA(V,E);
  ctx.fillStyle=`rgba(2,8,16,${.35*B3D.da})`;ctx.fillRect(-OX,0,CW,H);ST.schleier('r',CW*.6,.8);ST.schleier('u',70,.7);
  ANZ.zeile(arName(b),X,gy+6,150,'#fff2c0');txt('BESTER HELD',X,gy+18,6,GOLD,'center',HUDK.DUN);
  const R=W/2+60,cy=52,t=tick-E.t,s=ease(clamp(t/18,0,1));ctx.save();ctx.translate(R,cy);ctx.scale(s,s);circ(ctx,0,0,30,HUDK.DUN);circ(ctx,0,0,28,E.neu?'#8a6414':'#1c3a50');circ(ctx,0,0,24,E.neu?'#c8901c':'#264e6a');
  txt('WELLE',0,-15,6,'#fff4d0','center',null);HUDK.gross(String(E.n),0,-7,18,'#ffffff',1,HUDK.DUN);ctx.restore();
  if(E.neu){const p=1+.06*Math.sin(tick*.15);ctx.save();ctx.translate(R,cy+42);ctx.scale(p,p);ST.gross('NEUER REKORD!',0,-8,14,GOLD);ctx.restore()}else ANZ.zeile('REKORD WELLE '+E.alt,R,cy+36,180,'#a8c4d0');
  const x=R-110,y0=cy+56;L.slice(0,4).forEach((p,i)=>zeile(V,p,x,y0+i*20,220,i,me));
  POKALE.ende(W/2-118+OX*.15,211,350,true);knoepfe(V)}
 // Unter dem Ergebnis keine Kampfanzeige: Lebenskasten mit H/LEER/R und Abschussliste ruhen, sobald die Runde vorbei ist (sonst stehen sie zwischen MENUE und NOCHMAL)
 // hud_kampf.js laedt erst nach dieser Datei: die Huellen kommen darum beim ersten Spielschritt dazu
 let ruhe=false;function ruhig(){if(ruhe||typeof HUDK==='undefined'||typeof ANZ==='undefined')return;ruhe=true;const k0=ANZ.kasten,f0=HUDK.feed,aus=()=>Wv&&Wv.srv&&Wv.phase==='over';
  ANZ.kasten=function(){if(!aus())return k0.apply(this,arguments)};HUDK.feed=function(){if(!aus())return f0.apply(this,arguments)}}
 {const a0=arOver;arOver=function(){const V=Wv;if(!V||!V.srv)return a0();const E=stand(V);if(tick<E.t)return gefallen(V,E);tafelB(V,E)}}
 return{stand,helden}})();
