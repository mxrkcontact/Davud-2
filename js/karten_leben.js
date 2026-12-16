// Fallen Thrones - 3D-Karten im 3 gegen 3: was auf den vier Karten lebt. Regeln, Bots, Online und das flache Ersatzbild
// Das 3D-Bild dazu steht in karten_bild.js, die Plaetze stehen in karten3d.js. Wirkt NUR, wenn Wv.v3 wahr ist.
// =====================================================================================
// Atlantis:    fester Takt aus Ebbe und Flut. Bei Flut watet man in den tiefen Wegen langsam, Seetang und Riffe dort fallen weg. Schaden macht das Wasser nie
// Aschenreich: Foerderbaender schieben Figuren und liegende Kristalle; eine Lore faehrt mit Ansage auf dem Gleis durch die Mitte und stoesst weg (ohne Schaden)
// Eiskrone:    auf Eis rutscht man; schwere Schlaege, Ultimates und Faesser brechen Platten auf, offenes Wasser bremst und friert wieder zu
// Totenwald:   im Nebel sieht man Gegner erst aus der Naehe; brennende Laternen zeigen alle, ein Schlag loescht oder entzuendet sie
// Wv.lb = Zustand der Karte. t = Bilder seit Kampfbeginn (daraus folgen Wasserstand und Lore), pl[i] = Bilder bis Eisplatte i wieder zu ist (0 = fest), la[i] = 1 Laterne brennt
// Nur der Host rechnet, Gaeste bekommen den Zustand im Schnappschuss (lb). Held: eisx, eisy = Schwung auf dem Eis (Punkte je Bild)
Object.assign(MT,{laterne:{n:'Laterne',r:9,h:34,k:'fass',boss:true}});
const LEBEN=(()=>{
 const YS=1.25;
 const OFFEN=720,DUENN=100,HALT=.085,NASS=.5;             // Eis: offen (Bilder), davon duenn am Ende; Halt je Bild (1 = kein Rutschen); Tempo im Wasser
 const PH=1200,VOR=180,AN=90,TIEF=16,WATEN=.58;            // Gezeiten: Bilder je Phase, Ankuendigung davor, Dauer des Steigens, Wasserhoehe, Tempo beim Waten
 const SCHUB=.5;                                           // Foerderband: Punkte je Bild
 const LT=900,LOS=720,LV=4.4,LL=34,LB=22;                  // Lore: Takt, Abfahrt darin (Ansage VOR Bilder davor), Tempo, halbe Laenge und Breite (echte Punkte)
 const NAH=125,LICHT=84;                                   // Nebel: so nah sieht man jeden, Umkreis einer Laterne (echte Punkte)
 const zaehl={};   // nur fuer Tests: was ist wie oft passiert
 const z1=k=>{zaehl[k]=(zaehl[k]||0)+1};
 const an=()=>!!(Wv&&Wv.arena&&Wv.v3&&Wv.lb),M=()=>K3D.M,lebt=q=>q&&!q.down&&!q.gone;
 function init(V){const m=M();V.lb={t:0,pl:m.pl?new Int16Array(m.platten.length):null,la:m.latern.length?m.latern.map(()=>1):null};
  V.lat=m.latern.map(([x,y],i)=>({id:5000+i,i,x,y,hp:1,maxhp:1,t:'laterne',isCrate:true,isLat:true,act:'idle',flash:0,gz:K3D.hAt(x,y),zu:0}))}
 // ---------------------------------------------------------- EIS
 const platte=(x,y)=>{const m=M();return m.pl&&K3D.inside(x,y)?m.pl[K3D.idx(x,y)]:-1};
 const offen=(x,y)=>{const i=platte(x,y);return i>=0&&Wv.lb.pl[i]>0};
 const aufEis=(x,y)=>{const i=platte(x,y);return i>=0&&!(Wv.lb.pl[i]>0)};
 // Alle Platten im Umkreis r (echter Abstand bis zum Plattenrand) brechen auf
 function brich(x,y,r){if(!an()||!Wv.lb.pl)return 0;let n=0;M().platten.forEach((q,i)=>{const dx=Math.max(q.x0-x,0,x-q.x1),dy=Math.max(q.y0-y,0,y-q.y1)*YS;if(dx*dx+dy*dy>r*r)return;
   if(!(Wv.lb.pl[i]>0)){n++;z1('platten');const X=(q.x0+q.x1)/2,Y=(q.y0+q.y1)/2;ev({k:'puff',x:X,y:Y-4,c:'#e8f8ff',n:9});ev({k:'spark',x:X,y:Y-6,c:'#bfefff'})}Wv.lb.pl[i]=OFFEN});
  if(n){ev({k:'sfx',s:'freeze'});ev({k:'shake',v:Math.min(5,2+n)})}return n}
 // ---------------------------------------------------------- GEZEITEN: Stand 0..1 aus der Zeit, kommt = gleich steigt das Wasser (0..1)
 const pegel=()=>{if(!an()||!M().flut)return 0;const u=Wv.lb.t%(PH*2);return u<PH?0:u<PH+AN?(u-PH)/AN:u<PH*2-AN?1:(PH*2-u)/AN};
 const kommt=()=>{if(!an()||!M().flut)return 0;const u=Wv.lb.t%(PH*2);return u>=PH-VOR&&u<PH?(u-PH+VOR)/VOR:0};
 const flut=()=>pegel()>.5,nass=(x,y)=>{const m=M();if(!m.flut||!K3D.inside(x,y)||!m.flut[K3D.idx(x,y)])return false;const h=pegel()*TIEF;return h>5&&K3D.hAt(x,y)<h-4};
 // Busch oder Mauer (b.flut) gerade ueberspuelt?
 const weg=b=>!!b.flut&&flut();
 // ---------------------------------------------------------- FOERDERBAENDER
 const band=(x,y)=>{const m=M();if(!m.band||!K3D.inside(x,y))return null;const i=m.band[K3D.idx(x,y)];return i<0?null:m.baender[i]};
 // H3.hero ruft das vor der Bewegung: der Boden schiebt mit
 function trage(p){if(!an()||Wv.phase!=='fight'||!lebt(p)||p.stp>0||p.z>K3D.hAt(p.x,p.y)+6)return;const b=band(p.x,p.y);if(b){p.x+=b.vx*SCHUB;p.y+=b.vy*SCHUB/YS}}
 function schiebe(k){const b=band(k.x,k.y);if(!b)return;const x=Math.round((k.x+b.vx*SCHUB)*100)/100,y=Math.round((k.y+b.vy*SCHUB/YS)*100)/100;if(!H3.bl(x,y,K3D.hAt(k.x,k.y))){k.x=x;k.y=y}}
 // ---------------------------------------------------------- LORE: d = Richtung (1 nach unten), y = Platz, los = Bilder bis zur Abfahrt (0 = faehrt)
 function lore(vor=0){const m=M();if(!an()||!m.gleis)return null;const t=Wv.lb.t+vor,u=t%LT,d=Math.floor(t/LT)%2?-1:1,w=m.h*YS+200;if(u<LOS-VOR)return null;if(u<LOS)return{d,los:LOS-u,y:-99};const z=(u-LOS)*LV;return z>w?null:{d,los:0,y:(d>0?z-100:w-100-z)/YS}}
 function rempel(){const V=Wv,l=lore(),g=M().gleis;if(!l||l.los)return;const vorn=q=>Math.abs(q.x-g)<LB+4&&Math.abs(q.y-l.y)*YS<LL+6;
  for(const p of V.P){if(!lebt(p)||p.flug>0||p.z>22||!vorn(p)||V.frame<(p.lrT||0))continue;const s=p.x===g?(p.slot&1?1:-1):p.x>g?1:-1;p.lrT=V.frame+30;p.dash=0;p.rush=null;p.kvx=s*7;p.kvy=l.d*2.6;z1('lore');if(p.act==='dash')p.act='idle';
   ev({k:'ring',x:p.x,y:p.y,r:30,c:'#ffb050'});ev({k:'spark',x:p.x,y:p.y-18,c:'#ffd070'});ev({k:'sfx',s:'heavy'});ev({k:'shake',v:4})}
  for(const L of[V.kl||[],V.pk,V.prin.filter(q=>q.st==='drop')])for(const k of L)if(vorn(k)&&!(k.a<26)){const s=k.x>g||k.x===g&&(k.id&1)?1:-1,x=g+s*(LB+9);if(!H3.bl(x,k.y,40))k.x=x}}
 // ---------------------------------------------------------- NEBEL UND LATERNEN
 const hell=(x,y)=>Wv.lat.some(l=>Wv.lb.la[l.i]&&Math.hypot(x-l.x,(y-l.y)*YS)<LICHT);
 const nebel=p=>an()&&M().nebel&&!hell(p.x,p.y);
 const hind=(x,y)=>{if(an())for(const l of Wv.lat)if(Math.hypot(x-l.x,(y-l.y)*YS)<11)return{c:l,R:11};return null};
 const h0=hitArena;hitArena=function(p,m,base,o={}){if(!m||!m.isLat)return h0(p,m,base,o);const V=Wv;if(V.phase!=='fight'||!p||!p.isHero||V.frame<m.zu||!H3.canHit(p,m,o))return 0;
  m.zu=V.frame+45;const L=V.lb.la,i=m.i;L[i]=L[i]?0:1;z1('laterne');ev({k:'puff',x:m.x,y:m.y-26,c:L[i]?'#ffd870':'#8a9a94',n:12});if(L[i])ev({k:'ring',x:m.x,y:m.y,r:60,c:'#ffd870'});ev({k:'sfx',s:L[i]?'magic':'tick'});return 1};
 // ---------------------------------------------------------- HELD: H3.hero ruft schritt() nach der Bewegung und vor den Waenden.
 // x0,y0 = Platz davor, kx,ky = Anteil von Rueckstoss und Boden, frei = stand nicht im Treffer-Stopp
 function schritt(p,x0,y0,kx,ky,frei){if(!an()||!frei)return;const L=Wv.lb,luft=p.z>K3D.hAt(x0,y0)+6,schnell=p.dash>0||p.act==='dash'||!!p.rush,wx=p.x-x0-kx,wy=p.y-y0-ky;
  if(luft){p.eisx=p.eisy=0;return}
  const w=nass(x0,y0);
  if(w||offen(x0,y0)){const f=schnell?.82:w?WATEN:NASS;p.x=x0+kx*.7+wx*f;p.y=y0+ky*.7+wy*f;p.eisx=p.eisy=0;if(Wv.frame%16===p.slot&&Math.hypot(wx,wy)>.3)ev({k:'puff',x:r1(p.x),y:r1(p.y),c:w?'#d8f8ff':'#bfe8ff',n:3});return}
  if(!L.pl||!aufEis(x0,y0)){p.eisx=p.eisy=0;return}
  if(schnell){p.eisx=wx*.28;p.eisy=wy*.28;return}
  let ex=p.eisx||0,ey=p.eisy||0;ex+=(wx-ex)*HALT+kx*.05;ey+=(wy-ey)*HALT+ky*.05;if(Math.abs(ex)+Math.abs(ey)<.02)ex=ey=0;
  p.eisx=ex;p.eisy=ey;p.x=x0+kx+ex;p.y=y0+ky+ey}
 // An einer Wand ist der Schwung weg
 const stoss=(p,q)=>{if(q<.6)p.eisx=p.eisy=0};
 // ---------------------------------------------------------- TAKT (nur der Host, einmal je Bild vor allen Helden)
 function takt(){const V=Wv,L=V.lb,m=M();if(L.pl)for(let i=0;i<L.pl.length;i++)if(L.pl[i]>0)L.pl[i]--;if(V.phase!=='fight')return;L.t++;
  if(m.flut){const u=L.t%(PH*2);if(u===PH-VOR||u===PH-VOR/2)ev({k:'sfx',s:'magic'});if(u===PH){z1('flut');ev({k:'sfx',s:'wave'});ev({k:'shake',v:3})}}
  if(m.band){for(const k of V.kl||[])if(!(k.a<26))schiebe(k);for(const k of V.pk)schiebe(k);for(const q of V.prin)if(q.st==='drop')schiebe(q)}
  if(m.gleis){const u=L.t%LT;if(u>=LOS-VOR&&u<LOS&&(u-LOS+VOR)%60===0)ev({k:'sfx',s:'tick'});if(u===LOS){z1('fahrt');ev({k:'sfx',s:'charge'})}rempel()}}
 const e0=arEnemies;arEnemies=function(){if(an())takt();e0()};
 // Wer das Eis bricht: schwere Schlaege vorn am Schlag, Ultimates in ihrem Kreis, Faesser (H3.boom)
 const d0=doStrike;doStrike=function(p,kind){d0(p,kind);if(kind==='heavy'&&an()&&Wv.lb.pl){const C=CHARS[p.ci],r=Math.min(46,C.reach*.8),lad=p.mv&&p.mv.lad||0,a=p.aim;brich(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r/YS,4+lad*34)}};
 const WANN={u_schwert:[42],u_beben:[1,14],u_wogen:[12,38,64],u_blut:[1],u_schnitt:[54],u_hand:[34],u_licht:[26],u_blitz:[14],u_wurz:[36]},BAHN=['u_mond','u_sturm','u_wolf'];
 const w0=updWProj;updWProj=function(){if(!an()||!Wv.lb.pl)return w0();const L=Wv.proj.filter(q=>q.t.startsWith('u_')&&!q.dead).map(q=>[q,q.age]);w0();
  for(const[q,a]of L){if(q.age===a)continue;if(WANN[q.t]&&WANN[q.t].includes(q.age))brich(q.x,q.y,(q.r||30)*.8);else if(BAHN.includes(q.t)&&q.age%8===0)brich(q.x,q.y,q.t==='u_mond'?20:8)}};
 // ---------------------------------------------------------- BOTS
 // Wegekosten je Zelle (H3.obst): sig() aendert sich, wenn neu gerechnet werden soll. Nasse Wege schon ab der Ankuendigung meiden
 const naht=()=>pegel()>.2||kommt()>0;
 const sig=()=>{if(!an())return'';const L=Wv.lb;if(L.sf===undefined||Wv.frame-L.sf>=30){L.sf=Wv.frame;L.sg=(L.pl?Array.from(L.pl,v=>v>60?1:0).join(''):'')+(M().flut?(naht()?'n':'t')+(flut()?'f':'e'):'')}return L.sg};
 function kosten(o){if(!an())return;const m=M(),L=Wv.lb;for(let k=0;k<o.length;k++){if(o[k]<0)continue;if(L.pl&&m.pl[k]>=0&&L.pl[m.pl[k]]>60)o[k]+=18;if(m.flut&&m.flut[k]&&naht())o[k]+=12}for(const l of Wv.lat)o[K3D.idx(l.x,l.y)]=-1}
 // Zuschlag fuer einen Schritt a -> b im Wegenetz (dx, dy = Richtung): mit dem Band schneller, dagegen langsamer
 const kante=(x,y,dx,dy)=>{const b=band(x,y);if(!b)return 0;const s=b.vx*dx+b.vy*dy;return s>0?-3:s<0?9:0};
 const langsam=(x,y)=>offen(x,y)||M().flut&&naht()&&!!M().flut[K3D.idx(x,y)]&&K3D.hAt(x,y)<12;
 // Fuehrt der gerade Weg lange durch etwas Langsames oder gegen ein Band? Dann lieber ueber das Wegenetz
 function teuer(p,X,Y){if(!an())return false;const L=Math.hypot(X-p.x,(Y-p.y)*YS),n=Math.ceil(L/12);if(L<50||langsam(p.x,p.y))return false;let c=0;for(let i=1;i<n;i++){const x=p.x+(X-p.x)*i/n,y=p.y+(Y-p.y)*i/n,b=band(x,y);if(langsam(x,y)||b&&b.vx*(X-p.x)+b.vy*(Y-p.y)*YS<-L*.5)c++}return c>2}
 // Ohne anderes Ziel: eine dunkle Laterne in der Naehe anzuenden gehen (der naechste Bot im Team)
 function wunsch(p){if(!an()||!M().nebel)return null;let b=null,bd=280;for(const l of Wv.lat){if(Wv.lb.la[l.i])continue;const d=Math.hypot(l.x-p.x,(l.y-p.y)*YS);if(d>=bd||Wv.P.some(q=>lebt(q)&&q!==p&&q.bot&&q.team===p.team&&Math.hypot(l.x-q.x,(l.y-q.y)*YS)<d))continue;bd=d;b=l}return b?{x:b.x,y:b.y}:null}
 // Letzter Schliff an der Bot-Eingabe. tg, bd = Gegner, den er sieht, und der Abstand dazu
 function bot(p,o,A,tg,bd){if(!an())return;const m=M(),L=Wv.lb;
  if(L.pl&&aufEis(p.x,p.y)){const v=CHARS[p.ci].speed*.85*p.st.spd,k=Math.hypot(o.ax,o.ay);if(k>=.2){const x=o.ax*1.5-(p.eisx||0)/v*.5,y=o.ay*1.5-(p.eisy||0)/v*.62,l=Math.hypot(x,y);if(l>.2){o.ax=x/l*k;o.ay=y/l*k}}}   // auf Eis gegen den Schwung lenken
  if(m.gleis){const l=lore();if(l){const z=l.d>0?p.y*YS+100:(m.h-p.y)*YS+100,eta=l.los?l.los+z/LV:z/LV-(L.t%LT-LOS),dx=p.x-m.gleis,a=Math.abs(dx);   // der Lore ausweichen
   if(eta>-14&&eta<60){if(a<LB+14){o.ax=dx>0||dx===0&&p.slot&1?1:-1;o.ay*=.2;if(eta<16&&a<LB+4&&p.dcd<=0&&!(p.dash>0))o.dash=true}else if(a<70&&o.ax*dx<0){o.ax=0;if(o.dash)o.dash=false}}}}
  if(m.nebel&&!(p.dcd<0)&&!isAtk(p)&&!o.light&&!o.heavy)for(const l of Wv.lat){const d=Math.hypot(l.x-p.x,(l.y-p.y)*YS),da=L.la[l.i];if(d>Math.min(40,CHARS[p.ci].reach*.9)||Wv.frame<l.zu||!H3.lvl(p,l.x,l.y))continue;
   if(!da&&!(tg&&bd<110)&&Math.random()<.12||da&&A.ret&&tg&&bd<200&&Math.random()<.06){o.light=true;p.zl_=l;break}}}
 // Beim Schlag auf eine Laterne dorthin schauen
 const zw0=zielW;zielW=function(p){zw0(p);const l=p.zl_;if(l){p.zl_=null;if(an()&&l.isLat&&Math.hypot(l.x-p.x,(l.y-p.y)*YS)<60){p.aim=Math.atan2((l.y-p.y)*YS,l.x-p.x);p.f=Math.cos(p.aim)>=0?1:-1}}};
 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()){const L=Wv.lb,z={t:L.t};if(L.pl){const P=[];L.pl.forEach((v,i)=>{if(v>0)P.push(i,v)});z.p=P}if(L.la)z.l=L.la.reduce((s,v,i)=>s|(v?1<<i:0),0);o.lb=z}return s0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(!an()||!d.lb)return;const L=Wv.lb,z=d.lb;L.t=z.t;if(L.pl&&z.p){L.pl.fill(0);for(let i=0;i<z.p.length;i+=2)L.pl[z.p[i]]=z.p[i+1]}if(L.la)for(let i=0;i<L.la.length;i++)L.la[i]=z.l>>i&1};
 const probe=()=>{const L=Wv.lb,l=lore();return{t:L.t,po:L.po,an:L.an,fg:Wv.P.map(p=>p&&p.flug||0),pl:L.pl?Array.from(L.pl):0,la:L.la,w:pegel(),b:K3D.M.bush.map(b=>+weg(b)).join(''),l:l?[l.d,l.los,r1(l.y)]:0}};
 // ---------------------------------------------------------- FLACHES BILD (ohne WebGL): Rechteck in Spielpunkten auf den Boden
 function feld(x0,y0,x1,y1,c){const a=pj(x0,y0),b=pj(x1,y0),d=pj(x1,y1),e=pj(x0,y1);if(d.y<-5||a.y>H+5||Math.max(b.x,d.x)<-OX||Math.min(a.x,e.x)>W+OX)return;qd(a,b,d,e,c)}
 // Zellen mit f(k) zeilenweise zusammenfassen und faerben
 function zellen(f,c){const m=M();for(let y=0;y<m.ny;y++){let a=-1;for(let x=0;x<=m.nx;x++){const j=x<m.nx&&f(y*m.nx+x);if(j&&a<0)a=x;else if(!j&&a>=0){feld(a*20,y*16,x*20,y*16+16,c);a=-1}}}}
 function boden2(){if(!an())return;const L=Wv.lb,m=M();
  if(L.pl)m.platten.forEach((q,i)=>{const v=L.pl[i];if(!(v>0)){feld(q.x0,q.y0,q.x1,q.y1,'rgba(120,215,245,.5)');feld(q.x0+1,q.y0+1,q.x1-1,q.y1-1,'rgba(225,248,255,.28)')}
   else{feld(q.x0,q.y0,q.x1,q.y1,'#e8f8ff');feld(q.x0+3,q.y0+2.4,q.x1-3,q.y1-2.4,'#12405e');if(v<DUENN)feld(q.x0+3,q.y0+2.4,q.x1-3,q.y1-2.4,`rgba(160,225,245,${(1-v/DUENN)*.8})`)}});
  if(m.flut){zellen(k=>m.flut[k],'rgba(226,200,130,.5)');const h=pegel(),w=kommt();if(h>0||w>0)zellen(k=>m.flut[k]&&m.rp[k]<0,`rgba(30,130,210,${h>0?.2+.5*h:.12+.22*Math.abs(Math.sin(L.t*.1))})`)}
  if(m.band){zellen(k=>m.band[k]>=0,'rgba(40,30,28,.75)');for(const b of m.baender){const q=b.vx?b.x1-b.x0:b.y1-b.y0,n=Math.round(q/(b.vx?20:16)),st=q/n,u=(L.t*SCHUB/(b.vx?1:YS))%st;for(let i=0;i<n;i++){const s=(b.vx||b.vy)>0?i*st+u:q-i*st-u,v=(b.vx||b.vy)*st*.4,c='rgba(255,190,80,.8)',P=b.vx?[[b.x0+s-v,b.y0+6],[b.x0+s,(b.y0+b.y1)/2],[b.x0+s-v,b.y1-6]]:[[b.x0+6,b.y0+s-v],[(b.x0+b.x1)/2,b.y0+s],[b.x1-6,b.y0+s-v]];
    if(s<st*.4||s>q-1)continue;const Q=P.map(([x,y])=>pj(x,y));ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(Q[0].x,Q[0].y);ctx.lineTo(Q[1].x,Q[1].y);ctx.lineTo(Q[2].x,Q[2].y);ctx.stroke()}}}
  if(m.gleis){const g=m.gleis,l=lore(),w=l&&l.los&&L.t%20<12;feld(g-LB,0,g+LB,m.h,w?'rgba(255,110,30,.55)':'rgba(30,20,18,.55)');for(let y=6;y<m.h;y+=16)feld(g-LB+3,y,g+LB-3,y+4,'rgba(120,80,50,.8)');for(const x of[-13,11])feld(g+x,0,g+x+2.6,m.h,w?'#ffd070':'#b8b0a8')}
  if(m.nebel){const E=sichtkreise();for(let y=0;y<m.ny;y+=2)for(let x=0;x<m.nx;x+=2){const a=nebelAn(E,x*20+20,y*16+16);if(a>.03)feld(x*20,y*16,x*20+40,y*16+32,`rgba(24,44,48,${(a*.5).toFixed(2)})`)}
   for(const l of Wv.lat)if(L.la[l.i])gPoly(l.x,l.y,LICHT,'rgba(255,216,112,.16)','rgba(255,216,112,.5)',1.5)}}
 // Stehendes im flachen Bild: Laternen und Lore
 function flach(D){if(!an())return;for(const l of Wv.lat){const b=Wv.lb.la[l.i];D.push({y:l.y+3,f:()=>withP(l.x,l.y,()=>{ctx.fillStyle='#2a2018';ctx.fillRect(l.x-1.5,l.y-30,3,30);ctx.fillRect(l.x-6,l.y-42,12,14);ctx.fillStyle=b?'#ffe080':'#4a5654';ctx.fillRect(l.x-4,l.y-40,8,10)})})}
  const l=lore(),g=M().gleis;if(l&&!l.los)D.push({y:l.y+LL/YS,f:()=>{aBox(g,l.y,LB*2-8,LL*2/YS,20,'#ff9a30','#7a4a34','#4a2c20')}})}
 // Minikarte: eigene Farbe je Zelle oder null; mk = Schluessel fuer den Zwischenspeicher; punkte = Bewegtes obenauf
 const zelle=k=>{if(!an())return null;const m=M();if(m.pl&&m.pl[k]>=0)return'#8fd0e8';if(m.flut&&m.flut[k])return flut()?'#2f8ad8':kommt()>0&&Wv.lb.t%30<15?'#5aa8d8':'#c8ac6a';if(m.band&&m.band[k]>=0)return'#5c4a40';if(m.gleis&&Math.abs(k%m.nx*20+10-m.gleis)<20)return'#2c2220';return null};
 const mk=()=>an()&&M().flut?(flut()?'f':kommt()>0?'k'+(Wv.lb.t%30<15?1:0):'e'):'';
 function punkte(dot){if(!an())return;const l=lore();if(l&&!l.los)dot(M().gleis,clamp(l.y,0,M().h),2.6,'#ffa030');for(const q of Wv.lat)dot(q.x,q.y,1.6,Wv.lb.la[q.i]?'#ffe080':'#4a5a54')}
 // ---------------------------------------------------------- BILD: gemeinsame Werte
 // So tief steckt eine Figur im offenen Eis (nur Bild; in der Flut verdeckt sie das Wasser von selbst)
 const tief=p=>an()&&!p.down&&offen(p.x,p.y)&&Math.abs((p.z||0)-K3D.hAt(p.x,p.y))<6?8:0;
 // Nebel fuers Auge: Kreise [x,y,r], in denen es klar ist (Laternen und das eigene Team); nebelAn = 0 klar bis 1 dicht
 const sichtkreise=()=>{const me=Wv.P[mySlot()],E=[];for(const l of Wv.lat)if(Wv.lb.la[l.i])E.push([l.x,l.y,LICHT]);for(const p of Wv.P)if(lebt(p)&&me&&(p===me||Wv.am!=='ffa'&&p.team===me.team))E.push([p.x,p.y,NAH]);return E};
 const nebelAn=(E,x,y)=>{let a=1;for(const e of E){const d=Math.hypot(x-e[0],(y-e[1])*YS)/e[2];if(d<1.12)a=Math.min(a,Math.max(0,(d-.78)/.34))}return a};
 return{zaehl,an,init,OFFEN,DUENN,TIEF,NAH,LICHT,LB,LL,SCHUB,platte,offen,aufEis,brich,pegel,kommt,flut,nass,weg,band,trage,lore,hell,nebel,hind,schritt,stoss,sig,kosten,kante,langsam,tief,teuer,wunsch,bot,probe,feld,boden2,flach,zelle,mk,punkte,sichtkreise,nebelAn}})();
