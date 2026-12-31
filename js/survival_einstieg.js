// Fallen Thrones - SURVIVAL: FILM ZUM REINSPRINGEN (420). Ein Tipp ins Startbild macht aus der Szene, die gerade laeuft, eine echte Runde: gleicher Held, dieselben Mitspieler (nur die eingeschalteten, SBOT.dabei), Monster und Bauten etwa da, wo der Film sie zeigt.
// Acht Einstiege (SZ), gewaehlt auf der Seite MITTENDRIN (survival_mittendrin.js): Welle 1, 3, 5, 7, 10, 12, 14, 16. Muenzen, Bauten und Waren stehen so, als haette man die Wellen davor gespielt. Welle 5 geht aus dem Film direkt in den Bosskampf (angeschlagener Boss), alle anderen beginnen mit einer Pause: umsehen, bauen, kaufen und die faelligen Entwicklungen selbst waehlen.
// Ein Tipp ins Bild startet nur noch beim allerersten Start (Wunsch des Nutzers 31.12.2026: Film ohne Reinklicken).
// Dazu der allererste Start ohne Namensfrage: nur der Bossfilm, zwei Pfeile fuer den Helden, ein Tipp startet. Der Name kommt nach der ersten Runde oder bei MENUE.
// =====================================================================================
// Ablauf: takt() baut hinter dem Film die Karte in kleinen Stuecken (A3D.vorbau). tipp() merkt den Wunsch, ein zu frueher Bossfilm springt zum Bruellen vor. Direkt nach einem Filmbild holt nimm() Standbild, Plaetze und Kamera ab, der naechste Schritt startet die Runde (los).
// cfg.srv.sz = Szene, V.srv.ein = Wellen davor (zaehlen nicht fuer Rekord und Pokale). richte() stellt den Stand her. NOCHMAL spielt denselben Einstieg.
// Alle Plaetze kommen aus der geladenen Karte (plaetze): keine festen Zahlen, eine groessere Karte passt von selbst.
// Uebergang: J1a WEICH (Standbild blendet aus, die Kamera gleitet aus dem Film in die Kampfkamera, dann kommen die Knoepfe) oder J1b SCHLAG (Blitz, Kraken bruellt, Kamera reisst zurueck). ?j1=a|b
const EIN=(()=>{
 const YS=1.25;
 // Startwerte, kein Balance-Test. Nur beim allerersten Start: leben Anteil am Leben des Bosses, hieb sein Schaden mal. Immer: inv Bilder ohne Schaden, ult Ladung der Ultimate
 const W0={leben:.6,hieb:.75,inv:80,ult:60},GEDULD=900;
 // vor geschaffte Wellen davor. kauf der Reihe nach, zu echten Preisen: [Bau, Welle des Kaufs, nach vorn, nach rechts (vom Helden aus)], ['+', Welle, der wievielte Bau, Weg], ['ware', Welle, Ware].
 // Gekauft wird nur, solange mindestens der Anteil rest vom Verdienten uebrig bleibt: damit entscheidet der Spieler selbst. held = Helden-Welle erzwingen (die erste war Welle 9)
 // w1 bis w16 sind die acht Stationen der Seite MITTENDRIN (survival_mittendrin.js), lauf und boss dieselben wie w1 und w5 (allererster Start)
 const K7=[['arrow',1,60,-70],['mortar',2,0,84],['+',3,0,'schnell'],['spawn',4,-30,-96],['ware',5,'komet'],['+',6,1,'feuer']],K10=[...K7.slice(0,4),['ware',5,'komet'],['+',6,1,'feuer'],['ware',6,'flamme'],['+',7,2,'ritter'],['ware',8,'stiefel'],['arrow',8,-60,104],['+',9,0,'salve']],
  K12=[...K10,['ware',10,'quell'],['+',10,3,'schwer'],['+',11,1,'doppel']],K14=[...K12,['ware',12,'frost'],['+',12,2,'schuetze'],['mortar',13,70,10],['ware',13,'hammer']],K16=[...K14,['+',14,4,'flamme'],['ware',14,'flamme'],['+',15,3,'sturm'],['ware',15,'spiegel']];
 const SZ={lauf:{vor:0,kauf:[]},boss:{vor:4,rest:.2,kauf:[['arrow',1,-10,90],['+',2,0,'schnell'],['mortar',3,-50,-70]]},
  w3:{vor:2,rest:.3,kauf:[['arrow',1,60,-70]]},w7:{vor:6,rest:.3,kauf:K7},w10:{vor:9,rest:.3,kauf:K10},w12:{vor:11,rest:.3,kauf:K12},w14:{vor:13,rest:.3,kauf:K14},w16:{vor:15,rest:.3,kauf:K16,held:16}};SZ.w1=SZ.lauf;SZ.w5=SZ.boss;
 // Zeit zum Umsehen vor der ersten Welle (Bilder). Sie ruht, solange noch eine Entwicklung zu waehlen ist (haelt)
 const UMSEHEN=30*60;
 // ERS: kennt das Regelwerk eine Art nicht, kommt die passende aus Atlantis, nie eine leere Szene
 const ERS={glutling:'fisch',schlacker:'krabbe',kettenhund:'krabbe',schamane:'aal',golem:'ritter',titan:'kraken'},artVon=a=>typeof MON!=='undefined'&&MON.W&&!MON.W[a]&&ERS[a]||a;
 let va='a';try{const u=new URLSearchParams(location.search).get('j1');if(u==='a'||u==='b')va=u}catch(e){}
 const klemm=(v,a,b)=>v<a?a:v>b?b:v,sanft=u=>{u=klemm(u,0,1);return u*u*(3-2*u)};
 const filmDa=()=>scene==='menu'&&NET.role==='none'&&menuModus()==='srv'&&srv3()&&typeof MENUE_SRV!=='undefined'&&!MENUE_SRV.tot&&B3D.an&&!!MENUE_SRV.info().fertig&&MENUE_SRV.info().welt===ZULETZT.da().sw;

 // ---------------------------------------------------------- KARTE IM VORAUS: ein Kampfstand nur zum Bauen. startArena laeuft einmal im Stillen, danach ist alles wieder wie vorher
 let pre=null,vz=0,aus=0,ruht=0,preW=0;
 // Entwicklungen wie beim normalen Start: du bekommst die gewaehlte, die Mitspieler eine gewuerfelte. Einmal je Einstieg gewuerfelt, damit die im Voraus gebauten Figuren passen (der Vorbau nimmt dieselbe cfg)
 let wurf=null;const neuWurf=()=>{wurf=[1,2,3,4,5].map(()=>Math.random()*2|0)};neuWurf();
 const cfgVon=(c,df,erst,sz='boss',w=ZULETZT.da().sw)=>({am:0,df,wd:w,mp:0,v3:true,c:[...c,...SBOT.helden(c[0]).filter(x=>!c.includes(x)),4,5,6].slice(0,6),tm:[0,0,0,0,0,0],hum:[1,0,0,0,0,0],ev:[ZULETZT.da().eb[0]?1:0,...wurf],srv:{w,df,bt:[0,1,2,3,4,5].map(i=>i>0&&i<c.length?1:0),sz,...(erst?{erst:1}:{})}});
 function still(fn){const e0=ev,o=outEv.slice(),l=[parts,texts,fxs].map(a=>a.slice());ev=()=>{};try{return fn()}finally{ev=e0;outEv=o;[parts,texts,fxs]=l}}
 function probe(){const h=[scene,Wv,CAM.x,CAM.y,arEvoKey,BM.open,ARENA.x0,ARENA.x1,ARENA.y0,ARENA.y1];nurBau=true;try{still(()=>startArena(cfgVon(team(),1)));return Wv}finally{nurBau=false;[scene,Wv,CAM.x,CAM.y,arEvoKey,BM.open,ARENA.x0,ARENA.x1,ARENA.y0,ARENA.y1]=h}}
 let nurBau=false;const team=()=>{const c=ZULETZT.da().h;return[c,...SBOT.dabei(c)]};
 // Je Filmbild ein Stueck (menue_srv.js). Wer schon getippt hat, bekommt das volle Zeitfenster
 function takt(){if(!filmDa()||tick<ruht||aus>2)return;const t=MENUE_SRV.info().t,w=ZULETZT.da().sw;if(w!==preW){preW=w;pre=null;vz=0}   // andere Welt, andere Karte
  if(!wunsch&&!pre&&t<30)return;
  try{if(!pre)pre=probe();vz=A3D.vorbau(pre,B3D.hinten(),wunsch?16:4)}catch(e){console.warn('Einstieg: Vorbau',e);vz=-1}
  if(vz<0){pre=null;aus++;ruht=tick+90}}
 const fertig=()=>vz>=1;

 // ---------------------------------------------------------- WUNSCH: getippt, wartet auf den Bossfilm und die Karte
 let wunsch=null,gabe=null;
 function tipp(sz){if(wunsch)return true;if(!filmDa())return false;sfx('select');const I=MENUE_SRV.info(),da=I.film!=='boss'||I.t>=225;if(!da)MENUE_SRV.boss(250);wunsch={t:tick,ab:tick+(da?0:32),sz};gabe=null;return true}
 // Von der Seite MITTENDRIN: Station sz spielen. Laeuft dahinter kein Film (3D laedt noch oder ist aus), geht es ueber das gewohnte Ladebild
 function start(sz){if(!SZ[sz]||NET.role!=='none'||!srv3())return false;if(filmDa())return tipp(sz);sfx('select');ab();los({sz,c:team()});return true}
 const ab=()=>{wunsch=gabe=null};
 // Nach einem Filmbild: ist alles bereit, Standbild und Lage abholen
 const will=()=>!!wunsch&&!gabe&&tick>=wunsch.ab&&(fertig()||aus>2||tick-wunsch.t>GEDULD);
 const nimm=g=>{gabe=g};
 // Aus dem Schritt des Menues. true = die Runde laeuft
 function schritt(){if(!wunsch)return false;if(!filmDa()&&!gabe){if(tick-wunsch.t>30&&!B3D.an)ab();return false}if(!gabe)return false;const g=gabe;g.sz=wunsch.sz||(erst?'boss':g.film);ab();los(g);return true}
 function los(g){const df=erst?0:ZULETZT.da().df,l=A3D.leihe(true),cam=l&&l.cam,cfg=cfgVon(g.c,df,erst,g.sz);film=g;startArena(cfg);film=null;neuWurf();
  if(pre&&pre.tz!==undefined)Wv.tz=pre.tz;   // die Tageszeit steckt schon in der gebauten Karte
  B3D.uebergabe();const ok=A3D.uebernehmen(Wv);pre=null;vz=0;if(!ok)Wv.phase='intro';   // Karte noch nicht fertig: gewohntes Ladebild, der Kampf beginnt danach
  if(typeof MITTE_SRV!=='undefined')MITTE_SRV.zu(true);if(typeof WECHSEL!=='undefined')WECHSEL.ohne();G={V:Wv,cam,g,t0:0,art:va,ok};erst&&(erst=2)}

 // ---------------------------------------------------------- PLAETZE auf der geladenen Karte. r nach rechts, v nach vorn in Bildrichtung (wie im Film), alle Zahlen ab dem Helden
 const NORM=[[0,0],[-56,6],[56,2]],VIER=[8,-54];   // ohne Film: die drei Helden (VIER: ein vierter dahinter), der Boss steht 128 vor dem ersten
 function karte(){const M=K3D.M,v=K3D.view(Wv,mySlot()),R=K3D.toWorld(v,1,0),F=K3D.toWorld(v,0,-1),N=H3.nav();
  const gut=(x,y,h)=>x>20&&y>20&&x<M.w-20&&y<M.h-20&&(h==null||K3D.hAt(x,y)===h)&&M.rp[K3D.idx(x,y)]<0&&!!N.reach[K3D.idx(x,y)]&&SURV.frei(x,y);
  const rund=(x,y,h,r)=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;if(!gut(x+Math.cos(a)*r,y+Math.sin(a)*r/YS,h))return false}return true};
  // Naechste freie Stelle bei (x,y), nicht auf einem schon vergebenen Platz (weg: [x,y,Abstand]). ok prueft zusaetzlich
  const nah=(x,y,h,R0,weg=[],ok=null)=>{for(let r=0;r<=R0;r+=10)for(let i=0,n=r?8+(r/20|0)*4:1;i<n;i++){const a=i/n*Math.PI*2,u=x+Math.cos(a)*r,o=y+Math.sin(a)*r/YS;if(gut(u,o,h)&&!weg.some(k=>Math.hypot(k[0]-u,(k[1]-o)*YS)<k[2])&&(!ok||ok(u,o)))return[u,o,r]}return null};
  return{M,gut,rund,nah,ort:(b,r,v)=>[b[0]+R[0]*r+F[0]*v,b[1]+(R[1]*r+F[1]*v)/YS]}}
 // Der Fleck, der dem Startplatz am naechsten liegt. boss = [r,v] des Kraken: rund um ihn eben und frei, alle Helden auf derselben Hoehe mit freiem Weg zu ihm. Nicht direkt vor einem Tor
 function plaetze(L,boss){const{M,gut,rund,nah,ort}=karte(),s=SURV.start()[0],T=[];for(let i=0;i<SURV.torZahl();i++)T.push(SURV.tor(i));let b=null,bw=1e9;
  for(let y=30;y<M.h-20;y+=14)for(let x=30;x<M.w-20;x+=14){let w=Math.hypot(x-s[0],(y-s[1])*YS);if(w>=bw)continue;const h=K3D.hAt(x,y);if(!gut(x,y,h)||!rund(x,y,h,22))continue;const B=boss&&ort([x,y],boss[0],boss[1]);if(B&&(!gut(B[0],B[1],h)||!rund(B[0],B[1],h,34)))continue;const H=[];
   for(const[i,q]of L.entries()){const[hx,hy]=ort([x,y],q[0],q[1]),p=nah(hx,hy,h,i?40:0,H.map(k=>[...k,22]),B&&((u,o)=>{const e=Math.hypot(B[0]-u,(B[1]-o)*YS)||1,c=Math.max(0,1-38/e);return H3.walk(u,o,h,u+(B[0]-u)*c,o+(B[1]-o)*c,10)}));if(!p){w=1e9;break}H.push([p[0],p[1]]);w+=p[2]*2}
   if(w>=bw)continue;for(const t of T)if(Math.hypot(t.x-(B||[x])[0],(t.y-(B||[x,y])[1])*YS)<90)w+=120;if(w<bw){bw=w;b={boss:B,helden:H}}}
  return b}
 // Lage aus dem Film, begrenzt: niemand steht im Kraken, niemand weit draussen
 const LG=g=>{if(!g||!g.helden)return null;const h=g.helden[0],q=o=>[klemm(o.x-h.x,-125,125),h.z-o.z];return{h:g.helden.length>1?g.helden.map(q).map(([r,v])=>[r,klemm(v,-70,70)]):NORM,boss:g.boss&&[klemm(g.boss.x-h.x,-70,70),klemm(h.z-g.boss.z,86,190)],mon:g.mon.map(m=>[m.art,...q(m)]),bau:g.bau.map(b=>[b.ty,...q(b)])}};

 // ---------------------------------------------------------- STAND WIE NACH VIER WELLEN: Lohn je Welle und Geld je Monster aus denselben Tabellen wie im Spiel, davon stehen schon Bauten
 // Gemerkt je Lage: die Seite MITTENDRIN nennt dieselbe Zahl, die danach in der Runde liegt
 const VM=new Map();
 function verdient(n,df){const V=Wv,S=V.srv,n1=V.P.filter(Boolean).length,k=[n,df,S.w,n1].join();if(VM.has(k))return VM.get(k);const se=SURV.ev,h=[S.welle,S.hw,S.hk,S.hv,S.hh,S.hs,S.hd,S.hz,S.df];SURV.ev=()=>{};S.df=df;try{const g=zaehle(n,df,n1);VM.set(k,g);return g}finally{SURV.ev=se;[S.welle,S.hw,S.hk,S.hv,S.hh,S.hs,S.hd,S.hz,S.df]=h}}
 function zaehle(n,df,n1){const S=Wv.srv,D=DIFF[df];   // auch der Lohn der Mitspieler geht an den Menschen (SBOT.geld)
  // Geld je Monster wie in SURV.tot (Elite und Mini-Boss dreifach), gemittelt ueber 12 echte Aufstellungen je Welle: so zaehlen auch Schwarm und Mini-Boss richtig
  let g=0;for(let w=1;w<=n;w++){S.welle=w;let m=0;for(let k=0;k<12;k++)for(const[art,,el]of SWEL.plan(w)){const K=SURV.W(art);m+=Math.max(1,Math.round((K.geld||(K.boss?120:K.schwer?15:6))*(1+w*.04)*D.coin*(el?3:1)))}
   g+=m/12+Math.round((10+w*4)*D.coin)*n1}
  return Math.round(g)}
 // Einkauf wie in den Pausen, mit den Preisen von damals und ueber den echten Weg (BAU.bauen, BAU.ausbau, Waren wie HAENDLER.kauf): es wird nichts geschenkt. Bauten aus dem Film stehen etwa an ihrem Platz
 const wi=k=>HAENDLER.KAT.findIndex(D=>D.k===k);
 function preis(e,L,p){if(e[0]==='ware')return HAENDLER.preis(p,wi(e[2]));if(e[0]!=='+')return BAU.preis(e[0]);const b=L[e[2]];return b?rund(BAU.TYP[b[0]].c*PREIS.stufe[b[1]]*PREIS.bau(Math.max(1,Wv.srv.welle))):1e9}
 function ware(p,k){const D=HAENDLER.KAT[wi(k)];p.it=p.it||{};p.it[k]=(p.it[k]|0)+1;if(k==='feder')p.st.phoenix=(p.st.phoenix||0)+1;HAENDLER.rechne(p);if(HAENDLER.HK.gekauft)HAENDLER.HK.gekauft(p,D)}
 // nur = true: nichts anfassen, nur ausrechnen, was dabei herauskommt (fuer die Seite MITTENDRIN)
 function einkauf(s,Z,F,nur){const V=Wv,S=V.srv,p=V.P[s],R={geld:S.geld[s],bauten:0,ausbau:0,waren:0},L=[],B=[],r0=R.geld*(Z.rest||0),it=p.it;if(typeof BAU==='undefined'||!Z.kauf.length)return R;const O=nur?null:karte().ort;
  if(nur)p.it=Object.assign({},it);else S.phase='pause';
  try{for(const e of Z.kauf)try{S.welle=e[1];const c=preis(e,L,p);if(R.geld-c<r0)continue;
    if(e[0]==='ware'){if(nur)p.it[e[2]]=(p.it[e[2]]|0)+1;else{S.geld[s]-=c;ware(p,e[2])}R.waren++}
    else if(e[0]==='+'){if(!nur&&!BAU.ausbau(s,B[e[2]],e[3]))continue;L[e[2]][1]++;R.ausbau++}
    else{let id=0;if(!nur){const f=F&&!L.some(b=>b&&b[0]===e[0])&&F.bau.find(b=>b[0]===e[0]),[x,y]=O([p.x,p.y],f?f[1]:e[3],f?f[2]:e[2]),a=BAU.sucheFrei(Math.round(x),Math.round(y),240);if(!a||!BAU.bauen(s,a[0],a[1],e[0])){L.push(null);B.push(0);continue}id=V.bau[V.bau.length-1].id}L.push([e[0],1]);B.push(id);R.bauten++}
    R.geld-=c}catch(f){console.error('Einstieg: Einkauf',e,f)}}finally{if(nur)p.it=it}
  if(!nur)for(const q of V.bau||[])q.bl=0;return R}
 // Was liegt bei Station sz bereit? {geld, bauten, ausbau, waren, evo} oder null, solange die Karte dafuer noch nicht vorbereitet ist
 const KM=new Map();
 function kasse(sz){const Z=SZ[sz],df=ZULETZT.da().df;if(!Z)return null;if(!pre||pre.srv.w!==ZULETZT.da().sw)return KM.get(KK(sz,df))||null;const k=KK(sz,df);if(KM.has(k))return KM.get(k);
  const W0=Wv,S=pre.srv,h=[S.welle,S.df,S.geld,S.phase];let r=null;Wv=pre;try{S.df=df;S.geld=[verdient(Z.vor,df)];r=einkauf(0,Z,null,true);r.evo=evoZahl(Z.vor)}catch(e){console.warn('Einstieg: Kasse',e)}finally{[S.welle,S.df,S.geld,S.phase]=h;Wv=W0}KM.set(k,r);return r}
 const KK=(sz,df)=>[sz,df,ZULETZT.da().sw,ZULETZT.da().h,team().length].join(),evoZahl=vor=>typeof SEVO==='undefined'||!EVOS.da(ZULETZT.da().h)?0:SEVO.AB.filter(a=>vor>=a).length;
 // Erste Pause nach dem Einstieg: die Uhr ruht, bis jeder Mensch seine faelligen Entwicklungen gewaehlt hat. Wer BEREIT drueckt, will ohne los
 // SPAETER gibt die Uhr frei (p.evs, survival_evo.js). Nach RUHE Bildern laeuft sie auf jeden Fall, damit niemand die Runde aufhaelt (S.ruh zaehlt survival_wellen.js)
 const RUHE=60*60,haelt=()=>{const V=Wv,S=V&&V.srv;return!!S&&S.ein>0&&S.welle===S.ein&&(S.ruh|0)<RUHE&&typeof SEVO!=='undefined'&&V.P.some(p=>p&&!p.bot&&!p.gone&&!p.rd&&!p.evs&&(p.ew||SEVO.kann(p)))};
 let film=null;
 function richte(cfg){const V=Wv,S=V.srv,Z=SZ[cfg.srv.sz]||SZ.boss,bo=Z===SZ.boss,F=LG(film),nb=bo?[0,128]:null,np=V.P.filter(Boolean).length,L4=h=>[...h,...NORM.slice(h.length),VIER].slice(0,np);let P=plaetze(L4(F?F.h:NORM),bo?F&&F.boss||nb:null)||plaetze(L4(NORM),nb);
  if(!P){const s=SURV.start(),{ort}=karte();P={boss:bo?ort(s[0],0,130):null,helden:[0,1,2,3].map(i=>s[i%s.length])}}
  still(()=>{const b=P.boss||ortVor(P.helden[0]);V.P.forEach((p,i)=>{if(!p)return;const q=P.helden[i];if(q){p.x=q[0];p.y=q[1];p.f=b[0]>=p.x?1:-1;H3.place(p);p.aim=p.la=Math.atan2((b[1]-p.y)*YS,b[0]-p.x)}p.inv=W0.inv;p.uc=Z.vor?W0.ult:0;p.act='idle';p.at=0});
   S.ein=Z.vor;S.geld[0]=S.verdient=verdient(S.ein,S.df);V.phase='fight';V.pt=0;V.banner=V.bsub='';einkauf(0,Z,F);S.rd=[];S.warte=[];S.n=0;S.pt=0;
   if(!Z.vor){S.welle=0;S.phase='pause';S.pt=70;return}   // LAUF: gleich geht das Tor zu Welle 1 auf
   if(Z.vor>=9){S.hk=1;S.hw=null;SHELD.stand();S.hk=1;if(Z.held)S.hw=Z.held;else while(S.hw<=Z.vor||S.hw<16)S.hw=SHELD.frei(16+(Math.random()*4|0))}   // die erste Helden-Welle (9) ist schon vorbei
   if(!bo){S.welle=Z.vor;S.phase='pause';S.pt=UMSEHEN;S.tot=S.uebrig=0;return}   // Pause wie nach jeder Welle: umsehen, bauen, kaufen, Entwicklung waehlen, BEREIT
   S.welle=S.ein+1;S.phase='boss';const stell=(art,x,y)=>{const m=SURV.spawn(artVon(art),0,0);if(!m)return null;m.x=x;m.y=y;m.z=K3D.hAt(x,y);m.act='walk';m.at=0;m.cd=W0.inv+10+(Math.random()*40|0);m.f=V.P[0].x>=x?1:-1;return m};
   {let a='kraken';try{a=MON.boss(S.w,S.welle)||a}catch(e){}const m=stell(a,P.boss[0],P.boss[1]);if(m&&cfg.srv.erst){m.hp=Math.round(m.maxhp*W0.leben);m.dm*=W0.hieb}}   // leichter nur beim allerersten Start, Station 5 hat den echten Boss
   S.tot=S.n+S.warte.length;S.uebrig=S.tot});
  if(cfg.srv.erst)LE={V,n:0,t:0,z:0};   // die Knoepfe leuchten nacheinander auf
  const me=V.P[mySlot()];CAM.x=me.x;CAM.y=me.y}
 const ortVor=q=>karte().ort(q,0,60);
 {const s0=startArena;startArena=function(cfg){G=null;LE=null;const r=s0(cfg);if(!nurBau&&cfg&&cfg.srv&&cfg.srv.sz&&Wv&&Wv.srv&&Wv.P[0])try{richte(cfg)}catch(e){console.error('Einstieg',e)}return r}}
 // Ohne fertige Karte: erst wenn das 3D-Bild steht, geht der Kampf los
 {const s0=stepArena;stepArena=function(){const V=Wv;if(G&&G.V===V&&!G.ok&&V.phase==='intro'&&A3D.on){V.phase='fight';V.pt=0;V.banner='';G.ok=true}s0();if(LE)lehrSchritt()}}

 // ---------------------------------------------------------- KAMERA: aus der Lage des Films in die des Kampfs. Laeuft nach der Kampfkamera und vor den Bildtafeln (GLZ.hooks), darum stimmen alle Anzeigen
 const FARB={0:['#5fe8ff','#e6fbff'],1:['#ff9a30','#fff0d8'],3:['#9aff6a','#eaffd8']},FW=()=>FARB[Wv.srv.w]||FARB[0];   // je Welt: Ring beim Gebruell, Blende
 let G=null,A1=null;const D1={a:62,b:40},bildT=()=>G?tick-G.t0:99;
 function gleit(V,q,me){if(!G||G.V!==V||!me||!G.cam)return;if(!G.t0){G.t0=tick;if(G.art==='b'){const m=V.srv.boss;ev({k:'shake',v:9});const nk=m&&m.kind==='tkraken';if(!nk)ev({k:'sfx',s:m?'roar':'heavy'});if(m){if(!nk){m.ma='wut';m.act='attack';m.at=0}for(const r of[40,70,110])ev({k:'ring',x:m.x,y:m.y,r,c:FW()[0]})}}}
  const t=bildT(),D=D1[G.art];if(t>=D)return;const c=G.cam,T=c.position.constructor,A=A1||(A1={r:new T(),z:new T(),o:new T()}),v=K3D.view(V,mySlot()),R=K3D.toWorld(v,1,0),F=K3D.toWorld(v,0,-1),hx=me.x,hz=me.y*YS,hy=me.z||0;
  // Kampf: Blickpunkt auf der Sehlinie, so weit wie der Held
  c.getWorldDirection(A.r);const dk=A.o.set(hx,hy,hz).sub(c.position).length();A.z.copy(c.position).addScaledVector(A.r,dk);const N={x:A.z.x,y:A.z.y,z:A.z.z,g:Math.atan2(c.position.x-A.z.x,c.position.z-A.z.z),n:Math.asin(klemm(-A.r.y,-1,1)),d:dk,r:0};
  let S;const g=G.g,wd=(r,f)=>[R[0]*r+F[0]*f,R[1]*r+F[1]*f];
  if(G.art==='b'||!g||!g.kam){const m=V.srv.boss,[a,b]=wd(-.35,-1);S={x:m?(hx+m.x)/2:hx,y:hy+34,z:m?(hz+m.y*YS)/2:hz,g:Math.atan2(a,b),n:.22,d:200,r:.05}}
  else{const k=g.kam,h=g.helden[0],[tx,tz]=wd(k[3]-h.x,h.z-k[5]),[ox,oz]=wd(k[0]-k[3],k[5]-k[2]),w=Math.hypot(ox,oz),f=Math.tan(k[6]*Math.PI/360)/Math.tan(c.fov*Math.PI/360);S={x:hx+tx,y:hy+k[4],z:hz+tz,g:Math.atan2(ox,oz),n:Math.max(.2,Math.atan2(k[1]-k[4],w)),d:klemm(Math.hypot(w,k[1]-k[4])*f,180,420),r:k[7]||0}}
  const u=G.art==='b'?1-Math.pow(1-t/D,3):sanft(t/D),m=(a,b)=>a+(b-a)*u,dg=Math.atan2(Math.sin(N.g-S.g),Math.cos(N.g-S.g)),w=S.g+dg*u,n=m(S.n,N.n),d=m(S.d,N.d),x=m(S.x,N.x),y=m(S.y,N.y),z=m(S.z,N.z);
  c.position.set(x+Math.sin(w)*Math.cos(n)*d,y+Math.sin(n)*d,z+Math.cos(w)*Math.cos(n)*d);c.lookAt(x,y,z);if(S.r)c.rotateZ(S.r*(1-u));c.updateMatrixWorld(true)}
 if(typeof GLZ!=='undefined'&&GLZ.hooks)GLZ.hooks.push(gleit);
 // Anzeige und Knoepfe kommen erst, wenn die Kamera fast steht. Das Standbild des Films liegt oben und blendet weg
 const frisch=()=>!!G&&G.V===Wv&&scene==='arena'&&bildT()<D1[G.art]+24,hell=()=>frisch()?klemm((bildT()-D1[G.art]+16)/26,0,1):1;
 const gedimmt=fn=>{const a=hell();if(a<=0)return;if(a>=1)return fn();ctx.save();ctx.globalAlpha*=a;try{fn()}finally{ctx.restore()}};
 {const h0=arenaHUD;arenaHUD=function(){gedimmt(h0)}}
 {const t0=touchOverlay;touchOverlay=function(){gedimmt(t0);if(LE&&scene==='arena'&&Wv===LE.V)lehrBild();if(!G||G.V!==Wv||scene!=='arena')return;const t=bildT();
   if(!G.t0){if(G.ok||!G.g||!G.g.bild)return}   // noch kein 3D-Bild
   if(G.art==='a'&&G.g&&G.g.bild){const a=1-sanft(t/30);if(a>0){const z=1+t*.0022;ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.drawImage(G.g.bild,-CW/2,-H/2,CW,H);ctx.restore()}}
   if(G.art==='b'){const a=Math.pow(klemm(1-t/16,0,1),1.5);if(a>0){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=FW()[1];ctx.fillRect(-OX,0,CW,H);ctx.restore()}}
   if(t>D1[G.art]+30)G=null}}

 // ---------------------------------------------------------- ERSTE RUNDE: erst leuchtet nur ANGRIFF, dann kommen DASH, SPEZIAL und ULTIMATE dazu. Die Knoepfe gehen von Anfang an, sie sind nur noch blass
 let LE=null;const FOLGE=['light','dash','special','ulti'],WORT={light:['TIPPE AUF ANGRIFF','ANGRIFF: F ODER MAUSKLICK'],dash:['DASH: SCHNELL AUSWEICHEN','LEERTASTE: AUSWEICHEN'],special:['SPEZIAL: DEINE STARKE ATTACKE','H: DEINE STARKE ATTACKE'],ulti:['ULTIMATE: WENN SIE VOLL IST','R: ULTIMATE, WENN SIE VOLL IST']};
 // Entwicklungskarten, Haendler, Bauen, Tafeln, Pause und LETZTER SCHLAG gehen vor: solange kein Text, kein Ring, keine blassen Knoepfe, und die Uhr der Hilfe steht
 const lehrRuht=()=>!!overlayUp()||typeof SEVO!=='undefined'&&SEVO.offen||typeof BAU!=='undefined'&&BAU.offen()||typeof SCHLAG!=='undefined'&&SCHLAG.an();
 function lehrSchritt(){const V=LE.V;if(V!==Wv||V.phase!=='fight'){if(V.phase==='over'||V!==Wv)LE=null;return}if(frisch())return;const p=V.P[mySlot()];if(!p)return;if(lehrRuht()){LE.a=p.act;LE.cd=p.cd;LE.uc=p.uc;return}LE.t++;const k=FOLGE[LE.n],an=k==='light'?p.act==='light'&&LE.a!=='light':k==='dash'?p.act==='dash'&&LE.a!=='dash':k==='special'?p.cd>(LE.cd||0):(p.uc||0)<(LE.uc||0)-20;LE.a=p.act;LE.cd=p.cd;LE.uc=p.uc;
  if(an)LE.z++;if(LE.z>=(k==='light'?3:1)&&LE.t>50||LE.t>(k==='ulti'?600:330)){LE.n++;LE.z=LE.t=0;if(LE.n<FOLGE.length)sfx('tick');else LE=null}}
 function lehrBild(){if(frisch()||Wv.phase!=='fight'||lehrRuht())return;const me=Wv.P[mySlot()];if(!me||me.down)return;const k=FOLGE[LE.n];if(!k)return;const b=TOUCH.on&&btnLayout().find(b=>b.id===k),q=(tick%50)/50;
  if(b){ctx.save();ctx.globalAlpha=(1-q)*.9;ctx.strokeStyle='#ffe48a';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(b.x,b.y,b.r+3+q*12,0,7);ctx.stroke();ctx.restore()}
  const s=WORT[k][TOUCH.on?0:1],w=s.length*6+18,a=klemm(LE.t/14,0,1);ctx.save();ctx.globalAlpha*=a;HUDK.platte(W/2-w/2,66,w,16,{f:'#3a2a08',r:7,rand:'#ffd040'});txt(s,W/2,71,6,'#fff2c0','center',null);ctx.restore()}
 {const k0=ANZ.knopf;ANZ.knopf=function(b,q,g){if(!LE||scene!=='arena'||Wv!==LE.V)return k0(b,q,g);const i=FOLGE.indexOf(b.id);if(i<0||i<=LE.n||g||lehrRuht())return k0(b,q,g);ctx.save();ctx.globalAlpha*=.3;circ(ctx,b.x,b.y,b.r,'rgba(8,24,36,.8)');ctx.strokeStyle='#a8c4d0';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(b.x,b.y,b.r-1,0,7);ctx.stroke();ctx.restore();return true}}

 // ---------------------------------------------------------- ALLERERSTER START: kein Name. 1 = Startbild mit Film, 2 = erste Runde laeuft, 0 = gewohntes Menue. Ohne 3D fragt NAME wie bisher sofort
 let erst=0;const raum=/[?&]raum=/.test(location.search);
 function beginn(){if(NAME.mein()||NAME.offen())return;if(raum||!srv3()||typeof MENUE_SRV==='undefined'||A3D.state()===-1)return NAME.start(true);erst=1;ZULETZT.setz({m:'srv',sw:0})}
 function erstEnde(){erst=0;ab();NAME.start(true)}
 const MK=()=>[W+OX-70,6,62,20];let fok='';
 function wechsle(d){sfx('tick');ZULETZT.setz({h:HWAHL.weiter(ZULETZT.da().h,d,HWAHL.alle())});if(wunsch)ab()}
 // true = das gewohnte Menue ruht
 function stepErst(){if(!erst)return false;if(erst===2||NAME.mein()||A3D.state()===-1||MENUE_SRV.tot||menuModus()!=='srv'){erstEnde();return false}
  if(clickR(...MK())){MDREH.tipp();sfx('select');erstEnde();return true}
  for(const q of SDOCK.punkte()){if(inR(q.x,q.y,q.w,q.h)&&mouse.moved)fok=q.k;if(clickR(q.x,q.y,q.w,q.h)){MDREH.tipp();menuLos(q.k);return true}}
  if(anyP(['KeyA','ArrowLeft']))wechsle(-1);if(anyP(['KeyD','ArrowRight']))wechsle(1);
  const t=MDREH.tipp();if(t||anyP(['Enter','Space','KeyF']))tipp();return true}
 function malErst(){if(!erst)return false;ST.schleier('u',112,.84);ST.schleier('o',40,.45);drawLogo(5,MLX()-3,MKB+Math.min(34,OX*.4+18));SDOCK.mal(SDOCK.punkte(),k=>!TOUCH.on&&fok===k);
  ST.knopf(...MK(),'MENUE',{g:7});if(!filmDa())txt('LAEDT'+'.'.repeat((tick/20|0)%4),W/2-20,190,8,'#d8e8ee');return true}
 return{takt,tipp,start,kasse,haelt,RUHE,UMSEHEN,will,nimm,schritt,ab,filmDa,beginn,stepErst,malErst,plaetze,NORM,SZ,verdient,cfgVon,erst:()=>erst,wartet:()=>!!wunsch,frisch,bereit:fertig,W0,art:v=>{if(v==='a'||v==='b')va=v;return va},info:()=>({vz,aus,wunsch:!!wunsch,gabe:!!gabe,g:G&&{t:bildT(),art:G.art,ok:G.ok},le:LE&&LE.n,lt:LE&&LE.t,erst})}})();
EIN.beginn();   // kein Name: Film statt Namensfrage
