// Fallen Thrones - SURVIVAL, Welt TOTENWALD: EFFEKTE IN 3D fuer die zehn Monster. Nur Bild, nie Spielregel
// =====================================================================================
// PROJ.a_tw...: Geschosse und Flaechen aus survival_totenwald.js (Netz, Giftflasche, Spore, Pfeil, Kopf, Wurzeln, Fluch, Heilkreis ...).
// SPUR[art]: haengt an der gezeichneten Figur (H3D.ally) und liest nur act, at und ma. Das steht im Schnappschuss, darum sehen Gaeste dasselbe. Einmal je Spielschritt.
// Alles in wenigen festen Netzen (FX3.W.modell), keine echten Lichter. Ohne FX3 bleiben die flachen Bilder aus survival_totenwald.js.
// =====================================================================================
// ---------------------------------------------------------- EINTRAEGE, die erst nach dem Laden der anderen Dateien gehen: Lexikon (Saetze, Boden) und die Liste im GEGENEINANDER
(()=>{if(typeof TWALD==='undefined'||!TWALD)return;
 if(typeof SLEX!=='undefined'&&SLEX){Object.assign(SLEX.SATZ,{twzombie:'Will dich festhalten. Schlag viele auf einmal!',twspinne:'Spuckt Netze und springt. Raus aus dem Netz!',twirrlicht:'Leuchtet auf und blitzt. Geh kurz weg!',twhexe:'Wirft Gift und verflucht den Boden. Schnell hin!',twwolf:'Springt auf der roten Linie. Geh zur Seite!',
   twheiler:'Heilt die anderen Monster. Besieg ihn zuerst!',twschuetze:'Die Linie zeigt, wohin der Pfeil fliegt. Weg da!',twgraeber:'Graebt sich zu dir. Danach ist er ausser Atem!',twwaechter:'Seine Wurzeln halten dich fest. Geh von der Linie!',twkopflos:'Stuermt und wirft seinen Kopf. Der kommt zurueck!'});
  SLEX.BODEN[3]={p:['#4e5a52','#465048','#5a665a'],f:'#1a2420',r:'#a8ec5a',n:'#121c1c',h:'#2c2446'}}
 const D=typeof SDUELL!=='undefined'?SDUELL:null;if(D&&D.SORTEN){const b=MON.W.spinnkoenigin?'spinnkoenigin':'titan';D.SORTEN[2]=D.SORTEN[2]||D.SORTEN[0];   // Platz 2 ist leer, aber die Liste darf kein Loch haben
  D.SORTEN[3]=[{a:'twzombie',z:3,p:4,ab:1,n:'ZOMBIES'},{a:'twirrlicht',z:2,p:5,ab:1,n:'IRRLICHTER'},{a:'twspinne',z:1,p:7,ab:1,n:'SPINNE'},{a:'twschuetze',z:1,p:8,ab:3,n:'SCHUETZE'},{a:'twgraeber',z:1,p:14,ab:4,n:'GRAEBER'},{a:'twwolf',z:1,p:16,ab:5,n:'WERWOLF'},{a:'twwolf',z:1,p:32,ab:5,st:1,n:'ELITE'},{a:'twwaechter',z:1,p:60,ab:5,st:2,n:'MINI-BOSS'},{a:b,z:1,p:120,ab:6,st:3,n:'BOSS'}]}
})();
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.W||typeof H3N==='undefined'||!H3N||typeof TWALD==='undefined'||!TWALD)return;
 const{modell,bt,ball,spane,brocken,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG}=FX3,H=H3N.W,LA=TWALD.LA,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm,W='#ffffff';
 const GIFT=['#e4ff9a','#a8ec3e','#5fae24'],LILA=['#f0dcff','#b98aff','#7a48d8'],GEIST=['#ffe6f4','#ff8ad0','#d83a90'],NEBEL=['#8d92a8','#6c7088'],ERDE='#5c4636',SEIDE='#f2eeff',ROT=['#ffc0c0','#ff6a7a','#c8304a'],zf=n=>{const u=sin(n*127.1)*43758.5;return u-Math.floor(u)};
 // ---------------------------------------------------------- KLEINE DINGE
 const tropfen=modell(()=>{H.GL=2;H.kug(0,0,0,1.7,1.7,1.7,W,{n:6,m:4})},110,{rand:.36,schatten:false}),
  flamme=modell(()=>{H.GL=2;H.dreh([[-.6,.2],[.6,1.4],[2,1.6],[4,1],[6,.42],[8,.03]],{c:W,n:6,sh:[1,.86]})},90,{rand:.24,schatten:false}),
  // Seidenknaeuel mit losen Faeden
  knaeuel=modell(()=>{H.GL=0;H.kug(0,0,0,3.6,3.3,3.6,SEIDE,{n:8,m:5});for(let i=0;i<6;i++){const a=i*TAU/6;H.rohr([[cos(a)*2.6,sin(a*2)*1.6,sin(a)*2.6],[cos(a+.5)*5.4,sin(a*2)*2.6,sin(a+.5)*5.4]],[.7,.12],SEIDE,3)}},8,{rand:.5}),
  // Pflock aus Seide mit einem Faden zur Mitte (-x), steht an den Enden der Speichen. Das Netz selbst malt BILD.a_twweb am Boden
  pflock=modell(()=>{H.GL=2;H.dreh([[-.6,1.5],[1.6,.9],[4.6,.1]],{c:'#e9e2fb',n:5,sh:[.72,1.05]});H.rohr([[0,3.8,0],[-3.4,2,0],[-9,.4,0]],[.34,.3,.2],'#f6f2ff',3)},72,{rand:.22,schatten:false}),
  // Bauchige Giftflasche mit Korken
  flasche=modell(()=>{H.GL=2;H.dreh([[-4.4,.4],[-3.6,3],[-.8,4],[1.6,2.8],[2.8,1.3]],{c:'#9cf03c',n:8,sh:[.8,1.15]});H.GL=0;H.dreh([[2.7,1.5],[5,1.3]],{c:'#c8d8c0',n:7});H.dreh([[5,1.1],[6.8,1.2],[6.9,.1]],{c:'#a87848',n:6})},8,{rand:.55}),
  spore=modell(()=>{H.GL=2;H.kug(0,0,0,3.4,3.4,3.4,'#ff86c4',{n:8,m:6});H.GL=0;for(let i=0;i<8;i++){const a=i*2.4,y=-.8+i*.23,r=Math.sqrt(Math.max(0,1-y*y));H.kug(cos(a)*r*3.4,y*3.4,sin(a)*r*3.4,1,1,1,'#e87aa8',{n:5,m:3})}},14,{rand:.5,schatten:false}),
  // Knochenpfeil, Spitze nach +x
  pfeil=modell(()=>{H.GL=0;H.rohr([[-11,0,0],[8,0,0]],[.7,.7],'#efe6cf',5);for(const s of[1,-1]){H.rohr([[-11,s*.4,0],[-13.4,s*2.6,0]],[.8,.1],'#5c4a8c',3);H.rohr([[-11,0,s*.4],[-13.4,0,s*2.6]],[.8,.1],'#5c4a8c',3)}H.GL=2;H.rohr([[7,0,0],[9.4,0,0],[15,0,0]],[1.2,2.3,.05],'#c89aff',4)},16,{rand:.42,schatten:false}),
  // Kopf des Ritters: Helm mit Hoernern, glimmende Augen
  kopf=modell(()=>{H.GL=0;H.kug(0,0,0,5,5.4,4.8,'#969cc4',{n:9,m:6});H.kug(2.7,-.9,0,2.9,3.2,3.2,'#e8e2d4',{n:8,m:5});for(const s of[1,-1])H.rohr([[0,2.6,s*4],[-.6,5,s*7.4],[.6,9.6,s*8]],[1.6,1.2,.1],'#d4d8e6',5);H.dreh([[4.6,1.2],[8.4,.9],[10.4,.1]],{c:'#e8b23a',n:5});H.GL=2;for(const s of[1,-1])H.kug(5.2,.2,s*1.5,1.2,1.4,1.2,'#e0a4ff',{n:5,m:4})},6,{rand:.55}),
  // Wurzel: bricht schraeg aus dem Boden, gekruemmte Spitze
  wurzel=modell(()=>{H.GL=0;H.rohr([[-1,-5,0],[.4,3,0],[-.6,10,.6],[3.4,16,0],[8.6,17.6,-.4]],[3.4,2.9,2.1,1.2,.1],'#7a5a3e',6);H.rohr([[0,7,.4],[-3.6,10.6,1.6],[-4.2,14,1]],[1.2,.8,.08],'#6a4c34',4);H.GL=2;H.rohr([[1.6,-1,1.8],[2,5,1.6],[1.2,10.4,1.6]],[.3,.6,.15],'#a4e848',3)},44,{rand:.55}),
  scholle=modell(()=>{H.GL=0;H.dreh([[-2,2.8],[.8,3],[3.4,1.8],[4.6,.3]],{c:'#6b503c',n:5,sh:[.72,1.1]})},60,{rand:.4}),
  blatt=modell(()=>{H.GL=0;H.kug(0,0,0,2.6,.35,1.3,W,{n:5,m:3})},50,{rand:.3,schatten:false}),
  kreuz=modell(()=>{H.GL=2;H.kug(0,0,0,2.6,.9,.9,W,{n:6,m:4,e:.3});H.kug(0,0,0,.9,2.6,.9,W,{n:6,m:4,e:.3})},26,{rand:.36,schatten:false}),
  bein=modell(()=>{H.GL=0;H.rohr([[-3,0,0],[3,0,0]],[.8,.8],'#efe6cf',5);for(const s of[1,-1])for(const z of[.8,-.8])H.kug(3*s,0,z,1.1,1.1,1.1,'#efe6cf',{n:5,m:3})},36,{rand:.4});
 // ---------------------------------------------------------- HILFEN
 const nach=()=>typeof SRUHE!=='undefined'?SRUHE.nach():1,je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},flug=(b,u)=>{b.s=b.s0*(1-u)};
 const lodern=(x,y,z,s,c,o)=>flamme.lass(x,y,z,Object.assign({l:rn(12,20),vy:rn(.5,1.1),c,s,s0:s,a:rn(0,TAU),n:rn(-.25,.25),je(b,u){const w=b.s0*(1-u*u);b.s=[w*(1-.4*u),w*(1+.5*u),w*(1-.4*u)]}},o));
 const spritz=(x,y,z,n,v,F,h=1)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU),w=v*rn(.4,1.1),s=rn(.7,1.7);tropfen.lass(x+cos(a)*3,y,z+sin(a)*3,{l:rn(20,34),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1.6,3.4)*h,schwer:.17,c:F[i%F.length],s,s0:s,je:flug})}};
 const dunst=(x,y,z,n,r,v=.6,F=NEBEL)=>{n=Math.max(1,Math.round(kn(n)*nach()));for(let i=0;i<n;i++){const a=rn(0,TAU);ball(x+cos(a)*r*.4,y+rn(0,r*.3),z+sin(a)*r*.4,rn(.6,1)*r*.42,F[i%2],{vx:cos(a)*v,vz:sin(a)*v,vy:rn(.3,.8),l:rn(26,44)})}};
 const streu=(M,x,y,z,n,v,s,o)=>{n=kn(n);for(let i=0;i<n;i++){const a=rn(0,TAU),w=v*rn(.4,1.1),q=s*rn(.7,1.3);M.lass(x+cos(a)*4,y,z+sin(a)*4,Object.assign({l:rn(30,50),vx:cos(a)*w,vz:sin(a)*w,vy:rn(1.2,3),schwer:.14,a,n:rn(-1,1),s:q,s0:q,je(b,u){b.n+=.12;b.s=b.s0*(1-u*u)}},o))}};
 const erde=(x,y,z,R,g=1)=>{bogen(1,x,y+1.6,z,{w:PI,r0:5,r1:R*1.1,l:16,c:'#b08a5c',c2:'#4a3626'});streu(scholle,x,y+3,z,9*g,R*.05+.6,.8);brocken(x,y+4,z,6*g,ERDE,2.2);dunst(x,y+3,z,7*g,R*.5,.9,['#8a7460','#6a5648'])};

 // ============================================================ GESCHOSSE UND FLAECHEN
 WEG.a_twnetz=WEG.a_twflasche=WEG.a_twspore=WEG.a_twpfeil=WEG.a_twkopf=true;
 const wurf=(p,f,g,n,hoch,h0)=>{const u=klemm(p.age/n,0,1);if(f.z0===undefined){f.gz=K3D.hAt(p.x+p.vx*(n-p.age),p.y+p.vy*(n-p.age));f.z0=(typeof p.z==='number'?p.z:g+12)+h0}return f.z0+(f.gz+3-f.z0)*u+hoch*4*u*(1-u)};
 PROJ.a_twnetz=(p,f,g,z)=>{const k=p.age,y=wurf(p,f,g,LA.a_twnetz,26,2),s=.8+.6*k/LA.a_twnetz;knaeuel.zeig(p.x,y,z,{a:k*.3,n:k*.22,s});if(je(f,k)&&k%2===0)tropfen.lass(p.x,y,z,{l:16,vy:-.1,c:SEIDE,s:.8,s0:.8,je:flug})};
 PROJ.a_twflasche=(p,f,g,z)=>{const k=p.age,y=wurf(p,f,g,LA.a_twflasche,44,6);flasche.zeig(p.x,y,z,{a:Math.atan2(p.vy*YS,p.vx),n:k*.34,s:1.1});if(je(f,k)&&k%2===0)tropfen.lass(p.x+rn(-1,1),y,z+rn(-1,1),{l:18,vy:.1,schwer:.05,c:GIFT[k%3],s:.9,s0:.9,je:flug})};
 PROJ.a_twspore=(p,f,g,z)=>{const k=p.age,y=(typeof p.z==='number'?p.z:g+12)+5+1.6*sin(k*.22);spore.zeig(p.x,y,z,{a:k*.12,n:k*.09,s:Math.min(1,.4+k*.08)*(1+.07*sin(k*.5))});if(je(f,k)&&k%3===0)tropfen.lass(p.x+rn(-2,2),y+rn(-2,2),z+rn(-2,2),{l:22,vy:-.12,c:GEIST[k%3],s:.7,s0:.7,je:flug})};
 PROJ.a_twpfeil=(p,f,g,z)=>{const k=p.age,a=Math.atan2(p.vy*YS,p.vx),y=(typeof p.z==='number'?p.z:g+12)+7;pfeil.zeig(p.x,y,z,{a,s:1.05});if(je(f,k))tropfen.lass(p.x-cos(a)*12,y,z-sin(a)*12,{l:10,c:LILA[1+k%2],s:.8,s0:.8,je:flug})};
 PROJ.a_twkopf=(p,f,g,z)=>{const k=p.age,a=Math.atan2(p.vy*YS,p.vx),y=g+18+2*sin(k*.3);kopf.zeig(p.x,y,z,{a:a+k*.42,s:1.65});if(je(f,k)){for(let i=0;i<2;i++)lodern(p.x-cos(a)*(4+i*7)+rn(-2,2),y+2,z-sin(a)*(4+i*7)+rn(-2,2),rn(1.4,2.1),LILA[(k+i)%3],{l:rn(14,22),vy:.35});if(k%5===0)dunst(p.x,y-4,z,1,8,.2)}};
 // Netz am Boden: spannt sich auf, reisst am Ende
 PROJ.a_twweb=(p,f,g,z)=>{const k=p.age,L=LA.a_twweb,q=Math.min(1,k/7)*klemm((L-k)/20,0,1);if(!f.e){f.e=1;if(k<6){bogen(1,p.x,g+1.4,z,{w:PI,r0:4,r1:p.r*1.1,l:10,c:SEIDE,c2:'#8a80a8'});streu(blatt,p.x,g+4,z,5,1,.7,{c:SEIDE})}}
  if(q>0)for(let i=0;i<9;i++){const w=i/9*TAU+p.x*.07,e=p.r*1.04*(1+.12*sin(i*2.4+p.y)),x=p.x+cos(w)*e,zz=z+sin(w)*e;pflock.zeig(x,K3D.hAt(x,zz/YS),zz,{a:w,s:q*(.85+.05*sin(k*.12+i))})}};
 // Giftpfuetze: Blasen steigen und platzen, duenner Dunst
 PROJ.a_twgift=(p,f,g,z)=>{const k=p.age,R=p.r;if(!f.e){f.e=1;if(k<6){stern(p.x,g+8,z,R,'#c8ff5a',9);spritz(p.x,g+3,z,14,1.5,GIFT);streu(scholle,p.x,g+4,z,4,1.2,.4)}}if(!je(f,k)||k>LA.a_twgift-20)return;const a=rn(0,TAU),r=R*Math.sqrt(Math.random())*.8;
  if(k%6===0){const s=rn(.7,1.5);tropfen.lass(p.x+cos(a)*r,g+1,z+sin(a)*r,{l:rn(16,26),vy:rn(.2,.5),c:GIFT[k%3],s,s0:s,je(b,u){b.s=sin(u*PI)*b.s0*1.4}})}if(k%26===0)ball(p.x+cos(a)*r*.6,g+5,z+sin(a)*r*.6,rn(4,6),'#7fa84a',{vy:.35,l:40})};
 // Fluch: dunkle Flammen schiessen im Kreis hoch
 PROJ.a_twfluch=(p,f,g,z)=>{const k=p.age,R=p.r;if(!f.e){f.e=1;if(k<8){bogen(2,p.x,g,z,{l:20,w:PI,r0:R*.6,r1:R*.8,h:0,st:R*1.3,c:'#a868ff'});stern(p.x,g+12,z,R*.8,'#d8b0ff',10);for(let i=0;i<kn(12);i++){const a=i/12*TAU;lodern(p.x+cos(a)*R*.8,g,z+sin(a)*R*.8,rn(1.8,2.8),LILA[i%3],{vy:rn(.8,1.6),l:rn(20,30)})}}}
  if(je(f,k)&&k<26&&k%3===0){const a=rn(0,TAU);lodern(p.x+cos(a)*R*.5,g,z+sin(a)*R*.5,rn(.9,1.4),LILA[k%3],{vy:1})}};
 PROJ.a_twblitz=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age>8)return;const R=p.r;stern(p.x,g+14,z,R*1.1,'#ffe6f4',14);bogen(1,p.x,g+1.6,z,{w:PI,r0:6,r1:R*1.1,l:14,c:'#ffd8ee',c2:'#8a1f5c'});bogen(2,p.x,g,z,{l:14,w:PI,r0:R*.3,r1:R*.45,h:0,st:R,c:'#ff8ad0'});spritz(p.x,g+12,z,14,1.8,GEIST,.7)};
 PROJ.a_twerde=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age<10){erde(p.x,g,z,p.r);streu(bein,p.x,g+4,z,3,1.3,.8)}};
 PROJ.a_twstampf=(p,f,g,z)=>{if(f.e)return;f.e=1;if(p.age>10)return;const R=p.r;erde(p.x,g,z,R,1.5);bogen(2,p.x,g,z,{l:18,w:PI,r0:R*.4,r1:R*.5,h:0,st:R*.8,c:'#c8a068'});streu(blatt,p.x,g+26,z,10,1.4,1,{c:'#8a5ac8',vy:.6,schwer:.03,l:60})};
 // Wurzeln laufen die Bahn entlang, krallen sich hoch und sinken wieder ein
 PROJ.a_twwurzel=(p,f,g,z)=>{const k=p.age,L=LA.a_twwurzel,l=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/l,cz=p.vy*YS/l,a=Math.atan2(cz,cx),n=Math.max(4,Math.round(l/13));
  for(let i=0;i<n;i++){const v=(i+.7)/n,t=k-v*14;if(t<0)break;const e=Math.min(1,t/5),ab=klemm((L-k)/16,0,1),q=zf(i*3.1+p.vx),s=i%2?1:-1,x=p.x+p.vx*v-cz*s*p.r*(.2+.5*q),y=p.y+p.vy*v+cx*s*p.r*(.2+.5*q)/YS,h=K3D.hAt(x,y),gr=(.75+.5*q)*(1+.18*sin(Math.min(1,t/9)*PI));wurzel.zeig(x,h-20*(1-e*ab),y*YS,{a:a+s*(.5+q),n:.06*sin(k*.2+i),s:gr})}
  if(!je(f,k)||k>16)return;const v=Math.min(1,k/14),x=p.x+p.vx*v,y=p.y+p.vy*v,h=K3D.hAt(x,y);streu(scholle,x,h+2,y*YS,3,1.1,.6);dunst(x,h+2,y*YS,2,10,.6,['#8a7460','#6a5648']);if(k%4===0)brocken(x,h+3,y*YS,2,ERDE,1.8)};
 PROJ.a_twruf=(p,f,g,z)=>{const k=p.age;if(je(f,k)&&k<26&&k%7===1)bogen(1,p.x,g+14,z,{w:PI,r0:8,r1:p.r*.7,l:18,c:'#ff8a96',c2:'#7a2036'})};
 // Heilkreis: Geisterflammen laufen vom Rand, Kreuze und Blaetter steigen auf
 PROJ.a_twheil=(p,f,g,z)=>{const k=p.age,R=p.r,L=LA.a_twheil,q=Math.min(1,k/10,(L-k)/8),n=7;if(q<=0)return;for(let i=0;i<n;i++){const a=i/n*TAU+k*.03,x=p.x+cos(a)*R*.94,zz=z+sin(a)*R*.94;flamme.zeig(x,K3D.hAt(x,zz/YS),zz,{a,s:[1.5*q,(1.9+.5*sin(k*.4+i*2))*q,1.5*q],c:GEIST[1+i%2]})}
  if(!je(f,k))return;if(k===2||k===38)bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:R,l:22,c:'#ff8ad0',c2:'#6a1a48'});
  if(k%3===0&&k<42){const a=rn(0,TAU),r=R*Math.sqrt(Math.random())*.9,x=p.x+cos(a)*r,zz=z+sin(a)*r;kreuz.lass(x,K3D.hAt(x,zz/YS)+3,zz,{l:rn(24,34),vy:rn(.5,.9),c:GEIST[k%2],a:PI/2,je(b,u){b.s=sin(u*PI)*1.5}})}};
 // Schwertfaecher: violetter Bogen, wenn die Klinge durchzieht
 PROJ.a_twfaecher=(p,f,g,z)=>{if(p.age<22||f.e)return;f.e=1;const a=Math.atan2(p.vy,p.vx);bogen(0,p.x,g,z,{a,w:TWALD.W.twkopflos.fw,r0:20,r1:p.r*1.04,h:13,ki:5,l:13,c:'#b070ff',c2:'#f4e4ff'});bogen(0,p.x,g,z,{a,w:TWALD.W.twkopflos.fw*.8,r0:30,r1:p.r*.9,h:15,ki:5,l:9,c:'#f4e4ff',c2:'#ffffff'})};

 // ============================================================ AN DER FIGUR. (a Monster, f Gedaechtnis, x,y,z Ort, w Blick, t Spielschritt)
 // bei(a,f,n): wahr in dem Schritt, in dem at die Zahl n erreicht (auch wenn der Gast einen Schritt ueberspringt)
 const bei=(a,f,n)=>f.va<n&&a.at>=n&&a.at<n+8,vorn=(x,z,w,r)=>[x+cos(w)*r,z+sin(w)*r],hieb=(x,y,z,w,o)=>bogen(0,x,y,z,Object.assign({a:w,w:1.1,r0:12,r1:30,h:13,ki:4,l:11,c:'#c8c0e0',c2:'#ffffff'},o));
 const treff=(x,y,z,w,r,c,g=1)=>{const[X,Z]=vorn(x,z,w,r);stern(X,y+10,Z,16*g,c,8);return[X,Z]};
 const SPUR={
  twzombie(a,f,x,y,z,w,t){if(a.ma==='a1'&&bei(a,f,16)){hieb(x,y,z,w,{w:.8,r0:8,r1:22,h:11,l:8,c:'#8ac86a'});treff(x,y,z,w,15,'#c8ff9a',.6)}else if(a.act==='walk'&&t%34===0)ball(x-cos(w)*4,y+2,z-sin(w)*4,rn(2,3),'#6a7a58',{vy:.15,l:26})},
  twspinne(a,f,x,y,z,w,t){if(a.ma==='a1'){if(a.at<16&&t%2===0){const[X,Z]=vorn(x,z,w,13),b=rn(0,TAU);tropfen.lass(X+cos(b)*7,y+10+rn(-4,4),Z+sin(b)*7,{l:7,vx:-cos(b),vz:-sin(b),c:SEIDE,s:.8,s0:.8,je(b,u){b.s=.4+.7*u}})}if(bei(a,f,17)){const[X,Z]=vorn(x,z,w,14);stern(X,y+12,Z,13,SEIDE,7)}}
   else if(a.ma==='anlauf'){if(t%4===0)ball(x+rn(-8,8),y+2,z+rn(-8,8),rn(2.4,3.6),NEBEL[t%2],{vy:.2,l:20})}else if(a.ma==='sturm'){tropfen.lass(x+rn(-5,5),y+rn(3,9),z+rn(-5,5),{l:16,c:GIFT[t%3],s:1,s0:1,je:flug})}
   if(f.vm==='sturm'&&a.ma!=='sturm'&&a.act!=='die'){bogen(1,x,y+1.6,z,{w:PI,r0:5,r1:24,l:13,c:'#a8ec3e',c2:'#3a5a1c'});dunst(x,y+2,z,5,18,.8);spritz(x,y+4,z,6,1.2,GIFT)}if(a.act==='attack'&&bei(a,f,12)){const[X,Z]=treff(x,y,z,w,16,'#c8ff5a',.8);spritz(X,y+8,Z,3,.9,GIFT,.6)}},
  twirrlicht(a,f,x,y,z,w,t){if(a.ma==='wut'){const q=Math.min(1,a.at/40);if(t%2===0){const b=rn(0,TAU),r=30-8*q;tropfen.lass(x+cos(b)*r,y+12+rn(-6,8),z+sin(b)*r,{l:11,vx:-cos(b)*r/11,vz:-sin(b)*r/11,c:GEIST[t%3],s:.9+q*.6,s0:1,je(b,u){b.s=.5+u*.8}})}if(t%8===0)bogen(1,x,y+1.4,z,{w:PI,r0:4,r1:12+22*q,l:10,c:'#ffc8e6',c2:'#d83a90'})}
   else if(a.act!=='die'&&t%(a.ma==='a3'?16:7)===0)tropfen.lass(x-cos(w)*3+rn(-2,2),y+rn(5,11),z-sin(w)*3+rn(-2,2),{l:26,vy:-.12,c:GEIST[t%3],s:.8,s0:.8,je:flug})},
  twhexe(a,f,x,y,z,w,t){if(a.ma==='a1'&&bei(a,f,20)){const[X,Z]=vorn(x,z,w,10);spritz(X,y+22,Z,4,.8,GIFT,.5)}
   if(a.ma==='a2'){if(a.at<38){const q=a.at/38;for(let i=0;i<3;i++){const b=t*.16+i*TAU/3;flamme.zeig(x+cos(b)*14,y+4+q*22,z+sin(b)*14,{a:b,s:.9+q*.7,c:LILA[i]})}}if(bei(a,f,38)){stern(x,y+38,z,22,'#d8b0ff',9);bogen(1,x,y+1.5,z,{w:PI,r0:6,r1:26,l:14,c:'#b98aff',c2:'#3a1c6a'})}}else if(a.act==='idle'&&t%22===0)tropfen.lass(x+cos(w)*7,y+14,z+sin(w)*7,{l:22,vy:.3,c:GIFT[t%3],s:.7,s0:.7,je:flug})},
  twwolf(a,f,x,y,z,w,t){if(a.ma==='anlauf'){if(t%4===0){const[X,Z]=vorn(x,z,w,15);ball(X,y+9,Z,rn(2,3),'#c8c8dc',{vx:cos(w)*.7,vz:sin(w)*.7,vy:.2,l:18});streu(scholle,x-cos(w)*9,y+1,z-sin(w)*9,1,.8,.35)}}
   else if(a.ma==='sturm'){for(let i=0;i<2;i++)ball(x-cos(w)*rn(6,16)+rn(-5,5),y+rn(2,12),z-sin(w)*rn(6,16)+rn(-5,5),rn(2.4,4),NEBEL[(t+i)%2],{l:18,vy:.1})}
   else if(a.ma==='a1'){if(bei(a,f,10))hieb(x,y,z,w+.2,{w:1,r0:13,r1:33,h:15,c:'#ff8a96'});if(bei(a,f,16)){hieb(x,y,z,w-.2,{w:1,r0:13,r1:33,h:11,c:'#ff8a96'});treff(x,y,z,w,19,'#ffd0d0',.8)}}
   else if(a.ma==='a2'){if(a.at>13&&a.at<38&&t%3===0){const[X,Z]=vorn(x,z,w,8);ball(X,y+34,Z,rn(1.6,2.6),'#d8d8ec',{vx:cos(w)*.4,vz:sin(w)*.4,vy:.9,l:20})}if(bei(a,f,30))for(let i=0;i<kn(6);i++){const b=i/6*TAU;lodern(x+cos(b)*14,y+2,z+sin(b)*14,1.3,ROT[i%3])}}
   if(f.vm==='sturm'&&a.ma!=='sturm'&&a.act!=='die')dunst(x,y+2,z,5,20,.9)},
  twheiler(a,f,x,y,z,w,t){if(a.ma==='a1'&&bei(a,f,20)){const[X,Z]=vorn(x,z,w,11);stern(X,y+20,Z,14,'#ffc0e0',7)}if(a.ma==='a2'){if(a.at<38)for(let i=0;i<4;i++){const b=t*.1+i*TAU/4;flamme.zeig(x+cos(b)*13,y+26+3*sin(t*.12+i),z+sin(b)*13,{a:b,s:1,c:GEIST[1+i%2]})}if(bei(a,f,38)){stern(x+cos(w)*8,y+8,z+sin(w)*8,26,'#ffc0e0',10);dunst(x,y+2,z,4,16,.6,['#d08ab0','#9a5a80'])}}
   else if(a.act==='walk'&&t%24===0)tropfen.lass(x+rn(-6,6),y+rn(20,28),z+rn(-6,6),{l:34,vy:-.2,c:'#ff9ac0',s:.7,s0:.7,je:flug})},
  twschuetze(a,f,x,y,z,w,t){const d=a.ma==='a2',los=d?36:28;if(a.ma==='a1'||d){if(a.at<los&&t%3===0){const[X,Z]=vorn(x,z,w,14),b=rn(0,TAU);tropfen.lass(X+cos(b)*8,y+17+rn(-5,5),Z+sin(b)*8,{l:8,vx:-cos(b),vz:-sin(b),c:LILA[t%3],s:.8,s0:.8,je(b,u){b.s=.4+.6*u}})}if(bei(a,f,los)){const[X,Z]=vorn(x,z,w,15);stern(X,y+18,Z,d?20:15,'#d8b0ff',8);spane(X,y+18,Z,5,LILA,2.2,{a:w,w:.4})}}},
  twgraeber(a,f,x,y,z,w,t){if(a.ma==='a1'){if(a.at>4&&a.at<30&&t%3===0){const b=w+PI+rn(-.7,.7);scholle.lass(x+cos(b)*6,y+4,z+sin(b)*6,{l:rn(22,34),vx:cos(b)*1.2,vz:sin(b)*1.2,vy:rn(1.6,2.8),schwer:.15,a:b,s:.6,s0:.6,je:flug})}if(t%6===0)dunst(x,y+1,z,1,12,.5,['#8a7460','#6a5648'])}
   else if(a.ma==='sturm'){if(t%3===0){const b=rn(0,TAU);scholle.lass(x+cos(b)*8,y,z+sin(b)*8,{l:rn(24,40),vx:cos(b)*.3,vz:sin(b)*.3,vy:.7,schwer:.1,a:b,s:rn(.5,.9),s0:.7,je:flug})}if(t%5===0)ball(x-cos(w)*7,y+2,z-sin(w)*7,rn(3,5),'#8a7460',{vy:.25,l:26})}
   else if(a.ma==='a2'){if(bei(a,f,3))erde(x,y,z,18,.7);if(bei(a,f,17))hieb(x,y,z,w,{w:1.3,r0:14,r1:34,h:17,c:'#d8c8a0'})}else if(a.act==='attack'&&bei(a,f,16)){hieb(x,y,z,w,{r0:14,r1:33,h:13,c:'#d8dcea'});treff(x,y,z,w,20,'#fff0c0')}},
  twwaechter(a,f,x,y,z,w,t){if(a.ma==='a1'){if(a.at<31&&t%4===0)streu(blatt,x,y+46,z,1,.5,1,{c:t%8?'#f08a34':'#e8503a',vy:0,schwer:.03,l:50});if(bei(a,f,31)){const[X,Z]=vorn(x,z,w,20);erde(X,y,Z,24);stern(X,y+8,Z,26,'#c8f060',9)}}
   else if(a.ma==='a3'){if(t%14===0)scholle.lass(x+cos(w)*18+rn(-5,5),y+4,z+sin(w)*18+rn(-5,5),{l:26,vy:1.2,schwer:.12,s:.5,s0:.5,je:flug})}else if(a.act==='walk'&&t%28===0){ball(x,y+2,z,rn(5,7),'#7a6a58',{vy:.2,l:26});blatt.lass(x+rn(-10,10),y+44,z+rn(-10,10),{l:70,vx:rn(-.2,.2),vz:rn(-.2,.2),vy:-.3,c:'#8a5ac8',s:1,s0:1,a:rn(0,TAU),je(b,u){b.n=sin(u*20)*.7;b.s=1-u*u}})}
   if(a.act==='attack'&&bei(a,f,24)){hieb(x,y,z,w,{r0:18,r1:42,h:18,c:'#c8a878'});treff(x,y,z,w,28,'#ffe0a0',1.3)}},
  twkopflos(a,f,x,y,z,w,t){if(a.ma==='anlauf'){if(t%3===0){const b=rn(0,TAU);lodern(x+cos(b)*16,y,z+sin(b)*16,rn(1,1.6),LILA[t%3],{vy:1})}}
   else if(a.ma==='sturm'){for(let i=0;i<2;i++)lodern(x-cos(w)*12+rn(-7,7),y+rn(0,18),z-sin(w)*12+rn(-7,7),rn(1.2,2),LILA[(t+i)%3],{l:18,vy:.2});if(t%4===0)streu(scholle,x-cos(w)*8,y+1,z-sin(w)*8,1,1,.5)}
   else if(a.ma==='a2'&&bei(a,f,24)){const[X,Z]=vorn(x,z,w,14);stern(X,y+22,Z,20,'#d8b0ff',9)}
   if(f.vm==='sturm'&&a.ma!=='sturm'&&a.act!=='die'){erde(x+cos(w)*10,y,z+sin(w)*10,22);stern(x+cos(w)*12,y+14,z+sin(w)*12,28,'#d8b0ff',10)}if(a.act==='attack'&&bei(a,f,22)){hieb(x,y,z,w,{r0:16,r1:42,h:16,c:'#b98aff',c2:'#f4e4ff'});treff(x,y,z,w,26,'#e4ccff',1.1)}}};
 // Tod: jede Art vergeht anders
 const TOD={
  twzombie(x,y,z){streu(bein,x,y+8,z,4,1.2,.8);spritz(x,y+7,z,5,1.1,GIFT)},
  twspinne(x,y,z){spritz(x,y+7,z,11,1.6,GIFT);streu(blatt,x,y+8,z,4,1,.8,{c:SEIDE});dunst(x,y+2,z,3,16,.7,['#7fa84a','#5a7a3a'])},
  twirrlicht(x,y,z){stern(x,y+12,z,20,'#ffd8ee',9);for(let i=0;i<kn(5);i++)lodern(x+rn(-4,4),y+rn(4,12),z+rn(-4,4),1.2,GEIST[i%3],{vy:rn(1.4,2.4),l:26})},
  twhexe(x,y,z){bogen(2,x,y,z,{l:22,w:PI,r0:7,r1:11,h:0,st:54,c:'#b98aff'});dunst(x,y+4,z,8,24,.8,['#8a60c0','#5a3a8a']);spritz(x,y+12,z,8,1.4,GIFT)},
  twwolf(x,y,z){dunst(x,y+3,z,6,24,1);for(let i=0;i<kn(8);i++)lodern(x+rn(-12,12),y+rn(0,10),z+rn(-12,12),rn(1,1.7),ROT[i%3],{vy:.9,l:rn(20,32)})},
  twheiler(x,y,z){bogen(2,x,y,z,{l:24,w:PI,r0:7,r1:11,h:0,st:56,c:'#ff8ad0'});streu(blatt,x,y+22,z,8,1.2,1.1,{c:'#e87aa8',schwer:.05,l:56});spritz(x,y+10,z,8,1.2,GEIST)},
  twschuetze(x,y,z){streu(bein,x,y+14,z,11,1.7,1);dunst(x,y+3,z,4,18);stern(x,y+16,z,20,'#d8b0ff',8)},
  twgraeber(x,y,z){erde(x,y,z,28,1.1);streu(bein,x,y+6,z,3,1.2,.8)},
  twwaechter(x,y,z){streu(blatt,x,y+40,z,18,1.6,1.2,{c:'#f08a34',schwer:.04,l:70});brocken(x,y+18,z,14,'#7a5a3e',2.8);streu(wurzel,x,y+6,z,5,1.4,.5);dunst(x,y+3,z,8,30,1,['#8a7460','#6a5648'])},
  twkopflos(x,y,z){bogen(1,x,y+1.5,z,{w:PI,r0:8,r1:46,l:18,c:'#b98aff',c2:'#3a1c6a'});for(let i=0;i<kn(12);i++){const a=i/12*TAU;lodern(x+cos(a)*14,y,z+sin(a)*14,rn(1.8,2.8),LILA[i%3],{vy:rn(.8,1.8),l:30})}brocken(x,y+14,z,10,'#6d728c',2.6);dunst(x,y+3,z,6,26)}};
 // ---------------------------------------------------------- ANSCHLUSS: einmal je Spielschritt und Monster, nur wenn die Figur wirklich gezeichnet wird
 const MERK=new Map();let WV=null;
 const lebend=(a,x,y,z,w)=>{if(WV!==Wv){WV=Wv;MERK.clear()}const s=SPUR[a.kind];if(!s||a.id==null)return;let f=MERK.get(a.id);if(!f){if(MERK.size>160)MERK.clear();MERK.set(a.id,f={l:-1,va:a.at,vk:'',vm:''})}
  const t=bt(),key=a.act+(a.ma||'');if(f.l===t)return;f.l=t;if(key!==f.vk)f.va=-1;
  if(!(a.frz>0))s(a,f,x,y,z,w,t);if(a.act==='die'&&!f.tot){f.tot=1;if(a.at<10&&TOD[a.kind])TOD[a.kind](x,y,z)}
  f.va=a.at;f.vk=key;f.vm=a.ma||''};
 const haken=()=>{if(typeof H3D==='undefined'||H3D._twald||!H3D._srv)return;H3D._twald=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr){const r=a0(a,id,x,y,z,w,tc,gr);if(r&&a&&a.mon&&SPUR[a.kind]&&typeof Wv!=='undefined'&&Wv&&Wv.srv)lebend(a,x,y,z,w);return r}};
 {const s0=startArena;startArena=function(...a){const r=s0(...a);if(Wv&&Wv.srv)haken();return r}}
})();
