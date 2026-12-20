// Fallen Thrones - HUDK: Look der Anzeige im Kampf. Punktetafel oben, Treffer-Feed, Grundplatten. Ein Stil fuer alles, weich ein- und ausgeblendet.
// Nur Bild, nie Spielregel. Liest nur Wv (Gaeste sehen nur den Schnappschuss). Die alten Masse der Tafel bleiben (Mitte W/2, ab y 17, Zahlen bei +-46),
// weil andere Module (Kronen, Gift, Tresor, Zone, Matchball) genau dort hineinmalen.
const HUDK=(()=>{
 const DUN='#02080e';
 function pfad(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
 function kante(x,y,w,h,k){k=Math.min(k,w/2,h/2);ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+w-k,y);ctx.lineTo(x+w,y+k);ctx.lineTo(x+w,y+h-k);ctx.lineTo(x+w-k,y+h);ctx.lineTo(x+k,y+h);ctx.lineTo(x,y+h-k);ctx.lineTo(x,y+k);ctx.closePath()}
 const form=(x,y,w,h,r)=>HUD_NR('anzeige')===2?kante(x,y,w,h,Math.min(r,h/3)):pfad(x,y,w,h,HUD_NR('anzeige')===1?r:Math.min(r,4));
 const verlauf=(y,h,c,o=.12,u=-.38)=>{const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,shade(c,o));g.addColorStop(1,shade(c,u));return g};
 // Grundplatte fuer Tafel, Feed und Kaesten. o: f Farbe (nur hex, shade liefert rgb), o/u heller oben/dunkler unten, a Deckkraft, r Rundung, rand Farbe einer duennen Kante
 function platte(x,y,w,h,o={}){const r=o.r??h/2,c=o.f||'#132a3c';ctx.save();ctx.globalAlpha*=o.a??1;
  if(HUD_NR('anzeige')===3){form(x,y,w,h,r);ctx.fillStyle=o.f?shade(c,-.3):'rgba(4,18,30,.58)';ctx.fill();if(o.rand){ctx.strokeStyle=o.rand;ctx.lineWidth=1;ctx.stroke()}ctx.restore();return}
  form(x-1,y-1,w+2,h+2,r+1);ctx.fillStyle=DUN;ctx.fill();form(x,y,w,h,r);ctx.fillStyle=verlauf(y,h,c,o.o??.12,o.u??-.38);ctx.fill();
  if(o.rand){ctx.strokeStyle=o.rand;ctx.lineWidth=1;form(x+.5,y+.5,w-1,h-1,r);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x+Math.min(r,6),y+.7,w-Math.min(r,6)*2,1);ctx.restore()}
 // Text, der kurz gross wird und zurueckspringt (k >= 1)
 function gross(s,x,y,g,f,k,sh){if(k<=1.001)return txt(s,x,y,g,f,'center',sh);ctx.save();ctx.translate(x,y+g/2);ctx.scale(k,k);txt(s,0,-g/2,g,f,'center',sh);ctx.restore()}
 const POP=14;let pV=null;const PS=[0,0],PT=[-99,-99];
 const pop=(V,t)=>{if(pV!==V){pV=V;PS[0]=V.score[0];PS[1]=V.score[1];PT[0]=PT[1]=-99}if(V.score[t]!==PS[t]){if(V.score[t]>PS[t])PT[t]=tick;PS[t]=V.score[t]}const u=(tick-PT[t])/POP;return u>=1?1:1+.55*Math.sin(Math.min(1,u)*Math.PI)};

 // ---------------------------------------------------------- PUNKTETAFEL (in ANZ.oben: alte Masse, wird dort verkleinert)
 function block(t){const X=W/2+(t?46:-46),c=TCOL[t];
  if(HUD_NR('anzeige')===1){platte(X-21,17,42,24,{f:c,o:.08,u:-.42,r:6})}
  else if(HUD_NR('anzeige')===2){const a=X-21,b=X+21,P=t?[[a,17],[b,17],[b-5,41],[a,41]]:[[a,17],[b,17],[b,41],[a+5,41]];
   ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.lineWidth=2;ctx.strokeStyle=DUN;ctx.stroke();ctx.fillStyle=verlauf(17,24,c,-.05,-.55);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(a+2,17.7,38,1)}
  else{ctx.fillStyle=c;ctx.fillRect(X-14,17,28,1.6)}}
 function zahl(V,t){const X=W/2+(t?46:-46),c=TCOL[t];gross(String(V.score[t]),X,20,16,HUD_NR('anzeige')===3?c:'#ffffff',pop(V,t),HUD_NR('anzeige')===3?'#02101c':shade(c,-.72))}
 function uhr(V){const s=Math.ceil(V.timer/60),knapp=V.timer<1800,k=knapp&&s<=10&&V.phase==='fight'?1+.18*Math.max(0,1-(V.timer%60)/14):1;
  gross(fmtT(V.timer),W/2,20,8,knapp?(V.timer%60<30?'#ff6a6a':'#ffb0a0'):HUD_NR('anzeige')===3?'#f0d080':'#eaf4f8',k,DUN)}
 function tafel(V,me){ANZ.tafel(W/2-66,17,132,24,true);
  if(V.am==='ffa'){platte(W/2-66,17,132,24,{r:7});return SHOWDOWN.tafel(V,me)}
  if(HUD_NR('anzeige')===3){platte(W/2-66,17,132,24,{r:7});block(0);block(1)}else{block(0);block(1);platte(W/2-26,17,52,24,{r:HUD_NR('anzeige')===2?7:8})}
  uhr(V);zahl(V,0);zahl(V,1)}

 // ---------------------------------------------------------- TREFFER-FEED: rechts oben, schiebt sich herein, rutscht weich nach unten, blendet aus
 const DA=200,FY={};let fV=null;
 function feed(V,me){if(fV!==V){fV=V;for(const k in FY)delete FY[k]}const L=V.feed.filter(KLAR3.frisch),da={};
  L.forEach(([kc,ks,vc,vs,tm],i)=>{const key=ks+'.'+vs+'.'+tm,alt=tm===undefined?99:Math.abs(tm-V.timer),K=V.P[ks],Vv=V.P[vs];da[key]=1;
   const nk=K?NAME.kurz(arName(K),10):'',nv=Vv?NAME.kurz(arName(Vv),10):'',fb=p=>p===me?'#ffffff':arCol(p),b=nk.length*6,c=nv.length*6,w=b+c+(K?27:19),z=6+i*12;
   const y=FY[key]=FY[key]===undefined?z:Math.abs(FY[key]-z)<.3?z:lerp(FY[key],z,.25);
   const ein=clamp(alt/9,0,1),aus=clamp((DA-alt)/28,0,1),dx=(1-ein)*(1-ein)*(w+10),x=W-4-w+dx;
   const eig=K===me?'#5a420c':Vv===me?'#4a1418':null;platte(x,y,w,11,{r:5.5,a:aus,f:eig||undefined,rand:eig?(K===me?'#ffd040':'#ff6070'):null});
   ctx.save();ctx.globalAlpha*=aus;if(K){ctx.fillStyle=arCol(K);pfad(x+2,y+2,3,7,1.5);ctx.fill();txt(nk,x+8,y+2,6,fb(K))}
   const ax=x+(K?b+11:5);poly(ctx,[{x:ax,y:y+2.5},{x:ax+5,y:y+5.5},{x:ax,y:y+8.5}],'#ffffff');if(Vv)txt(nv,ax+8,y+2,6,fb(Vv));ctx.restore()});
  for(const k in FY)if(!da[k])delete FY[k]}

 // ---------------------------------------------------------- LEBENSBALKEN UEBER DEN KOEPFEN (K5, arena3d.js hpBar). Je Held je Bild: keine Verlaeufe, keine neuen Texturen
 // Weisser Nachlauf: der verlorene Teil bleibt kurz stehen und schmilzt dann ab (G merkt sich je Figur den angezeigten Wert)
 const G=new WeakMap();
 function nach(p,fr){let g=G.get(p);if(g===undefined||fr>g)g=fr;else if(g>fr)g=Math.max(fr,g-.008);G.set(p,g);return g}
 function balken(x,y,w,h,p,c,me){const n=HUD_NR('balken'),fr=clamp(p.hp/p.maxhp,0,1),g=nach(p,fr),x0=x-w/2,sg=p.maxhp>600?100:p.maxhp>280?50:25;
  if(n===2){const s=h*.6,P=(a,b,u,v)=>{ctx.beginPath();ctx.moveTo(a+s,b);ctx.lineTo(a+u,b);ctx.lineTo(a+u-s,b+v);ctx.lineTo(a,b+v);ctx.closePath()};
   ctx.fillStyle=DUN;P(x0-1.4,y-1.2,w+2.8,h+2.4);ctx.fill();ctx.fillStyle='#2a0c10';P(x0,y,w,h);ctx.fill();ctx.save();P(x0,y,w,h);ctx.clip();
   ctx.fillStyle='#fff0e0';ctx.fillRect(x0,y,w*g,h);ctx.fillStyle=c;ctx.fillRect(x0,y,w*fr,h);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x0,y,w*fr,h*.35);
   ctx.fillStyle='rgba(0,0,0,.8)';for(let v=sg;v<p.maxhp-1;v+=sg)ctx.fillRect(x0+w*v/p.maxhp-.4,y,.8,h);ctx.restore();
   if(me||p.shield>0){ctx.strokeStyle=p.shield>0?'#ffe080':'#fff';ctx.lineWidth=.9;P(x0-2,y-1.8,w+4,h+3.6);ctx.stroke()}return}
  const r=n===3?h/2:Math.min(2.2,h/2),hh=n===3?Math.max(2.4,h*.7):h,yy=y+(h-hh)/2;
  ctx.fillStyle=DUN;pfad(x0-1.2,yy-1.2,w+2.4,hh+2.4,r+1.2);ctx.fill();ctx.fillStyle='#2a0c10';pfad(x0,yy,w,hh,r);ctx.fill();
  ctx.save();pfad(x0,yy,w,hh,r);ctx.clip();ctx.fillStyle='#fff0e0';ctx.fillRect(x0,yy,w*g,hh);ctx.fillStyle=c;ctx.fillRect(x0,yy,w*fr,hh);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x0,yy,w*fr,hh*.4);
  if(n===1){ctx.fillStyle='rgba(0,0,0,.75)';for(let v=sg;v<p.maxhp-1;v+=sg)ctx.fillRect(x0+w*v/p.maxhp-.35,yy,.7,hh)}ctx.restore();
  if(me||p.shield>0){ctx.strokeStyle=p.shield>0?'#ffe080':'#ffffff';ctx.lineWidth=.9;pfad(x0-2,yy-2,w+4,hh+4,r+2);ctx.stroke()}}

 // ---------------------------------------------------------- EINBLENDEN: neue Partie = Anzeige kommt weich herein
 let eV=null,eT=0;const ein=()=>{if(eV!==Wv){eV=Wv;eT=tick}return clamp((tick-eT)/24,0,1)};
 return{platte,pfad,kante,form,verlauf,gross,tafel,feed,balken,ein,DUN,look:n=>n===undefined?HUD_NR('anzeige'):(HUD_WAHL.anzeige=' abc'[n]||'0',n)}})();
