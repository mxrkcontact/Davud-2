// Fallen Thrones - SURVIVAL: Toene (Chat SCHLIFF). Nur Klaenge, die es in ton/klaenge.m4a schon gibt (AUFNAHME.K in klang_echt.js), kein neues Mischen. Nur Ton, nie Spielregel.
// Quellen: SURV.hoer (Welle, Boss, Pause, Tor, Ende, dazu Haendler, Kauf, Bau von BAUTEN) und ein Blick je Schritt auf Wv.al (Monster erscheinen, holen aus, sterben). Das laeuft beim Gast genauso,
// weil act und id im Schnappschuss stehen. Boss-Klaenge (Auftritt, Bruellen, Tod) macht survival_bosse.js selbst.
// Varianten F2a/F2b: FVAR in survival_hud.js (?f2=b oder Speicher davud_schliff)
// =====================================================================================
const STON=(()=>{
 // Eigene Namen fuer sfx(): [Klang aus klaenge.m4a, Lautstaerke, Tonhoehe, Mindestabstand ms]. Monster leiser als Helden, damit 14 auf einmal nicht alles zudecken
 const U={s_blasen:['u_blasen',.7,1.15,140],s_knochen:['u_knochen',.8,.95,140],s_grollen:['u_grollen',1,1,600],s_glocke:['u_glocke',.9,1.15,800],
  s_zweit:['zweit',.5,1.15,260],s_ruf:['koenigruft',.55,1.1,300],s_tgift:['totgift',.8,.9,60],s_twucht:['totwucht',.85,.85,60],s_tblitz:['totblitz',.8,1,60],s_elite:['elite',.6,1.05,1500]};
 for(const k in U){const[n,v,p,l]=U[k];SFXE[k]=()=>{if(typeof AUFNAHME!=='undefined')AUFNAHME.spiel(n,v,p)};SFXL[k]=l;SFXW[k]=.08}
 // Je Monsterart: auf = erscheint am Tor, hol = holt zum Schlag aus, tot = stirbt. Platzhalter (skel, knight, giant) klappern
 const ART={fisch:{auf:'s_blasen',hol:'s_zweit',tot:'s_tgift'},krabbe:{auf:'s_knochen',hol:null,tot:'s_twucht'},aal:{auf:'s_blasen',hol:null,tot:'s_tblitz'},
  ritter:{auf:'s_ruf',hol:'s_zweit',tot:'s_twucht'},skel:{auf:'s_knochen',hol:null,tot:'s_knochen'},knight:{auf:'s_knochen',hol:null,tot:'s_twucht'},giant:{auf:'s_ruf',hol:null,tot:'s_twucht'}};
 // Welle und Boss: F2a Trommeln (wave, waechter), F2b Gong und Glocke (round, tiefe Glocke mit dunklem Chor)
 const F2={a:{welle:['wave'],boss:['waechter']},b:{welle:['round'],boss:['s_glocke','risiko']}};
 // Die drei Klaenge aus survival_wellen.js (wave beim Start, ult in der Pause, ko am Ende) werden im selben Schritt geschluckt und hier ersetzt
 const weg={},Z={schluck:0};
 // Die alten Klaenge von BAUTEN (survival_bau.js, survival_handel.js) kommen im selben Schritt VOR dem SURV.ev: build, kauf, heavy, haendler warten darum in SURVIVAL
 // bis zum Ende des laufenden Ablaufs (Mikroaufgabe, gleiches Bild). Kam dazu ein passendes Ereignis (bau, kauf, haendler, kaputt), faellt der alte Klang weg, sonst spielt er
 const SPAET=new Set(['build','kauf','heavy','haendler']),Q=[],ZU={};let roh=null,plan=false;const merke=()=>{if(!plan){plan=true;Promise.resolve().then(los)}};
 function los(){plan=false;for(const[k,e]of Q.splice(0)){if(ZU[k]>0){ZU[k]--;Z.schluck++;continue}roh(k,e)}for(const k in ZU)delete ZU[k]}
 {const s0=sfx;roh=s0;sfx=function(k,e){const sv=typeof Wv!=='undefined'&&Wv&&Wv.srv;if(weg[k]===tick&&sv){delete weg[k];Z.schluck++;return}
  if(sv&&SPAET.has(k)){merke();Q.push([k,e]);return}return s0(k,e)}}
 const zu=(...L)=>{merke();for(const k of L)ZU[k]=(ZU[k]|0)+1};
 const spiel=(L,e)=>{for(const k of L)sfx(k,e)};
 const ort=i=>{try{const t=SURV.tor(i);return{x:t.x,y:t.y}}catch(f){return null}};
 function hoer(e){if(!e||!e.a||typeof Wv==='undefined'||!Wv||!Wv.srv)return;const V=Wv,S=V.srv,F=F2[FVAR.v('f2')]||F2.a;
  switch(e.a){
   case'welle':weg.wave=tick;spiel(F.welle);break;
   case'boss':weg.wave=tick;spiel(F.boss);break;
   case'pause':if(e.n>0){weg.ult=tick;sfx('lvl')}break;
   case'tor':sfx('s_grollen',ort(e.i));break;
   case'ende':{weg.ko=tick;const n=Math.max(1,e.n|0),neu=typeof SREK!=='undefined'&&n>SREK.wert(S.w,S.df);sfx(neu?'thronsieg':'niederlage');break}
   case'haendler':zu('haendler');roh('haendler');break;
   case'kauf':zu('kauf');roh('kauf');break;
   case'bau':zu('build','kauf');roh('build',e.x!=null?{x:e.x,y:e.y}:null);break;
   case'kaputt':zu('heavy');sfx('s_twucht',e.x!=null?{x:e.x,y:e.y}:null);break}}
 if(typeof SURV!=='undefined'&&SURV.hoer)SURV.hoer(hoer);
 // ---------------------------------------------------------- MONSTER: Wechsel von act je Schritt, dazu Muenzklang, wenn das eigene Geld steigt
 let VW=null,G0=0;const ALT=new Map(),DA=new Set();
 function blick(){const V=Wv;if(V!==VW){VW=V;ALT.clear();G0=-1}if(!V||!V.srv||V.phase!=='fight')return;DA.clear();
  for(const m of V.al){if(!m||!m.mon||m.id==null)continue;DA.add(m.id);const a=ALT.get(m.id),A=m.act;if(a===A)continue;ALT.set(m.id,A);if(m.boss)continue;const P=ART[m.art]||ART.fisch,e={x:m.x,y:m.y};
   if(a===undefined){if(A!=='die'){if(P.auf)sfx(P.auf,e);if(m.el)sfx('s_elite',e)}}
   else if(A==='die')sfx(P.tot,e);
   else if((A==='attack'||A==='light')&&P.hol)sfx(P.hol,e)}
  for(const id of ALT.keys())if(!DA.has(id))ALT.delete(id);
  const g=V.srv.geld?V.srv.geld[mySlot()]|0:0;if(G0>=0&&g>G0)sfx('coin');G0=g}
 {const s0=stepArena;stepArena=function(){s0();if(scene==='arena'&&typeof Wv!=='undefined'&&Wv&&Wv.srv)try{blick()}catch(e){console.error('STON',e)}}}
 return{ART,F2,U,hoer,Z,los}})();
