// Fallen Thrones - SURVIVAL: HELDEN-WELLEN, Anzeige. Nur Bild. Koepfe als Zeichen, Ansage DAZU KOMMEN FEINDLICHE HELDEN (die Monster der Welle kommen auch), Warnung in der Pause davor. Regeln: survival_helden.js
// =====================================================================================
const SHELDB=(()=>{
 const ROT='#ff5a4a',D=()=>HUDK.DUN;
 // Kopf-Foto im Kreis, Mitte (x,y), Durchmesser g. Ohne Foto (im Kampf entstehen keine) der gemalte Kopf
 function kopf(ci,x,y,g,rand=ROT){circ(ctx,x,y,g/2+1.4,D());circ(ctx,x,y,g/2+.7,rand);ctx.save();ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.clip();const q=ctx.createLinearGradient(0,y-g/2,0,y+g/2);q.addColorStop(0,'#8a2a34');q.addColorStop(1,'#2a0810');ctx.fillStyle=q;ctx.fillRect(x-g/2,y-g/2,g,g);
  const B=typeof B3D!=='undefined'&&B3D.roh,n=SKINS.std(ci);if(B)B3D.foto(ci,'kopf',n);if(!B||!B(ci,'kopf',x,y+g*.427,g*.879,1,1,n)){const k=g/46;drawFighter(ctx,CHARS[ci],x,y+g*.62+18*k,1,IDLE,k*1.25)}ctx.restore()}
 for(const c of SHELD.WER)MZEICHEN['held'+c]=()=>kopf(c,0,0,14.4);
 // Band quer ueber das Bild wie beim Boss: erst der Satz, darunter Koepfe mit Namen
 function ansage(d,A){const S=Wv.srv,L=(A.L||(A.L=[...new Set(SHELD.L.map(p=>p.ci).concat(MZL(A.w)))])),e=ease(clamp(d/8,0,1)),o=ease(clamp((A.D-d)/14,0,1)),y=88;if(e*o<=0)return;
  ctx.save();ctx.globalAlpha*=Math.min(e,o);const z=d<30?Math.sin(d*1.7)*(30-d)/30*2:0,g=ctx.createLinearGradient(0,y-38,0,y+38);g.addColorStop(0,'rgba(60,4,12,0)');g.addColorStop(.25,'rgba(70,6,14,.88)');g.addColorStop(.75,'rgba(70,6,14,.88)');g.addColorStop(1,'rgba(60,4,12,0)');ctx.fillStyle=g;ctx.fillRect(-OX,y-38,CW,76);
  ctx.fillStyle=ROT;ctx.fillRect(-OX,y-30,CW,1.5);ctx.fillRect(-OX,y+29,CW,1.5);
  const k=1+(1-ease(clamp(d/14,0,1)))*1.2;ctx.translate(W/2+z,y);ctx.scale(k,k);txt('WELLE '+A.w+(L.length>1?' - DAZU KOMMEN':' - DAZU KOMMT'),0,-26,6,'#ffb0a0','center',D());ST.gross(L.length>1?'FEINDLICHE HELDEN':'FEINDLICHER HELD',0,-17,17,'#ffe0d8');
  const n=L.length,b=n>3?84:104;L.forEach((c,i)=>{const x=(i-(n-1)/2)*b;kopf(c,x-26,15,18);ANZ.zeile(CHARS[c].short,x-13,12,b-36,'#ffffff','left',7)});ctx.restore()}
 let ML=null;const MZL=n=>ML&&ML.n===n?ML.L:[];
 if(SURV.hoer)SURV.hoer(e=>{if(e&&e.a==='helden')ML={n:e.n,L:e.L||[]}});
 // Kleine Warnung unter BEREIT, solange die Pause davor laeuft
 let seit=0,zu=-1;
 function warnung(x,y){const L=SHELD.kommen();if(!L.length){seit=0;return}if(!seit||tick-seit>1e4||tick<seit)seit=tick;const e=ease(clamp((tick-seit-140)/14,0,1));if(e<=0)return;const n=L.length,w=120+n*17,X=x-w/2,p=.75+.25*Math.sin(tick*.09);
  ctx.save();ctx.globalAlpha*=e;HUDK.platte(X,y,w,19,{f:'#4a0e18',r:8,rand:'rgba(255,106,90,'+p.toFixed(2)+')'});txt('ACHTUNG',X+8,y+3.5,5,'#ffb0a0','left',null);txt(n>1?'HELDEN KOMMEN DAZU':'EIN HELD KOMMT DAZU',X+8,y+10.5,5.5,'#ffffff','left',null);L.forEach((c,i)=>kopf(c,X+w-11-(n-1-i)*17,y+9.5,13));ctx.restore()}
 const ist=n=>!!Wv&&!!Wv.srv&&Wv.srv.hd===n;
 return{kopf,ansage,warnung,ist}})();
