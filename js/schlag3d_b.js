// Fallen Thrones - LETZTER SCHLAG in 3D, Szenen Teil b (N41, Chat SCHLAG): 0 Morvak, 2 Vorgath, 4 Ulric, 5 Malachar. Aufbau einer Szene: Kopf von schlag3d.js
// =====================================================================================
if(typeof SCHLAG3D!=='undefined'&&SCHLAG3D.geht())(()=>{
 const{HELD,stelle,welt,brust,ton,beben,knall,einmal,KAM,M,WS}=SCHLAG3D,{st,klemm}=SCHLAG,{ball,spane,brocken,bogen,stern,decke,modell,rn,ERDE,STEIN}=FX3.W,{bahn,plus,huegel}=BWG,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,V0=[1,.5,.3,0,0,0];
 const staub=(o,n,v,c)=>FX3.staub(o.X,o.y,o.Z,n,c||ERDE(),v),ring=(o,r,c,l=14)=>bogen(1,o.X,o.y+1.5,o.Z,{w:PI,r0:5,r1:r,l,c}),boss=(L,h=0)=>[L.b.x,L.b.z+h,L.b.y*1.25];

 // ============================================================ 0 MORVAK: Schildsturm in den Boss, dann hebt er das Schwert und das Schwert des Ordens faellt vom Himmel
 {const schwert=modell(()=>{const H=H3N.W;H.GL=1;H.dreh([[0,.2,.1],[14,5.4,1.7],[78,7,2.2]],{c:'#ffe9b0',n:4,sh:[.8,1.15]});H.GL=2;H.rohr([[0,12,0],[0,76,0]],1.5,WS,4);H.GL=1;H.rohr([[-21,83,0],[-13,79,0],[0,78,0],[13,79,0],[21,83,0]],[1.4,3,3.8,3,1.4],'#ffb830',6);H.rohr([[0,80,0],[0,100,0]],2.4,'#8a2018',6);H.kug(0,104,0,4.6,4.6,4.6,'#ffb830',{n:9,m:6});H.GL=2;H.kug(0,79,0,3.6,3.6,4.6,'#ff5a3a',{n:8,m:5})},3,{rand:.9}),
   DU={H:[-3,-3.4,0],y:[-.3,.3,0],c:[-.2,.2,0],n:[.2,-.2,0],R:[-5,-2,10],L:[11,1,-3],W:[-.7,.2,.6],E:[0,1,0],N:[1,.05,0],A:[-7,0,6,.3],B:[5,0,-5,0],s:[.92,0,0]},
   RA={H:[6,-3.4,0],y:[-.24,.46,0],c:[-.2,.24,0],n:[.2,-.34,0],R:[-7,0,10],L:[14,3,-2],W:[-.8,.3,.5],E:[0,1,0],N:[1,.1,0],A:[-11,0,6,.9],B:[8,0,-5,0],s:[1.04,0,0]},
   HO={H:[0,1,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.34,0],R:[2,17,5],L:[4,-2,-12],W:[.04,1,0],E:[1,0,0],N:[.7,.1,-.7],A:[-3,0,6,0],B:[4,0,-5,0],s:[1.08,0,0]},
   RI={H:[5,-4.4,0],y:[0,.34,0],c:[0,.26,0],n:[0,-.3,0],R:[13,-2,3],L:[-2,-2,-12],W:[.94,-.32,0],E:[.32,.94,0],N:[.4,.1,-.9],A:[-8,0,6,.7],B:[8.6,0,-5,0],s:[.92,0,0]},
   KN={H:[0,-7.6,0],y:[0,.1,0],c:[0,.12,0],n:[0,.34,0],R:[11.4,.6,2.4],L:[10,1.6,-1.6],W:[.05,-1,0],E:[0,0,1],N:[.8,.1,-.6],A:[-8,0,5,.9],B:[6,0,-4.6,0]};
  const fall=t=>t<60?146+4*sin(t*.3):146-152*Math.pow(klemm((t-60)/6,0,1),2);
  HELD[0]={H:66,E:117,hiebe:[20,66],kx:18,zoom:.74,kh:t=>40*st(t,30,46)*(1-st(t,60,68)),
   weg:[[0,96,22,0],[11,102,22,0],[20,50,18,0,'x'],[23,50,18,0],[34,92,8,0,'a'],[117,92,8,0]],
   pose({t,P,I}){let Z=bahn([[0,I],[6,P(DU)],[12,P(DU)],[17,P(RA)],[23,P(RA),'h'],[34,P(DU)],[44,P(HO)],[60,plus(P(HO),{c:[0,-.08,0],R:[-1,1,0]})],[66,P(RI),'x'],[82,P(RI)],[96,P(KN)],[117,P(KN)]],t,V0);if(t>40&&t<60)Z=plus(Z,{R:[.25*sin(t*2.1),.2*sin(t*1.7),0]});return Z},
   fx:[[10,L=>{ton('h0s');staub(stelle(L,10),10,1.4)}],
    [20,L=>{const b=brust(L,32);ton('block');ton('heavy');beben(8);stern(b[0],b[1],b[2],44,'#ffc24a',10);spane(b[0],b[1],b[2],18,[WS,'#ffc24a','#b01818'],4.4);ring({X:b[0],y:L.b.z,Z:b[2]},70,'#ffc24a',16)}],
    [42,L=>{ton('h0u');const o=stelle(L,42);stern(o.X,o.y+66,o.Z,26,'#ffe9a0',10);ring(o,44,'#ffc24a')}],
    [46,L=>decke(2,...boss(L,1.4),{r:58,g:10,l:24,aus:8,c:'#ffc24a',c2:'#5a1410'})],[60,()=>ton('swing')],
    [66,L=>{ton('storm');knall(L,'#ffc24a','#b01818',{f:[WS,'#ffc24a','#ff5a3a'],v:16,st:96});const b=boss(L);for(let i=0;i<10;i++){const a=i/10*TAU+rn(-.1,.1),r=rn(50,62),x=b[0]+cos(a)*r,z=b[2]+sin(a)*r,s=rn(.6,1);M.zacke.lass(x,b[1]-20,z,{l:48,a:-a,n:-.3,s,c:STEIN(),je(q,u){q.y=b[1]-24*s+24*s*Math.min(1,q.t/5)*(u>.7?1-(u-.7)/.3:1)}})}}],
    [94,L=>{const o=stelle(L,94);ton('block');staub(o,6,1);ring(o,26,'#ffc24a',12)}]],
   bild(L,o){const t=L.t,b=boss(L);if(t>45&&t<106){const u=st(t,45,54)*(1-st(t,98,106)),y=t<66?fall(t):-6;schwert.zeig(b[0],b[1]+y+(1-u)*(t<66?60:0),b[2],{a:Math.atan2(L.R[1],L.R[0]),n:.03*sin(t*.4)*(t<60?1:0),s:Math.max(.01,1.15*u),c:t>66&&t<70?WS:'#ffffff'})}
    if(!einmal(L,'f'))return;if(t>46&&t<66)for(let i=0;i<3;i++){const a=rn(0,TAU),r=rn(6,24);ball(b[0]+cos(a)*r,b[1]+fall(t)+rn(20,110),b[2]+sin(a)*r,rn(1.4,3),i?'#ffd060':WS,{vy:t>60?3:.5,l:16})}
    if(t>98&&t<106)for(let i=0;i<4;i++)ball(b[0]+rn(-10,10),b[1]+rn(10,110),b[2]+rn(-8,8),rn(1.6,3),'#ffe9a0',{vy:1.4,l:22})}}}

 // ============================================================ 2 VORGATH: wirbelt als roter Kreisel einmal um den Boss, springt hoch und spaltet ihn samt Boden mit der Axt
 {const DU={H:[-1,-5,0],y:[.5,.24,0],c:[.4,.2,0],n:[-.4,.1,0],R:[2,-2,12],L:[8,-4,3],W:[-.7,.1,.7],E:[.5,0,.7],A:[-5,0,6.4,0],B:[5,0,-6,0],s:[.9,0,0]},
   WI={H:[0,-2.6,0],y:[0,.12,0],c:[.2,.08,0],n:[0,.1,0],R:[12,3,8],L:[-2,3,-13],W:[.7,.05,.7],E:[.7,0,-.7],A:[-6,0,6.4,.3],B:[6,0,-6,.2],s:[1,0,0]},
   AB={H:[0,2,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.2,0],R:[4,12,6],L:[2,10,-4],W:[-.5,.86,0],E:[.86,.5,0],A:[-7,2,6,.9],B:[3,5,-6,.2],s:[1.12,0,0]},
   HO={H:[-1.6,2,0],y:[0,-.3,0],c:[0,-.4,0],n:[0,.3,0],R:[-2,14,3],L:[-2,11.6,-3],W:[-.98,.1,0],E:[0,1,0],A:[-6,4,6,.9],B:[2,7,-6,.1],s:[1.12,0,0]},
   LA={H:[4.4,-6.4,0],y:[0,.44,0],c:[0,.36,0],n:[0,-.3,0],R:[12.4,-2,1.6],L:[7,-3,-4],W:[.92,-.36,0],E:[-.36,-.92,0],A:[-8,0,7.4,.5],B:[8,0,-7,0],s:[.8,0,0]},
   HL={H:[2,-3.6,0],y:[0,.34,0],c:[0,.3,0],n:[0,.1,0],R:[5,-5,11],L:[5,-5,-11],W:[.2,.8,.6],E:[.9,0,-.3],A:[-4,0,7,0],B:[4,0,-7,0],s:[.92,0,0]},
   BR={H:[-1,.8,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,-.44,0],R:[0,5,15],L:[0,5,-15],W:[.1,.8,.6],E:[.9,0,-.2],A:[-2,0,7.8,0],B:[3,0,-7.6,0],s:[1.12,0,0]};
  const weg=[[0,92,26,0],[11,96,26,0]];for(let i=0;i<=16;i++){const a=.3+i/16*TAU*1.02,r=1-.12*sin(i/16*PI);weg.push([13+i*2,cos(a)*86*r,sin(a)*72*r,0,'l'])}weg.push([49,76,22,0],[58,58,20,58,'a'],[60,56,20,58],[66,54,22,0,'x'],[117,62,24,0]);
  const GL=['#ffd060','#ff5a2a','#a01e1e'];
  HELD[2]={H:66,E:117,hiebe:[18,26,34,42,66],kx:16,zoom:.84,kh:t=>26*st(t,48,58)*(1-st(t,62,69)),weg,
   dreh:t=>0,
   pose({t,P,I,S}){if(t>10&&t<50){S.bwR=-TAU*5*(t<16?.1*st(t,10,16):.1+.9*(t-16)/33);if(t>=49.5)S.bwR=0}
    const l=P(LA);let Z=bahn([[0,I],[7,P(DU)],[11,P(DU)],[16,P(WI)],[44,P(WI)],[50,P(AB)],[59,P(HO)],[66,l,'x'],[78,plus(l,{s:[.12,0,0]})],[84,P(HL)],[91,P(BR)],[117,P(BR)]],t,V0);if(t>90)Z=plus(Z,{n:[.1*sin(t*1.5),0,0],s:[.02*sin(t*1.2),0,0]});return Z},
   fx:[[8,()=>ton('h2s')],[14,L=>staub(stelle(L,14),10,1.4)],
    ...[18,26,34,42].map((t,i)=>[t,L=>{const b=brust(L,28+i*5),o=stelle(L,t);ton('swing');ton('h2h');beben(4);stern((b[0]*2+o.X)/3,b[1],(b[2]*2+o.Z)/3,32,'#ff5a2a',9);spane(b[0],b[1],b[2],12,GL,4.2);bogen(1,b[0],b[1],b[2],{w:PI,r0:52,r1:84,l:12,c:'#ff5a2a',c2:'#ffd060'})}]),
    [50,L=>{const o=stelle(L,50);ton('jump');staub(o,12,1.6);ring(o,44,'#ffb060')}],[60,()=>ton('swing')],
    [66,L=>{ton('storm');knall(L,'#ff6a2a','#a01e1e',{f:GL,v:17});const b=boss(L),R=L.R,s=L.seite;decke(0,b[0],b[1]+1.3,b[2],{r:70,g:5,l:52,aus:24,c:'#ff6a2a',c2:'#2a0c08'});
     for(let i=0;i<16;i++){const q=(i>>1)*17-40,z=(i%2?1:-1)*rn(13,18),x=b[0]-R[0]*s*q+L.T[0]*z,w=b[2]-R[1]*s*q+L.T[1]*z,g=rn(.7,1.2)*(1-.05*(i>>1)),d=(i>>1)*.8;M.zacke.lass(x,b[1]-30,w,{l:54,a:Math.atan2(L.T[1]*z,L.T[0]*z),n:-.5,s:g,c:i%3?STEIN():'#a04a34',je(k,u){k.y=b[1]-26*g+26*g*klemm((k.t-d)/4,0,1)*(u>.72?1-(u-.72)/.28:1)}})}
     for(let i=0;i<2;i++)M.schnitt.lass(b[0],b[1]+50,b[2],{l:16,a:Math.atan2(R[1],R[0]),n:PI/2+(i?.16:-.1),s:[10,4,4],c:i?WS:'#ff8a4a',je(k,u){k.s=[40+60*Math.min(1,u*3),5*(1-u),5*(1-u)]}})}],
    [90,L=>{const o=stelle(L,90);ton('h2u');ring(o,70,'#ff7a30',20);beben(5)}],[99,L=>ring(stelle(L,99),64,'#ff7a30',18)],[107,L=>ring(stelle(L,107),58,'#ffd060',18)]],
   bild(L,o){const t=L.t;if(!einmal(L,'f'))return;if(t>14&&t<48){const a=t*1.02;for(let i=0;i<3;i++){const w=a+i*2.1,r=rn(18,30);ball(o.X+cos(w)*r,o.y+rn(4,44),o.Z+sin(w)*r,rn(2,4.4),GL[i],{vx:-sin(w)*1.6,vz:cos(w)*1.6,vy:.5,l:14})}if(t%2<1)staub(o,2,1);if(t%4<1)bogen(1,o.X,o.y+24,o.Z,{w:PI,r0:20,r1:36,l:9,c:'#ff5a2a',c2:'#ffd060'})}
    if(t>50)for(let i=0;i<2;i++)ball(o.X+rn(-12,12),o.y+rn(6,50),o.Z+rn(-12,12),rn(1.4,2.8),i?'#ff5a2a':'#ffb050',{vy:1.4,l:14})}}}

 // ============================================================ 4 ULRIC: sein Speer friert den Boss ein, er springt hinterher und zerschlaegt das Eis mit dem Schild. Dann heult er
 {const speer=modell(()=>{const H=H3N.W;H.orte([0,0,0],[[0,-1,0],[1,0,0],[0,0,1]],()=>{H.GL=0;H.dreh([[-26,1.2],[13,1.3]],{c:'#7a5234',n:6});H.GL=1;H.dreh([[12,2],[15,3.6,1.2],[27,.05]],{c:'#dff4ff',n:4});H.GL=2;H.dreh([[8,.2],[14,4.6,4.6],[30,.05]],{c:'#8fd8ff',n:5})})},3,{rand:.6}),eis=modell(()=>{const H=H3N.W;H.GL=2;H.dreh([[-.1,.2,.19],[.4,.17,.16,.02],[.8,.09,.08,.05],[1,.01,.01,.08]],{c:WS,n:5,sh:[.62,1.05]})},64,{rand:.022,schatten:false}),
   DU={H:[-3.4,-3,0],y:[-.7,-.06,0],c:[-.6,-.1,0],n:[.9,.04,0],R:[-9,8,9],L:[12,5,-5],W:[1,.1,0],E:[0,0,1],N:[.9,.2,-.3],A:[-8,0,5.6,.1],B:[5,0,-5,-.2],s:[.98,0,0]},
   WU={H:[5,-3.4,0],y:[.5,.3,0],c:[.6,.3,0],n:[-.7,-.3,0],R:[14,3,0],L:[-5,0,-10],W:[1,0,0],E:[0,0,1],N:[.3,.1,-1],A:[-9,0,5.6,.9],B:[8.6,0,-5,0],s:[1.05,0,0]},
   SP={H:[0,1.4,0],y:[-.2,-.1,0],c:[-.2,-.24,0],n:[.2,-.2,0],R:[-4,3,12],L:[3,15,-5],W:[.1,1,.1],E:[1,0,0],N:[.5,.86,0],A:[-7,3,5.4,1],B:[3,6,-5,.2],s:[1.12,0,0]},
   SS={H:[5,-6.4,0],y:[-.2,.5,0],c:[-.2,.4,0],n:[.3,-.3,0],R:[-7,-1,10],L:[13.6,-3,-2],W:[.1,1,.1],E:[1,0,0],N:[.8,-.6,0],A:[-9,0,6,.6],B:[8,0,-5.6,0],s:[.82,0,0]},
   VO={H:[.4,-4,0],y:[0,.34,0],c:[0,.24,0],n:[0,.24,0],R:[6,-1,9.6],L:[2,-7,-10],W:[0,1,.04],E:[1,0,0],N:[.8,.1,-.6],A:[-2.6,0,5.8,0],B:[3,0,-5.4,0],s:[.94,0,0]},
   HE={H:[0,.6,0],y:[0,-.14,0],c:[0,-.28,0],n:[0,-.74,0],R:[3,8,10],L:[-2,-4,-13],W:[-.05,1,.05],E:[1,0,0],N:[.4,.2,-.9],A:[-1.6,0,5.8,0],B:[2,0,-5.6,0],s:[1.09,0,0]},EIS=['#ffffff','#bfe8ff','#7cc4f4'],S9=[];
  for(let i=0;i<17;i++){const a=i/17*TAU+(i%3)*.12,k=i%2;S9.push([a,k?30:46,(k?96:58)*(.8+.2*sin(i*2.4)),(k?.16:.34),EIS[i%3]])}
  HELD[4]={H:68,E:117,hiebe:[29,68],kx:18,zoom:.86,kh:t=>18*st(t,46,56)*(1-st(t,63,70)),
   weg:[[0,104,24,0],[10,110,24,0],[22,104,24,0],[47,104,24,0],[59,64,20,48,'a'],[62,60,20,50],[68,54,22,0,'x'],[117,64,24,0]],
   pose({t,P,I,S}){S.da=t<21.5?1:t<86?0:st(t,86,90);let Z=bahn([[0,I],[8,P(DU)],[17,plus(P(DU),{R:[-1,1,0]})],[22,P(WU),'x'],[34,P(WU)],[46,P(VO)],[52,P(SP)],[62,P(SP)],[68,P(SS),'x'],[80,plus(P(SS),{s:[.1,0,0]})],[88,P(VO)],[96,P(HE)],[117,P(HE)]],t,V0);if(t>95)Z=plus(Z,{n:[0,0,.08*sin(t*.2)],s:[.012*sin(t*1.1),0,0]});return Z},
   fx:[[12,()=>ton('h4s')],[22,L=>{const o=stelle(L,22);ton('swing');staub(o,8,1.2,'#e8f8ff')}],
    [29,L=>{const b=brust(L,36);ton('h4u');beben(7);stern(b[0],b[1],b[2],44,'#8fd8ff',11);spane(b[0],b[1],b[2],16,EIS,4);decke(4,...boss(L,1.5),{r:88,g:14,l:44,aus:10,c:'#bfe8ff',c2:'#4a90d0'});ring({X:b[0],y:L.b.z,Z:b[2]},96,'#8fd8ff',20)}],
    [48,L=>{const o=stelle(L,48);ton('jump');staub(o,10,1.4)}],
    [68,L=>{ton('storm');ton('block');knall(L,'#8fd8ff','#2d6aa8',{f:EIS,stein:'#9fd6f8',v:15});const b=boss(L);for(const[a,r,h,,c]of S9)for(let i=0;i<2;i++){const v=rn(2,4.6);eis.lass(b[0]+cos(a)*r*.7,b[1]+h*(.2+.4*i),b[2]+sin(a)*r*.7,{l:40,a:rn(0,TAU),n:rn(0,TAU),s:h*rn(.24,.42),c,vx:cos(a)*v,vz:sin(a)*v,vy:rn(2,5),schwer:.24,je(q,u){q.n+=.16;q.s*=u>.6?.9:1}})}}],
    [86,L=>{const o=stelle(L,86);ton('block');stern(o.X,o.y+34,o.Z,18,'#bfe8ff',8)}],[96,()=>ton('h4v')]],
   bild(L,o){const t=L.t,b=brust(L,36),h=welt(L,94,24,30);if(t>21.5&&t<68){const u=klemm((t-21.5)/7.5,0,1),x=h.X+(b[0]-h.X)*u*.8,z=h.Z+(b[2]-h.Z)*u*.8;speer.zeig(x,h.y+(b[1]-h.y)*u+6*sin(u*PI),z,{a:Math.atan2(b[2]-h.Z,b[0]-h.X),n:u<1?.24-.48*u:-.1,s:1.3})}
    if(t>29&&t<68){const q=boss(L);S9.forEach(([a,r,g,n,c],i)=>{const u=klemm((t-29-(i%5)*1.6)/7,0,1),k=1-(1-u)*(1-u);if(u>0)eis.zeig(q[0]+cos(a)*r,q[1]-4,q[2]+sin(a)*r,{a,n,s:[g*1.15*k,g*k,g*1.15*k],c})})}
    if(!einmal(L,'f'))return;if(t>22&&t<29)for(let i=0;i<3;i++){const u=(t-21.5)/7.5*.8;ball(h.X+(b[0]-h.X)*u+rn(-4,4),h.y+(b[1]-h.y)*u+rn(-3,5),h.Z+(b[2]-h.Z)*u+rn(-4,4),rn(2,4),EIS[i],{l:18})}
    if(t>32&&t<66)ball(b[0]+rn(-50,50),L.b.z+rn(4,80),b[2]+rn(-40,40),rn(1.2,2.6),WS,{vy:-.3,l:24});if(t>97&&t%5<1)ball(o.X+rn(-3,3),o.y+58,o.Z+rn(-3,3),3,'#e4f6ff',{vy:.9,l:28})}}}

 // ============================================================ 5 MALACHAR: versinkt im Boden, waechst hinter dem Boss als riesiger Schnitter empor und erntet seine Seele
 {const SI={H:[0,-2,0],y:[0,.2,0],c:[0,.3,0],n:[0,.34,0],R:[7,-3,8],L:[8,-4,-6],W:[.05,1,.1],E:[.5,0,.86],s:[.96,0,0]},
   HO={H:[0,1,0],y:[.5,-.1,0],c:[.6,-.16,0],n:[-.7,.3,0],R:[2,12,12],L:[8,8,8],W:[-.5,.8,.4],E:[.7,.5,.5],A:[-2,4,2.4,1],B:[-4,3,-2.4,1.2],s:[1.06,0,0]},
   DR={H:[2,-1,0],y:[-.6,.3,0],c:[-.8,.26,0],n:[.8,.1,0],R:[8,-2,-6],L:[1,0,-12],W:[.5,-.1,-.86],E:[-.8,-.2,-.5],A:[-3,3,2.4,1],B:[-5,3,-2.4,1.3],s:[1,0,0]},
   EM={H:[0,1,0],y:[-.3,-.06,0],c:[-.3,-.1,0],n:[.3,.1,0],R:[1,2,13],L:[12.6,4,-3],W:[0,1,.16],E:[.5,0,.86],A:[-2,4,2.4,1.1],B:[-4,3,-2.4,1.3],s:[1,0,3]},GR=['#8affa0','#3ddc84','#1c5a38'];
  const da=t=>t<18?1:t<24?0:t<92?1-st(t,86,92):st(t,93,99);
  HELD[5]={H:68,E:117,hiebe:[68],kx:18,zoom:.76,kh:t=>30*st(t,20,40)*(1-st(t,80,94)),
   weg:[[0,92,26,0],[6,92,26,0],[18,92,26,-58,'x'],[18.5,52,-34,-140],[23,52,-34,-140],[44,52,-34,20,'a'],[84,46,-34,24],[92,46,-34,-60,'x'],[92.5,90,26,-20],[100,90,26,4,'a'],[117,90,26,4]],
   gr:t=>t>18.2&&t<92.4?2.3:1,al:da,dreh:(t,L)=>t>18.2&&t<92.4?KAM(L):0,
   pose({t,P,I,S}){S.frei=1;S.weit=t>20&&t<92?.3:0;S.fz=t>76?2:t>20?1.6:1;const b=sin(t*.09);let Z=t<18.4?bahn([[0,I],[6,P(SI)],[18,P(SI)]],t,V0):t<92.4?bahn([[18,P(SI)],[34,P(SI)],[50,P(HO)],[63,plus(P(HO),{y:[.16,0,0],c:[.14,-.06,0],R:[-1,1,1]})],[68,P(DR),'x'],[80,plus(P(DR),{y:[-.1,0,0]})],[92,P(SI)]],t,V0):bahn([[92,P(SI)],[102,P(EM)],[117,P(EM)]],t,V0);
    return plus(Z,{H:[0,1.2*b,0],A:[0,.8*b,0,0],B:[0,.8*sin(t*.09+1),0,0]})},
   fx:[[6,L=>{const o=stelle(L,6);ton('h5s');decke(1,o.X,o.y+1.3,o.Z,{r:34,g:8,l:34,aus:12,c:'#8affa0',c2:'#0c2a18'});ring(o,44,'#3ddc84',18)}],
    [22,L=>{const o=welt(L,50,-30,0);ton('charge');beben(5);decke(1,o.X,o.y+1.3,o.Z,{r:62,g:14,l:70,aus:16,c:'#8affa0',c2:'#0c2a18'})}],[40,()=>ton('lachen')],[63,()=>ton('swing')],
    [68,L=>{ton('h5u');ton('storm');knall(L,'#5af08a','#1c5a38',{f:GR,h:42,fels:0,v:14});const b=brust(L,46),a=Math.atan2(L.R[1],L.R[0]);for(let i=0;i<4;i++)M.schnitt.lass(b[0],b[1]-6+i*6,b[2]+8,{l:18+i*3,a:a+(i-1.5)*.05,n:.16-(i*.05),s:[30,4,4],c:i%2?WS:'#8affa0',je(q,u){q.s=[60+110*Math.min(1,u*4),(5-i*.7)*(1-u*u),(5-i*.7)*(1-u*u)]}});
     bogen(1,b[0],b[1],b[2],{w:PI,r0:40,r1:150,l:20,c:'#8affa0',c2:WS})}],
    [93,L=>{const o=stelle(L,100);ton('magic');ring(o,40,'#3ddc84',18);staub(o,10,1.4,'#1c5a38')}]],
   bild(L,o){const t=L.t;if(!einmal(L,'f'))return;if(t<20)for(let i=0;i<3;i++)ball(o.X+rn(-14,14),Math.max(o.y,L.b.z)+rn(0,20),o.Z+rn(-10,10),rn(2.4,5),GR[i],{vy:.8,l:22});
    if(t>22&&t<92)for(let i=0;i<4;i++){const q=welt(L,48+rn(-50,50),-32+rn(-16,16),0);ball(q.X,q.y+rn(0,8),q.Z,rn(4,9),i%2?'#16301f':'#2a7a4a',{vy:rn(.6,1.8),l:26})}
    if(t>69&&t<108){const b=brust(L,40),z=t<92?welt(L,46,-34,110):welt(L,82,26,46),l=t<92?24:20;for(let i=0;i<2;i++){const x=b[0]+rn(-18,18),y=b[1]+rn(-20,24),w=b[2]+rn(-12,12);ball(x,y,w,rn(2.4,4.6),i?'#8affa0':'#e0ffe8',{vx:(z.X-x)/l,vy:(z.y-y)/l,vz:(z.Z-w)/l,d:1,l})}}}}}
})();
