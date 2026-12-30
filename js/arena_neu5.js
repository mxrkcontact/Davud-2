// Fallen Thrones - 3 gegen 3: DIE NEUEN FUENF (12 Gretje, 13 Rimor, 14 Nell, 15 Tova, 16 Eskaron). Angriff, Spezial, Ultimate und Zustaende.
// Nur im 3 gegen 3 und im SHOWDOWN, gedacht fuer die 3D-Ansicht. Zahlen: arena_helden.js (AH.W[12..16]). Figuren: helden3d_neu5.js
// Alles Sichtbare sind Geschosse a_... mit t,x,y,vx,vy,age,r,col,o (stehen im Schnappschuss, Gaeste sehen alles). col traegt bei Bedarf einen Zustand oder Winkel
// Felder am Helden (nur Host): dunkel (Nell im Dunkeln), riese (Nell, Ultimate), angst/angX/angY (Flucht nach Tovas Gebruell)
// =====================================================================================
const NEU5=(()=>{
 // ---------------------------------------------------------- TABELLEN: was jeder Held in den alten Tabellen braucht, nehmen die neuen vom verwandten Helden (CHARS[ci].basis)
 const GR={12:1.05,13:1.12,14:1.02,15:1.15,16:1.18};
 for(let ci=12;ci<CHARS.length;ci++){const b=CHARS[ci].basis;GROESSE[ci]=GR[ci]||1;EVO[ci]=EVO[b].map(t=>t.map(e=>Object.assign({},e,{look:{}})));
  HERO_ANIM[ci]=HERO_ANIM[b];STANCE[ci]=STANCE[b];FINAL[ci]=FINAL[b];STATS[ci]=STATS[b];S2[ci]=S2[b];S2N[ci]=S2N[b];S2X[ci]=S2X[b];ERKL[ci]=Object.assign({},ERKL[b],{q:''})}
 // Nur im 3 gegen 3 und im SHOWDOWN in 3D waehlbar
 const frei=()=>!!sel&&sel.gm==='arena'&&!!sel.v3&&typeof K3D!=='undefined'&&K3D.webgl();
 {const d0=drawSelect;drawSelect=function(){if(sel&&!frei()&&NET.role!=='guest'){let n=0;for(const s of PLAETZE)if(sel.c[s]>=12){sel.c[s]=0;sel.pv[s]=mkPrev(0);sel.lock[s]=false;n++}if(sel.desc>=12)sel.desc=sel.c[mySlot()]||0;if(n&&NET.role==='host')broadcastLobby()}return d0()}}
 // Tova (Passiv): nichts bringt sie ins Taumeln, solange sie angreift
 {const t0=taumel;taumel=function(m,n){return an()&&m&&m.ci===15&&isAtk(m)?false:t0(m,n)}}
 const{A,S,UPD,BILD,WURF,FLUG,tr,alle,hieb,schuss,stelle,punkt,wurf,flieg,aus,wumm,sprung,sturm,konter,oval,warn,drehe,bogen,feind}=AA;
 const YS=1.25,TAU=Math.PI*2,evo=AH.evo,an=()=>!!(Wv&&Wv.arena),W5=ci=>AH.W[ci];
 const lebt=m=>m&&m.act!=='die'&&!m.down&&!m.gone&&!m.dead&&!m.luft,zu=(q,m)=>m.isHero&&!STEUER.bahn(q,m);
 const eigen=(p,t)=>Wv.proj.find(q=>q.t===t&&q.o===p.slot&&!q.dead);
 const kegel=(p,m,R,w)=>{const dx=m.x-p.x,dy=(m.y-p.y)*YS,d=Math.hypot(dx,dy);if(d>R+MT[m.t].r)return false;if(d<12)return true;let a=Math.atan2(dy,dx)-p.aim;a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<w};
 const UQ=p=>({x:p.x,y:p.y,S:p.uS||(p.uS=[])});                     // Ultimate-Treffer laden die Ultimate nicht und haben eine Obergrenze (AU.hau)
 const ruhe=(p,f)=>{if(p&&p.cdm)p.cd=Math.max(p.cd||0,Math.round(p.cdm*f))};   // Spezial: nach dem zweiten Druck oder dem Ende wieder laden

 // ======================================================== 12 GRETJE: Erdklumpen, Grube, Erdwall
 // Angriff: ein Schlammklumpen (Weite a.r, Schaden einer ganzen Ladung). Wer getroffen ist, laeuft KLUMPEN.la Bilder mit KLUMPEN.f Tempo.
 // Diese zwei Zahlen stehen hier, weil W[12] (arena_helden.js) einem anderen Chat gehoerte; beim Zusammenfuehren nach W[12].a umziehen
 const KLUMPEN={get la(){return W5(12).a.bla},get f(){return W5(12).a.brems}};   // Zahlen stehen in arena_helden.js (W[12].a)
 A[12]=(p,F,w)=>{schuss(p,'klumpen',p.aim,F.r,F.v,F.b+2,w.d,{o1:{mul:konter(p),kb:1.4},nach:(m,n)=>{if(!n||!m.isHero||m.down)return;m.schlamm=KLUMPEN.la;
   const a=eigen2(m);if(a)a.age=0;else stelle(p,'schlamm',m.x,m.y,12,{col:m.slot,la:KLUMPEN.la})}});ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};
 const eigen2=m=>Wv.proj.find(q=>q.t==='a_schlamm'&&q.col===m.slot&&!q.dead);
 UPD.a_erde=(q,o)=>{flieg(q,o,'#b08a5a')};   // alter Erdklumpen (falls noch einer fliegt)
 UPD.a_klumpen=(q,o)=>{flieg(q,o,'#8a6034')};
 // Schlamm an den Fuessen des Getroffenen: zeigt allen (auch Gaesten), dass er gebremst ist. col = Platz des Getroffenen
 UPD.a_schlamm=(q,o,k)=>{const m=Wv.P[q.col];if(!m||m.down||m.gone||k>q.la){q.dead=true;if(m)m.schlamm=0;return}q.x=m.x;q.y=m.y};
 S[12]=(p,F)=>{const z=punkt(p),L=Wv.proj.filter(q=>q.t==='a_grube'&&q.o===p.slot&&!q.dead);while(L.length>=(evo(p,1)?2:1))L.shift().dead=true;
  stelle(p,'grube',z.x,z.y,F.k,{d:F.d,la:F.la,fe:F.fest});ev({k:'dust',x:r1(z.x),y:r1(z.y),d:1});ev({k:'sfx',s:'heavy',x:r1(z.x),y:r1(z.y)})};
 // col 0 liegt versteckt, col 1 zugeschnappt (age zaehlt dann neu)
 UPD.a_grube=(q,o,k)=>{if(q.col===1){if(k>50)q.dead=true;return}if(k>q.la||o.down&&k>60){q.dead=true;return}if(k<20)return;
  for(const m of Wv.M){if(!m.isHero||!lebt(m)||Math.hypot(m.x-q.x,(m.y-q.y)*YS)>q.r)continue;tr(o,m,q.d,{kb:0,ur:'s1',sx:q.x,sy:q.y});m.fest=Math.max(m.fest||0,q.fe);m.dash=0;m.rush=null;
   q.col=1;q.age=0;wumm(q,q.r,'#7a5432',3);ev({k:'num',x:r1(m.x),y:r1(m.y-60),v:'GRUBE!',c:'#e8c080'});return}};
 const ultiG=p=>{const F=W5(12).u,a=p.aim,ux=-Math.sin(a),uy=Math.cos(a),x=p.x+Math.cos(a)*52,y=p.y+Math.sin(a)*52/YS,q=UQ(p);
  q.x=x;q.y=y;for(const m of Wv.M)if(m.isHero&&lebt(m)){const dx=m.x-x,dy=(m.y-y)*YS,lang=dx*ux+dy*uy,quer=dx*Math.cos(a)+dy*Math.sin(a);if(Math.abs(lang)<F.b+8&&Math.abs(quer)<20)AU.hau(p,q,m,F.d,{kb:4,sx:p.x,sy:p.y})}
  stelle(p,'wall',x,y,F.b,{col:Math.round(a*100)/100,la:F.la,sd:{}});wumm({x,y},F.b*.6,'#b08a5a',6);ev({k:'puff',x:r1(x),y:r1(y-10),c:'#7a5432',n:30})};
 // Der Wall: Gegner kommen nicht hindurch, ihre Schuesse zerplatzen. Das eigene Team geht durch
 UPD.a_wall=(q,o,k)=>{if(k>q.la){q.dead=true;ev({k:'puff',x:r1(q.x),y:r1(q.y-8),c:'#7a5432',n:20});return}
  const a=q.col,nx=Math.cos(a),ny=Math.sin(a),ux=-ny,uy=nx,D=10;
  for(const m of Wv.P){if(!m||m.down||m.gone||m.luft||arFriend(o,m))continue;const dx=m.x-q.x,dy=(m.y-q.y)*YS,lang=dx*ux+dy*uy,quer=dx*nx+dy*ny;
   if(Math.abs(lang)>q.r+6){q.sd[m.slot]=0;continue}const s=q.sd[m.slot]||(quer<0?-1:1);if(Math.abs(quer)<D){m.x=q.x+lang*ux+s*D*nx;m.y=q.y+(lang*uy+s*D*ny)/YS;m.kvx=m.kvy=0;if(m.rush)m.rush.t=0}else q.sd[m.slot]=quer<0?-1:1}
  for(const g of Wv.proj){if(g.dead||g===q||WURF.has(g.t)||g.t==='a_kopf'||Math.abs(g.vx||0)+Math.abs(g.vy||0)<.5)continue;const w=Wv.P[g.o];if(!w||arFriend(o,w))continue;
   const dx=g.x-q.x,dy=(g.y-q.y)*YS;if(Math.abs(dx*ux+dy*uy)<q.r&&Math.abs(dx*nx+dy*ny)<D+4){g.dead=true;ev({k:'puff',x:r1(g.x),y:r1(g.y-14),c:'#b08a5a',n:6})}}};

 // ======================================================== 13 RIMOR: Kopfschwung, Kopf werfen (zweiter Druck: hinspringen), Der Blick
 A[13]=(p,F,w)=>{if(eigen(p,'a_kopf')){hieb(p,{r:44,w:.7},F.d2,{kb:2,st:2},'#bfffe0');return}hieb(p,F,w.d,{kb:2.6,st:3},'#7affc8');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:F.r*.8,c:'#7affc8'})};
 S[13]=(p,F)=>{const k=eigen(p,'a_kopf');if(k){if(k.age>=FLUG){const x=k.x,y=k.y;k.dead=true;sprung(p,x,y,20,24,q=>{alle(q,32,m=>tr(q,m,40,{kb:3,ur:'s1',sx:q.x,sy:q.y}));wumm(q,32,'#7affc8',3)})}return}
  const z=punkt(p);wurf(p,'kopf',z.x,z.y,{r:F.k,d:F.d,la:F.la,mul:konter(p)});p.cd=Math.min(p.cd||0,40);ev({k:'sfx',s:'bogen',x:r1(p.x),y:r1(p.y)})};
 UPD.a_kopf=(q,o,k)=>{if(k<=FLUG){q.x+=q.vx;q.y+=q.vy;if(k<FLUG)return;q.vx=q.vy=0;const n=alle(q,q.r,m=>tr(o,m,q.d,{kb:2,ur:'s1',sx:q.x,sy:q.y,mul:q.mul}));if(n&&q.aid===o.aid)o.hitC=true;wumm(q,q.r,'#7affc8',3);return}
  if(evo(o,1)&&k%40===0)alle(q,40,m=>{if(m.isHero)tr(o,m,10,{kb:0,st:0,dt:true,ur:'s1',sx:q.x,sy:q.y,col:'#7affc8'})});
  if(k>FLUG+q.la||o.down){q.dead=true;ev({k:'puff',x:r1(q.x),y:r1(q.y-10),c:'#7affc8',n:10});if(!o.down)ruhe(o,.5)}};
 WURF.add('a_kopf');
 // Der Kopf sieht in die Buesche: Gegner im Umkreis sind fuer Rimors Team sichtbar
 const e0=arEnemies;arEnemies=function(){e0();const V=Wv;if(!an())return;for(const q of V.proj){if(q.t!=='a_kopf'||q.dead||q.age<FLUG)continue;const o=V.P[q.o];if(!o)continue;
   for(const m of V.P)if(m&&m.hm&&!arFriend(o,m)&&Math.hypot(m.x-q.x,(m.y-q.y)*YS)<70)for(const f of V.P)if(f&&(f===o||arFriend(o,f)))m.hm&=~(1<<f.slot)}};
 const ultiR=p=>{const F=W5(13).u,q=UQ(p);let n=0;for(const m of Wv.M)if(m.isHero&&lebt(m)&&kegel(p,m,F.r,F.w)&&!zu(p,m)){AU.hau(p,q,m,F.d,{kb:1.8,sx:p.x,sy:p.y,col:'#7affc8'});if(!m.down){m.stun=Math.max(m.stun||0,F.st);m.dash=0;m.rush=null;n++;stelle(p,'stein',m.x,m.y,14,{la:F.st})}}
  stelle(p,'blick',p.x,p.y,F.r,{col:Math.round(p.aim*100)/100});ev({k:'shake',v:4});if(n)ev({k:'num',x:r1(p.x),y:r1(p.y-70),v:'ERSTARRT!',c:'#7affc8'})};
 UPD.a_blick=(q,o,k)=>{if(k>40)q.dead=true};
 UPD.a_stein=(q,o,k)=>{if(k>q.la)q.dead=true};

 // ======================================================== 14 NELL: Kralle, Licht aus, Er steht auf
 A[14]=(p,F,w)=>{const dk=p.dunkel>0,s=W5(14).s;schuss(p,'kralle',p.aim,F.r,F.v,F.b,w.d*(dk?s.mul:1),{durch:1,col:dk?1:0,o1:{mul:konter(p),kb:1.4,heal:dk&&evo(p,1)?.4:0}});
  if(p.invis>20)p.invis=20;ev({k:'sfx',s:'swing',w:9,x:r1(p.x),y:r1(p.y),h:0})};
 UPD.a_kralle=(q,o)=>{flieg(q,o,'#b77aff')};
 // s.k von Nell ist nur der kleine Zielkreis beim Zielen (arena_steuer.js, vorschau.js), es gibt keine Flaechenwirkung
 S[14]=(p,F)=>{p.invis=F.la;p.dunkel=F.la+60;ev({k:'puff',x:r1(p.x),y:r1(p.y-16),c:'#2a1a3a',n:14});ev({k:'sfx',s:'magic'})};
 const ultiN=p=>{const F=W5(14).u;p.riese=F.la;stelle(p,'riese',p.x,p.y,F.k,{d:F.d,la:F.la});ev({k:'shake',v:5})};
 UPD.a_riese=(q,o,k)=>{if(o.down||k>q.la){q.dead=true;o.riese=0;return}q.x=o.x;q.y=o.y;if(k%30===15){alle(q,q.r,m=>AU.hau(o,UQ(o),m,q.d,{kb:2.5,sx:q.x,sy:q.y,col:'#b77aff'}));ev({k:'ring',x:r1(q.x),y:r1(q.y),r:q.r,c:'#b77aff'})}};

 // ======================================================== 15 TOVA: Tatze und Lanze, Ansturm, Gebruell
 // Tatze breit vorn, die Lanze sticht schmal und weit (LANGE LANZE: weiter und haerter). Die Lanze trifft alle auf ihrer Linie
 A[15]=(p,F,w)=>{const l=evo(p,0)?F.la3:F.la;hieb(p,F,w.d*(1-F.la),{kb:2.4,st:3},'#ffe0b0');hieb(p,{r:evo(p,0)?F.r3:F.r2,w:.14},w.d*l,{kb:1.6,st:2},'#e8d080');ev({k:'shake',v:1})};
 // Ansturm: schwaecher als Ogruks, dafuer wirft der Panda den ersten getroffenen Helden zur Seite (Ogruk: nach vorn und Taumeln). PANDAWUT: danach kurz schneller angreifen
 S[15]=(p,F)=>{let erst=null;const a=p.aim;
  sturm(p,F.r,F.v,{w:F.b,d:F.d,o1:{kb:2,st:3},je:m=>{if(erst||!m.isHero||!lebt(m))return;erst=m;const nx=-Math.sin(a),ny=Math.cos(a),s=(m.x-p.x)*nx+(m.y-p.y)*YS*ny<0?-1:1;
    tr(p,m,F.wd,{kb:F.wk,st:F.wu,ur:'s1',sx:m.x-s*nx*20,sy:m.y-s*ny*16});ev({k:'dust',x:r1(m.x),y:r1(m.y),d:s*nx>0?-1:1});ev({k:'num',x:r1(m.x),y:r1(m.y-60),v:'WEG!',c:'#ffd890'});ev({k:'shake',v:2})},
   ende:q=>{if(evo(q,1)){q.pw=F.pw;ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'PANDAWUT!',c:'#ffd890'})}}});ev({k:'shake',v:3})};
 // PANDAWUT: p.pw Bilder lang laedt Tova 1,2-mal so schnell nach und schlaegt schneller zu
 {const w1=updWP;updWP=function(p,inp){if(!an()||!(p.pw>0)||p.down||p.gone)return w1(p,inp);p.pw--;p.amo=Math.min(STEUER.N,(p.amo??STEUER.N)+.2/AH.lade(p)*FLOTT.k(p));const s=p.st,b=s.as,B=s.as=b*1.2;try{return w1(p,inp)}finally{s.as=s.as===B?b:s.as/1.2}}}
 const ultiT=p=>{const F=W5(15).u,q=UQ(p);for(const m of Wv.M)if(m.isHero&&lebt(m)&&kegel(p,m,F.r,F.w)&&!zu(p,m)){AU.hau(p,q,m,F.d,{kb:6,sx:p.x,sy:p.y,col:'#ffd890'});if(!m.down){m.angst=F.fl;m.angX=p.x;m.angY=p.y}}
  stelle(p,'bruell',p.x,p.y,F.r,{col:Math.round(p.aim*100)/100});ev({k:'shake',v:7});ev({k:'sfx',s:'heavy',x:r1(p.x),y:r1(p.y)})};
 UPD.a_bruell=(q,o,k)=>{if(k>36)q.dead=true};

 // ======================================================== 16 ESKARON: Koenigswort, Schattenthron, Kniet nieder
 // Zu Fuss (Thron steht als Kanone, ist zerstoert oder kommt gerade zurueck): Zepterhieb statt Koenigswort
 A[16]=(p,F,w)=>{if(fuss(p)){hieb(p,{r:64,w:.95},w.d*.85,{kb:3,st:3},'#d8a8ff');ev({k:'ring',x:r1(p.x),y:r1(p.y),r:46,c:'#d8a8ff'});ev({k:'sfx',s:'swing',w:9,x:r1(p.x),y:r1(p.y),h:0});return}schuss(p,'welle',p.aim,F.r,F.v,F.b,w.d,{durch:1,o1:{mul:konter(p),kb:2.6,st:3}});ev({k:'sfx',s:'magic'})};
 UPD.a_welle=(q,o)=>{flieg(q,o,'#b46aff')};
 // Eskaron sitzt am Anfang auf dem Thron. Erster Druck: der Thron bleibt als Kanone stehen (hat Leben, Gegner koennen ihn zerstoeren), Eskaron geht zu Fuss weiter.
 // Zweiter Druck: er springt zurueck auf den Thron. Ist der Thron zerstoert, spielt er zu Fuss, bis der Thron nach WEG Bildern wiederkommt und zu ihm laeuft.
 // Der Thron steht s.la Bilder (HOFSTAAT laenger), dann laeuft er von selbst zurueck. a_thron col: <=0 steht (Betrag = Anteil Leben, fuer Gaeste), 2 laeuft zurueck zu Eskaron. a_thronweg: unsichtbare Uhr, solange der Thron zerstoert ist
 const WEG=600,fuss=p=>!!p&&p.ci===16&&Wv.proj.some(q=>q.o===p.slot&&!q.dead&&(q.t==='a_thron'||q.t==='a_thronweg'));
 Object.assign(MT,{a_thron:{n:'Thron',r:14,h:44,k:'a_thron',boss:true}});
 S[16]=(p,F)=>{const t=eigen(p,'a_thron');
  if(t&&t.col!==2){const x=t.x,y=t.y;sprung(p,x,y,22,40,q=>{const u=eigen(p,'a_thron');if(u&&u.col!==2){u.dead=true;alle(q,50,m=>tr(p,m,F.d,{kb:5,ur:'s1',sx:q.x,sy:q.y}));wumm(q,50,'#b46aff',5);ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#b46aff',n:18})}});ruhe(p,.5);return}
  if(fuss(p)){ev({k:'num',x:r1(p.x),y:r1(p.y-70),v:'DER THRON KOMMT',c:'#d8a8ff'});p.cd=Math.max(p.cd||0,30);return}
  const hp=Math.round(p.maxhp*.5);stelle(p,'thron',p.x,p.y,16,{d:F.d,k:F.k,la:F.la,sch:evo(p,0)?32:50,hp,maxhp:hp,col:-1,flash:0});p.cd=Math.min(p.cd||0,40);ev({k:'puff',x:r1(p.x),y:r1(p.y-20),c:'#b46aff',n:16})};
 UPD.a_thron=(q,o,k)=>{if(o.down){aus(q,'#b46aff');return}
  if(q.col===2){const dx=o.x-q.x,dy=(o.y-q.y)*YS,L=Math.hypot(dx,dy);   // laeuft zu Eskaron und setzt ihn wieder auf
   if(L<14||k>900){q.dead=true;ev({k:'ring',x:r1(o.x),y:r1(o.y),r:40,c:'#d8a8ff'});ev({k:'puff',x:r1(o.x),y:r1(o.y-20),c:'#b46aff',n:20});ev({k:'num',x:r1(o.x),y:r1(o.y-80),v:'AUF DEN THRON!',c:'#d8a8ff'});ev({k:'sfx',s:'magic'});return}
   const v=Math.min(4.2,L);q.vx=dx/L*v;q.vy=dy/L*v/YS;q.x+=q.vx;q.y+=q.vy;return}
  if(q.hp<=0){q.dead=true;stelle(o,'thronweg',o.x,o.y,0,{la:evo(o,1)?WEG*.7:WEG});wumm(q,40,'#b46aff',4);ev({k:'puff',x:r1(q.x),y:r1(q.y-20),c:'#2a1240',n:30});ev({k:'shake',v:4});ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'THRON ZERSTOERT!',c:'#ff8a9a'});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});return}
  if(q.la&&k>=q.la){q.col=2;ev({k:'num',x:r1(q.x),y:r1(q.y-70),v:'DER THRON KOMMT!',c:'#d8a8ff'});return}   // s.la: so lange steht er (HOFSTAAT laenger), dann laeuft er zu Eskaron zurueck
  q.col=-Math.max(.01,Math.round(q.hp/q.maxhp*100)/100);if(q.flash>0)q.flash--;
  if(k%q.sch===q.sch-1){let b=null,bd=q.k;for(const m of Wv.M)if(m.isHero&&lebt(m)&&!(m.invis>0)){const d=dist(q,m);if(d<bd){bd=d;b=m}}
   if(b){const a=Math.atan2((b.y-q.y)*YS,b.x-q.x),v=4.4;stelle(o,'thronschuss',q.x+Math.cos(a)*10,q.y+Math.sin(a)*8,6,{vx:Math.cos(a)*v,vy:Math.sin(a)*v/YS,n:Math.round(q.k/v),d:q.d/2,k3:1,z:K3D.hAt(q.x,q.y),gerade:1,o1:{kb:1.5,ur:'s1'}});ev({k:'sfx',s:'magic'})}}};   // z: ohne Hoehe trifft ein gerader Schuss in 3D nichts
 // Der zerstoerte Thron kommt nach einer Weile wieder: von der eigenen Basis (im Showdown aus einiger Entfernung) laeuft er zu Eskaron
 UPD.a_thronweg=(q,o,k)=>{if(o.down){q.dead=true;return}q.x=o.x;q.y=o.y;if(k<q.la)return;q.dead=true;
  let x,y;const B=Wv.am!=='ffa'&&arBs(o.team);if(B&&Math.hypot(B.x-o.x,(B.y-o.y)*YS)>80){x=B.x;y=B.y}else{const a=o.aim+Math.PI;x=o.x+Math.cos(a)*200;y=o.y+Math.sin(a)*200/YS}
  const s=arSz();x=clamp(x,20,s.w-20);y=clamp(y,20,s.h-20);stelle(o,'thron',x,y,16,{col:2,hp:1,maxhp:1});ev({k:'puff',x:r1(x),y:r1(y-20),c:'#b46aff',n:20});ev({k:'num',x:r1(o.x),y:r1(o.y-70),v:'DER THRON KOMMT!',c:'#d8a8ff'})};
 // Gegner koennen den stehenden Thron treffen wie einen Begleiter
 {const e1=arEnemies;arEnemies=function(){e1();const V=Wv;if(!an()||!V.en)return;for(const q of V.proj){if(q.t!=='a_thron'||q.dead||q.col===2||!(q.hp>0))continue;const o=V.P[q.o];if(!o)continue;
   V.P.forEach((m,i)=>{if(m&&m!==o&&!arFriend(o,m)&&V.en[i])V.en[i].push(q)})}}}
 UPD.a_thronschuss=(q,o)=>{flieg(q,o,'#d8a8ff')};
 const ultiE=p=>{const F=W5(16).u,a=punkt(p);sprung(p,a.x,a.y,40,64,o=>{const q=UQ(o);let n=0;for(const m of Wv.M)if(m.isHero&&lebt(m)&&dist(o,m)<F.k+MT[m.t].r){AU.hau(o,q,m,F.d,{kb:0,sx:o.x,sy:o.y,col:'#b46aff'});if(!m.down){m.stun=Math.max(m.stun||0,F.st);m.dash=0;m.rush=null;n++;stelle(o,'krone',m.x,m.y,10,{la:F.st})}}
   stelle(o,'knie',o.x,o.y,F.k,{});ev({k:'shake',v:8});ev({k:'sfx',s:'heavy',x:r1(o.x),y:r1(o.y)});if(n)ev({k:'num',x:r1(o.x),y:r1(o.y-80),v:'KNIET NIEDER!',c:'#d8a8ff'})});if(p.lu)p.lu.r=F.k};   // lu.r: Bots laufen aus dem Landekreis (arena_bots.js)
 UPD.a_krone=(q,o,k)=>{if(k>q.la)q.dead=true};
 UPD.a_knie=(q,o,k)=>{if(k>40)q.dead=true};

 // ======================================================== ULTIMATES (R = Reichweite, in der Bots sie einsetzen)
 AU.U[12]={n:'ERDWALL',R:120,f:ultiG};
 AU.U[13]={n:'DER BLICK',R:160,weg:1,f:ultiR};
 AU.U[14]={n:'ER STEHT AUF',R:70,f:ultiN};
 AU.U[15]={n:'GEBRUELL',R:140,weg:1,f:ultiT};
 AU.U[16]={n:'KNIET NIEDER',R:160,f:ultiE};

 // ======================================================== ZUSTAENDE: Flucht, Nells Riese, Eskaron ohne Thron schneller
 function zwang(p,inp){if(p.dunkel>0)p.dunkel--;if(p.riese>0)p.riese--;if(p.schlamm>0)p.schlamm--;
  if(p.angst>0){p.angst--;if(p.down)p.angst=0;else{const a=Math.atan2(p.y-p.angY,p.x-p.angX);if(!p.bot)bufW(p,inp);if(p.buf)p.buf=null;if(p.angst%14===0)ev({k:'num',x:r1(p.x),y:r1(p.y-58),v:'!',c:'#ffd890'});return{ax:Math.cos(a),ay:Math.sin(a)}}}
  return inp}
 const tempo=p=>(p.riese>0?.6:fuss(p)?1.3:1)*(p.schlamm>0?KLUMPEN.f:1)*(FLOTT.schnell()?FLOTT.F():Wv.v3&&Wv.am!=='ffa'?1.06:1);   // im 3 gegen 3 und SHOWDOWN so schnell wie im SURVIVAL (tempo_neu.js), sonst in 3D 6 % schneller
 function lauf(p,inp,f){if(!an()||p.down||p.gone)return f(p,inp);const q=tempo(p),st=p.st;if(q===1)return f(p,zwang(p,inp));const a=st.spd,b=st.spd=a*q;try{return f(p,zwang(p,inp))}finally{st.spd=st.spd===b?a:st.spd/q}}
 const h0=H3.hero;H3.hero=function(p,inp){return lauf(p,inp,h0)};
 const w0=updWP;updWP=function(p,inp){if(an()&&Wv.v3)return w0(p,inp);return lauf(p,inp,w0)};
 const k0=arKO;arKO=function(v,k){if(v){v.angst=v.riese=v.dunkel=v.pw=v.schlamm=0}k0(v,k)};

 // ======================================================== MALACHARS KNECHTE: in der Arena haben sie Leben (weniger als ein Held), Gegner koennen sie treffen und toeten
 Object.assign(MT,{knecht:{n:'Knecht',r:8,h:30,k:'knecht'}});
 {const s5=S[5];S[5]=function(p,...r){const n=Wv.al.length,e=s5.call(this,p,...r);if(an())for(const a of Wv.al.slice(n)){if(a.o!==p.slot||a.isComp)continue;
   const hp=Math.round(p.maxhp*(a.kind==='giant'?.6:a.kind==='knight'?.45:.3));Object.assign(a,{knecht:1,t:'knecht',hp,maxhp:hp,flash:0,id:a.id??++Wv.mid})}return e}}
 {const e2=arEnemies;arEnemies=function(){e2();const V=Wv;if(!an()||!V.en)return;for(const a of V.al){if(a.flash>0)a.flash--;if(!a.knecht||a.act==='die'||a.act==='rise'||!(a.hp>0))continue;const o=V.P[a.o];if(!o)continue;
   V.P.forEach((m,i)=>{if(m&&m!==o&&!arFriend(o,m)&&V.en[i])V.en[i].push(a)})}}}
 {const h0=hitArena;hitArena=function(p,m,...r){const d=h0(p,m,...r);if(m&&m.knecht&&m.hp<=0&&m.act!=='die'){m.act='die';m.at=0;m.life=0;ev({k:'puff',x:r1(m.x),y:r1(m.y-10),c:'#3ddc84',n:14});ev({k:'sfx',s:'block'})}return d}}
 // ======================================================== ZEICHNEN (2D-Bild, in 3D als Tafel)
 const ERDE=['#7a5434','#a8804e','#5a3a20'];
 const klumpen=(c,r)=>{circ(c,0,0,r+1.4,OUT);circ(c,0,0,r,ERDE[0]);circ(c,-r*.3,-r*.3,r*.42,ERDE[1])};
 BILD.a_klumpen={B:0,H:[18,18,34,8],h:q=>{oval(q.x,q.y,5,'#000',null,.25);const y=q.y-16+Math.sin(q.age*.5)*1.2;circ(ctx,q.x,y,7.4,OUT);circ(ctx,q.x,y,6,'#6a4628');circ(ctx,q.x-2,y-2,2.6,'#9a7048');
  for(let i=1;i<=3;i++){const u=(q.age*.12+i/3)%1;ctx.save();ctx.globalAlpha=1-u;circ(ctx,q.x-q.vx*i*2.2,y+3+u*12,2.2-u,'#5a3a20');ctx.restore()}}};
 BILD.a_schlamm={B:16,H:[14,14,20,4],b:(q,k)=>{const f=clamp(Math.min(k/5,(q.la-k)/8),0,1);oval(q.x,q.y+1,15,'#4a3018','#8a6034',.6*f,1.5)},
  h:(q,k)=>{const f=clamp((q.la-k)/8,0,1);for(let i=0;i<3;i++){const u=(k*.06+i/3)%1;ctx.save();ctx.globalAlpha=(1-u)*f;circ(ctx,q.x+(i-1)*7,q.y-6-u*8,2,'#6a4628');ctx.restore()}}};
 BILD.a_erde={B:0,H:[16,16,30,6],h:q=>{oval(q.x,q.y,4,'#000',null,.25);drehe(q,16,c=>{klumpen(c,4.4);c.fillStyle='rgba(168,128,78,.5)';c.fillRect(-12,-1,8,2)})}};
 BILD.a_grube={B:q=>q.r+4,H:0,b:(q,k)=>{if(q.col===1){const f=clamp((50-k)/14,0,1);oval(q.x,q.y,q.r,'#140a04','#a8804e',.85*f,2.5);for(let i=0;i<7;i++){const a=i/7*TAU;circ(ctx,q.x+Math.cos(a)*q.r,q.y+Math.sin(a)*q.r*.55,3,ERDE[i%3])}return}
   if(k<20){oval(q.x,q.y,q.r*(k/20),'#5a3a20',null,.5);return}if(feind(q))return;oval(q.x,q.y,q.r,null,'#e8c080',.55+.15*Math.sin(tick*.15),1.4);oval(q.x,q.y,q.r*.6,'#3a2414',null,.25)}};
 function wall(q,k){const a=q.col,ux=-Math.sin(a),uy=Math.cos(a)/YS,n=Math.max(5,Math.round(q.r/9)),h=24*Math.min(1,k/6)*clamp((q.la+60-k)/20,0,1)||24*Math.min(1,k/6);
  const L=[];for(let i=0;i<=n;i++){const u=(i/n-.5)*2*q.r;L.push({x:q.x+ux*u,y:q.y+uy*u,i})}L.sort((A,B)=>A.y-B.y);
  for(const s of L){const g=h*(s.i%2?1:.82);poly(ctx,[{x:s.x-8,y:s.y+2},{x:s.x-5,y:s.y-g},{x:s.x+5,y:s.y-g-2},{x:s.x+8,y:s.y+2}],OUT);poly(ctx,[{x:s.x-6.5,y:s.y+1},{x:s.x-4,y:s.y-g+1.5},{x:s.x+4,y:s.y-g},{x:s.x+6.5,y:s.y+1}],ERDE[s.i%3]);
   circ(ctx,s.x-1.5,s.y-g*.6,2,ERDE[1])}}
 BILD.a_wall={B:q=>q.r+10,H:q=>[q.r+12,q.r+12,40,10],b:q=>{const a=q.col;ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,1/YS);ctx.rotate(a+Math.PI/2);ctx.globalAlpha=.4;ctx.fillStyle='#3a2414';ctx.fillRect(-q.r-6,-9,2*q.r+12,18);ctx.restore()},h:(q,k)=>wall(q,k)};
 // Rimor
 const schaedel=(c,x,y,s,gl)=>{hdGlow(x,y,14*s,'122,255,200',.45,1);circ(c,x,y,7*s,OUT);circ(c,x,y,5.8*s,'#9ab8ac');rc(c,x,y+4*s,6*s,4*s,'#9ab8ac');circ(c,x-2.2*s,y-.5*s,1.6*s,'#0a1a14');circ(c,x+2.2*s,y-.5*s,1.6*s,'#0a1a14');
  circ(c,x-2.2*s,y-.5*s,.9*s,gl);circ(c,x+2.2*s,y-.5*s,.9*s,gl);for(let i=0;i<5;i++){const a=-1.3+i*.65;Lp(c,{x:x+Math.cos(a)*5*s,y:y-Math.sin(a+1.57)*-5*s-7*s},{x:x+Math.cos(a)*6*s,y:y-10*s-Math.abs(i-2)*-1*s},1.6*s,'#7affc8')}};
 BILD.a_kopf={B:q=>q.age>=FLUG?q.r+3:0,H:[22,22,110,8],b:(q,k)=>{if(k<FLUG)return;const f=k<FLUG+14?1-(k-FLUG)/14:0;if(f>0)oval(q.x,q.y,q.r,'#103a2a','#7affc8',.5*f,2);oval(q.x,q.y,70,null,feind(q)?'#ff4050':'#7affc8',.25,1)},
  h:(q,k)=>{if(k<FLUG){const h=bogen(k);oval(q.x,q.y,5,'#000',null,.3);ctx.save();ctx.translate(q.x,q.y-h);ctx.rotate(k*.3);schaedel(ctx,0,0,.8,'#eafff4');ctx.restore();return}schaedel(ctx,q.x,q.y-9+Math.sin(k*.08)*1.5,1,'#7affc8')}};
 const faecher=(q,R,a,w,f,c1,c2)=>{ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,1/YS);ctx.globalAlpha=clamp(f,0,1)*.45;ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,a-w,a+w);ctx.closePath();ctx.fill();ctx.globalAlpha=clamp(f,0,1);ctx.strokeStyle=c2;ctx.lineWidth=2;ctx.stroke();ctx.restore()};
 BILD.a_blick={B:q=>q.r+4,H:0,b:(q,k)=>faecher(q,q.r*Math.min(1,k/6),q.col,W5(13).u.w,1-k/40,'#7affc8','#eafff4')};
 BILD.a_stein={B:16,H:[14,14,60,6],h:(q,k)=>{const f=Math.min(1,k/6,(W5(13).u.st-k)/10);if(f<=0)return;ctx.save();ctx.globalAlpha=clamp(f,0,1)*.6;oval(q.x,q.y,13,'#7affc8',null,.5);for(let i=0;i<3;i++){const a=tick*.06+i*2.1;circ(ctx,q.x+Math.cos(a)*12,q.y-30+Math.sin(a)*4,2.2,'#7affc8')}ctx.restore()}};
 // Nell
 BILD.a_kralle={B:0,H:[22,22,40,8],h:q=>{hdGlow(q.x,q.y-18,16,'183,122,255',.45,1);drehe(q,18,c=>{for(const d of[-4,0,4]){c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(-14,d*1.6);c.quadraticCurveTo(0,d*1.2-3,12,d);c.stroke();c.strokeStyle=q.col?'#e0c0ff':'#9a5aff';c.lineWidth=2;c.stroke()}})}};
 function riese(q,k){const f=Math.min(1,k/14)*clamp((W5(14).u.la-k)/16,0,1);if(f<=0)return;const x=q.x,y=q.y,h=96*f,sw=Math.sin(k*.21)*10;ctx.save();ctx.globalAlpha=.66*f;
  poly(ctx,[{x:x-26,y:y-4},{x:x-30,y:y-h*.6},{x:x-18,y:y-h*.9},{x:x+18,y:y-h*.9},{x:x+30,y:y-h*.6},{x:x+26,y:y-4}],'#130d1c');circ(ctx,x,y-h,18*f+2,'#130d1c');
  for(const s of[-1,1]){poly(ctx,[{x:x+s*10,y:y-h-12},{x:x+s*20,y:y-h-30},{x:x+s*15,y:y-h-10}],'#130d1c');Lp(ctx,{x:x+s*26,y:y-h*.8},{x:x+s*(46+sw*s),y:y-h*.35},9,'#130d1c');for(let i=-1;i<=1;i++)Lp(ctx,{x:x+s*(46+sw*s),y:y-h*.35},{x:x+s*(54+sw*s),y:y-h*.25+i*6},2.4,'#2a1a3a')}
  ctx.globalAlpha=f;for(const s of[-1,1])circ(ctx,x+s*7,y-h-2,3,'#b77aff');poly(ctx,[{x:x-9,y:y-h+7},{x:x+9,y:y-h+7},{x,y:y-h+11}],'#e8d8ff');ctx.restore();hdGlow(x,y-h,26,'183,122,255',.35*f,1)}
 BILD.a_riese={B:q=>q.r+3,H:[64,64,140,10],b:(q,k)=>{oval(q.x,q.y,q.r,'#0a0612',feind(q)?'#ff4050':'#b77aff',.35,1.5);if(k%30>=15&&k%30<24)oval(q.x,q.y,q.r*(1+(k%30-15)/30),null,'#b77aff',.7,2)},h:(q,k)=>riese(q,k)};
 // Tova
 BILD.a_bruell={B:q=>q.r+4,H:0,b:(q,k)=>{for(let i=0;i<3;i++){const u=(k-i*8)/24;if(u>0&&u<1)faecher(q,q.r*u,q.col,W5(15).u.w,1-u,'#ffd890','#fff4d0')}}};
 // Eskaron
 BILD.a_welle={B:0,H:[30,30,40,8],h:q=>{hdGlow(q.x,q.y-16,22,'180,106,255',.5,1);drehe(q,16,c=>{c.strokeStyle=OUT;c.lineWidth=6;c.beginPath();c.arc(-6,0,q.r,-.9,.9);c.stroke();c.strokeStyle='#b46aff';c.lineWidth=3.6;c.stroke();c.strokeStyle='#f0e0ff';c.lineWidth=1.4;c.stroke()})}};
 function thronB(x,y,f,gl){ctx.save();ctx.globalAlpha=f;hdGlow(x,y-24,30,'180,106,255',.4*f,1.2);poly(ctx,[{x:x-12,y:y},{x:x-13,y:y-50},{x:x-7,y:y-58},{x:x,y:y-54},{x:x+7,y:y-58},{x:x+13,y:y-50},{x:x+12,y:y}],OUT);
  poly(ctx,[{x:x-10,y:y-1},{x:x-11,y:y-48},{x:x-6,y:y-55},{x,y:y-51},{x:x+6,y:y-55},{x:x+11,y:y-48},{x:x+10,y:y-1}],'#3a2a50');rc(ctx,x,y-18,28,8,OUT);rc(ctx,x,y-18,26,6,'#5a3a7a');circ(ctx,x,y-40,3.4,gl);ctx.restore()}
 // Thron am Boden: Kreis der Reichweite und ein Ring, der sein Leben zeigt (col traegt den Anteil, damit auch Gaeste ihn sehen)
 BILD.a_thron={B:24,H:[22,22,70,8],b:q=>{if(q.col===2){oval(q.x,q.y,10,null,'#b46aff',.4,1);return}const fe=feind(q),f=clamp(-q.col||1,0,1);oval(q.x,q.y,W5(16).s.k,null,fe?'#ff4050':'#b46aff',.22,1);
  ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,1/YS);ctx.lineCap='round';ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,21,0,TAU);ctx.stroke();
   ctx.strokeStyle=fe?'#ff5060':f<.35?'#ff9a6a':'#d8a8ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,21,-Math.PI/2,-Math.PI/2+TAU*f);ctx.stroke();ctx.restore()},
  h:(q,k)=>thronB(q.x,q.y-(q.col===2?Math.abs(Math.sin(k*.35))*5:0),.85,'#e8d8ff')};
 BILD.a_thronweg={B:0,H:0,b:()=>{}};
 BILD.a_thronschuss={B:0,H:[12,12,30,6],h:q=>{hdGlow(q.x,q.y-20,10,'216,168,255',.6,1);circ(ctx,q.x,q.y-20,3.6,OUT);circ(ctx,q.x,q.y-20,2.6,'#d8a8ff')}};
 const kronchen=(x,y,c)=>{poly(ctx,[{x:x-7,y},{x:x-8,y:y-8},{x:x-4,y:y-4},{x,y:y-10},{x:x+4,y:y-4},{x:x+8,y:y-8},{x:x+7,y}],OUT);poly(ctx,[{x:x-6,y:y-1},{x:x-6.6,y:y-6},{x:x-3.6,y:y-3},{x,y:y-8},{x:x+3.6,y:y-3},{x:x+6.6,y:y-6},{x:x+6,y:y-1}],c)};
 BILD.a_krone={B:0,H:[14,14,80,4],h:(q,k)=>{const f=Math.min(1,k/6,(W5(16).u.st-k)/10);if(f<=0)return;ctx.save();ctx.globalAlpha=clamp(f,0,1)*.85;hdGlow(q.x,q.y-66,12,'180,106,255',.5,1);kronchen(q.x,q.y-60+Math.sin(k*.15)*2,'#d8a8ff');ctx.restore()}};
 BILD.a_knie={B:q=>q.r+6,H:0,b:(q,k)=>{const u=k/40;oval(q.x,q.y,q.r*(.4+.6*Math.min(1,u*3)),'#2a1240','#d8a8ff',.5*(1-u),3)}};
 return{eigen,kegel,frei,fuss}})();
