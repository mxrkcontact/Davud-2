// Fallen Thrones - EFFEKTE IN 3D fuer die Helden 17 bis 22 (Belfried, Mirella, Rattmar, Zunder, Finstra, Zornak). Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
// =====================================================================================
// Aufbau wie effekte3d_neu5.js: PROJ zeichnet je Geschoss, WEG nimmt die 2D-Tafel weg, nurBoden laesst ihr Bodenbild stehen. Ausgeloest wird nur aus dem, was auch der Online-Gast hat
// =====================================================================================
(()=>{
 if(!H6||typeof FX3==='undefined'||!FX3.an||typeof NEU6==='undefined')return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG,BOX,HELD}=FX3,H=H3N.W,{TAU,sin,cos,S2,an,ton,platte,reifen,zacke,GOLD,GOLD2}=H6,PI=3.1416,klemm=H.klemm,rot=H.rot;
 const glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),nurBoden=(p,b)=>({f:b.f,h:null}),W6=ci=>AH.W[ci],je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},ri=p=>Math.atan2(p.vy*YS,p.vx);
 const licht=modell(()=>{H.GL=2;H.kug(0,0,0,1,1,1,'#ffffff',{n:8,m:5})},90,{rand:.001,schatten:false});                    // leuchtet, Farbe je Kopie
 // Flamme: Tropfen, der aufsteigt und schrumpft. blau = Zunder bei voller Hitze
 const flam=modell(()=>{H.GL=2;H.dreh([[0,.5,.5],[.35,1,1],[1.1,.62,.62],[2.1,.04,.04]],{c:'#ffffff',n:6,sh:[1,1]})},130,{rand:.001,schatten:false});
 const HEISS=['#fff0a0','#ffc040','#ff8a1e','#ff4a12'],BLAU=['#ffffff','#bfe8ff','#5ab4ff','#2a6aff'];
 const feuer=(x,y,z,r,o={})=>{const F=o.blau?BLAU:HEISS,i=(Math.random()*4)|0;flam.lass(x,y,z,Object.assign({l:rn(9,16),vy:rn(.5,1),a:rn(0,TAU),r0:r*rn(.7,1.2),je(b,u){const s=b.r0*(u<.2?.5+u*2.5:1-(u-.2)*1.15);b.s=[s,s*1.15,s];b.c=F[Math.min(3,(u*3.2+(i&1)*.6)|0)]}},o))};
 const ring=(x,g,z,R,c,c2,l=16)=>{bogen(1,x,g+1.4,z,{w:PI,r0:R*.15,r1:R,l,c,c2})};

 // ============================================================ 17 BELFRIED: Glocke, Echo, Totenglocke
 const GOL='#ffd890',GOL2='#a8701e',GRUEN='#7dffd8';
 const glocke=modell(()=>{H.K=0;glocke6(52,24,{})},7,{rand:.5});
 BOX.a_glocke=nurBoden;
 PROJ.a_glocke=(p,f,g,z)=>{const k=p.age,F=NEU6.GF,s=p.r/25;
  if(k<F){const u=k/F;glocke.zeig(p.x,g+(1-u*u)*190,z,{s,n:.12*sin(k*.5),a:.6});if(je(f,k)&&k%3===0)spane(p.x,g+(1-u*u)*190+50*s,z,1,[GOL],.4,{h:.2});return}
  if(!f.e){f.e=1;if(k<F+8){ring(p.x,g,z,p.r*1.9,'#ffffff',GOL);ring(p.x,g,z,p.r*2.5,GOL,GOL2,24);stern(p.x,g+8,z,44,GOL,9);decke(0,p.x,g+1,z,{r:p.r*1.25,l:70,g:4,aus:24,c:GOL,c2:'#1c120c'});brocken(p.x,g+3,z,12,STEIN(),2.4);spane(p.x,g+6,z,16,['#ffffff',GOL],4);for(let i=0;i<kn(9);i++){const a=rn(0,TAU);ball(p.x+cos(a)*p.r,g+3,z+sin(a)*p.r,rn(3,5),ERDE(),{vx:cos(a)*1.1,vz:sin(a)*1.1,vy:.3,l:22})}}}
  const j=k-F,w=Math.exp(-j*.06)*.13+.012*(1+sin(j*.21));glocke.zeig(p.x,g,z,{s:[s*(1+.05*Math.exp(-j*.3)),s*(1-.12*Math.exp(-j*.35)),s*(1+.05*Math.exp(-j*.3))],a:.6,n:w*sin(j*.62),r:w*.7*sin(j*.5+1)});
  if(je(f,k)&&k%9===0){const a=rn(-.6,.6)+.6;spane(p.x+cos(a)*p.r,g+rn(8,30),z+sin(a)*p.r,1,[GRUEN,'#ffffff'],.5,{h:.6})}};
 // Echo: ein zweiter, geisterhafter Hieb am alten Ort
 PROJ.a_echo=(p,f,g,z)=>{const k=p.age,T=W6(17).a.nach,a=p.col||0,w=W6(17).a.w,R=p.r;
  if(k<T){if(je(f,k)&&k%4===0){const b=a+rn(-w,w),r=R*k/T;spane(p.x+cos(b)*r,g+3,z+sin(b)*r,1,[GOL],.5,{h:.9})}return}
  if(f.e)return;f.e=1;for(const[r,l,h,c]of[[R,12,1.4,'#ffffff'],[R*1.05,18,7,GOL],[R*.8,14,13,GOL]])bogen(1,p.x,g+h,z,{a,w,r0:8,r1:r,l,c,c2:GOL2});stern(p.x+cos(a)*R*.6,g+8,z+sin(a)*R*.6,26,GOL,8);brocken(p.x+cos(a)*R*.6,g+3,z+sin(a)*R*.6,5,STEIN(),1.7);spane(p.x+cos(a)*10,g+8,z+sin(a)*10,10,['#ffffff',GOL],3.4,{a,w})};
 // Totenglocke: grosse Glocke ueber ihm schwingt, jeder Schlag ein Ring
 PROJ.a_totengl=(p,f,g,z)=>{const k=p.age,TG=NEU6.TG,an1=glatt(k/10)*klemm((98-k)/12,0,1),o=Wv.P[p.o],h=g+(o&&o.ci===17?74:66);let i=TG.length-1;while(i>=0&&k<TG[i][0])i--;
  glocke.zeig(p.x,h+(1-an1)*50,z,{s:.8*an1+.01,a:0,r:.55*sin((k-14)/30*PI+PI/2)*an1});
  if(!je(f,k)||i<0||f.n===i)return;f.n=i;const R=p.r*TG[i][1];if(k>TG[i][0]+6)return;for(const[q,l,c,y]of[[1,18,'#ffffff',1.4],[1.03,24,GOL,1.2],[.7,16,GOL,20]])bogen(1,p.x,g+y,z,{w:PI,r0:10,r1:R*q,l,c,c2:GOL2});stern(p.x,h+16,z,30+i*12,GOL,9);spane(p.x,g+6,z,12+i*5,['#ffffff',GOL],3.6+i);if(i===2){decke(0,p.x,g+1,z,{r:R*.7,l:46,g:5,aus:20,c:GOL,c2:'#1c120c'});brocken(p.x,g+3,z,14,STEIN(),2.8)}};
 WEG.a_totengl=true;

 // ============================================================ 18 MIRELLA: Scherbe, Spiegel, Spiegelbilder
 const EIS=['#ffffff','#d8f4ff','#8adcff'],PINK='#ff8adf';
 const scher=modell(()=>{H.GL=1;H.orte([0,0,0],rot(0,-1.5708,0),()=>H.orte([0,0,0],rot(1.5708,0,0),()=>scherbe6(1.6,.62,{c:'#ffffff',c2:'#bfe8ff'})))},60,{rand:.05});
 const spieg=modell(()=>{const P=[[-1,0],[1,0],[1.08,.7],[.8,1.5],[0,1.9],[-.8,1.5],[-1.08,.7]];H.orte([0,0,0],rot(-1.5708,0,0),()=>{H.GL=1;platte(P.map(([x,y])=>[x*1.12,y*1.05-.04]),.3,GOLD,GOLD2)});H.GL=2;
  for(const s of S2){H.neuesTeil();const T=P.map(([u,y])=>H.tx([s*.3,y+.02,u*.93])),m=H.tx([-s*9,1,0]),M=H.tx([s*.33,.95,0]);for(let i=0;i<7;i++){const c=ton(['#7fd6ee','#a8ecfa','#d8fbff','#8adcf4','#6ac4e4','#9ae4f6','#c0f4ff'][i],1);H.dr(M,T[i],T[(i+1)%7],c,c,c,m)}}},5,{rand:.03});
 const splitter=(x,y,z,n,v)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),w=rn(.6,1.8)*v;scher.lass(x,y,z,{l:rn(18,30),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1,2.8)*v,schwer:.16,a:rn(0,6),n:rn(0,6),g0:rn(4,8),c:EIS[i%3],je(b,u){b.n+=.35;b.r=(b.r||0)+.2;b.s=b.g0*(1-u*u)}})}};
 WEG.a_scherbe=true;
 PROJ.a_scherbe=(p,f,g,z)=>{const k=p.age,q=klemm(p.col|0,0,2),y=g+18,a=ri(p);scher.zeig(p.x,y,z,{a,r:k*.5,s:[11+q*3.5,11+q*3.5,11+q*3.5],c:q?'#ffffff':'#e4f8ff'});licht.zeig(p.x-cos(a)*3,y,z-sin(a)*3,{s:1.6+q*.7,c:q===2?PINK:'#8adcff'});
  if(f.q!==undefined&&f.q!==q){stern(p.x,y,z,18+q*5,'#ffffff',7);splitter(p.x,y,z,3,.7)}f.q=q;if(je(f,k)&&k%2===0)spane(p.x,y,z,1,EIS,.4,{h:.3})};
 WEG.a_spiegel=true;
 PROJ.a_spiegel=(p,f,g,z)=>{const k=p.age,la=p.la||W6(18).s.la,u=glatt(k/9)*(1+.12*Math.exp(-Math.max(0,k-9)*.25)*sin(k)),a=p.col||0,R=p.r,h=26*u*klemm((la-k)/8+.15,0,1);if(h<.5)return;
  spieg.zeig(p.x,g,z,{a,s:[7,h,R*.92]});if(!f.e){f.e=1;if(k<5){decke(4,p.x,g+1,z,{r:R*.8,l:40,g:4,aus:18,c:'#bfe8ff',c2:'#4a8ac8'});splitter(p.x,g+6,z,8,.9);stern(p.x,g+20,z,26,'#bfe8ff',8)}}
  if(la-k<=4&&!f.z&&k>20){f.z=1;splitter(p.x,g+24,z,12,1.1)}
  if(je(f,k)&&k%14===0){const b=rn(-1,1)*R*.7;stern(p.x-sin(a)*b,g+rn(12,40),z+cos(a)*b,9,'#ffffff',7)}};
 // Spiegelbild: glaeserne Mirella (vereinfacht), schwebt um sie herum
 const bild=modell(()=>{H.GL=1;H.dreh([[0,11,11],[7,8,8],[14,5,5.4],[20,2.8,3.2]],{c:'#7ac4ee',n:7});H.dreh([[19.4,2.8,3.2],[26,4,5.4],[31,1.6,1.8],[34,1.3,1.4]],{c:'#a8e4fa',n:7});H.rohr([[0,29,5.4],[3,23,9],[8,24,10]],[1.6,1.4,1.1],'#d8f4ff',5);H.rohr([[0,29,-5.4],[1,22,-9],[5,17,-9]],[1.6,1.4,1.1],'#d8f4ff',5);
  H.kug(0,40,0,2.4,6.2,4.8,'#e8fbff',{n:9,m:6});for(let i=0;i<5;i++){const a=(i-2)*.5,l=[5,7,10,7,5][i];zacke([0,40+cos(a)*5.6,sin(a)*4.4],[-.4,40+cos(a)*(5.6+l*.5),sin(a)*(4.4+l*.45)],[-.8,40+cos(a)*(5.6+l),sin(a)*(4.4+l*.85)],1.3,i%2?'#ffffff':'#bff4ff')}},4,{rand:.4});
 WEG.a_bild=true;
 PROJ.a_bild=(p,f,g,z)=>{const k=p.age,o=Wv.P[p.o],la=W6(18).u.la,u=glatt(k/12)*klemm((la-k)/10,.02,1);bild.zeig(p.x,g+2+sin(k*.07+(p.col||0)*2)*1.6,z,{a:(o&&o.aim)||0,s:[1.1*u,1.1*(2-u)*u,1.1*u]});if(!f.e){f.e=1;if(k<5){splitter(p.x,g+20,z,6,1);stern(p.x,g+24,z,28,'#bfe8ff',9)}}if(la-k<=3&&!f.z&&k>20){f.z=1;splitter(p.x,g+20,z,8,1)}if(je(f,k)&&k%10===0)spane(p.x,g+rn(8,44),z,1,EIS,.4,{h:.4})};

 // ============================================================ 19 RATTMAR: echte Ratten. Eigene leichte Form, weil viele zugleich laufen
 const ROSA='#e79a9a';
 const rat=modell(()=>{H.GL=0;H.kug(-1,3.6,0,6,3.6,3.5,'#ffffff',{n:8,m:5,sh:[.62,1.06]});H.rohr([[3,4.2,0],[7,4.2,0],[10.4,3.2,0]],[3.1,2.5,.9],'#ffffff',6);H.kug(10.6,3.2,0,.9,.8,.9,ROSA,{n:5,m:3});for(const s of S2){H.kug(4.4,7.4,s*2.5,.6,2.3,2,ROSA,{n:6,m:4});H.GL=2;H.kug(7.6,5.1,s*1.7,.7,.75,.6,'#ffe04a',{n:5,m:3});H.GL=0;H.rohr([[2.4,2,s*2.2],[4.4,.3,s*2.6]],[.9,.6],ROSA,4);H.rohr([[-4,2,s*2.4],[-2.4,.3,s*2.8]],[1.2,.7],ROSA,4)}H.rohr([[-6,3,0],[-11,1.6,1.6],[-16,3,-1],[-19,5.4,.6]],[.9,.7,.5,.1],ROSA,4)},46,{rand:.42});
 const kron=modell(()=>krone6(2.2,2.6),4,{rand:.2}),TON=['#8a7f8a','#a08a70','#c8bdb4','#6a6070'];
 const lauf=(x,g,z,a,t,i,s=1)=>{const h=Math.abs(sin(t*.55+i*1.7));rat.zeig(x,g+h*2.6*s,z,{a:a+sin(t*.3+i)*.12,n:cos(t*.55*2+i*3.4)*.14,s,c:TON[i&3]});return h*2.6*s};
 WEG.a_ratte=true;PROJ.a_ratte=(p,f,g,z)=>{const k=p.age;lauf(p.x,g,z,ri(p),k,p.o+(p.n||0),1.12);if(je(f,k)&&k%4===0)ball(p.x,g+1.5,z,rn(1.2,2),ERDE(),{vy:.2,l:10})};
 BOX.a_rudel=nurBoden;PROJ.a_rudel=(p,f,g,z)=>{const k=p.age,o=Wv.P[p.o],vx=f.x===undefined?0:p.x-f.x,vz=f.x===undefined?0:z-f.z;if(k!==f.kk){if(Math.hypot(vx,vz)>.2)f.a=Math.atan2(vz,vx);f.x=p.x;f.z=z;f.kk=k}const a=f.a??((o&&o.aim)||0);
  if(!f.e){f.e=1;for(let i=0;i<kn(9);i++)ball(p.x+rn(-8,8),g+rn(4,26),z+rn(-8,8),rn(3,5),'#5c5048',{vy:.3,l:20});spane(p.x,g+12,z,10,['#3f5a3a','#8a7f8a'],2.6)}
  for(let i=0;i<7;i++){const b=i*2.4+sin(k*.05+i)*.4,r=i?7+(i%3)*5:0,x=p.x+cos(b)*r+cos(a)*(i?0:10),y=z+sin(b)*r+sin(a)*(i?0:10),h=lauf(x,g,y,a,k,i,i?1.05:1.35);if(!i)kron.zeig(x+cos(a)*7,g+h+9.6,y+sin(a)*7,{a,s:1.25,n:sin(k*.4)*.1})}
  if(je(f,k)&&k%3===0)ball(p.x-cos(a)*12+rn(-8,8),g+2,z-sin(a)*12+rn(-8,8),rn(1.8,3),ERDE(),{vy:.25,l:14})};
 WEG.a_flut=true;PROJ.a_flut=(p,f,g,z)=>{const k=p.age,a=ri(p),n=p.col|0;for(let i=0;i<4;i++){const q=(i*7+n*5+20)%15-7,w=i*9-8+sin(k*.3+i*2+n)*3,x=p.x-cos(a)*w-sin(a)*q,y=z-sin(a)*w+cos(a)*q,h=lauf(x,g+(i%2?5*Math.abs(sin(k*.25+n)):0),y,a,k,i+n+3,1.15);if(n===0&&!i)kron.zeig(x+cos(a)*6,g+h+8.6,y+sin(a)*6,{a,s:1.1})}
  if(je(f,k)&&k%2===0)ball(p.x-cos(a)*10+rn(-6,6),g+2,z-sin(a)*10+rn(-6,6),rn(2.4,4),ERDE(),{vy:.4,l:18})};

 // ============================================================ 20 ZUNDER: Stichflamme aus dem Maul des Kessels, Sog, Kohleregen, Glut am Kesselrand
 const kohl=modell(()=>{H.GL=0;H.dreh([[-1,.3,.34],[-.55,.95,.86],[.2,1.02,1],[.8,.66,.6],[1.02,.1,.1]],{c:'#2a2426',n:6});H.GL=2;for(const[x,y,z]of[[.7,.3,.45],[-.2,.5,-.75],[.3,-.4,-.72],[-.7,.1,.5],[.1,.9,.1]])H.kug(x,y,z,.3,.26,.3,'#ff7a1e',{n:5,m:3})},22,{rand:.1});
 WEG.a_flamme=true;
 PROJ.a_flamme=(p,f,g,z)=>{const k=p.age,b=p.col>5,a=b?p.col-10:p.col||0,w=W6(20).a.w,R=p.r;if(!je(f,k)||k>9)return;if(k<=1)bogen(1,p.x,g+6,z,{a,w,r0:12,r1:R,l:13,c:b?'#bfe8ff':'#ffd84a',c2:b?'#2a6aff':'#ff5a12'});
  for(let i=0;i<kn(6);i++){const c=a+rn(-.72,.72)*w,v=R/rn(9,13);feuer(p.x+cos(c)*13,g+rn(12,20),z+sin(c)*13,rn(2.6,4.4),{vx:cos(c)*v,vz:sin(c)*v,vy:rn(-.25,.35),l:rn(9,12),blau:b})}
  if(k%3===0)ball(p.x+cos(a)*R*.8,g+14,z+sin(a)*R*.8,rn(3,4.6),'#4a4248',{vy:.5,l:20,d:.9})};
 WEG.a_glut=true;
 PROJ.a_glut=(p,f,g,z)=>{const k=p.age,h=p.col|0;if(!h||!je(f,k))return;const b=h>=NEU6.HM,o=Wv.P[p.o],a=(o&&o.aim)||0;if(k%(b?3:8-h)===0){const rohr=o&&o.skin===2,c=rn(0,TAU),q=rohr?0:11;feuer(p.x-(rohr?cos(a)*9:0)+cos(c)*q+rn(-1,1),g+(rohr?52:40),z-(rohr?sin(a)*9:0)+sin(c)*q+rn(-1,1),1.6+h*.35,{blau:b,vy:rn(.8,1.4)})}if(b&&k%6===0){const c=rn(0,TAU);feuer(p.x+cos(c)*13,g+rn(4,20),z+sin(c)*13,1.8,{blau:true})}};
 BOX.a_sog=nurBoden;
 PROJ.a_sog=(p,f,g,z)=>{const k=p.age,T=W6(20).s.zug,R=p.r;if(!je(f,k))return;if(k<T){for(let i=0;i<kn(3);i++){const a=rn(0,TAU),r=R*rn(.7,1),l=rn(11,16);licht.lass(p.x+cos(a)*r,g+rn(4,26),z+sin(a)*r,{l,vx:-(cos(a)*r)/l,vz:-(sin(a)*r)/l,vy:rn(-.2,.3),c:HEISS[i%3],je(b,u){b.s=[2*(1-u*.6),1.1*(1-u*.6),1.1*(1-u*.6)]}})}if(k%7===0)bogen(1,p.x,g+1.4,z,{w:PI,r0:R,r1:R*.2,l:16,c:'#ff9a40',c2:'#6a2a10'});return}
  if(f.e||k>T+6)return;f.e=1;const q=R*.72;ring(p.x,g,z,q,'#ffffff','#ff9a40',12);ring(p.x,g,z,q*1.15,'#ff8a1e','#8a2a08',20);stern(p.x,g+16,z,56,'#ffb040',10);decke(0,p.x,g+1,z,{r:q*.85,l:60,g:4,aus:24,c:'#ff8a1e',c2:'#1a0c06'});for(let i=0;i<kn(22);i++){const a=i/22*TAU,v=q/rn(10,14);feuer(p.x+cos(a)*8,g+rn(6,18),z+sin(a)*8,rn(3,5),{vx:cos(a)*v,vz:sin(a)*v,vy:rn(0,.9),l:rn(11,15)})}brocken(p.x,g+4,z,10,'#2a2426',2.8);for(let i=0;i<kn(7);i++)ball(p.x+rn(-14,14),g+rn(10,30),z+rn(-14,14),rn(4,7),'#5a5058',{vy:.7,l:30,d:.92})};
 BOX.a_kregen=nurBoden;
 BOX.a_kohle=nurBoden;
 PROJ.a_kohle=(p,f,g,z)=>{const k=p.age,F=NEU6.KF6;if(k<F){const u=k/F,y=g+6+(1-u*u)*210;kohl.zeig(p.x-(1-u)*22,y,z,{a:k*.2,n:k*.3,s:7.5});if(je(f,k)){feuer(p.x-(1-u)*22+rn(-2,2),y+6,z+rn(-2,2),rn(2.6,4),{vy:1.4});if(k%3===0)ball(p.x-(1-u)*22,y+12,z,rn(2.4,3.6),'#4a4248',{vy:.6,l:16})}return}
  if(f.e)return;f.e=1;ring(p.x,g,z,p.r*1.15,'#ffd84a','#ff4a12',14);stern(p.x,g+8,z,32,'#ff9a30',8);brocken(p.x,g+4,z,6,'#2a2426',2);for(let i=0;i<kn(8);i++){const a=rn(0,TAU);feuer(p.x+cos(a)*6,g+3,z+sin(a)*6,rn(2.6,4.2),{vx:cos(a)*1.5,vz:sin(a)*1.5,vy:rn(.4,1.2)})}};
 // Brand am Boden (Zunder und Zornak): wenige Flammen, weil viele Stellen zugleich brennen
 BOX.a_brand=nurBoden;
 PROJ.a_brand=(p,f,g,z)=>{const k=p.age,s=(p.x*7+p.y*3)|0;if(!je(f,k)||(k+s)%5)return;const a=rn(0,TAU),r=Math.sqrt(Math.random())*p.r*.75;feuer(p.x+cos(a)*r,g+1,z+sin(a)*r,rn(2,3.6),{l:rn(14,20)});if((k+s)%20===0)spane(p.x,g+5,z,1,['#ffc040'],.8,{h:1.2})};

 // ============================================================ 21 FINSTRA: Sterne, schwarze Sonne, Finsternis
 const SO='#ffb63a',SO2='#7a2ac8',VIO='#c080ff';
 const kranz=modell(()=>{H.GL=2;for(let i=0;i<10;i++){const a=i/10*TAU,l=i%2?.5:.95;H.orte([0,cos(a)*1.02,sin(a)*1.02],H.mm(rot(0,0,a),rot(1.5708,0,0)),()=>platte([[-.2,0],[.2,0],[0,l]],.1,i%2?'#ffd45a':'#ffa62a'))}H.kug(-.1,0,0,.1,1.16,1.16,'#fff2c0',{n:14,m:6});H.GL=0;H.kug(0,0,0,.96,.98,.98,'#0a0610',{n:12,m:8})},16,{rand:.03});
 WEG.a_stern=true;
 PROJ.a_stern=(p,f,g,z)=>{const k=p.age,y=g+19;kranz.zeig(p.x,y,z,{a:PI/2-.25,r:0,n:k*.2,s:4.4});licht.zeig(p.x,y,z-1.5,{s:1.4,c:VIO});if(je(f,k)){spane(p.x,y,z,1,[SO,VIO],.6,{h:.3});if(k%2===0)ball(p.x,y,z,rn(1.6,2.4),'#2a1238',{vy:.04,l:11,d:.85})}};
 const nova=(x,g,z,R)=>{ring(x,g,z,R,'#ffffff',SO,12);ring(x,g,z,R*1.12,SO,SO2,20);stern(x,g+18,z,R*1.1,SO,10);decke(0,x,g+1,z,{r:R*.8,l:54,g:4,aus:22,c:SO,c2:'#12061c'});spane(x,g+16,z,20,['#ffffff',SO,VIO],4.4);for(let i=0;i<kn(8);i++){const a=rn(0,TAU);ball(x+cos(a)*8,g+rn(8,24),z+sin(a)*8,rn(3,5.5),'#1c0c28',{vx:cos(a)*1.6,vz:sin(a)*1.6,vy:.2,l:24,d:.9})}};
 // Ende eines Geschosses merken: beim letzten bekannten Ort knallt es (der Gast sieht nur, dass es weg ist)
 const LEBT=new Set();FX3.TEIL.push({netze(){LEBT.clear()},je(){const t=bt();for(const f of LEBT)if(t-f.et>1||t<f.et){LEBT.delete(f);if(t-f.et<12&&t>=f.et)nova(f.ex,f.eg,f.ez,f.eR)}},weg(){LEBT.clear()}});
 const endet=(f,x,g,z,R)=>{f.et=bt();f.ex=x;f.eg=g;f.ez=z;f.eR=R;LEBT.add(f)};
 WEG.a_ssonne=true;
 PROJ.a_ssonne=(p,f,g,z)=>{const k=p.age,y=g+20,s=(9+sin(k*.5)*.7)*glatt(k/5+.3);kranz.zeig(p.x,y,z,{a:PI/2-.25,n:k*.09,s});endet(f,p.x,g,z,38);if(je(f,k)){spane(p.x,y,z,2,[SO,'#ffffff',VIO],.9,{h:.4});ball(p.x+rn(-4,4),y+rn(-4,4),z,rn(2.4,4),'#1c0c28',{vy:.1,l:14,d:.88})}};
 BOX.a_sonne=nurBoden;
 PROJ.a_sonne=(p,f,g,z)=>{const k=p.age,u=glatt(k/NEU6.SV),zw=p.col===2,y=g+38+sin(k*.06)*2,s=zw?(4+k*.45):(15+sin(k*.15)*.8)*u+.1;kranz.zeig(p.x,y,z,{a:PI/2-.25,n:k*.035,s});licht.zeig(p.x+cos(k*.09)*s*1.7,y+sin(k*.09)*4,z+sin(k*.09)*s*1.7,{s:1.7*u,c:VIO});licht.zeig(p.x-cos(k*.09)*s*1.7,y-sin(k*.09)*4,z-sin(k*.09)*s*1.7,{s:1.7*u,c:SO});
  const la=p.la||W6(21).s.la;if(zw?k<30:k<la-1)endet(f,p.x,g,z,zw&&k<20?p.r*.6:p.r);else LEBT.delete(f);
  if(je(f,k)&&k%2===0){const a=rn(0,TAU),r=p.r*rn(.6,1),l=18;licht.lass(p.x+cos(a)*r,g+rn(2,12),z+sin(a)*r,{l,vx:-cos(a)*r/l,vz:-sin(a)*r/l,vy:(38-6)/l,c:k%4?VIO:SO,je(b,u){b.s=1.3*(1-u*.5)}})}};
 // Finsternis: der Lichtstrahl kommt aus einer grossen schwarzen Sonne ueber der Mitte
 BOX.a_finster=nurBoden;
 PROJ.a_finster=(p,f,g,z)=>{const k=p.age,F=W6(21).u,an1=glatt(k/F.vor)*klemm((F.vor+F.T+20-k)/16,0,1),h=g+66;if(an1<=0)return;kranz.zeig(p.x,h,z,{a:PI/2-.3,n:k*.012,s:17*an1});
  if(k<F.vor||k>F.vor+F.T){if(je(f,k)&&k%2===0){const a=rn(0,TAU);ball(p.x+cos(a)*50,g+rn(4,30),z+sin(a)*50,rn(4,7),'#12061c',{vy:.3,l:26,d:.93})}return}
  const a=p.col||0,R=p.r;for(let i=1;i<=9;i++){const r=R*i/9,x=p.x+cos(a)*r,y=z+sin(a)*r,G=hg(x,y);licht.zeig(x,G+3,y,{a,s:[R/15,2.2,r*F.w*.75+1.5],c:i%2?'#fff2b0':'#ffd45a'})}
  if(je(f,k)){for(let i=0;i<2;i++){const r=R*rn(.15,1),x=p.x+cos(a)*r,y=z+sin(a)*r;spane(x,hg(x,y)+4,y,1,['#ffffff',SO],1.4,{h:1.2})}if(k%3===0){const r=R*rn(.3,.95);ball(p.x+cos(a+rn(1,5))*r,g+rn(3,16),z+sin(a+rn(1,5))*r,rn(4,7),'#12061c',{vy:.15,l:26,d:.93})}}};

 // ============================================================ 22 ZORNAK: Odem, Sprung, Drachenflug
 WEG.a_odem=true;
 // Feuerstrahl: vom Maul bis zur Spitze, vorn breit, hinten schmal. f.L = wie lang er schon ist
 PROJ.a_odem=(p,f,g,z)=>{const k=p.age,a=ri(p),ca=cos(a),sa=sin(a),v=Math.hypot(p.vx,p.vy*YS)||1,L=Math.min(74,k*v);licht.zeig(p.x,g+20,z,{a,s:[11,8,8],c:'#fff0a0'});licht.zeig(p.x-ca*L*.34,g+21,z-sa*L*.34,{a,s:[13,6,6],c:'#ffc850'});if(L>40)licht.zeig(p.x-ca*L*.68,g+23,z-sa*L*.68,{a,s:[13,4,4],c:'#ff9a30'});if(!je(f,k))return;
  for(let i=0,n=kn(11);i<n;i++){const u=i/n,q=u*L,b=9*(1-u*.72);feuer(p.x-ca*q-sa*rn(-b,b),g+20+u*4+rn(-b,b)*.7,z-sa*q+ca*rn(-b,b),rn(4,7.4)*(1-u*.5),{vx:p.vx*rn(.25,.55),vz:p.vy*YS*rn(.25,.55),vy:rn(-.05,.5),l:rn(11,18)})}if(k%5===0)ball(p.x-ca*8,g+32,z-sa*8,rn(2.4,3.6),'#5a4a4c',{vy:.7,l:20,d:.7})};
 BOX.a_schwinge=nurBoden;
 PROJ.a_schwinge=(p,f,g,z)=>{const k=p.age;if(!je(f,k))return;if(k<3&&!f.e){f.e=1;ring(p.x,g,z,p.r,'#e8dcc0','#6a5a48',18);brocken(p.x,g+3,z,8,STEIN(),2)}if(k%19<2)for(let i=0;i<kn(4);i++){const a=rn(0,TAU);ball(p.x+cos(a)*16,g+2,z+sin(a)*16,rn(2.4,4),ERDE(),{vx:cos(a)*1.4,vz:sin(a)*1.4,vy:.15,l:18})}if(k%3===0)spane(p.x+rn(-14,14),g+44,z+rn(-14,14),1,['#ffb040','#ff6a1e'],.6,{h:-.6})};
 BOX.a_dflug=nurBoden;
 PROJ.a_dflug=(p,f,g,z)=>{const k=p.age,a=ri(p);if(k<14||!je(f,k))return;for(let i=0;i<kn(5);i++){const q=rn(-1,1)*p.r,x=p.x-sin(a)*q,y=z+cos(a)*q,G=hg(x,y);feuer(x+cos(a)*rn(-6,14),G+rn(16,54),y+sin(a)*rn(-6,14),rn(3.4,6),{vy:-rn(2,3.4),vx:p.vx*.5,vz:p.vy*YS*.5,l:rn(12,17)})}if(k%2===0)spane(p.x,g+4,z,2,HEISS,2.6);if(k%5===0){ring(p.x,g,z,p.r*.9,'#ffb040','#8a2a08',12);ball(p.x,g+8,z,rn(5,8),'#3a3034',{vy:.8,l:28,d:.92})}};
 // Klaue und Schwanzschlag: Glutspur, dazu Krater unter dem Schwanz. Belfrieds Hammer wirbelt Staub auf
 HELD[22]=(p,s,S,art,o)=>{if(art!=='light'||!p.mv||p.act!=='light')return;const m=p.mv,k=p.at,n=p.s6||1,F=W6(22).a;if(n===3||k<m.s||S._z6===S.t0)return;S._z6=S.t0;const a=o.a,x=o.x,z=o.z,g=o.y;
  if(n===1)for(const[h,q]of[[20,-.12],[15,0],[10,.12]])bogen(1,x,g+h,z,{a:a+q,w:F.w*.8,r0:F.r*.35,r1:F.r*.95,l:11,c:'#ffb080',c2:'#ff4a12'});else{ring(x,g,z,F.r*.95,'#ffd890','#ff6a1e',14);bogen(1,x,g+10,z,{a,w:PI,r0:F.r*.5,r1:F.r,l:16,c:'#ffb040',c2:'#8a2a08'});brocken(x,g+3,z,8,STEIN(),2.2);spane(x,g+6,z,12,['#ffb040','#ffffff'],3.6)}};
 // Zunder: beim Hieb mit der Kelle spritzt Glut im Bogen, beim Stoss (jeder zweite) kommt alles aus dem Kessel
 HELD[20]=(p,s,S,art,o)=>{if(art!=='light'||!p.mv||p.act!=='light'||p.at<p.mv.s||S._z6===S.t0)return;S._z6=S.t0;if(S.nr%2||p.skin===2)return;const F=W6(20).a,a=o.a,b=(p.hz|0)>=NEU6.HM,x=o.x,z=o.z,g=o.y;bogen(1,x,g+27,z,{a,w:F.w*1.5,r0:F.r*.35,r1:F.r*.85,l:11,c:b?'#bfe8ff':'#ffd84a',c2:b?'#2a6aff':'#ff6a12'});for(let i=0;i<kn(5);i++){const c=a+(i/4-.5)*F.w*2.4;feuer(x+cos(c)*22,g+rn(26,34),z+sin(c)*22,rn(2,3.4),{vx:cos(c)*rn(1.4,2.4),vz:sin(c)*rn(1.4,2.4),vy:rn(-.4,.6),l:rn(10,14),blau:b})}};
 HELD[17]=(p,s,S,art,o)=>{if(art!=='light'||!p.mv||p.act!=='light'||p.at<p.mv.s||S._z6===S.t0)return;S._z6=S.t0;const F=W6(17).a,a=o.a,x=o.x+cos(a)*F.r*.6,z=o.z+sin(a)*F.r*.6;bogen(1,o.x,o.y+8,o.z,{a,w:F.w,r0:10,r1:F.r,l:12,c:'#ffe8b0',c2:GOL2});brocken(x,hg(x,z)+3,z,5,STEIN(),1.8);stern(x,hg(x,z)+6,z,24,GOL,8)};
 // Fuer den letzten Schlag und die Siegerposen (schlag3d_n6.js, bewegung3d_n6.js)
 NEU6.FX={licht,flam,feuer,ring,glocke,spieg,splitter,bild,rat,kron,lauf,kohl,kranz,GOL,GOL2,GRUEN,EIS,PINK};
})();
