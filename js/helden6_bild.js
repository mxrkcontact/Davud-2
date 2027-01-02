// Fallen Thrones - LEGENDAERE HELDEN in der Heldenwahl: goldener Rand mit Stern an der Kachel und LEGENDAER unter der Figur. Nur Anzeige, keine Regel
// =====================================================================================
if(typeof HELDEN6!=='undefined'&&HELDEN6.an){
 const stern=(x,y,r)=>{ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fillStyle='#ffd24a';ctx.strokeStyle='#3a1c08';ctx.lineWidth=1;ctx.fill();ctx.stroke()};
 const d0=drawSelect;drawSelect=function(){d0();if(scene!=='select'||!sel||sel.wsel||WARTE.an())return;
  if(FAECHER.da())for(const i of HWAHL.liste()){if(!HELDEN6.legendaer(i))continue;const k=KS(i),x=PX(i),y=PY(i);
   if(sel.c[pickerSide()]!==i){ctx.strokeStyle='#ffb52e';ctx.lineWidth=1.6;ST.rund(x+1,y+1,37*k-2,42*k-2,4*k);ctx.stroke()}stern(x+37*k-6,y+42*k-6,5+.4*Math.sin(tick*.08))}
  if(!stageMode()&&HELDEN6.legendaer(sel.desc))ST.marke('LEGENDAER',(-OX+RX-5)/2,(lobbySlots().length>1?212:231)+FAECHER.dy(),{al:'center',c:'#ffd24a',rand:'#ffb52e'})}}
