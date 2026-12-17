// Fallen Thrones - 3 gegen 3: ZEICHEN ANS TEAM (12). Sprechblase links oben antippen und waehlen, am Computer Tasten 1 bis 4. Nur das eigene Team sieht die Blase
// TEAMRUF. Weg: rufe() -> Gast {t:'zei',i} an den Host -> gib() -> Ereignis 'zei' an alle. Bots im Team folgen fuer DAUER Bilder (TB.weg, TB.hilf), aber nur auf Zeichen von Menschen: Bots gegen Bots bleibt unveraendert
// Wv.zr[platz] = Auftrag eines Bots {z,von,bis} (nur Host), Wv.zei[platz] = Blase {z,t} (jedes Geraet)
// =====================================================================================
const TEAMRUF=(()=>{
 const Z=[{n:'HILFE!',c:'#ff5a4a',dk:'#3c0a0a'},{n:'ANGRIFF!',c:'#ffb02e',dk:'#3a2000'},{n:'ZURUECK!',c:'#5fb8ff',dk:'#04203a'},{n:'ZU MIR!',c:'#7dff9a',dk:'#06301a'},{n:'OK!',c:'#ffffff',dk:'#14202a'}];
 const DAUER=240,PAUSE=75,SICHT=120,OFFEN=200,lebt=q=>q&&!q.down&&!q.gone;let auf=-1,zu=-999;   // auf = Bild, in dem die Auswahl aufging
 const an=()=>!!(Wv&&Wv.arena&&scene==='arena'&&Wv.phase==='fight'&&Wv.am!=='ffa'),ich=()=>Wv.P[mySlot()],darf=()=>an()&&lebt(ich())&&!overlayUp(),offen=()=>darf()&&auf>=0&&tick-auf<OFFEN;
 const KN=()=>[-OX+22,74,14],WA=i=>[-OX+42,48+i*25,94,22],imKn=q=>{const[x,y,r]=KN();return Math.hypot(q.x-x,q.y-y)<r+6},imWa=q=>{for(let i=0;i<4;i++){const[x,y,w,h]=WA(i);if(q.x>=x-2&&q.x<x+w+4&&q.y>=y-1.5&&q.y<y+h+1.5)return i}return-1};
 // Der Tipp gehoert dem Zeichen, nicht dem Steuerkreis oder dem Angriff (dieselbe Weiche wie bei der Auswahl der Entwicklung)
 const h0=arEvoHit;arEvoHit=function(q){return h0(q)||darf()&&(imKn(q)||offen()&&imWa(q)>=0)};
 // ---------------------------------------------------------- AUSLOESEN
 function rufe(i){if(!darf()||tick-zu<PAUSE)return;zu=tick;auf=-1;if(NET.role==='guest')sendHost({t:'zei',i});else gib(mySlot(),i)}
 function melde(p,i){ev({k:'zei',s:p.slot,z:i,x:r1(p.x),y:r1(p.y)})}
 // Nur der Host: pruefen, anzeigen, Bots beauftragen. Der naechste Bot antwortet mit OK
 function gib(s,i){const V=Wv,p=V&&V.P[s];if(!an()||!(i>=0&&i<4)||!lebt(p)||p.bot||V.frame<(p.zeiT||0))return;p.zeiT=V.frame+PAUSE-10;melde(p,i);
  const L=V.P.filter(q=>lebt(q)&&q.bot&&q.team===p.team).sort((a,b)=>dist(a,p)-dist(b,p));V.zr=V.zr||{};for(const q of L)V.zr[q.slot]={z:i,von:s,bis:V.frame+DAUER};if(L[0])V.zok={s:L[0].slot,f:V.frame+26}}
 {const d0=onHostData;onHostData=function(s,d){if(d&&d.t==='zei'){if(Number.isInteger(d.i))gib(s,d.i);return}d0(s,d)}}
 EREIGNIS.zei=e=>{const V=Wv,me=V&&V.arena&&V.P[mySlot()],p=V&&V.P[e.s];if(!me||!p||!Z[e.z]||p.team!==me.team)return;(V.zei=V.zei||{})[e.s]={z:e.z,t:tick};if(e.z<4)sfx(e.z?'select':'lvl')};
 // ---------------------------------------------------------- BOTS FOLGEN. Schwer verletzt oder mit der Prinzessin entscheiden sie weiter selbst
 const auftrag=(p,tr)=>{const V=Wv,a=V.zr&&V.zr[p.slot];if(!a||tr||V.frame>a.bis||p.hp<p.maxhp*.25||p.kr>0&&a.z<2)return null;const q=V.P[a.von];return lebt(q)&&q!==p?{z:a.z,q}:null};
 const feind=(q,p,R)=>{let b=null,bd=R;for(const m of Wv.P){if(!lebt(m)||m.team===p.team||m.invis>0||m.hm>>p.slot&1)continue;const d=dist(m,q);if(d<bd){bd=d;b=m}}return b};
 const hi0=TB.hilf;TB.hilf=function(p,A,tr){const a=auftrag(p,tr);if(a&&a.z<2){const m=feind(a.q,p,a.z?330:200);if(m)return m}return hi0(p,A,tr)};
 const w0=TB.weg;TB.weg=function(p,A,tg,bd,tr,z0){const a=auftrag(p,tr);if(a){const d=dist(p,a.q),B=arBs(p.team),k=(p.slot%3-1)*26;
   if(a.z===2)return[B.x+(p.team?-30:30),B.y+k,70];if(a.z===3&&d>64)return[a.q.x,a.q.y+k,80];if(a.z<2&&d>150)return[a.q.x,a.q.y+k,110];if(a.z<2)return null}return w0(p,A,tg,bd,tr,z0)};
 // ---------------------------------------------------------- EINGABE
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena){if(!darf())auf=-1;else if(!exitHit(mouse)){
    if(mouse.click){const w=offen()?imWa(mouse):-1;if(imKn(mouse)){auf=offen()?-1:tick;sfx('tick');mouse.click=false}else if(w>=0){rufe(w);mouse.click=false}}
    if(!arEvoPending())for(let i=0;i<4;i++)if(pressed.has('Digit'+(i+1)))rufe(i)}
   if(NET.role!=='guest'&&V.zok&&V.frame>=V.zok.f){const q=V.P[V.zok.s];V.zok=null;if(an()&&lebt(q))melde(q,4)}}s0()};
 // ---------------------------------------------------------- BILD
 function bildchen(i,x,y,k,f){const P=a=>poly(ctx,a.map(([u,v])=>({x:x+u*k,y:y+v*k})),f);if(i===0){P([[-1.5,-6],[1.5,-6],[1,1.6],[-1,1.6]]);circ(ctx,x,y+4.4*k,1.6*k,f)}
  else if(i===1){P([[-6,-1.4],[.5,-1.4],[.5,-4.6],[6.4,0],[.5,4.6],[.5,1.4],[-6,1.4]])}else if(i===2){P([[6,-1.4],[-.5,-1.4],[-.5,-4.6],[-6.4,0],[-.5,4.6],[-.5,1.4],[6,1.4]])}
  else if(i===3){for(const[a,b]of[[0,-5],[4.6,3],[-4.6,3]])circ(ctx,x+a*k,y+b*k,1.7*k,f);circ(ctx,x,y,2.2*k,f)}else P([[-5,.4],[-3,-1.6],[-1,.8],[4,-4.4],[5.8,-2.6],[-1,4.4]])}
 const ort=p=>{const h=50*lookC(p.ci,p.evo).scale*AH.BILD;if(Wv.v3&&A3D.on)return A3D.toScreen(p.x,p.y,(p.z||0)+h+34);const q=pj(p.x,p.y);return{x:q.x,y:q.y-(h+(p.bot?24:36))*q.s,s:q.s}};
 function blase(p,b){const t=tick-b.t;if(t>=SICHT)return;const q=ort(p);if(!isFinite(q.x+q.y))return;const D=Z[b.z],w=D.n.length*8+26,h=17,x=clamp(q.x,-OX+w/2+5,W+OX-w/2-5),y=clamp(q.y,66,H-40),fern=Math.abs(q.x-x)+Math.abs(q.y-y)>14,k=Math.min(1,t/6),a=Math.min(1,(SICHT-t)/14);
  ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(.6+.4*k+.1*Math.sin(k*Math.PI),.6+.4*k+.1*Math.sin(k*Math.PI));const wa=Math.atan2(q.y-y,q.x-x),sx=fern?Math.cos(wa):0,sy=fern?Math.sin(wa):1,ex=sx*(w/2+2),ey=sy*(h/2+1);
  poly(ctx,[{x:ex*.82-sy*7,y:ey*.8+sx*7},{x:ex+sx*9,y:ey+sy*9},{x:ex*.82+sy*7,y:ey*.8-sx*7}],D.dk);ctx.fillStyle=D.dk;ST.rund(-w/2-1.5,-h/2-1.5,w+3,h+3,8);ctx.fill();ctx.fillStyle=D.c;ST.rund(-w/2,-h/2,w,h,7);ctx.fill();bildchen(b.z,-w/2+11,0,.95,D.dk);txt(D.n,9,-4,8,D.dk,'center',null);
  if(fern)ANZ.zeile(p.bot?CHARS[p.ci].short:NAME.von(p.slot),0,h/2+3,w,'#ffffff');ctx.restore()}
 function zeichne(){const V=Wv;if(!an())return;if(V.zei)for(const s in V.zei){const p=V.P[s];if(lebt(p))blase(p,V.zei[s])}if(!darf())return;
  const[x,y,r]=KN(),o=offen(),u=clamp((tick-zu)/PAUSE,0,1);ctx.save();ctx.globalAlpha=o?1:.8;circ(ctx,x,y,r+1.5,'rgba(2,10,18,.7)');circ(ctx,x,y,r,o?'#2a6a8a':'#12384e');ctx.fillStyle=u<1?'#7a98a8':'#eaf8ff';ST.rund(x-7.5,y-6.5,15,10,3);ctx.fill();poly(ctx,[{x:x-4,y:y+3},{x:x-5.5,y:y+8},{x:x+1,y:y+3}],u<1?'#7a98a8':'#eaf8ff');for(const d of[-4,0,4])circ(ctx,x+d,y-1.5,1.2,'#12384e');
  if(u<1){ctx.strokeStyle='#f0d080';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r-1,-Math.PI/2,-Math.PI/2+Math.PI*2*u);ctx.stroke()}ctx.restore();
  if(o)for(let i=0;i<4;i++){const[a,b,w,h]=WA(i),k=ease(clamp((tick-auf-i*2)/7,0,1));if(k<=0)continue;ctx.save();ctx.globalAlpha=k;ctx.translate((k-1)*16,0);ctx.fillStyle='rgba(2,10,18,.85)';ST.rund(a-1.5,b-1.5,w+3,h+3,7);ctx.fill();ctx.fillStyle=Z[i].c;ST.rund(a,b,w,h,6);ctx.fill();bildchen(i,a+12,b+h/2,1,Z[i].dk);txt(Z[i].n,a+22,b+7,8,Z[i].dk,'left',null);ctx.restore()}}
 const u0=arenaHUD;arenaHUD=function(){u0();zeichne()};
 return{Z,rufe,gib,an,KN,WA,offen,bildchen}})();
