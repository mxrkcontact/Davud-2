// Fallen Thrones - SURVIVAL: LEXIKON. Was gibt es an Monstern, Bauten und Waren, und eine laufende Vorfuehrung dazu. Seiten und Bedienung: survival_menue.js
// =====================================================================================
// Nichts steht hier doppelt: Namen, Reihen, Wege, Endformen und Waren kommen aus MON, SWEL, BAU, SUPG, TRUPPEN und HAENDLER. Ein neues Monster, ein neuer Weg oder eine neue Ware taucht von selbst auf.
// Nur die kurzen Saetze stehen hier, alle in SATZ. Fehlt einer, bleibt die Seite heil: Waren und Wege nehmen den Text des Spiels, Monster stehen dann ohne Satz da.
// GEGNER: je Karte ein Gruppenbild auf Stufen (Wunsch des Nutzers 22.12.2026), ohne Angriffe: Boss hinten, davor die schweren, die mittleren, vorn die schwachen. Die Reihe kommt aus MON.W (schwer, hp).
// BAUEN und WAREN: VORFUEHRUNG (B), ein kleiner Kampf mit dem echten Spielcode auf einem eigenen leeren Boden (FELD), gerechnet in VORSCHAU.drin. Kein Ton, kein Online, keine Statistik, kein Rekord.
// B ist eine lebende Szene fuer buehne3d.js (bau, bild, nach, sicht, weg). Es laeuft immer hoechstens eine, gebaut wird erst beim Ansehen, weg() gibt alles frei.
// =====================================================================================
const SLEX=(()=>{
 const YS=1.25;
 // ---------------------------------------------------------- SAETZE. Kurz, ohne Zahlen, ohne Umlaute
 const SATZ={
  fisch:'Rennt auf dich zu. Einfach zuschlagen!',graete:'Kommt im Schwarm. Triff viele auf einmal!',krabbe:'Stuermt gerade auf dich los. Geh zur Seite!',aal:'Schiesst Blitze von weit weg. Lauf schnell hin!',
  krebs:'Rollt heran und platzt. Weg da, wenn er aufgeht!',mritter:'Sein Schild haelt vorn alles ab. Geh hinter ihn!',hai:'Rammt dich um. Weich aus, dann ist er muede.',qualle:'Spuckt Gift und ruft Helfer. Besieg sie zuerst!',
  ritter:'Langsam, aber sehr stark. Schlag und weich aus!',kraken:'Rote Kreise? Raus! Fast besiegt wird er wild.',
  schlacker:'Laeuft auf dich zu. Einfach zuschlagen!',glutling:'Ein schneller Schwarm. Triff viele auf einmal!',kettenhund:'Springt in den roten Kreis. Raus da, dann drauf!',schamane:'Wirft Feuer von weit weg. Lauf schnell hin!',
  golem:'Haut langsam auf den Boden. Raus aus dem Kreis!',blaeher:'Blaeht sich auf und platzt. Halte Abstand!',lavawurm:'Graebt sich zu dir. Schlag zu, wenn er oben ist!',obsidian:'Haelt vorn alles ab, stuermt und wird dann muede.',
  glutpriester:'Heilt die anderen Monster. Besieg ihn zuerst!',henker:'Wirbelt mit der Axt. Danach ist ihm schwindlig!',titan:'Feuer, Risse, Steine: Raus aus allem Roten!',
  schlange:'Der staerkste Boss hier. Sie taucht ab und kommt unter dir hoch. Lauf, wenn es rot wird!',koenigin:'Sie wirft Blitze und Quallen. Renn vom Strudel weg und bleib nah bei ihr, wenn sie springt!',
  drache:'Der staerkste Boss hier. Er fliegt hoch und speit Feuer. Bleib nie vor seinem Maul stehen!',koloss:'Rollt los wie eine Kugel. Weich zur Seite aus. Danach ist ihm schwindlig: schlag zu!',
  spinnkoenigin:'Sie legt Eier. Zerschlag sie, bevor Spinnen schluepfen! Netze halten dich fest.',baumriese:'Der staerkste Boss hier. Wurzeln brechen aus dem Boden. Raus aus allem Roten!',
  lichkoenig:'Er weckt tote Monster auf. Lauf quer zu seinem Strahl und geh um den Knochenwall herum!',
  held0:'Helden wie du, aber gegen dich! Sie nutzen Spezial und Ultimate. Kaempft zusammen!',
  arrow:'Schiesst Pfeile auf Monster in der Naehe.',mortar:'Wirft Granaten mitten in die Gruppe.',spawn:'Schickt Truppen, die fuer dich kaempfen.',
  stiefel:'Du laeufst schneller und weichst oefter aus.',flamme:'Deine Treffer setzen Monster in Brand.',frost:'Deine Treffer machen Monster langsam.',hammer:'Immer wieder schlaegt ein Blitz mit ein.',
  spiegel:'Haelt ab und zu einen Treffer ganz ab.',trank:'Heilt dich ganz und danach langsam weiter.',gold:'Eine Zeit lang mehr Geld fuer jedes Monster.',tier:'Ein Thronling kaempft mit dir. Kaufst du ihn dreimal, wird er zweimal groesser.',
  fackel:'Blendet immer wieder alle Monster um dich.',trommel:'Alle treffen haerter. Der Schlag stoesst Monster weg.',feder:'Faellst du um, stehst du einmal wieder auf.',kelch:'Fast besiegt? Dann schlaegst du viel haerter zu!',
  seele:'Was du besiegst, explodiert.',sog:'Zieht Monster heran und friert sie ein.',panzer:'Wer dich trifft, fliegt weg.',komet:'Ein Komet trifft das staerkste Monster.',quell:'Jedes besiegte Monster heilt dich ein wenig.',zeit:'Spezial und Ultimate laden viel schneller.'};
 // ---------------------------------------------------------- EINTRAEGE. {id, g Gruppe, k Schluessel, n Name, u kleine Zeile darunter, d Satz, c Farbe, dazu w Welt oder ty lv w1 w2}
 const welten=()=>typeof SDOCK!=='undefined'?SDOCK.wahl():[0];
 // Je Karte ein Eintrag. R = Reihen von hinten nach vorn, darin {id,k,n,d}
 const MITTEL=120;                                                   // ab so viel Leben (MON.W hp) steht ein leichtes Monster in der mittleren Reihe
 function gegner(){return welten().map(w=>{const E=(k,r)=>({id:'m'+w+k,k,r,w,n:MON.W[k].n,d:SATZ[k]||''}),R=[[],[],[],[]],b=MON.boss(w);if(MON.W[b])for(const k of[b].concat(typeof BOSS2!=='undefined'?(BOSS2.NAMEN[w]||BOSS2.NAMEN[0]).filter(k=>k&&k!==b):[]))R[0].push(E(k,0));
   for(const e of MON.wellen(w).slice().sort((a,b)=>a.ab-b.ab)){const M=MON.W[e.art];if(!M)continue;const r=M.schwer?1:M.hp>=MITTEL?2:3;R[r].push(E(e.art,r))}
   for(const r of R)r.sort((a,b)=>MON.W[b.k].hp-MON.W[a.k].hp).forEach((e,i)=>e.p=i);if(typeof SHELD!=='undefined')R[1].push({id:'m'+w+'held0',k:'held0',r:1,w,n:'HELDEN',d:SATZ.held0,ci:0,p:R[1].length});   // der Staerkste einer Reihe steht in der Mitte
   return{id:'g'+w,g:'gegner',w,n:SDOCK.name(w),c:w===3?'#a8ec5a':w===1?'#ff9a50':'#5fd8ff',R,alle:R.flat()}})}
 const BF={arrow:'#7fc8ff',mortar:'#ffb060',spawn:'#7dff9a'};
 function bauen(){const L=[];for(const ty of BAU.TK){const T=BAU.TYP[ty],[a,B]=SUPG.BAUM[ty],W=SUPG.W;L.push({id:'b'+ty,g:'bauen',k:ty,ty,lv:1,w1:'',w2:'',n:T.n,u:'STUFE 1',d:SATZ[ty]||T.d,c:BF[ty]||'#ffd040'});
   for(const w of a)L.push({id:'b'+ty+w,g:'bauen',k:w,ty,lv:2,w1:w,w2:'',n:W[w].n,u:T.n+' STUFE 2',d:W[w].d,c:W[w].c});
   const da=new Set();for(const w of a)for(const v of B[w]||[]){const z=ty==='spawn'?TRUPPEN.paar(w,v):v;if(da.has(z)||!W[z])continue;da.add(z);L.push({id:'b'+ty+z,g:'bauen',k:z,ty,lv:3,w1:w,w2:v,n:W[z].n,u:ty==='spawn'?W[w].n+' + '+W[v].n:T.n+' STUFE 3',d:W[z].d,c:W[z].c})}
   // Stufe 4: je erster Wahl eine Form, bei der Kaserne der neue Kumpan. w2 ist nur ein Beispiel, damit die Vorfuehrung einen fertigen Bau hat
   if(STUFE4.an())for(const w of a){const z=STUFE4.FORM[ty]&&STUFE4.FORM[ty][w];if(z&&W[z])L.push({id:'b'+ty+z,g:'bauen',k:z,ty,lv:4,w1:w,w2:(B[w]||[])[0],n:W[z].n,u:ty==='spawn'?W[w].n+' STUFE 4':T.n+' STUFE 4',d:W[z].d,c:W[z].c})}}return L}
 // Waren: HAENDLER.katalog() (erst die normalen, dann die Boss-Waren). v = Grundwert von der ersten bis zur hoechsten Stufe. Aeltere Fassung ohne katalog(): nur Name und Satz
 const katalog=()=>HAENDLER.katalog?HAENDLER.katalog():HAENDLER.LISTE.map(i=>HAENDLER.KAT[i]).filter(D=>D).map(D=>({k:D.k,n:D.n,d:D.d,c:D.c,dauer:D.w}));
 function waren(){return katalog().map(D=>{const T=D.text||[],m=T.length-1;return{id:'w'+D.k,g:'waren',k:D.k,n:D.n,boss:!!D.boss,u:D.boss?'GIBT ES NUR NACH DEM BOSS':D.dauer?'HAELT '+D.dauer+' WELLEN':'BLEIBT DIE GANZE RUNDE',v:m<0?'':D.wert+' '+T[0]+(m?' BIS '+T[m]:''),d:SATZ[D.k]||D.d||'',c:D.c}})}
 const liste=g=>{try{return g==='bauen'?bauen():g==='waren'?waren():gegner()}catch(e){console.error('SLEX '+g,e);return[]}};
 // Kleines Bild ohne 3D: beim Laden und wenn 3D nicht geht. Mitte x,y, r Radius
 function zeichen(e,x,y,r){if(!e)return;ctx.save();ctx.translate(x,y);const k=r/10;
  if(!e.g||e.g==='gegner'){ctx.scale(k,k);if(typeof MZEICHEN!=='undefined'&&MZEICHEN[e.k])MZEICHEN[e.k]();else if(typeof SHUD!=='undefined'&&SHUD.zeichen)SHUD.zeichen(e.k,0,0,1)}
  else if(e.g==='bauen'){if(e.ty==='spawn'&&e.lv===3){for(const[w,i]of[[e.w1,-1],[e.w2,1]]){ctx.save();ctx.translate(i*r*.4,0);ctx.scale(k*.4,k*.4);SUPG.zeichen(w,0,0);ctx.restore()}}   // Endform der Truppen: die beiden Wege, aus denen sie wird
   else if(e.lv>3||e.lv>1&&SUPG.WK.includes(e.k)){ctx.scale(k*.62,k*.62);SUPG.zeichen(e.k,0,0)}else{ctx.scale(k*.62,k*.62);BAU.ikon(e.ty,0,4)}}
  else if(HAENDLER.HK.ikon)HAENDLER.HK.ikon(e.k,0,0,e.c,k*.5);ctx.restore()}

 // =====================================================================================
 // VORFUEHRUNG
 // =====================================================================================
 const B={tot:false},NX=34,NY=34,FW=NX*20,FH=NY*16,CXX=FW/2,CYY=FH/2;
 let FELD=null,S=null,wunsch=null,fehler=0;
 // Eigener leerer, flacher Boden fuer die Regeln (Wege, Hoehen, Mauern). Nummer 99: das Wegenetz merkt sich H3 je Nummer
 function feld(){if(FELD)return FELD;const n=NX*NY;return FELD={i:99,id:'lexikon',n:'LEXIKON',d:'',w:FW,h:FH,nx:NX,ny:NY,lv:new Int8Array(n),rp:new Int8Array(n).fill(-1),sol:new Uint8Array(n),pl:null,platten:[],ramps:[],walls:[],mauern:[],bush:[],crates:[],barrels:[],eggs:[],flut:null,band:null,baender:[],gleis:0,latern:[],nebel:false,sprung:[],portal:[],
  mitte:[CXX,CYY],ffa:[],base:[{x:60,y:CYY},{x:FW-60,y:CYY}],prin:[[60,CYY],[FW-60,CYY]],srv:true,rand:[],tore:[{x:FW-60,y:60,dx:-1,dy:0,n:'TOR'}],start:[[CXX,CYY]],bauplatz:[],haendler:[60,60]}}
 // fn laeuft in der Welt der Vorfuehrung. Danach ist alles wie vorher
 function drin(s,fn){const M0=K3D.M,z=SURV._bau?null:[SURV.ziel,SURV.ziele,SURV.treffer];K3D.M=feld();
  if(z){const t0=SURV.treffer;SURV.ziel=BAU.ziel;SURV.ziele=BAU.ziele;SURV.treffer=(m,p,d,o)=>p&&(p.bau||p.trp)?BAU.trifft(m,p,d):t0(m,p,d,o)}   // vor der ersten Runde haengen Bauten und Truppen noch nicht in der Zielwahl
  try{return VORSCHAU.drin(s,()=>{ARENA.x0=8;ARENA.x1=FW-8;ARENA.y0=8;ARENA.y1=FH-8;return fn()})}finally{K3D.M=M0;if(z)[SURV.ziel,SURV.ziele,SURV.treffer]=z}}
 const lebt=m=>m.mon&&m.act!=='die'&&m.hp>0,ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS);

 // ---------------------------------------------------------- AUFSTELLUNG
 // Ein Monster an die Stelle setzen (Winkel a, Abstand d von der Mitte), mit den echten Werten einer ruhigen Welle
 function setz(art,a,d,hp=1){const m=SURV.spawn(art,0,0);if(!m)return null;m.x=CXX+Math.cos(a)*d;m.y=CYY+Math.sin(a)*d/YS;m.z=0;m.f=Math.cos(a)>0?-1:1;m.hp=m.maxhp=Math.round(m.maxhp*hp);m.cd=Math.min(m.cd,40);return m}
 const laeufer=(w,n)=>MON.wellen(w).filter(e=>MON.W[e.art]&&!MON.W[e.art].schwer).sort((a,b)=>a.ab-b.ab)[n||0].art,schuetze=w=>{const e=MON.wellen(w).find(e=>MON.W[e.art]&&MON.W[e.art].sv);return e?e.art:laeufer(w)};
 function neu(e,ci,w){const V={P:[],M:[],proj:[],tw:[],al:[],wave:1,phase:'fight',pt:0,bt:0,q:[],spT:0,frame:300,mid:1000,np:1,over:null,qn:0,banner:'',bsub:'',df:1,arena:true,am:'tdm',ami:0,world:w,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[],wl:[],bar:[],lat:[],v3:true,map3d:99,bau:[],bfl:[],
   srv:{welle:1,phase:'kampf',pt:0,geld:[1e6],uebrig:0,rekord:0,warte:[],kills:0,n:0,df:1,w,boss:null,rd:[]}};
  const s={V,G:null,id:'lex'+e.id,art:'arena',parts:[],texts:[],fxs:[],d3:true,t:0,ende:0,e,ci,w,held:null,b:null,puppen:[],W:new Map(),X:new Map(),kam:S&&S.e.id===e.id?S.kam:null,zeig:true,welle:0};
  drin(s,()=>{const V=Wv,p=mkWP(0,ci);Object.assign(p,{team:0,bot:false,t:'hero',isHero:true,id:900,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x:CXX,y:CYY,spT:0,haN:0,faT:0,trT:0});p.base=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci));p.maxhp=p.hp=p.base;p.st.crit=-1;p.evo=[-1,-1,-1,-1];p.evoQ=[];p.ka=V.frame;p.uc=0;p.it={};V.P=[p];s.held=p;
   LEBEN.init(V);SPRUNG.init(V);
   if(e.g==='gegner'){s.zeig=false;p.x=60;s.fig=[];for(const q of e.alle){const o=ort(e,q);if(q.ci!=null){const h=mkWP(5,q.ci);Object.assign(h,{team:1,bot:true,feind:1,t:'hero',isHero:true,id:905,invis:0,skin:w===3?92:90+(w===1?1:0),evo:[-1,-1,-1,-1],evoQ:[],x:CXX+o.x,y:(CYY*YS+o.z)/YS,z:0,f:1,it:{}});s.fig.push({p:h,q,h:o.h});continue}const n=MON.W[q.k].gruppe?3:1;for(let i=0;i<n;i++){const m=setz(q.k,0,0);if(!m)continue;m.act='idle';m.at=9;m.z=0;m.x=CXX+o.x+(n>1?[0,-17,16][i]:0);m.y=(CYY*YS+o.z+(n>1?[7,-4,-6][i]:0))/YS;m.f=1;s.fig.push({m,q,h:o.h})}}V.bau=[]}
   else if(e.g==='bauen'){p.x-=190;p.y+=20;s.zeig=false;const b=s.b={id:1,ty:e.ty,lv:e.lv,x:CXX-(e.ty==='spawn'?34:44),y:CYY-(e.ty==='spawn'?18:-6),z:0,o:0,hp:900,maxhp:900,cd:30,spT:90,aim:0,sh:0,bl:0,tot:0,bau:1,t:'bau',r:12,slot:0,w1:e.w1,w2:e.w2};V.bau=[b];
     if(e.ty==='spawn'){b.aim=.5;b.voll=1;b.kr={x:CXX+12,y:CYY+12,r:60,v:1,n:TRUPPEN.zahl(b)}}else b.aim=-.3}
   H3.place(p);p.sx=p.x;p.sy=p.y;p.aim=p.la=-.4;p.f=1});
  s.hx=s.held.x;s.hy=s.held.y;s.hz=s.held.z||0;return s}   // hx..hz: Ort vor dem letzten Schritt, muss auch vor dem ersten Schritt eine Zahl sein
 // GRUPPENBILD: Platz eines Monsters. Reihe 0 (Boss) hinten und oben. x von der Mitte, z nach vorn, h Hoehe der Stufe
 const REI=[{z:-176,h:66,s:236,g:.8},{z:-84,h:25,s:192,g:1.15},{z:-12,h:12,s:128,g:1.15},{z:56,h:0,s:122,g:1.2}];
 function ort(e,q){const n=e.R[q.r].length,F=REI[q.r],p=n%2?(q.p+1>>1)*(q.p%2?-1:1):((q.p>>1)+.5)*(q.p%2?-1:1);return{x:p*F.s*(n===2&&q.r<3?2:1),z:F.z,h:F.h}}
 const ZAEH={arrow:[.6,1,1.5,2.4],mortar:[.7,1,1.5,2.4]};                    // wie zaeh die Ziele vor einem Turm sind, je Stufe: sie sollen nach ein paar Treffern fallen
 // Was in dieser Ware-Vorfuehrung besonders ist. Unbekannte Waren: der Held kaempft einfach damit
 const LAGE={stiefel:{lauf:1},spiegel:{fern:1},trank:{hp:.15,ruhig:1,leer:1},kelch:{hp:.3},feder:{knapp:1},tier:{ruhig:1},
  // Boss-Waren. z = wie zaeh die Ziele sind, n = wie viele, vor = Zaehler der Ware, damit sie in der kurzen Vorfuehrung bald ausloest, spez = Held nutzt Spezial und Ultimate
  seele:{z:.5,n:5},sog:{ruhig:1,n:4,z:4,vor:{mhT:400}},panzer:{ruhig:1,n:3,z:4},komet:{ruhig:1,n:3,z:3,vor:{kmT:270}},quell:{hp:.3,frei:1,z:.35,n:4},zeit:{z:4,n:3,spez:1}};
 // Der echte Kauf beim Haendler, damit jede Ware genau das tut, was sie im Spiel tut
 function kauf(k){const V=Wv,p=V.P[0],i=HAENDLER.KAT.findIndex(D=>D.k===k);V.srv.phase='pause';V.hdl={x:-999,y:-999,f:1,w:0,A:[{a:[i,i,i],b:[0,0,0],r:0}]};let ok=false;try{ok=HAENDLER.kauf(0,0)}catch(e){}V.hdl=null;V.srv.phase='kampf';if(!ok)p.it[k]=1;texts.length=0}

 // ---------------------------------------------------------- EIN SCHRITT
 const weite=ci=>{const f=AH.W[ci]&&AH.W[ci].a&&AH.W[ci].a.f;return f==='wurf'||f==='linie'||f==='schuss'?84:30};
 // Der Held kaempft: hin zum naechsten Monster und zuschlagen
 function kaempft(p,i){let m=null,bd=1e9;for(const a of Wv.al)if(lebt(a)&&a.act!=='rise'){const d=ab(a,p);if(d<bd){bd=d;m=a}}if(!m)return zurueck(p,i);const dx=(m.x-p.x)/bd,dy=(m.y-p.y)*YS/bd;if(bd>weite(p.ci)+(m.r||9)*.7){i.ax=dx;i.ay=dy}else{p.la=Math.atan2(dy,dx);if(!isAtk(p)&&Wv.frame%5===0)i.light=true}}
 function zurueck(p,i){const dx=p.sx-p.x,dy=(p.sy-p.y)*YS,L=Math.hypot(dx,dy);if(L>12){i.ax=dx/L;i.ay=dy/L}}
 function schritt(s){s.t++;const e=s.e,t=s.t;drin(s,()=>{const V=Wv,p=V.P[0],i={ax:0,ay:0},L=e.g==='waren'&&LAGE[e.k]||{};puls();V.frame++;
   for(const a of V.al){const x=s.X.get(a);if(x){x[0]=a.x;x[1]=a.y;x[2]=a.z||0}else s.X.set(a,[a.x,a.y,a.z||0])}s.hx=p.x;s.hy=p.y;s.hz=p.z||0;
   if(p.down){s.ende=s.ende||t;return}
   if(e.g==='bauen'){p.hp=p.maxhp;s.b.hp=s.b.maxhp;const n=V.al.filter(lebt).length;for(const a of V.al)if(a.trp){a.hp=Math.max(a.hp,a.maxhp*.5);if(a.scd>50&&t<60)a.scd=50}
     if(t===20||n<1&&t-s.welle>50&&t<520){s.welle=t;const w=s.w,tr=e.ty==='spawn',N=tr?4:3;for(let j=0;j<N;j++)setz(laeufer(w,tr&&e.lv>1&&j===0?2:0),-.25+(j-(N-1)/2)*.2,(tr?92:104)+(j%2)*18,tr?e.lv>2?3.2:e.lv>1?2:1.3:ZAEH[e.ty][e.lv-1])}
     // Vor dem Turm bleiben sie stehen: man soll den Turm sehen, nicht das Gedraenge
     if(e.ty!=='spawn')for(const a of V.al)if(lebt(a)&&ab(a,s.b)<52){const d=ab(a,s.b)||1;a.x=s.b.x+(a.x-s.b.x)/d*52;a.y=s.b.y+(a.y-s.b.y)/d*52}}
   else{if(t===1&&L.hp)p.hp=p.maxhp*L.hp;if(t===34){kauf(e.k);if(L.vor)Object.assign(p,L.vor)}if(L.frei)p.hp=Math.max(p.hp,p.maxhp*.2);else if(L.hp&&e.k!=='trank')p.hp=p.maxhp*L.hp;else if(L.knapp&&t>90&&!s.auf){p.hp=Math.min(p.hp,1)}else if(e.k!=='trank')p.hp=p.maxhp;if(L.knapp&&t>90&&p.hp>1)s.auf=1;
     const n=V.al.filter(lebt).length;if(!L.lauf&&!L.leer&&(t===(L.ruhig?70:20)||!n&&t-s.welle>50&&t<440)){s.welle=t;const N=L.n||2;for(let j=0;j<N;j++)setz(L.fern?schuetze(s.w):laeufer(s.w),-.45+(j-(N-1)/2)*(N>2?.5:.75),L.fern?100:78,L.z||(L.fern?4:2.4))}
     if(L.lauf){const a=t*.034;i.ax=-Math.sin(a);i.ay=Math.cos(a);if(t>50&&t%70===0&&!(p.dash>0))i.dash=true}else if(L.fern||L.ruhig||L.knapp&&!s.auf||t<34)zurueck(p,i);else{kaempft(p,i);if(L.spez&&t>50){if(p.cd<=0&&t%6===0)i.special=true;else if(p.uc>=100&&t%6===3)i.ulti=true}}}
   arEnemies();if(p.stun>0){p.stun--;i.ax=i.ay=0;i.light=false}if((p.kvx||p.kvy)&&!(p.stp>0)){p.x+=p.kvx;p.y+=p.kvy;p.kvx*=.8;p.kvy*=.8;if(Math.abs(p.kvx)+Math.abs(p.kvy)<.1)p.kvx=p.kvy=0}
   V.M=V.en[0]||[];H3.hero(p,i);if(p.invis>0)p.invis--;H3.world();V.M=[];WAREN.schritt();outEv.length=0;
   for(let j=texts.length;j--;)if(/^[-+]?\d/.test(String(texts[j].s??texts[j].v??'')))texts.splice(j,1)});   // keine Schadenszahlen: hier zaehlt nur das Bild
  const max=e.g==='bauen'?640:560;if(!s.ende&&t>max)s.ende=t;if(s.ende&&t-s.ende>46){const k=neu(e,s.ci,s.w);k.runde=(s.runde|0)+1;S=k}}
 B.probe=neu;B.takt=s=>{const a=S;S=s;schritt(s);const n=S;S=a;return n};                        // nur fuer den Test: rechnen ohne Bild
 const puls=()=>{for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l--;if(p.g>0&&p.y>=p.gy){p.y=p.gy;p.vx=0;p.vy=0}}halt(parts);for(const t of texts){t.y-=.45;t.l--}halt(texts);for(const f of fxs)f.l--;halt(fxs)},halt=L=>{let j=0;for(const o of L)if(o.l>0)L[j++]=o;L.length=j};

 // ---------------------------------------------------------- BODEN UND BAU. Eigene kleine Netze, nur solange das Lexikon offen ist
 let T=null,LOOK=null,G=null,gS=null,gq=-1,gw=-1,ok=false,BX=null,BG=null,bk='',LT=-9,fern=null,PR=null;
 const mkB=al=>({p:[],n:[],c:[],al:!!al});
 function quad(Q,a,b,c,d,ca,cb,cc,cd){cb=cb||ca;cc=cc||ca;cd=cd||ca;const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const P=[a,b,c,a,c,d],K=[ca,cb,cc,ca,cc,cd];for(let i=0;i<6;i++){const v=P[i],k=K[i];Q.p.push(v[0],v[1],v[2]);Q.n.push(nx,ny,nz);Q.c.push(k[0],k[1],k[2]);if(Q.al)Q.c.push(k[3]===undefined?1:k[3])}}
 function box(Q,x0,x1,y0,y1,z0,z1,o,s,u){s=s||o;u=u||s;quad(Q,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],o);quad(Q,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],u,u,s,s);quad(Q,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],u,u,s,s);quad(Q,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],u,u,s,s);quad(Q,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],u,u,s,s)}
 function prism(Q,x,z,y0,y1,r0,r1,n,cb,ct,rot=0,cap){for(let i=0;i<n;i++){const a=rot+i/n*6.2832,b=rot+(i+1)/n*6.2832,P=(w,r,y)=>[x+Math.cos(w)*r,y,z+Math.sin(w)*r];quad(Q,P(b,r0,y0),P(a,r0,y0),P(a,r1,y1),P(b,r1,y1),cb,cb,ct,ct);if(r1>0)quad(Q,[x,y1,z],P(b,r1,y1),P(a,r1,y1),P(a,r1,y1),cap||ct)}}
 function an(Q,U,x,y,z,k=1,ry=0,rz=0){const c=Math.cos(ry),s=Math.sin(ry),d=Math.cos(rz),e=Math.sin(rz);for(let i=0;i<U.p.length;i+=3)for(const[I,O,q]of[[U.p,Q.p,1],[U.n,Q.n,0]]){const X=I[i]*d-I[i+1]*e,Y=I[i]*e+I[i+1]*d,Z=I[i+2],m=q?k:1;O.push((X*c+Z*s)*m+(q?x:0),Y*m+(q?y:0),(Z*c-X*s)*m+(q?z:0))}for(const v of U.c)Q.c.push(v)}
 function mesh(Q,mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Q.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q.n,3));g.setAttribute('color',new T.Float32BufferAttribute(Q.c,Q.al?4:3));const m=new T.Mesh(g,mat);m.frustumCulled=false;return m}
 const col=c=>{const k=new T.Color(c);return[k.r,k.g,k.b]},mul=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
 // Farben je Welt: Platten, Fuge, Ring, Nebel, Himmel hinter dem Gruppenbild
 const BODEN=[{p:['#5f8c9c','#568292','#6a97a6'],f:'#1d3f50',r:'#d4b050',n:'#0c2a3c',h:'#1c5470'},{p:['#6a5250','#5e4746','#775c58'],f:'#2a1618',r:'#ff8a3a',n:'#2a1012',h:'#5a2018'}];
 function boden(w,stufen){const F=BODEN[w]||BODEN[0],Q=mkB(),P=F.p.map(col),f=col(F.f),r=col(F.r),MX=CXX,MZ=CYY*YS,Z=34;let sd=91;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
  quad(Q,[MX-900,-1,MZ+500],[MX+900,-1,MZ+500],[MX+900,-1,MZ-1100],[MX-900,-1,MZ-1100],f);
  for(let i=-15;i<15;i++)for(let j=-18;j<9;j++){const x=MX+i*Z,z=MZ+j*Z,c=mul(P[rn()*3|0],.92+rn()*.16);quad(Q,[x+1,0,z+Z-1],[x+Z-1,0,z+Z-1],[x+Z-1,0,z+1],[x+1,0,z+1],c)}
  const N=48,ri=(a,b,y,c)=>{for(let i=0;i<N;i++){const u=i/N*6.2832,v=(i+1)/N*6.2832,p=(w,R)=>[MX+Math.cos(w)*R,y,MZ+Math.sin(w)*R];quad(Q,p(v,a),p(v,b),p(u,b),p(u,a),c)}};if(stufen){for(let i=0;i<3;i++){const F=REI[i],vo=MZ+F.z+(i?29:52),hi=i?MZ+REI[i-1].z+(i>1?29:52):MZ-420;box(Q,MX-560,MX+560,0,F.h,hi,vo,mul(P[i%3],1.08),mul(P[1],.62),mul(P[1],.42));box(Q,MX-560,MX+560,F.h-2.6,F.h+.3,vo-1,vo+1.2,r,mul(r,.8),mul(r,.6))}}else{ri(128,140,.35,mul(r,.55));ri(130,138,.5,r)}
  const m=mesh(Q,LOOK.stoff());m.receiveShadow=true;return m}
 const frei=o=>{if(!o)return;o.traverse(q=>{if(q.geometry)q.geometry.dispose()});if(o.parent)o.parent.remove(o)};
 function bauWeg(){if(BG){if(BG.parent)BG.parent.remove(BG);BG=null}if(BX){for(const F of BX.F.values())for(const g of[F.b,F.h])if(g){g.g.dispose();if(g.kg)g.kg.dispose()}BX.F.clear();BX.mat.dispose();BX=null}bk=''}
 function bauDa(sc,q,b){const k=[b.ty,b.lv,b.w1,b.w2].join();if(BG&&bk===k)return;bauWeg();bk=k;
  const K={T,LOOK,q,mkB,quad,box,prism,an,mesh,colL:col,mul,mixc:mix,wa:(c,a)=>[c[0],c[1],c[2],a],hs:(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}};BAU3D.dreiecke(K);
  BX={F:new Map(),mat:LOOK.stoff({satt:1.25})};const F=BAU3D.form(BX,b.ty,b.lv,0,...BAU3D.wege(b)),nz=(g,c)=>{const o=new T.Group(),m=new T.Mesh(g.g,BX.mat);m.castShadow=c;m.frustumCulled=false;o.add(m);if(g.kg){const k=new T.Mesh(g.kg,g.km);k.renderOrder=.2;k.frustumCulled=false;o.add(k)}return o};
  BG=new T.Group();BG.add(nz(F.b,q>0));BG.kopf=null;if(F.h){BG.kopf=nz(F.h,false);BG.kopf.position.y=F.hy;BG.add(BG.kopf)}const[m,s]=BAU3D.gros(b);BG.scale.set(m,s,m);sc.add(BG)}
 B.bau=X=>{const L=X.L;if(gS&&(gS!==L.scene||gq!==L.q))B.weg();T=L.T;LOOK=A3D.LOOK;gS=L.scene;gq=L.q;if(!wunsch)return false;const w=wunsch.w,st=wunsch.e.g==='gegner',nr=w+(st?10:0);
  if(!G||gw!==nr){frei(G);G=boden(w,st);gw=nr;ok=false;L.scene.add(G);G.visible=false;const g=G;const f=()=>{if(G===g)ok=true};A3D.uebersetze(L.R,G,X.cam,L.scene).then(f,f)}return ok};
 B.sicht=j=>{if(G)G.visible=j;if(BG)BG.visible=j};
 B.weg=()=>{frei(G);G=null;gw=-1;ok=false;bauWeg();S=null;gS=null;LT=-9};

 // ---------------------------------------------------------- EIN BILD. Kreis: MX, MY, R in Bildpunkten (survival_menue.js setzt ihn mit zeig)
 // Blickrichtung wie head() in arena3d.js: im Angriff die Zielrichtung, sonst die Laufrichtung
 function blick(s,a,x,y){let h=s.W.get(a);if(!h){h={x,y,a:typeof a.aim==='number'?a.aim:a.f>0?0:Math.PI,t:s.t};s.W.set(a,h)}const dx=x-h.x,dy=(y-h.y)*YS,d=Math.hypot(dx,dy);h.x=x;h.y=y;let z=h.a;const atk=!!a.rush||!!a.mv&&isAtk(a);if((atk||a.act==='attack'||a.act==='light'||a.act==='special')&&typeof a.aim==='number')z=a.aim;else if(d>.12&&d<14&&a.act!=='hit'&&!a.down)z=Math.atan2(dy,dx);
  const df=Math.atan2(Math.sin(z-h.a),Math.cos(z-h.a))||0;h.a+=df*(atk?.4:.2);return h.a}
 function kamera(s,cam){const e=s.e,p=s.held,V=s.V;let x,y,r,h;const M=V.al.filter(lebt);
  if(e.g==='bauen'){const b=s.b,Tr=V.al.filter(a=>a.trp&&!a.down);let n=1;x=b.x;y=b.y;if(e.ty==='spawn'){const g=e.lv>1?2:1;for(const a of Tr){x+=a.x*g;y+=a.y*g;n+=g}x/=n;y/=n;r=e.lv>2?66:72;h=22}else{x+=36;y-=6;r=74;h=26}}
  else{x=p.x;y=p.y;let n=1;for(const a of V.al)if(a.pet||lebt(a)&&ab(a,p)<90){x+=a.x*.4;y+=a.y*.4;n+=.4}x/=n;y/=n;r=e.k==='stiefel'?74:62;h=20}
  const k=s.kam||(s.kam={x:x??p.x,y:y??p.y,r,h:h||22}),u=.07*(typeof mD==='number'?clamp(mD/16.7,.3,2.5):1);if(x!==undefined){k.x+=(x-k.x)*u;k.y+=(y-k.y)*u}k.r+=(r-k.r)*u;if(h)k.h+=(h-k.h)*u;
  const f=30,D=k.r/(Math.tan(f*Math.PI/360)*KR.r/(H/2)),pi=.36,ya=Math.sin(tick*.006)*.05;cam.aspect=CW/H;cam.fov=f;const X=k.x,Z=k.y*YS;cam.position.set(X+Math.sin(ya)*Math.cos(pi)*D,k.h+Math.sin(pi)*D,Z+Math.cos(ya)*Math.cos(pi)*D);cam.lookAt(X,k.h,Z);cam.setViewOffset(CW,H,-(KR.x-W/2),-(KR.y-H/2),CW,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();return{X,Z,D}}
 const KR={x:118,y:146,r:96,w:0,h:0};   // w > 0: Rechteck w mal h um x,y (Gruppenbild), sonst Kreis r
 function gruppenKamera(cam){const f=2*Math.atan(Math.tan(20*Math.PI/180)*H/KR.h),X=CXX,Z=CYY*YS,wk=Math.sin(tick*.004)*7;cam.aspect=CW/H;cam.fov=f*180/Math.PI;cam.position.set(X+wk,118,Z+296);cam.lookAt(X,53,Z-20);cam.setViewOffset(CW,H,-(KR.x-W/2),-(KR.y-H/2),CW,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();return{X,Z,D:330}}
 B.bild=X=>{const{L,cam,tausch}=X,sf=typeof SCHRITTF==='number'?SCHRITTF:1,q=wunsch;if(!S||S.e.id!==q.e.id||S.ci!==q.ci){S=neu(q.e,q.ci,q.w);LT=tick-1}
  let n=Math.min(4,Math.max(0,tick-LT));LT=tick;if(q.e.g==='gegner'){S.t+=n;n=0}while(n-->0)schritt(S);
  const s=S,V=s.V,sc=L.scene,R=L.R,grp=q.e.g==='gegner',k=grp?gruppenKamera(cam):kamera(s,cam);B.sicht(true);
  A3D.LOOK.beleuchte(q.w,L.q);const u=L.sun;u.position.set(k.X+130,260,k.Z+190);u.target.position.set(k.X,10,k.Z-40);u.target.updateMatrixWorld();if(!fern)fern=new T.Color();fern.set((BODEN[q.w]||BODEN[0])[grp?'h':'n']);sc.background=grp?fern:null;sc.fog.color.copy(fern);sc.fog.near=k.D+110;sc.fog.far=k.D+620;
  if(s.b){bauDa(sc,L.q,s.b);BG.position.set(s.b.x,0,s.b.y*YS);const a=s.b.aim||0;if(BG.kopf){const r=s.b.sh>0?Math.sin(s.b.sh/8*Math.PI)*1.4:0;BG.kopf.rotation.y=-a;BG.kopf.position.x=-Math.cos(a)*r;BG.kopf.position.z=-Math.sin(a)*r}else BG.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))}else if(BG)bauWeg();
  // Die Figuren und Effekte des Survival malen nur in einer Runde: fuer dieses eine Bild ist es eine
  const sz=scene,M0=K3D.M;tausch(()=>{scene='arena';K3D.M=feld();Wv=V;H3D.begin(T,sc,L.q);H3D.glatt=true;
   try{const p=s.held;if(s.zeig&&!p.gone){const x=s.hx+(p.x-s.hx)*sf,y=s.hy+(p.y-s.hy)*sf,z=(s.hz||0)+((p.z||0)-(s.hz||0))*sf,fl=p.flash,iv=p.inv;p.flash=0;if(iv>0)p.inv=0;try{H3D.hero(p,x,z,y*YS,blick(s,p,x,y),1,null,AH.BILD)}finally{p.flash=fl;p.inv=iv}}
    const N=V.al.length?H3D.knechte(V.al):[];
    if(grp){s.bis=Math.min(s.fig.length,(s.bis|0)+1);for(let i=0;i<s.bis;i++){const{m,p,q:g,h}=s.fig[i],j=V.al.indexOf(m);if(!p&&(j<0||!N[j]))continue;const u=g.id===hops.id?tick-hops.t:99,hp=u<26?Math.sin(u/26*Math.PI)*9:0;if(p){H3D.hero(p,p.x,h+hp,p.y*YS,Math.PI/2+(p.x-CXX)*.0022,1,null,AH.BILD*REI[g.r].g);continue}H3D.ally(m,N[j].n,m.x,h+hp,m.y*YS,Math.PI/2+(m.x-CXX)*.0022,null,AH.BILD/.82*REI[g.r].g)}}   // jedes Bild kommt eine Figur dazu, damit das Handy nicht ruckt
    else V.al.forEach((a,i)=>{const o=s.X.get(a),x=o?o[0]+(a.x-o[0])*sf:a.x,y=o?o[1]+(a.y-o[1])*sf:a.y,z=o?o[2]+((a.z||0)-o[2])*sf:a.z||0;if(N[i])H3D.ally(a,N[i].n,x,z,y*YS,blick(s,a,x,y),null,AH.BILD/.82)})}
   finally{H3D.glatt=false}Wv=V;H3D.end()});scene=sz;K3D.M=M0;
  // Nur den Kreis malen: spart auf dem Handy den groessten Teil der Flaeche
  const g=R.getSize(PR||(PR=new T.Vector2())),fx=g.x/CW,fy=g.y/H,a=(KR.w/2||KR.r)+2,b=(KR.h/2||KR.r)+2;R.setScissor((KR.x+OX-a)*fx,(H-KR.y-b)*fy,2*a*fx,2*b*fy);R.setScissorTest(true);try{R.render(sc,cam)}finally{R.setScissorTest(false);sc.background=null}};
 // 2D-Ebene: Funken, Ringe und Woerter des Kampfs, nur im Kreis. Zwischen zwei Runden kurz dunkel
 B.nach=X=>{if(!S)return;if(S.fig){orte=S.e.alle.map(q=>{const o=ort(S.e,q),x=CXX+o.x,z=CYY*YS+o.z,a=X.punkt(x,o.h,z),v=X.punkt(x,o.h-(q.r<3?6:0),z+(q.r<3?30:22)),t=X.punkt(x,o.h+(q.r?48:128),z);return{q,x:a.x,y:a.y,ny:v.y,o:t.y}});return}ctx.save();ctx.beginPath();ctx.arc(KR.x,KR.y,KR.r,0,7);ctx.clip();const M0=K3D.M,sz=scene;K3D.M=feld();try{VORSCHAU.bild3(S,(x,y,z)=>{const e=X.cam.matrixWorldInverse.elements;return e[2]*x+e[6]*y+e[10]*z+e[14]>-14?{x:-9999,y:-9999}:X.punkt(x,y,z)})}finally{K3D.M=M0;scene=sz}
  // Leben als Balken, wo es um das Leben geht (Trank, Kelch, Feder)
  const LG=S.e.g==='waren'&&LAGE[S.e.k];if(LG&&(LG.hp||LG.knapp)){const p=S.held,u=clamp(p.hp/p.maxhp,0,1),w=84,x=KR.x-w/2,y=KR.y+KR.r-26;ctx.fillStyle='#05080f';ST.rund(x-2,y-2,w+4,11,5);ctx.fill();if(u>0){ctx.fillStyle=u<.4?'#ff5a4a':'#6aff8a';ST.rund(x,y,Math.max(7,w*u),7,3.5);ctx.fill()}}
  const a=S.ende?clamp((S.t-S.ende-30)/14,0,1):clamp(1-S.t/12,0,1);if(a>0){ctx.globalAlpha=a;ctx.fillStyle=(BODEN[S.w]||BODEN[0]).n;ctx.fillRect(KR.x-KR.r,KR.y-KR.r,KR.r*2,KR.r*2)}ctx.restore()};

 // ---------------------------------------------------------- AUFRUF je Bild: Vorfuehrung fuer Eintrag e im Kreis x,y,r. Gibt 0..1 zurueck, wie weit das 3D-Bild da ist (0 = es fehlt noch oder geht nicht)
 // Im Gruppenbild ist r = {w,h}: Rechteck um x,y
 let orte=[];const hops={id:'',t:-99},huepf=id=>{hops.id=id;hops.t=tick};
 function zeig(e,ci,w,x,y,r){if(!e||fehler>2||B.tot)return 0;KR.x=x;KR.y=y;KR.w=r.w||0;KR.h=r.h||0;KR.r=r.w?r.h/2:r;wunsch={e,ci,w:e.w??w};let da=false;try{da=B3D.zeige({welt:0,szene:B,helden:[{id:'lex',ci}]})}catch(f){fehler++;console.error('SLEX',f)}return da&&S&&S.e.id===e.id&&(!S.fig||S.bis>=S.fig.length)?B3D.da:0}
 function zu(){B.weg();wunsch=null;orte=[]}
 return{SATZ,liste,zeichen,zeig,zu,B,BODEN,huepf,orte:()=>S&&S.fig?orte:[],stand:()=>S,feld,info:()=>({fehler,tot:B.tot,ok,netz:!!G,bau:bk,id:S&&S.e.id,t:S&&S.t,runde:S&&S.runde|0})}})();
