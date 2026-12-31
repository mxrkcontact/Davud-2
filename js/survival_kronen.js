// Fallen Thrones - SURVIVAL: DORNENKRONEN (N37). Zehn Stufen fuer alle, die den Boss der Welle 20 schon besiegt haben. Jede Krone behaelt alle Regeln davor und bringt eine neue dazu
// =====================================================================================
// Ohne Krone (S.kr = 0) ist alles wie immer. Alle zehn Regeln stehen in R: an false schaltet eine ab, w ist ihr Wert, t der Satz in der Auswahl (steht eine Zahl darin, dort mit aendern).
// Freischalten je Welt (V): der erste Sieg oeffnet Krone 1, ein Sieg mit Krone 1 oeffnet Krone 2 und so weiter. Nur auf STUFE (V), nie nach einem Einstieg mitten in der Runde (S.ein) und nie in Proberunden (S.probe).
// Online gilt die niedrigste offene Krone im Raum, hoechstens die gewaehlte (V): wer weiter ist, hilft den anderen hoch. Der Host waehlt.
// Speicher davud_kronen, nur auf dem Geraet: f = je Welt 0 nie gewonnen, 1 ohne Krone gewonnen, k+1 mit Krone k gewonnen. w = je Welt die gewaehlte Krone.
// Wo die Regeln greifen: 1, 3, 4, 8 survival_wellen.js. 2 survival_handel.js. 5 hier ueber SZAHL.voll. 6, 9, 10 hier. 7 survival_bau.js fragt reparatur().
// Mehr Tore, Elite und Helden erhoehen nie, wie viele Gegner zugleich da sind: alles geht durch die Warteliste (SURV.MAX, SHELD.W.zugl).
// Weg: cfg.srv.kr beim Start (NOCHMAL behaelt sie), im Schnappschuss eigenes Feld kro = [Krone, Los der Boss-Helden], in der Lobby kw (gewaehlt) und kf (offen je Platz), vom Gast {t:'kron'}.
// Ausschalten: ?krone=0 (Auswahl, Regeln und Freischalten weg, das Finale bleibt).
// Ausprobieren: ?kronen=10 oeffnet so viele, ohne zu speichern. ?krone=1, 2 vergleicht die beiden Auswahlen.
// =====================================================================================
const KRONE=(()=>{
 const R=[
  {k:'tore',an:true,t:'MONSTER KOMMEN SOFORT AUS ALLEN TOREN'},
  {k:'waren',an:true,w:2,t:'DER HAENDLER BRINGT NUR ZWEI WAREN'},
  {k:'pause',an:true,w:15,t:'DIE PAUSE DAUERT NUR 15 SEKUNDEN'},
  {k:'elite',an:true,w:2,t:'MINI-BOSSE BRINGEN ZWEI ELITE-MONSTER'},
  {k:'bauten',an:true,w:4,t:'JEDER DARF NUR VIER BAUTEN HABEN'},
  {k:'helden',an:true,w:6,t:'GEGNERHELDEN KOMMEN SCHON AB WELLE 6'},
  {k:'rep',an:true,w:2,t:'REPARIEREN KOSTET DOPPELT'},
  {k:'leben',an:true,w:.5,t:'GEFALLENE STEHEN MIT HALBEM LEBEN AUF'},
  {k:'bossheld',an:true,w:10,t:'BOSSE AB WELLE 10 BRINGEN EINEN HELDEN'},
  {k:'wut',an:true,t:'DER BOSS IN WELLE 20 STARTET WUETEND'}];
 const N=R.length,STUFE=1,KEY='davud_kronen',WELTEN=4,VA=['1','2'];let va='1',PROBE=0,AUS=false;   // va: Auswahl 1 = Leiter mit allen Regeln, 2 = Kronenreihe mit einer grossen Tafel
 try{const u=new URLSearchParams(location.search);if(VA.includes(u.get('krone')))va=u.get('krone');PROBE=clamp(u.get('kronen')|0,0,N);AUS=u.get('krone')==='0'}catch(e){}
 // ---------------------------------------------------------- REGELN IM SPIEL
 const srv=()=>typeof Wv!=='undefined'&&Wv&&Wv.arena&&Wv.srv&&!Wv.du?Wv.srv:null,gast=()=>NET.role==='guest';
 const gilt=n=>{const S=srv();return!!S&&(S.kr|0)>=n&&R[n-1].an},wert=(n,sonst)=>gilt(n)?R[n-1].w:sonst;
 const waren=n=>wert(2,n),pause=n=>gilt(3)?R[2].w*60:n,bauten=n=>wert(5,n),reparatur=()=>wert(7,1);
 // 4: zu jedem Mini-Boss der Aufstellung G gehoeren Elite-Monster, gleiches Tor, gleich hinter ihm. A = Arten, die hier einzeln laufen
 function elite(G,A){if(!gilt(4)||!A.length)return;for(let i=G.length-1;i>=0;i--)if(G[i][0][2]===2)G.splice(i+1,0,...Array.from({length:R[3].w},()=>[[A[Math.random()*A.length|0],G[i][0][1],1]]))}
 {const v0=SZAHL.voll;SZAHL.voll=function(s,ty){return gilt(5)&&(Wv.bau||[]).filter(b=>b.o===s&&!b.tot).length>=R[4].w?'HOECHSTENS '+R[4].w+' BAUTEN':v0(s,ty)}}
 // 9: der Held, den der Boss der Welle n mitbringt. S.k9 = Los der Runde, so wissen es Host und Gast schon in der Pause davor (Warnung und Vorbau der Figur)
 const bossHeld=n=>gilt(9)&&n>=R[8].w&&SWEL.istBoss(n)?SHELD.WER[((srv().k9|0)+n/SWEL.BOSSALLE*3)%SHELD.WER.length]:null;
 {const p0=SWEL.plan;SWEL.plan=function(n){const S=srv(),da=!!(S&&S.hh&&S.hh.n===n),L=p0(n),c=da?null:bossHeld(n);if(c==null)return L;
   let j=Math.min(L.length,L.findIndex(e=>(SURV.W(e[0])||{}).boss)+3);while(L[j]&&L[j][3])j++;L.splice(j,0,['held'+c,(n+2)%SURV.torZahl(),0,0]);S.hs=null;S.hh={n,L};return L.map(e=>e.slice())}}
 {const k0=SHELD.kommen;SHELD.kommen=function(){const L=k0(),S=srv();if(L.length||!S||S.phase!=='pause'||Wv.phase!=='fight')return L;const c=bossHeld(S.welle+1);return c==null?L:[c]}}
 // 9: seine Entwicklung haengt an S.hd, der Vorbau rechnet mit S.hw. 10: der Boss des Finales beginnt mit seiner zweiten Phase
 {const s0=SURV.spawn;SURV.spawn=function(art,...a){const S=srv(),h=S&&S.phase==='boss'&&/^held/.test(art)&&gilt(9);let m;if(h){const d=S.hd;S.hd=S.hw;try{m=s0(art,...a)}finally{S.hd=d}}else m=s0(art,...a);
   if(m&&m.boss&&!m.mini&&S&&S.welle===SFINALE.W.ZIEL&&gilt(10)){m.wut=1;SURV.ev({k:'num',x:r1(m.x),y:r1(m.y-90),v:'WUT!',c:'#ff4050',b:true});SURV.ev({k:'sfx',s:'roar'})}return m}}
 let hud=false;
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg),S=srv(),k=cfg&&cfg.srv&&!cfg.srv.du?clamp(cfg.srv.kr|0,0,N):0;if(!S)return r;if(!hud&&typeof HUDK!=='undefined'){hud=true;const t0=HUDK.tafel;HUDK.tafel=function(V){const q=t0.apply(this,arguments);marke(V);return q}}
   if(!k)return r;S.kr=k;if(gast())return r;if(gilt(9))S.k9=Math.random()*SHELD.WER.length|0;
   if(gilt(6)){const a=SHELD.W.erst;SHELD.W.erst=[R[5].w];try{SHELD.stand()}finally{SHELD.W.erst=a}}return r}}
 {const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'){const S=srv();if(S&&S.kr)o.kro=[S.kr,S.k9|0]}else if(o&&o.t==='lobby'&&sel&&sel.srv){o.kw=gewaehlt();o.kf=PLAETZE.map(s=>sel.present[s]?stand(s):0)}return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){const S=srv();if(S&&d&&d.kro){S.kr=clamp(d.kro[0]|0,0,N);S.k9=d.kro[1]|0}return g0(d)}}
 // ---------------------------------------------------------- SPEICHER
 const reihe=(a,max)=>Array.from({length:WELTEN},(_,i)=>Array.isArray(a)&&Number.isInteger(a[i])?clamp(a[i],0,max):0);
 let D=null;const lies=()=>{if(D)return D;let o=null;try{o=JSON.parse(store.get(KEY))}catch(e){}return D={f:reihe(o&&o.f,N+1),w:reihe(o&&o.w,N)}},sichern=()=>store.set(KEY,JSON.stringify(D));
 // KF = Stand der anderen Spieler je Platz. stand(s) = ihre vier Welten, offen = hoechste waehlbare Krone, beste = hoechste geschaffte Krone ueber alle Welten
 let KF={};const mein=()=>PROBE?lies().f.map(v=>Math.max(v,PROBE)):lies().f,stand=s=>s===mySlot()?mein():KF[s]||[0,0,0,0];
 const offen=(w,s=mySlot())=>Math.min(N,stand(s)[w]|0),beste=s=>Math.max(...stand(s))-1;
 // Einmal je Sieg und Geraet (SFINALE.stand). S.sieg.za kommt vom Host: zaehlt diese Runde?
 const zaehlt=S=>S.df===STUFE&&!(S.ein|0)&&!S.probe;
 function sieg(S){const G=S.sieg,k=S.kr|0;G.kr=k;G.auf=0;if(!G.za||AUS)return;const d=lies(),w=clamp(S.w|0,0,WELTEN-1);if(k+1<=d.f[w])return;d.f[w]=k+1;G.auf=1;if(PROBE)return;sichern();melde()}
 // ---------------------------------------------------------- LOBBY: was gewaehlt ist und was gilt
 const welt=()=>clamp(sel.world|0,0,WELTEN-1),gemeinsam=()=>!!sel&&!!sel.srv&&!(typeof SDLOB!=='undefined'&&SDLOB.an()),stufe=()=>sel.diff===STUFE;
 const gewaehlt=()=>gast()?sel.kw|0:AUS?0:Math.min(lies().w[welt()],offen(welt()));
 const raum=()=>Math.min(...PLAETZE.filter(s=>sel.present[s]||s===mySlot()).map(s=>offen(welt(),s)));
 const wirkt=()=>gemeinsam()&&stufe()?Math.min(gewaehlt(),raum()):0;
 function waehle(n){if(gast()){sfx('block');return hinweis('DER HOST WAEHLT DIE KRONE')}if(n>offen(welt())){sfx('block');return hinweis(n>1?'ERST MIT KRONE '+(n-1)+' GEWINNEN':'BESIEGE ZUERST DEN BOSS DER WELLE 20')}
  lies().w[welt()]=n;sichern();sfx('select');broadcastLobby()}
 {const a0=arCfg;arCfg=function(){const c=a0(),k=c.srv&&!c.srv.du?wirkt():0;if(k)c.srv.kr=k;return c}}
 const melde=()=>{if(gast())sendHost({t:'kron',f:mein()});else if(NET.role==='host'&&scene==='select')broadcastLobby()};
 {const o0=onGuestData;onGuestData=function(d){o0(d);if(!d)return;if(d.t==='welcome')melde();else if(d.t==='lobby'&&sel){sel.kw=clamp(d.kw|0,0,N);KF={};if(Array.isArray(d.kf))d.kf.forEach((f,s)=>{if(f)KF[s]=reihe(f,N+1)})}}}
 {const h0=onHostData;onHostData=function(s,d){if(d&&d.t==='kron'){KF[s]=reihe(d.f,N+1);if(scene==='select')broadcastLobby();return}return h0(s,d)}}
 {const d0=dropGuest;dropGuest=function(s,c){if(NET.conns[s]===c)delete KF[s];return d0(s,c)}}
 // Startbild: die gewaehlte Krone steht hinter der Stufe, weil SPIELEN sie mitnimmt
 {const e0=menuEinst;menuEinst=function(){const L=e0();if(AUS||menuModus()!=='srv'||typeof SDLOB!=='undefined'&&SDLOB.merk())return L;const A=ZULETZT.da(),w=clamp(A.sw|0,0,3),k=A.df===STUFE?Math.min(lies().w[w],offen(w)):0;return k?L.map(q=>q[0]==='stufe'?['stufe',q[1],q[2]+' + KRONE '+k,farbe(k)]:q):L}}
 // ---------------------------------------------------------- BILD
 const FA=['#8aa4b0','#d89058','#d89058','#d89058','#c8dcec','#c8dcec','#c8dcec','#ffd040','#ffd040','#ffd040','#ff5a6a'],farbe=n=>FA[clamp(n,0,N)],ROT='#ff9a8a';
 const FORM=[[-9,4],[-9,-1],[-12,-8],[-6.4,-3],[-6,-11],[-2.4,-4],[0,-13],[2.4,-4],[6,-11],[6.4,-3],[12,-8],[9,-1],[9,4]],DORN=[[[-9,3],[-14,2],[-9,-.5]],[[9,3],[14,2],[9,-.5]]];
 function dornen(x,y,s,n,zu){const P=(L,g=0)=>L.map(([u,v])=>({x:x+u*s*(1+g*.09),y:y+(v+4.5*(g?-.06:0))*s*(1+g*.09)})),c=zu?'#3a4c58':farbe(n),aus=(L,f,w)=>{ctx.beginPath();P(L).forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();if(w){ctx.strokeStyle='#05080f';ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke()}ctx.fillStyle=f;ctx.fill()};
  ctx.save();for(const L of[...DORN,FORM])aus(L,c,3*Math.max(.6,s));for(const L of[...DORN,FORM])aus(L,c);ctx.fillStyle='rgba(0,0,0,.34)';ctx.fillRect(x-9*s,y+1.4*s,18*s,2.6*s);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(x-8.4*s,y-.6*s,16.8*s,.9*s);ctx.restore()}
 const schloss=(x,y)=>{ctx.save();ctx.strokeStyle='#8aa4b0';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y-1.5,2.6,Math.PI,0);ctx.stroke();ctx.fillStyle='#8aa4b0';ctx.fillRect(x-3.8,y-1.5,7.6,6);ctx.restore()};
 // Kampf: kleine Krone in der Leiste links oben (survival_hud.js), Platz neben WELLE
 function marke(V){const S=srv();if(!S||!S.kr||V!==Wv||V.phase==='intro'||S.phase==='aus'||typeof HAENDLER!=='undefined'&&HAENDLER.offen()||typeof SUPG!=='undefined'&&SUPG.offen())return;const x=-OX+6+Math.min(6,OX*.2);dornen(x+107,29.5,.5,S.kr);txt(String(S.kr),x+122,25,6,farbe(S.kr),'right',null)}
 // Siegesfeier: was dieser Sieg bringt
 function feier(V,G,t){if(AUS)return;const k=G.kr|0,S=V.srv,e=ease(clamp((t-46)/14,0,1));if(e<=0)return;let a,b='',c=farbe(k||1);
  if(G.auf){a=k<N?(k?'KRONE '+k+' GESCHAFFT! ':'')+'KRONE '+(k+1)+' IST OFFEN':'ALLE '+N+' KRONEN GESCHAFFT!';if(k<N){b=R[k].t;c=farbe(k+1)}}
  else if(k)a='GEWONNEN MIT KRONE '+k;else if(!G.za){a=S.df!==STUFE?'KRONEN GIBT ES AUF DER STUFE '+DIFF[STUFE].n:'DIESE RUNDE OEFFNET KEINE KRONE';b=S.df===STUFE&&S.ein?'SIE BEGANN MITTEN IM SPIEL':''}else return;
  const w=232,x=W/2-w/2,y=238;ctx.save();ctx.globalAlpha*=e;HUDK.platte(x,y,w,20,{f:'#1c1024',r:7,rand:c});dornen(x+17,y+13,.85,G.auf&&k<N?k+1:k||1,!G.auf&&!k);ANZ.zeile(a,x+w/2+14,y+(b?2:6),w-42,c,'center',7);if(b)ANZ.zeile(b,x+w/2+14,y+11,w-42,'#e8dcec','center',6);ctx.restore()}
 // ---------------------------------------------------------- WARTELOBBY: Feld in der Karte rechts, ein Tipp oeffnet die Auswahl
 let auf=false,fok=0,t0=0,sagt='',st=-999;const hinweis=s=>{sagt=s;st=tick},E=()=>Math.min(OX,48),LI=()=>6-E(),RE=()=>474+E();
 const da=()=>!AUS&&WARTE.an()&&gemeinsam(),KA=()=>{const c=256+2*E(),x=128-E()+6+c*.46+7;return[x,193,128-E()+c-x-5,48]},FELD=()=>{const[x,y,w]=KA();return[x,y+13,w,33]};
 const REIHE=i=>{const w=(RE()-LI()-8)/2;return[LI()+(i>4?w+8:0),42+i%5*34,w,31]},KOPF=i=>{const w=(RE()-LI())/N;return[LI()+i*w,40,w-2,58]},OHNE=()=>[LI(),238,124,25],GUT=()=>[RE()-124,238,124,25];
 {const s0=stepSelect;stepSelect=function(){if(!da()){auf=false;return s0()}
   if(auf){const r=va==='2'?KOPF:REIHE;let n=0;if(clickR(...GUT())||anyP(['Escape','Enter','Space'])){auf=false;sfx('select')}else if(clickR(...OHNE())){fok=0;waehle(0)}
     else if(n=R.findIndex((_,i)=>clickR(...r(i)))+1){fok=n;waehle(n)}else for(const[c,d]of[['ArrowLeft',-1],['ArrowUp',-1],['ArrowRight',1],['ArrowDown',1]])if(pressed.has(c)){n=clamp(gewaehlt()+d,0,offen(welt()));fok=n;waehle(n)}
     mouse.click=false;pressed.clear();return s0()}
   if(clickR(...FELD())||anyP(['KeyO'])){mouse.click=false;pressed.clear();auf=true;t0=tick;fok=gewaehlt()||Math.min(N,raum()||1);sagt='';sfx('select')}return s0()}}
 const zustand=()=>{const w=welt(),o=offen(w),g=gewaehlt(),k=wirkt();return{w,o,g,k,kl:!stufe()?'NUR AUF DER STUFE '+DIFF[STUFE].n:g>k?'IM RAUM OFFEN: '+(k?'KRONE '+k:'NOCH KEINE'):gast()?'WAEHLT DER HOST':o?o+' VON '+N+' OFFEN':'ERST BOSS WELLE 20 BESIEGEN'}};
 function feld(){const[x,y,w,h]=KA(),z=zustand(),r=SREK.wert(z.w,sel.diff);ctx.fillStyle='#06121c';ctx.fillRect(x-1,y,w+2,h);ANZ.zeile(r?'REKORD: WELLE '+r:'NOCH KEIN REKORD',x+w/2,y+2,w-4,r?'#ffd040':'#8aa4b0');
  const[a,b,c,d]=FELD();ST.form(a,b,c,d,{art:'norm',r:5});ST.rund(a+1,b+1,c-2,d-3,5);ctx.strokeStyle=z.k?farbe(z.k):'#3f7088';ctx.lineWidth=1.2;ctx.stroke();dornen(a+21,b+19,1,z.k||z.g||1,!z.k);
  const X=a+38+(c-42)/2;const F=z.g>z.k||!stufe()?ROT:'#9fd0e4',Z=z.kl.length*5>c-44?wrap(z.kl,(c-42)/5|0):[z.kl],zw=Z.length>1;ANZ.zeile(z.g?'KRONE '+z.g:'OHNE KRONE',X,b+(zw?4:6),c-46,z.k?farbe(z.k):'#eaf4f8');Z.forEach((l,i)=>ANZ.zeile(l,X,b+(zw?14+i*7:19),c-44,F,'center',zw?5:6))}
 // Hoechste geschaffte Krone am Schild jedes Spielers
 function namen(){for(const s of PLAETZE){if(!sel.present[s])continue;const n=beste(s);if(n<1)continue;const r=WARTE.wo(s);if(!r||!(r[0]===r[0]))continue;const[x,y,w]=r,b=n>9?34:28;HUDK.platte(x+w-b+1,y-11,b,13,{f:'#1c1024',r:5,rand:farbe(n)});dornen(x+w-b+11,y-3,.55,n);txt(String(n),x+w-4,y-8,7,farbe(n),'right',null)}}
 const zeileZu=(n,o)=>n<=o?stand(mySlot())[welt()]>n?'GESCHAFFT':'OFFEN':n===1?'SIEG IN WELLE 20 OEFFNET SIE':'SIEG MIT KRONE '+(n-1)+' OEFFNET SIE';
 // Ein Satz in einer Reihe der LEITER: passt er nicht in eine Zeile, werden es zwei kleinere
 const satz=(t,x,y,b,f)=>{if(t.length*7<=b)return txt(t,x,y+7,7,f);wrap(t,Math.min(b/6|0,Math.ceil(t.length/2)+4)).forEach((l,i)=>txt(l,x,y+4+i*7.5,6,f))};
 // Auswahl 1: LEITER. Alle zehn Regeln auf einen Blick, bis zur gewaehlten leuchten sie, weil jede Krone die davor behaelt
 function leiter(z){R.forEach((q,i)=>{const n=i+1,[x,y,w,h]=REIHE(i),zu=n>z.o&&!gast(),an=n<=z.g,c=farbe(n);HUDK.platte(x,y,w,h,{f:an?'#33203c':zu?'#0a141c':'#122838',r:6,rand:n===z.g?'#ffe48a':an?c:zu?'#22343f':'#3f7088'});
   dornen(x+20,y+19,1,n,zu);txt(String(n),x+44,y+11,8,zu?'#5f7480':c,'center',null);satz(q.an?q.t:'KEINE NEUE REGEL',x+55,y,w-(zu?74:60),zu?'#8aa0ac':'#ffffff');ANZ.zeile(zeileZu(n,z.o),x+55,y+20.5,w-72,zu?'#5f7480':n===z.g?'#ffe48a':'#8fc4d8','left',5);if(zu)schloss(x+w-9,y+19)})}
 // Auswahl 2: KRONENREIHE. Oben die zehn Kronen, darunter gross die Regel der angetippten und klein alle, die weiter gelten
 function kronen(z){const v=fok||z.g;R.forEach((q,i)=>{const n=i+1,[x,y,w,h]=KOPF(i),zu=n>z.o&&!gast(),an=n<=z.g;HUDK.platte(x,y,w,h,{f:an?'#33203c':zu?'#0a141c':'#122838',r:6,rand:n===v?'#ffe48a':an?farbe(n):null});dornen(x+w/2,y+28,Math.min(1.35,w/32),n,zu);txt(String(n),x+w/2,y+40,8,zu?'#5f7480':farbe(n),'center',null);if(zu)schloss(x+w-8,y+8)});
  const x=LI(),y=106,w=RE()-LI();HUDK.platte(x,y,w,124,{f:'#0c1c2a',r:7,rand:v?farbe(v):'#3f7088'});if(!v){ST.gross('OHNE KRONE',W/2,y+34,16,'#eaf4f8');return ANZ.zeile('SURVIVAL WIE IMMER. TIPPE AUF EINE KRONE',W/2,y+66,w-20,'#9fd0e4')}
  const q=R[v-1];ST.gross('KRONE '+v,x+14,y+9,14,farbe(v),'left');ANZ.zeile(zeileZu(v,z.o),RE()-12,y+12,w-190,v>z.o?ROT:'#9fe8ff','right',7);ANZ.zeile(q.an?q.t:'KEINE NEUE REGEL',W/2,y+36,w-24,'#ffffff','center',10);
  if(v>1){txt('DAZU GILT WEITER',x+14,y+57,6,'#8aa4b0','left',null);for(let i=0;i<v-1;i++)ANZ.zeile(i+1+' '+(R[i].an?R[i].t:'-'),x+14+(i>4?w/2:0),y+68+i%5*10.5,w/2-22,'#c8dce6','left',7)}}
 function tafel(){const e=ease(clamp((tick-t0)/10,0,1)),z=zustand();ctx.save();ctx.globalAlpha*=e;ctx.fillStyle='rgba(3,8,16,.94)';ctx.fillRect(-OX,0,CW,H);ctx.translate(0,(1-e)*10);
  dornen(LI()+14,24,1,z.g||1,!z.g);ST.gross('DORNENKRONEN',LI()+34,9,14,'#f0d080','left');ANZ.zeile(WORLDS[z.w].n+' - JEDE KRONE BEHAELT ALLE REGELN DAVOR',RE(),13,RE()-LI()-220,'#a3bcc8','right',7);(va==='2'?kronen:leiter)(z);
  ST.knopf(...OHNE(),'OHNE KRONE',{art:gast()?'aus':z.g?'norm':'an',g:8});ST.knopf(...GUT(),'FERTIG',{art:'gold',g:8});const neu=tick-st<150&&sagt,s=neu?sagt:z.g>z.k||!stufe()||!z.o?z.kl:z.g?'GEWAEHLT: KRONE '+z.g:'GEWAEHLT: OHNE KRONE';ANZ.zeile(s,W/2,247,RE()-LI()-264,neu||z.g>z.k||!stufe()?ROT:'#a8ffc0');ctx.restore()}
 {const d0=drawSelect;drawSelect=function(){d0();if(!da())return;if(auf)return tafel();feld();namen()}}
 return{R,N,STUFE,gilt,waren,pause,bauten,reparatur,elite,bossHeld,zaehlt,sieg,feier,offen,beste,stand,gewaehlt,raum,wirkt,waehle,farbe,dornen,FELD,REIHE,KOPF,OHNE,GUT,setze:v=>{if(VA.includes(v))va=v;return va},auf:v=>{auf=!!v;t0=tick-20;fok=gewaehlt()},vergiss(){D=null;KF={}},get an(){return auf}}})();
