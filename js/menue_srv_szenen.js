// Fallen Thrones - Vier weitere Filme fuer die Seite MITTENDRIN (survival_mittendrin.js): ENTWICKLUNG (evo), ZWEITER BOSS (boss2), ANSTURM (sturm), GEGNERHELDEN (helden). Baukasten: menue_srv.js (MENUE_SRV.K).
// =====================================================================================
// Im Startbild laufen sie nie, ihre Figuren entstehen erst beim ersten Ansehen, je Bild ein kleines Stueck (F.vor). F.da sagt, ob alles steht.
// Diese Datei muss nach helden3d_feind.js und monster3d_boss2.js geladen werden, sonst fehlen boss2 und helden.
// Eine weitere Welt bekommt sie mit einer Zeile: MENUE_SRV.szenen(welt,{evo:[Arten],boss:'art',bossZug:[...],horde:[Arten],haut:Ruestung der Gegnerhelden,s:1 oder -1}). s = Seite der Kamera. Fehlt boss oder haut, fehlt nur dieser Film, dafuer laeuft einer der ersten vier.
// =====================================================================================
if(typeof MENUE_SRV!=='undefined'&&MENUE_SRV.K)(()=>{
 const A=MENUE_SRV,K=A.K,{held,monster,kaempfe,zu,frei,team,ruck,LEER,lebt,WS,REICH,TEMPO,RAD,ZUEGE,WUTT,SCHUSS,MX,MZ,YS}=K,FO=()=>H3D.form;
 // Zahlen der Monster, die es in den ersten vier Filmen nicht gibt
 for(const[k,w,r,t,b]of[['graete',14,34,1,9],['krebs',22,42,.6,15],['mritter',24,48,.66,15],['hai',20,46,.95,15],['qualle',18,60,.6,10],['schlange',34,175,.3,34],['drache',34,175,.3,36],['koenigin',34,150,.35,30],['koloss',34,160,.3,34]]){WS[k]??=w;REICH[k]??=r;TEMPO[k]??=t;RAD[k]??=b}
 const sanft=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},mal=(L,s)=>L.map(k=>[k[0],k[1]*s,k[2],k[3],k[4]*s,k[5],k[6],k[7],k[8]*s]);
 // ---------------------------------------------------------- FIGUREN BAUEN, je Aufruf ein Stueck
 let szene=null;const G=new Set();
 // Gewoehnliche Monster: einmal ausserhalb des Bilds zeichnen
 function*arten(L,X){if(szene!==X.L.scene){szene=X.L.scene;G.clear()}for(const k of new Set(L)){if(G.has(k)||!H3D.NEU[k])continue;const W0=Wv;X.tausch(()=>{H3D.begin(X.L.T,X.L.scene,X.L.q);try{Wv={P:[],M:[],al:[],arena:true};K.zeigM({kind:k,art:k,act:'idle',at:3,x:0,z:0,a:0,f:1,o:-1,hp:3,maxhp:3,flash:0,ws:14},'v'+k,1)}finally{Wv=W0;H3D.end()}});G.add(k);yield}}
 const alleDa=(L,sc)=>L.every(k=>G.has(k)||!H3D.NEU[k]);
 const bossDa=k=>typeof BOSS3==='undefined'||!BOSS3.GEN[k]||FO().hat(BOSS3.farben(k,0,0).key);
 function*boss(k){if(bossDa(k))return;const C=BOSS3.farben(k,0,0),j=STUECK3.neu(C.key,FO().q,STUECK3.figur(k,C,BOSS3.GEN[k](C)));let g;while(!(g=STUECK3.weiter(j,3)))yield;if(!FO().hat(C.key)){g.userData.mon3=1;FO().setz(C.key,g)}yield}
 const evoDa=ci=>typeof EVO3==='undefined'||EVO3.bereit(ci,1,0,true);
 function*evo(ci){while(!evoDa(ci)){EVO3.stueck();yield}}
 const wer=(ci,nr)=>({ci,evo:[-1,-1,-1,-1],skin:nr,feind:1}),feindDa=(L,nr)=>L.every(ci=>FO().hat(FO().schl(wer(ci,nr))));
 function*feinde(L,nr){for(const ci of L){const k=FO().schl(wer(ci,nr));if(FO().hat(k))continue;const j=STUECK3.neu(k,FO().q,FEIND3.ganz(ci,nr,CHARS[ci]),()=>FO().schl(wer(ci,nr)));let g;while(!(g=STUECK3.weiter(j,3)))yield;if(!FO().hat(k))FO().setz(k,g);yield}}
 // Gegnerhelden fuer den Film: zwei, die nicht im eigenen Team stehen
 const gegner=ci=>{const T=[ci,...team(ci)];return[2,9,1,3,8,0].filter(c=>!T.includes(c)).slice(0,2)};

 // Aufstellen: der Held in der Mitte, die Mitstreiter links und rechts
 const reihe=(s,ci,von,nach)=>[ci,...team(ci)].forEach((c,i)=>{const p=held(s,c,von[i][0],von[i][1]);p.platz=nach[i];p.i4=i});
 const steh=(p,ab,s,weiter)=>{const z=zu(p,p.platz[0],p.platz[1],5);p.schau=-Math.PI/2;if(s.t<ab||z.L>40&&s.t<ab+50)return z.L>5?{ax:z.ax,ay:z.ay}:LEER();return weiter()};
 // Held gegen Held mit dem echten Kampfcode: s.H enthaelt beide Seiten, team trennt sie
 function duell(p,s,L,o){let q=null,d=1e9;for(const e of L){const u=Math.hypot(e.x-p.x,(e.y-p.y)*YS);if(u<d){d=u;q=e}}const i=LEER();if(!q)return i;const F=AH.form(p,'light'),R=Math.max(26,Math.min(F.r*(F.f==='faecher'?.8:.6),84)),dx=q.x-p.x,dz=(q.y-p.y)*YS;p.schau=Math.atan2(dz,dx);
  if(d>R){i.ax=dx/d;i.ay=dz/d}else if(d<R*.55&&frei(p)){i.ax=-dx/d*.6;i.ay=-dz/d*.6}if(!frei(p)||s.t<(p.zug||0))return i;
  if(o.ulti&&s.t>=o.ulti&&!p.ug&&d<R+60){p.uc=100;p.ug=1;i.ulti=true;p.zug=s.t+30;return i}if(o.spez&&s.t>=o.spez&&p.cd<=0&&d<R+40){i.special=true;p.zug=s.t+24;return i}if(d<=R+10){i.light=true;p.amo=3;p.zug=s.t+(o.takt||22)}return i}

 // ---------------------------------------------------------- DIE FILME
 A.szenen=(w,o)=>{const F=A.filme(w);if(!F)return;const s1=o.s||1,L=[];
  // ENTWICKLUNG: der Held schlaegt sich frei, bleibt stehen, Licht bricht aus ihm, die neue Form steht da und raeumt auf
  if(typeof EVOS!=='undefined')L.push({n:'evo',dauer:560,folge:.1,da:ci=>evoDa(ci)&&alleDa(o.evo),vor:function*(ci,X){yield*evo(ci);yield*arten(o.evo,X)},
   start(s,ci){s.V.evoV=true;s.tempo=1.12;held(s,ci,0,16);const P0=[[62,-30],[-70,-22],[-30,92],[84,56],[-92,50],[30,-92]];P0.forEach((q,i)=>monster(s,o.evo[i%o.evo.length],q[0]*s1,q[1],{ab:i*8,hp:i<3?1:2,neu:i<3?250:120}));s.gitter=()=>1;
    s.ki=p=>{const t=s.t;if(t<150)return kaempfe(p,s,{heim:[0,10],weit:80});if(t===206&&EVOS.da(ci)){AA.stelle(p,'ewandel',p.x,p.y,46,{col:parseInt(EVOS.form(ci,[0,-1,-1,-1]).c.slice(1),16),evs:1})}if(t===252&&EVOS.da(ci))p.evo=[0,-1,-1,-1];
     if(t<312){const z=zu(p,0,10,6);p.schau=1.2*s1+.4;return t<200&&z.L>6?{ax:z.ax*.7,ay:z.ay*.7}:LEER()}return kaempfe(p,s,{heim:[0,10],weit:96,spez:318,ulti:400,takt:15})}},
   schritt(s){const h=s.held,x=h.x-MX,z=h.y*YS-MZ;if(s.t>150&&s.t<312)for(const m of s.M)if(lebt(m)&&Math.hypot(m.x-x,m.z-z)<78){const d=Math.hypot(m.x-x,m.z-z)||1;m.x+=(m.x-x)/d*1.5;m.z+=(m.z-z)/d*1.5;m.cd=20}if(s.t>206&&s.t<252)ruck(s,.4+(s.t-206)*.03);if(s.t===252){ruck(s,3.6);for(const g of[1,1.8,2.6])s.fx.push({k:'auf',x,z,g})}},
   kam:mal([[0,130,30,120,0,26,-6,40,-.04],[130,60,22,130,0,28,-4,38,.02],[205,26,14,96,0,28,0,36,.03],[262,-24,12,92,0,32,0,37,-.03],[340,-90,34,120,0,28,-6,40,-.02],[560,-126,62,60,0,20,0,41,.01]],s1)});
  // ZWEITER BOSS: er steht schon halb im Bild, die Kamera faehrt tief an ihm hoch, dann schlaegt das Team zu
  if(o.boss&&typeof BOSS3!=='undefined'&&H3D.NEU[o.boss]){const b=o.boss;ZUEGE[b]??=o.bossZug;WUTT[b]??=54;
   L.push({n:'boss2',dauer:620,folge:0,da:()=>bossDa(b),vor:function*(){yield*boss(b)},
    start(s,ci){s.tempo=1.06;reihe(s,ci,[[0,150],[-96,120],[96,126]],[[0,20],[-66,4],[66,8]]);monster(s,b,0,-122,{ab:18,hp:3});s.gitter=()=>1;s.ki=p=>steh(p,214,s,()=>kaempfe(p,s,{heim:p.platz,weit:200,spez:236+p.i4*30,ulti:300+p.i4*70,takt:21+p.i4*3}))},
    schritt(s){const k=s.M[0];if(s.t<78)ruck(s,1.2);if(k.act==='rise'&&k.at%16===2){s.fx.push({k:'auf',x:k.x,z:k.z,g:3.4});ruck(s,3)}if(k.act==='walk'&&!k.bruell){k.bruell=1;k.act='attack';k.ma='wut';k.maT=WUTT[b];k.at=0}
     if(k.ma==='wut'&&k.at>10&&k.at<46){ruck(s,2.8);if(k.at%12===0)s.fx.push({k:'bruell',x:k.x,z:k.z})}
     if(o.atem&&k.act==='attack'&&k.ma===o.atem&&k.at>=30&&k.at<62&&k.at%6===0){const h=s.held,u=(k.at-46)*5;s.fx.push({k:'feuer',x:k.x,z:k.z+30,zx:h.x-MX+u,zz:h.y*YS-MZ+6})}},
    kam:mal([[0,-126,18,-20,0,46,-120,44,.06],[60,-132,40,26,0,62,-122,47,.05],[110,-104,58,118,0,62,-120,48,.02],[176,-10,60,162,0,60,-110,47,-.03],[270,96,62,176,0,52,-88,46,-.03],[430,10,60,218,0,52,-86,45,0],[620,-70,54,214,0,54,-90,44,.02]],s1)})}
  // ANSTURM: das Tor steht offen, eine ganze Meute rennt auf die Kamera und das Team zu
  L.push({n:'sturm',dauer:560,folge:0,da:()=>alleDa(o.horde),vor:function*(ci,X){yield*arten(o.horde,X)},
   start(s,ci){s.tempo=1.14;reihe(s,ci,[[0,64],[-60,78],[60,78]],[[0,44],[-62,50],[62,50]]);const n=o.horde.length,gr=k=>RAD[k]>13;for(let i=0;i<n;i++){const k=o.horde[i];monster(s,k,((i*37)%74)-37,-250-(i%3)*22,{ab:i*9,neu:90,hp:gr(k)?4:i%3?1:2,lauf:true,sp:gr(k)?1.7:2})}s.gitter=()=>1;
    s.ki=p=>steh(p,92+p.i4*10,s,()=>kaempfe(p,s,{heim:p.platz,weit:104,spez:128+p.i4*36,ulti:216+p.i4*80,takt:15+p.i4*2}))},
   schritt(s){if(s.t<150&&s.t%5===0)ruck(s,1)},
   kam:mal([[0,-22,20,-70,6,30,-250,46,.03],[70,-30,34,-24,4,28,-190,46,.04],[130,-52,98,84,0,20,-120,45,.03],[210,-70,62,186,0,26,-40,44,.02],[320,36,74,200,0,22,-30,43,-.02],[440,120,66,158,0,22,-6,42,-.03],[560,150,50,96,-6,22,0,42,-.02]],s1)});
  // GEGNERHELDEN: zwei Helden in fremder Ruestung treten aus dem Tor, bleiben stehen, dann prallen beide Seiten aufeinander
  if(o.haut&&typeof FEIND3!=='undefined')L.push({n:'helden',dauer:600,folge:0,da:ci=>feindDa(gegner(ci),o.haut),vor:function*(ci){yield*feinde(gegner(ci),o.haut)},
   start(s,ci){s.tempo=1.08;reihe(s,ci,[[0,150],[-70,160],[70,160]],[[0,62],[-62,74],[62,74]]);const E=gegner(ci).map((c,i)=>{const p=held(s,c,i?34:-34,-300-i*16);Object.assign(p,{team:1,feind:1,skin:o.haut,platz:[i?30:-28,-96],i4:i,aim:Math.PI/2,bl:Math.PI/2});return p}),U=s.H.filter(p=>!p.feind);s.gitter=t=>sanft((t-6)/50);
    s.ki=p=>{if(p.feind){if(s.t<40)return LEER();const z=zu(p,p.platz[0],p.platz[1],5);p.schau=Math.PI/2;if(s.t<230)return z.L>5?{ax:z.ax*.86,ay:z.ay*.86}:LEER();return duell(p,s,U,{spez:290+p.i4*50,ulti:430+p.i4*60,takt:25})}
     return steh(p,238+p.i4*8,s,()=>duell(p,s,E,{spez:268+p.i4*36,ulti:350+p.i4*70,takt:20+p.i4*3}))}},
   schritt(s){if(s.t===206)for(const p of s.H)if(p.feind){s.fx.push({k:'auf',x:p.x-MX,z:p.y*YS-MZ,g:1.6});ruck(s,2.4)}},
   kam:mal([[0,-40,16,-120,0,34,-262,42,.03],[110,-52,12,-46,0,34,-180,41,.04],[200,8,13,4,1,33,-98,40,-.02],[236,30,22,22,0,30,-80,41,-.03],[300,120,66,128,0,26,-24,43,-.03],[430,70,64,178,0,24,-20,42,0],[600,-70,56,160,0,24,-14,42,.02]],s1)});
  for(const f of L)if(!F.some(q=>q.n===f.n))F.push(f)};
 A.szenen(0,{s:1,evo:['fisch','krabbe','fisch'],boss:'schlange',bossZug:[['a1',34,36,'wucht',3.2],['a2',34,36,'wucht',3.2]],horde:['fisch','krebs','fisch','ritter','aal','fisch','hai'],haut:90});
 A.szenen(1,{s:-1,evo:['glutling','schlacker','glutling'],boss:'drache',bossZug:[['a1',34,40,'',2.4],['a2',34,36,'wucht',3.2]],atem:'a1',horde:['glutling','golem','kettenhund','schlacker','glutling','kettenhund','schlacker'],haut:91});
})();
