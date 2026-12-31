// Fallen Thrones - Spielart BURG GEGEN BURG (Schluessel burg) im 3 gegen 3: Regeln. Nur 3D, rechnet nur der Host. Keine Wellen, kein Geld, kein Haendler
// Eine Runde sind zwei Stuerme: erst stuermt ein Team die fertige Burg, dann wird getauscht. Wer den Thron schneller zerstoert, gewinnt, sonst zaehlt der groessere Schaden (BSTURM.sieger).
// Vorbild ist der Burgsturm im SURVIVAL (burg_sturm.js), von dort kommen Masse, Zeiten und die Mechanik in den Kreisen. Hier gibt es aber kein Wv.srv, kein Wv.ka und keine Schein-Monster: beide Teams sind echte Teams,
// Tor, Steine, Thron, Tuerme und Truppen stehen als Ziele in der Gegnerliste V.en (wie der Tresor). Es gilt das Tempo und die Balance des 3 gegen 3.
// Wv.b3 = {st 0/1 welcher Sturm, an, ab Team das stuermt/verteidigt, ph start|zeig|kampf|ende|aus, t Restbilder, t0, ges, erg [{s,weg,zeit,sch,rest}], ob [Tor, Steine, Thron], tor, thron, kessel, kata, flick, welle, los, wl0}
// Waehrend zeig und ende ist Wv.phase 'pause' (Wv.pa bleibt leer): alle stehen, niemand nimmt Schaden. Tuerme und Kaserne: Wv.bau (Bild bauten3d.js), Truppen: Wv.al mit b3:1 (Figuren truppen3d.js)
// Karte: burg_3g3_karte.js. Bots: burg_3g3_bots.js. Bild, Anzeige, Lobby: burg_3g3_bild.js
// =====================================================================================
Object.assign(MT,{b3tor:{n:'Burgtor',r:14,h:44,k:'b3',boss:true},b3stein:{n:'Schildstein',r:12,h:40,k:'b3',boss:true},b3thron:{n:'Thron',r:16,h:50,k:'b3',boss:true},b3bau:{n:'Turm',r:12,h:44,k:'b3',boss:true},b3trp:{n:'Wache',r:10,h:44,k:'b3'}});
const BURG3=(()=>{
 const YS=1.25,LINIE=BSTURM.LINIE,DICK=BSTURM.DICK,TOR_Y=BSTURM.TOR_Y,MY=BURG3K.MY;
 // ---------------------------------------------------------- WERTE: die des Burgsturms, darueber das, was im 3 gegen 3 anders ist. Gerechnete Startwerte, kein Balance-Test
 const W_=Object.assign({},BSTURM.WERTE,{
  ZEIG:9*60,ZEIG2:4*60,ENDE:3*60,
  WIEDER_AN:3*60,WIEDER_AB:5*60,        // 3 s sind die Regel im 3 gegen 3 (REGEL.rsp), Verteidiger warten laenger, damit ein K.o. dem Sturm hilft
  TOR:850,STEIN:280,THRON:1500,         // drei Helden machen zusammen hoechstens rund 120 Schaden je Sekunde. Das Tor soll nach 20 bis 30 s fallen, der Rest der Zeit gehoert dem Hof und dem Thron
  BOGEN:{hp:300,reich:145,cd:52,d:7,v:7},MOERSER:{hp:320,reich:200,min:40,cd:190,d:20,r:36,flug:52},KASERNE:{hp:360,wieder:18*60},
  TRUPPE:{ritter:{fig:'t_ritter',hp:260,sp:1.15,r:10,reich:24,ws:13,wr:13,cd:26,d:14},schuetze:{fig:'t_schuetze',hp:170,sp:1.05,r:9,weit:140,ws:18,wr:12,cd:44,d:9}},
  WACHE:125});                          // so weit laufen die Truppen von ihrem Platz weg
 // Was in der Burg steht: [Art, x, y]. Zwei Tuerme decken das Tor, einer den Thron, der Moerser den Hof
 const BAUTEN=[['arrow',574,84],['arrow',574,268],['arrow',196,112],['mortar',236,236],['spawn',240,56]],POSTEN=[['ritter',548,146],['schuetze',530,206]];
 const gast=()=>NET.role==='guest',an=()=>SPIEL.an('burg')&&!!Wv.b3,ka=()=>an()?Wv.b3:null,kampf=()=>{const K=ka();return K&&K.ph==='kampf'&&Wv.phase==='fight'?K:null};
 const lebt=o=>!!o&&!o.tot&&!o.down&&!o.gone&&o.hp>0&&o.act!=='die',ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS),team=t=>Wv.P.filter(p=>p&&!p.gone&&p.team===t),wach=t=>team(t).filter(p=>!p.down);
 const ich=()=>{const p=Wv.P[mySlot()];return p?p.team:0},steine=()=>Wv.b3.ob.filter(o=>o.burg==='stein'&&lebt(o)).length,torZu=()=>{const K=ka();return!!K&&lebt(K.tor)};
 const melde=(a,x)=>ev({k:'burg3',a,x});
 // ---------------------------------------------------------- AUFBAU (Host und Gast gleich, darum ohne Zufall)
 function stelle(x,y,R){const ok=(u,v)=>u>20&&u<LINIE-26&&v>22&&v<K3D.M.h-22&&!H3.bl(u,v,1e9)&&!H3.bl(u-9,v,1e9)&&!H3.bl(u+9,v,1e9)&&K3D.M.rp[K3D.idx(u,v)]<0&&!H3.objAt(u,v)&&!Wv.bau.some(b=>Math.hypot(b.x-u,(b.y-v)*YS)<R);
  if(ok(x,y))return[x,y];for(let r=8;r<=120;r+=8)for(let i=0;i<16;i++){const a=i/16*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(ok(u,v))return[Math.round(u),Math.round(v)]}return[x,y]}
 const basis=(t,x,y,hp,id)=>({b3:1,isComp:true,t,team:Wv.b3.ab,id,x,y,z:K3D.hAt(x,y),gz:K3D.hAt(x,y),hp,maxhp:hp,act:'idle',at:0,f:1,aim:0,flash:0,inv:0,fl:0,tot:0});
 const ding=(art,x,y,hp,id,name)=>Object.assign(basis('b3'+art,x,y,hp,id),{burg:art,name});
 function mauern(){const a=MY-TOR_Y/2,b=MY+TOR_Y/2,w=(id,y0,y1,ht)=>({id,x:LINIE,y:(y0+y1)/2,w:DICK,h:y1-y0,ht,hp:1,maxhp:1,t:'mauer',isWall:true,act:'idle',flash:0,gz:K3D.hAt(LINIE,(y0+y1)/2),sg:[],burg:1}),L=[w(3901,0,a,34),w(3902,b,K3D.M.h,34),w(3903,a,b,.5)];L[2].tor=1;return L}
 function aufbau(V){const K=V.b3,M=K3D.M,n=K.st*20;K.ab=1-K.an;K.welle=0;K.los={};K.ob=null;K.tor=null;V.proj=[];V.bau=[];V.al=V.al.filter(a=>!a.b3);
  M.base=K.an?[K.b0[0],K.b0[1]]:[K.b0[1],K.b0[0]];   // Startplatz je Team: wer stuermt, steht im Lager vor dem Tor
  V.wl=K.wl0.concat(mauern());for(const w of V.wl)w.hp=w.maxhp;for(const b of V.bar){b.hp=b.maxhp;b.fuse=0}
  for(const[ty,x,y]of BAUTEN){const q=stelle(x,y,34),hp=(ty==='arrow'?W_.BOGEN:ty==='mortar'?W_.MOERSER:W_.KASERNE).hp;V.bau.push(Object.assign(basis('b3bau',q[0],q[1],hp,n+V.bau.length+1),{ty,lv:2,o:1-K.ab,bau:1,cd:40,sh:0,bl:0,spT:[],aim:0}))}
  const O=[ding('tor',LINIE+DICK/2+3,MY,W_.TOR,7201,'BURGTOR')];for(const v of[-116,116]){const[x,y]=stelle(400,MY+v,34);O.push(ding('stein',x,y,W_.STEIN,7202+(v>0?1:0),'SCHILDSTEIN'))}
  {const[x,y]=stelle(104,MY,36);O.push(ding('thron',x,y,W_.THRON,7204,'THRON'))}K.ob=O;K.tor=O[0];K.thron=O[3];
  K.kessel={x:606,y:MY+62,ruhe:0,drin:0,pech:0,wer:-1};K.flick={x:606,y:MY-4,rest:W_.FLICK_MAX,an:0};K.kata={x:722,y:MY-78,ruhe:0,drin:0,flug:null,wer:-1};POSTEN.forEach((q,i)=>truppe(V,i))}
 function truppe(V,i){const[art,hx,hy]=POSTEN[i],T=W_.TRUPPE[art],k=V.bau.find(b=>b.ty==='spawn'),neu=V.b3.ph==='kampf',x=neu?k.x+20:hx,y=neu?k.y+18:hy,q=stelle(x,y,20);
  V.al.push(Object.assign(basis('b3trp',q[0],q[1],T.hp,6100+V.b3.st*10+i),{isComp:false,trp:1,art,kind:T.fig,o:-1,bes:1-V.b3.ab,sl:i,hx,hy,r:T.r,sp:T.sp,cd:20,life:1e9,rush:1,vx:0,vy:0,act:neu?'rise':'idle'}))}
 // Wer zuerst stuermt, ergibt sich aus den Startdaten: so wissen es alle Geraete gleich. Helden und Welt geben den Anfang, bei jedem NOCHMAL (rn, arena_nochmal.js) wechselt es
 function starte(V,cfg){V.b3={st:0,an:(cfg.c.slice(0,6).reduce((a,b)=>a+(b|0),0)+(cfg.wd|0)+(cfg.rn|0))&1,ab:0,ph:'start',t:0,t0:0,ges:W_.ZEIT,erg:[],ob:null,los:{},wl0:V.wl,b0:K3D.M.base.slice().sort((a,b)=>a.x-b.x),w:-1};V.score=[0,0];V.timer=W_.ZEIT;aufbau(V);
  for(const p of V.P)if(p)arSpawnPos(p);const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}
 let LAEDT=false;
 {const k0=K3D.karte;K3D.karte=(w,g)=>LAEDT&&!g?BURG3K.nr(w):k0(w,g)}
 {const s0=startArena;startArena=function(cfg){if(!cfg||cfg.srv||!AMODES[cfg.am]||AMODES[cfg.am].k!=='burg')return s0(cfg);LAEDT=true;let r;try{r=s0(Object.assign({},cfg,{v3:true}))}finally{LAEDT=false}starte(Wv,cfg);return r}}
 {const x0=arSpawnXY;arSpawnXY=function(p){const K=ka();if(!K||!K.ob)return x0(p);const L=team(p.team),v=(L.indexOf(p)-(L.length-1)/2)*34;if(p.team===K.an){p.x=K.ph==='kampf'&&!torZu()?LINIE+34:752;p.y=MY+v;p.f=-1}else{p.x=K.thron.x+116;p.y=K.thron.y+v*.9;p.f=1}   // vor dem Thron, nicht dahinter: die Kamera schaut von hinten, sonst steht er vor den Helden
  }}
 // Blick und Steuerung: wer stuermt, schaut auf die Burg, wer verteidigt, zum Tor
 {const v0=K3D.view;K3D.view=function(V,slot){const v=v0.call(K3D,V,slot);if(!v||!V||V.am!=='burg'||!V.b3)return v;const p=V.P&&V.P[slot];return p&&p.team===V.b3.an?-1:1}}

 // ---------------------------------------------------------- HINDERNISSE UND WEGE
 const RF={thron:17,stein:12},fest=K=>K.ob.filter(o=>o.burg!=='tor'&&lebt(o));
 {const h0=LEBEN.hind;LEBEN.hind=(x,y)=>{const K=ka();if(K&&K.ob){for(const o of K.ob)if(o.burg!=='tor'&&lebt(o)&&Math.hypot(x-o.x,(y-o.y)*YS)<RF[o.burg])return{c:o,R:RF[o.burg]};for(const b of Wv.bau)if(lebt(b)&&Math.hypot(x-b.x,(y-b.y)*YS)<14)return{c:b,R:14}}return h0(x,y)}}
 {const s0=LEBEN.sig;LEBEN.sig=()=>{const K=ka();return K&&K.ob?s0()+'b'+K.st+K.ob.concat(Wv.bau).map(o=>lebt(o)?1:0).join(''):s0()}}
 {const k0=LEBEN.kosten;LEBEN.kosten=o=>{k0(o);const K=ka();if(!K||!K.ob)return;const M=K3D.M,cx=Math.floor(LINIE/K3D.CX);for(let y=0;y<M.ny;y++){const v=(y+.5)*K3D.CY;o[y*M.nx+cx]=Math.abs(v-MY)<TOR_Y/2?torZu()?250:0:-1}for(const q of fest(K).concat(Wv.bau.filter(lebt)))o[K3D.idx(q.x,q.y)]=-1}}

 // ---------------------------------------------------------- SCHADEN
 {const e0=arEnemies;arEnemies=function(){e0();const K=ka();if(!K||!K.ob)return;const V=Wv,L=K.ob.concat(V.bau,V.al.filter(a=>a.b3)).filter(o=>lebt(o)&&o.act!=='rise');V.P.forEach((p,i)=>{if(p&&V.en[i]&&p.team===K.an)V.en[i].push(...L)})}}
 const mut=(K,p)=>p.team===K.an&&!torZu()?W_.MUT:1;
 {const h0=hitArena;hitArena=function(p,m,b,o){const K=ka();if(!K||!m||!p)return h0(p,m,b,o);if(m.isHero)return h0(p,m,b*mut(K,m),o);if(!m.b3)return h0(p,m,b,o);
   if(!kampf()||!lebt(m)||m.act==='rise')return 0;const h=Wv.P[p.isHero?p.slot:p.o];if(h&&h.team===m.team)return 0;const hp=m.hp;let d=0;m.hp=1e7;try{d=h0(p,m,b*(m.burg==='thron'?W_.SCHILD[steine()]:1),o)}finally{m.hp=hp}return d>0?nimm(m,d,h):0}}
 // Ein Ding der Burg, ein Turm oder eine Wache verliert Leben. h: der Held, dem es zaehlt
 function nimm(o,n,h,zahl){const V=Wv,K=V.b3;if(!kampf()||!lebt(o)||!(n>0))return 0;n=Math.min(n,o.hp);o.hp-=n;o.fl=6;o.flash=5;if(zahl)ev({k:'num',x:r1(o.x),y:r1(o.y-54),v:'-'+Math.max(1,Math.round(n)),c:o.burg==='thron'?'#ffd040':'#ffb060'});
  if(o.burg==='thron'){V.score[K.an]=Math.max(o.hp>0?0:100,Math.min(99,Math.round((1-o.hp/o.maxhp)*100)));if(h)h.pkt=(h.pkt||0)+n;V.fh=[r1(o.x),r1(o.y),r1(o.z)];if(!K.welle&&o.hp>0&&o.hp<o.maxhp*W_.WELLE_BEI)thronwelle(o)}
  if(o.hp<=0)faellt(o);return n}
 function faellt(o){const V=Wv;o.hp=0;if(o.trp){o.act='die';o.at=0;o.rush=0;ev({k:'puff',x:r1(o.x),y:r1(o.y-10),c:'#d8d0c0',n:10});const k=V.bau.find(b=>b.ty==='spawn');if(lebt(k))k.spT.push([o.sl,W_.KASERNE.wieder]);return}
  o.tot=1;const st=o.burg==='stein';for(let i=0;i<3;i++)ev({k:'puff',x:r1(o.x+(i-1)*8),y:r1(o.y-12-i*6),c:st?'#9fe8ff':'#9a9084',n:18});ev({k:'dust',x:r1(o.x),y:r1(o.y),d:1});ev({k:'dust',x:r1(o.x),y:r1(o.y),d:-1});ev({k:'shake',v:o.burg&&!st?8:4});ev({k:'sfx',s:o.burg==='thron'?'ko':'heavy'});if(!o.burg)return;
  ev({k:'ring',x:r1(o.x),y:r1(o.y),r:70,c:st?'#9fe8ff':'#ffd040'});if(o.burg==='tor')for(const w of V.wl)if(w.tor)w.hp=0;if(o.burg!=='thron')melde(st?'steinweg':'torweg')}
 // Bei halbem Leben schlaegt der Thron einmal zurueck
 function thronwelle(o){const K=Wv.b3;K.welle=1;ev({k:'ring',x:o.x,y:o.y,r:W_.WELLE_R,c:'#ffd040'});ev({k:'ring',x:o.x,y:o.y,r:W_.WELLE_R*.6,c:'#ffffff'});ev({k:'shake',v:7});ev({k:'sfx',s:'ult'});
  for(const p of wach(K.an)){const d=ab(p,o),l=d||1;if(d>W_.WELLE_R||p.luft)continue;p.kvx=(p.x-o.x)/l*9;p.kvy=(p.y-o.y)/l*7;p.stun=Math.max(p.stun||0,W_.WELLE_STUN)}melde('welle')}
 // Burg, Truppen, Pech und Katapult treffen einen Helden. wer: Platz, dem ein K.o. gehoert, -1 niemand
 function triff(p,d,x,y,o={}){const V=Wv,K=V.b3;if(!kampf()||!p||p.down||p.gone||p.flug>0)return 0;const h0=p.hp;V.M=V.en[p.slot]||[];hurtP(p,d*mut(K,p),null);if(p.hp>=h0)return 0;const n=h0-Math.max(0,p.hp),w=V.P[o.wer??-1];p.inv=Math.min(p.inv,5);
  if(o.push){const dx=p.x-x,dy=p.y-y,L=Math.hypot(dx,dy)||1;p.kvx=dx/L*o.push*.7;p.kvy=dy/L*o.push*.55}AU.laden(p,n/p.maxhp*8);if(w&&w.team!==p.team)w.dmg+=n;if(p.down)arKO(p,w&&w.team!==p.team?w:null);return n}

 // ---------------------------------------------------------- TUERME UND KASERNE. Geschosse a_b3pfeil und a_b3gran, Bild in burg_3g3_bild.js
 const sicht=p=>!(p.invis>0)&&!(p.flug>0),naechster=(o,R,min=0)=>{let n=null,nd=R;for(const p of wach(Wv.b3.an)){const d=ab(o,p);if(d<nd&&d>=min&&sicht(p)){nd=d;n=p}}return n},eigner=()=>{const p=team(Wv.b3.ab)[0];return p?p.slot:0};
 const pfeil=(t,b,p,v,d,h)=>{const dx=p.x-b.x,dy=(p.y-b.y)*YS,l=Math.hypot(dx,dy)||1;Wv.proj.push({t,b3:1,ty:'arrow',lv:1,x:b.x,y:b.y,vx:dx/l*v,vy:dy/l*v/YS,age:0,r:Math.max(4,Math.ceil(l/v)),col:Math.round(Math.max(16,h+b.z-H3.hz(p))),o:eigner(),z:H3.hz(p),k3:0,hs:[],d,n:1})};
 function bauten(V){for(const b of V.bau){if(b.fl>0)b.fl--;if(b.flash>0)b.flash--;if(b.sh>0)b.sh--;if(b.tot){b.tot++;continue}if(b.cd>0)b.cd--;
   if(b.ty==='spawn'){for(const q of b.spT)q[1]--;const F=b.spT.filter(q=>q[1]<=0);if(F.length){b.spT=b.spT.filter(q=>q[1]>0);for(const[i]of F)truppe(V,i);b.sh=20;ev({k:'ring',x:b.x,y:b.y,r:30,c:'#7dff9a'})}continue}
   const bo=b.ty==='arrow',Z=bo?W_.BOGEN:W_.MOERSER,p=naechster(b,Z.reich,Z.min);if(!p)continue;b.aim=Math.atan2((p.y-b.y)*YS,p.x-b.x);if(b.cd>0)continue;b.cd=Z.cd;b.sh=bo?8:14;
   if(bo){pfeil('a_b3pfeil',b,p,Z.v,Z.d,36);ev({k:'sfx',s:'bogen',x:b.x,y:b.y})}else{V.proj.push({t:'a_b3gran',b3:1,ty:'mortar',lv:1,x:b.x,y:b.y,vx:(p.x-b.x)/Z.flug,vy:(p.y-b.y)/Z.flug,age:0,r:Z.flug,col:Z.r,o:eigner(),z:b.z,k3:0,hs:[],d:Z.d});ev({k:'sfx',s:'moerser',x:b.x,y:b.y})}}}
 if(typeof AA!=='undefined'&&AA){const U=AA.UPD;
  const flug=(q,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>q.r+4||!ka()){q.dead=true;return}for(const p of wach(Wv.b3.an))if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<13&&!(p.flug>0)){triff(p,q.d,q.x-q.vx*3,q.y-q.vy*3,{push:1});ev({k:'spark',x:r1(q.x),y:r1(q.y-14),c:'#ffe8a0'});q.dead=true;return}};
  U.a_b3pfeil=(q,o,k)=>flug(q,k);
  U.a_b3gran=((q,o,k)=>{if(k<q.r){q.x+=q.vx;q.y+=q.vy;return}q.dead=true;if(!ka())return;for(const p of wach(Wv.b3.an))if(Math.hypot(p.x-q.x,(p.y-q.y)*YS)<q.col+6)triff(p,q.d,q.x,q.y,{push:3});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:q.col,c:'#ff8a30'});ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c:'#ff8a30',n:14});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)})})}
 // ---------------------------------------------------------- WACHEN: stehen an ihrem Platz hinter dem Tor, greifen Angreifer in der Naehe an und gehen wieder heim
 const steh=a=>{if(a.act!=='idle'){a.act='idle';a.at=0}a.rush=1},geh=(a,x,y)=>{if(a.act!=='walk'){a.act='walk';a.at=0}a.rush=0;MON.geh(a,x,y,a.sp)},schau=(a,p)=>{a.aim=Math.atan2((p.y-a.y)*YS,p.x-a.x);a.f=Math.cos(a.aim)>=0?1:-1};
 function wache(a){const V=Wv,T=W_.TRUPPE[a.art];a.at++;if(a.cd>0)a.cd--;if(a.flash>0)a.flash--;if(a.fl>0)a.fl--;a.z=K3D.hAt(a.x,a.y);if(a.act==='die'){if(a.at>40)V.al=[];return}if(a.act==='rise'){if(a.at>24)steh(a);return}if(!kampf())return steh(a);
  if(a.act==='attack'){const p=a.zl;if(p&&!p.down&&a.at<=T.ws)schau(a,p);if(a.at===T.ws&&p&&!p.down&&!p.gone){if(T.weit)pfeil('a_b3pfeil',a,p,7,T.d,18);else if(ab(a,p)<T.reich+16&&Math.abs(H3.hz(p)-a.z)<20)triff(p,T.d,a.x,a.y,{push:2});ev({k:'sfx',s:T.weit?'bogen':'hit',x:r1(a.x),y:r1(a.y)})}if(a.at>=T.ws+T.wr){a.act='idle';a.at=0;a.cd=T.cd}return}
  let p=null,bd=1e9;for(const q of wach(V.b3.an)){if(!sicht(q)||torZu()&&q.x>LINIE&&!T.weit)continue;const d=ab(a,q);if(d<bd&&(ab({x:a.hx,y:a.hy},q)<W_.WACHE||T.weit&&d<T.weit)){bd=d;p=q}}a.zl=p;
  if(p){const R=T.weit?T.weit-10:T.reich+6;if(bd<R&&(!T.weit||H3.los(a.x,a.y,a.z+20,p.x,p.y))){schau(a,p);if(a.cd<=0){a.act='attack';a.at=0;a.rush=1}else steh(a);return}if(!torZu()||p.x<LINIE)return geh(a,p.x,p.y)}
  if(Math.hypot(a.hx-a.x,(a.hy-a.y)*YS)>6)geh(a,a.hx,a.hy);else{steh(a);a.aim=0;a.f=1}}
 {const u0=updAllies;updAllies=function(){const V=Wv;if(V&&V.al.length===1&&V.al[0].b3&&an()){try{wache(V.al[0])}catch(e){console.error('BURG3 Wache',e)}return}return u0()}}

 // ---------------------------------------------------------- KREISE: Kessel, Katapult, Flickstelle (wie burg_sturm.js)
 const inKreis=(q,t)=>wach(t).filter(p=>!p.luft&&ab(p,q)<W_.KREIS),imPech=q=>q.x>LINIE&&q.x<LINIE+92&&Math.abs(q.y-MY)<58;
 function drin(q,t,los){if(q.ruhe>0){q.ruhe--;q.drin=0;return}const L=inKreis(q,t);if(!L.length){q.drin=Math.max(0,q.drin-3);return}q.drin++;q.wer=L[0].slot;if(q.drin>=W_.DRIN){q.drin=0;los(L[0])}}
 function kessel(K){const q=K.kessel;if(q.pech>0){q.pech--;for(const p of wach(K.an))if(imPech(p)&&!p.luft){p.langs=Math.max(p.langs||0,3);if(q.pech%W_.PECH_TAKT===0&&!(p.inv>5)){triff(p,p.maxhp*W_.PECH_SCHADEN,LINIE,MY,{wer:q.wer});ev({k:'puff',x:r1(p.x),y:r1(p.y-8),c:'#ff8a30',n:5})}}}
  drin(q,K.ab,p=>{q.pech=W_.PECH;q.ruhe=W_.KESSEL_RUHE;q.wer=p.slot;ev({k:'sfx',s:'heavy',x:q.x,y:q.y});ev({k:'shake',v:3});ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:'PECH!',c:'#ff9a40',b:true});for(let i=0;i<4;i++)ev({k:'puff',x:LINIE+16+i*18,y:r1(MY-20+i%2*36),c:'#ff8a30',n:8})})}
 function kataZiel(K){const q=K.kata;if(lebt(K.tor))return K.tor;let b=null,bd=W_.KATA_WEIT;for(const o of Wv.bau.concat(K.ob.filter(o=>o.burg==='stein')))if(lebt(o)){const d=ab(o,q);if(d<bd){bd=d;b=o}}return b||K.thron}
 function kata(K){const q=K.kata,f=q.flug;if(q.sa<999)q.sa++;
  if(f&&++f.t>=W_.KATA_FLUG){q.flug=null;ev({k:'ring',x:f.x1,y:f.y1,r:W_.KATA_KREIS,c:'#ffb060'});ev({k:'puff',x:f.x1,y:f.y1-10,c:'#b8a890',n:24});ev({k:'shake',v:5});ev({k:'sfx',s:'heavy',x:f.x1,y:f.y1});const z=f.ziel,h=Wv.P[f.wer];
   if(lebt(z))nimm(z,z.maxhp*(z.burg==='tor'?W_.KATA_TOR:z.burg==='stein'?W_.KATA_STEIN:z.burg==='thron'?W_.KATA_THRON:W_.KATA_BAU),h,1);
   for(const p of wach(K.ab))if(ab(p,{x:f.x1,y:f.y1})<W_.KATA_KREIS&&!(p.inv>0))triff(p,p.maxhp*W_.KATA_HELD,f.x1,f.y1,{wer:f.wer,push:4});for(const a of Wv.al)if(a.b3&&ab(a,{x:f.x1,y:f.y1})<W_.KATA_KREIS)nimm(a,a.maxhp*W_.KATA_BAU,h,1)}
  drin(q,K.an,p=>{const z=kataZiel(K);q.ruhe=W_.KATA_RUHE;q.wer=p.slot;q.sa=0;q.flug={t:0,x0:q.x,y0:q.y,z0:K3D.hAt(q.x,q.y),x1:z.x,y1:z.y,z1:z.z||0,ziel:z,wer:p.slot};ev({k:'sfx',s:'moerser',x:q.x,y:q.y});ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:'FEUER!',c:'#ffb060',b:true})})}
 function flicken(K){const q=K.flick,t=K.tor;q.an=0;if(!lebt(t)||q.rest<=0||t.hp>=t.maxhp)return;const n=inKreis(q,K.ab).length;if(!n)return;const h=Math.min(t.maxhp*W_.FLICK*n,t.maxhp-t.hp,q.rest*t.maxhp);t.hp+=h;q.rest-=h/t.maxhp;q.an=1;if(Wv.frame%24===0)ev({k:'heal',x:t.x-8,y:t.y-24,c:'#ffd040'});if(Wv.frame%30===0)ev({k:'sfx',s:'block',x:t.x,y:t.y})}
 // Solange das Tor steht, kommt niemand auf die andere Seite, auch nicht mit Sprung oder Haken
 function sperre(K){if(!torZu())return;for(const p of wach(0).concat(wach(1))){const aussen=p.team===K.an,x=aussen?LINIE+DICK/2+6:LINIE-DICK/2-6;if(aussen?p.x<x:p.x>x){p.x=x;p.rush=null;p.dash=0;p.kvx=0;if(p.lx!=null)p.lx=x}}}

 // ---------------------------------------------------------- ABLAUF (Host)
 const menschen=()=>Wv.P.filter(p=>p&&!p.bot&&!p.gone),offen=K=>Object.keys(K.los||{}).length?menschen().filter(p=>!K.los[p.slot]).length:-1;
 function tippt(s){const K=ka();if(K&&K.ph==='zeig'&&K.t<K.t0-30)K.los[s]=1}
 function zeig(V,n){const K=V.b3;K.ph='zeig';K.t=K.t0=n;V.phase='pause';V.pa=null}
 function immer(V){const K=V.b3;if(!K||gast())return;V.timer=Math.max(2,K.ph==='kampf'?K.t+1:K.ges);for(const o of K.ob)if(o.fl>0){o.fl--;if(o.flash>0)o.flash--}
  if(K.ph==='start'){if(V.phase==='fight')zeig(V,W_.ZEIG);return}
  if(K.ph==='zeig'){if(offen(K)===0)K.t=Math.min(K.t,1);if(--K.t>0)return;K.ph='kampf';K.t=K.ges=K.st&&K.erg[0].weg?K.erg[0].zeit:W_.ZEIT;V.phase='fight';ev({k:'sfx',s:'wave'});melde('los');return}
  if(K.ph==='kampf'){if(V.phase!=='fight')return;sperre(K);kessel(K);kata(K);flicken(K);bauten(V);const t=K.thron,weg=!lebt(t),sch=1-Math.max(0,t.hp)/t.maxhp,e=K.erg[0];
   if(!weg&&--K.t>0&&!(K.st&&!e.weg&&sch>=e.sch+.005))return;   // im zweiten Sturm ist Schluss, sobald mehr Schaden da ist als im ersten
   K.erg.push({s:K.an,weg,zeit:K.ges-K.t,sch,rest:K.ob.reduce((n,o)=>n+(o===t?0:1-Math.max(0,o.hp)/o.maxhp),0)});K.kata.flug=null;V.proj=[];if(weg)ev({k:'shake',v:9});
   if(K.st){K.ph='aus';K.w=BSTURM.sieger(K.erg);if(!V.fh||Math.abs(V.fh[0]-LINIE)<150)V.fh=[420,MY,r1(K3D.hAt(420,MY))];arCheckWin();return}   // gejubelt wird mitten im Hof: am Tor verdeckt die Burgmauer die Sieger
   K.ph='ende';K.t=W_.ENDE;V.phase='pause';V.pa=null;ev({k:'sfx',s:weg?'ult':'lvl'});return}
  if(K.ph==='ende'&&--K.t<=0){K.st=1;K.an=1-K.an;aufbau(V);SPIEL.aufstellen(V);for(const p of V.P)if(p){p.langs=p.fest=0;p.ai=null;p.cd=p.dcd=0;p.down=false}const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}melde('wechsel');zeig(V,W_.ZEIG2)}}
 const sieg=V=>{const K=V.b3;return!K||K.ph!=='aus'?-1:K.w<0?-2:K.w};
 const nachKo=v=>{const K=ka();if(K){v.rsp=v.team===K.an?W_.WIEDER_AN:W_.WIEDER_AB;v.bgR=v.rsp}};

 // ---------------------------------------------------------- ONLINE
 const PH=['start','zeig','kampf','ende','aus'],hpz=o=>Math.ceil(Math.max(0,o.hp));
 const snap=V=>{const K=V.b3,f=K.kata.flug;return{p:[PH.indexOf(K.ph),K.t,K.t0,K.ges,K.st,K.an,K.w],e:K.erg.map(e=>[e.s,e.weg?1:0,e.zeit,Math.round(e.sch*1000)]),o:K.ob.map(hpz),b:V.bau.map(b=>[hpz(b),Math.round(b.aim*100)/100,b.sh,b.tot]),k:[K.kessel.ruhe,K.kessel.drin,K.kessel.pech],a:[K.kata.ruhe,K.kata.drin,K.kata.sa??999].concat(f?[f.t,r1(f.x1),r1(f.y1),r1(f.z1)]:[]),f:[Math.round(K.flick.rest*1000),K.flick.an],l:Object.keys(K.los),t:V.al.map(a=>a.b3?[Math.round(a.aim*100)/100,a.id]:0)}};
 function lies(V,d){const K=V.b3;if(!K)return;const[ph,t,t0,ges,st,an_,w]=d.p,neu=st!==K.st||an_!==K.an;K.st=st;K.an=an_;if(neu){const al=V.al;aufbau(V);V.al=al;const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}Object.assign(K,{ph:PH[ph],t,t0,ges,w,erg:d.e.map(([s,weg,zeit,sch])=>({s,weg:!!weg,zeit,sch:sch/1000}))});
  const hp=(o,h)=>{if(h<o.hp-.5)o.fl=6;else if(o.fl>0)o.fl--;o.hp=h;o.tot=h>0?0:Math.max(1,o.tot)};K.ob.forEach((o,i)=>hp(o,d.o[i]));V.bau.forEach((b,i)=>{const q=d.b[i];if(q){hp(b,q[0]);b.aim=q[1];b.sh=q[2];b.tot=q[3]}});
  Object.assign(K.kessel,{ruhe:d.k[0],drin:d.k[1],pech:d.k[2]});const q=K.kata;q.ruhe=d.a[0];q.drin=d.a[1];q.sa=d.a[2];q.flug=d.a.length>3?{t:d.a[3],x0:q.x,y0:q.y,z0:K3D.hAt(q.x,q.y),x1:d.a[4],y1:d.a[5],z1:d.a[6]}:null;K.flick.rest=d.f[0]/1000;K.flick.an=d.f[1];K.los={};for(const s of d.l)K.los[s]=1;
  V.al.forEach((a,i)=>{const z=d.t[i];if(z)Object.assign(a,{b3:1,trp:1,aim:z[0],id:z[1],t:'b3trp',bes:1-K.ab,team:K.ab,r:10,z:K3D.hAt(a.x,a.y)})})}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='b3l'){tippt(slot);return}h0(slot,d)}}
 const weiter=()=>{const K=ka(),s=mySlot();if(!K||K.ph!=='zeig')return;if(gast()){if(!K.los[s])sendHost({t:'b3l'})}else tippt(s)};
 // Was Held p treffen kann, fuer die Zielmarke der Gaeste
 const ziele=p=>{const K=ka();return K&&p.team===K.an?K.ob.concat(Wv.bau,Wv.al.filter(a=>a.b3)).filter(lebt):[]};

 // Ultimates, die nur Helden und Monster kennen, treffen auch Tor, Steine, Thron und Tuerme (wie in arena_armee.js)
 const TU={3:{weit:120,d:60,n:12},12:{weit:90,d:40,n:16},13:{weit:150,d:50,n:20},15:{weit:130,d:50,n:16},16:{weit:150,d:60,n:46}};let SPAET=[];
 for(const ci in TU){const f0=AU.U[ci].f;AU.U[ci].f=function(p){f0(p);const K=kampf(),T=TU[ci];if(!K||p.team!==K.an)return;let z=null,zd=T.weit+16;for(const o of ziele(p)){const d=ab(p,o),w=Math.atan2((o.y-p.y)*YS,o.x-p.x)-p.aim;if(d<zd&&(d<30||Math.cos(w)>.6)){zd=d;z=o}}if(z)SPAET.push({p,z,d:T.d,n:T.n,V:Wv})}}
 function takt(V){for(const t of SPAET)if(--t.n===0&&t.V===V&&!t.p.down&&lebt(t.z)){V.M=V.en[t.p.slot];AU.hau(t.p,{x:t.p.x,y:t.p.y,S:[]},t.z,t.d,{})}SPAET=SPAET.filter(t=>t.n>0&&t.V===V)}
 return{WERTE:W_,LINIE,DICK,TOR_Y,KREIS:W_.KREIS,MY,hat:()=>true,mitteY:()=>MY,an,gast,ka,kampf,lebt,ab,wach,team,ich,steine,torZu,imPech,menschen,offen,weiter,ziele,takt,immer,sieg,nachKo,snap,lies}})();
