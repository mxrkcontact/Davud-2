// Fallen Thrones - TEMPO UND NACHLADEN: 3 GEGEN 3 und SHOWDOWN so schnell wie SURVIVAL, dazu ein anderes Nachladen der drei Angriffe. Spielregel, rechnet der Host
// =====================================================================================
// Gilt nur in 3 GEGEN 3 (alle Teamspielarten) und SHOWDOWN. SURVIVAL (auch der ARENA-KAMPF darin), WELLEN und DUELL laufen an allem hier vorbei.
// SCHALTER in der Adresse, sie gelten nur bis zum naechsten Laden der Seite:
//   ?tempo=0 altes Tempo | ?laden=0 altes Nachladen, ?laden=1, 2, 3 = Fassung | ?flott=0 beides aus, das Spiel ist genau wie in Version 74. Im Spiel: FLOTT.setze('tempo',0), FLOTT.setze('laden',2)
// Online gilt die Wahl des Hosts (cfg.tl im Startpaket).
// TEMPO: Lauf 1,06 x 1,2 wie im SURVIVAL (angewendet in arena_neu5.js, tempo). Und wer das Spezial waehrend eines Schlags drueckt, bekommt es gleich nach dem Treffer, auch das wie im SURVIVAL; vorher ging der Druck verloren.
// NACHLADEN: je leerer, desto schneller. Die Geschwindigkeit faellt gerade von leer (amo 0) bis voll (amo 3) auf den R-ten Teil. ZEIT = Dauer von leer bis voll gegen frueher (1 = gleich lang).
// =====================================================================================
const FLOTT=(()=>{
 const LADEN={1:{n:'sanft',R:2,ZEIT:1},2:{n:'deutlich',R:4,ZEIT:1},3:{n:'stark',R:6,ZEIT:.88}},STANDARD={tempo:1,laden:2};
 // k(amo) = A - S*amo. So gewaehlt, dass leer bis voll zusammen 3 x ZEIT Ladezeiten dauert
 for(const n in LADEN){const L=LADEN[n],B=Math.log(L.R)/(L.R-1)/L.ZEIT;L.A=B*L.R;L.S=(L.A-B)/3}
 const W=Object.assign({},STANDARD);let AKT=null;
 try{const q=new URLSearchParams(location.search),z=(k,m)=>{const v=q.get(k);if(v!==null&&/^\d$/.test(v)&&+v<=m)W[k]=+v};if(q.get('flott')==='0')W.tempo=W.laden=0;z('tempo',1);z('laden',3)}catch(e){}
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!Wv.srv&&!Wv.du&&scene==='arena',regel=()=>AKT||W;
 const F=()=>1.06*SRVTEMPO.f(),schnell=()=>an()&&!!regel().tempo;
 // Faktor auf die Ladegeschwindigkeit. Unter 0 (nach einem aufgeladenen Schlag) so schnell wie bei 0
 const k=p=>{const L=an()?LADEN[regel().laden]:null;return L?L.A-L.S*clamp(p.amo??3,0,3):1};
 // Anteil einer Ladezeit fuer die Ladung von a nach b, gerechnet
 const dauer=(n,a,b)=>{const L=LADEN[n];return L?Math.log((L.A-L.S*a)/(L.A-L.S*b))/L.S:b-a};
 // Lauftempo ueber der Heldenzahl AH.W.v, fuer Rechnungen der Computer-Helden (frueher rechneten sie ohne)
 const mal=()=>schnell()?F():1;
 {const w0=updWP;updWP=function(p,inp){const m=p&&p.mv,b=p&&p.buf;
   if(b&&b.k==='special'&&m&&p.act==='light'&&!(p.cd>0)&&!p.down&&!p.gone&&schnell()){b.t=Math.max(b.t,2);if(p.at>=m.s+m.a)m.r=Math.max(0,p.at-m.s-m.a)}
   return w0(p,inp)}}
 // ---------------------------------------------------------- RUNDE: der Host legt fest, was gilt
 {const s0=sendAll;sendAll=function(o){if(o&&o.t==='start'&&o.cfg&&!o.cfg.srv&&(W.tempo||W.laden)&&!o.cfg.tl)o.cfg.tl=[W.tempo,W.laden];return s0(o)}}
 {const s0=startArena;startArena=function(cfg){const t=cfg&&cfg.tl;AKT=t?{tempo:t[0]|0,laden:t[1]|0}:NET.role==='guest'?{tempo:0,laden:0}:null;return s0(cfg)}}
 // Heldenwahl: angezeigtes Tempo und Angriffe je Sekunde auf Dauer (wer leer ist, schiesst immer die erste Ladung)
 const zeige={lauf:m=>m!=='srv'&&W.tempo?F():0,lade:()=>dauer(W.laden,0,1)};
 return{W,LADEN,F,an,schnell,k,mal,dauer,zeige,get regel(){return regel()},setze(n,v){if(n in W)W[n]=clamp(v|0,0,n==='laden'?3:1)}}})();
