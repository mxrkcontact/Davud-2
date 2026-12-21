// Fallen Thrones - SURVIVAL: 3D-Figuren der Truppen (RITTER, SCHUETZE, TANK) und der Aufstellungs-Kreis am Boden (Chat TRUPPEN, Runde 4). Nur Bild, nie Spielregel
// =====================================================================================
// Figuren: H3N-Baukasten wie die Helden (helden3d_neu.js), Schluessel t_ritter, t_schuetze, t_tank in D/BEW/FIG, gezeichnet ueber H3D.ally (H3D.NEU[kind].kn wie monster3d_a.js).
// Tuch, Busch und Schildfarbe zeigen den Besitzer (gleiche Farbe wie die Fahne seiner Bauten). Jede Figur bleibt unter 3000 Dreiecken.
// Varianten zur Wahl: T2a Schlosswache (Stahl, geschlossene Helme), T2b Soeldner (Kettenhemd, Gesichter, Holz und Fell). Schalter ?t2=a|b oder je Art ein Buchstabe (RITTER SCHUETZE TANK, z. B. ?t2=aab) oder davud_truppbild; ohne Schalter gilt aab.
// Kreis: TRUPPEN.bildKreis() liefert Ort und Groesse, das Netz folgt dem Boden (Stufen, Rampen) und wird nur bei einer Aenderung neu gerechnet.
const TRUPP3D=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof TRUPPEN==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,ZUS,Q,add,sub,mul,crs,nrm,quer,len,rot,orte,dr,farb,dreh,kug,rohr,flach,mi,klemm,auf,ab,weich,spur,OFS:O,schritt,D,BEW,FIG}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 const liesV=()=>{const m=typeof location!=='undefined'&&(location.search||'').match(/[?&]t2=([ab]{3}|[ab])(?![ab])/),v=String(m?m[1]:store.get('davud_truppbild')||'');return/^[ab]{3}$/.test(v)?v:/^[ab]$/.test(v)?v+v+v:'aab'};
 let VA=liesV();const REIHE=['t_ritter','t_schuetze','t_tank'];   // je Art ein Buchstabe: RITTER, SCHUETZE, TANK
 const an=(b,g=0)=>{W.K=b;W.GL=g},AR=[[UAR,FAR,HAR,1],[UAL,FAL,HAL,-1]],BE=[[THR,SHR,FTR,1],[THL,SHL,FTL,-1]];
 const plus=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i];return Z};
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};

 // ---------------------------------------------------------- MASSE
 const art=(p,a)=>p.steigt?'steigt':a,mass=o=>Object.assign({hh:13.6,ta:2.6,ha:11.8,kh:14,sh:[8.7,7],bm:5.8,oa:6.6,ua:6.8,hw:3,os:6.5,us:6.7,kn:2.2,ro:4.5,kl:22,takt:2.5,kk:.92,zier:false,fx:false,art},o);
 D.t_ritter=mass({});
 D.t_schuetze=mass({ha:11.4,sh:[8.4,6.2],hw:2.6,ro:3.8,kl:4,takt:2.6,zusatz:bogen});
 D.t_tank=mass({hh:13.2,ta:2.8,ha:12.6,sh:[9.8,9.6],bm:6.4,oa:7.2,ua:7.4,hw:4,ro:5.8,kl:18,takt:2,kk:.9});
 // Bogensehne und Pfeil des SCHUETZEN: die Sehne folgt beim Spannen der rechten Hand, nach dem Schuss ist der Pfeil weg
 function bogen(x){const{p,art:a,setz,wr,wl,Zs}=x,ws=p.mv?p.mv.s:20,sp=a==='light'&&p.at>3&&p.at<=ws,Ys=quer([0,1,0],Zs),m=add(wl,mul(Zs,2.6)),P=sp?wr:add(m,mul(Zs,-3.6));
  for(const[i,s]of[[ZUS,1],[ZUS+1,-1]]){const t=add(add(m,mul(Ys,s*12.6)),mul(Zs,-3.6)),v=sub(P,t),l=len(v)||1,Y=mul(v,1/l),X=quer(Zs,Y);setz(i,[X,mul(Y,l),crs(X,Y)],t)}
  const v=sub(add(m,mul(Zs,1)),P),Y=nrm(v),X=quer([0,1,0],Y),f=sp?1:.001;setz(ZUS+2,[mul(X,f),mul(Y,f),mul(crs(X,Y),f)],P)}

 // ---------------------------------------------------------- BEWEGUNGEN: gleiche Spuren, je Art eigene Haltung und eigener Angriff
 // o: b Fussbreite, w Schrittweite, f Groesse der Gesten, t Atemtempo, A Liste der Angriffe [Ausholen, Treffer, Nachschwung]
 const satz=ST=>z=>flach(Object.assign({H:[0,-.4,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[4,-5,9],L:[4,-5,-9],W:[.6,.6,.3],E:[1,-.4,0],N:[.9,0,-.3],A:[-4,0,5,0],B:[4.4,0,-4.4,0],s:[1,0,0]},ST,z));
 const bew=(ci,ST,o)=>{const m=satz(ST),I=m({}),AN=o.A.map(L=>L.map(m)),b0=o.b,
   TR=m({H:[-2.8,-1.6,0],y:[.1,-.24,.08],c:[.1,-.28,.08],n:[.1,-.36,.1],A:[-6,0,b0,.2],B:[2,0,-b0,-.3],s:[.95,0,0]}),
   K1=m({H:[-4,3,0],y:[.3,-.5,.2],c:[.2,-.4,.1],n:[0,-.5,.2],R:[4,6,12],L:[5,7,-11],W:[.3,.9,.3],A:[4,6,b0,-.6],B:[7,8,-b0,-.8],s:[1.05,.45,7]}),
   K2=m({H:[-2,-2,0],y:[.1,0,.06],c:[.1,-.1,.05],n:[.5,-.1,.1],R:[-2,-2,15],L:[0,1,-14.5],W:[.1,.1,1],N:[.9,.1,-.1],A:[1,0,b0+1,-.3],B:[3,3,-b0-.5,-.5],s:[.92,1.5,4]}),
   E0=m({H:[-1,-6,0],y:[0,.3,0],c:[0,.5,0],n:[0,.4,0],s:[.9,0,0]}),SI=m({H:[0,.8,0],c:[0,-.16,0],n:[0,-.3,0],R:[2,13.5,8],W:[.1,1,.1],s:[1.03,0,0]}),VE=m({H:[-1,-5,0],y:[0,.3,0],c:[0,.35,0],n:[0,.5,0],W:[.4,-.8,.2],s:[.95,0,0]});
  BEW[ci]=(a,p,S,w)=>{const k=p.at,t=w.tk,b=sin(t*o.t+(S.ci?0:0)),q=p.mv||{s:14,a:3,r:14},e=q.s+q.a+q.r;
   if(a==='steigt'){const u=klemm(k/22,0,1);return plus(spur([[0,E0],[12,E0],[24,I,auf]],k),{s:[0,0,(1-auf(u))*26]})}   // springt aus dem Zelt und landet
   if(a==='lauf'){const f=S.ph*TAU,c=cos(f),d=sin(f);return plus(beine(I,S.ph,o.w,o.w*.5,b0-.6,w),{H:[.8,-.7+.6*cos(f*2),0],y:[-.12*c-ST.y[0]*.5,.08,.04*d],c:[.17*c,.07,-.04*d],R:[-1.3*c*o.f,.4*d,0],L:[1.1*c*o.f,.4*d,0]})}
   if(a==='steh'){const Z=plus(I,{H:[0,.35*b,0],c:[0,.03*b,0],R:[0,.35*b,0],L:[0,.35*b,0],n:[.16*sin(t*.019),0,0]});return Z}
   if(a==='light'||a==='special'||a==='ult'){const L=AN[S.nr%AN.length];return spur([[0,S.von||I],[q.s-2,L[0],auf],[q.s+.6,L[1],ab],[q.s+5,L[2]||L[1],auf],[e,I]],k)}
   if(a==='hit')return spur([[0,TR,auf],[4,TR],[10,I]],k);
   if(a==='ko')return spur([[0,S.von||TR],[7,K1,auf],[15,K2,ab],[19,mi(K2,K1,.12)],[24,K2]],t-S.ko);
   if(a==='sieg')return plus(spur([[0,I],[12,SI,auf]],t-S.t0),{R:[0,.8*sin(t*.2),0]});
   if(a==='verloren')return spur([[0,I],[16,VE,weich]],t-S.t0);
   return I}};
 // RITTER: Schild vorn, Schwert hoch; zwei Hiebe im Wechsel
 bew('t_ritter',{H:[0,-.4,0],y:[-.4,.06,0],c:[-.14,.06,0],n:[.3,.02,0],R:[2,-5,11],L:[8.8,-1.4,-4.2],W:[.42,.82,.34],N:[.93,.04,-.34],A:[-4.2,0,5.4,0],B:[4.8,0,-4.2,0]},{b:4.8,w:7.6,f:1,t:.055,A:[
  [{H:[-2.2,-1.8,1],y:[-.7,-.04,.06],c:[-.9,-.06,.1],R:[-5,5,10],L:[9.4,1,-3],W:[-.72,.6,.4],E:[.5,.8,0],s:[.95,0,0]},{H:[3.4,-2.4,0],y:[.22,.2,-.04],c:[.35,.22,-.06],n:[0,.05,0],R:[12.4,-1,2.6],L:[2,-3,-8.4],W:[.97,-.05,-.1],E:[0,-.6,-.8],N:[.5,.1,-.9],A:[-6.4,0,5,.3],B:[8,0,-4.6,0],s:[1.03,0,0]},{H:[3.8,-2.8,-.6],y:[.55,.22,-.08],c:[.85,.2,-.1],R:[5.6,-4,-8.4],L:[-2,-4,-10],W:[-.2,-.4,-.9],E:[-1,0,.2],N:[.1,.1,-1],A:[-5.6,0,5,.5],B:[8.6,0,-4.6,0],s:[.98,0,0]}],
  [{H:[-1.6,-2,-1],y:[.5,0,-.06],c:[.9,-.02,-.1],R:[2,4,-8.4],L:[4,-4,-10],W:[-.6,.5,-.65],E:[.5,.8,0],N:[.3,.1,-1],s:[.95,0,0]},{H:[3.6,-2.4,.4],y:[-.1,.2,.04],c:[-.15,.2,.06],R:[12.6,0,4.6],L:[3,-3,-8.4],W:[.97,.02,.15],E:[0,0,1],N:[.7,.1,-.7],A:[7,0,5,0],B:[-6.4,0,-4.6,.3],s:[1.03,0,0]},{H:[3.6,-2.6,1],y:[-.5,.2,.08],c:[-.75,.16,.12],R:[2,-1,13.4],L:[8,0,-4.6],W:[-.3,.05,.95],E:[-1,0,-.2],A:[7.4,0,5,0],B:[-6,0,-4.6,.5],s:[.98,0,0]}]]});
 // SCHUETZE: seitlich, Bogen links; spannen bis ans Ohr, loslassen
 bew('t_schuetze',{H:[0,-.4,0],y:[.24,.04,0],c:[.14,.04,0],n:[-.26,0,0],R:[2.4,-6.4,9],L:[8.4,-2.6,-8],W:[.6,-.6,-.3],N:[.92,-.1,-.36],A:[-3.8,0,4.6,0],B:[4.4,0,-3.8,0]},{b:4.2,w:7.8,f:1,t:.06,A:[
  [{H:[-1,-1.2,0],y:[.75,-.04,0],c:[.6,-.04,0],n:[-1.05,0,0],R:[-1.2,4.6,7.4],L:[8.6,4.2,-9.6],W:[.9,0,-.4],N:[.7,.02,-.72],A:[-6,0,4.6,0],B:[5.6,0,-4,0],s:[1.02,0,0]},{H:[-.6,-1.2,0],y:[.75,-.05,0],c:[.6,-.06,0],n:[-1.05,0,0],R:[-1.8,4.6,7.8],L:[8.7,4.2,-9.8],N:[.7,.02,-.72],A:[-6,0,4.6,0],B:[5.6,0,-4,0]},{H:[-1.2,-1,0],y:[.75,-.08,0],c:[.6,-.1,0],n:[-1.05,0,0],R:[-6,4,10],L:[8.4,4.6,-9.4],N:[.7,.1,-.72],A:[-6,0,4.6,0],B:[5.6,0,-4,0]}]]});
 // TANK: hinter dem Schild; Stoss mit dem ganzen Koerper
 bew('t_tank',{H:[0,-1.6,0],y:[-.36,.14,0],c:[-.12,.1,0],n:[.3,-.06,0],R:[1,-5,13],L:[10.4,-1.6,-3],W:[.3,.9,.3],N:[.98,.03,-.16],A:[-5.2,0,6.4,0],B:[5.2,0,-5.4,0]},{b:5.8,w:6.6,f:.9,t:.045,A:[
  [{H:[-3.6,-4,0],y:[-.75,.2,0],c:[-.35,.16,0],n:[.6,-.1,0],R:[-5,-2,13],L:[4.6,-1,-4.6],W:[-.4,.9,.3],N:[.98,.02,-.1],A:[-7.4,0,6.4,.3],B:[3.6,0,-5.4,0],s:[.88,0,0]},{H:[6,-2.6,0],y:[-.2,.34,0],c:[-.1,.16,0],n:[.2,-.2,0],R:[-6,-3,12],L:[14.4,1.6,1],W:[-.5,.6,.5],N:[.99,.14,.02],A:[-9,0,6.4,.6],B:[9.4,0,-5.4,0],s:[1.06,0,0]},{H:[5,-2.8,0],y:[-.2,.28,0],c:[-.1,.14,0],R:[-4,-4,12.6],L:[13.4,.6,0],W:[-.2,.8,.4],N:[.99,.08,0],A:[-8.4,0,6.4,.5],B:[8.6,0,-5.4,0],s:[1,0,0]}]]});

 // ---------------------------------------------------------- FARBEN UND BAUTEILE
 const PC=o=>typeof PCOL!=='undefined'&&PCOL[o]?PCOL[o]:'#4a8ad8';
 const F=o=>{const c=PC(o);return{t:Q.mixh(c,'#20242e',.16),t2:Q.mixh(c,'#0c1018',.5),hell:Q.mixh(c,'#ffffff',.25)}};
 const ST='#a9b4c4',ST2='#6d7889',ST3='#3a4150',GO='#e0aa3c',GO2='#a8701e',LE='#5a3a22',LE2='#3c2616',HO='#8a5a32',HO2='#5e3a1e',HAUT='#d79c74',NA='#1a1c24',KE='#59616f';
 const kugeln=(b,L,r,c)=>{an(b,1);for(const[x,y,z]of L)kug(x,y,z,r,r,r,c,{n:5,m:3})};
 // Beine: h Hose, s Schiene, f Schuh, r Dicke, pl = Beinplatten
 const bein=(h,s,f,r=1,pl=0)=>{for(const[t,u,q,sg]of BE){an(t,.05);dreh([[-.8,3.1*r],[2,3.5*r],[6.6,2.8*r]],{c:h,n:8});if(pl){an(t,.9);dreh([[-1.2,4.1*r,4.3*r],[2,4.4*r,4.5*r],[4.6,4*r,4*r]],{c:s,n:8,a0:sg>0?-2.1:-.5,a1:sg>0?.5:2.1})}
   an(u,pl?.9:.1);if(pl)kug(.7,0,0,2.8*r,2.6*r,2.8*r,s,{n:7,m:4});dreh([[.4,2.7*r],[2.8,3*r],[6.6,2.5*r]],{c:pl?s:f,n:8});an(q,pl?.7:.05);dreh([[-2.2,4.7*r,2.9*r,1.8],[-1.2,4.7*r,3*r,1.7],[.6,2.8*r,2.7*r,.5],[2.2,2.5*r,2.4*r,0]],{c:f,n:9,e:.8})}};
 // Arme: o Oberarm, u Unterarm, h Hand, r Dicke
 const arm=(o,u,h,r=1,g=0)=>{for(const[a,f,k]of AR){an(a,g*.3);dreh([[-.6,2.4*r],[2.6,2.8*r],[6.8,2.3*r]],{c:o,n:8});an(f,g);dreh([[-.2,2.3*r],[2.2,2.9*r],[6.4,2.4*r]],{c:u,n:8});an(k,g*.5);kug(0,0,0,2.9*r,2.7*r,2.9*r,h,{n:8,m:5,e:.85})}};
 // Waffenrock vorn (zwei Glieder) und Schoss rundum
 const rock=(c,c2,w,l=1)=>{an(TAB);dreh([[-6,.3,w*1.08],[.8,.35,w]],{c,n:6,e:.4});an(TAB+1);dreh([[-5*l,.25,w*1.1],[.2,.3,w*1.08]],{c:c2,n:6,e:.4})};
 const gurt=(c,g,a,b)=>{an(HIP);dreh([[-.3,a,b],[2,a-.1,b-.1]],{c,n:12,e:.85,auf:1});an(HIP,1);kug(a,.9,0,.8,1.5,1.7,g,{e:.6,n:6,m:4})};
 // Gesicht im Kleinen: Kopf, Nase, Augen. Der Mund steckt unter Bart oder Tuch
 const gesicht=(haut,o={})=>{an(HD);kug(.2,5.8,0,5.2,6,5,haut,{n:12,m:8});kug(5.3,5,0,1.1,1.3,.9,haut,{n:6,m:4});for(const s of SEI){kug(4.75,6.5,s*2,.75,1,.95,'#f4efe6',{n:6,m:4});kug(5.3,6.4,s*1.95,.4,.66,.5,NA,{n:5,m:3});rohr([[5.2,8,s*.8],[4.9,8.4,s*2.2],[3.8,8,s*3.7]],[.55,.7,.2],o.brau||'#4a2c18',4)}};
 const klinge=(y0,y1,w,c,d=.9)=>dreh([[y0,w,d],[y0+(y1-y0)*.75,w*.82,d*.8],[y1-2.6,w*.66,d*.6],[y1,.05,.05]],{c,n:4,sh:[.86,1.15]});
 const schwert=(y1,w,c)=>{an(WPN);dreh([[-4.2,.95],[1.8,1]],{c:LE,n:6});an(WPN,1);kug(0,-5,0,1.5,1.5,1.5,c,{n:7,m:4});rohr([[-5.4,3,0],[-2.6,2.2,0],[2.6,2.2,0],[5.4,3,0]],[.8,1,1,.8],c,6);klinge(2.6,y1,w,'#dfe8f4')};
 // Gewoelbter Schild: sh = [[y, halbe Breite]] von oben nach unten, g Tiefe, wo = Woelbung. Rand und Felder in Farbe
 const sZ=(x,g,wo)=>g-x*x*wo;
 function schild(sh,c,c2,g,wo=.036,mal){const n=6,h=Q.col(c2);for(const[d,s]of[[0,1],[-1.1,0]]){W.neuesTeil();for(let j=0;j<sh.length-1;j++)for(let i=0;i<n;i++){const u=i/n*2-1,v=(i+1)/n*2-1,[y,w]=sh[j],[Y,X]=sh[j+1],p=(y,w,u)=>W.tx([w*u,y,sZ(w*u,g,wo)+d]),m=W.tx([0,(y+Y)/2,s?-30:9]),k=s?Q.col(mal?mal(j,i,n):c):h,f=farb(k,1.1-.04*j);dr(p(y,w,u),p(y,w,v),p(Y,X,v),f,f,f,m);dr(p(y,w,u),p(Y,X,v),p(Y,X,u),f,f,f,m)}}}
 function rand(sh,c,g,r,wo=.036){const P=[];for(const[y,w]of sh)P.push([w,y,sZ(w,g,wo)-.4]);for(const[y,w]of sh.slice().reverse())P.push([-w,y,sZ(w,g,wo)-.4]);P.push(P[0]);rohr(P,r,c,5)}
 const rund=(r,n=10)=>{const L=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI;L.push([Math.cos(a)*r,Math.max(.05,Math.sin(a)*r)])}return L};
 const busch=(c,c2,h)=>{an(HD);for(let i=0;i<5;i++){const u=i/4;kug(-1.4-u*5,h+1.6-u*u*4.4,0,2.4-u*.5,2.3-u*.4,1.5,i%2?c2:c,{n:7,m:4})}};

 // ============================================================ RITTER
 FIG.t_ritter=C=>{const f=F(C.o);
  if(C.v==='a'){   // T2a Schlosswache: Plattenruestung, Topfhelm mit Busch, Wappenschild
   bein(ST3,ST,ST2,1,1);arm(ST3,ST,ST2,1,.9);rock(f.t,f.t2,3.1);an(HIP,.2);dreh([[-3.2,4.6,5.5],[3.4,4.1,4.8]],{c:ST3,n:12,e:.85});gurt(LE,GO,4.9,5.7);
   an(CH,.9);dreh([[-.8,4.2,5],[2,4.9,5.8],[5.4,6.1,6.9],[8.2,6.1,7],[10.6,3.6,4.6]],{c:ST,n:13,e:.9});an(CH);dreh([[.2,5.1,6],[4,6.1,7],[8.6,6.2,7.1]],{c:f.t,n:6,a0:-.62,a1:.62,e:.9});an(CH,1);dreh([[9.8,4.8,5.6],[11.2,4.2,4.6]],{c:GO,n:12,auf:1});
   for(const[a,,,s]of AR){an(a,1);kug(.4,.3,s*.3,4.6,3.8,4.5,ST,{n:10,m:5});dreh([[1.4,4.7,4.7,.4,s*.3],[2.4,4.8,4.8,.4,s*.3]],{c:GO,n:10,auf:1})}
   an(HD,.95);dreh([[-1.4,4.6,4.4,.2],[1,5.7,5.2,.2],[6,6,5.5,.1],[9.6,5.6,5.2,-.1],[12,3.6,3.4,-.3],[13,.3,.3,-.4]],{c:ST,n:13,e:.92});an(HD);dreh([[5.4,6.05,5.55,.25],[6.7,6.1,5.6,.25]],{c:NA,n:8,a0:-.95,a1:.95,auf:1,e:.92});an(HD,1);rohr([[6.3,10,0],[6.7,6.4,0],[6.5,1.4,0]],[.75,.8,.4],GO,5);for(const s of SEI)for(let i=0;i<2;i++)kug(5.6-i*.7,2.9,s*(1.7+i*1.3),.4,.5,.4,NA,{n:4,m:3});
   busch(f.t,f.hell,12.4);schwert(27,2.2,GO);
   const sh=[[9,6],[6,6.6],[1,6.5],[-4,5],[-8,2.7],[-10.6,.1]];an(SHD,.35);schild(sh,f.t,LE2,2.2);an(SHD,1);rand(sh,ST,2.2,.75);rohr([[0,8,2.6],[0,-8,2.6]],.75,GO,4);rohr([[-5.4,3.4,1.5],[0,3.4,2.7],[5.4,3.4,1.5]],.75,GO,4)}
  else{   // T2b Soeldner: Kettenhemd, Eisenhut, Bart, Rundschild aus Holz
   bein('#5b4a3a',LE,LE2,1);arm(KE,LE,HAUT,1);rock(f.t,f.t2,3.4,.9);an(HIP,.3);dreh([[-4.6,5.6,6.6],[0,4.8,5.6],[3.4,4.2,4.9]],{c:KE,n:12,e:.9,auf:1});gurt(LE,GO2,5,5.8);
   an(CH,.3);dreh([[-.8,4.3,5.1],[2,4.9,5.8],[5.4,5.9,6.7],[8.2,5.9,6.8],[10.8,3.6,4.6]],{c:KE,n:12,e:.92});an(CH);dreh([[-1.2,4.8,5.7],[3,5.6,6.4],[7,6.4,7.1],[10.2,5.2,5.8]],{c:f.t,n:12,e:.92,auf:1});rohr([[5.4,9.4,4.4],[6.7,5,0],[4.8,-.4,-4.4]],[.8,.9,.8],LE,5);
   for(const[a,,,s]of AR){an(a);kug(.2,.4,s*.2,3.7,3.2,3.7,f.t2,{n:9,m:5})}for(const[,g]of AR){an(g,.4);dreh([[4.4,3],[6.2,3.1]],{c:GO2,n:8,auf:1})}
   gesicht(HAUT);an(HD);kug(3,1.8,0,3.2,3,3.9,'#7a4420',{n:9,m:5});for(const s of[-1,0,1])dreh([[-3.6,.1,.1,3.8,s*1.4],[1,1.3,1.4,4,s*1.8]],{c:'#8d5228',n:5});rohr([[5.6,3.7,-2.4],[5.9,4,0],[5.6,3.7,2.4]],[.3,.9,.3],'#8d5228',5);for(const s of SEI)kug(-.6,4.4,s*4.6,2.2,3,1,'#7a4420',{n:6,m:4});
   an(HD,.95);dreh([[8.4,8.3,8],[9.1,8,7.7],[9.8,5.7,5.4],[12.4,4.6,4.4],[14,1.6,1.6],[14.4,.2,.2]],{c:ST,n:13});dreh([[8.1,8.4,8.1],[8.7,8.5,8.2]],{c:ST2,n:13,auf:1});
   schwert(24,2.6,GO2);const sh=rund(9);an(SHD);schild(sh,HO,HO2,2,.016,(j,i)=>i%2?HO:'#9c6a3c');an(SHD,1);rand(sh,ST2,2,.8,.016);kug(0,0,2.2,2.6,2.6,1.8,ST,{n:9,m:5});an(SHD);for(const w of[.785,2.356])rohr([[Math.cos(w)*8.2,Math.sin(w)*8.2,1.3],[0,0,2.5],[-Math.cos(w)*8.2,-Math.sin(w)*8.2,1.3]],[.8,1,.8],f.t,4)}};

 // ============================================================ SCHUETZE
 const bogenForm=(c,c2)=>{an(SHD,.1);rohr([[0,-12.6,-1],[0,-10.4,-.2],[0,-5.6,2.2],[0,0,2.8],[0,5.6,2.2],[0,10.4,-.2],[0,12.6,-1]],[.35,.7,1,1.15,1,.7,.35],c,6);an(SHD);dreh([[-1.9,1.4,1.4,0,2.8],[1.9,1.4,1.4,0,2.8]],{c:c2,n:7});an(ZUS);dreh([[0,.17],[1,.17]],{c:'#f4ecd8',n:4});an(ZUS+1);dreh([[0,.17],[1,.17]],{c:'#f4ecd8',n:4});
  an(ZUS+2);dreh([[-.6,.32],[14.6,.32]],{c:'#e0c890',n:4});an(ZUS+2,1);dreh([[14.4,.95],[17.2,.05]],{c:'#e8f0f8',n:4})};
 const koecher=(c,c2)=>{an(CH);orte([-6.4,6,1.4],rot(0,0,.42),()=>{dreh([[-6.4,1.9],[4.6,2.3]],{c,n:8});dreh([[3.8,2.6],[4.8,2.6]],{c:c2,n:8,auf:1});for(const[x,z]of[[-.8,-.8],[.8,-.4],[0,.9]]){dreh([[4,.3,.3,x,z],[8,.3,.3,x,z]],{c:'#e0c890',n:4});dreh([[6.4,.2,.9,x,z],[8.8,.2,.9,x,z]],{c:'#f4f0e0',n:4})}})};
 FIG.t_schuetze=C=>{const f=F(C.o);
  if(C.v==='a'){   // T2a Waldlaeufer: Kapuze und Schultertuch in der Spielerfarbe, Tuch vor dem Mund
   bein('#4a4438',LE,LE2,.92);arm('#4a4a3c',LE,HAUT,.9);rock(f.t2,f.t2,2.8,.6);an(HIP);dreh([[-4.6,4.8,5.8],[.4,4.1,4.8],[3,3.7,4.3]],{c:'#5c5a40',n:11,auf:1});gurt(LE,GO2,4.3,5);
   an(CH);dreh([[-.8,3.8,4.5],[2.4,4.4,5.2],[6,5.2,6],[8.6,5,5.8],[10.6,3.2,4]],{c:'#5c5a40',n:12,e:.92});rohr([[4.6,9.4,-3.8],[5.9,5,0],[4.2,-.2,4]],[.8,.9,.8],LE,5);dreh([[6.8,6.6,7.8],[9.2,5.8,7],[11.6,3.9,4.6]],{c:f.t,n:12,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU+.4;dreh([[4.6,.1,.1,cos(a)*6.6,sin(a)*7.8],[7.4,1.4,1.7,cos(a)*5.8,sin(a)*7]],{c:i%2?f.t:f.t2,n:4})}
   gesicht(HAUT);an(HD);dreh([[.2,4.9,4.8,.5],[2.8,5.5,5.1,.5],[4.4,5.5,5.1,.4]],{c:f.t2,n:10,auf:1});dreh([[-1.6,5.4,5.4,-.4],[2,6.4,6.2,-.6],[7,6.5,6.3,-.7],[10.6,5.8,5.4,-.6],[13,3.4,3,-1.8],[14.6,1.2,1,-3.8]],{c:f.t,n:12,a0:.78,a1:5.5,auf:1});rohr([[3.9,-1,-3.8],[4.4,4.6,-4.6],[4,9.4,-3.4],[4.2,11.6,0],[4,9.4,3.4],[4.4,4.6,4.6],[3.9,-1,3.8]],.75,f.hell,5);dreh([[10.4,5.3,4.6,-.2],[12.6,3.2,2.8,-1.2]],{c:f.t,n:10});
   koecher(LE,GO2);bogenForm(HO,LE2)}
  else{   // T2b Stadtschuetze: Federhut, Weste, blonder Zopf, heller Bogen
   bein('#6a5a44',LE,LE2,.92);arm('#efe4cc',LE,HAUT,.9);rock(f.t,f.t2,2.7,.5);an(HIP);dreh([[-4.2,4.7,5.6],[.4,4.1,4.8],[3,3.7,4.3]],{c:f.t,n:11,auf:1});gurt(LE2,GO,4.3,5);
   an(CH);dreh([[-.8,3.8,4.5],[2.4,4.4,5.2],[6,5.1,5.9],[8.6,4.9,5.8],[10.6,3.1,3.9]],{c:'#efe4cc',n:12,e:.92});dreh([[-1,4.2,4.9],[3,4.9,5.6],[8,5.5,6.2],[10,4.6,5.4]],{c:f.t,n:10,a0:.36,a1:5.92,auf:1});rohr([[4.6,9.4,-3.8],[5.7,5,0],[4.2,-.2,4]],[.7,.8,.7],LE,5);dreh([[9.8,4.6,5],[11.6,3.4,3.6]],{c:f.hell,n:10,auf:1});for(const[,g]of AR){an(g);dreh([[3.8,3.1],[6.4,2.8]],{c:LE2,n:8})}
   gesicht('#e8b48c',{brau:'#a8702c'});an(HD);rohr([[5.2,2.7,-1.1],[5.5,2.4,0],[5.2,2.7,1.1]],[.15,.4,.15],'#a85a48',4);dreh([[1.4,4,5.1,-2],[5,5.3,5.6,-1],[9,5.6,5.5,-.5]],{c:'#d8a040',n:10,a0:1.15,a1:5.13,auf:1});rohr([[-4.6,4,1],[-7,.6,2],[-7.4,-3.6,2.4],[-7,-7.6,2.2]],[2,1.8,1.5,.3],'#d8a040',6);
   an(HD);dreh([[8.8,7.6,6.6,.8],[9.6,7.4,6.4,.7],[10.2,5.5,5.2,-.2],[13,4.6,4.2,-.8],[14.4,1.2,1.2,-1.4]],{c:f.t,n:12});dreh([[9.8,5.7,5.4,-.2],[11,5.5,5.2,-.3]],{c:GO,n:12,auf:1});for(const[z,h]of[[4.6,0],[5.4,-1.6]])rohr([[1.6,10.6,z],[-2.4,14.4+h,z+1.2],[-7.4,16+h,z+1.4],[-11,14.6+h,z+1]],[.4,1.1,.9,.1],h?f.hell:'#f4f0e0',5);
   koecher('#8a3a2a',GO);bogenForm('#c89048',GO2)}};

 // ============================================================ TANK
 FIG.t_tank=C=>{const f=F(C.o);
  if(C.v==='a'){   // T2a Bollwerk: schwere Platten, Turmschild, Streitkolben
   bein(ST3,ST2,ST3,1.25,1);arm(ST3,ST2,ST3,1.25,.9);rock(f.t,f.t2,3.8);an(HIP,.9);dreh([[-3.6,6.2,7.4],[0,5.8,6.9],[3.6,5.2,6.2]],{c:ST2,n:13,e:.85});gurt(LE2,GO,6.2,7.3);
   an(CH,.95);dreh([[-1,5.4,6.4],[2.4,6.6,7.8],[6.4,8,9.2],[9.6,7.6,8.8],[12.2,4.6,5.8]],{c:ST2,n:14,e:.88});dreh([[-.4,6.2,7.2],[3,7.3,8.4],[7,8.5,9.6]],{c:ST,n:7,a0:-.7,a1:.7,e:.88});an(CH);dreh([[1,7,8],[6.6,8.8,9.8]],{c:f.t,n:3,a0:-.2,a1:.2,e:.88});an(CH,1);dreh([[10.6,7,8],[13.4,6.6,7.2],[13.8,5.6,6.2]],{c:ST,n:13,auf:1});
   for(const[a,,,s]of AR){an(a,1);kug(.2,.4,s*.8,6.4,5.2,6.4,ST2,{n:11,m:6});dreh([[1.4,6.6,6.6,.2,s*.8],[2.8,6.8,6.8,.2,s*.8]],{c:GO,n:11,auf:1});dreh([[-4.8,2.2,3.4,0,s*.8],[-3.6,2.8,4,0,s*.8]],{c:f.t,n:7})}
   an(HD,.95);dreh([[-1.6,5.4,5.3,.2],[2,6.4,6,.3],[7,6.6,6.2,.2],[11,6.2,5.8,0],[11.9,5.2,4.9,0]],{c:ST,n:12,e:.75});an(HD);dreh([[6.2,6.75,6.3,.3],[7.4,6.75,6.3,.3]],{c:NA,n:6,a0:-.9,a1:.9,auf:1,e:.75});an(HD,1);dreh([[10.6,6.5,6.1,0],[11.7,6.5,6.1,0]],{c:GO,n:12,auf:1,e:.75});rohr([[6.9,10.6,0],[7.3,6.8,0],[7,-.6,0]],[.8,.9,.7],GO,5);for(const s of SEI)for(let i=0;i<3;i++)kug(6.5-i*.3,3.6-i*1.2,s*2.2,.4,.4,.9,NA,{n:4,m:3});
   an(WPN);dreh([[-5,1.1],[14,1.05]],{c:LE,n:6});an(WPN,1);dreh([[12.6,1.8],[13.6,3.2],[17,3.4],[18.4,1.6]],{c:ST2,n:8});for(let i=0;i<6;i++){const a=i/6*TAU;dreh([[13,.5,.5,cos(a)*3.2,sin(a)*3.2],[15.3,1,1,cos(a)*4.6,sin(a)*4.6],[17.4,.4,.4,cos(a)*3.2,sin(a)*3.2]],{c:ST,n:4})}kug(0,-5.6,0,1.6,1.6,1.6,GO,{n:6,m:4});
   const sh=[[15,6.6],[13,8.2],[6,8.8],[-3,8.8],[-11,8],[-14.4,5.4]];an(SHD,.5);schild(sh,ST2,LE2,3.4,.042,(j,i)=>i===2||i===3?f.t:ST2);an(SHD,1);rand(sh,ST,3.4,1.05,.042);for(const y of[8.4,-6.4])rohr([[-8.2,y,.6],[0,y,3.7],[8.2,y,.6]],[.7,.9,.7],ST,4);kug(0,1,3.6,3,3,2.2,GO,{n:9,m:5});kugeln(SHD,[[6.4,11,1.8],[-6.4,11,1.8],[6.6,-10,1.7],[-6.6,-10,1.7]],.9,GO)}
  else{   // T2b Schildbrecher: Hoernerhelm, grosser Bart, Fell, riesiger Rundschild, Axt
   bein('#5b4a3a',ST3,LE2,1.25);arm(HAUT,LE,HAUT,1.3);rock(f.t,f.t2,3.8,.8);an(HIP);dreh([[-4.8,6.6,7.8],[0,6,7.1],[3.6,5.4,6.4]],{c:LE,n:12,e:.9,auf:1});gurt(LE2,GO,6.3,7.4);
   an(CH,.3);dreh([[-1,5.8,6.8],[2.4,7.2,8.2],[6.4,8,9],[9.6,7.2,8.4],[12,4.4,5.6]],{c:KE,n:13,e:.92});an(CH);dreh([[-1.2,6.3,7.2],[3,7.8,8.7],[6.4,8.4,9.3]],{c:f.t,n:12,auf:1});for(let i=0;i<7;i++){const a=.75+i/6*4.78;orte([cos(a)*5.6-.6,10.8,sin(a)*8.4],rot(-a,.5,0),()=>dreh([[-4.4,.1,.1,1.5],[-1,2,2.8,.5],[2,1.2,1.8,-.3]],{c:i%2?'#6a5646':'#8a745e',n:4,auf:1,sh:[.7,1.15]}))}
   for(const[,g]of AR){an(g,.9);dreh([[2.4,3.8],[6,3.5]],{c:ST2,n:7});dreh([[5.4,3.9],[6.6,3.9]],{c:GO2,n:8,auf:1})}
   gesicht(HAUT,{brau:'#b8521c'});an(HD);kug(3,1.2,0,3.9,3.6,4.8,'#b8521c',{n:8,m:4});for(const[x,z,l]of[[5,0,-9],[4.4,2.4,-7],[4.4,-2.4,-7]])dreh([[l,.2,.2,x,z],[l+3,1.4,1.5,x+.4,z],[1,1.8,1.9,x-.6,z]],{c:z?'#c8622a':'#d87438',n:5});for(const s of SEI)rohr([[5.9,4,s*.3],[5.8,3.4,s*2.4],[4.4,1.6,s*4]],[.9,1.1,.2],'#d87438',5);an(HD,1);kug(5.3,-6,0,1.1,.8,1.1,GO,{n:6,m:3});
   an(HD,.95);dreh([[7.6,6.2,5.9,-.1],[10.4,5.6,5.3,-.2],[13,3.2,3,-.4],[13.9,.3,.3,-.5]],{c:ST2,n:12});dreh([[7.2,6.6,6.3,-.1],[8.8,6.5,6.2,-.1]],{c:GO,n:12,auf:1});rohr([[6.4,9,0],[6.9,6.6,0],[6.6,4.6,0]],[.9,.8,.4],GO,5);an(HD,.2);for(const s of SEI)rohr([[-.2,9.4,s*5],[-.6,10.6,s*8.6],[.6,14,s*10.8],[2.8,17.6,s*10.2]],[2,1.8,1.2,.06],'#efe4cc',5);
   an(WPN);dreh([[-6,1.1],[18,1.05]],{c:HO2,n:6});an(WPN,1);for(const s of SEI)dreh([[9,.05,.6,s*5.6],[10,2.4,.8,s*4.4],[13.4,3.4,1,s*2.8],[16.8,2.4,.8,s*4.4],[17.8,.05,.6,s*5.6]],{c:'#c4d0e2',n:4});dreh([[11,1.7],[16,1.7]],{c:GO2,n:6});
   const sh=rund(13.4,9);an(SHD);schild(sh,HO,HO2,3,.012,(j,i)=>(i+(j>5?1:0))%2?f.t:HO);an(SHD,1);rand(sh,ST2,3,1.1,.012);kug(0,0,3.2,4,4,2.8,ST,{n:8,m:4});kug(0,0,5.6,1.5,1.5,1.6,GO,{n:6,m:4});const L=[];for(let i=0;i<6;i++){const a=i/6*TAU+.39;L.push([cos(a)*10.6,sin(a)*10.6,1.9])}kugeln(SHD,L,.95,GO)}};

 // ---------------------------------------------------------- ANMELDEN beim Knechte-Weg (H3D.ally). k Groesse, C Farben, key Form, h Haltung, al Deckkraft beim Sterben, vor Formen fuers Ladebild
 const GRO={t_ritter:.72,t_schuetze:.7,t_tank:.8};
 const farben=(kd,o,v=VA[REIHE.indexOf(kd)])=>({o:o|0,v,scale:1,key:kd+v+(o|0)});
 for(const kd in GRO){W.neu(kd);const N=H3D.NEU[kd];if(!N)continue;N.kn={k:GRO[kd],C:a=>farben(kd,a.bes),key:a=>farben(kd,a.bes).key,
  h(a,h){const K=TRUPPEN.W[TRUPPEN.ART[kd]],ac=a.act;h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';h.mv=ac==='attack'?{s:K.ws,a:3,r:Math.max(4,K.wr-3)}:null},
  al:a=>a.act!=='die'?1:klemm((40-a.at)/12,0,1),
  vor:V=>V.P.map((p,s)=>p&&!p.gone&&!p.bot?farben(kd,s):null).filter(Boolean)}}

 // ---------------------------------------------------------- KREIS AM BODEN: Ring, weicher Innensaum und die Plaetze der Truppen. Folgt der Hoehe des Bodens
 const NS=72,PL=TRUPPEN.MAXK;let K=null;
 function netz(X){const T=K.T,g=new T.BufferGeometry(),p=[],c=[],ix=[];X.p=p;for(let i=0;i<=NS;i++)for(let j=0;j<4;j++){p.push(0,0,0);c.push(1,1,1,[0,.95,.95,0][j]*(j===0?1:1))}
  for(let i=0;i<=NS;i++){p.push(0,0,0,0,0,0);c.push(1,1,1,.22,1,1,1,0)}
  for(let i=0;i<NS;i++){for(let j=0;j<3;j++){const a=i*4+j,b=a+4;ix.push(a,b,a+1,b,b+1,a+1)}const a=(NS+1)*4+i*2;ix.push(a,a+2,a+1,a+2,a+3,a+1)}
  const o0=(NS+1)*6;for(let n=0;n<PL;n++){for(let i=0;i<10;i++){p.push(0,0,0,0,0,0);c.push(1,1,1,.75,1,1,1,.1)}for(let i=0;i<10;i++){const a=o0+n*20+i*2,b=o0+n*20+(i+1)%10*2;ix.push(a,b,a+1,b,b+1,a+1)}}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4));g.setIndex(ix);
  const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),n=new T.Mesh(g,m),d=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,opacity:.22}));
  n.renderOrder=3;d.renderOrder=6;n.frustumCulled=d.frustumCulled=false;X.g=new T.Group();X.g.add(n);X.g.add(d);X.m=m;X.d=d.material;X.geo=g;X.g.visible=false;X.k=''}   // d: scheint schwach durch Mauern und Figuren
 function form(X,C){const a=X.geo.attributes.position,A=a.array,YS=K3D.YS,M=K3D.M;let q=0;const h=(x,y)=>K3D.hAt(clamp(x,1,M.w-1),clamp(y,1,M.h-1)),setz=(x,y)=>{A[q++]=x;A[q++]=h(x,y)+1.1;A[q++]=y*YS};
  const pt=(w,r)=>setz(C.x+cos(w)*r,C.y+sin(w)*r/YS),R=C.r;for(let i=0;i<=NS;i++){const w=i/NS*TAU;for(const r of[R-2.6,R-1,R+.8,R+2.2])pt(w,r)}for(let i=0;i<=NS;i++){const w=i/NS*TAU;pt(w,R-1);pt(w,R*.55)}
  for(const[x,y]of TRUPPEN.plaetze(C.x,C.y,R))for(let i=0;i<10;i++){const w=i/10*TAU;setz(x+cos(w)*5.4,y+sin(w)*5.4/YS);setz(x+cos(w)*3.4,y+sin(w)*3.4/YS)}a.needsUpdate=true}
 function lebe(X){const C=TRUPPEN.bildKreis();if(!C){X.g.visible=false;return}const k=(C.x|0)+','+(C.y|0)+','+C.r;if(k!==X.k){X.k=k;form(X,C)}
  const c=C.ok?'#6dffa0':'#ff5a4a';X.m.color.set(c);X.d.color.set(c);X.m.opacity=.8+.2*sin(tick*.12);X.g.visible=true}
 {const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{if(Wv&&Wv.srv){K=Kx;const X=r.trk={};netz(X);r.g.add(X.g);r.mats.push(X.m,X.d)}}catch(e){console.error('TRUPP3D netze',e)}return r};
  KBILD.lebe=function(r,V,me){l0(r,V,me);if(r.trk)try{lebe(r.trk)}catch(e){console.error('TRUPP3D lebe',e)}}}
 return{farben,GRO,get v(){return VA},set v(x){VA=/^[ab]{3}$/.test(x)?x:x==='b'?'bbb':'aaa'}}})();
