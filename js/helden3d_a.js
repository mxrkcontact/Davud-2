// Fallen Thrones - NEUE 3D-HELDEN, Teil A: Brakk, Vorgath, Kael, Ulric, Malachar und die Prinzessin. Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten und Erklaerung der Posen: helden3d_neu.js (H3N.W). Effekte dieser Helden: effekte3d_a.js
(()=>{
 if(typeof H3N==='undefined'||!H3N)return;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,ZUS,CRE,Q,add,sub,mul,dot,crs,len,nrm,quer,mix,klemm,ap,mm,rot,orte,dr,farb,dreh,kug,rohr,flach,mi,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos;
 const K=k=>{W.K=k},G=g=>{W.GL=g},XY=[[0,-1,0],[1,0,0],[0,0,1]],XZ=[[0,0,-1],[0,1,0],[1,0,0]],YZ=[[1,0,0],[0,0,-1],[0,1,0]];   // XY: Hochachse eines Bauteils zeigt nach vorn, YZ: nach rechts... (Z)
 const satz=ST=>o=>flach(Object.assign({},ST,o)),AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 // Beine im Laufschritt: ph Takt, g Weite, h Hoehe, b halber Fussabstand
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz),q=schritt(ph+.5,g,h,fx,fz),u=fx<-.2?-.6:1;Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 // Haengt an einem Punkt und schwingt (Kette, Zopf, Schal): n Glieder der Laenge L ab Knochen b0. Gerechnet in der Welt, je Schritt
 function pendel(c,id,an,b0,n,L,o={}){const{S,dt,welt,k,R}=c,g=(o.g??.34)*k,d=o.d??.9,l=L*k;let P=S[id];if(!P){P=S[id]=[];for(let i=0;i<=n;i++){const q=[an[0]-(o.h||0)*R.c*i*l,an[1]-i*l*.8,an[2]-(o.h||0)*R.s*i*l];P.push([q,q.slice()])}}
  for(let t=0;t<dt;t++){P[0][1]=P[0][0];P[0][0]=an;for(let i=1;i<=n;i++){const[q,a]=P[i],v=[(q[0]-a[0])*d,(q[1]-a[1])*d,(q[2]-a[2])*d],w=o.w?sin(c.tk*.13+i*1.1)*o.w*k:0;P[i][1]=q.slice();q[0]+=v[0]-R.c*(o.h||0)*g-R.s*w;q[1]+=v[1]-g;q[2]+=v[2]-R.s*(o.h||0)*g+R.c*w}
   for(let z=0;z<2;z++)for(let i=1;i<=n;i++){const a=P[i-1][0],q=P[i][0],e=sub(q,a),m=len(e)||1,f=(m-l)/m;for(let j=0;j<3;j++)q[j]-=e[j]*f;const bo=R.y+.8*k;if(q[1]<bo)q[1]=bo;if(o.weg)o.weg(q)}}if(!dt)P[0][0]=an;
  const s=o.seit||[-R.s,0,R.c];for(let i=0;i<n;i++){const Y=nrm(sub(P[i+1][0],P[i][0])),Z=quer(s,Y);welt(b0+i,crs(Y,Z),Y,Z,P[i][0])}}
 const landet=T=>(p,art,S)=>{const tk=H3D.takt();if(p.luft&&!p.down)return'sprung';if(S.act==='sprung')S.lT=tk;if(S.lT!==undefined&&tk-S.lT>=0&&tk-S.lT<T&&(art==='steh'||art==='lauf'))return'landung'};
 // Zehen- und Stiefelform, die alle brauchen: Groesse f, Farben Leder und Sohle
 const stiefel=(b,f,c,so,gl=0)=>{K(b);G(gl);dreh([[-2.4,4.9*f,3.2*f,1.9*f],[-1.4,5.1*f,3.4*f,1.9*f],[.5,3.8*f,3*f,.9*f],[2.2,2.8*f,2.7*f,0]],{c,n:11,e:.82});G(0);dreh([[-2.5,5.1*f,3.4*f,1.9*f],[-1.7,5.2*f,3.5*f,1.9*f]],{c:so,n:11,e:.82})};

 // ============================================================ 1 BRAKK: Bergriese. Breit wie hoch, Felsschulter links, gesprengte Ketten, Steinhammer
 D[1]={hh:11.4,ta:2.6,ha:11.6,kh:13,sh:[8.8,10.8],bm:6,oa:8.6,ua:8.8,hw:4.7,os:5.4,us:5.6,kn:2.6,ro:7.4,kl:27,wirf:27,schritt:.0165,zwei:-8,art:landet(15),
  zier:{kr:[9.6,6.4,6.2],au:[6.4,5.6,2.4],fl:[-.5,10.5],ho:[0,8,5.4],st:[-4,5.8],pe:[9.6,8.4,11,-.6],rue:[-8,7,4]},
  zusatz(c){for(const[w,b,i]of[[c.wr,ZUS,0],[c.wl,ZUS+2,1]])pendel(c,'ke'+i,c.we(add(w,[-.5,-1.6,0])),b,2,3.4,{d:.93})}};
 {const m=satz({H:[0,0,0],y:[-.22,.1,0],c:[-.1,.12,0],n:[0,0,0],R:[7.5,-4.4,10.4],L:[4.6,-9.4,-14.4],W:[-.8,.54,.24],E:[-.55,-.8,0],N:[.4,.1,-1],A:[-3,0,7,0],B:[3.4,0,-6.6,0],s:[1,0,0]}),I=m({}),
   HO=m({H:[-2,1,0],y:[-.12,-.22,0],c:[-.05,-.3,0],n:[0,.1,0],R:[2,13.4,3.4],L:[2,10,-3],W:[-.75,.6,0],E:[.6,.75,0],A:[-6,0,7,0],B:[5.4,0,-6.6,0],s:[1.08,0,0]}),
   NI=m({H:[5,-4.6,0],y:[.05,.3,0],c:[.05,.34,0],n:[0,-.1,0],R:[12.5,-.4,1.6],L:[6,-5,-6],W:[.86,.52,0],E:[.52,-.86,0],A:[-8,0,7,.5],B:[9,0,-6.4,0],s:[.92,0,0]}),
   H2=m({H:[-1.6,-2,-1],y:[.5,.05,-.06],c:[.75,0,-.1],n:[0,.06,0],R:[5,3,-7],L:[2,1,-10],W:[-.5,.6,-.62],E:[.5,.8,0],A:[6,0,7,0],B:[-5,0,-6.6,0],s:[.94,0,0]}),
   N2=m({H:[5,-4.4,1],y:[-.1,.3,.05],c:[-.12,.32,.06],n:[0,-.08,0],R:[12.4,-.6,3],L:[6,-5,-5],W:[.85,.5,.14],E:[.5,-.86,0],A:[9.4,0,6.6,0],B:[-8,0,-6.6,.5],s:[.92,0,0]}),
   TI=m({H:[-3,-5,0],y:[-.2,.34,0],c:[-.1,.22,0],n:[0,-.2,0],R:[2,-4,9],L:[4,-6,0],W:[-.9,-.1,.3],E:[0,-1,0],A:[-6,0,7.4,.2],B:[4,0,-7,0],s:[.82,0,0]}),
   FL=m({H:[0,2,0],y:[-.05,-.2,0],c:[0,-.34,0],n:[0,.3,0],R:[0,14,3],L:[0,11,-3],W:[-.86,.4,0],E:[.4,.86,0],A:[-4,4,6,.9],B:[4,6.6,-6,.5],s:[1.1,0,0]}),
   FS=m({H:[0,1,0],y:[0,.3,0],c:[0,.3,0],n:[0,-.2,0],R:[10,8,2],L:[8,6,-4],W:[.5,.85,0],E:[.85,-.5,0],A:[-3,4,6.6,.6],B:[2,5,-6.6,.4],s:[1.06,0,0]}),
   LA=m({H:[3.6,-6.4,0],y:[0,.42,0],c:[0,.36,0],n:[0,-.3,0],R:[12,-1,1.6],L:[6,-4,-6],W:[.78,.64,0],E:[.64,-.78,0],A:[-7,0,8.4,.4],B:[7,0,-8,0],s:[.82,0,0]}),
   DA=m({H:[4,-3.6,0],y:[-.85,.4,0],c:[-.3,.2,0],n:[.5,-.3,0],R:[-5,-4,10],L:[7,-1,-9],W:[-.82,-.25,.4],E:[0,-1,0],N:[1,0,-.2],s:[.92,0,0]}),
   TR=m({H:[-2,-1.6,0],y:[.16,-.06,.07],c:[.2,-.1,.1],n:[.35,.2,.14],R:[8,-3,10],L:[9,1.4,-10],A:[-5,0,7,.1],B:[2.6,0,-6.6,-.2],s:[.93,0,0]}),
   K0=m({H:[-1,-1,0],y:[0,-.1,0],c:[0,-.06,0],n:[.2,.35,.2],R:[3,-7,14],L:[3,-7,-14.4],W:[.2,.5,.8],A:[-2,0,7.4,0],B:[2,0,-7,0],s:[.96,0,0]}),
   K1=m({H:[-1,0,0],y:[0,0,0],c:[0,-.1,0],n:[0,-.3,0],R:[4,9,15],L:[4,9,-15],W:[.1,.3,1],A:[0,0,7,-.2],B:[0,0,-7,-.2],s:[1.05,.8,4]}),
   K2=m({H:[-1,-1,0],y:[0,0,.04],c:[0,-.1,0],n:[.35,-.05,.1],R:[0,3,18],L:[0,2,-18],W:[.1,.1,1],A:[0,0,9,-.3],B:[2,3.4,-8,-.4],s:[.9,1.5,7]}),K3=m({H:[-1,-1,0],y:[0,0,.04],c:[0,-.08,0],n:[.4,-.05,.1],R:[-1,2,17.6],L:[-1,1,-17.6],W:[.1,.1,1],A:[0,0,9.4,-.3],B:[1.4,2.4,-8.4,-.4],s:[1,1.53,6.6]}),
   S1=m({H:[0,-3,0],y:[0,.2,0],c:[0,.1,0],n:[0,-.1,0],R:[10,1,6],L:[10,-2,-6],W:[0,.1,1],E:[1,0,0],A:[-1,0,8,0],B:[1,0,-8,0],s:[.9,0,0]}),S2=m({H:[0,1,0],y:[0,-.1,0],c:[0,-.16,0],n:[0,-.35,0],R:[-1.4,20,8.6],L:[-1.4,20,-9.4],W:[0,.04,1],E:[1,0,0],A:[-1,0,8,0],B:[1,0,-8,0],s:[1.05,0,0]}),
   VE=m({H:[-5,-7.8,0],y:[0,.16,0],c:[0,.34,0],n:[0,.4,0],R:[9.6,-7,7],L:[8,-9,-8],W:[.2,-.98,.1],E:[0,0,1],N:[.4,-.2,-1],A:[8,1,7.4,-.7],B:[8,1,-7.4,-.7]}),
   BR=m({n:[0,-.3,0],c:[-.1,-.16,0],L:[7.6,1,-3],N:[-1,0,0]});
  BEW[1]=(art,p,S,w)=>{const k=p.at,q=p.mv||{s:6,a:4,r:11},e=q.s+q.a+q.r;let Z;S.frei=art==='light'||art==='special'||art==='ult'||art==='landung'||art==='sprung'?0:1;
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f),a=Math.abs(d);Z=beine(I,S.ph,6.4,4.6,5.8,w);return plus(Z,{H:[.8,-1.2+1.5*a,1.5*d],y:[-.2*c,.1,.1*d],c:[.3*c,.06,-.14*d],n:[0,-.08,.04*d],R:[0,.9*a,0],L:[6*c,1.2-1.6*c,-.6],s:[.03*a,0,0]})}
   if(art==='steh'){const b=sin(w.tk*.045);Z=plus(I,{H:[0,.4*b,0],c:[0,.035*b,0],R:[0,.5*b,0],L:[0,.7*b,-.3*b],s:[.014*b,0,0],n:[.14*sin(w.tk*.013),0,0]});const i=S.idle%440-250;if(i>0&&i<96){const u=weich(klemm(Math.min(i/14,(96-i)/18),0,1)),B=BR.slice(),h=Math.max(0,sin(i*.42));B[O.L]+=5*h;B[O.L+2]-=6*h;B[O.s]+=.03*(1-h);Z=mi(Z,B,u)}return Z}   // trommelt sich auf die Brust
   if(art==='light'){const L=S.nr%2?[HO,NI]:[H2,N2];Z=spur([[0,S.von||I],[q.s-1.5,L[0],auf],[q.s+.4,L[1],ab],[q.s+3,plus(L[1],{H:[0,.9,0],s:[.05,0,0]}),auf],[q.s+6,L[1]],[e,mi(L[1],I,.35)]],k);return w.v>.6?beine(Z,S.ph,6,3.4,5.8,w):Z}
   if(art==='special'){Z=spur([[0,S.von||I],[3,TI,auf],[q.s-2,plus(HO,{s:[.06,0,7]}),auf],[q.s+.3,LA,ab],[q.s+5,LA],[e,mi(LA,I,.4)]],k);return Z}
   if(art==='ult')return spur([[0,S.von||I],[q.s,TI,auf],[e,TI]],k);
   if(art==='sprung')return spur([[0,TI],[4,FL,auf],[19,plus(FL,{c:[0,-.1,0]})],[27,FS],[32,LA,ab]],k);
   if(art==='landung')return spur([[0,LA],[3,plus(LA,{s:[-.06,0,0]})],[9,LA],[15,mi(LA,I,.5)]],w.tk-S.lT);
   if(art==='dash'||art==='sturm'){const r=p.dashD<0;Z=beine(DA,k*.09,8,4.6,5.8,{v:1,vf:r?-1:1,vs:0});Z[O.H+1]+=1.2*Math.abs(sin(k*.56));return Z}
   if(art==='hit')return spur([[0,TR,auf],[4,TR],[11,I]],k);
   if(art==='ko')return spur([[0,S.von||TR],[5,K0,auf],[12,plus(K0,{n:[-.4,.1,-.4],y:[0,-.1,.12]})],[19,K1,ab],[24,K2,ab],[29,plus(K3,{s:[.06,-.06,3]}),auf],[34,K3,ab]],w.tk-S.ko);   // steht erst noch, dann faellt er wie ein Baum
   if(art==='sieg'){const t=w.tk-S.t0,f=Math.max(0,sin(t*.21));Z=spur([[0,I],[8,S1,auf],[18,S2,auf]],t);return t>18?plus(Z,{H:[0,-1.6*f,0],R:[0,-2*f,0],L:[0,-2*f,0],s:[-.03*f,0,0]}):Z}
   if(art==='verloren')return plus(spur([[0,I],[9,m({H:[-2,-3,0],n:[0,.4,0]})],[18,VE,ab]],w.tk-S.t0),{c:[0,.03*sin(w.tk*.05),0]});
   return I}}
 FIG[1]=C=>{const eis=Q.mixh(C.col,'#9aa0a8',.42),hell=Q.sd('#8f949c',.16),dun='#3b3d44',haut=Q.mixh(C.skin||'#b88a6a','#d8925a',.3),led='#5c3a22',led2='#3c2616',fels=Q.mixh('#77716a',C.col,.35),fels2=Q.sd('#77716a',.2),glut=C.wg||C.acc,g0=farb(Q.col(glut),1.25),kup=C.acc;
  // Huefte: breiter Gurt mit Schnalle, Lederschurz
  K(HIP);G(0);dreh([[-4.4,5.6,7.4],[-1,7,8.8],[3,7.4,9.2]],{c:led2,e:.9,n:13});dreh([[-.6,7.4,9.3],[2.6,7.7,9.5]],{c:led,e:.9,n:13,auf:1});G(1);kug(7.4,1,0,1.3,2.5,2.9,hell,{e:.6,n:8,m:4});G(2);kug(8.2,1,0,.8,1.2,1.4,g0,{n:6,m:4});
  G(0);for(const[b,y0,y1,a,d]of[[TAB,.4,-6,3.6,3.2],[TAB+1,.2,-3.6,3.2,2.2]]){K(b);kug(0,(y0+y1)/2,0,.8,(y0-y1)/2+.6,(a+d)/2,led,{e:.5,n:8,m:4})}
  // Rumpf: Fass aus Muskeln, Eisenplatte vorn, Ledergurte quer, Felsbuckel im Ruecken
  K(CH);G(0);dreh([[-1.6,6.6,8.6],[2,7.8,9.6],[6,8.6,11],[9,7.8,10.6],[11.4,5,7]],{c:haut,n:15,e:.92});
  G(.7);dreh([[1.4,8.5,10.2],[5,9.3,11.3],[8.8,8.6,10.8],[9.8,7.6,9.6]],{c:eis,n:9,a0:-.95,a1:.95,e:.9});G(1);for(const a of[-.75,-.25,.25,.75])for(const y of[2.6,8.2])kug(cos(a)*(y<5?8.9:8.9),y,sin(a)*(y<5?10.8:11.2),.7,.7,.7,hell,{n:5,m:3});G(2);kug(9.5,5.6,0,.7,2,2,g0,{n:8,m:4});
  G(0);dreh([[-.6,7.4,9.4],[1.2,8,9.9]],{c:led,n:13,auf:1,e:.92});
  G(0);for(const[x,y,z,r,c]of[[-6.4,8.4,-3,4.4,fels],[-7,5,2.6,3.7,fels2],[-6,10.4,3,3.1,fels]])kug(x,y,z,r,r*.85,r,c,{n:6,m:4,e:.8});
  // Arme: rechts Eisen mit Dorn, links ein ganzer Felsbrocken
  for(const[a,f,h,sg]of AR){K(a);G(0);dreh([[-1.4,3.6],[2.4,4.9],[6,4.4],[8.4,3.4]],{c:haut,n:9});
   if(sg>0){G(.9);kug(.2,-.6,0,5.9,4.9,5.9,eis,{n:11,m:6});G(1);dreh([[.9,5.9,5.9],[2.3,6,6]],{c:kup,n:11,auf:1})}
   else{G(0);kug(0,-1.2,0,7.6,6.4,7.4,fels,{n:7,m:5,e:.85});kug(1.8,-5,-2.4,4,3.4,3.8,fels2,{n:6,m:4,e:.85});kug(-3.4,-3.8,3,3.4,3,3.2,fels,{n:6,m:4,e:.8});G(2);for(const[q,t]of[[[6.4,-3.4,-3.6],[7.4,.6,-1]],[[7.4,.6,-1],[5.6,3.2,2.6]],[[2,-6.4,4.4],[5,-3.2,5.2]]])rohr([q,t],[.55,.4],g0,4)}
   K(f);G(0);dreh([[-.8,3.5],[2.6,4.7],[6.4,4],[8,3.4]],{c:haut,n:9});G(1);dreh([[4.6,4.9],[5.4,5.3],[8.2,5.1],[8.8,4.5]],{c:dun,n:10});dreh([[6,5.5],[7.4,5.5]],{c:hell,n:10,auf:1});
   K(h);G(0);kug(0,0,0,4.9,4.5,4.7,haut,{n:9,m:5,e:.75})}
  // Gesprengte Ketten an beiden Handgelenken
  G(1);for(const b of[ZUS,ZUS+1,ZUS+2,ZUS+3]){K(b);const q=b%2?0:1,P=[];for(let i=0;i<=6;i++){const t=i/6*TAU;P.push([q?cos(t)*1.5:0,1.9+sin(t)*2.3,q?0:cos(t)*1.5])}rohr(P,.62,b%2?hell:'#6c7078',4)}
  // Beine: kurz und dick, Eisenschienen
  for(const[t,s,f]of BE){K(t);G(0);dreh([[-1.6,5],[2,5.3],[6,4.4]],{c:C.leg,n:9});K(s);G(.9);kug(1.4,.2,0,3.8,3.2,4,eis,{n:8,m:4});G(0);dreh([[.4,4.1],[3,4.5],[6,3.9]],{c:led,n:9});G(.8);dreh([[1.6,4.9],[5.4,4.6]],{c:eis,n:7,a0:-1.1,a1:1.1});stiefel(f,1.28,led2,dun)}
  // Kopf: Eisenkuebel ohne Hals, gluehender Schlitz, Grubenlampe
  K(HD);G(.9);dreh([[-1.4,5.4,5.4],[1,6.6,6.4],[7,6.9,6.6],[10,6.2,6],[11.4,4.4,4.2]],{c:eis,n:13,e:.8,sh:[.8,1.08]});G(1);dreh([[6.8,7.3,7],[8.6,7.2,6.9]],{c:hell,n:13,e:.8,auf:1});dreh([[-1.6,6.2,6.1],[.4,6.9,6.7]],{c:hell,n:13,e:.8,auf:1});
  G(0);dreh([[3.6,7,6.7],[6,7.15,6.8]],{c:'#0a0708',n:8,a0:-.95,a1:.95,e:.8,sh:[1,1]});G(2);for(const s of[-1,1])dreh([[4.2,7.3,7],[5.5,7.4,7.1]],{c:g0,n:4,a0:s>0?.18:-.62,a1:s>0?.62:-.18,e:.8,sh:[1,1]});
  G(0);for(const z of[-1.6,0,1.6])dreh([[-.2,7.1,6.8],[2.4,7.2,6.9]],{c:'#14100e',n:4,a0:z*.14-.06,a1:z*.14+.06,e:.8});G(1);dreh([[10.6,2.6,2.6,1.6],[12.2,2.4,2.4,1.6]],{c:kup,n:8});G(2);kug(2.2,12.8,0,2,1.7,2,farb(Q.mixh(glut,'#fff0c0',.5),1.35),{n:8,m:4});for(const s of[-1,1]){G(1);kug(0,4.6,s*6.6,1.6,1.6,.9,kup,{n:7,m:4})}
  // Steinhammer: Felsblock in Eisenbaendern, Glutrunen
  K(WPN);G(0);dreh([[-13.4,1.6],[19,1.75]],{c:led,n:7});for(const y of[-11,-8.4,-1.6,1])dreh([[y,2.15],[y+1.2,2.15]],{c:led2,n:7});G(1);kug(0,-14.4,0,2.4,2,2.4,hell,{n:8,m:4});
  const st=C.wg?Q.mixh('#86817a',C.wg,.16):'#86817a';G(.1);kug(0,25.4,0,9.6,7.2,6.8,st,{e:.34,n:12,m:6});G(.3);for(const s of[-1,1])orte([s*7.2,25.4,0],XY,()=>dreh([[-1.7,7.9,7.5],[1.7,7.9,7.5]],{c:'#5a5e68',n:12,e:.4}));G(.6);orte([0,25.4,0],XY,()=>dreh([[-1.5,7.6,7.2],[1.5,7.6,7.2]],{c:kup,n:12,e:.4,auf:1}));dreh([[32.4,2.6],[33.6,2.2],[37.6,.1]],{c:hell,n:6});
  G(2);for(const s of[-1,1])for(const x of[-3.9,3.9])rohr([[x-1.2,22.6,s*7],[x+.7,25,s*7.2],[x-.7,26,s*7.2],[x+1.2,28.6,s*7]],.62,g0,4)};
 W.neu(1);
})();
