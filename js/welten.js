// Fallen Thrones - Karten im Wellen-Modus und 2D-Karten im 3 gegen 3 (gehoert dem Chat WELTEN)
// =====================================================================================
// Jede Welt hat einen eigenen Aufbau. WKARTE[wd](g) malt die feste Ebene (660x270, einmal vorgerendert), WLEBEN[wd]() die bewegten Teile je Bild.
// Feste Punkte, die das Spiel braucht: Haupttor x 213..267 bis y 98, Seitentore x 0..14 und 466..480, y 146..210, Bodenmitte 240/182.
// Bewegung kommt nur aus tick, Zufall nur aus KU.h (feste Werte). Werkzeug KU: kulissen.js
// ---------------------------------------------------------- GEMEINSAMES
const TORF=[[213,98],[213,50],[216,38],[224,28],[240,23],[256,28],[264,38],[267,50],[267,98]];
const vign=(g,c)=>{const v=g.createRadialGradient(240,175,130,240,175,340);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,c);g.fillStyle=v;g.fillRect(-90,0,660,H)};
// Boden auf die Flaeche unter der Rueckwand begrenzen
const aufBoden=(g,fn,y=97)=>{g.save();g.beginPath();g.rect(-90,y,660,H-y);g.clip();fn();g.restore()};
// im Zeichen der Bodenmitte: Kreis mit Radius 76, flach gesehen
const mitte=(g,fn)=>{g.save();g.translate(240,182);g.scale(1,.55);fn();g.restore()};
const kreis=(g,r,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};
const WKARTE=[],WLEBEN=[],ZEICHEN=[];

// ---------------------------------------------------------- 0 ATLANTIS: versunkener Thronsaal unter der zersprungenen Kuppel
// Saeule aus Trommeln: h = Hoehe, ganz = mit Kopfstueck, sonst schraeg abgebrochen
function saeule(g,x,y,h,w,ganz,r,c=['#5f9fb0','#356b7c','#173f4e']){const{pg,li}=KU,t=ganz?0:w*.5*(r()-.3);
 pg(g,[[x-w/2,y],[x-w/2,y-h+t],[x-w*.2,y-h-t*.4],[x+w*.12,y-h+t*.9],[x+w/2,y-h-t],[x+w/2,y]],KU.lg(g,x-w/2,0,x+w/2,0,c),'#0a2430',.7);
 for(let i=1;i<4;i++)li(g,[[x-w/2+i*w/4,y-3],[x-w/2+i*w/4,y-h+5]],'rgba(8,34,46,.45)',.8);
 for(let q=y-13-r()*5;q>y-h+6;q-=13+r()*5)li(g,[[x-w/2,q],[x+w/2,q+.6]],'rgba(6,26,36,.55)',.8);
 pg(g,[[x-w*.72,y+2],[x-w*.64,y-4],[x+w*.64,y-4],[x+w*.72,y+2]],c[1],'#0a2430',.6);li(g,[[x-w*.62,y-3.6],[x+w*.6,y-3.6]],'#b08a3a',1);
 if(ganz){pg(g,[[x-w*.5,y-h+1],[x-w*.82,y-h-6],[x+w*.82,y-h-6],[x+w*.5,y-h+1]],c[0],'#0a2430',.6);li(g,[[x-w*.78,y-h-6],[x+w*.78,y-h-6]],'#d4b050',1.6)}
 else for(let i=0;i<3;i++)KU.el(g,x-w*.3+i*w*.3,y-h+t*.4+1,w*.2,1.4,'rgba(70,150,120,.7)')}
// Kopf der umgestuerzten Koenigsstatue, aufrecht gezeichnet (Mitte 0/0, rund 58 hoch)
function koenig(g){const{pg,li,el}=KU,k='#0c2a36';
 pg(g,[[-10,14],[-13,34],[14,36],[11,14]],'#3c7484',k,1);
 el(g,0,0,15,19,KU.lg(g,-15,0,15,0,['#8cbcc6','#5a919f','#2c5c6b']));
 pg(g,[[-14,4],[-13,19],[-8,25],[-5,21],[0,30],[5,21],[9,26],[13,18],[14,4],[6,9],[-6,9]],'#3f7786',k,.8);for(const x of[-8,-3,2,7])li(g,[[x,11],[x+1.5,15],[x,20]],'#79acb8',.9);
 li(g,[[-11,-5],[-7,-7],[-3,-5]],k,1.5);li(g,[[3,-5],[7,-7],[11,-5]],k,1.5);li(g,[[-10,-1],[-7,0],[-4,-1]],k,1.2);li(g,[[4,-1],[7,0],[10,-1]],k,1.2);
 pg(g,[[-1.5,-5],[1.5,-5],[3.4,5],[-3.4,5]],'#84b4be',k,.6);li(g,[[-4,10],[4,10]],k,1.2);
 pg(g,[[-16,-8],[-18,-27],[-10,-17],[-5,-31],[0,-19],[3,-24],[7,-18],[10,-18],[18,-27],[16,-8]],KU.lg(g,-16,0,16,0,['#f0d880','#b08a3a','#6a5020']),'#3a2c10',1);li(g,[[-15,-11],[15,-11]],'#fff0b0',1.2);el(g,0,-12,2,2,'#5fe8ff');
 li(g,[[9,-17],[6,-9],[10,-2],[7,6]],k,1)}
// Muschel und Seestern als flache Boden-Deko
function muschel(g,x,y,k,c,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k*.7);KU.pg(g,[[-1.6,3],[-6,-1],[-5,-5],[0,-7],[5,-5],[6,-1],[1.6,3]],c,'rgba(20,30,40,.6)',.6);for(const q of[-3.4,0,3.4])KU.li(g,[[0,2],[q,-5]],'rgba(255,255,255,.45)',.6);g.restore()}
function seestern(g,x,y,k,c){const p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?2.2:6;p.push([x+Math.cos(a)*q*k,y+Math.sin(a)*q*k*.6])}KU.pg(g,p,c,'rgba(40,10,10,.5)',.6)}
const KELP=[[-66,262,44],[-52,266,34],[9,97,26],[16,98,18],[197,97,20],[285,97,17],[332,97,24],[467,97,28],[474,98,19],[6,268,30],[474,268,32],[536,264,44],[550,268,32]],
 RITZE=[[36,122],[438,118],[70,252],[410,254],[188,100]];
// Zeichen der Bodenmitte (Kreis mit Radius 76, auch in der 2D-Arena)
ZEICHEN[0]=g=>{const{pg,li,el}=KU;el(g,0,0,77,77,'#0b2a36');kreis(g,74,'#b08a3a',4);el(g,0,0,71,71,'#15475a');kreis(g,52,'#2d7488',1.6);const p=[];for(let i=0;i<=96;i++){const a=i/96*6.283,q=61.5+Math.sin(a*16)*4;p.push([Math.cos(a)*q,Math.sin(a)*q])}li(g,p,'#3f93a8',2.2);
  el(g,0,0,50,50,'#113c4d');for(let i=0;i<8;i++){const a=i*.785+.39;el(g,Math.cos(a)*44,Math.sin(a)*44,2.4,2.4,'#b08a3a')}
  for(const[c,w]of[['#4a3814',7],['#d4b050',4]]){li(g,[[0,38],[0,-26]],c,w);li(g,[[-17,-20],[-16,-10],[-8,-4],[0,-3],[8,-4],[16,-10],[17,-20]],c,w)}for(const x of[-17,0,17])pg(g,[[x-5.4,-21],[x,-38],[x+5.4,-21]],'#d4b050','#4a3814',1)};
WKARTE[0]=g=>{const r=KU.rng(11),{pg,li,el,lg}=KU;
 g.fillStyle=lg(g,0,0,0,100,['#031a30','#063d5a','#0e6a7e']);g.fillRect(-90,0,660,100);KU.gl(g,240,4,230,'170,240,255',.42,96);
 // ferne Stadt im blauen Dunst
 for(let i=0;i<22;i++){const x=r()*660-90,h=26+r()*34,w=9+r()*12,c=i%2?'#0c4560':'#0a3b56';g.fillStyle=c;g.fillRect(x,96-h,w,h);if(r()<.5){g.beginPath();g.arc(x+w/2,96-h,w/2,Math.PI,0);g.fill()}else pg(g,[[x-1,96-h],[x+w/2,96-h-16],[x+w+1,96-h]],c);g.fillStyle='rgba(255,214,120,.5)';for(let j=0;j<3;j++)g.fillRect(x+2+r()*(w-4),92-r()*(h-6),1.2,1.8)}
 // Kuppel: links ganz, rechts oben weggebrochen (gezackter Ausschnitt)
 g.save();g.beginPath();[[-90,100],[-90,0],[262,0],[270,16],[284,9],[294,27],[310,20],[322,42],[340,34],[350,56],[374,50],[386,72],[570,66],[570,100]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();
 const bog=(rx,ry,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(240,104,rx,ry,0,Math.PI,0);g.stroke()};
 g.fillStyle='rgba(3,34,52,.5)';g.beginPath();g.ellipse(240,104,206,98,0,Math.PI,0);g.fill();
 for(const q of[164,112,52])bog(q,96,'#1b5367',4);for(const q of[163,111,51])bog(q,95,'#3f8497',1);
 g.strokeStyle='#1b5367';g.lineWidth=3;for(const y of[70,44]){const x=206*Math.sqrt(1-((104-y)/98)**2);g.beginPath();g.moveTo(240-x,y);g.lineTo(240+x,y);g.stroke()}
 bog(206,98,'#0b2b39',15);bog(206,98,'#2f7488',12);bog(210,102,'#69aebd',1.6);bog(200,92,'#b08a3a',1.8);
 for(let i=0;i<19;i++){const a=Math.PI*(1+i/18);li(g,[[240+Math.cos(a)*200,104+Math.sin(a)*92],[240+Math.cos(a)*212,104+Math.sin(a)*104]],'rgba(6,30,42,.6)',1)}g.restore();
 for(const[x,y,w,h,a]of[[308,46,10,7,.5],[338,64,8,6,-.4],[286,30,6,4,.9]])KU.stein(g,x,y,w,h,KMAT[0],a);
 // Rueckwand-Sockel und Bodenkante
 g.fillStyle=lg(g,0,84,0,98,['#2b6b7e','#143e4d']);g.fillRect(-90,86,660,12);li(g,[[-90,86],[570,86]],'#b08a3a',1.4);for(let x=-84;x<570;x+=19)li(g,[[x,88],[x,97]],'rgba(6,28,38,.5)',1);
 // Saeulen, jede anders hoch
 for(const[x,h,w,q]of[[-70,62,15,0],[-34,84,14,1],[26,74,15,1],[58,31,14,0],[192,52,12,0],[289,66,13,1],[322,24,13,0],[438,40,15,0],[462,76,14,1],[508,52,15,0],[546,84,14,1]])saeule(g,x,96,h,w,q,r);
 // gestuerzte Statue: Kopf, Dreizack und Hand ragen aus dem Sand
 KU.gl(g,128,95,66,'2,18,28',.6,12);li(g,[[78,92],[186,83]],'#0c2a36',4.4);li(g,[[78,92],[186,83]],'#c8a048',2.6);for(const d of[-7,0,7])li(g,[[178,84+d*.5],[186,83+d],[197,81+d]],'#e8c868',2);
 g.save();g.translate(130,78);g.rotate(-1.22);g.scale(.8,.8);koenig(g);g.restore();
 g.save();g.translate(88,95);g.rotate(-.2);pg(g,[[-6,2],[-5,-13],[-8,-21],[-5.4,-22],[-3,-15],[-3,-26],[-.4,-26],[0,-16],[2,-25],[4.4,-24],[3.4,-14],[6.4,-19],[8.4,-17],[5,-8],[5,2]],'#5a919f','#0c2a36',.9);li(g,[[-5,-4],[5,-4]],'#d4b050',2);g.restore();
 KU.thron(g,376,95,.46,0);
 // Tor: Bogensteine, Muschel im Scheitel, Licht aus der Tiefe
 for(let i=0;i<11;i++){const a=Math.PI*(1+i/10),b=Math.PI*(1+(i+1)/10)-.02;if(i<10)pg(g,[[240+Math.cos(a)*27,50+Math.sin(a)*27],[240+Math.cos(b)*27,50+Math.sin(b)*27],[240+Math.cos(b)*39,50+Math.sin(b)*37],[240+Math.cos(a)*39,50+Math.sin(a)*37]],i%2?'#3d7f93':'#56a0b2','#0a2732',.8)}
 for(const s of[-1,1])for(let i=0;i<4;i++)pg(g,[[240+s*27,50+i*12],[240+s*39,50+i*12],[240+s*(39+(i===3?3:0)),61.4+i*12],[240+s*27,61.4+i*12]],i%2?'#47899c':'#336f82','#0a2732',.8);
 pg(g,TORF,'#020d16','#b08a3a',1.8);KU.gl(g,240,92,28,'60,200,230',.5,40);
 g.save();g.translate(240,15);g.scale(1.6,1.5);muschel(g,0,0,1.3,'#e8c868');g.restore();el(g,240,17,2.4,2.4,'#dffcff');for(const s of[-1,1])li(g,[[240+s*12,17],[240+s*22,21],[240+s*31,29]],'#d4b050',1.8);
 for(const[x,y,n,c]of[[-48,98,10,'#c8466a'],[44,99,8,'#e07a3a'],[206,98,6,'#d05a7a'],[304,98,8,'#a050c0'],[424,99,8,'#c8466a'],[526,98,10,'#e07a3a']])coral(g,x,y,n,r()*.3-.15,4,c);
 // Mosaik in Ringen um die Mitte
 aufBoden(g,()=>{g.fillStyle='#163f4e';g.fillRect(-90,97,660,173);const T=['#225466','#1d4a5b','#265c6c','#1a4353','#205061'];
  for(let q=78,k=0;q<470;q+=13,k++){const n=Math.round(6.283*q/21),gold=k%6===1;for(let i=0;i<n;i++){const a=(i+(k%2)*.5)/n*6.283,b=a+6.283/n*.93,y=182+Math.sin(a)*q*.55;if(y<84||y>290)continue;const x=240+Math.cos(a)*q;if(x<-112||x>592||r()<.025)continue;
    const c=Math.cos,s=Math.sin,q2=q+11.8,wl=(Math.sin(a*12)+1)*.5;pg(g,[[240+c(a)*q,182+s(a)*q*.55],[240+c(b)*q,182+s(b)*q*.55],[240+c(b)*q2,182+s(b)*q2*.55],[240+c(a)*q2,182+s(a)*q2*.55]],gold&&r()<.8?(wl>.5?'#4d6250':'#3c5853'):T[r()*5|0])}}
  // Sandverwehungen mit Rippeln, Muscheln und Seesterne nur am Rand
  for(const[x,y,w,h,a]of[[30,262,110,20,.6],[452,264,116,22,.6],[-50,170,64,90,.6],[530,180,64,90,.6],[128,100,86,10,.75],[372,101,80,9,.7],[250,276,150,11,.45],[26,118,46,10,.4],[456,116,44,10,.4]])KU.gl(g,x,y,w,'186,166,120',a,h);
  g.globalAlpha=.3;for(const[x,y]of[[8,256],[40,262],[424,258],[462,262],[-60,220],[520,226],[118,104]])for(let i=0;i<3;i++)li(g,[[x-18,y+i*4],[x-6,y-1.6+i*4],[x+6,y+i*4],[x+18,y-1.6+i*4]],'#e8dcb0',.9);g.globalAlpha=1;
  for(const[x,y,k,c,a]of[[24,250,1.1,'#f0c8b0',.4],[60,264,.8,'#e8e0d0',-.5],[446,252,1,'#f0b0b8',-.3],[418,265,.8,'#f0e0c0',.5],[-40,240,1.3,'#e8d0c0',.2],[520,246,1.2,'#f0c8c8',-.2],[160,102,.7,'#e8dcc8',0],[344,103,.7,'#f0c8b0',.3]])muschel(g,x,y,k,c,a);
  for(const[x,y,k,c]of[[40,236,.9,'#d8704a'],[462,232,.9,'#c8506a'],[-64,200,1.1,'#d8704a'],[548,210,1.1,'#d09040']])seestern(g,x,y,k,c);
  for(const[a,b]of RITZE)if(b>104)li(g,[[a-9,b+2],[a-3,b-1],[a+2,b+1],[a+9,b-2]],'#061a24',1.5)});
 // Zeichen: Dreizack im Wellenkranz
 mitte(g,()=>ZEICHEN[0](g));
 // Waende ausserhalb und Seitentore
 KU.paar(g,(g,sd)=>{g.fillStyle=lg(g,0,0,-90,0,['rgba(16,52,66,.96)','rgba(5,20,28,.98)']);g.fillRect(-90,97,90,H-97);for(let y=112,k=0;y<H;y+=20,k++){li(g,[[-90,y],[-3,y]],'rgba(4,18,26,.8)',1.4);for(let x=-84+(k%2)*13;x<-4;x+=27)li(g,[[x,y],[x,y+20]],'rgba(4,18,26,.7)',1.2)}li(g,[[-1.5,97],[-1.5,H]],'#b08a3a',2.4);
  pg(g,[[-2,138],[14,141],[18,148],[18,214],[-2,216]],'#3d7f93','#0a2732',1);pg(g,[[-2,146],[10,147],[14,154],[14,210],[-2,210]],'#020d16','#b08a3a',1.2);KU.gl(g,2,182,14,'60,200,230',.55,30);coral(g,-20,262,11,.2,4,sd?'#a050c0':'#c8466a');coral(g,-58,268,12,-.1,5,sd?'#e07a3a':'#d05a7a');coral(g,20,217,5,.4,3,'#d05a7a')});
 vign(g,'rgba(0,10,25,.6)')};
const FISCH=KU.spr(12,8,6,4,g=>{KU.pg(g,[[-3,0],[-6,-3],[-5.4,0],[-6,3]],'#e8b860');KU.el(g,.6,0,4.2,2.1,'#ffd480');KU.el(g,.6,-.8,3.2,.8,'#fff2c8');KU.el(g,3,-.3,.6,.6,'#123')});
// Umriss eines Wals (Kopf rechts, rund 120 lang), k = Groesse
function wal(c,x,y,k,f,a,col){c.save();c.translate(x,y);c.scale(k*f,k);c.globalAlpha*=a;c.fillStyle=col;const s=Math.sin(tick*.025)*7;c.beginPath();c.moveTo(58,2);c.bezierCurveTo(52,-18,14,-21,-12,-13);c.bezierCurveTo(-30,-8,-44,-2+s*.5,-56,s);c.lineTo(-70,s-10);c.lineTo(-65,s+1);c.lineTo(-71,s+11);c.lineTo(-55,s+5);c.bezierCurveTo(-30,10,-2,15,14,14);c.lineTo(4,28);c.lineTo(22,14);c.bezierCurveTo(44,13,58,10,58,2);c.fill();c.restore()}
function schwarm(x,y,n,f,k,s){for(let i=0;i<n;i++){const a=KU.h(i,s),b=KU.h(s,i);FISCH.put(ctx,x-f*(a*46),y+(b-.5)*20+Math.sin(tick*.05+i*1.7)*2,Math.sin(tick*.05+i)*.12*f,1,.9)}}
// wogender Tang: ein Pfad je Farbe fuer alle Halme
function tang(L,cs,k=1){ctx.lineCap='round';for(let j=0;j<2;j++){ctx.strokeStyle=cs[j];ctx.lineWidth=j?1.2:3*k;ctx.beginPath();for(const[x,y,h]of L)for(let q=0;q<3;q++){const x0=x+(q-1)*4,hh=h*(1-q*.18);ctx.moveTo(x0,y);for(let i=1;i<=5;i++)ctx.lineTo(x0+Math.sin(tick*.03+i*.8+x*.3+q)*i*.9+(q-1)*i*.6,y-i*hh/5)}ctx.stroke()}}
// schraeg wandernde Lichtbahnen von oben
function strahlen(n,rgb,a,y1,v=.0016){ctx.save();ctx.fillStyle=`rgb(${rgb})`;for(let i=0;i<n;i++){const q=(i/n+tick*v/n)%1,x=-100+q*600,w=12+KU.h(i,3)*22;ctx.globalAlpha=a*Math.sin(q*Math.PI)*(.6+.4*Math.sin(tick*.02+i*2));ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w,0);ctx.lineTo(x+w+y1*.42,y1);ctx.lineTo(x+y1*.3,y1);ctx.fill()}ctx.restore()}
// aufsteigende Blasenketten aus festen Ritzen
function ketten(L,h){ctx.strokeStyle='rgba(205,247,255,.6)';ctx.lineWidth=.8;ctx.beginPath();L.forEach(([x,y],j)=>{for(let i=0;i<5;i++){const q=((tick+j*61)%260/260+i*.09)%1;if(q>.8)continue;const bx=x+Math.sin(tick*.05+i*2+j)*2.5,by=y-q*h,R=.8+i%3*.5;ctx.moveTo(bx+R,by);ctx.arc(bx,by,R,0,7)}});ctx.stroke()}
WLEBEN[0]=()=>{strahlen(5,'170,235,255',.085,215);
 {const f=(tick%1700)/1250;if(f<1)wal(ctx,-190+f*860,205-f*62,1.5,1,.15*Math.sin(f*Math.PI),'#00121e')}   // Walschatten gleitet ueber den Boden
 {const a=(tick*.35)%760-110,b=640-(tick*.27+300)%800;ctx.save();ctx.globalAlpha=.85;schwarm(a,62,9,1,1,1);ctx.scale(-1,1);schwarm(-b,78,7,1,1,2);ctx.restore()}
 tang(KELP,['#175c48','#3f9a70']);ketten(RITZE,86);drawBubbles()};

// ---------------------------------------------------------- 1 ASCHENREICH: Vulkanschmiede
const KETTE=[[-58,74,0],[18,46,1],[44,70,2],[160,40,3],[196,56,4],[304,30,5],[440,44,6],[474,66,7],[536,80,8]],
 LAVAF=[[-30,40,9],[330,50,8],[462,50,10],[548,50,9]];
const ZAHN=(R,n,c)=>KU.spr(R*2+8,R*2+8,R+4,R+4,g=>{const p=[];for(let i=0;i<n;i++)for(const[q,w]of[[-.32,R-3],[-.2,R+2],[.2,R+2],[.32,R-3]]){const a=(i+q)/n*6.283;p.push([Math.cos(a)*w,Math.sin(a)*w])}KU.pg(g,p,c[1],'#080404',1.2);kreis(g,R-5,c[0],1.4);KU.el(g,0,0,R*.62,R*.62,'#0c0605');for(let i=0;i<5;i++){const a=i*1.2566;KU.li(g,[[0,0],[Math.cos(a)*R*.66,Math.sin(a)*R*.66]],c[1],R*.17)}KU.el(g,0,0,R*.26,R*.26,c[0]);KU.el(g,0,0,R*.11,R*.11,'#080404')});
const RAD=[ZAHN(23,14,['#8a5a40','#4c3329']),ZAHN(13,9,['#9a6a44','#5a3c2e'])];
// Amboss (Mitte unten 0/0, rund 84 breit, 46 hoch)
function amboss(g){const{pg,li}=KU;pg(g,[[-30,0],[-25,-9],[-12,-13],[-10,-24],[12,-24],[14,-13],[27,-9],[32,0]],KU.lg(g,-30,0,32,0,['#5c4a46','#352926','#1a1311']),'#080404',1.2);
 pg(g,[[-52,-39],[-34,-46],[32,-46],[34,-28],[16,-23],[-14,-23],[-30,-30]],KU.lg(g,0,-46,0,-23,['#8a7872','#4a3a36','#241a18']),'#080404',1.2);li(g,[[-48,-40],[-33,-45],[31,-45]],'#c8a898',1.2);pg(g,[[16,-46],[21,-46],[21,-42],[16,-42]],'#120a08');li(g,[[-10,-28],[-2,-34],[8,-30]],'rgba(255,120,40,.7)',1.4)}
// Hammer, Kopf oben
function hammer(g){const{pg,li}=KU;li(g,[[0,0],[0,-40]],'#0c0605',6);li(g,[[0,0],[0,-40]],'#6a4630',4);pg(g,[[-15,-54],[15,-54],[17,-50],[17,-40],[15,-37],[-15,-37],[-17,-40],[-17,-50]],KU.lg(g,0,-54,0,-37,['#8c7a74','#463834','#221917']),'#080404',1.2);li(g,[[-9,-54],[-9,-37]],'#b8501a',2);li(g,[[9,-54],[9,-37]],'#b8501a',2)}
const niet=(g,L,c='#a07058')=>{for(const[x,y]of L){KU.el(g,x,y+.5,1.5,1.5,'#080404');KU.el(g,x-.2,y,1.1,1.1,c)}};
// Basalt-Sechsecke: Mitten als Liste, damit Platten und Adern zusammenpassen
const HEX=15,hexP=(x,y,q=1)=>[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+Math.PI/6;return[x+Math.cos(a)*HEX*q,y+Math.sin(a)*HEX*.6*q]});
const HEXM=(()=>{const L=[];for(let j=0;j<14;j++)for(let i=0;i<28;i++)L.push([-96+i*HEX*1.732+(j%2)*HEX*.866,102+j*HEX*.9]);return L})();
// Zeichen der Bodenmitte (Kreis mit Radius 76, auch in der 2D-Arena)
ZEICHEN[1]=g=>{const{pg,li,el}=KU;const p=[];for(let i=0;i<16;i++)for(const[q,w]of[[-.3,70],[-.2,78],[.2,78],[.3,70]]){const a=(i+q)/16*6.283;p.push([Math.cos(a)*w,Math.sin(a)*w])}pg(g,p,'#4a3027','#0a0403',2);kreis(g,66,'#8a4a2a',2.4);el(g,0,0,60,60,'#1d1210');kreis(g,60,'#0a0403',2);kreis(g,50,'#5c3424',1.6);for(let i=0;i<12;i++){const a=i*.5236;li(g,[[Math.cos(a)*51,Math.sin(a)*51],[Math.cos(a)*59,Math.sin(a)*59]],'#5c3424',2)}
  pg(g,[[0,-42],[10,-22],[22,-12],[20,12],[9,28],[0,32],[-9,28],[-20,12],[-18,-6],[-9,-16]],'#7a3616','#c2602a',2);pg(g,[[1,-16],[8,-2],[9,12],[0,23],[-9,12],[-7,0]],'#c8843c')};
WKARTE[1]=g=>{const r=KU.rng(23),{pg,li,el,lg}=KU;
 g.fillStyle=lg(g,0,0,0,98,['#120304','#3a0c06','#7a2408']);g.fillRect(-90,0,660,98);KU.gl(g,168,40,150,'255,110,30',.5,80);
 for(const[a,b,c,q]of[[-120,38,60,'#260a07'],[-10,52,150,'#2c0d08'],[250,44,420,'#240906'],[380,30,610,'#1e0805']])pg(g,[[a,98],[(a+c)/2-14,b+8],[(a+c)/2,b],[(a+c)/2+18,b+12],[c,98]],q);
 // Vulkan mit zwei Lavarinnen
 pg(g,[[72,98],[122,66],[148,44],[158,42],[167,46],[176,41],[188,45],[212,66],[262,98]],lg(g,72,0,262,0,['#4a2018','#2e120d','#170806']),'#100403',1);for(const a of[[[160,45],[154,58],[160,70],[148,84],[146,98]],[[176,44],[184,58],[180,72],[194,98]]]){li(g,a,'rgba(255,80,10,.35)',7);li(g,a,'#ff6a18',2.6);li(g,a,'#ffd070',.9)}el(g,167,44,11,3,'#ffb040');
 // Schmiedehalle: rechts Wand aus Eisenplatten mit Lavafaellen, links Pfeiler
 pg(g,[[286,98],[286,34],[300,24],[570,24],[570,98]],lg(g,0,24,0,98,['#2c1a15','#1c0f0c','#100706']),'#080303',1);for(let x=300;x<570;x+=36){li(g,[[x,26],[x,98]],'#0a0403',1.6);li(g,[[x+1.4,26],[x+1.4,98]],'rgba(180,90,50,.22)',.8)}niet(g,Array.from({length:30},(_,i)=>[304+i*9,30]),'#7a4a38');
 pg(g,[[-90,98],[-90,20],[-6,20],[4,32],[4,98]],lg(g,0,20,0,98,['#2c1a15','#100706']),'#080303',1);niet(g,Array.from({length:10},(_,i)=>[-84+i*9,26]),'#7a4a38');
 for(const[x,y,w]of LAVAF){pg(g,[[x-w/2-5,y-7],[x+w/2+5,y-7],[x+w/2+3,y+3],[x-w/2-3,y+3]],'#4c3329','#080404',1);g.fillStyle='#0a0302';g.fillRect(x-w/2-1,y,w+2,98-y);g.fillStyle=lg(g,0,y,0,96,['#ffc850','#ff7a1c','#d83c08']);g.fillRect(x-w/2,y,w,96-y);KU.gl(g,x,80,30,'255,110,30',.45,44)}
 // Traeger quer unter der Decke
 for(const[a,b,y]of[[-90,150,8],[282,570,10]]){g.fillStyle=lg(g,0,y,0,y+12,['#6a4838','#3a251e','#1c100d']);g.fillRect(a,y,b-a,12);g.fillStyle='#0a0403';g.fillRect(a,y+12,b-a,1.4);for(let x=a+8;x<b;x+=20)li(g,[[x,y+10],[x+10,y+2]],'rgba(10,4,3,.7)',2);niet(g,Array.from({length:Math.floor((b-a)/20)},(_,i)=>[a+4+i*20,y+3]))}
 // Achsen der Zahnraeder, Amboss, Thron
 el(g,366,66,30,30,'rgba(8,3,2,.65)');KU.gl(g,82,96,62,'0,0,0',.7,10);g.save();g.translate(84,96);g.scale(1.06,1.02);amboss(g);g.restore();g.save();g.translate(124,97);g.rotate(.5);g.scale(.8,.8);hammer(g);g.restore();
 KU.thron(g,420,95,.46,1);
 // Bodenkante aus Eisen mit schmaler Glutrinne
 g.fillStyle=lg(g,0,89,0,99,['#5a3c2e','#2a1814']);g.fillRect(-90,90,660,8);li(g,[[-90,90],[570,90]],'#8a5a40',1);g.fillStyle='#b83c0c';g.fillRect(-90,95.4,660,1.6);niet(g,Array.from({length:37},(_,i)=>[-84+i*18,92.8]));
 // Tor: Ofenmaul mit Fallgitter und Hammer
 pg(g,[[197,98],[205,36],[220,17],[260,17],[275,36],[283,98]],lg(g,197,0,283,0,['#6a4a3c','#3c2821','#1c110e']),'#080303',1.4);pg(g,[[203,98],[210,39],[222,22],[258,22],[270,39],[277,98]],null,'#a0542c',1.2);
 pg(g,[[213,98],[213,50],[219,36],[228,28],[252,28],[261,36],[267,50],[267,98]],'#070201','#b8501a',1.8);KU.gl(g,240,96,34,'255,100,20',.75,36);for(let i=0;i<6;i++){const x=217.5+i*9;pg(g,[[x-2.2,28+Math.abs(i-2.5)*4],[x+2.2,28+Math.abs(i-2.5)*4],[x+2.2,50],[x,57],[x-2.2,50]],'#3a2620','#080303',.8)}li(g,[[214,46],[266,46]],'#4c3329',2.6);
 g.save();g.translate(240,30);g.rotate(1.57);g.scale(.42,.5);g.translate(0,26);hammer(g);g.restore();niet(g,[[206,60],[204,78],[202,94],[274,60],[276,78],[278,94],[224,20],[256,20]]);
 // Basaltplatten
 aufBoden(g,()=>{g.fillStyle='#0d0706';g.fillRect(-90,97,660,173);const T=['#2d2320','#281e1b','#332824','#241a18','#2f2421'];for(const[x,y]of HEXM){const p=hexP(x,y,.95);pg(g,p,T[r()*5|0]);li(g,[p[3],p[4],p[5]],'rgba(255,190,150,.10)',1);li(g,[p[0],p[1],p[2]],'rgba(0,0,0,.4)',1);if(r()<.22)li(g,[[x-6,y-2],[x-1,y+1],[x+4,y-1]],'rgba(0,0,0,.35)',.8)}
  for(const[x,y,w,h]of[[20,268,90,18],[460,268,90,18],[84,101,70,8],[420,101,60,7],[-50,180,60,90],[530,180,60,90]])KU.gl(g,x,y,w,'10,6,5',.7,h);
  for(let i=0;i<40;i++){const L=r()<.5,x=(L?-80:400)+r()*160,y=236+r()*32;KU.el(g,x,y,1+r()*2.4,.8+r(),i%3?'#16100e':'#4a3a34')}});
 // Zeichen: Zahnkranz mit Flamme
 mitte(g,()=>ZEICHEN[1](g));
 // Seitenwaende: genietete Platten, Seitentore als Ofenluken
 KU.paar(g,(g,sd)=>{g.fillStyle=lg(g,0,0,-90,0,['rgba(52,32,25,.97)','rgba(10,4,3,.99)']);g.fillRect(-90,97,90,H-97);for(let y=134;y<H;y+=38){li(g,[[-90,y],[-3,y]],'#0a0403',1.8);li(g,[[-90,y+1.4],[-3,y+1.4]],'rgba(200,110,70,.2)',.8);niet(g,Array.from({length:8},(_,i)=>[-84+i*11,y-4]),'#6a4436')}li(g,[[-42,97],[-42,H]],'#0a0403',1.8);g.fillStyle=lg(g,-5,0,0,0,['#2a1814','#8a5a40']);g.fillRect(-5,97,5,H-97);
  pg(g,[[-2,136],[12,138],[19,150],[19,208],[12,217],[-2,218]],'#54382c','#080303',1.2);pg(g,[[-2,146],[9,147],[14,154],[14,204],[9,210],[-2,210]],'#070201','#b8501a',1.2);KU.gl(g,1,200,14,'255,100,20',.7,24);for(const y of[160,174,188])li(g,[[0,y],[14,y]],'#3a2620',2.2);niet(g,[[16,154],[16.5,178],[16,203]])});
 vign(g,'rgba(18,4,0,.6)')};
// Glutadern in den Fugen: eigene kleine Ebene, die sanft pulsiert. In der Kampfflaeche duenn, zum Rand hin staerker
let GLUTB=null;function glutBild(){if(GLUTB)return GLUTB;const b=document.createElement('canvas');b.width=1320;b.height=H*2;b._ss=2;const g=b.getContext('2d');g.scale(2,2);g.translate(90,0);const r=KU.rng(57);
 aufBoden(g,()=>{for(let i=0;i<46;i++){let[x,y]=HEXM[r()*HEXM.length|0],k=r()*6|0,p=hexP(x,y);const L=[p[k]];for(let s=0;s<3+r()*4;s++){k=(k+1)%6;L.push(p[k]);if(r()<.45){const q=p[k],n=HEXM.find(([a,b])=>(a!==x||b!==y)&&hexP(a,b).some(v=>Math.abs(v[0]-q[0])<1.5&&Math.abs(v[1]-q[1])<1.5));if(n){[x,y]=n;p=hexP(x,y);k=p.findIndex(v=>Math.abs(v[0]-q[0])<1.5&&Math.abs(v[1]-q[1])<1.5)}}}
   const m=L[L.length>>1],d=Math.hypot((m[0]-240)/230,(m[1]-182)/80);if(d<.5)continue;g.globalAlpha=clamp(d*.8,.25,1);KU.li(g,L,'rgba(200,60,14,.28)',4);KU.li(g,L,'#b8480f',1.3);if(d>1)KU.li(g,L,'#f0a050',.5)}},100);return GLUTB=b}
// fliessende Lava in einer Rinne: helle Streifen wandern nach unten
function lavaFluss(L,y1){ctx.save();for(let k=0;k<2;k++){ctx.fillStyle=k?'#fff0a0':'#b82c06';ctx.globalAlpha=k?.75:.5;ctx.beginPath();for(const[x,y,w]of L)for(let i=0;i<4;i++){const h=y1-y,q=((tick*.006+i/4+k*.13+KU.h(x,i)*.1)%1),hh=h*.16;ctx.rect(x-w/2+KU.h(i,x+k)*(w-2.4),y+q*(h-hh),1.2+KU.h(x,i+k)*1.4,hh)}ctx.fill()}ctx.restore()}
// haengende Ketten, pendeln leicht: [x, Laenge, Phase], y0 = Aufhaengung
function kettenHang(L,y0,k=1){for(let j=0;j<2;j++){ctx.strokeStyle=j?'#8a6a5a':'#0c0605';ctx.lineWidth=(j?1:2.6)*k;ctx.beginPath();for(const[x,n,f]of L){const a=Math.sin(tick*.018+f*1.9)*.07;for(let d=0,i=0;d<n;d+=5.4*k,i++){const X=x+Math.sin(a)*d+Math.sin(tick*.018+f*1.9-d*.02)*d*.012,Y=y0+d,w=(i%2?.7:2)*k;ctx.moveTo(X+w,Y+3*k);ctx.ellipse(X,Y+3*k,w,3.4*k,0,0,7)}}ctx.stroke()}}
// Schmelztiegel am Haken, Ausguss rechts unten; Ursprung = Aufhaengung
const TIEGEL=KU.spr(40,52,20,2,g=>{const{pg,li,el}=KU;li(g,[[-13,24],[0,4],[13,24]],'#0c0605',4);li(g,[[-13,24],[0,4],[13,24]],'#7a5a4a',2);pg(g,[[-15,22],[15,22],[18,20],[16,28],[11,42],[-11,42],[-15,28]],KU.lg(g,-15,0,16,0,['#7a5a4c','#402c25','#1c110e']),'#080303',1.2);el(g,0,22.5,14,3,'#ff8a24');el(g,0,22.5,10,1.8,'#ffe080');li(g,[[-14,31],[14,31]],'#a0542c',1.6)});
function glutFunken(n,y0,h){ctx.save();for(let k=0;k<2;k++){ctx.fillStyle=k?'#ffd070':'#ff8a30';ctx.globalAlpha=k?.8:.6;ctx.beginPath();for(let i=k;i<n;i+=2){const x=(i*53+tick*.2*(i%3+1))%680-100+Math.sin(tick*.03+i)*5,y=y0-((i*37+tick*(.4+(i%4)*.16))%h),s=.8+i%3*.4;ctx.rect(x,y,s,s)}ctx.fill()}ctx.restore()}
// Ausbruch: etwa alle 25 Sekunden fliegen gluehende Brocken aus dem Krater (nur im Hintergrund)
function ausbruch(x,y,k,per=1500){const t=tick%per;if(t>260)return;const q=t/260,a=Math.sin(Math.min(1,q*3)*1.57)*(1-q);KU.gl(ctx,x,y,64*k,'255,120,30',a*.9,50*k);for(let i=0;i<5;i++)KU.gl(ctx,x+Math.sin(i*2+t*.01)*9*k+t*.06,y-(t*.13+i*5)*k,(9+i*2+t*.05)*k,'70,40,34',.5*(1-q));
 for(let j=0;j<2;j++){ctx.fillStyle=j?'#ffe090':'#ff6a18';ctx.beginPath();for(let i=0;i<14;i++){const s=t-i*9;if(s<0||s>80)continue;const vx=(KU.h(i,4)-.5)*1.5,vy=-1.1-KU.h(i,5)*.9,X=x+vx*s*k,Y=y+(vy*s+.019*s*s)*k,w=(j?.7:1.5)*k;ctx.moveTo(X+w,Y);ctx.arc(X,Y,w,0,7)}ctx.fill()}}
WLEBEN[1]=()=>{ausbruch(167,43,.62);lavaFluss(LAVAF,95);const a=tick*.006;RAD[0].put(ctx,366,64,a);RAD[1].put(ctx,397,43,-a*14/9+.2);
 const s=Math.sin(tick*.016)*.05;ctx.save();ctx.translate(304,20);ctx.rotate(s);kettenHang([[0,16,5]],0);TIEGEL.put(ctx,0,14);ctx.restore();KU.gl(ctx,304,42,20,'255,140,40',.35+.1*Math.sin(tick*.07),12);
 kettenHang(KETTE.filter(k=>k[2]!==5),18);ctx.save();ctx.globalAlpha=.42+.22*Math.sin(tick*.03);ctx.drawImage(glutBild(),-90,0);ctx.restore();glutFunken(36,274,270)};

// ---------------------------------------------------------- 2 EISKRONE: offener Frostgipfel, keine Halle
// Berg mit Licht- und Schattenseite und gezackter Schneegrenze
function berg(g,x,y,w,h,r,c){const{pg}=KU,k=w*(r()-.5)*.16;pg(g,[[x-w/2,y],[x-w*.26,y-h*.52],[x-w*.18,y-h*.5],[x+k,y-h],[x+w*.16,y-h*.56],[x+w*.24,y-h*.5],[x+w/2,y]],c[1]);pg(g,[[x+k,y-h],[x+w*.16,y-h*.56],[x+w*.24,y-h*.5],[x+w/2,y],[x+w*.06,y],[x+k+w*.02,y-h*.4],[x+k-w*.03,y-h*.7]],c[2]);
 pg(g,[[x+k,y-h],[x+k-w*.1,y-h*.72],[x+k-w*.06,y-h*.66],[x+k-w*.04,y-h*.74],[x+k-w*.01,y-h*.6],[x+k+w*.03,y-h*.72],[x+k+w*.06,y-h*.62],[x+k+w*.09,y-h*.72]],c[0])}
// Eisblock mit eingefrorenem Krieger: Mitte unten 0/0, rund 34 breit, 60 hoch. v = Haltung
function eiskrieger(g,v){const{pg,li,el}=KU,d='rgba(20,48,76,.82)';KU.gl(g,0,-26,34,'190,236,255',.5,42);
 pg(g,[[-17,0],[-19,-30],[-13,-52],[-4,-60],[8,-57],[16,-44],[19,-18],[16,0]],KU.lg(g,-18,0,18,0,['#b6e2f6','#7fb6d6','#4d86ac']),'#1c4362',1);
 pg(g,[[-8,0],[-7,-16],[-9,-30],[-6,-37],[6,-37],[9,-30],[7,-16],[8,0],[2,0],[0,-13],[-2,0]],d);el(g,0,-42,5,6,d);
 if(v===0){pg(g,[[-5,-44],[-9,-53],[-2,-47],[2,-47],[9,-53],[5,-44]],d);li(g,[[7,-34],[12,-42],[9,-50]],d,3);li(g,[[9,-48],[2,-58]],d,2)}else if(v===1){el(g,-9,-24,6.4,8,d);li(g,[[8,-33],[12,-22]],d,3);li(g,[[12,-2],[12,-46]],d,1.6)}else{pg(g,[[-5,-45],[0,-55],[5,-45]],d);li(g,[[-7,-34],[-1,-24],[7,-34]],d,3);li(g,[[0,-26],[0,-2]],d,2.2)}
 for(const s of[-1,1])el(g,s*1.8,-42,.9,.7,'#bff4ff');pg(g,[[-19,-30],[-13,-52],[-4,-60],[-8,-34],[-12,-6],[-17,0]],'rgba(255,255,255,.34)');pg(g,[[8,-57],[16,-44],[19,-18],[12,-30]],'rgba(255,255,255,.2)');li(g,[[-4,-60],[0,-46],[-3,-30],[4,-14]],'rgba(255,255,255,.55)',.9);li(g,[[-19,-30],[-13,-52],[-4,-60],[8,-57],[16,-44]],'#f4fcff',1.4);
 for(const[a,w]of[[-14,11],[0,13],[13,11]])el(g,a,0,w,3.6,'#eef8ff');el(g,0,-58.6,7,2,'#fff')}
const BANNER=[[24,22,34,'#7a2438'],[186,30,26,'#2c4a7e'],[318,26,30,'#7a2438'],[470,34,26,'#2c4a7e'],[-52,18,40,'#2c4a7e'],[532,20,38,'#7a2438']];   // x, oben, Laenge, Farbe
const SCHW=[[-60,206],[-40,262],[18,262],[462,264],[520,250],[536,170]];
// Zeichen der Bodenmitte (Kreis mit Radius 76, auch in der 2D-Arena)
ZEICHEN[2]=g=>{const{pg,li,el}=KU;el(g,0,0,78,78,'#223f5e');kreis(g,74,'#6d93b2',2.4);el(g,0,0,71,71,'#33567a');kreis(g,66,'#24425f',1.4);for(const[c,w]of[['#1c3854',5.4],['#6f9aba',2.6]]){for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6,C=Math.cos(a),S=Math.sin(a),q=(u,v)=>[C*u-S*v,S*u+C*v];li(g,[[0,0],q(60,0)],c,w);li(g,[q(50,-11),q(38,0),q(50,11)],c,w);li(g,[q(31,-8),q(21,0),q(31,8)],c,w)}}
  pg(g,[[-19,13],[-22,-15],[-10,-3],[0,-22],[10,-3],[22,-15],[19,13]],'#6b96b6','#1c3854',2);for(const x of[-10,0,10])el(g,x,6,2.2,2.2,'#2c5474')};
WKARTE[2]=g=>{const r=KU.rng(31),{pg,li,el,lg}=KU;
 g.fillStyle=lg(g,0,0,0,98,['#040a22','#102a58','#3a6c9c','#8db8d4']);g.fillRect(-90,0,660,98);for(let i=0;i<90;i++){g.globalAlpha=.25+r()*.6;el(g,r()*660-90,r()*54,.35+r()*.5,.35+r()*.5,'#fff')}g.globalAlpha=1;
 for(const[x,w,h]of[[-60,190,60],[70,170,50],[190,150,58],[330,190,52],[450,170,64],[560,160,54]])berg(g,x,99,w,h,r,['#b8d4e6','#5f88ac','#436a90']);KU.gl(g,240,98,330,'190,224,244',.5,22);
 for(const[x,w,h]of[[-20,150,36],[128,170,42],[300,130,34],[402,190,44],[530,140,36]])berg(g,x,100,w,h,r,['#f2faff','#9dc2da','#6c97b8']);
 // Schneegrat statt Mauer
 const K=KU.grat(r,-90,570,10,89,85,94,6);pg(g,[...K,[570,112],[-90,112]],lg(g,0,84,0,110,['#ffffff','#d2e8f4','#8cb2cc']));
 for(const[x,h,w,a]of[[2,30,9,-.1],[84,22,8,.14],[204,16,7,-.2],[282,18,8,.24],[352,24,9,-.12],[452,20,8,.2],[498,40,13,-.08],[-76,34,12,.12]]){g.save();g.translate(x,97);g.rotate(a);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[w*.34,-h*.62],[w/2,0]],'#86bbd8','#3a6a8c',.7);pg(g,[[-w/2,0],[-w*.4,-h*.7],[0,-h],[-w*.06,0]],'#dff4ff');g.restore()}
 for(const[x,y,k,v]of[[62,98,.92,0],[398,99,1,1],[438,97,.74,2],[-30,99,1,2],[512,99,.95,0]]){g.save();g.translate(x,y);g.scale(k,k);eiskrieger(g,v);g.restore()}
 KU.thron(g,134,96,.48,2);for(const[x,y]of BANNER){li(g,[[x,97],[x,y-5]],'#14283c',3.4);li(g,[[x,97],[x,y-5]],'#7a6a58',1.8);li(g,[[x-2,y],[x+20,y]],'#14283c',2.6);li(g,[[x-2,y],[x+20,y]],'#8a7862',1.2);pg(g,[[x-2.4,y-4],[x,y-11],[x+2.4,y-4]],'#dff4ff','#14283c',.7);el(g,x,97,8,2.6,'#f4fbff')}
 // Tor: zwei Eiszaehne, die sich gegeneinander lehnen
 const L=[[192,99],[197,70],[203,44],[214,24],[229,9],[236,4],[238,23],[224,29],[216,40],[213,56],[213,99]],R=[[288,99],[286,66],[280,40],[268,20],[252,12],[242,16],[242,23],[256,28],[264,38],[267,52],[267,99]];
 pg(g,TORF,'#06172c');KU.gl(g,240,94,30,'120,210,255',.6,44);pg(g,L,lg(g,192,0,238,0,['#e6f7ff','#8ec4e2','#4c86ae']),'#1c4362',1.2);pg(g,R,lg(g,242,0,288,0,['#a9d6ee','#6ba4c8','#356a90']),'#1c4362',1.2);
 li(g,[[200,94],[204,66],[211,42],[224,22],[235,8]],'#ffffff',1.6);li(g,[[206,97],[208,70],[214,44]],'rgba(40,90,130,.6)',1);li(g,[[280,96],[277,64],[270,40],[258,22]],'rgba(255,255,255,.65)',1.2);li(g,[[274,97],[272,70],[266,44]],'rgba(30,70,105,.6)',1);
 for(const[x,y,h]of[[219,36,11],[226,28,15],[233,25,9],[244,24,14],[251,27,10],[259,33,13],[264,42,8]])pg(g,[[x-2,y],[x+2,y],[x+.3,y+h]],'#dff4ff','#4c86ae',.5);for(const[x,w]of[[198,15],[282,16]])el(g,x,98,w,4,'#f4fbff');
 // Eisflaeche: grosse Schollen, gespiegelte Berge, tiefe Risse
 aufBoden(g,()=>{g.fillStyle=lg(g,0,97,0,H,['#5c83a4','#42658a','#345373']);g.fillRect(-90,100,660,170);const G=[],nx=16,ny=9;for(let j=0;j<=ny;j++){G.push([]);for(let i=0;i<=nx;i++)G[j].push([-112+i*44+(j%2)*20+(r()-.5)*26,98+j*j*.9+j*13+(r()-.5)*11])}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=[G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]];pg(g,p,['rgba(190,225,250,.04)','rgba(190,225,250,.07)','rgba(10,34,72,.1)','rgba(10,34,72,.17)'][r()*4|0]);li(g,[p[0],p[1],p[2]],'rgba(30,66,104,.28)',1.5);li(g,[[p[0][0],p[0][1]+1],[p[1][0],p[1][1]+1]],'rgba(200,230,250,.15)',.8)}
  for(const[x,w,h]of[[-20,150,70],[128,170,84],[300,130,66],[402,190,86],[530,140,70]])pg(g,[[x-w/2,100],[x+w/2,100],[x+4,100+h]],'rgba(200,228,250,.05)');pg(g,[[200,100],[280,100],[268,164],[212,164]],'rgba(40,120,190,.12)');
  for(let i=0;i<30;i++){const x=r()*660-90,y=108+r()*156,w=8+r()*22;li(g,[[x,y],[x+w,y-w*.22]],'rgba(200,230,250,.07)',1+r()*1.6)}
  for(let i=0;i<9;i++){const a=i*.698+.3;let x=240+Math.cos(a)*82,y=182+Math.sin(a)*46;const p=[[x,y]];for(let s=0;s<7;s++){x+=Math.cos(a+(r()-.5)*1.3)*26;y+=Math.sin(a+(r()-.5)*1.3)*13;p.push([x,y]);if(s===3)li(g,[[x,y],[x+(r()-.5)*36,y+(r()-.3)*14]],'rgba(28,66,106,.5)',1)}li(g,p.map(([a,b])=>[a,b+1]),'rgba(170,205,230,.2)',1.2);li(g,p,'rgba(14,42,78,.6)',1.3)}KU.gl(g,240,184,236,'10,32,68',.34,92);
  for(const[x,y,w,h]of[[20,266,86,20],[460,268,90,22],[-50,180,56,96],[530,170,56,96],[60,102,90,9],[420,103,90,10],[240,274,130,9]]){KU.gl(g,x,y,w,'244,251,255',.95,h);KU.gl(g,x-w*.2,y+h*.2,w*.7,'255,255,255',.8,h*.6)}
  for(const[x,y,w]of[[96,112,15],[372,113,16],[22,132,12],[460,130,12],[92,262,16],[392,262,15]])el(g,x,y,w,w*.24,'rgba(240,249,255,.6)')});
 // Zeichen: Frostkrone, in das Eis geritzt
 mitte(g,()=>ZEICHEN[2](g));
 // Rand: Eisklippen mit Schneekappe, Seitentore als Eishoehlen
 KU.paar(g,g=>{g.fillStyle=lg(g,0,0,-90,0,['rgba(108,152,184,.97)','rgba(34,66,98,.98)']);g.fillRect(-90,97,90,H-97);for(let i=0;i<9;i++){const x=-86+i*10,y=100+r()*30;pg(g,[[x,y],[x+9,y+r()*16],[x+6,H],[x-3,H]],r()<.5?'rgba(255,255,255,.12)':'rgba(16,44,78,.22)')}pg(g,[[-90,96],[0,96],[0,106],[-7,112],[-15,105],[-28,115],[-40,106],[-55,114],[-70,105],[-90,112]],'#f0f9ff');li(g,[[-1.5,104],[-1.5,H]],'#e0f2fc',2.4);
  pg(g,[[-2,134],[9,139],[18,152],[20,182],[17,206],[8,217],[-2,220]],'#9dcbe4','#1c4362',1.2);pg(g,[[-2,146],[8,149],[14,160],[14,202],[8,210],[-2,210]],'#06172c');KU.gl(g,2,184,14,'120,210,255',.55,30);for(const[x,h]of[[2,15],[6.5,20],[11,12]])pg(g,[[x-1.8,147+x*.6],[x+1.8,148+x*.6],[x,147+h]],'#e8f8ff');el(g,8,217,13,4,'#f6fcff')});
 vign(g,'rgba(4,16,40,.5)')};
// Polarlicht: gemerkte Farbstreifen, nebeneinander auf einer Welle
const POLAR=['110,255,180','120,215,255','190,130,255'].map(c=>KU.spr(8,60,0,0,g=>{const q=g.createLinearGradient(0,0,0,60);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.55,`rgba(${c},.5)`);q.addColorStop(.8,`rgba(${c},.85)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,8,60)}));
function polarlicht(y,h,al=1){ctx.save();ctx.globalCompositeOperation='lighter';for(let b=0;b<3;b++)for(let x=-OX-8;x<W+OX;x+=12){const u=x*.013+b*2.1,w=Math.sin(u+tick*.006)*.5+Math.sin(u*2.3-tick*.009)*.3,a=(.5+.5*Math.sin(x*.03+tick*.011*(b%2?1:-1)+b*2))*(.55+.45*Math.sin(x*.11+b*5+tick*.02));ctx.globalAlpha=al*.42*a;ctx.drawImage(POLAR[b],x,y+b*h*.16+w*h*.3,12.4,h*(.8+w*.3))}ctx.restore()}
// zerrissene Fahne im Wind, haengt an einer Querstange
function fahne(x,y,len,c,i,k=1){const wi=Math.sin(tick*.012+i)*.5+.9,n=6,P=[],Q=[];for(let j=0;j<=n;j++){const q=j/n,d=Math.sin(tick*.07+i*2-q*4)*q*4*wi*k+q*q*9*wi*k;P.push([x+2*k+d,y+q*len]);Q.push([x+18*k+d*1.15,y+q*len*(j===n?.8:1)])}const E=P[n],F=Q[n];
 KU.pg(ctx,[...P,[E[0]+4*k,E[1]-len*.16],[E[0]+7*k,E[1]+len*.05],[E[0]+11*k,E[1]-len*.2],...Q.reverse()],c,'rgba(6,14,26,.7)',.8);const M=P[2],m=x+10*k+(M[0]-x-2*k),my=y+len*.4;KU.pg(ctx,[[m-5*k,my+4*k],[m-6*k,my-4*k],[m-2.5*k,my-1*k],[m,my-5.5*k],[m+2.5*k,my-1*k],[m+6*k,my-4*k],[m+5*k,my+4*k]],'rgba(240,230,200,.85)')}
// Schnee mit Boeen: die Boe schiebt alles schneller nach rechts und zieht Streifen
function schnee(n,h=H){const b=Math.max(0,Math.sin(tick*.0062))**4,wx=tick*.4+Math.sin(tick*.0031)*110;ctx.save();ctx.fillStyle='#fff';for(let k=0;k<3;k++){ctx.globalAlpha=.4+k*.2;ctx.beginPath();for(let i=k;i<n;i+=3){const x=((i*61+Math.sin(tick*.01+i)*18+wx*(.7+k*.3))%680+680)%680-100,y=(i*29+tick*(.45+k*.28))%(h+10)-6,s=.8+k*.45;ctx.rect(x,y,s+b*5,s)}ctx.fill()}
 if(b>.05){ctx.fillStyle='#f4fbff';for(let i=0;i<7;i++){const x=((i*131+tick*4.2)%840)-180,y=(112+i*23)%(h-4);ctx.globalAlpha=b*.16;ctx.beginPath();ctx.ellipse(x,y,70+i%3*20,2.6+i%2*1.4,-.04,0,7);ctx.fill()}}ctx.restore()}
// ferner Wyrm: schlaengelnder Leib mit schlagenden Schwingen, nur ein Schattenriss
function wyrm(x,y,k,f,al){ctx.save();ctx.translate(x,y);ctx.scale(k*f,k);ctx.globalAlpha*=al;ctx.fillStyle='#16305a';ctx.beginPath();for(let i=0;i<17;i++){const q=i/16,X=-i*3.4,Y=Math.sin(tick*.06-i*.5)*3.2*q+Math.sin(i*.4)*1.4,R=3.3*(1-q*.86)*(i===1||i===2?.8:1);ctx.moveTo(X+R,Y);ctx.arc(X,Y,R,0,7)}ctx.fill();const w=Math.sin(tick*.09);
 for(const s of[0,1])KU.pg(ctx,[[-12,-1],[-15-s*4,-12-w*9+s*3],[-27-s*5,-15-w*14+s*3],[-25-s*3,-8-w*7+s*2],[-31,-5-w*5],[-25,-1]],'#16305a');KU.pg(ctx,[[1,-2.6],[8,-.6],[7.4,1.2],[1,2.4]],'#16305a');KU.pg(ctx,[[-1,-2.4],[-6,-7],[1.4,-3]],'#16305a');ctx.restore()}
WLEBEN[2]=()=>{polarlicht(-6,46,.9);{const t=tick%2100/1500;if(t<1)wyrm(-110+t*720,44-Math.sin(t*3.14)*12,.8,1,.8)}
 BANNER.forEach(([x,y,l,c],i)=>fahne(x,y,l,c,i));ctx.save();for(const[x,y]of SCHW){const p=.5+.5*Math.sin(tick*.05+x);ctx.globalAlpha=p*.9;KU.li(ctx,[[x-3*p,y],[x+3*p,y]],'#fff',.8);KU.li(ctx,[[x,y-3*p],[x,y+3*p]],'#fff',.8)}ctx.restore();schnee(66)};

// ---------------------------------------------------------- 3 TOTENWALD: verfluchter Hain
// Knorriger Ast, verzweigt sich selbst
function ast(g,x,y,l,a,d,c,r){if(d<.7||l<3)return;const b=a+(r()-.5)*.5,x1=x+Math.sin(a)*l*.5,y1=y-Math.cos(a)*l*.5,x2=x1+Math.sin(b)*l*.5,y2=y1-Math.cos(b)*l*.5;KU.li(g,[[x,y],[x1,y1],[x2,y2]],c,d);ast(g,x2,y2,l*.74,b-.5-r()*.3,d*.62,c,r);ast(g,x2,y2,l*.7,b+.45+r()*.3,d*.6,c,r);if(r()<.4)ast(g,x1,y1,l*.5,b+(r()<.5?-1:1),d*.45,c,r)}
// Baum mit Gesicht: y = Boden, h = Stammhoehe, w = Breite. Gibt [x, y, Groesse] der Augen zurueck, sie leuchten in augen()
function baum(g,x,y,h,w,r,c=['#5a4430','#34261a','#17100a'],ges=1){const{pg,li,el}=KU,k='#080604',n=r()*8-4;
 for(const[a,l,d]of[[-.75,h*.42,w*.3],[-.2,h*.5,w*.34],[.3,h*.46,w*.32],[.85,h*.4,w*.28]])ast(g,x+n+a*w*.35,y-h*.9,l,a,d,c[2],r);
 pg(g,[[x-w*1.15,y+3],[x-w*.62,y-5],[x-w*.5,y-h*.3],[x-w*.36+n*.5,y-h*.62],[x-w*.5+n,y-h],[x+w*.5+n,y-h],[x+w*.4+n*.5,y-h*.6],[x+w*.56,y-h*.28],[x+w*.7,y-5],[x+w*1.2,y+3],[x+w*.5,y+1],[x+w*.2,y+4],[x-w*.2,y+1],[x-w*.6,y+4]],KU.lg(g,x-w*.6,0,x+w*.6,0,c),k,1);
 for(let i=0;i<6;i++){const q=x-w*.4+i*w*.16;li(g,[[q,y-4],[q+r()*2-1,y-h*.35],[q+n*.5,y-h*.65],[q+n,y-h*.95]],i%2?'rgba(0,0,0,.4)':'rgba(150,120,80,.22)',.9)}
 if(!ges)return;const fy=y-h*.58,fx=x+n*.4,s=w/24;for(const q of[-1,1]){pg(g,[[fx+q*2*s,fy],[fx+q*5*s,fy-4.4*s],[fx+q*9.4*s,fy-3*s],[fx+q*8*s,fy+2*s],[fx+q*4*s,fy+3*s]],k);li(g,[[fx+q*1.6*s,fy-3*s],[fx+q*10*s,fy-7*s]],c[0],1.8*s)}
 const aug=[fx,fy,s];pg(g,[[fx-1*s,fy+3*s],[fx+1*s,fy+3*s],[fx+2*s,fy+8*s],[fx-2*s,fy+8*s]],c[2]);pg(g,[[fx-8*s,fy+11*s],[fx-4*s,fy+13*s],[fx-2*s,fy+11.4*s],[fx,fy+13.6*s],[fx+3*s,fy+11.4*s],[fx+8*s,fy+10.6*s],[fx+6*s,fy+18*s],[fx+2*s,fy+16.4*s],[fx-1*s,fy+19*s],[fx-5*s,fy+17*s]],k);return aug}
function grab(g,x,y,k,art,a=0){const{pg,li,el}=KU,c=KU.lg(g,-9,0,9,0,['#78847a','#4c574f','#2a322d']);g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);
 if(art===0){g.beginPath();g.moveTo(-9,2);g.lineTo(-9,-15);g.arc(0,-15,9,Math.PI,0);g.lineTo(9,2);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#0c110d';g.lineWidth=1;g.stroke();li(g,[[0,-19],[0,-9]],'#1c241e',1.6);li(g,[[-3.4,-16],[3.4,-16]],'#1c241e',1.6)}
 else if(art===1){pg(g,[[-3,2],[-3,-12],[-10,-12],[-10,-18],[-3,-18],[-3,-27],[3,-27],[3,-18],[10,-18],[10,-12],[3,-12],[3,2]],c,'#0c110d',1);li(g,[[-2,-26],[-2,0]],'rgba(255,255,255,.2)',.8)}
 else{pg(g,[[-9,2],[-9,-20],[-4,-23],[0,-17],[3,-22],[9,-13],[9,2]],c,'#0c110d',1);li(g,[[-5,-12],[5,-12]],'#1c241e',1);li(g,[[-5,-8],[3,-8]],'#1c241e',1)}
 el(g,-3,1.6,10,2.6,'#2c3a1c');el(g,-5,-1,4,2,'#4d6a2a');g.restore()}
function netz(g,x,y,R,a0,a1){const A=[0,1,2,3,4].map(i=>a0+(a1-a0)*i/4);for(const a of A)KU.li(g,[[x,y],[x+Math.cos(a)*R,y+Math.sin(a)*R]],'rgba(220,232,224,.4)',.6);for(let q=.3;q<1;q+=.22)KU.li(g,A.flatMap((a,i)=>i<4?[[x+Math.cos(a)*R*q,y+Math.sin(a)*R*q],[x+Math.cos((a+A[i+1])/2)*R*q*.86,y+Math.sin((a+A[i+1])/2)*R*q*.86]]:[[x+Math.cos(a)*R*q,y+Math.sin(a)*R*q]]),'rgba(220,232,224,.36)',.5)}
const LATERNE=KU.spr(16,30,8,1,g=>{const{pg,li,el}=KU;li(g,[[0,0],[0,9]],'#0a0806',1.2);g.strokeStyle='#4a3a2a';g.lineWidth=1.2;g.beginPath();g.arc(0,11,3,Math.PI,0);g.stroke();pg(g,[[-5.4,14],[0,9.4],[5.4,14]],'#3a2c20','#0a0806',.8);pg(g,[[-4.4,14],[4.4,14],[3.6,24],[-3.6,24]],'#d8f07a');KU.gl(g,0,19,6,'255,255,220',1);for(const x of[-4,0,4])li(g,[[x,14],[x*.82,24]],'#2a2018',1);pg(g,[[-4.6,24],[4.6,24],[3,26.6],[-3,26.6]],'#3a2c20','#0a0806',.8)});
const LAMPE=[[70,40,0],[186,52,1],[300,50,2],[410,44,3],[-34,44,4],[524,46,5]],   // Laternen: Aufhaengung x, y, Phase
 AUGEN=[[146,80,.4,4],[345,66,.42,5],[16,76,.4,6],[478,84,.36,7]];   // Augenpaare im Dunkeln: x, y, Groesse, Phase; die der Baeume kommen beim Malen dazu
function augen(L){ctx.fillStyle='#d8ff7a';ctx.beginPath();for(const[x,y,s,f]of L){const t=(tick+f*173)%(230+f*37),q=t<10?Math.abs(5-t)/5:1;for(const d of[-1,1]){ctx.moveTo(x+d*5.6*s+1.6*s,y-.6*s);ctx.ellipse(x+d*5.6*s,y-.6*s,1.6*s,Math.max(.15,1.2*s*q),0,0,7)}}ctx.fill()}
function laternen(L,k=1){for(const[x,y,f]of L){const a=Math.sin(tick*.022+f*1.8)*.16;KU.gl(ctx,x-Math.sin(a)*19*k,y+19*k,30*k,'200,240,110',.42+.06*Math.sin(tick*.17+f*3));LATERNE.put(ctx,x,y,a,k)}}
// Zeichen der Bodenmitte (Kreis mit Radius 76, auch in der 2D-Arena)
ZEICHEN[3]=g=>{const{pg,li,el}=KU;el(g,0,0,79,79,'rgba(8,11,6,.7)');el(g,0,0,64,64,'#20281a');for(let i=0;i<14;i++){const a=i*6.283/14,q=.2,R=70,c=Math.cos,s=Math.sin;pg(g,[[c(a-q)*(R-8),s(a-q)*(R-8)],[c(a-q*.94)*(R+7),s(a-q*.94)*(R+7)],[c(a+q*.9)*(R+8),s(a+q*.9)*(R+8)],[c(a+q)*(R-7),s(a+q)*(R-7)]],i%3?'#4a5244':'#3c4438','#0c100a',1.4);if(i%2)li(g,[[c(a)*66,s(a)*66],[c(a)*74,s(a)*74]],'#7aa84a',1.8)}
  for(const[c,w]of[['rgba(10,16,6,.9)',5],['#5c8438',2.4]]){kreis(g,48,c,w);li(g,[0,1,2,0].map(i=>{const a=i*2.0944-1.571;return[Math.cos(a)*48,Math.sin(a)*48]}),c,w);kreis(g,14,c,w);for(let i=0;i<3;i++){const a=i*2.0944+.524;li(g,[[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a)*33,Math.sin(a)*33]],c,w)}}};
WKARTE[3]=g=>{const r=KU.rng(47),{pg,li,el,lg}=KU;
 g.fillStyle=lg(g,0,0,0,98,['#03060c','#0b1a20','#23382e']);g.fillRect(-90,0,660,98);KU.gl(g,324,46,84,'214,236,200',.5,66);el(g,324,46,16,16,'#e6efd2');for(const[x,y,q]of[[319,42,3.4],[329,50,2.6],[327,39,1.8],[317,52,1.6]])el(g,x,y,q,q*.9,'rgba(140,160,130,.5)');
 // ferner Wald in zwei Tiefen
 for(const[c,n,d]of[['#16281f',22,3.4],['#0c1812',17,5]])for(let i=0;i<n;i++){const x=-96+i*672/n+r()*16,h=30+r()*22;pg(g,[[x-d*.6,99],[x-d*.3,99-h],[x+d*.3,99-h],[x+d*.6,99]],c);for(const a of[-.8,.1,.7])ast(g,x,99-h,h*.34,a,d*.42,c,r)}KU.gl(g,240,96,350,'120,160,128',.32,22);
 pg(g,[...KU.grat(r,-90,570,9,91,87,95,5),[570,112],[-90,112]],'#18200f');for(let i=0;i<150;i++){const x=r()*660-90,y=93+r()*5;li(g,[[x,y],[x+(r()-.5)*4,y-3-r()*5]],i%3?'#2c3c1a':'#46592a',.9)}
 // Baeume mit Gesichtern, Grabsteine, Netze, Thron
 for(const[x,h,w,q]of[[-62,84,26,1],[38,88,27,1],[150,60,13,0],[302,62,12,0],[448,90,30,1],[548,84,27,1],[496,64,14,0],[2,56,12,0]]){const a=baum(g,x,97,h,w,r,undefined,q);if(a)AUGEN.push([...a,AUGEN.length])}
 // Aeste, an denen die Laternen haengen
 for(const[x,y]of LAMPE){li(g,[[x-17,y-9],[x-6,y-3],[x+1,y],[x+7,y-4]],'#0c0805',3.4);li(g,[[x-17,y-9],[x-6,y-3],[x+1,y]],'#4a3624',1.5)}
 for(const[x,y,k,t,a]of[[76,98,.8,0,-.08],[98,99,.72,1,.1],[120,98,.82,2,-.04],[172,98,.62,0,.14],[330,98,.66,1,-.12],[412,99,.74,0,.06],[484,99,.8,2,.1],[-26,99,.9,1,.08],[514,99,.8,0,-.1]])grab(g,x,y,k,t,a);KU.thron(g,372,96,.46,3);netz(g,50,12,32,.1,1.5);netz(g,434,14,34,1.64,3.04);netz(g,281,32,24,-.1,1.4);
 // Tor: zwei verwachsene Staemme, darueber ein Schaedel mit Geweih
 pg(g,TORF,'#010302');KU.gl(g,240,92,28,'120,230,90',.5,42);
 const A=[[200,99],[206,78],[201,60],[206,42],[217,27],[232,18],[246,17]],B=[[280,99],[273,80],[279,60],[273,40],[262,26],[248,19],[236,20]],C=[[194,100],[203,88],[210,66],[207,50],[213,34],[226,23]],D=[[287,100],[277,86],[270,68],[273,50],[266,34],[254,24]];
 for(const[p,w]of[[A,14],[B,14],[C,7],[D,7]]){li(g,p,'#080604',w+2);li(g,p,'#3a2a1c',w);li(g,p.map(([x,y])=>[x-w*.2,y]),'#5e4832',w*.38);li(g,p.map(([x,y])=>[x+w*.22,y]),'#21170f',w*.3)}for(const[x,a]of[[206,-.9],[275,.9],[222,-.35],[260,.4]])ast(g,x,a*a>.5?44:24,15,a,3.4,'#2c2015',r);
 for(const s of[-1,1]){li(g,[[240+s*3,12],[240+s*9,6],[240+s*12,-2]],'#c8c0a0',1.8);li(g,[[240+s*8,7],[240+s*16,5]],'#c8c0a0',1.4)}pg(g,[[234,11],[246,11],[247,17],[243,25],[240,28],[237,25],[233,17]],'#d8d0b0','#14100a',1);for(const s of[-1,1])el(g,240+s*3,17,1.7,2,'#14100a');for(const[x,y,q]of[[208,70,5],[272,56,6],[226,21,5],[203,92,6]])el(g,x,y,q,2.2,'#4d7a2a');
 // Waldboden mit altem Steinpfad
 aufBoden(g,()=>{g.fillStyle=lg(g,0,97,0,H,['#242619','#1e2117','#171a12']);g.fillRect(-90,100,660,170);for(let i=0;i<110;i++)KU.gl(g,r()*660-90,104+r()*166,14+r()*30,['44,38,22','12,15,9','38,48,26','50,40,26'][i%4],.34,5+r()*9);
  const st=(x,y,w,h)=>{const n=7,p=[];for(let i=0;i<n;i++){const a=i/n*6.283+r()*.4,q=.82+r()*.26;p.push([x+Math.cos(a)*w*q,y+Math.sin(a)*h*q])}pg(g,p.map(([a,b])=>[a+.6,b+1.6]),'rgba(4,6,3,.7)');pg(g,p,['#3c4238','#444a3e','#363b32','#40443a'][r()*4|0]);li(g,p.slice(3,7),'rgba(190,200,170,.2)',.9);if(r()<.35)el(g,x-w*.3,y,w*.4,h*.3,'rgba(80,110,50,.4)')};
  for(let y=103;y<140;y+=7)for(let i=-1;i<=1;i++)st(240+i*(13+(y-100)*.1)+(y%2)*4,y+(i?2:0),7.4,3.4);for(const s of[-1,1])for(let x=0;x<148;x+=14)for(let j=-1;j<=1;j++)st(240+s*(234-x)+j*4,180+j*8+r()*2,6.6,3.6);for(let y=230;y<272;y+=8)for(let i=-1;i<=1;i++)st(240+i*17+(y%3)*2,y,8,4);
  for(const[x,y,s]of[[-8,236,1],[-4,130,1],[488,240,-1],[484,128,-1],[30,274,1],[452,274,-1]])for(const q of[0,1]){const p=[[x,y+q*9]];let a=x,b=y+q*9;for(let i=0;i<5;i++){a+=s*(10+r()*8);b+=(r()-.5)*11;p.push([a,b])}for(let i=0;i<5;i++){li(g,[p[i],p[i+1]],'#0c0a06',5.4-i);li(g,[p[i],p[i+1]],'#43331f',3.6-i*.6)}}
  for(let i=0;i<130;i++){const x=r()*660-90,y=102+r()*166,d=Math.hypot((x-240)/230,(y-182)/84);if(d<.55&&r()<.7)continue;el(g,x,y,1.2+r()*1.4,.7+r()*.5,['#5c4322','#6a3a1e','#4a4a20','#39301c'][i%4],r()*3)}
  for(let i=0;i<70;i++){const L=i%2,x=L?r()*90-60:r()*90+420,y=106+r()*160;for(const j of[-1,0,1])li(g,[[x+j*1.6,y],[x+j*3,y-3-r()*4]],j?'#2c4018':'#44602a',1)}
  for(const[x,y,c]of[[22,252,'#8ade6a'],[30,256,'#6ad0c0'],[456,250,'#8ade6a'],[448,256,'#6ad0c0'],[42,114,'#6ad0c0'],[436,114,'#8ade6a'],[-40,230,'#8ade6a'],[526,224,'#6ad0c0']]){KU.gl(g,x,y-4,13,'150,240,120',.4,9);li(g,[[x,y],[x,y-5]],'#d8d0b4',1.8);g.fillStyle=c;g.beginPath();g.ellipse(x,y-5,4.4,3.2,0,Math.PI,0);g.fill()}});
 // Zeichen: Steinkreis mit Runendreieck
 mitte(g,()=>ZEICHEN[3](g));
 // Rand: Dickicht, Seitentore als Wurzelhoehlen
 KU.paar(g,g=>{g.fillStyle=lg(g,0,0,-90,0,['rgba(18,24,13,.94)','rgba(3,5,3,.99)']);g.fillRect(-90,97,90,H-97);for(let i=0;i<9;i++){const x=-84+i*9.6+r()*4,w=3+r()*5,p=[[x,H],[x+r()*6-3,210],[x+r()*8-4,150],[x+r()*8-4,96]];li(g,p,'#080604',w+1.6);li(g,p,i%2?'#2a1e13':'#1e150d',w);li(g,p.map(([a,b])=>[a-w*.2,b]),'rgba(110,86,54,.35)',w*.25)}for(const[x,y]of[[-70,128],[-30,150],[-54,232]])netz(g,x,y,22,.2,1.6);
  for(const[p,w]of[[[[-4,222],[10,218],[18,202],[17,176],[19,156],[10,141],[-4,138]],7],[[[-4,214],[13,212],[15,190],[14,160],[4,146]],3]]){li(g,p,'#080604',w+2);li(g,p,'#4a3624',w);li(g,p.map(([a,b])=>[a-1,b-.6]),'#6e563a',w*.3)}pg(g,[[-2,146],[8,149],[14,158],[14,200],[8,210],[-2,210]],'#010302');KU.gl(g,2,186,13,'120,230,90',.5,28);el(g,12,220,9,2.6,'#4d7a2a')});
 vign(g,'rgba(0,4,2,.62)')};
// Nebelbaenke: weiche Flecken ziehen langsam, y0..y1 = Band
function nebel(n,y0,y1,rgb,a,w=120,h=13){for(let i=0;i<n;i++){const x=((i*173+tick*(.16+(i%3)*.09)*(i%2?1:-1))%860+860)%860-190;KU.gl(ctx,x,y0+(y1-y0)*KU.h(i,9)+Math.sin(tick*.01+i)*4,w*(.8+(i%3)*.25),rgb,a*(.7+.3*Math.sin(tick*.013+i*2)),h)}}
function wolken(x,y,k){for(let i=0;i<4;i++){const a=((i*97+tick*.11)%300)-150;KU.gl(ctx,x+a*k,y-6*k+i*5*k,44*k,'10,20,20',.62*(1-Math.abs(a)/150),7*k)}}
// Kraehen: landen, sitzen still und fliegen ab und zu gemeinsam davon. L = Sitzplaetze, per = Takt
function kraehe(x,y,k,f,s){const w=Math.sin(s)*4.4;ctx.moveTo(x-5*k*f,y+.6*k);ctx.lineTo(x+3*k*f,y-1.4*k);ctx.lineTo(x+6*k*f,y-.4*k);ctx.lineTo(x+2*k*f,y+1.4*k);ctx.closePath();ctx.moveTo(x-1.6*k*f,y);ctx.lineTo(x-3.4*k*f,y-w*k);ctx.lineTo(x-8*k*f,y-w*1.3*k);ctx.lineTo(x-5*k*f,y-w*.3*k);ctx.lineTo(x+2*k*f,y);ctx.closePath();ctx.moveTo(x,y);ctx.lineTo(x+1*k*f,y-w*.9*k);ctx.lineTo(x-3*k*f,y-w*1.2*k);ctx.lineTo(x+2.4*k*f,y);ctx.closePath()}
function kraehen(L,per,k=1,c='#04070a'){const t=tick%per;ctx.fillStyle=c;ctx.beginPath();L.forEach(([x,y],i)=>{const f=i%2?1:-1,an=150+i*9-t,ab=t-per*.55-i*7,s=an>0?an:ab;
 if(s<=0){ctx.moveTo(x-5*k*f,y);ctx.quadraticCurveTo(x-1*k*f,y-6*k,x+2*k*f,y-5*k);ctx.arc(x+2.4*k*f,y-5.6*k,1.7*k,0,7);ctx.lineTo(x+6*k*f,y-5*k);ctx.lineTo(x+2*k*f,y);ctx.closePath()}   // sitzt
 else if(s<300)kraehe(x+f*s*(.9+KU.h(i,2)*.7),y-s*(.34+KU.h(i,6)*.3)+Math.sin(s*.06)*3,k,an>0?-f:f,tick*.42+i)});ctx.fill()}
function irrlichter(n,x0,x1,y0,y1){ctx.save();for(let i=0;i<n;i++){const x=x0+KU.h(i,11)*(x1-x0)+Math.sin(tick*.013+i*2.1)*22,y=y0+KU.h(i,12)*(y1-y0)+Math.cos(tick*.019+i)*8,a=.5+.5*Math.sin(tick*.05+i*1.7);KU.gl(ctx,x,y,6,'170,255,120',.5*a);KU.el(ctx,x,y,.9,.9,`rgba(240,255,190,${a})`)}ctx.restore()}
const KRAEHEN=[[78,82],[100,79],[122,79],[332,80],[413,83],[366,44]];
WLEBEN[3]=()=>{wolken(324,46,.62);kraehen(KRAEHEN,1400,.85);augen(AUGEN);laternen(LAMPE,.85);nebel(6,104,262,'170,200,170',.13);nebel(4,92,98,'150,185,160',.26,110,9);irrlichter(14,-60,540,104,256)};

// ---------------------------------------------------------- AUSGABE
// ARNS[i]: fertige Ebene der Welt i. Wird erst beim ersten Zugriff gemalt; nach dem Laden entstehen alle nacheinander in den Pausen.
const ARNS=[],WEBENE=[null,null,null,null];
for(let i=0;i<4;i++)Object.defineProperty(ARNS,i,{enumerable:true,get(){return WEBENE[i]||(WEBENE[i]=mkLayer(WKARTE[i]))}});
// Vorarbeit: Liste von Funktionen, je Pause wird eine erledigt
// Mit 3D braucht das Hauptmenue diese grossen 2D-Ebenen nicht: dann entstehen sie erst, wenn ein 2D-Modus gewaehlt wird (sonst ruckelten die ersten Sekunden nach dem Start)
const VORAB=[0,1,2,3].map(i=>()=>ARNS[i]).concat(()=>glutBild()),VORAB2D=()=>typeof scene!=='undefined'&&!['waves','fight','arena'].includes(scene)&&(typeof dreiD!=='function'||!dreiD());
{const ruhe=window.requestIdleCallback||(f=>setTimeout(f,60)),los=()=>{if(VORAB.length&&!VORAB2D()){setTimeout(los,400);return}const f=VORAB.shift();if(!f)return;try{f()}catch(e){console.error(e)}setTimeout(()=>ruhe(los),30)};setTimeout(()=>ruhe(los),250)}
function arenaFX(){ctx.save();if(scene==='waves'&&Wv&&!Wv.arena)REISE.leben(Wv);else WLEBEN[Wv?Wv.world||0:0]();ctx.restore()}

// =====================================================================================
// 2D-KARTEN IM 3 GEGEN 3 (arena.js ruft arenaBoden, arenaRueckwand, arenaSeiten, arenaVorn, kisteZ, pfeilerZ)
// Boden und Umland sind vorgemalte Bilder in Spiel-Einheiten; sie werden in schmalen Streifen gezeichnet, so stimmt die Schraegsicht von pj genau.
// Rueckwand: ein Bild (Wandfuss = 0, Wandhoehe 64). Es liegt immer nur die gerade gespielte Welt im Speicher.
const A2={k:'',t:{}},A2R=120,UMX=480,UMY=260;   // A2R = Platz ueber dem Wandfuss, UMX/UMY = Umland links/rechts und hinten
const teil=(k,fn)=>A2.t[k]||(A2.t[k]=fn());
const flaeche=(w,h,ss,fn)=>{const b=document.createElement('canvas');b.width=Math.round(w*ss);b.height=Math.round(h*ss);const g=b.getContext('2d');g.scale(ss,ss);fn(g);return b};
const gruppe=(g,x,y,k,fn,f=1)=>{g.save();g.translate(x,y);g.scale(k*f,k);fn(g);g.restore()};
// Umriss-Ring am Rand des Bodens: dort liegt die Deko, die Kampfflaeche bleibt ruhig. Gibt einen Punkt am Rand zurueck
const randP=(r,w,h,d)=>{const s=r()*4|0,q=r()*d+6;return s===0?[r()*w,q]:s===1?[r()*w,h-q]:s===2?[q,r()*h]:[w-q,r()*h]};
const ABODEN=[
 // Atlantis: grosse Mosaikplatten mit Wellenband, Sand an den Waenden
 (g,w,h,r)=>{const{pg,li,el}=KU;g.fillStyle='#143a48';g.fillRect(-6,-6,w+12,h+12);const T=['#205062','#1c4959','#245768','#1a4454'];
  for(let j=0;j*32<h;j++)for(let i=0;i*40<w;i++){const x=i*40,y=j*32;g.fillStyle=T[((i+j)%2)*2+(r()*2|0)];g.fillRect(x+.8,y+.8,38.4,30.4);li(g,[[x+1.4,y+30],[x+1.4,y+1.4],[x+38,y+1.4]],'rgba(150,215,230,.10)',1);if((i+j*3)%4===0){li(g,[[x+20,y+7],[x+31,y+16],[x+20,y+25],[x+9,y+16],[x+20,y+7]],'rgba(120,190,205,.16)',1.4)}else if((i*2+j)%5===0){const p=[];for(let q=0;q<=12;q++)p.push([x+5+q*2.5,y+16+Math.sin(q*1.05)*4]);li(g,p,'rgba(120,190,205,.15)',1.5)}if(r()<.07)li(g,[[x+r()*30,y+2],[x+12+r()*14,y+14],[x+r()*38,y+30]],'rgba(6,24,32,.6)',1.2)}
  for(const[q,c]of[[26,'rgba(176,138,58,.5)'],[46,'rgba(176,138,58,.34)']]){g.strokeStyle=c;g.lineWidth=2;g.strokeRect(q,q*.8,w-2*q,h-1.6*q)}const W1=(x0,y0,x1,y1)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0)/4),p=[];for(let i=0;i<=n;i++){const t=i/n,s=Math.sin(i*.8)*4;p.push([x0+(x1-x0)*t+(x0===x1?s:0),y0+(y1-y0)*t+(y0===y1?s:0)])}li(g,p,'rgba(95,190,208,.3)',2)};W1(36,29,w-36,29);W1(36,h-29,w-36,h-29);W1(36,29,36,h-29);W1(w-36,29,w-36,h-29);
  for(let i=0;i<34;i++){const[x,y]=randP(r,w,h,16);KU.gl(g,x,y,50+r()*50,'190,170,124',.5,16+r()*16)}for(let i=0;i<26;i++){const[x,y]=randP(r,w,h,34);r()<.65?muschel(g,x,y,.9+r()*.6,['#f0c8b0','#e8e0d0','#f0b0b8'][i%3],r()*2-1):seestern(g,x,y,.9+r()*.5,i%2?'#c8684a':'#b8506a')}},
 // Aschenreich: grosse Basalt-Sechsecke, Laufstege aus Eisen zwischen den Basen, Glut nur nahe der Waende
 (g,w,h,r)=>{const{pg,li,el}=KU;g.fillStyle='#0d0706';g.fillRect(-6,-6,w+12,h+12);const T=['#2c221f','#271d1a','#312723','#231917'],R=26,hx=(x,y,q=1)=>[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+Math.PI/6;return[x+Math.cos(a)*R*q,y+Math.sin(a)*R*.8*q]});
  for(let j=0;j*R*1.2<h+R;j++)for(let i=0;i*R*1.732<w+R*2;i++){const x=i*R*1.732+(j%2)*R*.866,y=j*R*1.2,p=hx(x,y,.95),d=Math.min(x,w-x,y,h-y);if(d<44&&r()<.6)li(g,[...hx(x,y),hx(x,y)[0]],'#a8420f',2.4);pg(g,p,T[r()*4|0]);li(g,[p[3],p[4],p[5]],'rgba(255,190,150,.12)',1.4);li(g,[p[0],p[1],p[2]],'rgba(0,0,0,.45)',1.4);if(r()<.16)li(g,[[x-10,y-4],[x-1,y+2],[x+8,y-2]],'rgba(0,0,0,.4)',1)}
  for(const y of[h*.5-34,h*.5+34]){g.fillStyle='rgba(84,58,46,.5)';g.fillRect(0,y-5,w,10);li(g,[[0,y-5],[w,y-5]],'rgba(170,110,80,.34)',1.2);li(g,[[0,y+5],[w,y+5]],'rgba(0,0,0,.6)',1.4);for(let x=14;x<w;x+=40)el(g,x,y,1.8,1.6,'rgba(170,110,80,.6)')}
  for(let i=0;i<30;i++){const[x,y]=randP(r,w,h,18);KU.gl(g,x,y,40+r()*44,'8,5,4',.6,14+r()*14)}for(let i=0;i<70;i++){const[x,y]=randP(r,w,h,30);KU.stein(g,x,y,4+r()*8,2+r()*4,KMAT[1],r()-.5)}},
 // Eiskrone: dunkelblaue Schollen mit Rissen, Schneewehen an den Waenden
 (g,w,h,r)=>{const{pg,li,el}=KU;g.fillStyle='#3f6384';g.fillRect(-6,-6,w+12,h+12);const G=[],st=62,nx=Math.ceil(w/st)+2,ny=Math.ceil(h/46)+2;for(let j=0;j<=ny;j++){G.push([]);for(let i=0;i<=nx;i++)G[j].push([(i-1)*st+(j%2)*28+(r()-.5)*34,(j-1)*46+(r()-.5)*26])}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=[G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]];pg(g,p,['#446a8c','#3e6284','#4a7193','#395c7c'][r()*4|0]);li(g,[p[0],p[1],p[2]],'rgba(14,38,70,.5)',2);li(g,[[p[0][0]+1,p[0][1]+1.6],[p[1][0],p[1][1]+1.6]],'rgba(190,224,246,.2)',1.1);if(r()<.4){const x=p[0][0]+14,y=p[0][1]+18;li(g,[[x,y],[x+16+r()*18,y-7]],'rgba(200,230,250,.1)',2)}}
  for(let i=0;i<16;i++){let x=r()*w,y=r()*h,a=r()*6.3;const p=[[x,y]];for(let q=0;q<6;q++){a+=(r()-.5);x+=Math.cos(a)*22;y+=Math.sin(a)*17;p.push([x,y])}li(g,p,'rgba(12,36,70,.55)',1.6)}
  for(let i=0;i<46;i++){const[x,y]=randP(r,w,h,14);KU.gl(g,x,y,44+r()*54,'238,248,255',.9,14+r()*16)}for(let i=0;i<30;i++){const[x,y]=randP(r,w,h,40);el(g,x,y,9+r()*15,3+r()*4,'rgba(232,245,255,.42)')}},
 // Totenwald: Erde, Laub und ein alter Steinweg von Basis zu Basis und vom Tor zur Mitte
 (g,w,h,r)=>{const{pg,li,el}=KU;g.fillStyle='#1c2015';g.fillRect(-6,-6,w+12,h+12);for(let i=0;i<260;i++)KU.gl(g,r()*w,r()*h,30+r()*60,['46,40,24','12,15,9','38,50,26','52,42,28'][i%4],.34,16+r()*28);
  const st=(x,y,a,b)=>{const p=[];for(let i=0;i<7;i++){const q=i/7*6.283+r()*.4,z=.82+r()*.26;p.push([x+Math.cos(q)*a*z,y+Math.sin(q)*b*z])}pg(g,p.map(([u,v])=>[u+1,v+2]),'rgba(4,6,3,.65)');pg(g,p,['#363c32','#3c4238','#31362c','#393e33'][r()*4|0]);li(g,p.slice(3,7),'rgba(190,200,170,.16)',1.2);if(r()<.3)el(g,x-a*.3,y,a*.5,b*.4,'rgba(80,110,50,.34)')};
  for(let x=10;x<w;x+=23)for(const j of[-1,0,1])if(r()<.9)st(x+r()*5+(j?9:0),h/2+j*17+Math.sin(x*.012)*9,10,6.6);for(let y=12;y<h/2-30;y+=15)for(const j of[-1,0,1])if(r()<.88)st(w/2+j*21+(y%2)*8,y,9.4,6);
  for(let i=0;i<420;i++){const x=r()*w,y=r()*h;el(g,x,y,1.8+r()*1.8,1+r()*.9,['#5c4322','#6a3a1e','#46461e','#39301c'][i%4],r()*3)}
  for(let i=0;i<26;i++){let[x,y]=randP(r,w,h,4),a=Math.atan2(h/2-y,w/2-x)+(r()-.5)*1.6;const p=[[x,y]];for(let q=0;q<5;q++){a+=(r()-.5)*.9;x+=Math.cos(a)*14;y+=Math.sin(a)*11;p.push([x,y])}for(let q=0;q<5;q++){li(g,[p[q],p[q+1]],'#0c0a06',8-q*1.4);li(g,[p[q],p[q+1]],'#43331f',5.6-q)}}
  for(let i=0;i<260;i++){const[x,y]=randP(r,w,h,52);for(const j of[-1,0,1])li(g,[[x+j*2,y],[x+j*4,y-5-r()*6]],j?'#2c4018':'#44602a',1.3)}
  for(let i=0;i<16;i++){const[x,y]=randP(r,w,h,26),c=i%2?'#8ade6a':'#6ad0c0';KU.gl(g,x,y-4,18,'150,240,120',.4,12);li(g,[[x,y],[x,y-6]],'#d8d0b4',2.2);g.fillStyle=c;g.beginPath();g.ellipse(x,y-6,5.4,4,0,Math.PI,0);g.fill()}}
];
// ---------------------------------------------------------- UMLAND ausserhalb der Waende: Grundfarbe, Flaeche, dazu aufrechte Teile (Ursprung unten Mitte)
const AUML=[
 (g,w,h,r)=>{g.fillStyle=KU.lg(g,0,0,0,h,['#0b465c','#0a3a4c','#082c3a']);g.fillRect(0,0,w,h);for(let i=0;i<110;i++)KU.gl(g,r()*w,r()*h,50+r()*90,['120,130,104','6,30,42','40,110,120'][i%3],.3,18+r()*34);for(let i=0;i<60;i++){const x=r()*w,y=r()*h;KU.li(g,[[x-26,y],[x-9,y-4],[x+9,y],[x+26,y-4]],'rgba(170,190,160,.16)',2)}},
 (g,w,h,r)=>{g.fillStyle=KU.lg(g,0,0,0,h,['#7a2408','#4a1506','#260a04']);g.fillRect(0,0,w,h);for(let i=0;i<70;i++){let x=r()*w,y=r()*h;const p=[[x,y]];for(let q=0;q<5;q++){x+=(r()-.3)*60;y+=(r()-.5)*40;p.push([x,y])}KU.li(g,p,'rgba(224,90,20,.42)',9);KU.li(g,p,'rgba(255,170,70,.5)',2.4)}for(let i=0;i<220;i++){const x=r()*w,y=r()*h,a=16+r()*34,p=[];for(let q=0;q<7;q++){const z=q/7*6.283;p.push([x+Math.cos(z)*a*(.7+r()*.5),y+Math.sin(z)*a*.6*(.7+r()*.5)])}KU.pg(g,p,i%2?'#1a0b08':'#241009')}},
 (g,w,h,r)=>{g.fillStyle=KU.lg(g,0,0,0,h,['#a8cade','#7fa8c4','#5c86a6']);g.fillRect(0,0,w,h);for(let i=0;i<120;i++)KU.gl(g,r()*w,r()*h,60+r()*110,i%3?'240,249,255':'70,112,150',.5,14+r()*30);for(let i=0;i<40;i++){let x=r()*w,y=r()*h;const p=[[x,y]];for(let q=0;q<5;q++){x+=20+r()*26;y+=(r()-.5)*20;p.push([x,y])}KU.li(g,p,'rgba(44,88,126,.4)',3)}},
 (g,w,h,r)=>{g.fillStyle=KU.lg(g,0,0,0,h,['#182a22','#0f1a12','#080e08']);g.fillRect(0,0,w,h);for(let i=0;i<130;i++)KU.gl(g,r()*w,r()*h,50+r()*90,['30,46,26','4,8,6','90,120,96'][i%3],i%3===2?.16:.4,18+r()*34);for(let i=0;i<260;i++){const x=r()*w,y=r()*h;for(const j of[-1,0,1])KU.li(g,[[x+j*3,y],[x+j*6,y-8-r()*9]],'#22341a',2)}}
];
const ASTEH=[
 [[60,150,g=>saeule(g,0,0,132,24,1,KU.rng(5),['#3a7a8c','#215468','#103848'])],[60,110,g=>{saeule(g,0,0,78,26,0,KU.rng(8),['#34707f','#1e4e60','#0f3442']);coral(g,-16,0,13,-.1,4,'#a8506a');coral(g,18,0,11,.2,4,'#a86a44')}],[90,90,g=>{gruppe(g,0,-38,1.5,koenig);KU.gl(g,0,0,44,'150,140,106',.8,12)}]],
 [[70,150,g=>{const{pg}=KU;pg(g,[[-20,0],[-15,-120],[-19,-128],[19,-128],[15,-120],[20,0]],KU.lg(g,-20,0,20,0,['#54382c','#2e1c16','#140a08']),'#080303',1.6);for(const y of[-26,-62,-98])pg(g,[[-19,y],[19,y],[18,y-8],[-18,y-8]],'#6a4838','#0a0403',1);KU.gl(g,0,-128,30,'255,120,30',.8,18);KU.el(g,0,-128,14,3,'#ffb040');niet(g,[[-13,-30],[13,-30],[-13,-66],[13,-66],[-12,-102],[12,-102]])}],[100,120,g=>{KU.pg(g,[[-46,0],[-30,-44],[-16,-62],[-8,-104],[4,-88],[14,-54],[30,-40],[46,0]],KU.lg(g,-40,0,40,0,['#3c1a12','#240d09','#120504']),'#0a0303',1.6);KU.li(g,[[-8,-100],[-2,-70],[-10,-44],[2,-18]],'#d8480f',3);KU.li(g,[[-8,-100],[-2,-70],[-10,-44],[2,-18]],'#ffb860',1)}],[110,80,g=>gruppe(g,0,0,1.15,amboss)]],
 [[90,150,g=>{KU.pg(g,[[-30,0],[-24,-66],[-8,-138],[10,-84],[24,-58],[32,0]],KU.lg(g,-30,0,32,0,['#c4e6f6','#78b0d0','#427ba0']),'#1c4362',1.4);KU.pg(g,[[-30,0],[-24,-66],[-8,-138],[-6,-70],[-14,0]],'rgba(255,255,255,.5)');KU.el(g,0,0,40,8,'#f4fbff')}],[70,110,g=>gruppe(g,0,0,1.6,q=>eiskrieger(q,0))],[110,90,g=>{for(const[x,h,w]of[[-28,44,22],[4,76,26],[30,36,20]])KU.pg(g,[[x-w/2,0],[x-w*.3,-h*.7],[x,-h],[x+w*.36,-h*.5],[x+w/2,0]],'#8abcd8','#2f5e82',1.2);KU.el(g,0,0,50,10,'#f4fbff')}]],
 [[150,190,g=>baum(g,0,0,130,36,KU.rng(6),['#4a3828','#281c13','#100b07'])],[130,170,g=>baum(g,0,0,112,24,KU.rng(12),['#3a2c20','#20160f','#0c0806'],0)],[60,60,g=>{grab(g,-8,0,1.4,1,-.08);grab(g,16,0,1.2,0,.14)}]]
];
// ---------------------------------------------------------- RUECKWAND: g-Ursprung am Wandfuss links, nach oben negativ, Hoehe 64
const AWAND=[
 (g,w,r)=>{const{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,-64,0,0,['#2f7488','#23596b','#133e4c']);g.fillRect(0,-62,w,62);for(let j=0;j<5;j++)for(let x=-(j%2)*16;x<w;x+=32){li(g,[[x,-12*j],[x,-12*j-12]],'rgba(6,28,38,.45)',1);if(r()<.15){g.fillStyle='rgba(120,190,200,.10)';g.fillRect(x+1,-12*j-11.4,30,11)}}for(let j=1;j<5;j++)li(g,[[0,-12*j],[w,-12*j]],'rgba(6,28,38,.5)',1.2);
  const n=Math.round(w/96),s=w/n;for(let i=0;i<n;i++){const x=(i+.5)*s;if(Math.abs(x-w/2)<s)continue;g.beginPath();g.moveTo(x-22,0);g.lineTo(x-22,-32);g.arc(x,-32,22,Math.PI,0);g.lineTo(x+22,0);g.closePath();g.fillStyle='#072230';g.fill();g.strokeStyle='#b08a3a';g.lineWidth=2;g.stroke();KU.gl(g,x,-12,24,'60,200,230',.45,34);
   if(i%3===0){gruppe(g,x,-25,.72,koenig)}else if(i%3===1)gruppe(g,x,-24,2.6,q=>muschel(q,0,0,1,'#c8a860'));else gruppe(g,x,-26,.5,q=>ZEICHEN[0](q))}
  for(let i=0;i<=n;i++){const x=clamp(i*s,8,w-8);saeule(g,x,0,i%4===2?44:68,13,i%4!==2,r)}
  g.beginPath();g.moveTo(0,-62);const K=[];for(let x=0;x<=w;x+=12)K.push([x,-64-(KU.h(x,7)<.2?-7*KU.h(x,8):5)]);pg(g,[...K,[w,-58],[0,-58]],'#3d7f93','#0a2732',1);li(g,[[0,-58],[w,-58]],'#d4b050',2);
  KU.gl(g,w/2,-10,86,'95,232,255',.3,70);for(let i=0;i<3;i++)pg(g,[[w/2-62+i*9,-i*4],[w/2-60+i*9,-i*4-4],[w/2+60-i*9,-i*4-4],[w/2+62-i*9,-i*4]],i%2?'#336f82':'#47899c','#0a2732',.8);KU.thron(g,w/2,-12,.72,0);for(let x=30;x<w;x+=70+r()*50)if(Math.abs(x-w/2)>80)coral(g,x,0,8+r()*4,r()*.4-.2,4,['#c8466a','#e07a3a','#a050c0'][r()*3|0]);for(let i=0;i<24;i++)KU.gl(g,r()*w,0,40+r()*40,'186,166,120',.5,7)},
 (g,w,r)=>{const{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,-64,0,0,['#4a3028','#33201a','#1a0f0c']);g.fillRect(0,-64,w,64);for(let x=0;x<w;x+=40){li(g,[[x,-64],[x,0]],'#0a0403',1.8);li(g,[[x+1.6,-64],[x+1.6,0]],'rgba(200,120,80,.2)',1);niet(g,[[x+6,-52],[x+34,-52],[x+6,-8],[x+34,-8]],'#7a5240')}
  for(const x of wandX(1,w)){pg(g,[[x-24,0],[x-24,-34],[x-14,-50],[x+14,-50],[x+24,-34],[x+24,0]],'#5c3e32','#080303',1.6);pg(g,[[x-16,0],[x-16,-28],[x-9,-40],[x+9,-40],[x+16,-28],[x+16,0]],lg(g,0,-40,0,0,['#2a0a04','#b03c0a','#ffae40']),'#0a0302',1.4);for(const q of[-10,-3.4,3.4,10])li(g,[[x+q,-36],[x+q,0]],'#1c0f0b',2.2);niet(g,[[x-20,-30],[x+20,-30],[x-20,-6],[x+20,-6],[x,-45]])}
  for(let i=0;i<w/240;i++){const x=240*i+120;if(Math.abs(x-w/2)<90)continue;pg(g,[[x-13,-64],[x+13,-64],[x+10,-54],[x-10,-54]],'#6a4838','#080303',1.2);g.fillStyle=lg(g,0,-56,0,0,['#ffd060','#ff7a1c','#c83808']);g.fillRect(x-6,-56,12,56);KU.gl(g,x,-14,34,'255,110,30',.5,34)}
  g.fillStyle=lg(g,0,-72,0,-60,['#7a5442','#4a3026','#22130f']);g.fillRect(0,-71,w,11);for(let x=4;x<w;x+=24)li(g,[[x,-61],[x+12,-70]],'rgba(10,4,3,.6)',2.4);for(let x=60;x<w;x+=170)pg(g,[[x-9,-71],[x-7,-104],[x+7,-104],[x+9,-71]],lg(g,x-9,0,x+9,0,['#5c3e32','#1c0f0b']),'#080303',1.2);
  KU.gl(g,w/2,-20,90,'255,110,30',.4,70);pg(g,[[w/2-64,0],[w/2-52,-13],[w/2+52,-13],[w/2+64,0]],'#3a251e','#080303',1.2);KU.thron(g,w/2,-11,.74,1);for(const q of[-1,1])gruppe(g,w/2+q*104,0,.82,amboss,q);g.fillStyle='#c8480f';g.fillRect(0,-2.4,w,1.6)},
 (g,w,r)=>{const{pg,li,el,lg}=KU,K=KU.grat(r,0,w,18,-66,-92,-58,22);K[K.length-1][0]=w;pg(g,[[0,0],...K,[w,0]],lg(g,0,-80,0,0,['#b4d8ec','#78a8c6','#3f6e92']),'#24506f',1.4);for(let i=0;i<w/22;i++){const x=i*22+r()*10,h=30+r()*34;pg(g,[[x,0],[x+4,-h],[x+15,-h*.7],[x+20,0]],r()<.5?'rgba(255,255,255,.15)':'rgba(20,56,92,.2)')}
  for(const x of wandX(2,w))gruppe(g,x,0,1.02,q=>eiskrieger(q,Math.round(x)%3));for(let i=0;i<12;i++){const x=r()*w,p=[[x,-60]];for(let q=1;q<5;q++)p.push([x+(r()-.5)*22,-60+q*14]);li(g,p,'rgba(24,64,104,.55)',1.4)}
  li(g,K.map(([x,y])=>[x,y+1]),'#ffffff',7);for(let x=5;x<w;x+=9+r()*13){const k=K[Math.min(K.length-1,Math.round(x/18))][1]+3,l=5+r()*13;pg(g,[[x-2,k],[x+2,k],[x,k+l]],'#e6f7ff')}for(const x of BANNX(w)){li(g,[[x,0],[x,-84]],'#14283c',4);li(g,[[x,0],[x,-84]],'#8a7862',2.2);li(g,[[x-2,-76],[x+26,-76]],'#8a7862',2)}
  KU.gl(g,w/2,-20,96,'150,225,255',.45,70);KU.thron(g,w/2,-4,.76,2);for(let i=0;i<w/30;i++)el(g,i*30+r()*20,0,18+r()*14,5+r()*4,'#f2faff')},
 (g,w,r)=>{const{pg,li,el,lg}=KU;g.fillStyle=lg(g,0,-70,0,0,['#101a12','#0c130c','#070b06']);pg(g,[[0,0],...KU.grat(r,0,w+16,16,-58,-72,-48,14),[w,0]],g.fillStyle);for(let x=-6;x<w+10;x+=15){const b=5+r()*6,h=52+r()*26,p=[[x,0],[x+r()*6-3,-h*.5],[x+r()*8-4,-h]];li(g,p,'#070504',b+2.4);li(g,p,r()<.5?'#33251a':'#2a1e14',b);li(g,p.map(([a,c])=>[a-b*.24,c]),'rgba(124,98,64,.34)',b*.24)}
  const aug=[];for(const x of wandX(3,w))aug.push([...baum(g,x,2,78,27,r,['#6a5038','#3c2b1d','#1a110a']),aug.length]);A2.aug=aug;for(let x=40;x<w;x+=74+r()*40)if(Math.abs(x-w/2)>76)grab(g,x,2,1+r()*.3,r()*3|0,r()*.24-.12);for(let i=0;i<w/150;i++)netz(g,60+i*150,-62,30,.2,1.5);
  for(const[x,y]of LAMPX(w)){li(g,[[x-20,y-8],[x-7,y-3],[x+2,y]],'#0c0805',5);li(g,[[x-20,y-8],[x-7,y-3],[x+2,y]],'#4a3624',2.6)}KU.gl(g,w/2,-20,90,'150,255,100',.26,64);KU.thron(g,w/2,-3,.74,3);for(let i=0;i<w/5;i++){const x=r()*w;li(g,[[x,1],[x+(r()-.5)*6,-5-r()*9]],i%3?'#2c4018':'#46602a',1.4)}}
];
// Plaetze der Wand-Motive, fuer das feste Bild und die bewegten Teile gleich
const wandX=(wd,w)=>{const L=[],n=Math.round(w/(wd===3?170:150));for(let i=0;i<n;i++){const x=(i+.5)*w/n;if(Math.abs(x-w/2)>70)L.push(x)}return L},
 BANNX=w=>[.1,.3,.64,.9].map(q=>q*w),LAMPX=w=>[.13,.34,.6,.77,.94].map((q,i)=>[q*w,-52-(i%2)*8]);

// Bilder der Welt anlegen (beim ersten Bild eines Kampfes oder wenn Welt oder Groesse wechseln), die alten werden frei
function arenaBilder(wd,w,h){const k=wd+'|'+w;if(A2.k===k)return A2;for(const q of['boden','uml','wand'])if(A2[q])A2[q].width=A2[q].height=0;A2.k=k;A2.t={};const s=HDL>2?2:1.5;
 A2.s=s;A2.boden=flaeche(w+12,h+12,s,g=>{g.translate(6,6);ABODEN[wd](g,w,h,KU.rng(71+wd));if(h<640){g.save();g.translate(w/2,h/2);g.scale(.84,.67);g.globalAlpha=.42;ZEICHEN[wd](g);g.restore()}
  g.globalAlpha=.84;g.fillStyle=A3D.LOOK.boden[wd].a;g.fillRect(-6,-6,w+12,h+12);g.globalAlpha=1});   // Muster nur noch leise unter der hellen Flaeche
 A2.uml=flaeche(w+2*UMX,h+UMY,.6,g=>AUML[wd](g,w+2*UMX,h+UMY,KU.rng(83+wd)));A2.wand=flaeche(w,A2R+8,s,g=>{g.translate(0,A2R);AWAND[wd](g,w,KU.rng(97+wd))});return A2}
// Bild t (Ursprung x0/y0 in Spiel-Einheiten, s Pixel je Einheit) in Streifen ab Bildzeile Y0 zeichnen; a..b = Ausschnitt in Spiel-x
function streifen(t,s,x0,y0,Y0,n,a,b){const st=n*Math.max(1,Math.round(HD.sy))/HD.sy,q=CAM.y+AD0,f=1/(AFY-AHZ),th=t.height/s;
 for(let Y=Math.floor(Y0/st)*st;Y<H+6;Y+=st){const v0=Math.max(y0,q-AD0/((Y-AHZ)*f)),v1=q-AD0/((Y+st-AHZ)*f);if(v1<=v0)continue;if(v0>=y0+th)break;const m=(Y+st/2-AHZ)*f*AZ,l=Math.max(a,CAM.x+(-OX-8-W/2)/m),r=Math.min(b,CAM.x+(W/2+OX+8)/m);if(r-l<.5)continue;
  ctx.drawImage(t,(l-x0)*s,(v0-y0)*s,(r-l)*s,Math.min(v1-v0,y0+th-v0)*s,W/2+(l-CAM.x)*m,Y,(r-l)*m,st+.5)}}
function arenaBoden(wd,w,h){const A=arenaBilder(wd,w,h),b0=pj(0,0),top=b0.y-64*b0.s,L=b0.x>-OX||pj(0,h).x>-OX,R=pj(w,0).x<W+OX||pj(w,h).x<W+OX;
 // Umland links und rechts mit aufrechten Teilen, nur wenn es ins Bild ragt
 if(L)streifen(A.uml,.6,-UMX,-UMY,top,3,-UMX,4);if(R)streifen(A.uml,.6,-UMX,-UMY,top,3,w-4,w+UMX);
 if(L||R){const T=ASTEH[wd];for(let j=0,y=-150;y<h;y+=58,j++)for(const sd of[0,1]){if(!(sd?R:L))continue;for(const c of[1,0]){const i=KU.h(j*2+c,sd+wd*5)*3|0,[tw,th,fn]=T[i],x=62+c*128+KU.h(j,c+sd*3)*46,q=pj(sd?w+x:-x,y+c*22);if(q.x+tw*q.s<-OX||q.x-tw*q.s>W+OX||q.y-th*q.s>H||q.y<top)continue;teil('u'+i,()=>KU.spr(tw*1.5,th+14,tw*.75,th,fn)).put(ctx,q.x,q.y,0,q.s)}}}
 streifen(A.boden,A.s,-6,-6,b0.y,1,-6,w+6)}
// bewegte Teile an der Rueckwand: gezeichnet in Wand-Einheiten (Wandfuss = 0)
const AWLEB=[
 w=>{const x=(tick*.5)%(w+320)-120;schwarm(x,-38,10,1,1.6,1);tang(Array.from({length:Math.round(w/110)},(_,i)=>[40+i*110,1,26+KU.h(i,3)*14]),['#175c48','#3f9a70'],1.2);ketten([[w*.2,0],[w*.42,0],[w*.7,0],[w*.88,0]],70)},
 w=>{const L=[];for(let i=0;i<w/240;i++){const x=240*i+120;if(Math.abs(x-w/2)>=90)L.push([x,-56,12])}lavaFluss(L,0);wandX(1,w).forEach((x,i)=>KU.gl(ctx,x,-14,30,'255,130,40',.3+.16*Math.sin(tick*.06+i*2),26));const a=tick*.007;for(const[x,f]of[[w*.5-168,1],[w*.5+168,-1]]){RAD[0].put(ctx,x,-62,a*f,.9);RAD[1].put(ctx,x+28*f,-80,-a*f*14/9,.9)}kettenHang([[w*.08,38,0],[w*.27,26,1],[w*.43,20,2],[w*.6,30,3],[w*.8,40,4],[w*.95,26,5]],-60,1.2)},
 w=>BANNX(w).forEach((x,i)=>fahne(x,-76,44,i%2?'#2c4a7e':'#7a2438',i,1.35)),
 w=>{augen(A2.aug||[]);laternen(LAMPX(w).map(([x,y],i)=>[x,y,i]),1.15)}];
function arenaRueckwand(wd,w){const b=pj(0,0),s=b.s;if(wd===2)polarlicht(b.y-64*s-58,62,.8);ctx.save();ctx.translate(b.x,b.y);ctx.scale(s,s);ctx.drawImage(A2.wand,0,-A2R,w,A2R+8);AWLEB[wd](w);ctx.restore()}
// Seitenwaende: Abschnitte mit eigenem Bau je Welt, hinten 64 und vorn 44 hoch
const SWF=[{w:['#28647a','#1d4f61'],o:'#b08a3a',p:['#56a0b2','#336f82']},{w:['#3a251e','#2c1a15'],o:'#8a5a40',p:['#6a4838','#4c3329']},{w:['#7eaccb','#628fb0'],o:'#f4fbff',p:['#c4e4f4','#8ab8d4']},{w:['#1c1610','#15100b'],o:'#4a6a2a',p:['#4a3624','#33251a']}];
function arenaSeiten(wd,w,h){const F=SWF[wd],st=wd===3?20:40,n=Math.round(h/st),{pg,li,el}=KU;
 for(const X of[0,w]){const P=[];for(let j=0;j<=n;j++)P.push(pj(X,h*j/n));if(Math.max(P[0].x,P[n].x)<-OX-10||Math.min(P[0].x,P[n].x)>W+OX+10)continue;const hh=j=>64-20*j/n,in_=X?-1:1;
  for(let j=0;j<n;j++){const a=P[j],b=P[j+1];if(a.y-70*a.s>H+10)break;if(b.y<-10)continue;const A=hh(j),B=hh(j+1),za=wd===2?A+KU.h(j,X)*10-3:A,zb=wd===2?B+KU.h(j+1,X)*10-3:B;
   if(wd===3){const m=mix(a,b,.5),z=A+6+KU.h(j,X)*14;pg(ctx,[[a.x,a.y],[b.x,b.y],[b.x,b.y-(z-9)*b.s],[m.x,m.y-z*a.s],[a.x,a.y-(z-9)*a.s]],F.p[j%2],'#080604',1);continue}
   qd(a,b,upq(b,zb),upq(a,za),F.w[j%2]);
   if(wd===0){qd(upq(a,A*.34),upq(b,B*.34),upq(b,B*.4),upq(a,A*.4),'rgba(6,28,38,.5)');if(j%3===1)qd(upq(a,A*.46),upq(b,B*.46),upq(b,B*.84),upq(a,A*.84),'#072230')}
   else if(wd===1){qd(upq(a,A*.12),upq(b,B*.12),upq(b,B*.18),upq(a,A*.18),'#0a0403');if(j%4===2)qd(upq(a,A*.3),upq(b,B*.3),upq(b,B*.6),upq(a,A*.6),'#d8580f')}
   else qd(upq(a,za*.5),upq(b,zb*.3),upq(b,zb*.55),upq(a,za*.95),'rgba(255,255,255,.16)');
   qd(upq(a,za-3),upq(b,zb-3),upq(b,zb+(wd===2?4:1)),upq(a,za+(wd===2?4:1)),F.o)}
  // Pfeiler davor: ragen ein Stueck ueber die Mauer
  for(let j=0;j<=n;j+=wd===3?8:4){const q=P[j];if(q.y<0||q.y-80*q.s>H)continue;const t=hh(j)+8;ctx.save();ctx.translate(q.x,q.y);ctx.scale(q.s*in_,q.s);
   if(wd===3){const k=KU.h(j,X+3);li(ctx,[[-4,2],[-5,-t*.5],[-2,-t-8]],'#080604',13);li(ctx,[[-4,2],[-5,-t*.5],[-2,-t-8]],'#4a3624',10);li(ctx,[[-6,0],[-7,-t*.5],[-4,-t-6]],'#6e563a',2.4);el(ctx,-3,-t*k*.6-8,7,3,'#4d7a2a')}
   else if(wd===2){pg(ctx,[[-9,2],[-7,-t*.7],[-2,-t-14],[4,-t*.6],[7,2]],F.p[1],'#2f5e82',1);pg(ctx,[[-9,2],[-7,-t*.7],[-2,-t-14],[-1,-t*.5],[-3,2]],'#eefaff');el(ctx,0,1,13,4,'#f4fbff')}
   else{pg(ctx,[[-6,2],[-6,-t],[5,-t],[5,2]],F.p[0],'#080a0c',1);pg(ctx,[[1,2],[1,-t],[5,-t],[5,2]],F.p[1]);pg(ctx,[[-8,-t],[-8,-t-5],[7,-t-5],[7,-t]],F.o,'#0a0a0a',.8);if(wd===1){KU.gl(ctx,0,-t-8,13,'255,120,30',.6+.15*Math.sin(tick*.08+j));el(ctx,0,-t-5,4.4,1.8,'#ffb850')}else{KU.gl(ctx,0,-t-11,13,'95,232,255',.4+.12*Math.sin(tick*.05+j));pg(ctx,[[0,-t-17],[3.4,-t-10],[0,-t-5],[-3.4,-t-10]],'#9ff4ff','#0a2732',.7)}}
   ctx.restore()}
  // dunkle Fuge am Wandfuss deckt die Streifenkante ab
  Lp(ctx,P[0],P[n],2.4,'rgba(2,6,10,.75)')}}
// bewegte Teile auf dem Boden und in der Luft, unter den Figuren
function arenaLuft(wd,w,h){if(wd===0){const f=(tick%1500)/1150;if(f<1){const x=-200+f*(w+400),y=h*.72-f*h*.4;withP(x,y,()=>wal(ctx,x,y,2.1,1,.15*Math.sin(f*Math.PI),'#00121e'))}strahlen(5,'170,235,255',.07,200)}
 else if(wd===1)glutFunken(34,274,270);else if(wd===2)schnee(54);
 else{for(let i=0;i<7;i++){const x=((i*211+tick*(.2+(i%3)*.08))%(w+360))-180,y=h*(.1+.8*KU.h(i,9)),q=pj(x,y);if(q.y<0||q.y>H+20)continue;KU.gl(ctx,q.x,q.y,110*q.s,'165,200,170',.13,15*q.s)}irrlichter(12,-OX,W+OX,70,250)}}
// vordere Mauer, 12 hoch
function arenaVorn(wd,a,b,w){const F=SWF[wd],{pg,el}=KU,s=a.s;qd(a,b,upq(b,12),upq(a,12),F.w[0]);qd(upq(a,12),upq(b,12),upq(b,wd===2?17:14),upq(a,wd===2?17:14),F.o);
 for(let x=0;x<=w;x+=40){const X=a.x+x*s;if(X<-OX-20||X>W+OX+20)continue;const y=a.y;if(wd===3)pg(ctx,[[X-6*s,y],[X-6*s,y-15*s],[X,y-24*s],[X+6*s,y-15*s],[X+6*s,y]],F.p[(x/40)%2],'#080604',1);else if(wd===2)pg(ctx,[[X-7*s,y],[X-4*s,y-16*s],[X+(KU.h(x,2)*6-3)*s,y-28*s],[X+4*s,y-14*s],[X+7*s,y]],F.p[0],'#2f5e82',1);else pg(ctx,[[X-4*s,y],[X-4*s,y-17*s],[X+4*s,y-17*s],[X+4*s,y]],F.p[0],'#080a0c',1)}}
// ---------------------------------------------------------- KISTEN UND PFEILER (Ursprung unten Mitte, Vorderkante der Standflaeche)
function kisteBild(wd,lo){return KU.spr(40,44,20,38,g=>{const{pg,li,el,lg}=KU,o=[['#9a7a4a','#6f5632','#b8965c'],['#7a4a30','#54301f','#94603e'],['#8f7a62','#665544','#a8927a'],['#6a5232','#463520','#80653e']][wd],k=['#12242a','#0a0403','#14283c','#0c0a06'][wd],b=['#b08a3a','#3a2a26','#5c7c98','#4d7a2a'][wd],q=lo?-.22:0,C=c=>lo?shade(c,q):c;el(g,1,0,15,3.4,'rgba(0,0,0,.38)');
 pg(g,[[-11,0],[-11,-18],[11,-18],[11,0]],lg(g,0,-18,0,0,[C(o[0]),C(o[1])]),k,1.2);pg(g,[[-11,-18],[-9.6,-28],[9.6,-28],[11,-18]],C(o[2]),k,1.2);for(const x of[-3.7,3.7]){li(g,[[x,-17],[x,-1]],'rgba(0,0,0,.4)',.9);li(g,[[x,-18],[x*.88,-27.6]],'rgba(0,0,0,.3)',.9)}
 if(wd===0){for(const y of[-15.4,-3])li(g,[[-10.6,y],[10.6,y]],b,2.2);pg(g,[[-3,-13],[3,-13],[3,-7],[0,-4.6],[-3,-7]],'#e8c868',k,.8);coral(g,9,-1,4.6,.3,3,'#d05a7a');el(g,-8,-1,3.4,1.6,'#c8b484');el(g,-5,-26,3,1.2,'rgba(90,160,120,.8)')}
 else if(wd===1){for(const x of[-9.6,9.6])li(g,[[x,-18],[x,0]],b,3);for(const y of[-16.8,-1.4])li(g,[[-10.6,y],[10.6,y]],b,2.6);niet(g,[[-9.6,-16.6],[9.6,-16.6],[-9.6,-1.8],[9.6,-1.8]],'#a88468');li(g,[[-4,-12],[4,-6]],'#e06a1c',1.4);li(g,[[4,-12],[-4,-6]],'#e06a1c',1.4)}
 else if(wd===2){li(g,[[-10,-2],[10,-16]],'#54442f',2);for(const y of[-16.6,-1.6])li(g,[[-10.6,y],[10.6,y]],b,2);pg(g,[[-12,-17],[-10,-28.6],[-4,-31],[5,-30],[10,-28.6],[12,-17],[8,-15],[4,-17.4],[0,-14.6],[-4,-17],[-8,-14.4]],'#f2faff','#8fb6d0',.7);for(const[x,l]of[[-7,5],[2,7],[8,4]])pg(g,[[x-1.4,-16],[x+1.4,-16],[x,-16+l]],'#dff4ff')}
 else{for(const y of[-15.6,-3])li(g,[[-10.6,y],[10.6,y]],'#33261a',2.4);li(g,[[-12,0],[-8,-9],[-10,-18],[-5,-28]],'#2c3a1c',2.6);li(g,[[-12,0],[-8,-9],[-10,-18],[-5,-28]],'#5c7c34',1.2);el(g,3,-26,6,2.2,'#4d7a2a');el(g,2,-26.8,3.4,1,'#86b84a');li(g,[[8,0],[8,-4]],'#d8d0b4',1.6);el(g,8,-4.6,3,1.8,'#8ade6a')}
 if(lo){li(g,[[-8,-18],[-3,-11],[-6,-6],[-1,0]],k,1.8);li(g,[[6,-28],[3,-19],[7,-10]],k,1.6);pg(g,[[3,-14],[8,-15],[9,-6],[5,-8]],k)}})}
function kisteZ(wd,c){const lo=c.hp<c.maxhp*.5,y=c.y+9;withP(c.x,y,()=>{teil('k'+(lo?1:0),()=>kisteBild(wd,lo)).put(ctx,c.x,y);if(c.flash>0){ctx.globalAlpha*=.5;ctx.fillStyle='#fff';ctx.fillRect(c.x-11,y-18,22,18)}})}
const pfeilerBild=[
 g=>{saeule(g,0,0,66,23,0,KU.rng(9),['#6fb0c0','#3c7789','#1c4858']);coral(g,-9,0,6,-.2,4,'#c8466a');coral(g,10,-1,5,.3,4,'#e07a3a');KU.el(g,2,0,17,3,'rgba(190,170,124,.75)')},
 g=>{const{pg,el}=KU;pg(g,[[-14,0],[-12,-52],[-15,-58],[15,-58],[12,-52],[14,0]],KU.lg(g,-14,0,14,0,['#7a5646','#46302a','#1e120f']),'#080303',1.4);pg(g,[[-8,-10],[-8,-32],[-4,-38],[4,-38],[8,-32],[8,-10]],KU.lg(g,0,-38,0,-10,['#7a1c06','#f07018','#ffc860']),'#080303',1.4);for(const x of[-4,0,4])KU.li(g,[[x,-36],[x,-11]],'#1c0f0b',1.6);pg(g,[[-15,-58],[-13,-65],[13,-65],[15,-58]],'#8a6250','#080303',1.2);el(g,0,-65,10,2.6,'#ff9a30');niet(g,[[-11,-5],[11,-5],[-10,-45],[10,-45]])},
 g=>{gruppe(g,0,0,1.06,q=>eiskrieger(q,1))},
 g=>{baum(g,0,0,64,25,KU.rng(15),['#7a5e42','#46331f','#1e140c']);KU.el(g,0,1,17,3,'rgba(77,122,42,.6)')}];
function pfeilerZ(wd,x,y){const Y=y+12;withP(x,Y,()=>{teil('p',()=>KU.spr(wd===3?110:52,wd===3?118:80,wd===3?55:26,wd===3?110:74,pfeilerBild[wd])).put(ctx,x,Y);if(wd===1)KU.gl(ctx,x,Y-22,22,'255,130,40',.22+.1*Math.sin(tick*.07+x));if(wd===0)KU.gl(ctx,x,Y-50,15,'95,232,255',.16+.06*Math.sin(tick*.05+x))})}
// Feste Waende im flachen Ersatzbild der 3D-Karten: Klotz in Weltfarbe mit Aufsatz
function wandZ(wd,w){const P=AP[wd],F=SWF[wd];aBox(w.x,w.y,w.w,w.h,w.ht,wd===2?'#eef8ff':shade(P.w,.25),F.p[1],F.w[1]);const Y=w.y+w.h/2;withP(w.x,Y,()=>{const{pg,li,el}=KU,x=w.x,h=w.ht,b=w.w/2;if(wd===0){li(ctx,[[x-b,Y-h+3],[x+b,Y-h+3]],'#d4b050',2.4);gruppe(ctx,x,Y-h*.5,.5,koenig)}
 else if(wd===1){pg(ctx,[[x-b*.5,Y],[x-b*.5,Y-h*.5],[x+b*.5,Y-h*.5],[x+b*.5,Y]],'#e8680f','#080303',1.4);for(const q of[-.2,.2])li(ctx,[[x+b*q,Y-h*.5],[x+b*q,Y]],'#1c0f0b',2);niet(ctx,[[x-b+4,Y-h+6],[x+b-4,Y-h+6]])}
 else if(wd===2){gruppe(ctx,x,Y,h/64,q=>eiskrieger(q,0))}else{for(const q of[-1,1])el(ctx,x+q*b*.36,Y-h*.6,b*.18,b*.16,'#080604');pg(ctx,[[x-b*.5,Y-h*.34],[x+b*.5,Y-h*.36],[x+b*.2,Y-h*.14],[x-b*.2,Y-h*.16]],'#080604');li(ctx,[[x-b,Y-h+3],[x+b,Y-h+3]],'#4d7a2a',4)}})}
