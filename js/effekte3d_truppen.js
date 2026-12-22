// Fallen Thrones - SURVIVAL: SPEZIALATTACKEN DER TRUPPEN IN 3D. Nur Bild, nie Spielregel (Regeln und Trefferflaechen: survival_truppen.js)
// =====================================================================================
// Je Attacke ein Geschoss a_t...: ttor Torschlag, tkugel Kugelkreis, tglut Glutkugel, tklinge Klingenring, tblitz Blitzspeer (dazu tfunke, der Sprung), tregen Pfeilregen, teisen die normale Eisenkugel.
// Gelesen wird nur, was auch der Gast hat: x, y, z, vx, vy, age, r, col. Der sichtbare Rand ist die Flaeche, die trifft.
// Glutkugel und Eisenkugel zeigen ihren Einschlag, sobald sie liegen (vx = vy = 0), der Blitzspeer, wenn er verschwindet (ENDE).
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.SRV||typeof H3N==='undefined'||!H3N||typeof TRUPPEN==='undefined')return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG}=FX3,{ring,flamme,zack,FEU}=FX3.SRV,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 const kl=(v,a,b)=>v<a?a:v>b?b:v,glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),da=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&scene==='arena',je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},hoehe=(x,z)=>K3D.hAt(x,z/YS);
 const M=(f,n,o)=>modell(()=>{H.GL=.6;f()},n,Object.assign({rand:.55},o));
 const platte=M(()=>{H.GL=.2;H.dreh([[-3,3.4,1.9],[5,3,1.6],[10.5,1.7,.9,.5],[13,.1,.1,.9]],{c:W,n:5,sh:[.7,1.2]})},44,{rand:.6}),
  klingeM=M(()=>{H.GL=1;H.rohr([[-4,0,0],[0,0,0],[13,0,0],[19,0,0]],[.5,2.6,2.2,.05],'#e6eefa',4);H.GL=2;H.rohr([[1,.0,0],[13,0,0]],[1.2,.5],'#ff5a3c',4);H.GL=1;H.rohr([[-.5,0,-4],[-.5,0,4]],[.9,.9],'#e0aa3c',5)},14,{rand:.7}),
  glutk=M(()=>{H.GL=2;H.kug(0,0,0,7,7,7,'#ff8a20',{n:11,m:8});H.kug(3.4,1,0,5,5,5,'#ffd860',{n:9,m:6});H.GL=.2;for(const[x,y,z]of[[2,5.4,2.4],[-4.4,4.4,2.4],[-1,-4.6,4.8],[0,3.4,-5.6],[-4,-2.6,-4.6],[3.6,-4.4,-2.6],[-6.4,0,0]])H.kug(x,y,z,2.6,2.3,2.6,'#4a2420',{n:6,m:4})},4,{rand:.8}),
  eisenk=M(()=>{H.GL=.9;H.kug(0,0,0,4,4,4,'#3a4252',{n:9,m:6});H.dreh([[-.7,4.15],[.7,4.15]],{c:'#c8902c',n:9,auf:1})},10,{rand:.6}),
  speerM=M(()=>{H.GL=2;H.rohr([[-22,0,0],[8,0,0]],[.5,1.1],'#a8ecff',5);H.rohr([[6,0,0],[9.4,0,0],[20,0,0]],[1.2,3.4,.05],W,4);H.rohr([[-23,0,0],[-19,0,0],[-13,0,0]],[.1,2,.3],'#5cc8ff',4)},5,{rand:.6}),
  pfeilM=M(()=>{H.GL=.8;H.rohr([[-9,0,0],[7,0,0]],[.7,.7],'#e0c890',4);H.GL=2;H.rohr([[6,0,0],[8,0,0],[13.5,0,0]],[.6,2.1,.05],'#fff0a0',4);H.GL=.5;H.kug(-8,0,0,2.8,2,.4,'#f4f0e0',{n:5,m:3});H.kug(-8,0,0,2.8,.4,2,'#c8f070',{n:5,m:3})},90,{rand:.45});
 // Ende eines Geschosses: jedes meldet sich je Bild (hier). Fehlt es im naechsten, laeuft einmal ENDE am letzten Ort
 const LEB=new Map(),ENDE={};let bild=0;const hier=(f,o)=>{let e=LEB.get(f);if(!e)LEB.set(f,e={});Object.assign(e,o);e.bild=bild};
 FX3.TEIL.push({netze(){},je(){for(const[f,e]of LEB)if(e.bild!==bild){LEB.delete(f);if(da())try{FX3.leise(FX3.stimme(e.o,'a_tblitz'),()=>ENDE[e.t](e))}catch(x){console.error('Truppen-Effekt',e.t,x)}}bild++},weg(){LEB.clear()}});
 const P=(t,f)=>{WEG['a_'+t]=true;PROJ['a_'+t]=(p,m,g,z)=>{if(!da())return;const neu=!m.e;m.e=1;f(p,m,g,z,p.age,neu,je(m,p.age))}};
 const rauch=(x,y,z,n,r,c,v=1)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),w=rn(.4,1.4)*v;ball(x+cos(a)*4,y+rn(0,5),z+sin(a)*4,rn(.6,1)*r,c[i%c.length],{vx:cos(a)*w,vz:sin(a)*w,vy:rn(.3,.9),l:rn(24,40)})}};

 // TORSCHLAG: Druckwelle im Kegel, Steinplatten brechen der Reihe nach aus dem Boden
 P('ttor',(p,f,g,z,k,neu,sch)=>{const a=p.col||0,x=p.x,r=p.r||76;
  if(neu){const X=x+cos(a)*14,Z=z+sin(a)*14;stern(X,g+17,Z,36,'#ffd070',9);stern(X,g+17,Z,18,W,6);spane(X,g+16,Z,18,[W,'#ffe0a0','#ffb040'],5,{a,w:1.1});for(const[q,l,c]of[[1.02,17,'#ffd890'],[.8,13,W]])bogen(1,x,g+1.6,z,{a,w:1.05,r0:8,r1:r*q,l,c,c2:'#c8a060'});bogen(0,x,g+12,z,{a,w:.95,r0:12,r1:r*.96,h:8,l:11,c:'#fff0c8',c2:'#e0a040'});decke(0,x+cos(a)*r*.5,g+1,z+sin(a)*r*.5,{r:r*.5,l:70,g:4,aus:26,c:'#ffc060',c2:'#1c120a'})}
  if(sch&&k<=12){const d=r*k/12;if(k%2===0&&d>12){const n=2+Math.round(k/3);for(let i=0;i<n;i++){const w=a+(n>1?i/(n-1)-.5:0)*1.9+rn(-.07,.07),X=x+cos(w)*d,Z=z+sin(w)*d,h=rn(.75,1.15)*(.7+k/22);platte.lass(X,hoehe(X,Z)-3,Z,{l:34,a:w,n:-.42,c:i%2?STEIN():ERDE(),je(q,u){const e=Math.min(1,q.t/4)*(u>.6?(1-u)/.4:1);q.s=[h,h*Math.max(.02,e),h]}})}}
   const w=a+rn(-1,1);ball(x+cos(w)*d,g+3,z+sin(w)*d,rn(3.4,5.6),ERDE(),{vx:cos(w)*1.5,vz:sin(w)*1.5,vy:rn(.3,.8),l:rn(20,32)});if(k%3===0)brocken(x+cos(w)*d,g+3,z+sin(w)*d,2,STEIN(),1.8)}});

 // KUGELKREIS: Bogen aus Glut hinter der Kugel, sie selbst haengt an der Figur (truppen3d_end.js)
 P('tkugel',(p,f,g,z,k,neu,sch)=>{const r=(p.r||58)-8,D=TRUPPEN.DREH,w=(p.col||0)+kl(k/D,0,1)*TAU,x=p.x,e=glatt(k/5);
  if(neu)ring(x,g,z,r+8,18,'#ffb060','#ff5a20',14);if(!sch||k>D)return;const X=x+cos(w)*r*e,Z=z+sin(w)*r*e;
  bogen(0,x,g+13,z,{a:w-.26,w:.34,r0:r*.42*e,r1:(r+8)*e,h:4,l:10,c:'#ffc070',c2:'#ff5a1c'});spane(X,g+11,Z,2,FEU,3,{a:w+PI/2,w:.5});if(k%2===0)ball(X,g+3,Z,rn(3,5),ERDE(),{vx:cos(w)*.8,vz:sin(w)*.8,vy:.4,l:22});if(k%6===0)decke(3,X,g+1,Z,{r:12,l:34,g:2,aus:18,c:'#3a2418'});
  if(k===D)for(const q of[1,.7])ring(x,g,z,(r+10)*q,14,W,'#ff8a30',10)});

 // KLINGENRING: zehn Klingen fahren nach aussen, bleiben am Rand kurz im Boden stecken
 P('tklinge',(p,f,g,z,k,neu,sch)=>{const r=p.r||62,x=p.x,a0=p.col||0;
  if(neu){for(const[q,l,c]of[[1.04,16,'#ff7a60'],[.76,12,W]])ring(x,g,z,r*q,l,c,'#c81e14',10);bogen(0,x,g+14,z,{a:a0,w:PI,r0:10,r1:r*.9,h:5,l:12,c:'#ffd8c8',c2:'#ff3a24'});stern(x,g+16,z,34,'#ff5a40',8);spane(x,g+14,z,20,[W,'#ffb0a0','#ff4a30'],5.4);decke(0,x,g+1,z,{r:r*.72,l:56,g:3,aus:24,c:'#ff5a3a',c2:'#1c0a08'})}
  const u=1-Math.pow(1-kl(k/11,0,1),1.7),st=glatt((k-10)/3),w=1-glatt((k-24)/7);if(w>.02)for(let i=0;i<10;i++){const a=a0+i/10*TAU+u*.5,q=12+(r-20)*u,X=x+cos(a)*q,Z=z+sin(a)*q;klingeM.zeig(X,hoehe(X,Z)+12-7*st,Z,{a,n:-.95*st+.05,r:k<11?k*.7:0,s:w*(.8+.3*u)});if(sch&&k<11&&(i+k)%3===0)spane(X,g+12,Z,1,['#ffd0c0','#ff5a40'],1.4,{a:a+PI,w:.3})}
  if(sch&&k===11)for(let i=0;i<10;i++){const a=a0+i/10*TAU+.5,X=x+cos(a)*(r-6),Z=z+sin(a)*(r-6);ball(X,g+2,Z,rn(3,4.6),ERDE(),{vy:.5,l:22});spane(X,g+4,Z,2,[W,'#ffd0a0'],2.4)}});

 // GLUTKUGEL
 const liegt=(p,f,t,z)=>{if(p.vx||p.vy)return false;if(!f.aus){f.aus=1;ENDE[t]({x:p.x,z})}return true};
 P('tglut',(p,f,g,z,k,neu,sch)=>{if(liegt(p,f,'tglut',z))return;const x=p.x,vz=p.vy*YS,a=Math.atan2(vz,p.vx),C=cos(a),I=sin(a),y=(typeof p.z==='number'?p.z:g)+19-kl(k/Math.max(1,p.r),0,1)*7,t=bt();
  if(neu){stern(x,y,z,38,'#ffb040',8);stern(x,y,z,20,W,5);spane(x,y,z,16,FEU,5,{a,w:.6});rauch(x-C*4,y-4,z-I*4,9,6,['#8a7a78','#5a4c4c'],1.3);bogen(1,x-C*12,g+1.4,z-I*12,{a,w:PI,r0:6,r1:30,l:13,c:ERDE(),c2:ERDE()})}
  glutk.zeig(x,y,z,{a,n:-t*.12,s:1.45+.06*sin(t*.6)});if(!sch)return;
  for(let i=0;i<3;i++)flamme.lass(x-C*rn(5,11)-I*rn(-6,6),y+rn(-6,5),z-I*rn(5,11)+C*rn(-6,6),{l:rn(12,20),vx:-C*.5,vz:-I*.5,vy:rn(.2,.7),a:rn(0,6),c:FEU[i],je(q,u){q.s=2.5*(1-u)}});if(k%2)ball(x-C*13,y,z-I*13,rn(3.4,5.6),k%4<2?'#5a4848':'#3a3034',{vy:.4,l:28});if(k%3===0)ball(x,g+2,z,rn(2.4,4),ERDE(),{vx:-I*rn(-1,1),vz:C*rn(-1,1),vy:.4,l:18})});
 ENDE.tglut=e=>{const{x,z}=e,g=hoehe(x,z),R=TRUPPEN.W.donnerschlund.sz.R;stern(x,g+15,z,58,'#ff8a20',11);stern(x,g+15,z,32,'#fff0b0',8);for(const[q,l,c]of[[1.06,20,'#ffb040'],[.72,14,W]])ring(x,g,z,R*q,l,c,'#ff4a14',6);decke(0,x,g+1,z,{r:R*.86,l:90,g:3,aus:34,c:'#ff7a20',c2:'#180a06'});spane(x,g+10,z,26,FEU,6);brocken(x,g+4,z,11,STEIN(),2.7);rauch(x,g+8,z,13,9,['#6a5654','#3c3032','#8a6a58'],1.7);
  for(let i=0;i<kn(22);i++){const a=rn(0,TAU),q=rn(4,R*.8);flamme.lass(x+cos(a)*q,g+1,z+sin(a)*q,{l:rn(20,38),vx:cos(a)*.7,vz:sin(a)*.7,vy:rn(.5,1.7),a,c:FEU[i%3],je(b,u){b.s=3.6*(1-u)}})}};
 // Eisenkugel, der normale Schuss: gleicher Bogen wie der Pfeil
 P('teisen',(p,f,g,z,k,neu,sch)=>{if(liegt(p,f,'teisen',z))return;const u=Math.min(1,k/Math.max(1,p.r)),y=(typeof p.z==='number'?p.z:g)+p.col+(11-p.col)*u+sin(u*PI)*p.r*.35,x=p.x,a=Math.atan2(p.vy*YS,p.vx),C=cos(a),I=sin(a);
  if(neu){const X=x+C*12,Z=z+I*12;stern(X,y+2,Z,20,'#ffc050',6);spane(X,y+2,Z,8,FEU,3.6,{a,w:.5});rauch(X,y,Z,5,4,['#b0a8a4','#7a7070'],.9)}eisenk.zeig(x,y,z,{a,n:-k*.25,s:1.05});if(sch&&k%2)ball(x-C*5,y,z-I*5,rn(1.6,2.6),'#9a9290',{vy:.15,l:16})});
 ENDE.teisen=e=>{const g=hoehe(e.x,e.z);stern(e.x,g+11,e.z,24,'#ffb040',7);ring(e.x,g,e.z,TRUPPEN.W.donnerschlund.kugel*1.05,12,'#ffd090','#c8782a');spane(e.x,g+8,e.z,8,FEU,3.2);brocken(e.x,g+3,e.z,3,STEIN(),1.5);rauch(e.x,g+3,e.z,4,4,[ERDE(),'#8a7c74'],.9)};

 // BLITZSPEER
 P('tblitz',(p,f,g,z,k,neu,sch)=>{const x=p.x,a=Math.atan2(p.vy*YS,p.vx),C=cos(a),I=sin(a),y=(typeof p.z==='number'?p.z:g)+16,t=bt();hier(f,{t:'tblitz',o:p.o,x,y,z,a});
  if(neu){stern(x,y,z,30,'#8fe4ff',8);spane(x,y,z,12,[W,'#8fe4ff'],4.6,{a,w:.5});bogen(1,x-C*10,g+1.4,z-I*10,{w:PI,r0:5,r1:28,l:12,c:'#8fe4ff',c2:W})}
  speerM.zeig(x,y,z,{a,r:t*.5,s:1.25});if(!sch)return;for(let i=0;i<2;i++){const q=rn(4,26),s=i?1:-1;zack.lass(x-C*q,y+rn(-3,3),z-I*q,{l:8,a:a+s*rn(.3,1),n:-PI/2+rn(-.5,.5),c:i?W:'#8fe4ff',je(b,u){b.s=[1.6*(1-u),1.5,1.6*(1-u)]}})}
  ball(x-C*16,y,z-I*16,rn(2,3.2),k%2?'#bff0ff':'#5cc0ff',{vy:0,l:16});if(k%2===0)spane(x-C*8,y,z-I*8,1,[W,'#8fe4ff'],2.6,{a:a+PI,w:.4})});
 ENDE.tblitz=e=>{stern(e.x,e.y,e.z,26,'#8fe4ff',8);spane(e.x,e.y,e.z,12,[W,'#8fe4ff','#4aa8ff'],3.8)};
 // Der Sprung zum Nachbarn: Anfang und Ende rechnen sich aus vx, vy (8 Bilder)
 P('tfunke',(p,f,g,z,k,neu,sch)=>{if(neu){const n=Math.min(k,8);f.x0=p.x-p.vx*n;f.z0=(p.y-p.vy*n)*YS;f.x1=f.x0+p.vx*8;f.z1=f.z0+p.vy*8*YS;stern(f.x1,g+15,f.z1,24,'#8fe4ff',8);spane(f.x1,g+15,f.z1,7,[W,'#8fe4ff'],3)}
  if(!sch||k>10||k%2)return;const dx=f.x1-f.x0,dz=f.z1-f.z0,L=Math.hypot(dx,dz),a=Math.atan2(dz,dx);for(const c of['#5cc8ff',W])zack.lass(f.x0,g+15,f.z0,{l:4,a,n:-PI/2,r:rn(0,6),c,s:[c===W?1.3:2.8,L/10,c===W?1.3:2.8]})});

 // PFEILREGEN: Pfeile steigen auf, am Boden waechst der Kreis, dann vier Schauer
 P('tregen',(p,f,g,z,k,neu,sch)=>{const x=p.x,r=p.r||50,B=TRUPPEN.REGEN;
  if(neu){for(const a of Wv.al)if(a.kind==='t_himmel'&&a.sz&&a.act==='attack'&&(a.bes===p.o||a.bes===undefined)){const y=K3D.hAt(a.x,a.y),w=Math.atan2(z-a.y*YS,x-a.x);stern(a.x,y+44,a.y*YS,26,'#e8ff9a',8);for(let i=0;i<7;i++)pfeilM.lass(a.x+rn(-3,3),y+40,a.y*YS+rn(-3,3),{l:17,a:w,n:1.2,vx:cos(w)*rn(1.4,3)+rn(-.7,.7),vz:sin(w)*rn(1.4,3)+rn(-.7,.7),vy:rn(8,10.5),s:1.1});break}}
  if(sch&&k%9===0&&k<B+30)ring(x,g,z,r,k<B?18:13,'#e8ff8a','#7ac040',k<B?r*.55:r*.2);if(sch&&k===2)decke(3,x,g+1,z,{r:r*.98,l:B+46,g:16,aus:16,c:'#26301a'});
  if(sch&&k>=B-10&&k<B+26)for(let i=0;i<kn(4);i++){const a=rn(0,TAU),q=Math.sqrt(Math.random())*r*.96,X=x+cos(a)*q,Z=z+sin(a)*q,h=hoehe(X,Z);pfeilM.lass(X-9,h+124,Z,{l:42,a:0,n:-1.46,vx:.9,vy:-12,s:1.25,je(b){if(b.t>=10&&!b.da){b.da=1;b.vx=b.vy=0;b.x=X;b.y=h+6;if(Math.random()<.5)ball(X,h+2,Z,rn(2.2,3.6),ERDE(),{vy:.5,l:18});if(Math.random()<.35)spane(X,h+4,Z,3,[W,'#e8ff9a'],2.4)}if(b.t>32)b.s=1.25*(42-b.t)/10}})}
  if(sch&&k>=B&&k<B+32&&(k-B)%8===0){stern(x+rn(-r,r)*.4,g+10,z+rn(-r,r)*.4,26,'#f4ffb0',7);spane(x,g+6,z,8,[W,'#e8ff9a','#ffe070'],3.6);if(k===B)decke(0,x,g+1,z,{r:r*.7,l:60,g:4,aus:24,c:'#c8f070',c2:'#12180a'})}});
})();
