// Fallen Thrones - SURVIVAL: Entwicklungen, passive Faehigkeiten und Zustaende der Helden wirken auch auf Monster. Spielregel, rechnet nur der Host
// =====================================================================================
// Die Attacken (arena_attacken.js, arena_neu5.js) setzen Bremse, Wurzeln, Gift, Heilung und Suche nur bei Helden (m.isHero) oder suchen nur in Wv.P. Monster stehen in Wv.al und haben kein isHero.
// Diese Datei haengt sich von aussen an (hitArena, AA.S, AA.UPD) und tut an Monstern dasselbe, mit denselben Zahlen. Alles nur bei Wv.srv: 3 gegen 3, Showdown, Wellen und Duell laufen unveraendert daran vorbei.
// Felder am Monster: slow (gab es schon), fest Bilder festgehalten (greift weiter an), gf Gift {o,t,n}, angst Bilder auf der Flucht. survival.js (schritt) ruft vor() und flucht() und beachtet fest.
// Boss und Elite: dieselbe Regel wie bei den Kumpanen (begleiter_spezial.js): festhalten und betaeuben Elite halb, Boss ein Viertel; bremsen Boss 60 statt 150. Schieben nur leichte Monster (wie survival.js beim Rueckstoss).
const SFAEHIG=(()=>{
 const YS=1.25,{S,UPD,FLUG,alle,tr,stelle,wumm,aus}=AA,evo=AH.evo;
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&(!!Wv.srv||Wv.am==='armee'&&!Wv.fnur),lebt=m=>!!m&&m.mon&&m.hp>0&&m.act!=='die'&&m.act!=='rise';
 const dauer=(m,n)=>m.boss?n>>2:m.el?n>>1:n;
 const brems=(m,n)=>{m.slow=Math.max(m.slow|0,m.boss?Math.round(n*.4):n)},halt=(m,n)=>{m.fest=Math.max(m.fest|0,dauer(m,n))},starr=(m,n)=>{m.stun=Math.max(m.stun|0,dauer(m,n))};
 // Heilung durch einen Treffer: hoechstens drei verschiedene Monster je Schritt zaehlen, weil im 3 gegen 3 hoechstens drei Gegner dastehen
 function heil(p,m,v){if(!(v>0)||p.down||p.gone||p.hp>=p.maxhp)return false;if(p.shF!==Wv.frame){p.shF=Wv.frame;p.shL=[]}const L=p.shL;if(!L.includes(m.id)){if(L.length>=3)return false;L.push(m.id)}
  p.hp=Math.min(p.maxhp,p.hp+v);if(!(p.pvT>Wv.frame)){p.pvT=Wv.frame+24;ev({k:'heal',x:p.x,y:p.y-26,c:'#ff6070'})}return true}

 // ---------------------------------------------------------- TREFFER: was hitArena bei Helden zusaetzlich tut
 {const h0=hitArena;hitArena=function(p,m,base,o){if(!m||!m.mon||!p||!p.isHero||!an())return h0(p,m,base,o);
   const hp0=m.hp,q=PJ&&PJ.o===p.slot?PJ:null,d=h0(p,m,base,o);if(!(d>0))return d;const O=o||{};
   // Lebensraub vom Leben, das wirklich verloren ging, im Massstab des 3 gegen 3 (REGEL.schaden). Der Blutwirbel (Lyra, Spezial) uebergibt bei Monstern heal 0
   let h=(O.heal||0)+(p.br>0?.2:0);if(p.ci===6){h+=PASSIV.PW.blut.a;if(O.heal===0&&p.stu)h+=evo(p,1)?.9:.45}
   if(h)heil(p,m,Math.min(d,hp0)*REGEL.schaden*h);
   const t=q?q.t:'';if(t==='a_wirbel'&&evo(p,1))heil(p,m,p.maxhp*.035);   // Vorgath: BLUTKLINGE
   if(t==='u_hand')heil(p,m,14);                                        // Malachar: SEELENERNTE
   if(!(m.hp>0)||m.act==='die')return d;
   if(O.tau&&!m.boss)starr(m,O.tau);                                     // Ogruk: der Ansturm wirft um
   if(t==='a_riss')brems(m,q.la);else if(t==='a_klumpen')brems(m,AH.W[12].a.bla);else if(t==='a_frost'&&q.durch)brems(m,150);   // Brakk, Gretje, Ulric (PERMAFROST)
   else if(t==='a_wurz')halt(m,q.la);
   if(p.ci===3&&O.ur==='s1'&&!O.dt&&evo(p,1))m.gf={o:p.slot,t:0,n:3};     // Kael: GIFTKLINGE
   return d}}
 // Vor dem eigenen Schritt des Monsters (survival.js): Gift der GIFTKLINGE, wie bei Helden in arena_attacken.js
 function vor(m){const G=m.gf;if(G&&++G.t%40===0){const o=Wv.P[G.o];if(!o||--G.n<=0)m.gf=null;if(o)tr(o,m,14,{ur:'s1',st:0,kb:0,dt:true,sx:m.x,sy:m.y})}}

 // ---------------------------------------------------------- GESCHOSSE UND STELLEN: der Teil fuer Monster laeuft vor dem alten Schritt
 const dazu=(t,f)=>{const u0=UPD[t];UPD[t]=function(q,o,k){if(an()&&o)f(q,o,k);return u0(q,o,k)}};
 dazu('a_gift',(q,o,k)=>{if(k%34===0)alle(q,q.r-4,m=>{if(m.mon)tr(o,m,6,{st:0,kb:0,dt:true,sx:q.x,sy:q.y,col:'#7dff7a'})})});
 dazu('a_wind',q=>{for(const m of Wv.M)if(m.mon&&m.t==='mon'&&lebt(m)&&dist(q,m)<q.r+9){m.kvx=q.vx;m.kvy=q.vy}});
 dazu('a_kopf',(q,o,k)=>{if(k>FLUG&&k%40===0&&evo(o,1))alle(q,40,m=>{if(m.mon)tr(o,m,10,{kb:0,st:0,dt:true,ur:'s1',sx:q.x,sy:q.y,col:'#7affc8'})})});
 // Grube: schnappt beim ersten Monster zu, das wirklich getroffen wird (nicht bei eingerollten oder eingegrabenen)
 dazu('a_grube',(q,o,k)=>{if(q.col===1||k>q.la||k<20||o.down&&k>60)return;for(const m of Wv.M){if(!lebt(m)||Math.hypot(m.x-q.x,(m.y-q.y)*YS)>q.r||!tr(o,m,q.d,{kb:0,ur:'s1',sx:q.x,sy:q.y}))continue;halt(m,q.fe);
   q.col=1;q.age=0;wumm(q,q.r,'#7a5432',3);ev({k:'num',x:r1(m.x),y:r1(m.y-60),v:'GRUBE!',c:'#e8c080'});return}});
 // Schattenthron: schiesst auf das naechste Monster
 dazu('a_thron',(q,o,k)=>{if(o.down||q.col===2||!(q.hp>0)||q.la&&k>=q.la||k%q.sch!==q.sch-1)return;let b=null,bd=q.k;for(const m of Wv.M)if(lebt(m)){const d=dist(q,m);if(d<bd){bd=d;b=m}}
  if(b){const a=Math.atan2((b.y-q.y)*YS,b.x-q.x),v=4.4;stelle(o,'thronschuss',q.x+Math.cos(a)*10,q.y+Math.sin(a)*8,6,{vx:Math.cos(a)*v,vy:Math.sin(a)*v/YS,n:Math.round(q.k/v),d:q.d/2,k3:1,z:K3D.hAt(q.x,q.y),gerade:1,o1:{kb:1.5,ur:'s1'}});ev({k:'sfx',s:'magic'})}});   // z: ohne Hoehe trifft ein gerader Schuss in 3D nichts

 // ---------------------------------------------------------- SPEZIAL
 // Voltar: der Kugelblitz springt auch von Monster zu Monster (STURMKUGELN fuenfmal), EXPLOSIVLADUNG trifft die Nachbarn
 {const s0=S[8];S[8]=function(p,F){const L=Wv.proj.length,r=s0(p,F);if(!an())return r;for(const q of Wv.proj.slice(L)){if(q.t!=='a_kugel')continue;const n0=q.nach;q.nach=(m,n)=>{if(!m.mon)return n0(m,n);if(!n)return;
    if(evo(p,1)&&!q.ex){q.ex=1;alle(q,46,g=>{if(g!==m)tr(p,g,60,{ur:'s1',kb:3,sx:q.x,sy:q.y})});wumm(q,46,'#9fe8ff',3)}
    let b=null,bd=112;for(const g of Wv.M){if(!lebt(g)||q.hs.includes(g))continue;const d=dist(q,g);if(d<bd){bd=d;b=g}}
    if(!b||q.sp--<=0){aus(q,'#9fe8ff');return}q.z2=b;q.n=q.age+60;q.d=Math.max(30,q.d*(evo(p,0)?.85:.65));if(q.hs.length>1)q.hs=[m];ev({k:'sfx',s:'zap'})}}return r}}
 // Tova: der Panda wirft das erste getroffene leichte Monster zur Seite
 {const s0=S[15];S[15]=function(p,F){const r=s0(p,F);if(!an()||!p.stu)return r;const j0=p.stu.je,a=p.aim;let erst=null;p.stu.je=m=>{if(!m.mon)return j0&&j0(m);if(erst||!lebt(m)||m.t!=='mon')return;erst=m;const nx=-Math.sin(a),ny=Math.cos(a),s=(m.x-p.x)*nx+(m.y-p.y)*YS*ny<0?-1:1;
    tr(p,m,F.wd,{kb:F.wk,st:F.wu,ur:'s1',sx:m.x-s*nx*20,sy:m.y-s*ny*16});ev({k:'num',x:r1(m.x),y:r1(m.y-60),v:'WEG!',c:'#ffd890'});ev({k:'shake',v:2})};return r}}
 // ---------------------------------------------------------- ULTIMATES (arena_ulti.js, arena_neu5.js): dieselben Masse und Zahlen, gesucht wird unter den Monstern
 const U=AU.U,hz=m=>typeof m.z==='number'?m.z:K3D.hAt(m.x,m.y),monster=()=>Wv.al.filter(lebt);
 const zusatz=(ci,f)=>{const f0=U[ci].f;U[ci].f=p=>{f0(p);if(an())f(p)}},stelleS=p=>({x:p.x,y:p.y,S:p.uS||(p.uS=[])});
 const kegel=(p,m,F)=>{const dx=m.x-p.x,dy=(m.y-p.y)*YS,d=Math.hypot(dx,dy);if(d>F.r+MT[m.t].r)return false;if(d<12)return true;const a=Math.atan2(dy,dx)-p.aim;return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<F.w&&STEUER.bahn(p,m)};
 // Kael: TAUSEND SCHNITTE springt bis zu fuenfmal von Monster zu Monster. Ohne Monster in Reichweite bleibt es beim alten Satz nach vorn
 {const f0=U[3].f;U[3].f=p=>{if(!an()||p.feind)return f0(p);const S0=p.uS,L=[],C=Math.cos(p.aim),I=Math.sin(p.aim),R=AH.W[3].u.r;let n=0;
   const wahl=()=>{let b=null,bs=1e9;for(const m of Wv.al){if(!lebt(m)||hz(m)-hz(p)>16.5)continue;const dx=m.x-p.x,dy=(m.y-p.y)/.8,d=Math.hypot(dx,dy);if(d>(n?130:R+20)||!n&&(dx*C+dy*I<-12||Math.abs(dy*C-dx*I)>34))continue;const s=d+L.filter(h=>h===m).length*200;if(s<bs){bs=s;b=m}}return b};
   const los=()=>{const m=n<5?wahl():null;if(!m){if(!n)f0(p);else p.inv=Math.max(p.inv,10);return}n++;L.push(m);const w=Math.atan2((m.y-p.y)/.8,m.x-p.x),x0=p.x,y0=p.y,ab=15+(m.boss?m.r*.6:0);
    AA.sprung(p,m.x+Math.cos(w)*ab,m.y+Math.sin(w)*ab*.8,10,6,()=>{if(lebt(m)&&dist(p,m)<46+(m.boss?m.r:0)){AU.hau(p,{x:p.x,y:p.y,S:S0},m,24,{frz:40,kb:n===5?5:0,sx:x0,sy:y0,col:'#d0a0ff',ur:'u'});ev({k:'slash',x:m.x,y:m.y-20})}ev({k:'puff',x:r1(p.x),y:r1(p.y-14),c:'#5b2a8c',n:8});p.f=m.x>=p.x?1:-1;p.aim=Math.atan2((m.y-p.y)/.8,m.x-p.x);if(Wv.phase==='fight')los()})};los()}}
 // Gretje: ERDWALL trifft beim Aufsteigen und haelt Monster und ihre geraden Schuesse auf
 zusatz(12,p=>{const F=AH.W[12].u,c=Math.cos(p.aim),s=Math.sin(p.aim),x=p.x+c*52,y=p.y+s*52/YS,q=stelleS(p);for(const m of monster()){const dx=m.x-x,dy=(m.y-y)*YS;if(Math.abs(dy*c-dx*s)<F.b+MT[m.t].r&&Math.abs(dx*c+dy*s)<12+MT[m.t].r)AU.hau(p,q,m,F.d,{kb:4,sx:p.x,sy:p.y})}});
 const WAELLE={};   // je Platz der stehende Wall: H3.world rechnet jedes Geschoss einzeln, Wv.proj zeigt dann nur dieses eine
 dazu('a_wall',(q,o,k)=>{if(k>q.la)return;const a=q.col,nx=Math.cos(a),ny=Math.sin(a),D=10;
  for(const m of Wv.al){if(!lebt(m))continue;const dx=m.x-q.x,dy=(m.y-q.y)*YS,lang=dy*nx-dx*ny,quer=dx*nx+dy*ny,i='m'+m.id;if(Math.abs(lang)>q.r+6){q.sd[i]=0;continue}
   const s=q.sd[i]||(quer<0?-1:1);if(quer*s<D){m.x=q.x-lang*ny+s*D*nx;m.y=q.y+(lang*nx+s*D*ny)/YS;m.kvx=m.kvy=0}else q.sd[i]=s}
  WAELLE[q.o]=q;q.wf=Wv.frame});
 for(const t of['a_mblitz','a_mfeuer'])dazu(t,g=>{for(const i in WAELLE){const q=WAELLE[i];if(q.dead||Wv.frame-q.wf>1||Wv.frame<q.wf||g.dead)continue;const nx=Math.cos(q.col),ny=Math.sin(q.col),dx=g.x-q.x,dy=(g.y-q.y)*YS;if(Math.abs(dy*nx-dx*ny)<q.r&&Math.abs(dx*nx+dy*ny)<14){g.dead=true;ev({k:'puff',x:r1(g.x),y:r1(g.y-14),c:'#b08a5a',n:6})}}});
 // Rimor: DER BLICK laesst erstarren. Der Boss laesst sich nicht betaeuben (survival_bosse.js), er friert wie bei jeder Einfrier-Attacke kurz ein
 const bann=(p,m,n)=>{if(m.boss)m.frz=Math.max(m.frz|0,Math.min(20,dauer(m,n)));else starr(m,n)};
 zusatz(13,p=>{const F=AH.W[13].u,q=stelleS(p);let n=0;for(const m of monster())if(kegel(p,m,F)){AU.hau(p,q,m,F.d,{kb:1.8,sx:p.x,sy:p.y,col:'#7affc8'});if(lebt(m)){bann(p,m,F.st);n++;stelle(p,'stein',m.x,m.y,14,{la:dauer(m,F.st)})}}if(n)ev({k:'num',x:r1(p.x),y:r1(p.y-70),v:'ERSTARRT!',c:'#7affc8'})});
 // Tova: GEBRUELL jagt Monster in die Flucht (Elite halb so lang, der Boss bleibt stehen)
 zusatz(15,p=>{const F=AH.W[15].u,q=stelleS(p);for(const m of monster())if(kegel(p,m,F)){AU.hau(p,q,m,F.d,{kb:6,sx:p.x,sy:p.y,col:'#ffd890'});if(lebt(m)&&!m.boss){m.angst=Math.max(m.angst|0,dauer(m,F.fl));m.angX=p.x;m.angY=p.y}}});
 function flucht(m){if(!(m.angst>0))return false;m.angst--;m.ma='';m.li=null;m.rush=0;m.act='walk';const dx=m.x-m.angX,dy=(m.y-m.angY)*YS,L=Math.hypot(dx,dy)||1;if(m.angst%14===0){m.wpf=0;ev({k:'num',x:r1(m.x),y:r1(m.y-50),v:'!',c:'#ffd890'})}MON.geh(m,m.x+dx/L*60,m.y+dy/L*60/YS,m.sp*MON.TEMPO*(m.slow>0?.5:1));if(!m.angst)m.wpf=0;return true}
 // Eskaron: KNIET NIEDER, bei der Landung
 zusatz(16,p=>{const l=p.lu;if(!l)return;const f0=l.f,F=AH.W[16].u;l.f=o=>{f0&&f0(o);const q=stelleS(o);let n=0;for(const m of monster())if(dist(o,m)<F.k+MT[m.t].r){AU.hau(o,q,m,F.d,{kb:0,sx:o.x,sy:o.y,col:'#b46aff'});if(lebt(m)){bann(o,m,F.st);n++;stelle(o,'krone',m.x,m.y,10,{la:dauer(m,F.st)})}}if(n)ev({k:'num',x:r1(o.x),y:r1(o.y-80),v:'KNIET NIEDER!',c:'#d8a8ff'})}});
 // Malachar und Seraphine: die Einschlaege suchen sich zuerst Monster im gezielten Kreis
 for(const[ci,t]of[[5,'u_hand'],[7,'u_licht']]){const f0=U[ci].f;U[ci].f=p=>{const n=Wv.proj.length;f0(p);if(!an())return;const F=AA.punkt(p),R=AH.W[ci].u.k,L=monster().filter(m=>hz(m)-hz(p)<=16.5&&dist(F,m)<R+9),Q=Wv.proj.slice(n).filter(q=>q.t===t);if(L.length)Q.forEach((q,i)=>{const z=L[i%L.length];q.z2=z;q.x=z.x;q.y=z.y;q.age=-Math.floor(i/L.length)*24})}}
 // Ulrics Woelfe laufen Monstern nach, Voltars Blitze fallen auf Monster unter der Wolke
 {const WOLKE={},u0=updWProj;updWProj=function(){if(an())for(const q of Wv.proj){const h=Wv.P[q.o];if(h&&h.feind)continue;if(q.t==='u_wolf'&&!q.dead){let b=null,bd=120;for(const m of Wv.al)if(lebt(m)&&!q.hs.includes(m)){const d=dist(q,m);if(d<bd){bd=d;b=m}}
    if(b){let a=Math.atan2(q.vy/.8,q.vx);const d=Math.atan2((b.y-q.y)/.8,b.x-q.x)-a;a+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-.055,.055);q.vx=Math.cos(a)*3.5;q.vy=Math.sin(a)*2.8}}
   else if(q.t==='u_wolke')WOLKE[q.o]=q;else if(q.t==='u_blitz'&&!q.mz2){q.mz2=1;const w=WOLKE[q.o];if(w&&w.S===q.S){const L=Wv.al.filter(m=>lebt(m)&&dist(w,m)<w.r+6);if(L.length){const m=L[Math.random()*L.length|0];q.x=m.x;q.y=m.y}}}}
   return u0.apply(this,arguments)}}
 return{vor,flucht,dauer,brems,halt,starr,heil,lebt}})();
