// Fallen Thrones - Spielart WILDE ARMEE (Schluessel armee): Regeln. 1 gegen 1, 2 gegen 2 oder 3 gegen 3, nur in der 3D-Ansicht. Rechnet nur der Host
// In der Mitte leben wilde Monster, die jeden angreifen, der ihnen zu nah kommt. Wer eins besiegt (letzter Treffer), bekommt es fuer den Rest der Runde in sein Team.
// Die eigene Armee steht in einem Kreis (HALTEN) oder laeuft von selbst zum Gegner (ANGRIFF). Stirbt eins, kommt es an der eigenen Basis wieder. Wer den Thron des Gegners zerstoert, gewinnt.
// =====================================================================================
// Bild, Befehle und Anzeige: arena_armee_bild.js. Bots: arena_armee_bots.js. Geruest: arena_spiele.js. Figuren und Verhalten der Monster: SURVIVAL (survival_monster.js, survival_magma.js), hier nur aufgerufen
// Kein Wv.srv: Die Monster rechnen ueber MON.step wie im SURVIVAL, aber waehrend eines Schritts zeigt AKT auf das Monster, das gerade dran ist, und SURV.ziele, SURV.treffer ... antworten dann mit den Gegnern DIESES Monsters
// Wv.ar = {n Groesse der Teams, th [Thron Blau, Thron Rot], sch Bilder Schutz der Throne, l Lager in der Mitte, b Befehl je Platz {m 0 HALTEN 1 ANGRIFF, x, y, r, v}, w wer wiederkommt {art,kl,her,t}, al Bild des letzten Treffers je Thron}
// Monster in Wv.al: arm 1, team -1 wild oder 0/1, her Platz des Besitzers oder -1, kl Staerke 1 bis 4, lag Lager. o bleibt -1 (sonst holt H3.world es wie einen Begleiter zum Helden)
const ARMEE=(()=>{
 const YS=1.25,TAU=6.2832,SEK=60;
 // ---------------------------------------------------------- ZAHLEN. Gerechnete Startwerte, kein Balance-Test
 const ZEIT=360*SEK,                    // Laenge der Runde
  SCHUTZ=60*SEK,                        // so lange sind beide Throne am Anfang unverwundbar
  VERL=60*SEK,                          // hoechstens so lange geht es bei Gleichstand weiter
  THRON=[0,3500,4000,4500],             // Leben eines Throns bei 1, 2, 3 Helden je Team. Acht Monster machen zusammen rund 80 Schaden je Sekunde, ein Held rund 40
  DECK=[0,5,7,8],                       // so viele Monster darf ein Team haben (lebende und wiederkommende)
  GES=24,GESH=18,GESE=14,DECKH=6,       // hoechstens so viele Monster leben auf einmal. H: ein Handy spielt mit (Host oder Gast). E: die Grafik eines Geraets kommt nicht mit (A3D.deckel). Es verschwindet nie eins, es kommen nur weniger Wilde nach
  WECHSEL=40,                           // Bilder am Boden, dann steht es im neuen Team auf
  SICHT=95,LEINE=190,                   // Wilde: so nah greifen sie an, so weit laufen sie von ihrem Platz weg
  VOR=60,WEIT=110,                      // Armee: HALTEN kaempft bis so weit vor dem Kreis, ANGRIFF greift alles in dieser Naehe an
  HEIL=.3,                              // Armee voll: der Besiegte heilt dafuer die eigenen Monster um diesen Anteil
  SEITE=165;                            // ANGRIFF laeuft so weit neben der Mitte vorbei, nicht durch die Wilden
 // Staerken: hp Leben, d Anteil vom Schaden der Figur, nach Bilder bis das Lager wieder besetzt ist, wieder Bilder bis es nach dem Tod zur Basis kommt, rf groesserer Radius (die Figur waechst mit), gr dazu
 const KL=[null,{hp:95,d:1,nach:20*SEK,wieder:10*SEK,t:'mon',rf:1,gr:1},{hp:170,d:1,nach:28*SEK,wieder:15*SEK,t:'mon',rf:1,gr:1},{hp:330,d:1,nach:40*SEK,wieder:22*SEK,t:'mons',rf:1,gr:1.05},{hp:900,d:1.25,nach:75*SEK,wieder:35*SEK,t:'monb',rf:1.5,gr:1.05}];
 // Figuren je Welt: klein, mittel, gross, der Brocken in der Mitte
 const ARTEN=[[['fisch'],['krabbe','aal'],['ritter'],['hai']],[['schlacker'],['kettenhund','schamane'],['golem'],['obsidian']],[['fisch'],['aal','krabbe'],['ritter'],['mritter']],[['schlacker'],['schamane','kettenhund'],['golem'],['henker']]];
 // Lager um die Kartenmitte [x,y,Staerke], um die Mitte gedreht gleich: aussen klein, innen gross
 const LAGER=[[0,0,4],[0,-92,3],[0,92,3],[-76,-44,2],[76,44,2],[-128,62,1],[128,-62,1],[-112,-124,1],[112,124,1]];
 Object.assign(MT,{athron:{n:'Thron',r:19,h:46,k:'athron',boss:true}});

 // ---------------------------------------------------------- HELFER
 const an=()=>SPIEL.an('armee')&&!!Wv.ar,gast=()=>NET.role==='guest',ab=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS),dreh=t=>t?-1:1;
 const lebt=m=>!!m&&!!m.arm&&m.hp>0&&m.act!=='die',da=m=>lebt(m)&&m.act!=='rise',held=p=>!!p&&!p.down&&!p.gone;
 // Geraete der Runde: 0 Computer, 1 Handy, 2 Grafik am Anschlag. Gaeste melden sich beim Host ({t:'ag',g}), ger[Platz] merkt es sich
 const geraet=()=>typeof A3D!=='undefined'&&A3D.deckel&&A3D.deckel()<99?2:typeof IOS!=='undefined'&&!!IOS||TOUCH.on?1:0;
 const engst=()=>Math.max(geraet(),...Wv.P.map((p,s)=>p&&!p.gone&&!p.bot&&Wv.ar.ger?Wv.ar.ger[s]|0:0)),deck=()=>engst()?Math.min(DECKH,DECK[Wv.ar.n]):DECK[Wv.ar.n],ges=()=>[GES,GESH,GESE][engst()];
 const boden=(x,y)=>SURV.frei(x,y)&&!!H3.nav().reach[K3D.idx(x,y)];
 // Naechste begehbare Stelle um (x,y)
 function stelle(x,y,R=90){const M=K3D.M;x=clamp(x,12,M.w-12);y=clamp(y,12,M.h-12);if(boden(x,y))return[x,y];for(let r=8;r<=R;r+=8)for(let i=0,n=Math.max(8,r/4|0);i<n;i++){const a=i/n*TAU,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(u>8&&v>8&&u<M.w-8&&v<M.h-8&&boden(u,v))return[Math.round(u),Math.round(v)]}return[x,y]}
 // Truppe eines Teams oder eines Platzes. Zaehlt auch, wer gerade ueberlaeuft
 const armee=t=>Wv.al.filter(m=>m.arm&&(m.act==='die'?m.ueber>=0&&Wv.P[m.ueber]&&Wv.P[m.ueber].team===t:m.team===t)),meine=s=>Wv.al.filter(m=>lebt(m)&&m.her===s),warten=t=>Wv.ar.w.filter(w=>Wv.P[w.her]&&Wv.P[w.her].team===t);
 const zahl=t=>armee(t).length+warten(t).length,prozent=s=>Math.max(s.hp>0?1:0,Math.round(s.hp/s.maxhp*100));
 const besitzer=s=>{const V=Wv,p=V.P[s];if(p&&!p.gone)return s;const q=p&&V.P.find(q=>q&&!q.gone&&q.team===p.team);return q?q.slot:-1};

 // ---------------------------------------------------------- START
 let NGR=3,nid=0;
 function thron(t,n){const M=K3D.M,B=M.base[t],x=t?M.w-42:42,z=K3D.hAt(x,B.y);return{isThron:true,isComp:true,t:'athron',team:t,id:7100+t,x,y:B.y,z,gz:z,f:t?-1:1,act:'idle',at:0,hp:THRON[n],maxhp:THRON[n],flash:0,inv:0}}
 function init(V){const M=K3D.M,cx=M.w/2,cy=M.h/2;nid=0;FANG=[];SPAET=[];V.timer=ZEIT;V.score=[100,100];
  V.ar={n:NGR,th:[thron(0,NGR),thron(1,NGR)],sch:SCHUTZ,b:[],w:[],al:[-999,-999],l:LAGER.map(([x,y,kl])=>{const q=stelle(cx+x,cy+y);return{x:q[0],y:q[1],kl,m:null,t:0}})};
  for(let s=0;s<6;s++){const t=V.P[s]?V.P[s].team:0,B=M.base[t],q=stelle(B.x+dreh(t)*70,B.y);V.ar.b[s]={m:0,x:q[0],y:q[1],r:40,v:1}}
  if(!gast())V.ar.l.forEach((l,i)=>besetze(l,i))}
 function neu(art,kl,x,y,team,her){const K=MON.W[art],k=KL[kl],id=6000+(++nid%900);
  const m={id,slot:id,t:k.t,art,kind:K.fig||art,o:-1,team,her,kl,mon:true,arm:1,knecht:true,x,y,z:K3D.hAt(x,y),vx:0,vy:0,f:x<K3D.M.w/2?1:-1,hp:k.hp,maxhp:k.hp,dm:K.dm*k.d,sp:K.sp,r:K.r*k.rf,act:'rise',at:0,cd:30,flash:0,frz:0,stun:0,slow:0,el:0,boss:false,ziel:null,life:1e9,kvx:0,kvy:0,lag:-1,ueber:-1};
  Wv.al.push(m);return m}
 function besetze(l,i){const L=ARTEN[Wv.world|0][l.kl-1],m=neu(L[Math.random()*L.length|0],l.kl,l.x,l.y,-1,-1);m.lag=i;m.hx=l.x;m.hy=l.y;m.aim=m.f>0?0:Math.PI;l.m=m;l.t=0;ev({k:'puff',x:r1(m.x),y:r1(m.y-8),c:'#8a7ab0',n:12});return m}
 // Groesse der Teams aus der Lobby (cfg.n). Leere Plaetze bleiben null, wie im SURVIVAL. Menschen fallen nie weg
 function kuerze(V,hum){const n=V.ar.n,z=[0,0];V.P.forEach((p,s)=>{if(p&&hum[s])z[p.team]++});V.P.forEach((p,s)=>{if(!p||hum[s])return;if(z[p.team]<n)z[p.team]++;else V.P[s]=null});for(const p of V.P)if(p)arSpawnPos(p);const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}
 {const s0=startArena;startArena=function(cfg){if(!cfg||cfg.srv||!AMODES[cfg.am]||AMODES[cfg.am].k!=='armee')return s0(cfg);const z=[0,0];(cfg.hum||[]).forEach((h,s)=>{if(h)z[cfg.tm[s]]++});NGR=clamp(Math.max(cfg.n|0||3,z[0],z[1]),1,3);
   const r=s0(Object.assign({},cfg,{v3:true}));kuerze(Wv,cfg.hum);return r}}
 {const x0=arSpawnXY;arSpawnXY=function(p){x0(p);if(!an())return;const L=Wv.P.filter(q=>q&&q.team===p.team),B=arBs(p.team);p.y=B.y+(L.indexOf(p)-(L.length-1)/2)*40}}

 // ---------------------------------------------------------- WER GERADE DRAN IST. SURV-Funktionen antworten nur waehrenddessen anders, sonst wie immer
 let AKT=null,LEB=[],ZL=[[],[],[]];   // LEB lebende Monster vor dem Weltschritt, ZL Gegner von Blau, Rot, den Wilden
 const gegner=m=>ZL[m.team<0?2:m.team],offen=s=>s.hp>0&&!(Wv.ar.sch>0);
 function merke(V){LEB=V.al.filter(da);const H=V.P.filter(held),K=V.al.filter(a=>a.knecht&&!a.arm&&a.hp>0&&a.act!=='die'&&a.act!=='rise'&&V.P[a.o]);   // K: Malachars Knechte
  ZL=[0,1,2].map(t=>H.filter(p=>p.team!==t).concat(LEB.filter(m=>m.team!==t&&(t<2||m.team>=0)),K.filter(a=>V.P[a.o].team!==t),t<2&&offen(V.ar.th[1-t])?[V.ar.th[1-t]]:[]))}
 function mit(m,fn){const a0=AKT,P=Wv.proj,n=P.length;AKT=m;try{return fn()}finally{AKT=a0;for(let i=n;i<P.length;i++)if(!P[i].von)P[i].von=m}}
 const lebtZ=t=>!!t&&(t.isThron?offen(t):t.isHero?held(t):t.arm?da(t):t.hp>0&&t.act!=='die');
 for(const[k,f]of Object.entries({ziel:m=>m.zz||null,naechster:m=>m.zz||null,ziele:()=>gegner(AKT).filter(lebtZ),helden:()=>gegner(AKT).filter(lebtZ),treffer:(m,p,d,o)=>treff(AKT,p,d,o)})){const f0=SURV[k];SURV[k]=function(...a){return AKT?f(...a):f0.apply(this,a)}}
 // Geschosse und Bodenzeichen der Monster treffen erst spaeter: von merkt sich, wem sie gehoeren
 if(typeof AA!=='undefined')for(const k of Object.keys(AA.UPD))if(k.startsWith('a_m')){const u0=AA.UPD[k];AA.UPD[k]=function(q,o,n){return q.von&&an()?mit(q.von,()=>u0(q,o,n)):u0(q,o,n)}}

 // ---------------------------------------------------------- SCHADEN
 // Monster m trifft p: Held, anderes Monster, Knecht oder Thron
 function treff(m,p,d,o={}){const V=Wv;if(!m||!p||V.phase!=='fight'||!(d>0)||!lebtZ(p.s||p))return 0;if(p.s||p.isThron)return anThron(p.s||p,d,m.her,m);
  if(p.arm){if(p.team===m.team||p.uv>0)return 0;p.hp-=d;p.flash=5;p.prov=m;p.pt=V.frame;if(p.hp<=0)gefallen(p,m.her);return d}
  if(!p.isHero){p.hp-=d;p.flash=5;if(p.hp<=0){p.hp=0;p.act='die';p.at=0;p.life=0}return d}
  if(p.team===m.team)return 0;const h0=p.hp;V.M=V.en[p.slot]||[];hurtP(p,d,m);if(p.hp>=h0)return 0;
  if(o.push){const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy)||1;p.kvx=dx/L*o.push*.7;p.kvy=dy/L*o.push*.55}
  if(o.stun&&!p.down)p.stun=Math.max(p.stun||0,Math.min(40,o.stun));AU.laden(p,(h0-Math.max(0,p.hp))/p.maxhp*8);
  if(p.down)arKO(p,V.P[m.her]||null);return h0-Math.max(0,p.hp)}
 function anThron(s,d,slot,q){const V=Wv,p=V.P[slot];if(V.phase!=='fight'||!offen(s)||p&&p.team===s.team)return 0;d=Math.min(d,s.hp);s.hp-=d;s.flash=6;const alt=V.score[s.team],n=V.score[s.team]=prozent(s);V.ar.al[s.team]=V.frame;V.fh=[r1(s.x),r1(s.y),r1(s.z)];if(p)p.pkt=(p.pkt||0)+d;
  if(V.frame%4===0)ev({k:'spark',x:r1(s.x+s.f*14),y:r1(s.y-20),c:'#ffd040'});for(const g of[50,25])if(alt>g&&n<=g)AU.ansage('THRON '+TNM[s.team]+': NUR NOCH '+g+'%',TCOL[s.team],1);
  if(s.hp<=0){s.hp=0;ev({k:'puff',x:s.x,y:s.y-14,c:'#ffd040',n:50});ev({k:'puff',x:s.x,y:s.y-10,c:'#4a3a30',n:30});ev({k:'ring',x:s.x,y:s.y,r:80,c:TCOL[1-s.team]});ev({k:'sfx',s:'ko'});arCheckWin()}return d}
 // Helden und ihre Geschosse. Eigene Monster und der eigene Thron nehmen nie Schaden
 {const h0=hitArena;hitArena=function(p,m,b,o){if(!m||!m.arm&&!m.isThron||!an())return h0(p,m,b,o);const V=Wv;if(!p||V.phase!=='fight'||!(m.hp>0)||m.act==='die')return 0;const slot=p.isHero?p.slot:p.o,h=V.P[slot];if(h&&h.team===m.team)return 0;
   if(m.isThron){if(!offen(m)){if(V.frame-(m.gm??-99)>40&&(!V.v3||H3.canHit(p,m,o||{}))){m.gm=V.frame;ev({k:'num',x:r1(m.x),y:r1(m.y-60),v:'GESCHUETZT',c:'#9fe8ff'});ev({k:'sfx',s:'block'})}return 0}
    const hp=m.hp;let d=0;m.hp=1e7;try{d=h0(p,m,b,o)}finally{m.hp=hp}return d>0?anThron(m,d,slot,p):0}
   if(m.act==='rise'||m.uv>0)return 0;const d=h0(p,m,b,o);if(d>0){m.prov=h||null;m.pt=V.frame;if(m.hp<=0)gefallen(m,slot??-1)}return d}}
 // Besiegt. Wilde laufen zu dem ueber, der sie besiegt hat; ein Monster aus einer Armee kommt spaeter zu Hause wieder
 function gefallen(m,slot){const V=Wv;if(m.tot)return;m.tot=1;m.hp=0;m.act='die';m.at=0;m.down=true;m.ziel=m.zz=m.prov=null;m.ma='';m.rush=0;m.li=null;m.ueber=-1;
  if(m.team<0){const l=V.ar.l[m.lag];if(l&&l.m===m){l.m=null;l.t=KL[m.kl].nach}slot=besitzer(slot);if(slot>=0)FANG.push([m,slot]);return}
  if(!m.aus)V.ar.w.push({art:m.art,kl:m.kl,her:m.her,t:KL[m.kl].wieder})}
 // Waehrend ein Held oder ein Monster dran ist, fehlt in Wv.al ein Teil der Liste. Darum zaehlt erst takt, ob in der Armee noch Platz ist
 let FANG=[];
 function nimm(m,slot){const V=Wv,p=V.P[slot],t=p.team;p.fang=(p.fang||0)+1;
  if(zahl(t)>=deck()){const S=armee(t).filter(da).sort((a,b)=>a.kl-b.kl||a.hp-b.hp)[0];
   if(!S||S.kl>=m.kl){for(const a of armee(t))if(da(a))a.hp=Math.min(a.maxhp,a.hp+a.maxhp*HEIL);ev({k:'num',x:r1(m.x),y:r1(m.y-46),v:'ARMEE VOLL: HEILT ALLE',c:'#7dff9a'});return}
   S.aus=1;gefallen(S,-1);ev({k:'puff',x:r1(S.x),y:r1(S.y-10),c:TCOL[t],n:14})}
  m.ueber=slot;ev({k:'num',x:r1(m.x),y:r1(m.y-50),v:MON.W[m.art].n+' GEHOERT '+TNM[t],c:TCOL[t],b:m.kl>2});if(m.kl===4)AU.ansage('TEAM '+TNM[t]+' HAT DEN BROCKEN',TCOL[t],1)}
 function aufstehen(m){const V=Wv,s=besitzer(m.ueber);m.ueber=-1;if(s<0){V.al=[];return}Object.assign(m,{her:s,team:V.P[s].team,hp:m.maxhp,act:'rise',at:0,tot:0,down:false,lag:-1,heim:0,frz:0,stun:0,slow:0,fest:0,angst:0,gf:null,kvx:0,kvy:0,cd:30,uv:50,pv:-1,um:0,wp:null,wpf:0});
  ev({k:'ring',x:r1(m.x),y:r1(m.y),r:30+m.kl*6,c:TCOL[m.team]});ev({k:'puff',x:r1(m.x),y:r1(m.y-10),c:TCOL[m.team],n:16})}

 // ---------------------------------------------------------- VERHALTEN
 const stufe=(m,t)=>Math.abs((t.z||0)-(m.z||0))>16?60:0;
 // Kreis eines Spielers: Platz je Monster, von innen nach aussen wie Sonnenblumenkerne
 const kreis=s=>Wv.ar.b[s],radius=n=>26+n*5;
 function platz(m){const C=kreis(m.her),L=LEB.filter(a=>a.her===m.her),n=L.length,i=L.indexOf(m),k=C.v*32+n;if(m.pv!==k){m.pv=k;const r=C.r*.82*Math.sqrt((i+.35)/Math.max(1,n)),a=i*2.4;let x=C.x+Math.cos(a)*r,y=C.y+Math.sin(a)*r/YS;if(n<2){x=C.x;y=C.y}if(!boden(x,y)||!H3.walk(C.x,C.y,K3D.hAt(C.x,C.y),x,y,10)){x=C.x+(i%3-1)*6;y=C.y}m.px=x;m.py=y}return[m.px,m.py]}
 function wildZiel(m){const h={x:m.hx,y:m.hy},w=ab(m,h);if(m.heim){if(w>18)return null;m.heim=0}if(w>LEINE){m.heim=1;return null}let b=null,bd=1e9;
  for(const t of gegner(m)){if(!lebtZ(t)||t.invis>0||t.flug>0)continue;const d=ab(m,t)+stufe(m,t);if(d>(t===m.prov&&Wv.frame-m.pt<240?230:SICHT)||ab(h,t)>LEINE)continue;if(d<bd){bd=d;b=t}}return b}
 function armeeZiel(m){const B=kreis(m.her),V=Wv;let b=null,bd=1e9;for(const t of gegner(m)){if(!lebtZ(t)||t.invis>0||t.flug>0)continue;const d=ab(m,t);let w=d+stufe(m,t);
   if(B.m){if(t.isThron){if(d>170)continue;w+=30}else if(t.arm&&t.team<0){if(d>42&&t.zz!==m)continue}else if(d>WEIT)continue}
   else{const c=ab(B,t);if(c>B.r+VOR&&!(d<48&&c<B.r+VOR+40)||t.isThron&&c>B.r+40)continue}
   if(w<bd){bd=w;b=t}}return b}
 // Bleibt das Ziel gueltig?
 const gut=(m,t)=>{if(!lebtZ(t)||t.invis>0||t.flug>0||t.team===m.team)return false;if(m.team<0)return!m.heim&&ab({x:m.hx,y:m.hy},t)<LEINE+20;const B=kreis(m.her);return B.m?ab(m,t)<(t.isThron?200:WEIT+30):ab(B,t)<B.r+VOR+50};
 function lauf(m,x,y,sp){m.rush=0;if(m.act!=='walk'){m.act='walk';m.at=0}const s=sp*(m.slow>0?.5:1);if(m.um>0){m.um--;MON.geh(m,m.ux,m.uy,s);if(!m.um)m.wp=null;return}
  if(m.gx==null||Math.hypot(m.gx-x,m.gy-y)>24)m.wpf=0;m.gx=x;m.gy=y;MON.geh(m,x,y,s);
  if(m.blk>18){m.blk=0;m.wp=null;m.wpf=0;const a0=Math.random()*TAU;for(let i=0;i<8;i++){const a=a0+i*TAU/8,u=m.x+Math.cos(a)*26,v=m.y+Math.sin(a)*21;if(H3.walk(m.x,m.y,m.z,u,v)){m.ux=u;m.uy=v;m.um=20;break}}}}
 const steh=(m,w)=>{if(m.act!=='idle'){m.act='idle';m.at=0}m.rush=1;if(w!=null){m.aim=w;m.f=Math.cos(w)>=0?1:-1}};
 // ANGRIFF: erst seitlich an der Mitte vorbei, dann zum Thron. Solange die Throne geschuetzt sind, sammelt sich die Armee vor der Mitte
 function marsch(m){const V=Wv,M=K3D.M,d=dreh(m.team),B=kreis(m.her),E=V.ar.th[1-m.team],cx=M.w/2,cy=M.h/2,vor=(m.x-cx)*d,sch=V.ar.sch>0;if(!B.w||B.wv!==B.v){B.wv=B.v;const u=(B.o??1)*SEITE;B.w=[stelle(cx-d*120,cy+u*.8),stelle(cx+d*20,cy+u),stelle(E.x-d*44,E.y)]}
  const q=sch?B.w[0]:vor<-8?B.w[1]:B.w[2],i=m.id%5,x=q[0]+(i-2)*(sch?13:5),y=q[1]+((m.id*3)%5-2)*(sch?10:5),k=boden(x,y);const zx=k?x:q[0],zy=k?y:q[1];if(ab(m,{x:zx,y:zy})<(sch?10:14)&&(sch||q===B.w[2]))return steh(m,d>0?0:Math.PI);lauf(m,zx,zy,Math.max(m.sp,.85)*1.15)}
 function denk(m,V,s0){const los=m.act==='attack'||!!m.ma;let z=m.zz;if(z&&z.s)z=z.s;if(z&&!gut(m,z))z=null;if(!los&&(!z||(V.frame+m.id)%14===0))z=m.team<0?wildZiel(m):armeeZiel(m);
  // Ein Thron ist breit: Ziel ist der Punkt an seinem Rand, der dem Monster am naechsten liegt
  if(z&&z.isThron){const q=m.tp||(m.tp={}),a=Math.atan2((m.y-z.y)*YS,m.x-z.x);q.s=z;q.x=z.x+Math.cos(a)*18;q.y=z.y+Math.sin(a)*18/YS;q.z=z.z;q.r=9;q.hp=z.hp;q.slot=undefined;z=q}
  m.zz=m.ziel=z;m.zt=99;if(z||los)return s0(m,V);if(m.act==='hit'){m.act='walk';m.at=0}
  if(m.team<0){const w=Math.hypot(m.hx-m.x,(m.hy-m.y)*YS);if(w<8){m.heim=0;if(m.hp<m.maxhp)m.hp=Math.min(m.maxhp,m.hp+m.maxhp*.12/60);return steh(m)}return lauf(m,m.hx,m.hy,Math.max(m.sp,.8)*1.1)}
  if(kreis(m.her).m)return marsch(m);const[x,y]=platz(m);if(Math.hypot(x-m.x,(y-m.y)*YS)<5)return steh(m,m.team?Math.PI:0);lauf(m,x,y,Math.max(m.sp,.85)*1.15)}
 {const s0=MON.step;MON.step=function(m,V){return m&&m.arm?denk(m,V,s0):s0(m,V)}}
 // Abstand zueinander, wie im SURVIVAL (dort nur mit Wv.srv)
 function abstand(m){if(m.ma==='sturm')return;let sx=0,sy=0;for(const a of LEB){const R=(m.r+a.r)*.95;let dx=m.x-a.x;if(dx>=R||dx<=-R)continue;let dy=(m.y-a.y)*YS;if(dy>=R||dy<=-R||a===m||!da(a)||Math.abs((a.z||0)-(m.z||0))>16)continue;let d=Math.hypot(dx,dy);if(d>=R)continue;if(d<.5){const w=m.id*2.4;dx=Math.cos(w);dy=Math.sin(w);d=1}const k=(R-d)/R*2.2*a.r/(m.r+a.r);sx+=dx/d*k;sy+=dy/d*k}
  const L=Math.hypot(sx,sy);if(L<.06)return;const f=Math.min(1,1.1/L);m.x+=sx*f;m.y+=sy*f/YS}
 function schritt(m){const V=Wv;if(m.uv>0)m.uv--;if(m.act==='die'){m.at++;m.z=K3D.hAt(m.x,m.y);if(m.at>=WECHSEL){if(m.ueber>=0&&V.phase==='fight')aufstehen(m);else V.al=[]}return}
  if(V.phase!=='fight'){m.at++;m.z=K3D.hAt(m.x,m.y);if(m.act==='rise'?m.at>30:m.act!=='idle'){m.act='idle';m.at=0;m.ma='';m.rush=0}return}
  if(!(m.hp>0))return gefallen(m,-1);mit(m,()=>SURV.schritt(m));if(m.act!=='die')abstand(m)}
 {const u0=updAllies;updAllies=function(){const V=Wv;if(V&&V.al.length===1&&V.al[0].arm&&an()){try{schritt(V.al[0])}catch(e){console.error('ARMEE',V.al[0]&&V.al[0].art,e)}return}return u0()}}
 {const w0=H3.world;H3.world=function(){if(!an()||gast())return w0.apply(this,arguments);merke(Wv);return w0.apply(this,arguments)}}
 // Wilde und die Armee des Gegners sind Ziele jedes Helden, dazu der gegnerische Thron
 {const e0=arEnemies;arEnemies=function(){e0();if(!an())return;const V=Wv,L=V.al.filter(da);V.P.forEach((p,i)=>{if(!p||!V.en[i])return;for(const m of L)if(m.team!==p.team)V.en[i].push(m);const s=V.ar.th[1-p.team];if(s&&s.hp>0)V.en[i].push(s)})}}
 // Spezial und Ultimate suchen Monster auch direkt in Wv.al: solange ein Held oder sein Geschoss dran ist, fehlen dort die eigenen
 function ohneEigene(t,fn){const V=Wv,A=V.al,F=A.filter(m=>m.arm&&m.team===t);if(!F.length)return fn();const L=V.al=A.filter(m=>!(m.arm&&m.team===t)),n=L.length;try{return fn()}finally{const B=V.al;if(B===L&&L.length===n)V.al=A;else{const da_=new Set(B);V.al=A.filter(m=>m.arm&&m.team===t||da_.delete(m)).concat([...da_])}}}
 {const h0=H3.hero;H3.hero=function(p,i){return an()&&p&&!gast()?ohneEigene(p.team,()=>h0(p,i)):h0(p,i)}}
 {const u0=updWProj;updWProj=function(){const V=Wv;if(!an()||gast()||V.proj.length!==1||V.proj[0].von)return u0();const p=V.P[V.proj[0].o];return p?ohneEigene(p.team,u0):u0()}}
 {const b3=LEBEN.hind;LEBEN.hind=(x,y)=>{if(an())for(const s of Wv.ar.th)if(s.hp>0&&Math.hypot(x-s.x,(y-s.y)*YS)<23)return{c:s,R:23};return b3(x,y)}}

 // Manche Ultimates (und Gretjes Grube) kennen nur Helden und Monster. Zielt der Held damit auf den Thron, trifft es dort nach kurzer Zeit auch. weit Reichweite, d Schaden, n Bilder bis zum Treffer
 const TU={3:{weit:120,d:60,n:12},12:{weit:90,d:40,n:16},13:{weit:150,d:50,n:20},15:{weit:130,d:50,n:16},16:{weit:150,d:60,n:46}};let SPAET=[];
 const aufThron=(p,T)=>{const s=Wv.ar.th[1-p.team];if(!s||!offen(s))return;const d=ab(p,s),w=Math.atan2((s.y-p.y)*YS,s.x-p.x)-p.aim;if(d<T.weit+16&&(d<30||Math.cos(w)>.6))SPAET.push({p,s,d:T.d,n:T.n})};
 for(const ci in TU){const f0=AU.U[ci].f;AU.U[ci].f=function(p){if(!an())return f0(p);const V=Wv;if(+ci===3){const L=V.P.filter(q=>held(q)&&q.team!==p.team&&!(q.invis>0)).map(q=>ab(p,q)),M=V.al.filter(m=>da(m)&&m.team!==p.team).map(m=>ab(p,m)),h=Math.min(1e9,...L);V.fnur=h<130&&h<=Math.min(1e9,...M)}   // Kael: der Held geht vor, sonst springt er von Monster zu Monster (survival_faehig.js)
  try{f0(p)}finally{V.fnur=false}aufThron(p,TU[ci])}}
 {const s0=AA.S[12];AA.S[12]=function(p,F){const r=s0(p,F);if(an())aufThron(p,{weit:80,d:22,n:20});return r}}

 // ---------------------------------------------------------- BEFEHLE (Host). s Platz, m 0 HALTEN 1 ANGRIFF. Der Kreis waechst mit der Zahl der eigenen Monster
 function befehl(s,m,x,y){const V=Wv,p=V.P[s];if(!an()||gast()||!p||p.gone||V.phase==='over')return false;const B=kreis(s);if(m){if(B.m)return true;B.m=1;B.o=p.y<K3D.M.h/2?-1:1;B.v++;return true}
  if(x!=null){x=+x;y=+y;if(!isFinite(x)||!isFinite(y))return false;const q=stelle(x,y,60);B.x=q[0];B.y=q[1]}B.m=0;B.r=radius(Math.max(1,meine(s).length));B.v++;return true}

 // ---------------------------------------------------------- GERAET MELDEN (Gast): sofort bei Aenderung, sonst alle 5 Sekunden (falls eine Meldung vor dem Rundenstart ankam)
 {let gV=null,gG=-1,gT=0;const s0=stepArena;stepArena=function(){s0();if(!an()||!gast())return;const g=geraet();if(gV===Wv&&g===gG&&tick-gT<300)return;gV=Wv;gG=g;gT=tick;sendHost({t:'ag',g})};
  const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='ag'){if(an())(Wv.ar.ger||(Wv.ar.ger=[]))[slot]=clamp(d.g|0,0,2);return}h0(slot,d)}}

 // ---------------------------------------------------------- TAKT, NACHSCHUB, SIEG
 function takt(V){const A=V.ar;for(const s of A.th){if(s.flash>0)s.flash--;if(s.hp>0&&s.hp<s.maxhp*.4&&V.frame%24===0)ev({k:'puff',x:s.x,y:s.y-26,c:'#5a5048',n:3})}
  if(A.sch>0&&--A.sch===0){AU.ansage('DER SCHUTZ IST WEG: AUF ZUM THRON!','#ffd040',1);ev({k:'sfx',s:'matchball'});for(const s of A.th)ev({k:'ring',x:s.x,y:s.y,r:70,c:'#9fe8ff'})}
  if(V.world===1&&V.lb&&V.lb.t>500)V.lb.t=1;   // Aschenreich: die Lore bleibt weg, die Mitte gehoert den Wilden
  for(const t of SPAET)if(--t.n===0&&held(t.p)){V.M=V.en[t.p.slot];AU.hau(t.p,{x:t.p.x,y:t.p.y,S:[]},t.s,t.d,{})}SPAET=SPAET.filter(t=>t.n>0);
  for(const[m,slot]of FANG.splice(0))if(m.act==='die')nimm(m,slot);
  const n=V.al.filter(m=>m.arm).length+A.w.length;
  if(V.frame%10===0){A.b.forEach((B,s)=>{if(V.P[s]){const r=radius(Math.max(1,LEB.filter(m=>m.her===s).length));if(Math.abs(r-B.r)>4){B.r=r}}});if(n<ges()&&(zahl(0)<deck()||zahl(1)<deck()))A.l.forEach((l,i)=>{if(l.m&&!lebt(l.m))l.m=null;if(!l.m&&(l.t-=10)<=0&&V.al.length<ges())besetze(l,i)})}
  for(const w of A.w)w.t--;const F=A.w.filter(w=>w.t<=0);if(F.length){A.w=A.w.filter(w=>w.t>0);for(const w of F){const s=besitzer(w.her);if(s<0)continue;const t=V.P[s].team,B=arBs(t),q=stelle(B.x+dreh(t)*(20+Math.random()*20),B.y+(Math.random()-.5)*90),m=neu(w.art,w.kl,q[0],q[1],t,s);m.uv=40;ev({k:'ring',x:r1(m.x),y:r1(m.y),r:26,c:TCOL[t]})}}
  if(V.timer<=0){if(A.th[0].hp===A.th[1].hp)SPIEL.verlaengern(V,'DER NAECHSTE TREFFER AM THRON ENTSCHEIDET');arCheckWin()}}
 const kraft=t=>armee(t).reduce((s,m)=>s+(lebt(m)?m.kl*m.kl:0),0);
 function sieg(V){const[a,b]=V.ar.th;if(a.hp<=0)return 1;if(b.hp<=0)return 0;if(V.timer>0)return-1;if(a.hp!==b.hp)return a.hp>b.hp?0:1;if(V.vl<=VERL)return-1;const x=kraft(0),y=kraft(1);return x===y?-2:x>y?0:1}

 // ---------------------------------------------------------- ONLINE: alles, was Gaeste sehen. Je Monster [Team, Besitzer, Staerke, ...Felder wie im SURVIVAL (SNETZ.pack)]
 const snap=V=>{const A=V.ar;return{n:A.n,t:A.th.map(s=>Math.ceil(s.hp)),s:A.sch,b:A.b.map((B,s)=>V.P[s]?[B.m,Math.round(B.x),Math.round(B.y),Math.round(B.r)]:0),w:A.w.map(w=>[w.her,w.kl,Math.ceil(w.t/60)]),g:V.P.map(p=>p&&p.fang|0),a:V.al.map(m=>m.arm?[m.team,m.her,m.kl].concat(SNETZ.pack(m)):0)}};
 function lies(V,d){if(!V.ar)init(V);const A=V.ar;A.n=d.n;A.sch=d.s;A.th.forEach((s,i)=>{s.maxhp=THRON[A.n];if(d.t[i]<s.hp-.5)s.flash=6;else if(s.flash>0)s.flash--;s.hp=d.t[i]});d.b.forEach((b,s)=>{if(b)A.b[s]={m:b[0],x:b[1],y:b[2],r:b[3],v:0}});A.w=d.w.map(([her,kl,t])=>({her,kl,t:t*60}));V.P.forEach((p,i)=>{if(p)p.fang=d.g[i]});
  d.a.forEach((q,i)=>{const m=V.al[i];if(q&&m)Object.assign(m,SNETZ.unpack(q.slice(3)),{team:q[0],her:q[1],kl:q[2],arm:1,mon:true,knecht:true,boss:false});if(q&&m&&!m.kind)m.kind=(SURV.W(m.art)||{}).fig||m.art})}
 // Zeile eines Monsters in al kurz: [x, y, f, act, at, hp, maxhp, flash], hinten faellt weg, was gleich ist (maxhp = hp, flash 0). Die Art steht schon in snap. Volle Zeilen haben 13 Felder
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&o.al)o.al=o.al.map((e,i)=>{const m=Wv.al[i];if(!m||!m.arm||e.length!==13)return e;const z=[Math.round(e[0]),Math.round(e[1]),e[2],e[3],e[4],e[10]];if(e[12])z.push(e[11],e[12]);else if(e[11]!==e[10])z.push(e[11]);return z});return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){if(d&&d.al&&Wv&&Wv.am==='armee')d.al=d.al.map(z=>z.length<13?[z[0],z[1],z[2],z[3],z[4],0,-1,0,0,0,z[5],z[6]??z[5],z[7]|0]:z);return g0(d)}}
 // Wen kann Held p treffen? Fuer die Zielmarke der Gaeste (arena_steuer.js), beim Host macht das Wv.en
 const ziele=p=>Wv.al.filter(m=>m.arm&&m.team!==p.team&&m.act!=='die').concat(Wv.ar.th.filter(s=>s.team!==p.team&&offen(s)));
 return{an,gast,init,takt,ziele,sieg,snap,lies,befehl,meine,armee,warten,zahl,deck,kraft,kreis,lebt,da,offen,stelle,boden,prozent,ab,ges,engst,KL,LAGER,ARTEN,THRON,ZEIT,SCHUTZ,DECK,radius}})();
