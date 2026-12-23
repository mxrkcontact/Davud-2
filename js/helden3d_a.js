// Fallen Thrones - NEUE 3D-HELDEN, Teil A: Brakk, Vorgath, Kael, Ulric, Malachar und die Prinzessin. Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten und Erklaerung der Posen: helden3d_neu.js (H3N.W). Effekte dieser Helden: effekte3d_a.js
(()=>{
 if(typeof H3N==='undefined'||!H3N)return;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,ZUS,CRE,Q,add,sub,mul,dot,crs,len,nrm,quer,mix,klemm,ap,mm,rot,orte,dr,farb,dreh,kug,rohr,flach,mi,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos;
 const K=k=>{W.K=k},G=g=>{W.GL=g},XY=[[0,-1,0],[1,0,0],[0,0,1]],XZ=[[0,0,-1],[0,1,0],[1,0,0]],YZ=[[1,0,0],[0,0,-1],[0,1,0]];   // XY: Hochachse eines Bauteils zeigt nach vorn, YZ: nach rechts... (Z)
 // Figur als Generator (yield zwischen den Bauteilen): FIG[ci] baut wie immer alles am Stueck, FIG[ci].g laesst sich ueber mehrere Bilder verteilen (STUECK3 in helden3d_feind.js)
 W.inTeilen=g=>{const f=C=>{for(const _ of g(C));};f.g=g;return f};
 const ton=(c,f)=>farb(Q.col(c),f);   // heller oder dunkler, geht auch mit gemischten Farben (Q.mixh liefert Zahlen, Q.sd will #rrggbb)
 const satz=ST=>o=>flach(Object.assign({},ST,o)),AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 // Beine im Laufschritt: ph Takt, g Weite, h Hoehe, b halber Fussabstand
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 // Haengt an einem Punkt und schwingt (Kette, Zopf, Schal): n Glieder der Laenge L ab Knochen b0. Gerechnet in der Welt, je Schritt
 function pendel(c,id,an,b0,n,L,o={}){const{S,dt,welt,k,R}=c,g=(o.g??.34)*k,d=o.d??.9,l=L*k;let P=S[id];if(!P){P=S[id]=[];for(let i=0;i<=n;i++){const q=[an[0]-(o.h||0)*R.c*i*l,an[1]-i*l*.8,an[2]-(o.h||0)*R.s*i*l];P.push([q,q.slice()])}}
  for(let t=0;t<dt;t++){P[0][1]=P[0][0];P[0][0]=an;for(let i=1;i<=n;i++){const[q,a]=P[i],v=[(q[0]-a[0])*d,(q[1]-a[1])*d,(q[2]-a[2])*d],w=o.w?sin(c.tk*.13+i*1.1)*o.w*k:0;P[i][1]=q.slice();q[0]+=v[0]-R.c*(o.h||0)*g-R.s*w;q[1]+=v[1]-g;q[2]+=v[2]-R.s*(o.h||0)*g+R.c*w}
   for(let z=0;z<2;z++)for(let i=1;i<=n;i++){const a=P[i-1][0],q=P[i][0],e=sub(q,a),m=len(e)||1,f=(m-l)/m;for(let j=0;j<3;j++)q[j]-=e[j]*f;const bo=R.y+.8*k;if(q[1]<bo)q[1]=bo;if(o.weg)o.weg(q)}}if(!dt)P[0][0]=an;
  const s=o.seit||[-R.s,0,R.c];for(let i=0;i<n;i++){const Y=nrm(sub(P[i+1][0],P[i][0])),Z=quer(s,Y);welt(b0+i,crs(Y,Z),Y,Z,P[i][0])}}
 const landet=T=>(p,art,S)=>{const tk=H3D.takt();if(p.luft&&!p.down)return'sprung';if(S.act==='sprung')S.lT=tk;if(S.lT!==undefined&&tk-S.lT>=0&&tk-S.lT<T&&(art==='steh'||art==='lauf'))return'landung'};
 // Zehen- und Stiefelform, die alle brauchen: Groesse f, Farben Leder und Sohle
 const stiefel=(b,f,c,so,gl=0)=>{K(b);G(gl);dreh([[-2.4,4.9*f,3.2*f,1.9*f],[-1.4,5.1*f,3.4*f,1.9*f],[.5,3.8*f,3*f,.9*f],[2.2,2.8*f,2.7*f,0]],{c,n:11,e:.82});G(0);dreh([[-2.5,5.1*f,3.4*f,1.9*f],[-1.7,5.2*f,3.5*f,1.9*f]],{c:so,n:11,e:.82})};

 // Klinge aus Querstreifen: L = [[innen x,y, aussen x,y, halbe Dicke]], Ruecken dick, Schneide scharf und heller
 const klinge=(L,c,cs,o=.7)=>{const A=Q.col(c),B=Q.col(cs||c),P=(q,t,z)=>[q[0]+(q[2]-q[0])*t,q[1]+(q[3]-q[1])*t,z];for(const s of[1,-1])for(const[t0,t1,k,d0,d1]of[[0,o,A,1,.7],[o,1,B,.7,0]]){W.neuesTeil();for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],e=(a[4]+b[4])/2,q=[P(a,t0,s*a[4]*d0),P(a,t1,s*a[4]*d1),P(b,t1,s*b[4]*d1),P(b,t0,s*b[4]*d0)].map(W.tx),m=W.tx([(a[0]+b[2])/2,(a[1]+b[3])/2,-s*40]),f=s>0?k:farb(k,.9);dr(q[0],q[1],q[2],f,f,f,m);dr(q[0],q[2],q[3],f,f,f,m)}}
  W.neuesTeil();for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],q=[P(a,0,a[4]),P(a,0,-a[4]),P(b,0,-b[4]),P(b,0,b[4])].map(W.tx),m=W.tx([(a[2]+b[2])/2,(a[3]+b[3])/2,0]),f=farb(A,.8);dr(q[0],q[1],q[2],f,f,f,m);dr(q[0],q[2],q[3],f,f,f,m)}};
 // Aufgemalter Streifen auf einem runden Rumpf: R(y) = [rx,rz], Band von [y,Winkel] nach [y,Winkel], w halbe Breite
 const streif=(R,P,w,c,e=.92,d=.22)=>{W.neuesTeil();const k=Q.col(c),sg=v=>Math.sign(v)*Math.pow(Math.abs(v),e),pt=(y,a)=>{const r=R(y);return W.tx([sg(cos(a))*(r[0]+d),y,sg(sin(a))*(r[1]+d)])},m=W.tx([0,P[0][0],0]);for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],wa=w*(a[2]??1),wb=w*(b[2]??1),q=[pt(a[0]-wa,a[1]),pt(a[0]+wa,a[1]),pt(b[0]+wb,b[1]),pt(b[0]-wb,b[1])];dr(q[0],q[1],q[2],k,k,k,m);dr(q[0],q[2],q[3],k,k,k,m)}};
 const profil=L=>y=>{for(let i=0;i<L.length-1;i++)if(y<=L[i+1][0]){const t=klemm((y-L[i][0])/(L[i+1][0]-L[i][0]),0,1);return[mix(L[i][1],L[i+1][1],t),mix(L[i][2]??L[i][1],L[i+1][2]??L[i+1][1],t)]}const q=L[L.length-1];return[q[1],q[2]??q[1]]};
 // Nach einer ganzen Drehung nicht zurueckdrehen
 const ent=S=>{if(S.von){const a=O.y,v=S.von[a],u=Math.round(v/TAU)*TAU;if(u){S.von=S.von.slice();S.von[a]=v-u}}};
 const vorn=(c,d,v=1)=>{const x=mul(c.wd(c.Mc[0]),v),o=c.we(c.cb);return q=>{const r=dot(sub(q,o),x),m=d*c.k;if(r<m)for(let j=0;j<3;j++)q[j]+=x[j]*(m-r)}};   // haelt einen Punkt vor (v=1) oder hinter (v=-1) dem Rumpf
 const rund=(c,a,b)=>{const X=c.wd(c.Mc[0]),Z=c.wd(c.Mc[2]),o=c.we(c.cb),k=c.k;return q=>{const d=sub(q,o),u=dot(d,X),v=dot(d,Z),l=Math.hypot(u/(a*k),v/(b*k));if(l<1){const f=1/Math.max(.2,l)-1;for(let j=0;j<3;j++)q[j]+=(X[j]*u+Z[j]*v)*f}}};   // haelt einen Punkt rundum ausserhalb vom Rumpf, die Richtung bleibt
 const tot=(c,x,y,z,r)=>{G(.15);kug(x,y,z,r*.9,r,r*.92,c,{n:7,m:4});kug(x+r*.35,y-r*.8,z,r*.6,r*.45,r*.62,c,{n:5,m:2,e:.7});G(0);for(const s of[-1,1])kug(x+r*.72,y-.05*r,z+s*r*.38,r*.28,r*.32,r*.26,'#120c0c',{n:4,m:2})};   // kleiner Schaedel als Schmuck, schaut nach vorn

 // ============================================================ 1 BRAKK: Grubenboss. Breit wie hoch, Glatze und Riesenbart, Felsschulter links, gesprengte Ketten, Steinhammer
 D[1]={hh:11.4,ta:2.6,ha:12.6,kh:13,sh:[8.8,10.8],bm:6,oa:8.6,ua:8.8,hw:4.7,os:5.4,us:5.6,kn:2.6,ro:7.4,kl:27,wirf:27,takt:2.1,zwei:-8,art:landet(15),
  zier:{kr:[9.9,5.9,5.8],au:[6.2,6,2.8],fl:[-.5,11],ho:[0,8.4,5.2],st:[-4,5.8],pe:[9.6,8.4,11,-.6],rue:[-8,7,4]},
  zusatz(c){for(const[w,b,i]of[[c.wr,ZUS,0],[c.wl,ZUS+2,1]])pendel(c,'ke'+i,c.we(add(w,[-.5,-1.6,0])),b,2,3.4,{d:.93});pendel(c,'bt',c.we(add(c.ko,ap(c.Mk,[6.6,-.9,0]))),ZUS+4,2,4.2,{d:.86,weg:c.lieg?null:rund(c,10.4,11.6)})}};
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
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f),h=cos(f*2);Z=beine(I,S.ph,7.4,3.8,5.6,w);return plus(Z,{H:[.8,-.9+.6*h,1.1*d],y:[-.14*c,.08,.06*d],c:[.2*c,.05,-.09*d],n:[0,-.06,.03*d],R:[0,.3*h,0],L:[4*c,1-1.1*c,-.6],s:[.015*h,0,0]})}
   if(art==='steh'){const b=sin(w.tk*.045);Z=plus(I,{H:[0,.4*b,0],c:[0,.035*b,0],R:[0,.5*b,0],L:[0,.7*b,-.3*b],s:[.014*b,0,0],n:[.14*sin(w.tk*.013),0,0]});const i=S.idle%440-250;if(i>0&&i<96){const u=weich(klemm(Math.min(i/14,(96-i)/18),0,1)),B=BR.slice(),h=Math.max(0,sin(i*.42));B[O.L]+=5*h;B[O.L+2]-=6*h;B[O.s]+=.03*(1-h);Z=mi(Z,B,u)}return Z}   // trommelt sich auf die Brust
   if(art==='light'){const L=S.nr%2?[HO,NI]:[H2,N2];Z=spur([[0,S.von||I],[q.s-1.5,L[0],auf],[q.s+.4,L[1],ab],[q.s+3,plus(L[1],{H:[0,.9,0],s:[.05,0,0]}),auf],[q.s+6,L[1]],[e,mi(L[1],I,.35)]],k);return w.v>.6?beine(Z,S.ph,6,3.4,5.8,w):Z}
   if(art==='special'){Z=spur([[0,S.von||I],[3,TI,auf],[q.s-2,plus(HO,{s:[.06,0,7]}),auf],[q.s+.3,LA,ab],[q.s+5,LA],[e,mi(LA,I,.4)]],k);return Z}
   if(art==='ult')return spur([[0,S.von||I],[q.s,TI,auf],[e,TI]],k);
   if(art==='sprung')return spur([[0,TI],[4,FL,auf],[19,plus(FL,{c:[0,-.1,0]})],[27,FS],[32,LA,ab]],k*32/44);
   if(art==='landung')return spur([[0,LA],[3,plus(LA,{s:[-.06,0,0]})],[9,LA],[15,mi(LA,I,.5)]],w.tk-S.lT);
   if(art==='dash'||art==='sturm'){const r=p.dashD<0;Z=beine(DA,k*.09,8,4.6,5.8,{v:1,vf:r?-1:1,vs:0});Z[O.H+1]+=1.2*Math.abs(sin(k*.56));return Z}
   if(art==='hit')return spur([[0,TR,auf],[4,TR],[11,I]],k);
   if(art==='ko')return spur([[0,S.von||TR],[5,K0,auf],[12,plus(K0,{n:[-.4,.1,-.4],y:[0,-.1,.12]})],[19,K1,ab],[24,K2,ab],[29,plus(K3,{s:[.06,-.06,3]}),auf],[34,K3,ab]],w.tk-S.ko);   // steht erst noch, dann faellt er wie ein Baum
   if(art==='sieg'){const t=w.tk-S.t0,f=Math.max(0,sin(t*.21));Z=spur([[0,I],[8,S1,auf],[18,S2,auf]],t);return t>18?plus(Z,{H:[0,-1.6*f,0],R:[0,-2*f,0],L:[0,-2*f,0],s:[-.03*f,0,0]}):Z}
   if(art==='verloren')return plus(spur([[0,I],[9,m({H:[-2,-3,0],n:[0,.4,0]})],[18,VE,ab]],w.tk-S.t0),{c:[0,.03*sin(w.tk*.05),0]});
   return I}}
 FIG[1]=W.inTeilen(function*(C){const eis=Q.mixh(C.col,'#9aa0a8',.42),hell=Q.sd('#8f949c',.16),dun='#3b3d44',haut=Q.mixh(C.skin||'#b88a6a','#d8925a',.3),led='#5c3a22',led2='#3c2616',fels=Q.mixh('#77716a',C.col,.35),fels2=Q.sd('#77716a',.2),glut=C.wg||C.acc,g0=farb(Q.col(glut),1.25),kup=C.acc;
  // Huefte: breiter Gurt mit Schnalle, Lederschurz
  yield;K(HIP);G(0);dreh([[-4.4,5.6,7.4],[-1,7,8.8],[3,7.4,9.2]],{c:led2,e:.9,n:13});dreh([[-.6,7.4,9.3],[2.6,7.7,9.5]],{c:led,e:.9,n:13,auf:1});G(1);kug(7.4,1,0,1.3,2.5,2.9,hell,{e:.6,n:8,m:4});G(2);kug(8.2,1,0,.8,1.2,1.4,g0,{n:6,m:4});
  yield;G(0);for(const[b,y0,y1,a,d]of[[TAB,.4,-6,3.6,3.2],[TAB+1,.2,-3.6,3.2,2.2]]){K(b);kug(0,(y0+y1)/2,0,.8,(y0-y1)/2+.6,(a+d)/2,led,{e:.5,n:8,m:4})}
  // Rumpf: Fass aus Muskeln, Eisenplatte vorn, Ledergurte quer, Felsbuckel im Ruecken
  yield;K(CH);G(0);dreh([[-1.6,6.6,8.6],[2,7.8,9.6],[6,8.6,11],[9,7.8,10.6],[11.4,5,7]],{c:haut,n:15,e:.92});
  yield;G(.7);dreh([[1.4,8.5,10.2],[5,9.3,11.3],[8.8,8.6,10.8],[9.8,7.6,9.6]],{c:eis,n:9,a0:-.95,a1:.95,e:.9});G(1);for(const a of[-.75,-.25,.25,.75])for(const y of[2.6,8.2])kug(cos(a)*(y<5?8.9:8.9),y,sin(a)*(y<5?10.8:11.2),.7,.7,.7,hell,{n:5,m:3});G(2);kug(9.5,5.6,0,.7,2,2,g0,{n:8,m:4});
  yield;G(0);dreh([[-.6,7.4,9.4],[1.2,8,9.9]],{c:led,n:13,auf:1,e:.92});
  yield;G(0);for(const[x,y,z,r,c]of[[-6.4,8.4,-3,4.4,fels],[-7,5,2.6,3.7,fels2],[-6,10.4,3,3.1,fels]])kug(x,y,z,r,r*.85,r,c,{n:6,m:4,e:.8});
  // Arme: rechts Eisen mit Dorn, links ein ganzer Felsbrocken
  yield;for(const[a,f,h,sg]of AR){K(a);G(0);dreh([[-1.4,3.6],[2.4,4.9],[6,4.4],[8.4,3.4]],{c:haut,n:9});
   yield;if(sg>0){G(.9);kug(.2,-.6,0,5.9,4.9,5.9,eis,{n:11,m:6});G(1);dreh([[.9,5.9,5.9],[2.3,6,6]],{c:kup,n:11,auf:1})}
   else{G(0);kug(0,-1.2,0,7.6,6.4,7.4,fels,{n:7,m:5,e:.85});kug(1.8,-5,-2.4,4,3.4,3.8,fels2,{n:6,m:4,e:.85});kug(-3.4,-3.8,3,3.4,3,3.2,fels,{n:6,m:4,e:.8});G(2);for(const[q,t]of[[[6.4,-3.4,-3.6],[7.4,.6,-1]],[[7.4,.6,-1],[5.6,3.2,2.6]],[[2,-6.4,4.4],[5,-3.2,5.2]]])rohr([q,t],[.55,.4],g0,4)}
   yield;K(f);G(0);dreh([[-.8,3.5],[2.6,4.7],[6.4,4],[8,3.4]],{c:haut,n:9});G(1);dreh([[4.6,4.9],[5.4,5.3],[8.2,5.1],[8.8,4.5]],{c:dun,n:10});dreh([[6,5.5],[7.4,5.5]],{c:hell,n:10,auf:1});
   yield;K(h);G(0);kug(0,0,0,4.9,4.5,4.7,haut,{n:9,m:5,e:.75})}
  // Gesprengte Ketten an beiden Handgelenken
  yield;G(1);for(const b of[ZUS,ZUS+1,ZUS+2,ZUS+3]){K(b);const q=b%2?0:1,P=[];for(let i=0;i<=6;i++){const t=i/6*TAU;P.push([q?cos(t)*1.5:0,1.9+sin(t)*2.3,q?0:cos(t)*1.5])}rohr(P,.62,b%2?hell:'#6c7078',4)}
  // Beine: kurz und dick, Eisenschienen
  yield;for(const[t,s,f]of BE){K(t);G(0);dreh([[-1.6,5],[2,5.3],[6,4.4]],{c:C.leg,n:9});K(s);G(.9);kug(1.4,.2,0,3.8,3.2,4,eis,{n:8,m:4});G(0);dreh([[.4,4.1],[3,4.5],[6,3.9]],{c:led,n:9});G(.8);dreh([[1.6,4.9],[5.4,4.6]],{c:eis,n:7,a0:-1.1,a1:1.1});stiefel(f,1.28,led2,dun)}
  // Kopf: Grubenboss. Glatze, Narbe, schwere Brauen, Goldringe in den Ohren, Schutzbrille auf der Stirn
  yield;{const{kopf,blick,band,fleck}=W,E={x:.2,y:5.6,z:0,rx:6.1,ry:6.2,rz:6},bart='#2b1d1a',bart2='#4a322a',gold='#d99a3a',tief=ton(haut,.72),narbe=ton(haut,1.5),S2=[-1,1];
   yield;K(HD);G(0);kopf(E,haut,{kinn:[2.4,3.6],nase:1.35,wange:ton(haut,.66)});kug(6.5,4.3,.4,1.5,1.2,1.7,ton(haut,.9),{n:7,m:4});dreh([[10.2,4.9,4.7],[11.4,2.8,2.8],[12,.4,.4]],{c:ton(haut,1.12),n:12});
   yield;for(const s of S2){G(0);kug(-.6,5.4,s*6.1,1.2,2,.8,haut,{n:7,m:4});G(1);rohr([0,1,2,3,4].map(i=>[-.4+cos(i*1.4)*1.2,3+sin(i*1.4)*1.2,s*6.6]),.35,gold,4);blick(E,s,{z:2.6,y:6,w:1.2,h:.72,iris:farb(Q.col(C.wg||'#ffc04a'),1.2),schraeg:.3,lid:'#6a3820',hoehle:tief})}
   yield;G(0);kug(5.1,8.1,0,1.6,1.05,4.6,ton(haut,.9),{n:9,m:4,e:.8});for(const s of S2)W.brau(s,()=>rohr([[6.7,7.9,s*.9],[6.3,8.6,s*2.8],[4.8,8,s*4.8]],[.8,.95,.2],bart,5));
   yield;band(E,[[-4.4,10.4],[-3.6,7.8],[-3.2,4.4]],[[-3.7,10.4],[-2.9,7.8],[-2.6,4.4]],.7,narbe);for(const y of[9.6,7,5.4])band(E,[[-4.6,y+.4],[-2.4,y]],[[-4.6,y],[-2.4,y-.4]],.75,narbe);
   yield;if(C.mark!=='crown'&&C.mark!=='flames'){G(0);dreh([[8.8,6,5.9],[10,5.6,5.5]],{c:led2,n:14,auf:1});for(const s of S2)orte([5,9.9,s*2.3],XY,()=>{G(1);dreh([[-.6,2,2],[1.5,2,2]],{c:gold,n:9});dreh([[1.4,1.5,1.5],[1.8,1.2,1.2]],{c:C.wg||'#7fd0ff',n:9})})}
   // Bart: oben fest am Kinn, darunter drei Zoepfe mit Goldringen an zwei Gliedern (ZUS+4, ZUS+5), die schwingen. In den Gliedern zeigt y nach unten
   yield;G(0);dreh([[-1.6,3,4.4,3.4],[.4,4.9,5.9,1.6],[2.6,5.6,6.2,.8],[4,5.4,6,.4]],{c:bart,n:11,a0:-1.5,a1:1.5,auf:1});kug(5.2,1.2,0,2.6,2.2,4.5,bart,{n:9,m:4});for(const s of S2)rohr([[6.9,3.2,s*.4],[6.8,2.6,s*2.4],[5.6,.6,s*4.6],[5.8,-1.8,s*5.2]],[1.2,1.35,1.1,.2],bart2,6);
   yield;for(const[z,l]of[[-3.1,0],[0,1],[3.1,0]]){K(ZUS+4);G(0);kug(0,.2,z,1.9,1.6,1.9,bart2,{n:7,m:4});kug(0,2.8,z*1.04,1.8,1.6,1.8,bart,{n:7,m:4});K(ZUS+5);if(l){kug(0,.8,0,1.7,1.5,1.7,bart2,{n:7,m:4});kug(0,3,0,1.5,1.4,1.5,bart,{n:7,m:4})}else kug(0,.7,z*1.06,1.6,1.4,1.6,bart2,{n:7,m:4});const y=l?4:1.7;G(1);dreh([[y,1.7,1.7,0,z*1.08],[y+1.3,1.7,1.7,0,z*1.08]],{c:gold,n:8});G(0);dreh([[y+1.2,1.2,1.2,0,z*1.08],[y+4,.1,.1,0,z*1.08]],{c:bart,n:6})}}
  // Steinhammer: Felsblock in Eisenbaendern, Glutrunen
  yield;K(WPN);G(0);dreh([[-13.4,1.6],[19,1.75]],{c:led,n:7});for(const y of[-11,-8.4,-1.6,1])dreh([[y,2.15],[y+1.2,2.15]],{c:led2,n:7});G(1);kug(0,-14.4,0,2.4,2,2.4,hell,{n:8,m:4});
  yield;const st=C.wg?Q.mixh('#86817a',C.wg,.16):'#86817a';G(.1);kug(0,25.4,0,9.6,7.2,6.8,st,{e:.34,n:12,m:6});G(.3);for(const s of[-1,1])orte([s*7.2,25.4,0],XY,()=>dreh([[-1.7,7.9,7.5],[1.7,7.9,7.5]],{c:'#5a5e68',n:12,e:.4}));G(.6);orte([0,25.4,0],XY,()=>dreh([[-1.5,7.6,7.2],[1.5,7.6,7.2]],{c:kup,n:12,e:.4,auf:1}));dreh([[32.4,2.6],[33.6,2.2],[37.6,.1]],{c:hell,n:6});
  yield;G(2);for(const s of[-1,1])for(const x of[-3.9,3.9])rohr([[x-1.2,22.6,s*7],[x+.7,25,s*7.2],[x-.7,26,s*7.2],[x+1.2,28.6,s*7]],.62,g0,4)});
 W.neu(1);
 // ============================================================ 2 VORGATH: Minotaurus. Stierkopf mit Riesenhoernern und Nasenring, Maehne, breite Brust, Hufe, Doppelaxt
 D[2]={kk:.95,hh:13.4,ta:2.6,ha:12.8,kh:17,busch:[[-3,12,0],[-8.4,12.4,0],[-12.6,8,0],[-14.4,1.6,0]],sh:[9.6,9.4],bm:6.4,oa:7.8,ua:8.2,hw:3.6,os:6.8,us:6.9,kn:2.4,ro:5.2,kl:31,wirf:30,takt:2.15,zwei:-9.5,
  tuch:{x:-5.2,y:10.8,b:7,w:.7,l:3.9,d:5.6},zier:{kr:[11.6,5.6,5.2],hs:22,au:[5,7.2,3.1],fl:[-1,12.4],ho:[-2.6,11,3],st:[-3.8,5],pe:0,rue:[-6,8,3]},
  art:(p,art,S)=>{if(p.down||p.act==='ko')return;if(p.spin>0)return'wirbel';return D[2].lt(p,art,S)},lt:landet(12)};
 {const m=satz({H:[.4,-1.4,0],y:[-.34,.08,0],c:[-.2,.02,0],n:[0,.02,0],R:[7.4,-3.4,8.6],L:[6,-8,-3],W:[.1,.8,.6],E:[.95,0,-.3],N:[.4,.1,-1],A:[-5.4,0,5.6,.05],B:[5,0,-4.8,0],s:[1,0,0]}),I=m({}),
   BR=m({H:[.6,-2.6,0],y:[0,-.04,0],c:[0,-.34,0],n:[0,-.42,0],R:[1,-2,16],L:[1,-2,-16.4],W:[.25,.45,.8],E:[1,0,0],A:[-2,0,7.4,0],B:[2,0,-7.4,0],s:[1.03,0,0]}),
   C1=m({H:[-1.4,-3.4,1],y:[-1.05,.14,.05],c:[-.85,.08,.1],n:[.6,0,0],R:[3,-1,11],L:[4,-4,4],W:[-.55,.3,.78],E:[.6,0,.8],A:[-7,0,6,0],B:[5,0,-5.4,0],s:[.9,0,0]}),
   C2=m({H:[-1.4,-2.4,-1],y:[.95,.1,-.05],c:[.95,.04,-.1],n:[-.6,0,0],R:[4,3,-8],L:[5,1,-12],W:[-.5,.5,-.7],E:[.6,0,-.8],A:[5,0,6,0],B:[-6,0,-5.4,0],s:[.94,0,0]}),
   SW=m({H:[0,-3.6,0],y:[0,.1,0],c:[0,.12,-.1],n:[0,0,0],R:[12.6,-.6,3],L:[6,-1,-4],W:[.94,-.06,.34],E:[0,0,-1],A:[-5,0,6.4,0],B:[5,0,-6.4,0],s:[1.03,0,0]}),
   ENDE=m({H:[2.4,-3.4,0],y:[-.5,.3,0],c:[-.2,.24,0],n:[0,-.1,0],R:[6,-5,10],W:[.1,.16,.98],E:[.95,0,-.1],A:[-7,0,6,.3],B:[7,0,-5,0],s:[.95,0,0]}),
   TI=m({H:[-2.6,-6,0],y:[-.3,.5,0],c:[-.1,.3,0],n:[0,-.45,0],R:[-2,-5,11],W:[-.82,-.1,.55],E:[0,-1,0],A:[-7,0,6,.4],B:[4,0,-6,0],s:[.8,0,0]}),
   FL=m({H:[0,2,0],y:[-.1,-.35,0],c:[0,-.4,0],n:[0,.25,0],R:[-1,14.6,2.4],W:[-.8,.55,0],E:[.5,.8,0],A:[-6,3,5,1],B:[3,7.4,-5,.4],s:[1.1,0,0]}),
   FS=m({H:[0,1,0],y:[0,.42,0],c:[0,.35,0],n:[0,-.3,0],R:[9,9,2],W:[.4,.9,0],E:[.9,-.4,0],A:[-5,4,5,1],B:[3,5,-5,.4],s:[1.06,0,0]}),
   LA=m({H:[4,-6.2,0],y:[0,.5,0],c:[0,.42,0],n:[0,-.5,0],R:[12.4,-1.6,1.4],W:[.8,.6,0],E:[.6,-.8,0],A:[-8,0,6.4,.7],B:[7,0,-6.4,0],s:[.8,0,0]}),
   DA=m({H:[3.4,-5,0],y:[-.3,.95,0],c:[-.25,.3,0],n:[0,-.85,0],R:[-7,2,11.6],L:[12,4.6,-6],W:[-.5,-.7,.5],E:[0,-1,0],s:[.94,0,0]}),
   TR=m({H:[-2.6,-2.4,0],y:[.5,-.16,-.1],c:[.5,-.24,-.12],n:[-.5,-.3,-.2],R:[6,-2,12],L:[-3,-4,-13],W:[-.2,.5,.85],A:[-6,0,6,.2],B:[2,0,-5.4,-.3],s:[.93,0,0]}),
   K0=m({H:[-2,-.6,0],y:[0,-.3,0],c:[0,-.45,.05],n:[0,-.5,0],R:[-1,1,16],L:[-1,1,-16],W:[.2,.5,.8],A:[-3,0,6,0],B:[3,0,-6,0],s:[1.06,0,0]}),
   K1=m({H:[1,-8.8,0],y:[0,.06,0],c:[0,-.1,.04],n:[.2,.2,.1],R:[1,-8,12],L:[1,-8,-12],W:[.2,.4,.9],A:[-7,1,6,1.2],B:[-7,1,-6,1.2],s:[.95,0,0]}),
   K2=m({H:[2,-1,0],y:[0,.02,.04],c:[0,-.06,0],n:[.5,-.5,0],R:[6,7,12],L:[-1,-4,-14],W:[.2,.4,.9],A:[0,0,6,1],B:[0,0,-6.4,1.1],s:[.9,-1.54,9]}),
   S1=m({H:[0,-3,0],y:[0,.2,0],c:[0,.1,0],n:[0,-.2,0],R:[9,2,8],L:[6,-6,-11],W:[.5,.4,.7],A:[-2,0,7,0],B:[2,0,-7,0],s:[.9,0,0]}),S2=m({H:[0,.4,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.5,0],R:[1.4,19.4,5],L:[7,-1,-11],W:[0,.1,1],E:[1,0,0],A:[-2,0,7,0],B:[2,0,-7,0],s:[1.05,0,0]}),
   VE=m({H:[-1,-7.2,0],y:[.1,.5,0],c:[.1,.3,0],n:[0,.35,0],R:[6,-4,9.4],L:[11,-1,-6],W:[.5,-.2,.9],E:[0,-1,0],A:[-7,0,5.6,1.1],B:[6,0,-5.6,0]}),VF=plus(VE,{L:[1,-9,0],c:[-.1,.1,0],H:[0,-.4,0]});
  BEW[2]=(art,p,S,w)=>{const k=p.at,q=p.mv||{s:6,a:4,r:11},e=q.s+q.a+q.r;let Z;ent(S);S.frei=art==='steh'&&S.ruf||art==='lauf'||art==='dash'||art==='ult'||art==='hit'||art==='sieg'||art==='verloren'?1:0;S.vorn=1;S.auf=33;
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f),h=cos(f*2);Z=beine(I,S.ph,9.2,4.8,4.6,w);return plus(Z,{H:[2,.2+.8*h,.6*d],y:[-.1-.18*c,.18,.04*d],c:[.23*c,.1,-.05*d],n:[0,-.18,0],R:[-14-1*c,-3.4,3],L:[1+4.8*c,5.2-1.3*c,-7.6],W:[-.75,-1.02,.1],s:[.015*h,0,0]})}   // vorgebeugt, die Axt schleift hinterher
   if(art==='steh'){const b=sin(w.tk*.075),d=sin(w.tk*.0375);Z=plus(I,{H:[.7*d,.7*b,1.1*d],c:[.05*d,.05*b,0],R:[0,.8*b,0],W:[.06*b,0,.05*d],s:[.022*b,0,0],n:[.2*d,0,0]});const i=S.idle%400-210;S.ruf=0;if(i>0&&i<100){const u=weich(klemm(Math.min(i/12,(100-i)/18),0,1)),B=BR.slice();S.ruf=1;B[O.n]=.35*sin(i*.5)*klemm(i/20-.6,0,1);B[O.H+1]+=.4*sin(i*1.9);B[O.L+1]+=.6*sin(i*1.7);Z=mi(Z,B,u)}return Z}   // reckt die Brust und bruellt
   if(art==='light'){const r=S.nr%2,A=r?C1:C2,g=r?1:-1,y0=A[O.y],u=k<q.s-1?0:klemm((k-q.s+1)/7,0,1),dr=y0+g*(TAU+(r?.6:.5))*(1-(1-u)*(1-u));if(k<q.s-1)return spur([[0,S.von||I],[q.s-1,A,auf]],k);
     Z=spur([[q.s-1,A],[q.s+.6,SW,ab],[q.s+5,SW],[e,mi(ENDE,I,.4)]],k).slice();Z[O.y]=u<1?dr:y0+g*(TAU+(r?.6:.5));if(u>=1)Z[O.y]=mix(Z[O.y],g*TAU+I[O.y],weich(klemm((k-q.s-6)/(e-q.s-6),0,1)));Z[O.c+2]*=g;if(!r)Z[O.E+2]=1;const s=u*TAU;Z[O.A]=-5*cos(s);Z[O.A+1]=Math.max(0,sin(s))*3;Z[O.B]=5*cos(s);Z[O.B+1]=Math.max(0,-sin(s))*3;Z[O.H+1]+=1.4*sin(u*3.14);return Z}   // ganze Drehung, die Axt trifft rundum
   if(art==='special')return spur([[0,S.von||I],[3,TI,auf],[e,TI]],k);
   if(art==='sprung')return spur([[0,TI],[4,FL,auf],[14,plus(FL,{c:[0,-.12,0]})],[19,FS],[22,LA,ab]],k*22/AH.SPR[2]);
   if(art==='landung')return spur([[0,LA],[4,plus(LA,{s:[-.05,0,0]})],[12,mi(LA,I,.5)]],w.tk-S.lT);
   if(art==='wirbel'){const t=w.tk-S.t0,a=t*.44;Z=mi(LA,SW,auf(klemm(t/6,0,1))).slice();Z[O.y]=a%TAU;Z[O.y+1]=-.16;Z[O.y+2]=.1;Z[O.c+1]=-.1;Z[O.R]=13.4;Z[O.W+1]=.02+.1*sin(t*.19);Z[O.H+1]=-2.6+.9*sin(a*2);const u=a*1;Z[O.A]=-4.6*cos(u);Z[O.A+1]=Math.max(0,sin(u))*4;Z[O.B]=4.6*cos(u);Z[O.B+1]=Math.max(0,-sin(u))*4;Z[O.n]=0;return Z}
   if(art==='ult')return spur([[0,S.von||I],[q.s-3,plus(TI,{L:[2,2,-4]}),auf],[q.s+1,BR,ab],[q.s+5,plus(BR,{c:[0,-.12,0],n:[0,-.15,0],s:[.06,0,0]})],[e,mi(BR,I,.4)]],k);
   if(art==='dash'||art==='sturm'){const r=p.dashD<0,u=k*.1;Z=beine(DA,u,10,5,4.6,{v:1,vf:r?-1:1,vs:0});const g=sin(u*TAU);Z[O.H+1]+=2*Math.abs(g);Z[O.L]+=4*g;Z[O.L+1]-=2*g;Z[O.y+1]+=.12*g;if(r){Z[O.y+1]=-.1;Z[O.n+1]=.1}return Z}   // rennt wie ein Tier
   if(art==='hit')return spur([[0,TR,auf],[4,TR],[11,I]],k);
   if(art==='ko')return spur([[0,S.von||TR],[6,K0,auf],[13,K1,ab],[20,plus(K1,{c:[0,.3,0],n:[0,.2,0]})],[31,K2,ab],[36,plus(K2,{s:[.05,0,1.4]}),auf],[40,K2,ab]],w.tk-S.ko);   // erst auf die Knie, dann aufs Gesicht
   if(art==='sieg'){const t=w.tk-S.t0,a=(t-10)*.3;Z=spur([[0,I],[9,S1,auf],[16,S2,auf]],t).slice();if(t>10){Z[O.W]=cos(a);Z[O.W+1]=.1;Z[O.W+2]=sin(a);Z[O.R]+=1.6*cos(a);Z[O.R+2]+=1.6*sin(a);Z[O.H+2]-=1.2*sin(a);Z[O.H]-=1.2*cos(a);Z[O.c+2]+=.06*sin(a);Z[O.L+1]+=1.4*sin(t*.3)}return Z}   // die Axt kreist ueber dem Kopf
   if(art==='verloren'){const t=w.tk-S.t0,u=(t-20)%34;Z=spur([[0,I],[16,VE,ab]],t);return t>20?mi(Z,VF,u<6?ab(u/6):1-weich(klemm((u-6)/20,0,1))):Z}   // schlaegt mit der Faust auf den Boden
   return I}}
 FIG[2]=W.inTeilen(function*(C){const fell='#7a4526',haut=ton(fell,1.7),haut2=ton(fell,1.3),hell=ton(fell,1.85),pelz='#4a3224',pelz2='#6d4c34',led='#3a2418',led2='#57371f',kn='#eee2c0',kn2='#c9b88e',eis='#565a66',stahl='#c9d2de',kf=C.acc,glut=C.wg||'#ff3a20',g0=farb(Q.col(glut),1.3),cape=C.cape||'#3b2a1e';
  // Huefte: Fellschurz, Guertel mit Schaedel, Stoffbahn in der Kriegsfarbe
  yield;K(HIP);G(0);dreh([[-3.6,4.6,5.8],[0,4.9,5.8],[3,4.7,5.5]],{c:led,n:9,e:.9});dreh([[-5.4,6.2,7.4],[-2.6,5.9,7],[.4,5,6]],{c:pelz2,n:9,auf:1,sh:[.7,1.1]});for(let i=0;i<9;i++){const a=.55+i/8*5.17;orte([cos(a)*5.9,-4.6,sin(a)*7],rot(-a,0,0),()=>dreh([[-3.2,.1,.1,.6],[-1,1.1,1.6,.2],[1,.9,1.3]],{c:i%2?pelz:pelz2,n:5,auf:1,sh:[.8,1.1]}))}
  yield;dreh([[-.4,5.4,6.4],[2.2,5.3,6.2]],{c:led2,n:10,auf:1});tot(kn,5.4,.9,0,2.3);
  yield;G(0);for(const[b,y0,y1,w0,w1]of[[TAB,.2,-6.2,2.6,2.9],[TAB+1,.2,-5.6,2.9,2.2]]){K(b);kug(0,(y0+y1)/2,0,.55,(y0-y1)/2+.5,(w0+w1)/2,kf,{e:.45,n:8,m:4,sh:[.75,1.05]})}
  // Brust: V-Form, Muskeln, Kriegsbemalung, Fellkragen
  yield;const RU=[[-1.2,4.4,5.3],[1.6,4.7,5.7],[4.6,5.9,7.7],[8,6.9,9.6],[10.4,6,9],[12.2,3.4,4.8]],rf=profil(RU);
  yield;K(CH);G(0);dreh(RU,{c:haut,n:12,e:.92});for(const s of[-1,1]){kug(4.3,8,s*3.7,3.2,2.5,3.8,hell,{n:8,m:4});for(const[y,r]of[[3.8,1.4],[1.2,1.3]])kug(4.5-(3.8-y)*.16,y,s*1.4,1.1,r*.95,1.5,hell,{n:6,m:3})}
  yield;const rb=y=>{const r=rf(y);return[r[0]+(y>5.6?1.15:.5),r[1]+.1]};for(const s of[-1,1]){streif(rb,[[9.6,s*.22,.5],[7.6,s*.42],[5.4,s*.6],[3.2,s*.72,.3]],.75,kf,.92,.35);streif(rb,[[9.2,s*.62,.5],[7.4,s*.8],[5.4,s*.96],[3.8,s*1.04,.3]],.75,kf,.92,.35)}
  yield;G(0);streif(y=>{const r=rb(y);return[r[0]+.5,r[1]+.4]},[[10.4,1.35],[8.6,.8],[6,.1],[3.6,-.55],[1.6,-1.2]],1,led,.92,.3);
  yield;for(let r=0;r<2;r++){const n=W.fein<1?7:r?7:10;for(let i=0;i<n;i++){const a=mix(1.05-r*.2,TAU-1.05+r*.2,i/(n-1)),c=cos(a),d=sin(a);orte([c*(5.8-r*1.6)-1.6,10.8+r*1.5,d*(9.4-r*3)],rot(-a,.55-r*.2,0),()=>dreh([[-4.2,.1,.1,1.6],[-1,1.8,2.7,.6],[1.8,1.2,1.9,-.3]],{c:(i+r)%2?pelz:pelz2,n:5,auf:1,sh:[.7,1.15]}))}}
  // Arme: dick, bemalt, Knochendornen rechts, Stachelschiene links
  yield;for(const[a,f,h,sg]of AR){K(a);G(0);kug(0,-.4,0,4.3,4,4.3,haut,{n:9,m:4});dreh([[.6,3.6],[3,4.1],[6.6,3.2],[8,2.9]],{c:haut,n:9});G(0);dreh([[3.6,4.3],[4.8,4.15]],{c:kf,n:10,auf:1});dreh([[5.6,3.95],[6.4,3.7]],{c:kf,n:10,auf:1});
   yield;if(sg<0){G(.15);kug(0,-2,0,5.4,3.6,5.4,kn,{n:9,m:4,e:.9});G(0);for(const z of[-2.4,2.4])kug(z,-1.6,-4.4,1.2,1.4,1.2,'#1a1210',{n:6,m:4});G(.2);for(const[x,z]of[[-3,-1],[0,-2.4],[3,-1]])rohr([[x,-4.4,z],[x*1.4,-8.4,z*1.7]],[1.5,.1],kn2,6)}
   yield;K(f);G(0);kug(0,.2,0,3.9,3.7,3.9,haut2,{n:8,m:4});dreh([[2.4,3.8],[3,4.1],[6.8,3.4]],{c:led2,n:8,auf:1});for(const y of[3,6])dreh([[y,4.25-(y-3)*.16],[y+.9,4.2-(y-3)*.16]],{c:led,n:10,auf:1});G(.2);for(const t of[0,2.1,4.2])rohr([[cos(t)*3.4,4.8,sin(t)*3.4],[cos(t)*6.2,4.2,sin(t)*6.2]],[1,.08],kn,5);
   yield;K(h);G(0);kug(0,0,0,3.9,3.6,3.8,haut,{n:9,m:5,e:.78})}
  // Beine: Lederhose, Fellstiefel
  yield;for(const[t,s,f]of BE){K(t);G(0);dreh([[-1.4,3.9],[2,4.4],[6.8,3.5]],{c:C.leg,n:10});K(s);G(0);kug(.5,-.2,0,3.2,2.8,3.2,led2,{n:8,m:4});dreh([[.2,3],[5,3.4]],{c:C.leg,n:6,auf:1});dreh([[1.4,4.9],[3.2,4.5],[7,3.6]],{c:pelz2,n:10,sh:[1.1,.8]});for(const y of[3.8,5.8])dreh([[y,4.5-(y-3.8)*.2],[y+.8,4.5-(y-3.8)*.2]],{c:led,n:9,auf:1});K(f);G(0);dreh([[2.6,3.4,3.4,0],[.6,3.6,3.5,.6]],{c:'#3a1e12',n:9});G(.25);for(const s of[-1,1])dreh([[-2.4,3.6,1.9,1.9,s*1.75],[.8,2.5,1.5,1,s*1.4]],{c:'#2a2220',n:8})}   // gespaltene Hufe
  // Kopf: Stier. Schnauze mit Nasenring, Glutaugen unter schweren Brauen, Ohren, geschnuerte Riesenhoerner, Stirnlocke und Maehne
  yield;{const f1='#6b3a20',f2='#8f5530',fd='#3a1e12',schw='#1a0f0c',gl=farb(Q.col(glut),1.5),S2=[-1,1];
   yield;K(HD);G(0);kug(-.4,6.4,0,5.6,5.8,5.4,f1,{n:12,m:7,e:.9});kug(-.6,11,0,4.6,2.4,4.6,fd,{n:9,m:4});
   yield;orte([2.6,4.2,0],rot(0,.24,0),()=>{orte([0,0,0],XY,()=>dreh([[0,3.9,4.5],[3.4,3.3,3.6],[6,2.9,3.3],[7.6,2.2,2.8],[8.2,.8,1.2]],{c:f2,n:11,e:.85}));kug(7,.2,0,1.9,2.2,3.1,'#c49a78',{n:9,m:5,e:.85});for(const s of S2)kug(8.5,.7,s*1.5,.6,.75,.8,schw,{n:6,m:3});
    G(1);rohr([0,1,2,3,4,5,6,7,8,9,10].map(i=>{const a=(-.5+i*.414)*.76;return[8.8+.5*sin(a),-.4-1.9*sin(a),cos(a)*1.9]}),.55,'#e0aa3c',6);G(0);dreh([[-3.3,2.2,2.6,4.6],[-2.2,2.8,2.9,4.4]],{c:schw,n:9})});
   yield;for(const s of S2){G(0);kug(3.9,7.3,s*3.2,1.1,1,1.6,schw,{n:7,m:4});G(2);orte([4.7,7.2,s*3.1],rot(0,0,s*-.35),()=>kug(0,0,0,.55,.55,1.05,gl,{n:7,m:3}));G(0);W.brau(s,()=>rohr([[5.4,7.6,s*1.2],[5,8.6,s*3],[3.2,9,s*5]],[1,1.25,.4],fd,6));
    yield;rohr([[-.6,7.6,s*5],[-1.2,7.2,s*8],[-.8,5.8,s*10.6]],[1.5,1.7,.1],f2,6);G(.3);rohr([[-.6,10,s*4],[-1,11,s*8.6],[1,12,s*12.6],[4,15.4,s*14.2],[7,19.6,s*12.4]],[2.9,2.8,2.2,1.4,.06],kn,9);G(0);for(const[y,z]of[[10.3,6],[11,8.8]])orte([-.8,y,s*z],[[1,0,0],[0,.2,s*.98],[0,-s*.98,.2]],()=>dreh([[-.6,3.1],[.6,3.05]],{c:'#7a5a38',n:9,auf:1}));
    yield;rohr([[4.6,5.8,s*4.2],[6.8,4.6,s*4],[8.6,3.6,s*3.5]],[.1,.5,.1],kf,4)}
   yield;for(const[z,l]of[[-1.8,4.2],[0,5.6],[1.8,4.2]])rohr([[2,12.4,z],[5,11.2,z],[6.2,11.4-l,z*.7]],[1.4,1.3,.06],fd,6);
   yield;W.strang(fd,'#8e2418',[2.6,4.6],v=>(.8+.5*sin(v*2.9))*(v>.93?.12:1),{welle:.16})}
  // Doppelaxt: zwei breite Mondklingen, Knochenschaedel in der Mitte, Runen
  yield;K(WPN);G(0);dreh([[-15,1.35],[30,1.5]],{c:led2,n:7});for(const y of[-12,-9.6,-7.2,-1.4,1])dreh([[y,1.9],[y+1.3,1.9]],{c:led,n:7,auf:1});G(.2);kug(0,-16.4,0,2.1,1.9,2.1,kn,{n:8,m:4});rohr([[0,30,0],[0,37.5,0]],[2,.08],kn2,6);
  yield;const bl=C.wg?Q.mixh('#6a7080',C.wg,.2):'#6a7080';for(const s of[-1,1]){const L=[],n=W.fein<1?6:8;for(let i=0;i<=n;i++){const t=i/n*2-1,a=Math.abs(t);L.push([s*(1+8*Math.pow(a,2.2)),24+t*(4.6+7*a),s*(12.4-4*t*t),24+t*12,1.6*(1-.75*a*a)])}G(.8);klinge(L,bl,stahl,.66);G(2);for(const z of[-1,1])rohr([[s*4.4,20,z*1.15],[s*5.8,24,z*1.25],[s*4.4,28,z*1.15]],[.3,.8,.3],g0,4)}
  yield;G(.7);dreh([[18.6,2.5],[29.4,2.5]],{c:eis,n:8});for(const s of[-1,1])orte([0,24,s*2.2],[[0,0,s],[0,1,0],[-s,0,0]],()=>tot(kn,0,0,0,2.6));
  yield;W.umhang(cape,Q.sd(cape,-.4),C.cape?kf:pelz2)});
 W.neu(2);
 // ============================================================ 3 KAEL: Ronin. Schmal, tief geduckt, weisser Haarschweif, rote Daemonen-Halbmaske, zwei Krisdolche, lange Schalenden
 D[3]={kk:.95,bl:1.1,hh:13.2,ta:2.4,ha:10.6,kh:17,busch:[[-3.4,12.8,0],[-8.4,13.6,0],[-11.6,8,0],[-12.4,.6,0]],sh:[8.6,6.3],bm:5,oa:6.6,ua:6.9,hw:2.8,os:6.6,us:6.8,kn:2,ro:3.6,kl:19,wirf:17,takt:2.7,
  zier:{kr:[10.6,5.8,5.4],hs:22,au:[5.9,6.1,2.4],fl:[-1.2,12.4],ho:[-.4,10,3.8],st:[-2.6,3.6],pe:[9.4,5,7.2,-.6],rue:[-4,7,2]},art:landet(9),
  zusatz(c){const{S,setz,wr,wl,Yw,Xw,Zs,Mc,lieg}=c,wi=c.v*.12,g={g:.2-.08*klemm(c.v,0,1),d:.9,h:.7+wi*8,w:.08,weg:lieg?null:vorn(c,7.4,-1)},n=c.we(add(c.cb,ap(Mc,[-4.6,10,-1.8]))),m=c.we(add(c.cb,ap(Mc,[-4.6,9.8,1.4])));pendel(c,'sa',n,ZUS,3,7.8,g);pendel(c,'sb',m,ZUS+3,2,8,Object.assign({},g,{w:-.09}));
   const dreh2=(X,Y,f)=>[add(mul(X,cos(f)),mul(Y,sin(f))),sub(mul(Y,cos(f)),mul(X,sin(f)))],setzW=(b,X,Y,o,u)=>{if(u>0&&u<1){const f=u*TAU*2,q=dreh2(X,Y,f);X=q[0];Y=q[1];o=add(o,[0,sin(u*3.1416)*15,0])}setz(b,[X,Y,crs(X,Y)],o)};
   if(!lieg&&S.wurf>0)setzW(WPN,Xw,Yw,wr,S.wurf);const Yl=Zs,Xl=quer(ap(Mc,[-.3,-1,0]),Yl);if(c.art==='ko'&&c.tk-S.ko>8){const u=klemm((c.tk-S.ko-8)/14,0,1);if(!S.li||S.li.t!==S.ko)S.li={t:S.ko,o:wl};const q=S.li.o;setz(ZUS+5,[[0,0,-1],[cos(u*9),sin(u*9)*(1-u),0],[0,1,0]].map(nrm),[q[0]+9*u,mix(q[1],.8,ab(u))+sin(u*3.14)*7,q[2]-11*u])}else setzW(ZUS+5,Xl,Yl,wl,S.wurl||0)}};
 {const m=satz({H:[.4,-4.2,0],y:[-.5,.3,0],c:[-.2,.16,0],n:[0,-.16,0],R:[-1,1.4,10.4],L:[9.6,-2.6,-3.4],W:[-.35,-.55,.8],E:[-.6,.6,.2],N:[.1,.3,1],A:[-7.6,0,4.8,.25],B:[5.8,0,-4.2,0],s:[1,0,0]}),I=m({}),
   PO=m({H:[0,-1.2,0],y:[-.3,.02,0],c:[-.1,0,0],n:[.1,.12,0],R:[6.4,-3,7],L:[3,-5.6,-6],W:[.6,.8,.2],E:[1,-.5,0],N:[.3,-.9,-.3],A:[-2,0,4,0],B:[2.4,0,-3.6,0]}),
   A0=m({H:[-2,-4.4,0],y:[-.8,.2,0],c:[-.6,.1,0],n:[0,-.1,0],R:[-3,5,9],L:[7,-1,-5],W:[-.5,.75,.4],E:[.7,.6,0],A:[-8,0,5,.3],B:[4,0,-4.4,0],s:[.94,0,0]}),
   A1=m({H:[5.4,-4.6,0],y:[.45,.36,0],c:[.55,.24,0],n:[0,-.14,0],R:[12.4,-1,-2.6],L:[-1,2,-10],W:[.82,-.1,-.56],E:[.3,0,-1],N:[-.6,.7,-.5],A:[-9,0,5,.6],B:[9.6,0,-4,0],s:[1.06,0,0]}),
   A2=m({H:[6.4,-4.8,0],y:[-.5,.38,0],c:[-.6,.26,0],n:[0,-.14,0],R:[0,-3,10.6],L:[12.6,-.6,2.6],W:[-.6,-.1,.8],E:[-.6,.5,0],N:[.84,-.1,.54],A:[9,0,4.6,0],B:[-9,0,-4.4,.6],s:[1.04,0,0]}),
   TI=m({H:[-2,-6,0],y:[0,.5,0],c:[0,.35,0],n:[0,-.5,0],R:[8,1.4,-3.4],L:[8.6,-.4,3.4],W:[.2,.7,-.68],E:[1,0,0],N:[.2,.7,.68],A:[-6,0,5,.3],B:[4,0,-4.6,0],s:[.84,0,0]}),
   F1=m({H:[4,1.4,0],y:[.6,.95,.2],c:[.5,.2,0],n:[-.3,-.7,0],R:[11,2,-1],L:[-7,0,-8],W:[.8,.1,-.6],E:[.4,0,-1],N:[-.8,-.1,-.5],A:[-11,5,3,1.2],B:[-5,7,-3.4,.9],s:[1.12,0,0]}),
   F2=m({H:[4,1.4,0],y:[-.6,.95,-.2],c:[-.5,.2,0],n:[.3,-.7,0],R:[-7,0,8],L:[11,2,1],W:[-.8,-.1,.5],E:[-.4,.6,0],N:[.8,.1,.6],A:[-5,7,3.4,.9],B:[-11,5,-3,1.2],s:[1.12,0,0]}),
   L1=m({H:[2,-7.6,0],y:[.3,.7,0],c:[.4,.35,0],n:[-.3,-.8,0],R:[2,-2,12],L:[9,-6,-5],W:[-.2,.5,.85],E:[.9,.3,0],N:[.5,-.6,-.6],A:[-9,0,5.4,1],B:[6,0,-4.6,0],s:[.86,0,0]}),
   DA=m({H:[1,-7,0],y:[-.5,-.12,.1],c:[-.3,.1,0],n:[.4,.1,0],R:[-8,0,7.4],L:[-4,-3,-9],W:[-.95,.1,.3],E:[0,1,0],N:[-.9,-.1,-.4],A:[-7,.6,4,.9],B:[12,.4,-2.4,-.5],s:[.9,0,0]}),
   TR=m({H:[-3.4,-3,0],y:[.1,.5,0],c:[.1,.5,.06],n:[0,.1,.1],R:[5,-5.6,-1],L:[3,-2,-9],W:[.3,-.3,-.9],E:[1,0,0],N:[-.4,-.3,-.85],A:[-4,0,4.4,0],B:[4,0,-4,-.2],s:[.94,0,0]}),
   K0=m({H:[-1,1.4,0],y:[1.6,-.2,.1],c:[.6,-.2,0],n:[0,-.4,.2],R:[2,4,12],L:[0,5,-12],W:[.2,.5,.8],N:[0,.4,-.9],A:[-1,1,3,0],B:[1,2,-3,0],s:[1.06,0,0]}),
   K1=m({H:[-1,-2,0],y:[4.6,.1,.1],c:[.4,.2,0],n:[.2,.3,0],R:[4,-2,8],L:[3,0,-10],A:[-2,0,4,0],B:[2,0,-3.4,0],s:[.94,.46,0]}),
   K2=m({H:[0,-2,0],y:[7.85,.25,0],c:[.1,.4,0],n:[.2,.3,0],R:[8,-2,4],L:[8,0,-4],W:[.5,.1,.8],N:[.8,.2,-.4],A:[5,1,5,.4],B:[7,1,-1,.3],s:[.94,1.5,4.4]}),
   VE=m({H:[-3,-8.6,0],y:[0,.34,0],c:[0,.5,0],n:[0,.5,0],R:[8,-6.6,4.6],L:[8,-6.8,-4.6],W:[.2,-.6,-.8],E:[1,0,0],N:[.2,-.6,.8],A:[4.6,0,3.6,0],B:[5.4,0,-3.4,0]});
  BEW[3]=(art,p,S,w)=>{const k=p.at,q=p.mv||{s:4,a:4,r:7},e=q.s+q.a+q.r;let Z;ent(S);S.auf=20;S.wurf=S.wurl=0;
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f),h=cos(f*2);Z=beine(I,S.ph,9.4,4.8,3,w);return plus(Z,{H:[2.8,1.7+.6*h,.3*d],y:[.42-.13*c,.26,.04*d],c:[.17+.16*c,.11,-.03*d],n:[0,-.26,0],R:[-9,-5.4+.4*c,-2.4],L:[-17.6,-3-.4*c,-5.4],W:[-.45,-.1,-.5],N:[-.95,-.95,-1.4]})}   // Arme nach hinten, Nase voraus
   if(art==='steh'){const b=sin(w.tk*.1),d=sin(w.tk*.041);Z=plus(I,{H:[1.2*d,.55*b,.8*d],y:[.12*d,0,0],R:[0,.5*b,0],L:[.5*d,-.4*b,0],n:[-.2*d+.3*Math.sign(sin(w.tk*.013))*weich(klemm(Math.abs(sin(w.tk*.013))*3-1.4,0,1)),0,0]});const i=S.idle%380-190;if(i>0&&i<104){const u=weich(klemm(Math.min(i/14,(104-i)/16),0,1)),v=((i-16)%24)/24;Z=mi(Z,PO,u);if(i>16&&i<88){S.wurf=v;Z[O.R+1]+=v<.16?2.4*sin(v/.16*3.14):v>.86?-1.4:0;Z[O.n+1]-=.25*sin(v*3.14)*u}}return Z}   // wirft den Dolch hoch und faengt ihn
   if(art==='light'){const r=S.nr%2;Z=spur([[0,S.von||I],[q.s-1,A0,auf],[q.s+.4,A1,ab],[q.s+3,plus(A1,{H:[.6,0,0]})],[q.s+5.6,mi(A1,A2,.25),auf],[q.s+7.4,A2,ab],[e,mi(A2,I,.35)]],k);return w.v>.8?beine(Z,S.ph,8,4,3.6,w):Z}
   if(art==='special'||art==='ult')return plus(spur([[0,S.von||I],[4,TI,auf],[e,TI]],k),{H:[0,0,k>4?.4*sin(k*2.2):0]});
   if(art==='sprung'){if(S.t0===w.tk&&S.zl!==w.tk){S.zl=w.tk;S.sz=(S.sz||0)+1}return S.sz%2?F1:F2}
   if(art==='landung')return spur([[0,L1],[5,L1],[9,mi(L1,I,.5)]],w.tk-S.lT);
   if(art==='dash'||art==='sturm'){const r=p.dashD<0;Z=plus(DA,{H:[0,.6*sin(k*.9),0]});if(r){const a=Z.slice();a[O.A]=10;a[O.B]=-8;a[O.y+1]=.5;return a}return Z}   // rutscht auf einem Bein
   if(art==='hit')return spur([[0,TR,auf],[4,TR],[10,I]],k);
   if(art==='ko')return spur([[0,S.von||TR],[6,K0],[13,K1],[20,K2,ab],[24,plus(K2,{s:[.06,-.05,1.4]}),auf],[28,K2,ab]],w.tk-S.ko);   // dreht sich einmal und faellt auf die Seite
   if(art==='sieg'){const t=w.tk-S.t0;Z=spur([[0,I],[10,plus(PO,{H:[0,1.4,0]}),auf]],t);if(t>12){S.wurf=((t-12)%30)/30;S.wurl=((t+3)%30)/30;Z=plus(Z,{R:[2,1.6*Math.max(0,cos(S.wurf*TAU)),0],L:[6,3.4+1.6*Math.max(0,cos(S.wurl*TAU)),0],N:[.4,1.8,.2],y:[.3,0,0],n:[.14*sin(t*.2),-.35,0],H:[0,.5*sin(t*.4),0]})}return Z}   // jongliert beide Dolche
   if(art==='verloren')return plus(spur([[0,I],[8,plus(PO,{n:[0,.4,0]})],[22,VE,weich]],w.tk-S.t0),{c:[0,.03*sin(w.tk*.06),0]});
   return I}}
 FIG[3]=W.inTeilen(function*(C){if(C.acc==='#7038b0')C=Object.assign({},C,{acc:'#b3202c'});   // Grundlook rot statt violett, die Entwicklungen behalten ihre Farbe
  yield;const tuch=ton(Q.mixh('#4a4460',C.acc,.22),1.15),tuch2=ton(Q.mixh('#8a84a4',C.acc,.4),1.1),nacht='#272236',kap=Q.mixh('#2f2948',C.acc,.1),led='#352c42',band='#7a7296',sch=ton(Q.mixh(C.acc,'#ffffff',.14),1.2),sch2=ton(sch,.62),glut=C.wg||'#c07bff',g0=farb(Q.col(glut),1.35),stahl='#cfd6e6',sil='#9aa0b4';
  // Huefte und Schoesse
  yield;K(HIP);G(0);dreh([[-3,3.9,4.5],[0,3.8,4.4],[2.8,3.4,4.1]],{c:nacht,n:9});dreh([[-.6,4.3,5],[1.8,4.2,4.9]],{c:led,n:10,auf:1});G(.9);kug(4.2,.6,0,.7,1.3,1.5,sil,{n:7,m:4});G(0);for(const s of[-1,1]){kug(1.4,-.8,s*4.6,1.7,1.9,1.2,led,{e:.6,n:7,m:4});orte([-.6,-1,s*3.9],rot(0,-.06,s*-.2),()=>dreh([[-9.4,1.5,.5,-1],[-4,2.6,.7],[1,2.4,.7]],{c:tuch,n:6,sh:[.7,1.1]}))}
  yield;for(const[b,y0,y1,w0,w1]of[[TAB,.4,-5.4,1.9,2],[TAB+1,.2,-5,2,.5]]){K(b);dreh([[y1,.4,w1],[y0,.45,w0]],{c:sch,n:6,sh:[.8,1.05]})}
  // Rumpf: eng, gekreuzte Gurte mit Wurfmessern, kurzer Schulterumhang
  yield;const RU=[[-1.2,3.2,3.9],[2,3.7,4.4],[6,4.5,5.5],[8.6,4.2,5.7],[10.4,2.8,3.8]],rf=profil(RU);K(CH);G(0);dreh(RU,{c:tuch,n:12,e:.95});for(const s of[-1,1])streif(rf,[[8.6,s*1.2],[6.6,s*.66],[4,s*.06],[1.6,-s*.6]],.75,s>0?band:led,.95,.35);
  yield;G(1);for(let i=0;i<3;i++)orte([4.6-i*.28,7.2-i*1.9,2.9-i*1.5],rot(-.4,-.1,-.65),()=>dreh([[-1.7,.1,.1],[-.4,.35,.75],[1,.25,.35],[1.6,.4,.5]],{c:stahl,n:4}));
  yield;G(0);{const n=W.fein<1?7:10;for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,c=cos(a),d=sin(a);orte([c*4.6-.5,8.8,d*6.2],rot(-a,.42,0),()=>dreh([[-4.2,.1,.1,1.6],[-1,.6,2.2,.6],[2.4,.5,1.5,-1]],{c:i%2?kap:ton(kap,1.35),n:5,sh:[.75,1.1]}))}}
  yield;G(0);dreh([[8.8,3.8,4.6,.2],[10.2,4.4,5,.3],[11.8,3.8,4.2,.4]],{c:sch,n:11,auf:1,sh:[.75,1.15]});dreh([[9,4.2,5,.2],[9.9,4.6,5.2,.2]],{c:sch2,n:11,auf:1});
  // Arme mit Wickeln
  yield;for(const[a,f,h]of AR){K(a);G(0);kug(0,-.1,0,2.9,2.8,2.9,kap,{n:8,m:4});dreh([[.4,2.4],[3,2.6],[6.8,2.2]],{c:tuch,n:8});dreh([[4.4,2.75],[5.4,2.65]],{c:sch,n:8,auf:1});
   yield;K(f);kug(0,0,0,2.3,2.2,2.3,tuch,{n:7,m:4});dreh([[.6,2.3],[3,2.7],[7,2.2]],{c:band,n:8});for(const y of[1.6,3.6,5.4])dreh([[y,2.9-(y-1.6)*.09],[y+.7,2.85-(y-1.6)*.09]],{c:led,n:8,auf:1});
   yield;K(h);kug(0,0,0,2.7,2.5,2.6,nacht,{n:8,m:4,e:.8})}
  // Beine: schmal, Wickel, spitze Stiefel
  yield;for(const[t,s,f]of BE){K(t);G(0);dreh([[-1.2,2.9],[2,3.2],[6.6,2.5]],{c:nacht,n:8});dreh([[3.6,3.1],[4.6,3]],{c:sch2,n:8,auf:1});K(s);kug(.4,0,0,2.6,2.4,2.5,led,{n:7,m:4});dreh([[.2,2.5],[2.4,2.8],[6.8,2.1]],{c:band,n:8});for(const y of[1.8,3.8,5.6])dreh([[y,2.95-(y-1.8)*.12],[y+.7,2.9-(y-1.8)*.12]],{c:led,n:8,auf:1});
   yield;K(f);dreh([[-2.1,4.4,2.4,1.5],[-1.2,4.2,2.5,1.4],[.4,2.9,2.2,.4],[2,2.2,2.1,0]],{c:led,n:9,e:.9})}
  // Kopf: kaltes Gesicht mit Narbe, Daemonen-Halbmaske mit Hauern, weisses Haar im Knoten mit langem Schweif
  yield;{const{kopf,blick,band,kappe,strang}=W,h='#d9ac8c',E={x:.3,y:5.8,z:0,rx:5.3,ry:6.1,rz:5},haar='#e9edf6',haar2='#a9b3cb',rt=ton(Q.mixh(C.acc,'#5a1018',.3),.8),rt2=ton(rt,.3),dunkel='#160608',zahn='#f0e6cc',gold='#d9a23c',S2=[-1,1];
   yield;K(HD);G(0);kopf(E,h,{kinn:[2.2,1.8],nase:.9,wange:'#b98468'});for(const s of S2){kug(-.4,5.6,s*4.9,.9,1.6,.6,h,{n:7,m:4});blick(E,s,{z:2.15,y:6.1,w:1.25,h:.66,iris:farb(Q.col(glut),1.4),schraeg:.36,lid:'#1c1424',hoehle:'#a0705c'});G(0);W.brau(s,()=>rohr([[5.9,7.1,s*.7],[5.8,7.8,s*2.4],[4.4,7.9,s*4.3]],[.5,.7,.1],haar2,5))}
   yield;band(E,[[2.9,9],[2.5,7.2],[2.3,4.6]],[[3.4,9],[3.1,7.2],[2.8,4.6]],.3,'#f0c4a8');
   yield;G(.35);dreh([[-1.6,2.6,2.6,3],[-.6,4.2,4,1.9],[.8,5.2,4.8,1],[2.6,5.7,5.4,.5],[4.5,5.7,5.4,.3]],{c:rt,n:13,a0:-1.5,a1:1.5,auf:1});rohr([[5.4,6,0],[6.5,5,0],[6.5,4.2,0]],[.3,.75,.9],rt,6);kug(4.9,.1,0,1.8,1.1,2.8,rt,{n:9,m:4});kug(5.5,3.7,0,1.35,.9,2.7,rt,{n:9,m:4});
   yield;G(0);dreh([[.9,5.55,4.9,.9],[2.5,5.95,5.2,.6]],{c:dunkel,n:9,a0:-.6,a1:.6,auf:1});kug(5,2,0,1.6,1.3,2.9,dunkel,{n:9,m:4});
   yield;for(const s of S2){G(0);rohr([[6.3,4.1,s*.7],[6,4.2,s*1.9],[5.2,5,s*3.2]],[.5,.45,.05],rt2,5);rohr([[6.2,3.4,s*.8],[6,3.1,s*2.6],[4.4,1.6,s*4.2]],[.45,.6,.3],rt2,5);G(.3);rohr([[6.1,1,s*1.9],[6.7,2.2,s*2.1],[6.7,3.5,s*2.4]],[.55,.42,.05],zahn,6);G(.8);rohr([[3.6,4.5,s*4.6],[1,4.8,s*5.5],[-2,5.2,s*5]],[.4,.4,.4],gold,4)}
   yield;G(.2);for(const z of[-1.2,-.4,.4,1.2])rohr([[6.6,2.7,z],[6.7,1.5,z]],[.42,.1],zahn,4);
   yield;kappe(E,[[-.2,1,2],[3.4,1,1.75],[6.4,1.1,1.5],[8.8,1.2,1.2],[10.8,1.2,.75],[12.2,1,.3],[12.8,.6,0],[13.1,.1,0]],haar,{n:18,w:.35});K(HD);G(0);kug(-3,12.6,0,2.5,2.1,2.3,haar2,{n:9,m:5});dreh([[11.4,1.9,1.9,-2.6],[12.5,1.9,1.9,-2.8]],{c:rt,n:9,auf:1});
   yield;for(const s of S2){rohr([[3.6,11.2,s*2],[5.6,9.8,s*3.6],[5.2,6,s*5],[4.8,1.2,s*5.2]],[1,1.1,.8,.05],haar,5);rohr([[1,9,s*4.8],[.8,5,s*5.8],[.4,-1.4,s*5.4]],[1.3,1.3,.05],haar2,5)}rohr([[4.4,11.4,-.6],[6.3,10,-1.4],[6.4,7,-1]],[.8,.7,.05],haar,5);
   yield;strang(haar,haar2,[2.2,3.6],v=>(.8+.55*sin(v*2.9))*(v>.93?.1:1),{welle:.16});G(0)}
  // Schalenden
  yield;for(const[b,w0,w1,c]of[[ZUS,1.9,2.6,sch],[ZUS+1,2.6,3,sch],[ZUS+2,3,1,sch2],[ZUS+3,1.7,2.4,sch2],[ZUS+4,2.4,.7,sch]]){K(b);G(0);dreh([[-.6,1.1,w0],[4,1.2,(w0+w1)/2+.2],[8.2,.8,w1]],{c,n:6,sh:[.9,1.1]})}
  // Zwei Krisdolche: geflammte Klinge, Schlangengriff
  yield;for(const b of[WPN,ZUS+5]){K(b);G(0);dreh([[-4,1],[1.4,1.05]],{c:nacht,n:6});G(1);kug(0,-4.8,0,1.5,1.4,1.5,sil,{n:6,m:4});rohr([[-3.6,3,0],[-1.6,1.6,0],[0,1.5,0],[1.6,1.6,0],[3.6,.4,0]],[.35,.9,1.1,.9,.35],sil,5);G(.9);dreh([[2.2,2.1,.75],[5.2,1.75,.7,.7],[8.4,1.9,.65,-.6],[11.6,1.5,.6,.6],[14.6,1.3,.5,-.4],[19.4,.05,.05,.2]],{c:C.wg?Q.mixh(stahl,C.wg,.3):stahl,n:4,sh:[.9,1.15]});G(2);for(const z of[-1,1])rohr([[0,3.2,z*.75],[.7,5.4,z*.72],[-.5,8.6,z*.66],[.5,11.4,z*.55]],[.5,.55,.45,.1],g0,4)}});
 W.neu(3);
 // ============================================================ 4 ULRIC: Wolfsjarl. Wolfskopf als Haube, grauer Zopfbart, Krallenkette, Wolfspelz, Rundschild, langer Speer
 D[4]={kk:.9,bl:1.08,hh:13.6,ta:2.8,ha:11.9,kh:18,sh:[9,8],bm:6,oa:7,ua:7.2,hw:3.4,os:6.7,us:6.8,kn:2.3,ro:4.8,kl:25,wirf:25,takt:2.35,
  tuch:{x:-4.4,y:10.2,b:6.2,w:.9,l:5.2,d:5.2},zier:{kr:[14.4,5,5.2],hs:26,au:[5.9,5.2,2.4],fl:[-2,15],ho:[-2.6,11.6,5],st:[-3.4,4.8],pe:0,rue:[-5,8,2.6]},
  zusatz(c){const{S,setz,wr,Yw,Xw}=c;pendel(c,'ba',c.we(add(c.ko,ap(c.Mk,[6.2,-.2,0]))),ZUS,2,3.4,{d:.86,weg:c.lieg?null:rund(c,8.8,9.4)});
   // nach dem Wurf ist die Hand leer, dann waechst ein neuer Speer aus Frost
   if(!c.lieg&&S.da<1){const f=Math.max(.002,S.da),Z=crs(Xw,Yw);setz(WPN,[mul(Xw,f),mul(Yw,f),mul(Z,f)],wr)}}};
 {const m=satz({H:[0,-.2,0],y:[-.3,.02,0],c:[-.1,.04,0],n:[0,.04,0],R:[4.4,-2.4,11.4],L:[8.4,-3.2,-6.4],W:[.03,1,.06],E:[1,0,0],N:[.88,.12,-.5],A:[-3,0,5.4,0],B:[3.6,0,-4.4,0],s:[1,0,0]}),I=m({}),
   W0=m({H:[-3,-1.6,0],y:[-.75,-.1,0],c:[-.55,-.14,0],n:[0,.05,0],R:[-5,7.4,9.4],L:[3.2,3,-11.5],W:[.27,.16,-.96],E:[0,1,0],N:[.3,.1,-.95],A:[-6.4,0,5.6,0],B:[5.4,1.4,-4.6,-.4],s:[.96,0,0]}),
   W1=m({H:[4.4,-2.6,0],y:[.4,.26,0],c:[.55,.28,0],n:[0,-.05,0],R:[13.6,3,-.6],L:[-2,-3,-11],W:[.98,-.1,0],E:[0,1,0],N:[.2,.1,-1],A:[-7,0,5.4,.6],B:[8,0,-4.6,0],s:[1.04,0,0]}),
   P0=m({H:[-2,-4.6,0],y:[-.9,.1,0],c:[-.5,0,0],n:[0,-.05,0],R:[-6,-2,10.6],L:[2,5,-11.8],W:[.17,.36,-.98],E:[0,1,0],N:[.2,.4,-.9],A:[-7,0,6,0],B:[5,0,-5,0],s:[.86,0,0]}),
   P1=m({H:[2,3.4,0],y:[-.5,-.3,0],c:[-.5,-.3,0],n:[0,.2,0],R:[-6,12,7],L:[6.5,4,-10],W:[.54,.2,-.84],E:[0,1,0],N:[.6,.3,-.8],A:[-5,4,5,.8],B:[4,7,-4.4,-.2],s:[1.08,0,0]}),
   P2=m({H:[5,-4.4,0],y:[.55,.42,0],c:[.6,.35,0],n:[0,-.2,0],R:[13,-1,-2],L:[-4,-1,-11],W:[.97,-.2,-.1],E:[0,1,0],N:[0,.2,-1],A:[-9,0,5.4,.8],B:[8.6,0,-4.6,0],s:[.92,0,0]}),
   U0=m({H:[0,1,0],y:[-.1,-.14,0],c:[0,-.16,0],n:[0,-.35,0],R:[5,13.4,6],L:[2,-4,-12],W:[.02,1,0],E:[1,0,0],N:[.1,.1,-1],A:[-3,0,6,0],B:[3,0,-5.4,0],s:[1.08,0,0]}),
   U1=m({H:[1,-4.4,0],y:[.1,.2,0],c:[.1,.18,0],n:[0,-.12,0],R:[8,-2.6,6],L:[13,4.4,-5],W:[.04,1,0],E:[1,0,0],N:[.3,.6,-.75],A:[-6.4,0,6,.4],B:[6.4,0,-5.4,0],s:[.9,0,0]}),
   DA=m({H:[0,-4.4,0],y:[-1.15,.1,.1],c:[-.1,.06,.05],n:[1,.05,0],R:[-2,3,13.6],L:[4,2.4,-13.4],W:[-.2,.3,.95],E:[0,1,0],N:[.3,.3,-.9],A:[-7.4,1.6,2,0],B:[7.6,1.6,-1.4,0],s:[.94,0,0]}),
   TR=m({H:[-3,-1.6,0],y:[-.4,-.16,.08],c:[-.4,-.2,.1],n:[.6,-.15,.1],R:[4,-3,12],L:[-1,2.6,-14],W:[.3,.9,.3],N:[-.1,.6,-.8],A:[-5.6,0,5.6,.1],B:[3,1.6,-4.6,-.5],s:[.94,0,0]}),
   K0=m({H:[0,-3.4,0],y:[0,.2,0],c:[0,.3,0],n:[0,.3,0],R:[6,-4,9],L:[5,-4,-9],s:[.82,.2,0]}),KF=m({H:[0,-2,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,-.4,0],R:[1,8,13],L:[1,8,-13],N:[.3,.6,-.7],A:[3,4,5,-.4],B:[5,6,-5,-.5],s:[1.04,2.5,40]}),
   K2=m({H:[0,-1,0],y:[0,.04,.04],c:[.1,-.05,0],n:[-.6,-.35,0],R:[7,6,11],L:[-3,2,-14],N:[.9,.1,-.2],A:[0,0,7,1],B:[1,0,-6.4,1.1],s:[.9,4.74,8]}),
   S1=m({H:[0,-1,0],y:[-.2,0,0],c:[-.1,0,0],n:[0,-.16,0],R:[4,3.4,9.4],L:[8.4,2.4,-2.4],W:[.35,.75,-.55],E:[1,0,0],N:[.75,.35,.45],A:[-3,0,6,0],B:[4,0,-5.4,0],s:[.98,0,0]}),
   S2=m({H:[0,.6,0],y:[0,-.1,0],c:[0,-.16,0],n:[0,-.4,0],R:[2,14.6,8.6],L:[2,12,-10],W:[.1,1,.1],E:[1,0,0],N:[.75,.3,-.6],A:[-3,0,6.4,0],B:[3,0,-6,0],s:[1.05,0,0]}),
   VE=m({H:[-2,-3.4,0],y:[0,.3,0],c:[0,.36,0],n:[0,.5,0],R:[10.4,2,2.4],L:[10.6,-1.6,1],W:[-.28,.95,-.1],E:[1,0,0],N:[.2,-.2,-1],A:[-5.4,0,5,.2],B:[3,0,-5,0]});
  BEW[4]=(art,p,S,w)=>{const k=p.at,q=p.mv||{s:5,a:4,r:9},e=q.s+q.a+q.r;let Z;S.da=1;S.dx=0;S.vorn=1;S.auf=24;if(S.von&&S.von[O.s+1]>3.2){S.von=S.von.slice();S.von[O.s+1]-=TAU}
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f),h=cos(f*2);Z=beine(I,S.ph,8.6,4.4,4,w);return plus(Z,{H:[1,-.2+.7*h,.3*d],y:[-.18-.13*c,.1,.035*d],c:[.1+.17*c,.07,-.035*d],n:[0,-.07,0],R:[-3.4-.9*c,-2.1+.2*h,-.6],W:[.94,-.68+.03*c,.02],E:[-1,1,0],L:[.4+.8*c,1.8+.2*h,1.4],s:[.012*h,0,0]})}   // Speer waagrecht an der Huefte
   if(art==='steh'){const b=sin(w.tk*.05),d=sin(w.tk*.025);Z=plus(I,{H:[0,.35*b,.9*d],y:[0,0,.03*d],c:[0,.03*b,0],L:[0,.5*b,0],R:[0,.1*b,-.3*d],n:[.22*sin(w.tk*.015),0,0],s:[.01*b,0,0]});const i=S.idle%400-220;if(i>0&&i<90){const u=weich(klemm(Math.min(i/10,(90-i)/14),0,1)),h=Math.max(0,sin(i*.2));Z=mi(Z,plus(I,{R:[.6,7*h,0],H:[0,.8*h-.4,0],n:[0,-.2,0],c:[0,-.08*h,0],L:[1,3,1]}),u)}return Z}   // stampft mit dem Speer auf
   if(art==='light'){if(k>=q.s)S.da=k<e-5?0:klemm((k-e+6)/5,0,1);Z=spur([[0,S.von||I],[q.s-1.4,W0,auf],[q.s+.4,W1,ab],[q.s+4,plus(W1,{H:[.6,0,0]})],[e,mi(W1,I,.7)]],k);return w.v>.6?beine(Z,S.ph,7,4,4.2,w):Z}
   if(art==='special'){if(k>=q.s)S.da=k<e-5?0:klemm((k-e+6)/5,0,1);return spur([[0,S.von||I],[2,P0,auf],[q.s-.6,P1,auf],[q.s+1.4,P2,ab],[q.s+6,P2],[e,mi(P2,I,.6)]],k)}
   if(art==='ult')return spur([[0,S.von||I],[q.s-3,U0,auf],[q.s,U1,ab],[q.s+3,plus(U1,{s:[.05,0,0]}),auf],[e-2,U1],[e+4,I]],k);
   if(art==='dash'||art==='sturm'){Z=plus(DA,{H:[0,.5*sin(k*.5),.5*sin(k*.35)],R:[0,1.2*sin(k*.5),0],L:[0,-1.2*sin(k*.5),0]});if(p.dashD<0){Z[O.y]=1.15;Z[O.n]=-1}return Z}   // gleitet quer auf einer Eisscholle
   if(art==='hit')return spur([[0,TR,auf],[4,TR],[11,I]],k);
   if(art==='ko'){const t=w.tk-S.ko;Z=spur([[0,S.von||TR],[4,K0,auf],[13,KF,auf],[24,K2,ab],[28,plus(K2,{s:[.06,0,2]}),auf],[32,K2,ab]],t);const h=Z[O.s+1];S.dx=t>4?sin(h)*17*klemm((t-4)/5,0,1)+(t>13?3*klemm((t-13)/11,0,1):0):0;return Z}   // Salto rueckwaerts, landet auf dem Bauch
   if(art==='sieg'){const t=w.tk-S.t0,f=(t%64);Z=spur([[0,I],[8,S1,auf]],t);if(t>8){if(f<38){const h=Math.max(0,sin(f*.5));return plus(S1,{R:[1.2*h,-2*h,-3*h],L:[.5*h,0,0],H:[0,-.6*h,0],c:[.14*h,.05*h,0]})}return mi(S1,plus(S2,{R:[0,.7*sin(t*.5),0]}),weich(klemm(Math.min((f-38)/6,(64-f)/5),0,1)))}return Z}   // schlaegt den Speer an den Schild, reckt dann beides hoch
   if(art==='verloren')return plus(spur([[0,I],[20,VE,weich]],w.tk-S.t0),{c:[0,.025*sin(w.tk*.045),0],n:[.1*sin(w.tk*.03),0,0]});
   return I}}
 FIG[4]=W.inTeilen(function*(C){const st=C.col,hell=ton(Q.mixh(st,'#ffffff',.3),1.05),tief=ton(st,.6),blau=C.acc,blau2=ton(blau,.62),haut='#dba884',gold='#e6ac3a',bart='#8d8f98',bart2='#c3c6ce',led='#5a3a24',led2='#7a5234',pelz='#8f9bab',pelz2='#cdd7e2',w1='#6d7684',w2='#a7b1be',w3='#e2e8ee',w4='#3b414d',zahn='#f6f0de',glut=C.wg||'#9fe0ff',g0=farb(Q.col(glut),1.25),cape=C.cape||'#243a55',weiss='#eef3f8';
  // Huefte: blauer Rock mit heller Borte, breiter Guertel
  yield;K(HIP);G(0);dreh([[-6.2,6.6,7.6],[-3,5.6,6.6],[1,4.8,5.6],[3.4,4.6,5.4]],{c:blau,n:14,e:.94,sh:[.78,1.1]});dreh([[-6.5,6.9,7.9],[-5.2,6.6,7.5]],{c:weiss,n:14,auf:1,e:.94});dreh([[-.2,5.3,6.2],[2.2,5.2,6]],{c:led,n:12,auf:1});G(1);kug(5.2,1,0,.9,1.8,1.8,gold,{n:8,m:4});
  yield;G(0);for(const[b,y0,y1,w0,w1]of[[TAB,.4,-5.4,2.6,2.8],[TAB+1,.2,-3,2.8,2]]){K(b);dreh([[y1,.5,w1],[y0,.55,w0]],{c:weiss,n:6,sh:[.85,1.05]})}
  // Brust: Schuppenhemd in Reihen, Riemen, Pelz ueber den Schultern
  yield;const RU=[[-1.2,4.5,5.3],[2,5.2,6.2],[5.4,6.1,7.3],[8.6,6.2,7.6],[11,4.8,6],[12.4,3,4]];K(CH);G(.8);dreh(RU,{c:st,n:14,e:.92});for(const y of[1.2,3.5,5.8,8])dreh([[y-.9,...profil(RU)(y-.9).map(v=>v+.55)],[y+1.1,...profil(RU)(y+1.1).map(v=>v+.1)]],{c:y%2>1?hell:tief,n:12,e:.92,auf:1,a0:-1.5,a1:1.5,sh:[1,1]});
  yield;G(0);streif(y=>profil(RU)(y).map(v=>v+.7),[[10.2,-1.2],[7.8,-.6],[5,.05],[2.4,.7],[.6,1.2]],1,led,.92,.2);G(1);kug(6.6,5.2,.2,.8,1.5,1.5,gold,{n:8,m:4});
  yield;G(0);for(let r=0;r<2;r++){const n=W.fein<1?8:r?8:12;for(let i=0;i<n;i++){const a=(i+r*.5)/n*TAU,c=cos(a),d=sin(a);if(c>.62)continue;orte([c*(5.8-r*1.5)-.5,10.6+r*1.5,d*(8-r*2.4)],rot(-a,.5-r*.2,0),()=>dreh([[-4.2,.1,.1,1.5],[-1,1.5,2.3,.5],[1.8,1.1,1.6,-.3]],{c:(i+r)%2?pelz:pelz2,n:5,auf:1,sh:[.72,1.12]}))}}
  // Arme: blaue Aermel, Lederschienen mit Goldreif; links liegt der Wolfskopf auf der Schulter
  yield;for(const[a,f,h,sg]of AR){K(a);G(0);kug(0,-.2,0,3.6,3.4,3.6,blau,{n:9,m:5});dreh([[.6,3.1],[3.4,3.3],[7.2,2.8]],{c:blau,n:9});
   yield;if(sg<0){G(0);for(let r=0;r<2;r++)for(let i=0;i<8;i++){const u=i/8*TAU+r*.4,c=cos(u),d=sin(u);orte([c*3,-2.2+r*2.2,d*3],rot(-u,.35,0),()=>dreh([[-3.4,.1,.1,1.2],[-.6,1.1,1.7,.5],[1.6,.7,1.2,-.5]],{c:[w1,w2,w3][(i+r)%3],n:5,auf:1,sh:[.75,1.15]}))}}
   else{G(.9);kug(.2,-.6,0,4.3,3.3,4.3,hell,{n:10,m:5});G(1);dreh([[.6,4.4,4.4],[1.6,4.5,4.5]],{c:gold,n:10,auf:1})}
   yield;K(f);G(0);kug(0,0,0,2.8,2.7,2.8,blau2,{n:8,m:4});dreh([[.8,2.8],[3,3.4],[7,2.8]],{c:led2,n:9});G(1);for(const y of[1.6,5.8])dreh([[y,3.5-(y>2?.2:0)],[y+1.1,3.6-(y>2?.2:0)]],{c:gold,n:9,auf:1});K(h);G(0);kug(0,0,0,3.3,3,3.2,led,{n:9,m:5,e:.8})}
  // Beine: dunkle Hose, weisse Fellstiefel mit Kreuzriemen
  yield;for(const[t,s,f]of BE){K(t);G(0);dreh([[-1.2,3.5],[2,3.8],[6.8,3.1]],{c:C.leg,n:9});K(s);G(0);kug(.4,0,0,3,2.7,2.9,C.leg,{n:8,m:4});dreh([[.8,4.3],[2.6,4],[6.8,3.2]],{c:pelz2,n:10,sh:[1.1,.85]});for(const y of[3.4,5.4])dreh([[y,4.05-(y-3.4)*.2],[y+.8,4-(y-3.4)*.2]],{c:led,n:9,auf:1});stiefel(f,.96,led2,led)}
  // Kette aus Krallen
  yield;K(CH);G(.2);for(let i=-3;i<=3;i++){const a=i*.28;rohr([[6.9*cos(a),9.4+Math.abs(i)*.35,7.4*sin(a)],[7.4*cos(a),6.8+Math.abs(i)*.5,7.2*sin(a)]],[.75,.05],zahn,5)}
  // Kopf: hartes Gesicht mit Narbe und grauem Vollbart, darueber der Wolf: Haube, Nackenfell, Kopf mit Schnauze ueber der Stirn
  yield;{const{kopf,blick,band}=W,E={x:.2,y:5,z:0,rx:5.2,ry:5.9,rz:5},schw='#14151b',S2=[-1,1];
   yield;K(HD);G(0);kopf(E,haut,{kinn:[2.8,2.6],nase:1.2,wange:'#b57d60'});for(const s of S2){blick(E,s,{z:2.15,y:5.2,w:1.2,h:.7,iris:farb(Q.col(glut),1.4),schraeg:.28,lid:'#3a2a26',hoehle:'#a5745a'});G(0);W.brau(s,()=>rohr([[6.1,6.3,s*.6],[5.9,7,s*2.4],[4.5,6.8,s*4.3]],[.75,.95,.2],bart,6))}
   yield;band(E,[[-3,7.4],[-2.4,5],[-2.8,3]],[[-2.5,7.4],[-1.9,5],[-2.4,3]],.3,'#f3c9ae');
   yield;G(0);dreh([[-2,2.8,3.8,2.2],[.2,4.4,5,1.1],[2.2,4.9,5.2,.6],[3.4,4.8,5.1,.3]],{c:bart,n:11,a0:-1.55,a1:1.55,auf:1});kug(4.7,.6,0,2.2,1.9,3.8,bart,{n:9,m:4});for(const s of S2)rohr([[6.3,2.9,s*.4],[6.2,2.3,s*2.2],[5,.2,s*4],[5.2,-1.6,s*4.4]],[1,1.1,.9,.1],bart2,6);
   yield;dreh([[-2,5.2,6.2,-1.6],[2,6.2,6.8,-1.2],[6,6.5,6.8,-1],[9.4,5.8,6,-.9],[11.8,3.6,3.9,-1.2],[12.6,.4,.4,-1.4]],{c:w1,n:14,a0:.85,a1:TAU-.85,auf:1,sh:[.75,1.2]});
   yield;for(let r=0;r<3;r++)for(let i=0;i<8-r;i++){const a=mix(1,TAU-1,i/(7-r)),c=cos(a),d=sin(a);orte([c*5.8-1.2,6.6-r*3.6,d*6.4],rot(-a,.5,0),()=>dreh([[-4,.1,.1,1.4],[-.8,1.2,2,.5],[1.8,.8,1.5,-.4]],{c:[w1,w2,w4][(i+r)%3],n:5,auf:1,sh:[.75,1.15]}))}
   yield;orte([-.4,11,0],rot(0,.2,0),()=>{G(0);kug(0,1,0,5.2,3.6,5.4,w1,{n:11,m:6});kug(1.6,2.4,0,3.4,2.2,3,w4,{n:8,m:4});for(const s of S2){G(0);kug(1.4,.2,s*4,2.8,2.4,2,w2,{n:8,m:4});rohr([[0,-.6,s*4.6],[-1,-2.4,s*6.4],[-2,-4.6,s*6.6]],[1.8,1.5,.05],w3,5);
     orte([-1.4,3.2,s*3.4],rot(s*-.3,-.25,s*.3),()=>{dreh([[-1.4,1.6,2.1],[1.8,1.2,1.6],[5.4,.05,.1]],{c:w1,n:6});dreh([[-.6,.5,1.3,1.1],[1.8,.4,1,.8],[4.2,.05,.1,.2]],{c:'#3a2a30',n:4})});
     kug(3.9,1.8,s*2.3,1,.9,1.4,schw,{n:7,m:3});G(2);kug(4.6,1.85,s*2.3,.5,.5,.9,farb(Q.col('#ffd23a'),1.4),{n:6,m:3});G(0);rohr([[4.6,2.6,s*.9],[4.2,3.3,s*2.6],[2.6,3.4,s*4.2]],[.7,.8,.1],w4,5);G(.2);for(const[x,l]of[[8.2,2.6],[6.6,1.5],[5.4,1.7]])rohr([[x,-.9,s*(2.1-(x-5)*.22)],[x+.2,-.9-l,s*(2-(x-5)*.22)]],[.6,.05],zahn,5)}
    G(0);orte([0,0,0],XY,()=>dreh([[2.4,2.7,3.5,.6],[5.6,1.9,2.4,.3],[8.4,1.5,1.8,.1],[9.6,.6,.8,.1]],{c:w2,n:9}));rohr([[3.4,3.2,0],[6.4,2.2,0],[9,1.5,0]],[1.2,1,.7],w4,6);kug(9.5,1.2,0,.9,.8,1.1,schw,{n:6,m:4})});
   // Drei Bartzoepfe mit Goldringen an zwei schwingenden Gliedern. In den Gliedern zeigt y nach unten
   yield;for(const[z,l]of[[-2.2,0],[0,1.4],[2.2,0]]){K(ZUS);G(0);kug(0,.4,z,1.5,1.4,1.5,bart2,{n:7,m:4});kug(0,2.4,z,1.35,1.3,1.35,bart,{n:7,m:4});K(ZUS+1);kug(0,.6,z*.95,1.25,1.2,1.25,bart2,{n:7,m:4});if(l)kug(0,2.2,0,1.15,1.1,1.15,bart,{n:7,m:4});G(1);dreh([[1.4+l,1.3,1.3,0,z*.92],[2.4+l,1.3,1.3,0,z*.92]],{c:gold,n:8});G(0);dreh([[2.3+l,.9,.9,0,z*.92],[4.4+l,.1,.1,0,z*.9]],{c:bart2,n:6})}}
  // Rundschild: acht Felder blau und weiss, Eisenrand, Buckel
  yield;K(SHD);orte([0,0,0],[[1,0,0],[0,0,1],[0,-1,0]],()=>{const R=9.4;for(let i=0;i<8;i++){G(0);dreh([[0,R,R],[1.3,R*.55,R*.55],[1.8,2,2]],{c:i%2?weiss:blau,n:3,a0:i*TAU/8,a1:(i+1)*TAU/8,sh:[1.04,.96]})}dreh([[-1.1,R*.96],[-.4,R*.98]],{c:led,n:10});G(1);const P=[];for(let i=0;i<=14;i++)P.push([cos(i/14*TAU)*R,.1,sin(i/14*TAU)*R]);rohr(P,1,hell,4);kug(0,1.6,0,3,2.4,3,hell,{n:8,m:4});dreh([[1.2,3.8],[2,3.5]],{c:gold,n:10,auf:1});for(let i=0;i<8;i++)kug(cos(i*TAU/8)*R*.8,1,sin(i*TAU/8)*R*.8,.8,.6,.8,gold,{n:4,m:2});G(2);for(let i=0;i<4;i++){const a=i*TAU/4+TAU/16;rohr([[cos(a)*5,1.75,sin(a)*5],[cos(a)*6.8,1.3,sin(a)*6.8]],[.55,.3],g0,4)}});
  // Speer: langer Schaft, breites Blatt, Frostrune, blaues Band
  yield;K(WPN);G(0);dreh([[-18.6,1.1],[22,1.15]],{c:led2,n:7});for(const y of[-3,-1,1])dreh([[y,1.45],[y+1.1,1.45]],{c:led,n:7,auf:1});G(1);dreh([[-20,.2],[-18.4,1.7],[-16.6,1.5]],{c:gold,n:7});dreh([[19.6,1.7],[21,2],[23.6,1.3]],{c:gold,n:8});dreh([[22.6,1.3,.8],[25,3.3,1],[28.4,2.5,.85],[35.4,.05,.05]],{c:C.wg?Q.mixh('#dfe8f4',C.wg,.35):'#dfe8f4',n:4,sh:[.88,1.15]});G(2);for(const z of[-1,1])rohr([[0,24.6,z*1],[0,31.4,z*.5]],[.6,.15],g0,4);G(0);for(const s of[-1,1])orte([0,18.6,s*1.2],rot(0,0,s*.35),()=>dreh([[-6.4,.2,.9,-.6],[-3,.35,1.2],[0,.3,.6]],{c:blau,n:5}));
  yield;W.umhang(cape,ton(cape,.55),C.cape?blau:pelz2)});
 W.neu(4);
 // Stoffglocke (Robe, Kleid): n Bahnen rund um die Huefte auf ZUS bis ZUS+n-1, jede schwingt fuer sich. f = wie weit sie nach aussen faellt
 const bahnen=(c,n,f)=>{const{S,tk,dt,setz,Mh,hp,vf,vs}=c;if(!S.rb)S.rb=Array.from({length:n},()=>[0,0,0,0]);for(let i=0;i<n;i++){const q=S.rb[i],a=i*TAU/n,n0=klemm(vf*.16,-.5,.62)-S.v[O.y+1]*.35+.05*sin(tk*.08+i*1.7)-f*cos(a),s0=klemm(vs*.16,-.5,.5)+.05*sin(tk*.07+i*2.3)-f*sin(a),k=.07+.015*(i%3);
   for(let j=0;j<dt;j++){q[1]+=(n0-q[0])*k;q[1]*=.84;q[0]+=q[1];q[3]+=(s0-q[2])*k;q[3]*=.84;q[2]+=q[3]}setz(ZUS+i,mm(Mh,rot(0,q[0],q[2])),hp)}};
 // RE = Ringe von oben nach unten [y,rx,rz,Anteil der Bahnen], m Ecken, saum = Zacken der letzten Reihe, falt = Tiefe der Falten, fb(i,j) Farbe je Ecke und Ring
 const glocke=(n,RE,m,saum,falt,fb)=>{W.neuesTeil();const l=RE.length-1,pt=(i,j)=>{const a=i/m*TAU,q=RE[j],z=j===l?saum[i%saum.length]:0,t=q[3],f=1+falt*cos(i*3.1416)*t,u=((i%m)/m)*n,b=Math.floor(u),x=u-b;return[[cos(a)*q[1]*f,q[0]+z,sin(a)*q[2]*f],[[HIP,1-t],[ZUS+b,t*(1-x)],[ZUS+(b+1)%n,t*x]]]};
  for(let j=0;j<l;j++)for(let i=0;i<m;i++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1),k0=fb(i,j),k1=fb(i,j+1);for(const[v,k]of[[a,k0],[b,k0],[c,k1],[a,k0],[c,k1],[d,k1]])W.ecke(v[0],k,null,null,v[1])}};

 // ============================================================ 5 MALACHAR: Waldtotengeist. Hirschschaedel mit Riesengeweih, schwebt, zerfetzte Robe, Sense, Seelenflamme in der linken Hand
 const BAHN=6;                                                       // Robe: sechs Bahnen rund um die Huefte (ZUS bis ZUS+5), jede schwingt fuer sich
 D[5]={kk:.95,hh:15.4,ta:2.6,ha:13,kh:20,sh:[9.2,6.6],bm:6,oa:7,ua:7.4,hw:2.2,os:6.2,us:6.6,kn:2.2,ro:4.6,kl:23,wirf:19,takt:1.3,zwei:-9,
  tuch:{x:-4.6,y:10.4,b:6.4,w:1.1,l:5.4,d:5.8},zier:{kr:[11.2,5.3,5.1],hs:22,au:[4.8,8.1,3.2],fl:[-1,12.6],ho:[2.4,10.6,3.4],st:[-3,5],pe:0,rue:[-5.4,8,2.6]},
  zusatz(c){const{S,art,tk,dt,setz,Mk,ko,wl,vf,s}=c,t=tk-S.ko,tot_=art==='ko'?klemm((t-6)/11,0,1):0;
   bahnen(c,BAHN,tot_*1.05+(S.weit||0));
   // Seelenflamme schwebt ueber der linken Hand
   S.ff=S.ff===undefined?1:S.ff+((S.fz??1)-S.ff)*Math.min(1,.28*dt);const g=Math.max(.002,S.ff),w=1+.16*sin(tk*.5+(s.ph||0)),y=rot(0,klemm(-vf*.14,-.5,.5),.16*sin(tk*.31));setz(SHD,[mul(y[0],g),mul(y[1],g*w),mul(y[2],g)],add(wl,[.6,2.6,0]));
   // Der Schaedel sitzt lose: huepft beim Treffer, rollt beim K.o. davon, liegt bei der Niederlage in der eigenen Hand
   if(art==='hit'){const k=tk-S.t0,h=Math.max(0,sin(klemm(k/9,0,1)*3.1416))*5;setz(HD,mm(Mk,rot(0,-h*.09,h*.05)),add(ko,[-h*.3,h,0]))}
   else if(art==='ko'&&t>2){const a=klemm((t-2)/22,0,1),b=klemm((t-24)/9,0,1),r=klemm((t-24)/26,0,1),h=mix(ko[1]+4,3.4,a*a)+34*a*(1-a)+(t>24?5*sin(b*3.1416):0),x=-3-13*a-9*r*(2-r);const e=r*(2-r),M=rot(.5*a+.7*e,-TAU*(a+e)-.3*e,-.3*e);setz(HD,M,sub([x,Math.max(h+2.4,6.2),5*a],ap(M,[0,6,0])))}
   else if(art==='verloren'){const u=weich(klemm((tk-S.t0-12)/16,0,1)),M=rot(.25*u+.1*sin(tk*.03)*u,mix(0,-.3,u),.12*u);if(u>0)setz(HD,M,add(mi(ko,add(wl,[1.4,1.6,1]),u),[4*sin(u*3.1416),3*sin(u*3.1416),0]))}}};
 {const m=satz({H:[0,0,0],y:[-.16,.04,0],c:[-.1,.1,0],n:[.06,.02,0],R:[4.6,-2.4,11.4],L:[10,-1.4,-7.4],W:[.1,1,.14],E:[.5,0,.86],N:[.4,0,-.9],A:[-1,3.4,2.4,.8],B:[-3,2.4,-2.4,1],s:[1,0,0]}),I=m({}),
   LF=m({H:[1.6,0,0],y:[0,.26,0],c:[0,.16,0],n:[0,-.06,0],R:[5,1.4,9.6],L:[12.4,0,-5],W:[-.72,.6,.42],E:[-.5,-.7,.5],A:[-5,4.4,2.2,1.1],B:[-7,3.6,-2.2,1.2]}),
   W0=m({H:[-2.4,1.6,0],y:[.5,-.1,0],c:[.62,-.18,0],n:[0,.1,0],R:[9,-1.6,7],L:[-7,10,-9],W:[.5,.9,.3],E:[.6,-.3,.7],s:[1.05,0,0]}),
   W1=m({H:[4.4,-1.4,0],y:[-.45,.26,0],c:[-.62,.34,0],n:[0,-.16,0],R:[-3,-2,11.6],L:[13.6,4.6,-1.4],W:[-.5,.86,.3],E:[-.6,-.4,.6],A:[-6,4,2.4,1.2],B:[-3,3,-2.4,1],s:[.95,0,0]}),
   P0=m({H:[-1,5,0],y:[0,-.12,0],c:[-.1,-.2,0],n:[0,-.2,0],R:[8.4,9.4,3],W:[.06,1,0],E:[1,0,0],A:[-3,2,2.4,1.2],B:[-5,1,-2.4,1.3],s:[1.1,0,0]}),
   P1=m({H:[1,-3.6,0],y:[0,.16,0],c:[-.06,.24,0],n:[0,.06,0],R:[10.4,-3.4,2.6],W:[.04,1,0],E:[1,0,0],A:[1,1,2.8,.2],B:[-3,1,-2.8,.4],s:[.86,0,0]}),
   U0=m({H:[-1,-3,0],y:[0,.3,0],c:[0,.4,0],n:[0,.3,0],R:[9,-5,-1],L:[9,-7,2],W:[.5,.1,-.86],E:[0,1,0],A:[0,1,2.8,.2],B:[-2,1,-2.8,.3],s:[.84,0,0]}),
   U1=m({H:[-1,7.6,0],y:[0,-.14,0],c:[0,-.34,0],n:[0,-.14,0],R:[2,10,13.4],L:[5,11,-12.4],W:[.06,1,.5],E:[.4,-.4,.8],A:[-3,6,2.4,1.2],B:[-5,4.6,-2.4,1.3],s:[1.12,0,0]}),
   DA=m({H:[4,-1.6,0],y:[0,.72,0],c:[0,.3,0],n:[0,.06,0],R:[-5,1,9.6],L:[12,5,-6],W:[-.9,.5,.2],E:[-.5,-.86,0],A:[-10,6,2,1.4],B:[-12,5,-2,1.5],s:[.96,0,0]}),
   TR=m({H:[-3.4,1.4,0],y:[.3,-.2,.1],c:[.35,-.24,.12],n:[0,0,0],R:[3,2,14],L:[2,5,-14],W:[-.2,.9,.5],A:[2,4,2.6,.4],B:[0,5,-2.6,.3],s:[.95,0,0]}),
   K0=m({H:[-1.4,3.4,0],y:[0,-.1,0],c:[0,-.42,0],n:[0,-.5,0],R:[-1,7,15],L:[-1,7,-15],W:[0,.8,.6],s:[1.14,0,0]}),K1=m({H:[-1,-12.2,0],y:[0,.1,.06],c:[.2,1.02,.1],n:[0,0,0],R:[8,5,10.4],L:[6,7,-12],A:[5,0,4.4,0],B:[3,0,-5.4,0],s:[.74,0,0]}),
   S1=m({H:[-1,5.4,0],y:[0,-.1,0],c:[0,-.24,0],n:[0,-.42,0],R:[2,6.4,13],L:[7,8,-11],W:[.1,1,.24],A:[-2,4,2.4,1.1],B:[-4,3,-2.4,1.2]}),
   VE=m({H:[0,-4.6,0],y:[0,.14,0],c:[-.1,.34,0],n:[0,.2,0],R:[4,1.4,12.6],L:[12.4,-1.6,-3],W:[0,1,.2],E:[-.7,0,.7],A:[2,0,2.6,0],B:[-2,0,-2.6,.2],s:[.94,0,0]});
  BEW[5]=(art,p,S,w)=>{const k=p.at,q=p.mv||{s:5,a:4,r:9},e=q.s+q.a+q.r;let Z;S.frei=art==='special'?0:1;S.fz=1;S.weit=0;S.auf=15;S.vorn=1;const b=sin(w.tk*.055),b2=sin(w.tk*.037);
   if(art==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f);return plus(LF,{H:[0,1.5*d+.6,1.3*c],y:[.1*c,0,.07*c],c:[.1*c,.04*d,-.1*c],R:[0,.6*d,0],L:[.8*d,1.1*c,0],n:[0,0,.05*c],A:[0,.8*d,0,.1*c],B:[0,-.8*d,0,-.1*c]})}   // gleitet in weichen Wellen, Sense ueber der Schulter
   if(art==='steh'){Z=plus(I,{H:[.5*b2,1.5*b+.8,0],c:[0,.03*b,.02*b2],R:[0,-.5*b,0],L:[.4*b2,.9*b2,0],n:[.16*sin(w.tk*.014),0,0],A:[0,.8*b,0,0],B:[0,1.1*b,0,0]});const i=S.idle%420-230;if(i>0&&i<100){const u=weich(klemm(Math.min(i/12,(100-i)/16),0,1)),r=weich(klemm((i-26)/34,0,1));Z=mi(Z,plus(Z,{L:[-1,6,2],c:[0,-.1,0],H:[0,1.6,0]}),u);Z[O.n]+=TAU*r;S.fz=1+.4*u}return Z}   // der Schaedel dreht sich einmal ganz herum
   if(art==='light'){S.fz=k<q.s?1.55:k<e-4?0:1;return plus(spur([[0,S.von||I],[q.s-1.2,W0,auf],[q.s+.6,W1,ab],[q.s+4,plus(W1,{H:[.8,0,0]})],[e,mi(W1,I,.7)]],k),{H:[0,.8*b,0]})}
   if(art==='special'){S.fz=0;S.weit=k>=q.s?.5*klemm(1-(k-q.s)/9,0,1):0;return spur([[0,S.von||I],[q.s-1.6,P0,auf],[q.s+.2,P1,ab],[q.s+3,plus(P1,{s:[.08,0,0],H:[0,.8,0]}),auf],[q.s+7,P1],[e,mi(P1,I,.5)]],k)}
   if(art==='ult'){S.fz=k<q.s?.4:2;S.weit=k>=q.s-1?.34:-.1;Z=spur([[0,S.von||I],[q.s-4,U0,auf],[q.s+1,U1,auf],[e-2,U1],[e+5,I]],k);return k>q.s&&k<e?plus(Z,{H:[0,.7*b,0],R:[0,.6*sin(k*.7),0],L:[0,-.6*sin(k*.7),0],n:[.05*sin(k*1.1),0,0]}):Z}
   if(art==='dash'||art==='sturm'){S.fz=1.5;Z=plus(DA,{H:[0,.6*sin(k*.6),0],c:[0,0,.16*sin(k*.5)]});if(p.dashD<0){Z[O.y]=3.1;Z[O.n]=-2.9}return Z}
   if(art==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(art==='ko'){S.fz=0;const t=w.tk-S.ko;return spur([[0,S.von||TR],[5,K0,auf],[8,K0],[15,K1,ab],[18,plus(K1,{s:[.1,0,0]}),auf],[22,K1,ab]],t)}   // faellt in sich zusammen, der Schaedel rollt davon
   if(art==='sieg'){const t=w.tk-S.t0,l=sin(t*.9),a=klemm((t-10)/8,0,1)*(sin(t*.045)>-.5?1:.15);S.fz=1.45;return plus(spur([[0,I],[12,S1,auf]],t),{H:[0,1.4*b+.35*l*a,0],n:[.03*l*a,.13*l*a,0],c:[0,.05*l*a,0],R:[0,.5*l*a,0],L:[0,-.5*l*a,0]})}   // lacht, dass die Knochen klappern
   if(art==='verloren'){S.fz=0;return plus(spur([[0,I],[16,VE,weich]],w.tk-S.t0),{H:[0,.5*b,0],L:[0,.4*b2,0]})}
   return I}}
 FIG[5]=C=>{if(C.col==='#2e3428')C=Object.assign({},C,{col:'#4a3c2a'});   // Grundlook erdbraun
  const hl=Q.col(C.col),mw=(hl[0]+hl[1]+hl[2])/3,st=farb(hl,klemm(.085/mw,1,3)),hell=farb(st,1.6),tief=farb(st,.5),gr=C.acc,gr2=ton(gr,.45),kn='#efe4c4',kn2='#c2b48c',nacht='#12160f',moos='#4f7a34',eis='#6f7890',eis2='#454c60',glut=C.wg||'#3ddc84',g0=farb(Q.col(glut),1.35),cape=C.cape&&C.cape!=='#10140f'?C.cape:'#2b3a22';
  // Robe: unten zerfetzt. Oben haengt sie an der Huefte, unten an den sechs Bahnen
  G(0);{const n=W.fein<1?12:24;glocke(BAHN,[[4.4,4.5,5.2,0],[.6,5.2,6,.1],[-4.4,6.3,7.1,.5],[-9,7.9,8.7,.86],[-12.6,9.3,10.1,1]],n,[0,3.4,.8,4.6,-.6,2.4],.045,(i,j)=>Math.min(i%n,n-1-i%n)<1?farb(Q.col(gr),j<2?.62:.92-.1*j):farb(i%2?st:hell,[.95,1.05,.95,.8,.62][j]))}
  // Guertel aus Knochen mit Schaedel
  K(HIP);G(0);dreh([[.6,5.7,6.5],[2.6,5.5,6.2]],{c:kn2,n:14,auf:1});for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;if(Math.abs(Math.atan2(sin(a),cos(a)))<.5)continue;rohr([[cos(a)*5.9,3.2,sin(a)*6.6],[cos(a)*6.1,.2,sin(a)*6.9]],[1,.7],kn,4)}orte([6.1,1.8,0],null,()=>tot(kn,0,0,0,2.5));
  // Brust: offene Robe, darunter der Brustkorb
  K(CH);const RU=[[-1.6,4.3,5],[2.4,4.9,5.8],[6.6,5.3,6.6],[10,4.6,6],[12,2.4,3]];dreh(RU,{c:nacht,n:12});G(.1);for(let i=0;i<4;i++)for(const s of[-1,1])rohr([[5.9-i*.12,2+i*2.3,s*.6],[5.6-i*.1,2.7+i*2.3,s*2.8],[3.6,3.7+i*2.2,s*5.2]],[.75,.85,.5],kn,5);dreh([[.6,.8,.9,5.6],[10.4,.8,1,5.4]],{c:kn2,n:5});
  G(0);dreh(RU.map(([y,a,b])=>[y,a+1,b+1]),{c:st,n:14,auf:1,a0:.78,a1:5.5,sh:[.8,1.2]});for(const s of[-1,1])streif(y=>profil(RU)(y).map(v=>v+1.1),[[-1.4,s*.62],[3,s*.66],[7,s*.74],[10.4,s*.9]],.95,gr,1,.15);
  // Fellkragen mit Moos
  {const f1='#3a2d20',f2='#5c4832';for(let r=0;r<2;r++){const n=W.fein<1?8:r?9:13;for(let i=0;i<n;i++){const a=(i+r*.5)/n*TAU,c=cos(a),d=sin(a);orte([c*(5.6-r*1.4)-.5,11+r*1.5,d*(7.8-r*2)],rot(-a,.55-r*.2,0),()=>dreh([[-5,.1,.1,1.6],[-1,1.4,2.2,.5],[1.8,1,1.6,-.3]],{c:[f1,f2,i%4?f1:moos][(i+r)%3],n:5,auf:1,sh:[.72,1.15]}))}}}
  // Arme: weite Aermel, innen gruen, Knochenhaende
  for(const[a,f,h,sg]of AR){K(a);G(0);kug(0,-.6,0,4.2,3.6,4.2,st,{n:10,m:5});dreh([[.6,3.5],[4,3.1],[7.4,2.9]],{c:st,n:9});G(.1);for(let i=0;i<3;i++)rohr([[(i-1)*2.2,-2.6,sg*1.6],[(i-1)*3.2,-5.4-(i===1?1.4:0),sg*3.4]],[1.15,.1],kn,5);
   K(f);G(0);kug(0,0,0,2.9,2.8,2.9,st,{n:8,m:4});dreh([[.4,2.9,2.8],[3.4,3.7,3.4,-.5],[6.6,5.4,4.2,-1.7],[8.2,6.2,4.6,-2.4]],{c:st,n:11,auf:1,sh:[.9,1.15]});dreh([[3,2.6,2.4,-.4],[7.9,5.7,4.1,-2.3]],{c:gr2,n:10,auf:1,sh:[.6,1.1]});dreh([[7.5,6.15,4.65,-2.2],[8.6,6.5,4.9,-2.6]],{c:gr,n:11,auf:1});G(.1);dreh([[2,1.1],[7.2,1.15]],{c:kn2,n:6});
   K(h);G(.1);kug(0,0,0,2.5,2.2,2.5,kn,{n:8,m:4});for(let i=0;i<4;i++)rohr(sg>0?[[1.6,(i-1.5)*1.1,-1.6],[2.7,(i-1.5)*1.15,.4],[1.6,(i-1.5)*1.1,2]]:[[(i-1.5)*1.3,.4,-1],[(i-1.5)*1.6,1.2,-2.8],[(i-1.5)*1.5,3.2,-3.4]],[.85,.8,.4],kn,4)}
  // Beine: nur Knochen, sie baumeln unter der Robe
  for(const[t,s,f]of BE){K(t);G(0);dreh([[0,1.3],[6.2,1.1]],{c:kn2,n:5});K(s);dreh([[0,1.4],[3,.9],[6.6,1.1]],{c:kn,n:6});K(f);dreh([[-1.9,3.2,1.5,1.6],[-.6,2.8,1.6,1.4],[1,1.2,1.2,0]],{c:kn,n:7})}
  // Kopf: langer Hirschschaedel mit Glutaugen, Riesengeweih mit Seelenflammen und Moos an den Sprossen
  {const gl=farb(Q.col(C.wg||'#4dff9a'),1.6),schw='#0c100a',gw='#a08a5e',gw2='#cbb88a',S2=[-1,1];
   K(HD);G(.08);kug(-.6,8,0,5.4,4.9,5.2,kn,{n:13,m:7});
   orte([2.4,6.4,0],rot(0,.5,0),()=>{G(.08);orte([0,0,0],XY,()=>dreh([[-1,4,4.5],[2.6,3.3,3.7],[6,2.5,2.7],[9,2.1,2.5],[11,1.5,2.1],[11.8,.4,.8]],{c:kn,n:11,sh:[.85,1.12]}));G(0);for(const s of S2){rohr([[4.6,2.2,s*1],[7.4,1.9,s*.9],[10.2,1.4,s*.8]],[.2,.6,.3],schw,5);rohr([[1,3.6,s*.8],[4,3,s*.2]],[.2,.16],'#8d7c56',4)}
    G(.1);rohr([[1,-3.6,0],[6,-3.4,0],[10.6,-2.6,0]],[2.4,1.7,.7],kn2,8);for(const s of S2)for(let i=0;i<5;i++)rohr([[3+i*1.6,-1.6,s*(2.3-i*.16)],[3.1+i*1.6,-2.9,s*(2.2-i*.16)]],[.6,.35],'#fff8e2',4)});
   for(const s of S2){G(0);orte([3.4,8.3,s*3],rot(s*-.5,0,s*-.3),()=>kug(0,0,0,1.5,1.7,1.9,schw,{n:9,m:5}));G(2);kug(4.6,8.1,s*3.1,.7,.95,.9,gl,{n:7,m:4});G(.08);W.brau(s,()=>rohr([[5.4,9.6,s*1],[4.8,10.4,s*3],[2.2,9.8,s*5]],[.8,1.1,.5],kn,6));kug(2.2,5.4,s*3.9,2,1.3,1.2,kn,{n:7,m:4});
    const A=[[-.6,11.4,s*2.8],[-1.6,14.6,s*6],[-1.4,18,s*9.6],[.2,22.4,s*11.8],[2.6,27,s*11.4]];G(.15);rohr(A,[1.7,1.5,1.3,1,.06],gw,7);for(const[a,b,c]of[[A[1],[2.6,16.4,s*6.8],[5.2,19.6,s*6.4]],[A[2],[-3,20.6,s*13],[-2.6,24,s*15.6]],[A[2],[1.6,20.4,s*8.4],[2.8,24.4,s*7.2]],[A[3],[-1.4,25.4,s*14],[-1.6,28.6,s*15]]])rohr([a,b,c],[1.1,.85,.05],gw2,5);
    G(2);for(const p of[[5.2,19.8,s*6.4],[-2.6,24.2,s*15.6],[2.6,27.2,s*11.4]])dreh([[p[1]-1,.3,.3,p[0],p[2]],[p[1]+.4,1,1,p[0],p[2]],[p[1]+3.4,.05,.05,p[0]-.8,p[2]]],{c:gl,n:6});
    G(0);for(const[p,l]of[[A[2],4.6],[[-1.5,16.2,s*7.8],3.4],[A[1],3.8]])rohr([[p[0],p[1]-.8,p[2]],[p[0]-.2,p[1]-l*.6,p[2]+.2],[p[0],p[1]-l-1,p[2]]],[.9,.75,.05],l>4?moos:'#6f9c46',4)}
   G(2);orte([5.4,10.4,0],null,()=>rohr([[0,1.6,0],[.5,0,0],[.5,-1.8,0]],[.1,.5,.1],gl,4))}
  // Seelenflamme
  K(SHD);G(2);dreh([[0,.4],[1.6,2.3],[3.4,2.5],[5.6,1.5,1.4,.3],[8.6,.1,.1,-.4]],{c:g0,n:8});G(2);dreh([[.9,.3],[2.2,1.5,1.5,1.2],[3.6,1.4,1.4,1.3],[5.4,.1,.1,.9]],{c:'#f2fff2',n:6});
  // Sense: knochiger Schaft, grosses Blatt mit leuchtender Schneide, Schaedel am Ansatz
  K(WPN);G(0);dreh([[-16,1],[-4,1.2],[8,1.05],[22,1.3]],{c:'#5a4632',n:7});for(const y of[-12,-5,5,12])kug(0,y,0,1.6,1,1.6,kn2,{n:6,m:3});G(1);dreh([[-18.6,.1],[-16.6,1.5],[-15,1.2]],{c:eis,n:6});dreh([[18.4,1.9],[21,2.3],[25.4,1.7]],{c:eis2,n:8});
  klinge([[-2.6,24.8,-1,19.4,.9],[3,28.2,3.4,21.4,1],[9,29,8.6,22.2,.95],[15,26.6,13.6,20.6,.8],[19.8,21.6,17.8,17,.55],[22.6,14,22,13.6,.1]],'#8c97b2',C.wg?Q.mixh('#eef4ff',C.wg,.45):'#eef4ff');G(2);for(const z of[-1.25,1.25])rohr([[1,25,z],[6.6,26.4,z],[12.6,24.8,z*.85]],[.25,.65,.2],g0,4);orte([.6,22,0],null,()=>tot(kn,.8,0,0,2.4));G(1);rohr([[-1.6,23,0],[-5.4,25.4,0],[-8.4,24.4,0]],[1.4,1,.1],eis,5);
  W.umhang(cape,ton(cape,.5),gr)};
 W.neu(5);
 // ============================================================ PRINZESSIN (Spielart Prinzessin, D.pr). Ballkleid in der Teamfarbe, langer Zopf, Krone. Zu Hause, getragen, am Boden
 D.pr={hh:12.4,ta:2.2,ha:9.4,kh:18,sh:[7.4,4.7],bm:4.8,oa:5.2,ua:5.4,hw:1.9,os:5,us:5.2,kn:1.9,ro:4,kl:1,takt:2.2,zier:false,fx:false,
  art:(p,art)=>p.getr?'getragen':p.liegt?'boden':art==='sieg'||art==='verloren'?art:'steh',
  zusatz(c){const{S,art}=c;bahnen(c,4,art==='boden'?.62:art==='getragen'?.1:0);pendel(c,'zo',c.we(add(c.ko,ap(c.Mk,[-5,2.4,0]))),ZUS+4,3,4.6,{d:.88,weg:c.lieg||art==='boden'?null:vorn(c,6.6,-1)})}};
 {const m=satz({H:[0,0,0],y:[0,.02,0],c:[0,-.04,0],n:[0,-.22,0],R:[4.6,-4.6,4.2],L:[4.6,-4.6,-4.2],W:[0,1,0],E:[1,0,0],N:[0,0,-1],A:[.4,0,2,0],B:[-.8,0,-2,0],s:[1,0,0]}),I=m({}),
   WI=m({H:[0,.6,0],y:[0,0,.04],c:[.1,-.08,.06],n:[0,-.3,.1],R:[3,10,8.4],L:[3.4,-5,-5],s:[1.03,0,0]}),KN=m({H:[-1,-4.6,0],y:[0,.14,0],c:[0,.12,0],n:[0,.22,0],R:[3,-4.6,9.4],L:[3,-4.6,-9.4],A:[3.4,0,2.2,0],B:[-6,1,-2.4,.7],s:[.97,0,0]}),
   GE=m({H:[0,0,0],y:[0,.3,0],c:[0,.42,0],n:[0,-.5,0],R:[8,3,5],L:[8,3,-5],A:[-2,0,2,0],B:[-2,0,-2,0],s:[1,-1.57,0]}),
   BO=m({H:[-2,-8.6,0],y:[0,-.04,0],c:[0,.1,0],n:[0,-.34,0],R:[3,8.4,8],L:[6,-5,-5.4],A:[6,.6,3,-.4],B:[5,.6,-3.4,-.4],s:[1,0,0]}),
   JU=m({H:[0,1,0],c:[0,-.14,0],n:[0,-.2,0],R:[7,7.4,1.2],L:[7,7.4,-1.2],s:[1.04,0,0]}),TRA=m({H:[0,-1,0],y:[0,.12,0],c:[0,.34,0],n:[0,.4,0],R:[6.6,4.6,2],L:[6.6,4.6,-2],s:[.97,0,0]});
  BEW.pr=(art,p,S,w)=>{const t=w.tk,b=sin(t*.06);
   if(art==='getragen'){const k=sin(t*.42),l=Math.max(0,k),h=Math.max(0,-k);S.dx=-21;return plus(GE,{A:[-9*l,5*l,0,1.2*l],B:[-9*h,5*h,0,1.2*h],R:[3*h,-4*h,0],L:[3*l,-4*l,0],n:[.4*sin(t*.16),0,0],y:[0,0,.06*k],c:[.1*k,0,0]})}   // strampelt und trommelt
   S.dx=0;
   if(art==='boden'){const u=sin(t*.26);return plus(BO,{R:[0,.4*u,2.6*u],c:[.04*u,.03*b,.05*u],n:[.2*sin(t*.05),0,.08*u]})}   // sitzt im Kleid und winkt nach Hilfe
   if(art==='sieg'){const u=(t-S.t0)*.2,h=Math.max(0,sin(u)),k=sin(u*3);return plus(JU,{H:[0,7*h,0],A:[-1*h,7*h,0,.6*h],B:[-2*h,7*h,0,.7*h],R:[0,0,1.8*Math.max(0,k)],L:[0,0,-1.8*Math.max(0,k)],s:[-.07*(1-h),0,0]})}   // huepft und klatscht
   if(art==='verloren')return plus(spur([[0,I],[14,TRA,weich]],t-S.t0),{c:[0,.05*Math.abs(sin(t*.2)),0],H:[0,-.4*Math.abs(sin(t*.2)),0]});
   let Z=plus(I,{H:[0,.25*b,.5*sin(t*.03)],y:[.12*sin(t*.03),0,0],n:[.25*sin(t*.017),0,.04*b],R:[0,.2*b,0],L:[0,.2*b,0]});const i=S.idle%360;
   if(i>90&&i<160){const u=weich(klemm(Math.min((i-90)/12,(160-i)/14),0,1));Z=mi(Z,plus(WI,{R:[0,0,2.8*sin(i*.34)]}),u)}else if(i>240&&i<310)Z=mi(Z,KN,weich(klemm(Math.min((i-240)/20,(310-i)/20),0,1)));return Z}}   // winkt, macht einen Knicks
 FIG.pr=C=>{const rt=Q.col(C.col)[0]>Q.col(C.col)[2],kl=ton(C.col,1.15),hell=ton(C.col,1.9),tief=ton(C.col,.6),weiss='#fff6f8',rosa='#ff9ac8',haut='#f6c8a4',gold='#f2b01e',gold2='#a8641a',haar=rt?'#a04a20':'#ffe6a8',haar2=rt?'#70300f':'#e8bc68';
  // Kleid: Glocke mit heller Schuerze und Ruesche
  G(0);const n=W.fein<1?12:20;glocke(4,[[3.4,3,3.4,0],[.8,4.6,5,.06],[-3,7.4,7.8,.45],[-7.4,9.4,9.8,.85],[-10.4,10.6,11,1]],n,[0,.9],.04,(i,j)=>{const d=Math.min(i%n,n-i%n);return d<=n/10?Q.col(j===4?rosa:weiss):j===4?Q.col(weiss):j===3?farb(i%2?kl:hell,.9):farb(i%2?kl:hell,[.8,1,1.02][j])});
  K(HIP);G(0);dreh([[1.6,3.9,4.3],[3.6,3.4,3.8]],{c:rosa,n:12,auf:1});for(const s of[-1,1]){dreh([[1,.3,.9,-4.6,s*.8],[3,.8,1.9,-4.8,s*2.4],[4.6,.2,.6,-4.8,s*3.6]],{c:rosa,n:6});dreh([[-5.6,.2,1.2,-6.6,s*2.2],[2,.3,.6,-4.5,s*.5]],{c:rosa,n:5})}
  // Mieder, Ausschnitt, Brosche
  K(CH);const RU=[[-1,3,3.4],[2.4,3.5,4.1],[5.4,4.2,5],[7.6,3.6,4.8]];dreh(RU,{c:kl,n:12,sh:[.85,1.15]});dreh([[7.2,3.5,4.7],[8.8,2.3,3],[10.4,1.5,1.6]],{c:haut,n:10});dreh([[6.9,4.1,5.3],[7.9,3.9,5.1]],{c:weiss,n:12,auf:1});streif(y=>profil(RU)(y).map(v=>v+.1),[[-1,0],[6.6,0]],.01,weiss);for(const y of[.6,2.6,4.6])rohr([[profil(RU)(y)[0]+.1,y,-1.3],[profil(RU)(y)[0]+.5,y+.5,0],[profil(RU)(y)[0]+.1,y,1.3]],.38,weiss,4);G(1);kug(4.2,7.4,0,.8,1.1,1.1,gold,{n:8,m:4});G(2);kug(4.8,7.4,0,.5,.6,.6,rosa,{n:6,m:3});
  // Arme: Puffaermel, lange weisse Handschuhe
  for(const[a,f,h]of AR){K(a);G(0);kug(0,.4,0,3,2.9,3,hell,{n:10,m:5});dreh([[2.6,2.1],[3.5,2.1]],{c:weiss,n:9,auf:1});dreh([[3,1.35],[5.4,1.2]],{c:haut,n:8});K(f);dreh([[-.9,1.7],[.2,1.75]],{c:rosa,n:8,auf:1});dreh([[-.8,1.4],[2.4,1.4],[5.4,1.15]],{c:weiss,n:8});K(h);kug(0,0,0,1.7,1.7,1.7,weiss,{n:8,m:5})}
  for(const[t,s,f]of BE){K(t);dreh([[0,1.5],[5,1.3]],{c:haut,n:6});K(s);dreh([[0,1.4],[5,1]],{c:weiss,n:6});stiefel(f,.5,rosa,gold2)}
  // Kopf: grosse Augen, rote Wangen, volles Haar
  K(HD);G(0);kug(.5,5,0,5,5.2,5,haut,{n:14,m:8});kug(5.4,4.2,0,.6,.5,.6,ton(haut,.92),{n:6,m:3});for(const s of[-1,1]){kug(4.6,5.6,s*2.1,.9,1.55,1.15,'#ffffff',{n:8,m:5});kug(5.2,5.5,s*2,.55,1.2,.85,rt?'#2a7a4a':'#2a5ac0',{n:7,m:4});kug(5.6,5.4,s*1.95,.3,.7,.5,'#14101a',{n:6,m:3});kug(5.75,6,s*1.75,.2,.3,.25,'#ffffff',{n:4,m:2});rohr([[5.2,7,s*.9],[5.05,7.4,s*2.2],[4.1,6.9,s*3.5]],[.3,.45,.15],haar2,4);kug(4.6,3.4,s*3,.5,.6,.9,'#ff9a9a',{n:6,m:3})}rohr([[5.05,2.5,-1],[5.35,2.1,0],[5.05,2.5,1]],[.2,.42,.2],'#d8324a',5);
  kug(-1.3,6.4,0,5.7,5.8,6,haar,{n:14,m:8});for(const s of[-1,1]){dreh([[-3.4,.2,.2,1.4,s*5.4],[-1,1.3,1.3,1.6,s*5.6],[2.6,1.7,1.6,.8,s*5.2],[7,1.6,1.4,1.6,s*4.2]],{c:haar,n:7});rohr([[2.4,10.6,s*.2],[4,9.9,s*2.2],[3.2,8,s*4.6],[1.4,5.6,s*5.5]],[1.3,1.2,1.2,.4],haar,6);G(1);kug(1.4,-3.9,s*5.4,.7,.9,.7,gold,{n:6,m:3});G(0)}
  // Krone
  G(0);dreh([[9.8,4.5,4.7],[10.6,4.7,4.9]],{c:rosa,n:14,auf:1});G(1);dreh([[10.4,4.4,4.6],[12,4.7,4.9]],{c:gold,n:14,auf:1});dreh([[11.8,4.1,4.3],[10.2,4,4.1]],{c:gold2,n:14,auf:1});for(let i=0;i<6;i++){const a=i*TAU/6,c=cos(a),d=sin(a);G(1);rohr([[c*4.4,11.4,d*4.6],[c*5,i?14.6:16.2,d*5.2]],[1.4,.15],gold,5);kug(c*5,i?14.8:16.4,d*5.2,.65,.65,.65,gold,{n:6,m:3});G(2);kug(c*4.8,11,d*5,.4,.7,.7,i%2?'#8af0ff':'#ff7ab8',{n:6,m:3})}
  for(let i=0;i<3;i++){K(ZUS+4+i);G(0);dreh([[-.6,1.5,1.7],[1.6,2.6-i*.3,2.9-i*.3],[3.8,2.2-i*.3,2.4-i*.3],[5,1.2,1.3]],{c:i%2?haar2:haar,n:9});if(i===2){dreh([[4.2,1.5],[5.4,1.5]],{c:rosa,n:8});dreh([[5.2,1.1],[7,1.5],[9.4,.1]],{c:haar,n:7})}}};
 W.neu('pr');
})();
