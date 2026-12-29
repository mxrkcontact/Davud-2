// Fallen Thrones - ANGRIFF: weite, weiche Schlaege mit echter Waffenspur. NUR BILD, Treffer, Schaden, Reichweite und Dauer bleiben
// =====================================================================================
// STANDARD (Wahl des Nutzers vom 29.12.2026): 'beste' = je Held die empfohlene Bewegung, dazu HALT-2 und DIREKT, die Kamera bleibt wie frueher (ansicht 0).
// ALLES AUS wie in Version 73: ?angriffe=0 (gemerkt in davud_angriffe), wieder an: ?angriffe=1. Beides loescht die einzelnen Schalter.
// Andere Fassung: ?schwung=VORGATH-2,KAEL-1 (nur diese, der Rest wie 73) oder ?schwung=beste, Speicher davud_schwung. ?schwung= ohne Wert: keine.
// Im Spiel: AG3.setze('VORGATH-1'), AG3.setze('VORGATH-1',false), AG3.setze('beste'). Gilt nur im SURVIVAL und 3 GEGEN 3, nie in WELLEN und DUELL.
// Aufbau: Die Vorschlaege stehen in angriff3d_*.js. Sie haengen sich als BWG-Bewegungen ein (bewegung3d.js), aktiv sind sie nur ueber ordne() hier.
// Statt Haende von Pose zu Pose zu schieben, laufen Hand und Klinge auf einem KREISBOGEN um die Schulter: Huefte zieht an, Brust folgt, Hand folgt, Klinge peitscht nach.
// Figur: x vorn, y hoch, z rechts (Waffenhand). Bogen: Ebene f (Grad, 0 = von rechts, 90 = von oben, 180 = von links, -40 = von unten rechts), Winkel in Bogenmass, 0 = genau aufs Ziel
const AG3=(()=>{
 if(typeof BWG==='undefined'||!BWG)return null;
 const{O,P,bahn,fuesse,tritt,huegel,stufe,grund}=BWG,W=BWG.W,{klemm,rot,weich}=W,N=O.s+3,sin=Math.sin,cos=Math.cos,PI=Math.PI,TAU=PI*2;
 const NAMEN={0:'MORVAK',1:'BRAKK',2:'VORGATH',3:'KAEL',4:'ULRIC',5:'MALACHAR',7:'SERAPHINE',8:'VOLTAR',9:'SYLVA',10:'ZEPHIRA',13:'RIMOR',14:'NELL',15:'TOVA',16:'ESKARON'};
 // Meine Empfehlung je Held (Hauptattacke), dazu Spezial und Ultimate: die Bewegungsdateien tragen sich ein
 const BESTE=[],TEXT={},SPUR={};
 // ---------------------------------------------------------- SCHALTER
 let WAHL=[];const nr0=n=>String(n).toUpperCase().replace(/[^A-Z0-9]/g,'');
 const lies=t=>{const L=String(t||'').split(/[,; ]+/).filter(Boolean).map(nr0);return L};
 const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 try{const a=new URLSearchParams(location.search).get('angriffe');if(a==='0'||a==='1'){for(const k of['schwung','halt','direkt','ansicht'])localStorage.removeItem('davud_'+k);localStorage.setItem('davud_angriffe',a)}}catch(e){}
 {const q=new URLSearchParams(location.search),u=q.get('schwung');WAHL=lies(u!==null?u:LS('davud_schwung')??((q.get('angriffe')??LS('davud_angriffe'))==='0'?'':'beste'))}
 const liste=()=>{const L=[];for(const n of WAHL)if(n==='BESTE')L.push(...BESTE);else L.push(n);for(const n of L.slice())if(BWG.V[n+'F'])L.push(n+'F');return L};
 const hier=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!Wv.du&&typeof scene!=='undefined'&&scene==='arena';
 let AK=null,war=null,ALT={},zw=null;                                 // zw: {Platz:[Nummern]} nur fuer Filme
 // Bewegungen, die zu einer neuen Attacke gehoeren (attacken_neu.js, zum Beispiel Tovas Pandarolle), bleiben. Vorgaths Schlag 1 und 2 kommen von hier, seinen Wirbel legt effekte3d_attneu.js dazu
 const eigen=nr=>!!nr&&typeof NEUATT!=='undefined'&&Object.values(NEUATT.BEW).includes(nr);
 // In die laufende Auswahl der Bewegungen einhaengen und wieder heraus. Das Vorherige bleibt gemerkt
 function ordne(){const m=BWG.aktiv,an=hier()&&(WAHL.length>0);if(AK===m&&war===an)return;if(AK===m)for(const k in ALT)if(ALT[k]===undefined)delete m[k];else m[k]=ALT[k];
  ALT={};AK=m;war=an;if(!an)return;for(const nr of liste()){const v=BWG.V[nr];if(!v||!v.o.schwung)continue;for(const c of v.ci)for(const a of v.art){const k=c+':'+a;if(eigen(m[k])&&k!=='2:light')continue;if(!(k in ALT))ALT[k]=m[k];m[k]=nr}}}
 function setze(nr,an=true){const n=nr0(nr),v=BWG.V[n];WAHL=WAHL.filter(q=>q!==n&&!(an&&v&&BWG.V[q]&&BWG.V[q].ci.some(c=>v.ci.includes(c))&&BWG.V[q].art.some(a=>v.art.includes(a))));if(an)WAHL.push(n);if(AK)war=null,ordneNeu();try{localStorage.setItem('davud_schwung',WAHL.join())}catch(e){}}
 function ordneNeu(){const m=AK;if(m)for(const k in ALT)if(ALT[k]===undefined)delete m[k];else m[k]=ALT[k];ALT={};AK=null;ordne()}
 {const h0=H3D.hero;H3D.hero=function(){if(war!==hier()||AK!==BWG.aktiv)ordne();return h0.apply(this,arguments)}}
 // Was laeuft gerade bei dieser Figur? Nummer oder null
 const laeuft=(p,art)=>{const m=BWG.aktiv,c=p.ci,n=m[c+':'+art];return n&&BWG.V[n]&&BWG.V[n].o.schwung?n:null};
 // SPUREN: Waffenspur fuer die vorhandenen Bewegungen von Spezial und Ultimate (angriff3d_s.js), gehoert zu 'beste' oder einzeln ?schwung=SPUREN
 const DAZU={},dazu=(p,art)=>war&&(WAHL.includes('BESTE')||WAHL.includes('SPUREN'))&&DAZU[p.ci+':'+art]||null;
 // ---------------------------------------------------------- RECHNEN
 const nrm=(Z,o)=>{const l=Math.hypot(Z[o],Z[o+1],Z[o+2])||1;Z[o]/=l;Z[o+1]/=l;Z[o+2]/=l},th=Math.tanh;
 // Koerperraum (Wurzel) <-> Brustraum: Posen zaehlen Haende und Klingen von der gedrehten Brust aus
 const mal=(M,x,y,z)=>[x*M[0][0]+y*M[1][0]+z*M[2][0],x*M[0][1]+y*M[1][1]+z*M[2][1],x*M[0][2]+y*M[1][2]+z*M[2][2]],lam=(M,x,y,z)=>[M[0][0]*x+M[0][1]*y+M[0][2]*z,M[1][0]*x+M[1][1]*y+M[1][2]*z,M[2][0]*x+M[2][1]*y+M[2][2]*z];
 const welcher=(nr,n)=>(((nr-1)%n)+n)%n;                            // welcher der Schlaege ist dran: der erste nach dem Start ist immer Nummer 1
 const VEK=['R','L','W','E','N'],matr=Z=>[rot(Z[O.y],Z[O.y+1],Z[O.y+2]),rot(Z[O.c],Z[O.c+1],Z[O.c+2])];
 const aussen=(Z,nN)=>{Z=Z.slice();const[A,B]=matr(Z);for(const k of VEK){if(k==='N'&&nN)continue;const o=O[k],v=mal(B,Z[o],Z[o+1],Z[o+2]),w=mal(A,v[0],v[1],v[2]);Z[o]=w[0];Z[o+1]=w[1];Z[o+2]=w[2]}return Z};
 const innen=(Z,nN)=>{const[A,B]=matr(Z);for(const k of VEK){if(k==='N'&&nN)continue;const o=O[k],v=lam(A,Z[o],Z[o+1],Z[o+2]),w=lam(B,v[0],v[1],v[2]);Z[o]=w[0];Z[o+1]=w[1];Z[o+2]=w[2]}return Z};
 // Weiche Zahlenkurve durch [Zeit, Wert]: schwingt nie ueber, bleibt an Zwischenpunkten nicht stehen
 function kurve(K,t){const n=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(i<n-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],d=(b[1]-a[1])/h,u=(t-a[0])/h;
  const st=(l,m,r)=>{const p=(m[1]-l[1])/(m[0]-l[0]),q=(r[1]-m[1])/(r[0]-m[0]);return p*q>0?2*p*q/(p+q):0},m0=i>0&&!a[2]?st(K[i-1],a,b):0,m1=i<n-2&&!b[2]?st(a,b,K[i+2]):0,u2=u*u,u3=u2*u;
  const g=v=>Math.abs(v)>3*Math.abs(d)?Math.sign(v)*3*Math.abs(d):v;return(2*u3-3*u2+1)*a[1]+(u3-2*u2+u)*h*g(m0)+(3*u2-2*u3)*b[1]+(u3-u2)*h*g(m1)}
 // ---------------------------------------------------------- EIN SCHLAG
 // o = {f Ebene in Grad, n Neigung nach oben, a:[Hand ausgeholt, Klinge ausgeholt, Hand ausgeschwungen, Klinge ausgeschwungen], r:[Armlaenge ausgeholt, Treffer, ausgeschwungen], m:[vor,hoch,seit] Mitte des Bogens,
 //      t Versatz des Treffers in Bildern, vor Bilder vom Umkehrpunkt bis zum Treffer, nach Bilder bis ausgeschwungen, g wie weit sich der Koerper mitdreht, stich:[[vor,hoch,seit] ausgeholt, Treffer, danach, Klinge ausgeholt, Klinge Treffer, Klinge danach] statt Bogen}
 const zeit=(o,s)=>{const h=s+(o.t||0),v=o.vor||1.9,n=o.nach||5.4;return{h,A:h-v,F:h+n}};
 const winkel=(o,s,t,i)=>{const z=zeit(o,s),a=o.a,A=a[i],F=a[i+2],w=o.warte??.8;return kurve([[Math.min(0,z.A-3),A*w,1],[z.A,A,1],[z.h,0],[z.h+(z.F-z.h)*.42,F*.8],[z.F,F,1]],t)};
 const ebene=o=>{const f=(o.f||0)*PI/180,n=o.n||0,c=cos(n),s=sin(n);return{u:[c,s,0],v:[-s*sin(f),c*sin(f),cos(f)]}};
 // Hand und Klinge in den Koerperraum schreiben. h, w, e = Stellen in der Pose, sg = -1 fuer die linke Hand (Mitte des Bogens gespiegelt)
 function arm(Z,o,s,t,h,w,e,sg){
  if(o.stich){const z=zeit(o,s),S=o.stich,K=(a,b,c,i)=>kurve([[Math.min(0,z.A-3),b[i]+(a[i]-b[i])*(o.warte??.8),1],[z.A,a[i],1],[z.h,b[i],1],[z.h+1.4,b[i],1],[z.F+2,c[i],1]],t);for(let i=0;i<3;i++){Z[h+i]=K(S[0],S[1],S[2],i);if(w>=0&&S[3])Z[w+i]=K(S[3],S[4],S[5]||S[4],i)}if(w>=0&&S[3])nrm(Z,w);if(e>=0){const E=o.e||[0,1,0];for(let i=0;i<3;i++)Z[e+i]=E[i]}return}
  const{u,v}=ebene(o),a=winkel(o,s,t,0),b=winkel(o,s,t-(o.lag??.35),1),z=zeit(o,s),m=o.m||[0,1.4,2*sg],R=o.r||[10,13,10],r=kurve([[z.A,R[0],1],[z.h,R[1]],[z.F,R[2],1]],t);
  const ca=cos(a)*r,sa=sin(a)*r,cb=cos(b),sb=sin(b);for(let i=0;i<3;i++){Z[h+i]=m[i]+u[i]*ca+v[i]*sa;if(w>=0)Z[w+i]=u[i]*cb+v[i]*sb;if(e>=0)Z[e+i]=(o.dr||1)*(u[i]*sb-v[i]*cb)}}
 // Wie weit dreht und beugt sich der Koerper bei diesem Winkel
 const dreh=(o,s,t)=>{const z=zeit(o,s);if(o.stich){const q=o.dr??1;return[kurve([[Math.min(0,z.A-3),-.8,1],[z.A,-1,1],[z.h,.75],[z.h+2.4,1,1],[z.F+3,.7,1]],t)*(o.g??1)*q,0]}const f=(o.f||0)*PI/180,a=winkel(o,s,t,0),q=th(a/1.15),g=o.g??1;return[-q*cos(f)*g,-q*sin(f)*g]};
 // Koerper je Waffenart: Ausholen, Treffer, Ausschwingen (Abweichung von der Grundhaltung)
 const KOERPER={
  schwer:[{H:[-2.8,-2.4,1.4],n:[0,.02,0],A:[-7.4,0,6.2,0],B:[4.2,0,-5.8,0],s:[.93,0,0]},{H:[4.8,-3.6,-.3],n:[0,-.12,0],A:[-8.2,0,6,.55],B:[9.6,0,-5.6,0],s:[1.05,0,0]},{H:[4.6,-4.2,-1.6],n:[0,-.08,0],A:[-7.4,0,6,.75],B:[9.6,0,-5.6,0],s:[.96,0,0]}],
  flink:[{H:[-1.8,-3.6,.8],n:[0,0,0],A:[-7.6,0,4.8,.15],B:[3.6,0,-4.4,0],s:[.93,0,0]},{H:[5.4,-4.4,-.2],n:[0,-.14,0],A:[-9.2,0,4.8,.7],B:[9.6,0,-4.2,0],s:[1.05,0,0]},{H:[5.6,-4.8,-.8],n:[0,-.14,0],A:[-9,0,4.8,.8],B:[9.8,0,-4.2,0],s:[.98,0,0]}],
  wurf:[{H:[-3.4,-1.4,.8],n:[0,.04,0],A:[-7.2,0,5.6,0],B:[5,.8,-4.8,-.2],s:[1,0,0]},{H:[4.8,-2.4,-.2],n:[0,-.1,0],A:[-7.8,0,5.4,.6],B:[9.2,0,-4.8,0],s:[1.05,0,0]},{H:[4.8,-3.2,-.8],n:[0,-.12,0],A:[-7.4,0,5.4,.8],B:[9.2,0,-4.8,0],s:[.98,0,0]}]};
 const misch=(a,b)=>{if(!b)return a;const r=Object.assign({},a);for(const k in b)r[k]=b[k];return r};
 // ---------------------------------------------------------- EINE BEWEGUNG
 // neu('VORGATH-1',2,{art:'light', text, k:'schwer', L:[Schlag, Schlag], ...}). Schlag = {R:{...Bogen}, L:{...} zweite Hand, K:[A,T,F] Koerper dazu, frei, y dreht nur Huefte, B Beugen am Treffer,
 //   wirbel:[Umdrehungen, von, bis] (Bilder ab Treffer), sprung:[Hoehe, von, bis], fuss:'B' | 'A' tritt um, Lk:[[..],[..],[..]] freie linke Hand im Koerperraum, Nk: dritte Richtung}
 // o.spur = {c:[Rand, Farbe, dunkel], b Anfang der Klinge, e Ende, w Haelfte (Faust), l Laenge in Bildern}, o.fx(p,s,S,k,X) je Bild
 const LK=[[9,1,-6],[-1,-.6,-11.4],[-6,1.4,-10.6]];
 function posen(I,o,c){const K0=KOERPER[c.k||'schwer'];return[0,1,2].map(i=>P(I,misch(K0[i],o.K&&o.K[i])))}
 // Hauptattacke: der erste Schlag aus dem Stand hat nur 5 bis 8 Bilder bis zum Treffer. Darum holt jeder weiter aus (weit) und ist schneller in der Ausholhaltung (ueb), der Treffer bleibt, wo er ist
 const mehr=o=>o&&Object.assign({},o,o.a?{a:[Math.min(Math.max(o.a[0],2.7),o.a[0]*1.12),Math.min(Math.max(o.a[1],3.3),o.a[1]*1.1),o.a[2],o.a[3]]}:{},o.stich?{stich:o.stich.map((v,i)=>i?v:[v[0]<0?v[0]*1.25:v[0],v[1],v[2]])}:{},{warte:o.warte??.9});
 const weit=L=>L.map(o=>Object.assign({},o,{R:mehr(o.R),L:mehr(o.L)},o.K?{K:o.K.map((k,i)=>i||!k||!k.H||k.H[0]>=0?k:Object.assign({},k,{H:[k.H[0]*1.4-.4,k.H[1],k.H[2]]}))}:{}));
 function neu(nummer,ci,c){const nr=nr0(nummer),art=c.art||'light';if(art==='light'){c.L=weit(c.L);c.ueb=Math.min(c.ueb||3.4,2.1)}TEXT[nr]={nummer,ci,art,text:c.text};SPUR[nr]=c;if(c.beste)BESTE.push(nr);let KP=null;const nN=!!c.nN;
  const gestalt=(X,d,t,s,q)=>{                                         // Pose im KOERPERRAUM zum Zeitpunkt t
   const o=c.L[d],[A,T,F]=KP[d],h=s+(o.spaet||0),zf=(c.nach||5.4);let Z=bahn([[0,q],[h-1.9,A],[h,T],[h+zf*.5,F],[h+zf+1.4,F,'h']],t,[1,.5,.3,0,0,.5]);
   let g=0,b=0;const nimm=(a,m,m1)=>{const u=dreh(a,s,m1);g+=u[0]*m;b+=u[1]*m};const hl=o.R&&o.L&&(o.L.t||0)-(o.R.t||0)>2,mu=hl?stufe(t,s+(o.R.t||0)+1,s+(o.L.t||0)-1.4):0;
   const teil=v=>{g=b=0;if(!o.R&&o.L){nimm(o.L,1,t+v);return[g,b]}if(o.R)nimm(o.R,o.L&&!hl?1:1-mu,t+v);if(o.L&&(hl))nimm(Object.assign({},o.L),mu,t+v);return[g,b]};
   const[g1,b1]=teil(.9),[g2,b2]=teil(.4),G=o.dg??1;Z[O.y]+=(g1*.78*G)-X.I[O.y]*.6;Z[O.c]+=g2*.82*G-X.I[O.c]*.6;Z[O.y+1]+=.34*b1+(o.B||0)*.5;Z[O.c+1]+=.42*b2+(o.B||0)*.5;Z[O.n+1]-=.2*b2;Z[O.y+2]-=.08*g1;Z[O.c+2]-=.1*g2;Z[O.n]-=(g1+g2)*.12;
   if(o.R)arm(Z,o.R,s,t,O.R,o.R.stich&&!o.R.stich[3]?-1:O.W,O.E,1);
   else if(o.Rk)for(let i=0;i<3;i++)Z[O.R+i]=kurve([[0,o.Rk[0][i]*.9+.1*o.Rk[1][i],1],[h-1.6,o.Rk[0][i],1],[h,o.Rk[1][i]],[h+4,o.Rk[2][i],1]],t-.3);
   if(o.wk){const v=o.wk(t-h,t);for(let i=0;i<3;i++)Z[O.W+i]=v[i];const E=o.ek?o.ek(t-h,t):null;if(E)for(let i=0;i<3;i++)Z[O.E+i]=E[i]}
   if(o.L)arm(Z,o.L,s,t,O.L,c.zweite?O.N:-1,-1,-1);else if(o.Lk!==0){const k=o.Lk||LK;for(let i=0;i<3;i++)Z[O.L+i]=kurve([[0,k[0][i]*.9+.1*k[1][i],1],[h-1.6,k[0][i],1],[h,k[1][i]],[h+4,k[2][i],1]],t-.3)}
   if(o.Nk)for(let i=0;i<3;i++)Z[O.N+i]=kurve([[h-1.6,o.Nk[0][i],1],[h,o.Nk[1][i]],[h+4,o.Nk[2][i],1]],t);
   return Z};
  // Ausgeholte Haltung des Schlags d (fuer das Aufladen, angriff_halt.js): fertige Pose, nicht veraendern
  const HP={};c.hol=(ck,d)=>{const I=grund(ck);if(!I)return null;d=welcher(d,c.L.length);const id=ck+':'+d;if(HP[id])return HP[id];if(!KP)KP=c.L.map(o=>posen(I,o,c));const s=typeof AA!=='undefined'?AA.ZEIT(ck==='ek'?16:ck).s:6,Z=gestalt({I,ci:ck},d,s+(c.L[d].spaet||0)-1.9,s,I),W0=[Z[O.W],Z[O.W+1],Z[O.W+2]];nrm(Z,O.W);nrm(Z,O.E);if(!nN&&!c.nR)nrm(Z,O.N);innen(Z,nN);if(c.griffN!==undefined){Z[O.N]=c.griffN;Z[O.N+1]=0;Z[O.N+2]=.05}return HP[id]={Z,W:W0,frei:c.L[d].frei?1:0,kopf:c.kopf}};
  BWG.neu(nr,ci,art,X=>{if(!KP){KP=c.L.map(o=>posen(X.I,o,c));}if(!c.IA||c.IAc!==X.ci){c.IA=aussen(X.I,nN);c.IAc=X.ci}
   const n=c.L.length,d=welcher(X.nr,n),o=c.L[d],{k,s,e}=X,h=s+(o.spaet||0),J=X.I;let Z=gestalt(X,d,k,s,J);
   // Zurueck: der Schwung laeuft aus und wird gleich zum Ausholen fuer den naechsten Schlag
   const t0=h+(c.nach||5.4)+(c.steht||1),t1=Math.max(t0+4,e+1);if(k>t0&&c.weiter!==0){const Q=gestalt(X,(d+1)%n,0,s,KP[(d+1)%n][0]),R=c.IA,w=c.weiter??.6,u=stufe(k,t0,t1),M=new Array(N);for(let i=0;i<N;i++){const z=R[i]+(Q[i]-R[i])*w;M[i]=Z[i]+(z-Z[i])*u}
    // Hand im Bogen zurueck, nicht durch die Brust: auf halbem Weg etwas weiter vorn
    const hu=sin(u*PI);M[O.R]+=3.4*hu;if(o.L)M[O.L]+=3*hu;if(o.wk){const v=o.wk(k-h,k);for(let i=0;i<3;i++)M[O.W+i]=v[i]+(R[O.W+i]-v[i])*u}Z=M}
   if(c.kopf)X.S.agK=[Z[O.W],Z[O.W+1],Z[O.W+2],stufe(k,.4,2.8)*(1-stufe(k,h+7,Math.max(h+12,e-1))),tick];
   nrm(Z,O.W);nrm(Z,O.E);if(!nN&&!c.nR)nrm(Z,O.N);innen(Z,nN);
   if(c.griffN!==undefined){Z[O.N]=c.griffN;Z[O.N+1]=0;Z[O.N+2]=.05}
   if(o.frei!==undefined)X.S.frei=o.frei?stufe(k,1,4)*(1-stufe(k,e-8,e-1)):0;
   if(o.fuss){tritt(Z,o.fuss,k,h-4.6,h-.2,c.hf||2.6);tritt(Z,o.fuss,k,e-11,e,1.5)}
   if(o.wirbel){const[w,a,b]=o.wirbel;X.S.bwR=w*TAU*kurve([[h+a,0,1],[h+(a+b)*.42,.5],[h+b,1,1]],k)}
   if(o.sprung){const[H,a,b]=o.sprung,u=klemm((k-h-a)/(b-a),0,1),y=4*u*(1-u)*H;Z[O.s+2]+=y;if(y>.3){const q=Math.min(1,y/H*1.4);Z[O.A+1]+=2.4*q;Z[O.B+1]+=3.2*q;Z[O.A+3]+=.5*q}const l=huegel(k,h+b-1,h+b+7);Z[O.H+1]-=2.6*l;Z[O.s]-=.09*l}
   if(o.tief)X.S.bwB=o.tief*huegel(k,h-.6,h+8);
   if(o.ex)Z=o.ex(X,Z,k-h,k)||Z;if(c.ex)Z=c.ex(X,Z,k-h,d)||Z;
   const f=c.f||[7,4,5];return o.wirbel||o.sprung&&k>h+o.sprung[1]&&k<h+o.sprung[2]?Z:fuesse(X,Z,f[0],f[1],f[2])},c.text,{ueb:c.ueb||3.4,aus:c.aus||15,schwung:1,halt:X=>{const u=1-stufe(X.t,3,24);if(X.S.frei)X.S.frei*=.8;return u>0?BWG.tritt(X.Z.slice(),'A',X.t,8,20,1.4):null},haltT:24})}
 // Richtung der Kette fuer Rimors Kopf (helden3d_neu5.js fragt hier nach), null = der gewohnte Umlauf
 const kopf=p=>{const nr=laeuft(p,p.act==='special'?'special':'light');if(!nr||!SPUR[nr].kopf)return null;const S=H3D.zustand(p.slot),v=S&&S.agK;if(!v||tick-v[4]>3)return null;const l=Math.max(.03,Math.hypot(v[0],v[2]));return{q:Math.atan2(v[2],v[0]),h:v[1]/l,w:v[3]}};
 // Derselbe Schlag mit der anderen Seite (Faeuste, Tatzen)
 const spm=a=>a.map((v,i)=>i===2?-v:v),spB=o=>o&&Object.assign({},o,{f:180-(o.f||0),m:spm(o.m||[0,1.4,2])},o.stich?{stich:o.stich.map(spm),dr:-(o.dr??1)}:{}),spK=k=>{const r=Object.assign({},k);for(const j of['y','c'])if(k[j])r[j]=[-k[j][0],k[j][1],-k[j][2]];if(k.H)r.H=spm(k.H);if(k.n)r.n=[-k.n[0],k.n[1],-k.n[2]];if(k.B)r.A=[k.B[0],k.B[1],-k.B[2],k.B[3]];if(k.A)r.B=[k.A[0],k.A[1],-k.A[2],k.A[3]];return r};
 const spiegel=o=>Object.assign({},o,{R:spB(o.L),L:spB(o.R),Lk:o.Rk?o.Rk.map(spm):o.R&&o.L?o.Lk:undefined,Rk:o.Lk?o.Lk.map(spm):undefined,K:o.K&&o.K.map(spK),fuss:o.fuss&&(o.fuss==='A'?'B':'A'),wirbel:o.wirbel&&[-o.wirbel[0],o.wirbel[1],o.wirbel[2]]});
 // ---------------------------------------------------------- WAFFENSPUR: ein Band, das wirklich hinter der Klinge herlaeuft (ein Netz und ein Aufruf fuer alle)
 const NB=14,ML=12,UT=6,NQ=NB*ML*UT;let geo=null,mesh=null,pos,uvs,c1,c2,fein=1;const BAND=new Map(),MELD=new Map();
 const VS='attribute vec4 u;attribute vec3 ca;attribute vec3 cb;varying vec4 vU;varying vec3 vA;varying vec3 vB;void main(){vU=u;vA=ca;vB=cb;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  FS=`varying vec4 vU;varying vec3 vA;varying vec3 vB;void main(){float a=clamp(vU.x,0.,1.),v=vU.y,d=vU.w;
   float in0=vU.z>.5?0.:a*.88,q;if(vU.z>.5){q=1.-abs(v*2.-1.)/max(.02,1.-a*.92);}else q=(v-in0)/max(.02,1.-in0);if(q<0.)discard;
   float e=fwidth(q)+.001;float k1=smoothstep(.3-e,.3+e,q),k2=smoothstep(.84-e,.84+e,q+(vU.z>.5?.12:.0)-a*.2);
   float st=smoothstep(.0,.12,sin(v*46.)*.5+.5+(.62-a)*1.6);
   vec3 c=mix(vB,vA,k1);c=mix(c,vec3(1.),k2*.92);float al=mix(.3,.7,k1);al=mix(al,.9,k2)*st*(1.-smoothstep(.3,.96,a))*smoothstep(0.,e*1.5,q)*d;if(al<.012)discard;gl_FragColor=vec4(c,al);
   #include <colorspace_fragment>
  }`;
 if(typeof FX3!=='undefined'){
  const h0=FX3.held;FX3.held=function(p,s,S,art,o){h0.apply(this,arguments);const nr=laeuft(p,art);if(!nr){const d=dazu(p,art);if(d)MELD.set(p.slot,{p,s,S,c:{spur:d,L:[1]},nr:'D'+art,k:p.mv?p.at:tick-(S.t0||0),h:p.mv&&!d.frei?p.mv.s:0,e:30,t:tick});return}const c=SPUR[nr];if(c&&c.fx)try{c.fx(p,s,S,p.at,o,FX3.W)}catch(e){}
   if(c&&c.spur)MELD.set(p.slot,{p,s,S,c,nr,k:p.at,h:p.mv?p.mv.s:6,e:p.mv?p.mv.s+p.mv.a+p.mv.r:30,t:tick})};
  const probe=(m,w)=>{if(w.pkt)return w.pkt(m);const s=m.s,b=w.hand==='L'?(w.kn||44):15,c=m.c.spur;if(w.faust){const f=s.faust&&s.faust[w.hand==='L'?1:0],B=f?null:s.bones[w.hand==='L'?8:5].matrixWorld.elements,q=f||[B[12]+B[4]*5,B[13]+B[5]*5,B[14]+B[6]*5],r=w.faust;if(w.rad){const c=s.bones[1].matrixWorld.elements,x=q[0]-c[12],y=q[1]-c[13],z=q[2]-c[14],l=Math.hypot(x,y,z)||1,u=w.rad[0]/l,v=w.rad[1]/l;return[q[0]+x*u,q[1]+y*u,q[2]+z*u,q[0]+x*v,q[1]+y*v,q[2]+z*v]}return[q[0],q[1]-r,q[2],q[0],q[1]+r,q[2]]}
   const e=s.bones[b].matrixWorld.elements,y1=w.e??c.e??34,yb=w.b??c.b??8,y0=yb+(y1-yb)*(c.rund||w.rund?.42:.22),x=w.x||0;return[e[12]+e[4]*y0+e[0]*x,e[13]+e[5]*y0+e[1]*x,e[14]+e[6]*y0+e[2]*x,e[12]+e[4]*y1+e[0]*x,e[13]+e[5]*y1+e[1]*x,e[14]+e[6]*y1+e[2]*x]};
  const baue=(T,sc,q)=>{fein=q?UT:3;geo=new T.BufferGeometry();const n=NQ*2+NB*2;pos=new Float32Array(n*3);uvs=new Float32Array(n*4);c1=new Float32Array(n*3);c2=new Float32Array(n*3);const dy=a=>a.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',dy(new T.BufferAttribute(pos,3)));geo.setAttribute('u',dy(new T.BufferAttribute(uvs,4)));geo.setAttribute('ca',dy(new T.BufferAttribute(c1,3)));geo.setAttribute('cb',dy(new T.BufferAttribute(c2,3)));geo.setIndex(new T.BufferAttribute(new Uint16Array(NQ*6),1));geo.setDrawRange(0,0);
   mesh=new T.Mesh(geo,new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:T.DoubleSide}));mesh.frustumCulled=false;mesh.renderOrder=3.6;mesh.visible=false;mesh.onBeforeRender=(r,s,k)=>{const e=k.matrixWorld.elements;BL[0]=e[8];BL[1]=e[9];BL[2]=e[10]};sc.add(mesh);FA=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};FC={}};
  // Liegt das Band hochkant zur Kamera, waere es unsichtbar: dann bekommt es quer zum Blick eine Mindestbreite (BL = Blickrichtung)
  const BL=[0,.7,.7],TA=[0,0,0];
  const breit=(b,Q,j,t,v)=>{const m=Q.length,f=(i,x)=>{const a=Q[Math.max(0,i-1)].v,c=Q[Math.min(m-1,i+1)].v;return a[x]+a[x+3]-c[x]-c[x+3]};for(let x=0;x<3;x++)TA[x]=f(j,x)*(1-t)+f(Math.min(m-1,j+1),x)*t;
   let nx=BL[1]*TA[2]-BL[2]*TA[1],ny=BL[2]*TA[0]-BL[0]*TA[2],nz=BL[0]*TA[1]-BL[1]*TA[0];const l=Math.hypot(nx,ny,nz);if(l<.5)return;nx/=l;ny/=l;nz/=l;const o=v*3,wx=pos[o+3]-pos[o],wy=pos[o+4]-pos[o+1],wz=pos[o+5]-pos[o+2],L=Math.hypot(wx,wy,wz)||1,s=(wx*nx+wy*ny+wz*nz)/L,min=b.w.faust?.75:.42;
   if(!b.sg)b.sg=s<0?-1:1;const q=s*b.sg;if(q>=min||q<-min)return;const d=(min-q)*L*.5*b.sg;pos[o]-=nx*d;pos[o+1]-=ny*d;pos[o+2]-=nz*d;pos[o+3]+=nx*d;pos[o+4]+=ny*d;pos[o+5]+=nz*d};
  let FA=null,FC={};const farbe=h=>FC[h]||(FC[h]=FA(h)),cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  // Ruhige Spuren: Rundum-Schwuenge schmaler, durchsichtiger und kuerzer, im SURVIVAL (viele Monster) alles noch einmal leiser
  const je=n=>{if(!geo)return;const leiser=typeof Wv!=='undefined'&&Wv&&Wv.srv?.8:1;
   for(const[sl,m]of MELD){if(tick-m.t>2||m.p.gone){MELD.delete(sl);continue}const L=m.c.spur.w||[{hand:'R'}],d=welcher(m.S.nr,m.c.L.length);
    L.forEach((w,i)=>{if(w.nur!==undefined&&w.nur!==d)return;const a=m.h+(w.von??-1.6),z=m.h+(w.bis??5),key=sl+':'+i;let b=BAND.get(key);if(m.k<a-1.2||m.k>z){return}if(!b||b.s!==m.S.t0||b.nr!==m.nr){if(b)BAND.set(key+'a',b);b={s:m.S.t0,nr:m.nr,q:[],w,c:m.c.spur,d:1};BAND.set(key,b)}
     if(b.k!==m.k){b.k=m.k;b.q.unshift({v:probe(m,w),a:0,o:[m.S.x,m.S.z]});if(b.q.length>ML)b.q.length=ML}})}
   let nv=0,ni=0;const ix=geo.index.array;
   for(const[key,b]of BAND){const ru=b.c.rund||b.w.rund,l=(b.c.l||9)*(ru?.72:.88),dk=(b.w.d??1)*(ru?.72:.9)*leiser;let i=0;for(const q of b.q){if(!(i===0&&q.a===0&&b.k!==undefined&&b.fr!==b.k))q.a+=n;i++}b.fr=b.k;while(b.q.length&&b.q[b.q.length-1].a>=l)b.q.pop();const Q=b.q,m=Q.length;if(!m){BAND.delete(key);continue}if(m<2||nv>NQ*2-ML*UT*2)continue;
    if(b.c.rund||b.w.rund)for(let j=0;j<m;j++){const q=Q[j];if(!q.z)q.z=[0,0,0,0,0,0];for(let s=0;s<6;s+=3){const x=q.v[s]-q.o[0],z=q.v[s+2]-q.o[1];let a=Math.atan2(z,x);if(j){const p=Q[j-1].z[s];a=p+Math.atan2(sin(a-p),cos(a-p))}q.z[s]=a;q.z[s+1]=q.v[s+1];q.z[s+2]=Math.hypot(x,z)}}const F=(b.w.c||b.c.c),A=farbe(F[0]),B=farbe(F[1]),art=b.w.faust?1:0,v0=nv;for(let j=0;j<m-1;j++){const f=ru?'z':'v',a=Q[Math.max(0,j-1)][f],c=Q[j][f],d=Q[j+1][f],e=Q[Math.min(m-1,j+2)][f];for(let u=0;u<fein+(j===m-2?1:0);u++){const t=u/fein,al=(Q[j].a+(Q[j+1].a-Q[j].a)*t)/l;for(let s=0;s<2;s++){for(let x=0;x<3;x++){pos[nv*3+x]=cr(a[s*3+x],c[s*3+x],d[s*3+x],e[s*3+x],t);c1[nv*3+x]=A[x];c2[nv*3+x]=B[x]}if(ru){const w=pos[nv*3],r=pos[nv*3+2],o=Q[j].o,o2=Q[j+1].o;pos[nv*3]=o[0]+(o2[0]-o[0])*t+cos(w)*r;pos[nv*3+2]=o[1]+(o2[1]-o[1])*t+sin(w)*r}uvs[nv*4]=Math.max(al,.999*(j+t)/(m-1+.001)*.9);uvs[nv*4+1]=s;uvs[nv*4+2]=art;uvs[nv*4+3]=dk;nv++}breit(b,Q,j,t,nv-2)}}
    for(let i=v0;i<nv-3;i+=2){ix[ni++]=i;ix[ni++]=i+1;ix[ni++]=i+2;ix[ni++]=i+1;ix[ni++]=i+3;ix[ni++]=i+2}}
   mesh.visible=ni>0;geo.setDrawRange(0,ni);if(ni){for(const k of['position','u','ca','cb']){const a=geo.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,nv*a.itemSize);a.needsUpdate=true}geo.index.clearUpdateRanges();geo.index.addUpdateRange(0,ni);geo.index.needsUpdate=true}};
  FX3.TEIL.push({netze:baue,je,weg(sc){if(mesh&&(!sc||mesh.parent===sc||!mesh.parent)){mesh.parent&&mesh.parent.remove(mesh);geo.dispose();mesh.material.dispose();mesh=geo=null}BAND.clear();MELD.clear()}});
  // Der alte Faecher zeigt weiter die Trefferflaeche, aber leiser: die Klinge zieht jetzt ihre eigene Spur
  const e0=execEvent;execEvent=function(e){if(e.k==='arc'&&war&&typeof Wv!=='undefined'&&Wv&&Wv.P){const p=Wv.P.find(q=>q&&!q.gone&&Math.abs(q.x-e.x)<3&&Math.abs(q.y-14-e.y)<3);if(p&&laeuft(p,'light')&&SPUR[laeuft(p,'light')].leise!==0){const a=arguments;return FX3.leise({d:.42,n:1},()=>e0.apply(this,a))}}return e0.apply(this,arguments)}}
 return{neu,kopf,DAZU,setze,welcher,spiegel,ordne,ordneNeu,laeuft,BESTE,TEXT,NAMEN,SPUR,KOERPER,kurve,stufe,huegel,aussen,innen,hier,O,get wahl(){return WAHL.slice()},nimm(L){WAHL=[].concat(L).map(nr0);war=null;ordneNeu()},get baender(){return BAND.size},get netz(){return mesh}}})();
