// Fallen Thrones - 3 gegen 3: KLAR. Wenig Schrift im Kampf: je Ziel nur eine Zahl, die hochzaehlt, und fast keine Nebenmeldungen. Nur Bild, nie Spielregel
// =====================================================================================
const KLAR3=(()=>{
 const an=()=>!!(Wv&&Wv.arena&&scene==='arena');
 const ZEIT=46,DA=200;                                                       // Bilder, die eine Zahl steht; Bilder, die eine Zeile der K.o.-Liste steht
 const ROT='#ff6a5a',WEISS='#ffffff',GOLD='#ffd040';
 // Meldungen, die bleiben: was man zum Spielen wissen muss. Alles andere zeigt schon das Bild (Ring, Funken, Figur)
 const BLEIBT=/^(KEIN ZIEL|NICHT AUF|PUNKT FUER|MOERSER|BOGENTURM|PHOENIX|LEVEL \d)/;
 function ziel(x,y){let b=null,bd=44;for(const p of Wv.P)if(p&&!p.gone){const d=Math.abs(p.x-x)+Math.abs(p.y-46-y)*.8;if(d<bd){bd=d;b=p}}return b}
 // Schaden an Gegnern weiss, am eigenen Helden rot; Treffer an Mitspielern zeigt ihr Balken
 function zahl(e,n,hart){const p=ziel(e.x,e.y),ich=mySlot(),me=Wv.P[ich];if(!p)return;if(p!==me&&me&&p.team===me.team)return;
  const i=texts.findIndex(t=>t.ziel===p.slot&&t.l>0),a=i<0?null:texts.splice(i,1)[0],s=(a?a.s:0)+n;
  texts.push({x:p.x,y:p.y-(p===me?58:62),v:s,s,ziel:p.slot,c:p===me?ROT:hart||a&&a.c===GOLD?GOLD:WEISS,l:ZEIT,b:false})}
 const e0=execEvent;execEvent=function(e){if(e.k!=='num'||!an())return e0(e);const m=/^(-?)(\d+)(!?)$/.exec(String(e.v));
  if(m){if(m[1])zahl(e,+m[2],!!m[3]);return}                                  // ohne Minus: Kisten, Faesser, Mauern. Dort genuegen Funken und Risse
  if(BLEIBT.test(e.v))e0(e)};
 // K.o.-Liste: hoechstens zwei Zeilen, jede nur kurz. kt = Spielzeit des K.o. (steht im Schnappschuss mit in der Zeile)
 const k0=arKO;arKO=function(v,k){k0(v,k);const f=Wv.feed[0];if(f)f[4]=Wv.timer;if(Wv.feed.length>2)Wv.feed.length=2};
 const frisch=f=>f[4]===undefined||Math.abs(f[4]-Wv.timer)<DA;
 // Tastennamen unter den Symbolen nur am Anfang der Runde, danach kennt man sie
 const tasten=()=>!an()||Wv.phase==='intro'||Wv.frame<900;
 // ---------------------------------------------------------- FARBEN: Blau ist immer das eigene Team, Rot der Gegner, auch fuer Spieler aus Team ROT
 const FB=['#2f8dff','#ff4a4a'],NB=['BLAU','ROT'],rot=t=>{const V=Wv,p=scene==='arena'&&V&&V.arena&&V.am!=='ffa'&&V.P&&V.P[mySlot()];return p&&p.team===1?1-t:t};
 const AB=[...TCOL];   // ausserhalb des Kampfs bleiben die alten Farben
 for(const t of[0,1]){Object.defineProperty(TCOL,t,{get:()=>(scene==='arena'?FB:AB)[rot(t)],enumerable:true,configurable:true});Object.defineProperty(TNM,t,{get:()=>NB[rot(t)],enumerable:true,configurable:true})}
 // Ereignisse und Ansagen kommen fertig gefaerbt vom Host. Sieht der Host die Farben andersherum, wird beim Gast getauscht
 const anders=()=>{const V=Wv;if(!V||!V.arena||V.am==='ffa'||NET.role!=='guest')return false;const a=V.P[0],b=V.P[mySlot()];return!!(a&&b&&a.team!==b.team)};
 const tf=c=>c===FB[0]?FB[1]:c===FB[1]?FB[0]:c,tt=s=>typeof s==='string'?s.replace(/\b(BLAU|ROT)\b/g,w=>w==='ROT'?'BLAU':'ROT'):s;
 const g0=applyArenaSnap;applyArenaSnap=function(d){if(anders()){for(const e of d.e||[]){if(e.c)e.c=tf(e.c);if(e.v)e.v=tt(e.v)}for(const a of d.an||[]){a[0]=tt(a[0]);a[1]=tf(a[1])}}g0(d)};
 // ---------------------------------------------------------- RAND um Figuren (2D; in 3D macht es helden3d.js mit denselben Farben)
 const RAND=['#1f6dff','#ff2436'],rand=p=>{const me=Wv.P[mySlot()];return p===me||me&&p.team===me.team?RAND[0]:RAND[1]};
 const ich=p=>p&&p.slot===mySlot();
 // Im Getuemmel werden die Raender duenner, sonst verschmelzen sie: 1 = frei, bis .45 im dichten Haufen (eigener Held bis .7). Gleitet, damit nichts springt
 const ENG=58,DU=[];let duT=-1;
 function duenn(p){if(duT!==tick){duT=tick;const L=Wv.P.filter(q=>q&&!q.down&&!q.gone);for(const q of L){let n=0;for(const o of L)if(o!==q)n+=clamp((ENG-Math.hypot(o.x-q.x,(o.y-q.y)*1.25))/(ENG*.45),0,1);const z=1-clamp(n/2.5,0,1)*(ich(q)?.3:.55),a=DU[q.slot]??1;DU[q.slot]=a+(z-a)*.12}}return DU[p.slot]??1}
 // Wie gross Funken, Sterne und Staub von p sind: die eigenen voll, die der anderen kleiner, im Gedraenge noch einmal kleiner. Flaechen, die zeigen, wo etwas trifft, bleiben immer gleich
 const fremd=p=>{if(!an()||Wv.phase!=='fight'||!p||!p.isHero&&p.slot===undefined)return 1;const o=p.isHero===false?null:p;if(!o||ich(o))return 1;return .74*(.45+.55*duenn(o))};
 // Treffer auf p: voll, wenn ich getroffen werde oder selbst getroffen habe
 const stoss=p=>{if(ich(p))return 1;const k=WUCHT.von(p);return k?fremd(k):fremd(p)};
 const w0=drawWPlayer;drawWPlayer=function(p){if(!an()||A3D.on||p.down)return w0(p);if(ich(p))scheibe(p.x,p.y);UMRISS.mit(rand(p),()=>w0(p),(ich(p)?2.4:1.7)*duenn(p))};
 // Der eigene Held steht auf einer hellen Scheibe mit weissem, atmendem Ring
 function scheibe(x,y){const r=17+Math.sin(tick*.1)*.8;ctx.save();ctx.beginPath();ctx.ellipse(x,y,r,r*.5,0,0,7);ctx.fillStyle='rgba(31,109,255,.45)';ctx.fill();ctx.lineWidth=3.4;ctx.strokeStyle='#0b2a66';ctx.stroke();ctx.lineWidth=1.8;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.restore()}
 return{an,frisch,tasten,rand,ich,duenn,fremd,stoss}})();
