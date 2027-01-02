// Fallen Thrones - DIE SECHS NEUEN HELDEN IM SURVIVAL SPERREN, solange HELDEN6.srv aus ist (Schalter in helden6.js). Im 3 GEGEN 3 und SHOWDOWN sind sie dann schon waehlbar.
// =====================================================================================
// Im SURVIVAL (auch GEGENEINANDER und ARENA-KAMPF) stehen sie abgedunkelt mit BALD in der Heldenreihe, ein Tipp sagt BALD IM SURVIVAL. Mitstreiter, Computer, Startbild und ENTWICKLUNGEN nehmen sie nicht.
// Gegnerhelden kommen aus einer festen Liste (WER in survival_helden.js), dort gibt es sie nie. Diese Datei haengt sich an HWAHL (helden_aus.js) und setCur (lobby.js)
// =====================================================================================
// NUR IN 3D: in WELLEN, DUELL und im flachen 3 GEGEN 3 gibt es sie nicht (NEU5.frei in arena_neu5.js). Computer ziehen sie dort nicht, und wer mit einem Neuen dorthin wechselt, liest warum
if(typeof HELDEN6!=='undefined'&&HELDEN6.an){
 const a0=HWAHL.alle,flach=()=>scene==='select'&&!!sel&&!NEU5.frei();HWAHL.alle=()=>flach()?a0().filter(i=>!HELDEN6.ist(i)):a0();
 const d0=drawSelect;drawSelect=function(){if(flach()&&NET.role!=='guest'){const c=sel.c[mySlot()];if(HELDEN6.ist(c))say(CHARS[c].name+' KAEMPFT NUR IN 3D')}return d0()}}
if(typeof HELDEN6!=='undefined'&&HELDEN6.an&&!HELDEN6.srv){
 let drin=false;   // menuModus fragt ZULETZT und das wieder HWAHL.da: beim zweiten Mal gilt nichts als gesperrt
 const dort=()=>{if(scene==='arena')return!!(Wv&&Wv.srv);if(scene==='menu'){if(drin)return false;drin=true;try{return menuModus()==='srv'}finally{drin=false}}return!!sel&&sel.gm==='arena'&&!!sel.srv};
 const zu=ci=>HELDEN6.ist(ci)&&dort(),{da:d0,alle:a0,weiter:w0,zufall:z0}=HWAHL,offen=()=>HWAHL.liste().filter(i=>!zu(i)),sag=()=>{sfx('block');say('BALD IM SURVIVAL')};
 HWAHL.da=ci=>d0(ci)&&!zu(ci);HWAHL.alle=()=>a0().filter(i=>!zu(i));HWAHL.weiter=(ci,d,L=offen())=>w0(ci,d,L);HWAHL.zufall=(L=offen())=>z0(L);HWAHL.zu=zu;
 const s0=setCur;setCur=function(side,i){if(zu(i))return sag();return s0(side,i)};
 const m0=drawSelect;drawSelect=function(){
  if(sel&&dort()){let n=0;if(NET.role!=='guest')for(const s of PLAETZE)if(zu(sel.c[s])){sel.c[s]=0;sel.pv[s]=mkPrev(0);sel.lock[s]=false;n++}if(zu(sel.desc))sel.desc=sel.c[mySlot()]||0;if(n&&NET.role==='host')broadcastLobby()}
  m0();if(scene!=='select'||!sel||sel.wsel||WARTE.an()||!dort()||!FAECHER.da())return;
  for(const i of HWAHL.liste())if(zu(i)){const k=KS(i),x=PX(i),y=PY(i);ctx.fillStyle='rgba(3,9,17,.66)';ST.rund(x,y,37*k,42*k,4*k);ctx.fill();ANZ.zeile('BALD',x+18.5*k,y+17*k,34*k,'#ffe48a','center')}}}
