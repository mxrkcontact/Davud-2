// Fallen Thrones - SURVIVAL: LETZTER SCHLAG (N41, Chat SCHLAG). Wer einen Boss zuletzt trifft, bekommt eine kurze eigene Szene (Bewegungen: schlag3d.js).
// Nur echte Bosse, keine Mini-Bosse, nicht im GEGENEINANDER und ARENA-KAMPF. ?schlag=0 schaltet es aus
// =====================================================================================
// Ablauf: tot() in survival.js ruft SCHLAG.los(Boss, Held). Rund 2 Sekunden steht das Spiel (niemand laeuft, niemand stirbt), nur die Szene laeuft. Danach geht es genau dort weiter.
// Trifft Turm, Truppe, Thronling oder Gift zuletzt, zaehlt der Besitzer. Ist er weit weg oder gefallen, erscheint er als leuchtender Geist beim Boss.
// Bild: fuer die Dauer eines Bildes steht in V.P[Platz] ein Doppel des Helden (slg = Szene), das Spiel selbst merkt davon nichts.
// Online rechnet der Host die Uhr und schickt sie als eigenes Feld sl im Schnappschuss. FINALE wartet mit SCHLAG.an() oder SCHLAG.nach(f)
const SCHLAG=(()=>{
 // ---------------------------------------------------------- WERTE (V) alle an einer Stelle
 const W={
  NAH:260,          // bis zu diesem Abstand springt der Held selbst hin, sonst kommt der Geist
  EIN:12,AUS:14,    // Kamera hin und zurueck, in Schritten
  ZOOM:1.3,         // wie nah die Kamera geht
  DREH:.34,         // Kamerafahrt um den Boss, im Bogenmass von einer Seite zur anderen
  LUPE:.34,VOR:5,   // Zeitlupe vor dem letzten Treffer: Tempo und wie viele Takte
  BLITZ:.6,         // Tempo in den ersten 6 Takten
  SCHUTZ:45,        // so lange sind danach alle Helden unverwundbar
  BALKEN:20};       // Hoehe der Filmbalken
 const GROSS={schlange:58,drache:58,koenigin:58,koloss:58,spinnkoenigin:58,baumriese:58,lichkoenig:58,titan:72,kraken:typeof KRAKEN!=='undefined'&&KRAKEN?72:46};   // bei welchem Bild der Zerfall des Bosses gross knallt: das liegt auf dem letzten Treffer
 const HALT={titan:24,...(typeof KRAKEN!=='undefined'&&KRAKEN?{}:{kraken:4})};   // diese zwei (der Kraken nur mit ?kraken=0, der neue baeumt sich erst auf) sacken sofort zusammen (eigene Uhr in der Zeichnung): im Bild stehen sie bis kurz vor dem letzten Treffer noch, siehe steher
 const zerfall=(L,t)=>{const h=HALT[L.m.art],u=t/L.H;return h==null?u*L.gr:u<.9?h*u/.9:h+(L.gr-h)*(u-.9)/.1};
 const AUS=typeof location!=='undefined'&&/[?&]schlag=0/.test(location.search),YS=1.25,R1=v=>Math.round(v*10)/10,klemm=(v,a,b)=>v<a?a:v>b?b:v,weich=t=>t*t*(3-2*t),st=(t,a,b)=>weich(klemm((t-a)/(b-a),0,1));
 const da=()=>typeof Wv!=='undefined'&&Wv&&Wv.arena&&Wv.sl?Wv.sl:null,an=()=>!!da(),gast=()=>NET.role==='guest',held=ci=>typeof SCHLAG3D!=='undefined'?SCHLAG3D.HELD[ci]:null;
 let WARTE=[];
 // ---------------------------------------------------------- START UND ENDE (Host)
 function neu(V,slot,geist,b,x0,y0,t){const p=V.P[slot],F=p&&held(p.ci);if(!F)return null;
  const L={t:t||0,vt:t||0,n:0,s:slot,ci:p.ci,g:geist,b,x0,y0,H:F.H,E:F.E,F,sp:[],R:[1,0],T:[0,1],seite:1};
  if(V.v3&&typeof K3D!=='undefined'){const v=K3D.view(V,mySlot()),r=K3D.toWorldD(v,1,0),q=K3D.toWorldD(v,0,1),l=Math.hypot(r[0],r[1])||1;L.R=[r[0]/l,r[1]/l];L.T=[q[0]/l,q[1]/l]}
  L.seite=(x0-b.x)*L.R[0]+(y0-b.y)*YS*L.R[1]>0?1:-1;if(typeof SCHLAG3D!=='undefined')ruf(()=>SCHLAG3D.richte(L));return L}
 function los(m,k){const V=Wv;if(AUS||!V||!V.srv||V.du||V.ka||V.sl||!m||!m.boss||m.mini||V.phase!=='fight'||gast()||!k||!k.isHero||k.gone||V.P[k.slot]!==k)return false;
  const z=typeof K3D!=='undefined'&&V.v3?K3D.hAt(m.x,m.y):0,geist=k.down||Math.hypot(k.x-m.x,(k.y-m.y)*YS)>W.NAH?1:0,L=neu(V,k.slot,geist,{x:m.x,y:m.y,z,r:m.r||30},k.x,k.y,0);
  if(!L)return false;L.m=m;L.gr=GROSS[m.art]||50;V.sl=L;return true}
 // Was sonst gleich beim Tod des Bosses knallt, kommt erst mit dem letzten Treffer
 function spaeter(m,f){const L=da();if(L&&L.m===m&&L.t<L.H)L.sp.push(f);else f()}
 // Boss und letzter Held fallen fast zugleich: der Boss zaehlt zuerst. Liegen nach der Szene alle, steht der auf, der ihn besiegt hat, sonst kaeme doch noch GEFALLEN
 function steht(V,L){const P=V.P.filter(p=>p&&!p.gone),p=V.P[L.s];if(V.phase!=='fight'||!p||p.gone||!P.every(q=>q.down))return;const x=p.x,y=p.y;arRespawn(p);if(!K3D.solid(x,y)){p.x=x;p.y=y;H3.place(p)}p.rd=0;p.inv=Math.max(p.inv||0,W.SCHUTZ)}
 function schluss(){const V=Wv,L=V.sl;V.sl=null;for(const f of L.sp.splice(0))ruf(f);if(!gast())for(const p of V.P)if(p&&!p.down&&!p.gone)p.inv=Math.max(p.inv||0,W.SCHUTZ);
  if(!gast())ruf(()=>steht(V,L));
  if(typeof SCHLAG3D!=='undefined')SCHLAG3D.ende(L);for(const f of WARTE.splice(0))ruf(f)}
 const ruf=f=>{try{f()}catch(e){console.error('LETZTER SCHLAG',e)}};
 const nach=f=>{if(an())WARTE.push(f);else f()};
 // ---------------------------------------------------------- EIN SCHRITT: t = Uhr der Szene, laeuft in der Zeitlupe langsamer
 function takt(){const L=Wv.sl;L.n++;L.vt=L.t;L.t+=L.t<6?W.BLITZ:L.t>=L.H-W.VOR&&L.t<L.H?W.LUPE:1;
  if(typeof SCHLAG3D!=='undefined')ruf(()=>SCHLAG3D.takt(L));
  if(L.t>=L.H&&L.vt<L.H)for(const f of L.sp.splice(0))ruf(f)}
 {const s0=stepArena;stepArena=function(){const V=Wv,L=da();if(!L)return s0();
   const I=inputsAll();if(exitCheck()){V.sl=null;WARTE=[];zurAuswahl();return}mouse.click=false;
   if(gast()){sendIn(Object.assign({},I.all,{ax:0,ay:0}));takt();if(L.t>=L.E+30)schluss();arCam();return}
   for(const k in NET.rin){NET.rin[k].p=0;NET.rin[k].z=null}   // Druecke der Gaeste aus der Szene verfallen, sonst schlagen sie danach alle auf einmal zu
   V.frame++;takt();const m=L.m,t=L.t;
   if(m&&m.act==='die'){m.at=Math.max(m.at|0,Math.floor(t<L.H?zerfall(L,t):L.gr+t-L.H));if(m.flash>0)m.flash--;if(L.F.hiebe&&L.F.hiebe.some(h=>h<=t&&h>L.vt))m.flash=7}
   for(const p of V.P)if(p&&p.down&&p.at<60){p.at++;if(p.flash>0)p.flash--}
   if(t>=L.E)schluss();sendArenaSnap();arCam()}}
 // ---------------------------------------------------------- ONLINE: eigenes Feld lsz (sl ist schon die Munition) [Uhr, Platz, Geist, Boss x, y, z, r, Held x, y]
 {const a0=sendAll;sendAll=function(o){const L=o&&o.t==='as'&&da();if(L)o.lsz=[R1(L.t),L.s,L.g,R1(L.b.x),R1(L.b.y),R1(L.b.z),L.b.r,R1(L.x0),R1(L.y0)];return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||AUS)return;const q=d&&d.lsz;if(!q){if(V.sl)schluss();return}
   if(!V.sl)V.sl=neu(V,q[1],q[2],{x:q[3],y:q[4],z:q[5],r:q[6]},q[7],q[8],q[0]);else if(Math.abs(V.sl.t-q[0])>4){V.sl.t=q[0]}}}
 // ---------------------------------------------------------- KAMERA: zum Boss, etwas naeher, langsam um ihn herum
 const kraft=()=>{const L=da();return L?st(L.t,0,W.EIN)*(1-st(L.t,L.E-W.AUS,L.E)):0};
 {const z0=KAM.zug,m0=KAM.zoom;KAM.zug=function(p){const L=da();if(!L||L.t>L.E-W.AUS*.6)return z0.call(KAM,p);const s=L.seite*(L.F.kx??12),h=L.F.kh?L.F.kh(L.t):0;z0.call(KAM,p);return{x:L.b.x+L.R[0]*s,y:L.b.y+L.R[1]*s/YS,z:L.b.z+18+h}};
  KAM.zoom=function(){const k=kraft(),z=m0.call(KAM);if(!k)return z;const n=typeof KAMN!=='undefined'?KAMN.abstand():1;return z+(W.ZOOM*n*(da().F.zoom||1)-z)*k}}
 if(typeof KAMN!=='undefined'&&KAMN.neigung){let D=0;const n0=KAMN.neigung;KAMN.neigung=function(){if(D){K3D.dreh=(K3D.dreh||0)-D;D=0}const r=n0.apply(this,arguments),L=da();if(L){D=kraft()*W.DREH*(L.t/L.E-.5)*L.seite;if(D)K3D.dreh=(K3D.dreh||0)+D}return r}}
 // ---------------------------------------------------------- BILD
 let DO=null;   // das Doppel: ein Objekt je Szene, sonst halten es Merker im Bild fuer immer neue Helden
 function doppel(V,L){const p=V.P[L.s];if(!p)return null;if(!DO||DO.L!==L)DO={L,p:{}};const q=DO.p;Object.assign(q,p,{down:false,act:'idle',at:0,mv:null,rush:null,dash:0,flash:0,stun:0,spin:0,invis:0,flug:0,luft:null,shield:0,drain:null,nin:null,stu:null,frz:0,inv:L.g?9:0,slg:L});
  const o=typeof SCHLAG3D!=='undefined'?SCHLAG3D.ort(L):null;if(o){q.x=o.x;q.y=o.y;q.z=o.z;q.f=o.f}return q}
 // Kraken und Titan stehen im Bild noch, bis der letzte Treffer kommt, und zucken bei jedem Hieb
 let DB=null;
 function steher(V,L){if(L.t>=L.H*.93)return-1;const i=V.al.findIndex(m=>m&&m.boss&&m.act==='die'&&HALT[m.art]!=null);if(i<0)return-1;const m=V.al[i];if(!DB||DB.L!==L)DB={L,m:{}};const h=(L.F.hiebe||[]).filter(h=>h<=L.t).pop(),k=h==null?99:L.t-h;Object.assign(DB.m,m,{act:k<9?'hit':'idle',at:k<9?Math.floor(k):0,ma:''});return i}
 {const d0=drawArena;drawArena=function(){const V=Wv,L=da();if(!L)return d0();const s=L.s,p=V.P[s],q=doppel(V,L);if(!q)return d0();const A=V.al,i=steher(V,L),m=A[i];V.P[s]=q;if(i>=0)A[i]=DB.m;try{return d0()}finally{if(Wv===V&&V.P[s]===q)V.P[s]=p;if(i>=0&&A[i]===DB.m)A[i]=m}}}
 // Anzeige: schmale Filmbalken und wer es war. Alles andere ist so lange weg
 const NAME_=(V,L)=>{const p=V.P[L.s];return p?String(arName(p)).toUpperCase():''};
 function film(V,L){const k=kraft(),b=W.BALKEN*k;ctx.save();ctx.fillStyle='#04080e';ctx.fillRect(-OX-2,-2,CW+4,b+2);ctx.fillRect(-OX-2,H-b,CW+4,b+4);
  if(L.t<5){ctx.globalAlpha=.55*(1-L.t/5);ctx.fillStyle='#ffffff';ctx.fillRect(-OX-2,-2,CW+4,H+4)}
  const u=st(L.t,L.H+3,L.H+10)*(1-st(L.t,L.E-10,L.E-1));if(u>0){ctx.globalAlpha=u;const y=W.BALKEN+9,x=W2()+(1-u)*30;ANZ.zeile('LETZTER SCHLAG',x,y,200,'#ffffff');ST.gross(NAME_(V,L),x,y+11,16,'#ffe9a0')}ctx.restore()}
 const W2=()=>-OX+CW/2;
 {const h0=arenaHUD;arenaHUD=function(){const L=da();if(!L)return h0();film(Wv,L)}}
 for(const k of['name','eigen']){const a0=ANZ[k];if(a0)ANZ[k]=function(...a){if(!an())return a0(...a)}}
 if(typeof SCHIM!=='undefined'){const h0=SCHIM.held;SCHIM.held=function(p){const r=h0.apply(this,arguments);return p&&p.slg?Object.assign({},r,{ring:null,sil:null}):r}}   // kein Ring unter den Fuessen, er floege sonst mit
 {const t0=drawTouch;drawTouch=function(...a){if(scene==='arena'&&an())return;return t0(...a)}}
 return{W,GROSS,HALT,los,an,nach,spaeter,held,get da(){return da()},st,klemm}})();
