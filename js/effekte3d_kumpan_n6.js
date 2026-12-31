// Fallen Thrones - SURVIVAL: BILDER DER SPEZIALATTACKEN DER SECHS NEUEN THRONLINGE (a_wk17 bis a_wk22 zweite Form, a_wl17 bis a_wl22 dritte). Nur Bild, nie Spielregel (Regeln: begleiter_n6_regeln.js)
// =====================================================================================
// Aufbau und Werkzeug wie effekte3d_kumpan.js und effekte3d_kumpan3.js: T = Ort und Blick des Thronlings, f Gedaechtnis, k Bild der Attacke, c Farben [hell, voll, dunkel]. Liest nur, was auch der Online-Gast kennt
// =====================================================================================
if(typeof HELDEN6!=='undefined'&&HELDEN6.an)(()=>{
 if(typeof FX3==='undefined'||!FX3.KUM||typeof H6==='undefined')return;
 const{decke,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS,modell}=FX3.W,{ring,blitz,funke,flamme,kristall,geist,FEU,GOLD}=FX3.SRV,{F,glatt,wumms,lade,bug,staubspur,zaehne,hoch,neu}=FX3.KUM,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 Object.assign(F,{17:['#fff0b0','#e8b040','#5a3a10'],18:['#f4fcff','#7ac4ee','#2a5a9a'],19:['#fff0a0','#f0b830','#5a3410'],20:['#ffe07a','#ff7a20','#5a1a08'],21:['#f0dcff','#a868f0','#1c0c3a'],22:['#ffe08a','#ff6a20','#6a1408']});
 const vor=(T,d,s=0)=>({x:T.x+T.C*d-T.I*s,z:T.z+T.I*d+T.C*s}),hoehe=(x,z)=>K3D.hAt(x,z/YS),E2={},E3={};
 const wuchs=(x,g,z,o)=>kristall.lass(x,g-3,z,{l:o.l||34,vy:0,a:o.a||0,n:o.n??.5,c:o.c,je(q,u){const w=Math.min(1,q.t/3)*Math.min(1,(1-u)*3)*o.s;q.s=[1.6*w,2.4*w,1.6*w]}});
 const glut=(x,y,z,s,l=16)=>flamme.lass(x,y,z,{l,vy:.5,a:rn(0,6),c:FEU[(Math.random()*3)|0],je(q,u){q.s=s*(1-u)}});
 // Eigene Stuecke, einmal gebaut: Kaeselaib, Maus, Glutbrocken
 const laib=modell(()=>{H.GL=.6;H.orte([0,0,0],[[1,0,0],[0,0,-1],[0,1,0]],()=>{H.dreh([[-2.4,9.6],[-1.6,10],[1.6,10],[2.4,9.6]].map(([y,r])=>[y,r,r]),{c:'#f7c93a',n:12})});H.GL=0;for(const[a,r,q]of[[.4,5,1.9],[1.9,6.4,1.5],[3.3,4,2.3],[4.6,6.6,1.7],[5.5,2.4,1.3]])for(const s of[1,-1])H.kug(cos(a)*r,sin(a)*r,s*2.3,q,q,.4,'#b87812',{n:6,m:3})},4,{rand:.4,schatten:false});
 const maus=modell(()=>{H.GL=0;H.kug(-1,3.2,0,5,3,2.9,'#ffffff',{n:7,m:4});H.kug(4.6,3.6,0,2.8,2.2,2.2,'#ffffff',{n:6,m:4});H.kug(7,3,0,.7,.6,.7,'#f0a0a8',{n:4,m:3});for(const s of[1,-1])H.kug(3.2,6,s*2,.6,1.9,1.7,'#f0b8bc',{n:6,m:3});H.rohr([[-5.4,2.8,0],[-9,2,1.2],[-13,4,-.6]],[.7,.5,.08],'#f0a0a8',3)},60,{rand:.34,schatten:false});
 const klump=modell(()=>{H.GL=0;H.dreh([[-5,1.6,1.8],[-2.6,4.8,4.4],[1,5.2,5],[4,3.4,3],[5.2,.4,.4]],{c:'#3a2c2c',n:6});H.GL=2;for(const[x,y,z]of[[3.6,1.4,2.4],[-1,2.6,-3.8],[1.6,-2,-3.6],[-3.6,.4,2.4],[.4,4.2,.6]])H.kug(x,y,z,1.7,1.7,1.7,'#ff9a30',{n:5,m:3})},8,{rand:.4,schatten:false});

 // ============================================================ 17 LAEUTWICHT und DOMGLOCKE: Klangwellen aus Gold
 const klang=(T,R,c,o={})=>{ring(T.x,T.g,T.z,R*1.1,18,c[0],c[2]);ring(T.x,T.g,T.z,R*.72,14,W,c[1],10);ring(T.x,T.g,T.z,R*.9,16,c[1],c[2],24);bogen(2,T.x,T.g+(o.h||20),T.z,{w:PI,r0:R*.3,r1:R*.96,h:3,l:14,c:c[0],c2:c[1]});spane(T.x,T.g+24,T.z,o.n||12,[W,c[0],c[1]],4.4)};
 E2[17]=(T,f,k,c)=>{lade(T,f,k,20,c,22);if(f.b(20)){wumms(T.x,T.g,T.z,46,c);klang(T,62,c)}if(f.b(32))klang(T,82,c,{n:8});if(k>20&&k<44&&k%4===0){const a=rn(0,TAU);hoch(funke,T.x+cos(a)*16,T.g+rn(20,38),T.z+sin(a)*16,{l:22,vy:.9,c:c[k%8?0:1],je(q,u){q.s=1.9*(1-u)}})}};
 E3[17]=(T,f,k,c)=>{lade(T,f,k,20,c,28);[20,32,46].forEach((t,i)=>{if(!f.b(t))return;const R=[54,80,106][i];klang(T,R,c,{h:24+i*4,n:12+i*6});if(i<2){stern(T.x+T.C*14,T.g+30,T.z+T.I*14,36,c[1],10);return}wumms(T.x,T.g,T.z,66,c);const n=kn(14);for(let j=0;j<n;j++){const a=j/n*TAU,r=rn(54,68),x=T.x+cos(a)*r,z=T.z+sin(a)*r;wuchs(x,hoehe(x,z),z,{a,s:1.25,c:j%2?'#a8adb8':'#7c828e'})}});
  if(k>=20&&k<60&&k%3===0){const a=k*.9;hoch(funke,T.x+cos(a)*24,T.g+rn(26,56),T.z+sin(a)*24,{l:26,vy:1,c:k%2?c[0]:c[1],je(q,u){q.s=2.2*(1-u)}})}};

 // ============================================================ 18 SPIEGELFUCHS und PRISMAFUCHS: Scherben
 const GL=['#f4fcff','#bfe4fa','#ff9ad8','#c8a8ff'],splitter=(x,y,z,n,v)=>{for(let i=0;i<kn(n);i++){const a=i/n*TAU+rn(-.2,.2);kristall.lass(x,y,z,{l:rn(18,28),vx:cos(a)*v*rn(.6,1.1),vz:sin(a)*v*rn(.6,1.1),vy:rn(.6,2.2),schwer:.14,a,n:1.1,c:GL[i%4],je(q,u){q.n+=.3;q.s=[.8*(1-u),1.5*(1-u),.8*(1-u)]}})}};
 E2[18]=(T,f,k,c)=>{lade(T,f,k,18,c,18);const an=k>=18&&k<36;bug(T,f,an,c,{h:4,st:12});if(an){if(k%2===0){const s=rn(-12,12),p=vor(T,-8,s);wuchs(p.x,T.g,p.z,{a:T.a,n:-.4,s:rn(.7,1.1),l:46,c:GL[(k>>1)%4]})}if(k%3===0)spane(T.x,T.g+16,T.z,3,GL,3)}
  if(f.b(43)){wumms(T.x,T.g,T.z,52,c,{ohne:1});splitter(T.x,T.g+18,T.z,18,3.4);const n=kn(9);for(let i=0;i<n;i++){const a=i/n*TAU,x=T.x+cos(a)*34,z=T.z+sin(a)*34;wuchs(x,hoehe(x,z),z,{a,s:1.4,c:GL[i%4]})}}};
 E3[18]=(T,f,k,c)=>{lade(T,f,k,22,c,24);const d=k<22?0:k<32?glatt((k-22)/10)*112:k<42?112:k<49?112*(1-glatt((k-42)/7)):0;
  if(f.b(22)){bogen(0,T.x,T.g+16,T.z,{a:T.a,w:.95,r0:18,r1:60,h:4,l:13,c:W,c2:c[1]});stern(T.x+T.C*16,T.g+22,T.z+T.I*16,34,c[1],9)}
  if(d>4)for(let i=-4;i<5;i++){const a=T.a+i*.225,x=T.x+cos(a)*d,z=T.z+sin(a)*d,zur=k>=42;kristall.zeig(x,hoehe(x,z)+14+(k>=32&&k<42?2*sin(k*.5+i):0),z,{a,n:zur?1.57:-1.57,r:k*.2,s:[1.3,3.2,1.3],c:GL[(i+4)%4]});if(k%2&&k!==33)funke.lass(x,hoehe(x,z)+14,z,{l:10,c:GL[(i+4)%4],je(q,u){q.s=1.4*(1-u)}})}
  if(f.b(32))for(let i=-4;i<5;i+=2){const p={x:T.x+cos(T.a+i*.225)*112,z:T.z+sin(T.a+i*.225)*112};stern(p.x,hoehe(p.x,p.z)+14,p.z,14,W,6)}if(f.b(42))bogen(0,T.x,T.g+16,T.z,{a:T.a,w:.95,r0:70,r1:112,h:3,l:9,c:c[1],c2:W});if(f.b(49)){stern(T.x,T.g+26,T.z,40,c[0],9);splitter(T.x,T.g+24,T.z,10,2.4)}};

 // ============================================================ 19 LAIBROLLER und MAUSGENERAL: Kaese rollt, Maeuse rennen
 E2[19]=(T,f,k,c)=>{lade(T,f,k,20,c,20);if(k<20)return;const d=14+(k-20)*5.4;if(k<=42){const p=vor(T,d),g=hoehe(p.x,p.z),u=Math.min(1,(k-20)/3);laib.zeig(p.x,g+11.5*(.7+.3*u)+Math.abs(sin(k*.55))*2.4,p.z,{a:T.a,n:-(k-20)*.54,s:1.15*(.7+.3*u)});if(k%2)staub(p.x,g,p.z,2);if(k%2===0){decke(0,p.x,g+1,p.z,{r:9,l:50,g:2,aus:22,c:'#c89a40',c2:'#3a2410'});ball(p.x+rn(-5,5),g+5,p.z+rn(-5,5),rn(1.2,2.2),'#f7c93a',{vy:rn(.8,1.8),l:20})}}
  if(f.b(20)){const p=vor(T,18);stern(p.x,T.g+12,p.z,26,c[1],8);ring(p.x,T.g,p.z,26,12,W,c[1])}
  if(f.b(43)){const p=vor(T,d),g=hoehe(p.x,p.z);stern(p.x,g+12,p.z,36,c[1],10);ring(p.x,g,p.z,38,14,c[0],c[2]);for(let i=0;i<kn(12);i++){const a=i/12*TAU;ball(p.x,g+10,p.z,rn(2,4),i%2?'#f7c93a':'#ffe27a',{vx:cos(a)*rn(1.4,3),vz:sin(a)*rn(1.4,3),vy:rn(1.4,3.2),l:28})}}};
 const staub=(x,g,z,n)=>FX3.staub(x,g,z,n,ERDE(),1.2),FELL=['#8a7f8a','#a08a70','#c8bdb4','#6a6070'];
 E3[19]=(T,f,k,c)=>{lade(T,f,k,20,c,26);[[20,35,30],[37,53,34]].forEach(([t0,t1,b],w)=>{if(k<t0-3||k>t1+7)return;if(f.b(t0)){const p=vor(T,12);ring(p.x,T.g,p.z,34,13,W,c[1]);staub(p.x,T.g,p.z,8)}const n=w?16:12,D=14+(k-t0)*7,al=k>t1?1-(k-t1)/7:1;for(let i=0;i<n;i++){const s=((i*.618)%1-.5)*2*b,r=((i*.382)%1)*34,d=D-r;if(d<6)continue;const p=vor(T,d,s*Math.min(1,.4+d/50)),g=hoehe(p.x,p.z),h=Math.abs(sin(k*.62+i*1.7));maus.zeig(p.x,g+h*3.4,p.z,{a:T.a+.12*sin(k*.3+i),n:.16*cos(k*.62+i*1.7),s:(w&&i<2?1.7:1.15)*al,c:w&&i<2?'#ffd24a':FELL[i%4]});if((k+i)%6===0)FX3.staub(p.x-T.C*6,g,p.z-T.I*6,1,ERDE(),.9)}
   if(k%4===0&&k<t1){const p=vor(T,D);decke(0,p.x,T.g+1,p.z,{r:b*.7,l:44,g:2,aus:20,c:'#a8865a',c2:'#2a1a10'})}})};

 // ============================================================ 20 GLUTKUGEL und SCHLOTRIESE: Feuer und Glutbrocken
 E2[20]=(T,f,k,c)=>{lade(T,f,k,18,c,18);const an=k>=18&&k<37;bug(T,f,an,c,{h:5,st:13,r0:14,r1:32});if(an){for(let i=0;i<2;i++)glut(T.x-T.C*6+rn(-9,9),T.g+rn(4,28),T.z-T.I*6+rn(-9,9),rn(2.4,3.8),18);if(k%2===0)decke(0,T.x,T.g+1,T.z,{r:15,l:70,g:2,aus:30,c:'#ff7a20',c2:'#1c0a04'});if(k%3===0)spane(T.x,T.g+12,T.z,4,FEU,3.6)}
  if(f.b(42)){wumms(T.x,T.g,T.z,48,c);for(let i=0;i<kn(12);i++){const a=i/12*TAU;flamme.lass(T.x+cos(a)*10,T.g+2,T.z+sin(a)*10,{l:rn(20,30),vx:cos(a)*1.3,vz:sin(a)*1.3,vy:.5,a,c:FEU[i%3],je(q,u){q.s=[3.2*(1-u),4.2*(1-u)*Math.min(1,q.t/3),3.2*(1-u)]}});if(i%3===0)ball(T.x,T.g+16,T.z,rn(2.4,3.6),'#3a2c2c',{vx:cos(a)*2.6,vz:sin(a)*2.6,vy:rn(1.6,3),l:28})}}};
 const ORT=[[40,0],[62,-20],[62,20],[90,-10],[92,14]];
 E3[20]=(T,f,k,c)=>{lade(T,f,k,24,c,30);if(f.b(24)){wumms(T.x,T.g,T.z,52,c);for(let i=0;i<kn(9);i++){const a=i/9*TAU;wuchs(T.x+cos(a)*36,T.g,T.z+sin(a)*36,{a,s:1.2,c:i%2?'#4a3a3a':'#6a4a3a'})}}
  if(k>24&&k<48&&k%2===0)glut(T.x-T.C*7+rn(-4,4),T.g+44,T.z-T.I*7+rn(-4,4),rn(2,3.4),22);
  ORT.forEach(([d,s],i)=>{const t1=38+i*4,t0=t1-12,p=vor(T,d,s),g=hoehe(p.x,p.z),u=(k-t0)/12;if(k>=t0&&k<t1)bogen(1,p.x,g+1.4,p.z,{w:PI,r0:26,r1:28.6,l:2,c:c[1]});if(u>=0&&u<1){const x=T.x+(p.x-T.x)*u,z=T.z+(p.z-T.z)*u,y=T.g+44+(g-T.g-38)*u+sin(u*PI)*52;klump.zeig(x,y,z,{a:T.a+k*.2,n:-u*6,s:1.35});glut(x,y,z,2.6,14)}
   if(f.b(t1)){wumms(p.x,g,p.z,38,c);for(let j=0;j<kn(7);j++){const a=j/7*TAU;flamme.lass(p.x+cos(a)*7,g+2,p.z+sin(a)*7,{l:rn(20,30),vx:cos(a),vz:sin(a),vy:.5,a,c:FEU[j%3],je(q,v){q.s=[2.8*(1-v),3.6*(1-v)*Math.min(1,q.t/3),2.8*(1-v)]}})}}})};

 // ============================================================ 21 MONDFALTER und FINSTERFALTER: Schatten zieht, Licht blitzt
 const sog=(p,g,R,k,c)=>{for(let i=0;i<2;i++){const a=rn(0,TAU),y=rn(4,26);funke.lass(p.x+cos(a)*R,g+y,p.z+sin(a)*R,{l:13,vx:-cos(a)*R/14+sin(a)*1.4,vz:-sin(a)*R/14-cos(a)*1.4,vy:(16-y)/14,c:c[i],je(q,u){q.s=1+1.4*u}})}if(k%6===0)ring(p.x,g,p.z,R*.9,14,c[1],c[2],R*-.6)};
 E2[21]=(T,f,k,c)=>{lade(T,f,k,18,c,26);const p=vor(T,42),g=hoehe(p.x,p.z);if(k>=16&&k<36){const w=glatt((k-16)/5),s=w*(k>32?1-(k-32)*.15:1);if(f.b(16))decke(3,p.x,g+1.2,p.z,{r:42,l:26,g:6,aus:8,c:c[2],c2:c[1]});kugel.zeig(p.x,g+18,p.z,{s:8.5*s*(1+.06*sin(k)),c:'#140a28'});for(let i=0;i<6;i++){const a=i/6*TAU+k*.16;kristall.zeig(p.x+cos(a)*13*s,g+18+sin(a*2+k*.1)*3,p.z+sin(a)*13*s,{a,n:1.57,s:[.7*s,1.6*s,.7*s],c:i%2?c[1]:'#ffe08a'})}sog(p,g,52,k,c)}
  if(f.b(36)){stern(p.x,g+18,p.z,58,'#ffe08a',12);stern(p.x,g+18,p.z,34,W,9);ring(p.x,g,p.z,50,17,'#ffe08a',c[1]);ring(p.x,g,p.z,34,13,W,c[1]);bogen(2,p.x,g,p.z,{w:PI,r0:14,r1:22,h:0,st:110,l:18,c:'#fff0b8'});spane(p.x,g+16,p.z,18,[W,'#ffe08a',c[1]],4.8)}};
 E3[21]=(T,f,k,c)=>{lade(T,f,k,22,c,36);const p=vor(T,50),g=hoehe(p.x,p.z);if(k>=20&&k<50){const w=glatt((k-20)/7),z=k>45?1+(k-45)*.09:1,s=w*z;if(f.b(21))decke(3,p.x,g+1.2,p.z,{r:58,l:36,g:7,aus:8,c:c[2],c2:c[1]});kugel.zeig(p.x,g+27,p.z,{s:14*s*(1+.05*sin(k*.9)),c:'#0c0618'});for(let i=0;i<12;i++){const a=i/12*TAU+k*.09,l=i%2?1:1.5;kristall.zeig(p.x+cos(a)*15*s,g+27+sin(a)*15*s,p.z,{a:0,n:a-PI/2,s:[1.3*s,2.6*l*s,1.3*s],c:i%2?'#ffe08a':'#ff9a3a'})}sog(p,g,72,k,c);if((k-22)%6===0&&k>21)ring(p.x,g,p.z,42,12,'#ff9a3a',c[2])}
  if(f.b(50)){wumms(p.x,g,p.z,68,['#fff0b8','#ff9a3a','#1c0c3a']);stern(p.x,g+27,p.z,84,c[1],14);stern(p.x,g+27,p.z,50,W,10);bogen(2,p.x,g,p.z,{w:PI,r0:20,r1:32,h:0,st:150,l:22,c:'#fff0b8'});for(let i=0;i<kn(12);i++){const a=i/12*TAU;kristall.lass(p.x,g+22,p.z,{l:rn(22,32),vx:cos(a)*3.4,vz:sin(a)*3.4,vy:rn(.6,2),schwer:.1,a,n:1.2,c:i%2?'#ffe08a':c[1],je(q,u){q.s=[1.1*(1-u),2.6*(1-u),1.1*(1-u)]}})}}};
 const kugel=modell(()=>{H.GL=0;H.kug(0,0,0,1,1,1,'#ffffff',{n:12,m:8})},8,{rand:.08,schatten:false});

 // ============================================================ 22 JUNGDRACHE und KRONENDRACHE: Feuerstrahl aus dem Maul
 const atem=(x,y,z,a,L,k,br,sink=0)=>{for(let i=0;i<3;i++){const w=a+rn(-br,br),v=L/15*rn(.8,1.05),h=FEU[(k+i)%3];flamme.lass(x,y,z,{l:15,vx:cos(w)*v,vz:sin(w)*v,vy:sink/15,a:w,n:-1.45,c:h,je(q,u){const s=(1.2+3.6*u)*(1-u*u*.7);q.s=[s,s*1.7,s]}})}if(k%2===0)funke.lass(x,y,z,{l:16,vx:cos(a+rn(-br,br))*L/14,vz:sin(a+rn(-br,br))*L/14,vy:sink/16+rn(0,.5),c:'#fff0a0',je(q,u){q.s=1.6*(1-u)}})};
 E2[22]=(T,f,k,c)=>{lade(T,f,k,18,c,28);const m=vor(T,24);if(f.b(18)){stern(m.x,T.g+20,m.z,26,c[1],8);ring(m.x,T.g,m.z,24,12,c[0],c[2])}if(k>=18&&k<38)atem(m.x,T.g+20,m.z,T.a+.14*sin((k-18)*.5),66,k,.17,-9);
  if(k>=20&&k<38&&k%3===0){const p=vor(T,rn(34,80),rn(-10,10)),g=hoehe(p.x,p.z);decke(0,p.x,g+1,p.z,{r:rn(11,16),l:80,g:3,aus:34,c:'#ff7a20',c2:'#1c0a04'});glut(p.x,g+2,p.z,rn(2.4,3.6),26)}};
 E3[22]=(T,f,k,c)=>{lade(T,f,k,8,c,20);if(f.b(9)){ring(T.x,T.g,T.z,44,15,W,ERDE());FX3.staub(T.x,T.g,T.z,14,ERDE(),2)}
  if(k>=22&&k<=47){const d=14+(k-22)*4.4,p=vor(T,d),g=hoehe(p.x,p.z),m=vor(T,20);atem(m.x,T.g+50,m.z,T.a,Math.max(10,d-20),k,.1,g-T.g-46);for(let i=0;i<3;i++){const q=vor(T,d+rn(-6,4),rn(-24,24)),G=hoehe(q.x,q.z);flamme.lass(q.x,G,q.z,{l:rn(26,38),vy:.3,a:rn(0,6),c:FEU[(i+k)%3],je(e,u){const w=Math.min(1,e.t/3)*(1-u);e.s=[3.8*w,5.2*w,3.8*w]}})}if(k%2===0){decke(0,p.x,g+1,p.z,{r:24,l:90,g:3,aus:36,c:'#ff6a18',c2:'#1c0a04'});spane(p.x,g+10,p.z,6,FEU,3.8,{h:2})}if(k%6===4){ring(p.x,g,p.z,30,13,c[0],c[2]);brocken(p.x,g+4,p.z,3,STEIN(),2.2)}}
  if(f.b(54)){wumms(T.x,T.g,T.z,60,c);for(let i=0;i<kn(12);i++){const a=i/12*TAU,x=T.x+cos(a)*40,z=T.z+sin(a)*40;wuchs(x,hoehe(x,z),z,{a,s:1.4,c:i%2?'#ffb43a':'#6a4438'});if(i%2)glut(x,T.g+2,z,3.4,26)}}};

 for(const ci in E2)neu('wk'+ci,+ci,E2[ci],KUMPAN.SPEZ[ci].e);for(const ci in E3)neu('wl'+ci,+ci,E3[ci],KUMPAN.SPEZ3[ci].e);
})();
