// Fallen Thrones - GEFUEHL: die Helden-Figuren im 3 gegen 3 leben (Ideen 332 bis 342). NUR BILD, nie Spielregel
// =====================================================================================
// Haengt sich in helden3d_neu.js ein (bau: Teile anlegen, pose: GEF.gesicht ...). Gelesen wird nur, was jedes Geraet hat
// (p.act, p.at, p.flash, p.down, p.aim, p.amo, Ort), darum sieht der Gast dasselbe wie der Host.
// Varianten zum Vergleichen: URL ?g1=a (Punkt 1 = 332 Gesichter, 2 = 334 Oberkoerper, 3 = 335 Treffer, 4 = 339 Zustand, 5 = 336 Laufen, 6 = 337 Gesten, 7 = 342 Tode)
// oder localStorage davud_gefuehl = {"g1":"a",...}. Ohne Angabe gilt die Empfehlung in STD. Im Spiel umschalten: GEF.setze(1,'c').
const GEF=(()=>{
 if(typeof H3N==='undefined'||!H3N)return null;
 const W=H3N.W,{HD,BRR,BRL,MUN,KOA,KOB,add,sub,mul,ap,mm,klemm,mix}=W,S2=[-1,1];
 // ---------------------------------------------------------- SCHALTER
 const STD={g1:'b',g2:'b',g3:'b',g4:'b',g5:'b',g6:'b',g7:'b'},VAR={};
 let LS={};try{LS=JSON.parse(localStorage.getItem('davud_gefuehl')||'{}')||{}}catch(e){LS={}}
 const URLP=new URLSearchParams(location.search);
 for(const k in STD)VAR[k]=URLP.get(k)||LS[k]||STD[k];
 const v=n=>VAR['g'+n];
 function setze(n,w){VAR['g'+n]=w;LS['g'+n]=w;try{localStorage.setItem('davud_gefuehl',JSON.stringify(LS))}catch(e){}}

 // ---------------------------------------------------------- 332 GESICHT: Teile bauen
 // GT[ci]: eigene Angaben je Held, wo die Augen nicht ueber blick/auge kommen oder etwas fehlen soll.
 //  au [[z,y,w,h], E] Augen (rechte Seite, links gespiegelt) | braue false = keine neuen Brauen | bdy Abstand Braue ueber Auge (in Augenhoehen) | bc Farbe der Braue
 //  mund false = kein Mund | my, mw Hoehe und halbe Breite des Mundes | maske: Brauen als dunkle Augenschnitte (Sack, Schaedel, Helm)
 const GT={
  2:{au:[[3.1,7.2,.75,.6],{x:-.4,y:6.4,z:0,rx:6.6,ry:5.8,rz:5.4}],mund:false},              // Vorgath: Stier, Glutaugen ohne Lid, Brauen schon da, Maul unter der Schnauze
  5:{au:[[3.1,8.1,.8,.9],{x:-.6,y:8,z:0,rx:6.2,ry:4.9,rz:5.2}],mund:false},                 // Malachar: Schaedel, Glutaugen, Brauenwulst schon da
  11:{au:[[3.1,8.6,.75,.75],{x:-.4,y:6.8,z:0,rx:7.6,ry:6.2,rz:6.6}],mund:false},              // Ogruk: Wildschwein, Glutaugen, Brauen schon da
  12:{au:[[2.2,5.9,.75,.85],{x:.3,y:5.4,z:0,rx:5.7,ry:6.1,rz:5.4}],maske:1,bc:'#1a0c06',my:2.6,mw:2.2},   // Gretje: Sack, Augenschnitte statt Brauen, der Naht-Mund reisst auf
  13:{au:[[1.5,-6.1,.6,.7],{x:4.8,y:-6.6,z:-.4,rx:4.4,ry:4.54,rz:3.99}],braue:false,my:-8.3,mw:1.3},   // Rimor: Kopf an der Kette (GEF.folge), Brauen schon da
  15:{mE:{x:5.6,y:2.8,z:0,rx:3.6,ry:2.6,rz:3.2},my:1.1,mw:1.25}};                           // Tova: Mund an der Schnauze
 const on3=(E,z,y,d)=>{const u=(y-E.y)/E.ry,q=(z-(E.z||0))/E.rz;return[E.x+E.rx*Math.sqrt(Math.max(.01,1-u*u-q*q))+d,y,z]};
 let CI=null;
 function bau(ci,C,Wb){CI=ci;const R=W.GREC,T=GT[ci]||{};if(!R||T.aus)return;const band=W.band;if(!band)return;
  let L={};if(T.au){const[q,E]=T.au;for(const s of S2)L[s]={E,s,z:q[0],y:q[1],w:q[2],h:q[3],lid:T.bc}}else for(const a of R.au)if(!a.X0&&!L[a.s])L[a.s]=a;
  if(!L[1]||!L[-1])return;const E=L[1].E,z0=E.z||0,k0=W.K,g0=W.GL;W.GL=0;   // z0: Mitte des Kopfes (Rimor sitzt neben der Achse)
  // Brauen (oder Augenschnitte bei Masken): wandern mit dem Ausdruck
  if(!R.br&&T.braue!==false)for(const s of S2){const a=L[s],y=a.y+a.h*(T.bdy??1.25),w=a.w*(T.bw??1.08),h=a.h*(T.maske?.75:.42),z=a.z,c=T.bc||a.lid||'#2a1a14';W.K=W.bb(s);
   band(E,[[z0+s*(z-w),y+h*.8],[z0+s*z,y+h*1.25],[z0+s*(z+w),y+h*.6]],[[z0+s*(z-w),y-h*.4],[z0+s*z,y-h*.05],[z0+s*(z+w),y-h*.2]],T.maske?.62:.42,c)}
  // Mund: offen, mit Zaehnen; in Ruhe auf einen Punkt zusammengezogen (unsichtbar), oeffnet sich mit dem Ausdruck
  if(T.mund!==false){const M=T.mE||E,y=T.my??(E.y-E.ry*.5),w=T.mw??Math.max(1.1,L[1].z*.62),h=w*.62,U=[],D=[],Z=[],G=[],n=6;
   for(let i=0;i<=n;i++){const u=-1+2*i/n,q=1-u*u;U.push([z0+u*w,y+.25*u*u+h*q*.18]);Z.push([z0+u*w*.92,y+.25*u*u+h*q*.18-h*.2*q-.05]);D.push([z0+u*w,y+.25*u*u-h*q]);G.push([z0+u*w*.7,y+.25*u*u-h*q*.62])}
   W.K=MUN;band(M,U,D,.5,'#2a0810');band(M,U,Z,.62,'#f4eee2');band(M,G,D,.6,'#b8404c')}
  // K.o.-Augen: Kreuz (KOA) und Spirale (KOB), in Ruhe unsichtbar
  for(const s of S2){const a=L[s],cz=z0+s*a.z,cy=a.y,r=Math.max(a.w,a.h)*.85,t=r*.24;W.K=KOA;
   band(E,[[cz-r,cy+r+t],[cz+r,cy-r+t]],[[cz-r,cy+r-t],[cz+r,cy-r-t]],.9,'#1a0610');band(E,[[cz-r,cy-r+t],[cz+r,cy+r+t]],[[cz-r,cy-r-t],[cz+r,cy+r-t]],.92,'#1a0610');
   W.K=KOB;band(E,[[cz-r*1.05,cy],[cz,cy+r*1.05],[cz+r*1.05,cy]],[[cz-r*1.05,cy],[cz,cy-r*1.05],[cz+r*1.05,cy]],.82,'#f8f4ea');
   const A=[],B=[],m=14;for(let i=0;i<=m;i++){const th=i/m*11*s,rr=r*(.12+.88*i/m),c=Math.cos(th),d=Math.sin(th);A.push([cz+c*(rr+t*.5),cy+d*(rr+t*.5)]);B.push([cz+c*Math.max(0,rr-t*.5),cy+d*Math.max(0,rr-t*.5)])}band(E,A,B,.95,'#1a0610')}
  W.K=k0;W.GL=g0}
 // Mitte jeder Gesichtsgruppe (Drehpunkt), einmal je Form
 function mitte(g){const P=g.attributes.position,I=g.attributes.skinIndex;if(!P||!I)return;const M={};for(let i=0;i<P.count;i++){const b=I.getX(i);if(b<BRR||b>KOB)continue;const m=M[b]||(M[b]=[0,0,0,0]);m[0]+=P.getX(i);m[1]+=P.getY(i);m[2]+=P.getZ(i);m[3]++}
  const o={};for(const b in M){const m=M[b];o[b]=[m[0]/m[3],m[1]/m[3],m[2]/m[3]]}g.userData.gef=o;g.userData.gci=CI}

 // ---------------------------------------------------------- 332 GESICHT: Ausdruck je Bild
 // Ziel je Zustand: [Braue boese(+)/traurig(-), Braue hoch, Mund offen, Mund lacht(+)/schreit(-)]
 const AUS={ruhig:[0,0,0,1],grimmig:[1,-.25,.32,-1],schrei:[1,-.2,.95,-1],schmerz:[-1,.15,.62,-1],ko:[-.55,.35,.7,-1],lachen:[-.4,.6,1,1],traurig:[-.9,.05,.22,-1],dash:[.6,-.1,.18,-1]};
 const ANG={light:1,heavy:1,special:1,sturm:1};
 function ausdruck(p,S,art,tk){const fa=tk-(S.flT??-99);if(art==='ko')return'ko';if(art==='sieg')return'lachen';if(art==='verloren')return'traurig';if(art==='hit'||fa<14)return'schmerz';if(art==='ult')return'schrei';if(ANG[art])return'grimmig';if(art==='dash')return'dash';return'ruhig'}
 // affin: Teil i um seine Mitte c mit A verformen, um t schieben. Gemerkt in S.gL, damit GEF.folge es an einen anderen Kopf haengen kann (Rimors Kette)
 const affin=(x,i,A,c,t)=>{const o=add(sub(c,ap(A,c)),t||[0,0,0]);(x.S.gL||(x.S.gL={}))[i]=[A,o];x.setz(i,mm(x.Mk,A),add(x.ko,ap(x.Mk,o)))};
 function folge(x,F,O){const L=x.S&&x.S.gL;if(L)for(const i in L){const[A,o]=L[i];x.setz(+i,mm(F,A),add(O,ap(F,o)))}}
 const NUL=1e-3;let ZW=null,ZZ=null;   // ZW: Ausdruck fest vorgeben (nur zum Ansehen, GEF.zwang('lachen'))
 function gesicht(x){const g=x.s.mesh.geometry&&x.s.mesh.geometry.userData.gef;if(!g)return;const S=x.S,va=v(1),aus=ZW||ausdruck(x.p,S,x.art,x.tk),z=AUS[aus];
  if(!S.gx)S.gx=[0,0,0,1,0,0];const q=S.gx,kb=va==='a'?.5:va==='c'?1.2:1,km=va==='a'?(aus==='ko'||aus==='lachen'?.6:0):va==='c'?1.2:1,ziel=[z[0]*kb,z[1]*kb,z[2]*km,z[3],aus==='ko'&&va==='b'?1:0,aus==='ko'&&va==='c'?1:0];
  const f=1-Math.pow(aus==='schmerz'||aus==='ko'?.55:.72,x.dt);for(let i=0;i<6;i++)q[i]+=(ziel[i]-q[i])*f;
  // Brauen: um die eigene Mitte drehen (innen runter = boese), heben und senken
  for(const s of S2){const b=s>0?BRR:BRL,c=g[b];if(!c)continue;const th=-s*q[0]*.42,co=Math.cos(th),si=Math.sin(th);affin(x,b,[[1,0,0],[0,co,si],[0,-si,co]],c,[0,q[1]*1.3,0])}
  // Mund: Hoehe mit Vorzeichen (lacht oder schreit), Breite waechst mit
  {const c=g[MUN];if(c){const o=q[2],sy=o<.04?NUL:o*(q[3]>=0?1:-1)*(1+.08*Math.sin(x.tk*.5)*(aus==='lachen'?1:0)),sx=o<.04?NUL:.55+.45*o;affin(x,MUN,[[1,0,0],[0,sy,0],[0,0,sx]],c)}}
  for(const[b,i]of[[KOA,4],[KOB,5]]){const c=g[b];if(!c)continue;const e=q[i]<.05?NUL:q[i]*(i===5?1+.12*Math.sin(x.tk*.3):1);affin(x,b,[[e,0,0],[0,e,0],[0,0,e]],c)}}

 // ---------------------------------------------------------- 334 OBERKOERPER ZIELT BEIM LAUFEN
 // Huefte und Beine laufen in Laufrichtung (S.a), Brust, Kopf und Waffe schauen zum Ziel. Ziel = eigene Zielvorschau (STEUER.zielt, nur der eigene Held)
 // oder die Richtung der letzten Attacke (p.aim waehrend p.act = Attacke, das hat jedes Geraet). Ueber 90 Grad: rueckwaerts laufen (G2b, G2c)
 const O=W.OFS,PI=Math.PI,wink=a=>Math.atan2(Math.sin(a),Math.cos(a)),ATK={light:1,heavy:1,special:1,ult:1};
 const G2={a:{halt:0,huef:.2,flip:0,ber:1},b:{halt:72,huef:.22,flip:1,ber:1},c:{halt:150,huef:.35,flip:1,ber:1.5}};
 function eigen(p){return typeof mySlot==='function'&&p.slot===mySlot()}
 function zielW(p,S){if(ZZ&&p.slot===ZZ.slot)return S.a+ZZ.a;if(typeof STEUER==='undefined'||!STEUER.zielt||!eigen(p))return null;const z=STEUER.zielt();if(!z||z.ab||!(z.x||z.y))return null;return Math.atan2(z.y*1.25,z.x)}
 function oben(Z,art,p,S,w){const o=G2[v(2)]||G2.b,tk=w.tk;
  if(ATK[art]&&typeof p.aim==='number'){S.zA=p.aim;S.zT=tk}
  const lauf=art==='lauf'||art==='steh';let ang=null,ber=0;
  if(lauf&&!p.down){const e=zielW(p,S);if(e!==null){ang=e;ber=1}else if(o.halt&&S.zT!==undefined&&tk-S.zT<o.halt)ang=S.zA}
  // weich ein und aus: zu = Gewicht, zw = Winkel (folgt dem Ziel, springt nicht)
  if(S.zu===undefined){S.zu=0;S.zw=0;S.zb=0;S.zr=0;S.zk=tk}const dt=Math.max(0,Math.min(4,tk-S.zk));S.zk=tk;
  if(ang!==null){const d=wink(ang-S.a);S.zw=S.zu<.02?d:S.zw+wink(d-S.zw)*(1-Math.pow(.7,dt))}
  S.zu+=((ang!==null?1:0)-S.zu)*(1-Math.pow(ang!==null?.8:.9,dt));S.zb+=(ber-S.zb)*(1-Math.pow(.75,dt));
  if(S.zu<.01){S.zr=0;return Z}
  let tw=S.zw;const r0=S.zr;if(o.flip&&art==='lauf'){if(Math.abs(tw)>PI*.58)S.zr=1;else if(Math.abs(tw)<PI*.42)S.zr=0}else S.zr=0;
  if(S.zr!==r0&&S.v){S.von=S.v;S.vt=tk;S.vd=9}
  Z=Z.slice();
  if(S.zr){// rueckwaerts: ganze Figur dreht um, Fuesse tauschen, kuerzere Schritte mit mehr Kniehub
   const hx=Z[O.H],hz=Z[O.H+2];Z[O.H]=-hx;Z[O.H+2]=-hz;
   const A=Z.slice(O.A,O.A+4),B=Z.slice(O.B,O.B+4);for(const[F,i]of[[B,O.A],[A,O.B]]){Z[i]=-hx+(-F[0]+hx)*.72;Z[i+1]=F[1]*1.25+.2;Z[i+2]=-F[2];Z[i+3]=F[3]}
   tw=wink(tw-PI)}
  // Drehung um die Hochachse: Huefte ein wenig, Brust den Rest. Der Kopf ist frei im Raum, haengt aber zu 18 Prozent an Huefte und Brust (pose in helden3d_neu.js)
  const q=Math.max(-PI/2,Math.min(PI/2,tw))*S.zu,h=q*o.huef,dy=(S.zr?PI:0)-h,dc=h-q;Z[O.y]+=dy;Z[O.c]+=dc;Z[O.n]+=(S.zr?PI:0)-q-.18*(dy+dc);
  // Waffe bereit: Hand vor und hoch, Klinge schraeg nach vorn oben
  const b=S.zb*o.ber;if(b>.01){Z[O.R]+=1.6*b;Z[O.R+1]+=2.2*b;const W0=[Z[O.W],Z[O.W+1],Z[O.W+2]],L=Math.hypot(...W0)||1,u=Math.min(1,.55*b);for(let i=0;i<3;i++)Z[O.W+i]=W0[i]*(1-u)+[.55,.85,0][i]*L*u}
  return Z}
 // ---------------------------------------------------------- 335 TREFFER AUS DER RICHTUNG, BETAEUBUNG
 // Wer getroffen hat, weiss WUCHT.von (Host beim Treffer, Gast aus dem Schnappschuss). Neuer Treffer = p.flash steigt (wie in pose).
 // Stoss weg vom Angreifer: Koerper kippt, Kopf schnellt nach, Waffe sinkt; viel Leben weg (p.hp) = zwei Stolperschritte. Betaeubung (p.stun): taumeln
 const G3={a:{k:.6,kopf:.5,waffe:0,stol:99,dreh:0,stun:.5},b:{k:1,kopf:1,waffe:1,stol:.07,dreh:1,stun:1},c:{k:1.5,kopf:1.5,waffe:1.4,stol:.035,dreh:1.4,stun:1.5}};
 const fed=(f,z,k,d)=>{f[1]+=(z-f[0])*k;f[1]*=d;f[0]+=f[1]};
 function treffer(Z,art,p,S,w){const o=G3[v(3)]||G3.b,tk=w.tk;
  if(!S.g3){S.g3={fl:p.flash|0,hp:p.hp,x:[0,0],z:[0,0],kx:[0,0],kz:[0,0],wf:[0,0],st:-99,sx:0,sz:0,k:tk}}const g=S.g3,dt=Math.max(0,Math.min(4,tk-g.k));g.k=tk;
  const fl=p.flash|0;if(fl>g.fl&&!p.down){let px=-1,pz=0;const k=typeof WUCHT!=='undefined'&&WUCHT.von?WUCHT.von(p):null;
   if(k&&k!==p&&p.x!==undefined){const a=Math.atan2((p.y-k.y)*1.25,p.x-k.x)-S.a;px=Math.cos(a);pz=Math.sin(a)}   // Stossrichtung im Koerper: x vorn, z Seite
   const weg=Math.max(0,((g.hp??p.hp)-p.hp)/(p.maxhp||1)||0),f=Math.min(1.6,.6+weg*8)*(S.bwTr?.35:1);   // bwTr: ein Vorschlag aus bewegung3d_*.js spielt den Treffer schon
   g.x[1]+=px*.12*f*o.k;g.z[1]+=pz*.12*f*o.k;g.kx[1]+=px*.3*f*o.kopf;g.kz[1]+=pz*.3*f*o.kopf;g.wf[1]+=.5*f*o.waffe;
   if(weg>=o.stol&&art!=='ko'){g.st=tk;g.sx=px;g.sz=pz}}
  g.fl=fl;g.hp=p.hp;
  for(let i=0;i<dt;i++){fed(g.x,0,.09,.85);fed(g.z,0,.09,.85);fed(g.kx,0,.16,.72);fed(g.kz,0,.16,.72);fed(g.wf,0,.07,.82)}
  const st=p.stun>0&&!p.down?o.stun:0;S.g3s=(S.g3s||0)+(st-(S.g3s||0))*(1-Math.pow(.85,dt));
  const ts=tk-g.st,stol=ts>=0&&ts<40&&art!=='ko';
  if(Math.abs(g.x[0])+Math.abs(g.z[0])+Math.abs(g.kx[0])+Math.abs(g.kz[0])+Math.abs(g.wf[0])<.003&&!stol&&S.g3s<.01)return Z;
  Z=Z.slice();const lx=g.x[0],lz=g.z[0];
  // Kippen: n = vor/zurueck (plus = vor), s = zur Seite. Stoss nach hinten (px < 0) = zurueck
  Z[O.y+1]+=lx*.6;Z[O.y+2]+=lz*.6;Z[O.c+1]+=lx;Z[O.c+2]+=lz;Z[O.n+1]+=lx+g.kx[0]*1.2;Z[O.n+2]+=lz+g.kz[0]*1.2;Z[O.n]+=g.kz[0]*.5*o.dreh;
  // Waffe sinkt: Hand runter, Klinge kippt nach unten
  const ws=Math.max(0,g.wf[0]);if(ws>.01){Z[O.R+1]-=2.4*ws;Z[O.R]-=.6*ws;const W0=[Z[O.W],Z[O.W+1],Z[O.W+2]],L=Math.hypot(...W0)||1,u=Math.min(.7,ws);for(let i=0;i<3;i++)Z[O.W+i]=W0[i]*(1-u)+[.35,-.9,0][i]*L*u}
  // Stolpern: zwei kleine Schritte in Stossrichtung, dann zurueck in den Stand (die Figur bleibt, wo das Spiel sie hat)
  if(stol){const D=7,e=t=>t<0?0:t>1?1:t*t*(3-2*t),a=e(ts/9),b=e((ts-6)/9),zr=e((ts-20)/18),dA=D*.55*a*(1-zr),dB=D*b*(1-zr),dH=D*.8*(a*.4+b*.6)*(1-zr);
   Z[O.H]+=g.sx*dH;Z[O.H+2]+=g.sz*dH;Z[O.H+1]-=.7*Math.sin(Math.PI*Math.min(1,ts/24))*(1-zr);
   Z[O.A]+=g.sx*dA;Z[O.A+2]+=g.sz*dA;Z[O.A+1]+=1.6*Math.sin(Math.PI*Math.min(1,Math.max(0,ts/9)))*(ts<9?1:0);
   Z[O.B]+=g.sx*dB;Z[O.B+2]+=g.sz*dB;Z[O.B+1]+=1.6*Math.sin(Math.PI*Math.min(1,Math.max(0,(ts-6)/9)))*(ts>=6&&ts<15?1:0)}
  // Betaeubt: Kopf kreist, Oberkoerper schwankt, Knie weich, Waffe haengt
  const sv=S.g3s;if(sv>.01){const t=tk*.11;Z[O.n+1]+=Math.sin(t)*.32*sv;Z[O.n+2]+=Math.cos(t)*.32*sv;Z[O.c+2]+=Math.sin(t*.7)*.2*sv;Z[O.y+2]+=Math.sin(t*.7+1)*.08*sv;Z[O.c+1]+=.1*sv;Z[O.H+1]-=1.1*sv;Z[O.R+1]-=1.8*sv}
  return Z}

 // ---------------------------------------------------------- 339 ZUSTAND AM KOERPER
 // Ladungen (p.amo, im Schnappschuss als sl): alles Leuchtende (Waffe, Runen, Augen = gl ueber 1.5) hell bei 3, matt bei 0. Kein neuer Shader, nur uGl.
 // Ultimate bereit (p.uc, im Schnappschuss als u): Leuchten pulst, Umhang flattert mehr (S.gWi), feiner Funkenring am Boden. Stark nur beim eigenen Helden
 const G4={a:{lo:.7,hi:1.15,ult:0,wind:1,ring:0,fremd:0},b:{lo:.55,hi:1.3,ult:.55,wind:1.9,ring:1,fremd:.4},c:{lo:.4,hi:1.5,ult:.9,wind:2.6,ring:1,fremd:.8}};
 function koerper(x){const{p,s,S,tk}=x,o=G4[v(4)]||G4.b;if(x.dt>0){staub(x);gestFx(x)}todKoerper(x);if(!s.uGl)return;const ei=eigen(p),f=ei?1:o.fremd;
  const am=typeof p.amo==='number'?Math.max(0,Math.min(3,p.amo)):3,la=o.lo+(o.hi-o.lo)*am/3,lb=1+(la-1)*(ei?1:.6);
  const ub=!p.down&&(p.uc|0)>=100&&o.ult>0;S.gU=(S.gU||0)+((ub?1:0)-(S.gU||0))*Math.min(1,.06*Math.max(1,x.dt||1));
  const pu=S.gU*o.ult*f*(.55+.45*Math.sin(tk*.16));s.uGl.value=s.uGl.value*lb+pu;S.gWi=1+(o.wind-1)*S.gU*Math.max(.35,f);
  // Funkenring: alle 5 Bilder ein Funke auf dem Kreis um die Fuesse, steigt auf und verglimmt (nur Bild, FX3 aus effekte3d.js)
  if(o.ring&&S.gU>.5&&!x.lieg&&x.dt>0&&(ei||o.fremd>=.8)&&typeof FX3!=='undefined'&&FX3.W&&FX3.W.q>0&&tk%4===0){const W3=FX3.W,a=W3.rn(0,6.283),r=x.k*13,c=p.team===1?'#ff8a5a':'#ffd860';
   W3.ball(x.R.x+Math.cos(a)*r,x.R.y+x.k*1.5,x.R.z+Math.sin(a)*r,W3.rn(2.6,3.6),c,{vx:-Math.sin(a)*.25,vz:Math.cos(a)*.25,vy:W3.rn(.35,.6),l:W3.rn(22,34)})}}

 // ---------------------------------------------------------- 336 LAUF-ZUSTAENDE
 // Anlauf (erste drei Schritte staerker vorgebeugt), Stopp aus vollem Lauf (zurueck lehnen, rutschen, Staub ueber koerper), Humpeln unter 25 Prozent Leben
 // mit der Hand auf der Wunde, Schleichen im Busch (BUSCH.platz, aus dem Ort; versteckte Gegner werden gar nicht gemalt, also verraet das nichts)
 const G5={a:{an:30,lean:.22,st:12,stk:.7,staub:0,hp:0,duck:0},b:{an:36,lean:.32,st:16,stk:1,staub:1,hp:.25,duck:2.2},c:{an:44,lean:.45,st:20,stk:1.4,staub:1,hp:.35,duck:3}};
 function gang(Z,art,p,S,w){const o=G5[v(5)]||G5.b,tk=w.tk;if(!S.g5)S.g5={a:art,t0:tk,v:0,stp:-99};const g=S.g5;
  if(art!==g.a){if(art==='lauf'&&g.a!=='lauf'&&tk-g.t0>20)g.t0=tk;if(g.a==='lauf'&&art==='steh'&&g.v>.45){g.stp=tk;S.gStaub=tk-(S.bwLeicht??-99)<4?0:o.staub}g.a=art}
  // eig: ein Vorschlag aus bewegung3d_*.js regelt Anlaufen und Anhalten selbst
  g.v=Math.max(g.v*.94,Math.hypot(S.vx||0,S.vz||0));   // Tempo aus pose (S.vx, S.vz), faellt langsam ab: beim Stopp zaehlt das Tempo kurz davor
  const eig=S.bwG,ua=art==='lauf'&&!eig?(tk-g.t0)/o.an:1,ts=tk-g.stp,stp=art==='steh'&&ts<o.st&&!eig,leb=p.maxhp?p.hp/p.maxhp:1,hum=!p.down&&leb<o.hp&&(art==='lauf'||art==='steh'),
   bu=o.duck&&!p.down&&(art==='lauf'||art==='steh')&&typeof BUSCH!=='undefined'&&BUSCH.platz&&BUSCH.platz(p.x,p.y)>=0;
  S.gDu=(S.gDu||0)+((bu?1:0)-(S.gDu||0))*.15;
  if(ua>=1&&!stp&&!hum&&S.gDu<.01)return Z;Z=Z.slice();
  if(ua<1){const l=o.lean*(1-ua)*(1-ua);Z[O.y+1]+=l;Z[O.c+1]+=l*.4;Z[O.H+1]-=l*1.5}                                 // Anlauf
  if(stp){const e=Math.sin(Math.PI*ts/o.st)*o.stk,r=1-ts/o.st;Z[O.y+1]-=.32*e;Z[O.c+1]-=.12*e;Z[O.H+1]-=1.1*e;Z[O.H]-=1.2*e;   // Stopp: zurueck lehnen, Fuss vorn rutscht
   Z[O.A]+=2.6*e*r;Z[O.B]-=.8*e;Z[O.R+1]+=.8*e}
  if(hum){const ph=(S.ph||0)*6.28318,q=Math.max(0,Math.sin(ph));if(art==='lauf'){Z[O.H+1]-=1.1*q;Z[O.y+2]+=.1*Math.sin(ph);Z[O.y+1]+=.08}else Z[O.y+1]+=.12;   // Humpeln: sackt auf dem kranken Bein ein
   for(const[i,t]of[[0,2.4],[1,-3.6],[2,-1.4]])Z[O.L+i]+=(t-Z[O.L+i])*.75;Z[O.c+1]+=.1;Z[O.n+1]-=.08}            // Hand auf die Wunde
  const d=S.gDu;if(d>.01){Z[O.H+1]-=o.duck*d;Z[O.y+1]+=.22*d;Z[O.c+1]+=.12*d;Z[O.n+1]-=.15*d;Z[O.R+1]-=1.2*d;for(const F of[O.A,O.B])Z[F]*=1-.25*d}   // Schleichen
  return Z}
 function staub(x){const{S,p,R,k}=x;if(!S.gStaub||typeof FX3==='undefined'||!FX3.staub)return;S.gStaub=0;FX3.staub(R.x+Math.cos(x.a||0)*k*4,R.y,R.z+Math.sin(x.a||0)*k*4,eigen(p)?7:4,'#cbb89a',1.1)}

 // ---------------------------------------------------------- 337 LEERLAUF-GESTEN
 // Nach 3 s Stillstand alle 4 bis 6 s eine Geste: die zwei eigenen des Helden, dazwischen Umschauen. Nur in der Arena (nicht in der Heldenwahl-Vorschau).
 // Jede Geste = kleine Zahlen auf die Pose (Hand, Waffe, Kopf, Huefte), Dauer d in Bildern, e = weich ein und aus
 const add3=(Z,o,v,e)=>{for(let i=0;i<3;i++)Z[o+i]+=v[i]*e},zu3=(Z,o,v,e)=>{const L=Math.hypot(Z[o],Z[o+1],Z[o+2])||1;for(let i=0;i<3;i++)Z[o+i]+=(v[i]*L-Z[o+i])*e},buk=(t,a,b)=>t<a||t>b?0:Math.sin(Math.PI*(t-a)/(b-a));
 const GES={
  umschau:{d:110,f:(Z,e,t,D)=>{Z[O.n]+=.65*Math.sin(6.283*t/D)*e;Z[O.c]+=.15*Math.sin(6.283*t/D)*e}},
  klopf:{d:90,f:(Z,e,t)=>{add3(Z,O.R,[3,-3,-6],e);zu3(Z,O.W,[.3,1,0],e*.7);const j=Math.abs(Math.sin(t*.32));Z[O.R+2]+=2*j*e;Z[O.R]-=1*j*e;Z[O.n]+=.3*e;Z[O.n+1]-=.15*e}},
  stemm:{d:130,f:(Z,e)=>{zu3(Z,O.W,[.15,-1,0],e);add3(Z,O.R,[2,-2.5,-1],e);add3(Z,O.L,[3,-1,2.5],e);Z[O.H+1]-=.6*e;Z[O.c+1]+=.15*e}},
  wetz:{d:120,f:(Z,e,t)=>{add3(Z,O.R,[1.5,1,-1],e);add3(Z,O.L,[2.5,2,3],e);Z[O.L+1]+=Math.sin(t*.28)*2*e;Z[O.n+1]-=.3*e;Z[O.n]+=.2*e}},
  schnaub:{d:70,f:(Z,e,t)=>{const b=buk(t,8,22)+buk(t,30,44);Z[O.n+1]+=.3*b*e;Z[O.c+1]-=.12*b*e;Z[O.H+1]+=.5*b*e;add3(Z,O.R,[0,.6,0],b*e)}},
  wirf:{d:70,f:(Z,e,t)=>{const b=buk(t,6,40);Z[O.R+1]+=3.5*b*e;const a=t>8&&t<38?(t-8)*.42:0;if(a){const W0=[Z[O.W],Z[O.W+1]];Z[O.W]=W0[0]*Math.cos(a)-W0[1]*Math.sin(a);Z[O.W+1]=W0[0]*Math.sin(a)+W0[1]*Math.cos(a)}Z[O.n+1]+=.35*b*e}},
  leck:{d:100,f:(Z,e)=>{add3(Z,O.R,[-1,4.5,1.5],e);zu3(Z,O.W,[.2,1,-.2],e*.8);Z[O.n+2]+=.3*e;Z[O.n]+=.25*e}},
  dreh:{d:80,f:(Z,e,t,D)=>{const u=t/D,w=6.283*u*u*(3-2*u);Z[O.y]+=w;Z[O.n]+=w;add3(Z,O.L,[0,1.5,-1.5],e);add3(Z,O.R,[0,1.5,1.5],e)}},
  funk:{d:90,fx:'funk',f:(Z,e,t)=>{add3(Z,O.R,[1.5,3,1],e);add3(Z,O.L,[1.5,3,-1],e);Z[O.n+1]+=.2*e;Z[O.c+2]+=.06*Math.sin(t*.9)*e}},
  pruef:{d:110,f:(Z,e,t)=>{add3(Z,O.R,[1.5,3,0],e);zu3(Z,O.W,[.35,1,0],e*.8);Z[O.n+1]+=.2*e;Z[O.n]+=.15*Math.sin(t*.06)*e}},
  hoch:{d:110,f:(Z,e)=>{Z[O.n+1]+=.55*e;Z[O.c+1]-=.12*e;add3(Z,O.L,[.5,1,-1.5],e);add3(Z,O.R,[.5,1,1.5],e)}},
  spross:{d:130,fx:'spross',f:(Z,e)=>{Z[O.H+1]-=3.5*e;Z[O.c+1]+=.45*e;Z[O.y+1]+=.2*e;add3(Z,O.L,[3,-5,0],e);Z[O.n+1]-=.35*e}},
  rassel:{d:70,f:(Z,e,t)=>{const j=Math.sin(t*1.3)*e;Z[O.c+2]+=.12*j;Z[O.c]+=.1*j;Z[O.H+1]+=.3*Math.abs(j);Z[O.n+2]-=.12*j}},
  kraehe:{d:120,f:(Z,e,t)=>{Z[O.n]-=.9*e;Z[O.n+1]-=.15*e;add3(Z,O.L,[1,2.5,-.5],e);Z[O.n+2]+=.08*Math.sin(t*.4)*e}},
  rueck:{d:70,f:(Z,e,t)=>{const b=buk(t,10,30);add3(Z,O.L,[1.5,4,-1],e);Z[O.H+1]+=.6*b*e;Z[O.c+2]+=.15*b*e}},
  schatten:{d:110,f:(Z,e)=>{Z[O.n]+=1.6*e;Z[O.c]+=.45*e;Z[O.n+1]-=.25*e}},
  streichel:{d:120,f:(Z,e,t)=>{add3(Z,O.L,[3,-3,1],e);Z[O.L]+=Math.sin(t*.22)*1.4*e;Z[O.n+1]-=.3*e;Z[O.c+1]+=.12*e}},
  trommel:{d:100,f:(Z,e,t)=>{Z[O.R+1]+=Math.abs(Math.sin(t*.75))*.7*e;Z[O.n]+=.25*e}}};
 const GH={0:['klopf','pruef'],1:['stemm','rassel'],2:['wetz','schnaub'],3:['wirf','schatten'],4:['pruef','stemm'],5:['rassel','hoch'],6:['leck','schatten'],7:['hoch','pruef'],8:['funk','rassel'],
  9:['spross','hoch'],10:['dreh','wirf'],11:['schnaub','stemm'],12:['kraehe','rassel'],13:['rueck','pruef'],14:['schatten','dreh'],15:['streichel','schnaub'],16:['trommel','hoch'],ek:['stemm','umschau']};
 const G6={a:{ab:180,min:360,max:480,nur:1,k:1},b:{ab:180,min:240,max:360,nur:0,k:1},c:{ab:150,min:180,max:240,nur:0,k:1.3}};
 function geste(Z,art,p,S,w,ci){const o=G6[v(6)]||G6.b,tk=w.tk;
  if(art!=='steh'||p.down||typeof scene==='undefined'||scene!=='arena'||(typeof VORSCHAU!=='undefined'&&VORSCHAU.innen&&VORSCHAU.innen())||!(typeof Wv!=='undefined'&&Wv&&Wv.arena)){S.g6=null;return Z}
  let g=S.g6;if(!g)g=S.g6={n:0,an:tk,naechst:tk+o.ab,k:null,t0:0};
  if(!g.k&&tk>=g.naechst){const L=GH[ci]||['umschau','umschau'],q=o.nur?'umschau':[L[0],'umschau',L[1],'umschau'][g.n%4];g.n++;g.k=q;g.t0=tk}
  if(!g.k)return Z;const G=GES[g.k],t=tk-g.t0,D=G.d;
  if(t>=D){g.k=null;const h=((p.slot|0)*7919+g.n*104729)%1000/1000;g.naechst=tk+o.min+(o.max-o.min)*h;S.gFx=null;return Z}
  const e=Math.min(1,t/14,(D-t)/14)*o.k;Z=Z.slice();G.f(Z,Math.max(0,e),t,D);S.gFx=G.fx&&e>.5?G.fx:null;return Z}
 function gestFx(x){const{S,s,tk}=x;if(!S.gFx||tk%6||typeof FX3==='undefined'||!FX3.W||!(FX3.W.q>0))return;const W3=FX3.W;
  if(S.gFx==='funk'&&s.spitze){const q=s.spitze;W3.ball(q[0]+W3.rn(-3,3),q[1]+W3.rn(-2,4),q[2]+W3.rn(-3,3),W3.rn(1.2,2),'#9ae8ff',{vy:W3.rn(.2,.5),l:18})}
  if(S.gFx==='spross'){const a=x.a||0;W3.ball(x.R.x+Math.cos(a)*x.k*5,x.R.y+x.k,x.R.z+Math.sin(a)*x.k*5,W3.rn(1.6,2.4),'#7ad04a',{vy:W3.rn(.25,.4),l:30})}}

 // ---------------------------------------------------------- 342 HELDEN-TODE
 // Die Art entscheidet der Host (sterben.js, Ereignis tod mit Platz s), darum sehen Gaeste dasselbe. Nur Bild: Wiederkehr und Schutzzeit bleiben.
 // eis: erstarrt, dann zerspringt; glut: verglueht zu Asche; blitz: blaue Funken, verglueht; gift: zerlaeuft; wucht: fliegt weg (wie bisher); norm: kippt nach Rolle
 // Der Koerper zerfaellt an den Knochen (Matrizen kleiner, keine neue Geometrie), die Waffe bleibt 3 s am Boden liegen, ein Geist steigt auf
 const G7={a:{zerf:0,geist:0,waffe:0,rolle:1},b:{zerf:1,geist:1,waffe:1,rolle:1},c:{zerf:1.4,geist:1.6,waffe:1,rolle:1}};
 const JAEGER=new Set([3,6,10,14]),WPN=15,NBO=53;
 function todArt(p){const e=p.down&&typeof TOD!=='undefined'&&TOD.held?TOD.held(p.slot):null;return e&&Math.hypot(p.x-e.x,p.y-e.y)<=40?e.a:null}
 function todPose(Z,art,p,S,w,ci){if(art!=='ko'||!S.ko&&S.ko!==0)return Z;const o=G7[v(7)]||G7.b,a=todArt(p),t=w.tk-S.ko;
  if(a==='eis'&&o.zerf&&t>=4){if(!S.g7Z||S.g7k!==S.ko){S.g7Z=Z.slice();S.g7k=S.ko}return S.g7Z}     // erstarrt in der Haltung des Treffers
  if(o.rolle&&JAEGER.has(ci)&&(a==='norm'||!a)){Z=Z.slice();Z[O.s+1]*=-1;Z[O.H]*=-1}return Z}      // Jaeger kippen nach vorn, alle anderen nach hinten (wie bisher)
 const zieh=(e,f,g,R,fy)=>{for(const j of[0,4,8]){e[j]*=f;e[j+1]*=f*fy;e[j+2]*=f}e[12]=R.x+(e[12]-R.x)*g;e[13]=R.y+(e[13]-R.y)*g*fy;e[14]=R.z+(e[14]-R.z)*g};
 function todKoerper(x){const{p,s,S,tk,R,k}=x,o=G7[v(7)]||G7.b;S.gT=null;if(!p.down){S.g7w=undefined;return}if(!o.zerf&&!o.waffe)return;const a=todArt(p);if(!a)return;const t=tk-(S.ko|0),b=s.bones,W3=typeof FX3!=='undefined'&&FX3.W&&FX3.W.q>0?FX3.W:null,Y=R.y+k*20;
  if(S.g7f!==S.ko){S.g7f=S.ko;S.g7s=0}const neu=x.dt>0,ein=n=>{if(S.g7s&n)return false;S.g7s|=n;return neu};
  let f=1,fy=1,g=1;const z=o.zerf;
  if(z&&a==='eis'){const u=t<4?0:Math.min(1,(t-4)/8);S.gT=[.18*u,.42*u,.62*u];if(t>=26){f=0;if(ein(1)&&W3){for(let i=0;i<7*z;i++)W3.brocken(R.x,Y,R.z,1,'#cfefff',1.4);W3.spane(R.x,Y,R.z,10,['#ffffff','#bfe8ff','#6ab8e8'],2.2)}}}
  else if(z&&(a==='glut'||a==='blitz')){const bl=a==='blitz',u=Math.min(1,t/10),q=Math.min(1,Math.max(0,(t-12)/(30/z)));const fl=bl&&t<20&&(t>>1)%2;S.gT=bl?[.2+.5*fl,.4+.5*fl,.9*u]:[.9*u*(1-q)+.05,.32*u*(1-q),.05];
   f=1-q;g=.35+.65*f;if(q>0&&q<1&&neu&&W3&&tk%3===0)W3.ball(R.x+W3.rn(-6,6)*k,Y-k*8*q,R.z+W3.rn(-6,6)*k,W3.rn(1.6,2.6),bl?'#9fe8ff':(t&4?'#3a2a22':'#ff8a30'),{vy:W3.rn(.3,.7),l:34});
   if(bl&&t<16&&neu&&W3&&tk%4===0)W3.spane(R.x,Y,R.z,3,['#ffffff','#9fe8ff'],1.6)}
  else if(z&&a==='gift'){const q=Math.min(1,Math.max(0,(t-6)/(34/z)));S.gT=[.1,.45*Math.min(1,t/8),.08];fy=Math.max(.02,1-q);f=1+.5*q;g=1+.6*q;if(q>=1)f=0;
   if(q>0&&q<1&&neu&&W3&&tk%5===0)W3.ball(R.x+W3.rn(-8,8)*k,R.y+2,R.z+W3.rn(-8,8)*k,W3.rn(1.4,2.2),'#8aea58',{vy:W3.rn(.15,.3),l:30})}
  const wl=o.waffe&&!(x.B&&x.B.wirf)&&t>=12,wf=t<200?1:Math.max(0,1-(t-200)/20);   // Waffe: ab 12 Bildern flach am Boden, nach gut 3 s klein und weg
  const wb=x.B&&x.B.wirf;if(f<1||fy<1)for(let i=0;i<b.length&&i<NBO;i++){if((wl||wb)&&i===WPN)continue;zieh(b[i].matrixWorld.elements,Math.max(0,f),Math.max(0,g),R,fy)}
  // Waffe flach: die Klinge liegt entlang der eigenen y-Achse (y waagrecht nach vorn), die breite Seite zeigt nach oben (z). Wer die Waffe beim K.o. wirft (B.wirf), behaelt das alte Bild
  if(wl){const e=b[WPN].matrixWorld.elements,c=Math.cos(S.g7w??=x.a||0),sn=Math.sin(S.g7w),K=k*wf,gx=-sn,gz=c;
   e[0]=gx*K;e[1]=0;e[2]=gz*K;e[4]=c*K;e[5]=0;e[6]=sn*K;e[8]=0;e[9]=K;e[10]=0;e[12]=R.x+gx*k*9-c*k*6;e[13]=R.y+k*.6;e[14]=R.z+gz*k*9-sn*k*6}}
 // Geist: einfache Form, einmal gebaut, steigt 2 s aus dem Koerper auf und verblasst
 let GG=null;function geist(p,s,x,y,z,h,extra,T){const o=G7[v(7)]||G7.b;if(!o.geist)return;const S=s.n3;if(!S||!S.ko&&S.ko!==0)return;const t=(typeof H3D!=='undefined'?H3D.takt():0)-S.ko;if(t<16||t>150)return;
  if(!GG||GG.T!==T){const g=new T.SphereGeometry(1,10,8);g.scale(1,1.5,1);GG={T,g,m:new T.MeshBasicMaterial({color:'#e8f4ff',transparent:true,opacity:.3,depthWrite:false})}}
  const u=(t-16)/134,e=extra(s,'geist',GG.g,GG.m),r=h*.1*(1+.3*u)*Math.min(1.3,o.geist);e.position.set(x+Math.sin(t*.07)*4,y+h*.35+u*h*1.3*o.geist,z);e.scale.set(r,r,r);e.material.opacity=.32*Math.sin(Math.PI*Math.min(1,u*1.1))}

 // Alle Bewegungen einmal umhuellen (nach SCHLIFF in helden3d_neu5.js)
 {const BEW=W.BEW;for(const c in BEW){const b0=BEW[c];if(!b0||b0.gef)continue;const ci=isNaN(+c)?c:+c,f=(art,p,S,w)=>{const Z=b0(art,p,S,w);return Z?oben(treffer(gang(geste(todPose(Z,art,p,S,w,ci),art,p,S,w,ci),art,p,S,w),art,p,S,w),art,p,S,w):Z};f.gef=1;BEW[c]=f}}

 return{v,setze,VAR,STD,GT,bau,mitte,gesicht,ausdruck,folge,koerper,GES,GH,geist,todArt,zwang:a=>{ZW=a},zielen:(slot,a)=>{ZZ=slot==null?null:{slot,a}}}})();   // zwang, zielen: nur zum Ansehen (Bilder), im Spiel nie gesetzt
