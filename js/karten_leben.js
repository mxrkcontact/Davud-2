// Fallen Thrones - 3D-Karten im 3 gegen 3: was auf den vier Karten lebt. Regeln, Bots, Online und das flache Ersatzbild
// Das 3D-Bild dazu steht in karten_bild.js, die Plaetze stehen in karten3d.js. Wirkt NUR, wenn Wv.v3 wahr ist.
// =====================================================================================
// Eiskrone:   auf Eis rutscht man; schwere Schlaege, Ultimates und Faesser brechen Platten auf, offenes Wasser bremst und friert wieder zu
// Wv.lb = Zustand der Karte: pl[i] = Bilder bis Platte i wieder zu ist (0 = festes Eis). Nur der Host rechnet, Gaeste bekommen ihn im Schnappschuss (lb)
// Held: eisx, eisy = Schwung auf dem Eis (Punkte je Bild)
const LEBEN=(()=>{
 const YS=1.25,OFFEN=720,DUENN=100,HALT=.085,NASS=.5;   // Eis: offen (Bilder), davon duenn am Ende; Halt je Bild (1 = kein Rutschen); Tempo im Wasser
 const zaehl={};   // nur fuer Tests: was ist wie oft passiert
 const an=()=>!!(Wv&&Wv.arena&&Wv.v3&&Wv.lb),M=()=>K3D.M;
 function init(V){const m=M();V.lb={pl:m.pl?new Int16Array(m.platten.length):null}}
 // ---------------------------------------------------------- EIS
 const platte=(x,y)=>{const m=M();return m.pl&&K3D.inside(x,y)?m.pl[K3D.idx(x,y)]:-1};
 const offen=(x,y)=>{const i=platte(x,y);return i>=0&&Wv.lb.pl[i]>0};
 const aufEis=(x,y)=>{const i=platte(x,y);return i>=0&&!(Wv.lb.pl[i]>0)};
 // Alle Platten im Umkreis r (echter Abstand bis zum Plattenrand) brechen auf
 function brich(x,y,r){if(!an()||!Wv.lb.pl)return 0;let n=0;M().platten.forEach((q,i)=>{const dx=Math.max(q.x0-x,0,x-q.x1),dy=Math.max(q.y0-y,0,y-q.y1)*YS;if(dx*dx+dy*dy>r*r)return;
   if(!(Wv.lb.pl[i]>0)){n++;zaehl.platten=(zaehl.platten||0)+1;const X=(q.x0+q.x1)/2,Y=(q.y0+q.y1)/2;ev({k:'puff',x:X,y:Y-4,c:'#e8f8ff',n:9});ev({k:'spark',x:X,y:Y-6,c:'#bfefff'})}Wv.lb.pl[i]=OFFEN});
  if(n){ev({k:'sfx',s:'freeze'});ev({k:'shake',v:Math.min(5,2+n)})}return n}
 // ---------------------------------------------------------- HELD: H3.hero ruft schritt() nach der Bewegung und vor den Waenden.
 // x0,y0 = Platz davor, kx,ky = Anteil von Rueckstoss und Boden, frei = stand nicht im Treffer-Stopp
 function schritt(p,x0,y0,kx,ky,frei){if(!an())return;const L=Wv.lb;
  if(!L.pl)return;
  const luft=p.z>K3D.hAt(x0,y0)+6,schnell=p.dash>0||p.act==='dash'||!!p.rush;let wx=p.x-x0-kx,wy=p.y-y0-ky;
  if(luft||!frei){if(luft)p.eisx=p.eisy=0;return}
  if(offen(x0,y0)){const f=schnell?.8:NASS;p.x=x0+kx*.6+wx*f;p.y=y0+ky*.6+wy*f;p.eisx=p.eisy=0;if(Wv.frame%16===p.slot&&Math.hypot(wx,wy)>.3)ev({k:'puff',x:r1(p.x),y:r1(p.y),c:'#bfe8ff',n:3});return}
  if(!aufEis(x0,y0)){p.eisx=p.eisy=0;return}
  if(schnell){p.eisx=wx*.28;p.eisy=wy*.28;return}
  let ex=p.eisx||0,ey=p.eisy||0;ex+=(wx-ex)*HALT+kx*.05;ey+=(wy-ey)*HALT+ky*.05;if(Math.abs(ex)+Math.abs(ey)<.02)ex=ey=0;
  p.eisx=ex;p.eisy=ey;p.x=x0+kx+ex;p.y=y0+ky+ey}
 // An einer Wand ist der Schwung weg
 const stoss=(p,q)=>{if(q<.6)p.eisx=p.eisy=0};
 // ---------------------------------------------------------- TAKT (nur der Host, einmal je Bild vor allen Helden)
 function takt(){const V=Wv,L=V.lb;if(L.pl)for(let i=0;i<L.pl.length;i++)if(L.pl[i]>0)L.pl[i]--}
 const e0=arEnemies;arEnemies=function(){if(an())takt();e0()};
 // Wer das Eis bricht: schwere Schlaege vorn am Schlag, Ultimates in ihrem Kreis, Faesser (H3.boom)
 const d0=doStrike;doStrike=function(p,kind){d0(p,kind);if(kind==='heavy'&&an()&&Wv.lb.pl){const C=CHARS[p.ci],r=Math.min(46,C.reach*.8),lad=p.mv&&p.mv.lad||0,a=p.aim;brich(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r/YS,4+lad*34)}};
 const WANN={u_schwert:[42],u_beben:[1,14],u_wogen:[12,38,64],u_blut:[1],u_schnitt:[54],u_hand:[34],u_licht:[26],u_blitz:[14],u_wurz:[36]},BAHN=['u_mond','u_sturm','u_wolf'];
 const w0=updWProj;updWProj=function(){if(!an()||!Wv.lb.pl)return w0();const L=Wv.proj.filter(q=>q.t.startsWith('u_')&&!q.dead).map(q=>[q,q.age]);w0();
  for(const[q,a]of L){if(q.age===a)continue;if(WANN[q.t]&&WANN[q.t].includes(q.age))brich(q.x,q.y,(q.r||30)*.8);else if(BAHN.includes(q.t)&&q.age%8===0)brich(q.x,q.y,q.t==='u_mond'?20:8)}};
 // ---------------------------------------------------------- BOTS
 // Wegekosten je Zelle (H3.obst): sig() aendert sich, wenn neu gerechnet werden soll
 const sig=()=>{if(!an())return'';const L=Wv.lb;if(L.sf===undefined||Wv.frame-L.sf>=30){L.sf=Wv.frame;L.sg=L.pl?Array.from(L.pl,v=>v>60?1:0).join(''):''}return L.sg};
 function kosten(o){const m=M(),L=Wv.lb;if(!an()||!L.pl)return;for(let k=0;k<o.length;k++)if(m.pl[k]>=0&&L.pl[m.pl[k]]>60&&o[k]>=0)o[k]+=18}
 const langsam=(x,y)=>offen(x,y);
 // So tief steckt eine Figur im Wasser (nur Bild)
 const tief=p=>an()&&!p.down&&offen(p.x,p.y)&&Math.abs((p.z||0)-K3D.hAt(p.x,p.y))<6?8:0;
 // Fuehrt der gerade Weg lange durch etwas Langsames? Dann lieber ueber das Wegenetz
 function teuer(p,X,Y){if(!an())return false;const L=Math.hypot(X-p.x,(Y-p.y)*YS),n=Math.ceil(L/12);if(L<50||langsam(p.x,p.y))return false;let c=0;for(let i=1;i<n;i++)if(langsam(p.x+(X-p.x)*i/n,p.y+(Y-p.y)*i/n))c++;return c>2}
 // Letzter Schliff an der Bot-Eingabe: auf Eis gegen den Schwung lenken
 function bot(p,o){if(!an()||!Wv.lb.pl||!aufEis(p.x,p.y))return;const v=CHARS[p.ci].speed*.85*p.st.spd,m=Math.hypot(o.ax,o.ay);if(m<.2)return;
  const x=o.ax*1.5-(p.eisx||0)/v*.5,y=o.ay*1.5-(p.eisy||0)/v*.62,l=Math.hypot(x,y);if(l>.2){o.ax=x/l*m;o.ay=y/l*m}}
 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){const L=Wv.lb,z={};if(L.pl){const P=[];L.pl.forEach((v,i)=>{if(v>0)P.push(i,v)});z.p=P}o.lb=z}return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(!an()||!d.lb)return;const L=Wv.lb,z=d.lb;if(L.pl&&z.p){L.pl.fill(0);for(let i=0;i<z.p.length;i+=2)L.pl[z.p[i]]=z.p[i+1]}};
 // ---------------------------------------------------------- FLACHES BILD (ohne WebGL): Rechteck in Spielpunkten auf den Boden
 function feld(x0,y0,x1,y1,c){const a=pj(x0,y0),b=pj(x1,y0),d=pj(x1,y1),e=pj(x0,y1);if(d.y<-5||a.y>H+5||Math.max(b.x,d.x)<-OX||Math.min(a.x,e.x)>W+OX)return;qd(a,b,d,e,c)}
 function boden2(){if(!an())return;const L=Wv.lb,m=M();
  if(L.pl)m.platten.forEach((q,i)=>{const v=L.pl[i];if(!(v>0)){feld(q.x0,q.y0,q.x1,q.y1,'rgba(120,215,245,.5)');feld(q.x0+1,q.y0+1,q.x1-1,q.y1-1,'rgba(225,248,255,.28)')}
   else{feld(q.x0,q.y0,q.x1,q.y1,'#e8f8ff');feld(q.x0+3,q.y0+2.4,q.x1-3,q.y1-2.4,'#12405e');if(v<DUENN)feld(q.x0+3,q.y0+2.4,q.x1-3,q.y1-2.4,`rgba(160,225,245,${(1-v/DUENN)*.8})`)}})}
 // Minikarte: eigene Farbe je Zelle oder null; mk = Schluessel fuer den Zwischenspeicher
 const zelle=k=>{const m=M();return an()&&m.pl&&m.pl[k]>=0?'#8fd0e8':null},mk=()=>'';
 return{zaehl,an,init,OFFEN,DUENN,platte,offen,aufEis,brich,schritt,stoss,sig,kosten,langsam,tief,teuer,bot,feld,boden2,zelle,mk}})();
