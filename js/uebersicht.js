// Fallen Thrones - SURVIVAL: UEBERSICHT (Version 58, Teil O). Ruhiger Boden: was mir gefaehrlich wird, ist immer am deutlichsten, danach die eigene Attacke, alles Verbuendete bleibt leise. Nur Bild, nie Spielregel
// =====================================================================================
// Reihenfolge: 1 Gefahr (Boss, Monster: Geschosse a_m...) mit rotem Rand und bewegter, durchscheinender Fuellung, 2 eigener Held voll, 3 Tuerme (a_b...), Truppen (a_t...), Thronlinge und Waren (a_w...), Mitstreiter leise.
// Trefferflaeche und Dauer bleiben ueberall gleich. Die roten Warnkreise (a_mwarn, a_mlinie, Warnung der Feuerschneise) bleiben genau wie sie waren.
// Wunsch des Nutzers 22.12.2026: die Boeden sollen lebendig bleiben (Flammen, Glut, Schimmer), nur nicht mehr so farbig ins Gesicht knallen. Also bewegt, aber durchscheinend und gedaempft, nie nur ein leerer Kreis
// Varianten: O1a lebendig (immer gleich), O1b feiner und durchsichtiger, O1c passt sich an: bei wenig Betrieb wie a, im Getuemmel gleitend bis b. 0 = altes Bild zum Vergleichen
// Schalter ?o1=a, b, c oder 0 (wird gemerkt), Speicher davud_ruhe, SRUHE.setze(v). Jedes Geraet entscheidet selbst, gelesen wird nur, was auch der Gast hat (Wv.bfl, Wv.proj, Wv.al).
// Wer fragt: FX3.stimme (effekte3d.js) fuer Boegen, Ringe, Teilchen, BAUFX (effekte3d_bau.js) fuer die Turmflaechen, WUCHT fuer den roten Rand. Ausserhalb von SURVIVAL kommt immer null: dort ist jedes Bild wie vorher.
// =====================================================================================
const SRUHE=(()=>{
 const KEY='davud_ruhe',YS=1.25,VA=['0','a','b','c'];let va='c';
 try{const u=new URLSearchParams(location.search).get('o1');if(VA.includes(u))store.set(KEY,u);const s=store.get(KEY);if(VA.includes(s))va=s}catch(e){}
 const an=()=>va!=='0'&&scene==='arena'&&typeof SURV!=='undefined'&&SURV.an(),mix=(a,b,u)=>a+(b-a)*u;
 // ---------------------------------------------------------- BETRIEB: 0 ruhig bis 1 voll, gleitet, damit nichts springt
 let be=0,bt=-1,V0=null;
 function betrieb(){if(V0!==Wv){V0=Wv;be=0;bt=-1}if(bt===tick)return be;const n=bt<0?1:Math.min(30,tick-bt);bt=tick;let z=(Wv.bfl||[]).length*.8;for(const p of Wv.proj)if(!p.dead){const c=p.t.charCodeAt(2);if(p.t[0]==='a'&&p.t[1]==='_'){if(c===109)z+=.7;else if(c===98||c===116||c===119)z+=.35}}   // m, b, t, w
  for(const a of Wv.al)if(a.act!=='die')z+=a.boss?1.5:a.mon?.28:.2;z=clamp((z-2.2)/5.5,0,1);be+=(z-be)*(1-Math.pow(z>be?.94:.985,n));return be}
 const stufe=()=>va==='a'?0:va==='b'?1:betrieb();
 // ---------------------------------------------------------- STIMME: null = voll. Sonst d Deckkraft der Boegen, Ringe, Bodenbilder, n Menge der Teilchen
 const L1={d:1,n:1},L2={d:1,n:1},TWG=new Set(['a_tbd','a_tbe','a_tbg','a_tbh','a_tbk','a_tbl','a_tbn','a_tbo','a_tbp','a_tbr','a_tbs','a_tbu','a_tbw']);   // TWG: Zeichen der Bosse im TOTENWALD (survival_twboss.js). a_tw... = Monster dort. Alles andere mit a_t sind eigene Truppen
 function stimme(o,t){if(!an())return null;const u=stufe();
  if(t&&t[0]==='a'&&t[1]==='_'){const c=t[2];if(c==='m'||TWG.has(t)||c==='t'&&t[3]==='w')return null;if(c==='b'||c==='t'||c==='w'){L1.d=mix(.55,.3,u);L1.n=mix(.6,.35,u);return L1}}
  if(o===mySlot()||o==null||o<0)return null;L2.d=mix(.6,.4,u);L2.n=mix(.7,.5,u);return L2}
 if(typeof FX3!=='undefined'&&FX3.leise)FX3.stimme=stimme;
 // Turmflaechen: f Fuellung (gleitet frei), n Menge der Flammen (nur bei neuer Flaeche neu, darum fest je Variante)
 const FA={f:1,n:1},flaeche=()=>{if(!an())return null;const u=stufe();FA.f=mix(1,.3,u);FA.n=va==='b'?.65:1;return FA};
 const rot=()=>an()?.7:1;   // roter Rand bei einem Treffer auf mich (arena_wucht.js)
 const nach=()=>an()?mix(.6,.35,stufe()):1;   // Nachhall der Boss-Schlaege: Rauch und Risse (effekte3d_magma.js)
 // ---------------------------------------------------------- EREIGNISSE verbuendeter Treffer: der Host schreibt lq dazu, jeder malt sie leise
 let LQ=0;const leis=f=>function(){LQ++;try{return f.apply(this,arguments)}finally{LQ--}},KL=new Set(['ring','puff','spark','dust','sfx']),da=()=>typeof SURV!=='undefined'&&SURV.an();
 {const e0=ev;ev=function(e){if(LQ&&KL.has(e.k)&&da())e.lq=1;return e0(e)}}
 {const x0=execEvent;execEvent=function(e){if(!e.lq||e.k==='sfx'||!an())return x0(e);const u=stufe();if(e.k==='ring'){const n=fxs.length;x0(e);if(fxs.length>n){const f=fxs[fxs.length-1];if(/^#[0-9a-f]{6}$/i.test(f.c||''))f.c+=Math.round(mix(120,64,u)).toString(16).padStart(2,'0')}return}
   const P=parts;parts=[];try{x0(e)}finally{const a=parts,n=Math.ceil(a.length*mix(.5,.25,u));parts=P;for(let i=0;i<n;i++)parts.push(a[i*a.length/n|0])}}}
 {const h0=hitArena;hitArena=function(p,m,b,o){if(!m||!m.mon||!p||p.isHero)return h0(p,m,b,o);LQ++;try{return h0(p,m,b,o)}finally{LQ--}}}
 {const a0=updAllies,a1=leis(a0);updAllies=function(){const V=Wv,a=V&&V.srv&&V.al.length===1&&V.al[0];return(a&&(a.trp||a.pet)?a1:a0).apply(this,arguments)}}
 if(typeof AA!=='undefined'&&AA)for(const t in AA.UPD)if(/^a_[btw]/.test(t)&&(t.startsWith('a_b')?['a_bpfeil','a_bgran','a_bsplit'].includes(t):t.startsWith('a_t')?/^a_t(pfeil|eisen|tor|kugel|klinge|glut|blitz|funke|regen)$/.test(t):true)&&typeof BAU!=='undefined'){const f=AA.UPD[t],g=leis(f);AA.UPD[t]=function(){return(da()?g:f).apply(this,arguments)}}
 // Mitstreiter und Mitspieler: ihre Funken noch einmal kleiner
 {const f0=KLAR3.fremd;KLAR3.fremd=p=>{const v=f0(p);return v<1&&an()?v*mix(.8,.6,stufe()):v}}

 // ---------------------------------------------------------- GEFAHR AM BODEN: duenne Fuellung, roter Rand, helle Innenlinie. Die alten Bilder stehen in survival_monster.js und survival_magma.js
 if(typeof AA!=='undefined'&&AA&&AA.BILD.a_mtinte){const{BILD,oval}=AA,neu=(t,f)=>{const B=BILD[t];if(!B||!B.b)return;const b0=B.b;B.b=(q,k)=>an()?f(q,k,stufe(),b0):b0(q,k)};
  const ROT='#e01020',rand=(q,r,c,a,w=2.6)=>{oval(q.x,q.y,r,null,'#1a0408',.4*a,w+1.6);oval(q.x,q.y,r,null,c,.95*a,w);oval(q.x,q.y,r-2.6,null,'#fff0e0',.45*a,1.1)};
  // Blasen: steigen auf, werden gross und platzen als Ring. n Stueck, c Farbe
  const blasen=(q,r,k,a,n,c)=>{for(let i=0;i<n;i++){const l=34+i*7,z=(k+i*23)%l/l,w=i*2.4+Math.floor((k+i*23)/l)*1.9,d=r*(.2+.5*((i*7+3)%5)/5),x=q.x+Math.cos(w)*d,y=q.y+Math.sin(w)*d/YS;if(z<.7)oval(x,y,r*(.05+.13*z),c,null,.75*a);else oval(x,y,r*(.14+.3*(z-.7)),null,c,.8*a*(1-z)/.3,1.4)}};
  // Schlieren: Boegen, die sich langsam drehen und atmen
  const schlieren=(q,r,k,a,n,c,v=.02)=>{ctx.save();ctx.lineCap='round';ctx.strokeStyle=c;for(let i=0;i<n;i++){const w=i/n*6.283+k*v*(i%2?1:-.7),R=r*(.3+.52*i/n+.05*Math.sin(k*.06+i*2));ctx.globalAlpha=a*(.55+.35*Math.sin(k*.07+i*1.7));ctx.lineWidth=r*.09;ctx.beginPath();ctx.ellipse(q.x,q.y,R,R/YS,0,w,w+1.7);ctx.stroke()}ctx.restore()};
  const lava=(q,a,r,u,k)=>{oval(q.x,q.y,r,'#a83a14',null,mix(.5,.34,u)*a);schlieren(q,r,k,.75*a,4,'#f08a34');blasen(q,r,k,a,4,'#ffc878');rand(q,r,ROT,a)};
  neu('a_mlava',(q,k,u)=>lava(q,Math.min(1,k/8,(MAGMA.LA.a_mlava-k)/20),q.r,u,k));
  neu('a_msaeule',(q,k,u)=>lava(q,Math.min(1,(MAGMA.LA.a_msaeule-k)/16),q.r,u,k));
  neu('a_mwelle',(q,k)=>{const v=Math.min(1,k/MAGMA.LA.a_mwelle),e=1-(1-v)*(1-v);oval(q.x,q.y,q.r*(.35+.75*e),null,'#ff9a30',.8*(1-v),4*(1-v)+1);oval(q.x,q.y,q.r*(.2+.6*e),'#ff6a1a',null,.14*(1-v))});
  neu('a_mtinte',(q,k,u)=>{const a=Math.min(1,k/10,(300-k)/30);oval(q.x,q.y,q.r,'#1a0c28',null,mix(.42,.28,u)*a);schlieren(q,q.r,k,.6*a,5,'#6a3a94',.016);blasen(q,q.r,k,.7*a,3,'#8a5ab8');oval(q.x,q.y,q.r,null,'#120818',.5*a,4.4);oval(q.x,q.y,q.r,null,'#c46aff',.95*a,2.6);oval(q.x,q.y,q.r-2.6,null,'#f4e0ff',.4*a,1.1)});
  neu('a_mgift',(q,k,u)=>{const a=Math.min(1,k/8,(150-k)/24);oval(q.x,q.y,q.r,'#3a8a2a',null,mix(.3,.18,u)*a);schlieren(q,q.r,k,.5*a,3,'#6ab848');blasen(q,q.r,k,.8*a,5,'#9ae070');rand(q,q.r,'#8aff4a',a,2.2)});
  // Riss: Umriss der Spalte mit rotem Rand, innen duenne Glut und ein heller Kern
  neu('a_mriss',(q,k,u)=>{const v=Math.min(1,k/14),a=Math.min(1,(MAGMA.LA.a_mriss-k)/40),n=9,l=Math.hypot(q.vx,q.vy)||1,nx=-q.vy/l,ny=q.vx/l,O=[],U=[],M=[],r=q.r*1.02;
   for(let i=0;i<=n;i++){const s=i/n*v,z=i&&i<n?((i*7)%5-2)*2.6:0,x=q.x+q.vx*s+nx*z,y=q.y+q.vy*s+ny*z*.8,b=r*(i?i<n?1:.35:.6);M.push([x,y]);O.push([x+nx*b,y+ny*b*.8]);U.unshift([x-nx*b,y-ny*b*.8])}
   const zug=L=>{ctx.beginPath();L.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p))};ctx.save();ctx.lineCap=ctx.lineJoin='round';zug(O.concat(U));ctx.closePath();ctx.globalAlpha=mix(.42,.26,u)*a;ctx.fillStyle='#ff6a1c';ctx.fill();ctx.globalAlpha=.4*a;ctx.strokeStyle='#1a0408';ctx.lineWidth=4.2;ctx.stroke();ctx.globalAlpha=.95*a;ctx.strokeStyle=ROT;ctx.lineWidth=2.6;ctx.stroke();
   zug(M);const p=.5+.5*Math.sin(k*.16);ctx.globalAlpha=.6*a;ctx.strokeStyle='#f08a34';ctx.lineWidth=q.r*(.5+.16*p);ctx.stroke();ctx.setLineDash([q.r*.9,q.r*.7]);ctx.lineDashOffset=-k*.7;ctx.globalAlpha=.85*a;ctx.strokeStyle='#ffd890';ctx.lineWidth=q.r*.2;ctx.stroke();ctx.setLineDash([]);ctx.restore()});
  // Feuerschneise: die Warnung bleibt, der brennende Faecher bekommt den Rand der Warnung und nur duenne Glut
  neu('a_mschneise',(q,k,u,b0)=>{const A=MAGMA.ATEM;if(k<A.ab)return b0(q,k);const c=Math.atan2(q.vy,q.vx),a=Math.min(1,(A.bis-k)/12),f=r=>{ctx.beginPath();ctx.moveTo(q.x,q.y);for(let i=0;i<=10;i++){const b=c-A.w+2*A.w*i/10;ctx.lineTo(q.x+Math.cos(b)*r,q.y+Math.sin(b)*r/YS)}ctx.closePath()};
   ctx.save();ctx.globalAlpha=mix(.36,.22,u)*a;ctx.fillStyle='#ff6a1c';f(q.r);ctx.fill();ctx.globalAlpha=.95*a;ctx.strokeStyle=ROT;ctx.lineWidth=3;f(q.r);ctx.stroke();ctx.restore()})}
 return{an,stimme,flaeche,rot,nach,betrieb:()=>an()?betrieb():0,setze(v,merke){if(!VA.includes(v))return va;va=v;if(merke)store.set(KEY,v);return va},get va(){return va}}})();
