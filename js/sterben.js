// Fallen Thrones - Gegner und Helden sterben passend. Nur Bild: der Host entscheidet die Art und schickt sie mit ev({k:'tod',...}) an alle
// ---------------------------------------------------------- TODE
// Arten: eis zerspringt, glut verglueht, blitz verglueht blau, gift zerlaeuft, wucht fliegt weg, norm kippt um und loest sich auf, boss nur ein leiser Schein
// Ereignis tod: t Gegner-Schluessel (Held: 'hero'), x,y Ort, a Art, d Richtung (-1/1), h Hoehe, s Platz (nur Helden)
// Abschalten fuer einzelne Gegner (z. B. wenn sie sich teilen): MT[schluessel].tod=false. Wer in killMon wieder aufsteht, loest nichts aus
const TOD=(()=>{
 const VOLL=12,BLITZ=new Set(['zbolt','coil','u_blitz','u_wolke']),FEUER=new Set(['meteor','shell','glut','u_beben']),GIFT=new Set(['cloud','root','thorns','gift','u_wurz']),EIS=new Set(['ice','trap']),WUCHT=new Set(['rock','tornado','hole','u_sturm','u_mond','u_schwert','u_wogen','u_wolf']);
 const A=new Map(),H=[];let jetzt=null;                                    // A: Art je gefallenem Gegner, H: Art je Heldenplatz, jetzt: laufender Treffer {m,o,pj,frz}
 const key=m=>m.t+'|'+r1(m.x)+'|'+r1(m.y);
 function art(p,m){const T=jetzt&&jetzt.m===m?jetzt:null;if(!T)return m.ps?'gift':'norm';const o=T.o,c=o.col,q=T.pj;
  if(T.frz>0||EIS.has(q)||o.frz>=90&&!q)return'eis';if(BLITZ.has(q)||c==='#bfefff'||c==='#9fe8ff')return'blitz';if(FEUER.has(q)||c==='#ffa060'||c==='#ff8a30')return'glut';if(GIFT.has(q)||m.ps||c==='#9ae04a'||c==='#7dff9a')return'gift';
  return WUCHT.has(q)||o.kb>=4||o.lad>.3||o.kombo===3||o.konter?'wucht':'norm'}
 function richtung(p,m,o){const x=o&&o.sx!=null?o.sx:p?p.x:m.x-m.f;return m.x-x>=0?1:-1}
 // Nach dem Treffer weiterlaufen lassen und merken, womit getroffen wurde. Verschachtelte Treffer (Kettenblitz, Explosion) stellen den alten Stand wieder her
 const mit=(f,p,m,b,o)=>{const alt=jetzt;jetzt={m,o:o||{},pj:PJ?PJ.t:'',frz:m&&m.frz||0};try{return f(p,m,b,o)}finally{jetzt=alt}};
 const h0=hitMon;hitMon=function(p,m,base,o){return mit(h0,p,m,base,o)};
 const a0=hitArena;hitArena=function(p,m,base,o){return mit(a0,p,m,base,o)};
 const k0=killMon;killMon=function(p,m){const T=MT[m.t],a=T.boss?'boss':art(p,m),d=richtung(p,m,jetzt&&jetzt.m===m&&jetzt.o),r=k0(p,m);
  if(m.act==='die'&&T.tod!==false)ev({k:'tod',t:m.t,x:r1(m.x),y:r1(m.y),a,d,h:T.h});return r};
 const r0=arKO;arKO=function(v,k){if(Wv.phase==='over')return r0(v,k);const a=jetzt&&jetzt.m===v?art(k,v):'glut',d=richtung(k,v,jetzt&&jetzt.o),w=jetzt&&jetzt.m===v&&jetzt.o.sx!=null?[jetzt.o.sx,jetzt.o.sy]:k&&k!==v?[k.x,k.y]:null,r=r0(v,k);ev({k:'tod',t:'hero',...(w&&Math.hypot(v.x-w[0],v.y-w[1])>1?{w:Math.round(Math.atan2((v.y-w[1])*1.25,v.x-w[0])*100)/100}:{}),x:r1(v.x),y:r1(v.y),a,d,h:46*(CHARS[v.ci].scale||1)*AH.BILD,s:v.slot});return r};

 // ---------------------------------------------------------- ANFANG: Scherben, Funken und Pfuetzen werden einmal ausgewuerfelt, danach rechnet jedes Bild nur noch den Ort
 const KL={eis:'toteis',glut:'totglut',blitz:'totblitz',gift:'totgift',wucht:'totwucht'};
 EREIGNIS.tod=e=>{if(A.size>80)A.clear();if(e.s!=null)H[e.s]={a:e.a,d:e.d,w:e.w,x:e.x,y:e.y,l:e.w===undefined?0:weite(e.x,e.y,e.w,e.a==='wucht'?62:42)};else A.set(e.t+'|'+e.x+'|'+e.y,{a:e.a,d:e.d});
  const L=fxs.filter(f=>f.k==='tod');if(L.length>=VOLL)fxs.splice(fxs.indexOf(L[0]),1);if(KL[e.a])sfx(KL[e.a]);
  const n=Math.round(({eis:11,glut:12,blitz:12,gift:7,wucht:6,norm:6,boss:12}[e.a]||6)*(e.s!=null?1.4:1)*(L.length>5?.5:1)),h=e.h||30,S=[];
  for(let i=0;i<n;i++)S.push({x:rnd(-.3,.3)*Math.min(h,60),h:rnd(.1,1)*h,vx:rnd(-1.7,1.7)+(e.a==='wucht'?e.d*1.6:0),vh:rnd(.4,2.4),s:rnd(.6,1.4),r:rnd(0,6.3),vr:rnd(-.3,.3),u:rnd(0,1)});
  fxs.push({k:'tod',a:e.a,x:e.x,y:e.y,d:e.d,h,S,l:LZ[e.a]||34,L:LZ[e.a]||34,c:WORLDS[Wv&&Wv.world||0].c})};
 // Helden fliegen in Schlagrichtung davon. Nur Bild: gerechnet wird weiter mit dem Ort des K.o. weite = wie weit es frei ist (Wand, Kante und Kartenrand halten auf)
 const FL=18;function weite(x,y,w,L){let l=0;const c=Math.cos(w),s=Math.sin(w)/1.25,M=arSz();for(let i=5;i<=L+9;i+=5){const X=x+c*i,Y=y+s*i;if(X<14||Y<14||X>M.w-14||Y>M.h-10)break;if(arV3()){const g=K3D.hAt(x,y);if(H3.bl(X,Y,g+2)||Math.abs(K3D.hAt(X,Y)-g)>6)break}else if(arPl().some(([a,b])=>Math.hypot(X-a,(Y-b)*1.25)<24))break;l=i-9}return clamp(l,0,L)}
 // Versatz der Figur (keiner, wenn der Besiegte inzwischen woanders hingestellt wurde): x,y in Spiel-Einheiten, h Hoehe, w Richtung, dr 0..1 = wie weit sie sich schon in die Flugrichtung gedreht hat
 function flug(p){const e=H[p.slot];if(!p.down||!e||e.w===undefined||Math.hypot(p.x-e.x,p.y-e.y)>40)return null;const u=clamp(p.at/FL,0,1),q=1-(1-u)*(1-u),l=e.l*q;return{x:Math.cos(e.w)*l,y:Math.sin(e.w)*l/1.25,h:Math.sin(u*Math.PI)*(e.l>8?e.a==='wucht'?26:17:8),w:e.w,dr:clamp((p.at+1)/5,0,1)}}
 const LZ={eis:46,glut:38,blitz:30,gift:56,wucht:40,norm:38,boss:60};
 // Wurf: Ort einer Scherbe nach t Schritten, bleibt am Boden liegen
 const wurf=(s,t,g)=>{const T=(s.vh+Math.sqrt(s.vh*s.vh+2*g*s.h))/g,u=Math.min(t,T);return[s.x+s.vx*u,Math.max(0,s.h+s.vh*u-g*u*u/2),s.r+s.vr*u]};
 const ZF={
  eis(f,t){if(t<4)return;t-=4;ell(ctx,0,0,10+t*.5,(10+t*.5)*.3,'rgba(200,240,255,.28)');for(const s of f.S){const[x,h,r]=wurf(s,t,.22),k=3.4*s.s;ctx.save();ctx.translate(x,-h);ctx.rotate(r);poly(ctx,[{x:-k,y:k*.5},{x:-k*.2,y:-k*1.3},{x:k*1.1,y:k*.2}],'#4f9cc8');poly(ctx,[{x:-k*.7,y:k*.3},{x:-k*.2,y:-k},{x:k*.3,y:k*.15}],'#eafaff');ctx.restore()}
   if(t<7)hdGlow(0,-f.h*.45,f.h*.7,'200,240,255',.6*(1-t/7),1)},
  glut(f,t,bl){const u=t/f.L,c=bl?['#5fb8ff','#dff6ff','120,200,255']:['#ff6a18','#ffe080','255,140,50'];ell(ctx,0,0,11,3.4,bl?'rgba(10,20,40,.45)':'rgba(24,10,6,.55)');if(u<.5)hdGlow(0,-f.h*.4,f.h*.75,c[2],.5*(1-u*2),1);
   for(const s of f.S){const v=Math.min(1,u*(.8+s.u*.6)),x=s.x+Math.sin(t*.16+s.r)*3+s.vx*t*.12,y=-s.h*.7-v*34*s.s,k=2*s.s*(1-v);if(k<.3)continue;ctx.globalAlpha=1-v;ctx.fillStyle=c[0];ctx.fillRect(x-k,y-k,k*2,k*2);ctx.fillStyle=c[1];ctx.fillRect(x-k*.5,y-k*.5,k,k)}
   if(bl&&t<12)for(let i=0;i<3;i++){ctx.strokeStyle=i?'#9fe8ff':'#ffffff';ctx.lineWidth=1.2;ctx.beginPath();let x=0;ctx.moveTo(0,0);for(let j=1;j<5;j++){x+=Math.sin(j*7.3+i*3+(t>>1)*5)*7;ctx.lineTo(x,-f.h*j/4)}ctx.stroke()}},
  blitz(f,t){ZF.glut(f,t,1)},
  gift(f,t){const u=Math.min(1,t/14),w=(9+f.h*.22)*u;ell(ctx,0,1,w+1.5,w*.34+1,'#1c3a10');ell(ctx,0,.6,w,w*.34,'#5ac83a');ell(ctx,-w*.25,0,w*.45,w*.12,'#b4f57a');for(const s of f.S){const v=(t*.03+s.u)%1,x=s.x*w*.09;ctx.globalAlpha*=.9;circ(ctx,x,-v*14*s.s,(1-v)*2.4*s.s+.4,'#8aea58')}},
  wucht(f,t){for(const s of f.S){const[x,h]=wurf(s,t,.26),k=2.6*s.s;ctx.fillStyle='#14100c';ctx.fillRect(x-k*.6-.5,-h-k*.6-.5,k*1.2+1,k*1.2+1);ctx.fillStyle=s.u<.5?'#8a7a68':'#c0ae94';ctx.fillRect(x-k*.6,-h-k*.6,k*1.2,k*1.2)}
   if(t<9){ctx.strokeStyle='#fff2c0';ctx.lineWidth=2*(1-t/9)+.5;ctx.globalAlpha=1-t/9;for(let i=0;i<6;i++){const a=i*1.047+.4,r=8+t*2.4;ctx.beginPath();ctx.moveTo(Math.cos(a)*r,-f.h*.45+Math.sin(a)*r);ctx.lineTo(Math.cos(a)*(r+7),-f.h*.45+Math.sin(a)*(r+7));ctx.stroke()}}},
  // Normal: die Seele steigt als kleiner Lichtfaden in der Farbe der Welt auf
  norm(f,t){const u=t/f.L;for(const s of f.S){const v=clamp(u*1.5-s.u*.5,0,1);if(v<=0||v>=1)continue;const x=s.x*.7+Math.sin(v*7+s.r)*6,y=-8-v*(f.h+22);ctx.globalAlpha=Math.sin(v*Math.PI)*.85;circ(ctx,x,y,1.7*s.s,f.c);ctx.globalAlpha*=.4;circ(ctx,x-Math.sin(v*7+s.r)*1.5,y+4,1.2*s.s,f.c)}},
  boss(f,t){const u=t/f.L;hdGlow(0,-f.h*.4,f.h*.7,'255,220,150',.28*Math.sin(u*Math.PI),1);for(const s of f.S){const v=(u*1.2+s.u)%1;ctx.globalAlpha=Math.sin(v*Math.PI)*.7*(1-u);circ(ctx,s.x*1.6,-s.h*.4-v*30,1.5*s.s,'#ffe0a0')}}};
 const d0=drawFX;drawFX=function(){if(!fxs.some(f=>f.k==='tod'))return d0();const alle=fxs;
  for(const f of alle)if(f.k==='tod'&&ZF[f.a]){ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=Math.min(1,f.l/12);ZF[f.a](f,f.L-f.l);ctx.restore()}
  fxs=alle.filter(f=>f.k!=='tod');try{d0()}finally{fxs=alle}};

 // ---------------------------------------------------------- KOERPER: was mit der Figur selbst passiert (24 Schritte)
 const m0=drawMon;drawMon=function(m){if(m.act!=='die'||MT[m.t].boss)return m0(m);const e=A.get(key(m));if(!e)return m0(m);const T=MT[m.t],a0=m.at,u=clamp(a0/24,0,1),h=T.h;
  if(e.a==='eis'){if(a0>4)return;const f=m.frz;m.frz=9;try{m0(m)}finally{m.frz=f}return}
  ctx.save();m.at=a0*.45;const b=drawFighter,s0=hdSprite,al=e.a==='glut'||e.a==='blitz'?1:clamp((1-u)*2.4,0,1);   // Figuren setzen ihre Deckkraft selbst, darum wird sie hier mitgegeben
  if(al<1){drawFighter=(c,C,x,y,f,p,k,o)=>b(c,C,x,y,f,p,k,Object.assign({},o,{alpha:(o&&o.alpha!=null?o.alpha:1)*al}));hdSprite=(x,y,w,h,f,o)=>s0(x,y,w,h,f,Object.assign({},o,{alpha:(o&&o.alpha!=null?o.alpha:1)*(hdBusy?1:al)}))}try{
   if(e.a==='glut'||e.a==='blitz'){const Y=m.y-h*1.35*(1-u);ctx.beginPath();ctx.rect(m.x-90,Y,180,m.y+12-Y);ctx.clip();m0(m);ctx.restore();ctx.save();hdGlow(m.x,Y,T.r+10,e.a==='glut'?'255,130,40':'120,200,255',.9,.3)}
   else if(e.a==='gift'){ctx.translate(m.x,m.y);ctx.scale(1+.55*u,Math.max(.06,1-.94*u));ctx.translate(-m.x,-m.y);m0(m)}
   else if(e.a==='wucht'){const q=1-(1-u)*(1-u),y=m.y-h*.45;ctx.translate(m.x+e.d*q*64,y-Math.sin(Math.min(1,u*1.15)*Math.PI)*28+u*h*.2);ctx.rotate(e.d*q*2.6);ctx.translate(-m.x,-y);m.at=a0*.8;m0(m)}
   else if(e.a==='norm'){ctx.translate(m.x,m.y);ctx.rotate(e.d*ease(Math.min(1,u*1.3))*1.4);ctx.translate(-m.x,-m.y);m.at=a0*.75;m0(m)}else m0(m)}
  finally{m.at=a0;drawFighter=b;hdSprite=s0;ctx.restore()}};
 // Helden (2D): schwerer Treffer schleudert sie kurz hoch, Eis laesst sie einen Moment erstarren. In 3D zeigen die Scherben und Funken die Art
 const w0=drawWPlayer;drawWPlayer=function(p){const e=p.down&&Wv&&Wv.arena&&!A3D.on&&H[p.slot];const f=e&&flug(p);if(!f)return w0(p);const u=clamp(p.at/20,0,1),y=p.y-18;ctx.save();ctx.translate(p.x+f.x,y+f.y-f.h);if(u<1&&e.a==='wucht')ctx.rotate(e.d*(u-1)*1.5);ctx.translate(-p.x,-y);try{w0(p)}finally{ctx.restore()}};
 return{art,VOLL,flug,held:s=>H[s]}})();   // held: Todesart je Platz fuer den 3D-Koerper (helden3d_gefuehl.js)
// ---------------------------------------------------------- WOMIT: wer hat mich besiegt und womit? Nur 3 gegen 3, nur Anzeige (drawKO in warten.js)
// p.wm = [Platz des Gegners oder -1, Grund, sein Leben in Prozent]. Gruende: l leichter, h schwerer Schlag, s1 Spezial, s2 zweites Spezial, u Ultimate, tb Bogenturm, tm Moerser, k Diener oder Begleiter, p Verstaerkung, f Fass, w Waechter
const WOMIT=(()=>{let ur='',jetzt='';
 const PJU={zbolt:'l',arrow:'tb',shell:'tm',cloud:'k'};for(const t of['ice','orb','root','tornado','crack'])PJU[t]='s1';for(const t of['rock','hook','smoke','trap','dagger','sanct','coil','thorns'])PJU[t]='s2';
 const als=(u,f,a)=>{const alt=ur;ur=u;try{return f(...a)}finally{ur=alt}};
 const c0=coopSpecial;coopSpecial=function(p,...a){const v=p.rush,r=als('s1',c0,[p,...a]);if(p.rush&&p.rush!==v)p.rush.ur='s1';return r};
 const s0=special2;special2=function(p,...a){const v=p.rush,r=als('s2',s0,[p,...a]);if(p.rush&&p.rush!==v)p.rush.ur='s2';return r};
 const q0=quakeAt;quakeAt=function(...a){return als('s1',q0,a)},d0=updS2;updS2=function(...a){return als('s2',d0,a)},e0=rushEnd;rushEnd=function(p,R){return als(R.ur||'s1',e0,[p,R])};
 const a0=updAllies;updAllies=function(...a){return als('k',a0,a)},m0=updComp;updComp=function(...a){return als('k',m0,a)};
 function grund(p,o){if(o.ur)return o.ur;if(PJ)return PJU[PJ.t]||(PJ.t.startsWith('u_')?'u':'p');if(ur)return ur;if(o.kombo!=null)return p.mv&&p.mv.kind==='heavy'?'h':'l';if(p.rush&&p.rush.ur)return p.rush.ur;return p.spin>0&&o.dt?'s1':'p'}
 const h0=hitArena;hitArena=function(p,m,b,o={}){if(!p||!m||!m.isHero)return h0(p,m,b,o);const alt=jetzt;jetzt=grund(p,o);try{return h0(p,m,b,o)}finally{jetzt=alt}};
 const k0=arKO;arKO=function(v,k){if(Wv.phase!=='over')v.wm=[k?k.slot:-1,jetzt||(k?'f':v.wmU||'f'),k?Math.max(1,Math.round(k.hp/k.maxhp*100)):0];v.wmU='';return k0(v,k)};
 // Online: wm haengt am Arena-Schnappschuss, solange jemand am Boden ist
 const n0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.P&&Wv.P.some(p=>p&&p.down&&p.wm))o.wm=Wv.P.map(p=>p&&p.down&&p.wm||0);return n0(o)};
 const l0=applyArenaSnap;applyArenaSnap=function(d){l0(d);if(Wv&&Wv.arena&&d.wm)Wv.P.forEach((p,i)=>{if(p)p.wm=d.wm[i]||null})};
 // Texte: [Zeile 1 vor dem Namen, womit]
 const WAFFE=['SCHWERT','HAMMER','AXT','DOLCHE','SPEER','SENSE','ZWILLINGSKLINGEN','GLEFE','BLITZFAEUSTE','ZAUBERSTAB','STURMSICHELN','KNOCHENAXT','SCHAUFEL','KETTENKOPF','SCHATTENKRALLE','LANZE','ZEPTER'];
 function womit(ci,u){return u==='l'?AH.NAME[ci][0]:u==='h'?WAFFE[ci]+', SCHWERER SCHLAG':u==='s1'?AH.NAME[ci][1]:u==='s2'?S2[ci].n:u==='u'?'ULTIMATE '+AU.U[ci].n:u==='tb'?'DEM BOGENTURM':u==='tm'?'DEM MOERSER':u==='k'?(ci===5?'SEINEN KNECHTEN':'DEM BEGLEITER'):u==='f'?'EINEM EXPLODIERTEN FASS':'EINER VERSTAERKUNG'}
 const ART={l:'light',h:'heavy',s1:'special',s2:'heavy',u:'special'};
 // Der Gegner in Pose: wiederholt den Schlag, der getroffen hat
 function pose(ci,u,t){const n=ART[u];if(n){const mv=getMove(ci,n),L=mv.s+mv.a+mv.r,at=t%(L+46);if(at<L)return poseOf({act:n,mv,at,ci,ground:true})}return poseOf({act:'idle',at:t,ci,ground:true})}
 return{womit,pose,grund,WAFFE}})();
