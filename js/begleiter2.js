// Fallen Thrones - SURVIVAL: ZWEITE FORMEN der Kumpane (BEGLEITER zum zweiten Mal gekauft). Hier Baukasten und Gerueste, die 17 Figuren und ihre Attacken stehen in begleiter_figuren2.js. Nur Bild, nie Spielregel
// =====================================================================================
// a.kind = kp + Heldennummer + b (kp0b Glutritter bis kp16b Kronjaeger). DRITTE FORM: kp + Heldennummer + c, Figuren in begleiter_figuren3.js, gleicher Baukasten (melde mit fuenftem Wert). Gezeichnet wie die kleinen Kumpane ueber H3D.ally (begleiter3d.js). Regeln und Zeiten der Spezialattacken: survival_waren.js (WAREN.SPEZ).
// BAUTEILE: dieselbe Sprache wie die Bauplaene der freigegebenen Bilder (ku Ellipsoid, ro Rohr, la Drehkoerper, ka Kasten, pl Platte ...). Raum der Bauplaene: Blick +z, oben +y, rechte Seite -x, etwa 100 hoch.
//   Gebaut wird in Ruhehaltung. kn(Knochen) legt fest, wer das Teil traegt: der Ort wird dann in den Raum dieses Knochens umgerechnet. M.gr = Groesse im Spiel. M.q = Feinheit (Ecken je Rohr), haelt die Dreiecke klein.
// GERUESTE: eine Funktion je Koerperbau rechnet alle Knochen aus Schluesselwerten q (0 = Ruhe). Dieselbe Funktion liefert die Ruhehaltung zum Bauen, darum passt beides immer zusammen.
//   Beide:  x y z Koerper, X h ganze Figur (vor, hoch), g n s drehen beugen kippen, k kg ks Kopf nicken drehen kippen, kv Kopf vor, m Maul, sp Drehung um sich selbst, ro Rolle seitlich, kp Rolle nach vorn, kl schrumpfen, p q1 q2 frei fuer Zusatzteile.
//   VIER:   a aufbaeumen, fz Beine am Koerper, vr vl hr hl Fuesse [vor, hoch, seit].   ZWEI: cg cn cs Brust, R L Haende, W E Waffe rechts und links [drehen, kippen, rollen], A B Fuesse.
//   M.zu = eigene Knochen: [Knochen, Eltern, Drehpunkt, (q,o)=>Drehung]. M.light und M.special = Spuren [Bild, Werte, Kurve] wie bei den Helden (spur in helden3d_neu.js)
// =====================================================================================
const BEGL2=(()=>{
 if(typeof BEGL3==='undefined'||!BEGL3)return null;
 const W=BEGL3.W,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,Q,add,sub,mul,nrm,quer,crs,dot,len,ap,mm,rot,klemm,ik,D,BEW,FIG,mix:mi1,auf:weg,ab,weich}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,{glatt}=BEGL3,MB={};
 const EINS=[[1,0,0],[0,1,0],[0,0,1]],inv=(R,v)=>[dot(R[0],v),dot(R[1],v),dot(R[2],v)],um=p=>[p[2],p[1],-p[0]];   // um: Bauplan -> Figuren-Raum

 // ---------------------------------------------------------- BAUTEILE
 let RB=null,FK=null,ST=[],zahl=1,saat=1,f0=1;const rnd=()=>(saat=(saat*16807)%2147483647)/2147483647;
 const hex=c=>{const v=parseInt(c.slice(1),16);return[v>>16&255,v>>8&255,v&255]},mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')},dk=(c,t=.35)=>mix(c,'#0a0a18',t),hl=(c,t=.3)=>mix(c,'#fff4dc',t);
 const GLANZ={},metall=(g,...L)=>{for(const c of L)GLANZ[c]=g};      // Farben, die wie Metall glaenzen
 let UK=null;const kn=b=>{if(UK&&UK[b]!==undefined)b=UK[b];const F=RB[b];if(!F)throw Error('Knochen '+b+' fehlt im Geruest');W.K=b;FK=F};
 const knum=(m,f)=>{const v=UK;UK=m;f();UK=v};   // knum: ein Bauteil auf andere Knochen setzen (zweiter Kopf), m = {alt: neu}
 const mat=()=>ST[ST.length-1],tf=p=>{const m=mat();return add(m.o,ap(m.R,p))};
 const euler=r=>{const[a,b,c]=r,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);return mm(mm([[cb,0,-sb],[0,1,0],[sb,0,cb]],[[1,0,0],[0,ca,sa],[0,-sa,ca]]),[[cc,sc,0],[-sc,cc,0],[0,0,1]])};
 const g=(p,r,s,f)=>{const m=mat(),S=Array.isArray(s)?s:[s||1,s||1,s||1];let R=r?euler(r):EINS;R=R.map((v,i)=>mul(v,S[i]));ST.push({o:add(m.o,ap(m.R,p)),R:mm(m.R,R),s:m.s*Math.max(...S.map(Math.abs))});f();ST.pop()};
 const mir=f=>{f(-1);f(1)},lerp=(a,b,t)=>add(a,mul(sub(b,a),t));
 let KC=null,KV=null;const farbe=(k,l)=>{if(KC!==k+(l||0)){KC=k+(l||0);KV=l?Q.col(Q.hot(k,1.15+.25*l)):Q.col(k)}return KV};
 const ort=p=>inv(FK.R,sub(um(p),FK.o));
 const tri=(a,b,c,k,I,l)=>{const n=crs(sub(b,a),sub(c,a));if(dot(n,n)<1e-6)return;const K=farbe(k,l),f=l?1:1+(rnd()-.5)*.06,C=l?K:mul(K,f);W.GL=l?2:GLANZ[k]||0;W.dr(ort(a),ort(b),ort(c),C,C,C,ort(I))};
 const neu=()=>W.neuesTeil(),N=(n,min=4)=>Math.max(min,Math.round(n*zahl)),klein=r=>r*mat().s<f0;
 // Ellipsoid (Rueckgabe fuer auf/fleck/strich, auch wenn es zu klein zum Zeichnen ist)
 const ku=(p,R,c,o={})=>{if(typeof R==='number')R=[R,R,R];const E={p,R,r:o.r};if(o.nur||klein(Math.max(...R)))return E;g(p,o.r,1,()=>{neu();const n=N(o.n||9,5),m=N(o.m||6,3),u=o.u??-1,h=o.o??1,A=[],a0=Math.asin(u),a1=Math.asin(h);for(let j=0;j<=m;j++){const e=a0+(a1-a0)*j/m,L=[];for(let i=0;i<n;i++){const t=(i+(j%2)*.5)/n*TAU;L.push(tf([cos(e)*cos(t)*R[0],sin(e)*R[1],cos(e)*sin(t)*R[2]]))}A.push(L)}
  const I=tf([0,(u+h)/2*R[1]*.6,0]);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=A[j][i],b=A[j][(i+1)%n],d=A[j+1][i],e=A[j+1][(i+1)%n];if(j%2){tri(a,b,e,c,I,o.l);tri(a,e,d,c,I,o.l)}else{tri(a,b,d,c,I,o.l);tri(b,e,d,c,I,o.l)}}
  for(const[L,y,z]of[[A[0],u,-1],[A[m],h,1]]){if(Math.abs(y)>.98||!o.ci&&o.deckel!==1)continue;const M=tf([0,y*R[1],0]);neu();for(let i=0;i<n;i++)tri(M,L[i],L[(i+1)%n],o.ci||c,I,o.l)}});return E};
 const auf=(E,w,h,d=0)=>{const e=Math.asin(klemm(h,-.99,.99)),v=[cos(e)*sin(w)*(E.R[0]+d),sin(e)*(E.R[1]+d),cos(e)*cos(w)*(E.R[2]+d)];return add(E.p,E.r?ap(euler(E.r),v):v)};
 const fleck=(E,P,d,c,l)=>{neu();const q=P.map(p=>tf(auf(E,p[0],p[1],d))),I=tf(E.p),m=P.reduce((a,b)=>[a[0]+b[0]/P.length,a[1]+b[1]/P.length],[0,0]),M=tf(auf(E,m[0],m[1],d*1.1));for(let i=0;i<q.length;i++)tri(M,q[i],q[(i+1)%q.length],c,I,l)};
 const strich=(E,P,r,c,l)=>{if(klein(r*1.6))return;ro(P.map(p=>auf(E,p[0],p[1],r*.4)),P.map((_,i)=>i===0||i===P.length-1?r*.35:r),c,{n:4,g:1,l,offen:1})};
 const spl=(P,n)=>{if(n<2||P.length<3)return P;const q=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n;q.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}}q.push(P[P.length-1]);return q};
 // Rohr durch Punkte. o: n Ecken, g Zwischenstufen, f [breit, flach], ref Richtung der ersten Achse, offen = ohne Deckel
 const ro=(P,R,c,o={})=>{if(klein(Math.max(...R)*1.5))return;neu();const G=o.g||2,q=spl(P,zahl<.6?1:Math.min(G,2)),M=q.length-1,n=o.n&&o.n<6&&zahl<.6?3:o.n&&o.n<5?4:N(o.n||7),f=o.f||[1,1];let X=null;const A=q.map((p,i)=>{const d=nrm(sub(q[Math.min(M,i+1)],q[Math.max(0,i-1)]));let x=X||o.ref||(Math.abs(d[1])>.9?[1,0,0]:[0,1,0]);x=nrm(sub(x,mul(d,dot(x,d))));if(!X&&!o.ref)x=nrm(crs(d,x));X=x;const y=crs(d,x),u=i/M*(R.length-1),j=Math.min(R.length-2,u|0),r=Math.max(.02,R[j]+(R[j+1]-R[j])*(u-j));return{r,m:tf(p),L:Array.from({length:n},(_,k)=>{const t=(k+.5)/n*TAU;return tf(add(p,add(mul(x,cos(t)*r*f[0]),mul(y,sin(t)*r*f[1]))))})}});
  for(let i=0;i<M;i++)for(let k=0;k<n;k++){const a=A[i].L[k],b=A[i].L[(k+1)%n],d=A[i+1].L[k],e=A[i+1].L[(k+1)%n],I=mul(add(A[i].m,A[i+1].m),.5);tri(a,b,e,c,I,o.l);tri(a,e,d,c,I,o.l)}
  if(!o.offen)for(const[i,j]of[[0,1],[M,M-1]])if(A[i].r>.5){const I=A[j].m;neu();for(let k=0;k<n;k++)tri(A[i].m,A[i].L[k],A[i].L[(k+1)%n],c,I,o.l)}};
 const dorn=(a,b,r,c,o)=>ro([a,b],[r,.05],c,{n:5,g:1,offen:1,...o});
 // Kasten, bei kleinen Teilen und NIEDRIG ohne Fase
 const ka=(p,s,c,o={})=>{if(klein(Math.max(...s)*.42))return;g(p,o.r,1,()=>{neu();const[w,h,d]=s.map(v=>v/2),[tx,tz]=o.t||[1,1],pt=(x,y,z)=>tf([x*(y>0?tx:1),y,z*(y>0?tz:1)]),I=tf([0,0,0]);
  const k=Math.min(w,h,d)*(o.k??.28),fa=zahl>.75&&Math.min(w,h,d)*mat().s>2.4,R=(fa?[[-h,k],[-h+k,0],[h-k,0],[h,k]]:[[-h,0],[h,0]]).map(([y,e])=>(fa?[[-w+k,-d+e],[w-k,-d+e],[w-e,-d+k],[w-e,d-k],[w-k,d-e],[-w+k,d-e],[-w+e,d-k],[-w+e,-d+k]]:[[-w,-d],[w,-d],[w,d],[-w,d]]).map(([x,z])=>pt(x,y,z))),n=R[0].length;
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=R[j][i],b=R[j][(i+1)%n],e=R[j+1][i],f=R[j+1][(i+1)%n];tri(a,b,f,c,I,o.l);tri(a,f,e,c,I,o.l)}for(const L of[R[0],R[R.length-1]])for(let i=1;i<n-1;i++)tri(L[0],L[i],L[i+1],c,I,o.l)})};
 // Drehkoerper [[y, r, rz?]], a0/a1 Ausschnitt, cs Farbe je Feld
 const la=(P,c,o={})=>{if(klein(Math.max(...P.map(q=>q[1]))))return;g(o.p||[0,0,0],o.r,1,()=>{neu();const n=N(o.n||10,5),a0=o.a0??0,a1=o.a1??TAU,zu=a1-a0>6.28,pt=(j,i)=>{const t=a0+(a1-a0)*i/n;return tf([sin(t)*P[j][1],P[j][0],cos(t)*(P[j][2]??P[j][1])])};
  for(let j=0;j<P.length-1;j++){const I=tf([0,(P[j][0]+P[j+1][0])/2,0]);for(let i=0;i<n;i++){const a=pt(j,i),b=pt(j,i+1),d=pt(j+1,i),e=pt(j+1,i+1),C=o.cs?o.cs(j,i):c;tri(a,b,e,C,I,o.l);tri(a,e,d,C,I,o.l)}}
  if(zu&&!o.offen)for(const a of[0,P.length-1]){if(P[a][1]<.8)continue;const m=tf([0,P[a][0],0]),I=tf([0,(P[0][0]+P[P.length-1][0])/2,0]);neu();for(let i=0;i<n;i++)tri(m,pt(a,i),pt(a,i+1),o.ci||c,I,o.l)}})};
 // Platte mit Grat: Umriss in xy, th Dicke in der Mitte, e am Rand
 const pl=(P,th,c,o={})=>g(o.p||[0,0,0],o.r,o.s||1,()=>{neu();const m=o.m||P.reduce((a,b)=>[a[0]+b[0]/P.length,a[1]+b[1]/P.length],[0,0]),e=o.e??.15,I=tf([m[0],m[1],0]);for(const s of o.vorn?[1]:[-1,1])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];tri(tf([m[0],m[1],s*th]),tf([a[0],a[1],s*e]),tf([b[0],b[1],s*e]),o.c2&&i%2?o.c2:c,I,o.l)}if(e>.6)for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];tri(tf([...a,-e]),tf([...b,-e]),tf([...b,e]),c,I,o.l);tri(tf([...a,-e]),tf([...b,e]),tf([...a,e]),c,I,o.l)}});
 const klinge=(L,b,c,o={})=>g(o.p||[0,0,0],o.r,1,()=>{neu();const n=zahl<.6?2:o.N||3,cs=o.cs||hl(c,.5),kr=o.kr||0,sp=o.sp||.8,X=t=>kr*t*t,B=t=>b*(t>sp?(1-t)/(1-sp):1),T=[...Array.from({length:n},(_,i)=>i/n*sp),sp,1];GLANZ[cs]=.8;for(let i=0;i<T.length-1;i++){const t=T[i],u=T[i+1],th=o.th||b*.3;for(const s of[-1,1])for(const e of[-1,1]){const a=[X(t),t*L,s*th],d=[X(u),u*L,u>.99?0:s*th],p=[X(t)+e*B(t),t*L,0],q=[X(u)+e*B(u),u*L,0],I=tf([X(t)*.5+X(u)*.5,(t+u)/2*L,0]);tri(tf(a),tf(p),tf(q),e>0?cs:c,I,o.l);tri(tf(a),tf(q),tf(d),e>0?cs:c,I,o.l)}}});
 const ring=(p,R,r,c,o={})=>{if(klein(r*1.4))return;g(p,o.r,1,()=>{neu();const n=N(o.n||12,6),m=zahl<.6?3:4,q=Array.isArray(R)?R:[R,R],a0=o.a0||0,a1=o.a1||TAU,pt=(i,j)=>{const t=a0+(a1-a0)*i/n,u=(j+.5)/m*TAU;return[cos(t)*(q[0]+cos(u)*r),sin(t)*(q[1]+cos(u)*r),sin(u)*r*(o.b||1)]};for(let i=0;i<n;i++){const t=a0+(a1-a0)*(i+.5)/n,I=tf([cos(t)*q[0],sin(t)*q[1],0]);for(let j=0;j<m;j++){const a=tf(pt(i,j)),b=tf(pt(i+1,j)),d=tf(pt(i,j+1)),e=tf(pt(i+1,j+1));tri(a,b,e,c,I,o.l);tri(a,e,d,c,I,o.l)}}})};
 const kristall=(a,b,r,c,o={})=>ro([a,add(a,mul(sub(b,a),.62)),b],[r*.75,r,.05],c,{n:4,g:1,offen:1,...o});
 const flamme=(p,h,b,c='#ff7a1a',i='#ffe07a',r=0)=>g(p,[0,0,r],1,()=>{ro([[0,0,0],[b*.25,h*.45,0],[-b*.15,h,0]],[b*.65,b*.85,.05],c,{n:5,g:2,l:1,offen:1});ro([[0,0,b*.5],[b*.15,h*.3,b*.55],[-b*.05,h*.62,b*.25]],[b*.35,b*.42,.05],i,{n:4,g:1,l:1.1,offen:1})});
 const auge=(E,s,o)=>{const{w,h,b=.2,hh=.13,k=.09,c}=o,P=(u,v)=>[s*(w+u*b),h+v*hh+u*k];fleck(E,[P(-1.3,-.6),P(-1.1,.8),P(0,1.5),P(1.4,1.5),P(1.5,-.4),P(.2,-1.4)],.5,o.sch||'#120c14');fleck(E,[P(-.95,-.25),P(-.2,.6),P(1.05,.85),P(.9,-.2),P(0,-.75)],1.1,c,1);
  if(o.br){const d=(o.bd||1.6)*.72;ro([auf(E,s*(w-b*1.6),h+hh*1.5-k*1.6,d),auf(E,s*w,h+hh*2.3,d*1.3),auf(E,s*(w+b*1.8),h+hh*2.3+k*1.6,d*.7)],[d,d*1.25,d*.6],o.br,{n:4,g:1})}};
 const narbe=(E,P,r=.7,c='#d8907a')=>strich(E,P,r,c),niet=(L,r=.9,c='#d8dce4')=>{if(!klein(r*1.2))for(const p of L)ku(p,r,c,{n:5,m:3})},glut=()=>{},pfeil=()=>{};   // glut: weicher Schein nur im Bild, im Spiel macht das die Leuchtfarbe
 const kette=(P,r=1.7,c='#7a828c')=>{const q=spl(P,6),L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+len(sub(q[i],q[i-1])));const n=Math.max(1,Math.round(L[L.length-1]/(r*(zahl<.6?4.4:3))));for(let j=0;j<n;j++){const s=(j+.5)/n*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<s)i++;const p=lerp(q[i-1],q[i],(s-L[i-1])/(L[i]-L[i-1]||1)),d=nrm(sub(q[i],q[i-1]));ro([sub(p,mul(d,r*1.5)),p,add(p,mul(d,r*1.5))],[r*.55,r*1.1,r*.55],c,{n:4,g:1,f:j%2?[1,.45]:[.45,1],offen:1})}};
 const tatze=(p,r,c,o={})=>g(p,o.r||[0,0,0],1,()=>{ku([0,r*.62,r*.45],[r*1.05,r*.74,r*1.5],c,{n:8,m:4,u:-.85,deckel:0});for(const u of o.z||[-1,0,1])if(o.kc!==0)dorn([u*r*.62,r*.5,r*1.5],[u*r*.8,r*.02,r*(1.7+.75*(o.kl||1))],r*.34,o.kc||'#e8dcc0',{n:4})});
 const huf=(p,r,c)=>g(p,null,1,()=>ro([[0,r*1.3,-r*.1],[0,0,r*.15]],[r*.8,r*1.15],c,{n:7,g:1}));
 const reif=(a,b,t,r,c,h=2,o={})=>{const d=nrm(sub(b,a)),m=lerp(a,b,t);ro([sub(m,mul(d,h/2)),add(m,mul(d,h/2))],[r,r],c,{n:8,g:1,...o})},verband=(a,b,t,r,n=3,c='#d8ccb0')=>reif(a,b,t,r,c,n*2.6);
 const faust=(p,r,c,o={})=>g(p,o.r||[0,0,0],1,()=>{ka([0,0,0],[r*1.9,r*1.7,r*1.8],c,{k:.5});ka([0,-r*.1,r*.95],[r*1.8,r*1.25,r*.7],o.c2||dk(c,.12),{k:.5})});
 const lappen=(a,b,L,c,o={})=>{const n=L.length;for(let i=0;i<n;i++){const p=lerp(a,b,i/n),q=lerp(a,b,(i+1)/n),x=nrm(sub(b,a)),v=o.n||[0,0,0],m=lerp(p,q,.5),C=i%2?c:mix(c,'#1a0a10',.18),d=-L[i],t=add(m,[v[0]*1.1,d*1.12,v[2]*1.1]),u=add(lerp(p,q,.08),[v[0],d,v[2]]),w=add(lerp(p,q,.86),[v[0],d*.82,v[2]]),h=nrm(crs(x,[0,1,0]));neu();const Z=[p,q,w,t,u].map(tf),I=tf(add(m,mul(h,h[2]*v[2]+h[0]*v[0]>0?-9:9)));for(let j=1;j<4;j++)tri(Z[0],Z[j],Z[j+1],C,I)}};
 const kris=(L,b,c='#aab4c8',o={})=>g(o.p||[0,0,0],o.r,1,()=>{const P=[],R=[];for(let i=0;i<=5;i++){const t=i/5;P.push([(i%2?1:-1)*b*.42*(1-t*.6),L*t,0]);R.push(b*(1-t*.55)*(i===5?.03:1))}ro(P,R,c,{n:4,g:1,f:[1,.34],ref:[1,0,0],offen:1});ka([0,-.5,0],[b*3,b,b*1.4],o.go||'#d09a2c')});
 const blitz=(P,r=1,c='#9ff0ff')=>ro(P,P.map((_,i)=>i===0||i===P.length-1?r*.3:r),c,{n:4,g:1,l:1.15,offen:1}),zottel=(L,r,c,c2)=>L.forEach(([a,b],i)=>ro([a,lerp(a,b,.45),b],[r*.8,r,.05],i%2&&c2?c2:c,{n:4,g:1,offen:1}));
 const prisma=(a,b,c)=>{neu();const A=a.map(tf),I=tf([0,1,2].map(i=>(a[0][i]+a[1][i]+a[2][i])/3-(a[0][i]-b[0][i])*4));tri(A[0],A[1],A[2],c,I)};

 // ---------------------------------------------------------- GERUEST VIER. Masse wie im Bauplan: cy/hy Hoehe Brust/Huefte, l halbe Laenge, b/h Radien, bx Beinabstand, r Beindicken, pf Pfote, hals = Ansatz des Kopfs [y, z]
 // o: w 0 = Ruhehaltung zum Bauen, L Lauf, ph Schritt, gal Galopp, ko Umfallen, tk Zeit
 const welt=(M,q,o,set)=>{const m=[M.mx||0,M.my,0],gr=1-klemm(q.kl,0,.98),dreht=q.sp||q.ro||q.kp||o.ko||q.kl>0;let R=EINS;if(q.sp)R=mm(R,rot(q.sp,0,0));if(q.kp)R=mm(R,rot(0,q.kp,0));if(q.ro)R=mm(R,rot(0,0,q.ro));if(o.ko)R=mm(M.zwei?rot(0,-1.4*o.ko,0):rot(0,0,1.3*o.ko),R);const sy=o.ko?-(M.my-(M.dick||M.my*.42))*o.ko:0;
  return(i,F,O)=>{let P=O,G=F;if(dreht){P=add(add(m,ap(R,mul(sub(O,m),gr))),[0,sy,0]);G=mm(R,F);if(gr<1)G=G.map(v=>mul(v,gr))}P=[P[0]+q.X,P[1]+q.h,P[2]];set(i,G,P)}};
 const seg=(se,i,A,E)=>{const Y=nrm(sub(E,A)),X=quer(Math.abs(Y[0])>.97?[0,1,0]:[1,0,0],Y);se(i,[X,Y,crs(X,Y)],A)};
 const quot=R=>[[R[0][0],R[1][0],R[2][0]],[R[0][1],R[1][1],R[2][1]],[R[0][2],R[1][2],R[2][2]]];   // Arme und Beine zeigen schon in Ruhe schraeg: diese Drehung herausrechnen
 const zusatz=(M,q,o,B)=>{for(const[b,e,p,f]of M.zu||[]){const E=B[e],Z=E.r?null:M._r?M._r[e]:E,r=E.r||Z.o,d=sub(um(p),r),P=add(E.o,ap(E.R,Z?inv(Z.R,d):d));B.se(b,mm(Z?mm(E.R,quot(Z.R)):E.R,f(q,o)||EINS),P,um(p))}};
 function vier(M,q,o,set){const se0=welt(M,q,o,set),{L,ph,w,tk}=o,B={},hub=M.hy*.055*L,at=w*sin(tk*.06)*M.cy*.012*(1-L);
  B.se=(i,F,O,r)=>{B[i]={o:O,R:F,r};se0(i,F,O)};
  const h0=[-.8*M.l,M.hy,0],c0=[.62*M.l,M.cy,0],m=[0,(M.hy+M.cy)/2,0],Rb=rot(q.g,q.n+.05*sin(ph*2)*L*o.gal*2,q.s+.03*sin(ph)*L),Ra=q.a?mm(Rb,rot(0,-q.a,0)):Rb,v=[q.x+o.ru*M.l*.6,q.y+at+hub*cos(ph*2)+(M.flug?w*M.flug*sin(tk*.07):0),q.z],m2=add(m,v);
  const H=add(m2,ap(Rb,sub(h0,m))),C=add(H,ap(Ra,sub(c0,h0)));B.se(HIP,Rb,H,h0);const Rc=q.cn||q.cg?mm(Ra,rot(q.cg,q.cn,0)):Ra;B.se(CH,Rc,C,c0);
  const k0=um([0,M.hals[0],M.hals[1]]),um_=w*(1-L)*(1-o.an),K=add(C,ap(Rc,add(sub(k0,c0),[q.kv,0,0]))),Rk=mm(rot(q.g*.6+q.kg+um_*.3*sin(tk*.017)*glatt(sin(tk*.006+1)*2),(q.n-q.a)*.35+q.k+.05*sin(ph*2+.7)*L+um_*.05*sin(tk*.05)-o.ru*1.4,0),rot(0,0,q.ks+um_*.08*sin(tk*.013)));B.se(HD,Rk,K,k0);
  // Beine: A Ansatz, E Knoechel. Lauf ueber Kreuz, schnell als Galopp. fz und aufbaeumen nehmen die Fuesse mit
  const sw=M.hy*(M.weit||.4),bein=(i,s,hin,off)=>{const a0=hin?[-.82*M.l,M.hy,s*M.bx*.95]:[.78*M.l,M.cy-.05*M.b[1],s*M.bx],yk=M.pf*1.25,e0=[(hin?-.95:.86)*M.l+(hin?M.fh||0:M.fv||0),yk,s*(M.bx+1.5+(M.breit||0))],T0=hin?B[HIP]:B[CH],A=add(T0.o,ap(T0.R,sub(a0,T0.r))),p=ph+(hin?Math.PI:0)+(s<0?Math.PI:0),p2=mi1(p,ph+(hin?Math.PI:0)+(s<0?.7:0),o.gal);
    let F=[e0[0]+cos(p2)*sw*L+off[0],e0[1]+Math.max(0,-sin(p2))*sw*.62*L+Math.max(0,off[1]),e0[2]+off[2]],fw=klemm(q.fz+(hin?0:q.a*1.7),0,1),ne=(.7*Math.max(0,-sin(p2))-.15)*L*sign(-sin(p2))+off[1]*.02;if(M.steif)fw=1;if(fw>0){const G=add(T0.o,ap(T0.R,add(sub(e0,T0.r),[off[0]+cos(p2)*sw*.5*L,off[1],off[2]])));F=mi3(F,G,fw)}
    const l=len(sub(e0,a0))*.54,[e,f]=ik(A,F,l,l,hin?[1,.15,s*.12]:[-1,.1,s*.12]);seg(B.se,[[UAR,UAL],[THR,THL]][hin][i],A,e);seg(B.se,[[FAR,FAL],[SHR,SHL]][hin][i],e,f);B.se([[HAR,HAL],[FTR,FTL]][hin][i],rot(q.g*fw,ne+(q.n-(hin?0:q.a)+.5)*fw*w,0),f,e0)};
  for(const i of[0,1]){const s=i?-1:1;bein(i,s,0,i?q.vl:q.vr);if(!M.ohne)bein(i,s,1,i?q.hl:q.hr)}
  zusatz(M,q,o,B)}
 const sign=v=>v>0?1:0,mi3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];

 // ---------------------------------------------------------- GERUEST ZWEI. hy Huefte, sy Schulter, sw Schulterbreite, hr/hl Haende (rechts/links), er/el Ellbogen-Richtung, fr/fl Fuesse [seit, vor], schweb = ohne Beine, hals [y, z]
 function zwei(M,q,o,set){const se0=welt(M,q,o,set),{L,ph,w,tk}=o,B={},at=sin(tk*.06)*w;B.se=(i,F,O,r)=>{B[i]={o:O,R:F,r};se0(i,F,O)};
  const h0=[0,M.hy,0],c0=[0,M.hy+(M.sy-M.hy)*.35,0],Rh=rot(q.g+.12*sin(ph)*L*(M.schweb?.3:1),q.n+(M.schweb?.26:.08)*L,q.s+(M.schweb?.05*sin(tk*.04)*w:0)),H=[q.x+o.ru*14,M.hy+q.y+(M.schweb?2.6*at*(M.wipp||1):.5*at-Math.abs(sin(ph))*2.2*L),q.z];B.se(HIP,Rh,H,h0);
  const Rc=mm(Rh,rot(q.cg-.2*sin(ph)*L*(M.schweb?.2:1),q.cn+.02*at-o.ru*1.2,q.cs)),C=add(H,ap(Rh,sub(c0,h0)));B.se(CH,Rc,C,c0);const k0=um([0,M.hals[0],M.hals[1]]),K=add(C,ap(Rc,add(sub(k0,c0),[q.kv,.3*at,0]))),um_=w*(1-L)*(1-o.an);
  B.se(HD,rot((q.g+q.cg)*.5+q.kg+um_*.34*sin(tk*.017)*glatt(sin(tk*.006+1)*2),(q.n+q.cn)*.35+q.k-(M.schweb?.1*L:0)+.03*at,q.ks+(q.s+q.cs)*.4+um_*.07*sin(tk*.013)),K,k0);
  for(const i of[0,1]){const s=i?-1:1,S0=um([-s*M.sw,M.sy,0]),E0=um(i?M.hl:M.hr),hi=um(i?M.el:M.er),of=i?q.L:q.R,wd=i?q.E:q.W,S=add(C,ap(Rc,sub(S0,c0))),pe=sin(ph)*s*(M.pendel??6)*L,T=add(C,ap(Rc,add(sub(E0,c0),[of[0]+pe,of[1]+.8*at,of[2]]))),l=Math.max(len(sub(E0,S0))*.54,M.arm||0),[e,f]=ik(S,T,l,l,ap(Rc,hi));seg(B.se,i?UAL:UAR,S,e);seg(B.se,i?FAL:FAR,e,f);B.se(i?HAL:HAR,mm(Rc,rot(wd[0],wd[1]+pe*.012,wd[2])),f,E0)}
  if(!M.schweb)for(const i of[0,1]){const s=i?-1:1,a0=[0,M.hy,s*M.ba[0]*.55],q0=i?M.fl:M.fr,yk=M.pf*1.1,e0=[q0[1],yk,-q0[0]],A=add(H,ap(Rh,sub(a0,h0))),p=ph+(i?Math.PI:0),sw=M.hy*.42,of=i?q.B:q.A,T=[mi1(e0[0],0,L)+cos(p)*sw*L+of[0],yk+Math.max(0,-sin(p))*sw*.6*L+Math.max(0,of[1]),e0[2]+of[2]],l=len(sub(e0,a0))*.54,[e,f]=ik(A,T,l,l,[1,.1,s*.35]);seg(B.se,i?THL:THR,A,e);seg(B.se,i?SHL:SHR,e,f);B.se(i?FTL:FTR,rot(-s*.18*w,(.55*Math.max(0,-sin(p)))*L+of[1]*.02,0),f,e0)}
  zusatz(M,q,o,B)}

 // ---------------------------------------------------------- SPUREN: Schluesselbilder zu Zahlen je Name, dazwischen die Kurven der Helden (auf = schnell los, ab = Schwung holen, weich)
 const FELD=['vr','vl','hr','hl','R','L','W','E','A','B'],ZAHL=['x','y','z','X','h','g','n','s','k','kg','ks','kv','m','sp','ro','kp','kl','a','fz','cg','cn','cs','p','q1','q2','f'],KU={auf:weg,ab,weich,gerade:t=>t};
 const platt=o=>{const r={};for(const k in o)if(Array.isArray(o[k]))o[k].forEach((v,i)=>r[k+i]=v);else r[k]=o[k];return r};
 const spur=L=>{const S=L.map(([t,o,c])=>[t,platt(o),KU[c]||weich]),A=[...new Set(S.flatMap(s=>Object.keys(s[1])))];return{A,wert(k){let i=1;while(i<S.length-1&&k>=S[i][0])i++;const a=S[i-1],b=S[i],u=b[2](klemm((k-a[0])/(b[0]-a[0]||1),0,1)),r={};for(const n of A)r[n]=(a[1][n]||0)+((b[1][n]||0)-(a[1][n]||0))*u;return r}}};
 const satz=r=>{const q={};for(const k of ZAHL)q[k]=r&&r[k]||0;for(const k of FELD)q[k]=[0,1,2].map(i=>r&&r[k+i]||0);return q},LEER=satz();
 const ruhe=M=>{const R={};(M.zwei?zwei:vier)(M,LEER,{w:0,L:0,ph:0,gal:0,ko:0,tk:0,ru:0,an:0,v:0},(i,F,O)=>{R[i]={o:O,R:F}});return R};
 // Je Bild: Zustand lesen, Werte mischen (Grundhaltung M.q0 + Lauf M.lauf + Attacke), Geruest rechnen
 const spiel=M=>x=>{const{p,S,art:a,tk,dt,setz,v}=x,lauf=a==='lauf'?1:0,k=p.at||0,an=a==='light'||a==='special';S.bL=mi1(S.bL??lauf,lauf,Math.min(1,.2*dt));const L=S.bL;
  let r=an?M['_'+a].wert(k):{};if(S.ba!==a){S.ba=a;S.bv=S.br;S.bt=tk}if(S.bv){const u=(tk-S.bt)/4;if(u<1){const z={};for(const n of new Set([...Object.keys(S.bv),...Object.keys(r)]))z[n]=/^(sp|ro|kp)$/.test(n)?r[n]||0:mi1(S.bv[n]||0,r[n]||0,u);r=z}else S.bv=null}S.br=r;
  const ko=a==='ko'?glatt((tk-S.ko)/13):0,q=satz(r);S.bq=mi1(S.bq??1,an?1-(M.halt||0):1,Math.min(1,.25*dt));for(const[P,f]of[[M._q0,S.bq*(1-ko)],[M._lauf,L]])if(P)for(const n in P){const i=n.length>1&&FELD.includes(n.slice(0,-1))?+n.slice(-1):-1;if(i<0)q[n]+=P[n]*f;else q[n.slice(0,-1)][i]+=P[n]*f}
  (M.zwei?zwei:vier)(M,q,{w:1,L,ph:S.ph*TAU,gal:M.gal??klemm((v-1.6)*1.4,0,1),ko,tk,ru:S.st?S.st[0]:0,an:an?1:0,k,act:a,v},(i,F,O)=>setz(i,F,O))};

 // ---------------------------------------------------------- ANMELDEN: ci Held, M Masse und Spuren, bau(M) mit den Bauteilen. art = 'vier' oder 'zwei'. kd = Art, ohne Angabe die zweite Form
 function melde(ci,art,M,bau,kd='kp'+ci+'b'){M.zwei=art==='zwei';M.zu=[...M.zu||[]];
  if(M.kopf){const[P,r,k]=M.kopf,ko=p=>add(P,ap(euler(r),mul(p,k||1)));if(M.ki)M.zu.unshift([45,HD,ko(M.ki),(q,o)=>rot(0,q.m+.04*o.w*Math.max(0,sin(o.tk*.05)),0)]);(M.ohr||[]).forEach((p,i)=>M.zu.unshift([40+i,HD,ko(p),(q,o)=>{const z=glatt(sin(o.tk*.011+i*2.6)*6-5);return rot(0,-.35*o.L*o.w-.5*q.m*(1-(M.ohrm||0))+.3*z*sin(o.tk*.6)*o.w,.05*o.w*sin(o.tk*.05+i*2))}]))}
  M.my=M.my||(M.zwei?(M.hy+M.sy)/2:(M.hy+M.cy)/2);MB[kd]=M;for(const a of['light','special'])M['_'+a]=spur(M[a]);M._q0=M.q0&&platt(M.q0);M._lauf=M.lauf&&platt(M.lauf);const h=M.hoch||100;
  D[kd]={hh:9,ta:.5,ha:9,kh:h-10,sh:[2,3],bm:1,oa:4,ua:4,hw:2,os:4,us:4,kn:1,ro:0,kl:3,takt:M.takt||3.6,kk:1,zier:false,fx:false,art:(p,a)=>p.steigt?'steigt':a,zusatz:spiel(M)};BEW[kd]=(a,p)=>BEW.kp0(a,p);
  M._r=ruhe(M);FIG[kd]=()=>{RB=M._r;zahl=(M.q||.8)*(W.fein>.9?1:.62);f0=W.fein>.9?1.7:3.9;saat=7;ST=[{o:[0,0,0],R:EINS,s:1}];KC=null;kn(CH);bau(M);W.GL=0};W.neu(kd);const N3=H3D.NEU[kd];if(!N3)return;const C={scale:1,key:kd},Z=()=>typeof KUMPAN!=='undefined'&&KUMPAN.spez(ci,kd)||{s:14,e:40};
  N3.kn={k:M.gr,C:()=>C,key:()=>kd,al:a=>a.act!=='die'?1:klemm((30-a.at)/12,0,1),h(a,h){h.at=a.at;if(a.act==='special')h.act='special';h.mv=a.act==='light'?{s:10,a:3,r:13}:a.act==='special'?{s:Z().s,a:3,r:Z().e-Z().s-3}:null},vor:V=>V&&V.srv&&V.P.some(p=>p&&KUMPAN.nr(p.ci)===ci)?[C]:[]}}   // vor: schon im Ladebildschirm bauen, nicht erst beim zweiten Kauf, sonst stockt dort das Bild

 // Koerper des Vierbeiners aus dem Bauplan: Brust, Huefte, Mittelstueck, Beine. o.ru Buckel, ta Taille, cb Bauch, fuss(p, hinten, s), kc Krallen
 function leib(M,o){const{c,c2=dk(o.c,.3)}=o,{cy,hy,l,b,h,bx,r}=M,pf=M.pf,B=ku([0,cy,l*.62],b,c,{n:10,m:6,nur:1}),H={p:[0,hy,-l*.8],R:h},f=[1,(b[1]/b[0]+h[1]/h[0])/2],ra=[Math.min(b[0],b[1])*.92,Math.min(b[0],h[0])*(o.ta||.88),Math.min(h[0],h[1])*.92],mi=[0,(cy+hy)/2+(o.ru||0),-l*.1];
  kn(CH);ku(B.p,b,c,{n:10,m:6});ro([[0,cy,l*.5],[mi[0],mi[1],mi[2]-l*.12]],[ra[0],ra[1]],c,{n:9,g:1,f,offen:1});kn(HIP);if(!o.ohneH){ku(H.p,h,c,{n:9,m:5});ro([[0,cy*.5+mi[1]*.5,l*.2],mi,[0,hy,-l*.75]],[ra[1]*1.02,ra[1],ra[2]],c,{n:9,g:1,f,offen:1})}
  kn(CH);if(o.cb)ro([[0,cy-b[1]*.42,l*.6],[0,(cy+hy)/2-b[1]*.5,-l*.1]],[b[0]*.62,b[0]*.6],o.cb,{n:7,g:1});
  const F={};for(const hin of M.ohne?[0]:[0,1])for(const i of[0,1]){const s=i?1:-1,C=s>0?mix(c,c2,.45):c,U=RB[[[UAR,UAL],[THR,THL]][hin][i]].o,E=RB[[[FAR,FAL],[SHR,SHL]][hin][i]].o,T=RB[[[HAR,HAL],[FTR,FTL]][hin][i]].o,zu=v=>[-v[2],v[1],v[0]],A=zu(U),K=zu(E),Z=zu(T);
   kn([[UAR,UAL],[THR,THL]][hin][i]);ku(lerp(A,K,.12),[r[0]*1.02,r[0]*1.5,r[0]*1.35],C,{n:7,m:4});ro([A,K],[r[0]*(hin?1.05:1),r[1]*(hin?1.1:1)],C,{n:6,g:1,offen:1});
   kn([[FAR,FAL],[SHR,SHL]][hin][i]);ku(K,r[1]*1.02,C,{n:6,m:3});ro([K,Z],[r[1]*1.02,r[2]],C,{n:6,g:1,offen:1});
   kn([[HAR,HAL],[FTR,FTL]][hin][i]);const p=[Z[0],0,Z[2]];(o.fuss||((p,h,s)=>tatze(p,pf,o.pc||C,{kc:o.kc,kl:o.kl})))(p,hin,s,C);F[(hin?'h':'v')+(i?'l':'r')]={A,K,Z,p}}
  kn(CH);return{B,H,F}}
 // Arme und Beine des Zweibeiners, Rumpf malt jede Figur selbst. Rueckgabe: H Haende, E Ellbogen, S Schultern (0 rechts, 1 links)
 function glieder(M,o){const{c,c2=dk(o.c,.3)}=o,ar=M.ar,br=M.br,zu=v=>[-v[2],v[1],v[0]],Z={H:[],E:[],S:[]};for(const i of[0,1]){const C=i?mix(c,c2,.4):c,S=zu(RB[i?UAL:UAR].o),E=zu(RB[i?FAL:FAR].o),H=zu(RB[i?HAL:HAR].o);Z.S.push(S);Z.E.push(E);Z.H.push(H);if(o.arm&&o.arm[i]===0)continue;kn(i?UAL:UAR);ku(S,ar[0]*1.25,C,{n:7,m:4});ro([S,E],[ar[0],ar[1]],o.ac||C,{n:6,g:1,offen:1});kn(i?FAL:FAR);ku(E,ar[1],o.ac||C,{n:6,m:3});ro([E,H],[ar[1],ar[2]],o.ac||C,{n:6,g:1,offen:1})}
  if(!M.schweb)for(const i of[0,1]){const s=i?1:-1,C=i?mix(c,c2,.4):c,A=zu(RB[i?THL:THR].o),K=zu(RB[i?SHL:SHR].o),F=zu(RB[i?FTL:FTR].o);kn(i?THL:THR);ro([A,K],[br[0],br[1]],o.bc||C,{n:7,g:1});kn(i?SHL:SHR);ku(K,br[1]*1.02,o.bc||C,{n:6,m:3});ro([K,F],[br[1],br[2]],o.bc||C,{n:7,g:1,offen:1});kn(i?FTL:FTR);(o.fuss||(p=>tatze(p,M.pf,o.fc||C,{kc:o.kc})))([F[0],0,F[2]],s,C)}
  kn(CH);return Z}
 return{W,MB,K:{},knum,punkt:(P,r,k,p)=>add(P,ap(euler(r),mul(p,k))),melde,leib,glieder,kn,metall,g,mir,ku,auf,fleck,strich,ro,dorn,ka,la,pl,klinge,ring,glut,kristall,flamme,auge,narbe,niet,kette,tatze,huf,faust,lerp,reif,verband,pfeil,lappen,kris,blitz,zottel,prisma,mix,dk,hl,rot,mm,glatt,EX:i=>17+i,EY:i=>32+i,get rb(){return RB}}})();
