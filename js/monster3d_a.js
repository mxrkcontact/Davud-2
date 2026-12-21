// Fallen Thrones - SURVIVAL: Monster-Figuren der Welt Atlantis (Fischkrieger, Riesenkrabbe, Blitzaal, Tiefseeritter, Boss Kraken). Nur Bild, nie Spielregel
// =====================================================================================
// Gebaut wie Malachars Knechte (helden3d_k.js) im Baukasten helden3d_neu.js (H3N.W): Schluessel in D/BEW/FIG = a.kind (fisch, krabbe, aal, ritter, kraken).
// Gezeichnet ueber H3D.ally (arena3d.js). Was der Knechte-Weg dazu braucht, steht in H3D.NEU[kind].kn (Groesse, Farben, Elite, Haltung aus dem Monster-Objekt).
// Billig fuer das Handy: leichte Monster hoechstens 1200 Dreiecke und 14 Knochen, schwer 2500/20, Boss 6000/30. Kein Gesicht (GEF), keine Effekte (FX3), kein Saum.
// Krabbe, Aal und Kraken haben keine Menschenbeine: ihre Beine, Leiber und Arme sind freie Knochen, gesetzt in D[kind].zusatz.
// Varianten: URL ?m2=b (2 Fischkrieger, 3 Krabbe, 4 Aal, 5 Kraken a/b/c, 6 Tiefseeritter, 7 Tentakelschlag, 8 Tinte) oder localStorage davud_monster = {"m2":"b",...}.
// Ohne Angabe gilt die Empfehlung in STD. Umschalten im Spiel: MON3.setze('m2','b') (baut die Figur neu).
const MON3=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,ZUS,CRE,Q,add,sub,mul,nrm,quer,crs,ap,rot,orte,farb,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG,mix}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 // ---------------------------------------------------------- SCHALTER
 const STD={m2:'a',m3:'a',m4:'b',m5:'b',m6:'a',m7:'b',m8:'a'},VAR={};
 let LS={};try{LS=JSON.parse(localStorage.getItem('davud_monster')||'{}')||{}}catch(e){LS={}}
 const URLP=new URLSearchParams(location.search);for(const k in STD)VAR[k]=URLP.get(k)||LS[k]||STD[k];
 const VK={fisch:'m2',krabbe:'m3',aal:'m4',kraken:'m5',ritter:'m6'};
 function setze(k,w){VAR[k]=w;LS[k]=w;try{localStorage.setItem('davud_monster',JSON.stringify(LS))}catch(e){}}
 const an=(b,g=0)=>{W.K=b;W.GL=g};
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const seg=(setz,i,a,e,h=[0,1,0])=>{const Y=nrm(sub(e,a));let X=quer(h,Y);if(!(X[0]===X[0]))X=quer([1,0,0],Y);setz(i,[X,Y,crs(X,Y)],a)};
 // ---------------------------------------------------------- FARBEN je Monster und Variante. Elite: Goldruestung wie gegner_look.js (GOLD)
 const PAL={
  fisch:{a:{haut:'#2a8a84',haut2:'#1a5056',bauch:'#cfe8c4',flosse:'#e08a3a',m:'#c0a040',m2:'#7a5a20',a:'#ffd060',g:'#ffe27a',stoff:'#3a2a50',auge:'#fff6c0'},
         b:{haut:'#243a6a',haut2:'#141e3a',bauch:'#6a7aa0',flosse:'#3a5a8a',m:'#d8ceb0',m2:'#8a8064',a:'#7af0ff',g:'#7af0ff',stoff:'#4a2818',auge:'#7af0ff'}},
  krabbe:{a:{haut:'#d8562e',haut2:'#8a2a14',bauch:'#f0b088',flosse:'#6a2010',m:'#a03a1c',m2:'#5a1a0a',a:'#ffe0b0',g:'#ffd060',auge:'#111111'},
          b:{haut:'#4a3a7a',haut2:'#24183e',bauch:'#9a88c0',flosse:'#1a1230',m:'#6a5aa0',m2:'#2a1e48',a:'#c8f0ff',g:'#6ae8ff',auge:'#6ae8ff'}},
  aal:{a:{haut:'#2f8a58',haut2:'#1f5a38',bauch:'#c8e8a0',flosse:'#58c070',m:'#2a4a30',m2:'#102018',a:'#e8ff60',g:'#e8ff60',auge:'#ffea60'},
       b:{haut:'#1c3a78',haut2:'#0e1c40',bauch:'#8ab0e0',flosse:'#3a6ab8',m:'#1a2a4a',m2:'#0a1020',a:'#6af4ff',g:'#6af4ff',auge:'#ffffff'}},
  ritter:{a:{haut:'#3a8a8a',haut2:'#1a4048',bauch:'#cfe8c4',flosse:'#ff7a5a',m:'#4f8a9c',m2:'#203a48',a:'#ff7a5a',g:'#6af4ff',stoff:'#16343e',auge:'#6af4ff'},
          b:{haut:'#3a4a3a',haut2:'#1a221a',bauch:'#8a9a7a',flosse:'#c86a8a',m:'#3c4448',m2:'#1a1e22',a:'#e8d8b0',g:'#9aff6a',stoff:'#2a1a12',auge:'#9aff6a'}},
  kraken:{a:{haut:'#7a2a7a',haut2:'#4a124a',bauch:'#e8a0c8',flosse:'#8a3a8a',m:'#5a1a5a',m2:'#2a082a',a:'#ffb0d8',g:'#ffd040',auge:'#ffd040'},
          b:{haut:'#8a1a24',haut2:'#4a0810',bauch:'#e89a8a',flosse:'#a02a34',m:'#f08a5a',m2:'#5a2a1a',a:'#6af4ff',g:'#6af4ff',auge:'#6af4ff'},
          c:{haut:'#3a4a5a',haut2:'#1a2430',bauch:'#a8b8c0',flosse:'#4a5a6a',m:'#c8c0a0',m2:'#6a6450',a:'#ff8a4a',g:'#ff6a3a',auge:'#ff6a3a'}}};
 const GOLD={haut:'#e6b032',haut2:'#7a4a18',bauch:'#ffe9a0',m:'#f4c430',m2:'#a8701e',a:'#ffe27a',g:'#ffe27a',stoff:'#a01828'};
 const gold=P=>{const R={};for(const k in P)R[k]=P[k];R.haut=Q.mixh(P.haut,GOLD.haut,.68);R.haut2=Q.mixh(P.haut2,GOLD.haut2,.6);R.bauch=Q.mixh(P.bauch,GOLD.bauch,.5);R.flosse=Q.mixh(P.flosse,GOLD.m,.5);R.m=GOLD.m;R.m2=GOLD.m2;R.a=GOLD.a;R.g=GOLD.g;if(P.stoff)R.stoff=GOLD.stoff;return R};
 const CC=new Map();
 const farben=(kd,v,el,br)=>{const key=kd+v+(el?'+':'')+(br||'');let C=CC.get(key);if(C)return C;const P0=(PAL[kd][v]||PAL[kd].a);C={scale:1,v,el:!!el,br:br||0,P:el?gold(P0):P0,key};CC.set(key,C);return C};
 const vari=kd=>{const v=VAR[VK[kd]];return PAL[kd][v]?v:'a'};
 // Glanz und Leuchten
 const leucht=c=>Q.hot(c,1.4);

 // ============================================================ BEWEGUNGEN: Menschengestalt (Fischkrieger, Tiefseeritter), Spuren wie bei den Knechten
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 const mensch=(ci,ST,o)=>{const m=P=>flach(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[4,-5,9],L:[4,-5,-9],W:[.6,.6,.3],E:[.8,-.5,0],N:[.6,.1,-.8],A:[-2,0,4,0],B:[2,0,-4,0],s:[1,0,0]},ST,P)),I=m({}),f=o.f;
  // Stoss mit dem Dreizack: ausholen, vorstossen. Zweiter Schlag: von oben
  const S0=m({H:[-2.6,-1.6,0],y:[-.5,-.1,0],c:[-.6,-.16,0],n:[.3,.1,0],R:[-2*f,2*f,7*f],L:[7*f,0,-5*f],W:[.95,.15,.1],E:[0,1,0],A:[-6*f,0,o.b+1,0],B:[4*f,0,-o.b-1,0],s:[.97,0,0]}),
   S1=m({H:[4.6,-2.6,0],y:[.4,.28,0],c:[.5,.3,0],n:[-.3,-.1,0],R:[13*f,0,1],L:[9*f,-1,-3*f],W:[1,-.05,-.05],E:[0,1,0],A:[7*f,0,o.b,0],B:[-6*f,0,-o.b,.4],s:[.94,0,0]}),
   O0=m({H:[-1.6,-.6,0],y:[-.3,-.2,0],c:[-.4,-.3,0],n:[.2,.2,0],R:[1,11*f,5*f],L:[5*f,6*f,-5*f],W:[.4,.9,.1],E:[1,0,0],A:[-4*f,0,o.b,0],B:[3*f,0,-o.b,0],s:[1.04,0,0]}),
   O1=m({H:[4,-3.6,0],y:[.2,.4,0],c:[.3,.5,0],n:[-.2,-.3,0],R:[12*f,-3*f,2],L:[9*f,-4*f,-3*f],W:[.8,-.6,0],E:[1,0,0],A:[7*f,0,o.b,0],B:[-6*f,0,-o.b,.4],s:[.9,0,0]}),
   TR=m({H:[-3,-1.4,0],y:[.2,-.24,.1],c:[.3,-.3,.1],n:[.3,-.4,.1],R:[1,0,12*f],L:[1,2,-12*f],A:[-5*f,0,o.b,.2],B:[2*f,0,-o.b,-.3]}),
   K0=m({H:[-1,2,0],c:[0,-.4,0],n:[0,-.6,0],R:[-2,9*f,12*f],L:[-2,9*f,-12*f],W:[0,.6,.8],s:[1.08,0,0]}),K1=m({H:[0,-o.k,0],y:[.2,.3,.1],c:[.3,1.1,.16],n:[.4,.5,.2],R:[8*f,-2,10*f],L:[6*f,-1,-11*f],W:[.5,-.1,.8],A:[7*f,0,o.b+3,0],B:[4*f,0,-o.b-4,0],s:[.74,0,0]}),
   E0=m({H:[-1,-5,0],c:[.2,.5,0],n:[0,.4,0],R:[4*f,10*f,6*f],L:[6*f,10*f,-7*f],W:[.1,1,.1],s:[.96,0,0]}),SI=m({H:[0,1,0],c:[0,-.24,0],n:[0,-.5,0],R:[2,12*f,8*f],L:[6*f,4*f,-10*f],W:[.1,1,.1],s:[1.04,0,0]});
  BEW[ci]=(a,p,S,w)=>{const k=p.at,t=w.tk,b=sin(t*o.t),q=p.mv||{s:14,a:3,r:13},e=q.s+q.a+q.r;
   if(a==='steigt'){const u=klemm(k/24,0,1);return plus(spur([[0,E0],[16,E0],[25,SI,auf],[30,I]],k),{s:[0,0,-(1-auf(u))*o.h],H:[0,0,.5*sin(k*1.3)*(1-u)]})}   // taucht aus dem Wasser auf
   if(a==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f);return plus(beine(I,S.ph,o.w,o.w*.6,o.b,w),{H:[1,-.5+.6*cos(f*2),0],y:[-.13*c,.08,.04*d],c:[.2*c,.09,-.06*d],n:[0,-.1,.05*d],R:[-1.6*c*o.f,.6*d,0],L:[2*c*o.f,.6*d,0]})}
   if(a==='steh')return plus(I,{H:[0,.35*b,0],c:[0,.04*b,0],R:[0,.4*b,0],L:[0,.5*b,0],n:[.18*sin(t*.021),0,.06*sin(t*.033)]});
   if(a==='light'){const L=S.nr%2?[S0,S1]:[O0,O1];return spur([[0,S.von||I],[q.s-2,L[0],auf],[q.s+.5,L[1],ab],[q.s+5,plus(L[1],{H:[.6,.4,0]}),auf],[e,mi(L[1],I,.6)]],k)}
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[5,K0,auf],[14,K1,ab],[17,plus(K1,{s:[.1,0,0]}),auf],[21,K1,ab]],t-S.ko);
   return I}};
 const art=(p,a)=>p.steigt?'steigt':p.ma||a;

 // ============================================================ FISCHKRIEGER (leicht, Laeufer): Fischkopf, Dreizack. Knochen: HIP CH HD UAR FAR UAL FAL THR SHR FTR THL SHL FTL WPN = 14
 D.fisch={hh:12.6,ta:2,ha:9.6,kh:12,sh:[8,5.2],bm:5,oa:6,ua:6.2,hw:2.4,os:6,us:6.2,kn:1.6,ro:3,kl:30,takt:2.7,kk:1,zier:false,fx:false,art};
 mensch('fisch',{H:[0,-1.2,0],y:[-.2,.12,0],c:[-.12,.26,0],n:[.1,-.1,0],R:[3,-5,8.6],L:[7,-2,-6.4],W:[-.08,1,.12],E:[1,0,0],A:[-3,0,3.4,0],B:[3.2,0,-3.4,0]},{f:.9,b:3.4,w:7,k:9,h:34,t:.07});
 const arme=(P,r,ua,hand=true,flos)=>{for(const[a,f,sg]of[[UAR,FAR,1],[UAL,FAL,-1]]){an(a);dreh([[-.6,r*1.3],[2.6,r*1.15],[6,r*.9]],{c:P.haut,n:6});an(f);dreh([[0,r],[ua,r*.8]],{c:P.haut,n:6,auf:1});if(hand)kug(0,ua+.8,0,1.9,1.7,1.9,P.haut2,{n:6,m:4});if(flos)kug(-1,ua*.4,0,.4,2.6,1.4,P.flosse,{n:5,m:3})}};
 const beineF=(P,r,os,us,c2)=>{for(const[t,s,f,sg]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){an(t);dreh([[-.6,r*1.3],[os,r*1.05]],{c:c2||P.haut2,n:6});an(s);dreh([[0,r*1.05],[us,r*.8]],{c:P.haut,n:6,auf:1});an(f);dreh([[-1.6,1.6,1.4,.4],[-.4,2,1.7,1.4],[.4,.8,1.4,3]],{c:P.haut2,n:6,e:.85})}};
 FIG.fisch=C=>{const P=C.P,b=C.v==='b';
  // Huefte und Lendenschurz
  an(HIP);dreh([[-2.6,3.8,3.4],[0,4.2,3.8],[2.6,3.8,3.4]],{c:P.haut2,n:8});dreh([[-6.4,3.4,4.4,.6],[-.4,4.5,4.1]],{c:P.stoff,n:7,auf:1,a0:-1.4,a1:1.4});
  // Rumpf: buckliger Ruecken, heller Bauch, Rueckenflosse
  an(CH);dreh([[-1,4,3.8],[3,4.8,4.6],[7,5.2,5],[9.6,3.8,3.8]],{c:P.haut,n:9});dreh([[0,4.3,4.1,.5],[7,4.7,4.3,.6]],{c:P.bauch,n:5,auf:1,a0:-.9,a1:.9});
  kug(-4.4,7,0,2.4,5,.5,P.flosse,{n:6,m:4});
  if(b){an(CH,.6);kug(-1,10.6,4.4,3,2.6,3,P.m,{n:5,m:3})}                          // Knochenplatte auf der Schulter
  // Kopf: breiter Fischkopf, Maul mit Zaehnen, Glotzaugen, Flossenkamm (b: Anglerfisch mit Lampe)
  an(HD);kug(2.4,5.2,0,6,4.8,4.6,P.haut,{n:9,m:6});kug(4.2,1.8,0,4.6,2,3.9,P.bauch,{n:7,m:4});kug(7,3.2,0,1.3,b?2:1.3,3,'#1a0a10',{n:6,m:3});
  for(let i=-1;i<=1;i++)for(const y of b?[4.4,2.2]:[4.2]){const dw=y>3?-1:1;rohr([[7,y,i*1.4],[7.5,y+dw*(b?1.6:1.1),i*1.4]],[.45,.05],'#f4eee2',4)}
  for(const s of SEI){an(HD);kug(3.6,8,s*3.4,1.7,1.7,1.7,P.auge,{n:6,m:3});an(HD,2);kug(4.9,8.1,s*3.6,.7,.8,.7,b?leucht(P.g):'#101010',{n:4,m:3});an(HD);kug(-.6,4.2,s*4.2,.4,1.8,1.4,P.flosse,{n:4,m:3})}
  an(HD);if(b){rohr([[1,10,0],[3,13.6,0],[7,14.4,0],[9,12.4,0]],[.5,.45,.35,.3],P.haut2,4);an(HD,2);kug(9.2,11.4,0,1.2,1.2,1.2,leucht(P.g),{n:5,m:3})}
  else kug(-1,10.4,0,4.6,2.6,.45,P.flosse,{n:6,m:4});
  arme(P,1.3,6.2,true,!b);beineF(P,1.4,6,6.2);
  // Waffe: Dreizack (a) oder Knochenspeer mit Widerhaken (b)
  an(WPN);dreh([[-8,.7],[24,.7]],{c:b?'#d8ceb0':'#5a3a22',n:5});
  if(b){an(WPN,.4);rohr([[0,24,0],[0,27,0],[0,32,0]],[1.2,1,.05],P.m,5);for(const s of SEI)rohr([[0,26,0],[s*1.6,26.4,0],[s*1.4,24.6,0]],[.5,.4,.05],P.m,4)}
  else{an(WPN,1);rohr([[-3.4,25,0],[3.4,25,0]],.6,P.m,4);for(const x of[-3.2,0,3.2])dreh([[24.6,.7],[29,.5],[32,.02]],{c:P.m,n:4,x})}};

 // ============================================================ TIEFSEERITTER (schwer, Laeufer): Plattenpanzer, Helm mit Kamm, runder Schild, Dreizack. 18 Knochen
 D.ritter={hh:15.4,ta:2.6,ha:13,kh:15,sh:[10,8],bm:6.4,oa:7.4,ua:7.6,hw:3.2,os:7.6,us:7.8,kn:2.4,ro:5,kl:36,takt:2.2,kk:.86,zier:false,fx:false,art};
 mensch('ritter',{H:[0,-.6,0],y:[-.36,.04,0],c:[-.14,.06,0],n:[.06,.02,0],R:[4,-4.6,12.4],L:[8,-3.4,-9.4],W:[.4,.88,.2],E:[1,-.3,0],N:[.8,.04,-.6],A:[-4.4,0,5.4,0],B:[4.6,0,-4.6,0]},{f:1.05,b:5,w:7.6,k:11,h:48,t:.05});
 FIG.ritter=C=>{const P=C.P,b=C.v==='b',pl=P.m,dk=P.m2,ra=P.a;
  // Huefte, Waffenrock, Guertel
  an(HIP,.2);dreh([[-3.6,4.8,5.6],[-.4,5,5.8],[3.4,4.4,5]],{c:dk,n:10});an(HIP,.8);dreh([[-.4,5.4,6.2],[1.6,5.3,6.1]],{c:pl,n:10,auf:1});kug(5.6,.6,0,1,1.6,1.8,ra,{n:6,m:4});
  an(TAB);dreh([[-6.2,.3,3.6],[.8,.35,3.4]],{c:P.stoff,n:6,e:.4});
  // Beine: Schienen und Eisenschuhe
  for(const[t,s,f,q]of[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]]){an(t,.9);dreh([[-1,3.4,3.5],[3,3.6,3.6],[7.6,2.8,2.8]],{c:pl,n:8});an(s,1);kug(.8,0,0,2.4,2.3,2.4,ra,{n:7,m:4});an(s,.9);dreh([[1.2,2.5],[4,3],[7.8,2.4]],{c:pl,n:8});an(f,.9);dreh([[-2.4,4.4,2.8,1.8],[-1.2,4.4,2.9,1.8],[.6,2.8,2.6,.6],[2.4,2,2,0]],{c:dk,n:8,e:.85})}
  // Arme
  for(const[a,f,h,q]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.2);dreh([[-.5,2.6],[7.4,2.4]],{c:dk,n:7});an(a,1);kug(.4,.2,q*.4,5,4.2,5,pl,{n:9,m:5});dreh([[1.6,5.2,5.2,.2,q*.4],[2.6,5.3,5.3,.2,q*.4]],{c:ra,n:9,auf:1});
   if(b)for(const[x,z]of[[-1,1],[1.6,2.6]])kug(x,4.4,q*z,1.1,.9,1.1,P.bauch,{n:5,m:3});   // Seepocken
   else{an(a,.3);kug(-.6,4.6,q*1,.4,3,2.4,P.flosse,{n:5,m:3})}
   an(f,.9);kug(.2,0,0,2.4,2.2,2.4,ra,{n:7,m:4});dreh([[1.4,2.1],[4.6,3],[7.6,2.4]],{c:pl,n:8});an(h,.5);kug(0,0,0,2.6,2.4,2.6,dk,{n:7,m:4,e:.8})}
  // Brustpanzer: gewoelbt, Muschelplatte vorn
  an(CH,.95);dreh([[-1,4.4,5.3],[2.4,5.2,6.1],[6,6.3,7.4],[9.4,6,7.4],[11.6,4,5.4]],{c:pl,n:12,e:.9});an(CH,.3);dreh([[11.4,4.2,5.4],[13,3.2,4.2]],{c:dk,n:12,auf:1});
  an(CH,b?.2:.6);for(let i=0;i<5;i++){const a=(i-2)*.32;orte([5.6*cos(a)+1,5,5.6*sin(a)],rot(a,0,0),()=>kug(0,0,0,.5,4.2,1.1,b?P.bauch:ra,{n:5,m:3}))}
  if(b){an(CH,.2);for(const[x,y,z]of[[4,9,3],[3,3,-4]])kug(x,y,z,1.2,1,1.2,P.bauch,{n:5,m:3})}
  // Helm: geschlossen, Sehschlitz leuchtet, Flossenkamm (b: Anglerlampe, Korallen)
  an(HD,.95);dreh([[-1.4,4.6,4.4],[1.4,6,5.4],[6,6.4,5.8],[10,6,5.6],[12.6,4,3.8],[14,.4,.4]],{c:pl,n:12,e:.9});an(HD,2);for(const s of SEI)kug(5.6,6.6,s*2.2,.5,.55,1.5,leucht(P.auge),{n:6,m:3});
  an(HD,.4);for(const s of SEI)rohr([[6.4,8.8,s*.6],[5.6,9.2,s*4.6],[2,9.6,s*5.8]],[.5,.6,.3],dk,4);
  if(b){an(HD,.2);rohr([[-1,13,0],[1,18,0],[6,20,0],[10,17,0]],[.7,.6,.5,.4],dk,5);an(HD,2);kug(10.2,15.6,0,1.6,1.6,1.6,leucht(P.g),{n:6,m:4});an(HD);for(const s of SEI)rohr([[0,11,s*3.6],[-1,15,s*6],[1,18,s*7.4]],[.9,.6,.1],P.flosse,4)}
  else{an(HD,.3);kug(-1,13.6,0,7.4,4.4,.6,P.flosse,{n:7,m:4});for(const s of SEI)kug(1,8,s*5.6,.5,3.6,2.4,P.flosse,{n:5,m:3})}
  // Dreizack mit Glutrune, runder Schild mit Muschel
  an(WPN);dreh([[-8,.9],[28,.9]],{c:'#3a2a20',n:6});an(WPN,1);rohr([[-4.6,29,0],[4.6,29,0]],.8,pl,5);for(const x of[-4.4,0,4.4])dreh([[28.6,.9],[34,.7],[38,.02]],{c:pl,n:5,x});an(WPN,2);kug(0,29,0,1.1,1.1,1.1,leucht(P.g),{n:6,m:3});
  an(SHD,.8);dreh([[-.8,8.4,8.4],[.6,8.4,8.4],[1.6,6,6],[2.2,.1,.1]],{c:pl,n:12,e:.9});an(SHD,.3);dreh([[-1.4,7.6,7.6],[-.8,8.4,8.4]],{c:dk,n:12,auf:1});
  an(SHD,1);for(let i=0;i<5;i++){const a=(i-2)*.5;orte([0,0,2.2],rot(0,0,0),()=>rohr([[0,-5,0],[sin(a)*6.6,-5+cos(a)*8.6,0]],[.5,.7],ra,4))}kug(0,-4.6,2.4,1.6,1.4,1.2,ra,{n:6,m:4})};

 // ============================================================ RIESENKRABBE (leicht, Stuermer): Panzer, Stielaugen, zwei Scheren, sechs Beine. Knochen: HIP HD UAR FAR HAR UAL FAL HAL + 6 Beine (ZUS 0..5) = 14
 // Beine: je ein Knochen am Panzerrand, schwingen im Dreifuss-Takt. Scheren sind die Arme (rechte Hand = Scherenfinger, zielt mit W)
 D.krabbe={hh:8.6,ta:.6,ha:2.2,kh:8,sh:[1.6,6.6],bm:1.4,oa:5,ua:6,hw:2.6,os:3,us:3,kn:1,ro:0,kl:5,takt:3.4,kk:1,zier:false,fx:false,art,
  zusatz(x){const{S,art:a,tk,setz,hp,Mh,v}=x,lauf=a==='lauf'||a==='sturm'?1:klemm(v,0,1),ko=a==='ko',ph=S.ph;
   for(let i=0;i<6;i++){const sg=i<3?1:-1,j=i%3,P=add(hp,ap(Mh,[3-j*3.2,-1,sg*5.2])),q=(ph+(i%2?.5:0))*TAU,sw=ko?.5:.32*sin(q)*lauf,li=ko?-.6:Math.max(0,cos(q))*.42*lauf+(a==='steh'?.04*sin(tk*.08+i):0);
    setz(ZUS+i,rot((j-1)*.55*sg+sw*sg,0,-sg*li),P)}}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[7,-2,7],L:[7,-2,-7],W:[.3,.2,.9],E:[0,1,0],N:[.3,.2,-.9],A:[-1,0,3,0],B:[1,0,-3,0],s:[1,0,0]},P)),I=m({});
  const A0=m({H:[-1.6,-.8,0],c:[-.2,-.1,0],R:[4,6,9],L:[4,6,-9],W:[.4,.6,.7],N:[.4,.6,-.7],s:[.95,0,0]}),A1=m({H:[2.6,-.4,0],c:[0,.2,0],R:[12,0,4],L:[12,0,-4],W:[1,0,.2],N:[1,0,-.2],s:[1.02,0,0]}),
   ST=m({H:[1,-1.2,0],c:[0,.15,0],R:[11,1,5],L:[11,1,-5],W:[1,.1,.1],N:[1,.1,-.1]}),TR=m({H:[-2,-.6,0],c:[0,-.2,.1],R:[4,4,10],L:[4,4,-10]}),K1=m({H:[0,-5,0],c:[0,0,.3],R:[3,-4,10],L:[3,-4,-10],s:[.8,0,0]}),E0=m({H:[0,-7,0],R:[4,6,8],L:[4,6,-8]});
  BEW.krabbe=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:14,a:3,r:13},e=q.s+q.a+q.r,b=sin(t*.07);
   if(a==='steigt'){const u=klemm(k/24,0,1);return plus(mi(E0,I,auf(u)),{s:[0,0,-(1-auf(u))*24]})}
   if(a==='anlauf')return plus(mi(I,A0,auf(klemm(k/8,0,1))),{H:[-.6*Math.abs(sin(k*.5)),0,0],R:[0,.8*sin(k*.9),0],L:[0,.8*sin(k*.9+1),0]});   // Anlauf ansagen: Scheren hoch, scharrt
   if(a==='lauf'||a==='sturm'){const f=S.ph*TAU;return plus(a==='sturm'?ST:I,{H:[0,.5*cos(f*2),0],c:[.06*sin(f),0,.05*cos(f)],R:[0,.8*sin(f),0],L:[0,-.8*sin(f),0]})}
   if(a==='steh')return plus(I,{H:[0,.3*b,0],R:[0,.6*sin(t*.05),0],L:[0,.6*sin(t*.05+2),0],W:[0,.3*sin(t*.11),0],N:[0,.3*sin(t*.09),0]});
   if(a==='light')return spur([[0,S.von||I],[q.s-2,A0,auf],[q.s+.5,A1,ab],[q.s+6,A1],[e,I]],k);
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[8,K1,ab]],t-S.ko);
   return I}}
 FIG.krabbe=C=>{const P=C.P,b=C.v==='b',T0=b?1.2:1;
  // Panzer: breit und flach, Kante, helle Flecken (b: Stacheln, Seepocken)
  an(HIP,.35);kug(0,1,0,7.4,3.6,9.4,P.haut,{n:12,m:6});an(HIP,.2);dreh([[-2.6,7,9.2],[-1.4,7.4,9.6],[-.4,7,9.2]],{c:P.haut2,n:12,auf:1});kug(0,-1.6,0,6,1.4,7.6,P.bauch,{n:9,m:3});
  an(HIP,.4);if(b)for(const[x,z,h]of[[2,0,4],[-2,3,3.4],[-2,-3,3.4],[3,4.6,2.6],[3,-4.6,2.6],[-4.4,0,3]])rohr([[x,3,z],[x*1.05,3+h,z*1.05]],[1,.05],P.flosse,4);
  else for(const[x,z]of[[2,2],[-1.6,-3.4],[-3,2.6],[3.4,-2]])kug(x,4.2,z,1.4,.4,1.4,P.bauch,{n:6,m:3});
  // Stielaugen und Maul
  for(const s of SEI){an(HD);rohr([[0,-1,s*1.6],[1.4,3.4,s*2.2]],[.45,.4],P.haut2,4);an(HD,2);kug(1.6,4,s*2.3,1,1.1,1,b?leucht(P.auge):P.auge,{n:6,m:4})}
  an(HD);kug(1.8,-2.6,0,1,1.2,2.4,P.haut2,{n:6,m:3});
  // Scheren: rechts gross (a) oder beide gleich (b). Oberarm, dicke Schere, beweglicher Finger an der Hand
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){const g=b?1.1:s>0?1.35:.85;an(a,.3);dreh([[0,1.3*g],[5,1.1*g]],{c:P.m,n:6});an(f,.4);kug(0,2.6*g,0,2.6*g,4*g,2.2*g,P.haut,{n:8,m:5});rohr([[1,5.4*g,0],[1.6*g,9.4*g,0],[.6,11*g,0]],[1.4*g,1*g,.1],P.haut,5);
   an(h,.4);rohr([[0,0,0],[-1.6*g,3.6*g,0],[-.6,6.6*g,0]],[1*g,.8*g,.1],P.m,5)}
  // Sechs Beine: Oberglied nach aussen und hoch, Unterglied spitz zum Boden
  for(let i=0;i<6;i++){const s=i<3?1:-1;an(ZUS+i,.2);rohr([[0,0,0],[0,3.4,s*4.6],[0,-6.4,s*8.4*T0]],[.9,.75,.1],i%3===1?P.m:P.haut2,5)}};

 // ============================================================ BLITZAAL (leicht, Schuetze): langer Leib am Boden, Vorderteil hoch wie eine Schlange, leuchtende Flecken. Knochen: HIP HD + Leib ZUS 0..7 = 10
 // Leib: acht Glieder hinter dem Kopf, gesetzt in zusatz (Welle beim Kriechen, Aufrichten beim Schuss, Zucken beim Treffer)
 const LEIB=8,GL_L=[3.8,3.8,3.8,3.7,3.5,3.3,3,2.8];
 D.aal={hh:6,ta:.5,ha:7,kh:7,sh:[1,2],bm:1,oa:3,ua:3,hw:1.6,os:2.6,us:2.6,kn:1,ro:0,kl:2,takt:2.2,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,lieg}=x,k=p.at|0,q=p.mv||{s:14,a:3,r:13};
   let hoch=a==='light'?(k<q.s?auf(klemm(k/q.s,0,1)):1-weich(klemm((k-q.s-2)/14,0,1))):a==='hit'?.4:a==='steigt'?klemm(k/24,0,1):a==='ko'?0:.72+.08*sin(tk*.05);
   const lauf=a==='lauf'?1:a==='steh'?.25:a==='light'?.15:0,ph=S.ph*TAU*1.6+(a==='steh'?tk*.03:0),zuck=a==='hit'?sin(k*1.6)*(1-k/12)*.6:0,ko=a==='ko'?klemm((tk-S.ko)/14,0,1):0,ein=a==='steigt'?1-klemm(k/24,0,1):0;
   // Kopf vorn, hoch, schaut leicht nach unten; Hals biegt nach hinten zum Boden
   const kopfH=3+hoch*13-ko*2,kx=4+hoch*2;let pt=[kx,kopfH-ein*12,0],d=[-1,-.4,0];
   setz(HD,rot(zuck*.5,hoch*.35-.15+(a==='light'&&k>=q.s&&k<q.s+6?-.35:0),0),[pt[0],pt[1],pt[2]]);
   for(let i=0;i<LEIB;i++){const u=i/(LEIB-1),wz=sin(ph-i*.9)*(.25+.55*u)*(lauf+.2)+zuck*(i%2?1:-1)*.5,fall=i<3?-(.9*hoch+.12)*(1-i/3)-.04:-.02,dir=nrm([-cos(wz),i<3?fall*2.4:-.02,sin(wz)*1.2]);
    const L=GL_L[i],e=[pt[0]+dir[0]*L,Math.max(1.2-ein*12,pt[1]+dir[1]*L),pt[2]+dir[2]*L];seg(setz,ZUS+i,pt,e);pt=e}}};
 BEW.aal=(a,p,S,w)=>{const Z=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-3,2],L:[2,-3,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,1.6,0],B:[0,0,-1.6,0],s:[a==='ko'?.9:1,0,0]});return Z};
 FIG.aal=C=>{const P=C.P,b=C.v==='b';
  // Kopf: spitz, Unterkiefer, gelbe Augen, Barteln (b)
  an(HD);dreh([[-3.4,3.1,2.9],[0,3.4,3.1],[4.7,2.6,2.5],[7.8,1.2,1.2],[9,.1,.1]],{c:P.haut,n:8,sh:[.9,1.1]});kug(3.4,-1.6,0,4.2,1.3,2.3,P.haut2,{n:7,m:3});
  for(const s of SEI){an(HD,2);kug(3.1,1.6,s*2.4,.95,.95,.8,leucht(P.auge),{n:5,m:3});if(b){an(HD);rohr([[5.4,-.6,s*.8],[6.4,-2.6,s*2.6],[5.6,-4.4,s*3.6]],[.3,.2,.05],P.flosse,3)}}
  an(HD);dreh([[-2,.2,.2,0,0],[1,.1,.1,0,0]],{c:P.flosse,n:4});kug(-1.3,3.4,0,2.9,2.1,.4,P.flosse,{n:5,m:3});
  // Leib: acht Glieder, je ein Rohr mit Kugel am Gelenk, Rueckenflosse, leuchtende Flecken (b: Streifen)
  for(let i=0;i<LEIB;i++){const L=GL_L[i],r0=3.7-i*.36,r1=Math.max(.5,r0-.36);an(ZUS+i);dreh([[-.2,r0,r0],[L+.2,r1,r1]],{c:i%2?P.haut:P.haut2,n:7,auf:1});kug(0,0,0,r0,r0,r0,P.haut,{n:7,m:3});
   an(ZUS+i);if(i%2)kug(-r0*.7,L*.5,0,.25,L*.5,r0*.25+.2,P.bauch,{n:4,m:2});if(i>1)kug(0,L*.5,r0*.9,.2,L*.45,r0*.5,P.flosse,{n:4,m:2});
   an(ZUS+i,2);if(b)rohr([[r0*.75,.2,r0*.5],[r1*.8,L,r1*.5]],.25,leucht(P.g),3);else if(i%2===0)kug(r0*.6,L*.5,r0*.6,.55,.55,.55,leucht(P.g),{n:4,m:2})}
  an(ZUS+LEIB-1);kug(0,GL_L[LEIB-1]+1.6,0,.3,2.4,2.2,P.flosse,{n:5,m:3})};

 // ============================================================ KRAKEN (Boss): grosser Mantel, Augen, acht Arme mit je drei Gliedern. Knochen: HIP CH HD + 24 Armglieder = 27
 // Armglieder: Arme und Beine der Menschenfigur, die freien Knochen ZUS 0..7 und der Helmbusch CRE 0..3. Alles gesetzt in zusatz
 const TB=[UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,ZUS,ZUS+1,ZUS+2,ZUS+3,ZUS+4,ZUS+5,ZUS+6,ZUS+7,CRE,CRE+1,CRE+2,CRE+3],TL=[11,10,9.5],TR=[3.4,2.4,1.5,.3];
 const armW=i=>(i+.5)/8*TAU-Math.PI;   // Winkel des Arms i um den Leib, 0 = vorn
 D.kraken={hh:9,ta:1,ha:6,kh:36,sh:[4,6],bm:3,oa:5,ua:5,hw:4,os:5,us:5,kn:1,ro:0,kl:4,takt:1.6,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh}=x,k=p.at|0,q=p.mv||{s:30,a:4,r:20},br=p.br|0,wut=p.wut?1:0;
   const ko=a==='ko'?klemm((tk-S.ko)/30,0,1):0,ein=a==='steigt'?1-klemm(k/60,0,1):0,lauf=a==='lauf'?1:0,t=tk*(.05+wut*.03);
   for(let i=0;i<8;i++){const w=armW(i),u=[cos(w),0,sin(w)],vorn=Math.abs(w)<.8,ph=t+i*.8;let E=[-.85,-.1+.15*sin(ph),.4+.3*sin(ph+1)],cu=.15*sin(ph*.7);
    if(lauf){const r=sin(S.ph*TAU*2-i*.9);E=[-.6+.2*r,-.1+.3*r,.2+.3*r]}
    if(a==='wut'){const z=klemm(k/12,0,1);E=mi(E,[.3,.9+.3*sin(tk*.4+i),1.1+.4*sin(tk*.5+i*2)],z)}
    if(a==='a1'&&vorn){const z=k<q.s?auf(klemm(k/q.s,0,1)):0;E=k<q.s?mi(E,[1,1.3,1.6],z):k<q.s+8?[-.1,-.6,-.3]:mi([-.1,-.6,-.3],E,klemm((k-q.s-8)/16,0,1));cu=0}
    else if(a==='a1'){E=[E[0]-.1,E[1]-.2,E[2]]}
    if(a==='a2'){const z=k<q.s?klemm(k/q.s,0,1):1-klemm((k-q.s)/20,0,1);E=mi(E,[-.2,.8,1.4],z*.8);cu+=z*.6}
    if(ko)E=mi(E,[-.6,-.05,0],ko);if(ein)E=mi(E,[1.2,1.2,1.2],ein*.5);
    let P=add(hp,ap(Mh,[u[0]*6.4,-2,u[2]*6.4]));const kur=br>=2&&i===2||br>=1&&i===5?.55:1;
    for(let j=0;j<3;j++){const c=cos(E[j]),d=sin(E[j]),dw=rot(cu*(j+1)*.6,0,0),dir=ap(Mh,ap(dw,[u[0]*c,d,u[2]*c])),L=TL[j]*(j===2?kur:1),e=add(P,mul(dir,L));if(e[1]<.8&&!ein)e[1]=.8;seg(setz,TB[i*3+j],P,e,[0,0,1]);P=e}}}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-3,2],L:[2,-3,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,3,0],B:[0,0,-3,0],s:[1,0,0]},P)),I=m({});
  const WU=m({H:[0,3,0],c:[0,-.35,0],n:[0,-.3,0],s:[1.08,0,0]}),S1=m({H:[-2,2,0],c:[0,-.3,0],n:[0,-.2,0],s:[1.05,0,0]}),S2=m({H:[3,-2,0],c:[0,.35,0],n:[0,.25,0],s:[.9,0,0]}),
   T1=m({H:[0,-1,0],c:[0,.1,0],s:[.78,0,0]}),T2=m({H:[0,2,0],c:[0,-.1,0],s:[1.12,0,0]}),TR=m({H:[-2,-1,0],c:[0,-.25,.12],n:[0,-.2,0]}),K1=m({H:[0,-6,0],c:[0,.5,.2],n:[0,.3,0],s:[.72,0,0]});
  BEW.kraken=(a,p,S,w)=>{const k=p.at,t=w.tk,b=sin(t*.04),q=p.mv||{s:30,a:4,r:20},e=q.s+q.a+q.r;
   if(a==='steigt'){const u=klemm(k/60,0,1);return plus(I,{s:[0,0,-(1-auf(u))*44],H:[0,0,.8*sin(k*.3)*(1-u)]})}   // steigt aus dem Wasser am Tor
   if(a==='lauf'){const f=S.ph*TAU*2;return plus(I,{H:[0,1.2*sin(f),0],s:[.03*cos(f),0,0],c:[0,.05*sin(f),0]})}
   if(a==='wut'){const z=klemm(k/10,0,1);return plus(mi(I,WU,z),{c:[.12*sin(k*.6),0,.06*sin(k*.9)],n:[.1*sin(k*.7),0,0]})}
   if(a==='a1')return spur([[0,S.von||I],[q.s,S1,auf],[q.s+3,S2,ab],[q.s+12,S2],[e,I]],k);
   if(a==='a2')return spur([[0,S.von||I],[q.s-4,T1,auf],[q.s+2,T2,ab],[q.s+14,T2],[e,I]],k);
   if(a==='hit')return spur([[0,TR,auf],[6,TR],[14,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[16,mi(I,K1,.5),ab],[40,K1]],t-S.ko);
   return plus(I,{H:[0,.8*b,0],s:[.02*b,0,0]})}}
 FIG.kraken=C=>{const P=C.P,v=C.v,br=C.br|0;
  // Mantel: hoch und rund, gefleckt, Spitze nach hinten gekippt. Bruch: Risse, die leuchten (BOSSE.bruch)
  an(CH,.25);dreh([[-2,8,8],[3,12,11.6],[10,14,13.4],[18,13.6,13],[26,11,10.4],[32,7,6.6],[35,2.4,2.2]],{c:P.haut,n:18,sh:[.8,1.15]});
  an(CH,.2);for(let i=0;i<9;i++){const a=i*2.4,y=8+(i%4)*5.6,r=13.5-Math.abs(y-14)*.2;kug(cos(a)*r*.96,y,sin(a)*r*.96,1.5,1.4,1.5,P.bauch,{n:6,m:3})}
  if(v==='b'){an(CH,2);for(let i=0;i<10;i++){const a=i*1.9+.4,y=6+(i%5)*5,r=13.6-Math.abs(y-14)*.22;kug(cos(a)*r,y,sin(a)*r,.7,.7,.7,leucht(P.g),{n:5,m:3})}
   an(CH,.5);for(let i=0;i<7;i++){const a=i/7*TAU,r=6;rohr([[cos(a)*r,31,sin(a)*r],[cos(a)*r*1.3,36+(i%2)*3,sin(a)*r*1.3],[cos(a+.3)*r*1.5,39+(i%3)*2,sin(a+.3)*r*1.5]],[1.2,.8,.1],P.m,5)}}   // Korallenkrone
  if(v==='c'){an(CH,.7);for(const[y,r]of[[10,13.8],[17,14],[24,11.6]])dreh([[y-1.6,r,r],[y+1.6,r*.98,r*.98]],{c:P.m,n:16,auf:1,a0:-1.3,a1:1.3});an(CH,.3);for(let i=0;i<12;i++){const a=i*2.1,y=4+(i%6)*5,r=13.8-Math.abs(y-14)*.22;kug(cos(a)*r,y,sin(a)*r,1.4,1.1,1.4,P.bauch,{n:6,m:3})}}
  if(br>=1){an(CH,2);for(const[a0,y0,n]of br>=2?[[.3,12,4],[2.4,20,4],[-2,8,3],[4,16,4]]:[[.3,12,4],[-2.2,18,3]]){const L=[];for(let i=0;i<n;i++){const a=a0+(i%2?.12:-.1)+i*.05,y=y0+i*3,r=14-Math.abs(y-14)*.22+.3;L.push([cos(a)*r,y,sin(a)*r])}rohr(L,.45,leucht('#ff5030'),4)}}
  // Unterleib: Kranz aus dem die Arme wachsen
  an(HIP,.2);dreh([[-3,7,7],[0,8.4,8.4],[3,8,8]],{c:P.haut2,n:16});
  // Augen gross, Pupille als Schlitz, Schnabel unten (b und c: wildere Brauen)
  for(const s of SEI){an(HD);kug(12.4,4,s*5.4,2.6,3.4,3,'#f8f0e0',{n:9,m:5});an(HD,2);kug(14.4,4,s*5.8,.9,2.8,1.4,leucht(P.auge),{n:6,m:4});an(HD);kug(15.2,4,s*6,.4,2.2,.5,'#101010',{n:5,m:3});
   an(HD,.2);rohr([[13,7.4,s*2.8],[14.2,8.6,s*5.4],[12.6,8.2,s*8]],[1,1.2,.4],P.haut2,5);if(br>=2&&s>0){an(HD,2);rohr([[14,9,s*3.6],[15.2,4,s*6],[14.2,-.6,s*7.4]],.35,leucht('#ff5030'),4)}}
  an(HD,.6);dreh([[-2.4,1.6,1.4,12.8],[0,2,1.8,13.4],[1.2,.2,.2,14.2]],{c:'#2a1a1a',n:8});
  // Arme: je drei Glieder, Saugnaepfe unten, Spitze duenn. Bruch: zwei Arme kuerzer mit leuchtendem Ende
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){const b0=TB[i*3+j],L=TL[j],r0=TR[j],r1=TR[j+1],kur=j===2&&(br>=2&&i===2||br>=1&&i===5);an(b0,.25);
   if(kur){dreh([[0,r0,r0],[L*.55,r0*.8,r0*.8]],{c:P.haut,n:8});an(b0,2);kug(0,L*.55,0,r0*.8,.6,r0*.8,leucht('#ff5030'),{n:6,m:3});continue}
   dreh([[0,r0,r0],[L,Math.max(.25,r1),Math.max(.25,r1)]],{c:j%2?P.flosse:P.haut,n:8,auf:j<2});kug(0,0,0,r0*1.02,r0*1.02,r0*1.02,P.haut,{n:8,m:4});
   an(b0,.4);for(let n=0;n<3;n++){const y=(n+.5)/3*L,r=mix(r0,r1,y/L);kug(0,y,r*.9,r*.45,r*.45,r*.22,P.bauch,{n:5,m:2})}}};

 // ============================================================ ANMELDEN: Figur im Baukasten, dazu was der Knechte-Weg in helden3d.js braucht (H3D.NEU[kind].kn)
 // k Groesse (wie ALLY[kind].k), C(a) Farben und Variante, key(a) Form-Schluessel, h(a,h) Haltung aus dem Monster-Objekt, al(a) Deckkraft beim Sterben, vor(V) Formen fuer das Ladebild
 const GR={fisch:.86,krabbe:.86,aal:1.05,ritter:1.02,kraken:1.9};
 const bruch=a=>a.boss&&typeof BOSSE!=='undefined'&&BOSSE.bruch?BOSSE.bruch(a):0;
 const KN=kd=>({k:GR[kd],C:a=>farben(kd,a.vz||vari(kd),a.el,kd==='kraken'?bruch(a):0),key:a=>farben(kd,a.vz||vari(kd),a.el,kd==='kraken'?bruch(a):0).key,   // a.vz: Variante nur fuer Vergleichsbilder

  h(a,h){const ac=a.act,M=typeof MON!=='undefined'&&MON.W&&MON.W[a.art]||null,ws=a.boss&&a.ws||M&&M.ws||14;h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';
   h.mv=ac==='attack'?{s:ws,a:3,r:M&&M.wr||13}:a.ma==='a1'||a.ma==='a2'?{s:ws,a:4,r:20}:null;h.ma=ac==='die'||ac==='rise'?'':a.ma==='sturm'?(ac==='walk'?'sturm':''):a.ma==='a3'?'wut':a.ma||'';h.br=bruch(a);h.wut=a.wut|0;if(a.ma==='wut'||a.ma==='a1'||a.ma==='a2'||a.ma==='a3')h.act='light'},
  al:a=>a.act!=='die'?1:a.boss?klemm((90-a.at)/40,0,1):klemm((30-a.at)/14,0,1),
  vor:V=>{const L=[];for(const el of[0,1])L.push(farben(kd,vari(kd),el,0));return L}});
 for(const kd of['fisch','krabbe','aal','ritter','kraken']){W.neu(kd);const N=H3D.NEU[kd];if(N){N.kn=KN(kd);const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}}
 // ---------------------------------------------------------- NIEDRIG ohne Umriss (Chat SCHLIFF): auf dem Handy kostet der Tintensaum je Monster einen Zeichenaufruf mehr.
 // helden3d.js setzt den Umriss (renderOrder 1.6) bei jedem Bild; nach H3D.end werden die Umrisse der Monster-Formen (oben markiert) auf Grafik NIEDRIG ausgeblendet
 {let sc=null,q=1;const b0=H3D.begin,e0=H3D.end;H3D.begin=function(T3,s3,qq){sc=s3;q=qq;return b0.apply(this,arguments)};
  H3D.end=function(){const r=e0.apply(this,arguments);if(!q&&sc)for(const m of sc.children)if(m.renderOrder===1.6&&m.isSkinnedMesh&&m.geometry&&m.geometry.userData&&m.geometry.userData.mon3)m.visible=false;return r}}
 return{VAR,STD,setze,farben,GR,PAL}})();
