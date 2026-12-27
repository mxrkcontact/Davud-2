// Fallen Thrones - Kombi-Buch: alle Kombinationen mit den eigenen Haelften, dazu einmal je Runde neue Karten
// Offen nur in der Pause. Es zaehlt zu overlayUp(), die Figur steht also still und Beruehrungen gehen an das Buch.
// Tasten: K Buch auf/zu, C neue Karten (nur bei der Kartenwahl). Auf dem Handy Knoepfe an denselben Stellen
const BUCH=(()=>{let auf=false,wahl=0,sperre=0;
 const ICH=()=>Wv&&!Wv.arena?Wv.P[mySlot()]:null,darf=()=>{const p=ICH();return scene==='waves'&&!!p&&!p.gone&&Wv.phase==='break'&&!REISE.zu(Wv)};
 const ov=()=>{if(auf&&!darf())auf=false;return auf};
 // Knoepfe unter den Karten, in der Pause links unter den eigenen Karten (dort nur mit Maus, auf dem Handy ein runder Knopf)
 const KB=[86,249,150,17],KN=[244,249,150,17],KM=[165,249,150,17],KP=[4,112,124,14],Z=Math.ceil(KOMBI.length/2),X=i=>12+(i/Z|0)*230,Y=i=>46+i%Z*49,BR=226,HO=45,ZU=[428,9,40,18];
 const frei=()=>darf()&&!ov()&&!evoOverlay()&&!upgOverlay()&&!HANDEL.ov()&&!BM.open&&Wv.pt>110;
 const oeffne=()=>{auf=true;BM.open=false;sfx('select')},zu=()=>{auf=false;sfx('tick')};
 // ------- neue Karten: je Held einmal in der ganzen Runde (Host entscheidet)
 function neu(p){const V=Wv;if(!V||V.arena||V.phase!=='break'||!p||p.gone||p.picked||!p.choices||p.nk)return false;p.nk=1;const alt=p.choices.map(c=>c.i);let best=null,bn=9;
  for(let q=0;q<14&&bn;q++){const L=genChoices(V.wave,V.gl),n=L.filter(c=>alt.includes(c.i)).length;if(n<bn){bn=n;best=L}}p.choices=kombiHilfe(p,best);ev({k:'sfx',s:'kauf'});return true}
 function tasteNeu(){const p=ICH();if(!p||p.nk||!p.choices){sfx('block');return}if(NET.role==='guest'){p.nk=1;sendHost({t:'nk'});sfx('select')}else neu(p);sperre=tick+22}
 // ------- Eingabe. true = verbraucht
 function step(){if(ov()){if(anyP(['KeyK','KeyF','Enter','Space'])||clickR(...ZU)){zu();return true}
   if(anyP(['KeyW','ArrowUp'])){wahl=(wahl+KOMBI.length-1)%KOMBI.length;sfx('tick')}if(anyP(['KeyS','ArrowDown'])){wahl=(wahl+1)%KOMBI.length;sfx('tick')}if(anyP(['KeyA','ArrowLeft','KeyD','ArrowRight'])){wahl=wahl<Z?Math.min(wahl+Z,KOMBI.length-1):wahl-Z;sfx('tick')}
   for(let i=0;i<KOMBI.length;i++)if(inR(X(i),Y(i),BR,HO)&&(mouse.moved||mouse.click))wahl=i;return true}
  if(!darf())return false;const u=upgOverlay(),e=evoOverlay();
  if(anyP(['KeyK'])||TOUCH.buch||(u&&clickR(...KB))||(e&&clickR(...KM))||(!TOUCH.on&&frei()&&clickR(...KP))){oeffne();return true}
  if(u&&(anyP(['KeyC'])||clickR(...KN))){tasteNeu();return true}return u&&tick<sperre}
 // ------- Bild
 const halb=(K,s)=>(s[K.a]?1:0)+(s[K.b]?1:0);
 function zeichne(){if(!darf())return;if(!ov()){const p=ICH();if(upgOverlay()){btn(...KB,TOUCH.on?'KOMBI-BUCH':'KOMBI-BUCH [K]');btn(...KN,p.nk?'SCHON GENUTZT':TOUCH.on?'NEUE KARTEN':'NEUE KARTEN [C]',!p.nk,!!p.nk)}else if(evoOverlay())btn(...KM,TOUCH.on?'KOMBI-BUCH':'KOMBI-BUCH [K]');else if(frei()&&!TOUCH.on)btn(...KP,'KOMBI-BUCH [K]');return}
  const p=ICH(),s=p.stk||{};ctx.save();ctx.fillStyle='rgba(8,6,16,.95)';ctx.fillRect(-OX,0,CW,H);const fertig=KOMBI.filter(K=>hatK(p,K.k)).length;
  txt('KOMBI-BUCH',14,11,16,'#ffd040');txt(fertig+' VON '+KOMBI.length,190,15,8,'#ffffff');txt('Pause '+Math.max(0,Math.ceil((Wv.bt-Wv.pt)/60))+'s',282,15,8,'#8ab0c0');btn(...ZU,'ZU',true);txt('Jede Karte hat genau einen Partner.',14,31,8,'#a8b4c8');
  KOMBI.forEach((K,i)=>{const x=X(i),y=Y(i),hat=hatK(p,K.k),n=halb(K,s),A=upgVon(K.a),B=upgVon(K.b),hv=i===wahl;ctx.fillStyle=hat?'#3a2c08':n?'#12283a':'#12121c';ctx.fillRect(x,y,BR,HO);ctx.strokeStyle=hv?'#ffffff':hat?'#ffd040':n?'#4f8aa8':'#2c2c3c';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,BR-1,HO-1);
   for(const[U,X0]of[[A,x+14],[B,x+36]]){const da=s[U.k];circ(ctx,X0,y+22,9,da?'#ffffff':'#05060a');circ(ctx,X0,y+22,7.6,da?U.c:shade(U.c,-.72));txt(U.sym,X0+.5,y+18,8,da?'#081018':shade(U.c,-.2),'center',null);if(da){Lp(ctx,{x:X0+3,y:y+29},{x:X0+5.4,y:y+32},1.6,'#7dff9a');Lp(ctx,{x:X0+5.4,y:y+32},{x:X0+10,y:y+26},1.6,'#7dff9a')}}
   txt(K.n,x+51,y+6,8,hat?'#ffe060':n?'#ffffff':'#8a90a4');txt(hat?'AKTIV':n?'HALB':'',x+BR-5,y+6,7,hat?'#7dff9a':'#ffb040','right');wrap(K.d,24).slice(0,3).forEach((l,j)=>txt(l,x+51,y+17+j*9,7,hat?'#f0e4c0':n?'#b8d0dc':'#747a8c'))});
  const K=KOMBI[wahl],t=k=>upgVon(k).n+(s[k]?' (HAST DU)':' (FEHLT)');txt(t(K.a)+' + '+t(K.b),W/2,247,8,hatK(p,K.k)?'#ffe060':'#ffffff','center');txt(TOUCH.on?'Tippe auf eine Kombination':'W A S D blaettern - K schliessen',W/2,259,6,'#8088a0','center');ctx.restore()}
 return{ov,step,zeichne,neu,frei,oeffne,zu}})();
{const o0=overlayUp;overlayUp=function(){return BUCH.ov()||o0()};
 const s0=stepUpgInput;stepUpgInput=function(){if(!BUCH.step())s0()};
 const k0=drawKombi;drawKombi=function(){k0();if(Wv&&!Wv.arena)BUCH.zeichne()};
 const e0=exitCheck;exitCheck=function(){if(BUCH.ov()){if(pressed.has('Escape')){pressed.delete('Escape');BUCH.zu()}return false}return e0()};
 const b0=btnLayout;btnLayout=function(){const L=b0();if(scene==='waves'&&BUCH.frei())L.push({id:'buch',x:Math.max(24,RANDX+17)-OX,y:126,r:13,l:'BUCH'});return L};
 const t0=readTouch;readTouch=function(){TOUCH.buch=TOUCH.edge.has('buch');return t0()};
 const h0=onHostData;onHostData=function(slot,d){if(d.t==='nk'){if(Wv&&!Wv.arena)BUCH.neu(Wv.P[slot])}else h0(slot,d)}}
{const x0=drawExit;drawExit=function(){if(!(Wv&&!Wv.arena&&BUCH.ov()))x0()}}   // der Ausgang-Knopf wirkt bei offenem Buch nicht, also auch nicht zeigen
