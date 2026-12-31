// Fallen Thrones - PAUSE (Taste P, Knopf II, versteckter Tab) und RUNDE (laufende Runde in Wellen Solo merken). Nur ohne Online-Mitspieler
// ---------------------------------------------------------- PAUSE
// Solange PAUSE.an() oder der Countdown laeuft, ruft main.js kein Spiel auf und zaehlt tick nicht weiter: alles steht wirklich still.
const PAUSE=(()=>{
 const ZAHL=40,BW=216,BH=22;let an=0,z=0,wahl=0,sicht='',uhr=0;
 const allein=()=>NET.role!=='host'&&NET.role!=='guest',wellen=()=>scene==='waves';
 const darf=()=>allein()&&((scene==='waves'||scene==='arena')&&!!Wv&&Wv.phase!=='over'||scene==='fight'&&!!G);
 const zoomDa=()=>scene==='arena'&&typeof KAMN!=='undefined'&&KAMN.an();   // 3D-Kampf mit Kamera NAH: Zoom waehlbar (kamera_nah.js)
 const messDa=()=>typeof MESS!=='undefined';   // Messanzeige an/aus (messung.js)
 const punkte=()=>['WEITER','STEUERUNG',...(zoomDa()?['ZOOM: '+KAMN.zoomName()]:[]),...(messDa()?['MESSUNG: '+(MESS.an()?'AN':'AUS')]:[]),wellen()?RUNDE.da()?'SPEICHERN UND BEENDEN':'BEENDEN':zuZweit()?'ZUR AUSWAHL':'VERLASSEN'];
 const zuZweit=()=>scene==='fight'&&!!sel&&sel.ctrl==='local';   // Duell zu zweit an einem Geraet: zurueck in die Auswahl
 const Y=i=>{const n=punkte().length;return n>=5?88+i*24:n===4?98+i*25:112+i*28},X=W/2-BW/2;
 function auf(){if(an||!darf())return false;an=1;z=0;wahl=0;sicht='';uhr=0;exitArm=0;shake=0;pressed.clear();mouse.click=false;TOUCH.stick=null;TOUCH.btn={};TOUCH.edge.clear();leiser(true);sfx('tick');return true}
 function weiter(){an=0;z=ZAHL*3;sicht='';sfx('select')}
 const ende=()=>{an=z=0;sicht='';TOUCH.edge.clear();leiser(false)};
 function los(i){const P=punkte(),n=P.length,t=P[i]||'';if(t.startsWith('ZOOM')){KAMN.zoomWeiter();return}if(t.startsWith('MESSUNG')){MESS.um();sfx('tick');return}if(i===n-1)i=2;if(i===0)return weiter();if(i===1){sicht='tasten';ci_=TOUCH.on?3:wellen()?0:scene==='arena'?1:2;sfx('select');return}const w=wellen(),l=zuZweit();ende();sfx('select');if(w)RUNDE.sichern();if(l)openLobby('local',true);else quitToMenu()}
 // true = das Spiel steht in diesem Schritt
 function step(){if(!an&&!z)return false;if(!darf()){ende();return false}uhr++;sfxCount=0;
  if(z){if(anyP(['KeyP','Escape'])){z=0;auf();return true}if(--z===0)ende();else if(z%ZAHL===0)sfx('tick');return true}
  if(sicht){const s=scene;stepControls();if(scene!==s){scene=s;sicht=''}return true}
  if(anyP(['KeyP','Escape'])){weiter();return true}
  const n=punkte().length;if(wahl>=n)wahl=0;if(anyP(['KeyW','ArrowUp'])){wahl=(wahl+n-1)%n;sfx('tick')}if(anyP(['KeyS','ArrowDown'])){wahl=(wahl+1)%n;sfx('tick')}
  for(let i=0;i<n;i++)if(inR(X,Y(i),BW,BH)){if(mouse.moved)wahl=i;if(mouse.click){los(i);return true}}
  if(anyP(['Enter','Space','KeyF']))los(wahl);return true}
 function draw(){if(z){const n=Math.ceil(z/ZAHL),u=(z%ZAHL||ZAHL)/ZAHL;ctx.save();ctx.globalAlpha=.4+.6*u;circ(ctx,W/2,H/2-6,24,'rgba(2,10,18,.75)');txt(String(n),W/2,H/2-18,24,'#ffe080','center','#2a1a00');ctx.restore();return}
  if(!an)return;if(sicht){drawControls();return}ctx.save();ctx.fillStyle='rgba(2,8,16,.72)';ctx.fillRect(-OX,0,CW,H);if(wellen()&&!Wv.arena)RUHE.menue(Wv.P[mySlot()]);const g5=punkte().length>=5;if(g5){tafel(W/2-130,58,260,178);titel('PAUSE',70)}else{tafel(W/2-130,66,260,162);titel('PAUSE',80)}
  punkte().forEach((t,i)=>btn(X,Y(i),BW,BH,t,i===wahl));
  const r=wellen()&&RUNDE.da();txt(wellen()?r?'GESICHERT: NACH WELLE '+r.wave:'GESICHERT WIRD NACH JEDER WELLE':TOUCH.on?'DAS SPIEL WARTET AUF DICH':'P = WEITERSPIELEN',W/2,g5?218:204,8,'#9fd8ff','center');
  if(wellen()&&r&&Wv.phase!=='break')txt('WELLE '+Wv.wave+' BEGINNT DANN NEU',W/2,216,8,'#8aa4b0','center');ctx.restore()}
 // Knopf oben und Escape: ohne Mitspieler Pause statt Verlassen. Online bleibt alles beim Alten
 const e0=exitCheck;exitCheck=function(){if(!darf()||Wv&&!Wv.arena&&BUCH.ov())return e0();if(anyP(['Escape','KeyP'])||clickR(...EXR()))auf();return false};
 const d0=drawExit;drawExit=function(){if(!darf())return d0();if(an||z||Wv&&!Wv.arena&&BUCH.ov())return;ctx.save();if(scene==='arena')ctx.globalAlpha*=.6;btn(...EXA(),'',false);ctx.fillStyle='#e8f4f8';for(const d of[-4,1.5])ctx.fillRect(EXX()+18+d,scene==='arena'?6.5:5,2.5,7);ctx.restore()};
 const o0=overlayUp;overlayUp=function(){return!!an||o0()};                                // die Spielknoepfe am Handy ruhen
 const q0=quitToMenu;quitToMenu=function(){if(an||z)ende();q0()};
 if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.hidden)auf()});
 return{step,draw,auf,weiter,darf,an:()=>!!an,steht:()=>!!(an||z),zahl:()=>z}})();

// ---------------------------------------------------------- RUNDE MERKEN (nur Wellen Solo)
// davud_runde: ein Platz. Gesichert wird nach jeder geschafften Welle, beim Start der naechsten (mit allem aus der Pause) und beim Beenden in der Pause.
// Ein Stand ist immer eine PAUSE zwischen zwei Wellen. Wer verliert, verliert auch den Stand. Was nicht genau passt, wird verworfen
const RUNDE=(()=>{
 const KEY='davud_runde',VER=1,ohneV=new Set(['P','M','proj','q','over','kw','tw','al','phase','banner','bsub','qn','sg','au','auN','zl']),objV=['rk','eiN'],objP=['evo','evoQ','e2','stk','st','it','kb','sh','ups','choices'];
 const fluechtig={mv:null,rush:null,buf:null,act:'idle',at:0,dash:0,flash:0,tapK:'',tapT:-99,down:false,rv:0,gone:false,inv:60,rd:0};
 const NH=17,marke=()=>[NH,UPG.length,KOMBI.length,WARE.length,DIFF.length].join('-');   // andere Anzahl = anderes Spiel: alter Stand passt nicht mehr. NH fest: neue Helden kommen nur hinten dazu und koennen keine WELLEN spielen, darum bleibt eine gemerkte Runde gueltig
 let alt=null,neu=true,frisch=0;                                                          // alt: gepruefter Stand, neu: erst noch lesen
 // Staende bis Version 10 (29 Karten, 12 Kombinationen): jede alte Karte wird zu der neuen, in der sie aufgegangen ist. Alle Werte in p.st bleiben, es geht also nichts verloren
 const ALT='hp dashd dmg as crit crit light ls hp dmg dmg armor as aura poison frost as boom armor falcon orbit ls dmg dashd falcon armor meteor hole hp'.split(' '),ALTN='hp spd dmg as crit critd light ls regen range coin armor cdr aura poison frost double boom thorns shade orbit exec xp dashd falcon guard meteor hole phoenix'.split(' '),ALTK={gewitter:'durst',eisring:'splitter',schatten:'giftwolke',henker:'durst',quelle:'stachel'};
 const umrechnen=o=>{if(!obj(o)||o.v!==VER||o.m!==[NH,29,12,WARE.length,DIFF.length].join('-')||!obj(o.p)||!obj(o.V))return o;
  const p=o.p,um=c=>({i:UPG.findIndex(u=>u.k===ALT[c.i]),r:c.r}),stk={};for(const k in p.stk){const j=ALTN.indexOf(k),z=j<0?k:ALT[j];stk[z]=(stk[z]||0)+p.stk[k]}p.stk=stk;p.ups=p.ups.map(um);
  if(p.choices){const C=[];for(const c of p.choices.map(um)){if(C.some(q=>q.i===c.i))c.i=UPG.findIndex((u,i)=>!u.leg&&!C.some(q=>q.i===i)&&!p.choices.some(q=>ALT[q.i]===u.k));C.push(c)}p.choices=C}
  p.kb=[...new Set(p.kb.map(k=>ALTK[k]||k).concat(KOMBI.filter(K=>stk[K.a]&&stk[K.b]).map(K=>K.k)))];p.ew=p.picked&&p.evoQ.length&&!(p.sh&&!p.sh.z)?1:0;o.V.rk=null;o.m=marke();return o};
 const solo=()=>scene==='waves'&&!!Wv&&!Wv.arena&&NET.role!=='host'&&NET.role!=='guest'&&!!Wv.P[0]&&!Wv.P[1]&&!Wv.P[2];
 const prim=v=>v===null||typeof v==='string'||typeof v==='boolean'||typeof v==='number'&&isFinite(v);
 const flach=o=>{const r={};for(const k in o)if(prim(o[k]))r[k]=o[k];return r};
 function bau(V,sieg){const v={},p={},P=V.P[0];for(const k in V)if(!ohneV.has(k)&&(prim(V[k])||objV.includes(k)))v[k]=V[k];for(const k in P)if(!(k in fluechtig)&&(prim(P[k])||objP.includes(k)))p[k]=P[k];
  return{v:VER,m:marke(),sieg:sieg?1:0,V:v,p,tw:V.tw.filter(t=>t.hp>0).map(flach),al:V.al.filter(a=>a.act!=='die').map(flach)}}
 function schreib(sieg){try{const s=JSON.stringify(bau(Wv,sieg));if(!pruefe(JSON.parse(s)))return false;store.set(KEY,s);neu=true;return true}catch(e){return false}}
 const sichern=()=>solo()&&Wv.phase==='break'&&!Wv.P[0].down?schreib():false;
 function weg(){store.set(KEY,'');alt=null;neu=false}

 // ------- Pruefen: lieber einen guten Stand zu viel verwerfen als mit einem kaputten spielen
 const zahl=v=>typeof v==='number'&&isFinite(v),ganz=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),wie=(a,b)=>{for(const k in b)if(prim(b[k])&&b[k]!==null&&!(k in fluechtig)&&typeof a[k]!==typeof b[k]&&!(k==='sh'))return false;return true};
 const karte=c=>obj(c)&&ganz(c.i,0,UPG.length-1)&&ganz(c.r,0,RAR.length-1),zahlen=o=>obj(o)&&Object.values(o).every(zahl),imFeld=o=>obj(o)&&Object.values(o).every(prim)&&zahl(o.x)&&zahl(o.y)&&o.x>-60&&o.x<540&&o.y>40&&o.y<320&&o.o===0;
 function pruefe(o){try{if(!obj(o)||o.v!==VER||o.m!==marke()||!obj(o.V)||!obj(o.p)||!Array.isArray(o.tw)||!Array.isArray(o.al)||o.tw.length>60||o.al.length>120)return null;const V=o.V,p=o.p;
  if(!ganz(V.df,0,DIFF.length-1)||!ganz(V.world,0,WORLDS.length-1)||!ganz(V.wave,1,9999)||!ganz(p.ci,0,CHARS.length-1)||p.slot!==0)return null;
  for(const k of['pt','bt','spT','frame','mid','np'])if(!zahl(V[k])||V[k]<-9999)return null;
  if(V.rk&&!(obj(V.rk)&&RISKL[V.rk.k]&&Array.isArray(V.rk.v)&&V.rk.v.length===3&&V.rk.v.every(x=>ganz(x,0,2))))return null;if(V.ri&&!RISKL[V.ri])return null;if(V.eiN!==undefined&&!zahlen(V.eiN))return null;
  const F=mkWP(0,p.ci);if(!wie(p,F)||!zahlen(p.st)||!wie(p.st,F.st)||p.hp<=0||p.maxhp<=0||p.base<=0||p.hp>p.maxhp+1||p.coins<0||!ganz(p.lvl,1,999))return null;
  if(![p.evo].concat(p.e2?[p.e2]:[]).every(a=>Array.isArray(a)&&a.length===4&&a.every(x=>ganz(x,-1,1)))||!Array.isArray(p.evoQ)||!p.evoQ.every(x=>ganz(x,0,7)))return null;
  if(!zahlen(p.stk)||!Object.keys(p.stk).every(k=>UPG.some(u=>u.k===k))||!zahlen(p.it)||!Object.keys(p.it).every(k=>WARE.some(u=>u.k===k))||!Array.isArray(p.kb)||!p.kb.every(k=>KOMBI.some(u=>u.k===k)))return null;
  if(!Array.isArray(p.ups)||!p.ups.every(karte)||p.choices&&!(Array.isArray(p.choices)&&p.choices.length===3&&p.choices.every(karte))||!p.picked&&!p.choices)return null;
  if(p.sh&&!(obj(p.sh)&&Array.isArray(p.sh.a)&&p.sh.a.every(x=>ganz(x,0,WARE.length-1))&&Array.isArray(p.sh.b)&&p.sh.b.every(prim)&&zahl(p.sh.r)))return null;
  if(!o.tw.every(t=>imFeld(t)&&TWD[t.ty]&&zahl(t.hp)&&zahl(t.maxhp)&&zahl(t.cd)&&ganz(t.lv||1,1,3))||!o.al.every(a=>imFeld(a)&&typeof a.kind==='string'&&zahl(a.life)&&zahl(a.cd)&&zahl(a.at)))return null;
  return o}catch(e){return null}}
 const lies=()=>{const s=store.get(KEY);if(!s)return null;let o=null;try{o=pruefe(umrechnen(JSON.parse(s)))}catch(e){}if(!o)store.set(KEY,'');return o};
 function info(){if(neu){alt=lies();neu=false}return alt&&{wave:alt.V.wave,ci:alt.p.ci,df:alt.V.df,wd:alt.V.world,lvl:alt.p.lvl,sieg:alt.sieg||alt.V.erob?1:0}}
 const da=()=>solo()?info():null;

 // ------- Laden: eine leere Runde derselben Art bauen, dann den Stand darueberlegen und einmal zur Probe zeichnen
 function laden(){const o=lies();neu=true;if(!o){say('Der Spielstand passt nicht mehr.');return false}
  try{const{V:v,p}=o;openLobby('solo');sel.c[0]=p.ci;sel.diff=v.df;sel.world=v.world;sfxCount=99;startWaves([p.ci,0,0],[true,false,false],v.df,v.world);const V=Wv;Object.assign(V,v,{M:[],proj:[],q:[],tw:o.tw,al:o.al,over:null,ri:v.ri||'',phase:'break',banner:'',bsub:''});
   const P=V.P[0];Object.assign(P,p,fluechtig);
   if(o.sieg){V.phase='over';V.over={sieg:true,wave:V.wave,rows:[],mvp:0,df:V.df,wd:V.world};REISE.weiter()}
   else{V.bt=Math.max(V.bt,V.pt+(wahlOffen(P)?900:300));if(V.pt<110){V.banner='WILLKOMMEN ZURUECK';V.bsub='WEITER NACH WELLE '+V.wave}}
   parts=[];texts=[];fxs=[];ctx.save();try{drawWaves()}finally{ctx.restore()}frisch=600;sfxCount=0;sfx('wave');return true}
  catch(e){kaputt();return false}}
 function kaputt(){frisch=0;weg();quitToMenu();say('Der Spielstand war kaputt.')}
 // main.js meldet jeden Fehler im Spielschritt: kurz nach dem Laden liegt es am Stand, dann weg damit statt haengen
 const fehler=()=>{if(frisch>0&&scene==='waves')kaputt()},takt=()=>{if(frisch>0)frisch--};

 const c0=waveClear;waveClear=function(){c0();sichern()};
 const n0=nextWave;nextWave=function(){sichern();n0()};
 const m0=makeSummary;makeSummary=function(){m0();if(!solo())return;if(Wv.P[0].down)weg();else{const s=Wv.siegM;Wv.siegM=1;schreib(1);Wv.siegM=s}};   // verloren: Stand weg. Thron erobert: Stand fuehrt in die Runde ohne Ende

 // Den Knopf WEITERSPIELEN malt und bedient das Hauptmenue (menue.js) mit RUNDE.info() und RUNDE.laden()
 return{sichern,laden,weg,info,da,pruefe,fehler,takt,bau,KEY}})();
