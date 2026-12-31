// Fallen Thrones - SURVIVAL: Monster-Figuren der Welt TOTENWALD (zehn Arten). Nur Bild, nie Spielregel
// =====================================================================================
// Gebaut wie monster3d_magma.js im Baukasten helden3d_neu.js (H3N.W): Schluessel in D/BEW/FIG = a.kind, gezeichnet ueber H3D.ally (H3D.NEU[kind].kn).
// Der Boden der Karte ist dunkel, gruen und violett. Darum: mittelhelle Koerper (Knochen, fahle Haut, helle Rinde), Giftgruen und Violett nur in Augen, Flammen und Traenken.
// Haltungen (ma) und Zeiten: survival_totenwald.js. Was die Figur zeigt, steht im Monster-Objekt, darum sehen Gaeste dasselbe.
// Budget: jede Figur unter 5200 Dreiecken, Zombie und Irrlicht weit darunter, weil sie in Gruppen kommen.
const MON3T=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,GND,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG,mix}=W,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},leucht=c=>Q.hot(c,1.4),z01=v=>klemm(v,0,1);
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const seg=(setz,i,a,e,h=[0,0,1])=>{const Y=nrm(sub(e,a));let X=quer(h,Y);if(!(Math.hypot(...X)>.5))X=quer([1,0,.1],Y);setz(i,[X,Y,crs(X,Y)],a)};
 const gross=(R,f)=>R.map(v=>mul(v,f)),E3=()=>rot(0,0,0);
 const ARTEN=['twzombie','twspinne','twirrlicht','twhexe','twwolf','twheiler','twschuetze','twgraeber','twwaechter','twkopflos'];
 // ---------------------------------------------------------- FARBEN: haut Koerper, haut2 dunkler, bauch hell, m Panzer/Holz, m2 dunkel, a Zier, g Leuchten, g2 heller Kern, stoff, kalt Gegenfarbe
 const PAL={
  twzombie:{haut:'#aed094',haut2:'#6f9068',bauch:'#c9d8a8',m:'#8e8070',m2:'#584c5c',a:'#f0e8d0',g:'#c8ff5a',g2:'#f4ffc0',stoff:'#8ea2c8',kalt:'#e8e0cc'},
  twspinne:{haut:'#a47ee0',haut2:'#6a4eac',bauch:'#d0b0f4',m:'#8262c0',m2:'#4c3a78',a:'#d8c8f0',g:'#a4ff3c',g2:'#ecffb0',stoff:'#6a4eac',kalt:'#e6dcf6'},
  twirrlicht:{haut:'#ff7ac8',haut2:'#b83a8c',bauch:'#fff0fa',m:'#8a7a9c',m2:'#4c4060',a:'#e8dcc0',g:'#ff6ac0',g2:'#ffeaf6',stoff:'#a83a80',kalt:'#b4a0ff'},
  twhexe:{haut:'#a8c47a',haut2:'#6e8a50',bauch:'#d8e4b0',m:'#7e5ab2',m2:'#4a3672',a:'#f0a83c',g:'#9cff3c',g2:'#f0ffb8',stoff:'#7e5ab2',kalt:'#c8b0e8'},
  twwolf:{haut:'#a4a6c2',haut2:'#6c6e8e',bauch:'#c8c4d0',m:'#6e6e8c',m2:'#3a3a54',a:'#f2ead8',g:'#ffd23c',g2:'#fff4b0',stoff:'#7c3a4c',kalt:'#dcdcf0'},
  twheiler:{haut:'#a89a7c',haut2:'#6e6450',bauch:'#ecdfc0',m:'#5e8a5a',m2:'#36563c',a:'#e8c86a',g:'#ff8ad0',g2:'#ffe4f2',stoff:'#4e7a56',kalt:'#c86a8c'},
  twschuetze:{haut:'#eee4cc',haut2:'#b8a888',bauch:'#fff8e6',m:'#8c78a4',m2:'#584a70',a:'#c8a050',g:'#b06aff',g2:'#ecd4ff',stoff:'#8470b8',kalt:'#a8a0b8'},
  twgraeber:{haut:'#a4a890',haut2:'#6c6e60',bauch:'#d4d4bc',m:'#7a5c46',m2:'#46342e',a:'#d8dce8',g:'#ffb43c',g2:'#fff0b0',stoff:'#4c5a78',kalt:'#8a7a6a'},
  twwaechter:{haut:'#8fa070',haut2:'#566448',bauch:'#cdd0a0',m:'#768a5c',m2:'#46503c',a:'#d8c8b0',g:'#a8ff48',g2:'#f0ffb4',stoff:'#f08a34',kalt:'#e8503a'},
  twkopflos:{haut:'#8488b0',haut2:'#4c4e74',bauch:'#d8d8e8',m:'#6e719a',m2:'#3a3c5c',a:'#e0b85a',g:'#b45aff',g2:'#f0d8ff',stoff:'#8a3a7c',kalt:'#e4e8f6'}};
 const GOLD={haut:'#e6b032',haut2:'#7a4a18',bauch:'#ffe9a0',m:'#f4c430',m2:'#a8701e',stoff:'#a01828'};
 const gold=P=>{const R=Object.assign({},P);for(const[k,f]of[['haut',.6],['haut2',.55],['bauch',.5],['m',.85],['m2',.8],['stoff',.7]])R[k]=Q.mixh(P[k],GOLD[k],f);R.a='#ffe27a';return R};
 const CC=new Map();
 const farben=(kd,el)=>{const key=kd+(el?'+':'');let C=CC.get(key);if(C)return C;C={scale:1,el:!!el,P:el?gold(PAL[kd]):Object.assign({},PAL[kd]),key};CC.set(key,C);return C};
 const art=(p,a)=>p.steigt?'steigt':p.ma||a;
 // ---------------------------------------------------------- BAUTEILE (wie bei Magma)
 const flamme=(b,h,r,P,o={})=>{const n=o.n||6,e=o.nei||0,x=o.x||0,y=o.y||0,z=o.z||0;an(b,2);dreh([[y,r*.55,r*.55,x,z],[y+h*.22,r,r,x-e*.1,z],[y+h*.55,r*.62,r*.62,x-e*.4,z],[y+h,.05,.05,x-e,z]],{c:leucht(P.g),n});
  if(!o.klein)dreh([[y+h*.04,r*.34,r*.5,x+r*.5,z],[y+h*.24,r*.5,r*.62,x+r*.62-e*.1,z],[y+h*.66,.05,.05,x+r*.3-e*.4,z]],{c:leucht(P.g2),n:5})};
 const riss=(b,L,c,r=.42)=>{an(b,2);rohr(L,L.map((_,i)=>i&&i<L.length-1?r:r*.5),leucht(c),3)};
 const fels=(b,x,y,z,a,h,t,c,g=.15,n=6,m=4)=>{an(b,g);kug(x,y,z,a,h,t,c,{n,m})};
 const dorn=(b,A,E,r,c,g=.3,n=4)=>{an(b,g);rohr([A,E],[r,.05],c,n)};
 const fetz=(b,x,y,z,w,l,c)=>{an(b);dreh([[y-l,.12,w*.2,x+.3,z],[y-l*.5,.3,w*.9,x+.2,z],[y,.35,w,x,z]],{c,n:4,e:.5})};   // Stoffrest, haengt
 const lo=(x,i,o,g=1,ph=0,ne=0)=>{const t=x.tk,R=rot(0,klemm(-x.vf*.3,-.8,.8)+ne+.1*sin(t*.27+ph),klemm(-x.vs*.3,-.7,.7)+.09*sin(t*.21+ph*2)),f=g*(1+.08*sin(t*.41+ph));x.setz(i,[mul(R[0],f),mul(R[1],g*(1+.16*sin(t*.5+ph)+.08*sin(t*.93+ph))),mul(R[2],f)],o)};
 const aus=x=>x.art==='ko'?Math.max(.02,1-(x.tk-x.S.ko)/16):x.art==='steigt'?z01((x.p.at-14)/12)+.02:1;
 const bein2=(x,i,a,t,l1,l2,h)=>{let d=sub(t,a),l=Math.hypot(...d);const mx=(l1+l2)*.99;if(l>mx){d=mul(d,mx/l);l=mx}if(l<.5)l=.5;const u=mul(d,1/l),c=(l1*l1-l2*l2+l*l)/(2*l),k=Math.sqrt(Math.max(0,l1*l1-c*c)),e=add(a,add(mul(u,c),mul(quer(h,u),k)));seg(x.setz,i,a,e,h);seg(x.setz,i+1,e,add(a,d),h);return e};
 // ---------------------------------------------------------- MENSCHENGESTALT
 const G0={H:[0,-1,0],y:[-.2,.06,0],c:[-.1,.08,0],n:[.16,0,0],R:[4,-6,8],L:[4,-6,-8],W:[.3,.92,.2],E:[1,-.3,0],N:[1,0,0],A:[-3,0,4,0],B:[3,0,-4,0],s:[1,0,0]};
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 const leute=(kd,o)=>{const m=P=>flach(Object.assign({},G0,o.I,P)),I=m({}),b0=o.b,hiebe=o.hieb.map(L=>L.map(m)),wa=o.wank??1,at=o.atem??1,tief=o.tief||44,
   TR=m(Object.assign({H:[-2.6,-1.4,0],y:[.1,-.2,.08],c:[.24,-.28,.1],n:[.24,-.36,.1],A:[-5,0,b0,.2],B:[2,0,-b0,-.3]},o.TR)),
   K1=m(Object.assign({H:[-4,1.4,0],y:[.2,-.4,.12],c:[.1,-.4,.1],n:[0,-.5,.1],A:[4,3.4,b0,-.5],B:[6,4.4,-b0,-.6],s:[1.03,.4,3]},o.K1)),K2=m(Object.assign({H:[-2,-2.4,0],y:[.1,0,.05],c:[.1,-.1,.05],n:[.4,-.1,.1],A:[1,0,b0+1,-.3],B:[3,3,-b0-.5,-.5],s:[.92,1.5,4]},o.K2)),
   E0=m(Object.assign({H:[-1,-4,0],c:[.1,.55,0],n:[0,.5,0],s:[.96,0,0]},o.E0)),SI=m(Object.assign({H:[0,1,0],c:[0,-.24,0],n:[0,-.45,0],s:[1.05,0,0]},o.SI));
  BEW[kd]=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:16,a:3,r:14},e=q.s+q.a+q.r,b=sin(t*(o.t||.06)),f=S.ph*TAU,c=cos(f);
   if(a==='steigt'){const u=z01(k/24);return plus(spur([[0,E0],[14,E0],[24,SI,auf],[30,I]],k),{s:[0,0,-(1-auf(u))*tief],H:[0,0,.6*sin(k*1.25)*(1-u)]})}
   if(o.ma&&o.ma[a])return o.ma[a](k,S,w,I,m,t);
   if(a==='lauf')return plus(beine(o.L?m(o.L):I,S.ph,o.g||7,o.hs||4,b0,w),{H:[.8,(-.5+.8*cos(f*2))*wa,.5*sin(f)*wa],y:[-.11*c*wa,.05,.06*sin(f)*wa],c:[.13*c*wa,.05,-.05*sin(f)*wa],n:[0,-.05,o.schief?.12*sin(f):0],R:[-1.5*c*wa,.5*sin(f),0],L:[1.5*c*wa,.5*sin(f+1),0]});
   if(a==='light'){const L=hiebe[S.nr%hiebe.length],z=L.length>2?1:0;return spur([[0,S.von||I],...(z?[[q.s*.45,L[0],auf]]:[]),[q.s-3,L[z],auf],[q.s+.5,L[z+1],ab],[q.s+6,plus(L[z+1],{H:[.5,.4,0]}),auf],[e,I]],k)}
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[8,K1,auf],[17,K2,ab],[20,mi(K2,K1,.1)],[24,K2]],t-S.ko);
   return plus(I,{H:[0,.4*b*at,0],c:[0,.04*b*at,0],R:[0,.35*b*at,0],L:[0,.4*b*at,0],n:[.16*sin(t*.02),0,.04*sin(t*.031)]})}};
 const beineF=(P,r,os,us,c1,c2,c3,n=6)=>{for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,.1);dreh([[-.6,r*1.25],[os,r]],{c:c1,n});an(s,.2);dreh([[-.4,r*1.05],[us*.4,r*1.1],[us,r*.85]],{c:c2,n});an(f,.2);dreh([[-r*.75,r*1.6,r*1.05,r*.7],[0,r*1.3,r,r*.5],[r*.5,r*.7,r*.7,.2]],{c:c3,n})}};
 // Rock der Roben: vier Bahnen an der Huefte (CRE 0..3), schwingen mit dem Schritt
 function saum(x){const{S,setz,hp,Mh,tk,vf,vs}=x;for(let i=0;i<4;i++){const w=i*PI/2+PI/4,s=.05*sin(tk*.08+i*1.6)+.12*klemm(x.v,0,1.4)*sin(S.ph*TAU*2+i*1.57);setz(CRE+i,mm(Mh,mm(rot(-w,0,0),rot(0,s,0))),add(hp,ap(Mh,[klemm(-vf*.5,-1.4,1.4),0,klemm(-vs*.5,-1.4,1.4)])))}}
 const robe=(P,h,r0,r1,c,c2,za=2.2)=>{for(let i=0;i<4;i++){an(CRE+i);dreh([[-h,r1,r1,.2],[-h*.55,mix(r0,r1,.62),mix(r0,r1,.62)],[.6,r0,r0]],{c,n:4,auf:1,a0:-.92,a1:.92,sh:[.8,1.1]});if(c2){an(CRE+i,.5);dreh([[-h-.3,r1+.35,r1+.35,.2],[-h+1.7,r1+.1,r1+.1,.2]],{c:c2,n:4,auf:1,a0:-.92,a1:.92})}for(const u of[-.6,0,.6])dorn(CRE+i,[cos(u)*r1+.2,-h+.6,sin(u)*r1],[cos(u)*(r1+.6),-h-za,sin(u)*(r1+.6)],1.4,c,0,3)}};

 // ============================================================ ZOMBIE (Schwarm): fahler Untoter in Lumpen, schiefer Kopf, Arme nach vorn, ein Unterarm nur noch Knochen
 D.twzombie={hh:9.2,ta:1.4,ha:8,kh:10,sh:[6.4,4.8],bm:3.2,oa:5.6,ua:5.8,hw:2,os:4.4,us:4.6,kn:1.2,ro:2,kl:2,takt:3,kk:1,zier:false,fx:false,art};
 leute('twzombie',{b:2.8,g:5,hs:2,tief:34,t:.05,wank:1.7,schief:1,I:{H:[0,-1,0],y:[-.1,.14,0],c:[-.1,.24,.08],n:[.1,-.16,.34],R:[7.4,-1,4],L:[5,-5,-5],A:[-1.8,0,2.8,0],B:[2,0,-2.8,.2]},
  L:{c:[-.05,.3,.08],n:[.1,-.2,.36],R:[9.4,1.6,3.4],L:[9,-.4,-3.8]},
  hieb:[[{H:[-1.6,.4,0],c:[-.2,-.24,0],n:[0,-.4,.2],R:[3,8,5],L:[3,7,-5]},{H:[4,-2,0],y:[.1,.3,0],c:[.1,.44,0],n:[0,-.1,.2],R:[10,-3,1.6],L:[10,-3,-1.6],A:[-4,0,2.8,.4],B:[4,0,-2.8,0]}]],
  ma:{a1:(k,S,w,I,m)=>spur([[0,S.von||I],[12,m({H:[-2.4,-1.4,0],c:[0,-.2,0],n:[0,-.5,.1],R:[4,3,8.6],L:[4,3,-8.6],s:[1.04,0,0]}),auf],[16,m({H:[4.6,-1.6,0],y:[0,.3,0],c:[0,.34,0],n:[0,-.3,.1],R:[11,0,1],L:[11,-1,-1],A:[-4,0,3,.4],B:[4.4,0,-3,0]}),ab],[24,m({H:[3.4,-1.6,0],y:[0,.26,0],c:[0,.3,0],n:[.2,-.1,.2],R:[8,-1,.6],L:[8,-2,-.6],A:[-3,0,3,.3],B:[4,0,-3,0]})]],k)}});
 FIG.twzombie=C=>{const P=C.P;
  beineF(P,1.6,4.4,4.6,P.m2,P.haut2,P.m2,5);an(HIP);dreh([[-2,3,3.4],[1.8,2.8,3.4]],{c:P.m2,n:7});
  an(CH);dreh([[-1,2.8,3.6],[3.4,3.5,4.6],[7,3.4,4.8],[8.6,2,2.6]],{c:P.stoff,n:8,sh:[.85,1.12]});for(const[z,l]of[[-3,3.4],[0,4.4],[3,2.8]])fetz(CH,2.6,.2,z,1.6,l,P.stoff);
  // aufgerissene Seite mit hellen Rippen
  an(CH);kug(2.4,3.8,2.2,1.6,2.3,2,'#3a2440',{n:6,m:4});for(let i=0;i<3;i++){an(CH,.2);rohr([[3.4,2.2+i*1.5,.4],[4.2,2.4+i*1.5,2.2],[2.8,2.7+i*1.5,4]],.42,P.a,3)}
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a);dreh([[-.8,1.9],[2.6,2]],{c:P.stoff,n:6});an(a,.1);dreh([[2,1.3],[5.6,1.1]],{c:P.haut,n:6});if(s>0){an(f,.1);dreh([[0,1.2],[2.6,1.5],[5.8,1]],{c:P.haut,n:6})}else{an(f,.2);dreh([[-.2,1],[1,.5],[4.8,.5],[5.8,.9]],{c:P.a,n:5})}
   for(const z of[-1,0,1])dorn(h,[0,.2,z*.7],[2.6,1.4,z*1.3],.55,s>0?P.haut:P.a,.1,3);an(h,.1);kug(0,0,0,1.2,1.1,1.2,s>0?P.haut:P.a,{n:5,m:3})}
  // Kopf: hohe Stirn, eingefallene Wangen, haengender Kiefer, ein Auge gross
  an(HD,.1);kug(.2,4.8,0,3.9,4.1,3.7,P.haut,{n:9,m:6});kug(1.6,1.4,.3,2.6,1.5,2.5,P.haut2,{n:7,m:4});an(HD);kug(3.3,2.5,.2,1,1.1,1.9,'#3a1c34',{n:6,m:3});for(const z of[-1,.2,1.3])dorn(HD,[4,3.4,z],[4.2,2.3,z],.4,P.a,0,3);
  for(const s of SEI){an(HD);kug(3.1,5.2,s*1.7,1.1,1.3,1.25,'#2c2038',{n:6,m:4});an(HD,2);kug(3.9,5.2,s*1.7,.5,s>0?.85:.55,s>0?.8:.5,leucht(P.g),{n:6,m:3});an(HD);kug(-.2,4.6,s*3.7,.8,1.2,.6,P.haut2,{n:5,m:3})}
  for(const[x,z,l]of[[-1,1.6,3],[-2,-1,3.6],[0,-2,2.4]])dorn(HD,[x,7.8,z],[x-2.4,7.4+l*.4,z*1.8],1,P.m2,0,3)};

 // ============================================================ GIFTSPINNE: runder Hinterleib mit gruenem Giftmuster, acht helle gegliederte Beine, sechs Augen, Fangzaehne
 // Beine: UAR UAL THR THL ZUS0 ZUS2 ZUS4 ZUS6 (je zwei Glieder), CRE Hinterleib, HAR HAL Zaehne
 const SB=[[UAR,1,0],[UAL,-1,0],[ZUS,1,1],[ZUS+2,-1,1],[ZUS+4,1,2],[ZUS+6,-1,2],[THR,1,3],[THL,-1,3]],SW=[.62,1.16,1.84,2.44];
 D.twspinne={hh:7.4,ta:0,ha:1,kh:6,sh:[1,2],bm:1,oa:3,ua:3,hw:1,os:3,us:3,kn:1,ro:0,kl:2,takt:3.4,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh}=x,k=p.at|0,q=p.mv||{s:14,a:3,r:12},f=S.ph*TAU,lf=a==='lauf'?1:0,ko=a==='ko'?z01((tk-S.ko)/18):0,spr=a==='sturm'?1:0,du=a==='anlauf'?auf(z01(k/14)):0,ne=a==='a1'?k<16?auf(z01(k/14)):Math.max(0,1-(k-16)/8):0,pk=l=>add(hp,ap(Mh,l));
   setz(HD,mm(Mh,rot(0,ne*.2,0)),pk([5,.6,0]));x.ko=pk([5,.6,0]);
   // Hinterleib: hebt sich beim Netzwurf ueber den Ruecken nach vorn
   const at=1+.03*sin(tk*.09)+ne*.1;setz(CRE,gross(mm(Mh,rot(.05*sin(tk*.06),-.24-ne*1.25+du*.3+spr*.3,0)),at),pk([-3,1.2,0]));
   SB.forEach(([b,s,n],i)=>{const w=SW[n],o=pk([cos(w)*3,.2,s*sin(w)*2.6]),r=n===0?13:n===3?13.4:12,ph=f+(n%2?PI:0)+(s>0?0:PI);let t=[cos(w)*r,0,s*sin(w)*r];
    if(lf){t[0]+=cos(ph)*2.8;t[1]=Math.max(0,sin(ph))*3}else t[1]=0;
    if(du){t[0]*=1-.12*du;t[2]*=1+.1*du;if(n===0)t[1]=(4+1.4*sin(k*.9+s))*du}
    if(spr){t=add(o,[n<2?9:-8,n<2?2:-3,s*(6+n)])}
    if(a==='light'&&n===0){const u=k<q.s?auf(z01(k/(q.s-3))):Math.max(0,1-(k-q.s)/7);t[0]+=(k<q.s?-3:3)*u;t[1]=8*u}
    if(ne&&n>1)t[0]-=2*ne;
    if(ko)t=mi(t,add(o,[cos(w)*4,5.4+n*.3,s*3.2]),ko);
    bein2(x,b,o,t,7.4,10,[cos(w)*.35,1,s*sin(w)*.35])});
   const z=a==='light'?k<q.s?-.7:.35:spr?-.8:du?-.4-.2*sin(k):.08*sin(tk*.2);for(const[b,s]of[[HAR,1],[HAL,-1]])setz(b,mm(Mh,rot(0,z,s*.1)),add(x.ko,ap(Mh,[3,-.6,s*1.3])))}};
 {const m=P=>flach(Object.assign({},G0,{H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-2,2],L:[2,-2,-2],A:[0,0,3,0],B:[0,0,-3,0]},P)),I=m({});
  BEW.twspinne=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:14,a:3,r:12},e=q.s+q.a+q.r,f=S.ph*TAU;
   if(a==='steigt'){const u=z01(k/24);return plus(I,{s:[0,0,-(1-auf(u))*22],y:[.4*sin(k*.5)*(1-u),-.3*sin(u*PI),0]})}
   if(a==='lauf')return plus(I,{H:[0,.5*sin(f*2),0],y:[.05*sin(f),.03*sin(f*2),.03*sin(f)]});
   if(a==='anlauf')return plus(mi(S.von||I,m({H:[-3,-2.6,0],y:[0,-.26,0],s:[.96,0,0]}),auf(z01(k/12))),{H:[.3*sin(k*1.5),0,.3*sin(k*1.9)]});
   if(a==='sturm')return plus(m({H:[3,2,0],y:[0,-.3+.6*z01(k/14),0],s:[1.05,0,0]}),{H:[0,6*sin(z01(k/14)*PI),0]});
   if(a==='a1')return spur([[0,S.von||I],[14,m({H:[-1.4,2,0],y:[0,.3,0]}),auf],[17,m({H:[1.6,1,0],y:[0,.46,0],s:[1.04,0,0]}),ab],[26,I]],k);
   if(a==='light')return spur([[0,S.von||I],[q.s-3,m({H:[-2.4,1.4,0],y:[0,-.34,0]}),auf],[q.s+.5,m({H:[4.6,-1.4,0],y:[0,.2,0]}),ab],[q.s+5,m({H:[4,-1.2,0],y:[0,.16,0]})],[e,I]],k);
   if(a==='hit')return spur([[0,m({H:[-2.4,-1.4,0],y:[.24,-.1,.14]}),auf],[5,m({H:[-2.4,-1.4,0],y:[.24,-.1,.14]})],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||I],[7,m({H:[-1,4,0],y:[.2,-.3,1.4]}),auf],[17,m({H:[-1,-3,0],y:[.3,0,PI]}),ab]],t-S.ko);
   return plus(I,{H:[0,.35*sin(t*.08),0],y:[.05*sin(t*.03),.02*sin(t*.08),0]})}}
 FIG.twspinne=C=>{const P=C.P;
  an(HIP,.2);kug(0,.6,0,4.6,3.1,4,P.haut,{n:9,m:6});kug(-.4,2.4,0,2.8,1.8,2.4,P.m2,{n:7,m:4});
  // Hinterleib: gross, hell gestreift, gruene Giftflecken, feine Borsten
  an(CRE,.3);kug(-6.4,2,0,7.2,6,6.4,P.haut,{n:12,m:8});kug(-12.6,1,0,1.6,1.4,1.4,P.m2,{n:6,m:4});for(const[x,r]of[[-3.6,5.7],[-7.6,6.3],[-10.6,4.6]]){const L=[];for(let i=0;i<=6;i++){const w=(i/6-.5)*2.5;L.push([x,2+cos(w)*r*.98,sin(w)*r*1.05])}an(CRE,.2);rohr(L,L.map((_,i)=>i&&i<6?.7:.1),P.a,4)}
  an(CRE,2);for(const[x,y,r]of[[-2.6,7.4,.95],[-5.4,8.15,1.35],[-8.8,7.7,1.1]])kug(x,y,0,r*1.2,.55,r,leucht(P.g),{n:7,m:3});for(const s of SEI)for(const[x,y,z,r]of[[-5,5.6,5,1],[-8.6,5,5.2,.9],[-7,1.6,6.2,.8]])kug(x,y,s*z,r,r*.9,.6,leucht(P.g),{n:6,m:3});
  for(const[x,y,z]of[[-4,7.4,2.4],[-8,7.8,2],[-11.4,5,2.4],[-10,6.4,0]])for(const s of z?SEI:[1])dorn(CRE,[x,y,s*z],[x-2.4,y+2.6,s*z*1.5],.45,P.m2,0,3);
  // Kopf mit sechs Augen
  an(HD,.2);kug(1,.6,0,3.2,2.7,3.1,P.haut2,{n:8,m:5});for(const s of SEI)for(const[x,y,z,r]of[[3.7,1.5,.95,.95],[3,2.5,1.9,.65],[2.5,1.3,2.7,.6]]){an(HD,2);kug(x,y,s*z,r*.7,r,r,leucht(r>.9?P.g2:P.g),{n:6,m:4})}
  for(const h of[HAR,HAL]){an(h,.3);rohr([[0,.6,0],[1.6,-1,0]],[1.1,.8],P.m2,5);an(h,.5);rohr([[1.6,-1,0],[1.8,-3,0],[.6,-4.6,0]],[.7,.5,.05],P.a,4);an(h,2);kug(.6,-4.4,0,.34,.5,.34,leucht(P.g),{n:4,m:3})}
  for(const[b]of SB){an(b,.3);dreh([[-.4,1.15],[3.4,1.05],[7.4,.8]],{c:P.haut,n:5});an(b,.3);kug(0,7.2,0,1.05,1.05,1.05,P.a,{n:5,m:3});an(b+1,.3);dreh([[0,.85],[3.6,.75]],{c:P.haut2,n:5});dreh([[3.4,.78],[5.2,.7]],{c:P.a,n:5});dreh([[5,.66],[10,.08]],{c:P.haut2,n:5})}};

 // ============================================================ IRRLICHT (kleine Gruppe): kalte Flamme mit traurigem Gesicht, traegt eine kleine Laterne, schwebt knapp ueber dem Boden
 // ZUS 0 Schopf, 1..3 Schweif, 4 5 Haende, 6 Laterne, 7 Ring beim Aufladen
 D.twirrlicht={hh:8.4,ta:0,ha:2,kh:11,sh:[2,3],bm:0,oa:3,ua:3,hw:1,os:3,us:3,kn:1,ro:0,kl:2,takt:3,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh}=x,k=p.at|0,g=aus(x),wu=a==='wut'?z01(k/40):0,mu=a==='a3'?.62:1,f=g*mu*(1+wu*.5+wu*.1*sin(k*(.7+wu)))*(1+.04*sin(tk*.31)),pk=l=>add(hp,ap(Mh,l));
   setz(CRE,gross(Mh,Math.max(.02,f)),hp);lo(x,ZUS,pk([-.6,4.4*f,0]),f*(1+wu*.5),0,-.15);
   let o=pk([-1,-3.4*f,0]);for(let i=0;i<3;i++){const s=tk*.13-i*.9,R=rot(.2*sin(s),PI+klemm(x.vf*.35,-.3,.9)+.3*sin(s)+.12*i,.24*cos(s*.8));setz(ZUS+1+i,gross(R,Math.max(.02,f*(1-i*.18))),o);o=add(o,ap(R,[0,2.5*f,0]));if(o[1]<.8)o[1]=.8}
   const la=a==='light'?k<16?-1:2:0;for(const[i,s]of[[4,1],[5,-1]]){const h=wu?[3+wu*2*sin(k*.6+s),3+wu*4,s*(6+wu*3)]:[4.4+(s>0?la*1.8:0),-1+.7*sin(tk*.1+s),s*4.8];setz(ZUS+i,gross(Mh,Math.max(.02,g)),pk(h));if(s>0)setz(ZUS+6,gross(rot(0,.25*sin(tk*.12)+klemm(-x.vf*.3,-.6,.6),.14*sin(tk*.09)),Math.max(.02,g)),pk(add(h,[.4,-.8,0])))}
   setz(ZUS+7,gross(rot(tk*.12,0,0),Math.max(.02,wu*(1.5-wu*.5))),pk([0,-1,0]))}};
 {const m=P=>flach(Object.assign({},G0,{H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-2,2],L:[2,-2,-2],A:[0,0,3,0],B:[0,0,-3,0]},P)),I=m({});
  BEW.twirrlicht=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:14,a:3,r:12},e=q.s+q.a+q.r,sw={H:[0,1.1*sin(t*.11),.5*sin(t*.07)],y:[.1*sin(t*.05),0,.06*sin(t*.07)]};
   if(a==='steigt')return plus(I,{s:[0,0,-(1-auf(z01(k/24)))*18]});
   if(a==='lauf')return plus(plus(I,{y:[0,.3,0]}),sw);
   if(a==='wut')return plus(mi(S.von||I,m({H:[0,2.6,0],y:[0,-.1,0]}),auf(z01(k/14))),{H:[.5*sin(k*1.7)*z01(k/30),0,.5*sin(k*2.1)*z01(k/30)]});
   if(a==='a3')return plus(I,{H:[0,-3.4*auf(z01(k/8)),0],y:[.2*sin(k*.2),.3,.1*sin(k*.26)]});
   if(a==='light')return spur([[0,S.von||I],[q.s-3,m({H:[-3,1.4,0],y:[-.3,-.3,0]}),auf],[q.s+.5,m({H:[5,0,0],y:[.2,.3,0]}),ab],[e,I]],k);
   if(a==='hit')return spur([[0,m({H:[-3,1,0],y:[.4,-.4,.2]}),auf],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||I],[8,m({H:[-1,3,0],y:[0,-.4,0]}),auf],[22,m({H:[0,-5,0],y:[1.4,.2,0]}),ab]],t-S.ko);
   return plus(I,sw)}}
 FIG.twirrlicht=C=>{const P=C.P;
  // Flammenleib in drei Toenen, davor ein dunkles Gesicht mit hellen Augen
  an(CRE,2);dreh([[-4.6,.4],[-3,2.9],[0,4.5],[3,4.1],[5.6,2.2],[6.4,.2]],{c:P.haut,n:10,sh:[.9,1.1]});dreh([[-3.2,.3,.3,1.4],[-1.8,2,2.9,2.2],[1.2,2.7,3.6,2.5],[3.8,1.9,2.6,1.9],[4.9,.1,.1,1.2]],{c:leucht(P.g2),n:9});
  for(const s of SEI){an(CRE);kug(5,1.5,s*1.45,.7,1.45,.95,'#3c0e2c',{n:7,m:4});rohr([[4.9,3.7,s*.6],[4,3.2,s*2.6]],[.4,.25],'#3c0e2c',3)}an(CRE);kug(5,-.9,0,.6,.95,.8,'#3c0e2c',{n:7,m:3});
  flamme(ZUS,8.4,2.5,P,{nei:2,klein:1});for(const[z,h]of[[2.2,5],[-2.2,4.4]])flamme(ZUS,h,1.4,P,{nei:1.6,z,y:-1,klein:1,n:5});
  for(let i=0;i<3;i++){an(ZUS+1+i,2);dreh([[-.6,.3],[.8,1.9-i*.35],[4.4-i*.4,.05]],{c:i?P.haut:leucht(P.g),n:6})}
  for(const b of[4,5]){an(ZUS+b,2);kug(0,0,0,1.15,1.05,1.15,leucht(P.g),{n:6,m:4});for(const z of[-.7,.3])rohr([[.5,0,z],[2,.5,z*1.4]],[.5,.1],leucht(P.g),3)}
  // Laterne: Eisenkorb mit violettem Kern
  const b=ZUS+6;an(b,1);rohr([[0,.4,0],[0,-1.4,0]],.25,P.m2,3);dreh([[-1.2,.3],[-2,1.7],[-2.3,1.8]],{c:P.m,n:6});dreh([[-5.6,1.7],[-6.1,1.8],[-6.4,.6]],{c:P.m,n:6});for(let i=0;i<4;i++){const w=i/4*TAU+.78;rohr([[cos(w)*1.5,-2.2,sin(w)*1.5],[cos(w)*1.5,-5.8,sin(w)*1.5]],.26,P.m,3)}an(b,2);kug(0,-4,0,.95,1.3,.95,leucht(P.kalt),{n:6,m:4});
  {const L=[];for(let i=0;i<=14;i++){const w=i/14*TAU;L.push([cos(w)*9,.5*sin(w*3),sin(w)*9])}an(ZUS+7,2);rohr(L,.4,leucht(P.g),3);for(let i=0;i<5;i++){const w=i/5*TAU;kug(cos(w)*9,0,sin(w)*9,.95,.95,.95,leucht(P.g2),{n:5,m:3})}}};

 // ============================================================ HEXE (Werferin): krummer Ruecken, riesiger geknickter Hut, lange Nase, Traenke am Guertel, gruener Trank in der Hand
 // ZUS 0 Trank in der rechten Hand, 1 Hutspitze, 2 3 Haar, 4 Rauch
 D.twhexe={hh:10.6,ta:1.4,ha:9,kh:13,sh:[7,5],bm:4.6,oa:6,ua:6.2,hw:2.2,os:5,us:5,kn:1.4,ro:3,kl:2,takt:2.4,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz}=x,g=aus(x),k=p.at|0,q=p.mv||{s:24,a:3,r:16},wurf=a==='a1'?20:a==='light'?q.s:999,da=k<wurf?1:z01((k-wurf-8)/10);
   setz(ZUS,gross(rot(0,.2*sin(tk*.09),.2*sin(tk*.07)),Math.max(.02,da*g*(a==='a1'||a==='light'?1+.25*z01(k/18):1))),add(x.wr,[.6,1,0]));
   const pk=l=>add(x.ko,ap(x.Mk,l));setz(ZUS+1,mm(x.Mk,rot(.1*sin(tk*.06),klemm(-x.vf*.2,-.4,.3)+.08*sin(tk*.1),.2)),pk([-1.6,16,.4]));
   for(const[i,s]of[[2,1],[3,-1]])setz(ZUS+i,mm(x.Mk,rot(0,klemm(-x.vf*.3,-.6,.3)+.09*sin(tk*.1+s),s*.08)),pk([-1.4,5.4,s*3.6]));saum(x)}};
 leute('twhexe',{b:2.8,g:4.6,hs:2,tief:46,wank:.8,t:.07,I:{H:[0,-1,0],y:[-.1,.16,0],c:[-.1,.36,0],n:[.12,-.34,0],R:[7,-1,6],L:[6,-3,-6],A:[-1.8,0,2.8,0],B:[1.8,0,-2.8,0]},
  hieb:[[{H:[-2,.4,0],y:[-.5,0,0],c:[-.5,-.1,0],R:[-3,8,7],L:[8,2,-5]},{H:[3,-1.4,0],y:[.4,.24,0],c:[.4,.44,0],R:[12,1,2],L:[-1,-3,-7],A:[-4,0,3,.3],B:[4.6,0,-3,0]}]],
  ma:{a1:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[14,m({H:[-2.4,.6,0],y:[-.6,-.06,0],c:[-.6,-.16,0],n:[.5,-.3,0],R:[-4,9,7],L:[9,3,-5],s:[1.04,0,0]}),auf],[18,m({H:[-2.6,.8,0],y:[-.65,-.08,0],c:[-.65,-.2,0],n:[.55,-.3,0],R:[-5,10,7],L:[9,3,-5],s:[1.05,0,0]})],[21,m({H:[3.4,-1.4,0],y:[.4,.26,0],c:[.44,.46,0],n:[-.2,-.4,0],R:[12,3,1],L:[-2,-3,-7],A:[-4,0,3,.3],B:[5,0,-3,0]}),ab],[25,m({H:[3,-1.4,0],y:[.36,.26,0],c:[.4,.46,0],n:[-.2,-.4,0],R:[10,-3,0],L:[-2,-3,-7],A:[-4,0,3,.3],B:[5,0,-3,0]})],[32,I]],k),{R:[0,k<18?.4*sin(k*1.3):0,0]}),
   // Fluch: beide Haende kreisen ueber dem Boden, dann reisst sie sie hoch
   a2:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[12,m({H:[0,-2.6,0],y:[0,.24,0],c:[0,.44,0],n:[0,-.4,0],R:[9,-5,6],L:[9,-5,-6]}),auf],[36,m({H:[0,-3,0],y:[0,.26,0],c:[0,.48,0],n:[0,-.44,0],R:[9,-5,6],L:[9,-5,-6]})],[40,m({H:[0,2,0],y:[0,-.1,0],c:[0,-.26,0],n:[0,-.4,0],R:[4,12,8],L:[4,12,-8],s:[1.06,0,0]}),ab],[46,m({H:[0,1.4,0],y:[0,-.08,0],c:[0,-.2,0],n:[0,-.4,0],R:[4,11,8],L:[4,11,-8],s:[1.04,0,0]})]],k),k<36?{R:[2*cos(k*.34),0,2*sin(k*.34)],L:[2*cos(k*.34+PI),0,2*sin(k*.34+PI)]}:{})}});
 const flasche=(b,x,y,z,r,c,P)=>{an(b,1);dreh([[y+r*1.1,r*.42,r*.42,x,z],[y+r*2,r*.36,r*.36,x,z],[y+r*2.1,r*.55,r*.55,x,z],[y+r*2.4,r*.5,r*.5,x,z]],{c:P.a,n:5});an(b,2);kug(x,y,z,r,r*1.05,r,c,{n:7,m:5})};
 FIG.twhexe=C=>{const P=C.P;
  for(const f of[FTR,FTL]){an(f,.2);dreh([[-1.4,3,1.5,1.4],[.6,1.4,1.2,.4]],{c:P.m2,n:6});dorn(f,[3.6,-.8,0],[5.8,1.6,0],1,P.m2,.2,4)}
  robe(P,9,4,6.6,P.stoff,P.m2,2.6);an(HIP,.7);dreh([[-.6,4.4,4.8],[1.4,4.2,4.6]],{c:P.haut2,n:9,auf:1});an(HIP,1);kug(4.5,.4,0,.7,1.2,1.4,P.a,{n:6,m:3});
  flasche(HIP,3.4,-2.6,3.6,1.15,leucht('#c65aff'),P);flasche(HIP,2.6,-2.8,-4,1.3,leucht(P.g),P);flasche(HIP,-.4,-2.4,-5.2,.95,leucht('#ff9a3c'),P);
  fetz(TAB,0,.4,0,2.8,8,P.m2);
  an(CH);dreh([[-1,3.7,4.2],[4,4,4.9],[7.6,3.9,5.4,-.6],[9.4,2.6,3.6,-1]],{c:P.stoff,n:9,sh:[.88,1.1]});kug(-3.2,6.6,0,3,3.2,4.6,P.m2,{n:8,m:5});   // Buckel
  for(let i=0;i<7;i++){const w=i/7*TAU+.4;dorn(CH,[cos(w)*3-.8,9,sin(w)*3.8],[cos(w)*6-.8,4.4+(i%2)*1.4,sin(w)*7],2,i%2?P.kalt:P.m2,0,3)}
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a);dreh([[-.6,1.9],[6,1.7]],{c:P.stoff,n:6});an(f);dreh([[-.4,1.7],[4.4,3]],{c:P.stoff,n:6,auf:1});for(const w of[0,2.1,4.2])dorn(f,[cos(w)*2.6,4,sin(w)*2.6],[cos(w)*3.6,6.6,sin(w)*3.6],1.1,P.stoff,0,3);an(f,.1);dreh([[1.6,.9],[6.2,.8]],{c:P.haut,n:5});an(h,.1);kug(0,0,0,1.15,1.15,1.15,P.haut,{n:6,m:3});for(const z of[-.8,0,.8])rohr([[.4,.2,z],[2,1,z*1.5],[3,.4,z*1.8]],[.5,.42,.05],P.haut,3)}
  // Gesicht: spitzes Kinn, Hakennase mit Warze, grosse Augen
  an(HD,.1);kug(0,4,0,3.7,4,3.6,P.haut,{n:9,m:6});rohr([[1.8,1.6,0],[3.8,-.6,0]],[1.9,.6],P.haut,6);rohr([[3.2,4.6,0],[6,4.2,0],[7.4,2.2,0]],[1.1,.95,.1],P.haut,5);an(HD,.1);kug(5.6,5,.5,.45,.45,.45,P.haut2,{n:4,m:3});
  for(const s of SEI){an(HD);kug(3,5,s*1.75,.9,1.15,1.2,'#2c2440',{n:6,m:4});an(HD,2);kug(3.7,5,s*1.75,.45,.75,.8,leucht(P.g),{n:6,m:3});an(HD);rohr([[3.9,5.7,s*.7],[3.4,6.8,s*3]],[.5,.4],P.m2,3)}an(HD);rohr([[3.2,1.8,-1.8],[4,1.4,0],[3.2,2.2,1.8]],[.2,.42,.2],'#3a1c34',3);dorn(HD,[3.9,1.7,.7],[4.1,.8,.7],.32,P.bauch,0,3);
  // Hut: breite wellige Krempe, Band mit Schnalle, geknickte Spitze
  orte([-.4,7,0],rot(0,-.12,.05),()=>{an(HD);dreh([[-.9,9.4,9.8],[0,8.6,9],[1,4.6,4.8]],{c:P.m2,n:12,sh:[.8,1.2]});dreh([[-.9,9.4,9.8],[-.3,4,4]],{c:P.m2,n:12,auf:1});dreh([[.6,4.7,4.8],[5,3.6,3.7,-.4],[9.4,2.4,2.5,-1.4]],{c:P.m,n:9,sh:[.85,1.12]});an(HD,.8);dreh([[.9,4.85,4.95],[2.7,4.4,4.5]],{c:P.a,n:9,auf:1});an(HD,2);kug(4.8,1.8,0,.5,.9,.9,leucht(P.g),{n:5,m:3})});
  an(ZUS+1);dreh([[-.6,2.3],[3.2,1.6,1.6,-1.2],[6,.8,.8,-3.4],[7.4,.05,.05,-6]],{c:P.m,n:7});an(ZUS+1,.9);kug(-6,7.2,0,.9,.9,.9,P.a,{n:6,m:4});
  for(const b of[ZUS+2,ZUS+3])for(const[x,z,l]of[[0,0,8.4],[-1.4,.6,7],[1.2,-.4,6]])dorn(b,[x,1,z],[x-.6,-l,z*1.4],1.05,x?P.kalt:P.a,0,3);
  flasche(ZUS,0,1.4,0,2,leucht(P.g),P);an(ZUS,2);kug(.9,2,.6,.5,.5,.5,leucht(P.g2),{n:4,m:3})};

 // ============================================================ WERWOLF (Springer): breite Schultern, graues Fell in Zotteln, lange Klauenarme, geknickte Laeufe, zerrissene Hose
 // ZUS 0 1 Schwanz, 2 Unterkiefer
 D.twwolf={hh:12.4,ta:1.8,ha:11,kh:11,sh:[8.6,7.4],bm:4.4,oa:8,ua:8.4,hw:3,os:6.4,us:6.8,kn:3.4,ro:3,kl:4,takt:2.6,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh}=x,k=p.at|0,q=p.mv||{s:14,a:3,r:12},mu=a==='a2'?z01((k-8)/6)*(1-z01((k-38)/6)):a==='sturm'?1:a==='anlauf'?.45+.15*sin(k):a==='light'||a==='a1'?.8:a==='ko'?.7:.2+.1*sin(tk*.13);
   setz(ZUS+2,mm(x.Mk,rot(0,mu*.75,0)),add(x.ko,ap(x.Mk,[1,1.6,0])));const w=.3*sin(tk*(x.v>.2?.34:.1)),M=mm(Mh,rot(w,-1.9+(a==='anlauf'?.7:a==='sturm'?.5:0)+klemm(x.vf*.2,0,.5),0)),o=add(hp,ap(Mh,[-3.4,1.4,0]));setz(ZUS,M,o);setz(ZUS+1,mm(M,rot(w*1.4,.5,0)),add(o,ap(M,[0,6,0])))}};
 leute('twwolf',{b:4.4,g:9,hs:5,tief:50,t:.09,I:{H:[0,-2.4,0],y:[-.12,.24,0],c:[-.06,.42,0],n:[.08,-.5,0],R:[6,-9,9.6],L:[7,-8,-9],A:[-3,0,4.4,0],B:[3,0,-4.4,0]},
  L:{H:[1,-3,0],y:[0,.42,0],c:[0,.5,0],n:[0,-.72,0],R:[4,-8,9],L:[7,-7,-9]},
  hieb:[[{H:[-2,-1,0],y:[-.5,0,0],c:[-.5,0,0],R:[-3,9,10],L:[8,-4,-7]},{H:[5,-3,0],y:[.4,.34,0],c:[.5,.44,0],n:[-.3,-.5,0],R:[13,-5,-1],L:[-2,-6,-10],A:[-5,0,4.6,.4],B:[7,0,-4.6,0]}],
   [{H:[-2,-1,0],y:[.4,0,0],c:[.5,0,0],R:[8,-4,7],L:[-3,9,-10]},{H:[5,-3,0],y:[-.5,.34,0],c:[-.5,.44,0],n:[.3,-.5,0],R:[-2,-6,10],L:[13,-5,1],A:[7,0,4.6,0],B:[-5,0,-4.6,.4]}]],
  ma:{anlauf:(k,S,w,I,m)=>plus(mi(S.von||I,m({H:[-4,-6,0],y:[0,.5,0],c:[0,.5,0],n:[0,-.8,0],R:[9,-10,8],L:[9,-10,-8],A:[-6,0,5,.5],B:[2,0,-5,0],s:[.93,0,0]}),auf(z01(k/12))),{H:[.4*sin(k*1.4),0,.3*sin(k*1.8)]}),
   sturm:(k,S,w,I,m)=>plus(m({H:[4,2,0],y:[0,.6,0],c:[0,.1,0],n:[0,-.6,0],R:[12,7,7],L:[12,7,-7],A:[-10,5,4,.9],B:[-8,4,-4,.9],s:[1.05,0,3]}),{H:[0,7*sin(z01(k/18)*PI),0],R:[0,-7*z01((k-10)/6),0],L:[0,-7*z01((k-10)/6),0]}),
   // zwei Klauenhiebe hintereinander
   a1:(k,S,w,I,m)=>spur([[0,S.von||I],[7,m({H:[-1.6,-1,0],y:[-.5,.1,0],c:[-.5,0,0],R:[-3,9,10],L:[8,-4,-7]}),auf],[10,m({H:[4,-3,0],y:[.4,.34,0],c:[.5,.4,0],R:[13,-4,-2],L:[-3,7,-10],A:[-5,0,4.6,.4],B:[6,0,-4.6,0]}),ab],[13,m({H:[4,-2.4,0],y:[.4,.3,0],c:[.4,.3,0],R:[11,-5,-1],L:[-3,9,-10],A:[-5,0,4.6,.4],B:[6,0,-4.6,0]})],[16,m({H:[6,-3,0],y:[-.5,.34,0],c:[-.5,.44,0],R:[-2,-6,10],L:[13,-4,2],A:[7,0,4.6,0],B:[-4,0,-4.6,.4]}),ab],[22,I]],k),
   a2:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[8,m({H:[-1,-4,0],y:[0,.3,0],c:[0,.4,0],n:[0,-.2,0]}),auf],[15,m({H:[0,2.6,0],y:[0,-.16,0],c:[0,-.4,0],n:[0,-1.1,0],R:[-2,-5,13],L:[-2,-5,-13],s:[1.07,0,0]}),auf],[38,m({H:[0,3,0],y:[0,-.18,0],c:[0,-.44,0],n:[0,-1.16,0],R:[-2,-4,13],L:[-2,-4,-13],s:[1.08,0,0]})],[44,I]],k),{n:[k>14&&k<38?.06*sin(k*.9):0,0,0]})}});
 FIG.twwolf=C=>{const P=C.P,zo=(b,x,y,z,dx,dy,dz,r,c)=>dorn(b,[x,y,z],[x+dx,y+dy,z+dz],r,c,.05,4);
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t);dreh([[-1,3.5],[3,3.6],[6.4,2.5]],{c:P.stoff,n:7,sh:[.85,1.1]});for(const w of[0,2.1,4.2])dorn(t,[cos(w)*1.8,5.4,sin(w)*1.8],[cos(w)*2.8,8.6,sin(w)*2.8],1.3,P.stoff,0,3);an(s,.05);dreh([[-.4,2.1],[2.4,2.3],[6.8,1.3]],{c:P.haut,n:7});zo(s,-1.4,1.6,0,-2.8,2.4,0,1.3,P.haut2);an(f,.05);dreh([[-1.8,3.4,2.1,1.2],[-.2,2.6,1.8,.7],[1,1.4,1.4,0]],{c:P.haut2,n:7});for(const z of[-1.3,0,1.3])dorn(f,[3.6,-1,z],[5.8,-1.7,z*1.2],.6,P.a,.4,4)}
  an(HIP);dreh([[-2.6,4.4,5],[1.4,4,4.7]],{c:P.stoff,n:8});an(HIP,.4);dreh([[.4,4.3,5],[1.8,4.1,4.8]],{c:P.m2,n:8,auf:1});
  an(CH,.05);dreh([[-1,3.9,4.7],[4,5.4,7],[8.4,6,8.6,-.4],[11.4,4,5.6,-.8]],{c:P.haut,n:10,sh:[.85,1.12]});kug(3.6,5.6,0,2.8,4,4.2,P.bauch,{n:8,m:5});
  // Fell: Kragen und Rueckenkamm aus Zotteln
  for(let i=0;i<9;i++){const w=i/9*TAU+.2;zo(CH,cos(w)*4-.6,11,sin(w)*5.4,cos(w)*4,-3.4-(i%2),sin(w)*4,2.3,i%2?P.haut2:P.haut)}for(const[x,y]of[[-4,10.6],[-5.2,7.4],[-4.8,4],[-3.6,1]])for(const s of SEI)zo(CH,x,y,s*1.6,-3.6,1.6,s*1.4,1.9,P.haut2);for(const s of SEI)for(const y of[2,4.8])zo(CH,1,y,s*6,-1,-3,s*1.6,1.6,P.haut2);
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.05);kug(0,.4,0,3.9,3.6,3.7,P.haut,{n:8,m:5});dreh([[1,2.9],[8,1.9]],{c:P.haut,n:7});zo(a,0,-1.6,s*1.4,-1,-3,s*3,1.9,P.haut2);zo(a,-1.6,2.4,s*1.6,-1.6,3,s*2,1.6,P.haut2);an(f,.05);dreh([[-.3,2.1],[4,2.8],[8.4,1.8]],{c:P.haut2,n:7});zo(f,-1.8,3,0,-3.4,-3,0,1.6,P.haut);zo(f,-1.8,5.6,0,-2.8,-3,0,1.3,P.haut);
   an(h,.05);kug(0,.4,0,2.3,2,2.3,P.haut2,{n:7,m:4});for(const z of[-1.6,-.55,.55,1.6])orte([.8,.8,z],E3(),()=>{an(h,.6);rohr([[0,0,0],[2.6,1.6,z*.3],[4.4,.4,z*.5]],[.75,.62,.05],P.a,4)})}
  // Kopf: lange Schnauze, spitze Ohren, gelbe Augen
  an(HD,.05);kug(0,4.6,0,4.4,3.9,4,P.haut,{n:9,m:6});rohr([[2,4,0],[6,3.4,0],[9.2,3,0]],[2.9,2.1,1.4],P.haut,7);kug(5.6,4.6,0,3.4,.8,1.3,P.bauch,{n:6,m:3});an(HD,.5);kug(9.8,3.9,0,1,.85,1.15,'#241c2c',{n:6,m:4});
  for(const s of SEI){an(HD,.05);dreh([[7,2,1.1,-1,s*2.4],[9.6,1.5,.8,-1.4,s*3],[13.4,.05,.05,-2.6,s*3.6]],{c:P.haut2,n:5});dreh([[7.4,.9,.8,-.2,s*2.6],[11.4,.05,.05,-1.2,s*3.3]],{c:P.stoff,n:4});an(HD);kug(3.1,5.6,s*2.2,1,.8,.9,'#1e1828',{n:6,m:3});an(HD,2);kug(3.8,5.6,s*2.2,.55,.55,.6,leucht(P.g),{n:6,m:3});an(HD);rohr([[4.4,6.2,s*1],[2.6,7,s*3.6]],[.7,.5],P.haut2,4);for(let i=0;i<3;i++)dorn(HD,[4.4+i*1.9,2.2,s*(1.8-i*.3)],[4.8+i*1.9,.4-(i===2?.7:0),s*(1.8-i*.3)],.5,P.a,0,3);zo(HD,-1,3,s*3.4,-2.6,-2.4,s*2,1.7,P.haut2)}
  an(ZUS+2,.05);rohr([[0,-.6,0],[4,-1,0],[7.4,-.4,0]],[2.2,1.6,.9],P.haut2,6);an(ZUS+2);kug(4,.1,0,3,.5,1.1,'#a83a54',{n:6,m:3});for(const s of SEI)for(const x of[4.4,6.6])dorn(ZUS+2,[x,-.2,s*1],[x+.3,1.5,s*1],.42,P.a,0,3);
  an(ZUS,.05);dreh([[-.6,1.2],[3.4,2],[6.4,2.1]],{c:P.haut,n:6});an(ZUS+1,.05);dreh([[-.4,2.1],[3.6,2.2],[8.6,.05]],{c:P.haut2,n:6})};

 // ============================================================ MOORHEILER: wandelnder Pilz im Moosmantel, breiter Fliegenpilzhut, Krummstab mit Moorlicht, Kroetenaugen
 // ZUS 0 Licht am Stab, 1..3 kleine Sporen, 4 Laterne am Stab
 D.twheiler={hh:10,ta:1.4,ha:9.4,kh:12,sh:[7.4,6],bm:5,oa:6,ua:6.4,hw:2.6,os:4.6,us:4.6,kn:1.4,ro:3,kl:4,takt:2.1,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,art:a,tk,setz}=x,g=aus(x),k=p.at|0,he=a==='a2'?z01(k/14)*(1-z01((k-38)/6)):0,wu=a==='a1'?1+.6*z01(k/18)*(1-z01((k-20)/6)):1,o=add(x.wr,add(mul(x.Yw,16.6),mul(x.Xw,4.6))),R=rot(0,klemm(-x.vf*.3,-.6,.6)+.14*sin(tk*.1),.12*sin(tk*.08));
   setz(ZUS+4,R,o);lo(x,ZUS,add(o,ap(R,[0,-4.8,0])),g*wu*(1+he*.9),0);
   for(let i=0;i<3;i++){const w=tk*.05+i*2.1,r=7.4+he*4+1.2*sin(tk*.07+i);setz(ZUS+1+i,gross(E3(),Math.max(.02,g*(.8+he*.9))),add(x.ko,[cos(w)*r,3+1.6*sin(tk*.09+i*2)+he*5,sin(w)*r]))}saum(x)}};
 leute('twheiler',{b:3.4,g:4.6,hs:2.2,tief:46,wank:1.1,t:.05,I:{H:[0,-1,0],y:[-.12,.1,0],c:[-.08,.22,0],n:[.1,-.2,0],R:[6.4,-1,8],L:[5,-5,-6.4],W:[.1,1,.06],E:[1,0,0],A:[-2,0,3.4,0],B:[2,0,-3.4,0]},
  hieb:[[{H:[-2,.4,0],y:[-.5,-.1,0],c:[-.5,-.16,0],R:[-3,6,8],L:[8,3,-5],W:[-.5,.86,.1]},{H:[3,-1.4,0],y:[.4,.2,0],c:[.4,.36,0],R:[11,1,3],L:[-2,-2,-8],W:[.8,.6,0],A:[-4,0,3.4,.3],B:[5,0,-3.4,0]}]],
  ma:{a1:(k,S,w,I,m)=>spur([[0,S.von||I],[16,m({H:[-2.2,.8,0],y:[-.5,-.1,0],c:[-.5,-.2,0],n:[.4,-.3,0],R:[-3,8,8],L:[9,4,-5],W:[-.6,.8,.1],s:[1.05,0,0]}),auf],[20,m({H:[3.4,-1.6,0],y:[.4,.24,0],c:[.44,.42,0],n:[-.2,-.4,0],R:[12,1,2],L:[-2,-3,-8],W:[.86,.5,0],A:[-4,0,3.4,.3],B:[5,0,-3.4,0],s:[.95,0,0]}),ab],[30,I]],k),
   a2:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[12,m({H:[0,2,0],y:[0,-.1,0],c:[0,-.24,0],n:[0,-.4,0],R:[4,12,7],L:[4,11,-8],W:[.04,1,.02],s:[1.06,0,0]}),auf],[34,m({H:[0,2.2,0],y:[0,-.1,0],c:[0,-.26,0],n:[0,-.4,0],R:[4,13,7],L:[4,12,-8],W:[.04,1,.02],s:[1.06,0,0]})],[38,m({H:[0,-2.4,0],y:[0,.2,0],c:[0,.36,0],n:[0,-.3,0],R:[8,-2,7],L:[8,-3,-7],W:[.04,1,.02],s:[.92,0,0]}),ab],[44,I]],k),k<36?{H:[0,.6*sin(k*.5),0],n:[0,0,.1*sin(k*.35)]}:{})}});
 FIG.twheiler=C=>{const P=C.P;
  for(const f of[FTR,FTL]){an(f,.1);dreh([[-1.6,3,2.4,1],[.4,2,1.8,.3]],{c:P.haut2,n:7});for(const z of[-1.3,0,1.3])kug(3.4,-1,z,1,.8,.7,P.haut,{n:5,m:3})}
  robe(P,9,4.8,7.4,P.stoff,0,2.8);for(let i=0;i<4;i++)for(const[u,y]of[[-.4,-4],[.45,-6.6]]){an(CRE+i);kug(cos(u)*6.2,y,sin(u)*6.2,1.3,.9,1.6,i%2?P.m2:'#8ab05c',{n:5,m:3})}   // Moospolster
  an(HIP,.2);rohr([[4.8,.6,-3],[5.4,0,0],[4.8,.6,3]],.7,P.haut2,4);
  an(CH);dreh([[-1,4.4,5],[4,5,6.2],[8,4.8,6.4],[10,3,4]],{c:P.stoff,n:9,sh:[.85,1.12]});for(const[x,y,z,r]of[[-3,8.6,3.6,2.6],[-3,8.6,-3.6,2.6],[1.6,9,4.6,1.9],[1.6,9,-4.6,1.9],[-4.4,4.4,0,2.8]])fels(CH,x,y,z,r,r*.7,r,z>0?'#8ab05c':P.m2,0,6,3);
  for(const[z,r]of[[4.9,1.5],[-5.4,1.2]]){an(CH);rohr([[-1,9.6,z],[-1.6,12.4,z*1.15]],[.55,.45],P.bauch,4);dreh([[12,r*1.2,r*1.2,-1.6,z*1.15],[13.2,r*.7,r*.7,-1.6,z*1.15],[13.6,.1,.1,-1.6,z*1.15]],{c:P.kalt,n:6})}
  for(const z of[-2.4,-.8,.8,2.4])dorn(CH,[5,6.4,z],[5.6,3.4,z*1.1],.7,P.bauch,.1,3);
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a);dreh([[-.6,2.2],[6,2]],{c:P.stoff,n:6});an(f);dreh([[-.4,2],[4.4,3.3]],{c:P.stoff,n:6,auf:1});for(const w of[0,2.1,4.2])dorn(f,[cos(w)*2.8,4,sin(w)*2.8],[cos(w)*3.8,7,sin(w)*3.8],1.2,P.m2,0,3);an(f,.1);dreh([[1.6,1.3],[6.4,1.2]],{c:P.haut,n:5});an(h,.1);kug(0,0,0,1.7,1.6,1.7,P.haut,{n:6,m:4});for(const z of[-.9,.1,1.1])kug(1.6,.5,z,.8,.7,.55,P.haut,{n:5,m:3})}
  // Kopf: Pilzstiel mit breitem Maul und Glubschaugen, darauf der Hut mit hellen Tupfen und Lamellen
  an(HD,.1);dreh([[-1,3.9,4],[2,4.6,4.9],[5.4,3.8,4]],{c:P.bauch,n:10});an(HD);rohr([[3.7,1.2,-2.7],[4.8,.7,0],[3.7,1.2,2.7]],[.3,.55,.3],'#4a2c3a',4);for(const s of SEI){an(HD,.1);kug(3.7,4,s*2.3,1.6,1.7,1.6,P.haut,{n:7,m:5});an(HD,2);kug(4.8,4.1,s*2.4,.6,1.05,1,leucht(P.g),{n:7,m:4});an(HD);kug(5.3,4.1,s*2.4,.25,.75,.32,'#30102a',{n:5,m:3});dorn(HD,[4.4,1.4,s*1.6],[4.8,2.8,s*1.6],.42,'#fffaf0',0,3)}
  orte([-.4,6.4,0],rot(0,-.1,.04),()=>{an(HD);dreh([[-1.6,3.8,3.9],[-.8,9.4,9.8]],{c:P.haut2,n:13,auf:1});an(HD,.35);dreh([[-1,9.7,10.1],[.6,9.5,9.9],[3.4,7.4,7.7],[5.6,4.2,4.4],[6.6,.2,.2]],{c:P.kalt,n:13,sh:[.9,1.08]});an(HD);for(const[w,r,y,g]of[[.2,8.2,2.2,1.5],[1.3,8,2.4,1.2],[2.4,8.2,2.2,1.6],[3.5,8.1,2.3,1.2],[4.5,8.2,2.2,1.5],[5.4,8,2.4,1.1],[.8,4.6,5.1,1.2],[2.9,4.6,5.1,1.3],[5,4.6,5.1,1.1]])kug(cos(w)*r,y,sin(w)*r*1.03,g,g*.6,g,'#fff4e0',{n:6,m:3})});
  // Krummstab, Laterne mit Moorlicht
  an(WPN,.1);rohr([[0,-13,0],[.5,-4,.4],[-.4,6,-.3],[0,14,0],[1,18.4,0],[3.6,19.4,0],[4.8,17,0]],[.9,1.05,1,1.1,1,.85,.4],P.haut2,5);for(const[y,s]of[[4,1],[10,-1]]){an(WPN);kug(0,y,s*1,1.1,.7,1.1,P.kalt,{n:5,m:3})}
  const L=ZUS+4;an(L,.8);rohr([[0,.4,0],[0,-1.6,0]],.24,P.a,3);dreh([[-1.4,.3],[-2.2,2],[-2.6,2.1]],{c:P.a,n:6});dreh([[-6.4,2],[-7,1.8],[-7.3,.5]],{c:P.a,n:6});for(let i=0;i<4;i++){const w=i/4*TAU+.78;rohr([[cos(w)*1.8,-2.4,sin(w)*1.8],[cos(w)*1.8,-6.6,sin(w)*1.8]],.26,P.a,3)}
  flamme(ZUS,3.4,1.2,P,{y:-1.2,n:5});for(let i=0;i<3;i++){an(ZUS+1+i,2);kug(0,0,0,.6,.6,.6,leucht(P.g),{n:5,m:3})}};

 // ============================================================ KNOCHENSCHUETZE: Skelett mit Kapuze und grossem Knochenbogen, violette Augen, Koecher
 // ZUS 0 Bogen, 1 2 Sehne oben und unten, 3 Pfeil (2 = gespannt), 4 5 Kapuzenzipfel
 const BT=[[-4.4,13.4,0],[-4.4,-13.4,0]];
 D.twschuetze={hh:12,ta:1.4,ha:9.6,kh:11,sh:[7.6,5.6],bm:3.4,oa:7,ua:7.2,hw:2,os:6,us:6.2,kn:1.6,ro:2,kl:2,takt:2.6,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz}=x,k=p.at|0,q=p.mv||{s:20,a:3,r:14},los=a==='a1'?28:a==='a2'?36:a==='light'?q.s:0,zi=los?k<los?auf(z01((k-5)/(los*.55))):0:0,da=los&&k<los+8?k<los?1:0:1;
   const vor=ap(x.Mc,[1,0,0]),ri=nrm(mi([.42,.86,.1].map((v,i)=>v+vor[i]*.3),sub(x.wl,x.wr),los&&k<los+8?auf(z01(k/8)):0)),z=quer(ap(x.Mc,[0,.35,-1]),ri),up=crs(z,ri),X=ri;
   // Im Ziel steht der Bogen senkrecht zur Pfeilbahn, sonst haengt er schraeg an der Hand
   const Y=nrm(quer(los?[0,1,-.25]:up,X)),Z=crs(X,Y);setz(ZUS,[X,Y,Z],x.wl);const M=[X,Y,Z],pk=l=>add(x.wl,ap(M,l)),T0=pk(BT[0]),T1=pk(BT[1]),ruh=pk([-4.4,.0,0]),n=mi(ruh,x.wr,zi);if(los&&k>=los&&k<los+6)n[1]+=.8*sin(k*2.6);
   for(const[i,T]of[[1,T0],[2,T1]]){const d=sub(n,T),l=Math.max(.5,Math.hypot(...d)),V=mul(d,1/l);let H=quer(Z,V);setz(ZUS+i,[H,mul(V,l),crs(H,V)],T)}
   seg(setz,ZUS+3,los&&k<los?n:add(x.wr,[0,-1,0]),los&&k<los?pk([4,0,0]):add(x.wr,ap(x.Mc,[8,-3,3])));if(!da)setz(ZUS+3,gross(E3(),.02),x.wr);
   for(const[i,s]of[[4,1],[5,-1]])setz(ZUS+i,mm(x.Mc,rot(0,klemm(-x.vf*.35,-.8,.2)+.08*sin(tk*.1+s),s*.1)),add(x.cb,ap(x.Mc,[-3,8.4,s*2])))}};
 {const ZI={H:[-1,-.4,0],y:[-.9,0,0],c:[-.55,-.04,0],n:[1.3,.02,0],R:[-2,3.4,5.4],L:[11,3.6,-7.6],A:[-5,0,3.4,.1],B:[5,0,-2.6,0]},LO={H:[-1.8,-.4,0],y:[-.9,0,0],c:[-.55,-.1,0],n:[1.3,0,0],R:[-7,3.4,7.6],L:[11.4,3.8,-7.6],A:[-5,0,3.4,.1],B:[5,0,-2.6,0]};
 leute('twschuetze',{b:3,g:7,hs:3.4,tief:44,wank:.9,t:.07,I:{H:[0,-.8,0],y:[-.24,.06,0],c:[-.1,.14,0],n:[.24,-.12,0],R:[3,-6,6.4],L:[7,-3,-6.4],A:[-2.4,0,3,0],B:[2.4,0,-3,0]},hieb:[[ZI,LO]],
  ma:{a1:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[9,m(Object.assign({},ZI,{R:[6,3,-1]})),auf],[20,m(ZI),auf],[27.4,m(ZI)],[29,m(LO),ab],[36,I]],k),k>14&&k<28?{R:[.14*sin(k*1.9),.14*sin(k*2.3),0]}:{}),
   a2:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[10,m(Object.assign({},ZI,{H:[-1,-4,0],R:[6,3,-1]})),auf],[24,m(Object.assign({},ZI,{H:[-2,-5,0],s:[.96,0,0]})),auf],[35.4,m(Object.assign({},ZI,{H:[-2,-5,0],s:[.96,0,0]}))],[37,m(Object.assign({},LO,{H:[-3,-4.4,0]})),ab],[48,I]],k),k>16&&k<36?{R:[.24*sin(k*1.9),.24*sin(k*2.3),0]}:{})}})}
 FIG.twschuetze=C=>{const P=C.P,kn=(b,l,r,c=P.haut)=>{an(b,.25);dreh([[-.7,r*1.5],[.6,r*1.3],[1.4,r*.75],[l-1.4,r*.75],[l-.4,r*1.35],[l+.4,r*1.1]],{c,n:6})};
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){kn(t,6,1.2);kn(s,6.2,1.05);an(f,.2);dreh([[-1.4,3,1.5,1.3],[0,1.8,1.2,.4],[1,.9,.9,0]],{c:P.haut2,n:6})}
  an(HIP,.2);dreh([[-1.8,2.2,2.8],[0,2.9,4],[1.4,1.6,2.2]],{c:P.haut,n:8});fetz(TAB,0,.6,0,3,9,P.stoff);an(HIP,.5);dreh([[-.4,3.2,4.2],[1,3.1,4.1]],{c:P.m2,n:8,auf:1});an(HIP,1);kug(3.3,.3,0,.6,1,1.1,P.a,{n:6,m:3});
  // Brustkorb: Wirbelsaeule, vier Rippenpaare, dahinter dunkel
  an(CH,.2);rohr([[-1.4,-1,0],[-2,4,0],[-1,9,0]],[1,1.1,1],P.haut,5);an(CH);kug(-.2,5.2,0,2.3,3.5,3,P.m2,{n:7,m:4});for(let i=0;i<4;i++)for(const s of SEI){const y=2.2+i*1.75,r=3.4+(i>0?.7:0);an(CH,.25);rohr([[-1.8,y+.6,s*.8],[-.4,y+.5,s*r*1.1],[2.6,y-.2,s*r*.8],[3.4,y-.4,s*.6]],[.5,.62,.6,.4],P.haut,3)}rohr([[3.4,1.6,0],[3.7,7.6,0]],[.5,.8],P.haut,4);
  an(CH);dreh([[7,4.6,6.4,-.4],[9,3.6,5,-.6],[10.4,2.4,3]],{c:P.stoff,n:10,sh:[.85,1.12]});for(const[x,z]of[[3,2.6],[3.4,-1.4],[1,-5],[1,5.4]])fetz(CH,x,7.4,z,1.5,2.8,P.stoff);
  for(const b of[ZUS+4,ZUS+5])fetz(b,0,0,0,2.4,12,P.stoff);
  // Koecher
  orte([-4.6,5,2],rot(0,.1,.5),()=>{an(CH,.2);dreh([[-5,1.4],[5,1.9]],{c:P.m,n:7});an(CH,.8);dreh([[4.2,2],[5.2,2.1]],{c:P.a,n:7,auf:1});for(const[x,z]of[[.6,.4],[-.7,.5],[0,-.8]]){an(CH);rohr([[x,4,z],[x,8.4,z]],.24,P.haut2,3);dreh([[7,.2,.1,x,z],[8,.2,.8,x,z],[9.6,.1,.5,x,z]],{c:P.g,n:4})}});
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){kn(a,7,1.05);kn(f,7.2,.95);an(a,.3);kug(0,0,0,2.1,1.7,2.1,P.m,{n:7,m:4});an(h,.2);kug(0,0,0,1.1,1.1,1.1,P.haut,{n:5,m:3});for(const z of[-.7,.1,.9])rohr([[.4,.2,z],[2,.6,z*1.2]],[.42,.3],P.haut,3)}
  // Schaedel in der Kapuze
  an(HD,.2);kug(.4,5,0,3.7,3.8,3.5,P.haut,{n:9,m:6});dreh([[.4,1.7,1.9,1.7],[2.4,2,2.3,1.5]],{c:P.haut,n:7});an(HD);for(const s of SEI)kug(3.3,4.8,s*1.55,1.1,1.25,1.15,'#20142e',{n:7,m:4});dreh([[2.6,.3,.3,4],[3.7,.05,.05,4]],{c:'#20142e',n:4});for(let i=-1;i<=1;i++)rohr([[3.7,.6,i*.9],[3.8,1.9,i*.9]],.17,'#20142e',3);
  for(const s of SEI){an(HD,2);kug(4.1,4.8,s*1.55,.4,.6,.6,leucht(P.g),{n:6,m:3})}
  an(HD);dreh([[-1,4.6,5,-1.4],[4,4.7,4.9,-1.2],[8,3.7,3.8,-1.4],[10,1.8,1.9,-2.6],[10.8,.1,.1,-5.6]],{c:P.stoff,n:10,a0:.62,a1:5.66,auf:1,sh:[.85,1.12]});dreh([[8.4,3.5,3.6,-1.1],[10,1.8,1.9,-2.4]],{c:P.stoff,n:10,auf:1});
  // Bogen aus Rippen und Horn, Griff umwickelt
  an(ZUS,.4);rohr([[-4.4,13.4,0],[-2.6,11,0],[.6,7,0],[1.2,3,0],[0,0,0],[1.2,-3,0],[.6,-7,0],[-2.6,-11,0],[-4.4,-13.4,0]],[.3,.75,1,1.1,.9,1.1,1,.75,.3],P.haut,5);an(ZUS);dreh([[-1.8,1.25],[1.8,1.25]],{c:P.m2,n:6});for(const s of SEI){dorn(ZUS,[1,s*5.4,0],[3.6,s*7.4,0],.75,P.haut2,.3,4);dorn(ZUS,[-1.6,s*10,0],[.8,s*12,0],.6,P.haut2,.3,4);an(ZUS,2);kug(1,s*3.4,0,.6,.6,1.2,leucht(P.g),{n:5,m:3})}
  for(const b of[ZUS+1,ZUS+2]){an(b,2);rohr([[0,0,0],[0,1,0]],.18,'#e8dcff',3)}
  an(ZUS+3,.1);rohr([[0,-1,0],[0,15,0]],.3,P.haut2,4);an(ZUS+3,2);rohr([[0,14.4,0],[0,16,0],[0,19,0]],[.3,1,.05],leucht(P.g),4);for(const s of SEI){an(ZUS+3);dreh([[-1.6,.1,.5,0,s*.5],[.4,.12,.8,0,s*.6],[2,.1,.1,0,s*.2]],{c:P.g,n:4})}};

 // ============================================================ GRABGRAEBER: buckliger Totengraeber, Schlapphut, Laterne am Rucksack, riesiger Spaten. Graebt sich ein, dann wandert nur ein Erdhuegel
 // GND Huegel, ZUS 0 Laternenlicht, 1 Laterne, 2..4 fliegende Schollen, 5 Grabstein auf dem Huegel
 D.twgraeber={hh:10.6,ta:1.8,ha:10,kh:10,sh:[7.6,7],bm:4.6,oa:7,ua:7.2,hw:3.2,os:5,us:5.2,kn:2,ro:3,kl:2,zwei:-8,takt:2.3,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz}=x,k=p.at|0,g=aus(x),tf=S.v?Math.max(0,-S.v[O.s+2]):0,u=a==='sturm'?1:a==='a1'?z01((k-6)/20):a==='a2'?1-z01((k-8)/16):0,R=mm(x.Mc,rot(0,klemm(-x.vf*.3,-.7,.5)+.12*sin(tk*.09),.12*sin(tk*.07))),o=add(x.cb,ap(x.Mc,[-6.4,10.4,-3.4]));
   const la=a==='sturm'?.02:Math.max(.02,1);setz(ZUS+1,gross(R,la),o);lo(x,ZUS,add(o,ap(R,[0,-4.4,0])),a==='sturm'?.02:g);
   setz(GND,gross(rot(tk*(a==='sturm'?.02:0),0,0),Math.max(.02,u*(1+.06*sin(tk*.8)))),[0,tf,0]);
   for(let i=0;i<3;i++){const f=tk*.4+i*2.1,h=Math.max(0,sin(f));setz(ZUS+2+i,gross(rot(f,f*.7,0),Math.max(.02,u)),[cos(i*2.1+tk*.1)*7-u*2,tf+1+h*(a==='sturm'?6:10),sin(i*2.1+tk*.1)*7])}
   setz(ZUS+5,gross(rot(0,-.2+.12*sin(tk*.5),.12*sin(tk*.37)),a==='sturm'?1:.02),[-1,tf+1.6,0])}};
 leute('twgraeber',{b:4,g:6.4,hs:3.4,tief:44,wank:1.3,t:.055,I:{H:[0,-1.6,0],y:[-.3,.2,0],c:[-.16,.36,0],n:[.3,-.36,0],R:[6,-5,5],L:[5,-7,-5],W:[-.3,.92,.24],E:[.3,0,1],A:[-3.4,0,4,0],B:[3.6,0,-4,0]},
  hieb:[[{H:[-3,.6,0],y:[-.5,-.1,0],c:[-.5,-.24,0],R:[-3,10,5],L:[1,6,-4],W:[-.7,.7,.1],s:[1.05,0,0]},{H:[5,-3.4,0],y:[.2,.36,0],c:[.2,.5,0],n:[-.1,-.5,0],R:[12,-3,1],L:[5,-6,-2],W:[.86,.5,0],E:[-.5,.86,0],A:[-6,0,4.2,.4],B:[7,0,-4.2,0],s:[.93,0,0]}],
   [{H:[-2,-1.4,0],y:[-.7,.1,0],c:[-.6,.1,0],R:[-3,0,9],L:[3,-3,2],W:[-.5,.2,.84],E:[.86,0,.5]},{H:[4.6,-2.4,0],y:[.5,.2,0],c:[.6,.24,0],R:[10,-1,-3],L:[6,-3,-5],W:[.7,.05,-.72],E:[.7,0,.7],A:[-5,0,4.2,.4],B:[6,0,-4.2,0]}]],
  ma:{a1:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[6,m({H:[-1,1.4,0],c:[0,-.2,0],R:[4,8,4],L:[4,4,-4],W:[.1,-1,0],E:[0,0,1],s:[1.05,0,0]}),auf],[10,m({H:[2,-3.4,0],y:[0,.34,0],c:[0,.6,0],R:[8,-4,3],L:[5,0,-3],W:[.81,-.59,0],E:[0,0,1]}),ab],[30,m({H:[1,-4,0],y:[0,.3,0],c:[0,.7,0],n:[0,.2,0],R:[8,-4,3],L:[5,0,-3],W:[.81,-.59,0],E:[0,0,1]})]],k),{s:[0,0,-46*ab(z01((k-10)/20))],y:[k>10?.5*sin(k*.9):0,0,0]}),
   sturm:(k,S,w,I)=>plus(I,{s:[0,0,-60]}),
   a2:(k,S,w,I,m)=>plus(spur([[0,m({H:[0,0,0],c:[0,-.3,0],R:[2,14,5],L:[2,10,-5],W:[0,1,0]})],[9,m({H:[-1,3,0],y:[0,-.14,0],c:[0,-.44,0],n:[0,-.4,0],R:[-2,15,5],L:[1,11,-5],W:[-.5,.86,0],E:[.3,0,1],A:[-2,3,4,.4],B:[3,4,-4,.3],s:[1.08,0,0]}),auf],[14,m({H:[-1,3,0],y:[0,-.16,0],c:[0,-.46,0],n:[0,-.4,0],R:[-3,15,5],L:[1,11,-5],W:[-.6,.8,0],E:[.3,0,1],A:[-2,1,4,.4],B:[3,1,-4,.3],s:[1.08,0,0]})],[18,m({H:[5,-4,0],y:[0,.4,0],c:[0,.56,0],n:[0,-.5,0],R:[12,-7,2],L:[6,-7,-2],W:[.83,.55,0],E:[-.55,.83,0],A:[-6,0,4.4,.4],B:[6,0,-4.4,0],s:[.9,0,0]}),ab],[26,m({H:[4,-3.6,0],y:[0,.38,0],c:[0,.5,0],n:[0,-.4,0],R:[11,-7,2],L:[5,-7,-2],W:[.83,.5,0],E:[-.5,.83,0],A:[-6,0,4.4,.4],B:[6,0,-4.4,0]})]],k),{s:[0,0,-46*(1-auf(z01(k/8)))]}),
   a3:(k,S,w,I,m,t)=>plus(m({H:[0,-3.4,0],y:[0,.36,0],c:[0,.44,0],n:[0,.24,0],R:[8,-1,2],L:[4,1,-2],W:[.99,.05,.04],E:[0,0,1],A:[-4,0,4.4,.3],B:[4,0,-4.4,0]}),{H:[0,.7*sin(t*.2),0],c:[0,.07*sin(t*.2),0]})}});
 FIG.twgraeber=C=>{const P=C.P,ERD='#8c7058',ERD2='#b89a78';
  beineF(P,2.1,5,5.2,P.m2,P.m,P.m2,7);for(const s of[SHR,SHL]){an(s,.3);dreh([[2.4,2.6],[3.6,2.8]],{c:P.haut2,n:7,auf:1})}
  an(HIP);dreh([[-4,5.6,6.2],[0,4.6,5.2],[2.2,4.4,5]],{c:P.stoff,n:9,sh:[.85,1.1]});for(let i=0;i<7;i++){const w=i/7*TAU+.3;fetz(HIP,cos(w)*5,-3,sin(w)*5.6,1.9,3.6,P.stoff)}an(HIP,.4);dreh([[-.2,4.9,5.5],[1.4,4.7,5.3]],{c:P.m2,n:9,auf:1});an(HIP,1);kug(4.9,.6,0,.8,1.3,1.5,P.a,{n:6,m:3});
  an(CH);dreh([[-1,4.3,5],[3.4,5.2,6.4],[7.6,5.2,7.2,-.6],[10,3.4,4.8,-1.2]],{c:P.stoff,n:10,sh:[.86,1.12]});kug(-4,7.4,.4,4,4,5.4,P.stoff,{n:8,m:5});an(CH);dreh([[-1,.4,1.6,4.6],[5,.5,1.8,5.2],[8.4,.5,1.4,4.6]],{c:P.bauch,n:5});for(const y of[.6,3,5.4]){an(CH,1);kug(5.6,y,0,.35,.5,.5,P.a,{n:5,m:3})}
  an(CH,.2);rohr([[3.6,10,-4.6],[6,5,-1],[4.4,0,4.4]],.8,P.m,4);   // Riemen
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a);dreh([[-1,2.7],[3,2.7],[7,2]],{c:P.stoff,n:7});an(f);dreh([[-.4,2],[2.4,2.3]],{c:P.stoff,n:7});an(f,.1);dreh([[2,1.7],[7.2,1.6]],{c:P.haut,n:6});an(h,.1);kug(0,0,0,2.3,2.1,2.3,P.haut,{n:7,m:4});for(const z of[-1.3,0,1.3])dorn(h,[1.4,.6,z],[3.6,1,z*1.2],.65,P.haut2,.2,4)}
  // Kopf: breites Kinn, Hauer, Schlapphut
  an(HD,.1);kug(.4,4,0,4,3.8,4,P.haut,{n:9,m:6});kug(1.8,1,0,3.2,1.8,3.4,P.haut,{n:8,m:4});kug(4.4,3.4,0,1.3,1.1,1.1,P.haut2,{n:6,m:4});an(HD);rohr([[4,1.4,-2.2],[4.8,1,0],[4,1.4,2.2]],[.25,.5,.25],'#3a2428',3);for(const s of SEI){dorn(HD,[4.4,1,s*1.5],[4.9,3,s*1.7],.5,'#fff6e2',0,3);an(HD);kug(3.5,4.9,s*1.9,.9,.85,1.1,'#241c28',{n:6,m:3});an(HD,2);kug(4.2,4.9,s*1.9,.4,.55,.6,leucht(P.g),{n:6,m:3});an(HD,.1);kug(-.2,3.8,s*4,.9,1.5,.7,P.haut2,{n:5,m:3})}
  orte([-.2,6,0],rot(0,-.06,-.08),()=>{an(HD);dreh([[-.7,8.2,7.8],[.1,7.4,7],[.9,4.5,4.4]],{c:P.m2,n:11,sh:[.8,1.2]});dreh([[-.7,8.2,7.8],[-.2,3.6,3.6]],{c:P.m2,n:11,auf:1});dreh([[.4,4.6,4.5],[4,4.2,4],[5.4,3,2.8,-.4],[5.8,.2,.2,-.4]],{c:P.m,n:9,sh:[.85,1.12]});an(HD);dreh([[.7,4.75,4.65],[2.1,4.6,4.5]],{c:P.haut2,n:9,auf:1})});
  // Laterne am Haken ueber der Schulter
  an(CH,.3);rohr([[-4,6,-3],[-6,11.4,-3.4],[-6.4,10.6,-3.4]],[.6,.5,.3],P.m,4);{const b=ZUS+1;an(b,.8);rohr([[0,.2,0],[0,-1.4,0]],.22,P.a,3);dreh([[-1.2,.3],[-2,1.8],[-2.4,1.9]],{c:P.m2,n:6});dreh([[-5.8,1.8],[-6.4,1.7],[-6.6,.4]],{c:P.m2,n:6});for(let i=0;i<4;i++){const w=i/4*TAU+.78;rohr([[cos(w)*1.6,-2.2,sin(w)*1.6],[cos(w)*1.6,-6,sin(w)*1.6]],.24,P.m2,3)}}flamme(ZUS,2.8,1.1,P,{y:-1,n:5});
  // Spaten: langer Stiel, Quergriff, breites helles Blatt
  an(WPN,.1);rohr([[0,-10,0],[0,18,0]],.85,P.m,6);rohr([[0,-10,-2.6],[0,-10,2.6]],.8,P.m,5);an(WPN,.9);dreh([[15,1.2,1.2],[17.4,1.4,1.3]],{c:P.m2,n:6});dreh([[17,3.8,.8],[18.4,4.7,.95],[24,4.7,.8],[27.6,3.2,.6],[30,.2,.2]],{c:P.a,n:6});rohr([[0,17,.7],[0,26,.7]],[.6,.2],P.m2,3);an(WPN);kug(1.4,25,.6,1.8,1.6,.5,ERD,{n:5,m:3});
  // Erdhuegel mit schiefem Grabkreuz
  an(GND);dreh([[-.4,11],[2,8.6],[4.2,4.8],[5,.3]],{c:ERD,n:10,sh:[.8,1.2]});for(let i=0;i<8;i++){const w=i/8*TAU,r=8.2+(i%2)*1.8;fels(GND,cos(w)*r,1+(i%3)*.6,sin(w)*r,2.6,2.1+(i%2)*.7,2.4,i%2?ERD2:ERD,.05,5,3)}for(let i=0;i<3;i++)fels(ZUS+2+i,0,0,0,1.6,1.2,1.4,i%2?ERD2:ERD,.05,5,3);
  an(ZUS+5,.1);rohr([[0,0,0],[0,12,0]],[1.2,1],P.bauch,4);rohr([[0,8.6,-4],[0,8.6,4]],1,P.bauch,4);for(const s of SEI)fels(ZUS+5,1.4,1,s*2.4,1.1,.9,1.1,ERD2,.05,5,3)};

 // ============================================================ BAUMWAECHTER (Mini-Boss): lebender Baum, Rindenplatten, Astkrone mit wenigen Blaettern, hohles Gesicht voll Giftlicht, Wurzelfuesse
 // ZUS 0..2 Astkrone, 3 Unterkiefer, 4 5 Schulteraeste, 6 7 Kraehe und Irrlicht am Ast
 D.twwaechter={hh:12.4,ta:1.8,ha:15,kh:10,sh:[11.4,11],bm:6,oa:10,ua:10.6,hw:5,os:6,us:6,kn:2.4,ro:4,kl:4,takt:1.5,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz}=x,k=p.at|0,pk=l=>add(x.ko,ap(x.Mk,l)),be=a==='a2'||a==='a1'?.06*sin(k*1.3):0,w0=klemm(-x.vf*.2,-.3,.3);
   for(let i=0;i<3;i++)setz(ZUS+i,mm(x.Mk,rot(0,w0+[.0,-.1,.1][i]+.035*sin(tk*.05+i*2)+be,[0,.34,-.34][i]+.03*sin(tk*.043+i))),pk([-.8,8,[0,3,-3][i]]));
   const mu=a==='a1'?z01(k/12)*.7:a==='a2'?.6:a==='a3'?.3+.1*sin(tk*.2):a==='light'?.45:a==='ko'?.8:.12+.06*sin(tk*.08);setz(ZUS+3,mm(x.Mk,rot(0,mu*.6,0)),pk([1,1.4,0]));
   for(const[i,s]of[[4,1],[5,-1]])setz(ZUS+i,mm(x.Mc,rot(0,w0+.04*sin(tk*.06+s),s*.24)),add(x.cb,ap(x.Mc,[-2.4,13,s*8])));
   const q=add(x.cb,ap(x.Mc,[-3,28+.4*sin(tk*.2),14]));setz(ZUS+6,mm(rot(.4*sin(tk*.02),.08*sin(tk*.3),0),E3()),q)}};
 leute('twwaechter',{b:6,g:6.4,hs:3.6,tief:62,t:.035,wank:1.5,I:{H:[0,-1,0],y:[0,.08,0],c:[0,.16,0],n:[0,-.16,0],R:[6,-13,13],L:[6,-13,-13],A:[-2.6,0,6,0],B:[2.6,0,-6,0]},
  hieb:[[{H:[-3,1,0],y:[-.5,-.1,0],c:[-.5,-.16,0],n:[.4,0,0],R:[-6,8,16],L:[9,-10,-11],s:[1.03,0,0]},{H:[5,-2.4,0],y:[.5,.2,0],c:[.6,.26,0],n:[-.3,-.2,0],R:[17,-6,-3],L:[-3,-10,-15],A:[-6,0,6.4,.3],B:[6,0,-6.4,0],s:[.97,0,0]}],
   [{H:[-3,1,0],y:[.5,-.1,0],c:[.5,-.16,0],n:[-.4,0,0],R:[9,-10,11],L:[-6,8,-16]},{H:[5,-2.4,0],y:[-.5,.2,0],c:[-.6,.26,0],n:[.3,-.2,0],R:[-3,-10,15],L:[17,-6,3],A:[6,0,6.4,0],B:[-6,0,-6.4,.3]}]],
  ma:{a1:(k,S,w,I,m)=>plus(spur([[0,S.von||I],[16,m({H:[-3,1.6,0],y:[-.3,-.16,0],c:[-.2,-.34,0],n:[.3,-.2,0],R:[-2,17,9],L:[8,-8,-13],s:[1.05,0,0]}),auf],[26,m({H:[-3.4,2,0],y:[-.34,-.18,0],c:[-.24,-.36,0],n:[.3,-.2,0],R:[-3,18,9],L:[8,-8,-13],s:[1.06,0,0]})],[31,m({H:[5,-6,0],y:[.3,.46,0],c:[.2,.6,0],n:[-.2,-.6,0],R:[16,-17,4],L:[-2,-10,-15],A:[-7,0,6.6,.4],B:[7,0,-6.6,0],s:[.88,0,0]}),ab],[38,m({H:[5,-5.6,0],y:[.3,.44,0],c:[.2,.58,0],n:[-.2,-.6,0],R:[16,-17,4],L:[-2,-10,-15],A:[-7,0,6.6,.4],B:[7,0,-6.6,0],s:[.9,0,0]})],[44,I]],k),k>31&&k<39?{H:[.4*sin(k*2),0,.4*sin(k*2.6)]}:{}),
   a2:(k,S,w,I,m)=>spur([[0,S.von||I],[12,m({H:[-1,2,2],y:[0,-.1,.12],c:[0,-.16,.08],R:[2,6,15],L:[2,6,-15],A:[0,8,6,.2],B:[0,0,-6,0],s:[1.03,0,0]}),auf],[24,m({H:[-1.4,3,2.4],y:[0,-.14,.14],c:[0,-.2,.1],R:[0,9,15],L:[0,9,-15],A:[1,11,6,.3],B:[0,0,-6,0],s:[1.05,0,0]})],[28,m({H:[3,-5,0],y:[0,.34,-.04],c:[0,.44,0],n:[0,-.5,0],R:[10,-12,14],L:[10,-12,-14],A:[5,0,6.6,0],B:[-3,0,-6.6,0],s:[.87,0,0]}),ab],[33,m({H:[3,-4.4,0],y:[0,.3,0],c:[0,.4,0],n:[0,-.4,0],R:[10,-12,14],L:[10,-12,-14],A:[5,0,6.6,0],B:[-3,0,-6.6,0],s:[.92,0,0]})],[38,I]],k),
   a3:(k,S,w,I,m,t)=>plus(mi(S.von||I,m({H:[1,-4,0],y:[0,.34,0],c:[0,.46,0],n:[0,.24,0],R:[9,-17,11],L:[9,-17,-11],A:[-3,0,6.6,0],B:[3,0,-6.6,0]}),auf(z01(k/8))),{H:[0,.7*sin(t*.12),0],c:[0,.05*sin(t*.12),.03*sin(t*.07)]})},
  K1:{H:[-3,1,0],R:[-2,8,15],L:[-2,8,-15],s:[1.03,.34,2]},K2:{H:[-2,-2,0],R:[-2,0,18],L:[0,2,-17],s:[.92,1.5,6]}});
 FIG.twwaechter=C=>{const P=C.P,ast=(b,L,r,c=P.haut)=>{an(b,.1);rohr(L,r,c,5)},blatt=(b,x,y,z,r,c)=>{an(b,.1);kug(x,y,z,r,r*.55,r*1.05,c,{n:6,m:3})};
  for(const[t,s,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){an(t,.1);dreh([[-1,4],[3,4.2],[6,3.2]],{c:P.haut2,n:7,sh:[.8,1.15]});an(s,.1);dreh([[-.6,3.3],[3,3.6],[6,4.2]],{c:P.haut,n:7,sh:[.8,1.15]});rohr([[2.6,-.4,0],[4,2,0],[3.4,6,0]],[.7,1,.6],P.m2,4);for(const[w,l]of[[0,6.4],[.8,5.4],[-.8,5.4],[2.2,5],[-2.2,5]])ast(f,[[cos(w)*1.6,1.6,sin(w)*1.8],[cos(w)*l*.6,.2,sin(w)*l*.65],[cos(w)*l,-1.6,sin(w)*l*1.05]],[2,1.5,.2],abs(w)>2?P.haut2:P.haut)}
  // Stamm: Knorren, helle Rindenplatten, Moos, Glutloch in der Brust
  an(HIP,.1);dreh([[-3.6,5.2,6],[0,5.6,6.4],[3,5.4,6]],{c:P.haut2,n:9,sh:[.8,1.15]});for(const[w,l]of[[.3,6],[1.5,5],[-1.2,5.6],[2.6,5],[-2.6,5]])ast(HIP,[[cos(w)*5,1,sin(w)*5.6],[cos(w)*6.6,-3,sin(w)*7.4],[cos(w)*6,-3-l*.6,sin(w)*7]],[1.4,1.1,.1],P.m2);
  an(CH,.1);dreh([[-1,5.4,6.2],[4,6.4,7.8],[9.4,7.4,10],[13.4,6,8.6],[15.4,3.4,5]],{c:P.haut2,n:11,sh:[.78,1.18]});
  for(const[x,y,z,a,h,t,c]of[[5.4,10.8,4.6,2.6,3.6,3.6,P.haut],[5.4,10.8,-4.6,2.6,3.6,3.6,P.haut],[5.2,2.6,3.6,2,3.2,2.6,P.m],[5.2,2.6,-3.6,2,3.2,2.6,P.m],[-4.6,9,0,3.6,6,7.4,P.haut],[0,7,8,3.6,5.4,2.2,P.m],[0,7,-8,3.6,5.4,2.2,P.m]])fels(CH,x,y,z,a,h,t,c,.15,7,4);
  an(CH);kug(6.8,6.6,0,1.5,2.8,2.3,'#2a1c28',{n:8,m:5});an(CH,2);kug(7.6,6.5,0,.9,1.9,1.4,leucht(P.g),{n:7,m:4});for(const L of[[[7.4,9.4,.6],[7.8,11.4,1.6],[6.4,13.4,1.4]],[[7.2,4,-.6],[6.8,2,-1.4],[6,0,-.8]],[[7,7,2.2],[6.6,7.6,4.4],[5.4,6.6,6.6]]])riss(CH,L,P.g,.42);
  for(const[x,y,z,r]of[[-1,14.4,7,3.6],[-2,14.6,-7,3.4],[-5,12.6,2,3.2],[2,14.6,-5,2.2]])blatt(CH,x,y,z,r,P.stoff);
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.1);dreh([[-1,3.6],[4,3],[10,2.6]],{c:P.haut2,n:7,sh:[.8,1.15]});fels(a,0,.6,s*.8,4.4,3.8,4.2,P.haut,.15,7,4);an(f,.1);dreh([[-.6,2.8],[4,3.6],[8,4.2],[10.6,3.6]],{c:P.haut,n:8,sh:[.8,1.15]});ast(f,[[-2,4,s*1.4],[-5,1.6,s*3.4],[-6,-2,s*4.4]],[1.4,1,.1],P.m2);ast(f,[[-2.6,7,0],[-6,5.4,s*1]],[1.3,.1],P.m2);riss(f,[[3.4,1.4,0],[4.1,5,s*1],[4,9,0]],P.g,.42);
   an(h,.1);kug(0,.4,0,3.9,3.4,3.9,P.haut2,{n:7,m:4});for(const[z,l]of[[-2.6,5.4],[-.8,6.4],[1,6.4],[2.8,5.4]])ast(h,[[1.6,.8,z],[4,2.4,z*1.3],[l,1.4+l*.2,z*1.5]],[1.35,1.05,.12]);ast(h,[[-1,1,s*-2.4],[1,3.6,s*-4.4],[3,5,s*-4]],[1.2,.9,.1])}
  // Kopf: Baumstumpf mit hohlen Augen, Astnase, Kiefer
  an(HD,.1);dreh([[-2,4.6,5.2],[2,5,5.4],[6,5.2,5.4],[9,4.6,4.8],[9.6,3.4,3.6]],{c:P.haut,n:10,sh:[.8,1.16]});ast(HD,[[4.4,4.6,0],[8,4.2,.4],[10,5.4,.8]],[1.3,.9,.1],P.m);ast(HD,[[4.4,7.6,-4],[6,6.8,-1.4],[5.8,7.2,0],[6,6.8,1.4],[4.4,7.6,4]],[.7,1.2,.8,1.2,.7],P.m2);
  for(const s of SEI){an(HD);kug(4.5,5,s*2.4,1.3,1.7,1.6,'#24182a',{n:7,m:4});an(HD,2);kug(5.4,4.9,s*2.4,.6,1,.95,leucht(P.g2),{n:7,m:4})}an(HD);kug(4,1.2,0,1.6,1.5,3.2,'#24182a',{n:8,m:4});an(HD,2);kug(4.2,1.2,0,1,.8,2,leucht(P.g),{n:7,m:3});for(const z of[-2.2,-.7,.8,2.2])dorn(HD,[5.4,2.4,z],[5.7,.8,z],.55,P.a,.1,3);
  an(ZUS+3,.1);kug(2.4,-1.8,0,3.8,1.7,4.2,P.haut2,{n:8,m:4});for(const z of[-2.4,-.8,.9,2.4])dorn(ZUS+3,[5.4,-1.4,z],[5.8,.6,z],.55,P.a,.1,3);for(const[z,l]of[[-1.6,5],[0,6.6],[1.6,5]])ast(ZUS+3,[[4,-2.6,z],[4.4,-2.6-l*.6,z*1.2],[3.4,-2.6-l,z]],[1,.7,.05],P.stoff);
  // Krone
  for(let i=0;i<3;i++){const b=ZUS+i,g=i?.86:1.1;ast(b,[[0,-1,0],[.4,5*g,.3],[-1,10*g,-.2],[.4,16*g,0]],[1.9,1.5,1,.1]);ast(b,[[.2,4*g,0],[3,8*g,2],[3.4,12*g,3.6]],[1.1,.8,.08]);ast(b,[[-.6,8*g,0],[-4,11*g,-2],[-4.6,15*g,-3]],[.9,.6,.08]);ast(b,[[.2,6*g,0],[-1,9*g,3.4],[.6,12*g,5]],[.8,.5,.06]);for(const[x,y,z,r]of[[3.4,12,3.6,2.2],[-4.6,14.4,-3,2],[.6,11.6,4.8,1.6]])blatt(b,x,y*g,z,r,x>2?P.kalt:P.stoff)}
  for(const[b,s]of[[ZUS+4,1],[ZUS+5,-1]]){ast(b,[[0,0,0],[-1,6,s*3],[0,11,s*5],[-2,16,s*6]],[2.1,1.6,1,.1]);ast(b,[[-.6,5,s*2.4],[3,9,s*4],[4,13,s*3]],[1.1,.8,.08]);ast(b,[[-.4,8,s*4],[-3.4,10,s*7.4]],[.9,.08]);blatt(b,4,12.6,s*3,2,P.kalt);blatt(b,-3.2,10,s*7.2,2,P.stoff)}
  // Kraehe schaut vom Ast
  {const b=ZUS+6;an(b);kug(0,0,0,2.4,1.7,1.6,'#34304a',{n:7,m:4});kug(1.8,1.8,0,1.3,1.2,1.1,'#34304a',{n:6,m:4});dorn(b,[2.6,1.8,0],[4.8,1.4,0],.5,'#f0b040',.1,4);dorn(b,[-1.6,.2,0],[-5,-.8,0],1.2,'#262238',0,3);an(b,2);for(const s of SEI)kug(2.6,2.2,s*.7,.3,.35,.3,leucht('#ff5a4a'),{n:4,m:3})}};

 // ============================================================ KOPFLOSER RITTER (Mini-Boss, Elite): dunkle Plattenruestung, violette Flamme am Hals, langer zerfetzter Umhang, Schaedelhelm in der linken Hand, gewaltiges Schwert
 // ZUS 0 Halsflamme, 1 Kopf in der Hand, 2 Flamme am Kopf, 3..6 Umhangbahnen (je zwei Glieder)
 D.twkopflos={hh:15.4,ta:2.6,ha:13.4,kh:8,sh:[10.6,10],bm:6,oa:8,ua:8.4,hw:3.8,os:7.6,us:8,kn:2.4,ro:5,kl:36,takt:1.8,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,dt}=x,k=p.at|0,g=aus(x),f=a==='sturm'?1.6:a==='anlauf'?1.2+.3*sin(k*.9):a==='a3'?.45:1,weg=a==='a2'&&k>=24;
   lo(x,ZUS,add(x.cb,ap(x.Mc,[-.4,13.6,0])),g*f,0,-.2);
   const M=mm(rot(Math.atan2(x.Mc[0][2],x.Mc[0][0])*-1,.06*sin(tk*.08),.08*sin(tk*.06)),E3()),o=add(x.wl,a==='a2'?[0,2.4,0]:[.6,-3.4,-.6]);setz(ZUS+1,gross(M,weg?.02:1),o);lo(x,ZUS+2,add(o,ap(M,[-1,5,0])),weg?.02:g*(a==='a2'?1+k/24:.8),2,-.2);
   const zi=klemm(x.vf*.42,-.2,1.05)+(a==='sturm'?.5:0);S.um=S.um===undefined?0:S.um+(zi-S.um)*Math.min(1,.15*dt);
   for(let i=0;i<2;i++){const s=i?-1:1,R=mm(x.Mc,rot(s*.1,PI*0+.12-S.um-.0+.05*sin(tk*.09+i),s*.05)),o0=add(x.cb,ap(x.Mc,[-6.8,11.4,s*3.6]));setz(ZUS+3+i*2,R,o0);const R1=mm(R,rot(0,-S.um*.3+.1*sin(tk*.11+i*1.3),0));let e=add(o0,ap(R,[0,-11.6,0]));setz(ZUS+4+i*2,R1,e)}}};
 leute('twkopflos',{b:5,g:8,hs:4.4,tief:58,t:.05,I:{H:[0,-1,0],y:[-.3,.04,0],c:[-.12,.06,0],n:[.3,0,0],R:[5,-7,9],L:[7,-3,-9],W:[.88,-.3,.36],E:[.4,1,0],A:[-4,0,5,0],B:[4,0,-5,0]},
  L:{H:[1,-1,0],c:[-.05,.14,0],R:[1,-7,10],L:[7,-3,-9],W:[-.86,-.32,.36]},
  hieb:[[{H:[-3,1,0],y:[-.6,-.1,0],c:[-.6,-.2,0],R:[-4,11,9],L:[9,-1,-8],W:[-.7,.7,.1],s:[1.04,0,0]},{H:[6,-3,0],y:[.4,.3,0],c:[.5,.36,0],R:[14,-5,1],L:[-1,-3,-11],W:[.94,-.32,0],E:[.32,.94,0],A:[-6,0,5.2,.4],B:[8,0,-5.2,0],s:[.95,0,0]}]],
  ma:{anlauf:(k,S,w,I,m)=>plus(mi(S.von||I,m({H:[-4,-4,0],y:[-.7,.24,0],c:[-.4,.2,0],R:[-5,3,10],L:[11,0,-7],W:[.88,.42,.2],E:[-.42,.9,0],A:[-7,0,5.4,.4],B:[6,0,-5.4,0],s:[.95,0,0]}),auf(z01(k/16))),{H:[.3*sin(k*1.4),.2*sin(k*.9),0],A:[2.4*Math.max(0,sin(k*.5)),1.6*Math.max(0,sin(k*.5)),0]}),
   sturm:(k,S,w,I,m)=>{const Z=beine(m({H:[4,-3,0],y:[-.3,.5,0],c:[-.1,.34,0],R:[9,3,7],L:[7,-1,-9],W:[.7,.71,.02],E:[-.71,.7,0],s:[1.02,0,0]}),k*.1,11,5.6,5,{v:1,vf:1,vs:0,sp:w.sp});return plus(Z,{H:[0,1.1*cos(k*1.26),0]})},
   // Rundhieb: tief ausholen, dann weiter flacher Bogen
   a1:(k,S,w,I,m)=>spur([[0,S.von||I],[16,m({H:[-2.4,-3,0],y:[-1,.1,0],c:[-.7,.1,0],R:[-6,1,11],L:[8,-1,-5],W:[-.6,.16,.78],E:[.8,0,.6],s:[.98,0,0]}),auf],[19,m({H:[-2.8,-3.2,0],y:[-1.05,.1,0],c:[-.75,.1,0],R:[-7,1,11],L:[8,-1,-5],W:[-.7,.16,.7],E:[.7,0,.7]})],[21,m({H:[3,-3.4,0],y:[-.1,.2,0],c:[.1,.2,0],R:[14,-1,6],L:[3,-2,-9],W:[.98,.02,.2],E:[.2,0,-1],A:[-6,0,5.4,.3],B:[7,0,-5.4,0]}),ab],[23.4,m({H:[4,-3.4,0],y:[.8,.2,0],c:[.7,.2,0],R:[9,-1,-9],L:[-3,-2,-11],W:[.3,.05,-.95],E:[.95,0,.3],A:[-6,0,5.4,.4],B:[7,0,-5.4,0]})],[30,I]],k),
   // Kopf holen, hinter die Schulter, werfen
   a2:(k,S,w,I,m)=>spur([[0,S.von||I],[12,m({H:[-1,1,0],y:[.4,-.06,0],c:[.5,-.2,0],R:[8,-6,8],L:[1,14,-8],W:[.5,-.8,.3],s:[1.04,0,0]}),auf],[21,m({H:[-3,1,0],y:[.7,-.1,0],c:[.7,-.3,0],R:[9,-4,7],L:[-7,12,-10],W:[.6,-.7,.3],s:[1.06,0,0]})],[25,m({H:[5,-2,0],y:[-.4,.24,0],c:[-.5,.34,0],R:[-2,-6,11],L:[14,3,-3],W:[-.2,-.95,.2],A:[6,0,5.2,0],B:[-5,0,-5.2,.4],s:[.96,0,0]}),ab],[31,m({H:[4,-2,0],y:[-.4,.22,0],c:[-.5,.32,0],R:[-2,-6,11],L:[12,-3,-2],W:[-.2,-.95,.2],A:[6,0,5.2,0],B:[-5,0,-5.2,.4]})],[40,I]],k),
   a3:(k,S,w,I,m,t)=>plus(mi(S.von||I,m({H:[-1,-7,0],y:[0,.3,0],c:[0,.4,0],R:[10,1,4],L:[4,-8,-8],W:[.92,.38,.02],E:[-.38,.92,0],A:[-7,0,5.4,.8],B:[5,0,-5.4,0]}),auf(z01(k/8))),{H:[0,.7*sin(t*.14),0],c:[0,.06*sin(t*.14),0]})},
  K2:{R:[-2,-2,15],L:[0,1,-14],W:[.1,.1,1]}});
 FIG.twkopflos=C=>{const P=C.P,ka=P.kalt;
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,.8);dreh([[-1,3.8,4],[3,4.1,4.2],[7.6,2.8]],{c:P.haut2,n:8});an(s,.9);dreh([[.4,2.9],[3,3.7,3.5],[8,2.5]],{c:P.m,n:8});kug(1.2,.2,0,2.8,2.7,2.8,P.haut,{n:7,m:4});dorn(s,[2.6,.4,0],[5.4,-2.4,0],1.2,ka,.9,4);an(f,.8);dreh([[-2.6,5.4,3,2.2],[-1,4.8,2.9,2],[1.2,2.7,2.6,.4]],{c:P.haut2,n:8})}
  an(HIP,.8);dreh([[-5,6.2,7.2],[-1,5.6,6.6],[2.4,5,6]],{c:P.haut2,n:9});for(const w of[-1.1,-.4,.4,1.1]){orte([cos(w)*5.4,-.4,sin(w)*6.4],rot(-w,-.16,0),()=>{an(HIP,.9);dreh([[-8,.3,1.4],[-6,.6,2.3],[0,.7,2.4]],{c:P.m,n:5})})}an(HIP,.9);dreh([[.2,6,7],[2.2,5.8,6.8]],{c:P.m2,n:9,auf:1});an(HIP,1);kug(6,1.2,0,1,1.9,2.2,P.a,{n:8,m:4});
  fetz(TAB,0,.4,0,3.6,12,P.stoff);
  // Brustpanzer mit Mittelgrat, Goldrand und Rissen aus violettem Licht
  an(CH,.9);dreh([[-1,5,6],[3,6.2,7.6],[8,7,9.2],[11.4,5.8,7.8],[13,4.2,5.4]],{c:P.m,n:11,sh:[.84,1.12]});an(CH,1);rohr([[5.6,-.6,0],[7.4,4,0],[7.8,8.4,0],[5.2,12.2,0]],[.4,.8,.9,.3],ka,4);for(const s of SEI){an(CH,.9);kug(4.6,8,s*3.7,3,3,3.7,P.haut,{n:8,m:5});riss(CH,[[7.4,5,s*1.2],[6.8,3.4,s*3],[5.6,4,s*5.2]],P.g,.42)}
  an(CH,1);dreh([[12,5.2,6.4],[13.2,4.7,5.6],[14.6,4.9,5.6]],{c:P.a,n:11,auf:1});an(CH);dreh([[14.5,4.5,5.2],[12.6,3,3.4],[12.5,.1,.1]],{c:'#1a1026',n:9});   // leerer Kragen
  an(CH,2);kug(0,12.9,0,2.6,.8,3,leucht(P.g2),{n:8,m:3});
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.8);dreh([[-.6,3],[8,2.4]],{c:P.haut2,n:7});an(a,.95);kug(0,0,s*.8,5.4,4.4,5.4,P.m,{n:9,m:5});dreh([[1.4,5.2,5.4],[2.8,5,5.2]],{c:P.a,n:9,auf:1});for(const[x,l]of[[-2.4,6],[1,8],[3.8,5.4]])dorn(a,[x,-2,s*2.4],[x*1.5,-3-l*.6,s*(3+l)],1.5,ka,.9,5);
   an(f,.9);dreh([[-.2,2.5],[3.6,3.7],[8.4,2.6]],{c:P.m,n:8});dorn(f,[-2.2,3,s*1],[-6.4,-1,s*2.6],1.3,ka,.9,4);an(h,.8);kug(0,0,0,2.9,2.7,2.9,P.haut2,{n:7,m:4})}
  flamme(ZUS,13,3.5,P,{nei:2.4,n:8});for(const[z,h]of[[2.6,8],[-2.6,7]])flamme(ZUS,h,1.8,P,{nei:2,z,y:-.6,klein:1,n:5});
  // Kopf in der Hand: Helm mit Schaedel darin, Federbusch als Flamme
  {const b=ZUS+1;an(b,.2);kug(.4,.6,0,3.5,3.8,3.4,ka,{n:9,m:6});dreh([[-4,1.8,2,1.6],[-1.6,2.1,2.4,1.4]],{c:P.bauch,n:7});an(b,.95);dreh([[-2.6,4.3,4.4,-1],[1.4,4.7,4.8,-.8],[4.4,3.6,3.8,-.6],[6,.4,.4,-.6]],{c:P.m,n:10,a0:.72,a1:5.56,sh:[.85,1.12]});dreh([[2.6,4.5,4.6,-.5],[4.6,3.5,3.7,-.5],[6,.4,.4,-.6]],{c:P.m,n:10});an(b,1);rohr([[4.2,3,-3],[5,2.6,0],[4.2,3,3]],[.5,.9,.5],P.a,4);rohr([[4.6,3,0],[2.4,6.2,0],[-3,5.4,0],[-5.4,1,0]],[.5,.9,.9,.3],P.a,4);
   for(const s of SEI){an(b);kug(3.2,.7,s*1.5,1.1,1.2,1.2,'#1a1026',{n:7,m:4});an(b,2);kug(4,.7,s*1.5,.45,.7,.7,leucht(P.g2),{n:6,m:3});an(b,.8);rohr([[-.6,3.4,s*4],[-1,6.4,s*7],[1,10,s*7.4]],[1.3,1,.05],ka,5)}for(let i=-1;i<=1;i++){an(b);rohr([[3.7,-3.4,i*.9],[3.8,-1.8,i*.9]],.18,'#1a1026',3)}flamme(ZUS+2,6.4,1.7,P,{nei:2.4,klein:1})}
  // Umhang: zwei Bahnen mit zerfetztem Saum
  for(let i=0;i<2;i++){const s=i?-1:1,b=ZUS+3+i*2;an(b);dreh([[-12.4,.5,5.6,-.6],[-6,.7,5,-.4],[.6,.8,3.8]],{c:P.stoff,n:6,sh:[.8,1.12]});an(b+1);dreh([[-7,.4,5.2,-.4],[.6,.5,5.7]],{c:P.stoff,n:6,sh:[.8,1.12]});for(const z of[-3.8,-1.3,1.3,3.8])dorn(b+1,[-.4,-6.4,z],[-.6,-10.6-(abs(z)<2?2.4:0),z*1.1],1.6,P.stoff,0,3)}
  // Schwert: breit, gezackt, mit violetter Ader
  an(WPN);dreh([[-8,1.1],[3,1.15]],{c:'#33263c',n:7});for(const y of[-5.6,-2.6,.4])dreh([[y,1.4],[y+.9,1.4]],{c:P.a,n:6,auf:1});an(WPN,1);kug(0,-9.4,0,2,1.9,2,P.a,{n:7,m:5});rohr([[-8,6,0],[-5,3.4,0],[0,3.4,0],[5,3.4,0],[8,6,0]],[.2,1.3,1.8,1.3,.2],P.a,5);an(WPN,.95);dreh([[4,3.6,1.1],[12,3.9,1.05],[14,4.9,1],[16,3.7,1],[24,3.8,.95],[26,4.8,.9],[28,3.5,.9],[36,2.8,.7],[43,.1,.1]],{c:ka,n:4,sh:[.82,1.12]});for(const s of SEI)riss(WPN,[[0,6,s*1.15],[.5,14,s*1.1],[-.4,22,s*1.05],[.3,30,s*.95],[0,38,s*.6]],P.g,.55)};

 // ============================================================ ANMELDEN beim Knechte-Weg (H3D.ally). Mini-Boss = groesserer Radius a.r, die Figur waechst mit
 const GR={twzombie:.86,twspinne:.84,twirrlicht:.84,twhexe:.88,twwolf:.86,twheiler:.86,twschuetze:.88,twgraeber:.88,twwaechter:.92,twkopflos:.8},BALK={twzombie:.7,twspinne:.5,twirrlicht:.66,twhexe:1.02,twwolf:.84,twheiler:.94,twschuetze:.9,twgraeber:.84,twwaechter:1.06,twkopflos:.92};let bk=0;
 const balken=()=>{if(!bk&&typeof MHB!=='undefined'){bk=1;Object.assign(MHB,BALK)}};
 const KN=kd=>{const F=a=>farben(kd,a.el),N={k:GR[kd],C:F,key:a=>F(a).key,
  h(a,h){balken();const ac=a.act,M=typeof MON!=='undefined'&&MON.W&&MON.W[a.art]||null,ws=M&&M.ws||16,tot=ac==='die'||ac==='rise'||ac==='hit';h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';h.mv=ac==='attack'?{s:ws,a:3,r:M&&M.wr||14}:null;h.ma=tot?'':a.ma||'';h.boss=0;h.wut=0;
   N.k=GR[kd]*(M&&a.r>M.r?Math.min(1.45,a.r/M.r):1)},
  al:a=>a.act!=='die'?1:klemm((30-a.at)/12,0,1),
  vor:V=>[0,1].map(el=>farben(kd,el))};return N};
 for(const kd of ARTEN){if(!FIG[kd])continue;W.neu(kd);const N=H3D.NEU[kd];if(N){N.kn=KN(kd);const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}}   // mon3: auf NIEDRIG ohne Umriss
 return{farben,GR,PAL,ARTEN}})();
