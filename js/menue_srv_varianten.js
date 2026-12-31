// Fallen Thrones - Hintergrund des SURVIVAL-Felds im Hauptmenue: LAGER (H2, vom Nutzer am 31.12.2026 gewaehlt). ?hg=1 zeigt zum Vergleich wieder den Kreis der Filme.
// Der eigene Held und sein Team stehen nachts an der Feuerschale, niemand kaempft, die Kamera steht vor dem Feuer und zieht langsam von links nach rechts. Dieselbe Halle wie im Film, aber keine Monster, keine Bauten, keine Treffer.
// Beim allerersten Start und auf der Seite MITTENDRIN laufen weiter die Filme. Muss nach allen menue_srv_* laden.
(()=>{
 let film=false;try{film=new URLSearchParams(location.search).get('hg')==='1'}catch(e){}
 if(typeof MENUE_SRV!=='undefined'&&MENUE_SRV.K){const{held,alle,monster,LEER}=MENUE_SRV.K;
  for(const[w,s,X,Z]of[[0,1,125,-150],[1,-1,-125,-150],[3,1,...(MENUE_SRV.K.FEUER3||[125,-150])]]){const F=MENUE_SRV.filme(w);if(!F)continue;const m=k=>[k[0],X+k[1]*s,k[2],Z+k[3],X+k[4]*s,k[5],Z+k[6],k[7],k[8]*s];
   F.push({n:'lager',sitz:[[-32,-8],[30,-20],[-64,-36],[84,-22]].map(([a,b])=>[X+a*s,Z+b]),dauer:1500,folge:0,ruhig:1,start(q,ci){q.tempo=.8;const P=[[-32,-8],[30,-20],[-64,-36],[84,-22]];[ci,...alle(ci)].forEach((c,i)=>{const[a,b]=P[i],p=held(q,c,X+a*s,Z+b);p.schau=Math.atan2(56-b,(-8-a)*s);p.bl=p.aim=p.schau});q.ki=()=>LEER();q.gitter=()=>0;
     // Monster streifen durch die Halle, weit genug vom Feuer weg. Punkte in der Halle, s spiegelt sie zur Seite des Lagers
     const A=MENUE_SRV.arten(w),v=i=>i===0||i===3||i===7?X*s-125:0;   // v: steht das Lager naeher an der Mitte (TOTENWALD), ruecken die nahen Wege mit
     if(A.length)[[0,[[-90,-130],[-10,-80]]],[1,[[-120,30],[-40,70]]],[0,[[30,122],[140,116]]],[2,[[-70,-190],[-10,-150]]],[1,[[262,20],[246,-90]]],[0,[[205,70],[225,-20]]],[3,[[-190,-60],[-130,-20]]],[0,[[60,40],[-20,10]]]].forEach(([k,W],i)=>{const m=monster(q,A[k%A.length],(W[0][0]+v(i))*s,W[0][1],{friede:1,act:'walk',weg:W.map(([x,z])=>[(x+v(i))*s,z]),wi:1,ruh:i%3*40});m.act='walk'})},
    // Hauptmenue: dieselbe Halle von weit weg und von oben
    weit:[[0,-96,150,392,-62,8,40,43,0],[750,-30,158,398,-54,8,40,43,0],[1500,-96,150,392,-62,8,40,43,0]].map(m),
    // Weit genug weg, dass man den Ort sieht (Wunsch des Nutzers am 31.12.2026): [Zeit, Kamera x y z, Blick x y z, Oeffnung, Neigung]
    kam:[[0,-84,62,226,-12,37,-30,38,.012],[380,-34,56,240,-11,36,-30,38,.004],[760,36,62,232,-11,37,-30,38,-.008],[1140,0,70,246,-12,36,-30,38,-.004],[1500,-84,62,226,-12,37,-30,38,.012]].map(m)})}
  if(!film)MENUE_SRV.fest='lager'}})();
