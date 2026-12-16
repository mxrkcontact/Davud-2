// Fallen Thrones - Wellen: je tiefer der Raum, desto besser ausgeruestet sind dieselben Gegner. Und die Elite mit Goldruestung, Namen und Auftritt.
// Nur Bild, bis auf den kurzen Auftritt der Elite (m.act='auf', steht im Schnappschuss) und die Namensnummer in m.el (1 bis 3).
// ---------------------------------------------------------- GLOOK: Aussehen je Sorte, Raum und Elite
// Koerperbau, Kopf, Groesse, Rollenring und Rollenzeichen bleiben, damit man die Sorte sofort erkennt. Es wechseln Farbton, Ruestung, Waffe, Kopfschmuck und Umhang.
const GLOOK=(()=>{
 // Je Welt und Raum: c Stoff, m Metall, a Akzent und Glut, u Umhang. Raum 1 bleibt, wie die Sorte gebaut ist
 const TON=[
  [null,{c:'#16365c',m:'#4f7f9c',a:'#48e8ff',u:'#0c2440'},{c:'#6a4684',m:'#cdbcd8',a:'#f0b8ff',u:'#4a2a62'},{c:'#123c3c',m:'#c07a48',a:'#58ffd0',u:'#0a3a44'}],
  [null,{c:'#8a3018',m:'#b87440',a:'#ffd060',u:'#6a1c10'},{c:'#241a1c',m:'#4c4448',a:'#ff5c14',u:'#3a0e08'},{c:'#8c868c',m:'#cfcad2',a:'#ff4a2a',u:'#4c464e'}],
  [null,{c:'#2c62a8',m:'#74b4e0',a:'#86f4ff',u:'#173f80'},{c:'#5c4e80',m:'#aaa2cc',a:'#ffd4a4',u:'#3c3060'},{c:'#e6f2fc',m:'#f4fbff',a:'#58b8ff',u:'#8ec4ea'}],
  [null,{c:'#4c3c60',m:'#d2c6a2',a:'#b684ff',u:'#2c2040'},{c:'#34482a',m:'#8a9a56',a:'#c4ff60',u:'#1c2c12'},{c:'#6a1822',m:'#867676',a:'#ff4c3c',u:'#40080e'}]];
 const GOLD={c:'#7a2430',m:'#f4c430',a:'#ffe27a',u:'#a01828'};
 // Waffen je Grundwaffe fuer Raum 1 bis 4: immer dieselbe Art, nur schwerer
 const WAFFE={hammer:['hammer','hammer','maul','maul'],axe:['axe','axe','greataxe','greataxe'],sword:['sword','longsword','longsword','longsword'],rusty:['rusty','sword','longsword','boneaxe'],trident:['trident','gl_zack','gl_zack','gl_zack'],staff:['staff','gl_stab','gl_stab','gl_stab'],bow:['bow','gl_bogen','gl_bogen','gl_bogen'],daggers:['daggers','kris','kris','sickle']};
 Object.assign(WPN,{
  gl_zack(c,Q,s,C){Lp(c,Q(-10),Q(30),2.8*s,OUT);Lp(c,Q(-10),Q(30),1.7*s,'#4a3a2a');for(const t of[-6,4,9])Lp(c,Q(t,-1.2),Q(t,1.2),.9*s,tc(C.acc));const m=tc(C.gl.m);Lp(c,Q(28,-6),Q(28,6),2.8*s,OUT);Lp(c,Q(28,-5.6),Q(28,5.6),1.7*s,m);
   for(const u of[-5.4,0,5.4]){const L=u?37:42;poly(c,[Q(27,u-1.9),Q(L-4,u-2.6),Q(L,u),Q(L-4,u+2.6),Q(27,u+1.9)],OUT);poly(c,[Q(28,u-1.1),Q(L-4,u-1.7),Q(L-1.4,u),Q(L-4,u+1.7),Q(28,u+1.1)],m)}circ(c,Q(28).x,Q(28).y,1.6*s,tc(C.acc))},
  gl_stab(c,Q,s,C){Lp(c,Q(-12),Q(22),2.8*s,OUT);Lp(c,Q(-12),Q(22),1.6*s,tc(shade(C.gl.m,-.45)));const o=Q(27),m=tc(C.gl.m);for(const k of[-1,1]){poly(c,[Q(20,k*1.2),Q(24,k*7),Q(33,k*6.4),Q(29,k*4.2),Q(25,k*3.4)],OUT);poly(c,[Q(21,k*1.4),Q(24.4,k*6),Q(31,k*5.8),Q(28,k*3.9),Q(25,k*3)],m)}
   c.save();c.globalAlpha*=.3+.12*Math.sin(tick*.12);circ(c,o.x,o.y,6*s,tc(C.acc));c.restore();circ(c,o.x,o.y,2.8*s,OUT);circ(c,o.x,o.y,2.2*s,tc(C.acc));circ(c,o.x-.6*s,o.y-.7*s,.8*s,'#ffffff')},
  gl_bogen(c,Q,s,C){const z=(w,col)=>{c.strokeStyle=col;c.lineWidth=w*s;c.beginPath();const a=Q(-3,-15),b=Q(10,-7),d=Q(6,0),e=Q(10,7),g=Q(-3,15);c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.quadraticCurveTo(e.x,e.y,g.x,g.y);c.stroke()};z(3.2,OUT);z(2,tc(C.gl.m));Lp(c,Q(-3,-15),Q(-3,15),.6*s,'#f4f4f4');for(const u of[-15,15])circ(c,Q(-3,u).x,Q(-3,u).y,1.3*s,tc(C.acc));circ(c,Q(6).x,Q(6).y,1.5*s,tc(C.acc))}});
 Object.assign(WLEN,{gl_zack:42,gl_stab:34,gl_bogen:18});

 const zahl=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),misch=(a,b,t)=>{const A=zahl(a),B=zahl(b);return'#'+A.map((v,i)=>clamp(Math.round(v+(B[i]-v)*t),0,255).toString(16).padStart(2,'0')).join('')};
 const tiefe=V=>!V||V.arena?0:REISE.runde(V.wave)>0?3:REISE.raum(V.wave),raum=V=>REISE.raum(V.wave);

 // ------- Ruestung: wird von drawFighter gerufen. L={w Welt, d Stufe 1..3, m Metall, a Akzent, gross, gold}
 KIT.gegner={
  leg(D,hp,kn,ft,dk){const{c,C,s,B}=D,L=C.gl,m=shade(L.m,dk?-.5:-.12);if(L.d>=2)seg(c,kn,ft,.12,.8,(B.lf+1)*s,m,s);ocirc(c,kn.x,kn.y,(L.d>=2?2.5:2)*s,m,s)},
  arm(D,sh,el,hd,dk){const{c,C,s,B}=D,L=C.gl;if(L.d<1)return;seg(c,el,hd,L.d>=2?.12:.45,.84,(B.af+.9)*s,shade(L.m,dk?-.5:-.08),s);if(L.d>=3&&!dk)Lp(c,mix(el,hd,.3),mix(el,hd,.75),.8*s,tc(L.a))},
  skirt(D){const{c,C,B}=D,L=C.gl,T=B.T,m=L.m;                                                                         // Brustplatte und Guertel, liegt unter Arm und Kopf
   if(L.d>=2)pg(c,[-B.sw*.86,-T*.93,B.sw*B.ch*.94,-T*.9,B.ww+B.belly*.8,-T*.46,0,-T*.3,-B.ww*.95,-T*.46],m,.8);else pg(c,[-B.sw*.5,-T*.92,B.sw*B.ch*.9,-T*.9,B.ww*.7,-T*.6,-B.ww*.3,-T*.6],m,.7);
   pg(c,[0,-T*.9,B.sw*B.ch*.82,-T*.87,B.ww*.75,-T*.62,.4,-T*.64],shade(m,.38));
   if(L.d>=2){dt(c,B.ww*.35,-T*.56,1.7,L.a,.6);if(!TINT)dt(c,B.ww*.35-.4,-T*.56-.4,.6,'#ffffff')}
   ln(c,-B.hw,-1.6,B.hw+.4,-1.6,2.2,shade(m,-.5));dt(c,1.6,-1.6,1.4,L.a,.5);
   if(L.d>=3||L.gold){pg(c,[-.6,-.6,4.4,-.6,5,6.4,2.2,9,-.4,6.6],C.cape||L.a,.7);ln(c,2.1,.6,2.2,6.6,.8,L.a)}},
  front(D){const{c,C,S,s,f,B}=D,L=C.gl,r=C.pa,m=L.m,x=S.sh.x,y=S.sh.y;
   if(L.d>=2)for(const k of L.gross?[-1,0,1]:[0])poly(c,[{x:x+(k*3-1.5)*s,y:y-r*.6*s},{x:x+(k*4.4-f*.8)*s,y:y-(r+(L.d>=3?6:4))*s},{x:x+(k*3+1.5)*s,y:y-r*.6*s}],tc(L.w===2?shade(L.a,.3):L.w===3?'#d8cca4':shade(m,-.3)));
   ocirc(c,x-f*.4*s,y+1.6*s,r*1.02*s,shade(m,-.42),s);ocirc(c,x,y-.2*s,r*s,m,s);circ(c,x+f*.3*s,y-r*.34*s,r*.55*s,tc(shade(m,.4)));if(L.d>=2)circ(c,x,y+.4*s,r*.26*s,tc(L.a));
   D.hf(()=>kopf(c,L))}};
 // Kopfschmuck je Welt: Flossenkamm, Glutdornen, Eiszacken, Geweih. Stufe 1 klein, 3 gross (Kopfmitte 0/0, Radius etwa 5, +x ist vorn)
 function kopf(c,L){const d=L.d,m=L.m,a=L.a;if(L.w===0){const n=[0,2,3,5][d];for(let i=0;i<n;i++){const u=-.5-i*.42,R=9+d*1.5-Math.abs(i-1)*1.3,p=u-Math.PI/2+.5;pg(c,[Math.cos(p+.2)*4.4,Math.sin(p+.2)*4.4,Math.cos(p-.12)*R,Math.sin(p-.12)*R,Math.cos(p-.3)*4.4,Math.sin(p-.3)*4.4],i%2?a:m,.6)}}
  else if(L.w===1){if(d>=2)for(const k of[0,1]){const x=k?3:-2.4;qv(c,x,-4,x+(k?5:-5),-7,x+(k?4.4:-4.6),-9-d*2.2,d>=3?2.6:2.1,m,.7);dt(c,x+(k?4.4:-4.6),-9-d*2.2,1.1,a)}else pg(c,[-1.6,-5,.4,-10.5,2.4,-5],m,.7)}
  else if(L.w===2){for(const[x,h,t]of[[-3.4,9,-2.6],[0,12,-1.6],[3,8,.4],[-5,7,-4.2]].slice(0,d+1)){const H2=h+d*1.2;pg(c,[x-1.5,-3.8,x+t,-H2,x+1.5,-4.2],i2(a),.6);pg(c,[x-.3,-4.2,x+t,-H2+1.5,x+1.1,-4.3],'#f4fdff')}}
  else{const b='#d8cca4';if(d===1)for(const x of[-2.4,2.2])pg(c,[x-1.2,-4.4,x*1.5,-9,x+1.2,-4.4],b,.6);else for(const k of d>=3?[-1,1]:[-1]){qv(c,k*2.4,-4,k*8,-6,k*7.4,-14-d,1.7,b,.7);qv(c,k*6.4,-8,k*10,-9,k*11,-13,1.2,b,.5);qv(c,k*7.4,-11,k*4.4,-12,k*4,-15,1.1,b,.5)}}
  pg(c,[-5,-4.2,5,-4.4,5.2,-2.4,-5.2,-2.2],m,.7);if(d>=2)dt(c,3,-3.3,.9,a)}
 const i2=h=>h[0]==='#'?misch(h,'#9fdcff',.5):h;

 const C0=new Map(),T0=new Map();
 // Figur (drawFighter). Schluessel: Sorte|Welt*4+Raum|Stufe|Elite
 function figur(m,T){const V=Wv,d=tiefe(V),el=m.el?1:0;if(!V||V.arena||!T.C||!d&&!el)return T.C;const r=raum(V),w=V.world||0,k=m.t+'|'+w+r+d+el;let C=C0.get(k);if(C)return C;const A=T.C,N=el?GOLD:TON[w][r]||TON[w][3],gross=T.cost>=2.2,pelz=!!A.fur,D=el?Math.max(2,d):d,q=el?.5:pelz?.34:.36+d*.07;
  C=Object.assign({},A,{kit:'gegner',col:misch(A.col,N.c,q),leg:misch(A.leg||A.col,N.c,q),acc:T.ro==='heil'?A.acc:misch(A.acc,N.a,.72),pa:A.pa+D*.28,gl:{w,d:D,m:N.m,a:N.a,gross,gold:el}});if(A.skin)C.skin=misch(A.skin,N.c,el?.1:.16);
  const W=WAFFE[A.weapon];if(W&&W[D]!==A.weapon)C.wv=W[D];if(D>=3||el||D===2&&gross)C.cape=N.u;if(el||d>=3)C.wg=N.a;if(el)delete C.glow;else if(d>=3&&gross&&!A.glow)C.glow=N.a;delete C.spikes;C0.set(k,C);return C}
 // Tiere und Geister: Farbe des Raums, dazu aufgesetzte Panzerteile
 function tier(m,T){const V=Wv,d=tiefe(V),el=m.el?1:0;if(!V||V.arena||!d&&!el)return T;const r=raum(V),w=V.world||0,k=m.t+'|'+w+r+d+el;let t=T0.get(k);if(t)return t;const N=el?GOLD:TON[w][r]||TON[w][3],g=T.col||{crab:'#d8562e',eel:'#2f8a58',jelly:'#ff8ad8',puffer:'#e8c040'}[T.dr]||'#888888',licht=['wisp','ghost','jelly'].includes(T.dr);
  t=Object.assign(Object.create(T),{col:misch(g,licht?N.a:el?N.m:N.c,el?.45:(licht?.2:.24)+d*.08),gl:{w,d:el?Math.max(2,d):d,m:N.m,a:N.a,gold:el}});if(T.eye)t.eye=N.a;T0.set(k,t);return t}
 const zack=(x,y,w,h,c,n=0)=>{poly(ctx,[{x:x-w-.8,y:y+.6},{x:x+n,y:y-h-1.4},{x:x+w+.8,y:y+.6}],OUT);poly(ctx,[{x:x-w,y},{x:x+n,y:y-h},{x:x+w,y}],c)};
 const platte=(x,y,rx,ry,c)=>{ell(ctx,x,y,rx+.8,ry+.8,OUT);ell(ctx,x,y,rx,ry,c);ell(ctx,x-rx*.2,y-ry*.35,rx*.55,ry*.35,shade(c,.45))};
 function panzer(m,t,tint){const L=t.gl;if(!L)return;const d=L.d,M=tint||L.m,a=tint||L.a,x=m.x,f=m.f,z=L.w===2&&!tint?'#e8f8ff':L.w===3&&!tint&&!L.gold?'#d8cca4':M;switch(t.dr){
  case'crab':{const y=m.y-9;platte(x,y-4.4,8.5,3.2,M);for(let i=0;i<=d;i++)zack(x+(i-d/2)*6.4,y-6,1.8,4+d*1.4-Math.abs(i-d/2),z);if(d>=2)for(const s of[-1,1])circ(ctx,x+s*14,m.y-14-(m.act==='wind'?Math.min(1,m.at/t.wind)*7:0),2.2,a);break}
  case'eel':{const y=m.y-7,ph=m.at*.3,P=i=>[x-f*(i*3.4-9),y+Math.sin(ph-i*.7)*3*(i/10+.3)];for(let i=1;i<3+d*2;i++){const[u,v]=P(i);zack(u,v-2.4,1.5,3+d*1.2-i*.25,i%2?z:a,-f*2)}if(d>=2){const[u,v]=P(0);poly(ctx,[{x:u-f*3,y:v-4},{x:u+f*4,y:v-3.4},{x:u+f*3,y:v-1.4},{x:u-f*3,y:v-1}],M)}break}
  case'jelly':{const y=m.y-22+Math.sin(m.at*.08)*3;ctx.strokeStyle=M;ctx.lineWidth=1.6+d*.4;ctx.beginPath();ctx.ellipse(x,y-.4,11,2.6,0,0,Math.PI);ctx.stroke();for(let i=0;i<d+1;i++)circ(ctx,x+(i-d/2)*6,y+1.4,1.3,a);if(d>=2)for(const s of[-1,0,1])zack(x+s*5,y-9+Math.abs(s)*2,1.6,4+d,z);break}
  case'puffer':{const i=m.act==='wind'?Math.min(1,m.at/t.wind):0,y=m.y-12+Math.sin(m.at*.1)*1.5,r=7+i*6;for(let j=0;j<5+d*2;j++){const q=-2.9+j*(2.7/(4+d*2));const c=Math.cos(q),s=Math.sin(q);poly(ctx,[{x:x+c*r-s*1.6,y:y+s*r+c*1.6},{x:x+c*(r+4+d),y:y+s*(r+4+d)},{x:x+c*r+s*1.6,y:y+s*r-c*1.6}],j%2?z:a)}ctx.strokeStyle=M;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,y,r-1,-2.6,-.6);ctx.stroke();break}
  case'bat':{const y=m.y-22+Math.sin(m.at*.15)*4;poly(ctx,[{x:x-4.4,y:y-2.4},{x:x+4.4,y:y-2.4},{x:x+3.4,y:y-5},{x:x-3.4,y:y-5}],M);zack(x,y-4.4,1.6,3+d*1.6,z);if(d>=2){const w=Math.sin(m.at*.6);for(const s of[-1,1])zack(x+s*10,y-6-w*6,1.3,3.4+d,a,s*2)}break}
  case'wisp':{const y=m.y-16+Math.sin(m.at*.12)*3;for(let i=0;i<d+1;i++){const q=tick*.07+i*6.283/(d+1),u=x+Math.cos(q)*12,v=y+Math.sin(q)*5;poly(ctx,[{x:u-2.4,y:v},{x:u,y:v-4},{x:u+2.4,y:v},{x:u,y:v+4}],OUT);poly(ctx,[{x:u-1.5,y:v},{x:u,y:v-2.8},{x:u+1.5,y:v},{x:u,y:v+2.8}],i%2?a:M)}break}
  case'ghost':{const y=m.y-24+Math.sin(m.at*.08)*3;poly(ctx,[{x:x-9.6,y:y-3.4},{x:x+9.6,y:y-3.4},{x:x+9,y:y-6},{x:x-9,y:y-6}],M);for(let i=0;i<=d;i++)zack(x+(i-d/2)*5.4,y-5.6,1.7,4+d*1.5-Math.abs(i-d/2)*1.4,z);circ(ctx,x,y-4.7,1.3,a);if(d>=2)poly(ctx,[{x:x-5,y:y+7},{x:x+5,y:y+7},{x:x,y:y+12}],M);break}
  case'wolfs':{const lx=x+f*(m.act==='wind'?Math.min(1,m.at/t.wind):0)*4,y=m.y-13;platte(lx+f*.5,y-3,7.6,3.4,M);for(let i=0;i<=d;i++)zack(lx+f*(i*4.6-d*2.3),y-5.4,1.6,3.6+d*1.3,z,-f*1.4);ln(ctx,lx+f*8.4,y-6.6,lx+f*9.8,y+1.6,2.2,M);circ(ctx,lx+f*9.6,y,1.3,a);if(d>=2)poly(ctx,[{x:lx+f*9,y:y-8.4},{x:lx+f*15,y:y-5.6},{x:lx+f*14,y:y-3.8},{x:lx+f*9.6,y:y-5.6}],M);break}
  case'spider':{const y=m.y-6;platte(x-f*7,y-5,5.8,2.8,M);for(let i=0;i<=d;i++)zack(x-f*(3.4+i*3),y-6.6,1.4,3.6+d*1.4,z,-f*1.6);circ(ctx,x-f*7,y-4.6,1.4,a);if(d>=2)platte(x+f*2.6,y-3.2,3.4,1.5,M)}}}
 return{figur,tier,panzer,tiefe,TON,GOLD}})();

// ---------------------------------------------------------- ELITE: Goldruestung, fester Goldring, Name ueber dem Kopf, kurzer Auftritt am Tor
// Die Eigenschaften ab Welle 11 tragen gestrichelte, drehende Ringe und Rauten in ihrer Farbe; Elite ist immer Gold, der Ring ist durchgezogen, und beides gibt es nie zusammen.
const ELITE=(()=>{
 const N={fisch:['KIEMENFUERST','GRAETE','SCHUPPER'],krabbe:['ZANGENTOD','PANZERKRAX','KNACKER'],aal:['ZITTERER','FUNKENZAHN','STROMER'],qualle:['BRENNER','SCHLEIER','GIFTGLANZ'],sirene:['LORELEI','NEREA','TIEFENLIED'],hai:['BLUTFLOSSE','REISSER','GRAUZAHN'],kugel:['STACHEL','PLATZER','DICKBAUCH'],ritter:['KORALLUS','GEZEITEN','ANKERFAUST'],perle:['PERLMUTT','MUREXA','THALIA'],
  imp:['ZUNDER','KRATZ','FUNKE'],golem:['SCHLACKE','ESSE','MAGMAR'],glutbat:['RUSSFLUEGEL','GLUTZAHN','FLACKER'],glutgeist:['ZUENDLER','LOHE','GLIMMER'],schamane:['ASCHMUND','PYRRAK','RAUCHAUGE'],obsidian:['SCHWARZGLAS','VULKAR','SPLITTER'],glutpriester:['IGNATZ','KERZE','BRANDMAR'],
  fskel:['KLAPPER','REIFBEIN','FROSTL'],eiswolf:['WEISSFANG','FIRNZAHN','RAUREIF'],frostgeist:['EISHAUCH','KLIRR','BLASSE'],eisschuetze:['HAGEL','EISPFEIL','SKADI'],yeti:['BRUMMBERG','LAWINE','SCHNEEFAUST'],eisritter:['GLETSCHAR','HARSCH','WINTERWALL'],reifmutter:['HOLLE','FIRNA','EISBLUME'],
  zombie:['MODERBERT','FAULZAHN','GRUFTL'],spinne:['ACHTBEIN','GIFTNADEL','WEBERIN'],irrlicht:['IRRWISCH','FLIMMER','MOORLICHT'],hexe:['KRAEHE','MORGANA','NACHTKRAUT'],werwolf:['MONDZAHN','GRAUPELZ','HEULER'],baumwaechter:['BORKE','WURZELGRIMM','EICHBART'],moorheiler:['MOORMUTTER','UNKE','SCHILFRA']};
 const name=m=>{const L=N[m.t];return L?L[(m.el-1)%L.length]:'ELITE'},DA=46,lebt=m=>m.act!=='die';
 // Host: Nummer wuerfeln und kurz auftreten lassen. Bei vielen auf einmal (NUR ELITE, Garde) bekommt nur der erste den grossen Auftritt
 {const s0=spawnMon;spawnMon=function(e){s0(e);const V=Wv,m=V&&V.M[V.M.length-1];if(!m||V.arena||!m.el||MT[m.t].boss||m.elA)return;m.elA=1;m.el=1+(Math.random()*3|0);m.act='auf';m.at=0;m.cd=Math.max(m.cd,50);
   const gross=V.frame-(V.elT??-999)>=110;if(gross)V.elT=V.frame;ev({k:'elite',x:r1(m.x),y:r1(m.y),h:MT[m.t].h,n:gross?name(m):0});if(gross)ev({k:'sfx',s:'elite',x:r1(m.x),y:r1(m.y)})};
  // ein paar Schritte vom Tor ins Feld, damit man sie sieht
  const u0=updMons;updMons=function(){if(Wv&&!Wv.arena)for(const m of Wv.M)if(m.act==='auf'&&m.at<24&&!(m.frz>0)){if(m.x<60)m.x+=1;else if(m.x>420)m.x-=1;else if(m.y<130)m.y+=.8}u0()}}
 EREIGNIS.elite=e=>{fxs.push({k:'elite',x:e.x,y:e.y,h:e.h,n:e.n,l:62});for(let i=0;i<(e.n?18:7);i++)parts.push({x:e.x+rnd(-12,12),y:e.y-rnd(0,e.h),vx:rnd(-.8,.8),vy:rnd(-1.5,-.3),l:rnd(20,40),c:i%3?'#ffd040':'#fff6c0',s:i%4?1:2,g:0,gy:999})};
 {const d0=drawFX;drawFX=function(){const L=fxs.filter(f=>f.k==='elite');if(!L.length)return d0();for(const f of L){const t=62-f.l,u=t/62,a=Math.min(1,t/6)*clamp((62-t)/22,0,1);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(f.n?.5:.25);const b=(f.n?15:9)*(1-u*.5);
    ctx.fillStyle=KU.lg(ctx,f.x-b,0,f.x+b,0,['rgba(255,200,60,0)','rgba(255,224,130,1)','rgba(255,200,60,0)']);ctx.fillRect(f.x-b,-10,b*2,f.y+12);ctx.restore();
    ctx.save();ctx.globalAlpha=1-u;ctx.strokeStyle='#ffd040';ctx.lineWidth=2.4*(1-u)+.6;for(const k of f.n?[1,.6]:[.7]){const R=8+ease(u)*46*k;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke()}ctx.restore()}
   const alle=fxs;fxs=alle.filter(f=>f.k!=='elite');try{d0()}finally{fxs=alle}}}
 // ------- Bild an der Figur
 function hinten(m,T){const R=T.r+9,auf=m.act==='auf'?1-m.at/DA:0;KU.gl(ctx,m.x,m.y-T.h*.5,T.h*(.72+auf*.3),'255,196,60',.3+.06*Math.sin(tick*.1)+auf*.5);ctx.save();ctx.globalAlpha=.22;ell(ctx,m.x,m.y+1,R,R*.42,'#ffd040');ctx.globalAlpha=1;
  for(const[w,c]of[[3.6,'rgba(50,28,0,.8)'],[1.9,'#ffd040']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(m.x,m.y+1,R,R*.42,0,0,7);ctx.stroke()}for(let i=0;i<4;i++){const a=i*1.571,x=m.x+Math.cos(a)*R,y=m.y+1+Math.sin(a)*R*.42;circ(ctx,x,y,1.9,'#4a2c00');circ(ctx,x,y,1.2,'#fff2b0')}ctx.restore()}
 // Name nur nah oder beim Auftritt, sonst wird es im Getuemmel zu viel
 function schild(m,T){if(m.act==='zwei')return;const auf=m.act==='auf',g=BLICK.g(m),a=auf?Math.min(1,m.at/8):clamp((g-.6)/.35,0,1)*.95;if(a<.05)return;const s=name(m),w=s.length*6+8,x=clamp(m.x,w/2-OX+2,W+OX-w/2-2),y=m.y-T.h*(T.dr==='f'?1.2:1.12)-(ROLLE.hatZeichen(T)?42:30)-(T.dr==='f'?0:4);
  ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(20,10,0,.78)';ctx.fillRect(x-w/2,y,w,10);ctx.fillStyle='#ffd040';ctx.fillRect(x-w/2,y+9,w,1);txt(s,x+.5,y+2,6,'#ffe89a','center');ctx.restore()}
 SFXE.elite=()=>{tone(294,.5,'sawtooth',.045);tone(370,.5,'sawtooth',.035,0,.05);tone(440,.7,'sawtooth',.045,0,.12);tone(880,.6,'sine',.04,0,.14);wumms(98,.4,.26,.12);noise(.3,.12,2600,.8,.1)};SFXL.elite=400;
 {const d0=drawMon;drawMon=function(m){const T=MT[m.t];if(!m.el||T.boss||Wv.arena||!lebt(m))return d0(m);hinten(m,T);if(T.dr==='f'){d0(m)}else{ctx.save();ctx.translate(m.x,m.y);ctx.scale(1.2,1.2);ctx.translate(-m.x,-m.y);try{d0(m)}finally{ctx.restore()}}schild(m,T)}}
 return{N,name}})();
