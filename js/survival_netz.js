// Fallen Thrones - SURVIVAL online (Chat GERUEST). Der Host rechnet alles, im Schnappschuss des 3 gegen 3 ('as', sendArenaSnap in arena.js) kommen dazu:
// sv = Wv.srv (welle, phase, pt, geld, uebrig, gesamt, rekord, kills, bereit je Platz) und ma = je Eintrag in al die Felder eines Monsters (art, el, boss, t, stun, frz, r, id,
// fuers Bild von MONSTER: aim, rush, ma (Zustand anlauf/sturm/wut/a1/a2/a3), wut). x, y, f, act, at, kind, hp, maxhp, flash schickt al im 3 gegen 3 schon.
// Ereignisse laufen ueber SURV.ev (k:'srv', wie ev). Die Lobby traegt srv:1 mit. Gaeste ohne fertige 3D-Karte sehen eine Wartetafel statt des 2D-Bilds.
// =====================================================================================
const SNETZ=(()=>{
 const PH=['pause','kampf','boss','aus'];
 const r1_=v=>Math.round(v*10)/10;
 {const a0=sendAll;sendAll=function(o){if(o){
    if(o.t==='lobby'&&sel)o.srv=sel.srv?1:0;
    if(o.t==='as'&&Wv&&Wv.srv){const V=Wv,S=V.srv;o.sv=[S.welle,PH.indexOf(S.phase),S.pt|0,V.P.map((p,i)=>S.geld[i]|0),S.uebrig|0,S.tot|0,S.rekord|0,S.kills|0,V.P.map(p=>p&&p.rd?1:0),S.df,S.w];
     o.ma=V.al.map(a=>a.mon?[a.art,a.el|0,a.boss?1:0,a.t,a.stun>0?1:0,a.frz>0?1:0,a.r,a.id,typeof a.aim==='number'?r1_(a.aim*10)/10:null,a.rush||0,a.ma||0,a.wut?1:0]:0)}}
   return a0(o)}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);const V=Wv;if(!V||!V.arena||!d.sv)return;const q=d.sv,S=V.srv||(V.srv={geld:[],warte:[],erg:null});
   Object.assign(S,{welle:q[0],phase:PH[q[1]]||'pause',pt:q[2],geld:q[3],uebrig:q[4],tot:q[5],rekord:Math.max(S.rekord|0,q[6]),kills:q[7],df:q[9],w:q[10],warte:[]});
   q[8].forEach((r,i)=>{if(V.P[i])V.P[i].rd=r});
   if(d.ma)d.ma.forEach((m,i)=>{const a=V.al[i];if(!m||!a)return;Object.assign(a,{art:m[0],el:m[1],boss:!!m[2],t:m[3],stun:m[4],frz:m[5],r:m[6],id:m[7],aim:m[8],rush:m[9],ma:m[10]||null,wut:!!m[11],mon:true,knecht:true,team:-1})})}}
 {const o0=onGuestData;onGuestData=function(d){o0(d);if(d&&d.t==='lobby'&&sel)sel.srv=!!d.srv}}
 // ---------------------------------------------------------- WARTETAFEL: Survival gibt es nur in 3D. Solange die Karte baut, steht diese Tafel ueber dem Bild
 // Der Aufbau schaltet beim Gast sonst nach 5 Sekunden nur noch um, wenn der eigene Held besiegt ist; hier wird gleich umgeschaltet
 {const d0=drawArena;drawArena=function(){const V=Wv;if(!V||!V.srv||typeof A3D==='undefined'||A3D.on)return d0();
   if(A3D.state()===-1){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#06121c';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore();   // kein 2D-Bild: 3D ging nicht
    const g=NET.role!=='guest';ST.tafel(W/2-110,H/2-30,220,60,{c:'#88503f'});ST.gross('NUR IN 3D',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile(g?'3D GEHT HIER NICHT - TIPPEN: MENUE':'3D GEHT HIER NICHT',W/2,H/2+6,200,'#ffc0a0');
    if(g&&(mouse.click||anyP(['Enter','Escape']))){mouse.click=false;arEnd()}return}
   const me=V.P[mySlot()],dn=me&&me.down;if(me)me.down=true;let r;try{r=d0()}finally{if(me)me.down=dn}
   if(!A3D.on&&V.phase!=='intro'){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#06121c';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore();
    // Kartenfoto (karten/srv_atlantis.webp) wie im Ladebild, langsam vorbeiziehend, oben und unten abgedunkelt (Chat SCHLIFF)
    if(typeof KFOTO!=='undefined'&&KFOTO.mal(V.map3d,-OX,0,CW,H,1.12,.5+.5*Math.sin(tick*.004)))for(const[y,h,a,b]of[[0,90,.8,0],[H/2-50,100,.55,.55],[H-110,110,0,.9]]){const q=ctx.createLinearGradient(0,y,0,y+h);q.addColorStop(0,`rgba(2,8,16,${a})`);q.addColorStop(1,`rgba(2,8,16,${b})`);ctx.fillStyle=q;ctx.fillRect(-OX,y,CW,h)}
    ST.gross((K3D.MAPS[V.map3d]||{}).n||'SURVIVAL',W/2,26,16);
    ST.tafel(W/2-110,H/2-30,220,60,{c:'#3f7088'});ST.gross('KARTE WIRD GEBAUT',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile('WELLE '+Math.max(1,V.srv.welle)+' - GLEICH GEHT ES LOS'+'.'.repeat((tick/20|0)%4),W/2,H/2+6,200,'#9fe8ff')}
   return r}}
 return{PH}})();
