// Fallen Thrones - SURVIVAL: EFFEKTE DER WAREN IN 3D (Chat WAREN). Nur Bild, nie Spielregel
// =====================================================================================
// Je Ware eine Daueranzeige am Helden (DAUER[ware]: jedes gemalte Bild, feste Dinge; SPUR[ware]: je Spielschritt, Teilchen) und ein Ausloese-Effekt (PROJ.a_w...).
// Alles kommt aus Daten, die auch der Online-Gast hat: p.it, p.wk (survival_waren.js), Geschosse a_w... und die Knochen der Figur (Waffe, Fuesse, Kopf).
// Vom Nutzer entschieden: W1a W2a W3b W4b W5a W6a W7a W8a (Hund) W9a W10a W11b W12a.
// Damit sich mehrere Waren an einem Helden nicht decken, hat jede ihre Hoehe: Fuesse Stiefel und Trommel, Huefte Gold und Kelch, Brust Frost, Kopf Schutzgeist und Fackel, darueber Feder.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||typeof H3N==='undefined'||!H3N||typeof WAREN==='undefined')return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,{HIP,CH,HD,FAL,FTR,FTL,WPN}=H,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm;
 const hat=(p,k)=>Math.min(2,HAENDLER.hat(p,k)),glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 // ---------------------------------------------------------- KLEINE DINGE (je ein Netz, Farbe je Kopie)
 const glut=(f,n,o)=>modell(()=>{H.GL=2;f()},n,Object.assign({rand:.2,schatten:false},o)),W='#ffffff';
 const funke=glut(()=>H.kug(0,0,0,1,1,1,W,{n:8,m:5}),110,{rand:.16}),
  flamme=glut(()=>H.dreh([[-.6,.2],[.6,1.35],[1.8,1.5],[3.4,.95],[5,.4],[6.6,.03]],{c:W,n:7,sh:[1,.86]}),120,{rand:.28}),
  kristall=modell(()=>{H.GL=2;H.dreh([[-2.4,.05],[0,1.5],[5.4,.05]],{c:W,n:5,sh:[.72,1.15]})},70,{rand:.3}),
  muenze=modell(()=>{H.GL=2;H.kug(0,0,0,3,3,.75,'#f0a818',{n:12,m:6,e:.8});H.kug(0,0,0,1.9,1.9,1,'#ffe88a',{n:10,m:5,e:.7})},60,{rand:.32}),
  kreuz=glut(()=>{H.kug(0,0,0,2.5,.85,.85,W,{n:8,m:4,e:.3});H.kug(0,0,0,.85,2.5,.85,W,{n:8,m:4,e:.3})},40,{rand:.32}),
  geist=modell(()=>{H.GL=2;H.dreh([[-6.4,.2,.2,-4.6],[-4,1.5,1.5,-2.6],[-1.4,2.7,2.7,-.6],[1,3.3,3.3],[3,2.7,2.7],[4.3,.9,.9]],{c:'#d4f0ff',n:9,sh:[.66,1]});for(const s of[1,-1]){H.kug(2.5,1.7,s*1.35,.8,1.05,.6,'#0c2238',{n:6,m:4});H.rohr([[0,-.4,s*2.7],[1.6,-.9,s*4.2],[3,-.2,s*4.4]],[1,.75,.2],'#aee0ff',5)}},12,{rand:.36,schatten:false}),
  feder=glut(()=>{H.dreh([[-3,.15,.1],[-1,.5,.25],[2,1.9,.3,-.2],[6,2.2,.3,-.5],[9.6,1.1,.25,-1.1],[11.6,.05,.05,-1.8]],{c:'#ffb030',n:7,sh:[.72,1.2]});H.rohr([[0,-5,0],[.1,2,.1],[-.8,9,.1]],[.36,.42,.1],'#fff2c0',4)},40,{rand:.3}),
  fluegelf=glut(()=>H.dreh([[-3,.1,.15],[-1,.25,.7],[2,.3,2.1,.2],[6,.3,2.5,.5],[9.6,.25,1.4,1],[11.6,.05,.05,1.5]],{c:'#ffb030',n:7,sh:[.8,1.2]}),20,{rand:.3}),
  schwinge=modell(()=>{H.GL=2;for(let i=0;i<3;i++)H.rohr([[0,i*1.5,0],[-3-i*1.2,2+i*2.2,.7],[-7.4+i*.6,3+i*3,1]],[.9,1.05,.08],i%2?'#c8fff0':'#ffffff',5)},16,{rand:.3,schatten:false}),
  sonne=glut(()=>{H.kug(0,0,0,3.2,3.2,3.2,'#ffe9a0',{n:10,m:7});for(let i=0;i<8;i++){const a=i/8*TAU,r=i%2?7:5.8;H.rohr([[0,cos(a)*3.9,sin(a)*3.9],[0,cos(a)*r,sin(a)*r]],[.95,.05],'#ffb020',4);if(i%4)H.rohr([[sin(a)*3.9,cos(a)*3.9,0],[sin(a)*r,cos(a)*r,0]],[.95,.05],'#ff9010',4)}},8,{rand:.36}),
  pauke=modell(()=>{H.GL=2;H.orte([0,0,0],H.rot(0,PI/2,0),()=>{H.dreh([[-3.6,4.8],[0,5.6],[3.6,4.8]],{c:'#e0482c',n:12,sh:[.7,1.15]});H.dreh([[3.5,4.9],[4.3,4.4]],{c:'#fff0d0',n:12});H.dreh([[-4.3,4.4],[-3.5,4.9]],{c:'#fff0d0',n:12});H.dreh([[2.7,5.4],[3.7,5.2]],{c:'#f0b840',n:12,auf:1});H.dreh([[-3.7,5.2],[-2.7,5.4]],{c:'#f0b840',n:12,auf:1})})},5,{rand:.4}),
  wolke=modell(()=>{H.GL=2;for(const[x,y,z,r]of[[0,0,0,4],[-3.6,-.6,1.4,3],[3.4,-.8,-.8,3.1],[.4,-.4,3.4,2.8],[-.6,.2,-3.4,2.9]])H.kug(x,y,z,r,r*.8,r,'#9fb0e0',{n:9,m:6})},5,{rand:.4}),
  // Zacken 10 hoch, unten am Nullpunkt
  zack=glut(()=>H.rohr([[0,0,0],[1.5,2.4,.3],[-.7,4,-.3],[1.3,6.6,.4],[-.4,8,0],[.4,10,0]],[.1,.5,.55,.55,.45,.15],W,4),40,{rand:.3});
 // Groesse auf dem Handy: feste Dinge groesser als gebaut (die Zahlen in DAUER bleiben Masse am Helden)
 for(const[M,f]of[[kristall,1.8],[muenze,1.9],[geist,1.45],[feder,1.25],[fluegelf,1],[schwinge,1.75],[sonne,1.5],[pauke,1.25],[wolke,1.3],[zack,1.5],[flamme,1.35],[funke,1.35]]){const z0=M.zeig;
  M.zeig=(x,y,z,o={})=>{const q=o.s;if(q===undefined)o.s=f;else if(q.length)for(let i=0;i<3;i++)q[i]*=f;else o.s=q*f;return z0(x,y,z,o)}}
 // ---------------------------------------------------------- HILFEN
 const pt=(s,i,x,y,z)=>{const e=s.bones[i].matrixWorld.elements;return[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]};
 const klinge=p=>Math.max(9,((H.D[p.ci]||{}).kl||20)*.98),um=(o,a,r)=>[o.x+cos(a)*r,o.z+sin(a)*r];
 const zf=n=>{const u=Math.sin(n*127.1)*43758.5;return u-Math.floor(u)};      // fester Zufall 0 bis 1
 const FEU=['#ffe070','#ff9a30','#ff5a18'],GRUEN=['#6aff8a','#d8ffd8','#38d070'],GOLD=['#ffe27a','#ffffff','#ffb820'];

 // ============================================================ DAUERANZEIGE: feste Dinge, jedes gemalte Bild. (p, s Figur, o Ort, t Uhr, n Stueck)
 const DAUER={
  // W1: kleine Schwingen an den Knoecheln
  stiefel(p,s,o,t,n){const lauf=p.act==='walk'||p.act==='dash';for(const[f,sg]of[[FTR,1],[FTL,-1]]){
    const q=pt(s,f,-1.4,3.4,sg*1.8),u=sin(t*(lauf?.7:.13)+sg)*.3;schwinge.zeig(q[0],q[1],q[2],{a:o.a+sg*.35,n:u,s:.95+.15*(n-1)})}},
  // W2: Flammen an der Klinge
  flamme(p,s,o,t,n){const L=klinge(p);for(let i=0;i<6;i++){const u=.3+.7*i/5,q=pt(s,WPN,0,L*u,0),z=sin(t*.45+i*1.9);flamme.zeig(q[0],q[1]-.6,q[2],{a:t*.2+i,n:.18*z,s:[.95+.1*n,1.05+.4*z+.2*u,.95+.1*n],c:FEU[i%3]})}},
  // W3: Eis waechst auf den Schultern
  frost(p,s,o,t,n){const K=H.D[p.ci]||{},y=(K.sh||[9])[0]+1.4,z=(K.sh||[0,6])[1]||6;for(const sg of[1,-1])for(let i=0;i<3;i++){const q=pt(s,CH,-1.5+i*1.5,y,sg*(z-.6+i*.5));kristall.zeig(...q,{a:o.a,r:sg*(.3+i*.28),n:(i-1)*-.35,s:[1,.85+(i===1?.5:0)+.1*(n-1)+.03*sin(t*.08),1],c:i===1?'#c8f4ff':'#7ad4ff'})}},
  // W4: Gewitterwolke ueber der Schulter
  hammer(p,s,o,t,n){const[x,z]=um(o,o.a+2.2,13),y=o.y+53+sin(t*.05)*1.6,an=t%46<7&&t%3;wolke.zeig(x,y,z,{a:t*.01,s:1.1+.1*n,c:an?'#ffffff':'#c8d4f4'});if(an)zack.zeig(x,y-20,z,{a:(t>>2)*2.1,s:[1.3,1.25,1.3],c:'#fff2a0'})},
  // W5: kleiner Geist kreist um den Kopf. Solange der Schutz laedt, klein und blass
  spiegel(p,s,o,t,n){const da=WAREN.bereit(p);for(let i=0;i<n;i++){const a=t*(da?.05:.03)+i*PI,[x,z]=um(o,a,20),y=o.y+32+sin(t*.09+i)*2.6;geist.zeig(x,y,z,{a:a+PI/2,n:.1*sin(t*.09),s:da?1.05:.6,c:da?W:'#7a98b0'});
    if(da)for(let j=1;j<4;j++){const[u,v]=um(o,a-.2-j*.17,20);funke.zeig(u,y-1-j*.4,v,{s:1.3-j*.3,c:'#8fd8ff'})}}},
  trank(){},   // W6: nur Teilchen
  // W7: Muenzen kreisen um die Huefte
  gold(p,s,o,t,n){for(let i=0;i<2+n;i++){const a=t*.04+i*TAU/(2+n),[x,z]=um(o,a,19);muenze.zeig(x,o.y+11+sin(t*.08+i*2.1)*1.6,z,{a:t*.09+i,s:.92})}},
  tier(){},
  // W9: kleine Sonne ueber der Schulter
  fackel(p,s,o,t,n){const[x,z]=um(o,o.a-2.1,11);sonne.zeig(x,o.y+43+sin(t*.06)*1.6,z,{a:t*.02,r:t*.03,s:.8+.08*n+.05*sin(t*.12)})},
  // W10: Pauke auf dem Ruecken, schlaegt im Takt
  trommel(p,s,o,t){const q=pt(s,CH,-8.6,4.6,0),u=t%40,k=1+.14*Math.exp(-u*.25)*cos(u*.8);pauke.zeig(...q,{a:o.a,s:[.95/k,.95*k,.95*k]})},
  // W11: Schwingen aus gluehenden Federn. Verbraucht: weg
  feder(p,s,o,t){if(!WAREN.feder(p))return;const w=.16*sin(t*.07);for(const sg of[1,-1])for(let i=0;i<4;i++){const q=pt(s,CH,-4.6,6.5+i*.8,sg*(2.4+i*.5));fluegelf.zeig(...q,{a:o.a,r:sg*(1.75-i*.36+w),n:.3,s:[1.2,1.35+.16*i,1.2],c:i%2?'#ff9a50':W})}},
  // W12: roter Dunst an den Haenden, im Blutrausch steht der Held in roten Flammen
  kelch(p,s,o,t){if(!WAREN.wut(p))return;for(let i=0;i<8;i++){const a=i*TAU/8+zf(i)*.6,u=((t*.05+zf(i*3))%1),[x,z]=um(o,a,11-3*u);flamme.zeig(x,o.y+1+u*27,z,{a:t*.1+i,s:(1.7+.4*sin(t*.4+i))*(1-u*.8),c:i%2?'#ff2a3a':'#ff6a3a'})}}};

 // ============================================================ TEILCHEN: je Spielschritt. S = Gedaechtnis der Figur, art = Bewegung
 const alle=(t,n,v=0)=>(t+v)%n===0;
 const SPUR={
  stiefel(p,s,S,art,o,t){const h=Math.floor(S.ph*2);if(art==='lauf'&&h!==S._wh){S._wh=h;const q=pt(s,h%2?FTR:FTL,0,-1,0);for(let i=0;i<3;i++)ball(q[0]-cos(o.a)*3+rn(-2,2),o.y+2,q[2]-sin(o.a)*3+rn(-2,2),rn(2.4,3.8),i?ERDE():'#d8fff4',{vx:-cos(o.a)*rn(.3,.9),vz:-sin(o.a)*rn(.3,.9),vy:rn(.2,.5),l:rn(18,26)})}
   if(art==='lauf'&&alle(t,3)||art==='dash')spane(o.x-cos(o.a)*7+sin(o.a)*rn(-7,7),o.y+rn(3,14),o.z-sin(o.a)*7-cos(o.a)*rn(-7,7),1,['#ffffff','#9fffe0'],2.6,{a:o.a+PI,w:.06,h:.03})},
  flamme(p,s,S,art,o,t){const L=klinge(p),schlag=p.act==='light'||p.act==='special'||p.act==='ult',q=pt(s,WPN,0,L*rn(.5,1),0);
   if(schlag){for(const u of[1,.72]){const w=pt(s,WPN,0,L*u,0);flamme.lass(...w,{l:15,vy:.25,a:rn(0,6),c:FEU[t%3],je(k,v){k.s=1.6*(1-v)}})}}
   if(alle(t,4))spane(...q,1,['#ffe070','#ff7a20'],.9,{h:1.8});if(alle(t,9))ball(q[0],q[1]+4,q[2],rn(1.4,2.2),'#5a4a48',{vy:.5,l:20})},
  frost(p,s,S,art,o,t){const u=(t+p.slot*30)%84;if(u<14&&u%3===0){const q=pt(s,HD,7,2.4,0),v=.5+u*.03;ball(...q,rn(1.6,2.8),'#e4f8ff',{vx:cos(o.a)*v,vz:sin(o.a)*v,vy:.12,l:26,d:.93})}
   if(alle(t,5)){const a=rn(0,TAU);ball(o.x+cos(a)*7,o.y+3,o.z+sin(a)*7,rn(2,3.2),'#cdefff',{vx:cos(a)*.3,vz:sin(a)*.3,vy:.05,l:26})}},
  hammer(p,s,S,art,o,t){if(alle(t,46))spane(...um3(o,o.a+2.2,13,38),4,['#fff2a0','#9fc0ff'],1.6)},
  spiegel(p,s,S,art,o,t){const d=WAREN.bereit(p);if(d&&S._wg===false){stern(o.x,o.y+26,o.z,20,'#8fd8ff',8);spane(o.x,o.y+26,o.z,8,['#ffffff','#8fd8ff'],2)}S._wg=d},
  trank(p,s,S,art,o,t){if(alle(t,6)){const a=rn(0,TAU),r=rn(13,19);kreuz.lass(o.x+cos(a)*r,o.y+rn(4,22),o.z+sin(a)*r,{l:36,vy:.42,a:rn(0,3),c:GRUEN[t%3],je(b,u){b.a+=.05;b.s=(u<.2?u*5:1-(u-.2)/.8)*1.9}})}if(alle(t,4))spane(o.x+rn(-15,15),o.y+rn(2,20),o.z+rn(-10,10),1,GRUEN,.4,{h:2.6})},
  gold(p,s,S,art,o,t){if(alle(t,11)){const[x,z]=um(o,rn(0,TAU),16);spane(x,o.y+rn(9,14),z,1,GOLD,.5,{h:1.4})}},
  fackel(p,s,S,art,o,t){if(alle(t,8))spane(...um3(o,o.a-2.1,11,43),1,GOLD,.9)},
  trommel(p,s,S,art,o,t){if((t+p.slot*7)%40===0)bogen(1,o.x-cos(o.a)*7,o.y+18,o.z-sin(o.a)*7,{w:PI,r0:4,r1:15,l:10,c:'#ffb060',c2:'#8a2a10'})},
  feder(p,s,S,art,o,t){if(!WAREN.feder(p)||!alle(t,7))return;const g=t%2?1:-1;spane(...pt(s,CH,-7,rn(6,14),g*rn(6,14)),1,FEU,.6,{h:-.5})},
  kelch(p,s,S,art,o,t){const w=WAREN.wut(p);if(alle(t,w?3:5)){for(const q of[pt(s,WPN,0,0,0),pt(s,FAL,0,6,0)])ball(...q,rn(2.4,3.8),w?'#ff3040':t%2?'#e02040':'#a01428',{vy:.5,l:24,d:.9});{const a=rn(0,TAU);ball(o.x+cos(a)*13,o.y+rn(2,14),o.z+sin(a)*13,rn(2.6,4),w?'#ff2a3a':t%2?'#d01c3c':'#8a1024',{vy:.4,l:28,d:.92})}if(!w)spane(o.x+rn(-14,14),o.y+rn(6,24),o.z+rn(-9,9),1,['#ff3050','#c01030'],.4,{h:2})}}};
 const um3=(o,a,r,h)=>[o.x+cos(a)*r,o.y+h,o.z+sin(a)*r];

 // Anschluss: held() laeuft je Spielschritt und merkt sich die Figur, end() malt die festen Dinge in jedem Bild (auch bei 120 Hz ohne Flackern)
 const da=()=>typeof Wv!=='undefined'&&Wv&&(Wv.srv||Wv.kp)&&Wv.arena&&(scene==='arena'||!!Wv.kp),FIG=[],WK=Object.keys(DAUER);let fehler=0;
 const sicher=f=>{try{f()}catch(e){if(fehler++<3)console.error('WAREN-Effekt',e)}};
 {const h0=FX3.held;FX3.held=function(p,s,S,art,o){const r=h0.call(FX3,p,s,S,art,o);if(!da()||p.down||art==='ko'||!p.it)return r;const t=bt();FIG[p.slot]={s,o:{x:o.x,y:o.y,z:o.z,a:o.a},t};
   sicher(()=>FX3.gross(KLAR3.fremd(p),()=>{for(const k of WK)if(SPUR[k]&&hat(p,k))SPUR[k](p,s,S,art,o,t)}));return r}}
 {const e0=FX3.end;FX3.end=function(){if(da())sicher(()=>{const t=bt();for(const p of Wv.P){const f=p&&p.it&&!p.down&&!p.gone&&FIG[p.slot];if(!f||t-f.t>2||t<f.t)continue;for(const k of WK){const n=hat(p,k);if(n)DAUER[k](p,f.s,f.o,t,n)}}});return e0.apply(FX3,arguments)}}

 // ============================================================ AUSLOESE-EFFEKTE: (p Geschoss, f Gedaechtnis, g Boden, z)
 const P=(t,f)=>{WEG['a_'+t]=true;PROJ['a_'+t]=(p,m,g,z)=>{if(!da())return;const neu=!m.e;m.e=1;f(p,m,g,z,p.age,neu)}};
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true};
 // Das Monster, an dem ein Effekt klebt: naechstes zum letzten Ort (beim Gast sind die Monster je Paket neue Objekte)
 const kleb=(p,f)=>{let b=null,bd=26;const x=f.x??p.x,y=f.y??p.y;for(const a of Wv.al)if(a.mon&&a.act!=='die'){const d=Math.hypot(a.x-x,(a.y-y)*YS);if(d<bd){bd=d;b=a}}if(b){f.x=b.x;f.y=b.y}return{x:f.x??p.x,z:(f.y??p.y)*YS,g:K3D.hAt(f.x??p.x,f.y??p.y),h:b&&MT[b.t]?MT[b.t].h:30}};
 const blitz=(x,y,z,h,s,c,l,o)=>zack.lass(x,y,z,Object.assign({l,a:rn(0,6),c,je(b,u){b.s=[s*(1-u*.7),h/10,s*(1-u*.7)];if(b.t%2)b.a+=2.1}},o));
 const ring=(x,g,z,r,l,c,c2,r0=5)=>bogen(1,x,g+1.4,z,{w:PI,r0,r1:r,l,c,c2});

 P('wstaub',(p,f,g,z,k,neu)=>{if(!neu)return;const a=p.col||0,C=cos(a),I=sin(a);ring(p.x,g,z,p.r*1.2,14,W,ERDE());for(let i=0;i<kn(12);i++){const w=a+PI+rn(-.9,.9),v=rn(1,2.8);ball(p.x+rn(-5,5),g+3,z+rn(-5,5),rn(3,5.6),i%3?ERDE():'#d8fff4',{vx:cos(w)*v,vz:sin(w)*v,vy:rn(.2,.9),l:rn(20,34)})}spane(p.x,g+12,z,12,['#ffffff','#9fffe0'],5,{a,w:.2,h:.06})});
 // Brand klebt am Monster, solange es brennt (alle 30 Bilder kommt ein neuer)
 P('wbrand',(p,f,g,z,k,neu)=>{const m=kleb(p,f),r=p.r;if(neu&&p.col===1){stern(m.x,m.g+16,m.z,20,'#ff7a20',8);spane(m.x,m.g+14,m.z,10,FEU,3)}
  const u=klemm((31-k)/6,0,1);for(let i=0;i<6;i++){const a=i*TAU/6+k*.04,w=.7+.35*sin(k*.5+i*2);flamme.zeig(m.x+cos(a)*r*.62,m.g+3+(i%3)*m.h*.24,m.z+sin(a)*r*.62,{a:k*.15+i,n:.15*sin(k*.4+i),s:1.75*w*u,c:FEU[i%3]})}
  if(je(f,k)&&k%3===0)spane(m.x+rn(-r,r)*.6,m.g+rn(6,m.h),m.z+rn(-r,r)*.6,1,FEU,.8,{h:2.4})});
 P('wfrost',(p,f,g,z,k,neu)=>{if(!neu)return;const r=p.r;if(!p.col){decke(4,p.x,g+1,z,{r:r*2,l:40,g:4,c:'#8fe4ff',c2:'#3a86b8'});for(let i=0;i<kn(5);i++)ball(p.x+rn(-r,r),g+4,z+rn(-r,r),rn(2,3.6),'#e4f8ff',{vy:rn(.1,.5),l:24});return}
  decke(4,p.x,g+1,z,{r:r*1.7,l:60,g:4,c:'#8fe4ff',c2:'#3a86b8'});stern(p.x,g+16,z,30,'#8fe4ff',9);spane(p.x,g+14,z,14,['#ffffff','#8fe4ff'],3.6);
  kristall.lass(p.x,g-1,z,{l:44,c:'#8fdcff',je(q,u){const w=glatt(q.t/5)*(u>.86?(1-u)/.14:1);q.s=[r*.62*w,7.4*w,r*.62*w]}})});
 P('wblitz',(p,f,g,z,k,neu)=>{if(!neu)return;const R=p.r;for(let i=0;i<3;i++)blitz(p.x+rn(-2,2),g,z+rn(-2,2),150,[4.6,3,2][i],['#ffffff','#9fc0ff','#5a8cff'][i],11+i*3);stern(p.x,g+12,z,52,'#7aa8ff',10);stern(p.x,g+12,z,28,W,7);ring(p.x,g,z,R,15,'#9fc0ff','#24408a');decke(0,p.x,g+1,z,{r:R*.8,l:42,g:3,aus:18,c:'#9fc0ff',c2:'#141e3a'});spane(p.x,g+8,z,20,['#ffffff','#7aa8ff'],4.8);brocken(p.x,g+3,z,5,STEIN(),2);
  bogen(2,p.x,g,z,{w:PI,r0:R*.34,r1:R*.26,h:0,st:120,l:18,c:'#9fc0ff'});for(let i=0;i<7;i++){const a=i*TAU/7+rn(-.2,.2);zack.lass(p.x,g+4,z,{l:14,a,n:-PI/2,c:i%2?W:'#9fc0ff',je(q,u){q.s=[1.8*(1-u),R/10*Math.min(1,q.t/4),1.8*(1-u)]}})}});
 P('wgeist',(p,f,g,z,k,neu)=>{const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,a=p.col||0;if(neu){stern(x+cos(a)*15,g+22,Z+sin(a)*15,30,'#8fd8ff',10);spane(x+cos(a)*15,g+22,Z+sin(a)*15,16,['#ffffff','#8fd8ff'],3.8,{a,w:1.1});ring(x,g,Z,p.r*1.2,15,'#8fd8ff','#1c4a7a');}
  const u=k/26;if(u<1)geist.zeig(x+cos(a)*(11+4*glatt(u*3)),g+20,Z+sin(a)*(11+4*glatt(u*3)),{a,s:2.6*glatt(u*5)*(1-glatt((u-.55)/.45))+.01});
  if(!f.b){f.b=bogen(3,x,g,Z,{a,w:1.3,r0:12,r1:30,h:4,st:20,l:24,c:'#8fd8ff'})}f.b.x=x;f.b.z=Z;f.b.d=klemm(1-u,0,1)});
 P('wtrank',(p,f,g,z,k,neu)=>{if(!neu)return;const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,gr=p.col===1;ring(x,g,Z,p.r*1.3,16,'#6aff8a','#1a6a34');for(let i=0;i<(gr?14:7);i++){const a=i*TAU/(gr?14:7),r=rn(9,15);kreuz.lass(x+cos(a)*r,g+rn(2,10),Z+sin(a)*r,{l:rn(30,46),vy:rn(.5,1),a,c:GRUEN[i%3],je(b,u){b.a+=.07;b.s=1.4*(u<.15?u/.15:1-(u-.15)/.85)}})}spane(x,g+12,Z,gr?16:7,GRUEN,1.6,{h:2})});
 // Muenzen springen aus dem Monster und fliegen zum Besitzer (dahin, wo er gerade steht)
 P('wgold',(p,f,g,z,k,neu)=>{if(!neu)return;const n=6,sl=p.o;stern(p.x,g+12,z,16,'#ffd040',8);spane(p.x,g+10,z,8,GOLD,2.6);for(let i=0;i<n;i++){const a=i*TAU/n+rn(-.3,.3),v=rn(.7,1.5);muenze.lass(p.x,g+9,z,{l:40+i*2,vx:cos(a)*v,vz:sin(a)*v,vy:rn(1.9,2.9),schwer:.17,a,s:1.05,je(q,u){q.a+=.32;q.n=.3*sin(q.t*.3);const y=hg(q.x,q.z)+3;
   if(q.y<y){q.y=y;q.vy=0}if(q.t>16){const o=Wv.P[sl];if(o){const w=.1+.3*(u-.35);q.vx=q.vz=q.vy=q.schwer=0;q.x+=(o.x-q.x)*w;q.z+=(o.y*YS-q.z)*w;q.y+=(K3D.hAt(o.x,o.y)+20-q.y)*w}}q.s=u>.85?(1-u)*7:1.05}})}});
 P('wlicht',(p,f,g,z,k,neu)=>{const R=p.r;if(neu){stern(p.x,g+60,z,44,'#ffe070',11);stern(p.x,g+60,z,24,W,7);ring(p.x,g,z,R,20,'#ffe070','#c87a10');ring(p.x,g,z,R*.66,14,W,'#ffe070');for(let i=0;i<kn(24);i++){const a=i/kn(24)*TAU;spane(p.x+cos(a)*8,g+30,z+sin(a)*8,1,GOLD,6,{a,w:.05,h:.04})}}
  if(k<26)sonne.zeig(p.x,g+62,z,{a:k*.05,r:k*.09,s:1.5*glatt(k/6)*(1-glatt((k-12)/14))+.01})});
 P('wtrom',(p,f,g,z,k,neu)=>{const R=p.r;if(neu){ring(p.x,g,z,R,17,'#ff9a40','#7a2408');stern(p.x,g+18,z,34,'#ff9a40',8);FX3.staub(p.x,g,z,10,ERDE(),1.7)}if(k>=6&&!f.z){f.z=1;ring(p.x,g,z,R*.9,15,'#ffe0b0','#7a2408')}if(k>=12&&!f.y){f.y=1;ring(p.x,g,z,R*.7,13,W,'#ff9a40')}
  if(neu)for(let i=0;i<8;i++){const a=i*TAU/8;bogen(3,p.x,g,z,{a,w:.24,r0:16,r1:34,h:8,st:10,l:14,c:'#ffb060'})}});
 P('wfeder',(p,f,g,z,k,neu)=>{const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,R=p.r;if(neu){bogen(2,x,g,Z,{w:PI,r0:20,r1:30,h:0,st:140,l:46,c:'#ffb030'});stern(x,g+26,Z,74,'#ff8a20',13);stern(x,g+26,Z,42,W,9);ring(x,g,Z,R*1.3,22,'#ffb030','#8a2408');ring(x,g,Z,R*.8,15,W,'#ff8a20');decke(1,x,g+1,Z,{r:R*.7,l:60,g:5,aus:26,c:'#ffb030',c2:'#a02c08'});spane(x,g+16,Z,28,FEU,5.4);
    for(let i=0;i<8;i++){const a=i*TAU/8,v=rn(1,2);feder.lass(x+cos(a)*8,g+rn(10,30),Z+sin(a)*8,{l:rn(44,64),vx:cos(a)*v,vz:sin(a)*v,vy:rn(1.2,2.4),schwer:.045,a,je(q,u){q.a+=.06;q.r=.7*sin(q.t*.14);q.vx*=.96;q.vz*=.96;q.s=1.15*(1-u*u)}})}}
  {const u=glatt(k/14)*(1-glatt((k-40)/20)),a=(FIG[p.o]&&FIG[p.o].o.a)||0;if(u>.01)for(const s of[1,-1])for(let i=0;i<7;i++)fluegelf.zeig(x-cos(a)*6,g+20+i*1.2+k*.1,Z-sin(a)*6,{a,r:s*(1.95-i*.24)*(.5+.5*u)+s*.15*sin(k*.3),n:.2,s:[2*u,(2.6+.2*i)*u,2*u],c:i%2?'#ff9a50':W})}
  if(je(f,k)&&k<40)for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(8,20);flamme.lass(x+cos(a)*r,g+2,Z+sin(a)*r,{l:22,vy:rn(1,2),a,c:FEU[(k+i)%3],je(q,u){q.s=2.2*(1-u)}})}});
 P('wkelch',(p,f,g,z,k,neu)=>{if(!neu)return;const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,R=p.r;stern(x,g+24,Z,32,'#ff2040',9);ring(x,g,Z,R*1.3,17,'#ff2040','#4a0410');spane(x,g+20,Z,18,['#ffffff','#ff2040','#8a0c1c'],4);
  for(let i=0;i<14;i++){const a=i*TAU/14*2.3,r=rn(6,14);flamme.lass(x+cos(a)*r,g+rn(0,10),Z+sin(a)*r,{l:rn(22,36),vy:rn(1,2.2),a,c:i%2?'#ff2a3a':'#ff6a3a',je(q,u){q.s=2.5*(1-u)}})}});
 FX3.SRV={P,je,ring,blitz,pt,um3,FIG,funke,flamme,kristall,kreuz,geist,feder,zack,wolke,schwinge,FEU,GRUEN,GOLD};   // fuer effekte3d_kumpan.js
 // Biss: zwei Zahnreihen schnappen zu
 P('wbiss',(p,f,g,z,k,neu)=>{const a=p.col||0,u=glatt(k/5),w=1-glatt((k-9)/7);if(neu){stern(p.x,g+14,z,18,W,7);spane(p.x,g+14,z,8,['#ffffff','#ffb070'],2.8,{a,w:1})}if(w>.02)for(const s of[1,-1])for(let i=-2;i<=2;i++){const q=i*2.7;kristall.zeig(p.x-sin(a)*q-cos(a)*3,g+14+s*(10-7*u)+s*Math.abs(i)*.6,z+cos(a)*q-sin(a)*3,{a,r:s>0?PI:0,s:[.75*w,(i?.75:1)*w,.75*w],c:W})}});
})();
