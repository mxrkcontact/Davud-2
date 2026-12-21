// Fallen Thrones - 3D-Karten im 3 gegen 3: STIMMUNG. Schatten an Waenden, Farbverlauf, Muster und Kleinkram am Boden, Zuschauer am Rand. Nur Bild, nie Spielregel
// =====================================================================================
// arena3d.js ruft einmal je Aufbau: boden (feste Teile) und fertig (faerbt den Boden), je Bild nur rand (dunkler Bildrand) und drama (Licht bei Ultimates).
// Alles ist fest in die Netze der Karte eingebacken und kostet im Kampf fast nichts.
const KLOOK=(()=>{
 const hs=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)^0x5bf03635;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
 const rausch=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(a,b)=>hs(a*7+s*131,b*13+s);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
 // Zwei Toene je Welt, zwischen denen der Boden in grossen Flecken wandert (kuehl, warm)
 const TON=[[[.74,.93,1.06],[1.1,1.06,.93]],[[.84,.74,.8],[1.12,1,.84]],[[.78,.9,1.1],[1.06,1.03,1]],[[.7,.88,.82],[1.12,1.08,.78]]];
 const ton=(wd,x,z)=>{const M=K3D.M,W1=M.w,H1=M.h*K3D.YS,n=.65*rausch(x/96,z/96,wd+3)+.35*rausch(x/34,z/34,wd+9),t=Math.min(1,Math.max(0,(n-.22)*1.75)),d=Math.min(x,W1-x,z,H1-z),e=d<70?.86+.14*Math.max(0,d)/70:1,[a,b]=TON[wd];return[0,1,2].map(i=>(a[i]+(b[i]-a[i])*t)*e)};
 const eben=(x,y)=>{const M=K3D.M;if(!K3D.inside(x,y))return-1;const k=K3D.idx(x,y);return M.rp[k]>=0||M.sol[k]||KBILD.eigen(k)?-1:M.lv[k]};
 // ---------------------------------------------------------- SCHATTEN an allem, was hoeher steht: weicher dunkler Saum auf dem Boden
 function saum(K,D){const M=K3D.M,nx=M.nx,ny=M.ny,YS=K.YS,c=K.colL(['#0c3a4c','#3c1410','#1c3c68','#182410'][K.wd]),hoch=(x,y,l)=>x<0||y<0||x>=nx||y>=ny?.7:M.sol[y*nx+x]?1:M.rp[y*nx+x]>=0?0:M.lv[y*nx+x]>l?1:0;
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=y*nx+x;if(M.sol[k]||M.rp[k]>=0)continue;const l=M.lv[k],h=l*K.LV+.85,x0=x*20,x1=x0+20,z0=y*20,z1=z0+20;
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const s=hoch(x+dx,y+dy,l);if(!s)continue;const w=14,a=K.wa(c,.42*s),o=K.wa(c,0);
    if(dy<0)K.quad(D,[x0,h,z0+w],[x1,h,z0+w],[x1,h,z0],[x0,h,z0],o,o,a,a);else if(dy>0)K.quad(D,[x0,h,z1],[x1,h,z1],[x1,h,z1-w],[x0,h,z1-w],a,a,o,o);
    else if(dx<0)K.quad(D,[x0,h,z1],[x0+w,h,z1],[x0+w,h,z0],[x0,h,z0],a,o,o,a);else K.quad(D,[x1-w,h,z1],[x1,h,z1],[x1,h,z0],[x1-w,h,z0],o,a,a,o)}}}
 // ---------------------------------------------------------- MUSTER: Ornamentband am Rand, grosses Zeichen in der Mitte und vor jeder Basis
 const strich=(K,D,x0,z0,x1,z1,w,c)=>{const y0=z0/K.YS,y1=z1/K.YS,l=eben(x0,y0);if(l<0||eben(x1,y1)!==l||eben((x0+x1)/2,(y0+y1)/2)!==l)return;const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz)||1,a=-dz/L*w,b=dx/L*w,h=l*K.LV+.7;K.quad(D,[x0+a,h,z0+b],[x1+a,h,z1+b],[x1-a,h,z1-b],[x0-a,h,z0-b],c)};
 const linie=(K,D,P,w,c,zu)=>{for(let i=0;i<P.length-(zu?0:1);i++){const a=P[i],b=P[(i+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/14));for(let j=0;j<n;j++)strich(K,D,a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,a[0]+(b[0]-a[0])*(j+1)/n,a[1]+(b[1]-a[1])*(j+1)/n,w,c)}};
 function muster(K,D,V){const M=K3D.M,W1=M.w,H1=M.h*K.YS,c=K.wa(K.colL(['#e8c878','#7c2a12','#4f86c8','#4a3418'][K.wd]),[.5,.42,.4,.4][K.wd]),c2=K.wa(K.colL(['#2c7f8c','#ffb060','#ffffff','#d8e88a'][K.wd]),.3);
  // Band: aussen Linie, darin je Welt Welle, Zacke, Raute oder Ranke
  const r=15;linie(K,D,[[r,r],[W1-r,r],[W1-r,H1-r],[r,H1-r]],1.1,c,1);linie(K,D,[[r+13,r+13],[W1-r-13,r+13],[W1-r-13,H1-r-13],[r+13,H1-r-13]],.7,c,1);
  const z=K.q?1:2;for(const[ax,L,f]of[[0,W1,0],[0,W1,1],[1,H1,0],[1,H1,1]])for(let i=40;i<L-40;i+=20*z){const at=(u,v)=>{const q=f?(ax?W1:H1)-r-v:r+v;return ax?[q,i+u]:[i+u,q]},S=(P)=>{for(let j=0;j<P.length-1;j++){const a=at(...P[j]),b=at(...P[j+1]);strich(K,D,a[0],a[1],b[0],b[1],.8,c)}};
   if(K.wd===0)S([[0,9],[5,4],[10,4],[10,8.5],[6,8.5]]);else if(K.wd===1)S([[0,3],[5,10],[10,3],[15,10],[20,3]]);else if(K.wd===2)S([[10,2.5],[16,6.5],[10,10.5],[4,6.5],[10,2.5]]);else S([[0,6.5],[6,3.5],[10,6.5],[14,9.5],[20,6.5]])}
  // Zeichen: Stern aus Linien um Mitte und Basen
  const stern=(x,z,R,n,s,w,col)=>{const P=[];for(let i=0;i<n;i++){const a=i*s/n*6.28318-1.5708;P.push([x+Math.cos(a)*R,z+Math.sin(a)*R])}linie(K,D,P,w,col,1)},kreis=(x,z,R,w,col)=>{const P=[],n=Math.max(20,R/3|0);for(let i=0;i<n;i++){const a=i/n*6.28318;P.push([x+Math.cos(a)*R,z+Math.sin(a)*R])}linie(K,D,P,w,col,1)};
  const mx=W1/2,mz=H1/2;kreis(mx,mz,92,1.5,c);kreis(mx,mz,100,.7,c);stern(mx,mz,92,8,3,.9,c);
  for(const b of M.base){const x=b.x,z=b.y*K.YS;stern(x,z,50,6,1,.8,c2);kreis(x,z,74,1.1,c);for(let i=0;i<12;i++){const a=i/12*6.28318;linie(K,D,[[x+Math.cos(a)*62,z+Math.sin(a)*62],[x+Math.cos(a)*(i%3?69:80),z+Math.sin(a)*(i%3?69:80)]],1.1,c)}}}
 // ---------------------------------------------------------- KLEINKRAM: flach und klein, damit niemand es fuer ein Hindernis haelt. Vor allem an Waenden und am Rand
 function klein(K,B,G){const M=K3D.M,nx=M.nx,ny=M.ny,wd=K.wd,{prism,box,colL,mul,mixc,mkB,an,YS,LV}=K,H=c=>mul(colL(c),K.HE),neben=(x,y,l)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Y=y+b;return X<0||Y<0||X>=nx||Y>=ny||M.sol[Y*nx+X]||M.lv[Y*nx+X]>l});
  const halm=(x,h,z,n,c,c2,H0,s)=>{for(let i=0;i<n;i++){const a=hs(s,i)*6.28,r=hs(s+3,i)*3.6,t=H0*(.6+hs(s+5,i)*.6),X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,kx=Math.cos(a)*t*.35,kz=Math.sin(a)*t*.35;K.quad(B,[X-1,h,Z],[X+1,h,Z],[X+kx,h+t,Z+kz],[X+kx,h+t,Z+kz],c,c,c2,c2);K.quad(B,[X+1,h,Z],[X-1,h,Z],[X+kx,h+t,Z+kz],[X+kx,h+t,Z+kz],c,c,c2,c2);K.quad(B,[X,h,Z-1],[X,h,Z+1],[X+kx,h+t,Z+kz],[X+kx,h+t,Z+kz],c,c,c2,c2);K.quad(B,[X,h,Z+1],[X,h,Z-1],[X+kx,h+t,Z+kz],[X+kx,h+t,Z+kz],c,c,c2,c2)}};
  const stein=(x,h,z,r,c,s)=>prism(B,x,z,h-.3,h+r*.75,r,r*.55,5,mul(c,.75),c,hs(s,2)*3,mul(c,1.15));
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=y*nx+x;if(M.sol[k]||M.rp[k]>=0||KBILD.eigen(k))continue;const l=M.lv[k],nah=neben(x,y,l),w=hs(k,wd*17+5),an0=nah?.5:.1;if(w>an0*(K.q?1:.4))continue;
   const X=x*20+4+hs(k,21)*12,Z=y*20+4+hs(k,22)*12,h=l*LV+.3,v=hs(k,23),s=k*7+wd;
   if(wd===0){if(v<.4)halm(X,h,Z,4,H('#2c8a7c'),H('#5fd0a8'),5,s);else if(v<.65){const c=H(hs(k,9)<.5?'#f0a090':'#f2d8a0');prism(B,X,Z,h,h+1.8,2.8,.5,6,mul(c,.8),c,v*9);prism(B,X+4,Z+2,h,h+1.2,1.6,.4,5,mul(c,.8),c,v*5)}else if(v<.85){stein(X,h,Z,2.8,H('#8fb8b4'),s);stein(X+4.5,h,Z+1.4,1.7,H('#a8ccc4'),s+1)}else for(let i=0;i<5;i++){const a=i*1.2566;prism(B,X+Math.cos(a)*1.9,Z+Math.sin(a)*1.9,h,h+.9,1.2,.7,4,H('#d8603c'),H('#ff8a5c'),a)}}
   else if(wd===1){if(v<.45){stein(X,h,Z,3,H('#7a5244'),s);stein(X+4.6,h,Z-1.5,1.8,H('#94675a'),s+2);if(v<.2)box(G,X-1.6,X+1.6,h+.2,h+.5,Z+3,Z+4,colL('#ff8a28'))}else if(v<.75){for(const[a,b,r]of[[0,0,2.2],[3.2,1.8,1.5],[-2.6,2,1.3]])prism(G,X+a,Z+b,h,h+r*1.1,r,r*.3,4,colL('#c83a08'),colL('#ffb040'),v*7+a)}else{const c=H('#e8dcc8');prism(B,X,Z,h,h+2.4,2.2,1.5,6,mul(c,.8),c,v);for(const q of[-1,1])box(B,X+3,X+9,h,h+1,Z+q*1.6-.6,Z+q*1.6+.6,c,mul(c,.75))}}
   else if(wd===2){if(v<.5){const c=H('#f8fcff');prism(B,X,Z,h-.2,h+1.8,5,2.4,7,mul(c,.9),c,v*5,c);prism(B,X+5,Z+2,h-.2,h+1.1,3,1.2,6,mul(c,.9),c,v*3,c)}else if(v<.82)for(const[a,b,t]of[[0,0,5.5],[2.6,1,3.6],[-2,1.6,3]])prism(B,X+a,Z+b,h,h+t,1.5,0,4,H('#7cb8e8'),H('#e4f6ff'),v*9+a);else halm(X,h,Z,5,H('#5c88a8'),H('#b8d8ec'),4.5,s)}
   else{if(v<.55)halm(X,h,Z,6,H('#4c7a2c'),H('#a4cc4c'),6,s);else if(v<.75){const c=hs(k,9)<.5?H('#c8483c'):H('#8a5cc0');for(const[a,b,t]of[[0,0,3.6],[2.8,1.2,2.4]]){prism(B,X+a,Z+b,h,h+t,.7,.6,5,H('#d8ccb0'),H('#f0e8d0'));prism(B,X+a,Z+b,h+t-.4,h+t+1.4,2*t/3.6,.5,6,mul(c,.8),c)}}else if(v<.9){stein(X,h,Z,2.6,H('#7c8468'),s);halm(X+3,h,Z+1,3,H('#4c7a2c'),H('#8cb83c'),4,s+4)}else{const c=H('#dcd8c0');prism(B,X,Z,h,h+2.6,2.3,1.7,6,mul(c,.8),c,v);box(B,X+2.4,X+3,h+1,h+1.8,Z-1.2,Z-.4,colL('#20180c'))}}}}
 // ---------------------------------------------------------- ZUSCHAUER: kleine Gestalten auf Felsbaenken hinter der Bruestung, wiegen sich mit
 function rang(K,B){if(!K.leb)return;const M=K3D.M,W1=M.w,H1=M.h*K.YS,{prism,box,colL,mul,mkB,an,wd}=K,
   F=[['#2a7c88','#1c5a70','#38a08c'],['#6a2c20','#4a2430','#8a4424'],['#4a6c9c','#6a88b0','#37567e'],['#3c4c38','#4c3c50','#5c5838']][wd],AU=['#8ffff0','#ffc040','#c8f0ff','#d0ff60'][wd],fels=mul(K.WD,1.3),n=K.q?6:4;
  const gest=(S,c,g,arm)=>{const d=mul(c,.6);prism(S,0,0,0,11*g,4.4,2.6,6,d,c);prism(S,0,0,10*g,15*g,2.2,3.1,6,d,mul(c,1.2));prism(S,0,0,15*g,19*g,3.1,0,6,c,mul(c,1.35));const a=colL(AU);for(const s of[-1,1])box(S,s*1.2-.6,s*1.2+.6,13*g,14.2*g,2.3,3,a,a);
   if(arm)for(const s of[-1,1]){const Q=mkB();prism(Q,0,0,0,8*g,1.1,.8,4,d,c);an(S,Q,s*2.8,9*g,0,1,0,-s*.5)}};
  const bank=(x,z,ry,i)=>{const Q=mkB(),L=n*9+8;box(Q,-L/2,L/2,-70,-8,-7,9,mul(fels,1.15),fels,mul(fels,.5));box(Q,-L/2-2,L/2+2,-10,-6,-9,11,mul(fels,1.5),fels);an(B,Q,x,0,z,1,ry);
   for(let j=0;j<n;j++){if(hs(i,j+60)<.14)continue;const S=mkB(),c=mul(colL(F[(i+j)%3]),1.5),g=1.05+hs(i,j)*.4;gest(S,c,g,hs(i,j+30)<.5);const R=mkB();an(R,S,(j-(n-1)/2)*9,-6,(j%2)*3-1,1,(hs(i,j+9)-.5)*.5);const T=mkB();an(T,R,x,0,z,1,ry);K.leb(K.LB,T,[0,hs(i,j)*6.28,.09+hs(j,i)*.06,.1],[0,-6,0])}};
  let i=0;for(const s of[0,1])for(const f of K.q?[.2,.36,.64,.8]:[.3,.7]){bank(W1*f,s?H1+36:-36,s?Math.PI:0,i++);if(f>.1)bank(s?W1+36:-36,H1*(f<.5?f*.8:1-(1-f)*.8),s?-Math.PI/2:Math.PI/2,i++)}}
 // ---------------------------------------------------------- AUFRUFE
 // SURVIVAL (M.srv): keine Zuschauer, die Arena ist zu (Mauer in karten_tore.js)
 function boden(K,B,G,D,V){saum(K,D);muster(K,D,V);klein(K,B,G);if(!K3D.M.srv)rang(K,B)}
 // Farbverlauf: faerbt alle waagerechten Punkte auf Bodenhoehe
 function fertig(K,B){const M=K3D.M,W1=M.w,H1=M.h*K.YS,P=B.p,N=B.n,C=B.c;for(let i=0;i<P.length;i+=3){if(N[i+1]<.9)continue;const x=P[i],y=P[i+1],z=P[i+2];if(x<0||z<0||x>W1||z>H1||y<-.5||y>2*K.LV+1.2)continue;const f=y%K.LV;if(f>1.1&&f<K.LV-.6)continue;const t=ton(K.wd,x,z);C[i]*=t[0];C[i+1]*=t[1];C[i+2]*=t[2]}}
 // Dunkler, farbiger Bildrand: lenkt den Blick auf den Kampf. Seit 237 ein festes Element mit CSS-Verlauf zwischen 3D-Bild und Spiel-Canvas
 // (vorher jedes Bild formatfuellend mit Deckkraft in den Canvas gemalt). Gleicher Verlauf wie frueher; Namen, Balken und Effekte liegen jetzt darueber statt darunter.
 // Nur im 3D-Kampf: frame3 ruft rand() jedes Bild; kommt 150 ms kein Aufruf (Menue, Siegerbild, 2D), verschwindet es von selbst, beim Verlassen sofort (randAus)
 let rk='',rd=null,rt=0,rw=false;const RF=['2,26,44','38,8,4','14,34,70','8,20,10'];
 function wach(){if(!rd||rd.style.display==='none'){rw=false;return}if(performance.now()-rt>150){randAus();rw=false;return}requestAnimationFrame(wach)}
 function randAus(){if(rd&&rd.style.display!=='none')rd.style.display='none'}
 function rand(wd){if(!rd){rd=document.createElement('div');rd.id='klook-rand';rd.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;touch-action:none;z-index:0;display:none';document.body.insertBefore(rd,cv)}
  rt=performance.now();const r=cv.getBoundingClientRect(),sv=!!(K3D.M&&K3D.M.srv),k=wd+'|'+sv+'|'+r.left+'|'+r.top+'|'+r.width+'|'+r.height+'|'+CW,st=rd.style;
  if(k!==rk){rk=k;const u=r.width/CW,r1=CW*(sv?.56:.62)*u,r0=H*(sv?.4:.48)*u,c=sv?'2,6,12':RF[wd];   // Survival: dunklerer, engerer Rand
  st.left=r.left+'px';st.top=r.top+'px';st.width=r.width+'px';st.height=r.height+'px';
   st.background=`radial-gradient(circle ${r1.toFixed(1)}px at 50% 49%,rgba(${c},0) ${r0.toFixed(1)}px,rgba(${c},.14) ${(r0+.6*(r1-r0)).toFixed(1)}px,rgba(${c},.62) ${r1.toFixed(1)}px)`}
  if(st.display==='none')st.display='block';if(!rw){rw=true;requestAnimationFrame(wach)}}
 // ---------------------------------------------------------- ULTIMATE: das Licht geht kurz zurueck, damit der Angriff leuchtet. 0 = normal, 1 = ganz dunkel. Folgt nur aus p.act, p.at und den Geschossen (auch beim Gast)
 let dr=0,dt=-1,dV=null;const EIN={u_schwert:42,u_beben:14,u_wogen:64,u_licht:26,u_hand:34,u_wurz:36,u_blitz:14,u_schnitt:48};
 function drama(V){if(V!==dV){dV=V;dr=0;dt=tick}let n=Math.max(0,Math.min(6,tick-dt));dt=tick;let z=0;const me=V.P[mySlot()],nah=o=>!me||Math.hypot(o.x-me.x,(o.y-me.y)*1.25)<260;
  if(V.phase==='fight'){for(const p of V.P)if(p&&!p.gone&&!p.down&&p.act==='ult'&&nah(p))z=1;for(const p of V.proj){const e=EIN[p.t];if(e&&p.age<e+4&&nah(p))z=1}}
  while(n-->0)dr+=(z-dr)*(z?.22:.1);if(dr<.01)dr=0;return dr}
 return{boden,fertig,rand,randAus,drama,ton}})();
