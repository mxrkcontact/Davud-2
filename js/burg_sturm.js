// Fallen Thrones - BURG GEGEN BURG (Idee N1, erste Stufe): im ARENA-KAMPF stuermen die Seiten nacheinander die Burg, die die andere in den Wellen gebaut hat. Standard, auch online (burg_netz.js: nur der Host rechnet).
// Mit ?burg=0 in der Adresse faengt nie ein Sturm an: der ARENA-KAMPF laeuft wie frueher (survival_duell_arena.js). Online entscheidet die Adresse des Hosts. Alles hier fragt zuerst ka(), ausserhalb eines Sturms aendert sich nichts.
// Der Sturm laeuft auf der Survival-Karte selbst, in derselben Runde: Wv.ka mit dem Kennzeichen sturm. Damit sagt der Besitzer, wo jemand hingehoert (SDUELL.halb), und die Treffer zwischen den Seiten gehen den Weg des Arena-Kampfs (Schein-Monster).
// Wv.ka = {n, sturm:1, ph, t, an (stuermt), ab (verteidigt), st (0 erster, 1 zweiter Sturm), erg:[{s,weg,zeit,sch}], ob:[Tor, Schildsteine, Thron], kessel, kata, flick, alt (was danach zurueckkommt)}
//  ph: zeig (Erklaerung oder Ansage), kampf, ende (Ergebnis des Sturms), aus. Nur in kampf gibt es Schaden (hitArena und hurtP fragen das schon).
// BURG-MECHANIK, alles durch Hineinstellen in einen Kreis: BURGTOR (Verteidiger flicken es), PECHKESSEL (Verteidiger, giesst vor das Tor), SCHILDSTEINE (schuetzen den Thron), KATAPULT (Angreifer), THRONWELLE (halbes Leben: wirft Angreifer zurueck).
// Computer-Helden: burg_bots.js. Bild: burg_bild.js. Anzeige: burg_anzeige.js.
// =====================================================================================
const BSTURM=(()=>{
 // ---------------------------------------------------------- WERTE, alle an einer Stelle. Gerechnete Startwerte, kein Balance-Test. Zeiten in Bildern (60 = 1 s)
 const WERTE={
  MECHANIK:{flicken:1,pech:1,steine:1,katapult:1,welle:1},   // jede einzeln abschaltbar (0). Zum Probieren auch in der Adresse: ?ohne=pech,katapult
  ZEIT:90*60,                         // so lange hat eine Seite hoechstens
  ZEIG:11*60,ZEIG2:4*60,ENDE:4*60,DANACH:12*60,   // Erklaerung vor dem allerersten Sturm, Ansage vor jedem weiteren, Ergebnis eines Sturms, Pause danach
  WIEDER_AN:5*60,WIEDER_AB:8*60,      // Gefallene kommen wieder: Angreifer am Tor, Verteidiger am Thron
  MUT:.6,                             // Sturmmut: liegt das Tor am Boden, bekommen die Angreifer nur noch diesen Teil des Schadens (sie laufen durch die ganze Burg)
  THRON:2000,TOR:1500,STEIN:480,       // Leben bei Welle 4 und einem Helden je Seite
  JE_HELD:.75,JE_WELLE:.09,           // je weiterem Helden der Seite und je Welle nach der vierten so viel mehr
  SCHILD:[1,.6,.3],                   // Schaden am Thron, wenn 0, 1 oder 2 Schildsteine stehen
  KREIS:24,DRIN:50,                   // Radius der Kreise am Boden, so lange steht man darin, bis es losgeht
  KESSEL_RUHE:15*60,PECH:5*60,PECH_SCHADEN:.07,PECH_TAKT:30,   // Pech vor dem Tor: Anteil vom vollen Leben je Takt, dazu langsam
  KATA_RUHE:9*60,KATA_FLUG:54,KATA_TOR:.17,KATA_BAU:.5,KATA_STEIN:.45,KATA_THRON:.06,KATA_HELD:.25,KATA_KREIS:46,KATA_WEIT:470,   // Anteile vom vollen Leben
  FLICK:.0009,FLICK_MAX:.5,           // Tor flicken: Anteil je Bild und Held, hoechstens so viel je Sturm
  WELLE_BEI:.5,WELLE_R:95,WELLE_STUN:36   // Thronwelle
 };
 const LINIE=632,DICK=16,TOR_Y=64,YS=1.25;                         // Mauer quer durch die Haelfte: x, Dicke, Hoehe der Toroeffnung (vier Felder). Die Karte ist DUELL (karten_survival.js)
 const D=SDUELL,W_=WERTE;
 let an=true;try{an=!/[?&]burg=0/.test(location.search);const o=/[?&]ohne=([a-z,]+)/.exec(location.search);if(an&&o)for(const k of o[1].split(','))if(k in W_.MECHANIK)W_.MECHANIK[k]=0}catch(e){}
 // Online gilt, was der Host eingestellt hat (burg_netz.js): 0 = bisheriger ARENA-KAMPF, sonst 1 + 2 * Bits der Mechaniken
 const MK=Object.keys(W_.MECHANIK),zahl=()=>an?1|MK.reduce((n,k,i)=>n|(W_.MECHANIK[k]?2<<i:0),0):0,gast=()=>NET.role==='guest';let HZ=0;const vomHost=n=>{HZ=n|0};
 const hat=k=>gast()?!!(HZ&2<<MK.indexOf(k)):!!W_.MECHANIK[k];
 const ka=()=>typeof Wv!=='undefined'&&Wv&&Wv.ka&&Wv.ka.sturm?Wv.ka:null,kampf=()=>{const K=ka();return K&&K.ph==='kampf'?K:null};
 // gilt: der ARENA-KAMPF ist ein Burgsturm. kann: jetzt einen anfangen (rechnet nur der Host)
 const gilt=()=>gast()?!!HZ:an,kann=()=>gilt()&&!gast()&&!!Wv&&!!Wv.du&&!Wv.ka&&!!K3D.M.nischen;
 const lebt=o=>!!o&&!o.tot&&!o.down&&!o.gone&&o.hp>0,ab=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*YS),helden=s=>D.seite(s).filter(p=>!p.gone),wach=s=>helden(s).filter(p=>!p.down);
 const spiegel=(s,y)=>s?K3D.M.h-y:y,mitteY=s=>spiegel(s,176);        // die zweite Haelfte ist die erste, gespiegelt
 // ---------------------------------------------------------- DINGE DER BURG
 const kraft=()=>{const V=Wv,n=Math.max(1,V.du.n|0);return(1+(n-1)*W_.JE_HELD)*(1+Math.max(0,V.srv.welle-4)*W_.JE_WELLE)};
 // Freie Stelle nah an (x,y): begehbar, ebenes Feld, mit Abstand zu den Bauten der Burg
 function stelle(x,y,s,R){const B=Wv.bau,ok=(u,v)=>u>20&&u<LINIE-26&&(v<K3D.M.h/2?0:1)===s&&!H3.bl(u,v,1e9)&&!H3.bl(u-9,v,1e9)&&!H3.bl(u+9,v,1e9)&&K3D.M.rp[K3D.idx(u,v)]<0&&!H3.objAt(u,v)&&!B.some(b=>Math.hypot(b.x-u,(b.y-v)*YS)<R);
  if(ok(x,y))return[x,y];for(let r=8;r<=120;r+=8)for(let i=0;i<16;i++){const a=i/16*6.2832,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r/YS;if(ok(u,v))return[Math.round(u),Math.round(v)]}return[x,y]}
 function ding(art,x,y,hp,r,s,name){hp=Math.round(hp*kraft());return{burg:art,name,x,y,z:K3D.hAt(x,y),hp,maxhp:hp,r,bes:D.seite(s)[0].slot,o:-1,bau:1,act:'idle',aim:0,f:1,fl:0}}
 // Ein Kreis steht nie in einem Bau: er rutscht an der Mauer entlang bis zur naechsten freien Stelle, weg von den Kreisen, die schon stehen
 function kreisOrt(x,y,s,L){const ok=v=>v>30&&v<K3D.M.h-30&&(v<K3D.M.h/2?0:1)===s&&!H3.bl(x,v,1e9)&&!Wv.bau.some(b=>Math.hypot(b.x-x,(b.y-v)*YS)<32)&&!L.some(q=>q.x===x&&Math.abs(q.y-v)*YS<W_.KREIS*2+4);
  for(let r=0;r<=130;r+=6)for(const v of[y+r,y-r])if(ok(v)){L.push({x,y:v});return v}return y}
 function dinge(s){const K=Wv.ka,m=mitteY(s),O=[ding('tor',LINIE+DICK/2+3,m,W_.TOR,14,s,'BURGTOR')];
  if(hat('steine'))for(const v of[-116,116]){const[x,y]=stelle(400,m+v,s,34);O.push(ding('stein',x,y,W_.STEIN,12,s,'SCHILDSTEIN'))}
  const[x,y]=stelle(104,m,s,36);O.push(ding('thron',x,y,W_.THRON,16,s,'THRON'));K.ob=O;K.tor=O[0];K.thron=O[O.length-1];
  const seit=s?-1:1,L=[];K.kessel={x:606,y:kreisOrt(606,m+62*seit,s,L),ruhe:hat('pech')?0:Infinity,drin:0,pech:0,wer:-1};K.flick={x:606,y:kreisOrt(606,m-4*seit,s,L),rest:hat('flicken')?W_.FLICK_MAX:0,an:0};K.kata={x:722,y:kreisOrt(722,m-78*seit,s,L),ruhe:hat('katapult')?0:Infinity,drin:0,flug:null,wer:-1}}
 const steine=()=>Wv.ka.ob.filter(o=>o.burg==='stein'&&lebt(o)).length,torZu=()=>{const K=ka();return!!K&&!!K.tor&&lebt(K.tor)};
 // Mauer: feste Waende in Wv.wl ohne Trefferfelder (die Steine malt die Karte selbst, ohne Trefferfelder kann sie niemand zerschlagen). Das Tor ist ein eigenes Stueck, sein Bild kommt aus burg_bild.js
 function mauern(s){const h=K3D.M.h/2-88,o=spiegel(s,0),k=s?-1:1,a=176-TOR_Y/2,b=176+TOR_Y/2,w=(id,y0,y1,ht)=>({id,x:LINIE,y:o+k*(y0+y1)/2,w:DICK,h:y1-y0,ht,hp:1,maxhp:1,t:'mauer',isWall:true,act:'idle',flash:0,gz:K3D.hAt(LINIE,o+k*(y0+y1)/2),sg:[],burg:1});
  const L=[w(3901,0,a,34),w(3902,b,h,34),w(3903,a,b,.5)];L[2].tor=1;return L}
 // ---------------------------------------------------------- HINDERNISSE UND WEGE: Thron und Steine sind fest, die Mauer ist fuer die Wegsuche zu, das Tor teuer (es muss zerschlagen werden)
 const fest=()=>{const K=ka();return K&&K.ob?K.ob.filter(o=>o.burg!=='tor'&&lebt(o)):[]},RF={thron:17,stein:12};
 {
  {const h0=LEBEN.hind;LEBEN.hind=(x,y)=>{const K=ka();if(K&&K.ob)for(const o of K.ob)if(o.burg!=='tor'&&lebt(o)&&Math.hypot(x-o.x,(y-o.y)*YS)<RF[o.burg])return{c:o,R:RF[o.burg]};return h0(x,y)}}
  {const s0=LEBEN.sig;LEBEN.sig=()=>{const K=ka();return K&&K.ob?s0()+'b'+K.st+K.ab+K.ob.map(o=>lebt(o)?1:0).join(''):s0()}}
  {const k0=LEBEN.kosten;LEBEN.kosten=o=>{k0(o);const K=ka();if(!K||!K.ob)return;const M=K3D.M,cx=Math.floor(LINIE/K3D.CX);
    for(let y=0;y<M.ny;y++){const v=(y+.5)*K3D.CY;if((v<M.h/2?0:1)!==K.ab)continue;const k=y*M.nx+cx;if(Math.abs(v-mitteY(K.ab))<TOR_Y/2)o[k]=torZu()?250:0;else o[k]=-1}
    for(const q of fest())o[K3D.idx(q.x,q.y)]=-1}}
 }
 // ---------------------------------------------------------- SCHADEN an Tor, Steinen und Thron
 function schaden(o,n,src){const K=Wv.ka;if(K.ph!=='kampf'||!lebt(o)||!(n>0))return 0;if(o.burg==='thron')n*=W_.SCHILD[steine()];n=Math.min(n,o.hp);o.hp-=n;o.fl=6;ev({k:'num',x:r1(o.x),y:r1(o.y-54),v:'-'+Math.max(1,Math.round(n)),c:o.burg==='thron'?'#ffd040':'#ffb060'});
  if(o.burg==='thron'&&hat('welle')&&!K.welle&&o.hp>0&&o.hp<o.maxhp*W_.WELLE_BEI)thronwelle(o);if(o.hp<=0)faellt(o);return n}
 function faellt(o){const K=Wv.ka;o.hp=0;o.tot=1;for(let i=0;i<3;i++)ev({k:'puff',x:r1(o.x+(i-1)*8),y:r1(o.y-12-i*6),c:o.burg==='stein'?'#9fe8ff':'#9a9084',n:18});ev({k:'dust',x:r1(o.x),y:r1(o.y),d:1});ev({k:'dust',x:r1(o.x),y:r1(o.y),d:-1});ev({k:'ring',x:r1(o.x),y:r1(o.y),r:70,c:o.burg==='stein'?'#9fe8ff':'#ffd040'});ev({k:'shake',v:o.burg==='stein'?4:8});ev({k:'sfx',s:o.burg==='thron'?'ko':'heavy'});
  ev({k:'num',x:r1(o.x),y:r1(o.y-72),v:o.name+' ZERSTOERT',c:'#ff7060',b:true});if(o.burg==='tor'){for(const w of Wv.wl)if(w.tor)w.hp=0}melde(o.burg==='tor'?'torweg':o.burg==='stein'?'steinweg':'thronweg')}
 // Bei halbem Leben schlaegt der Thron einmal zurueck
 function thronwelle(o){const K=Wv.ka;K.welle=Wv.frame;ev({k:'ring',x:o.x,y:o.y,r:W_.WELLE_R,c:'#ffd040'});ev({k:'ring',x:o.x,y:o.y,r:W_.WELLE_R*.6,c:'#ffffff'});ev({k:'shake',v:7});ev({k:'sfx',s:'ult'});
  for(const p of wach(K.an)){const d=ab(p,o);if(d>W_.WELLE_R||p.luft)continue;const l=d||1;p.kvx=(p.x-o.x)/l*9;p.kvy=(p.y-o.y)/l*7;p.stun=Math.max(p.stun||0,W_.WELLE_STUN)}melde('welle')}
 // Anteil vom vollen Leben, an der Seite s vorbei an allen Regeln fuer Attacken (Pech, Katapult). wer: Platz, dem ein K.o. gehoert
 function anteil(q,f,x,y,wer){if(wer>=0&&q.isHero)q.kaz=wer;return D.mit(D.halb(q),()=>SURV.treffer({x,y,mon:true,act:'die',o:wer},q,q.maxhp*f,{}))}
 {
  {const t0=SURV.treffer;SURV.treffer=function(m,p,d,o){return p&&p.burg?schaden(p,d,m):t0(m,p,d,o)}}
  // Tor, Steine und Thron stehen fuer die Angreifer als Ziele da
  {const s0=SDARENA.schein;SDARENA.schein=function(s,P,B,A){const K=ka();return K&&K.ob&&s===K.ab?s0(s,P,B.concat(K.ob),A):s0(s,P,B,A)}}
  // Wo jemand (wieder) auf die Karte kommt
  {const x0=arSpawnXY;arSpawnXY=function(p){const K=ka();if(!K||!K.ob)return x0(p);const L=D.seite(p.side),i=L.indexOf(p),v=(i-(L.length-1)/2)*34;if(p.side===K.an){p.x=K.ph==='kampf'&&!torZu()?LINIE+34:752;p.y=mitteY(K.ab)+v;p.f=-1}else{const t=K.thron;p.x=t.x+46;p.y=t.y+v;p.f=1}}}
  // K.o.: im Sturm kommt man wieder. rsp laeuft in arena.js herunter und stellt ihn mit arRespawn wieder hin
  {const k0=arKO;arKO=function(v,k){k0(v,k);const K=ka();if(K&&v&&v.isHero){v.rsp=v.side===K.an?W_.WIEDER_AN:W_.WIEDER_AB;v.bgR=v.rsp}}}
 }
 // ---------------------------------------------------------- MELDUNGEN fuer die Anzeige
 // Sie laufen als Ereignis (k 'burg'), so kommen sie auch bei den Gaesten an
 const HOER=[];const melde=(a,x)=>ev({k:'burg',a,x});
 {const x0=execEvent;execEvent=function(e){if(e&&e.k==='burg'){for(const f of HOER)f(e.a,e.x);return}return x0(e)}}
 // ---------------------------------------------------------- HINEIN: was auf der Karte steht, kommt beiseite
 function hin(){const V=Wv,S=V.srv,Q=V.du,n=(Q.kw|0)+1;if(typeof BAU!=='undefined'&&BAU.zu)BAU.zu();
  const alt={bau:V.bau||[],al:V.al.filter(a=>!a.pet),wl:V.wl,wlh:V.wl.map(w=>w.hp),bar:V.bar.map(b=>b.hp),cr:V.cr.map(c=>c.hp),hdl:V.hdl,hdlW:V.hdlW,done:Q.s.map(q=>q.done),team:V.P.map(p=>p?p.team:0)};
  V.ka={n,sturm:1,ph:'zeig',t:0,runde:1,sc:[0,0],letzt:-1,vor:V.P.map(()=>[]),erg:[],alt,st:0,an:n%2?0:1};V.hdl=null;Q.s.forEach(q=>{q.done=0});Q.au=V.P.map(()=>0);
  Object.assign(S,{phase:'kampf',pt:0,bb:null});for(const p of V.P)if(p)p.rd=0;aufbau();V.ka.t=V.ka.t0=n===1?W_.ZEIG:W_.ZEIG2;melde('hin')}
 // Einen Sturm aufbauen: die Burg der Verteidiger steht ganz da, die Bauten und Truppen der Angreifer warten so lange
 function aufbau(){const V=Wv,K=V.ka,A=K.alt;K.ob=null;K.ab=1-K.an;K.welle=0;K.weiter=0;K.los={};
  V.proj=[];V.bfl=[];V.al=V.al.filter(a=>a.pet);V.bau=A.bau.filter(b=>!b.tot&&D.halb(b)===K.ab).map(b=>Object.assign({},b,{hp:b.maxhp,tot:0,down:false,gone:false,cd:30,sh:0,voll:1}));
  A.wl.forEach(w=>{w.hp=w.maxhp});V.bar.forEach(b=>{b.hp=b.maxhp;b.fuse=0});V.cr.forEach(c=>{c.hp=c.maxhp});V.wl=A.wl.concat(mauern(K.ab));dinge(K.ab);
  for(const p of V.P){if(!p||p.gone)continue;p.team=p.side===K.an?1:0;p.kaz=p.kaU=undefined;p.kaS=0;p.bgx=undefined;p.langs=p.fest=0;p.tiT=0;arRespawn(p);p.cd=p.dcd=0;p.ai=null}
  for(const s of[0,1])for(const m of SDARENA_schein(s)){m.gfT=0;m.slow=m.fest=m.frz=m.stun=0}
  kamera();if(typeof TORE!=='undefined'){TORE.zu();TORE.auf(K.ab*2)}}
 // Zustaende (Gift, Frost) an den Schein-Monstern vom letzten Mal loeschen: dafuer kurz so tun, als liefe der Kampf
 function SDARENA_schein(s){const V=Wv,K=V.ka,ph=K.ph;K.ph='kampf';try{return SDARENA.schein(s,V.P,V.bau,V.al)}finally{K.ph=ph}}
 function kamera(){const me=D.alleP()[mySlot()];if(me){CAM.x=me.x;CAM.y=me.y}}
 // ---------------------------------------------------------- ZURUECK: die Burg ist wieder ganz, die Pause vor der naechsten Welle beginnt
 function zurueck(){const V=Wv,K=V.ka,A=K.alt,S=V.srv,Q=V.du;V.ka=null;V.proj=[];V.bfl=[];V.bau=A.bau.filter(b=>!b.tot);for(const b of V.bau)Object.assign(b,{hp:b.maxhp,down:false,gone:false,voll:1,cd:30});
  V.al=V.al.filter(a=>a.pet).concat(A.al);for(const a of A.al)if(a.trp)a.hp=a.maxhp;V.wl=A.wl;A.wl.forEach((w,i)=>{w.hp=A.wlh[i]});V.bar.forEach((b,i)=>{b.hp=A.bar[i];b.fuse=0});V.cr.forEach((c,i)=>{c.hp=A.cr[i]});V.hdl=A.hdl;V.hdlW=A.hdlW;Q.s.forEach((q,i)=>{q.done=A.done[i]});
  V.P.forEach((p,i)=>{if(!p)return;p.team=A.team[i];p.kaz=p.kaU=undefined;p.langs=p.fest=0;p.ai=null;p.rd=0;p.bgR=0});for(const s of[0,1])D.mit(s,()=>{for(const p of V.P)if(p&&!p.gone){arRespawn(p);p.hp=p.maxhp;p.stun=0}});
  Object.assign(S,{phase:'pause',pt:W_.DANACH,rd:[],pz:0,bb:null});if(typeof TORE!=='undefined')TORE.zu();kamera();melde('zurueck')}
 // ---------------------------------------------------------- ABLAUF
 // Vor und nach dem Sturm steht jeder still auf seinem Platz
 function halten(){for(const p of Wv.P){if(!p||p.gone||p.down)continue;if(p.bgx!=null){p.x=p.bgx;p.y=p.bgy;p.rush=null;p.dash=0;p.kvx=p.kvy=0;H3.place(p);p.f=p.side===Wv.ka.an?-1:1;p.aim=p.la=p.f>0?0:Math.PI}else{p.bgx=p.x;p.bgy=p.y}}}
 // Solange das Tor steht, kommt niemand auf die andere Seite, auch nicht mit Sprung oder Haken
 function sperre(){const K=Wv.ka;if(!torZu())return;for(const p of Wv.P){if(!p||p.down||p.gone||(p.y<K3D.M.h/2?0:1)!==K.ab)continue;const aussen=p.side===K.an,x=aussen?LINIE+DICK/2+6:LINIE-DICK/2-6;if(aussen?p.x<x:p.x>x){p.x=x;p.rush=null;p.dash=0;p.kvx=0;if(p.lx!=null)p.lx=x}}}
 const inKreis=(q,s)=>wach(s).filter(p=>!p.luft&&ab(p,q)<W_.KREIS);
 // Einer stellt sich hinein, nach DRIN Bildern geht es los. Heraus: der Fortschritt faellt schnell zurueck
 function drin(q,s,los){if(q.ruhe>0){q.ruhe--;q.drin=0;return}const L=inKreis(q,s);if(!L.length){q.drin=Math.max(0,q.drin-3);return}q.drin++;q.wer=L[0].slot;if(q.drin>=W_.DRIN){q.drin=0;los(L[0])}}
 const imPech=q=>{const K=Wv.ka;return q.x>LINIE&&q.x<LINIE+92&&Math.abs(q.y-mitteY(K.ab))<58};
 function kessel(){const K=Wv.ka,q=K.kessel,m=mitteY(K.ab);
  if(q.pech>0){q.pech--;for(const p of wach(K.an))if(imPech(p)&&!p.luft){p.langs=Math.max(p.langs||0,3);if(q.pech%W_.PECH_TAKT===0&&!(p.inv>5)){anteil(p,W_.PECH_SCHADEN,LINIE,m,q.wer);ev({k:'puff',x:r1(p.x),y:r1(p.y-8),c:'#ff8a30',n:5})}}}
  drin(q,K.ab,p=>{q.pech=W_.PECH;q.ruhe=W_.KESSEL_RUHE;q.wer=p.slot;ev({k:'sfx',s:'heavy',x:q.x,y:q.y});ev({k:'shake',v:3});ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:'PECH!',c:'#ff9a40',b:true});for(let i=0;i<4;i++)ev({k:'puff',x:LINIE+16+i*18,y:r1(m-20+i%2*36),c:'#ff8a30',n:8});melde('pech')})}
 // Katapult: das Tor, danach das naechste Ding der Burg in Reichweite (Bau oder Stein), sonst der Thron
 function kataZiel(){const K=Wv.ka,q=K.kata;if(lebt(K.tor))return K.tor;let b=null,bd=W_.KATA_WEIT;for(const o of Wv.bau.concat(K.ob.filter(o=>o.burg==='stein')))if(lebt(o)){const d=ab(o,q);if(d<bd){bd=d;b=o}}return b||K.thron}
 function kata(){const K=Wv.ka,q=K.kata,f=q.flug;
  if(f&&++f.t>=W_.KATA_FLUG){q.flug=null;ev({k:'ring',x:f.x1,y:f.y1,r:W_.KATA_KREIS,c:'#ffb060'});ev({k:'puff',x:f.x1,y:f.y1-10,c:'#b8a890',n:24});ev({k:'shake',v:5});ev({k:'sfx',s:'heavy',x:f.x1,y:f.y1});const z=f.ziel;
   if(lebt(z)){const n=z.maxhp*(z.burg==='tor'?W_.KATA_TOR:z.burg==='stein'?W_.KATA_STEIN:z.burg==='thron'?W_.KATA_THRON:W_.KATA_BAU);if(z.burg)schaden(z,n);else D.mit(D.halb(z),()=>SURV.treffer({x:f.x1,y:f.y1,mon:true,act:'die'},z,n,{}))}
   for(const p of wach(K.ab))if(ab(p,{x:f.x1,y:f.y1})<W_.KATA_KREIS&&!(p.inv>0))anteil(p,W_.KATA_HELD,f.x1,f.y1,f.wer)}
  drin(q,K.an,p=>{const z=kataZiel();q.ruhe=W_.KATA_RUHE;q.wer=p.slot;q.schuss=Wv.frame;q.flug={t:0,x0:q.x,y0:q.y,z0:K3D.hAt(q.x,q.y),x1:z.x,y1:z.y,z1:z.z||0,ziel:z,wer:p.slot};ev({k:'sfx',s:'moerser',x:q.x,y:q.y});ev({k:'num',x:r1(p.x),y:r1(p.y-60),v:'FEUER!',c:'#ffb060',b:true});melde('kata')})}
 function flicken(){const K=Wv.ka,q=K.flick,t=K.tor;q.an=0;if(!lebt(t)||q.rest<=0||t.hp>=t.maxhp)return;const n=inKreis(q,K.ab).length;if(!n)return;const h=Math.min(t.maxhp*W_.FLICK*n,t.maxhp-t.hp,q.rest*t.maxhp);t.hp+=h;q.rest-=h/t.maxhp;q.an=1;if(Wv.frame%24===0)ev({k:'heal',x:t.x-8,y:t.y-24,c:'#ffd040'});if(Wv.frame%30===0)ev({k:'sfx',s:'block',x:t.x,y:t.y})}
 // LOS: es geht los, wenn alle Menschen getippt haben. offen: so viele fehlen noch, -1 solange niemand getippt hat
 const menschen=()=>D.alleP().filter(p=>p&&!p.bot&&!p.gone),offen=K=>Object.keys(K.los||{}).length?menschen().filter(p=>!K.los[p.slot]).length:-1;
 function tippt(s){const K=ka();if(K&&K.ph==='zeig'&&K.los&&K.t<K.t0-45)K.los[s]=1}
 function schritt(){const V=Wv,K=V.ka;if(V.phase!=='fight'||K.ph==='aus')return;SDARENA.faesser();if(K.tor)for(const o of K.ob)if(o.fl>0)o.fl--;
  if(K.ph==='zeig'){halten();if(!K.weiter&&offen(K)===0)K.weiter=1;if(K.weiter)K.t=Math.min(K.t,1);if(--K.t<=0){K.ph='kampf';K.t=K.st&&K.erg[0].weg?K.erg[0].zeit:W_.ZEIT;K.ges=K.t;for(const p of V.P)if(p)p.bgx=undefined;ev({k:'sfx',s:'wave'});melde('los')}return}
  if(K.ph==='kampf'){sperre();kessel();kata();flicken();if(lebt(K.thron)&&--K.t>0)return;
   const t=K.thron,weg=!lebt(t);K.erg.push({s:K.an,weg,zeit:K.ges-K.t,sch:1-Math.max(0,t.hp)/t.maxhp,rest:K.ob.reduce((n,o)=>n+(o===t?0:1-Math.max(0,o.hp)/o.maxhp),0)});K.ph='ende';K.t=W_.ENDE;K.kata.flug=null;V.proj=[];for(const p of V.P)if(p)p.bgx=undefined;ev({k:'sfx',s:weg?'ult':'lvl'});if(weg)ev({k:'shake',v:9});melde('aus');return}
  if(K.ph==='ende'){halten();if(--K.t>0)return;if(!K.st){K.st=1;K.an=1-K.an;K.ph='zeig';aufbau();K.t=K.t0=W_.ZEIG2;return melde('wechsel')}fertig()}}
 // Wer den Thron schneller zerstoert, gewinnt. Steht er bei beiden noch, zaehlt der groessere Schaden. Ist auch der gleich, zaehlt, was an Tor und Schildsteinen kaputt ging. Sonst niemand (wie eine unentschiedene Runde)
 function sieger(E){const[a,b]=E;if(a.weg!==b.weg)return a.weg?a.s:b.s;if(a.weg)return a.zeit===b.zeit?-1:a.zeit<b.zeit?a.s:b.s;for(const k of['sch','rest'])if(Math.abs((a[k]||0)-(b[k]||0))>=.005)return a[k]>b[k]?a.s:b.s;return-1}
 function fertig(){const V=Wv,Q=V.du,K=V.ka,w=sieger(K.erg);K.ph='aus';zurueck();Q.kw=K.n;if(w>=0)Q.siege[w]++;melde('fertig',{w,erg:K.erg});
  if(w>=0&&Q.siege[w]>=SDARENA.SIEGE){Q.sieg=w;Q.dauer=V.frame+(Q.kz|0);SWEL.ende()}}
 {
  {const s0=SDARENA.start;SDARENA.start=function(){return kann()?hin():s0()}}
  {const h0=hitArena;hitArena=function(p,m,b,o){const q=m&&m.kh,K=q&&q.isHero?kampf():null;return h0(p,m,K&&q.side===K.an&&!torZu()?b*W_.MUT:b,o)}}
  {const s0=SDARENA.step;SDARENA.step=function(){return ka()?schritt():s0()}}
 }
 return{WERTE,LINIE,DICK,TOR_Y,KREIS:W_.KREIS,hat,gilt,an:()=>an,ka,kampf,kann,lebt,ab,wach,helden,steine,torZu,mitteY,imPech,kataZiel,sieger,hoer:f=>HOER.push(f),mauern,zahl,vomHost,tippt,menschen,offen,weiter:()=>{const s=mySlot();if(gast()){const K=ka();if(K&&K.los&&!K.los[s])sendHost({t:'bgl'})}tippt(s)}}})();
