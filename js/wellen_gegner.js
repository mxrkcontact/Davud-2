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
 function plan(){const V=Wv,D=V.df??1,L=V.M.filter(m=>lebt(m)&&!MT[m.t].boss),max=Math.max(1,(V.wave<4?1:2)+(V.wave>=13?1:0)+(D===2?1:0)-(D===0?1:0)),pause=D===0?44:D===2?20:30;   // weniger Gegner, dafuer einer nach dem anderen
  for(const m of L){m.zi=monTarget(m);if(m.bf>0)m.bf--;if(m.mk>0&&--m.mk===0)m.cd=Math.max(m.cd,20)}
  for(const p of V.P){if(!p||p.down||p.gone)continue;const C=L.filter(m=>{const r=MT[m.t].ro;return m.zi===p&&r!=='schuss'&&r!=='heil'&&r!=='bombe'});let n=0,best=null,bs=1e9;
   for(const m of C){if(m.mk>0||m.act==='wind'||m.act==='zwei'||m.spr){n++;continue}if(m.cd>10||m.frz>0||m.act==='hit'||m.act==='auf')continue;m.wz=(m.wz||0)+1;const s=dist(m,p)-m.wz*.4;if(s<bs){bs=s;best=m}}
   if(best&&n<max&&V.frame-(p.agT||0)>=pause){best.mk=130;best.wz=0;p.agT=V.frame}
   const J=C.filter(m=>MT[m.t].ro==='jagd').sort((a,b)=>a.id-b.id);J.forEach((m,i)=>m.wi=V.frame*.014+i*Math.PI*2/J.length)}
  const S=L.filter(m=>MT[m.t].ro==='schild'),Z=L.filter(m=>MT[m.t].ro==='schuss'||MT[m.t].ro==='heil'),n=new Map();
  for(const m of S){let b=null,bd=260;for(const z of Z){const d=dist(m,z)+(n.get(z)||0)*140-(MT[z.t].ro==='heil'?30:0)-(m.wa===z?50:0);if(d<bd){bd=d;b=z}}m.wa=b;if(b)n.set(b,(n.get(b)||0)+1)}}
 // Kein Knaeuel: wer frei laeuft, rueckt sanft von den anderen ab (die harte Grenze macht updMons)
 const LUFT=26;
 function abstand(){const L=Wv.M.filter(m=>lebt(m)&&!MT[m.t].boss&&!(m.frz>0)&&!m.spr);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],w=MT[a.t].r+MT[b.t].r+LUFT,dx=b.x-a.x||.1,dy=(b.y-a.y)*1.5,d=Math.hypot(dx,dy)||.1;if(d>=w)continue;const k=(w-d)/w*1.15,ux=dx/d*k,uy=dy/d*k*.7,fa=a.act==='walk',fb=b.act==='walk';if(fa){a.x-=ux;a.y-=uy}if(fb){b.x+=ux;b.y+=uy}}}
 // Bewegung und Entschluss, wenn der Gegner gerade frei ist
 function lauf(m,T,tgt){const V=Wv,d=dist(m,tgt),sp=tempo(m,T),ro=T.ro;m.f=tgt.x>m.x?1:-1;if(ZWEIT.start(m,T,tgt,d))return;
  if(ro==='heil'){const p=nah(m),pd=p?dist(m,p):999,F=V.M.filter(o=>o!==m&&lebt(o)&&!MT[o.t].boss&&MT[o.t].ro!=='heil');
   if(m.cd<=0&&F.some(o=>dist(o,m)<T.range)){m.act='wind';m.at=0;return}
   if(pd<85){flieh(m,p,sp*1.15);return}
   if(F.length&&p){const cx=F.reduce((s,o)=>s+o.x,0)/F.length,cy=F.reduce((s,o)=>s+o.y,0)/F.length,dx=cx-p.x,dy=cy-p.y,L=Math.hypot(dx,dy)||1;geh(m,clamp(cx+dx/L*38,ARENA.x0+14,ARENA.x1-14),clamp(cy+dy/L*30,ARENA.y0+6,ARENA.y1-6),sp)}
   else if(p&&pd<130)flieh(m,p,sp);return}
  if(ro==='schuss'){if(d<T.range*.66)flieh(m,tgt,sp*1.2);else if(d>T.range*.95)geh(m,tgt.x,tgt.y,sp);else{const s=m.id%2?1:-1,dx=(tgt.x-m.x)/d,dy=(tgt.y-m.y)*1.25/d;m.x-=dy*s*sp*.35;m.y+=dx*s*sp*.3}
   if(d<=T.range+6&&m.cd<=0&&V.frame-(V.schT||0)>=34){V.schT=V.frame;m.act='wind';m.at=0}return}
  if(ro==='bombe'){geh(m,tgt.x,tgt.y,sp);if(d<=T.range+6&&m.cd<=0&&V.frame-(V.boT||0)>=40){V.boT=V.frame;m.act='wind';m.at=0}return}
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
 function unten(m,T){if(m.act==='die')return;const c=FARB.merkmal(m)==='rolle'?ROLC[T.ro]:null,g=BLICK.g(m);ctx.save();
  if(c){ctx.globalAlpha=T.ro==='heil'?.6+.3*Math.sin(tick*.15):.2+.4*g;ctx.strokeStyle=c;ctx.lineWidth=T.ro==='heil'?2:1.3;ctx.beginPath();ctx.ellipse(m.x,m.y+1,T.r+5,(T.r+5)*.42,0,0,7);ctx.stroke();if(T.ro==='heil'){ctx.globalAlpha=.16;ell(ctx,m.x,m.y+1,T.r+14,(T.r+14)*.42,c)}}
  if(m.bf>0){ctx.globalAlpha=.3+.15*Math.sin(tick*.2+m.x);ell(ctx,m.x,m.y+1,T.r+7,(T.r+7)*.42,'#5dff86')}ctx.restore()}
 function zeichen(m,T){if(m.act==='die')return;const c=ROLC[T.ro],x=m.x,y=m.y-T.h*(m.el?1.2:1)-(m.el?24:15);
  const g=BLICK.g(m);if(!c||g<.2||FARB.merkmal(m)!=='rolle'||m.act==='wind')return;const k=T.ro==='heil'?1.25+.12*Math.sin(tick*.15):g;ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(ctx,0,0,6,'#06121c');circ(ctx,0,0,5,shade(c,-.62));
  if(T.ro==='schild'){poly(ctx,[{x:-3.4,y:-3.4},{x:3.4,y:-3.4},{x:3.2,y:.6},{x:0,y:4},{x:-3.2,y:.6}],c);ctx.fillStyle='#fff';ctx.fillRect(-.5,-2.6,1,4.6)}
  else if(T.ro==='heil'){ctx.fillStyle=c;ctx.fillRect(-1.2,-3.6,2.4,7.2);ctx.fillRect(-3.6,-1.2,7.2,2.4)}
  else if(T.ro==='schuss'){Lp(ctx,{x:-3.4,y:3.2},{x:2,y:-2},1.5,c);poly(ctx,[{x:3.8,y:-3.8},{x:-.4,y:-3},{x:3,y:.4}],c)}
  else if(T.ro==='jagd')for(const d of[-2.6,.6])poly(ctx,[{x:d*m.f,y:-3.2},{x:(d+2.8)*m.f,y:0},{x:d*m.f,y:3.2}],c);
  else{circ(ctx,-.4,.8,2.9,c);Lp(ctx,{x:1.2,y:-1.4},{x:3,y:-3.6},1.2,'#ffe08a')}ctx.restore()}
 return{plan,abstand,lauf,schlag,sprung,deckung,unten,zeichen,hatZeichen:T=>!!ROLC[T.ro],kraft,tempo}})();

// ---------------------------------------------------------- SCHWIERIGKEIT: wie Gegner mit der Welle wachsen
// dm ab Welle 15 etwa 5% niedriger als frueher: dafuer gibt es den zweiten Angriff und die Raumgefahren
// Stuetzpunkte [Welle,Wert], dazwischen geradlinig, nach dem letzten geht die Linie weiter. Grundwachstum mal Kurve
const STARK=(()=>{const K={hp:[[1,1.25],[5,1.6],[8,3],[12,4.4],[20,6.8],[30,10.5]],dm:[[1,1.1],[5,1.25],[8,1.8],[11,2.25],[15,3.1],[17,3.8],[20,4.5],[30,5.8]],menge:[[1,6.5],[5,14],[10,22],[20,32],[30,40]],bhp:[[5,.7],[10,.5],[15,1.5],[20,2.6],[30,2.8]],bdm:[[5,.75],[10,.5],[15,1.7],[20,3],[30,3.1]]};
 const an=(P,n)=>{let i=0;while(i<P.length-2&&n>P[i+1][0])i++;const[a,x]=P[i],[b,y]=P[i+1];return x+(y-x)*(n-a)/(b-a)},hp=n=>1+(n-1)*.2,dm=n=>1+(n-1)*.09;
 // Nach Teamgroesse (allein ist alles 1): tl Leben je Gegner, tb Leben der Bosse, tm Menge, td Schaden. Es zaehlt, wer noch dabei ist
 const T={tl:[1,1.7,2.5],tb:[1,2.1,3.2],tm:[1,1.45,1.85],td:[1,1.25,1.56]},team=()=>Wv?clamp(Wv.P.filter(p=>p&&!p.gone).length,1,3):1,je=(k,n=99)=>{const v=T[k][team()-1];return k==='td'?1+(v-1)*clamp((n-3)/13,0,1):v};   // mehr Schaden erst nach und nach, voll ab Welle 16
 // Nie mehr als MAX Gegner zugleich, egal wie viele Spieler; der Rest wartet in V.q und rueckt nach. ruf: ein Boss holt Helfer, solange nicht genug warten
 // lohn: weniger Gegner, also gibt jeder so viel Gold und Erfahrung mehr, wie frueher mehr kamen
 const MAX=8,ALT=[[1,8.5],[5,22],[10,42],[20,64],[30,84]],lohn=n=>an(ALT,n)/an(K.menge,n),ruf=L=>{const q=Wv.q;for(const t of L)if(q.length<3||!q.some(e=>e===t)&&q.length<5)q.push(t)};
 return{K,T,MAX,lohn,ruf,team,je,beiBoss:n=>n<=10?.35:.5,hp:n=>hp(n)*an(K.hp,n),dm:n=>dm(n)*an(K.dm,n),menge:n=>an(K.menge,n),bhp:n=>hp(n)*an(K.bhp,n),bdm:n=>dm(n)*an(K.bdm,n),sp:n=>1+Math.min(.5,(n-1)*.025)}})();

// ---------------------------------------------------------- AUFSTELLUNG: frueh einzelne Gegner, spaeter gemischte Gruppen
// Ein Eintrag in V.q heisst 'typ' oder 'typ:tor:gruppe:elite' (spawnMon zerlegt ihn)
function buildWave(n){const V=Wv,D=DIFF[V.df??1],w=V.world||0,vor=V.df===2?1:0,ri=V.ri,all=Object.values(MT).filter(t=>!t.boss&&(t.w||0)===w&&t.cost&&n>=t.from-vor),pick=f=>{const L=all.filter(f);return L.length?L[Math.random()*L.length|0]:null};
 const von=r=>pick(t=>t.ro===r),nah=()=>pick(t=>!t.ro&&!t.aoe&&t.cost<3),dick=()=>pick(t=>!t.ro&&t.cost>=3.5),einzeln=all.filter(t=>t.ro!=='heil'),G=[];
 let b=STARK.menge(n)*STARK.je('tm')*D.cnt*({elite:.8,doppelt:1.9,dunkel:1.3}[ri]||1)*(n%5===0?STARK.beiBoss(n):1);
 const dazu=L=>{L=L.filter(Boolean);for(const t of L)b-=t.cost;if(L.length)G.push(L)};
 const VOR=[[4,()=>[von('jagd'),von('jagd'),von('jagd'),n>=11&&von('jagd')]],[5,()=>[nah(),nah(),von('schuss')]],[5+(w&1?0:1),()=>[von('schild'),von('schuss'),von('schuss')]],[6,()=>[von('heil'),nah(),nah(),n>=12&&nah()]],[7,()=>[von('bombe'),von('bombe'),nah()]],
  [8,()=>[von('heil'),von('schild'),von('schuss'),nah()]],[9,()=>[dick(),von('jagd'),von('jagd')]],[12,()=>[dick(),von('heil'),von('schild')]]].filter(g=>n>=g[0]);
 while(b>0){if(VOR.length&&Math.random()<Math.min(.85,.3+n*.05))dazu(VOR[Math.random()*VOR.length|0][1]());else dazu([einzeln[Math.random()*einzeln.length|0]])}
 const q=G.sort(()=>Math.random()-.5).flatMap((L,i)=>{const g=Math.random()*3|0;return L.map(t=>t.k+':'+g+':'+i+(ri==='elite'?':1':''))});
 if(n%5===0)q.unshift(REISE.boss(w,n));return q}

// ---------------------------------------------------------- RISIKO: vor manchen Wellen waehlt die Gruppe
const RISKL={elite:{n:'NUR ELITE',c:'#ffd040',d:'Weniger Gegner, aber jeder ist Elite.'},doppelt:{n:'DOPPELTE MENGE',c:'#ff8a30',d:'Fast doppelt so viele Gegner.'},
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
 const ov=()=>{if(scene!=='waves'||!Wv||Wv.phase!=='break'||!Wv.rk||REISE.zu(Wv)||evoOverlay()||upgOverlay())return false;const p=Wv.P[mySlot()];return!!(p&&!p.gone&&!Wv.rk.v[p.slot]&&Wv.lkR!==Wv.wave)};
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

// ---------------------------------------------------------- EIGENSCHAFTEN: ab Raum 3 (Welle 11) haben einige Gegner eine Besonderheit
// m.ei: 1 teilt sich, 2 brennt, 3 kehrt einmal zurueck, 4 Schutzhuelle, 5 rast bei halbem Leben, 6 kleines Teilstueck (ohne Zeichen)
// m.ez: bei 3 -> 2 wartet, 1 war schon weg; bei 4 -> Schichten der Huelle; bei 5 -> 1 rast. Beides steht im Schnappschuss ganz hinten
const EIG=(()=>{
 const E=[0,{n:'TEILT SICH',d:'Beim Tod werden zwei Kleine daraus.',c:'#c8ff4a',rgb:'200,255,74',ab:11},{n:'BRENNT',d:'Laesst Feuer am Boden zurueck.',c:'#ff8a20',rgb:'255,130,30',ab:12},{n:'KEHRT ZURUECK',d:'Steht nach dem Tod einmal wieder auf.',c:'#b48aff',rgb:'180,130,255',ab:13},
  {n:'SCHUTZHUELLE',d:'Die ersten 5 Treffer prallen fast ab.',c:'#ff9ae0',rgb:'255,150,224',ab:16},{n:'JAEHZORN',d:'Unter halbem Leben wird er rasend.',c:'#ff3048',rgb:'255,40,70',ab:17}];
 const WART=70,lebt=m=>m.act!=='die',AN=()=>Wv&&!Wv.arena;
 const passt=(i,T)=>T.ro==='bombe'?i===3:T.ro==='heil'?i===4||i===3:T.ro==='schuss'?i!==2:true;
 function gib(m){const V=Wv,n=V.wave,T=MT[m.t];if(n<11||T.boss||m.el||m.ei)return;if(V.M.filter(o=>o.ei&&o.ei<6&&(lebt(o)||o.wk>0)).length>=3+(n>=14)+(n>=18)+(n>=24))return;
  const L=[1,2,3,4,5].filter(i=>n>=E[i].ab&&passt(i,T)),S=V.eiN||(V.eiN={}),neu=L.filter(i=>!S[i]);if(!L.length||Math.random()>(neu.length?.5:(n<16?.16:.22))*(n%5===0?.5:1))return;const i=neu.length?neu[0]:L[Math.random()*L.length|0];
  m.ei=i;m.ez=i===4?5:0;m.eT=20+Math.random()*30|0;if(!S[i]){S[i]=1;ev({k:'eigneu',i})}}
 function teile(m){const V=Wv;const frei=STARK.MAX-V.M.filter(o=>lebt(o)||o.wk>0).length;if(frei<1)return;for(const s of frei>1?[-1,1]:[1]){const hp=m.maxhp*.3;V.M.push(Object.assign({},m,{id:++V.mid,x:clamp(m.x+s*11,ARENA.x0,ARENA.x1),y:clamp(m.y+s*4,ARENA.y0,ARENA.y1),hp,maxhp:hp,act:'walk',at:0,cd:30+Math.random()*25|0,vx:s*2,vy:0,frz:0,stp:0,ps:null,spr:null,mk:0,wz:0,wa:null,bf:0,hk:.4,dm:m.dm*.6,sp:m.sp*1.15,ei:6,ez:0,nt:V.frame+14}))}
  ev({k:'puff',x:m.x,y:m.y-12,c:E[1].c,n:20});ev({k:'ring',x:m.x,y:m.y,r:26,c:E[1].c})}
 // jedes Bild vor der Bewegung (nur Host)
 function tick1(){const V=Wv;for(const m of V.M){if(!m.ei)continue;const T=MT[m.t];
   if(m.wk>0){if(--m.wk===0){m.act='walk';m.at=0;m.hp=m.maxhp*=.5;m.ez=1;m.ps=null;m.frz=0;m.stp=0;m.spr=null;m.mk=0;m.cd=30;m.nt=V.frame+10;ev({k:'ring',x:m.x,y:m.y,r:34,c:E[3].c});ev({k:'puff',x:m.x,y:m.y-14,c:E[3].c,n:24});ev({k:'sfx',s:'summon'})}continue}
   if(!lebt(m))continue;
   if(m.ei===2&&m.frz<=0&&--m.eT<=0){m.eT=46;if(V.proj.filter(p=>p.t==='gf_feuer').length<16)V.proj.push({t:'gf_feuer',x:m.x,y:m.y,vx:0,vy:0,age:0,o:-1,r:15,dmg:T.dmg*m.dm*.4})}
   if(m.ei===5&&!m.ez&&m.hp<m.maxhp*.5){m.ez=1;m.sp*=1.4;m.dm*=1.25;ev({k:'num',x:m.x,y:m.y-T.h-10,v:'RASEND!',c:E[5].c,b:true});ev({k:'ring',x:m.x,y:m.y,r:30,c:E[5].c})}}}
 const AUS=150,WARN=26;
 function feuer(){for(const p of Wv.proj)if(p.t==='gf_feuer'){if(p.age>=WARN&&p.age<AUS-15&&p.age%16===0)for(const q of Wv.P)if(q&&!q.down&&!q.gone&&!(q.dash>0)&&dist(p,q)<p.r){GEFAHR=p.t;hurtP(q,p.dmg,null);GEFAHR=''}if(p.age>AUS)p.dead=true}Wv.proj=Wv.proj.filter(p=>!p.dead)}
 {const s0=spawnMon;spawnMon=function(e){s0(e);if(AN())gib(Wv.M[Wv.M.length-1])};
  const h0=hitMon;hitMon=function(p,m,base,o){if(!AN()||!m.ei)return h0(p,m,base,o);if(m.nt>Wv.frame)return 0;
   if(m.ei===4&&m.ez>0){base*=.22;if(!(o&&o.chain)&&!(m.hT>Wv.frame)){m.hT=Wv.frame+6;if(--m.ez===0){m.frz=Math.max(m.frz,24);ev({k:'num',x:m.x,y:m.y-MT[m.t].h-12,v:'HUELLE BRICHT',c:E[4].c});ev({k:'ring',x:m.x,y:m.y,r:28,c:E[4].c});ev({k:'puff',x:m.x,y:m.y-16,c:E[4].c,n:18});ev({k:'sfx',s:'block'})}else ev({k:'spark',x:m.x,y:m.y-18,c:E[4].c})}}return h0(p,m,base,o)};
  const k0=killMon;killMon=function(p,m){if(!AN()||!m.ei)return k0(p,m);
   if(m.ei===3&&!m.ez){m.act='die';m.at=0;m.ez=2;m.wk=WART;m.hp=0;m.ps=null;ev({k:'puff',x:m.x,y:m.y-8,c:E[3].c,n:12});return}   // erster Tod: kein Lohn, er kommt wieder
   const r=k0(p,m);if(m.ei===1&&m.act==='die')teile(m);return r};
  const u0=updMons;updMons=function(){if(AN())tick1();u0()};const w0=updWProj;updWProj=function(){w0();if(AN())feuer()}}

 // ------- Bild: farbiger Schein, drehender Ring und ein Raute-Zeichen (Rollen haben runde Zeichen)
 const flamme=(x,y,h,s)=>{const w=Math.sin(tick*.35+s)*1.6;poly(ctx,[{x:x-3,y},{x:x+w,y:y-h},{x:x+3,y}],'#ff6a18');poly(ctx,[{x:x-1.4,y},{x:x+w*.6,y:y-h*.6},{x:x+1.4,y}],'#ffe070')};
 function marke(i,x,y,k=1){const c=E[i].c;ctx.save();ctx.translate(x,y);ctx.scale(k,k);const R=(r,q)=>poly(ctx,[{x:0,y:-r},{x:r,y:0},{x:0,y:r},{x:-r,y:0}],q);R(9,'#06121c');R(7.6,c);R(6,shade(c,-.72));
  if(i===1){circ(ctx,-2,.4,1.9,c);circ(ctx,2,.4,1.9,c)}else if(i===2){poly(ctx,[{x:-2.6,y:3},{x:-1.6,y:-.6},{x:.4,y:-4.4},{x:2.6,y:0},{x:2,y:3}],c);circ(ctx,.2,1.6,1.1,'#fff0a0')}
  else if(i===3){ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,.2,2.7,-.6,4.2);ctx.stroke();poly(ctx,[{x:.4,y:-3.6},{x:4.2,y:-3},{x:2,y:.2}],c)}
  else if(i===4){ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.beginPath();for(let j=0;j<6;j++){const a=j*1.047+.52;j?ctx.lineTo(Math.cos(a)*3.6,Math.sin(a)*3.6):ctx.moveTo(Math.cos(a)*3.6,Math.sin(a)*3.6)}ctx.closePath();ctx.stroke()}
  else{ctx.fillStyle=c;ctx.fillRect(-1,-4,2,4.6);ctx.fillRect(-1,1.8,2,2)}ctx.restore()}
 function hinten(m,T){const e=E[m.ei],ras=m.ei===5&&m.ez;hdGlow(m.x,m.y-T.h*.5,T.h*(ras?.85:.62),e.rgb,ras?.5+.15*Math.sin(tick*.4):.3);ctx.save();ctx.strokeStyle=e.c;ctx.globalAlpha=.35+.5*BLICK.g(m);ctx.lineWidth=1.8;ctx.setLineDash([7,5]);ctx.lineDashOffset=-tick*.4;ctx.beginPath();ctx.ellipse(m.x,m.y+1,T.r+9,(T.r+9)*.42,0,0,7);ctx.stroke();ctx.restore()}
 function vorne(m,T){const e=E[m.ei],h=T.h;if(m.ei===2)for(let i=0;i<3;i++)flamme(m.x+(i-1)*T.r*.8,m.y+2-(i%2)*2,9+Math.sin(tick*.3+i*2)*2,i+m.x*.1);
  if(m.ei===4&&m.ez>0){ctx.save();ctx.translate(m.x,m.y-h*.48);ctx.globalAlpha=.16;ell(ctx,0,0,T.r+9,h*.62,e.c);ctx.globalAlpha=.9;ctx.strokeStyle=e.c;ctx.lineWidth=2;for(let i=0;i<m.ez;i++){const a=tick*.02+i*1.257;ctx.beginPath();ctx.ellipse(0,0,T.r+9,h*.62,0,a,a+1);ctx.stroke()}ctx.restore()}
  if(T.ro||!(m.ei===5&&m.ez&&tick%16<5)){const g=BLICK.g(m);if(g>=.2&&FARB.merkmal(m)==='eig'&&m.act!=='wind')marke(m.ei,m.x,m.y-h-15,g)}}
 {const d0=drawMon;drawMon=function(m){const T=MT[m.t];if(!m.ei||!AN())return d0(m);if(m.ei===6){ctx.save();ctx.translate(m.x,m.y);ctx.scale(.68,.68);ctx.translate(-m.x,-m.y);try{d0(m)}finally{ctx.restore()}return}
   if(m.act==='die')return d0(m);hinten(m,T);d0(m);vorne(m,T)};
  // am Boden: Feuerflecken und die Stelle, an der gleich jemand wieder aufsteht
  const a0=arenaFX;arenaFX=function(){a0();if(scene!=='waves'||!AN())return;for(const p of Wv.proj)if(p.t==='gf_feuer')fleck(p);for(const m of Wv.M)if(m.ei===3&&m.ez===2&&m.act==='die')seele(m)}}
 function fleck(p){const k=p.age-WARN,r=p.r;ctx.save();if(k<0){const q=p.age/WARN;ctx.strokeStyle='rgba(255,90,60,.9)';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.5,0,0,7);ctx.stroke();ell(ctx,p.x,p.y,r*q,r*q*.5,'rgba(255,90,30,.35)')}
  else{ctx.globalAlpha=clamp((AUS-p.age)/20,0,1);ell(ctx,p.x,p.y,r+1,(r+1)*.5,'#2a0c04');ell(ctx,p.x,p.y,r-1,(r-1)*.5,'#b03a0c');ell(ctx,p.x,p.y,r*.55,r*.27,'#ffae3a');for(let i=0;i<4;i++)flamme(p.x+(i-1.5)*r*.45,p.y+(i%2?3:-1),8+Math.sin(tick*.3+i+p.x)*2.5,i*2+p.x)}ctx.restore()}
 function seele(m){const u=clamp(m.at/WART,0,1),r=MT[m.t].r+10,c=E[3];ctx.save();hdGlow(m.x,m.y-10,26+u*16,c.rgb,.3+.4*u);ctx.strokeStyle=c.c;ctx.globalAlpha=.9;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y+1,r,r*.42,0,-1.57,-1.57+6.28*u);ctx.stroke();for(let i=0;i<6;i++){const a=i*1.047+tick*.06,q=(1-u)*26+4;circ(ctx,m.x+Math.cos(a)*q,m.y-8-u*MT[m.t].h*.4+Math.sin(a)*q*.4,1.7,'#e6d8ff')}ctx.restore();marke(3,m.x,m.y-20-u*MT[m.t].h*.6)}
 // Neue Eigenschaften kuendigt die Pause an (RUHE.neues); zeichne bleibt als Haken fuer andere Dateien
 EREIGNIS.eigneu=()=>{};const zeichne=()=>{};
 return{E,zeichne,marke,neu:()=>0}})();
