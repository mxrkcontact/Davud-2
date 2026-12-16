// Fallen Thrones - 3 gegen 3: Auftritt am Anfang. Beide Teams stehen kurz nebeneinander: Held, Name, Pokalstufe
// Laeuft genau im Vorspann (Wv.phase 'intro', 130 Bilder), verlaengert ihn also nicht. Nur Bild, nie Spielregel
// =====================================================================================
// Pokale kennt nur das eigene Geraet: jeder Gast schickt seine Stufe an den Host ({t:'pst'}), der gibt alle im Schnappschuss weiter (ps). Wv.ps = [Stufe je Platz]
const ANFANG=(()=>{
 const LANG=130,AUS=104,ganz=v=>Number.isInteger(v)&&v>=0&&v<POKALE.ST.length?v:0;let V0=null;
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.phase==='intro'){if(V!==V0){V0=V;V.ps=V.ps||[]}const i=mySlot(),me=V.P[i];if(me){V.ps[i]=POKALE.stufe(me.ci);if(NET.role==='guest'&&tick%30===0)sendHost({t:'pst',s:V.ps[i]})}}s0()};
 const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='pst'){if(Wv&&Wv.arena)(Wv.ps=Wv.ps||[])[slot]=ganz(d.s);return}h0(slot,d)};
 const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&o.ph==='intro'&&Wv&&Wv.ps)o.ps=Wv.P.map((p,i)=>ganz(Wv.ps[i]));return a0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(Wv&&Array.isArray(d.ps)){const i=mySlot(),e=Wv.ps&&Wv.ps[i];Wv.ps=d.ps.map(ganz);if(e!=null)Wv.ps[i]=e}};
 // Eine Karte: Held gross, darunter Name und Stufe
 function karte(V,p,x,y,w,h,f){const c=arCol(p),me=p.slot===mySlot(),s=ganz(V.ps&&V.ps[p.slot]),S=POKALE.ST[s];tafel(x,y,w,h,{c:me?'#ffffff':c,ecke:c,bg:'rgba(6,18,30,.92)'});
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.save();ctx.globalAlpha=.42;ctx.fillStyle=g;ctx.fillRect(x+1,y+1,w-2,h-2);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,w-2,h-37);ctx.clip();figur(p.ci,x+w/2-3*f,y+h-40,f,66,{C:lookC(p.ci,p.evo),v:p.slot*23});ctx.restore();ctx.fillStyle='rgba(2,8,16,.82)';ctx.fillRect(x+1,y+h-36,w-2,35);
  ANZ.zeile(CHARS[p.ci].short,x+w/2,y+h-33,w-6,'#ffffff');ANZ.zeile(me?'DU':p.bot?'BOT':'SPIELER '+(p.slot+1),x+w/2,y+h-22,w-6,me?'#ffe9a0':c);
  if(p.bot)ANZ.zeile('OHNE POKALE',x+w/2,y+h-11,w-8,'#7a8a94',undefined,6);else{const t=S.n||'NEULING',b=t.length*6;POKALE.pokal(x+w/2-b/2-4,y+h-8,S.c,.8);txt(t,x+w/2+5,y+h-11,6,S.c,'center')}}
 function zeichne(V){const t=V.pt,M=AMODES[V.ami],ffa=V.am==='ffa',rein=ease(clamp(t/14,0,1)),raus=ease(clamp((t-AUS)/12,0,1)),u=rein*(1-raus);
  if(t>=AUS){const k=clamp((t-AUS)/8,0,1);ctx.save();ctx.globalAlpha=k*(t>LANG-6?Math.max(0,(LANG-t)/6):1);txt('LOS!',W/2,92+(1-k)*14,32,GOLDF,'center','#3a2a00');ctx.restore()}if(u<=0)return;
  ctx.save();ctx.globalAlpha=u*.78;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=u;
  SPIELART.bild(M.k,W/2-M.n.length*8-17,39,10);txt(M.n,W/2,32,16,GOLDF,'center','#3a2a00');ANZ.zeile(M.d,W/2,52,W-30,'#ffffff');ctx.restore();
  const w=70,g=4,y=72,h=122,weg=(1-u)*300;
  if(ffa){const L=V.P.filter(Boolean),b=L.length*(w+g)-g;L.forEach((p,i)=>karte(V,p,W/2-b/2+i*(w+g),y+(1-u)*(i%2?260:-260),w,h,1));return}
  for(const s of[0,1]){const L=V.P.filter(p=>p&&p.team===s),b=3*(w+g)-g;ctx.save();ctx.translate(s?weg:-weg,0);const x0=s?W/2+14:W/2-14-b,off=(3-L.length)*(w+g)/2;
   ctx.fillStyle=TCOL[s];ctx.fillRect(x0,y-5,b,3);L.forEach((p,i)=>karte(V,p,x0+off+i*(w+g),y,w,h,s?-1:1));const me=V.P[mySlot()];txt('TEAM '+TNM[s]+(me&&me.team===s?' - DEIN TEAM':''),x0+b/2,y+h+6,8,TCOL[s],'center');ctx.restore()}
  if(t>10){const k=ease(clamp((t-10)/8,0,1));ctx.save();ctx.globalAlpha=k*(1-raus);ctx.translate(W/2,y+50);ctx.scale(3-2*k,3-2*k);txt('VS',0,-12,24,GOLDF,'center','#2a1a00');ctx.restore()}}
 return{zeichne}})();
