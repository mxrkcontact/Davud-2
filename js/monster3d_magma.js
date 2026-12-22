// Fallen Thrones - SURVIVAL: Monster-Figuren der Welt MAGMA (zehn Arten und der Boss VULKANTITAN). Nur Bild, nie Spielregel
// =====================================================================================
// Gebaut wie monster3d_b.js im Baukasten helden3d_neu.js (H3N.W): Schluessel in D/BEW/FIG = a.kind, gezeichnet ueber H3D.ally (H3D.NEU[kind].kn).
// Der Boden der Karte ist dunkel und rotbraun. Darum: mittelhelle Koerper (Asche, Schiefer, Knochen), helle Kanten, Glut nur in Rissen, Augen und Flammen, dazu kalte Gegenfarben (Petrol, Violett, Stahl).
// Haltungen (ma) und Zeiten: survival_magma.js und .claude/auftraege/magma_schnittstelle.md. Was die Figur zeigt, steht im Monster-Objekt, darum sehen Gaeste dasselbe.
// Budget: jede Figur unter dem Kraken (rund 5200 Dreiecke), der Glutling weit darunter, weil er in Gruppen kommt.
const MON3M=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,GND,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG,mix}=W,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},leucht=c=>Q.hot(c,1.4),z01=v=>klemm(v,0,1);
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const seg=(setz,i,a,e,h=[0,0,1],f=1)=>{const Y=nrm(sub(e,a));let X=quer(h,Y);if(!(Math.hypot(...X)>.5))X=quer([1,0,.1],Y);const Z=crs(X,Y);setz(i,f===1?[X,Y,Z]:[mul(X,f),Y,mul(Z,f)],a)};
 const gross=(R,f)=>R.map(v=>mul(v,f)),mal=(k,f)=>orte([0,0,0],gross(rot(0,0,0),k),f);
 const ARTEN=['glutling','schlacker','kettenhund','schamane','golem','blaeher','lavawurm','glutpriester','obsidian','henker','titan'];
 // ---------------------------------------------------------- FARBEN: haut Koerper, haut2 dunkler, m Panzer, m2 dunkler Panzer, a Zier, g Glut, g2 heisser Kern, stoff, kalt Gegenfarbe
 const PAL={
  glutling:{haut:'#ff8e34',haut2:'#c8482a',bauch:'#ffd070',m:'#6a5468',m2:'#43344a',a:'#efe2c8',g:'#ffb62e',g2:'#fff2a8',stoff:'#6a5468',kalt:'#8ff0ff'},
  schlacker:{haut:'#b9a6b4',haut2:'#7a6478',bauch:'#d8c8cc',m:'#8c94a8',m2:'#4e5468',a:'#e8dcc4',g:'#ff9a2c',g2:'#ffe88a',stoff:'#1f8a92',kalt:'#d9e4f2'},
  kettenhund:{haut:'#7a6a96',haut2:'#4a3e62',bauch:'#a898c0',m:'#5c5078',m2:'#352c4a',a:'#e6ebf5',g:'#ff8a28',g2:'#ffe27a',stoff:'#4a3e62',kalt:'#aab6cc'},
  schamane:{haut:'#8a5a54',haut2:'#5c3a3c',bauch:'#f4e8cc',m:'#efe3c6',m2:'#a8936e',a:'#f0b440',g:'#ff8a2a',g2:'#fff0a0',stoff:'#1e8290',kalt:'#59c8cc'},
  golem:{haut:'#9a90a4',haut2:'#6a6076',bauch:'#bcb2c2',m:'#847a92',m2:'#544a62',a:'#d8cede',g:'#ff8420',g2:'#ffe070',stoff:'#544a62',kalt:'#c6c0d8'},
  blaeher:{haut:'#ffa032',haut2:'#e85a24',bauch:'#ffe07a',m:'#74627c',m2:'#4a3c56',a:'#cabcd0',g:'#ffc23a',g2:'#fff6b8',stoff:'#4a3c56',kalt:'#cabcd0'},
  lavawurm:{haut:'#c8503a',haut2:'#7e2c34',bauch:'#ffcf8a',m:'#ead9bc',m2:'#a58a78',a:'#fff2d8',g:'#ff9a28',g2:'#fff0a0',stoff:'#7e2c34',kalt:'#8f88ac'},
  glutpriester:{haut:'#d8c4b4',haut2:'#9a8278',bauch:'#fff4e0',m:'#f2e8da',m2:'#b6a496',a:'#ffc648',g:'#5affc8',g2:'#e6fff4',stoff:'#c22c3c',kalt:'#5affc8'},
  obsidian:{haut:'#5a4a90',haut2:'#2e2550',bauch:'#cbb8ff',m:'#6a58ac',m2:'#3a2f68',a:'#d6c8ff',g:'#ff8a2c',g2:'#ffe890',stoff:'#d0482e',kalt:'#d6c8ff'},
  henker:{haut:'#a88490',haut2:'#5a3f68',bauch:'#d0b0b4',m:'#d8dfea',m2:'#6a7288',a:'#ffba4a',g:'#ff8a24',g2:'#ffe88a',stoff:'#8c1e3c',kalt:'#d8dfea'},
  titan:{haut:'#8c8098',haut2:'#5a4e68',bauch:'#b4a8bc',m:'#746884',m2:'#463a56',a:'#d6cce0',g:'#ff7a1c',g2:'#ffe06a',stoff:'#463a56',kalt:'#c0b8d4'}};
 const GOLD={haut:'#e6b032',haut2:'#7a4a18',bauch:'#ffe9a0',m:'#f4c430',m2:'#a8701e',stoff:'#a01828'};
 const gold=P=>{const R=Object.assign({},P);for(const[k,f]of[['haut',.6],['haut2',.55],['bauch',.5],['m',.85],['m2',.8],['stoff',.7]])R[k]=Q.mixh(P[k],GOLD[k],f);R.a='#ffe27a';return R};
 const CC=new Map();
 const farben=(kd,el,br=0,wu=0)=>{const key=kd+(el?'+':'')+(br||'')+(wu?'w':'');let C=CC.get(key);if(C)return C;let P=el?gold(PAL[kd]):Object.assign({},PAL[kd]);if(wu){P.g='#ffa024';P.g2='#ffd040';P.m=Q.mixh(P.m,'#b8584a',.35);P.haut=Q.mixh(P.haut,'#b8584a',.3)}C={scale:1,el:!!el,br,wu,P,key};CC.set(key,C);return C};
 const art=(p,a)=>p.steigt?'steigt':p.ma||a;
 // ---------------------------------------------------------- BAUTEILE
 // Flamme: aussen Glut, vorn heller Kern. Fuss der Flamme auf 0, h Hoehe, r Radius. nei: Spitze nach hinten
 const flamme=(b,h,r,P,o={})=>{const n=o.n||6,e=o.nei||0,x=o.x||0,y=o.y||0,z=o.z||0;an(b,2);dreh([[y,r*.55,r*.55,x,z],[y+h*.22,r,r,x-e*.1,z],[y+h*.55,r*.62,r*.62,x-e*.4,z],[y+h,.05,.05,x-e,z]],{c:leucht(P.g),n});
  if(!o.klein)dreh([[y+h*.04,r*.34,r*.5,x+r*.5,z],[y+h*.24,r*.5,r*.62,x+r*.62-e*.1,z],[y+h*.66,.05,.05,x+r*.3-e*.4,z]],{c:leucht(P.g2),n:5})};
 // Riss: gluehende Linie knapp ueber der Flaeche
 const riss=(b,L,c,r=.42)=>{an(b,2);rohr(L,Array.isArray(r)?r:L.map((_,i)=>i&&i<L.length-1?r:r*.5),leucht(c),3)};
 const fels=(b,x,y,z,a,h,t,c,g=.15,n=6,m=4)=>{an(b,g);kug(x,y,z,a,h,t,c,{n,m})};
 const dorn=(b,A,E,r,c,g=.3,n=4)=>{an(b,g);rohr([A,E],[r,.05],c,n)};
 // lebendige Flamme: weht gegen die Laufrichtung, flackert
 const lo=(x,i,o,g=1,ph=0,ne=0)=>{const t=x.tk,R=rot(0,klemm(-x.vf*.3,-.8,.8)+ne+.1*sin(t*.27+ph),klemm(-x.vs*.3,-.7,.7)+.09*sin(t*.21+ph*2)),f=g*(1+.08*sin(t*.41+ph));x.setz(i,[mul(R[0],f),mul(R[1],g*(1+.16*sin(t*.5+ph)+.08*sin(t*.93+ph))),mul(R[2],f)],o)};
 const aus=x=>x.art==='ko'?Math.max(.02,1-(x.tk-x.S.ko)/16):x.art==='steigt'?z01((x.p.at-14)/12)+.02:1;   // Flammen gehen beim Tod aus
 // Zwei Glieder von a nach t, Knick nach h
 const bein2=(x,i,a,t,l1,l2,h)=>{let d=sub(t,a),l=Math.hypot(...d);const mx=(l1+l2)*.99;if(l>mx){d=mul(d,mx/l);l=mx}if(l<.5)l=.5;const u=mul(d,1/l),c=(l1*l1-l2*l2+l*l)/(2*l),k=Math.sqrt(Math.max(0,l1*l1-c*c)),e=add(a,add(mul(u,c),mul(quer(h,u),k)));seg(x.setz,i,a,e,h);seg(x.setz,i+1,e,add(a,d),h);return e};

 // ============================================================ MENSCHENGESTALT: Schlacker, Schamane, Golem, Glutpriester, Henker, Glutling, Titan. Je Figur eigene Grundhaltung und eigene Schlaege
 const G0={H:[0,-1,0],y:[-.2,.06,0],c:[-.1,.08,0],n:[.16,0,0],R:[4,-6,8],L:[4,-6,-8],W:[.3,.92,.2],E:[1,-.3,0],N:[1,0,0],A:[-3,0,4,0],B:[3,0,-4,0],s:[1,0,0]};
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 // o: I Grundhaltung, hieb [[Ausholen, Treffer], ...], b Fussabstand, g Schrittweite, hs Schritthoehe, tief (so weit aus dem Boden), ma {Haltung:(k,S,w,I,m,t)=>Pose}, wank wie stark der Leib beim Gehen pendelt, atem
 const leute=(kd,o)=>{const m=P=>flach(Object.assign({},G0,o.I,P)),I=m({}),b0=o.b,hiebe=o.hieb.map(L=>L.map(m)),wa=o.wank??1,at=o.atem??1,tief=o.tief||44,
   TR=m(Object.assign({H:[-2.6,-1.4,0],y:[.1,-.2,.08],c:[.24,-.28,.1],n:[.24,-.36,.1],A:[-5,0,b0,.2],B:[2,0,-b0,-.3]},o.TR)),
   K1=m(Object.assign({H:[-4,1.4,0],y:[.2,-.4,.12],c:[.1,-.4,.1],n:[0,-.5,.1],A:[4,3.4,b0,-.5],B:[6,4.4,-b0,-.6],s:[1.03,.4,3]},o.K1)),K2=m(Object.assign({H:[-2,-2.4,0],y:[.1,0,.05],c:[.1,-.1,.05],n:[.4,-.1,.1],A:[1,0,b0+1,-.3],B:[3,3,-b0-.5,-.5],s:[.92,1.5,4]},o.K2)),
   E0=m(Object.assign({H:[-1,-4,0],c:[.1,.55,0],n:[0,.5,0],s:[.96,0,0]},o.E0)),SI=m(Object.assign({H:[0,1,0],c:[0,-.24,0],n:[0,-.45,0],s:[1.05,0,0]},o.SI));
  BEW[kd]=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:16,a:3,r:14},e=q.s+q.a+q.r,b=sin(t*(o.t||.06)),f=S.ph*TAU,c=cos(f);
   if(a==='steigt'){const n=p.boss?2:1,u=z01(k/(24*n));return plus(spur([[0,E0],[14*n,E0],[24*n,SI,auf],[30*n,I]],k),{s:[0,0,-(1-auf(u))*tief],H:[0,0,.6*sin(k*1.25)*(1-u)]})}   // bricht zitternd aus dem Boden
   if(o.ma&&o.ma[a])return o.ma[a](k,S,w,I,m,t);
   if(a==='lauf')return plus(beine(o.L?m(o.L):I,S.ph,o.g||7,o.hs||4,b0,w),{H:[.8,(-.5+.8*cos(f*2))*wa,.5*sin(f)*wa],y:[-.11*c*wa,.05,.06*sin(f)*wa],c:[.13*c*wa,.05,-.05*sin(f)*wa],n:[0,-.05,0],R:[-1.5*c*wa,.5*sin(f),0],L:[1.5*c*wa,.5*sin(f+1),0]});
   if(a==='light'){const L=hiebe[S.nr%hiebe.length],z=L.length>2?1:0;return spur([[0,S.von||I],...(z?[[q.s*.45,L[0],auf]]:[]),[q.s-3,L[z],auf],[q.s+.5,L[z+1],ab],[q.s+6,plus(L[z+1],{H:[.5,.4,0]}),auf],[e,I]],k)}
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[8,K1,auf],[17,K2,ab],[20,mi(K2,K1,.1)],[24,K2]],(t-S.ko)*(p.boss?.42:1));
   return plus(I,{H:[0,.4*b*at,0],c:[0,.04*b*at,0],R:[0,.35*b*at,0],L:[0,.4*b*at,0],n:[.16*sin(t*.02),0,.04*sin(t*.031)]})}};

 // ============================================================ GLUTLING (Schwarm, kniehoch): lebende Kohle mit Flammenschopf, Hoernchen und grossem Maul. Kopf und Leib sind eins
 D.glutling={hh:4.2,ta:.6,ha:3,kh:10,sh:[3,4],bm:2,oa:3.4,ua:3.4,hw:1.8,os:2.3,us:2.3,kn:.8,ro:0,kl:2,takt:3.8,kk:1,zier:false,fx:false,art,
  zusatz(x){lo(x,ZUS,add(x.cb,ap(x.Mc,[-.6,8.4,0])),aus(x),x.S.a||0,-.2)}};
 leute('glutling',{b:2,g:4.4,hs:2.6,tief:20,t:.12,wank:1.6,I:{H:[0,0,0],y:[0,.06,0],c:[0,.06,0],R:[3,-.6,4.6],L:[3,-.6,-4.6],A:[-.8,0,2,0],B:[.8,0,-2,0]},
  L:{c:[0,.16,0],R:[2,4.6,4],L:[2,4.6,-4]},   // laeuft mit hochgerissenen Armen
  hieb:[[{H:[-2,.6,0],c:[-.3,-.36,0],R:[-1,6,4],L:[-1,6,-4],s:[1.06,0,0]},{H:[4.6,1.4,0],c:[.1,.5,0],R:[7,-1,2.4],L:[7,-1,-2.4],A:[-2,1.4,2,.4],B:[-1,1.4,-2,.4],s:[1.05,0,1]}]],K1:{H:[-2,3,0],s:[1.05,.5,3]},K2:{H:[-1,-2,0],s:[.8,1.5,2.4]}});
 FIG.glutling=C=>{const P=C.P;
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-.4,1.3],[2.3,1]],{c:P.m2,n:5});an(s);dreh([[0,1],[2.3,.9]],{c:P.m2,n:5});an(f);dreh([[-.8,1.5,1.1,.6],[.3,.7,.7,.3]],{c:P.m,n:5})}
  for(const[a,f]of[[UAR,FAR],[UAL,FAL]]){an(a);dreh([[-.3,1.1],[3.4,.85]],{c:P.m2,n:5});an(f);dreh([[0,.9],[2.8,1.2],[3.6,.6]],{c:P.m,n:5});for(const z of[-1,1])dorn(f,[.3,3,z*.6],[1,5.4,z*1.1],.45,P.a,.3,3)}
  an(CH,.1);kug(0,4,0,4.8,5,5,P.haut,{n:10,m:7});                                                         // heisser Leib, hinten und oben eine Kruste aus Kohle
  for(const[x,y,z,r]of[[-2.6,5.6,0,3.7],[-1.6,7.6,2.4,2.4],[-1.6,7.6,-2.4,2.4],[-2.8,2.4,2.8,2.4],[-2.8,2.4,-2.8,2.4]])fels(CH,x,y,z,r,r*.8,r,P.m,.2,6,3);
  for(const s of SEI){an(CH,2);kug(4.1,5.2,s*1.9,.8,1.3,1.15,leucht(P.g2),{n:6,m:4});an(CH);kug(4.75,5,s*1.6,.3,.6,.4,'#3a1020',{n:5,m:3});an(CH);rohr([[3.8,7.4,s*3.4],[4.7,6.5,s*.9]],[.5,.7],P.m2,4);rohr([[1,7.6,s*3],[1.6,10.4,s*4.4],[3,12,s*4.4]],[1.1,.75,.05],P.a,4)}
  an(CH);kug(3.7,1.9,0,1.3,1.35,2.9,'#5a1420',{n:8,m:4});for(let i=-1;i<=1;i++)dorn(CH,[4.7,3,i*1.5],[4.9,1.7,i*1.4],.5,'#fff6e0',0,3);for(const s of SEI)dorn(CH,[4.7,.9,s*.9],[5,2,s*.9],.42,'#fff6e0',0,3);
  flamme(ZUS,8.4,2.7,P,{nei:1.4});for(const s of SEI)flamme(ZUS,5,1.5,P,{nei:1.4,z:s*2,y:-.8,klein:1,n:5})};

 // ============================================================ SCHLACKER (Laeufer): buckliger Schmiedeknecht aus Schlacke, Eisenkiefer, riesiges schartiges Hackbeil
 D.schlacker={hh:10.4,ta:1.8,ha:9,kh:11,sh:[7,6],bm:4.6,oa:6.6,ua:6.8,hw:2.8,os:5,us:5.2,kn:1.8,ro:3,kl:22,takt:2.7,kk:1,zier:false,fx:false,art,zusatz(x){lo(x,ZUS,add(x.ko,ap(x.Mk,[-2.6,7,0])),aus(x),1,-.5)}};
 leute('schlacker',{b:3.6,g:7,hs:4,tief:38,t:.08,I:{H:[0,-1.6,0],y:[-.2,.2,0],c:[-.1,.34,0],n:[.1,-.3,0],R:[1,-3,9],L:[6,-5,-6],W:[-.55,.8,.2],E:[.3,0,1],A:[-3,0,3.6,0],B:[3.4,0,-3.6,0]},
  L:{H:[0,-1.6,0],c:[-.1,.44,0],R:[-4,-2,9],L:[6,-3,-6],W:[-.8,.55,.15]},
  hieb:[[{H:[-2.4,0,0],y:[-.5,-.1,0],c:[-.5,-.2,0],R:[-3,10,6],L:[7,0,-6],W:[-.7,.7,.1],s:[1.05,0,0]},{H:[5,-3,0],y:[.4,.34,0],c:[.4,.5,0],R:[11,-5,1],L:[-1,-2,-8],W:[.93,-.35,.05],E:[.35,.93,0],A:[-5,0,3.8,.4],B:[7,0,-3.8,0],s:[.94,0,0]}],
   [{H:[-1.6,-1.6,0],y:[-.7,.1,0],c:[-.6,.1,0],R:[-5,1,10],L:[6,-1,-5],W:[-.4,.3,.86],E:[.5,0,.8]},{H:[4.4,-2.4,0],y:[.5,.24,0],c:[.6,.2,0],R:[10,1,-3],L:[-2,-3,-8],W:[.7,.05,-.7],E:[.6,0,.8],A:[-5,0,3.8,.4],B:[6.4,0,-3.8,0]}]]});
 const arme=(P,r,oa,ua,o={})=>{for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.1);dreh([[-r*.6,r*1.1],[oa*.35,r*1.25],[oa,r*.85]],{c:o.c||P.haut,n:7});an(f,o.gl||.1);dreh([[0,r*.9],[ua*.45,r*1.2],[ua,r*.8]],{c:o.c2||P.haut,n:7});if(!o.ohne){an(h,.2);kug(0,0,0,r*1.05,r*1.0,r*1.05,o.c3||P.haut2,{n:7,m:4})}}};
 const beineF=(P,r,os,us,c1,c2,c3)=>{for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,.1);dreh([[-.6,r*1.25],[os,r]],{c:c1,n:7});an(s,.4);dreh([[-.4,r*1.05],[us*.4,r*1.1],[us,r*.85]],{c:c2,n:7});an(f,.3);dreh([[-r*.75,r*1.5,r*1.05,r*.7],[0,r*1.3,r,r*.5],[r*.5,r*.7,r*.7,.2]],{c:c3,n:7})}};
 FIG.schlacker=C=>{const P=C.P;
  beineF(P,2.2,5,5.2,P.haut2,P.haut,P.m2);an(HIP,.2);dreh([[-2.6,4,4.4],[0,4.4,4.8],[2.4,3.8,4.2]],{c:P.haut2,n:8});an(HIP,.9);dreh([[.4,4.7,5.1],[1.8,4.6,5]],{c:P.m2,n:8,auf:1});an(HIP,1);kug(4.6,1,0,.8,1.4,1.6,P.a,{n:6,m:3});
  an(TAB);dreh([[-7,.35,1.6],[-5,.4,3],[.4,.4,2.8]],{c:P.stoff,n:5,e:.5});
  an(CH,.1);dreh([[-1,3.8,4.4],[3,4.8,5.8],[7,5.2,6.6,-.8],[9.6,3.6,4.8,-1.4]],{c:P.haut,n:9,sh:[.85,1.1]});kug(-3.6,7,0,3.8,3.6,5.2,P.haut2,{n:7,m:4});
  for(const[x,y,z,h]of[[-5.4,9,0,4.4],[-5,8,3,3.4],[-5,8,-3,3.4]])dorn(CH,[x+1,y,z],[x-2.4,y+h,z*1.4],1.5,P.m2,.5);
  riss(CH,[[4.7,2,1.6],[5.3,4.6,-.4],[4.6,7,1.8],[3.6,8.6,.6]],P.g);riss(CH,[[5.2,4.6,-.4],[4.6,5.4,-3.4]],P.g,.34);
  an(CH,.9);rohr([[3.6,9.4,-4.6],[5.4,5,0],[4.2,.8,4.4]],.85,P.m2,4);
  arme(P,1.75,6.6,6.8);for(const s of[1]){an(UAR,.9);kug(0,.4,.8,3.2,2.8,3.2,P.m,{n:7,m:4});dorn(UAR,[0,-1,2.6],[-1,-4,5.6],1.1,P.a);an(FAR,.9);dreh([[2,2.3],[6,2.5]],{c:P.m,n:7,auf:1})}
  // Kopf: flach und breit, Eisenkiefer mit Hauern, lange Ohren, Glutaugen
  an(HD,.1);kug(.8,3.8,0,4.8,4.2,4.8,P.haut,{n:9,m:6});for(const s of SEI){rohr([[-.4,4.4,s*4],[-2,6.4,s*7.4],[-4,7.4,s*10]],[1.5,1.2,.05],P.haut,4);an(HD);rohr([[4,6.4,s*3.8],[5.4,5.6,s*1]],[.8,1],P.haut2,4);kug(4.6,4.6,s*2,1,1,1.3,'#2a1420',{n:6,m:3});an(HD,2);kug(5.3,4.6,s*2,.5,.75,.85,leucht(P.g2),{n:6,m:3})}
  an(HD,.1);rohr([[5,4.4,0],[7.2,3.2,0]],[.8,1.1],P.haut2,5);an(HD,.9);kug(2.2,.7,0,4.8,2,4.6,P.m,{n:8,m:4});for(const s of SEI){dorn(HD,[5.8,1.6,s*2.6],[7,5,s*3.2],.75,P.a);dorn(HD,[6.4,1.6,s*.9],[7,3,s*.9],.45,P.a)}
  an(HD);kug(-1.4,6.6,0,3.4,1.8,3.6,P.haut2,{n:7,m:3});flamme(ZUS,8,2.2,P,{nei:1});flamme(ZUS,5,1.5,P,{nei:1.6,x:-2,y:-1,klein:1,n:5});
  // Hackbeil: breite schartige Klinge, Schneide gluehend
  an(WPN);dreh([[-5,.9],[9,1]],{c:'#5a3a2c',n:6});an(WPN,.9);dreh([[-6,.3],[-5,1.5],[-4,.9]],{c:P.m2,n:6});
  an(WPN,.9);dreh([[7,2.4,.7,1],[9,4.6,.9,2.4],[17,5.4,.9,2.8],[22,4.8,.8,3],[23.4,3.2,.4,3.4]],{c:P.kalt,n:6});an(WPN,2);rohr([[7.2,8.4,0],[8.4,12,0],[8.2,15,0],[8.7,19,0],[7.4,23,0]],[.4,.75,.6,.75,.3],leucht(P.g),4);an(WPN);kug(0,19.6,0,1.1,1.1,1.1,'#2a2030',{n:6,m:3})};

 // ============================================================ KETTENHUND (springt an): schwerer Hoellenhund, Panzerplatten, Flammenmaehne, Eisenhalsband mit gerissener Kette. Vier Beine ueber eigene Glieder
 D.kettenhund={hh:11,ta:0,ha:2,kh:10,sh:[2,3],bm:1,oa:3,ua:3,hw:3,os:4,us:4,kn:1,ro:0,kl:2,takt:3,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh,v,dt}=x,k=p.at|0,q=p.mv||{s:14,a:3,r:13},ko=a==='ko'?z01((tk-S.ko)/16):0,lf=a==='lauf'?1:0,spr=a==='sturm'?1:0,du=a==='anlauf'?auf(z01(k/12)):0,f=S.ph*TAU;
   const pk=(l)=>add(hp,ap(Mh,l));x.ko=pk([11.4,4.4,0]);setz(HD,x.Mk,x.ko);   // Kopf sitzt vorn am Hals
   for(let i=0;i<4;i++){const vn=i<2,s=i%2?-1:1,o=pk([vn?6.6:-7,vn?-1:-.6,s*3.6]),ph=f+(vn?0:PI*.62)+(s>0?0:.7);let t=[vn?8:-8.4,0,s*4.2];
    if(lf){t[0]+=cos(ph)*6;t[1]=Math.max(0,sin(ph))*4.6}if(du){t[0]+=(vn?4:1)*du;t[1]+=vn&&s>0?1.6*Math.max(0,sin(k*.7))*du:0}
    if(spr){t=vn?[o[0]+9,o[1]-1.5+s,s*4]:[o[0]-9.6,o[1]-3+s,s*3.6]}
    if(a==='light'&&vn&&k>=q.s-4&&k<q.s+6){t[0]+=5;t[1]+=5*(1-abs(k-q.s)/6)}if(a==='steigt'){t[1]=0}
    if(ko){t=mi(t,add(o,ap(Mh,[vn?7:-5,-3,s*2.4])),ko)}
    const b0=[UAR,UAL,THR,THL][i];bein2(x,b0,o,[t[0],t[1]+1.1,t[2]],5.8,6.2,vn?[-1,.2,0]:[1,.3,0]);const e=[UAR,UAL,THR,THL][i]+2;setz(e,rot(0,spr?(vn?.2:-1.1):lf?.4*sin(ph):0,0),(()=>{let d=sub([t[0],t[1]+1.1,t[2]],o),l=Math.hypot(...d),mx=11.9;return l>mx?add(o,mul(d,mx/l)):[t[0],t[1]+1.1,t[2]]})())}
   // Kiefer: beisst beim Angriff, hechelt im Stehen
   const mu=a==='light'?(k<q.s?auf(z01(k/(q.s-1))):.05):spr?.95:du?.35+.2*sin(tk*.9):ko?.7:.22+.14*Math.max(0,sin(tk*.2));setz(ZUS+2,mm(x.Mk,rot(0,mu*.8,0)),add(x.ko,ap(x.Mk,[1,.4,0])));
   // Schwanz aus Stein mit Glutspitze, Maehne aus drei Flammen, Kette schleift nach
   const w1=.35*sin(tk*(lf?.5:.13)),M1=mm(Mh,rot(w1,-1.0+spr*1.2+ko*.8,0)),o1=pk([-11,2.4,0]);setz(ZUS,M1,o1);setz(ZUS+1,mm(M1,rot(w1*1.4,.45,0)),add(o1,ap(M1,[0,6.6,0])));
   const g=aus(x)*(du?1.3:spr?1.5:1);lo(x,ZUS+3,add(x.ko,ap(x.Mk,[-1.6,6,0])),g,0,-.6);lo(x,ZUS+4,pk([6.4,6.4,0]),g*1.05,2,-.7);lo(x,ZUS+5,pk([.4,5.4,0]),g*.75,4,-.8);
   S.kz=S.kz===undefined?0:S.kz+((klemm(x.vf*.35,-.4,1.1)+.12*sin(tk*.17))-S.kz)*Math.min(1,.16*dt);const o2=add(x.ko,ap(x.Mk,[-2.6,-3.4,2.4])),K1=rot(0,PI-S.kz*.0+S.kz,0),e2=add(o2,ap(K1,[0,5,0]));setz(ZUS+6,K1,o2);if(e2[1]<1)e2[1]=1;setz(ZUS+7,rot(0,PI-(PI/2-.2)*(e2[1]<1.6?1:.4)+S.kz,0),e2)}};
 {const m=P=>flach(Object.assign({},G0,{H:[0,0,0],y:[0,.04,0],c:[0,0,0],n:[0,0,0],R:[2,-2,2],L:[2,-2,-2],A:[0,0,3,0],B:[0,0,-3,0]},P)),I=m({}),
   AN=m({H:[-3.4,-3.4,0],y:[0,.24,0],n:[0,-.1,0],s:[.94,0,0]}),SP=m({H:[3,1.6,0],y:[0,-.16,0],n:[0,-.05,0],s:[1.02,0,0]}),B0=m({H:[-3,-1,0],y:[0,-.12,0],n:[.3,-.2,.1],s:[.97,0,0]}),B1=m({H:[5.4,.6,0],y:[0,.1,0],n:[-.1,.3,-.1],s:[1.03,0,0]}),
   TR=m({H:[-3,-1,0],y:[.2,-.14,.1],n:[.3,-.3,.2]}),K0=m({H:[-2,4,0],y:[.2,-.3,.7],n:[0,-.4,0]}),K1=m({H:[-1,-6.6,0],y:[.3,0,1.5],n:[0,.2,0]});
  BEW.kettenhund=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:14,a:3,r:13},e=q.s+q.a+q.r,f=S.ph*TAU;
   if(a==='steigt'){const u=z01(k/24);return plus(I,{s:[0,0,-(1-auf(u))*24],y:[0,-.5*sin(u*PI),0],H:[0,0,.5*sin(k*1.4)*(1-u)]})}
   if(a==='lauf')return plus(I,{H:[0,1.4*sin(f+.6),0],y:[.05*sin(f),.13*cos(f+.6),0],n:[0,-.1*cos(f+.6),0]});
   if(a==='anlauf')return plus(mi(S.von||I,AN,auf(z01(k/10))),{H:[.4*sin(k*1.3),0,.25*sin(k*1.7)]});                                    // duckt sich und bebt
   if(a==='sturm')return plus(SP,{H:[0,3.6*sin(z01(k/24)*PI),0],y:[0,-.22+.5*z01(k/24),0]});                                              // Satz im Bogen
   if(a==='light')return spur([[0,S.von||I],[q.s-2,B0,auf],[q.s+.5,B1,ab],[q.s+5,B1],[e,I]],k);
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[7,K0,auf],[16,K1,ab]],t-S.ko);
   return plus(I,{H:[0,.35*sin(t*.09),0],n:[.24*sin(t*.027),.04*sin(t*.09),0]})}}
 FIG.kettenhund=C=>{const P=C.P,LIE=rot(0,0,0);
  // Leib laengs: drei Kugeln, darueber Platten mit heller Kante, Rippen aus Glut
  an(HIP,.1);kug(5.6,.8,0,6.4,5.6,4.9,P.haut,{n:10,m:6});kug(-1,.4,0,6,4.2,3.9,P.haut2,{n:9,m:5});kug(-7,.8,0,4.8,4.8,4.3,P.haut,{n:9,m:6});
  for(const[x,y,r]of[[6,4.4,4.2],[.8,3.8,3.5],[-4,4,3.6],[-8.4,3.6,3]]){fels(HIP,x,y,0,r*.9,r*.62,r*1.05,P.m,.7,7,4);dorn(HIP,[x-.4,y+1.6,0],[x-3.4,y+5,0],1.2,P.kalt,.6)}
  for(const s of SEI){fels(HIP,6.8,.6,s*3.9,3.4,3.8,1.9,P.m,.7,7,4);fels(HIP,-7.4,.8,s*3.4,3,3.4,1.7,P.m,.7,7,4);for(let i=0;i<3;i++)riss(HIP,[[1.6-i*2,2.8,s*3.4],[1-i*2,.2,s*4.2],[1.8-i*2,-2.2,s*3]],P.g,.45)}
  for(const[a,f,h,vn]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,1],[THR,SHR,FTR,0],[THL,SHL,FTL,0]]){an(a,.1);dreh([[-1,vn?2.4:2.9],[5.8,1.7]],{c:P.haut,n:6});an(f,.6);dreh([[-.3,1.8],[3,1.7],[6.2,1.25]],{c:P.m,n:6});an(h,.2);dreh([[-1.1,2.1,1.8,.8],[.5,1.3,1.2,.3]],{c:P.haut2,n:6});for(const z of[-1,0,1])dorn(h,[1.8,-.4,z*1.1],[3.8,-1,z*1.4],.55,P.a,.3,3)}
  // Hals mit Eisenband und Stacheln
  an(HIP,.1);rohr([[7,2.4,0],[11.6,5,0]],[4.6,3.8],P.haut2,8);an(HD);
  orte([-3.2,.6,0],rot(0,-1.2,0),()=>{an(HD,1);dreh([[-1.4,4.7],[-1.4,5.1],[1.2,5.1],[1.2,4.7]],{c:P.kalt,n:10,auf:1});for(let i=0;i<6;i++){const w=i/6*TAU+.5;dorn(HD,[cos(w)*4.9,0,sin(w)*4.9],[cos(w)*8,0,sin(w)*8],1,P.a,.9)}});
  // Schaedel: breite Schnauze, Stirnplatte, zwei Hoerner nach hinten
  an(HD,.1);kug(1.4,2.6,0,4.8,3.9,4.1,P.haut,{n:9,m:6});rohr([[3,2,0],[8.6,1.4,0]],[3,2],P.haut,7);kug(8.8,2.2,0,1.2,1,1.4,P.m2,{n:6,m:3});fels(HD,2.4,5,0,3.4,1.5,2.9,P.m,.7,7,3);
  for(const s of SEI){an(HD);kug(4.4,3.8,s*2.7,1.3,1,1,'#26142e',{n:6,m:3});an(HD,2);kug(5,3.9,s*3,.85,.7,.7,leucht(P.g2),{n:6,m:3});an(HD);rohr([[0,5,s*2.8],[-3,7.6,s*4.6],[-3.4,10.4,s*5]],[1.4,1,.05],P.a,5);for(let i=0;i<3;i++)dorn(HD,[4.2+i*1.9,.7,s*(2.1-i*.3)],[4.6+i*1.9,-1.4+(i===2?-.6:0),s*(2-i*.3)],.6,'#fff6e6',0,3)}
  an(ZUS+2,.1);rohr([[0,-1.4,0],[4,-1.6,0],[7,-1.2,0]],[2.6,2.1,1.2],P.haut2,6);an(ZUS+2,2);kug(3.4,-.3,0,3,.7,1.4,leucht(P.g),{n:6,m:3});for(const s of SEI)for(let i=0;i<2;i++)dorn(ZUS+2,[4+i*2,-.4,s*1.3],[4.6+i*2,1.5,s*1.4],.5,'#fff6e6',0,3);
  an(ZUS,.1);dreh([[0,1.7],[7,1.1]],{c:P.haut2,n:6});an(ZUS+1,.6);dreh([[-.4,1.2],[4,.9]],{c:P.m,n:6});flamme(ZUS+1,6,1.5,P,{y:3.4,klein:1,n:5});
  flamme(ZUS+3,8.6,2.6,P,{nei:2});flamme(ZUS+4,9.4,3,P,{nei:2.4});flamme(ZUS+5,8,2.2,P,{nei:2.4,klein:1});
  for(const b of[ZUS+6,ZUS+7])for(let i=0;i<3;i++){an(b,1);const L=[];for(let j=0;j<=6;j++){const w=j/6*TAU,u=cos(w)*1.35,v=.9+i*1.9+sin(w)*1.5;L.push(i%2?[u,v,0]:[0,v,u])}rohr(L,.42,P.kalt,3)}};

 // ============================================================ FLAMMENSCHAMANE (Schuetze): Robe in Petrol, grosse Knochenmaske mit Hoernern, Stab mit Feuerschale
 D.schamane={hh:12,ta:1.6,ha:10,kh:14,sh:[8,5.6],bm:5,oa:6,ua:6.4,hw:2.6,os:5.6,us:5.6,kn:1.6,ro:4,kl:4,takt:2.2,kk:1,zier:false,fx:false,art,
  zusatz(x){const g=aus(x),a=x.art,k=x.p.at|0,q=x.p.mv||{s:24,a:3,r:18},l=a==='light'?(k<q.s?1+.9*k/q.s:Math.max(.35,1-(k-q.s)*.2)):a==='a2'?1.1+1.1*z01(k/30):1;lo(x,ZUS,add(x.wr,mul(x.Yw,19)),l*g);
   lo(x,ZUS+1,add(x.ko,ap(x.Mk,[-1.5,11.6,0])),g*(a==='a2'?1.5:1),3,-.3);saum(x)}};
 // Rock der Roben: vier Bahnen haengen an der Huefte und schwingen mit dem Schritt (CRE 0..3)
 function saum(x){const{S,setz,hp,Mh,tk,vf,vs}=x;for(let i=0;i<4;i++){const w=i*PI/2+PI/4,s=.05*sin(tk*.08+i*1.6)+.12*klemm(x.v,0,1.4)*sin(S.ph*TAU*2+i*1.57);setz(CRE+i,mm(Mh,mm(rot(-w,0,0),rot(0,s,0))),add(hp,ap(Mh,[klemm(-vf*.5,-1.4,1.4),0,klemm(-vs*.5,-1.4,1.4)])))}}
 // eine Bahn: Kegelviertel, unten gezackt und mit Borte. CRE i zeigt nach vorn (+x) seiner Richtung
 const robe=(P,h,r0,r1,c,c2,za=2.2)=>{for(let i=0;i<4;i++){an(CRE+i);dreh([[-h,r1,r1,.2],[-h*.55,mix(r0,r1,.62),mix(r0,r1,.62)],[.6,r0,r0]],{c,n:4,auf:1,a0:-.92,a1:.92,sh:[.8,1.1]});an(CRE+i,.7);dreh([[-h-.3,r1+.35,r1+.35,.2],[-h+1.7,r1+.1,r1+.1,.2]],{c:c2,n:4,auf:1,a0:-.92,a1:.92});for(const u of[-.6,0,.6])dorn(CRE+i,[cos(u)*r1+.2,-h+.6,sin(u)*r1],[cos(u)*(r1+.6),-h-za,sin(u)*(r1+.6)],1.4,c,0,3)}};
 leute('schamane',{b:3,g:5,hs:2.4,tief:44,wank:.7,I:{H:[0,-.6,0],y:[-.16,.06,0],c:[-.1,.16,0],n:[.14,-.06,0],R:[6,-1,8],L:[5,-5,-6],W:[.12,1,.08],E:[1,0,0],A:[-2,0,3,0],B:[2,0,-3,0]},
  hieb:[[{H:[-2,.6,0],y:[-.5,-.1,0],c:[-.5,-.2,0],R:[-3,6,8],L:[8,4,-5],W:[-.5,.86,.1],s:[1.04,0,0]},{H:[3,-1.4,0],y:[.4,.2,0],c:[.4,.3,0],R:[11,1,3],L:[-2,-2,-8],W:[.8,.6,0],A:[-4,0,3.2,.3],B:[5,0,-3.2,0],s:[.96,0,0]}]],
  ma:{a2:(k,S,w,I,m,t)=>plus(mi(S.von||I,m({H:[0,1.8,0],y:[0,-.1,0],c:[0,-.3,0],n:[0,-.4,0],R:[3,12,7],L:[3,11,-8],W:[.05,1,.02],s:[1.05,0,0]}),auf(z01(k/12))),{H:[0,.5*sin(k*.5),0],R:[0,.8*sin(k*.6),0],L:[.6*sin(k*.7),.8*sin(k*.6+1),0]})}});
 FIG.schamane=C=>{const P=C.P;
  for(const f of[FTR,FTL]){an(f,.1);dreh([[-1.6,2.6,1.7,1.2],[.6,1.4,1.3,.4]],{c:P.haut2,n:6})}
  robe(P,10,4.4,6.8,P.stoff,P.a);an(HIP,1);dreh([[-.6,5,5.2],[1.4,4.8,5]],{c:P.a,n:9,auf:1});an(TAB);dreh([[-8,.3,2],[-6.4,.4,3],[.4,.4,2.8]],{c:P.bauch,n:5,e:.5});riss(TAB,[[.6,-1.4,0],[.6,-4,1.2],[.6,-6,-.6]],P.g,.4);
  an(CH);dreh([[-1,4.2,4.8],[4,4.6,5.4],[8,4.4,6],[10,3,4]],{c:P.stoff,n:9,sh:[.9,1.1]});
  // Kragen aus Federn, Knochenkette
  for(let i=0;i<9;i++){const w=i/9*TAU+.35;an(CH);rohr([[cos(w)*3,9.4,sin(w)*3.6],[cos(w)*6.4,8.6,sin(w)*7.4],[cos(w)*8,5,sin(w)*9.4]],[1.3,1.8,.1],i%3?i%3===1?P.kalt:P.a:'#d0482e',3)}
  for(const z of[-2.6,-.9,.9,2.6])dorn(CH,[4.4,5.6-abs(z)*-.3,z],[5,2.6,z*1.05],.8,P.bauch,0,3);
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a);dreh([[-.6,1.9],[6,1.8]],{c:P.stoff,n:6});an(f);dreh([[-.4,1.8],[4.6,3.1]],{c:P.stoff,n:7,auf:1});an(f,1);dreh([[4,3.1],[5.2,3.3]],{c:P.a,n:7,auf:1});an(f);dreh([[2,1.2],[6.4,1.1]],{c:P.haut,n:5});an(h);kug(0,0,0,1.6,1.6,1.6,P.haut,{n:6,m:4})}
  // Maske: lang und spitz, dunkle Augenhoehlen mit Glut, bemalte Streifen, geschwungene Hoerner
  an(HD);kug(-1,5,0,4.6,5,4.8,P.stoff,{n:8,m:5});an(HD,.15);dreh([[-3.4,.9,1,4.4],[-.6,2.2,2.6,3.2],[4.4,2.6,4.7,2.6],[9.4,2.4,5,2],[12,1.4,3.2,1.4]],{c:P.m,n:9});
  for(const s of SEI){an(HD);kug(4.8,6,s*2.1,.9,1.7,1.4,'#1c1420',{n:7,m:4});an(HD,2);kug(5.4,5.8,s*2.1,.45,.95,.85,leucht(P.g2),{n:6,m:3});an(HD);rohr([[4,9.6,s*1.4],[4.8,8.6,s*3.8]],.6,'#c23c2c',3);rohr([[4.9,2.4,s*3.1],[5.3,.4,s*1.9]],.5,'#c23c2c',3);an(HD,.2);rohr([[0,10,s*4],[-1,13.4,s*8],[1.6,18,s*9.4],[5,19.6,s*7.6]],[1.7,1.5,1,.05],P.m2,5);an(HD,1);kug(-.7,12.8,s*7.4,1.8,1,1.8,P.a,{n:6,m:3})}
  an(HD);for(let i=-1;i<=1;i++)dorn(HD,[5.6,-.2,i*1],[5.8,-2.2,i*.8],.45,'#fff8ea',0,3);kug(5.2,2.6,0,.7,.9,.6,'#1c1420',{n:5,m:3});flamme(ZUS+1,8,2.2,P,{nei:1.4});
  // Stab: krummes Holz, Feuerschale mit drei Krallen, haengende Federn
  an(WPN);rohr([[0,-13,0],[.6,-4,.4],[-.5,6,-.3],[0,15,0]],[.8,1,1,1.1],'#7a5240',5);an(WPN,1);dreh([[14.4,1.2],[16,3.4],[18.4,4],[18.4,3.2],[16.6,1]],{c:P.a,n:8});for(let i=0;i<3;i++){const w=i/3*TAU;rohr([[cos(w)*3.6,17.6,sin(w)*3.6],[cos(w)*5.4,21,sin(w)*5.4],[cos(w)*3.4,24.6,sin(w)*3.4]],[.8,.7,.05],P.m,4)}
  for(const s of SEI)dorn(WPN,[0,13,s*1],[-1.6,8,s*3],1,P.kalt,0,3);flamme(ZUS,9.6,3,P)};

 // ============================================================ MAGMAGOLEM (schwer): Berg aus hellen Felsplatten, Fugen voll Glut, Faeuste so gross wie der Kopf
 D.golem={hh:10.6,ta:1.6,ha:12.6,kh:8,sh:[9.4,10.4],bm:6,oa:8.4,ua:9,hw:4.6,os:5,us:5,kn:2.2,ro:4,kl:4,takt:1.7,kk:1,zier:false,fx:false,art};
 const FAUST={H:[-3,1.6,0],y:[0,-.2,0],c:[0,-.46,0],n:[0,-.2,0],R:[-1,15,6],L:[-1,15,-6],s:[1.07,0,0]},WUCHT={H:[5,-5,0],y:[0,.42,0],c:[0,.56,0],n:[0,-.5,0],R:[13,-13,5],L:[13,-13,-5],A:[-6,0,6,.3],B:[1,0,-7,0],s:[.88,0,0]};
 leute('golem',{b:5.6,g:6.4,hs:4.4,tief:42,t:.045,wank:1.5,I:{H:[0,-1,0],y:[0,.12,0],c:[0,.2,0],n:[0,-.2,0],R:[4.4,-12,12],L:[4.4,-12,-12],A:[-2.4,0,5.6,0],B:[2.4,0,-5.6,0]},hieb:[[FAUST,WUCHT]],K1:{H:[-3,1,0],R:[-2,6,13],L:[-2,6,-13],s:[1.03,.34,2]},K2:{H:[-2,-2,0],R:[-2,0,16],L:[0,2,-15],s:[.9,1.5,6]}});
 const steinarm=(P,r,oa,ua)=>{for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,2);dreh([[-.4,r*.62],[oa,r*.6]],{c:leucht(P.g),n:6});fels(a,0,oa*.42,0,r*1.05,oa*.42,r*1.05,P.haut,.2,7,4);an(f,2);kug(0,0,0,r*.72,r*.72,r*.72,leucht(P.g),{n:6,m:4});
   an(f,.25);dreh([[1,r*1.0],[ua*.5,r*1.42],[ua*.92,r*1.3]],{c:P.m,n:7,sh:[.85,1.15]});fels(f,-r*.7,ua*.5,s*r*.7,r*.7,ua*.36,r*.7,P.a,.4,5,3);riss(f,[[r*1.05,1.6,0],[r*1.5,ua*.45,r*.4],[r*1.28,ua*.85,-r*.2]],P.g);
   an(FAR===f?HAR:HAL,.25);kug(0,0,0,r*1.62,r*1.42,r*1.62,P.haut,{n:8,m:5});}};
 FIG.golem=C=>{const P=C.P;
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,2);dreh([[-.4,2],[5,1.9]],{c:leucht(P.g),n:6});fels(t,0,2,0,3.3,2.9,3.3,P.haut2,.2,7,4);an(s,.2);dreh([[.4,2.7],[3,3.4],[5.4,3]],{c:P.m,n:7});an(f,.2);dreh([[-2.2,4.4,3.4,1.2],[-.4,4,3.2,1],[1.2,2.4,2.4,.2]],{c:P.haut2,n:7})}
  an(HIP,2);kug(0,.4,0,4.4,3,5,leucht(P.g),{n:8,m:4});fels(HIP,0,-1,0,5,2.6,5.6,P.haut2,.2,8,4);
  // Rumpf: Glutkern, davor und darueber einzelne Platten mit Fugen
  an(CH,2);dreh([[-1,4.4,5],[4,6.4,8],[9,6.6,8.6],[12,4,5]],{c:leucht(P.g),n:9});
  for(const[x,y,z,a,h,t,c]of[[3.6,8.6,4.3,3.9,3.6,4.1,P.haut],[3.6,8.6,-4.3,3.9,3.6,4.1,P.haut],[4.2,2.8,0,3.6,2.7,4.6,P.m],[-3.8,8,0,5,5.2,8.4,P.haut],[-2.6,2.4,0,5,3,6.8,P.m],[0,5.4,7,3.8,3.6,2.8,P.m],[0,5.4,-7,3.8,3.6,2.8,P.m],[-1,12,0,5.4,2.6,7,P.haut2]])fels(CH,x,y,z,a,h,t,c,.25,7,4);
  an(CH,2);kug(7,5.8,0,1.2,1.7,1.7,leucht(P.g2),{n:7,m:4});                                                                      // Herz aus Glut
  for(const s of SEI){fels(CH,-1,12,s*9.4,4.8,3.9,4.4,P.m,.3,7,4);for(const[x,z,h]of[[-2.4,9,6.4],[1.4,11,4.8],[-4,12,4.4]])dorn(CH,[x,13.4,s*z],[x*1.6-1,13.4+h,s*(z+2.4)],2,P.a,.5,5)}
  for(const[x,y,h]of[[-7,10,6],[-7.4,5.4,5]])dorn(CH,[x+1,y,0],[x-h,y+4,0],2.4,P.a,.5,5);
  steinarm(P,2.9,8.4,9);for(const h of[HAR,HAL])for(let i=-1;i<=1;i++)fels(h,3.4,-1,i*2.6,1.8,1.7,1.35,P.a,.4,5,3);
  // Kopf: klein, tief zwischen den Schultern, Brauenplatte, Kiefer
  an(HD,2);kug(1,2.4,0,3.4,3,3.6,leucht(P.g),{n:7,m:4});fels(HD,.4,5,0,4.6,2.6,4.8,P.haut,.25,7,4);fels(HD,1.6,.3,0,4.4,1.8,4.2,P.m,.25,7,4);an(HD);rohr([[4.6,4.5,-3],[5.4,3.9,0],[4.6,4.5,3]],[1,1.1,1],P.haut2,4);for(const s of SEI){an(HD,2);kug(4.5,2.7,s*1.7,.6,.7,1.1,leucht(P.g2),{n:6,m:3});dorn(HD,[-.4,6.4,s*3],[-2,10.6,s*4.6],1.5,P.a,.5,5)}};

 // ============================================================ LAVABLASE (Explodierer): dicke Lavablase in Krustenschalen auf kurzen Beinen, Krater oben. wut: blaeht sich auf, die Schalen reissen auseinander
 // ZUS 0 Blase, 1..5 Krustenschalen, 6 Kraterflamme
 D.blaeher={hh:8,ta:0,ha:2,kh:14,sh:[2,6],bm:0,oa:3.4,ua:3.4,hw:3,os:3.2,us:3.2,kn:1.2,ro:0,kl:2,takt:3.3,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh}=x,k=p.at|0,wu=a==='wut'?z01(k/40):0,ko=a==='ko'?z01((tk-S.ko)/14):0,g=(1+wu*.55+wu*.07*sin(k*(.6+wu*.9)))*(1-ko*.45),o=add(hp,ap(Mh,[0,2+wu*2.4,0]));
   setz(ZUS,gross(Mh,g),o);const sp=.35*wu+.05*sin(tk*.1);SCH.forEach((d,i)=>{const w=mm(Mh,rot(0,0,0));setz(ZUS+1+i,gross(w,1+wu*.12),add(o,ap(Mh,mul(d,(6.2*(g-1)+sp*3+ko*3.4)))))});
   lo(x,ZUS+6,add(o,ap(Mh,[-.6,6.4*g,0])),aus(x)*(.8+wu*1.5),1)}};
 const SCH=[[-1,.1,0],[-.2,.85,.5],[-.2,.85,-.5],[.1,-.3,.95],[.1,-.3,-.95]].map(nrm);
 leute('blaeher',{b:3,g:5,hs:3,tief:26,t:.1,wank:1.7,I:{H:[0,-.4,0],y:[0,.04,0],c:[0,0,0],R:[2,1,3],L:[2,1,-3],A:[-1,0,3,0],B:[1,0,-3,0]},hieb:[[{H:[-2,0,0],y:[0,-.3,0]},{H:[4,0,0],y:[0,.3,0]}]],
  ma:{wut:(k,S,w,I)=>{const z=z01(k/40);return plus(I,{H:[0,1+.6*sin(k*.9)*z,.5*sin(k*1.7)*z],y:[.08*sin(k*1.3)*z,-.12,.09*sin(k*1.7)*z],R:[0,4*z,2],L:[0,4*z,-2]})}},K1:{H:[-1,1,0],s:[1.1,.3,1]},K2:{H:[0,-4,0],s:[.7,.3,0]}});
 FIG.blaeher=C=>{const P=C.P;beineF(P,1.7,3.2,3.2,P.m2,P.m2,P.m);
  for(const[a,f]of[[UAR,FAR],[UAL,FAL]]){an(a);dreh([[1,1],[3.4,.9]],{c:P.m2,n:5});an(f);dreh([[0,.9],[2.6,1.3],[3.8,.4]],{c:P.m2,n:5})}
  an(ZUS,.6);kug(0,0,0,6.6,6.5,6.8,P.haut,{n:13,m:9});for(const[a0,y0]of[[.9,-3],[-.9,-3.4],[2,2],[-2,1.4]])riss(ZUS,[[cos(a0)*6.2,y0,sin(a0)*6.4],[cos(a0+.25)*6.7,y0+2,sin(a0+.25)*6.9],[cos(a0-.05)*6.5,y0+4,sin(a0-.05)*6.7]].map(v=>{const l=Math.hypot(...v)/6.75;return v.map(c=>c/l)}),P.g2,.45);for(let i=0;i<8;i++){const w=i*2.4+.6,y=((i*37)%11)/11*1.5-.7,r=Math.sqrt(1-y*y*.9);kug(cos(w)*6*r,y*5.8,sin(w)*6.2*r,1.3,1.3,1.3,leucht(P.bauch),{n:6,m:3})}
  // Gesicht: kleine boese Augen, Backen voll, Mund kaum noch zu
  for(const s of SEI){an(ZUS);kug(5.8,2,s*2.4,1.3,1.6,1.5,'#3a1420',{n:7,m:4});an(ZUS,2);kug(6.8,2,s*2.3,.5,.95,.85,leucht(P.g2),{n:6,m:3});an(ZUS);rohr([[5,5,s*4],[6.9,3.4,s*1]],[.7,1],P.m2,4)}
  an(ZUS);rohr([[6,-1.8,-2.6],[6.9,-1.1,-1],[6.9,-1.6,0],[6.9,-1.1,1],[6,-1.8,2.6]],[.4,.7,.75,.7,.4],'#3a1420',4);for(const s of SEI)dorn(ZUS,[6.7,-1,s*1.6],[7,-2.7,s*1.6],.5,'#fff4dc',0,3);
  const sch=(b,d,L)=>{for(const[x,y,z,a,h,t]of L)fels(b,x,y,z,a,h,t,P.m,.3,6,4)};
  sch(ZUS+1,0,[[-5,.6,0,2.6,4.8,4.6],[-4.4,-3,2.4,2.2,2.4,2.8],[-4.4,-3,-2.4,2.2,2.4,2.8]]);dorn(ZUS+1,[-6.6,1.4,0],[-10.4,3.6,0],1.5,P.a,.5,5);dorn(ZUS+1,[-6.4,-2,0],[-9.4,-2,0],1.2,P.a,.5,5);
  for(const[i,s]of[[2,1],[3,-1]]){sch(ZUS+i,0,[[-.4,5,s*3.2,3.4,1.8,2.4]]);dorn(ZUS+i,[-.4,6,s*3.8],[-1.4,10,s*6],1.4,P.a,.5,5)}
  for(const[i,s]of[[4,1],[5,-1]]){sch(ZUS+i,0,[[.6,-1.8,s*5.6,3.6,3.2,1.8]]);dorn(ZUS+i,[.4,-1.4,s*7],[-.4,-.6,s*10],1.3,P.a,.5,5)}
  flamme(ZUS+6,7,2.2,P)};

 // ============================================================ LAVAWURM (Graeber): Ringpanzer aus hellem Bein, Maul mit vier Kieferklappen. Unter der Erde sieht man nur den Huegel aus Schollen
 // Leib: UAR FAR HAR UAL FAL HAL THR (sieben Glieder), HD Kopf, ZUS 0..3 Kiefer, GND Huegel, ZUS 4..6 Schollen
 const WL=5.6,WB=[UAR,FAR,HAR,UAL,FAL,HAL,THR],WN=WB.length;
 D.lavawurm={hh:4,ta:.6,ha:2,kh:30,sh:[1,3],bm:1,oa:3,ua:3,hw:2,os:2.4,us:2.4,kn:1,ro:0,kl:2,takt:2.4,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,dt,setz}=x,k=p.at|0,q=p.mv||{s:22,a:3,r:16};
   const uz=a==='steigt'?auf(z01((k-4)/24)):a==='a1'?1-ab(z01(k/18)):a==='sturm'?0:a==='a2'?k<4?1.12*k/4:1.12-.12*z01((k-4)/12):a==='ko'?1-.86*ab(z01((tk-S.ko)/24)):1;S.u=uz;
   const bz=a==='light'?k<q.s-3?-.5*auf(z01(k/(q.s-4))):k<q.s+7?1.15:1.15-.8*z01((k-q.s-7)/9):a==='a2'?-.12:a==='ko'?1.5:a==='hit'?-.4:.42+.1*sin(tk*.05);S.b=S.b===undefined?bz:S.b+(bz-S.b)*Math.min(1,(a==='light'&&k>=q.s-3?.55:.2)*Math.max(1,dt));
   const L=WL*WN,l0=-(1-uz)*(L+9);let P=[-3,0,0],th=0;const sw=.16*sin(tk*.06)+.1*sin(tk*.13);
   if(l0<0)P=[-3,l0,0];
   for(let i=0;i<WN;i++){const l=l0+i*WL,n=z01(l/L+.06),t1=l<-WL?0:S.b*n*1.5-.35*sin(n*PI),s1=sw*n*1.4,d=nrm([sin(t1),Math.max(.05,cos(t1)),sin(s1)]),e=add(P,mul(d,WL));seg(setz,WB[i],P,e);P=e;th=t1}
   const nk=a==='light'&&k<q.s-3?-.35:a==='a2'?-1.2:.1,Mk=rot(sw*1.2,klemm(th*.35+nk,-1.3,.8),0);setz(HD,Mk,P);
   const mu=a==='light'?k<q.s-3?.2+.5*k/q.s:k<q.s+6?1:.3:a==='a2'?1.1:a==='ko'?.8:.3+.12*sin(tk*.12);
   for(let i=0;i<4;i++){const w=i*PI/2+PI/4,R=mm(Mk,[[1,0,0],[0,cos(w),sin(w)],[0,-sin(w),cos(w)]]);setz(ZUS+i,mm(R,rot(0,-mu*.75,0)),add(P,ap(R,[3.4,2.6,0])))}
   const hu=a==='steigt'?z01(k/8):a==='ko'?1-.7*z01((tk-S.ko-10)/16):1,wu=a==='sturm'?1:a==='a1'?z01(k/14):0;setz(GND,gross(rot(0,0,0),Math.max(.05,hu*(1+wu*.3+wu*.06*sin(tk*.8)))),[-2.6,wu*.6,0]);
   for(let i=0;i<3;i++){const f=tk*.42+i*2.1,h=Math.max(0,sin(f))*wu;setz(ZUS+4+i,gross(rot(f,f*.7,0),Math.max(.02,wu)),[-2.6+cos(i*2.1+tk*.1)*6.4-wu*2,1+h*6,sin(i*2.1+tk*.1)*6.4])}}};
 BEW.lavawurm=(a,p,S)=>flach(Object.assign({},G0,{H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[3,-1,3],L:[3,-1,-3],A:[0,0,2,0],B:[0,0,-2,0],s:[1,0,0]}));
 FIG.lavawurm=C=>{const P=C.P;
  WB.forEach((b,i)=>{const r=4.6-i*.16;an(b,.1);dreh([[-.6,r*.86],[WL*.5,r*.96],[WL+.4,r*.84]],{c:P.haut,n:9});an(b,.35);dreh([[1,r*.9],[1.4,r*1.2],[3.8,r*1.08],[4.2,r*.9]],{c:i%2?P.m:P.m2,n:9,auf:1});
   an(b,2);kug(r*.9,WL*.96,0,.9,.6,1.7,leucht(P.g),{n:5,m:3});if(i>0)dorn(b,[-r,2.6,0],[-r-3.6,5.4,0],1.2,P.a,.4);for(const s of SEI)if(i%2)dorn(b,[-.6,2.4,s*r],[-1.6,4.4,s*(r+3)],1,P.a,.4)});
  // Kopf: Kranz aus Bein, gluehender Schlund mit Zahnreihen, vier Klappen
  an(HD,.1);kug(0,1,0,4.8,4.8,4.8,P.haut,{n:10,m:6});an(HD,2);kug(3.4,1,0,2.2,3.2,3.2,leucht(P.g2),{n:8,m:4});an(HD,.35);kug(-1.6,1.6,0,4.4,5,5.2,P.m,{n:8,m:5});for(let i=0;i<3;i++)dorn(HD,[-2,5,(i-1)*3],[-6.4,10-abs(i-1)*1.4,(i-1)*5.4],1.5,P.a,.4,5);
  for(const s of SEI){an(HD,2);kug(1.6,4.8,s*3.4,.9,.8,.9,leucht(P.g2),{n:6,m:3})}
  for(let i=0;i<4;i++){const b=ZUS+i;an(b,.3);dreh([[-.4,.9,2.6,.4],[.4,1.3,2.8,.6]],{c:P.haut2,n:6});an(b,.35);rohr([[-.6,.4,0],[3.4,1.6,0],[7,.6,0],[9,-1.2,0]],[2,2.3,1.5,.05],i%2?P.m:P.m2,5);an(b);rohr([[0,-.6,0],[3.6,.2,0],[6.4,-.4,0]],[1.4,1.6,.7],'#a8283a',5);for(const[x,z]of[[2.4,1],[2.4,-1],[4.6,.7],[4.6,-.7]])dorn(b,[x,-.8,z],[x-.4,-3,z*.8],.5,'#fff8e6',0,3)}
  // Huegel: aufgeworfene Schollen, dazwischen Glut
  an(GND,2);dreh([[0,7.4],[1.2,5.6],[1.4,4]],{c:leucht(P.g),n:10});for(let i=0;i<8;i++){const w=i/8*TAU,r=6.6+(i%2)*1.2;fels(GND,cos(w)*r,1.3+(i%3)*.4,sin(w)*r,2.5,1.9+(i%2)*.7,2.3,i%2?P.kalt:'#5a4c68',.2,5,3)}
  for(let i=0;i<3;i++)fels(ZUS+4+i,0,0,0,1.8,1.4,1.6,P.kalt,.2,5,3)};

 // ============================================================ GLUTPRIESTER (Heiler): helle Robe, rote Stola, hohe Muetze, Ring aus kalter Flamme hinter dem Kopf, Raeucherfass an der Kette
 D.glutpriester={hh:13,ta:1.6,ha:11,kh:16,sh:[8.6,5.4],bm:5.6,oa:6.4,ua:6.6,hw:2.4,os:6,us:6,kn:1.6,ro:4,kl:1,takt:2,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,dt}=x,g=aus(x),k=p.at|0,q=p.mv||{s:26,a:3,r:16},he=a==='a2'?z01(k/14):0;
   // Fass haengt an der rechten Hand und pendelt
   const z=a==='light'?(k<q.s?-1.3*k/q.s:k<q.s+8?1.5:.5):klemm(-x.vf*.5,-.7,.7)+.22*sin(tk*.07);S.pe=S.pe||[0,0];for(let i=0;i<Math.min(4,dt);i++){S.pe[1]+=(z-S.pe[0])*.06;S.pe[1]*=.9;S.pe[0]+=S.pe[1]}const R=rot(0,PI-S.pe[0],.1*sin(tk*.05)),R1=rot(0,-S.pe[0]*.8,0),e=add(x.wr,ap(R,[0,9,0]));if(e[1]<3.4)e[1]=3.4;seg(setz,ZUS,x.wr,e);setz(ZUS+1,R1,e);lo(x,ZUS+2,add(e,[0,1.6,0]),g*(a==='light'&&k<q.s?1+k/q.s:.9),2);
   lo(x,ZUS+3,add(x.wl,[.4,2,0]),g*(.75+he*1.1),4);
   const M=mm(x.Mc,rot(0,0,0));setz(ZUS+4,gross(mm(M,[[1,0,0],[0,cos(tk*.02),sin(tk*.02)],[0,-sin(tk*.02),cos(tk*.02)]]),Math.max(.02,(1+he*.35+.04*sin(tk*.1))*g)),add(x.ko,ap(x.Mc,[-5.4,7,0])));saum(x)}};
 leute('glutpriester',{b:2.8,g:4.6,hs:2,tief:50,wank:.5,I:{H:[0,-.4,0],y:[-.06,.02,0],c:[-.06,.04,0],n:[.08,.04,0],R:[7,-2,7],L:[8,-2,-6],A:[-1.6,0,2.8,0],B:[1.6,0,-2.8,0]},
  hieb:[[{H:[-2,.4,0],y:[-.6,-.1,0],c:[-.5,-.2,0],R:[-5,2,9],L:[8,1,-5]},{H:[3,-1,0],y:[.4,.14,0],c:[.5,.2,0],R:[11,5,2],L:[-1,-3,-8],A:[-4,0,3,.3],B:[5,0,-3,0]}]],
  ma:{a2:(k,S,w,I,m,t)=>plus(mi(S.von||I,m({H:[0,2.4,0],c:[0,-.24,0],n:[0,-.45,0],R:[3,12,9],L:[3,12,-9],s:[1.05,0,0]}),auf(z01(k/14))),{H:[0,.8*sin(k*.14),0],R:[.6*sin(k*.2),.6*sin(k*.3),0],L:[-.6*sin(k*.2),.6*sin(k*.3+1),0]})}});
 FIG.glutpriester=C=>{const P=C.P;
  for(const f of[FTR,FTL]){an(f);dreh([[-1.6,2.6,1.6,1.2],[.6,1.4,1.2,.4]],{c:P.haut2,n:6})}
  robe(P,11.4,4,6.8,P.m,P.a,.8);an(HIP,1);dreh([[-.4,4.6,4.8],[1.4,4.4,4.6]],{c:P.a,n:9,auf:1});
  an(TAB,.1);for(const s of SEI)dreh([[-11,.3,1.5,.2,s*2.4],[.4,.4,1.4,0,s*2]],{c:P.stoff,n:5,e:.5});for(const s of SEI){an(TAB,1);dreh([[-11.4,.5,1.7,.3,s*2.4],[-10,.5,1.6,.3,s*2.4]],{c:P.a,n:5,e:.5})}
  an(CH);dreh([[-1,3.8,4.4],[5,4.3,5.2],[9,4,5.6],[11,2.4,3]],{c:P.m,n:9,sh:[.9,1.08]});for(const s of SEI){an(CH,.1);rohr([[4.2,-.4,s*2.2],[4.9,5,s*2.8],[3.4,10,s*3.2],[-1.4,11,s*3]],1.15,P.stoff,4)}an(CH,2);kug(5,5.4,0,.8,1.3,1.3,leucht(P.g),{n:7,m:4});an(CH,1);dreh([[9.4,5,7.2],[10.8,4.2,6],[11.6,2.6,3]],{c:P.a,n:9});
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a);dreh([[-.6,1.9],[6.4,1.8]],{c:P.m,n:6});an(f);dreh([[-.4,1.8],[5,3.5]],{c:P.m,n:7,auf:1});an(f,1);dreh([[4.4,3.4],[5.7,3.7]],{c:P.a,n:7,auf:1});an(f);dreh([[2,1.1],[6.6,1]],{c:P.haut2,n:5});an(h);kug(0,0,0,1.5,1.5,1.5,P.haut,{n:6,m:4})}
  // Kopf: verhuelltes Gesicht, Augen aus kalter Glut, hohe gespaltene Muetze
  an(HD);kug(0,4,0,4.4,4.8,4.3,P.haut,{n:9,m:6});dreh([[-2.6,3,2.8,2],[1,3.6,4.2,1.6],[3.2,3.2,4.4,1.7]],{c:P.stoff,n:8});for(const s of SEI){an(HD);kug(3.8,5,s*1.8,.9,1.1,1.1,'#24141c',{n:6,m:3});an(HD,2);kug(4.5,5,s*1.8,.4,.7,.7,leucht(P.g),{n:6,m:3})}
  an(HD,1);dreh([[6.6,4.7,4.7],[8.6,4.9,4.9]],{c:P.a,n:9,auf:1});an(HD,.1);dreh([[8,4.5,4.6],[14,3.6,5.4],[19,1.4,3],[22,.2,.2]],{c:P.m,n:8});an(HD,.1);rohr([[4.6,8.8,0],[3.7,14,0],[1.4,20,0]],[1.1,1,.3],P.stoff,4);an(HD,2);kug(4.6,12.4,0,.7,1.8,1.2,leucht(P.g),{n:6,m:4});
  // Strahlenkranz in der Scheibe quer zur Blickrichtung
  {const L=[],R=8.6;for(let i=0;i<=16;i++){const w=i/16*TAU;L.push([0,cos(w)*R,sin(w)*R])}an(ZUS+4,1);rohr(L,.6,P.a,4);for(let i=0;i<8;i++){const w=i/8*TAU,l=i%2?3:5;an(ZUS+4,2);rohr([[0,cos(w)*(R+.8),sin(w)*(R+.8)],[0,cos(w)*(R+l),sin(w)*(R+l)]],[1.1,.05],leucht(P.g),4)}}
  // Kette, Fass, zwei Flammen
  for(let i=0;i<4;i++){an(ZUS,1);const L=[];for(let j=0;j<=5;j++){const w=j/5*TAU,u=cos(w)*.7,v=1.2+i*2.1+sin(w)*1.3;L.push(i%2?[u,v,0]:[0,v,u])}rohr(L,.28,P.a,3)}
  an(ZUS+1,1);dreh([[-3,.4],[-2.2,2],[0,2.7],[1.6,2.1]],{c:P.a,n:8});for(let i=0;i<4;i++){const w=i/4*TAU;rohr([[cos(w)*2.1,1.4,sin(w)*2.1],[0,4.4,0]],[.4,.4],P.a,3)}flamme(ZUS+2,5.4,1.7,P);flamme(ZUS+3,7,2,P)};

 // ============================================================ OBSIDIANRITTER (Elite, Schildwache): geschliffenes Vulkanglas in Violett mit hellen Kanten, Glutkern in der Brust, Schild und Klinge aus einem Splitter. Haltungen wie der Muschelritter
 D.obsidian=Object.assign({},D.mritter,{hh:15.4,ha:13.6,takt:1.8,zusatz(x){lo(x,ZUS,add(x.ko,ap(x.Mk,[-2,12,0])),aus(x)*(x.art==='a3'?.5:1),0,-.5)}});BEW.obsidian=BEW.mritter;
 const splitter=(b,A,E,r,c,g=.9,n=4)=>{const M=mi(A,E,.3);an(b,g);rohr([A,M,E],[r*.55,r,.05],c,n)};
 FIG.obsidian=C=>{const P=C.P,pl=P.m,dk=P.m2,ka=P.a;
  an(HIP,.8);dreh([[-6,6,7],[-1,5.6,6.8],[2.6,4.8,5.8]],{c:dk,n:6});for(let i=0;i<7;i++){const w=(i-3)*.72;splitter(HIP,[cos(w)*5.2,1,sin(w)*6.2],[cos(w)*7.4,-9,sin(w)*8.6],2.4,i%2?pl:P.haut2)}an(HIP,1);dreh([[.4,6,7],[2.2,5.8,6.8]],{c:ka,n:6,auf:1});
  an(TAB);dreh([[-9,.3,2.4],[-6,.4,3.8],[.6,.4,3.4]],{c:P.stoff,n:5,e:.5});
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,.8);dreh([[-1,3.6],[8,2.8]],{c:dk,n:5});splitter(s,[2.2,3,0],[4.4,-4,0],2.2,ka);an(s,.9);dreh([[0,2.7],[3,3.5],[8.4,2.4]],{c:pl,n:5});an(f,.9);dreh([[-2.6,5.2,3,2],[-1,4.6,2.8,1.8],[1,2.6,2.6,.4]],{c:dk,n:5})}
  an(CH,.9);dreh([[-1,4.6,5.8],[4,6,7.4],[9,6.8,9],[13,3.8,5]],{c:pl,n:6,sh:[.75,1.2]});an(CH,1);rohr([[5.4,-.4,0],[7.4,5,0],[7,10,0],[4.4,13,0]],[.6,1,1,.4],ka,4);for(const s of SEI)rohr([[7.2,8.6,s*.6],[6,10.6,s*4.4],[3,12.4,s*7.4]],[.8,.8,.3],ka,4);
  an(CH,2);kug(7.6,5.4,0,.9,2.6,1.9,leucht(P.g2),{n:6,m:4});for(const s of SEI)riss(CH,[[7.2,4.6,s*1.4],[5.8,3,s*4.2],[5,4.6,s*6]],P.g,.5);
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.8);dreh([[-.6,2.9],[8,2.3]],{c:dk,n:5});an(f,.9);dreh([[0,2.5],[4.4,3.5],[8.2,2.5]],{c:pl,n:5});splitter(f,[-1.6,2,s*1.6],[-4.6,-3.4,s*3.6],1.5,ka);an(h,.6);kug(0,0,0,2.8,2.6,2.8,dk,{n:6,m:4});
   an(a,.9);kug(0,.4,s*.6,4.6,3.8,4.6,pl,{n:6,m:4});for(const[x,y,z,l]of[[0,-3,3.4,8.4],[-3,-2.4,2,6.4],[2.6,-2,2.6,5.4]])splitter(a,[x*.5,-1,s*z*.5],[x*1.8,y-l*.75,s*(z+l*.6)],2,l>8?ka:P.haut)}
  // Helm: scharfer Grat, Sehschlitz aus Glut, Krone aus Splittern, dahinter eine Flamme
  an(HD,.9);dreh([[-1.6,4.4,4.4],[2.6,6.4,5.6],[8,6.4,5.6],[12,4,3.8],[14.4,.6,.6]],{c:pl,n:6});an(HD);kug(5,6.6,0,1.9,1.2,4.4,'#120a20',{n:7,m:3});an(HD,2);for(const s of SEI)rohr([[6.9,6.3,s*.8],[5.8,7.2,s*3.8]],[.95,.3],leucht(P.g2),4);an(HD,1);rohr([[6.6,-1,0],[7.6,4,0],[7,9,0],[2,14.8,0]],[.4,1,1,.3],ka,4);
  for(let i=0;i<5;i++){const w=(i-2)*.62;splitter(HD,[-cos(w)*2+1,10.6,sin(w)*4.4],[-cos(w)*5,20-abs(i-2)*2.6,sin(w)*9],1.8,i%2?P.haut:ka)}flamme(ZUS,8.4,2.4,P,{nei:2});
  // Klinge: gezackter Splitter mit Glutader
  an(WPN);dreh([[-8,1],[4,1]],{c:'#3a2a40',n:6});an(WPN,1);dreh([[-9.6,.3],[-8.4,1.7],[-7,.9]],{c:ka,n:5});rohr([[-5.6,5.6,0],[0,4,0],[5.6,5.6,0]],[.3,1.4,.3],ka,4);an(WPN,.95);dreh([[4,2.6,.9],[14,3.8,1.1],[17,3,1,.6],[19,4,1.1,.6],[32,3,.9],[44,.1,.1,-.8]],{c:pl,n:4});an(WPN,1);rohr([[-3,6,0],[-3.9,14,0],[-3.5,19,0],[-3,32,0],[-.8,43,0]],[.3,.55,.5,.5,.1],ka,3);riss(WPN,[[.2,6,1.1],[-.2,16,1.3],[.4,26,1.1],[-.4,38,.6]],P.g,.5);riss(WPN,[[.2,6,-1.1],[-.2,16,-1.3],[.4,26,-1.1],[-.4,38,-.6]],P.g,.5);
  // Schild: hoher Turm aus fuenf Splittern
  for(const[x,y0,y1,r,c]of[[0,-17,17,5,pl],[-5,-13,12,4,P.haut2],[5,-13,12,4,P.haut2],[-8.6,-7,7,2.8,pl],[8.6,-7,7,2.8,pl]]){an(SHD,.9);dreh([[y0,.2,.2,x*.5],[y0*.4,r,1.7,x],[y1*.5,r*1.05,1.9,x],[y1,.2,.2,x*1.25]],{c,n:4})}
  an(SHD,1);rohr([[0,-15,1.4],[0,-5,2.4],[0,8,2.5],[0,16,.8]],[.3,.8,.8,.2],ka,4);an(SHD,2);kug(0,1,2.6,2.4,3,1.2,leucht(P.g),{n:6,m:4});for(const s of SEI)riss(SHD,[[s*2,2,2.4],[s*5,5,2.2],[s*8,3.6,1.8]],P.g,.5)};

 // ============================================================ GLUTHENKER (Elite, Axtwirbel): massiger Leib, Kapuze mit Eisenmaske, Doppelaxt mit gluehenden Schneiden, beide Haende am Schaft
 D.henker={hh:15,ta:2.2,ha:13.6,kh:13,sh:[10.6,9.4],bm:6.6,oa:8.2,ua:8.6,hw:4,os:7.4,us:7.6,kn:2.4,ro:5,kl:26,zwei:-9,takt:1.8,kk:1,zier:false,fx:false,art,
  zusatz(x){const a=x.art,g=aus(x)*(a==='sturm'?1.7:a==='anlauf'?1.2:a==='a3'?.4:.8);for(let i=0;i<2;i++)lo(x,ZUS+i,add(x.wr,add(mul(x.Yw,26),mul(x.Xw,i?-8.4:8.4))),g,i*2)}};
 leute('henker',{b:5.6,g:7.4,hs:4.4,tief:54,t:.05,I:{H:[0,-1.2,0],y:[-.34,.08,0],c:[-.16,.12,0],n:[.3,-.06,0],R:[7,-5,6],L:[4,-8,-6],W:[-.34,.9,.26],E:[.3,0,1],A:[-4.4,0,5.6,0],B:[4.8,0,-5.4,0]},
  hieb:[[{H:[-3,1,0],y:[-.4,-.16,0],c:[-.4,-.34,0],R:[-2,12,4],L:[0,8,-4],W:[-.7,.7,.1],s:[1.05,0,0]},{H:[6,-4,0],y:[.2,.4,0],c:[.2,.5,0],n:[-.1,-.4,0],R:[13,-6,1],L:[6,-7,-2],W:[.92,-.38,0],E:[.38,.92,0],A:[-7,0,5.6,.4],B:[8,0,-5.6,0],s:[.93,0,0]}],
   [{H:[-2,-1.4,0],y:[-.8,.06,0],c:[-.7,.06,0],R:[-3,0,11],L:[4,-3,3],W:[-.5,.2,.84],E:[.86,0,.5]},{H:[5,-2.4,0],y:[.6,.2,0],c:[.6,.2,0],R:[11,-1,-3],L:[7,-3,-6],W:[.7,.05,-.72],E:[.7,0,.7],A:[-6,0,5.6,.4],B:[7,0,-5.6,0]}]],
  ma:{anlauf:(k,S,w,I,m)=>plus(mi(S.von||I,m({H:[-1,-4,0],y:[-1.1,.1,0],c:[-.8,.14,0],n:[1.2,-.1,0],R:[-3,-1,12],L:[3,-4,5],W:[-.62,.06,.78],E:[.78,0,.62],A:[-6,0,6.6,.2],B:[6,0,-6.4,0],s:[.94,0,0]}),auf(z01(k/16))),{H:[.3*sin(k*1.4),.2*sin(k*.9),0]}),
   // Wirbel: der ganze Leib dreht, Axt flach ausgestreckt
   sturm:(k,S,w,I,m)=>{const g=k*.44,y=((g+PI)%TAU)-PI,u=z01(k/6);return plus(m({H:[0,-3+.7*sin(k*.88),0],y:[y,.06,.05*sin(k*.44)],c:[.2,.1,0],n:[0,0,0],R:[9,-3,7],L:[8,-4,-1],W:[.55,-.02,.84],E:[.84,0,-.55],A:[4*cos(g),Math.max(0,sin(g))*2.4,6*sin(g+1),0],B:[-4*cos(g),Math.max(0,-sin(g))*2.4,-6*sin(g+1),0],s:[.98-.02*u,0,0]}),{})},
   a3:(k,S,w,I,m,t)=>plus(m({H:[-1,-4.6,0],y:[.1,.34,0],c:[.1,.34,0],n:[0,.3,0],R:[8,-7,3],L:[3,-4,-6],W:[.1,-1,.05],E:[1,0,0],A:[-6,0,6.4,.4],B:[6,0,-6,0]}),{H:[.8*sin(t*.11),0,1.2*cos(t*.11)],y:[0,.06*sin(t*.11),.1*cos(t*.11)],n:[.3*sin(t*.11),0,.3*cos(t*.11)]})},
  K2:{R:[-2,-2,15],L:[0,1,-14],W:[.1,.1,1]}});
 FIG.henker=C=>{const P=C.P;
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-1,3.8,4],[7.4,3]],{c:P.stoff,n:8,sh:[1.1,.8]});an(s,.9);dreh([[-.4,2.9],[2.6,3.5],[7.6,2.6]],{c:P.m2,n:8});kug(1.6,.6,0,2.4,2.4,2.4,P.m,{n:7,m:4});an(f,.6);dreh([[-2.4,4.8,3,2],[-.8,4.6,3,1.9],[1,2.8,2.7,.5]],{c:P.haut2,n:8})}
  an(HIP,.1);dreh([[-5,6,6.8],[0,5.6,6.6],[2.4,5.4,6.2]],{c:P.stoff,n:9});an(HIP,.9);dreh([[-.6,6.1,7],[2,6,6.9]],{c:P.haut2,n:9,auf:1});an(HIP,1);kug(6.2,.7,0,1.1,2,2.4,P.a,{n:8,m:4});for(const z of[-4.4,4.4]){an(HIP);rohr([[5,-.4,z],[5.6,-4,z*1.05]],.5,P.a,3);kug(5.8,-5.4,z*1.08,1.6,1.9,1.6,'#f2e8d2',{n:7,m:4});kug(7,-5.2,z*1.08+.6,.4,.5,.4,'#241420',{n:4,m:3});kug(7,-5.2,z*1.08-.6,.4,.5,.4,'#241420',{n:4,m:3})}   // zwei kleine Schaedel am Guertel
  an(TAB);dreh([[-11,.3,3],[-7,.4,4.6],[.6,.4,4]],{c:P.haut2,n:6,e:.5});riss(TAB,[[.7,-2,-1.4],[.7,-5,1],[.7,-8,-.6]],P.g,.5);
  // Rumpf bloss, Glutnarben, breiter Schulterriemen
  an(CH,.1);dreh([[-1,5.2,6],[3,6.6,7.4],[8,7.2,9],[11.4,5.6,7.4],[13.4,3.4,4.4]],{c:P.haut,n:11,sh:[.85,1.12]});for(const s of SEI){kug(4.6,8.8,s*3.6,2.8,2.4,3.6,P.haut,{n:8,m:4});riss(CH,[[7.2,9.6,s*2],[7,7.4,s*4.4],[5.6,5.4,s*6]],P.g,.5)}riss(CH,[[6.6,4.6,-1],[7,2.6,.8],[6,.2,-.6]],P.g,.5);an(CH,.9);rohr([[3.6,13,-6],[8,7.6,-.6],[5.4,.6,5.8]],1.3,P.haut2,5);an(CH,1);kug(8.2,7.4,-.4,1,1.9,1.9,P.a,{n:7,m:4});
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.1);dreh([[-1,3.2],[3,3.6],[8.2,2.5]],{c:P.haut,n:8});an(f,.9);dreh([[1,2.7],[5,3.4],[8,2.7]],{c:P.m2,n:8});an(f,.1);dreh([[-.4,2.6],[2,2.7]],{c:P.haut,n:7});an(h,.1);kug(0,0,0,2.7,2.5,2.7,P.haut2,{n:7,m:4});
   if(s>0){an(a,.95);kug(0,.2,s*.8,4.9,4.2,5,P.m,{n:8,m:5});for(const[x,l]of[[-2,6],[1.6,7.4],[3.6,4.6]])dorn(a,[x,-2,s*2.6],[x*1.6,-2-l*.5,s*(3+l)],1.3,P.a,.9,5)}else{an(a,.9);kug(0,.6,s*.6,4.1,3.2,4.2,P.haut2,{n:7,m:4})}}
  // Kapuze spitz, Maske aus hellem Stahl mit zwei Schlitzen und Atemloechern
  an(HD,.05);dreh([[-3.6,6.8,8],[0,6.6,7],[5,6.4,6.2],[9,5,4.8,-.6],[11.4,2.8,2.6,-2.4],[11.6,.1,.1,-7.4]],{c:P.haut2,n:10,sh:[.8,1.15]});for(const s of SEI){an(HD,.6);rohr([[0,7.6,s*5],[.4,9.6,s*9],[3.4,13.4,s*10.6]],[2,1.7,.05],P.a,5)};an(HD,.95);dreh([[-3.4,1.6,1.8,5],[1,3,4.5,4.4],[6,2.8,5,3.9],[9.4,1.2,3.4,3]],{c:P.m,n:8});
  for(const s of SEI){an(HD);rohr([[7,4.4,s*.9],[5.9,5.8,s*3.9]],[1.25,.9],'#180c16',4);an(HD,2);rohr([[7.8,4.6,s*1.1],[6.8,5.6,s*3.4]],[.6,.35],leucht(P.g2),4)}an(HD,1);rohr([[6.6,8.8,0],[8,4.6,0],[7.6,1,0],[6.2,-3,0]],[.5,.8,.7,.3],P.a,4);an(HD);for(const s of SEI)for(let i=0;i<2;i++)kug(7.3,1.6-i*1.7,s*1.7,.35,.5,.5,'#180c16',{n:4,m:3});
  an(CH,.05);dreh([[11,6.4,8.4],[13.4,5,6.4],[14.8,4,4.6]],{c:P.stoff,n:10});
  // Axt
  an(WPN);dreh([[-15,1.1],[31,1.1]],{c:'#6a4636',n:6});an(WPN,1);dreh([[-16.6,.3],[-15,1.9],[-13.4,1.1]],{c:P.m2,n:6});for(const y of[-4,2,8])dreh([[y,1.4],[y+1.6,1.4]],{c:P.m2,n:6,auf:1});an(WPN,.95);dreh([[20,1.8],[24,2.6],[30,2.4],[33,1.6],[38,.1]],{c:P.m2,n:6});
  for(const s of SEI){an(WPN,.95);const K=[];for(let i=0;i<=6;i++){const u=i/6*2-1;K.push([s*(12.6-u*u*2.4),26+u*12.6,0])}
   dreh([-1,-.72,-.4,0,.4,.72,1].map(u=>{const v=abs(u),au=12.6-v*v*2.4,ne=1+v*v*8.6;return[26+u*12.4,Math.max(.2,(au-ne)/2),v>.95?.2:1.25-v*.4,s*(au+ne)/2]}),{c:P.m,n:4,sh:[.85,1.1]});an(WPN,2);rohr(K,[.25,.8,.95,1,.95,.8,.25],leucht(P.g),4);riss(WPN,[[s*3,26,1.1],[s*6,28,1.1],[s*9,25.4,.8]],P.g,.4);riss(WPN,[[s*3,26,-1.1],[s*6,28,-1.1],[s*9,25.4,-.8]],P.g,.4)}
  an(WPN,2);kug(0,26,0,1.4,2.4,2.9,leucht(P.g2),{n:7,m:4});flamme(ZUS,7,2,P,{klein:1});flamme(ZUS+1,7,2,P,{klein:1})};

 // ============================================================ VULKANTITAN (Boss): wandelnder Berg, Vulkan auf dem Ruecken, Lavastroeme, Kieferplatte. Drei Bruchstufen (br) und Wut (wu): mehr und hellere Risse, Platten fehlen
 // ZUS 0 Kraterflamme, 1 Unterkiefer, 2 Glut im Maul, 3..5 schwebende Brocken um den Krater, 6 7 Flammen auf den Schultern
 D.titan={hh:12,ta:2,ha:15,kh:20,sh:[11.6,13.4],bm:7,oa:10.4,ua:11.4,hw:6,os:6,us:6,kn:2.6,ro:5,kl:4,takt:1.5,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz}=x,k=p.at|0,g=aus(x),wu=p.wut?1:0,r=a==='wut'?z01((k-6)/10)*(1-z01((k-42)/8)):0,f3=a==='a3'?(k<44?z01(k/40)*.5:k<96?1:1-z01((k-96)/8)):0,f2=a==='a2'?(k<44?.6+.9*k/44:k<70?2.1:1):1;
   const kr=add(x.cb,ap(x.Mc,[-9.6,24.6,0]));lo(x,ZUS,kr,g*f2*(1+wu*.35+r*.6),0,-.1);
   const mu=.12+.06*sin(tk*.06)+r*.9+f3*.95+(a==='ko'?.5:0)+(a==='a1'||a==='a4'?.35:0);setz(ZUS+1,mm(x.Mk,rot(0,mu*.6,0)),add(x.ko,ap(x.Mk,[0,1.6,0])));setz(ZUS+2,gross(x.Mk,.5+f3*.9+r*.7+.05*sin(tk*.5)),add(x.ko,ap(x.Mk,[4.6,1.4,0])));
   for(let i=0;i<3;i++){const w=tk*(.022+wu*.015)+i*2.094,R=rot(w*1.7,w,0),h=add(kr,[cos(w)*(9+f2),1.6+1.5*sin(tk*.05+i*2)+f2*1.4,sin(w)*(9+f2)]);setz(ZUS+3+i,gross(R,Math.max(.03,g)),h)}
   for(const[i,s]of[[6,1],[7,-1]])lo(x,ZUS+i,add(x.cb,ap(x.Mc,[-1,16.4,s*13.6])),g*(wu?1.25:.02),i,-.2)}};
 leute('titan',{b:7.4,g:7,hs:4.6,tief:52,t:.035,wank:1.3,I:{H:[0,-1,0],y:[0,.1,0],c:[0,.22,0],n:[0,-.2,0],R:[6,-14,14],L:[6,-14,-14],A:[-3,0,7.4,0],B:[3,0,-7.4,0]},hieb:[[FAUST,WUCHT]],
  TR:{H:[-1.6,-.6,0],c:[.1,.02,.06]},E0:{H:[0,-4,0],c:[0,.7,0],n:[0,.5,0],R:[10,-10,8],L:[10,-10,-8]},SI:{H:[0,2,0],c:[0,-.3,0],n:[0,-.5,0],R:[0,4,19],L:[0,4,-19],s:[1.05,0,0]},
  K1:{H:[-2,1,0],c:[0,-.3,.1],n:[0,-.5,.2],R:[0,8,17],L:[-2,2,-17],A:[-3,0,8,0],B:[4,0,-8,0],s:[1.05,0,0]},K2:{H:[3,-6.4,0],y:[0,.3,.06],c:[0,.7,.1],n:[0,.5,.2],R:[13,-11,8],L:[11,-12,-10],A:[-6,0,8,.4],B:[2,0,-8,0],s:[.82,0,0]},
  ma:{
   // Lavaspalten: rechte Faust weit hoch, dann in den Boden
   a1:(k,S,w,I,m)=>spur([[0,S.von||I],[18,m({H:[-3,1.6,0],y:[-.5,-.14,0],c:[-.5,-.34,0],n:[.6,-.1,0],R:[-2,17,9],L:[11,-6,-9],s:[1.05,0,0]}),auf],[34,m({H:[-4,2.2,0],y:[-.6,-.18,0],c:[-.55,-.4,0],n:[.7,-.1,0],R:[-4,18,8],L:[11,-4,-9],s:[1.07,0,0]})],[40,m({H:[7,-5.4,0],y:[.4,.42,0],c:[.3,.6,0],n:[-.2,-.5,0],R:[17,-14,3],L:[-3,-9,-14],A:[-7,0,7.6,.4],B:[7,0,-7.6,0],s:[.88,0,0]}),ab],[52,m({H:[7,-5.2,0],y:[.4,.4,0],c:[.3,.58,0],n:[-.2,-.5,0],R:[17,-14,3],L:[-3,-9,-14],A:[-7,0,7.6,.4],B:[7,0,-7.6,0],s:[.9,0,0]})],[64,I]],k),
   // Kometen: beugt sich vor, der Vulkan zeigt nach oben und bricht aus
   a2:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[24,m({H:[-1,-4.6,0],y:[0,.26,0],c:[0,.5,0],n:[0,-.6,0],R:[11,-13,12],L:[11,-13,-12],s:[.9,0,0]}),auf],[44,m({H:[-1,-5.4,0],y:[0,.3,0],c:[0,.6,0],n:[0,-.6,0],R:[12,-13,12],L:[12,-13,-12],s:[.86,0,0]})],[48,m({H:[0,-2,0],y:[0,.3,0],c:[0,.44,0],n:[0,-.6,0],R:[11,-14,13],L:[11,-14,-13],s:[1.08,0,0]}),ab],[70,m({H:[0,-3,0],y:[0,.28,0],c:[0,.5,0],n:[0,-.6,0],R:[11,-13,13],L:[11,-13,-13]})],[80,I]],k),{H:[k>20&&k<72?.35*sin(k*1.9):0,0,k>20&&k<72?.35*sin(k*2.3):0]}),
   // Feuerschneise: holt tief Luft, dann Feuer aus dem Maul, Kopf schwenkt mit
   a3:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[34,m({H:[-4,1,0],y:[0,-.2,0],c:[0,-.4,0],n:[0,-.3,0],R:[0,-6,17],L:[0,-6,-17],s:[1.08,0,0]}),auf],[45,m({H:[5,-3,0],y:[0,.3,0],c:[0,.42,0],n:[0,-.34,0],R:[-2,-10,17],L:[-2,-10,-17],A:[-6,0,7.6,.3],B:[6,0,-7.6,0]}),ab],[96,m({H:[5,-3,0],y:[0,.3,0],c:[0,.42,0],n:[0,-.34,0],R:[-2,-10,17],L:[-2,-10,-17],A:[-6,0,7.6,.3],B:[6,0,-7.6,0]})],[104,I]],k),{H:[k>44&&k<96?.4*sin(k*1.7):0,0,0],n:[0,k>44&&k<96?.04*sin(k*1.3):0,0]}),
   // Stampfer: beide Faeuste ueber den Kopf
   a4:(k,S,w,I,m)=>spur([[0,S.von||I],[16,m({H:[-3,1,0],c:[0,-.3,0],R:[2,14,10],L:[2,14,-10],s:[1.05,0,0]}),auf],[31,m({H:[-4,3,0],y:[0,-.14,0],c:[0,-.46,0],n:[0,-.1,0],R:[-3,18,7],L:[-3,18,-7],A:[-3,1.6,7.4,.2],B:[3,1.6,-7.4,0],s:[1.1,0,1]})],[36,m({H:[5,-6,0],y:[0,.44,0],c:[0,.62,0],n:[0,-.6,0],R:[15,-15,6],L:[15,-15,-6],A:[-7,0,8,.3],B:[-2,0,-8,.2],s:[.84,0,0]}),ab],[47,m({H:[5,-5.6,0],y:[0,.42,0],c:[0,.6,0],n:[0,-.6,0],R:[15,-15,6],L:[15,-15,-6],A:[-7,0,8,.3],B:[-2,0,-8,.2],s:[.87,0,0]})],[58,I]],k),
   // Wut: richtet sich auf, trommelt sich auf die Brust und bruellt
   wut:(k,S,w,I,m)=>{const z=auf(z01(k/10)),f=k>8&&k<44?1:0,u=sin(k*.8);return plus(mi(S.von||I,m({H:[0,3,0],y:[0,-.1,0],c:[0,-.36,0],n:[0,-.35,0],R:[9,-2,10],L:[9,-2,-10],s:[1.08,0,0]}),z),{R:[f*u*4.4,f*u*2,-f*(1-u)*2],L:[-f*u*4.4,-f*u*2,f*(1+u)*2],c:[.08*u*f,0,0]})}}});
 FIG.titan=C=>{const P=C.P,br=C.br|0,wu=C.wu,G=wu?P.g2:P.g;
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,2);dreh([[-.4,3],[6,2.8]],{c:leucht(G),n:7});fels(t,0,2.4,0,4.9,3.7,4.9,P.haut2,.2,8,4);an(s,.2);dreh([[.6,4],[3,5],[6.4,4.6]],{c:P.m,n:8,sh:[.85,1.15]});riss(s,[[4.2,1,1],[5.2,3.4,-.6],[4.7,6,.8]],G,.5);an(f,.2);dreh([[-2.6,6,5,1.4],[-.4,5.6,4.6,1.2],[1.4,3.4,3.4,.2]],{c:P.haut2,n:8});for(const z of[-2.6,0,2.6])fels(f,6.4,-1.4,z,1.8,1.3,1.35,P.a,.4,5,3)}
  an(HIP,2);kug(0,1,0,6.6,4,7.2,leucht(G),{n:9,m:4});fels(HIP,0,-1.4,0,7.4,3.6,8.2,P.haut2,.2,9,5);
  // Rumpf: Glutkern in Schale aus Platten. Je Bruchstufe fehlen Platten
  an(CH,2);dreh([[-1,6.4,7.4],[5,8.6,10.6],[11,9,11.8],[15,5.6,7]],{c:leucht(G),n:11});
  const PL=[[5.4,11,5.4,4.8,4.4,5.2,P.haut,0],[5.4,11,-5.4,4.8,4.4,5.2,P.haut,2],[6.2,4.4,3.4,4,3.5,3.9,P.m,1],[6.2,4.4,-3.4,4,3.5,3.9,P.m,0],[-5.4,8,0,6,7.6,10.6,P.haut2,0],[.4,8,9.6,5.4,5.2,3.4,P.m,0],[.4,8,-9.6,5.4,5.2,3.4,P.m,0],[-3,1,0,6.4,3.4,8.4,P.m,0],[3,.4,6.2,4.4,2.6,3,P.haut2,2],[3,.4,-6.2,4.4,2.6,3,P.haut2,0]];
  for(const[x,y,z,a,h,t,c,b]of PL)if(!b||br<b)fels(CH,x,y,z,a,h,t,c,.25,8,5);
  an(CH,2);kug(9.6,7.6,0,1.6,2.6,2.6,leucht(P.g2),{n:8,m:5});if(br>=1){riss(CH,[[9.8,12,4],[10.2,10,7],[8.4,7.4,8.6]],G,.6);riss(CH,[[10,14,-3],[10.6,11,-5.4],[9.6,8.4,-7]],G,.6)}if(br>=2)for(const s of SEI)riss(CH,[[4,14,s*8],[4.6,10,s*12],[1,6,s*13]],G,.7);
  // Vulkan auf dem Ruecken: Kegel aus Gestein, Krater, Lavastroeme
  orte([-8,9,0],rot(0,-.16,0),()=>{an(CH,.2);dreh([[-6,10,11.4],[1,9,10],[8,6.4,7],[14,4.6,5],[16.4,4.4,4.6]],{c:P.haut2,n:12,sh:[.8,1.25]});an(CH,2);dreh([[14.6,3.4],[16,3.7],[16.2,.1]],{c:leucht(P.g2),n:9});
   for(let i=0;i<8;i++){const w=i/8*TAU;fels(CH,cos(w)*4.4,16.4+(i%2)*.9,sin(w)*4.6,1.7,1.7+(i%3)*.5,1.7,i%2?P.a:P.m,.3,5,3)}
   for(const[w,l,q]of[[0.2,16,1.2],[1.5,14,1],[-1.4,14,1],[2.7,17,1.2],[-2.6,15,1]]){const L=[];for(let i=0;i<=4;i++){const u=i/4,y=16.6-u*l,r=(y>14?4.7:y>8?mix(6.6,4.7,(y-8)/6):y>1?mix(9.3,6.6,(y-1)/7):9.6)+.2,v=w+.12*sin(i*2.2);L.push([cos(v)*r,y,sin(v)*r*1.08])}an(CH,2);rohr(L,[q*.7,q,q*.8,q*1.1,q*.5],leucht(G),4)}
   for(const[y,z,h]of[[3,8.6,7],[3,-8.6,7],[8,6.4,5],[8,-6.4,5]])dorn(CH,[-3,y,z],[-8,y+h,z*1.5],2.6,P.a,.4,5)});
  for(const s of SEI){fels(CH,-.6,14.4,s*12.6,6.2,4.8,5.4,P.haut,.3,8,5);riss(CH,[[4.6,16,s*10.6],[5.4,14,s*13],[4,11.6,s*15.4]],G,.6);for(const[x,z,h]of[[-3,12,8.4],[2,14.4,6.4],[-4.6,16,5.6]])if(!(br>=2&&s>0&&x===2))dorn(CH,[x,16.4,s*z],[x*1.6-1,16.4+h,s*(z+3.4)],2.6,P.a,.5,5)}
  steinarm(P,3.9,10.4,11.4);for(const[h]of[[HAR],[HAL]]){for(let i=-1;i<=1;i++)fels(h,4.8,-1.2,i*3.6,2.4,2.3,1.8,P.a,.4,6,3);riss(h,[[2,5.4,-3],[4.6,4.4,0],[2,5.4,3]],G,.6)}
  for(const[f,s]of[[FAR,1],[FAL,-1]])for(let i=0;i<2;i++)dorn(f,[-3.6,2.4+i*3.8,s*3],[-9,.4+i*3.8,s*6.4],2,P.a,.4,5);
  // Kopf: Schaedelplatte mit Hoernerkrone, tiefe Augen, Maul mit Steinzaehnen
  an(HD,2);kug(1.4,3.6,0,5,4.2,5.2,leucht(G),{n:8,m:5});fels(HD,.6,7.6,0,6.6,3.8,6.8,P.haut,.25,9,5);an(HD,.2);rohr([[5.4,7,-5.4],[7.8,5.9,-2],[8,6.6,0],[7.8,5.9,2],[5.4,7,5.4]],[1.3,1.8,1.5,1.8,1.3],P.haut2,5);
  for(const s of SEI){an(HD);kug(6,4.6,s*2.9,1.5,1.3,1.9,'#28101a',{n:7,m:4});an(HD,2);kug(7.3,4.5,s*2.8,.6,.95,1.4,leucht(P.g2),{n:7,m:4});if(!(br>=1&&s<0)){an(HD,.35);rohr([[0,9.6,s*4.8],[-1,14,s*9],[3,19,s*11],[8,20.4,s*9.6]],[2.4,2.1,1.4,.05],P.a,6)}else{an(HD,.35);rohr([[0,9.6,s*4.8],[-1,13,s*8]],[2.4,1.9],P.a,6);an(HD,2);kug(-1,13.2,s*8.2,1.4,.8,1.4,leucht(G),{n:6,m:3})}
   dorn(HD,[3,10.4,s*2],[2,16,s*3.4],1.7,P.a,.4,5)}for(let i=0;i<5;i++)dorn(HD,[7.4-abs(i-2)*.5,3.4,(i-2)*1.7],[7.6-abs(i-2)*.5,1,(i-2)*1.7],.8,P.a,.3,4);
  an(ZUS+1,.25);kug(2.4,-1.8,0,6,2.3,5.6,P.m,{n:9,m:4});for(let i=0;i<4;i++)dorn(ZUS+1,[6.8-abs(i-1.5)*.5,-.8,(i-1.5)*2.2],[7.4-abs(i-1.5)*.5,2.2,(i-1.5)*2.3],1,P.a,.3,4);for(const s of SEI)dorn(ZUS+1,[4,-2.4,s*4.6],[7.4,-4.4,s*6.4],1.4,P.a,.4,4);
  an(ZUS+2,2);kug(0,0,0,3,2.2,3.4,leucht(P.g2),{n:8,m:4});flamme(ZUS,13,4,P);for(let i=0;i<3;i++){fels(ZUS+3+i,0,0,0,2.4,1.9,2.1,P.m,.2,6,3);an(ZUS+3+i,2);kug(.6,-.5,.5,2,1.7,1.9,leucht(G),{n:5,m:3})}
  for(const i of[6,7])flamme(ZUS+i,8,2.4,P,{klein:1})};

 // ============================================================ ANMELDEN beim Knechte-Weg (H3D.ally), Felder wie in monster3d_b.js. Mini-Boss = groesserer Radius a.r, die Figur waechst mit
 const GR={glutling:.8,schlacker:.9,kettenhund:.88,schamane:.86,golem:1,blaeher:.86,lavawurm:.74,glutpriester:.8,obsidian:.74,henker:.76,titan:1.45},BALK={glutling:.5,schlacker:.82,kettenhund:.7,schamane:.98,golem:.88,blaeher:.62,lavawurm:.9,glutpriester:1.04,obsidian:.86,henker:.9,titan:1.05};let bk=0;
 const balken=()=>{if(!bk&&typeof MHB!=='undefined'){bk=1;Object.assign(MHB,BALK)}};
 const bruch=a=>a.boss&&a.maxhp>0?(a.hp/a.maxhp>.66?0:a.hp/a.maxhp>.33?1:2):0;
 const KN=kd=>{const ti=kd==='titan',F=a=>ti?farben(kd,0,bruch(a),a.wut?1:0):farben(kd,a.el),N={k:GR[kd],C:F,key:a=>F(a).key,
  h(a,h){balken();const ac=a.act,M=typeof MON!=='undefined'&&MON.W&&MON.W[a.art]||null,ws=M&&M.ws||16,tot=ac==='die'||ac==='rise'||ac==='hit',ma=tot?'':a.ma||'';h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';h.mv=ac==='attack'?{s:ws,a:3,r:M&&M.wr||14}:null;h.ma=ma;h.boss=a.boss?1:0;h.wut=a.wut|0;
   if(ti&&ma)h.act='light';N.k=GR[kd]*(!ti&&M&&a.r>M.r?Math.min(1.45,a.r/M.r):1)},
  al:a=>a.act!=='die'?1:a.boss?klemm((98-a.at)/30,0,1):klemm((30-a.at)/12,0,1),
  vor:V=>ti?[farben(kd,0,0,0)]:[0,1].map(el=>farben(kd,el))};return N};
 for(const kd of ARTEN){W.neu(kd);const N=H3D.NEU[kd];if(N){N.kn=KN(kd);const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}}   // mon3: auf NIEDRIG ohne Umriss (monster3d_a.js)
 return{farben,GR,PAL,ARTEN,bruch}})();
