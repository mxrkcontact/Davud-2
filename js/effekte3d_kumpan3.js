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

 // 1 Stollenriese: beide Bohrer reissen eine Gasse auf, links und rechts tuermt sich Stein, am Ende bricht der Boden
 E[1]=(T,f,k,c)=>{lade(T,f,k,19,c,22);const an=k>=19&&k<43;bug(T,f,an,c,{h:3,st:11,r0:14,r1:36});
  if(k>=9&&k<45)for(const s of[-1,1]){const p=vor(T,an?25:8,s*8);for(let i=0;i<2;i++){const a=k*1.1*s+i*PI;kristall.zeig(p.x-T.I*cos(a)*6,T.g+15+sin(a)*6,p.z+T.C*cos(a)*6,{a:T.a,n:-1.5,s:[.5,1.3,.5],c:i?c[0]:W})}}
  if(an){staubspur(T,3);for(const s of[-1,1]){if(k%2===(s>0?0:1)){const p=vor(T,-2,s*rn(17,21));kristall.lass(p.x,K3D.hAt(p.x,p.z/YS)-3,p.z,{l:rn(44,56),vy:0,a:Math.atan2(T.C*s,-T.I*s),n:.45,c:k%4>1?'#8a6a48':'#5a4430',je(q,u){const w=Math.min(1,q.t/4)*Math.min(1,(1-u)*4);q.s=[2.2*w,2.7*w,2.2*w]}});brocken(p.x,T.g+5,p.z,1,k%4>1?ERDE():STEIN(),2.6)}const p=vor(T,30,s*8);spane(p.x,T.g+14,p.z,2,GOLD,3.4,{a:T.a+PI,w:1.4})}if(k%4===3)decke(0,T.x,T.g+1,T.z,{r:20,l:70,g:2,aus:28,c:c[1],c2:'#2a1808'})}
  if(f.b(48)){const p=vor(T,16);wumms(p.x,T.g,p.z,56,c);brocken(p.x,T.g+10,p.z,10,ERDE(),3.4);for(const s of[-1,1])bogen(0,T.x-T.I*s*8,T.g+22,T.z+T.C*s*8,{a:T.a,w:.5,r0:10,r1:44,h:14,ki:1.35,l:13,c:W,c2:c[1]});for(let i=0;i<kn(10);i++){const a=i/10*TAU,r=rn(24,38);kristall.lass(p.x+cos(a)*r,T.g-3,p.z+sin(a)*r,{l:rn(32,44),vy:0,a,n:.55,c:i%2?'#8a6a48':'#5a4430',je(q,u){const w=Math.min(1,q.t/3)*Math.min(1,(1-u)*3);q.s=[2.7*w,3.1*w,2.7*w]}})}spane(p.x,T.g+20,p.z,18,GOLD,5.2,{h:2.6})}};

 // 2 Hornkoenig: vier Reihen Steinhoerner brechen nacheinander aus dem Boden, jede Reihe breiter
 E[2]=(T,f,k,c)=>{lade(T,f,k,22,c,26);if(f.b(22)){const p=vor(T,14);wumms(p.x,T.g,p.z,34,c)}
  for(let i=0;i<4;i++)if(f.b(24+i*4)){const d=28+i*22,n=3+i;for(let j=0;j<n;j++){const a=T.a+(j/(n-1)-.5)*1.12,q=d+rn(-3,3),x=T.x+cos(a)*q,z=T.z+sin(a)*q,s=rn(.9,1.15);kristall.lass(x,T.g-4,z,{l:40,vy:0,a,n:.38,c:j%2?'#e2d6b4':'#c8b68c',je(e,u){const w=Math.min(1,e.t/3.5)*Math.min(1,(1-u)*4);e.s=[3.2*s*w,6.4*s*w,3.2*s*w]}});flamme.lass(x,T.g,z,{l:22,vy:.3,a,c:FEU[j%3],je(e,u){e.s=3*Math.min(1,e.t/3)*(1-u)}});brocken(x,T.g+4,z,2,STEIN(),2.2)}
   const p=vor(T,d);decke(0,p.x,T.g+1,p.z,{r:14+i*6,l:60,g:3,aus:24,c:c[1],c2:'#1c0a06'});spane(p.x,T.g+10,p.z,6,FEU,3.8,{h:2})}};

 // 3 Neunklinge: Rauch und gekreuzte Schnitte an vier Orten, am Ende ein Rad aus Klingen
 E[3]=(T,f,k,c)=>{const rauch=n=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU);ball(T.x+cos(a)*rn(2,9),T.g+rn(3,26),T.z+sin(a)*rn(2,9),rn(4,8),i%3?'#5b2a8c':'#8a4ad0',{vx:cos(a)*.8,vz:sin(a)*.8,vy:rn(.2,.7),l:rn(16,26)})}ring(T.x,T.g,T.z,26,12,c[1],c[2])};lade(T,f,k,11,c,14);if(f.b(11))rauch(10);
  for(let i=0;i<4;i++){if(f.b(15+i*8)){rauch(8);const p=vor(T,18);for(const s of[-1,1])bogen(0,T.x,T.g+16,T.z,{a:T.a,w:1.1,r0:10,r1:38,h:13*s,ki:.5*s,l:11,c:W,c2:c[1]});stern(p.x,T.g+16,p.z,26,c[1],8);spane(p.x,T.g+14,p.z,8,[W,c[0],c[1]],4)}if(i<3&&f.b(20+i*8))rauch(6)}
  if(k>=45&&k<54){for(let i=0;i<3;i++)bogen(0,T.x,T.g+10+i*7,T.z,{a:k*.95+i*2.1,w:.9,r0:18,r1:46,h:3,l:7,c:i?c[0]:W,c2:c[1]})}if(f.b(46)){wumms(T.x,T.g,T.z,44,c,{ohne:1});spane(T.x,T.g+16,T.z,18,[W,c[0],c[1]],5)}};

 // Strahl von Punkt zu Punkt aus einem langen Kristall. w Breite, nur fuer dieses Bild
 // nah: gleiche Hoehengrenze wie um() in begleiter_spezial.js, damit am Hang kein Strahl zu einem Monster geht, das nichts abbekommt
 const nah=(T,m)=>Math.abs(m.g-T.g)<=22;
 const strahl=(x,y,z,X,Y,Z,w,c)=>{const dx=X-x,dy=Y-y,dz=Z-z,L=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dz,dx),n=-Math.acos(Math.max(-1,Math.min(1,dy/L)));kristall.zeig(x+dx*.3,y+dy*.3,z+dz*.3,{a,n,c,s:[w,L/13.4,w]})};
 const zackig=(x,y,z,X,Y,Z,w,c,l)=>{const dx=X-x,dy=Y-y,dz=Z-z,L=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dz,dx),n=-Math.acos(Math.max(-1,Math.min(1,dy/L)));zack.lass(x,y,z,{l,a,n,c,je(q,u){const b=w*(1-u);q.s=[b,L/15*1.02,b]}})};
 // 4 Doppelwolf: zwei Maeuler aus Eis schnappen links und rechts zu, am Ende bricht ein Kranz aus Eis auf
 E[4]=(T,f,k,c)=>{lade(T,f,k,13,c,22);if(f.b(12)){FX3.staub(T.x,T.g,T.z,9,ERDE(),1.5);ring(T.x,T.g,T.z,42,12,c[0],c[2])}const maul=(s,u,w)=>{const p=vor(T,25,s*10);zaehne(p.x,T.g+17,p.z,T.a+s*.35,u,w,5,1,s>0?c[0]:W)};
  if(k>12&&k<20)for(let i=0;i<2;i++)ball(T.x+rn(-8,8),T.g+rn(14,34),T.z+rn(-8,8),rn(2,4),W,{vy:-.2,l:18});
  for(const t of[15,41])if(k>=t&&k<t+16)for(const s of[-1,1])maul(s,glatt((k-t)/5),1-glatt((k-t-10)/6));
  if(f.b(20))for(const s of[-1,1]){const p=vor(T,25,s*12);stern(p.x,T.g+16,p.z,32,c[1],8);spane(p.x,T.g+14,p.z,12,[W,c[0],c[1]],4.4);decke(4,p.x,T.g+1,p.z,{r:24,l:64,g:3,aus:24,c:c[1],c2:c[2]})}
  for(const t of[28,36])if(f.b(t))for(const m of feinde(T.x,T.z,46,2)){stern(m.x,m.g+m.h*.5,m.z,22,c[1],7);for(let i=0;i<4;i++){const a=i*TAU/4+rn(0,1);kristall.lass(m.x,m.g+12,m.z,{l:22,vx:cos(a)*2.2,vz:sin(a)*2.2,vy:rn(1,2.4),schwer:.16,a,c:i%2?W:c[1],je(q,u){q.n+=.3;q.s=.8*(1-u)}})}}
  if(f.b(46)){const p=vor(T,14);wumms(p.x,T.g,p.z,60,c,{ohne:1});decke(4,p.x,T.g+1,p.z,{r:56,l:66,g:5,aus:24,c:c[1],c2:c[2]});for(let j=0;j<2;j++){const n=kn(9+j*4);for(let i=0;i<n;i++){const a=(i+j*.5)/n*TAU,r=30+j*20;kristall.lass(p.x+cos(a)*r,T.g-3,p.z+sin(a)*r,{l:40-j*5,vy:0,a,n:.42,c:(i+j)%2?c[1]:c[0],je(q,u){const w=glatt((q.t-j*2)/4)*(u>.85?(1-u)/.15:1);q.s=[1.8*w,(2.5+j*.7)*w,1.8*w]}})}}for(const s of[-1,1])bogen(0,T.x,T.g+18,T.z,{a:T.a+s*.3,w:.9,r0:12,r1:52,h:8,ki:s*.6,l:13,c:W,c2:c[1]})}};

 // 5 Nebelhirsch: zerfaellt zu gruenem Nebel, zieht im Zickzack durch die Monster und setzt sich mit einem Stoss wieder zusammen
 E[5]=(T,f,k,c)=>{lade(T,f,k,17,c,30);const nebel=(n,R)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),r=rn(2,R);ball(T.x+cos(a)*r,T.g+rn(5,38),T.z+sin(a)*r,rn(5,10),['#1fae68','#3ddc84','#7affb8'][i%3],{vx:cos(a)*.5-T.C*.5,vz:sin(a)*.5-T.I*.5,vy:rn(.05,.5),l:rn(18,30)})}};
  if(f.b(17)){nebel(14,14);ring(T.x,T.g,T.z,60,16,c[0],c[2]);stern(T.x,T.g+26,T.z,34,c[1],8)}
  if(k>=18&&k<47){nebel(3,11);if(k%3===0)geist.lass(T.x-T.C*6,T.g+rn(10,30),T.z-T.I*6,{l:26,vx:-T.C*.7+rn(-.4,.4),vz:-T.I*.7+rn(-.4,.4),vy:.3,a:T.a,c:k%2?W:c[1],je(q,u){q.s=1.35*(1-u)}});for(let i=0;i<3;i++){const a=k*.6+i*2.1;funke.zeig(T.x+cos(a)*17,T.g+22+sin(k*.4+i*2)*11,T.z+sin(a)*17,{s:2,c:i?c[1]:c[0]})}
   if(k%5===0)decke(2,T.x,T.g+1,T.z,{r:22,l:44,g:3,aus:18,c:c[1],c2:c[2]});if(k%2===0)for(const s of[-1,1])bogen(0,T.x,T.g+20,T.z,{a:T.a+PI+s*.5,w:.5,r0:10,r1:36,h:5,l:9,c:c[0],c2:c[1]});
   for(const m of feinde(T.x,T.z,22,4)){const n='m'+Math.round(m.x/14)+'_'+Math.round(m.z/14);if(f[n]>k-7)continue;f[n]=k;stern(m.x,m.g+m.h*.5,m.z,30,c[1],8);spane(m.x,m.g+m.h*.5,m.z,9,[W,c[0],c[1]],4);for(let i=0;i<4;i++)hoch(funke,m.x+rn(-6,6),m.g+rn(8,m.h),m.z+rn(-6,6),{l:24,vx:(T.x-m.x)/24,vz:(T.z-m.z)/24,vy:.5,c:c[i%2],je(q,u){q.s=1.8*(1-u*.6)}})}}
  if(f.b(49)){nebel(16,20);wumms(T.x,T.g,T.z,58,c,{luft:1,ohne:1});decke(2,T.x,T.g+1.2,T.z,{r:54,l:50,g:5,aus:20,c:c[1],c2:c[2]});for(let i=0;i<8;i++){const a=i*TAU/8;geist.lass(T.x,T.g+16,T.z,{l:26,vx:cos(a)*2.8,vz:sin(a)*2.8,vy:.3,a,c:i%2?W:c[1],je(q,u){q.s=1.3*(1-u)}})}const o=Wv.P[T.o];if(o){const g=K3D.hAt(o.x,o.y);for(let i=0;i<6;i++){const a=i*TAU/6;hoch(kreuz,o.x+cos(a)*13,g+rn(4,14),o.y*YS+sin(a)*13,{l:30,vy:.6,c:GRUEN[i%3],je(q,u){q.s=1.6*(1-u)}})}}}};

 // 7 Zwillingsgreif: zweimal ein Sturz aus dem Himmel mit Lichtspur, vier Krallenhiebe und Federn
 E[7]=(T,f,k,c)=>{if(k<9)lade(T,f,k,10,c,30);for(const t of[7,29])if(f.b(t)){ring(T.x,T.g,T.z,48,15,W,c[1]);FX3.staub(T.x,T.g,T.z,10,ERDE(),1.7);for(let i=0;i<4;i++){const a=rn(0,TAU);feder.lass(T.x,T.g+30,T.z,{l:34,vx:cos(a)*1.3,vz:sin(a)*1.3,vy:rn(.4,1),schwer:.04,a,c:W,je(q,u){q.a+=.1;q.s=.9*(1-u)}})}}
  for(const t of[22,42]){if(k>=t-3&&k<=t+1){const h=(t-k)*17;for(const s of[-1,1])strahl(T.x-T.C*(26+h*.4)-T.I*s*7,T.g+70+h,T.z-T.I*(26+h*.4)+T.C*s*7,T.x-T.I*s*7,T.g+12+h*.6,T.z+T.C*s*7,.7,s>0?'#fff2a8':c[1])}
   if(k>=t-12&&k<t){const m=vorn(T,130);if(m)bogen(1,m.x,m.g+1.4,m.z,{w:PI,r0:20,r1:23,l:2,c:c[1]})}
   if(f.b(t)){const p=vor(T,12);wumms(p.x,T.g,p.z,60,c);decke(2,p.x,T.g+1.2,p.z,{r:46,l:54,g:4,aus:22,c:c[1],c2:c[2]});for(const s of[-1,1])for(const j of[0,1]){const q=vor(T,6+j*9,s*9);bogen(0,q.x,T.g+16,q.z,{a:T.a+s*.4,w:.85,r0:9,r1:36+j*8,h:9*s,ki:(.8-j*.35)*s,l:13+j*2,c:W,c2:c[1]})}
    for(let i=0;i<kn(9);i++){const a=i/9*TAU;feder.lass(p.x,T.g+20,p.z,{l:rn(28,38),vx:cos(a)*2.4,vz:sin(a)*2.4,vy:rn(1,2.4),schwer:.06,a,c:i%2?W:c[0],je(q,u){q.a+=.12;q.s=1.15*(1-u)}})}spane(p.x,T.g+14,p.z,14,GOLD,5,{h:2.4})}}};

 // 8 Sturmhammer: der Himmel laedt den Hammer auf, beim Schlag laufen fuenf Blitze ueber den Boden, zum Schluss Donner von oben
 E[8]=(T,f,k,c)=>{lade(T,f,k,20,c,30);if(k>=12&&k<21&&k%3===0){blitz(T.x-T.C*8+rn(-5,5),T.g+54,T.z-T.I*8+rn(-5,5),66,2,k%2?W:c[1],6);stern(T.x-T.C*8,T.g+56,T.z-T.I*8,20,c[1],5)}
  if(f.b(22)){const p=vor(T,30);wumms(p.x,T.g,p.z,60,c);blitz(p.x,T.g,p.z,110,4.6,W,9);blitz(p.x,T.g,p.z,110,3,c[1],14);decke(0,p.x,T.g+1,p.z,{r:44,l:74,g:3,aus:26,c:c[1],c2:'#141e3a'});spane(p.x,T.g+10,p.z,20,[W,c[1]],5.6,{h:2.6})}
  if(k>=24&&k<=42)for(let i=-2;i<3;i++){const w=T.a+i*.42,d=26+(k-24)*5,X=T.x+cos(w)*d,Z=T.z+sin(w)*d,g=K3D.hAt(X,Z/YS),o='L'+i,v=f[o]||[T.x+cos(w)*22,T.g+4,T.z+sin(w)*22],s=(k%2?1:-1)*rn(3,8),n=[X-sin(w)*s,g+rn(3,9),Z+cos(w)*s];zackig(...v,...n,2.4,W,8);zackig(...v,...n,3.4,c[1],13);f[o]=n;stern(n[0],n[1]+3,n[2],13,k%2?W:c[1],3);
   if((k+i)%3===0){blitz(X,g,Z,rn(20,34),1.9,c[1],7);spane(X,g+4,Z,3,[W,c[1]],3,{h:1.8})}if((k+i)%4===0)decke(0,X,g+1,Z,{r:13,l:56,g:2,aus:22,c:c[1],c2:'#141e3a'});for(const m of feinde(X,Z,12,2))if(k%3===0)stern(m.x,m.g+m.h*.5,m.z,26,c[1],7)}
  if(f.b(48)){ring(T.x,T.g,T.z,70,15,c[0],c[2]);for(const m of feinde(T.x,T.z,128,9)){blitz(m.x,m.g,m.z,104,4,W,8);blitz(m.x,m.g,m.z,104,2.6,c[1],13);stern(m.x,m.g+m.h*.4,m.z,30,c[1],8);ring(m.x,m.g,m.z,26,12,c[1],c[2]);spane(m.x,m.g+8,m.z,7,[W,c[1]],4,{h:2})}}};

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

 // 14 Nadelkoenigin: sieben Nadeln fliegen am leuchtenden Faden los, stecken fest und werden zurueckgerissen
 const nadel=typeof H3N!=='undefined'&&H3N&&FX3.W.modell?FX3.W.modell(()=>{const H=H3N.W;H.GL=.8;H.rohr([[-13,0,0],[6,0,0]],[.9,1],'#d2dae6',5);H.GL=2;H.rohr([[5,0,0],[14,0,0]],[1.2,.05],'#cc8cff',4);H.rohr([[-13,0,0],[-15.5,1.8,0],[-18,0,0],[-15.5,-1.8,0],[-13,0,0]],[.6,.6,.6,.6,.6],'#d2dae6',4)},16,{rand:.36,schatten:false}):{zeig(){}};
 E[14]=(T,f,k,c)=>{lade(T,f,k,19,c,34);if(f.b(20)){f.L=feinde(T.x,T.z,120,20).filter(m=>nah(T,m)&&(m.x-T.x)*T.C+(m.z-T.z)*T.I>-6).slice(0,7);ring(T.x,T.g,T.z,56,15,c[0],c[2]);stern(T.x,T.g+34,T.z,36,c[1],8)}
  if(k>=20&&k<49){const A=feinde(T.x,T.z,150,30),L=f.L||[],y=T.g+30;for(const m of L){let b=null,s=26;for(const q of A){const d=Math.hypot(q.x-m.x,q.z-m.z);if(d<s){s=d;b=q}}if(b){m.x=b.x;m.z=b.z;m.g=b.g}}
   for(let i=0;i<7;i++){const w=(i-3)*.42,X=T.x-T.C*6-T.I*sin(w)*18,Y=y+cos(w)*14,Z=T.z-T.I*6+T.C*sin(w)*18,m=L.length?L[i%L.length]:null,e=(i/L.length|0)*2.1+i,p=m?{x:m.x-T.C*m.r*.4+cos(e)*4,z:m.z-T.I*m.r*.4+sin(e)*4,y:m.g+m.h*(.35+.12*(i%4))}:(()=>{const q=vor(T,92,(i-3)*20);return{x:q.x,z:q.z,y:K3D.hAt(q.x,q.z/YS)+5}})(),u=k<42?glatt((k-19)/5):1-glatt((k-42)/6),dx=p.x-X,dy=p.y-Y,dz=p.z-Z,l=Math.hypot(dx,dz)||1,x=X+dx*u,yy=Y+dy*u,z=Z+dz*u,h=Math.atan2(dy,l);
    nadel.zeig(x-dx/l*9,yy-Math.sin(h)*9,z-dz/l*9,{a:Math.atan2(dz,dx),n:h,s:1});if(u>.12)strahl(T.x+T.C*13,T.g+27,T.z+T.I*13,x-dx/l*20,yy-Math.sin(h)*20,z-dz/l*20,.22,i%2?c[1]:c[0]);if(k<24)spane(x,yy,z,1,[W,c[0]],1)}
   if(k>=26&&k<42&&k%5===0)for(const m of L)ring(m.x,m.g+m.h*.3,m.z,14,8,c[0],c[1],24)}
  for(const t of[24,42])if(f.b(t)){for(const m of f.L||[]){stern(m.x,m.g+m.h*.5,m.z,t===24?30:24,c[1],8);spane(m.x,m.g+m.h*.5,m.z,t===24?10:14,[W,c[0],c[1]],4.4,t===24?{}:{a:T.a+PI,w:.7});decke(1,m.x,m.g+1,m.z,{r:20,l:50,g:3,aus:20,c:c[1],c2:c[2]})}if(t===24){const p=vor(T,60);bogen(0,T.x,T.g+20,T.z,{a:T.a,w:1.15,r0:30,r1:104,h:4,l:11,c:W,c2:c[1]});ring(p.x,T.g,p.z,60,14,c[0],c[2])}else{const p=vor(T,14);stern(p.x,T.g+26,p.z,30,c[0],7);ring(T.x,T.g,T.z,50,14,c[1],c[2],70)}}};

 // Ein Loewe aus Jadefeuer, gebaut als ein Netz (Blick +x, im Sprung gestreckt): Leib, Kopf mit Maehnenkranz, vier Beine, Schweif
 // 15 Loewengeneral: ein riesiger Bogen aus Jadelicht, der weiterlaeuft, danach ein ganzer Kreis
 E[15]=(T,f,k,c)=>{const J=['#2ee89a','#98ffd0','#ffd860'];lade(T,f,k,19,c,28);
  if(k>=20&&k<=24){const a=T.a-1.5+(k-20)*.75;for(let i=0;i<3;i++){const r=26+i*15;hoch(funke,T.x+cos(a)*r,T.g+18+i*2,T.z+sin(a)*r,{l:18,vx:-sin(a)*2,vz:cos(a)*2,vy:.6,c:J[i],je(q,u){q.s=2.2*(1-u)}})}}
  if(f.b(21)){bogen(0,T.x,T.g+20,T.z,{a:T.a,w:1.55,r0:34,r1:66,h:9,ki:.12,l:13,c:W,c2:J[0]});bogen(0,T.x,T.g+14,T.z,{a:T.a,w:1.5,r0:24,r1:56,h:6,ki:-.1,l:16,c:J[2],c2:J[0]});ring(T.x,T.g,T.z,54,14,J[1],J[0])}
  if(k>=22&&k<=32&&k%2===0){const d=62+(k-22)*5;bogen(1,T.x,T.g+10,T.z,{a:T.a,w:1.1,r0:d-10,r1:d,h:8,l:7,c:k%4?J[0]:W,c2:J[0]});for(let i=0;i<kn(5);i++){const a=T.a+rn(-1.1,1.1),x=T.x+cos(a)*d,z=T.z+sin(a)*d;flamme.lass(x,K3D.hAt(x,z/YS)+2,z,{l:18,vy:.5,a:rn(0,6),c:J[i%2],je(q,u){q.s=2.8*(1-u)}})}}
  if(f.b(22)){const p=vor(T,34);FX3.staub(p.x,T.g,p.z,10,ERDE(),1.7);decke(2,p.x,T.g+1,p.z,{r:42,l:50,g:4,aus:22,c:J[0],c2:'#0e6a48'});for(const m of feinde(T.x,T.z,66,8))if((m.x-T.x)*T.C+(m.z-T.z)*T.I>0){stern(m.x,m.g+m.h*.5,m.z,30,J[1],8);spane(m.x,m.g+m.h*.5,m.z,8,[W,J[0],J[2]],4.4)}}
  if(k>=36&&k<49){const a=T.a-(k-36)*.52;bogen(0,T.x,T.g+20,T.z,{a,w:1,r0:28,r1:60,h:5,ki:.1,l:6,c:k%2?W:J[1],c2:J[0]});if(k%2===0)hoch(flamme,T.x+cos(a)*50,T.g+14,T.z+sin(a)*50,{l:16,vy:.4,a,c:J[k%3],je(q,u){q.s=2.6*(1-u)}});if(k%4===0)FX3.staub(T.x,T.g,T.z,3,ERDE(),1.4)}
  if(f.b(49)){wumms(T.x,T.g,T.z,66,c);ring(T.x,T.g,T.z,82,17,J[2],J[0]);decke(2,T.x,T.g+1.2,T.z,{r:50,l:56,g:4,aus:22,c:'#f0b830',c2:'#0e6a48'});spane(T.x,T.g+16,T.z,18,GOLD,5.4,{h:2.2})}};

 // 16 Kronwache: aus dem Zepter bricht Licht, je ein Strahl haengt an jedem Monster, zum Schluss faellt eine Saeule auf jedes
 E[16]=(T,f,k,c)=>{lade(T,f,k,21,c,32);const X=T.x+T.C*2-T.I*-9,Z=T.z+T.I*2+T.C*-9,Y=T.g+56;
  if(k>=8&&k<21&&k%2===0){const a=k*1.3,p=vor(T,8,-9);hoch(funke,p.x+cos(a)*20,T.g+rn(4,18),p.z+sin(a)*20,{l:14,vx:-cos(a)*1.4,vz:-sin(a)*1.4,vy:1.2,c:c[k%4?0:1],je(q,u){q.s=2*(1-u*.4)}})}
  if(f.b(22)){stern(X,Y,Z,46,c[1],10);ring(T.x,T.g,T.z,115,20,c[0],c[2]);ring(T.x,T.g,T.z,70,16,W,c[1]);decke(1,T.x,T.g+1.2,T.z,{r:44,l:60,g:5,aus:24,c:c[1],c2:c[2]})}
  if(k>=22&&k<46){stern(X,Y,Z,20+4*sin(k*1.1),k%2?W:c[1],3);strahl(X-1.2,Y,Z,X-1.2,Y+80,Z,.8+.2*sin(k*1.4),c[1]);strahl(X+1.2,Y,Z,X+1.2,Y+80,Z,.5,W);const L=feinde(T.x,T.z,115,20).filter(m=>nah(T,m)).slice(0,9);
   L.forEach((m,i)=>{const u=glatt((k-21-i*.4)/4),y=m.g+m.h*.5,x=X+(m.x-X)*u,q=Y+(y-Y)*u,z=Z+(m.z-Z)*u,b=.5+.14*sin(k*1.3+i*2);strahl(X,Y,Z,x,q,z,b,W);zackig(X,Y,Z,x,q,z,1.5,c[1],7);if(u>=1){if((k+i)%6===0){stern(m.x,y,m.z,22,c[1],6);spane(m.x,y,m.z,4,[W,c[0],c[1]],3.4)}if((k+i)%8===0)ring(m.x,m.g,m.z,18,9,c[0],c[1])}})}
  if(f.b(46)){const p=vor(T,16);wumms(p.x,T.g,p.z,50,c,{ohne:1});ring(T.x,T.g,T.z,115,18,c[1],c[2]);for(const m of feinde(T.x,T.z,118,20).filter(m=>nah(T,m)).slice(0,9)){blitz(m.x,m.g,m.z,104,3.2,W,9);blitz(m.x,m.g,m.z,104,5,c[1],13);stern(m.x,m.g+m.h*.5,m.z,34,c[1],9);ring(m.x,m.g,m.z,30,13,c[0],c[2]);decke(1,m.x,m.g+1,m.z,{r:22,l:54,g:3,aus:22,c:c[1],c2:c[2]});for(let i=0;i<5;i++){const a=i*1.257;kristall.lass(m.x,m.g+12,m.z,{l:24,vx:cos(a)*2.4,vz:sin(a)*2.4,vy:rn(1,2.6),schwer:.16,a,c:i%2?W:c[1],je(q,u){q.n+=.3;q.s=.95*(1-u)}})}}}};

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
