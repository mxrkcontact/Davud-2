// Fallen Thrones - ENTWICKLUNGEN NELL (14): sechs Figuren, Bewegungen und Effekte. NUR BILD. Regeln: evo_nell.js, Erklaerung der Felder: evo3d.js
// =====================================================================================
// 1A LANGE NACHT  1B SCHATTENHUNGER  |  2A MONDKIND  2B ALBTRAUM  |  3A MITTERNACHT  3B DER VERSCHLINGER
// Weiterentwicklung, keine neue Figur: Nell bleibt Nell (Nachthemd, Schlafmuetze, Zoepfe, goldene Laterne), der Schatten bleibt ihr Schatten (Leib, Hoerner, Augen, Grinsen, lila Krallen).
// Weg A (Nacht): Sternenmantel, dann Mondsichel im Ruecken, dann Sternenschwingen und Mondkrone. Weg B (Hunger): zweites Maul, dann Naehte und Scherenkrallen, dann sechs Arme und Riesenmaul.
// Der Schatten ist hier in Teile zerlegt (LEIB, KOPF, OBER, UNTER) und hat eigene Knochen, damit er selbst zuschlagen kann: SB Leib, KO Kopf, OR UR OL UL Arme. Dieselben Teile baut der Schattenriese (teile).
// 3A: X1 X2, X3 X4 Schwingen. 1B, 2B: X1 Kiefer, 2B: X3 X4 zweite Scherenklinge. 3B: X1 bis X6, CRE, CRE+1 vier weitere Arme, CRE+2 Kiefer
// =====================================================================================
EVO3.neu(14,(()=>{
 if(typeof NEULOOK==='undefined'||!NEULOOK)return{};
 const B=NEULOOK.BK,{W,WB,TAU,S2,GOLD,cos,sin,an,ton,dreh,kug,rohr,zacke,stern,kind,zoepfe,laterne,flamme}=B,{CH,HD,HAL,WPN,CAP,CRE,ZUS,Q,rot,orte,add,sub,ap,mm,mul,nrm,quer,crs,ik}=W,PI=Math.PI,H2=PI/2;
 const SB=ZUS+3,KO=CAP+4,OR=CAP+5,UR=CAP+6,OL=CAP+7,UL=CAP+8,X1=CAP+9,X2=CAP+10,X3=CAP+11,X4=CAP+12,X5=CAP+13,X6=CAP+14;
 const LX=[[0,-1,0],[1,0,0],[0,0,1]],UX=[[0,1,0],[1,0,0],[0,0,-1]],UM=[[-1,0,0],[0,-1,0],[0,0,1]],EIN=[[1,0,0],[0,1,0],[0,0,1]],KL=[[1e-4,0,0],[0,1e-4,0],[0,0,1e-4]];   // LX: Laenge nach vorn, x nach unten. UX: Laenge nach vorn, x nach oben. UM: auf den Kopf
 // Leuchtfarben, die schon beim Laden feststehen: gemischt wird erst beim ersten Bauen, vorher ist THREE nicht da (sonst bleiben sie schwarz, wenn keine Grundfigur gebaut wurde)
 const OFFEN=[],leucht=(c,f)=>{const a=[0,0,0];OFFEN.push([a,c,f]);return a},farben=()=>{while(OFFEN.length){const[a,c,f]=OFFEN.pop(),q=ton(c,f);a[0]=q[0];a[1]=q[1];a[2]=q[2]}},modell=(b,...r)=>EVO3.modell(14,(...a)=>{farben();return b(...a)},...r);
 const gross=(M,f)=>[mul(M[0],f),mul(M[1],f),mul(M[2],f)];
 // ---------------------------------------------------------- BAUTEILE
 const funk=(x,y,z,r,c)=>dreh([[y-r,.02,.02,x,z],[y,r*.45,r*.45,x,z],[y+r,.02,.02,x,z]],{c,n:4,sh:[1,1]});
 const sterne=(b,L,c,c2)=>{an(b,2);L.forEach((p,i)=>funk(p[0],p[1],p[2],p[3],i%3?c:c2||c))};
 // Mondsichel in der x-y-Ebene um die eigene Mitte, von Winkel a0 bis a1
 const sichel=(R,D,a0,a1,c,n=12,m=7)=>{const L=[],r=[];for(let i=0;i<=n;i++){const u=i/n,a=a0+(a1-a0)*u;L.push([cos(a)*R,sin(a)*R,0]);r.push(.1+D*Math.pow(Math.max(0,sin(u*PI)),1.1))}rohr(L,r,c,m)};
 // Flughaut: Vieleck P [x,y,z,Farbe] mit Mitte cm, beidseitig, Seite n
 const segel=(P,cm,n,d=.25)=>{let m=[0,0,0];for(const p of P)m=add(m,[p[0]/P.length,p[1]/P.length,p[2]/P.length]);for(const s of S2){W.neuesTeil();const v=mul(n,s*d),I=W.tx(add(m,mul(n,-s*8))),M=W.tx(add(m,v)),c0=Q.col(cm);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];W.dr(M,W.tx(add([a[0],a[1],a[2]],v)),W.tx(add([b[0],b[1],b[2]],v)),c0,Q.col(a[3]),Q.col(b[3]),I)}}};
 const naht=(b,P,l,q,c)=>{an(b,.2);for(const p of P)rohr([[p[0]-q[0]*l,p[1]-q[1]*l,p[2]-q[2]*l],[p[0]+q[0]*l,p[1]+q[1]*l,p[2]+q[2]*l]],.42,c,4)};

 // ========================================================== DER SCHATTEN: Leib, Kopf, Hoerner, Arme genau wie bei der Grundfigur (geist1), dazu je Form die Anbauten
 const NA={c:'#2b2140',c2:'#3d2f5c',horn:'#574480',kralle:'#b48cff',auge:leucht('#c79aff',1.4)};
 const NC={na:'#29245e',na2:'#3b3688',si:'#cfd8ff',mo:leucht('#fff0b0',1.25),st:leucht('#ffffff',1.3),vi:'#5a40bc',vi2:'#9a78f0'},HU={dk:'#3a0616',ro:'#a8122e',gl:leucht('#ff3a4a',1.2),za:'#f4ead6',ink:'#d02a4c',fa:'#e8d4c0',st:'#c8ced8',st2:'#8f97a6'};
 // f: 's.w'. Groesse des ganzen Schattens gegen die Grundfigur und Dicke des Leibs
 const GR={'1.0':1.02,'1.1':1.02,'2.0':1.01,'2.1':1.01,'3.0':1.01,'3.1':1.01},DI={'3.1':1.06,'2.1':1.02};
 const HY=4.5,KOPF=[0,26.5,0],SCH=[0,21.2,9.6],LA=[12,10.5];
 function leib(b,f,q){const c=NA.c,d=DI[f]||1;an(b,.1);dreh([[-7.4,10,9],[-4,11.4,10.4],[4,11.6,10.6],[13,11.4,10.6],[20,10.8,11],[24.6,8.8,8.8],[28,7.4,7.6]].map(([y,x,z])=>[y,y<22?x*d:x,y<22?z*d:z]),{c,n:20,sh:[.62,1.12]});
  for(let i=0;i<9;i++){const a=i/9*TAU+.2;an(b);rohr([[cos(a)*8.6*d,-5.4,sin(a)*7.8*d],[cos(a)*12*d,-6.8,sin(a)*11.2*d],[cos(a)*15*d,-7.1,sin(a)*14*d]],[2.8,1.7,.08],i%2?NA.c2:c,q?7:5)}
  if(f[2]==='0')mantel(b,+f[0],q);else hunger(b,+f[0],q)}
 // Weg A: Sternenmantel, Stufe 1 bis zur Huefte, ab Stufe 2 bis zum Boden mit Kragen. Stufe 2: grosse Mondsichel im Ruecken
 function mantel(b,s,q){const{na,na2,si,mo,st}=NC,A=.98,V=s!==2?[[6,14.4,13.6,-1.4],[13,13.6,13,-.9],[19,12.6,14,-.5],[23.4,10.6,12.6,-.3],[26.4,8.4,8.8]]:[[-6.9,14.8,14,-1.6],[0,14.2,13.4,-1.3],[9,13.5,12.9,-1],[18,12.6,13.6,-.6],[23.4,10.6,12.6,-.3],[26.4,8.4,8.8]];
  an(b);dreh(V,{c:na,n:q?18:13,a0:A,a1:TAU-A,auf:1,sh:[.74,1.16]});an(b,1);for(const z of S2)rohr(V.map(([y,rx,rz,x=0])=>[x+cos(A)*(rx+.2),y,z*sin(A)*(rz+.2)]),.8,si,5);const u=V[0];dreh([[u[0]-.5,u[1]+.4,u[2]+.4,u[3]],[u[0]+1.3,u[1]-.1,u[2]-.1,u[3]]],{c:si,n:q?18:13,a0:A,a1:TAU-A,auf:1});
  if(s>1){an(b);dreh([[22.6,10.8,12.8,-.4],[26,12,13.6,-1.2],[29.4,13,14.6,-2.4]],{c:na2,n:12,a0:1.35,a1:TAU-1.35,auf:1});an(b,1);dreh([[29,13,14.6,-2.4],[30.3,13.3,15,-2.6]],{c:si,n:12,a0:1.35,a1:TAU-1.35,auf:1})}
  for(const z of S2){an(b,1);kug(9.6,22,z*7.2,1.5,1.7,1.7,GOLD,{n:7,m:5})}
  const L=[],n=q?(s!==2?10:15):6,y0=u[0]+2.6;for(let i=0;i<n;i++){const a=1.2+i*(TAU-2.4)/(n-1),y=y0+((i*5)%7)/7*(22-y0);let j=0;while(V[j+1][0]<y)j++;const A0=V[j],B0=V[j+1],w=(y-A0[0])/(B0[0]-A0[0]),m=h=>(A0[h]||0)+((B0[h]||0)-(A0[h]||0))*w;L.push([cos(a)*m(1)+m(3),y,sin(a)*m(2),i%3?1.5:2.3])}sterne(b,L,st,mo);   // sitzen genau auf dem Stoff
  if(s===2){an(b,.6);orte([-15.6,23.4,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>sichel(13.4,3,-PI-.72,.72,'#dfe6ff',q?20:13,q?8:6));an(b,2);orte([-18.2,23.6,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>sichel(13.2,.6,-PI-.5,.5,NC.st,14,4));sterne(b,[[-15.6,34,-10.6,2],[-15.6,34,10.6,2]],mo)}}
 // Weg B: zweites Maul am Bauch. MA: Mitte, Hoehe, Breite. Oben und Rachen am Leib, der Kiefer (Unterlippe mit Zaehnen) ist ein eigenes Teil
 const MA={1:{c:18,k:2.6,w:9.4,n:7},2:{c:18,k:3,w:9.7,n:8},3:{c:17.2,k:3.7,w:10.3,n:9}},ME=s=>{const d=DI[s+'.1']||1;return{x:0,y:12,z:0,rx:11.9*d,ry:27,rz:11.1*d}};
 const oben=(m,u)=>m.c+m.k*(.35+u*u*1.15),unten=(m,u)=>m.c-m.k*(1-u*u)*1.7+m.k*u*u*1.1,lin=(m,f,n=8,b=1)=>{const L=[];for(let i=0;i<=n;i++){const u=-1+2*i/n;L.push([u*m.w*b,f(m,u)])}return L};
 function hunger(b,s,q){const{dk,ro,gl,za,fa}=HU,m=MA[s],E=ME(s);an(b);WB.band(E,lin(m,oben),lin(m,(m,u)=>unten(m,u)-(1-u*u)*4.6),.2,dk);an(b,2);WB.band(E,lin(m,(m,u)=>oben(m,u)-m.k*.4,8,.74),lin(m,(m,u)=>unten(m,u)-(1-u*u)*2,8,.74),.45,s===3?ton('#ff7a2a',1.25):gl);
  an(b,.3);rohr(lin(m,oben,10).map(p=>WB.auf3(E,p[0],p[1]+.3,.4)),.9+s*.22,ro,6);an(b,.4);for(let i=0;i<m.n;i++){const u=-1+2*(i+.5)/m.n,z=u*m.w*.94,p=WB.auf3(E,z,oben(m,u)-.4,.7),l=(i%2?1:1.45)*m.k*.78;zacke(p,[p[0]+1.1,p[1]-l*.5,p[2]],[p[0]+.5,p[1]-l,p[2]*.98],.75+s*.24,za,5)}
  if(s>=2){// zusammengenaeht: heller Faden und Flicken, Stacheln auf den Schultern
   an(b);const F={...E,ry:30};for(const[z,y,c]of[[7.4,5,'#5a2440'],[-6.6,3,'#4a3a70']])WB.fleck(F,[[z-3,y-2.6],[z+2.8,y-3],[z+3.2,y+2.4],[z-2.4,y+3]],.4,c);naht(b,[[4.6,5,0],[10.2,5.4,0],[-9.4,3,0],[-3.8,3.4,0]].map(([z,y])=>WB.auf3(F,z,y,.6)),1.1,[0,.3,.95],fa);
   if(q)naht(b,[-1,3,7,11,15,19].map(y=>[-11.6*(DI[s+'.1']||1),y,0]),1.6,[0,.2,1],fa);an(b,.4);for(const z of S2)for(let i=0;i<(s===3?3:2);i++)zacke([-1-i*2.6,24-i*.8,z*(8.4+i*1.4)],[-1.8-i*2.8,26.4-i*.9,z*(10.6+i*1.5)],[-2.4-i*3.1,29.4-i*1.6,z*(11.8+i*1.8)],2.2-i*.3,NA.horn,6)}}
 function kiefer(b,s){const{ro,za}=HU,m=MA[s],E=ME(s);an(b,.12);WB.band(E,lin(m,unten),lin(m,(m,u)=>unten(m,u)-(1-u*u)*3.4-.4),.9,NA.c2);an(b,.3);rohr(lin(m,unten,10).map(p=>WB.auf3(E,p[0],p[1],.9)),.9+s*.22,ro,6);an(b,.4);for(let i=1;i<m.n;i++){const u=-1+2*i/m.n,z=u*m.w*.94,p=WB.auf3(E,z,unten(m,u)+.2,1),l=(i%2?1.25:.9)*m.k*.7;zacke(p,[p[0]+1,p[1]+l*.5,p[2]],[p[0]+.4,p[1]+l,p[2]*.98],.7+s*.22,za,5)}}
 // Kopf: Augen und Grinsen der Grundfigur, die Hoerner wachsen mit jeder Stufe
 function kopf(b,f,q){const c=NA.c,s=+f[0],a=f[2]==='0',{si,mo,st,na2}=NC,hf=[1,1.03,1.06][s-1];an(b,.1);kug(.6,HY,0,7.9,7.4,8,c,{n:20,m:12,sh:[1,1.16]});
  const P=[[-.6,5.4,4.4],[-1.4,9.4,8.4],[-.4,14,9.6],[2.4,17.6,7.4]].map((p,i)=>i?[-.6+(p[0]+.6)*hf,HY+5.4+(p[1]-5.4)*hf,4.4+(p[2]-4.4)*hf]:[p[0],HY+p[1],p[2]]),R=[2.1,1.7,1.1,.06].map(r=>r*(s>1?1.16:1));
  for(const z of S2){const H=P.map(p=>[p[0],p[1],p[2]*z]);an(b,.5);rohr(H,R,NA.horn,9);if(s>1){const m=(A,B,u)=>A.map((v,i)=>v+(B[i]-v)*u);an(b,a?1:.4);rohr([m(H[2],H[3],-.12),m(H[2],H[3],.4),H[3]],[R[2]*1.2,R[2]*.86,.06],a?si:HU.ink,8)}
   if(!a&&s>1){an(b,.5);rohr([[-1.6,HY+3.4,z*6.6],[-2.6,HY+5,z*9.8],[-1,HY+7.6,z*(s===3?12.4:11.4)]],[1.9,1.4,.06],NA.horn,7)}}
  const E={x:.6,y:HY,z:0,rx:7.9,ry:7.4,rz:8};for(const z of S2){an(b,2);WB.fleck(E,[[z*1.3,HY+.2],[z*2,HY+2.2],[z*3.8,HY+3.4],[z*5.4,HY+3.2],[z*5.2,HY+1.2],[z*3.6,HY-.2]],.3,NA.auge)}
  an(b,2);{const n=8,A=[],C=[];for(let i=0;i<=n;i++){const u=-1+2*i/n;A.push([u*5.2,HY-2.6+u*u*1.9]);C.push([u*5.2,HY-2.8-(1-u*u)*2.4+u*u*1.9])}WB.band(E,A,C,.3,NA.auge);if(q){an(b);for(let i=1;i<n;i++){const[z,y]=A[i],[,y2]=C[i];WB.band(E,[[z-.16,y+.1],[z+.16,y+.1]],[[z-.16,y2-.1],[z+.16,y2-.1]],.5,'#1a1228')}}}
  // Weg A: ein kleiner Mond schwebt zwischen den Hoernern, in Stufe 3 eine Mondkrone mit Sternen
  if(a){const r=[3.2,3.7,4.5][s-1],y=[17.4,18,18.6][s-1];an(b,2);orte([0,y,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>sichel(r,r*.42,-PI-.6,.6,mo,12,7));if(s===3){funk(0,y+1.6,0,2.2,st);an(b,1);dreh([[HY+5.2,6.6,6.7,.6],[HY+7,6,6.1,.6]],{c:si,n:14,auf:1});for(let i=-2;i<=2;i++){const w=i*.5;an(b,1);zacke([.6+cos(w)*6.2,HY+6.6,sin(w)*6.2],[.6+cos(w)*7,HY+8.6,sin(w)*7],[.6+cos(w)*7.2,HY+11.6-Math.abs(i)*.9,sin(w)*7.4],1.1,si,5)}}}
  else if(s===3){an(b,.4);for(let i=-1;i<=1;i++)zacke([2-Math.abs(i)*.6,HY+6.4,i*2.6],[2.4,HY+9.4,i*3],[1.4,HY+13-Math.abs(i)*2,i*3.4],1.3,HU.ink,5)}}
 // Arm: zwei Glieder, die nach +y zeigen, mit den drei lila Krallen der Grundfigur
 function ober(b,f){an(b,.1);kug(0,0,0,5,4.8,5,NA.c,{n:12,m:7});rohr([[0,0,0],[0,6,0],[0,12,0]],[3.7,3.2,2.7],NA.c,10)}
 function unter(b,f,z=1,q=1,w=1){const s=+f[0],a=f[2]==='0',l=[1.25,1.5,1.7][s-1]*w,kc=a?(s>1?'#cdb8ff':NA.kralle):s>1?HU.ink:'#cc5a98';an(b,.1);kug(0,0,0,2.9,2.9,2.9,NA.c,{n:9,m:5});rohr([[0,0,0],[0,5,0],[0,9.6,0]],[2.8,2.5,2],NA.c,10);kug(.2,10.6,0,2.6,2.3,2.8,NA.c,{n:10,m:6});
  if(f==='2.1'){klingeS(b,1,w);return}   // Scherenhand: die zweite Klinge hat einen eigenen Knochen
  an(b,.6);for(let k=-1;k<=1;k++)rohr([[.2,12,k*1.5],[-.6,12+3*l,k*2.1*(.6+.3*s)],[1.4,12+6.4*l,k*2*(.6+.3*s)]],[1*(.8+.14*s),.8*(.8+.14*s),.05],kc,6);
  if(a&&s>1){an(b,1);dreh([[6.6,3.2],[8.6,3.2]],{c:NC.si,n:10,auf:1});sterne(b,[[3.4,7.6,0,1.5]],NC.mo)}if(!a&&s===3){an(b,.4);zacke([-2,2,0],[-4.4,0,0],[-6.4,-4,0],1.6,NA.horn,5)}}
 const klingeS=(b,s,w=1)=>{const{st,st2,ink}=HU;an(b,1);orte([0,11.4,0],EIN,()=>WB.klinge([[-1,-1.3,1.6,.7],[5,-1.5,2.1,.8],[12,-.8,1.8,.6],[17,.5,.8,.1]].map(([y,h,v,d])=>s>0?[y*w,h,v,d]:[y*w,-v,-h,d]),s>0?st:st2,s>0?'#ffffff':st,{m:.5}));an(b,.6);const L=[];for(let i=0;i<=8;i++){const a=i/8*TAU;L.push([-s*3+cos(a)*2.4,7.8+sin(a)*2.7,0])}rohr(L,.8,ink,5);if(s>0){an(b,1);kug(0,11.4,0,1.1,1.1,1.6,GOLD,{n:7,m:4})}};
 // Sternenschwinge (3A): inneres und aeusseres Teil, zeigt nach +y, Hinterkante nach +x
 function schwinge(a,b,q){const{na,na2,vi,vi2,si,st,mo}=NC,d=NA.c;if(a!==null){an(a,.3);rohr([[0,-1,0],[0,8,0],[0,17,0]],[3,2.4,2.2],NA.c2,8);an(a);segel([[0,0,0,d],[0,17,0,na],[12,20,0,vi],[24,16,0,vi2],[21,5,0,vi],[23,-5,0,vi2],[11,-7,0,na]],na,[0,0,1],.3);an(a,.5);rohr([[0,2,0],[12,8,0],[24,16,0]],[1.3,.9,.1],NA.horn,5);rohr([[0,1,0],[12,-1,0],[23,-5,0]],[1.3,.9,.1],NA.horn,5);an(a,2);for(const[x,y,r]of q?[[8,3,1.7],[15,12,2.2],[6,12,1.5],[16,1,1.7]]:[[8,3,1.7],[15,12,2.2]])funk(x,y,0,r,st)}
  if(b===null)return;an(b,.3);kug(0,0,0,2.8,2.8,2.8,NA.c2,{n:9,m:5});an(b);segel([[0,0,0,na],[-3,36,0,vi2],[7,27,0,vi],[16,31,0,vi2],[17,19,0,vi],[26,17,0,vi2],[21,8,0,vi],[24,-1,0,vi2],[12,3,0,vi]],na,[0,0,1],.3);an(b,.5);for(const[x,y]of[[-3,36],[16,31],[26,17]])rohr([[0,0,0],[x*.5-1.6,y*.52,0],[x,y,0]],[1.8,1.3,.08],NA.horn,6);an(b,1);rohr([[-1,1,0],[-4.4,4,0],[-5.6,9,0]],[1.7,1.3,.06],si,6);
  an(b,2);orte([9,15,0],EIN,()=>sichel(5,1.7,-.6,PI+.6,mo,10,6));for(const[x,y,r]of q?[[2.6,24,2.2],[9,24.6,1.4],[17,24,1.8],[2.4,12,1.6],[18,10,2],[14,6,1.3]]:[[2.6,24,2.2],[17,24,1.8],[18,10,2]])funk(x,y,0,r,st)}

 // ========================================================== NELL: genau die Grundfigur, je Form nur kleine Anbauten
 function nell(o){const rs='#f08aa8';kind({kleid:'#fbf8f2',saum:o.saum||'#cfdcf8',knopf:rs,schuh:rs,haar:'#f4d06a',haar2:'#cf9c3a',iris:'#5a4a9a',
  kopf(E){zoepfe(E,'#f4d06a','#e2b84e',o.sch||rs);an(HD);dreh([[8,4.75,4.65,.1],[9.4,4.3,4.2,-.1]],{c:'#ffffff',n:18,auf:1});rohr([[-.1,9,0],[-1.6,11.8,0],[-4.6,12.8,0],[-7.6,10.6,0],[-8.6,7.4,0]],[4,3.3,2.3,1.4,.6],'#a9c2f6',11);kug(-8.8,6.6,0,1.5,1.5,1.5,'#ffffff',{n:9,m:6});if(o.kopf)o.kopf(E)},
  extra(){if(o.cape){const{c,h,s,l,c2}=o.cape,L=l||0;an(CH);dreh([[-3.6-L,7+L*.36,7.2+L*.36,-1.2-L*.1],[1,5.2,5.6,-.8],[4.6,3.9,4.3,-.3],[6.5,2.7,2.9,0]],{c,n:14,a0:1,a1:TAU-1,auf:1});an(CH,.9);dreh([[-4.1-L,7.2+L*.36,7.4+L*.36,-1.2-L*.1],[-2.9-L,6.9+L*.36,7.1+L*.36,-1.2-L*.1]],{c:h,n:14,a0:1,a1:TAU-1,auf:1});an(CH,c2?2:.8);if(c2)stern(3.7,5.2,0,1.9,c2);else kug(3.4,5.4,0,.9,1,1,GOLD,{n:7,m:4});if(s){an(CH,2);for(const[a,y]of[[1.7,-2],[2.5,0],[3.2,-2.4],[3.9,0],[4.6,-2]])funk(cos(a)*6.7-1,y-L*.4,sin(a)*6.7,.95,NC.st)}}if(o.extra)o.extra()}});laterne(GOLD,o.licht||flamme)}
 const sternlicht=()=>{for(let i=0;i<5;i++){const a=i/5*TAU+H2;rohr([[0,6.2,0],[0,6.2+sin(a)*2.9,cos(a)*2.9]],[1.2,.08],NC.mo,5)}kug(0,6.2,0,1,1.1,1.1,NC.st,{n:7,m:4})};
 const mondlicht=r=>()=>{kug(0,6.3,0,r,r,r,NC.mo,{n:12,m:8});an(WPN,1);orte([0,12.4,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>sichel(2.6,.9,-PI-.5,.5,NC.si,9,5))};
 const rotlicht=()=>{kug(0,6,0,1.5,2,1.5,HU.gl,{n:9,m:6});kug(0,6.8,0,.8,1.5,.8,ton('#ffe0c0',1.35),{n:7,m:5})};
 // Kuscheltier im linken Arm (ab 2B): der kleine geflickte Teddy
 const teddy=()=>{const f='#8f7058',h='#b99a78';an(HAL);kug(.8,-1.4,1,1.9,2.2,1.9,f,{n:9,m:6});kug(1.3,1.9,1,2,1.8,2.1,f,{n:10,m:6});for(const z of[-.7,2.7])kug(.9,3.6,z,.7,1,1,f,{n:7,m:4});kug(3,1.5,1,.8,.8,1,h,{n:7,m:4});an(HAL,2);kug(3,2.6,.1,.3,.45,.45,HU.gl,{n:6,m:3});an(HAL,.7);kug(3,2.6,1.9,.3,.5,.5,'#1a1014',{n:6,m:3})};
 const {na,na2,si,mo,st}=NC,ro=HU.ro,NELLS={
  '1.0':()=>nell({cape:{c:na2,h:si,s:1,c2:mo},licht:sternlicht}),
  '1.1':()=>nell({sch:HU.ink,saum:'#e8a0b4',cape:{c:'#5a2440',h:HU.ink},licht:rotlicht}),
  '2.0':()=>nell({cape:{c:na2,h:si,s:1,c2:mo,l:3},licht:mondlicht(2.2),kopf(){an(HD,2);orte([4.4,10.6,0],[[0,0,1],[0,1,0],[-1,0,0]],()=>sichel(1.9,.8,-PI-.5,.5,mo,8,5))}}),
  '2.1':()=>nell({sch:HU.ink,saum:'#e8a0b4',cape:{c:'#5a2440',h:HU.ink,l:2},licht:rotlicht,extra:teddy}),
  '3.0':()=>nell({cape:{c:na,h:si,s:1,c2:mo,l:5},licht:mondlicht(2.9),kopf(){an(HD,1);dreh([[8.6,5,4.9],[9.7,4.8,4.7]],{c:si,n:14,auf:1});for(let i=-2;i<=2;i++){const w=i*.58;an(HD,2);funk(cos(w)*4.9,11.6-Math.abs(i)*.7,sin(w)*4.8,i?1.6:2.5,i%2?st:mo)}}}),
  '3.1':()=>nell({sch:HU.ink,saum:'#e8a0b4',cape:{c:ro,h:GOLD,l:5},licht:rotlicht,extra:teddy,kopf(){for(const z of S2){an(HD,.5);rohr([[.4,9.4,z*2.8],[0,11.8,z*4.2],[1.2,13.8,z*3.8]],[1.2,.9,.06],NA.horn,6)}}})};
 const bauen=f=>function*(q){farben();B.SP=q?(f[0]==='3'?.8:.9):(f[0]==='3'?.66:.76);NELLS[f]();yield;leib(SB,f,q);yield;kopf(KO,f,q);yield;for(const[a,b,z]of[[OR,UR,1],[OL,UL,-1]]){ober(a,f);unter(b,f,z,q,KU[+f[0]])}yield;
  if(f[2]==='1'){kiefer(f==='3.1'?CRE+2:X1,+f[0]);yield}if(f==='2.1'){klingeS(X3,-1,KU[2]);klingeS(X4,-1,KU[2]);yield}
  if(f==='3.0'){schwinge(X1,X2,q);yield;schwinge(X3,X4,q);yield}if(f==='3.1')for(const[a,b]of MEHR){ober(a,f);unter(b,f,1,q,KU[3]);yield}},KU=[1,1,.74,.74];   // Krallen und Klingen an der Figur kuerzer als in den Effekten
 const MEHR=[[X1,X2,1,0],[X3,X4,-1,0],[X5,X6,1,1],[CRE,CRE+1,-1,1]];   // 3B: vier weitere Arme (oben, unten)
 const mass=()=>({zier:false,tuch:null,busch:null,kh:12});

 // ---------------------------------------------------------- TAKT: aus = ausholen, hieb = zuschlagen (0 bis 1), genau um das Bild des Treffers
 const ST=(...a)=>BWG.stufe(...a),mi3=(a,b,c,u,v)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*u+(c[i]-a[i])*v);
 function takt(x){const p=x.p,m=p.mv,a=x.art;if(!m||a!=='light'&&a!=='special'&&a!=='ult')return{art:'',aus:0,hieb:0,r:1};const k=p.at,s=Math.max(2,m.s),e=s+(m.a||0)+(m.r||0),v=ST(k,s-1.4,s+.5);return{art:a,aus:ST(k,0,s-1.4)*(1-v),hieb:v*(1-ST(k,s+3.6,Math.max(e+1,s+6))),r:x.S.nr%2?1:-1,k,s}}
 const wo=(t,p)=>{const V=typeof Wv!=='undefined'&&Wv;return V&&V.proj?V.proj.find(q=>q.t===t&&q.o===p.slot&&!q.dead):null};
 const glied=(x,b,a,e,h,f=1)=>{const Y=nrm(sub(e,a)),X=quer(h,Y);x.setz(b,gross([X,Y,crs(X,Y)],f),a)};
 const arm2=(x,bo,bu,a,t,l,h,f=1)=>{const[e,w]=ik(a,t,l[0]*f,l[1]*f,h);glied(x,bo,a,e,h,f);glied(x,bu,e,w,h,f);return w};
 const weich=(S,n,z,r,dt)=>S[n]=S[n]===undefined?z:S[n]+(z-S[n])*Math.min(1,r*dt);

 // ---------------------------------------------------------- DER SCHATTEN IN BEWEGUNG
 // vor: Ausfall. ruhe und je Skill [aus, hieb] fuer die Schlaghand, neben [aus, hieb] fuer die andere. z zeigt nach aussen. Masse im Schatten (Fuss -7.4, Schulter 21)
 const RUHE=[13.6,5,12.4],HALT={A:{x:-12,vor:4,beug:.22,light:[[-7,38,19],[27,9,-2]],neben:[[14,14,15],[-4,13,18]],special:[[14,9,5],[2,37,20]],ult:[[-3,44,13],[24,4,8]]},B:{x:-14,vor:5,beug:.2,light:[[-6,36,21],[29,6,1]],neben:[[14,14,18],[14,16,18]],special:[[17,5,7],[8,34,20]],ult:[[2,43,15],[27,3,10]]}};
 const TEILE=[SB,KO,OR,UR,OL,UL],ZU={'1.0':[],'1.1':[X1],'2.0':[],'2.1':[X1,X3,X4],'3.0':[X1,X2,X3,X4],'3.1':[X1,X2,X3,X4,X5,X6,CRE,CRE+1,CRE+2]};
 function geist(x,G,T){const S=x.S,t=x.tk,o=HALT[G[2]==='0'?'A':'B'],s=+G[0],q0=G==='3.1'&&wo('a_enschlund',x.p),ab=q0?ST(q0.age,1,10)*(1-ST(q0.age,36,48)):0;S.nellAb=ab;
  // Beim Riesen steht der Schatten als Monster auf (teile), hier ist er dann weg. 3B taucht beim Spezial in den Boden ab
  const f=weich(S,'nellG',x.art==='ko'?0:1,.14,x.dt),alle=[...TEILE,...ZU[G]];if(wo('a_riese',x.p)||f<.03||ab>.97){for(const b of alle)x.setz(b,KL,x.hp);S.nellH=[];S.nellT=null;return}
  const gr=GR[G]*f*(1-.7*ab),rueck=(s-1)*1.5,das=weich(S,'nellDa',x.art==='dash'?1:0,.35,x.dt),lauf=weich(S,'nellV',Math.min(1,(x.v||0)*.8),.1,x.dt);
  const M=gross(mm(x.Mh,rot(.05*sin(t*.031)+(T.art==='light'?T.r*(.5*T.aus-.6*T.hieb):0),.03*sin(t*.047)-.2*T.aus+o.beug*T.hieb+.14*lauf+.4*das,.035*sin(t*.023))),gr),O=add([x.hp[0],7.6*GR[G]-34*ab+(s===3?1+sin(t*.05):0),x.hp[2]],ap(x.Mh,[o.x-rueck-3*T.aus+o.vor*T.hieb-3*das,T.art==='ult'?4*T.aus:0,0])),at=v=>add(O,ap(M,v));
  x.setz(SB,M,O);x.setz(KO,mm(M,rot(.16*sin(t*.027)-(T.art==='light'?T.r*.4*T.hieb:0),.05*sin(t*.05)-.16*T.aus-.1*T.hieb,.07*sin(t*.036))),at(KOPF));
  const E=o[T.art]||[RUHE,RUHE],N=T.art==='light'?o.neben:E,h=[];
  for(const q of S2){const haupt=T.art!=='light'||q===T.r,A=haupt?E:N,z=mi3(RUHE,A[0],A[1],T.aus,T.hieb),w=q>0?0:1.7;h[q>0?0:1]=arm2(x,q>0?OR:OL,q>0?UR:UL,at([SCH[0],SCH[1],SCH[2]*q]),at([z[0]+.8*sin(t*.045+w)-4*lauf,z[1]+1.2*sin(t*.053+w)+2*lauf,z[2]*q]),LA,ap(M,[-.3,-.5,.8*q]),gr)}
  S.nellH=h.map(v=>x.we(v));
  // Zweites Maul: atmet, reisst beim Ausholen auf, schnappt zu
  if(G[2]==='1'){const a=.12+.08*sin(t*.06)+(s*.12+.8)*T.aus-.1*T.hieb,k=MA[s].k;x.setz(s===3?CRE+2:X1,mm(M,rot(0,.06*a,0)),at([.3*k*a,-1.05*k*a,0]));S.nellM=x.we(at([12*(DI[G]||1),MA[s].c,0]))}
  if(G==='2.1')for(const q of S2){const a=.34+.1*sin(t*.08+q)+.7*T.aus-.38*T.hieb,o=x.s.bones[q>0?UR:UL].matrixWorld.elements,b=x.s.bones[q>0?X3:X4].matrixWorld.elements,c=cos(a),n=sin(a);// zweite Klinge dreht um den Niet bei y 11.4
   for(let i=0;i<3;i++){const X=o[i],Y=o[4+i];b[i]=X*c+Y*n;b[4+i]=Y*c-X*n;b[8+i]=o[8+i];b[12+i]=o[12+i]+11.4*(Y-b[4+i])}b[3]=b[7]=b[11]=0;b[15]=1}
  if(G==='3.0'){const fl=sin(t*.075),tip=[],auf=T.art==='light'||T.art==='special'||T.art==='ult'?Math.max(T.aus,T.hieb):0;for(const q of S2){const g=T.art==='light'?(q===T.r?1:.45):1,F=gr*(.5+.1*auf*g),hoch=1+.08*fl+.2*T.aus*g-.9*T.hieb*g+.1*lauf-.4*das,vor=-.3-.3*T.aus*g+1.1*T.hieb*g-.4*das,y1=nrm([vor,sin(hoch),q*cos(hoch)]),h2=-1.22+.1*sin(t*.075-.9)+1.5*T.aus*g+.9*T.hieb*g+.15*lauf-.2*das,y2=nrm([vor*.8-.06,sin(h2),q*cos(h2)]),s0=at([-12,22,q*5.6]),s1=add(s0,mul(ap(M,y1),17*F));// in Ruhe angelegt: innen hoch, aussen am Ruecken herab. Beim Schlag gehen sie auf
    glied(x,q>0?X1:X3,s0,s1,ap(M,[-.3,-1,q*.15]),F);glied(x,q>0?X2:X4,s1,add(s1,ap(M,y2)),ap(M,[-.2,-cos(h2),q*sin(h2)]),F);tip.push(x.we(add(s1,mul(ap(M,y2),34*F))))}S.nellT=tip}
  if(G==='3.1')for(const[a,b,q,i]of MEHR){const R=[[6,25,16],[4,-1,16]][i],A=[[-5,36,17],[-6,9,20]][i],H=[[24,22,13],[24,2,16]][i],z=mi3(R,A,H,T.aus,T.hieb*(T.art==='light'?.8:1)),w=i*1.9+(q>0?0:1.3);S.nellH.push(x.we(arm2(x,a,b,at([-3,i?10:18,q*(i?10.6:10)]),at([z[0]+sin(t*.05+w),z[1]+1.4*sin(t*.042+w),z[2]*q]),LA,ap(M,[-.7,i?.5:-.2,.6*q]),gr*(.64+.2*T.hieb))))}}
 function zusatz(x,s,w,alt){alt();if(x.s.bones)geist(x,s+'.'+w,takt(x))}

 // ---------------------------------------------------------- BEWEGUNGEN: Nell zeigt mit der Laterne, der Schatten schlaegt
 const G=BWG,P=(X,o)=>G.P(X.I,o),fu=(X,Z)=>G.fuesse(X,Z,3.4,2,2),FE={A:[-.4,0,2.2,0],B:[.6,0,-2.2,0]};
 const ruhig=(X,o={})=>G.leben(X,P(X,Object.assign({H:[0,-.2,0],y:[-.14,0,0],c:[-.06,.02,0],R:[7,1.6,6],L:[3,-3.6,-5]},FE,o)),{t:.045,b:.5,g:.5});
 const bahn=(X,A,Q,h=3.5)=>{const s=X.s;return G.bahn([[0,X.I],[s-1.5,A],[s,Q,'x'],[s+h,Q],[Math.max(X.e,s+h+3),X.I]],X.k)};
 const halten=(X,A,Q)=>{const s=X.s;return G.bahn([[0,X.I],[s-2,A],[s-.7,A],[s+.6,Q,'x'],[Math.max(X.e-2,s+3),Q],[X.e+4,X.I]],X.k)};
 const seite=X=>X.nr%2?1:-1;
 const bew={
  '1.0':{light(X){const r=seite(X);return fu(X,bahn(X,P(X,{H:[-1.4,.3,0],y:[-r*.7,-.16,0],c:[-r*.5,-.2,0],R:[-4,8,7],L:[-3,6,-7],A:[-2,0,2.6,0],B:[2,0,-2.4,0],s:[1.05,0,0]}),P(X,{H:[2.4,-1.2,0],y:[r*.6,.3,0],c:[r*.5,.26,0],n:[0,-.2,0],R:[9,1,1.4],L:[7,0,-3],A:[-3,0,2.6,.3],B:[3.4,0,-2.4,0],s:[.95,0,0]})))},
   special(X){return halten(X,P(X,{H:[0,-2.4,0],y:[0,.4,0],c:[0,.5,0],n:[0,.2,0],R:[5,2,1.6],L:[5,2,-1.6],s:[.86,0,0]}),P(X,{H:[0,.6,0],y:[.9,-.2,0],c:[.5,-.2,0],n:[0,-.3,0],R:[1,9,6],L:[1,8,-6],s:[1.12,0,2]}))}},
  '1.1':{light(X){const r=seite(X);return fu(X,bahn(X,P(X,{H:[-1,-1.6,0],y:[r*.3,.2,.1*r],c:[r*.2,.3,0],n:[0,-.1,.2*r],R:[4,-1,6],L:[4,-1,-6],s:[.9,0,0]}),P(X,{H:[2.6,.4,0],y:[-r*.3,.1,0],c:[-r*.2,-.1,0],n:[0,-.26,-.14*r],R:[9,5,4],L:[9,5,-4],A:[-3,0,2.6,.4],B:[3.4,0,-2.4,0],s:[1.1,0,1]})))},
   special(X){const z=sin(X.k*2.6)*.3;return halten(X,P(X,{H:[0,-2,0],y:[z*.3,.5,0],c:[0,.4,0],n:[0,.1,z],R:[6,-3,4+z],L:[6,-3,-4+z],s:[.84,0,0]}),P(X,{H:[-1,1,0],y:[0,-.4,0],c:[0,-.3,0],n:[0,-.3,0],R:[-2,8,8],L:[-2,8,-8],s:[1.14,0,2]}))}},
  '2.0':{light(X){const r=seite(X);return fu(X,bahn(X,P(X,{H:[-1.4,.2,0],y:[-r*.8,-.3,0],c:[-r*.6,-.3,0],R:[-5,7,7],L:[-4,2,-6],A:[-2,0,2.6,0],B:[2,0,-2.4,0]}),P(X,{H:[2.4,-1,0],y:[r*.5,.3,0],c:[r*.7,.3,0],n:[-r*.4,-.2,0],R:[10,3,r>0?-2:5],L:[r>0?-4:8,2,-6],A:[-3,0,2.6,.3],B:[3.4,0,-2.4,0]})))},
   special(X){return halten(X,P(X,{H:[0,-2,0],y:[0,.5,0],c:[0,.5,0],n:[0,.3,0],R:[5,0,1.6],L:[5,0,-1.6],s:[.9,0,0]}),P(X,{y:[0,-.36,0],c:[0,-.3,0],n:[0,-.4,0],R:[0,9,5],L:[0,9,-5],s:[1.08,0,0]}))},
   ult(X){const q=sin(X.k*.5)*.2;return halten(X,P(X,{H:[0,1,0],y:[q,-.3,0],c:[q,-.36,0],n:[0,-.5,0],R:[0,10,3],L:[0,10,-3],s:[1.1,0,3]}),P(X,{H:[2,0,0],y:[0,.5,0],c:[0,.4,0],n:[0,-.4,0],R:[9,-1,3],L:[9,-1,-3]}))}},
  '2.1':{steh(X){const t=X.tk;return ruhig(X,{y:[-.1,.02,.04*sin(t*.03)],n:[.1*sin(t*.02),.04,.12+.05*sin(t*.03)],R:[6.4,-1,6.4],L:[5.4,.6,-3]})},
   light(X){const r=seite(X);return fu(X,bahn(X,P(X,{H:[-1.6,0,0],y:[-r*.4,-.2,.12*r],c:[-r*.3,-.2,0],R:[-3,8,7],L:[5,2,-3],s:[1.04,0,0]}),P(X,{H:[2,-1.4,0],y:[r*.3,.36,0],c:[r*.2,.3,0],n:[0,-.24,0],R:[9,2,2],L:[5,1,-3],A:[-3,0,2.6,.3],B:[3.4,0,-2.4,0],s:[.92,0,0]})))},
   special(X){return halten(X,P(X,{H:[0,-2,0],y:[0,.5,0],c:[0,.4,0],R:[5,-3,3],L:[5,-1,-2],s:[.86,0,0]}),P(X,{H:[0,.6,0],y:[-.6,-.2,0],c:[-.5,-.2,0],n:[.4,-.2,0],R:[-2,7,9],L:[5,3,-4],s:[1.1,0,3]}))},
   ult(X){const u=Math.abs(sin(X.k*.6))*2.4*(1-ST(X.k,X.s,X.s+8));return halten(X,P(X,{H:[0,1,0],y:[0,-.3,0],c:[0,-.3,0],n:[0,-.4,0],R:[0,10,4],L:[4,8,-3],s:[1.1,0,1+u]}),P(X,{H:[1,-3,0],y:[0,.6,0],c:[0,.4,0],n:[0,-.6,0],R:[9,-3,4],L:[6,-1,-3],s:[.84,0,0]}))}},
  '3.0':{steh(X){const t=X.tk;return ruhig(X,{y:[-.2,-.04,0],n:[.1*sin(t*.02),.12,0],R:[5,7.6+.5*sin(t*.05),5],L:[-2,-3.4,-6]})},
   lauf(X){const S=X.S,ph=S.ph,c=cos(ph*TAU),s=sin(ph*TAU),d=cos(ph*TAU*2),Z=G.beine(P(X,{}),ph,6,3,2,X.w);return G.P(Z,{H:[.6,-.5+.6*d,.6*s],y:[-.14*c,.2,.05*s],c:[.2*c,.06,-.04*s],n:[-.1*c,-.06,-.03*s],R:[8,4-.8*d,4],L:[-2-2*c,-1,-6.4]})},
   dash(X){return ruhig(X,{H:[-.6,-2,0],y:[0,.7,0],c:[0,.2,0],n:[0,-.6,0],R:[-4,3,7],L:[-5,1,-7]})},
   light(X){const r=seite(X);return bahn(X,P(X,Object.assign({},FE,{H:[-.8,.2,0],y:[-r*.7,-.24,0],c:[-r*.6,-.3,0],R:[-4,9,7],L:[-3,3,-7]})),P(X,Object.assign({},FE,{H:[1.2,-1,0],y:[r*.6,.3,0],c:[r*.6,.3,0],n:[-r*.3,-.2,0],R:[10,3,0],L:[-5,2,-7]})))},
   special(X){return halten(X,P(X,Object.assign({},FE,{H:[0,-2.2,0],y:[0,.5,0],c:[0,.4,0],R:[5,0,1.4],L:[5,1,-2],s:[.88,0,0]})),P(X,Object.assign({},FE,{H:[0,.4,0],y:[0,-.3,0],c:[0,-.3,0],n:[0,-.5,0],R:[0,11,3],L:[-1,4,-9],s:[1.1,0,0]})))},
   ult(X){return halten(X,P(X,Object.assign({},FE,{y:[0,-.3,0],c:[0,-.4,0],n:[0,-.5,0],R:[0,11,3],L:[-2,9,-6],s:[1.1,0,0]})),P(X,Object.assign({},FE,{H:[1,-1.6,0],y:[0,.5,0],c:[0,.3,0],n:[0,-.4,0],R:[10,0,2],L:[-5,2,-7],s:[.94,0,0]})))},
   sieg(X){const t=X.t;return ruhig(X,{y:[.3*sin(t*.05),-.1,0],n:[0,-.2,0],R:[1,11,3],L:[1,9,-5]})}},
  // Seelenruhig mit Teddy im Arm: sie ruehrt sich kaum, waehrend der Schatten tobt
  '3.1':{steh(X){const t=X.tk;return ruhig(X,{R:[7,-1.6,2.4],L:[7,-2.4,-1.6],n:[.12*sin(t*.017),.04,.1*sin(t*.023)]})},
   lauf(X){const S=X.S,ph=S.ph,c=cos(ph*TAU),s=sin(ph*TAU),d=cos(ph*TAU*2),Z=G.beine(P(X,{}),ph,5,3,2,X.w);return G.P(Z,{H:[.6,-.5+.6*d,.6*s],y:[-.14*c,.06,.05*s],c:[.2*c,.06,-.04*s],n:[-.1*c,-.06,-.03*s],R:[7,-1-.5*d,3],L:[5.4,1.2,-2.4]})},
   dash(X){return ruhig(X,{H:[0,-1,0],y:[0,.3,0],n:[0,-.24,0],R:[8,1,3],L:[7,0,-2]})},
   light(X){return bahn(X,P(X,Object.assign({},FE,{y:[-.2,-.06,0],R:[6,4,4],L:[5,-2,-3],n:[0,-.1,.12]})),P(X,Object.assign({},FE,{H:[0,-.8,0],y:[.1,.12,0],R:[9,1,1],L:[6,-2,-2],n:[0,-.06,-.1]})))},
   special(X){return halten(X,P(X,Object.assign({},FE,{H:[0,-1.4,0],y:[0,.2,0],R:[6,2,1],L:[6,2,-1],n:[0,.24,0],s:[.94,0,0]})),P(X,Object.assign({},FE,{H:[0,-2,0],y:[0,.3,0],R:[6,3,1],L:[6,3,-1],n:[0,.3,0],s:[.92,0,0]})))},
   ult(X){return halten(X,P(X,Object.assign({},FE,{y:[0,-.1,0],c:[0,-.1,0],n:[0,-.2,0],R:[3,9,3],L:[4,-3,-3],s:[1.04,0,0]})),P(X,Object.assign({},FE,{y:[0,.14,0],n:[0,.1,0],R:[8,-2,2],L:[7,-3,-1.6]})))},
   sieg(X){const t=X.t;return ruhig(X,{y:[0,0,.1*sin(t*.06)],n:[0,-.1,.14*sin(t*.06)],R:[5,8+sin(t*.12),6],L:[3,-3,-4]})}}};

 // ---------------------------------------------------------- EFFEKTE
 let F=null,E=null;const los=f=>(...a)=>{if(!F){F=FX3B;E=FX3.W}return f(...a)};
 const FA={'1.0':['#7f9aff','#fff0b0'],'1.1':['#d01c44','#ff9ab0'],'2.0':['#8fb8ff','#ffffff'],'2.1':['#c23a40','#f4dcc0'],'3.0':['#7a62ff','#dfe8ff'],'3.1':['#e8303a','#ffb060']},fa=e=>FA[e.f]||FA['1.0'],YS=1.25,DU='#2b2140';
 const neuB=f=>{if(f.m===F.uhr())return false;f.m=F.uhr();return true};
 const wucht=(x,g,z,r,c,h,n=1)=>{E.stern(x,g+8,z,r*.8,c,10);E.stern(x,g+8,z,r*.42,'#ffffff',7);E.bogen(1,x,g+1.6,z,{w:PI,r0:5,r1:r*1.2,l:16,c,c2:h});E.spane(x,g+6,z,10*n,['#ffffff',h,c],3.8);E.brocken(x,g+3,z,5*n,E.STEIN(),1.8);FX3.staub(x,g,z,4*n,E.ERDE(),1.3)};
 const O1=[0,1,0],X0=[1,0,0];
 const glitz=(x,y,z,r,c)=>{F.zeig('kristall',x,y,z,O1,X0,r*2.6,r*2,r*2.6,c);F.zeig('kristall',x,y,z,[0,-1,0],X0,r*2.6,r*2,r*2.6,c)};
 // Schlaghand: die Hand des Schattens in der jeweiligen Form
 const M_HAND=modell((s,w)=>{const f=s+'.'+w;orte([-15,0,0],LX,()=>{unter(0,f);if(f==='2.1')orte([0,11.4,0],rot(0,-.42,0),()=>orte([0,-11.4,0],EIN,()=>klingeS(0,-1)))})},8,{je:true,rand:.45});
 const M_STERN=modell(()=>{an(0,2);const c=ton('#fff0b0',1.3);for(let i=0;i<5;i++){const a=i/5*TAU+H2;rohr([[0,0,0],[0,sin(a)*4.6,cos(a)*4.6],[0,sin(a)*9,cos(a)*9]],[3.4,2.2,.06],c,5)}kug(0,0,0,2.8,3.4,3.4,ton('#ffffff',1.3),{n:8,m:5})},26,{rand:.5});
 const M_MOND=modell(()=>{an(0,.3);kug(0,0,0,10,10,10,'#dfe6fa',{n:22,m:15,sh:[.8,1.12]});for(let i=0;i<16;i++){const y=1-2*(i+.5)/16,a=i*2.399,q=Math.sqrt(1-y*y),r=.9+((i*7)%5)*.42,n=[cos(a)*q,y,sin(a)*q];orte(mul(n,9.75),(()=>{const Y=n,X=quer(Math.abs(n[1])>.8?[1,0,0]:[0,1,0],Y);return[X,Y,crs(X,Y)]})(),()=>{W.K=0;W.GL=0;dreh([[-.2,r*1.25],[.5,r],[.52,r*.72],[.1,.1]],{c:'#a9b6e0',n:9})})}},3,{rand:.5});
 // Halber Kiefer: Laenge nach +x, Zaehne nach unten. Fuer den Oberkiefer so, fuer den Unterkiefer mit r = PI
 const kieferDing=(c,ro)=>()=>{an(0,.2);orte([0,0,0],UX,()=>{dreh([[-2,4,6],[4,7,10],[11,7.6,11],[17,5,8],[21,2,4],[22,.1,.1]],{c,n:14,a0:-H2,a1:H2,auf:1});W.GL=0;dreh([[-2,3.4,5.4],[4,6.2,9.2],[11,6.8,10],[17,4.2,7.2],[20.6,1.2,3.2]],{c:ro,n:10,a0:-H2,a1:H2,auf:1})});an(0,.3);for(const s of S2)rohr([[-2,0,s*6],[4,0,s*10],[11,0,s*11],[17,0,s*8],[21,0,s*4]],[1,1.5,1.5,1.3,1],ro,5);an(0,.4);for(const s of S2)for(const[x,z,l]of[[2,8.6,5],[6.6,10.6,7],[11.4,10.9,6],[15.8,8.8,8],[19.6,5.4,6]])zacke([x,-.4,s*z],[x+.6,-l*.55,s*z],[x,-l,s*z*.92],1.7,'#f6e8c8',5);zacke([22,-.4,0],[22.4,-3.4,0],[21.4,-6.4,0],1.7,'#f6e8c8',5);an(0,.3);for(let i=0;i<3;i++)zacke([3+i*6,6.6,0],[1.6+i*6,9.6,0],[-.6+i*6,12,0],2,c,5)};
 const M_KIEFER=modell(kieferDing('#2b2140','#a8122e'),16,{rand:.5});
 const M_ZAHN=modell(()=>{an(0,.4);dreh([[-2,2.6],[3,2.8],[8,1.9,1.9,-.4],[13,.06,.06,-1.6]],{c:'#f6e8c8',n:7,sh:[.72,1.1]});an(0,.2);dreh([[-3,3.6],[0,3.8],[1.4,2.9]],{c:'#a8122e',n:8})},64,{rand:.4});
 const M_KLINGE=modell(()=>orte([0,0,0],LX,()=>klingeS(0,1)),6,{rand:.4});
 const M_KISTE=modell(()=>{an(0);kug(0,5,0,6,5,6,'#8e2430',{n:4,m:2,e:.3});for(const s of S2){an(0);orte([0,5,s*5.4],EIN,()=>kug(0,0,0,3,3,.8,'#f0dcc0',{n:8,m:3}));orte([s*5.4,5,0],EIN,()=>kug(0,0,0,.8,3,3,'#e6b142',{n:8,m:3}))}an(0,1);for(const x of S2)for(const z of S2)rohr([[x*5,0,z*5],[x*5,10.4,z*5]],.9,'#e6b142',5);rohr([[0,5,6],[0,5,9],[0,8,9]],.7,'#c8ced8',5)},10,{rand:.4});
 const M_DECKEL=modell(()=>{an(0);dreh([[0,7.4],[1.8,7.4],[2.6,6]],{c:'#6a1822',n:4,sh:[.9,1.1]});an(0,2);funk(0,4,0,1.8,ton('#ffe08a',1.3))},10,{rand:.4});
 // Springteufel: Feder und boeser kleiner Teddykopf, Fuss auf 0
 const M_TEUFEL=modell(()=>{an(0,1);const L=[];for(let i=0;i<=20;i++){const a=i/20*TAU*3.2;L.push([cos(a)*3.2,i*.8,sin(a)*3.2])}rohr(L,.7,'#c8ced8',4);an(0);kug(0,20,0,6,5.6,6.4,'#8f7058',{n:12,m:8});for(const s of S2){an(0);kug(-.6,25,s*4.6,1.6,2.6,2.6,'#75594a',{n:8,m:5});an(0,2);kug(5.2,21.6,s*2.4,.9,1.3,1.3,ton('#ff4038',1.35),{n:7,m:4});an(0,.4);rohr([[1,18,s*5],[5,20,s*9],[9,18,s*10]],[1.6,1.4,.05],'#c8ced8',5)}an(0,.4);for(let i=-2;i<=2;i++)zacke([5.6,18.4,i*1.4],[6.2,17.4,i*1.4],[5.8,16,i*1.4],.8,'#f6e8c8',4)},10,{rand:.4});

 // Kiefer schnappt: Bild n = zu. d 1 = nach vorn (a), sonst aus dem Boden
 const schnapp=(x,y,z,a,s,u)=>{const o=.95*(1-u);M_KIEFER.zeig(x,y,z,{a,n:o,s});M_KIEFER.zeig(x,y,z,{a,n:-o,r:PI,s})};
 // Maul im Boden: Ring aus Zaehnen um eine Grube. u 0 bis 1 = offen, v 0 bis 1 = zugeklappt
 function grube(p,g,z,r,u,v,c,h,n){const k=p.age,R=r*(1-v*.62);F.mal(4,p.x,g+1.2,z,r*1.12,u,.95*(1-v*.3),'#140508',c,0);F.mal(6,p.x,g+1.5,z,r*1.02,.55,.8*u,c,h);if(v<.7){const s=r*(.2+.03*sin(k*.3))*u;F.zeig('blase',p.x,g-s*.55,z,O1,X0,s*1.5,s*.7,s*1.5,c);F.zeig('blase',p.x,g-s*.5,z,O1,X0,s*.95,s*.66,s*.95,h)}
  const m=(r*.014+1.1)*Math.min(1,u*1.2)*(1+v*.3);if(m<.02)return;for(let i=0;i<n;i++){const w=i/n*TAU+.1,d=i%2?1:.86;M_ZAHN.zeig(p.x+cos(w)*R*d,g-3*m,z+sin(w)*R*d,{a:w,n:-.5+1.15*v+.06*sin(k*.35+i),s:[m*(i%2?1:1.25),m*(i%2?1.25:1.7),m*(i%2?1:1.25)]})}}
 const proj={
  a_kralle:los((p,f,g,z,e,alt)=>{if(e.skin)return alt();const[c,h]=fa(e),v=F.richt(p),a=Math.atan2(v[2],v[0]),k=p.age,q=(p.o+(p.vx>0?1:0))%2?1:-1,y=F.hoehe(p,g)+17,s=[1,1.04,1.18,1.12,1.36,1.4][(e.s-1)*2+e.w[e.s-1]]*Math.min(1,.55+k*.12),du=p.col===1?1.18:1;F.hier(p,f,p.x,y,z);
   M_HAND.zeig(p.x,y,z,{a,n:.12-.02*k,r:q*(.9-k*.13),s:s*du},e);
   for(let i=0;i<3;i++){const o=(i-1)*7*s,l=16+i%2*5;F.zeig('mond',p.x-v[0]*(5+i*3)-v[2]*o,y+(i-1)*3,z-v[2]*(5+i*3)+v[0]*o,v,[-v[2],.4,v[0]],l*.55,l*.8,l*.6,i===1?h:c)}
   if(!neuB(f))return;E.ball(p.x-v[0]*10,y,z-v[2]*10,E.rn(2.6,4),e.w[e.s-1]===1?'#2a1018':DU,{vy:.1,l:14,d:.86});if(k%2===0)E.spane(p.x,y,z,2,[h,c],1.4,{h:.5});if(e.s===3)E.ball(p.x-v[0]*6,y+E.rn(-5,5),z-v[2]*6,E.rn(2,3.4),c,{l:10})}),
  // Riese: der Schatten steht wie immer als Monster auf (teile), je Form mit seinen Anbauten. Bei jedem Schlag Wucht am Boden, sonst bleibt das Bild frei
  a_riese:los((p,f,g,z,e,alt)=>{if(e.skin)return alt();const[c,h]=fa(e),k=p.age,la=AH.W[14].u.la,auf=F.kl(k/16,0,1)*F.kl((la-k)/16,0,1),ph=(((k-15)%30)+30)%30,r=p.r;if(auf<=0)return;const neu=f.q!==k;f.q=k;
   F.mal(6,p.x,g+1.4,z,r*(1+.015*sin(k*.2)),.7,.6*auf,c,h);if(ph>=12)F.mal(7,p.x,g+1.7,z,r,(ph-12)/18,.5*auf,c,h);alt();if(!neu)return;
   if(ph===0&&k>8){wucht(p.x,g,z,r*(.72+.06*e.s),c,h,.7+.25*e.s);if(e.s===3)E.decke(3,p.x,g+1,z,{r:r*.7,l:40,g:3,c,c2:'#140a18'})}if(k%5===0)E.ball(p.x+E.rn(-r,r)*.7,g+3,z+E.rn(-r,r)*.7,E.rn(3,4.6),'#2b2140',{vy:.7,l:24,d:.92})}),
  // ---- 1A
  a_enstern:los((p,f,g,z,e)=>{const v=F.richt(p),y=F.hoehe(p,g)+18+sin(p.age*.3)*2,s=p.r*.085;F.hier(p,f,p.x,y,z);M_STERN.zeig(p.x,y,z,{a:Math.atan2(v[2],v[0]),r:p.age*.3,s});for(let i=1;i<5;i++)F.zeig('kristall',p.x-v[0]*(i*8),y+i*1.4,z-v[2]*(i*8),[-v[0],.16,-v[2]],O1,s*(6.4-i),s*16,s*(6.4-i),i%2?'#fff0b0':'#7f9aff');if(neuB(f))E.spane(p.x-v[0]*8,y,z-v[2]*8,1,['#ffffff','#7f9aff'],1)}),
  a_ensternfeld:los((p,f,g,z,e)=>{const k=p.age,a=F.kl(Math.min(k/10,(p.n?p.n-k:200-k)/16),0,1),r=p.r;if(a<=0)return;F.mal(5,p.x,g+1.1,z,r,k*.012,1.3*a,'#1a2470','#7f9aff');F.mal(3,p.x,g+1.3,z,r*.9,k*.012,.35*a,'#7f9aff','#fff0b0');for(let i=0;i<13;i++){const w=i*2.399+k*.006,q=r*.92*Math.sqrt((i+.5)/13),t=.6+.4*sin(k*.16+i*2.3);glitz(p.x+cos(w)*q,g+4+(i%4)*4+sin(k*.05+i)*2,z+sin(w)*q,(i%3?2.6:4.4)*t*a,i%3?'#ffffff':'#fff0b0')}}),
  // Stern vom Himmel (1A Riese, 3A Nacht): 22 Bilder, dann Einschlag
  a_ensturz:los((p,f,g,z,e)=>{const k=p.age,r=p.r,c=e.s===3?'#7a62ff':'#7f9aff',h='#fff0b0';F.hier(p,f,p.x,g,z);if(k<22){const u=k/22,d=1-u*u,x=p.x-d*60,y=g+6+d*170,s=r*.045+.5;F.mal(7,p.x,g+1.5,z,r,u,.8,c,h);M_STERN.zeig(x,y,z,{a:.6,r:k*.35,s});for(let i=1;i<5;i++)F.zeig('kristall',x-i*4.4*s,y+i*12*s,z,[-.35,.94,0],X0,s*(9-i*1.4),s*24,s*(9-i*1.4),i%2?h:c);return}
   if(!f.a){f.a=1;wucht(p.x,g,z,r*1.1,c,h);F.streu('kristall',p.x,g+6,z,7,3.4,{s:4,c:[h,'#ffffff',c],l:26,vy:3.4})}const u=(k-22)/14;if(u<1)F.mal(2,p.x,g+1.3,z,r*1.1,1,1-u,c,h)}),
  // ---- 1B, 3B: Kiefer schnappt vorn zu. Bild 7 = zu
  a_enbiss:los((p,f,g,z,e)=>{const k=p.age,r=p.r,gr=r>44,[c,h]=gr?FA['3.1']:FA['1.1'],a=f.w??(f.w=(o=>o&&typeof o.aim==='number'?o.aim:0)(Wv.P[p.o])),s=r*(gr?.044:.054)*(k<4?.5+k*.125:k>10?Math.max(0,1-(k-10)/6):1),u=k<3?-.12:k<7?Math.pow((k-3)/4,2):k<14?1:.8,y=g+r*.42,q=11*s;if(s<=.02)return;schnapp(p.x-cos(a)*q,y,z-sin(a)*q,a,s,u);
   if(k<7){F.zeig('blase',p.x-cos(a)*q*.8,y,z-sin(a)*q*.8,O1,X0,r*.2,r*.24,r*.24,h)}if(k>=7&&!f.a){f.a=1;E.stern(p.x+cos(a)*r*.4,y,z+sin(a)*r*.4,r*1.05,c,9);E.stern(p.x+cos(a)*r*.4,y,z+sin(a)*r*.4,r*.55,'#ffffff',7);E.spane(p.x,y,z,gr?18:10,['#ffffff',h,c],4);E.bogen(1,p.x,g+1.5,z,{w:PI,r0:5,r1:r*1.25,l:13,c,c2:h})}}),
  a_enfrass:los((p,f,g,z,e)=>{const k=p.age,u=F.kl(k/9,0,1),v=k<14?0:k<20?Math.pow((k-14)/6,2):1,w=k>24?Math.max(0,1-(k-24)/9):1,[c,h]=FA['1.1'];if(w<=0)return;grube(p,g-(1-w)*20,z,p.r*w,u,v,c,h,16);if(k>=20&&!f.a){f.a=1;wucht(p.x,g+6,z,p.r*1.05,c,h)}}),
  // ---- 2A
  a_enmond:los((p,f,g,z,e)=>{const v=F.richt(p),y=F.hoehe(p,g)+17,s=p.r*1.25,w=p.age*.75,D=[cos(w),.12,sin(w)],X=[-sin(w),0,cos(w)];F.hier(p,f,p.x,y,z);F.zeig('mond',p.x,y,z,D,X,s*1.25,s*1.25,s*1.5,'#eaf2ff');F.zeig('ring',p.x,y,z,O1,X0,s*1.25,s*.5,s*1.25,'#8fb8ff');for(let i=1;i<4;i++)F.zeig('blase',p.x-v[0]*i*7,y,z-v[2]*i*7,O1,X0,2.8-i*.6,2.8-i*.6,2.8-i*.6,i%2?'#ffffff':'#8fb8ff');if(neuB(f)&&p.age%2)E.spane(p.x,y,z,1,['#ffffff','#8fb8ff'],1.4)}),
  a_enlicht:los((p,f,g,z,e)=>{const k=p.age,r=p.r,B3=EK.B3;if(k<12){const u=k/12;F.mal(7,p.x,g+1.4,z,r,u,.8,'#8fb8ff','#ffffff');F.zeig('mond',p.x,g+96-u*10,z,[0,-1,0],X0,20*u,20*u,24*u,'#ffffff');B3.strahl.zeig(p.x,g,z,{s:[1+u*3,9,1+u*3],c:'#c8dcff'});return}
   const u=(k-12)/26;if(!f.a){f.a=1;E.bogen(2,p.x,g,z,{l:26,w:PI,r0:r*.92,r1:r*.8,h:0,st:90,c:'#8fb8ff'});wucht(p.x,g,z,r,'#8fb8ff','#ffffff')}if(u<1){const b=(1-u)*(1-u);B3.strahl.zeig(p.x,g,z,{s:[r*.11*b+.01,10,r*.11*b+.01],c:'#eaf4ff'});F.zeig('mond',p.x,g+90,z,[0,-1,0],X0,22*(1-u),22*(1-u),26*(1-u),'#ffffff');F.mal(0,p.x,g+1.3,z,r*1.05,1,1-u,'#8fb8ff','#ffffff',k*.03);for(let i=0;i<8;i++){const w=i*.785+k*.05;glitz(p.x+cos(w)*r*.8,g+6+((k*2+i*13)%70),z+sin(w)*r*.8,3*(1-u),i%2?'#ffffff':'#8fb8ff')}}}),
  // Der Mond faellt: 36 Bilder, dann liegt er im Krater
  a_enmondfall:los((p,f,g,z,e)=>{const k=p.age,r=p.r,s=r*.036,c='#8fb8ff',h='#ffffff';if(k<36){const u=k/36,y=g+s*7+(1-u*u)*210;F.mal(7,p.x,g+1.5,z,r,u,1,c,h);M_MOND.zeig(p.x-(1-u*u)*50,y,z,{a:k*.05,n:k*.04,s});if(k>8)for(let i=0;i<7;i++){const w=i*.9+k*.1,q=s*8.4;F.zeig('kristall',p.x-(1-u*u)*50-8+cos(w)*q,y+s*7,z+sin(w)*q,[-.2,1,0],X0,s*5,s*22,s*5,i%2?h:c)}return}
   if(!f.a){f.a=1;wucht(p.x,g,z,r*1.15,c,h,2.4);E.bogen(1,p.x,g+2,z,{w:PI,r0:6,r1:r*1.8,l:24,c:h,c2:c});E.bogen(2,p.x,g,z,{l:26,w:PI,r0:r*.9,r1:r*1.1,h:0,st:54,c});F.streu('fels',p.x,g+8,z,14,4.8,{s:8,c:['#dfe6fa','#a9b6e0'],l:46,vy:4.6,g:.22})}
   const u=(k-36)/34;F.mal(2,p.x,g+1.3,z,r*1.25,1,F.kl(1.4-u*1.4,0,1),c,h);if(u<1)M_MOND.zeig(p.x,g+s*4.4-u*u*s*14,z,{a:1.8,n:1.44,s})}),
  // ---- 2B
  a_enschere:los((p,f,g,z,e)=>{const k=p.age,r=p.r,a=f.w??(f.w=(o=>o&&typeof o.aim==='number'?o.aim:0)(Wv.P[p.o])),s=r*.074*(k>12?Math.max(0,1-(k-12)/6):Math.min(1,.5+k*.12)),w=k<6?.85*(1-Math.pow(k/6,3)):0,x=p.x-cos(a)*r*.95,Z=z-sin(a)*r*.95,y=g+18;if(s<=.02)return;for(const q of S2)M_KLINGE.zeig(x,y+q*.8,Z,{a:a+q*w,r:q>0?H2:-H2,s});if(k===6&&!f.a){f.a=1;E.bogen(0,x,y,Z,{a,w:.5,r0:r*.5,r1:r*1.9,h:0,l:9,c:'#ffffff',c2:'#c23a40'});E.stern(p.x+cos(a)*r*.3,y,z+sin(a)*r*.3,r*.9,'#ffffff',7);E.spane(p.x,y,z,9,['#ffffff','#ffd890','#c23a40'],4);F.streu('blase',p.x,y,z,6,2.4,{s:3.4,c:'#f4eee2',leicht:1,g:.02,l:36})}}),
  // Spielzeugkiste: col 1 = aufgesprungen
  a_enkiste:los((p,f,g,z,e)=>{const k=p.age,auf=p.col===1;if(auf&&f.t===undefined)f.t=k;const t=auf?k-f.t:0,w=t>26?Math.max(.01,1-(t-26)/8):1,a=(p.x*.7+z)%6,fall=k<10?(1-k/10)**2*70:0,ru=!auf&&k>10?sin(k*.9)*.05*((k%40)<14?1:0):0;M_KISTE.zeig(p.x,g+fall,z,{a,n:ru,s:1.12*w});
   const kl=auf?Math.min(1,t/4)*2.3:0;M_DECKEL.zeig(p.x-(auf?cos(a)*7*Math.min(1,t/4):0),g+fall+11.4*w,z-(auf?sin(a)*7*Math.min(1,t/4):0),{a,n:kl,s:1.12*w});F.mal(6,p.x,g+1.2,z,auf?p.r:14+sin(k*.12)*1.5,.7,auf?.8*w:.45,'#c23a40','#f4dcc0');
   if(auf){const h=t<6?1.5*sin(Math.min(1,t/6)*H2):1+.4*sin((t-6)*.7)*Math.exp(-(t-6)*.12);M_TEUFEL.zeig(p.x,g+6,z,{a:a+t*.24,n:.2*sin(t*.6),s:[1.35*w,1.35*h*w+.01,1.35*w]});if(!f.a){f.a=1;wucht(p.x,g+8,z,p.r,'#c23a40','#f4dcc0');F.streu('blase',p.x,g+14,z,9,3,{s:3.6,c:['#f4eee2','#c23a40','#e6b142'],leicht:1,g:.03,l:44,vy:3})}}else if(k===10&&neuB(f))FX3.staub(p.x,g,z,3,E.ERDE(),.9)}),
  // ---- 3A
  a_enschwinge:los((p,f,g,z,e)=>{const v=F.richt(p),k=p.age,y=F.hoehe(p,g)+16,s=p.r*1.35*Math.min(1,.5+k*.12),X=[-v[2],.1*sin(k*.4),v[0]];F.hier(p,f,p.x,y,z);F.zeig('mond',p.x,y,z,v,X,s,s*.95,s*1.5,'#d4c8ff');F.zeig('mond',p.x-v[0]*6,y,z-v[2]*6,v,X,s*1.12,s*1.04,s*1.2,'#7a62ff');F.zeig('mond',p.x-v[0]*13,y,z-v[2]*13,v,X,s*.8,s*.8,s,'#3a2f9a');for(let i=0;i<3;i++){const o=(i-1)*s*.7;glitz(p.x-v[0]*(9+Math.abs(i-1)*7)-v[2]*o,y,z-v[2]*(9+Math.abs(i-1)*7)+v[0]*o,2.8,'#ffffff')}if(neuB(f))E.spane(p.x-v[0]*8,y,z-v[2]*8,2,['#ffffff','#7a62ff'],1.8,{a:Math.atan2(-v[2],-v[0]),w:.6})}),
  a_ennacht:los((p,f,g,z,e)=>{const k=p.age,a=F.kl(Math.min(k/14,(210-k)/16),0,1),r=p.r;if(a<=0)return;F.mal(5,p.x,g+1,z,r,k*.008,2.2*a,'#0c1038','#7a62ff');F.mal(0,p.x,g+1.3,z,r*.72,a,.55*a,'#7a62ff','#dfe8ff',-k*.008);F.mal(3,p.x,g+1.5,z,r*.96,k*.01,.3*a,'#3a2f9a','#dfe8ff');for(let i=0;i<16;i++){const w=i*2.399+k*.005,q=r*.94*Math.sqrt((i+.5)/16);glitz(p.x+cos(w)*q,g+5+(i%5)*5+2*sin(k*.06+i),z+sin(w)*q,(i%4?2.4:4.6)*(.6+.4*sin(k*.14+i*1.9))*a,i%4?'#ffffff':'#a884ff')}for(let i=0;i<4;i++){const w=k*.02+i*H2;F.zeig('mond',p.x+cos(w)*r,g+12,z+sin(w)*r,[cos(w),.3,sin(w)],[-sin(w),0,cos(w)],11*a,11*a,13*a,'#dfe8ff')}}),
  // Sonnenfinsternis: schwarze Sonne mit Strahlenkranz ueber dem Feld
  a_enfinster:los((p,f,g,z,e)=>{const k=p.age,a=F.kl(Math.min(k/20,(352-k)/20),0,1),x=p.x+34,y=g+84+(1-a)*60,Z=z-92,s=15*a;if(a<=0)return;F.mal(5,p.x,g+.9,z,p.r*1.1,k*.006,.8*a,'#0a0c26','#7a62ff');F.zeig('kugel',x,y,Z,O1,X0,s,s,s,'#0a0a1e');F.zeig('ring',x,y,Z+2,[0,.45,.9],X0,s*1.18,s*2.6,s*1.18,'#ffffff');F.zeig('ring',x,y,Z+1,[0,.45,.9],X0,s*1.36,s*2,s*1.36,'#a884ff');for(let i=0;i<14;i++){const w=i/14*TAU+k*.008,l=s*(i%2?.9:1.7)*(1+.14*sin(k*.2+i*2)),D=[cos(w),sin(w)*.9,-sin(w)*.44];F.zeig('kristall',x+D[0]*s*1.45,y+D[1]*s*1.45,Z+D[2]*s*1.45,D,[0,.45,.9],s*.62,l,s*.5,i%2?'#a884ff':'#ffffff')}}),
  // Strahlenkranz am Boden
  a_enkranz:los((p,f,g,z,e)=>{const k=p.age,u=Math.min(1,k/12),w=1-Math.min(1,k/28),r=p.r;if(w<=0)return;if(!f.a){f.a=1;E.bogen(1,p.x,g+2,z,{w:PI,r0:6,r1:r*1.15,l:20,c:'#dfe8ff',c2:'#7a62ff'});E.bogen(1,p.x,g+2.4,z,{w:PI,r0:6,r1:r*.8,l:14,c:'#7a62ff',c2:'#ffffff'});if(r>110){wucht(p.x,g,z,r*.8,'#7a62ff','#ffffff',2.4);E.bogen(2,p.x,g,z,{l:30,w:PI,r0:r*.4,r1:r*.5,h:0,st:90,c:'#a884ff'})}}for(let i=0;i<14;i++){const a=i/14*TAU+.2,l=r*(i%2?.62:.95)*u;F.zeig('kristall',p.x+cos(a)*l*.42,g+5,z+sin(a)*l*.42,[cos(a),.05,sin(a)],O1,r*.13*w,l*.86,r*.1*w,i%2?'#a884ff':'#ffffff')}}),
  // ---- 3B
  a_enschlund:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['3.1'],u=F.kl((k-6)/14,0,1),v=k<30?0:k<36?Math.pow((k-30)/6,2):1,w=k>40?Math.max(0,1-(k-40)/10):1;if(k<6){F.mal(2,p.x,g+1.3,z,p.r,k/6,1,c,h);return}if(w<=0)return;if(neuB(f)&&k<30&&k%2===0){const a=E.rn(0,TAU);E.brocken(p.x+cos(a)*p.r,g+3,z+sin(a)*p.r,1,E.STEIN(),1.8);E.ball(p.x+cos(a)*p.r,g+2,z+sin(a)*p.r,4,E.ERDE(),{vy:.6,l:18})}grube(p,g+(k>=30?16*Math.max(0,1-(k-30)/14):0)-(1-w)*30,z,p.r*w,u,v,c,h,18);if(k>=36&&!f.a){f.a=1;wucht(p.x,g+10,z,p.r*1.15,c,h,2);F.streu('kristall',p.x,g+10,z,10,4,{s:5,c:[h,c],l:30,vy:4})}}),
  a_enabgrund:los((p,f,g,z,e)=>{const k=p.age,[c,h]=FA['3.1'],u=F.kl((k-2)/20,0,1),v=k<48?0:k<56?Math.pow((k-48)/8,2):1,w=k>60?Math.max(0,1-(k-60)/12):1,r=p.r;if(w<=0)return;grube(p,g-(1-w)*40,z,r*w,u,v,c,h,26);if(k<48){F.mal(3,p.x,g+1.6,z,r*.9,k*.05,.8*u,c,h);for(let i=0;i<8;i++){const a=i*.785+k*.07,q=r*(1-((k*.03+i*.29)%1));F.zeig('kristall',p.x+cos(a)*q,g+6+(1-q/r)*3,z+sin(a)*q,[-cos(a),-.2,-sin(a)],O1,5,16,5,i%2?h:c)}if(neuB(f)&&k%2===0){const a=E.rn(0,TAU);E.brocken(p.x+cos(a)*r,g+3,z+sin(a)*r,1,E.STEIN(),1.6)}}
   if(k>=56&&!f.a){f.a=1;wucht(p.x,g+12,z,r*1.05,c,h,2.6);E.bogen(1,p.x,g+2.4,z,{w:PI,r0:r*.3,r1:r*1.5,l:26,c:h,c2:c});E.bogen(2,p.x,g,z,{l:28,w:PI,r0:r*.36,r1:r*.5,h:0,st:100,c})}})};
 const ende={
  a_kralle:los((q,e,alt)=>{if(e.skin)return alt();const[c,h]=fa(e),r=16+e.s*5;E.stern(q.x,q.y,q.z,r,c,8);E.spane(q.x,q.y,q.z,5+e.s*2,['#ffffff',h,c],3)}),
  a_enstern:los(q=>{E.stern(q.x,q.y,q.z,17,'#fff0b0',8);E.spane(q.x,q.y,q.z,5,['#ffffff','#7f9aff'],2.6)}),
  a_enmond:los(q=>E.spane(q.x,q.y,q.z,5,['#ffffff','#8fb8ff'],2)),
  a_enschwinge:los(q=>{E.stern(q.x,q.y,q.z,24,'#a884ff',8);E.spane(q.x,q.y,q.z,7,['#ffffff','#7a62ff'],3)})};
 // An der Figur
 const fx=los((p,s,S,art,o,e,alt)=>{alt();if(e.skin)return;const g=o.y,t=F.uhr(),[c,h]=fa(e),vx=cos(o.a),vz=sin(o.a),rn=E.rn,H=S.nellH||[],m=p.mv,holt=(art==='light'||art==='special'||art==='ult')&&m&&p.at<m.s;
  if(e.f[2]==='0'){if(t%(14-e.s*3)===0){const w=e.s===3?7:11;E.spane(o.x-vx*14+rn(-w,w),g+rn(14,44),o.z-vz*14+rn(-w,w),1,['#ffffff',h],e.s===3?.4:.7,{h:1.2})}if(e.s===3){F.mal(5,o.x-vx*8,g+1,o.z-vz*8,16+sin(t*.06),t*.01,.6,'#141a48',c);if(S.nellT)for(const q of S.nellT)if(art==='light')E.spane(q[0],q[1],q[2],1,['#ffffff',c],.8);else if(t%12===0)E.spane(q[0]+(o.x-q[0])*.35,q[1]+2,q[2]+(o.z-q[2])*.35,1,['#ffffff',c],.25)}}
  else{if(t%(11-e.s*2)===0)E.ball(o.x-vx*14+rn(-13,13),g+rn(3,8),o.z-vz*14+rn(-13,13),rn(2.2,3.6),'#2b2140',{vy:.35,l:24,d:.9});if(S.nellM&&t%(e.s===3?6:16)===0)E.spane(S.nellM[0],S.nellM[1],S.nellM[2],1,[c,h],1,{h:.9});if(S.nellAb>.05&&S.nellAb<.95&&t%2===0){E.brocken(o.x-vx*14+rn(-18,18),g+3,o.z-vz*14+rn(-18,18),1,E.STEIN(),1.6);E.ball(o.x-vx*14+rn(-18,18),g+4,o.z-vz*14+rn(-18,18),4,'#2b2140',{vy:.5,l:18})}}
  if(holt)for(const q of H)E.spane(q[0],q[1],q[2],1,[c,h],1)
 });
 // Schattenriese: dieselben Teile stehend. Leib auf -7.4, der Arm haengt von der Schulter. Kiefer offen, Schwingen gehoben, zusaetzliche Arme ausgebreitet
 const st2=(a,t,q,f)=>{const[e,w]=ik(a,t,LA[0]*.7,LA[1]*.7,[-.4,-.2,.9*q]);for(const[A,C,g]of[[a,e,ober],[e,w,unter]]){const Y=nrm(sub(C,A)),X=quer([-.4,-.2,.9*q],Y);orte(A,gross([X,Y,crs(X,Y)],.7),()=>g(0,f,q,1))}};
 const teile=(s,w)=>{const f=s+'.'+w;return{monster(){farben();orte([0,0,0],EIN,()=>{leib(0,f,1);orte(KOPF,EIN,()=>kopf(0,f,1));if(w)orte([.3,-MA[s].k*.6,0],EIN,()=>kiefer(0,s));
   if(f==='3.0')for(const q of S2){const g=(a,y,h)=>{const Y=nrm(y),X=quer(h,Y);orte(a,gross([X,Y,crs(X,Y)],.56),()=>0);return[X,Y,crs(X,Y)]},y1=nrm([-.42,.6,q*.8]),h=[-.4,-1,q*.15],s0=[-12,22,q*5.6],s1=add(s0,mul(y1,17*.56));orte(s0,gross(g(s0,y1,h),.56),()=>schwinge(0,null,1));orte(s1,gross(g(s1,[-.4,.1,q*.9],h),.56),()=>schwinge(null,0,1))}
   if(f==='3.1')for(const q of S2){st2([-3,18,q*10],[5,26,q*20],q,f);st2([-3,10,q*10.6],[7,1,q*18],q,f)}})},
  arm(){farben();orte([0,0,0],UM,()=>{ober(0,f);orte([0,LA[0],0],rot(0,-.16,0),()=>{unter(0,f);if(f==='2.1')orte([0,11.4,0],rot(0,-.36,0),()=>orte([0,-11.4,0],EIN,()=>klingeS(0,-1)))})})}}};
 return{bau(C,q,s,w){return bauen(s+'.'+w)(q)},mass,zusatz,bew,proj,ende,fx,teile,k:[1,1.02,1.04],proj2d:{a_enstern:'#fff0b0',a_ensturz:'#fff0b0',a_enbiss:'#d01c44',a_enmond:'#eaf2ff',a_enmondfall:'#8fb8ff',a_enschere:'#c23a40',a_enkiste:'#c23a40',a_enschwinge:'#7a62ff',a_enschlund:'#e8303a',a_enabgrund:'#e8303a'}}
})());
