// Fallen Thrones - Hintergrund des SURVIVAL-Felds im Hauptmenue: LAGER (H2, vom Nutzer am 31.12.2026 gewaehlt). ?hg=1 zeigt zum Vergleich wieder den Kreis der Filme.
// Der eigene Held und sein Team stehen nachts an der Feuerschale, niemand kaempft, die Kamera steht vor dem Feuer und zieht langsam von links nach rechts. Dieselbe Halle wie im Film, aber keine Monster, keine Bauten, keine Treffer.
// Beim allerersten Start und auf der Seite MITTENDRIN laufen weiter die Filme. Muss nach allen menue_srv_* laden.
(()=>{
 let film=false;try{film=new URLSearchParams(location.search).get('hg')==='1'}catch(e){}
 if(typeof MENUE_SRV!=='undefined'&&MENUE_SRV.K){const{held,team,LEER}=MENUE_SRV.K;
  for(const[w,s,X,Z]of[[0,1,125,-150],[1,-1,-125,-150],[3,1,...(MENUE_SRV.K.FEUER3||[125,-150])]]){const F=MENUE_SRV.filme(w);if(!F)continue;const m=k=>[k[0],X+k[1]*s,k[2],Z+k[3],X+k[4]*s,k[5],Z+k[6],k[7],k[8]*s];
   F.push({n:'lager',dauer:1500,folge:0,ruhig:1,start(q,ci){q.tempo=.8;const P=[[-32,-8],[30,-20],[-64,-36]];[ci,...team(ci)].forEach((c,i)=>{const[a,b]=P[i],p=held(q,c,X+a*s,Z+b);p.schau=Math.atan2(56-b,(-8-a)*s);p.bl=p.aim=p.schau});q.ki=()=>LEER();q.gitter=()=>0},
    // Weit genug weg, dass man den Ort sieht (Wunsch des Nutzers am 31.12.2026): [Zeit, Kamera x y z, Blick x y z, Oeffnung, Neigung]
    kam:[[0,-84,62,226,-12,37,-30,38,.012],[380,-34,56,240,-11,36,-30,38,.004],[760,36,62,232,-11,37,-30,38,-.008],[1140,0,70,246,-12,36,-30,38,-.004],[1500,-84,62,226,-12,37,-30,38,.012]].map(m)})}
  if(!film)MENUE_SRV.fest='lager'}})();
