// Fallen Thrones - SURVIVAL: Entwicklungen, passive Faehigkeiten und Zustaende der Helden wirken auch auf Monster. Spielregel, rechnet nur der Host
// =====================================================================================
// Die Attacken (arena_attacken.js, arena_neu5.js) setzen Bremse, Wurzeln, Gift, Heilung und Suche nur bei Helden (m.isHero) oder suchen nur in Wv.P. Monster stehen in Wv.al und haben kein isHero.
// Diese Datei haengt sich von aussen an (hitArena, AA.S, AA.UPD) und tut an Monstern dasselbe, mit denselben Zahlen. Alles nur bei Wv.srv: 3 gegen 3, Showdown, Wellen und Duell laufen unveraendert daran vorbei.
// Felder am Monster: slow (gab es schon), fest Bilder festgehalten (greift weiter an), gf Gift {o,t,n}. survival.js (schritt) ruft vor() und beachtet fest.
// Boss und Elite: dieselbe Regel wie bei den Kumpanen (begleiter_spezial.js): festhalten und betaeuben Elite halb, Boss ein Viertel; bremsen Boss 60 statt 150. Schieben nur leichte Monster (wie survival.js beim Rueckstoss).
const SFAEHIG=(()=>{
 const YS=1.25,{S,UPD,FLUG,alle,tr,stelle,wumm,aus}=AA,evo=AH.evo;
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!!Wv.srv,lebt=m=>!!m&&m.mon&&m.hp>0&&m.act!=='die'&&m.act!=='rise';
 const dauer=(m,n)=>m.boss?n>>2:m.el?n>>1:n;
 const brems=(m,n)=>{m.slow=Math.max(m.slow|0,m.boss?Math.round(n*.4):n)},halt=(m,n)=>{m.fest=Math.max(m.fest|0,dauer(m,n))},starr=(m,n)=>{m.stun=Math.max(m.stun|0,dauer(m,n))};
 // Heilung durch einen Treffer: hoechstens drei verschiedene Monster je Schritt zaehlen, weil im 3 gegen 3 hoechstens drei Gegner dastehen
 function heil(p,m,v){if(!(v>0)||p.down||p.gone||p.hp>=p.maxhp)return false;if(p.shF!==Wv.frame){p.shF=Wv.frame;p.shL=[]}const L=p.shL;if(!L.includes(m.id)){if(L.length>=3)return false;L.push(m.id)}
  p.hp=Math.min(p.maxhp,p.hp+v);if(!(p.pvT>Wv.frame)){p.pvT=Wv.frame+24;ev({k:'heal',x:p.x,y:p.y-26,c:'#ff6070'})}return true}

 // ---------------------------------------------------------- TREFFER: was hitArena bei Helden zusaetzlich tut
 {const h0=hitArena;hitArena=function(p,m,base,o){if(!m||!m.mon||!p||!p.isHero||!an())return h0(p,m,base,o);
   const hp0=m.hp,q=PJ&&PJ.o===p.slot?PJ:null,d=h0(p,m,base,o);if(!(d>0))return d;const O=o||{};
   // Lebensraub vom Leben, das wirklich verloren ging, im Massstab des 3 gegen 3 (REGEL.schaden). Der Blutwirbel (Lyra, Spezial) uebergibt bei Monstern heal 0
   let h=O.heal||0;if(p.ci===6){h+=PASSIV.PW.blut.a;if(O.heal===0&&p.stu)h+=evo(p,1)?.9:.45}
   if(h)heil(p,m,Math.min(d,hp0)*REGEL.schaden*h);
   const t=q?q.t:'';if(t==='a_wirbel'&&evo(p,1))heil(p,m,p.maxhp*.035);   // Vorgath: BLUTKLINGE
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
 return{vor,dauer,brems,halt,starr,heil,lebt}})();
