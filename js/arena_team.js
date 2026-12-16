// Fallen Thrones - 3 gegen 3: Level-Regeln, Helden-Ausgleich, Team-Bots, Matchball
// Wird als letzte Spiel-Datei vor main.js geladen; arena.js, arena_hoehen.js und arena_ulti.js rufen AT.* und arKraft erst im Kampf auf.
// =====================================================================================
const AT=(()=>{
 // ---------------------------------------------------------- LEVEL: im 3 gegen 3 kaum rohe Staerke (Wellen: +3% Schaden, +4% Leben, 20% Heilung je Level).
 // Der Lohn fuer Level sind Entwicklungen, Spezial 2 und die Faehigkeiten
 const LV={dmg:.006,hp:.008,heil:.06};
 // Ausgleich nur fuers 3 gegen 3, Platz wie in CHARS: [Schaden, Leben, Zusatzfaktor in 3D]. Gemessen mit Bots im Modus Kristalle (300 Kaempfe in 2D, 240 in 3D), Ziel 40 bis 60 % Siege
 const HB=[
  [.91,.91]/*Morvak*/, [.815,.815,1.02]/*Brakk*/, [.97,.97]/*Vorgath*/, [1.11,1.11,.97]/*Kael*/,
  [1.06,1.06,1.06]/*Ulric*/, [.8,.8,1.175]/*Malachar*/, [1.28,1.28]/*Lyra*/, [1.02,1.02,1.03]/*Seraphine*/,
  [1.02,1.02,1.09]/*Voltar*/, [1.11,1.11,1.03]/*Sylva*/, [1.28,1.28,1.01]/*Zephira*/, [.8,.8]/*Ogruk*/];
 const z3=ci=>Wv&&Wv.v3&&HB[ci][2]||1;
 const r0=recalcHP;recalcHP=function(p){if(!Wv||!Wv.arena)return r0(p);const n=Math.round(p.base*p.st.hp*(1+LV.hp*(p.lvl-1)));p.hp+=n-p.maxhp;p.maxhp=n};
 const l0=levelUp;levelUp=function(p){if(!Wv||!Wv.arena)return l0(p);const h=p.hp/p.maxhp;l0(p);if(!p.down)p.hp=Math.min(p.maxhp,p.maxhp*(h+LV.heil))};
 return{LV,HB,hpf:ci=>HB[ci][1]*z3(ci),dmf:ci=>HB[ci][0]*z3(ci)}})();
// Schadens-Faktor eines Helden im 3 gegen 3: Level und Ausgleich
const arKraft=p=>(1+AT.LV.dmg*((p.lvl||1)-1))*(p.ci!=null?AT.dmf(p.ci):1);

// ---------------------------------------------------------- BOTS ALS TEAM (2D: botIn in arena.js, 3D: H3.bot in arena_hoehen.js)
// wert: Zielwahl, hilf: Verletzten beistehen, prinz: Wege im Prinzessin-Modus, weg: Rueckzug und Sammeln, hand: Schlagen, weich: Ausweichen.
// Alles haengt an der Schwierigkeit: auf Leicht spielen sie eher allein und reagieren selten, auf Albtraum deutlich geschlossener. Unfehlbar sind sie nie
const TB=(()=>{
 const E={ret:.3,auf:.7,pr:[.3,.6,.8],uz:[1.6,1,.8],zu:[.15,.4,.6],lang:110,lauf:[150,230,280]},   // Rueckzug: ab, bis, wie oft; Unterzahl: ab, wie oft, wie lange
  SCHUSS=140,Z=Math.random,S=a=>a[Wv.df??1],lebt=q=>q&&!q.down&&!q.gone,frei=()=>Wv.am==='ffa',basis=t=>arBs(t);
 const nah=(p,R,team)=>Wv.P.filter(q=>lebt(q)&&(q.team===p.team)===team&&dist(p,q)<R);
 const kraft=L=>L.reduce((s,q)=>s+.45+.55*q.hp/q.maxhp,0);
 const carr=t=>{const q=Wv.prin[1-t];return q&&q.st==='carried'?Wv.P[q.car]:null};   // Traeger aus Team t (er traegt die Prinzessin des anderen Teams)
 // Gemeinsames Ziel je Team, alle 25 Bilder neu: nah an der Gruppe und schwach. Wer gerade Ziel ist, bleibt es eher
 function fokus(t){const V=Wv,F=V.tb||(V.tb=[{f:-99,s:-1},{f:-99,s:-1}]),T=F[t];if(V.frame-T.f<25)return T.s;T.f=V.frame;const L=V.P.filter(q=>lebt(q)&&q.team===t);let b=1e9,s=-1;
  for(const q of V.P){if(!lebt(q)||q.team===t||q.invis>0)continue;const d=L.map(a=>dist(a,q)).sort((a,b)=>a-b),w=(d[0]??999)+(d[1]??d[0]??999)*.5+170*q.hp/q.maxhp-(T.s===q.slot?60:0)-(V.am==='ctp'&&carr(q.team)===q?160:0)-Math.min(160,(q.kr|0)*22)-SPIEL.wert(q);if(w<b){b=w;s=q.slot}}return T.s=s}
 // Zuschlag zur Entfernung bei der Zielwahl (kleiner = lieber)
 function wert(p,q,A){let w=A.tg===q.slot?-40:0;if(q.inv>25)w+=60;if(frei())return w+60*q.hp/q.maxhp;
  if(fokus(p.team)===q.slot)w-=S([25,75,120]);return w-(Wv.am==='ctp'&&carr(q.team)===q?80:0)-Math.min(110,(q.kr|0)*16)-SPIEL.wert(q)*.7}
 // Wer greift einen verletzten Mitspieler an? Dann dorthin
 function hilf(p,A,tr){if(frei()||tr||p.hp<p.maxhp*.35)return null;const V=Wv;if(V.frame<(A.hn||0)){const q=V.P[A.hq];return lebt(q)&&!(q.invis>0)?q:(A.hn=0,null)}
  if(V.frame%20!==p.slot*3)return null;for(const a of V.P){if(!lebt(a)||a===p||a.team!==p.team||a.hp>a.maxhp*.6||!a.hb||dist(a,p)>S([160,300,400]))continue;
   for(const s in a.hb){const q=V.P[s];if(V.frame-a.hb[s]<70&&lebt(q)&&!(q.invis>0)&&dist(q,a)<170&&Z()<S([.15,.5,.8])){A.hq=q.slot;A.hn=V.frame+100;return q}}}return null}
 // Prinzessin: Rollen nach Lage. Alle holen gemeinsam (auf Albtraum haelt bei Fuehrung einer das Tor); sind beide geraubt, jagen alle freien Bots den fremden Traeger
 function prinz(p,A,tr){const V=Wv,B=basis(p.team),own=V.prin[p.team],en=V.prin[1-p.team],fest=own.st!=='home';
  if(tr){if(!fest)return[B.x,B.y];const a=p.slot+V.frame*.02;return[B.x+Math.cos(a)*30,B.y+Math.sin(a)*24]}
  const L=V.P.filter(q=>lebt(q)&&q.team===p.team&&en.car!==q.slot),c=own.st==='carried'?V.P[own.car]:null,ich=L.indexOf(p);
  if(own.st==='drop'){const n=L.slice().sort((a,b)=>dist(a,own)-dist(b,own));if(n.indexOf(p)<(en.st==='carried'?2:1))return[own.x,own.y]}
  if(c){if(en.st==='carried')return[c.x,c.y];const n=L.slice().sort((a,b)=>dist(a,c)-dist(b,c));if(n.indexOf(p)<2||dist(p,c)<dist(p,en)*.8)return[c.x,c.y];return[en.x,en.y]}
  if(en.st==='carried'){const k=V.P[en.car];return dist(p,k)<260||ich>0?[k.x+(B.x-k.x)*.12,k.y+(p.slot&1?22:-22)]:[B.x+(p.team?-70:70),B.y]}
  // Angriff zu zweit: wer weit voraus ist, wartet auf den anderen
  const T=V.P.filter(q=>q&&q.team===p.team),me=T.indexOf(p);
  if(me===2&&en.st==='home'&&V.score[p.team]>V.score[1-p.team]&&Wv.df===2)return[B.x+(p.team?-80:80),B.y+Math.sin(V.frame*.012+p.slot)*70];
  const o=T[me?0:1],d=dist(p,en);if(S([0,1,1])&&me<2&&lebt(o)&&d>170&&dist(o,en)-d>110&&dist(o,en)-d<420)return[(p.x*2+o.x)/3,(p.y*2+o.y)/3];
  // Laeufer: der Vorderste bricht durch, statt am Tor haengen zu bleiben
  if(p.hp>p.maxhp*.3&&d<S(E.lauf)&&!T.some(q=>q!==p&&lebt(q)&&dist(q,en)<d))return[en.x,en.y,44];
  return[en.x,en.y]}
 // Rueckzug: [x,y,r], gekaempft wird dabei nur gegen Verfolger innerhalb von r. Danach 5 Sekunden Pause
 function weg(p,A,tg,bd,tr,z0){const V=Wv,f=V.frame,h=p.hp/p.maxhp;if(tr)return null;if((V.am==='ctp'||V.am==='kri'||SPIEL.S())&&z0&&z0[2])return z0;
  if(frei()){if(h<.25&&bd<150&&f>(A.rs||0)&&Z()<S([.01,.03,.05])){A.rf=f+110;A.rs=f+420}if(f<(A.rf||0)&&tg){const L=dist(p,tg)||1,M=arSz();return[clamp(p.x+(p.x-tg.x)/L*90,50,M.w-50),clamp(p.y+(p.y-tg.y)/L*90,60,M.h-50),30]}return null}
  const B=basis(p.team);
  if(h>=E.ret)A.rw=0;else if(!A.rw&&bd<220){A.rw=1;A.ret=Z()<S(E.pr)}if(h>E.auf)A.ret=false;if(A.ret){const u=BUSCH.platz(p.x,p.y)>=0&&bd>BUSCH.NAH+20?[p.x,p.y]:BUSCH.schutz(p,tg);return u?[u[0],u[1],34]:bd>230?[p.x,p.y,34]:[B.x,B.y,34]}   // weit genug weg: stehen bleiben und heilen
 
  // Nach der Rueckkehr: kurz an der Basis auf Mitspieler warten, die gleich wieder da sind
  if(p.deaths>(A.td||0)){A.td=p.deaths;A.wb=f+S([0,30,45])}
  if(f<(A.wb||0)&&V.am!=='ctp'){const bald=V.P.some(q=>q&&q!==p&&q.team===p.team&&!q.gone&&(q.down?q.rsp<90:dist(q,B)<150&&q.ai&&(q.ai.ret||f<(q.ai.wb||0))));if(bald&&bd>150)return[B.x+(p.team?-34:34),B.y+(p.slot%3-1)*34,150];A.wb=0}
  if(f<(A.rz||0)){const a=nah(p,190,true),g=nah(p,200,false);if(kraft(a)<kraft(g)){const m=sammel(p,B);return[m.x,m.y,32]}A.rz=0;return null}
  if(f>(A.rs||0)&&(f+p.slot*5)%15===0&&bd<200){const a=nah(p,190,true),g=nah(p,210,false);if(kraft(g)-kraft(a)>S(E.uz)&&!(tg&&tg.hp<tg.maxhp*.25&&h>.4)&&Z()<S(E.zu)){A.rz=f+E.lang;A.rs=f+420}}
  return null}
 // Treffpunkt: der naechste Mitspieler, der selbst nicht bedraengt ist, sonst die Basis
 function sammel(p,B){let b=null,bd=420;for(const q of Wv.P){if(!lebt(q)||q===p||q.team!==p.team||nah(q,130,false).length)continue;const d=dist(p,q);if(d<bd){bd=d;b=q}}return b||B}
 // Schlagen: Folge zu Ende bringen, manchmal aufladen, Konter nutzen
 function hand(p,o,A,tg,bd,reach,lauf){const lv=S([.45,.75,1.05]),r=CHARS[p.ci].ranged,hr=r?CHARS[p.ci].reach*1.3:reach*1.2;
  if(A.hl>0){A.hl--;const l=p.act==='heavy'&&p.mv;if(!l&&A.hl<A.h0-6)A.hl=0;else if(!((p.lad||0)>=A.hg&&bd<hr+8)&&A.hl>0){o.hh=true;return}else{A.hl=0;return}}
  const ket=p.koT>0,q=p.kt>0?.3:ket?S([.07,.16,.28]):.11*lv;
  if(bd<reach+12&&Z()<q){const s=Z()<(ket?.05:.25)&&(!r||bd<hr+10);o[s?'heavy':'light']=true;if(s&&Z()<S([.08,.25,.4])){A.hl=A.h0=90;A.hg=.35+Z()*.6;o.hh=true}}
  else if(lauf&&!r&&bd>reach+14&&bd<reach+60&&Z()<.007*lv){o.heavy=o.hh=true;A.hl=A.h0=100;A.hg=.4+Z()*.5}
  if(p.cd<=0&&bd<95&&Z()<.04*lv)o.special=true;if(REGEL.zweit&&!(p.cd2>0)&&bd<130&&Z()<.03*lv)o.ult=true;
  if(lauf&&p.dcd<=0&&bd>70&&bd<150&&Z()<.012*lv)o.dash=true}
 // Ausweichen: je Angriff nur ein Versuch. Trefferquote je nach Schwierigkeit, auf Normal etwa jeder achte schwere Schlag
 function weich(p,o,A){const V=Wv;if(p.dcd>0||p.dash>0||p.stun>0||isAtk(p)&&p.act!=='light')return;
  for(const q of V.P){if(!lebt(q)||q.team===p.team||!isAtk(q)||!(q.act==='heavy'||q.mv.ko===3)||q.invis>0)continue;const C=CHARS[q.ci],d=dist(p,q);if(d>C.reach*1.45*q.st.range+12)continue;
   const u=q.mv.s-q.at,k=q.slot+':'+q.aid,lt=q.mv.lw>0;if(u<=0||!lt&&u>6||A.dk===k)continue;if(lt&&!(q.lad>.35))continue;
   A.dk=k;if(Z()>=S([.04,.13,.28]))continue;const w=Math.atan2((p.y-q.y)/.8,p.x-q.x)+(Z()<.5?1:-1)*(lt?.3:1.1),x=Math.cos(w),y=Math.sin(w);if(V.v3&&!H3.walk(p.x,p.y,p.z,p.x+x*50,p.y+y*40,10))continue;o.ax=x;o.ay=y;o.dash=true;o.light=o.heavy=false;return}}
 return{E,SCHUSS,wert,hilf,prinz,weg,hand,weich,fokus}})();

// ---------------------------------------------------------- SCHWUNG: Wer aus der eigenen Basis kommt (nach einem K.o. oder nach dem Heilen), laeuft schneller,
// bis ein Gegner nah ist, er zuschlaegt oder die Zeit um ist. So dauert der Weg zurueck in den Kampf kuerzer. Nicht mit der Prinzessin. Held: sw = restliche Bilder
const SCHWUNG=(()=>{const T=240,SPD=1.85,NAH=125;
 const w0=updWP;updWP=function(p,inp){const V=Wv;if(!V||!V.arena||V.am==='ffa'||p.down||p.gone)return w0(p,inp);const B=arBs(p.team);
  if(V.phase!=='fight'||V.prin.some(q=>q.car===p.slot))p.sw=0;else if(Math.hypot(p.x-B.x,p.y-B.y)<56)p.sw=T;else if(p.sw>0){p.sw--;if(isAtk(p)||V.P.some(q=>q&&!q.down&&!q.gone&&q.team!==p.team&&!(q.invis>0)&&dist(p,q)<NAH))p.sw=0}
  if(!(p.sw>0))return w0(p,inp);if(p.sw<T&&p.sw%14===0&&Math.hypot(inp.ax||0,inp.ay||0)>.3)ev({k:'dust',x:r1(p.x),y:r1(p.y),d:-p.f});
  const st=p.st,a=st.spd,b=st.spd=a*SPD;try{w0(p,inp)}finally{st.spd=st.spd===b?a:st.spd/SPD}};return{T,SPD}})();

// ---------------------------------------------------------- MATCHBALL: einer Seite (oder einem Spieler) fehlt noch ein Punkt. Letzter Treffer in Zeitlupe
// Der Stand steht in V.score, darum rechnet auch der Gast alles selbst aus. V.matchball schaltet die Musik um (klang.js). V.fh: Ort des letzten Treffers
const MB=(()=>{const DAUER=78,GOLD='#ffd040';
 const ziel=()=>AMODES[Wv.ami].goal,hat=i=>(Wv.phase==='fight'||Wv.phase==='pause')&&(SPIEL.hat(i)??Wv.score[i]===ziel()-1),farbe=i=>Wv.am==='ffa'?FFAC[i]:TCOL[i];
 const lupe=()=>Wv.phase==='over'&&Wv.pt<0;
 function schluss(){const V=Wv;V.pt=-DAUER;V.matchball=false;if(V.am==='ctp'||!V.fh){const B=V.am==='ffa'?V.P[V.win]:arBs(V.win);V.fh=[r1(B.x),r1(B.y),r1(B.z||0)]}for(const p of V.P)if(p)p.zl=0;ev({k:'sfx',s:'finalhit'});ev({k:'kam',x:V.fh[0],y:V.fh[1],z:1.4,t:DAUER+20})}
 const blick=()=>{const V=Wv;return lupe()&&V.fh?{x:V.fh[0],y:V.fh[1],z:V.fh[2]}:null};
 const k0=arKO;arKO=function(v,k){if(Wv.phase==='over')return;Wv.fh=[r1(v.x),r1(v.y),r1(v.z||0)];k0(v,k)};
 const s0=stepArena;stepArena=function(){s0();const V=Wv;if(!V||!V.arena)return;const da=V.score.some((s,i)=>hat(i));V.matchball=da;if(NET.role==='guest'||!da)return;
  V.ma=V.ma||[];V.score.forEach((s,i)=>{if(V.ma[i]||!hat(i))return;V.ma[i]=1;AU.ansage('MATCHBALL: '+(V.am==='ffa'?CHARS[V.P[i].ci].short:'TEAM '+TNM[i])+'!',farbe(i),1);ev({k:'sfx',s:'matchball'});ev({k:'shake',v:4})})};
 // Anzeige: Rahmen am Bildrand in der Farbe der Seite, leuchtender Punktestand, Schriftzug statt des Spielart-Namens
 function rand(c,a,d){ctx.save();for(const[x,y,w,h,gx,gy]of[[0,0,d,H,1,0],[W-d,0,d,H,-1,0],[0,H-d,W,d,0,-1]]){const g=ctx.createLinearGradient(gx<0?W:0,gy<0?H:0,gx<0?W-d:gx>0?d:0,gy<0?H-d:0);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}ctx.restore()}
 function zeichne(){const V=Wv,L=V.score.map((s,i)=>i).filter(hat);if(!L.length)return;const p=.5+.5*Math.sin(tick*.14),ffa=V.am==='ffa',ich=mySlot();
  L.forEach((i,j)=>{const c=farbe(i);if(L.length===1||ffa)j||rand(c,.2+.22*p,26);else{ctx.save();ctx.beginPath();ctx.rect(i?W/2:0,0,W/2,H);ctx.clip();rand(c,.2+.22*p,26);ctx.restore()}
   const x=W/2+(ffa?i===ich?-50:50:i?46:-46);ctx.save();ctx.globalAlpha=.35+.65*p;ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.strokeRect(x-18.5,18.5,37,ffa?26:SPIEL.S()?17.5:20);ctx.restore()});
  ctx.fillStyle='#02101c';ctx.fillRect(W/2-27,30,54,11);txt('MATCHBALL',W/2,32,6,p>.4?GOLD:'#fff6d0','center')}
 function letzter(){const V=Wv,d=V.pt+DAUER,h=Math.min(1,d/10)*26;ctx.save();if(d<7){ctx.globalAlpha=.55*(1-d/7);ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,h);ctx.fillRect(0,H-h,W,h);const w=V.win,c=w>=0?farbe(w):GOLD;ctx.globalAlpha=clamp((d-8)/10,0,1);
  txt(SPIEL.schluss()||V.am==='kri'&&'KRISTALLE GEHALTEN!'||(V.am==='ctp'?'ENTSCHEIDENDER PUNKT!':'LETZTER TREFFER!'),W/2,H-19,16,GOLD,'center','#3a2a00');if(w>=0)txt(V.am==='ffa'?(w===mySlot()?'DU GEWINNST':CHARS[V.P[w].ci].name+' GEWINNT'):'TEAM '+TNM[w]+' GEWINNT',W/2,9,8,c,'center');ctx.restore()}
 const h0=arenaHUD;arenaHUD=function(){if(lupe())return letzter();h0();if(Wv.phase==='fight')zeichne()};
 return{schluss,blick,hat}})();
