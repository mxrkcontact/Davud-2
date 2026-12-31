// Fallen Thrones - SURVIVAL: TREFFERGEFUEHL (Version 58, Teil F). Trifft der EIGENE Held ein Monster, sieht, hoert und (Android) spuert man es. Treffer anderer bleiben ruhig. Nur Bild und Ton, nie Spielregel
// =====================================================================================
// Host: hitArena sammelt je Schritt die Treffer jedes Menschen, am Ende des Schritts geht hoechstens EIN Ereignis je Spieler raus: {k:'tr', o Platz, s staerkster Grad, n nah (Nahkampf), g [[id, Richtung 0-63, Grad], ...]}
// Grad: 0 fein (Gift, Dauerschaden), 1 leicht, 2 schwer (schwere Helden, Spezial, Ultimate, kritisch), 3 besiegt. Jedes Geraet zeigt nur die Ereignisse des eigenen Platzes. Darum sehen Host und Gaeste dasselbe
// Bild: Monster und eigener Held halten 2 bis 5 Bilder inne (nur die Haltung, Steuerung und Regeln laufen weiter) und holen danach auf. Das Monster wird gestaucht, kippt und rutscht in Schlagrichtung und federt zurueck. Funken am Treffpunkt, kleiner Kamerastoss
// Dauerangriff: das Innehalten ist hoechstens ein Zehntel des Takts, waehrend es laeuft beginnt kein neues, Kamera und Ton haben Mindestabstaende
// Varianten: F1a knackig (aktiv), F1b wuchtig, 0 = aus. Ton F2a satt (aktiv), F2b trocken, 0 = aus. Schalter ?f1= ?f2= (wird gemerkt), Speicher davud_treff, davud_treffton, STREFF.setze(f1,f2)
// Anschluss: A.nach in fig() (helden3d.js) verformt die Knochen, H3D.blz (helden3d_neu.js) daempft das weisse Blitzen bei fremden Treffern
// =====================================================================================
const STREFF=(()=>{
 const K1='davud_treff',K2='davud_treffton',VA=['0','a','b'],YS=1.25;let f1='a',f2='a';
 try{const u=new URLSearchParams(location.search);for(const[q,k]of[['f1',K1],['f2',K2]]){const w=u.get(q);if(VA.includes(w))store.set(k,w)}const a=store.get(K1),b=store.get(K2);if(VA.includes(a))f1=a;if(VA.includes(b))f2=b}catch(e){}
 const srv=()=>typeof SURV!=='undefined'&&SURV.an(),an=()=>srv()&&scene==='arena';
 // je Grad 0 bis 3: halt Bilder innehalten, q stauchen, k kippen, d rutschen, st Funkenstern, sp Funken, ka Kamerastoss, br Vibration (ms)
 const V={a:{halt:[0,2,3,3],q:[.03,.12,.19,.22],k:[.03,.15,.26,.34],d:[.4,2.6,4.6,11],st:[0,15,25,32],sp:[0,4,8,13],ka:[0,1.1,2.8,2.4],br:[0,9,20,28]},
  b:{halt:[0,3,5,5],q:[.05,.19,.3,.34],k:[.05,.24,.42,.5],d:[.6,4.4,8,20],st:[0,20,34,44],sp:[0,6,12,20],ka:[0,2,5.5,4.5],br:[0,14,32,45]}};
 // ---------------------------------------------------------- HOST: Treffer sammeln
 const S=new Map();let mitte=false,krit=false;{const e0=ev;ev=function(e){if(mitte&&e.k==='num'&&e.c==='#ff2a2a')krit=true;return e0(e)}}   // rote Zahl = kritisch
 const schwer=(p,o,crit)=>crit||(o.st||0)>=3||p.act==='special'||p.act==='ult'||o.ur==='u';   // st 3 und mehr: Brakk, Vorgath, Ulric, Ogruk, Rimor, Tova, Eskaron
 {const h0=hitArena;hitArena=function(p,m,b,o={}){if(!p||!p.isHero||p.bot||!m||!m.mon||o.ware||!srv())return h0(p,m,b,o);
   const v0=m.hp;mitte=true;krit=false;let d;try{d=h0(p,m,b,o)}finally{mitte=false}if(!(d>0))return d;let L=S.get(p.slot);if(!L)S.set(p.slot,L=new Map());
   const kaputt=v0>0&&m.hp<=0,g=kaputt?3:o.dt||o.chain&&o.ur!=='u'&&p.act!=='ult'?0:schwer(p,o,krit)?2:1,nah=Math.hypot(m.x-p.x,(m.y-p.y)*YS)<95&&(p.act==='light'||p.act==='special')?1:0;
   let dx=m.x-(o.sx??p.x),dy=(m.y-(o.sy??p.y))*YS;if(Math.hypot(dx,dy)<2){dx=m.x-p.x;dy=(m.y-p.y)*YS}const w=Math.round(Math.atan2(dy,dx)/6.28319*64)&63,a=L.get(m.id);if(!a||a[2]<=g)L.set(m.id,[m.id,w,g,nah]);return d}}
 {const s0=stepArena;stepArena=function(){S.clear();s0();if(!S.size)return;for(const[o,L]of S){let g=[...L.values()].sort((a,b)=>b[2]-a[2]);const s=g[0][2],n=g[0][3];g=g.slice(0,6).map(a=>a.slice(0,3));ev({k:'tr',o,s,n,g})}S.clear()}}
 // ---------------------------------------------------------- BILD: jedes Geraet, nur der eigene Platz
 const Z=new Map();let V0=null,ich={t:-99,h:0,at:0},tK=-99,sK=0,tB=-99,tS=0,fremdT=0;
 const zuerst=()=>{if(V0!==Wv){V0=Wv;Z.clear();ich={t:-99,h:0};tK=tB=-99}};
 // Rueckstand der Haltung: waechst waehrend des Innehaltens mit, danach holt sie in doppeltem Tempo auf
 const rueck=(t,h)=>t<0?0:t<h?t:Math.max(0,h-(t-h));
 EREIGNIS.tr=e=>{if(!an()||e.o!==mySlot()||!Array.isArray(e.g))return;zuerst();const C=V[f1],p=Wv.P[e.o];if(!p)return;ton(e.s,p);if(!C)return;
  const H=Math.min(C.halt[e.s],Math.max(1,Math.round(SDAUER.takt(p)*.1)));let nr=0;
  for(const[id,w,g]of e.g){const a=w/64*6.28319,m=Wv.al.find(q=>q.id===id&&q.mon),z=Z.get(id);if(z&&tick-z.t<7&&z.g>g)continue;Z.set(id,{t:tick,a,g,h:z&&tick-z.t<=z.h*2?0:g?H:0});
   if(m&&g&&nr<3){nr++;funke(m,a,g,C)}}
  if(e.s&&e.n&&tick-ich.t>ich.h*2+2)ich={t:tick,h:H};
  if(e.s){const a=e.g[0][1]/64*6.28319,k=C.ka[e.s];if(tick-tK>=(k>sK*1.3?7:18)){tK=tick;sK=k;KAM.stoss(Math.cos(a),Math.sin(a),k)}
   if(tick-tB>=(e.s>1?10:16)&&typeof KOFX!=='undefined'){tB=tick;KOFX.brumme(C.br[e.s])}}
  if(Z.size>40)for(const[k,z]of Z)if(tick-z.t>40)Z.delete(k)};
 function funke(m,a,g,C){const W=typeof FX3!=='undefined'&&FX3.an&&FX3.W;if(!W||W.q===undefined)return;const T=MT[m.t]||{h:30},r=(m.r||9)*.75,x=m.x-Math.cos(a)*r,z=m.y*YS-Math.sin(a)*r,y=(m.z??K3D.hAt(m.x,m.y))+Math.min(26,T.h*.5);
  W.stern(x,y,z,C.st[g],g>1?'#ffd060':'#ffe9b0',g>1?9:7);if(g>1)W.stern(x,y,z,C.st[g]*.5,'#ffffff',6);W.spane(x,y,z,C.sp[g],['#ffffff','#ffe08a','#ffb040'],2.4+g*.7,{a,w:g>2?1:.55,h:.6});
  if(g===3){W.spane(x,y,z,Math.round(C.sp[g]*.5),['#ffffff','#ffd060'],3.2,{h:1.1});W.brocken(m.x,y-6,m.y*YS,3,m.kind&&Wv.srv.w===1?'#5a3a34':Wv.srv.w===3?'#5c5468':'#6a7a90',2)}}
 // Verformen: alle Knochen um den Fusspunkt stauchen, kippen (Scherung) und schieben. e = 1 beim Treffer, federt in rund 14 Bildern aus
 let JETZT=null;
 function verformen(s,o){const z=JETZT;if(!z)return;const C=V[f1];if(!C)return;const t=tick-z.t+(typeof SCHRITTF==='number'?SCHRITTF-1:0),u=t-z.h,ko=z.g===3;if(u>(ko?34:16))return;
  const e=u<=0?1:Math.exp(-u*.24)*Math.cos(u*.42),f=z.boss?.3:1,q=C.q[z.g]*e*f,k=C.k[z.g]*(ko?u<=0?.6:.6+.4*Math.min(1,u/6):e)*f,d=C.d[z.g]*(ko?1-Math.exp(-Math.max(0,u+1)*.2):e)*f,hy=ko&&u>0?C.d[3]*.55*Math.max(0,Math.sin(Math.min(1,u/15)*3.1416)):0;
  const cx=Math.cos(z.a),cz=Math.sin(z.a),sy=1-q,sx=1+q*.55,X=o.x,Y=o.y,N=o.z;
  for(const b of s.bones){const m=b.matrixWorld.elements;for(let c=0;c<16;c+=4){const w=c===12,x=w?m[12]-X:m[c],y=w?m[13]-Y:m[c+1],n=w?m[14]-N:m[c+2];m[c]=x*sx+y*k*cx+(w?X+d*cx:0);m[c+1]=y*sy+(w?Y+hy:0);m[c+2]=n*sx+y*k*cz+(w?N+d*cz:0)}}}
 const haken=()=>{if(typeof H3D==='undefined'||H3D._treff)return;H3D._treff=1;H3D.nach=verformen;
  {const a0=H3D.ally;H3D.ally=function(a){if(!a||!a.mon||f1==='0'||!an())return a0.apply(this,arguments);zuerst();const z=Z.get(a.id),t=z?tick-z.t:99;H3D.blz=t<9?(z.g>1?1.3:1):.3;if(t>40)return hin(()=>a0.apply(this,arguments));
    const at=a.at,l=z.h?rueck(t,z.h):0;z.boss=a.boss;JETZT=z;if(l>0&&typeof at==='number')a.at=Math.max(0,at-l);try{return a0.apply(this,arguments)}finally{a.at=at;JETZT=null;H3D.blz=1}}}
  const hin=f=>{try{return f()}finally{H3D.blz=1}};
  {const h0=H3D.hero;H3D.hero=function(p){if(f1==='0'||!p||p.down||tick-ich.t>12||!an()||V0!==Wv||p!==Wv.P[mySlot()]||p.act!=='light'&&p.act!=='special')return h0.apply(this,arguments);
    const at=p.at,l=rueck(tick-ich.t,ich.h);if(l>0)p.at=Math.max(0,at-l);try{return h0.apply(this,arguments)}finally{p.at=at}}}};
 // Nach allen anderen Haken an H3D.ally (survival.js, effekte3d_magma.js), darum erst beim Rundenstart
 if(typeof startArena==='function'){const s0=startArena;startArena=function(...a){const r=s0.apply(this,a);haken();return r}}
 // ---------------------------------------------------------- TON: eine satte Lage ueber dem Klang der Waffe, nur Klaenge aus ton/klaenge.m4a (AUFNAHME.K). [Klang, Lautstaerke, Tonhoehe]
 const T={a:[null,[['hit',.75,.78],['w_faust_h',.7,.72]],[['heavy',.7,.82],['w_hammer_h',.7,.8]],[['totwucht',.95,.8],['heavy',.6,.95]]],
  b:[null,[['w_dolch_h',.8,.82],['hit',.4,1.25]],[['w_axt_h',.9,.9],['block',.3,.8]],[['w_axt_h',.9,.72],['totwucht',.7,1.15]]]};
 for(const v of['a','b'])for(const g of[1,2,3]){const k='tr_'+v+g;SFXE[k]=()=>{if(typeof AUFNAHME!=='undefined')for(const[n,l,h]of T[v][g])AUFNAHME.spiel(n,l,h*(.96+Math.random()*.08))};SFXL[k]=g>1?110:85;SFXW[k]=.05}
 function ton(g,p){if(!g||f2==='0'||!T[f2])return;const j=performance.now();if(j-tS<(g>1?60:85))return;tS=j;sfx('tr_'+f2+g,{x:p.x,y:p.y})}
 // Schlaggeraeusche von Tuermen und Truppen (lq aus uebersicht.js) machen Platz: hoechstens eines je 160 ms und keins direkt auf dem eigenen Treffer
 {const x0=execEvent;execEvent=function(e){if(e.k==='sfx'&&e.lq&&f2!=='0'&&(e.s==='hit'||e.s==='heavy')&&an()){const j=performance.now();if(j-tS<130||j-fremdT<160)return;fremdT=j}return x0(e)}}
 return{V,T,an,Z,setze(a,b,merke){if(VA.includes(a)){f1=a;if(merke)store.set(K1,a)}if(VA.includes(b)){f2=b;if(merke)store.set(K2,b)}return[f1,f2]},get f1(){return f1},get f2(){return f2}}})();
