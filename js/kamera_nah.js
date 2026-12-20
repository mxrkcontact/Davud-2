// Fallen Thrones - 3D-Arena: KAMERA NAH (Standard) oder KLASSISCH. NAH: flacher, naeher am eigenen Helden und frei drehbar
// Drehen: am Handy auf freier Stelle wischen (nicht auf Joystick oder Knoepfen), am PC mit gedrueckter Mausrad-Taste ziehen oder Q/E.
// Die Steuerung dreht mit (K3D.toWorldD), die Minikarte nicht. Nach dem Wiederbeleben und zu Beginn schaut die Kamera wieder zur Gegnerseite.
// Gespeichert je Geraet: davud_kam 'k' = KLASSISCH, sonst NAH. Gegner hinter Waenden zeigen keinen Umriss und keine Balken (arena3d.js)
const KAMN=(()=>{
 const NEIG_N=30*Math.PI/180,NEIG_K=52*Math.PI/180,ABST_N=.78,WISCH=.012,TASTE=.03,TAU=Math.PI*2;
 let modus=store.get('davud_kam')==='k'?'k':'n',ziel=0,zug=null,q=0,e=0,lastV=null,warDown=false,hin=0,lt=0;
 const an=()=>modus==='n'&&scene==='arena'&&!!Wv&&!!Wv.arena&&!!Wv.v3&&typeof A3D!=='undefined'&&!!A3D.on&&!A3D.lost;
 const frei=()=>an()&&Wv.phase!=='over'&&!(typeof overlayUp==='function'&&overlayUp())&&!(typeof PAUSE!=='undefined'&&PAUSE.steht());
 const zurueck=()=>{K3D.dreh=((K3D.dreh%TAU)+TAU+Math.PI)%TAU-Math.PI;ziel=0};   // kurzer Weg zurueck zur Gegnerseite
 // ---------------------------------------------------------- EINGABE
 cv.addEventListener('pointerdown',e2=>{if(!frei()||zug)return;const p=cpos(e2);
  if(e2.pointerType==='touch'){if(e2.pointerId===TOUCH.stick||Object.values(TOUCH.btn).includes(e2.pointerId)||p.y<40)return;zug={id:e2.pointerId,x:p.x,w:0}}
  else if(e2.button===1){e2.preventDefault();zug={id:e2.pointerId,x:p.x,w:0}}});
 cv.addEventListener('pointermove',e2=>{if(!zug||e2.pointerId!==zug.id)return;if(!frei()){zug=null;return}const p=cpos(e2),dx=p.x-zug.x;zug.x=p.x;zug.w+=Math.abs(dx);ziel+=dx*WISCH;if(zug.w>6)mouse.click=false});
 const los=e2=>{if(zug&&e2.pointerId===zug.id)zug=null};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los);
 cv.addEventListener('mousedown',e2=>{if(e2.button===1&&an())e2.preventDefault()});   // kein Rollbild beim Mausrad-Druck
 addEventListener('keydown',e2=>{if(e2.code==='KeyQ')q=1;else if(e2.code==='KeyE')e=1});
 addEventListener('keyup',e2=>{if(e2.code==='KeyQ')q=0;else if(e2.code==='KeyE')e=0});
 addEventListener('blur',()=>{q=e=0;zug=null});
 // ---------------------------------------------------------- JEDES BILD (aus setView in arena3d.js)
 function takt(){const V=Wv;if(!an()){K3D.dreh=0;ziel=0;zug=null;lastV=null;return}
  const t=performance.now(),dt=Math.max(0,Math.min(3,lt?(t-lt)/16.67:1));lt=t;const me=V.P[mySlot()];
  if(V!==lastV){lastV=V;K3D.dreh=ziel=0;warDown=false;hin=360}   // neue Runde: gerade zur Gegnerseite
  if(me){if(warDown&&!me.down&&!me.gone)zurueck();warDown=!!(me.down||me.gone)}
  if(frei())ziel+=(e-q)*TASTE*dt;
  K3D.dreh+=(ziel-K3D.dreh)*(1-Math.pow(zug?.45:.78,dt))}
 // Kurzer Hinweis zu Beginn, klein unten ueber der Leiste
 const h0=arenaHUD;arenaHUD=function(){h0();if(!an()||hin<=0||Wv.phase!=='fight')return;hin--;ctx.save();ctx.globalAlpha=Math.min(1,hin/30)*.9;
  const s=TOUCH.on?'WISCHEN ZUM DREHEN':'Q / E ODER MAUSRAD: KAMERA DREHEN',b=s.length*6+14;ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(W/2-b/2,H-58,b,12);txt(s,W/2,H-55.5,6,'#cfe8f2','center','#02101c');ctx.restore()};
 return{an,takt,neigung:()=>{takt();return an()?NEIG_N:NEIG_K},abstand:()=>an()?ABST_N:1,modus:()=>modus,
  weiter(){modus=modus==='n'?'k':'n';store.set('davud_kam',modus);K3D.dreh=ziel=0},name:()=>modus==='n'?'NAH':'KLASSISCH',ziel:z=>{if(z!=null)ziel=z;return ziel}}})();
