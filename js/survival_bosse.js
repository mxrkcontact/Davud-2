// Fallen Thrones - SURVIVAL: Bosse (Runde 1: Kraken). Auftritt am Tor, zwei Angriffe, Wut ab halbem Leben, sichtbarer Bruch, grosser Tod. Spielregel rechnet nur der Host
// =====================================================================================
// GERUEST ruft BOSSE.auftritt(m) beim Anlegen und je Schritt BOSSE.step(m,V) (MON.step leitet Bosse ebenfalls hierher, ein Schritt je Bild).
// Sichtbar fuer Gaeste: m.act, m.at, m.ma (wut, a1, a2), m.wut, m.hp/m.maxhp (Bruch), Bodenzeichen als a_-Geschosse (a_mwarn, a_mtinte, gezeichnet in survival_monster.js).
// Angriffe (gewaehlt am 21.12.2026: M7b und M8a):
//  a1 TENTAKELSCHLAG: drei kleine Kreise nacheinander in einer Reihe zum Ziel. Vorwarnung am Boden, dann Schlag mit Rueckstoss und kurzer Betaeubung
//  a2 TINTE: eine grosse Wolke am Ziel. Bleibt 5 s sichtbar und bremst Helden darin (p.langs)
//  Wut (ab halbem Leben, wie boss_phasen.js): kurzes Bruellen, danach schneller, kuerzere Pausen und ein dritter Angriff a3 WIRBEL (Kreis um den Kraken)
const BOSSE=(()=>{
 const YS=1.25,an=()=>typeof SURV!=='undefined'&&!!SURV&&typeof MON!=='undefined';
 const AUF=60,WUT=50;   // Schritte fuer Auftritt und Bruellen
 // Sichtbar kaputt: 0 heil, 1 ab zwei Dritteln (Risse, ein Arm kuerzer), 2 ab einem Drittel (mehr Risse, Narbe am Auge, zweiter Arm kuerzer). Nur Bild
 const bruch=m=>{const f=m.maxhp>0?m.hp/m.maxhp:1;return f>.66?0:f>.33?1:2};
 function auftritt(m){if(!m)return;m.t='mboss';m.act='rise';m.at=0;m.ma='';m.wut=0;m.cd=90;m.zug=0;m.boss=true;
  if(!an())return;const E=(MON.W[m.art]||{}).eigen;if(E)return E.auftritt(m);SURV.ev({k:'sfx',s:'bossauftritt'});SURV.ev({k:'shake',v:7});for(const r of[30,52,74])SURV.ev({k:'ring',x:m.x,y:m.y,r,c:'#5fe8ff'});SURV.ev({k:'puff',x:m.x,y:m.y-10,c:'#9fe8ff',n:30})}
 // Mini-Boss (Wellen 3, 8, 13 ..., survival_wellen.js): ein groesserer Elite-Muschelritter oder -Haikrieger, Verhalten in survival_monster.js (art wache). t monb = grosser Trefferradius, kein Haken
 function mini(m){if(!m||!an())return;m.mini=1;m.t='monb';m.hp=m.maxhp=Math.round(m.maxhp*1.5);m.dm*=1.15;m.r=17;m.cd=80;const n=(MON.W[m.art]||{}).n||'';
  SURV.ev({k:'sfx',s:'bossauftritt'});SURV.ev({k:'shake',v:5});for(const r of[24,44])SURV.ev({k:'ring',x:m.x,y:m.y,r,c:'#ffd040'});SURV.ev({k:'puff',x:m.x,y:m.y-10,c:'#ffe27a',n:24});SURV.ev({k:'num',x:Math.round(m.x),y:Math.round(m.y-70),v:n,c:'#ffd040',b:true})}
 // Bodenzeichen: q.o = Slot des Ziels (AA braucht einen Besitzer), Schaden rechnet der Boss selbst nach la Schritten
 const zeichen=(t,x,y,r,o,la)=>{const q={t,x,y,vx:0,vy:0,r,o,age:0,la,col:0,mz:1};Wv.proj.push(q);return q};   // kein Feld mon: survival.js prueft Geschosse mit mon auf Treffer
 const treff=(m,x,y,r,dm,o)=>{GEFAHR='waechter';try{for(const p of SURV.helden())if(Math.hypot(p.x-x,(p.y-y)*YS)<r+8)SURV.treffer(m,p,dm,o)}finally{GEFAHR=''}};   // GEFAHR: angesagter Schlag am Boden, Seraphine schwebt darueber (passive.js)
 const ws=(m,f)=>Math.round(f*(m.wut?.75:1));
 function angriff(m,t,K,d){const n=m.wut?3:2,ok=c=>c==='a2'||c==='a1'&&d<m.r+70||c==='a3'&&d<m.r+60;let a='a2';   // Schlag nur in Armreichweite, Tinte auch von weit
  for(let i=0;i<n;i++){const c=['a1','a2','a3'][(m.zug+i)%n];if(ok(c)){a=c;m.zug+=i;break}}m.zug++;m.ma=a;m.act='attack';m.at=0;m.rush=1;MON.blick(m,t.x,t.y);const o=t.slot;
  if(a==='a1'){const L=ws(m,40);m.ws=L;const P=[.45,.72,1].map(f=>[m.x+(t.x-m.x)*f,m.y+(t.y-m.y)*f]);m.ziele=P.map((q,i)=>({x:q[0],y:q[1],r:24,la:L+i*6}));for(const z of m.ziele)zeichen('a_mwarn',z.x,z.y,z.r,o,z.la);SURV.ev({k:'sfx',s:'roar'})}
  if(a==='a2'){const L=ws(m,26);m.ws=L;m.ziele=[{x:t.x,y:t.y,r:40}];for(const z of m.ziele)zeichen('a_mwarn',z.x,z.y,z.r*.6,o,L)}
  if(a==='a3'){const L=ws(m,36);m.ws=L;m.ziele=[{x:m.x,y:m.y,r:m.r+44,la:L}];zeichen('a_mwarn',m.x,m.y,m.r+44,o,L);SURV.ev({k:'sfx',s:'storm'})}}
 function wirkt(m,K){const a=m.ma,dm=m.dm*(m.el?MON.ELD:1);
  if(a==='a1'){for(const z of m.ziele){if(m.at!==z.la)continue;treff(m,z.x,z.y,z.r,dm,{push:6,stun:30});SURV.ev({k:'ring',x:z.x,y:z.y,r:z.r,c:'#ff6080'});SURV.ev({k:'dust',x:z.x,y:z.y,d:1});SURV.ev({k:'dust',x:z.x,y:z.y,d:-1});SURV.ev({k:'shake',v:5});SURV.ev({k:'sfx',s:'heavy'})}}
  if(a==='a2'&&m.at===m.ws){for(const z of m.ziele){treff(m,z.x,z.y,z.r*.6,dm*.4,{push:1});zeichen('a_mtinte',z.x,z.y,z.r,m.ziel?m.ziel.slot:0,300);SURV.ev({k:'puff',x:z.x,y:z.y-8,c:'#2a1438',n:22})}SURV.ev({k:'sfx',s:'magic'})}
  if(a==='a3'&&m.at===m.ws){treff(m,m.x,m.y,m.r+44,dm*.8,{push:8,stun:20});SURV.ev({k:'ring',x:m.x,y:m.y,r:m.r+44,c:'#ff6080'});SURV.ev({k:'shake',v:6});SURV.ev({k:'sfx',s:'heavy'})}}
 function step(m,V){if(!an()||!m||m.act==='die')return;if(m.bf===V.frame)return;m.bf=V.frame;m.sf=V.frame;const K=MON.W[m.art]||MON.W.kraken;
  if(m.act==='rise'){if(m.at>=AUF){m.act='walk';m.at=0}return}
  const z=MON.fremd&&MON.fremd()?0:1;if(m.cd>0)m.cd-=z;if(m.frz>0){m.frz-=z;return}m.stun=0;   // Boss laesst sich nicht betaeuben, Einfrieren nur kurz (siehe hitArena in survival_monster.js)
  // Wut ab halbem Leben: bruellt, ab dann schneller und mit drittem Angriff
  if(!m.wut&&m.hp<=m.maxhp*.5){m.wut=1;m.ma='wut';m.act='attack';m.at=0;m.rush=0;SURV.ev({k:'sfx',s:'roar'});SURV.ev({k:'shake',v:8});SURV.ev({k:'num',x:m.x,y:m.y-90,v:'WUT!',c:'#ff4050',b:true});for(const r of[40,70])SURV.ev({k:'ring',x:m.x,y:m.y,r,c:'#ff4050'});return}
  if(m.ma==='wut'){if(m.at>=WUT){m.ma='';m.act='walk';m.at=0;m.cd=20}return}
  const t=MON.ziel(m);if(!t){m.act='idle';m.ma='';m.rush=0;return}const d=MON.abst(m,t);
  if(K.eigen&&(m.act==='attack'||m.cd<=0&&d<K.eigen.weit)){if(m.act!=='attack')K.eigen.angriff(m,t,K,d);else if(K.eigen.wirkt(m,t,K,d)){m.act='walk';m.ma='';m.at=0;m.cd=ws(m,K.cd);m.rush=0}return}   // Bosse anderer Welten mit eigenen Angriffen (survival_magma.js)
  if(m.act==='attack'){wirkt(m,K);if(m.at>=m.ws+(m.ma==='a1'?18:24)){m.act='walk';m.ma='';m.at=0;m.cd=ws(m,K.cd);m.rush=0}return}
  if(m.cd<=0&&d<220){angriff(m,t,K,d);return}
  if(d>m.r+40){MON.geh(m,t.x,t.y,m.sp*(m.wut?1.35:1)*(m.slow>0?.6:1));m.act='walk';m.rush=0}else{m.act='idle';m.rush=1;MON.blick(m,t.x,t.y)}}
 // Grosser Tod: Wellen, Tinte, Beben (einmal, wenn der Boss faellt)
 if(typeof hitArena==='function'){const h0=hitArena;hitArena=function(p,m,...r){const d=h0(p,m,...r);if(m&&m.boss&&m.mon&&m.act==='die'&&!m.weg_){m.weg_=1;m.ma='';const E=(MON.W[m.art]||{}).eigen,knall=()=>{if(E&&an())E.ende(m);else if(an()){SURV.ev({k:'sfx',s:'waechtertod'});SURV.ev({k:'shake',v:10});for(const q of[30,60,90,120])SURV.ev({k:'ring',x:m.x,y:m.y,r:q,c:q%60?'#5fe8ff':'#ff60c0'});SURV.ev({k:'puff',x:m.x,y:m.y-30,c:'#2a1438',n:40});SURV.ev({k:'puff',x:m.x,y:m.y-10,c:'#9fe8ff',n:30})}};if(typeof SCHLAG!=='undefined')SCHLAG.spaeter(m,knall);else knall()}   // laeuft die Szene des letzten Schlags, knallt es erst mit ihrem letzten Treffer
  if(m&&m.mini&&m.act==='die'&&!m.weg_){m.weg_=1;if(an()){SURV.ev({k:'sfx',s:'waechtertod'});SURV.ev({k:'shake',v:6});for(const q of[24,48,72])SURV.ev({k:'ring',x:m.x,y:m.y,r:q,c:'#ffd040'});SURV.ev({k:'puff',x:m.x,y:m.y-14,c:'#ffe27a',n:30})}}return d}}
 if(typeof MT!=='undefined')Object.assign(MT,{mboss:{n:'Boss',r:28,h:84,k:'mon',boss:true}});   // grosser Trefferradius fuer die Helden-Attacken
 return{auftritt,mini,step,bruch,AUF,WUT}})();
