// Fallen Thrones - 3 gegen 3: Knoepfe NOCHMAL und LOBBY im Ergebnis (11). NOCHMAL startet sofort dieselbe Runde: gleiche Helden, Teams, Karte und Spielart
// Nur allein oder als Host, die Gaeste kommen von selbst mit (dieselbe Nachricht wie beim Start aus der Lobby). Wer gegangen ist, wird von einem Bot gespielt
// =====================================================================================
const NOCHMAL=(()=>{
 const KN=()=>[W/2+118,246,104,20],KL=()=>[W/2-222,246,104,20];let letzte=null;
 const s0=startArena;startArena=function(cfg){if(!(cfg&&cfg.srv&&cfg.srv.ka))letzte=cfg;s0(cfg)};   // ka: Arena-Kampf mitten im SURVIVAL GEGENEINANDER, NOCHMAL meint die ganze Runde
 const da=()=>{const V=Wv;return!!(V&&V.arena&&scene==='arena'&&V.phase==='over'&&V.pt>=0&&NET.role!=='guest'&&letzte)};
 // rn: die wievielte Wiederholung, reist in den Startdaten mit. BURG GEGEN BURG wechselt danach, wer zuerst stuermt
 function los(){const c=Object.assign({},letzte,{hum:Wv.P.map(p=>p&&!p.bot&&!p.gone?1:0),rn:(letzte.rn|0)+1});if(NET.role==='host')sendAll({t:'start',gm:'arena',cfg:c});startArena(c)}
 // Erst ab Bild 25, damit ein letzter Druck aus dem Kampf nichts ausloest. ENTER gilt erst in der Tabelle, davor blaettert er weiter
 const a0=stepArena;stepArena=function(){if(da()&&Wv.pt>25){const n=clickR(...KN())||pressed.has('KeyN')||!EHRUNG.offen(Wv)&&anyP(['Enter']);if(n||clickR(...KL())){mouse.click=false;sfx('select');n?los():arEnd();return}}a0()};
 const o0=arOver;arOver=function(){o0();if(!da())return;const k=ease(clamp((Wv.pt-12)/12,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha=k;ST.knopf(...KN(),'NOCHMAL',{art:'gold',g:8});ST.knopf(...KL(),NET.role==='host'?'LOBBY':'MENUE',{g:8});ctx.restore()};
 // Im Ergebnis ruhen Laufstick und Kampf-Knoepfe am Handy (auch beim Gast), sonst schlucken sie die Tipps auf MENUE und NOCHMAL
 {const u0=overlayUp;overlayUp=function(){const V=Wv;return!!(scene==='arena'&&V&&V.arena&&V.phase==='over'&&V.pt>=0)||u0()}}
 return{da,los,KN,KL}})();
