// Fallen Thrones - Wellen: Gegner mit Aufgaben, Risiko-Wellen, Schwierigkeit
// wellen.js ruft auf: ROLLE (Verhalten), buildWave, STARK (Schwierigkeit), RISK (Wahl vor der Welle). Im 3 gegen 3 laeuft davon nichts.
// ---------------------------------------------------------- HEILER: je Welt einer
Object.assign(MT,{
 perle:{n:'Perlenpriesterin',hp:34,spd:.62,dmg:0,coin:7,r:7,range:100,wind:36,cd:170,dr:'f',C:{scale:.9,helm:'siren',weapon:'staff',col:'#e8f4ee',leg:'#6aa890',acc:'#6dff8a',pa:1.8,sex:'f',skin:'#a8d8d4'},from:6,cost:2.6,h:48},
 glutpriester:{n:'Glutpriester',w:1,hp:36,spd:.62,dmg:0,coin:7,r:7,range:100,wind:36,cd:170,dr:'f',C:{scale:.9,helm:'hood',weapon:'staff',col:'#f0e0c0',leg:'#7a5a30',acc:'#6dff8a',pa:1.8,sex:'m'},from:6,cost:2.6,h:48},
 reifmutter:{n:'Reifmutter',w:2,hp:36,spd:.62,dmg:0,coin:7,r:7,range:100,wind:36,cd:170,dr:'f',C:{scale:.9,helm:'siren',weapon:'staff',col:'#f4fbff',leg:'#7a9ab0',acc:'#6dff8a',pa:1.8,sex:'f',skin:'#cfe4f0'},from:6,cost:2.6,h:48},
 moorheiler:{n:'Moorheilerin',w:3,hp:36,spd:.62,dmg:0,coin:7,r:7,range:100,wind:36,cd:170,dr:'f',C:{scale:.9,helm:'hood',weapon:'staff',col:'#c8d8a0',leg:'#4a5a2a',acc:'#6dff8a',pa:1.8,sex:'f'},from:6,cost:2.6,h:48}});
for(const k in MT)MT[k].k=k;
// Rolle je Gegner. Ohne Eintrag: Nahkaempfer. c Farbe von Bodenring und Zeichen
const ROLC={schild:'#5aa8ff',heil:'#5dff86',schuss:'#ffc93a',jagd:'#f2f6ff',bombe:'#ff5030'};
for(const[r,L]of Object.entries({schild:['ritter','obsidian','eisritter','baumwaechter'],heil:['perle','glutpriester','reifmutter','moorheiler'],schuss:['sirene','schamane','eisschuetze','hexe'],jagd:['aal','glutbat','eiswolf','spinne'],bombe:['kugel','glutgeist','irrlicht']}))for(const k of L)MT[k].ro=r;
for(const k of['aal','glutbat','eiswolf','spinne'])MT[k].wind=20; // sie springen aus der Distanz: etwas laenger ansagen

// ---------------------------------------------------------- VERHALTEN (nur Host und Solo)
const ROLLE=(()=>{
 const lebt=m=>m.act!=='die',kraft=m=>m.dm*(m.bf>0?1.25:1),tempo=(m,T)=>T.spd*m.sp*(m.bf>0?1.18:1);
 const nah=m=>{let b=null,bd=1e9;for(const p of Wv.P){if(!p||p.down||p.gone)continue;const d=dist(m,p);if(d<bd){bd=d;b=p}}return b};
 function geh(m,x,y,sp){const dx=x-m.x,dy=y-m.y,L=Math.hypot(dx,dy);if(L<2)return;const s=Math.min(sp,L);m.x+=dx/L*s;m.y+=dy/L*s*.85}
 // weg von p, aber nie in die Ecke: am Rand weicht er seitlich aus
 function flieh(m,p,sp){let dx=m.x-p.x,dy=(m.y-p.y)*1.25;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
  if((m.x<ARENA.x0+16&&dx<0)||(m.x>ARENA.x1-16&&dx>0)){dx=0;dy=m.y<(ARENA.y0+ARENA.y1)/2?1:-1}
  else if((m.y<ARENA.y0+8&&dy<0)||(m.y>ARENA.y1-8&&dy>0)){dy=0;dx=Math.abs(dx)>.25?Math.sign(dx):m.x<240?1:-1}
  m.x+=dx*sp;m.y+=dy*sp*.85}
 // Einmal pro Bild: wer darf angreifen, wer beschuetzt wen, wo kreist das Rudel
 function plan(){const V=Wv,D=V.df??1,L=V.M.filter(m=>lebt(m)&&!MT[m.t].boss),max=Math.max(1,(V.wave<3?1:2)+(V.wave>=8?1:0)+(V.wave>=14?1:0)+(V.wave>=22?1:0)+(D===2?1:0)-(D===0?1:0)),pause=D===0?20:D===2?8:13;
  for(const m of L){m.zi=monTarget(m);if(m.bf>0)m.bf--;if(m.mk>0&&--m.mk===0)m.cd=Math.max(m.cd,20)}
  for(const p of V.P){if(!p||p.down||p.gone)continue;const C=L.filter(m=>{const r=MT[m.t].ro;return m.zi===p&&r!=='schuss'&&r!=='heil'&&r!=='bombe'});let n=0,best=null,bs=1e9;
   for(const m of C){if(m.mk>0||m.act==='wind'||m.spr){n++;continue}if(m.cd>10||m.frz>0||m.act==='hit')continue;m.wz=(m.wz||0)+1;const s=dist(m,p)-m.wz*.4;if(s<bs){bs=s;best=m}}
   if(best&&n<max&&V.frame-(p.agT||0)>=pause){best.mk=130;best.wz=0;p.agT=V.frame}
   const J=C.filter(m=>MT[m.t].ro==='jagd').sort((a,b)=>a.id-b.id);J.forEach((m,i)=>m.wi=V.frame*.014+i*Math.PI*2/J.length)}
  const S=L.filter(m=>MT[m.t].ro==='schild'),Z=L.filter(m=>MT[m.t].ro==='schuss'||MT[m.t].ro==='heil'),n=new Map();
  for(const m of S){let b=null,bd=260;for(const z of Z){const d=dist(m,z)+(n.get(z)||0)*140-(MT[z.t].ro==='heil'?30:0)-(m.wa===z?50:0);if(d<bd){bd=d;b=z}}m.wa=b;if(b)n.set(b,(n.get(b)||0)+1)}}
 // Bewegung und Entschluss, wenn der Gegner gerade frei ist
 function lauf(m,T,tgt){const V=Wv,d=dist(m,tgt),sp=tempo(m,T),ro=T.ro;m.f=tgt.x>m.x?1:-1;
  if(ro==='heil'){const p=nah(m),pd=p?dist(m,p):999,F=V.M.filter(o=>o!==m&&lebt(o)&&!MT[o.t].boss&&MT[o.t].ro!=='heil');
   if(m.cd<=0&&F.some(o=>dist(o,m)<T.range)){m.act='wind';m.at=0;return}
   if(pd<85){flieh(m,p,sp*1.15);return}
   if(F.length&&p){const cx=F.reduce((s,o)=>s+o.x,0)/F.length,cy=F.reduce((s,o)=>s+o.y,0)/F.length,dx=cx-p.x,dy=cy-p.y,L=Math.hypot(dx,dy)||1;geh(m,clamp(cx+dx/L*38,ARENA.x0+14,ARENA.x1-14),clamp(cy+dy/L*30,ARENA.y0+6,ARENA.y1-6),sp)}
   else if(p&&pd<130)flieh(m,p,sp);return}
  if(ro==='schuss'){if(d<T.range*.66)flieh(m,tgt,sp*1.2);else if(d>T.range*.95)geh(m,tgt.x,tgt.y,sp);else{const s=m.id%2?1:-1,dx=(tgt.x-m.x)/d,dy=(tgt.y-m.y)*1.25/d;m.x-=dy*s*sp*.35;m.y+=dx*s*sp*.3}
   if(d<=T.range+6&&m.cd<=0&&V.frame-(V.schT||0)>=16){V.schT=V.frame;m.act='wind';m.at=0}return}
  if(ro==='bombe'){geh(m,tgt.x,tgt.y,sp);if(d<=T.range+6&&m.cd<=0){m.act='wind';m.at=0}return}
  const darf=tgt.isTw||m.mk>0;
  if(ro==='jagd'&&!tgt.isTw){const R=58;if(darf&&d<R+34&&m.cd<=0){m.act='wind';m.at=0;return}
   if(d>R+70)geh(m,tgt.x,tgt.y,sp);else geh(m,clamp(tgt.x+Math.cos(m.wi||0)*R,ARENA.x0+4,ARENA.x1-4),clamp(tgt.y+Math.sin(m.wi||0)*R*.8,ARENA.y0+2,ARENA.y1-2),sp*1.1);return}
  if(ro==='schild'&&m.wa&&lebt(m.wa)&&!(darf&&d<T.range*2.6)){const w=m.wa,p=nah(w)||tgt,dx=p.x-w.x,dy=p.y-w.y,L=Math.hypot(dx,dy)||1;geh(m,clamp(w.x+dx/L*24,ARENA.x0,ARENA.x1),clamp(w.y+dy/L*18,ARENA.y0,ARENA.y1),sp*1.35);m.f=p.x>m.x?1:-1;if(d<=T.range&&darf&&m.cd<=0){m.act='wind';m.at=0}return}
  if(darf){if(d>T.range*.8)geh(m,tgt.x,tgt.y,sp*1.1);if(d<=T.range+6&&m.cd<=0){m.act='wind';m.at=0}return}
  // wartet auf seinen Einsatz: lauert knapp ausser Reichweite und umkreist das Ziel langsam
  const R=T.range+20+m.id%3*7;if(d>R+6)geh(m,tgt.x,tgt.y,sp);else{const s=m.id%2?1:-1,dx=(tgt.x-m.x)/(d||1),dy=(tgt.y-m.y)*1.25/(d||1);m.x-=dy*s*sp*.55;m.y+=dx*s*sp*.45}}
 // Ende des Ausholens: true = hier erledigt, sonst macht monAttack weiter
 function schlag(m,T,tgt){m.mk=0;
  if(T.ro==='heil'){let n=0;for(const o of Wv.M){if(o===m||!lebt(o)||MT[o.t].boss||MT[o.t].ro==='heil'||dist(o,m)>T.range+10)continue;o.hp=Math.min(o.maxhp,o.hp+o.maxhp*.2);o.bf=330;n++;ev({k:'heal',x:o.x,y:o.y-MT[o.t].h*.5,c:'#5dff86'});if(n<6)ev({k:'streak',a:[m.x,m.y-44],b:[o.x,o.y-MT[o.t].h*.6],c:'#5dff86'})}
   if(n){ev({k:'ring',x:m.x,y:m.y,r:T.range,c:'#5dff86'});ev({k:'sfx',s:'mheal'})}return true}
  if(T.ro==='jagd'&&tgt){const dx=tgt.x-m.x,dy=tgt.y-m.y,L=Math.hypot(dx,dy)||1,v=5.1;m.f=dx>0?1:-1;m.spr={x:dx/L*v,y:dy/L*v,t:Math.round(clamp(L/v+5,9,20)),z:tgt};ev({k:'sfx',s:'swing'});ev({k:'dust',x:m.x,y:m.y,d:m.f});return true}
  return false}
 function sprung(m,T){const s=m.spr,z=s.z;m.x+=s.x;m.y+=s.y;if(!s.h&&z&&dist(m,z)<T.r+11){s.h=1;if(z.isTw)z.hp-=T.dmg*kraft(m);else if(!z.down&&!z.gone)hurtP(z,T.dmg*kraft(m),m)}
  if(--s.t<=0){m.spr=null;m.act='walk';m.at=0;m.cd=Math.round(T.cd*1.1)}else{m.act='atk';m.at=Math.min(m.at,7)}}
 // Steht ein Schildtraeger zwischen Angreifer und Schuetzling, faengt er die Haelfte ab
 function deckung(p,m){const r=MT[m.t].ro;if(r!=='schuss'&&r!=='heil')return null;for(const g of Wv.M)if(g.wa===m&&lebt(g)&&!(g.frz>0)&&dist(g,m)<42&&(p.x-m.x)*(g.x-m.x)+(p.y-m.y)*(g.y-m.y)>0)return g;return null}

 // ---------------------------------------------------------- ZEICHNEN (auch beim Gast: haengt nur an Typ und Kennung)
 function unten(m,T){if(m.act==='die')return;const c=ROLC[T.ro];ctx.save();
  if(c){ctx.globalAlpha=T.ro==='heil'?.6+.3*Math.sin(tick*.15):.6;ctx.strokeStyle=c;ctx.lineWidth=T.ro==='heil'?2:1.3;ctx.beginPath();ctx.ellipse(m.x,m.y+1,T.r+5,(T.r+5)*.42,0,0,7);ctx.stroke();if(T.ro==='heil'){ctx.globalAlpha=.16;ell(ctx,m.x,m.y+1,T.r+14,(T.r+14)*.42,c)}}
  if(m.bf>0){ctx.globalAlpha=.3+.15*Math.sin(tick*.2+m.x);ell(ctx,m.x,m.y+1,T.r+7,(T.r+7)*.42,'#5dff86')}ctx.restore()}
 function zeichen(m,T){if(m.act==='die')return;const c=ROLC[T.ro],x=m.x,y=m.y-T.h*(m.el?1.2:1)-(m.el?24:15);
  if(m.bf>0)for(let i=0;i<2;i++){const u=(tick*.03+i*.5)%1,X=x+T.r+5,Y=m.y-6-u*T.h*.7;ctx.save();ctx.globalAlpha=1-u;poly(ctx,[{x:X-3,y:Y+3},{x:X,y:Y-1},{x:X+3,y:Y+3}],'#5dff86');ctx.restore()}
  if(!c)return;const k=T.ro==='heil'?1.25+.12*Math.sin(tick*.15):1;ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(ctx,0,0,6,'#06121c');circ(ctx,0,0,5,shade(c,-.62));
  if(T.ro==='schild'){poly(ctx,[{x:-3.4,y:-3.4},{x:3.4,y:-3.4},{x:3.2,y:.6},{x:0,y:4},{x:-3.2,y:.6}],c);ctx.fillStyle='#fff';ctx.fillRect(-.5,-2.6,1,4.6)}
  else if(T.ro==='heil'){ctx.fillStyle=c;ctx.fillRect(-1.2,-3.6,2.4,7.2);ctx.fillRect(-3.6,-1.2,7.2,2.4)}
  else if(T.ro==='schuss'){Lp(ctx,{x:-3.4,y:3.2},{x:2,y:-2},1.5,c);poly(ctx,[{x:3.8,y:-3.8},{x:-.4,y:-3},{x:3,y:.4}],c)}
  else if(T.ro==='jagd')for(const d of[-2.6,.6])poly(ctx,[{x:d*m.f,y:-3.2},{x:(d+2.8)*m.f,y:0},{x:d*m.f,y:3.2}],c);
  else{circ(ctx,-.4,.8,2.9,c);Lp(ctx,{x:1.2,y:-1.4},{x:3,y:-3.6},1.2,'#ffe08a')}ctx.restore()}
 return{plan,lauf,schlag,sprung,deckung,unten,zeichen,kraft,tempo}})();

// ---------------------------------------------------------- SCHWIERIGKEIT: wie Gegner mit der Welle wachsen
// Stuetzpunkte [Welle,Wert], dazwischen geradlinig, nach dem letzten geht die Linie weiter. Grundwachstum mal Kurve
const STARK=(()=>{const K={hp:[[1,1],[5,1],[8,1.8],[12,2.5],[20,3.9],[30,5.9]],dm:[[1,1],[5,1],[8,1.3],[20,1.7],[30,2.1]],menge:[[1,8.5],[5,22],[10,42],[20,72],[30,90]],bhp:[[5,.7],[10,.52],[15,.8],[20,1],[30,1.35]],bdm:[[5,.75],[10,.56],[15,.8],[20,1],[30,1.15]]};
 const an=(P,n)=>{let i=0;while(i<P.length-2&&n>P[i+1][0])i++;const[a,x]=P[i],[b,y]=P[i+1];return x+(y-x)*(n-a)/(b-a)},hp=n=>1+(n-1)*.2,dm=n=>1+(n-1)*.09;
 return{K,beiBoss:n=>n<=10?.35:.5,hp:n=>hp(n)*an(K.hp,n),dm:n=>dm(n)*an(K.dm,n),menge:n=>an(K.menge,n),bhp:n=>hp(n)*an(K.bhp,n),bdm:n=>dm(n)*an(K.bdm,n),sp:n=>1+Math.min(.5,(n-1)*.025)}})();

// ---------------------------------------------------------- AUFSTELLUNG: frueh einzelne Gegner, spaeter gemischte Gruppen
// Ein Eintrag in V.q heisst 'typ' oder 'typ:tor:gruppe:elite' (spawnMon zerlegt ihn)
function buildWave(n){const V=Wv,D=DIFF[V.df??1],w=V.world||0,vor=V.df===2?1:0,ri=V.ri,all=Object.values(MT).filter(t=>!t.boss&&(t.w||0)===w&&t.cost&&n>=t.from-vor),pick=f=>{const L=all.filter(f);return L.length?L[Math.random()*L.length|0]:null};
 const von=r=>pick(t=>t.ro===r),nah=()=>pick(t=>!t.ro&&!t.aoe&&t.cost<3),dick=()=>pick(t=>!t.ro&&t.cost>=3.5),einzeln=all.filter(t=>t.ro!=='heil'),G=[];
 let b=STARK.menge(n)*D.cnt*({elite:.8,doppelt:1.9,dunkel:1.3}[ri]||1)*(n%5===0?STARK.beiBoss(n):1);
 const dazu=L=>{L=L.filter(Boolean);for(const t of L)b-=t.cost;if(L.length)G.push(L)};
 const VOR=[[4,()=>[von('jagd'),von('jagd'),von('jagd'),n>=11&&von('jagd')]],[5,()=>[nah(),nah(),von('schuss')]],[5+(w&1?0:1),()=>[von('schild'),von('schuss'),von('schuss')]],[6,()=>[von('heil'),nah(),nah(),n>=12&&nah()]],[7,()=>[von('bombe'),von('bombe'),nah()]],
  [8,()=>[von('heil'),von('schild'),von('schuss'),nah()]],[9,()=>[dick(),von('jagd'),von('jagd')]],[12,()=>[dick(),von('heil'),von('schild')]]].filter(g=>n>=g[0]);
 while(b>0){if(VOR.length&&Math.random()<Math.min(.85,.3+n*.05))dazu(VOR[Math.random()*VOR.length|0][1]());else dazu([einzeln[Math.random()*einzeln.length|0]])}
 const q=G.sort(()=>Math.random()-.5).flatMap((L,i)=>{const g=Math.random()*3|0;return L.map(t=>t.k+':'+g+':'+i+(ri==='elite'?':1':''))});
 if(n%5===0)q.unshift(WORLDS[w].boss[(n/5)%2?0:1]);return q}

// ---------------------------------------------------------- RISIKO: vor manchen Wellen waehlt die Gruppe
const RISKL={elite:{n:'NUR ELITE',c:'#ffd040',d:'Weniger Gegner, aber jeder ist Elite.'},doppelt:{n:'DOPPELTE MENGE',c:'#ff8a30',d:'Fast doppelt so viele Gegner auf einmal.'},
 dunkel:{n:'DUNKELHEIT',c:'#9a7aff',d:'Du siehst nur, was nah bei dir ist.'},mond:{n:'BLUTMOND',c:'#ff4050',d:'Alle Gegner sind schneller und haerter.'}};
const RISK=(()=>{let wahl=0,auf=0;
 const frage=n=>n%5!==0&&n>=3&&(n%5===3||(n>=11&&n%5===1)),bonus=(n,p)=>Math.round((40+n*9)*(p&&p.st?p.st.coin:1)*DIFF[Wv.df??1].coin);
 // nach jeder Welle: gibt es vor der naechsten eine Frage?
 function neu(V){V.rk=null;const n=V.wave+1;if(!frage(n))return;const K=Object.keys(RISKL).filter(k=>k!==V.riL);V.rk={k:K[Math.random()*K.length|0],v:[0,0,0]}}
 const offen=p=>!!(Wv.rk&&!Wv.rk.v[p.slot]);
 function stimme(s,v){const V=Wv;if(!V||V.phase!=='break'||!V.rk||V.rk.v[s]||!V.P[s]||V.P[s].gone||(v!==1&&v!==2))return;V.rk.v[s]=v;ev({k:'sfx',s:v===2?'risiko':'select'})}
 // vor dem Bau der Welle: nur eine echte Mehrheit aller Anwesenden macht es schwerer
 function zaehl(V){V.ri='';if(V.rk){const da=V.P.filter(p=>p&&!p.gone),ja=da.filter(p=>V.rk.v[p.slot]===2).length;if(ja>da.length/2)V.ri=V.riL=V.rk.k;V.rk=null}}
 function lohn(V){if(!V.ri)return false;for(const p of V.P){if(!p||p.gone)continue;const b=bonus(V.wave,p);p.coins+=b;p.earned+=b;ev({k:'num',x:p.x,y:p.y-70,v:'RISIKO +'+b+'$',c:'#ffd040',b:true})}ev({k:'sfx',s:'lvl'});return true}
 const ov=()=>{if(scene!=='waves'||!Wv||Wv.phase!=='break'||!Wv.rk||evoOverlay()||upgOverlay())return false;const p=Wv.P[mySlot()];return!!(p&&!p.gone&&!Wv.rk.v[p.slot]&&Wv.lkR!==Wv.wave)};
 const X=i=>58+i*190,Y=66,B=174,HO=128;
 function step(){if(!ov()){auf=0;wahl=0;return false}if(++auf<14)return true;if(anyP(['KeyA','ArrowLeft','KeyD','ArrowRight'])){wahl=1-wahl;sfx('tick')}let z=-1;['Digit1','Digit2'].forEach((k,i)=>{if(pressed.has(k))z=i});if(anyP(['KeyF','Enter','Space']))z=wahl;
  for(let i=0;i<2;i++)if(inR(X(i),Y,B,HO)){if(mouse.moved)wahl=i;if(mouse.click)z=i}
  if(z>=0){Wv.lkR=Wv.wave;if(NET.role==='guest'){sendHost({t:'rk',v:z+1});sfx('select')}else stimme(mySlot(),z+1)}return true}
 function draw(){const V=Wv,R=RISKL[V.rk.k],n=V.wave+1,me=V.P[mySlot()],N=V.P.filter(p=>p&&!p.gone);ctx.fillStyle='rgba(12,4,14,.8)';ctx.fillRect(-OX,0,CW,H);
  txt('WELLE '+n+': WIE VIEL RISIKO?',W/2,20,16,'#f0d080','center');txt(Math.max(0,Math.ceil((V.bt-V.pt)/60))+'s - ohne Antwort: NORMAL'+(N.length>1?' - Mehrheit zaehlt':''),W/2,44,8,'#c0a8c8','center');
  for(let i=0;i<2;i++){const x=X(i),hv=i===wahl,y=Y-(hv?3:0),c=i?R.c:'#7ab0c0';if(i){ctx.save();ctx.globalAlpha=.25+.15*Math.sin(tick*.12);ctx.fillStyle=c;ctx.fillRect(x-5,y-5,B+10,HO+10);ctx.restore()}
   ctx.fillStyle=hv?'#f0d080':c;ctx.fillRect(x-2,y-2,B+4,HO+4);ctx.fillStyle=i?(hv?'#2c1018':'#1c0a12'):(hv?'#12303e':'#0a1c28');ctx.fillRect(x,y,B,HO);
   const cx=x+B/2;if(i)symbol(V.rk.k,cx,y+22,c);else{circ(ctx,cx,y+22,12,shade(c,-.5));Lp(ctx,{x:cx-5,y:y+22},{x:cx-1,y:y+26},2.4,c);Lp(ctx,{x:cx-1,y:y+26},{x:cx+6,y:y+17},2.4,c)}
   txt(i?R.n:'NORMAL',cx,y+42,8,i?c:'#ffffff','center');wrap(i?R.d:'Eine Welle wie immer.',20).slice(0,3).forEach((l,j)=>txt(l,cx,y+57+j*11,8,'#d8e0e8','center'));
   ctx.fillStyle=i?'rgba(255,208,64,.16)':'rgba(255,255,255,.05)';ctx.fillRect(x+4,y+93,B-8,31);txt(i?'BELOHNUNG':'KEIN BONUS',cx,y+97,8,i?'#ffd040':'#8aa4b0','center');if(i){txt('+'+bonus(n,me)+'$ UND',cx,y+106,8,'#ffffff','center');txt('SELTENES UPGRADE',cx,y+115,8,'#4fa8ff','center')}
   N.filter(p=>V.rk.v[p.slot]===i+1).forEach((p,j)=>{circ(ctx,x+10+j*13,y+10,5,'#000');circ(ctx,x+10+j*13,y+10,4,PCOL[p.slot])})}
  txt('Tippen / 1 2',W/2,210,8,'#a890b0','center')}
 function symbol(k,x,y,c){circ(ctx,x,y,13,shade(c,-.6));if(k==='elite')drawCrown(x,y+6,1.1);else if(k==='doppelt')txt('x2',x+1,y-7,16,c,'center');else if(k==='dunkel'){circ(ctx,x,y,8,c);circ(ctx,x+4,y-3,7,shade(c,-.6))}else{circ(ctx,x,y,8,c);circ(ctx,x-2,y-2,2,shade(c,-.3));circ(ctx,x+3,y+2,1.5,shade(c,-.3))}}
 // Dunkelheit: nur um Helden, Bauten und Geschosse ist Licht, ferne Gegner zeigen gluehende Augen
 let cvD=null;
 function dunkel(){const V=Wv;if(V.ri!=='dunkel'||V.phase==='break'||V.phase==='over')return;if(!cvD){cvD=document.createElement('canvas');cvD.width=330;cvD.height=135}const c=cvD.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,330,135);c.fillStyle='rgba(2,3,12,.88)';c.fillRect(0,0,330,135);c.globalCompositeOperation='destination-out';
  const loch=(x,y,r)=>{x=(x+90)/2;y/=2;r/=2;const g=c.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)},H2=V.P.filter(p=>p&&!p.gone);
  for(const p of H2)loch(p.x,p.y-16,p.down?50:92+Math.sin(tick*.07)*3);for(const t of V.tw)loch(t.x,t.y-16,44);let n=0;for(const p of V.proj)if(n++<14)loch(p.x,p.y-14,26);
  ctx.drawImage(cvD,-90,0,660,270);for(const m of V.M){const T=MT[m.t];if(m.act==='die'||H2.some(p=>dist(p,m)<66))continue;const y=m.y-T.h*.78;for(const s of[-1.6,1.6])circ(ctx,m.x+m.f*1.5+s,y,1.1,ROLC[T.ro]&&T.ro!=='jagd'?ROLC[T.ro]:'#ff4040');if(m.act==='wind'&&tick%6<3)circ(ctx,m.x,m.y-T.h-2,2,'#ff4040')}}
 return{neu,offen,stimme,zaehl,lohn,ov,step,draw,dunkel,frage,symbol}})();
