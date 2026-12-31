// Fallen Thrones - SURVIVAL, Welt ATLANTIS: Figuren und Bewegungen. Neu: SIRENE (nixe) und KUGELFISCH (kugler). Neue Form: Riesenkrabbe (laeuft seitlich), Blitzaal, Tiefseeritter (Taucherglocke), Haikrieger (Flosse unter Wasser). Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten H3N.W wie monster3d_a.js und monster3d_b.js, Bewegungen ueber BWG.mon wie bewegung3d_mon.js. Regeln und Zeiten: survival_atlantis.js (ATLANTIS.N).
// Figur blickt nach +x, y ist oben, z rechts. Haltung nur aus act, at, ma (alles im Schnappschuss, Gaeste sehen dasselbe). ?mobs=0: alles bleibt beim Alten.
// Budget wie monster3d_a.js: leicht rund 1200 Dreiecke und 14 Knochen, schwer 2500 und 20.
const MON3C=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined'||typeof BWG==='undefined'||!BWG||!BWG.mon||typeof ATLANTIS==='undefined'||!ATLANTIS||typeof MON3==='undefined'||!MON3)return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,SHD,TAB,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,dreh,kug,rohr,flach,klemm,auf,ab,weich,OFS:O,D,BEW,FIG,mix}=W,{V,plus,wipp,huegel,stufe,takt}=BWG,{steh,lauf,hieb,zug,steigt,mon}=BWG.mon,NZ=ATLANTIS.N;
 const TAU=6.28318,PI=3.14159,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,exp=Math.exp,SEI=[1,-1],z01=v=>klemm(v,0,1);
 const an=(b,g=0)=>{W.K=b;W.GL=g},leucht=c=>Q.hot(c,1.4),gross=(R,f,g=f)=>[mul(R[0],f),mul(R[1],g),mul(R[2],f)],EINS=rot(0,0,0);
 const seg=(setz,i,a,e,h=[0,1,0],f=1)=>{const Y=nrm(sub(e,a));let X=quer(h,Y);if(!(Math.hypot(...X)>.5))X=quer([1,0,.1],Y);setz(i,[mul(X,f),Y,mul(crs(X,Y),f)],a)};
 // Weich hinterher: S[n] = {x Werte, v Tempo}, k Kraft, d Nachschwingen
 const zieh=(S,n,z,k,d,dt)=>{let f=S[n];if(!f)f=S[n]={x:z.slice(),v:z.map(()=>0)};for(let q=0;q<dt;q++)for(let i=0;i<z.length;i++){f.v[i]=(f.v[i]+(z[i]-f.x[i])*k)*d;f.x[i]+=f.v[i]}return f.x};
 const art=(p,a)=>p.steigt?'steigt':p.ma||a;
 // ---------------------------------------------------------- FARBEN. Elite: Goldton wie bei den anderen
 const PAL={
  nixe:{haut:'#ffdcc8',haut2:'#7a3cc8',bauch:'#e8b8ff',m:'#ffd27a',m2:'#c88a2e',a:'#fff2dc',g:'#ff8ae0',flosse:'#ff7ac8',haar:'#ff4aa8'},
  kugler:{haut:'#ffc42e',haut2:'#c8661a',bauch:'#fff6dc',m:'#ffe9a0',m2:'#e0562a',a:'#fff6dc',g:'#ffffff',flosse:'#ff8a3a'}};
 const GOLD={haut:'#e6b032',haut2:'#7a4a18',bauch:'#ffe9a0',m:'#f4c430',m2:'#a8701e'};
 const gold=(P,kd)=>{const R=Object.assign({},P);for(const[k,f]of[['haut',.68],['haut2',.6],['bauch',.5],['m',.85],['m2',.8]])R[k]=Q.mixh(P[k],GOLD[k],f);R.flosse=Q.mixh(P.flosse,GOLD.m,.5);R.a=R.g='#ffe27a';if(P.haar)R.haar='#ffcf3a';if(kd==='kugler'){R.haut='#e88a1a';R.haut2='#7a2410';R.m='#ffe27a';R.m2='#a01828'}return R};   // der Kugelfisch ist schon gelb: Elite dunkler, mit roten Spitzen
 const CC=new Map(),farben=(kd,el)=>{const key=kd+(el?'+':'');let C=CC.get(key);if(!C)CC.set(key,C={scale:1,el:!!el,P:el?gold(PAL[kd],kd):PAL[kd],key});return C};

 // ============================================================ SIRENE (leicht, Fernkampf): Oberkoerper einer Frau in Muschelruestung, unten ein langer Fischschwanz, auf dem sie gleitet. Im Lied stellt sich ein grosser Faecher auf. 14 Knochen
 // ZUS 0..3 Schwanz, 4 Schwanzflosse, 5 Haare, 6 und 7 Faecher
 D.nixe={hh:14.4,ta:1.6,ha:9.4,kh:15,sh:[7.6,4.4],bm:5,oa:5.4,ua:5.8,hw:1.4,os:4,us:4,kn:1,ro:0,kl:4,takt:1.7,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,dt,setz,hp,Mh,cb,Mc,ko,Mk,v,vf,vs}=x,k=p.at|0,T=tk+(S.mP||0),aus=a==='ko'?z01((tk-S.ko)/16):0,sing=a==='a2'?auf(z01(k/16)):0;
   const g=zieh(S,'cF',[sing,klemm(v,0,1.6),klemm(vf*.4,-.5,.8),klemm(vs*.5,-.6,.6)],.16,.72,dt),ph=S.ph*TAU,w=.16+.5*g[1]+.14*sing;
   let P=hp;const L=[6.6,6.4,6,5.6],N=[[.22,-1,0],[-.5,-.95,0],[-1,-.16,0],[-1,.02,0]];
   for(let i=0;i<4;i++){const s=sin(ph*1.5+T*.05-i*1.1)*w*(i?.5+i*.4:.12),d=nrm([N[i][0]-(i<2?aus*.8:0),N[i][1]*(1-(i<2?aus*.7:0)),s]),e=add(P,mul(d,L[i]));if(e[1]<1.7)e[1]=1.7;seg(setz,ZUS+i,P,e,[0,0,1]);P=e}
   {const s=sin(ph*1.5+T*.05-4.4)*w*1.6;setz(ZUS+4,rot(PI+s*.6,-.35-.5*sing-.12*sin(T*.07),0),P)}
   setz(ZUS+5,mm(Mk,rot(g[3]*.6+.06*sin(T*.04),-.12-g[2]*.5-.22*g[0]+.05*sin(T*.055),0)),ko);
   const f=(.42+.78*g[0]+.04*sin(k*.5)*sing)*(1-.7*aus);for(let i=0;i<2;i++){const s=SEI[i];setz(ZUS+6+i,gross(mm(Mc,rot(s*(.9-.5*g[0]),-.2,s*(.62-.5*g[0]+.05*sin(T*.08)))),f),add(cb,ap(Mc,[-2.6,6.4,s*1.2])))}}};
 {const m=P=>flach(Object.assign({H:[0,0,0],y:[0,.06,0],c:[0,.02,0],n:[0,0,0],R:[4,-3,8],L:[4,-3,-8],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,2,1,0],B:[0,2,-1,0],s:[1,0,0]},P)),I=m({});
  BEW.nixe=(a,p,S,w)=>I;
  BWG.FEST.push('A380');
  mon('A380','nixe','Sirene: gleitet auf dem Schwanz, wirft Toene, singt mit weit offenen Armen',{
   steh:X=>{const t=X.tk,b=sin(t*.05);return plus(X.I,{H:[0,.5*b,.9*sin(t*.027)],y:[.06*sin(t*.027),0,-.05*sin(t*.027)],c:[0,-.03*b,.06*sin(t*.027-.6)],n:[.14*sin(t*.019),.03*b,.08*sin(t*.027-1)],R:[.6*sin(t*.05-1),.9*sin(t*.05-.7),.5],L:[.6*sin(t*.05-1.6),.9*sin(t*.05-1.4),-.5]})},
   lauf:X=>{const f=X.S.ph*TAU*1.5;return plus(X.I,{H:[1,.5*sin(f*2),1.3*sin(f)],y:[.16*sin(f+.6),.14,-.09*sin(f)],c:[-.12*sin(f),.02,.09*sin(f-.6)],n:[0,-.08,.05*sin(f-1)],R:[-3.4+.7*sin(f),-1.4,.8],L:[-3.4-.7*sin(f),-1.4,-.8]})},
   light:hieb([[{H:[-2,.6,0],y:[-.36,-.08,0],c:[-.4,-.16,0],n:[.5,0,0],R:[-3,4,8],L:[7,3,-5]},{H:[.4,.4,0],y:[-.05,.06,0],c:[0,.04,0],R:[6,6,6],L:[5,0,-8]},{H:[2.4,0,0],y:[.26,.18,0],c:[.34,.14,0],n:[-.4,-.04,0],R:[11,3,1],L:[-1,-2,-9]},{H:[2.2,-.4,0],y:[.3,.2,0],c:[.36,.16,0],n:[-.4,-.04,0],R:[10,1,-2],L:[-2,-2,-9]},{H:[.6,0,0],R:[6,-2,6],L:[3,-3,-8]}]],{fuss:[0]}),
   a2:X=>{const k=X.k,z=auf(z01(k/15)),b=sin(k*.11),q=sin(k*.055);return plus(X.I,{H:[-.4*z,(2+.8*b)*z,1.2*q*z],y:[.1*q*z,-.08*z,-.05*q*z],c:[.08*q*z,(-.2-.06*b)*z,.05*q*z],n:[.12*q*z,(-.42-.07*b)*z,0],R:[(1+.8*b)*z,(8+1.6*b)*z,(2.6+.6*b)*z],L:[(1+.8*b)*z,(8-1.6*b)*z,(-2.6-.6*b)*z],s:[.03*b*z,0,0]})},
   // kein 'hit' anmelden: bewegung3d.js legt Treffer als Schicht darueber und braucht dafuer o.schlag. Ohne das fiele die Figur beim ersten Treffer auf die Bildtafel zurueck
   steigt:X=>{const k=X.k,u=z01(k/22);return plus(X.I,{s:[.1*huegel(k,8,26),0,-(1-auf(u))*34],y:[(1-auf(u))*4,0,0],R:[0,9*huegel(k,2,30),0],L:[0,9*huegel(k,2,30),0],n:[0,-.4*huegel(k,4,28),0]})},
   ko:zug([{H:[-1,1.6,0],y:[.2,-.3,.1],c:[.1,-.4,.1],n:[.1,-.6,.1],R:[0,8,9],L:[0,8,-9]},{H:[-2,-9,1],y:[.5,.3,.3],c:[.2,.5,.2],n:[.2,.5,.3],R:[7,-4,8],L:[5,-5,-8],s:[.8,0,0]}],[[0,'I','h'],[6,0],[17,1],[18,1,'h']],{zeit:X=>X.w.tk-X.S.ko})},{hk:0})}
 FIG.nixe=C=>{const P=C.P;
  an(HIP,.3);dreh([[-2.4,3.4,3.3],[.4,3.6,3.5],[2.6,2.7,2.7]],{c:P.haut2,n:8});dreh([[1.4,3.3,3.3],[2.6,3,3]],{c:P.m,n:8,auf:1});
  an(CH);dreh([[-.8,2.6,2.6],[2.4,2.5,2.8],[6,3,3.8],[8.6,2.2,3.4],[10,1.1,1.2]],{c:P.haut,n:8});an(CH,.6);dreh([[3.4,3.1,3.6],[5.6,3.8,4.2],[7.6,3,3.9]],{c:P.m,n:8,auf:1});for(const s of SEI)kug(2.6,5.8,s*1.7,1.5,1.7,1.6,P.m,{n:7,m:4});kug(3.8,4.2,0,.7,.9,.7,P.a,{n:5,m:3});
  for(const s of SEI)kug(0,8.2,s*4.2,1.9,1.5,1.8,P.m,{n:6,m:3});
  an(HD);kug(.3,4,0,3.5,4,3.3,P.haut,{n:9,m:6});for(const s of SEI){kug(3.2,4.1,s*1.45,.5,.95,.75,'#2a1040',{n:5,m:3});kug(-.6,3.6,s*3.7,.5,1.6,1.3,P.flosse,{n:4,m:3})}kug(3.4,2.1,0,.5,.45,.8,'#c0306a',{n:5,m:3});
  // Krone aus Korallen, leuchtet: daran erkennt man sie von weitem
  an(HD,2);dreh([[5.6,3.5,3.3],[6.9,3.1,3]],{c:leucht(P.m),n:9,auf:1});for(let i=0;i<5;i++){const w=(i-2)*.72,l=i===2?4.6:abs(i-2)===1?3.2:2;rohr([[2.8*cos(w),6.4,sin(w)*2.8],[(3.1+l*.3)*cos(w),6.6+l,sin(w)*(3.1+l*.3)]],[1,.08],leucht(P.m),4)}for(const s of SEI)kug(3.35,4.3,s*1.5,.35,.5,.4,'#ffffff',{n:4,m:3});
  an(ZUS+5);kug(-1.2,5,0,3.9,4,4.2,P.haar,{n:8,m:5});for(const[z,l,b]of[[0,15,1.9],[2.4,13,1.6],[-2.4,13,1.6]])rohr([[-2,6,z],[-6.4,4.4,z*1.5],[-8.4,-1.4,z*1.9],[-7.4-l*.2,-l*.62,z*2.3]],[b,b*1.15,b*.9,.1],P.haar,5);an(ZUS+5,2);for(const z of[-1.4,1.4])rohr([[-1,8.6,z],[-6.6,6.6,z*1.8],[-9.6,-.6,z*2.4]],[.3,.35,.05],leucht(P.g),3);
  for(const[a,f]of[[UAR,FAR],[UAL,FAL]]){an(a);dreh([[-.4,1.3],[5.4,1.05]],{c:P.haut,n:6});an(f);dreh([[0,1.1],[4.8,.85]],{c:P.haut,n:6,auf:1});kug(0,5.8,0,1.1,1.3,1.1,P.haut,{n:5,m:3});an(f,.6);dreh([[2.4,1.4],[4.2,1.3]],{c:P.m,n:6,auf:1});an(f);kug(-1.4,2,0,1.5,2,.3,P.flosse,{n:5,m:3})}
  const r=[3.4,3.1,2.4,1.7,1];for(let i=0;i<4;i++){const L=[6.6,6.4,6,5.6][i];an(ZUS+i,.35);kug(0,0,0,r[i],r[i],r[i],P.haut2,{n:7,m:4});dreh([[0,r[i],r[i]],[L,r[i+1],r[i+1]]],{c:i%2?P.haut2:Q.mixh(P.haut2,P.flosse,.28),n:7,auf:1});if(i<3){an(ZUS+i,.6);dreh([[L*.5,r[i]*.92+.35,r[i]*.92+.35],[L*.62,r[i]*.88+.3,r[i]*.88+.3]],{c:P.flosse,n:7,auf:1})}}
  an(ZUS+4,.2);for(const s of SEI){rohr([[0,0,0],[4,.6,s*4],[9,1.6,s*8.4]],[1,1.7,.1],P.flosse,4);rohr([[0,0,0],[5,.4,s*2],[8.4,.8,s*3.4]],[.8,1.1,.1],P.haut2,4)}
  for(let i=0;i<2;i++){const s=SEI[i];an(ZUS+6+i,.2);for(let j=0;j<4;j++){const w=.12+j*.42,l=17-j*1.8;rohr([[0,0,0],[-.6,cos(w)*l*.55,s*sin(w)*l*.55],[-1.4,cos(w)*l,s*sin(w)*l]],[.6,2,.9],j%2?P.flosse:P.bauch,4);an(ZUS+6+i,2);kug(-1.4,cos(w)*l,s*sin(w)*l,1,1,1,leucht(P.g),{n:5,m:3});an(ZUS+6+i,.2)}}};

 // ============================================================ KUGELFISCH (leicht): watschelt auf zwei Flossen. Blaeht sich auf, stellt die Stacheln auf, schiesst sie ab und ist danach ein schlapper Sack. 8 Knochen
 // HIP Leib, HD Gesicht, ZUS 0 grosse Stacheln (sechs waagrecht, wie die Pfeile am Boden), 1 kleine Stacheln, 2 Schwanz, 3 und 4 Flossen, 5 und 6 Fuesse. S.kB = [Groesse, Stacheln, Hoehe, breit]
 D.kugler={hh:9.6,ta:1,ha:6,kh:12,sh:[2,6],bm:1,oa:3,ua:3,hw:3,os:2,us:2,kn:1,ro:0,kl:2,takt:2.9,kk:1,zier:false,fx:false,art,
  zusatz(x){const{p,S,art:a,tk,dt,setz,v}=x,k=p.at|0,T=tk+(S.mP||0),t=tk-(S.ko||0),A=NZ.kugler,f=S.ph*TAU,g=klemm(v,0,1.2),dr=a==='a1';
   let z=[1,.5,0,1],kr=.16,da=.74;
   if(dr){const u=z01(k/(A.ws-8)),st=(Math.floor(u*4)+weich(z01((u*4%1)*1.8)))/4;z=[1+.72*st,.5+.62*st,2.4*st,1];kr=.42;da=.62}
   if(a==='a2'){z=k<3?[1.9,1.5,3,1]:[1.1,.1,1,1.1];kr=.4;da=.7}
   if(a==='a3'){const u=stufe(k,A.matt-22,A.matt-2);z=[.8+.2*u,.12+.38*u,-1.6*(1-u),1.3-.3*u]}
   if(a==='hit')z=[.92,.6,0,1.12];if(a==='steigt')z=[k<16?.8:1.04,.5,0,1];if(a==='ko')z=[max(.42,1.5-t*.05),.2,0,1];
   const B=zieh(S,'kB',z,kr,da,dt),r=7.2*B[0],zi=dr?stufe(k,A.ws-16,A.ws-4)*.5:0,h=max(4.2,r*.9/B[3]+2.2)+B[2]+.9*abs(sin(f))*g+(a==='steh'?.35*sin(T*.07):0);
   let o=[zi*sin(k*2.3),h,zi*sin(k*1.9+1)],R=rot(.1*sin(f)*g+(a==='a3'?.12*sin(k*.14):0),-.1*g+(a==='a3'?.16:0)-(dr?.14*B[0]-.14:0),.17*sin(f)*g+(a==='a3'?.1*sin(k*.11):0)+zi*.1*sin(k*1.7));
   if(a==='steigt'){const u=z01(k/20);o[1]+=-26*(1-auf(u))+9*sin(u*PI);R=rot(-(1-u)*5,0,0)}
   if(a==='ko'&&t>3){const u=t-3,w=u*.52;o=[(4+u*.5)*sin(w)-u*.4,9+u*1.1-.006*u*u+3*sin(u*.7),(4+u*.4)*cos(w)-4];R=mm(rot(-w*1.5,0,0),rot(0,-.7+.5*sin(u*.9),u*.5))}      // saust davon wie ein losgelassener Ballon
   const q=1/B[3],M=[mul(R[0],B[0]*(1+(B[3]-1)*.6)),mul(R[1],B[0]*q),mul(R[2],B[0]*(1+(B[3]-1)*.6))],at=(v0)=>add(o,ap(M,v0));
   setz(HIP,M,o);const s=max(.05,B[1])*B[0];setz(ZUS,gross(R,s,s*q),o);setz(ZUS+1,gross(R,s*.98,s*.98*q),o);
   const gf=.55+.45*B[0];setz(HD,gross(R,gf,gf*(a==='a3'?.86:1)),at([6.1,.6,0]));
   setz(ZUS+2,mm(R,rot(.5*sin(T*.16+f)*(.5+g)+(a==='a1'?.3*sin(k*1.4):0),-.1,0)),at([-6.7,.4,0]));
   for(let i=0;i<2;i++){const e=SEI[i],w=a==='ko'?1.2*sin(t*1.6):dr?.7*sin(k*1.1):.25*sin(T*.12)+.4*sin(f)*g*e;setz(ZUS+3+i,mm(R,rot(0,0,e*(w-(a==='a3'?-.7:.1)))),at([.6,-.4,e*6.3]));
    const st=(S.ph+i*.5)*TAU,li=max(0,sin(st))*2.6*g,vo=cos(st)*2.6*g;if(a==='ko'||a==='steigt'&&k<18)setz(ZUS+5+i,R,at([0,-6.6,e*3]));else setz(ZUS+5+i,rot(e*-.2,-li*.12,0),[vo+.6+.1*r,.8+li,e*(2.6+.18*r)])}}};
 {const I=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-2,2],L:[2,-2,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,2,0],B:[0,0,-2,0],s:[1,0,0]});BEW.kugler=()=>I}
 FIG.kugler=C=>{const P=C.P;
  an(HIP,.35);kug(0,0,0,7.2,7.2,7.2,P.haut,{n:13,m:9});an(HIP);dreh([[-7,.6],[-6.6,3.4],[-4.6,5.95],[-1.6,7.35]].map(([y,q])=>[y-.12,q,q]),{c:P.bauch,n:12,auf:1});
  an(HIP,.2);for(const[w,u,q]of[[2.5,.75,1.7],[-2.5,.7,1.6],[1.5,1.05,1.4],[-1.5,1.05,1.4],[3.14,.95,2],[.9,.95,1.1],[-.9,.95,1.1],[3.14,.3,1.5]]){const x=cos(w)*cos(u),z=sin(w)*cos(u),y=sin(u);orte([x*6.8,y*6.8,z*6.8],rot(0,0,0),()=>kug(0,0,0,q*(1-abs(x)*.6)+.3,q*(1-abs(y)*.6)+.3,q*(1-abs(z)*.6)+.3,P.haut2,{n:6,m:3}))}
  // Gesicht: grosse Glotzaugen, dicke Lippen
  an(HD);for(const s of SEI){kug(-.4,2.6,s*3.7,2.1,2.5,2.2,'#ffffff',{n:8,m:5});kug(1.2,2.7,s*4,.85,1.4,1.2,'#1a1030',{n:6,m:4});rohr([[1.2,5,s*2],[.6,5.7,s*4],[-.8,4.9,s*5.8]],[.4,.7,.3],P.haut2,4)}rohr(Array.from({length:9},(_,i)=>{const w=i/8*TAU;return[1.2,-1.4+sin(w)*1.3,cos(w)*1.9]}),.75,P.m2,4);kug(.9,-1.4,0,.5,1.1,1.6,'#3a0c18',{n:6,m:3});
  // Stacheln: eingezogen stecken sie im Leib
  an(ZUS,.3);for(let i=0;i<6;i++){const w=i/6*TAU,c=cos(w),s=sin(w);rohr([[c*5,.2,s*5],[c*10.4,.4,s*10.4]],[1.5,.7],P.m,5);rohr([[c*10.2,.4,s*10.2],[c*14.6,.5,s*14.6]],[.75,.04],P.m2,5)}
  an(ZUS+1,.3);for(const[n,u,v]of[[5,.62,.5],[3,1.12,.1],[5,-.5,.2]])for(let i=0;i<n;i++){const w=(i+v)/n*TAU,c=cos(w)*cos(u),s=sin(w)*cos(u),y=sin(u);rohr([[c*5,y*5,s*5],[c*11.6,y*11.6,s*11.6]],[1.25,.04],P.m,4)}
  an(ZUS+2,.2);for(const[y,l]of[[3.6,6],[0,5],[-3.4,5.6]])rohr([[0,0,0],[-l*.6,y*.6,0],[-l,y,0]],[1.1,1.3,.1],P.flosse,4);
  for(let i=0;i<2;i++){const s=SEI[i];an(ZUS+3+i,.2);for(const[x,y]of[[1.4,1.6],[0,.2],[-1.6,-1]])rohr([[0,0,0],[x*.6-.4,y*.5,s*2.6],[x-1,y,s*5]],[.8,1.1,.1],P.flosse,4);an(ZUS+5+i,.2);kug(1,0,0,2.7,.8,1.7,P.flosse,{n:7,m:3});rohr([[0,0,0],[-.6,3.4,0]],[1,1.2],P.haut2,5)}};
 mon2('A381','kugler');
 function mon2(nr,kd){BWG.FEST.push(nr);const alt=X=>X.Z0;mon(nr,kd,kd,{steh:alt,lauf:alt,light:alt,a1:alt,a2:alt,a3:alt,steigt:alt,ko:alt},{hk:0})}

 let weiche=null;
 if(ATLANTIS.an){
 // Bewegung einer alten Art erweitern: neue Haltungen von hier, alles andere wie in bewegung3d_mon.js
 const dazu=(nr,kd,F,wenn)=>{const v=V[nr];if(!v)return;const f0=v.f,o0=v.o;mon(nr,kd,v.text,F);const f1=V[nr].f,A=[...new Set([...v.art,...Object.keys(F)])];BWG.neu(nr,kd,A,X=>(F[X.art]&&(!wenn||wenn(X.art))?f1:f0)(X),v.text,o0)};
 // WILDE ARMEE (3 GEGEN 3, Wv.ar): dort bleiben Krabbe, Aal und Tiefseeritter, wie sie waren. Beide Fassungen teilen sich den Namen, die Formen haben eigene Schluessel. Gebaut wird je Runde nur eine
 const ALT={},neu=()=>!(typeof Wv!=='undefined'&&Wv&&Wv.ar);
 const farb=(kd,P)=>{const N=H3D.NEU[kd].kn,D0=D[kd],Z={k:N.k,kh:D0.kh,C:N.C,key:N.key,vor:N.vor,h:N.h,zu:D0.zusatz,fig:FIG[kd]};ALT[kd]=Z;const P1=Object.assign({},MON3.PAL[kd],P),L=[];Z.neu=el=>L[el?1:0]||(L[el?1:0]={scale:1,el:!!el,br:0,neu:1,P:el?gold(P1,kd):P1,key:kd+'~'+(el?'+':'')})};
 // nach dem Bau der neuen Fassung: Weiche einsetzen
 weiche=(kd,k)=>{const N=H3D.NEU[kd].kn,D0=D[kd],Z=ALT[kd],zn=D0.zusatz,fn=FIG[kd],hn=N.h,kh=D0.kh;D0.zusatz=function(x){const f=neu()?zn:Z.zu;if(f)f.call(this,x)};FIG[kd]=C=>(C.neu?fn:Z.fig)(C);Object.defineProperty(D0,'kh',{configurable:true,enumerable:true,get:()=>neu()?kh:Z.kh});Object.defineProperty(N,'k',{configurable:true,enumerable:true,get:()=>neu()?k:Z.k});
  N.C=a=>neu()?Z.neu(a.el):Z.C(a);N.key=a=>neu()?kd+'~'+(a.el?'+':''):Z.key(a);N.vor=V=>V&&V.ar?Z.vor(V):[Z.neu(0),Z.neu(1)];N.h=(a,h)=>(neu()?hn:Z.h)(a,h)};

 // ============================================================ RIESENKRABBE: Breitseite voran. +x ist die Laufrichtung, dort sitzt die Riesenschere. Das Gesicht schaut immer zur Kamera (ZUS-frei: HD dreht sich herum). 14 Knochen
 farb('krabbe',{haut:'#d83a4a',haut2:'#7a1430',bauch:'#ffd8b8',flosse:'#fff0d0',m:'#ff7a5a',m2:'#a82440',a:'#fff0d0',g:'#fff6c0',auge:'#ffffff'});
 D.krabbe.zusatz=x=>{const{p,S,o,art:a,tk,dt,setz,hp,Mh,v}=x,k=p.at|0,q=p.mv||{s:18,a:3,r:13},T=tk+(S.mP||0),ko=a==='ko'||a==='a3',t=a==='ko'?tk-S.ko:k,li=a==='light',ph=S.ph,g=a==='lauf'||a==='sturm'?1:klemm(v,0,1),A=MON.W.krabbe.an;
  // c: [Oberarm hoch, Schere hoch, offen, vor]
  let c=[.75,.95+.1*sin(T*.05),.3+.12*sin(T*.09),0],kr=.2,da=.7;
  if(a==='lauf')c=[.6,.7+.12*sin(ph*TAU),.25,.4];if(a==='anlauf'){const n=k>A.ws-9;c=n?[.2,.15,.95,-2.5]:[1.25,1.5,.25+.65*max(0,sin(k*.75)),-1.4]}if(a==='sturm'){c=[.1,.02,.85+.12*sin(k*.9),2.6];kr=.4}
  if(li){c=k<q.s-2?[1.1,1.25,1,-2]:k<q.s+6?[-.05,-.3,.02,4.5]:[.4,.5,.2,.6];kr=k>=q.s-2&&k<q.s+6?.6:.24;da=.6}if(a==='steigt')c=[1.3,1.5,.8*abs(sin(k*.4)),0];if(ko)c=[-.35-.4*sin(t*.5)*exp(-t*.03),-.9-.4*sin(t*.6)*exp(-t*.03),.4+.3*sin(t*.8)*exp(-t*.03),0];
  const C=zieh(S,'kA',c,kr,da,dt),ort=u=>add(hp,ap(Mh,u)),r3=(w,L)=>[cos(w)*L,sin(w)*L,0];
  // Zur Kamera: cos(a) der Blickrichtung sagt, auf welcher Seite sie steht
  const sz=S.kS===undefined?cos(o.a)>=0?1:-1:abs(cos(o.a))>.25?cos(o.a)>0?1:-1:S.kZ;S.kZ=sz;S.kS=S.kS===undefined?sz:S.kS+(sz-S.kS)*(1-Math.pow(.86,dt));const gy=-PI/2-(1-S.kS)*.5*PI,G=mm(Mh,rot(gy,0,0));
  setz(HD,mm(G,rot(.1*sin(T*.03),li?.1:-.06,0)),add(ort([0,1.6,0]),ap(G,[6.4,0,0])));
  {const s0=ort([7.4+C[3]*.3,1.4,0]),e=add(s0,ap(Mh,r3(C[0],5.2+C[3]*.4))),d=ap(Mh,nrm([cos(C[1]),sin(C[1]),0])),z=add(e,mul(d,12));seg(setz,UAR,s0,e,[0,0,1]);seg(setz,FAR,e,z,[0,0,1]);const w=C[1]+C[2]*.9;seg(setz,HAR,add(e,mul(d,5.4)),add(add(e,mul(d,5.4)),ap(Mh,nrm([cos(w),sin(w),0]))),[0,0,1])}
  {const w=.35+.3*sin(T*.07)+(a==='sturm'||a==='anlauf'?.5:0),s0=add(ort([0,.4,0]),ap(G,[4.4,0,S.kS>0?4.6:-4.6])),e=add(s0,ap(G,[4,.8+w*2,0])),d=ap(G,nrm([.8,.5+w*.4,S.kS>0?-.5:.5]));seg(setz,UAL,s0,e,[0,0,1]);seg(setz,FAL,e,add(e,d),[0,0,1]);setz(HAL,EINS.map(v0=>mul(v0,.02)),e)}
  for(let i=0;i<6;i++){const sg=i<3?1:-1,j=i%3,f=(ph+(j===1?.5:0)+(sg<0?.25:0))*TAU,li2=ko?-1-.35*sin(t*.7+i*1.3)*exp(-t*.02):max(0,sin(f))*.5*g+(a==='steh'?.03*sin(T*.08+i):0),vo=ko?0:cos(f)*2.3*g;
   setz(ZUS+i,mm(Mh,mm(rot((sg>0?0:PI)-(j-1)*.62*sg,0,0),rot(0,-li2,0))),ort([sg*5.6+vo,-1,(j-1)*3.7]))}};
 dazu('A302','krabbe',{   // Umgeworfen an der Wand: liegt auf dem Ruecken, strampelt, kippt zurueck
  a3:X=>{const k=X.k,e=NZ.krabbe.wand,u=weich(z01(k/9))*(1-stufe(k,e-11,e-1)),Z=X.I.slice();Z[O.s+1]+=3*u;Z[O.s+2]+=8*u+9*sin(PI*z01(k/9))+7*huegel(k,e-11,e);Z[O.y]+=.2*sin(k*.4)*u;return Z}},neu);
 FIG.krabbe=C=>{const P=C.P;
  an(HIP,.4);kug(0,1,0,10,4.2,7,P.haut,{n:13,m:7});an(HIP,.2);dreh([[-2.4,9.4,6.6],[-1.2,10.2,7.2],[0,9.8,6.9]],{c:P.haut2,n:13,auf:1});kug(0,-1.8,0,8,1.5,5.4,P.bauch,{n:9,m:3});
  an(HIP,.4);for(const[x,z,h,b]of[[0,0,4.6,1.2],[4.6,2.4,3.4,1],[4.6,-2.4,3.4,1],[-4.6,2.4,3.4,1],[-4.6,-2.4,3.4,1],[-7.6,0,3,.9]])rohr([[x,4.4-abs(x)*.2,z],[x*1.12,4.4-abs(x)*.2+h,z*1.3]],[b,.05],P.flosse,4);
  for(const[x,z]of[[2.4,4.4],[-2.4,4.4],[2.4,-4.4],[-2.4,-4.4]])kug(x,3.4,z,1.1,.7,1,P.m,{n:5,m:3});
  an(HD);for(const s of SEI){rohr([[-1,0,s*2],[.8,5,s*2.7]],[.6,.5],P.haut2,4);kug(1,6.2,s*2.8,1.7,1.8,1.6,'#ffffff',{n:7,m:4});kug(2.3,6.3,s*2.8,.6,1,.85,'#1a0a1c',{n:5,m:3})}rohr([[.4,-1,-2.4],[1.1,-1.8,0],[.4,-1,2.4]],[.4,.55,.4],'#3a0818',4);for(const z of[-1,1])rohr([[1,-1.6,z],[1.2,-3,z]],[.45,.05],P.flosse,3);
  // Riesenschere: fast so gross wie der Leib
  an(UAR,.3);dreh([[-.6,1.8],[5.4,1.6]],{c:P.haut2,n:6});an(FAR,.45);kug(0,3.4,0,3.9,4.8,3.4,P.m,{n:10,m:6});rohr([[2.2,6,0],[3.2,10.4,0],[1.4,14.4,0]].map(([x,y,z])=>[-x,y,z]),[2.3,1.7,.1],P.haut,6);for(const y of[8,10.4])rohr([[-1.6,y,0],[-.2,y+.5,0]],[.6,.05],P.flosse,3);
  an(HAR,.45);rohr([[.4,-.6,0],[2.4,4,0],[.4,8.8,0]],[2,1.5,.1],P.haut,6);for(const y of[2.6,5])rohr([[1,y,0],[-.6,y+.6,0]],[.55,.05],P.flosse,3);
  an(UAL,.3);dreh([[-.4,1],[4.4,.9]],{c:P.haut2,n:5});an(FAL,.4);kug(0,2,0,1.8,2.6,1.5,P.m,{n:7,m:4});rohr([[1,3.4,0],[1.3,5.6,0],[.3,7,0]],[1,.7,.05],P.haut,4);rohr([[-1,3.4,0],[-1.3,5.4,0],[-.3,6.6,0]],[.9,.6,.05],P.haut,4);
  for(let i=0;i<6;i++){an(ZUS+i,.2);rohr([[0,0,0],[4.6,3.4,0],[8.2,-6.4,0]],[1.15,1,.1],i%3===1?P.haut:P.haut2,5)}};

 // ============================================================ BLITZAAL: Muraene mit grossem Maul und gelbem Kamm. Laedt sich auf (die Ladung laeuft als Beule vom Schwanz zum Kopf), dann reisst er das Maul auf. 11 Knochen: HD Kopf, CH Unterkiefer, HIP Kamm, ZUS 0..7 Leib
 farb('aal',{haut:'#7ae8f0',haut2:'#1f6ac0',bauch:'#ffe23a',flosse:'#ffd21e',a:'#fff06a',g:'#fff06a',auge:'#ffffff'});
 {const N8=8,GL=[4.2,4.2,4.2,4.1,3.9,3.7,3.4,3.2],R8=[3.9,3.9,3.7,3.5,3.2,2.8,2.3,1.7,.7];
 D.aal.kh=9;D.aal.zusatz=x=>{const{p,S,art:a,tk,dt,setz}=x,k=p.at|0,q=p.mv||{s:22,a:3,r:18},A=NZ.aal,li=a==='light',ld=a==='anlauf',sch=a==='a2',ko=a==='ko',t=tk-(S.ko||0),T=tk+(S.mP||0);
   // z: Hoehe, vor, nicken, Welle, Maul
   let z=[.8+.07*sin(T*.05),0,0,.3,.12],kr=.13,da=.74;if(a==='lauf')z=[.6+.05*sin(S.ph*TAU*2),1,.05,1.05,.1];
   if(li)z=k<q.s-3?[1.15,-6.5,-.12,.5,.3]:k<q.s+5?[.65,8,.06,.12,1]:[.8,1,0,.3,.2];
   if(ld){const u=z01(k/A.ws);z=k<A.ws-5?[1+.22*u,-4-4*u,-.1-.25*u,.35,.15+.2*u]:[1.15,-9,-.4,.1,.5]}
   if(sch){z=k<16?[.75,8,.12,.1,1.25]:[.6,2,.15,.25,.3];kr=.5;da=.6}
   if(a==='hit')z=[.5,-5,-.5,.7,.6];if(a==='steigt')z=k<9?[.1,0,-.3,.2,0]:k<17?[1.45,1,-.5,.3,1]:[.85,0,0,.4,.1];if(ko)z=[t<10?1.2:-.02,t<10?-4:0,t<10?-.7:.15,0,t<10?1.2:.5];
   const f=zieh(S,'mA',z,li&&k>=q.s-3&&k<q.s+5?.5:ko?.2:kr,li?.62:da,dt),h=f[0],w=f[3];S.mL=(S.mL||0)+dt*(a==='steh'?.045:li||ld?.03:0);
   const ph=S.ph*TAU*1.6+S.mL,ein=a==='steigt'?1-weich(z01(k/12)):0,zit=ld?.05*stufe(k,A.ws-22,A.ws-4)*sin(k*2.6):sch&&k<14?.05*sin(k*2.9):0,zu=(a==='hit'?sin(k*1.5)*(1-k/14):ko?sin(t*1.7)*exp(-t*.08)*1.5:0)+zit*6;
   const C=S.mC||(S.mC=[h,h,h]);for(let n=0;n<dt;n++){C[0]+=(h-C[0])*.45;C[1]+=(C[0]-C[1])*.35;C[2]+=(C[1]-C[2])*.3}
   const kH=max(2.4,3.4+h*13-(ko?2*z01((t-8)/8):0)-ein*22),kx=4+h*2+f[1],sw=sin(ph+.7)*.12*w,pt0=[kx,kH,sin(ph+.5)*1.2*w+zit*8],RK=rot(zu*.3-sw*1.6,h*.32-.15+f[2],ko?1.2*z01((t-8)/8):0);let pt=pt0;
   const bl=ld?(1-z01(k/(A.ws-4)))*(N8+1)-1:sch&&k<4?-1:-9;                         // Ort der Ladung: hinten beginnt sie, am Kopf kommt sie an
   const kf=ld&&bl<.5?1.16:1;setz(HD,gross(RK,kf),pt);setz(CH,gross(mm(RK,rot(0,f[4]*.75,0)),kf),add(pt,ap(RK,[-1,-1.4,0])));
   setz(HIP,gross(RK,.8+.5*z01(h-.7)+(ld?.25*sin(k*1.9)*stufe(k,10,30):0)+(sch&&k<14?.35:0)),add(pt,ap(RK,[-1,2.4,0])));
   for(let i=0;i<N8;i++){const u=i/(N8-1),wz=sin(ph-i*.85)*(.2+.62*u)*w+zu*.5*(i%2?1:-1)*(1-u*.4),hals=i<4,n=hals?min(.95,max(-.2,(pt[1]-3.2-(i<2?C[i]*1.4:0))/(GL[i]*(4-i))*1.15)):.02,q1=Math.sqrt(1-n*n),d=[-cos(wz)*q1+(hals?-f[1]*.03*(1-i*.25):0),-n,sin(wz)*1.2*q1],e=[pt[0]+d[0]*GL[i],max(1.6-ein*20,pt[1]+d[1]*GL[i]),pt[2]+d[2]*GL[i]];seg(setz,ZUS+i,pt,e,[0,1,0],1+.62*exp(-(i-bl)*(i-bl)*.9));pt=e}};
 // dreh() dreht um die y-Achse: der Kopf wird darum liegend in orte() gebaut
 const LIEG=[[0,1,0],[1,0,0],[0,0,-1]];
 FIG.aal=C=>{const P=C.P;
  an(HD,.3);orte([0,0,0],LIEG,()=>dreh([[-4,3.6,3.7],[-1,4.5,4.4],[2.6,4,4],[6.4,2.5,2.9],[9.4,1.5,1.8],[10.6,.2,.2]],{c:P.haut,n:9}));kug(4,-1,0,5.4,1,2.7,'#5a1030',{n:7,m:3});
  for(const s of SEI){an(HD);kug(3.2,2.6,s*3.1,1.7,1.8,1.4,P.auge,{n:7,m:4});kug(4.3,2.8,s*3.7,.8,1,.7,'#10102a',{n:5,m:3});rohr([[5.4,4.2,s*2.2],[3.4,5.1,s*3.4],[1,4.8,s*3.8]],[.35,.6,.3],P.haut2,4);for(let i=0;i<3;i++)rohr([[8.6-i*2.2,-1,s*(1+i*.6)],[8.8-i*2.2,-3.2,s*(1+i*.6)]],[.5,.05],'#fffbe8',3);an(HD,2);kug(-1.4,.6,s*4.3,1.2,1.2,.6,leucht(P.g),{n:6,m:3})}
  an(CH,.2);orte([0,0,0],LIEG,()=>dreh([[-1,1.6,3],[3,1.5,3],[7,1.1,2],[9.4,.2,.3]],{c:P.haut2,n:8}));for(const s of SEI)for(let i=0;i<3;i++)rohr([[8-i*2.1,.8,s*(.9+i*.6)],[8.1-i*2.1,2.7,s*(.9+i*.6)]],[.45,.05],'#fffbe8',3);
  an(HIP,.2);for(let i=0;i<5;i++){const w=.3+i*.42;rohr([[-i*1.4+1.4,0,0],[-i*1.4+1.4-sin(w)*4,cos(w)*4+1.4,0],[-i*1.4+1.4-sin(w)*8.4,cos(w)*7+1.4,0]],[.9,1.1,.05],i%2?P.a:P.flosse,4)}
  for(let i=0;i<N8;i++){const L=GL[i],r0=R8[i],r1=R8[i+1];an(ZUS+i,.25);dreh([[-.2,r0,r0],[L+.2,r1,r1]],{c:P.haut,n:8,auf:1});kug(0,0,0,r0,r0,r0,P.haut,{n:8,m:4});if(i%2===0){an(ZUS+i,.4);dreh([[L*.3,r0*.97+.25,r0*.97+.25],[L*.7,r1*1.03+.25,r1*1.03+.25]],{c:P.bauch,n:8,auf:1})}
   an(ZUS+i,2);for(const s of SEI)rohr([[.4,-.2,s*(r0+.15)],[.4,L+.2,s*(r1+.15)]],[.75*(1-i*.06),.75*(1-i*.06)],leucht(P.g),4);   // leuchtender Streifen, die Ladung laeuft darin zum Kopf
   an(ZUS+i,.2);rohr([[r0*.8,.4,0],[r0+2.6-i*.12,L*.6,0],[r1*.8,L,0]],[.35,.45,.3],P.flosse,4)}
  an(ZUS+N8-1,.2);for(const y of[-1,1])rohr([[0,GL[N8-1]-.4,0],[y*2.4,GL[N8-1]+2.6,0],[y*3.8,GL[N8-1]+5.6,0]],[.7,1,.05],P.flosse,4)}}
 dazu('A303','aal',{anlauf:X=>X.Z0,a2:X=>X.Z0},neu);

 // ============================================================ TIEFSEERITTER: eine wandelnde Taucherglocke aus Kupfer mit leuchtendem Bullauge, Bleischuhe, Dreizack. 17 Knochen
 farb('ritter',{haut:'#3a2a24',haut2:'#241612',bauch:'#8ad8c8',flosse:'#ff7a5a',m:'#d0743a',m2:'#5a2c18',a:'#ffd88a',g:'#a8fff0',stoff:'#3a2a24',auge:'#a8fff0'});
 Object.assign(D.ritter,{hh:11.6,ta:1,ha:17.4,kh:10,sh:[8,11.4],bm:7,oa:7.2,ua:7.4,hw:4.6,os:5,us:5.6,kn:2.6,ro:3,takt:1.9,kk:.9});
 FIG.ritter=C=>{const P=C.P,cu=P.m,dk=P.m2,ms=P.a;
  an(HIP,.4);dreh([[-3.4,6,6.4],[-.6,7,7.4],[1.6,8,8.4]],{c:P.haut,n:11});
  // Glocke: unten weiter Rand, oben Kuppel. Nietenring, drei Bullaugen
  an(CH,.9);dreh([[-2.4,11.2,11.8],[-1,11.6,12.2],[.6,10.4,11],[4,10,10.6],[9,9.8,10.4],[13,8.2,8.8],[16,5,5.4],[17.4,3.4,3.6]],{c:cu,n:15});dreh([[-2.5,11.1,11.7],[-1.8,6,6.4]],{c:dk,n:12,auf:1});an(CH,1);dreh([[-2,11.9,12.5],[-.9,12.1,12.7],[.2,11.4,12]],{c:ms,n:15,auf:1});dreh([[12.2,8.9,9.5],[13.4,8.4,9]],{c:ms,n:14,auf:1});
  for(let i=0;i<10;i++){const w=(i+.5)/10*TAU;kug(cos(w)*11.9,-.9,sin(w)*12.5,.8,.8,.8,dk,{n:5,m:3})}
  for(const[w,q]of[[0,1],[1.35,.62],[-1.35,.62]])orte([cos(w)*9.7,6.6,sin(w)*10.3],rot(-w,0,0),()=>{an(CH,1);rohr(Array.from({length:11},(_,i)=>{const u=i/10*TAU;return[.3,sin(u)*4.6*q,cos(u)*4.6*q]}),1.15*q,ms,5);an(CH,2);kug(0,0,0,1.1,4*q,4*q,leucht(P.g),{n:10,m:5});if(q===1){an(CH,.6);for(const s of SEI)kug(1.1,.5,s*1.6,.5,1.3,.9,'#0a2430',{n:6,m:3});rohr([[1.2,-1.9,-1.8],[1.4,-1.3,0],[1.2,-1.9,1.8]],.35,'#0a2430',3)}});
  an(CH,.3);for(const[x,y,z]of[[-6,11,6.4],[-9,4,-4],[5,13,-5]])kug(x,y,z,1.7,1.4,1.7,P.bauch,{n:6,m:3});an(CH,.5);rohr([[-8.6,10,0],[-13,12,2],[-13.6,5,3.6],[-10.6,.6,4]],[1.3,1.3,1.3,1.2],P.haut,6);                       // Luftschlauch auf dem Ruecken
  // Oben: Ventil und Lampe
  an(HD,.9);dreh([[-1.4,4.2,4.4],[1,4,4.2],[2.4,2.4,2.4]],{c:dk,n:9});an(HD,1);for(const s of SEI)rohr([[0,2,0],[0,3.4,s*3.4]],[.7,.9],ms,4);rohr([[0,2,0],[1.6,6.6,0],[6,8,0],[8.4,5.8,0]],[.7,.6,.5,.4],dk,4);an(HD,2);kug(8.6,4.6,0,1.7,1.8,1.7,leucht(P.g),{n:7,m:4});
  for(const[t,s,f]of[[THR,SHR,FTR],[THL,SHL,FTL]]){an(t,.3);dreh([[-1,3.4],[5,3.1]],{c:P.haut,n:7});an(s,.3);kug(0,0,0,3.1,3,3.1,P.haut,{n:7,m:4});dreh([[0,3],[5.4,2.8]],{c:P.haut,n:7});an(s,1);dreh([[3.2,3.5],[4.6,3.5]],{c:ms,n:8,auf:1});an(f,.8);dreh([[-2.6,5.4,3.7,1.8],[-1,5.4,3.8,1.8],[1,3.4,3.2,.5]],{c:dk,n:9,e:.8})}
  for(const[a,f,h]of[[UAR,FAR,HAR],[UAL,FAL,HAL]]){an(a,.9);kug(0,0,0,3.7,3.6,3.7,ms,{n:8,m:5});an(a,.3);for(let i=0;i<3;i++)kug(0,2.4+i*2,0,2.7,1.5,2.7,P.haut,{n:7,m:3});an(f,.3);for(let i=0;i<2;i++)kug(0,.6+i*2,0,2.6,1.5,2.6,P.haut,{n:7,m:3});an(f,.9);dreh([[3.6,2.6],[6.8,3.6],[7.6,3]],{c:cu,n:8});an(h,.6);kug(0,0,0,3.2,3,3.2,dk,{n:7,m:4,e:.85})}
  an(WPN,.4);dreh([[-14,1.1],[28,1.1]],{c:'#6a4a34',n:6});an(WPN,1);rohr([[-6,33,0],[-5.4,29.6,0],[0,28.4,0],[5.4,29.6,0],[6,33,0]],[1,1.2,1.5,1.2,1],ms,5);for(const w of[-6,0,6])rohr([[w,w?32.6:28.4,0],[w,37,0],[w,w?40.6:44,0]],[1,1.9,.05],P.bauch,5);an(WPN,2);kug(0,28.4,0,2,2,2,leucht(P.g),{n:7,m:4})};
 dazu('A304','ritter',{
  a1:zug([{H:[-2,.6,0],y:[-.24,-.1,0],c:[-.18,-.14,0],n:[.1,-.1,0],R:[8,14,8],L:[9,9,-8],W:[.26,-.96,.05],E:[1,.26,0],N:[.4,.2,-.9],A:[-5.4,0,6,0],B:[4.4,1.6,-5.4,-.2],s:[1.06,0,0]},{H:[-2.4,1.4,0],y:[-.28,-.16,0],c:[-.2,-.2,0],n:[.1,-.12,0],R:[8,16.4,7],L:[9,11,-7],W:[.24,-.97,.04],E:[1,.24,0],N:[.4,.2,-.9],A:[-5.6,0,6,0],B:[4,3,-5.4,-.3],s:[1.1,0,0]},{H:[4.6,-4.6,0],y:[.1,.34,0],c:[.06,.2,0],n:[0,.1,0],R:[13.6,-3,4],L:[12,2,-4],W:[.3,-.95,0],E:[1,.3,0],N:[.4,.2,-.9],A:[-7.4,0,6.4,.6],B:[7.6,0,-6,0],s:[.85,0,0]},{H:[4,-3.6,0],y:[.08,.28,0],c:[.04,.16,0],n:[0,.06,0],R:[13.4,-2.4,4],L:[12,2.4,-4],W:[.3,-.95,0],E:[1,.3,0],N:[.4,.2,-.9],A:[-7.4,0,6.4,.6],B:[7.6,0,-6,0],s:[.97,0,0]}],
   [[0,'I','h'],[14,0],[NZ.ritter.ws-5,1],[NZ.ritter.ws,2],[NZ.ritter.ws+5,3],[NZ.ritter.ende-18,3,'h'],[NZ.ritter.ende-8,[3,.7]],[NZ.ritter.ende,'I','h']],{ex:(X,Z,k)=>{const w=NZ.ritter.ws,u=stufe(k,w-3,w)*(1-stufe(k,NZ.ritter.ende-16,NZ.ritter.ende-8));X.S.bwB=20*u;const z=stufe(k,10,14)*(1-stufe(k,w-6,w-3));Z[O.R+1]+=.35*sin(k*2)*z;Z[O.L+1]+=.35*sin(k*2)*z;for(let i=0;i<NZ.ritter.n;i++)Z[O.H+1]-=1.2*huegel(k,w+i*NZ.ritter.nach-1,w+i*NZ.ritter.nach+6)}}),
  // K.o.: die Beine knicken weg, die Glocke schlaegt auf und schaukelt aus wie eine Glocke
  ko:X=>{const t=X.w.tk-X.S.ko,I=X.I,Z=I.slice(),f=ab(z01(t/9)),b=wipp(t-9,.34,.07),d=wipp(t-9,.34,.07);Z[O.H+1]-=8.4*f;Z[O.H]-=1;Z[O.y+1]+=-.3*huegel(t,0,10)+.42*b;Z[O.y+2]+=.3*wipp(t-11,.29,.07);Z[O.n+1]+=.5*wipp(t-8,.5,.08);Z[O.s+2]+=5*sin(PI*z01(t/9))*(t<9?1:0)+1.4*abs(d);Z[O.R]=mix(I[O.R],3,f);Z[O.R+1]=mix(I[O.R+1],-3,f);Z[O.R+2]=mix(I[O.R+2],19,f);Z[O.L]=mix(I[O.L],4,f);Z[O.L+1]=mix(I[O.L+1],-3,f);Z[O.L+2]=mix(I[O.L+2],-18,f);Z[O.W]=.1;Z[O.W+1]=mix(.9,.05,f);Z[O.W+2]=mix(.2,1,f);Z[O.A]=7*f;Z[O.B]=5*f;Z[O.A+2]=8;Z[O.B+2]=-8;Z[O.A+3]=-1*f;Z[O.B+3]=-1*f;Z[O.s]-=.12*huegel(t,8,14);return Z}},neu);

 // ============================================================ HAIKRIEGER: taucht kopfueber ab, nur die grosse Rueckenflosse (ZUS 0) mit Bugwelle (ZUS 1) zieht ihre Kreise, dann springt er heraus. Koerper wie bisher
 // Nur im SURVIVAL taucht er: in der WILDEN ARMEE (3 GEGEN 3) stuermt er weiter wie bisher und ist dabei ganz zu sehen
 {const z0=D.hai.zusatz,TIEF=62,taucht=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv;
 D.hai.zusatz=x=>{if(z0)z0(x);const{p,S,art:a,tk,dt,setz,v,vs}=x,k=p.at|0,T=NZ.hai.tauch,Z=S.v,s2=Z?Z[O.s+2]:0,sy=Z?Z[O.s]:1,s1=Z?Z[O.s+1]:0;
   const u=a==='sturm'&&taucht()?1:a==='a1'?stufe(k,T-5,T):a==='a2'?1-z01(k/3):0;S.hF=S.hF===undefined?u:S.hF+(u-S.hF)*(1-Math.pow(.6,dt));const f=S.hF;
   if(f<.03){setz(ZUS,gross(EINS,.001),[0,0,0]);setz(ZUS+1,gross(EINS,.001),[0,0,0]);return}
   const sw=.2*sin(tk*.35)+klemm(-vs*.12,-.4,.4),y=-s2/(sy||1);if(abs(s1)>.02){setz(ZUS,gross(EINS,.001),[0,0,0]);setz(ZUS+1,gross(EINS,.001),[0,0,0]);return}
   setz(ZUS,gross(rot(sw*.5,.05*sin(tk*.2),-sw*.7),(.5+.5*f)*1.4,f*1.4),[0,y-1+.6*sin(tk*.2),0]);setz(ZUS+1,gross(EINS,f*(.9+.06*sin(tk*.5)),f*(.7+.3*klemm(v/3,0,1))),[0,y+.4,0])};
 const f0=FIG.hai;FIG.hai=C=>{f0(C);const P=C.P;
  an(ZUS,.25);dreh([[-2,9,1.7,-1],[4,7.4,1.5,-2],[10,5,1.2,-4.6],[16,2.6,.8,-7.6],[20,.2,.1,-9.6]],{c:'#a8e4fa',n:8});an(ZUS,2);rohr([[8.6,0,0],[5.8,6,0],[.8,12.4,0],[-6.8,19.4,0]],[1.5,1.5,1.3,.6],'#eafcff',4);for(const q of SEI)rohr([[-7,1,q*1.6],[-7.4,8,q*1.2],[-7.4,15,q*.6]],[.7,.7,.4],'#8ae4ff',4);for(const y of[4,7.4])rohr([[-6,y,0],[-9.4+y*.1,y+1,0]],[1,.05],P.haut2,4);
  an(ZUS+1,.3);for(const s of SEI){rohr([[11,.6,0],[4,2.2,s*4],[-6,1.6,s*8.4],[-17,.4,s*12.6]],[.5,1.7,1.5,.1],'#e8fbff',5);rohr([[7,.4,0],[-2,1,s*4.4],[-11,.3,s*7.4]],[.4,1.2,.1],'#9ae0f4',4)}};
 const w1=(k,n)=>z01(k/n);
 dazu('A307','hai',{
  // Abtauchen: hockt sich hin, springt hoch und stoesst mit dem Kopf voran in den Boden
  a1:zug([{H:[-2,-6,0],y:[0,.3,0],c:[0,.24,0],n:[0,-.4,0],R:[-2,-4,14],L:[-2,-4,-14],W:[-.8,.4,.3],N:[-.2,.2,-1],A:[-5,0,7.6,.2],B:[4,0,-7.6,0],s:[.88,0,0]},{H:[1,1,0],y:[0,-.1,0],c:[0,-.2,0],n:[0,-.5,0],R:[4,14,8],L:[4,14,-8],W:[-.4,.9,.1],N:[.1,.2,-1],A:[-6,1,5,.8],B:[-7,2,-5,.9],s:[1.1,0,0]}],[[0,'I','h'],[7,0],[11,1],[20,1,'h']],{ex:(X,Z,k)=>{const u=stufe(k,8,15),d=ab(z01((k-12)/8));Z[O.s+1]-=2.3*u;Z[O.s+2]+=17*sin(PI*z01((k-7)/9))*(k>7?1:0)+20*u*(1-d)-TIEF*d}}),
  sturm:X=>{const Z=X.I.slice();Z[O.s+2]=-TIEF;return Z},
  // Sprung aus dem Wasser: steigt steil auf, kippt in der Luft und schlaegt mit dem Bauch auf
  a2:X=>{const k=X.k,n=NZ.hai.flug,u=w1(k,n),Z=plus(X.I,{H:[0,1,0],y:[0,-.1,0],c:[0,-.24,0],n:[0,-.5,0]});Z[O.s+1]=mix(-.5,-1.62,weich(u));Z[O.s+2]=-30*(1-auf(w1(k,5)))+36*sin(PI*min(1,u*.96))+7*u;Z[O.R]=5;Z[O.R+1]=12;Z[O.R+2]=9;Z[O.L]=5;Z[O.L+1]=12;Z[O.L+2]=-9;Z[O.W]=.3;Z[O.W+1]=.95;Z[O.W+2]=.1;Z[O.A]=-7;Z[O.B]=-6;Z[O.A+3]=.9;Z[O.B+3]=.9;return Z},
  a3:X=>{const k=X.k,e=NZ.hai.matt,I=X.I,l=1-stufe(k,20,34),a=k*.13,Z=plus(I,{H:[-.6+1.4*cos(a)*(1-l),-2,2.4*sin(a)*(1-l)],y:[0,.16,-.1*sin(a)*(1-l)],c:[0,.16,.12*sin(a-.5)*(1-l)],n:[.3*cos(a-.9)*(1-l),.2,.3*sin(a-.9)*(1-l)],R:[0,-2,-1],L:[0,-2,1]});Z[O.s+1]-=1.55*l;Z[O.s+2]+=(6+2.4*abs(wipp(k,.5,.12))+.7*sin(k*1.2)*huegel(k,8,20))*l;Z[O.W]=.2;Z[O.W+1]=-.95;return Z}},a=>a!=='sturm'||taucht())}
 // Haltung aus dem Monster-Objekt: wie in monster3d_a.js, aber jede Sonderhaltung (ma) kommt unveraendert an
 }
 const halt=(kd,N,GR)=>(a,h)=>{const ac=a.act,M=MON.W[a.art]||null;h.act=ac==='die'?'ko':ac==='attack'?'light':ac==='walk'?'walk':ac==='hit'?'hit':'idle';h.mv=ac==='attack'?{s:M&&M.ws||14,a:3,r:M&&M.wr||13}:null;h.ma=ac==='die'||ac==='rise'||ac==='hit'?'':a.ma||'';h.hp=a.hp;if(GR)N.k=GR*(M&&a.r>M.r?min(1.5,a.r/M.r):1)};
 if(ATLANTIS.an)for(const kd of['krabbe','aal','ritter']){const N=H3D.NEU[kd]&&H3D.NEU[kd].kn;if(N){N.h=halt(kd,N);weiche(kd,{krabbe:.92,aal:.86,ritter:.8}[kd])}}
 const GR={nixe:.84,kugler:.86},BALK={nixe:.8,kugler:.7};
 for(const kd of ATLANTIS.ARTEN){W.neu(kd);const N=H3D.NEU[kd];if(!N)continue;const K=N.kn={k:GR[kd],C:a=>farben(kd,a.el),key:a=>farben(kd,a.el).key,al:a=>a.act!=='die'?1:klemm((30-a.at)/(kd==='kugler'?6:12),0,1),vor:()=>[0,1].map(el=>farben(kd,el))};K.h=halt(kd,K,GR[kd]);
  const b0=N.bau;N.bau=function(){const g=b0.apply(this,arguments);if(g&&g.userData)g.userData.mon3=1;return g}}   // mon3: auf NIEDRIG ohne Umriss (monster3d_a.js)
 if(typeof MHB!=='undefined')Object.assign(MHB,BALK);
 if(V.A22)for(const kd of ATLANTIS.ARTEN)if(!V.A22.ci.includes(kd)){V.A22.ci.push(kd);BWG.haken(kd)}      // Treffer federt durch den Koerper wie bei allen
 BWG.ordne();
 return{farben,PAL,GR}})();
