// Fallen Thrones - NEUE BEWEGUNGEN: Vorschlaege je Bewegung mit Nummern (A1, A2, A3 ...). NUR BILD, nie Spielregel
// =====================================================================================
// Legt sich um die Bewegungen in H3N.BEW (nach dem Schliff in helden3d_neu5.js, vor GEFUEHL in helden3d_gefuehl.js).
// FEST laeuft immer. Andere Vorschlaege ansehen: ?anim=A5,A8 oder Speicher davud_anim = "A5,A8",
// im Spiel BWG.setze('A5') und BWG.setze('A5',false). FEST = gewaehlt (im Auftrag des Nutzers), gilt immer.
// Gelesen wird nur, was die Posen schon immer lesen (p.act, p.at, p.mv, Ort): Zeitpunkt des Treffers (mv.s) und Dauer bleiben, Gaeste sehen dasselbe.
// Vorschlaege stehen in bewegung3d_*.js: BWG.neu('A1',Held,'light',X=>Pose,'Text'). X = {Z0 alte Pose, I Grundhaltung, art, p, S, w, k Bild, t Bilder seit Beginn, dt, s Treffer, e Ende, nr}
const BWG=(()=>{
 if(typeof H3N==='undefined'||!H3N)return null;
 const W=H3N.W,{BEW,OFS:O,klemm,weich,auf,ab,mi,schritt}=W,N=O.s+3,TAU=6.28318530718,sin=Math.sin,cos=Math.cos,exp=Math.exp;
 const FEST='A1 A4 A8 A11 A14 A17 A20 A22 A25 A28 A32 A36 A37 A41 A44 A47 A49 A52 A57 A58 A62 A64 A67 A70 A74 A76 A79 A84 A86 A89 A92 A94 A97 A100 A104 A108 A110 A112 A116 A118 A122 A125 A127 A132 A133 A136 A139 A144 A146 A148 A153 A154 A157 A160 A165 A167 A169 A173 A175 A179 A181 A185 A188 A190 A193 A196 A200 A202 A205 A208 A211 A215 A217 A220 A223 A227 A230 A232 A235 A238 A241 A244 A247 A251 A253 A256 A259 A262 A265 A268 A271 A274 A277 A280 A283 A286 A289 A292 A295 A298 A301 A302 A303 A304 A305 A306 A307 A308 A309 A310 A311 A312 A313 A314 A315 A316 A317 A318 A319 A320 A321 A322 A323 A324 A325 A326 A327 A328 A329 A330 A331 A332 A333 A334 A335 A336 A337 A338 A339 A340 A341 A342 A343 A344 A345 A346 A347 A348 A349 A350 A351 A352 A353 A354 A355 A356 A357 A358 A359 A360 A361 A362 A363 A364 A365 A366 A367 A368 A369 A370 A371'.split(' '),wink=a=>Math.atan2(sin(a),cos(a));
 const V={};let AK={},WAHL=[],ZW=null;                                // V: alle Vorschlaege | AK[Held:Bewegung] = Nummer | ZW: {Platz:Nummern} nur fuer Filme
 // ---------------------------------------------------------- AUSWAHL
 const teile=t=>String(t||'').toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
 try{const u=new URLSearchParams(location.search).get('anim');WAHL=u!==null?teile(u):teile(localStorage.getItem('davud_anim'))}catch(e){}
 const plan=L=>{const m={};for(const nr of L){const v=V[nr];if(v)for(const c of v.ci)for(const a of v.art)m[c+':'+a]=nr}return m};
 function ordne(){AK=plan([...FEST,...WAHL])}
 function setze(nr,an=true){const v=V[nr];if(!v)return;WAHL=WAHL.filter(q=>q!==nr&&!(V[q]&&an&&V[q].art.some(a=>v.art.includes(a))&&V[q].ci.some(c=>v.ci.includes(c))));if(an)WAHL.push(nr);ordne();try{localStorage.setItem('davud_anim',WAHL.join())}catch(e){}}
 // ---------------------------------------------------------- WERKZEUG
 // Gruppen: 0 Huefte, Becken, Stauchung | 1 Brust | 2 Kopf | 3 Haende | 4 Waffe | 5 Fuesse
 const GR=new Uint8Array(N);{const g=(k,n,v)=>{for(let i=0;i<n;i++)GR[O[k]+i]=v};g('H',3,0);g('y',3,0);g('s',3,0);g('c',3,1);g('n',3,2);g('R',3,3);g('L',3,3);g('N',3,3);g('W',3,4);g('E',3,4);g('A',4,5);g('B',4,5)}
 // Stich: vorn:[Neigung, Armlaenge, Schulterbreite] richtet die Klinge genau aufs Ziel, egal wie weit Huefte und Brust gedreht sind (Haende und Klinge zaehlen sonst von der Brust aus). Ohne Armlaenge bleibt die Hand, wo sie ist
 const drehM=(g,n,s)=>{const c=Math.cos(g),d=sin(g),e=Math.cos(n),f=sin(n),h=Math.cos(s),i=sin(s);return[[c*e,-f,-d*e],[h*c*f+i*d,h*e,i*c-h*d*f],[h*d-i*c*f,-i*e,i*d*f+h*c]]},zur=(M,v)=>M.map(q=>q[0]*v[0]+q[1]*v[1]+q[2]*v[2]);
 const ziel=(Z,[p,l,b=7])=>{const y=O.y,c=O.c,d=zur(drehM(Z[c],Z[c+1],Z[c+2]),zur(drehM(Z[y],Z[y+1],Z[y+2]),[Math.cos(p),sin(p),0]));for(let i=0;i<3;i++){Z[O.W+i]=d[i];if(l)Z[O.R+i]=[0,2.4,b][i]+l*d[i]}return Z};
 const P=(Z,o)=>{Z=Z.slice();for(const k in o)if(k!=='vorn')for(let i=0;i<o[k].length;i++)Z[O[k]+i]=o[k][i];return o.vorn?ziel(Z,o.vorn):Z},                     // Teile ersetzen
  plus=(Z,o,f=1)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]+=o[k][i]*f;return Z};                // Teile dazuzaehlen
 const wipp=(t,f,d)=>t<=0?0:sin(t*f)*exp(-t*d),huegel=(t,a,b)=>t<=a||t>=b?0:sin(Math.PI*(t-a)/(b-a)),stufe=(t,a,b)=>weich(klemm((t-a)/(b-a),0,1));
 // Weiche Bahn durch Schluesselposen: [Zeit, Pose, Art]. Anders als spur() bleibt sie an den Posen nicht stehen, sondern laeuft im Bogen hindurch.
 // Art: 'h' kurz stehen | 'x' harter Knick (Treffer) | nichts = weich hindurch. L = Vorlauf je Gruppe in Bildern (plus = eher): die Huefte fuehrt, die Waffe zieht nach
 const VOR=[1.1,.5,.3,0,-.5,.4],OHNE=[0,0,0,0,0,0],kx=new Float64Array(6),ki=new Int32Array(6);
 function bahn(K,k,L=VOR){const Z=new Array(N),n=K.length;for(let g=0;g<6;g++){let x=k+L[g],i=0;if(x<K[0][0])x=K[0][0];while(i<n-2&&x>=K[i+1][0])i++;kx[g]=Math.min(x,K[n-1][0]);ki[g]=i}
  for(let j=0;j<N;j++){const g=GR[j],i=ki[g],a=K[i],b=K[i+1]||a,h=b[0]-a[0]||1,u=klemm((kx[g]-a[0])/h,0,1),p=a[1][j],q=b[1][j],d=(q-p)/h;let m0=0,m1=0;
   if(d!==0){if(a[2]==='x')m0=d;else if(a[2]!=='h'&&i>0){const c=K[i-1],e=(p-c[1][j])/(a[0]-c[0]||1);if(e*d>0)m0=3*e*d/(e+d+(e*h+d*(a[0]-c[0]))/(h+a[0]-c[0]))}
    if(b[2]==='x')m1=d;else if(b[2]!=='h'&&i<n-2){const c=K[i+2],e=(c[1][j]-q)/(c[0]-b[0]||1);if(e*d>0)m1=3*e*d/(e+d+(e*h+d*(c[0]-b[0]))/(h+c[0]-b[0]))}}
   const u2=u*u,u3=u2*u;Z[j]=(2*u3-3*u2+1)*p+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*q+(u3-u2)*h*m1}
  return Z}
 // Feder je Figur und Name: zieht n Zahlen ab Stelle o weich hinter dem Ziel her (Waffe, Hand, Kopf). k = Kraft, d = Nachschwingen (0 bis 1), g = Anteil
 function feder(X,id,o,n,k,d,g=1){const S=X.S,F=S.bwF||(S.bwF={});let f=F[id];if(!f||X.tk-f.t>6||X.tk<f.t){f=F[id]={t:X.tk,x:new Float64Array(n),v:new Float64Array(n)};for(let i=0;i<n;i++)f.x[i]=X.Z[o+i]}
  const dt=Math.min(5,X.tk-f.t);f.t=X.tk;for(let q=0;q<dt;q++)for(let i=0;i<n;i++){f.v[i]=(f.v[i]+(X.Z[o+i]-f.x[i])*k)*d;f.x[i]+=f.v[i]}for(let i=0;i<n;i++)X.Z[o+i]+=(f.x[i]-X.Z[o+i])*g}
 // Beine im Laufschritt wie in den Heldendateien: ph Takt, g Weite, h Hoehe, b halber Fussabstand
 const beine=(Z,ph,g,h,b,w)=>{const l=w.v>.05?1/w.v:0,fx=l?w.vf*l:1,fz=l?w.vs*l:0,r=schritt(ph,g,h,fx,fz,w.sp),q=schritt(ph+.5,g,h,fx,fz,w.sp),u=klemm(fx*3+.4,-.6,1);Z=Z.slice();const A=O.A,B=O.B;Z[A]=r[0]-.5;Z[A+1]=r[1];Z[A+2]=b+r[2];Z[A+3]=r[3]*u;Z[B]=q[0]-.5;Z[B+1]=q[1];Z[B+2]=-b+q[2];Z[B+3]=q[3]*u;return Z};
 // Fuesse beim Schlagen: im Stand gilt die Pose, im Lauf der Laufschritt, dazwischen weich gemischt
 const fuesse=(X,Z,g,h,b)=>{const S=X.S,z=klemm((X.w.v-.2)/.4,0,1);S.bwFu=X.t<1||S.bwFu===undefined?z:S.bwFu+(z-S.bwFu)*Math.min(1,.3*X.dt);if(S.bwFu<.02)return Z;const Q=beine(Z,S.ph,g,h,b,X.w);for(let i=O.A;i<O.A+8;i++)Q[i]=Z[i]+(Q[i]-Z[i])*S.bwFu;return Q};
 // Fuss hebt sich beim Umsetzen: Fuss 'A' (rechts) oder 'B' (links), von Bild a bis b, h hoch
 const tritt=(Z,f,t,a,b,h)=>{const u=huegel(t,a,b);if(u>0){Z[O[f]+1]+=h*u;Z[O[f]+3]-=.35*u}return Z};
 // Atmen und Gewicht verlagern, jedes Koerperteil etwas spaeter als das davor. o: t Tempo, b Atem, g Gewicht, a Arme, w Waffe, k Kopf
 const leben=(X,Z,o={})=>{const t=X.tk,T=o.t||.052,ci=typeof X.ci==='number'?X.ci:3,q=t*T+ci,A=(v)=>{const s=sin(q-v);return s+.22*sin(2*(q-v))},B=o.b??1,g=(o.g??1)*sin(t*T*.42+ci),g2=(o.g??1)*sin(t*T*.42+ci-.5),r=o.a??1,w=o.w??1;
  return plus(Z,{H:[.15*g*B,.42*B*A(0),1.5*g],y:[.03*g,.012*B*A(.2),-.045*g],c:[-.03*g2,-.035*B*A(.4),.06*g2],n:[(o.k??1)*.16*sin(t*.019+ci),.025*B*A(.9),-.02*g2],R:[.15*r*A(1.1),.62*r*A(.9),.25*r*A(1)],L:[.12*r*A(1.3),.55*r*A(1.1),-.25*r*A(1.2)],W:[.05*w*A(1.7),0,.045*w*sin(t*T*.42+ci-1.1)],s:[.012*B*A(.3),0,0]})};
 // Grundhaltung eines Helden ohne Atmen, einmal geholt
 const GH={};const grund=ci=>{if(GH[ci])return GH[ci];const f=ALT[ci]||BEW[ci];let Z;try{Z=f('steh',{at:0,mv:null,ci},{idle:0,ci,nr:0,ph:0,t0:0,le:[0,0],se:[0,0]},{v:0,vf:0,vs:0,tk:0,k:1,sp:.028})}catch(e){Z=null}return GH[ci]=Z?Z.slice():null};
 // ---------------------------------------------------------- EINHAENGEN
 const ALT={};
 // Treffer: ein Vorschlag fuer 'hit' liegt als Schicht ueber jeder Bewegung (im 3 gegen 3 gibt es kein p.act='hit', nur p.flash). schlag(Z,t,px,pz,f,a) veraendert Z:
 // t Bilder seit dem Treffer, px/pz Stossrichtung im Koerper (vorn, rechts), f Staerke, a Anteil fuer Arme und Fuesse (0 beim Zuschlagen und Rennen)
 function stoss(v,Z,art,p,S,tk,c){let h=S.bwH;const fl=p.flash|0,leb=p.hp;if(!h)h=S.bwH={fl,hp:leb,t:-99,px:-1,pz:0,f:1,a:0,k:tk,art,R:null,O:null};
  const neuH=art==='hit'&&h.art!=='hit',dt=Math.max(0,Math.min(5,tk-h.k));if((fl>h.fl||neuH)&&tk-h.t>3&&art!=='ko'){const k=typeof WUCHT!=='undefined'&&WUCHT.von?WUCHT.von(p):null;h.px=-1;h.pz=0;if(k&&k!==p&&p.x!==undefined){const a=Math.atan2((p.y-k.y)*1.25,p.x-k.x)-S.a;h.px=cos(a);h.pz=sin(a)}
   h.f=Math.min(1.35,.7+Math.max(0,((h.hp??leb)-leb)/(p.maxhp||1)||0)*5);if(neuH)h.f=Math.max(1,h.f);h.R=h.O&&tk-h.k<4?h.O:null;h.t=tk}
  h.fl=fl;h.hp=leb;h.k=tk;h.art=art;const t=tk-h.t;h.a+=((art==='steh'||art==='hit'?1:art==='lauf'?.35:0)-h.a)*(1-Math.pow(.75,dt));
  if(t>(v.o.lang||34)||art==='ko'){h.O=null;return Z}
  const Q=Z.slice();v.o.schlag(Q,t,h.px,h.pz,h.f,h.a);if(!h.O)h.O=new Float64Array(N);const r=h.R?Math.max(0,1-t/8):0;if(h.R===h.O)h.R=h.O.slice();for(let i=0;i<N;i++){let d=Q[i]-Z[i];if(r>0)d+=h.R[i]*r*r;h.O[i]=d;Q[i]=Z[i]+d}return Q}
 // Sprung, Landung und Wirbel gehoeren zu Spezial ODER Ultimate: eigener Platz je Ausloeser ('ult:sprung')
 const platz=(art,S)=>{if(art==='dash'&&S.bwUD)return'ult:dash';if(art==='special'||art==='ult')S.bwQ=art;return art==='sprung'||art==='landung'||art==='wirbel'?(S.bwQ||'special')+':'+art:art};
 // Zweihandwaffen der Helden 6 bis 16: N[0] = wie fest die linke Hand am Schaft liegt (0 frei, 1 fest), d = Abstand von der rechten Hand
 const DM=W.D,griff=(Z,d)=>{const g=klemm(Z[O.N],0,1);if(g<.01)return Z;Z=Z.slice();const l=Math.hypot(Z[O.W],Z[O.W+1],Z[O.W+2])||1;for(let i=0;i<3;i++)Z[O.L+i]+=(Z[O.R+i]+Z[O.W+i]/l*d-Z[O.L+i])*g;return Z};
 function haken(c){const b0=BEW[c];if(!b0||b0.bwg||ALT[c])return;ALT[c]=b0;   // nur einmal je Figur, auch wenn ein anderes Modul (arena_auftritt.js) inzwischen seine Huelle darum gelegt hat
 
  const f=(art,p,S,w)=>{if(c===16&&art==='dash'&&S.bwArt!=='dash')S.bwUD=S.bwArt==='ult';   // Eskarons Sprung laeuft im Spiel als Dash gleich nach dem Ultimate
   const m=ZW?ZW[p.slot]:AK,nr=m&&m[c+':'+platz(art,S)],v=nr&&V[nr],tk=w.tk;
   const hv=m&&V[m[c+':hit']];S.bwTr=hv?1:0;if(hv&&!v&&!S.bwA)S.bwA=1;
   if(!v&&!S.bwA){return b0(art,p,S,w)}
   const Z0=b0(art,p,S,w);if(!Z0){S.bwA=S.bwR=S.bwB=0;return Z0}const r0=S.bwR||0,b1=S.bwB||0,x1=S.bwX||0;S.bwR=S.bwB=undefined;S.bwX=undefined;
   const wechsel=S.bwArt!==art||S.bwT!==S.t0||S.bwN!==S.nr;let Z=Z0;
   if(wechsel){S.bwVor=S.bwArt;S.bwArt=art;S.bwT=S.t0;S.bwN=S.nr}
   const hq=art==='steh'&&m&&S.bwVor!=='steh'&&V[m[c+':'+platz(S.bwVor,S)]],halt=hq&&hq.o.halt&&tk-(S.t0||0)<(hq.o.haltT||24)?hq:null;   // Anhalten gehoert zur Bewegung davor
   const xx=()=>{const q=p.mv||{s:5,a:4,r:9};return{Z0,Z:Z0,I:grund(c),art,p,S,w,k:p.at,t:tk-(S.t0||0),tk,dt:Math.max(0,Math.min(5,tk-(S.bwK??tk))),s:q.s,e:q.s+(q.a||0)+(q.r||0),nr:S.nr,vor:S.bwVor,ci:c,alt:b0}};S.bwG=0;
   if(v){const X=xx();Z=v.f(X)||Z0;S.bwG=v.o.gang?1:0;if(DM[c]&&DM[c].griff)Z=griff(Z,DM[c].griff)}
   if(halt){const X=xx();X.Z=X.Z0=Z;Z=halt.o.halt(X)||Z;S.bwG=1}
   // Uebergang mit Schwung: beim Wechsel wird der Abstand zur zuletzt gezeigten Haltung samt Tempo gemerkt und laeuft weich aus (statt aus dem Stand zu ueberblenden)
   if(wechsel&&S.von){const a=S.von,b=S.bwL,D=S.bwD||(S.bwD=new Float64Array(N)),G=S.bwV||(S.bwV=new Float64Array(N)),st=S.bwH&&S.bwH.O,tr=!st&&!!b&&b!==a&&art!=='ko';for(let i=0;i<N;i++){D[i]=a[i]-Z[i]-(st?st[i]:0);if(i===O.y||i===O.y+2)D[i]=wink(D[i]);if(i===O.s+1&&Math.abs(D[i])>3.2)D[i]=wink(D[i]);G[i]=tr?klemm((a[i]-b[i])*.8,-2,2):0}
    let u=v&&v.o.ueb||(S.bwA&&S.bwU)||6;if(typeof u==='function')u=u(p);S.bwW=2.6/u;S.von=null;S.bwE=tk+u*2.4;S.bwK=tk}
   if(S.bwE>tk&&S.bwD){const D=S.bwD,G=S.bwV,o=S.bwW,dt=Math.max(0,Math.min(5,tk-(S.bwK??tk)));
    for(let q=0;q<dt;q++)for(let i=0;i<N;i++){G[i]=(G[i]-o*o*D[i])/(1+2*o+o*o);D[i]+=G[i]}
    const r=klemm((S.bwE-tk)/4,0,1);Z=Z.slice();for(let i=0;i<N;i++)Z[i]+=D[i]*r;
   }else if(!v)S.bwA=0;
   // Drehung der ganzen Figur (S.bwR) und Klinge im Boden (S.bwB): setzt sie gerade niemand, laufen sie weich aus
   if(S.bwR===undefined){const q=wink(r0)*Math.pow(.72,Math.max(0,Math.min(5,tk-(S.bwK??tk))));S.bwR=Math.abs(q)<.02?0:q;if(S.bwR)S.bwA=1}
   if(S.bwB===undefined){S.bwB=b1>.3?b1*.6:0}
   if(S.bwX===undefined){if(x1){S.bwX=Math.abs(x1)>.2?x1*.6:0;S.dx=S.bwX}}else S.dx=S.bwX;   // bwX: Figur vor oder zurueck schieben (Rolle, Salto)
   if(v){S.bwA=1;S.bwU=v.o.aus||9}
   if(hv)Z=stoss(hv,Z,art,p,S,tk,c,b0);
   S.bwK=tk;S.bwL=S.v;return Z};
  f.bwg=1;if(b0.schliff)f.schliff=1;BEW[c]=f}
 // o: halt(X) = Anhalten nach dem Laufen (haltT Bilder lang), ueb = Bilder fuer den Uebergang hinein, aus = hinaus, gang = regelt Anlaufen und Anhalten selbst (GEFUEHL 336 haelt sich dann heraus)
 function neu(nr,ci,art,f,text,o={}){V[nr]={nr,ci:[].concat(ci),art:[].concat(art),f,text:text||'',o};for(const c of V[nr].ci)haken(c);if(FEST.includes(nr)||WAHL.includes(nr))ordne()}
 // ---------------------------------------------------------- BAUKASTEN: held(ci) gibt kurze Bauformen fuer alle Helden. Posen = Abweichungen von der Grundhaltung I
 const einmal=f=>{let K=null;return X=>K||(K=f(X.I))},posen=(I,L)=>L.map(o=>Array.isArray(o)?posen(I,o):P(I,o));
 // Laufgrund: c, d = Takt des rechten Fusses (c 1 = rechts vorn, d 1 = rechts steht), hp = Auf und Ab mit schnellem Einsinken
 const takt=(ph,v=0)=>{const f=(ph-v)*TAU,x=2*f;return{c:cos(f),d:sin(f),hp:cos(x-.25+.35*sin(x))}};
 // Anhalten nach dem Laufen: k Staerke, sw Nachschwingen der Haende
 const stopp=(k,sw)=>X=>{const t=X.t,z=1-stufe(t,16,26),w=wipp(t+1,.26,.1)*z;let Z=plus(X.Z,{H:[-1.6*k*w,-2.4*k*huegel(t,0,15)*z,0],y:[0,-.3*k*w,0],c:[0,-.22*k*wipp(t-1,.26,.1)*z,0],n:[0,.16*k*wipp(t-2,.26,.1)*z,0],L:[2.2*sw*wipp(t-2,.3,.1)*z,1.4*sw*wipp(t-1,.3,.1)*z,0],R:[2*sw*wipp(t-2,.27,.1)*z,-1.6*sw*wipp(t-2,.27,.1)*z,0],W:[.5*sw*wipp(t-3,.27,.09)*z,0,0],A:[3.4*z*stufe(t,-3,4),0,0,-.3*huegel(t,-2,10)],B:[-1.6*z,0,0,0]});return tritt(Z,'A',t,15,26,1.6)};
 // Ganze Figur um den Bauch drehen: a>0 = Rolle oder Salto vorwaerts, h = Hoehe der Mitte, hoch = zusaetzlich vom Boden
 const rolle=(X,Z,a,h,hoch=0)=>{Z[O.s+1]-=a;Z[O.s+2]+=h*(1-cos(a))+hoch;X.S.bwX=-h*sin(a);return Z};
 const rueck=Z=>{Z=Z.slice();for(const i of[O.A,O.B]){Z[i]=-Z[i];Z[i+3]*=-.6}Z[O.H]*=-.7;Z[O.y+1]=-.22;Z[O.c+1]*=.4;Z[O.n+1]=.2;return Z};   // aus einer Dash-Haltung nach vorn wird eine nach hinten
 // Schwebende Figuren: baumelnde Beine ruhen in der Haltung (Fuss rechts, links) und schwingen nach. a Takt, g Staerke
 const bau=(Z,A,B,a,g=1)=>{for(let i=0;i<4;i++){Z[O.A+i]=A[i];Z[O.B+i]=B[i]}Z[O.A]+=1.6*g*sin(a);Z[O.A+1]+=.8*g*sin(a*2+1);Z[O.B]+=1.6*g*sin(a+2.4);Z[O.B+1]+=.8*g*sin(a*2+2.6);Z[O.A+3]+=.12*g*sin(a+.6);Z[O.B+3]+=.12*g*sin(a+3);return Z};
 const atme=(Z,t)=>{if(t<=26)return Z;const b=stufe(t,26,50),a=(t-26)*.055;return plus(Z,{H:[0,.35*b*sin(a),0],c:[0,-.03*b*sin(a-.4),0],R:[0,.5*b*sin(a-.8),0],L:[0,.45*b*sin(a-1),0],W:[0,0,.03*b*sin(a-1.4)],n:[0,.02*b*sin(a-.8),0]})};
 const held=ci=>({
  // Stehen: o Haltung, l wie leben(), ex(X,Z,t) Extras, geste [Takt, Beginn, Dauer] = alte Warte-Geste bleibt
  steh(nr,text,o,l,ex,g){const K=einmal(I=>P(I,o));neu(nr,ci,'steh',X=>{let Z=leben(X,K(X),l);if(ex)Z=ex(X,Z,X.tk+(typeof ci==='number'?ci:3)*37)||Z;if(g){const i=X.S.idle%g[0]-g[1],u=i>0&&i<g[2]?weich(klemm(Math.min(i/16,(g[2]-i)/20),0,1)):0;if(u)Z=mi(Z,X.Z0,u)}return Z},text)},
  // Laufen: q = {g Weite, h Fusshoehe, b Abstand, hy Auf und Ab, sz seitlich, ty Huefte dreht, tc Brust dreht gegen, an Anlauf, R:[vor,hoch], L:[vor,hoch] Armschwung, wf Feder der Waffe, ss Stauchen, hk Anhalten, hs Nachschwingen}
  lauf(nr,text,o,q,ex){const K=einmal(I=>P(I,o));neu(nr,ci,'lauf',X=>{const{S,w,t}=X,a=takt(S.ph,.03),b=takt(S.ph,q.nach??.11),an=exp(-t/10)*(q.an??1);let Z=beine(K(X),S.ph,q.g,q.h,q.b,w);const tc=q.tc??.25,ty=q.ty??.12,R=q.R||[1,.8],L=q.L||[1,.8];
   Z=plus(Z,{H:[0,(q.hy??1)*a.hp-1.4*an,(q.sz??.8)*a.d],y:[ty*a.c,.3*an,-(q.kipp??.06)*a.d],c:[-tc*a.c,.03*b.hp,(q.kipp??.06)*1.3*a.d],n:[(tc-ty)*.45*a.c,.03*b.hp-.05*an,-.02*a.d],R:[-R[0]*b.c,R[1]*b.hp,(R[2]||0)*b.d],L:[L[0]*b.c,L[1]*b.hp,(L[2]||0)*b.d],s:[(q.ss??.03)*a.hp,0,0]});if(ex)Z=ex(X,Z,a,b)||Z;X.Z=Z;if(q.wf!==0)feder(X,'w',O.W,3,q.wf||.22,.74);return Z},text,{gang:1,ueb:q.ueb||8,halt:stopp(q.hk??1,q.hs??1),haltT:26})},
  // Zuschlagen: je Schlag [Ausholen, Durchgang, Treffer, Durchziehen, Setzen]; zwei Schlaege wechseln sich ab. q = {vor, fuss:['B','A'] umsetzen, f:[g,h,b] Beine im Lauf, ex, h Hoehe}
  light(nr,text,L,q={}){const K=einmal(I=>posen(I,L));neu(nr,ci,'light',X=>{const r=X.nr%2?0:1%L.length,[A,D,T,F,N]=K(X)[r],{k,s,e,I}=X,z=q.z||0;let Z=bahn([[0,I,'h'],[s-1.8-z,A],[s-.6,D],[s+.1,T],[s+2.4,F],[s+7,N,'h'],[e+2,mi(N,I,.94),'h']],k,q.vor||[1.2,.6,.3,0,-.4,.8]);const f=(q.fuss||['B','A'])[r];if(f){tritt(Z,f,k,1.4,s,q.h??2.4);tritt(Z,f,k,e-11,e,1.5)}if(q.ex)Z=q.ex(X,Z,r)||Z;const g=q.f||[7,4,4.8];return fuesse(X,Z,g[0],g[1],g[2])},text,{ueb:4,aus:q.aus||9})},
  // Freie Folge: L Posen, z(X) -> [[Zeit, Nummer oder 'I', Art]], q = {vor, ex, halt, haltT, ueb, aus, zeit(X)}
  zug(nr,art,text,L,z,q={}){const K=einmal(I=>posen(I,L));neu(nr,ci,art,X=>{const Q=K(X),t=q.zeit?q.zeit(X):X.k;let Z=bahn(z(X).map(([a,i,b])=>[a,i==='I'?X.I:Array.isArray(i)?mi(Q[i[0]],X.I,i[1]):Q[i],b]),t,q.vor||[1.1,.6,.3,0,-.5,.4]);if(q.ex)Z=q.ex(X,Z,t,Q)||Z;return Z},text,{ueb:q.ueb||4,aus:q.aus||10,halt:q.halt&&(X=>q.halt(X,K(X))),haltT:q.haltT})},
  // Dash: Posen mit Zeiten (13 Bilder), q = {b0 Beine laufen:[Takt,g,h,b], ex, land:[Pose, bis Bild], r:false = nach hinten gleich}
  dash(nr,text,L,z,q={}){const K=einmal(I=>posen(I,L));neu(nr,ci,'dash',X=>{const Q=K(X),k=X.k+1,r=X.p.dashD<0;let Z=bahn(z.map(([a,i,b])=>[a,Q[i],b]),k,q.vor||[.6,.3,.2,0,-.7,0]);if(q.bein){const b=q.bein;Z=beine(Z,(b[4]||0)+k*b[0],b[1],b[2],b[3],{v:1,vf:r?-1:1,vs:0})}if(r&&q.r!==false)Z=rueck(Z);if(q.ex)Z=q.ex(X,Z,k,r)||Z;return Z},text,{ueb:q.ueb||3,aus:q.aus||8,halt:X=>{const l=q.land||[L.length-1,13],u=1-stufe(X.t,2,l[1]);return tritt(mi(X.Z,K(X)[l[0]],u*.85),'A',X.t,2,l[1],1.4)},haltT:(q.land||[0,13])[1]})},
  // Jubel: Posen mit Zeiten, spaetestens Bild 28 steht die letzte Pose
  sieg(nr,text,L,z,q={}){const K=einmal(I=>posen(I,L));neu(nr,ci,'sieg',X=>{const Q=K(X),t=X.t;let Z=bahn([[0,X.I,'h'],...z.map(([a,i,b])=>[a,Array.isArray(i)?mi(Q[i[0]],X.I,i[1]):Q[i],b]),[30,Q[z[z.length-1][1]],'h']],t,q.vor||[.8,.4,.3,0,-.3,0]);if(q.ex)Z=q.ex(X,Z,t)||Z;return atme(Z,t)},text,{ueb:5})}});
 return{V,FEST,O,N,GR,P,plus,wipp,huegel,stufe,bahn,feder,beine,fuesse,tritt,leben,grund,VOR,OHNE,TAU,W,neu,haken,setze,ordne,get wahl(){return WAHL.slice()},get aktiv(){return AK},held,einmal,posen,takt,stopp,rolle,rueck,atme,bau,griff,zwang(m){if(!m){ZW=null;return}ZW={};for(const s in m)ZW[s]=plan(teile(m[s]))}}})();
