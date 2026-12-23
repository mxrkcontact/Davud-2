// Fallen Thrones - NEUE 3D-HELDEN 6 bis 11: Lyra, Seraphine, Voltar, Sylva, Zephira, Ogruk. Figur und eigene Bewegungen, nur Bild, nie Spielregel
// =====================================================================================
// Baukasten: H3N.W (Ende von helden3d_neu.js). Je Held D[ci] Masse, BEW[ci] Bewegungen, FIG[ci] Figur, dann W.neu(ci).
// Hier oben das gemeinsame Werkzeug: Gesicht, Haare, Klingen, schwingender Rock, zweite Waffe, Lidschlag, Zierrat der Entwicklungen.
// Pose: N ist bei diesen Helden die Richtung der ZWEITEN Waffe (linke Hand), ein Schild traegt keiner.
const H3B=(()=>{
 if(typeof H3N==='undefined'||!H3N)return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,GND,ORB,ZUS,CAP,Q,add,sub,mul,dot,crs,len,nrm,quer,mix,klemm,ap,mm,rot,orte,tx,ecke,dr,farb,dreh,kug,rohr,umhang,flach,hol,mi,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG}=W;
 const an=(k,g=0)=>{W.K=k;W.GL=g},TAU=6.28318,SEI=[-1,1],AUG=ZUS+7,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hell=(c,f)=>farb(Q.col(c),f),dk=hell;
 // ---------------------------------------------------------- FORMEN
 // E = Kopf oder Koerper als Ellipsoid {x,y,z,rx,ry,rz}: flache Farbflecken liegen genau auf der Flaeche
 const auf3=(E,z,y,d)=>{const u=(y-E.y)/E.ry,v=(z-(E.z||0))/E.rz;return[E.x+E.rx*Math.sqrt(Math.max(.01,1-u*u-v*v))+d,y,z]};
 function fleck(E,P,d,c){W.neuesTeil();const k=Q.col(c),L=P.map(p=>tx(auf3(E,p[0],p[1],d)));let z=0,y=0;for(const p of P){z+=p[0]/P.length;y+=p[1]/P.length}const m=tx(auf3(E,z,y,d)),I=tx([E.x,E.y,E.z||0]);for(let i=0;i<L.length;i++)dr(m,L[i],L[(i+1)%L.length],k,k,k,I)}
 function band(E,A,B,d,c){W.neuesTeil();const k=Q.col(c),a=A.map(p=>tx(auf3(E,p[0],p[1],d))),b=B.map(p=>tx(auf3(E,p[0],p[1],d))),I=tx([E.x,E.y,E.z||0]);for(let i=0;i<a.length-1;i++){dr(a[i],a[i+1],b[i+1],k,k,k,I);dr(a[i],b[i+1],b[i],k,k,k,I)}}
 const ov=(z,y,w,h,n=10)=>{const L=[];for(let i=0;i<n;i++)L.push([z+Math.cos(i/n*TAU)*w,y+Math.sin(i/n*TAU)*h]);return L};
 // Auge: Weiss, Iris, Pupille, Lichtpunkt und kraeftiger Lidstrich. o: z Abstand, y Hoehe, w/h Groesse, iris, leucht = leuchtende Iris, schraeg = Winkel des Lids
 const merk=(E,s,o)=>{const R=W.GREC;if(R&&(W.K===HD||W.K===AUG))R.au.push({E,s,z:o.z,y:o.y,w:o.w,h:o.h,lid:o.lid,X0:tx([1,2,3]).some((v,i)=>Math.abs(v-i-1)>1e-6)})};   // Augen merken: dort sitzen Brauen, Mund und K.o.-Augen (helden3d_gefuehl.js)
 function auge(E,s,o){merk(E,s,o);const{z,y,w,h}=o,n=W.fein<1?8:12,sch=o.schraeg??.35,zi=s*(z-.12*w);W.GL=0;fleck(E,ov(s*z,y,w,h,n),.22,o.weiss||'#fbf6ee');W.GL=o.leucht?2:0;fleck(E,ov(zi,y-.1*h,w*.7,h*.78,n),.34,o.iris);W.GL=0;fleck(E,ov(zi,y-.12*h,w*.36,h*.46,8),.46,o.pupille||'#14080c');W.GL=2;fleck(E,ov(zi+w*.22,y+h*.3,w*.24,h*.22,6),.58,'#ffffff');
  W.GL=0;const A=[],B=[];for(let i=0;i<=6;i++){const t=i/6,u=-1+2*t,zz=s*z+s*u*w*1.16,yy=y+Math.sqrt(Math.max(0,1-u*u*.72))*h*.92+u*sch;A.push([zz,yy+h*(.1+.24*t)]);B.push([zz,yy-h*.12])}band(E,A,B,.5,o.lid||'#150a0e')}
 const braue=(E,s,z,y,w,h,kipp,c,d=.3)=>{const k0=W.K;W.K=W.bb(s);if(W.GREC)W.GREC.br=1;band(E,[[s*(z-w),y+h-kipp],[s*z,y+h*1.3],[s*(z+w),y+h*.7+kipp]],[[s*(z-w),y-h*.5-kipp],[s*z,y],[s*(z+w),y+kipp]],d,c);W.K=k0};   // Brauen haengen an eigenen Knochen (Ausdruck, helden3d_gefuehl.js)
 const mund=(E,y,w,h,c,kr=.35)=>band(E,[-1,-.5,0,.5,1].map(u=>[u*w,y+u*u*kr+h*(1-u*u)*.5]),[-1,-.5,0,.5,1].map(u=>[u*w,y+u*u*kr-h*(1-u*u)*.5-.12]),.26,c);
 // ---- Ernste Gesichter (Lyra, Seraphine, Voltar, Sylva, Zephira): kantiger Kopf, schmale schraege Augen im Schatten, keine Kulleraugen
 // Kopf mit Kinn, Nasenruecken und Wangenschatten. o: kinn [vor, breit], nase Dicke, wange Farbe des Schattens
 function kopf(E,haut,o={}){const[kv,kb]=o.kinn||[2.2,2.3],na=o.nase??.62;kug(E.x,E.y,0,E.rx,E.ry,E.rz,haut,{n:18,m:11,sh:[.93,1.05]});kug(E.x+kv,E.y-5.1,0,2.8,1.9,kb,dk(haut,.97),{n:10,m:5,e:.85});
  const f=E.x+E.rx;rohr([[f-.35,E.y+.9,0],[f+.35,E.y-.7,0],[f+.75,E.y-1.7,0],[f-.1,E.y-2.2,0]],[na*.5,na*.75,na,na*.5],dk(haut,.96),6);for(const s of SEI)fleck(E,[[s*5.1,E.y-1.1],[s*4.6,E.y-2.2],[s*2.9,E.y-4],[s*3.4,E.y-2.5]],.14,o.wange||dk(haut,.72))}
 // Auge: mandelfoermig, aussen hoch, schweres Lid. o: z, y, w, h, iris, schraeg, lid, hoehle (Schatten drumherum), weiss, schlitz = Katzenpupille, blind = ohne Pupille
 function blick(E,s,o){merk(E,s,o);const{z,y,w,h}=o,sch=o.schraeg??.4,P=(u,v,f=1)=>[s*(z+u*w*f),y+v*h*f+u*sch*f];W.GL=0;if(o.hoehle)fleck(E,[[-1.15,-.2],[-.7,1.5],[.3,1.9],[1.35,1.3],[1.3,-.2],[.5,-1.35],[-.5,-1.2]].map(q=>P(...q)),.12,o.hoehle);
  fleck(E,[[-1,-.35],[-.55,.5],[.2,.72],[1.05,.45],[.6,-.4],[-.2,-.72]].map(q=>P(...q)),.24,o.weiss||'#e9e2da');W.GL=2;fleck(E,ov(s*(z-.1*w),y-.04*h,w*.46,h*.74,W.fein<1?6:9),.36,o.iris);W.GL=0;if(!o.blind)fleck(E,ov(s*(z-.1*w),y-.04*h,w*(o.schlitz?.1:.2),h*(o.schlitz?.66:.36),6),.46,'#0c060a');
  band(E,[-1.2,-.5,.2,.8,1.45].map((u,i)=>P(u,[.1,1.05,1.3,1.15,1.1][i])),[-1.2,-.5,.2,.8,1.45].map((u,i)=>P(u,[-.45,.22,.42,.3,.5][i])),.54,o.lid||'#150a0e');band(E,[-.8,0,.9].map((u,i)=>P(u,[-.42,-.6,-.2][i])),[-.8,0,.9].map((u,i)=>P(u,[-.62,-.95,-.5][i])),.4,o.lid||'#150a0e')}
 // Schmaler, harter Mund; Mundwinkel nach unten
 const hart=(E,y,w,c,k=.3,d=.34)=>band(E,[-1,-.4,0,.4,1].map(u=>[u*w,y-u*u*k+d*(1-u*u)]),[-1,-.4,0,.4,1].map(u=>[u*w,y-u*u*k-d*(1-u*u)*.6-.1]),.28,c);
 // Haarstachel oder Dorn: von a ueber b nach c, laeuft spitz aus
 const zacke=(a,b,c,r,f,n=5)=>rohr([a,b,c],[r,r*.72,.05],f,n);
 // Haarkappe: R = [[Hoehe, Abstand, Oeffnung vorn (Winkel), Radius statt Kopfform]], Straehnen durch Wellen
 function kappe(E,R,c,o={}){W.neuesTeil();const n=Math.round((o.n||20)*(W.fein<1?.7:1)),k=Q.col(c),w=o.w??.35,S=R.map(([y,d,a,r],j)=>{const u=(y-E.y)/E.ry,f=r!==undefined?r:Math.sqrt(Math.max(0,1-u*u)),L=[];for(let i=0;i<=n;i++){const t=mix(a,TAU-a,i/n),q=d+(i%2?w:-w*.5)*(f>.1?1:0);L.push({p:tx([E.x+Math.cos(t)*(E.rx*f+q),y,(E.z||0)+Math.sin(t)*(E.rz*f+q)]),k:farb(k,mix(.78,1.16,j/(R.length-1))*(i%2?1.07:.9))})}return{L,m:tx([E.x,y,E.z||0])}});
  for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const A=S[j].L,B=S[j+1].L,m=mul(add(S[j].m,S[j+1].m),.5);dr(A[i].p,A[i+1].p,B[i+1].p,A[i].k,A[i+1].k,B[i+1].k,m);dr(A[i].p,B[i+1].p,B[i].p,A[i].k,B[i+1].k,B[i].k,m)}}
 // Klinge entlang y: P = [[y, x hinten, x vorn (Schneide), halbe Dicke]], c Ruecken, cs Schneide, m = Lage des Grats. Die Kontur laeuft in einem Zug um die Schneide
 function klinge(P,c,cs,o={}){const a=Q.col(c),b=Q.col(cs),m0=o.m??.45,nt=v=>sub(tx(v),tx([0,0,0]));for(const s of SEI)for(const[teil,k]of[[0,a],[1,b]])for(let j=0;j<P.length-1;j++){const q=i=>{const[y,h,v,d]=P[i],m=mix(h,v,m0),e=i===P.length-1?[0,1,0]:0;return teil?[[[m,y,s*d],e||[0,0,s]],[[v,y,0],e||[1,0,s*.12]]]:[[[h,y,0],e||[-1,0,s*.12]],[[m,y,s*d],e||[0,0,s]]]},[A,B]=q(j),[F,E]=q(j+1),f=farb(k,s>0?1:.88);
   for(let t of[[A,B,E],[A,E,F]]){let n=crs(sub(t[1][0],t[0][0]),sub(t[2][0],t[0][0]));if(n[2]*s<0){t=[t[0],t[2],t[1]];n=mul(n,-1)}n=nrm(nt(n));for(const v of t)ecke(tx(v[0]),f,n,nrm(nt(v[1])))}}}
 const ring=(y,r,d,c,n=10,rz)=>dreh([[y-d,r,rz||r],[y+d,r,rz||r]],{c,n});
 // Rock: haengt an der Huefte und an vier Schwenkern (vorn, rechts, hinten, links ab Knochen b). P = [[y, rx, rz, wie stark er schwingt, Farbe]], a0/a1 Schlitz vorn, zack = Saum
 function rock(b,P,c,o={}){const n=Math.round((o.n||20)*(W.fein<1?.7:1)),a0=o.a0??0,a1=o.a1??TAU,kn=W.K,fal=o.fal??.3,ki=o.innen&&Q.col(o.innen);
  const S=P.map(([y,rx,rz,w,f],j)=>{const k=Q.col(f||c),L=[],v=P[Math.max(0,j-1)],u0=P[Math.min(P.length-1,j+1)],st=(u0[1]-v[1])/Math.max(.1,v[0]-u0[0]);for(let i=0;i<=n;i++){const u=i/n,t=mix(a0,a1,u),co=Math.cos(t),si=Math.sin(t),q=1+(i%2?fal:-fal)*.12*w,saum=j===P.length-1,z=saum&&o.zack?o.zack(u,i):0,g=[Math.max(0,co),Math.max(0,si),Math.max(0,-co),Math.max(0,-si)],s=g[0]+g[1]+g[2]+g[3],B=[[kn,1-w]];g.forEach((v,e)=>{if(v>.001)B.push([b+e,v/s*w])});
     L.push({p:[(o.x||0)+co*rx*q,y+z,si*rz*q],n:nrm([co*rz,st*Math.max(rx,rz)*.8,si*rx]),g:nrm([co,saum?-.7:0,si]),B,k:farb(k,mix(1.1,.86,j/(P.length-1))*(i%2?1.06:.92))})}return L});
  for(const s of ki?[1,-1]:[1])for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const A=S[j],B=S[j+1];for(const t of[[A[i],A[i+1],B[i+1]],[A[i],B[i+1],B[i]]]){const V=t.map(q=>s>0?q.p:[q.p[0]*.955,q.p[1]+.05,q.p[2]*.955]),nn=crs(sub(V[1],V[0]),sub(V[2],V[0])),id=dot(nn,t[0].n)*s<0?[0,2,1]:[0,1,2];for(const e of id)ecke(V[e],s>0?t[e].k:farb(ki,j?.8:1),mul(t[e].n,s),t[e].g,t[e].B)}}}
 // Haarstrang an der Kette (busch): r = [Tiefe, Breite], prof(v) = Dicke von Wurzel (0) bis Spitze (1), a -> b Farbverlauf
 function strang(a,b,r,prof,o={}){const n=W.fein<1?6:o.n||9,q=W.fein<1?7:o.q||12,A=Q.col(a),C=Q.col(b),B0=W.CRE;an(HD);W.neuesTeil();const pt=(v,t)=>{const x=v*3,i=Math.min(2,x|0),f=x-i,d=prof(v);return[[Math.cos(t)*r[0]*d,0,Math.sin(t)*r[1]*d*(1+(o.welle||0)*Math.sin(v*16))],[[B0+i,1-f],[B0+i+1,f]]]};for(let j=0;j<q;j++)for(let i=0;i<n;i++){const v=j/q,V=(j+1)/q,t=i/n*TAU,U=(i+1)/n*TAU;for(const[x,y]of[[v,t],[V,U],[v,U],[v,t],[V,t],[V,U]]){const e=pt(x,y),f=klemm((x-.35)*1.6,0,1),k=[0,1,2].map(c=>mix(A[c],C[c],f)*((Math.round(y/TAU*n)%2)?1.16:.88));ecke(e[0],k,nrm([Math.cos(y)*r[1],0,Math.sin(y)*r[0]]),[Math.cos(y),x>.99?-.8:0,Math.sin(y)],e[1])}}}
 // Fluegel, Kronen, Hoerner, Flammen ... der Entwicklungen. m = {k: Kopf oben, r: Kopfbreite, s: [Hoehe, Breite] der Schulter im Brustraum}
 function zier(C,m){const gc=C.glow||'#ffe080',K0=W.K;
  if(C.spikes)for(const[b,s]of[[UAR,1],[UAL,-1]]){an(b,.6);for(const[x,y,l]of[[1.6,1,5.6],[-2,.8,5],[0,-1.8,6.4]])orte([x,y,0],null,()=>rohr([[0,0,0],[x*.5,-l*.35-.6,s*l*.45],[x*.7,-l*.9-1,s*l*.7]],[1.5,.9,.08],'#e0d8c4',6))}
  if(C.fur){an(CH);for(let i=0;i<11;i++){const t=i/11*TAU+.2;kug(Math.cos(t)*m.s[1]*.66-.6,m.s[0]+1.2+(i%2)*.8,Math.sin(t)*m.s[1]*1.02,2.5,2.1,2.5,i%2?'#7a5a36':'#5c4226',{n:7,m:4})}}
  if(C.mark==='halo'){an(HD,2);const L=[];for(let i=0;i<=18;i++)L.push([Math.cos(i/18*TAU)*6.4-.6,m.k+3.4,Math.sin(i/18*TAU)*6.4]);rohr(L,.7,Q.hot(gc,1.1),5)}
  if(C.mark==='crown'){an(HD,1);dreh([[m.k-3.4,m.r*.82],[m.k-1.4,m.r*.86]],{c:'#f0c040',n:12,auf:1});for(let i=0;i<6;i++){const t=i/6*TAU;rohr([[Math.cos(t)*m.r*.82,m.k-2,Math.sin(t)*m.r*.82],[Math.cos(t)*m.r*.95,m.k+2.4,Math.sin(t)*m.r*.95]],[1.3,.1],'#ffd860',5)}}
  if(C.mark==='flames')for(const[b,x,y,z,f]of[[CH,-1,m.s[0]+2,m.s[1],1],[CH,-1,m.s[0]+2,-m.s[1],1],[HD,-2,m.k-1,0,1.3]]){an(b,2);for(const i of[-1,0,1])rohr([[x+i*1.8,y,z],[x+i*2.2-1,y+3*f,z],[x+i*1.2-2.6,y+(7-Math.abs(i)*2.4)*f,z]],[1.7*f,1.3*f,.1],i?Q.hot(gc,1.1):'#fff6c0',6)}
  if(C.mark==='eyes'){an(HD,2);for(const s of SEI)rohr([[m.r*.86,m.a||6.4,s*3.4],[m.r*.5,(m.a||6.4)+.8,s*(m.r+.6)],[-m.r*.7,(m.a||6.4)+2.2,s*(m.r+1.4)]],[.8,.6,.05],Q.hot(gc,1.1),5)}
  if(C.horns){an(HD,.4);for(const s of SEI)rohr([[.6,m.k-3,s*m.r*.55],[.2,m.k+.4,s*m.r*1.05],[1.6,m.k+5.4,s*m.r*1.2]],[1.7,1.2,.1],C.horns,7)}
  if(C.wings&&!m.fl){an(CH,2);for(const s of SEI)for(let i=0;i<4;i++)rohr([[-4,m.s[0]-1-i*2,s*2.5],[-8-i,m.s[0]+5-i*4,s*(11-i)],[-10-i*1.5,m.s[0]+8-i*6.4,s*(19-i*2.6)]],[1,1.5,.1],Q.hot(gc,.9),5)}
  if(C.sigil){an(GND,2);for(const[a,b]of[[11.4,12.4],[16.4,17.6]]){W.neuesTeil();const c=Q.hot(C.sigil,1.6);for(let i=0;i<24;i++){const t=i/24*TAU,u=(i+1)/24*TAU,p=(w,r)=>[Math.cos(w)*r,.9,Math.sin(w)*r];dr(p(t,a),p(u,a),p(u,b),c,c,c,[0,-9,0]);dr(p(t,a),p(u,b),p(t,b),c,c,c,[0,-9,0])}}}
  if(C.orbs){an(ORB,2);for(let i=0;i<3;i++)kug(Math.cos(i*2.094)*16,0,Math.sin(i*2.094)*16,2.2,2.2,2.2,Q.hot(C.orbs,1.8),{n:8,m:5})}W.K=K0}
 // ---------------------------------------------------------- FREIE KNOCHEN
 // Zweite Waffe in der linken Hand: zeigt nach N, bleibt ueber dem Boden
 function zweite(x,i,kl){let Y=x.Zs;if(!x.lieg&&x.wl[1]+kl*Y[1]<1.2){const u=klemm((1.2-x.wl[1])/kl,-1,1),l=Math.hypot(Y[0],Y[2])||1,q=Math.sqrt(1-u*u)/l;Y=[Y[0]*q,u,Y[2]*q]}const e=hol(x.S.v,'E'),X=quer(ap(x.Mc,[e[0],e[1],-e[2]]),Y),F=[X,Y,crs(X,Y)];x.setz(HAL,F,x.wl);x.setz(i,F,x.wl);x.s.spitzeL=x.we(add(x.wl,mul(Y,kl)))}
 // Linke Hand folgt einfach dem Unterarm (leere Hand oder Faust)
 function handL(x){const e=x.s.bones[FAL].matrixWorld.elements,h=x.s.bones[HAL].matrixWorld.elements;for(let i=0;i<12;i++)h[i]=e[i]}
 function handR(x){const e=x.s.bones[FAR].matrixWorld.elements,h=x.s.bones[HAR].matrixWorld.elements;for(let i=0;i<12;i++)h[i]=e[i]}
 // Linke Hand am Schaft oder frei
 function handG(x){if(hol(x.S.v,'N')[0]>.5)x.setz(HAL,[x.Xw,x.Yw,crs(x.Xw,x.Yw)],x.wl);else handL(x)}
 // Langer Schaft: rutscht in der Hand nach oben, statt unten im Boden zu stecken
 function schaft(x,l){if(x.lieg||x.art==='ko')return;const u=x.wr[1]-l*x.Yw[1];if(u<.2&&x.Yw[1]>.25)x.setz(WPN,[x.Xw,x.Yw,crs(x.Xw,x.Yw)],add(x.wr,mul(x.Yw,(.2-u)/x.Yw[1])))}
 // Vier Rock-Schwenker: Beine schieben, Tempo und Drehung lassen ihn fliegen
 function rockS(x,b,o={}){const S=x.S,A=hol(S.v,'A'),B=hol(S.v,'B'),H=hol(S.v,'H'),hh=x.B.hh*(x.B.bl||1);if(!S.rk)S.rk=[0,0,0,0,0,0,0,0];const r=S.rk,vo=f=>Math.atan2(f[0]-H[0],hh*.95),se=f=>Math.atan2(Math.abs(f[2])-(x.B.hw+1.5),hh*.95),a=Math.max(vo(A),vo(B)),z=Math.min(vo(A),vo(B)),y=hol(S.v,'y'),dr=Math.abs(wrap(y[0]-(S.yv??y[0])));S.yv=y[0];const fl=klemm((x.dt?dr/x.dt:0)*1.3,0,.95),tr=(o.t??1),zi=[Math.max(.02,a*.8)-klemm(x.vf*.1,-.35,.3)*tr+fl+y[1]*.5,Math.max(0,se(A)*.6)+fl-klemm(x.vs*.12,-.35,.35)*tr,Math.max(.04,-z*.85)+klemm(x.vf*.13,-.2,.5)*tr+fl-y[1]*.5,Math.max(0,se(B)*.6)+fl+klemm(x.vs*.12,-.35,.35)*tr];
  for(let t=0;t<x.dt;t++)for(let i=0;i<4;i++){r[i+4]+=(zi[i]+Math.sin(x.tk*.07+i*1.7)*.02-r[i])*.11;r[i+4]*=.8;r[i]+=r[i+4]}if(x.lieg)for(let i=0;i<4;i++)r[i]=Math.min(r[i],.3);
  const q=[[0,-Math.max(r[0],-.2),0],[0,0,-Math.max(r[1],-.12)],[0,Math.max(r[2],-.2),0],[0,0,Math.max(r[3],-.12)]];for(let i=0;i<4;i++)x.setz(b+i,mm(x.Mh,rot(...q[i])),x.hp)}
 // Lidschlag: die Augen haengen an einem eigenen Knochen und werden flach gedrueckt
 function lid(x,y){const t=(x.tk+x.p.ci*41)%210,a=x.art;let f=t<3?.5:t<6?.1:t<9?.6:t>60&&t<64?.12:1;if(a==='ko')f=x.tk-x.S.ko>5?.1:.5;else if(a==='hit')f=x.p.at<9?.28:.8;else if(a==='verloren')f=.35;else if(a==='ult'||a==='light'||a==='sturm')f=Math.max(f,.82);x.setz(AUG,[x.Mk[0],mul(x.Mk[1],f),x.Mk[2]],add(x.ko,ap(x.Mk,[0,y*(1-f),0])))}
 // ---------------------------------------------------------- BEWEGUNG
 const satz=ST=>{ST=Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[6,-6,8],L:[6,-6,-8],W:[0,1,0],E:[1,0,0],N:[1,0,0],A:[4,0,4,0],B:[-4,0,-4,0],s:[1,0,0]},ST);return o=>flach(Object.assign({},ST,o))};
 // Beine fuer die Laufrichtung: g Weite, h Hub, b halbe Spur
 const beine=(Z,ph,g,h,w,b=4.2,x0=-.5)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,a=schritt(ph,g,h,fx,fz,w.sp),c=schritt(ph+.5,g,h,fx,fz,w.sp),r=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=a[0]+x0;Z[A+1]=a[1];Z[A+2]=b+a[2];Z[A+3]=a[3]*r;Z[B]=c[0]+x0;Z[B+1]=c[1];Z[B+2]=-b+c[2];Z[B+3]=c[3]*r;return Z};
 // Fuesse mit dem Koerper drehen (Pirouette)
 const dreheF=(Z,a)=>{const c=Math.cos(a),s=Math.sin(a);for(const i of[O.A,O.B]){const x=Z[i],z=Z[i+2];Z[i]=x*c+z*s;Z[i+2]=-x*s+z*c}return Z};
 // Nach einer Drehung auf kuerzestem Weg zurueck
 const kurz=S=>{if(S.von&&Math.abs(S.von[O.y])>3.1416){S.von=S.von.slice();S.von[O.y]=wrap(S.von[O.y])}};
 // Zweihandwaffe: N[0] = wie fest die linke Hand am Schaft liegt (0 frei, 1 fest), d = Abstand von der rechten Hand
 const griff=(Z,d)=>{const g=klemm(Z[O.N],0,1);if(g<.01)return Z;Z=Z.slice();const l=Math.hypot(Z[O.W],Z[O.W+1],Z[O.W+2])||1;for(let i=0;i<3;i++)Z[O.L+i]=mix(Z[O.L+i],Z[O.R+i]+Z[O.W+i]/l*d,g);return Z};
 // Bewegungen eines Helden: f = {lauf(S,w), steh(S,w,k), light(k,m,S,w), special, sturm, dash, ult, hit, ko(t), sieg(t), verloren(t)}
 const bew=(ci,IDL,f)=>{const sturz={6:[18],7:[33,1],8:[37],9:[27],10:[46],11:[27,1]}[ci]||[16];BEW[ci]=(art,p,S,w)=>{kurz(S);S.auf=sturz[0];S.vorn=sturz[1]||0;const m=p.mv||{s:5,a:4,r:9},M=art==='ult'?{s:m.s,a:Math.min(m.a,10),r:Math.min(m.r,18)}:m,k=art==='ko'?w.tk-S.ko:art==='sieg'||art==='verloren'?w.tk-S.t0:p.at;const Z=(f[art]||(()=>IDL))(k,{s:M.s,a:M.a,r:M.r,e:M.s+M.a+M.r},S,w,p,S.von||IDL);return D[ci].griff?griff(Z,D[ci].griff):Z}};
 const warte=(S,ab,lang,f)=>{const i=S.idle%(ab+lang+170)-ab;return i>0&&i<lang?f(i,weich(klemm(Math.min(i/16,(lang-i)/18),0,1))):null};

 // ============================================================ 6 LYRA: Blutkorsarin mit zwei Saebeln, Dreispitz, hoher Kragen. Schnell, tief, dreht sich durch alles hindurch
 D[6]={zier:false,kk:.82,bl:1.17,hh:14.6,ta:2.6,ha:11.2,kh:17,sh:[8.3,6.1],bm:5.2,oa:6.7,ua:6.9,hw:2.8,os:7.1,us:7.3,kn:2.2,ro:4,kl:30,wirf:27,takt:2.55,
  busch:[[-5,8.4,0],[-8.8,5.4,0],[-10.6,-.6,0],[-11.2,-8,0]],tuch:{x:-3.4,y:9.4,b:5,w:.9,l:5.4,d:5},
  zusatz(x){zweite(x,ZUS,30);rockS(x,ZUS+1);lid(x,6.1)}};
 {const m=satz({H:[0,-1.4,0],y:[.42,.06,0],c:[.16,.02,0],n:[0,.02,0],R:[9.6,-1.4,5],L:[-4,-4.6,-10.6],W:[.66,.72,.16],E:[.72,-.66,0],N:[-.62,-.28,-.72],A:[5.8,0,2.8,0],B:[-5.6,0,-3.8,.2]}),I=m({}),
   LA=m({H:[-2,-2.6,0],y:[0,.18,0],c:[0,.22,0],R:[7,2.6,-5],L:[5.6,.4,5.4],W:[-.25,.76,-.6],E:[.8,.3,.5],N:[-.25,.76,.6],A:[3,0,3.6,0],B:[-6,0,-4,.2],s:[.92,0,0]}),
   LB=m({H:[4,-2.2,0],y:[0,.2,0],c:[0,.12,0],R:[10.6,1.4,8.6],L:[10.2,.2,-8.8],W:[.78,.06,.62],E:[.6,0,-.8],N:[.78,.06,-.62],A:[8.4,0,3.4,0],B:[-7.6,0,-4,.5],s:[1.07,0,0]}),
   LC=m({H:[4.4,-3,0],y:[0,-.02,0],c:[0,-.16,0],n:[0,.1,0],R:[-1,1.6,13.4],L:[-1.4,1,-13.4],W:[-.42,.3,.86],E:[.8,0,-.5],N:[-.42,.3,-.86],A:[8.8,0,3.4,0],B:[-7.4,0,-4,.6],s:[.98,0,0]}),
   RA=m({H:[-1.6,-3.4,-1],y:[-.75,.16,-.1],c:[-.6,.12,0],R:[-1,-4.6,9.6],L:[-5,-3,-9],W:[-.82,-.3,.48],E:[.3,-.95,0],N:[-.9,-.1,-.4],A:[-5.4,0,3.4,.2],B:[4.4,0,-4,0],s:[.92,0,0]}),
   RB=m({H:[4,-1.4,0],y:[.3,.1,0],c:[.3,.04,0],R:[12.4,3,1],L:[9,-2,-5],W:[.84,.5,-.2],E:[-.4,.9,0],N:[.92,.2,-.3],A:[8.6,0,3,0],B:[-7,0,-4,.5],s:[1.08,0,0]}),
   RC=m({H:[3.6,-1.2,.6],y:[.8,-.06,.08],c:[.6,-.14,.1],R:[4,9.4,2.4],L:[8.4,-1,3],W:[-.4,.84,-.36],E:[-.9,-.4,0],N:[.5,.2,.84],A:[8.4,0,3,0],B:[-6.6,0,-4.4,.6],s:[1.02,0,0]}),
   SA=m({H:[-2.4,-4.6,0],y:[-1,.24,0],c:[-.6,.16,0],R:[6,0,-6],L:[6,-2,5.6],W:[-.3,.5,-.8],E:[1,0,0],N:[-.3,.4,.86],A:[-4,0,3.4,.2],B:[4.4,0,-4,0],s:[.86,0,0]}),
   SB=m({H:[0,-1.6,0],y:[0,.1,0],c:[0,0,0],n:[0,-.05,0],R:[2,1.6,13.2],L:[-2,.6,-13.2],W:[-.16,.1,.98],E:[-1,0,0],N:[.16,.02,-.98],A:[.6,0,1,.35],B:[-5.4,4.2,-3,.8],s:[1.03,0,1]}),
   DV=m({H:[3.4,-5.4,0],y:[.95,.46,.1],c:[.2,.2,0],n:[0,-.28,0],R:[-8.6,.8,8.8],L:[2,2.4,-10.6],W:[-.95,.22,.2],E:[0,-1,0],N:[-.82,.4,-.4],A:[10.6,0,2.6,-.25],B:[-10.4,.6,-3.4,.95],s:[.96,0,0]}),
   DR=m({H:[-2,-4,0],y:[-.2,-.34,0],c:[0,-.1,0],n:[0,.34,0],R:[9.6,1.4,7],L:[9,.4,-7],W:[.5,.7,-.5],E:[.8,-.5,0],N:[.5,.7,.5],A:[7.4,1.4,3.4,-.5],B:[-7.4,0,-3.6,.4]}),
   UA=m({H:[-1.6,-5.4,0],y:[0,.42,0],c:[0,.3,0],n:[0,.3,0],R:[5,-5,-5],L:[5,-6,5],W:[-.5,-.1,-.86],E:[.8,0,0],N:[-.5,-.1,.86],A:[3.4,0,4,0],B:[-6.4,0,-4,.6],s:[.85,0,0]}),
   UB=m({H:[0,2,0],y:[0,-.26,0],c:[0,-.24,0],n:[0,-.2,0],R:[-1,13.4,4.4],L:[-1,13.4,-4.4],W:[-.5,.62,.6],E:[.8,.5,0],N:[-.5,.62,-.6],A:[2,1,3,.5],B:[-3.4,4.4,-3,.8],s:[1.13,0,7]}),
   UC=m({H:[5.4,-4.8,0],y:[0,.4,0],c:[0,.3,0],n:[0,-.3,0],R:[12.8,-1.4,6],L:[12.6,-2,-6],W:[.9,-.16,.4],E:[.1,-1,0],N:[.9,-.16,-.4],A:[10,0,3.6,0],B:[-9,0,-4,.7],s:[.92,0,0]}),
   UD=m({H:[4.4,-3.6,0],y:[-.3,.1,0],c:[-.2,0,0],R:[-3,-3,12.6],L:[6,2,-9],W:[-.7,-.1,.7],E:[0,-1,0],N:[.7,.6,-.3],A:[9.4,0,3.6,0],B:[-8,0,-4,.6]}),
   TR=m({H:[-3.6,-1.4,0],y:[-.6,-.2,-.16],c:[-.36,-.3,-.1],n:[-.6,-.42,-.28],R:[-2,5,11.8],L:[3,-3,-9],W:[-.3,.86,.4],E:[1,0,0],N:[.3,-.5,-.76],A:[-6.4,0,4,.4],B:[4,1.6,-4,-.4],s:[.95,0,0]}),
   K1=m({H:[-4,3,0],y:[2.4,-.3,.3],c:[.3,-.3,.2],n:[.3,-.4,.2],R:[3,9,11],L:[2,8,-11],W:[.2,.9,.3],E:[1,0,0],N:[-.3,.7,-.6],A:[3,6,5,-.6],B:[-3,8,-4,-.4],s:[1.08,.4,12]}),
   K2=m({H:[-1,-2,0],y:[.5,0,.2],c:[.2,-.1,.1],n:[.7,0,.1],R:[0,12.4,6],L:[3,-5,-9],W:[.1,.6,.8],E:[1,0,0],N:[.15,-.5,-.85],A:[1,0,4.6,-.3],B:[6,5,-2,-.5],s:[.9,1.5,4]}),K3=m({H:[-1,-1.4,0],y:[.42,0,.16],c:[.2,-.06,.1],n:[.7,0,.1],R:[-.6,11.8,6.4],L:[2,-5,-10],W:[.1,.6,.8],E:[1,0,0],N:[.1,-.4,-.9],A:[.4,0,4.4,-.3],B:[5,4,-2.4,-.5],s:[1,1.52,3.7]}),
   SI=m({H:[0,-.4,1],y:[-.5,-.05,.14],c:[.1,-.08,-.22],n:[.36,-.12,.12],R:[2.4,13.2,6.4],L:[-5.4,-4.4,-8],W:[.1,.98,.2],E:[1,0,0],N:[-.8,.3,-.5],A:[2.6,0,4.4,0],B:[-2,0,-2,.3],s:[1.03,0,0]}),
   VB=m({H:[-1,-4.6,0],y:[0,.62,0],c:[0,.36,0],n:[0,.4,0],R:[3,-2,12.6],L:[4,-4,-4],W:[-.2,-.1,.97],E:[0,-1,0],N:[-.5,.2,-.84],A:[5,0,2.6,0],B:[-7.6,0,-3.4,.7]}),
   VE=m({H:[-1,-8.4,0],y:[.2,.34,.06],c:[.1,.36,.04],n:[-.2,.5,.1],R:[7.4,-7,7],L:[3,-7.6,-9],W:[.62,-.3,.72],E:[0,-1,0],N:[.4,-.3,-.86],A:[-7.4,0,3.4,1],B:[5.4,0,-4,0]});
  bew(6,I,{
   steh(k,m0,S,w){const Z=I.slice(),b=Math.sin(w.tk*.07+6),c=Math.sin(w.tk*.035);Z[O.H+1]+=.5*b;Z[O.H+2]+=.9*c;Z[O.y+2]+=.05*c;Z[O.c+2]-=.06*c;Z[O.R+1]+=.7*b;Z[O.W+2]+=.1*c;Z[O.L+1]+=.5*Math.sin(w.tk*.07+5);Z[O.N+1]+=.07*b;Z[O.n]+=.12*Math.sin(w.tk*.02);
    return warte(S,200,96,(i,u)=>{const a=i*.36,q=I.slice();q[O.R]=10;q[O.R+1]=2;q[O.R+2]=6;q[O.W]=Math.sin(a)*.95;q[O.W+1]=Math.cos(a)*.95;q[O.W+2]=.3;q[O.E]=Math.cos(a);q[O.E+1]=-Math.sin(a);q[O.y]=.1;q[O.H+2]=1.6;q[O.n+2]=.14;return mi(Z,q,u)})||Z},   // wirbelt den Saebel ums Handgelenk
   lauf(k,m0,S,w){const ph=S.ph,c=Math.cos(ph*TAU),s=Math.sin(ph*TAU),d=Math.cos(ph*TAU*2),P=beine(I,ph,9.4,4.8,w,2.6);P[O.H]=2;P[O.H+1]=-2+.75*d;P[O.y]=-.2*c;P[O.y+1]=.25;P[O.y+2]=.04*s;P[O.c]=.25*c;P[O.c+1]=.1;P[O.n+1]=-.17;P[O.R]=-6.2-1.4*c;P[O.R+1]=-1.4+.35*d;P[O.R+2]=10.4;P[O.W]=-.8;P[O.W+1]=.1+.03*d;P[O.W+2]=.58;P[O.E]=0;P[O.E+1]=-1;P[O.L]=-6.2+1.4*c;P[O.L+1]=-1.4+.35*d;P[O.L+2]=-10.4;P[O.N]=-.8;P[O.N+1]=.1+.03*d;P[O.N+2]=-.58;P[O.s]=1+.012*d;return P},
   light(k,m0,S,w,p,v){const L=S.nr%2?[LA,LB,LC]:[RA,RB,RC],Z=spur([[0,v],[m0.s-1,L[0],auf],[m0.s+.6,L[1],ab],[m0.s+3,L[2],auf],[m0.e,mi(L[2],I,.3)]],k);return w.v>.5?beine(Z,S.ph,8,4.4,w,2.8):Z},
   special(k,m0,S,w,p,v){return spur([[0,v],[m0.s,SA,auf],[m0.e,I]],k)},
   sturm(k){const a=k*.74,Z=SB.slice();Z[O.y]=a;Z[O.y+2]=.1*Math.sin(a);Z[O.H+1]+=Math.sin(k*.5)*.8;Z[O.s+2]+=Math.abs(Math.sin(k*.37))*1.6;return dreheF(Z,a)},
   dash(k,m0,S,w,p){const Z=(p.dashD<0?DR:DV).slice(),u=auf(klemm(k/5,0,1));Z[O.s]*=mix(.84,1.02,u);Z[O.H+1]+=Math.sin(k*.5)*.5;return Z},
   ult(k,m0,S,w,p,v){const Z=spur([[0,v],[5,UA,auf],[m0.s-3,UB,auf],[m0.s,mi(UB,UC,.1)],[m0.s+2,UC,ab],[m0.s+8,UD,auf],[m0.e-2,UD],[m0.e+6,I]],k);return Z},
   hit(k){return spur([[0,TR,auf],[5,TR],[12,I]],k)},
   ko(k,m0,S,w,p,v){return spur([[0,v],[9,K1,auf],[18,K2,ab],[23,mi(K2,K1,.1)],[29,K3]],k)},
   sieg(k){const t=Math.min(k,24),Z=spur([[0,I],[6,UA,auf],[22,SI,auf]],k).slice();if(k>5&&k<24)Z[O.y]+=(1-weich(klemm((k-5)/19,0,1)))*-6.28;if(k<24)Z[O.s+2]=Math.sin(t/24*Math.PI)*8;const i=k%130-70;if(k>24&&i>0&&i<52){const u=weich(klemm(Math.min(i/12,(52-i)/12),0,1));return mi(Z,VB,u)}Z[O.H+2]+=.8*Math.sin(k*.08);Z[O.W+2]+=.1*Math.sin(k*.12);return Z},   // Pirouette, Saebel hoch, dann ein Hofknicks
   verloren(k){const Z=spur([[0,I],[8,TR,auf],[24,VE,weich]],k).slice();Z[O.c+1]+=.04*Math.sin(k*.09);return Z}})}
 FIG[6]=C=>{const gold=C.acc,gold2=Q.sd(C.acc,-.3),karm=Q.mixh(C.col,C.col==='#8a2626'?'#4a0812':'#1a0c12',C.col==='#8a2626'?.6:.78),dun=Q.mixh(C.col,'#000000',.7),futter=Q.mixh(C.col,'#d01830',.6),stahl='#8b8fa6',haut=Q.mixh(C.skin,'#e4d4dc',.72),haar='#1d1018',haar2='#6a1028',schwarz='#241a22',glut=C.wg||'#ff3048',kl0=C.wg?Q.mixh('#f2eef4',C.wg,.35):'#f2eef4';
  // Huefte, Guertel, Mantelschoesse mit Fledermaus-Saum (vorn offen)
  an(HIP);dreh([[-3,3.4,4.2],[0,3.8,4.6],[3.2,2.9,3.5]],{c:schwarz,n:12});an(HIP,.9);dreh([[.5,4.2,4.9],[2.4,3.8,4.4]],{c:gold,n:12,auf:1});kug(4.3,1.4,0,.7,1.5,1.5,gold2,{n:8,m:4});
  an(HIP);rock(ZUS+1,[[2.2,4,4.6,0],[-1.5,5.2,6.1,.35],[-6,6.6,7.8,.85],[-10.4,8,9.4,1]],karm,{a0:.62,a1:TAU-.62,n:21,innen:futter,zack:(u,i)=>[-3.4,-.6,0][i%3]});
  an(HIP,.9);rock(ZUS+1,[[2.4,4.15,4.75,0],[-1.5,5.35,6.25,.35],[-6,6.75,7.95,.85],[-10.2,8.15,9.55,1]],gold,{a0:.62,a1:.78,n:1,fal:0});rock(ZUS+1,[[2.4,4.15,4.75,0],[-1.5,5.35,6.25,.35],[-6,6.75,7.95,.85],[-10.2,8.15,9.55,1]],gold,{a0:TAU-.78,a1:TAU-.62,n:1,fal:0});
  // Brust: Mieder, weisses Jabot, Goldknoepfe, hoher Kragen
  an(CH);dreh([[-1,2.9,3.5],[1.6,3,3.6],[5,4.1,4.9],[7.6,4.4,5.4],[9.6,3.5,4.8],[11,2,2.4]],{c:karm,n:14});dreh([[11,1.8,1.9],[13,1.7,1.8]],{c:haut,n:8});dreh([[-.6,3.05,3.65],[1.6,3.15,3.75],[4.6,4.1,4.9]],{c:dun,n:14,auf:1,a0:-.8,a1:.8});
  for(const[y,r]of[[10.2,1.5],[8.4,1.7],[6.4,1.3]])kug(3.7+(10.2-y)*.22,y,0,1.1,1.4,r,'#fff4ea',{n:7,m:4});an(CH,1);for(const s of SEI){rohr([[3.4,10.6,s*1.6],[4.9,7.4,s*2.2],[4.4,4,s*1.5],[3.5,.6,s*1]],.5,gold,5)}kug(4.6,9.2,0,.8,1.1,1.1,C.wg?glut:'#c01030',{n:8,m:4});
  // Hoher Kragen bis ueber den Mund, Schultergurt mit Pulverhuelsen
  {an(CH);dreh([[8.6,4.4,5.6,-.4],[11.6,5.6,6.4,-.6],[15.4,7,7.4,-.8]],{c:dun,n:12,auf:1,a0:.42,a1:TAU-.42,sh:[.9,1.2]});dreh([[8.7,4.1,5.3,-.4],[11.6,5.3,6.1,-.6],[15.2,6.7,7.1,-.8]],{c:futter,n:12,auf:1,a0:.45,a1:TAU-.45});an(CH,1);for(const s of SEI)rohr([[3.6,8.6,s*2.4],[4.6,11.6,s*2.7],[5.6,15.4,s*3]],[.4,.5,.3],gold,4);an(CH,.8);rohr([[3.6,8.6,-5.4],[5.2,4.8,0],[3.6,1,4]],.9,'#3a2418',5);for(let i=0;i<3;i++)orte([4.6+(i===1?.4:0),6.8-i*2,-2.8+i*2.6],rot(0,0,.4),()=>dreh([[-1.2,.7],[1.2,.7]],{c:gold,n:6}))}
  if(C.cape)umhang(C.cape,dk(futter,.75),gold2);
  // Arme: Puffaermel, Handschuhe mit Goldstulpen
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){const s=a===UAR?1:-1;an(a);kug(0,.4,0,2.7,2.8,2.7,karm,{n:10,m:5});dreh([[2,2.3],[6.8,1.9]],{c:karm,n:9});an(a,.8);for(const[y,q,w]of[[-.4,3.9,0],[1.5,3.3,.2]])dreh([[y-1.4,q*.72,q*.8,0,s*.5],[y+.2,q,q*1.08,0,s*.7],[y+1.5,q*.98,q*1.04,0,s*(.8+w)]],{c:y<0?schwarz:stahl,n:9,e:.85});an(a,1);dreh([[2.7,3.4,3.5,0,s*.9],[3.3,3.4,3.5,0,s*.9]],{c:gold,n:9,auf:1});zacke([0,-1.2,s*2],[0,-3.4,s*4],[0,-6.6,s*4.6],1.2,stahl);an(f);dreh([[-.4,1.9],[2.4,2],[4,2.3]],{c:karm,n:9});an(f,.9);dreh([[3.6,2.9],[4.8,2.6]],{c:gold,n:10});an(f);dreh([[4.6,2.3],[7,1.9]],{c:schwarz,n:9});an(h);kug(0,0,0,2.6,2.5,2.6,schwarz,{n:9,m:5,e:.9})}
  // Beine: helle Hose, hohe schwarze Stiefel mit Goldkante
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-.8,2.9],[2,3.1],[7.2,2.4]],{c:schwarz,n:10});an(s);kug(0,0,0,2.4,2.3,2.4,schwarz,{n:8,m:4});dreh([[.6,2.5],[3.4,2.6],[7.4,1.9]],{c:dun,n:10});an(s,1);dreh([[-1.2,2.9,2.8],[.8,3,2.9]],{c:gold,n:10,auf:1});an(f);dreh([[-2.2,3.6,2,1.4],[-1.4,3.8,2.2,1.5],[.2,2.5,2,.5],[2,1.9,1.9,-.1]],{c:dun,n:11});dreh([[-2.2,.9,1,-2],[0,1.2,1.3,-1.6]],{c:gold2,n:7})}
  // Kopf: bleich, Augen gluehen im Schatten des Dreispitzes, Fangzaehne, offenes dunkles Haar
  {const E={x:.3,y:6.2,z:0,rx:5.9,ry:6.4,rz:5.6};an(HD);kopf(E,haut,{kinn:[2.1,2],nase:.55,wange:'#8a6274'});band(E,[-5.4,-2.6,0,2.6,5.4].map(z=>[z,9.4]),[-5.4,-2.6,0,2.6,5.4].map((z,i)=>[z,[4.8,4.6,5.2,4.6,4.8][i]]),.1,'#2a1420');
   an(AUG);for(const s of SEI)blick(E,s,{z:2.45,y:6.2,w:1.6,h:1,iris:hell('#ff2238',1.2),weiss:'#8a1024',schraeg:.5,lid:'#08040a',blind:1});an(HD);hart(E,2.8,1.5,'#5a0a1c',.25);for(const s of SEI)fleck(E,[[s*.9,2.8],[s*1.3,2.75],[s*1.05,1.9]],.4,'#ffffff');fleck(E,[[2.9,4.6],[3.4,4.5],[2.5,1.4],[2.2,1.6]],.16,'#a04050');
   kappe(E,[[-1,.5,2],[2.4,.7,1.75],[5.6,.8,1.5],[8.4,.7,1.3],[10,.5,1.2]],haar,{n:16});for(const s of SEI){rohr([[2.6,9,s*4.6],[2.6,4,s*6],[2,-2,s*6.2],[3.2,-7,s*5]],[.9,1.2,1,.05],s>0?haar2:haar,5);rohr([[.2,5.4,s*5.2],[-1,6.4,s*7],[-3,8.4,s*8.8]],[1.3,.9,.06],haut,5)}
   // Dreispitz: breite Krempe, vorn spitz, hinten hochgeschlagen, Goldrand und rote Feder
   {const ob=[],un=[],mi0=[],n=W.fein<1?12:24;for(let i=0;i<=n;i++){const a=i/n*TAU,d3=.5+.5*Math.cos(3*a),R=9.4+4.2*d3*d3,h=12.2-2.6*d3*(Math.cos(a)>.5?1:.5);ob.push([Math.cos(a)*R+.2,h,Math.sin(a)*R]);mi0.push([Math.cos(a)*5.9+.2,9.2,Math.sin(a)*5.7])}an(HD);W.neuesTeil();const k=Q.col('#1c1218'),k2=Q.col('#3a1420');for(const[z,c,I]of[[.25,k,[0,-60,0]],[-.25,k2,[0,80,0]]])for(let i=0;i<n;i++){const v=p=>[p[0],p[1]+z,p[2]];dr(v(mi0[i]),v(ob[i]),v(ob[i+1]),c,c,c,I);dr(v(mi0[i]),v(ob[i+1]),v(mi0[i+1]),c,c,c,I)}an(HD,1);rohr(ob,.5,gold,4);an(HD);dreh([[9,5.9,5.7,.2],[12,5.2,5,0],[14.6,4.4,4.2,-.4],[15.4,2.6,2.4,-.6]],{c:'#241820',n:12});an(HD,1);dreh([[9.4,6.1,5.9,.2],[10.6,5.9,5.7,.1]],{c:'#8a1428',n:14,auf:1});orte([5.8,10.4,-3],rot(.5,0,0),()=>{kug(0,0,0,.6,1.5,1.5,gold,{n:6,m:3})});
    an(HD);zacke([3,11,-4.6],[-4,17,-8],[-13,16,-8.6],1.9,'#c01830',6);zacke([2,11,-5],[-3,14.4,-9],[-10,12.4,-10.6],1.3,'#7a0e20',5)}}
  // Pferdeschwanz: lang, schwingt an vier Gliedern, Spitze karm
  {const n=W.fein<1?6:8,q=W.fein<1?8:14,a=Q.col(haar),b=Q.col(haar2),B0=W.CRE;an(HD);W.neuesTeil();const pt=(v,t)=>{const x=v*3,i=Math.min(2,x|0),f=x-i,d=(.35+.75*Math.sin(Math.min(1,v*.88+.12)*3.1416)**.7)*(1+.12*Math.sin(v*22)),w=1+.16*Math.cos(t*3);return[[Math.cos(t)*2.9*d*w,0,Math.sin(t)*3.3*d*w],[[B0+i,1-f],[B0+i+1,f]]]};for(let j=0;j<q;j++)for(let i=0;i<n;i++){const v=j/q,V=(j+1)/q,t=i/n*TAU,U=(i+1)/n*TAU;for(const[x,y]of[[v,t],[V,U],[v,U],[v,t],[V,t],[V,U]]){const e=pt(x,y),f=klemm((x-.5)*2,0,1),k=[0,1,2].map(o=>mix(a[o],b[o],f)*(Math.cos(y*3)>0?1.25:.85));ecke(e[0],k,[Math.cos(y),0,Math.sin(y)],null,e[1])}}}
  // Zwei Saebel: breite geschwungene Klinge, Goldkorb, Blutrinne
  const P=[[3,-1.5,1.7,.8],[9,-1,2.7,.85],[16,-1.3,2.9,.8],[22,-2.9,1.8,.7],[27,-5.6,-1,.5],[31,-9,-8.6,.1]];
  for(const b of[WPN,ZUS]){an(b);dreh([[-4,1.1],[2,1.2]],{c:dun,n:7});an(b,1);kug(0,-4.6,0,1.5,1.4,1.5,gold,{n:8,m:4});dreh([[1.6,3.4,2],[2.8,3.2,1.8]],{c:gold,n:10});rohr([[3,2,0],[4.2,-.8,0],[2.6,-3.6,0],[.2,-4.6,0]],[.75,.8,.7,.5],gold,6);an(b,.9);klinge(P,dk(C.wg?kl0:'#c4c0d0',.92),dk(kl0,1.12),{m:.3});an(b,2);for(const s of SEI){W.neuesTeil();const c=hell(glut,C.wg?1.5:1.1),L=[[4.4,0],[10,.6],[16,.4],[22,-1],[26,-3.4]];for(let i=0;i<4;i++){const[y,x]=L[i],[Y,X]=L[i+1],w=.42*(1-i*.15),z=s*(.98-i*.1);dr([x-w,y,z],[x+w,y,z],[X+w*.8,Y,z-s*.08],c,c,c,[x,y,-s*9]);dr([x-w,y,z],[X+w*.8,Y,z-s*.08],[X-w*.8,Y,z-s*.08],c,c,c,[x,y,-s*9])}}}
  zier(C,{k:13.4,r:6.7,s:[9.6,6.4]})};
 W.neu(6);

 // ============================================================ 7 SERAPHINE: Engelsritterin als Walkuere, Fluegelhelm mit Wangenklappen, Strahlenkranz. Schwebt, geht nie. Echte Schwingen aus zwei Gliedern, lange Gleve
 // Schwingen: S.fl = [offen, gehoben, nach vorn] als Ziel, Schlag = [Weite, Tempo]; haengen an CAP bis CAP+3 (einen Umhang hat sie nicht)
 function schwingen(x){const S=x.S,z=S.fz||[.7,.3,0,.16,.1],Y=S.flg||(S.flg=[z[0],0,z[1],0,z[2],0]);S.fph=(S.fph||0)+x.dt*z[4];for(let t=0;t<x.dt;t++)for(let i=0;i<3;i++){Y[i*2+1]+=(z[i]-Y[i*2])*.14;Y[i*2+1]*=.74;Y[i*2]+=Y[i*2+1]}
  const sp=klemm(Y[0],-.1,1.15),vo=Y[4],h=Y[2]+Math.sin(S.fph)*z[3],h2=Y[2]+Math.sin(S.fph-1)*z[3]*1.7,R=x.lieg?x.Mc:x.Mc;
  for(const sg of SEI){const i=CAP+(sg>0?0:2),o=[-3.2,8.2,sg*1.9],Xi=nrm([mix(-.8,-.42,sp)+vo*.9,mix(.75,.3,sp)+h*.9,sg*mix(.3,.95,sp)]),Yi=quer([.5,1,0],Xi),A=mm(R,[Xi,Yi,crs(Xi,Yi)]),p=add(x.cb,ap(R,o)),Xo=nrm([mix(-.42,-.3,sp)+vo*1.3,mix(-.95,.12,sp)+h2*1.1*klemm(sp+.2,0,1),sg*mix(.12,1,sp)]),Yo=quer([mix(1,.2,sp),mix(.25,1,sp),0],Xo),B=mm(R,[Xo,Yo,crs(Xo,Yo)]);x.setz(i,A,p);x.setz(i+1,B,add(p,ap(R,mul(Xi,11))))}}
 D[7]={zier:false,kk:.82,bl:1.16,hh:15.4,ta:2.6,ha:11.2,kh:19,sh:[8.6,5.9],bm:5.2,oa:6.7,ua:6.9,hw:2.7,os:7.6,us:7.7,kn:2.2,ro:4,kl:35,wirf:36,takt:1.4,griff:-9,
  busch:[[-4.6,9.4,0],[-7.4,4,0],[-8.4,-2.4,0],[-8.8,-9,0]],
  zusatz(x){schwingen(x);schaft(x,23);handG(x);rockS(x,ZUS+1,{t:1.3});lid(x,6.2)}};
 {const m=satz({H:[0,0,0],y:[-.2,.02,0],c:[-.1,-.02,0],n:[0,.04,0],R:[2.4,-3.4,11.6],L:[7.4,-2.4,-6.6],W:[.02,1,.26],E:[1,0,0],N:[0,0,.05],A:[-1.6,0,2.2,.55],B:[1.6,2.2,-2,.35],s:[1,0,3.4]}),I=m({}),
   FI=[.72,.26,0,.17,.085],
   // Angriff 1: von hinten rechts oben quer durch, Schwingen schlagen nach vorn
   AA=m({H:[-2,1,0],y:[.55,-.08,.08],c:[.5,-.14,.08],R:[-3.4,5.4,8.6],W:[-.66,.62,.42],E:[.6,.8,0],N:[1,0,.05],A:[-3,0,3,.4],B:[3,3,-2.4,.2],s:[.97,0,4.4]}),
   AB=m({H:[3.4,-1,0],y:[-.25,.22,0],c:[-.3,.2,0],n:[0,-.16,0],R:[10.8,.4,1.6],W:[.94,-.14,-.3],E:[.2,-.5,-.85],N:[1,0,.05],A:[-6,2,2.6,.9],B:[4,1,-2.4,.4],s:[1.05,0,3]}),
   AC=m({H:[3.6,-1.4,0],y:[-.8,.16,-.08],c:[-.75,.12,-.06],n:[0,-.1,0],R:[8,-3.4,-2.6],W:[.14,-.22,-.96],E:[-1,0,0],N:[1,0,.05],A:[-6.6,2.6,2.6,1],B:[4.4,1,-2.4,.4],s:[1,0,2.6]}),
   // Angriff 2: Aufwaertshieb aus der Drehung
   BA=m({H:[-1.4,-1.4,0],y:[-.6,.2,-.06],c:[-.6,.14,-.06],R:[4.6,-4.6,-3],W:[-.2,-.42,-.88],E:[1,-.2,0],N:[1,0,.05],A:[-4,1.4,2.4,.8],B:[3,2.4,-2.2,.3],s:[.94,0,2]}),
   BB=m({H:[3,.6,0],y:[.1,.02,0],c:[.15,-.04,0],R:[11,1.6,2.4],W:[.93,.28,.1],E:[-.3,.9,0],N:[1,0,.05],A:[-5.4,3,2.4,1],B:[2.6,1,-2.2,.5],s:[1.07,0,4.6]}),
   BC=m({H:[2.4,1.6,0],y:[.5,-.2,.08],c:[.5,-.2,.06],n:[0,-.06,0],R:[4.4,9.2,7],W:[-.06,.92,.4],E:[-1,.2,0],N:[1,0,.05],A:[-4.4,3.4,2.4,1],B:[2,1,-2.2,.6],s:[1.04,0,6.4]}),
   // Siegel: Gleve hoch, dann mit dem Schaft auf den Boden
   SA=m({H:[-.6,1.4,0],y:[0,-.18,0],c:[0,-.14,0],n:[0,-.22,0],R:[4.4,10.6,5],L:[6,4,-9.4],W:[.04,1,-.04],E:[.2,0,1],s:[1.06,0,8]}),
   SB=m({H:[1,-3.4,0],y:[0,.24,0],c:[0,.16,0],n:[0,-.08,0],R:[9.4,-1.2,4.6],L:[9.6,2.6,-5],W:[.16,.98,0],E:[.2,0,1],A:[-5,0,3,.5],B:[5,0,-3,0],s:[.93,0,0]}),
   DV=m({H:[2,-1,0],y:[-.2,1.1,0],c:[-.1,.18,0],n:[.1,-.95,0],R:[6.4,8.6,3.4],L:[-4,-5.6,-7.4],W:[.06,1,-.06],E:[0,0,1],A:[-13,5.4,2.4,1.3],B:[-12,3.4,-2.4,1.3],s:[1,0,1.6]}),
   DR=m({H:[-1,0,0],y:[0,-.4,0],c:[0,-.16,0],n:[0,.4,0],R:[9,.4,7.4],L:[8.6,2,-7.4],W:[.3,.9,.3],A:[7,2,2.4,-.5],B:[5,0,-2.4,-.3],s:[1,0,4]}),
   UA=m({H:[-.6,-3.6,0],y:[0,.34,0],c:[0,.28,0],n:[0,.24,0],R:[6.6,-3,4.4],L:[6.6,-3,-4.4],W:[.3,.9,-.3],E:[0,0,1],A:[-3,0,2.6,.5],B:[3.4,0,-2.6,0],s:[.88,0,1]}),
   UB=m({H:[0,1,0],y:[0,-.22,0],c:[0,-.2,0],n:[0,-.3,0],R:[1.4,14,4.6],L:[-1,3.4,-12.6],W:[0,1,0],E:[0,0,1],A:[-1.4,0,1.8,1],B:[.6,2.6,-1.8,.9],s:[1.08,0,15]}),
   UC=m({H:[2.4,0,0],y:[-.2,.3,0],c:[-.1,.24,0],n:[0,.12,0],R:[12.4,.6,4],L:[-3,3,-12],W:[.82,-.56,0],E:[0,0,1],A:[-5,2,2.4,1.1],B:[-1,3.4,-2.4,1],s:[1,0,12]}),
   TR=m({H:[-3.4,0,0],y:[.2,-.36,.12],c:[.2,-.34,.1],n:[-.2,-.4,.16],R:[6,2.4,11],L:[7.4,5.4,-9.6],W:[.5,.7,.5],A:[5,1.6,2.6,-.4],B:[6.4,3.6,-2.6,-.3],s:[.96,0,3]}),
   K1=m({H:[-1,2,0],y:[.1,-.3,.1],c:[.1,-.34,.06],n:[.2,-.5,.1],R:[0,6,12],L:[0,7,-12],W:[.2,.9,.3],A:[-1,0,2.4,.8],B:[1.6,2,-2.4,.8],s:[1.07,.1,11]}),
   K2=m({H:[.6,-8.6,0],y:[0,.06,0],c:[0,.2,0],n:[0,.5,.1],R:[2,-6,8.6],L:[2,-6,-8.6],W:[.2,.9,.3],A:[-7.4,0,3,1.4],B:[-7,0,-3,1.4],s:[.9,0,0]}),
   K3=m({H:[.6,-8.4,0],y:[0,.1,0],c:[0,.06,0],n:[.5,-.1,.1],R:[7,8,9],L:[6,7.6,-9],W:[.2,.9,.3],A:[-10,-1,3,1.3],B:[-9.6,-1,-3,1.3],s:[1,-1.42,4.4]}),
   SI=m({H:[0,.4,0],y:[.16,-.06,0],c:[.08,-.08,0],n:[-.1,-.16,.06],R:[4.6,-1.6,11],L:[6.4,1,-3],W:[.02,1,.1],E:[.6,0,.8],A:[1,0,2.4,0],B:[-1.6,0,-2,0],s:[1.02,0,0]}),
   VE=m({H:[-.6,-7.6,0],y:[0,.3,0],c:[0,.3,0],n:[0,.6,0],R:[8.4,1.6,2.6],W:[.04,1,0],E:[0,0,1],N:[1,0,.05],A:[-7.4,0,2.8,1.2],B:[5.4,0,-2.8,0],s:[1,0,0]});
  const fz=(S,a,b,c,d,e)=>{S.fz=[a,b,c,d,e]};
  bew(7,I,{
   steh(k,m0,S,w){fz(S,...FI);const Z=I.slice(),b=Math.sin(S.fph||0);Z[O.s+2]+=-1.3*Math.cos((S.fph||0));Z[O.H+2]+=.8*Math.sin(w.tk*.03);Z[O.L+1]+=.7*b;Z[O.A+1]+=.5*b;Z[O.B+1]+=.7*Math.sin(w.tk*.05);Z[O.n]+=.14*Math.sin(w.tk*.021);Z[O.n+2]=.05*Math.sin(w.tk*.017);
    return warte(S,190,120,(i,u)=>{fz(S,mix(FI[0],1.08,u),mix(FI[1],.62,u),-.1*u,.17*(1-u*.8),.085);const q=I.slice();q[O.y+1]=-.12;q[O.c+1]=-.14;q[O.n+1]=-.34;q[O.L]=3;q[O.L+1]=1;q[O.L+2]=-12;q[O.R+2]=11;q[O.s+2]=6.4;q[O.A+1]=0;q[O.A]=-1;q[O.B]=.6;q[O.B+1]=1;return mi(Z,q,u)})||Z},   // breitet die Schwingen aus und blickt zum Himmel
   lauf(k,m0,S,w){const t=S.ph*TAU,q=w.v>.05?1/w.v:0,f=w.vf*q,z=w.vs*q,b=Math.sin(t),Z=I.slice();fz(S,.95,.3-.1*f,-.06,.38,.11);const b2=Math.sin(S.fph||0);Z[O.y]=-.15;Z[O.y+1]=.46*f;Z[O.y+2]=.3*z;Z[O.c+1]=.16*f;Z[O.n+1]=-.46*f;Z[O.s+2]=3.6-1.6*b2;Z[O.R]=-1.4;Z[O.R+1]=-3.6;Z[O.R+2]=10.4;Z[O.W]=-.62;Z[O.W+1]=.66;Z[O.W+2]=.42;Z[O.E]=-.7;Z[O.E+1]=-.7;Z[O.L]=1;Z[O.L+1]=-4.6+b2;Z[O.L+2]=-10.4;Z[O.A]=-9*f+b;Z[O.A+1]=2.4+b;Z[O.A+2]=2.2-7*z;Z[O.A+3]=1.15*f;Z[O.B]=-6*f-b;Z[O.B+1]=4.6-b;Z[O.B+2]=-2.2-7*z;Z[O.B+3]=1.2*f;return Z},
   light(k,m0,S,w,p,v){const a=S.nr%2,L=a?[AA,AB,AC]:[BA,BB,BC];k<m0.s-1?fz(S,1.1,.8,-.45,0,.1):k<m0.s+6?fz(S,1.05,-.15,.75,0,.1):fz(S,...FI);return spur([[0,v],[m0.s-1,L[0],auf],[m0.s+.6,L[1],ab],[m0.s+3,L[2],auf],[m0.e,mi(L[2],I,.3)]],k)},
   special(k,m0,S,w,p,v){k<m0.s-1?fz(S,1.1,.9,-.2,0,.1):k<m0.s+8?fz(S,1.15,-.25,.2,0,.1):fz(S,...FI);return spur([[0,v],[m0.s-2,SA,auf],[m0.s+.6,SB,ab],[m0.e-2,SB],[m0.e+5,I]],k)},
   dash(k,m0,S,w,p){const r=p.dashD<0;r?fz(S,1.1,.2,.5,0,.1):k<3?fz(S,1,.9,0,0,.1):fz(S,.62,-1.1,0,.05,.5);const Z=(r?DR:DV).slice(),u=auf(klemm(k/5,0,1));Z[O.s]*=mix(.86,1.04,u);Z[O.y+2]+=r?0:.12*Math.sin(k*.6);return Z},
   ult(k,m0,S,w,p,v){k<5?fz(S,.1,-.3,.6,0,.1):k<m0.s+2?fz(S,1.2,.85,0,.05,.3):k<m0.e?fz(S,1.15,.05,.4,.06,.3):fz(S,...FI);const Z=spur([[0,v],[4,UA,auf],[m0.s-2,UB,auf],[m0.s+1,UB],[m0.s+4,UC,ab],[m0.e-2,UC],[m0.e+8,I]],k);return Z},
   hit(k,m0,S){fz(S,.9,.9,-.3,0,.1);return spur([[0,TR,auf],[5,TR],[12,I]],k)},
   ko(k,m0,S,w,p,v){k<8?fz(S,1.1,1,-.2,0,.1):k<22?fz(S,.4,-.3,0,0,.1):fz(S,.75,-.06,-.12,0,.1);return spur([[0,v],[8,K1,auf],[17,K2,ab],[24,K2],[33,K3,ab],[36,mi(K3,K2,.06)],[40,K3]],k)},   // sinkt auf die Knie, dann nach vorn
   sieg(k,m0,S){k<14?fz(S,1.1,.7,0,.3,.3):fz(S,1.15,.5+.1*Math.sin(k*.05),-.05,.04,.06);const Z=spur([[0,I],[10,UB,auf],[30,SI,weich]],k).slice();if(k>30){const b=Math.sin(k*.05);Z[O.c+1]+=.02*b;Z[O.L+1]+=.3*b;const u=weich(klemm((k%150-84)/16,0,1)*klemm((150-k%150)/16,0,1));Z[O.n+1]+=.5*u;Z[O.y+1]+=.16*u}return Z},   // landet, Hand aufs Herz, Schwingen weit
   verloren(k,m0,S){k<10?fz(S,.5,-.2,0,0,.1):fz(S,.5,-.2,.95,.02,.05);const Z=spur([[0,I],[8,TR,auf],[26,VE,weich]],k).slice();Z[O.c+1]+=.03*Math.sin(k*.07);return Z}})}   // kniet, stuetzt sich auf die Gleve, huellt sich in die Schwingen
 FIG[7]=C=>{const feuer=C.wg==='#ffb060',glut=C.wg||'#cfe6ff',stahl='#c9d2e4',stahl2='#6f7c9a',gold='#dca232',gold2='#a87420',blau=feuer?'#7a2030':'#274494',blau2=feuer?'#f08030':'#8ab4ff',tuch='#e9e4d8',haut='#e6c8b0',haar=feuer?'#e09a4a':'#e6cf8c',haar2=feuer?'#b04e20':'#b48a3e',feder='#ffffff',weiss=dk('#ffffff',1.22),grau=dk('#e4ebfa',1.14),licht=hell(feuer?'#ff9a3c':'#ffdf6a',1.15);
  // Huefte, Plattenguertel, langer Rock: hinten lang, vorn geschlitzt, innen blau
  an(HIP);dreh([[-3.4,3.3,4],[0,3.8,4.6],[3.2,2.9,3.4]],{c:blau,n:12});an(HIP,1);dreh([[.6,4.3,5],[2.6,3.8,4.4]],{c:gold,n:12,auf:1});kug(4.5,1.6,0,.8,1.6,1.6,blau2,{n:8,m:4});
  an(HIP,.9);for(const s of SEI)for(const[t,w]of[[.75,1],[1.45,1.1]]){const c=Math.cos(t),d=Math.sin(t)*s;orte([c*4.5,.6,d*5.2],rot(-t*s,0,0),()=>{dreh([[-5.6,.5,.6],[-4,.8,2.3*w],[-.6,.7,2.5*w],[.8,.4,1.9*w]],{c:stahl,n:6})})}   // Beintaschen
  an(HIP);rock(ZUS+1,[[1.8,4,4.7,0],[-2.4,5.4,6.2,.4],[-8,6.8,8,.85],[-13.4,8.4,9.8,1]],tuch,{a0:.8,a1:TAU-.8,n:20,innen:blau,fal:.5,zack:(u,i)=>-Math.sin(u*Math.PI)*2.2+(i%2?1:0)});
  an(HIP,.9);rock(ZUS+1,[[-11.6,7.95,9.35,.95],[-13.3,8.5,9.9,1]],gold,{a0:.8,a1:TAU-.8,n:20,fal:.5,zack:(u,i)=>-Math.sin(u*Math.PI)*2.2+(i%2?1:0)});
  // Brustpanzer, weisser Kragen, Lichtstein
  an(CH);dreh([[-1.2,2.8,3.4],[1.4,2.9,3.5],[3,3.4,4]],{c:blau,n:14});an(CH,1);dreh([[1.4,3.4,4],[4.6,4.4,5],[7.4,4.7,5.4],[9.8,3.6,4.8],[11,2.1,2.5]],{c:stahl,n:14});an(CH);dreh([[10.8,1.8,1.9],[13,1.7,1.8]],{c:haut,n:8});
  an(CH,1);for(const s of SEI)rohr([[3.2,1.8,s*1],[4.9,6,s*3],[3.4,10,s*3.6]],.45,gold,5);dreh([[10,3.3,4.3],[11.6,2.6,3]],{c:gold,n:12,auf:1});an(CH,2);orte([5.5,7,0],rot(0,0,.785),()=>kug(0,0,0,.8,1.5,1.5,hell(feuer?'#ffb050':'#6fb8ff',1.15),{n:4,m:2}));
  // Arme: gefiederte Schulterstuecke, weisse Aermel, Panzerhandschuhe
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);dreh([[-.4,2.3],[3,2.3],[6.8,1.9]],{c:tuch,n:9});an(a,1);kug(0,-.2,s*.9,4.5,3.4,4.6,stahl,{n:9,m:5,e:.85});for(const[y,r]of[[1.8,4.7],[3.6,4]])dreh([[y-1,r,r,0,s*.9],[y+.6,r*.92,r*.92,0,s*.9]],{c:y<2?gold:stahl2,n:9,auf:1});for(const q of[-1,0,1])zacke([q*2.4,-.6,s*3.6],[q*3,-.9,s*6],[q*3.4,-.4,s*(9-Math.abs(q)*1.6)],1.2,q?stahl:gold);an(f);dreh([[-.4,1.9],[2.6,2]],{c:tuch,n:8});an(f,1);dreh([[2,2.9],[3.2,2.5],[7,2]],{c:stahl,n:10});dreh([[1.6,3.1],[2.6,3]],{c:gold,n:10});an(h,.6);kug(0,0,0,2.4,2.3,2.4,stahl2,{n:8,m:5,e:.9})}
  // Beine: blaue Struempfe, Beinschienen
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-.8,2.8],[2,3],[7.6,2.3]],{c:blau,n:10});an(s,1);kug(.5,0,0,2.6,2.5,2.5,gold,{n:8,m:4});dreh([[.6,2.5],[3.4,2.7],[7.8,1.9]],{c:stahl,n:10});an(f,.9);dreh([[-2.2,3.6,1.9,1.5],[-1.4,3.7,2.1,1.5],[.2,2.4,2,.5],[2.2,1.9,1.9,-.1]],{c:stahl,n:11});an(f,1);dreh([[-2.2,1.4,1.7,3.4],[-.7,1.2,1.5,3.1]],{c:gold,n:7})}
  // Kopf: strenges Gesicht im offenen Fluegelhelm mit Wangenklappen, darunter langes Haar
  const E={x:.3,y:6.2,z:0,rx:5.9,ry:6.4,rz:5.6};an(HD);kopf(E,haut,{kinn:[2,2.1],nase:.58});
  an(AUG);for(const s of SEI)blick(E,s,{z:2.45,y:5.9,w:1.5,h:.98,iris:feuer?'#ff9020':'#3a9cff',schraeg:.38,lid:'#2c1c14',hoehle:'#a07c6c'});an(HD);for(const s of SEI)braue(E,s,2.5,7.5,1.6,.5,.42,haar2,.4);hart(E,2.75,1.3,'#8a3c40',.22);
  kappe(E,[[-.6,.5,2],[2.4,.7,1.75],[5.6,.8,1.5],[8.4,.7,1.3],[10,.5,1.2]],haar,{n:16});for(const s of SEI)rohr([[-1.4,6,s*5.4],[-1.8,2,s*6.4],[-1.4,-3,s*6.6],[.4,-7.6,s*6]],[1.5,1.8,1.5,.08],haar2,6);
  strang(haar,haar2,[2,4.8],v=>(.6+.55*Math.sin(Math.min(1,v+.1)*3.0))*(v>.96?.2:1),{welle:.05});
  an(HD,1);kappe(E,[[7.6,1.3,1.3],[8.8,1.5,.5],[9.6,1.5,0],[11.4,1.5,0],[13,1.2,0],[14,.2,0]],stahl,{n:18,w:.08});
  for(const s of SEI){const A=[[7.9,1.3],[5.2,1.35],[2.2,1.1],[.2,.6]].map(([y,d],i)=>{const u=(y-E.y)/E.ry,f=Math.sqrt(1-u*u);return[y,E.rx*f+d,E.rz*f+d,E.x]});dreh(A,{c:stahl,n:5,auf:1,a0:s>0?.86:-1.75,a1:s>0?1.75:-.86,e:1});const q=(y,a,d)=>{const u=(y-E.y)/E.ry,f=Math.sqrt(1-u*u);return[E.x+Math.cos(a)*(E.rx*f+d),y,s*Math.sin(a)*(E.rz*f+d)]};rohr([q(8.6,.5,1.6),q(7.4,.84,1.5),q(4.6,.84,1.5),q(2,.84,1.3),q(.2,.95,.8)],[.4,.5,.5,.45,.3],gold,5);rohr([[7.5,9.8,0],q(8.9,.45,1.6),q(8,.95,1.5)],[.65,.55,.4],gold,5)}
  zacke([7.1,10.4,0],[7.5,8.2,0],[7,6.6,0],.75,gold);for(const x of[0,1,2,3])zacke([5-x*2.9,12.6+Math.sin(x*.9)*1.4,0],[4-x*3.1,15+Math.sin(x*.9)*1.6,0],[1.6-x*3.6,18.4-x*.9,0],1.1,x%2?stahl2:gold);
  an(HD,2);kug(7.4,10.4,0,.6,1.2,.9,hell(feuer?'#ffb050':'#6fb8ff',1.15),{n:5,m:3});an(HD,1);
  const fe=(x,y,z,dx,dy,dz,l,w)=>{const Y=nrm([dx,dy,dz]),X=quer([0,1,.01],Y);orte([x,y,z],[X,Y,crs(X,Y)],()=>klinge([[0,-w*.4,w*.5,.35],[l*.55,-w*.8,w,.4],[l,0,w*.2,.05]],stahl,feder))};for(const s of SEI){kug(.2,8.4,s*6.8,1.6,1.6,.9,gold,{n:8,m:4});fe(0,9,s*7.1,-.45,.9,s*.36,9.6,1.7);fe(-.6,8.4,s*7.1,-.85,.6,s*.4,8.2,1.5);fe(-.8,7.6,s*7,-1,.16,s*.4,6.4,1.3)}
  // Strahlenkranz statt rundem Heiligenschein
  an(HD,2);{const hc=hell(feuer?'#ff9a3c':'#ffd24a',1.15),L=[];for(let i=0;i<=16;i++)L.push([-7.4,9+Math.sin(i/16*TAU)*7.4,Math.cos(i/16*TAU)*7.4]);rohr(L,.5,hc,4);for(let i=0;i<9;i++){const a=(-.12+i/8*1.24)*3.14159,c=Math.cos(a),d=Math.sin(a),l=i%2?4:6.6;zacke([-7.4,9+d*7.4,c*7.4],[-7.6,9+d*(7.4+l*.5),c*(7.4+l*.5)],[-8,9+d*(7.4+l),c*(7.4+l)],.85,hc,4)}}
  // Schwingen: Armknochen, Deckfedern, lange Schwungfedern
  for(const sg of SEI){const i=CAP+(sg>0?0:2),F=(b,x,y,w,l,br,c,c2,z,gl)=>{an(b);const d=[Math.sin(w),-Math.cos(w),0];orte([x,y,z],[[-d[1],d[0],0],d,[0,0,-1]].map((v,e)=>e===0?[d[1]*-1,d[0],0]:v),()=>{klinge([[0,-br*.35,br*.35,.25],[l*.5,-br*.9,br*.9,.42],[l*(gl?.72:.85),-br*.82,br*.82,.34],...(gl?[]:[[l,-br*.05,br*.12,.06]])],c,c2,{m:.5});if(gl){W.GL=2;klinge([[l*.72,-br*.82,br*.82,.34],[l,-br*.05,br*.12,.06]],gl,gl,{m:.5})}})};
   an(i);rohr([[-.6,0,0],[5.4,1.2,0],[11,.2,0]],[1.5,1.7,1.7],weiss,7);an(i+1);rohr([[0,.2,0],[5,1.2,0],[10.4,-.2,0],[12.8,-2,0]],[1.7,1.5,1,.1],weiss,7);
   [[1.4,11,-.1,2.1],[4.6,12.8,.02,2.2],[7.8,14.2,.14,2.3],[10.4,15.2,.24,2.3]].forEach(([x,l,w,b],e)=>F(i,x,0,w,l,b,e%2?grau:weiss,e%2?weiss:grau,0));
   [[1.6,17.4,.34,2.3],[4.4,18.2,.56,2.3],[6.8,17.8,.82,2.2],[9,16.4,1.08,2.1],[10.8,14,1.36,1.8]].forEach(([x,l,w,b],e)=>F(i+1,x,0,w,l,b,e%2?grau:weiss,e%2?weiss:grau,0,licht));
   for(const[b,x,w]of[[i,4,.04],[i,8.6,.2],[i+1,3.2,.5],[i+1,7.4,.95]])F(b,x,.6,w,7.4,2.3,feuer?'#ffdcb8':'#c4d6fa',weiss,.6*sg)}
  // Gleve: weisser Schaft, goldene Schwingen am Kopf, breite leuchtende Klinge
  an(WPN);dreh([[-20,.95],[15,1]],{c:feuer?'#5a2430':'#34477e',n:7});an(WPN,1);for(const y of[-19,-10.5,-7.5,1.8,4.8,13.4])dreh([[y,1.35],[y+1,1.35]],{c:gold,n:8});dreh([[-23.4,.05],[-21,1.1],[-19.4,1.2]],{c:stahl,n:6});kug(0,16,0,1.9,1.9,1.7,gold,{n:8,m:5});for(const s of SEI)rohr([[0,15.4,0],[s*3.6,16,0],[s*5.4,19,0],[s*4.6,21.6,0]],[1.1,1,.7,.1],gold,6);
  an(WPN,.9);klinge([[17,-1.1,1.5,.8],[20,-1.6,3.4,.95],[26,-1.9,4.8,.95],[32,-1.2,4,.75],[36.4,1,2.6,.4],[39,2.2,2.3,.08]],dk(stahl,.9),'#ffffff',{m:.28});an(WPN,2);for(const s of SEI){W.neuesTeil();const c=hell(glut,1.3),P=[[0,18.4],[1.1,22],[1.5,27],[1,32],[0,29],[-.4,24]].map(([x,y])=>[x,y,s*1.08]);for(let i=1;i<5;i++)dr(P[0],P[i],P[i+1],c,c,c,[0,24,-s*9])}
  zier(Object.assign({},C,{mark:C.mark==='halo'?null:C.mark}),{k:13.6,r:6.9,s:[9.6,6.4],fl:1})};
 W.neu(7);

 // ============================================================ 8 VOLTAR: Sturmschmied. Klein, breit, Riesenfaeuste aus Sturmmetall. Boxt, stampft, federt
 D[8]={zier:false,kk:.84,bl:1.12,hh:12.8,ta:3,ha:12,kh:17,sh:[9.2,9.2],bm:5.8,oa:7,ua:7.2,hw:4,os:6,us:6.3,kn:2.6,ro:5.6,kl:1,takt:2.35,
  busch:[[6.4,.4,0],[8.2,-2.6,0],[8.6,-6,0],[8.2,-9.4,0]],
  zusatz(x){handR(x);handL(x);lid(x,5.8);if(!x.lieg)for(const i of[HAR,HAL]){const e=x.s.bones[i].matrixWorld.elements,u=e[13]+Math.min(0,e[5]*8)-5.4*x.k*Math.sqrt(Math.max(0,1-(e[5]/x.k)**2))-x.R.y;if(u<0)e[13]-=u}const f=i=>{const e=x.s.bones[i].matrixWorld.elements;return[e[12]+e[4]*5.4,e[13]+e[5]*5.4,e[14]+e[6]*5.4]};x.s.faust=[f(HAR),f(HAL)];x.s.spule=SEI.map(s=>x.we(add(x.cb,ap(x.Mc,[-8.4,17.4,s*13.4]))))}};
 {const m=satz({H:[0,-.6,0],y:[-.3,.1,0],c:[-.12,.12,0],n:[0,-.04,0],R:[8.2,1.4,6.4],L:[11.4,2.6,-4.6],W:[0,1,0],E:[1,0,0],A:[-4.6,0,5.6,0],B:[5.2,0,-5,0]}),I=m({R:[5.4,-4.4,11.4],L:[8.6,-3.6,-10.4],c:[-.12,.16,0],n:[0,.02,0]}),
   // rechte Gerade
   GA=m({H:[-2.4,-1.8,1],y:[-.7,.06,.08],c:[-.6,.04,.06],n:[0,.06,-.06],R:[-3.4,1.4,10.4],L:[10.4,3.6,-3],A:[-6,0,5.8,0],B:[5,0,-5,0],s:[.94,0,0]}),
   GB=m({H:[5,-1.6,-.6],y:[.3,.22,0],c:[.55,.18,0],n:[0,.02,0],R:[10.6,3.4,9.6],L:[4,.4,-8.4],A:[-6.4,0,5.6,.6],B:[9.4,0,-5,0],s:[1.06,0,0]}),
   GC=m({H:[4.6,-1.8,-.6],y:[.36,.2,0],c:[.6,.14,0],R:[9.6,2.4,9],L:[4,.6,-8],A:[-6.4,0,5.6,.6],B:[9.4,0,-5,0]}),
   // linker Schwinger von unten
   HA=m({H:[-1.6,-4,-1.4],y:[.62,.24,-.1],c:[.5,.2,-.1],n:[0,-.1,.06],R:[8.6,4,3.4],L:[-3,-5.4,-11],A:[5,0,5.8,0],B:[-6,0,-5.4,.2],s:[.88,0,0]}),
   HB=m({H:[4.4,.4,.6],y:[-.3,-.06,.06],c:[-.5,-.1,.06],n:[0,-.14,0],R:[3,.4,9.4],L:[10.4,7,-8.6],A:[8.6,0,5.4,0],B:[-6,0,-5,.7],s:[1.12,0,1.4]}),
   HC=m({H:[4,0,.6],y:[-.66,-.12,.1],c:[-.7,-.14,.1],n:[0,-.16,0],R:[3,0,9.4],L:[9,12.4,-2],A:[8.4,0,5.4,0],B:[-6,0,-5,.7],s:[1.06,0,.6]}),
   // Kugelblitz: zwischen den Faeusten laden, dann hinausstossen
   SA=m({H:[-3,-3,1],y:[.55,.1,.04],c:[.45,.1,0],n:[0,0,0],R:[2.4,-2,12],L:[7.4,-1.4,2.4],A:[-6.4,0,6,0],B:[5.6,0,-5.4,0],s:[.9,0,0]}),
   SB=m({H:[4.6,-2.6,0],y:[0,.16,0],c:[0,.14,0],R:[13.6,2.6,4.8],L:[13.6,2.6,-4.8],A:[-6.6,0,5.8,.6],B:[8.4,0,-5.4,0],s:[1.05,0,0]}),
   DV=m({H:[3,-.6,0],y:[.5,.84,.08],c:[.3,.2,0],n:[0,-.5,0],R:[6.4,11.6,9.4],L:[-3,-6.4,-11],A:[-10,2.4,5,1],B:[-5,5,-5,.8],s:[1.02,0,2]}),
   DR=m({H:[-2,-2.4,0],y:[0,-.3,0],c:[0,-.1,0],n:[0,.3,0],R:[10,5,4.6],L:[10,5,-4.6],A:[7,1,5.6,-.5],B:[-5,0,-5.6,.2]}),
   UA=m({H:[-1,-4.6,0],y:[0,.3,0],c:[0,.2,0],n:[0,.1,0],R:[3,-5,14],L:[3,-5,-14],A:[1,0,7,0],B:[-1,0,-7,0],s:[.84,0,0]}),
   UB=m({H:[0,2,0],y:[0,-.24,0],c:[0,-.2,0],n:[0,-.36,0],R:[1,15,5.6],L:[1,15,-5.6],A:[-1,0,5.6,.8],B:[-4,3,-5.6,.9],s:[1.13,0,11]}),
   UC=m({H:[3.4,-5.4,0],y:[0,.58,0],c:[0,.44,0],n:[0,-.5,0],R:[13.4,-1.4,5.4],L:[13.4,-1.4,-5.4],A:[-6.4,0,6.6,.6],B:[6,0,-6.6,0],s:[.86,0,0]}),
   UD=m({H:[0,-1,0],y:[0,-.14,0],c:[0,-.14,0],n:[0,-.2,0],R:[2.6,11.4,12.6],L:[2.6,11.4,-12.6],A:[-3,0,7,0],B:[3,0,-7,0],s:[1.03,0,0]}),
   TR=m({H:[-3,-1.6,0],y:[.3,-.2,-.14],c:[.3,-.2,-.12],n:[.7,-.2,-.24],R:[4,4,9],L:[8,7,-6],A:[-6.6,0,5.8,.2],B:[3.4,1.4,-5.4,-.4],s:[.93,0,0]}),
   K1=m({H:[-3,1,0],y:[.9,-.34,.2],c:[.4,-.3,.2],n:[.6,-.4,.3],R:[0,9,14],L:[0,9.4,-14],A:[4,2.4,6,-.5],B:[-5,0,-5.6,.2],s:[1.08,.12,4]}),
   K2=m({H:[-4,-9.2,0],y:[.1,-.12,0],c:[0,.1,.06],n:[.2,.3,.2],R:[4,-8.4,12],L:[3,-8.6,-12],A:[8.4,.4,6.6,-.5],B:[8.8,.4,-6.2,-.5],s:[.86,0,0]}),
   K2b=m({H:[-4,-8.8,0],y:[0,-.2,-.06],c:[0,-.06,-.08],n:[-.3,-.1,-.3],R:[6,-6.4,12],L:[5,-6.8,-12],A:[8.4,.4,6.6,-.5],B:[8.8,.4,-6.2,-.5]}),
   K3=m({H:[0,-1,0],y:[0,0,0],c:[0,-.04,0],n:[.4,0,.16],R:[-2,9.4,12.6],L:[-2,9,-12.8],A:[2,0,7.4,-.3],B:[5,3,-6.6,-.4],s:[1,1.52,7.2]}),
   SI=m({H:[0,-.8,0],y:[0,-.08,0],c:[0,-.12,0],n:[0,-.14,0],R:[2,10.6,14.6],L:[2,10.6,-14.6],A:[-1,0,7.4,0],B:[1,0,-7.4,0],s:[1.03,0,0]}),
   SJ=m({H:[0,-3,0],y:[0,.14,0],c:[0,.16,0],n:[0,-.1,0],R:[8.4,-.6,6],L:[8.4,-.6,-6],A:[-1,0,7.4,0],B:[1,0,-7.4,0],s:[.92,0,0]}),
   VE=m({H:[-3,-9.2,0],y:[0,.14,0],c:[0,.32,0],n:[0,.44,0],R:[9.4,-3.4,9],L:[9,-3.6,-9],A:[7.4,0,7.6,-.4],B:[7.8,0,-7.2,-.4]});
  bew(8,I,{
   steh(k,m0,S,w){const Z=I.slice(),t=w.tk*.13,b=Math.abs(Math.sin(t)),c=Math.sin(t);Z[O.H+1]+=1.1*b-.6;Z[O.H+2]+=1.5*c;Z[O.y+2]+=.06*c;Z[O.c+2]-=.07*c;Z[O.R+1]+=.9*Math.sin(t*2);Z[O.L+1]-=.9*Math.sin(t*2+.6);Z[O.R]+=.7*c;Z[O.L]-=.7*c;Z[O.s]+=.02*(b-.5);
    return warte(S,170,84,(i,u)=>{const q=I.slice(),s=Math.abs(Math.sin(i*.17));q[O.y]=0;q[O.c]=0;q[O.c+1]=.02;q[O.n+1]=.16;q[O.R]=q[O.L]=10;q[O.R+1]=q[O.L+1]=1.4;q[O.R+2]=5.4+6*s;q[O.L+2]=-5.4-6*s;q[O.A]=-1;q[O.B]=1;return mi(Z,q,u)})||Z},   // haut die Faeuste zusammen, dass es funkt
   lauf(k,m0,S,w){const ph=S.ph,c=Math.cos(ph*TAU),s=Math.sin(ph*TAU),d=Math.cos(ph*TAU*2),P=beine(I,ph,7.6,4,w,4.8);P[O.H]=1;P[O.H+1]=-.8+.65*d;P[O.H+2]=.8*s;P[O.y]=-.13*c;P[O.y+1]=.13;P[O.y+2]=.07*s;P[O.c]=.25*c;P[O.c+1]=.09;P[O.c+2]=-.05*s;P[O.n+2]=-.02*s;P[O.R]=6.4-3.4*c;P[O.R+1]=-.4-1.2*c+.2*d;P[O.R+2]=10;P[O.L]=6.4+3.4*c;P[O.L+1]=-.4+1.2*c+.2*d;P[O.L+2]=-10;P[O.s]=1+.015*d;return P},
   light(k,m0,S,w,p,v){const L=S.nr%2?[GA,GB,GC]:[HA,HB,HC],Z=spur([[0,v],[m0.s-1,L[0],auf],[m0.s+.6,L[1],ab],[m0.s+3,L[2],auf],[m0.e,mi(L[2],I,.35)]],k);return w.v>.5?beine(Z,S.ph,6,4,w,5):Z},
   special(k,m0,S,w,p,v){const Z=spur([[0,v],[m0.s-2,SA,auf],[m0.s-.6,SA],[m0.s+.8,SB,ab],[m0.e-2,SB],[m0.e+3,I]],k);if(k<m0.s){const q=Z.slice(),z=Math.sin(k*2.6)*.35;q[O.R+2]+=z;q[O.L+2]-=z;return q}return Z},
   dash(k,m0,S,w,p){const r=p.dashD<0,Z=(r?DR:DV).slice(),u=auf(klemm(k/4,0,1));Z[O.s]*=mix(.8,1,u);if(!r){Z[O.y+2]+=.1*Math.sin(k*.7);Z[O.B]+=3*Math.sin(k*.7);Z[O.A]-=3*Math.sin(k*.7)}return Z},
   ult(k,m0,S,w,p,v){const Z=spur([[0,v],[4,UA,auf],[m0.s-3,UB,auf],[m0.s-1,UB],[m0.s+1.4,UC,ab],[m0.s+9,UC],[m0.e,UD,auf],[m0.e+7,I]],k);return Z},
   hit(k){return spur([[0,TR,auf],[5,TR],[12,I]],k)},
   ko(k,m0,S,w,p,v){return spur([[0,v],[8,K1,auf],[15,K2,ab],[19,K2b,auf],[26,K2,weich],[30,K2b,weich],[37,K3,ab],[40,mi(K3,K2,.07)],[44,K3]],k)},   // plumpst auf den Hosenboden, schwankt, kippt um
   sieg(k){const i=k%56,Z=k<8?spur([[0,I],[8,SJ,auf]],k):spur([[0,SJ],[9,SI,auf],[34,SI],[46,SJ,weich],[56,SJ]],(k-8)%56).slice(),j=(k-8)%56;if(k>8&&j>9&&j<34){const b=Math.sin((j-9)*.5);Z[O.R+2]-=1.1*b;Z[O.L+2]+=1.1*b;Z[O.s]+=.02*b;Z[O.n]=(Math.floor((k-8)/56)%2?1:-1)*.5}return Z},   // laesst die Muskeln spielen
   verloren(k){const Z=spur([[0,I],[7,TR,auf],[18,VE,ab],[21,mi(VE,I,.1)],[25,VE]],k).slice();if(k>25){const i=(k-25)%74,h=i<20?Math.sin(i/20*Math.PI):0;Z[O.R+1]+=h*11;Z[O.c+1]-=h*.2;Z[O.n]+=i>30?.3*Math.sin((i-30)*.28)*klemm((74-i)/20,0,1):0}return Z}})}   // sitzt am Boden, schlaegt auf die Erde, schuettelt den Kopf
 FIG[8]=W.inTeilen(function*(C){const gelb=C.acc==='#ffb040',blitz=gelb?'#ffc040':'#6fd4ff',stahl='#7f93b8',stahl2='#51648c',hl='#c2d2ee',tuch='#27407c',leder='#8a4f2a',leder2='#5e331c',kupfer='#e08a44',gold='#f0b838',haut=dk(Q.mixh(C.skin,'#e8a880',.55),1.04),bart='#e0662a',bart2='#a83a18',dun='#232a3e';
  // Hose, Guertel mit Zahnradschnalle
  yield;an(HIP);dreh([[-3.6,5,6],[-.5,6.2,7.2],[3.4,6.2,7.2]],{c:dun,n:14});dreh([[.4,6.7,7.7],[3,6.7,7.7]],{c:leder2,n:13,auf:1});an(HIP,1);orte([7,1.7,0],rot(0,-1.571,0),()=>{dreh([[-.6,2.9],[.6,2.7]],{c:gold,n:8,e:.8});dreh([[.5,1.5],[1,1.4]],{c:stahl2,n:6})});
  // Schuerze: zwei Glieder vorn
  yield;for(const[b,y0,y1,w0,w1]of[[TAB,1,-5.6,4.4,4.8],[TAB+1,.3,-4.6,4.8,4.4]]){an(b);const k=Q.col(leder),q=farb(k,.8);W.neuesTeil();const P=[[1,y0,-w0],[1.6,y0,0],[1,y0,w0],[.9,y1,w1],[1.6,y1,0],[.9,y1,-w1]];for(const s of[.3,-.3]){const V=P.map(v=>[v[0]+s,v[1],v[2]]);for(const t of[[0,1,4],[0,4,5],[1,2,3],[1,3,4]])dr(V[t[0]],V[t[1]],V[t[2]],k,k,q,[-s*99,V[0][1],0])}if(b===TAB+1)rohr([[1.1,y1,-w1],[1.8,y1,0],[1.1,y1,w1]],.5,leder2,5)}
  // Rumpf: Fass aus Muskeln, blaues Hemd, Lederschuerze mit Traegern, Werkzeug
  yield;an(CH);dreh([[-2,6,7],[1.4,7.2,8],[5,7.4,8.8],[8.6,6.8,9],[11,5,7],[12.4,3,3.8]],{c:tuch,n:14});dreh([[-1.6,6.35,7.4],[1.4,7.6,8.4],[5,7.8,9.2],[8.2,7.3,9.3]],{c:leder,n:10,auf:1,a0:-.82,a1:.82});dreh([[7.7,7.5,9.4],[8.7,7.3,9.2]],{c:leder2,n:10,auf:1,a0:-.84,a1:.84});for(const s of SEI)rohr([[6.4,8.2,s*4.6],[3.6,12,s*4.8],[-2,12.2,s*4.8],[-6.4,7,s*4]],.95,leder2,5);
  yield;an(CH,1);for(const s of SEI)kug(6.6,8.2,s*4.8,.8,1.1,1.1,gold,{n:7,m:4});an(CH,2);{W.neuesTeil();const c=hell(blitz,1.2),P=[[2.2,6.4],[-.6,3],[.9,2.8],[-1.6,-.6],[2,3.6],[.5,3.8]].map(([z,y])=>[7.95+.1-Math.max(0,1.4-y)*.25,y,z]);for(const t of[[0,1,2],[0,2,5],[3,4,2],[2,4,5]])dr(P[t[0]],P[t[1]],P[t[2]],c,c,c,[0,4,0])}
  // Ruecken: Tornister mit zwei Spulen, zwischen denen es funkt
  yield;an(CH,.7);orte([-7.6,6,0],null,()=>{dreh([[-4.6,2.4,5.4],[-3,3.2,6.4],[3.4,3.2,6.4],[5,2.4,5.2]],{c:stahl2,n:8,e:.6})});an(CH,1);for(const s of SEI)orte([-7.4,9.4,s*5],rot(0,-.1,s*.8),()=>{dreh([[-1,2.2],[1,1.9],[7.4,1]],{c:stahl,n:8});for(const y of[1.8,3.6,5.4])dreh([[y-.6,2.5-y*.14],[y+.5,2.4-y*.14]],{c:kupfer,n:8});W.GL=2;dreh([[7.2,1.5],[9,1.7],[10.4,1],[14,.05]],{c:hell(blitz,1.25),n:6});W.GL=1});an(CH,2);kug(-11,6,0,.6,2,2,hell(blitz,1.1),{n:8,m:4});
  // Arme: nackt, dick, dann die Riesenfaeuste
  yield;for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);kug(0,.7,0,3.9,3.4,3.9,haut,{n:10,m:4});dreh([[1,3.3],[4,3.5],[7.4,2.6]],{c:haut,n:10});an(a,.6);dreh([[-1.4,4.5],[1.2,4.4],[2.2,3.9]],{c:leder2,n:11,auf:1});an(f);dreh([[-.6,2.7],[2.6,2.9]],{c:haut,n:9});
   yield;an(f,1);dreh([[.6,3.4],[2,4.6],[7.4,4.2]],{c:stahl2,n:11,e:.9});dreh([[1.4,4.9],[2.8,4.9]],{c:gold,n:11});
   yield;an(h,.9);kug(0,4.4,0,5.7,5.2,6,stahl,{n:11,m:6,e:.72});an(h,1);dreh([[-1.6,4.7,4.9],[.4,5,5.2]],{c:gold,n:12,e:.9});for(let i=0;i<4;i++)kug(0,8.8,(i-1.5)*3,2.7,1.9,1.5,i%2?hl:'#a8bce0',{n:6,m:4,e:.8});orte([2.6,4.6,-s*5.6],rot(s*.5,0,-s*.4),()=>kug(0,0,0,2.2,3.4,1.9,hl,{n:7,m:4,e:.85}));an(h,2);for(const x of SEI)for(const z of[-1.9,1.9])rohr([[x*5.5,1.4,z],[x*5.9,4.4,z*1.1],[x*5,7.2,z]],[.6,.75,.5],hell(blitz,1.2),5);kug(0,4.4,s*5.9,2,2,.7,hell(blitz,1.2),{n:8,m:4})}
  // Beine, schwere Stiefel mit Stahlkappe
  yield;for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-1,3.9],[2,4.2],[6.4,3.4]],{c:dun,n:10});an(s);kug(0,0,0,3.3,3.1,3.3,dun,{n:8,m:4});dreh([[1,3.3],[3,3.9],[6.2,3.4]],{c:leder,n:10});an(s,.9);dreh([[1,4],[2.4,4.2]],{c:gold,n:10,auf:1});an(f);dreh([[-2.6,5,3.4,1.5],[-1.5,5.2,3.6,1.5],[.6,3.8,3.2,.6],[2.4,3.1,3.1,0]],{c:leder2,n:12,e:.9});an(f,1);dreh([[-2.4,2.6,3,4.2],[-.8,2.4,2.9,4],[.2,1.2,1.8,3.4]],{c:stahl,n:9,e:.9})}
  // Schulterplatten, genietet
  yield;for(const[a,s]of[[UAR,1],[UAL,-1]]){an(a,.8);dreh([[-3.4,2.6,3,0,s*.8],[-1.8,5.2,5.4,0,s*1],[.8,5.9,6,0,s*1.2],[2,5.6,5.7,0,s*1.2]],{c:stahl2,n:9,e:.8});an(a,1);dreh([[1.2,6.1,6.2,0,s*1.2],[2.2,5.9,6,0,s*1.2]],{c:gold,n:9,e:.8,auf:1});for(const q of[-1,0,1])kug(q*3.6,-1.2,s*(5.2-Math.abs(q)*1.3),.8,.8,.8,hl,{n:5,m:3})}
  // Kopf: wuchtige Stirn, Augen tief im Schatten, Blitznarbe, Haarkamm, schwerer Bart mit Eisenklammern
  yield;const E={x:.3,y:6,z:0,rx:6.3,ry:6.3,rz:6.1};an(HD);kopf(E,haut,{kinn:[1.6,3],nase:1.05,wange:dk(haut,.66)});dreh([[-2,4],[1,4.2]],{c:haut,n:9});
  yield;an(AUG);for(const s of SEI)blick(E,s,{z:2.6,y:5.8,w:1.4,h:.95,iris:gelb?'#ffb820':'#4cc8ff',schraeg:.42,lid:'#2a1008',hoehle:'#6a3a26'});
  yield;an(HD);for(const s of SEI){rohr([auf3(E,s*.5,7,.5),auf3(E,s*2.6,8.1,1.1),auf3(E,s*5,8.7,.5)],[1.25,1.35,.2],bart2,6);kug(-.4,5.6,s*6,1.3,1.9,.9,haut,{n:8,m:5})}rohr([auf3(E,-2.6,9.4,.1),auf3(E,0,8.9,.5),auf3(E,2.6,9.4,.1)],[.8,1.1,.8],dk(haut,.94),6);
  yield;W.GL=2;{const c=hell(blitz,1.2),L=[[3.2,10.8],[2.3,9.2],[3.5,8.4],[4.6,5],[3.9,4.4],[4.9,2.6]];for(let i=0;i<5;i++)rohr([auf3(E,...L[i],.12),auf3(E,...L[i+1],.12)],[.36-.03*i,.3-.04*i],c,4)}W.GL=0;
  // Haarkamm, nach hinten gerissen
  yield;for(let i=0;i<6;i++){const a=.5+i*.36,c=Math.cos(a),d=Math.sin(a);for(const s of i%2?[0]:[-1,1])zacke([E.x+c*5.9,E.y+d*5.9,s*1.1],[E.x+c*8.4-.8,E.y+d*8.6,s*1.5],[E.x+c*9.6-4.2,E.y+d*11.4,s*1.7],1.9,i%2?bart2:bart)}
  // Bart: Backen, haengender Schnurrbart, fuenf Spitzen
  yield;kug(1.8,-.4,0,5.6,4.2,5.6,bart,{n:10,m:5,sh:[.75,1.05],e:.9});for(const s of SEI){rohr([[.6,7.4,s*5.9],[2,4,s*6.1],[3.8,.6,s*5]],[1,1.9,1.7],bart,6);rohr([[6.9,3.2,s*.4],[6.6,2.2,s*2.6],[5.6,-1,s*4.4],[5.2,-4.6,s*4.4]],[1,1.5,1.1,.06],'#d9652a',6);zacke([4.6,-1.4,s*4],[8.2,-5,s*5.6],[8.8,-10,s*5.8],2.2,bart2,6);an(HD,1);orte([8,-4.6,s*5.5],rot(0,-.3,0),()=>dreh([[-.7,2],[.7,2.1]],{c:stahl2,n:7}));an(HD)}
  yield;strang(bart,bart2,[2.4,4.6],v=>v>.94?.06:1.12-.8*v,{n:7,welle:.12});an(W.CRE+2,1);dreh([[-.8,1.7,3],[1,1.9,3.3]],{c:stahl2,n:8});
  // Eisenreif mit Stirnplatte
  yield;an(HD,1);dreh([[9.2,6,5.9],[10.4,5.5,5.4]],{c:stahl2,n:12,auf:1});orte(auf3(E,0,9.7,.3),rot(0,1.06,0),()=>{dreh([[-.5,2.1,2.6],[.6,1.7,2.2]],{c:gold,n:6})});an(HD,2);kug(...auf3(E,0,9.7,.9),.7,.9,.9,hell(blitz,1.15),{n:6,m:3});an(HD);
  yield;zier(C,{k:13,r:6.9,s:[9.6,9]})});
 W.neu(8);

 // ============================================================ 9 SYLVA: Wurzelhexe, ganz aus Rinde. Geweih, Wurzelkrone, gluehende Risse, Blaetterrock, Wurzelstab. Schleicht gebueckt, wiegt sich wie ein Baum
 D[9]={zier:false,kk:.84,bl:1.18,hh:13.8,ta:2.5,ha:10.6,kh:19,sh:[8,5.5],bm:4.9,oa:6.8,ua:7.1,hw:2.7,os:6.8,us:7,kn:2,ro:4,kl:24,takt:2.25,griff:-8,
  busch:[[-4.8,8,0],[-7.2,2.6,0],[-7.8,-4,0],[-8.4,-10.4,0]],
  zusatz(x){schaft(x,17);handG(x);rockS(x,ZUS+1,{t:.8});lid(x,5.9);const S=x.S;   // beim K.o. bleibt der Stab stehen und schlaegt Wurzeln
   if(x.art==='ko'){if(!S.stab||S.stab.t!==S.ko)S.stab={t:S.ko,o:x.we(x.wr)};const t=x.tk-S.ko,u=klemm(t/9,0,1),a=.16*Math.sin(t*.5)*Math.exp(-t*.06),o=S.stab.o,X=x.wd([1,0,0]),Z=x.wd([0,0,1]),Y=nrm([X[0]*a,1,X[2]*a]),Xq=quer([x.R.c,0,x.R.s],Y);x.welt(WPN,Xq,Y,crs(Xq,Y),[o[0],mix(o[1],x.R.y+x.k*15.4,u),o[2]]);x.s.stab=[o[0],o[2]]}}};
 {const m=satz({H:[0,-2,0],y:[-.34,.2,0],c:[-.14,.2,0],n:[0,-.1,.05],R:[6.4,.6,9.6],L:[6.4,3.4,-8],W:[.14,1,.34],E:[1,0,0],N:[0,0,.05],A:[-4.4,0,3.6,0],B:[4.6,0,-3.4,0]}),I=m({}),
   // Angriff 1: Stab ueber die Schulter zurueck, dann wie ein Katapult
   CA=m({H:[-3,-1.2,0],y:[-.2,-.2,.04],c:[-.2,-.26,.06],n:[0,.1,0],R:[-1.4,8.4,7],L:[8,4,-5],W:[-.82,.5,.2],E:[0,1,0],A:[-6,0,3.8,0],B:[4.4,1,-3.4,-.3],s:[1.03,0,0]}),
   CB=m({H:[4,-2.6,0],y:[.1,.34,0],c:[.14,.3,0],n:[0,-.3,0],R:[11,3.6,4.6],L:[-2.6,-2,-10],W:[.8,.72,0],E:[0,-1,0],A:[-5.6,0,3.8,.5],B:[8.4,0,-3.6,0],s:[.96,0,0]}),
   CC2=m({H:[4,-3.4,0],y:[.16,.42,0],c:[.16,.36,0],n:[0,-.4,0],R:[10.8,-.4,4.4],L:[-3.4,-1.4,-10.4],W:[.9,.5,0],E:[0,-1,0],A:[-5.6,0,3.8,.6],B:[8.4,0,-3.6,0],s:[.94,0,0]}),
   // Angriff 2: linke Hand schleudert von unten
   TA=m({H:[-2.4,-4,-1],y:[.5,.34,-.08],c:[.46,.26,-.08],n:[0,-.2,0],R:[6.6,.6,8.6],L:[-5,-6,-9],W:[.1,1,.2],A:[4.4,0,3.8,0],B:[-5.4,0,-3.6,.2],s:[.9,0,0]}),
   TB=m({H:[3,-.4,0],y:[-.36,-.04,.04],c:[-.4,-.08,.04],n:[0,-.12,0],R:[5,1.6,9.4],L:[11.6,7,-4],W:[.04,1,.3],A:[6.4,0,3.8,0],B:[-5.6,0,-3.6,.6],s:[1.08,0,0]}),
   TC=m({H:[2.8,0,0],y:[-.5,-.12,.06],c:[-.5,-.14,.06],n:[0,-.16,0],R:[5,1.6,9.4],L:[7.4,12,-4],W:[.04,1,.3],A:[6.4,0,3.8,0],B:[-5.6,0,-3.6,.6],s:[1.05,0,0]}),
   // Wurzelfalle: Stab in den Boden rammen, dann die Krallenhand hochreissen
   SA=m({H:[-.6,.6,0],y:[0,-.12,0],c:[0,-.14,0],n:[0,-.1,0],R:[7,10.4,3.4],W:[.06,1,0],E:[0,0,1],N:[1,0,.05],s:[1.08,0,1]}),
   SB=m({H:[1,-4.8,0],y:[0,.36,0],c:[0,.3,0],n:[0,-.4,0],R:[9.8,1.6,2.8],W:[-.6,1,0],E:[0,0,1],N:[1,0,.05],A:[-5,0,4.4,0],B:[5.6,0,-4.2,0],s:[.88,0,0]}),
   SC=m({H:[.4,-2,0],y:[.3,.06,0],c:[.2,.02,0],n:[0,-.16,0],R:[9,1,7.6],L:[9,9.4,-7],W:[.06,1,.16],E:[0,0,1],A:[-5,0,4.4,0],B:[5.6,0,-4.2,0],s:[1.03,0,0]}),
   // Dash: reitet seitlich auf einer Wurzelwelle
   DV=m({H:[-1,-5,0],y:[-1.2,.1,-.34],c:[-.1,.1,-.2],n:[0,.1,.1],R:[-1.4,3.6,11],L:[1,5.4,-12],W:[-.3,-.24,.92],E:[0,1,0],A:[-7.4,1.6,2.4,0],B:[7.4,1.6,-2,0],s:[.92,0,2.4]}),
   DR=m({H:[-2,-4,0],y:[-.2,-.24,0],c:[0,-.1,0],n:[0,.24,0],R:[9.4,2.4,5],L:[9.4,4,-5.4],W:[.1,1,-.2],A:[6,1,3.4,-.4],B:[-6,1,-3.4,.3],s:[.94,0,1.4]}),
   UA=m({H:[0,-8,0],y:[0,.44,0],c:[0,.4,0],n:[0,-.1,0],R:[6.4,-1.4,9.4],L:[10,-6.4,-5],W:[-.8,.9,.4],E:[0,0,1],A:[-6.6,0,4,.9],B:[5,0,-4,0],s:[.9,0,0]}),
   UB=m({H:[0,-7.4,0],y:[0,.5,0],c:[0,.44,0],n:[0,.2,0],R:[6.8,-2.4,9.4],L:[11,-7,-4],W:[-.9,.9,.4],E:[0,0,1],A:[-6.6,0,4,.9],B:[5,0,-4,0],s:[.86,0,0]}),
   UC=m({H:[.6,1.2,0],y:[0,-.22,0],c:[0,-.26,0],n:[0,-.34,0],R:[2.4,13,8],L:[2.4,13.4,-8.4],W:[-.1,.94,.34],E:[1,0,0],A:[-3.4,0,5,.2],B:[3.6,0,-5,.2],s:[1.14,0,2.4]}),
   UD=m({H:[.4,.4,0],y:[0,-.14,0],c:[0,-.2,0],n:[0,-.2,0],R:[4,11,9.4],L:[4.6,10.4,-9.8],W:[0,.94,.34],E:[1,0,0],A:[-3.4,0,5,0],B:[3.6,0,-5,0],s:[1.04,0,0]}),
   TR=m({H:[-3,-3,0],y:[.4,.3,.14],c:[.3,.34,.1],n:[.2,.3,.2],R:[6,5.4,3],L:[7,6.4,1.4],W:[-.5,.8,-.4],E:[1,0,0],A:[-5,0,3.6,.2],B:[2.4,0,-3.4,-.2],s:[.9,0,0]}),
   // K.o.: wird stocksteif und kippt wie ein gefaellter Baum
   K1=m({H:[0,0,0],y:[0,0,0],c:[0,-.06,0],n:[0,-.1,0],R:[1.4,11.4,10],L:[1.4,11.4,-10],W:[0,1,0],A:[0,0,2.6,0],B:[0,0,-2.6,0],s:[1.1,-.07,0]}),
   K2=m({H:[0,0,0],y:[0,0,.04],c:[0,-.06,0],n:[0,-.14,0],R:[1.4,11.4,10],L:[1.4,11.4,-10],W:[0,1,0],A:[0,0,2.6,0],B:[0,0,-2.6,0],s:[1.06,.1,0]}),
   K3=m({H:[0,0,0],y:[0,0,0],c:[0,-.06,0],n:[0,0,0],R:[1.4,11.4,10.4],L:[1.4,11,-10.4],W:[0,1,0],A:[0,0,2.6,0],B:[0,0,-2.6,0],s:[1,1.54,4.4]}),
   // Sieg: Baumhaltung auf einem Bein, Stab ueber dem Kopf
   SI=m({H:[0,.6,1.6],y:[.2,-.06,0],c:[0,-.08,0],n:[-.1,-.12,0],R:[1,13.4,5.4],L:[1,13.4,-5.4],W:[0,.24,-.97],E:[0,1,0],A:[0,0,1.8,0],B:[2.6,8.4,-.6,.5],s:[1.05,0,0]}),
   VE=m({H:[-1,-6,0],y:[.1,.42,.06],c:[.06,.56,.06],n:[0,.6,.1],R:[7,.4,7.4],L:[6,-7.4,-5.4],W:[-1,.86,.3],A:[-3.6,0,4,.2],B:[3.4,0,-4,0],s:[.94,0,0]});
  bew(9,I,{
   steh(k,m0,S,w){const Z=I.slice(),a=Math.sin(w.tk*.036),b=Math.sin(w.tk*.036-.7),c=Math.sin(w.tk*.09);Z[O.H+2]+=1.5*a;Z[O.y+2]+=.09*a;Z[O.c+2]+=.1*b;Z[O.n+2]-=.14*b;Z[O.L]+=1.6*Math.sin(w.tk*.06);Z[O.L+1]+=1.8*c;Z[O.L+2]+=1.2*Math.cos(w.tk*.06);Z[O.H+1]+=.4*c;Z[O.W+2]+=.05*a;Z[O.R+2]-=.5*a;
    return warte(S,180,120,(i,u)=>{const q=I.slice(),s=Math.sin(i*.11);q[O.y]=.1;q[O.y+1]=.34;q[O.c+1]=.4;q[O.n+1]=.16;q[O.H+1]=-4.6;q[O.L]=10+1.4*Math.cos(i*.11);q[O.L+1]=-2+4*weich(klemm((i-30)/60,0,1));q[O.L+2]=-3+1.4*s;return mi(Z,q,u)})||Z},   // beugt sich vor und lockt eine Ranke aus dem Boden
   lauf(k,m0,S,w){const ph=S.ph,c=Math.cos(ph*TAU),s=Math.sin(ph*TAU),d=Math.cos(ph*TAU*2),P=beine(I,ph,8.4,5,w,3.2);P[O.H]=1.4;P[O.H+1]=-3+.6*d;P[O.H+2]=.6*s;P[O.y]=-.16*c;P[O.y+1]=.32;P[O.y+2]=.04*s;P[O.c]=.13*c;P[O.c+1]=.24;P[O.c+2]=.03*s;P[O.n+1]=-.28;P[O.n+2]=-.04*s;P[O.R]=8.2+2.4*c;P[O.R+1]=5.2+.5*s;P[O.R+2]=6.6;P[O.W]=-.5-.1*c;P[O.W+1]=1;P[O.W+2]=.22;P[O.L]=7.4-1.5*c;P[O.L+1]=5.2+.4*d;P[O.L+2]=-7;return P},
   light(k,m0,S,w,p,v){const L=S.nr%2?[CA,CB,CC2]:[TA,TB,TC],Z=spur([[0,v],[m0.s-1,L[0],auf],[m0.s+.8,L[1],ab],[m0.s+3,L[2],auf],[m0.e,mi(L[2],I,.4)]],k);return w.v>.5?beine(Z,S.ph,6.4,5,w,3.2):Z},
   special(k,m0,S,w,p,v){return spur([[0,v],[m0.s-3,SA,auf],[m0.s,SB,ab],[m0.s+4,SB],[m0.s+9,SC,auf],[m0.e,SC],[m0.e+8,I]],k)},
   dash(k,m0,S,w,p){const r=p.dashD<0,Z=(r?DR:DV).slice(),u=auf(klemm(k/5,0,1)),b=Math.sin(k*.55);Z[O.s]*=mix(.84,1,u);Z[O.s+2]+=b*1.1;Z[O.y+2]+=.1*b;Z[O.L+1]+=1.4*b;return Z},
   ult(k,m0,S,w,p,v){const Z=spur([[0,v],[6,UA,auf],[m0.s-3,UB,weich],[m0.s+2,UC,auf],[m0.s+6,UC],[m0.e-2,UD],[m0.e+8,I]],k).slice();if(k>5&&k<m0.s-1){const z=Math.sin(k*2.7)*.3;Z[O.L+2]+=z;Z[O.H+2]+=z*.5}if(k>m0.s+2){const a=Math.sin(k*.22);Z[O.R+2]+=a*klemm((m0.e+4-k)/8,0,1);Z[O.L+2]+=a*klemm((m0.e+4-k)/8,0,1)}return Z},
   hit(k){return spur([[0,TR,auf],[6,TR],[13,I]],k)},
   ko(k,m0,S,w,p,v){return spur([[0,v],[6,K1,auf],[12,K2,weich],[27,K3,ab],[30,mi(K3,K2,.06)],[34,K3],[36,mi(K3,K2,.02)],[38,K3]],k)},
   sieg(k){const Z=spur([[0,I],[9,UA,auf],[24,SI,weich]],k).slice();if(k>9&&k<26)Z[O.y]+=(1-weich(klemm((k-9)/17,0,1)))*6.28;if(k>22){const a=Math.sin(k*.06);Z[O.y+2]+=.09*a;Z[O.c+2]+=.1*a;Z[O.n+2]-=.1*a;Z[O.R+2]+=1.6*a;Z[O.L+2]+=1.6*a;Z[O.s]+=.012*Math.sin(k*.12)}return Z},
   verloren(k){const Z=spur([[0,I],[10,UD,weich],[40,VE,weich]],k).slice();Z[O.c+1]+=.04*Math.sin(k*.05);Z[O.L+2]+=.7*Math.sin(k*.05);return Z}})}   // welkt dahin
 FIG[9]=W.inTeilen(function*(C){const herbst=C.col==='#5a4a2a',glut=herbst?'#ffb43a':C.wg||'#9ae04a',bl1=herbst?'#9a5a20':'#4d5c26',bl2=herbst?'#6a3416':'#2b371a',bl3=herbst?'#c88a2c':'#75822e',rinde='#644126',rinde2='#38241a',haar=herbst?'#42200f':'#123a32',haar2=herbst?'#94461c':'#246a4c',haut='#6e5234',riss=herbst?'#ffb02e':'#9cff3c';
  // Blatt: zweifarbig mit Mittelrippe, Wurzel bei o, zeigt nach d, flache Seite nach q
  yield;const blatt=(o,d,q,l,w,c,c2)=>{const Y=nrm(d),Z=quer(q,Y);orte(o,[crs(Y,Z),Y,Z],()=>klinge([[0,-w*.2,w*.2,.12],[l*.4,-w,w,.5],[l*.72,-w*.72,w*.72,.4],[l,0,.05,.05]],c,c2||dk(c,1.25),{m:.5}))};
  // Huefte, zwei Lagen Blaetterrock
  yield;an(HIP);dreh([[-3,3.2,3.8],[.4,3.6,4.3],[3.2,2.8,3.3]],{c:rinde2,n:11});
  yield;rock(ZUS+1,[[1,3.8,4.5,0],[-3,5.4,6.2,.4],[-7,6.8,7.8,.85],[-9,7.4,8.4,1]],bl2,{n:20,innen:rinde2,fal:.5,zack:(u,i)=>i%4===2?-4.4:i%2?-1.6:1.2});
  yield;rock(ZUS+1,[[2.4,3.5,4.2,0],[-1,5.2,6,.3],[-3.4,6.1,7,.6]],dk(bl1,1.18),{n:16,fal:.5,zack:(u,i)=>i%4===2?-3.6:i%2?-1.2:1});
  yield;an(HIP);for(let i=0;i<5;i++){const a=i*1.257+.4;rohr([[Math.cos(a)*3.7,2.4,Math.sin(a)*4.4],[Math.cos(a+.6)*4.3,1.2,Math.sin(a+.6)*5],[Math.cos(a+1.3)*3.9,2.8,Math.sin(a+1.3)*4.6]],.7,rinde,5)}an(HIP,2);kug(4.6,1.6,0,.8,1.3,1.3,hell(glut,1.1),{n:7,m:4});
  // Mieder aus Rinde, Blattkragen
  yield;an(CH);dreh([[-1,2.7,3.3],[2,2.8,3.4],[5.4,3.9,4.6],[7.6,4,5],[9.4,3.2,4.3],[10.6,2,2.3]],{c:rinde,n:11,e:.95});dreh([[9.6,1.8,1.9],[12.4,1.6,1.7]],{c:haut,n:8});for(const s of SEI)rohr([[3.2,-.6,s*.8],[4.2,3.4,s*2.2],[3.6,8.6,s*2.8]],.5,rinde2,5);
  yield;for(let i=0;i<9;i++){const a=i/9*TAU+.35,c=Math.cos(a),s=Math.sin(a);blatt([c*2.6,10.2,s*3.4],[c*.95,-.28,s*1.1],[0,1,0],5.6+(i%2),1.9,i%2?bl1:bl2)}an(CH,2);kug(4.2,8,0,.8,1.1,1.1,hell(glut,1.15),{n:7,m:4});
  // Panzer aus Rinde, aus den Rissen gluehts
  yield;{an(CH);dreh([[-1,3.2,3.8],[2,3.4,4],[5.4,4.9,5.6],[8,4.8,6],[10,3.4,4.6],[12,2,2.2]],{c:rinde,n:9,e:.85,sh:[.75,1.15]});for(const s of SEI){for(const[y,z,l]of[[9.6,4.6,9],[8.4,6,7.6],[7,6.4,6]])zacke([-1,y,s*z],[-2.4,y+l*.5,s*(z+2.4)],[-3.4,y+l,s*(z+3)],1.9,y>9?rinde:rinde2,6);rohr([[4.6,1,s*.6],[5.6,4.4,s*2.4],[5,8,s*1.2]],.6,rinde2,5)}an(CH,2);for(const L of[[[4.4,0,.3],[5.3,2.6,-.5],[5.6,4.8,.6],[5.3,7.4,-.3],[4.4,9.4,.5]],[[5.5,4.8,.6],[5.2,5.8,2.6],[3.8,7,4.4]],[[5.2,2.8,-.5],[4.7,3.6,-2.6],[3.4,4.8,-4.2]]])rohr(L,L.length>3?[.25,.5,.75,.5,.15]:[.5,.4,.1],hell(riss,1.15),4)}
  // Arme: duenn, Ranken darum, Holzfinger
  yield;for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);dreh([[-.6,2],[2,2.1],[6.8,1.6]],{c:haut,n:8});blatt([0,-1.2,s*1],[-.1,.75,s*.7],[0,-.6,s],5.4,2.2,bl1);an(f);dreh([[-.5,1.7],[3,1.9],[7,1.5]],{c:rinde,n:8});rohr([[1.7,.4,0],[0,2,1.9],[-1.8,3.6,0],[0,5.2,-1.8],[1.6,6.4,0]],.5,bl2,4);blatt([0,3,s*1.6],[.2,-.6,s],[1,0,0],3.4,1.2,bl3);an(h);kug(0,.4,0,1.9,1.9,1.9,rinde,{n:8,m:4});for(let i=0;i<4;i++)rohr([[.4,1.2,(i-1.5)*1.1],[1.5,4,(i-1.5)*1.7],[.2,7.4,(i-1.5)*1.6]],[.85,.65,.05],rinde2,4);an(a);for(const[y,l]of[[-1.4,6],[.6,4.4],[2.6,3]])zacke([0,y,s*1.2],[-.6,y-l*.35,s*(1.6+l*.4)],[-1.4,y-l*.95,s*(2+l*.62)],1.15,rinde)}
  // Beine: Wurzeln mit drei Zehen
  yield;for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-.8,2.3],[2,2.4],[7,1.8]],{c:rinde2,n:8});an(s);dreh([[-.8,2.1],[3,2],[7.4,1.5]],{c:rinde,n:8});an(f);kug(.2,.4,0,2.1,1.8,2,rinde,{n:8,m:4});for(const z of[-1,0,1])rohr([[.6,.4,z*1.1],[3,0,z*2.4],[5.4-Math.abs(z),-1.7,z*3.2]],[1.2,.9,.1],rinde,5);rohr([[-.8,.4,0],[-3.4,-1.6,0]],[1.1,.1],rinde2,5)}
  // Kopf: Gesicht aus Rinde, Augen gluehen ohne Pupille, Maul wie ein Astloch, Wurzelkrone
  yield;{const E={x:.3,y:6,z:0,rx:5.6,ry:6.4,rz:5};an(HD);kopf(E,haut,{kinn:[2.2,1.7],nase:.8,wange:rinde2});
   // Gesicht aus Rinde: tiefe Hoehlen, gluehende Risse, Maul wie ein Astloch
   yield;for(const s of SEI){fleck(E,[[s*.6,6.6],[s*1.8,8.4],[s*4.4,9],[s*4.6,6.6],[s*3,4.8],[s*1.4,5]],.1,'#100a06');for(const L of[[[4.8,4.4],[3.8,3],[4.2,1.6]],[[1,9.2],[1.8,11]],[[3.4,9.4],[4.2,10.8]]])rohr(L.map(([z,y])=>auf3(E,s*z,y,.1)),L.length>2?[.55,.5,.1]:[.5,.1],rinde2,4);rohr([auf3(E,s*.5,7.2,.5),auf3(E,s*2.8,8.8,1),auf3(E,s*5,10.6,.6)],[.9,1.15,.06],rinde2,5)}
   yield;an(AUG);for(const s of SEI)blick(E,s,{z:2.6,y:6.6,w:1.6,h:1.15,iris:hell(riss,1.1),weiss:herbst?'#d06a10':'#4fae20',schraeg:.6,lid:'#0c0704',blind:1});
   yield;an(HD);hart(E,2.5,2.4,'#0c0704',-.35,.75);for(const z of[-1.7,-.9,0,.9,1.7])fleck(E,[[z-.26,3],[z+.26,3],[z,1.7]],.42,'#d6c79a');an(HD,2);rohr([auf3(E,.4,12,.1),auf3(E,-.4,10.2,.15),auf3(E,.3,8.6,.15)],[.1,.4,.1],hell(riss,1.15),4);for(const s of SEI)rohr([auf3(E,s*4.7,6,.12),auf3(E,s*4.2,4.2,.15),auf3(E,s*4.6,2.4,.12)],[.1,.32,.08],hell(riss,1.1),4);
   // Krone aus Wurzeln statt Haar, Moos am Hinterkopf
   yield;an(HD);kappe(E,[[-.4,.5,2.2],[3,.8,1.8],[6,.9,1.55],[9,.9,1.3],[11,.8,.8],[12.4,.6,0],[13,.2,0]],bl2,{n:14,w:.5});for(let i=0;i<11;i++){const a=mix(.35,TAU-.35,i/10),c=Math.cos(a),s=Math.sin(a),l=6+((i*5)%4)*1.5;rohr([[c*4.6,9.4,s*4.4],[c*6.4,11.6+l*.25,s*6],[c*6.8-1,12+l*.65,s*6.6],[c*5.8-2.4,12+l,s*6]],[1.2,1.2,.8,.05],i%2?rinde:rinde2,5)}
   yield;for(const s of SEI)for(const[x,z,l]of[[.6,5.4,9],[-2.6,5,11]])rohr([[x,8,s*z],[x-.6,3,s*(z+1.6)],[x+.2,8-l,s*(z+1)],[x+.8,6-l*1.2,s*z]],[1,1.1,.8,.05],rinde2,5);strang(rinde2,bl2,[1.8,4.4],v=>(.6+.5*Math.sin(Math.min(1,v+.08)*2.9))*(v>.95?.1:1),{welle:.3})}
  // Geweih aus Aesten mit Knospen
  yield;for(const s of SEI){an(HD);rohr([[-.6,10.6,s*3.4],[-1.4,14.8,s*6.4],[-.6,19.4,s*9.2],[-3.4,25.4,s*9.6]],[1.9,1.6,1.2,.06],rinde,6);rohr([[-1.1,14.4,s*5.9],[2,16.2,s*9.4],[3,20.6,s*12.8]],[1.3,1,.06],rinde,5);rohr([[-.5,18.2,s*8.4],[2.6,21,s*7.8],[4,25,s*6.4]],[1,.8,.06],rinde,5);zacke([-1,16.6,s*7.6],[-4,18.6,s*9.4],[-6.6,22,s*10.6],1,rinde);blatt([-1,16.4,s*7],[-.5,.5,s*.9],[0,1,0],4,1.5,bl1);blatt([-.4,19,s*8.3],[-.7,.6,s*.2],[0,0,1],3.6,1.3,bl3);an(HD,2);for(const L of[[[-.2,13,s*5.8],[.1,15.2,s*7.2],[.6,17.6,s*8.8]],[[.6,19.6,s*9.2],[-.6,22,s*9.8]]])rohr(L,L.length>2?[.3,.4,.2]:[.4,.1],hell(glut,1.1),4)}
  // Wurzelstab: verdreht, oben eingerollt um eine Samenkugel
  yield;an(WPN);rohr([[.6,-17,0],[-.6,-11,.4],[.5,-5,-.3],[-.5,1,.3],[.4,7,-.3],[-.6,12,0]],[.5,1.3,1.1,1.25,1.2,1.6],rinde,7);rohr([[-.6,11,0],[-4.6,14.4,0],[-5.4,19.6,0],[-1.6,24,0],[3.6,23.4,0],[5.2,19.4,0],[3.4,17,0]],[1.6,1.7,1.6,1.4,1.1,.8,.1],rinde,7);rohr([[-.4,11,.4],[3,13.4,1.6],[5.6,13,1.4]],[1.2,.8,.08],rinde2,5);rohr([[-.6,9,0],[-3.4,10.4,-1.6],[-6.6,9.4,-1.4]],[1,.7,.08],rinde2,5);rohr([[1.4,-9,0],[0,-6,1.6],[-1.5,-3,0],[0,0,-1.7],[1.6,3,0],[0,6,1.7],[-1.6,9,0]],.45,bl2,4);blatt([-5.2,18.6,0],[-.9,.5,0],[0,0,1],5,1.9,bl1);blatt([-1.4,24,0],[-.2,1,.1],[0,0,1],4.6,1.7,bl3);blatt([1.2,4,0],[1,.3,0],[0,0,1],3.6,1.3,bl1);
  yield;an(WPN,2);kug(0,18.4,0,3.1,3.1,3.1,hell(glut,1.2),{n:9,m:6});
  yield;if(C.fur){an(CH);for(const s of SEI)for(const[x,y,z,r]of[[0,10.2,6,2.4],[-2.6,9.4,5,2],[2.2,9.4,5.4,1.8]])kug(x,y,z*s,r,r*.8,r,x?'#6a7a30':'#82943a',{n:6,m:4})}
  yield;zier(Object.assign({},C,{fur:false}),{k:12.8,r:6.4,s:[9,5.8]})});
 W.neu(9);

 // ============================================================ 10 ZEPHIRA: Sturmtaenzerin, vermummt als Schattenjaegerin. Zwei Sicheln, leichte Schritte, springt statt zu laufen
 D[10]={zier:false,kk:.82,bl:1.14,hh:15.8,ta:2.3,ha:10.8,kh:19,sh:[8,5.3],bm:4.9,oa:6.6,ua:6.8,hw:2.6,os:7.8,us:8,kn:2,ro:4,kl:15,takt:2.35,wirf:19,
  busch:[[-5.4,9.4,0],[-10.4,9.6,0],[-14.6,7,0],[-17.6,3,0]],tuch:{x:-2.4,y:9.4,b:1.7,w:.25,l:6.6,d:4.4},
  zusatz(x){zweite(x,ZUS,15);rockS(x,ZUS+1,{t:1.4});lid(x,6)}};
 {const m=satz({H:[0,.4,1],y:[.22,-.02,.07],c:[-.1,-.06,-.13],n:[0,-.02,.08],R:[-.6,12.6,8.4],L:[5.4,-2.6,-9.6],W:[.4,.8,-.44],E:[.7,-.6,0],N:[.5,-.1,-.86],A:[-1.4,1.5,1.6,.95],B:[4.4,1.5,-1.4,.95]}),I=m({H:[0,-1.6,0],y:[.4,.1,0],c:[.14,.1,0],n:[0,-.02,0],R:[9.4,-.6,6.2],L:[-3.4,-2.4,-10.8],W:[.62,.74,.2],E:[.7,-.6,0],N:[-.7,.3,-.66],A:[5.4,.4,2.6,.1],B:[-5.2,1,-3,.5]}),
   // Angriff 1: wirft aus der Drehung, hinteres Bein hoch (Arabeske)
   WA=m({H:[-1.6,-.6,0],y:[-1.1,-.1,.1],c:[-.7,-.12,.1],n:[0,0,0],R:[-4,4,11],L:[9,2,-5],W:[-.7,.5,.5],E:[.6,.8,0],N:[.9,.3,-.2],A:[-5,1,2.4,.6],B:[4.4,1.4,-1.6,.8],s:[.97,0,0]}),
   WB=m({H:[3.6,.4,0],y:[.5,.34,0],c:[.6,.2,0],n:[0,-.34,0],R:[11.6,3.4,4],L:[-6,3,-10.4],W:[.9,.3,.1],E:[.2,0,-1],N:[-.8,.4,-.5],A:[-11,9.4,2.6,1.6],B:[3.4,1.6,-.6,1],s:[1.06,0,0]}),
   WC=m({H:[3.2,.8,0],y:[.95,.3,-.06],c:[.6,.14,-.04],n:[0,-.3,0],R:[5,2.4,-6.6],L:[-5,5,-11],W:[.1,.2,-.96],E:[-1,0,0],N:[-.6,.6,-.6],A:[-10.4,11,2,1.7],B:[3.2,1.6,-.6,1],s:[1.03,0,0]}),
   // Angriff 2: beide Sicheln ueber Kreuz nach oben, vorderes Bein kickt
   XA=m({H:[-1,-2.6,0],y:[.3,.3,0],c:[.2,.26,0],R:[5,-5.4,-4.6],L:[5,-6,4.4],W:[-.2,-.5,-.8],E:[1,0,0],N:[-.2,-.5,.8],A:[3,0,2.4,0],B:[-4.6,1,-2,.6],s:[.9,0,0]}),
   XB=m({H:[1.6,1,0],y:[-.1,-.18,0],c:[0,-.2,0],n:[0,-.05,0],R:[8.4,8.4,8],L:[8.4,8,-8],W:[.6,.6,.5],E:[-.6,.8,0],N:[.6,.6,-.5],A:[11,10.4,1.6,-.7],B:[-2,1.6,-1,1],s:[1.1,0,2]}),
   XC=m({H:[1,1,0],y:[-.2,-.26,0],c:[0,-.3,0],n:[0,-.02,0],R:[-1,11.4,9.6],L:[-1,11.4,-9.6],W:[-.4,.8,.5],E:[-1,0,0],N:[-.4,.8,-.5],A:[9.4,7.4,1.6,-.5],B:[-2,1.6,-1,1],s:[1.05,0,1]}),
   // Wirbelsturm: Pirouette, dann schieben beide Arme ihn hinaus
   SA=m({H:[0,1,0],y:[0,0,0],c:[0,-.04,0],R:[2.4,12.4,3.4],L:[2.4,12.4,-3.4],W:[-.3,.9,.3],N:[-.3,.9,-.3],A:[-.4,1.6,.6,1],B:[2.4,7,-.6,1.1],s:[1.07,0,1.4]}),
   SB=m({H:[3,-.8,0],y:[0,.26,0],c:[0,.2,0],n:[0,-.16,0],R:[11.6,2.6,5.6],L:[11.6,2.6,-5.6],W:[.3,.5,.8],E:[1,0,0],N:[.3,.5,-.8],A:[-9.6,5,1.6,1.5],B:[4,1,-1,.7],s:[1.02,0,0]}),
   // Dash: liegt laessig auf einer Wolke, Fuesse voran
   DV=m({H:[2,-8.4,0],y:[.3,-.5,.06],c:[.1,-.2,0],n:[0,.44,0],R:[-4.4,5.6,10.4],L:[7.4,4.4,-6.4],W:[-.7,.3,.64],E:[0,1,0],N:[.3,.9,-.3],A:[13.6,7,1.6,-.5],B:[12.6,4,-1.6,-.2],s:[1,0,5.4]}),
   DR=m({H:[-1,-3,0],y:[0,.3,0],c:[0,.2,0],n:[0,-.2,0],R:[9,5,8],L:[9,5,-8],W:[.3,.8,.5],N:[.3,.8,-.5],A:[-6,7,2,1.4],B:[-4,4,-2,1.3],s:[1,0,5]}),
   // Sturmsichel: springt, schraubt sich hoch, reisst die Arme auf
   UA=m({H:[0,-5,0],y:[-.6,.3,0],c:[-.5,.26,0],n:[0,.1,0],R:[4,-3,-5],L:[4,-3,5],W:[-.5,.3,-.8],E:[1,0,0],N:[-.5,.3,.8],A:[3,0,2.4,0],B:[-3.4,.6,-2,.4],s:[.86,0,0]}),
   UB=m({H:[0,1.4,0],y:[0,-.08,0],c:[0,-.1,0],n:[0,-.2,0],R:[1,13,2.4],L:[1,13,-2.4],W:[-.1,1,.16],E:[1,0,0],N:[-.1,1,-.16],A:[0,1,.8,1.1],B:[.6,3.4,-.8,1.2],s:[1.13,0,16]}),
   UC=m({H:[2,0,0],y:[.1,.2,0],c:[.1,.1,0],n:[0,.02,0],R:[5,3,12],L:[5,3,-12],W:[.5,.1,.86],E:[0,0,-1],N:[.5,.1,-.86],A:[9,6,2,-.2],B:[-9,5,-2,1.4],s:[1,0,13]}),
   TR=m({H:[-4,1,0],y:[-.2,-.5,.1],c:[-.1,-.5,.06],n:[0,-.5,.1],R:[7,5,10.4],L:[7.4,4,-10.6],W:[.6,.7,.3],N:[.6,.6,-.5],A:[6.4,3,1.8,-.3],B:[4,1,-1.8,.3],s:[1.02,0,2]}),
   K1=m({H:[-2,2,0],y:[.2,-.4,.1],c:[.1,-.5,0],n:[0,-.5,0],R:[4,8.4,10],L:[4,8.4,-10],W:[.4,.8,.3],N:[.4,.8,-.4],A:[6,4,2,-.3],B:[4,5,-2,-.2],s:[1.06,.48,15]}),
   K2=m({H:[0,0,0],y:[-.2,-.06,-.14],c:[-.1,-.3,-.1],n:[-.4,-.2,0],R:[-5,8,10.6],L:[-4.4,9.4,-9.6],W:[.1,.8,.6],N:[0,.9,-.4],A:[-1,0,2.6,.6],B:[4.4,3,-1.6,.5],s:[1,1.3,17]}),
   K2b=m({H:[0,0,0],y:[.24,0,.16],c:[.1,-.24,.1],n:[.3,-.2,0],R:[-4,9.4,9.6],L:[-5,7.4,-10.8],W:[.1,.9,.4],N:[0,.8,-.6],A:[1.6,0,2.6,.6],B:[2.4,1,-1.6,.6],s:[1,1.5,10]}),
   K3=m({H:[0,0,0],y:[.14,0,0],c:[.1,-.08,0],n:[.6,0,0],R:[-3,11.4,7.6],L:[1.4,-3.4,-10],W:[.1,.8,.6],N:[.12,-.5,-.86],A:[1,0,2.2,.5],B:[5.4,5,-1,.4],s:[1,1.54,3.8]}),
   // Sieg: Schneidersitz auf einer Wolke
   SI=m({H:[0,-9.6,0],y:[0,.02,0],c:[0,.04,.04],n:[0,-.02,.12],R:[7.4,4.6,3.6],L:[6,-4.6,-7.4],W:[-.5,.86,.3],E:[1,0,0],N:[.8,.1,-.5],A:[6.4,2.6,-3,.2],B:[5.4,2.4,3.6,.2],s:[1,0,13]}),
   VE=m({H:[-2,-12,0],y:[0,.2,0],c:[0,.5,0],n:[0,.56,.06],R:[9.4,-3,2.6],L:[9.4,-3.6,-2.6],W:[.5,.5,.8],E:[0,0,-1],N:[.5,.5,-.8],A:[6,0,1.8,0],B:[6,0,-1.8,0]});
  bew(10,I,{
   steh(k,m0,S,w){const Z=I.slice(),t=w.tk*.055,a=Math.sin(t),b=Math.sin(t*2);Z[O.H+2]+=1.5*a;Z[O.H+1]+=.5*b;Z[O.y]+=.18*a;Z[O.y+2]+=.08*a;Z[O.c]-=.2*a;Z[O.c+2]-=.11*a;Z[O.R+2]+=2.4*a;Z[O.R+1]+=.8*b;Z[O.L+1]+=2*a;Z[O.L]+=1.4*Math.cos(t);Z[O.N+1]+=.3*a;Z[O.W+2]+=.2*a;Z[O.n]-=.1*a;
    return warte(S,150,64,(i,u)=>{const q=SA.slice();q[O.y]=I[O.y]+TAU*weich(klemm((i-8)/46,0,1))*1;q[O.s+2]=2.4*Math.sin(klemm((i-8)/46,0,1)*Math.PI);const Y=mi(Z,q,u);Y[O.y]=q[O.y]+(1-u)*(i>32?0:0);return i>=62?Z:Y})||Z},   // Pirouette auf einer Zehe
   lauf(k,m0,S,w){const ph=S.ph,c=Math.cos(ph*TAU),s=Math.sin(ph*TAU),d=Math.cos(ph*TAU*2),P=beine(I,ph,10,5.6,w,1.8);P[O.H]=1.6;P[O.H+1]=.4+.5*d;P[O.H+2]=0;P[O.s+2]=.8+.8*d;P[O.s]=1+.012*d;P[O.y]=-.18*c;P[O.y+1]=.18;P[O.y+2]=0;P[O.c]=.28*c;P[O.c+1]=-.06;P[O.c+2]=0;P[O.n+1]=-.1;P[O.R]=-2-2.4*c;P[O.R+1]=1.2+.6*d;P[O.R+2]=11;P[O.W]=-.5;P[O.W+1]=.4;P[O.W+2]=.75;P[O.L]=-2+2.4*c;P[O.L+1]=1.2+.6*d;P[O.L+2]=-11;P[O.N]=-.5;P[O.N+1]=.4;P[O.N+2]=-.75;return P},
   light(k,m0,S,w,p,v){const L=S.nr%2?[WA,WB,WC]:[XA,XB,XC];return spur([[0,v],[m0.s-1,L[0],auf],[m0.s+.8,L[1],ab],[m0.s+4,L[2],auf],[m0.e,mi(L[2],I,.35)]],k)},
   special(k,m0,S,w,p,v){const Z=spur([[0,v],[3,SA,auf],[m0.s-1,SA],[m0.s+1,SB,ab],[m0.e-1,SB],[m0.e+6,I]],k).slice();if(k<m0.s)Z[O.y]+=TAU*weich(klemm(k/m0.s,0,1));return Z},
   dash(k,m0,S,w,p){const r=p.dashD<0,Z=(r?DR:DV).slice(),u=auf(klemm(k/4,0,1));Z[O.s+2]=mix(1,Z[O.s+2],u)+.9*Math.sin(k*.4);Z[O.y+2]+=.06*Math.sin(k*.35);if(!r){Z[O.A+1]+=1.3*Math.sin(k*.7);Z[O.B+1]-=1.3*Math.sin(k*.7)}return Z},
   ult(k,m0,S,w,p,v){const Z=spur([[0,v],[4,UA,auf],[m0.s-3,UB,auf],[m0.s-1,UB],[m0.s+1.4,UC,ab],[m0.e-2,UC],[m0.e+8,I]],k).slice();if(k>3&&k<m0.s+1)Z[O.y]+=TAU*2*klemm((k-3)/(m0.s-2),0,1);return Z},
   hit(k){return spur([[0,TR,auf],[6,TR],[13,I]],k)},
   ko(k,m0,S,w,p,v){return spur([[0,v],[8,K1,auf],[20,K2,weich],[32,K2b,weich],[46,K3,weich]],k)},   // schwebt hoch und sinkt wie eine Feder
   sieg(k){const Z=spur([[0,I],[4,UA,auf],[16,SA,auf],[30,SI,weich]],k).slice();if(k>4&&k<24)Z[O.y]+=(1-weich(klemm((k-4)/20,0,1)))*-TAU;if(k>16){const a=Math.sin(k*.07);Z[O.s+2]=mix(10,13,klemm((k-16)/14,0,1))+1.4*a;Z[O.y+2]+=.05*Math.sin(k*.045)}return Z},   // lauert auf der Wolke, Sicheln bereit
   verloren(k){const Z=spur([[0,I],[8,TR,auf],[26,VE,weich]],k).slice();Z[O.c+1]+=.04*Math.sin(k*.08);Z[O.n+2]+=.05*Math.sin(k*.05);return Z}})}   // zieht die Knie an, ueber ihr regnet es
 // Schattenjaegerin: Kapuze, Maske bis ueber die Nase, Augen gluehen ohne Pupille, Klingen am Unterarm
 FIG[10]=W.inTeilen(function*(C){const sturm=C.col==='#c8e0f0',glut=C.wg||'#bff4ff',tuerk=sturm?'#3c4cb4':'#15889c',tuerk2=sturm?'#20285e':'#0b4658',hose=sturm?'#2c3568':'#1c4456',nacht=sturm?'#1c2148':'#14303c',eisen=sturm?'#545e8c':'#4b6474',rand=sturm?'#98a4d4':'#8fb0be',blick0=sturm?'#8a9cff':'#4cf0ff',haut=Q.mixh(C.skin,'#c98e66',.62),wo1=sturm?'#a9b4e6':'#e4f2f8',wo2=sturm?'#5462a8':'#6fa6bc',stahl='#dff4ff';
  // Klinge von einem Punkt aus in eine Richtung
  yield;const kl=(x,y,z,dx,dy,dz,l,w,c,c2)=>{const Y=nrm([dx,dy,dz]),X=quer([0,1,.01],Y);orte([x,y,z],[X,Y,crs(X,Y)],()=>klinge([[0,-w*.6,w*.6,.4],[l*.5,-w,w*.9,.45],[l*.8,-w*.8,w*.5,.3],[l,-w*.3,-w*.1,.05]],c,c2,{m:.4}))};
  // Huefte: Guertel aus Eisen, zerrissenes Huefttuch
  yield;an(HIP);dreh([[-2.8,3.6,4.4],[-.6,4.1,5],[1.6,3.5,4.2],[4,2.6,3.1]],{c:hose,n:13});
  yield;rock(ZUS+1,[[1.8,3.9,4.7,0],[-.6,5.2,6.1,.4],[-3,6,7,.8]],tuerk,{n:20,innen:tuerk2,fal:.4,zack:(u,i)=>i%4===2?-3.6:i%2?-1.2:.6});an(HIP,1);dreh([[1.2,4.2,5],[2.2,4,4.8]],{c:rand,n:14,auf:1});kug(4.5,1.6,0,.7,1.4,1.4,rand,{n:8,m:4});
  // Brust: dunkles Wams, gekreuzte Riemen mit Wurfmessern, dicker Schal
  yield;an(CH);dreh([[-1,2.6,3.2],[3,3.2,3.9],[6.6,4.4,5.3],[9,3.7,4.8],[10.8,2.4,2.8]],{c:nacht,n:12});for(const s of SEI)rohr([[3.6,9,s*4.4],[4.9,5.4,0],[3.2,.6,-s*3]],.75,tuerk2,5);for(let i=0;i<3;i++)kl(4.4-i*.2,6.8-i*1.9,2.2-i*1.5,.1,-.9,-.5,3.6,.6,eisen,'#ffffff');
  yield;dreh([[8.4,5,6.2],[10.4,5.4,6.4],[12.6,4.3,4.9],[13.6,3.6,4]],{c:tuerk,n:11,auf:1,sh:[.8,1.15]});dreh([[7.2,4.8,6],[9,5.4,6.6]],{c:tuerk2,n:11,auf:1});
  yield;umhang(nacht,tuerk2,tuerk);
  // Arme: gewickelt, Eisenschiene mit drei Klingen
  yield;for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);kug(0,.3,0,2.2,2.2,2.2,nacht,{n:9,m:4});dreh([[.8,2.1],[6.6,1.7]],{c:nacht,n:8});dreh([[1.4,2.4],[2.2,2.4]],{c:tuerk2,n:8});dreh([[4,2.2],[4.8,2.1]],{c:tuerk2,n:8});
   yield;an(f);dreh([[-.5,1.65],[2.6,1.8]],{c:nacht,n:8});an(f,.9);dreh([[1.6,2.3],[6.9,2.3]],{c:eisen,n:7});an(f,1);for(const y of[1.8,6])dreh([[y,2.5],[y+.8,2.45]],{c:rand,n:7,auf:1});an(f,.9);for(let i=0;i<3;i++)kl(-1.4,2.4+i*1.5,s*1.2,-.8,-.5,s*.5,4.4,.8,eisen,wo1);an(h);kug(0,0,0,2,1.95,2,nacht,{n:8,m:5,e:.9})}
  // Beine: enge Hose, Knie und Schienbein in Eisen
  yield;for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-.8,2.7],[2.4,3.1],[6.4,2.5],[8.2,2.2]],{c:hose,n:10});an(s);dreh([[-1,2.3],[1.6,2.6],[7.8,1.8]],{c:hose,n:9});an(s,.9);kug(1,0,0,2.2,2.6,2.3,eisen,{n:7,m:4,e:.85});dreh([[1.2,2.9,2.8,.3],[4,2.7,2.6,.3],[7.6,2.1,2.1,.2]],{c:eisen,n:8,e:.9});an(s,1);for(const y of[1.4,7])dreh([[y,3.1-y*.1,3-y*.1,.3],[y+.9,3-y*.1,2.9-y*.1,.3]],{c:rand,n:8,auf:1});zacke([2.4,0,0],[4,-1.6,0],[4.4,-4.4,0],1,eisen);
   yield;an(f);dreh([[-1.9,3.4,1.8,1.5],[-1.1,3.3,1.9,1.4],[.2,2.2,1.8,.4],[1.8,1.8,1.8,0]],{c:tuerk2,n:9});an(f,.9);dreh([[-1.9,1.6,1.5,3.2],[-.4,1.3,1.3,3]],{c:eisen,n:7})}
  // Kopf: dunkles Band um die Augen, Maske mit Eisengrat, Kapuze mit Schnabelspitze, zwei weisse Straehnen
  yield;const E={x:.3,y:6,z:0,rx:5.7,ry:6.3,rz:5.3};an(HD);kopf(E,haut,{kinn:[2,1.9]});band(E,[-5,-2.5,0,2.5,5].map((z,i)=>[z,[9.6,9.2,8.9,9.2,9.6][i]]),[-5,-2.5,0,2.5,5].map((z,i)=>[z,[4.2,4.1,4.4,4.1,4.2][i]]),.1,'#0a1820');
  yield;an(AUG);for(const s of SEI)blick(E,s,{z:2.4,y:6,w:1.7,h:1,iris:hell(blick0,1.2),weiss:tuerk,schraeg:.62,lid:'#04090d',blind:1});an(HD);for(const s of SEI)braue(E,s,2.5,7.8,1.7,.45,.55,wo2,.42);
  yield;dreh([[-.6,3,3.2,1.6],[1.4,5.2,5.2,.8],[3.4,6.3,5.9,.5],[4.9,6.5,5.9,.4]],{c:tuerk,n:12,auf:1,a0:-1.75,a1:1.75,sh:[.75,1.1]});an(HD,1);rohr([[5,-.2,0],[7,2,0],[7.5,4.9,0]],[.4,.6,.5],eisen,5);for(const s of SEI)rohr([[6.2,1.4,s*1.6],[5.8,3,s*3.2],[4,4.8,s*5]],[.3,.45,.3],eisen,4);
  yield;an(HD);kappe(E,[[-1.6,2,1.9],[2,2.2,1.5],[5.4,2.2,1.16],[8.4,2.2,1],[10.6,2.2,.74],[12.4,1.7,.3],[13.4,1.2,0],[14,.2,0]],nacht,{n:20,w:.25});for(const s of SEI){rohr([[2.6,0,s*6.6],[4.4,5,s*6.7],[6.2,9.4,s*4.6],[8.4,12.2,0]],[.5,.8,.8,.5],tuerk,5);zacke([4.6,9.8,s*2.6],[5.8,6,s*5],[5.2,1.2,s*5.6],.8,wo1)}zacke([6.4,11.2,0],[8.8,11.6,0],[10,9,0],1.3,nacht);zacke([-5,9.4,0],[-8.6,8.6,0],[-11.6,5.4,0],2.6,nacht,7);
  // Enden des Schals wehen hinterher
  yield;[[0,3,2.5],[1,2.8,2.3],[2,2.5,2],[3,2,1.6]].forEach(([i,r,q])=>{an(W.CRE+i);dreh([[-2.6,q*.34,r],[-.4,q*.4,r*1.15],[2.6,q*.34,r*1.05],[i>2?6.4:3.4,.2,i>2?.2:r*.9]],{c:i%2?tuerk2:tuerk,n:7})});
  // Zwei Sicheln: kurzer Griff, grosser Halbmond
  yield;for(const b of[WPN,ZUS]){an(b);dreh([[-5,.95],[3,1.05]],{c:tuerk2,n:7});an(b,1);kug(0,-5.6,0,1.3,1.2,1.3,rand,{n:7,m:4});dreh([[2.4,1.7],[3.8,1.7]],{c:rand,n:8});an(b,.9);klinge([[3.4,-1,1.1,.7],[7,-3.8,-.8,.8],[11.6,-4.8,-.8,.85],[16,-3.2,1.2,.8],[19.2,.8,4,.65],[20,5.8,7.2,.45],[18,10.6,10.7,.06]],dk(stahl,.82),'#ffffff',{m:.4});an(b,2);for(const s of SEI){W.neuesTeil();const c=hell(glut,1.15),L=[[-2.9,7],[-3.6,11.6],[-2,15.8],[1.8,18.6]];for(let i=0;i<3;i++){const[x,y]=L[i],[X,Y]=L[i+1];dr([x-.4,y,s*.92],[x+.4,y,s*.92],[X+.3,Y,s*.88],c,c,c,[x,y,-s*9]);dr([x-.4,y,s*.92],[X+.3,Y,s*.88],[X-.4,Y,s*.88],c,c,c,[x,y,-s*9])}}}
  yield;zier(C,{k:12.8,r:6.4,s:[9,5.8]})});
 W.neu(10);

 // ============================================================ 11 OGRUK: Eberkrieger. Wildschweinkopf mit Riesenhauern, Borstenkamm, Wampe, Schaedelschulter, Knochenaxt. Stampft, rollt als Kugel, stuermt auf allen vieren
 D[11]={zier:false,kk:.95,bl:1.05,hh:11.4,ta:3.6,ha:11,kh:17,sh:[9,10.4],bm:6,oa:7.6,ua:8.2,hw:3.3,os:5.4,us:5.8,kn:2.8,ro:6,kl:24,takt:2.05,griff:-9,wirf:24,
  busch:[[-2.4,13.4,0],[-5.4,15.4,0],[-8.4,13.4,0],[-10,9.6,0]],
  zusatz(x){handR(x);handG(x);rockS(x,ZUS+1,{t:1});lid(x,8.6);const S=x.S;if(x.art==='ko'){if(!S.axt||S.axt.t!==S.ko)S.axt={t:S.ko,o:x.we(x.wr)};const t=x.tk-S.ko,u=klemm(t/17,0,1),X=x.wd([1,0,0]),Z=x.wd([0,0,1]),o=S.axt.o,a=mix(-TAU-.5,2.75,weich(u))+(t>17?.16*Math.sin(t*.8)*Math.exp((17-t)*.14):0),Y=nrm([X[0]*Math.sin(a),Math.cos(a),X[2]*Math.sin(a)]),q=quer([X[0]*Math.cos(a),-Math.sin(a),X[2]*Math.cos(a)],Y),z=u*26*x.k,v=u*6*x.k;x.welt(WPN,q,Y,crs(q,Y),[o[0]+Z[0]*z+X[0]*v,mix(o[1],x.R.y+x.k*22,u)+Math.sin(u*3.14)*26*x.k,o[2]+Z[2]*z+X[2]*v])}
   const v=x.cb[1],B=S.wb||(S.wb={l:v,p:0,v:0,t:x.tk});   // Wampe: haengt an der Huefte und schwabbelt der Bewegung hinterher
   let n=Math.min(4,x.tk-B.t);B.t=x.tk;while(n-->0){B.v+=(-B.p*.16-B.v*.2)-klemm((v-B.l)*.22,-.5,.5);B.p=klemm(B.p+B.v,-2.6,2.6);B.l=v}
   if(x.art==='hit'&&x.p.at<2)B.v=1.2;const q=B.p*.05,Y=nrm(add(x.Mh[1],x.Mc[1])),X=quer(x.Mh[0],Y),Z=crs(X,Y);x.setz(ZUS,[mul(X,1-q*.7),mul(Y,1+q),mul(Z,1-q*.7)],add(x.hp,mul(Y,1.4+B.p*.5)))}};
 {const m=satz({H:[0,-.4,0],y:[-.24,-.02,0],c:[-.1,.1,0],n:[.1,-.06,0],R:[3.6,4.4,9.6],L:[10.4,-6,-5.4],W:[-.66,.8,.16],E:[-.8,-.6,0],N:[0,0,.05],A:[-3.6,0,6.4,0],B:[4.4,0,-6,0]}),I=m({}),
   // Angriff 1: wuchtiger Rundschlag aus der Huefte
   RA=m({H:[-2.4,-1.6,1.4],y:[-1.05,.06,.1],c:[-.6,.1,.1],n:[.4,0,0],R:[-5,.4,12],L:[10,1,-5],W:[-.8,.34,.5],E:[.4,0,.9],A:[-5,0,6.4,0],B:[5,0,-6,0],s:[.94,0,0]}),
   RB=m({H:[3,-1.8,-.6],y:[.2,.16,-.06],c:[.34,.16,0],n:[-.1,-.1,0],R:[11,-1,6.4],L:[-3,3,-12.6],W:[.94,-.06,.3],E:[.2,0,-1],A:[-6,0,6.4,.6],B:[7.6,0,-6.2,0],s:[1.03,0,0]}),
   RC=m({H:[2.4,-1.4,-1],y:[.5,.12,-.12],c:[.5,.1,-.06],n:[-.4,-.1,0],R:[7.4,1.4,-5],L:[-5,4.4,-12.4],W:[-.1,.16,-.96],E:[-1,0,0],A:[-6,0,6.4,.7],B:[7.2,0,-6.2,0]}),
   // Angriff 2: beidhaendig ueber den Kopf, dann in den Boden
   HA=m({H:[-1.6,1,0],y:[0,-.26,0],c:[0,-.3,0],n:[0,-.1,0],R:[-1,13,2.4],W:[-.86,.5,0],E:[-.5,-.86,0],N:[1,0,.05],A:[-4.4,0,6,.2],B:[7,5,-5.4,-.4],s:[1.1,0,1]}),
   HB=m({H:[2.4,-4,0],y:[0,.5,0],c:[0,.42,0],n:[0,-.42,0],R:[10.4,.6,1.6],W:[.84,.62,0],E:[.62,-.84,0],N:[1,0,.05],A:[-5.6,0,6.6,.5],B:[7.4,0,-6.2,0],s:[.86,0,0]}),
   HC=m({H:[2,-3.4,0],y:[0,.44,0],c:[0,.38,0],n:[0,-.38,0],R:[10.2,.4,1.6],W:[.85,.58,0],E:[.58,-.85,0],N:[1,0,.05],A:[-5.6,0,6.6,.5],B:[7.4,0,-6.2,0],s:[.97,0,0]}),
   // Stieransturm: scharrt mit dem Fuss, dann auf allen vieren
   SA=m({H:[-4,-2.4,0],y:[-.1,.62,0],c:[0,.36,0],n:[0,-.6,0],R:[1.4,5,12],L:[11.6,-5.4,-7],W:[-.94,.3,.1],E:[0,-1,0],A:[3.4,0,6.4,0],B:[-4,0,-6.2,.3],s:[.95,0,0]}),
   SB=m({H:[0,-2.2,0],y:[0,.9,0],c:[0,.34,0],n:[0,-.86,0],R:[2,5.4,11.6],L:[11,-2,-7.4],W:[-.56,-.78,.3],E:[-.7,.6,0],A:[-6,2,5.6,.8],B:[-6,2,-5.6,.8],s:[1,0,1]}),
   DB=m({H:[0,-6.4,0],y:[0,0,0],c:[0,.66,0],n:[0,.7,0],R:[8.4,-4.4,6.6],L:[8.4,-5,-6.6],W:[-.5,.1,.86],E:[0,-1,0],A:[6,0,4,0],B:[6,0,-4,0]}),
   DR=m({H:[-1,-2,0],y:[0,-.36,0],c:[0,-.1,0],n:[0,.3,0],R:[4,6,12],L:[8,4,-11],W:[-.2,.9,.4],A:[8,3,6.2,-.5],B:[5,1.4,-6.2,-.3],s:[1,0,2]}),
   // Bergwogen: Riesensprung, Axt mit beiden Haenden in den Boden
   UA=m({H:[-1,4,0],y:[0,-.4,0],c:[0,-.4,0],n:[0,-.14,0],R:[-2,14,2.4],W:[-.74,.66,0],E:[-.66,-.74,0],N:[1,0,.05],A:[2,5,5.6,-.3],B:[-3,8,-5.4,.9],s:[1.12,0,22]}),
   UB=m({H:[2,-6.6,0],y:[0,.6,0],c:[0,.5,0],n:[0,-.46,0],R:[10.6,1.4,1.6],W:[.8,.78,0],E:[.78,-.8,0],N:[1,0,.05],A:[-2,0,8.4,0],B:[4,0,-8.2,0],s:[.76,0,0]}),
   UC=m({H:[0,-3.4,0],y:[0,.2,0],c:[0,.14,0],n:[0,-.5,0],R:[9.4,-2,8],L:[8,1,-13.4],W:[.94,.1,.3],E:[.1,-.9,0],A:[-2,0,8.4,0],B:[4,0,-8.2,0],s:[1,0,0]}),
   TR=m({H:[-4,-.6,0],y:[-.3,-.3,.12],c:[-.2,-.2,.1],n:[-.6,-.2,.2],R:[2,7,12.4],L:[4,6,-12],W:[.1,.9,.4],A:[-6,0,6.4,.1],B:[4.4,3,-6,-.6],s:[.96,0,0]}),
   K1=m({H:[-2,0,0],y:[0,-.3,.2],c:[0,-.24,.1],n:[.5,-.3,.2],R:[2,10,13.4],L:[2,10,-13.4],W:[.2,.9,.3],A:[-3,0,6.4,0],B:[4.4,4,-6,-.6],s:[1.05,.14,0]}),
   K2=m({H:[0,0,0],y:[0,0,-.1],c:[0,.04,0],n:[-.5,-.2,-.2],R:[0,11,12.4],L:[0,11,-12.4],W:[.1,.9,.3],A:[-1,0,5.6,.2],B:[1,0,-5.6,.2],s:[1.04,-.1,0]}),
   K3=m({H:[0,0,0],y:[0,-.04,0],c:[0,-.1,0],n:[.5,-.36,0],R:[3,9.4,12.6],L:[2,9.8,-12.6],W:[.1,.9,.3],A:[0,0,6.6,1.2],B:[0,0,-6.6,1.2],s:[1,-1.5,10.4]}),
   // Sieg: Axt in den Boden, trommelt auf die Wampe, bruellt
   SI=m({H:[0,-.6,0],y:[0,-.16,0],c:[0,-.12,0],n:[0,-.1,0],R:[9.6,-6,5],L:[9.6,-6,-5],W:[.1,.34,.94],E:[0,-.9,.3],A:[-1,0,7.6,0],B:[1,0,-7.6,0]}),
   SJ=m({H:[1,-1.6,0],y:[0,.24,0],c:[0,.1,0],n:[0,-.6,0],R:[1,12,13],L:[3,4,-14],W:[-.1,1,.7],E:[1,0,0],A:[-4,0,7.4,0],B:[5,0,-7.2,0],s:[1.05,0,0]}),
   VE=m({H:[-1.4,-2.4,0],y:[.1,.22,0],c:[.06,.4,.04],n:[0,.34,.1],R:[4,-5,10.4],L:[8.4,8,-4],W:[.5,.56,.8],E:[.3,-.9,0],A:[-2,0,5.4,-.1],B:[1.4,0,-5.4,-.1],s:[.96,0,0]});
  bew(11,I,{
   steh(k,m0,S,w){const Z=I.slice(),t=w.tk*.045,b=Math.sin(t);Z[O.H+1]+=.5*b;Z[O.H+2]+=.9*Math.sin(t*.5);Z[O.y+2]+=.03*Math.sin(t*.5);Z[O.c+1]-=.07*b;Z[O.n+1]+=.04*b;Z[O.R+1]+=.5*b;Z[O.L+1]+=.6*b;Z[O.s]+=.014*b;
    return warte(S,190,96,(i,u)=>{const q=I.slice(),j=i%12,h=Math.sin(j/12*Math.PI);q[O.y]=.1;q[O.n+1]=.2;q[O.L]=12.6-1*h;q[O.L+1]=-6+3*Math.sin(i*.55);q[O.L+2]=-3.4+2.4*Math.cos(i*.55);q[O.n+2]=.14*Math.sin(i*.07);return mi(Z,q,u)})||Z},   // kratzt sich die Wampe
   lauf(k,m0,S,w){const ph=S.ph,c=Math.cos(ph*TAU),s=Math.sin(ph*TAU),d=Math.cos(ph*TAU*2),P=beine(I,ph,8.4,4.8,w,6);P[O.H]=.6;P[O.H+1]=-.7+.65*d;P[O.H+2]=1.4*s;P[O.y]=-.14*c;P[O.y+1]=.09;P[O.y+2]=.1*s;P[O.c]=.06*c;P[O.c+1]=.16;P[O.c+2]=-.08*s;P[O.n]=.07*c;P[O.n+1]=-.16;P[O.n+2]=-.04*s;P[O.L]=3+3.8*c;P[O.L+1]=-6.4+.5*d;P[O.L+2]=-12.4;P[O.R+1]=5.2+.4*d;P[O.s]=.985+.015*d;return P},   // Watschelgang, jeder Schritt droehnt
   light(k,m0,S,w,p,v){const L=S.nr%2?[RA,RB,RC]:[HA,HB,HC];return spur([[0,v],[m0.s-1.4,L[0],auf],[m0.s+.6,L[1],ab],[m0.s+4,L[2],auf],[m0.e-2,L[2]],[m0.e+1,mi(L[2],I,.3)]],k)},
   special(k,m0,S,w,p,v){const Z=spur([[0,v],[3,SA,auf],[m0.e,SA]],k).slice(),u=k*.8;if(k>2){Z[O.B]=-5-5*Math.max(0,Math.sin(u));Z[O.B+1]=3*Math.max(0,-Math.sin(u))}return Z},
   sturm(k){const Z=SB.slice(),t=k*.42,s=Math.sin(t),c=Math.cos(t);Z[O.H+1]+=1.6*c;Z[O.y+1]+=.1*s;Z[O.L]+=5*s;Z[O.L+1]-=3.4+2.6*c;Z[O.A]=-2-9*s;Z[O.A+1]=Math.max(0,4.4*c);Z[O.B]=-3-9*Math.sin(t-.7);Z[O.B+1]=Math.max(0,4.4*Math.cos(t-.7));Z[O.s+2]=1.2+1.6*Math.max(0,c);return Z},
   dash(k,m0,S,w,p){if(p.dashD<0)return DR;const Z=DB.slice(),a=((TAU*k/15+Math.PI)%TAU)-Math.PI,c=Math.cos(a),s=Math.sin(a),h=8.6;Z[O.y+1]=a;Z[O.H]=-2.4*s;Z[O.s+2]=3.4+1.2*Math.abs(Math.sin(k*.4));const f=(x,y)=>[x*c+y*s,h-x*s+y*c];for(const[i,z]of[[O.A,4.4],[O.B,-4.4]]){const q=f(8,-4.4);Z[i]=q[0];Z[i+1]=Math.max(-2,q[1]-3);Z[i+2]=z;Z[i+3]=a}return Z},   // rollt als Kugel
   ult(k,m0,S,w,p,v){return spur([[0,v],[m0.s-2,UA,auf],[m0.s-1,UA],[m0.s+.6,UB,ab],[m0.s+9,UB],[m0.s+14,UC,auf],[Math.max(m0.s+15,m0.e),UC],[Math.max(m0.s+15,m0.e)+8,I]],k)},
   hit(k){return spur([[0,TR,auf],[6,TR],[13,I]],k)},
   ko(k,m0,S,w,p,v){const Z=spur([[0,v],[8,K1,auf],[17,K2,weich],[27,K3,ab]],k).slice();if(k>27){const t=k-27,e=Math.exp(-t*.055);Z[O.s+1]+=.3*Math.sin(t*.34)*e;Z[O.s+2]+=3*Math.abs(Math.sin(t*.34))*e*(t<10?1:.3);Z[O.A+1]=Z[O.B+1]=-2*Math.sin(t*.34)*e}return Z},   // kippt vornueber und wippt auf der Wampe
   sieg(k){const i=k%118;if(k<8)return spur([[0,I],[8,SI,auf]],k);if(i>78||i<8)return spur([[78,SI],[86,SJ,auf],[110,SJ],[118,SI]],i<8?118:i).map((q,j)=>j===O.n&&i>84&&i<112?.12*Math.sin(i*1.3):q);const Z=SI.slice(),s=Math.sin(i*.42);Z[O.R]+=1.6-3*Math.max(0,s);Z[O.L]+=1.6-3*Math.max(0,-s);Z[O.R+1]+=2.4*Math.max(0,s);Z[O.L+1]+=2.4*Math.max(0,-s);Z[O.y+2]=.09*s;Z[O.H+2]=1.4*s;Z[O.A+1]=2.4*Math.max(0,s);Z[O.B+1]=2.4*Math.max(0,-s);return Z},
   verloren(k){const Z=spur([[0,I],[8,TR,auf],[24,VE,weich]],k).slice();if(k>24){const s=Math.sin(k*.55);Z[O.c+1]+=.05*s;Z[O.H+1]+=.35*s;Z[O.L+2]+=2*Math.sin(k*.16);Z[O.n+2]+=.06*Math.sin(k*.16)}return Z}})}   // heult und wischt sich die Augen
 FIG[11]=C=>{C=Object.assign({},C,{fur:false});const sp=o=>Object.assign({},o,{n:Math.max(4,Math.round((o.n||11)*.75)),m:Math.max(3,Math.round((o.m||6)*.78))}),kug=(x,y,z,a,b,c,f,o={})=>W.kug(x,y,z,a,b,c,f,sp(o)),dreh=(P,o={})=>W.dreh(P,sp(o));   // grosse Figur: etwas groeber, damit sie ins Budget passt
  const stein=C.col==='#6a6a60',glut=C.acc==='#ffb040'?'#ffb040':'#ffd23a',haut=stein?'#858b96':'#9a6844',haut2=stein?'#a8aeb8':'#c8935f',hautd=stein?'#5e646f':'#6e4830',fell=stein?'#4c4f58':'#6b4028',fell2=stein?'#757a86':'#9a6136',leder='#4a2a1a',leder2='#7a4a28',kno='#f3e6c4',kno2='#cdb688',eisen='#4a4d5c',haar=stein?'#3a3f52':'#2a1812',f1=stein?'#6c727c':'#6b452e',f2=stein?'#8c939c':'#8a5e40',f3=stein?'#4a4f5a':'#4a2d1e',ru=stein?'#8f7470':'#9c6656',ru2=stein?'#4e3c3e':'#5a2e28',schw='#140c0a',blut=hell(stein?'#ffb040':'#ff4a24',1.7);
  // Huefte, Fellschurz
  an(HIP);dreh([[-3.4,6,7],[0,7.6,8.4],[3.6,8,8.8]],{c:hautd,n:14});rock(ZUS+1,[[1.6,8,8.9,0],[-2,8.8,9.8,.4],[-5.6,9,10.2,.9]],fell,{n:22,innen:leder,fal:.5,zack:(u,i)=>i%2?-2.6:.8});an(HIP,1);dreh([[.4,8.7,9.6],[2.8,8.6,9.5]],{c:leder2,n:15,auf:1});orte([8.8,1.5,0],rot(0,-1.571,0),()=>{dreh([[-.6,3.1],[.6,2.9]],{c:glut,n:8,e:.8})});an(HIP,2);orte([9.6,1.5,0],null,()=>{kug(0,.3,0,.7,1.6,1.6,kno,{n:8,m:4})});
  for(const s of SEI){an(HIP);rohr([[5.4,.4,s*8],[6.6,-3,s*8.8],[8.2,-5.4,s*8.4]],[1.4,1,.1],kno,6)}
  // Wampe (eigener Knochen)
  an(ZUS);kug(3.2,4.6,0,10,8.2,10.2,haut,{n:18,m:9,sh:[.95,1.05]});kug(5.4,4.2,0,8.6,6.6,8.2,haut2,{n:15,m:7,sh:[.97,1.05]});an(ZUS,1);kug(14,3.4,0,.5,1,.9,hautd,{n:6,m:4});rohr([[11.4,8.2,-5.6],[12.8,6.4,-6.2],[12.6,4.2,-6.4]],.4,hautd,4);
  // Brust, Fellkragen, Gurt
  an(CH);dreh([[-1.4,7,8.4],[2.6,7.6,9.4],[6.6,7.6,10],[9.8,6,8],[11.8,4,5]],{c:haut,n:15});for(const s of SEI)kug(5.8,5.2,s*4.2,3.2,2.8,4,haut2,{n:9,m:5});dreh([[7.6,8,10.2,-.8],[10,7.8,10.2,-.8],[12.4,5.4,7,-.6]],{c:fell,n:15,auf:1,a0:1.1,a1:5.18});for(let i=0;i<9;i++){const a=1.15+i*.498;orte([Math.cos(a)*7.8-.8,9.4,Math.sin(a)*10],rot(-a,0,-2),()=>dreh([[0,1.7,2.4],[5.4,0,0]],{c:i%2?fell2:fell,n:4}))}
  an(CH,1);rohr([[7.4,9.4,8],[9,4.4,2],[8.4,.4,-5],[4,-1.4,-9]],1.1,leder2,5);an(CH,2);for(const[x,y,z]of[[8.8,6.8,5],[9.2,3.4,.6],[8.6,1,-3.6]])rohr([[x+.4,y+.4,z],[x+1.4,y-2.6,z]],[.8,.05],kno,5);
  // Schulter links: Bestienschaedel mit Hoernern, rechts Eisen und Stacheln
  an(UAL,.8);kug(.4,1.2,-1,5.4,4.6,5,kno,{n:12,m:7,e:.9,sh:[.9,1.06]});orte([4.4,-.6,-1.6],null,()=>kug(0,0,0,3,2.4,3,kno,{n:8,m:5,e:.8}));an(UAL,1);for(const s of SEI){kug(4.9,2.2,-1.4+s*2.1,1.1,1.4,1.4,'#1a1014',{n:7,m:4});rohr([[6.4,-2.2,-1.6+s*1],[6.8,-4.2,-1.6+s*1]],[.6,.05],kno2,4);rohr([[0,4,-1+s*3.4],[-.4,6.8,-1+s*6],[1.6,9.6,-1+s*6.8]],[1.6,1.2,.1],kno2,6)}an(UAL,2);for(const s of SEI)kug(5.6,2.1,-1.4+s*2.1,.55,.6,.6,glut,{n:5,m:3});
  an(UAR,.8);dreh([[-.6,5.2],[2,5],[4.6,3.4],[5.4,0]].map(([y,r])=>[4.4-y*1.1,r,r]).reverse(),{c:eisen,n:11});an(UAR,1);dreh([[4.2,5.5],[5.4,5.4]],{c:glut,n:11,auf:1});for(const[x,z]of[[0,1],[-3,3],[3,3]])rohr([[x*.8,1.6,z],[x*1.6,-3.6,z*2+1]],[1.2,.05],kno,5);
  // Arme: baumdick, Kettenreifen
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);kug(0,.6,0,4.6,4.4,4.6,haut,{n:11,m:5});dreh([[1,4],[4.6,4.1],[8.2,3.2]],{c:haut,n:11});an(f);dreh([[-.8,3.3],[3,4],[8,3]],{c:haut,n:11});an(f,1);dreh([[3.4,4.5],[7.8,3.9]],{c:leder2,n:10});for(const y of[4,7])dreh([[y-.5,4.8-y*.04],[y+.5,4.7-y*.04]],{c:glut,n:10});
   an(h);kug(0,1.2,0,3.7,3.5,3.8,haut,{n:10,m:5,e:.8});for(let i=0;i<4;i++)kug(1.2,3.6,(i-1.5)*1.9,2,1.5,1.05,i%2?haut2:haut,{n:6,m:4,e:.85});orte([2.6,1.4,-s*3.2],rot(0,0,-.3),()=>kug(0,0,0,1.5,2.2,1.3,haut2,{n:6,m:4}))}
  // Beine: kurz und dick, nackte Fuesse mit Krallen
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-1,4.6],[2.6,5],[6,4]],{c:haut,n:11});an(s);kug(0,0,0,3.9,3.6,3.9,haut,{n:9,m:4});dreh([[1,3.8],[5.8,3.9]],{c:haut,n:10});an(s,1);dreh([[2.4,4.6],[4.2,4.9],[5.6,4.6]],{c:fell,n:10});dreh([[3.2,5.1],[4.1,5.1]],{c:leder2,n:10});an(f);dreh([[-2.8,5.8,4.2,1.5],[-1.4,5.8,4.3,1.5],[.8,4,3.8,.4],[2.6,3.6,3.6,0]],{c:haut,n:12,e:.9});an(f,1);for(const z of[-2.6,0,2.6])rohr([[6.2,-1.6,z],[8.6,-2.7,z*1.12]],[1.25,.1],kno,5)}
  // Kopf: Wildschwein. Langer Ruessel mit Nasenring, Riesenhauer, Glutaugen, Fetzenohren, Backenbart
  an(HD);kug(-.4,6.8,0,6.4,6.2,6.6,f1,{n:16,m:9,sh:[.9,1.1]});for(const s of SEI)kug(1.8,4.4,s*4.2,4,3.6,3,f2,{n:11,m:6});
  orte([3.4,5,0],rot(0,.34,0),()=>{const XY=[[0,-1,0],[1,0,0],[0,0,1]];an(HD);orte([0,0,0],XY,()=>dreh([[-.6,4.6,5],[3,3.8,4.1],[6,2.7,3],[8,2.5,2.8]],{c:f2,n:14,sh:[.85,1.12]}));orte([8,.2,0],XY,()=>dreh([[-.4,2.6,3],[.8,2.8,3.2],[1.3,2.3,2.7]],{c:ru,n:14}));for(const s of SEI)kug(9.1,.3,s*1.2,.5,.9,.65,ru2,{n:8,m:5});
   kug(3.2,-3,0,4,1.8,3.2,f3,{n:11,m:5});for(const[x,y]of[[3,3.9],[4.6,3.1]])rohr([[x,y,-2.2],[x+.4,y+.4,0],[x,y,2.2]],[.2,.35,.2],f3,4);
   an(HD,.2);for(const s of SEI){rohr([[4.6,-1.6,s*3.2],[6.4,-.6,s*5.4],[7,2.6,s*7],[5.6,6.4,s*6.8]],[1.4,1.5,1,.05],kno,8);rohr([[6.8,-1.4,s*2.4],[8,.4,s*4],[8.2,2.6,s*4.4]],[.9,.8,.05],kno,6)}an(HD,1);rohr([0,1,2,3,4,5,6].map(i=>[8.9,-1.4-1.4*Math.sin(i*.52),Math.cos(i*.52)*1.8]),.42,glut,5)});
  for(const s of SEI){an(HD);orte([4.4,8.6,s*3.2],rot(s*-.4,0,s*-.34),()=>kug(0,0,0,1,1,1.7,schw,{n:10,m:5}));an(AUG,2);orte([5.2,8.6,s*3.1],rot(s*-.4,0,s*-.34),()=>kug(0,0,0,.6,.7,1.25,blut,{n:10,m:4}));an(HD);W.brau(s,()=>rohr([[5.8,9.5,s*1],[5.4,10.3,s*3],[3,10.6,s*5.4]],[1,1.3,.3],f3,6));
   orte([-1.4,10.4,s*5],rot(s*.9,.1,s*.5),()=>{dreh([[-.6,1.5,2.4],[3,1.2,2.2],[7,.05,.1]],{c:f1,n:8});dreh([[.4,.7,1.5,1],[3,.5,1.2,.8],[5.8,.05,.1,.2]],{c:ru2,n:7})});rohr([[1.4,2.6,s*5.6],[-.6,1,s*7.2],[-2.4,-1.6,s*7.4]],[2.2,1.8,.05],f3,5);rohr([[-.6,4.6,s*6.2],[-2.6,3.4,s*8],[-4.6,1.4,s*8.4]],[2,1.6,.05],f1,5)}
  // Borstenkamm vom Scheitel in den Nacken, dahinter schwingt die Maehne
  for(let i=0;i<8;i++)for(const s of i%2?[-1,1]:[0]){const a=mix(.5,-1.9,i/7),n=[Math.sin(a),Math.cos(a)],l=[4,5.6,6.8,7.2,7,6.4,5.6,4.6][i];rohr([[n[0]*5.4-.4,6.8+n[1]*5.4,s],[n[0]*(6+l*.5)-.6,6.8+n[1]*(6+l*.5),s*1.8],[n[0]*(6+l)-2,6.8+n[1]*(6+l*.95),s*2.4]],[1.6,1.5,.05],i%3?haar:f3,5)}
  strang(haar,stein?fell2:'#6b2c18',[2.6,3],v=>(1+.3*Math.sin(v*5))*(v>.92?.15:1),{n:8});
  // Knochenaxt: Beinknochen als Stiel, Kieferknochen als Doppelblatt
  an(WPN);dreh([[-13.6,1],[4,1.2],[19,1.1]],{c:kno2,n:8});for(const z of SEI)kug(0,-14.2,z*1.1,1.5,1.5,1.5,kno,{n:7,m:4});an(WPN,1);for(const y of[-9,-1,5])dreh([[y-1,1.7],[y+1,1.7]],{c:leder2,n:7});dreh([[15,2.6,2.4],[23,2.5,2.3]],{c:leder2,n:8});for(const y of[16.4,21.4])dreh([[y-.5,2.9,2.7],[y+.5,2.9,2.7]],{c:glut,n:8});
  an(WPN,.8);klinge([[9.4,6.4,8.2,.1],[12,3.4,10.2,1],[15.6,1.2,11.2,1.5],[19.4,1,11.5,1.6],[23.2,1.2,11.2,1.5],[26.8,3.4,10.2,1],[29.4,6.4,8.2,.06]],kno2,'#fffaf0',{m:.6});klinge([[14,-3.2,-5,.1],[16.4,-1.2,-6.8,1.1],[19.4,-1,-7.4,1.3],[22.4,-1.2,-6.8,1.1],[24.8,-3.2,-5,.06]],kno2,'#fffaf0',{m:.6});an(WPN,1);rohr([[0,22.6,0],[0,30.4,0]],[1.9,.05],kno,6);an(WPN,2);for(const s of SEI)kug(3.6,19.4,s*1.5,1.5,1.5,.5,glut,{n:8,m:4});
  zier(C,{k:13,r:7.6,a:8.4,s:[9,10.6]})};
 W.neu(11);
 Object.assign(W,{kopf,blick,band,fleck,hart,kappe,strang});
 W.WB={auf3,fleck,band,ov,auge,braue,mund,blick,kopf,hart,zacke,kappe,klinge,ring,rock};   // Baukasten fuer die Helden 12 bis 16 (helden3d_neu5.js)   // Gesichter, die auch Morvak (helden3d_neu.js) und Teil A brauchen: erst beim Bauen benutzt
 return{bew,satz,AUG,griff}})();
