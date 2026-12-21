// Fallen Thrones - SURVIVAL: FIGUREN DER BEGLEITER (Chat WAREN): Hund und kleiner Drache. Nur Bild, nie Spielregel. Verhalten: survival_waren.js
// =====================================================================================
// Gebaut im Baukasten der Helden (H3N.W) und gezeichnet wie Knechte und Monster ueber H3D.ally (H3D.NEU[kind].kn, siehe monster3d_a.js). Schluessel = a.kind (hund, drak).
// Vierbeiner: alle Knochen setzt D[kind].zusatz selbst. HIP Hinterleib, CH Brust und Hals, HD Kopf, UAR/FAR + UAL/FAL Vorderbeine, THR/SHR + THL/SHL Hinterbeine,
// ZUS 0/1 Ohren, 2/3/4 Schwanz, 5 Unterkiefer, 6/7 Fluegel (Drache). Zweite Stufe der Ware: Ruestung.
// Haltungen: laufen (Trab, schnell Galopp), stehen, nach kurzer Zeit sitzen, Biss oder Feuerstoss (Treffer bei Bild 10 und 14, dort kurzer Halt), getroffen, umfallen, erscheinen.
// =====================================================================================
const BEGL3=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined'||typeof WAREN==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,UAL,FAL,THR,SHR,THL,SHL,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,dreh,kug,rohr,flach,klemm,ik,D,BEW,FIG,mix}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 const an=(b,g=0)=>{W.K=b;W.GL=g},glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),leucht=c=>Q.hot(c,1.4);
 const NULL=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-3,2],L:[2,-3,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,2,0],B:[0,0,-2,0],s:[1,0,0]});
 // Masse: hy Hoehe Huefte, cy Brust, lang Abstand halb, bz Beinabstand, l Beinglieder, hals Halsende von der Brust, sw Schwanzglied, t Trefferbild, e Ende
 const MA={hund:{hy:9.8,cy:10.6,lang:6,bz:2.9,l:5.3,hals:[6.4,7],sw:3.7,t:10,e:26},drak:{hy:8.4,cy:9.4,lang:5.4,bz:3.5,l:4.6,hals:[6,9.4],sw:5,t:14,e:40}};
 const zusatz=kd=>x=>{const{p,S,art:a,tk,dt,setz,v}=x,M=MA[kd],k=p.at||0,dr=kd==='drak',lauf=a==='lauf'?1:0;
  S.bL=mix(S.bL??lauf,lauf,Math.min(1,.2*dt));S.bS=mix(S.bS??0,a==='steh'&&k>40?1:0,Math.min(1,.12*dt));const L=S.bL,si=glatt(S.bS),ko=a==='ko'?glatt((tk-S.ko)/12):0,ph=S.ph*TAU,gal=klemm((v-1.6)*1.4,0,1)*L;
  // Rumpf: zwei Punkte, Hinterleib und Brust
  let hx=-M.lang,hy=M.hy,cx=M.lang,cy=M.cy,kn=0,maul=0,hv=0,fl=0,atem=sin(tk*.07)*.25*(1-L);
  hy+=L*(.6*cos(ph*2)+gal*1.6*sin(ph));cy+=L*(.6*cos(ph*2+.6)-gal*1.6*sin(ph))+atem;
  hy=mix(hy,3.9,si);hx=mix(hx,-3.4,si);cx=mix(cx,2.6,si);cy=mix(cy,M.cy+1.4+atem,si);
  if(a==='light'){const T=M.t,e=M.e;
   if(!dr){const h=k<T+3?Math.min(k,T):k-3,aus=glatt(h/6)*(1-glatt((h-6)/4)),vor=glatt((h-6)/(T-6))*(1-glatt((h-T)/(e-3-T)));   // drei Bilder Halt im Biss
    hx+=-2.2*aus+5*vor;cx+=-3*aus+7.6*vor;hy+=-2*aus+2.6*vor;cy+=-2.8*aus+3.2*vor;kn=.35*aus-.25*vor;hv=2*vor;maul=h<T?.95*glatt(h/5):.95*(1-glatt((h-T)/2))}
   else{const aus=glatt(k/(T-3))*(1-glatt((k-T+3)/4)),vor=glatt((k-T+3)/4)*(1-glatt((k-e+9)/8));hx+=-1*aus;cx+=-2.4*aus+2.2*vor;cy+=2.8*aus-.8*vor;kn=.75*aus-.28*vor+(vor>.5?.07*sin(k*1.7):0);hv=-1.6*aus+2.4*vor;maul=1.05*vor;fl=aus+vor}}
  const ru=S.st?S.st[0]:0;cx+=ru*7;cy+=ru*-3;                         // getroffen: Brust zuckt zurueck
  hy=mix(hy,3.4,ko);cy=mix(cy,3.8,ko);
  const R0=ko?rot(0,0,1.25*ko):null,g=q=>R0?add(ap(R0,q),[0,1.6*ko,0]):q,gF=F=>R0?mm(R0,F):F,se=(i,F,O)=>setz(i,gF(F),g(O));
  const st=(i,A,E,h=[1,0,0])=>{const Y=nrm(sub(E,A)),X=quer(h,Y);se(i,[X,Y,crs(X,Y)],A)};
  const sch=L*.1*sin(ph),Hp=[hx,hy,sch*3],Cp=[cx,cy,-sch*3],X=nrm(sub(Cp,Hp)),Z=quer([0,0,1],X),F=[X,crs(Z,X),Z];se(HIP,F,Hp);
  // Brust bleibt etwas aufrechter als der Ruecken, damit Hals und Kopf vorn bleiben
  const Fc=mm(F,rot(0,si*.35,0));se(CH,Fc,Cp);
  // Kopf schaut geradeaus, neigt sich beim Sitzen ab und zu
  const nk=add(Cp,ap(Fc,[M.hals[0]+hv,M.hals[1]-(hv>0?hv*.9:hv*.3)-L*gal*1.4,0])),nei=si*.3*glatt(sin(tk*.021)*3-1.6),Fk=rot(si*.35*sin(tk*.017)+.05*sin(ph)*L,-kn+.04*sin(ph*2)*L-ru*2+ko*.3,nei);se(HD,Fk,nk);
  se(ZUS+5,mm(Fk,rot(0,maul+(si>.6&&!dr?.2+.08*sin(tk*.35):0)+ko*.3,0)),add(nk,ap(Fk,dr?[1.8,-1.4,0]:[1.6,-1.3,0])));
  // Ohren schwingen nach, legen sich beim Angriff an
  for(const j of[0,1]){const s=SEI[j];se(ZUS+j,mm(Fk,rot(0,-(a==='light'?.75:.12)-L*.22*(1+sin(ph*2)),s*(.22+.1*sin(tk*.11+j*2)*(1-L)))),add(nk,ap(Fk,dr?[-1.6,3.2,s*2]:[-.5,3,s*2.1])))}
  // Beine: Fuss auf dem Boden schiebt zurueck, in der Luft schwingt er vor. Trab ueber Kreuz, Galopp vorn und hinten zusammen
  const bein=(o,u,A,x0,s,q,vorn)=>{const w=5.2*L,fx=x0+cos(q)*w,fy=.9+Math.max(0,-sin(q))*3.6*L,T=[fx,fy+(a==='light'&&!dr&&!ko?Math.max(0,cy-M.cy)*.7:0),A[2]+s*.4],[e,f]=ik(A,T,M.l,M.l,vorn?[-1,.1,s*.1]:[si>.4?1:-1,.15,s*(.1+si*.6)]);st(o,A,e);st(u,e,f)};
  for(const j of[0,1]){const s=SEI[j],o=j*Math.PI;bein(j?UAL:UAR,j?FAL:FAR,add(Cp,ap(Fc,[.4,-1.6,s*M.bz])),mix(cx+1,cx+.6,si)+(ko?4:0),s,ph+mix(o,j*.7,gal),true);
   bein(j?THL:THR,j?SHL:SHR,add(Hp,ap(F,[-.4,-.6,s*M.bz])),mix(hx-.8,hx+5.4,si)-(ko?4:0),s,ph+mix(o+Math.PI,Math.PI+j*.7,gal),false)}
  // Schwanz: drei Glieder, wedelt im Sitzen und beim Hund auch im Lauf
  {let A=add(Hp,ap(F,dr?[-4,.8,0]:[-4.6,1.6,0]));const we=sin(tk*(si>.5?.42:.16)+ph*.5)*(dr?.28:.3+.35*si),ho=dr?-.12+.2*L:.95-.5*L-.75*si;for(let i=0;i<3;i++){const w=we*(i+1)*.62,h=ho+(dr?.22:-.24)*i-(a==='light'?.25:0),r=nrm([-cos(w)*cos(h),sin(h),sin(w)]);let E=add(A,mul(r,M.sw));if(E[1]<1.1)E=[E[0],1.1,E[2]];st(ZUS+2+i,A,E,[0,0,1]);A=E}}
  // Fluegel: angelegt, schlagen im Lauf, beim Feuerstoss weit offen
  if(dr){S.bF=mix(S.bF??0,Math.max(fl,L*.55),Math.min(1,.25*dt));for(const j of[0,1]){const s=SEI[j],o=S.bF,sl=L*.45*sin(tk*.5)+.06*sin(tk*.08)+(fl?.12*sin(k*.6):0);se(ZUS+6+j,mm(Fc,rot(s*(1.25-.95*o),0,-s*(.95-.55*o+sl))),add(Cp,ap(Fc,[-2.4,3.6,s*2.2])))}}};
 for(const kd of['hund','drak']){D[kd]={hh:9,ta:.5,ha:9,kh:23,sh:[2,3],bm:1,oa:4,ua:4,hw:2,os:4,us:4,kn:1,ro:0,kl:3,takt:kd==='hund'?4.4:4.8,kk:1,zier:false,fx:false,art:(p,a)=>p.steigt?'steigt':a,zusatz:zusatz(kd)};
  BEW[kd]=(a,p)=>{if(a!=='steigt')return NULL;const u=glatt((p.at||0)/18),Z=NULL.slice();Z[W.OFS.s]=.62+.38*u+.16*sin(u*Math.PI);return Z}}
 const bein4=(c,c2,r,l,pf)=>{for(const[o,u,v]of[[UAR,FAR,1],[UAL,FAL,1],[THR,SHR,0],[THL,SHL,0]]){an(o);dreh([[-.8,r*(v?1.25:1.6),r*(v?1.1:1.3)],[l*.45,r*(v?1.1:1.35),r],[l,r*.78,r*.72]],{c,n:7});an(u);dreh([[-.2,r*.8,r*.74],[l*.8,r*.62,r*.6]],{c:c2,n:7,auf:1});kug(0,l,0,1.05,1.1,1.3,pf,{n:7,m:4})}};

 // ============================================================ HUND: kraeftiger Jagdhund mit Halsband, Stufe 2 mit Ruecken- und Kopfplatte
 FIG.hund=C=>{const f='#d8874a',f2='#9a5a30',b='#fff0d0',dk='#3a2014',G='#f0b840',st=C.n>1;
  an(HIP);kug(2.4,.2,0,7.4,4,3.7,f,{n:11,m:7});kug(-2.4,.4,0,4,4.2,4,f,{n:9,m:6});kug(3,-1.5,0,5.6,2.8,2.9,b,{n:9,m:4});kug(1,2.6,0,6.4,2,2.6,f2,{n:9,m:4});
  an(CH);kug(-1.2,.3,0,5.4,5,4.3,f,{n:11,m:7});kug(1.8,-.8,0,3.6,4.2,3.4,b,{n:9,m:6});kug(-1.4,3,0,4.8,2.1,3,f2,{n:9,m:4});
  rohr([[.4,1.4,0],[3.6,4.8,0],[6.4,7.4,0]],[4,3.3,2.7],f,10);rohr([[2.4,.6,0],[5.2,3.6,0],[7.2,6,0]],[2.6,2.2,1.7],b,8);
  W.GL=.8;W.orte([4.6,5.5,0],rot(0,.86,0),()=>dreh([[-.8,3.5],[0,3.75],[.8,3.4]],{c:st?G:'#a02830',n:12,auf:1}));an(CH,2);kug(7.5,2.9,0,.9,1.2,.9,leucht('#5ad8ff'),{n:7,m:4});
  // Kopf: Stirn, Schnauze mit hellem Maul, Nase, Augen mit Glanz, dunkle Brauen
  an(HD);kug(.4,.9,0,3.8,3.4,3.3,f,{n:11,m:7});kug(4.2,.1,0,3.7,1.7,1.75,b,{n:9,m:5});kug(3.4,1.2,0,3.4,1.2,1.2,f2,{n:8,m:4});kug(2,-.6,0,2.6,1.6,2.9,b,{n:8,m:4});kug(7.6,.9,0,.95,.85,1,'#1c1210',{n:7,m:4});
  for(const s of SEI){an(HD);kug(2.95,1.9,s*1.75,.8,1.05,.8,'#fff8ea',{n:7,m:4});kug(3.5,1.9,s*1.85,.5,.75,.5,'#2a1408',{n:6,m:4});an(HD,2);kug(3.9,2.3,s*1.85,.2,.24,.2,'#ffffff',{n:4,m:3});an(HD);rohr([[3.2,3.1,s*1.1],[2.9,3.35,s*2.3]],[.36,.24],dk,4);
   kristallZahn(5.6,-1,s*1.05,1.1)}
  an(ZUS+5);kug(2.8,-.3,0,3,.7,1.35,b,{n:8,m:4});kug(3.2,.35,0,2.5,.3,.85,'#e86a7a',{n:7,m:3});for(const s of SEI)rohr([[4.8,.1,s*.9],[4.9,1.1,s*.9]],[.3,.04],'#ffffff',4);
  for(const j of[0,1]){an(ZUS+j);dreh([[-.6,1.7,.9],[1.6,1.5,.75],[4.8,.08,.08,-.5]],{c:f2,n:7});dreh([[0,.9,.35,.55],[3,.35,.2,.4]],{c:'#d89a80',n:5})}
  for(let i=0;i<3;i++){an(ZUS+2+i);const r=[1.5,1.7,1.35][i];dreh([[-.4,r*.85],[2,r],[i<2?4:4.8,i<2?r*.95:.08]],{c:i<2?f:b,n:7})}
  bein4(f,b,1.75,5.3,b);
  if(st){an(HIP,.8);dreh([[-3,3.2,3.2],[0,4.5,4.3],[3.4,4.6,4.4]].map(q=>q),{c:'#8a98a8',n:6,a0:0,a1:.01,auf:1});for(let i=0;i<3;i++)kug(-2+i*3.4,3.1-(i===0?.3:0),0,2.1,1.5,3.5,i%2?'#aab8c8':'#8494a6',{n:8,m:4});an(CH,.8);kug(-1.6,3.6,0,2.6,1.5,3.7,'#aab8c8',{n:8,m:4});for(let i=0;i<3;i++){W.K=i<2?HIP:CH;rohr([[i<2?-1+i*3.6:-1.6,4.2,0],[i<2?-1.6+i*3.6:-2.2,6.4,0]],[.8,.05],G,5)}an(HD,.8);kug(.9,3.2,0,2.7,1,2.3,'#aab8c8',{n:8,m:4});rohr([[2.6,3.8,0],[3.8,2.6,0],[5,1.8,0]],[.7,.6,.2],G,5)}};
 const kristallZahn=(x,y,z,l)=>rohr([[x,y,z],[x+.1,y-l,z]],[.34,.04],'#ffffff',4);

 // ============================================================ DRACHE: klein, rund, grosser Kopf, Hoerner, Fluegel. Stufe 2: goldene Hoerner und Stacheln, blaue Glut
 FIG.drak=C=>{const st=C.n>1,f=st?'#b83a90':'#f0523a',f2=st?'#742464':'#b43422',b='#ffd890',h=st?'#ffd040':'#f4e6c8',w=st?'#ff7ac0':'#ff9a48',glu=st?'#7ae8ff':'#ffd040';
  an(HIP);kug(2,.2,0,6.8,4.4,4.3,f,{n:11,m:7});kug(2.6,-1.8,0,5.6,3.1,3.4,b,{n:9,m:5});kug(-2,0,0,3.8,3.9,3.9,f,{n:9,m:6});
  an(CH);kug(-1,.2,0,5,4.9,4.6,f,{n:11,m:7});kug(1.2,-.8,0,3.9,4.3,3.7,b,{n:9,m:6});rohr([[.4,1,0],[3.6,4.8,0],[5,8,0],[6,9.6,0]],[3.8,2.9,2.5,2.4],f,10);rohr([[2.4,.2,0],[5.4,4.2,0],[6.6,7.6,0]],[2.6,1.9,1.5],b,8);
  // Rueckenstacheln
  for(const[k,x,y]of[[HIP,-3,3.4],[HIP,.4,4.2],[HIP,3.8,4.2],[CH,-1.4,4.8]]){an(k,st?.8:.2);rohr([[x+.8,y-.6,0],[x-.2,y+2.4,0]],[1.15,.05],h,5)}
  an(CH,st?.8:.2);rohr([[.6,5,0],[-.8,7.4,0]],[1,.05],h,5);
  an(HD);kug(.2,1.2,0,4.3,3.9,3.9,f,{n:11,m:7});kug(4,.1,0,3.4,2,2.4,f,{n:9,m:5});kug(3.8,-.9,0,3.2,1.1,2.2,b,{n:8,m:4});
  for(const s of SEI){an(HD);kug(6.8,1.1,s*1,.7,.6,.6,f2,{n:6,m:3});kug(2.7,2.1,s*2.5,1.05,1.45,.95,'#fff8ea',{n:8,m:5});an(HD,2);kug(3.35,2.1,s*2.75,.55,1.15,.55,leucht(glu),{n:7,m:4});an(HD);kug(3.8,2.1,s*2.85,.2,.9,.22,'#1a0a08',{n:5,m:3});kristallZahn(5.8,-1.1,s*1.6,1.2);
   an(HD,st?.8:.25);rohr([[-1.6,3.8,s*1.7],[-3.6,6,s*2.4],[-6,6.8,s*2.6]],[1.05,.75,.06],h,6);an(HD);rohr([[3,3.9,s*1.4],[2.1,3.9,s*3.4]],[.6,.3],f2,5)}
  an(ZUS+5);kug(2.7,-.4,0,3.2,.9,2,b,{n:8,m:4});kug(2.8,.4,0,2.5,.3,1.2,'#7a1a1a',{n:7,m:3});for(const s of SEI)rohr([[4.6,.2,s*1.3],[4.7,1.2,s*1.3]],[.32,.04],'#ffffff',4);
  for(const j of[0,1]){an(ZUS+j);dreh([[-.4,.9,.5],[1.8,1.3,.4,-.4],[4,.06,.06,-1.4]],{c:w,n:6})}
  for(let i=0;i<3;i++){an(ZUS+2+i);const r=2.7-i*.75;dreh([[-.5,r],[5.2,Math.max(.4,r-.75)]],{c:f,n:8});if(i<2){W.GL=.2;rohr([[-r*.8,2.2,0],[-r-1.2,3.2,0]],[.7,.05],h,4)}}an(ZUS+4,.3);kug(0,6,0,.5,2.4,2,w,{n:6,m:4});
  bein4(f,f,1.8,4.6,f2);
  // Fluegel: Arm, drei Finger, Haut dazwischen (zwei duenne Lagen)
  for(const j of[0,1]){const s=SEI[j],k=ZUS+6+j,T=[[-1,12.4,s*3],[-6.4,10.6,s*2.6],[-9.6,6,s*1.8],[-8,1.2,s*.6]],A=[1.4,6.4,s*1.6];an(k);rohr([[0,0,0],A],[1,.7],f,6);for(let i=0;i<3;i++)rohr([A,T[i]],[.6,.08],f2,5);
   const c=Q.col(w),c2=Q.col(f),P=[[0,0,0],...T.slice().reverse()];W.neuesTeil();for(const z of[.12,-.12]){const o=q=>[q[0],q[1],q[2]+z],m=[-3,5,s*1.5];for(let i=0;i<4;i++){const u=P[i],v=P[i+1]||A,d=mul(add(u,v),.5),e=add(d,mul(sub(A,d),.16));for(const[a1,b1]of i?[[u,e],[e,v]]:[[u,v]])W.dr(o(A),o(a1),o(b1),c2,c,c,[m[0],m[1],m[2]-z*40])}}}};

 // ============================================================ ANMELDEN (wie monster3d_a.js): k Groesse, C Farben und Stufe, key Form, h Haltung, vor Formen fuer das Ladebild
 const FA={};const stufe=a=>{const p=Wv&&Wv.P&&Wv.P[a.o];return Math.max(1,Math.min(2,HAENDLER.hat(p,'tier')||1))},farbe=(kd,n)=>FA[kd+n]||(FA[kd+n]={scale:1,n,key:kd+(n>1?'+':'')});
 for(const kd of['hund','drak']){W.neu(kd);const N=H3D.NEU[kd];if(!N)continue;
  N.kn={k:kd==='hund'?.98:.92,C:a=>farbe(kd,stufe(a)),key:a=>farbe(kd,stufe(a)).key,al:a=>a.act!=='die'?1:klemm((30-a.at)/12,0,1),
   h(a,h){const M=MA[kd];h.at=a.at;h.mv=a.act==='light'?{s:M.t,a:3,r:M.e-M.t-3}:null},vor:V=>V&&V.srv?[farbe(WAREN.v('tier')==='b'?'drak':'hund',1)]:[]}}
 // vor(V) liefert je Figur nur die eigene Form: der andere Vierbeiner wird bei Bedarf gebaut
 for(const kd of['hund','drak']){const N=H3D.NEU[kd];if(N&&N.kn){const v0=N.kn.vor;N.kn.vor=V=>v0(V).filter(C=>C.key===kd)}}
 return{MA,farbe}})();
