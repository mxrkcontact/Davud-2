// Fallen Thrones - SCHLUSSBILDER: am Ende von 3 gegen 3, Wellen und Duell stehen die Helden in 3D vor dem Thron. Sieger jubeln, Verlierer knien
// Nur Bild, keine Regeln und keine Zeiten. Steht die 3D-Buehne nicht, bleibt das 2D-Bild aus warten.js
// =====================================================================================
const SCHLUSS=(()=>{
 const f2d=f=>H/2/(.2309*f),S={da:false};
 const welt=V=>V.v3?(V.map3d|0)%4:V.world|0;
 // Kamera: f Bildpunkte je Laengeneinheit, der Boden liegt bei gy, die Mitte bei mx
 const kam=(f,gy,mx=W/2,pitch=.06)=>({d:f2d(f),hh:33,pitch,sx:mx,sy:gy-33*f,x:0});
 const blick=(ci,x,f)=>B3D.blick(ci)+Math.atan(x/f2d(f));
 // Malt das Bild, wenn die Buehne fertig ist. Sonst und waehrend des Einblendens malt fn den 2D-Grund
 function bild(o,fn){const w=clamp(o.welt|0,0,3),d=B3D.vor(w)&&B3D.zeige(Object.assign({sieg:true},o,{welt:w}));S.da=d&&B3D.da>.5;if(!d||B3D.da<1){ctx.save();if(d)ctx.globalAlpha=1-B3D.da;fn();ctx.restore()}return d}

 // ---------------------------------------------------------- 3 GEGEN 3
 let T0=-1,TV=null;
 function helden(V,f){const L=V.P.filter(p=>p&&!p.gone),un=V.win===-2,ffa=V.am==='ffa',rang=(a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a),sieger=p=>un||(ffa?p.slot===V.win:p.team===V.win),A=L.filter(sieger).sort(rang),B=L.filter(p=>!sieger(p)).sort(ffa?(a,b)=>a.pl-b.pl:rang).slice(0,ffa?6:9),e=CW/2/f-26,t=tick-T0;
  const h=(p,x,z,art)=>({id:'s'+p.slot,ci:p.ci,evo:p.evo&&p.evo.some(v=>v>=0)?p.evo:null,x,z,a:blick(p.ci,x,f),art,ring:arCol(p)});
  if(un)return A.map((p,i)=>h(p,(i-(A.length-1)/2)*Math.min(48,2*e/Math.max(1,A.length-1)),i%2?-16:0));
  return[...A.map((p,i)=>h(p,[0,-44,44][i]||0,i?-12:4,'sieg')),...B.map((p,i)=>{const s=i%2?1:-1,k=i>>1;return h(p,s*(e-k*34),-16-k*30,'verloren')})].map((q,i)=>Object.assign(q,{y:Math.max(0,1-(t-i*3)/12)**2*(i<A.length?40:0)}))}
 let ZW=false;
 function team2d(V,t){const ffa=V.am==='ffa',un=V.win===-2,L=V.P.filter(p=>p&&!p.gone&&(un||(ffa?p.slot===V.win:p.team===V.win))).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a)),gy=174,al=clamp(t/14,0,1),w=clamp(V.world|0,0,3);
  ctx.save();ctx.globalAlpha*=al;const n=un?0:1;L.slice(n).forEach((p,i)=>{const s=i%2?1:-1,x=W/2+(un?(i-(L.length-1)/2)*52:s*(74+(i>>1)*46));figur(p.ci,x,gy,-s,66,{C:lookC(p.ci,p.evo)})});
  if(n&&L[0])SIEGER.zeichne({w,ci:L[0].ci,C:lookC(L[0].ci,L[0].evo),x:W/2,y:gy,gr:104,t});ctx.restore()}
 // arOver (warten.js) ruft das statt des dunklen Weltbilds
 S.arena=V=>{if(TV!==V){TV=V;T0=tick}const karten=EHRUNG.offen(V),hm=Math.max(50,...V.P.filter(p=>p&&(V.am==='ffa'?p.slot===V.win:p.team===V.win)).map(p=>B3D.hoch('s'+p.slot))),f=karten?Math.min(1.62,112/hm):1.9;let L=helden(V,f),K=kam(f,174);
  if(!karten){const X=W/2-182-OX*.3;L=V.win===-2?[]:L.slice(0,1).map(h=>Object.assign(h,{x:0,z:0,y:0,a:B3D.blick(h.ci)}));K=kam(Math.min(1.75,118/hm),194,X,.05)}
  // Kommt das 3D-Bild nicht (2D-Ansicht oder Aufbau zu langsam), sitzt der Beste auf dem 2D-Thron und sein Team steht daneben
  const t=tick-T0;if(!t)ZW=false;const d=bild({welt:welt(V),helden:L,kam:K},()=>{weltBild(V.world,.78);if(karten&&ZW)team2d(V,t-24)});if(!d&&t>24)ZW=true;if(d){const a=B3D.da;ST.schleier('o',70,.85*a);ST.schleier('u',karten?110:70,.85*a);if(!karten)ST.schleier('r',CW*.75,.8*a)}
  // Krone ueber dem Besten
  if(S.da&&L[0]&&V.win!==-2&&tick-T0>26){const h=L[0],p=B3D.punkt(h.x,B3D.hoch(h.id)*.88+5,h.z);drawCrown(p.x,p.y+Math.sin(tick*.08)*1.5,1.25)}return S.da};
 {const a0=drawArena;drawArena=function(){const V=Wv;if(V&&V.arena&&V.phase==='over'&&V.win!==undefined&&V.win!==-1){if(V.pt<0)B3D.vor(welt(V));else if(B3D.vor(welt(V))){ctx.save();try{arOver()}finally{ctx.restore()}drawExit();return}}a0()}}

 // ---------------------------------------------------------- WELLEN: der beste Held, nach einem Sieg jubelnd, sonst auf den Knien
 {const w0=drawWaves;drawWaves=function(){const V=Wv;if(V&&!V.arena&&V.phase==='over')B3D.vor(V.world);w0()}}
 S.wellen=(o,mv,X,fn)=>{const L=[{id:'mvp',ci:mv.ci,evo:mv.evo&&mv.evo.some&&mv.evo.some(v=>v>=0)?mv.evo:null,x:0,a:B3D.blick(mv.ci),art:o.sieg?'sieg':'verloren',ring:PCOL[mv.s],y:o.sieg?Math.max(0,1-statT/14)**2*46:0}];
  const d=bild({welt:o.wd||0,helden:L,kam:kam(Math.min(1.9,112/B3D.hoch('mvp')),206,X,.05)},fn);if(d){const a=B3D.da;ST.schleier('o',70,.8*a);ST.schleier('u',60,.75*a);ST.schleier('r',CW*.72,.8*a)}
  if(S.da&&statT>26){const p=B3D.punkt(0,B3D.hoch('mvp')*(o.sieg?.88:.62)+5,0);drawCrown(p.x,p.y+Math.sin(tick*.08)*1.5,1.3)}return S.da};

 // ---------------------------------------------------------- DUELL: nach dem Schriftzug steht der Sieger vorn, der Verlierer kniet
 let DG=null,DT=0;const duell=()=>scene==='fight'&&!!G&&G.phase==='over'&&G===DG&&tick-DT>54&&G.wins.some(w=>w>=2);
 function drawDuellEnde(){const s=G.wins.findIndex(w=>w>=2),v=1-s,t=tick-DT-54,ci=G.F[s].ci,cv2=G.F[v].ci,f=1.95,w=clamp(G.wd|0,0,3),x2=Math.min(86,CW/2/f-34);
  const L=[{id:'d'+s,ci,x:0,z:6,a:B3D.blick(ci),art:'sieg',ring:PCOL[s],y:Math.max(0,1-t/13)**2*46},{id:'d'+v,ci:cv2,x:x2,z:-26,a:B3D.blick(cv2)+.35,art:'verloren',ring:PCOL[v]}];
  bild({welt:w,helden:L,kam:kam(Math.min(f,128/B3D.hoch('d'+s)),214)},()=>{weltBild(w,.6);const C=i=>(G.lc&&G.lc[i])||CHARS[G.F[i].ci];figur(cv2,W/2+150+OX*.3,214,-1,62,{alpha:.5,C:C(v)});SIEGER.zeichne({w,ci,C:C(s),x:W/2,y:214,gr:126,t})});
  ST.schleier('o',80,.8);ST.schleier('u',60,.8);const k=ease(clamp(t/14,0,1));ctx.save();ctx.globalAlpha=k;ctx.translate(W/2,38);ctx.scale(1.3-.3*k,1.3-.3*k);ST.gross(CHARS[ci].short+' SIEGT!',0,-18,24,ST.F.gold);ctx.restore();
  const n=i=>mode==='local'?'SPIELER '+(i+1):NET.spect?'P'+(i+1):i===(mode==='guest'?1:0)?'DU':mode==='cpu'?'CPU':'GEGNER';ST.marke(n(s),W/2,51,{al:'center',c:PCOL[s],rand:PCOL[s]});
  ST.gross(G.wins[s]+' : '+G.wins[v],W/2,222,16,'#ffffff');if(S.da&&t>26){const p=B3D.punkt(0,B3D.hoch('d'+s)*.88+5,6);drawCrown(p.x,p.y+Math.sin(tick*.08)*1.5,1.3)}drawExit()}
 {const f0=drawFight;drawFight=function(){if(G&&G.phase==='over'){if(DG!==G){DG=G;DT=tick}B3D.vor(clamp(G.wd|0,0,3));if(duell())return drawDuellEnde()}else DG=null;f0()};
  const t0=touchOverlay;touchOverlay=function(){if(!duell()&&!(scene==='arena'&&ladeT===tick))t0()}}
 return S})();
