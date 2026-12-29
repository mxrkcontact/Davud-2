// Fallen Thrones - NEUE ATTACKEN (Standard AN seit Version 74, vom Nutzer gewaehlt): sechs Attacken mit Nummern. Spielregel, rechnet der Host. Bild: effekte3d_attneu.js
// =====================================================================================
// Ausschalten: ?neu=AUS (oder ?empf=0 = auch die neuen Werte aus), einzeln ?neu=VORGATH-1,ULRIC-1 = nur diese. Merken: NEUATT.setze('VORGATH-1',false), alles aus: localStorage davud_neu = ''
// Ausgeschaltet ruft jede Huelle nur das Alte auf, das Spiel ist genau wie in Version 73. In einer Online-Runde gilt die Auswahl des Hosts (cfg.na im Startpaket), Gaeste sehen dasselbe.
// Muss nach survival_faehig.js und vor survival_evo.js stehen: so legen die Entwicklungen ihre Zugaben auch auf die neuen Attacken.
// Alles Sichtbare sind Geschosse a_n... und steht damit im Schnappschuss. Zusatz am Helden: nk welcher Schlag der Folge (1, 2, 3), als o.nk im Schnappschuss
// =====================================================================================
const NEUATT=(()=>{
 const{A,S,UPD,BILD,tr,alle,hieb,stelle,schuss,aus,wumm,eis,sturm,punkt}=AA,U=AU.U,YS=1.25,PI=Math.PI,cos=Math.cos,sin=Math.sin;
 const L={
  'VORGATH-1':{ci:2,k:'a',n:'HIEB, HIEB, WIRBEL',d:'Zwei weite Hiebe nach vorn. Jeder dritte Schlag geht rundum und stoesst weg.'},
  'VORGATH-2':{ci:2,k:'u',n:'KETTEN DER WUT',d:'Acht Ketten greifen rundum zu und reissen alle zu ihm. Dann beginnt der Rausch.'},
  'ULRIC-1':{ci:4,k:'s',n:'HEIMRUF',d:'Deine Speere bleiben stecken. Der Heimruf holt sie zurueck, quer durch alle.'},
  'SYLVA-1':{ci:9,k:'u',n:'WALDHERZ',d:'Eine Riesenbluete waechst. Ihre Ranken ziehen Gegner heran, am Ende klappt sie zu.'},
  'VOLTAR-1':{ci:8,k:'a',n:'GABELBLITZ',d:'Trifft der Blitz, gabelt er sich und fliegt hinter dem Ziel zweifach weiter.'},
  'TOVA-1':{ci:15,k:'s',n:'PANDAROLLE',d:'Der Panda rollt als Kugel. Du lenkst ihn, an Mauern prallt er ab.'}};
 const EMPF=['VORGATH-1','VORGATH-2','ULRIC-1','SYLVA-1','VOLTAR-1','TOVA-1'];
 const teile=t=>{const Q=String(t||'').toUpperCase().split(/[^A-Z0-9-]+/).map(q=>q.replace(/^NEU-/,'')).filter(Boolean);return Q.includes('ALLE')?Object.keys(L):Q.filter(q=>L[q])};
 let WUNSCH=EMPF.slice(),AKT=null;   // seit Version 74 an
 try{const q=new URLSearchParams(location.search),n=q.get('neu'),e=q.get('empf'),g=localStorage.getItem('davud_neu');WUNSCH=n!==null?teile(n):e==='0'?[]:e==='1'||g===null?EMPF.slice():teile(g)}catch(e){}
 // In WELLEN und DUELL gilt nie etwas davon, im Menue die eigene Auswahl (Vorfuehrung), in der Runde die des Hosts
 const KEINE=[],gilt=()=>{if(typeof scene==='undefined')return WUNSCH;if(scene==='arena')return AKT||WUNSCH;return scene==='waves'||scene==='fight'||scene==='stats'&&!(Wv&&Wv.arena)?KEINE:WUNSCH},hat=nr=>gilt().includes(nr);
 function setze(nr,an=true){if(!L[nr])return;WUNSCH=WUNSCH.filter(q=>q!==nr);if(an)WUNSCH.push(nr);try{localStorage.setItem('davud_neu',WUNSCH.join())}catch(e){}bewegung()}
 // Bewegungen (effekte3d_attneu.js meldet sie an): laufen nur mit, solange die Attacke gilt
 const BEW={};
 function bewegung(){if(typeof BWG==='undefined'||!BWG)return;let neu=false;for(const nr in BEW){const i=BWG.FEST.indexOf(BEW[nr]),h=hat(nr);if(h&&i<0){BWG.FEST.push(BEW[nr]);neu=true}else if(!h&&i>=0){BWG.FEST.splice(i,1);neu=true}}if(neu)BWG.ordne()}
 {const s0=step;let zu;step=function(){if(scene!==zu){zu=scene;bewegung()}return s0()}}
 // ---------------------------------------------------------- RUNDE: der Host legt fest, was gilt
 {const s0=sendAll;sendAll=function(o){if(o&&o.t==='start'&&o.cfg&&WUNSCH.length&&!o.cfg.na)o.cfg.na=WUNSCH.slice();else if(o&&o.t==='as'&&hat('VORGATH-1')&&Wv&&Wv.P)o.nk=Wv.P.map(p=>p&&p.nk|0);return s0(o)}}
 {const s0=startArena;startArena=function(cfg){anschluss();AKT=cfg&&cfg.na?cfg.na.filter(q=>L[q]):NET.role==='guest'?[]:WUNSCH.slice();const r=s0(cfg);bewegung();return r}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(d&&d.nk&&Wv&&Wv.P)Wv.P.forEach((p,i)=>{if(p)p.nk=d.nk[i]|0})}}
 // ---------------------------------------------------------- FORMEN: Zielanzeige, Zielhilfe und Bots lesen AH.form
 const FORM={'2:light':['VORGATH-1',F=>Object.assign({},F,{r:F.r*1.1,w:1})]},C=new Map();
 {const f0=AH.form;AH.form=function(p,k){const F=f0(p,k),g=FORM[p.ci+':'+k];if(!g||!hat(g[0]))return F;let n=C.get(F);if(!n)C.set(F,n=g[1](F));return n};AH.reich=(p,k)=>{const F=AH.form(p,k);return F.r||F.k}}

 const laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},lebt=m=>!!m&&(m.isHero||m.hp>0)&&m.act!=='die'&&m.act!=='rise'&&!m.down&&!m.gone&&!m.dead;
 // Ziehen: Helden und leichte Monster folgen ganz, Elite halb, der Boss gar nicht
 const zieh=(m,x,y,v)=>{if(m.boss||m.wl||m.isWall||m.isLat||m.isTresor||m.isThron)return;const dx=x-m.x,dy=(y-m.y)*YS,d=Math.hypot(dx,dy);if(d<26)return;const s=Math.min(v,(d-24)*.3)*(m.el?.5:1);m.kvx=dx/d*s;m.kvy=dy/d*s/YS};

 // ========================================================== VORGATH-1: zwei Hiebe nach vorn, der dritte rundum. nk steht schon beim Ausholen fest, damit die Bewegung passt
 {const s0=startWAtk;startWAtk=function(p,k){const c=p&&p.aid,r=s0(p,k);if(k==='light'&&p&&p.ci===2&&p.aid!==c&&hat('VORGATH-1')){p.nk=Wv.frame-(p.nkF??-999)>110?1:(p.nk|0)%3+1;p.nkF=Wv.frame}return r}}
 {const f0=A[2];A[2]=(p,F,w)=>{if(!hat('VORGATH-1'))return f0(p,F,w);
   if((p.nk|0)!==3)return hieb(p,F,w.d,{kb:1.6,st:3},'#ffb0a0');
   hieb(p,{r:F.r*.95,w:PI},w.d*1.1,{kb:5.5,st:6},'#ffb0a0');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:F.r*.95,c:'#ffb0a0'});ev({k:'shake',v:3});laut(p,'heavy')}}

 // ========================================================== VORGATH-2: Ketten fliegen 12 Bilder lang hinaus, ziehen bis Bild 30, dann bricht der Rausch los (u_blut wie bisher, 3 statt 5 Sekunden)
 const KR=124,KA=12,KZ=30;
 {const f0=U[2].f;U[2].f=p=>{if(!hat('VORGATH-2'))return f0(p);p.br=KZ+180;stelle(p,'nketten',p.x,p.y,KR,{S:p.uS||(p.uS=[]),zg:[]});laut(p,'swing',4)};
  const R0=U[2].R;Object.defineProperty(U[2],'R',{configurable:true,enumerable:true,get:()=>hat('VORGATH-2')?KR-10:R0})}
 UPD.a_nketten=(q,o,k)=>{if(o.down||o.gone){q.dead=true;return}q.x=o.x;q.y=o.y;
  if(k<=KA)alle(q,q.r*k/KA,m=>{if(q.hs.includes(m)||m.isHero&&!STEUER.bahn(o,m))return;q.hs.push(m);if(AU.hau(o,q,m,10,{kb:0,st:4,ur:'u'}))q.zg.push(m)});
  else if(k<KZ){for(const m of q.zg)if(lebt(m)){zieh(m,o.x,o.y,8.5);if(m.mon&&!m.boss)m.stun=Math.max(m.stun|0,3)}if(k===KA+2&&q.zg.length)laut(q,'heavy',5)}
  if(k===KZ){o.br=Math.min(o.br,180);Wv.proj.push({t:'u_blut',x:o.x,y:o.y,vx:0,vy:0,age:0,r:58,o:o.slot,S:q.S,hs:[]})}
  if(k>KZ+4)q.dead=true};

 // ========================================================== ULRIC-1: Speere bleiben stecken (hoechstens 3, 8 Sekunden). HEIMRUF: jeder fliegt zu Ulric zurueck, trifft unterwegs jeden einmal und friert ihn kurz ein
 const ST_L=480,ST_M=3,steckt=p=>Wv.proj.filter(q=>q.t==='a_nsteck'&&q.o===p.slot&&!q.dead);
 {const u0=UPD.a_speer;UPD.a_speer=(q,o,k)=>{const x=q.x,y=q.y;u0(q,o,k);if(!q.dead||!hat('ULRIC-1')||o.ci!==4||o.down)return;const a=Math.atan2(q.vy*YS,q.vx),L=steckt(o);while(L.length>=ST_M)L.shift().dead=true;stelle(o,'nsteck',x,y,12,{col:Math.round(a*100)})}}
 UPD.a_nsteck=(q,o,k)=>{if(k>ST_L||o.down||o.gone)q.dead=true};
 {const f0=S[4];S[4]=(p,F,w)=>{const L=hat('ULRIC-1')?steckt(p):[];if(!L.length)return f0(p,F,w);
   L.forEach((s,i)=>{s.dead=true;stelle(p,'nruf',s.x,s.y,15,{d:50,age:-i*4,col:s.col})});laut(p,'freeze',2);ev({k:'ring',x:r1(p.x),y:r1(p.y),r:30,c:'#bfe8ff'})}}
 UPD.a_nruf=(q,o,k)=>{if(o.down||o.gone||k>150){q.dead=true;return}if(k<8){q.vx=q.vy=0;return}
  const dx=o.x-q.x,dy=(o.y-q.y)*YS,D=Math.hypot(dx,dy),v=Math.min(7,2.4+k*.22);if(D<16){q.dead=true;ev({k:'spark',x:r1(o.x),y:r1(o.y-20),c:'#cfeeff'});laut(q,'hit');return}
  q.vx=dx/D*v;q.vy=dy/D*v/YS;q.x+=q.vx;q.y+=q.vy;alle(q,q.r,m=>{const id=m.wl||m;if(q.hs.includes(id)||m.wl)return;q.hs.push(id);if(tr(o,m,q.d,{ur:'s1',kb:0,st:3,frz:70,sx:q.x-q.vx*4,sy:q.y-q.vy*4}))ev({k:'spark',x:r1(m.x),y:r1(m.y-18),c:'#bfe8ff'})})};

 // ========================================================== SYLVA-1: die Bluete steht 5 Sekunden. Ab Bild 34 greifen alle 40 Bilder Ranken nach bis zu sechs Gegnern im Kreis (tut weh und zieht), am Ende klappt sie zu
 const HL=300,HT=34,HG=40;
 {const f0=U[9].f;U[9].f=p=>{if(!hat('SYLVA-1'))return f0(p);const a=punkt(p);stelle(p,'nherz',a.x,a.y,98,{S:p.uS||(p.uS=[])});laut(p,'summon',3)}}
 UPD.a_nherz=(q,o,k)=>{if(k===HT){wumm(q,q.r*.5,'#e86aa8',5);eis(q.x,q.y,40)}
  if(k>=HT&&k<HL-20&&(k-HT)%HG===0){const L=[];for(const m of Wv.M)if(lebt(m)&&!m.wl&&!m.isWall&&dist(q,m)<q.r+6&&(!m.isHero||STEUER.bahn(q,m)))L.push([dist(q,m),m]);L.sort((a,b)=>a[0]-b[0]);q.zg=[];
   for(const[,m]of L.slice(0,6)){stelle(o,'nranke',q.x,q.y,8,{vx:m.x-q.x,vy:m.y-q.y});if(AU.hau(o,q,m,7,{kb:0,st:2,ur:'u',col:'#9ae04a'}))q.zg.push(m)}if(L.length)laut(q,'swing')}
  if(q.zg&&(k-HT)%HG<12)for(const m of q.zg)if(lebt(m)){zieh(m,q.x,q.y,3);if(m.mon&&!m.boss)m.slow=Math.max(m.slow|0,40)}
  if(k===HL){alle(q,60,m=>AU.hau(o,q,m,30,{kb:0,frz:70,ur:'u',col:'#ff9ac8'}));wumm(q,60,'#e86aa8',7)}if(k>HL+26)q.dead=true};
 UPD.a_nranke=(q,o,k)=>{if(k>16)q.dead=true};

 // ========================================================== VOLTAR-1: nach dem ersten Treffer zwei halbe Blitze, schraeg nach hinten weiter
 {const f0=A[8];A[8]=(p,F,w)=>{const n=Wv.proj.length,r=f0(p,F,w);if(!hat('VOLTAR-1'))return r;for(const q of Wv.proj.slice(n))if(q.t==='a_blitz'&&!q.gab){const n0=q.nach;q.nach=(m,h)=>{if(n0)n0(m,h);if(!h||q.gab||m.wl||m.isWall||m.isLat||m.isTresor||m.isThron)return;q.gab=1;const a=Math.atan2(q.vy*YS,q.vx);
    for(const s of[-.42,.42]){const b=schuss(p,'blitz',a+s,95,F.v*1.05,5,q.d*.5,{gab:1,o1:Object.assign({},q.o1,{evo:1,kb:.8})});b.x=m.x;b.y=m.y;b.z=q.z;b.hs=[m.wl||m];b.aid=q.aid}ev({k:'sfx',s:'zap'})}}return r}}

 // ========================================================== TOVA-1: Rolle, 1,6 Sekunden, lenkbar. Prallt an Mauern ab, trifft jeden hoechstens alle 40 Bilder
 const RN=96,RV=3.3;
 {const w0=updWP;updWP=function(p,i){if(p&&p.ci===15&&p.stu&&p.stu.nro&&i)p.nin=[i.ax||0,i.ay||0];return w0(p,i)}}
 {const f0=S[15];S[15]=(p,F,w)=>{if(!hat('TOVA-1'))return f0(p,F,w);p.nin=null;let n=RN;const T=[];
   sturm(p,RN*RV,RV,{nro:1,w:24,d:78,o1:{kb:6,st:8},je:m=>{T.push([m.wl||m,Wv.frame])},schritt:q=>{const R=q.rush,s=q.stu;if(!R)return;n--;
     for(let i=T.length-1;i>=0;i--)if(Wv.frame-T[i][1]>40){const j=s.hs.indexOf(T[i][0]);if(j>=0)s.hs.splice(j,1);T.splice(i,1)}
     if(R.t<n-1&&n>4){const v=wand=>{const x=q.x+cos(wand)*20,y=q.y+sin(wand)*16;return!Wv.v3||H3.los(q.x,q.y,K3D.hAt(q.x,q.y),x,y)},a=R.a,c=[PI-a,-a,a+PI].find(v)??a+PI;R.a=c;q.aim=c;R.t=n;q.nin=null;q.nst=8;laut(q,'heavy',3);ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c:'#d8c8a0',n:10})}else R.t=n;
     if(q.nst>0){q.nst--;return}const i=q.nin||(q.bot&&bot(q));if(i&&Math.hypot(i[0],i[1])>.25){const d=Math.atan2(i[1]*YS,i[0])-R.a;R.a+=clamp(Math.atan2(sin(d),cos(d)),-.085,.085);q.aim=R.a}},
    ende:q=>{q.nin=null;ev({k:'ring',x:r1(q.x),y:r1(q.y),r:34,c:'#ffe0a0'});if(AH.evo(q,1)){q.pw=F.pw;ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'PANDAWUT!',c:'#ffd890'})}}});stelle(p,'nrolle',p.x,p.y,24,{})}}
 const bot=p=>{let b=null,d=260;for(const m of Wv.M||[])if(lebt(m)&&!m.wl){const e=dist(p,m);if(e<d&&!p.stu.hs.includes(m)){d=e;b=m}}return b?[b.x-p.x,b.y-p.y]:null};
 UPD.a_nrolle=(q,o,k)=>{if(o.down||!o.stu||k>RN+20){q.dead=true;return}q.x=o.x;q.y=o.y;q.col=Math.round((o.rush?o.rush.a:o.aim)*100)};

 // Die Entwicklungen suchen die Stelle der Ultimate nach ihrer alten Art (EK.frisch). Fuer die neuen gilt der Ersatz
 const ERSATZ={u_wurz:'a_nherz'};let zu1=false;
 function anschluss(){if(zu1||typeof EK==='undefined'||!EK.frisch)return;zu1=true;const f0=EK.frisch;EK.frisch=(alt,t)=>{const L=Wv.proj.length,r=f0(alt,t);return r.length||!ERSATZ[t]?r:Wv.proj.slice(L).filter(q=>q.t===ERSATZ[t])}}
 // Flaches Ersatzbild (2D-Karten und Vorfuehrung)
 const kreis=(c,f)=>({B:q=>q.r,H:null,b:(q,k)=>AA.oval(q.x,q.y,f?f(q,k):q.r,c,'#ffffff',.3,2)});
 BILD.a_nketten=kreis('#c03020',(q,k)=>q.r*Math.min(1,k/KA,Math.max(0,(KZ+4-k)/18)));BILD.a_nsteck={B:0,H:[20,20,44,8],h:q=>AA.drehe({x:q.x,y:q.y,vx:.35,vy:1},14,c=>{sline(c,5,'#141c2c',-20,0,10,0);sline(c,2.8,'#8a5a30',-20,0,10,0)})};
 BILD.a_nruf=BILD.a_frost;BILD.a_nherz=kreis('#d85a98');BILD.a_nranke={B:0,H:[4,4,20,4],h:q=>{ctx.strokeStyle='#5aa02a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(q.x,q.y-14);ctx.lineTo(q.x+q.vx,q.y+q.vy-14);ctx.stroke()}};BILD.a_nrolle=kreis('#c8b890');
 // ---------------------------------------------------------- TEXTE in der Heldenwahl
 if(typeof attTabs==='function'){const t0=attTabs;attTabs=function(ci){const T=t0(ci);if(!WUNSCH.length||!sel||sel.gm!=='arena')return T;for(const nr of WUNSCH){const v=L[nr];if(v.ci!==ci)continue;const z=T.find(q=>q[0]==='a_'+v.k);if(z){if(v.k!=='a')z[3]=v.n;z[4]=v.d}}return T}}
 return{L,EMPF,BEW,ERSATZ,hat,setze,bewegung,steckt,get wunsch(){return WUNSCH.slice()},wuensche(l){WUNSCH=teile(l.join?l.join():l);bewegung()},KR,KA,KZ,HL,HT,HG,ST_L,RN}})();
