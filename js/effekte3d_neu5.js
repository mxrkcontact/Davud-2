// Fallen Thrones - EFFEKTE IN 3D fuer die neuen Helden 12 bis 16 (Gretje, Rimor, Nell, Tova, Eskaron). Nur Bild, nie Spielregel
// =====================================================================================
// Rimors Kopf fliegt als echter Kopf, sein Seelenschrei schickt Geisterkoepfe los, Nells Schatten steht als Monster auf und drischt mit den Armen auf den Boden,
// Eskarons Thron klappt zur Kanone auf. Ausgeloest wird nur aus dem, was auch der Online-Gast hat: Geschosse (t,x,y,vx,vy,age,r,col,o) und Figuren.
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||typeof H3F==='undefined'||!H3F||!H3F.BAU)return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG,BOX,HELD}=FX3,H=H3N.W,BAU=H3F.BAU,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm;
 const glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),nurBoden=(p,b)=>({f:b.f,h:null}),W5=ci=>AH.W[ci];
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true};                 // einmal je Spielschritt, auch bei 120 Bildern
 const funke=modell(()=>{H.GL=2;H.kug(0,0,0,1,1,1,'#ffffff',{n:8,m:5})},60,{rand:.22});   // leuchtende Kugel, Farbe je Kopie

 // ============================================================ 13 RIMOR
 const kopf=modell(BAU.kopf,14,{rand:.32});
 const GEIST='#7affc8',GEIST2='#1f6a4e';
 BOX.a_kopf=nurBoden;
 PROJ.a_kopf=(p,f,g,z)=>{const k=p.age,F=AH.FLUG,t=bt();
  if(k<F){const h=AA.bogen(k),a=Math.atan2(p.vy*YS,p.vx);kopf.zeig(p.x,g+h,z,{a,n:-k*.42,s:1.25});
   if(je(f,k)){spane(p.x,g+h,z,2,[GEIST,'#eafff4'],.5,{h:.4});ball(p.x,g+h+2,z,rn(2.2,3.4),GEIST2,{vy:.1,l:14,d:.86})}return}
  if(!f.e){f.e=1;stern(p.x,g+6,z,26,GEIST,9);bogen(1,p.x,g+1.2,z,{w:PI,r0:4,r1:p.r*1.1,l:16,c:GEIST,c2:GEIST2});decke(0,p.x,g+1,z,{r:p.r*.7,l:34,g:4,c:GEIST,c2:'#0e2a20'});brocken(p.x,g+3,z,6,STEIN(),1.6);spane(p.x,g+6,z,14,['#ffffff',GEIST],3.2)}
  const ru=k-F,au=ru<10?glatt(ru/10):1,a=f.a??(f.a=rn(0,TAU)),dreh=a+sin(t*.035)*1.1;                 // liegt, schwebt ein Stueck und sieht sich um
  kopf.zeig(p.x,g+4.4+au*4+sin(t*.09)*1.4,z,{a:dreh,n:sin(t*.05)*.12,r:sin(t*.07)*.1,s:1.25});
  if(je(f,k)&&k%5===0)ball(p.x+rn(-3,3),g+9,z+rn(-3,3),rn(2,3),GEIST2,{vy:.35,l:20,d:.9})};
 // Seelenschrei: drei Wellen im Faecher, Geisterkoepfe fliegen hinaus
 WEG.a_blick=true;
 PROJ.a_blick=(p,f,g,z)=>{const a=p.col||0,w=W5(13).u.w,R=p.r;if(f.e)return;f.e=1;
  for(const[r,l,c,h]of[[R*.55,10,'#ffffff',1.4],[R,16,GEIST,1.2],[R*1.05,22,'#3affb0',1]])bogen(1,p.x,g+h,z,{a,w,r0:6,r1:r,l,c,c2:GEIST2});
  decke(0,p.x+cos(a)*R*.5,g+1,z+sin(a)*R*.5,{r:R*.45,l:30,g:3,aus:14,c:GEIST,c2:'#0e2a20'});stern(p.x+cos(a)*10,g+20,z+sin(a)*10,34,GEIST,9);spane(p.x,g+18,z,16,['#ffffff',GEIST],3.6,{a,w});
  for(let i=0;i<kn(7);i++){const b=a+(i/6-.5)*2*w*.9,v=rn(5.4,7.2);kopf.lass(p.x+cos(b)*8,g+16+rn(-2,4),z+sin(b)*8,{l:24,a:b,vx:cos(b)*v,vz:sin(b)*v,vy:rn(-.05,.2),c:'#b8ffe4',
   je(q,u){q.s=1.05*(1-u*u);q.n=sin(q.t*.5)*.25}})}};
 // Versteinert: drei Seelenlichter kreisen um den Kopf des Opfers
 BOX.a_stein=nurBoden;
 PROJ.a_stein=(p,f,g,z)=>{const k=p.age,F=W5(13).u.st,u=klemm(Math.min(k/6,(F-k)/10),0,1),t=bt();if(u<=0)return;
  for(let i=0;i<3;i++){const b=t*.09+i*2.094;funke.zeig(p.x+cos(b)*12,g+30+sin(t*.12+i)*3,z+sin(b)*12,{s:1.6*u,c:GEIST})}
  if(je(f,k)&&k%4===0)spane(p.x,g+30,z,1,[GEIST],.4,{h:.3})};
 // Kopfschwung: ein heller Geisterbogen dort, wo der Kopf vorbeizieht
 HELD[13]=(p,s,S,art,o)=>{if(art!=='light'||!p.mv||!(p.act==='light'))return;const m=p.mv,k=p.at;if(k<m.s||k>m.s+m.a)return;
  const x=o.x,z=o.z,g=o.y,a=o.a,F=W5(13).a,b=a+((k-m.s)/Math.max(1,m.a)-.5)*2*F.w*.9;
  if(S._rs!==S.t0){S._rs=S.t0;bogen(1,x,g+14,z,{a,w:F.w,r0:F.r*.3,r1:F.r*.95,l:10,c:GEIST,c2:GEIST2})}
  if(S._rk!==k){S._rk=k;spane(x+cos(b)*F.r*.7,g+14,z+sin(b)*F.r*.7,2,['#ffffff',GEIST],1.2,{h:.4})}};

 // ============================================================ 14 NELL
 const monster=SKINS.ding(14,()=>BAU.monster(),2,{rand:.45}),arm=SKINS.ding(14,()=>BAU.arm(),4,{rand:.45});   // je Skin eine eigene Form (skins.js)
 const NACHT='#b77aff',NACHT2='#2a1240',MS=2.05;
 BOX.a_riese=nurBoden;
 PROJ.a_riese=(p,f,g,z)=>{SKINS.wer(p.o);const k=p.age,la=W5(14).u.la,auf=glatt(Math.min(1,k/16))*klemm((la-k)/16,0,1);if(auf<=0)return;
  const o=Wv.P[p.o],a=f.a=f.a===undefined?(o&&o.aim)||0:f.a+klemm(((((o&&o.aim)??f.a)-f.a+PI*3)%TAU)-PI,-.05,.05),C=cos(a),I=sin(a);
  const ph=(((k-15)%30)+30)%30,hebt=ph>=10&&ph<24,schlag=ph>=24,bx=p.x-C*22,bz=z-I*22,unten=-(1-auf)*90;
  const nb=hebt?-.14*glatt((ph-10)/14):schlag?-.14+.3*glatt((ph-24)/6):.16*(1-ph/10);
  monster.zeig(bx,g+7.3*MS+unten,bz,{a,n:nb,r:sin(k*.13)*.06,s:MS});
  const sx=3*MS,sy=7.3*MS+21*MS+unten,sz=11*MS,tip=[];
  for(const s of[-1,1]){let n,r;
   if(ph<10){const u=ph/10;n=.62+sin(u*PI*2+s)*.05;r=-s*(.55-1.05*glatt(u))}                       // am Boden: die Krallen reissen nach innen
   else if(hebt){const u=glatt((ph-10)/14);n=.62+u*2.35+sin(k*.7+s)*.08*u;r=-s*(-.5+.95*u)}       // weit ueber den Kopf
   else{const u=(ph-24)/6;n=2.97-2.35*u*u;r=-s*.45*(1-u)}                                          // zuschlagen
   const lx=sx,ly=sy,lz=s*sz,x=bx+lx*C-lz*I,y=g+ly,zz=bz+lx*I+lz*C;arm.zeig(x,y,zz,{a,n,r,s:MS*1.12});
   const L=31*MS*1.12,dx=sin(n)*cos(r),dy=-cos(n)*cos(r),dz=-sin(r);tip.push([x+(dx*C-dz*I)*L,Math.max(g,y+dy*L),zz+(dx*I+dz*C)*L])}
  if(!je(f,k))return;
  if(k===1){decke(1,p.x,g+1,z,{r:p.r*1.05,l:la,g:6,aus:20,c:NACHT,c2:'#0a0612'});spane(p.x,g+4,z,18,['#0a0612',NACHT],3)}
  if(ph===0&&k>8)for(const q of tip){const h=hg(q[0],q[2]);stern(q[0],h+5,q[2],30,NACHT,8);decke(0,q[0],h+1,q[2],{r:18,l:30,g:3,c:NACHT,c2:'#140820'});brocken(q[0],h+3,q[2],5,STEIN(),1.8);spane(q[0],h+4,q[2],10,['#ffffff',NACHT,'#0a0612'],3.4)}
  else if(ph<10&&ph%2===0)for(const q of tip)ball(q[0],hg(q[0],q[2])+2,q[2],rn(2,3.4),ERDE(),{vy:.3,l:14});
  if(k%3===0)ball(bx+rn(-12,12),g+rn(10,50),bz+rn(-12,12),rn(3,5),'#130d1c',{vy:.4,l:20,d:.9})};
 // Kralle: Schatten zieht hinter dem Hieb her
 PROJ.a_kralle=(p,f,g,z)=>{if(!je(f,p.age))return;ball(p.x,g+16,z,rn(2.4,3.6),p.col===1?'#3a1a5a':'#130d1c',{vy:.08,l:12,d:.86});if(p.age%2===0)spane(p.x,g+18,z,1,['#ffffff',NACHT],.5,{h:.3})};
 // Licht aus: schwarzer Rauch und lila Funken, wenn sie verschwindet
 HELD[14]=(p,s,S,art,o)=>{const n=(p.invis|0)>0;if(n&&!S._nv){const x=o.x,z=o.z,g=o.y;for(let i=0;i<kn(10);i++)ball(x+rn(-8,8),g+rn(4,24),z+rn(-8,8),rn(3,5.4),'#130d1c',{vy:rn(.2,.6),l:rn(16,26),d:.9});spane(x,g+16,z,10,[NACHT,'#ffffff'],2.4);stern(x,g+16,z,18,NACHT,7)}S._nv=n};

 // ============================================================ 16 ESKARON
 const fuss=SKINS.ding(16,()=>BAU.thronFuss(),3,{rand:.32}),flR=SKINS.ding(16,()=>BAU.thronFluegel(1),3,{rand:.32}),flL=SKINS.ding(16,()=>BAU.thronFluegel(-1),3,{rand:.32}),rohr=SKINS.ding(16,()=>BAU.thronRohr(),3,{rand:.32});
 const LILA='#b46aff',LILA2='#3a1a5a',TS=1.75;
 BOX.a_thron=nurBoden;
 // Thron und Kanone: u = 0 Thron, 1 Kanone. a Blickrichtung, n Neigung des Rohrs, r Rueckstoss
 const thronkanone=(x,y,z,a,u,r,s)=>{const C=cos(a),I=sin(a),w=glatt(u);fuss.zeig(x,y,z,{a,s});
  flR.zeig(x,y,z,{a,r:.55*w,s});flL.zeig(x,y,z,{a,r:-.55*w,s});
  const ox=(-.6-r)*s,oy=(9+3*w)*s,n=-(PI/2-.12)*w;rohr.zeig(x+ox*C,y+oy,z+ox*I,{a,n,s:s*(1-.25*w)});
  const L=30*s*(1-.25*w);return[x+ox*C+C*sin(-n)*L,y+oy+cos(n)*L,z+ox*I+I*sin(-n)*L]};
 PROJ.a_thron=(p,f,g,z)=>{SKINS.wer(p.o);const k=p.age,t=bt(),o=Wv.P[p.o];
  if(p.col===1){if(!f.zu){f.zu=k;f.a0=f.a??0}const u=klemm(1-k/10,0,1),h=sin(Math.min(1,k/20)*PI)*20;f.a=f.a0+k*.32;thronkanone(p.x,g+h,z,f.a,u,0,TS);
   if(je(f,k))spane(p.x,g+20+h,z,2,[LILA,'#ffffff'],.6,{h:.3});return}
  // Ziel: der juengste eigene Thronschuss gibt die Richtung, sonst schaut die Kanone langsam umher
  let b=null;for(const q of Wv.proj)if(q.t==='a_thronschuss'&&q.o===p.o&&!q.dead&&(!b||q.age<b.age))b=q;
  const ziel=b&&b.age<40?Math.atan2(b.vy*YS,b.vx):(o?Math.atan2((o.y-p.y)*YS,o.x-p.x)+PI:0)+sin(t*.02)*.6;
  f.a=f.a===undefined?ziel:f.a+klemm(((ziel-f.a+PI*3)%TAU)-PI,-.12,.12);
  const auf=glatt(Math.min(1,k/14)),u=klemm((k-14)/16,0,1),rs=b&&b.age<8?(8-b.age)/8*3:0,unten=-(1-auf)*44;
  const m=thronkanone(p.x,g+unten,z,f.a,u,rs,TS);
  if(!je(f,k))return;
  if(k===1){decke(0,p.x,g+1,z,{r:24,l:30,g:4,c:LILA,c2:'#140820'});stern(p.x,g+18,z,30,LILA,9);spane(p.x,g+6,z,14,[LILA,'#ffffff'],3.2);brocken(p.x,g+3,z,6,STEIN(),1.6)}
  if(k===16)spane(p.x,g+26,z,8,['#ffffff',LILA],1.6);
  if(b&&b.age===1){stern(m[0],m[1],m[2],20,LILA,7);spane(m[0],m[1],m[2],8,['#ffffff',LILA],2.6,{a:f.a,w:.5});ball(m[0],m[1],m[2],4,'#2a1240',{vy:.3,l:16})}
  if(k%6===0)ball(p.x+rn(-6,6),g+rn(20,34),z+rn(-6,6),rn(1.6,2.6),LILA2,{vy:.35,l:16,d:.88})};
 WEG.a_thronschuss=true;
 PROJ.a_thronschuss=(p,f,g,z)=>{const t=bt(),y=g+20;funke.zeig(p.x,y,z,{s:3.2+sin(t*.6)*.4,c:'#d8a8ff'});funke.zeig(p.x,y,z,{s:1.7,c:'#ffffff'});
  if(je(f,p.age)){ball(p.x,y,z,rn(2.2,3),LILA2,{vy:.05,l:10,d:.84});if(p.age%2===0)spane(p.x,y,z,1,[LILA,'#ffffff'],.5,{h:.2})}};
 // Koenigswort: Funken auf der Welle
 PROJ.a_welle=(p,f,g,z)=>{if(!je(f,p.age))return;if(p.age%2===0)spane(p.x,g+16,z,2,['#ffffff',LILA],.8,{h:.3});ball(p.x,g+16,z,rn(2,3),LILA2,{vy:.06,l:10,d:.84})};
 // Kniet nieder: der Boden bricht lila auf, Kronen glaenzen
 PROJ.a_knie=(p,f,g,z)=>{if(f.e)return;f.e=1;const R=p.r;decke(0,p.x,g+1,z,{r:R*.9,l:50,g:5,aus:20,c:LILA,c2:'#140820'});for(const[r,l,c]of[[R,18,LILA],[R*.6,12,'#ffffff'],[R*1.3,26,'#7a3ac8']])bogen(1,p.x,g+1.4,z,{w:PI,r0:6,r1:r,l,c,c2:LILA2});
  stern(p.x,g+8,z,44,LILA,9);brocken(p.x,g+3,z,14,STEIN(),2.2);spane(p.x,g+8,z,22,['#ffffff',LILA,'#d8a8ff'],4.2)};
 PROJ.a_krone=(p,f,g,z)=>{const k=p.age;if(je(f,k)&&k%6===0)spane(p.x,g+62,z,1,['#ffffff','#d8a8ff'],.5,{h:.4})};

 // ============================================================ 15 TOVA und 12 GRETJE
 PROJ.a_bruell=(p,f,g,z)=>{if(f.e)return;f.e=1;const a=p.col||0,w=W5(15).u.w,R=p.r;for(let i=0;i<3;i++)bogen(1,p.x,g+2+i*4,z,{a,w,r0:8,r1:R*(1-i*.12),l:16+i*6,c:i?'#ffd890':'#ffffff',c2:'#a86a20'});
  spane(p.x,g+12,z,16,['#ffffff','#ffd890'],3.8,{a,w});stern(p.x+cos(a)*14,g+22,z+sin(a)*14,30,'#ffd890',8)};
 // Schlammklumpen: brauner Brocken, der im Flug tropft. Schlamm: Pfuetze und Tropfen an den Fuessen des Gebremsten
 const klumpenM=modell(()=>{BAU.erde();H.kug(0,.55,0,.62,.5,.6,'#5a3a20',{n:7,m:4})},30,{rand:.08});
 BOX.a_klumpen=nurBoden;
 PROJ.a_klumpen=(p,f,g,z)=>{const k=p.age,a=Math.atan2(p.vy*YS,p.vx);klumpenM.zeig(p.x,g+12+sin(k*.5)*1.2,z,{a,n:k*.3,s:[10,10,10]});
  if(je(f,k)&&k%2===0)ball(p.x+rn(-2,2),g+10,z+rn(-2,2),rn(1.6,2.6),'#5a3a20',{vy:-.25,l:14,d:.9})};
 BOX.a_schlamm=nurBoden;
 PROJ.a_schlamm=(p,f,g,z)=>{const k=p.age;if(!f.e){f.e=1;decke(0,p.x,g+.8,z,{r:13,l:p.la||40,g:3,c:'#6a4628',c2:'#2a1a0c'});brocken(p.x,g+3,z,4,ERDE(),1.2)}
  if(je(f,k)&&k%4===0)ball(p.x+rn(-7,7),g+rn(6,14),z+rn(-7,7),rn(1.6,2.4),'#5a3a20',{vy:-.2,l:14,d:.9})};
 PROJ.a_erde=(p,f,g,z)=>{if(!je(f,p.age))return;if(p.age%2===0)ball(p.x,g+10,z,rn(1.8,2.8),ERDE(),{vy:-.1,l:12,d:.88})};
 // ---------- Gretje: Grube (Spezial) und Erdwall (Ultimate) als echte Erde und Pfaehle
 BAU.pfahl=()=>{H.GL=0;H.dreh([[0,.5,.5],[.62,.44,.44],[.8,.3,.3],[1,.02,.02]],{c:'#ffffff',n:6,sh:[.8,1.1]})};const pfahl=modell(BAU.pfahl,70,{rand:.06});          // 1 hoch, 1 breit, Spitze oben
 BAU.erde=()=>{H.GL=0;H.dreh([[0,.58,.52],[.45,.55,.5],[.8,.42,.38],[1,.12,.1]],{c:'#7a5434',n:8,sh:[.72,1.2]});H.kug(.1,.78,.1,.34,.2,.3,'#a8804e',{n:7,m:4});
  H.kug(-.2,.98,-.15,.2,.1,.22,'#5a7a3a',{n:6,m:3});H.kug(.3,.35,.38,.16,.14,.14,'#8c8a80',{n:5,m:3});H.kug(-.32,.2,-.4,.14,.12,.12,'#6a6a62',{n:5,m:3})};const erde=modell(BAU.erde,60,{rand:.05});
 const HOLZ='#8a6238',HOLZ2='#6a4a2a',feind=p=>AA.feind(p);
 WEG.a_grube=true;   // nur noch 3D: das alte 2D-Bild der Grube faellt weg
 PROJ.a_grube=(p,f,g,z)=>{const k=p.age,R=p.r,t=bt();
  if(p.col===1){if(!f.zu){f.zu=1;decke(3,p.x,g+.8,z,{r:R*.95,l:60,g:3,c:'#3a2616',c2:'#140a04'});brocken(p.x,g+3,z,10,ERDE(),2.4);stern(p.x,g+10,z,30,'#e8c080',8);spane(p.x,g+8,z,14,ERDE(),3.6);
    for(let i=0;i<10;i++){const a=i/10*TAU+rn(-.15,.15),r=R*rn(.7,.95);pfahl.lass(p.x+cos(a)*r,g-2,z+sin(a)*r,{l:52,a:a+PI,c:i%2?HOLZ:HOLZ2,s:[2.2,.01,2.2],h:rn(18,26),ab:i%3,
     je(q,u){const w=klemm((q.t-q.ab)/4,0,1),aus=klemm((q.l-q.t)/12,0,1);q.s=[2.2,q.h*w*(2-w)*aus,2.2];q.n=-.55*w}})}   // Pfaehle schnappen schraeg nach innen zu
   }return}
  if(!f.e){f.e=1;if(k<6){brocken(p.x,g+2,z,5,ERDE(),1.4);for(let i=0;i<kn(8);i++){const a=rn(0,TAU);ball(p.x+cos(a)*R*.6,g+2,z+sin(a)*R*.6,rn(3,5),ERDE(),{vy:.4,l:20})}}}
  if(k<20){const u=k/20;for(let i=0;i<6;i++){const a=i/6*TAU+1;pfahl.zeig(p.x+cos(a)*R*.75,g-1,z+sin(a)*R*.75,{a:a+PI,n:-.3,s:[2,9*(1-u)+.01,2],c:HOLZ})}return}   // wird eingegraben
  if(feind(p))return;                                                     // Gegner sehen die fertige Grube nicht
  for(let i=0;i<8;i++){const a=i/8*TAU+.4;pfahl.zeig(p.x+cos(a)*R*.8,g-1,z+sin(a)*R*.8,{a:a+PI,n:-.35,s:[1.6,3.4+sin(t*.12+i)*.4,1.6],c:HOLZ})}};
 WEG.a_wall=true;   // nur noch 3D: der flache 2D-Erdstreifen unter dem Wall faellt weg
 PROJ.a_wall=(p,f,g0,z0)=>{const k=p.age,a=p.col||0,ux=-sin(a),uz=cos(a),R=p.r,la=W5(12).u.la,n=Math.max(5,Math.round(R/8)),h=24*Math.min(1,k/6)*klemm((la+60-k)/20,0,1)*(k<6?1:1+.12*Math.exp(-(k-6)*.3)*sin((k-6)*1.2));
  if(h<=.5)return;
  for(let i=0;i<=n;i++){const u=(i/n-.5)*2*R,x=p.x+ux*u,zz=z0+uz*u,g=hg(x,zz),hh=h*(i%2?1:.84)*(i===0||i===n?.7:1),w=(f.w||(f.w=[]))[i]??(f.w[i]=rn(-.25,.25));
   erde.zeig(x,g-2,zz,{a:a+w,s:[8.5,hh+2,R*2/n*1.1+2]});pfahl.zeig(x,g-2+hh,zz,{a:a,n:w*.6,s:[1.5,6+(i%3)*1.4,1.5],c:i%2?HOLZ:HOLZ2})}
  if(k<6&&je(f,k)){for(let i=0;i<=n;i+=2){const u=(i/n-.5)*2*R,x=p.x+ux*u,zz=z0+uz*u,g=hg(x,zz);brocken(x,g+3,zz,2,ERDE(),1.8);ball(x,g+4,zz,rn(4,6.5),ERDE(),{vy:.5,l:22})}if(k===1)stern(p.x,g0+14,z0,40,'#e8c080',9)}
  if(k===la+40&&je(f,k))for(let i=0;i<=n;i+=2){const u=(i/n-.5)*2*R;brocken(p.x+ux*u,g0+6,z0+uz*u,2,ERDE(),1.6)}};
})();
