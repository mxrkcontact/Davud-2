// Fallen Thrones - ANGRIFF HALTEN: ausholen und aufladen. SURVIVAL und 3 GEGEN 3, nie WELLEN und DUELL
// =====================================================================================
// STANDARD ist HALT-2, aus mit ?halt=0 oder mit allem zusammen ?angriffe=0 (angriff3d.js). Andere Fassung: ?halt=1, ?halt=3, Speicher davud_halt, im Spiel AGH.setze(2). Online gilt die Wahl des Hosts fuer alle.
// HALT-1 nur Bild: der Held holt sichtbar aus, der Schlag ist nicht staerker und nicht langsamer.
// HALT-2 staerker: voll geladen MUL-facher Schaden, beim Laden laeuft er langsamer. Auf Dauer nie mehr Schaden als normales Angreifen:
//   SURVIVAL (MULS, 1,35-fach): das Laden dauert laenger, als der Mehrschaden wert ist (gemessen 0,87 bis 0,96). 3 GEGEN 3: der geladene Schlag kostet mehr Ladung, als er an Schaden bringt (voll 1,65 Ladungen fuer 1,5-fachen Schaden; gemessen 0,83 bis 0,94 des normalen Schadens ueber 50 s).
// HALT-3 Besonderheit: voll geladen kein Mehrschaden, sondern je Held etwas Eigenes (ART).
// BEDIENUNG 3 GEGEN 3: Angriffsknopf (oder linke Maustaste) halten, auch beim Zielen, loslassen schlaegt wie bisher. Kurz tippen bleibt sofort.
// BEDIENUNG SURVIVAL: Halten bleibt Dauerangriff. Aufladen: einmal tippen und gleich wieder halten (Tipp-Halten), loslassen schlaegt.
// Am Helden (nur Host rechnet): ld Bilder geladen, ldK Staerke des laufenden Schlags 0..1, ldH Nachfrist nach dem Loslassen. ld geht im Schnappschuss an alle.
const AGH=(()=>{
 const K='davud_halt',VOLL=36,AB=12,MUL=1.5,MULS=1.35,PREIS=.65,LAUF={1:1,2:.6,3:.75},DOPPEL=18,HALT=7;
 let modus=0,fremd=0;{const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},q=new URLSearchParams(location.search),u=q.get('halt'),w=u!==null?u:LS(K)??((q.get('angriffe')??LS('davud_angriffe'))==='0'?'0':'2');if('123'.includes(w)&&w)modus=+w;if(u!==null)try{localStorage.setItem(K,String(modus))}catch(e){}}
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!Wv.du&&scene==='arena',gilt=()=>an()?NET.role==='guest'?fremd:modus:0,srv=()=>!!Wv.srv;
 const teil=p=>p&&p.ld>=AB?Math.min(1,(p.ld-AB)/(VOLL-AB)):0;
 // Besonderheit je Held bei HALT-3: weg = wegstossen, weit = Reichweite mal, durch = geht durch, r = breiter mal, n = fliegt weiter mal
 const ART={0:{weg:6},1:{weg:7},15:{weg:6},2:{weit:1.35},3:{weit:1.4},13:{weit:1.35},4:{durch:1},8:{durch:1},5:{r:1.35},9:{r:1.35},7:{n:1.35},14:{n:1.35},10:{r:1.6},16:{r:1.5,weg:5}};
 const WORT={weg:'stoesst weit weg',weit:'reicht weiter',durch:'fliegt durch alle Gegner',r:'trifft breiter',n:'fliegt weiter'};
 // ---------------------------------------------------------- EINGABE am eigenen Geraet: wird gerade geladen?
 const E={laedt:false,n:0,los:-99,art:'',ziel:null};
 {const{D,LOS,MA}=STEUER.probe,i0=inputsAll;const taste=()=>{for(const S of[SETS.p1.light,SETS.p2.light])for(const c of S)if(held.has(c))return true;return false};
  inputsAll=function(){const I=i0(),m=gilt();E.laedt=false;if(!m){E.n=0;E.art='';return I}
   const o=I.all,p=Wv.P[mySlot()],zu=!p||p.down||p.gone||Wv.phase!=='fight'||overlayUp(),sv=srv(),h=!zu&&(!!D.light||!!MA.l||sv&&taste());
   if(!h){const war=E.art==='laden'&&!zu&&E.n>=HALT;if(E.n>0)E.los=tick;E.n=0;
    // SURVIVAL: losgelassen, der geladene Schlag geht hinaus (den gewoehnlichen Ausloeser hat der Dauerangriff schon verworfen)
    if(war&&sv&&!E.ab){for(let i=LOS.length-1;i>=0;i--)if(LOS[i].k==='light')LOS.splice(i,1);if(!o.special&&!o.dash&&!o.ulti){o.light=true;if(E.ziel){[o.zx,o.zy]=E.ziel;o.zw=true}}}
    E.art='';E.ziel=null;return I}
   if(E.n++===0)E.art=!sv?'laden':tick-E.los<=DOPPEL?'laden':'dauer';
   if(E.art!=='laden')return I;
   const z=STEUER.zielt();E.ab=!!(z&&z.k==='light'&&z.ab);E.ziel=z&&z.k==='light'&&!z.ab?[z.x,z.y]:null;if(sv)o.light=false;
   if(E.n>=HALT&&!E.ab&&!o.special&&!o.dash&&!o.ulti){E.laedt=true;o.ld=1}return I}}
 // Online: das Zeichen faehrt im Eingabe-Paket mit
 {const s0=sendHost;sendHost=function(o){if(o&&o.t==='in'&&E.laedt)o.ld=1;return s0.apply(this,arguments)};
  const n0=onHostData;onHostData=function(s,d){n0.apply(this,arguments);if(d&&d.t==='in'&&NET.rin[s])NET.rin[s].ld=d.ld?1:0};
  const r0=remoteIn;remoteIn=function(s){const o=r0(s);if(NET.rin[s]&&NET.rin[s].ld)o.ld=1;return o};
  const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&modus){o.hm=modus;if(Wv.P.some(p=>p&&p.ld>0))o.ld=Wv.P.map(p=>p?p.ld|0:0)}return a0.apply(this,arguments)};
  const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);fremd=d.hm|0;if(fremd&&d.ld&&Wv)Wv.P.forEach((p,i)=>{if(p)p.ld=d.ld[i]|0})}}
 // ---------------------------------------------------------- HOST: laden und ausloesen
 let SL=null;   // wessen geladener Schlag trifft gerade
 const frei=p=>!isAtk(p)&&p.act!=='dash'&&!p.luft&&!(p.stun>0)&&!p.rush&&!(p.wi>0)&&!(srv()?p.tkw>0:(p.amo??3)<1);
 const mitSL=(p,f)=>{const s=SL,A=ART[p.ci],r=gilt()===3&&A&&A.weit&&p.ldK>=1&&p.st;SL=p;const w=r?p.st.range:0;if(r)p.st.range=w*A.weit;try{return f()}finally{SL=s;if(r)p.st.range=w}};
 {const w0=updWP;updWP=function(p,inp){const m=gilt();if(!m||!p||p.bot||p.feind||p.down||p.gone){if(p&&p.ld)p.ld=0;return w0(p,inp)}
   const l=inp&&inp.ld&&Wv.phase==='fight',L=p.ld|0;
   if(l&&frei(p)){p.ld=Math.min(VOLL,L+1);p.ldH=8}else if(L>0){if(p.act==='dash'||p.luft||p.stun>0||!(--p.ldH>0)&&!l)p.ld=0}
   const st=p.st,a=st.spd,q=p.ld>=4&&!isAtk(p)?LAUF[m]:1,b=st.spd=a*q,aid=p.aid,s2=p.stich===1&&p.ldK2>0;
   if(s2)p.ldK=p.ldK2;
   try{if(s2)mitSL(p,()=>w0(p,inp));else w0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/q}if(s2)p.ldK=p.ldK2=0;
   if(p.aid!==aid&&p.act==='light'&&p.mv){p.ldK=m>1?teil(p):0;p.ldB=teil(p);p.ld=0;if(m===2&&p.ldK>0&&!srv())p.amo-=PREIS*p.ldK}}}
 {const d0=doStrike;doStrike=function(p,kind){if(kind!=='light'||!an()||!(p.ldK>0||p.ldB>0))return d0.apply(this,arguments);const m=gilt(),k=p.ldK,n=Wv.proj.length,a=arguments;ev({k:'ladm',o:p.slot,v:Math.round((p.ldB||k)*10),m});p.ldB=0;if(!(k>0)||m<2)return d0.apply(this,a);
   const r=mitSL(p,()=>d0.apply(this,a)),A=ART[p.ci]||{};
   for(let i=n;i<Wv.proj.length;i++){const q=Wv.proj[i];if(q.o!==p.slot||typeof q.t!=='string'||!q.t.startsWith('a_'))continue;if(m===2){if(q.d)q.d*=1+((srv()?MULS:MUL)-1)*k}else if(k>=1){if(A.durch)q.durch=1;if(A.r)q.r*=A.r;if(A.n){q.n=Math.round(q.n*A.n)}if(A.weg)q.o1=Object.assign({},q.o1,{kb:(q.o1&&q.o1.kb||1)+A.weg})}}
   p.ldK2=p.ci===3?k:0;p.ldK=0;return r}}
 {const h0=hitArena;hitArena=function(p,m,b,o){if(SL&&SL===p&&!(o&&(o.ur&&o.ur!=='l'))){const k=p.ldK;if(gilt()===2)b*=1+((srv()?MULS:MUL)-1)*k;else if(k>=1){const A=ART[p.ci]||{};if(A.weg)o=Object.assign({},o,{kb:(o&&o.kb||1)+A.weg})}}return h0.call(this,p,m,b,o)}}
 // ---------------------------------------------------------- BILD: ausgeholte Haltung, Zittern, Funken, Ring am Knopf
 if(typeof AG3!=='undefined'&&AG3&&typeof H3N!=='undefined'&&H3N){const{BEW,D}=H3N.W,O=AG3.O,st=AG3.stufe,N=O.s+3;
  const wer=p=>{const n=AG3.laeuft(p,'light');if(n)return AG3.SPUR[n];return AG3.SPUR[p.ci==='ek'?'ESKARON1F':(AG3.NAMEN[p.ci]||'')+'1']};
  const fuss=new Set();for(let i=0;i<4;i++){fuss.add(O.A+i);fuss.add(O.B+i)}
  for(const c in BEW){const ci=isNaN(+c)?c:+c,b0=BEW[c];if(ci!=='ek'&&!AG3.NAMEN[ci]||b0.agh)continue;
   const f=(art,p,S,w)=>{const Z=b0(art,p,S,w);if(!Z||!(p.ld>0)||art!=='steh'&&art!=='lauf')return Z;const g=wer(p),H=g&&g.hol&&g.hol(ci,S.nr+1);if(!H)return Z;
    const v=Math.min(1,p.ld/VOLL),u=st(p.ld,1,15),lauf=art==='lauf',Q=Z.slice(),q=H.Z,x=1+.16*st(p.ld,12,VOLL);
    for(let i=0;i<N;i++){if(lauf&&(fuss.has(i)||i>=O.H&&i<O.H+3))continue;const d=q[i]-Z[i];Q[i]=Z[i]+d*u}
    // Je voller, desto weiter dreht er sich ein, dazu ein feines Zittern
    const t=w.tk,z=(.1+.5*v*v)*u;Q[O.y]=Z[O.y]+(Q[O.y]-Z[O.y])*x;Q[O.H+1]-=1.2*v*u;Q[O.R]+=.55*z*Math.sin(t*2.3);Q[O.R+1]+=.6*z*Math.sin(t*2.9+1);Q[O.H+2]+=.22*z*Math.sin(t*2.6);Q[O.c+2]+=.018*z*Math.sin(t*2.1);
    if(D[ci]&&D[ci].griff&&BWG.griff)return S.frei=H.frei*u,BWG.griff(Q,D[ci].griff);S.frei=H.frei*u;return Q};
   for(const k of['bwg','schliff','evo','gef','p191','jb3','bwl'])if(b0[k])f[k]=b0[k];f.agh=1;BEW[c]=f}
  const FC=p=>{const g=wer(p),c=g&&g.spur&&g.spur.c;return c?c[0]:'#ffc040'};
  if(typeof FX3!=='undefined'&&FX3.held){const h0=FX3.held;FX3.held=function(p,s,S,art,o){h0.apply(this,arguments);if(!(p.ld>=AB)||art!=='steh'&&art!=='lauf'||S.agT===tick)return;S.agT=tick;const W=FX3.W,v=teil(p),c=FC(p),g=o.g??o.y,m=s.bones&&s.bones[15]?s.bones[15].matrixWorld.elements:null;
    const hx=s.faust&&s.faust[0]?s.faust[0]:m?[m[12],m[13],m[14]]:[o.x,g+20,o.z];
    if(tick%3===0){const a=tick*1.9,r=17-6*v;W.spane(o.x+Math.cos(a)*r,g+2,o.z+Math.sin(a)*r,1,[c,'#ffffff'],1.5+v,{a:a+3.14,w:.2,h:1.5})}
    if(v>=1){if(!S.agV||tick-S.agV>50&&p.ld<VOLL){S.agV=tick;W.stern(hx[0],hx[1],hx[2],26,c,10);W.stern(hx[0],hx[1],hx[2],13,'#ffffff',8);W.bogen(1,o.x,g+1.4,o.z,{w:3.1416,r0:26,r1:9,l:12,c:'#ffffff',c2:c})}else if(tick%7===0)W.stern(hx[0],hx[1],hx[2],9+3*Math.sin(tick),c,6)}
    else S.agV=0}}
  // Der geladene Schlag: groesserer Knall an der Waffe
  EREIGNIS.ladm=e=>{const p=Wv&&Wv.P&&Wv.P[e.o],v=(e.v||0)/10;if(!p||v<.3)return;const W=typeof FX3!=='undefined'&&FX3.an&&FX3.W;if(p.slot===mySlot()&&typeof KAM!=='undefined'&&KAM.stoss)KAM.stoss(Math.cos(p.aim||0),Math.sin(p.aim||0),1.2+2*v);if(!W)return;const a=p.aim||0,g=(p.z??K3D.hAt(p.x,p.y)),x=p.x+Math.cos(a)*24,z=p.y*1.25+Math.sin(a)*24,c=FC(p);
   W.stern(x,g+16,z,20+18*v,c,10);if(v>=1){W.stern(x,g+16,z,20,'#ffffff',8);W.bogen(1,p.x,g+1.4,p.y*1.25,{w:3.1416,r0:10,r1:46,l:14,c:'#ffffff',c2:c})}W.spane(x,g+14,z,Math.round(5+9*v),['#ffffff',c],3+1.6*v,{a,w:.9,h:.5})}}
 else EREIGNIS.ladm=()=>{};
 // Ring um den Angriffsknopf fuellt sich, voll = weiss
 {const k0=ANZ.knopf;let vT=0;ANZ.knopf=function(b){const r=k0.apply(this,arguments);if(b.id!=='light'||!gilt())return r;const p=Wv.P[mySlot()];if(!p||!(p.ld>=4)){vT=0;return r}const v=Math.min(1,p.ld/VOLL),z=v>=1;if(z&&!vT){vT=tick;sfx('tick')}ctx.save();ctx.lineCap='round';ctx.strokeStyle='rgba(2,12,20,.7)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(b.x,b.y,b.r+6,0,7);ctx.stroke();ctx.strokeStyle=z?tick%8<4?'#ffffff':'#ffe9a0':'#ffd23a';ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(b.x,b.y,b.r+6,-Math.PI/2,-Math.PI/2+Math.PI*2*v);ctx.stroke();ctx.restore();return r}}
 return{VOLL,AB,MUL,ART,WORT,E,teil,gilt,get modus(){return modus},setze(n){modus=[0,1,2,3].includes(+n)?+n:0;try{localStorage.setItem(K,String(modus))}catch(e){}if(Wv&&Wv.P)for(const p of Wv.P)if(p)p.ld=0}}})();
