// Fallen Thrones - SURVIVAL TOTENWALD: 3D-Effekte der drei Bosse (survival_twboss.js). Nur Bild. Werkzeug FX3.W und BOSS2.FX
// =====================================================================================
// PROJ.a_tb...: Geschosse und Flaechen. SPUR: Effekte an der Figur je Haltung. TOD: der grosse Tod. Was liegen bleibt, folgt nur dem Alter des Geschosses, darum sehen Gaeste dasselbe.
(()=>{
 if(typeof FX3==='undefined'||!FX3||!FX3.W||typeof TWBOSS==='undefined'||!TWBOSS||!BOSS2.FX||typeof H3N==='undefined')return;
 const{modell,ball,spane,brocken,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG,BOX}=FX3,{kranz,spritz,lodern,dunst,bei,vorn,bruell,SPUR,je,flug,tropfen,rohr,TOD}=BOSS2.FX,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm,W='#ffffff',LA=MON.innen.LA;
 const GIF=['#e8ffb0','#8aff4a','#3ac83a'],SEE=['#eaffeb','#5aff60','#1fae24'],VIO=['#f0d8ff','#c07aff','#7a3ad0'],ERD=['#e8d0a0','#a8845a','#6a4c38'],HOL=['#8a6c54','#6a5040','#a88a68'],NEB=['#9ab8a4','#6a8478'],LIL=['#a08ac0','#6a5a8a'],KNO=['#f4ead0','#d8c8a0'],SEI=['#ffffff','#e0d6fa','#b8a8e8'];
 const m1=(f,n,o)=>modell(()=>{H.K=0;H.GL=.3;f()},n,Object.assign({rand:.6},o));
 // Wurzel und Knochen: Fuss auf 0, Spitze oben und nach +x geneigt
 const wurzel=m1(()=>{H.rohr([[-3,-6,0],[-1,6,1],[2,16,-1],[1,25,1],[9,33,0]],[5,4.4,3.4,2.2,.1],W,6);H.rohr([[1,14,0],[7,19,4],[8,26,6]],[2,1.3,.1],W,4);H.rohr([[0,8,0],[-6,14,-4],[-5,20,-6]],[2,1.2,.1],W,4)},110),
  knochen=m1(()=>{H.rohr([[0,-4,0],[.6,8,0],[-.4,20,.6],[1.6,32,0]],[3.6,3,2.3,.1],W,6);H.rohr([[0,7,0],[4.4,12,2]],[1.5,.1],W,4)},64),
  rippe=m1(()=>{H.rohr([[0,-3,0],[-3,9,0],[-1,20,0],[6,27,0]],[2.4,2.2,1.6,.1],W,5)},40),
  knaeuel=m1(()=>{H.GL=1.2;H.kug(0,0,0,5,5,5,W,{n:7,m:5});for(const[a,b]of[[7,0],[-6,3],[2,-7],[-3,6]])H.rohr([[0,0,0],[a*1.3,b,a-b]],[1,.1],W,3)},8),
  haube=m1(()=>{H.GL=1.4;const p=(w,u)=>[cos(w)*u,.24*(1-u*u)+.01,sin(w)*u];for(let i=0;i<8;i++){const w=i*TAU/8,v=w+TAU/8;H.rohr([p(w,0),p(w,.5),p(w,1)],[.02,.017,.028],W,3);for(const u of[.36,.64,.92])H.rohr([p(w,u),p(w+TAU/16,u*.93),p(v,u)],.012,W,3)}},14,{rand:.006,schatten:false}),
  stamm=m1(()=>{H.rohr([[-25,0,0],[-8,.6,0],[9,-.4,0],[25,0,0]],[8,7.4,8,7.6],'#9a7a5e',9);for(const s of[-1,1])H.rohr([[s*25,0,0],[s*25.8,0,0]],[6.4,6],'#f0d8a8',9);H.rohr([[8,5,2],[12,14,5]],[2.4,.2],'#7a5e48',5);H.rohr([[-10,-5,-2],[-14,-13,-6]],[2.4,.2],'#7a5e48',5);H.rohr([[-2,3,6],[2,8,13]],[2,.2],'#7a5e48',5);H.kug(-3,6,1,7,2.4,5,'#7aa04a',{n:6,m:4});H.kug(12,-6,0,5,2.4,4,'#527a3c',{n:6,m:4})},4),
  stein=m1(()=>{H.dreh([[-5,2.6,8],[9,2.6,8],[15,2.4,6.4],[18,1.8,2.4]],{c:'#a4a8bc',n:8,e:.55,sh:[.7,1.15]});H.GL=2;H.rohr([[2.9,3,0],[2.9,13,0]],[.8,.8],'#7aff7e',3);H.rohr([[2.9,10,-3.4],[2.9,10,3.4]],[.8,.8],'#7aff7e',3)},8),
  kopf=m1(()=>TWBOSS3.schaedel(0,0,0,0,6,'#f4ead0','#5aff60',.6),8),
  flamme=modell(()=>{H.GL=2;H.dreh([[-.6,.2],[.6,1.4],[2,1.6],[4,1],[6,.42],[8,.03]],{c:W,n:6,sh:[1,.86]})},110,{rand:.2,schatten:false}),
  // Klinge der Seelensense, Schneide nach vorn (+x von der Mitte weg)
  klinge=modell(()=>{H.GL=2;const o=[],i=[];for(let k=0;k<=8;k++){const u=k/8,w=-.55+u*1.05;o.push([cos(w)*170,16+6*u,sin(w)*170]);i.push([cos(w)*(168-52*sin(u*PI)*.8-10*(1-u)),16+6*u,sin(w)*(168-40*sin(u*PI)*.8)])}for(let k=0;k<8;k++){H.dr(o[k],o[k+1],i[k+1],[.5,1,.75],[.5,1,.75],[.95,1,1]);H.dr(o[k],i[k+1],i[k],[.5,1,.75],[.95,1,1],[.95,1,1]);H.dr(o[k+1],o[k],i[k+1],[.3,.8,.5],[.3,.8,.5],[.8,1,.9]);H.dr(i[k+1],o[k],i[k],[.8,1,.9],[.3,.8,.5],[.8,1,.9])}},8,{rand:0,schatten:false});
 const lohe=(x,y,z,s,c,o)=>flamme.lass(x,y,z,Object.assign({l:rn(14,24),vy:rn(.5,1.2),c,s,s0:s,a:rn(0,TAU),n:rn(-.25,.25),je(b,u){const w=b.s0*(1-u*u);b.s=[w*(1-.4*u),w*(1+.6*u),w*(1-.4*u)]}},o));
 const GB=BOSS3.GR.baumriese/1.36,GL=BOSS3.GR.lichkoenig/1.36;   // Effekte an der Figur (Kopf, Haende, Stab) folgen ihrer Groesse, eingestellt sind sie fuer 1,36. Was am Boden trifft, bleibt gleich
 const auf=(k,la,n,m)=>klemm(Math.min(k/n,(la-k)/m),0,1),fest=(x,y,i=0)=>{const v=sin(x*12.9+y*78.2+i*37.7)*43758.5;return v-Math.floor(v)};   // fester Zufall: jedes Bild und jeder Gast gleich
 for(const t of['a_tbu','a_tbg','a_tbp','a_tbe','a_tbr','a_tbo','a_tbk'])BOX[t]=(p,b)=>({f:b.f,h:null});
 for(const t of['a_tbn','a_tbd','a_tbl','a_tbh'])WEG[t]=true;

 // ============================================================ WUCHT in den Farben des Waldes: 6 Gift, 7 Erde und Wurzeln, 8 Seelen, +10 gross
 const ART={6:[GIF,'#a8ff5a','#2a8a2a',NEB],7:[ERD,'#ffd890','#6a4c38',['#8a7a68','#6a5c50']],8:[SEE,'#8aff8e','#1f8a23',LIL]};
 const schlag=(x,y,z,R,art)=>{const g=art>=10,[F,c,c2,D]=ART[art%10]||ART[7],e=art%10===7;stern(x,y+Math.min(18,R*.3),z,Math.min(56,R*(g?1:.8)),c,g?14:9);bogen(1,x,y+1.6,z,{w:PI,r0:6,r1:R*1.1,l:g?24:16,c,c2});bogen(1,x,y+1.8,z,{w:PI,r0:3,r1:R*.7,l:11,c:W,c2:c});
  spritz(x,y+3,z,g?24:10,R*.04+.6,F,g?1.4:1);dunst(x,y+3,z,g?10:5,R*.6,D);if(e){brocken(x,y+4,z,g?20:9,'#7a5c46',g?3:2);if(g)for(let i=0,n=kn(10);i<n;i++){const a=i/n*TAU+rn(-.2,.2),s=rn(.6,1);wurzel.lass(x+cos(a)*R*.7,y,z+sin(a)*R*.7,{l:34,a,c:HOL[i%3],s:.01,je(b,u){const q=s*Math.min(1,b.t/5)*(u>.6?(1-u)/.4:1);b.s=[s,q+.01,s]}})}}else kranz(x,y,z,R*(g?.55:.4),g?12:6,F,g?1.2:.75);if(g)bogen(2,x,y,z,{l:24,w:PI,r0:R*.3,r1:R*.42,h:0,st:R*.8,c})};
 {const p0=PROJ.a_mbw;PROJ.a_mbw=(p,f,g,z)=>{if(!(p.col>5))return p0(p,f,g,z);if(f.e)return;f.e=1;if(p.age<12)schlag(p.x,g,z,p.r,p.col|0)}}

 // ============================================================ SPINNENKOENIGIN
 PROJ.a_tbn=(p,f,g,z)=>{const u=p.age/Math.max(1,p.r);if(u>1)return;const y=g+62*(1-u)+90*u*(1-u)+4;knaeuel.zeig(p.x,y,z,{a:p.age*.4,n:p.age*.3,s:1+.5*u});if(je(f,p.age)&&p.age%2===0)tropfen.lass(p.x,y,z,{l:16,c:SEI[p.age%3],s:1.3,s0:1.3,je:flug})};
 PROJ.a_tbd=(p,f,g,z)=>{const u=p.age/Math.max(1,p.r);if(u>1)return;const y=g+58*(1-u)+260*u*(1-u)+3;tropfen.zeig(p.x,y,z,{s:[2.4,3.2,2.4],c:'#8aff4a'});if(je(f,p.age))tropfen.lass(p.x+rn(-2,2),y+rn(0,5),z+rn(-2,2),{l:14,c:GIF[p.age%3],s:1.5,s0:1.5,je:flug})};
 PROJ.a_tbg=(p,f,g,z)=>{const k=p.age,q=auf(k,LA.a_tbg,6,20);if(q>0)haube.zeig(p.x,g+1.2,z,{a:fest(p.x,p.y)*6,s:[p.r*(.4+.6*Math.min(1,k/6)),p.r*q,p.r*(.4+.6*Math.min(1,k/6))],c:'#f2ecff'})};
 PROJ.a_tbp=(p,f,g,z)=>{const k=p.age;if(!je(f,k)||k>LA.a_tbp-20)return;if(k%5===0){const a=rn(0,TAU),r=p.r*Math.sqrt(Math.random())*.8,s=rn(1,2);tropfen.lass(p.x+cos(a)*r,g+1,z+sin(a)*r,{l:rn(16,26),vy:rn(.3,.7),c:GIF[k%3],s,s0:s,je:flug})}if(k%16===0)ball(p.x+rn(-8,8),g+4,z+rn(-8,8),rn(3,5),'#8ac87a',{vy:.5,l:34})};
 SPUR.spinnkoenigin=(a,f,x,y,z,w,t)=>{bruell(a,f,x,y,z,w,GIF,46,38);
  if(a.act==='rise'){if(a.at<36&&t%4===0)bogen(1,x,y+1.4,z,{w:PI,r0:34,r1:14,l:14,c:'#7a5ab0',c2:'#1a0c28'});if(bei(a,f,38))schlag(x,y,z,56,16)}
  if(a.ma==='a1'){if(a.at<30&&t%5===0)dunst(x,y+2,z,2,40,NEB);if(bei(a,f,32))dunst(x,y+3,z,8,34,NEB)}
  if(a.ma==='a2'&&a.at>=26&&(a.at-26)%14===0&&a.at<70){const[X,Z]=vorn(x,z,w,-28);stern(X,y+66,Z,16,'#f2ecff',8);spritz(X,y+62,Z,6,1.6,SEI)}
  if(a.ma==='a3'&&a.at>16&&a.at<90){const[X,Z]=vorn(x,z,w,26);if(t%2===0)tropfen.lass(X+rn(-3,3),y+58,Z+rn(-3,3),{l:22,vx:rn(-.6,.6),vz:rn(-.6,.6),vy:rn(4,6),schwer:.1,c:GIF[t%3],s:2,s0:2,je:flug});if((a.at-26)%5===0)stern(X,y+62,Z,12,'#b8ff6a',6)}
  if(a.ma==='a4'){const[X,Z]=vorn(x,z,w,-46);if(a.at>10&&a.at<40&&t%3===0)lohe(X+rn(-14,14),y+rn(10,40),Z+rn(-14,14),rn(.8,1.4),GIF[t%3]);if(bei(a,f,34)){spritz(X,y+14,Z,16,2.2,[...SEI,'#8aff4a']);bogen(1,X,y+2,Z,{w:PI,r0:8,r1:58,l:18,c:'#f2ecff',c2:'#8a6ad8'})}}
  if(a.ma==='hoch'&&bei(a,f,13))spritz(x,y+8,z,14,2.4,SEI,1.4);
  if((a.ma==='oben'||a.ma==='sturz')&&t%5===0){bogen(1,x,y+1.4,z,{w:PI,r0:36,r1:20,l:14,c:'#5a3a8a',c2:'#140a20'});if(a.ma==='oben')tropfen.lass(x+rn(-14,14),y+110,z+rn(-14,14),{l:30,vy:-1,schwer:.12,c:GIF[t%3],s:1.6,s0:1.6})}
  if(a.wut&&a.ma!=='oben'&&t%7===0){const[X,Z]=vorn(x,z,w,rn(-44,-8));ball(X,y+rn(20,54),Z,rn(1.6,3),['#ff7ac0','#c07aff'][t%2],{vy:.7,l:22})}};

 // ============================================================ BAUMRIESE
 // Wurzelreihe: bricht vom Riesen weg nacheinander auf und sinkt wieder ein
 PROJ.a_tbw=(p,f,g,z)=>{const k=p.age,n=11;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=p.x+p.vx*u,zz=z+p.vy*YS*u,q=auf(k-i*.8,LA.a_tbw-8,4,12);if(q<=0)continue;const s=fest(p.x,p.y,i),y=K3D.hAt(x,zz/YS),b=.85+.5*s;wurzel.zeig(x+(s-.5)*12,y-34*b*(1-q),zz+(fest(p.y,p.x,i)-.5)*12,{a:s*6.28,s:b,c:HOL[i%3]})}
  if(!f.e){f.e=1;if(k<12)for(let i=0;i<n;i+=2){const u=i/(n-1)*2-1,x=p.x+p.vx*u,zz=z+p.vy*YS*u,y=K3D.hAt(x,zz/YS);brocken(x,y+3,zz,3,'#7a5c46',2);dunst(x,y+2,zz,1,22,ERD)}}};
 PROJ.a_tbe=(p,f,g,z)=>{const k=p.age,kurz=p.col===4,la=kurz?24:LA.a_tbe,R=p.r,c=kurz?0:p.col|0;   // kurz: die Wurzeln versinken schnell, damit sie die naechsten Warnkreise nicht verdecken
  if(c===0){const n=Math.max(5,Math.min(9,Math.round(R/5)));for(let i=0;i<n;i++){const a=i/n*TAU+fest(p.x,p.y)*3,s=.8+.4*fest(p.x,p.y,i),q=auf(k-i%3,la-4,5,14);if(q>0)wurzel.zeig(p.x+cos(a)*R*.86,g-30*(1-q),z+sin(a)*R*.86,{a:a+PI,s,c:HOL[i%3]})}}
  if(f.e)return;f.e=1;if(k>12)return;if(c===0){brocken(p.x,g+3,z,8,'#7a5c46',2.4);dunst(p.x,g+3,z,5,R*.7,ERD)}if(c===1){brocken(p.x,g+3,z,8,'#5a4a58',2.2);for(let i=0;i<4;i++)lohe(p.x+rn(-8,8),g+1,z+rn(-8,8),rn(1.4,2.2),SEE[i%3]);bogen(1,p.x,g+1.6,z,{w:PI,r0:4,r1:28,l:18,c:'#8aff8e',c2:'#1f8a23'})}if(c===3){spritz(p.x,g+5,z,9,1.5,SEI);bogen(1,p.x,g+1.6,z,{w:PI,r0:4,r1:R,l:14,c:'#f2ecff',c2:'#8a6ad8'})}};
 PROJ.a_tbl=(p,f,g,z)=>{const k=p.age,w=Math.atan2(p.vy*YS,p.vx),y=g+9+(k<10?30*(1-k/10)*(1-k/10):3*Math.abs(sin(k*.35)));stamm.zeig(p.x,y,z,{a:w+PI/2,r:-k*.42,s:1.05});if(je(f,k)&&k%2===0){ball(p.x-cos(w)*12+rn(-16,16)*sin(w),g+3,z-sin(w)*12+rn(-16,16)*cos(w),rn(4,7),ERD[1],{vy:.5,l:22});if(k%4===0)brocken(p.x,g+3,z,2,'#7a5c46',1.8)}};
 const laub=(x,y,z,n,c)=>{for(let i=0;i<n;i++)tropfen.lass(x+rn(-26,26),y+rn(-6,10),z+rn(-26,26),{l:rn(40,64),vy:rn(-.9,-.5),vx:rn(-.4,.4),vz:rn(-.4,.4),s:[1.6,.5,1.1],a:rn(0,TAU),c:c[i%c.length],je(b,u){b.a+=.08;b.n=sin(b.t*.12)*.8;const q=1-u*u;b.s=[1.8*q,.5*q,1.2*q]}})},BLA=['#7ab04a','#a05aff','#c8e06a'];
 SPUR.baumriese=(a,f,x,y,z,w,t)=>{bruell(a,f,x,y,z,w,GIF,70*GB,30*GB);const c=cos(w),n=sin(w);
  if(a.act==='rise'){if(t%3===0){const b=rn(0,TAU),r=rn(16,48);brocken(x+cos(b)*r,y+3,z+sin(b)*r,2,'#6a5040',2);ball(x+cos(b)*r,y+3,z+sin(b)*r,rn(4,8),ERD[1],{vy:.8,l:30})}if(bei(a,f,30)||bei(a,f,48))schlag(x,y,z,62,17)}
  if(a.act==='walk'&&t%30===0){const s=t%60?1:-1;ball(x-n*s*22*GB,y+2,z+c*s*22*GB,7,ERD[1],{l:22});laub(x,y+112*GB,z,2,BLA)}
  if((a.ma==='bruell'||a.ma==='wut')&&t%4===0)laub(x,y+120*GB,z,3,BLA);
  if(a.ma==='a1'&&bei(a,f,42)){const[X,Z]=vorn(x,z,w,48*GB);schlag(X,y,Z,34,7)}
  if(a.ma==='a3'&&a.at%58>6&&a.at%58<18&&t%3===0){const[X,Z]=vorn(x,z,w,34*GB);brocken(X,y+3,Z,2,'#7a5c46',2);dunst(X,y+3,Z,1,24,ERD)}
  if(a.ma==='a4'&&a.at>30&&a.at<52){for(let i=0;i<2;i++){const b=w+.8-(a.at-30)/20*TAU*(1-.5*(1-(a.at-30)/20))+i*PI,r=rn(60,92);ball(x+cos(b)*r,y+rn(8,20),z+sin(b)*r,rn(4,7),ERD[1],{l:16,vy:.3});laub(x+cos(b)*r*.5,y+30*GB,z+sin(b)*r*.5,1,BLA)}}
  if((a.ma==='a5'||a.ma==='a6')&&t%4===0){const b=rn(0,TAU),r=rn(20,56);lohe(x+cos(b)*r,y+1,z+sin(b)*r,rn(1,1.9),a.ma==='a6'?['#ffd070','#ff9a3a','#ff6a2a'][t%3]:GIF[t%3]);if(t%8===0)laub(x,y+120*GB,z,2,BLA)}
  if(a.wut&&t%6===0){const[X,Z]=vorn(x,z,w,rn(-8,16)*GB);lohe(X+rn(-9,9),y+rn(98,108)*GB,Z+rn(-9,9),rn(1.2,2.2),a.hp<a.maxhp*.34?['#ffd070','#ff9a3a'][t%2]:GIF[t%3],{l:22})}else if(t%50===0)laub(x,y+116*GB,z,1,BLA)};

 // ============================================================ LICHKOENIG
 PROJ.a_tbs=(p,f,g,z)=>{const k=p.age,l=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/l,cz=p.vy*YS/l,a=Math.atan2(cz,cx),q=Math.min(1,(k+1)/4),v=17,L=l-v,mx=p.x+cx*v,mz=z+cz*v,y0=g+26,w=1+.12*sin(k*1.4);
  rohr.zeig(mx,y0,mz,{a,r:k*.5,s:[L,p.r*.4*q*w,p.r*.4*q*w],c:'#8fd892'});for(let i=0;i<3;i++){const b=k*.38+i*TAU/3,o=p.r*.52*q,e=p.r*.15*q;rohr.zeig(mx-cz*cos(b)*o,y0+sin(b)*o,mz+cx*cos(b)*o,{a,r:b,s:[L*(.9+.03*i),e,e],c:i?'#1d7a24':'#2f9a36'})}
  if(!je(f,k))return;for(let i=0;i<2;i++){const u=rn(-.85,1),x=p.x+p.vx*u,zz=z+p.vy*YS*u;lohe(x-cz*rn(-8,8),y0+rn(-14,4),zz+cx*rn(-8,8),rn(.9,1.6),SEE[(k+i)%3],{l:16,vx:cx,vz:cz})}if(k%4===0){const x=p.x+p.vx,zz=z+p.vy*YS;stern(x,y0,zz,16,'#8aff8e',6)}if(k%8===0){const u=rn(-.6,.9);bogen(1,p.x+p.vx*u,g+1.6,z+p.vy*YS*u,{w:PI,r0:3,r1:18,l:14,c:'#8aff8e',c2:'#1f8a23'})}};
 PROJ.a_tbr=(p,f,g,z)=>{const k=p.age,u=klemm(k/14,0,1),v=1-(1-u)*(1-u),zi=k>30?sin(k*1.8)*.09:0;stein.zeig(p.x-10,g-20*(1-v),z,{a:0,n:zi,r:.1*(fest(p.x,p.y)-.5),s:.95});if(!je(f,k))return;if(k<14&&k%3===0)brocken(p.x-8,g+2,z,2,'#5a4a58',1.8);if(k%3===0){const a=rn(0,TAU),r=rn(4,p.r);lohe(p.x+cos(a)*r,g+1,z+sin(a)*r,rn(.8,1.4)*(.6+k/60),SEE[k%3])}if(k>30&&k%4===0)brocken(p.x+4,g+2,z,1,'#5a4a58',1.6)};
 PROJ.a_tbk=(p,f,g,z)=>{const k=p.age,l=Math.hypot(p.vx,p.vy*YS)||1,n=Math.max(5,Math.round(l*2/12)),a=Math.atan2(p.vy*YS,p.vx);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=p.x+p.vx*u,zz=z+p.vy*YS*u,s=fest(p.x,p.y,i),q=auf(k-Math.abs(u)*5,LA.a_tbk-6,5,14);if(q<=0)continue;const b=.86+.42*s,y=K3D.hAt(x,zz/YS)-30*(1-q);(i%3===1?rippe:knochen).zeig(x+(s-.5)*5,y,zz,{a:a+PI/2+(i%2?PI:0)+(s-.5)*.8,s:b,c:KNO[i%2]})}
  if(!f.e){f.e=1;if(k<12)for(let i=0;i<n;i+=2){const u=(i+.5)/n*2-1,x=p.x+p.vx*u,zz=z+p.vy*YS*u;brocken(x,g+3,zz,2,'#5a4a58',2);dunst(x,g+2,zz,1,20,LIL)}}if(je(f,k)&&k%9===0){const u=rn(-1,1);lohe(p.x+p.vx*u,g+2,z+p.vy*YS*u,rn(.8,1.3),SEE[k%3])}};
 PROJ.a_tbo=(p,f,g,z)=>{const k=p.age,w=Math.atan2(p.vy*YS,p.vx),y=g+20+2.4*sin(k*.2),u=Math.min(1,k/8)*Math.min(1,(LA.a_tbo-k)/14);if(u<=0)return;kopf.zeig(p.x,y,z,{a:w,n:.12*sin(k*.3),s:u*1.25});if(je(f,k)){lohe(p.x-cos(w)*7,y-3,z-sin(w)*7,rn(1.3,2),SEE[k%3],{l:18,vx:-cos(w)*.6,vz:-sin(w)*.6,vy:.3})}};
 PROJ.a_tbh=(p,f,g,z)=>{const u=klemm(p.age/12,0,1),w=Math.atan2(p.vy,p.vx),q=p.age>14?klemm((LA.a_tbh-p.age)/8,0,1):1;if(q>0)klinge.zeig(p.x,g-4,z,{a:w-.5+.9*u,s:[p.r/174,q,p.r/174]});if(je(f,p.age)&&p.age<13)for(let i=0;i<2;i++){const b=w-.4+.8*u,r=rn(60,p.r);lohe(p.x+cos(b)*r,g+rn(2,14),z+sin(b)*r,rn(1,1.8),SEE[i],{l:18})}};
 SPUR.lichkoenig=(a,f,x,y,z,w,t)=>{bruell(a,f,x,y,z,w,SEE,78*GL,14*GL);const c=cos(w),n=sin(w);
  if(a.act==='rise'){if(t%2===0){const b=t*.4,r=34*GL*(1-a.at/80);lohe(x+cos(b)*r,y+1,z+sin(b)*r,rn(1.4,2.4),SEE[t%3])}if(bei(a,f,42))schlag(x,y,z,54,18)}
  if(t%7===0){const b=rn(0,TAU),r=rn(6,22);lohe(x+cos(b)*r,y+rn(2,8),z+sin(b)*r,rn(.8,1.4),a.wut?['#ff8ab8','#ff4a8a'][t%2]:SEE[t%3])}
  if(a.act==='walk'&&t%12===0)dunst(x,y+2,z,1,34,LIL);
  if(a.ma==='a1'&&a.at<42&&t%2===0){const[X,Z]=vorn(x,z,w,46*GL),b=rn(0,TAU),r=rn(14,26);tropfen.lass(X+cos(b)*r,y+40*GL+sin(b)*r*.6,Z+sin(b)*r,{l:12,vx:-cos(b)*r/12,vz:-sin(b)*r/12,vy:-sin(b)*r*.05,c:SEE[t%3],s:1.5,s0:1.5});if(a.at>30)stern(X,y+40*GL,Z,14,'#8aff8e',6)}
  if(a.ma==='a2'){if(bei(a,f,50)){bogen(1,x,y+3,z,{w:PI,r0:10,r1:120,l:26,c:'#8aff8e',c2:'#1f8a23'});stern(x,y+90*GL,z,30,'#8aff8e',12)}if(a.at>14&&a.at<56&&t%3===0){const b=rn(0,TAU);lohe(x+cos(b)*30*GL,y+rn(4,60)*GL,z+sin(b)*30*GL,rn(1,1.8),SEE[t%3],{vy:2})}}
  if(a.ma==='a3'&&bei(a,f,35))schlag(x+c*22*GL,y,z+n*22*GL,34,8);
  if(a.ma==='a4'&&a.at>=26&&(a.at-26)%12===0&&a.at<88)stern(x+c*20*GL,y+56*GL,z+n*20*GL,18,'#8aff8e',8);
  if(a.ma==='a5'&&a.at%52<40&&t%3===0){const b=w+(a.at%52)*.05;lohe(x+cos(b)*36*GL,y+rn(30,70)*GL,z+sin(b)*36*GL,rn(1.2,2),SEE[t%3])}};

 // ============================================================ TOD. Der letzte Schlag (Bild 58) steht auch in SCHLAG.GROSS
 const zucken=(a,f,x,y,z,art,h)=>{for(const n of[10,24,38])if(bei(a,f,n)){const b=rn(0,TAU);schlag(x+cos(b)*20,y+rn(10,h),z+sin(b)*20,30,art)}};
 TOD.spinnkoenigin=(a,f,x,y,z,t)=>{zucken(a,f,x,y,z,6,44);if(bei(a,f,58)){schlag(x,y,z,100,16);kranz(x,y,z,50,16,GIF,1.7);spritz(x,y+20,z,26,3.2,GIF,1.5);for(let i=0;i<10;i++){const b=i/10*TAU,v=rn(1.8,3);knaeuel.lass(x,y+26,z,{l:54,vx:cos(b)*v,vz:sin(b)*v,vy:rn(2.4,4),schwer:.15,s:.8,c:SEI[i%3],je(q,u){q.s=.8*(1-u*u);q.a=q.t*.3}})}}
  if(a.at>60&&a.at<124&&t%3===0){const b=rn(0,TAU),r=rn(0,44);ball(x+cos(b)*r,y+rn(2,22),z+sin(b)*r,rn(3,6),['#8ae05a','#c07aff','#5aa04a'][t%3],{vy:rn(.8,1.8),l:32})}if(bei(a,f,112)){stern(x,y+20,z,70,'#a8ff5a',16);spritz(x,y+10,z,26,3.2,GIF,1.6);bogen(1,x,y+2,z,{w:PI,r0:10,r1:150,l:30,c:GIF[0],c2:GIF[2]})}};
 TOD.baumriese=(a,f,x,y,z,t,w)=>{zucken(a,f,x,y,z,7,90*GB);if(a.at<58&&t%3===0)laub(x,y+110*GB,z,2,BLA);if(bei(a,f,60)){const[X,Z]=vorn(x,z,w||0,34*GB);schlag(X,y,Z,112,17);schlag(x,y,z,70,7);brocken(X,y+8,Z,26,'#8a6c54',3.6);laub(X,y+60,Z,14,BLA)}
  if(a.at>62&&a.at<124&&t%3===0){const b=rn(0,TAU),r=rn(0,52);lohe(x+cos(b)*r,y+rn(2,24),z+sin(b)*r,rn(1.4,2.6),GIF[t%3],{l:26,vy:rn(.8,1.8)});if(t%6===0)laub(x,y+50,z,1,BLA)}if(bei(a,f,112)){stern(x,y+24,z,76,'#c8ff6a',16);for(let i=0;i<14;i++)lohe(x+rn(-40,40),y+rn(2,20),z+rn(-40,40),rn(2,3),GIF[i%3],{vy:rn(2,4),l:40});bogen(1,x,y+2,z,{w:PI,r0:10,r1:160,l:32,c:GIF[0],c2:GIF[2]})}};
 TOD.lichkoenig=(a,f,x,y,z,t)=>{zucken(a,f,x,y,z,8,70*GL);if(a.at<58&&t%4===0){const b=rn(0,TAU);lohe(x+cos(b)*22*GL,y+rn(20,70)*GL,z+sin(b)*22*GL,rn(1.2,2),SEE[t%3],{vy:2})}if(bei(a,f,60)){schlag(x,y,z,100,18);kranz(x,y,z,46,16,SEE,1.8);for(let i=0;i<8;i++){const b=i/8*TAU+.2,v=rn(1.6,2.6);kopf.lass(x,y+30*GL,z,{l:60,a:b,vx:cos(b)*v,vz:sin(b)*v,vy:rn(2.4,3.8),schwer:.14,s:.8,je(q,u){q.n=q.t*.2;q.s=.85*(1-u*u*u)}})}}
  // Die Seelen steigen auf
  if(a.at>62&&a.at<124&&t%4===0){const b=rn(0,TAU),r=rn(4,48);kopf.lass(x+cos(b)*r,y+2,z+sin(b)*r,{l:46,a:b,vy:1.6,s:.5,c:'#8aff8e',je(q,u){q.a+=.06;q.s=.62*sin(Math.min(1,u*1.1)*PI)}});lohe(x+cos(b)*r,y+2,z+sin(b)*r,rn(1.4,2.2),SEE[t%3],{vy:1.8})}if(bei(a,f,112)){stern(x,y+30,z,76,'#8aff8e',16);spritz(x,y+12,z,26,3.4,SEE,1.7);bogen(1,x,y+2,z,{w:PI,r0:10,r1:160,l:32,c:SEE[0],c2:SEE[2]})}};
 TWBOSS.FX={schlag,lohe,laub}})();
