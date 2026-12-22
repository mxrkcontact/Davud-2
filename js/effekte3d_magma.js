// Fallen Thrones - SURVIVAL, Welt MAGMA: EFFEKTE IN 3D fuer die Magma-Monster und den Boss VULKANTITAN. Nur Bild, nie Spielregel
// =====================================================================================
// PROJ.a_m...: Geschosse und Flaechen aus survival_magma.js (Feuerkugel, Komet, Lavaspalte, Feuersaeule, Lava, Druckwelle, Heilkreis, Feuerschneise).
// SPUR[art]: haengt an der gezeichneten Figur (H3D.ally) und liest nur act, at und ma. Das steht im Schnappschuss, darum sehen Gaeste dasselbe. Einmal je Spielschritt.
// Alles in wenigen festen Netzen (FX3.W.modell), keine echten Lichter. Ohne FX3 bleiben die flachen Bilder aus survival_magma.js.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.W||typeof H3N==='undefined'||!H3N||typeof MAGMA==='undefined'||!MAGMA)return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,LA=MAGMA.LA,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm,mix=(a,b,u)=>a+(b-a)*u,W='#ffffff';
 const FEU=['#ffe070','#ffa030','#ff6a1c'],KALT=['#e0fff4','#5affc8','#28c8a0'],RAUCH=['#8a7a90','#6a5c74'],STEIN='#6a5c70',zf=n=>{const u=sin(n*127.1)*43758.5;return u-Math.floor(u)};
 // ---------------------------------------------------------- KLEINE DINGE
 const flamme=modell(()=>{H.GL=2;H.dreh([[-.6,.2],[.6,1.4],[2,1.6],[4,1],[6,.42],[8,.03]],{c:W,n:6,sh:[1,.86]})},170,{rand:.24,schatten:false}),
  tropfen=modell(()=>{H.GL=2;H.kug(0,0,0,1.7,1.7,1.7,W,{n:6,m:4})},110,{rand:.36,schatten:false}),
  // Feuerkugel mit Schweif nach hinten (-x), Kopf vorn
  kugel=modell(()=>{H.GL=2;H.kug(0,0,0,4.4,4,4,W,{n:9,m:6,e:.9});for(const[y,z,l,r]of[[0,0,15,3.1],[1.9,1.5,10,1.8],[-1.7,1.6,9,1.7],[.3,-2.2,10,1.8]])H.rohr([[-1,y,z],[-l*.5,y*1.2,z*1.1],[-l,y*.7,z*.7]],[r,r*.72,.06],W,6)},26,{rand:.45,schatten:false}),
  herz=modell(()=>{H.GL=2;H.kug(1.1,.5,0,2.9,2.6,2.6,W,{n:7,m:5})},26,{rand:0,schatten:false}),
  // Brocken des Vulkans: dunkler Fels, Glut in den Rissen
  komet=modell(()=>{H.GL=0;H.kug(0,0,0,7.6,7,7.2,'#6a5a72',{n:8,m:5});H.kug(-2.6,3.4,2.4,4,3.6,3.8,'#7e6e88',{n:6,m:4});H.kug(2.8,-2.4,-3,4.2,3.8,3.8,'#574860',{n:6,m:4});H.GL=2;H.rohr([[7.4,2,1],[4.6,5,2.6],[0,7.2,.4],[-4.6,5.6,-2.6]],[.3,.9,.8,.3],'#ffb030',4);H.rohr([[5.6,-2,4.4],[1,-1,7.4],[-4,1.4,6.4]],[.3,.9,.3],'#ff8a20',4);H.rohr([[4.6,2.6,-5],[-1,1,-7.3],[-6,-1.6,-4]],[.3,.9,.3],'#ff8a20',4)},14,{rand:.6}),
  // Felsscholle, steht schraeg am Rand einer Spalte
  scholle=modell(()=>{H.GL=0;H.dreh([[-3,3.4,2.2],[1,3.2,2],[5.4,2,1.2],[7.6,.3,.2]],{c:'#6e5f78',n:5,sh:[.7,1.1]});H.GL=2;H.rohr([[1.9,-1,1.2],[1.5,2.6,1.1],[.8,5,.6]],[.5,.45,.1],'#ff9a2c',3)},70,{rand:.4}),
  // Feuerstrudel: Saeule 74 hoch mit gewundenen hellen Baendern, dreht sich um sich selbst
  strudel=modell(()=>{H.GL=2;H.dreh([[0,13],[8,10.6],[22,8.4],[40,7],[56,4.6],[74,.1]],{c:'#ff7a1c',n:11,sh:[.86,1.1]});for(let j=0;j<4;j++){const L=[],Q=[];for(let i=0;i<=12;i++){const u=i/12,y=u*68,r=mix(12.4,3.6,Math.pow(u,.8))+.9,a=j*TAU/4+u*5.4;L.push([cos(a)*r,y,sin(a)*r]);Q.push((1-u*.75)*(j%2?2.6:1.9))}H.rohr(L,Q,j%2?'#ffd24a':'#fff2b0',4)}},6,{rand:.7,schatten:false}),
  // Gluehende Risse im Boden, Stern aus gezackten Armen, 30 weit. Erst hell, dann dunkelrot, am Ende sinken sie ein
  risse=modell(()=>{H.GL=2;for(let i=0;i<8;i++){const a0=i/8*TAU+zf(i)*.5,L=[[cos(a0)*2,0,sin(a0)*2]],n=4,l=20+zf(i+9)*10;for(let j=1;j<=n;j++){const a=a0+(zf(i*7+j)-.5)*.5,r=2+l*j/n;L.push([cos(a)*r,0,sin(a)*r])}H.rohr(L,[2,1.7,1.4,1,.1],W,4);if(i%2){const m=L[2],a=a0+.8;H.rohr([m,[m[0]+cos(a)*7,0,m[2]+sin(a)*7]],[1.1,.1],W,3)}}},16,{rand:.55,schatten:false}),
  kreuz=modell(()=>{H.GL=2;H.kug(0,0,0,2.6,.9,.9,W,{n:6,m:4,e:.3});H.kug(0,0,0,.9,2.6,.9,W,{n:6,m:4,e:.3})},28,{rand:.36,schatten:false}),
  scherbe=modell(()=>{H.GL=0;H.dreh([[-2.6,.05],[0,1.5],[4.6,.05]],{c:'#8a78d0',n:4,sh:[.6,1.25]})},40,{rand:.32});
 // ---------------------------------------------------------- HILFEN
 const nach=()=>typeof SRUHE!=='undefined'?SRUHE.nach():1;   // Nachhall kuerzer und duenner (uebersicht.js)
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},flug=(b,u)=>{b.s=b.s0*(1-u)};
 const lodern=(x,y,z,s,c,o)=>{const b=flamme.lass(x,y,z,Object.assign({l:rn(12,20),vy:rn(.5,1.1),c,s:s,s0:s,a:rn(0,TAU),n:rn(-.25,.25),je(b,u){const w=b.s0*(1-u*u);b.s=[w*(1-.4*u),w*(1+.5*u),w*(1-.4*u)]}},o));return b};
 const spritz=(x,y,z,n,v,F,h=1)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU),w=v*rn(.4,1.1),s=rn(.7,1.7);tropfen.lass(x+cos(a)*3,y,z+sin(a)*3,{l:rn(20,34),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1.6,3.4)*h,schwer:.17,c:F[i%F.length],s,s0:s,je:flug})}};
 const rauch=(x,y,z,n,r,v=.6)=>{n=Math.max(1,Math.round(kn(n)*nach()));for(let i=0;i<n;i++){const a=rn(0,TAU);ball(x+cos(a)*r*.4,y+rn(0,r*.3),z+sin(a)*r*.4,rn(.6,1)*r*.42,RAUCH[i%2],{vx:cos(a)*v,vz:sin(a)*v,vy:rn(.3,.8),l:rn(26,44)})}};
 const TON=['#ffe88a','#ffb83a','#ff8424','#e0501e','#a83420','#6a2a2a'],riss=(x,y,z,r,l)=>risse.lass(x,y+.2,z,{l:l*(.4+.6*nach()),a:rn(0,TAU),c:TON[0],s:[.1,.4,.1],je(b,u){const e=Math.min(1,b.t/5),q=r/30*(1-(1-e)*(1-e));b.s=[q,.42*(1-.5*u),q];b.c=TON[Math.min(5,u*6.4|0)];if(u>.8)b.y-=.09}});
 // Druckwelle am Boden, art: 0 Faustschlag (Fels), 1 Lava platzt, 2 Boss
 const welle=(x,y,z,R,art)=>{const F=FEU;
  stern(x,y+R*.3,z,R*(art===1?1.05:.8),art===1?'#ffd050':'#ffb050',art===2?14:10);bogen(1,x,y+1.6,z,{w:PI,r0:6,r1:R*1.12,l:art===2?22:15,c:'#ffa030',c2:'#8a2c10'});bogen(1,x,y+1.8,z,{w:PI,r0:3,r1:R*.72,l:11,c:'#fff0a0',c2:'#ff7a20'});
  if(art!==1){riss(x,y,z,R*1.08,art===2?92:64);brocken(x,y+4,z,art===2?16:8,STEIN,art===2?3.4:2.2)}
  spritz(x,y+3,z,art===2?26:art===1?20:9,R*.055+.5,F,art===2?1.35:1);
  const n=kn(art===2?14:8);for(let i=0;i<n;i++){const a=i/n*TAU+rn(-.15,.15),r=R*rn(.45,.85);lodern(x+cos(a)*r,y,z+sin(a)*r,rn(1.2,1.9)*(art===2?1.6:1),F[i%3],{l:rn(16,28),vy:.35})}
  rauch(x,y+4,z,art===2?14:7,R*.5,art===2?1.5:.9);
  if(art){bogen(2,x,y,z,{l:art===2?26:16,w:PI,r0:R*.3,r1:R*.42,h:0,st:R*(art===2?1.1:.9),c:'#ff9a30'})}};

 // ============================================================ GESCHOSSE UND FLAECHEN
 WEG.a_mfeuer=WEG.a_mkomet=true;
 PROJ.a_mfeuer=(p,f,g,z)=>{const k=p.age,F=p.col?KALT:FEU,a=Math.atan2(p.vy*YS,p.vx),y=(typeof p.z==='number'?p.z:g+10)+7,s=Math.min(1,.45+k*.12)*(1+.09*sin(k*.9));
  kugel.zeig(p.x,y,z,{a,r:k*.35,s:[s*1.15,s,s],c:F[2]});herz.zeig(p.x+cos(a)*1.4,y,z+sin(a)*1.4,{a,s:s*1.25,c:F[0]});
  if(je(f,k)&&k%2===0)lodern(p.x-cos(a)*8,y-2,z-sin(a)*8,rn(.6,1),F[1+(k>>1)%2],{l:rn(8,14),vx:p.vx*.25,vz:p.vy*YS*.25,vy:.25})};
 PROJ.a_mkomet=(p,f,g,z)=>{const n=Math.max(1,p.r),k=p.age;if(k>=n)return;const u=k/n;if(f.gz===undefined){f.gz=K3D.hAt(p.x+p.vx*(n-k),p.y+p.vy*(n-k));f.z0=(typeof p.z==='number'?p.z:g+60)+8}
  const y=mix(f.z0,f.gz+5,u)+300*u*(1-u),s=.72+.38*u;komet.zeig(p.x,y,z,{a:k*.16+f.gz,r:k*.23,n:k*.1,s});
  if(je(f,k)){const fall=mix(300,-300,u)/n;for(let i=0;i<2;i++)lodern(p.x+rn(-3,3),y+rn(-1,4),z+rn(-3,3),rn(1.3,2.1),FEU[(k+i)%3],{l:rn(10,17),vy:fall*-.12+.3,n:rn(-.5,.5)});if(k%3===0)ball(p.x,y+4,z,rn(4,6.5),RAUCH[k%2],{vy:.2,l:rn(20,32)})}};
 // Feuersaeule: schiesst hoch, dreht sich, faellt in sich zusammen
 PROJ.a_msaeule=(p,f,g,z)=>{const k=p.age,R=p.r,L=LA.a_msaeule,e=Math.min(1,(k+2)/6),d=klemm((L-k)/16,0,1),q=e*d,t=bt();
  if(!f.e){f.e=1;if(k<10)welle(p.x,g,z,R*1.1,1)}
  if(q>0){strudel.zeig(p.x,g-1,z,{a:-t*.34,s:[R/24*q,(1+.07*sin(t*.7))*q,R/24*q]});
   for(let i=0;i<5;i++){const a=t*.16+i*TAU/5,r=R*.52*(.6+.4*d);flamme.zeig(p.x+cos(a)*r,g,z+sin(a)*r,{a:a+PI/2,n:.22,s:[2.2*q,(3.6+1*sin(t*.6+i*2))*q,2.2*q],c:FEU[1+i%2]})}}
  if(je(f,k)&&k<L-14){const a=rn(0,TAU);lodern(p.x+cos(a)*R*.4,g+rn(4,26),z+sin(a)*R*.4,rn(1.1,1.9),FEU[k%3],{vy:rn(2,3.4),l:rn(12,20)});if(k%4===0)ball(p.x,g+R*2.6,z,rn(5,8),RAUCH[k%2],{vy:.9,l:32})}};
 PROJ.a_mlava=(p,f,g,z)=>{const k=p.age,R=p.r;if(!je(f,k)||k>LA.a_mlava-20)return;const a=rn(0,TAU),r=R*Math.sqrt(Math.random())*.85;
  if(k%5===0){const s=rn(.6,1.3);tropfen.lass(p.x+cos(a)*r,g+1,z+sin(a)*r,{l:rn(16,26),vy:rn(.25,.55),c:FEU[k%2],s,s0:s,je(b,u){b.s=sin(u*PI)*b.s0*1.3}})}
  if(k%8===0)lodern(p.x+cos(a)*R*.8,g,z+sin(a)*R*.8,rn(.8,1.4),FEU[1+(k>>3)%2],{vy:.2,l:rn(16,26)});if(k%22===0)ball(p.x+cos(a)*r,g+5,z+sin(a)*r,rn(3,5),RAUCH[0],{vy:.4,l:40})};
 PROJ.a_mwelle=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age<12)welle(p.x,g,z,p.r,p.col|0)};
 // Lavaspalte: Schollen brechen links und rechts hoch, dazwischen schlaegt Feuer aus dem Riss
 PROJ.a_mriss=(p,f,g,z)=>{const k=p.age,L=LA.a_mriss,l=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/l,cz=p.vy*YS/l,a=Math.atan2(cz,cx),n=Math.max(4,Math.round(l/15)),front=k/14;
  for(let i=0;i<n;i++){const v=(i+.6)/n,t=(front-v)*14;if(t<0)break;const e=Math.min(1,t/4),ab=klemm((L-k)/22,0,1),x=p.x+p.vx*v,y=p.y+p.vy*v,h=K3D.hAt(x,y),zz=y*YS;
   for(const s of[1,-1]){const q=zf(i*3.1+s+p.vx),b=p.r*(.95+.3*q);scholle.zeig(x-cz*s*b,h-4+5*e*ab+1.6*sin(Math.min(1,t/7)*PI),zz+cx*s*b,{a:a+q*2,r:0,n:0,s:[.75+.35*q,(.7+.6*q)*e,.75+.35*q]})}}
  if(!je(f,k))return;
  if(k<=15){const v=Math.min(1,front),x=p.x+p.vx*v,y=p.y+p.vy*v,h=K3D.hAt(x,y);for(let i=0;i<3;i++)lodern(x+rn(-5,5),h,y*YS+rn(-5,5),rn(2,3.4),FEU[i],{vy:rn(1.2,2.4),l:rn(14,24)});spritz(x,h+3,y*YS,4,1.5,FEU);if(k%3===0){brocken(x,h+4,y*YS,3,STEIN,2);stern(x,h+10,y*YS,20,'#ffb040',8)}}
  else if(k<L-20&&k%2===0){const v=Math.random(),x=p.x+p.vx*v,y=p.y+p.vy*v;lodern(x,K3D.hAt(x,y)-1,y*YS,rn(1.1,2.2)*(1-.5*k/L),FEU[k%3],{vy:.4})}};
 // Heilkreis des Priesters: kalte Flammen am Rand, Kreuze steigen auf
 PROJ.a_mheil=(p,f,g,z)=>{const k=p.age,R=p.r,q=Math.min(1,k/12,(LA.a_mheil-k)/12),n=8;if(q<=0)return;for(let i=0;i<n;i++){const a=i/n*TAU+k*.025,x=p.x+cos(a)*R*.94,zz=z+sin(a)*R*.94;flamme.zeig(x,K3D.hAt(x,zz/YS),zz,{a,s:[1.6*q,(2+.5*sin(k*.4+i*2))*q,1.6*q],c:KALT[1+i%2]})}
  if(!je(f,k))return;if(k===2||k===38)bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:R,l:24,c:'#5affc8',c2:'#1a7a64'});
  if(k%3===0&&k<58){const a=rn(0,TAU),r=R*Math.sqrt(Math.random())*.9,x=p.x+cos(a)*r,zz=z+sin(a)*r;kreuz.lass(x,K3D.hAt(x,zz/YS)+3,zz,{l:rn(26,38),vy:rn(.5,.9),c:KALT[k%2],a:PI/2,je(b,u){b.s=sin(u*PI)*1.5}})}};
 // Feuerschneise: Flammen am Boden, der Atem selbst kommt aus dem Maul (SPUR.titan)
 PROJ.a_mschneise=(p,f,g,z)=>{const k=p.age,A=MAGMA.ATEM;if(k<A.ab||k>A.bis||!je(f,k))return;const c=Math.atan2(p.vy,p.vx);for(let i=0;i<2;i++){const b=c+rn(-1,1)*A.w,r=p.r*rn(.3,.98),x=p.x+cos(b)*r,zz=z+sin(b)*r;lodern(x,K3D.hAt(x,zz/YS),zz,rn(1.4,2.6),FEU[(k+i)%3],{l:rn(18,30),vy:.3})}};

 // ============================================================ AN DER FIGUR. (a Monster, f Gedaechtnis, x,y,z Ort, w Blick, t Spielschritt)
 // bei(a,f,n): wahr in dem Schritt, in dem at die Zahl n erreicht (auch wenn der Gast einen Schritt ueberspringt)
 const bei=(a,f,n)=>f.va<n&&a.at>=n&&a.at<n+8,vorn=(x,z,w,r)=>[x+cos(w)*r,z+sin(w)*r];
 const hieb=(x,y,z,w,o)=>bogen(0,x,y,z,Object.assign({a:w,w:1.15,r0:12,r1:30,h:13,ki:4,l:11,c:'#ff9a30',c2:'#ffe9a0'},o));
 const einschlag=(x,y,z,w,r,g=1)=>{const[X,Z]=vorn(x,z,w,r);stern(X,y+9,Z,17*g,'#ffb040',8);spane(X,y+6,Z,7,FEU,2.6*g);return[X,Z]};
 const SPUR={
  glutling(a,f,x,y,z,w,t){if(a.act==='walk'&&t%9===0)lodern(x-cos(w)*3,y+3,z-sin(w)*3,rn(.45,.75),FEU[1+t%2],{l:12,vy:.3});if(a.act==='attack'&&bei(a,f,8))einschlag(x,y,z,w,9,.6)},
  schlacker(a,f,x,y,z,w,t){if(a.act==='attack'){if(bei(a,f,13))hieb(x,y,z,w,{r0:14,r1:33,h:15});if(bei(a,f,16)){const[X,Z]=einschlag(x,y,z,w,20);brocken(X,y+5,Z,3,'#8c94a8',1.8)}}},
  kettenhund(a,f,x,y,z,w,t){if(a.ma==='anlauf'){if(t%4===0){const[X,Z]=vorn(x,z,w,15);ball(X,y+7,Z,rn(2,3.4),RAUCH[t%2],{vx:cos(w)*.8,vz:sin(w)*.8,vy:.3,l:20});spane(x-cos(w)*8,y+2,z-sin(w)*8,2,FEU,1.6)}}
   else if(a.ma==='sturm'){for(let i=0;i<2;i++)lodern(x-cos(w)*rn(4,14)+rn(-4,4),y+rn(3,16),z-sin(w)*rn(4,14)+rn(-4,4),rn(1.1,1.9),FEU[(t+i)%3],{l:rn(12,20),vy:.2})}
   else if(a.act==='walk'&&t%8===0)lodern(x-cos(w)*6+rn(-3,3),y,z-sin(w)*6+rn(-3,3),rn(.7,1.1),FEU[1+(t>>3)%2],{l:18,vy:.12});
   if(f.vm==='sturm'&&a.ma!=='sturm'&&a.act!=='die')welle(x,y,z,24,0);if(a.act==='attack'&&bei(a,f,14))einschlag(x,y,z,w,17)},
  schamane(a,f,x,y,z,w,t){const F=FEU;if(a.act==='attack'&&a.at<24&&t%2===0){const[X,Z]=vorn(x,z,w,8),b=rn(0,TAU),r=11;tropfen.lass(X+cos(b)*r,y+22+rn(-7,7),Z+sin(b)*r,{l:9,vx:-cos(b)*r/9,vz:-sin(b)*r/9,vy:0,c:F[t%3],s:1.1,s0:1.1,je(b,u){b.s=.5+.8*u}})}if(a.act==='attack'&&bei(a,f,24)){const[X,Z]=vorn(x,z,w,11);stern(X,y+19,Z,20,'#ffb040',8)}
   if(a.ma==='a2'){if(a.at<46){const q=a.at/46;for(let i=0;i<3;i++){const b=t*.17+i*TAU/3;flamme.zeig(x+cos(b)*15,y+3+q*20,z+sin(b)*15,{a:b,s:1+q*.7,c:F[i]})}if(t%6===0)lodern(x+rn(-10,10),y,z+rn(-10,10),1,F[1],{vy:.9})}if(bei(a,f,44))bogen(1,x,y+1.5,z,{w:PI,r0:6,r1:30,l:14,c:'#ffb040',c2:'#8a2c10'})}},
  golem(a,f,x,y,z,w,t){if(a.act==='attack'&&a.at<30&&t%4===0){const b=w+rn(-.9,.9);spane(x+cos(b)*16,y+30,z+sin(b)*16,2,FEU,1.2)}if(a.act==='walk'&&t%26===0){ball(x,y+2,z,rn(5,7),RAUCH[0],{vy:.2,l:26});tropfen.lass(x+rn(-6,6),y+16,z+rn(-6,6),{l:22,vy:.4,schwer:.12,c:FEU[1],s:1,s0:1,je:flug})}},
  blaeher(a,f,x,y,z,w,t){if(a.ma==='wut'){const q=Math.min(1,a.at/40);if(t%Math.max(2,6-(q*5|0))===0){const b=rn(0,TAU);tropfen.lass(x+cos(b)*9,y+12+rn(-5,8),z+sin(b)*9,{l:18,vx:cos(b)*(1+q),vz:sin(b)*(1+q),vy:rn(.8,2),schwer:.12,c:FEU[t%3],s:1+q*.5,s0:1+q*.5,je:flug})}if(t%7===0)bogen(1,x,y+1.4,z,{w:PI,r0:4,r1:14+18*q,l:9,c:'#ffd050',c2:'#ff6a1c'})}else if(a.act==='walk'&&t%10===0)tropfen.lass(x+rn(-4,4),y+4,z+rn(-4,4),{l:26,vy:.2,schwer:.06,c:FEU[1],s:1.1,s0:1.1,je:flug})},
  lavawurm(a,f,x,y,z,w,t){if(a.ma==='sturm'||a.ma==='a1'){if(t%3===0){const b=rn(0,TAU);ball(x+cos(b)*8,y+2,z+sin(b)*8,rn(3.4,5.6),RAUCH[t%2],{vx:cos(b)*.5,vz:sin(b)*.5,vy:.3,l:26})}if(t%4===0)lodern(x-cos(w)*8+rn(-4,4),y,z-sin(w)*8+rn(-4,4),rn(.8,1.5),FEU[t%3],{l:22,vy:.15});if(t%9===0){brocken(x,y+3,z,2,STEIN,1.2);if(a.ma==='sturm')riss(x,y,z,15,70)}}
   if(a.act==='attack'){if(a.at<20&&t%3===0){const[X,Z]=vorn(x,z,w,14);tropfen.lass(X+rn(-3,3),y+32,Z+rn(-3,3),{l:16,vy:-.2,schwer:.1,c:FEU[t%2],s:1.1,s0:1.1,je:flug})}if(bei(a,f,22)){const[X,Z]=vorn(x,z,w,16);stern(X,y+24,Z,24,'#ffb040',9);spane(X,y+24,Z,8,FEU,2.8,{a:w,w:.5})}}},
  glutpriester(a,f,x,y,z,w,t){if(a.act==='attack'&&a.at<26&&t%3===0)lodern(x+cos(w)*8+rn(-3,3),y+18,z+sin(w)*8+rn(-3,3),rn(.7,1.1),KALT[1+t%2],{l:14});if(a.ma==='a2'&&a.at<62){for(let i=0;i<4;i++){const b=t*.09+i*TAU/4;flamme.zeig(x+cos(b)*13,y+24+3*sin(t*.12+i),z+sin(b)*13,{a:b,s:1.15,c:KALT[1+i%2]})}}},
  obsidian(a,f,x,y,z,w,t){if(a.ma==='anlauf'){if(t%4===0){const b=rn(0,TAU);scherbe.lass(x+cos(b)*20,y+2,z+sin(b)*20,{l:16,vx:-cos(b)*.9,vz:-sin(b)*.9,vy:.9,a:b,je(b,u){b.s=1-.6*u}})}}else if(a.ma==='sturm'){for(let i=0;i<2;i++)lodern(x-cos(w)*12+rn(-7,7),y+rn(0,14),z-sin(w)*12+rn(-7,7),rn(1.1,1.9),i?FEU[t%3]:'#b8a4ff',{l:18,vy:.2});if(t%4===0){spane(x+cos(w)*14,y+8,z+sin(w)*14,3,['#d6c8ff','#ffb040'],2.4);decke(3,x,y+.8,z,{r:12,l:46,g:3,aus:24,c:'#2e2550',c2:'#ff7a24'})}}
   if(f.vm==='sturm'&&a.ma==='a3')welle(x+cos(w)*10,y,z+sin(w)*10,24,0);if(a.act==='attack'){if(bei(a,f,21))hieb(x,y,z,w,{r0:16,r1:40,h:17,w:1.3,c:'#b8a4ff',c2:'#ffb040',l:12});if(bei(a,f,24))einschlag(x,y,z,w,24,1.2)}},
  henker(a,f,x,y,z,w,t){if(a.ma==='anlauf'&&t%2===0){const b=rn(0,TAU),r=32;tropfen.lass(x+cos(b)*r,y+rn(4,20),z+sin(b)*r,{l:13,vx:-cos(b)*r/17,vz:-sin(b)*r/17,vy:.2,c:FEU[t%3],s:1.2,s0:1.2,je(b,u){b.s=1.5*(1-u)}})}
   if(a.ma==='sturm'){const jt=bt(),R=38;if(!f.b||f.b[0].m!==undefined&&jt-f.b[0].m>2)f.b=[0,1,2].map(i=>bogen(4,x,y,z,{l:9999,w:1.15,r0:R*.45,r1:R,h:10+i*5,ki:0,st:-2,c:i===1?'#ffe9a0':'#ff8a24',c2:'#8a1c10'}));
     f.b.forEach((b,i)=>{b.m=jt;b.x=x;b.y=y;b.z=z;b.a=t*.42+i*2.1});for(let i=0;i<2;i++){const b=t*.42+i*PI;lodern(x+cos(b)*30,y+rn(2,14),z+sin(b)*30,rn(1.1,1.8),FEU[(t+i)%3],{l:14,vx:-sin(b)*1.2,vz:cos(b)*1.2,vy:.3})}if(t%9===0){bogen(1,x,y+1.4,z,{w:PI,r0:20,r1:R+3,l:10,c:'#ff9a30',c2:'#8a2c10'});ball(x+rn(-20,20),y+3,z+rn(-20,20),5,RAUCH[0],{vy:.3,l:24})}}
   if(a.act==='attack'){if(bei(a,f,21))hieb(x,y,z,w,{r0:15,r1:42,h:18,w:1.35,l:12});if(bei(a,f,24)){const[X,Z]=einschlag(x,y,z,w,26,1.2);brocken(X,y+4,Z,4,STEIN,2)}}},
  titan(a,f,x,y,z,w,t){const zor=a.wut,R=30,[rx,rz]=vorn(x,z,w,-13),gy=y+74;   // rx,gy,rz: Krater auf dem Ruecken
   if(a.act!=='die'&&a.act!=='rise'){if(t%(zor?4:8)===0)lodern(rx+rn(-5,5),gy,rz+rn(-5,5),rn(1.4,2.4)*(zor?1.3:1),FEU[t%3],{vy:rn(.7,1.3)});if(t%14===0)ball(rx,gy+6,rz,rn(6,9),RAUCH[t%2],{vy:.8,l:46})}
   if(a.act==='walk'&&t%22===0){const s=(t/22|0)%2?1:-1,X=x-sin(w)*s*14,Z=z+cos(w)*s*14;riss(X,y,Z,20,80);rauch(X,y+3,Z,4,16);brocken(X,y+3,Z,2,STEIN,1.4)}
   if(a.act==='rise'){if(t%3===0){const b=rn(0,TAU),r=rn(14,38);lodern(x+cos(b)*r,y,z+sin(b)*r,rn(2,3.4),FEU[t%3],{vy:1.2});brocken(x+cos(b)*r,y+3,z+sin(b)*r,1,STEIN,1.8)}if(bei(a,f,4))riss(x,y,z,62,130);if(bei(a,f,50))welle(x,y,z,60,2)}
   if(a.ma==='a1'){if(a.at<38&&t%3===0){const b=rn(0,TAU),r=34;tropfen.lass(x+cos(w)*12+cos(b)*r,y+rn(20,60),z+sin(w)*12+sin(b)*r,{l:14,vx:-cos(b)*r/16,vz:-sin(b)*r/16,vy:.4,c:FEU[t%3],s:1.7,s0:1.7,je:flug})}if(bei(a,f,40)){const[X,Z]=vorn(x,z,w,30);welle(X,y,Z,34,2)}}
   if(a.ma==='a2'){if(a.at<44&&t%2===0){ball(rx+rn(-6,6),gy+4,rz+rn(-6,6),rn(5,8),RAUCH[t%2],{vy:1.3,l:30});spane(rx,gy,rz,2,FEU,2.4)}if(a.at>=44&&a.at<74){for(let i=0;i<3;i++)lodern(rx+rn(-5,5),gy+rn(0,8),rz+rn(-5,5),rn(2,3.4),FEU[i],{vy:rn(3,5),l:rn(14,22)});if(t%4===0){stern(rx,gy+10,rz,34,'#ffc040',8);spritz(rx,gy+6,rz,5,1.6,FEU,1.5)}}if(bei(a,f,44))bogen(2,rx,gy-10,rz,{l:36,w:PI,r0:9,r1:15,h:0,st:110,c:'#ff9a30'})}
   if(a.ma==='a3'){const A=MAGMA.ATEM,[mx,mz]=vorn(x,z,w,30),my=y+50;if(a.at<A.ab){if(t%2===0){const b=rn(0,TAU),r=24;tropfen.lass(mx+cos(b)*r,my+rn(-14,14),mz+sin(b)*r,{l:12,vx:-cos(b)*r/13,vz:-sin(b)*r/13,vy:0,c:FEU[t%3],s:1.8,s0:1.8,je:flug})}}
     else if(a.at<A.bis){for(let i=0;i<4;i++){const b=w+rn(-1,1)*A.w*.8,v=rn(5.6,7.4),L=rn(13,17);flamme.lass(mx,my-rn(0,5),mz,{l:L,vx:cos(b)*v,vz:sin(b)*v,vy:-(my-y-6)/L*.9,a:b,n:-PI/2-.35,c:FEU[(t+i)%3],s:1,je(q,u){const s=1.2+3*u*(1-.5*u);q.s=[s,s*1.15,s]}})}if(t%4===0){stern(mx,my,mz,24,'#ffe070',7);ball(x+cos(w)*110,y+10,z+sin(w)*110,8,RAUCH[t%2],{vx:cos(w)*.8,vz:sin(w)*.8,vy:.7,l:34})}}}
   if(a.ma==='a4'&&a.at<34&&t%4===0){const b=rn(0,TAU);brocken(x+cos(b)*40,y+2,z+sin(b)*40,1,STEIN,1);lodern(x+cos(b)*R,y,z+sin(b)*R,1.6,FEU[t%3],{vy:1})}
   if(a.ma==='wut'){if(bei(a,f,12)||bei(a,f,30)){welle(x,y,z,64,2);bogen(2,rx,gy-10,rz,{l:26,w:PI,r0:10,r1:18,h:0,st:90,c:'#ff5a24'})}if(t%2===0){const b=rn(0,TAU),r=rn(20,58);lodern(x+cos(b)*r,y,z+sin(b)*r,rn(2,3.4),FEU[t%3],{vy:1.4})}}
   if(a.act==='die'){if(a.at<84&&t%3===0){const b=rn(0,TAU),r=rn(4,30);lodern(x+cos(b)*r,y+rn(0,50)*(1-a.at/90),z+sin(b)*r,rn(1.8,3),FEU[t%3],{vy:1.1})}for(const n of[6,30,54])if(bei(a,f,n)){const b=n*1.7;stern(x+cos(b)*16,y+40-n*.4,z+sin(b)*16,46,'#ffd050',12);spritz(x+cos(b)*16,y+40-n*.4,z+sin(b)*16,14,2.4,FEU,1.2);brocken(x,y+30,z,6,STEIN,3)}if(bei(a,f,72)){welle(x,y,z,86,2);bogen(2,x,y,z,{l:40,w:PI,r0:22,r1:34,h:0,st:150,c:'#ffb040'});decke(1,x,y+1,z,{r:54,l:80,g:16,aus:36,c:'#ffd050',c2:'#e8501c'})}}}};
 // Tod: jede Art zerfaellt anders. F Farben, r Groesse
 const TOD={glutling(x,y,z){spritz(x,y+4,z,5,1.2,FEU);for(let i=0;i<2;i++)ball(x+rn(-3,3),y+4,z+rn(-3,3),rn(3,4.4),RAUCH[i],{vy:.6,l:28})},
  schlacker(x,y,z){brocken(x,y+10,z,7,'#8c94a8',2.2);spane(x,y+12,z,8,FEU,2.6);rauch(x,y+3,z,5,18)},
  kettenhund(x,y,z){for(let i=0;i<kn(8);i++)lodern(x+rn(-12,12),y+rn(0,8),z+rn(-12,12),rn(1.2,2),FEU[i%3],{vy:.9,l:rn(20,32)});rauch(x,y+3,z,5,22)},
  schamane(x,y,z){bogen(2,x,y,z,{l:22,w:PI,r0:7,r1:11,h:0,st:54,c:'#ff9a30'});for(let i=0;i<kn(9);i++){const a=i/9*TAU;lodern(x+cos(a)*8,y+4,z+sin(a)*8,1.7,FEU[i%3],{vy:rn(1.4,2.4),l:24})}},
  golem(x,y,z){brocken(x,y+16,z,14,'#847a92',2.8);riss(x,y,z,34,80);spritz(x,y+12,z,10,1.8,FEU);rauch(x,y+3,z,8,28,1)},
  blaeher(x,y,z){spritz(x,y+8,z,12,1.6,FEU);stern(x,y+10,z,20,'#ffd050',9)},
  lavawurm(x,y,z){spritz(x,y+14,z,14,1.8,FEU,1.2);brocken(x,y+6,z,6,'#ead9bc',2);decke(1,x,y+1,z,{r:24,l:64,g:8,aus:28,c:'#ffd050',c2:'#e8501c'})},
  glutpriester(x,y,z){bogen(2,x,y,z,{l:24,w:PI,r0:7,r1:11,h:0,st:60,c:'#5affc8'});for(let i=0;i<kn(9);i++)lodern(x+rn(-8,8),y+rn(2,14),z+rn(-8,8),1.5,KALT[i%3],{vy:rn(1.2,2.2),l:26})},
  obsidian(x,y,z){for(let i=0;i<kn(18);i++){const a=rn(0,TAU),v=rn(.8,2.6);scherbe.lass(x+cos(a)*6,y+rn(8,28),z+sin(a)*6,{l:rn(34,52),vx:cos(a)*v,vz:sin(a)*v,vy:rn(1,3),schwer:.13,a,n:rn(-1,1),je(b,u){b.n+=.12;b.s=1.5*(1-u*u)}})}stern(x,y+20,z,34,'#b8a4ff',10);spane(x,y+18,z,12,['#d6c8ff','#ffb040'],3)},
  henker(x,y,z){bogen(1,x,y+1.5,z,{w:PI,r0:8,r1:46,l:18,c:'#ff9a30',c2:'#8a1c3c'});for(let i=0;i<kn(12);i++){const a=i/12*TAU;lodern(x+cos(a)*14,y,z+sin(a)*14,rn(1.8,2.8),FEU[i%3],{vy:rn(.8,1.8),l:30})}brocken(x,y+14,z,6,'#6a7288',2.4);rauch(x,y+3,z,6,26)}};
 // ---------------------------------------------------------- ANSCHLUSS: einmal je Spielschritt und Monster, nur wenn die Figur wirklich gezeichnet wird
 const MERK=new Map();let WV=null;
 const lebend=(a,x,y,z,w)=>{if(WV!==Wv){WV=Wv;MERK.clear()}const s=SPUR[a.kind];if(!s||a.id==null)return;let f=MERK.get(a.id);if(!f){if(MERK.size>160)MERK.clear();MERK.set(a.id,f={l:-1,va:a.at,vk:'',vm:''})}
  const t=bt(),key=a.act+(a.ma||'');if(f.l===t)return;f.l=t;if(key!==f.vk)f.va=-1;
  if(!(a.frz>0))s(a,f,x,y,z,w,t);if(a.act==='die'&&!f.tot){f.tot=1;if(a.at<10&&TOD[a.kind])TOD[a.kind](x,y,z)}
  f.va=a.at;f.vk=key;f.vm=a.ma||''};
 const haken=()=>{if(typeof H3D==='undefined'||H3D._mag||!H3D._srv)return;H3D._mag=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr){const r=a0(a,id,x,y,z,w,tc,gr);if(r&&a&&a.mon&&SPUR[a.kind]&&typeof Wv!=='undefined'&&Wv&&Wv.srv)lebend(a,x,y,z,w);return r}};
 {const s0=startArena;startArena=function(...a){const r=s0(...a);if(Wv&&Wv.srv)haken();return r}}
})();
