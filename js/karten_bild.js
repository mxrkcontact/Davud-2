// Fallen Thrones - 3D-Karten im 3 gegen 3: das 3D-Bild zu karten_leben.js. Nur Bild, keine Regel
// arena3d.js ruft: grund/eigen (Bodenfarbe je Zelle), boden (fester Teil, einmal beim Aufbau), netze (bewegte Teile), lebe (je Bild).
// K = Bauteile aus arena3d.js. Neue beleuchtete Flaechen benutzen LOOK.stoff() und bekommen so denselben Look wie der Rest.
// =====================================================================================
const KBILD=(()=>{
 const WS=[1,1,1];
 // Eigene Felder: hier malt diese Datei den Boden, der Schmuck der Welt bleibt draussen
 const eigen=k=>{const M=K3D.M;return!!(M.pl&&M.pl[k]>=0)};
 const grund=k=>{const M=K3D.M;return M.pl&&M.pl[k]>=0?'#5fb2d4':null};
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
 // ---------------------------------------------------------- ANSCHLUSS AN arena3d.js
 function boden(K,B,G,D){const M=K3D.M;if(M.pl)eisBoden(K,B)}
 // Bewegliches: R.g haengt in der Welt-Gruppe, R.mats raeumt arena3d.js mit auf
 function netze(K,V,grp){const R={K,g:new K.T.Group(),mats:[K.LOOK.stoff(),new K.T.MeshBasicMaterial({vertexColors:true})],k:'',eis:null};grp.add(R.g);return R}
 const weg=(R,o)=>{if(!o)return;for(const m of o){R.g.remove(m);m.geometry.dispose()}};
 const setz=(R,S,schatten)=>S.map((B,i)=>{const m=R.K.mesh(B,R.mats[i]);if(m){if(schatten&&!i)m.receiveShadow=R.K.q>0;R.g.add(m)}return m}).filter(Boolean);
 function lebe(R,V){const L=V.lb;if(!L)return;
  if(L.pl){let k='';for(let i=0;i<L.pl.length;i++){const v=L.pl[i];if(v>0)k+=i+(v<LEBEN.DUENN?'abcd'[Math.ceil(v/LEBEN.DUENN*4)-1]:'o')}if(k!==R.k){R.k=k;weg(R,R.eis);R.eis=k?setz(R,eisOffen(R.K,V),1):null}}}
 return{eigen,grund,boden,netze,lebe,feld,recht}})();
