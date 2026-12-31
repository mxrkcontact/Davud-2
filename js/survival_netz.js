// Fallen Thrones - SURVIVAL online (Chat GERUEST). Der Host rechnet alles, im Schnappschuss des 3 gegen 3 ('as', sendArenaSnap in arena.js) kommen dazu:
// sv = Wv.srv (welle, phase, pt, geld, uebrig, gesamt, rekord, kills, bereit je Platz) und ma = je Eintrag in al die Felder eines Monsters (art, el, boss, t, stun, frz, r, id,
// fuers Bild von MONSTER: aim, rush, ma (Zustand anlauf/sturm/wut/a1/a2/a3), wut). x, y, f, act, at, kind, hp, maxhp, flash schickt al im 3 gegen 3 schon.
// Ereignisse laufen ueber SURV.ev (k:'srv', wie ev). Die Lobby traegt srv:1 mit. Gaeste ohne fertige 3D-Karte sehen eine Wartetafel statt des 2D-Bilds.
// =====================================================================================
const SNETZ=(()=>{
 const PH=['pause','kampf','boss','aus'];
 // ---------------------------------------------------------- MONSTERFELDER KURZ (Chat SCHLIFF): je Monster [c, id, aim, r]. c = Art-Nummer | Typ<<5 | Schalter<<7 | Haltung<<13 | geschickt<<16 (GEGENEINANDER) | Art-Nummer ab 32: ihr sechstes Bit<<17. Art-Nummern bis 31 gehen wie immer, Platz ist fuer 64
 // Haltung (ma) hat nur drei Stellen: die acht in MA. Jede andere Haltung und jede Art ab Nummer 64 geht in der langen Form (Liste mit Namen)
 // Schalter sind: el, boss, stun, frz, wut, rush. aim als ganze Zahl (x40), r nur, wenn es vom Grundwert der Art abweicht. Unbekannte Art oder Typ: lange Form wie bisher (Liste mit Namen)
 // Mit 20 Monstern rund 25 statt 45 Zeichen je Monster, dazu faellt kind in al weg (der Gast rechnet es aus der Art)
 const TY=['mon','mons','monb','mboss'],MA=['','anlauf','sturm','wut','a1','a2','a3','a4'];let ARTEN=null;
 const arten=()=>ARTEN||(ARTEN=[...new Set([...(typeof MON!=='undefined'&&MON.W?Object.keys(MON.W):[]),...Object.keys(SURV.T)])]);
 const kind=art=>{const K=SURV.W(art);return K&&K.fig||art};
 function pack(a){const ai=arten().indexOf(a.art),ti=TY.indexOf(a.t),mi=MA.indexOf(a.ma||'');
  if(ai<0||ai>63||ti<0||mi<0)return[a.art,a.el|0,a.boss?1:0,a.t,a.stun>0?1:0,a.frz>0?1:0,a.r,a.id,typeof a.aim==='number'?Math.round(a.aim*100)/100:null,a.rush||0,a.ma||0,a.wut?1:0,a.ge?1:0];
  const b=(a.el?1:0)|(a.boss?2:0)|(a.stun>0?4:0)|(a.frz>0?8:0)|(a.wut?16:0)|(a.rush?32:0),e=[ai&31|ti<<5|b<<7|mi<<13|(a.ge?1<<16:0)|(ai>>5)<<17,a.id],r0=(SURV.W(a.art)||{}).r;
  if(typeof a.aim==='number'&&isFinite(a.aim))e.push(Math.round(a.aim*40));if(a.r!==r0){if(e.length<3)e.push(null);e.push(a.r)}return e}
 function unpack(m){if(typeof m[0]==='string')return{art:m[0],el:m[1],boss:!!m[2],t:m[3],stun:m[4],frz:m[5],r:m[6],id:m[7],aim:m[8],rush:m[9],ma:m[10]||null,wut:!!m[11],ge:m[12]?1:0};
  const c=m[0],art=arten()[c&31|(c>>17&1)<<5],b=c>>7&63;return{art,t:TY[c>>5&3],el:b&1,boss:!!(b&2),stun:b&4?1:0,frz:b&8?1:0,wut:!!(b&16),rush:b&32?1:0,ma:MA[c>>13&7]||null,ge:c>>16&1,id:m[1],aim:m[2]==null?null:m[2]/40,r:m[3]??(SURV.W(art)||{}).r}}
 // Auch die al-Zeile eines Monsters wird kurz: [x, y, f, act, at, hp, maxhp, flash, o, tx, ty, kind, ct], x/y ganzzahlig, hinten faellt weg, was dem Grundwert entspricht
 // (maxhp = hp, flash 0, o -1, tx/ty/ct 0, kind = aus der Art). Volle al-Zeilen haben 13 Felder, kurze weniger: daran erkennt der Gast sie
 const kurz=(e,a)=>{const k=kind(a.art)===e[5]?0:e[5],z=[Math.round(e[0]),Math.round(e[1]),e[2],e[3],e[4],e[10],e[11],e[12],e[6],e[7],e[8],k,e[9]],D=[e[10],0,-1,0,0,0,0];
  let n=z.length;while(n>6&&z[n-1]===D[n-7])n--;return z.slice(0,n)};
 const lang=z=>[z[0],z[1],z[2],z[3],z[4],z[11]||0,z.length>8?z[8]:-1,z[9]|0,z[10]|0,z[12]|0,z[5],z.length>6?z[6]:z[5],z[7]|0];
 {const a0=sendAll;sendAll=function(o){if(o){
    if(o.t==='lobby'&&sel)o.srv=sel.srv?1:0;
    if(o.t==='as'&&Wv&&Wv.srv){const V=Wv,S=V.srv;o.sv=[S.welle,PH.indexOf(S.phase),S.pt|0,V.P.map((p,i)=>S.geld[i]|0),S.uebrig|0,S.tot|0,S.rekord|0,S.kills|0,V.P.map(p=>p&&p.rd?1:0),S.df,S.w];
     o.ma=V.al.map(a=>a.mon?pack(a):0);if(o.al)o.al=o.al.map((e,i)=>{const a=V.al[i];return a&&a.mon&&Array.isArray(e)&&e.length===13?kurz(e,a):e})}}
   return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){if(d&&d.ma&&d.al)d.al=d.al.map((e,i)=>d.ma[i]&&Array.isArray(e)&&e.length<13?lang(e):e);g0(d);const V=Wv;if(!V||!V.arena||!d.sv)return;const q=d.sv,S=V.srv||(V.srv={geld:[],warte:[],erg:null});
   Object.assign(S,{welle:q[0],phase:PH[q[1]]||'pause',pt:q[2],geld:q[3],uebrig:q[4],tot:q[5],rekord:Math.max(S.rekord|0,q[6]),kills:q[7],df:q[9],w:q[10],warte:[]});
   q[8].forEach((r,i)=>{if(V.P[i])V.P[i].rd=r});
   if(d.ma)d.ma.forEach((m,i)=>{const a=V.al[i];if(!m||!a)return;Object.assign(a,unpack(m),{mon:true,knecht:true,team:-1});if(!a.kind)a.kind=kind(a.art)})}}
 {const o0=onGuestData;onGuestData=function(d){o0(d);if(d&&d.t==='lobby'&&sel)sel.srv=!!d.srv}}
 // ---------------------------------------------------------- WARTETAFEL: Survival gibt es nur in 3D. Solange die Karte baut, steht diese Tafel ueber dem Bild
 // Der Aufbau schaltet beim Gast sonst nach 5 Sekunden nur noch um, wenn der eigene Held besiegt ist; hier wird gleich umgeschaltet
 {const d0=drawArena;drawArena=function(){const V=Wv;if(!V||!V.srv||typeof A3D==='undefined'||A3D.on)return d0();
   if(A3D.state()===-1){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#06121c';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore();   // kein 2D-Bild: 3D ging nicht
    const g=NET.role!=='guest';ST.tafel(W/2-110,H/2-30,220,60,{c:'#88503f'});ST.gross('NUR IN 3D',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile(g?'3D GEHT HIER NICHT - TIPPEN: MENUE':'3D GEHT HIER NICHT',W/2,H/2+6,200,'#ffc0a0');return}
   const me=V.P[mySlot()],dn=me&&me.down;if(me)me.down=true;let r;try{r=d0()}finally{if(me)me.down=dn}
   if(!A3D.on&&V.phase!=='intro'){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#06121c';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore();
    // Kartenfoto (karten/srv_atlantis.webp) wie im Ladebild, langsam vorbeiziehend, oben und unten abgedunkelt (Chat SCHLIFF)
    if(typeof KFOTO!=='undefined'&&KFOTO.mal(V.map3d,-OX,0,CW,H,1.12,.5+.5*Math.sin(tick*.004)))for(const[y,h,a,b]of[[0,90,.8,0],[H/2-50,100,.55,.55],[H-110,110,0,.9]]){const q=ctx.createLinearGradient(0,y,0,y+h);q.addColorStop(0,`rgba(2,8,16,${a})`);q.addColorStop(1,`rgba(2,8,16,${b})`);ctx.fillStyle=q;ctx.fillRect(-OX,y,CW,h)}
    ST.gross((K3D.MAPS[V.map3d]||{}).n||'SURVIVAL',W/2,26,16);
    ST.tafel(W/2-110,H/2-30,220,60,{c:'#3f7088'});ST.gross('KARTE WIRD GEBAUT',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile(A3D.haengt()?'DAS DAUERT LAENGER ALS SONST':'WELLE '+Math.max(1,V.srv.welle)+' - GLEICH GEHT ES LOS'+'.'.repeat((tick/20|0)%4),W/2,H/2+6,200,'#9fe8ff');if(A3D.wartet()){drawExit();A3D.menue()}}
   return r}}
 return{PH,pack,unpack}})();
