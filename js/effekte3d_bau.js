// Fallen Thrones - SURVIVAL: GESCHOSSE UND BODENFLAECHEN DER BAUTEN IN 3D (Turm-Upgrades, Runde 4). Nur Bild, nie Spielregel
// =====================================================================================
// Geschosse a_bpfeil, a_bgran, a_bsplit (survival_bau.js): je Weg ein eigenes 3D-Bild mit Spur und Einschlag. Der Weg steht in q.w; fehlt er (beim Online-Gast steht er nicht im Schnappschuss),
//   wird er vom Bau abgelesen, bei dem das Geschoss startet (gleicher Besitzer, passende Bauart). Findet sich nichts, gilt das normale Bild.
// Bodenflaechen Wv.bfl = [{id,x,y,r,art:'flamme'|'frost'|'inferno',t,o}]: drei geteilte Netze fuer ALLE Flaechen (Boden, Flammen und Rauch, Kristalle). Alles bewegt sich nur im Shader,
//   der Rechner fasst die Netze nur an, wenn eine Flaeche dazukommt oder wegfaellt.
// Anmeldung wie effekte3d_b.js: FX3.PROJ (Bild je Geschoss), FX3.WEG (kein Tafelbild), FX3.BOX (nur das Bodenbild behalten), FX3.TEIL (eigene Netze).
// =====================================================================================
const BAUFX=(()=>{
 const A={an:false,flaechen:()=>0,ms:0};
 if(typeof FX3==='undefined'||!FX3.an||typeof H3N==='undefined'||!H3N||typeof BAU3D==='undefined')return A;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG,BOX}=FX3,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,kl=(v,a,b)=>v<a?a:v>b?b:v;
 const da=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&scene==='arena';A.an=true;
 if(typeof BAU!=='undefined')BAU.bfl3d=true;   // Zeichen an die Regeln: den 2D-Ersatzkreis der Flaechen weglassen
 const EIS=['#ffffff','#7fdcff','#c8f2ff'],GIFT=['#d8ffb0','#6ee04a','#3fae2a'],FEU=['#fff2a0','#ffa52a','#ff4a14'],STU=['#ffffff','#b9a4ff'],GOLD=['#fff4c0','#ffd23a'];
 // ---------------------------------------------------------- GESCHOSSE: Formen zeigen nach +x, Farbe je Kopie
 const W='#ffffff',M=(f,n,o)=>modell(()=>{H.GL=.6;f()},n,Object.assign({rand:.55},o)),R=(x0,x1,r0,r1,c,n=6)=>H.rohr([[x0,0,0],[x1,0,0]],[r0,r1],c,n);
 const federn=(x,c,l=2.8,b=2.2)=>{H.kug(x,0,0,l,b,.35,c,{n:6,m:3});H.kug(x,0,0,l,.35,b,c,{n:6,m:3})};
 const pfeil=M(()=>{R(-9,8,.75,.75,'#c8a060',5);H.GL=1;H.rohr([[6.5,0,0],[8,0,0],[13.5,0,0]],[.6,2,.05],'#f0f6ff',4);H.GL=0;federn(-8,'#ff6050')},48),
  bolzen=M(()=>{R(-12,9,1.5,1.5,'#7a5238',6);for(const x of[-6,0,6])R(x,x+1.6,2,2,'#5c6880',6);H.GL=1;H.rohr([[8,0,0],[10,0,0],[19,0,0]],[1.2,3.7,.05],'#dfe8f4',4);H.GL=0;federn(-11,'#8a94a8',3.4,3)},16,{rand:.7}),
  eispf=M(()=>{H.GL=2;H.rohr([[-11,0,0],[2,0,0],[14,0,0]],[.2,2.3,.05],'#7fdcff',4);H.rohr([[-7,0,1.2],[0,1.4,2.6],[4,2,3.6]],[.2,1,.05],W,4);H.rohr([[-7,0,-1.2],[0,1.4,-2.6],[4,2,-3.6]],[.2,1,.05],W,4)},20),
  giftpf=M(()=>{R(-11,6,1.2,1.2,'#3e5a2c',5);federn(-10,'#6ee04a',3.2,2.6);H.GL=2;H.kug(7,0,0,4.2,3.2,3.2,'#7dff4a',{n:8,m:5});H.rohr([[9,0,0],[15.5,0,0]],[1.7,.05],'#d8ffb0',4)},16),
  sturmpf=M(()=>{R(-17,12,1.9,1.9,'#584a7a',6);for(const x of[-9,-1,7])R(x,x+2,2.6,2.6,'#ffd040',6);federn(-15,'#e8e0ff',5,4.6);H.GL=2;H.rohr([[10,0,0],[13,0,0],[27,0,0]],[1.6,5,.05],'#d8ccff',4)},10,{rand:.8}),
  wirbel=M(()=>{H.GL=2;const P=[];for(let i=0;i<=11;i++){const a=i/11*5.2;P.push([i*.16,cos(a)*6.4,sin(a)*6.4])}H.rohr(P,P.map((_,i)=>.12+.75*sin(i/11*PI)),W,4)},40,{rand:.18,schatten:false}),
  kugel=M(()=>{H.GL=.9;H.kug(0,0,0,5,5,5,'#3a4050',{n:10,m:7});H.dreh([[-.9,5.15],[.9,5.15]],{c:'#c8902c',n:10,auf:1});H.GL=2;H.kug(0,5.6,0,1.3,1.5,1.3,'#ffd060',{n:6,m:4})},24,{rand:.7}),
  glutk=M(()=>{H.GL=2;H.kug(0,0,0,5.4,5.4,5.4,'#ff8a20',{n:10,m:7});H.GL=.2;for(const[x,y,z]of[[4,2.6,1],[-3.4,3.4,2],[0,-3.6,3.8],[1,3,-4],[-3,-2,-3.6],[3.6,-2.6,-2]])H.kug(x,y,z,2.3,2.1,2.3,'#4a2420',{n:6,m:4})},16,{rand:.7}),
  eisk=M(()=>{H.GL=2;H.kug(0,0,0,4.6,4.6,4.6,'#9fe8ff',{n:7,m:5});for(const[x,y,z]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.6,.6,.6],[-.6,.6,-.6]])H.rohr([[x*3,y*3,z*3],[x*8.6,y*8.6,z*8.6]],[1.7,.05],x*y?W:'#d8f8ff',4)},16,{rand:.6}),
  dornk=M(()=>{H.GL=.9;H.kug(0,0,0,4.8,4.8,4.8,'#4c5466',{n:9,m:6});for(let i=0;i<12;i++){const y=1-(i+.5)/6,r=Math.sqrt(1-y*y),a=i*2.4;H.rohr([[cos(a)*r*4,y*4,sin(a)*r*4],[cos(a)*r*9.4,y*9.4,sin(a)*r*9.4]],[1.6,.05],'#e4ebf4',4)}},16,{rand:.6}),
  splitt=M(()=>{H.GL=1.2;H.rohr([[-5,0,0],[1,0,0],[8,0,0]],[.1,2,.05],'#e8eef6',4)},60,{rand:.5}),
  zapfen=M(()=>{H.GL=2;H.dreh([[0,1.7],[3,2.2],[11,.05]],{c:'#9fe8ff',n:5,sh:[.75,1.2]})},50,{rand:.5}),
  tropfen=M(()=>{H.GL=2;H.kug(0,0,0,1.7,1.7,1.7,'#7dff4a',{n:6,m:4})},50,{rand:.35,schatten:false}),
  zunge=M(()=>{H.GL=2;H.dreh([[-.6,.2],[.6,1.35],[1.8,1.5],[3.4,.95],[5,.4],[6.6,.03]],{c:W,n:6,sh:[1,.86]})},70,{rand:.3,schatten:false});
 // Weg eines Geschosses: q.w, sonst der Bau, bei dem es gestartet ist
 const wegVon=(q,f,ty)=>{if(q.w!==undefined&&q.w!==null&&q.w!=='')return q.w;if(f.w!==undefined)return f.w;let b=null,bd=18;const x=q.x-(q.vx||0)*q.age,y=q.y-(q.vy||0)*q.age;for(const a of Wv.bau||[])if(a&&a.ty===ty&&a.o===q.o){const d=Math.hypot(a.x-x,(a.y-y)*YS);if(d<bd){bd=d;b=a}}
  const w=b?BAU3D.wege(b):null;return f.w=w?w[1]||w[0]:''};
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true};
 // Jedes Geschoss meldet sich je Bild; ist es weg, laeuft einmal sein Einschlag am letzten Ort
 const LEB=new Map();let bild=0;const hier=(p,f,o)=>{let e=LEB.get(f);if(!e)LEB.set(f,e={});Object.assign(e,o,{t:p.t,o:p.o,v4:p.v4,age:p.age,r:p.r,R:p.col,bild,tk:bt()})};
 const nahM=(x,z,d)=>{for(const m of Wv.al||[])if(m.mon&&m.act!=='die'&&m.act!=='rise'&&Math.hypot(m.x-x,m.y*YS-z)<d+(m.r||9))return m;for(const m of Wv.al||[])if(m.mon&&Math.hypot(m.x-x,m.y*YS-z)<d+(m.r||9))return m;return null};
 const tropf=(x,y,z,n,v)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),q=v*rn(.4,1);tropfen.lass(x,y,z,{l:rn(20,32),vx:cos(a)*q,vz:sin(a)*q,vy:rn(.8,2)*v*.7,schwer:.16,je(b,u){b.s=(1-u*u)*1.1}})}};
 const eiss=(x,g,z,n,r,h=1)=>{for(let i=0;i<n;i++){const a=i*TAU/n+rn(-.3,.3),q=r*rn(.35,1);zapfen.lass(x+cos(a)*q,g-1,z+sin(a)*q,{l:rn(26,40),a:-0+a,n:-.35,je(b,u){const e=Math.min(1,b.t/5)*(u>.75?(1-u)*4:1);b.s=[e*h,e*h*(.8+.4*(i%2)),e*h]}})}};
 // Stufe 4: stehen viele Tuerme davon, bekommt nur ein Teil der Geschosse Spur und Einschlag (STUFE4.dichte)
 const D4=v4=>v4?STUFE4.dichte():1,los=v4=>{const d=D4(v4);return d>=1||Math.random()<d};
 // ---------------------------------------------------------- PFEILE
 WEG.a_bpfeil=true;
 PROJ.a_bpfeil=(p,f,g,z)=>{if(!da())return;const w=wegVon(p,f,'arrow'),k=p.age,t=bt(),vz=p.vy*YS,v=Math.hypot(p.vx,vz)||1,a=Math.atan2(vz,p.vx),C=cos(a),S=sin(a),z0=typeof p.z==='number'?p.z:g,c0=p.col||14,y=z0+c0+(14-c0)*kl(k/Math.max(1,p.r),0,1),n=k>p.r?0:Math.atan2((14-c0)/Math.max(1,p.r),v),neu=je(f,k),sp=neu&&los(p.v4),gr=w==='sturm'||p.gross;
  const x=p.x;hier(p,f,{w,x,y,z,g,a});
  if(gr){sturmpf.zeig(x,y,z,{a,n,r:t*.12,s:1.15});for(let i=0;i<4;i++){const d=-6-i*8,u=1.25-.17*i+.08*sin(t*.5+i);wirbel.zeig(x+C*d,y+n*d,z+S*d,{a,n,r:t*.42+i*1.7,s:[1.6,u,u],c:i%2?'#c8b8ff':W})}
   if(sp){if(k%2===0)ball(x-C*14+rn(-4,4),y-6,z-S*14+rn(-4,4),rn(2,3.4),'#e8e2ff',{vx:-C*.5,vz:-S*.5,vy:.2,l:20});spane(x-C*8-S*rn(-7,7),y+rn(-5,5),z-S*8+C*rn(-7,7),1,STU,3,{a:a+PI,w:.05,h:.02});if(k%4===0)ball(x,g+2,z,rn(2.4,3.6),ERDE(),{vx:-S*rn(-1,1),vz:C*rn(-1,1),vy:.3,l:18})}}
  else if(w==='schwer'){bolzen.zeig(x,y,z,{a,n,r:t*.2,s:1.1});if(sp){spane(x-C*10,y,z-S*10,1,['#ffffff','#a8b8d0'],2.2,{a:a+PI,w:.12,h:.05});if(k%3===0)ball(x-C*12,y,z-S*12,rn(1.6,2.4),'#c8ccd8',{vy:.05,l:12})}}
  else if(w==='gift'){giftpf.zeig(x,y,z,{a,n,r:t*.2,s:1.1});if(sp){if(k%2===0)tropfen.lass(x-C*4,y-2,z-S*4,{l:22,vx:C*.5+rn(-.2,.2),vz:S*.5+rn(-.2,.2),vy:rn(-.2,.4),schwer:.1,je(b,u){b.s=(1-u)*1.1}});if(k%3===0)ball(x-C*10,y,z-S*10,rn(1.8,3),k%2?'#8fdc6a':'#5fb848',{vy:.12,l:20})}}
  else if(w==='eis'){eispf.zeig(x,y,z,{a,n,r:t*.25,s:1.1});if(sp){ball(x-C*8,y+rn(-1,1),z-S*8,rn(1.8,3),k%2?'#e8fbff':'#a8e8ff',{vx:-C*.2,vz:-S*.2,vy:-.05,l:22});if(k%2)spane(x-C*8,y,z-S*8,1,EIS,.8,{h:.5})}}
  else{pfeil.zeig(x,y,z,{a,n,r:t*.2,s:w==='salve'?1:w==='schnell'?1.05:1.15,c:w==='salve'?'#ffe9a8':W});if(sp&&w)spane(x-C*9,y,z-S*9,1,GOLD,w==='salve'?2.4:3,{a:a+PI,w:.04,h:.02})}
  // Durchschlag: der schwere Bolzen fliegt weiter, jeder Durchstoss sprueht Funken
  if(neu&&(gr||w==='schwer')&&k-(f.ds||-9)>5&&(f.dn||0)<8){const m=nahM(x,z,7);if(m){f.ds=k;f.dn=(f.dn||0)+1;stern(x,y,z,gr?26:17,gr?'#b9a4ff':'#ffffff',7);spane(x,y,z,gr?10:6,gr?STU:['#ffffff','#ffd060'],3.4,{a,w:.6,h:.4})}}};
 const ENDE={a_bpfeil(e){if(!los(e.v4))return;const{x,y,z,g,a,w}=e,tr=nahM(x,z,20);if(!tr){ball(x,g+2,z,2.6,ERDE(),{l:16});spane(x,g+3,z,3,['#ffffff','#e8d8b0'],1.4);return}
   if(w==='eis'){stern(x,y,z,20,'#7fdcff',8);spane(x,y,z,10,EIS,2.8);eiss(x,g,z,kn(5),9,.9);for(let i=0;i<kn(4);i++)ball(x+rn(-5,5),y+rn(-5,3),z+rn(-5,5),rn(2.4,4),'#e8fbff',{vy:-.05,l:26})}
   else if(w==='gift'){stern(x,y,z,19,'#6ee04a',8);tropf(x,y,z,9,2);for(let i=0;i<kn(6);i++)ball(x+rn(-6,6),y+rn(-6,4),z+rn(-6,6),rn(2.8,4.8),i%2?'#8fdc6a':'#4f9a3a',{vy:.3,l:rn(26,38)})}
   else if(w==='sturm'||w==='schwer'){const s=w==='sturm';stern(x,y,z,s?34:22,s?'#b9a4ff':'#e8eef8',9);spane(x,y,z,s?16:9,s?STU:['#ffffff','#ffd060'],s?4.4:3,{a,w:1});if(s){bogen(1,x,g+1.4,z,{w:PI,r0:6,r1:40,l:15,c:'#b9a4ff',c2:W});for(let i=0;i<kn(8);i++)ball(x,g+3,z,rn(3,5),ERDE(),{vx:C(a+rn(-.8,.8))*rn(1,2.4),vz:sin(a+rn(-.8,.8))*rn(1,2.4),vy:rn(.2,.7),l:rn(20,32)})}}
   else{stern(x,y,z,w?14:12,w==='salve'?'#ffb02e':'#ffe080',7);spane(x,y,z,w?6:4,GOLD,2.2)}},
  a_bgran(e){const{x,z,w}=e,g=e.gz,r=kl(e.R||34,20,70),d=D4(e.v4),kn=n=>FX3.W.kn(n*d),ce=n=>Math.ceil(n*d);if(e.age<e.r-3)return;
   brocken(x,g+3,z,ce(w==='splitter'?7:4),STEIN(),1.6);
   if(w==='frost'){stern(x,g+10,z,34,'#7fdcff',9);bogen(1,x,g+1.4,z,{w:PI,r0:6,r1:r,l:15,c:'#7fdcff',c2:W});spane(x,g+8,z,ce(16),EIS,3.8);eiss(x,g,z,kn(9),r*.6,1.3);for(let i=0;i<kn(8);i++)ball(x+rn(-10,10),g+4,z+rn(-10,10),rn(3.4,6),i%2?'#e8fbff':'#b8ecff',{vx:rn(-1,1),vz:rn(-1,1),vy:.25,l:rn(24,36)});return}
   const heiss=w==='flamme'||w==='inferno',gross=w==='inferno';stern(x,g+12,z,gross?46:heiss?36:30,heiss?'#ff6a1a':'#ffb040',9);spane(x,g+8,z,ce(gross?22:13),w==='splitter'?['#ffffff','#c8d4e4','#ffd060']:FEU,gross?5:3.8);
   for(let i=0;i<kn(heiss?6:9);i++){const a=rn(0,TAU),v=rn(.6,1.6);ball(x+cos(a)*6,g+5,z+sin(a)*6,rn(4,7),i%3?'#6a5a5a':'#3a3030',{vx:cos(a)*v,vz:sin(a)*v,vy:rn(.4,1),l:rn(26,42)})}
   if(heiss)for(let i=0;i<kn(gross?16:9);i++){const a=rn(0,TAU),q=rn(4,r*.6);zunge.lass(x+cos(a)*q,g+1,z+sin(a)*q,{l:rn(16,28),vy:rn(.5,1.5),vx:cos(a)*.6,vz:sin(a)*.6,a,c:FEU[i%3],je(b,u){b.s=(gross?3.4:2.6)*(1-u)}})}
   if(!heiss)decke(0,x,g+1,z,{r:r*.7,l:46,g:4,c:'#ffb050',c2:'#2a1a14'})},
  a_bsplit(e){const{x,y,z,a}=e;spane(x,y,z,4,['#ffffff','#c8d4e4'],2,{a,w:1.2});if(nahM(x,z,16))stern(x,y,z,12,'#ffffff',6);else ball(x,e.g+2,z,2,ERDE(),{l:12})}};
 const C=cos;
 // ---------------------------------------------------------- GRANATEN: Hoehe wie das Tafelbild (Bogen), Bodenkreise bleiben 2D
 BOX.a_bgran=(p,b)=>da()?{f:b.f,h:null}:b;
 PROJ.a_bgran=(p,f,g,z)=>{if(!da())return;const w=wegVon(p,f,'mortar'),k=p.age,t=bt(),u=kl(k/Math.max(1,p.r),0,1),re=Math.max(0,p.r-k);if(f.gz===undefined)f.gz=K3D.hAt(p.x+p.vx*re,p.y+p.vy*re);
  const z0=typeof p.z==='number'?p.z:g,y=z0*(1-u)+f.gz*u+40*(1-u)+4+260*u*(1-u),x=p.x,neu=je(f,k),a=Math.atan2(p.vy*YS,p.vx),M1=w==='frost'?eisk:w==='flamme'||w==='inferno'?glutk:w==='splitter'?dornk:kugel,s=w==='inferno'?1.45:w==='doppel'?.95:w==='feuer'?.95:1.15;
  hier(p,f,{w,x,y,z,g,gz:f.gz,a});M1.zeig(x,y,z,{a,n:-t*.16,r:t*.05,s});if(!neu||!los(p.v4))return;
  if(w==='flamme'||w==='inferno'){const n=w==='inferno'?2:1;for(let i=0;i<n;i++)zunge.lass(x+rn(-2,2),y-2,z+rn(-2,2),{l:16,vy:.5,a:rn(0,6),c:FEU[(k+i)%3],je(b,v){b.s=(n>1?2.6:2)*(1-v)}});if(k%2)ball(x,y,z,rn(2.6,4),'#5a4848',{vy:.4,l:24})}
  else if(w==='frost'){ball(x+rn(-2,2),y,z+rn(-2,2),rn(2.4,4),k%2?'#e8fbff':'#a8e8ff',{vy:-.1,l:24});if(k%2)spane(x,y,z,1,EIS,1,{h:.4})}
  else{if(k%2===0)ball(x,y,z,rn(2,3.4),'#8a8890',{vy:.25,l:20});spane(x,y+4,z,1,w==='splitter'?['#ffffff','#c8d4e4']:FEU,.9,{h:1})}};
 // Splitter: kurz, gerade, dreht sich schnell
 WEG.a_bsplit=true;
 PROJ.a_bsplit=(p,f,g,z)=>{if(!da())return;const a=Math.atan2((p.vy||0)*YS,p.vx||0),y=(typeof p.z==='number'?p.z:g)+11,t=bt();hier(p,f,{w:'splitter',x:p.x,y,z,g,a});splitt.zeig(p.x,y,z,{a,r:t*.7,s:1.25});if(je(f,p.age))spane(p.x-cos(a)*5,y,z-sin(a)*5,1,['#ffffff','#ffd060'],2.4,{a:a+PI,w:.08,h:.03})};
 FX3.TEIL.push({netze(){LEB.clear()},je(){bild++;for(const[f,e]of LEB)if(e.bild<bild-1){LEB.delete(f);if(da()&&bt()-e.tk<14&&ENDE[e.t])FX3.leise(FX3.stimme(e.o,e.t),()=>FX3.gross(KLAR3.fremd(Wv.P[e.o]),()=>ENDE[e.t](e)))}},weg(){LEB.clear()}});

 // ============================================================ BODENFLAECHEN
 const MAXF=48,NF=1800,NK=700,ART={flamme:0,frost:1,inferno:2},FL=new Map();let T=null,sc=null,q=1,N=null,uT={value:0},uR={value:0},uF={value:1},t0=0,neuBau=false,vR=0;
 // Ruhige Flaechen (SRUHE, uebersicht.js): durchscheinend und gedaempft, aber in Bewegung: fliessende Glut, zuengelnde Flammen, schimmerndes Eis. Gleiche Flaechen, die sich ueberlappen, verschmelzen: iN0 bis iN3 = Nachbarn (Abstand x, z, Radius, minus = der Nachbar malt den gemeinsamen Teil)
 // uR 0 = altes volles Bild, sonst an. uF = Staerke der Fuellung und der Flammen (1 lebendig, 0 ganz fein). Das Muster haengt an der Karte (vW), darum laeuft es ueber verschmolzene Flaechen ohne Naht durch
 const ruhe=()=>typeof SRUHE!=='undefined'?SRUHE.flaeche():null;
 // Farben unten stehen so, wie man sie sieht (sRGB); pow 2.2 rechnet sie fuer colorspace_fragment um
 const RAU=`float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}`,
  // i = (Start, Ende): waechst schnell heran, geht weich aus
  ZEIT=`float da(vec2 i){return smoothstep(0.,14.,uT-i.x)*smoothstep(0.,22.,i.y-uT);}`;
 // Boden: eine Scheibe je Flaeche. iA = (Radius, Art, Saat)
 const BV=`uniform float uT;attribute vec3 iP;attribute vec3 iA;attribute vec2 iZ;attribute vec3 iN0;attribute vec3 iN1;attribute vec3 iN2;attribute vec3 iN3;varying vec2 vP;varying vec2 vA;varying float vD;varying float vQ;varying vec3 vN0;varying vec3 vN1;varying vec3 vN2;varying vec3 vN3;varying vec2 vW;${ZEIT}
  void main(){vD=da(iZ);vQ=iA.x*(.55+.45*vD);vN0=iN0;vN1=iN1;vN2=iN2;vN3=iN3;vP=position.xz;vA=iA.yz;vec3 p=vec3(position.x*iA.x,0.,position.z*iA.x)*(.55+.45*vD)+iP;vW=p.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  BF=`uniform float uT;uniform float uR;uniform float uF;varying vec2 vP;varying vec2 vA;varying float vD;varying float vQ;varying vec3 vN0;varying vec3 vN1;varying vec3 vN2;varying vec3 vN3;varying vec2 vW;${RAU}
  float nb(vec2 w,vec3 k,float d){if(k.z==0.)return d;float q=abs(k.z)-length(w-k.xy);if(q>0.){if(k.z<0.)return -99.;return max(d,q);}return d;}
  void main(){float r=length(vP),a=atan(vP.y,vP.x),s=vA.y;vec3 c;float al=1.;
   if(uR>.5){   // d = Abstand zum gemeinsamen Rand in Kartenpunkten
    if(r>1.)discard;vec2 w=vP*vQ;float d=(1.-r)*vQ;d=nb(w,vN0,d);d=nb(w,vN1,d);d=nb(w,vN2,d);d=nb(w,vN3,d);if(d<-50.)discard;
    if(vA.x>.5&&vA.x<1.5){   // Eis: durchscheinende Schollen, feine Risse, wandernder Glanz
     vec2 g=vW*.075,i=floor(g);float d1=9.,d2=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),k=i+o+vec2(h(i+o),h(i+o+7.));float q=length(g-k);if(q<d1){d2=d1;d1=q;id=h(i+o+3.);}else if(q<d2)d2=q;}
     c=mix(vec3(.08,.46,.95),vec3(.26,.68,1.),id);al=.38+.14*id+.07*sin(uT*.05+id*20.);if(d2-d1<.06){c=vec3(.76,.92,1.);al=.5;}float gl=fract((vW.x+vW.y*.6)*.0085-uT*.0055);if(gl>.44&&gl<.5||gl>.52&&gl<.54){c=mix(c,vec3(.9,.98,1.),.6);al+=.2;}
     al*=.5+.5*uF;float R=1.7+.9*n(vW*.35);if(d<R){c=vec3(.74,.93,1.);al=.78;}else if(d<R+4.){c=mix(c,vec3(.6,.86,1.),.5);al+=.16;}}
    else{   // Glut: dunkler Schleier, darin fliessen warme Adern, der Rand flackert
     float inf=step(1.5,vA.x);vec2 g=vW*(.075+.012*inf);float m=n(g+vec2(uT*.013,-uT*.009))*.65+n(g*2.1-vec2(uT*.018,uT*.004))*.35,ad=abs(m-.5),br=.05+.03*inf+.02*sin(uT*.09+vW.x*.05);
     c=vec3(.42,.09,.03);al=.36;if(ad<br*2.3){c=vec3(.8,.22,.04);al=.48;}if(ad<br){c=vec3(1.,.45,.08);al=.58;}if(ad<br*.4){c=vec3(1.,.72,.26);al=.68;}
     al*=.5+.5*uF;float R=1.5+1.9*n(vec2(vW.x*.2+uT*.05,vW.y*.2-uT*.06));if(d<R){c=mix(vec3(.96,.56,.2),vec3(1.,.72,.34),inf);al=.8;}else if(d<R+4.){c=vec3(.8,.32,.1);al=max(al,.4);}}}
   else if(vA.x>.5&&vA.x<1.5){   // Eis: Schollen, helle Risse, wandernder Glanz, gezackter Schneerand
    float R=.95-.09*abs(fract(a/6.28318*13.+s)-.5)*2.;if(r>R)discard;vec2 g=vP*3.2+s,i=floor(g);float d1=9.,d2=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),k=i+o+vec2(h(i+o),h(i+o+7.));float d=length(g-k);if(d<d1){d2=d1;d1=d;id=h(i+o+3.);}else if(d<d2)d2=d;}
    c=mix(vec3(.16,.5,.82),vec3(.42,.8,.97),id);float e=d2-d1;if(e<.07)c=vec3(.86,.97,1.);float gl=fract((vP.x+vP.y*.6)*.45-uT*.0065+s);if(gl>.44&&gl<.5||gl>.52&&gl<.54)c=mix(c,vec3(1.),.75);if(r>R-.1)c=vec3(.93,.99,1.);if(r>R-.025)c=vec3(.2,.5,.75);al=.9;}
   else{   // Glut: dunkle Kruste, fliessende helle Adern, leuchtender Rand. Inferno heller und mit mehr Adern
    float inf=step(1.5,vA.x),R=.95+.05*n(vec2(a*4.+s,uT*.03));if(r>R)discard;vec2 g=vP*(3.6+inf)+s;float w=n(g+vec2(uT*.012,-uT*.008))*.65+n(g*2.1-vec2(uT*.016,0.))*.35,ad=abs(w-.5);float br=.045+.05*inf+.02*sin(uT*.11+s*5.);
    c=mix(vec3(.2,.045,.03),vec3(.42,.1,.03),inf);if(ad<br*2.2)c=vec3(.86,.2,.03);if(ad<br)c=vec3(1.,.55,.08);if(ad<br*.45)c=vec3(1.,.92,.5);
    if(r>R-.12)c=vec3(.95,.27,.04);if(r>R-.07)c=mix(vec3(1.,.6,.1),vec3(1.,.93,.55),inf*.8);al=.9;}
   gl_FragColor=vec4(pow(c,vec3(2.2)),al*vD);
   #include <colorspace_fragment>
  }`;
 // Flammen, Rauch, Funken, Glitzer, Nebel: Karten zur Kamera. iA = (Groesse, Art, Saat); Art 0 Flamme, 1 Inferno-Flamme, 2 Rauch, 3 Funke, 4 Glitzer, 5 Nebel
 const FV=`uniform float uT;attribute vec3 iP;attribute vec3 iA;attribute vec2 iZ;uniform float uR;uniform float uF;varying vec2 vU;varying vec3 vA;varying float vK;varying float vD;${ZEIT}
  void main(){vD=da(iZ);float s=iA.z,k=iA.y,g=iA.x*(uR>.5?.72+.28*uF:1.),ph;vU=vec2(position.x,position.y);vec3 p=iP;vec2 e=vec2(position.x,position.y);
   if(k<1.5){ph=fract(uT/(34.+16.*s)+s*7.);float l=.62+.38*sin(ph*3.14159)+.1*sin(uT*.37+s*40.);e*=vec2(g*.5*(.8+.2*l),g*l)*vD;}
   else if(k<2.5){ph=fract(uT/(90.+30.*s)+s*5.);p.y+=8.+ph*42.;p.x+=sin(uT*.02+s*20.)*5.*ph;e=(e-vec2(0.,.5))*vec2(1.,2.)*g*(.45+.75*ph);}
   else if(k<3.5){ph=fract(uT/(42.+26.*s)+s*9.);p.y+=3.+ph*40.;p.x+=sin(uT*.09+s*30.)*4.;p.z+=cos(uT*.07+s*50.)*4.;e=(e-vec2(0.,.5))*vec2(1.,2.)*g*(1.-ph);}
   else if(k<4.5){ph=fract(uT/(60.+50.*s)+s*3.);e=(e-vec2(0.,.5))*vec2(1.,2.)*g*pow(max(0.,sin(ph*3.14159)),6.);p.y+=1.5;}
   else{ph=fract(uT/(130.+40.*s)+s*5.);p.x+=(ph-.5)*16.*sin(s*40.);p.z+=(ph-.5)*16.*cos(s*40.);p.y+=3.+2.*sin(ph*3.14);e=(e-vec2(0.,.5))*vec2(1.,1.1)*g;}
   vK=ph;vA=iA;vec4 m=modelViewMatrix*vec4(p,1.);m.xy+=e;if(k>1.5)m.z+=6.;gl_Position=projectionMatrix*m;}`,
  FF=`uniform float uT;uniform float uR;uniform float uF;varying vec2 vU;varying vec3 vA;varying float vK;varying float vD;${RAU}
  void main(){float s=vA.z,k=vA.y;vec3 c;float al=1.;
   if(k<1.5){float y=vU.y,x=vU.x+(sin(uT*.23+y*5.+s*40.)*.2+sin(uT*.41+y*9.+s*70.)*.07)*y;float w=.9*sin(3.14159*pow(clamp(y*.97+.03,0.,1.),.55))*(1.-.25*y);w=max(w,.001);float d=abs(x)/w,z=abs(x-.32+y*.1)/max(.001,.3*sin(3.14159*clamp((y-.1)/.62,0.,1.)));d=min(d,z*1.02);if(d>1.)discard;
    float inn=d*.75+y*.62;c=d>.86?vec3(.5,.07,.03):inn>.74?vec3(1.,.27,.04):inn>.45?vec3(1.,.6,.09):vec3(1.,.93,.5);if(k>.5){c=d>.88?vec3(.62,.08,.02):inn>.86?vec3(1.,.32,.04):inn>.58?vec3(1.,.72,.14):vec3(1.,.99,.8);}if(uR>.5){c*=vec3(1.,.88,.8);al=(d>.86?.7:.84)*(.72+.28*uF);}}
   else{vec2 p=vec2(vU.x,vU.y*2.-1.);float r=length(p);
    if(k<2.5){float R=.86+.14*n(vec2(atan(p.y,p.x)*2.+s*9.,uT*.02));if(r>R)discard;c=p.y+p.x*.4>.25?vec3(.42,.37,.4):vec3(.27,.23,.27);al=.62*sin(vK*3.14159)*vD;}
    else if(k<3.5){if(abs(p.x)+abs(p.y)>1.)discard;c=vK<.5?vec3(1.,.9,.45):vec3(1.,.5,.1);al=vD;}
    else if(k<4.5){float d=min(abs(p.x)*7.+abs(p.y),abs(p.y)*7.+abs(p.x));if(d>1.)discard;c=vec3(1.);al=vD;}
    else{if(r>1.)discard;c=vec3(.88,.97,1.);al=.3*(1.-r)*sin(vK*3.14159)*vD*1.6;}}
   if(al<.02)discard;gl_FragColor=vec4(pow(c,vec3(2.2)),al);
   #include <colorspace_fragment>
  }`;
 // Kristalle: echte Form mit Facetten, Kontur steckt in derselben Form (o = 1: umgestuelpte Huelle). iA = (Hoehe, Dicke, Richtung)
 const KV=`uniform float uT;attribute vec3 iP;attribute vec3 iA;attribute vec2 iZ;attribute float o;varying vec3 vN;varying float vO;varying float vH;${ZEIT}
  void main(){float d=da(iZ),e=d*(1.+.25*sin(3.14159*clamp((uT-iZ.x)/20.,0.,1.)));vec3 p=vec3(position.x*iA.y,position.y*iA.x*e,position.z*iA.y)+normal*o*.75;vN=normal;vO=o;vH=position.y;float t=.32,c=cos(t),s=sin(t),x=p.x*c+p.y*s,y=p.y*c-p.x*s;float C=cos(iA.z),S=sin(iA.z);vec3 w=vec3(x*C-p.z*S,y,x*S+p.z*C);vN=vec3(normal.x*C-normal.z*S,normal.y,normal.x*S+normal.z*C);gl_Position=projectionMatrix*modelViewMatrix*vec4(w*max(.001,d)+iP,1.);}`,
  KF=`varying vec3 vN;varying float vO;varying float vH;void main(){vec3 c;if(vO>.5){if(gl_FrontFacing)discard;c=vec3(.03,.07,.16);}else{if(!gl_FrontFacing)discard;float l=dot(normalize(vN),normalize(vec3(.5,.6,.62)));c=l>.55?vec3(.9,.98,1.):l>.05?vec3(.5,.84,1.):vec3(.2,.52,.86);if(vH>.86)c=vec3(1.);}gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
   #include <colorspace_fragment>
  }`;
 function netze(T3,s,qq){weg(sc);T=T3;sc=s;q=qq;const inst=(g,n,nb)=>{const G=new T.InstancedBufferGeometry();for(const k in g)G.setAttribute(k,new T.Float32BufferAttribute(g[k][0],g[k][1]));for(const[k,m]of[['iP',3],['iA',3],['iZ',2],...(nb?[['iN0',3],['iN1',3],['iN2',3],['iN3',3]]:[])]){const a=new T.InstancedBufferAttribute(new Float32Array(n*m),m);a.setUsage(T.DynamicDrawUsage);G.setAttribute(k,a)}G.instanceCount=0;return G},
   stoff=(v,f,o)=>new T.ShaderMaterial(Object.assign({uniforms:{uT,uR,uF},vertexShader:v,fragmentShader:f},o)),netz=(G,m,ro)=>{const o=new T.Mesh(G,m);o.frustumCulled=false;o.visible=false;o.renderOrder=ro;s.add(o);return o};
  const kp=[],kn3=[],ko=[];for(const o of[1,0])for(let i=0;i<5;i++){const a=i/5*TAU,b=(i+1)/5*TAU,m=(a+b)/2,P=(w,r,y)=>[cos(w)*r,y,sin(w)*r],F=[[P(b,.7,0),P(a,.7,0),P(a,1,.35)],[P(b,.7,0),P(a,1,.35),P(b,1,.35)],[P(b,1,.35),P(a,1,.35),[0,1,0]]];F.forEach((t,j)=>{for(const v of t){kp.push(...v);const w=o?Math.atan2(v[2],v[0]):m,y=o&&v[1]>.9?1:j===2?.35:.05,l=Math.hypot(1,y);kn3.push(o&&v[1]>.9?0:cos(w)/l,y/l,o&&v[1]>.9?0:sin(w)/l);ko.push(o)}})}
  N={b:netz(inst({position:[[-1,0,1,1,0,1,1,0,-1,-1,0,1,1,0,-1,-1,0,-1],3]},MAXF,1),stoff(BV,BF,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),1.15),
   f:netz(inst({position:[[-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3]},NF),stoff(FV,FF,{transparent:true,depthWrite:false}),3.3),
   k:netz(inst({position:[kp,3],normal:[kn3,3],o:[ko,1]},NK),stoff(KV,KF,{side:T.DoubleSide}),2)};neuBau=true}
 function weg(s){if(!N)return;for(const k in N){if(s)s.remove(N[k]);N[k].geometry.dispose();N[k].material.dispose()}N=null}
 // Alle Netze neu fuellen: nur bei neuer oder verschwundener Flaeche
 const zf=(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)};
 function fuelle(){const Z={b:0,f:0,k:0},max={b:MAXF,f:NF,k:NK},setz=(k,x,y,z,a,b,c,e)=>{const i=Z[k];if(i>=max[k])return;Z[k]++;const A=N[k].geometry.attributes;A.iP.array.set([x,y,z],i*3);A.iA.array.set([a,b,c],i*3);A.iZ.array.set([e.s-t0,e.e-t0],i*2)};
  const LF=vR?[...FL.values()]:null,NB=N.b.geometry.attributes;
  for(const e of FL.values()){const x=e.x,z=e.y*YS,g=K3D.hAt(e.x,e.y),R=e.r,s=zf(e.n,1),inf=e.art===2,fl=kl(R*R/1600,.4,3);setz('b',x,g+1.2,z,R,e.art,s*10,e);
   const ort=(i,n,m)=>{const a=i*2.39996+s*6,r=Math.sqrt((i+.5)/n)*R*m;return[x+cos(a)*r,z+sin(a)*r]},hoch=(X,Z1)=>{const h=K3D.hAt(X,Z1/YS);return Math.abs(h-g)>12?null:h},teil=(n,m,k,art,gr,h=0)=>{for(let i=0;i<n;i++){const[X,Z1]=ort(i,n,m),y=hoch(X,Z1);if(y===null)continue;setz(k,X,y+h,Z1,gr(i),art,zf(i+e.n*7,art+2),e)}};
   const hq=q?1:.5;
   if(vR){   // ruhig: kleine Flammen oder Kristalle nur am sichtbaren Rand, kein Rauch
    const i=Z.b-1,j=LF.indexOf(e),L=[];LF.forEach((o,k)=>{if(o===e||L.length>=4||o.art===1!==(e.art===1))return;const dx=o.x-e.x,dz=(o.y-e.y)*YS;if(Math.hypot(dx,dz)<o.r+R&&Math.abs(K3D.hAt(o.x,o.y)-g)<2)L.push([dx,dz,k<j?-o.r:o.r])});
    if(i>=0&&i<MAXF)for(let k=0;k<4;k++)NB['iN'+k].array.set(L[k]||[0,0,0],i*3);
    const frei=(X,Z1)=>!L.some(o=>o[2]<0&&Math.hypot(X-x-o[0],Z1-z-o[1])<-o[2]),v=vR.n;   // wo der Nachbar schon malt, stehen keine zweiten Flammen
    const streu=(n,m,k,art,gr,h=0)=>{for(let i=0;i<n;i++){const[X,Z1]=ort(i,n,m);if(!frei(X,Z1))continue;const y=hoch(X,Z1);if(y!==null)setz(k,X,y+h,Z1,gr(i),art,zf(i+e.n*7,art+2),e)}};
    if(e.art===1){const n=Math.round(8*Math.sqrt(fl)*hq*v);for(let i=0;i<n;i++){const a=i/n*TAU+zf(i,e.n)*.5+s*6,r=R*(i%3?.84+.08*zf(i,3):.45+.2*zf(i,4)),X=x+cos(a)*r,Z1=z+sin(a)*r,y=hoch(X,Z1);if(y===null||!frei(X,Z1))continue;const h=4+5*zf(i,e.n+5);setz('k',X,y-.5,Z1,h,1.3+h*.09,a,e)}
     streu(Math.round(9*fl*hq*v),.88,'f',4,i=>5+3*zf(i,9));if(q)streu(Math.round(5*fl*v),.75,'f',5,i=>12+6*zf(i,8))}
    else{const n=Math.round((inf?13:9)*fl*hq*v);streu(n,.92,'f',inf?1:0,i=>(inf?13.5:10.5)*(1.1-.35*i/n)*(.75+.5*zf(i,e.n)));streu(Math.round((inf?9:6)*fl*hq*v),.85,'f',3,i=>(inf?1.5:1.2)+zf(i,7))}continue}
   if(e.art===1){const n=Math.round(9*Math.sqrt(fl)*hq);for(let i=0;i<n;i++){const a=i/n*TAU+zf(i,e.n)*.5+s*6,r=R*(i%3?.78+.12*zf(i,3):.35+.2*zf(i,4)),X=x+cos(a)*r,Z1=z+sin(a)*r,y=hoch(X,Z1);if(y===null)continue;const h=7+9*zf(i,e.n+5);setz('k',X,y-.5,Z1,h,1.7+h*.09,a,e);if(i%2)setz('k',X+cos(a+1.5)*3.4,y-.5,Z1+sin(a+1.5)*3.4,h*.55,1.5,a+.9,e)}
    teil(Math.round(8*fl*hq),.85,'f',4,i=>5+3*zf(i,9));if(q)teil(Math.round(5*fl),.75,'f',5,i=>12+6*zf(i,8))}
   else{const n=Math.round((inf?20:13)*fl*hq);teil(n,.86,'f',inf?1:0,i=>(inf?19:14)*(1.15-.45*i/n)*(.8+.45*zf(i,e.n)));if(q)teil(Math.round((inf?6:4)*fl),.6,'f',2,i=>6+3*zf(i,6),inf?8:3);teil(Math.round((inf?10:6)*fl*hq),.8,'f',3,i=>(inf?1.6:1.2)+zf(i,7))}}
  for(const k in N){const G=N[k].geometry;G.instanceCount=Z[k];N[k].visible=Z[k]>0;for(const a of k==='b'&&vR?['iP','iA','iZ','iN0','iN1','iN2','iN3']:['iP','iA','iZ']){const A=G.attributes[a];A.clearUpdateRanges&&A.clearUpdateRanges();A.addUpdateRange&&A.addUpdateRange(0,Z[k]*A.itemSize);A.needsUpdate=true}}}
 let nr=0;
 function flaechen(){if(!N)return;const L=da()&&Wv.bfl||[];if(!L.length&&!FL.size){if(N.b.visible||N.f.visible||N.k.visible)for(const k in N)N[k].visible=false;return}
  let neu=neuBau;neuBau=false;const v=ruhe();if((vR&&vR.n)!==(v&&v.n))neu=true;vR=v;uR.value=v?1:0;uF.value=v?v.f:1;if(!FL.size)t0=tick;const jetzt=tick;
  for(let i=0;i<L.length;i++){const b=L[i];if(!b||b.x!==b.x||!(b.t>0))continue;const art=ART[b.art]??0,id=b.id??i,e=FL.get(id),end=jetzt+b.t;
   if(!e||e.x!==b.x||e.y!==b.y||e.art!==art){FL.set(id,{x:b.x,y:b.y,r:b.r||40,art,s:jetzt,e:end,n:(typeof id==='number'?id:i)%997+1,da:jetzt});neu=true;if(FL.size<=MAXF)FX3.leise(FX3.stimme(b.o,'a_bgran'),()=>auf(b,art))}else{e.da=jetzt;if(Math.abs(e.e-end)>8||e.r!==(b.r||40)){e.e=end;e.r=b.r||40;neu=true}}}
  // Flaeche weg: kurz ausgehen lassen, dann loeschen
  for(const[id,e]of FL){if(e.da!==jetzt&&(jetzt-e.da>1||jetzt<e.da)&&e.e>jetzt+16){e.e=jetzt+16;neu=true}if(e.e<=jetzt||jetzt<e.s){FL.delete(id);neu=true}}
  uT.value=jetzt-t0;if(neu)fuelle()}
 // Beim Entstehen: Fauchen oder Klirren
 function auf(b,art){const g=K3D.hAt(b.x,b.y),z=b.y*YS,r=b.r||40;if(art===1){spane(b.x,g+4,z,8,EIS,2.6);return}for(let i=0;i<kn(art?12:7);i++){const a=rn(0,TAU),u=rn(.2,.8)*r;zunge.lass(b.x+cos(a)*u,g+1,z+sin(a)*u,{l:rn(16,26),vy:rn(.6,1.4),a,c:FEU[i%3],je(q,v){q.s=(art?3:2.2)*(1-v)}})}}
 FX3.TEIL.push({netze,je(){const a=performance.now();try{flaechen()}catch(e){if(!A.f){A.f=1;console.error('BAUFX',e)}}A.ms+=(performance.now()-a-A.ms)*.1},weg(s){weg(s);sc=null}});
 A.flaechen=()=>FL.size;A.info=()=>({fl:FL.size,b:N?N.b.geometry.instanceCount:0,f:N?N.f.geometry.instanceCount:0,k:N?N.k.geometry.instanceCount:0,ms:A.ms,leb:LEB.size});
 return A})();
