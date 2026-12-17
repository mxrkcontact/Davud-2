// Fallen Thrones - UMRISS: klarer Leuchtrand um 2D-Figuren (Wellen und 3 gegen 3). Nur Bild, nie Spielregel.
// UMRISS.mit(farbe, zeichnen, staerke, deck): ruft zeichnen() auf; jede Figur, die dabei ueber drawFighter oder hdSprite
//   ins Bild kommt, bekommt einen Rand in farbe. staerke = Breite in Spiel-Einheiten (1.4), deck = Deckkraft des Randes (1).
// Laeuft ohne shadowBlur: die Figur liegt ohnehin fertig im Licht-Puffer (hd.js). Daraus wird einmal ein eingefaerbter,
//   ringsum verschobener Abdruck gebaut und hinter die Figur gelegt. Nachbilder (Deckkraft unter 0.5) bleiben ohne Rand.
// Nach hd.js und figuren.js laden, vor main.js. Haengt sich von aussen ein, sonst muss nichts geaendert werden.
const UMRISS=(()=>{
 let an=null;const U={on:true,mit},PU={},R8=[[1,0],[.7,.7],[0,1],[-.7,.7],[-1,0],[-.7,-.7],[0,-1],[.7,-.7]];
 function mit(farbe,zeichnen,staerke=1.4,deck=1){if(!U.on||!farbe||!(staerke>0))return zeichnen();const v=an;an={f:farbe,s:staerke,d:deck};try{return zeichnen()}finally{an=v}}
 // Puffer in Zweierpotenzen, je Groesse nur einer
 const puffer=(w,h)=>{const a=2**Math.ceil(Math.log2(Math.max(64,w))),b=2**Math.ceil(Math.log2(Math.max(64,h))),k=a+'x'+b;let e=PU[k];if(!e){const c=document.createElement('canvas');c.width=a;c.height=b;e=PU[k]={c,x:c.getContext('2d')}}return e};
 // bild: Puffer mit der fertigen Figur (w x h Pixel), Ziel im Spielbild bx,by,dw,dh
 function rand(malen,bild,w,h,bx,by,dw,dh){const q=w/dw,r=Math.max(.8,an.s*q),{c,x}=puffer(w,h);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
  // Deckende Farbe: source-atop gibt dieselben Pixel wie source-in, rechnet aber nur w x h statt des ganzen Puffers; was dabei ueber den Rand ragt, wird geleert
  const d=hdDeckt(an.f),e=Math.ceil(r)+3;x.clearRect(0,0,w+e,h+e);
  for(const[a,b]of R8)x.drawImage(bild,0,0,w,h,a*r,b*r,w,h);x.globalCompositeOperation=d?'source-atop':'source-in';x.fillStyle=an.f;x.fillRect(0,0,w,h);
  if(d){x.globalCompositeOperation='source-over';x.clearRect(w,0,e,h+e);x.clearRect(0,h,w,e)}
  const g=ctx.globalAlpha;ctx.globalAlpha=g*an.d;malen(c,0,0,w,h,bx,by,dw,dh);ctx.globalAlpha=g}
 // 1) Figuren aus dem Licht-Puffer: kurz vor dem letzten Bild (Puffer A, der Schatten kommt aus B) den Rand darunterlegen
 const h0=hdSprite;hdSprite=function(bx,by,bw,bh,fn,o={}){if(!an||(o.alpha??1)<.5)return h0(bx,by,bw,bh,fn,o);
  const eigen=Object.prototype.hasOwnProperty.call(ctx,'drawImage'),m=ctx.drawImage;
  ctx.drawImage=function(img,...a){if(a.length===8&&!hdBusy)for(const k in HDBUF)if(HDBUF[k].A===img){rand((...z)=>m.apply(ctx,z),img,a[2],a[3],a[4],a[5],a[6],a[7]);break}return m.call(ctx,img,...a)};
  try{return h0(bx,by,bw,bh,fn,o)}finally{if(eigen)ctx.drawImage=m;else delete ctx.drawImage}};
 // 2) Ohne Licht-Puffer (HD aus oder zu viele Figuren): die Figur einmal selbst in einen Puffer malen
 const f0=drawFighter;drawFighter=function(c,C,x,y,f,p,k=1,o={}){if(!an||c!==ctx||hdBusy||(o.alpha??1)<.5)return f0(c,C,x,y,f,p,k,o);
  const s=(C.scale||1)*k,M=ctx.getTransform(),q=clamp(Math.hypot(M.a,M.b),.5,4),bx=x-62*s,by=Math.min(y,o.gy??y)-84*s,bw=124*s,bh=Math.max(y,o.gy??y)-by+14*s,w=Math.ceil(bw*q),h=Math.ceil(bh*q),B=hdBuf(w,h),a=B.a;
  a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(q,0,0,q,-bx*q,-by*q);
  hdBusy=true;try{f0(a,C,x,y,f,p,k,Object.assign({},o,{shadow:false,alpha:1}))}finally{hdBusy=false}
  ctx.save();ctx.globalAlpha*=o.alpha??1;rand((...z)=>ctx.drawImage(...z),B.A,w,h,bx,by,w/q,h/q);ctx.restore();return f0(c,C,x,y,f,p,k,o)};
 return U})();
