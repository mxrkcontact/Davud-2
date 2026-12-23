// Fallen Thrones - SURVIVAL GEGENEINANDER, zweite Spielart ARENA-KAMPF (cfg.srv.ar, Wv.du.ar). Beide Seiten spielen ihr Survival nebeneinander wie in survival_duell.js, aber niemand schickt Monster.
// Nach jeder ALLE-ten Welle treffen sie sich in der 3-gegen-3-Arena: eigene Runde mit eigenem Wv, Kennzeichen Wv.ka. Das Survival liegt so lange in W0 und geht danach weiter.
// Mitgenommen werden Werte, Waren, Entwicklungen und die Tuerme (als Vorrat, Stufe und Wege bleiben). Was im Kampf kaputtgeht oder verbraucht wird, ist danach wieder da.
// Ablauf im Kampf: AUFSTELLEN (srv.phase pause), dann Runden bis RUNDEN Siege. Eine Runde gewinnt, wer alle Gegner besiegt, nach ZEIT die Seite mit mehr Leben. Wer SIEGE Arena-Kaempfe hat, gewinnt alles.
// TREFFER: jede Seite rechnet in ihrer Sicht (SDUELL.nimm). Die Gegner stehen dort als Schein-Monster in Wv.al (kh = der echte Held, Turm, Trupp oder Begleiter). So wirken alle Attacken, Waren, Tuerme und Mitspieler
//  vom Computer ohne eigenen Code. hitArena rechnet den Schaden wie gegen ein Monster und gibt ihn an den Echten weiter (SURV.treffer in seiner Sicht).
// Alle Zahlen hier oben sind gerechnete Startwerte (kein Balance-Test).
// =====================================================================================
const SDARENA=(()=>{
 const ALLE=4,SIEGE=2,RUNDEN=2,MAXR=5;           // Kampf nach jeder 4. Welle, 2 Kaempfe gewinnen alles, 2 Runden gewinnen einen Kampf, hoechstens 5 Runden
 const STELL=30*60,LEER=5*60,ZEIT=90*60,ENDE=190,BEREIT=100,DANACH=12*60;   // Bilder: aufstellen, aufstellen ohne Tuerme, Runde, nach einer Runde, vor der naechsten, Pause nach dem Kampf
 const KF=REGEL.schaden,KT=.4;                   // Schaden an Helden und Tuermen: von Helden wie im 3 gegen 3, von Tuermen und Truppen deutlich weniger als an Monstern
 const CAP=.3,CAPU=.6;                           // ein Treffer nimmt hoechstens 30 %, eine ganze Ultimate hoechstens 60 % vom vollen Leben
 const RUHE=70;                                  // so lange kann ein Held nach einer Betaeubung nicht wieder betaeubt werden
 const PH=['vor','stell','kampf','ende','bereit','aus'],BLAU='#4fa8ff',ROT='#ff6a5a',GOLD='#ffd040',GR='#7dff9a',YS=1.25,FEST={1:1,11:1,15:1};
 const D=SDUELL,gast=()=>NET.role==='guest',ka=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.ka,klon=o=>o==null?o:JSON.parse(JSON.stringify(o));
 let W0=null,CFG=null,HOL=null;                  // das wartende Survival, seine Startwerte, was vor dem naechsten Schritt zu tun ist
 // ---------------------------------------------------------- WER GEHOERT WOHIN
 const platz=i=>Wv.du.sl[i]===1?1:0;
 function seite(o){if(o.kh)return 1-seite(o.kh);if(o.isHero)return o.side===1?1:0;const i=o.bes!=null?o.bes:o.o;return i>=0?platz(i):0}
 // ---------------------------------------------------------- SCHEIN-MONSTER. Ort, Hoehe und Leben kommen vom Echten, Zustaende (Gift, Brand, Frost, Vorhalt) bleiben am Schein
 let SM=new WeakMap(),nr=0,HP=null,HM=null;      // HP, HM: Leben und Schein des laufenden Treffers
 const nur=f=>({get:f,set(){},enumerable:true,configurable:true});
 function neu(q){const t=q.bau?'mons':'mon',m=Object.defineProperties({},{x:nur(()=>q.x),y:nur(()=>q.y),z:nur(()=>H3.hz(q)),f:nur(()=>q.f||1),aim:nur(()=>q.aim||0),maxhp:nur(()=>q.maxhp),down:nur(()=>!!q.down),gone:nur(()=>!!q.gone),luft:nur(()=>!!q.luft),
   act:nur(()=>q.isHero?q.invis>0?'rise':isAtk(q)?'light':'walk':q.act==='rise'?'rise':'idle'),hp:{get:()=>HM===m&&HP!==null?HP:q.hp,set(v){if(HM===m&&HP!==null)HP=v},enumerable:true,configurable:true}});
  return Object.assign(m,{kh:q,id:7000+(++nr%2000),art:'kh',kind:'kh',t,mon:true,o:-1,team:-1,isHero:false,r:q.bau?12:q.r||9,el:0,boss:false,at:0,cd:0,flash:0,frz:0,stun:0,slow:0,fest:0,kvx:0,kvy:0,vx:0,vy:0,life:1e9,dm:0,sp:0,knecht:true})}
 const schein1=q=>{let m=SM.get(q);if(!m)SM.set(q,m=neu(q));return m};
 const da=q=>!q.down&&!q.gone&&!q.tot&&q.hp>0&&q.act!=='die';
 function schein(s,P,B,A){const L=[];if(Wv.ka.ph!=='kampf')return L;for(const p of P)if(p&&p.side===s&&da(p))L.push(schein1(p));for(const b of B)if(seite(b)===s&&da(b))L.push(schein1(b));for(const a of A)if(!a.kh&&(a.trp||a.pet)&&seite(a)===s&&da(a))L.push(schein1(a));return L}
 // Was Attacken und Waren am Monster setzen, geht auf den Helden ueber. Bauten und Truppen stehen fest
 function ueber(m){const p=m.kh;m.at++;if(typeof SFAEHIG!=='undefined')SFAEHIG.vor(m);if(p.isHero&&da(p)){const steht=FEST[p.ci]&&(isAtk(p)||p.stu);
   if((m.kvx||m.kvy)&&!steht){p.kvx+=m.kvx;p.kvy+=m.kvy;const v=Math.hypot(p.kvx,p.kvy);if(v>9){p.kvx*=9/v;p.kvy*=9/v}}
   const st=Math.max(m.frz*.5,m.stun);if(st>0&&!steht&&Wv.frame>=(p.kaS|0)){p.stun=Math.max(p.stun||0,Math.min(50,Math.ceil(st)));p.kaS=Wv.frame+p.stun+RUHE}
   if(m.slow>0)p.langs=Math.max(p.langs||0,2);if(m.fest>0)p.fest=Math.max(p.fest||0,1)}
  m.kvx=m.kvy=m.frz=m.stun=0;if(m.slow>0)m.slow--;if(m.fest>0)m.fest--}
 {const a0=updAllies;updAllies=function(){const V=Wv;if(V&&V.ka&&V.al.length===1&&V.al[0].kh){ueber(V.al[0]);return}return a0.apply(this,arguments)}}
 // ---------------------------------------------------------- TREFFER
 let STILL=0;                                    // die Zahl des Monster-Schadens nicht zeigen, der Held zeigt seine eigene
 {const v0=ev;ev=function(e){if(STILL&&e&&e.k==='num'&&typeof e.v==='number')return;return v0(e)}}
 const ulti=(p,o)=>o.ur==='u'||o.critx===1e-9||PJ&&PJ.o===p.slot&&/^u_/.test(PJ.t);
 function deckel(p,q,o,n){if(!p.isHero||!ulti(p,o))return Math.min(n,q.maxhp*CAP);const k=p.slot+':'+(p.uF|0),U=q.kaU&&q.kaU.k===k?q.kaU:(q.kaU={k,n:0});n=Math.min(n,Math.max(0,q.maxhp*CAPU-U.n));U.n+=n;return n}
 {const h0=hitArena;hitArena=function(p,m,b,o={}){if(!m||!m.kh||!ka())return h0(p,m,b,o);const q=m.kh;if(!p||Wv.ka.ph!=='kampf'||!da(q)||q.luft||q.flug>0)return 0;
   if(q.isHero&&q.inv>0){if(!o.dt&&(!o.chain||b>=12))D.mit(q.side,()=>perfekt(q,p));return 0}
   const a=HP,c=HM,s=STILL;let d=0;HP=1e7;HM=m;STILL=1;try{d=h0(p,m,b,o)}finally{HP=a;HM=c;STILL=s}
   if(!(d>0)||!da(q))return 0;if(q.isHero)q.inv=0;   // eine Ware im selben Schlag (Flamme, Blitz) darf den Schlag selbst nicht sperren
   let n=d*(p.isHero?KF:KT)/(!p.isHero||o.ware?SDAUER.hp(false):1);if(q.isHero)n=deckel(p,q,o,n);if(!(n>0))return 0;
   const i=p.isHero?p.slot:p.o,l=q.hp,src=p.isHero||p.id&&p.bau&&!p.tot?schein1(p):{x:p.x,y:p.y,mon:true,act:'die',o:i};if(i>=0)q.kaz=i;
   STILL=0;try{D.mit(seite(q),()=>SURV.treffer(src,q,n,{}))}finally{STILL=s}
   const w=Math.max(0,l-Math.max(0,q.hp));if(q.isHero)q.inv=Math.min(q.inv,5);else if(!q.bau&&w>0)ev({k:'num',x:r1(q.x),y:r1(q.y-44),v:'-'+Math.round(w),c:'#ffb060'});
   if(p.isHero)p.dmg=Math.max(0,(p.dmg||0)-d)+w;return w}}
 {const u0=hurtP;hurtP=function(p,d,s){if(ka()&&Wv.ka.ph!=='kampf')return;return u0(p,d,s)}}
 // K.o.: in dieser Runde kommt er nicht wieder. Der Kill gehoert dem, der zuletzt getroffen hat
 {const k0=arKO;arKO=function(v,k){if(!ka()||!v||!v.isHero)return k0(v,k);const z=k||D.alleP()[v.kaz]||null;k0(v,z&&z.side!==v.side?z:null);v.rsp=9e8}}
 // Faesser: Zuender und Knall laufen einmal je Schritt fuer beide Seiten (survival_duell.js haelt sie im Weltschritt an)
 function faesser(){for(const b of Wv.bar)if(b.fuse>0&&--b.fuse===0){H3.boom(b);for(const L of[Wv.bau||[],Wv.al])for(const q of L)if((q.bau||q.trp||q.pet)&&da(q)&&Math.hypot(q.x-b.x,(q.y-b.y)*YS)<50)D.mit(seite(q),()=>SURV.treffer({x:b.x,y:b.y,mon:true,act:'die'},q,90,{}))}}
 // ---------------------------------------------------------- VORRAT DER TUERME (BAU fragt in der Aufstellung hier nach)
 const vor=s=>Wv.ka.vor[s]||[],rest=(s,ty)=>ty?vor(s).filter(q=>q.ty===ty).length:vor(s).length,leer=(s,ty)=>rest(s,ty)?'':'KEINER MEHR DA';
 function naechster(s,ty){const L=vor(s);let b=-1;L.forEach((q,i)=>{if(q.ty===ty&&(b<0||q.lv>L[b].lv))b=i});return L.splice(b,1)[0]}
 const hier=()=>D.akt()>=0?D.akt():D.ich(),mitte=()=>K3D.M.w/2,drueben=(x,s,r)=>s?x<mitte()+r:x>mitte()-r;
 const fremd=(x,y)=>drueben(x,hier(),34)?'NUR DEINE HAELFTE':'';
 const ort=(s,i)=>{const B=K3D.M.base[s];return[B.x+(s?12:-12),B.y+(i-1)*40]},starts=()=>[0,1].flatMap(s=>[0,1,2].map(i=>ort(s,i)));
 {const x0=arSpawnXY;arSpawnXY=function(p){if(!ka())return x0(p);const i=D.alleP().filter(q=>q&&q.side===p.side&&q.slot<p.slot).length;[p.x,p.y]=ort(p.side,i);p.f=p.side?-1:1}}
 // Was am Ende der Aufstellung uebrig ist (und alles vom Computer), stellt sich von selbst vor die eigene Basis
 function selbst(p){const V=Wv,s=p.side,B=K3D.M.base[s],r=s?-1:1;D.mit(s,()=>{for(let n=0;n<14&&rest(p.slot);n++){const i=V.bau.length,q=BAU.sucheFrei(B.x+r*(70+(i/4|0)*45),B.y+[-55,55,-18,95][i%4],170);if(!q||!BAU.bauen(p.slot,q[0],q[1],vor(p.slot)[0].ty))break}})}
 // ---------------------------------------------------------- HIN UND ZURUECK
 const dran=()=>{const V=Wv;return!!V&&!!V.du&&!!V.du.ar&&!V.ka&&V.srv.welle>0&&V.srv.welle%ALLE===0&&V.srv.welle/ALLE>(V.du.kw|0)};
 const MIT=['st','base','maxhp','lvl','it','itB','wf','ef','evo','evB'];
 function start(){HOL=los}
 function los(){const V=Wv,c=CFG||{},P=V.P,cfg=Object.assign({},c,{c:P.map((p,i)=>p?p.ci:c.c[i]),hum:P.map(p=>p&&!p.bot&&!p.gone?1:0)});
  const vorrat=P.map((p,i)=>p?(V.bau||[]).filter(b=>b.o===i&&!b.tot&&b.hp>0).map(b=>({ty:b.ty,lv:b.lv||1,w1:b.w1,w2:b.w2,kf:b.kf})):[]);
  cfg.srv={w:V.srv.w,df:V.srv.df,du:P.map((p,i)=>p&&!p.gone?V.du.sl[i]:-1),ar:1,ka:klon({n:(V.du.kw|0)+1,siege:V.du.siege,welle:V.srv.welle,ex:V.ex,geld:V.srv.geld,vor:vorrat,P:P.map(p=>p&&Object.fromEntries(MIT.map(k=>[k,p[k]])))})};
  if(NET.role==='host')sendAll({t:'start',gm:'arena',cfg});startArena(cfg)}
 {const s0=startArena;startArena=function(cfg){const S=cfg&&cfg.srv,K=S&&S.ka;HOL=null;if(K)W0=Wv;else{W0=null;CFG=S&&S.ar?cfg:null}const r=s0(cfg);if(K)ein(K);return r}}
 function ein(K){const V=Wv,S=V.srv;SM=new WeakMap();V.ka={n:K.n,ph:'vor',t:0,runde:1,sc:[0,0],letzt:-1,vor:klon(K.vor)};V.du.siege=K.siege.slice();V.du.kw=K.n-1;
  Object.assign(S,{welle:K.welle,phase:'pause',pt:STELL,geld:K.geld.slice(),rekord:0,rd:[],pz:0,bb:null});V.waW=V.hdlW=K.welle;V.ex=K.ex;V.bau=[];
  V.P.forEach((p,i)=>{if(!p)return;p.team=p.side;Object.assign(p,klon(K.P[i]||{}));p.hp=p.maxhp;p.uc=0;p.rd=0;p.evoQ=[];arSpawnPos(p)});const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}
 // Zurueck ins Survival: kurze Pause, dann die naechste Welle
 function zur(siege,kw){const K=Wv,V=W0;if(!V||!ka())return;D.voll();W0=null;V.P.forEach((p,i)=>{const q=K.P[i];if(!p||!q)return;if(q.bot)p.bot=true;if(String(q.evo)!==String(p.evo)){const f=p.st&&p.st.phoenix;for(const k of['st','maxhp','ef','evo','evB'])p[k]=klon(q[k]);if(p.st)p.st.phoenix=f}});   // eine Entwicklung, die beim Aufstellen gewaehlt wurde, bleibt
  V.du.siege=siege.slice();V.du.kw=kw;V.du.kz=(V.du.kz|0)+K.frame;if(typeof BAU!=='undefined')BAU.zu();
  Wv=V;K3D.use(V.map3d);const M=K3D.M;ARENA.x0=8;ARENA.x1=M.w-8;ARENA.y0=8;ARENA.y1=M.h-8;parts=[];texts=[];fxs=[];outEv=[];arEvoKey='';
  Object.assign(V.srv,{phase:'pause',pt:DANACH,rd:[],pz:0,bb:null});for(const p of V.P)if(p){p.rd=0;p.stun=0;p.hp=p.maxhp}const me=V.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}
 {const o0=onGuestData;onGuestData=function(d){if(d&&d.t==='ske'){if(Array.isArray(d.s))zur(d.s,d.kw|0);return}return o0(d)}}
 {const s0=stepArena;stepArena=function(){if(HOL&&!gast()){const f=HOL;HOL=null;f()}const V=Wv;if(V&&V.du&&V.du.ar&&!V.ka&&V.du.kw>0&&!gast()&&V.srv.phase==='pause'&&V.srv.pt<360&&laedt())V.srv.pt=360;return s0()}}   // baut die Karte nach dem Kampf noch, wartet die Welle
 // ---------------------------------------------------------- ABLAUF (Host), aus SDUELL.step
 const laedt=()=>typeof A3D!=='undefined'&&!A3D.on&&!A3D.lost&&A3D.state()>0;   // die Karte baut noch
 const auf=s=>D.seite(s).filter(p=>!p.gone&&!p.down),leben=s=>D.seite(s).reduce((n,p)=>n+(p.gone||p.down?0:p.hp/p.maxhp),0);
 function halten(){for(const p of Wv.P){if(!p||p.gone||p.down)continue;if(drueben(p.x,p.side,14)){if(p.kax!=null){p.x=p.kax;p.y=p.kay}else arSpawnPos(p);p.rush=null;p.dash=0;p.kvx=p.kvy=0;H3.place(p)}else{p.kax=p.x;p.kay=p.y}}}   // vor dem Kampf bleibt jeder auf seiner Haelfte
 function phase(ph,t){const K=Wv.ka;K.ph=ph;K.t=t}
 function kampf(){const V=Wv,S=V.srv;for(const p of V.P)if(p&&rest(p.slot))selbst(p);V.ka.vor=V.P.map(()=>[]);if(!V.ka.steht)V.ka.steht=V.bau.map(b=>Object.assign({},b));S.phase='kampf';S.pt=0;for(const p of V.P)if(p)p.rd=0;phase('kampf',ZEIT);ev({k:'sfx',s:'wave'})}
 function runde(){const V=Wv;V.ka.runde++;SM=new WeakMap();V.proj=[];V.bfl=[];V.al=V.al.filter(a=>!a.trp&&!a.pet);V.bau=V.ka.steht.map(b=>Object.assign({},b,{hp:b.maxhp,tot:0,down:false,gone:false,cd:30,sh:0,voll:1}));
  for(const p of V.P){if(!p||p.gone)continue;p.kaz=p.kaU=p.kax=undefined;p.kaS=0;p.tiT=0;p.langs=p.fest=0;arRespawn(p);p.cd=p.dcd=0}for(const b of V.bar){b.hp=b.maxhp;b.fuse=0}for(const L of[V.cr,V.wl])for(const c of L)c.hp=c.maxhp;phase('bereit',BEREIT)}
 function step(){const V=Wv,K=V.ka,S=V.srv;if(V.phase!=='fight'||K.ph==='aus')return;faesser();
  if(K.ph==='vor'){phase('stell',V.P.some(p=>p&&rest(p.slot))?STELL:LEER);S.pt=K.t}
  if(K.ph==='stell'){halten();if(laedt()&&(K.lz=(K.lz|0)+1)<900)return;SWEL.botsBereit();if(SWEL.alleBereit())K.t=Math.min(K.t,30);S.pt=--K.t;if(K.t<=0)kampf();return}
  if(K.ph==='bereit'){halten();if(--K.t<=0){phase('kampf',ZEIT);ev({k:'sfx',s:'wave'})}return}
  if(K.ph==='kampf'){const a=auf(0).length,b=auf(1).length;if(a&&b&&--K.t>0)return;const x=leben(0),y=leben(1),w=a&&!b?0:b&&!a?1:a&&b&&Math.abs(x-y)>.01?x>y?0:1:-1;K.letzt=w;if(w>=0)K.sc[w]++;ev({k:'sfx',s:'ult'});ev({k:'shake',v:4});return phase('ende',ENDE)}
  if(K.ph==='ende'&&--K.t<=0){const[a,b]=K.sc;if(a<RUNDEN&&b<RUNDEN&&K.runde<MAXR)return runde();fertig(a>b?0:b>a?1:-1)}}
 // Kampf vorbei. Der zweite Sieg entscheidet alles: das Ergebnis erscheint gleich hier, sonst geht das Survival weiter
 function fertig(w){const V=Wv,Q=V.du;phase('aus',0);if(w>=0)Q.siege[w]++;Q.kw=V.ka.n;if(w>=0&&Q.siege[w]>=SIEGE){Q.sieg=w;Q.dauer=V.frame+(W0?W0.frame+(W0.du.kz|0):0);if(W0)V.P.forEach((p,i)=>{const q=W0.P[i];if(p&&q){p.kills+=q.kills|0;p.dmg+=q.dmg||0;p.deaths+=q.deaths|0}});W0=null;return SWEL.ende()}
  const s=Q.siege.slice(),kw=Q.kw;HOL=()=>{if(NET.role==='host')sendAll({t:'ske',s,kw});zur(s,kw)}}
 // ---------------------------------------------------------- ONLINE: sk = [Phase, Zeit, Runde, Stand, letzter Sieger, Vorrat je Platz (nur beim Aufstellen)]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&ka()){const K=Wv.ka;o.sk=[PH.indexOf(K.ph),K.t|0,K.runde,K.sc,K.letzt,K.ph==='vor'||K.ph==='stell'?K.vor:0]}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){if(!d||!d.sk!==!ka()&&d.sd)return;g0(d);if(!ka()||!d.sk)return;const K=Wv.ka,[p,t,r,sc,l,v]=d.sk;Object.assign(K,{ph:PH[p]||'aus',t,runde:r,sc,letzt:l,vor:v||[]});for(const q of Wv.P)if(q)q.team=q.side}}
 // ---------------------------------------------------------- BILD
 const farb=s=>s===D.ich()?BLAU:ROT,LX=()=>-OX+6+Math.min(6,OX*.2),punkte=(x,y,n,m,c)=>{for(let i=0;i<m;i++){circ(ctx,x+i*9,y,3.4,HUDK.DUN);circ(ctx,x+i*9,y,2.6,i<n?c:'#33485a')}};
 // Im Survival unter der Gegnerseite: wann der naechste Kampf kommt und wer wie viele gewonnen hat
 function zeile(x,y,w){const V=Wv,i=D.ich(),n=(Math.max(V.du.kw|0,0)+1)*ALLE,j=n<V.srv.welle?Math.ceil(V.srv.welle/ALLE)*ALLE:n;HUDK.platte(x,y,w,22,{f:'#2a2210',r:6,rand:'#8a6a20'});txt(dran()?'GLEICH: ARENA-KAMPF':'ARENA NACH WELLE '+j,x+w/2,y+4,5,GOLD,'center',null);txt('SIEGE',x+w/2,y+13,5,'#e8d0a0','center',null);punkte(x+w/2-30,y+15.5,V.du.siege[i],SIEGE,BLAU);punkte(x+w/2+21,y+15.5,V.du.siege[1-i],SIEGE,ROT)}
 let B=null,BK='';
 function ansagen(V){const K=V.ka,k=K.n+':'+K.runde+':'+K.ph;if(k===BK)return;BK=k;const w=K.letzt,ich=D.ich(),m=(s,c,D_)=>{B={s,c,t:tick,D:D_}};
  if(K.ph==='stell')m(rest(mySlot())?'STELLT EURE TUERME AUF':'MACHT EUCH BEREIT',GOLD,150);else if(K.ph==='kampf')m('RUNDE '+K.runde+' - KAEMPFT!','#ffffff',90);else if(K.ph==='ende')m(w<0?'KEINER GEWINNT DIE RUNDE':w===ich?'RUNDE GEWONNEN':'RUNDE VERLOREN',w<0?'#c8dce6':w===ich?GR:ROT,ENDE-10)}
 function hud(V,S){const K=V.ka,i=D.ich(),x=LX(),st=K.ph==='stell'||K.ph==='vor';ansagen(V);HUDK.platte(x,19,128,26,{f:'#3a2410',r:8,rand:'#c08a30'});ST.gross('ARENA-KAMPF',x+8,22,10,'#ffe9a0','left');txt('KAMPF '+K.n+(K.n<4?' VON 3':''),x+8,35,5,'#e8d0a0','left',null);punkte(x+86,37,V.du.siege[i],SIEGE,BLAU);punkte(x+108,37,V.du.siege[1-i],SIEGE,ROT);
  if(st)txt('START IN '+Math.max(0,Math.ceil(K.t/60)),W/2,45,6,K.t<360?ROT:'#c8e4f0','center',HUDK.DUN);
  else{HUDK.platte(W/2-58,20,116,22,{f:'#132a3c',r:9});ST.gross(String(K.sc[i]),W/2-32,23,14,BLAU);ST.gross(String(K.sc[1-i]),W/2+32,23,14,ROT);const z=K.ph==='kampf'?Math.ceil(K.t/60):0;txt(z?String(z):'RUNDE',W/2,z?25:28,z?9:5,z&&z<=10?ROT:'#ffffff','center',null);
   for(const s of[0,1])D.alleP().filter(p=>p&&p.side===s&&!p.gone).forEach((p,n)=>{const X=W/2+(s===i?-1:1)*(50-n*0)+0,Y=26+n*5;circ(ctx,X,Y,2.2,p.down?'#3a4650':farb(s))})}
  if(B){const d=tick-B.t;if(d>B.D)B=null;else HUDA.banner(B.s,B.c,st?58:48,d,B.D,8)}}
 // Wer besiegt ist, sieht einem Mitspieler zu
 const wen=()=>{if(!ka()||Wv.phase!=='fight')return null;const P=D.alleP(),me=P[mySlot()];return me&&me.down?P.find(p=>p&&p.side===me.side&&!p.down&&!p.gone)||null:null};
 {const b0=MB.blick;MB.blick=()=>b0()||wen()}
 const zuschau=()=>{const z=wen();return z?'DU SIEHST '+CHARS[z.ci].short+' ZU':''};
 // Im Survival-Teil gefallen
 SURV.hoer(e=>{if(e&&e.a==='sdaus'&&Wv&&Wv.du&&Wv.du.ar){A={t:tick}}});let A=null;
 {const h0=arenaHUD;arenaHUD=function(){h0();if(A){const d=tick-A.t;if(d<0||d>200||!Wv||!Wv.du||Wv.ka)A=null;else HUDA.banner('GEFALLEN - KEIN LOHN FUER DIESE WELLE',ROT,58,d,200,7)}}}
 return{ALLE,SIEGE,RUNDEN,seite,schein,step,start,dran,rest,leer,naechster,fremd,starts,zeile,hud,zuschau,faesser,W0:()=>W0,CFG:()=>CFG}})();
