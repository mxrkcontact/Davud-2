// Fallen Thrones - Spielart BURG GEGEN BURG im 3 gegen 3: Bild, Anzeige, Wartelobby und Anmeldung beim Geruest (SPIEL.neu). Nur Bild, nie Spielregel. Regeln: burg_3g3.js
// 3D: Tor, Thron, Steine, Kessel, Katapult und Kreise malt burg_bild.js (BSBILD, hier mit BURG3 statt BSTURM), die Tuerme kommen aus BAU3D.modell, die Truppen sind die Figuren aus truppen3d.js.
// Oben steht wie bei jeder Spielart die Punktetafel in Teamfarben, hier mit dem Schaden am Thron in Prozent. Darunter: wer stuermt, Leben des Throns und was der zweite Sturm schlagen muss.
// =====================================================================================
const BURG3B=(()=>{
 const B=BURG3,YS=1.25,TAU=6.2832,ROT='#ff6a5a',GOLD='#ffd040',GR='#7dff9a',WEISS='#e8f2f8',{balken,schild,bild,gross}=BSHUD;
 const stuermt=K=>K.an===B.ich(),pro=v=>Math.round(v*100)+'%',sek=t=>Math.max(0,Math.ceil(t/60)),eigen=()=>TCOL[B.ich()]||TCOL[0];
 // ---------------------------------------------------------- TUERME IN 3D: fertige Formen aus bauten3d.js, hier gestellt, gedreht und umgeworfen
 const GRO=1.12,FALL=70;
 function tuerme(X,V){if(typeof BAU3D==='undefined')return;const da=new Set();for(const b of V.bau||[]){const k=b.ty+b.o,id=b.ty+'|'+b.x+'|'+b.y;let o=X.L.get(id);if(o&&o.k!==k){X.g.remove(o.g);o=null}
   if(!o){const g=BAU3D.modell({ty:b.ty,lv:2,o:b.o});if(!g)return;g.traverse(m=>{if(m.isMesh&&!(m.material&&m.material.side===X.T.BackSide))m.castShadow=X.q>0});X.g.add(g);o={k,g,h:b.ty==='spawn'?null:g.children[1]};X.L.set(id,o)}
   da.add(id);const g=o.g,u=b.tot>0?Math.min(1,b.tot/FALL):0,e=u*u,w=b.fl>0?(tick%2?.03:-.03):0;g.visible=u<1;g.position.set(b.x,b.z-e*28,b.y*YS);g.scale.set(GRO,GRO*(1-e*.45),GRO);g.rotation.set(e*.4,o.h?0:Math.PI/2,(b.y<B.MY?-1:1)*e*.9+w);
   if(o.h){const a=b.aim||0,r=b.sh>0?Math.sin(b.sh/8*Math.PI)*1.4:0;o.h.rotation.y=-a;o.h.position.x=-Math.cos(a)*r;o.h.position.z=-Math.sin(a)*r}}
  for(const[id,o]of X.L)if(!da.has(id)){X.g.remove(o.g);X.L.delete(id)}}
 // Wo die Kugel des Moersers einschlaegt: roter Ring, der sich fuellt
 function ziel3(X,V){const q=V.proj.find(p=>p.t==='a_b3gran');X.zi.visible=!!q;if(!q)return;const re=Math.max(0,q.r-q.age),x=q.x+q.vx*re,y=q.y+q.vy*re,u=clamp(q.age/Math.max(1,q.r),.05,1);X.zi.position.set(x,K3D.hAt(x,y)+1.6,y*YS);X.zi.scale.setScalar((q.col||36)/36);X.zf.scale.set(u,1,u)}
 {const n0=KBILD.netze,l0=KBILD.lebe;
  KBILD.netze=function(K,V,g){const r=n0(K,V,g);if(V.am!=='burg'||!V.b3)return r;try{BSBILD.netze(K,r,'burg3');const T=K.T,X=r.b3t={g:new T.Group(),L:new Map(),T,q:K.q},m=(o)=>{const s=new T.MeshBasicMaterial({color:'#ff5040',transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide,fog:false});r.mats.push(s);return s},a=new T.RingGeometry(33,36,36),b=new T.CircleGeometry(33,28);a.rotateX(-Math.PI/2);b.rotateX(-Math.PI/2);X.zi=new T.Group();X.zf=new T.Mesh(b,m(.3));X.zi.add(new T.Mesh(a,m(.85)),X.zf);X.zi.children.forEach(o=>o.renderOrder=3);X.zi.visible=false;X.g.add(X.zi);r.g.add(X.g)}catch(e){console.error('BURG3 netze',e)}return r};
  KBILD.lebe=function(r,V,me){l0(r,V,me);if(!r.b3t)return;try{if(r.burg3)BSBILD.lebe(r.burg3,r,B,B.ich());if(B.an()){tuerme(r.b3t,V);ziel3(r.b3t,V)}}catch(e){console.error('BURG3 lebe',e)}}}
 // ---------------------------------------------------------- GESCHOSSE: Pfeil und Kugel, dazu der Einschlag
 if(typeof FX3!=='undefined'&&FX3.an&&typeof H3N!=='undefined'&&H3N){const{modell,bt,ball,spane,brocken,stern,rn,kn,STEIN}=FX3.W,H=H3N.W;
  const pfeil=modell(()=>{H.GL=.6;H.rohr([[-9,0,0],[8,0,0]],[.8,.8],'#c8a060',5);H.GL=1;H.rohr([[6.5,0,0],[8,0,0],[13.5,0,0]],[.6,2,.05],'#f0f6ff',4);H.GL=0;H.kug(-8,0,0,2.8,2.2,.35,'#ff6050',{n:6,m:3});H.kug(-8,0,0,2.8,.35,2.2,'#ff6050',{n:6,m:3})},24,{rand:.55}),kugel=modell(()=>{H.GL=.9;H.kug(0,0,0,5,5,5,'#3a4050',{n:10,m:7});H.dreh([[-.9,5.15],[.9,5.15]],{c:'#c8902c',n:10,auf:1})},4,{rand:.7});
  FX3.WEG.a_b3pfeil=FX3.WEG.a_b3gran=true;
  FX3.PROJ.a_b3pfeil=(p,f,g,z)=>{const vz=p.vy*YS,v=Math.hypot(p.vx,vz)||1,z0=typeof p.z==='number'?p.z:g,c=p.col||16,u=clamp(p.age/Math.max(1,p.r),0,1);pfeil.zeig(p.x,z0+c+(14-c)*u,z,{a:Math.atan2(vz,p.vx),n:Math.atan2((14-c)/Math.max(1,p.r),v),r:bt()*.2,s:1.15})};
  FX3.PROJ.a_b3gran=(p,f,g,z)=>{const n=Math.max(1,p.r),u=clamp(p.age/n,0,1),re=Math.max(0,n-p.age);if(f.gz===undefined)f.gz=K3D.hAt(p.x+p.vx*re,p.y+p.vy*re);const y=(p.z||0)*(1-u)+f.gz*u+40*(1-u)+4+260*u*(1-u),t=bt();kugel.zeig(p.x,y,z,{a:Math.atan2(p.vy*YS,p.vx),n:-t*.16,s:1.15});if(f.l!==p.age){f.l=p.age;if(p.age%2===0)ball(p.x,y,z,rn(2,3.4),'#8a8890',{vy:.25,l:20})}
   if(re<=1&&!f.e){f.e=1;stern(p.x,f.gz+12,z,30,'#ffb040',9);spane(p.x,f.gz+8,z,13,['#fff2a0','#ffa52a','#ff4a14'],3.8);brocken(p.x,f.gz+3,z,4,STEIN(),1.6)}}}
 // ---------------------------------------------------------- TRUPPEN: Ring und Balken in Teamfarbe, beide Farben vorgebaut (nach dem Tausch traegt die Wache die andere)
 const haken=()=>{if(typeof H3D!=='undefined'&&!H3D._b3){H3D._b3=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr=1){return a0(a,id,x,y,z,w,a&&a.b3?TCOL[a.team]:tc,gr)};
    for(const k of['t_ritter','t_schuetze']){const N=H3D.NEU&&H3D.NEU[k]&&H3D.NEU[k].kn;if(N&&N.vor){const v0=N.vor;N.vor=V=>V.b3?[0,1].map(bes=>N.C({bes})):v0(V)}}}
  if(typeof HUDK!=='undefined'&&!HUDK._b3){HUDK._b3=1;const b0=HUDK.balken;HUDK.balken=function(x,y,w,h,p,c,me){return b0(x,y,w,h,p,p&&p.b3?TCOL[p.team]:c,me)}}};
 // ---------------------------------------------------------- ANSAGEN
 let AN=null;const sag=(s,c,D=130)=>{AN={s,c,t:tick,D}};
 {const x0=execEvent;execEvent=function(e){if(!e||e.k!=='burg3')return x0(e);const K=B.ka();if(!K)return;const an=stuermt(K),a=e.a;
   if(a==='los')sag(an?'STUERMT DIE BURG!':'SCHUETZT DEN THRON!',an?GOLD:eigen());else if(a==='torweg')sag(an?'DAS TOR IST OFFEN - ZUM THRON!':'DAS TOR IST GEFALLEN!',an?GR:ROT);
   else if(a==='steinweg'){const n=B.steine();sag(n?'SCHILDSTEIN ZERSTOERT - NOCH '+n:'DER THRON IST UNGESCHUETZT!',an?GR:ROT)}else if(a==='welle')sag('DER THRON SCHLAEGT ZURUECK!',GOLD)}}
 // ---------------------------------------------------------- TAFEL unter der Punktetafel
 const zielT=K=>{const e=K.erg[0];return!e?'':e.weg?'SCHNELLER ALS '+sek(e.zeit)+' S':e.sch<.005?'1 TREFFER AM THRON':'MEHR ALS '+pro(e.sch)+' SCHADEN'};
 const kurz=K=>{const e=K.erg[0],w=stuermt(K);return e.weg?(w?'IHR HABT ':'SIE HABEN ')+sek(e.zeit)+' S':(w?'IHR BRAUCHT ':'SIE BRAUCHEN ')+(e.sch<.005?'1 TREFFER':pro(e.sch))};
 function tafel(K){const an=stuermt(K),c=an?GOLD:eigen(),t=K.thron,f=Math.max(0,t.hp)/t.maxhp,zi=K.st===1&&K.erg[0];
  HUDK.platte(W/2-66,43,132,zi?28:20,{f:an?'#3a2a0c':'#102c48',r:7,rand:c});txt(an?'IHR STUERMT':'IHR VERTEIDIGT',W/2-60,46,5,an?'#ffe48a':'#a8d8ff','left',null);txt('STURM '+(K.st+1)+'/2',W/2+60,46,5,'#c8d8e0','right',null);
  drawCrown(W/2-54,57.5,.55);balken(W/2-44,53,104,6,f,f<.35?ROT:GOLD);txt(pro(f),W/2+8,53.6,5,'#ffffff','center',HUDK.DUN);if(zi)ANZ.zeile(kurz(K),W/2,63,122,'#ffd8a0','center',5)}
 // Namen und Leben an den Dingen selbst
 function dinge(K){if(K.ph!=='kampf'||!A3D.on)return;const an=stuermt(K),hc=TCOL[K.ab],u=K.st?84:76;
  for(const o of K.ob)if(B.lebt(o))schild(o.x,o.y,o.z+(o.burg==='thron'?86:o.burg==='tor'?66:62),o.name,o.burg==='thron'?GOLD:hc,o.hp/o.maxhp,5,o.burg==='stein'?0:60,u);
  for(const b of Wv.bau)if(B.lebt(b)&&b.hp<b.maxhp)schild(b.x,b.y,b.z+58,b.ty==='arrow'?'TURM':b.ty==='mortar'?'MOERSER':'KASERNE',hc,b.hp/b.maxhp,5,0,u);
  const kreis=(q,s,geht)=>schild(q.x+(an?22:-22),q.y,K3D.hAt(q.x,q.y),q.ruhe>0?s+' '+sek(q.ruhe):s,geht?GR:'#8fa4b0',null,5,0,u);
  if(an)kreis(K.kata,'KATAPULT',!(K.kata.ruhe>0));else{kreis(K.kessel,'PECH GIESSEN',!(K.kessel.ruhe>0));if(B.lebt(K.tor)&&K.tor.hp<K.tor.maxhp&&K.flick.rest>0)kreis(K.flick,'TOR FLICKEN',true)}}
 // ---------------------------------------------------------- ERKLAERUNG vor dem ersten Sturm
 const P={w:308,h:186},px=()=>W/2-P.w/2,py=44,KN=()=>[W/2-44,py+P.h-27,88,21],lang=K=>!!K&&!K.st&&K.ph==='zeig',ja=()=>true;
 function erklaerung(K){const u=ease(clamp((K.t0-K.t)/12,0,1)),an=stuermt(K),x=px(),y=py;if(u<=0)return;ctx.save();ctx.globalAlpha*=u*.55;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=u;ST.tafel(x,y,P.w,P.h,{c:an?GOLD:eigen(),bg:'rgba(6,18,30,.95)'});
  ST.gross(an?'STUERMT IHRE BURG':'SCHUETZT EURE BURG',W/2,y+8,13,an?GOLD:'#a8d8ff');bild(x+10,y+29,P.w-20,62,an,ja);
  [an?'BRECHT DAS TOR AUF UND ZERSTOERT DEN THRON':'HALTET DAS TOR UND DEN THRON',(an?'DANACH STUERMEN SIE EURE BURG':'DANACH STUERMT IHR IHRE BURG')+' - SCHNELLER GEWINNT',an?'STELL DICH IN DEN KREIS: DAS KATAPULT SCHIESST':'STELL DICH IN DIE KREISE: PECH UND TOR FLICKEN'].forEach((s,i)=>{const Y=y+99+i*18;circ(ctx,x+18,Y+4,6.4,HUDK.DUN);circ(ctx,x+18,Y+4,5.4,an?'#a87820':'#2a6aa8');txt(String(i+1),x+18.3,Y+.8,6,'#ffffff','center',null);ANZ.zeile(s,x+30,Y,P.w-40,WEISS,'left',7)});
  {const n=B.menschen().length,o=B.offen(K),da=n-(o<0?n:o),ich=K.los&&K.los[mySlot()];ST.knopf(...KN(),n>1&&da?(ich?'WARTE ':'LOS  ')+da+'/'+n+'  '+sek(K.t):'LOS  '+sek(K.t),{art:ich&&n>1?'aus':'gruen',g:n>1&&da?7:8})}ctx.restore()}
 function mitte(K){const an=stuermt(K);if(K.ph==='zeig'){if(lang(K))return erklaerung(K);const zi=zielT(K);gross(an?'JETZT STUERMT IHR!':'JETZT VERTEIDIGT IHR!',an?GOLD:eigen(),(an?'EUER ZIEL: ':'GEGNER BRAUCHT: ')+zi,K.t0-K.t,K.t0,an?'KREIS AM KATAPULT: STEIN WERFEN':'KREISE AM TOR: PECH GIESSEN UND TOR FLICKEN')}
  else if(K.ph==='ende'){const e=K.erg[K.st];if(e)gross(e.weg?'THRON ZERSTOERT!':'DER THRON HAELT!',e.weg===an?GR:ROT,e.weg?'NACH '+sek(e.zeit)+' SEKUNDEN':pro(e.sch)+' SCHADEN AM THRON',B.WERTE.ENDE-K.t,B.WERTE.ENDE)}}
 const imKnopf=q=>{if(!lang(B.ka())||scene!=='arena')return false;const[x,y,w,h]=KN();return q.x>=x-4&&q.x<=x+w+4&&q.y>=y-4&&q.y<=y+h+4};
 function hud(V){const K=B.ka();if(!K||!K.ob)return;try{dinge(K);ANZ.oben(()=>tafel(K));if(AN){const d=tick-AN.t;if(d>AN.D||d<0)AN=null;else if(K.ph==='kampf')HUDA.banner(AN.s,AN.c,K.st?84:76,d,AN.D,8)}mitte(K)}catch(e){console.error('BURG3 Anzeige',e)}}
 {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&imKnopf(q)}}
 {const s0=stepArena;stepArena=function(){if(scene==='arena'&&lang(B.ka())&&(mouse.click&&imKnopf(mouse)||pressed.has('Enter')||pressed.has('Space'))){mouse.click=false;pressed.delete('Enter');pressed.delete('Space');B.weiter();sfx('select')}return s0()}}
 // K.o.: der Balken laeuft ueber die Wartezeit dieser Spielart, darunter steht, wo es weitergeht
 {const k0=HUDKO.ko;HUDKO.ko=function(o){const K=B.ka(),me=K&&Wv.P[mySlot()];if(me&&me.down){const an=me.team===K.an;o=Object.assign({},o,{unten:an?'GLEICH ZURUECK VOR DEM TOR':'GLEICH ZURUECK AM THRON',sek:Math.max(1,sek(me.rsp)),q:clamp(me.rsp/(an?B.WERTE.WIEDER_AN:B.WERTE.WIEDER_AB),0,1)})}return k0(o)}}
 {const s0=startArena;startArena=function(c){AN=null;const r=s0(c);if(Wv&&Wv.b3)haken();return r}}
 const punkte=V=>{const K=V.b3;return K&&K.ob?K.ob.filter(B.lebt).map(o=>[o.x,o.y,o.burg==='thron'?GOLD:TCOL[K.ab]]):[]};
 SPIEL.neu('burg',{takt:B.takt,immer:B.immer,sieg:B.sieg,nachKo:B.nachKo,snap:B.snap,lies:B.lies,bot:BURG3BOT.bot,ziel:BURG3BOT.ziel,hand:BURG3BOT.hand,hud,punkte,hat:()=>false,schluss:()=>{const V=Wv,e=V.b3&&V.b3.erg.find(q=>q.s===V.win);return e&&e.weg?'BURG GESTUERMT!':'DIE BURG HAELT!'}});
 TIPPS.burg=['Zerstoert zuerst die Schildsteine, sonst haelt der Thron viel mehr aus.','Im Kreis am Katapult fliegt ein Stein gegen das Tor.','Verteidiger: Pech trifft alle, die vor dem Tor stehen.','Wer den Thron schneller zerstoert, gewinnt.'];
 // ---------------------------------------------------------- WARTELOBBY: nur 3D (wie arena_armee_lobby.js). Eine Spielart, die es nicht mehr gibt, wird zu ihrem Ersatz
 const dran=()=>!!sel&&sel.gm==='arena'&&!sel.srv&&!!AMODES[sel.am]&&AMODES[sel.am].k==='burg';
 {const c0=arCfg;arCfg=function(){if(sel&&AMODES[sel.am])sel.am=SPIELART.gueltig(sel.am);const c=c0();if(!dran())return c;c.v3=true;if(c.mp==null)c.mp=sel.world;return c}}
 {const s0=stepSelect;stepSelect=function(){if(sel&&sel.gm==='arena'&&!sel.srv&&arCan()&&AMODES[sel.am]){const g=SPIELART.gueltig(sel.am);if(g!==sel.am){sel.am=g;broadcastLobby()}
   if(dran()&&!sel.v3&&!SPIELART.an()){if(K3D.webgl()){sel.v3=true;say('BURG GEGEN BURG gibt es nur in 3D')}else{sel.am=0;say('BURG GEGEN BURG geht nur in 3D')}broadcastLobby()}}return s0()}}
 return{KN,imKnopf,lang}})();
