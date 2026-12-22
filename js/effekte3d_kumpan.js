// Fallen Thrones - SURVIVAL: EFFEKTE DER KUMPAN-SPEZIALATTACKEN IN 3D. Nur Bild, nie Spielregel (Regeln: begleiter_spezial.js)
// =====================================================================================
// Ein Effekt je Attacke: a_wk0 bis a_wk16, er lebt vom ersten Bild der Attacke bis kurz nach dem Ende. p.age laeuft mit dem Bild der Attacke mit.
// Der Effekt sucht sich die Figur selbst (T = Kumpan des Besitzers), darum stimmt beim Online-Gast alles ohne weitere Daten.
// Aufbau wie bei den Helden: Aufladen in den Farben des Helden, Treffer mit Stern, Ring, Rissen und Splittern, danach Nachhall.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.SRV||typeof WAREN==='undefined')return;
 const{decke,ball,spane,brocken,bogen,stern,rn,kn,bt,ERDE,STEIN,YS}=FX3.W,{P,ring,blitz,funke,flamme,kristall,kreuz,geist,feder,zack,schwinge,FEU,GRUEN,GOLD}=FX3.SRV,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 const glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),S=WAREN.SPEZ;
 // Farben je Held: hell, voll, dunkel
 const F=[['#ffe070','#ff7a20','#8a2408'],['#ffe08a','#f0a030','#4a2c10'],['#ffb090','#ff4030','#5a0a0a'],['#f0c8ff','#a050f0','#2a0c4a'],['#e4f8ff','#8fd8ff','#2a6a9a'],['#d8ffe4','#3ddc84','#0c3a20'],['#ffb0b8','#e02040','#4a0410'],['#fff6d0','#ffd040','#a06a10'],['#ffffff','#7ab8ff','#24408a'],
  ['#d8ffb0','#7ac040','#2a4a14'],['#e4fff8','#5ce0d0','#0e5a58'],['#ffe0b0','#ff9a40','#6a2c08'],['#fff0a0','#ff8a1a','#6a2a08'],['#c8fff0','#38c8a8','#0c4a40'],['#e8c8ff','#9a4af0','#1c0834'],['#fff0b0','#f0b830','#0e6a48'],['#f6e0ff','#c070f0','#3a1460']];
 const tier=o=>{for(const a of Wv.al)if(a.o===o&&WAREN.TIER[a.kind]&&!a.mon)return a;return null};
 const feinde=(x,z,R,n)=>(Wv.kp?Wv.kp.L:Wv.al).filter(m=>(m.mon||m.pup)&&m.act!=='die'&&m.act!=='rise').map(m=>({x:m.x,z:m.y*YS,r:m.r||9,g:K3D.hAt(m.x,m.y),h:MT[m.t]?MT[m.t].h:36,d:Math.hypot(m.x-x,m.y*YS-z)})).filter(m=>m.d<R+m.r).sort((a,b)=>a.d-b.d).slice(0,n||9);
 // Grosser Treffer am Boden
 const wumms=(x,g,z,r,c,o={})=>{stern(x,g+12,z,r*.72,c[1],9);stern(x,g+12,z,r*.38,W,6);ring(x,g,z,r*1.15,16,c[0],c[2]);ring(x,g,z,r*.7,12,W,c[1]);if(!o.ohne)decke(0,x,g+1,z,{r:r*.85,l:50,g:4,aus:18,c:c[1],c2:'#1c0e06'});spane(x,g+8,z,14,[W,c[0],c[1]],4.2);if(!o.luft){brocken(x,g+3,z,6,STEIN(),2);FX3.staub(x,g,z,9,ERDE(),1.5)}};
 // Aufladen: Licht sammelt sich an der Figur, kurz vor dem Schlag blitzt sie auf
 const lade=(T,f,k,s,c,h=16)=>{if(k>=s-2)return;if(f.b(1))ring(T.x,T.g,T.z,30,15,c[1],c[2],30);if(k%2===0)for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(20,32),y=rn(2,26);funke.lass(T.x+cos(a)*r,T.g+h+y-13,T.z+sin(a)*r,{l:11,vx:-cos(a)*r/11,vz:-sin(a)*r/11,vy:(13-y)/11,c:c[i],je(q,u){q.s=.7+1.2*u}})}if(f.b(s-5)){stern(T.x,T.g+h+8,T.z,14,c[0],6);spane(T.x,T.g+h,T.z,8,[W,c[0]],2.2)}};
 // Keil aus Licht vor einer stuermenden Figur, bleibt an ihr haengen, bis der Sturm endet
 const bug=(T,f,an,c,o={})=>{if(an){if(!f.we)f.we=bogen(3,T.x,T.g,T.z,Object.assign({l:9999,w:1,r0:10,r1:27,h:4,ki:0,st:13,c:c[1]},o));const w=f.we;w.x=T.x+T.C*4;w.y=T.g;w.z=T.z+T.I*4;w.a=T.a;w.d=1}else if(f.we){f.we.l=f.we.t+1;f.we=null}};
 const staubspur=(T,n=2)=>FX3.staub(T.x-T.C*10,T.g,T.z-T.I*10,n,ERDE(),1.3);
 // Zwei Zahnreihen schnappen zu. u 0 offen bis 1 zu
 const zaehne=(x,y,z,a,u,w,n,s,c)=>{if(w<=.02)return;const m=(n-1)/2;for(const o of[1,-1])for(let i=0;i<n;i++){const q=(i-m)*3.4*s,b=1-Math.abs(i-m)/n;kristall.zeig(x-sin(a)*q-cos(a)*(1-b)*7*s,y+o*(15-12.5*u)*s,z+cos(a)*q-sin(a)*(1-b)*7*s,{a,r:o>0?PI:0,s:[.95*w*s,(.8+.7*b)*w*s,.95*w*s],c})}};
 const hoch=(M,x,y,z,o)=>M.lass(x,y,z,Object.assign({l:26,vy:1,a:rn(0,6)},o));

 const E=[
  // 0 Glutritter: Feuer laeuft die Klinge hoch, der Hieb laesst einen Faecher aus Flammen stehen
  (T,f,k,c)=>{lade(T,f,k,18,c,20);if(k<18&&k%2)hoch(flamme,T.x-T.C*4+rn(-5,5),T.g+rn(14,34),T.z-T.I*4+rn(-5,5),{l:14,vy:.8,c:FEU[k%3],je(q,u){q.s=1.1*(1-u)}});
   if(f.b(18)){bogen(0,T.x,T.g+15,T.z,{a:T.a,w:1.25,r0:16,r1:62,h:4,l:15,c:'#ffd060',c2:'#ff5a18'});bogen(0,T.x,T.g+11,T.z,{a:T.a,w:1.05,r0:10,r1:46,h:3,l:11,c:W,c2:'#ffb040'});stern(T.x+T.C*34,T.g+14,T.z+T.I*34,34,'#ff8a20',9);decke(0,T.x+T.C*34,T.g+1,T.z+T.I*34,{r:30,l:54,g:3,aus:22,c:'#ff8a20',c2:'#1c0a04'});spane(T.x+T.C*18,T.g+12,T.z+T.I*18,18,FEU,5,{a:T.a,w:1.2});
    for(let i=0;i<kn(18);i++){const a=T.a+(i/(kn(18)-1)-.5)*2.2,r=22+(i*17)%38;flamme.lass(T.x+cos(a)*r,T.g+1,T.z+sin(a)*r,{l:rn(20,34),vy:rn(.2,.7),a,c:FEU[i%3],je(q,u){q.s=[1.5*(1-u),2*Math.min(1,q.t/4)*(1-u),1.5*(1-u)]}})}}},
  // 1 Bohrmaul: Erde spritzt, hinter ihm reisst eine Furche auf, am Ende bricht er heraus
  (T,f,k,c)=>{lade(T,f,k,19,c,12);const an=k>=19&&k<37;bug(T,f,an,c,{h:2,st:9,r1:24});if(an){staubspur(T,3);if(k%2)brocken(T.x-T.C*6,T.g+3,T.z-T.I*6,2,STEIN(),1.9);spane(T.x+T.C*20,T.g+9,T.z+T.I*20,2,GOLD,3,{a:T.a+PI,w:1.4});if(k%4===3)decke(0,T.x,T.g+1,T.z,{r:15,l:60,g:2,aus:24,c:'#f0a030',c2:'#2a1808'})}
   if(k>=19&&k<37)for(let i=0;i<3;i++){const a=k*.9+i*TAU/3;kristall.zeig(T.x+T.C*22-T.I*cos(a)*7,T.g+10+sin(a)*7,T.z+T.I*22+T.C*cos(a)*7,{a:T.a,n:-1.5,s:[.4,1.1,.4],c:i?c[0]:W})}
   if(f.b(49))wumms(T.x,T.g,T.z,36,c)},
  // 2 Sturmhorn: roter Keil vor den Hoernern, dann wirft er sein Opfer hoch
  (T,f,k,c)=>{lade(T,f,k,19,c);if(k<16&&k%7===3)staubspur(T,5);const an=k>=19&&k<38;bug(T,f,an,c);if(an){staubspur(T,2);if(k%3===0)brocken(T.x-T.C*8,T.g+2,T.z-T.I*8,1,STEIN(),1.5);if(k%2)spane(T.x-T.C*4,T.g+rn(6,20),T.z-T.I*4,1,c,3,{a:T.a+PI,w:.2,h:.1})}
   if(f.b(41)){const x=T.x+T.C*22,z=T.z+T.I*22;wumms(x,T.g,z,34,c);bogen(0,x,T.g+20,z,{a:T.a,w:.9,r0:4,r1:26,h:10,ki:1.3,l:13,c:W,c2:c[1]});spane(x,T.g+10,z,14,[W,...c.slice(0,2)],3.4,{h:2.4})}},
  // 3 Zwillingsklinge: Schattenrauch am alten und am neuen Ort, zwei gekreuzte Schnitte
  (T,f,k,c)=>{const rauch=()=>{for(let i=0;i<kn(12);i++){const a=rn(0,TAU);ball(T.x+cos(a)*rn(2,9),T.g+rn(3,24),T.z+sin(a)*rn(2,9),rn(4,8),i%3?'#5b2a8c':'#8a4ad0',{vx:cos(a)*.7,vz:sin(a)*.7,vy:rn(.2,.7),l:rn(18,30)})}ring(T.x,T.g,T.z,28,13,c[1],c[2])};lade(T,f,k,11,c);if(f.b(12))rauch();if(f.b(15)){rauch();stern(T.x,T.g+16,T.z,24,c[1],8)}
   for(const[n,q]of[[19,1],[28,-1]])if(f.b(n)){const x=T.x+T.C*8,z=T.z+T.I*8;bogen(0,x,T.g+14,z,{a:T.a,w:1.35,r0:8,r1:36,h:4,ki:q*.75,l:13,c:W,c2:c[1]});bogen(0,x,T.g+14,z,{a:T.a,w:1.1,r0:14,r1:44,h:4,ki:q*.75,l:10,c:c[0],c2:c[2]});stern(x+T.C*16,T.g+15,z+T.I*16,q>0?22:32,c[1],8);spane(x+T.C*16,T.g+14,z+T.I*16,q>0?8:14,c,3.8,{a:T.a+q*.9,w:.6})}},
  // 4 Frostlaeufer: Heulen in Wellen, Eiszacken wachsen neben der Spur, der letzte Biss splittert
  (T,f,k,c)=>{for(const n of[4,8,12])if(f.b(n)){ring(T.x,T.g,T.z,24+n*2,14,c[0],c[2]);if(n===8)bogen(5,T.x+T.C*14,T.g+26,T.z+T.I*14,{r0:3,r1:16,l:14,c:c[0]})}if(k<14&&k%3===0)ball(T.x+T.C*18,T.g+24,T.z+T.I*18,rn(2,4),W,{vx:T.C*.8,vz:T.I*.8,vy:.5,l:22});
   const an=k>=19&&k<37;bug(T,f,an,c);if(an){if(k%3===0){decke(4,T.x,T.g+1,T.z,{r:17,l:70,g:3,aus:26,c:c[1],c2:c[2]});for(const s of[1,-1])kristall.lass(T.x-T.I*s*13,T.g-2,T.z+T.C*s*13,{l:rn(34,48),a:rn(0,6),r:s*T.C*.3,c:k%2?c[1]:c[0],je(q,u){const w=glatt(q.t/4)*(u>.8?(1-u)/.2:1);q.s=[1.1*w,1.7*w,1.1*w]}})}ball(T.x-T.C*8,T.g+rn(4,12),T.z-T.I*8,rn(2.5,4.5),W,{vy:.2,l:22})}
   if(k>=42&&k<54)zaehne(T.x+T.C*20,T.g+14,T.z+T.I*20,T.a,glatt((k-42)/4),1-glatt((k-49)/5),5,.8,c[0]);
   if(f.b(46)){const x=T.x+T.C*20,z=T.z+T.I*20;stern(x,T.g+14,z,34,c[1],9);ring(x,T.g,z,34,15,c[0],c[2]);decke(4,x,T.g+1,z,{r:26,l:60,g:4,c:c[1],c2:c[2]});for(let i=0;i<8;i++){const a=i*TAU/8;kristall.lass(x,T.g+10,z,{l:22,vx:cos(a)*2,vz:sin(a)*2,vy:rn(1,2.2),schwer:.16,a,c:i%2?W:c[1],je(q,u){q.n+=.3;q.s=.55*(1-u)}})}}},
  // 5 Geistersprung: Abbilder bleiben in der Luft stehen, Seelen fliegen zum Helden
  (T,f,k,c)=>{lade(T,f,k,17,c);const an=k>=17&&k<35;if(an){if(k%3===2)geist.lass(T.x,T.g+16,T.z,{l:20,a:T.a,vy:.35,c:k%2?W:c[1],je(q,u){q.s=1.7*(1-u)}});for(let i=0;i<2;i++)ball(T.x-T.C*rn(4,12)+rn(-5,5),T.g+rn(6,24),T.z-T.I*rn(4,12)+rn(-5,5),rn(2.5,5),i?c[1]:'#8affc0',{vy:.4,l:24});if(k%4===1)spane(T.x,T.g+14,T.z,3,c,2.4,{a:T.a+PI,w:.5})}if(f.b(17)){ring(T.x,T.g,T.z,34,15,c[1],c[2]);decke(2,T.x,T.g+1,T.z,{r:22,l:36,g:5,aus:14,c:c[1],c2:c[2]})}
   if(f.b(35)){ring(T.x,T.g,T.z,38,16,c[0],c[2]);stern(T.x,T.g+14,T.z,30,c[1],9);const o=Wv.P[T.o];if(o)for(let i=0;i<5;i++)geist.lass(T.x+rn(-10,10),T.g+rn(10,26),T.z+rn(-10,10),{l:34+i*3,a:T.a,c:c[0],je(q,u){const h=.05+.22*u;q.x+=(o.x-q.x)*h;q.z+=(o.y*YS-q.z)*h;q.y+=(K3D.hAt(o.x,o.y)+22-q.y)*h;q.s=.75*(1-u*.7)}})}
   if(f.b(46)){const o=Wv.P[T.o];if(o){const x=o.x,z=o.y*YS,g=K3D.hAt(o.x,o.y);for(let i=0;i<6;i++){const a=i*TAU/6;hoch(kreuz,x+cos(a)*13,g+rn(4,14),z+sin(a)*13,{l:30,vy:.6,c:GRUEN[i%3],je(q,u){q.s=1.6*(1-u)}})}}}},
  // 6 Sargschlund: Schlingen aus Blut ziehen die Monster heran, dann faellt der Deckel zu
  (T,f,k,c)=>{lade(T,f,k,16,c);const x=T.x+T.C*20,z=T.z+T.I*20;if(k>=16&&k<31){for(const m of feinde(T.x,T.z,92,3)){for(let i=0;i<6;i++){const u=((i/6+k*.06)%1);funke.zeig(x+(m.x-x)*u,T.g+12+(m.h*.4-6)*u+sin(u*9+k*.5)*2,z+(m.z-z)*u,{s:1.7-.6*u,c:i%2?c[1]:c[0]})}if(k%4===0)spane(m.x,m.g+m.h*.4,m.z,2,c,1.8)}if(k%5===1)ring(x,T.g,z,30,12,c[1],c[2],30)}
   if(k>=27&&k<44)zaehne(x,T.g+15,z,T.a,glatt((k-27)/4),1-glatt((k-37)/6),7,1,W);if(f.b(31)){wumms(x,T.g,z,32,c,{luft:1});decke(1,x,T.g+1,z,{r:26,l:60,g:5,aus:24,c:c[1],c2:c[2]});for(let i=0;i<kn(10);i++)ball(x+rn(-6,6),T.g+rn(6,18),z+rn(-6,6),rn(2,4),i%2?c[1]:'#8a0c1c',{vx:rn(-1.4,1.4),vz:rn(-1.4,1.4),vy:rn(.6,1.8),l:24})}},
  // 7 Sturzgreif: Federn beim Aufstieg, eine Lichtsaeule zeigt das Ziel, Einschlag in Gold
  (T,f,k,c)=>{if(f.b(2)){ring(T.x,T.g,T.z,32,15,W,c[1]);FX3.staub(T.x,T.g,T.z,8,ERDE(),1.4)}if(k>=3&&k<20){if(k%2)feder.lass(T.x+rn(-8,8),T.g+8+k*2.4,T.z+rn(-8,8),{l:34,vy:-.5,vx:rn(-.4,.4),vz:rn(-.4,.4),a:rn(0,6),c:k%4>1?W:'#ffe9a0',je(q,u){q.a+=.08;q.r=.8*sin(q.t*.2);q.s=.8*(1-u*u)}});spane(T.x,T.g+10+k*2.4,T.z,1,GOLD,1)}
   if(k>=18&&k<23)for(const s of[1,-1])spane(T.x-T.I*s*9,T.g+34-(k-18)*6,T.z+T.C*s*9,2,[W,c[1]],1.6,{h:2});
   if(f.b(22)){const x=T.x+T.C*8,z=T.z+T.I*8;wumms(x,T.g,z,42,c);bogen(2,x,T.g,z,{w:PI,r0:18,r1:26,h:0,st:120,l:24,c:c[1]});decke(2,x,T.g+1.4,z,{r:36,l:50,g:5,aus:20,c:c[1],c2:c[2]});for(let i=0;i<9;i++){const a=i*TAU/9,v=rn(1,2);feder.lass(x,T.g+8,z,{l:rn(34,50),vx:cos(a)*v,vz:sin(a)*v,vy:rn(1.2,2.2),schwer:.05,a,c:i%2?W:'#ffd860',je(q,u){q.a+=.06;q.r=.7*sin(q.t*.14);q.s=.95*(1-u*u)}})}}},
  // 8 Blitzfaenger: Funken an den Spulen, dann springt der Blitz von Monster zu Monster
  (T,f,k,c)=>{lade(T,f,k,18,c,24);if(k<18&&k%4===2)blitz(T.x-T.C*6+rn(-7,7),T.g+20,T.z-T.I*6+rn(-7,7),18,1,c[k%8>3?0:1],6);if(f.b(17.5)){f.L=feinde(T.x,T.z,112,6);stern(T.x,T.g+34,T.z,32,c[1],9);stern(T.x,T.g+34,T.z,17,W,6);ring(T.x,T.g,T.z,70,17,c[1],c[2]);decke(0,T.x,T.g+1,T.z,{r:26,l:44,g:3,aus:18,c:c[1],c2:'#141e3a'})}
   if(k>=18&&f.L)f.L.forEach((m,i)=>{if(!f.b(18+i*3))return;const x=T.x,y=T.g+30,z=T.z,dx=m.x-x,dy=m.g+m.h*.5-y,dz=m.z-z,L=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dz,dx),n=-Math.acos(Math.max(-1,Math.min(1,dy/L)));for(let j=0;j<2;j++)zack.lass(x,y,z,{l:9+j*4,a,n,c:j?c[1]:W,je(q,u){const b=(j?2.6:1.5)*(1-u);q.s=[b,L/15*1.02,b]}});blitz(m.x,m.g,m.z,90,2.4,W,9);blitz(m.x,m.g,m.z,90,1.5,c[1],13);stern(m.x,m.g+m.h*.5,m.z,26,c[1],8);ring(m.x,m.g,m.z,22,12,c[1],c[2]);spane(m.x,m.g+m.h*.5,m.z,8,[W,c[1]],3.4)})},
  // 9 Borkenwache: der Schlag laesst Wurzeln aus dem Boden schiessen
  (T,f,k,c)=>{lade(T,f,k,20,c,22);if(k<20&&k%3===0)hoch(schwinge,T.x+rn(-12,12),T.g+rn(2,10),T.z+rn(-12,12),{vy:.9,c:c[1],je(q,u){q.a+=.1;q.s=.8*(1-u)}});if(f.b(20)){const x=T.x+T.C*14,z=T.z+T.I*14;wumms(x,T.g,z,46,c);
    const dorn=(x,z,g,h,w,l,i)=>kristall.lass(x,g-2,z,{l,a:rn(0,6),n:rn(-.35,.35),r:rn(-.35,.35),c:i%3?'#7a5230':'#5c8a34',je(q,u){const e=glatt(q.t/5)*(u>.8?(1-u)/.2:1);q.s=[w*e,h*e,w*e]}});
    for(let i=0;i<kn(16);i++){const a=i*TAU/kn(16)+rn(-.2,.2),r=20+(i%3)*14;dorn(T.x+cos(a)*r,T.z+sin(a)*r,T.g,rn(1.5,2.6),1.3,rn(40,56),i)}for(const m of feinde(T.x,T.z,56,6))for(let i=0;i<6;i++){const a=i*TAU/6;dorn(m.x+cos(a)*m.r*1.1,m.z+sin(a)*m.r*1.1,m.g,2.3,.95,66,i)}
    for(let i=0;i<10;i++){const a=rn(0,TAU);hoch(schwinge,T.x+cos(a)*20,T.g+8,T.z+sin(a)*20,{l:40,vx:cos(a),vz:sin(a),vy:1.6,schwer:.06,c:i%2?c[1]:c[0],je(q,u){q.a+=.12;q.s=.9*(1-u)}})}}},
  // 10 Wirbelklinge: Sicheln kreisen, der Wind zieht alles nach innen
  (T,f,k,c)=>{lade(T,f,k,18,c);const an=k>=18&&k<35;if(an){if((k-18)%4===0){const q=(k-18)/4;bogen(4,T.x,T.g+8+q*3,T.z,{a:k,w:1.7,r0:16,r1:38,h:3,l:14,c:q%2?W:c[1],c2:c[2]});ring(T.x,T.g,T.z,76,14,c[0],c[2],76)}for(let i=0;i<3;i++){const a=k*.55+i*TAU/3,r=70-((k*3+i*17)%52);ball(T.x+cos(a)*r,T.g+4+(70-r)*.3,T.z+sin(a)*r,rn(2,4),i?W:c[1],{vx:-sin(a)*2.4-cos(a)*1.8,vz:cos(a)*2.4-sin(a)*1.8,vy:.3,l:14});schwinge.zeig(T.x+cos(a)*30,T.g+12+i*5,T.z+sin(a)*30,{a:-a-1.6,s:1.1,c:i?c[0]:W})}}
   if(f.b(34)){ring(T.x,T.g,T.z,54,16,W,c[1]);stern(T.x,T.g+14,T.z,30,c[1],8);spane(T.x,T.g+12,T.z,16,[W,...c.slice(0,2)],4.4,{h:.3})}},
  // 11 Sturmkeiler: Staubwand und Brocken, am Ende reisst er den Boden hoch
  (T,f,k,c)=>{lade(T,f,k,17,c,12);if(k<15&&k%6===2){staubspur(T,5);brocken(T.x-T.C*12,T.g+2,T.z-T.I*12,2,STEIN(),1.4)}const an=k>=17&&k<36;bug(T,f,an,c,{r1:32,st:16});if(an){staubspur(T,3);if(k%2)brocken(T.x-T.C*6-T.I*rn(-10,10),T.g+2,T.z-T.I*6+T.C*rn(-10,10),2,STEIN(),2);if(k%5===0)decke(0,T.x,T.g+1,T.z,{r:19,l:52,g:2,aus:22,c:c[1],c2:'#2a1408'})}
   if(f.b(42)){const x=T.x+T.C*22,z=T.z+T.I*22;wumms(x,T.g,z,46,c);brocken(x,T.g+4,z,9,STEIN(),2.6);for(const m of feinde(T.x,T.z,50,5)){bogen(2,m.x,m.g,m.z,{w:PI,r0:8,r1:12,h:0,st:54,l:16,c:c[1]});spane(m.x,m.g+6,m.z,8,c,2.6,{h:2.4})}}},
  // 12 Kuerbisschlund: ein Riesenmaul schnappt zu, dann kaut er und spuckt gluehende Kerne
  (T,f,k,c)=>{lade(T,f,k,17,c,20);const x=T.x+T.C*24,z=T.z+T.I*24;if(k>=11&&k<26)zaehne(x,T.g+16,z,T.a,glatt((k-12)/5),glatt((k-10)/3)*(1-glatt((k-20)/6)),7,1.15,k%2?c[0]:'#ffd060');if(f.b(17)){wumms(x,T.g,z,34,c,{luft:1,ohne:1});spane(x,T.g+16,z,14,FEU,3.6)}
   if(k>=25&&k<41&&k%5===0){ball(T.x+T.C*12,T.g+22,T.z+T.I*12,rn(2,3.4),c[1],{vy:.4,l:18});spane(T.x+T.C*12,T.g+20,T.z+T.I*12,3,FEU,1.8)}
   if(f.b(40)){for(let i=0;i<kn(9);i++)ball(T.x+T.C*16,T.g+26,T.z+T.I*16,rn(3,6),i%3?'#9ade50':'#ffb040',{vx:T.C*rn(.6,1.8)+rn(-.4,.4),vz:T.I*rn(.6,1.8)+rn(-.4,.4),vy:rn(.2,.9),l:rn(22,34)});for(let i=0;i<5;i++)hoch(kreuz,T.x+rn(-12,12),T.g+rn(8,20),T.z+rn(-12,12),{l:28,vy:.6,c:GRUEN[i%3],je(q,u){q.s=1.5*(1-u)}})}},
  // 13 Kerkermeister: die Eisenkugel zieht einen vollen Kreis
  (T,f,k,c)=>{lade(T,f,k,18,c,20);if(k>=18&&k<=28){const w=T.a+1.57-(k-18)/9*6.6,x=T.x+cos(w)*44,z=T.z+sin(w)*44;if(f.b(18))bogen(4,T.x,T.g+10,T.z,{a:T.a+1.57,w:2.6,r0:24,r1:58,h:3,l:15,c:c[0],c2:c[2]});for(let i=0;i<2;i++)ball(x+rn(-4,4),T.g+rn(4,12),z+rn(-4,4),rn(3,5),i?ERDE():c[1],{vy:.4,l:20});spane(x,T.g+8,z,3,[W,c[0],c[1]],3,{a:w-1.57,w:.5});if(k%3===0)FX3.staub(x,T.g,z,3,ERDE(),1.2)}
   if(f.b(23)){ring(T.x,T.g,T.z,66,17,c[0],c[2]);ring(T.x,T.g,T.z,44,13,W,c[1]);decke(0,T.x,T.g+1,T.z,{r:44,l:50,g:3,aus:20,c:c[1],c2:'#0c2420'})}if(f.b(28)){const x=T.x+T.C*24,z=T.z+T.I*24;stern(x,T.g+8,z,24,c[1],8);brocken(x,T.g+3,z,6,STEIN(),2)}},
  // 14 Schattenarm: Schatten quillt aus dem Boden, das Monster wird gepackt und aufgeschlagen
  (T,f,k,c)=>{lade(T,f,k,16,c,20);const x=T.x+T.C*30,z=T.z+T.I*30;if(f.b(16)){decke(3,x,T.g+1,z,{r:26,l:44,g:5,aus:16,c:c[1],c2:c[2]});stern(x,T.g+16,z,26,c[1],8);ring(x,T.g,z,30,13,c[1],c[2],28)}if(k>=16&&k<31){for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(6,18);ball(x+cos(a)*r,T.g+2,z+sin(a)*r,rn(3,5.5),i?'#4a1a8a':c[1],{vx:-cos(a)*.5,vz:-sin(a)*.5,vy:rn(.8,1.8),l:22})}}
   if(f.b(31)){wumms(x,T.g,z,44,c);decke(3,x,T.g+1,z,{r:36,l:60,g:3,aus:26,c:c[1],c2:c[2]});for(let i=0;i<10;i++){const a=i*TAU/10+rn(-.2,.2);kristall.lass(x+cos(a)*15,T.g-2,z+sin(a)*15,{l:rn(24,36),r:-sin(a)*0,n:0,a,c:i%2?'#5a20a0':c[1],je(q,u){const e=glatt(q.t/4)*(1-glatt((u-.6)/.4));q.s=[.9*e,2.3*e,.9*e]}})}}},
  // 15 Bannerloewe: Schallwellen aus dem Maul, goldener Bannkreis und Licht auf allen Freunden
  (T,f,k,c)=>{lade(T,f,k,18,c,20);for(const n of[18,22,26,30])if(f.b(n)){ring(T.x,T.g,T.z,56+(n-18)*3,17,n%8===2?c[0]:c[1],c[2]);bogen(3,T.x,T.g+4,T.z,{a:T.a,w:.75,r0:16+(n-18),r1:62,h:8,st:16,l:15,c:n%8===2?W:c[1]})}
   if(f.b(17.5)){stern(T.x+T.C*16,T.g+24,T.z+T.I*16,36,c[1],10);decke(2,T.x,T.g+1.2,T.z,{r:58,l:56,g:7,aus:22,c:c[1],c2:c[2]});spane(T.x+T.C*14,T.g+22,T.z+T.I*14,14,[W,...c.slice(0,2)],4.6,{a:T.a,w:.8});
    const o=Wv.P[T.o];for(const p of Wv.P)if(p&&!p.down&&!p.gone&&o&&p.team===o.team&&Math.hypot(p.x-T.x,p.y*YS-T.z)<150){const x=p.x,z=p.y*YS,g=K3D.hAt(p.x,p.y);bogen(2,x,g,z,{w:PI,r0:12,r1:17,h:0,st:90,l:30,c:c[1]});ring(x,g,z,30,17,c[0],c[2]);for(let i=0;i<8;i++){const a=i*TAU/8;hoch(funke,x+cos(a)*13,g+rn(2,12),z+sin(a)*13,{l:34,vy:1,c:i%2?c[0]:'#5ce0a0',je(q,u){q.s=1.7*(1-u)}})}}}},
  // 16 Kronjaeger: Sprung mit violettem Schweif, dreimal schlagen die Zaehne zu
  (T,f,k,c)=>{lade(T,f,k,12,c);if(k>=12&&k<21){for(let i=0;i<2;i++)ball(T.x-T.C*rn(2,10),T.g+rn(10,24),T.z-T.I*rn(2,10),rn(2.6,4.6),i?c[1]:c[0],{vy:.15,l:20});spane(T.x-T.C*8,T.g+16,T.z-T.I*8,2,GOLD,1.6,{a:T.a+PI,w:.5})}if(f.b(12)){ring(T.x,T.g,T.z,32,14,c[0],c[2]);FX3.staub(T.x,T.g,T.z,6,ERDE(),1.3)}
   const x=T.x+T.C*20,z=T.z+T.I*20;for(const n of[21,26,31]){if(k>=n-3&&k<n+6)zaehne(x,T.g+16,z,T.a,glatt((k-n+3)/3),1-glatt((k-n-2)/4),5,n===21?1:.75,n===21?W:c[0]);if(f.b(n)){const g=n===21;stern(x,T.g+16,z,g?38:22,c[1],g?10:7);if(g)ring(x,T.g,z,36,15,'#ffd860',c[2]);spane(x,T.g+16,z,g?14:7,[W,c[1],'#ffd860'],g?4.2:3)}}
   if(f.b(33))for(let i=0;i<5;i++){const a=i*TAU/5;hoch(kristall,x+cos(a)*11,T.g+34,z+sin(a)*11,{l:26,vy:.5,c:'#ffd860',je(q,u){q.s=[.7*(1-u),1.1*(1-u),.7*(1-u)]}})}}];

 // Anmelden: Schluessel, Held, Bild-Funktion, Ende. Auch fuer die dritte Form (effekte3d_kumpan3.js)
 const neu3=(key,ci,fn,e)=>P(key,(p,m,g,z,k)=>{const a=tier(p.o);if(!a||a.act!=='special'&&k>2&&k<e){if(m.we){m.we.l=m.we.t;m.we=null}return}
  if(m.k===k)return;m.k=k;m.B=m.B||{};m.b=m.b||(n=>k0>=n&&!m.B[n]&&(m.B[n]=1));k0=k;const w=typeof a.aim==='number'&&a.act==='special'?a.aim:p.col||0,T={x:a.x,z:a.y*YS,g:K3D.hAt(a.x,a.y),a:w,C:cos(w),I:sin(w),o:p.o};fn(T,m,k,F[ci]);if(m.we&&k>=e){m.we.l=m.we.t;m.we=null}});let k0=0;
 E.forEach((fn,ci)=>neu3('wk'+ci,ci,fn,S[ci].e));FX3.KUM={F,glatt,feinde,wumms,lade,bug,staubspur,zaehne,hoch,neu:neu3};
 // Verwandlung beim zweiten und dritten Kauf: Lichtsaeule in den Farben des Helden, Splitter der alten Form fliegen weg
 P('wevo',(p,f,g,z,k,neu)=>{const o=Wv.P[p.o],c=F[o?o.ci:0];if(neu){bogen(2,p.x,g,z,{w:PI,r0:20,r1:28,h:0,st:130,l:44,c:c[1]});ring(p.x,g,z,56,20,c[0],c[2]);decke(2,p.x,g+1,z,{r:34,l:60,g:6,aus:24,c:c[1],c2:c[2]});stern(p.x,g+20,z,60,c[1],13);stern(p.x,g+20,z,34,W,9);for(let i=0;i<9;i++){const a=i*TAU/9;kristall.lass(p.x,g+12,z,{l:32,vx:cos(a)*2,vz:sin(a)*2,vy:rn(1.4,2.6),schwer:.12,a,c:i%2?W:c[1],je(q,u){q.n+=.25;q.s=.7*(1-u)}})}}
  if(f.l!==k){f.l=k;if(k<36&&k%2===0){const a=k*.5;for(const s of[0,PI])funke.lass(p.x+cos(a+s)*(24-k*.4),g+k*1.2,z+sin(a+s)*(24-k*.4),{l:20,vy:.8,c:s?c[0]:c[1],je(q,u){q.s=2*(1-u)}})}if(k===24){ring(p.x,g,z,44,16,W,c[1]);spane(p.x,g+18,z,18,[W,c[0],c[1]],4.4)}}});

 // Vom Bannerloewen gestaerkt: goldene und gruene Funken steigen am Helden auf (p.wk, auch beim Gast)
 {const h0=FX3.held;FX3.held=function(p,s,S,art,o){const r=h0.call(FX3,p,s,S,art,o);if(Wv&&Wv.srv&&!p.down&&WAREN.mut(p)){const t=bt();if(t%4===0){const a=rn(0,TAU);funke.lass(o.x+cos(a)*13,o.y+rn(1,10),o.z+sin(a)*13,{l:30,vy:.9,c:t%8?'#ffd860':'#5ce0a0',je(q,u){q.s=1.5*(1-u)}})}if(t%40===0)ring(o.x,o.y,o.z,20,16,'#ffd860','#0e6a48')}return r}}
})();
