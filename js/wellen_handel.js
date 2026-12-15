// Fallen Thrones - Wellen: Haendler, Turm-Stufen, Upgrade-Kombinationen
// wellen.js ruft die Teile an festen Stellen auf (hitMon, killMon, updTowers, waveClear ...). Im 3 gegen 3 ist alles davon aus.
// ---------------------------------------------------------- PREISE: steigen mit der Welle, damit Muenzen bis zum Schluss zaehlen
const PREIS={bau:w=>1+(w-1)*.12,stufe:[0,2.2,4.5],ware:w=>50+w*16+w*w*.6,neu:w=>18+w*5,team:()=>[1,1,.75,.6][Wv.np||1]}   // team: Kills teilen sich auf, darum ist die Ware zu zweit und dritt billiger;
const rund=v=>v<100?Math.round(v):Math.round(v/5)*5;
const bauPreis=k=>rund(TWD0[k]*PREIS.bau(Wv?Wv.wave||1:1)),TWD0={};
const petVon=p=>Wv&&p?Wv.al.find(a=>a.kind==='pet'&&a.o===p.slot&&a.act!=='die'):null;
const stufPreis=(k,lv)=>rund(TWD0[k]*PREIS.stufe[lv]*PREIS.bau(Wv.wave||1));
const petPreis=p=>{const a=petVon(p);return!a?bauPreis('pet'):(a.lv||1)<3?stufPreis('pet',a.lv||1):0};
// TWD[..].c bleibt der Preis, den Knoepfe und Menue anzeigen, zaehlt jetzt aber mit der Welle mit
for(const k of TWK){TWD0[k]=TWD[k].c;Object.defineProperty(TWD[k],'c',{get:()=>!Wv||Wv.arena?TWD0[k]:k==='pet'?petPreis(Wv.P[mySlot()]):bauPreis(k)})}

// ---------------------------------------------------------- STUFEN DER BAUTEN
const STUFE={dmg:[1,1.75,2.9],hp:[1,1.7,2.7],pfeile:[1,2,3],kreis:[36,44,54],takt:[600,520,440],pet:[1,1.7,2.7]},STN=['','I','II','III'];
const turmK=t=>STUFE.dmg[(t.lv||1)-1]*(Wv.arena||!Wv.P[t.o]||!Wv.P[t.o].it?1:1+.5*(Wv.P[t.o].it.schmied||0));
// Was kann p hier ausbauen? Naechster eigener Bau in Reichweite: Stufe hoch, auf Stufe 3 reparieren
function ausbauZiel(p){if(!Wv||Wv.arena||!p||p.down||p.gone)return null;let t=null,bd=40;for(const o of Wv.tw)if(o.o===p.slot){const d=dist(o,p);if(d<bd){bd=d;t=o}}if(!t)return null;const lv=t.lv||1,k=t.ty||'arrow';
 if(lv<3)return{t,c:stufPreis(k,lv),n:TWD[k].n+' '+STN[lv+1],l:'AUSBAU '+STN[lv+1]};if(t.hp<t.maxhp*.9)return{t,c:rund(TWD0[k]*.8*PREIS.bau(Wv.wave)),n:'REPARIEREN',l:'REPARIEREN',rep:1};return{t,c:0,n:'VOLL AUSGEBAUT',l:'VOLL',voll:1}}
function ausbau(p){const z=ausbauZiel(p),no=v=>ev({k:'num',x:p.x,y:p.y-56,v,c:'#ff9090'});if(!z)return p&&!p.down&&no('KEIN BAU IN DER NAEHE');if(z.voll)return no('VOLL AUSGEBAUT');if(p.coins<z.c)return no('BRAUCHE '+z.c+'$');p.coins-=z.c;const t=z.t;
 if(z.rep){t.hp=t.maxhp;ev({k:'heal',x:t.x,y:t.y-24,c:'#ffd040'})}
 else{t.lv=(t.lv||1)+1;t.maxhp=Math.round(TWD[t.ty||'arrow'].hp*STUFE.hp[t.lv-1]);t.hp=t.maxhp;ev({k:'num',x:t.x,y:t.y-78,v:'STUFE '+STN[t.lv]+'!',c:'#ffd040',b:true});ev({k:'ring',x:t.x,y:t.y,r:34+t.lv*10,c:'#ffd040'});ev({k:'puff',x:t.x,y:t.y-20,c:'#ffe080',n:26})}
 t.bl=40;ev({k:'sfx',s:'build'});ev({k:'sfx',s:'kauf'})}
function petAusbau(p,a){const c=petPreis(p),no=v=>ev({k:'num',x:p.x,y:p.y-56,v,c:'#ff9090'});if((a.lv||1)>=3)return no('VOLL AUSGEBAUT');if(p.coins<c)return no('BRAUCHE '+c+'$');p.coins-=c;a.lv=(a.lv||1)+1;const b=CHARS[p.ci].beast;
 ev({k:'num',x:a.x,y:a.y-46,v:b.name+' '+STN[a.lv]+'!',c:b.eye,b:true});ev({k:'ring',x:a.x,y:a.y,r:44,c:b.eye});ev({k:'puff',x:a.x,y:a.y-12,c:b.eye,n:30});ev({k:'sfx',s:'ult'});ev({k:'sfx',s:'kauf'})}
// Zeichnung: Stufe 2 groesser mit Stahl und Gold, Stufe 3 noch groesser mit Glut, Kristall und eigenem Aufbau
{const d0=drawTower;drawTower=function(t){const l=t.lv||1;if(l<2)return d0(t);const k=l===2?1.13:1.28,x=t.x,y=t.y,hp=t.hp;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y);
  if(l===3){ctx.save();ctx.globalAlpha=.28+.1*Math.sin(tick*.1+x);ell(ctx,x,y+1,24,7.5,'#ffb030');ctx.restore()}schmuckHinten(t,l);t.hp=t.maxhp;d0(t);t.hp=hp;schmuck(t,l);ctx.restore();
  const h=({mortar:46,spawn:62,arrow:70}[t.ty||'arrow'])*k;for(let i=0;i<l;i++){const X=x+(i-(l-1)/2)*7;poly(ctx,[{x:X,y:y+3},{x:X+3,y:y+6},{x:X,y:y+9},{x:X-3,y:y+6}],OUT);poly(ctx,[{x:X,y:y+4},{x:X+2,y:y+6},{x:X,y:y+8},{x:X-2,y:y+6}],l===3?'#ff9a30':'#ffd040')}
  if(hp<t.maxhp){ctx.fillStyle='#200';ctx.fillRect(x-14,y-h,28,3);ctx.fillStyle='#d4b050';ctx.fillRect(x-14,y-h,28*Math.max(0,hp/t.maxhp),3)}};
 const flamme=(x,y,h)=>{const s=Math.sin(tick*.4+x)*1.5;poly(ctx,[{x:x-3,y},{x:x+s,y:y-h},{x:x+3,y}],'#ff6a20');poly(ctx,[{x:x-1.5,y},{x:x+s*.6,y:y-h*.6},{x:x+1.5,y}],'#ffe070')};
 const kristall=(x,y,h,c)=>{poly(ctx,[{x:x-3.4,y:y-h*.35},{x,y:y-h},{x:x+3.4,y:y-h*.35},{x,y}],OUT);poly(ctx,[{x:x-2.4,y:y-h*.35},{x,y:y-h+1.4},{x,y:y-1}],shade(c,.4));poly(ctx,[{x:x+2.4,y:y-h*.35},{x,y:y-h+1.4},{x,y:y-1}],c)};
 function schmuckHinten(t,l){const x=t.x,y=t.y;if(t.ty==='spawn'){for(const s of l===3?[-1,1]:[-1]){ctx.fillStyle=OUT;ctx.fillRect(x+s*17-6,y-38,12,39);ctx.fillStyle='#7a7a86';ctx.fillRect(x+s*17-5,y-37,10,37);ctx.fillStyle='#9a9aa8';ctx.fillRect(x+s*17-5,y-37,3,37);poly(ctx,[{x:x+s*17-8,y:y-37},{x:x+s*17,y:y-51},{x:x+s*17+8,y:y-37}],OUT);poly(ctx,[{x:x+s*17-6,y:y-38},{x:x+s*17,y:y-49},{x:x+s*17+6,y:y-38}],l===3?'#d4a030':'#8a2a1a');ctx.fillStyle='#ffe080';ctx.fillRect(x+s*17-1.5,y-30,3,5)}}
  else if((t.ty||'arrow')==='arrow'&&l===3){for(const s of[-1,1])rc(ctx,x+s*10,y-44,2,34,'#4a3826');poly(ctx,[{x:x-15,y:y-60},{x,y:y-76},{x:x+15,y:y-60}],OUT);poly(ctx,[{x:x-13,y:y-61},{x,y:y-74},{x:x+13,y:y-61}],'#a02a24');poly(ctx,[{x:x-13,y:y-61},{x,y:y-74},{x:x-4,y:y-61}],'#c84030')}}
 function schmuck(t,l){const x=t.x,y=t.y,ty=t.ty||'arrow';
  if(ty==='arrow'){ctx.fillStyle='#d4a030';ctx.fillRect(x-9,y-19,18,2);ctx.fillRect(x-9,y-3,18,2);for(const s of[-1,1]){ctx.fillStyle=OUT;ctx.fillRect(x+s*12-3,y-31,6,8);ctx.fillStyle='#c0ccd4';ctx.fillRect(x+s*12-2,y-30,4,6)}if(l===3){for(const s of[-1,1])flamme(x+s*12,y-30,9);kristall(x,y-5,13,'#ff9a30')}else{circ(ctx,x,y-11,3,OUT);circ(ctx,x,y-11,2,'#ffd040')}}
  else if(ty==='mortar'){ctx.fillStyle='#d4a030';ctx.fillRect(x-13,y-13,26,2);ctx.fillRect(x-13,y-2,26,2);for(const s of[-9,0,9])circ(ctx,x+s,y-7,1.4,'#ffe080');for(const s of[-1,1])poly(ctx,[{x:x+s*13,y:y-11},{x:x+s*(l===3?22:18),y:y-7},{x:x+s*13,y:y-3}],'#a8b4c0');if(l===3){const a=x+t.f*11,b=y-25;circ(ctx,a,b,4.4,'rgba(255,120,30,.5)');circ(ctx,a,b,2.6,'#ffb040');flamme(a,b,8);kristall(x-t.f*4,y-12,15,'#ff6a20')}}
  else{ctx.fillStyle='#d4a030';ctx.fillRect(x-15,y-21,30,2);poly(ctx,[{x:x-3,y:y-29},{x,y:y-33},{x:x+3,y:y-29},{x,y:y-25}],'#ffd040');if(l===3){for(const s of[-1,1])flamme(x+s*9,y-21,9);kristall(x,y-34,12,'#5dff86')}}}}
// Feuerfleck am Boden (Moerser Stufe 3, Kombination FEUERSPUR): r Radius
function glut(o,x,y,r,dmg,z=110){if(Wv.proj.length<130)Wv.proj.push({t:'glut',x,y,vx:0,vy:0,age:110-z,o,r,dmg})}

// ---------------------------------------------------------- KOMBINATIONEN: zwei bestimmte Upgrades ergeben zusammen einen eigenen Effekt
const KOMBI=[{k:'splitter',a:'frost',b:'boom',n:'EISSPLITTER',c:'#bff4ff',d:'Gefrorene Gegner zerspringen in Eissplitter.'},
 {k:'giftwolke',a:'poison',b:'boom',n:'GIFTWOLKE',c:'#7dff5a',d:'Vergiftete Gegner hinterlassen eine Giftwolke.'},
 {k:'gewitter',a:'light',b:'crit',n:'GEWITTERKRIT',c:'#9fd8ff',d:'Jeder Krit schickt eine starke Blitzkette los.'},
 {k:'durst',a:'ls',b:'crit',n:'BLUTDURST',c:'#ff4060',d:'Krits heilen dich und geben kurz +25% Schaden.'},
 {k:'spur',a:'aura',b:'dashd',n:'FEUERSPUR',c:'#ff7a20',d:'Dein Dash hinterlaesst brennenden Boden.'},
 {k:'stachel',a:'thorns',b:'armor',n:'STACHELPANZER',c:'#c0d870',d:'Wirst du getroffen, schiessen Stacheln heraus.'},
 {k:'eisring',a:'orbit',b:'frost',n:'EISKLINGEN',c:'#d8f6ff',d:'Die Klingen frieren ein und treffen doppelt hart.'},
 {k:'falke',a:'falcon',b:'light',n:'STURMFALKE',c:'#7fffd4',d:'Jeder Falke loest eine Blitzkette aus.'},
 {k:'schatten',a:'shade',b:'poison',n:'SCHATTENGIFT',c:'#b070ff',d:'Schatten vergiften und schlagen doppelt hart.'},
 {k:'henker',a:'exec',b:'coin',n:'HENKERSLOHN',c:'#ffd040',d:'Hingerichtete Gegner geben 4x Muenzen.'},
 {k:'quelle',a:'guard',b:'regen',n:'LICHTQUELLE',c:'#fff0a0',d:'Unter dem Schutzschild heilst du sehr schnell.'},
 {k:'sturm',a:'double',b:'as',n:'KLINGENSTURM',c:'#ffe0a0',d:'Jeder 8. Treffer schlaegt alles um dich herum.'}];
const hatK=(p,k)=>!!(p&&p.kb&&p.kb.includes(k)),upgVon=k=>UPG.find(u=>u.k===k);
let KAN=null,kanQ=[]; // KAN: laufende Ansage, kanQ: naechste
function kombiPruef(p){if(!p.kb)p.kb=[];KOMBI.forEach(K=>{if(p.kb.includes(K.k)||!p.stk[K.a]||!p.stk[K.b])return;p.kb.push(K.k);ev({k:'kombi',s:p.slot,i:K.k});ev({k:'ring',x:p.x,y:p.y,r:70,c:K.c});ev({k:'puff',x:p.x,y:p.y-14,c:K.c,n:34});ev({k:'num',x:p.x,y:p.y-74,v:K.n+'!',c:K.c,b:true});ev({k:'sfx',s:'kombi'})})}
// Was wuerde diese Karte bewirken? v:true = vollendet, false = bereitet vor. Vollendete zuerst
function kombiKarte(p,k){const s=p.stk||{},L=KOMBI.filter(K=>(K.a===k||K.b===k)&&!hatK(p,K.k)).map(K=>({K,v:!!s[K.a===k?K.b:K.a]})).sort((a,b)=>b.v-a.v);return L.length?{K:L[0].K,v:L[0].v,n:L.length}:null}
// Wer eine Haelfte hat, bekommt die andere oefter angeboten. KHILF = Anteil der Upgrade-Runden, in denen das hilft. Die passende Karte ist eine Stufe seltener
const KHILF=.8;
function kombiHilfe(p,ch){if(!ch)return ch;const s=p.stk,voll=k=>{const K=kombiKarte(p,k);return K&&K.v};if(Math.random()>KHILF||ch.some(c=>voll(UPG[c.i].k)))return ch;const F=KOMBI.filter(K=>!hatK(p,K.k)&&(!!s[K.a])!==(!!s[K.b])).map(K=>s[K.a]?K.b:K.a);if(!F.length)return ch;
 const z=F[Math.random()*F.length|0],i=UPG.findIndex(u=>u.k===z),L=[0,1,2].filter(j=>ch[j]&&!UPG[ch[j].i].leg);if(L.length){const j=L[Math.random()*L.length|0];ch[j]={i,r:Math.min(3,ch[j].r+1)}}return ch}
{const e0=execEvent;execEvent=function(e){if(e.k==='kombi'){const K=KOMBI.find(q=>q.k===e.i);if(K)kanQ.push({K,s:e.s,t:0});return}e0(e)}}
function drawKombi(){if(!KAN&&kanQ.length)KAN=Object.assign(kanQ.shift(),{t0:tick});if(!KAN)return;const t=tick-KAN.t0,K=KAN.K;if(t>190||t<0||scene!=='waves'){KAN=null;return}
 const q=ease(clamp(t/14,0,1))*clamp((190-t)/16,0,1),h=44*q,y=70,P=Wv.P[KAN.s];if(h<3)return;ctx.save();ctx.beginPath();ctx.rect(-OX,y-h/2,CW,h);ctx.clip();ctx.fillStyle='rgba(6,6,18,.9)';ctx.fillRect(-OX,y-22,CW,44);ctx.fillStyle=K.c;ctx.fillRect(-OX,y-22,CW,2);ctx.fillRect(-OX,y+20,CW,2);
 const A=upgVon(K.a),B=upgVon(K.b),zu=ease(clamp((t-10)/22,0,1)),dx=lerp(60,13,zu);for(const[U,s]of[[A,-1],[B,1]]){const x=42+s*dx;circ(ctx,x,y,12,OUT);circ(ctx,x,y,10.5,U.c);txt(U.sym,x+1,y-(U.sym.length>1?3:7),U.sym.length>1?8:16,'#081018','center',null)}if(t>30&&t<44)circ(ctx,42,y,(t-28)*2.4,'rgba(255,255,255,.5)');
 txt('KOMBINATION'+(Wv.np>1&&P?' VON '+CHARS[P.ci].short:'')+'!',84,y-17,8,'#ffffff');txt(K.n,84,y-7,16,K.c);txt(K.d,84,y+11,8,'#e0e8f0');ctx.restore()}

// ---------------------------------------------------------- WAREN DES HAENDLERS: selten, jede veraendert spuerbar etwas (bis zu 2x stapelbar)
const WARE=[{k:'kelch',n:'BLUTKELCH',d:'Unter 40% Leben: +60% Schaden',c:'#ff4060',p:1},{k:'spiegel',n:'SPIEGELSCHILD',d:'Haelt alle 7s einen Treffer ganz ab',c:'#9fd8ff',p:1.2},
 {k:'stiefel',n:'STURMSTIEFEL',d:'+12% Tempo, Dash viel oefter bereit',c:'#9fffe0',p:.9},{k:'jaeger',n:'KOPFJAEGER',d:'+40% Schaden an Elite und Bossen',c:'#ffd040',p:1.1},
 {k:'schmied',n:'FELDSCHMIEDE',d:'Bauten: +50% Schaden, heilen sich',c:'#d0a060',p:1.1},{k:'herz',n:'ZWEITES HERZ',d:'+35% Leben und voll geheilt',c:'#ff7a9a',p:1.2},
 {k:'uhr',n:'SANDUHR',d:'Jeder Kill laedt beide Spezial auf',c:'#f0d080',p:1},{k:'hammer',n:'DONNERHAMMER',d:'Jeder 6. Treffer ruft einen Blitz',c:'#9fb8ff',p:1.2},
 {k:'fackel',n:'SEELENFACKEL',d:'Jeder Kill heilt 2% Leben',c:'#b070ff',p:1.1},{k:'krone',n:'FROSTKRONE',d:'Friert alle 8s alles um dich ein',c:'#d8f6ff',p:1.1},
 {k:'trommel',n:'KRIEGSTROMMEL',d:'Ganzes Team: +15% Schaden',c:'#ff9a40',p:1.3},{k:'feder',n:'PHOENIXFEDER',d:'Einmal wieder auferstehen',c:'#ffb020',p:1.4},{k:'buch',n:'ALTES BUCH',d:'Sofort 2 epische Upgrades',c:'#c060ff',p:1.3}];
const HANDEL=(()=>{let wahl=0,auf=0;
 const da=n=>n%5===4,hat=(p,k)=>p&&p.it&&p.it[k]||0;                                                       // vor jedem Boss
 const preis=(p,i)=>{const D=WARE[i];return rund(PREIS.ware(Wv.wave)*PREIS.team()*D.p*(1+.5*hat(p,D.k)))},neuPreis=p=>rund(PREIS.neu(Wv.wave)*PREIS.team()*(1+(p.sh?p.sh.r:0)));
 const ziehe=p=>[...WARE.keys()].filter(i=>hat(p,WARE[i].k)<2).sort(()=>Math.random()-.5).slice(0,3);
 function neu(V){for(const p of V.P)if(p)p.sh=da(V.wave)&&!p.gone?{a:ziehe(p),b:[0,0,0],r:0,z:0}:0;if(da(V.wave)){V.bsub='DER HAENDLER IST DA!';ev({k:'sfx',s:'haendler'})}}
 const offen=p=>!!(p.sh&&!p.sh.z);
 function kauf(p,j){const V=Wv;if(!V||V.phase!=='break'||!p||p.gone||!p.sh||p.sh.z)return false;const S=p.sh;if(j===4){S.z=1;return true}
  if(j===3){const c=neuPreis(p);if(p.coins<c)return false;p.coins-=c;S.r++;S.a=ziehe(p);S.b=[0,0,0];ev({k:'sfx',s:'kauf'});return true}
  if(!(j>=0&&j<3)||S.b[j]||S.a[j]==null)return false;const i=S.a[j],D=WARE[i],c=preis(p,i);if(p.coins<c)return false;p.coins-=c;S.b[j]=1;p.it=p.it||{};p.it[D.k]=(p.it[D.k]||0)+1;
  if(D.k==='herz'){p.st.hp*=1.35;recalcHP(p);p.hp=p.maxhp}else if(D.k==='stiefel')p.st.spd*=1.12;else if(D.k==='feder')p.st.phoenix++;
  else if(D.k==='buch')for(let n=0;n<2;n++){const L=[...UPG.keys()].filter(q=>!UPG[q].leg),ch={i:L[Math.random()*L.length|0],r:2};applyUp(p,ch);p.ups.push(ch);ev({k:'num',x:p.x,y:p.y-60-n*12,v:UPG[ch.i].n+' '+upTxt(ch),c:RAR[2].c});ev({k:'upfx',s:p.slot,u:UPG[ch.i].k,c:UPG[ch.i].c,x:p.x,y:p.y})}
  ev({k:'num',x:p.x,y:p.y-60,v:D.n+'!',c:D.c,b:true});ev({k:'ring',x:p.x,y:p.y,r:44,c:D.c});ev({k:'puff',x:p.x,y:p.y-12,c:D.c,n:20});ev({k:'sfx',s:'kauf'});return true}
 // ------- Wirkung im Kampf
 function faktor(p,m,o){if(Wv.arena)return 1;let f=1;const k=hat(p,'kelch');if(k&&p.hp<p.maxhp*.4)f*=1+.6*k;const j=hat(p,'jaeger');if(j&&(m.el||MT[m.t].boss))f*=1+.4*j;if(p.bdT>0)f*=1.25;let t=0;for(const q of Wv.P)if(q&&!q.gone)t+=hat(q,'trommel');return f*(1+.15*t)}
 function treffer(p,m,crit){ // nach einem direkten Treffer (keine Kettentreffer)
  const h=hat(p,'hammer');if(h&&++p.haN>=6){p.haN=0;for(const o of Wv.M)if(o!==m&&o.act!=='die'&&dist(o,m)<46)hitMon(p,o,20*h,{chain:true,kb:2,sx:m.x,sy:m.y,col:'#9fb8ff'});ev({k:'zap',p:[[m.x+rnd(-12,12),m.y-110],[m.x,m.y-T0(m)]],c:'#9fb8ff'});ev({k:'ring',x:m.x,y:m.y,r:46,c:'#9fb8ff'});ev({k:'sfx',s:'zap'});if(m.act!=='die'&&m.hp>0)hitMon(p,m,30*h,{chain:true,col:'#9fb8ff'})}
  if(hatK(p,'sturm')&&++p.ksN>=8){p.ksN=0;for(const o of Wv.M)if(o.act!=='die'&&dist(o,p)<58+MT[o.t].r)hitMon(p,o,18,{chain:true,kb:3,col:'#ffe0a0'});ev({k:'arc',x:p.x,y:p.y-14,a:p.aim||0,r:62,w:3.1,c:'#ffe0a0'});ev({k:'sfx',s:'swing'})}
  if(crit){if(hatK(p,'gewitter'))chainLight(p,m,2.2);if(hatK(p,'durst')){p.bdT=120;if(!(p.bdC>Wv.frame)){p.bdC=Wv.frame+18;p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.025);ev({k:'heal',x:p.x,y:p.y-24,c:'#ff5070'})}}}}
 function tod(p,m,gift,frz){const V=Wv;if(V.arena)return;const u=hat(p,'uhr'),f=hat(p,'fackel');if(u){p.cd=Math.max(0,p.cd-28*u);if(p.cd2>0)p.cd2=Math.max(0,p.cd2-28*u)}if(f)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.02*f);
  if(hatK(p,'splitter')&&frz>0&&V.proj.length<110){const a0=Math.random()*6.28;for(let i=0;i<6;i++){const a=a0+i*Math.PI/3;V.proj.push({t:'ice',sp:1,x:m.x,y:m.y,vx:Math.cos(a)*4.4,vy:Math.sin(a)*3.5,dmg:13+V.wave*1.1,o:p.slot,age:68,frz:45,hs:[m.id]})}ev({k:'puff',x:m.x,y:m.y-12,c:'#e0faff',n:16});ev({k:'sfx',s:'freeze'})}
  if(hatK(p,'giftwolke')&&gift&&V.proj.length<110)V.proj.push({t:'gift',x:m.x,y:m.y,vx:0,vy:0,age:0,o:p.slot,r:36,dmg:5+V.wave*.7})}
 // jedes Bild, fuer alle Helden (nur Host)
 function tickW(V){for(const p of V.P){if(!p||p.gone||p.down)continue;if(p.bdT>0)p.bdT--;if(p.stC>0)p.stC--;
   if(hat(p,'stiefel')&&p.dcd>0&&V.frame%2===0)p.dcd--;
   if(hatK(p,'spur')&&p.dash>0&&p.dash%4===0)glut(p.slot,p.x,p.y,24,p.st.aura*.5+6+V.wave*.5);
   if(hatK(p,'quelle')&&p.shield>0)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.0007);
   if(hat(p,'spiegel')&&!p.spR&&++p.spT>=420/hat(p,'spiegel')){p.spT=0;p.spR=1;ev({k:'ring',x:p.x,y:p.y,r:24,c:'#9fd8ff'})}
   const k=hat(p,'krone');if(k&&V.phase==='fight'&&++p.krT>=480/k){p.krT=0;let n=0;for(const m of V.M)if(m.act!=='die'&&dist(p,m)<84+MT[m.t].r){hitMon(p,m,12,{chain:true,frz:90,col:'#d8f6ff'});n++}if(n){ev({k:'ring',x:p.x,y:p.y,r:84,c:'#d8f6ff'});ev({k:'puff',x:p.x,y:p.y-12,c:'#d8f6ff',n:24});ev({k:'sfx',s:'freeze'})}else p.krT=440}}
  for(const t of V.tw){const s=hat(V.P[t.o],'schmied');if(s&&t.hp<t.maxhp)t.hp=Math.min(t.maxhp,t.hp+t.maxhp*.0004*s)}}
 // Treffer auf den Helden: Spiegelschild haelt ihn ab, Stachelpanzer schlaegt zurueck
 {const h0=hurtP;hurtP=function(p,dmg,src){if(!Wv||Wv.arena||!p||p.inv>0||p.down||p.gone)return h0(p,dmg,src);
   if(p.spR){p.spR=0;p.spT=0;p.inv=20;ev({k:'ring',x:p.x,y:p.y,r:34,c:'#9fd8ff'});ev({k:'spark',x:p.x,y:p.y-22,c:'#cfefff'});ev({k:'num',x:p.x,y:p.y-50,v:'ABGEWEHRT',c:'#9fd8ff'});ev({k:'sfx',s:'block'});return}
   const hp=p.hp,r=h0(p,dmg,src);if(p.hp<hp&&hatK(p,'stachel')&&!(p.stC>0)){p.stC=30;ev({k:'ring',x:p.x,y:p.y,r:54,c:'#c0d870'});ev({k:'arc',x:p.x,y:p.y-12,a:0,r:54,w:3.1,c:'#e0f0a0'});ev({k:'sfx',s:'swing'});for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<54+MT[m.t].r)hitMon(p,m,14+p.st.thorns*20,{chain:true,kb:4,col:'#c0d870'})}return r}}
 // ------- Fenster
 const ov=()=>{if(scene!=='waves'||!Wv||Wv.phase!=='break'||evoOverlay()||upgOverlay()||RISK.ov())return false;const p=Wv.P[mySlot()];return!!(p&&!p.gone&&p.sh&&!p.sh.z&&Wv.lkH!==Wv.wave)};
 const X=i=>44+i*136,KY=62,KH=128,BT=[[86,214,150,20],[244,214,150,20]];
 function tu(j){if(j===4)Wv.lkH=Wv.wave;const p=Wv.P[mySlot()];if(NET.role==='guest'){const c=j===3?neuPreis(p):j<3&&p.sh.a[j]!=null?preis(p,p.sh.a[j]):0;sfx(p.coins>=c&&!(j<3&&p.sh.b[j])?'select':'block');sendHost({t:'kf',i:j})}else if(!kauf(p,j))sfx('block');else if(j===4)sfx('select')}
 function step(){if(!ov()){auf=0;wahl=0;return false}if(++auf<14)return true;
  if(anyP(['KeyA','ArrowLeft'])){wahl=wahl>2?7-wahl:(wahl+2)%3;sfx('tick')}if(anyP(['KeyD','ArrowRight'])){wahl=wahl>2?7-wahl:(wahl+1)%3;sfx('tick')}if(anyP(['KeyS','ArrowDown'])&&wahl<3){wahl=wahl<1?3:4;sfx('tick')}if(anyP(['KeyW','ArrowUp'])&&wahl>2){wahl=wahl===3?0:2;sfx('tick')}
  let j=-1;['Digit1','Digit2','Digit3','Digit4','Digit5'].forEach((k,i)=>{if(pressed.has(k))j=i});if(anyP(['KeyF','Enter','Space']))j=wahl;
  for(let i=0;i<3;i++)if(inR(X(i),KY,116,KH)){if(mouse.moved)wahl=i;if(mouse.click)j=i}BT.forEach((b,i)=>{if(inR(...b)){if(mouse.moved)wahl=3+i;if(mouse.click)j=3+i}});
  if(j>=0)tu(j);return true}
 function draw(){const V=Wv,p=V.P[mySlot()],S=p.sh;ctx.fillStyle='rgba(10,8,4,.82)';ctx.fillRect(-OX,0,CW,H);
  txt('DER HAENDLER',W/2,17,16,'#f0d080','center');txt('Seltene Ware, nur in dieser Pause. Noch '+Math.max(0,Math.ceil((V.bt-V.pt)/60))+'s',W/2,36,8,'#c8b890','center');circ(ctx,W/2-34,51,4.5,'#b08a1a');circ(ctx,W/2-34,51,3.4,'#ffd040');txt(String(p.coins),W/2-25,47,8,'#ffd040');
  for(let j=0;j<3;j++){const i=S.a[j],x=X(j),hv=j===wahl,y=KY-(hv?3:0);if(i==null)continue;const D=WARE[i],c=preis(p,i),weg=S.b[j],ok=p.coins>=c,n=hat(p,D.k);
   if(!weg){ctx.save();ctx.globalAlpha=.22+.12*Math.sin(tick*.1+j);ctx.fillStyle=D.c;ctx.fillRect(x-5,y-5,126,KH+10);ctx.restore()}ctx.fillStyle=hv?'#f0d080':weg?'#4a4436':D.c;ctx.fillRect(x-2,y-2,120,KH+4);ctx.fillStyle=hv?'#2a2110':'#17120a';ctx.fillRect(x,y,116,KH);
   ctx.save();ctx.globalAlpha=weg?.3:1;circ(ctx,x+58,y+26,18,shade(D.c,-.65));ware(D.k,x+58,y+26,D.c);txt(D.n,x+58,y+50,8,'#ffffff','center');wrap(D.d,13).slice(0,4).forEach((l,q)=>txt(l,x+58,y+64+q*10,8,'#d8ccb0','center'));ctx.restore();
   ctx.fillStyle=weg?'#1e3a24':ok?'#4a3a10':'#3a1414';ctx.fillRect(x+4,y+KH-20,108,16);txt(weg?'GEKAUFT':c+'$',x+58,y+KH-16,8,weg?'#7dff9a':ok?'#ffd040':'#ff8080','center');if(n&&!weg)txt('HAST '+n+'x',x+58,y+5,6,'#7dff9a','center')}
  const r=neuPreis(p);btn(...BT[0],'ANDERE WARE '+r+'$',wahl===3,p.coins<r);btn(...BT[1],'WEITER',wahl===4);txt(TOUCH.on?'Tippen zum Kaufen':'1 2 3 kaufen - 4 andere Ware - 5 weiter',W/2,241,8,'#a89870','center')}
 // Zeichen der Waren, auch klein in der Leiste (k = Groesse)
 function ware(w,x,y,c,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);const P2=(a,q)=>poly(ctx,a.map(([u,v])=>({x:u,y:v})),q),d=shade(c,-.4);switch(w){
  case'kelch':P2([[-8,-9],[8,-9],[5,1],[-5,1]],c);rc(ctx,0,4,2.4,7,d);rc(ctx,0,9,11,2.6,c);ell(ctx,0,-9,8,2.2,'#8a0c1c');break;case'spiegel':P2([[-9,-9],[9,-9],[8,3],[0,11],[-8,3]],c);P2([[-6,-6],[0,-6],[-5,4]],'#ffffff');break;
  case'stiefel':P2([[-5,-10],[2,-10],[2,3],[9,6],[9,10],[-5,10]],c);P2([[-5,-6],[-12,-9],[-8,-3],[-12,-1],[-5,0]],'#ffffff');break;case'jaeger':ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.stroke();rc(ctx,0,0,22,1.6,c);rc(ctx,0,0,1.6,22,c);circ(ctx,0,0,2.4,'#ff4040');break;
  case'schmied':P2([[-10,-3],[9,-3],[4,2],[4,6],[8,10],[-7,10],[-3,6],[-3,2]],c);rc(ctx,3,-8,10,5,'#c0ccd4');rc(ctx,3,-8,2,5,d);break;case'herz':circ(ctx,-4,-3,5,c);circ(ctx,4,-3,5,c);P2([[-8.6,-1],[8.6,-1],[0,10]],c);circ(ctx,-5,-5,1.6,'#ffffff');break;
  case'uhr':P2([[-7,-9],[7,-9],[0,0]],c);P2([[-7,9],[7,9],[0,0]],c);rc(ctx,0,-10,18,2.4,d);rc(ctx,0,10,18,2.4,d);break;case'hammer':rc(ctx,0,4,2.6,14,'#8a6a40');rc(ctx,0,-5,18,8,c);P2([[-2,-1],[4,-1],[0,4],[3,4],[-3,12],[-1,6],[-4,6]],'#fff6a0');break;
  case'fackel':P2([[-2.5,2],[2.5,2],[1,11],[-1,11]],'#8a6a40');P2([[-6,2],[-3,-5],[0,-12],[4,-5],[6,2]],c);P2([[-3,2],[0,-5],[3,2]],'#ffffff');break;case'krone':P2([[-10,7],[-10,-5],[-5,1],[0,-10],[5,1],[10,-5],[10,7]],c);rc(ctx,0,5,20,2,d);break;
  case'trommel':rc(ctx,0,2,16,11,c);ell(ctx,0,-4,8,3,'#fff0d0');ell(ctx,0,8,8,3,d);Lp(ctx,{x:-9,y:-12},{x:-2,y:-5},2,'#c8a070');Lp(ctx,{x:9,y:-12},{x:2,y:-5},2,'#c8a070');break;case'feder':P2([[-7,11],[-5,0],[2,-9],[8,-11],[7,-3],[0,6]],c);Lp(ctx,{x:-8,y:12},{x:5,y:-7},1.4,'#ffffff');break;
  default:rc(ctx,0,0,17,20,d);rc(ctx,1,0,14,18,c);rc(ctx,1,-3,8,1.8,'#ffffff');rc(ctx,1,1,8,1.8,'#ffffff')}ctx.restore()}
 // Er steht in der Pause oben in der Mitte mit seinem Karren
 const HC={scale:.95,helm:'hood',weapon:'staff',col:'#6a3a8a',leg:'#2a1a3a',acc:'#ffd040',pa:2.6,sex:'m',cape:'#3a1a5a'};
 const steht=V=>V.phase==='break'&&da(V.wave);
 function figurZ(){const x=240,y=118;ell(ctx,x+26,y+1,24,5,'rgba(0,0,0,.35)');rc(ctx,x+28,y-12,34,14,'#6a4826');rc(ctx,x+28,y-18,36,3,'#8a6234');for(const s of[16,40]){circ(ctx,x+s,y-3,5,OUT);circ(ctx,x+s,y-3,3.6,'#a07a44');circ(ctx,x+s,y-3,1.2,OUT)}
  [['#ff4060',16],['#9fd8ff',24],['#ffd040',32],['#7dff9a',40]].forEach(([c,s])=>{circ(ctx,x+s,y-22,3.4,c);circ(ctx,x+s-1,y-23,1,'#ffffff')});rc(ctx,x+12,y-30,1.6,28,'#5a3a1e');rc(ctx,x+44,y-30,1.6,28,'#5a3a1e');for(let i=0;i<5;i++)poly(ctx,[{x:x+8+i*8,y:y-44},{x:x+16+i*8,y:y-44},{x:x+16+i*8,y:y-35},{x:x+12+i*8,y:y-32},{x:x+8+i*8,y:y-35}],i%2?'#f0e0c0':'#8a2a6a');
  drawFighter(ctx,HC,x-6,y,-1,poseOf({act:'idle',at:tick,ground:true}),1,{shadow:true,gy:y});txt('HAENDLER',x+10,y-64,8,'#ffd040','center')}
 return{neu,offen,kauf,faktor,treffer,tod,tick:tickW,ov,step,draw,ware,steht,figurZ,da,hat,preis,neuPreis}})();

// ---------------------------------------------------------- BEDIENUNG: Ausbauen (Taste E oder 5, Klick auf das Schild, Knopf auf dem Handy)
const ausSchild=z=>[z.t.x-44,Math.max(40,z.t.y-(z.t.ty==='mortar'?62:z.t.ty==='spawn'?80:96)),88,14];
function ausTaste(me){const z=ausbauZiel(me);if(!z)return false;return pressed.has('KeyE')||TOUCH.aus||(!TOUCH.on&&!BM.open&&!z.voll&&clickR(...ausSchild(z)))}
function drawAusSchild(me){if(BM.open||(Wv.phase!=='fight'&&Wv.phase!=='break'&&Wv.phase!=='intro'))return;const z=ausbauZiel(me);if(!z||z.voll)return;const[x,y,w,h]=ausSchild(z),ok=me.coins>=z.c;ctx.fillStyle=ok?'rgba(60,44,8,.9)':'rgba(30,14,14,.85)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ok?'#f0d080':'#7a4a4a';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);txt((TOUCH.on?'':'E ')+(z.rep?'REP.':STN[(z.t.lv||1)+1])+' '+z.c+'$',x+w/2,y+3,8,ok?'#ffe9a0':'#c07a7a','center')}
{const b0=btnLayout;btnLayout=function(){const L=b0();if(scene==='waves'&&Wv&&!BM.open){const me=Wv.P[mySlot()],z=me&&ausbauZiel(me);if(z&&!z.voll)L.push({id:'auf',x:364+OX,y:217,r:12,l:z.rep?'REP.':'AUSBAU',s:z.c+'$'})}return L};
 const t0=readTouch;readTouch=function(){TOUCH.aus=TOUCH.edge.has('auf');return t0()}}

// ---------------------------------------------------------- ONLINE: Kaeufe, Ausbau und Stimmen der Gaeste
{const h0=onHostData;onHostData=function(slot,d){if(d.t==='kf'){if(Wv&&!Wv.arena&&Wv.P[slot])HANDEL.kauf(Wv.P[slot],d.i)}else if(d.t==='rk'){if(Wv&&!Wv.arena)RISK.stimme(slot,d.v)}else if(d.t==='aus'){if(Wv&&!Wv.arena&&Wv.P[slot])ausbau(Wv.P[slot])}else h0(slot,d)}}
// Kurze Kennungen fuer den Schnappschuss
const snapSh=p=>p.sh?[p.sh.a,p.sh.b,p.sh.r,p.sh.z]:0,liesSh=a=>a?{a:a[0],b:a[1],r:a[2],z:a[3]}:0;
