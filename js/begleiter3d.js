// Fallen Thrones - SURVIVAL: KUMPANE, die Begleiter vom Haendler. Hier die BEWEGUNGEN und das Werkzeug, die 17 Figuren stehen in begleiter_figuren.js. Nur Bild, nie Spielregel. Verhalten: survival_waren.js
// =====================================================================================
// Jeder Held hat seinen eigenen Kumpan: a.kind = kp + Heldennummer (kp0 Topfhelm bis kp16 Hermelin). Gezeichnet wie Knechte und Monster ueber H3D.ally (H3D.NEU[kind].kn, siehe monster3d_a.js).
// Gebaut im Baukasten der Helden (H3N.W): x vorn, y oben, z rechts, Boden 0. Alle Knochen setzt D[kind].zusatz selbst, zwei Arten:
// VIER (Vierbeiner): HIP Hinterleib, CH Brust, HD Kopf, UAR/FAR UAL/FAL Vorderbeine, THR/SHR THL/SHL Hinterbeine.
// ZWEI (Zweibeiner und Schweber): CH ganzer Koerper (Ursprung unten), HD Kopf, UAR/UAL Arme, THR/THL Beine, SHR/SHL Fuesse, WPN Kette, ZUS+6 Deckel.
// Beide: ZUS 0/1 Ohren (6/7 ihre zweite Haelfte oder Fluegel), 2/3/4 Schwanz oder Busch, 5 Unterkiefer.
// Haltungen: laufen, stehen, nach kurzer Zeit sitzen oder umschauen, Angriff (Treffer bei Bild 10, dort kurzer Halt), getroffen, umfallen, erscheinen.
// =====================================================================================
const BEGL3=(()=>{
 if(typeof H3N==='undefined'||!H3N||typeof H3D==='undefined'||typeof WAREN==='undefined')return null;
 const W=H3N.W,{HIP,CH,HD,UAR,FAR,UAL,FAL,THR,SHR,THL,SHL,WPN,ZUS,Q,add,sub,mul,nrm,quer,crs,ap,mm,rot,orte,dreh,kug,rohr,flach,klemm,ik,D,BEW,FIG,mix}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,SEI=[1,-1];
 const glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),leucht=c=>Q.hot(c,1.4),MA={};
 const NULL=flach({H:[0,0,0],y:[0,0,0],c:[0,0,0],n:[0,0,0],R:[2,-3,2],L:[2,-3,-2],W:[1,0,0],E:[0,1,0],N:[1,0,0],A:[0,0,2,0],B:[0,0,-2,0],s:[1,0,0]});
 const TREFF=10,ENDE=26;                                             // Trefferbild und Ende des Angriffs, gleich wie WAREN.TIER

 // ---------------------------------------------------------- GEMEINSAM: Zustand, Ausholen und Zustossen, Umfallen, Ohren, Schwanz
 function lage(x){const{p,S,art:a,tk,dt}=x,k=p.at||0,lauf=a==='lauf'?1:0;S.bL=mix(S.bL??lauf,lauf,Math.min(1,.2*dt));S.bS=mix(S.bS??0,a==='steh'&&k>40?1:0,Math.min(1,.12*dt));
  let aus=0,vor=0,h=0;if(a==='light'){h=k<TREFF+3?Math.min(k,TREFF):k-3;aus=glatt(h/6)*(1-glatt((h-6)/4));vor=glatt((h-6)/(TREFF-6))*(1-glatt((h-TREFF)/(ENDE-3-TREFF)))}   // drei Bilder Halt im Treffer
  return{L:S.bL,si:glatt(S.bS),ko:a==='ko'?glatt((tk-S.ko)/12):0,ph:S.ph*TAU,aus,vor,h,ru:S.st?S.st[0]:0,an:a==='light'}}
 const seg=(se,i,A,E,h=[1,0,0])=>{const Y=nrm(sub(E,A)),X=quer(h,Y);se(i,[X,Y,crs(X,Y)],A)};
 // M.oh Ansatz der Ohren am Kopf, oa nach hinten, ob zur Seite; M.o2 Laenge der ersten Haelfte, ok Knick der zweiten
 function ohren(M,se,Fk,nk,G,tk){if(!M.oh)return;for(const j of[0,1]){const s=SEI[j],w=(G.an?.45:0)+G.L*.22*(1+sin(G.ph*2)),F=mm(Fk,rot(0,-(M.oa??.12)-w*(M.ow??1),s*((M.ob??.22)+.08*sin(tk*.11+j*2)*(1-G.L)))),O=add(nk,ap(Fk,[M.oh[0],M.oh[1],s*M.oh[2]]));se(ZUS+j,F,O);
  if(M.o2)se(ZUS+6+j,mm(F,rot(0,-(M.ok?.[j]??M.ok??.5)-w*.8-.1*sin(tk*.07+j),0)),add(O,ap(F,[0,M.o2,0])))}}
 // M.sa Ansatz im Rumpf, ho Neigung, kr Kruemmung je Glied, sw Laenge je Glied, wd Wedeln
 function schwanz(M,se,F,O,G,tk){if(!M.sa)return;let A=add(O,ap(F,[M.sa[0],M.sa[1],0]));const we=sin(tk*(G.si>.5?.3:.16)+G.ph*.5)*(.22+.2*G.si)*(M.wd??1);for(let i=0;i<3;i++){const w=we*(i+1)*.62,h0=M.ho+(M.kr||0)*i-(M.hl??.4)*G.L-(M.hs||0)*G.si,h=M.wirbel?mix(h0,.12,glatt(G.vor*1.6)):h0-G.vor*.25,r=nrm([-cos(w)*cos(h),sin(h),sin(w)]);let E=add(A,mul(r,M.sw));if(E[1]<1.1&&!G.ko)E=[E[0],1.1,E[2]];seg(se,ZUS+2+i,A,E,[0,0,1]);A=E}}
 const kiefer=(M,se,Fk,nk,auf)=>{if(M.ki)se(ZUS+5,mm(Fk,rot(0,auf,0)),add(nk,ap(Fk,M.ki)))};

 // ---------------------------------------------------------- VIER: hy Hoehe Huefte, cy Brust, lang Abstand halb, bz Beinabstand, l Beinglieder, hals Halsende von der Brust, stoss = Kopf senken und hochreissen statt beissen, fl Fluegel, rolle = rollt als Kugel, wirbel = dreht sich und peitscht den Schwanz ins Ziel
 const vier=kd=>x=>{const{setz,tk,v}=x,M=MA[kd],G=lage(x),{L,ko,ph,aus,vor}=G,gal=klemm((v-1.6)*1.4,0,1)*L,q=M.hy/9.8,si=M.sitz===0?0:G.si;G.si=si;
  let hx=-M.lang,hy=M.hy,cx=M.lang,cy=M.cy;const atem=sin(tk*.07)*.25*(1-L);
  hy+=L*q*(.6*cos(ph*2)+gal*1.6*sin(ph));cy+=L*q*(.6*cos(ph*2+.6)-gal*1.6*sin(ph))+atem;
  hy=mix(hy,3.9*q,si);hx=mix(hx,-M.lang*.57,si);cx=mix(cx,M.lang*.43,si);cy=mix(cy,M.cy+1.4*q+atem,si);
  hx+=-2.2*aus+5*vor;cx+=-3*aus+7*vor;hy+=q*(-2*aus+2.4*vor);cy+=q*(-2.8*aus+(M.stoss?1.4:3)*vor);
  const kn=M.stoss?-.55*aus+.45*vor*(G.h<TREFF+2?-.9*M.stoss:1):.35*aus-.25*vor,maul=!G.an?0:.9*(G.h<TREFF?glatt(G.h/5):1-glatt((G.h-TREFF)/2));
  cx+=G.ru*7;cy-=G.ru*3;hy=mix(hy,3.4*q,ko);cy=mix(cy,3.8*q,ko);
  const wa=(M.rolle||M.wirbel)&&G.an?glatt((G.h-4)/12)*TAU:0,Rm=[(hx+cx)/2+1,(hy+cy)/2+1.5,0],R0=ko?rot(0,0,1.25*ko):wa?rot(M.wirbel?wa:0,M.rolle?wa:0,0):null,g=o=>!R0?o:ko?add(ap(R0,o),[0,1.6*ko,0]):add(add(Rm,[0,(M.rolle?3.4:1.4)*sin(wa/2),0]),ap(R0,sub(o,Rm))),   // Rolle nach vorn oder Drehung um sich selbst
   se=(i,F,O)=>setz(i,R0?mm(R0,F):F,g(O));
  const sch=L*.1*sin(ph),Hp=[hx,hy,sch*3],Cp=[cx,cy,-sch*3],X=nrm(sub(Cp,Hp)),Z=quer([0,0,1],X),F=[X,crs(Z,X),Z];se(HIP,F,Hp);
  const Fc=mm(F,rot(0,si*.35,0));se(CH,Fc,Cp);                       // Brust bleibt aufrechter als der Ruecken
  const nk=add(Cp,ap(Fc,[M.hals[0]+2*vor*q,M.hals[1]-1.6*vor*q-L*gal*1.2,0])),nei=si*.25*glatt(sin(tk*.021)*3-1.6),Fk=rot(si*.35*sin(tk*.017)+.05*sin(ph)*L,-kn+.04*sin(ph*2)*L-G.ru*2+ko*.3,nei);se(HD,Fk,nk);
  kiefer(M,se,Fk,nk,maul+ko*.3);ohren(M,se,Fk,nk,G,tk);
  if(M.fl)for(const j of[0,1]){const s=SEI[j],w=(M.fw||.3)+.16*sin(tk*.13)+L*.4*sin(ph*2)+(aus*.9-vor*.5);se(ZUS+6+j,mm(Fc,rot(0,0,-s*w)),add(Cp,ap(Fc,[M.fl[0],M.fl[1],s*M.fl[2]])))}
  // Beine: Fuss auf dem Boden schiebt zurueck, in der Luft schwingt er vor. Trab ueber Kreuz, Galopp vorn und hinten zusammen
  const bein=(o,u,A,x0,s,w,vorn)=>{const b=5.2*L*q,T=[x0+cos(w)*b,.9+Math.max(0,-sin(w))*3.4*L*q+(G.an?Math.max(0,cy-M.cy)*.7:0),A[2]+s*.4],[e,f]=ik(A,T,M.l,M.l,vorn?[-1,.1,s*.1]:[si>.4?1:-1,.15,s*(.1+si*.6)]);seg(se,o,A,e);seg(se,u,e,f)};
  for(const j of[0,1]){const s=SEI[j],o=j*Math.PI;bein(j?UAL:UAR,j?FAL:FAR,add(Cp,ap(Fc,[.4*q,-1.6*q,s*M.bz])),mix(cx+q,cx+.6*q,si)+ko*3,s,ph+mix(o,j*.7,gal),true);
   bein(j?THL:THR,j?SHL:SHR,add(Hp,ap(F,[-.4*q,-.6*q,s*M.bz])),mix(hx-.8*q,hx+5.4*q,si)-ko*3,s,ph+mix(o+Math.PI,Math.PI+j*.7,gal),false)}
  schwanz(M,se,F,Hp,G,tk)};

 // ---------------------------------------------------------- ZWEI: by Hoehe des Koerpers (Beinlaenge), bz Fussabstand, kopf Ansatz des Kopfs, sl Schulter, ar/al Ruherichtung der Arme, hopp Sprunghoehe, schw Schwebehoehe
 // at = Angriff: [Ausholen, Zustossen] fuer x vor, y hoch, n beugen, g drehen, r/l Arm nach vorn heben, k Kopf nicken, m Maul. tritt = beide Fuesse nach vorn, schuss = Geschoss in der rechten Hand, kette = Kugel an der Kette
 const NUL=[0,0],zwei=kd=>x=>{const{setz,tk}=x,M=MA[kd],G=lage(x),{L,ko,ph,aus,vor,si}=G,A=M.at,w=k=>{const u=A[k]||NUL;return u[0]*aus+u[1]*vor};
  const hop=M.hopp?Math.max(0,sin(ph))*L:0,wat=M.hopp?0:L,sb=M.schw?1.1*sin(tk*.06):0,at=sin(tk*.07)*.16*(1-L);
  let bx=w('x')+G.ru*6,by=M.by+(M.schw||0)+sb+at+(M.hopp||0)*hop+wat*Math.abs(sin(ph))*.8+w('y'),ne=w('n')+L*(M.schw?.3:.1)-(M.hopp?.18*cos(ph)*L:0)-G.ru*1.5,ro=wat*.11*sin(ph)*(M.schw?.4:1)+(M.schw?.05*sin(tk*.045):0);
  const R0=ko?rot(0,-1.35*ko,0):null,g=o=>R0?add(ap(R0,[o[0],mix(o[1],o[1]*.94,ko),o[2]]),[M.by*.8*ko,(M.dick||4)*ko-(M.schw||0)*.2*ko,0]):o,se=(i,F,O)=>setz(i,R0?mm(R0,F):F,g(O));
  const F=rot(w('g')+si*.1*sin(tk*.015),ne,ro),B=[bx,by,0];se(CH,F,B);se(HIP,F,B);
  const nk=add(B,ap(F,[M.kopf[0],M.kopf[1]+at,0])),Fk=mm(F,rot(si*.42*sin(tk*.019),-ne*.5+w('k')+.05*sin(ph*2)*L,si*.14*sin(tk*.013)-ro*.6));se(HD,Fk,nk);
  kiefer(M,se,Fk,nk,w('m')+ko*.3);ohren(M,se,Fk,nk,G,tk);schwanz(M,se,M.busch?Fk:F,M.busch?nk:B,G,tk);
  // Arme: ganze Glieder, die an der Schulter schwingen
  let hand=null;if(M.sl)for(const j of[0,1]){const s=SEI[j],d=nrm(j&&M.al||[M.ar[0],M.ar[1],s*M.ar[2]]),X=quer(Math.abs(d[0])>.8?[0,1,0]:[1,0,0],d),Fr=[X,d,crs(X,d)],h=w(j?'l':'r')+(wat+(M.hopp?.5*L:0))*(M.sch??.55)*sin(ph)*s+.05*sin(tk*.07+j),Fa=mm(F,mm(rot(0,-h,0),Fr)),O=add(B,ap(F,[M.sl[0],M.sl[1],s*M.sl[2]]));se(j?UAL:UAR,Fa,O);if(!j)hand=[add(O,ap(Fa,[0,M.arl||6,0])),Fa]}
  // Kette mit Kugel: haengt und pendelt, beim Angriff kreist sie nach vorn
  if(M.kette){const c=glatt((G.h-1)/4)*(G.an?1-glatt((G.h-18)/5):0),u=(G.h-TREFF)*.55,h=[.25*sin(tk*.05)-L*.5,-1,.35+.2*sin(tk*.043)],k=[cos(u),.12,sin(u)],d=nrm([0,1,2].map(i=>mix(h[i],k[i],c)));let E=add(hand[0],mul(d,M.kette));if(E[1]<2.6&&!ko)E=[E[0],2.6,E[2]];seg(se,WPN,hand[0],E,Math.abs(d[0])>.9?[0,1,0]:[1,0,0])}
  // Deckel: lehnt schief daneben (o = 1), beim Angriff weit auf und dann zugeschnappt (o = 0)
  if(M.deckel){const o=1+.05*sin(tk*.06)+.1*L*sin(ph*2)+(G.an?(G.h<TREFF-1?.45*glatt(G.h/6):-1*(1-glatt((G.h-TREFF-3)/8))):0);se(ZUS+6,mm(F,rot(.24*o,0,-.13*o)),add(B,ap(F,[M.deckel[0]+.5*o,M.deckel[1]+.3*o,M.deckel[2]*o])))}
  // Schuss: das Geschoss liegt in der Schleuder, fliegt bis zum Treffer nach vorn und ist danach weg (steckt im Kopf), bis er nachlaedt
  if(M.schuss){const f=G.an?klemm((G.h-6)/(TREFF-6),0,1):0,A=add(hand[0],ap(hand[1],M.schuss)),weg=G.an&&G.h>TREFF+1;se(WPN,F,weg?add(nk,[0,4,0]):f>0?[mix(A[0],18,f),mix(A[1],9,f)+2*sin(f*3.14),mix(A[2],0,f)]:sub(A,[2.5*aus,0,0]))}
  // Beine: kurz und gerade, Fuss bleibt flach
  if(!M.schw)for(const j of[0,1]){const s=SEI[j],q=ph+(M.hopp?0:j*Math.PI),b=(M.sw2??2.2)*L,fx=(M.fx||0)+(M.hopp?-cos(ph)*b*.8:cos(q)*b)+bx*.35+(M.tritt||0)*vor,fy=M.hopp?hop*M.hopp*.92:Math.max(0,-sin(q))*1.6*L,H=add(B,ap(F,[M.bx||0,.6,s*M.bz])),T=[fx,.9+fy+Math.max(0,w('y'))*.8+(M.tritt?5.5*vor:0),s*(M.bz+.3)];seg(se,j?THL:THR,H,T);
   se(j?SHL:SHR,rot(-s*.16,(M.hopp?-.5*cos(ph)*hop:.35*sin(q)*L)-(M.tritt?1.1*vor:0),0),T)}};

 // ---------------------------------------------------------- WERKZEUG fuer die Figuren
 const an=(b,g=0)=>{W.K=b;W.GL=g},KL=(x,y,z,rx,ry,rz,c,n,m)=>dreh(Array.from({length:m+1},(_,i)=>{const t=(i/m-.5)*Math.PI,k=cos(t);return[y+sin(t)*ry,rx*k,rz*k,x,z]}),{c,n:Math.min(n,5),auf:1}),K=(x,y,z,rx,ry,rz,c,n=8,m=5,e)=>W.fein>.9||e?kug(x,y,z,rx,ry,rz,c,{n,m,e}):KL(x,y,z,rx,ry,rz,c,n,m<4?2:Math.max(3,Math.round(m*.7)));   // KL: auf NIEDRIG weniger Ringe als kug (dort mindestens vier)
 const richt=(d,q=[1,0,0])=>{const Y=nrm(d),X=quer(Math.abs(Y[0]*q[0]+Y[1]*q[1]+Y[2]*q[2])>.96*Math.hypot(...q)?[.1,1,.2]:q,Y);return[X,Y,crs(X,Y)]},VORN=[[0,-1,0],[1,0,0],[0,0,1]];   // VORN: Drehkoerper liegt nach vorn (rx = hoch, rz = breit)
 // Spitze oder Kristall (auf NIEDRIG ohne Bauch) (b = Bauch auf Anteil der Laenge), flaches Blatt (q = Breitenrichtung)
 const spitz=(o,d,l,r,c,b=0,n=4)=>orte(o,richt(d),()=>dreh(b&&W.fein>.9?[[0,r*.6],[l*b,r],[l,.04]]:[[0,r],[l,.04]],{c,n,auf:1})),blatt=(o,d,q,l,r,c)=>orte(o,richt(d,q),()=>dreh(W.fein>.9?[[0,r*.3,.18],[l*.42,r,.32],[l,.05,.05]]:[[0,r*.9,.3],[l,.05,.05]],{c,n:4,auf:1}));
 // Kulleraug: weiss, Iris, Pupille, Glanz, Lid (l Farbe, k zornig geneigt, h wie weit offen)
 const auge=(x,y,z,r,iris,o={})=>{const s=z<0?-1:1,g=W.GL;orte([x,y,z],rot(-s*(o.d??.25),o.n||0,0),()=>{W.GL=0;K(0,0,0,r*.5,r*1.08,r,'#fffdf2',8,4);K(r*.3,0,-s*r*.08,r*.36,r*.76,r*.68,iris,7,3);K(r*.5,0,-s*r*.1,r*.25,r*.52*(o.py||1),r*.42*(o.pz||1),'#120a14',6,3);W.GL=2;K(r*.7,r*.34,r*.12,r*.1,r*.2,r*.2,'#ffffff',4,2);W.GL=0;
  if(o.l)orte([r*.04,r*(o.h??.72),0],rot(0,0,-s*(o.k||0)),()=>K(0,0,0,r*.74,r*.56,r*1.16,o.l,7,3))});W.GL=g};
 const beine4=(c,c2,r,l,pf,o={})=>{for(const[a,u,v]of[[UAR,FAR,1],[UAL,FAL,1],[THR,SHR,0],[THL,SHL,0]]){an(a);dreh([[-.6,r*(v?1.1:1.5),r*(v?1:1.25)],[l*.5,r*(v?1.05:1.3),r],[l,r*.8,r*.76]],{c:v&&o.v||c,n:6,auf:1});an(u);dreh([[-.2,r*.82,r*.78],[l*.85,r*.7,r*.68]],{c:v&&o.v||c2,n:6,auf:1});if(o.huf)dreh([[l-.5,r*.75,r*.75],[l+.9,r*1.15,r*1.1]],{c:pf,n:6});else K(0,l,.0,r*.7,r*.95,r*.9,v&&o.vp||pf,6,3)}};
 const ring=(o,n,r,h,c,f=1,N=9)=>orte(o,rot(0,n,0),()=>dreh([[-h,r*.98,r*.98*f],[0,r*1.06,r*1.06*f],[h,r*.98,r*.98*f]],{c,n:N,auf:1}));
 // Zweite Stufe der Ware: goldener Stachelkragen, dazu etwas groesser (siehe melde)
 const kragen=(b,o,n,r,f=1)=>{an(b,1);ring(o,n,r,.8,'#ffc83c',f,10);orte(o,rot(0,n,0),()=>{for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;spitz([cos(a)*r,.2,sin(a)*r*f],[cos(a),.35,sin(a)],2.1,.6,'#fff0b0')}});an(b,2);orte(o,rot(0,n,0),()=>K(r*1.08,0,0,.5,.9,.9,leucht('#ff5a3c'),5,3));W.GL=0};

 // ---------------------------------------------------------- ANMELDEN (wie monster3d_a.js): k Groesse, C Farben und Stufe, key Form, h Haltung, vor Formen fuer das Ladebild
 const FA={},stufe=a=>{const p=Wv&&Wv.P&&Wv.P[a.o];return Math.max(1,Math.min(2,HAENDLER.hat(p,'tier')||1))},farbe=(kd,n)=>FA[kd+n]||(FA[kd+n]={scale:1,n,key:kd+(n>1?'+':'')});
 function melde(ci,m,bau){const kd='kp'+ci,M=MA[kd]=m;let n=1;
  D[kd]={hh:9,ta:.5,ha:9,kh:m.kh||12,sh:[2,3],bm:1,oa:4,ua:4,hw:2,os:4,us:4,kn:1,ro:0,kl:3,takt:m.takt||4.4,kk:1,zier:false,fx:false,art:(p,a)=>p.steigt?'steigt':a,zusatz:(m.hy?vier:zwei)(kd)};
  BEW[kd]=(a,p)=>{if(a!=='steigt')return NULL;const u=glatt((p.at||0)/18),Z=NULL.slice();Z[W.OFS.s]=.62+.38*u+.16*sin(u*Math.PI);return Z};
  FIG[kd]=C=>{bau(C.n>1);if(C.n>1&&M.kra)kragen(...M.kra)};W.neu(kd);const N=H3D.NEU[kd];if(!N)return;
  N.kn={get k(){return(M.k||1)*(n>1?1.12:1)},C:a=>{n=stufe(a);return farbe(kd,n)},key:a=>farbe(kd,stufe(a)).key,al:a=>a.act!=='die'?1:klemm((30-a.at)/12,0,1),
   h(a,h){h.at=a.at;h.mv=a.act==='light'?{s:TREFF,a:3,r:ENDE-TREFF-3}:null},vor:V=>V&&V.srv&&V.P.some(p=>p&&p.ci===ci)?[farbe(kd,1),farbe(kd,2)]:[]}}
 return{W,MA,farbe,melde,SEI,TAU,an,K,spitz,blatt,auge,beine4,ring,richt,VORN,leucht,glatt}})();
