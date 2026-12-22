// Fallen Thrones - UEBERGAENGE zwischen den Bildschirmen. Laedt ganz zuletzt und malt nur UEBER das schon fertige neue Bild: nichts wartet, jede Eingabe zaehlt sofort
// In den Kampf fegt ein schraeger Vorhang weg, sonst hellt das Bild kurz auf. Menue, Heldenwahl, Online und Steuerung teilen sich den Thronsaal, dort gleitet nur die Kamera
// =====================================================================================
const WECHSEL=(()=>{
 const WISCH=280,BLENDE=200,kampf=k=>k==='waves'||k==='arena'||k==='fight';let alt='',art='',t0=0;
 const jetzt=()=>scene==='select'&&sel&&sel.wsel?'welten':scene,saal=k=>['menu','select','online','controls','joining'].includes(k);
 // Laeuft nach der echten Zeit, damit eine Pause den Vorhang nicht stehen laesst
 function schau(){const k=jetzt();if(k!==alt){const a=alt;alt=k;if(a&&!(saal(a)&&saal(k)&&B3D.an)){art=kampf(k)||kampf(a)?'wisch':'blende';t0=performance.now()}}}
 function mal(){if(!art)return;const u=(performance.now()-t0)/(art==='wisch'?WISCH:BLENDE);if(!(u<1)){art='';return}ctx.save();
  if(art==='blende'){ctx.globalAlpha=(1-u)*(1-u)*.85;ctx.fillStyle='#04080f';ctx.fillRect(-OX,0,CW,H)}
  else{const q=1-(1-u)*(1-u),s=70,x=-OX-s-12+q*(CW+s+30),X=W+OX+4;poly(ctx,[{x:x+s-16,y:0},{x:x+s,y:0},{x:x,y:H},{x:x-16,y:H}],'#f0b040');poly(ctx,[{x:x+s-5,y:0},{x:x+s,y:0},{x:x,y:H},{x:x-5,y:H}],'#fff0b8');poly(ctx,[{x:x+s,y:0},{x:X+s,y:0},{x:X+s,y:H},{x:x,y:H}],'#060b14')}
  ctx.restore()}
 const d0=draw;draw=function(){schau();d0();B3D.ende();mal()};
 // ohne(): der naechste Wechsel kommt ohne Vorhang (survival_einstieg.js: aus dem Film geht es mit eigener Blende in den Kampf)
 return{an:()=>art,ohne:()=>{alt=jetzt();art=''}}})();
