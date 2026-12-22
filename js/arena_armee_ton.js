// Fallen Thrones - Spielart WILDE ARMEE: Klaenge. Nur vorhandene Aufnahmen (klaenge.m4a) in anderer Tonhoehe, keine neuen Dateien
// Jedes Geraet hoert selbst zu und vergleicht den Stand mit dem Bild davor. So klingt es fuer das eigene Team anders als fuer den Gegner, beim Host und bei Gaesten gleich
// =====================================================================================
{const AT={am_hol:['summon',.6,1.2,120],am_weg:['stagger',.6,.8,200],am_brocken:['koenigruft',.8,.85,600],am_sturm:['koenigruft',.6,1.2,250],am_halt:['block',.6,.8,150],am_alarm:['raumwarn',.8,1,3000],am_stein:['totwucht',.45,.8,220],am_fall:['totwucht',.35,1.15,140]};   // [Aufnahme, Lautstaerke, Tonhoehe, Mindestabstand ms]
 for(const k in AT){const[n,v,p,l]=AT[k];SFXE[k]=()=>{if(typeof AUFNAHME!=='undefined')AUFNAHME.spiel(n,v,p)};SFXL[k]=l;SFXW[k]=.05}
 let V0=null,hp=[0,0],al=[-999,-999];const T=new Map();
 const hoer=V=>{const me=V.P[mySlot()],t=me?me.team:0,neu=V!==V0;if(neu){V0=V;T.clear();al=[-999,-999]}
  const da=new Set();for(const m of V.al){if(!m.arm||m.id==null)continue;da.add(m.id);const q=T.get(m.id),e={x:m.x,y:m.y},tot=m.act==='die';
   if(q){if(q.t<0&&m.team>=0)sfx(m.kl>3?'am_brocken':m.team===t?'am_hol':'am_weg',e);if(tot&&!q.d)sfx('am_fall',e);q.t=m.team;q.d=tot}else T.set(m.id,{t:m.team,d:tot})}
  for(const id of T.keys())if(!da.has(id))T.delete(id);
  V.ar.th.forEach((s,i)=>{if(!neu&&s.hp<hp[i]-.5){sfx('am_stein',{x:s.x,y:s.y});if(i===t&&tick-al[i]>300)sfx('am_alarm');al[i]=tick}hp[i]=s.hp})};
 const s0=stepArena;stepArena=function(){const r=s0();const V=Wv;if(V&&V.ar&&V.phase==='fight')hoer(V);return r}}
