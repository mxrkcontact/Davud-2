// Fallen Thrones - 3 gegen 3: KLAR. Wenig Schrift im Kampf: je Ziel nur eine Zahl, die hochzaehlt, und fast keine Nebenmeldungen. Nur Bild, nie Spielregel
// =====================================================================================
const KLAR3=(()=>{
 const an=()=>!!(Wv&&Wv.arena&&scene==='arena');
 const ZEIT=46,DA=200;                                                       // Bilder, die eine Zahl steht; Bilder, die eine Zeile der K.o.-Liste steht
 const ROT='#ff6a5a',WEISS='#ffffff',GOLD='#ffd040';
 // Meldungen, die bleiben: was man zum Spielen wissen muss. Alles andere zeigt schon das Bild (Ring, Funken, Figur)
 const BLEIBT=/^(KEIN ZIEL|NICHT AUF|PUNKT FUER|MOERSER|BOGENTURM|PHOENIX)/;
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
 return{an,frisch,tasten}})();
