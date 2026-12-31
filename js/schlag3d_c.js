// Fallen Thrones - LETZTER SCHLAG in 3D, Szenen Teil c (N41, Chat SCHLAG): 7 Seraphine, 8 Voltar, 9 Sylva, 10 Zephira. Aufbau einer Szene: Kopf von schlag3d.js
// =====================================================================================
if(typeof SCHLAG3D!=='undefined'&&SCHLAG3D.geht())(()=>{
 const{HELD,stelle,welt,brust,ton,beben,knall,einmal,KAM,M,WS}=SCHLAG3D,{st,klemm}=SCHLAG,{ball,spane,brocken,bogen,stern,decke,modell,rn,ERDE,STEIN}=FX3.W,{bahn,plus,huegel}=BWG,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,V0=[1,.5,.3,0,0,0];
 const staub=(o,n,v,c)=>FX3.staub(o.X,o.y,o.Z,n,c||ERDE(),v),ring=(o,r,c,l=14)=>bogen(1,o.X,o.y+1.5,o.Z,{w:PI,r0:5,r1:r,l,c}),boss=(L,h=0)=>[L.b.x,L.b.z+h,L.b.y*1.25];

 // ============================================================ 7 SERAPHINE: steigt auf ihren Schwingen hoch, das Siegel haelt den Boss fest, dann faellt sie als Lichtstrahl herab
 {const N0=[0,0,.05],
   SA={H:[0,-1.4,0],y:[0,.2,0],c:[0,.24,0],n:[0,.2,0],R:[6,-2,9],L:[7,-3,-7],W:[0,1,.1],E:[1,0,0],N:N0,s:[.95,0,1]},
   AU={H:[0,1,0],y:[0,-.12,0],c:[0,-.24,0],n:[0,-.2,0],R:[1,9,12],L:[1,6,-14],W:[.1,1,.2],E:[1,0,0],N:N0,s:[1.06,0,3]},
   ZI={H:[0,0,0],y:[0,.1,0],c:[0,.16,0],n:[0,.4,0],R:[9,3,3],L:[9,3,-3],W:[.3,-1,0],E:[1,.3,0],N:N0,s:[1,0,3]},
   ST={H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,-.5,0],R:[6,13,2],L:[6,11,-2],W:[.1,1,0],E:[1,0,0],N:N0,A:[-3,2,1.6,1],B:[-3,2,-1.6,1],s:[1.05,0,0]},
   LA={H:[4,-5.4,0],y:[0,.4,0],c:[0,.3,0],n:[0,-.2,0],R:[12,-3,2],L:[-3,6,-12],W:[.8,-.6,0],E:[.6,.8,0],N:N0,A:[-7,0,4,.6],B:[7,0,-4,0],s:[.9,0,0]},
   GN={H:[0,0,0],y:[-.1,-.04,0],c:[-.1,-.1,0],n:[.1,.02,0],R:[3,1,11],L:[8,2,-4],W:[0,1,.12],E:[1,0,0],N:N0,s:[1.02,0,4]},GO=['#ffffff','#ffe9a0','#cfe0ff'];
  HELD[7]={H:68,E:117,hiebe:[30,38,46,68],kx:12,zoom:.76,kh:t=>46*st(t,16,40)*(1-st(t,60,68)),
   weg:[[0,92,18,0],[9,92,18,0],[34,48,14,104,'a'],[56,14,14,122],[61,10,14,124],[68,20,16,6,'x'],[74,20,16,6],[90,76,20,2,'a'],[117,76,20,2]],
   pose({t,P,I,S}){const f=(a,b,c,d,e)=>{S.fz=[a,b,c,d,e]};if(t<9)f(.5,.1,-.4,.05,.05);else if(t<58)f(1.4,.9,-.1,.5,.3);else if(t<69)f(.5,1.2,-1.1,0,.05);else f(1.4,.9,-.1,.16,.08);
    let Z=bahn([[0,I],[8,P(SA)],[20,P(AU)],[32,P(AU)],[44,P(ZI)],[52,P(ZI)],[60,P(ST)],[64,P(ST)],[68,P(LA),'x'],[78,P(LA)],[92,P(GN)],[117,P(GN)]],t,V0).slice();const X=H3N.W.OFS,u=st(t,57,62)*(1-st(t,66.5,69));Z[X.s+1]-=2.5*u;Z[X.s+2]+=12*u;return plus(Z,{H:[0,1*sin(t*.1),0]})},
   fx:[[9,L=>{const o=stelle(L,9);ton('dash');staub(o,10,1.4,'#e8f0ff');ring(o,40,'#cfe0ff')}],
    [22,L=>{ton('h7s');decke(2,...boss(L,1.5),{r:74,g:12,l:50,aus:10,c:'#ffd860',c2:'#7a5a1c'});bogen(2,...boss(L),{l:46,w:PI,r0:66,r1:70,h:0,ki:0,st:60,c:'#ffe9a0',c2:WS})}],
    ...[30,38,46].map((t,i)=>[t,L=>{const b=brust(L,30+i*8),a=i*2.1;ton('magic');beben(4);stern(b[0],b[1],b[2],36,'#ffe9a0',9);spane(b[0],b[1],b[2],10,GO,3.8);M.schnitt.lass(b[0],b[1]+60,b[2],{l:12,a,n:PI/2-.3,s:[90,3,3],c:i%2?'#cfe0ff':'#ffe9a0',je(q,u){q.s=[90,4.4*(1-u),4.4*(1-u)]}})}]),
    [58,L=>{const o=stelle(L,58);ton('charge');stern(o.X,o.y+20,o.Z,40,WS,10)}],[63,()=>ton('swing')],
    [68,L=>{ton('h7u');ton('storm');knall(L,'#ffe07a','#8fb0ff',{f:GO,v:16,st:120});const b=boss(L);for(const[r,l,c]of[[34,34,'#ffe9a0'],[20,40,WS]])bogen(2,...b,{l,w:PI,r0:r,r1:r*1.5,h:0,ki:0,st:250,c,c2:WS});
     for(let i=0;i<16;i++){const a=rn(0,TAU),v=rn(.6,2);M.blatt.lass(b[0]+cos(a)*14,b[1]+rn(30,80),b[2]+sin(a)*14,{l:62,a,n:rn(-.6,.6),s:rn(9,15),c:i%3?WS:'#ffe9a0',vx:cos(a)*v,vz:sin(a)*v,vy:rn(.8,2.4),je(q,u){q.vx*=.965;q.vz*=.965;q.vy=Math.max(-.55,q.vy-.09);q.r=.7*sin(q.t*.16+i);q.a+=.03;if(u>.8)q.s*=.86}})}}]],
   bild(L,o){const t=L.t;if(!einmal(L,'f'))return;if(t>9&&t<60&&t%2<1)M.blatt.lass(o.X+rn(-20,20),o.y+rn(16,40),o.Z+rn(-10,10),{l:34,a:rn(0,TAU),s:rn(5,8),c:WS,vy:-.6,je(q,u){q.r=.8*sin(q.t*.2);if(u>.7)q.s*=.86}});
    if(t>22&&t<66){const b=boss(L),a=rn(0,TAU);ball(b[0]+cos(a)*68,b[1]+3,b[2]+sin(a)*68,rn(1.4,2.6),GO[1],{vy:1.8,l:26})}
    if(t>60&&t<68)for(let i=0;i<5;i++)ball(o.X+rn(-8,8),o.y+rn(10,70),o.Z+rn(-8,8),rn(3,7),GO[i%3],{vy:1.5,l:14})}}}

 // ============================================================ 8 VOLTAR: sechs schnelle Faeuste, ein Aufwaertshaken hebt ihn hoch, ein Blitz faehrt in die Faust und mit ihr in den Boss
 {const blitz=modell(()=>{const H=H3N.W;H.GL=2;const L=[];for(let i=0;i<=9;i++)L.push([i&&i<9?(i%2?6:-6)+(i%3-1)*3:0,i*24,i&&i<9?(i%3-1)*5:0]);H.rohr(L,[2,3.4,3.2,3.4,3,3.4,3,3.4,3.2,3],WS,5)},6,{rand:1.3,schatten:false}),
   GR={H:[0,-2.4,0],y:[-.2,.16,0],c:[-.1,.12,0],n:[.1,-.06,0],R:[6,2,8],L:[9,3,-7],A:[-4.6,0,5.6,.2],B:[4.8,0,-5,0],s:[.97,0,0]},
   PR={H:[4,-2.2,0],y:[.4,.22,0],c:[.6,.16,0],n:[-.7,-.2,0],R:[17,4,1],L:[1,1,-10],A:[-7,0,5.6,.7],B:[7,0,-5,0],s:[1.05,0,0]},
   PL={H:[4,-2.2,0],y:[-.5,.22,0],c:[-.6,.16,0],n:[.8,-.2,0],R:[1,1,10],L:[17,4,-1],A:[-6,0,5.6,.5],B:[7.6,0,-5,0],s:[1.05,0,0]},
   TI={H:[0,-5.4,0],y:[.4,.34,0],c:[.4,.24,0],n:[-.4,-.3,0],R:[2,-6,12],L:[8,2,-6],A:[-4,0,6,0],B:[5,0,-5.6,0],s:[.82,0,0]},
   UP={H:[2,2,0],y:[-.3,-.1,0],c:[-.4,-.2,0],n:[.3,-.5,0],R:[8,17,3],L:[2,-4,-12],A:[-5,2,5,1],B:[2,6,-5,.2],s:[1.16,0,0]},
   HO={H:[-1,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,-.3,0],R:[-1,17,5],L:[-1,17,-5],A:[-5,4,5.4,.8],B:[1,6,-5.4,.1],s:[1.1,0,0]},
   LA={H:[4.6,-5,0],y:[0,.4,0],c:[0,.32,0],n:[0,-.3,0],R:[15,-5,5],L:[15,-5,-5],A:[-7.4,0,6.4,.5],B:[7.4,0,-6,0],s:[.8,0,0]},
   MU={H:[0,-.4,.8],y:[-.14,-.06,.04],c:[-.04,-.12,-.06],n:[-.5,-.1,-.1],R:[2,12,13],L:[2,12,-13],A:[-2,0,7,0],B:[2,0,-6.8,0],s:[1.05,0,0]},HB=[16,21,26,31,36,41],BC=['#ffffff','#9fe8ff','#3a9aff'];
  HELD[8]={H:70,E:117,hiebe:[...HB,50,70],kx:20,zoom:.88,kh:t=>30*st(t,48,58)*(1-st(t,64,71)),
   weg:[[0,88,26,0],[9,94,26,0],[15,52,22,0,'x'],[43,46,20,0],[49,46,20,0],[58,54,20,62,'a'],[64,54,20,66],[70,52,22,0,'x'],[84,70,26,0],[117,70,26,0]],
   dreh:(t,L)=>.7*KAM(L)*st(t,84,92),
   pose({t,P,I}){const K=[[0,I],[8,P(GR)],[13,P(GR)]];HB.forEach((h,i)=>K.push([h,P(i%2?PL:PR),'x']));K.push([47,P(TI)],[50,P(UP),'x'],[57,P(UP)],[63,P(HO)],[70,P(LA),'x'],[81,plus(P(LA),{s:[.1,0,0]})],[92,P(MU)],[117,P(MU)]);let Z=bahn(K,t,V0);if(t>90)Z=plus(Z,{R:[0,.8*sin(t*.3),0],L:[0,.8*sin(t*.3),0],s:[.014*sin(t*.3),0,0]});if(t>58&&t<69)Z=plus(Z,{R:[.4*sin(t*2.3),0,0],L:[-.4*sin(t*2.3),0,0]});return Z},
   fx:[[10,L=>{ton('dash');staub(stelle(L,10),9,1.3)}],
    ...HB.map((t,i)=>[t,L=>{const b=brust(L,18+(i%3)*9),s=L.seite,x=b[0]+L.R[0]*s*24+L.T[0]*8,z=b[2]+L.R[1]*s*24+L.T[1]*8;ton(i%2?'hit':'h8h');beben(3);stern(x,b[1],z,24+i*2,i%2?'#ffe070':'#6fd4ff',7);spane(x,b[1],z,7,BC,3.4)}]),
    [50,L=>{const b=brust(L,46),o=stelle(L,50);ton('heavy');beben(8);stern(b[0],b[1],b[2],46,'#6fd4ff',10);staub(o,10,1.5);ring(o,52,'#6fd4ff');M.schnitt.lass(o.X,o.y+46,o.Z,{l:12,a:0,n:PI/2,s:[60,4,4],c:'#9fe8ff',je(q,u){q.s=[60,5*(1-u),5*(1-u)]}})}],
    [61,L=>{const o=stelle(L,61);ton('zap');ton('h8s');beben(9);blitz.lass(o.X,o.y+44,o.Z,{l:14,s:1,c:'#9fe8ff',je(q,u){q.a=(q.t>>1)*2.1;q.s=[1-u*.8,1,1-u*.8];q.c=q.t%4<2?WS:'#6fd4ff'}});stern(o.X,o.y+44,o.Z,44,'#6fd4ff',10);spane(o.X,o.y+44,o.Z,18,BC,4.4)}],
    [70,L=>{ton('h8u');ton('storm');knall(L,'#6fd4ff','#2a6aff',{f:BC,v:17,st:80});const b=boss(L);decke(0,b[0],b[1]+1.3,b[2],{r:88,g:5,l:50,aus:22,c:'#6fd4ff',c2:'#0c1a40'});
     for(let i=0;i<4;i++){const a=i*TAU/4+.5,r=i?44:0;blitz.lass(b[0]+cos(a)*r*(i?1:0),b[1],b[2]+sin(a)*r*(i?1:0),{l:12+i*5,s:.01,c:WS,je(q,u){const k=q.t>i*2?1:.01;q.a=(q.t>>1)*2.1+i;q.s=[(i?.8:1.5)*(1-u*.7)*k,k,(i?.8:1.5)*(1-u*.7)*k];q.c=q.t%4<2?WS:'#5ac0ff'}})}}],
    [93,L=>{const o=stelle(L,93);ton('perfect');for(const s of[-1,1])stern(o.X+L.R[0]*14*s,o.y+44,o.Z+L.R[1]*14*s,14,'#ffe070',10)}]],
   bild(L,o){const t=L.t;if(!einmal(L,'f'))return;if(t>50&&t<70||t>84&&t%4<1)for(let i=0;i<2;i++)spane(o.X+rn(-10,10),o.y+rn(10,48),o.Z+rn(-10,10),1,BC,2)}}}

 // ============================================================ 9 SYLVA: rammt den Stab in die Erde, Wurzeln laufen zum Boss und wuergen ihn, dann sprengt ihn eine riesige Bluete
 {const ranke=modell(()=>{const H=H3N.W;H.GL=0;const L=[],R=[];for(let i=0;i<=9;i++){const u=i/9;L.push([-.2*u*u*(1+.5*u)+.07*sin(u*9),u,.07*cos(u*8)-.07]);R.push(.085*(1-u)+.012)}H.rohr(L,R,'#9a6e40',7);for(let i=0;i<5;i++){const u=.2+i*.15,x=-.2*u*u*(1+.5*u)+.07*sin(u*9);H.dreh([[u,.03,.03,x+.06,.03*(i%2?1:-1)],[u+.09,.004,.004,x+.15,.09*(i%2?1:-1)]],{c:i%2?'#8ad04a':'#5a3a20',n:4})}},22,{rand:.02}),
   HE={H:[-1,-1,0],y:[0,-.02,0],c:[0,-.1,0],n:[0,-.1,.06],R:[6,10,5],L:[5,6,-5],W:[.1,1,.1],E:[1,0,0],N:[.4,0,.05],A:[-4.6,0,3.6,.2],B:[4.6,0,-3.4,0],s:[1.09,0,0]},
   RA={H:[3,-5.6,0],y:[0,.46,0],c:[0,.36,0],n:[0,-.24,.06],R:[11,-1,3],L:[9,-3,-3],W:[.1,1,0],E:[1,0,0],N:[0,0,.05],A:[-6.4,0,3.8,.5],B:[6,0,-3.6,0],s:[.86,0,0]},
   ZW={H:[2.4,-3,0],y:[-.3,.24,0],c:[-.3,.16,0],n:[.4,-.1,.06],R:[2,2,10],L:[14,3,-3],W:[.05,1,.1],E:[1,0,0],N:[0,0,.05],A:[-5,0,3.8,.3],B:[6.4,0,-3.6,0],s:[.98,0,0]},
   AU={H:[-.4,1,0],y:[0,-.12,0],c:[0,-.22,0],n:[0,-.3,0],R:[3,8,11],L:[3,13,-10],W:[0,1,.24],E:[1,0,0],N:[0,0,.05],A:[-3,0,3.8,.1],B:[3,0,-3.8,0],s:[1.12,0,0]},
   RU={H:[0,-1.4,0],y:[-.16,.1,.05],c:[-.1,.12,-.06],n:[.2,.1,.16],R:[5,0,10],L:[10,3,-5],W:[.06,1,.14],E:[1,0,0],N:[0,0,.05]},GR=['#c4f25a','#7aca3a','#ffd0e8'],BL=['#ff9ad0','#ffc0e4','#ff7ab8'],W9=[];
  for(let i=0;i<14;i++)W9.push([i/14*TAU+(i%2)*.14,i%2?56:40,i%2?72:104,28+(i%7)*1.4]);
  HELD[9]={H:68,E:117,hiebe:[36,46,56,68],kx:20,zoom:.84,kh:t=>12*st(t,24,40)*(1-st(t,96,110)),
   weg:[[0,98,26,0],[117,98,26,0]],
   pose({t,P,I}){let Z=bahn([[0,I],[8,P(HE)],[14,plus(P(HE),{R:[0,1.4,0],s:[.03,0,0]})],[18,P(RA),'x'],[27,P(RA)],[34,P(ZW)],[60,P(ZW)],[64,plus(P(ZW),{H:[-1,-2,0],L:[-4,-3,0],s:[-.08,0,0]})],[68,P(AU),'x'],[86,P(AU)],[98,P(RU)],[117,P(RU)]],t,V0);if(t>32&&t<62){const g=.5+.5*sin((t-33)*.63);Z=plus(Z,{L:[-2.6*g,1.6*g,0],H:[-.8*g,0,0]})}if(t>84)Z=plus(Z,{y:[0,0,.05*sin(t*.12)],c:[0,0,.06*sin(t*.12-.6)]});return Z},
   fx:[[4,()=>ton('charge')],[18,L=>{const o=welt(L,84,26,0);ton('heavy');beben(6);staub(o,12,1.5,'#8a6a4a');ring(o,46,'#9ae04a');decke(0,o.X,o.y+1.3,o.Z,{r:26,g:4,l:46,aus:14,c:'#9ae04a',c2:'#2a1a0c'})}],
    ...[0,1,2,3].map(i=>[20+i*2,L=>{const o=welt(L,72-i*13,24-i*4,0);staub(o,5,1.2,'#8a6a4a');brocken(o.X,o.y+3,o.Z,3,'#6a4a2a',1.4)}]),
    [28,L=>{ton('h9s');beben(6);decke(3,...boss(L,1),{r:76,g:8,l:90,aus:20,c:'#3a2a18',c2:'#1a120a'})}],
    ...[36,46,56].map((t,i)=>[t,L=>{const b=brust(L,26+i*10);ton(i%2?'block':'h9h');beben(4+i);stern(b[0],b[1],b[2],30+i*6,'#c4f25a',9);spane(b[0],b[1],b[2],10,GR,3.6);bogen(1,b[0],b[1]-8,b[2],{w:PI,r0:62,r1:34,l:11,c:'#9ae04a'})}]),
    [68,L=>{ton('h9u');ton('finalhit');knall(L,'#ff9ad0','#9ae04a',{f:[...BL,'#c4f25a'],stein:'#6a4a2a',v:14});const b=boss(L);
     for(let i=0;i<20;i++){const a=rn(0,TAU),v=rn(1,3.4);M.blatt.lass(b[0]+cos(a)*20,b[1]+rn(20,60),b[2]+sin(a)*20,{l:58,a,n:rn(-.6,.8),s:rn(7,12),c:[...BL,'#c4f25a'][i%4],vx:cos(a)*v,vz:sin(a)*v,vy:rn(1.4,3.6),je(q,u){q.vx*=.95;q.vz*=.95;q.vy=Math.max(-.5,q.vy-.12);q.r=.8*sin(q.t*.17+i);if(u>.8)q.s*=.86}})}}],
    [88,()=>ton('perfect')]],
   bild(L,o){const t=L.t,b=boss(L);
    if(t>28&&t<112)W9.forEach(([a,r,h,z],i)=>{const u=klemm((t-z)/9,0,1),k=(1-(1-u)*(1-u))*(1-st(t,68,76)),e=[36,46,56].reduce((s,q)=>s+huegel(t,q-3,q+7),0),q=r*(1-.16*st(t,34,60))-7*e;if(k>.01)ranke.zeig(b[0]+cos(a)*q,b[1]-3,b[2]+sin(a)*q,{a,n:.1+.2*e,s:[h*1.1*k,h*k,h*1.1*k]})});
    if(t>67.5&&t<112){const g=1-Math.pow(1-klemm((t-67.5)/9,0,1),3),f=1-st(t,102,112);for(let k=0;k<2;k++)for(let i=0;i<8;i++){const a=i/8*TAU+k*.39+t*.004;M.blatt.zeig(b[0]+cos(a)*6,b[1]+6+k*5,b[2]+sin(a)*6,{a,n:-(k?.5:1.12)*g,r:0,s:Math.max(.01,(k?56:78)*g*f),c:k?'#ffc0e4':i%2?'#ff9ad0':'#ff8ac6'})}ball(b[0]+rn(-5,5),b[1]+rn(12,24)*f,b[2]+rn(-5,5),rn(3,5)*f,'#ffe070',{vy:.5,l:9})}
    if(!einmal(L,'f'))return;if(t>18&&t<66&&t%2<1){const a=rn(0,TAU);ball(b[0]+cos(a)*52,b[1]+rn(0,6),b[2]+sin(a)*52,rn(2,4),'#8a6a4a',{vy:.5,l:20})}if(t<18)ball(o.X+rn(-12,12),o.y+rn(20,60),o.Z+rn(-10,10),rn(1.6,3),GR[Math.floor(t)%2],{vy:.6,l:16})}}}

 // ============================================================ 10 ZEPHIRA: tanzt als Wirbelwind in einer Spirale um den Boss nach oben und stuerzt mit beiden Sicheln durch ihn hindurch
 {const wirbel=modell(()=>{const H=H3N.W;H.GL=2;for(let j=0;j<3;j++){const L=[],R=[];for(let i=0;i<=20;i++){const u=i/20,a=u*7.4+j*TAU/3,r=.5+.5*u;L.push([cos(a)*r,u,sin(a)*r]);R.push(.014*sin(u*PI)+.003)}H.rohr(L,R,j?'#bff4ff':WS,4)}},4,{rand:.006,schatten:false}),
   DU={H:[-1,-5,0],y:[.4,.3,0],c:[.4,.2,0],n:[-.5,-.1,0],R:[-6,2,8],L:[6,-1,-8],W:[-.6,.6,.5],E:[-.6,-.7,0],N:[.4,.3,-.8],A:[-6,0,3,.4],B:[5,0,-3,0],s:[.88,0,0]},
   WI={H:[0,1,0],y:[0,.1,0],c:[0,-.02,0],n:[0,-.1,0],R:[4,5,13],L:[4,5,-13],W:[.3,.2,.95],E:[.9,-.3,-.2],N:[.3,.2,-.95],A:[-1,1.4,.6,1],B:[1.4,8,-1.4,1],s:[1.05,0,0]},
   OB={H:[0,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,.2,0],R:[-2,14,8],L:[-2,14,-8],W:[-.6,.7,.4],E:[.7,.7,0],N:[-.6,.7,-.4],A:[-5,3,2,1],B:[1,7,-2,.4],s:[1.1,0,0]},
   LA={H:[4,-7.6,0],y:[0,.5,0],c:[0,.36,0],n:[0,-.3,0],R:[9,-3,-7],L:[9,-1,7],W:[.4,-.3,-.9],E:[.8,-.4,.3],N:[.4,-.3,.9],A:[-9,0,3.4,.9],B:[8,0,-3,0],s:[.86,0,0]},
   PI1={H:[0,1.6,0],y:[0,-.04,0],c:[0,-.08,0],n:[0,-.14,0],R:[4,11.6,3.4],L:[4,11.6,-3.4],W:[.2,.9,-.3],N:[.2,.9,.3],A:[0,1.8,.4,1.2],B:[2,8,-1.6,1.1],s:[1.07,0,0]},
   VB={H:[-2.6,-4.4,0],y:[-.2,.54,0],c:[-.1,.24,.08],n:[.2,-.2,.1],R:[9,3,8],L:[-6,8,-11],W:[.7,.5,.5],E:[.6,-.7,0],N:[-.6,.7,-.4],A:[-9,1.2,2.4,1],B:[4.4,0,-1.6,0]};
  const weg=[[0,90,24,0],[11,94,24,0]],HI=[20,27,34,41,48];for(let i=0;i<=36;i++){const u=i/36,a=.28+u*TAU*2.5,r=82-34*u;weg.push([13+u*39,cos(a)*r,sin(a)*r*.8,118*u*u*(1.6-.6*u),'l'])}weg.push([59,22,14,146,'a'],[62,22,14,146],[68,30,20,0,'x'],[74,34,20,0],[84,82,22,0,'a'],[117,82,22,0]);
  const CY=['#ffffff','#bff4ff','#40c0d0'];
  HELD[10]={H:68,E:117,hiebe:[...HI,68],kx:12,zoom:.76,kh:t=>46*st(t,24,50)*(1-st(t,60,69)),weg,
   dreh:(t,L)=>.6*KAM(L)*st(t,96,103),
   pose({t,P,I,S}){if(t>11&&t<55)S.bwR=-TAU*8*st(t,9,57);if(t>78&&t<98)S.bwR=-TAU*3*st(t,78,98);let Z=bahn([[0,I],[6,P(DU)],[11,P(DU)],[15,P(WI)],[52,P(WI)],[60,P(OB)],[63,P(OB)],[68,P(LA),'x'],[76,P(LA)],[83,P(PI1)],[95,P(PI1)],[104,P(VB)],[117,P(VB)]],t,V0);return Z},
   fx:[[10,L=>{const o=stelle(L,10);ton('h10s');staub(o,9,1.3,'#e8fbff');ring(o,40,'#bff4ff')}],
    ...HI.map((t,i)=>[t,L=>{const b=brust(L,16+i*13),a=t*.8;ton('swing');beben(2.5);stern(b[0],b[1],b[2],26+i*2,'#40c0d0',8);spane(b[0],b[1],b[2],8,CY,3.8);M.schnitt.lass(b[0],b[1],b[2],{l:14,a,n:.3*(i%2?1:-1),s:[64,3,3],c:'#bff4ff',je(q,u){q.s=[50+40*u,3.8*(1-u),3.8*(1-u)]}})}]),
    [62,()=>ton('swing')],[63,L=>{const o=stelle(L,63);stern(o.X,o.y+24,o.Z,30,WS,8)}],
    [68,L=>{ton('h10u');ton('storm');knall(L,'#5ad8ea','#a8d8e8',{f:CY,v:14,st:110});const b=brust(L,44),a=Math.atan2(L.R[1],L.R[0]);for(const s of[-1,1])for(let i=0;i<2;i++)M.schnitt.lass(b[0],b[1],b[2],{l:24+i*4,a,n:s*.9,s:[30,5,5],c:i?WS:'#40c0d0',je(q,u){const w=(i?3:6)*(1-u*u);q.s=[50+100*Math.min(1,u*5),w,w]}})}],
    [84,L=>{const o=stelle(L,84);ton('dash');ring(o,40,'#43d2ea',18)}],[92,L=>ring(stelle(L,92),44,'#43d2ea',18)],[103,()=>ton('perfect')]],
   bild(L,o){const t=L.t,b=boss(L);if(t>14&&t<82){const u=st(t,14,40),f=t<68?1:1+1.1*st(t,68,82),k=1-st(t,68,82),h=150*u*(t<68?1:.7+.3*k);for(let i=0;i<2;i++)wirbel.zeig(b[0],b[1]+2,b[2],{a:t*(.34-i*.12)+i*2,s:[Math.max(.01,(66+i*14)*f*(.4+.6*u)),Math.max(.01,h*(i?.8:1)),Math.max(.01,(66+i*14)*f*(.4+.6*u))],c:i?'#7ae0f0':WS})}
    if(!einmal(L,'f'))return;if(t>12&&t<60)for(let i=0;i<2;i++)ball(o.X+rn(-8,8),o.y+rn(0,34),o.Z+rn(-8,8),rn(2,4.4),CY[i],{vy:.2,l:18});if(t>14&&t<66){const a=rn(0,TAU),r=rn(50,74);ball(b[0]+cos(a)*r,b[1]+rn(0,8),b[2]+sin(a)*r,rn(2,4),'#e8fbff',{vx:-sin(a)*2.4,vz:cos(a)*2.4,vy:1.2,l:22})}
    if(t>62&&t<68)for(let i=0;i<4;i++)ball(o.X+rn(-10,10),o.y+rn(20,90),o.Z+rn(-8,8),rn(2.4,5),CY[i%3],{vy:2,l:12})}}}
})();
