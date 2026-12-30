// Fallen Thrones - BURG GEGEN BURG online. Nur der Host rechnet den Sturm (burg_sturm.js), Gaeste bekommen ihn mit dem Kampfbild ('as') und zeigen ihn. Gaeste schicken nur ihre normalen Eingaben, die Kreise wertet der Host aus.
// Es gibt keinen eigenen Rundenstart: steht bg im Bild, ist der Gast im Sturm, fehlt es, ist er wieder draussen. Darum stimmt es auch nach einem Aussetzer beim naechsten Bild.
// o.bg = [Nummer, Phase, Zeit, LOS (ein Bit je Platz), Leben je Ding, Kessel, Flicken, Katapult], nur im Sturm, in jedem Bild
//  Kessel = [Ruhe, Kreis, Pech] oder 0, Flicken = [Rest in Promille, gerade dabei], Katapult = [Ruhe, Kreis] oder [Ruhe, Kreis, Flugzeit, Ziel x, y, z] oder 0
// o.bG = [Nummer, Kampf, stuermt, Sturm, Anfangszeit der Ansage, Ergebnisse, Dinge [Art, x, y, volles Leben], Kessel [x, y], Flicken [x, y], Katapult [x, y]], nur wenn es sich aendert. Fehlt einem Gast die Nummer, fragt er nach (bgf)
// Lobby (o.bg) und Start (cfg.srv.bg) sagen, was der Host eingestellt hat: 0 oder nichts = bisheriger ARENA-KAMPF, sonst 1 + 2 * Bits der Mechaniken
// Wuensche der Gaeste: {t:'bgl'} LOS getippt, {t:'bgf'} bG noch einmal schicken
// =====================================================================================
const BSNETZ=(()=>{
 const B=BSTURM,PH=['zeig','kampf','ende','aus'],ART=['tor','stein','thron'],NAME_={tor:'BURGTOR',stein:'SCHILDSTEIN',thron:'THRON'},OFT=3,gast=()=>NET.role==='guest';
 // ---------------------------------------------------------- HOST
 let nr=0,alt='',noch=0;
 const fest=K=>[K.n,K.an,K.st,K.t0|0,K.erg.map(e=>[e.s,e.weg?1:0,e.zeit|0,Math.round(e.sch*1000)/1000]),K.ob.map(o=>[ART.indexOf(o.burg),Math.round(o.x),Math.round(o.y),o.maxhp]),[K.kessel.x,K.kessel.y],[K.flick.x,K.flick.y],[K.kata.x,K.kata.y]];
 function oft(K){const k=K.kessel,f=K.flick,c=K.kata,w=c.flug;return[nr,PH.indexOf(K.ph),K.t|0,Object.keys(K.los||{}).reduce((n,i)=>n|1<<i,0),K.ob.map(o=>Math.ceil(Math.max(0,o.hp))),k.ruhe>0||k.drin>0||k.pech>0?[k.ruhe===Infinity?0:k.ruhe,k.drin,k.pech]:0,[Math.ceil(f.rest*1000),f.an],w?[c.ruhe,c.drin,w.t,Math.round(w.x1),Math.round(w.y1),Math.round(w.z1)]:c.ruhe>0||c.drin>0?[c.ruhe===Infinity?0:c.ruhe,c.drin]:0]}
 {const a0=sendAll;sendAll=function(o){if(o&&NET.role==='host'){
    if(o.t==='lobby'&&sel&&sel.srv&&B.zahl())o.bg=B.zahl();
    else if(o.t==='start'&&o.cfg&&o.cfg.srv&&o.cfg.srv.ar&&!o.cfg.srv.ka&&B.zahl())o.cfg.srv.bg=B.zahl();
    else if(o.t==='as'){const K=B.ka();if(K&&K.ob){const F=fest(K),s=JSON.stringify(F);if(s!==alt){alt=s;nr=nr%999+1;noch=OFT}o.bg=oft(K);if(noch>0){noch--;o.bG=[nr,...F]}}}}
   return a0(o)}}
 {const h0=onHostData;onHostData=function(s,d){if(d&&d.t==='bgl'){B.tippt(s);return}if(d&&d.t==='bgf'){noch=Math.max(noch,1);return}return h0(s,d)}}
 // ---------------------------------------------------------- GAST
 let fragT=-99;
 // Der Gast betritt den Sturm oder den naechsten Aufbau: gleiche Mauer an gleicher Stelle in der Liste wie beim Host, sonst passen die Leben aus dem Bild nicht
 function rein(f){const V=Wv,[r,n,an,st,t0,erg,ob,ke,fl,ka]=f,neu=!V.ka||!V.ka.sturm||V.ka.leer||V.ka.st!==st||V.ka.n!==n,K=neu?{n,sturm:1,ph:'zeig',t:t0,runde:1,sc:[0,0],letzt:-1,vor:V.P.map(()=>[]),los:{}}:V.ka;
  if(neu&&typeof BAU!=='undefined'&&BAU.zu)BAU.zu();
  Object.assign(K,{nr:r,an,ab:1-an,st,t0,leer:0,erg:erg.map(e=>({s:e[0],weg:!!e[1],zeit:e[2],sch:e[3]}))});V.ka=K;if(!neu)return false;
  const bes=Math.max(0,V.du.sl.indexOf(K.ab));K.ob=ob.map(a=>{const art=ART[a[0]];return{burg:art,name:NAME_[art],x:a[1],y:a[2],z:K3D.hAt(a[1],a[2]),hp:a[3],maxhp:a[3],r:art==='tor'?14:art==='stein'?12:16,bes,o:-1,bau:1,act:'idle',aim:0,f:1,fl:0}});
  K.tor=K.ob[0];K.thron=K.ob[K.ob.length-1];K.kessel={x:ke[0],y:ke[1],ruhe:0,drin:0,pech:0};K.flick={x:fl[0],y:fl[1],rest:0,an:0};K.kata={x:ka[0],y:ka[1],ruhe:0,drin:0,flug:null};
  V.wl=V.wl.filter(w=>!w.burg).concat(B.mauern(K.ab));if(typeof TORE!=='undefined'){TORE.zu();TORE.auf(K.ab*2)}return true}
 function raus(){const V=Wv;V.ka=null;V.wl=V.wl.filter(w=>!w.burg);if(typeof TORE!=='undefined')TORE.zu()}
 function stand(q){const K=Wv.ka,[,ph,t,los,hp,ke,fl,ka]=q;K.ph=PH[ph]||'aus';K.t=t;K.los={};for(let i=0;i<6;i++)if(los>>i&1)K.los[i]=1;
  K.ob.forEach((o,i)=>{const h=hp[i]|0;o.fl=h<o.hp?6:Math.max(0,o.fl-2);o.hp=h;o.tot=h>0?0:1});
  Object.assign(K.kessel,ke?{ruhe:ke[0],drin:ke[1],pech:ke[2]}:{ruhe:0,drin:0,pech:0});K.flick.rest=fl[0]/1000;K.flick.an=fl[1];
  const c=K.kata;c.ruhe=ka?ka[0]:0;c.drin=ka?ka[1]:0;c.schuss=c.ruhe>0?(Wv.frame|0)-(B.WERTE.KATA_RUHE-c.ruhe)||-1:0;c.flug=ka&&ka.length>2?{t:ka[2],x0:c.x,y0:c.y,z0:K3D.hAt(c.x,c.y),x1:ka[3],y1:ka[4],z1:ka[5]}:null}
 // Vor dem alten Weg (die Mauer muss schon in der Liste stehen, Ereignisse sollen den neuen Stand sehen), Phase und Uhr danach noch einmal: survival_duell_arena.js setzt sie aus seinem eigenen Feld
 {const g0=applyArenaSnap;applyArenaSnap=function(d){const V=Wv;if(!d||!V||!V.arena||!V.du||!gast())return g0(d);let ort=false;const drin=()=>!!(Wv.ka&&Wv.ka.sturm);SDUELL.voll();
   if(d.bg){if(d.bG&&d.bG[0]===d.bg[0]&&(!drin()||Wv.ka.nr!==d.bG[0]))ort=rein(d.bG);
    if(!drin())V.ka={sturm:1,leer:1,ph:'aus',t:0,n:0,st:0,an:0,ab:1,runde:1,sc:[0,0],letzt:-1,vor:[],erg:[],ob:null,los:{}};   // weiss noch nicht, wie die Burg aussieht: nichts zeigen, nachfragen
    if(Wv.ka.nr===d.bg[0])stand(d.bg);else if(tick-fragT>15||tick<fragT){fragT=tick;sendHost({t:'bgf'})}}
   else if(drin()){raus();ort=true}
   const K=Wv.ka,p=K&&K.sturm?[K.ph,K.t]:null;g0(d);if(p&&Wv.ka===K){K.ph=p[0];K.t=p[1];for(const q of Wv.P)if(q){q.team=q.side===K.an?1:0;if(q.down)q.bgR=q.side===K.an?B.WERTE.WIEDER_AN:B.WERTE.WIEDER_AB}}
   if(ort){const me=Wv.P[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}}}
 {const o0=onGuestData;onGuestData=function(d){if(d&&d.t==='lobby')B.vomHost(d.bg|0);else if(d&&d.t==='start'&&d.cfg&&d.cfg.srv&&!d.cfg.srv.ka)B.vomHost(d.cfg.srv.bg|0);return o0(d)}}
 return{}})();
