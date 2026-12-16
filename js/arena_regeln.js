// Fallen Thrones - 3 gegen 3: ein Ort fuer die Regeln. Jeder Modus hat genau ein Ziel, alles andere ist hier abgeschaltet.
// =====================================================================================
// Steht ein Schalter auf true, laeuft die alte Regel wieder wie frueher; die Dateien dazu sind alle noch da.
const REGEL={
 ei:false,          // magisches Ei mit Begleiter (arPickups in arena.js)
 tuerme:false,      // Moerser und Bogenturm aus Kisten und vom Boden (arPickups, arBreak)
 kraftfeld:false,   // Kampf um die Mitte (arena_mitte.js). Aus: die Mitte gehoert den Kristallen und den Bueschen
 waechter:false,    // Waechter mit Segen (arena_waechter.js)
 kopfgeld:false,    // Serien, Kopfgeld und Mehrfach-Kills (arena_ulti.js)
 zweit:false,       // zweites Spezial (J). Aus: es bleibt bei Angriff, Spezial, Dash und Ultimate
 level:false};      // Erfahrung und Level im Kampf. Aus: alle bleiben gleich stark, die Entwicklung waehlt man vorher

// ---------------------------------------------------------- ENTWICKLUNG: einmal vor dem Kampf gewaehlt (Stufe 1 aus EVO), gilt die ganze Runde
const AEVO=(()=>{
 const x0=gainXP;gainXP=function(p,n){if(Wv&&Wv.arena&&!REGEL.level)return;return x0(p,n)};
 const s0=startArena;startArena=function(cfg){s0(cfg);if(REGEL.level)return;Wv.P.forEach((p,i)=>{const e=cfg.ev&&cfg.ev[i];p.evo=[e===0||e===1?e:Math.random()*2|0,-1,-1,-1];p.evoQ=[]})};
 // Heldenwahl: zwei Karten nebeneinander in der rechten Spalte. Masse einmal hier, gemalt und getroffen wird mit denselben Zahlen
 const karte=i=>{const w=(RW()-4)/2;return[RX+i*(w+4),107,w,27]},an=()=>sel.gm==='arena'&&!REGEL.level;
 const wahl=s=>sel.eb[s][0]?1:0,arr=s=>[wahl(s),-1,-1,-1];
 function step(side){if(!an()||sel.lock[side])return;let n=-1;for(let i=0;i<2;i++)if(clickR(...karte(i)))n=i;if(anyP(['KeyX']))n=1-wahl(side);
  if(n<0||n===wahl(side))return;sel.eb[side][0]=n;sel.dpv=null;sfx('select');syncPick(side)}
 function draw(ci,side){const a=wahl(side);txt('WAEHLE DEINE ENTWICKLUNG',RX,97,8,'#e0c0ff');if(!TOUCH.on)txt('[X]',RX+RW(),98,6,'#8a7aa8','right');
  for(let i=0;i<2;i++){const[x,y,w,h]=karte(i),E=EVO[ci][0][i],on=i===a,c=E.look.glow||E.look.wg||'#c080ff';ctx.fillStyle=on?'#2c1850':'#100c1e';ctx.fillRect(x,y,w,h);ctx.strokeStyle=on?c:'#3c3058';ctx.lineWidth=on?2:1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
   ANZ.zeile(E.n,x+w/2,y+3,w-6,on?'#ffffff':'#8a80a0');const Q=ANZ.passt(E.d,w-6,2,6);Q.L.forEach((l,j)=>txt(l,x+w/2,y+12+j*7,Q.g,on?'#e8dcff':'#7a7090','center'))}}
 return{an,wahl,arr,step,draw}})();
