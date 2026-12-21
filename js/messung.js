// Fallen Thrones - Messanzeige (nur Anzeige, nie Spielregel)
// Zeigt (im Kampf oben links): echte Bilder je Sekunde (Takt des Bildschirms), Zeit zwischen zwei Bildern (Schnitt und langsamstes der letzten Sekunde),
// Rechenzeit je Bild (step + draw im Haupt-Thread), im 3D-Kampf dazu Zeichenaufrufe, Dreiecke, Grafik-Stufe und Pixeldichte.
// Aufgeteilt: SCHRITT (Spielregeln, alle Schritte des Bildes), davon BOTS, MALEN (Rest); 3D (geglaettet): FIG = Figuren sammeln und Knochen, TAFELN = Bildtafeln, RENDER = Three.js samt Schatten (nur Haupt-Thread, ohne Grafikkarte), HUD
// Einschalten: Adresse mit ?mess=1 (?mess=0 aus), Taste F3 oder MESSUNG im Pause-Menue. Gemerkt in davud_mess, Standard aus.
const MESS=(()=>{const KEY='davud_mess',q=new URLSearchParams(location.search).get('mess');
 if(q==='1'||q==='0')store.set(KEY,q);
 let an=store.get(KEY)==='1',lauf=false,rz=0,rzS=0,rzB=0,last=0;
 const B=[],R=[];let fps=0,dS=0,dM=0,rS=0,rM=0,sS=0,sB=0,aS=0,aB=0,t0=0;   // B: Abstaende der Bilder, R: Rechenzeit je Bild (letzte Sekunde); sS/sB: Spielschritt und Bots je Bild
 // eigener Bildtakt: misst, wie oft der Browser wirklich ein Bild anbietet, auch wenn das Spiel in diesem Bild nichts malt
 function tak(t){if(!an){lauf=false;return}if(last){const d=t-last;if(d<500){B.push(d);R.push(rz);aS+=rzS;aB+=rzB}}rz=rzS=rzB=0;last=t;
  if(!t0)t0=t;if(t-t0>=1000){const n=B.length;if(n){let s=0,m=0,s2=0,m2=0;for(let i=0;i<n;i++){s+=B[i];if(B[i]>m)m=B[i];s2+=R[i];if(R[i]>m2)m2=R[i]}fps=1000*n/s;dS=s/n;dM=m;rS=s2/n;rM=m2;sS=aS/n;sB=aB/n}B.length=R.length=0;aS=aB=0;t0=t}
  requestAnimationFrame(tak)}
 function starte(){if(an&&!lauf){lauf=true;last=0;t0=0;requestAnimationFrame(tak)}}
 function um(){an=!an;store.set(KEY,an?'1':'0');fps=dS=dM=rS=rM=sS=sB=0;starte()}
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
 return{an:()=>an,um,werte:()=>({fps,dS,dM,rS,rM,sS,sB})}})();
