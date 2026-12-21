// Fallen Thrones - SURVIVAL: BAUTEN (Chat BAUTEN). Bauplaetze der Karte, Baumenue in der Pause, Ausbau in drei Stufen, Bauten im Kampf, Truppen der Kaserne. Nur 3D.
// Regel rechnet nur der Host. Gaeste schicken Wuensche ({t:'sbau',i,k} bauen, {t:'saus',id} ausbauen) und sehen die Bauten im Schnappschuss (Feld sb).
// Bauten stehen in Wv.bau (eigene Liste, nicht V.tw): {id,ty,lv,pl,x,y,z,o,hp,maxhp,cd,spT,aim,sh,bl,tot,bau:1}. Sie sind Ziele fuer Monster ueber SURV.ziel(m) (MON nimmt es fuer die Zielwahl).
// Geschosse sind a_-Geschosse (a_bpfeil, a_bgran) im System der neuen Helden (AA.UPD/AA.BILD): sie stehen im Schnappschuss, Gaeste sehen sie. Truppen sind Eintraege in Wv.al (trp:1, Besitzer bes).
// Bild der Bauten: bauten3d.js. Haendler: survival_handel.js. Zahlen sind Startwerte (kein Balance-Test).
// =====================================================================================
// Varianten (Nutzer entscheidet gesammelt): ?b2=b oder Speicher davud_bauvar {"b2":"b"}. B2 Baumenue, B4 Form der Bauten, B5 Haendler-Tafel. Ohne Angabe gilt die Empfehlung
const BVAR=(()=>{const Q=new URLSearchParams(location.search),EMPF={b2:'a',b4:'a',b5:'b'};let S={};try{S=JSON.parse(store.get('davud_bauvar')||'{}')||{}}catch(e){S={}}
 const v=k=>{const q=Q.get(k);return q&&/^[ab]$/.test(q)?q:S[k]||EMPF[k]||'a'};
 return{v,setz(k,x){S[k]=x;store.set('davud_bauvar',JSON.stringify(S))},EMPF}})();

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
 // ---------------------------------------------------------- BAUPLAETZE: K3D.M.bauplatz, ohne Survival-Karte (Test auf Karte 0) acht Plaetze um den Start
 let PC=null;
 function plaetze(){const M=K3D.M;if(M.bauplatz&&M.bauplatz.length)return M.bauplatz;if(PC&&PC.M===M)return PC.L;const s=SURV.start()[0],o=[];
  for(let i=0;i<16&&o.length<8;i++){const a=i/16*6.2832,r=i%2?110:76,x=s[0]+Math.cos(a)*r,y=s[1]+Math.sin(a)*r/YS;if(x>20&&y>20&&x<M.w-20&&y<M.h-20&&SURV.frei(x,y))o.push([Math.round(x),Math.round(y)])}
  PC={M,L:o};return o}
 const besetzt=i=>L().some(b=>b.pl===i&&!b.tot);
 const meine=s=>L().filter(b=>b.o===s&&!b.tot);
 const freiePl=()=>plaetze().map((q,i)=>i).filter(i=>!besetzt(i));
 function naechsterPl(p){let b=-1,bd=1e9;for(const i of freiePl()){const q=plaetze()[i],d=Math.hypot(q[0]-p.x,(q[1]-p.y)*YS);if(d<bd){bd=d;b=i}}return b}
 // Eigener Bau gleich neben dem Helden (zum Ausbauen)
 function nahBau(p){let b=null,bd=46;for(const q of L())if(q.o===p.slot&&lebt(q)){const d=ab(p,q);if(d<bd){bd=d;b=q}}return b}
 // ---------------------------------------------------------- HOST: bauen, ausbauen
 const nein=(p,v)=>{if(p)ev({k:'num',x:r1(p.x),y:r1(p.y-56),v,c:'#ff9090'})};
 let bid=0;
 function bauen(s,i,ty){const V=Wv,p=V&&V.P[s];if(!pause()||!p||p.gone||!TYP[ty])return false;const q=plaetze()[i];if(!q)return false;
  if(besetzt(i))return nein(p,'PLATZ BESETZT'),false;if(meine(s).length>=MAXJE)return nein(p,'HOECHSTENS '+MAXJE+' BAUTEN'),false;const c=preis(ty);if((S().geld[s]|0)<c)return nein(p,'BRAUCHE '+c+'$'),false;
  S().geld[s]-=c;const T=TYP[ty],hp=T.hp,b={id:++bid,ty,lv:1,pl:i,x:q[0],y:q[1],z:K3D.hAt(q[0],q[1]),o:s,hp,maxhp:hp,cd:30,spT:90,aim:Math.atan2(K3D.M.h/2-q[1],K3D.M.w/2-q[0]),sh:0,bl:BL,tot:0,bau:1,t:'bau',r:12,slot:s};
  V.bau.push(b);ev({k:'ring',x:b.x,y:b.y,r:34,c:T.col});ev({k:'puff',x:b.x,y:b.y-10,c:'#d8c8a0',n:22});ev({k:'num',x:b.x,y:b.y-60,v:T.n+'!',c:T.col,b:true});ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 function ausbau(s,id){const V=Wv,p=V&&V.P[s],b=L().find(q=>q.id===id);if(!pause()||!p||p.gone||!b||b.o!==s)return false;const z=ausZiel(b);if(!z||z.voll)return nein(p,'VOLL AUSGEBAUT'),false;
  if((S().geld[s]|0)<z.c)return nein(p,'BRAUCHE '+z.c+'$'),false;S().geld[s]-=z.c;
  if(z.rep){b.hp=b.maxhp;ev({k:'heal',x:b.x,y:b.y-24,c:'#ffd040'})}
  else{b.lv++;b.maxhp=Math.round(TYP[b.ty].hp*STU.hp[b.lv-1]);b.hp=b.maxhp;b.bl=BL*.6;ev({k:'num',x:b.x,y:b.y-78,v:'STUFE '+SN[b.lv]+'!',c:'#ffd040',b:true});ev({k:'ring',x:b.x,y:b.y,r:34+b.lv*10,c:'#ffd040'});ev({k:'puff',x:b.x,y:b.y-20,c:'#ffe080',n:26})}
  ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'});SURV.ev({a:'bau',x:r1(b.x),y:r1(b.y),ty:b.ty,lv:b.lv});return true}
 // ---------------------------------------------------------- WUNSCH (eigener Held, beim Gast an den Host)
 function wunschBau(i,ty){const V=Wv,s=mySlot(),p=V.P[s];if(!p||p.gone)return;if(gast()){const ok=(S().geld[s]|0)>=preis(ty)&&!besetzt(i)&&meine(s).length<MAXJE;sfx(ok?'select':'block');sendHost({t:'sbau',i,k:ty})}else if(!bauen(s,i,ty))sfx('block')}
 function wunschAus(b){const s=mySlot();if(!b)return;if(gast()){const z=ausZiel(b);sfx(z&&!z.voll&&(S().geld[s]|0)>=z.c?'select':'block');sendHost({t:'saus',id:b.id})}else if(!ausbau(s,b.id))sfx('block')}
 {const h0=onHostData;onHostData=function(slot,d){if(d&&(d.t==='sbau'||d.t==='saus')){if(an()){if(d.t==='sbau')bauen(slot,d.i|0,String(d.k));else ausbau(slot,d.id|0)}return}h0(slot,d)}}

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
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);const V=Wv;if(V&&V.arena){V.bau=[];bid=0;UI.pl=-1;PC=null;if(V.srv)haken()}return r}}

 // ---------------------------------------------------------- BEDIENUNG (eigener Held): Bauplatz antippen, Knopf BAUEN (oder Taste B), Ausbau am eigenen Bau (Knopf, Taste E oder B)
 const UI={pl:-1,t0:0};
 const offen=()=>UI.pl>=0&&pause()&&!besetzt(UI.pl);
 const me=()=>Wv.P[mySlot()];
 // Bildschirm-Ort einer Stelle der Karte (3D) oder null
 const bild=(x,y,z)=>{if(typeof A3D==='undefined'||!A3D.on)return null;const q=A3D.toScreen(x,y,z);return q&&q.s>0?q:null};
 function auf(i){if(i<0)return;UI.pl=i;UI.t0=tick;sfx('select')}
 function zu(){UI.pl=-1}
 function bauKnopf(){const p=me();if(!p||p.gone||p.down)return;const b=nahBau(p);if(b){const z=ausZiel(b);if(z&&!z.voll)return wunschAus(b)}
  if(offen())return zu();if(meine(mySlot()).length>=MAXJE)return nein0('HOECHSTENS '+MAXJE+' BAUTEN');const pl=plaetze();let i=-1;for(const j of freiePl()){const q=pl[j];if(Math.hypot(q[0]-p.x,(q[1]-p.y)*YS)<34){i=j;break}}auf(i>=0?i:naechsterPl(p))}
 const nein0=v=>{const p=me();sfx('block');if(p)ev({k:'num',x:r1(p.x),y:r1(p.y-56),v,c:'#ff9090'})};
 function knopfText(){const p=me(),b=p&&nahBau(p),z=b&&ausZiel(b);return z&&!z.voll?(z.rep?'REP. ':SN[b.lv+1]+' ')+z.c+'$':TOUCH.on?'BAUEN':'BAUEN [B]'}
 const knopfDa=()=>{const p=me();if(!p||p.gone)return false;const b=nahBau(p),z=b&&ausZiel(b);return!!(z&&!z.voll)||meine(mySlot()).length<MAXJE&&freiePl().length>0};
 // Menue: Ort der drei Wahlen. B2a Kreis um den Platz, B2b Leiste unten
 function wahlen(){const i=UI.pl,q=plaetze()[i];if(!q)return[];
  if(BVAR.v('b2')==='b'){const w=86,g=6,x0=W/2-(3*w+2*g)/2-24,y=176;return TK.map((ty,j)=>({ty,r:[x0+j*(w+g),y,w,48]})).concat([{zu:1,r:[x0+3*(w+g),y+8,44,32]}])}
  const s=bild(q[0],q[1],K3D.hAt(q[0],q[1])),cx=clamp(s?s.x:W/2,-OX+58,W+OX-58),cy=clamp(s?s.y-14:H/2,72,H-28),R=44;
  return TK.map((ty,j)=>{const a=-Math.PI/2+(j-1)*1.05;return{ty,c:[cx+Math.cos(a)*R,cy+Math.sin(a)*R*.86],r:[cx+Math.cos(a)*R-19,cy+Math.sin(a)*R*.86-19,38,38]}}).concat([{zu:1,c:[cx,cy+4],r:[cx-11,cy-7,22,22]}])}
 function stepUI(){const V=Wv;if(!an()||scene!=='arena')return;const p=me();if(!pause()||!p||p.gone){if(UI.pl>=0)zu();return}if(UI.pl>=0&&besetzt(UI.pl))zu();
  if(typeof HAENDLER!=='undefined'&&HAENDLER.offen())return;
  if(TOUCH.bau||pressed.has('KeyB')){TOUCH.bau=false;bauKnopf();return}
  if(pressed.has('KeyE')){const b=nahBau(p);if(b)wunschAus(b)}
  if(offen()){const W2=wahlen();let j=-1;['Digit1','Digit2','Digit3'].forEach((k,n)=>{if(pressed.has(k))j=n});
   if(mouse.click){for(let n=0;n<W2.length;n++)if(inR(...W2[n].r)){j=W2[n].zu?9:n;break}if(j<0&&BVAR.v('b2')==='a'&&tick-UI.t0>4)j=9;mouse.click=false}   // B2a: Tipp daneben schliesst
   if(j===9)zu();else if(j>=0){wunschBau(UI.pl,TK[j]);zu()}return}
  // Tipp auf einen leuchtenden Platz oeffnet das Menue
  if(mouse.click&&A3D.on&&!(typeof SHUD!=='undefined'&&SHUD.knopfDa&&SHUD.knopfDa())){let b=-1,bd=1e9;for(const i of freiePl()){const q=plaetze()[i],s=bild(q[0],q[1],K3D.hAt(q[0],q[1]));if(!s)continue;const d=Math.hypot(mouse.x-s.x,(mouse.y-s.y)*1.6);if(d<Math.max(16,24*s.s)&&d<bd){bd=d;b=i}}
   if(b>=0){mouse.click=false;if(meine(mySlot()).length>=MAXJE)nein0('HOECHSTENS '+MAXJE+' BAUTEN');else auf(b)}}}
 {const s0=stepArena;stepArena=function(){stepUI();s0()}}
 // Knopf BAUEN/AUSBAU in der Pause (survival_hud.js zeichnet ihn links neben WEITER), ITEM-Knopf am Handy heisst im Survival BAUEN
 if(typeof SURV!=='undefined')SURV.pause.knoepfe.push({get n(){return knopfText()},da:knopfDa,kann:()=>true,los:bauKnopf});
 {const b0=btnLayout;btnLayout=function(){const L0=b0();if(scene==='arena'&&an())for(const b of L0)if(b.id==='build'){b.l=pause()?(offen()?'ZU':'BAUEN'):'BAUEN'}return L0};
  const t0=readTouch;readTouch=function(){if(scene==='arena'&&an()&&TOUCH.edge.has('build'))TOUCH.bau=true;return t0()}}
 // Menue offen: am Handy gehoert jeder Tipp dem Menue (kein Steuerkreis, keine Kamera)
 {const o0=overlayUp;overlayUp=function(){return!!(scene==='arena'&&offen())||o0()}}

 // ---------------------------------------------------------- ZEICHNEN (2D ueber dem 3D-Bild)
 // Kleines Bild eines Baus fuer Menue und Knoepfe
 function ikon(ty,x,y,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);const P=(a,c)=>poly(ctx,a.map(([u,v])=>({x:u,y:v})),c);
  if(ty==='arrow'){P([[-7,9],[7,9],[6,-6],[-6,-6]],OUT);P([[-5.6,8],[5.6,8],[4.8,-5],[-4.8,-5]],'#b8b0a0');rc(ctx,-2,2,3,7,'#8a8070');for(const u of[-6,-2,2,6]){rc(ctx,u,-8,3.4,4.4,OUT);rc(ctx,u,-8,2.2,3.2,'#d0c8b8')}
   ctx.strokeStyle='#6a4a2a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,-14,6,Math.PI*1.1,Math.PI*1.9);ctx.stroke();Lp(ctx,{x:-5,y:-16},{x:5,y:-16},.8,'#f0e8d0');Lp(ctx,{x:0,y:-16},{x:0,y:-22},1.4,'#e8f0f8')}
  else if(ty==='mortar'){P([[-9,9],[9,9],[8,1],[-8,1]],OUT);P([[-8,8],[8,8],[7,2],[-7,2]],'#8a7a66');ctx.save();ctx.translate(0,1);ctx.rotate(-.7);rc(ctx,0,-6,9,15,OUT);rc(ctx,0,-6,7,13,'#4a4e5a');rc(ctx,0,-12,9,3,'#d4a030');ctx.restore();circ(ctx,6,-12,2.4,'#ff8a30')}
  else{P([[-10,9],[10,9],[10,-2],[-10,-2]],OUT);P([[-9,8],[9,8],[9,-1],[-9,-1]],'#a8946c');P([[-12,-1],[0,-11],[12,-1]],OUT);P([[-10,-2],[0,-9.6],[10,-2]],'#a83a2a');P([[-3,8],[3,8],[3,1],[-3,1]],'#3a2a1a');Lp(ctx,{x:7,y:-6},{x:7,y:-19},1.2,'#5a3a1e');P([[7,-19],[14,-16.5],[7,-14]],'#7dff9a')}
  ctx.restore()}
 function zeichneMenue(){const p=me();if(!offen()||!p)return;const W2=wahlen(),g=(S().geld[mySlot()]|0),pl=plaetze()[UI.pl];const B=BVAR.v('b2')==='b',u=Math.min(1,(tick-UI.t0)/8);
  if(B){const r0=W2[0].r,r2=W2[3].r;ctx.save();ctx.globalAlpha=u;ST.tafel(r0[0]-8,r0[1]-20,r2[0]+r2[2]-r0[0]+16,r0[3]+28,{c:'#c8a050'});txt('BAUEN - '+meine(mySlot()).length+'/'+MAXJE+' BAUTEN',r0[0],r0[1]-15,6,'#ffe9a0','left',null);
   W2.forEach((w,j)=>{const[x,y,ww,hh]=w.r;if(w.zu){ST.knopf(x,y,ww,hh,'ZU',{art:'norm',g:7});return}const T=TYP[w.ty],c=preis(w.ty),ok=g>=c,hv=inR(x,y,ww,hh)&&!TOUCH.on;
    ctx.fillStyle=hv?'#f0d080':ok?T.col:'#5a4a40';HUDK.pfad(x-1.5,y-1.5,ww+3,hh+3,6);ctx.fill();ctx.fillStyle=ok?'#1c2430':'#1a1414';HUDK.pfad(x,y,ww,hh,5);ctx.fill();ikon(w.ty,x+16,y+24,1.1);
    txt(T.n,x+31,y+5,6,'#ffffff','left',null);txt(T.d,x+31,y+17,6,'#b8c8d0','left',null);ctx.fillStyle=ok?'#4a3a10':'#3a1414';HUDK.pfad(x+30,y+30,ww-34,13,4);ctx.fill();txt((TOUCH.on?'':(j+1)+'  ')+c+'$',x+30+(ww-34)/2,y+33,7,ok?'#ffd040':'#ff8080','center',null)});ctx.restore();return}
  // B2a: Kreis um den Platz
  const c0=W2[3].c;ctx.save();ctx.globalAlpha=u;ctx.strokeStyle='rgba(255,233,160,.55)';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(c0[0],c0[1]-4,44,38,0,Math.PI*.95,Math.PI*2.05);ctx.stroke();
  W2.forEach((w,j)=>{const[x,y]=w.c;if(w.zu){circ(ctx,x,y,10,OUT);circ(ctx,x,y,8.6,'#3a2a2a');Lp(ctx,{x:x-3.4,y:y-3.4},{x:x+3.4,y:y+3.4},2,'#ffd0c0');Lp(ctx,{x:x+3.4,y:y-3.4},{x:x-3.4,y:y+3.4},2,'#ffd0c0');return}
   const T=TYP[w.ty],c=preis(w.ty),ok=g>=c,k=u*(1+.06*Math.sin(tick*.2+j));circ(ctx,x,y,19*k,OUT);circ(ctx,x,y,17.5*k,ok?T.col:'#6a5a50');circ(ctx,x,y,15*k,ok?'#1c2a38':'#241818');ikon(w.ty,x,y+1,.95*k);
   HUDK.platte(x-17,y+13,34,11,{f:ok?'#4a3a10':'#3a1414',r:5});txt(c+'$',x,y+15,6,ok?'#ffd040':'#ff8080','center',null);if(!TOUCH.on)txt(String(j+1),x-15,y-19,6,'#ffffff','left',HUDK.DUN)});
  const hv=W2.find(w=>!w.zu&&inR(...w.r))||W2[1];if(!TOUCH.on||hv){const T=TYP[hv.ty];ANZ.zeile(T.n+' - '+T.d+' - '+meine(mySlot()).length+'/'+MAXJE+' BAUTEN',W/2,H-78,300,'#ffe9a0')}/* fest unten: oben liegen die Pause-Knoepfe */ctx.restore()}
 // Ueber eigenen Bauten in der Pause: was der Ausbau kostet (nur der naechste Bau beim Helden), Stufe als Sterne
 function zeichneSchild(){const p=me();if(!pause()||!p||offen())return;const b=nahBau(p),z=b&&ausZiel(b);if(!z||z.voll)return;const s=bild(b.x,b.y,b.z+[62,70,80][b.lv-1]);if(!s)return;const ok=(S().geld[mySlot()]|0)>=z.c,t=(TOUCH.on?'':'E ')+(z.rep?'REP.':SN[b.lv+1])+' '+z.c+'$';
  HUDK.platte(s.x-30,s.y-8,60,13,{f:ok?'#4a3a10':'#3a1414',r:6,rand:ok?'#f0d080':'#7a4a4a'});txt(t,s.x,s.y-5,6,ok?'#ffe9a0':'#c07a7a','center',null)}
 // Hinweis in der ersten Pause, solange niemand gebaut hat
 function hinweis(){const s=S();if(!pause()||offen()||L().length||s.welle>2||(typeof HAENDLER!=='undefined'&&HAENDLER.offen()))return;const a=.6+.4*Math.sin(tick*.12);ctx.save();ctx.globalAlpha=a;ANZ.zeile(TOUCH.on?'TIPPE AUF EINEN LEUCHTENDEN PLATZ ODER BAUEN':'KLICKE AUF EINEN LEUCHTENDEN PLATZ ODER DRUECKE B',W/2,H-58,300,'#ffe9a0');ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();const V=Wv;if(V&&V.srv&&scene==='arena'&&typeof A3D!=='undefined'&&A3D.on&&V.phase==='fight'){try{zeichneSchild();hinweis();zeichneMenue()}catch(e){console.error('BAU zeichnen',e)}}return r}}

 // ---------------------------------------------------------- ONLINE: Bauten im Schnappschuss. sb = [[id,ty,lv,pl,hp,maxhp,o,aim,sh,bl,tot,fl], ...]
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&Wv&&Wv.srv&&Wv.bau)o.sb=Wv.bau.map(b=>[b.id,TK.indexOf(b.ty),b.lv,b.pl,Math.ceil(b.hp),b.maxhp,b.o,Math.round(b.aim*20),b.sh|0,b.bl|0,b.tot|0,b.fl|0]);return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!d.sb)return;const pl=plaetze(),alt=new Map((V.bau||[]).map(b=>[b.id,b]));
   V.bau=d.sb.map(a=>{const q=pl[a[3]]||[0,0],b=alt.get(a[0])||{bau:1,t:'bau',r:12};return Object.assign(b,{id:a[0],ty:TK[a[1]],lv:a[2],pl:a[3],x:q[0],y:q[1],z:K3D.hAt(q[0],q[1]),hp:a[4],maxhp:a[5],o:a[6],slot:a[6],aim:a[7]/20,sh:a[8],bl:a[9],tot:a[10],fl:a[11],down:!!a[10],gone:!!a[10]})});
   for(const a of V.al)if((a.kind==='skel'||a.kind==='knight')&&a.o===-1&&a.maxhp>1&&!a.mon){a.knecht=1;a.trp=1}}}
 return{malen:()=>{zeichneSchild();hinweis();zeichneMenue()},TYP,TK,STU,SN,TR,MAXJE,BL,TOT,plaetze,besetzt,freiePl,meine,preis,ausZiel,nahBau,bauen,ausbau,ziel,ziele,trifft,schritt,ikon,UI,offen,auf,zu,wahlen,bild,an,pause,lebt,kopf}})();
