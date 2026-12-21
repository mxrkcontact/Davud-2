// Fallen Thrones - SURVIVAL: BAUTEN (Chat BAUTEN, Runde 3 BAUPLATZ). Frei bauen in der Pause ueberall, wo Platz ist, Ausbau in drei Stufen, Bauten im Kampf, Truppen der Kaserne. Nur 3D.
// Regel rechnet nur der Host. Gaeste schicken Wuensche ({t:'sbau',x,y,k} bauen, {t:'saus',id} ausbauen) und sehen die Bauten im Schnappschuss (Feld sb mit x,y je Bau).
// Bauten stehen in Wv.bau (eigene Liste, nicht V.tw): {id,ty,lv,x,y,z,o,hp,maxhp,cd,spT,aim,sh,bl,tot,bau:1}. Sie sind Ziele fuer Monster ueber SURV.ziel(m) (MON nimmt es fuer die Zielwahl).
// Geschosse sind a_-Geschosse (a_bpfeil, a_bgran) im System der neuen Helden (AA.UPD/AA.BILD): sie stehen im Schnappschuss, Gaeste sehen sie. Truppen sind Eintraege in Wv.al (trp:1, Besitzer bes).
// Bild der Bauten und des Geistes: bauten3d.js. Haendler: survival_handel.js. Zahlen sind Startwerte (kein Balance-Test).
// Bauen: Knopf BAUEN (Taste B) -> Leiste mit Turm, Moerser, Kaserne -> ein Geist des Gebaeudes zeigt gruen (Platz geht) oder rot (mit Grund). Regeln in platz().
// Am Handy (P1c): der Geist steht vor dem Helden in Laufrichtung, man laeuft mit dem Steuerkreis und tippt SETZEN. Vor einer Mauer rueckt er an den Helden heran (rot mit Grund).
// Mit der Maus folgt der Geist dem Zeiger, ein Klick setzt (bevor die Maus sich bewegt: vor dem Helden). Enter setzt, B bricht ab.
// =====================================================================================
const BAU=(()=>{
 const YS=1.25,MAXJE=4,BL=40,TOT=70;
 // ---------------------------------------------------------- WERTE. c Grundpreis wie TWD in wellen.js, hp x3 wie die Monster gegenueber den Wellen, reich Reichweite, cd Takt in Bildern
 const TYP={arrow:{n:'BOGENTURM',c:30,hp:510,reich:175,cd:36,col:'#d4b050',d:'PFEILE',dm:w=>(9+w*1.3)*3},
  mortar:{n:'MOERSER',c:50,hp:600,reich:215,min:30,cd:105,col:'#ff8a30',d:'GRANATEN',dm:w=>(18+w*2.2)*3,kreis:[34,42,52]},
  spawn:{n:'KASERNE',c:90,hp:660,takt:[1200,1080,960],col:'#7dff9a',d:'TRUPPEN'}};
 const TK=['arrow','mortar','spawn'],STU={dm:[1,1.75,2.9],hp:[1,1.7,2.7],pf:[1,2,3]},SN=['','I','II','III'];
 // Truppen der Kaserne (Figuren skel und knight aus helden3d_k.js): Leben, Schaden, Tempo, Reichweite
 const TR={skel:{hp:150,dm:16,sp:1,reich:20,n:3},knight:{hp:300,dm:30,sp:.85,reich:24,n:2}},TRMAX=6,TRLEB=60*60;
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
 const preis=ty=>rnd_(TYP[ty].c*pb(welle()));
 // Was kann man an diesem Bau tun? Stufe hoch, auf Stufe 3 reparieren
 function ausZiel(b){if(!lebt(b))return null;const lv=b.lv||1,T=TYP[b.ty];if(lv<3)return{b,c:rnd_(T.c*pst[lv]*pb(welle())),l:'AUSBAU '+SN[lv+1]};if(b.hp<b.maxhp*.9)return{b,c:rnd_(T.c*.8*pb(welle())),l:'REPARIEREN',rep:1};return{b,c:0,l:'VOLL',voll:1}}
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
  for(const t of torListe()){const dx=x-t.x,dy=(y-t.y)*YS;if(Math.hypot(dx,dy)<TORA)return'VOR DEM TOR';const l=Math.hypot(t.dx||0,t.dy||0)||1,ux=(t.dx||0)/l,uy=(t.dy||0)/l,a=dx*ux+dy*uy;if(a>-20&&a<TORL&&Math.abs(dy*ux-dx*uy)<TORB)return'VOR DEM TOR'}
  for(const q of[M.haendler,Wv&&Wv.hdl?[Wv.hdl.x,Wv.hdl.y]:null])if(q&&Math.hypot(x-q[0],(y-q[1])*YS)<HAEA)return'HAENDLER';
  for(const s of SURV.start())if(Math.hypot(x-s[0],(y-s[1])*YS)<STARTA)return'STARTPLATZ';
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
  const g=platz(x,y);if(g)return nein(p,'HIER NICHT: '+g),false;if(meine(s).length>=MAXJE)return nein(p,'HOECHSTENS '+MAXJE+' BAUTEN'),false;const c=preis(ty);if((S().geld[s]|0)<c)return nein(p,'BRAUCHE '+c+'$'),false;
  S().geld[s]-=c;const T=TYP[ty],hp=T.hp,b={id:++bid,ty,lv:1,x,y,z:K3D.hAt(x,y),o:s,hp,maxhp:hp,cd:30,spT:90,aim:Math.atan2(K3D.M.h/2-y,K3D.M.w/2-x),sh:0,bl:BL,tot:0,bau:1,t:'bau',r:12,slot:s};
  V.bau.push(b);ev({k:'ring',x:b.x,y:b.y,r:34,c:T.col});ev({k:'puff',x:b.x,y:b.y-10,c:'#d8c8a0',n:22});ev({k:'num',x:b.x,y:b.y-60,v:T.n+'!',c:T.col,b:true});ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 function ausbau(s,id){const V=Wv,p=V&&V.P[s],b=L().find(q=>q.id===id);if(!pause()||!p||p.gone||!b||b.o!==s)return false;const z=ausZiel(b);if(!z||z.voll)return nein(p,'VOLL AUSGEBAUT'),false;
  if((S().geld[s]|0)<z.c)return nein(p,'BRAUCHE '+z.c+'$'),false;S().geld[s]-=z.c;
  if(z.rep){b.hp=b.maxhp;ev({k:'heal',x:b.x,y:b.y-24,c:'#ffd040'})}
  else{b.lv++;b.maxhp=Math.round(TYP[b.ty].hp*STU.hp[b.lv-1]);b.hp=b.maxhp;b.bl=BL*.6;ev({k:'num',x:b.x,y:b.y-78,v:'STUFE '+SN[b.lv]+'!',c:'#ffd040',b:true});ev({k:'ring',x:b.x,y:b.y,r:34+b.lv*10,c:'#ffd040'});ev({k:'puff',x:b.x,y:b.y-20,c:'#ffe080',n:26})}
  ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 // ---------------------------------------------------------- WUNSCH (eigener Held, beim Gast an den Host)
 function wunschBau(x,y,ty){const V=Wv,s=mySlot(),p=V.P[s];if(!p||p.gone)return false;x=Math.round(x);y=Math.round(y);
  if(gast()){const ok=(S().geld[s]|0)>=preis(ty)&&!platz(x,y)&&meine(s).length<MAXJE;sfx(ok?'select':'block');sendHost({t:'sbau',x,y,k:ty});return ok}if(!bauen(s,x,y,ty)){sfx('block');return false}return true}
 function wunschAus(b){const s=mySlot();if(!b)return;if(gast()){const z=ausZiel(b);sfx(z&&!z.voll&&(S().geld[s]|0)>=z.c?'select':'block');sendHost({t:'saus',id:b.id})}else if(!ausbau(s,b.id))sfx('block')}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&(d.t==='sbau'||d.t==='saus')){if(an()){if(d.t==='sbau')bauen(slot,+d.x,+d.y,String(d.k));else ausbau(slot,d.id|0)}return}h0(slot,d)}}
 // ---------------------------------------------------------- ZIELE DER MONSTER: Helden, Bauten, Truppen. Ein Monster greift einen Bau an, wenn er naeher ist als der naechste Held
 const truppen=()=>Wv.al.filter(a=>a.trp&&!a.down&&a.act!=='die'&&a.act!=='rise'&&a.hp>0);
 const ziele=()=>[...SURV.helden(),...L().filter(lebt),...truppen()];
 function ziel(m){const h=SURV.naechster(m),K=typeof MON!=='undefined'&&MON.W&&MON.W[m.art];if(K&&K.art==='schuetze')return h;   // Schuetzen schiessen nur auf Helden (ihr Blitz trifft nur Helden)
  const hz=H3.hz(m),strafe=o=>Math.abs((o.z||0)-hz)>16?60:0;let b=h,bd=h?ab(m,h)+strafe(h):1e9;
  for(const o of L())if(lebt(o)){const d=ab(m,o)+strafe(o);if(d<bd){bd=d;b=o}}
  for(const a of Wv.al)if(a.trp&&!a.down&&a.act!=='die'&&a.act!=='rise'&&a.hp>0){const d=ab(m,a)+strafe(a);if(d<bd){bd=d;b=a}}return b}
 // Schaden an Bau oder Truppe (Monster treffen ueber SURV.treffer)
 function trifft(m,t,dmg){if(Wv.phase!=='fight'||!(dmg>0))return 0;
  if(t.bau){if(!lebt(t))return 0;t.hp-=dmg;t.fl=6;ev({k:'num',x:r1(t.x),y:r1(t.y-50),v:'-'+Math.round(dmg),c:'#ffb060'});if(t.hp<=0)faellt(t);return dmg}
  if(t.down||t.act==='die')return 0;t.hp-=dmg;t.flash=5;if(t.hp<=0)stirb(t);return dmg}
 function faellt(b){if(b.tot)return;b.tot=1;b.hp=0;b.down=b.gone=true;ev({k:'puff',x:r1(b.x),y:r1(b.y-14),c:'#9a9084',n:30});ev({k:'dust',x:r1(b.x),y:r1(b.y),d:1});ev({k:'dust',x:r1(b.x),y:r1(b.y),d:-1});ev({k:'shake',v:4});ev({k:'sfx',s:'heavy'});SURV.ev({a:'kaputt',x:r1(b.x),y:r1(b.y),ty:b.ty});
  ev({k:'num',x:r1(b.x),y:r1(b.y-70),v:TYP[b.ty].n+' ZERSTOERT',c:'#ff7060',b:true})}
 function stirb(a){a.act='die';a.at=0;a.down=true;a.hp=0;ev({k:'puff',x:r1(a.x),y:r1(a.y-10),c:'#d8d0c0',n:10})}
 function haken(){if(SURV._bau)return;SURV._bau=1;SURV.ziele=ziele;SURV.ziel=ziel;const t0=SURV.treffer;SURV.treffer=function(m,p,dmg,o){if(p&&(p.bau||p.trp))return trifft(m,p,dmg);return t0(m,p,dmg,o)}}
 if(typeof SURV!=='undefined')haken();

 // ---------------------------------------------------------- KAMPF (Host, nach dem Weltschritt)
 // Treffer eines Baus oder einer Truppe auf ein Monster: ueber hitArena wie alle Attacken, Quelle q mit Besitzer o (Kill und Geld gehen an den Besitzer)
 const quelle=(b,x,y,o)=>b&&!b.tot?b:{x,y,o:b?b.o:o??-1,st:{},t:'bau',bau:1};
 function treffe(src,m,dmg,o){if(!m||!m.mon||m.act==='die'||!(m.hp>0))return 0;return hitArena(src,m,dmg,Object.assign({chain:true,sx:src.x,sy:src.y},o))}
 const schmied=b=>{const p=Wv.P[b.o];return p&&p.it?p.it.schmied|0:0};
 const kraft=b=>STU.dm[(b.lv||1)-1]*(1+.5*schmied(b));
 // Wohin laeuft ein Monster gerade? Fuer den Vorhalt der Granaten
 function vorhalt(){for(const m of SURV.alle()){m.bvx=m.blx==null?0:m.x-m.blx;m.bvy=m.bly==null?0:m.y-m.bly;m.blx=m.x;m.bly=m.y}}
 function ziel1(b,R,min){let n=null,nd=R;for(const m of SURV.alle()){if(m.act==='rise')continue;const d=ab(b,m);if(d<nd&&(!min||d>min)){nd=d;n=m}}return n}
 const kopf=b=>b.z+[34,40,46][(b.lv||1)-1];   // Hoehe der Schussluke
 function turm(b){const T=TYP.arrow,t=ziel1(b,T.reich);if(!t)return;b.aim=Math.atan2((t.y-b.y)*YS,t.x-b.x);if(b.cd>0)return;
  const Z=[t];if(b.lv>1)for(const m of SURV.alle())if(Z.length<STU.pf[b.lv-1]&&m!==t&&m.act!=='rise'&&ab(b,m)<T.reich+10)Z.push(m);
  const dm=T.dm(welle())*kraft(b)/(b.lv>1?1+(b.lv-1)*.45:1);
  for(const m of Z){const dx=m.x-b.x,dy=(m.y-b.y)*YS,d=Math.hypot(dx,dy)||1,v=7,n=Math.max(4,Math.ceil(d/v)),tz=H3.hz(m);
   Wv.proj.push({t:'a_bpfeil',x:b.x,y:b.y,vx:dx/d*v,vy:dy/d*v/YS,age:0,r:n,col:Math.round(Math.max(18,kopf(b)-tz)),o:b.o,z:tz,k3:0,hs:[],d:dm,bid:b.id,lv:b.lv})}
  b.cd=T.cd;b.sh=8;ev({k:'sfx',s:'bogen',x:r1(b.x),y:r1(b.y)})}
 function moerser(b){const T=TYP.mortar,t=ziel1(b,T.reich,T.min);if(!t)return;b.aim=Math.atan2((t.y-b.y)*YS,t.x-b.x);if(b.cd>0)return;const F=48,zx=t.x+(t.bvx||0)*F*.8,zy=t.y+(t.bvy||0)*F*.8;
  Wv.proj.push({t:'a_bgran',x:b.x,y:b.y,vx:(zx-b.x)/F,vy:(zy-b.y)/F,age:0,r:F,col:T.kreis[b.lv-1],o:b.o,z:b.z,k3:0,hs:[],d:T.dm(welle())*kraft(b),bid:b.id,lv:b.lv});
  b.cd=T.cd;b.sh=14;ev({k:'sfx',s:'moerser',x:r1(b.x),y:r1(b.y)});ev({k:'puff',x:r1(b.x),y:r1(b.y-30),c:'#a0a0a0',n:6})}
 // Kaserne: alle 20 s eine Gruppe (abwechselnd 3 Skelette oder 2 Knochenritter, Stufe 3 einer mehr), hoechstens TRMAX zugleich
 function kaserne(b){if(S().phase==='pause')return;if(--b.spT>0)return;b.spT=TYP.spawn.takt[b.lv-1];const n0=Wv.al.filter(a=>a.trp&&a.kas===b.id&&a.act!=='die').length;if(n0>=TRMAX)return;
  b.gr=(b.gr|0)+1;const kind=b.gr%2?'skel':'knight',K=TR[kind],n=Math.min(TRMAX-n0,K.n+(b.lv>2?1:0)),f=1+(welle()-1)*.08,dx=K3D.M.w/2-b.x,dy=K3D.M.h/2-b.y,l=Math.hypot(dx,dy)||1;
  for(let i=0;i<n;i++){const x=b.x+dx/l*16+(i-(n-1)/2)*10*(-dy/l),y=b.y+dy/l*12/YS+(i-(n-1)/2)*8*(dx/l);if(!SURV.frei(x,y))continue;const hp=Math.round(K.hp*STU.hp[b.lv-1]*f);
   Wv.al.push({id:++Wv.mid,kind,o:-1,bes:b.o,kas:b.id,trp:1,knecht:1,t:'knecht',team:0,x,y,z:b.z,f:dx>0?1:-1,vx:0,vy:0,act:'rise',at:0,cd:20,hp,maxhp:hp,dm:K.dm*STU.dm[b.lv-1]*f*(1+.5*schmied(b)),sp:K.sp,reich:K.reich,life:TRLEB,flash:0,rx:b.x+dx/l*30,ry:b.y+dy/l*24/YS})}
  b.sh=20;ev({k:'ring',x:r1(b.x),y:r1(b.y),r:30,c:'#7dff9a'});ev({k:'sfx',s:'magic',x:r1(b.x),y:r1(b.y)})}
 function schritt(){const V=Wv;vorhalt();for(const b of V.bau){if(b.tot){b.tot++;continue}if(b.bl>0)b.bl--;if(b.sh>0)b.sh--;if(b.fl>0)b.fl--;if(b.cd>0)b.cd--;
   const n=schmied(b);if(n&&b.hp<b.maxhp)b.hp=Math.min(b.maxhp,b.hp+b.maxhp*.0004*n);
   if(b.ty==='arrow')turm(b);else if(b.ty==='mortar')moerser(b);else kaserne(b)}
  V.bau=V.bau.filter(b=>!b.tot||b.tot<TOT)}
 {const w0=H3.world;H3.world=function(){w0();const V=Wv;if(an()&&V.phase==='fight'&&V.bau&&!gast())schritt()}}

 // ---------------------------------------------------------- TRUPPEN: eigenes Verhalten (nicht updAllies, sonst springen sie zum Besitzer). Kaempfen bei der Kaserne und gegen alles in der Naehe
 function truppe(a){a.at++;a.life--;if(a.cd>0)a.cd--;if(a.flash>0)a.flash--;
  if(a.act==='die'){if(a.at>30)a.raus=1;return}if(a.act==='rise'){if(a.at>24){a.act='walk';a.at=0}return}
  if(!(a.hp>0)||a.life<=0){stirb(a);return}a.z=H3.hz(a);
  const kas=L().find(b=>b.id===a.kas);let t=a.zl;if(!t||t.act==='die'||!(t.hp>0)||(Wv.frame+a.id)%20===0){t=null;let bd=150;for(const m of SURV.alle()){if(m.act==='rise')continue;const d=Math.min(ab(a,m),kas?ab(kas,m)-50:1e9);if(d<bd){bd=d;t=m}}a.zl=t}
  if(!t){const d=Math.hypot(a.rx-a.x,(a.ry-a.y)*YS);if(d>14)SURV.lauf(a,a.rx+(a.id%3-1)*12,a.ry+(a.id%2)*10,a.sp*.8);else a.act='idle';return}
  const d=ab(a,t),R=a.reich+(t.r||9);a.f=t.x>a.x?1:-1;
  if(a.act==='light'){if(a.at===14&&d<R+8&&Math.abs(H3.hz(t)-a.z)<=18)treffe(quelle(kas,a.x,a.y,a.bes),t,a.dm,{kb:1.5,sx:a.x,sy:a.y});if(a.at>=30){a.act='walk';a.at=0}return}
  if(d>R-2){SURV.lauf(a,t.x,t.y,a.sp);return}if(a.cd<=0){a.act='light';a.at=0;a.cd=40}else a.act='idle'}
 {const u0=updAllies;updAllies=function(...r){const V=Wv;if(V&&V.srv&&V.al.length===1&&V.al[0].trp){const a=V.al[0];truppe(a);if(a.raus)V.al=[];return}return u0(...r)}}

 // ---------------------------------------------------------- GESCHOSSE (a_-System der neuen Helden). Pfeil: r = Flugbilder, col = Start-Hoehe ueber dem Ziel. Granate: r = Flugbilder, col = Radius der Flaeche
 if(typeof AA!=='undefined'&&AA){const{UPD,BILD,oval,drehe}=AA;
  UPD.a_bpfeil=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k>=q.r+3){q.dead=true;return}const b=L().find(x=>x.id===q.bid);
   for(const m of SURV.alle()){if(m.act==='rise'||q.hs.includes(m.id))continue;if(Math.hypot(m.x-q.x,(m.y-q.y)*YS)<(m.r||9)+6){treffe(quelle(b,q.x-q.vx*3,q.y-q.vy*3),m,q.d);ev({k:'spark',x:r1(q.x),y:r1(q.y-14),c:'#ffe8a0'});q.dead=true;return}}};
  UPD.a_bgran=(q,o,k)=>{if(k<q.r){q.x+=q.vx;q.y+=q.vy;return}const b=L().find(x=>x.id===q.bid),R=q.col,src=quelle(b,q.x,q.y);
   for(const m of SURV.alle())if(m.act!=='rise'&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<R+(m.r||9))treffe(src,m,q.d,{kb:2,sx:q.x,sy:q.y});
   ev({k:'ring',x:r1(q.x),y:r1(q.y),r:R,c:'#ff8a30'});ev({k:'ring',x:r1(q.x),y:r1(q.y),r:R*.6,c:'#ffe080'});ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c:'#ff9a30',n:18});ev({k:'puff',x:r1(q.x),y:r1(q.y-12),c:'#3a3030',n:8});ev({k:'shake',v:2});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});q.dead=true};
  const ph=(q,k)=>q.col+(14-q.col)*Math.min(1,k/Math.max(1,q.r));
  BILD.a_bpfeil={B:0,H:q=>[22,22,Math.max(30,(q.col|0)+14),8],h:(q,k)=>drehe(q,ph(q,k),c=>{sline(c,3.4,OUT,-9,0,8,0);sline(c,1.6,'#c8a060',-9,0,8,0);poly(c,[{x:12,y:0},{x:6,y:-3},{x:6,y:3}],OUT);poly(c,[{x:11,y:0},{x:7,y:-1.8},{x:7,y:1.8}],'#e8f0f8');poly(c,[{x:-8,y:0},{x:-12,y:-3.4},{x:-10,y:0},{x:-12,y:3.4}],'#ff6050')})};
  const gh=(q,k)=>{const u=Math.min(1,k/Math.max(1,q.r));return 40*(1-u)+4+260*u*(1-u)};
  BILD.a_bgran={B:q=>q.col+4,H:[18,18,120,8],
   b:(q,k)=>{if(k>=q.r)return;const u=k/q.r,x=q.x+q.vx*(q.r-k),y=q.y+q.vy*(q.r-k);oval(x,y,q.col,'#ff5030',null,.1+.18*u);oval(x,y,q.col*u,'#ff8040',null,.22);oval(x,y,q.col,null,'#ff4020',.8,1.6);oval(q.x,q.y,5,'#000',null,.3)},
   h:(q,k)=>{if(k>=q.r)return;const h=gh(q,k),x=q.x,y=q.y-h;circ(ctx,x,y,6.4,OUT);circ(ctx,x,y,5,'#3a3a44');circ(ctx,x-1.6,y-1.8,1.8,'#9aa0b0');const s=Math.sin(k*.9)*1.4;poly(ctx,[{x:x+3,y:y-4},{x:x+5+s,y:y-11},{x:x+7,y:y-5}],'#ff8a30');circ(ctx,x+5,y-6,1.6,'#ffe080')}};
  const sline=(c,w,f,x0,y0,x1,y1)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}}

 // ---------------------------------------------------------- RUNDENSTART (Host und Gast)
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);const V=Wv;if(V&&V.arena){V.bau=[];bid=0;zu();UI.mz=0;UI.halt=null;if(V.srv)haken()}return r}}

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
  UI.g=platz(UI.gx,UI.gy)||(UI.wand?'MAUER':'')||(meine(s).length>=MAXJE?'HOECHSTENS '+MAXJE:'')||((S().geld[s]|0)<c?'BRAUCHE '+c+'$':'')}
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
 function waehle(ty){const p=me();if(!p||!TYP[ty])return;UI.wahl=0;UI.art=ty;UI.t0=tick;UI.halt=null;sfx('select');folge(p)}
 // Wohin der Geist gehoert: unter den Mauszeiger (sobald die Maus sich bewegt hat), sonst vor den Helden
 const maus=()=>!TOUCH.on&&UI.mz;
 function folge(p){if(maus()){UI.wand=0;const q=boden(mouse.x,mouse.y);if(q)return setzGeist(q[0],q[1]);return setzGeist(UI.gx,UI.gy)}const q=vorne(p);UI.wand=q[2];setzGeist(q[0],q[1])}
 // Setzen: gruen -> Wunsch an den Host (oder selbst bauen), rot -> Grund zeigen, Geist bleibt
 function setze(){if(!aktiv())return false;setzGeist(UI.gx,UI.gy);if(UI.g){nein0(UI.g.startsWith('BRAUCHE')||UI.g.startsWith('HOECHSTENS')?UI.g:'HIER NICHT: '+UI.g);return false}
  const ok=wunschBau(UI.gx,UI.gy,UI.art);if(ok||gast())zu();return ok}
 function bauKnopf(){const p=me();if(!p||p.gone||p.down)return;if(offen())return zu();const b=nahBau(p);if(b){const z=ausZiel(b);if(z&&!z.voll)return wunschAus(b)}
  if(meine(mySlot()).length>=MAXJE)return nein0('HOECHSTENS '+MAXJE+' BAUTEN');auf()}
 const nein0=v=>{const p=me();sfx('block');if(p)ev({k:'num',x:r1(p.x),y:r1(p.y-56),v,c:'#ff9090'})};
 function knopfText(){if(offen())return TOUCH.on?'ZU':'ZU [B]';const p=me(),b=p&&nahBau(p),z=b&&ausZiel(b);return z&&!z.voll?(z.rep?'REP. ':SN[b.lv+1]+' ')+z.c+'$':TOUCH.on?'BAUEN':'BAUEN [B]'}
 const knopfDa=()=>{const p=me();if(!p||p.gone)return false;if(offen())return true;const b=nahBau(p),z=b&&ausZiel(b);return!!(z&&!z.voll)||meine(mySlot()).length<MAXJE};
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
  if(pressed.has('KeyE')&&!offen()){const b=nahBau(p);if(b)wunschAus(b)}
  if(UI.wahl){let j=-1;['Digit1','Digit2','Digit3'].forEach((k,n)=>{if(pressed.has(k))j=n});
   if(mouse.click&&!hudKlick()){for(const[n,w]of wahlen().entries())if(inR(...w.r)){j=w.zu?9:n;break}if(j<0&&tick-UI.t0>4)j=9;mouse.click=false}   // Tipp daneben schliesst
   if(j===9)zu();else if(j>=0){if(meine(mySlot()).length>=MAXJE){nein0('HOECHSTENS '+MAXJE+' BAUTEN');zu()}else waehle(TK[j])}return}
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
 {const b0=btnLayout;btnLayout=function(){const L0=b0();if(scene==='arena'&&an())for(const b of L0)if(b.id==='build'){b.l=pause()&&offen()?'ZU':'BAUEN'}return L0};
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
  ctx.save();ctx.globalAlpha=u;ST.tafel(r0[0]-8,r0[1]-20,r2[0]+r2[2]-r0[0]+16,r0[3]+28,{c:'#c8a050'});txt('WAS BAUEN? - '+meine(mySlot()).length+'/'+MAXJE+' BAUTEN',r0[0],r0[1]-15,6,'#ffe9a0','left',null);
  W2.forEach((w,j)=>{const[x,y,ww,hh]=w.r;if(w.zu){ST.knopf(x,y,ww,hh,'ZU',{art:'norm',g:7});return}const T=TYP[w.ty],c=preis(w.ty),ok=g>=c,hv=inR(x,y,ww,hh)&&!TOUCH.on;
   ctx.fillStyle=hv?'#f0d080':ok?T.col:'#5a4a40';HUDK.pfad(x-1.5,y-1.5,ww+3,hh+3,6);ctx.fill();ctx.fillStyle=ok?'#1c2430':'#1a1414';HUDK.pfad(x,y,ww,hh,5);ctx.fill();ikon(w.ty,x+16,y+24,1.1);
   txt(T.n,x+31,y+5,6,'#ffffff','left',null);txt(T.d,x+31,y+17,6,'#b8c8d0','left',null);ctx.fillStyle=ok?'#4a3a10':'#3a1414';HUDK.pfad(x+30,y+30,ww-34,13,4);ctx.fill();txt((TOUCH.on?'':(j+1)+'  ')+c+'$',x+30+(ww-34)/2,y+33,7,ok?'#ffd040':'#ff8080','center',null)});ctx.restore()}
 // Geist (das 3D-Bild malt bauten3d.js): Reichweite als gestrichelter Kreis am Boden, Grund ueber dem roten Geist, unten Name, Preis, Hinweis und die Knoepfe
 function zeichneGeist(){const G=geist();if(!G)return;const T=TYP[G.ty],col=G.ok?'#7dff9a':'#ff6a5a',u=Math.min(1,(tick-UI.t0)/6);ctx.save();ctx.globalAlpha=u;
  const R=T.reich||34,P=[];for(let i=0;i<=40;i++){const a=i/40*6.2832,s=bild(G.x+Math.cos(a)*R,G.y+Math.sin(a)*R/YS,G.z+1);if(s)P.push(s)}
  if(P.length>20){ctx.strokeStyle=col;ctx.globalAlpha=u*.55;ctx.lineWidth=1.4;ctx.setLineDash([5,4]);ctx.lineDashOffset=-tick*.3;ctx.beginPath();P.forEach((s,i)=>i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y));ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=u}
  const grund=G.ok?'':UI.g.startsWith('BRAUCHE')||UI.g.startsWith('HOECHSTENS')?UI.g:'HIER NICHT: '+UI.g;
  const s=bild(G.x,G.y,G.z+66);if(s&&grund){const w=Math.max(70,grund.length*5+14),y=Math.max(40,s.y);HUDK.platte(s.x-w/2,y-9,w,14,{f:'#3a1414',r:7,rand:'#ff6a5a'});txt(grund,s.x,y-6,6,'#ffd0c8','center',null)}
  const hint=grund||(!TOUCH.on?(maus()?'KLICK SETZT - B ZURUECK':'LAUFEN - ENTER SETZT - B ZURUECK'):'LAUFEN - DANN SETZEN'),
   c=preis(G.ty),ok=(S().geld[mySlot()]|0)>=c,y=H-64,w=Math.max(196,hint.length*5+100),x0=W/2-w/2;
  HUDK.platte(x0,y-2,w,20,{f:'rgba(10,16,24,.86)',r:9,rand:col});ikon(G.ty,x0+13,y+9,.7);txt(T.n,x0+25,y+1,6,'#ffffff','left',null);txt(c+'$',x0+25,y+9,6,ok?'#ffd040':'#ff8080','left',null);
  Lp(ctx,{x:x0+88,y:y+2},{x:x0+88,y:y+15},1,'rgba(255,255,255,.18)');txt(hint,x0+88+(w-88)/2,y+5,6,grund?'#ffb0a0':'#ffe9a0','center',null);
  for(const k of knoepfe()){const[x,yy,ww,hh]=k.r;if(k.k==='zu')ST.knopf(x,yy,ww,hh,'ZURUECK',{art:'norm',g:7});else ST.knopf(x,yy,ww,hh,'SETZEN',{art:G.ok?'gruen':'aus',g:8})}
  ctx.restore()}
 // Ueber eigenen Bauten in der Pause: was der Ausbau kostet (nur der naechste Bau beim Helden)
 function zeichneSchild(){const p=me();if(!pause()||!p||offen())return;const b=nahBau(p),z=b&&ausZiel(b);if(!z||z.voll)return;const s=bild(b.x,b.y,b.z+[62,70,80][b.lv-1]);if(!s)return;const ok=(S().geld[mySlot()]|0)>=z.c,t=(TOUCH.on?'':'E ')+(z.rep?'REP.':SN[b.lv+1])+' '+z.c+'$';
  HUDK.platte(s.x-30,s.y-8,60,13,{f:ok?'#4a3a10':'#3a1414',r:6,rand:ok?'#f0d080':'#7a4a4a'});txt(t,s.x,s.y-5,6,ok?'#ffe9a0':'#c07a7a','center',null)}
 // Hinweis in der ersten Pause, solange niemand gebaut hat
 function hinweis(){const s=S();if(!pause()||offen()||L().length||s.welle>2||(typeof HAENDLER!=='undefined'&&HAENDLER.offen()))return;const a=.6+.4*Math.sin(tick*.12);ctx.save();ctx.globalAlpha=a;ANZ.zeile(TOUCH.on?'TIPPE AUF BAUEN - DU KANNST UEBERALL BAUEN':'DRUECKE B ZUM BAUEN - UEBERALL WO PLATZ IST',W/2,H-76,300,'#ffe9a0');ctx.restore()}
 const malen=()=>{zeichneSchild();hinweis();zeichneWahl();zeichneGeist()};
 {const d0=drawArena;drawArena=function(){const r=d0();const V=Wv;if(V&&V.srv&&scene==='arena'&&typeof A3D!=='undefined'&&A3D.on&&V.phase==='fight'){try{malen()}catch(e){console.error('BAU zeichnen',e)}}return r}}

 // ---------------------------------------------------------- ONLINE: Bauten im Schnappschuss. sb = [[id,ty,lv,x,y,hp,maxhp,o,aim,sh,bl,tot,fl], ...]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.srv&&Wv.bau)o.sb=Wv.bau.map(b=>[b.id,TK.indexOf(b.ty),b.lv,Math.round(b.x),Math.round(b.y),Math.ceil(b.hp),b.maxhp,b.o,Math.round(b.aim*20),b.sh|0,b.bl|0,b.tot|0,b.fl|0]);return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!d.sb)return;const alt=new Map((V.bau||[]).map(b=>[b.id,b]));
   V.bau=d.sb.map(a=>{const b=alt.get(a[0])||{bau:1,t:'bau',r:12};return Object.assign(b,{id:a[0],ty:TK[a[1]],lv:a[2],x:a[3],y:a[4],z:K3D.hAt(a[3],a[4]),hp:a[5],maxhp:a[6],o:a[7],slot:a[7],aim:a[8]/20,sh:a[9],bl:a[10],tot:a[11],fl:a[12],down:!!a[11],gone:!!a[11]})});
   for(const a of V.al)if((a.kind==='skel'||a.kind==='knight')&&a.o===-1&&a.maxhp>1&&!a.mon){a.knecht=1;a.trp=1}}}
 return{malen,TYP,TK,STU,SN,TR,MAXJE,BL,TOT,ABST,TORA,platz,sucheFrei,meine,preis,ausZiel,nahBau,bauen,ausbau,ziel,ziele,trifft,schritt,ikon,UI,offen,aktiv,auf,zu,waehle,geist,setzGeist,setze,wahlen,knoepfe,bild,boden,an,pause,lebt,kopf,vorne,VOR,VMIN,VWEG}})();
