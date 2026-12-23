// Fallen Thrones - NEUE BEWEGUNGEN: Vorschlaege je Bewegung mit Nummern (A1, A2, A3 ...). NUR BILD, nie Spielregel
// =====================================================================================
// Legt sich um die Bewegungen in H3N.BEW (nach dem Schliff in helden3d_neu5.js, vor GEFUEHL in helden3d_gefuehl.js).
// Ohne Auswahl laeuft ueberall die bisherige Bewegung, Bild fuer Bild gleich. Einschalten: ?anim=A5,A8 oder Speicher davud_anim = "A5,A8",
// im Spiel BWG.setze('A5') und BWG.setze('A5',false). FEST = vom Nutzer gewaehlt, gilt immer.
// Gelesen wird nur, was die Posen schon immer lesen (p.act, p.at, p.mv, Ort): Zeitpunkt des Treffers (mv.s) und Dauer bleiben, Gaeste sehen dasselbe.
// Vorschlaege stehen in bewegung3d_*.js: BWG.neu('A1',Held,'light',X=>Pose,'Text'). X = {Z0 alte Pose, I Grundhaltung, art, p, S, w, k Bild, t Bilder seit Beginn, dt, s Treffer, e Ende, nr}
const BWG=(()=>{
 if(typeof H3N==='undefined'||!H3N)return null;
 const W=H3N.W,{BEW,OFS:O,klemm,weich,auf,ab,mi,schritt}=W,N=O.s+3,TAU=6.28318530718,sin=Math.sin,cos=Math.cos,exp=Math.exp;
 const FEST=[],wink=a=>Math.atan2(sin(a),cos(a));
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
 const P=(Z,o)=>{Z=Z.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]=o[k][i];return Z},                     // Teile ersetzen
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
  const neuH=art==='hit'&&h.art!=='hit',dt=Math.max(0,Math.min(5,tk-h.k));if((fl>h.fl||neuH)&&tk-h.t>3&&art!=='ko'){const k=typeof WUCHT!=='undefined'&&WUCHT.von?WUCHT.von(p):null;h.px=-1;h.pz=0;if(k&&k!==p){const a=Math.atan2((p.y-k.y)*1.25,p.x-k.x)-S.a;h.px=cos(a);h.pz=sin(a)}
   h.f=Math.min(1.35,.7+Math.max(0,((h.hp??leb)-leb)/(p.maxhp||1))*5);if(neuH)h.f=Math.max(1,h.f);h.R=h.O&&tk-h.k<4?h.O:null;h.t=tk}
  h.fl=fl;h.hp=leb;h.k=tk;h.art=art;const t=tk-h.t;h.a+=((art==='steh'||art==='hit'?1:art==='lauf'?.35:0)-h.a)*(1-Math.pow(.75,dt));
  if(t>(v.o.lang||34)||art==='ko'){h.O=null;return Z}
  const Q=Z.slice();v.o.schlag(Q,t,h.px,h.pz,h.f,h.a);if(!h.O)h.O=new Float64Array(N);const r=h.R?Math.max(0,1-t/8):0;if(h.R===h.O)h.R=h.O.slice();for(let i=0;i<N;i++){let d=Q[i]-Z[i];if(r>0)d+=h.R[i]*r*r;h.O[i]=d;Q[i]=Z[i]+d}return Q}
 function haken(c){const b0=BEW[c];if(!b0||b0.bwg)return;ALT[c]=b0;
  const f=(art,p,S,w)=>{const m=ZW?ZW[p.slot]:AK,nr=m&&m[c+':'+art],v=nr&&V[nr],tk=w.tk;
   const hv=m&&V[m[c+':hit']];S.bwTr=hv?1:0;if(hv&&!v&&!S.bwA)S.bwA=1;
   if(!v&&!S.bwA){return b0(art,p,S,w)}
   const Z0=b0(art,p,S,w);if(!Z0){S.bwA=S.bwR=S.bwB=0;return Z0}const r0=S.bwR||0,b1=S.bwB||0;S.bwR=S.bwB=undefined;
   const wechsel=S.bwArt!==art||S.bwT!==S.t0||S.bwN!==S.nr;let Z=Z0;
   if(wechsel){S.bwVor=S.bwArt;S.bwArt=art;S.bwT=S.t0;S.bwN=S.nr}
   const hq=art==='steh'&&m&&S.bwVor!=='steh'&&V[m[c+':'+S.bwVor]],halt=hq&&hq.o.halt&&tk-(S.t0||0)<(hq.o.haltT||24)?hq:null;   // Anhalten gehoert zur Bewegung davor
   const xx=()=>{const q=p.mv||{s:5,a:4,r:9};return{Z0,Z:Z0,I:grund(c),art,p,S,w,k:p.at,t:tk-(S.t0||0),tk,dt:Math.max(0,Math.min(5,tk-(S.bwK??tk))),s:q.s,e:q.s+(q.a||0)+(q.r||0),nr:S.nr,vor:S.bwVor,ci:c,alt:b0}};S.bwG=0;
   if(v){const X=xx();Z=v.f(X)||Z0;S.bwG=v.o.gang?1:0}
   if(halt){const X=xx();X.Z=X.Z0=Z;Z=halt.o.halt(X)||Z;S.bwG=1}
   // Uebergang mit Schwung: beim Wechsel wird der Abstand zur zuletzt gezeigten Haltung samt Tempo gemerkt und laeuft weich aus (statt aus dem Stand zu ueberblenden)
   if(wechsel&&S.von){const a=S.von,b=S.bwL,D=S.bwD||(S.bwD=new Float64Array(N)),G=S.bwV||(S.bwV=new Float64Array(N)),st=S.bwH&&S.bwH.O,tr=!st&&!!b&&b!==a&&art!=='ko';for(let i=0;i<N;i++){D[i]=a[i]-Z[i]-(st?st[i]:0);if(i===O.y)D[i]=wink(D[i]);G[i]=tr?klemm((a[i]-b[i])*.8,-2,2):0}
    let u=v&&v.o.ueb||(S.bwA&&S.bwU)||6;if(typeof u==='function')u=u(p);S.bwW=2.6/u;S.von=null;S.bwE=tk+u*2.4;S.bwK=tk}
   if(S.bwE>tk&&S.bwD){const D=S.bwD,G=S.bwV,o=S.bwW,dt=Math.max(0,Math.min(5,tk-(S.bwK??tk)));
    for(let q=0;q<dt;q++)for(let i=0;i<N;i++){G[i]=(G[i]-o*o*D[i])/(1+2*o+o*o);D[i]+=G[i]}
    const r=klemm((S.bwE-tk)/4,0,1);Z=Z.slice();for(let i=0;i<N;i++)Z[i]+=D[i]*r;
   }else if(!v)S.bwA=0;
   // Drehung der ganzen Figur (S.bwR) und Klinge im Boden (S.bwB): setzt sie gerade niemand, laufen sie weich aus
   if(S.bwR===undefined){const q=wink(r0)*Math.pow(.72,Math.max(0,Math.min(5,tk-(S.bwK??tk))));S.bwR=Math.abs(q)<.02?0:q;if(S.bwR)S.bwA=1}
   if(S.bwB===undefined){S.bwB=b1>.3?b1*.6:0}
   if(v){S.bwA=1;S.bwU=v.o.aus||9}
   if(hv)Z=stoss(hv,Z,art,p,S,tk,c,b0);
   S.bwK=tk;S.bwL=S.v;return Z};
  f.bwg=1;if(b0.schliff)f.schliff=1;BEW[c]=f}
 // o: halt(X) = Anhalten nach dem Laufen (haltT Bilder lang), ueb = Bilder fuer den Uebergang hinein, aus = hinaus, gang = regelt Anlaufen und Anhalten selbst (GEFUEHL 336 haelt sich dann heraus)
 function neu(nr,ci,art,f,text,o={}){V[nr]={nr,ci:[].concat(ci),art:[].concat(art),f,text:text||'',o};for(const c of V[nr].ci)haken(c);if(FEST.includes(nr)||WAHL.includes(nr))ordne()}
 return{V,FEST,O,N,GR,P,plus,wipp,huegel,stufe,bahn,feder,beine,fuesse,tritt,leben,grund,VOR,OHNE,TAU,W,neu,setze,ordne,get wahl(){return WAHL.slice()},get aktiv(){return AK},zwang(m){if(!m){ZW=null;return}ZW={};for(const s in m)ZW[s]=plan(teile(m[s]))}}})();
