// Fallen Thrones - 3 gegen 3: Auswahl der Spielart als grosse Karten (Handy und Tastatur)
// SPIELART.auf() oeffnet sie ueber dem Startbild oder der Wartelobby, solange sie offen ist, gehoert jede Eingabe ihr. SPIELART.bild(k,x,y,r) malt das Zeichen einer Spielart
// =====================================================================================
const SPIELART=(()=>{
 const FA={tdm:'#ff7060',ctp:'#ffb0d8',ffa:'#ffe070',kri:'#ffc828',ball:'#ffc93a',aus:'#c070ff',zone:'#5fe8c0',tresor:'#ffa060',thron:'#ffd860',armee:'#7fe05a',burg:'#8fc4ff'};let offen=null,cur=0,T0=-99;const C1=1.70158,C3=C1+1,zurueck=x=>1+C3*Math.pow(x-1,3)+C1*Math.pow(x-1,2);   // Karten springen beim Oeffnen nacheinander auf und federn nach
 // LISTE: was zur Wahl steht, in der Reihenfolge der Karten (Plaetze in AMODES). BURG GEGEN BURG steht auf dem Platz von TRESOR. gueltig(i) macht aus einer Spielart, die es nicht mehr gibt, ihren Ersatz
 const platz=k=>AMODES.findIndex(M=>M.k===k),ERSATZ={tresor:'burg'},LISTE=AMODES.map((M,i)=>M.weg?platz(ERSATZ[M.k]):i).filter((i,n,L)=>i>=0&&L.indexOf(i)===n),gueltig=i=>AMODES[i]&&AMODES[i].weg?platz(ERSATZ[AMODES[i].k]):i;
 const N=LISTE.length>8?5:4,kw=N>4?90:112,kh=78,feld=i=>[W/2-(N*(kw+5)-5)/2+(i%N)*(kw+5),60+(i/N|0)*(kh+6),kw,kh];
 const poly=(P,f,s)=>{ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=f;ctx.fill();if(s){ctx.strokeStyle=s;ctx.lineWidth=1.5;ctx.stroke()}};
 const Z={
  tdm:(r,c)=>{for(const s of[-1,1]){ctx.save();ctx.rotate(s*.75);ctx.fillStyle='#e8f0f4';ctx.fillRect(-r*.12,-r,r*.24,r*1.4);ctx.fillStyle=c;ctx.fillRect(-r*.42,r*.36,r*.84,r*.2);ctx.fillRect(-r*.1,r*.5,r*.2,r*.45);ctx.restore()}},
  // PRINZESSIN: Turm mit Fahne in der Spielartfarbe (die Prinzessin muss nach Hause), damit es nicht wie die Krone von KRONEN aussieht
  ctp:(r,c)=>{const w=r*.5;poly([[-w,r*.95],[-w,-r*.25],[w,-r*.25],[w,r*.95]],'#d8c8b8','#3a2a20');poly([[-w-r*.12,-r*.25],[-w-r*.12,-r*.5],[-w+r*.18,-r*.5],[-w+r*.18,-r*.38],[-r*.12,-r*.38],[-r*.12,-r*.5],[r*.12,-r*.5],[r*.12,-r*.38],[w-r*.18,-r*.38],[w-r*.18,-r*.5],[w+r*.12,-r*.5],[w+r*.12,-r*.25]],'#efe2d2','#3a2a20');
   ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.arc(0,r*.95,r*.22,Math.PI,0);ctx.fill();ctx.fillRect(-r*.22,r*.6,r*.44,r*.35);ctx.fillStyle='#5a3a6a';ctx.fillRect(-r*.08,r*.05,r*.16,r*.24);
   ctx.fillStyle='#5a4030';ctx.fillRect(-r*.04,-r*1.05,r*.08,r*.57);poly([[r*.04,-r*1.05],[r*.62,-r*.9],[r*.04,-r*.72]],c,'#7a2a50')},
  ffa:r=>{for(let i=0;i<6;i++){const a=i/6*6.2832-1.57;circ(ctx,Math.cos(a)*r*.72,Math.sin(a)*r*.72,r*.27,'#101820');circ(ctx,Math.cos(a)*r*.72,Math.sin(a)*r*.72,r*.21,FFAC[i])}},
  // KRONEN (intern weiter kri): dieselbe kleine Krone wie im Kampf (arena_kristalle.js krone), Mitte 0,0, halbe Hoehe r
  kri:r=>{const w=r*1.05,h=r*.95,o=Math.max(1,r*.16),b=h*.55,P=e=>[[-w-e,b+e],[-w-e,-h*.35-e],[-w*.5,h*.05-e],[0,-h-e*1.3],[w*.5,h*.05-e],[w+e,-h*.35-e],[w+e,b+e]];
   poly(P(o),'#1a0e04');poly(P(0),'#ffc828');poly([[-w,b],[-w,b-h*.42],[w,b-h*.42],[w,b]],'#e09a10');poly([[-w,b-h*.42],[-w,-h*.35],[-w*.5,h*.05],[0,-h]],'#fff0a0');
   circ(ctx,0,b-h*.21,r*.2,'#ff3048');circ(ctx,-w*.62,b-h*.21,r*.13,'#49b4ff');circ(ctx,w*.62,b-h*.21,r*.13,'#49b4ff');circ(ctx,0,-h-o*.2,r*.15,'#ffffff')},
  ball:r=>BALL.kugel(0,0,r*.85,.5),
  thron:(r,c)=>{ctx.fillStyle='#3a2006';ctx.fillRect(-r*.62,-r*.62,r*1.24,r*1.6);ctx.fillStyle=c;ctx.fillRect(-r*.5,-r*.5,r,r*1.4);ctx.fillStyle='#8a1c38';ctx.fillRect(-r*.32,-r*.34,r*.64,r*.72);ctx.fillRect(-r*.5,r*.42,r,r*.16);ctx.fillStyle='#a8700c';ctx.fillRect(-r*.78,r*.12,r*.26,r*.8);ctx.fillRect(r*.52,r*.12,r*.26,r*.8);NURTHRON.krone(0,-r*.78,r*.34)},
  armee:(r,c)=>{for(const[x,y,a,b]of[[-.62,-.12,.2,.3],[-.24,-.56,.22,.34],[.24,-.56,.22,.34],[.62,-.12,.2,.3]]){ctx.fillStyle='#16300c';ctx.beginPath();ctx.ellipse(x*r,y*r,a*r+1.4,b*r+1.4,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x*r,y*r,a*r,b*r,0,0,7);ctx.fill()}ctx.fillStyle='#16300c';ctx.beginPath();ctx.ellipse(0,r*.42,r*.52+1.4,r*.4+1.4,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,r*.42,r*.52,r*.4,0,0,7);ctx.fill()},   // Tatze
  aus:(r,c)=>{circ(ctx,0,-r*.15,r*.75,c);ctx.fillStyle=c;ctx.fillRect(-r*.42,r*.3,r*.84,r*.55);ctx.fillStyle='#0c1810';for(const s of[-1,1]){circ(ctx,s*r*.3,-r*.1,r*.2,'#0c1810');ctx.fillRect(s*r*.2-r*.05,r*.5,r*.1,r*.35)}poly([[0,r*.12],[r*.11,r*.34],[-r*.11,r*.34]],'#0c1810')},
  zone:(r,c)=>{ctx.lineWidth=r*.2;ctx.strokeStyle=c;ctx.beginPath();ctx.ellipse(0,r*.15,r*.95,r*.6,0,0,7);ctx.stroke();ctx.lineWidth=r*.12;ctx.beginPath();ctx.ellipse(0,r*.15,r*.5,r*.3,0,0,7);ctx.stroke();ctx.fillStyle='#ffffff';ctx.fillRect(-r*.06,-r,r*.12,r*1.15);poly([[r*.06,-r],[r*.7,-r*.72],[r*.06,-r*.44]],c)},
  // BURG GEGEN BURG: zwei Tuerme, dazwischen die Mauer mit dem Tor, obenauf eine Fahne je Team
  burg:(r,c)=>{const u='#14283c',st='#c4ced8';ctx.fillStyle=u;ctx.fillRect(-r*1.02,-r*.42,r*.66,r*1.4);ctx.fillRect(r*.36,-r*.42,r*.66,r*1.4);ctx.fillRect(-r*.5,-r*.02,r,r);ctx.fillStyle=c;ctx.fillRect(-r*.42,r*.08,r*.84,r*.82);ctx.fillStyle=st;ctx.fillRect(-r*.94,-r*.2,r*.5,r*1.1);ctx.fillRect(r*.44,-r*.2,r*.5,r*1.1);for(const x of[-.94,-.61,.44,.77])ctx.fillRect(x*r,-r*.36,r*.17,r*.18);for(const x of[-.36,-.08,.2])ctx.fillRect(x*r,-r*.06,r*.16,r*.16);
   ctx.fillStyle=u;ctx.beginPath();ctx.arc(0,r*.5,r*.26,Math.PI,0);ctx.fill();ctx.fillRect(-r*.26,r*.5,r*.52,r*.4);ctx.fillStyle='#b0783c';ctx.fillRect(-r*.18,r*.48,r*.15,r*.42);ctx.fillRect(r*.03,r*.48,r*.15,r*.42);for(const[x,f]of[[-.69,TCOL[0]],[.69,TCOL[1]]]){ctx.fillStyle='#e8f0f4';ctx.fillRect(x*r-r*.04,-r*1.05,r*.08,r*.7);poly([[x*r+r*.04,-r*1.05],[x*r+r*.44,-r*.88],[x*r+r*.04,-r*.7]],f)}},
  tresor:(r,c)=>{ctx.fillStyle='#20140a';ctx.fillRect(-r*.9,-r*.8,r*1.8,r*1.6);ctx.fillStyle=c;ctx.fillRect(-r*.78,-r*.68,r*1.56,r*1.36);ctx.fillStyle='#7a4a1a';ctx.fillRect(-r*.6,-r*.5,r*1.2,r);circ(ctx,0,0,r*.36,'#ffe9a0');circ(ctx,0,0,r*.2,'#7a4a1a');ctx.fillStyle='#ffe9a0';ctx.fillRect(-r*.5,-r*.05,r,r*.1);ctx.fillRect(-r*.05,-r*.5,r*.1,r)}};
 function bild(k,x,y,r){ctx.save();ctx.translate(x,y);(Z[k]||Z.tdm)(r,FA[k]||GOLDF);ctx.restore()}
 const imMenue=()=>offen==='menu'&&scene==='menu',jetztAm=()=>imMenue()?ZULETZT.da().a:sel.am;
 const an=()=>imMenue()||offen&&offen===sel&&scene==='select'&&sel.gm==='arena'&&!sel.wsel&&arCan();
 function auf(){offen=scene==='menu'?'menu':sel;cur=Math.max(0,LISTE.indexOf(jetztAm()));T0=mTF();sfx('tick')}
 // WILDE ARMEE und BURG GEGEN BURG gibt es nur in 3D. In der flachen Ansicht ist die Karte grau
 const flach=()=>imMenue()?!ZULETZT.drei():!sel.v3,sperre=k=>(k==='armee'||k==='burg')&&flach();
 function nimm(n){const i=LISTE[n];if(sperre(AMODES[i].k)){sfx('block');return say(AMODES[i].n+' gibt es nur in der 3D-Ansicht')}const m=imMenue();offen=null;sfx('select');if(m)ZULETZT.setz({a:i});else{sel.am=i;broadcastLobby()}}
 const m0=stepMenu;stepMenu=function(){if(!an()){offen=null;return m0()}eingabe()};
 const s0=stepSelect;stepSelect=function(){if(!an()){offen=null;return s0()}stepDJ();eingabe()};
 function eingabe(){if(toast&&toast.l>0)toast.l--;const n=LISTE.length;
  if(anyP(['Escape'])||clickR(W/2-50,232,100,24)){offen=null;sfx('tick');return}
  const z=[[['KeyA','ArrowLeft'],-1],[['KeyD','ArrowRight','KeyQ'],1],[['KeyW','ArrowUp'],-N],[['KeyS','ArrowDown'],N]].find(q=>anyP(q[0]));if(z){cur=(cur+z[1]+n)%n;sfx('tick')}
  if(anyP(['KeyF','Space','Enter','Comma','Numpad1']))return nimm(cur);
  for(let i=0;i<n;i++){const f=feld(i);if(mouse.moved&&inR(...f))cur=i;if(clickR(...f))return nimm(i)}}
 const dm=drawMenu;drawMenu=function(){dm();if(an())fenster()};
 const d0=drawSelect;drawSelect=function(){d0();if(an())fenster()};
 function fenster(){const t=mTF()-T0;ctx.save();ctx.globalAlpha*=ease(clamp(t/8,0,1));ctx.fillStyle='rgba(2,8,16,.86)';ctx.fillRect(-OX,0,CW,H);ST.gross('MODUS WAEHLEN',W/2,18,16);txt('Was wollt ihr spielen?',W/2,42,8,'#d8e8ee','center');
  LISTE.forEach((a,i)=>{const M=AMODES[a],[x,y,w,h]=feld(i),jetzt=a===jetztAm(),c=FA[M.k]||GOLDF,da=i===cur,k=clamp((t-3-i*2.5)/12,0,1),z=(.6+.4*zurueck(k))*(da?1.04:1);ctx.save();ctx.globalAlpha*=clamp(k*2,0,1)*(sperre(M.k)?.45:1);ctx.translate(x+w/2,y+h/2);ctx.scale(z,z);ctx.translate(-x-w/2,-y-h/2);ST.tafel(x,y,w,h,{c:jetzt?'#7dff9a':da?'#ffffff':c,bg:da?'rgba(26,60,80,.95)':'rgba(8,24,38,.92)',lw:jetzt||da?1.8:1.2});
   bild(M.k,x+w/2,y+20,12);ANZ.zeile(M.n.length>17?M.s:M.n,x+w/2,y+38,w-8,jetzt?'#7dff9a':'#ffffff');const Q=ANZ.passt(sperre(M.k)?'Nur in der 3D-Ansicht':M.w||M.d,w-10,3,6);Q.L.forEach((l,j)=>txt(l,x+w/2,y+51+j*(Q.g+2),Q.g,'#a8c4d0','center'));ctx.restore()});
  btn(W/2-50,234,100,20,'ZURUECK',false);ctx.restore()}
 return{auf,bild,an,FA,LISTE,gueltig}})();
