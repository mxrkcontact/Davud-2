// Fallen Thrones - SURVIVAL: fuenf weitere Monster-Figuren der Welt Atlantis (Muschelritter, Haikrieger, Koenigsqualle, Graetenfisch, Einsiedler). Nur Bild, nie Spielregel
// =====================================================================================
// Gebaut wie monster3d_a.js im Baukasten helden3d_neu.js (H3N.W): Schluessel in D/BEW/FIG = a.kind (mritter, hai, qualle, graete, krebs), gezeichnet ueber H3D.ally (H3D.NEU[kind].kn).
// Aussehen gewaehlt am 22.12.2026 aus 16 Zeichnungen (W1, W2, Q2, P2, M2). Je Figur drei Versuche a, b, c: ?n1=b fuer alle oder ?n1=abcab je Figur (Reihenfolge ARTEN), gemerkt in davud_monster2. Ohne Wahl gilt a.
// Verhalten und Zahlen: survival_monster.js.
// Was die Figur zeigt, steht im Monster-Objekt (act, at, ma), darum sehen Gaeste dasselbe. Bedeutung von ma je Art:
//   mritter, hai: anlauf (duckt sich, Waffe zurueck), sturm (Schild voran), a3 (erschoepft, Schild unten) | qualle: a2 (ruft) | krebs: a1 (zu), sturm (rollt), wut (zuendet)
// Budget: jede Figur unter dem Kraken (rund 5200 Dreiecke), der Graetenfisch weit darunter, weil er in Gruppen kommt.
// Unten: Bilder der Geschosse und Bodenzeichen dazu (a_mblase, a_mgift, a_mlinie) ueber FX3.
const MON3B=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,CRE,GND,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG,mix}=W,TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},leucht=c=>Q.hot(c,1.4);
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const seg=(setz,i,a,e,h=[0,1,0])=>{const Y=nrm(sub(e,a));let X=quer(h,Y);if(!(Math.hypot(...X)>.5))X=quer([1,0,.1],Y);setz(i,[X,Y,crs(X,Y)],a)};
 const gross=(R,f)=>R.map(v=>mul(v,f));
 const ARTEN=['mritter','hai','qualle','graete','krebs'],LOOK={};
 const setzLook=t=>{ARTEN.forEach((k,i)=>{const c=(t||'').length===1?t:(t||'')[i];LOOK[k]=/[abc]/.test(c||'')?c:'a'})};setzLook('');
 try{const u=new URLSearchParams(location.search).get('n1');if(/^[abc]{1,5}$/.test(u||''))store.set('davud_monster2',u);setzLook(store.get('davud_monster2'))}catch(e){}
 // ---------------------------------------------------------- FARBEN je Figur. Elite und Mini-Boss: Goldton wie in monster3d_a.js
 const PAL={
  mritter:{haut:'#3a8494',haut2:'#1c4c5c',bauch:'#fff0da',m:'#2c93a8',m2:'#1d5670',a:'#f0ac64',g:'#7affea',stoff:'#b0345c',flosse:'#ff7490'},
  hai:{haut:'#7f98cc',haut2:'#3a4a74',bauch:'#f2f7fa',m:'#66528c',m2:'#3a2e60',a:'#f0c468',g:'#ffb52e',stoff:'#3a60a8',flosse:'#6c86be'},
  qualle:{haut:'#36bede',haut2:'#0f4a6c',bauch:'#a4fafa',m:'#36bede',m2:'#14608c',a:'#ffa860',g:'#ffe05a',flosse:'#8cf0f6'},
  graete:{haut:'#fbf5dc',haut2:'#bdb290',bauch:'#dcd2b0',m:'#fbf5dc',m2:'#bdb290',a:'#66fff2',g:'#66fff2',flosse:'#efe6c8'},
  krebs:{haut:'#ff8a44',haut2:'#a84c24',bauch:'#ffc48a',m:'#76a4dc',m2:'#3e5e94',a:'#fff0c8',g:'#ff5a30',flosse:'#5a241a'}};
 // Farbton der Versuche b und c, wo er abweicht
 const PALV={mritter:{b:{m:'#256e8c',m2:'#183e58',a:'#ffba54',flosse:'#ff8a5c'},c:{m:'#4ab8b8',m2:'#2a6a80',a:'#ffd08a',flosse:'#ff6ab0',stoff:'#7a3cb0'}},
  hai:{b:{haut:'#6e8ec8',m:'#74486c',m2:'#46284c'},c:{haut:'#8aa6c8',m:'#3e6480',m2:'#24405a',a:'#ffce5c'}},
  qualle:{b:{haut:'#3aa8e8',m:'#3aa8e8',bauch:'#b8f0ff'},c:{haut:'#34ccc4',m:'#34ccc4',m2:'#146a78',a:'#ff8c70'}},
  graete:{b:{haut:'#f4e8c0',m:'#f4e8c0',m2:'#a89468'},c:{haut:'#eaf6f0',m:'#eaf6f0',m2:'#9cb8b8',flosse:'#c8f0ec'}},
  krebs:{b:{m:'#8a9ce0',m2:'#4a4e98'},c:{haut:'#ff7440',m:'#5a94c4',m2:'#2c5078'}}};
 const GOLD={haut:'#e6b032',haut2:'#7a4a18',bauch:'#ffe9a0',m:'#f4c430',m2:'#a8701e',a:'#ffe27a',g:'#ffe27a',stoff:'#a01828'};
 const gold=P=>{const R=Object.assign({},P);for(const[k,f]of[['haut',.68],['haut2',.6],['bauch',.5],['m',.85],['m2',.8]])R[k]=Q.mixh(P[k],GOLD[k],f);R.flosse=Q.mixh(P.flosse,GOLD.m,.5);R.a=GOLD.a;R.g=GOLD.g;if(P.stoff)R.stoff=GOLD.stoff;return R};
 const CC=new Map();
 const farben=(kd,el,v)=>{v=v||LOOK[kd];const key=kd+v+(el?'+':'');let C=CC.get(key);if(C)return C;const P=Object.assign({},PAL[kd],(PALV[kd]||{})[v]);C={scale:1,el:!!el,v,P:el?gold(P):P,key};CC.set(key,C);return C};
 const mal=(k,f)=>orte([0,0,0],gross(rot(0,0,0),k),f);   // alles in f um den Knochen herum k-mal so gross
 const art=(p,a)=>p.steigt?'steigt':p.ma||a;

 // ============================================================ MUSCHELRITTER und HAIKRIEGER (Elite, schwer): gleicher Koerperbau und gleiche Haltungen, eigene Form: Dreizack und Jakobsmuschel, Anker und Stachelpanzer. 18 Knochen
 D.mritter={hh:16.4,ta:2.8,ha:14,kh:17,sh:[11,10],bm:7,oa:8,ua:8.2,hw:4,os:8,us:8.4,kn:2.6,ro:5.4,kl:34,takt:1.9,kk:.92,zier:false,fx:false,art};
 {const b0=6,m=P=>flach(Object.assign({H:[0,-1,0],y:[-.42,.08,0],c:[-.16,.08,0],n:[.3,0,0],R:[2,-4.4,13.6],L:[11.6,-2.4,-3.4],W:[.34,.92,.2],E:[1,-.3,0],N:[.97,.04,-.2],A:[-5,0,b0,0],B:[5.4,0,-b0+.4,0],s:[1,0,0]},P)),I=m({}),
   // Stich ueber den Schildrand, danach Hieb mit der Schildkante
   S0=m({H:[-2.8,-2,0],y:[-.6,-.06,0],c:[-.6,-.1,0],R:[-5,5,11],W:[.94,.1,.1],E:[0,1,0],A:[-7,0,b0,0],s:[.96,0,0]}),S1=m({H:[5,-3,0],y:[.36,.26,0],c:[.45,.26,0],n:[-.3,0,0],R:[15,3,3],L:[7,-3,-8],W:[1,-.1,-.05],E:[0,1,0],N:[.6,.1,-.8],A:[-7.4,0,b0,.4],B:[8.4,0,-b0,0],s:[1.03,0,0]}),
   O0=m({H:[-2.4,-1.4,0],y:[-.75,0,0],c:[-.5,-.1,0],R:[-2,-3,13],L:[3,1,-11],N:[.3,.1,-.95],A:[-6,0,b0,0]}),O1=m({H:[5.4,-2.6,0],y:[.3,.22,0],c:[.35,.2,0],R:[-1,-4,13.4],L:[15.6,1,1],N:[.98,.1,.2],A:[-7,0,b0,.4],B:[8.6,0,-b0,0],s:[1.02,0,0]}),
   AN=m({H:[-3.4,-5.4,0],y:[-.5,.42,0],c:[-.3,.3,0],n:[.4,-.5,0],R:[-6,1,12.6],L:[12.6,-1,-1],W:[.96,.12,.2],E:[0,1,0],N:[1,.06,-.04],A:[-9,0,b0+1,.5],B:[7,0,-b0-1,0],s:[.94,0,0]}),
   ST=m({H:[4,-3.4,0],y:[-.24,.5,0],c:[-.1,.3,0],n:[.16,-.55,0],R:[-3,-1,13],L:[14,0,1.4],W:[.98,.02,.16],E:[0,1,0],N:[1,.1,.02]}),
   MU=m({H:[-1,-7.6,0],y:[.1,.5,.06],c:[.1,.42,.08],n:[.1,.5,.1],R:[10,2,7],L:[2,-9,-13],W:[.06,-1,.04],E:[1,0,0],N:[.3,.2,-.9],A:[-9,0,b0+1,.7],B:[7,0,-b0-1.6,0],s:[.96,0,0]}),
   TR=m({H:[-3,-1.6,0],y:[.1,-.2,.08],c:[.2,-.26,.08],n:[.2,-.36,.1],R:[0,1,14],L:[6,0,-11],A:[-6,0,b0,.2],B:[2,0,-b0,-.3]}),
   K1=m({H:[-4,2,0],y:[.2,-.45,.12],c:[.1,-.4,.1],n:[0,-.5,.1],R:[2,9,14],L:[2,8,-14],W:[.2,.9,.4],A:[4,4,b0,-.5],B:[6,5,-b0,-.6],s:[1.03,.4,4]}),K2=m({H:[-2,-3,0],y:[.1,0,.05],c:[.1,-.1,.05],n:[.4,-.1,.1],R:[-2,-2,17],L:[0,1,-16],W:[.1,.1,1],N:[.9,.1,-.1],A:[1,0,b0+1,-.3],B:[3,3,-b0-.5,-.5],s:[.92,1.5,4.6]}),
   E0=m({H:[-1,-6,0],c:[.1,.5,0],n:[0,.5,0],s:[.96,0,0]}),SI=m({H:[0,1,0],c:[0,-.2,0],n:[0,-.4,0],R:[2,14,10],L:[8,2,-12],W:[.1,1,.1],s:[1.04,0,0]});
  const beine=(Z,ph,g,h,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b0+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b0+q[2];Z[B+3]=q[3]*u;return Z};
  BEW.mritter=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:24,a:3,r:14},e=q.s+q.a+q.r,b=sin(t*.045),f=S.ph*TAU,c=cos(f);
   if(a==='steigt'){const u=klemm(k/26,0,1);return plus(spur([[0,E0],[14,E0],[24,SI,auf],[30,I]],k),{s:[0,0,-(1-auf(u))*52],H:[0,0,.5*sin(k*1.2)*(1-u)]})}
   if(a==='lauf')return plus(beine(I,S.ph,7.4,4.6,w),{H:[1,-.6+.9*cos(f*2),.5*sin(f)],y:[-.1*c,.05,.06*sin(f)],c:[.12*c,.05,-.05*sin(f)],R:[-1.2*c,.5*sin(f),0],L:[.8*c,.5*cos(f*2),0]});
   if(a==='anlauf'){const z=auf(klemm(k/10,0,1));return plus(mi(S.von||I,AN,z),{H:[-.5*Math.abs(sin(k*.45)),.3*sin(k*.9),0],A:[-2.4*Math.abs(sin(k*.3))*z,1.8*Math.max(0,sin(k*.6))*z,0,0]})}   // scharrt mit dem hinteren Fuss
   if(a==='sturm')return plus(beine(ST,S.ph,10,6.4,w),{H:[0,1.2*cos(f*2),0],c:[.08*c,0,.05*sin(f)],L:[.5*c,0,0]});
   if(a==='a3')return plus(mi(S.von||ST,MU,auf(klemm(k/14,0,1))),{H:[0,.7*sin(k*.16),0],c:[0,.07*sin(k*.16),0],n:[0,.06*sin(k*.16+.6),0]});   // auf die Waffe gestuetzt, schnauft
   if(a==='light'){const L=S.nr%2?[S0,S1]:[O0,O1];return spur([[0,S.von||I],[q.s-3,L[0],auf],[q.s+.5,L[1],ab],[q.s+6,plus(L[1],{H:[.5,.4,0]}),auf],[e,I]],k)}
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[8,K1,auf],[17,K2,ab],[20,mi(K2,K1,.1)],[24,K2]],t-S.ko);
   return plus(I,{H:[0,.4*b,0],c:[0,.04*b,0],R:[0,.3*b,0],L:[0,.4*b,0],n:[.16*sin(t*.02),0,0]})}}
 D.hai=Object.assign({},D.mritter,{hh:16.8,kh:16,takt:1.75});BEW.hai=BEW.mritter;
 const LIE=rot(0,0,PI/2);   // dreht die Achse von dreh() auf die Schildnormale: rx = Breite, rz = Hoehe
 const wache=B=>C=>{const v=C.v,P=C.P,pl=P.m,dk=P.m2,ra=P.a;
  // Huefte: Schuppenrock und Guertel
  an(HIP,.3);dreh([[-6.4,6.6,7.6],[-2,6,7],[2.6,5,6]],{c:dk,n:9});an(HIP,.8);dreh([[-.2,6.2,7.2],[2,6,7]],{c:ra,n:9,auf:1});an(HIP,2);kug(6.4,.9,0,1,1.5,1.5,leucht(P.g),{n:6,m:4});
  an(TAB);dreh([[-8.4,.4,3],[-6,.4,4.4],[.6,.4,4]],{c:P.stoff,n:6,e:.5});
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,B?0:.8);dreh([[-1,3.9,4],[8,3,3]],{c:B?P.haut:pl,n:8});an(s,1);kug(1,0,0,2.7,2.6,2.7,ra,{n:7,m:4});an(s,.8);dreh([[1.2,2.7],[4.4,3.4],[8.4,2.6]],{c:pl,n:8});an(f,.8);dreh([[-2.6,5,3.2,2],[-1.2,5,3.3,2],[.8,3,2.8,.6]],{c:dk,n:8,e:.85})}
  // Rumpf: breite Tonne, vorn ein Schuppenlatz
  an(CH,B?.1:.9);dreh([[-1,5,6.4],[3,6.2,7.6],[7.4,7.2,8.8],[11,6.4,8.2],[13.4,4,5.4]],{c:B?P.haut:pl,n:12,e:.92});
  if(B){an(CH);dreh([[-.6,5.4,5.4,.7],[4,6.7,5.8,.8],[9,7.2,5.6,.8],[12,5,4.2,.8]],{c:P.bauch,n:7,auf:1,a0:-.95,a1:.95});an(CH,.8);rohr([[6.6,10,-6.6],[8.4,6,0],[6,1,6.6]],1.3,dk,5);an(CH,1);kug(8.6,6,0,1.4,2.2,2.2,ra,{n:7,m:4});
   an(CH);dreh([[8,2.6,.7,-6.4],[14,1.5,.5,-9.6],[18,.1,.1,-12]],{c:P.flosse,n:6})}                                           // Hai: heller Bauch, Brustgurt, Rueckenflosse
  else{an(CH,.4);for(let r=0;r<3;r++)for(let i=-1;i<=1;i++)kug(6.4+(r===1?.7:0),3+r*3,i*3.2+(r%2?1.2:0)-(r%2?.4:0),1,2,1.8,r%2?P.bauch:ra,{n:6,m:3})}
  // Arme und Schultern
  for(const[a,f,h,s]of[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]]){an(a,.1);dreh([[-.6,3],[8,2.6]],{c:B?P.haut:dk,n:7});an(f,.8);kug(.2,0,0,2.7,2.5,2.7,ra,{n:7,m:4});dreh([[1.4,2.4],[5,3.4],[8.2,2.8]],{c:pl,n:8});an(h,.5);kug(0,0,0,2.9,2.7,2.9,dk,{n:7,m:4,e:.8});
   an(a,.8);if(B){kug(.2,.6,s*.6,5,4,5,dk,{n:9,m:5});for(const[x,z]of[[-2,1],[1.4,2.4],[2.6,-1]])rohr([[x,3,s*z],[x*1.5,7.6,s*(z+2)]],[1.2,.05],P.bauch,4)}
   else mal(v==='b'?1.25:1,()=>{for(let i=0;i<5;i++){const w=(i-2)*.5;rohr([[0,5.4,s*-1],[sin(w)*4.6,4.4,s*3.4],[sin(w)*6.6,.4,s*6]],[1.2,1.7,.9],i%2?P.flosse:P.bauch,4)}if(v==='b')for(let i=0;i<4;i++){const w=(i-1.5)*.5;rohr([[0,5.8,s*-1.6],[sin(w)*3.4,6,s*2],[sin(w)*5,3,s*4.6]],[.8,1.2,.7],ra,4)}})}                 // Schulter wie eine Jakobsmuschel
  // Kopf
  if(B)mal(v==='b'?1.3:1.08,()=>{an(HD);dreh([[-2,5.6,5.6],[3,6.4,5.8,1],[8,6,5.4,1.4],[11.4,3.6,3.4,.8],[12.6,.3,.3,.4]],{c:P.haut,n:11});rohr([[-3,7.4,0],[4,8,0],[10,7,0],[16.4,5.2,0]],[6.2,5.8,3.9,.7],P.haut,9);kug(6.6,3.4,0,6.6,1.7,3.9,'#4a0c1c',{n:9,m:4});rohr([[-1,1.6,0],[5,.8,0],[12,1.4,0]],[4.4,3.8,1.1],P.bauch,8);
   const mz=v==='b'?1.35:1;for(let i=0;i<5;i++)for(const q of SEI){const x=5.4+i*1.9,z=q*(4.1-i*.62);rohr([[x,4.8,z],[x+.2,4.8-2.5*mz,z*.96]],[.85,.05],'#fffbf0',3);rohr([[x-.9,2.4,z*.94],[x-.8,2.4+2.1*mz,z*.9]],[.75,.05],'#fffbf0',3)}
   for(const s of SEI){an(HD,2);kug(6.6,9.4,s*4.1,1.2,1.2,.9,leucht(P.g),{n:6,m:4});an(HD);rohr([[9.4,9.8,s*3],[4.4,11.8,s*4.6]],[.8,1.1],P.haut2,4);for(let i=0;i<3;i++)rohr([[-1.6+i*1.5,7,s*5.7],[-2+i*1.5,3,s*5.4]],.35,P.haut2,3)}
   an(HD);const f=v==='b'?5:0;dreh([[10,3.2+f*.2,.7,-1],[15+f*.4,1.8+f*.2,.5,-4-f*.3],[18.4+f,.1,.1,-6.4-f*.6]],{c:P.flosse,n:6});if(v==='c'){an(HD,.8);dreh([[9.6,6.6,6,.8],[12.6,4.8,4.4,.6],[14.2,.4,.4,.2]],{c:ra,n:9});rohr([[5,14,0],[10,11.4,0],[15.4,6.6,0]],[1,1.2,.5],ra,5)}})
  else{an(HD,.9);dreh([[-1.6,5.2,5],[2,6.8,6.2],[8,7,6.4],[12,5.6,5.2],[14.6,1.6,1.4]],{c:pl,n:11,e:.9});an(HD,1);rohr([[7,14.4,0],[7.7,9,0],[7.4,1,0]],[.7,1.1,.6],ra,5);an(HD);for(const s of SEI)kug(5.9,7.5,s*2.9,1.05,1.9,2.6,'#0a1a28',{n:8,m:4});an(HD,2);for(const s of SEI)kug(6.9,7.6,s*2.8,.6,1,1.5,leucht(P.g),{n:6,m:4});an(HD);for(let i=-2;i<=2;i++)rohr([[6.4-Math.abs(i)*.3,3.6,i*1.3],[5.7-Math.abs(i)*.3,.4,i*1.1]],.32,'#0a1a28',3);an(HD,.9);
   an(HD,.9);for(const s of SEI){rohr([[4.6,3.4,s*5.6],[6.8,1.4,s*3.6],[7,-.6,s*1.4]],[1.4,1.2,.4],ra,5);dreh([[4,1.4,.6,-1,s*6.4],[9,2.4,.6,-3,s*8],[13,.1,.1,-5.6,s*10]],{c:P.flosse,n:5})}                      // Kiemenflossen am Helm
   an(HD);for(let i=0;i<5;i++){const w=(i-2)*.42,l=v==='c'?(i%2?7:14):v==='b'?10:8;rohr([[0,12.4,sin(w)*5],[-1.4,13+cos(w)*l,sin(w)*(l+4)]],[v==='a'?1.2:1.7,.1],i%2&&v==='b'?ra:P.flosse,4)}if(v==='c'){an(CH);for(let i=0;i<5;i++){const w=(i-2)*.42;rohr([[-6,11,sin(w)*6],[-11,2,sin(w)*13],[-13,-9-(i%2)*3,sin(w)*15]],[1.2,1.6,.1],i%2?P.stoff:P.flosse,4)}}}                                                                                                                    // Stachelkamm
  // Waffe: a Dreizack, b Anker
  an(WPN);dreh([[-14,1],[30,1]],{c:B?'#5a5260':'#3a2a20',n:6});an(WPN,1);dreh([[-15.6,.3],[-14,1.7],[-12.6,1]],{c:ra,n:6});
  if(B)mal(v==='b'?1.18:1,()=>{an(WPN,.9);dreh([[26,1.5],[36,1.8]],{c:pl,n:6});for(const s of SEI){rohr([[0,36,0],[s*6,34.6,0],[s*9.4,29.4,0],[s*9.8,25,0]],[1.8,1.7,1.4,.2],pl,6);rohr([[s*7.4,28,0],[s*9.4,30.6,0],[s*12.4,29,0]],[.2,1.3,.2],ra,4)}an(WPN,2);kug(0,33,0,1.9,1.9,1.9,leucht(P.g),{n:7,m:4});an(WPN,.8);for(let i=0;i<3;i++)kug(.8,-8+i*2.4,0,1.2,1.3,1.2,dk,{n:5,m:3})});
  else{an(WPN,1);rohr([[-5.6,34,0],[-5,30.4,0],[0,29,0],[5,30.4,0],[5.6,34,0]],[.9,1.1,1.4,1.1,.9],ra,5);for(const x of[-5.6,0,5.6])rohr([[x,x?33.6:29,0],[x,38,0],[x,(x?41.6:45)+(v==='c'?4:0),0]],[.9,v==='b'?1.9:1.4,.05],v==='c'?ra:pl,5);an(WPN,2);kug(0,29,0,1.7,1.7,1.7,leucht(P.g),{n:7,m:4})}
  // Schild: a hohe Jakobsmuschel, b Ruecken einer Panzerschildkroete mit Stacheln
  const sk=v==='b'?B?1.12:1.22:v==='c'?1.06:1;mal(sk,()=>{
  orte([0,0,0],LIE,()=>{an(SHD,.8);if(B)dreh([[-1.4,9,12.4],[0,10,13.6],[2.6,7.4,10.4],[4.4,3.4,5],[5,.2,.2]],{c:pl,n:12});else dreh([[-1.2,6,7.6],[0,7,8.8],[1.4,5.4,7],[2.2,.3,.3]],{c:ra,n:12})});
  if(B){an(SHD,.4);for(const[x,y,h]of[[0,0,6],[0,8,4.4],[0,-8,4.4],[5.6,4,3.6],[-5.6,4,3.6],[5.6,-4,3.6],[-5.6,-4,3.6]]){const z=4.6-Math.hypot(x,y*.7)*.28;kug(x,y,z-.8,2.7,2.9,1.3,ra,{n:6,m:3});rohr([[x,y,z],[x*1.1,y*1.1,z+h*(v==='c'?1.5:1)]],[v==='b'?1.8:1.3,.05],P.bauch,4)}if(v==='c')for(let i=0;i<10;i++){const w=i/10*TAU;kug(cos(w)*9.4,sin(w)*12.8,.6,1.1,1.1,1,ra,{n:5,m:3})}}
  else{an(SHD,.7);for(let i=0;i<7;i++){const w=(i-3)*.27,l=23-Math.abs(i-3)*1.6;rohr([[sin(w)*3,-11,1.4],[sin(w)*l*.55,-11+cos(w)*l*.55,3.6],[sin(w)*l,-11+cos(w)*l,.8]],[1.1,2.5,3],i%2?ra:P.bauch,5)}an(SHD,1);kug(0,-10.6,2.2,3.4,2.2,1.8,ra,{n:7,m:4});an(SHD,2);kug(0,-10.6,4,1.7,1.4,.9,leucht(P.g),{n:7,m:4});if(v==='c'){an(SHD,.6);for(let i=0;i<7;i++){const w=(i-3)*.27,l=23.6-Math.abs(i-3)*1.6;kug(sin(w)*(l+1.6),-11+cos(w)*(l+1.6),1.4,1.9,1.9,1.6,'#fffaf0',{n:7,m:4})}}if(v==='b'){an(SHD,.9);rohr([[-9.6,1,2.4],[0,4.4,4.6],[9.6,1,2.4]],[1,1.3,1],ra,5)}}});
  if(B&&v==='c'){an(HIP);rohr([[-5,2,0],[-11,-1,0],[-16,3,0]],[3.4,2.2,1.2],P.haut,7);for(const u of[1,-1])rohr([[-15.4,3,0],[-19,3+u*5,0],[-21,3+u*9.4,0]],[1.2,1.2,.1],P.flosse,4)}};
 FIG.mritter=wache(false);FIG.hai=wache(true);

 // ============================================================ KOENIGSQUALLE (mittel, Fernkampf): schwebt, grosse Glocke mit einem Auge und Stachelkrone, zwei Greifarme, fuenf Fangarme zu je zwei Gliedern. 17 Knochen
 // Fangarme: ZUS 0..7 und CRE 0..1, gesetzt in zusatz (schleppen nach, spreizen sich beim Wurf und beim Rufen)
 const FB=[ZUS,ZUS+1,ZUS+2,ZUS+3,ZUS+4,ZUS+5,ZUS+6,ZUS+7,CRE,CRE+1];
 D.qualle={hh:19,ta:2.4,ha:9.6,kh:21,sh:[3.4,9.4],bm:5,oa:7,ua:7,hw:2,os:4,us:4,kn:2,ro:3,kl:4,takt:1.6,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh,v,vf,vs}=x,q=p.mv||{s:30,a:3,r:16},k=p.at|0,ko=a==='ko'?klemm((tk-S.ko)/20,0,1):0;
   let sp=.28+.06*sin(tk*.06);if(a==='a2')sp+=.75*auf(klemm(k/16,0,1));if(a==='light')sp+=.4*(k<q.s?k/q.s:Math.max(0,1-(k-q.s)/14));sp=mix(sp,1.3,ko);
   const zx=klemm(-vf*.42,-.9,.9),zz=klemm(-vs*.42,-.9,.9);
   for(let i=0;i<5;i++){const w=i/5*TAU+.63,u=[cos(w),0,sin(w)],o=add(hp,ap(Mh,[u[0]*5.4,3,u[2]*5.4]));let P=o;
    for(let j=0;j<2;j++){const wl=.2*sin(tk*.09+i*1.7-j*1.1),s=sp*(1+j*.35),d=nrm([u[0]*(s+wl)+zx*(1+j*.7),-1+ko*.7,u[2]*(s+wl)+zz*(1+j*.7)]),e=add(P,mul(d,j?8.4:7.6));if(e[1]<.6)e[1]=.6;seg(setz,FB[i*2+j],P,e,[0,0,1]);P=e}}}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,.04,0],c:[0,.04,0],n:[0,.04,0],R:[4,7,18],L:[4,7,-18],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,4,2,0],B:[0,4,-2,0],s:[1,0,0]},P)),I=m({}),
   W0=m({H:[-2.4,1,0],y:[-.3,-.16,0],c:[-.35,-.2,0],n:[.3,-.1,0],R:[-3,8.4,7],L:[6,3,-6],s:[1.04,0,0]}),W1=m({H:[3,-1.6,0],y:[.2,.26,0],c:[.4,.32,0],n:[-.2,.06,0],R:[11,0,2],L:[-1,-4,-9],s:[.95,0,0]}),
   RU=m({H:[0,4,0],c:[0,-.24,0],n:[0,-.36,0],R:[1,10,10],L:[1,10,-10],s:[1.07,0,0]}),TR=m({H:[-3,-1,0],c:[0,-.3,.1],n:[0,-.3,.1],R:[4,3,9],L:[4,3,-9]}),K1=m({H:[0,-13,0],c:[.1,.7,.2],n:[.1,.5,.2],R:[6,-4,9],L:[5,-4,-10],s:[.66,0,0]});
  BEW.qualle=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:30,a:3,r:16},e=q.s+q.a+q.r,b=sin(t*.07);
   if(a==='steigt'){const u=klemm(k/26,0,1);return plus(I,{s:[.12*sin(u*PI),0,-(1-auf(u))*46],n:[0,-.3*(1-u),0]})}
   const S1=plus(I,{H:[0,1.8*b,0],s:[.035*cos(t*.07),0,0],R:[0,.7*sin(t*.05),0],L:[0,.7*sin(t*.05+1.4),0]});   // schwebt und pumpt
   if(a==='lauf')return plus(S1,{y:[0,klemm(w.vf*.14,-.2,.24),0],R:[-3,0,1.6],L:[-3,0,-1.6]});
   if(a==='a2'){const z=auf(klemm(k/12,0,1));return plus(mi(S1,RU,z),{c:[.08*sin(k*.5),0,0],R:[0,.8*sin(k*.6),0],L:[0,.8*sin(k*.6+2),0]})}
   if(a==='light')return spur([[0,S.von||S1],[q.s-3,W0,auf],[q.s+1,W1,ab],[q.s+7,W1],[e,S1]],k);
   if(a==='hit')return spur([[0,TR,auf],[5,TR],[12,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[16,K1,ab]],t-S.ko);
   return S1}}
 // Glocke: y0 Saum, R Radius, h Hoehe; Saum gewellt mit Kuegelchen, Leuchtpunkte darauf
 const glocke=(b,y0,R,h,P,o={})=>{an(b,.3);dreh([[y0-.8,R*.94],[y0+h*.12,R],[y0+h*.42,R*.86],[y0+h*.72,R*.56],[y0+h*.93,R*.24],[y0+h,.2]],{c:P.m,n:14,sh:[.7,1.25]});an(b);dreh([[y0-.7,R*.9],[y0+h*.16,.4]],{c:P.m2,n:12,auf:1});
  const n=o.n||10;for(let i=0;i<n;i++){const w=i/n*TAU;kug(cos(w)*R*.95,y0-.7,sin(w)*R*.95,R*.17,R*.15,R*.17,i%2?P.a:P.bauch,{n:5,m:3})}
  an(b,2);for(let i=0;i<(o.pkt||7);i++){const w=i*2.4+.3,u=.2+(i%3)*.19,r=R*Math.sqrt(Math.max(0,1-u*u*1.08));kug(cos(w)*r,y0+h*u*1.02,sin(w)*r,R*.1,R*.1,R*.1,leucht(P.g),{n:5,m:3})}};
 FIG.qualle=C=>{const v=C.v,P=C.P,b=v==='b',c=v==='c';
  for(let i=0;i<5;i++){an(FB[i*2],.2);dreh([[0,1.7],[7.6,1.25]],{c:P.flosse,n:6,auf:1});an(FB[i*2+1],.2);dreh([[0,1.25],[5.4,.8],[8.4,.2]],{c:P.flosse,n:6});an(FB[i*2+1],2);kug(0,8,0,1,1.2,1,leucht(P.g),{n:5,m:3})}
  // Glocke tief ueber dem Rumpf, das Auge vorn, die Krone rundum
  glocke(HD,-6.4,b?12.8:c?15.6:13.4,b?21.5:c?14:17.6,P,{n:12,pkt:9});const ex=b?-.2:c?1.7:0,ey=b?.8:c?-1.2:0,eg=b?1.22:1;
  orte([ex-(eg-1)*10,ey-(eg-1)*1,0],gross(rot(0,0,0),eg),()=>{
  an(HD);kug(10.4,1.6,0,3,4.9,6.4,P.m2,{n:10,m:6});kug(11.4,1.6,0,2.7,3.9,5.2,'#f4fbff',{n:10,m:6});an(HD,2);kug(13.2,1.6,0,1.1,2.9,2.7,leucht(P.g),{n:9,m:5});an(HD);kug(14.1,1.6,0,.45,2.4,.75,'#140c1c',{n:6,m:4});rohr([[9.6,6,-6.4],[12.4,6.9,-2.6],[12.9,5.6,0],[12.4,6.9,2.6],[9.6,6,6.4]],[.6,1.2,1,1.2,.6],P.haut2,5);if(c){an(HD,1);const L=[];for(let i=0;i<=14;i++){const w=i/14*TAU;L.push([11.6-Math.abs(cos(w))*.9,1.6+sin(w)*4.7,cos(w)*6.2])}rohr(L,L.map(()=>.75),'#ffd060',4)}});
  an(HD,.3);const n=b?11:c?12:9,kr=b?8.4:c?14.6:9,ky=b?8.6:c?-2:6.4,ko=b?8:c?5.6:5;for(let i=0;i<n;i++){const w=i/n*TAU+.35,l=b&&i%2?.55:1;if(c&&cos(w)>.8)continue;rohr([[cos(w)*kr,ky,sin(w)*kr],[cos(w)*(kr+3.6*l),ky+ko*l,sin(w)*(kr+3.6*l)],[cos(w)*(kr+3.8*l),ky+ko*2*l,sin(w)*(kr+3.8*l)]],[1.7,1.1,.05],P.a,4)}if(c)for(let i=0;i<5;i++){const w=i/5*TAU;rohr([[cos(w)*3.4,6.6,sin(w)*3.4],[cos(w)*4.6,10,sin(w)*4.6],[cos(w)*4,13.6,sin(w)*4]],[1.3,.9,.05],P.a,4)}
  an(CH);for(let i=0;i<4;i++){const w=i/4*TAU+.4,x=cos(w)*2.6,z=sin(w)*2.6;rohr([[x,2,z],[x*1.7,-4,z*1.5],[x*.9,-8,z*1.7],[x*1.6,c?-17:-12.5,z*1.2]],c?[2,2.6,2,.15]:[1.6,1.9,1.5,.15],P.a,4)}   // Rueschen unter der Glocke
  for(const[a,f]of[[UAR,FAR],[UAL,FAL]]){an(a,.2);dreh([[-.8,2.3],[7,1.9]],{c:P.haut,n:7});an(f,.2);dreh([[-.2,1.95],[6,1.5],[7.4,1.9]],{c:P.haut,n:7,auf:1});for(const y of[1.6,4.2])kug(1.5,y,0,.7,.7,.7,P.bauch,{n:5,m:3});an(f,.4);for(const z of[-1,0,1])rohr([[0,6.8,z*1.2],[1,9.6,z*2.4],[.2,12,z*1.8]],[1,.75,.05],P.a,4)}};

 // ============================================================ GRAETENFISCH (klein, Schwarm): nur Knochen mit leuchtendem Kern. Kopf fast so gross wie der Leib, Unterkiefer klappt, Schwanz schlaegt. Schwimmt in einer eigenen kleinen Welle. 6 Knochen
 // ZUS 0 Unterkiefer, 1 Schwanzstiel, 2 Schwanzflosse, GND Welle am Boden
 D.graete={hh:9.4,ta:1,ha:2,kh:11,sh:[1,2],bm:1,oa:3,ua:3,hw:1.4,os:3,us:3,kn:1,ro:0,kl:2,takt:3.6,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,setz,hp,Mh,v}=x,q=p.mv||{s:8,a:3,r:8},k=p.at|0,ko=a==='ko',ph=ko?0:S.ph*TAU*1.5+tk*.12,st=ko?.05:.34+.2*klemm(v,0,1.4);
   let mu=a==='light'?(k<q.s?auf(klemm(k/(q.s-1),0,1)):Math.max(0,.1)):a==='ko'?.8:.28+.22*Math.max(0,sin(tk*.32));
   setz(ZUS,mm(Mh,rot(0,mu*.95,0)),add(hp,ap(Mh,[1.2,-1.2,0])));
   const M1=mm(Mh,rot(st*sin(ph),0,0)),o1=add(hp,ap(Mh,[-5.4,0,0])),M2=mm(Mh,rot(st*1.9*sin(ph-.9),0,0));setz(ZUS+1,M1,o1);setz(ZUS+2,M2,add(o1,ap(M1,[-4.6,0,0])));
   const g=ko||a==='steigt'?.02:.94+.1*sin(tk*.3);setz(GND,gross(rot(0,0,0),g),[0,0,0])}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-2,2],L:[2,-2,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,2,1,0],B:[0,2,-1,0],s:[1,0,0]},P)),I=m({}),
   B0=m({H:[-4,1.6,0],y:[0,-.42,0],s:[.96,0,0]}),B1=m({H:[7,1,0],y:[0,.3,0],s:[1.03,0,0]}),TR=m({H:[-3,2,0],y:[.3,-.4,.5]}),K1=m({H:[-2,-7,0],y:[.4,0,1.5]});
  BEW.graete=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:8,a:3,r:8},e=q.s+q.a+q.r,f=S.ph*TAU,h=Math.abs(sin(f*.75));
   if(a==='steigt'){const u=klemm(k/24,0,1);return plus(I,{H:[0,14*sin(u*PI),0],y:[0,-1.1*cos(u*PI),0],s:[0,0,-(1-auf(u))*22]})}   // springt aus dem Wasser
   if(a==='lauf')return plus(I,{H:[0,4.4*h,0],y:[.12*sin(f*1.5),-.34*cos(f*1.5)*Math.sign(sin(f*.75)||1),.1*sin(f*1.5)]});               // springt in kleinen Boegen
   if(a==='light')return spur([[0,S.von||I],[q.s-1,B0,auf],[q.s+1,B1,ab],[q.s+4,B1],[e,I]],k);
   if(a==='hit')return spur([[0,TR,auf],[4,TR],[10,I]],k);
   if(a==='ko')return plus(spur([[0,S.von||TR],[8,plus(K1,{H:[0,9,0]}),auf],[15,K1,ab]],t-S.ko),{y:[0,0,t-S.ko>15&&t-S.ko<26?.2*sin(t*1.4):0]});   // zappelt auf der Seite
   return plus(I,{H:[0,.9*sin(t*.12),0],y:[.1*sin(t*.09),.05*sin(t*.12+1),0]})}}
 FIG.graete=C=>{const v=C.v,P=C.P,b=v==='b',c=v==='c',zahn=(b,x,y,z,h,r=.55)=>rohr([[x,y,z],[x+.2,y+h,z*.94]],[r,.05],'#fffaf0',3);
  // Welle: flacher Ring aus Wasser mit Schaumkronen
  an(GND,.4);dreh([[.3,8.4,6.6,-1],[1.6,6.6,5,-1],[1,4.6,3.2,-1]],{c:'#58b8e8',n:9,auf:1});an(GND);for(const[x,z,r]of[[6.4,2.6,1.5],[6.4,-2.6,1.5],[7.6,0,1.7],[-7.4,3.4,1.2],[-7.4,-3.4,1.2]])kug(x,1.2,z,r,r*.8,r,'#e8faff',{n:5,m:3});
  // Schaedel mit zwei Hoernern, Wirbel, Rippen, dazwischen der Kern
   an(HIP,.1);kug(b?3:2.6,b?2:1.4,0,b?6.2:c?6.4:5.4,b?5:c?3.7:4,b?4.3:c?3.3:3.6,P.haut,{n:9,m:6});rohr([[-1,.6,0],[-6,0,0]],[1.2,.8],P.m,5);for(let i=0;i<3;i++){const x=-1.6-i*1.7,h=3.9-i*.7;for(const s of SEI)rohr([[x,.8,0],[x-.4,-.4,s*2.5],[x-1,-h,s*1.4]],[.55,.5,.1],P.m,3);rohr([[x,.8,0],[x-1.4,h+1,0]],[.5,.06],P.m,3)}
   an(HIP,2);kug(-2.6,-1.2,0,2.4,2.1,1.6,leucht(P.g),{n:6,m:4});an(HIP,.1);for(let i=-1;i<=1;i++)zahn(HIP,b?7.6:c?8:7,-.6,i*(b?2.1:1.7),b?-3.6:-2.3,b?.8:.55);for(const s of SEI)for(let i=0;i<3;i++)zahn(HIP,(b?6.6:c?6.8:5.6)-i*1.7,-.7-i*.1,s*((b?3.1:2.5)+i*.35),b?-2.8:-1.9);
   for(const s of SEI){const ez=b?.8:c?-.2:0;an(HIP);kug(4.2,2.6,s*(2.8+ez),1.8,1.8,1,'#161018',{n:7,m:4});an(HIP,2);kug(4.7,2.6,s*(3.5+ez),1,1,.55,leucht(P.g),{n:6,m:3})}
   an(ZUS,.1);kug(b?2.8:2.6,-1,0,b?5:c?5:4,b?1.7:1.2,b?3.6:2.8,P.haut2,{n:7,m:3});for(let i=-1;i<=1;i++)zahn(ZUS,b?6.6:5.9,-.4,i*(b?2:1.6),b?3.7:2.3,b?.8:.55);for(const s of SEI)for(let i=0;i<2;i++)zahn(ZUS,4.9-i*1.7,-.4,s*(2.3+i*.3),b?2.7:1.7);
   an(ZUS+1);rohr([[0,0,0],[-4.6,0,0]],[.8,.6],P.m,4);for(const s of SEI)rohr([[-2,0,0],[-3.4,s*2.6,0]],[.4,.06],P.m,3);an(ZUS+2,.1);for(const s of SEI)for(const u of[1,.55])rohr([[0,0,0],[-4*u-1,s*5*u,0]],[.6,.08],P.flosse,3);
   an(HIP,.1);if(b)for(const s of SEI)for(const x of[3.2,.2])rohr([[x,5.4,s*1.8],[x-1.4,9.4,s*3.4],[x-.4,12.4,s*3.8]],[1.1,.8,.05],P.bauch,4);else if(!c)for(const x of[3.4,.4])rohr([[x,4.4,0],[x-1.8,8.8-(x<1?.8:0),0]],[1,.05],P.haut,4);
   if(c){an(HIP,2);for(let i=0;i<4;i++)rohr([[1-i*2.3,3.4-i*.7,0],[-1.6-i*3,11.4-i*1.7,0]],[.95,.1],leucht(P.g),4)}};

 // ============================================================ EINSIEDLER (klein): traegt sein Schneckenhaus. Zu = unverwundbar, rollt, zuendet am Ziel. 10 Knochen
 // ZUS 0..5 Beine, ZUS 6 Haus, ZUS 7 Leib mit Scheren, HD Augen, HAR Glut im Haus
 D.krebs={hh:6,ta:.6,ha:2,kh:12,sh:[1,3],bm:1,oa:3,ua:3,hw:2,os:2.4,us:2.4,kn:1,ro:0,kl:2,takt:3.8,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,dt,setz,hp,Mh,v}=x,k=p.at|0,q=p.mv||{s:14,a:3,r:12},ko=a==='ko';
   const zuZ=a==='a1'||a==='sturm'?1:a==='steigt'?1-klemm((k-18)/10,0,1):0;S.zu=S.zu===undefined?zuZ:S.zu+(zuZ-S.zu)*Math.min(1,.28*Math.max(1,dt));const zu=S.zu,wu=a==='wut'?1:0;
   if(a==='sturm')S.ro=(S.ro||0)+dt*.34;else if(zu<.3)S.ro=0;                                                                                       // rollt nach vorn, bleibt beim Oeffnen gerade
   const R=mm(Mh,rot(0,S.ro||0,0)),mi0=add(hp,ap(Mh,[0,2.4-zu*.4,0])),um=v0=>add(mi0,ap(R,v0)),lauf=a==='lauf'?1:klemm(v,0,1);
   const off=(1-zu)*(ko?1.25:wu?.95+.2*sin(tk*.7):a==='light'?(k<q.s?.5+.6*k/q.s:.15):.44+.05*sin(tk*.09));
   {setz(ZUS+6,mm(R,rot(0,ko?.5:-.12*(1-zu)-wu*.16+wu*.08*sin(tk*.8),0)),um([-.8,0,0]));const vor=(1-zu)*(a==='light'?(k<q.s?-1.4:k<q.s+6?4:0):0);setz(ZUS+7,gross(R,.12+.88*(1-zu)),um([1.6*(1-zu)+vor,-2.4*(1-zu),0]))}
   setz(HD,gross(R,.1+.9*(1-zu)),um([5.2,1.2,0]));
   const pg=(1-zu*.9)*(wu?1.25+.35*sin(tk*.7)+k*.008:1);setz(HAR,gross(R,Math.max(.05,pg)),um([-1,2.6,0]));
   for(let i=0;i<6;i++){const sg=i<3?1:-1,j=i%3,f=(S.ph+(i%2?.5:0))*TAU,sw=ko?.5:.36*sin(f)*lauf,li=ko?-.9:Math.max(0,cos(f))*.5*lauf+wu*.06*sin(tk*1.1+i);
    setz(ZUS+i,gross(rot((1-j)*.95*sg+sw*sg,0,-sg*li),Math.max(.04,1-zu)),add(hp,ap(Mh,[(3-j*3.4)*(1-zu),-.6,sg*3.4*(1-zu)])))}}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[3,-2,3],L:[3,-2,-3],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,2,0],B:[0,0,-2,0],s:[1,0,0]},P)),I=m({}),
   A0=m({H:[-2,-.6,0],y:[0,-.24,0],s:[.95,0,0]}),A1=m({H:[4.4,.8,0],y:[0,.22,0],s:[1.05,0,0]}),TR=m({H:[-2,.6,0],y:[.2,-.24,.2]}),K1=m({H:[0,-3.4,0],y:[.3,0,.5],s:[.86,0,0]});
  BEW.krebs=(a,p,S,w)=>{const k=p.at,t=w.tk,q=p.mv||{s:14,a:3,r:12},e=q.s+q.a+q.r,f=S.ph*TAU;
   if(a==='steigt'){const u=klemm(k/22,0,1);return plus(I,{s:[0,0,-(1-auf(u))*18],H:[0,3*sin(u*PI),0]})}
   if(a==='lauf')return plus(I,{H:[0,.7*cos(f*2),0],y:[.05*sin(f),.03,.09*cos(f)]});
   if(a==='a1')return plus(I,{H:[0,(k<8?-1.4*k/8:-1.4),0],y:[.05*sin(k*1.5)*(k>22?1:0),0,0]});                                                      // zu, zittert vor dem Losrollen
   if(a==='sturm')return plus(I,{H:[0,-.6+1.6*Math.abs(sin(k*.17)),0]});
   if(a==='wut'){const z=klemm(k/40,0,1);return plus(I,{H:[0,1.2+.5*sin(k*.9)*z,0],y:[.07*sin(k*1.3)*z,-.1,.07*sin(k*1.7)*z],s:[.12*z+.05*sin(k*.7),0,0]})}   // blaeht sich auf
   if(a==='light')return spur([[0,S.von||I],[q.s-2,A0,auf],[q.s+.5,A1,ab],[q.s+4,A1],[e,I]],k);
   if(a==='hit')return spur([[0,TR,auf],[4,TR],[10,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[7,plus(K1,{H:[0,5,0]}),auf],[14,K1,ab]],t-S.ko);
   return plus(I,{H:[0,.3*sin(t*.08),0],y:[.06*sin(t*.03),0,0]})}}
 FIG.krebs=C=>{const v=C.v,P=C.P,b=v==='b',c=v==='c';
  for(let i=0;i<6;i++){const s=i<3?1:-1;an(ZUS+i,.2);rohr([[0,0,0],[0,2.4,s*3.4],[0,-5.2,s*5.8]],[.9,.75,.1],i%3===1?P.haut:P.haut2,4)}
  for(const s of SEI){an(HD);rohr([[0,-.6,s*1],[1.4,2.8,s*1.7]],[.5,.42],P.haut2,4);kug(1.7,3.8,s*1.9,1.35,1.4,1.35,'#fff8f0',{n:7,m:4});an(HD,2);kug(2.8,3.8,s*2,.5,.85,.75,leucht(P.g),{n:6,m:3});an(HD);kug(3.2,3.8,s*2,.25,.5,.4,'#1a0a14',{n:5,m:3});rohr([[2.6,4.7,s*.7],[1.8,5.8,s*3.2]],[.4,.5],P.flosse,3)}
  an(HAR,2);kug(0,0,0,2.3,2.3,2.3,leucht(P.g),{n:8,m:6});
  // Gedrehtes Schneckenhaus mit Stacheln, vorn zwei Scheren
   an(ZUS+6,.3);if(b){for(const[x,y,q]of[[-1.8,1.6,6.6],[-4.6,6.8,5],[-6.8,11,3.6],[-8.4,14.2,2.3]]){kug(x,y,0,q,q*.95,q,P.m,{n:11,m:7});if(q<6)rohr(Array.from({length:9},(_,k)=>{const w=k/8*TAU;return[x+cos(w)*q*.86+1.1,y+sin(w)*q*.42-q*.5,sin(w)*q*.94]}),Array.from({length:9},()=>q*.16),P.m2,4)}rohr([[-9,15,0],[-10.6,19,0]],[1.4,.05],P.a,5)}
   else{kug(-2.4,2.2,0,7.2,7,5,P.m,{n:14,m:9});for(const s of SEI){const L=[],R=[];for(let i=0;i<=16;i++){const u=i/16,w=-.5+u*TAU*1.55,q=6.3*(1-u*.94);L.push([-2.4+cos(w)*q,2.2+sin(w)*q,s*(5*Math.sqrt(1-q*q/51.8)-.1)]);R.push(1.05*(1-u*.4))}rohr(L,R,P.m2,5)}}
   an(ZUS+6,.5);for(const[x,y,z]of[[2,5,0],[-1,5,3],[-1,5,-3],[1.6,2.6,4.6],[1.6,2.6,-4.6],[-4.6,5.4,0],[-1.6,0,5.2],[-1.6,0,-5.2]]){const l=Math.hypot(x,y,z);const q=b?4.6:c?2.8:3.4;const g=1.12;rohr([[x*.86*g-2.2,y*.86*g+1.2,z*.86*g],[x*(g+q/l)-2.2,y*(g+q/l)+1.2,z*(g+q/l)]],[b?1.5:1.25,.05],P.a,4)}if(c){an(ZUS+6,2);for(const s of SEI)for(const K of[[[-3,4.6,2.6],[-1,3.4,4.4],[-2,1,5.1]],[[3,4.6,2],[2.6,3,4.4],[4,1.4,3.8]]])rohr(K.map(([x,y,z])=>[x-1.8,y*1.12+1.4,z*s*1.2]),[.35,.55,.2],leucht(P.g),3)}
   an(ZUS+6);orte([3,.6,0],rot(0,0,0),()=>kug(0,0,0,1.7,4.6,4.8,P.flosse,{n:10,m:5}));
   an(ZUS+7,.2);kug(3,1.8,0,3.2,3.4,3.6,P.haut,{n:9,m:6});kug(5.4,.6,0,1,.8,1.7,'#3a0c10',{n:6,m:3});for(const z of[-.9,0,.9])rohr([[6,1.1,z],[6.2,.2,z]],[.35,.05],'#fffaf0',3);for(const s of SEI)orte([0,0,0],gross(rot(0,0,0),c?s>0?1.75:1.05:1),()=>{rohr([[2,0,s*2.4],[4,.6,s*4.6],[6,.4,s*4]],[.8,.9,1],P.haut,5);kug(7.4,.6,s*3.4,2.1,1.7,1.3,P.haut,{n:7,m:4});rohr([[8.4,1.4,s*3.4],[10.8,1.6,s*2.6]],[.8,.05],P.a,4);rohr([[8.4,-.2,s*3.6],[10.4,-.4,s*2.8]],[.7,.05],P.a,4)})};

 // ============================================================ ANMELDEN beim Knechte-Weg (H3D.ally), Felder wie in monster3d_a.js
 // Der Mini-Boss ist ein groesserer Muschelritter oder Haikrieger: der Radius a.r steht im Schnappschuss, wenn er vom Grundwert abweicht. h() laeuft vor dem Zeichnen und setzt die Groesse k
 const GR={mritter:1.06,hai:1.08,qualle:.95,graete:.95,krebs:1.05};
 const KN=kd=>{const N={k:GR[kd],C:a=>farben(kd,a.el,a.n1),key:a=>farben(kd,a.el,a.n1).key,
  h(a,h){const ac=a.act,M=typeof MON!=='undefined'&&MON.W&&MON.W[a.art]||null,ws=M&&M.ws||14;h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';h.mv=ac==='attack'?{s:ws,a:3,r:M&&M.wr||13}:null;h.ma=ac==='die'||ac==='rise'||ac==='hit'?'':a.ma||'';
   N.k=GR[kd]*(M&&a.r>M.r?Math.min(1.5,a.r/M.r):1)},
  al:a=>a.act!=='die'?1:klemm((30-a.at)/12,0,1),
  vor:V=>[0,1].map(el=>farben(kd,el))};return N};
 for(const kd of ARTEN){W.neu(kd);const N=H3D.NEU[kd];if(N){N.kn=KN(kd);const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}}   // mon3: auf NIEDRIG ohne Umriss (monster3d_a.js)

 // ============================================================ GESCHOSSE UND BODENZEICHEN IN 3D: Giftblase, Giftwolke, Warnlinie des Sturmangriffs. Ohne FX3 malt survival_monster.js sie flach
 if(typeof FX3!=='undefined'&&FX3.an&&FX3.W){const{modell,bt,ball,spane,bogen,stern,decke,rn,kn}=FX3.W,{PROJ,WEG}=FX3,WS='#ffffff',YS=FX3.W.YS;
  const blase=modell(()=>{W.GL=2;kug(0,0,0,5.4,5.4,5.4,'#8ae85a',{n:11,m:8});W.GL=2;kug(1.8,2.4,1.6,1.7,1.5,1.7,'#f0ffd8',{n:6,m:4});kug(-2.6,-1.6,2.8,1.5,1.5,1.5,'#4aa83a',{n:6,m:4});kug(1.4,-2.8,-3,1.7,1.7,1.7,'#4aa83a',{n:6,m:4})},14,{rand:.7}),
   perle=modell(()=>{W.GL=2;kug(0,0,0,1.8,1.8,1.8,WS,{n:6,m:4})},90,{rand:.35,schatten:false}),
   // Winkel ">" flach am Boden, zeigt nach +x
   winkel=modell(()=>{W.GL=2;rohr([[-5,0,-8],[4,0,0],[-5,0,8]],[1.7,2.3,1.7],WS,4)},48,{rand:.45,schatten:false});
  WEG.a_mblase=WEG.a_mlinie=true;
  const je=(f,k)=>{if(f.l===k)return false;f.l=k;return true};
  PROJ.a_mblase=(p,f,g,z)=>{const n=Math.max(1,p.r),k=p.age,u=klemm(k/n,0,1),z0=typeof p.z==='number'?p.z:g;if(k>=n)return;if(f.gz===undefined)f.gz=K3D.hAt(p.x+p.vx*(n-k),p.y+p.vy*(n-k));
   const y=mix(z0+30,f.gz+4,u)+150*u*(1-u),t=bt(),w=1+.14*sin(t*.5);blase.zeig(p.x,y,z,{a:t*.1,r:t*.07,s:[w,2-w,w]});
   if(je(f,k)){perle.lass(p.x+rn(-2,2),y-3,z+rn(-2,2),{l:rn(14,22),vy:-.2,schwer:.05,c:'#8ae85a',je(b,v){b.s=(1-v)*1.1}})}};
  // Wolke: aufsteigende Blasen und Dunst, das Bodenbild kommt weiter aus survival_monster.js (BILD.a_mgift)
  PROJ.a_mgift=(p,f,g,z)=>{const k=p.age,LA=typeof MON!=='undefined'&&MON.LA&&MON.LA.a_mgift||150;if(!je(f,k)||k>LA-16)return;
   if(!f.e){f.e=1;if(k<8){stern(p.x,g+12,z,24,'#8ae85a',9);bogen(1,p.x,g+1.4,z,{w:PI,r0:5,r1:p.r*1.1,l:14,c:'#b4ff7a',c2:'#4aa83a'});for(let i=0;i<kn(8);i++){const a=i/kn(8)*TAU;ball(p.x+cos(a)*6,g+4,z+sin(a)*6,rn(4,6.4),i%2?'#8fdc6a':'#5fb848',{vx:cos(a)*1.5,vz:sin(a)*1.5,vy:.35,l:rn(22,34)})}}}
   if(k%4===0){const a=rn(0,TAU),r=p.r*Math.sqrt(Math.random())*.85;perle.lass(p.x+cos(a)*r,g+1,z+sin(a)*r,{l:rn(20,34),vy:rn(.4,.8),c:k%8?'#b4ff7a':'#5fd040',je(b,v){b.s=sin(v*PI)*1.5}})}
   if(k%9===0){const a=rn(0,TAU),r=p.r*Math.random()*.7;ball(p.x+cos(a)*r,g+4,z+sin(a)*r,rn(4,6.5),'#7ac858',{vy:.22,l:rn(30,44)})}};
  // Warnlinie: Winkel vom Monster bis zum Ende des Anlaufs, sie leuchten nacheinander auf. vx, vy = ganzer Weg, r = Dauer der Vorwarnung
  PROJ.a_mlinie=(p,f,g,z)=>{const L=Math.hypot(p.vx,p.vy*YS)||1,a=Math.atan2(p.vy*YS,p.vx),n=Math.max(2,Math.floor(L/17)),k=p.age,u=klemm(k/Math.max(1,p.r),0,1),e=klemm(k/6,0,1);
   for(let i=1;i<=n;i++){const v=i/n,x=p.x+p.vx*v,y=p.y+p.vy*v,h=K3D.hAt(x,y),an_=v<=u*1.05,s=(an_?1.12:.86)*e*(1+.08*sin(k*.5-i));winkel.zeig(x,h+1.6,y*YS,{a,s:[s,.3,s],c:an_?'#ff3a28':'#ffb060'})}}}
 return{farben,GR,PAL,ARTEN,LOOK,setzLook}})();
