// Fallen Thrones - 3D-Arena: KAMERA NAH (Standard) oder KLASSISCH. NAH: flacher, naeher am eigenen Helden und frei drehbar
// Drehen: am Handy auf freier Stelle wischen (nicht auf Joystick oder Knoepfen), am PC mit gedrueckter Mausrad-Taste ziehen oder Q/E.
// Die Steuerung dreht mit (K3D.toWorldD), die Minikarte nicht. Nach dem Wiederbeleben und zu Beginn schaut die Kamera wieder zur Gegnerseite.
// Gespeichert je Geraet: davud_kam 'k' = KLASSISCH, sonst NAH. Gegner hinter Waenden zeigen keinen Umriss und keine Balken (arena3d.js)
// Online entscheidet der Host fuer alle (steht in der Runde als Wv.kam, in der Lobby als sel.km). Allein gilt die Wahl des Geraets.
// ZOOM (nur NAH, je Geraet, davud_kz): NAH, MITTEL, WEIT, gleiche Neigung. Waehlbar im Kampf ueber den kleinen Knopf oben links neben der Punktetafel und im Pause-Menue
const KAMN=(()=>{
 const NEIG_N=30*Math.PI/180,NEIG_K=52*Math.PI/180,ZF=[.78,1,1.25],ZN=['NAH','MITTEL','WEIT'],WISCH=.012,TASTE=.03,TAU=Math.PI*2;
 let modus=store.get('davud_kam')==='k'?'k':'n',zs=clamp(+store.get('davud_kz')||0,0,2),za=ZF[zs],ziel=0,zug=null,q=0,e=0,lastV=null,warDown=false,hin=0,lt=0;
 const gilt=()=>Wv&&(Wv.kam==='n'||Wv.kam==='k')?Wv.kam:modus;   // online: die Wahl des Hosts
 const an=()=>gilt()==='n'&&scene==='arena'&&!!Wv&&!!Wv.arena&&!!Wv.v3&&typeof A3D!=='undefined'&&!!A3D.on&&!A3D.lost;
 const frei=()=>an()&&Wv.phase!=='over'&&!(typeof overlayUp==='function'&&overlayUp())&&!(typeof PAUSE!=='undefined'&&PAUSE.steht());
 const zurueck=()=>{K3D.dreh=((K3D.dreh%TAU)+TAU+Math.PI)%TAU-Math.PI;ziel=0};   // kurzer Weg zurueck zur Gegnerseite
 // ---------------------------------------------------------- EINGABE
 cv.addEventListener('pointerdown',e2=>{if(!frei()||zug)return;const p=cpos(e2);
  if(e2.pointerType==='touch'){if(e2.pointerId===TOUCH.stick||Object.values(TOUCH.btn).includes(e2.pointerId)||p.y<40)return;zug={id:e2.pointerId,x:p.x,w:0}}
  else if(e2.button===1){e2.preventDefault();zug={id:e2.pointerId,x:p.x,w:0}}
  if(zug)ziel=K3D.dreh||0});   // der Finger uebernimmt dort, wo die Kamera gerade steht (kein Sprung, falls sie noch nachdreht)
 cv.addEventListener('pointermove',e2=>{if(!zug||e2.pointerId!==zug.id)return;if(!frei()){zug=null;return}const p=cpos(e2),dx=p.x-zug.x;zug.x=p.x;zug.w+=Math.abs(dx);ziel+=dx*WISCH;if(zug.w>6)mouse.click=false});
 const los=e2=>{if(zug&&e2.pointerId===zug.id)zug=null};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los);
 cv.addEventListener('mousedown',e2=>{if(e2.button===1&&an())e2.preventDefault()});   // kein Rollbild beim Mausrad-Druck
 addEventListener('keydown',e2=>{if(e2.code==='KeyQ')q=1;else if(e2.code==='KeyE')e=1});
 addEventListener('keyup',e2=>{if(e2.code==='KeyQ')q=0;else if(e2.code==='KeyE')e=0});
 addEventListener('blur',()=>{q=e=0;zug=null});
 // ---------------------------------------------------------- JEDES BILD (aus setView in arena3d.js)
 function takt(){const V=Wv;if(!an()){K3D.dreh=0;ziel=0;zug=null;lastV=null;return}
  const t=performance.now(),dt=Math.max(0,Math.min(3,lt?(t-lt)/16.67:1));lt=t;const me=V.P[mySlot()];
  if(V!==lastV){lastV=V;K3D.dreh=ziel=0;warDown=false;hin=360;za=ZF[zs]}   // neue Runde: gerade zur Gegnerseite
  if(me){if(warDown&&!me.down&&!me.gone)zurueck();warDown=!!(me.down||me.gone)}
  if(frei())ziel+=(e-q)*TASTE*dt;
  // Beim Wischen folgt die Kamera dem Finger direkt (vorher holte sie nur 55 % je Bild auf und hing nach), sonst (Tasten, Zurueckdrehen) weich
  if(zug)K3D.dreh=ziel;else K3D.dreh+=(ziel-K3D.dreh)*(1-Math.pow(.78,dt));za+=(ZF[zs]-za)*(1-Math.pow(.8,dt))}
 // Kurzer Hinweis zu Beginn, klein unten ueber der Leiste. Er geht nach sechs Sekunden (gezaehlt in Spielschritten, nicht in Bildern: auf langsamen Geraeten blieb er sonst stehen),
 // und frueher, sobald der Kampf beginnt (zugeschlagen, getroffen), jemand schon gedreht hat oder besiegt ist
 let hinT=0;
 const h0=arenaHUD;arenaHUD=function(){h0();if(knopf())zKnopf();if(!an()||hin<=0||Wv.phase!=='fight'){hinT=tick;return}const me=Wv.P[mySlot()];hin-=clamp(tick-hinT,0,30);hinT=tick;if(me&&(isAtk(me)||me.flash>0||me.hp<me.maxhp)||zug&&zug.w>6||e!==q)hin=Math.min(hin,30);if(!me||me.down||me.gone||hin<=0){hin=0;return}ctx.save();ctx.globalAlpha=Math.min(1,hin/30)*.9;
  const s=TOUCH.on?'WISCHEN ZUM DREHEN':'Q / E ODER MAUSRAD: KAMERA DREHEN',b=s.length*6+14;ctx.fillStyle='rgba(2,16,28,.8)';ctx.fillRect(W/2-b/2,H-58,b,12);txt(s,W/2,H-55.5,6,'#cfe8f2','center','#02101c');ctx.restore()};
 // ---------------------------------------------------------- ZOOM-KNOPF oben, links neben der Punktetafel: Lupe und drei Punkte, der gewaehlte leuchtet
 const ZB=()=>[151,2,26,16],knopf=()=>frei()&&Wv.phase!=='intro'&&!(Wv.pt<0);
 const zWeiter=()=>{zs=(zs+1)%3;store.set('davud_kz',String(zs));if(typeof sfx==='function')sfx('tick');hz=90};let hz=0;
 function zKnopf(){const[x,y,w,h]=ZB();ctx.save();ctx.globalAlpha*=.6;btn(x,y,w,h,'',false);ctx.globalAlpha/=.6;ctx.strokeStyle='#e8f4f8';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x+8,y+7,3.6,0,7);ctx.moveTo(x+10.6,y+9.6);ctx.lineTo(x+13,y+12);ctx.stroke();
  for(let i=0;i<3;i++){ctx.fillStyle=i===zs?'#ffd27a':'rgba(232,244,248,.35)';ctx.fillRect(x+16+i*3,y+11-i*2.5,2,2+i*2.5)}
  if(hz>0){hz--;ctx.globalAlpha=Math.min(1,hz/20);txt('ZOOM '+ZN[zs],x+w/2,y+h+4,6,'#ffd27a','center','#02101c')}ctx.restore()}
 // Der Tipp auf den Knopf gehoert nicht der Steuerung: wie die Auswahl-Karte (arEvoHit) wird er weder Angriff noch Steuerkreis
 const imKnopf=p=>{if(!knopf())return false;const[x,y,w,h]=ZB();return p.x>=x-3&&p.x<x+w+3&&p.y>=y-2&&p.y<y+h+6};
 const eh0=arEvoHit;arEvoHit=function(q){return eh0(q)||imKnopf(q)};
 cv.addEventListener('pointerdown',e2=>{if(imKnopf(cpos(e2))){zWeiter();mouse.click=false}});
 // Online: die Wahl des Hosts geht mit der Runde an alle
 const cf0=arCfg;arCfg=function(){const c=cf0();c.kam=modus;return c};
 const sa0=startArena;startArena=function(cfg){const r=sa0.apply(this,arguments);if(Wv&&cfg&&(cfg.kam==='n'||cfg.kam==='k'))Wv.kam=cfg.kam;return r};
 const lobbyWert=()=>NET.role==='guest'&&typeof sel!=='undefined'&&sel&&(sel.km==='n'||sel.km==='k')?sel.km:modus;
 return{an,takt,neigung:()=>{takt();return an()?NEIG_N:NEIG_K},abstand:()=>an()?za:1,vorn:()=>an()?za/ZF[0]:1,zoom:()=>zs,zoomName:()=>ZN[zs],zoomWeiter:zWeiter,modus:()=>modus,
  weiter(){modus=modus==='n'?'k':'n';store.set('davud_kam',modus);K3D.dreh=ziel=0},name:()=>lobbyWert()==='n'?'NAH':'KLASSISCH',ziel:z=>{if(z!=null)ziel=z;return ziel}}})();
