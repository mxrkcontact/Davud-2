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
 // ---------------------------------------------------------- S6b E1a (gewaehlt): alle Helden der Runde auf der 3D-Buehne, der beste (MVP) vorn, die anderen kleiner im Faecher dahinter.
 // Auf den MVP faellt echtes Licht (B3D spot, buehne3d.js), er bekommt einen goldenen Rand (Randlicht von GLANZ, hier gold) und die Krone, die anderen stehen im Dunkeln.
 // Rechts Welle in einer Medaille und die Zahlen. Licht L1a SPOT VON OBEN, L1b SCHRAEG MIT GEGENLICHT, L1c SPARSAM (ohne eigenen Schatten). Schalter ?l1=b, ?l1=c bis der Nutzer waehlt
 const L1=(()=>{try{const q=new URLSearchParams(location.search).get('l1');return q==='b'||q==='c'?q:'a'}catch(e){return'a'}})();
 const KL=.62,GR=new Map(),MV=new Set(),RG=[1,.76,.28];let gew=false,rk=0;   // KL: Groesse der anderen (sonst .82 wie ueberall). GR: Figur -> Groesse, MV: der MVP; beide nur waehrend B3D.zeige dieses Bildes gesetzt
 function klein(){if(gew||typeof H3D==='undefined'||!H3D.hero)return;gew=true;const h0=H3D.hero;H3D.hero=function(p,x,y,z,a,al,tc,gr){return h0.call(this,p,x,y,z,a,al,tc,GR.size&&p&&GR.get(p.slot)||gr)}}
 // Goldener Rand: der Stoff der Helden hat das Randlicht von GLANZ (glanz_licht.js, gRc/gRs/gRw). Fuer den MVP hier gold und kraeftig, die anderen halb so stark
 function rand(){if(typeof H3D==='undefined'||!H3D.NEU)return;for(const ci of Object.keys(H3D.NEU)){const N=H3D.NEU[ci],st=N.stoff;if(!st||st.mvp)continue;
  const neu=function(s,o){const m=st.apply(this,arguments);if(s.gRs&&MV.size&&o&&o.h){if(MV.has(o.h.slot)){s.gRc.value=RG;s.gRw.value=[.3,.55];s.gRs.value=rk}else s.gRs.value*=1-.6*rk}return m};neu.mvp=true;N.stoff=neu}}
 // Plaetze [x,z] in Buehnen-Einheiten, 0 = MVP (z>0: naeher an der Kamera)
 const PL=[[0,8],[25,-30],[-25,-30],[47,-58]];
 function buehne(V,E,L){const n=Math.min(4,L.length),P=PL.slice(0,n),b=L[0],hm=Math.max(50,B3D.hoch('s'+b.slot)),gy=196,t=tick-E.t;
  const xa=Math.min(...P.map(q=>q[0]))-14,xb=Math.max(...P.map(q=>q[0]))+14,Xl=-OX+6,Xr=W/2-54,f=Math.min(2.2,120/hm,(Xr-Xl)/(xb-xa)),X=Math.min((Xl+Xr)/2-(xa+xb)/2*f,W/2-122+OX*.15-52),dd=H/2/(.2309*f);   // X hoechstens so weit rechts, dass die Zeile unter dem MVP links vom Pokal-Kasten bleibt
  const kam={d:dd,hh:33,pitch:.06,sx:X,sy:gy-33*f,x:0};
  const hel=L.slice(0,n).map((p,i)=>{const[x,z]=P[i];return{id:'s'+p.slot,ci:p.ci,evo:p.evo&&p.evo.some(v=>v>=0)?p.evo:null,x,z,a:B3D.blick(p.ci)+(i?Math.atan(x/dd):.3),ring:i?arCol(p):GOLD,y:i?Math.max(0,1-(t-4-i*4)/12)**2*40:0}});
  const k=ease(clamp((t-6)/18,0,1));rk=k*(L1==='b'?1:.9);
  klein();rand();GR.clear();MV.clear();for(let i=1;i<n;i++)GR.set('bs'+L[i].slot,KL);MV.add('bs'+b.slot);
  let d;try{d=B3D.vor(clamp(V.world|0,0,3))&&B3D.zeige({sieg:true,welt:clamp(V.world|0,0,3),helden:hel,kam,spot:{x:0,z:8,h:hm,art:L1,k}})}finally{GR.clear();MV.clear()}
  return d?{X,f,P,n,hm,gy}:null}
 // Dunkles Tuch ueber der Buehne, um den MVP ein Loch: dort bleibt er so hell, wie ihn das Licht macht (vorher lag das Tuch gleichmaessig ueber allem)
 function tuch(k,hp,fp){const hb=Math.max(20,fp.y-hp.y),cx=fp.x,cy=(hp.y+fp.y*1.4)/2.4,a=B3D.da,g=ctx.createRadialGradient(cx,cy,hb*.38,cx,cy,hb*.95+34);
  g.addColorStop(0,`rgba(2,8,16,${.1*a})`);g.addColorStop(1,`rgba(2,8,16,${(.35+.3*k)*a})`);ctx.fillStyle=g;ctx.fillRect(-OX,0,CW,H)}
 // Lichtstrahl von S (Bildpunkt) auf den MVP, Lichtfleck am Boden, Staub, der im Licht treibt. al: Staerke (das echte Licht macht die Hauptarbeit)
 function strahl(k,S,hp,fp,al){const hb=Math.max(20,fp.y-hp.y),u=k*al*B3D.da,w=hb*.38+8,ty=fp.y+4;if(u<=0)return;
  const dx=fp.x-S.x,dy=ty-S.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;ctx.save();ctx.globalCompositeOperation='lighter';
  let g=ctx.createLinearGradient(S.x,S.y,fp.x,ty);g.addColorStop(0,'rgba(255,230,160,0)');g.addColorStop(.35,`rgba(255,226,150,${.2*u})`);g.addColorStop(.7,`rgba(255,222,146,${.12*u})`);g.addColorStop(1,`rgba(255,220,140,${.08*u})`);   // oben in der Luft sichtbar, an der Figur schwach: sie soll nicht im Dunst verschwinden
  poly(ctx,[{x:S.x+nx*7,y:S.y+ny*7},{x:S.x-nx*7,y:S.y-ny*7},{x:fp.x-nx*w,y:ty-ny*w},{x:fp.x+nx*w,y:ty+ny*w}],g);
  g=ctx.createRadialGradient(fp.x,fp.y+2,2,fp.x,fp.y+2,w*1.2);g.addColorStop(0,`rgba(255,236,170,${.4*u})`);g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.save();ctx.translate(fp.x,fp.y+2);ctx.scale(1,.28);ctx.beginPath();ctx.arc(0,0,w*1.2,0,7);ctx.restore();ctx.fill();
  for(let i=0;i<12;i++){const q=((tick*.35+i*53)%170)/170,s=Math.sin(i*2.3+tick*.013)*.8,x=S.x+dx*q+nx*w*q*s,y=S.y+dy*q+ny*w*q*s,r=i%3?.8:1.3;circ(ctx,x,y,r,`rgba(255,240,190,${.85*u*Math.sin(q*3.14)})`)}ctx.restore()}
 // L1c: warmer Schein um den MVP und ein Goldring am Boden, Funken steigen auf (kein Strahl)
 function schein(k,hp,fp){const hb=Math.max(20,fp.y-hp.y),u=k*B3D.da,cy=(hp.y+fp.y)/2;if(u<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';
  let g=ctx.createRadialGradient(fp.x,cy,4,fp.x,cy,hb*.85);g.addColorStop(0,`rgba(255,214,120,${.2*u})`);g.addColorStop(.55,`rgba(255,190,80,${.08*u})`);g.addColorStop(1,'rgba(255,180,60,0)');ctx.fillStyle=g;ctx.fillRect(fp.x-hb,cy-hb,hb*2,hb*2);
  const w=hb*.5+10;ctx.save();ctx.translate(fp.x,fp.y+2);ctx.scale(1,.28);ctx.lineWidth=3;ctx.strokeStyle=`rgba(255,208,90,${.5*u*(.8+.2*Math.sin(tick*.1))})`;ctx.beginPath();ctx.arc(0,0,w,0,7);ctx.stroke();ctx.restore();
  for(let i=0;i<10;i++){const q=((tick*.5+i*41)%120)/120,x=fp.x+Math.sin(i*2.7)*w*(.9-q*.4),y=fp.y-q*hb*1.1;circ(ctx,x,y,i%3?.8:1.2,`rgba(255,236,170,${.9*u*Math.sin(q*3.14)})`)}ctx.restore()}
 function tafelB(V,E){const me=V.P[mySlot()],L=helden(V),b=L[0];if(!b)return tafelA(V,E);const t=tick-E.t;
  const B=buehne(V,E,L);if(!B)return tafelA(V,E);
  const hp=B3D.punkt(0,B.hm*.9,8),fp=B3D.punkt(0,0,8),k=ease(clamp((t-8)/14,0,1));tuch(k,hp,fp);ST.schleier('r',CW*.6,.8);ST.schleier('u',70,.7);
  if(L1==='a')strahl(k,{x:fp.x+8,y:-6},hp,fp,.55);else if(L1==='b')strahl(k,{x:fp.x-150,y:-24},hp,fp,.6);else schein(k,hp,fp);
  if(t>20)drawCrown(hp.x,hp.y-4+Math.sin(tick*.08)*1.5,1.25);
  // Name des MVP gross mit Zeile darunter. Die Namen der anderen stehen rechts in den Zahlen
  const ny=Math.max(B.gy,fp.y)+5,nx=Math.max(fp.x,-OX+56);ANZ.zeile(arName(b),nx,ny,100,'#fff2c0');
  {const s='MVP - BESTER HELD',bw=s.length*5+14;HUDK.platte(nx-bw/2,ny+11,bw,11,{f:'#5a420c',r:5,rand:GOLD});txt(s,nx,ny+13,5,GOLD,'center',null)}
 const R=W/2+60,cy=52,s=ease(clamp(t/18,0,1));ctx.save();ctx.translate(R,cy);ctx.scale(s,s);circ(ctx,0,0,30,HUDK.DUN);circ(ctx,0,0,28,E.neu?'#8a6414':'#1c3a50');circ(ctx,0,0,24,E.neu?'#c8901c':'#264e6a');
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
