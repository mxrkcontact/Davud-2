// Fallen Thrones - HUDK: Look der Anzeige im Kampf. Punktetafel oben, Treffer-Feed, Grundplatten. Ein Stil fuer alles (runde Platten mit dunkler Kante), weich ein- und ausgeblendet.
// Nur Bild, nie Spielregel. Liest nur Wv (Gaeste sehen nur den Schnappschuss). Die alten Masse der Tafel bleiben (Mitte W/2, ab y 17, Zahlen bei +-46),
// weil andere Module (Kronen, Gift, Tresor, Zone, Matchball) genau dort hineinmalen.
const HUDK=(()=>{
 const DUN='#02080e';
 function pfad(x,y,w,h,r){ctx.beginPath();rand(x,y,w,h,r)}
 function rand(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
 const verlauf=(y,h,c,o=.12,u=-.38)=>{const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,shade(c,o));g.addColorStop(1,shade(c,u));return g};
 // Grundplatte fuer Tafel, Feed und Kaesten. o: f Farbe (nur hex, shade liefert rgb), o/u heller oben/dunkler unten, a Deckkraft, r Rundung, rand Farbe einer duennen Kante
 function platte(x,y,w,h,o={}){const r=o.r??h/2,c=o.f||'#132a3c',a=o.a??1,g=ctx.globalAlpha;if(a!==1)ctx.globalAlpha=g*a;
  SPR.mal('p|'+w+'|'+h+'|'+r+'|'+c+'|'+(o.o??.12)+'|'+(o.u??-.38)+'|'+(o.rand||''),x-2,y-2,w+4,h+4,()=>{ctx.save();
  pfad(x-1,y-1,w+2,h+2,r+1);ctx.fillStyle=DUN;ctx.fill();pfad(x,y,w,h,r);ctx.fillStyle=verlauf(y,h,c,o.o??.12,o.u??-.38);ctx.fill();
  if(o.rand){ctx.strokeStyle=o.rand;ctx.lineWidth=1;pfad(x+.5,y+.5,w-1,h-1,r);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x+Math.min(r,6),y+.7,w-Math.min(r,6)*2,1);ctx.restore()});if(a!==1)ctx.globalAlpha=g}
 // Text, der kurz gross wird und zurueckspringt (k >= 1)
 function gross(s,x,y,g,f,k,sh){if(k<=1.001)return txt(s,x,y,g,f,'center',sh);ctx.save();ctx.translate(x,y+g/2);ctx.scale(k,k);txt(s,0,-g/2,g,f,'center',sh);ctx.restore()}
 const POP=14;let pV=null;const PS=[0,0],PT=[-99,-99];
 const pop=(V,t)=>{if(pV!==V){pV=V;PS[0]=V.score[0];PS[1]=V.score[1];PT[0]=PT[1]=-99}if(V.score[t]!==PS[t]){if(V.score[t]>PS[t])PT[t]=tick;PS[t]=V.score[t]}const u=(tick-PT[t])/POP;return u>=1?1:1+.55*Math.sin(Math.min(1,u)*Math.PI)};

 // ---------------------------------------------------------- PUNKTETAFEL (in ANZ.oben: alte Masse, wird dort verkleinert)
 function block(t){const X=W/2+(t?46:-46);platte(X-21,17,42,24,{f:TCOL[t],o:.08,u:-.42,r:6})}   // Teamfeld in Teamfarbe
 function zahl(V,t){const X=W/2+(t?46:-46),c=TCOL[t],k=pop(V,t),s=String(V.score[t]),sh=shade(c,-.72),g=s.length>2?12:16,y=28-g/2;if(k<=1.001)SPR.text(s,X,y,g,'#ffffff','center',sh);else gross(s,X,y,g,'#ffffff',k,sh)}   // drei Stellen (100 Prozent) kleiner, sonst laufen sie ueber das Feld
 function uhr(V){const s=Math.ceil(V.timer/60),knapp=V.timer<1800,k=knapp&&s<=10&&V.phase==='fight'?1+.18*Math.max(0,1-(V.timer%60)/14):1;
  gross(fmtT(V.timer),W/2,20,8,knapp?(V.timer%60<30?'#ff6a6a':'#ffb0a0'):'#eaf4f8',k,DUN)}
 function tafel(V,me){ANZ.tafel(W/2-66,17,132,24,true);
  if(V.am==='ffa'){platte(W/2-66,17,132,24,{r:7});return SHOWDOWN.tafel(V,me)}
  if(V.am==='thron'&&NURTHRON.teil2())return NURTHRON.tafel(V);   // NUR EIN THRON, zweiter Teil (arena_thron.js)
  block(0);block(1);platte(W/2-26,17,52,24,{r:8});
  uhr(V);zahl(V,0);zahl(V,1)}

 // ---------------------------------------------------------- TREFFER-FEED: rechts oben, schiebt sich herein, rutscht weich nach unten, blendet aus
 const DA=200,FY={};let fV=null;
 function feed(V,me){if(fV!==V){fV=V;for(const k in FY)delete FY[k]}const L=V.feed.filter(KLAR3.frisch),da={},T=V.ka&&typeof SWERT!=='undefined'?SWERT.feld():null,tief=T?T[1]+T[3]+4:6,neben=tief>70,oben=neben?26:tief,re=neben?T[0]-4:W-4;   // ARENA-KAMPF: unter der Tafel mit den eigenen Werten, die dort oben rechts steht. Vier Meldungen brauchen 48: reicht die Tafel tiefer als 70 (ausgeklappt), stehen sie links daneben, sonst laegen sie auf ULTIMATE
 
  L.forEach(([kc,ks,vc,vs,tm],i)=>{const key=ks+'.'+vs+'.'+tm,alt=tm===undefined?99:Math.abs(tm-V.timer),K=V.P[ks],Vv=V.P[vs];da[key]=1;
   const nk=K?NAME.kurz(arName(K),10):'',nv=Vv?NAME.kurz(arName(Vv),10):'',fb=p=>p===me?'#ffffff':arCol(p),b=nk.length*6,c=nv.length*6,w=b+c+(K?27:19),z=oben+i*12;
   const y=FY[key]=FY[key]===undefined?z:Math.abs(FY[key]-z)<.3?z:lerp(FY[key],z,.25);
   const ein=clamp(alt/9,0,1),aus=clamp((DA-alt)/28,0,1),dx=(1-ein)*(1-ein)*(w+10),x=re-w+dx;
   const eig=K===me?'#5a420c':Vv===me?'#4a1418':null;platte(x,y,w,11,{r:5.5,a:aus,f:eig||undefined,rand:eig?(K===me?'#ffd040':'#ff6070'):null});
   ctx.save();ctx.globalAlpha*=aus;if(K){ctx.fillStyle=arCol(K);pfad(x+2,y+2,3,7,1.5);ctx.fill();txt(nk,x+8,y+2,6,fb(K))}
   const ax=x+(K?b+11:5);poly(ctx,[{x:ax,y:y+2.5},{x:ax+5,y:y+5.5},{x:ax,y:y+8.5}],'#ffffff');if(Vv)txt(nv,ax+8,y+2,6,fb(Vv));ctx.restore()});
  for(const k in FY)if(!da[k])delete FY[k]}

 // ---------------------------------------------------------- LEBENSBALKEN UEBER DEN KOEPFEN (arena3d.js hpBar). Je Held je Bild: keine Verlaeufe, keine neuen Texturen
 // Weisser Nachlauf: der verlorene Teil bleibt kurz stehen und schmilzt dann ab (G merkt sich je Figur den angezeigten Wert)
 const G=new WeakMap();
 function nach(p,fr){let g=G.get(p);if(g===undefined||fr>g)g=fr;else if(g>fr)g=Math.max(fr,g-.008);G.set(p,g);return g}
 function balken(x,y,w,h,p,c,me){const fr=clamp(p.hp/p.maxhp,0,1),g=nach(p,fr),x0=x-w/2,sg=p.maxhp>1200?[250,500,1000,2500,5000].find(v=>p.maxhp/v<=8)||p.maxhp/8:p.maxhp>600?100:p.maxhp>280?50:25,r=Math.min(2.2,h/2),aus=p.shield>0?'#ffe080':me?'#ffffff':'';
  const striche=()=>{ctx.fillStyle='rgba(0,0,0,.75)';for(let v=sg;v<p.maxhp-1;v+=sg)ctx.fillRect(x0+w*v/p.maxhp-.35,y,.7,h)},   // Striche je 25, 50 oder 100 Leben, ueber 1200 hoechstens 8 Teile (starke Truppen, sonst waere der Balken schwarz)
   aussen=()=>{if(aus){ctx.strokeStyle=aus;ctx.lineWidth=.9;pfad(x0-2,y-2,w+4,h+4,r+2);ctx.stroke()}},
   grund=()=>{ctx.fillStyle=DUN;pfad(x0-1.2,y-1.2,w+2.4,h+2.4,r+1.2);ctx.fill();ctx.fillStyle='#2a0c10';pfad(x0,y,w,h,r);ctx.fill()},
   decke=()=>{striche();ctx.fillStyle=DUN;ctx.beginPath();rand(x0-.9,y-.9,w+1.8,h+1.8,r+.9);rand(x0,y,w,h,r);ctx.fill('evenodd');aussen()};
  // Schnell: Grund als Bild, Fuellung als einfache Rechtecke, darueber der Rahmen mit den Strichen als Bild. Der Rahmen deckt die Ecken der Rechtecke zu, so bleibt die Fuellung rund ohne clip
  const K='|'+w+'|'+h;if(SPR.frei('lg'+K,x0-3,y-3,w+6,h+6,grund)){ctx.fillStyle='#fff0e0';if(g>fr)ctx.fillRect(x0,y,w*g,h);if(fr>0){ctx.fillStyle=c;ctx.fillRect(x0,y,w*fr,h);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x0,y,w*fr,h*.4)}
   if(!SPR.frei('lr'+K+'|'+p.maxhp+'|'+aus,x0-3,y-3,w+6,h+6,decke))decke();return}
  grund();ctx.save();pfad(x0,y,w,h,r);ctx.clip();ctx.fillStyle='#fff0e0';ctx.fillRect(x0,y,w*g,h);ctx.fillStyle=c;ctx.fillRect(x0,y,w*fr,h);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x0,y,w*fr,h*.4);
  striche();ctx.restore();aussen()}

 // ---------------------------------------------------------- EINBLENDEN: neue Partie = Anzeige kommt weich herein
 let eV=null,eT=0;const ein=()=>{if(eV!==Wv){eV=Wv;eT=tick}return clamp((tick-eT)/24,0,1)};
 return{platte,pfad,verlauf,gross,tafel,feed,balken,ein,DUN}})();
