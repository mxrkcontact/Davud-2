// Fallen Thrones - SKINS IN DER HELDENWAHL: kleiner Knopf auf der Buehne (unter THRONLING), dahinter die Auswahl (gezeichnet in skins_look.js). Dazu der Weg der Skins durchs Netz und in die Runde
// =====================================================================================
// Nur in der 3D-Heldenwahl (3 GEGEN 3, SHOWDOWN, SURVIVAL), Wellen und Duell sind 2D. Haengt sich an KWAHL (kumpan_wahl.js), das lobby.js an den richtigen Stellen ruft.
// Netz: der Gast schickt mit 'pick' seine Nummer (sk), der Host prueft sie und verteilt sie mit 'lobby' (sk je Platz) und in der cfg der Runde (cfg.sk). Fehlt etwas, gilt das normale Aussehen.
// =====================================================================================
const SKWAHL=(()=>{
 const FARB=['#7fdc8a','#5ab4ff','#c98aff','#ffc83a'],GRAU='#a8c4d0',farb=r=>r<0?GRAU:FARB[r];
 let auf=false;
 const an=()=>!!sel&&sel.gm==='arena'&&!stageMode()&&dreiD()&&SKINS.da(sel.desc),offen=()=>auf&&an();
 const kn=()=>[-OX+Math.max(6,RANDX+2),201,50,42];   // unten links, Platz wie THRONLING (kumpan_wahl.js)
 function kopf(ci,n,x,y,w,h){const F=B3D.foto(ci,'kopf',n);if(!F)return false;const k=Math.min(w/F.width,h/F.height);ctx.drawImage(F,x+w/2-F.width*k/2,y+h-F.height*k,F.width*k,F.height*k);return true}
 function knopf(ci){if(!an())return;const[x,y,w,h]=kn(),n=SKINS.mein(ci),c=farb(SKINS.rar(ci,n));ctx.save();ctx.fillStyle=ST.F.tinte;ST.rund(x-1,y-1,w+2,h+3,6);ctx.fill();
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,auf?'#3a2a10':'#17364a');g.addColorStop(1,auf?'#1c1408':'#0b1c28');ctx.fillStyle=g;ST.rund(x,y,w,h,5);ctx.fill();
  ctx.save();ST.rund(x,y,w,h,5);ctx.clip();ctx.globalAlpha*=.34;ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.globalAlpha/=.34;kopf(ci,n,x+3,y+2,w-6,h-13);ctx.restore();
  ctx.fillStyle='rgba(4,10,16,.8)';ctx.fillRect(x+1,y+h-11,w-2,10);ANZ.zeile(auf?'FERTIG':'SKINS',x+w/2,y+h-10,w-4,auf?'#ffffff':ST.F.gold,'center');ST.rahmen(x,y,w,h,5);ctx.restore()}
 // wahr = die Skins sind offen (oder gerade zugegangen), die Tafel des Helden bekommt keine Eingaben
 function step(side){if(!an()){auf=false;return false}
  if(clickR(...kn())){auf=!auf;sel.kp=null;sel.tab=-1;sel.tt=0;sfx('select');return true}
  if(!auf)return false;SKLOOK.step(sel.desc,side);return true}
 // Einhaengen: THRONLING und SKINS sind nie zugleich offen
 {const{step:s0,offen:o0,lauf:l0,knopf:k0}=KWAHL;
  KWAHL.step=side=>{if(auf&&KWAHL.an()&&s0(side)){auf=false;return true}return step(side)||s0(side)};
  KWAHL.offen=()=>offen()||o0();KWAHL.lauf=ci=>offen()?null:l0(ci);KWAHL.knopf=ci=>{k0(ci);knopf(ci)}}

 // ---------------------------------------------------------- WER TRAEGT WAS IN DER LOBBY: s = Platz. Freie Plaetze (Bots) sehen normal aus
 const lob=s=>!sel||!sel.present[s]?null:s===mySlot()?SKINS.mein(sel.c[s]):SKINS.gut(sel.c[s],(sel.sk||[])[s]),alle=()=>PLAETZE.map(lob);
 {const h0=sendHost;sendHost=function(o){if(o&&o.t==='pick')o.sk=SKINS.mein(o.c);return h0(o)};
  const a0=sendAll;sendAll=function(o){if(o&&o.t==='lobby')o.sk=alle();return a0(o)};
  const d0=onHostData;onHostData=function(slot,d){if(d&&d.t==='pick'&&sel){(sel.sk=sel.sk||[])[slot]=Number.isInteger(d.sk)?d.sk:null}return d0(slot,d)};
  const g0=onGuestData;onGuestData=function(d){const r=g0(d);if(d&&d.t==='lobby'&&sel)sel.sk=Array.isArray(d.sk)?d.sk:[];return r};
  const t0=tauschePlatz;tauschePlatz=function(a,b){const S=sel&&(sel.sk=sel.sk||[]);t0(a,b);if(S)[S[a],S[b]]=[S[b],S[a]]};
  const n0=neuerGast;neuerGast=function(s){if(sel&&sel.sk)sel.sk[s]=null;return n0(s)};
  const b0=openLobby;openLobby=function(c,k){auf=false;b0(c,k)};
  const c0=arCfg;arCfg=function(){const c=c0();c.sk=alle();return c}}

 // ---------------------------------------------------------- IN DER RUNDE: p.skin je Kaempfer. Ohne cfg.sk (SURVIVAL direkt vom Startbild) traegt der eigene Held die eigene Wahl
 let C=null,MERK=[];   // MERK: beim Gast die Skins vom Start der Runde je Platz
 {const m0=mkWP;mkWP=function(s,ci){const p=m0(s,ci);if(C)p.skin=C.hum&&C.hum[s]?SKINS.gut(ci,C.sk?C.sk[s]:NET.role==='none'&&s===0?SKINS.mein(ci):null):SKINS.std(ci);return p};
  const s0=startArena;startArena=function(cfg){C=cfg;try{return s0(cfg)}finally{C=null;MERK=Wv&&Wv.P?Wv.P.map(p=>p&&p.skin!==undefined?[p.ci,p.skin]:null):[]}}}
 // GAST: jedes Bild vom Host baut die Kaempfer neu (applyArenaSnap in arena.js), der Skin reist dabei nicht mit. Darum hier wieder dran, ohne mehr Daten im Netz. Gegnerhelden (feind) bekommen ihre Ruestung in survival_helden.js
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(!Wv||!Wv.P||!Wv.arena)return;Wv.P.forEach((p,i)=>{if(!p||p.feind||p.skin!==undefined)return;const m=MERK[i];p.skin=m&&m[0]===p.ci?m[1]:SKINS.std(p.ci)})}}

 // ---------------------------------------------------------- BUEHNE: Figuren der Lobby (p + Platz) und der Schlussbilder (s + Platz) tragen den Skin ihres Spielers, alle anderen die eigene Wahl
 {const z0=B3D.zeige;B3D.zeige=function(o){for(const h of o&&o.helden||[])if(h.sk===undefined&&h.id){const m=/^([ps])(\d)$/.exec(h.id);if(m){const s=+m[2],p=m[1]==='s'&&Wv&&Wv.P&&Wv.P[s];h.sk=m[1]==='p'?lob(s)??SKINS.std(h.ci):p?p.skin:undefined}}return z0(o)}}
 // Koepfe waehrend und nach einer Runde (Auszeichnungen): der Skin des Spielers mit diesem Helden, nicht die eigene Wahl. Tragen zwei denselben Helden, geht der eigene vor
 {const f0=B3D.foto;B3D.foto=function(ci,art,sk){if(sk===undefined&&scene==='arena'&&Wv&&Wv.P){const m=Wv.P[mySlot()],p=m&&m.ci===ci?m:Wv.P.find(q=>q&&q.ci===ci);if(p)sk=p.skin}return f0(ci,art,sk)}}
 return{an,offen,kn,lob,alle,auf:v=>{auf=!!v}}})();
