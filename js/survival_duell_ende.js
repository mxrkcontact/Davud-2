// Fallen Thrones - SURVIVAL GEGENEINANDER: Startkarte (beide Seiten nebeneinander) und Ergebnis (Sieger, beide Seiten, Knoepfe NOCHMAL und MENUE wie sonst). Nur Bild, nie Spielregel. Regeln: survival_duell.js
// =====================================================================================
const SDENDE=(()=>{
 const D=SDUELL,GOLD='#ffd040',BLAU='#4fa8ff',ROT='#ff6a5a',zahl=v=>fmt(Math.round(v||0));
 const seiten=()=>{const i=D.ich();return[i,1-i].map(s=>D.alleP().filter(p=>p&&p.side===s))};
 const lage=()=>{const w=Wv.du.sieg;return w===-1?0:w===D.ich()?1:-1};   // 1 gewonnen, -1 verloren, 0 unentschieden
 // Kopf im Kreis: das Portraet aus dem Vorspann (arena_wucht.js), sonst wie in der Lobby. leer: solange noch keins da ist, nur der Kreis
 function kopf(p,x,y,g,leer){ctx.save();ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.clip();const q=ctx.createLinearGradient(0,y-g/2,0,y+g/2);q.addColorStop(0,'#3a86a8');q.addColorStop(1,'#0c2030');ctx.fillStyle=q;ctx.fillRect(x-g/2,y-g/2,g,g);const ok=typeof WUCHT!=='undefined'&&WUCHT.bild(p,x-g/2,y-g*.46,g,g);ctx.restore();if(!ok&&!leer)SBOT.kopf(p.ci,x,y,g)}
 // arena_wucht.js knipst im Vorspann nur die anderen. Das eigene Bild kommt sonst aus der Lobby, die der Tipp in den Film ueberspringt
 {const z0=drawArena;drawArena=function(){const V=Wv;if(V&&V.du&&V.phase==='intro'&&tick%6===3&&typeof WUCHT!=='undefined'){const p=V.P[mySlot()];if(p&&![...WUCHT.fotos.keys()].some(k=>k.startsWith(p.ci+':')))WUCHT.knips(p)}return z0()}}
 // ---------------------------------------------------------- STARTKARTE im Vorspann (130 Bilder)
 function anfang(V){const t=V.pt,u=ease(clamp(t/10,0,1))*(1-ease(clamp((t-108)/14,0,1)));if(u<=0)return;ctx.save();ctx.globalAlpha*=u*.82;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=u;
  const K=V.ka;ST.gross(K?'ARENA-KAMPF '+K.n:'GEGENEINANDER',W/2,24,16,GOLD);ANZ.zeile(K?'STELLT EURE TUERME AUF - WER 2 RUNDEN HOLT, GEWINNT DEN KAMPF':V.du.ar?typeof BSTURM!=='undefined'&&BSTURM.gilt()?'WERDET STARK - NACH JEDER 4. WELLE STUERMT IHR IHRE BURG UND SIE EURE':'WERDET STARK - NACH JEDER 4. WELLE KAEMPFT IHR IN DER ARENA':'GLEICHE WELLEN - SCHICKE DEM GEGNER MONSTER - WER LAENGER STEHT, GEWINNT',W/2,48,W+OX*1.4,'#d8b8ff');
  seiten().forEach((L,j)=>{const r=j?1:-1,k=ease(clamp((t-6-j*6)/16,0,1)),c=j?ROT:BLAU,b=142,x=W/2+r*(30+b/2)+r*(1-k)*160;ctx.save();ctx.globalAlpha*=k;ST.tafel(x-b/2,68,b,98,{c,bg:j?'rgba(50,14,18,.9)':'rgba(10,30,52,.9)'});txt(j?'GEGNER':'DEINE SEITE',x,75,7,j?'#ffb0a0':'#a8d8ff','center',null);
   L.forEach((p,i)=>{const px=x+(i-(L.length-1)/2)*(L.length>2?46:67),g=L.length>2?40:48,zw=L.length>2?44:64;kopf(p,px,113,g,t<40);SBOT.ring(px,113,g,c);ANZ.zeile(CHARS[p.ci].short,px,141,zw,'#ffffff');ANZ.zeile(p.bot?'COMPUTER':arName(p),px,153,zw,p.slot===mySlot()?'#ffe48a':'#9fc0d0')});ctx.restore()});
  const z=ease(clamp((t-20)/10,0,1));if(z>0){ctx.translate(W/2,122);const q=1+(1-z)*2;ctx.scale(q,q);ctx.globalAlpha*=z;ST.gross('VS',0,-12,20,GOLD)}ctx.restore()}
 {const z0=ANFANG.zeichne;ANFANG.zeichne=function(V){return V&&V.du?anfang(V):z0(V)}}
 // ---------------------------------------------------------- ERGEBNIS: erst gross SIEG oder VERLOREN, dann die Tafel
 const T={1:['SIEG!',GOLD],0:['UNENTSCHIEDEN','#c8dce6'],'-1':['VERLOREN',ROT]};
 const grund=(n,w)=>Wv.du.ar?(a=>'ARENA-KAEMPFE '+a[D.ich()]+' ZU '+a[1-D.ich()]+' - WELLE '+n)(Wv.du.siege):w===0?'BEIDE SEITEN SIND IN WELLE '+n+' GEFALLEN':(w>0?'DER GEGNER IST':'DEINE SEITE IST')+' IN WELLE '+n+' GEFALLEN';
 let klang=null;
 function ansage(E,w){const d=tick-E.t0,L=Math.max(1,E.t-E.t0),e=ease(clamp(d/10,0,1)),o=ease(clamp((L-d)/12,0,1)),[s,c]=T[w];if(klang!==Wv){klang=Wv;if(w>0){sfx('lvl');sfx('coin')}else sfx('heavy')}
  ctx.save();ctx.fillStyle=w>0?`rgba(26,18,2,${.5*e})`:`rgba(30,2,6,${.55*e})`;ctx.fillRect(-OX,0,CW,H);ST.schleier('o',90,.6*e);ST.schleier('u',90,.6*e);ctx.globalAlpha*=o;const k=1+(1-ease(clamp(d/16,0,1)))*1.8;ctx.translate(W/2,H/2-24);ctx.scale(k,k);ST.gross(s,0,-16,w?34:22,c);ctx.restore();
  ctx.save();ctx.globalAlpha*=ease(clamp((d-12)/10,0,1))*o;ANZ.zeile(grund(E.n,w),W/2,H/2+20,320,'#ffe9d0');ctx.restore()}
 function tafel(V,E,w){const t=tick-E.t,a=ease(clamp(t/14,0,1)),[s,c]=T[w],S=seiten(),sek=Math.floor((V.du.dauer||0)/60);ctx.fillStyle='rgba(2,8,16,.76)';ctx.fillRect(-OX,0,CW,H);ST.schleier('o',80,.6);ctx.save();ctx.globalAlpha*=a;
  ST.gross(s,W/2,10,24,c);ANZ.zeile(grund(E.n,w)+' - '+Math.floor(sek/60)+':'+String(sek%60).padStart(2,'0')+' MINUTEN',W/2,42,330,'#c8dce6');
  const b=Math.min(230,(CW-40)/2),n2=S.some(L=>L.length>1),n3=S.some(L=>L.length>2),hh=n2?138:84;S.forEach((L,j)=>{const x=W/2+(j?8:-8-b),y=n2?62:84,farb=j?ROT:BLAU,sieg=w&&(w>0)===!j,k=ease(clamp((t-6-j*5)/14,0,1));ctx.save();ctx.globalAlpha*=k;ctx.translate((j?1:-1)*(1-k)*40,0);ST.tafel(x,y,b,hh,{c:sieg?GOLD:farb,bg:sieg?'rgba(44,32,8,.92)':j?'rgba(40,14,20,.9)':'rgba(10,28,46,.9)'});
   txt(j?'GEGNER':'DEINE SEITE',x+10,y+8,8,j?'#ffb0a0':'#a8d8ff','left',null);txt(sieg?'GEWINNT':w&&!V.du.ar?'GEFALLEN':'',x+b-10,y+9,6,sieg?GOLD:'#c09090','right',null);if(sieg)drawCrown(x+b/2+6,y+13,.9);
   if(n3)L.forEach((p,i)=>{const yy=y+22+i*38,ich=p.slot===mySlot(),tx=x+46;HUDK.platte(x+6,yy,b-12,35,{f:ich?'#3a2c0c':'#10283a',r:7,rand:ich?GOLD:null});kopf(p,x+25,yy+17.5,29);SBOT.ring(x+25,yy+17.5,29,farb);ANZ.zeile(CHARS[p.ci].short,tx,yy+7,b*.4,'#ffffff','left');ANZ.zeile(p.bot?'COMPUTER':arName(p),tx,yy+20,b*.4,ich?'#ffe48a':'#9fc0d0','left');
    [[p.kills,'KILLS'],[p.dmg,'SCHADEN']].forEach(([v,l],m)=>{const cx=x+b-(m?14:62);txt(zahl(v),cx,yy+8,7,'#ffffff','right',null);txt(l,cx,yy+21,5,'#8aa4b0','right',null)})});
   else L.forEach((p,i)=>{const yy=y+24+i*56,ich=p.slot===mySlot(),R=21;HUDK.platte(x+6,yy,b-12,52,{f:ich?'#3a2c0c':'#10283a',r:7,rand:ich?GOLD:null});kopf(p,x+6+R+6,yy+26,42);SBOT.ring(x+6+R+6,yy+26,42,farb);const tx=x+62,tw=b-74;ANZ.zeile(CHARS[p.ci].short,tx,yy+7,tw,'#ffffff','left');ANZ.zeile(p.bot?'COMPUTER':arName(p),tx,yy+18,tw,ich?'#ffe48a':'#9fc0d0','left');
    [[p.kills,'KILLS'],[p.dmg,'SCHADEN']].forEach(([v,l],m)=>{const cx=tx+m*tw*.45;txt(zahl(v),cx,yy+30,8,'#ffffff','left',null);txt(l,cx,yy+41,5,'#8aa4b0','left',null)})});ctx.restore()});ctx.restore();
  POKALE.ende(W/2-175,205,350,true);
  const k=ease(clamp((V.pt-14)/12,0,1));if(k>0){ctx.save();ctx.globalAlpha*=k;if(NOCHMAL.da()){ST.knopf(...NOCHMAL.KN(),'NOCHMAL',{art:'gold',g:8});ST.knopf(...NOCHMAL.KL(),NET.role==='host'?'LOBBY':'MENUE',{g:8})}else if(NET.role==='guest')txt(tick%60<40?'WARTE AUF DEN HOST':'',W/2,252,8,GOLDF,'center');ctx.restore()}}
 {const a0=arOver;arOver=function(){const V=Wv;if(!V||!V.du)return a0();const E=SERG.stand(V),w=lage();if(tick<E.t)return ansage(E,w);tafel(V,E,w)}}
 return{anfang,tafel}})();
