// Fallen Thrones - DIE SECHS NEUEN HELDEN (17 Belfried, 18 Mirella, 19 Rattmar, 20 Zunder, 21 Finstra, 22 Zornak): Werte, Angriff, Spezial, Ultimate, Zustaende, Bots, Texte
// =====================================================================================
// IM BAU, nur mit ?helden6=1 (helden6.js). Rechnet nur der Host. Zahlen sind gerechnete Startwerte, nicht gemessen. Muss direkt nach arena_neu5.js stehen
// Alles Sichtbare sind Geschosse a_... (t,x,y,vx,vy,age,r,col,o stehen im Schnappschuss, Gaeste sehen alles). col traegt Zustand oder Winkel
// In 3D rechnet H3 jedes Geschoss einzeln: in UPD steht nur das eigene in Wv.proj. Wer andere Geschosse braucht (Spiegel), arbeitet darum in arEnemies, dort ist die Liste ganz
// Felder am Helden (nur Host): glk/glkF unter der Glocke, rudel Bilder als Rudel, hz/hzF Hitze 0..5. Im Schnappschuss: s6 = welcher Schlag der Dreierfolge (Finstra, Zornak)
// =====================================================================================
const NEU6=!HELDEN6.an?null:(()=>{
 const{A,S,UPD,BILD,WURF,tr,alle,hieb,schuss,stelle,punkt,aus,wumm,eis,sprung,konter,oval,warn,drehe,feind}=AA,{eigen}=NEU5,evo=AH.evo;
 const YS=1.25,TAU=Math.PI*2,PI=Math.PI,cos=Math.cos,sin=Math.sin,an=()=>!!(Wv&&Wv.arena),r2=v=>Math.round(v*100)/100;
 const lebt=m=>m&&m.act!=='die'&&!m.down&&!m.gone&&!m.dead&&!m.luft,zu=(q,m)=>m.isHero&&!STEUER.bahn(q,m),fest=m=>m.wl||m.isWall||m.isCrate||m.isBar||m.isLat||m.isTresor||m.isThron;
 const UQ=p=>({x:p.x,y:p.y,S:p.uS||(p.uS=[])}),ruhe=(p,f)=>{if(p&&p.cdm)p.cd=Math.max(p.cd||0,Math.round(p.cdm*f))};
 const ton=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},ruf=(p,v,c)=>ev({k:'num',x:r1(p.x),y:r1(p.y-70),v,c});
 const winkel=(q,m)=>Math.atan2((m.y-q.y)*YS,m.x-q.x),dreh=(a,b)=>Math.atan2(sin(a-b),cos(a-b));
 // Heranziehen: Helden und kleine Monster ganz, Elite halb, Bosse und alles Feste gar nicht
 const zieh=(m,x,y,v,nah=16)=>{if(m.boss||fest(m))return;const dx=x-m.x,dy=(y-m.y)*YS,d=Math.hypot(dx,dy);if(d<nah)return;const s=Math.min(v,(d-nah)*.3+.4)*(m.el?.5:1);m.kvx=dx/d*s;m.kvy=dy/d*s/YS};

 // ======================================================== WERTE (Aufbau wie AH.W in arena_helden.js)
 const W6=[
  {hp:168,v:.8, d:94,lade:114,ab:.65,a:{f:'faecher',r:58,w:1.05,ech:.4,nach:26},   s:{f:'wurf',r:130,k:34,d:50,la:84},             u:{f:'kreis',k:132,d:30,st:45}},                 // Belfried: a.ech Anteil des Echos am Schaden, a.nach Bilder bis zum Echo, s.la Bilder unter der Glocke
  {hp:82, v:.93,d:50,lade:100,ab:.8, a:{f:'linie',r:230,b:6,v:4.4,pr:2,plus:[1,1.5,2]},s:{f:'wurf',r:110,k:28,d:0,la:360},         u:{f:'kreis',k:40,la:330,teil:.4}},              // Mirella: a.pr so oft prallt die Scherbe ab, a.plus Schaden danach
  {hp:98, v:.92,d:58,lade:110,ab:.75,a:{f:'linie',r:200,b:9,v:3.1},                s:{f:'kreis',k:20,d:42,la:78,v:1.6},            u:{f:'linie',r:270,b:46,v:3.3,d:26,ende:22}},    // Rattmar
  {hp:150,v:.84,d:80,lade:98, ab:.6, a:{f:'faecher',r:58,w:.5,plus:.1},            s:{f:'kreis',k:96,d:70,zug:34},                 u:{f:'wurf',r:170,k:86,d:24,n:10,la:170,gl:6}},  // Zunder: a.plus mehr Laenge je Stufe Hitze
  {hp:84, v:.9, d:60,lade:108,ab:.8, a:{f:'linie',r:190,b:7,v:4},                  s:{f:'wurf',r:165,k:54,d:95,la:240},            u:{f:'kreis',k:230,d:54,T:200,vor:24,w:.15}},    // Finstra
  {hp:142,v:.87,d:86,lade:104,ab:.65,a:{f:'faecher',r:60,w:.95,feuer:135},         s:{f:'kreis',k:52,d:95,la:72,v:2.7},            u:{f:'linie',r:330,b:46,v:5.2,d:46,la:170,gl:6}}];   // Zornak: a.feuer Weite des Feueratems
 const E6=[
  [{n:'GROSSE GLOCKE',d:'Die Glocke ist viel breiter.',e:{k:48}},{n:'LANGER NACHHALL',d:'Gegner sitzen laenger unter der Glocke fest.',e:{la:126}}],
  [{n:'BREITER SPIEGEL',d:'Dein Spiegel ist viel breiter.',e:{k:44}},{n:'ZWEI SPIEGEL',d:'Du kannst zwei Spiegel zugleich stellen.'}],
  [{n:'GROSSES RUDEL',d:'Du bleibst laenger ein Rudel.',e:{la:120}},{n:'HUNGRIGES RUDEL',d:'Jeder Biss im Rudel heilt dich.'}],
  [{n:'GROSSE LUNGE',d:'Du saugst Gegner von viel weiter heran.',e:{k:126}},{n:'STICHFLAMME',d:'Nach dem Luftholen bist du sofort blau vor Hitze.'}],
  [{n:'TIEFES LOCH',d:'Die schwarze Sonne zieht viel weiter.',e:{k:74}},{n:'NACHGLUEHEN',d:'Sie platzt kurz danach noch einmal.'}],
  [{n:'WEITE SCHWINGEN',d:'Du fliegst viel laenger.',e:{la:125}},{n:'BRANDSTURZ',d:'Deine Landung laesst Feuer liegen.'}]];
 const N6=[['LAEUTEN','GLOCKE DRUEBER'],['SCHERBE','SPIEGEL'],['RATTENLAUF','RUDELLAUF'],['GLUTATEM','TIEF LUFTHOLEN'],['SCHWARZE STERNE','SCHWARZE SONNE'],['DRACHENZORN','AUFSCHWINGEN']];
 W6.forEach((w,i)=>{w.v=Math.round(w.v*AH.SCHNELL*1000)/1000;AH.W.push(w);E6[i].forEach(v=>v.s=Object.assign({},w.s,v.e));AH.EV.push(E6[i]);AH.NAME.push(N6[i])});
 [1.2,1.02,1.04,1.12,1.06,1.2].forEach((g,i)=>GROESSE[17+i]=g);
 const W=ci=>AH.W[ci];

 // ======================================================== 17 BELFRIED: jeder Schlag hallt kurz danach am selben Ort noch einmal
 A[17]=(p,F,w)=>{hieb(p,F,w.d*(1-F.ech),{kb:1,st:3},'#ffd890');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:F.r*.7,c:'#ffd890'});stelle(p,'echo',p.x,p.y,F.r*p.st.range,{col:r2(p.aim),d:w.d*F.ech,w:F.w,T:F.nach});ton(p,'n6_echo',1)};
 UPD.a_echo=(q,o,k)=>{if(k===q.T){let n=0;for(const m of Wv.M){if(!lebt(m)||dist(q,m)>q.r+MT[m.t].r||Math.abs(dreh(winkel(q,m),q.col))>q.w&&dist(q,m)>18||zu(q,m))continue;n+=tr(o,m,q.d,{kb:2,st:2,sx:q.x,sy:q.y})}
   if(n&&q.aid===o.aid)o.hitC=true;ev({k:'ring',x:r1(q.x),y:r1(q.y),r:q.r,c:'#ffe8b0'});ton(q,'n6_nachhall')}if(k>q.T+14)q.dead=true};
 // Glocke: faellt GF Bilder, dann sitzen Gegner darunter fest. Niemand kann ihnen etwas tun, sie selbst auch nicht: ihr Schlag laesst die Glocke droehnen. Freunde darunter sind geschuetzt
 const GF=24;
 S[17]=(p,F)=>{const z=punkt(p);stelle(p,'glocke',z.x,z.y,F.k,{d:F.d,la:F.la,fang:[]});ton(p,'n6_glocke')};
 UPD.a_glocke=(q,o,k)=>{if(k<GF)return;
  if(k===GF){alle(q,q.r,m=>{if(zu(q,m)||fest(m))return;tr(o,m,q.d,{kb:0,ur:'s1',sx:q.x,sy:q.y});if(m.down||m.boss)return;if(m.isHero){q.fang.push(m);m.dash=0;m.rush=null;m.stu=null;m.wi=0}else if(m.mon)m.stun=Math.max(m.stun|0,Math.round(q.la*.8))});
   q.leer=!q.fang.length&&!Wv.P.some(f=>f&&lebt(f)&&(f===o||arFriend(o,f))&&dist(q,f)<q.r);wumm(q,q.r,'#ffd890',5);eis(q.x,q.y,q.r*.6);if(q.fang.length)ruf(q.fang[0],'GEFANGEN!','#ffd890')}
  for(const m of q.fang)if(!m.down&&!m.gone){m.fest=Math.max(m.fest|0,3);m.glk=q;m.glkF=Wv.frame}
  for(const f of Wv.P)if(f&&lebt(f)&&(f===o||arFriend(o,f))&&dist(q,f)<q.r+4)f.glkF=Wv.frame;
  if(k>GF+(q.leer?26:q.la)){q.dead=true;ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#c89a48',n:12});ton(q,'block')}};
 const drin=m=>!!m&&m.glkF>=Wv.frame-2&&m.glkF<=Wv.frame,gefangen=m=>drin(m)&&!!m.glk&&!m.glk.dead&&m.glk.fang.includes(m);
 function droehn(p){const q=p.glk,o=Wv.P[q.o];if(!o)return;q.la-=16;const M=Wv.M;Wv.M=Wv.en&&Wv.en[o.slot]||[];try{alle(q,q.r+38,m=>{if(!q.fang.includes(m)&&!fest(m))tr(o,m,24,{kb:4,st:3,ur:'s1',sx:q.x,sy:q.y})})}finally{Wv.M=M}
  ev({k:'ring',x:r1(q.x),y:r1(q.y),r:q.r+38,c:'#ffe8b0'});ton(q,'n6_gong',3)}
 {const d0=doStrike;doStrike=function(p,kind){if(an()&&p&&p.isHero&&gefangen(p))return droehn(p);return d0.apply(this,arguments)}}
 // Totenglocke: drei Ringe, jeder groesser, der dritte betaeubt. Laeuft mit Belfried mit
 const TG=[[14,.45],[44,.72],[74,1]];
 UPD.a_totengl=(q,o,k)=>{if(o.down||k>98){q.dead=true;return}q.x=o.x;q.y=o.y;const F=W(17).u;TG.forEach(([t,f],i)=>{if(k!==t)return;const R=q.r*f;
   alle(q,R,m=>{if(zu(q,m))return;AU.hau(o,q,m,F.d,{kb:2+i,sx:q.x,sy:q.y,col:'#ffd890'});if(i===2&&m.isHero&&!m.down){m.stun=Math.max(m.stun||0,F.st);m.dash=0;m.rush=null}});wumm(q,R,'#ffd890',4+i*2);ton(q,'n6_gong')})};

 // ======================================================== 18 MIRELLA: Scherben prallen von Waenden ab und werden dabei staerker
 // Mauer voraus? Schaut wie AA.wand mindestens 13 Punkte weit
 const frei=(q,vx,vy)=>{const v=Math.max(2,13/(Math.hypot(vx,vy*YS)||1)),x=q.x+vx*v,y=q.y+vy*v,s=arSz();if(x<8||y<8||x>s.w-8||y>s.h-8)return false;return Wv.v3?H3.los(q.x,q.y,K3D.hAt(q.x,q.y),x,y):!APIL.some(([a,b])=>Math.hypot(a-x,b-y)<15)};
 const scherbe=(p,x,y,a,F,d,o)=>stelle(p,'scherbe',x+cos(a)*9,y+sin(a)*9/YS,F.b,Object.assign({vx:cos(a)*F.v,vy:sin(a)*F.v/YS,d,n:Math.round(F.r/F.v),pr:F.pr,plus:F.plus},o));
 A[18]=(p,F,w)=>{const mul=konter(p);scherbe(p,p.x,p.y,p.aim,F,w.d,{mul});ton(p,'n6_scherbe');
  const L=Wv.proj.filter(q=>q.t==='a_bild'&&q.o===p.slot&&!q.dead);if(!L.length)return;const z=p.zM&&lebt(p.zM)?p.zM:{x:p.x+cos(p.aim)*130,y:p.y+sin(p.aim)*130/YS};for(const b of L)scherbe(p,b.x,b.y,winkel(b,z),F,w.d*W(18).u.teil,{S:p.uS||(p.uS=[])})};
 // col = wie oft schon abgeprallt (0, 1, 2). S = Scherbe eines Spiegelbilds, zaehlt als Ultimate (Obergrenze in AU.hau)
 UPD.a_scherbe=(q,o,k)=>{if(k>q.n){aus(q,'#d8ecff');return}
  if(!frei(q,q.vx,q.vy)){if(q.col>=q.pr){aus(q,'#d8ecff');return}q.col++;q.hs=[];const x=frei(q,-q.vx,q.vy),y=frei(q,q.vx,-q.vy);if(x&&!y)q.vx=-q.vx;else if(y&&!x)q.vy=-q.vy;else if(x&&y){if(Math.abs(q.vx)>Math.abs(q.vy*YS))q.vx=-q.vx;else q.vy=-q.vy}else{q.vx=-q.vx;q.vy=-q.vy}
   ev({k:'spark',x:r1(q.x),y:r1(q.y-18),c:'#ffffff'});ton(q,'block')}
  q.x+=q.vx;q.y+=q.vy;const d=q.d*q.plus[q.col];
  for(const m of Wv.M){if(!lebt(m)||dist(q,m)>=q.r+MT[m.t].r||zu(q,m))continue;const O={sx:q.x-q.vx*4,sy:q.y-q.vy*4,kb:1.4+q.col,st:2+q.col,mul:q.mul||1},n=q.S?AU.hau(o,q,m,d,O):tr(o,m,d,O);if(n&&q.aid===o.aid)o.hitC=true;if(n)ev({k:'spark',x:r1(m.x),y:r1(m.y-18),c:'#d8ecff'});aus(q,'#d8ecff',5);return}};
 let SNR=0;
 S[18]=(p,F)=>{const z=punkt(p),L=Wv.proj.filter(q=>q.t==='a_spiegel'&&q.o===p.slot&&!q.dead);while(L.length>=(evo(p,1)?2:1))L.shift().dead=true;stelle(p,'spiegel',z.x,z.y,F.k,{col:r2(p.aim),la:F.la,nr:++SNR});ton(z,'n6_spiegel');ev({k:'puff',x:r1(z.x),y:r1(z.y-16),c:'#d8ecff',n:10})};
 UPD.a_spiegel=(q,o,k)=>{if(o.down||k>q.la)aus(q,'#d8ecff',16)};
 // Eigene Scherbe: hindurch und zu dreien. Fremder gerader Schuss: zurueck, gehoert jetzt Mirella
 function spiegeln(V){for(const q of V.proj){if(q.t!=='a_spiegel'||q.dead||q.age<8)continue;const o=V.P[q.o];if(!o)continue;const nx=cos(q.col),ny=sin(q.col);
   for(const g of V.proj.slice()){if(g.dead||!(g.t==='a_scherbe'||g.gerade)||g.spg===q.nr)continue;const e=V.P[g.o];if(!e)continue;const eig=g.o===q.o&&g.t==='a_scherbe';if(!eig&&(e===o||arFriend(o,e)))continue;
    const dx=g.x-q.x,dy=(g.y-q.y)*YS,h=dx*nx+dy*ny,l=dy*nx-dx*ny,s=g.vx*nx+g.vy*YS*ny;if(Math.abs(l)>q.r+4||h*(h+s)>0&&Math.abs(h)>4)continue;g.spg=q.nr;ev({k:'spark',x:r1(g.x),y:r1(g.y-18),c:'#ffffff'});
    if(eig){if(g.teil)continue;g.teil=1;g.d*=.7;const a=Math.atan2(g.vy*YS,g.vx),v=Math.hypot(g.vx,g.vy*YS);for(const w of[-.27,.27])V.proj.push(Object.assign({},g,{vx:cos(a+w)*v,vy:sin(a+w)*v/YS,hs:[]}));ton(q,'n6_prall')}
    else{g.vx-=2*s*nx;g.vy-=2*s*ny/YS;g.o=q.o;g.aid=-1;g.hs=[];g.age=0;g.nach=g.ende=null;g.durch=0;g.z2=null;g.col=g.t==='a_scherbe'?g.col:g.col;ruf(q,'ZURUECK!','#d8ecff');ton(q,'n6_prall',2)}}}}
 UPD.a_bild=(q,o,k)=>{if(o.down||k>q.la){aus(q,'#d8ecff',14);return}const a=q.col*TAU/3+k*.012;q.x=o.x+cos(a)*36;q.y=o.y+sin(a)*36/YS};

 // ======================================================== 19 RATTMAR: Ratten laufen am Boden um Ecken und suchen den Gegner selbst
 // Voll aufgeladen drei Ratten mit je einem Drittel (angriff_halt.js legt den Zuschlag fuers Laden obendrauf)
 A[19]=(p,F,w)=>{const n=p.ldK>=.95?3:1,mul=konter(p);for(let i=0;i<n;i++){const a=p.aim+(i-(n-1)/2)*.4;stelle(p,'ratte',p.x+cos(a)*10,p.y+sin(a)*8,F.b,{vx:cos(a)*F.v,vy:sin(a)*F.v/YS,d:w.d/n,n:Math.round(F.r*1.25/F.v),v:F.v,a,mul})}ton(p,'n6_ratte')};
 const sieht=(o,m)=>!(m.isHero&&(m.invis>0||m.hm>>o.slot&1));
 UPD.a_ratte=(q,o,k)=>{if(k>q.n){aus(q,'#6a5a50',5);return}
  if(k>7&&(k%8===0||q.zi&&!lebt(q.zi))){let b=null,bd=185;for(const m of Wv.M)if(lebt(m)&&!fest(m)&&sieht(o,m)){const d=dist(q,m)+Math.abs(dreh(winkel(q,m),q.a))*26;if(d<bd){bd=d;b=m}}q.zi=b;q.wp=null;
   if(b&&Wv.v3){const z=K3D.hAt(q.x,q.y);if(!H3.walk(q.x,q.y,z,b.x,b.y))q.wp=H3.way({x:q.x,y:q.y,z},b.x,b.y)}}
  const m=q.zi,t=m?(q.wp?{x:q.wp[0],y:q.wp[1]}:m):null;if(t)q.a+=clamp(dreh(winkel(q,t),q.a),-.24,.24);q.vx=cos(q.a)*q.v;q.vy=sin(q.a)*q.v/YS;
  let x=q.x+q.vx,y=q.y+q.vy;const s=arSz(),zuB=(x,y)=>x<10||y<10||x>s.w-10||y>s.h-10||(Wv.v3?H3.bl(x,y,K3D.hAt(q.x,q.y)):APIL.some(([a,b])=>Math.hypot(a-x,b-y)<13));
  if(zuB(x,y)){if(!zuB(q.x+q.vx,q.y)){y=q.y}else if(!zuB(q.x,q.y+q.vy)){x=q.x}else{x=q.x;y=q.y;q.a+=.5}if(q.zi==null||(q.fe=(q.fe|0)+1)>26){aus(q,'#6a5a50',5);return}}q.x=x;q.y=y;
  for(const m of Wv.M){if(!lebt(m)||dist(q,m)>=q.r+MT[m.t].r||zu(q,m))continue;const n=tr(o,m,q.d,{kb:1,st:2,sx:q.x-q.vx*4,sy:q.y-q.vy*4,mul:q.mul});if(n&&q.aid===o.aid)o.hitC=true;aus(q,'#c8a890',6);return}};
 S[19]=(p,F)=>{p.rudel=F.la;p.dash=0;stelle(p,'rudel',p.x,p.y,F.k,{d:F.d,la:F.la});ev({k:'puff',x:r1(p.x),y:r1(p.y-14),c:'#5c5048',n:18});ton(p,'n6_rudel')};
 UPD.a_rudel=(q,o,k)=>{q.x=o.x;q.y=o.y;if(o.down||!(o.rudel>0)||k>q.la+4){q.dead=true;o.rudel=0;ev({k:'puff',x:r1(q.x),y:r1(q.y-14),c:'#5c5048',n:14});return}
  alle(q,q.r,m=>{const id=m.wl||m;if(q.hs.includes(id)||fest(m)||zu(q,m))return;q.hs.push(id);if(tr(o,m,q.d,{kb:1,st:2,ur:'s1',sx:q.x,sy:q.y})){if(m.isHero)m.langs=Math.max(m.langs|0,60);if(evo(o,1)){o.hp=Math.min(o.maxhp,o.hp+o.maxhp*(m.isHero?.07:.015));ev({k:'heal',x:r1(o.x),y:r1(o.y-30),c:'#c8a850'})}}})};
 // Rattenflut: fuenf Stuecke nebeneinander, jedes endet fuer sich an der Mauer. Wer erfasst ist, wird mitgerissen und am Ende noch einmal gebissen
 const ultiR=p=>{const F=W(19).u,a=p.aim,hs=[],S6=p.uS||(p.uS=[]);for(let i=-2;i<=2;i++){const u=i*F.b/2.5;stelle(p,'flut',p.x+cos(a)*12-sin(a)*u,p.y+(sin(a)*12+cos(a)*u)/YS,15,{vx:cos(a)*F.v,vy:sin(a)*F.v/YS,n:Math.round(F.r/F.v),S:S6,mit:hs,zg:[],col:i})}ton(p,'n6_flut',6)};
 UPD.a_flut=(q,o,k)=>{const F=W(19).u,m1=k>=q.n||!frei(q,q.vx,q.vy);if(m1){for(const m of q.zg)if(lebt(m))AU.hau(o,q,m,F.ende,{kb:3,sx:q.x-q.vx*4,sy:q.y-q.vy*4,col:'#c8a890'});aus(q,'#5c5048',10);return}
  q.x+=q.vx;q.y+=q.vy;alle(q,q.r+3,m=>{if(fest(m)||zu(q,m))return;if(!q.mit.includes(m)){q.mit.push(m);AU.hau(o,q,m,F.d,{kb:0,st:3,col:'#c8a890'})}if(!m.down&&!m.boss&&!drin(m)){m.kvx=q.vx*(m.el?.5:1);m.kvy=q.vy*(m.el?.5:1);if(m.rush)m.rush.t=0;if(!q.zg.includes(m))q.zg.push(m)}});if(k%8===0)ev({k:'dust',x:r1(q.x),y:r1(q.y),d:q.vx>0?-1:1})};

 // ======================================================== 20 ZUNDER: Treffer geben und einstecken heizt, die Flamme wird laenger, bei voller Hitze blau
 const HM=5,HAB=150,glut=p=>!p?0:NET.role==='guest'?(eigen(p,'a_glut')||{}).col|0:p.hz|0;
 const heiz=(p,n,pause)=>{const f=Wv.frame;if(f-(p.hzN??-99)<pause)return;p.hzN=f;p.hzF=f;const a=p.hz|0;p.hz=Math.min(HM,a+n);if(a<HM&&p.hz===HM)ruf(p,'GLUEHT BLAU!','#8ad0ff')};
 {const F0=AH.form,C=[];AH.form=function(p,k){const F=F0(p,k);if(k!=='light'||!p||p.ci!==20)return F;const h=glut(p);return h?C[h]||(C[h]=Object.assign({},F,{r:F.r*(1+F.plus*h)})):F};AH.reich=(p,k)=>{const F=AH.form(p,k);return F.r||F.k}}
 A[20]=(p,F,w)=>{const l=p.ldK>0?1+.25*p.ldK:1,G=l>1?Object.assign({},F,{r:F.r*l}):F,b=(p.hz|0)>=HM,T=Wv.M,hp=b?T.filter(m=>m.isHero).map(m=>[m,m.hp]):0;hieb(p,G,w.d,{kb:1.8,st:2},b?'#8ad0ff':'#ff9a40');
  if(b)for(const[m,h]of hp)if(m.hp<h&&!m.down)m.gf={o:p.slot,t:0,n:2};stelle(p,'flamme',p.x,p.y,G.r*p.st.range,{col:r2(p.aim+(b?10:0))});ton(p,'n6_flamme')};
 UPD.a_flamme=(q,o,k)=>{q.x=o.x;q.y=o.y;if(k>14||o.down)q.dead=true};
 UPD.a_glut=(q,o,k)=>{q.x=o.x;q.y=o.y;q.col=o.hz|0;if(o.down||!(o.hz>0))q.dead=true};
 S[20]=(p,F)=>{stelle(p,'sog',p.x,p.y,F.k,{d:F.d,T:F.zug});ton(p,'dash',2)};
 UPD.a_sog=(q,o,k)=>{if(o.down){q.dead=true;return}q.x=o.x;q.y=o.y;if(k<q.T)for(const m of Wv.M){if(lebt(m)&&dist(q,m)<q.r+6&&!zu(q,m)&&!drin(m)){zieh(m,q.x,q.y,3.1,20);if(m.rush)m.rush.t=0}}
  if(k===q.T){let n=0;alle(q,q.r*.72,m=>{if(!zu(q,m))n+=tr(o,m,q.d,{kb:9,st:4,ur:'s1',sx:q.x,sy:q.y})});o.hz=evo(o,1)?HM:Math.min(HM,(o.hz|0)+(n?2:0));o.hzF=Wv.frame;wumm(q,q.r*.72,'#ff9a40',6)}if(k>q.T+14)q.dead=true};
 const ultiZ=p=>{const F=W(20).u,z=punkt(p);stelle(p,'kregen',z.x,z.y,F.k,{S:p.uS||(p.uS=[])});ton(p,'n6_kohle',4)};
 UPD.a_kregen=(q,o,k)=>{const F=W(20).u,i=Math.floor(k/8);if(k%8===4&&i<F.n){const L=i%3===0?Wv.M.filter(m=>m.isHero&&lebt(m)&&dist(q,m)<q.r):[],m=L[Math.random()*L.length|0],a=Math.random()*TAU,d=Math.sqrt(Math.random())*q.r*.85;stelle(o,'kohle',m?m.x:q.x+cos(a)*d,m?m.y:q.y+sin(a)*d/YS,26,{S:q.S})}if(k>F.n*8+30)q.dead=true};
 const KF6=28;
 UPD.a_kohle=(q,o,k)=>{if(k===KF6){const F=W(20).u;alle(q,q.r,m=>AU.hau(o,q,m,F.d,{kb:2,sx:q.x,sy:q.y,col:'#ffb060'}));wumm(q,q.r,'#ff8030',3);eis(q.x,q.y,q.r);brand(o,q.x,q.y,24,F.la,F.gl,q.S)}if(k>KF6+8)q.dead=true};
 // Glut am Boden: Zunders Kohlen, Zornaks Feuerspur. Tut nur Gegnern weh
 const brand=(o,x,y,r,la,d,S6)=>stelle(o,'brand',x,y,r,{la,d,S:S6||null});
 UPD.a_brand=(q,o,k)=>{if(k%30===12)alle(q,q.r,m=>{if(fest(m))return;const O={kb:0,st:0,dt:true,sx:q.x,sy:q.y,col:'#ff9a40'};if(q.S)AU.hau(o,q,m,q.d,O);else tr(o,m,q.d,Object.assign({ur:'s1'},O))});if(k>q.la)q.dead=true};

 // ======================================================== DREIERFOLGE (Finstra, Zornak): welcher Schlag dran ist, steht schon beim Ausholen fest
 const FOLGE=ci=>ci===21||ci===22;
 const dran=p=>Wv.frame-(p.s6F??-999)>150?1:(p.s6|0)%3+1;let BEI=null;
 {const s0=startWAtk;startWAtk=function(p,k){const c=p&&p.aid,v=BEI;let r;BEI=p;try{r=s0.apply(this,arguments)}finally{BEI=v}if(k==='light'&&an()&&p&&p.isHero&&FOLGE(p.ci)&&p.aid!==c){p.s6=dran(p);p.s6F=Wv.frame}return r}}
 // Zornaks Feueratem reicht viel weiter als Klaue und Schwanz: Zielhilfe, Zielanzeige und Bots rechnen beim dritten Schlag mit der Weite des Feuers
 {const F0=AH.form,C=new Map();AH.form=function(p,k){const F=F0(p,k);if(k!=='light'||!p||p.ci!==22||!an()||!F.feuer)return F;if((p.act==='light'&&BEI!==p?p.s6|0:dran(p))!==3)return F;let g=C.get(F);if(!g)C.set(F,g=Object.assign({},F,{f:'linie',r:F.feuer,b:17,v:4.6}));return g};AH.reich=(p,k)=>{const F=AH.form(p,k);return F.r||F.k}}
 {const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&Wv.P.some(p=>p&&FOLGE(p.ci)))o.s6=Wv.P.map(p=>p&&p.s6|0);return s0.apply(this,arguments)};
  const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(d&&d.s6&&Wv&&Wv.P)Wv.P.forEach((p,i)=>{if(p){const n=d.s6[i]|0;if(n!==p.s6)p.s6F=Wv.frame;p.s6=n}})}}

 // ======================================================== 21 FINSTRA: ein Stern, zwei Sterne, dann eine schwarze Sonne, die platzt
 A[21]=(p,F,w)=>{const n=p.s6||1,o1={mul:konter(p)};if(n===3){const q=schuss(p,'ssonne',p.aim,F.r,F.v*.72,13,0,{d:w.d*1.2,o1:{}});q.mul=o1.mul;ton(p,'n6_ssonne',2);return}
  if(n===2){for(const s of[-1,1]){const q=schuss(p,'stern',p.aim,F.r,F.v,F.b,w.d*.58,{o1});q.x-=sin(p.aim)*s*9;q.y+=cos(p.aim)*s*9/YS}}else schuss(p,'stern',p.aim,F.r,F.v,F.b,w.d,{o1});ton(p,'n6_stern')};
 UPD.a_stern=(q,o)=>{AA.flieg(q,o,'#ffb040')};
 UPD.a_ssonne=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;let p1=k>=q.n;for(const m of Wv.M)if(!p1&&lebt(m)&&dist(q,m)<q.r+MT[m.t].r&&!zu(q,m))p1=true;if(!p1)return;
  const n=alle(q,38,m=>{if(!zu(q,m))tr(o,m,q.d,{kb:3,st:4,sx:q.x,sy:q.y,mul:q.mul})});if(n&&q.aid===o.aid)o.hitC=true;wumm(q,38,'#ffb040',4);eis(q.x,q.y,24);q.dead=true};
 // Schwarze Sonne: erster Druck setzt sie (zieht Gegner an), zweiter Druck zuendet. Von selbst verglueht sie nur
 const SV=16;
 S[21]=(p,F)=>{const t=eigen(p,'a_sonne');if(t){if(t.age>SV)t.los=1;ruhe(p,.75);return}const z=punkt(p);stelle(p,'sonne',z.x,z.y,F.k,{d:F.d,la:F.la});p.cd=Math.min(p.cd||0,24);ton(z,'n6_sonne',2)};
 UPD.a_sonne=(q,o,k)=>{const knall=(d,R)=>{alle(q,R,m=>{if(!zu(q,m))tr(o,m,d,{kb:6,st:4,ur:'s1',sx:q.x,sy:q.y})});wumm(q,R,'#ffb040',7);eis(q.x,q.y,R*.6)};
  if(q.col===2){if(k===26)knall(q.d*.5,q.r);if(k>34)q.dead=true;return}
  if(o.down||k>q.la){aus(q,'#6a3a8a',18);if(!o.down)ruhe(o,.6);return}if(k<SV)return;
  if(q.los){knall(q.d,q.r);if(evo(o,1)){q.col=2;q.age=0}else q.dead=true;return}
  for(const m of Wv.M)if(lebt(m)&&dist(q,m)<q.r+4&&!zu(q,m)&&!drin(m))zieh(m,q.x,q.y,1.15,12)};
 // Finsternis: ein Lichtstrahl wandert einmal im Kreis. Hinter Mauern ist man sicher
 const ultiF=p=>{const F=W(21).u;stelle(p,'finster',p.x,p.y,F.k,{S:p.uS||(p.uS=[]),a0:p.aim-.5,col:r2(p.aim-.5)});ton(p,'n6_finster',6)};
 UPD.a_finster=(q,o,k)=>{const F=W(21).u;if(k>F.vor+F.T+20){q.dead=true;return}if(k<F.vor||k>F.vor+F.T)return;const a=q.a0+TAU*(k-F.vor)/F.T;q.col=r2(a);
  for(const m of Wv.M){if(!lebt(m)||fest(m)||q.hs.includes(m)||dist(q,m)>q.r+MT[m.t].r||Math.abs(dreh(winkel(q,m),a))>F.w+8/Math.max(20,dist(q,m))||zu(q,m))continue;q.hs.push(m);if(AU.hau(o,q,m,F.d,{kb:2,st:4,sx:q.x,sy:q.y,col:'#ffe080'})&&m.isHero)m.langs=Math.max(m.langs|0,90)}};

 // ======================================================== 22 ZORNAK: Klaue, Schwanz rundum, Feueratem
 A[22]=(p,F,w)=>{const n=p.s6||1;if(n===1){hieb(p,F,w.d*.9,{kb:2.2,st:3},'#ff8a60');return}
  if(n===2){hieb(p,{r:F.r*.95,w:PI},w.d*.85,{kb:5,st:4},'#ffb080');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:F.r*.95,c:'#ffb080'});ton(p,'n6_kralle',2);return}
  schuss(p,'odem',p.aim,F.feuer,4.6,17,w.d*1.25,{durch:1,o1:{mul:konter(p),kb:2,st:3}});ton(p,'n6_odem',3)};
 UPD.a_odem=(q,o)=>{AA.flieg(q,o,'#ff8030')};
 // Aufschwingen: er fliegt frei ueber Mauern (nichts trifft ihn), der zweite Druck laesst ihn herabstossen. Die Uhr des Spezials laeuft erst nach der Landung
 const HOCH=46;
 S[22]=(p,F)=>{Object.assign(p,{luft:true,lu:{fl6:1,t:0,T:F.la,h:HOCH,x:p.x,y:p.y,zb:Wv.v3?H3.hz(p):0,F},dash:0,rush:null,stu:null,mv:null,act:'dash',at:0,dashD:1,kvx:0,kvy:0,stun:0,lh:0,buf:null,cd:0});stelle(p,'schwinge',p.x,p.y,F.k,{la:F.la});ev({k:'dust',x:r1(p.x),y:r1(p.y),d:1});ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-1});ton(p,'n6_schwinge',2)};
 UPD.a_schwinge=(q,o,k)=>{q.x=o.x;q.y=o.y;if(!o.luft||o.down||k>q.la+30)q.dead=true};
 function fliegt(p,inp){const l=p.lu,F=l.F,t=++l.t;for(const k of['flash','inv','dcd','kt','shield'])if(p[k]>0)p[k]--;p.cd=0;p.amo=Math.min(STEUER.N,(p.amo??STEUER.N)+STEUER.nachladen(p));p.act='dash';p.at++;p.stun=0;p.kvx=p.kvy=0;
  let x=inp&&inp.ax||0,y=inp&&inp.ay||0,los=!!(inp&&(inp.special||inp.light||inp.heavy));
  if(p.bot){let b=null,bd=1e9;for(const m of Wv.en&&Wv.en[p.slot]||[])if(lebt(m)&&!fest(m)&&sieht(p,m)){const d=dist(p,m);if(d<bd){bd=d;b=m}}if(b){const a=winkel(p,b);x=cos(a);y=sin(a);los=bd<20}}
  const L=Math.hypot(x,y);if(L>.2){const v=F.v/Math.max(1,L);p.x=clamp(p.x+x*v,ARENA.x0+4,ARENA.x1-4);p.y=clamp(p.y+y*v/YS,ARENA.y0+4,ARENA.y1-4);p.la=p.aim=Math.atan2(y,x);if(Math.abs(x)>.15)p.f=x>0?1:-1}
  p.lh=l.h*Math.min(1,t/12);if(Wv.v3){l.zb+=(K3D.hAt(p.x,p.y)-l.zb)*.2;p.z=l.zb+p.lh}p.lx=p.x;p.ly=p.y;p.buf=null;
  if(!(los&&t>14)&&t<l.T)return;
  sprung(p,p.x,p.y,10,0,q=>{q.buf=null;alle(q,F.k,m=>{if(!zu(q,m))tr(q,m,F.d*(los?1:.6),{ur:'s1',kb:5,st:4,sx:q.x,sy:q.y})});wumm(q,F.k,'#ff8a40',7);eis(q.x,q.y,F.k*.7);if(evo(q,1))for(const i of[0,1,2])brand(q,q.x+cos(i*2.1)*20,q.y+sin(i*2.1)*16,24,130,8);ruhe(q,1)})}
 // Drachenflug: sein Schatten zieht ueber die Arena, auch ueber Mauern. Wer darunter steht, verbrennt, und das Feuer bleibt liegen
 const ultiD=p=>{const F=W(22).u,a=p.aim;stelle(p,'dflug',p.x-cos(a)*70,p.y-sin(a)*70/YS,F.b,{vx:cos(a)*F.v,vy:sin(a)*F.v/YS,n:Math.round((F.r+70)/F.v),S:p.uS||(p.uS=[])});ton(p,'n6_drache',7)};
 UPD.a_dflug=(q,o,k)=>{const F=W(22).u;if(k<14)return;if(k>14+q.n){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const s=arSz();if(q.x<14||q.y<14||q.x>s.w-14||q.y>s.h-14)return;
  alle(q,q.r,m=>{if(q.hs.includes(m)||fest(m))return;q.hs.push(m);AU.hau(o,q,m,F.d,{kb:3,st:4,sx:q.x-q.vx*4,sy:q.y-q.vy*4,col:'#ffa050'})});if(k%6===0){brand(o,q.x,q.y,27,F.la,F.gl,q.S);if(k%12===0)ton(q,'n6_brand',3)}};

 // ======================================================== ULTIMATES (R = Reichweite, in der Bots sie einsetzen)
 AU.U[17]={n:'TOTENGLOCKE',R:85,f:p=>{stelle(p,'totengl',p.x,p.y,W(17).u.k,{S:p.uS||(p.uS=[])})}};
 AU.U[18]={n:'SPIEGELSAAL',R:190,f:p=>{for(let i=0;i<3;i++)stelle(p,'bild',p.x,p.y,10,{col:i,la:W(18).u.la});ton(p,'n6_saal',4)}};
 AU.U[19]={n:'RATTENFLUT',R:170,weg:1,f:ultiR};AU.U[20]={n:'KOHLEREGEN',R:160,f:ultiZ};AU.U[21]={n:'FINSTERNIS',R:170,weg:1,f:ultiF};AU.U[22]={n:'DRACHENFLUG',R:210,f:ultiD};

 // ======================================================== ZUSTAENDE
 {const e0=arEnemies;arEnemies=function(){e0();if(an())spiegeln(Wv)}}
 // Unter der Glocke trifft niemanden etwas. Als Rudel kommt nur die Haelfte an. Zunder heizt sich auf
 {const h0=hitArena;hitArena=function(p,m,b,o){if(!an()||!m||!m.isHero&&!(p&&p.ci===20))return h0.apply(this,arguments);if(m.isHero&&drin(m))return 0;const n=h0.call(this,p,m,m.rudel>0?b*.5:b,o);
   if(n>0){if(p&&p.isHero&&p.ci===20&&!(o&&o.dt))heiz(p,1,14);if(m.isHero&&m.ci===20&&!(o&&o.dt)&&!m.down)heiz(m,1,30)}return n}}
 function takt(p){if(p.rudel>0)p.rudel--;if(p.ci!==20)return;if(p.hz>0){if(Wv.frame-(p.hzF|0)>HAB){p.hz--;p.hzF=Wv.frame}if(!eigen(p,'a_glut'))stelle(p,'glut',p.x,p.y,16,{col:p.hz})}}
 function lauf(p,inp,f){if(!an()||p.down||p.gone)return f(p,inp);if(p.luft&&p.lu&&p.lu.fl6)return fliegt(p,inp);takt(p);if(!(p.rudel>0))return f(p,inp);
  if(inp&&(inp.light||inp.heavy)&&W(19).s.la-p.rudel>10)p.rudel=0;const st=p.st,a=st.spd,q=W(19).s.v,b=st.spd=a*q;try{return f(p,inp)}finally{st.spd=st.spd===b?a:st.spd/q}}
 {const h0=H3.hero;H3.hero=function(p,inp){return lauf(p,inp,h0)};const w0=updWP;updWP=function(p,inp){if(an()&&Wv.v3)return w0(p,inp);return lauf(p,inp,w0)}}
 {const k0=arKO;arKO=function(v,k){if(v){v.rudel=v.hz=v.s6=0;v.glk=null;v.glkF=-9}k0(v,k)}}
 // Belfried und Zornak: nichts bringt sie ins Taumeln, solange sie angreifen
 {const t0=taumel;taumel=function(m,n){return an()&&m&&(m.ci===17||m.ci===22)&&isAtk(m)?false:t0(m,n)}}

 // ======================================================== BOTS: worauf das Spezial (null = jetzt nicht), wovor sie ausweichen
 TB.SPEZ[17]=(p,m,bd,F)=>{for(const f of Wv.P)if(f&&lebt(f)&&(f===p||arFriend(p,f))&&f.hp<f.maxhp*.25&&dist(p,f)<F.r)return{x:f.x,y:f.y,fest:1};return bd<F.r+12?m:null};
 TB.SPEZ[18]=(p,m,bd)=>bd<190&&bd>40&&!eigen(p,'a_spiegel')?{x:p.x+(m.x-p.x)*Math.min(.4,60/bd),y:p.y+(m.y-p.y)*Math.min(.4,60/bd),fest:1}:null;
 TB.SPEZ[19]=(p,m,bd)=>p.hp<p.maxhp*.35&&bd<110||bd>45&&bd<150?m:null;
 TB.SPEZ[20]=(p,m,bd,F)=>bd<F.k*.85?m:null;
 TB.SPEZ[21]=(p,m,bd,F)=>{const t=eigen(p,'a_sonne');if(t)return t.age>34&&dist(t,m)<F.k*.8?m:null;return bd<F.r+15?m:null};
 TB.SPEZ[22]=(p,m,bd)=>bd>45&&bd<190?m:null;
 for(const t of['a_scherbe','a_flut'])TB.FLIEGT.add(t);Object.assign(TB.KREIS,{a_glocke:GF,a_kohle:KF6});

 // ======================================================== TEXTE (hoechstens 78 Zeichen)
 [['Ein Schlag mit Klangring. Kurz danach trifft sein Echo dort noch einmal.','Eine Riesenglocke faellt: Gegner sitzen fest, Freunde sind geschuetzt.','Die Glocke laeutet dreimal, jedes Mal weiter. Der dritte Ring betaeubt.'],
  ['Die Scherbe prallt zweimal von Waenden ab und wird jedes Mal staerker.','Ein Spiegel macht aus einer Scherbe drei und wirft Schuesse zurueck.','Drei Spiegelbilder stehen um dich herum und werfen jede Scherbe mit.'],
  ['Eine Ratte laeuft um Ecken und sucht den Gegner. Aufgeladen sind es drei.','Du zerfaellst in ein Rudel, rennst durch Gegner hindurch und beisst sie.','Eine breite Welle aus Ratten reisst alle mit und beisst am Ende zu.'],
  ['Ein Flammenstoss. Treffer heizen dich auf: laenger, bei voller Hitze blau.','Du saugst alle heran, dann pustest du sie mit Feuer weit weg.','Zehn Kohlen fallen vom Himmel. Ihre Glut brennt nur deine Gegner.'],
  ['Ein Stern, zwei Sterne, dann eine schwarze Sonne, die platzt.','Setzt eine Sonne, die Gegner anzieht. Nochmal druecken: sie platzt.','Es wird dunkel. Ein Lichtstrahl wandert im Kreis. Mauern schuetzen.'],
  ['Klaue, dann Schwanz rundum, dann ein langer Feueratem.','Du fliegst ueber Mauern. Nochmal druecken: du stoesst herab.','Dein Schatten zieht ueber die Arena und laesst einen Feuerstreifen liegen.']].forEach((t,i)=>AH.TEXT[17+i]=t);
 Object.assign(AH.PTEXT,{17:'Jeder Schlag hallt nach. Nichts bringt dich dabei ins Taumeln.',18:'Deine Scherben prallen von Waenden ab.',19:'Deine Ratten finden den Weg um Ecken.',20:'Jeder Treffer heizt dich auf.',21:'Jeder dritte Angriff ist eine schwarze Sonne.',22:'Nichts bringt dich ins Taumeln, solange du gerade angreifst.'});

 // ======================================================== FIGUR: bis zur Wahl des Looks die des verwandten Helden
 if(typeof H3D!=='undefined'&&H3D&&H3D.NEU)for(let ci=17;ci<CHARS.length;ci++)if(!H3D.NEU[ci]&&H3D.NEU[CHARS[ci].basis])H3D.NEU[ci]=H3D.NEU[CHARS[ci].basis];

 // ======================================================== ZEICHNEN: einfache Bilder, in 3D als Tafel. Die echten Effekte kommen mit den Figuren
 const kr=(r,f,s,a,w)=>({B:q=>(typeof r==='function'?r(q,q.age):q.r)+4,H:0,b:(q,k)=>oval(q.x,q.y,typeof r==='function'?r(q,k):q.r,f,s,typeof a==='function'?clamp(a(q,k),0,1):a,w||2)});
 const kugel=(r,c,hell,glanz)=>({B:0,H:[r+14,r+14,r+28,8],h:q=>{hdGlow(q.x,q.y-18,r*2.4,glanz,.6,1);circ(ctx,q.x,q.y-18,r+1.4,OUT);circ(ctx,q.x,q.y-18,r,c);circ(ctx,q.x,q.y-18,r*.5,hell)}});
 const keil=(q,R,a,w,f,c1,c2)=>{ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,1/YS);ctx.globalAlpha=clamp(f,0,1)*.5;ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,a-w,a+w);ctx.closePath();ctx.fill();ctx.globalAlpha=clamp(f,0,1);ctx.strokeStyle=c2;ctx.lineWidth=2;ctx.stroke();ctx.restore()};
 const glocke=(x,y,s,a)=>{ctx.save();ctx.globalAlpha=a;for(const[g,c]of[[1.6,OUT],[0,'#b8883a']])poly(ctx,[{x:x-22*s-g,y:y+g},{x:x-15*s-g,y:y-26*s},{x:x-7*s,y:y-40*s-g},{x:x+7*s,y:y-40*s-g},{x:x+15*s+g,y:y-26*s},{x:x+22*s+g,y:y+g}],c);rc(ctx,x,y-6*s,40*s,4*s,'#e8c070');ctx.restore()};
 BILD.a_echo={B:q=>q.r+4,H:0,b:(q,k)=>{const T=W(17).a.nach,w=W(17).a.w;if(k<T)keil(q,q.r*k/T,q.col,w,.3,'#c89a48','#ffe8b0');else keil(q,q.r,q.col,w,1-(k-T)/14,'#ffd890','#ffffff')}};
 BILD.a_glocke={B:q=>q.r+4,H:q=>[q.r+14,q.r+14,150,8],b:(q,k)=>{if(k<GF)warn(q.x,q.y,q.r,k/GF,q);else oval(q.x,q.y,q.r,'#3a2a14','#ffd890',.5,2)},h:(q,k)=>glocke(q.x,q.y-(k<GF?(1-k/GF)**2*100:0),q.r/24,k<GF?.95:.72)};
 BILD.a_totengl=kr((q,k)=>{let r=0;for(const[t,f]of TG)if(k>=t)r=q.r*f*Math.min(1,(k-t+4)/10);return r},'#c89a48','#ffe8b0',(q,k)=>{let a=0;for(const[t]of TG)if(k>=t)a=.8*(1-(k-t)/24);return a},4);BILD.a_totengl.B=q=>q.r+5;
 BILD.a_scherbe={B:0,H:[18,18,34,6],h:q=>{hdGlow(q.x,q.y-18,12+q.col*4,'190,225,255',.5+.15*q.col,1);drehe(q,18,c=>{const s=1+q.col*.25;poly(c,[{x:13*s,y:0},{x:-3*s,y:-6*s},{x:-10*s,y:1},{x:-2*s,y:5*s}],OUT);poly(c,[{x:11*s,y:0},{x:-3*s,y:-4.4*s},{x:-8*s,y:1},{x:-2*s,y:3.6*s}],['#c8e0f4','#e4f2ff','#ffffff'][q.col]||'#c8e0f4')})}};
 BILD.a_spiegel={B:q=>q.r+4,H:q=>[q.r+6,q.r+6,56,14],b:q=>oval(q.x,q.y,q.r*.7,'#8ab0d8',null,.2),h:(q,k)=>{const a=q.col,u=-sin(a)*q.r,v=cos(a)*q.r/YS,h=44*Math.min(1,k/8),f=clamp((q.la||360)-k,0,20)/20;ctx.save();ctx.globalAlpha=.85*Math.max(.2,f);for(const[g,c]of[[2,OUT],[0,feind(q)?'#e8a8b0':'#cfe6fa']])poly(ctx,[{x:q.x-u-g,y:q.y-v+g},{x:q.x-u-g,y:q.y-v-h-g},{x:q.x+u+g,y:q.y+v-h-g},{x:q.x+u+g,y:q.y+v+g}],c);ctx.restore()}};
 BILD.a_bild={B:14,H:[16,16,62,6],b:q=>oval(q.x,q.y,12,'#8ab0d8','#ffffff',.35,1),h:q=>{ctx.save();ctx.globalAlpha=.5;poly(ctx,[{x:q.x-9,y:q.y},{x:q.x-6,y:q.y-34},{x:q.x+6,y:q.y-34},{x:q.x+9,y:q.y}],'#cfe6fa');circ(ctx,q.x,q.y-41,7,'#e8f4ff');ctx.restore()}};
 const ratte=(x,y,vx,t)=>{const s=vx<0?-1:1,b=Math.sin(t*.9)*1.2;circ(ctx,x,y-5+b,6.4,OUT);circ(ctx,x,y-5+b,5,'#5c5048');circ(ctx,x+s*6,y-6+b,3.6,'#6e6058');circ(ctx,x+s*7.4,y-7+b,1,'#ff5040');sline(ctx,1.4,'#c89a90',x-s*5,y-4,x-s*13,y-6-b)};
 BILD.a_ratte={B:0,H:[16,16,18,6],h:(q,k)=>ratte(q.x,q.y,q.vx,k)};
 BILD.a_rudel={B:q=>q.r+4,H:[26,26,24,10],b:q=>oval(q.x,q.y,q.r,'#2a221c',feind(q)?'#ff4050':'#c8a850',.4,1.5),h:(q,k)=>{for(let i=0;i<6;i++){const a=i*1.05+k*.12;ratte(q.x+cos(a)*13,q.y+sin(a)*8,cos(a+1.6),k+i*3)}}};
 BILD.a_flut={B:18,H:[24,24,30,8],b:q=>oval(q.x,q.y,17,'#2a221c',null,.45),h:(q,k)=>{for(let i=0;i<4;i++)ratte(q.x+((i*7+q.col*3)%15)-7,q.y-i*3,q.vx,k+i*4)}};
 BILD.a_flamme={B:q=>q.r+5,H:0,b:(q,k)=>{const b=q.col>5,a=b?q.col-10:q.col;keil(q,q.r*Math.min(1,(k+2)/6),a,W(20).a.w,1-k/14,b?'#4a90ff':'#ff7a20',b?'#d8f0ff':'#ffe080')}};
 BILD.a_glut=kr(q=>10+q.col*2,'#ff7a20','#ffd060',.25,1);BILD.a_glut.B=()=>26;
 BILD.a_sog=kr((q,k)=>{const T=W(20).s.zug;return k<T?q.r*(1-(k%12)/12):q.r*.72*Math.min(1,(k-T)/6)},'#ff9a40','#ffe0a0',(q,k)=>k<W(20).s.zug?.35:1-(k-W(20).s.zug)/14,3);
 BILD.a_kregen=kr(q=>q.r,'#401808','#ff8030',.22,1.5);
 BILD.a_kohle={B:q=>q.r+4,H:[16,16,130,6],b:(q,k)=>{if(k<KF6)warn(q.x,q.y,q.r,k/KF6,q)},h:(q,k)=>{if(k>=KF6)return;const y=q.y-8-(1-k/KF6)*112;hdGlow(q.x,y,16,'255,130,40',.7,1);circ(ctx,q.x,y,7.4,OUT);circ(ctx,q.x,y,6,'#4a2a20');circ(ctx,q.x-1,y+1,3.4,'#ff9a40')}};
 BILD.a_brand={B:q=>q.r+3,H:[24,24,26,6],b:(q,k)=>{const f=Math.min(1,k/8,Math.max(0,(170-k)/20));oval(q.x,q.y,q.r,'#5a1c08',feind(q)?'#ff5030':'#ff9a40',.5*f,1.5)},h:(q,k)=>{for(let i=0;i<4;i++){const u=(k*.03+i/4)%1,x=q.x+cos(i*1.7)*q.r*.55,y=q.y+sin(i*1.7)*q.r*.3-u*14;ctx.save();ctx.globalAlpha=(1-u)*.8;circ(ctx,x,y,3.4-u*2,i%2?'#ffc040':'#ff7020');ctx.restore()}}};
 BILD.a_stern=kugel(5,'#2a1238','#ffb040','255,170,60');BILD.a_ssonne=kugel(12,'#120818','#ff9a30','255,150,50');
 BILD.a_sonne={B:q=>q.r+4,H:[34,34,74,8],b:(q,k)=>{oval(q.x,q.y,q.r,'#160a20',feind(q)?'#ff4050':'#ffb040',.4,2);const u=1-(k%30)/30;oval(q.x,q.y,q.r*u,null,'#c080ff',.4,1.5)},h:(q,k)=>{const r=Math.min(1,k/SV)*(15+Math.sin(k*.2));hdGlow(q.x,q.y-36,r*2.2,'255,150,50',.7,1);circ(ctx,q.x,q.y-36,r+2,'#ffb040');circ(ctx,q.x,q.y-36,r,'#0c0612')}};
 BILD.a_finster={B:q=>q.r+4,H:0,b:(q,k)=>{const F=W(21).u;oval(q.x,q.y,q.r,'#06020c','#6a3a8a',.42*Math.min(1,k/F.vor,(F.vor+F.T+20-k)/20),1.5);if(k>=F.vor&&k<=F.vor+F.T)keil(q,q.r,q.col,F.w,1,'#ffe080','#fff4c0')}};
 BILD.a_odem={B:0,H:[34,34,44,8],h:(q,k)=>{for(let i=0;i<5;i++){const x=q.x-q.vx*i*1.6,y=q.y-18-q.vy*i*1.6+Math.sin(k+i*2)*3;ctx.save();ctx.globalAlpha=.9-i*.16;circ(ctx,x,y,13-i*1.6,i%2?'#ff7020':'#ffb040');ctx.restore()}}};
 BILD.a_schwinge={B:q=>q.r+4,H:0,b:q=>warn(q.x,q.y,q.r,.4,q)};
 BILD.a_dflug={B:q=>q.r*1.6,H:0,b:(q,k)=>{const a=Math.atan2(q.vy*YS,q.vx);ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,1/YS);ctx.rotate(a);ctx.globalAlpha=k<14?.2:.6;ctx.fillStyle='#1a0404';const r=q.r;ctx.beginPath();ctx.moveTo(r*1.2,0);ctx.lineTo(r*.3,r*.24);ctx.lineTo(r*.1,r*1.5);ctx.lineTo(-r*.4,r*.5);ctx.lineTo(-r*1.3,0);ctx.lineTo(-r*.4,-r*.5);ctx.lineTo(r*.1,-r*1.5);ctx.lineTo(r*.3,-r*.24);ctx.closePath();ctx.fill();ctx.restore()}};
 return{W6,E6,glut,drin,gefangen,GF,SV,KF6,HM,TG}})();
