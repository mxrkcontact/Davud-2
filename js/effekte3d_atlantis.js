// Fallen Thrones - SURVIVAL, Welt ATLANTIS: EFFEKTE IN 3D zu survival_atlantis.js (Blitzstrahl, Wassersaeulen, Haiflosse, Lied der Sirene, Stacheln des Kugelfischs). Nur Bild, nie Spielregel
// =====================================================================================
// PROJ.a_m...: Geschosse und Bodenzeichen, SPUR[kind]: haengt an der gezeichneten Figur (H3D.ally) und liest nur act, at und ma. Beides steht im Schnappschuss, Gaeste sehen dasselbe.
// Alles in wenigen festen Netzen (FX3.W.modell), keine echten Lichter, keine grossen Flaechen: Pfeile und Baender sind einzelne kleine Stuecke. Ohne FX3 bleiben die flachen Bilder aus survival_atlantis.js.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.W||typeof H3N==='undefined'||!H3N||typeof ATLANTIS==='undefined'||!ATLANTIS)return;
 const{modell,bt,ball,spane,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,{LA,N}=ATLANTIS,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm,W='#ffffff',
  NASS=['#e8fbff','#8ae4ff','#4ab4ec'],STROM=['#ffffff','#fff06a','#6af4ff'],LIED=['#fff0fa','#ff9ae0','#ff5ac8'],DORN=['#fff6dc','#ffd24a','#ff6a3a'];
 const tropfen=modell(()=>{H.GL=2;H.kug(0,0,0,1.7,1.7,1.7,W,{n:6,m:4})},120,{rand:.36,schatten:false}),
  // Pfeilspitze am Boden: Weg eines Stachels
  pfeil=modell(()=>{H.GL=2;H.rohr([[-4.4,0,-5],[3.6,0,0],[-4.4,0,5]],[1.5,2.1,1.5],W,4)},130,{rand:.45,schatten:false}),
  stachel=modell(()=>{H.GL=1;H.rohr([[-8,0,0],[1,0,0]],[1.1,1.9],'#fff0c0',5);H.rohr([[.6,0,0],[9,0,0]],[1.9,.05],'#ff5a2a',5)},40,{rand:.5}),
  note=modell(()=>{H.GL=2;H.kug(0,0,0,2.3,1.8,1.4,W,{n:7,m:4});H.rohr([[1.8,.4,0],[1.8,7.4,0]],[.55,.55],W,4);H.rohr([[1.8,7.2,0],[4.4,5.4,0],[4,3.6,0]],[.8,.7,.1],W,4)},46,{rand:.4,schatten:false}),
  ring=modell(()=>{H.GL=2;H.rohr(Array.from({length:17},(_,i)=>{const w=i/16*TAU;return[cos(w)*10,0,sin(w)*10]}),.85,W,4)},24,{rand:.4,schatten:false}),
  band=modell(()=>{H.GL=2;H.rohr([[-5,0,0],[5,0,0]],[1.35,1.35],W,4)},60,{rand:.45,schatten:false}),   // ein Glied vom Band der Sirene, 10 lang
  zack=modell(()=>{H.GL=2;H.rohr([[0,0,0],[2.6,0,2],[5.2,0,-2.2],[7.6,0,1.8],[10,0,0]],[1.5,1.7,1.7,1.6,1.4],W,4)},60,{rand:.55,schatten:false}),
  // Wassersaeule: heller Strahl mit Schaum am Fuss, oben spritzen gebogene Zungen auseinander
  saeule=modell(()=>{H.GL=2;H.dreh([[0,13],[3,9.4],[8,6],[22,4.4],[36,5],[41,3],[43,.2]],{c:'#8fdcfa',n:9,sh:[.8,1.08]});for(let j=0;j<7;j++){const w=j*TAU/7,c=cos(w),s=sin(w),o=j%2?6:0;H.rohr([[c*2.6,26+o,s*2.6],[c*8,35+o,s*8],[c*12.6,37+o,s*12.6],[c*16,31+o,s*16]],[2,2.6,2,.1],j%2?'#f4feff':'#c4f0ff',4)}for(let j=0;j<8;j++){const w=j*TAU/8+.3;H.kug(cos(w)*11.4,1.6,sin(w)*11.4,3.4,3,3.4,j%2?'#f4feff':'#c4f0ff',{n:6,m:4})}for(let j=0;j<3;j++)H.rohr(Array.from({length:7},(_,i)=>{const u=i/6,w=j*TAU/3+u*3.4,r=(1-u)*4+5;return[cos(w)*r,3+u*34,sin(w)*r]}),Array.from({length:7},(_,i)=>1.7-i*.15),'#ffffff',4)},9,{rand:.5,schatten:false});
 const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},flug=(b,u)=>{b.s=b.s0*(1-u)},hoch=(x,z)=>K3D.hAt(x,z/YS);
 const spritz=(x,y,z,n,v,F,h=1)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU),w=v*rn(.4,1.1),s=rn(.7,1.7);tropfen.lass(x+cos(a)*3,y,z+sin(a)*3,{l:rn(18,32),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1.6,3.4)*h,schwer:.17,c:F[i%F.length],s,s0:s,je:flug})}};
 const schwebe=(M,x,y,z,c,o)=>M.lass(x,y,z,Object.assign({l:rn(26,38),vy:rn(.5,.9),vx:rn(-.2,.2),vz:rn(-.2,.2),c,a:rn(-.5,.5),s:1,je(b,u){b.s=Math.min(1,u*6)*(1-u*u)*1.15}},o));
 const platsch=(x,y,z,R,g)=>{bogen(1,x,y+1.5,z,{w:PI,r0:R*.2,r1:R*1.1,l:18,c:'#c8f4ff',c2:'#2a7ab8'});if(g){bogen(2,x,y,z,{l:20,w:PI,r0:R*.5,r1:R*.7,h:0,st:R*1.1,c:'#8ae4ff'});stern(x,y+10,z,R*1.1,'#c8f4ff',10)}spritz(x,y+3,z,g?22:12,R*.05+.4,NASS,g?1.35:1)};

 // ============================================================ GESCHOSSE UND BODENZEICHEN
 for(const t of['a_mton','a_mstrahl','a_mfontaene','a_mplatsch','a_mlied','a_mstern','a_mstachel'])WEG[t]=true;
 // Ton der Sirene: eine Note in einem Ring, der sich weitet
 PROJ.a_mton=(p,f,g,z)=>{const k=p.age,y=(typeof p.z==='number'?p.z:g+10)+7;note.zeig(p.x,y-2+sin(k*.3),z,{a:-.4+.3*sin(k*.22),s:1.5,c:LIED[1]});ring.zeig(p.x,y,z,{a:Math.atan2(p.vy*YS,p.vx),r:0,n:PI/2,s:[.5+.2*(k%12)/12,1,.5+.2*(k%12)/12],c:LIED[2]});if(je(f,k)&&k%4===0)tropfen.lass(p.x,y,z,{l:14,vy:.2,c:LIED[k%3],s:.9,s0:.9,je:flug})};
 // Blitzstrahl: gezackte Glieder die Linie entlang, jeden Schritt neu, dann duenner
 PROJ.a_mstrahl=(p,f,g,z)=>{const k=p.age,L=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/L,cz=p.vy*YS/L,a=Math.atan2(cz,cx),n=Math.max(2,Math.round((L-10)/10)),q=1-k/LA.a_mstrahl;if(q<=0)return;const l0=12,t=k>>1;
  for(let i=0;i<n;i++){const v=l0+i*(L-l0)/n,j=(i*7+t*5)%3-1,x=p.x+cx*v-cz*j*1.5,zz=z+cz*v+cx*j*1.5,h=hoch(x,zz);zack.zeig(x,h+12-8*v/L,zz,{a:a+j*.12,r:(i+t)%2?PI:0,s:[(L-l0)/n/10*1.04,1.5*q+.2,1.9*q+.2],c:STROM[k<4?0:1+(i+t)%2]});if(i%3===t%3&&k<12)zack.zeig(x,h+10,zz,{a:a+(j||1)*1.1,s:[.8,.6*q,.8*q],c:STROM[2]})}
  if(!f.e){f.e=1;if(k<8){const x=p.x+p.vx,zz=z+p.vy*YS;stern(x,hoch(x,zz)+6,zz,26,'#fff06a',10);for(let i=1;i<5;i++)spane(p.x+p.vx*i/5,hoch(p.x+p.vx*i/5,z+p.vy*YS*i/5)+6,z+p.vy*YS*i/5,4,STROM,2.2)}}};
 // Wassersaeule: bricht hoch, dreht sich, faellt zusammen
 PROJ.a_mfontaene=(p,f,g,z)=>{const k=p.age,R=p.r,L=LA.a_mfontaene,e=Math.min(1,(k+2)/6),d=klemm((L-k)/12,0,1),q=e*d;if(!f.e){f.e=1;if(k<10)platsch(p.x,g,z,R,1)}
  if(q>0)saeule.zeig(p.x,g-1,z,{a:-k*.3,s:[R/14*(.6+.4*d),(.9+.05*sin(k*.8))*q,R/14*(.6+.4*d)]});if(je(f,k)&&k<L-12&&k%2===0){const a=rn(0,TAU);tropfen.lass(p.x+cos(a)*6,g+42*q,z+sin(a)*6,{l:26,vx:cos(a)*.9,vz:sin(a)*.9,vy:rn(.6,1.6),schwer:.16,c:NASS[k%3],s:1.7,s0:1.7,je:flug})}};
 PROJ.a_mplatsch=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age<12)platsch(p.x,g,z,p.r,p.col)};
 // Lied: Noten wandern von der Sirene zum gestaerkten Monster, um dessen Fuesse liegt ein Ring
 PROJ.a_mlied=(p,f,g,z)=>{const k=p.age,t=bt(),r=(p.r||9)+5,e=Math.min(1,k/8),L=Math.hypot(p.vx,p.vy*YS)||1,n=Math.max(2,Math.min(6,Math.round(L/20)));
  {const c=p.vx/L,s=p.vy*YS/L,m=Math.max(3,Math.min(9,Math.round(L/16))),l=(L-8)/m;let x0=p.x,z0=z,y0=g+12;for(let i=1;i<=m;i++){const u=i/m,x=p.x+c*l*i,zz=z+s*l*i,y=Math.max(hoch(x,zz),g)+12+9*sin(u*PI)+1.6*sin(t*.16-i*1.1),w=Math.hypot(x-x0,zz-z0);band.zeig((x+x0)/2,(y+y0)/2,(zz+z0)/2,{a:Math.atan2(zz-z0,x-x0),n:Math.atan2(y-y0,w),s:[Math.hypot(w,y-y0)/10*1.06,e*(1+.35*sin(t*.2-i*.9)),e*(1+.35*sin(t*.2-i*.9))],c:LIED[(i+(t>>3))%3?2:1]});x0=x;z0=zz;y0=y}}   // Band zur Sirene, Wellen laufen zum Monster
  ring.zeig(p.x,g+2,z,{a:t*.05,s:[r/10*e*(1+.08*sin(t*.2)),1.3,r/10*e*(1+.08*sin(t*.2))],c:LIED[2]});ring.zeig(p.x,g+3+(t*.6)%26,z,{a:-t*.05,s:[r/11*e,1,r/11*e],c:LIED[1]});
  for(let i=0;i<n;i++){const u=1-((i+t*.02)%n)/n,x=p.x+p.vx*u,zz=z+p.vy*YS*u,h=hoch(x,zz);note.zeig(x,Math.max(h,g)+16+sin(u*PI)*12+1.5*sin(t*.14+i),zz,{a:.2*sin(t*.1+i),s:e*(.85+.3*sin(u*PI)),c:LIED[(i%2)+1]})}};
 // Stern: sechs Pfeilreihen, dazwischen ist frei. Fuellt sich rot von innen nach aussen
 const strahl=(p,f)=>{const w=Math.atan2(p.vy,p.vx),n=N.kugler.strahlen;for(let i=0;i<n;i++)f(w+i/n*TAU,i)};
 PROJ.a_mstern=(p,f,g,z)=>{const k=p.age,u=klemm(k/N.kugler.ws,0,1),e=Math.min(1,k/6),m=5;strahl(p,a=>{for(let i=0;i<m;i++){const v=22+i*(p.r-26)/(m-1),x=p.x+cos(a)*v,zz=z+sin(a)*v,h=hoch(x,zz);if(Math.abs(h-g)>9)break;const an=i/m<=u*1.05;pfeil.zeig(x,h+1.5,zz,{a,s:[(an?1.1:.85)*e,.3,(an?1.1:.85)*e],c:an?'#ff3a28':'#ffb060'})}})};
 PROJ.a_mstachel=(p,f,g,z)=>{const k=p.age,v=k*N.kugler.v+8;if(!f.e){f.e=1;f.L=[];strahl(p,(a,i)=>{let l=12;for(;l<p.r;l+=8){const x=p.x+cos(a)*l,y=p.y+sin(a)*l/YS;if(K3D.solid(x,y)||Math.abs(K3D.hAt(x,y)-g)>9)break}f.L[i]=Math.min(p.r+6,l)});if(k<8){bogen(1,p.x,g+4,z,{w:PI,r0:6,r1:34,l:10,c:'#fff0c0',c2:'#ff8a3a'});stern(p.x,g+12,z,30,'#ffe9a0',10)}}
  strahl(p,(a,i)=>{const x=p.x+cos(a)*v,zz=z+sin(a)*v;if(v<=f.L[i])stachel.zeig(x,g+9,zz,{a,r:k*.3,s:1.25});else if(!(f.w>>i&1)){f.w|=1<<i;if(k<LA.a_mstachel-2)spane(x,g+9,zz,4,DORN,1.6)}})};

 // ============================================================ AN DER FIGUR. (a Monster, f Gedaechtnis, x,y,z Ort, w Blick, t Spielschritt)
 const bei=(a,f,n)=>f.va<n&&a.at>=n&&a.at<n+8;
 const SPUR={
  krabbe(a,f,x,y,z,w,t){if(a.ma==='anlauf'&&t%6===0){const s=t%12?1:-1;ball(x-sin(w)*8*s,y+2,z+cos(w)*8*s,rn(2,3.4),'#a8b8c8',{vy:.3,l:20})}if(a.ma==='sturm'){if(t%2===0)ball(x-cos(w)*12+rn(-4,4),y+3,z-sin(w)*12+rn(-4,4),rn(3,5),'#a8b8c8',{vx:-cos(w)*.6,vz:-sin(w)*.6,vy:.4,l:24});if(t%5===0)spane(x+cos(w)*14,y+2,z+sin(w)*14,2,['#ffe9c0','#ffb080'],1.8)}
   if(a.ma==='a3'){if(bei(a,f,1)){stern(x+cos(w)*12,y+12,z+sin(w)*12,34,'#ffe9a0',9);platsch(x,y,z,20,0)}if(t%8===0)schwebe(tropfen,x+rn(-7,7),y+18,z+rn(-7,7),'#ffe06a',{l:26})}},
  aal(a,f,x,y,z,w,t){if(a.ma==='anlauf'){const u=a.at/N.aal.ws;if(t%2===0){const b=rn(0,TAU),r=20-8*u;zack.lass(x+cos(b)*r,y+8+14*u,z+sin(b)*r,{l:5,a:b+PI,c:STROM[1+t%2/1&1],s:[.5+.6*u,.6,.6],je(){}})}if(t%3===0)spane(x+cos(w)*10*u-cos(w)*16*(1-u),y+6+20*u,z+sin(w)*10*u-sin(w)*16*(1-u),2,STROM,1.4)}
   if(a.ma==='a2'&&a.at>14&&t%6===0)ball(x+cos(w)*20,y+18,z+sin(w)*20,rn(2,3.4),'#b8c4d8',{vy:.7,l:26})},
  ritter(a,f,x,y,z,w,t){if(a.ma==='a1'){const h=N.ritter.ws;if(a.at<h-4&&t%4===0)schwebe(tropfen,x+cos(w)*12+rn(-5,5),y+4,z+sin(w)*12+rn(-5,5),NASS[t%3],{vy:1.3,l:20});if(bei(a,f,h)){const X=x+cos(w)*13,Z=z+sin(w)*13;stern(X,y+5,Z,26,'#c8f4ff',9);bogen(1,X,y+1.6,Z,{w:PI,r0:4,r1:24,l:12,c:'#8ae4ff',c2:'#1a5a90'})}}
   else if(a.act==='walk'&&t%16===0)schwebe(tropfen,x,y+34,z,NASS[1],{vy:.8,l:30})},
  hai(a,f,x,y,z,w,t){if(a.ma==='sturm'){for(const s of[1,-1])if((t+(s>0))%2===0)tropfen.lass(x+cos(w)*6-sin(w)*s*4,y+1,z+sin(w)*6+cos(w)*s*4,{l:18,vx:-sin(w)*s*.9-cos(w)*.5,vz:cos(w)*s*.9-sin(w)*.5,vy:1.3,schwer:.14,c:NASS[t%3],s:1.5,s0:1.5,je:flug});if(t%2===0)tropfen.lass(x-cos(w)*15+rn(-2,2),y+1.2,z-sin(w)*15+rn(-2,2),{l:52,vy:0,c:t%4?'#f4feff':'#b8ecff',s:2.3,s0:rn(2,2.7),je:flug});if(t%7===0)bogen(1,x,y+1.3,z,{w:PI,r0:7,r1:24,l:16,c:'#e8fbff',c2:'#1a5a90'})}
   if(a.ma==='a2'&&t%1===0)spritz(x,y+22,z,2,.6,NASS,.4);if(a.ma==='a3'&&a.at>16&&t%9===0)schwebe(tropfen,x+rn(-8,8),y+20,z+rn(-8,8),'#ffe06a',{l:26})},
  nixe(a,f,x,y,z,w,t){if(a.ma==='a2'){if(bei(a,f,2)||a.at>16&&t%34===0)bogen(1,x,y+1.6,z,{w:PI,r0:8,r1:a.at<16?34:58,l:26,c:'#ff9ae0',c2:'#7a2a90'});if(t%5===0){const b=rn(0,TAU);schwebe(note,x+cos(b)*12,y+24,z+sin(b)*12,LIED[1+(t/5|0)%2],{vx:cos(b)*.6,vz:sin(b)*.6,vy:.8,l:34})}}
   else if(a.act==='attack'&&a.at<26&&t%4===0)schwebe(tropfen,x+cos(w)*10+rn(-3,3),y+18,z+sin(w)*10+rn(-3,3),LIED[t%3],{l:14})},
  kugler(a,f,x,y,z,w,t){if(a.ma==='a1'){if(t%5===0){const b=rn(0,TAU);tropfen.lass(x+cos(b)*24,y+14+rn(-6,8),z+sin(b)*24,{l:13,vx:-cos(b)*1.3,vz:-sin(b)*1.3,vy:0,c:NASS[t%3],s:1.3,s0:1.3,je:flug})}}
   if(a.ma==='a3'&&t%10===0)schwebe(tropfen,x+rn(-5,5),y+12,z+rn(-5,5),'#ffe06a',{l:24});if(a.act==='die'&&a.at>3&&t%2===0)ball(x+rn(-9,9),y+rn(8,24),z+rn(-9,9),rn(2,3.6),'#e8f4ff',{vy:-.4,l:18})}};
 const TOD={krabbe(x,y,z){spane(x,y+8,z,12,['#ff8a6a','#ffd8b8'],2.6);spritz(x,y+6,z,8,1.4,NASS)},
  aal(x,y,z){for(let i=0;i<kn(8);i++)zack.lass(x+rn(-6,6),y+rn(4,20),z+rn(-6,6),{l:rn(6,16),a:rn(0,TAU),n:rn(-.8,.8),c:STROM[i%3],s:rn(.8,1.5),s0:1.2,je:flug});stern(x,y+12,z,38,'#fff06a',12)},
  ritter(x,y,z){for(let i=0;i<kn(10);i++)schwebe(tropfen,x+rn(-9,9),y+rn(6,26),z+rn(-9,9),NASS[i%3],{vy:rn(.9,1.8),l:rn(26,46)});bogen(1,x,y+1.5,z,{w:PI,r0:8,r1:36,l:16,c:'#ffd88a',c2:'#5a2c18'})},
  nixe(x,y,z){for(let i=0;i<kn(16);i++){const a=i/16*TAU,r=rn(2,12);schwebe(i%4?tropfen:note,x+cos(a)*r,y+rn(2,26),z+sin(a)*r,i%3?NASS[i%3]:LIED[1],{vy:rn(.6,1.5),l:rn(30,52)})}bogen(1,x,y+1.5,z,{w:PI,r0:6,r1:32,l:20,c:'#ff9ae0',c2:'#7a2a90'})},
  kugler(x,y,z){stern(x,y+12,z,30,'#fff6dc',10);spritz(x,y+8,z,8,1.4,NASS)}};
 // ---------------------------------------------------------- ANSCHLUSS: einmal je Spielschritt und Monster, nur wenn die Figur wirklich gezeichnet wird (wie effekte3d_magma.js)
 const MERK=new Map();let WV=null;
 const lebend=(a,x,y,z,w)=>{if(WV!==Wv){WV=Wv;MERK.clear()}const s=SPUR[a.kind];if(!s||a.id==null)return;let f=MERK.get(a.id);if(!f){if(MERK.size>160)MERK.clear();MERK.set(a.id,f={l:-1,va:a.at,vk:''})}
  const t=bt(),key=a.act+(a.ma||'');if(f.l===t)return;f.l=t;if(key!==f.vk)f.va=-1;if(!(a.frz>0))s(a,f,x,y,z,w,t);if(a.act==='die'&&!f.tot){f.tot=1;if(a.at<10&&TOD[a.kind])TOD[a.kind](x,y,z)}f.va=a.at;f.vk=key};
 const haken=()=>{if(typeof H3D==='undefined'||H3D._atl||!H3D._srv)return;H3D._atl=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr){const r=a0(a,id,x,y,z,w,tc,gr);if(r&&a&&a.mon&&SPUR[a.kind]&&(ATLANTIS.an||ATLANTIS.ARTEN.includes(a.kind))&&typeof Wv!=='undefined'&&Wv&&Wv.srv)lebend(a,x,y,z,w);return r}};
 {const s0=startArena;startArena=function(...a){const r=s0(...a);if(Wv&&Wv.srv)haken();return r}}
})();
