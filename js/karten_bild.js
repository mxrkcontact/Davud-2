// Fallen Thrones - 3D-Karten im 3 gegen 3: das 3D-Bild zu karten_leben.js. Nur Bild, keine Regel
// arena3d.js ruft: grund/eigen (Bodenfarbe je Zelle), boden (fester Teil, einmal beim Aufbau), netze (bewegte Teile), lebe (je Bild).
// K = Bauteile aus arena3d.js. Neue beleuchtete Flaechen benutzen LOOK.stoff() und bekommen so denselben Look wie der Rest.
// =====================================================================================
const KBILD=(()=>{
 const WS=[1,1,1];
 // Eigene Felder: hier malt diese Datei den Boden, der Schmuck der Welt bleibt draussen
 const gl=k=>{const M=K3D.M;return!!M.gleis&&Math.abs((k%M.nx+.5)*20-M.gleis)<20};
 const eigen=k=>{const M=K3D.M;return!!(M.pl&&M.pl[k]>=0||M.flut&&M.flut[k]||M.band&&M.band[k]>=0)||gl(k)};
 const grund=k=>{const M=K3D.M;return M.pl&&M.pl[k]>=0?'#5fb2d4':M.flut&&M.flut[k]?'#e6cf98':M.band&&M.band[k]>=0?'#4a3d3a':gl(k)?'#6e5347':null};
 // Flaches Vieleck auf Hoehe h, P = [[x,z],...] in Welt-Punkten, Umlaufsinn egal
 function feld(K,B,P,h,c,c2){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}const Q=a>0?P.slice().reverse():P;for(let i=1;i<Q.length-1;i++)K.quad(B,[Q[0][0],h,Q[0][1]],[Q[i][0],h,Q[i][1]],[Q[i+1][0],h,Q[i+1][1]],[Q[i+1][0],h,Q[i+1][1]],c,c2||c,c2||c,c2||c)}
 const recht=(K,B,x0,z0,x1,z1,h,c,c2)=>K.quad(B,[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],c,c,c2||c,c2||c);
 // ---------------------------------------------------------- EISKRONE: Platten mit Glanz, Fugen und verschneitem Ufer
 function eisBoden(K,B){const{colL,mul,mixc,hs,YS,HE}=K,M=K3D.M,a=colL('#a6e0f4'),b=colL('#c4edfa'),w=mul(WS,HE);
  M.platten.forEach((q,i)=>{const x0=q.x0+.9,x1=q.x1-.9,z0=q.y0*YS+.9,z1=q.y1*YS-.9,c=mul(mixc(a,b,hs(i,3)),HE),d=mixc(c,w,.34);recht(K,B,x0,z0,x1,z1,.25,c,mixc(c,d,.5));
   // Glanzstreifen schraeg, zwei feine Kratzer
   const o=hs(i,8)*16-4;for(const[s,t]of[[8+o,5],[17+o,2]]){const P=[[x0+s,z1],[x0+s+t,z1],[x0+s+t+12,z0],[x0+s+12,z0]].map(([x,z])=>[Math.min(x1,Math.max(x0,x)),z]);if(P[1][0]>P[0][0])feld(K,B,P,.4,mixc(c,d,.8))}
   for(let j=0;j<2;j++){const x=x0+6+hs(i,j+20)*26,z=z0+6+hs(i,j+30)*26,u=hs(i,j+40)*3.1,l=5+hs(i,j+50)*6,C=Math.cos(u),S=Math.sin(u);feld(K,B,[[x-C*l-S*.4,z-S*l+C*.4],[x+C*l-S*.4,z+S*l+C*.4],[x+C*l+S*.4,z+S*l-C*.4],[x-C*l+S*.4,z-S*l-C*.4]].map(([a,b])=>[Math.min(x1,Math.max(x0,a)),Math.min(z1,Math.max(z0,b))]),.5,w)}});
  // Ufer: weicher Schneesaum, der unregelmaessig auf das Eis reicht, mit niedriger Kante
  const sn=mul(colL('#f6fbff'),HE),sh=mul(colL('#cfe2f0'),HE),nx=M.nx;for(let k=0;k<nx*M.ny;k++){if(M.pl[k]<0)continue;const x=k%nx,y=(k-x)/nx;
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(M.pl[Y*nx+X]>=0)continue;for(let j=0;j<3;j++){const f=n=>2.2+hs(k*5+n,dx*3+dy*7+40)*4.2,u0=j/3*20,u1=(j+1)/3*20,a=f(j),b=f(j+1);let P,Q;
     if(dx){const e=(x+(dx>0))*20;P=[[e+dx*2,y*20+u0],[e-dx*a,y*20+u0],[e-dx*b,y*20+u1],[e+dx*2,y*20+u1]]}else{const e=(y+(dy>0))*20;P=[[x*20+u0,e+dy*2],[x*20+u0,e-dy*a],[x*20+u1,e-dy*b],[x*20+u1,e+dy*2]]}
     feld(K,B,P,1.5,sn);const A=P[1],C=P[2],n=[dx,dy];K.quad(B,[A[0],.2,A[1]],[C[0],.2,C[1]],[C[0],1.5,C[1]],[A[0],1.5,A[1]],sh);K.quad(B,[C[0],.2,C[1]],[A[0],.2,A[1]],[A[0],1.5,A[1]],[C[0],1.5,C[1]],sh)}}}}
 // Offene Platten: dunkles Wasser, gezackter Rand, treibende Schollen; kurz vor dem Zufrieren wird es milchig
 function eisOffen(K,V){const{mkB,colL,mixc,mul,hs,YS,HE,box,an}=K,B=mkB(),G=mkB(),M=K3D.M,L=V.lb.pl,t0=colL('#0d3f62'),t1=colL('#1b6a94'),w=mul(WS,HE),r=mul(colL('#8ccbe6'),HE);
  M.platten.forEach((q,i)=>{const v=L[i];if(!(v>0))return;const u=v<LEBEN.DUENN?1-Math.ceil(v/LEBEN.DUENN*4)/4:0,x0=q.x0,x1=q.x1,z0=q.y0*YS,z1=q.y1*YS,c=mixc(t0,colL('#7fd0ea'),u*.8),d=mixc(t1,colL('#a4e2f4'),u*.8);recht(K,G,x0,z0,x1,z1,.9,c,d);
   const nah=(x,y)=>{const j=K3D.inside(x,y)?M.pl[K3D.idx(x,y)]:-1;return j>=0&&L[j]>0},mx=(q.x0+q.x1)/2,my=(q.y0+q.y1)/2;
   // Zacken nur dort, wo daneben noch etwas Festes liegt
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(nah(mx+dx*40,my+dy*32))continue;for(let j=0;j<4;j++){const a=j*10,m=a+3+hs(i*9+j,dx+dy*3+7)*5,h=4+hs(i+j*3,dx*5+dy+9)*7,P=dx?[[dx>0?x1:x0,z0+a],[dx>0?x1-h:x0+h,z0+m],[dx>0?x1:x0,z0+a+10]]:[[x0+a,dy>0?z1:z0],[x0+m,dy>0?z1-h:z0+h],[x0+a+10,dy>0?z1:z0]];feld(K,B,P,2.4,w,r)}}
   if(u<.5)for(let j=0;j<3;j++){const Q=mkB(),s=3+hs(i,j+60)*4;box(Q,-s,s,0,1.6,-s*.7,s*.7,w,r);an(B,Q,x0+9+hs(i,j+70)*22,.7,z0+9+hs(i,j+80)*22,1,hs(i,j+90)*6,.06)}
   else for(const[a,b]of[[8,15],[22,24]])feld(K,G,[[x0+a,z1-4],[x0+a+3,z1-4],[x0+b+3,z0+4],[x0+b,z0+4]],1.1,mixc(d,WS,.5))});
  return[B,G]}
 // ---------------------------------------------------------- ATLANTIS: Sand mit Rippeln und Muscheln, darueber steigt und faellt das Wasser
 function sandBoden(K,B){const{colL,mul,hs,YS,HE,prism,LV}=K,M=K3D.M,nx=M.nx,r=mul(colL('#d2b678'),HE),m=mul(colL('#fff4e4'),HE),p=mul(colL('#f0a8a0'),HE),st=mul(colL('#7fb8b4'),HE);
  for(let k=0;k<nx*M.ny;k++){if(!M.flut[k]||M.rp[k]>=0)continue;const x=k%nx,y=(k-x)/nx,X=x*20,Z=y*20;
   if((x+y)%2===0){const z=Z+5+hs(k,1)*10,a=X+2,w=14+hs(k,2)*14;if(M.flut[k+1])for(let j=0;j<3;j++)feld(K,B,[[a+j*w/3,z+(j%2?1.6:0)],[a+(j+1)*w/3,z+(j%2?0:1.6)],[a+(j+1)*w/3,z+(j%2?1.3:2.9)],[a+j*w/3,z+(j%2?2.9:1.3)]],.3,r)}
   if(hs(k,5)<.07)prism(B,X+10,Z+10,.2,2.6,3.4,.6,6,hs(k,6)<.5?m:p,m,hs(k,7)*3);else if(hs(k,8)<.06)prism(B,X+8,Z+12,.1,3,4.4,2.6,5,mul(st,.8),st,hs(k,9)*3)}}
 // Rand der tiefen Wege: alle Kanten zu hoeherem, festem Boden. f(x0,z0,x1,z1,nx,nz,h) mit der Richtung nach innen
 function ufer(f){const M=K3D.M,nx=M.nx;for(let k=0;k<nx*M.ny;k++){if(!M.flut[k]||M.rp[k]>=0)continue;const x=k%nx,y=(k-x)/nx;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<nx&&Y<M.ny&&M.flut[Y*nx+X])continue;const aus=X<0||Y<0||X>=nx||Y>=M.ny,e=dx?(x+(dx>0))*20:(y+(dy>0))*20;dx?f(e,y*20,e,y*20+20,-dx,0,aus):f(x*20,e,x*20+20,e,0,-dy,aus)}}}
 function wasser(R){const{K}=R,{T,mkB,colL,wa,hs}=K,M=K3D.M,nx=M.nx,W=mkB(1),S=mkB(1),D=mkB(1),tf=colL('#1c86c8'),fl=colL('#3fb4e0'),w=colL('#eafcff'),g=colL('#38d8ff');
  for(let k=0;k<nx*M.ny;k++)if(M.flut[k]){const x=k%nx,y=(k-x)/nx,c=(a,b)=>wa(hs(x+a,y+b)<.5?tf:fl,.8),x0=x*20,z0=y*20;K.quad(W,[x0,0,z0+20],[x0+20,0,z0+20],[x0+20,0,z0],[x0,0,z0],c(0,1),c(1,1),c(1,0),c(0,0));
   if(M.rp[k]<0&&hs(k,3)<.34){const a=x0+4,z=z0+4+hs(k,4)*11,l=12+hs(k,6)*12;feld(K,S,[[a,z],[a+l*.5,z-1.6],[a+l,z],[a+l*.5,z+1.2]],.5,wa(w,.6))}}
  ufer((x0,z0,x1,z1,ix,iz,aus)=>{const s=(d,e,h,c,c2,B)=>{const P=[[x0+ix*d,z0+iz*d],[x1+ix*d,z1+iz*d],[x1+ix*e,z1+iz*e],[x0+ix*e,z0+iz*e]];let a=0;for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4];a+=p[0]*q[1]-q[0]*p[1]}const V=P.map(([x,z])=>[x,h,z]),C=[c,c,c2,c2];if(a>0){V.reverse();C.reverse()}K.quad(B,V[0],V[1],V[2],V[3],C[0],C[1],C[2],C[3])};
   s(.4,4.5,.4,wa(w,.95),wa(w,.1),W);s(.5,9,1,wa(g,.95),wa(g,0),D);if(!aus)s(-.3,-4.5,K.LV+1,wa(g,1),wa(g,.1),D)});
  const mat=()=>{const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});R.mats.push(m);return m};
  R.wa=[W,S,D].map((B,i)=>{const m=K.mesh(B,mat());m.renderOrder=[.7,.72,1.1][i];m.visible=false;R.g.add(m);return m})}
 // Ankuendigung: Uferrand pulsiert und ein duenner Film laeuft herein; dann steigt das Wasser
 function wasserLebt(R){const[w,s,d]=R.wa,h=LEBEN.pegel(),v=LEBEN.kommt(),T=LEBEN.TIEF,an=h>0||v>0,y=h>0?1.2+h*(T-1.2):1.2;w.visible=an;s.visible=h>.15;d.visible=v>0;w.position.y=y+Math.sin(tick*.05)*.5*h;s.position.set(Math.sin(tick*.021)*5,w.position.y+.2,Math.sin(tick*.033)*2);
  w.material.opacity=h>0?.7+.3*h:v*.5+.2*Math.abs(Math.sin(tick*.12));d.material.opacity=.35+.65*Math.abs(Math.sin(tick*.105))}
 // ---------------------------------------------------------- ASCHENREICH: Baender mit laufenden Pfeilen, Gleis mit Toren, Lore
 const PS=32;
 function bandBoden(K,B){const{colL,mul,HE,YS,box}=K,M=K3D.M,r=mul(colL('#9a8478'),HE),r2=mul(colL('#5f4d46'),HE),f=mul(colL('#5d4d48'),HE),ro=mul(colL('#c8b8a8'),HE);
  for(const b of M.baender){const x0=b.x0,x1=b.x1,z0=b.y0*YS,z1=b.y1*YS;if(b.vx){for(let x=x0+8;x<x1;x+=16)recht(K,B,x,z0+4,x+8,z1-4,.25,f);box(B,x0,x1,0,2.6,z0,z0+4,r,r2);box(B,x0,x1,0,2.6,z1-4,z1,r,r2);for(const x of[x0,x1-4])box(B,x,x+4,0,1.8,z0+4,z1-4,ro,r2)}
   else{for(let z=z0+8;z<z1;z+=16)recht(K,B,x0+4,z,x1-4,z+8,.25,f);box(B,x0,x0+4,0,2.6,z0,z1,r,r2);box(B,x1-4,x1,0,2.6,z0,z1,r,r2);for(const z of[z0,z1-4])box(B,x0+4,x1-4,0,1.8,z,z+4,ro,r2)}}}
 function pfeile(R){const{K}=R,{mkB,colL,YS}=K,M=K3D.M,G={},c=colL('#ffb02e'),c2=colL('#ff7a18');
  for(const b of M.baender){const g=G[b.dir]||(G[b.dir]=[mkB(),b.vx,b.vy]),L=b.vx?b.x1-b.x0:(b.y1-b.y0)*YS,B2=(b.vx?(b.y1-b.y0)*YS:b.x1-b.x0)/2-9,mx=(b.x0+b.x1)/2,mz=(b.y0+b.y1)/2*YS,vx=b.vx,vz=b.vy,P=(s,t)=>[mx+vx*s-vz*t,mz+vz*s+vx*t];
   for(let a=-L/2+6;a+PS+14<=L/2;a+=PS)for(const s of[1,-1])feld(K,g[0],[P(a+13,0),P(a+1,s*B2),P(a-6,s*B2),P(a+6,0)],.9,c,c2)}
  R.pf=Object.values(G).map(([B,vx,vy])=>{const m=K.mesh(B,R.mats[1]);R.g.add(m);return[m,vx,vy]})}
 const TOR=56;   // so weit vor dem Kartenrand steht das Tor, aus dem die Lore kommt
 function gleisBoden(K,B,G){const{colL,mul,mixc,hs,HE,box,prism,quad,YS,WC,WD}=K,M=K3D.M,g=M.gleis,Z=M.h*YS,sw=mul(colL('#8a5f3e'),HE),sd=mul(colL('#5a3a26'),HE),s=mul(colL('#e0d6cc'),HE),s2=mul(colL('#8a8078'),HE),st=mul(colL('#8a6a5a'),HE),wr=mul(WC,1.2);
  for(let z=-TOR;z<Z+TOR;z+=14){box(B,g-19,g+19,.1,1.5,z+3,z+8,sw,sd);if(z>0&&z<Z-12)for(let j=0;j<2;j++){const x=g-16+hs(z,j)*32;feld(K,B,[[x,z+10],[x+3,z+9],[x+4,z+12],[x+1,z+13]],.3,st)}}
  for(const x of[-13,11])box(B,g+x,g+x+2.6,1.4,3.4,-TOR,Z+TOR,s,s2);
  for(const[a,b,v]of[[-TOR,-6,-1],[Z+6,Z+TOR,1]]){box(B,g-21,g+21,-5,0,a,b,wr,WC,WD);for(const x of[-17,13])box(B,g+x,g+x+4,-70,-5,(a+b)/2-2,(a+b)/2+2,WC,WD);
   const f=v<0?-TOR:Z+TOR,h=v<0?f-44:f,e=v<0?f:f+44;box(B,g-34,g+34,-70,46,h,e,wr,WC,WD);box(B,g-38,g+38,40,48,h-2,e+2,wr,WC);const y=f-v*.5,q=[[g-23,0,y],[g+23,0,y],[g+23,36,y],[g-23,36,y]],d=[.02,.012,.01],gl=colL('#ff6a1a');v<0?quad(G,q[0],q[1],q[2],q[3],d):quad(G,q[1],q[0],q[3],q[2],d);
   for(const x of[-29,29])prism(G,g+x,f-v*3,34,39,2.6,2.6,6,gl,gl,0,colL('#ffc060'))}}
 function wagen(R){const{K}=R,{mkB,colL,mul,box,prism,hs,HE,T}=K,B=mkB(),G=mkB(),D=mkB(1),b=LEBEN.LB-4,l=LEBEN.LL,g=K3D.M.gleis,e=mul(colL('#7a4a34'),HE),e2=mul(colL('#4a2c20'),HE),m=mul(colL('#d8c8b8'),HE),k=mul(colL('#3a3030'),HE),o=colL('#ff8a20'),o2=colL('#ffd050');
  box(B,-b,b,6,24,-l,l,e,e,e2);box(B,-b-1.5,b+1.5,21,25,-l-1.5,l+1.5,m,m);for(const z of[-l*.5,0,l*.5])box(B,-b-1,b+1,6,21,z-1.6,z+1.6,m,m,e2);for(const z of[-l*.6,l*.6])for(const x of[-13,13])prism(B,x,z,1.5,8,5.5,5.5,8,k,k,0,m);
  for(const z of[-l-3,l+3])box(B,-b*.7,b*.7,7,12,z-2,z+2,k,k);
  for(let i=0;i<16;i++){const x=(hs(i,1)-.5)*(b*1.7),z=(hs(i,2)-.5)*(l*1.7),s=4+hs(i,3)*4;prism(i%3?G:B,x,z,23,27+hs(i,4)*7,s,s*.4,5,i%3?o:k,i%3?o2:e2,hs(i,5)*3)}
  // Warnung: Streifen neben den Schienen, pulsieren vor der Abfahrt
  const Z=K3D.M.h*K.YS,c=colL('#ff5a10'),w=K.wa;for(let z=0;z<Z;z+=20){const P=(x0,x1,a0,a1)=>K.quad(D,[g+x0,.8,z+20],[g+x1,.8,z+20],[g+x1,.8,z],[g+x0,.8,z],w(c,a0),w(c,a1),w(c,a1),w(c,a0));P(-LEBEN.LB-4,-13,.15,1);P(13,LEBEN.LB+4,1,.15);P(-13,13,.45,.45)}
  const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const lack=K.LOOK.stoff({satt:1.3});R.mats.push(mat,lack);const C=new T.Group(),mB=K.mesh(B,lack),W=K.mesh(D,mat),ko=K.LOOK.kontur(B,0,B.p.length,1.4);mB.castShadow=K.q>0;C.add(mB);if(ko)C.add(ko);C.add(K.mesh(G,R.mats[1]));C.visible=false;W.visible=false;W.renderOrder=1.1;R.g.add(C);R.g.add(W);R.lo=[C,W,0,0]}
 function wagenLebt(R,L){const[C,W]=R.lo;if(L.t!==R.lo[2]){R.lo[2]=L.t;R.lo[3]=tick}const l=LEBEN.lore(NET.role==='guest'?Math.min(6,Math.max(0,tick-R.lo[3])):0);C.visible=!!l&&!l.los;W.visible=!!l;if(!l)return;W.material.opacity=l.los?.3+.7*Math.abs(Math.sin(tick*.11)):.85;if(!l.los)C.position.set(K3D.M.gleis,Math.abs(Math.sin(tick*.4))*.6,l.y*R.K.YS)}
 // ---------------------------------------------------------- TOTENWALD: Laternen und ein dunkler Schleier ueber dem Boden, der um Licht und eigenes Team aufreisst
 function laternen(K,B){const{colL,mul,box,prism,hg,YS}=K,h=colL('#6a4a30'),d=colL('#3a2818'),m=colL('#4a4a52'),s=colL('#8a8a80'),von=B.p.length;for(const[x,y]of K3D.M.latern){const g=hg(x,y),z=y*YS;prism(B,x,z,g,g+5,10,7.5,7,mul(s,.7),s,.2);prism(B,x,z,g+5,g+32,2.8,2.2,6,d,h,0);box(B,x-6.5,x+6.5,g+31,g+33.5,z-6.5,z+6.5,m,mul(m,.7));for(const a of[-5.6,5.6])for(const b of[-5.6,5.6])box(B,x+a-.9,x+a+.9,g+33,g+46,z+b-.9,z+b+.9,m,mul(m,.7));prism(B,x,z,g+46,g+54,9.5,1.5,4,mul(m,.8),m,.785)}K.ko=K.LOOK.kontur(B,von)}
 function licht(R,V){const{K}=R,{mkB,colL,prism,hg,YS,ring}=K,G=mkB(),D=mkB(1),a=colL('#ffb838'),b=colL('#fff0a8'),k=colL('#56605c'),w=colL('#ffcf60');for(const l of V.lat){const an=V.lb.la[l.i],g=hg(l.x,l.y),z=l.y*YS;prism(G,l.x,z,g+33.5,g+45.5,an?5:3.4,an?4.6:3,4,an?a:k,an?b:k,.785);
   if(an){ring(D,l.x,l.y,0,34,w,.34,24);ring(D,l.x,l.y,34,66,w,.2,28);ring(D,l.x,l.y,66,LEBEN.LICHT-3,w,.1,36);ring(D,l.x,l.y,LEBEN.LICHT-2,LEBEN.LICHT,w,.4,44)}}return[null,G,D]}
 function dunst(R){const{K}=R,{T,hg}=K,M=K3D.M,nx=M.nx,n=nx*M.ny,P=new Float32Array(n*12),C=new Float32Array(n*16),I=[],c=K.colL('#17302e');for(let k=0;k<n;k++){const x=k%nx,y=(k-x)/nx;for(let j=0;j<4;j++){const a=j===1||j===2,b=j>1,X=(x+(a?1:0))*20,Y=(y+(b?1:0))*16;P[k*12+j*3]=X;P[k*12+j*3+1]=hg(X+(a?-.1:.1),Y+(b?-.1:.1))+1.1;P[k*12+j*3+2]=Y*K.YS;C.set([c[0],c[1],c[2],0],k*16+j*4)}if(!M.sol[k])I.push(k*4,k*4+2,k*4+1,k*4,k*4+3,k*4+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*12).fill(0).map((v,i)=>i%3===1?1:0),3));g.setAttribute('color',new T.BufferAttribute(C,4).setUsage(T.DynamicDrawUsage));g.setIndex(I);const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),m=new T.Mesh(g,mat);R.mats.push(mat,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));m.frustumCulled=false;m.renderOrder=1.2;R.g.add(m);R.du=[m,C,new Float32Array((nx+1)*(M.ny+1)),-9,'']}
 function dunstLebt(R,L){const[m,C,A]=R.du,M=K3D.M,nx=M.nx,s=L.la.join('');if(s!==R.du[4]){R.du[4]=s;weg(R,R.li);const S=licht(R,Wv);R.li=[[S[1],1],[S[2],3]].map(([B,i])=>{const q=R.K.mesh(B,R.mats[i]);if(q){q.renderOrder=1.3;R.g.add(q)}return q}).filter(Boolean)}
  if(Math.abs(tick-R.du[3])<2)return;R.du[3]=tick;const E=LEBEN.sichtkreise();for(let y=0;y<=M.ny;y++)for(let x=0;x<=nx;x++)A[y*(nx+1)+x]=LEBEN.nebelAn(E,x*20,y*16)*.6;
  for(let k=0;k<nx*M.ny;k++){const x=k%nx,y=(k-x)/nx,i=y*(nx+1)+x;C[k*16+3]=A[i];C[k*16+7]=A[i+1];C[k*16+11]=A[i+nx+2];C[k*16+15]=A[i+nx+1]}m.geometry.attributes.color.needsUpdate=true}
 // ---------------------------------------------------------- SPRUNGPLATTEN: gelber Teller mit Pfeil, Punkte im Bogen, Landeplatz als Zielscheibe
 const klar=(R,o)=>{const m=new R.K.T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,forceSinglePass:true,...o});R.mats.push(m);return m},TIEFER={polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4};
 function scheibe(K,B,r0,r1,h,c,n=24){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,C=Math.cos,S=Math.sin;feld(K,B,r0>0?[[C(a)*r0,S(a)*r0],[C(a)*r1,S(a)*r1],[C(b)*r1,S(b)*r1],[C(b)*r0,S(b)*r0]]:[[0,0],[C(a)*r1,S(a)*r1],[C(b)*r1,S(b)*r1]],h,c)}}
 function platten(K,B){const{colL,mul,prism,hg,YS,wd}=K,s=colL(wd===0?'#2f6f86':'#4f7fa4');for(const q of K3D.M.sprung){const g=hg(q.x,q.y),z=q.y*YS;prism(B,q.x,z,g,g+3,20,17,10,mul(s,.7),s);for(let i=0;i<5;i++){const a=i/5*6.283+.3;prism(B,q.x+Math.cos(a)*18,z+Math.sin(a)*18,g,g+6,2.6,1.6,5,mul(s,.8),mul(s,1.3))}}}
 function sprungNetz(R){const{K}=R,{T,mkB,colL,wa,prism,hg,YS}=K,M=K3D.M,y=colL('#ffd21e'),y2=colL('#fff3a0'),dk=colL('#7a4a00'),w=colL('#ffffff'),st=R.mats[1],kl=klar(R,TIEFER),kl2=klar(R,{side:T.DoubleSide});R.sp=[];
  // Die Punkte aller Flugbahnen sind ein einziges Netz mit Stueckzahl (ein Zeichenaufruf statt sechs je Platte)
  const D1=mkB(),PN=6;prism(D1,0,0,-2.4,0,0,2.4,4,y,y2);prism(D1,0,0,0,2.4,2.4,0,4,y2,w);const dm=K.mesh(D1,st),I=R.pu=new T.InstancedMesh(dm.geometry,st,PN*M.sprung.length);I.instanceMatrix.setUsage(T.DynamicDrawUsage);I.frustumCulled=false;R.g.add(I);
  for(const s of M.sprung){const a=Math.atan2((s.Y-s.y)*YS,s.X-s.x),g=hg(s.x,s.y),h=hg(s.X,s.Y),z=s.y*YS,C=Math.cos(a),S=Math.sin(a),P=(u,v)=>[C*u-S*v,S*u+C*v],A=mkB(),Z=mkB(1),D=mkB(),W=mkB(1);
   // Teller mit dickem Pfeil in Flugrichtung
   scheibe(K,A,0,15,0,y);scheibe(K,A,12.6,15,.3,y2);feld(K,A,[P(10,0),P(1,8),P(1,3.2),P(1,-3.2),P(1,-8)],.5,dk);feld(K,A,[P(1,3.2),P(-9,3.2),P(-9,-3.2),P(1,-3.2)],.5,dk);
   scheibe(K,Z,14,17,1,wa(y,.95),32);scheibe(K,Z,0,14,1,wa(y,.2),24);scheibe(K,Z,0,4,1.1,wa(y,.95),12);for(let i=0;i<4;i++){const b=i*1.5708+.785,c=Math.cos(b),d=Math.sin(b);feld(K,Z,[[c*19-d*2.4,d*19+c*2.4],[c*25,d*25],[c*19+d*2.4,d*19-c*2.4]],1,wa(y,.9))}
   const mA=K.mesh(A,st),mZ=K.mesh(Z,kl);mA.position.set(s.x,g+3.2,z);mZ.position.set(s.X,h,s.Y*YS);mZ.renderOrder=1.15;R.g.add(mA);R.g.add(mZ);let mW=null;
   if(M.flut){for(let i=0;i<8;i++){const b=i/8*6.283,c=(i+1)/8*6.283,q=(r,e,H)=>[Math.cos(e)*r,H,Math.sin(e)*r];K.quad(W,q(15,b,0),q(15,c,0),q(18,c,24),q(18,b,24),wa(w,.75),wa(w,.75),wa(colL('#7fe0ff'),.05),wa(colL('#7fe0ff'),.05))}mW=K.mesh(W,kl2);mW.position.set(s.x,g+3,z);mW.renderOrder=1.4;R.g.add(mW)}
   R.sp.push({s,g,h,n:PN,mA,mZ,mW})}}
 function sprungLebt(R){const H=SPRUNG.HOCH,w=LEBEN.pegel()*LEBEN.TIEF,A=R.pu.instanceMatrix.array;let o=0;for(const{s,g,h,n,mA,mZ,mW}of R.sp){const u=.5+.5*Math.sin(tick*.1);mA.position.y=Math.max(g+3.2,w>1?w+1.4:0)+u*1.1;const k=1+u*.12;mZ.scale.set(k,1,k);
   for(let i=0;i<n;i++,o+=16){const t=(i+tick*.02%1)/n,v=Math.min(1,Math.min(t,1-t)*7);A[o]=A[o+5]=A[o+10]=v;A[o+12]=s.x+(s.X-s.x)*t;A[o+13]=g+(h-g)*t+H*4*t*(1-t)+6;A[o+14]=(s.y+(s.Y-s.y)*t)*1.25;A[o+15]=1}
   if(mW){mW.position.y=mA.position.y;mW.scale.set(1,.75+.35*Math.sin(tick*.17+s.x),1);mW.rotation.y=tick*.03}}R.pu.instanceMatrix.needsUpdate=true}
 // ---------------------------------------------------------- PORTALE: Steinkreis mit violettem Wirbel; der Ausgang blitzt, bevor jemand kommt
 function portale(K,B){const{colL,mul,prism,hg,hs,YS,an,mkB,box}=K,s=colL('#6f6a78'),d=colL('#3f3a4a');K3D.M.portal.forEach(([x,y],i)=>{const g=hg(x,y),z=y*YS;for(let j=0;j<9;j++){const a=j/9*6.283,Q=mkB(),h=5+hs(i+3,j)*6;box(Q,-4,4,0,h,-3,3,s,mul(s,.8),d);an(B,Q,x+Math.cos(a)*22,g,z+Math.sin(a)*22,1,-a+1.57,(hs(j,i)-.5)*.2)}})}
 function portalNetz(R){const{K}=R,{T,mkB,colL,wa,hg,YS}=K,v=colL('#7a2cff'),v2=colL('#d0a0ff'),w=colL('#ffffff'),dk=colL('#1c0c3a');R.po=K3D.M.portal.map(([x,y])=>{const A=mkB(1),W=mkB(1),S=mkB(1);scheibe(K,A,0,19,1.2,wa(dk,.95));scheibe(K,A,15.5,19,1.5,wa(v2,.95));
    for(let k=0;k<3;k++)for(let i=0;i<9;i++){const f=j=>{const a=k*2.094+j*.3,r=15*(1-j/9.5);return[Math.cos(a)*r,Math.sin(a)*r,r*.2]},a=f(i),b=f(i+1),n=q=>{const l=Math.hypot(q[0],q[1])||1;return[q[0]*(1-q[2]/l),q[1]*(1-q[2]/l)]};feld(K,W,[[a[0],a[1]],[b[0],b[1]],n(b),n(a)],1.8,wa(i<5?v:v2,.95),wa(i<4?v:v2,.95))}
    for(let i=0;i<14;i++){const b=i/14*6.283,c=(i+1)/14*6.283,q=(r,e,H)=>[Math.cos(e)*r,H,Math.sin(e)*r];K.quad(S,q(18,b,0),q(18,c,0),q(18,c,58),q(18,b,58),wa(v2,.85),wa(v2,.85),wa(w,0),wa(w,0))}
    const L=[[A,klar(R,TIEFER)],[W,klar(R,{...TIEFER,polygonOffsetFactor:-3})],[S,klar(R,{side:T.DoubleSide})]].map(([B,m],i)=>{const q=K.mesh(B,m);q.position.set(x,hg(x,y),y*YS);q.renderOrder=1.25+i*.05;R.g.add(q);return q});return L})}
 function portalLebt(R){R.po.forEach(([a,w,s],i)=>{const z=SPRUNG.zu(i),k=SPRUNG.kommt(i);w.rotation.y=tick*(k?.16:z>0?.01:.05);w.material.opacity=k?1:z>0?.22:1;a.material.opacity=k||!z?1:.6;const u=k?1:z>0?0:.22+.06*Math.sin(tick*.08);s.visible=u>0;s.scale.set(1,k?1.3:1,1);s.material.opacity=k?.6+.4*Math.abs(Math.sin(tick*.35)):u})}
 // ---------------------------------------------------------- ANSCHLUSS AN arena3d.js
 function boden(K,B,G,D){const M=K3D.M;if(M.pl)eisBoden(K,B);if(M.flut)sandBoden(K,B);if(M.band)bandBoden(K,B);if(M.gleis)gleisBoden(K,B,G);if(M.latern.length)laternen(K,B);if(M.sprung.length)platten(K,B);if(M.portal.length)portale(K,B)}
 // Bewegliches: R.g haengt in der Welt-Gruppe, R.mats raeumt arena3d.js mit auf
 function netze(K,V,grp){const R={K,g:new K.T.Group(),mats:[K.LOOK.stoff(),new K.T.MeshBasicMaterial({vertexColors:true})],k:'',eis:null};grp.add(R.g);const M=K3D.M;if(K.ko)R.g.add(K.ko);if(M.flut)wasser(R);if(M.band)pfeile(R);if(M.gleis)wagen(R);if(M.nebel)dunst(R);if(M.sprung.length)sprungNetz(R);if(M.portal.length)portalNetz(R);R.bs=SPUREN.netz(K);R.g.add(R.bs.m);R.mats.push(R.bs.mat);return R}
 const weg=(R,o)=>{if(!o)return;for(const m of o){R.g.remove(m);m.geometry.dispose()}};
 const setz=(R,S,schatten)=>S.map((B,i)=>{const m=R.K.mesh(B,R.mats[i]);if(m){if(schatten&&!i)m.receiveShadow=R.K.q>0;R.g.add(m)}return m}).filter(Boolean);
 function lebe(R,V){const L=V.lb;if(!L)return;SPRUNG.mit();SPUREN.lebe(R.bs,V);if(R.wa)wasserLebt(R);if(R.pf)for(const[m,vx,vy]of R.pf){const u=tick*LEBEN.SCHUB%PS;m.position.set(vx*u,0,vy*u)}if(R.lo)wagenLebt(R,L);if(R.du)dunstLebt(R,L);if(R.sp)sprungLebt(R);if(R.po)portalLebt(R);
  if(L.pl){let k='';for(let i=0;i<L.pl.length;i++){const v=L.pl[i];if(v>0)k+=i+(v<LEBEN.DUENN?'abcd'[Math.ceil(v/LEBEN.DUENN*4)-1]:'o')}if(k!==R.k){R.k=k;weg(R,R.eis);R.eis=k?setz(R,eisOffen(R.K,V),1):null}}}
 return{eigen,grund,boden,netze,lebe,feld,recht}})();
