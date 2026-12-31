// Fallen Thrones - SURVIVAL: 3D-Effekte der starken Bosse (survival_boss2.js). Nur Bild. Werkzeug FX3.W wie effekte3d_magma.js
// =====================================================================================
// PROJ.a_mb...: Flaechen und Schlaege. SPUR: Effekte an der Figur je Haltung. Warnzeichen malt BILD flach auf den Boden, hier steht nur, was in die Hoehe geht.
(()=>{
 if(typeof FX3==='undefined'||!FX3||!FX3.W||typeof BOSS2==='undefined'||!BOSS2||typeof H3N==='undefined')return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm,W='#ffffff';
 const FEU=['#ffe070','#ffa030','#ff6a1c'],WAS=['#e8ffff','#8fe8ff','#3aa8e8'],BLI=['#ffffff','#fff6a0','#8ad8ff'],STA=['#ffffff','#ffd070','#c0c8d8'],SCH=['#d8f0f4','#a8ccd8'],RAU=['#8a7a90','#6a5c74'];
 const flamme=modell(()=>{H.GL=2;H.dreh([[-.6,.2],[.6,1.4],[2,1.6],[4,1],[6,.42],[8,.03]],{c:W,n:6,sh:[1,.86]})},190,{rand:.24,schatten:false}),
  tropfen=modell(()=>{H.GL=2;H.kug(0,0,0,1.7,1.7,1.7,W,{n:6,m:4})},130,{rand:.36,schatten:false}),
  // Wasserstrahl: Rohr laengs x von -1 bis 1, Dicke 1, gewunden
  rohr=modell(()=>{H.GL=2;const L=[],R=[];for(let i=0;i<=10;i++){L.push([-1+i*.2,0,0]);R.push(1+.12*(i%2))}H.rohr(L,R,W,8)},14,{rand:0,schatten:false}),
  zunge=modell(()=>{H.GL=2;H.dreh([[0,5.4],[6,4.6],[16,3.4],[26,1.8],[34,.05]],{c:W,n:7,sh:[1,.8]})},40,{rand:.5,schatten:false});
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},flug=(b,u)=>{b.s=b.s0*(1-u)};
 const lodern=(x,y,z,s,c,o)=>flamme.lass(x,y,z,Object.assign({l:rn(12,20),vy:rn(.5,1.1),c,s,s0:s,a:rn(0,TAU),n:rn(-.25,.25),je(b,u){const w=b.s0*(1-u*u);b.s=[w*(1-.4*u),w*(1+.5*u),w*(1-.4*u)]}},o));
 const spritz=(x,y,z,n,v,F,h=1)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU),w=v*rn(.4,1.1),s=rn(.7,1.8);tropfen.lass(x+cos(a)*3,y,z+sin(a)*3,{l:rn(20,34),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1.6,3.4)*h,schwer:.17,c:F[i%F.length],s,s0:s,je:flug})}};
 const dunst=(x,y,z,n,r,F)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU);ball(x+cos(a)*r*.5,y+rn(0,r*.2),z+sin(a)*r*.5,rn(.6,1)*r*.3,F[i%2],{vx:cos(a)*.7,vz:sin(a)*.7,vy:rn(.3,.8),l:rn(24,40)})}};
 const saeule=modell(()=>{H.GL=2;const L=[];for(let i=0;i<=7;i++)L.push([i&&i<7?(i%2?4.4:-4.4)+(i%3-1)*1.6:0,i*22,i&&i<7?(i%3-1)*4:0]);H.rohr(L,[2.6,2.4,2.2,2,1.8,1.7,1.6,1.6],W,5)},10,{rand:.5,schatten:false}),blitzer=(x,y,z)=>{for(const[c,w]of[['#8ad8ff',1.5],['#ffffff',.7]])saeule.lass(x,y,z,{l:11,a:rn(0,TAU),c,s:1,je(b,u){const q=w*(1-u);b.s=[q+.1,1,q+.1]}})};
 // Kranz aus Zungen: Wasser schiesst hoch oder Feuer
 const kranz=(x,y,z,R,n,F,h,o={})=>{n=kn(n);for(let i=0;i<n;i++){const a=i/n*TAU+rn(-.12,.12),s=rn(.7,1.1)*h;zunge.lass(x+cos(a)*R,y-2,z+sin(a)*R,{l:rn(20,30),vx:cos(a)*.5,vz:sin(a)*.5,vy:.5,c:F[i%3],a:-a,n:.35,s,s0:s,je(b,u){const e=Math.min(1,b.t/5),w=b.s0*(1-u);b.s=[w,b.s0*e*(1-u*u),w]},...o})}};
 // Schlag: art wie wucht() in survival_boss2.js
 const ART=[[WAS,'#8fe8ff','#2a6ab8',SCH],[WAS,'#c8f8ff','#2a8ad8',SCH],[BLI,'#fff6a0','#6ab0ff',SCH],[FEU,'#ffa030','#8a2c10',RAU],[FEU,'#ffd050','#c83c10',RAU],[STA,'#ffe0a0','#7a8298',RAU]];
 const schlag=(x,y,z,R,art)=>{if(art===2)blitzer(x,y,z);const[F,c,c2,D]=ART[art]||ART[0],g=art===1||art===4;stern(x,y+Math.min(18,R*.3),z,Math.min(52,R*(g?1:.8)),c,g?14:9);bogen(1,x,y+1.6,z,{w:PI,r0:6,r1:R*1.1,l:g?24:16,c,c2});bogen(1,x,y+1.8,z,{w:PI,r0:3,r1:R*.7,l:11,c:W,c2:c});
  spritz(x,y+3,z,g?26:12,R*.045+.6,F,g?1.4:1);kranz(x,y,z,R*(g?.55:.4),g?14:7,F,g?1.3:.8);dunst(x,y+3,z,g?10:5,R*.6,D);if(g)bogen(2,x,y,z,{l:24,w:PI,r0:R*.3,r1:R*.42,h:0,st:R*.8,c});if(art>2)brocken(x,y+4,z,g?14:6,art===5?'#8a90a4':'#6a5c70',g?3.2:2)};
 PROJ.a_mbw=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age<12)schlag(p.x,g,z,p.r,p.col|0)};
 // Wasserstrahl aus dem Maul: Kern und Mantel, am Ende Gischt
 WEG.a_mbs=true;
 PROJ.a_mbs=(p,f,g,z)=>{const k=p.age,l=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/l,cz=p.vy*YS/l,a=Math.atan2(cz,cx),q=Math.min(1,(k+1)/3,(p.col-k)/8),y=g+11;if(q<=0)return;const v=22,L=l-v/2,mx=p.x+cx*v/2,mz=z+cz*v/2,w=1+.1*sin(k*1.3);
  rohr.zeig(mx,y,mz,{a,r:k*.5,s:[L,p.r*.82*q*w,p.r*.82*q*w],c:'#4ab8f0'});rohr.zeig(mx,y+p.r*.5*q,mz,{a,r:-k*.7,s:[L*1.01,p.r*.44*q,p.r*.44*q],c:'#e8ffff'});
  if(!je(f,k))return;for(let i=0;i<2;i++){const u=rn(-.9,1),x=p.x+p.vx*u,zz=z+p.vy*YS*u,s=rn(.8,1.7);tropfen.lass(x-cz*p.r*rn(-1,1),y-4,zz+cx*p.r*rn(-1,1),{l:rn(14,24),vx:cx*1.5+rn(-.8,.8),vz:cz*1.5+rn(-.8,.8),vy:rn(.8,2),schwer:.14,c:WAS[i],s,s0:s,je:flug})}if(k%5===0)dunst(p.x+p.vx,g+4,z+p.vy*YS,2,24,SCH)};
 // Feueratem: Flammen fliegen vom Maul durch den schmalen Kegel
 for(const t of['a_mbh','a_mbo','a_mba'])FX3.BOX[t]=(p,b)=>({f:b.f,h:null});   // nur das Bodenbild als Tafel
 PROJ.a_mbh=(p,f,g,z)=>{const k=p.age;if(!je(f,k))return;const w=Math.atan2(p.vy,p.vx),h=p.col/100,n=p.r<150?Math.max(3,kn(4)):Math.max(4,kn(7));for(let i=0;i<n;i++){const a=w+rn(-h,h)*.8,v=rn(4.4,6.4),s=rn(1.8,3.1),V=p.r<150?26:52,x0=p.x+cos(w)*V,z0=z+sin(w)*V;flamme.lass(x0+cos(a)*rn(0,8),g+rn(20,28),z0+sin(a)*rn(0,8),{l:rn(15,20),vx:cos(a)*v,vz:sin(a)*v,vy:-1.3,c:FEU[(k+i)%3],s,s0:s,a:rn(0,TAU),n:rn(-.6,.6),je(b,u){const q=b.s0*(.6+1.5*u)*(1-u*u*u);b.s=[q,q*1.2,q];if(b.vy<0&&u>.75)b.vy=.3}})}
  if(k%3===0){const a=w+rn(-h,h),r=rn(70,p.r),x=p.x+cos(a)*r,zz=z+sin(a)*r;lodern(x,K3D.hAt(x,zz/YS),zz,rn(1.4,2.4),FEU[k%3],{l:rn(18,30)})}if(k%9===0){const x=p.x+cos(w)*p.r*.8,zz=z+sin(w)*p.r*.8;ball(x,g+16,zz,rn(6,10),RAU[k%2],{vy:.7,l:30})}};

 // Qualle: Schirm mit Leuchtkern und Faeden. Amboss: faellt aus dem Himmel
 const qualle=modell(()=>{H.GL=.4;H.dreh([[-1,8.6,8.6],[1,9,9],[4.6,7,7],[7.4,3,3],[8,.6,.6]],{c:'#c07aff',n:9,sh:[.85,1.2]});H.GL=2;H.kug(0,0,0,5,2,5,'#6affea',{n:7,m:4});for(let i=0;i<6;i++){const a=i/6*TAU;H.rohr([[cos(a)*8.6,-.6,sin(a)*8.6],[cos(a)*6,6,sin(a)*6]],[.7,.3],'#ffc8f4',3)}},14,{rand:.5}),
  faden=modell(()=>{H.GL=2;H.rohr([[0,0,0],[0,-5,0],[0,-11,0]],[1.1,.9,.1],W,4)},70,{rand:.3,schatten:false}),
  amboss=modell(()=>{H.GL=.5;H.dreh([[0,8,6],[2.4,7.4,5.6],[4,4.4,3.6],[7.6,4,3.4],[9.4,8.6,5],[13.6,9.4,5.4]],{c:'#8a92a8',n:8,e:.6,sh:[.75,1.15]});H.rohr([[8,11.6,0],[13,12,0],[17,12.6,0]],[3.8,2.4,.3],'#8a92a8',6);H.GL=2;H.dreh([[13.6,8.4,4.6],[14.2,7.6,4]],{c:'#ffb040',n:8,e:.6})},12,{rand:.6});
 PROJ.a_mbo=(p,f,g,z)=>{const k=p.age,a=k*.03+(p.col|0),u=Math.min(1,k/20),y=g+15+2.4*sin(k*.12),q=.5+.5*sin(k*.17),s=u*(1+.06*q),e=BOSS2.QU.la-k,m=e<24?e/24:1;if(m<=0)return;qualle.zeig(p.x,y,z,{a,s:[s*(1.04-.1*q)*m,s*(.9+.24*q)*m,s*(1.04-.1*q)*m]});for(let i=0;i<4;i++){const b=a+i*TAU/4;faden.zeig(p.x+cos(b)*4.6,y,z+sin(b)*4.6,{a:-b,n:.26*sin(k*.12+i),s:[m,m*(1+.2*q),m],c:i%2?'#ffc8f4':'#8ff4ff'})}if(je(f,k)&&k%26===0)ball(p.x,y+8,z,1.8,'#8ff4ff',{vy:.6,l:22})};
 PROJ.a_mba=(p,f,g,z)=>{const n=Math.max(1,p.r),k=p.age;if(k>=n)return;const u=k/n,y=g+230*(1-u*u);amboss.zeig(p.x,y,z,{a:(p.x*7+p.y*3)%6.28+k*.05*(1-u),n:.5*(1-u),s:1.35});if(je(f,k)&&k%3===0)lodern(p.x+rn(-5,5),y+18,z+rn(-5,5),rn(1.2,2),FEU[k%3],{l:12,vy:2})};
 // Strudel: Wasser kreist nach innen und unten
 PROJ.a_mbq=(p,f,g,z)=>{const k=p.age,R=p.r,q=Math.min(1,k/10,(p.col-k)/16);if(q<=0||!je(f,k))return;for(let i=0;i<2;i++){const a=rn(0,TAU),s=rn(.9,1.8),L=26;tropfen.lass(p.x+cos(a)*R,g+3,z+sin(a)*R,{l:L,c:WAS[(k+i)%3],s,s0:s,a0:a,je(b,u){const w=b.a0+u*3.2,r=R*(1-u*.88);b.x=p.x+cos(w)*r;b.z=z+sin(w)*r;b.y=g+4-3*u;b.s=b.s0*(1-.6*u)*q}})}if(k%12===0)bogen(1,p.x,g+1.4,z,{w:PI,r0:R,r1:10,l:22,c:'#e8ffff',c2:'#3aa8e8'});if(k%7===0)ball(p.x+rn(-8,8),g+2,z+rn(-8,8),rn(2,4),SCH[k%2],{vy:.9,l:22})};

 // ============================================================ AN DER FIGUR
 const bei=(a,f,n)=>f.va<n&&a.at>=n&&a.at<n+8,vorn=(x,z,w,r)=>[x+cos(w)*r,z+sin(w)*r];
 const bruell=(a,f,x,y,z,w,F,h,r)=>{if((a.ma==='bruell'||a.ma==='wut')&&a.at>16&&a.at<46&&a.at%7===0){const[X,Z]=vorn(x,z,w,r);bogen(1,X,y+h,Z,{w:PI,r0:4,r1:58,l:16,c:F[0],c2:F[2]});if(a.ma==='wut'){spritz(x,y+20,z,8,2.4,F,1.3);kranz(x,y,z,34,8,F,.9)}}};
 const SPUR={
  schlange(a,f,x,y,z,w,t){const wut=a.wut;bruell(a,f,x,y,z,w,WAS,64,40);
   if(a.act==='rise'){if(t%3===0){const b=rn(0,TAU);spritz(x+cos(b)*20,y+2,z+sin(b)*20,3,1.2,WAS)}if(bei(a,f,14))schlag(x,y,z,52,1)}
   if(a.act==='walk'&&t%10===0){const[X,Z]=vorn(x,z,w,rn(-60,-14));spritz(X,y+1,Z,3,.9,WAS,.7)}
   if(a.ma==='unten'){if(t%3===0){spritz(x+rn(-8,8),y+1,z+rn(-8,8),3,1.3,WAS,.8);bogen(1,x,y+1.2,z,{w:PI,r0:4,r1:22,l:18,c:'#c8f8ff',c2:'#3aa8e8'})}}
   if(a.ma==='lauer'&&t%4===0){const b=rn(0,TAU),r=rn(4,40);spritz(x+cos(b)*r,y,z+sin(b)*r,2,.6,WAS,.8);ball(x+cos(b)*r,y+2,z+sin(b)*r,rn(2,4),SCH[t%2],{vy:.8,l:22})}
   if(a.ma==='ring'&&t%3===0){const b=t*.21,r=86-44*Math.min(1,a.at/70);spritz(x+cos(b)*r,y,z+sin(b)*r,2,.9,WAS,.9)}
   if(a.ma==='a2'&&a.at>12&&a.at<44&&t%2===0){const[X,Z]=vorn(x,z,w,36),b=rn(0,TAU),r=rn(14,24),s=1.5;tropfen.lass(X+cos(b)*r,y+46+sin(b)*r*.6,Z+sin(b)*r,{l:12,vx:-cos(b)*r/12,vz:-sin(b)*r/12,vy:-sin(b)*r*.05,c:WAS[t%3],s,s0:s})}
   if(a.ma==='a5'&&(a.at-2)%46>38){const[X,Z]=[x,z];spritz(X,y+86,Z,3,1.8,WAS,1.4)}
   if(wut&&t%6===0){const[X,Z]=vorn(x,z,w,rn(-10,26));ball(X,y+rn(20,64),Z,rn(1.5,3),['#ff8ad0','#c07aff'][t%2],{vy:.7,l:20})}},
  koenigin(a,f,x,y,z,w,t){bruell(a,f,x,y,z,w,BLI,72,10);
   if(a.act==='rise'){if(t%2===0){const b=t*.4;spritz(x+cos(b)*30,y+2,z+sin(b)*30,2,1,WAS)}if(bei(a,f,40))schlag(x,y,z,50,1)}
   if(t%9===0){const b=rn(0,TAU),r=rn(6,24);ball(x+cos(b)*r,y+rn(2,14),z+sin(b)*r,rn(1.2,2.4),a.wut?'#ff9ae8':'#8ff4ff',{vy:.7,l:24})}
   if(a.ma==='a3'&&a.at>6&&a.at<96&&(a.at-10)%20===0){const[X,Z]=vorn(x,z,w,6);blitzer(X,y+88,Z);stern(X,y+90,Z,20,'#fff6a0',8)}
   if(a.ma==='a4'&&bei(a,f,34)){bogen(1,x,y+16,z,{w:PI,r0:16,r1:60,l:18,c:'#ffc8f4',c2:'#a85aff'});spritz(x,y+16,z,12,1.8,['#ffc8f4','#8ff4ff','#c07aff'])}
   if(a.ma==='a5'&&a.at<62&&t%4===0){const b=rn(0,TAU),r=136;spritz(x+cos(b)*r,y+1,z+sin(b)*r,2,.7,WAS,1.4);const c=b+2;ball(x+cos(c)*46,y+2,z+sin(c)*46,2.4,'#b8ffd0',{vy:1,l:20})}},
  koloss(a,f,x,y,z,w,t){bruell(a,f,x,y,z,w,FEU,44,24);const c=cos(w),n=sin(w);
   // Rauch aus den Schloten, bei Wut Flammen
   if(a.ma!=='rollt'&&t%(a.ma==='a5'?3:10)===0)for(const s of[1,-1]){const X=x-c*9-n*s*9,Z=z-n*9+c*s*9;if(a.wut&&t%20)lodern(X,y+76,Z,rn(1,1.8),FEU[t%3],{l:18,vy:1.4});else ball(X,y+76,Z,rn(3,5),RAU[t%2],{vy:1.1,vx:rn(-.2,.2),l:34})}
   if(a.act==='rise'&&(bei(a,f,20)||bei(a,f,44)))schlag(x,y,z,50,5);
   if(a.act==='walk'&&t%26===0){const s=t%52?1:-1;ball(x-n*s*18,y+2,z+c*s*18,5,RAU[0],{l:18});}
   if(a.ma==='a2'&&a.at>18&&a.at<96&&(a.at-22)%16===0){const X=x+c*40-n*14,Z=z+n*40+c*14;stern(X,y+8,Z,18,'#ffd070',8);spane(X,y+6,Z,8,FEU,2.8)}
   if(a.ma==='a3'&&t%3===0)spane(x-c*20,y+3,z-n*20,3,FEU,2);
   if(a.ma==='rollt'){spane(x-c*12,y+3,z-n*12,3,FEU,2.4);if(t%3===0){lodern(x+rn(-12,12),y+1,z+rn(-12,12),rn(1.2,2),FEU[t%3],{l:22,vy:.2});ball(x-c*24,y+6,z-n*24,rn(4,7),RAU[t%2],{l:24,vy:.4})}}
   if(a.ma==='matt'&&t%14===0){const b=t*.13;stern(x+cos(b)*18,y+74,z+sin(b)*18,7,'#ffe070',5)}
   if(a.ma==='a4'&&a.at>12&&t%2===0){const k=a.at*Math.min(.36,.12+.24*Math.min(1,(a.at-4)/36)),b=w+k,r=80;spane(x+cos(b)*r,y+20,z+sin(b)*r,2,STA,1.4)}
   if(a.ma==='a5'&&a.at<46&&t%3===0)for(let i=0;i<3;i++){const b=w+i*TAU/3;lodern(x+cos(b)*28,y+rn(16,30),z+sin(b)*28,rn(.9,1.6),FEU[i],{l:12})}},
  drache(a,f,x,y,z,w,t){bruell(a,f,x,y,z,w,FEU,52,60);
   if(a.act==='rise'&&bei(a,f,42)){schlag(x,y,z,56,4)}
   if(a.ma==='a1'&&a.at<46&&a.at>8&&t%3===0){const[X,Z]=vorn(x,z,w,48);lodern(X+rn(-4,4),y+rn(46,54),Z+rn(-4,4),rn(.9,1.6),FEU[t%3],{l:14})}
   if((a.ma==='flug'||a.ma==='ziel')&&t%2===0){const[X,Z]=vorn(x,z,w,50);if(a.ma==='flug')for(let i=0;i<3;i++)lodern(X+rn(-10,10),y+rn(2,20),Z+rn(-10,10),rn(1.8,3),FEU[(t+i)%3],{l:rn(16,28),vy:.2})}
   if((a.ma==='oben'||a.ma==='sturz')&&t%6===0)bogen(1,x,y+1.4,z,{w:PI,r0:30,r1:18,l:14,c:'#3a2030',c2:'#1a0c18'});
   if(a.ma==='a4'&&a.at>26&&a.at<44)for(let i=0;i<2;i++){const b=w-(a.at-26)/18*TAU+PI+i*.2,r=rn(56,80);lodern(x+cos(b)*r,y+rn(2,8),z+sin(b)*r,rn(1.2,2),FEU[(t+i)%3],{l:16})}
   if(a.ma==='a5'&&a.at>24&&a.at<80&&(a.at-26)%6===0){stern(x,y+88,z,16,'#ffb040',8);for(let i=0;i<4;i++)lodern(x+rn(-4,4),y+84,z+rn(-4,4),rn(1.6,2.6),FEU[i%3],{l:18,vy:rn(3,5)})}
   if(a.wut&&a.ma!=='oben'&&t%5===0){const[X,Z]=vorn(x,z,w,rn(-30,20));lodern(X+rn(-7,7),y+rn(34,44),Z+rn(-7,7),rn(.9,1.5),FEU[t%3],{l:16})}}};
 // Tod: erst zucken Schlaege ueber den Leib, dann platzt alles
 const tod=(a,f,x,y,z,F,art,t)=>{for(const n of[10,24,38])if(bei(a,f,n)){const b=rn(0,TAU);schlag(x+cos(b)*20,y+rn(10,34),z+sin(b)*20,30,art)}if(bei(a,f,58)){schlag(x,y,z,96,art+1);kranz(x,y,z,50,16,F,1.8)}if(a.at>60&&a.at<124&&t%3===0){const b=rn(0,TAU),r=rn(0,46);ball(x+cos(b)*r,y+rn(2,20),z+sin(b)*r,rn(2,4.6),F[t%3],{vy:rn(.8,1.8),l:32})}if(bei(a,f,112)){stern(x,y+24,z,70,F[1],16);spritz(x,y+10,z,30,3.4,F,1.6);bogen(1,x,y+2,z,{w:PI,r0:10,r1:150,l:30,c:F[0],c2:F[2]})}};
 const TOD={schlange:[WAS,0],drache:[FEU,3],koenigin:[WAS,0],koloss:[FEU,3]};
 const MERK=new Map();let WV=null;
 const lebend=(a,x,y,z,w)=>{if(WV!==Wv){WV=Wv;MERK.clear()}let f=MERK.get(a.id);if(!f)MERK.set(a.id,f={l:-1,va:a.at,vk:'',vm:''});const t=bt(),key=a.act+(a.ma||'');if(f.l===t)return;f.l=t;if(key!==f.vk)f.va=-1;
  if(a.act==='die'){const T=TOD[a.kind];if(typeof T==='function')T(a,f,x,y,z,t,w);else if(T)tod(a,f,x,y,z,T[0],T[1],t)}else if(SPUR[a.kind])SPUR[a.kind](a,f,x,y,z,w,t);f.va=a.at;f.vk=key;f.vm=a.ma||''};
 const haken=()=>{if(typeof H3D==='undefined'||H3D._bo2)return;H3D._bo2=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr){const r=a0(a,id,x,y,z,w,tc,gr);if(r&&a&&a.mon&&BOSS2.ZAHL[a.kind]&&typeof Wv!=='undefined'&&Wv&&Wv.srv&&a.id!=null)lebend(a,x,y,z,w);return r}};
 {const s0=startArena;startArena=function(...a){const r=s0(...a);if(Wv&&Wv.srv)haken();return r}}
 BOSS2.FX={schlag,TOD,kranz,spritz,lodern,dunst,bei,vorn,bruell,SPUR,je,flug,tropfen,flamme,rohr,FEU,WAS,BLI,STA,SCH,RAU}})();
