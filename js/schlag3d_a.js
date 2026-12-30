// Fallen Thrones - LETZTER SCHLAG in 3D, Szenen (N41, Chat SCHLAG): 1 Brakk, 3 Kael, 15 Tova. Aufbau einer Szene: Kopf von schlag3d.js
// =====================================================================================
if(typeof SCHLAG3D!=='undefined'&&SCHLAG3D.geht())(()=>{
 const{HELD,stelle,welt,brust,ton,beben,M,WS,KAM}=SCHLAG3D,{st,klemm}=SCHLAG,{ball,spane,brocken,bogen,stern,decke,rn,kn,ERDE,STEIN}=FX3.W,{bahn,plus,huegel}=BWG,mi=H3N.W.mi,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos;
 const neu=(L,k)=>{const n='_'+k;if(L[n]===L.n)return false;L[n]=L.n;return true};   // je Schritt nur einmal, auch wenn oefter gemalt wird
 const staub=(X,y,Z,n,v,c)=>FX3.staub(X,y,Z,n,c||ERDE(),v);

 // ============================================================ 1 BRAKK: springt, waechst zum Riesen und schlaegt den Boss mit dem Hammer in den Boden
 {const TI={H:[-3,-5,0],y:[-.2,.34,0],c:[-.1,.22,0],n:[0,-.2,0],R:[2,-4,9],L:[4,-6,0],W:[-.9,-.1,.3],E:[0,-1,0],A:[-6,0,7.4,.2],B:[4,0,-7,0],s:[.8,0,0]},
   AB={H:[1,2,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.2,0],R:[6,10,5],L:[3,8,-3],W:[-.5,.86,0],E:[.86,.5,0],A:[-7,1,6,.9],B:[2,5,-6.4,.3],s:[1.18,0,0]},
   HO={H:[-1,2,0],y:[-.05,-.3,0],c:[0,-.42,0],n:[0,.34,0],R:[-1,14.4,3],L:[-1,11.6,-3],W:[-.98,.05,0],E:[0,1,0],A:[-6,4,6.4,.9],B:[2,7,-6.4,.2],s:[1.12,0,0]},
   FS={H:[0,1,0],y:[0,.34,0],c:[0,.34,0],n:[0,-.1,0],R:[10,8,2],L:[8,6,-4],W:[.5,.85,0],E:[.85,-.5,0],A:[-3,4,6.6,.6],B:[2,5,-6.6,.4],s:[1.08,0,0]},
   LA={H:[3.6,-6.4,0],y:[0,.42,0],c:[0,.36,0],n:[0,-.24,0],R:[12,-1,1.6],L:[6,-4,-6],W:[.86,-.2,0],E:[.2,.86,0],A:[-7,0,8.4,.4],B:[7,0,-8,0],s:[.78,0,0]},
   SI={H:[0,1,0],y:[-.2,-.12,0],c:[-.1,-.18,0],n:[.1,-.3,0],R:[2,19,9],L:[7,-2,-12],W:[.1,.98,.1],E:[1,0,0],A:[-3,0,8,0],B:[4,0,-7.4,0],s:[1.05,0,0]};
  const riese=t=>1+1.05*st(t,24,46)-1.05*st(t,82,94);
  HELD[1]={H:64,E:116,hiebe:[64],kx:24,zoom:.8,kh:t=>30*st(t,14,34)*(1-st(t,60,70)),gr:riese,
   weg:[[0,84,30,0],[15,84,30,0],[40,72,26,46,'a'],[57,66,24,52],[64,60,20,0,'x'],[116,70,24,0]],
   pose(X){const{t,P,I}=X,l=P(LA);let Z=bahn([[0,I],[7,P(TI)],[14,P(TI)],[20,P(AB)],[40,P(HO)],[57,plus(P(HO),{c:[0,-.1,0],R:[-1,1,0]})],[61,P(FS)],[64,l,'x'],[82,plus(l,{s:[.1,0,0]})],[96,P(SI)],[116,P(SI)]],t,[1,.5,.3,0,0,0]);
    if(t>64&&t<80)Z=plus(Z,{s:[.1*sin((t-64)*.7)*(1-(t-64)/16),0,0]});if(t>94)Z=plus(Z,{R:[0,1.4*Math.max(0,sin((t-94)*.4)),0]});return Z},
   fx:[[14,L=>{const o=stelle(L,14);ton('jump');staub(o.X,o.y,o.Z,14,1.6);bogen(1,o.X,o.y+1.6,o.Z,{w:PI,r0:6,r1:46,l:16,c:'#ffe0a0'});brocken(o.X,o.y+3,o.Z,6,STEIN(),2);beben(4)}],
    [28,()=>ton('charge')],[57,()=>ton('swing')],
    [64,L=>{const b=L.b,X=b.x,Z=b.y*1.25,y=b.z;ton('storm');beben(16);stern(X,y+24,Z,70,'#ffb040',14);stern(X,y+24,Z,40,WS,10);
     for(const[r,l,c]of[[150,30,'#ffb060'],[112,22,WS],[190,40,'#c8904a']])bogen(1,X,y+1.8,Z,{w:PI,r0:12,r1:r,l,c,c2:WS});bogen(2,X,y,Z,{l:30,w:PI,r0:30,r1:52,h:0,st:86,c:'#ffd090'});
     decke(3,X,y+1,Z,{r:96,g:4,l:70,aus:30,c:'#4a3626',c2:'#1a100a'});decke(0,X,y+1.3,Z,{r:58,g:5,l:52,aus:24,c:'#ff9a40',c2:'#2a1410'});
     brocken(X,y+6,Z,18,STEIN(),4.4);spane(X,y+14,Z,26,['#fff4c0','#ffb020','#ff6a20'],5.4,{h:1.1,s:1.4});staub(X,y,Z,26,2.6);
     for(let i=0;i<14;i++){const a=i/14*TAU+rn(-.1,.1),r=rn(50,64)+(i%2)*26,x=X+cos(a)*r,z=Z+sin(a)*r,s=rn(.6,1)+(i%2)*.3;M.zacke.lass(x,y-20,z,{l:64,a:-a,n:-.34,s,c:i%2?STEIN():'#c8b8a0',y0:y,je(q,u){q.y=q.y0-24*s+24*s*Math.min(1,q.t/5)*(u>.7?1-(u-.7)/.3:1)}})}}],
    [70,L=>beben(6)],[96,()=>ton('lachen')]],
   bild(L,o){const t=L.t;if(!neu(L,'f'))return;if(t>24&&t<62)for(let i=0;i<3;i++){const a=rn(0,TAU),r=rn(20,40)*o.g;ball(o.X+cos(a)*r,o.y+rn(0,50),o.Z+sin(a)*r,rn(1.4,3),i?'#ffb040':'#fff0b0',{vx:-cos(a)*1.6,vz:-sin(a)*1.6,vy:1.4,l:16})}
    if(t>58&&t<64)for(let i=0;i<4;i++)ball(o.X+rn(-14,14),o.y+rn(20,90),o.Z+rn(-14,14),rn(3,6),i%2?'#ffd890':'#ff9a40',{vy:2,l:14})}}}

 // ============================================================ 3 KAEL: verschwindet, fuenf Schnitte aus dem Nichts, steckt die Klinge ein. Erst dann platzt der Boss
 {const DU={H:[-1,-6.4,0],y:[-.5,.4,0],c:[-.3,.24,0],n:[.3,-.2,0],R:[-6,1,9],L:[8,-2,-4],W:[-.7,-.3,.6],E:[-.6,.6,.2],N:[.3,.4,1],A:[-8,0,5,.3],B:[6,0,-4.4,0],s:[.84,0,0]},
   F1={H:[4,1.4,0],y:[.6,.95,.2],c:[.5,.2,0],n:[-.3,-.7,0],R:[11,2,-1],L:[-7,0,-8],W:[.8,.1,-.6],E:[.4,0,-1],N:[-.8,-.1,-.5],A:[-11,5,3,1.2],B:[-5,7,-3.4,.9],s:[1.14,0,0]},
   F2={H:[4,1.4,0],y:[-.6,.95,-.2],c:[-.5,.2,0],n:[.3,-.7,0],R:[-7,0,8],L:[11,2,1],W:[-.8,-.1,.5],E:[-.4,.6,0],N:[.8,.1,.6],A:[-5,7,3.4,.9],B:[-11,5,-3,1.2],s:[1.14,0,0]},
   KN={H:[1,-8.6,0],y:[0,.34,0],c:[.1,.3,0],n:[0,-.1,0],R:[9,3,8],L:[-3,-5,-6],W:[-.3,.3,.9],E:[.6,.6,0],N:[-.8,-.3,.4],A:[-8,0,4.6,1],B:[7,0,-4.6,0],s:[.9,0,0]},
   ST={H:[0,-8.4,0],y:[0,.24,0],c:[0,.2,0],n:[0,.2,0],R:[-1,-4,5],L:[-3,-5,-5],W:[-.9,-.3,.2],E:[0,1,0],N:[-.9,-.3,-.2],A:[-8,0,4.6,1],B:[7,0,-4.6,0],s:[.88,0,0]},
   AU={H:[0,-.6,0],y:[-.3,-.02,0],c:[-.1,-.04,0],n:[-.5,-.05,0],R:[-1,-6,7],L:[-1,-6,-7],W:[-.8,-.5,.2],E:[0,1,0],N:[-.8,-.5,-.2],A:[-2,0,4,0],B:[2.4,0,-3.6,0]};
  // Schnitte: [Takt, von seitlich, vorn, hoch, nach seitlich, vorn, hoch]
  const Z5=[[13,96,24,8,-78,-8,52],[21,-84,30,70,80,10,22],[29,70,-10,112,-50,36,10],[36,-90,14,20,92,22,64],[43,8,40,140,-14,26,4]],D=6,weg=[[0,96,24,0],[8,96,24,0]];
  for(const[t,a,b,c,d,e,f]of Z5)weg.push([t-.01,a,b,c],[t+D,d,e,f,'a']);weg.push([51,-66,30,16],[56,-74,30,0,'x'],[118,-74,30,0]);
  const LILA=['#ffffff','#e0b8ff','#a04aff'],in5=t=>Z5.find(z=>t>=z[0]&&t<z[0]+D);
  HELD[3]={H:76,E:118,hiebe:[...Z5.map(z=>z[0]+2),76],kx:-10,zoom:1,kh:t=>14*huegel(t,10,54),weg,
   dreh:t=>{const z=in5(t);return z?z[4]<z[1]?0:PI:t>=49?PI:0},al:t=>t<8?1:t<11?1-(t-8)/3:t<49?in5(t)?1:0:1,
   pose(X){const{t,P,I}=X,z=in5(t);if(t<12)return bahn([[0,I],[5,P(DU)],[12,P(DU)]],t);if(z)return P(Z5.indexOf(z)%2?F2:F1);if(t<50)return P(F1);X.S.wurf=0;
    return bahn([[50,P(F2)],[56,P(KN)],[63,P(KN)],[73,plus(P(ST),{R:[2.6,2,0]})],[76,P(ST),'x'],[90,P(ST)],[104,P(AU)],[118,P(AU)]],t,[1,.5,.3,0,0,0])},
   fx:[[8,L=>{const o=stelle(L,8);ton('dash');for(let i=0;i<14;i++)ball(o.X+rn(-10,10),o.y+rn(2,44),o.Z+rn(-10,10),rn(4,8),i%2?'#3a2458':'#7a3ac8',{vy:.8,l:26});stern(o.X,o.y+24,o.Z,26,'#c080ff',8)}],
    ...Z5.map((z,i)=>[z[0]+2,L=>{ton('swing');beben(3);const b=brust(L,42),v=welt(L,z[1],z[2],z[3]+22),n=welt(L,z[4],z[5],z[6]+22),dx=n.X-v.X,dy=n.y-v.y,dz=n.Z-v.Z,l=Math.hypot(dx,dz),X=(v.X+n.X)/2,Z=(v.Z+n.Z)/2,y=(v.y+n.y)/2,ln=Math.hypot(l,dy)*.62;
     stern(b[0],b[1],b[2],38,'#d8a0ff',9);stern(b[0],b[1],b[2],20,WS,7);spane(b[0],b[1],b[2],12,LILA,4.4,{a:Math.atan2(dz,dx),w:.5,h:.5,s:1.3});
     M.schnitt.lass(X,y,Z,{l:Math.round(76-z[0]),a:Math.atan2(dz,dx),n:Math.atan2(dy,l),s:[ln,3,3],c:WS,je(q,u){const k=q.t<4?1.9-q.t*.2:.9+.2*sin(q.t*.5);q.s=[ln,1.7*k,1.7*k];q.c=q.t<5?WS:'#c890ff'}})}]),
    [56,L=>{const o=stelle(L,56);ton('block');staub(o.X,o.y,o.Z,8,1.1);bogen(1,o.X,o.y+1.4,o.Z,{w:PI,r0:4,r1:28,l:12,c:'#d8b0ff'})}],
    [70,L=>{const o=stelle(L,70);ton('block');stern(o.X,o.y+26,o.Z,22,WS,8);spane(o.X,o.y+26,o.Z,6,LILA,2)}],
    [76,L=>{const b=brust(L,42);ton('finalhit');beben(12);stern(b[0],b[1],b[2],76,'#b060ff',14);stern(b[0],b[1],b[2],44,WS,11);spane(b[0],b[1],b[2],40,LILA,6.4,{h:1,s:1.6});
     for(let i=0;i<7;i++){const a=i/7*PI+.2,n=rn(-.9,.9);M.schnitt.lass(b[0],b[1],b[2],{l:15,a,n,s:[4,3,3],c:i%2?WS:'#d8a0ff',je(q,u){q.s=[24+150*Math.min(1,u*2.4),3.4*(1-u),3.4*(1-u)]}})}
     for(const[r,l]of[[130,24],[90,16]])bogen(1,b[0],L.b.z+1.8,b[2],{w:PI,r0:10,r1:r,l,c:'#b060ff',c2:WS});decke(2,b[0],L.b.z+1.2,b[2],{r:62,g:6,l:46,aus:20,c:'#a04aff',c2:'#140a24'})}]],
   bild(L,o){const t=L.t,z=in5(t);if(z)for(let i=1;i<4;i++){const q=stelle(L,Math.max(z[0],t-i*1.1));if(!DOPP[i])DOPP[i]={};Object.assign(DOPP[i],o.p,{slot:o.p.slot+60+i*10,inv:0});if(FX3.W.q||i===1)o.h0(DOPP[i],q.X,q.y,q.Z,o.a,.5-i*.12,o.g)}
    if(!neu(L,'f'))return;if(z)for(let i=0;i<3;i++)ball(o.X+rn(-5,5),o.y+rn(10,36),o.Z+rn(-5,5),rn(2.4,5),i%2?'#3a2458':'#9a50f0',{vy:.3,l:18});if(t>98&&t%3<1)ball(o.X+rn(-9,9),o.y+2,o.Z+rn(-9,9),rn(1.4,2.6),'#7a3ac8',{vy:.9,l:26})}};
  const DOPP=[]}

 // ============================================================ 15 TOVA: rollt als Kugel los, prallt vom Boss ab hoch in den Himmel und kommt mit dem Bauch zurueck
 {const DU={H:[-3,-5.4,0],y:[0,.2,0],c:[0,.12,0],n:[0,-.2,0],R:[6,-5,10],L:[6,-5,-10],A:[-5,0,6.6,0],B:[1,0,-6.6,0],s:[.84,0,0]},
   KU={H:[0,-4,0],y:[0,.9,0],c:[0,.6,0],n:[0,.6,0],R:[9,-6,6],L:[9,-6,-6],A:[6,7,5.4,-.4],B:[6,7,-5.4,-.4],s:[.92,0,0]},
   FL={H:[0,1,0],y:[0,-.1,0],c:[0,-.16,0],n:[0,-.6,0],R:[3,9,15],L:[3,9,-15],A:[-2,3,11,.3],B:[-2,3,-11,.3],s:[1.06,0,0]},
   PL={H:[0,-2,0],y:[0,0,0],c:[0,-.06,0],n:[0,-.5,0],R:[4,7,17],L:[4,7,-17],A:[-2,1,12,.2],B:[-2,1,-12,.2],s:[.74,0,0]},
   SZ={H:[-2,-9.4,0],y:[0,-.16,0],c:[0,-.02,0],n:[0,-.04,0],R:[7,-3,9],L:[7,-3,-9],A:[9,2,7.4,-1.1],B:[9,2,-7.4,-1.1],s:[.94,0,0]},
   WI={H:[-2,-8.8,0],y:[0,-.2,0],c:[0,-.12,0],n:[.2,-.16,.16],R:[3,16,9],L:[8,-3,-9],A:[9,2.4,7.4,-1.1],B:[9,2.4,-7.4,-1.1],s:[1,0,0]};
  const dick=t=>1-.12*st(t,10,14)+1.02*st(t,38,56)-.9*st(t,78,90),HP=19;
  HELD[15]={H:66,E:118,hiebe:[26,66],kx:14,zoom:.8,kh:t=>40*st(t,24,40)*(1-st(t,60,69)),gr:dick,
   weg:[[0,104,16,0],[10,108,16,0],[26,40,10,14,'x'],[44,34,16,84,'a'],[58,16,16,88],[66,6,18,26,'x'],[72,10,20,40,'a'],[82,58,26,0,'x'],[118,58,26,0]],
   dreh:(t,L)=>t>=84?.72*KAM(L)*st(t,84,92):0,
   pose(X){const{t,P,I,S,O}=X;let Z;if(t<11)Z=bahn([[0,I],[4,plus(P(DU),{s:[.2,0,0]})],[10,P(DU)]],t);
    else if(t<48){Z=bahn([[11,P(DU)],[14,P(KU)],[42,P(KU)],[48,P(FL)]],t);const a=-(t<26?TAU*2.4*Math.pow((t-10)/16,1.5):TAU*2.4+TAU*3*st(t,26,48)),b=t<26?1:1,w=((a%TAU)-TAU)%TAU;Z=Z.slice();if(t<47){Z[O.s+1]+=w*b;Z[O.s+2]+=HP*(1-cos(w));S.bwX=S.dx=HP*sin(w)}}
    else{const u=st(t,50,57)*(1-st(t,72,80));Z=bahn([[48,P(FL)],[62,plus(P(FL),{R:[0,3,1],L:[0,3,-1],s:[.08,0,0]})],[66,P(PL),'x'],[71,plus(P(PL),{s:[.3,0,0]})],[79,P(DU)],[83,plus(P(SZ),{s:[-.14,0,0]}),'x'],[89,P(SZ)],[97,P(WI)],[118,P(WI)]],t,[1,.5,.3,0,0,0]).slice();if(u>0){Z[O.s+1]-=1.5*u;Z[O.s+2]+=10*u;S.bwX=S.dx=-10*u}
     if(t>92){const v=st(t,92,97);Z=plus(Z,{R:[0,0,3*sin((t-92)*.5)*v],n:[0,0,.1*sin((t-92)*.25)*v],H:[0,0,.7*sin((t-92)*.25)*v]})}}return Z},
   fx:[[4,()=>ton('s_ruf')],[11,L=>{const o=stelle(L,10);ton('dash');staub(o.X,o.y,o.Z,10,1.4)}],
    [26,L=>{const b=brust(L,26);ton('heavy');beben(6);stern(b[0],b[1],b[2],42,'#ffe08a',10);spane(b[0],b[1],b[2],14,['#fff4c0','#8af0c4','#ffd060'],4);bogen(1,b[0],L.b.z+1.6,b[2],{w:PI,r0:8,r1:64,l:16,c:'#ffe08a'})}],
    [32,()=>ton('jump')],[57,()=>ton('swing')],
    [66,L=>{const X=L.b.x,y=L.b.z,Z=L.b.y*1.25;ton('storm');beben(15);stern(X,y+26,Z,72,'#ffe08a',14);stern(X,y+26,Z,42,WS,10);for(const[r,l,c]of[[140,28,'#8af0c4'],[180,38,'#ffe08a'],[96,18,WS]])bogen(1,X,y+1.8,Z,{w:PI,r0:12,r1:r,l,c,c2:WS});
     bogen(2,X,y,Z,{l:28,w:PI,r0:34,r1:60,h:0,st:60,c:'#c8ffe2'});decke(3,X,y+1,Z,{r:84,g:4,l:64,aus:28,c:'#4a3626',c2:'#1a100a'});brocken(X,y+6,Z,14,STEIN(),3.8);staub(X,y,Z,30,2.8);spane(X,y+14,Z,22,['#fff4c0','#8af0c4','#ffd060'],5,{h:1.1,s:1.3});
     for(let i=0;i<4;i++){const a=.6+i*1.57;M.tatze.lass(X+cos(a)*92,y+3,Z+sin(a)*92,{l:46,a,s:.1,c:'#ffe9a0',je(q,u){q.s=1.5*Math.min(1,q.t/5)*(u>.7?(1-u)/.3:1)}})}}],
    [82,L=>{const o=stelle(L,82);ton('hit');beben(4);staub(o.X,o.y,o.Z,12,1.4)}],[96,()=>ton('perfect')]],
   bild(L,o){const t=L.t;if(!neu(L,'f'))return;if(t>12&&t<26){staub(o.X,o.y-10,o.Z,2,1.2);spane(o.X,o.y+4,o.Z,2,['#ffe0a0',WS],2)}
    if(t>26&&t<48)for(let i=0;i<2;i++)ball(o.X+rn(-6,6),o.y+rn(0,16),o.Z+rn(-6,6),rn(2.4,4.6),i?'#c8ffe2':'#ffe9a0',{vy:-.4,l:18});
    if(t>59&&t<66)for(let i=0;i<4;i++)ball(o.X+rn(-22,22),o.y+rn(20,70),o.Z+rn(-16,16),rn(3,6),i%2?WS:'#8af0c4',{vy:2.4,l:12})}}}
})();
