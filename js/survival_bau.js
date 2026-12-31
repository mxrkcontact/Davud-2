// Fallen Thrones - SURVIVAL: BAUTEN (Chat BAUTEN, Runde 3 BAUPLATZ). Frei bauen in der Pause ueberall, wo Platz ist, Ausbau in drei Stufen, Bauten im Kampf. Nur 3D. Truppen der Kaserne: survival_truppen.js.
// Regel rechnet nur der Host. Gaeste schicken Wuensche ({t:'sbau',x,y,k} bauen, {t:'saus',id,w} ausbauen mit Weg w) und sehen die Bauten im Schnappschuss (Feld sb mit x,y je Bau).
// Bauten stehen in Wv.bau (eigene Liste, nicht V.tw): {id,ty,lv,x,y,z,o,hp,maxhp,cd,spT,aim,sh,bl,tot,bau:1}. Sie sind Ziele fuer Monster ueber SURV.ziel(m) (MON nimmt es fuer die Zielwahl).
// Geschosse sind a_-Geschosse (a_bpfeil, a_bgran) im System der neuen Helden (AA.UPD/AA.BILD): sie stehen im Schnappschuss, Gaeste sehen sie.
// Bild der Bauten und des Geistes: bauten3d.js. Haendler: survival_handel.js. Zahlen sind Startwerte (kein Balance-Test).
// Ausbau (Runde 4): jede Stufe hat Wege (b.w1 fuer Stufe 2, b.w2 fuer Stufe 3). Liste, Zahlen und Tafel: survival_upgrade.js (SUPG), Wirkungen im Kampf hier. Alle Wege einer Stufe kosten gleich viel.
// Stufe 4 (b.lv 4, w1 und w2 bleiben): alle Werte in survival_stufe4.js (STUFE4). Frei nach dem Boss der Welle STUFE4.AB, die Form folgt aus b.w1.
// Bodenflaechen (flamme, frost, inferno) stehen in Wv.bfl: {id,x,y,r,art,t,o}, im Schnappschuss sf. Bild in 3D: effekte3d_bau.js (setzt BAU.bfl3d), sonst ein schlichter Kreis.
// Bauen: Knopf BAUEN (Taste B) -> Leiste mit Turm, Moerser, Kaserne -> ein Geist des Gebaeudes zeigt gruen (Platz geht) oder rot (mit Grund). Regeln in platz().
// Am Handy (P1c): der Geist steht vor dem Helden in Laufrichtung, man laeuft mit dem Steuerkreis und tippt SETZEN. Vor einer Mauer rueckt er an den Helden heran (rot mit Grund).
// Mit der Maus folgt der Geist dem Zeiger, ein Klick setzt (bevor die Maus sich bewegt: vor dem Helden). Enter setzt, B bricht ab.
// =====================================================================================
const BAU=(()=>{
 const YS=1.25,MAXJE=5,BL=40,TOT=70;
 // ---------------------------------------------------------- WERTE. c Grundpreis wie TWD in wellen.js, hp x3 wie die Monster gegenueber den Wellen, reich Reichweite, cd Takt in Bildern
 const TYP={arrow:{n:'BOGENTURM',c:30,hp:510,reich:175,cd:36,col:'#d4b050',d:'PFEILE',dm:w=>(9+w*1.3)*3},
  mortar:{n:'MOERSER',c:50,hp:600,reich:215,min:30,cd:105,col:'#ff8a30',d:'GRANATEN',dm:w=>(18+w*2.2)*3,kreis:[34,42,52]},
  spawn:{n:'KASERNE',c:90,hp:660,takt:[1200,1080,960,STUFE4.TAKT],col:'#7dff9a',d:'TRUPPEN'}};
 const TK=['arrow','mortar','spawn'],STU={dm:[1,1.75,2.9,4],hp:[1,1.7,2.7,STUFE4.HP],pf:[1,2,3,3]},SN=['','I','II','III','IV'];
 const an=()=>typeof SURV!=='undefined'&&SURV.an();
 const S=()=>Wv&&Wv.srv;
 const pause=()=>an()&&Wv.phase==='fight'&&S().phase==='pause';
 const gast=()=>NET.role==='guest';
 const ab=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS);
 const L=()=>Wv&&Wv.bau||[];
 const lebt=b=>b&&!b.tot&&b.hp>0;
 const rnd_=v=>typeof rund==='function'?rund(v):Math.round(v);
 const welle=()=>Math.max(1,S()?S().welle:1);
 // ---------------------------------------------------------- PREISE (wie PREIS.bau und PREIS.stufe in wellen_handel.js: steigen mit der Welle)
 const pb=w=>typeof PREIS!=='undefined'?PREIS.bau(w):1+(w-1)*.12,pst=typeof PREIS!=='undefined'?PREIS.stufe:[0,2.2,4.5];
 // ARENA-KAMPF (Wv.ka, survival_duell_arena.js): in der Aufstellung kostet nichts, gesetzt wird der Vorrat aus dem Survival samt Stufe und Weg, nur auf der eigenen Haelfte. Kein Ausbau
 const ka=()=>!!(Wv&&Wv.ka),preis=ty=>ka()?0:rnd_(TYP[ty].c*pb(welle()));
 const maxje=()=>typeof KRONE!=='undefined'?KRONE.bauten(MAXJE):MAXJE;   // Dornenkrone 5: vier statt fuenf (survival_kronen.js)
 const grenze=(s,ty)=>ka()?SDARENA.leer(s,ty):meine(s).length>=maxje()?'HOECHSTENS '+maxje()+' BAUTEN':SZAHL.voll(s,ty),satt=s=>ka()?!SDARENA.rest(s):meine(s).length>=maxje();
 // Was kann man an diesem Bau tun? Stufe hoch, auf der hoechsten Stufe reparieren. Auf Stufe 3 geht beides, sobald Stufe 4 frei ist. rep = 1: nur Reparieren, rep = 0: nur der Ausbau, ohne rep: Ausbau, aber Reparieren, wenn der Bau beschaedigt ist und das Geld des Besitzers fuer Stufe 4 nicht reicht (so repariert auch der Computer-Gegner)
 function ausZiel(b,rep){if(!lebt(b)||ka())return null;const lv=b.lv||1,T=TYP[b.ty];if(lv<3)return{b,c:rnd_(T.c*pst[lv]*pb(welle())),l:'AUSBAU '+SN[lv+1]};const kaputt=b.hp<b.maxhp*.9;
  if(!rep&&lv===3&&SUPG.wege(b).length){const c=rnd_(T.c*STUFE4.PREIS*pb(welle()));if(rep===0||!kaputt||(S().geld[b.o]|0)>=c)return{b,c,l:'AUSBAU IV'}}
  if(kaputt)return{b,c:rnd_(T.c*.8*pb(welle())*(typeof KRONE!=='undefined'?KRONE.reparatur():1)),l:'REPARIEREN',rep:1};return{b,c:0,l:'VOLL',voll:1}}
 // ---------------------------------------------------------- PLATZ: wo darf gebaut werden? '' = ja, sonst der Grund (kurz, fuer den roten Geist)
 // Begehbar und erreichbar, keine Mauer und keine Kante unter dem Fuss, keine Treppe, keine Kiste, nicht vor einem Tor (Abstand TORA, dazu eine Gasse TORL lang, TORB breit in die Arena),
 // nicht beim Haendler, nicht auf den Startplaetzen, nicht naeher als ABST an einem anderen Bau, innerhalb der Arena (RAND). Erhoehungen sind erlaubt.
 const ABST=30,TORA=60,TORL=130,TORB=28,HAEA=44,STARTA=24,RAND=26,FUSS=[[0,0],[-10,0],[10,0],[0,-8],[0,8],[-7,-6],[7,6],[7,-6],[-7,6]];
 function torListe(){const M=K3D.M;if(M.tore&&M.tore.length)return M.tore;const o=[];for(let i=0;i<4;i++)o.push(SURV.tor(i));return o}
 function platz(x,y,ohne){const M=K3D.M;if(!M||!(x===x&&y===y))return'AUSSERHALB';if(x<RAND||y<RAND*.8||x>M.w-RAND||y>M.h-RAND*.8)return'AUSSERHALB';
  const h=K3D.hAt(x,y);for(const[dx,dy]of FUSS){const u=x+dx,v=y+dy;if(H3.bl(u,v,1e9))return'MAUER';if(M.rp[K3D.idx(u,v)]>=0)return'TREPPE';if(K3D.hAt(u,v)!==h)return'KANTE'}
  if(!H3.nav().reach[K3D.idx(x,y)])return'KEIN WEG';
  try{if(typeof LEBEN!=='undefined'&&LEBEN.offen&&LEBEN.offen(x,y))return'WASSER'}catch(e){}
  if(H3.objAt(x,y))return'KISTE';
  if(ka()){const g=SDARENA.fremd(x,y);if(g)return g}else
  for(const t of torListe()){const dx=x-t.x,dy=(y-t.y)*YS;if(Math.hypot(dx,dy)<TORA)return'VOR DEM TOR';const l=Math.hypot(t.dx||0,t.dy||0)||1,ux=(t.dx||0)/l,uy=(t.dy||0)/l,a=dx*ux+dy*uy;if(a>-20&&a<TORL&&Math.abs(dy*ux-dx*uy)<TORB)return'VOR DEM TOR'}
  for(const q of[M.haendler,Wv&&Wv.hdl?[Wv.hdl.x,Wv.hdl.y]:null])if(q&&Math.hypot(x-q[0],(y-q[1])*YS)<HAEA)return'HAENDLER';
  for(const s of ka()?SDARENA.starts():SURV.start())if(Math.hypot(x-s[0],(y-s[1])*YS)<STARTA)return'STARTPLATZ';
  for(const b of L())if(lebt(b)&&b!==ohne&&ab(b,{x,y})<ABST)return'ZU NAH AM BAU';
  return''}
 // Naechste Stelle um (x,y), an der gebaut werden darf, oder null
 function sucheFrei(x,y,R=120){if(!platz(x,y))return[x,y];for(let r=10;r<=R;r+=10)for(let i=0,n=Math.max(8,Math.round(r/5));i<n;i++){const a=i/n*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(!platz(u,v))return[Math.round(u),Math.round(v)]}return null}
 const meine=s=>L().filter(b=>b.o===s&&!b.tot);
 // Eigener Bau gleich neben dem Helden (zum Ausbauen)
 function nahBau(p){let b=null,bd=46;for(const q of L())if(q.o===p.slot&&lebt(q)){const d=ab(p,q);if(d<bd){bd=d;b=q}}return b}
 // ---------------------------------------------------------- HOST: bauen, ausbauen
 const nein=(p,v)=>{if(p)ev({k:'num',x:r1(p.x),y:r1(p.y-56),v,c:'#ff9090'})};
 let bid=0;
 function bauen(s,x,y,ty){const V=Wv,p=V&&V.P[s];if(!pause()||!p||p.gone||!TYP[ty])return false;x=Math.round(+x);y=Math.round(+y);
  const g=platz(x,y);if(g)return nein(p,'HIER NICHT: '+g),false;const zv=grenze(s,ty);if(zv)return nein(p,zv),false;const c=preis(ty);if((S().geld[s]|0)<c)return nein(p,'BRAUCHE '+c+'$'),false;
  S().geld[s]-=c;const T=TYP[ty],hp=T.hp,b={id:bid=Math.max(bid,...L().map(q=>q.id))+1,ty,lv:1,x,y,z:K3D.hAt(x,y),o:s,hp,maxhp:hp,cd:30,spT:90,aim:Math.atan2(K3D.M.h/2-y,K3D.M.w/2-x),sh:0,bl:BL,tot:0,bau:1,t:'bau',r:12,slot:s};
  if(ka()){const q=SDARENA.naechster(s,ty);Object.assign(b,{lv:q.lv,w1:q.w1,w2:q.w2,kf:q.kf});b.hp=b.maxhp=Math.round(hp*STU.hp[q.lv-1])}
  V.bau.push(b);ev({k:'ring',x:b.x,y:b.y,r:34,c:T.col});ev({k:'puff',x:b.x,y:b.y-10,c:'#d8c8a0',n:22});ev({k:'num',x:b.x,y:b.y-60,v:T.n+'!',c:T.col,b:true});ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 // w = Weg (Schluessel aus SUPG.WK). Er muss zur naechsten Stufe und zum ersten Weg passen, sonst passiert nichts. Der Host erkennt am Weg, was gemeint ist: ab Stufe 3 ohne Weg nur reparieren, mit Weg nur ausbauen. Stufe 3 auf 4: w ist der Weg, den der Bau schon hat
 const nur=(b,w)=>w===undefined&&b.lv>2?1:0;
 function ausbau(s,id,w){const V=Wv,p=V&&V.P[s],b=L().find(q=>q.id===id);if(!pause()||!p||p.gone||!b||b.o!==s)return false;const z=ausZiel(b,nur(b,w));if(!z)return false;if(z.voll)return nein(p,'VOLL AUSGEBAUT'),false;
  if(z.rep?w!==undefined:!SUPG.wege(b).includes(w))return false;
  if((S().geld[s]|0)<z.c)return nein(p,'BRAUCHE '+z.c+'$'),false;S().geld[s]-=z.c;
  if(z.rep){b.hp=b.maxhp;ev({k:'heal',x:b.x,y:b.y-24,c:'#ffd040'})}
  else{const D=SUPG.W[SUPG.zeig(b,w)];b.lv++;if(b.lv<4)b[b.lv>2?'w2':'w1']=w;b.maxhp=Math.round(TYP[b.ty].hp*STU.hp[b.lv-1]);b.hp=b.maxhp;b.bl=BL*.6;if(b.ty==='spawn')truppeNeu(b);
   ev({k:'num',x:b.x,y:b.y-78,v:D.n+'!',c:D.c,b:true});ev({k:'ring',x:b.x,y:b.y,r:34+b.lv*10,c:D.c});ev({k:'puff',x:b.x,y:b.y-20,c:D.c,n:26})}
  ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 // Kaserne ausgebaut: lebende Truppen wechseln gleich zur neuen Art und Stufe. Freie Plaetze fuellt die Kaserne beim Start der Welle
 function truppeNeu(b){const T=TRUPPEN.vonKas(b.id);if(!T.length)return;Wv.al=Wv.al.filter(a=>!T.includes(a));for(const a of T){ev({k:'puff',x:r1(a.x),y:r1(a.y-10),c:'#d8d0c0',n:8});TRUPPEN.spawn(b,null,a.sl)}}
 // ---------------------------------------------------------- WUNSCH (eigener Held, beim Gast an den Host)
 function wunschBau(x,y,ty){const V=Wv,s=mySlot(),p=V.P[s];if(!p||p.gone)return false;x=Math.round(x);y=Math.round(y);
  if(gast()){const ok=(S().geld[s]|0)>=preis(ty)&&!platz(x,y)&&!grenze(s,ty);sfx(ok?'select':'block');sendHost({t:'sbau',x,y,k:ty});return ok}if(!bauen(s,x,y,ty)){sfx('block');return false}return true}
 function wunschAus(b,w){const s=mySlot();if(!b)return false;if(gast()){const z=ausZiel(b,nur(b,w)),ok=!!z&&!z.voll&&(!z.rep||w===undefined)&&(S().geld[s]|0)>=z.c;sfx(ok?'select':'block');if(ok)sendHost(z.rep?{t:'saus',id:b.id}:{t:'saus',id:b.id,w});return ok}if(ausbau(s,b.id,w))return true;sfx('block');return false}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&(d.t==='sbau'||d.t==='saus')){if(an()){if(d.t==='sbau')bauen(slot,+d.x,+d.y,String(d.k));else ausbau(slot,d.id|0,typeof d.w==='string'?d.w:undefined)}return}h0(slot,d)}}
 // ---------------------------------------------------------- ZIELE DER MONSTER: Helden, Bauten, Truppen. Ein Monster greift einen Bau an, wenn er naeher ist als der naechste Held
 const ziele=()=>[...SURV.helden(),...L().filter(lebt),...TRUPPEN.alle()];
 function ziel(m){const h=SURV.naechster(m),K=typeof MON!=='undefined'&&MON.W&&MON.W[m.art];if(K&&K.art==='schuetze')return h;   // Schuetzen schiessen nur auf Helden (ihr Blitz trifft nur Helden)
  const hz=H3.hz(m),strafe=o=>Math.abs((o.z||0)-hz)>16?60:0;let b=h,bd=h?ab(m,h)+strafe(h):1e9;
  for(const o of L())if(lebt(o)){const d=ab(m,o)+strafe(o);if(d<bd){bd=d;b=o}}
  return TRUPPEN.ziel(m,bd)||b}
 // Schaden an Bau oder Truppe (Monster treffen ueber SURV.treffer)
 function trifft(m,t,dmg){if(Wv.phase!=='fight'||!(dmg>0))return 0;
  if(t.bau){if(!lebt(t))return 0;t.hp-=dmg;t.fl=6;ev({k:'num',x:r1(t.x),y:r1(t.y-50),v:'-'+Math.round(dmg),c:'#ffb060'});if(t.hp<=0)faellt(t);return dmg}
  return TRUPPEN.trifft(m,t,dmg)}
 function faellt(b){if(b.tot)return;b.tot=1;b.hp=0;b.down=b.gone=true;ev({k:'puff',x:r1(b.x),y:r1(b.y-14),c:'#9a9084',n:30});ev({k:'dust',x:r1(b.x),y:r1(b.y),d:1});ev({k:'dust',x:r1(b.x),y:r1(b.y),d:-1});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'});SURV.ev({a:'kaputt',x:r1(b.x),y:r1(b.y),ty:b.ty});
  ev({k:'num',x:r1(b.x),y:r1(b.y-70),v:TYP[b.ty].n+' ZERSTOERT',c:'#ff7060',b:true})}
 function haken(){if(SURV._bau)return;SURV._bau=1;SURV.ziele=ziele;SURV.ziel=ziel;const t0=SURV.treffer;SURV.treffer=function(m,p,dmg,o){if(p&&(p.bau||p.trp))return trifft(m,p,dmg);return t0(m,p,dmg,o)}}
 if(typeof SURV!=='undefined')haken();

 // ---------------------------------------------------------- KAMPF (Host, nach dem Weltschritt)
 // Treffer eines Baus oder einer Truppe auf ein Monster: ueber hitArena wie alle Attacken, Quelle q mit Besitzer o (Kill und Geld gehen an den Besitzer)
 const quelle=(b,x,y,o)=>b&&!b.tot?b:{x,y,o:b?b.o:o??-1,st:{},t:'bau',bau:1};
 function treffe(src,m,dmg,o){if(!m||!m.mon||m.act==='die'||!(m.hp>0))return 0;return hitArena(src,m,dmg,Object.assign({chain:true,sx:src.x,sy:src.y},o))}
 const schmied=b=>{const p=Wv.P[b.o];return p&&p.it?p.it.schmied|0:0};
 const kraft=b=>SUPG.werte(b).f*(1+.5*schmied(b)),weg=b=>b.w2||b.w1;   // Zahlen je Weg: SUPG.Z (survival_upgrade.js)
 // Wohin laeuft ein Monster gerade? Fuer den Vorhalt der Granaten
 function vorhalt(){for(const m of Wv.al){if(!SURV.lebt(m))continue;m.bvx=m.blx==null?0:m.x-m.blx;m.bvy=m.bly==null?0:m.y-m.bly;m.blx=m.x;m.bly=m.y}}
 function ziel1(b,R,min,extra){let n=null,nd=1e9;for(const m of Wv.al){if(!SURV.lebt(m)||m.act==='rise')continue;const d=ab(b,m);if(d>=R||min&&d<=min)continue;const w=d+(extra?extra(m):0);if(w<nd){nd=w;n=m}}return n}
 const SCHON={eis:m=>m.slow>20?45:0,gift:m=>m.gfT>60?45:0};   // EIS und GIFT nehmen lieber ein Monster, das noch nichts abbekommen hat
 const kopf=b=>b.z+[34,40,46,STUFE4.KOPF][(b.lv||1)-1];   // Hoehe der Schussluke
 // Ein Pfeil. zu = Winkel neben dem Ziel (Faecher), f = Anteil am Schaden. durch = so viele Monster trifft er, la = Lebensdauer (fliegt nach dem Ziel weiter)
 function pfeil(b,Z,t,zu,f=1){const T=TYP.arrow,w=weg(b),v=Z.v||7,dx=t.x-b.x,dy=(t.y-b.y)*YS,d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx)+zu,n=Math.max(4,Math.ceil(d/v)),tz=H3.hz(t);
  const q={t:'a_bpfeil',ty:'arrow',x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v/YS,age:0,r:n,col:Math.round(Math.max(18,kopf(b)-tz)),o:b.o,z:tz,k3:0,hs:[],d:T.dm(welle())*kraft(b)*f,bid:b.id,lv:b.lv,durch:Z.durch||1,la:Z.weit?Math.max(n+3,Math.ceil((T.reich+20)/v)):n+3};
  if(w)q.w=w;if(Z.gross)q.gross=1;if(b.lv>3)q.v4=1;Wv.proj.push(q)}
 function turm(b){const T=TYP.arrow,Z=SUPG.werte(b),t=ziel1(b,T.reich,0,SCHON[weg(b)]);if(!t)return;b.aim=Math.atan2((t.y-b.y)*YS,t.x-b.x);if(b.cd>0)return;
  for(const zu of Z.faecher||[0])pfeil(b,Z,t,zu);b.cd=Z.cd;b.sh=8;if(Z.rund&&dran(b,Z)){for(let i=0;i<Z.rund;i++)pfeil(b,Z.ring,t,(i+.5)/Z.rund*6.2832,Z.rf);ev({k:'ring',x:r1(b.x),y:r1(b.y),r:44,c:farbe('orkan')});ev({k:'sfx',s:'swing',x:r1(b.x),y:r1(b.y)})}ev({k:'sfx',s:'bogen',x:r1(b.x),y:r1(b.y)})}
 // STUFE 4: ist der besondere Schuss dran? Zaehlt je Bau mit
 const dran=(b,Z)=>{b.sn=(b.sn|0)+1;return b.sn%Z.jede===0};
 // DONNERTURM: der Treffer auf m springt auf die naechsten Monster (a_tfunke malt den Sprung, survival_truppen.js). GIFT springt mit
 function springt(q,m){const A=STUFE4.Z.donner,G=SUPG.Z[q.w]||{},L=[];for(const e of SURV.alle()){if(e===m||e.act==='rise')continue;const d=ab(m,e);if(d<A.sr)L.push([d,e])}L.sort((a,b)=>a[0]-b[0]);
  for(const[,e]of L.slice(0,A.sprung)){Wv.proj.push({t:'a_tfunke',x:m.x,y:m.y,vx:(e.x-m.x)/8,vy:(e.y-m.y)/8,age:0,r:8,col:0,o:q.o,z:K3D.hAt(m.x,m.y),k3:0,hs:[]});const n=treffe(ohneBau(m.x,m.y,q.o),e,q.d*A.sf,{brems:G.brems||0});if(n>0&&G.gift)vergifte(e,q.d*G.gift/2,G.gt,q.o)}
  if(L.length)ev({k:'sfx',s:'zap',x:r1(m.x),y:r1(m.y)})}
 // f = Anteil am Schaden, kl = nur der Einschlag, ohne Splitter und ohne Bodenflaeche
 function granate(b,Z,x,y,F,f=1,kl=0){const w=weg(b),q={t:'a_bgran',ty:'mortar',x:b.x,y:b.y,vx:(x-b.x)/F,vy:(y-b.y)/F,age:0,r:F,col:Z.kreis,o:b.o,z:b.z,k3:0,hs:[],d:TYP.mortar.dm(welle())*kraft(b)*f,bid:b.id,lv:b.lv};if(w)q.w=w;if(kl)q.kl=1;if(b.lv>3)q.v4=1;Wv.proj.push(q)}
 function moerser(b){const T=TYP.mortar,Z=SUPG.werte(b),t=ziel1(b,T.reich,T.min);if(!t)return;b.aim=Math.atan2((t.y-b.y)*YS,t.x-b.x);if(b.cd>0)return;const F=48,vor=(m,F)=>[m.x+(m.bvx||0)*F*.8,m.y+(m.bvy||0)*F*.8],[zx,zy]=vor(t,F);granate(b,Z,zx,zy,F);
  // DOPPEL: die zweite Granate faellt kurz danach, auf ein anderes Monster oder knapp daneben
  if(Z.zwei){const F2=F+9,t2=ziel1(b,T.reich,T.min,m=>m===t?1e6:ab(t,m)<Z.kreis*.6?60:0);if(t2&&t2!==t)granate(b,Z,...vor(t2,F2),F2);else{const a=b.aim+1.57;granate(b,Z,zx+Math.cos(a)*26,zy+Math.sin(a)*26/YS,F2)}}
  // SPERRFEUER: ein Ring aus Granaten um das Ziel, eine nach der anderen
  if(Z.salve&&dran(b,Z))for(let i=0;i<Z.salve;i++){const a=b.aim+i/Z.salve*6.2832;granate(b,Z,zx+Math.cos(a)*Z.sr,zy+Math.sin(a)*Z.sr/YS,F+8+i*4,Z.vf,1)}
  b.cd=Z.cd;b.sh=14;ev({k:'sfx',s:'moerser',x:r1(b.x),y:r1(b.y)});ev({k:'puff',x:r1(b.x),y:r1(b.y-30),c:'#a0a0a0',n:6})}
 // Kaserne: zum Start jeder Welle sind alle Plaetze voll (eine Truppe auf Stufe 1, sonst zwei). Faellt eine, kommt nach einem Takt die naechste. Arten, Verhalten und Kreis: survival_truppen.js
 function kaserne(b){if(S().phase==='pause'){b.voll=1;return}const n=TRUPPEN.zahl(b)-TRUPPEN.vonKas(b.id).length,takt=TYP.spawn.takt[b.lv-1]*(b.kf>1?1.5:1);if(n<1){b.voll=0;b.spT=takt;return}if(!b.voll&&--b.spT>0)return;
  let da=0;for(let i=b.voll?n:1;i>0;i--)if(TRUPPEN.spawn(b,null))da++;b.voll=0;b.spT=takt;if(!da)return;
  b.sh=20;ev({k:'ring',x:r1(b.x),y:r1(b.y),r:30,c:'#7dff9a'});ev({k:'sfx',s:'magic',x:r1(b.x),y:r1(b.y)})}
 function schritt(){const V=Wv;vorhalt();for(const b of V.bau){if(b.tot){b.tot++;continue}if(b.bl>0)b.bl--;if(b.sh>0)b.sh--;if(b.fl>0)b.fl--;if(b.cd>0)b.cd--;
   const n=schmied(b);if(n&&b.hp<b.maxhp)b.hp=Math.min(b.maxhp,b.hp+b.maxhp*.0004*n);
   if(b.ty==='arrow')turm(b);else if(b.ty==='mortar')moerser(b);else kaserne(b)}
  V.bau=V.bau.filter(b=>!b.tot||b.tot<TOT);gift();flaechen()}
 // GIFT: m.gfT Restbilder, m.gfD Schaden je halbe Sekunde, m.gfO Besitzer. Ein neuer Treffer verlaengert, der staerkere Wert gilt
 const TAKT=30,ohneBau=(x,y,o)=>({x,y,o,st:{},t:'bau',bau:1});
 function vergifte(m,d,t,o){if(m.act==='die'||!(m.hp>0))return;m.gfD=m.gfT>0?Math.max(m.gfD,d):d;m.gfT=t;m.gfO=o}
 function gift(){let da=false;for(const m of Wv.al)if(m.gfT>0){da=true;break}if(!da)return;for(const m of SURV.alle())if(m.gfT>0&&--m.gfT%TAKT===0){ev({k:'puff',x:r1(m.x),y:r1(m.y-14),c:'#8ae04a',n:4});treffe(ohneBau(m.x,m.y,m.gfO),m,m.gfD,{dt:true})}}
 // BODENFLAECHEN: Schaden alle TAKT Bilder, Eis bremst, solange ein Monster darin steht. Zwei Flaechen desselben Moersers zaehlen nicht doppelt. Nie gegen Helden oder Truppen
 let fid=0;const FA=['flamme','frost','inferno'],FMAX=3;
 function flaeche(q,Z){const V=Wv,F=Z.fl;V.bfl=V.bfl||[];const M=V.bfl.filter(f=>f.bid===q.bid);if(M.length>=FMAX){V.bfl.splice(V.bfl.indexOf(M[0]),1);ausbruch(M[0])}V.bfl.push({id:++fid,x:r1(q.x),y:r1(q.y),r:F.r,art:F.art,t:F.t,o:q.o,bid:q.bid,d:q.d*(F.d||0)*TAKT/60,z:K3D.hAt(q.x,q.y),...(q.v4?{v4:1,d0:q.d}:null)})}
 // VULKAN (Stufe 4): eine Flaeche bricht aus, wenn sie endet. Feuer schleudert Glut, Eis zerspringt und haelt alle kurz an
 function ausbruch(f){if(!f.v4||S().phase==='pause')return;const A=STUFE4.Z.vulkan,eis=f.art==='frost',c=farbe(f.art),src=ohneBau(f.x,f.y,f.o),w=f.id*1.3;
  for(const m of SURV.alle())if(m.act!=='rise'&&Math.hypot(m.x-f.x,(m.y-f.y)*YS)<f.r+A.ar+(m.r||9)*.5&&Math.abs(H3.hz(m)-f.z)<=16)treffe(src,m,f.d0*A.af,eis?{kb:2,st:A.st,sx:f.x,sy:f.y}:{kb:5,sx:f.x,sy:f.y});
  for(let i=0;i<A.brocken;i++){const a=w+i/A.brocken*6.2832,F=30;Wv.proj.push({t:'a_bgran',ty:'mortar',w:f.art,x:f.x,y:f.y,vx:Math.cos(a)*A.weite/F,vy:Math.sin(a)*A.weite/YS/F,age:0,r:F,col:A.bk,o:f.o,z:f.z-38,k3:0,hs:[],d:f.d0*A.bf,bid:f.bid,lv:4,kl:1,v4:1})}
  ev({k:'ring',x:f.x,y:f.y,r:f.r+A.ar,c});ev({k:'ring',x:f.x,y:f.y,r:f.r*.6,c:'#ffffff'});ev({k:'shake',v:3});ev({k:'sfx',s:eis?'freeze':'finalhit',x:f.x,y:f.y})}
 function flaechen(){const V=Wv;if(!V.bfl||!V.bfl.length)return;const takt=V.frame%TAKT===0,G=takt?new Set():null;   // ohne neue Liste je Flaeche: SURV.lebt prueft jede Flaeche neu
  for(const f of V.bfl){f.t--;const A=V.al,n=A.length;for(let i=0;i<n;i++){const m=A[i];if(!SURV.lebt(m)||m.act==='rise'||Math.hypot(m.x-f.x,(m.y-f.y)*YS)>=f.r+(m.r||9)*.5||Math.abs(H3.hz(m)-f.z)>16)continue;
    if(f.art==='frost')m.slow=Math.max(m.slow||0,10);else if(takt){const k=f.bid+':'+m.id;if(G.has(k))continue;G.add(k);treffe(ohneBau(m.x,m.y,f.o),m,f.d,{dt:true})}}}
  let aus=false;for(const f of V.bfl)if(f.t<=0){aus=true;ausbruch(f)}if(aus)V.bfl=V.bfl.filter(f=>f.t>0)}
 {const w0=H3.world;H3.world=function(){w0();const V=Wv;if(an()&&V.phase==='fight'&&V.bau&&!gast())schritt()}}

 // ---------------------------------------------------------- GESCHOSSE (a_-System der neuen Helden). Pfeil: r = Flugbilder, col = Start-Hoehe ueber dem Ziel. Granate: r = Flugbilder, col = Radius der Flaeche
 const farbe=(w,c='#ffe8a0')=>SUPG.W[w]?SUPG.W[w].c:c,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval,drehe}=AA;
  const wand=(q,h)=>K3D.solid(q.x,q.y)||K3D.hAt(q.x,q.y)>(q.z||0)+h;
  // Beruehrt das Geschoss gerade ein Monster, das es noch nicht getroffen hat? Meist nicht, dann braucht es weder Liste noch Bau
  const naht=(q,r)=>{for(const m of Wv.al)if(SURV.lebt(m)&&m.act!=='rise'&&!q.hs.includes(m.id)&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<(m.r||9)+r)return true;return false};
  UPD.a_bpfeil=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.la||k>q.r&&wand(q,14)){q.dead=true;return}if(!naht(q,q.gross?13:6))return;const b=L().find(x=>x.id===q.bid),Z=SUPG.Z[q.w]||{};
   for(const m of SURV.alle()){if(m.act==='rise'||q.hs.includes(m.id))continue;if(Math.hypot(m.x-q.x,(m.y-q.y)*YS)>=(m.r||9)+(q.gross?13:6))continue;q.hs.push(m.id);
    const n=treffe(quelle(b,q.x-q.vx*3,q.y-q.vy*3),m,q.d,{kb:Z.kb||0,brems:Z.brems||0});if(n>0&&Z.gift)vergifte(m,q.d*Z.gift/2,Z.gt,q.o);if(n>0&&q.v4&&q.hs.length===1&&b&&STUFE4.form(b)==='donner')springt(q,m);
    ev({k:'spark',x:r1(q.x),y:r1(q.y-14),c:farbe(q.w,'#ffe8a0')});if(q.w==='eis')ev({k:'puff',x:r1(m.x),y:r1(m.y-12),c:'#bfefff',n:5});if(q.gross)ev({k:'ring',x:r1(q.x),y:r1(q.y),r:20,c:farbe(q.w)});
    if(q.hs.length>=q.durch){q.dead=true;return}}};
  UPD.a_bgran=(q,o,k)=>{if(k<q.r){q.x+=q.vx;q.y+=q.vy;return}const b=L().find(x=>x.id===q.bid),R=q.col,src=quelle(b,q.x,q.y),Z=SUPG.Z[q.w]||{},c=farbe(q.w,'#ff8a30');
   for(const m of SURV.alle())if(m.act!=='rise'&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<R+(m.r||9))treffe(src,m,q.d,{kb:2,sx:q.x,sy:q.y});
   if(Z.fl&&!q.kl)flaeche(q,Z);
   if(Z.split&&!q.kl){const hs=[];for(let i=0;i<6;i++){const a=i/6*6.2832+.3,v=5.5;Wv.proj.push({t:'a_bsplit',ty:'mortar',w:q.w,x:q.x+Math.cos(a)*12,y:q.y+Math.sin(a)*12/YS,vx:Math.cos(a)*v,vy:Math.sin(a)*v/YS,age:0,r:12,col:0,o:q.o,z:K3D.hAt(q.x,q.y),k3:0,hs,d:q.d*Z.split,bid:q.bid})}}   // gemeinsame Liste hs: je Einschlag trifft ein Splitter jedes Monster nur einmal
   ev({k:'ring',x:r1(q.x),y:r1(q.y),r:R,c});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:R*.6,c:'#ffe080'});ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c,n:18});ev({k:'puff',x:r1(q.x),y:r1(q.y-12),c:'#3a3030',n:8});ev({k:'shake',v:2});ev({k:'sfx',s:q.w==='frost'?'freeze':'heavy',x:r1(q.x),y:r1(q.y)});q.dead=true};
  UPD.a_bsplit=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r||wand(q,8)){q.dead=true;return}if(!naht(q,5))return;const b=L().find(x=>x.id===q.bid);
   for(const m of SURV.alle()){if(m.act==='rise'||q.hs.includes(m.id)||Math.hypot(m.x-q.x,(m.y-q.y)*YS)>=(m.r||9)+5)continue;q.hs.push(m.id);treffe(quelle(b,q.x-q.vx*2,q.y-q.vy*2),m,q.d,{kb:1.5});ev({k:'spark',x:r1(q.x),y:r1(q.y-10),c:farbe(q.w)});q.dead=true;return}};
  // Tafelbilder, je Weg gefaerbt. effekte3d_bau.js kann sie durch 3D-Formen ersetzen
  const ph=(q,k)=>q.col+(14-q.col)*Math.min(1,k/Math.max(1,q.r));
  BILD.a_bpfeil={B:0,H:q=>q.gross?[36,36,Math.max(40,(q.col|0)+24),14]:[24,24,Math.max(30,(q.col|0)+14),10],h:(q,k)=>{const F=farbe(q.w);if(q.w&&typeof hdGlow==='function')hdGlow(q.x,q.y-ph(q,k),q.gross?26:13,rgb(F),.5,1);
   drehe(q,ph(q,k),c=>{if(q.gross)c.scale(1.9,1.9);if(q.w){c.globalAlpha*=.6;sline(c,2.4,F,-17,0,-9,0);c.globalAlpha/=.6}sline(c,q.w==='schwer'?4.6:3.4,OUT,-9,0,8,0);sline(c,q.w==='schwer'?2.8:1.6,q.w?F:'#c8a060',-9,0,8,0);poly(c,[{x:12,y:0},{x:6,y:-3},{x:6,y:3}],OUT);poly(c,[{x:11,y:0},{x:7,y:-1.8},{x:7,y:1.8}],q.w?shade(F,.55):'#e8f0f8');poly(c,[{x:-8,y:0},{x:-12,y:-3.4},{x:-10,y:0},{x:-12,y:3.4}],q.w?F:'#ff6050')})}};
  const gh=(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r));return 40*(1-u)+4+260*u*(1-u)};
  // ZIELKREISE sparen: der Vektor-Stift (vektor3d.js) fasst rund 17 volle Kreise. Laeuft er dreimal ueber, malt er sie bis zum Neuladen als Bildtafel, das kostet in jedem Bild Zeit.
  // Sind viele Granaten in der Luft (ueber KV, zurueck unter KZ), hat jeder Kreis nur noch NK Ecken (sieht gleich aus). Nebengranaten der Stufe 4 lassen die ruhende Fuellung weg, ab KR auch die wachsende. Der Rand bleibt immer. Nur Bild
  const KV=10,KZ=6,KR=20,NK=20,KP=new Map();let kT=-1,kW=null,kV=false;
  const kreisArt=q=>{if(kT!==tick||kW!==Wv){kT=tick;if(kW!==Wv)kV=false;kW=Wv;KP.clear();for(const p of Wv&&Wv.proj||[])if(p.t==='a_bgran')KP.set(p,KP.size);kV=KP.size>(kV?KZ:KV)}
   if(!kV)return 0;const n=KP.get(q);return n===undefined?0:n>=KR?3:q.kl?2:1};
  const eckig=(x,y,r,f,s,a,lw)=>{ctx.save();ctx.globalAlpha=clamp(a,0,1);ctx.beginPath();for(let i=0;i<NK;i++){const w=i/NK*6.2832,X=x+Math.cos(w)*r,Y=y+Math.sin(w)*r*.55;if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y)}ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke()}ctx.restore()};
  // Der Kreis haengt am ZIEL (AA.einschlag, arena3d.js legt ihn dort auf den Boden), darum ist er vom Abschuss an ganz zu sehen, auch auf einer anderen Ebene als die Granate. Unter der Granate bleibt nur ihr Schattenpunkt
  const ort=(q,k)=>[q.x+q.vx*(q.r-k),q.y+q.vy*(q.r-k)],punkt=q=>oval(q.x,q.y,5,'#000',null,.3);
  const zielkreis=(q,k,x,y)=>{const u=k/q.r,F=farbe(q.w,'#ff5030'),s=kreisArt(q);if(s){if(s<2)eckig(x,y,q.col,F,null,.1+.18*u);if(s<3)eckig(x,y,q.col*u,F,null,.22);eckig(x,y,q.col,null,F,.8,1.6);return}oval(x,y,q.col,F,null,.1+.18*u);oval(x,y,q.col*u,F,null,.22);oval(x,y,q.col,null,F,.8,1.6)};
  // Gast: online_weich.js schiebt den Ort weich weiter, das Alter springt in ganzen Schritten, das errechnete Ziel wackelt darum um 1 bis 2 Punkte. Der Kreis bleibt dort, wo er zuerst stand (bis 6 Punkte Abstand).
  // Im allerersten Bild einer Granate passen Ort und Alter noch nicht zusammen, darum erscheint er erst, wenn der naechste Schritt die Stelle bestaetigt
  const ZI=[],ruhig=(q,z)=>{if(NET.role!=='guest')return z;let b=null,bd=36;for(let i=ZI.length;i--;){const e=ZI[i];if(tick-e.t>6||tick<e.t){ZI.splice(i,1);continue}if(e.r!==q.r||e.c!==q.col||e.o!==q.o)continue;const d=(e.x-z[0])**2+(e.y-z[1])**2;if(d<bd){bd=d;b=e}}
   if(!b)ZI.push(b={x:z[0],y:z[1],r:q.r,c:q.col,o:q.o,t0:tick});b.t=tick;return b.t0===tick?null:[b.x,b.y]};
  {const e0=AA.einschlag;AA.einschlag=q=>{if(q.t!=='a_bgran')return e0(q);if(q.age>=q.r)return null;const k=q.age,z=ruhig(q,ort(q,k));if(!z)return null;const[x,y]=z;return{x,y,r:q.col,f:()=>zielkreis(q,k,x,y)}}}
  BILD.a_bgran={B:q=>kreisArt(q)?0:7,H:[18,18,120,8],
   b:(q,k)=>{if(k<q.r)punkt(q)},
   h:(q,k)=>{if(k>=q.r)return;const h=gh(q,k),x=q.x,y=q.y-h,F=farbe(q.w,'#ff8a30');if(q.w&&typeof hdGlow==='function')hdGlow(x,y,14,rgb(F),.45,1);circ(ctx,x,y,6.4,OUT);circ(ctx,x,y,5,q.w?shade(F,-.45):'#3a3a44');circ(ctx,x-1.6,y-1.8,1.8,'#9aa0b0');const s=Math.sin(k*.9)*1.4;poly(ctx,[{x:x+3,y:y-4},{x:x+5+s,y:y-11},{x:x+7,y:y-5}],F);circ(ctx,x+5,y-6,1.6,'#ffe080')}};
  BILD.a_bsplit={B:0,H:[14,14,26,6],h:(q,k)=>drehe(q,10,c=>{const F=farbe(q.w);c.globalAlpha*=Math.min(1,(q.r-k)/4+.3);sline(c,2,F,-11,0,-4,0);poly(c,[{x:8,y:0},{x:-4,y:-3.6},{x:-4,y:3.6}],OUT);poly(c,[{x:6.4,y:0},{x:-3,y:-2.2},{x:-3,y:2.2}],shade(F,.4))})};
  const sline=(c,w,f,x0,y0,x1,y1)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}}

 // ---------------------------------------------------------- RUNDENSTART (Host und Gast)
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);const V=Wv;if(V&&V.arena){V.bau=[];V.bfl=[];bid=fid=0;zu();UI.mz=0;UI.halt=null;if(V.srv)haken()}return r}}

 // ---------------------------------------------------------- BEDIENUNG (eigener Held): Knopf BAUEN (Taste B) oeffnet die Leiste, die Wahl macht einen Geist, Tipp/Klick setzt. Ausbau am eigenen Bau (Knopf, Taste E oder B)
 // UI.wahl: Leiste offen. UI.art: Geist aktiv (Art), gx/gy sein Ort, g der Grund, warum es dort nicht geht ('' = gruen). dir: letzte Laufrichtung. mz: die Maus hat sich bewegt
 // halt: Finger auf SETZEN/ZURUECK (solange steht der Held und die Kamera dreht nicht mit)
 const UI={wahl:0,art:null,gx:0,gy:0,g:'',t0:0,dir:0,px:0,py:0,mz:0,halt:null,wand:0};
 const offen=()=>!!(UI.wahl||UI.art)&&pause();
 const aktiv=()=>!!UI.art&&pause();
 const me=()=>Wv.P[mySlot()];
 // Bildschirm-Ort einer Stelle der Karte (3D) oder null
 const bild=(x,y,z)=>{if(typeof A3D==='undefined'||!A3D.on)return null;const q=A3D.toScreen(x,y,z);return q&&q.s>0?q:null};
 // Stelle der Karte unter einem Bildpunkt: die hoechste Stufe, deren Boden dort wirklich liegt (Galerien verdecken den Boden dahinter)
 function boden(sx,sy){if(typeof A3D==='undefined'||!A3D.on||!A3D.toBoden)return null;const LV=K3D.LV||32;for(let l=3;l>=0;l--){const q=A3D.toBoden(sx,sy,l*LV);if(q&&Math.abs(K3D.hAt(q[0],q[1])-l*LV)<2)return q}return A3D.toBoden(sx,sy,0)}
 function setzGeist(x,y){const M=K3D.M;UI.gx=clamp(x,4,M.w-4);UI.gy=clamp(y,4,M.h-4);const s=mySlot(),c=UI.art?preis(UI.art):0;
  UI.g=platz(UI.gx,UI.gy)||(UI.wand?'MAUER':'')||UI.art&&grenze(s,UI.art)||((S().geld[s]|0)<c?'BRAUCHE '+c+'$':'')}
 const geist=()=>aktiv()?{ty:UI.art,x:UI.gx,y:UI.gy,z:K3D.hAt(UI.gx,UI.gy),ok:!UI.g,o:mySlot()}:null;
 // Der Geist steht vor dem Helden in seiner letzten Laufrichtung. Wie weit, haengt an der Kamera: zur Seite VOR, auf sie zu VOR-23 (er steht vor dem Helden, nicht unter den Knoepfen).
 // Laeuft der Held von der Kamera weg, steht der Geist hinter ihm im Bild: dann so weit vorn, dass er ueber Kopf, Namen und Lebensbalken des Helden zu sehen ist (sicht, hoechstens VWEG).
 // Liegt davor eine Mauer oder eine hoehere Stufe, rueckt er an sie heran (nicht naeher als VMIN, von der Kamera weg nicht naeher als sicht).
 // Liegt die Mauer dann zwischen Held und Geist, ist er rot (MAUER), auch wenn dahinter Platz waere.
 const VOR=62,VMIN=30,VWEG=150;
 function sicht(p,ux,uy,z){const k=bild(p.x,p.y,z+50);if(!k)return 85;const oben=k.y-26;   // Oberkante von Name und Lebensbalken
  for(let d=60;d<VWEG;d+=5){const f=bild(p.x+ux*d,p.y+uy*d,z);if(!f||f.y<oben+12||Math.abs(f.x-k.x)>36)return d}return VWEG}
 function vorne(p){const ux=Math.cos(UI.dir),uy=Math.sin(UI.dir)/YS,z=K3D.hAt(p.x,p.y),a=bild(p.x,p.y,z),b=bild(p.x+ux*20,p.y+uy*20,z);let c=1;
  if(a&&b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l>.5)c=clamp(-dy/l,-1,1)}   // +1 von der Kamera weg, 0 zur Seite, -1 auf sie zu
  const weg=c>.25?sicht(p,ux,uy,z):0,soll=Math.max(weg,Math.round(VOR+23*Math.min(0,c))),min=Math.max(VMIN,weg);let d=soll,wand=0;
  for(let s=8;s<=soll+12;s+=4)if(H3.bl(p.x+ux*s,p.y+uy*s,z)){d=Math.max(min,Math.min(soll,s-14));wand=s<=d?1:0;break}
  return[p.x+ux*d,p.y+uy*d,wand]}
 function auf(){UI.wahl=1;UI.art=null;UI.t0=tick;sfx('select')}
 function zu(){UI.wahl=0;UI.art=null;UI.wand=0}
 // Von aussen (Haendler, Truppen-Kreis) zaehlt die Ausbau-Tafel mit
 const alleZu=()=>{zu();SUPG.zu()},belegt=()=>offen()||SUPG.offen();
 function waehle(ty){const p=me();if(!p||!TYP[ty])return;UI.wahl=0;UI.art=ty;UI.t0=tick;UI.halt=null;sfx('select');folge(p)}
 // Wohin der Geist gehoert: unter den Mauszeiger (sobald die Maus sich bewegt hat), sonst vor den Helden
 const maus=()=>!TOUCH.on&&UI.mz;
 function folge(p){if(maus()){UI.wand=0;const q=boden(mouse.x,mouse.y);if(q)return setzGeist(q[0],q[1]);return setzGeist(UI.gx,UI.gy)}const q=vorne(p);UI.wand=q[2];setzGeist(q[0],q[1])}
 // Setzen: gruen -> Wunsch an den Host (oder selbst bauen), rot -> Grund zeigen, Geist bleibt
 function setze(){if(!aktiv())return false;setzGeist(UI.gx,UI.gy);if(UI.g){nein0(UI.g.startsWith('BRAUCHE')||UI.g.startsWith('HOECHSTENS')?UI.g:'HIER NICHT: '+UI.g);return false}
  const ok=wunschBau(UI.gx,UI.gy,UI.art);if(ok||gast())zu();return ok}
 function bauKnopf(){const p=me();if(!p||p.gone||p.down)return;if(offen()||SUPG.offen())return alleZu();const b=nahBau(p);if(b){const z=ausZiel(b);if(z&&!z.voll)return SUPG.auf(b)}
  if(satt(mySlot()))return nein0(ka()?'ALLE TUERME STEHEN':'HOECHSTENS '+maxje()+' BAUTEN');auf()}
 const nein0=v=>{const p=me();sfx('block');if(p)ev({k:'num',x:r1(p.x),y:r1(p.y-56),v,c:'#ff9090'})};
 function knopfText(){if(offen()||SUPG.offen())return TOUCH.on?'ZU':'ZU [B]';const p=me(),b=p&&nahBau(p),z=b&&ausZiel(b);return z&&!z.voll?(z.rep?'REPARIEREN':TOUCH.on?'AUSBAU':'AUSBAU [E]'):TOUCH.on?'BAUEN':'BAUEN [B]'}
 const knopfDa=()=>{const p=me();if(!p||p.gone)return false;if(offen()||SUPG.offen())return true;const b=nahBau(p),z=b&&ausZiel(b);return!!(z&&!z.voll)||!satt(mySlot())};
 // Leiste mit den drei Arten (unten in der Mitte) und die Knoepfe, solange der Geist aktiv ist
 function wahlen(){const w=86,g=6,x0=W/2-(3*w+2*g)/2-24,y=160;return TK.map((ty,j)=>({ty,r:[x0+j*(w+g),y,w,48]})).concat([{zu:1,r:[x0+3*(w+g),y+8,44,32]}])}
 // Am Handy SETZEN rechts der Mitte (frei von SPEZIAL/ANGRIFF), ZURUECK links der Mitte (weit rechts vom Steuerkreis). Die Info-Zeile liegt darueber (zeichneGeist)
 function knoepfe(){const y=H-38;if(!TOUCH.on)return[{k:'zu',r:[W/2-40,y,80,26]}];return[{k:'zu',r:[W/2-96,y,76,26]},{k:'setz',r:[W/2+12,y,90,26]}]}
 const rIn=(q,r)=>q.x>=r[0]&&q.x<r[0]+r[2]&&q.y>=r[1]&&q.y<r[1]+r[3];
 const meinKnopf=q=>aktiv()&&knoepfe().some(k=>rIn(q,k.r))||!!UI.wahl&&pause()&&wahlen().some(w=>rIn(q,w.r));
 // Liegt der Bildpunkt auf einem Pause-Knopf von survival_hud.js (WEITER, BAUEN, HAENDLER)?
 const hudBei=q=>{if(typeof SHUD==='undefined'||!SHUD.knopfDa)return false;const mx=mouse.x,my=mouse.y;mouse.x=q.x;mouse.y=q.y;try{return!!SHUD.knopfDa()}finally{mouse.x=mx;mouse.y=my}};
 const hudKlick=()=>typeof SHUD!=='undefined'&&SHUD.knopfDa&&SHUD.knopfDa();
 function stepUI(){if(!an()||scene!=='arena')return;const p=me();if(!pause()||!p||p.gone){if(UI.wahl||UI.art)zu();return}
  if(typeof HAENDLER!=='undefined'&&HAENDLER.offen())return;
  if(Math.hypot(p.x-UI.px,p.y-UI.py)>.3)UI.dir=Math.atan2((p.y-UI.py)*YS,p.x-UI.px);else if(!UI.px)UI.dir=p.f<0?Math.PI:0;UI.px=p.x;UI.py=p.y;
  if(mouse.moved&&!TOUCH.on)UI.mz=1;
  if(TOUCH.bau||pressed.has('KeyB')){TOUCH.bau=false;bauKnopf();return}
  if(pressed.has('KeyE')&&!offen()&&!SUPG.offen()){const b=nahBau(p);if(b){pressed.delete('KeyE');SUPG.auf(b)}}
  if(UI.wahl){let j=-1;['Digit1','Digit2','Digit3'].forEach((k,n)=>{if(pressed.has(k))j=n});
   if(mouse.click&&!hudKlick()){for(const[n,w]of wahlen().entries())if(inR(...w.r)){j=w.zu?9:n;break}if(j<0&&tick-UI.t0>4)j=9;mouse.click=false}   // Tipp daneben schliesst
   if(j===9)zu();else if(j>=0){const g=grenze(mySlot(),TK[j]);if(g){nein0(g);if(satt(mySlot()))zu()}else waehle(TK[j])}return}
  if(!UI.art)return;
  folge(p);   // Geist: vor dem Helden (Finger, Tasten) oder unter dem Mauszeiger
  if(mouse.click&&!hudKlick()){mouse.click=false;const K=knoepfe().find(k=>inR(...k.r));if(K){if(K.k==='zu'){zu();sfx('select')}else setze();return}if(!TOUCH.on&&tick-UI.t0>2)setze()}   // Maus: Klick setzt. Finger: nur SETZEN setzt
  if(pressed.has('Enter')){pressed.delete('Enter');setze()}}   // Enter setzt (und ist dann nicht WEITER)
 {const s0=stepArena;stepArena=function(){stepUI();s0()}}
 // Finger auf SETZEN/ZURUECK: bis er losgelassen wird, gilt overlayUp (der Held steht, die Kamera dreht beim Verrutschen nicht mit, kamera_nah.js fragt overlayUp),
 // auch wenn der Bau schon steht und der Geist weg ist
 if(typeof cv!=='undefined'&&cv&&cv.addEventListener){
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&aktiv()&&scene==='arena'&&knoepfe().some(k=>rIn(cpos(e),k.r)))UI.halt=e.pointerId});
  const ende=e=>{if(e.pointerId===UI.halt)UI.halt=null};cv.addEventListener('pointerup',ende);cv.addEventListener('pointercancel',ende)}
 // Knopf BAUEN/AUSBAU in der Pause (survival_hud.js zeichnet ihn neben WEITER), ITEM-Knopf am Handy heisst im Survival BAUEN
 if(typeof SURV!=='undefined')SURV.pause.knoepfe.push({get n(){return knopfText()},da:knopfDa,kann:()=>true,los:bauKnopf});
 {const b0=btnLayout;btnLayout=function(){const L0=b0();if(scene==='arena'&&an())for(const b of L0)if(b.id==='build'){b.l=pause()&&(offen()||SUPG.offen())?'ZU':'BAUEN'}return L0};
  const t0=readTouch;readTouch=function(){if(scene==='arena'&&an()&&TOUCH.edge.has('build'))TOUCH.bau=true;return t0()}}
 // Leiste offen: am Handy gehoert jeder Tipp der Leiste (kein Steuerkreis, keine Kamera, der Held steht). Mit dem Geist laeuft der Held, nur die eigenen Knoepfe nehmen den Tipp
 {const o0=overlayUp;overlayUp=function(){return!!(scene==='arena'&&(UI.wahl&&pause()||UI.halt!=null&&pause()))||o0()}}
 // Ein Klick auf einen Pause-Knopf, auf SETZEN/ZURUECK oder (Maus) beim Setzen ist kein Angriff (arena_steuer.js fragt arEvoHit wie bei der Auswahl-Karte)
 {const e0=arEvoHit;arEvoHit=function(q){if(e0(q))return true;try{if(scene==='arena'&&an()&&pause()&&(hudBei(q)||meinKnopf(q)||aktiv()&&!TOUCH.on))return true}catch(e){}return false}}
 // ---------------------------------------------------------- ZEICHNEN (2D ueber dem 3D-Bild)
 // Kleines Bild eines Baus fuer Menue und Knoepfe
 function ikon(ty,x,y,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);const P=(a,c)=>poly(ctx,a.map(([u,v])=>({x:u,y:v})),c);
  if(ty==='arrow'){P([[-7,9],[7,9],[6,-6],[-6,-6]],OUT);P([[-5.6,8],[5.6,8],[4.8,-5],[-4.8,-5]],'#b8b0a0');rc(ctx,-2,2,3,7,'#8a8070');for(const u of[-6,-2,2,6]){rc(ctx,u,-8,3.4,4.4,OUT);rc(ctx,u,-8,2.2,3.2,'#d0c8b8')}
   ctx.strokeStyle='#6a4a2a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,-14,6,Math.PI*1.1,Math.PI*1.9);ctx.stroke();Lp(ctx,{x:-5,y:-16},{x:5,y:-16},.8,'#f0e8d0');Lp(ctx,{x:0,y:-16},{x:0,y:-22},1.4,'#e8f0f8')}
  else if(ty==='mortar'){P([[-9,9],[9,9],[8,1],[-8,1]],OUT);P([[-8,8],[8,8],[7,2],[-7,2]],'#8a7a66');ctx.save();ctx.translate(0,1);ctx.rotate(-.7);rc(ctx,0,-6,9,15,OUT);rc(ctx,0,-6,7,13,'#4a4e5a');rc(ctx,0,-12,9,3,'#d4a030');ctx.restore();circ(ctx,6,-12,2.4,'#ff8a30')}
  else{for(const u of[-11,-8,8,11])P([[u-1.4,9],[u+1.4,9],[u+1.4,0],[u,-2.4],[u-1.4,0]],'#8a5a30');P([[-9,9],[9,9],[0,-12]],OUT);P([[-7.6,8],[7.6,8],[0,-10]],'#e8d8b0');P([[-2.6,8],[2.6,8],[0,1]],'#3a2a1a');Lp(ctx,{x:0,y:-10},{x:0,y:-19},1.2,'#5a3a1e');P([[0,-19],[7,-16.5],[0,-14]],'#7dff9a')}   // Holz-Zeltkaserne
  ctx.restore()}
 // Leiste: drei Arten mit Preis, dazu ZU
 function zeichneWahl(){const p=me();if(!UI.wahl||!pause()||!p)return;const W2=wahlen(),g=(S().geld[mySlot()]|0),u=Math.min(1,(tick-UI.t0)/8),r0=W2[0].r,r2=W2[3].r;
  ctx.save();ctx.globalAlpha=u;ST.tafel(r0[0]-8,r0[1]-20,r2[0]+r2[2]-r0[0]+16,r0[3]+28,{c:'#c8a050'});txt(ka()?'WAS AUFSTELLEN? - NOCH '+SDARENA.rest(mySlot()):'WAS BAUEN? - '+meine(mySlot()).length+'/'+maxje()+' BAUTEN',r0[0],r0[1]-15,6,'#ffe9a0','left',null);
  W2.forEach((w,j)=>{const[x,y,ww,hh]=w.r;if(w.zu){ST.knopf(x,y,ww,hh,'ZU',{art:'norm',g:7});return}const T=TYP[w.ty],c=preis(w.ty),sv=grenze(mySlot(),w.ty),ok=g>=c&&!sv,hv=inR(x,y,ww,hh)&&!TOUCH.on;
   ctx.fillStyle=hv?'#f0d080':ok?T.col:'#5a4a40';HUDK.pfad(x-1.5,y-1.5,ww+3,hh+3,6);ctx.fill();ctx.fillStyle=ok?'#1c2430':'#1a1414';HUDK.pfad(x,y,ww,hh,5);ctx.fill();ikon(w.ty,x+16,y+24,1.1);
   txt(T.n,x+31,y+5,6,'#ffffff','left',null);txt(ka()?T.d:sv?'MAX '+SZAHL.JE:T.d,x+31,y+17,6,'#b8c8d0','left',null);ctx.fillStyle=ok?'#4a3a10':'#3a1414';HUDK.pfad(x+30,y+30,ww-34,13,4);ctx.fill();txt((TOUCH.on?'':(j+1)+'  ')+(ka()?'x'+SDARENA.rest(mySlot(),w.ty):c+'$'),x+30+(ww-34)/2,y+33,7,ok?'#ffd040':'#ff8080','center',null)});ctx.restore()}
 // Geist (das 3D-Bild malt bauten3d.js): Reichweite als gestrichelter Kreis am Boden, Grund ueber dem roten Geist, unten Name, Preis, Hinweis und die Knoepfe
 function zeichneGeist(){const G=geist();if(!G)return;const T=TYP[G.ty],col=G.ok?'#7dff9a':'#ff6a5a',u=Math.min(1,(tick-UI.t0)/6);ctx.save();ctx.globalAlpha=u;
  const R=T.reich||34,P=[];for(let i=0;i<=40;i++){const a=i/40*6.2832,s=bild(G.x+Math.cos(a)*R,G.y+Math.sin(a)*R/YS,G.z+1);if(s)P.push(s)}
  if(P.length>20){ctx.strokeStyle=col;ctx.globalAlpha=u*.55;ctx.lineWidth=1.4;ctx.setLineDash([5,4]);ctx.lineDashOffset=-tick*.3;ctx.beginPath();P.forEach((s,i)=>i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=u}
  const grund=G.ok?'':UI.g.startsWith('BRAUCHE')||UI.g.startsWith('HOECHSTENS')?UI.g:'HIER NICHT: '+UI.g;
  const s=bild(G.x,G.y,G.z+66);if(s&&grund){const w=Math.max(70,grund.length*5+14),y=Math.max(40,s.y);HUDK.platte(s.x-w/2,y-9,w,14,{f:'#3a1414',r:7,rand:'#ff6a5a'});txt(grund,s.x,y-6,6,'#ffd0c8','center',null)}
  const hint=grund||(!TOUCH.on?(maus()?'KLICK SETZT - B ZURUECK':'LAUFEN - ENTER SETZT - B ZURUECK'):'LAUFEN - DANN SETZEN'),
   c=preis(G.ty),ok=(S().geld[mySlot()]|0)>=c,y=H-64,w=Math.max(196,hint.length*5+100),x0=W/2-w/2;
  HUDK.platte(x0,y-2,w,20,{f:'rgba(10,16,24,.86)',r:9,rand:col});ikon(G.ty,x0+13,y+9,.7);txt(T.n,x0+25,y+1,6,'#ffffff','left',null);txt(ka()?'NOCH '+SDARENA.rest(mySlot(),G.ty):c+'$',x0+25,y+9,6,ok?'#ffd040':'#ff8080','left',null);
  Lp(ctx,{x:x0+88,y:y+2},{x:x0+88,y:y+15},1,'rgba(255,255,255,.18)');txt(hint,x0+88+(w-88)/2,y+5,6,grund?'#ffb0a0':'#ffe9a0','center',null);
  for(const k of knoepfe()){const[x,yy,ww,hh]=k.r;if(k.k==='zu')ST.knopf(x,yy,ww,hh,'ZURUECK',{art:'norm',g:7});else ST.knopf(x,yy,ww,hh,'SETZEN',{art:G.ok?'gruen':'aus',g:8})}
  ctx.restore()}
 // Ueber eigenen Bauten in der Pause: was der Ausbau kostet (nur der naechste Bau beim Helden)
 function zeichneSchild(){const p=me();if(!pause()||!p||belegt())return;const b=nahBau(p);const z=b&&ausZiel(b);if(!z||z.voll)return;const s=bild(b.x,b.y,b.z+[62,70,80,STUFE4.SCHILD-(b.ty==='spawn'?16:0)][b.lv-1]);if(!s)return;const ok=(S().geld[mySlot()]|0)>=z.c,t=(TOUCH.on?'':'E ')+(z.rep?'REP.':'AUSBAU')+' '+z.c+'$',B=t.length*6+12;
  HUDK.platte(s.x-B/2,s.y-8,B,13,{f:ok?'#4a3a10':'#3a1414',r:6,rand:ok?'#f0d080':'#7a4a4a'});txt(t,s.x,s.y-5,6,ok?'#ffe9a0':'#c07a7a','center',null)}
 // Hinweis in der ersten Pause, solange niemand gebaut hat
 function hinweis(){const s=S();if(ka())return;if(!pause()||belegt()||s.welle<1&&typeof EIN!=='undefined'&&EIN.frisch()||typeof HAENDLER!=='undefined'&&HAENDLER.offen())return;const mein=meine(mySlot()).find(b=>SUPG.wege(b).length&&(s.geld[mySlot()]|0)>=ausZiel(b,0).c),neu=mein&&!SUPG.gesehen();if(!neu&&(L().length||s.welle>2))return;const a=.6+.4*Math.sin(tick*.12);ctx.save();ctx.globalAlpha=a;ANZ.zeile(neu?(TOUCH.on?'TIPPE AUF DEINEN BAU = AUSBAUEN':'KLICKE AUF DEINEN BAU ODER E = AUSBAUEN'):TOUCH.on?'TIPPE AUF BAUEN - DU KANNST UEBERALL BAUEN':'DRUECKE B ZUM BAUEN - UEBERALL WO PLATZ IST',W/2,H-76,300,'#ffe9a0');ctx.restore()}
 // Ersatz fuer die 3D-Bilder der Bodenflaechen: ein schlichter Kreis in der Farbe des Wegs
 function zeichneFlaechen(){if(BAU.bfl3d||!Wv.bfl)return;for(const f of Wv.bfl){const P=[],z=K3D.hAt(f.x,f.y)+1;for(let i=0;i<24;i++){const a=i/24*6.2832,q=bild(f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r/YS,z);if(!q)break;P.push(q)}if(P.length<24)continue;const c=farbe(f.art);ctx.save();ctx.globalAlpha*=Math.min(1,f.t/30)*.22;poly(ctx,P,c);ctx.globalAlpha*=3;ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.stroke();ctx.restore()}}
 const malen=()=>{zeichneFlaechen();if(typeof SCHLAG!=='undefined'&&SCHLAG.an())return;zeichneSchild();hinweis();zeichneWahl();zeichneGeist()};   // LETZTER SCHLAG (survival_schlag.js): waehrend der Szene keine Schilder und Hinweise
 {const d0=drawArena;drawArena=function(){const r=d0();const V=Wv;if(V&&V.srv&&scene==='arena'&&typeof A3D!=='undefined'&&A3D.on&&V.phase==='fight'){try{malen()}catch(e){console.error('BAU zeichnen',e)}}return r}}

 // ---------------------------------------------------------- ONLINE: Bauten im Schnappschuss. sb = [[id,ty,lv,x,y,hp,maxhp,o,aim,sh,bl,tot,fl,w1,w2], ...] (w1, w2 = Stelle in SUPG.WK, -1 leer)
 // sf = Bodenflaechen [[id,x,y,r,Stelle in FA,t], ...]. sw = Wege der Geschosse, flach: Stelle in proj, Stelle in SUPG.WK (+32 = gross, +64 = Stufe 4), ...
 const GT={a_bpfeil:'arrow',a_bgran:'mortar',a_bsplit:'mortar'};
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.srv&&Wv.bau)o.sb=Wv.bau.map(b=>[b.id,TK.indexOf(b.ty),b.lv,Math.round(b.x),Math.round(b.y),Math.ceil(b.hp),b.maxhp,b.o,Math.round(b.aim*20),b.sh|0,b.bl|0,b.tot|0,b.fl|0,SUPG.WK.indexOf(b.w1),SUPG.WK.indexOf(b.w2)]);
   if(o&&o.t==='as'&&Wv&&Wv.srv){if(Wv.bfl&&Wv.bfl.length)o.sf=Wv.bfl.map(f=>[f.id,Math.round(f.x),Math.round(f.y),f.r,FA.indexOf(f.art),f.t]);const W=[];Wv.proj.forEach((q,i)=>{if(q.w&&GT[q.t])W.push(i,SUPG.WK.indexOf(q.w)+(q.gross?32:0)+(q.v4?64:0))});if(W.length)o.sw=W}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena)return;
   if(V.srv){V.bfl=(d.sf||[]).map(f=>({id:f[0],x:f[1],y:f[2],r:f[3],art:FA[f[4]],t:f[5]}));for(const q of V.proj)if(GT[q.t])q.ty=GT[q.t];const W=d.sw||[];for(let i=0;i<W.length;i+=2){const q=V.proj[W[i]];if(q){q.w=SUPG.WK[W[i+1]&31];if(W[i+1]&32)q.gross=1;if(W[i+1]&64)q.v4=1}}}
   if(!d.sb)return;const alt=new Map((V.bau||[]).map(b=>[b.id,b]));
   V.bau=d.sb.map(a=>{const b=alt.get(a[0])||{bau:1,t:'bau',r:12};return Object.assign(b,{id:a[0],ty:TK[a[1]],lv:a[2],x:a[3],y:a[4],z:K3D.hAt(a[3],a[4]),hp:a[5],maxhp:a[6],o:a[7],slot:a[7],aim:a[8]/20,sh:a[9],bl:a[10],tot:a[11],fl:a[12],w1:SUPG.WK[a[13]],w2:SUPG.WK[a[14]],down:!!a[11],gone:!!a[11]})})}}
 return{malen,TYP,TK,STU,SN,MAXJE,BL,TOT,ABST,TORA,platz,sucheFrei,meine,preis,ausZiel,nahBau,bauen,ausbau,wunschAus,FA,flaeche,vergifte,ziel,ziele,trifft,schritt,ikon,UI,offen:belegt,aktiv,auf,zu:alleZu,hudBei,waehle,geist,setzGeist,setze,wahlen,knoepfe,bild,boden,an,pause,lebt,kopf,vorne,VOR,VMIN,VWEG}})();
