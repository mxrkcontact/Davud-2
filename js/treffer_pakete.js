// Fallen Thrones - TREFFER-PAKETE: drei Fassungen fuer das Gefuehl beim Treffen, im SURVIVAL und im 3 GEGEN 3, mit eigenem Akzent je Held. Nur Bild, Ton und Gefuehl, nie Spielregel
// =====================================================================================
// STANDARD ist die Auswahl des Nutzers vom 29.12.2026: TREFF-3 SAFTIG mit ZAHL-2 (EMPF unten). AUSSCHALTEN: ?impact=0 in der Adresse, dann ist das Spiel genau wie in Version 73
// Andere Fassungen: ?treff=1 KNACKIG, ?treff=2 WUCHTIG, ?treff=3 SAFTIG, ?treff=0 kein Paket. Zahlen (treffer_zahlen.js): ?zahl=1 bis 3, ?zahl=0 keine. Gemerkt wird nichts. Im Spiel: TPAK.setze(paket,zahl)
// Host: hitArena sammelt je Schritt die Treffer jedes Menschen, danach geht hoechstens EIN Ereignis je Spieler raus: {k:'tp', v Paket*10+Zahl, o Platz, n nah, g [[id, Richtung 0-63, Grad, Schaden, (x, y)], ...]}
//   id: Monster ihre Nummer, Helden -1-Platz, alles andere (Knechte) null mit Ort. Jedes Geraet zeigt nur die Ereignisse des eigenen Platzes. Gaeste nehmen Paket und Zahl vom Host, darum sehen beide dasselbe
// Grad: 0 fein (Gift, Dauerschaden), 1 leicht, 2 schwer (kritisch oder deutlich staerker als der normale Schlag), 3 Spezial, 4 Ultimate, 5 Sieg
// Ruhe: je Bild hoechstens zwei Ziele voll, eins klein, der Rest nur Funken. Nie mehr als drei Zeichen gleichzeitig (GROSS). Ab Grad 2 sind sie nach drei Bildern durchsichtig, damit man den Gegner zucken sieht. Mindestabstaende fuer Zeichen, Ton, Kamera und Vibration. Dauerfeuer macht die Kamera leiser (hitze), Getuemmel macht die Funken weniger (SRUHE.betrieb)
// Ist ein Paket an, ruht das alte Treffergefuehl (STREFF in treffergefuehl.js) und der orange Einheits-Stern bei eigenen Treffern auf Helden (effekte3d.js)
// =====================================================================================
const TPAK=(()=>{
 const YS=1.25,EMPF=[3,2],TAU=6.28319;let[pk,za]=EMPF,fern=0;
 try{const u=new URLSearchParams(location.search),t=+u.get('treff'),z=+u.get('zahl');if(u.get('impact')==='0')pk=za=0;if(u.has('treff'))pk=t>=1&&t<=3?t|0:0;if(u.has('zahl'))za=z>=1&&z<=3?z|0:0}catch(e){}
 const an=()=>!!Wv&&!!Wv.arena&&scene==='arena',gast=()=>NET.role==='guest',v=()=>gast()?fern:pk*10+za,paket=()=>v()/10|0,zahl=()=>v()%10,srv=()=>typeof SURV!=='undefined'&&SURV.an();
 // ---------------------------------------------------------- HELDEN
 // w Gewicht (Kamera, Rutschen, Groesse) | c Farbe, h hell, d tief | f Form der Splitter | m Zeichen am Treffpunkt [Form, Laenge, laengs zum Schlag?] | t, T Klang leicht und schwer [Aufnahme, laut, hoch]
 // r Reaktion des Getroffenen, malgenommen mit dem Paket: q stauchen, k kippen, d rutschen (minus = heran), h heben, s zur Seite, ro drehen, zi zittern, la laengs strecken, st starr (kein Nachfedern)
 const HE={
  0:{w:1.05,c:'#ffc850',h:'#ffffff',d:'#8a5a14',f:'scherbe',m:['schnitt',4.4,0],r:{q:.8,k:1.2,d:1.1},t:[['block',.22,1.35]],T:[['block',.5,.85]]},                        // Morvak: Stahl klirrt, goldene Splitter
  1:{w:1.32,c:'#ff9c3a',h:'#ffe2a8',d:'#6e3a12',f:'scherbe',m:['stern',1.25,0],r:{q:1.65,k:.35,d:.6},t:[['h1t',.35,1.1]],T:[['h1t',.8,.82]]},                              // Brakk: Hammer drueckt flach
  2:{w:1.2,c:'#ff4a34',h:'#ffd2a0',d:'#6a0c0c',f:'flamme',m:['sichel',1,0],r:{q:.7,k:1,d:.9,s:1.1,ro:.55},t:[['w_axt_h',.4,.8]],T:[['h2t',.7,.92]]},                       // Vorgath: Axt reisst herum
  3:{w:.74,c:'#b070ff',h:'#f4e8ff',d:'#3a1468',f:'nadel',m:['schnitt',6,0],r:{q:.5,k:.7,d:.6,s:.5,zi:1.1},t:[['w_dolch_h',.4,1.3]],T:[['h3j',.5,1.1]]},                    // Kael: zwei schnelle Stiche
  4:{w:.95,c:'#7fd0ff',h:'#ffffff',d:'#1c4a86',f:'eis',m:['schnitt',5,1],r:{q:.3,k:.5,d:1.5,la:.5,st:1},t:[['u_eis',.22,1.5]],T:[['freeze',.42,1.25]]},                    // Ulric: Speer friert fest
  5:{w:.95,c:'#3ddc84',h:'#e6ffd8',d:'#0c4a26',f:'knochen',m:['sichel',1,0],r:{q:.7,k:-.8,d:-1.15,ro:-.25},t:[['h5e',.45,1.15]],T:[['h5e',.85,.8]]},                       // Malachar: Sense zieht heran
  7:{w:.8,c:'#ffdc5a',h:'#ffffff',d:'#9a6a10',f:'feder',m:['stern',1,0,14],r:{q:-.75,k:.35,d:.5,h:1},t:[['h7l',.3,1.3]],T:[['h7t',.4,1.1]]},                               // Seraphine: Licht hebt an
  8:{w:.9,c:'#4ab8ff',h:'#fffbd0',d:'#123c8a',f:'blitz',m:['blitz',1.9,1],r:{q:.4,k:.4,d:.5,zi:2.6},t:[['zap',.3,1.3]],T:[['h8k',.6,.9]]},                                 // Voltar: Strom laesst zittern
  9:{w:.9,c:'#8ad83a',h:'#f2ffae',d:'#2e5a10',f:'blatt',m:['stern',1,0,5],r:{q:1.1,k:-.3,d:.3,s:.9},t:[['h9e',.35,1.25]],T:[['h9t',.55,.95]]},                             // Sylva: Samen platzt, Blaetter
  10:{w:.8,c:'#7ff0e0',h:'#ffffff',d:'#14686a',f:'wirbel',m:['sichel',1,0],r:{q:-.3,k:.3,d:.7,h:.45,ro:1.7},t:[['w_sense_h',.38,1.4]],T:[['h10s',.35,1.3]]},               // Zephira: Wind dreht im Kreis
  13:{w:1.05,c:'#8fe0c8',h:'#f6fff4',d:'#245a4e',f:'schaedel',m:['stern',1,0,7],r:{q:1,k:.6,d:-.4,s:-.7,ro:-.4},t:[['h5e',.35,.72]],T:[['u_knochen',.35,1.1]]},            // Rimor: Kopf beisst zu
  14:{w:.76,c:'#7a86ff',h:'#f4f0ff',d:'#241c60',f:'sichel',m:['schnitt',5,0],r:{q:.9,k:.4,d:-.3,la:-.45},t:[['w_dolch_h',.35,.85]],T:[['totgift',.4,1.4]]},                // Nell: Schatten laesst schrumpfen
  15:{w:1.2,c:'#4ee29a',h:'#f4fff8',d:'#0e5c3c',f:'tatze',m:['schnitt',4.6,1],r:{q:.4,k:.8,d:1.9},t:[['w_speer_h',.4,.8]],T:[['h1j',.5,.95]]},                             // Tova: rammt weit zurueck
  16:{w:1.35,c:'#a45cff',h:'#ffe07a',d:'#321060',f:'krone',m:['stern',1.15,0,6],r:{q:1.4,k:.2,d:.35,h:-.2},t:[['stagger',.3,.75]],T:[['h1t',.55,.66],['stagger',.4,.6]]}};    // Eskaron: Koenig drueckt nieder
 HE[6]=HE[3];HE[11]=HE[1];HE[12]=HE[9];   // die drei versteckten Helden leihen sich einen Akzent
 // ---------------------------------------------------------- PAKETE, je Grad 0 bis 5
 // halt Bilder innehalten | q stauchen, k kippen, d rutschen, h heben (Figur ist rund 40 hoch) | fe Nachfedern [Abklingen, Tempo, Dauer] | ka Kamerastoss | br Vibration in ms (nur Android) | bl weisses Blitzen (1 = wie bisher), fa Faerben in der Farbe des Helden | T Grundton
 const PA=[null,
  {n:'KNACKIG',halt:[0,2,3,3,4,4],q:[.02,.07,.12,.14,.18,.2],k:[.03,.2,.3,.34,.42,.42],d:[.3,3,5,6,8,12],h:[0,1,2,2.5,4,7],fe:[.34,.5,12],ka:[0,.9,1.9,2.4,3.2,3],br:[0,8,16,20,30,26],bl:[.2,1,1.25,1.25,1.35,1.35],fa:0,
   T:[null,[['w_dolch_h',.5,1.12],['tick',.35,.7]],[['w_klinge_h',.7,.95],['hit',.4,1.2]],[['w_speer_h',.75,.92],['hit',.5,1]],[['chargehit',.5,1.2]],[['totwucht',1.3,1.2],['w_klinge_h',.75,1.25]]]},
  {n:'WUCHTIG',halt:[0,3,5,5,7,6],q:[.04,.17,.28,.3,.38,.36],k:[.03,.17,.28,.34,.5,.5],d:[.4,3.6,7.5,9,13,20],h:[0,.6,1.2,2,3,9],fe:[.17,.27,22],ka:[0,2,4.4,5.4,7,6],br:[0,16,34,42,65,50],bl:[.2,.7,.9,.9,1,1],fa:.25,
   T:[null,[['w_faust_h',.8,.62]],[['heavy',.7,.74]],[['w_hammer_h',.85,.7],['heavy',.4,.9]],[['chargehit',.7,.72]],[['totwucht',1,.72],['heavy',.6,.62]]]},
  {n:'SAFTIG',halt:[0,2,4,4,5,4],q:[.06,.22,.32,.35,.42,.4],k:[.04,.15,.22,.26,.34,.4],d:[.4,2.4,4,5,7,13],h:[0,1.4,3,4,6,12],fe:[.13,.6,26],ka:[0,1.2,2.6,3.2,4,3.6],br:[0,10,[10,20,16],[12,20,22],[16,24,16,24,34],[14,24,34]],bl:[.1,.3,.4,.4,.5,.5],fa:.8,
   T:[null,[['hit',.6,1.18],['jump',.3,1.35]],[['combo3',.5,1.15]],[['combo3',.65,.95],['jump',.35,.9]],[['chargehit',.6,1.02],['combo3',.4,1.2]],[['totwucht',1.3,1.02],['coin',1.1,1.12]]]}];
 // ---------------------------------------------------------- HOST: Treffer sammeln
 const S=new Map();let tief=0,krit=false,altE=null;
 {const e0=ev;ev=function(e){if(tief&&(e.k==='crit'||e.k==='num'&&e.c==='#ff2a2a'))krit=true;if(e.k==='tr'&&pk&&an())return;return e0(e)}}
 function grad(p,o,b,kr){const w=AH.W[p.ci],n=w?AH.EINS*w.d/100/REGEL.schaden:0,u=o.ur==='u'||o.critx===1e-9||!!PJ&&PJ.t.startsWith('u_')||!o.ur&&p.act==='ult';if(o.dt)return u||b*(o.mul||1)>n*.5?1:0;if(u)return 4;if(o.chain)return 0;if(o.ur==='s1'||!o.ur&&p.act==='special')return 3;
  return kr||n&&b*(o.mul||1)>n*1.4?2:1}
 {const h0=hitArena;hitArena=function(p,m,b,o={}){if(!(pk||za)||!p||!p.isHero||p.bot||p.feind||!m||m===p||o.ware||!an()||gast())return h0(p,m,b,o);
   const q=m.kh||m,held=!!q.isHero&&!q.fm,mon=!!m.mon&&!m.kh;if(!held&&!mon&&!m.knecht)return h0(p,m,b,o);
   const v0=q.hp,k0=krit;tief++;krit=false;let d,kr;try{d=h0(p,m,b,o)}finally{tief--;kr=krit;krit=k0}if(!(d>0))return d;
   let L=S.get(p.slot);if(!L)S.set(p.slot,L=new Map());const tot=v0>0&&(q.hp<=0||q.down),g=tot?5:grad(p,o,b,kr),nah=Math.hypot(m.x-p.x,(m.y-p.y)*YS)<95&&(p.act==='light'||p.act==='special')?1:0;
   let dx=m.x-(o.sx??p.x),dy=(m.y-(o.sy??p.y))*YS;if(Math.hypot(dx,dy)<2){dx=m.x-p.x;dy=(m.y-p.y)*YS}const w=Math.round(Math.atan2(dy,dx)/TAU*64)&63,id=held?-1-q.slot:mon?m.id:null,key=id??q,a=L.get(key);
   if(!a)L.set(key,{z:id===null?[null,w,g,d,Math.round(m.x),Math.round(m.y)]:[id,w,g,d],n:nah,kr});else{a.z[3]+=d;if(g>=a.z[2]){a.z[1]=w;a.z[2]=g;a.n=nah}}return d}}
 {const s0=stepArena;stepArena=function(){stell();S.clear();s0();if(!S.size)return;for(const[o,L]of S){const A=[...L.values()].sort((a,b)=>b.z[2]-a.z[2]||b.z[3]-a.z[3]),g=A.slice(0,7).map(a=>{a.z[3]=Math.max(1,Math.round(a.z[3]));return a.z});ev({k:'tp',v:pk*10+za,o,n:A[0].n,g})}S.clear()}}
 // Paket an: altes Treffergefuehl ruht. Paket aus: es kommt zurueck
 function stell(){const soll=paket()>0;if(soll===!!altE)return;if(soll){altE=[STREFF.f1,STREFF.f2];STREFF.setze('0','0');TFORM.an()}else{STREFF.setze(...altE);altE=null}}
 // ---------------------------------------------------------- JEDES GERAET: nur der eigene Platz
 const Z=new Map(),RUF=[];let V0=null,ich={t:-99,h:0,a:0,g:0},tK=-99,sK=0,tB=-99,tS=0,fremdT=0,hitze=0,tH=0,hand=1,serie=0,tR=-99;
 const zuerst=()=>{if(V0!==Wv){V0=Wv;Z.clear();GZ.length=0;ich={t:-99,h:0,a:0,g:0};tK=tB=tR=-99;hitze=serie=0;tH=tick}};
 const rueck=(t,h)=>t<0?0:t<h?t:Math.max(0,h-(t-h));   // Rueckstand der Haltung: waechst waehrend des Innehaltens, danach holt sie in doppeltem Tempo auf
 const ziel=q=>{const id=q[0];if(id===null)return{x:q[4],y:q[5],t:'knecht'};if(id<0)return Wv.P[-1-id]||null;return Wv.al.find(m=>m.id===id&&m.mon)||null};
 const hoehe=m=>m.isHero||m.ci!==undefined&&!m.mon?44:(MT[m.t]||{h:30}).h;
 EREIGNIS.tp=e=>{if(gast()){fern=e.v|0;stell()}if(!an()||e.o!==mySlot()||!Array.isArray(e.g)||!e.g.length)return;zuerst();for(const f of RUF)f(e);const n=paket(),C=PA[n],p=Wv.P[e.o];if(!C||!p)return;const H=HE[p.ci]||HE[0];
  hitze=Math.max(0,hitze-(tick-tH)/40);tH=tick;const s=Math.max(...e.g.map(q=>q[2])),ruhig=1/(1+hitze*.09),HA=Math.min(C.halt[s],Math.max(1,Math.round(SDAUER.takt(p)*(s>2?.16:.1))));
  if(s){hitze=Math.min(10,hitze+1);serie=tick-tR<80?serie+1:0;tR=tick;hand=-hand}
  let nr=0;for(const q of e.g){const[id,w,g]=q,a=w/64*TAU,m=ziel(q),z=id===null?null:Z.get(id),eng=z&&tick-z.t<6&&z.g>=g;
   if(id!==null&&!(z&&tick-z.t<7&&z.g>g))Z.set(id,{t:tick,a,g,H,h:z&&tick-z.t<=z.h*2+1?0:g?HA:0,s:hand});
   if(m&&g&&!eng&&nr<5){nr++;male(n,H,g,m,a,nr>2?.45:1)}}
  if(s&&e.n&&tick-ich.t>ich.h*2+2)ich={t:tick,h:HA,a:e.g[0][1]/64*TAU,g:s};
  if(!s)return;ton(n,s,p,H);const a=e.g[0][1]/64*TAU,k=C.ka[s]*H.w*ruhig,zu=H.r.d<0?-1:1;
  if(tick-tK>=(k>sK*1.3?7:18)){tK=tick;sK=k;KAM.stoss(Math.cos(a)*zu,Math.sin(a)*zu,k);if(s>=4&&n>1)KAM.puls(1+(n===3?.035:.025)*(s===4?1.3:1),n===3?16:22)}
  if(tick-tB>=(s>1?10:16)&&typeof KOFX!=='undefined'){tB=tick;KOFX.brumme(C.br[s])}
  if(Z.size>48)for(const[k,z]of Z)if(tick-z.t>50)Z.delete(k)};
 // ---------------------------------------------------------- BILD am Treffpunkt
 const rn=(a,b)=>a+Math.random()*(b-a);
 function male(n,H,g,m,a,f){const W=typeof FX3!=='undefined'&&FX3.an&&FX3.W;if(!W||W.q===undefined||!A3D.on||!TFORM.an())return;
  const c=Math.cos(a),s=Math.sin(a),h=hoehe(m),R=(m.r||9)*.7,bo=typeof m.z==='number'?m.z:K3D.hAt(m.x,m.y),x=m.x-c*R,z=m.y*YS-s*R,y=bo+Math.min(m.boss?44:27,h*.55);
  const voll=f*(typeof SRUHE!=='undefined'?1-.5*SRUHE.betrieb():1)*(W.q?1:.6),gr=(.72+.28*H.w)*(f<1?.75:1)*(m.boss?1.25:1)*(g===5&&m.mon&&!m.boss?m.t==='mons'?.85:.7:1);
  const o={x,y,z,a,c,s,bo,X:m.x,Z:m.y*YS,gr,f:voll,zahl:k=>k*voll<.5?0:Math.max(1,Math.round(k*voll))},gz=platz(g);if(!gz)return funken(H,g,o);o.gz=gz;o.du=g>1?3:0;MAL[n](W,H,g,o)}
 // Splitter in der Form des Helden: fliegen in Schlagrichtung auseinander
 function splitter(H,o,n,r,v,x={}){const zu=H.r.d<0?Math.PI:0,F=H.f,gerade=F==='nadel'||F==='flamme'||F==='blitz',gross=F==='schaedel'||F==='krone'||F==='tatze'?1.2:F==='wirbel'?1.25:1;
  for(let i=0;i<n;i++){const w=o.a+zu+(i-(n-1)/2)/Math.max(1,n)*(x.w??2)+rn(-.25,.25),V=v*rn(.65,1.15),st=F==='nadel'?3.4:F==='feder'||F==='blatt'||F==='knochen'?1.7:F==='eis'||F==='flamme'?1.8:F==='blitz'?1.6:1;
   TFORM.neu(F,o.x,o.y+rn(-3,5),o.z,{r:r*gross*rn(.8,1.2)/(st>1.5?1.25:1),st,a:gerade?w:undefined,w:gerade?0:F==='krone'||F==='schaedel'||F==='tatze'?rn(-.4,.4):rn(0,TAU),dw:gerade?0:rn(-.2,.2)*(x.dw??1),vx:Math.cos(w)*V,vz:Math.sin(w)*V,vy:rn(.5,1.15)*V*(x.h??.7),g:x.g??.1,d:x.d??.92,l:rn(.8,1.2)*(x.l||18),c:i%3===2?H.h:H.c,c2:H.h,h:x.wa||0,bo:o.bo+2})}}
 const zeichen=(H,o,r,l,w,x)=>{const[F,st,la,n]=H.m;TFORM.neu(F,o.x,o.y,o.z,Object.assign({r:F==='schnitt'?r*.36:F==='stern'?r*.8:F==='blitz'?r*.62:r*.85,st:F==='sichel'?1.15:st,a:la?o.a:undefined,w:la?w*.35:w,n:n||9,c:H.c,c2:H.h,l,gz:o.gz,du:o.du},x))};
 // Hoechstens GROSS Zeichen gleichzeitig. Ist alles voll, weicht das aelteste schwaechere, sonst gibt es fuer dieses Ziel nur Funken
 const GROSS=3,GZ=[];let gzNr=0;
 function platz(g){for(let i=GZ.length-1;i>=0;i--)if(tick-GZ[i].t>=GZ[i].l||tick<GZ[i].t)GZ.splice(i,1);
  if(GZ.length>=GROSS){let j=-1;for(let i=0;i<GZ.length;i++)if(GZ[i].g<g&&(j<0||GZ[i].g<GZ[j].g))j=i;if(j<0)return 0;TFORM.raus(GZ[j].nr);GZ.splice(j,1)}GZ.push({nr:++gzNr,g,t:tick,l:g>2?16:11});return gzNr}
 function funken(H,g,o){const n=g>2?3:2;for(let i=0;i<n;i++){const w=o.a+rn(-.7,.7),v=rn(2.2,3.8);TFORM.neu('nadel',o.x,o.y,o.z,{r:1.5,st:3.6,a:w,vx:Math.cos(w)*v,vz:Math.sin(w)*v,vy:rn(-.1,1),d:.86,l:rn(7,11),c:i%2?H.c:H.h,c2:'#ffffff'})}}
 const MAL=[null,
 // 1 KNACKIG: ein scharfes Zeichen, Nadeln in Schlagrichtung, nach wenigen Bildern weg
 (W,H,g,o)=>{const r=[0,14,17,18,20,23][g]*o.gr,st=H.m[0]==='stern',strich=(k,w,l,v,c)=>TFORM.neu('schnitt',o.x,o.y,o.z,{r:r*k*.24,st:6.5,w,c:c||H.c,c2:'#ffffff',l,v,gz:o.gz,du:o.du});
  if(st)strich(g<2?1.2:1,.5*hand,g>2?11:9,0);else zeichen(H,o,r*(g<2?1.2:1),g>2?11:9,.6*hand);strich(.62,1.57+.3*hand,7,0,H.h);
  if(g>1)strich(1.02,-.72*hand,g>2?12:10,2);if(g===4){strich(1.25,1.57,13,4);strich(1.25,0,13,5)}
  const n=o.zahl([0,3,5,6,9,9][g]);for(let i=0;i<n;i++){const w=o.a+(i-(n-1)/2)*.22+rn(-.1,.1),v=rn(3.2,5)*(1+g*.09);TFORM.neu('nadel',o.x,o.y,o.z,{r:1.5+g*.16,st:4.6,a:w,vx:Math.cos(w)*v,vz:Math.sin(w)*v,vy:rn(-.2,1.1),d:.86,l:rn(7,11)+g,c:i%2?H.c:H.h,c2:'#ffffff'})}
  if(g===4)TFORM.neu('ring',o.x,o.y,o.z,{r:r*1.15,c:H.c,c2:'#ffffff',l:9,h:2,gz:o.gz,du:4});splitter(H,o,o.zahl([0,0,2,3,5,6][g]),3.6+g*.25,2.5,{l:16,w:1.5});
  if(g===5)for(const w of[0,.785,1.57,2.356])TFORM.neu('schnitt',o.X,o.y,o.Z,{r:r*.23,st:7,w,c:H.h,c2:'#ffffff',l:11,v:3,gz:o.gz,du:4})},
 // 2 WUCHTIG: dumpfer breiter Stern, Welle am Boden, Staub, Brocken, Risse
 (W,H,g,o)=>{const r=[0,14,17,18,20.5,23][g]*o.gr;TFORM.neu('stern',o.x,o.y,o.z,{r,n:11,w:rn(0,1),c:H.d,c2:H.c,l:g>2?14:11,gz:o.gz,du:o.du});TFORM.neu('stern',o.x,o.y,o.z,{r:r*.62,n:9,w:rn(0,1),c:H.h,c2:'#ffffff',l:g>2?8:6,v:1,gz:o.gz,du:o.du});
  if(H.m[0]!=='stern'&&g>1)zeichen(H,o,r*.85,12,.5*hand,{v:1,st:Math.min(4.2,H.m[1])});
  if(o.f>.3)W.bogen(1,o.X,o.bo+1.3,o.Z,{w:3.1416,r0:5,r1:[0,19,32,38,56,54][g]*o.gr,l:9+g*2,c:g>1?H.c:'#ffffff',c2:H.d});
  const st=o.zahl([0,2,5,6,10,10][g]);for(let i=0;i<st;i++){const w=o.a+rn(-1.3,1.3),v=rn(.8,2);W.ball(o.X+Math.cos(w)*5,o.bo+2,o.Z+Math.sin(w)*5,rn(2.2,3.8)*(1+g*.1),W.ERDE(),{vx:Math.cos(w)*v,vz:Math.sin(w)*v,vy:rn(.15,.6),l:rn(16,28)})}
  if(g>1)W.brocken(o.X,o.bo+3,o.Z,o.zahl([0,0,3,4,8,7][g])||1,H.w>1.1?W.STEIN():H.d,1.2+g*.18);
  splitter(H,o,o.zahl([0,1,2,3,5,6][g]),4.6+g*.4,1.9,{g:.17,l:26,h:1.1,w:2.4});
  if(g>3||g===3&&H.w>1.1||g===2&&H.w>1.25)W.decke(0,o.X,o.bo+1,o.Z,{r:(g>3?30:20)*o.gr,l:g>3?46:30,g:4,c:H.c,c2:H.d});
  if(g>3){W.bogen(1,o.X,o.bo+1.4,o.Z,{w:3.1416,r0:3,r1:32*o.gr,l:12,c:'#ffffff',c2:H.c})}},
 // 3 SAFTIG: Comic-Stern in der Farbe des Helden springt auf, viele kleine Zeichen des Helden purzeln
 (W,H,g,o)=>{const r=[0,14.5,16.5,17.5,19.5,21][g]*o.gr;TFORM.neu('stern',o.x,o.y,o.z,{r,n:[0,9,11,11,14,13][g],w:rn(0,1),dw:.03*hand,c:H.c,c2:'#ffffff',l:g>2?15:11,h:1,gz:o.gz,du:o.du});
  if(g>1)TFORM.neu('stern',o.x,o.y,o.z,{r:r*.62,n:7,w:rn(0,1),dw:-.05*hand,c:H.h,c2:H.c,l:g>2?13:10,h:1,v:2,gz:o.gz,du:o.du&&2});
  if(g>1)TFORM.neu('ring',o.x,o.y,o.z,{r:r*1.3,c:H.h,c2:'#ffffff',l:12,h:2,v:1,gz:o.gz,du:4});if(g===4)TFORM.neu('ring',o.x,o.y,o.z,{r:r*1.55,c:H.c,c2:'#ffffff',l:14,h:2,v:5,gz:o.gz,du:4});
  splitter(H,o,o.zahl([0,3,4,5,7,8][g]),4+g*.3,2.1+g*.12,{g:.13,l:26+g*2,h:1.25,w:3.4,wa:0});
  const n=o.zahl([0,2,3,4,5,6][g]);for(let i=0;i<n;i++){const w=rn(0,TAU),v=rn(.8,1.9);W.ball(o.x,o.y,o.z,rn(1.4,2.5)*(1+g*.06),i%2?H.c:H.h,{vx:Math.cos(w)*v,vz:Math.sin(w)*v,vy:rn(.3,1.1),l:rn(12,20)})}
  // Sieg: das Zeichen des Helden steigt gross auf
  if(g===5)TFORM.neu(H.f,o.X,o.y+8,o.Z,{r:H.f==='nadel'?4.5:9*o.gr,st:H.f==='nadel'?3:H.f==='feder'||H.f==='blatt'||H.f==='knochen'||H.f==='eis'||H.f==='flamme'||H.f==='blitz'?1.6:1,w:H.f==='krone'||H.f==='schaedel'||H.f==='tatze'?0:.7,vy:.75,d:1,l:34,c:H.c,c2:H.h,h:1,v:4})}];
 // ---------------------------------------------------------- VERFORMEN: alle Knochen um den Fusspunkt. e = 1 beim Treffer, federt je Paket anders aus
 let JETZT=null;
 function verformen(s,o){const z=JETZT;if(!z)return;const C=PA[paket()];if(!C)return;const t=tick-z.t+(typeof SCHRITTF==='number'?SCHRITTF-1:0),u=t-z.h,r=z.H.r,ko=z.g===5&&z.mon,[ab,tp,da]=C.fe;if(u>(ko?34:da))return;
  const wert=n=>C[n][z.g],e=u<=0?1:Math.exp(-u*(r.st?ab*.7:ab))*(r.st?1:Math.cos(u*tp)),f=(z.boss?.3:z.mon?1:.62)*(u<=0&&z.h?1:1),k0=ko?u<=0?.6:.6+.4*Math.min(1,u/6):e;
  const q=wert('q')*(r.q??1)*e*f,k=wert('k')*(r.k??1)*k0*f,d=wert('d')*(r.d??1)*z.H.w*(ko?(r.d<0?.4:1)*(1-Math.exp(-Math.max(0,u+1)*.2)):e)*f,s2=wert('k')*(r.s||0)*e*f*z.s,ro=(r.ro||0)*C.k[z.g]*2.2*e*f*(z.s||1),la=(r.la||0)*wert('q')*1.6*e*f;
  let hy=(r.h||0)*wert('h')*Math.max(0,u<=0?.5:Math.sin(Math.min(1,u/(da*.6))*3.1416))*f;if(ko&&u>0)hy+=wert('h')*Math.max(0,Math.sin(Math.min(1,u/15)*3.1416));
  const zi=(r.zi||0)*Math.abs(u<=0?1:Math.exp(-u*.2))*f*(1+z.g*.2),jx=zi?Math.sin(t*2.7)*zi:0,jz=zi?Math.cos(t*3.3)*zi:0;
  const cx=Math.cos(z.a),cz=Math.sin(z.a),sy=Math.max(.3,1-q),sx=1+q*.55,c=Math.cos(ro),d2=Math.sin(ro),X=o.x,Y=o.y,N=o.z,tx=d*cx+jx,tz=d*cz+jz;
  for(const b of s.bones){const m=b.matrixWorld.elements;for(let i=0;i<16;i+=4){const w=i===12;let x=(w?m[12]-X:m[i])*sx,n=(w?m[14]-N:m[i+2])*sx;const y=(w?m[13]-Y:m[i+1])*sy,g=(x*cx+n*cz)*la;x+=g*cx;n+=g*cz;const x1=x*c-n*d2,n1=x*d2+n*c;
    m[i]=x1+y*(k*cx-s2*cz)+(w?X+tx:0);m[i+1]=y+(w?Y+hy:0);m[i+2]=n1+y*(k*cz+s2*cx)+(w?N+tz:0)}}
  // Faerben in der Farbe des Helden statt nur weiss
  if(C.fa&&t<8&&z.g){const M=s.mesh.material;if(M&&M.emissive){const h=z.H.c,j=C.fa*(t<2?1:1-(t-2)/6)*.75;M.emissive.setRGB(parseInt(h.slice(1,3),16)/255*j,parseInt(h.slice(3,5),16)/255*j,parseInt(h.slice(5,7),16)/255*j)}}}
 const haken=()=>{if(typeof H3D==='undefined'||H3D._tpak)return;H3D._tpak=1;
  {const n0=H3D.nach;H3D.nach=function(s,o){if(n0)n0(s,o);if(JETZT)verformen(s,o)}}
  const mit=(z,p,f)=>{const C=PA[paket()],t=tick-z.t,at=p.at,l=z.h?rueck(t,z.h):0,b0=H3D.blz;H3D.blz=t<9?C.bl[z.g]:b0;JETZT=z;if(l>0&&typeof at==='number')p.at=Math.max(0,at-l);try{return f()}finally{p.at=at;JETZT=null;H3D.blz=b0}};
  {const a0=H3D.ally;H3D.ally=function(a){if(!paket()||!a||!a.mon||!an())return a0.apply(this,arguments);zuerst();const z=Z.get(a.id);if(!z||tick-z.t>40){if(!srv())return a0.apply(this,arguments);const b0=H3D.blz;H3D.blz=.3;try{return a0.apply(this,arguments)}finally{H3D.blz=b0}}z.mon=1;z.boss=a.boss;return mit(z,a,()=>a0.apply(this,arguments))}}
  {const h0=H3D.hero;H3D.hero=function(p){if(!paket()||!p||!an()||V0!==Wv||p.slot===undefined)return h0.apply(this,arguments);
    if(p===Wv.P[mySlot()]){const t=tick-ich.t;if(p.down||t>14||p.act!=='light'&&p.act!=='special')return h0.apply(this,arguments);const at=p.at,l=rueck(t,ich.h);if(l>0)p.at=Math.max(0,at-l);try{return h0.apply(this,arguments)}finally{p.at=at}}
    const z=Z.get(p.fm?p.fm.id:-1-p.slot);if(!z||p.down||tick-z.t>30)return h0.apply(this,arguments);z.mon=0;return mit(z,p,()=>h0.apply(this,arguments))}}
  // Eigener Treffer auf einen Helden: der orange Einheits-Stern weicht dem Zeichen des Pakets
  if(typeof FX3!=='undefined'&&FX3.an){const w0=FX3.held;FX3.held=function(p){const z=p&&paket()&&an()&&Z.get(p.fm?p.fm.id:-1-p.slot);if(!z||tick-z.t>3)return w0.apply(this,arguments);const t0=FX3.treffer;FX3.treffer=()=>{};try{return w0.apply(this,arguments)}finally{FX3.treffer=t0}}}};
 {const s0=startArena;startArena=function(...a){fern=0;const r=s0.apply(this,a);haken();stell();return r}}
 // ---------------------------------------------------------- TON: Grundton des Pakets und Akzent des Helden, liegt ueber dem Klang der Waffe. Nur Aufnahmen aus ton/klaenge.m4a
 // Paket 3: trifft man schnell hintereinander, steigt der Ton wie auf einer Leiter
 const LEITER=[0,2,4,5,7,9,11,12];let TJ=null;
 for(const n of[1,2,3])for(const g of[1,2,3,4,5]){const k='tp'+n+g;SFXE[k]=()=>{if(typeof AUFNAHME==='undefined'||!TJ)return;const w=.97+Math.random()*.06,st=n===3&&g<3?Math.pow(2,LEITER[Math.min(serie,7)]/12*.6):1;for(const[a,l,h]of PA[n].T[g])AUFNAHME.spiel(a,l,h*w*st);for(const[a,l,h]of g>1?TJ.T:TJ.t)AUFNAHME.spiel(a,l*(g>3?.8:1),h*w)};SFXL[k]=g>1?110:85;SFXW[k]=.05}
 function ton(n,g,p,H){const j=performance.now();if(j-tS<(g>1?60:85))return;tS=j;TJ=H;try{sfx('tp'+n+g,{x:p.x,y:p.y})}finally{TJ=null}}
 // Schlaggeraeusche von Tuermen und Truppen machen Platz, wie im alten Treffergefuehl
 {const x0=execEvent;execEvent=function(e){if(e.k==='sfx'&&e.lq&&paket()&&(e.s==='hit'||e.s==='heavy')&&srv()){const j=performance.now();if(j-tS<130||j-fremdT<160)return;fremdT=j}return x0(e)}}
 return{HE,PA,EMPF,Z,RUF,GZ,GROSS,ziel,hoehe,paket,zahl,setze(a,b){if(a>=0&&a<=3)pk=a|0;if(b>=0&&b<=3)za=b|0;stell();return[pk,za]},get pk(){return pk},get za(){return za}}})();
