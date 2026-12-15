// REISE: Raeume, Raumwechsel, Bosse und Sieg im Wellen-Modus. Raum und Boss haengen nur an der Wellen-Nummer, darum stimmen sie online ohne eigene Daten.
// Die Bilder selbst stehen in wellen_raeume.js (RAEUME[welt][raum]), die Bosse in wellen_bosse.js.
const REISE=(()=>{
 const raum=n=>Math.floor((Math.max(1,n)-1)/5)%4;                                  // 0..3
 const runde=n=>Math.floor((Math.max(1,n)-1)/20);                                  // 0 = bis zum Thron, danach endlos
 const boss=(w,n)=>{const r=raum(n),B=WORLDS[w].boss;return r===0?B[0]:r===1?B[1]:r===2?B[0]+'2':'koenig'+w}; // Schluessel in MT
 // Raumwechsel in der Pause nach jedem Boss. Alles folgt aus V.pt: ab ZU schliesst das Tor, bei UM wird getauscht, ab AUF oeffnet es, bei ENDE ist es weg
 const ZU=70,UM=102,AUF=172,ENDE=204,wechsel=V=>!!V&&!V.arena&&V.phase==='break'&&V.wave%5===0;
 const nr=V=>raum(wechsel(V)&&V.pt>=UM?V.wave+1:V.wave);
 const info=V=>RAEUME[V.world||0][nr(V)];
 const zu=V=>wechsel(V)&&V.pt<ENDE;                                                // so lange oeffnet sich keine Auswahl
 const extra=V=>V.wave%5===0?ENDE:0;                                               // um so viel laenger dauert diese Pause

 // ---------------------------------------------------------- BILDER: nur der aktuelle und der naechste Raum liegen im Speicher
 const L=new Map();                                                                // Schluessel -> {b:Ebene, it:Rest der Zeichnung oder null}
 const key=(w,r)=>w*4+r;
 function beginn(w,r){const k=key(w,r),R=RAEUME[w][r];let e=L.get(k);if(e)return e;if(R.alt)e={b:ARNS[w],it:null,alt:1};
  else{let it;const b=mkLayer(g=>{it=R.karte(g)});e={b,it}}L.set(k,e);return e}
 const schritt=e=>{if(e.it&&e.it.next().done)e.it=null;return!e.it};
 function ganz(w,r){const e=beginn(w,r);while(!schritt(e));return e.b}
 function weg(a,b){for(const[k,e]of L)if(k!==a&&k!==b){if(!e.alt)e.b.width=e.b.height=0;L.delete(k)}}
 function bild(V){const w=V.world||0,r=nr(V),n=raum(V.wave+(V.wave%5===0?1:5)),b=ganz(w,r);
  // vorzeichnen: ein kleines Stueck je Bild, in der Pause vor dem Boss und (falls noch noetig) bis zum Raumwechsel
  if(n!==r&&V.phase==='break'&&V.wave%5>=3||wechsel(V)){const e=beginn(w,n);schritt(e)}
  weg(key(w,r),key(w,n));const R=RAEUME[w][r];HD.light=R.licht||HDLIGHT[w];return b}
 function leben(V){info(V).leben()}

 // ---------------------------------------------------------- RAUMWECHSEL: zwei Torfluegel schliessen sich, darauf steht der Name des neuen Raums
 const TF=[['#2c6b7e','#0c2c3a','#d4b050'],['#5a3c2e','#1a0d09','#ff8a30'],['#6f9fc0','#1e3f60','#e8f8ff'],['#4a3826','#130d07','#9aff6a']];
 function fluegel(w,x0,s,q){const[a,b,c]=TF[w],B=CW/2+8,x=s<0?x0-B:x0;ctx.save();ctx.fillStyle=KU.lg(ctx,x,0,x+B,0,s<0?[b,a]:[a,b]);ctx.fillRect(x,0,B,H);
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x,i*58+18,B,3);ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x,i*58+21,B,1)}
  for(let i=0;i<4;i++){const X=x0+s*(26+i*64);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X-2,0,4,H);for(let j=0;j<5;j++){circ(ctx,X,j*58+20,3.4,'#0008');circ(ctx,X-.6,j*58+19.2,2.4,c)}}
  ctx.fillStyle=c;ctx.fillRect(s<0?x0-3:x0,0,3,H);ctx.restore()}
 function zeichne(V){if(!wechsel(V)||V.pt<ZU||V.pt>=ENDE)return;const w=V.world||0,t=V.pt,q=t<UM?ease((t-ZU)/(UM-ZU)):t<AUF?1:1-ease((t-AUF)/(ENDE-AUF)),B=CW/2+8,c=TF[w][2];
  fluegel(w,W/2-B*(1-q),-1,q);fluegel(w,W/2+B*(1-q),1,q);if(q<1)return;
  const n=V.wave+1,R=RAEUME[w][raum(n)],u=clamp((t-UM)/16,0,1);ctx.save();ctx.globalAlpha=u;ctx.fillStyle='rgba(2,6,12,.72)';ctx.fillRect(-OX,92,CW,84);ctx.fillStyle=c;ctx.fillRect(-OX,92,CW,2);ctx.fillRect(-OX,174,CW,2);
  txt('RAUM '+(raum(n)+1)+' VON 4',W/2,102,8,'#ffffff','center');txt(R.n,W/2,118,R.n.length>24?16:24,c,'center','#000');txt(R.s,W/2,152,8,'#dfe8ee','center');
  for(let i=0;i<4;i++){const X=W/2-36+i*24,da=i<=raum(n);if(i)ctx.fillStyle=da?c:'#3a4650',ctx.fillRect(X-18,192.5,12,2);if(i===3)drawCrown(X,199,da?1:.8);else circ(ctx,X,193.5,da?5:4,da?c:'#3a4650')}ctx.restore()}
 // Host: der Klang zum Tor
 function tick(V){if(wechsel(V)&&V.pt===ZU)ev({k:'sfx',s:'raumwechsel'})}

 // ---------------------------------------------------------- SIEG
 // davud_siege: {"welt-stufe":Anzahl}. Gezaehlt wird auf jedem Geraet einmal je Runde
 let S={};try{S=JSON.parse(store.get('davud_siege')||'{}')||{}}catch(e){S={}}
 function merke(V){if(V.siegM||!V.over||!V.over.sieg)return;V.siegM=1;const k=(V.over.wd||0)+'-'+(V.over.df??1);S[k]=(S[k]||0)+1;store.set('davud_siege',JSON.stringify(S))}
 const siege=(w,d)=>w===undefined?Object.values(S).reduce((a,b)=>a+b,0):S[w+'-'+(d??1)]||0;
 // Der Koenig faellt zum ersten Mal: alles uebrige vergeht, ein kurzer Moment ohne Schaden, dann das Ergebnis mit over.sieg
 const SG=150;
 function gefallen(V,m){if(MT[m.t].kw===undefined||V.erob||runde(V.wave)>0)return;V.erob=1;V.sg=SG;V.q=[];for(const o of V.M)if(o!==m&&o.act!=='die'){o.act='die';o.at=0;o.wk=0;ev({k:'puff',x:o.x,y:o.y-10,c:'#ffe080',n:10})}
  for(const p of V.P)if(p&&!p.gone&&p.down){p.down=false;p.hp=p.maxhp*.3;p.act='idle';p.at=0;p.buf=null;p.inv=60}}
 // true = die Runde ist gerade zu Ende gegangen
 function siegT(V){if(!(V.sg>0))return false;if(V.sg===SG-40){V.banner='DER THRON IST EUER';V.bsub=WORLDS[V.world||0].n+' IST BEFREIT';if(V.np<2)V.banner='DER THRON IST DEIN';ev({k:'sfx',s:'thronsieg'});for(const p of V.P)if(p&&!p.gone){ev({k:'ring',x:p.x,y:p.y,r:60,c:'#ffd040'});ev({k:'puff',x:p.x,y:p.y-20,c:'#ffd040',n:36})}}
  if(--V.sg>0)return false;V.phase='over';V.pt=60;makeSummary();V.over.sieg=true;V.over.erobert=true;merke(V);return true}
 const torZu=V=>wechsel(V)&&V.pt>=ZU&&V.pt<ENDE;
 // Nach dem Sieg weiterspielen (nur Solo oder Host): zurueck in die Runde, Pause, dann endlos weiter
 function weiter(){const V=Wv;if(!V||V.arena||NET.role==='guest'||!V.over||!V.over.sieg||V.phase!=='over')return false;V.over=null;V.M=[];V.q=[];V.sg=V.au=V.zl=0;texts=[];fxs=[];scene='waves';waveClear();V.banner='DER WEG GEHT WEITER';V.bsub='AB JETZT OHNE ENDE';sendWaveSnap();return true}
 return{raum,runde,boss,nr,info,bild,leben,zu,extra,zeichne,tick,merke,siege,weiter,wechsel,gefallen,siegT,torZu,ENDE,L}})();
