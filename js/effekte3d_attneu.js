// Fallen Thrones - NEUE ATTACKEN, das Bild dazu: Bewegungen (BWG) und Effekte (FX3). Nur Bild, nie Spielregel. Regel und Schalter: attacken_neu.js
// =====================================================================================
// Alles kommt aus dem Schnappschuss: Geschosse a_n... (t,x,y,vx,vy,age,r,col,o), die Haltung der Figur und p.nk. Darum sehen Online-Gaeste dasselbe.
(()=>{
 if(typeof NEUATT==='undefined')return;const N=NEUATT,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos;
 // ================================================================ BEWEGUNGEN
 if(typeof BWG!=='undefined'&&BWG){const{O,P,V,bahn,stufe,huegel,neu,posen,W}=BWG,{mi}=W,merk=(bau)=>{const M=new Map();return I=>{let v=M.get(I);if(!v)M.set(I,v=bau(I));return v}},
   zwei=merk(I=>posen(I,[[{H:[-2,-4.6,1.4],y:[-.7,.16,.1],c:[-.8,.06,.12],n:[.6,0,0],R:[-1,-1,12],W:[-.5,.1,.86],E:[.86,0,.5],A:[-5,0,7.4,0],B:[4.6,0,-6.4,0],s:[.84,0,0]},{H:[0,-1,0],y:[0,-.12,0],c:[0,-.14,0],n:[0,.1,0],R:[14,1.6,3],W:[.98,.1,.1],E:[0,0,-1],A:[-4.6,0,6.6,.2],B:[5,0,-6.4,.1],s:[1.06,0,2.4]},{H:[2.6,-4.8,0],y:[.3,.26,-.05],c:[.3,.16,-.06],n:[-.2,-.2,0],R:[12.6,-3,-1],W:[.94,-.1,-.3],E:[0,0,-1],A:[-7,0,6.8,.3],B:[8,0,-6.4,0],s:[.9,0,0]}]])[0]),
   zieh=merk(I=>posen(I,[[{H:[-1.4,-5,0],y:[0,.3,0],c:[0,.2,0],n:[0,-.3,0],R:[5,-5,10],L:[5,-5,-12],W:[-.4,-.2,.9],E:[0,-1,0],A:[-4,0,7,0],B:[4,0,-6.8,0],s:[.8,0,0]},{H:[0,1.2,0],y:[0,-.18,0],c:[0,-.26,0],n:[0,-.34,0],R:[2,8,16],L:[2,8,-18],W:[-.1,.7,.7],E:[1,0,0],A:[-4,0,7.6,.1],B:[4,0,-7.4,.1],s:[1.13,0,1]},{H:[-2.6,-4.4,0],y:[0,-.1,0],c:[0,-.16,0],n:[0,.2,0],R:[7,1,5],L:[7,1,-6],W:[-.3,.9,.3],E:[.9,.3,0],A:[-6,0,7.4,0],B:[5,0,-7.2,0],s:[.9,0,0]},{H:[0,1,0],y:[0,-.16,0],c:[0,-.3,0],n:[0,-.4,0],R:[-1,9,15],L:[-1,9,-17],W:[-.1,.95,.3],E:[1,0,0],A:[-4,0,7.6,0],B:[4,0,-7.4,0],s:[1.1,0,0]}]])[0]);
  // VORGATH-1: Hieb rechts, Hieb links (die weiten Boegen A55), dann einmal ganz herum
  if(V.A55){neu('NV1',2,'light',X=>{const n=(X.p.nk|0)||1;if(n!==3)return V.A55.f(Object.assign({},X,{nr:n===1?1:0}));const{k,s,e,I}=X,Q=zwei(I);X.S.bwR=-TAU*stufe(k,s-2.6,s+4.6);return bahn([[0,I,'h'],[s-2.2,Q[0]],[s-.4,Q[1]],[s+3.4,Q[1]],[s+5.4,Q[2]],[s+9,Q[2],'h'],[e+2,mi(Q[2],I,.94),'h']],k,[1.2,.6,.3,0,-.4,.6])},'zwei weite Hiebe, der dritte rundum',{ueb:4,aus:9});N.BEW['VORGATH-1']='NV1';
   // Die weiten Hiebe aus angriff3d_a.js (VORGATH1) laufen in derselben Reihenfolge: 1 und 2 sind seine zwei Schlaege, der dritte ist der Wirbel von hier
   if(V.VORGATH1){const f0=V.VORGATH1.f,w=V.NV1.f;V.VORGATH1.f=X=>{const n=N.hat('VORGATH-1')?X.p.nk|0:0;return n===3?w(X):f0(n?Object.assign({},X,{nr:n}):X)}}}
  neu('NV2',2,'ult',X=>{const{k,s,e,I}=X,Q=zieh(I);const Z=bahn([[0,I,'h'],[s-3,Q[0]],[s+1,Q[1]],[s+9,Q[1],'h'],[s+15,Q[2]],[s+22,Q[2],'h'],[s+28,Q[3]],[e+2,mi(Q[3],I,.9),'h']],k,[1.1,.6,.3,0,-.5,.4]);Z[O.H+1]+=.7*sin(k*1.6)*huegel(k,s+1,s+12);return Z},'wirft die Ketten aus und reisst sie an sich',{ueb:3});N.BEW['VORGATH-2']='NV2';
  // TOVA-1: der Panda zieht alles ein und rollt vorwaerts, Tova steckt mittendrin
  const kug=merk(I=>P(I,{H:[0,-4.4,0],y:[0,.8,0],c:[0,.5,0],n:[0,.5,0],R:[8,-5,5.4],L:[8,-5,-5.4],A:[6,2.6,5,-.4],B:[6,2.6,-5,-.4],s:[.86,0,0]}));
  neu('NT1',15,'sturm',X=>BWG.rolle(X,mi(X.I,kug(X.I),stufe(X.k,0,5)).slice(),X.k*.27,17),'rollt sich ein und kugelt los',{ueb:3,aus:9});N.BEW['TOVA-1']='NT1';N.bewegung()}

 // ================================================================ EFFEKTE
 if(typeof FX3==='undefined'||!FX3.an||typeof FX3B==='undefined'||!FX3B)return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG,BOX,ARC}=FX3,{zeig,mal,flocke,streu,blitz,hier,ENDE,warnt,zu,kl}=FX3B,H=H3N.W,nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
 for(const t of['a_nketten','a_nsteck','a_nruf','a_nherz','a_nranke','a_nrolle'])WEG[t]=true;
 const rot=p=>p&&lookC(p.ci,p.evo).wg||'#ff4030',einmal=(f,n,ja=true)=>{if(!ja||f[n])return false;f[n]=1;return true},neuBild=f=>{const t=bt();if(f.m===t)return false;f.m=t;return true};

 // ---------------------------------------------------------- VORGATH-1: vorn ein schwerer Doppelbogen, der die Flaeche genau fuellt. Der Wirbel bekommt den alten Ring und eine zweite Welle
 // Die entwickelte Figur haengt ihren Vollkreis erst spaeter davor (evo3d_vorgath.js). Der Setzer legt den Bogen nach vorn wieder obenauf, sonst zeigt das Bild mehr als trifft
 {const huelle=a0=>{const w=(p,e,s,g,z)=>{if(!N.hat('VORGATH-1'))return a0(p,e,s,g,z);if(e.w>2){a0(p,e,s,g,z);bogen(0,p.x,g,z,{a:e.a+PI,w:PI*.99,r0:e.r*.45,r1:e.r*1.02,h:20,ki:0,st:3,d:-1,l:17,c:'#ffffff',c2:rot(p)});brocken(p.x,g+4,z,8,STEIN(),2.4);decke(0,p.x,g+1,z,{r:e.r*.9,l:36,g:4,aus:16,c:rot(p),c2:'#2a1010'});return}
   const c=rot(p),R=e.r,d=(p.nk|0)===2?-1:1;bogen(0,p.x,g,z,{a:e.a,w:e.w*1.02,r0:R*.24,r1:R,h:15,ki:d*7,st:-3,d,l:13,c,c2:'#5a0a0a'});bogen(0,p.x,g,z,{a:e.a+d*.08,w:e.w*.86,r0:R*.5,r1:R*.96,h:17,ki:d*7,st:-3,d,l:8,c:'#ffffff',c2:c});bogen(1,p.x,g+1.4,z,{a:e.a,w:e.w,r0:R*.3,r1:R,l:14,c,c2:ERDE()});
   for(let i=0;i<kn(9);i++){const a=e.a+rn(-e.w,e.w),r=R*rn(.78,.96);ball(p.x+cos(a)*r,g+2,z+sin(a)*r,rn(2.4,4.2),ERDE(),{vx:cos(a+d*1.1)*1.2,vz:sin(a+d*1.1)*1.2,l:rn(14,24)});if(i%2)spane(p.x+cos(a)*R*.88,g+15,z+sin(a)*R*.88,1,['#ffffff',c],3,{a:a+d*1.4,w:.2,h:.3})}};Object.defineProperty(w,'evo',{get:()=>a0.evo,set:v=>{a0.evo=v}});return w};
  if(ARC[2]){let akt=huelle(ARC[2]);Object.defineProperty(ARC,2,{configurable:true,enumerable:true,get:()=>akt,set:f=>{akt=huelle(f)}})}}

 // ---------------------------------------------------------- VORGATH-2: Ketten aus echten Gliedern mit Haken
 const ring=modell(()=>{H.GL=0;const q=[];for(let i=0;i<=8;i++){const a=i/8*TAU;q.push([cos(a)*3.5,0,sin(a)*2.1])}H.rohr(q,.85,'#b9a9a4',5)},190,{rand:.55}),
  haken=modell(()=>{H.orte([0,0,0],[[0,-1,0],[1,0,0],[0,0,1]],()=>{H.GL=0;H.dreh([[-3,1.2],[4,1.7],[9,.1]],{c:'#d8dce8',n:6})});for(const s of[-1,1])H.rohr([[1,0,0],[4,0,s*5],[-1,0,s*8.4],[-5,0,s*7.4]],[1.7,1.3,.8,.1],'#d8dce8',5)},24,{rand:.7});
 // Kette von A nach E (x,y,z), hh Durchhang
 const kette=(A,E,hh,dr)=>{const dx=E[0]-A[0],dy=E[1]-A[1],dz=E[2]-A[2],L=Math.hypot(dx,dz),n=Math.min(19,Math.floor(L/5.6)),a=Math.atan2(dz,dx);for(let i=0;i<n;i++){const u=(i+.5)/n;ring.zeig(A[0]+dx*u,A[1]+dy*u-hh*4*u*(1-u)+sin(u*9+dr)*hh*.4,A[2]+dz*u,{a,r:i%2?PI/2:0})}if(L>8)haken.zeig(E[0],E[1],E[2],{a})};
 PROJ.a_nketten=(p,f,g,z)=>{const k=p.age,o=Wv.P[p.o],R=p.r,c=rot(o),x=p.x,y=g+17;if(!f.w)f.w=rn(0,1);
  if(einmal(f,'e',k<8)){bogen(1,x,g+1.6,z,{w:PI,r0:10,r1:R,l:15,c,c2:'#5a0606'});stern(x,y+8,z,50,c,10);spane(x,y,z,18,['#ffffff',c],4.8);FX3.staub(x,g,z,12,ERDE(),1.8)}
  if(k<=N.KZ){const u=k<=N.KA?k/N.KA:k<N.KA+3?1:Math.max(0,1-(k-N.KA-3)/(N.KZ-N.KA-4)),r=R*(k<=N.KA?u*(2-u)*.98+.02:u*u*(3-2*u));mal(6,x,g+1.5,z,R,.96,.75*Math.min(1,(N.KZ+1-k)/6),c,'#ffd0c0');
   if(k>=N.KA&&!f.z){f.z=[];for(const m of[...Wv.P,...Wv.al])if(m&&m!==o&&!m.gone&&!m.down&&m.act!=='die'&&(m.mon||m.slot!==undefined&&!arFriend(o,m))&&Math.hypot(m.x-p.x,(m.y-p.y)*YS)<R+8&&f.z.length<8)f.z.push(m)}
   const Z=(f.z||[]).filter(m=>!m.gone&&m.act!=='die');for(const m of Z){const mz=m.y*YS,h=hg(m.x,mz)+18;kette([x,y,z],[m.x,h,mz],k<N.KA+3?1:-1,k);if(k%3===0&&neuBild(m===Z[0]?f:{}))spane(m.x,h,mz,2,['#ffffff',c],2)}
   const n=8,fr=Math.max(0,n-Z.length);if(r>10)for(let i=0;i<fr;i++){const a=f.w+i/fr*TAU+k*.012;kette([x,y,z],[x+cos(a)*r,g+13+4*sin(i*2.2),z+sin(a)*r],k<N.KA?0:3,k+i)}
   if(k===N.KA+3&&einmal(f,'r'))bogen(1,x,g+1.6,z,{w:PI,r0:R,r1:14,l:16,c:'#ffffff',c2:c})}};

 // ---------------------------------------------------------- ULRIC-1: steckender Speer, der leuchtet, und der Rueckflug als Eisspeer
 const speer=modell(()=>{H.orte([0,0,0],[[0,-1,0],[1,0,0],[0,0,1]],()=>{H.GL=0;H.dreh([[-19,1.2],[13,1.25]],{c:'#7a5234',n:6});H.GL=1;H.dreh([[-20.4,.2],[-18.6,1.8],[-16.6,1.5]],{c:'#e6ac3a',n:6});H.dreh([[11,1.8],[14.6,1.5]],{c:'#e6ac3a',n:7});H.GL=0;H.dreh([[13.6,1.3,.9],[16.4,3.8,1.2],[20,2.8,1],[27.6,.05,.05]],{c:'#eaf4ff',n:4,sh:[.95,1.1]});H.dreh([[-8,.4,3.4,-2],[4,.4,2.6,-1.6],[10,.4,1,0]],{c:'#2d8ad8',n:5})})},16,{rand:.8}),
  eissp=modell(()=>{H.orte([0,0,0],[[0,-1,0],[1,0,0],[0,0,1]],()=>{H.GL=0;H.dreh([[-22,.2],[-10,2.4],[4,3.6],[10,5.4],[26,.05]],{c:'#a8dcff',n:6,sh:[.7,1.2]});H.GL=2;H.dreh([[-16,.1],[2,1.3,1.3,-2.8],[14,.2,.2,-3.4]],{c:'#ffffff',n:4,sh:[1,1]})})},16,{rand:.8});
 PROJ.a_nsteck=(p,f,g,z)=>{const k=p.age,a=(p.col||0)/100,x=p.x,U=bt(),aus=N.ST_L-k,b=aus<90&&(aus>>3)%2;hier(p,f,x,g,z);const zi=k<14?.24*sin(k*1.5)*(1-k/14):0;if(!b)speer.zeig(x-cos(a)*7,g+16+(k<4?4-k:0),z-sin(a)*7,{a,n:-1.02+zi,s:.95});
  const c=FX3B.feind(p)?'#ff5a6a':'#8fd8ff';mal(6,x,g+1.3,z,10+1.6*sin(U*.12),.9,.8,c,'#ffffff');for(let i=0;i<4;i++){const w=i*1.57+a;zeig('kristall',x+cos(w)*5,g+2.4,z+sin(w)*5,nrm([cos(w)*.7,1,sin(w)*.7]),[1,0,0],4.4,6.4,4.4,i%2?'#a8dcff':'#e8f6ff')}
  if(einmal(f,'e',k<6)){FX3.staub(x,g,z,5,ERDE(),.8);spane(x,g+5,z,6,['#ffffff','#8fd8ff'],2.2)}if(U%22===0&&neuBild(f))flocke('kristall',x+rn(-6,6),g+rn(6,20),z+rn(-6,6),{vy:.35,g:0,d:1,l:26,s:rn(1.4,2.2),c:'#dff4ff'})};
 PROJ.a_nruf=(p,f,g,z)=>{const k=p.age,x=p.x,o=Wv.P[p.o],a0=(p.col||0)/100;if(k<8){const u=kl(k/8,0,1);eissp.zeig(x,g+14+u*6,z,{a:a0+rn(-.12,.12)*u,n:-1.02+u*.9,s:.95});if(einmal(f,'e',k>=0)){stern(x,g+12,z,24,'#8fd8ff',9);bogen(1,x,g+1.5,z,{w:PI,r0:4,r1:26,l:12,c:'#bfe8ff',c2:'#4a94d8'});FX3.staub(x,g,z,4,ERDE(),.8)}return}
  const a=Math.atan2(p.vy*YS,p.vx),y=g+19,C=cos(a),S=sin(a);hier(p,f,x,y,z);eissp.zeig(x,y,z,{a,r:k*.4,s:1.1});for(const s of[-1,1])zeig('mond',x-C*4,y,z-S*4,[C,0,S],[-S*s,.3,C*s],9,15,9,s>0?'#bfe8ff':'#ffffff');
  if(neuBild(f)){ball(x-C*18,y,z-S*18,rn(2.4,4),'#dff2ff',{l:16,vy:.05});if(bt()%2)flocke('kristall',x-C*14,y+rn(-4,4),z-S*14+rn(-4,4),{vy:.4,g:.08,l:26,s:rn(2,3.4),c:'#a8dcff'})}};
 ENDE.a_nruf=e=>{spane(e.x,e.y,e.z,8,['#ffffff','#bfe8ff','#7cc4f4'],2.6);stern(e.x,e.y,e.z,18,'#bfe8ff',8)};

 // ---------------------------------------------------------- SYLVA-1: Riesenbluete. auf = wie weit offen, 0 geschlossen bis 1 flach
 const ROSA='#ff6fae',ROSAH='#ffc0dc',LAUB='#62c23c',LAUBH='#c4f25a',HOLZ='#4e8a34';
 PROJ.a_nherz=(p,f,g,z)=>{const k=p.age,R=p.r,x=p.x,U=bt(),T=N.HT,L=N.HL;hier(p,f,x,g,z);if(k<T){warnt(p,x,g+1.3,z,R,k/T)}
  const w=kl((k-4)/26,0,1),gr=w*w*(3-2*w)*(k>L?kl(1-(k-L-6)/20,0,1):1);if(k>=T&&k<L)mal(1,x,g+1.4,z,R,1,.55,HOLZ,'#2a5a1a',x);if(k>=T&&k<L)mal(6,x,g+1.6,z,R,.96,.7,FX3B.feind(p)?'#ff4a6a':LAUB,LAUBH);
  const t=(k-T)%N.HG,greift=k>=T&&k<L-20?kl(1-t/14,0,1):0,zu1=k>L-22?kl((k-L+22)/20,0,1):0,auf=kl((k-T+12)/14,0,1)*(1-zu1)*(.86+.05*sin(k*.09))-.34*greift*(1-zu1),h=30*gr,Y=g+h,q=gr*(1+.12*greift+.2*zu1);
  if(gr>.03){for(let i=0;i<5;i++){const a=i*TAU/5+.4;zeig('dorn',x+cos(a)*4*gr,g-1,z+sin(a)*4*gr,nrm([-cos(a)*.16,1,-sin(a)*.16]),[cos(a),0,sin(a)],15*gr,h*1.15,15*gr,i%2?HOLZ:'#3c7030')}
   for(let i=0;i<7;i++){const a=i*TAU/7;zeig('blatt',x+cos(a)*13*gr,g+4,z+sin(a)*13*gr,nrm([cos(a),.32,sin(a)]),[0,1,0],24*gr,26*gr,24*gr,i%2?LAUB:'#2f8a3a')}
   for(const[n,r,s,o,c]of[[8,8,34,0,ROSA],[6,5,25,.5,ROSAH]])for(let i=0;i<n;i++){const a=(i+o)*TAU/n+.15*sin(k*.05),e=auf*(o?1.02:1.32);zeig('blatt',x+cos(a)*r*q,Y+3*q,z+sin(a)*r*q,nrm([cos(a)*sin(e),cos(e)*.95,sin(a)*sin(e)]),nrm([-cos(a)*cos(e),sin(e),-sin(a)*cos(e)]),s*1.15*q,s*q,s*1.15*q,c)}
   zeig('kugel',x,Y+5*q,z,[0,1,0],[1,0,0],8.6*q,7*q,8.6*q,'#ffd23a')}
  if(einmal(f,'a',k>=T&&k<T+12)){bogen(1,x,g+1.5,z,{w:PI,r0:8,r1:R,l:18,c:ROSA,c2:ROSAH});stern(x,Y+6,z,46,ROSA,11);brocken(x,g+4,z,10,STEIN(),2.2);streu('blatt',x,Y,z,14,3.4,{c:[ROSA,ROSAH,LAUB],s:5,g:.05,vy:2.4,l:70,leicht:1,boden:1})}
  if(einmal(f,'z',k>=L&&k<L+12)){bogen(1,x,g+1.6,z,{w:PI,r0:70,r1:8,l:12,c:'#ffffff',c2:ROSA});bogen(1,x,g+1.5,z,{w:PI,r0:8,r1:64,l:18,c:ROSA,c2:ROSAH});stern(x,Y+8,z,60,ROSA,13);stern(x,Y+8,z,30,'#ffffff',8);streu('blatt',x,Y+6,z,26,4.6,{c:[ROSA,ROSAH,'#ffffff'],s:6,g:.05,vy:3,l:90,leicht:1,boden:1});brocken(x,g+4,z,9,STEIN(),2.4)}
  if(k>T&&k<L&&U%7===0&&neuBild(f)){const a=rn(0,TAU),r=rn(10,R*.8);flocke('blatt',x+cos(a)*r,g+rn(4,34),z+sin(a)*r,{vy:.3,vx:-cos(a)*.5,vz:-sin(a)*.5,g:.01,leicht:1,l:60,s:rn(2.4,4),c:rn(0,1)<.5?ROSAH:LAUBH})}};
 // Ranke: vx, vy = Weg von der Bluete zum Gegner. Schnellt in 4 Bildern hin, zieht dann ein
 PROJ.a_nranke=(p,f,g,z)=>{const k=p.age+1,u=k<5?kl(k/4,0,1):kl(1-(k-7)/11,0,1);if(u<=.04)return;const ex=p.vx*u,ez=p.vy*YS*u,L=Math.hypot(ex,ez)||1,n=Math.max(3,Math.min(9,Math.round(L/9))),A=[p.x,g+30,z],E=[p.x+ex,hg(p.x+ex,z+ez)+15,z+ez],s=zu(p.vx*3+p.vy)*2-1,pt=t=>[A[0]+(E[0]-A[0])*t-ez/L*s*12*sin(t*PI)*(1-u*.5),A[1]+(E[1]-A[1])*t+20*sin(t*PI)*(1.1-u*.7),A[2]+(E[2]-A[2])*t+ex/L*s*12*sin(t*PI)*(1-u*.5)];let v=A;
  for(let i=1;i<=n;i++){const q=pt(i/n),d=[q[0]-v[0],q[1]-v[1],q[2]-v[2]],l=Math.hypot(d[0],d[1],d[2])||1,b=2.6-1.3*i/n,D=[d[0]/l,d[1]/l,d[2]/l];zeig('stabh',v[0],v[1],v[2],D,[0,1,.2],b+.9,l,b+.9,'#16301a');zeig('dorn',v[0],v[1],v[2],D,[0,1,.2],b*5.4,l*1.35,b*5.4,i%2?LAUB:'#3f9a34');v=q}
  if(einmal(f,'e',k>=4)){stern(E[0],E[1],E[2],20,'#a8ea4a',8);spane(E[0],E[1],E[2],6,['#ffffff',LAUBH,ROSA],2.8)}};

 // ---------------------------------------------------------- TOVA-1: Staubwalze, Fahrtwind und Spur um den rollenden Panda
 PROJ.a_nrolle=(p,f,g,z)=>{const o=Wv.P[p.o],k=p.age,a=(p.col||0)/100,C=cos(a),S=sin(a),x=p.x;if(!o||o.act!=='dash'&&k>4)return;mal(6,x,g+1.4,z,p.r+2,.94,.85,FX3B.feind(p)?'#ff4a5a':'#ffe0a0','#ffffff');
  if(f.a!==undefined&&Math.abs(Math.atan2(sin(a-f.a),cos(a-f.a)))>.6){stern(x-C*12,g+18,z-S*12,40,'#ffe0a0',10);bogen(1,x,g+1.5,z,{w:PI,r0:6,r1:40,l:14,c:'#ffffff',c2:ERDE()});brocken(x-C*14,g+8,z-S*14,8,STEIN(),2.4)}f.a=a;
  // Die Pandakugel: weisses Fell, schwarze Ohren, Tatzen und Augen drehen sich mit, Tovas Lanze schaut heraus
  const gr=Wv.srv&&(o.evo||[]).some(v=>v>=0)?1.75:1,e=kl(k/5,0,1)*gr,R=17*e,th=-(o.rush?o.at||k:k)*.27,Y=g+R*.94+2.2*Math.abs(sin(k*.16)),pt=(w,q,l=1)=>{const c=Math.sqrt(Math.max(0,1-q*q))*R*l;return[x+C*cos(w)*c-S*q*R*l,Y+sin(w)*c,z+S*cos(w)*c+C*q*R*l]},fl=(w,q,r,c,l=1)=>{const v=pt(w,q,l),n=nrm([v[0]-x,v[1]-Y,v[2]-z]);zeig('kugel',v[0],v[1],v[2],n,[-S,.01,C],r*e,r*.62*e,r*e,c)};
  zeig('kugel',x,Y,z,[cos(th)*C,sin(th),cos(th)*S],[-S,0,C],R,R,R,'#f6f2ea');for(const q of[-.62,.62]){fl(th+.5,q,6,'#22242e',1.04);fl(th+2.3,q,7,'#22242e',.86);fl(th+4.1,q,7,'#22242e',.86)}for(const q of[-.36,.36])fl(th-.25,q,4.4,'#22242e',.9);fl(th-.55,0,2.6,'#22242e',1.02);fl(th+3.2,0,6,'#c8323a',.86);
  if(neuBild(f)){for(let i=0;i<2;i++){const q=rn(-11,11);ball(x-C*15-S*q,g+rn(2,5),z-S*15+C*q,rn(3.4,6),ERDE(),{vx:-C*.6,vz:-S*.6,vy:rn(.3,.8),l:rn(18,28)})}if(bt()%4===0)bogen(0,x,g,z,{a:a+PI,w:.8,r0:17,r1:30,h:rn(8,26),ki:0,st:0,d:bt()%8?1:-1,l:8,c:'#ffffff',c2:'#e0c890'});if(bt()%9===0)brocken(x-C*12,g+3,z-S*12,1,STEIN(),1.6)}};
})();
