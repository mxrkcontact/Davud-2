// Fallen Thrones - SURVIVAL: der KRAKEN als grosser Boss (Welle 5, 20, 35 ... in Atlantis). Spielregel, rechnet nur der Host
// =====================================================================================
// Ersetzt fuer den Kraken nur im SURVIVAL (Wv.srv) auftritt und step aus survival_bosse.js. WILDE ARMEE, WELLEN und der Film behalten ihren Kraken. ?kraken=0 zeigt den alten.
// TENTAKEL (Art ktent) sind eigene Eintraege in Wv.al und damit Ziel fuer alles, was Monster trifft. Felder nur beim Host: kr Nummer des Kraken, bx/by Fuss, leb Schritte bis zum Abtauchen, hp_ gepackter Held.
//  Sie zaehlen nicht als Monster der Welle, geben kein Gold und fallen im selben Schritt wie der Kraken. Ein abgeschlagener Tentakel macht den Kraken schwach (ma matt): kein Angriff, mehr Schaden.
// Angriffe: a1 PEITSCHE, a2 TINTE, a4 TENTAKEL, a5 STRUDEL, a6 GRIFF, a7 FLUTWELLE, in der Wut dazu a8 STERN. Jeder Schlag haengt an seinem Warnzeichen (Werkzeug aus survival_boss2.js).
// Sichtbar fuer Gaeste: act, at, ma, wut, hp, aim und die Zeichen. Der gepackte Held steht beim Tentakel mit ma halt und hat p.fest: mehr braucht das Bild nicht.
const KRAKEN=(()=>{
 if(typeof BOSS2==='undefined'||!BOSS2||typeof MON==='undefined'||!MON.innen||typeof SURV==='undefined')return null;
 try{if(/[?&]kraken=0\b/.test(location.search))return null}catch(e){}
 // ---------------------------------------------------------- ZAHLEN
 const Z={vor:80,ruhe:100,tot:130,bruell:50,auf:170,cd:[70,48],zug:[['a1','a4','a2','a5','a1','a6','a7'],['a8','a4','a7','a1','a6','a5','a2']],
  max:6,anteil:.03,leben:540,matt:150,mattMax:240,sperre:360,mehr:1.5,   // anteil: Leben eines Tentakels am Leben des Kraken (allein). sperre: so lange nach der Schwaeche bringt ein Tentakel ihn nicht wieder zu Fall
  hieb:{l:94,b:11,la:42,cd:[92,66]},griff:{r:27,folgt:40,steht:24,takt:20,dauer:180},strudel:{r:190,kern:64,la:236,zug:.8},flut:{la:100,zwei:140,v:8,l:304,b:17},dm:{a1:.9,a4:.9,hieb:.6,takt:.12,wurf:.5,kern:1.15,flut:.9,turm:.6,stern:.9,tinte:.4}};
 const YS=1.25,TAU=Math.PI*2,R=Math.round,{sin,cos}=Math,B=BOSS2,{kreis,bahn,neu,wucht,los,rund,alle,trifft,inBahn,ma,naechste,ph,wz,eben,platz}=B,{geh,blick,abst}=MON,sag=o=>SURV.ev(o);
 const srv=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&Wv.arena,ist=m=>!!(m&&m.art==='kraken'&&m.boss&&srv()),tent=m=>!!(m&&m.art==='ktent'),lebt=m=>m&&m.hp>0&&m.act!=='die',gast=()=>NET.role==='guest';
 // Nicht aufzaehlbar: die kurze Monsterform im Netz hat nur 31 Plaetze. zu: beim Abtauchen nicht mehr zu treffen
 Object.defineProperty(MON.W,'ktent',{enumerable:false,configurable:true,value:{n:'TENTAKEL',fig:'ktent',hp:130,dm:40,sp:0,r:13,art:'tent',reich:30,ws:42,wr:20,cd:90,gold:0,tot:30,schwer:true,zu:m=>m.ma==='ab'}});
 const team=()=>{let n=0;for(const p of Wv.P)if(p&&!p.gone&&!p.feind)n++;return Math.max(1,Math.min(4,Wv.du?1:n))};
 // Waehrend sein Schritt laeuft, steht in Wv.al nur er selbst (H3.world). Seine Tentakel kennt er dann aus der Liste vom Ende des letzten Schritts
 const ALT={v:null,l:[]};
 const herr=t=>Wv.al.find(a=>a.id===t.kr),al=()=>Wv.al.length===1&&ALT.v===Wv?ALT.l:Wv.al,arme=m=>al().filter(a=>tent(a)&&a.kr===m.id&&lebt(a)),seite=o=>Wv.du&&typeof SDUELL!=='undefined'?SDUELL.halb(o):0,drueben=(m,x,y)=>!!Wv.du&&!Wv.ka&&seite({x,y})!==seite(m);   // GEGENEINANDER: der Kraken bleibt auf seiner Haelfte

 // ERSTE RUNDE in Welle 5: jeder Angriff einzeln und ruhig. Nie zwei Zeichenarten zugleich, laengere Pausen. allein: nur ein Held steht noch, dann nie GRIFF und TENTAKEL auf ihn zugleich
 const ruhig=m=>!m.wut&&!Wv.du&&Wv.srv.welle<=5&&(m.zug|0)<=Z.zug[0].length,allein=()=>SURV.helden().length<2,packt=m=>arme(m).some(t=>t.ma==='halt'&&t.hp_),schlaegt=m=>arme(m).some(t=>t.ma==='a1'&&t.k<Z.hieb.la),
  darf=m=>!((allein()||ruhig(m))&&packt(m)||ruhig(m)&&schlaegt(m));

 // =====================================================================================
 // TENTAKEL. Angelegt wird erst nach dem Weltschritt (H3.world stellt waehrenddessen nur einen Eintrag in Wv.al)
 // =====================================================================================
 let NEU=[],nid=0;const setz=(m,x,y,o)=>NEU.push([m,x,y,o||{}]);
 function anlegen(m,x,y,o){if(!lebt(m)||arme(m).length>=Z.max)return null;const F=1+.55*(team()-1),hp=Math.max(20,R(m.maxhp*Z.anteil/F));
  const t={id:9100+(++nid%700),t:'mons',art:'ktent',kind:'ktent',o:-1,team:-1,mon:true,x,y,z:K3D.hAt(x,y),bx:x,by:y,vx:0,vy:0,f:1,hp,maxhp:hp,dm:m.dm,sp:0,r:13,act:'rise',at:0,cd:40+(nid%4)*14,flash:0,frz:0,stun:0,slow:0,el:0,boss:false,tor:m.tor,ziel:m.ziel,weg:null,life:1e9,knecht:true,kvx:0,kvy:0,
   kr:m.id,leb:o.leb||Z.leben,ma:'',k:0,aim:m.aim||0,rush:1,wut:m.wut?1:0,hp_:null};
  t.fl_=[x,y];if(m.ge)t.ge=1;if(m.bes!=null)t.bes=m.bes;Wv.al.push(t);const p=o.p;if(p&&packbar(p)){t.act='attack';t.ma='halt';t.hp_=p;blick(t,p.x,p.y);t.hw=Math.atan2((p.y-y)*YS,p.x-x)||0;p.act='idle';p.at=0;sag({k:'sfx',s:'grab'})}else if(o.leer){t.ma='steckt';t.act='rise'}
  return t}
 const packbar=p=>!(p.down||p.gone||p.luft||p.rush||p.flug>0||p.act==='ult'||p.dash>0||p.inv>14),   // inv bis 12 kommt vom Treffer selbst
  frei=t=>{const p=t.hp_;t.hp_=null;if(p&&p.fest>0&&p.fest<=3)p.fest=0};
 const haltung=(t,s,act='idle')=>{t.ma=s;t.act=act;t.at=0;t.k=0};
 const tauch=t=>{if(t.ma==='ab'||t.act==='die')return;frei(t);haltung(t,'ab');wucht(t,t.x,t.y,20,0)};
 // Abgeschlagen: der Tentakel faellt, der Kraken schreit und sackt zusammen
 function ab(t,still){if(t.ab_)return;t.ab_=1;frei(t);t.hp=0;t.act='die';t.at=0;t.ma='';for(const q of Wv.proj)if(q.mid===t.id)q.dead=true;const m=herr(t);wucht(m||t,t.x,t.y,34,still?0:1);if(still)return;los(0,'ko',5);
  if(m&&lebt(m)&&m.act!=='rise'&&m.ma!=='auf')schwach(m)}
 function schwach(m){if(m.ma==='wut')return;if(m.ma==='matt'){m.mz_=Math.min(Z.mattMax,m.mz_+60);return}if(m.sp_>0)return;raeum(m);ma(m,'matt','idle');m.rush=1;m.mz_=Z.matt;los(0,'roar',7);sag({k:'ring',x:R(m.x),y:R(m.y),r:m.r+30,c:'#ffd040'})}
 // Alle Zeichen des Kraken weg (Schwaeche, Tod)
 const raeum=m=>{for(const q of Wv.proj)if(q.mid===m.id&&q.t!=='a_mbw'&&q.t!=='a_mtinte')q.dead=true};
 function hieb(t,p){blick(t,p.x,p.y);haltung(t,'a1','attack');const H=Z.hieb;Object.assign(bahn(t,t.x,t.y,t.aim,H.l,H.b,H.la,q=>{alle(a=>inBahn(q,a,H.b),a=>trifft(t,a,Z.dm.hieb,{push:5,stun:10}));wucht(t,t.x+cos(t.aim)*H.l*.7,t.y+sin(t.aim)*H.l*.7/YS,24,0);los(0,'heavy',3)}),{hz:t.z||0,o:p.slot|0})}
 function tentakel(t){const m=herr(t);if(!m||!lebt(m)||m.art!=='kraken'){ab(t,1);return}
  t.k++;t.wut=m.wut?1:0;t.kvx=t.kvy=0;t.fest=0;t.angst=0;t.x=t.bx;t.y=t.by;t.fl_=[t.bx,t.by];
  if(t.ma==='ab'){t.act='idle';if(t.k>=26)t.weg3=1;return}
  if(t.act==='rise')return;
  if(t.ma==='halt'){t.stun=0;const p=t.hp_,G=Z.griff;if(!p||p.down||p.gone||p.luft||p.rush||p.flug>0||p.act==='ult'||t.frz>0||Math.hypot(p.x-t.x,(p.y-t.y)*YS)>70){frei(t);haltung(t,'steckt');return}
   t.act='attack';const x=t.x+cos(t.hw)*17,y=t.y+sin(t.hw)*17/YS;if(SURV.frei(x,y,t.z)){p.x=x;p.y=y}else{p.x=t.x;p.y=t.y+4}p.kvx=p.kvy=0;p.dash=0;p.fest=Math.max(p.fest|0,3);
   if(t.k%G.takt===0&&t.k<G.dauer)trifft(t,p,Z.dm.takt,{});
   if(t.k>=G.dauer&&!p.down){frei(t);p.fest=0;trifft(t,p,Z.dm.wurf,{push:11,stun:14});haltung(t,'steckt');los(0,'heavy',4)}return}
  if(t.stun>0||t.frz>0){if(t.ma==='a1'){for(const q of Wv.proj)if(q.mid===t.id)q.dead=true;t.ma=''}return}
  if(t.ma==='steckt'){t.act='idle';if(t.k>=90)tauch(t);return}
  if(t.ma==='a1'){t.act='attack';if(t.k>=Z.hieb.la+30)haltung(t,'');return}
  t.act='idle';if(--t.leb<=0||abst(t,m)>420){tauch(t);return}if(m.ma==='matt'||m.ma==='wut')return;
  let b=null,bd=1e9;for(const p of Wv.P){if(!p||p.down||p.gone||p.invis>0||p.flug>0)continue;const d=abst(t,p);if(d<bd&&eben(t,p)){bd=d;b=p}}if(!b)return;if(bd<150)blick(t,b.x,b.y);
  if(--t.cd2_>0)return;if(ruhig(m)&&(m.ma||schlaegt(m)||packt(m))||allein()&&(m.ma==='a6'||packt(m))){t.cd2_=8;return}if(bd<Z.hieb.l-6){t.cd2_=Z.hieb.la+30+Z.hieb.cd[m.wut?1:0];hieb(t,b)}}
 // Nach dem Weltschritt: neue Tentakel, ihr Verhalten, gestorbene und verwaiste
 function nach(){const V=Wv;if(NEU.length)for(const[m,x,y,o]of NEU.splice(0))if(V.al.includes(m)&&!drueben(m,x,y))anlegen(m,x,y,o);
  let weg=0;for(const m of V.al.slice()){if(tent(m)){if(m.act==='die'){if(!m.ab_)ab(m)}else tentakel(m);if(m.weg3)weg=1}else if(m.act==='die'&&ist(m)&&!m.weg2)ende(m);else if(m.act==='rise'&&ist(m)&&(m.vo_|0)<Z.vor){m.vo_=(m.vo_|0)+1;m.at=0;if(m.vo_===8||m.vo_===50)los(0,'heavy',3+m.vo_/12)}}
  if(weg)V.al=V.al.filter(m=>!m.weg3);ALT.v=V;ALT.l=V.al}
 {const w0=H3.world;H3.world=function(){const r=w0.apply(this,arguments);if(srv()&&!gast()&&Wv.phase==='fight')nach();return r}}
 {const s0=MON.step;MON.step=function(m){return tent(m)?undefined:s0.apply(this,arguments)}}
 // Faellt er als Letzter, endet die Welle erst, wenn er versunken ist: vorher stand WELLE GESCHAFFT ueber seinem Tod. Haengt am Haltepunkt der Siegesfeier (survival_finale.js), den survival_wellen.js jeden Schritt fragt
 const stirbt=()=>{const V=Wv,S=srv()?V.srv:null;if(!S||V.du||S.phase!=='boss'||S.warte.length||!V.al.some(m=>m.act==='die'&&ist(m))||SURV.alle().length)return false;S.uebrig=0;return true};let halt=false;
 {const s0=startArena;startArena=function(){NEU=[];if(!halt&&typeof SFINALE!=='undefined'&&SFINALE.halt){halt=true;const h0=SFINALE.halt;SFINALE.halt=function(){return h0.apply(this,arguments)||stirbt()};
   // In der Szene des letzten Schlags steht das Spiel: seine Tentakel fallen trotzdem mit ihm, ab dem letzten Treffer, und kein rotes Zeichen bleibt liegen
   if(typeof SCHLAG3D!=='undefined'){const t0=SCHLAG3D.takt;SCHLAG3D.takt=function(L){if(!gast()&&L.n===1&&L.m&&ist(L.m)){const T=Wv.al.filter(tent).map(t=>t.id);Wv.proj=Wv.proj.filter(q=>!q.dead&&!T.includes(q.mid))}if(!gast()&&L.t>=L.H&&L.m&&ist(L.m))for(const t of Wv.al)if(tent(t)&&t.act==='die'&&t.at<60)t.at++;return t0.apply(this,arguments)}}}return s0.apply(this,arguments)}}

 // =====================================================================================
 // ANGRIFFE. da: geht er jetzt? los: Beginn. LAUF: Schritt k der Haltung, true = fertig
 // =====================================================================================
 const FL=[[2,5],[1,4,7],[0,3,6],[1,4,6]],FL2=[[0,3,6],[2,5],[1,4,7],[2,5]];   // sichere Luecken der Flut (von acht Bahnen). Kein Streifen ist breiter als zwei Bahnen, darum ist der Weg hinaus hoechstens 40 lang (nachgerechnet: .claude/kr_flut.js). Zweite Welle: die Luecken sind um eine Bahn versetzt
 const peit=(m,t)=>{blick(m,t.x,t.y);Object.assign(bahn(m,m.x,m.y,m.aim,156,15,44,q=>{alle(p=>inBahn(q,p,15),p=>trifft(m,p,Z.dm.a1,{push:6,stun:20}));for(const u of[.35,.68,1])wucht(m,m.x+q.vx*2*u,m.y+q.vy*2*u,26,0);los(0,'heavy',5)}),{hz:m.z||0})};
 // Welle: aus den acht Bahnen werden zwischen den Luecken breite Streifen. Das Zeichen bleibt, bis das Wasser durch ist
 const flut=(m,G,la)=>{const F=Z.flut,n=Math.ceil(F.l/F.v),nx=-sin(m.wa),ny=cos(m.wa),S=[];for(let i=0;i<8;i++){if(G.includes(i))continue;const s=S[S.length-1];if(s&&s[1]===i-1)s[1]=i;else S.push([i,i])}
  for(const[a,b]of S){const o=((a+b)/2-3.5)*F.b*2,h=(b-a+1)*F.b,x=m.x+cos(m.wa)*8+nx*o,y=m.y+(sin(m.wa)*8+ny*o)/YS;Object.assign(bahn(m,x,y,m.wa,F.l,h-3,la+n,null),{hz:m.z||0});m.fw.push({x,y,h:h-3,k:m.at+la})}};
 const welle=(m,w,hs)=>neu(m,'a_mkw',w.x,w.y,{vx:cos(m.wa)*Z.flut.v,vy:sin(m.wa)*Z.flut.v/YS,r:w.h,col:Math.ceil(Z.flut.l/Z.flut.v),hz:m.z||0,hs});
 const A={
  a1:{da:(m,t,d)=>d<150&&eben(m,t),los(m,t){ma(m,m.wut?'a1w':'a1');peit(m,t);sag({k:'sfx',s:'roar'})}},
  a2:{da:(m,t,d)=>d<230,los(m,t){ma(m,'a2');const n=m.wut?3:1;for(let i=0;i<n;i++){const h=naechste(m,i),w=m.at+i*2.1,l=i?46:0,x=h.x+cos(w)*l,y=h.y+sin(w)*l/YS;kreis(m,x,y,28,34,q=>{rund(m,q,Z.dm.tinte,{push:1});Wv.proj.push({t:'a_mtinte',x:q.x,y:q.y,vx:0,vy:0,r:40,o:q.o,age:0,la:300,col:0,mz:1});sag({k:'puff',x:q.x,y:q.y-8,c:'#2a1438',n:22});if(!i)sag({k:'sfx',s:'magic'})})}}},
  a4:{da:(m,t,d)=>d<270&&arme(m).length<3,los(m){ma(m,'a4');const n=Math.min([2,3,3,4][team()-1]+(m.wut?1:0),Z.max-arme(m).length),H=SURV.helden().filter(p=>abst(m,p)<330).length||1;
   for(let i=0;i<n;i++){const h=naechste(m,i),w=i*2.4+m.zug,l=i<H?0:58,[x,y]=platz(h.x+cos(w)*l,h.y+sin(w)*l/YS);kreis(m,x,y,26,50+i*5,q=>{rund(m,q,Z.dm.a4,{push:6,stun:14});wucht(m,q.x,q.y,28,1);los(0,'heavy',5);setz(m,q.x,q.y)})}sag({k:'sfx',s:'heavy'})}},
  a5:{da:(m,t,d)=>d<165&&eben(m,t)&&!packt(m),los(m){ma(m,'a5');const S=Z.strudel;neu(m,'a_mks',m.x,m.y,{r:S.r,col:S.la});kreis(m,m.x,m.y,S.kern,S.la,q=>{rund(m,q,Z.dm.kern,{push:9,stun:20});wucht(m,q.x,q.y,S.kern+20,1);los(0,'heavy',9)});sag({k:'sfx',s:'storm'})}},
  a6:{da:(m,t,d)=>d<260&&arme(m).length<Z.max-1,los(m,t){ma(m,'a6');if(allein()||ruhig(m))for(const q of arme(m))tauch(q);const G=Z.griff,h=naechste(m,m.zug);neu(m,'a_mkg',h.x,h.y,{r:G.r,vx:G.folgt+G.steht,ziel:h,o:h.slot|0});sag({k:'sfx',s:'waechter'})}},
  a7:{da:(m,t,d)=>d<250&&eben(m,t)&&!packt(m),los(m,t){ma(m,'a7');m.wa=m.aim;m.fw=[];m.fg=Math.random()*4|0;flut(m,FL[m.fg],Z.flut.la);sag({k:'sfx',s:'storm'})}},
  a8:{da:(m,t,d)=>d<190&&eben(m,t)&&!packt(m),los(m){ma(m,'a8');m.wa=m.aim}}};
 const LAUF={
  a1:(m,t,k)=>k>=78,
  a1w(m,t,k){if(k===30||k===60)peit(m,t);return k>=134},
  a2:(m,t,k)=>k>=62,a4:(m,t,k)=>k>=92,a6:(m,t,k)=>k>=96,
  a5:(m,t,k)=>k>=Z.strudel.la+34,
  a7(m,t,k){if(m.wut&&k===Z.flut.zwei)flut(m,FL2[m.fg],Z.flut.la);if(m.fw){const L=m.fw.filter(w=>w.k===k);if(L.length){const hs=[];for(const w of L)welle(m,w,hs);los(0,'storm',7)}}return k>=Z.flut.la+(m.wut?Z.flut.zwei+42:64)},
  a8(m,t,k){for(let i=0;i<2;i++)if(k===2+i*54){const hs=[];for(let j=0;j<8;j++)Object.assign(bahn(m,m.x,m.y,m.wa+j*TAU/8+i*TAU/16,196,12,46,q=>{alle(p=>inBahn(q,p,12),p=>trifft(m,p,Z.dm.stern,{push:5,stun:10}),hs);wucht(m,m.x+q.vx*1.5,m.y+q.vy*1.5,22,0);if(!j){los(0,'heavy',6);wucht(m,m.x,m.y,50,1)}}),{hz:m.z||0})}return k>=122},
  matt:(m,t,k)=>k>=m.mz_};

 // =====================================================================================
 // ABLAUF
 // =====================================================================================
 const fertig=m=>{if(m.ma==='matt')m.sp_=Z.sperre;m.ma='';m.act='walk';m.at=0;m.rush=0;m.fw=null;m.cd=ruhig(m)?Z.ruhe:Z.cd[m.wut?1:0]};
 function wahl(m,t,d){const L=Z.zug[m.wut?1:0],n=L.length;for(let i=0;i<n;i++){const a=L[(m.zug+i)%n];if(!A[a].da(m,t,d))continue;m.zug+=i+1;m.rush=1;blick(m,t.x,t.y);A[a].los(m,t,d);return true}return false}
 // Auftritt: erst quillt das Wasser (rise), dann bruellt er, und vier Tentakel brechen rundum aus dem Boden
 function auftakt(m,k){if(k===6)los(0,'roar',8);if(k>=22&&k<=64&&(k-22)%14===0){const i=(k-22)/14,w=(m.aim||0)+.8+i*TAU/4*(i%2?-1:1)+(i>1?TAU/8:0);for(let j=0;j<40;j++){const r=j<24?[78,62,96][j%3]:[52,112,128,86][j%4],v=(j%2?-1:1)*(j>>1)*.33;const x=m.x+cos(w+v)*r,y=m.y+sin(w+v)*r/YS;if(!SURV.frei(x,y,m.z||0)||!eben(m,{z:K3D.hAt(x,y)})||Wv.proj.some(q=>q.mid===m.id&&q.t==='a_mbk'&&Math.hypot(q.x-x,(q.y-y)*YS)<44)||arme(m).some(t=>abst(t,{x,y})<34))continue;kreis(m,x,y,25,44,q=>{rund(m,q,Z.dm.a4,{push:7,stun:14});wucht(m,q.x,q.y,30,1);los(0,'heavy',6);setz(m,q.x,q.y,{leb:i<2?420:150})});break}}return k>=Z.auf}
 function step(m,V){if(m.act==='die'||m.bf===V.frame)return;m.bf=m.sf=V.frame;
  if(m.act==='rise'){if(m.vo_<Z.vor){m.at=0;return}if(m.at>=BOSSE.AUF){m.act='walk';m.at=0}return}
  if(!m.da_){m.da_=1;m.zug=0;ma(m,'auf');m.rush=1;const t=MON.ziel(m);if(t)blick(m,t.x,t.y);return}
  if(m.ma==='auf'){if(auftakt(m,m.at)){fertig(m);m.cd=20}return}
  if(m.sp_>0)m.sp_--;if(m.cd>0&&!MON.fremd())m.cd--;const t=MON.ziel(m);
  if(m.ma==='wut'){if(m.at>=Z.bruell){fertig(m);m.cd=14}return}
  if(m.ma==='matt'){if(LAUF.matt(m,t,m.at))fertig(m);return}
  if(!t){if(m.ma){raeum(m);fertig(m)}m.act='idle';return}
  if(m.ma){const f=LAUF[m.ma];if(!f||f(m,t,m.at)===true)fertig(m);return}
  if(!m.wut&&m.hp<=m.maxhp*.5){m.wut=1;m.zug=0;ma(m,'wut');m.rush=1;los(0,'roar',9);sag({k:'num',x:R(m.x),y:R(m.y-90),v:'WUT!',c:'#ff4050',b:true});wucht(m,m.x,m.y,m.r+44,1);return}
  const d=abst(m,t);if(m.cd<=0&&d<420&&darf(m)&&wahl(m,t,d))return;const v=m.sp*(m.wut?1.7:1.3)*(m.slow>0?.6:1);
  if(d>m.r+38||!eben(m,t)){geh(m,t.x,t.y,v);m.act='walk';m.rush=0}else{m.act='idle';m.rush=1;blick(m,t.x,t.y)}}
 {const s0=BOSSE.step,a0=BOSSE.auftritt;BOSSE.step=function(m,V){return ist(m)?step(m,V):s0.apply(this,arguments)};
  BOSSE.auftritt=function(m){if(!ist(m))return a0.apply(this,arguments);Object.assign(m,{t:'mboss',kind:'tkraken',act:'rise',at:0,ma:'',wut:0,cd:60,zug:0,boss:true,da_:0,sp_:0,mz_:0});const[x,y]=platz(m.x,m.y);m.x=x;m.y=y;m.z=K3D.hAt(x,y);los(0,'bossauftritt',9);wucht(m,x,y,62,1)}}
 // Tod: alle Tentakel fallen mit. m.weg_ haelt den alten Kraken-Tod aus survival_bosse.js zurueck
 function ende(m){m.weg_=m.weg2=1;m.ma='';m.fw=null;m.z=K3D.hAt(m.x,m.y);raeum(m);const knall=()=>{los(0,'waechtertod',12);wucht(m,m.x,m.y,m.r+60,1)};if(typeof SCHLAG!=='undefined')SCHLAG.spaeter(m,knall);else knall();for(const t of Wv.al)if(tent(t)&&t.kr===m.id&&t.act!=='die')ab(t,1);NEU=NEU.filter(e=>e[0]!==m)}
 // Betaeuben und Einfrieren bremst ihn nur (sonst liefen Schlag und Zeichen auseinander). Er zerfaellt Z.tot Schritte lang
 {const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.srv&&V.al.length===1&&ist(V.al[0])){const m=V.al[0];if(m.act==='die'){if(m.at<Z.tot){m.at++;return}}else if(m.frz>0||m.stun>0){m.slow=Math.max(m.slow|0,60);m.frz=m.stun=0}}return a0.apply(this,arguments)}}

 // ---------------------------------------------------------- TREFFER. Tentakel sterben nie ueber survival.js (dort gaebe es Gold, Kills und Seelen): fuer den Treffer bekommen sie viel Leben dazu
 let GOLD=0;{const e0=ev;ev=function(e){if(GOLD&&e&&e.k==='num'&&e.c==='#d8d8d8')e.c='#ffd040';return e0(e)}}   // schwacher Kraken: Zahlen in Gold
 {const h0=hitArena,PLUS=1e6;hitArena=function(p,m,b,...r){if(m&&m.act==='rise'&&m.vo_<Z.vor&&ist(m))return 0;
  if(tent(m)&&srv()){if(m.act==='die'||m.ma==='ab'||m.ab_||!(m.hp>0))return 0;
   const hp0=m.hp,held=p&&p.isHero,g0=held?p.dmg||0:0;m.hp+=PLUS;m.maxhp+=PLUS;let d=0;try{d=h0.call(this,p,m,b,...r)}finally{m.hp-=PLUS;m.maxhp-=PLUS}
   // Haelt er jemanden, zaehlt jeder Treffer mindestens ein Drittel (der Gepackte selbst) oder ein Sechstel (Freunde): auch ein schwacher Held kommt allein frei
   if(m.ma==='halt'){m.stun=0;if(d>0&&p&&p.isHero){const w=m.maxhp/(m.hp_===p?3:6);if(d<w){m.hp-=w-d;d=w}}}if(held&&d>0)p.dmg=g0+Math.min(d,hp0);if(!(m.hp>0))ab(m);return d}   // Schaden an Tentakeln zaehlt beim Zwischenstand mit, Kills nicht
  if(!ist(m))return h0.call(this,p,m,b,...r);if(m.act!=='die')m.weg_=1;const w=m.ma==='matt';if(w)b*=Z.mehr;GOLD=w?1:0;try{return h0.call(this,p,m,b,...r)}finally{GOLD=0;if(m.act==='die'&&!m.weg2)ende(m)}}}
 // Restzahl der Welle: ohne Tentakel
 {const s0=stepArena;stepArena=function(){const r=s0.apply(this,arguments),V=Wv;if(srv()&&!gast()){if(V.du){const n=[0,0];let g=0;for(const a of V.al)if(tent(a)&&lebt(a)){n[seite(a)]++;g=1}if(g&&V.du.s)V.du.s.forEach((q,i)=>{if(q&&n[i])q.uebrig=Math.max(1,q.uebrig-n[i])})}else{let n=0;for(const a of V.al)if(tent(a)&&lebt(a))n++;if(n)V.srv.uebrig=Math.max(1,V.srv.uebrig-n)}}return r}}

 // =====================================================================================
 // ZEICHEN. a_mkg GRIFF (folgt, dann steht er), a_mks STRUDEL (nur der Sog, der Kern ist ein a_mbk), a_mkw WELLE (laeuft durch ihren Streifen)
 // =====================================================================================
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval}=AA,wer=q=>{const m=Wv.al.find(a=>a.id===q.mid);return m&&lebt(m)?m:null},drei=()=>typeof A3D!=='undefined'&&A3D.on;
  UPD.a_mkg=(q,o,k)=>{const m=wer(q),G=Z.griff,h=q.ziel;if(!m){q.dead=true;return}if(k<G.folgt&&h&&!h.down&&!h.gone){const X=h.x-q.x,Y=(h.y-q.y)*YS,L=Math.hypot(X,Y),v=Math.min(L,3.2);if(L>.1){q.x+=X/L*v;q.y+=Y/L*v/YS}}if(k<q.vx)return;q.dead=true;
   let b=null,bd=q.r+6;for(const p of SURV.helden()){const d=Math.hypot(p.x-q.x,(p.y-q.y)*YS);if(d<bd&&Math.abs((p.z||0)-K3D.hAt(q.x,q.y))<18&&packbar(p)&&!Wv.al.some(a=>a.hp_===p)){bd=d;b=p}}
   const[x,y]=SURV.frei(q.x,q.y)?[q.x,q.y]:platz(q.x,q.y);wucht(m,x,y,q.r,b?1:0);los(0,'heavy',b?7:4);setz(m,x,y,b?{p:b}:{leer:1})};
  UPD.a_mks=(q,o,k)=>{const m=wer(q);if(k>=q.col||!m||m.ma!=='a5'){q.dead=true;return}if(k<30)return;const z=Math.min(1,(k-30)/24)*Z.strudel.zug*(m.wut?1.12:1);for(const p of SURV.helden()){if(p.luft||p.dash>0||p.fest>0||!eben({z:K3D.hAt(q.x,q.y)},p))continue;const X=q.x-p.x,Y=(q.y-p.y)*YS,d=Math.hypot(X,Y);if(d>q.r||d<m.r)continue;const x=p.x+(X/d-Y/d*.4)*z,y=p.y+(Y/d+X/d*.4)*z/YS;if(SURV.frei(x,y,p.z||0)){p.x=x;p.y=y}}};
  // Bauten koennen nicht ausweichen: die Welle trifft sie nur mit Z.dm.turm. Truppen trifft sie wie Helden
  UPD.a_mkw=(q,o,k)=>{const m=wer(q);if(k>=q.col||!m){q.dead=true;return}q.x+=q.vx;q.y+=q.vy;const v=Math.hypot(q.vx,q.vy*YS)||1,cx=q.vx/v,cy=q.vy*YS/v;alle(p=>{const X=p.x-q.x,Y=(p.y-q.y)*YS;return Math.abs(X*cx+Y*cy)<11&&Math.abs(X*cy-Y*cx)<q.r+(p.bau?8:4)&&eben({z:q.hz},p)},p=>trifft(m,p,Z.dm.flut,{push:9,stun:18},Z.dm.turm),q.hs)};
  const VI='#b04aff';
  BILD.a_mkg={B:q=>q.r+4,H:null,b:(q,k)=>{const f=k<Z.griff.folgt,u=f?0:Math.min(1,(k-Z.griff.folgt)/Z.griff.steht),e=.55,r=q.r*(f?1+.08*sin(k*.5):1);oval(q.x,q.y,r,f?'#7a2ad0':'#ff3040',null,.24+.2*u);if(!f)oval(q.x,q.y,r*u,'#ff6040',null,.45);oval(q.x,q.y,r,null,f?VI:'#e01020',.95,3);
    ctx.save();ctx.globalAlpha=.95;ctx.lineCap='round';ctx.strokeStyle=f?'#e8c8ff':'#fff0e0';ctx.lineWidth=2.6;for(let i=0;i<4;i++){const w=i*TAU/4+(f?k*.06:Z.griff.folgt*.06);ctx.beginPath();for(let j=0;j<=6;j++){const a=w+j*.2,s=r*(1-j/6*(.5+.3*u));ctx[j?'lineTo':'moveTo'](q.x+cos(a)*s,q.y+sin(a)*s*e)}ctx.stroke()}ctx.restore()}};
  BILD.a_mks={B:q=>drei()?0:q.r+4,H:null,b:(q,k)=>{if(drei())return;const a=Math.max(0,Math.min(1,k/20,(q.col-k)/16));oval(q.x,q.y,q.r,'#1a5a9a','#8fe8ff',.35*a,2)}};
  BILD.a_mkw={B:0,H:null};if(typeof MON.innen.LA==='object')MON.innen.LA.a_mkw=99}

 // =====================================================================================
 // MITSPIELER DES COMPUTERS: Gepackte befreien, den schwachen Kraken schlagen, aus dem Griff-Kreis gehen. Bahnen und Kreise kennen sie schon (a_mb..., survival_boss2.js)
 // =====================================================================================
 const HU=new WeakMap(),huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h},mit=p=>!!p&&p.bot&&!p.feind&&srv();
 if(typeof SPIEL!=='undefined'&&SPIEL.ziel){const z0=SPIEL.ziel;SPIEL.ziel=function(p,G){if(mit(p)){let b=null,bd=1e9;for(const m of Wv.al){if(!lebt(m))continue;let w=1e9;const d=abst(p,m);if(tent(m)&&m.ma==='halt'&&m.hp_)w=m.hp_===p?-1e3:d<260?d-600:1e9;else if(m.ma==='matt'&&ist(m)&&d<220)w=d-300;if(w<bd){bd=w;b=m}}if(b){G.mz=b.id;return huelle(b)}}return z0.apply(this,arguments)}}
 if(typeof TB!=='undefined'&&TB.weich){const w0=TB.weich,AUS=[.5,.75,.92],WM=new WeakMap();TB.weich=function(p,o,G){w0(p,o,G);if(!G||G.aw||!mit(p)||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;
  for(const q of Wv.proj){if(q.dead||q.t!=='a_mkg'||q.age<Z.griff.folgt-6)continue;let e=WM.get(q);if(!e)WM.set(q,e={});if(!(e[p.slot]??(e[p.slot]=Math.random()<(AUS[Wv.srv.df|0]??.75)?1:0)))continue;const X=p.x-q.x,Y=(p.y-q.y)*YS,d=Math.hypot(X,Y);if(d>q.r+14)continue;const a=d<2?p.slot*2+1:Math.atan2(Y,X);
   for(const w of[0,.5,-.5,1,-1,1.6,-1.6]){const x=cos(a+w),y=sin(a+w);if(!SURV.frei(p.x+x*18,p.y+y*15,p.z||0))continue;G.aw={x,y,t:Math.ceil((q.r+16-d)/1.4+3)};o.ax=x;o.ay=y;return}}}}
 // ---------------------------------------------------------- BILD: der Gepackte haengt in der Luft. Nur fuer das Bild angehoben (Name, Balken und Kamera gehen mit), beim Gast genauso
 const HOCH=24;const hub=p=>{let b=0;if(!(p.fest>0)||p.down||p.luft)return 0;for(const t of Wv.al)if(t.kind==='ktent'&&t.ma==='halt'&&t.act!=='die'&&Math.hypot(t.x-p.x,(t.y-p.y)*YS)<26)b=Math.max(b,Math.min(1,t.at/14));return b?HOCH*b*(2-b)+2*sin(tick*.13):0};
 {const d0=drawArena;drawArena=function(){const V=Wv;if(!V||!V.srv||!V.v3)return d0.apply(this,arguments);let L=null;for(const p of V.P)if(p&&p.fest>0){const h=hub(p);if(h){(L=L||[]).push([p,p.z]);p.z=(typeof p.z==='number'?p.z:K3D.hAt(p.x,p.y))+h}}
  try{return d0.apply(this,arguments)}finally{if(L)for(const[p,z]of L)p.z=z}}}
 return{Z,A,LAUF,FL,FL2,ruhig,ist,tent,arme,herr,setz,schwach,ab,hub,zug:a=>{const m=Wv.al.find(ist);if(m){m.zug=Z.zug[m.wut?1:0].indexOf(a);if(m.zug<0)m.zug=0}}}})();
