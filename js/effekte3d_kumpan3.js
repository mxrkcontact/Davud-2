// Fallen Thrones - SURVIVAL: EFFEKTE DER SPEZIALATTACKEN DER DRITTEN THRONLING-FORM IN 3D. Nur Bild, nie Spielregel (Regeln: TU3 in begleiter_spezial.js)
// =====================================================================================
// Ein Effekt je Attacke: a_wl0 bis a_wl16. Aufbau und Werkzeug wie bei der zweiten Form (effekte3d_kumpan.js, FX3.KUM): T = Ort und Blick des Thronlings, f Gedaechtnis, k Bild der Attacke, c Farben des Helden [hell, voll, dunkel].
// Alles liest nur, was auch der Online-Gast kennt: Ort und Blick der Figur und die Monster in der Naehe.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.KUM)return;
 const{decke,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS}=FX3.W,{ring,blitz,funke,flamme,kristall,kreuz,geist,feder,zack,wolke,schwinge,FEU,GRUEN,GOLD}=FX3.SRV,{F,glatt,feinde,wumms,lade,bug,staubspur,zaehne,hoch,neu}=FX3.KUM,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 // Punkt vor der Figur: d nach vorn, s nach rechts
 const vor=(T,d,s=0)=>({x:T.x+T.C*d-T.I*s,z:T.z+T.I*d+T.C*s});
 const E=[];

 // 0 Glutkoenig: das Schwert faehrt in den Boden, eine Wand aus Feuer rollt nach vorn
 E[0]=(T,f,k,c)=>{lade(T,f,k,20,c,26);if(k<20&&k%2)hoch(flamme,T.x-T.C*4+rn(-8,8),T.g+rn(16,44),T.z-T.I*4+rn(-8,8),{l:15,vy:.9,c:FEU[k%3],je(q,u){q.s=1.3*(1-u)}});
  if(f.b(20)){const p=vor(T,22);wumms(p.x,T.g,p.z,36,c);bogen(0,T.x,T.g+16,T.z,{a:T.a,w:.5,r0:12,r1:44,h:16,ki:1.4,l:13,c:W,c2:c[1]})}
  if(k>=21&&k<=37){const d=14+(k-22)*7,n=kn(7);for(let i=0;i<n;i++){const s=(i/(n-1)-.5)*40,p=vor(T,d-Math.abs(s)*.2,s),h=1-Math.abs(s)/60;flamme.lass(p.x,T.g,p.z,{l:rn(22,34),vy:.25,a:rn(0,6),c:FEU[(i+k)%3],je(q,u){const w=Math.min(1,q.t/3)*(1-u);q.s=[4.4*w*h,5.6*w*h,4.4*w*h]}})}
   if(k%2===0){const p=vor(T,d);decke(0,p.x,T.g+1,p.z,{r:19,l:60,g:2,aus:26,c:c[1],c2:'#1c0a04'});spane(p.x,T.g+10,p.z,5,FEU,3.4,{h:1.8});if(k%4===0)brocken(p.x,T.g+3,p.z,2,STEIN(),1.8)}
   if(f.b(36)){const p=vor(T,112);stern(p.x,T.g+16,p.z,36,c[1],10);ring(p.x,T.g,p.z,40,16,c[0],c[2]);spane(p.x,T.g+12,p.z,16,FEU,4.4)}}};

 // 1 Bohrkoloss: Loch beim Abtauchen, ein Erdwall laeuft zum Ziel, dort bricht der Boden auf
 E[1]=(T,f,k,c)=>{if(k<10)lade(T,f,k,12,c,14);if(k>=11&&k<17){const p=vor(T,20);brocken(p.x,T.g+4,p.z,2,ERDE(),2.4);FX3.staub(p.x,T.g,p.z,3,ERDE(),1.4)}if(f.b(14)){const p=vor(T,20);decke(0,p.x,T.g+1,p.z,{r:24,l:70,g:4,aus:26,c:c[1],c2:'#1c0e06'})}
  if(k>=17&&k<30){for(let i=0;i<kn(3);i++)kristall.lass(T.x+rn(-7,7),T.g-2,T.z+rn(-7,7),{l:20,vy:0,a:rn(0,6),c:i%2?'#6a5038':'#8a6a48',je(q,u){const w=Math.min(1,q.t/4)*(1-u);q.s=[3.6*w,1.5*w,3.6*w]}});brocken(T.x,T.g+5,T.z,1,ERDE(),1.7);if(k%4===0)decke(0,T.x,T.g+1,T.z,{r:15,l:56,g:2,aus:22,c:c[1],c2:'#2a1808'})}
  if(f.b(31)){wumms(T.x,T.g,T.z,48,c);for(let i=0;i<kn(12);i++){const a=i/12*TAU+rn(-.1,.1),r=rn(20,30);kristall.lass(T.x+cos(a)*r,T.g-3,T.z+sin(a)*r,{l:rn(34,46),vy:0,a,n:.6,c:i%2?'#8a6a48':'#5a4430',je(q,u){const w=Math.min(1,q.t/3)*Math.min(1,(1-u)*3);q.s=[3*w,3.4*w,3*w]}})}brocken(T.x,T.g+10,T.z,12,ERDE(),3.4);spane(T.x,T.g+20,T.z,20,GOLD,5.4,{h:2.6})}
  if(k>=30&&k<38)for(let i=0;i<3;i++){const a=k*.8+i*TAU/3,h=(k-29)*7;bogen(0,T.x,T.g+h*.7,T.z,{a,w:.6,r0:10,r1:22+k-30,h:6,l:6,c:c[0],c2:c[1]})}if(f.b(38)){ring(T.x,T.g,T.z,72,16,c[0],c[2]);FX3.staub(T.x,T.g,T.z,14,ERDE(),2)}};

 // 2 Hornkoenig: vier Reihen Steinhoerner brechen nacheinander aus dem Boden, jede Reihe breiter
 E[2]=(T,f,k,c)=>{lade(T,f,k,22,c,26);if(f.b(22)){const p=vor(T,14);wumms(p.x,T.g,p.z,34,c)}
  for(let i=0;i<4;i++)if(f.b(24+i*4)){const d=28+i*22,n=3+i;for(let j=0;j<n;j++){const a=T.a+(j/(n-1)-.5)*1.12,q=d+rn(-3,3),x=T.x+cos(a)*q,z=T.z+sin(a)*q,s=rn(.9,1.15);kristall.lass(x,T.g-4,z,{l:40,vy:0,a,n:.38,c:j%2?'#e2d6b4':'#c8b68c',je(e,u){const w=Math.min(1,e.t/3.5)*Math.min(1,(1-u)*4);e.s=[3.2*s*w,6.4*s*w,3.2*s*w]}});flamme.lass(x,T.g,z,{l:22,vy:.3,a,c:FEU[j%3],je(e,u){e.s=3*Math.min(1,e.t/3)*(1-u)}});brocken(x,T.g+4,z,2,STEIN(),2.2)}
   const p=vor(T,d);decke(0,p.x,T.g+1,p.z,{r:14+i*6,l:60,g:3,aus:24,c:c[1],c2:'#1c0a06'});spane(p.x,T.g+10,p.z,6,FEU,3.8,{h:2})}};

 // 3 Neunklinge: Rauch und gekreuzte Schnitte an vier Orten, am Ende ein Rad aus Klingen
 E[3]=(T,f,k,c)=>{const rauch=n=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU);ball(T.x+cos(a)*rn(2,9),T.g+rn(3,26),T.z+sin(a)*rn(2,9),rn(4,8),i%3?'#5b2a8c':'#8a4ad0',{vx:cos(a)*.8,vz:sin(a)*.8,vy:rn(.2,.7),l:rn(16,26)})}ring(T.x,T.g,T.z,26,12,c[1],c[2])};lade(T,f,k,11,c,14);if(f.b(11))rauch(10);
  for(let i=0;i<4;i++){if(f.b(15+i*8)){rauch(8);const p=vor(T,18);for(const s of[-1,1])bogen(0,T.x,T.g+16,T.z,{a:T.a,w:1.1,r0:10,r1:38,h:13*s,ki:.5*s,l:11,c:W,c2:c[1]});stern(p.x,T.g+16,p.z,26,c[1],8);spane(p.x,T.g+14,p.z,8,[W,c[0],c[1]],4)}if(i<3&&f.b(20+i*8))rauch(6)}
  if(k>=45&&k<54){for(let i=0;i<3;i++)bogen(0,T.x,T.g+10+i*7,T.z,{a:k*.95+i*2.1,w:.9,r0:18,r1:46,h:3,l:7,c:i?c[0]:W,c2:c[1]})}if(f.b(46)){wumms(T.x,T.g,T.z,44,c,{ohne:1});spane(T.x,T.g+16,T.z,18,[W,c[0],c[1]],5)}};

 // Strahl von Punkt zu Punkt aus einem langen Kristall. w Breite, nur fuer dieses Bild
 const strahl=(x,y,z,X,Y,Z,w,c)=>{const dx=X-x,dy=Y-y,dz=Z-z,L=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dz,dx),n=-Math.acos(Math.max(-1,Math.min(1,dy/L)));kristall.zeig(x+dx*.3,y+dy*.3,z+dz*.3,{a,n,c,s:[w,L/13.4,w]})};
 const zackig=(x,y,z,X,Y,Z,w,c,l)=>{const dx=X-x,dy=Y-y,dz=Z-z,L=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dz,dx),n=-Math.acos(Math.max(-1,Math.min(1,dy/L)));zack.lass(x,y,z,{l,a,n,c,je(q,u){const b=w*(1-u);q.s=[b,L/15*1.02,b]}})};
 // 4 Fenriswolf: Heulen, ein Ring aus Eis waechst nach aussen, dann zerspringt alles
 E[4]=(T,f,k,c)=>{lade(T,f,k,20,c,24);for(const n of[20,26,32])if(f.b(n)){ring(T.x,T.g,T.z,60+(n-20)*4,18,c[0],c[2]);bogen(5,T.x+T.C*12,T.g+44,T.z+T.I*12,{r0:4,r1:22,l:16,c:c[0]})}
  for(let i=0;i<4;i++)if(f.b(21+i*4)){const r=24+i*24,n=kn(8+i*3);decke(4,T.x,T.g+1,T.z,{r:r+12,l:54,g:6,aus:22,c:c[1],c2:c[2]});for(let j=0;j<n;j++){const a=(j+(i%2)*.5)/n*TAU,x=T.x+cos(a)*r,z=T.z+sin(a)*r;kristall.lass(x,T.g-3,z,{l:40-i*3,vy:0,a,n:.35,c:j%2?c[1]:c[0],je(q,u){const w=glatt(q.t/4)*(u>.86?(1-u)/.14:1);q.s=[1.7*w,(2.6+i*.3)*w,1.7*w]}})}}
  if(k>19&&k<40&&k%2)ball(T.x+rn(-70,70),T.g+rn(10,40),T.z+rn(-70,70),rn(2,4),W,{vx:2,vz:1,vy:-.3,l:20});
  if(f.b(42)){wumms(T.x,T.g,T.z,54,c,{ohne:1});for(const m of feinde(T.x,T.z,112,9)){stern(m.x,m.g+m.h*.5,m.z,28,c[1],8);for(let i=0;i<5;i++){const a=i*TAU/5+rn(0,1);kristall.lass(m.x,m.g+12,m.z,{l:24,vx:cos(a)*2.4,vz:sin(a)*2.4,vy:rn(1.2,2.6),schwer:.16,a,c:i%2?W:c[1],je(q,u){q.n+=.3;q.s=.8*(1-u)}})}}spane(T.x,T.g+16,T.z,20,[W,c[0],c[1]],6)}};

 // 5 Seelenhirsch: gruene Faeden zu jedem Opfer, Seelen fliegen heran, am Ende ein Stoss
 E[5]=(T,f,k,c)=>{lade(T,f,k,20,c,30);const Y=T.g+46;if(f.b(20)){f.L=feinde(T.x,T.z,112,7);ring(T.x,T.g,T.z,80,20,c[1],c[2]);decke(2,T.x,T.g+1,T.z,{r:46,l:46,g:6,aus:16,c:c[1],c2:c[2]})}
  if(k>=20&&k<46&&f.L){for(const m of f.L)for(let i=0;i<5;i++){const u=(i/5+k*.05)%1,v=1-u;funke.zeig(m.x+(T.x-m.x)*u,m.g+m.h*.5+(Y-m.g-m.h*.5)*u+sin(u*8+k*.4)*3,m.z+(T.z-m.z)*u,{s:.9+1.1*v,c:i%2?c[1]:c[0]})}
   if(k%6===2)for(const m of f.L){geist.lass(m.x,m.g+m.h*.6,m.z,{l:26,a:Math.atan2(T.z-m.z,T.x-m.x),c:W,je(q,u){const h=.04+.2*u;q.x+=(T.x-q.x)*h;q.z+=(T.z-q.z)*h;q.y+=(Y-q.y)*h;q.s=1.25*(1-u*.7)}});stern(m.x,m.g+m.h*.5,m.z,14,c[1],6)}}
  if(f.b(46)){const p=vor(T,10);wumms(p.x,T.g,p.z,56,c,{luft:1});decke(2,p.x,T.g+1.2,p.z,{r:50,l:50,g:5,aus:20,c:c[1],c2:c[2]});for(let i=0;i<8;i++){const a=i*TAU/8;geist.lass(p.x,T.g+16,p.z,{l:26,vx:cos(a)*2.8,vz:sin(a)*2.8,vy:.3,a,c:i%2?W:c[1],je(q,u){q.s=1.3*(1-u)}})}const o=Wv.P[T.o];if(o){const g=K3D.hAt(o.x,o.y);for(let i=0;i<6;i++){const a=i*TAU/6;hoch(kreuz,o.x+cos(a)*13,g+rn(4,14),o.y*YS+sin(a)*13,{l:30,vy:.6,c:GRUEN[i%3],je(q,u){q.s=1.6*(1-u)}})}}}};

 // 7 Sonnengreif: Licht sammelt sich, dann ein breiter Strahl, der dem Ziel folgt
 E[7]=(T,f,k,c)=>{if(f.b(2)){ring(T.x,T.g,T.z,34,15,W,c[1]);FX3.staub(T.x,T.g,T.z,8,ERDE(),1.4)}const m=vor(T,16),y=T.g+36;if(k<24&&k>8){for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(22,40),q=rn(-14,18);funke.lass(m.x+cos(a)*r,y+q,m.z+sin(a)*r,{l:10,vx:-cos(a)*r/10,vz:-sin(a)*r/10,vy:-q/10,c:c[i],je(e,u){e.s=.9+1.6*u}})}ball(m.x,y,m.z,2+(k-8)*.35,'#fff0a0',{l:3,vy:0})}
  if(k>=24&&k<50){const L=140,e=vor(T,L),w=1+.18*sin(k*1.9),g=K3D.hAt(e.x,e.z/YS)+3;strahl(m.x,y,m.z,e.x,g,e.z,1.9*w,'#fff2a8');for(let i=0;i<9;i++){const u=((i/9+k*.045)%1),q=k*.5+i*1.4,p=vor(T,16+u*(L-16),cos(q)*8);funke.zeig(p.x,y+(g-y)*u+sin(q)*8,p.z,{s:1.7,c:i%2?c[1]:'#ffb020'})}if(k%2===0){const d=rn(34,L-10),p=vor(T,d,rn(-8,8)),h=K3D.hAt(p.x,p.z/YS);flamme.lass(p.x,h,p.z,{l:20,vy:.4,a:rn(0,6),c:k%4?'#ffd040':'#fff0a0',je(q,u){q.s=2.6*Math.min(1,q.t/3)*(1-u)}});spane(p.x,h+8,p.z,3,GOLD,3,{h:2})}if(k%5===0){const p=vor(T,30+((k*17)%100));decke(2,p.x,K3D.hAt(p.x,p.z/YS)+1,p.z,{r:20,l:40,g:3,aus:18,c:c[1],c2:c[2]})}
   if(k%4===0)for(const q of feinde(T.x,T.z,150,9)){const v=(q.x-T.x)*T.C+(q.z-T.z)*T.I,s=Math.abs((q.z-T.z)*T.C-(q.x-T.x)*T.I);if(v>0&&s<13+q.r*.7)stern(q.x,q.g+q.h*.5,q.z,20,c[1],6)}stern(m.x,y,m.z,16+4*sin(k),k%2?W:c[1],3)}
  if(f.b(24)){stern(m.x,y,m.z,40,c[1],9);ring(T.x,T.g,T.z,54,16,c[0],c[2])}};

 // 8 Gewitterkoenig: dunkle Wolken ziehen auf, sieben Blitze vom Himmel
 E[8]=(T,f,k,c)=>{lade(T,f,k,18,c,40);if(k<18&&k%4===2)blitz(T.x+rn(-10,10),T.g+34,T.z+rn(-10,10),24,1.2,c[k%8>3?0:1],6);if(k>=6&&k<60){const w=glatt((k-6)/9)*(1-glatt((k-52)/8));for(let i=0;i<4;i++){const a=i*1.571+k*.012,r=38;wolke.zeig(T.x+cos(a)*r,T.g+112+(i%2)*7,T.z+sin(a)*r,{a:i*1.3,s:[2.7*w,1.8*w,2.7*w],c:i%2?'#7f8cc0':'#5c6796'})}}
  if(f.b(18)){stern(T.x,T.g+56,T.z,40,c[1],9);ring(T.x,T.g,T.z,86,18,c[1],c[2]);decke(0,T.x,T.g+1,T.z,{r:30,l:50,g:3,aus:18,c:c[1],c2:'#141e3a'})}
  for(let i=0;i<7;i++)if(f.b(18+i*6)){const L=feinde(T.x,T.z,108,7),m=L[i%Math.max(1,L.length)];zackig(T.x,T.g+56,T.z,T.x+rn(-20,20),T.g+104,T.z+rn(-20,20),2.2,c[1],10);if(!m)continue;blitz(m.x,m.g,m.z,104,4.2,W,9);blitz(m.x,m.g,m.z,104,2.6,c[1],14);stern(m.x,m.g+m.h*.4,m.z,34,c[1],8);stern(m.x,m.g+m.h*.4,m.z,18,W,5);ring(m.x,m.g,m.z,30,13,c[1],c[2]);decke(0,m.x,m.g+1,m.z,{r:20,l:50,g:2,aus:20,c:c[1],c2:'#141e3a'});spane(m.x,m.g+8,m.z,10,[W,c[1]],4.4,{h:2})}};

 // vorn: das Monster, auf das die Figur am ehesten schaut (auch der Gast findet so das Ziel)
 const vorn=(T,R)=>{let b=null,s=1e9;for(const m of feinde(T.x,T.z,R,20)){const w=Math.abs(Math.atan2(sin(Math.atan2(m.z-T.z,m.x-T.x)-T.a),cos(Math.atan2(m.z-T.z,m.x-T.x)-T.a))),q=w*90+m.d*.3;if(q<s){s=q;b=m}}return b};
 // 9 Waldhueter: ein Riesenbaum waechst vor ihm aus dem Boden, zweimal geht eine Welle aus Licht von ihm aus
 E[9]=(T,f,k,c)=>{lade(T,f,k,22,c,30);const p=vor(T,42),g=K3D.hAt(p.x,p.z/YS);if(f.b(22)){const q=vor(T,16);wumms(q.x,T.g,q.z,32,c);decke(0,p.x,g+1,p.z,{r:44,l:90,g:5,aus:30,c:c[1],c2:'#2a1a0c'});for(let i=0;i<kn(9);i++){const a=i/9*TAU,r=rn(26,42);kristall.lass(p.x+cos(a)*r,g-3,p.z+sin(a)*r,{l:rn(40,52),vy:0,a:a+PI,n:.5,c:i%2?'#7e5a3c':'#5a3c28',je(e,u){const w=glatt(e.t/6)*(u>.85?(1-u)/.15:1);e.s=[1.6*w,3.2*w,1.6*w]}})}}
  if(k>=22&&k<62){const w=glatt((k-22)/9)*(1-glatt((k-54)/7)),h=1+.05*sin(k*.5);kristall.zeig(p.x,g+2,p.z,{a:.4,s:[4.4*w,7.6*w,4.4*w],c:'#7e5a3c'});for(let i=0;i<7;i++){const a=i*1.05+.3,r=i?17:0,y=i?52+(i%2)*9:68;ball(p.x+cos(a)*r*w,g+y*w,p.z+sin(a)*r*w,(i?14:18)*w*h,i%3===0?'#98d454':i%2?'#5a9a34':'#3a6e2a',{l:2,vy:0})}for(let i=0;i<5;i++){const a=i*1.257;funke.zeig(p.x+cos(a)*24*w,g+44*w+sin(k*.2+i)*2,p.z+sin(a)*24*w,{s:2.6*w,c:'#d8ff70'})}}
  for(const t of[34,46])if(f.b(t)){ring(p.x,g,p.z,66,18,c[0],c[2]);decke(2,p.x,g+1.2,p.z,{r:46,l:30,g:5,aus:14,c:c[1],c2:c[2]});for(let i=0;i<6;i++){const a=i*TAU/6;hoch(kreuz,p.x+cos(a)*26,g+rn(6,20),p.z+sin(a)*26,{l:30,vy:.7,c:GRUEN[i%3],je(q,u){q.s=1.6*(1-u)}})}for(const m of feinde(p.x,p.z,56,8))stern(m.x,m.g+m.h*.5,m.z,18,c[1],7)}};

 // 10 Sturmsense: ein Wirbelsturm loest sich und wandert nach vorn
 E[10]=(T,f,k,c)=>{lade(T,f,k,20,c,34);if(k>=12&&k<21&&k%2)bogen(0,T.x,T.g+30,T.z,{a:k*1.3,w:1.2,r0:16,r1:44,h:4,l:8,c:W,c2:c[1]});if(f.b(20)){ring(T.x,T.g,T.z,54,15,c[0],c[2]);stern(T.x+T.C*18,T.g+30,T.z+T.I*18,30,c[0],8)}
  if(k>=21&&k<=56){const p=vor(T,18+(k-22)*2.7),g=K3D.hAt(p.x,p.z/YS),w=glatt((k-20)/5);for(let i=0;i<6;i++)bogen(0,p.x+sin(k*.4+i)*2,g+4+i*12*w,p.z+cos(k*.4+i)*2,{a:-k*.75+i*1.1,w:1.7,r0:(5+i*4.4)*w,r1:(12+i*5.6)*w,h:5,ki:.15,l:4,c:i%2?W:c[0],c2:c[1]});for(let i=0;i<3;i++){const a=-k*.5+i*2.1,r=22+i*5;kristall.zeig(p.x+cos(a)*r,g+16+i*18,p.z+sin(a)*r,{a:a+1.57,n:1.57,s:[.8,2,.8],c:W})}if(k%2)FX3.staub(p.x,g,p.z,2,ERDE(),1.5);if(k%3===0){brocken(p.x,g+4,p.z,1,STEIN(),2.4);decke(3,p.x,g+1,p.z,{r:26,l:16,g:3,aus:8,c:c[1],c2:c[2]})}
   if(f.b(54)){wumms(p.x,g,p.z,48,c,{ohne:1});for(let i=0;i<9;i++){const a=i*TAU/9;feder.lass(p.x,g+20,p.z,{l:30,vx:cos(a)*2.4,vz:sin(a)*2.4,vy:rn(1,2.4),schwer:.06,a,c:i%2?W:c[0],je(q,u){q.a+=.12;q.s=1.1*(1-u)}})}}}};

 // 13 Kettenkoenig: gruene Geisterketten fesseln, ziehen heran, dann schlagen beide Kugeln ein
 E[13]=(T,f,k,c)=>{lade(T,f,k,20,c,30);const p=vor(T,28),y=T.g+30;if(f.b(20)){f.L=feinde(T.x,T.z,108,20).filter(m=>(m.x-T.x)*T.C+(m.z-T.z)*T.I>0).slice(0,6);ring(T.x,T.g,T.z,60,15,c[1],c[2])}
  if(k>=20&&k<38){const L=feinde(T.x,T.z,108,20).filter(m=>(m.x-T.x)*T.C+(m.z-T.z)*T.I>0).slice(0,6);for(const m of L){const n=Math.max(4,Math.min(11,m.d/7|0));for(let i=0;i<=n;i++){const u=i/n,s=sin(u*PI)*4*sin(k*.8);kristall.zeig(T.x+(m.x-T.x)*u,y+(m.g+m.h*.45-y)*u+s-2,T.z+(m.z-T.z)*u,{a:Math.atan2(m.z-T.z,m.x-T.x),n:-1.57,s:i%2?[.7,.55,.3]:[.3,.55,.7],c:i%2?c[1]:'#9aa6b4'})}if(k%4===0)ring(m.x,m.g+m.h*.3,m.z,15,8,c[0],c[1],26)}}
  if(f.b(40)){wumms(p.x,T.g,p.z,58,c);decke(1,p.x,T.g+1.2,p.z,{r:46,l:70,g:4,aus:26,c:c[1],c2:c[2]});brocken(p.x,T.g+6,p.z,8,STEIN(),3);for(let i=0;i<8;i++){const a=i*TAU/8;geist.lass(p.x,T.g+12,p.z,{l:28,vx:cos(a)*2.4,vz:sin(a)*2.4,vy:.7,a,c:c[0],je(q,u){q.s=1.1*(1-u)}})}}};

 // 14 Schattenschere: zwei riesige Schnitte, dunkler Rauch und Naehte am Boden
 E[14]=(T,f,k,c)=>{lade(T,f,k,16,c,34);if(k<48&&k%2)ball(T.x+rn(-14,14),T.g+rn(10,50),T.z+rn(-14,14),rn(3,6),k%4>1?'#2e2054':'#4a3282',{vy:.5,l:20});
  for(const t of[22,36])if(f.b(t)){const p=vor(T,40),g=T.g;for(const s of[-1,1]){bogen(0,T.x,g+22,T.z,{a:T.a+s*.12,w:.8,r0:12,r1:t===36?92:80,h:18*s,ki:.42*s,l:14,c:W,c2:c[1]});for(let i=0;i<5;i++){const q=vor(T,22+i*13,s*(14-i*3.2));kristall.lass(q.x,g+14,q.z,{l:13+i,vy:0,a:T.a,n:-1.45,c:i%2?c[0]:W,je(e,u){const w=1-u;e.s=[1.1*w,2.2*w,1.1*w]}})}}stern(p.x,g+18,p.z,t===36?52:42,c[1],9);stern(p.x,g+18,p.z,22,W,6);decke(1,p.x,g+1,p.z,{r:t===36?42:34,l:60,g:4,aus:24,c:c[1],c2:c[2]});spane(p.x,g+18,p.z,18,[W,c[0],c[1]],5.4);for(const m of feinde(p.x,p.z,40,6))for(let i=0;i<3;i++)ball(m.x+rn(-5,5),m.g+rn(8,m.h),m.z+rn(-5,5),rn(4,7),'#4a3282',{vy:.8,l:24})}};

 // Ein Loewe aus Jadefeuer, gebaut als ein Netz (Blick +x, im Sprung gestreckt): Leib, Kopf mit Maehnenkranz, vier Beine, Schweif
 const loewe=typeof H3N!=='undefined'&&H3N&&FX3.W.modell?FX3.W.modell(()=>{const H=H3N.W;H.GL=2;const A='#1fc083',B='#7affc0',D='#eafff0';H.kug(-3,8,0,8,4,3.6,A,{n:8,m:5});H.kug(3,9,0,4.6,4.6,4.2,A,{n:8,m:5});
  for(let i=0;i<9;i++){const a=i/9*TAU,y=sin(a),z=cos(a);H.rohr([[6,11+y*3,z*3],[4.6,11+y*6.4,z*6.4],[2,11+y*(i%2?9.6:11.4),z*(i%2?9.6:11.4)]],[2.6,2.2,.1],i%2?B:D,4)}
  H.kug(9,11,0,4,3.8,3.6,B,{n:8,m:5});H.kug(12.4,9.6,0,2.6,2,2.2,D,{n:7,m:4});for(const s of[1,-1]){H.kug(11.6,12.4,s*1.9,.9,.8,.8,'#0c3a2a',{n:5,m:3});H.rohr([[4,7,s*2.6],[10,4,s*3],[15,3.4,s*3]],[2.3,1.7,1.4],B,5);H.rohr([[-8,7,s*2.4],[-13,4,s*3],[-18,4.4,s*3]],[2.6,1.8,1.2],B,5)}
  H.rohr([[-10,9,0],[-16,13,0],[-19,19,0]],[1.4,1.3,1.2],A,5);H.rohr([[-19,17,0],[-19.6,21,0],[-18,27,0]],[1.2,2.8,.1],D,5)},8,{rand:.42,schatten:false}):{zeig(){}};

 // 15 Jadekaiser: Bruellen, drei Geisterloewen aus Jadefeuer rennen im Faecher los
 E[15]=(T,f,k,c)=>{const J=['#2ee89a','#98ffd0','#ffd860'];lade(T,f,k,20,c,34);for(const t of[20,25,30])if(f.b(t)){ring(T.x,T.g,T.z,64+(t-20)*5,17,c[0],c[2]);bogen(5,T.x+T.C*20,T.g+36,T.z+T.I*20,{r0:4,r1:26,l:15,c:c[0]})}if(f.b(20)){decke(2,T.x,T.g+1,T.z,{r:48,l:54,g:5,aus:22,c:'#f0b830',c2:'#0e6a48'});for(const p of Wv.P)if(p&&!p.down&&!p.gone){const g=K3D.hAt(p.x,p.y);for(let i=0;i<5;i++){const a=i*1.257;hoch(funke,p.x+cos(a)*12,g+4,p.y*YS+sin(a)*12,{l:30,vy:1,c:GOLD[i%GOLD.length],je(q,u){q.s=1.8*(1-u)}})}}}
  if(k>=21&&k<=44)for(const j of[-1,0,1]){const a=T.a+j*.5,d=12+(k-21)*5,x=T.x+cos(a)*d,z=T.z+sin(a)*d,g=K3D.hAt(x,z/YS),h=Math.abs(sin(k*.55+j))*7,w=1-glatt((k-39)/5);if(w>.02)loewe.zeig(x,g+2+h,z,{a,n:.3*cos(k*.55+j)*(sin(k*.55+j)>0?1:-1),s:1.45*w});flamme.lass(x-cos(a)*8,g+4,z-sin(a)*8,{l:16,vy:.5,a:rn(0,6),c:J[k%2],je(q,u){q.s=2.6*(1-u)}});if(k%4===0){FX3.staub(x,g,z,2,ERDE(),1.3);decke(0,x,g+1,z,{r:12,l:34,g:2,aus:14,c:'#2ee89a',c2:'#0e3a2a'})}if(k===43)stern(x,g+16,z,28,'#7affc0',9)}};

 // 16 Obsidiankaiser: fuenf Splitter fliegen auf das Ziel, stecken fest und zerspringen gemeinsam
 E[16]=(T,f,k,c)=>{lade(T,f,k,24,c,36);if(k<24)for(let i=0;i<5;i++){const a=i*1.257+k*.1,w=glatt((k-6)/10);if(w>0)kristall.zeig(T.x+cos(a)*26,T.g+48+sin(k*.2+i)*3,T.z+sin(a)*26,{a,s:[1.2*w,2.2*w,1.2*w],c:i%2?c[1]:'#4a4460'})}
  if(k>=19&&k<48){const m=vorn(T,150);if(m)f.m=m;const z=f.m;if(z){const Y=z.g+z.h*.5;for(let i=0;i<5;i++){const t0=18+i*4,u=(k-t0)/6;if(u<0)continue;const a=i*1.257+t0*.1,x0=T.x+cos(a)*26,y0=T.g+50,z0=T.z+sin(a)*26,v=Math.min(1,u*u),e=i*1.257,X=z.x+cos(e)*7,Z=z.z+sin(e)*7,x=x0+(X-x0)*v,y=y0+(Y-y0)*v,q=z0+(Z-z0)*v,wa=Math.atan2(Z-z0,X-x0),fest=u>=1;kristall.zeig(x,y,q,{a:fest?e+PI:wa,n:fest?-1:-1.5,s:[1.5,2.9,1.5],c:i%2?c[1]:'#5a5078'});if(!fest)spane(x,y,q,1,[c[0],c[1]],1);if(f.b(t0+6)){stern(z.x,Y,z.z,24,c[1],7);spane(z.x,Y,z.z,8,[W,c[0],c[1]],4);ring(z.x,z.g,z.z,22,11,c[1],c[2])}}if(k>42)ring(z.x,z.g,z.z,50-(k-42)*7,5,c[0],c[1],20)}}
  if(f.b(48)){const z=f.m||{x:T.x+T.C*50,z:T.z+T.I*50,g:T.g,h:30};wumms(z.x,z.g,z.z,62,c);decke(1,z.x,z.g+1.2,z.z,{r:46,l:64,g:4,aus:26,c:c[1],c2:c[2]});for(let i=0;i<kn(14);i++){const a=i/14*TAU;kristall.lass(z.x,z.g+16,z.z,{l:28,vx:cos(a)*3.2,vz:sin(a)*3.2,vy:rn(1,3),schwer:.16,a,c:i%3?c[1]:'#4a4460',je(q,u){q.n+=.3;q.s=[1*(1-u),1.6*(1-u),1*(1-u)]}})}}};

 // 6 Gruftfuerst: ein Strom aus Fledermaeusen schiesst aus dem Sarg
 const fmaus=FX3.W.modell&&typeof H3N!=='undefined'&&H3N?FX3.W.modell(()=>{const H=H3N.W;H.GL=2;H.kug(0,0,0,2.6,1.8,1.7,'#5a1a2c',{n:7,m:4});H.kug(2.4,.8,0,1.6,1.5,1.5,'#7a2438',{n:6,m:4});for(const s of[1,-1]){H.kug(3.5,1.2,s*.7,.5,.5,.4,'#ffd23a',{n:4,m:3});H.rohr([[2.2,2,s*.8],[2,3.8,s*1.1]],[.7,.1],'#5a1a2c',4);H.rohr([[.6,.4,s*1.2],[1.6,2.6,s*4.6],[-.6,1.8,s*9.4]],[1.1,1.5,.1],'#e02040',4);H.rohr([[-1,.2,s*1.2],[-1.6,1.6,s*4.4],[-3.4,.6,s*7.4]],[1.1,1.6,.1],'#a01830',4)}},60,{rand:.34,schatten:false}):{lass(){}};
 E[6]=(T,f,k,c)=>{lade(T,f,k,18,c,26);const p=vor(T,18);if(f.b(18)){stern(p.x,T.g+20,p.z,34,c[1],8);ring(T.x,T.g,T.z,56,16,c[1],c[2]);decke(0,p.x,T.g+1,p.z,{r:30,l:60,g:4,aus:22,c:c[1],c2:c[2]})}
  if(k>=18&&k<46){for(let i=0;i<kn(3);i++){const w=rn(-.55,.55),a=T.a+w,v=rn(4.6,6.2),h=rn(12,26);fmaus.lass(p.x,T.g+h,p.z,{l:rn(20,26),vx:cos(a)*v,vz:sin(a)*v,vy:rn(-.3,.4),a,c:i?W:'#ffb0c0',je(q,u){const z=Math.min(1,q.t/4)*Math.min(1,(1-u)*5)*1.35;q.y+=sin(q.t*.5+w*9)*.9;q.s=[z,z*(1.5*sin(q.t*1.1+w*20)),z]}})}bogen(5,p.x,T.g+20,p.z,{r0:3,r1:12,l:5,c:c[1]});
   if(k%5===0)for(const m of feinde(T.x,T.z,34+(k-18)*5,9))if((m.x-T.x)*T.C+(m.z-T.z)*T.I>0){stern(m.x,m.g+m.h*.5,m.z,16,c[1],6);for(let i=0;i<3;i++)hoch(funke,m.x+rn(-5,5),m.g+rn(8,m.h),m.z+rn(-5,5),{l:22,vx:(T.x-m.x)/22,vz:(T.z-m.z)/22,vy:.2,c:c[i%2],je(q,u){q.s=1.7*(1-u*.6)}})}}};

 // 11 Kriegskeiler: Sprung, dann drei Wellen, jede groesser. Steinzacken stehen im Kreis
 E[11]=(T,f,k,c)=>{lade(T,f,k,14,c,20);if(f.b(13)){FX3.staub(T.x,T.g,T.z,12,ERDE(),1.8);ring(T.x,T.g,T.z,40,12,W,ERDE())}if(k>13&&k<24&&k%2)FX3.staub(T.x,T.g+4,T.z,1,ERDE(),1.2);
  [24,30,36].forEach((t,i)=>{if(!f.b(t))return;const R=40+i*24;if(!i)wumms(T.x,T.g,T.z,50,c);ring(T.x,T.g,T.z,R*1.2,15,c[0],c[2]);ring(T.x,T.g,T.z,R,13,W,c[1]);FX3.staub(T.x,T.g,T.z,8+i*3,ERDE(),1.6);decke(0,T.x,T.g+1,T.z,{r:R*.9,l:60,g:4,aus:24,c:c[1],c2:'#1c0e06'});const n=kn(7+i*3);for(let j=0;j<n;j++){const a=(j+i*.5)/n*TAU,r=R*.82,x=T.x+cos(a)*r,z=T.z+sin(a)*r;kristall.lass(x,K3D.hAt(x,z/YS)-3,z,{l:26+i*4,vy:0,a,n:.55,c:j%2?'#8a6a48':'#5a4430',je(q,u){const w=Math.min(1,q.t/3)*Math.min(1,(1-u)*3);q.s=[(1.7+i*.4)*w,(2+i*.7)*w,(1.7+i*.4)*w]}});if(j%2)brocken(x,T.g+4,z,1,STEIN(),2.4)}})};

 // 12 Kuerbiskoenig: vier leuchtende Kuerbisse fliegen im Bogen und explodieren
 const kbombe=FX3.W.modell&&typeof H3N!=='undefined'&&H3N?FX3.W.modell(()=>{const H=H3N.W;H.GL=2;for(let i=0;i<7;i++){const a=i/7*TAU;H.kug(cos(a)*3.4,0,sin(a)*3.4,3.9,5.4,3.9,i%2?'#ff9a30':'#e07820',{n:7,m:5})}for(const s of[1,-1])H.rohr([[7.2,.6,s*1],[7,2.8,s*3.4],[6.4,.8,s*4]],[.5,1.1,.4],'#fff27a',4);H.rohr([[6.6,-1.4,-3.6],[7.6,-2.6,0],[6.6,-1.4,3.6]],[.3,1.3,.3],'#fff27a',4);H.rohr([[0,5,0],[.6,8.4,0],[-1.6,10,0]],[1.3,1,.9],'#4a7a2c',5)},12,{rand:.42,schatten:false}):{zeig(){}};
 E[12]=(T,f,k,c)=>{lade(T,f,k,22,c,40);[[42,-14],[62,16],[80,-12],[98,12]].forEach(([d,s],i)=>{const t0=22+i*5,p=vor(T,d,s),g=K3D.hAt(p.x,p.z/YS),u=(k-t0)/13;if(k>=t0-8&&k<t0+13)bogen(1,p.x,g+1.4,p.z,{w:PI,r0:24,r1:26,l:2,c:c[1]});if(u>=0&&u<1){const q=vor(T,14+(d-14)*u,(i%2?14:-14)*(1-u)+s*u),y=T.g+30+(g-T.g-24)*u+sin(u*PI)*46;kbombe.zeig(q.x,y,q.z,{a:T.a,n:-u*7,s:1.25});flamme.lass(q.x,y,q.z,{l:14,vy:.4,a:rn(0,6),c:FEU[k%3],je(e,v){e.s=1.8*(1-v)}})}
  if(f.b(t0+13)){wumms(p.x,g,p.z,44,c);for(let j=0;j<kn(9);j++){const a=j/9*TAU;flamme.lass(p.x+cos(a)*8,g+2,p.z+sin(a)*8,{l:rn(20,30),vx:cos(a)*1.1,vz:sin(a)*1.1,vy:.5,a,c:FEU[j%3],je(q,v){q.s=[3*(1-v),3.8*(1-v)*Math.min(1,q.t/3),3*(1-v)]}});ball(p.x,g+8,p.z,rn(3,5),j%2?'#ff9a30':'#e07820',{vx:cos(a)*rn(1.5,3),vz:sin(a)*rn(1.5,3),vy:rn(1,3),l:24})}}})};

 E.forEach((fn,ci)=>neu('wl'+ci,ci,fn,KUMPAN.SPEZ3[ci].e));
})();
