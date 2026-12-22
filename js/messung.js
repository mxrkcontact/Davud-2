// Fallen Thrones - Messanzeige (nur Anzeige, nie Spielregel)
// Zeigt (im Kampf oben links): echte Bilder je Sekunde (Takt des Bildschirms), Zeit zwischen zwei Bildern (Schnitt und langsamstes der letzten Sekunde),
// Rechenzeit je Bild (step + draw im Haupt-Thread), im 3D-Kampf dazu Zeichenaufrufe, Dreiecke, Grafik-Stufe und Pixeldichte.
// Aufgeteilt: SCHRITT (Spielregeln, alle Schritte des Bildes), davon BOTS, MALEN (Rest); 3D (geglaettet): FIG = Figuren sammeln und Knochen, TAFELN = Bildtafeln, RENDER = Three.js samt Schatten (nur Haupt-Thread, ohne Grafikkarte), HUD
// TAFEL (Tempo 22.12.): mit eingeschalteter Messung kommt nach jeder 3D-Runde ab 20 Sekunden eine grosse Uebersicht, gedacht fuer EIN Bildschirmfoto. Sie bleibt auf dem Geraet, nichts wird gesendet.
// Einschalten: Adresse mit ?mess=1 (?mess=0 aus), Taste F3 oder MESSUNG im Pause-Menue. Gemerkt in davud_mess, Standard aus.
const MESS=(()=>{const KEY='davud_mess',q=new URLSearchParams(location.search).get('mess');
 if(q==='1'||q==='0')store.set(KEY,q);
 let an=store.get(KEY)==='1',lauf=false,rz=0,rzS=0,rzB=0,last=0;
 const B=[],R=[];let fps=0,dS=0,dM=0,rS=0,rM=0,sS=0,sB=0,aS=0,aB=0,t0=0;   // B: Abstaende der Bilder, R: Rechenzeit je Bild (letzte Sekunde); sS/sB: Spielschritt und Bots je Bild
 // eigener Bildtakt: misst, wie oft der Browser wirklich ein Bild anbietet, auch wenn das Spiel in diesem Bild nichts malt
 function tak(t){if(!an){lauf=false;return}if(last){const d=t-last;runde(d);if(d<500){B.push(d);R.push(rz);aS+=rzS;aB+=rzB}}rz=rzS=rzB=0;last=t;
  if(!t0)t0=t;if(t-t0>=1000){const n=B.length;if(n){let s=0,m=0,s2=0,m2=0;for(let i=0;i<n;i++){s+=B[i];if(B[i]>m)m=B[i];s2+=R[i];if(R[i]>m2)m2=R[i]}fps=1000*n/s;dS=s/n;dM=m;rS=s2/n;rM=m2;sS=aS/n;sB=aB/n}B.length=R.length=0;aS=aB=0;t0=t}
  requestAnimationFrame(tak)}
 // ---------------------------------------------------------- RUNDE MITSCHREIBEN (nur Kampf, ohne Pause und ohne Zeit im Hintergrund)
 let G=null,pan=null,hg=false;document.addEventListener('visibilitychange',()=>{hg=true});
 const mon=()=>Wv&&Wv.srv&&typeof SURV!=='undefined'&&SURV.alle?SURV.alle().length:0;
 function runde(d){const drei=scene==='arena'&&typeof Wv!=='undefined'&&Wv&&typeof A3D!=='undefined'&&A3D.on;
  if(G&&(!drei||Wv!==G.V||Wv.phase==='over')){const g=G;G=null;if(g.s>=20000)setTimeout(()=>zeige(g),drei&&Wv===g.V?2500:300)}
  if(!drei||Wv.phase!=='fight'){hg=false;return}if(typeof PAUSE!=='undefined'&&PAUSE.steht()||document.hidden||hg){hg=false;if(G)G.nach=2;return}
  if(!G){if(pan)zuTafel();G={V:Wv,D:[],s:0,R:0,S:0,Z:0,max:0,wann:0,mm:0,st:[0,0,0,0,0],lang:[0,0,0],q:A3D.q(),px:'',pm:0,calls:0,tris:0,nach:2,welle:0}}
  if(G.nach>0){G.nach--;return}   // die ersten Bilder nach Start und Pause zaehlen nicht
  if(d>3000)return;const z=A3D.roh||0,I=A3D.info(),m=mon();G.D.push(d);G.s+=d;G.R+=rz;G.S+=rzS;G.Z+=z;if(d>G.max){G.max=d;G.wann=G.s;G.mm=m}G.st[Math.min(4,A3D.stufe())]+=d;G.mo=Math.max(G.mo||0,m);
  if(d>25)G.lang[rz<d*.55?0:z>rz*.5?1:2]++;   // langsames Bild: 0 = Rechnen war kurz, also Grafikkarte oder Geraet, 1 = Uebergabe an die Grafikkarte, 2 = Rechnen
  if(I){G.calls=Math.max(G.calls,I.calls);G.tris=Math.max(G.tris,I.tris)}const c=A3D.teile().gl;if(c&&G.st[A3D.stufe()]>=G.pm){G.pm=G.st[A3D.stufe()];const k=A3D.teile().KM;G.px=Math.round(c.width*k)+' x '+Math.round(c.height*k)}if(Wv.srv)G.welle=Wv.srv.welle|0}
 // Auswertung: langsamste 5 % = Mittel der laengsten 5 % aller Bilder
 function werteAus(g){const D=g.D.slice().sort((a,b)=>b-a),n=D.length||1,k=Math.max(1,Math.round(n*.05)),l5=D.slice(0,k).reduce((a,b)=>a+b,0)/k,med=D[n>>1]||0,u=navigator.userAgent,i=/OS (\d+)[_.](\d+)/.exec(u),V=g.V;
  let gk='';try{const c=A3D.teile().R.getContext(),x=c.getExtension('WEBGL_debug_renderer_info');gk=String(c.getParameter(x?x.UNMASKED_RENDERER_WEBGL:c.RENDERER)||'').slice(0,40)}catch(e){}
  const ve=/[?&]v=(\d+)/.exec((document.querySelector('script[src*="messung.js"]')||{}).src||''),fps=1000*n/Math.max(1,g.s),su=g.lang[0]+g.lang[1]+g.lang[2],pz=x=>su?Math.round(100*x/su)+' %':'0 %';let tief=0;g.st.forEach((t,j)=>{if(t>0)tief=j});
  return{n,fps,l5,med,max:g.max,wann:g.wann/1000,mm:g.mm,h50:D.filter(x=>x>50).length,h100:D.filter(x=>x>100).length,dauer:g.s/1000,rech:g.R/n,schritt:g.S/n,zeich:g.Z/n,su,anteil:g.lang.map(pz),tief,st:g.st.map(t=>Math.round(100*t/Math.max(1,g.s))),q:g.q,auto:K3D.auto(),px:g.px,calls:g.calls,tris:g.tris,mo:g.mo||0,welle:g.welle,
   geraet:(/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':'Rechner')+(i&&/iP(hone|ad)/.test(u)?' iOS '+i[1]+'.'+i[2]:''),schirm:Math.round(screen.width)+' x '+Math.round(screen.height)+' x'+(window.devicePixelRatio||1),kerne:navigator.hardwareConcurrency||0,gk,ver:ve?ve[1]:'',app:!!(navigator.standalone||window.matchMedia&&matchMedia('(display-mode: standalone)').matches),
   spiel:V.srv?'SURVIVAL':V.am==='ffa'?'SHOWDOWN':'3 GEGEN 3',spar:med>30}}
 function zuTafel(){if(pan){pan.remove();pan=null}}
 function zeige(g){if(!an||!g.D)return;const w=werteAus(g),f=(v,k=1)=>v.toFixed(k),gut=w.fps>=57&&w.l5<=25&&w.max<=100,geht=w.fps>=50&&w.l5<=40,F=gut?'#8fff9a':geht?'#ffe080':'#ff8a7a';zuTafel();
  const Z=(a,b,c)=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0;border-bottom:1px solid #1d3442"><span style="color:#9ab8c4">'+a+'</span><b style="text-align:right;color:'+(c||'#fff')+'">'+b+'</b></div>',esc=s=>String(s).replace(/[<>&"]/g,'');
  const links=Z('Bilder je Sekunde',f(w.fps),F)+Z('Langsamste 5 %',f(w.l5)+' ms = '+Math.round(1000/w.l5)+' je Sek.',w.l5<=25?'#8fff9a':w.l5<=40?'#ffe080':'#ff8a7a')+Z('Laengster Haenger',Math.round(w.max)+' ms nach '+Math.round(w.wann)+' s'+(w.mm?', '+w.mm+' Monster':''),w.max<=100?'#8fff9a':'#ffe080')+Z('Haenger ueber 50 / 100 ms',w.h50+' / '+w.h100)+Z('Grafik',(w.q?'HOCH':'NIEDRIG')+(w.auto?' AUTOMATISCH':' FEST'))+Z('Tiefste Stufe',w.auto?w.tief+' von 4':'-')+Z('Zeit je Stufe 0-4',w.st.join(' / ')+' %')+Z('Gemessen',Math.round(w.dauer)+' s, '+w.n+' Bilder'),
   rechts=Z('Rechnen je Bild',f(w.rech)+' ms')+Z('davon Spielregeln',f(w.schritt)+' ms')+Z('davon 3D-Uebergabe',f(w.zeich)+' ms')+Z('davon Rest',f(Math.max(0,w.rech-w.schritt-w.zeich))+' ms')+Z('Langsame Bilder',w.su)+Z('Grafikk. / Ueberg. / Rechnen',w.anteil.join(' / '))+Z('Aufrufe / Dreiecke',w.calls+' / '+Math.round(w.tris/1000)+'k')+Z('Bildgroesse',esc(w.px));
  pan=document.createElement('div');pan.id='mess-tafel';pan.style.cssText='position:fixed;inset:0;z-index:99999;background:#07141d;color:#fff;font:13px/1.25 -apple-system,system-ui,sans-serif;padding:max(8px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));box-sizing:border-box;overflow:auto;touch-action:pan-y;-webkit-user-select:none;user-select:none';
  pan.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:5px"><b style="font-size:17px;color:'+F+'">'+(gut?'FLUESSIG':geht?'FAST FLUESSIG':'RUCKELT')+'</b><span>'+w.spiel+(w.welle?', Welle '+w.welle:'')+(w.mo?', bis '+w.mo+' Monster':'')+'</span><button id="mess-zu" style="font:bold 14px sans-serif;padding:8px 14px;background:#1f5a78;color:#fff;border:0;border-radius:8px">SCHLIESSEN</button></div>'+
   '<div style="display:flex;gap:22px"><div style="flex:1;min-width:0">'+links+'</div><div style="flex:1;min-width:0">'+rechts+'</div></div><div style="margin-top:5px;color:#9ab8c4;font-size:12px">'+esc(w.geraet)+', Schirm '+w.schirm+', '+esc(w.gk)+', Kerne '+w.kerne+', '+(w.app?'als App':'im Browser')+', Version '+w.ver+(w.spar?'<br><b style="color:#ffe080">Nur rund 30 Bilder je Sekunde im Mittel: ist der Stromsparmodus an? Bitte ausschalten und noch einmal messen.</b>':'')+'<br><b style="color:#fff">Bitte jetzt ein Bildschirmfoto machen.</b> Nichts davon wird gesendet.</div>';
  for(const t of['pointerdown','touchstart','mousedown','click'])pan.addEventListener(t,e=>e.stopPropagation());document.body.appendChild(pan);pan.querySelector('#mess-zu').addEventListener('click',zuTafel);letzte=w}
 let letzte=null;
 function starte(){if(an&&!lauf){lauf=true;last=0;t0=0;requestAnimationFrame(tak)}}
 function um(){an=!an;store.set(KEY,an?'1':'0');fps=dS=dM=rS=rM=sS=sB=0;G=null;starte()}
 // Rechenzeit: Huellen um step und draw (Hauptschleife in main.js ruft beide ueber den globalen Namen)
 const s0=step;step=function(){if(!an)return s0();const t=performance.now();try{return s0()}finally{const d=performance.now()-t;rz+=d;rzS+=d}};
 // Bots (arena.js botIn, je Bot und Schritt): Teil des Spielschritts
 if(typeof botIn==='function'){const b0=botIn;botIn=function(){if(!an)return b0.apply(this,arguments);const t=performance.now();try{return b0.apply(this,arguments)}finally{rzB+=performance.now()-t}}}
 const d0=draw;draw=function(){if(!an)return d0();const t=performance.now();try{d0()}finally{rz+=performance.now()-t;mal()}};
 const f1=v=>v.toFixed(1);
 function zeilen(){const L=[Math.round(fps)+' BPS '+f1(dS)+' MS MAX '+Math.round(dM),'RECHNEN '+f1(rS)+' MAX '+Math.round(rM)];
  if(scene==='arena'&&typeof A3D!=='undefined'&&A3D.on&&A3D.info){const I=A3D.info();if(I){L.push(I.calls+' AUFRUFE '+Math.round(I.tris/1000)+'K DREIECKE');
   const st=A3D.stufe?A3D.stufe():0,pr=A3D.dichte?A3D.dichte():0;const P=I.prof||[];L.push('SCHRITT '+f1(sS)+' BOTS '+f1(sB)+' MALEN '+f1(Math.max(0,rS-sS)));
   L.push('3D FIG '+f1(P[4]||0)+' TAFELN '+f1(Math.max(0,(P[1]||0)-(P[4]||0)))+' RENDER '+f1(P[2]||0)+' HUD '+f1(P[3]||0));
   if(typeof Wv!=='undefined'&&Wv&&Wv.srv&&typeof SURV!=='undefined'&&SURV.alle){const d=SURV.deckel?SURV.deckel():99,m=typeof SURV.MAX==='function'?SURV.MAX():20;L.push('MONSTER '+SURV.alle().length+' MAX '+m+(d<m?' DECKEL '+d:''))}   // nur SURVIVAL
   L.push((I.q?'HOCH':'NIEDRIG')+(typeof K3D!=='undefined'&&K3D.auto()?' AUTO '+st:' FEST')+(pr?' X'+pr.toFixed(2):'')+' 3D '+f1(I.ms))}}
  return L}
 // klein und halb durchsichtig: im Kampf oben links in der Ecke (rechts steht die Abschussliste, der Zoom-Knopf liegt weiter innen), sonst oben in der Mitte unter dem Namen
 function mal(){if(!an)return;const L=zeilen(),hd=typeof HD!=='undefined'&&HD.on,sx=hd?HD.sx:1,sy=hd?HD.sy:1,S=5,LH=7,w=Math.max(...L.map(s=>s.length))*S+6,k=scene==='arena',x=k?-OX+2:W/2-w/2,y=k?2:34;
  ctx.save();ctx.setTransform(sx,0,0,sy,OX*sx,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='rgba(0,8,16,.55)';ctx.fillRect(x,y,w,L.length*LH+4);ctx.font=S+'px '+FONT;ctx.textAlign='left';ctx.textBaseline='top';
  L.forEach((s,i)=>{ctx.fillStyle=i===0?(fps>=55?'#8fff9a':fps>=40?'#ffe080':'#ff8a7a'):'#d8f0ff';ctx.fillText(s,x+3,y+3+i*LH)});ctx.restore()}
 addEventListener('keydown',e=>{if(e.code==='F3'){e.preventDefault();um();if(typeof say==='function')say(an?'MESSUNG: AN':'MESSUNG: AUS')}});
 starte();
 return{an:()=>an,um,letzte:()=>letzte,zu:zuTafel,werte:()=>({fps,dS,dM,rS,rM,sS,sB})}})();
