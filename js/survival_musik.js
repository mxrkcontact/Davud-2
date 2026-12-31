// Fallen Thrones - SURVIVAL: WELCHES STUECK WANN. Jede Welt hat zwei eigene Kampfstuecke im Wechsel und ein Bossstueck (ton/srv_*.m4a, alles selbst komponiert und errechnet). Abgespielt wird in klang_echt.js
// =====================================================================================
// Kampf: das Stueck laeuft durch. Pause: dasselbe Stueck gedaempft (Tiefpass), der Wechsel zum anderen Stueck faellt in die Pause, nie in den Kampf. Beginnt die Welle, zieht die Musik wieder auf.
// Mini-Boss: etwas schneller und lauter. Boss: eigenes Stueck ab seinem Auftritt, danach weich zurueck zum Kampfstueck. Startbild und Heldenwahl: das Stueck der gewaehlten Welt, leise.
// Speicher: hoechstens zwei Stuecke ausgepackt (Regel in klang_echt.js). vor() holt das naechste rechtzeitig: waehrend des Kampfs das andere Stueck, vor einer Bosswelle das Bossstueck.
// Rechnet jedes Geraet fuer sich aus dem, was es sieht (Phase, Welle, Monster), darum braucht es online nichts Eigenes.
const SMUS=(()=>{
 // Platz = Nummer der Welt: 0 Atlantis, 1 Magma, 3 Totenwald. Platz 2 (Eiskrone) ist leer, dort bleibt die alte Musik
 const PAAR=[['srv_atlantis_a','srv_atlantis_b'],['srv_magma_a','srv_magma_b'],,['srv_totenwald_a','srv_totenwald_b']],BOSS=['srv_boss_atlantis','srv_boss_magma',,'srv_boss_totenwald'];
 // PAUSE: Eckfrequenz und Lautstaerke, MENUE ebenso, DRUCK beim Mini-Boss. JEDE = so viele Wellen, dann wechselt das Stueck
 const W0={pause:[720,.8],menue:[2600,.5],kampf:[20000,1],mini:[20000,1.14],tempoMini:1.03,tempoWut:1.05,JEDE:1};
 let nr=0,V0=null,w0=-1,lage='menue',mini=false,wut=false,F=null,G=null,DUX=null,bm=null;
 const runde=()=>scene==='arena'&&typeof Wv!=='undefined'&&Wv&&Wv.srv?Wv:null;
 const wahl=()=>scene==='menu'?menuModus()==='srv'&&srv3():scene==='select'?!!sel&&!!sel.srv:false;
 // Boss und Mini-Boss aus der Liste der Monster, ohne neue Listen
 function schau(){bm=null;mini=false;const L=SURV.alle();for(let i=0;i<L.length;i++){const m=L[i];if(m.act==='die')continue;if(m.boss)bm=m;else if(m.mini)mini=true}wut=!!bm&&(!!bm.wut||bm.hp<=bm.maxhp*.5)}
 // Welches Stueck soll laufen? null = nicht zustaendig (alle anderen Modi behalten ihre Musik)
 function wunsch(jetzt){const V=runde();
  if(!V){V0=null;if(!wahl())return null;const w=scene==='select'?sel.world:ZULETZT.da().sw;lage='menue';mini=wut=false;return PAAR[w]?PAAR[w][nr]:null}
  const S=V.srv,w=S.w|0;if(!PAAR[w])return null;if(V!==V0){V0=V;w0=S.welle}
  if(V.phase==='over')return jetzt&&jetzt.startsWith('srv_')?jetzt:PAAR[w][nr];
  if(S.phase==='pause'){if(lage!=='pause'&&S.welle>w0&&S.welle%W0.JEDE===0){nr^=1;w0=S.welle}lage='pause';mini=wut=false;return PAAR[w][nr]}
  schau();lage=mini?'mini':'kampf';return bm?BOSS[w]:PAAR[w][nr]}
 // Eigener Regler nur fuer diese Stuecke: Tiefpass und Lautstaerke. DU = der Regler aus klang_echt.js
 function ziel(DU){if(!F||DUX!==DU){DUX=DU;F=AC.createBiquadFilter();F.type='lowpass';F.Q.value=.4;G=AC.createGain();const[f,g]=W0[lage];F.frequency.value=f;G.gain.value=g;F.connect(G).connect(DU);gew=lage}return F}
 let gew='';
 function takt(n,vor){if(!n||!n.startsWith('srv_')||!F)return;
  if(gew!==lage){const t=AC.currentTime,auf=W0[lage][0]>W0[gew||'kampf'][0],k=auf?.22:.5;gew=lage;for(const[p,v]of[[F.frequency,W0[lage][0]],[G.gain,W0[lage][1]]]){p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.setTargetAtTime(v,t,k)}}
  // Im Voraus holen: im Kampf das naechste Stueck, vor der Bosswelle das Bossstueck
  const V=runde();if(!V||V.phase==='over')return;const S=V.srv,w=S.w|0;if(!PAAR[w])return;
  const pause=S.phase==='pause',boss=pause&&(S.welle+1)%5===0||S.phase==='boss'&&!bm;if(boss)vor(BOSS[w]);else if(!pause)vor(PAAR[w][nr^1])}
 return{wunsch,ziel,takt,tempo:()=>wut?W0.tempoWut:mini?W0.tempoMini:1,PAAR,BOSS,W0,info:()=>({nr,lage,mini,wut})}})();
