// Fallen Thrones - GLANZ: Licht, Farbe, Kamera und Momente im 3D-Kampf (Ideen 344 bis 364). Nur Bild, nie Spielregel.
// Online geht nichts uebers Netz, ausser der Tageszeit (355): die waehlt der Host und schickt sie mit der Runde (Wv.tz), so wie die Kamera.
// =====================================================================================
// PUNKTE (Code Z<n>, Varianten a/b/c, o = aus). Schalter: localStorage davud_glanz {"2":"b",...}, Adresse ?z2=b (wird gemerkt), ?z=0 alles aus, GLZ.setze(n,v)
//  Z2 Randlicht (348)   Z3 Farbstimmung (351)   Z4 Leuchtpunkte (352)   Z5 Kamera mit Schwung (356)
//  Z6 Himmel und Tageszeit (355)   Z7 Wasser, Lava, Eis (350)   Z8 Ultimate-Moment (358)   Z9 Mikro-Zeitlupe und Zoom-Puls (344)
// KOSTEN UND STUFEN (364): jeder Punkt hat eine Stufe s. 0 = laeuft auch auf NIEDRIG, 1 = HOCH und Automatik-Stufe 1 bis 3, 2 = nur HOCH ohne Senkung.
//  Senkt die Automatik (wache in arena3d.js, A3D.stufe()), fallen die Punkte mit s 2 sofort weg; GRAFIK NIEDRIG laesst nur s 0 an.
//  GLZ.kosten() = Rechenzeit je Bild und Punkt (Haupt-Thread, ms, geglaettet). Die Last der Grafikkarte misst .claude/s_kosten.mjs durch Ein- und Ausschalten.
// Teile: glanz.js (Schalter, Stufen, Uhr, Farbstimmung, Kamera, Momente), glanz_licht.js (Randlicht, Leuchtpunkte), glanz_himmel.js (Himmel, Tageszeit, Wasser)
const GLZ=(()=>{
 const PK={2:{id:348,v:'abc',d:'b',s:1},3:{id:351,v:'abc',d:'a',s:0},4:{id:352,v:'abc',d:'a',s:1},5:{id:356,v:'abc',d:'b',s:0},
  6:{id:355,v:'abc',d:'a',s:2},7:{id:350,v:'ab',d:'a',s:2},8:{id:358,v:'abc',d:'a',s:2},9:{id:344,v:'ab',d:'a',s:1}};
 const KEY='davud_glanz';let W={};try{W=JSON.parse(store.get(KEY)||'{}')||{}}catch(e){W={}}
 {const U=new URLSearchParams(location.search);let neu=false;for(const n in PK){const v=U.get('z'+n);if(v&&(v==='o'||PK[n].v.includes(v))){W[n]=v;neu=true}}
  if(U.get('z')==='0'){for(const n in PK)W[n]='o';neu=true}if(U.get('z')==='1'){W={};neu=true}if(neu)store.set(KEY,JSON.stringify(W))}
 const v=n=>{const x=W[n];return x&&(x==='o'||PK[n].v.includes(x))?x:PK[n].d};
 // Stufe des laufenden Kampfbilds: 0 NIEDRIG, 1 HOCH aber von der Automatik gesenkt, 2 HOCH voll
 const lv=()=>typeof A3D==='undefined'||!A3D.on||!A3D.q?0:!A3D.q()?0:A3D.stufe()>0?1:2;
 const an=n=>v(n)!=='o'&&lv()>=PK[n].s;
 // ---------------------------------------------------------- RECHENZEIT je Punkt (364)
 const KO={};function zeit(n,f){const t=performance.now();try{return f()}finally{const d=performance.now()-t;KO[n]=(KO[n]??d)+(d-(KO[n]??d))*.05}}
 // ---------------------------------------------------------- BILDUHR: laeuft in der Zeitlupe langsamer, sonst wie tick. Das Spiel merkt davon nichts
 // lupe: {bis: tick, f: Faktor}. uhr() = Faktor jetzt (1 normal). t = eigene Uhr fuer Glanz-Bewegungen (Wolken, Wasser, Pulsieren)
 let lp=null,uT=0;const U={t:0};
 function uhrTakt(){const d=tick-uT;uT=tick;if(d<=0||d>30)return;U.t+=d*uhr()}
 function uhr(){if(!lp)return 1;if(tick>=lp.bis){lp=null;return 1}return lp.f}
 function lupe(n,f){const b=tick+n;if(!lp||lp.bis<b)lp={bis:b,f:Math.min(f,lp?lp.f:1)}}
 // ---------------------------------------------------------- FARBSTIMMUNG (351): eine bildfuellende Flaeche als letztes Netz im 3D-Bild. Vorher eine CSS-Ebene mit soft-light: dafuer musste der Browser das ganze Bild in voller Handy-Aufloesung (3x) jedes Mal neu mischen
 // Z3a leicht, Z3b kraeftig, Z3c nur bei Ereignissen (Matchball, eigener K.o., Ultimate). K.o. ueber eine CSS-Ebene (saturation), nur in diesem Moment
 const TON=[['#3fd8ff',.34],['#ff8a3a',.34],['#8ab8ff',.36],['#a8c878',.34]];   // Atlantis tuerkis, Asche warm, Eiskrone kalt, Totenwald gruen-grau
 let te=null,tk='',ec=-1,tt=0,tw=false,tq=null;
 // Neues Bild = A + C * altes Bild je Farbkanal, die beste Gerade durch die alte soft-light-Kurve (gemessen an allen vier Welten, im Mittel 2 bis 3 von 255 daneben): helle Farbkanaele legen etwas dazu (TH), dunkle nehmen anteilig weg (TD)
 // Ebene 1: nur die Kampfkamera sieht die Flaeche, Portraets und Karten nicht
 const TH=.15,TD=.37,tonStoff=T=>new T.ShaderMaterial({vertexShader:'void main(){gl_Position=vec4(position.xy*2.,0.,1.);}',fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,0.);}',uniforms:{uC:{value:new T.Color(0,0,0)}},transparent:true,depthTest:false,depthWrite:false,fog:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ConstantColorFactor,blendColor:new T.Color(1,1,1),blendAlpha:1});
 function tonNetz(g){const{T,cam}=A3D.teile(),m=tonStoff(T),q=new T.PlaneGeometry(1,1);q.deleteAttribute('normal');q.deleteAttribute('uv');tq=new T.Mesh(q,m);tq.frustumCulled=false;tq.renderOrder=999;tq.layers.set(1);cam.layers.enable(1);g.add(tq);g.userData.mats.push(m)}
 function ebene(z){const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;touch-action:none;z-index:0;display:none;mix-blend-mode:'+z;
  const r=document.getElementById('klook-rand');document.body.insertBefore(d,r&&r.parentNode===document.body?r:cv);return d}   // unter dem dunklen Rand
 function lage(d,r){const s=d.style;s.left=r.left+'px';s.top=r.top+'px';s.width=r.width+'px';s.height=r.height+'px'}
 function tonAus(){if(te&&te.style.display!=='none')te.style.display='none';ec=-1}
 function wachT(){if(!tw)return;if(performance.now()-tt>150){tonAus();tw=false;return}requestAnimationFrame(wachT)}
 // c = Farbe, a = Deckkraft (0 = aus), g = Grau-Anteil (eigener K.o., 0..1)
 function ton(c,a,g){if(tq){if(tq.visible=a>=.01){const m=tq.material,A=m.uniforms.uC.value,C=m.blendColor;for(let i=0;i<3;i++){const k=a*(parseInt(c.slice(1+i*2,3+i*2),16)/127.5-1),n='rgb'[i];A[n]=k>0?k*TH:0;C[n]=k>0?1:1+k*TD}}}
  if(g<.01&&!(ec>0))return;if(!te){te=ebene('saturation');te.style.background='#808080'}tt=performance.now();if(!tw){tw=true;requestAnimationFrame(wachT)}
  const r=cv.getBoundingClientRect(),k=r.left+'|'+r.top+'|'+r.width+'|'+r.height;if(k!==tk){tk=k;lage(te,r)}
  g=Math.round(g*50)/50;if(g!==ec){ec=g;if(g<.01)te.style.display='none';else{te.style.opacity=g;te.style.display='block'}}}
 const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((x,i)=>Math.round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('')};
 // ---------------------------------------------------------- MOMENTE: eigenes Ultimate (358), eigener K.o. und Kill (344). Nur beim eigenen Geraet
 const HF=['#ffe08a','#ffa040','#ff3a20','#b070ff','#6fc8ff','#3ddc84','#ff2040','#ffd040','#fff060','#8cff60','#a0fff0','#ff7020','#9ad040','#c0a0ff','#6a6aff','#ff5070','#ffcc40'];   // Heldenfarbe je Held 0 bis 16
 let mV=null,mU=0,mD=false,mF='',mo=null,ko=0;   // mo = laufender Moment {art, t0, c}
 function moment(art,c,von){mo={art,t0:tick,c};if(art==='ult'){if(an(8)){lupe(24,v(8)==='b'?.35:.5);if(typeof KAM!=='undefined'&&KAM.puls)KAM.puls(v(8)==='c'?1.12:1.2,40)}}
  else if(an(9)){lupe(10,.5);if(typeof KAM!=='undefined'&&KAM.puls)KAM.puls(1.15,26);if(von&&v(9)==='a'&&typeof KAM!=='undefined')KAM.stoss(von[0],von[1],7)}}
 function wache(V,me){if(V!==mV){mV=V;mU=me?me.aid|0:0;mD=!!(me&&me.down);mF=V.feed&&V.feed[0]?V.feed[0].join():'';mo=null;lp=null;ko=0;return}
  if(!me||V.phase!=='fight'||(typeof MB!=='undefined'&&MB.lupe&&MB.lupe()))return;
  if(me.act==='ult'&&(me.aid|0)!==mU&&me.at<4){mU=me.aid|0;moment('ult',HF[me.ci]||'#ffffff')}
  const f=V.feed&&V.feed[0],fk=f?f.join():'';if(fk!==mF){mF=fk;const ms=mySlot();
   if(f&&f[1]===ms&&f[3]!==ms){const o=V.P[f[3]];moment('kill','#ffd040',o&&me?[o.x-me.x,(o.y-me.y)*1.25]:null)}}
  const d=!!me.down;if(d&&!mD){ko=tick;let k=null;if(f&&f[3]===mySlot())k=V.P[f[1]];moment('ko','#000000',k?[me.x-k.x,(me.y-k.y)*1.25]:null)}mD=d}
 // Staerke des Moments 0..1 (fuer Licht, Rand und Ton)
 const mS=()=>{if(!mo||mo.art!=='ult'||!an(8))return 0;const t=tick-mo.t0;return t<0||t>60?0:t<4?t/4:t<30?1:1-(t-30)/30};
 // ---------------------------------------------------------- KAMERA MIT SCHWUNG (356): Vorlauf in Laufrichtung, Mitziehen beim Dash, leicht zur Zielseite
 // Z5a leicht, Z5b mittel, Z5c kraeftig. Nur Bild: die Steuerung rechnet weiter ueber K3D.toWorldD, der Held bleibt sichtbar
 const VL={a:[16,7],b:[28,11],c:[42,15]};let kx=0,ky=0,kvx=0,kvy=0,kpx=null,kpy=0,kT=-1,kV=null,gx=0,gy=0;
 function kam(me){const V=Wv;if(!me||!V||!V.P||me!==V.P[mySlot()]||!an(5)||V.phase!=='fight'){kpx=null;kx*=.9;ky*=.9;return kx||ky?{x:kx,y:ky}:null}
  if(V!==kV){kV=V;kx=ky=kvx=kvy=gx=gy=0;kpx=null}
  if(tick!==kT){const n=Math.min(4,tick-kT);kT=tick;if(kpx!=null&&n>0){const dx=(me.x-kpx)/n,dy=(me.y-kpy)/n,ok=Math.hypot(dx,dy)<20;gx+=((ok?dx:0)-gx)*.25;gy+=((ok?dy:0)-gy)*.25}kpx=me.x;kpy=me.y;
   const[L,Z]=VL[v(5)],sp=Math.hypot(gx,gy),dash=me.act==='dash'||me.act==='charge'?1.6:1,f=sp>.05?Math.min(1,sp/2.2)*L*dash/sp:0;let zx=gx*f,zy=gy*f;
   const Zk=typeof STEUER!=='undefined'&&STEUER.kegel?STEUER.kegel():null;if(Zk&&isFinite(Zk.a)&&Zk.art!=='kreis'){zx+=Math.cos(Zk.a)*Z;zy+=Math.sin(Zk.a)*Z/K3D.YS}   // Zielrichtung in echter Tiefe
   if(me.down||me.gone){zx=zy=0}
   // Feder ohne Ueberschwingen (kritisch gedaempft): beschleunigt und bremst weich
   for(let i=0;i<n;i++){const w=.16;kvx+=((zx-kx)*w*w-2*w*kvx);kvy+=((zy-ky)*w*w-2*w*kvy);kx+=kvx;ky+=kvy}}
  return{x:kx,y:ky}}
 // ---------------------------------------------------------- JEDES 3D-BILD (aus frame3 in arena3d.js)
 const hooks=[],wh=[],ph=[T=>[tonStoff(T)]];   // weitere Teile haengen sich hier ein: hooks f(V,q,me) je Bild, wh f(g,V,q,wd,o) beim Aufbau der Welt, ph f(T,q) = Stoffe zum Vorab-Uebersetzen
 function bild(V,q,me){uhrTakt();wache(V,me);for(const h of hooks)h(V,q,me);zeit(3,()=>stimmung(V,me))}
 function stimmung(V,me){if(!an(3)||A3D.stufe()>1){ton('',0,0);return}const wd=Math.max(0,Math.min(3,V.world|0)),art=v(3),[c0,a0]=TON[wd];
  let c=c0,a=art==='c'?0:art==='b'?a0*1.45:a0;
  const tz=typeof GLZH!=='undefined'?GLZH.ton(V):null;if(tz){c=mix(c,tz[0],tz[1]);a=Math.max(a,art==='c'?0:tz[2])}
  if(V.phase==='fight'&&typeof MB!=='undefined'&&MB.hat&&V.score.some((s,i)=>MB.hat(i))){c=mix(c,'#ff9a30',.55);a=Math.max(a,.3)+.08}
  const m=mS();if(m>0&&mo){c=mix(c,mo.c,m*.85);a=a+(.62-a)*m}
  let g=0;if(ko){const t=(tick-ko)/60;if(t>=0&&t<1.6)g=t<1?.85:.85*(1-(t-1)/.6);else ko=0}
  ton(c,a,g)}
 return{PK,v,an,lv,zeit,KO,uhr,lupe,U,bild,kam,hooks,wh,ph,mS,mo:()=>mo,HF,mix,
  welt(g,V,q,wd,o){tq=null;try{tonNetz(g)}catch(e){console.warn('GLANZ: Farbstimmung',e)}for(const f of wh)try{f(g,V,q,wd,o)}catch(e){console.warn('GLANZ: Welt',e)}},
  proben(T,q){const L=[];for(const f of ph)try{L.push(...f(T,q))}catch(e){console.warn('GLANZ: Stoff',e)}return L},
  setze(n,x){if(!PK[n])return;if(x==null)delete W[n];else W[n]=x;store.set(KEY,JSON.stringify(W))},
  // Rechenzeit je Punkt in ms (Haupt-Thread)
  kosten(){const o={};for(const n in KO)o['Z'+n]=+KO[n].toFixed(3);return o},
  // eigener Held weiss umrandet im Ultimate-Moment (358)
  weiss:p=>mS()>.05&&p&&p.slot===mySlot()&&Wv&&p===Wv.P[mySlot()],
  // dunkler im Ultimate-Moment: Licht der Welt (KLOOK.drama, 0..1, hier bis 1,35)
  drama:()=>mS()*(v(8)==='b'?1.35:1.2),
  aus(){tonAus()}}})();
// Licht bei Ultimates staerker, eigener Held weiss umrandet (358)
{const d0=KLOOK.drama;KLOOK.drama=function(V){const d=d0(V),m=GLZ.drama();return m>d?m:d}}
{const r0=KLAR3.rand;KLAR3.rand=function(p){return GLZ.weiss(p)?'#ffffff':r0(p)}}
