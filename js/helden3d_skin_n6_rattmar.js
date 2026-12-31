// Fallen Thrones - SKINS von RATTMAR: BUCKELKOENIG, KUECHENRITTER, PESTFUERST. Nur Bild, nie Spielregel. Nur mit ?helden6=1
// =====================================================================================
// Werkzeug: helden3d_skin_n6.js (H6.skin), Bauteile des Helden: helden3d_n6_rattmar.js (H6.T). Laden vor skins.js
// =====================================================================================
if(H6&&H6.skin){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,GND,rot,orte,dreh,umhang}=W,WB=W.WB,kug=H6.kugS,rohr=H6.rohrS;
 const{kaese,kopf,krone}=H6.T[19];

 // ---------- BUCKELKOENIG: Der bucklige Koenig: Krone schief, Hermelinmantel, langer Schwanz, Zepter mit Goldkaese
 H6.skin(19,1,'BUCKELKOENIG',0,{hh:10,ta:2.4,ha:10,kh:17,sh:[8.6,7],bm:5.6,oa:6.4,ua:6.8,hw:4,os:5,us:5.2,kn:2,kl:1,kk:1.02,tuch:{x:-5.6,y:10.6,b:7.2,w:1.3,l:5.4,d:6.4}},
  {H:[-1,-.6,0],y:[-.2,.24,0],c:[-.12,.44,0],n:[.1,-.12,-.06],R:[8,-3,10],L:[9,-3,-7],W:[.1,1,.14],E:[1,0,0],N:[.8,.5,.2],A:[-3,0,5.4,0],B:[4,0,-5.4,0]},
  {light:{H:[3,-2,0],y:[.4,.4,0],c:[.4,.3,0],R:[13,3,1],L:[-2,-2,-10],W:[.9,.3,0],A:[-5,0,5,.2],B:[7,0,-5,0]},ult:{H:[0,2,0],y:[0,0,0],c:[0,-.1,0],n:[0,-.35,0],R:[3,15,8],L:[4,13,-10],W:[.1,1,.1]}},C=>{
  const fell='#6f6a72',fell2='#a59da2',rosa='#e79a9a',lila='#6a2a8a',lila2='#3a1450',herm='#f2ece0';
  an(HIP);kug(0,-.4,0,6.2,5.4,6.8,fell,{n:14,m:8});dreh([[-6.4,7,7.6],[-2,6.8,7.4],[2.4,5.8,6.6]],{c:'#7a5a34',n:14,sh:[.7,1]});for(let i=0;i<9;i++){const a=i/9*TAU;zacke([cos(a)*6.8,-6,sin(a)*7.4],[cos(a)*7,-7.4,sin(a)*7.6],[cos(a)*7,-9-(i%2)*1.4,sin(a)*7.6],1.5,'#6a4a28',4)}an(HIP);reifen([0,1.6,0],null,6.2,.8,'#c8a86a',14,0,TAU,7);an(HIP,1);for(let i=0;i<4;i++)orte([6.6-i*.6,-.6,3+i*1.1],rot(.3,0,.2*i),()=>{reifen([0,0,0],rot(0,1.57,0),.9,.26,GOLD,8);rohr([[0,-.9,0],[0,-4.4,0]],.32,i%2?GOLD:'#aab2c0',5);rohr([[0,-4,0],[.9,-4,0]],.3,i%2?GOLD:'#aab2c0',4)});
  an(HIP);rohr([[-5,-2,0],[-11,-6,2],[-17,-7.6,-1],[-23,-6,-5],[-26,-1,-6],[-25,4,-3]],[2,1.7,1.4,1.1,.8,.1],rosa,8);
  an(CH);dreh([[-1.4,5.4,6.2],[3,6.4,7.4],[7,6.4,7.6],[10,4.6,5.8],[12,3,3.8]],{c:fell,n:14});kug(3.4,4,0,4,5,4.8,fell2,{n:12,m:7});kug(-3.6,8,0,5.6,5.4,7,fell,{n:12,m:7});
  an(CH);for(let r=0;r<2;r++)for(let i=0;i<14-r*2;i++){const a=(i+r*.5)/(14-r*2)*TAU;orte([cos(a)*(6.6-r*1.8)-1,9.6+r*1.8,sin(a)*(8.6-r*2.2)],rot(-a,.4,0),()=>kug(0,0,0,1.9,2.4,2.3,herm,{n:8,m:5}));if((i+r)%2)orte([cos(a)*(8.3-r*1.8)-1,9+r*1.8,sin(a)*(10.4-r*2.2)],rot(-a,.4,0),()=>dreh([[-1.4,.05,.05],[.6,.4,.6]],{c:'#201820',n:5}))}
  an(CH,1);kug(6.8,8,0,1.2,1.7,1.7,GOLD,{n:9,m:5});an(CH,2);kug(7.8,8,0,.5,.9,.9,ton('#7dff6a',1.2),{n:7,m:4});
  arme(19,{f:.9,arm:fell,unter:fell,hand:rosa,hf:.85,finger:1,kralle:'#f0c8b0'});for(const[a]of AR){an(a);dreh([[-1,4.2],[3.6,4.8]],{c:lila,n:11,auf:1});dreh([[3.2,4.9],[4.4,5]],{c:herm,n:11,auf:1})}
  beine(19,{f:1.05,hose:fell,bein:fell2});for(const[,,f]of BE){an(f);kug(1.6,-1,0,4.6,1.4,2.2,rosa,{n:10,m:5});for(let i=-1;i<=1;i++)zacke([4.6,-1.2,i*1.3],[6.6,-1,i*1.7],[8,-1.8,i*1.9],.8,'#f0c8b0',5)}
  an(HD);orte([2.4,4.4,0],null,()=>kopf(1.12,{c:fell,c2:fell2}));orte([1.6,10,1.2],rot(0,.12,.3),()=>krone(4.2,4.4,{kaputt:3}));
  an(WPN,1);dreh([[-14,.95],[13,.95]],{c:GOLD2,n:8});for(const y of[-13,-3,3.4,11])dreh([[y,1.5],[y+1,1.5]],{c:GOLD,n:9});kug(0,14,0,1.7,1.4,1.7,GOLD,{n:8,m:5});for(const s of S2)rohr([[0,14,0],[0,16,s*3.4],[0,20.4,s*3.6]],[.7,.6,.1],GOLD,5);orte([0,19.6,0],rot(.35,0,0),()=>kaese(1.02));
  umhang(lila,lila2,herm)});
 // ---------- KUECHENRITTER: Der Kuechenritter: Topf als Helm, Deckel als Schild, Gabel als Lanze
 H6.skin(19,2,'KUECHENRITTER',1,{hh:11,ta:2.4,ha:11,kh:16,sh:[9.4,8.6],bm:6,oa:6.6,ua:7,hw:4.2,os:5.4,us:5.4,kn:2.2,kl:1,kk:1.02},
  {H:[0,-.6,0],y:[-.36,.1,0],c:[-.12,.16,0],n:[.2,-.06,0],R:[7,-3,11],L:[3,-4,-14],W:[.2,.97,.1],E:[1,0,.3],N:[.55,.06,-.83],A:[-4,0,5.4,0],B:[4.6,0,-5.4,0]},{},C=>{
  const fell='#8a6440',fell2='#c9a27a',rosa='#e79a9a',ku='#c4703a',ku2='#8a4420',ei='#7d8592',ei2='#525966';
  an(HIP);kug(0,-.6,0,6,5,6.6,fell,{n:12,m:7});an(HIP,.8);for(let i=0;i<8;i++){const a=i/8*TAU+.4;orte([cos(a)*6,.6,sin(a)*6.8],rot(-a,.3,0),()=>dreh([[-6.4,.4,2],[-5.6,.5,2.5],[0,.5,2.2]],{c:i%2?ku:ku2,n:6}))}an(HIP);reifen([0,1.6,0],null,6.4,.9,'#4a3020',14,0,TAU,7.2);an(HIP,1);kug(7,1.6,0,.8,1.6,1.6,GOLD,{n:8,m:4});
  an(HIP);rohr([[-5,-2,0],[-11,-6,2],[-17,-7,-1],[-22,-4,-4],[-23,2,-3],[-20,6,0]],[2,1.7,1.4,1.1,.8,.1],rosa,8);
  // Brust: Kupferkessel
  an(CH,1);dreh([[-1.4,5.6,6.4],[2,7,8],[6.6,7.2,8.4],[9.6,5.8,7]],{c:ku,n:16,sh:[.72,1.18]});reifen([0,9.6,0],null,5.9,.8,GOLD2,18,0,TAU,7.1);for(let i=0;i<7;i++){const a=(i-3)*.42;kug(cos(a)*7.3,2,sin(a)*8.3,.55,.55,.55,GOLD,{n:5,m:3})}an(CH);for(const s of S2)rohr([[5.6,9,s*4.4],[1,12,s*6],[-5,9,s*5]],[.9,.9,.9],'#4a3020',5);kug(0,11,0,4.4,3,5,fell,{n:10,m:6});
  an(CH);rohr([[7,8.6,-5],[8.4,4,0],[7,1,5.6]],[.6,.6,.6],'#d8c08a',5);for(let i=0;i<4;i++){orte([8-Math.abs(i-1.5)*.3,6.6-i*1.5,-2.6+i*2],rot(0,.1,.2),()=>kug(0,-1.3,0,.9,1.5,.9,'#f2ead8',{n:6,m:4}))}
  arme(19,{f:.95,arm:fell,unter:fell2,hand:rosa,hf:.9,finger:1,kralle:'#f0c8b0'});for(const[a,u]of AR){an(a,.9);kug(0,-.6,0,5,3.8,5,ei,{n:12,m:6});reifen([0,1.2,0],null,4.9,.5,ei2,12);an(u,.8);dreh([[1.4,3.3],[5.4,3]],{c:ku2,n:10,auf:1})}
  beine(19,{f:1,hose:fell,bein:ei,gS:.8});for(const[,,f]of BE){an(f);kug(1.6,-1.2,0,4.6,1.4,2.3,rosa,{n:10,m:5});for(let i=-1;i<=1;i++)zacke([4.6,-1.4,i*1.3],[6.6,-1.2,i*1.7],[8,-2,i*1.9],.8,'#f0c8b0',5)}
  an(HD);orte([2,4.4,0],null,()=>kopf(1.08,{c:fell,c2:fell2,auge:'#ffb02a'}));
  // Topfhelm mit zwei Henkeln, darauf eine kleine Krone
  an(HD,.9);orte([.8,7.9,0],rot(0,-.1,.08),()=>{dreh([[-1,6.1,6.3],[6.4,6.6,6.8],[7.2,6.2,6.4]],{c:ei,n:16,sh:[.8,1.15]});W.GL=.9;reifen([0,-.8,0],null,6.3,.75,ei2,18);for(const s of S2)rohr([[-1.6,3.6,s*6.6],[-1.6,3.8,s*9.6],[1.6,3.8,s*9.6],[1.6,3.6,s*6.6]],.7,ei2,6);for(let i=-1;i<=1;i++)kug(6.4,3,i*2.6,.6,.6,.6,GOLD,{n:6,m:3});W.GL=0;kug(5.8,4.6,-3.4,1,1.4,1,'#3e434d',{n:6,m:3});orte([0,7,0],null,()=>krone(3.6,3.6,{kaputt:5}))});
  // Riesengabel und Topfdeckel
  an(WPN,.8);dreh([[-16,1],[18,1.15]],{c:'#c9d0dc',n:8});for(const y of[-15,-3,4])dreh([[y,1.6],[y+1,1.6]],{c:GOLD,n:9});dreh([[17,1.2,1.4],[20,1,4.6],[22,.9,4.8]],{c:'#c9d0dc',n:10});for(let i=0;i<4;i++)rohr([[0,21.6,(i-1.5)*2.8],[.4,27,(i-1.5)*2.9],[0,32,(i-1.5)*2.7]],[.95,.8,.1],'#e6ebf4',6);
  an(W.SHD,.9);orte([0,0,0],rot(0,0,0),()=>orte([0,0,0],[[1,0,0],[0,0,1],[0,-1,0]],()=>{dreh([[-.6,10.4],[.6,10.6],[2.4,8.6],[3.8,4],[4.2,.2]],{c:ku,n:20,sh:[.75,1.18]});W.GL=1;reifen([0,.2,0],null,10.4,.9,GOLD2,24);reifen([0,2.6,0],null,8,.4,GOLD,20);W.GL=0;dreh([[4,1.2],[6,1],[7,2],[8,1.6]],{c:'#2a1c14',n:10})}))});
 // ---------- PESTFUERST: Der Pestfuerst (neuer Stil): hagere Werratte mit Kapuze, Ledermantel, Knochenfloete und Laterne
 H6.skin(19,3,'PESTFUERST',3,{hh:15.4,ta:2.8,ha:12.4,kh:16,sh:[10.6,8.4],bm:6.8,oa:8.6,ua:9.4,hw:3.4,os:7.6,us:7.4,kn:2.4,kl:1,kk:.98},
  {H:[-1,-2.4,0],y:[-.3,.22,0],c:[-.12,.34,0],n:[.12,-.2,0],R:[10,0,9],L:[8,-7,-11],W:[.2,.96,.2],E:[1,0,0],N:[.7,-.2,-.5],A:[-3,0,4.6,0],B:[5,0,-4.6,0]},{},C=>{
  const fell='#4d4650',fell2='#8d8088',haut6='#c98084',le='#3b2a22',le2='#5e4230',ka='#3a4a2c',ka2='#1f2a1a',gi='#a8ff4a',ei='#6b7280';
  an(HIP);kug(0,-.4,0,4.8,4.6,5.6,le,{n:9,m:6});for(let i=0;i<8;i++){const a=.62+i/7*(TAU-1.24);an(HIP);orte([cos(a)*4.6,1,sin(a)*5.6],rot(-a,.2,0),()=>{dreh([[-15-(i%3)*1.4,.2,1],[-12.6,.5,2.7],[0,.6,2.2]],{c:i%2?le:le2,n:5});W.GL=.8;for(const y of[-3,-7])kug(.7,y,0,.35,.4,.4,ei,{n:5,m:3})})}
  an(HIP);reifen([0,1.8,0],null,5.2,.8,le2,10,0,TAU,6.2);an(HIP,1);klotz6(5.7,1.8,0);function klotz6(x,y,z){H6.klotz(x,y,z,.5,1.5,1.7,.3,{c:GOLD});W.GL=2;kug(x+.5,y,z,.35,.8,.8,ton(gi,1.2),{n:6,m:4})}
  for(const[z,c]of[[-3.6,'#8a4ad0'],[3.4,gi],[4.9,'#ff8a3a']]){an(HIP,1.0);kug(5.2-Math.abs(z)*.3,-1.4,z,.9,1.3,.9,ton(c,.9),{n:7,m:5});an(HIP);rohr([[5.2-Math.abs(z)*.3,-.2,z],[5.2-Math.abs(z)*.3,.8,z]],[.4,.5],'#c8a070',5)}
  an(HIP,6);rohr([[-4,-1,0],[-10,-6,3],[-16,-9.4,1],[-22,-8,-4],[-25,-2,-5],[-23,4,-2]],[2,1.7,1.4,1.1,.7,.1],haut6,7);for(let i=0;i<5;i++){an(HIP,6);reifen([-6-i*3.4,-3-i*1.5+(i>3?1:0),1.6-(i>2?i-2:0)],rot(0,.7,1.2),1.8-i*.18,.18,ton(haut6,.75),7)}
  an(CH,5);dreh([[-1.4,4.2,5],[4,5,6],[8.6,6,7.4],[11.6,3.8,5]],{c:fell,n:10});an(CH,5);kug(3.6,6.6,0,3.4,4,4.6,fell2,{n:9,m:6});an(CH);H6.schale([[-1.6,4.8,5.6],[4,5.7,6.8],[10,6.4,8]],.55,TAU-.55,{c:le,gl:0,rand:le2,seite:1,n:12,rd:.5});for(const s of S2){an(CH);rohr([[6,10,s*4],[6.6,5,s*3.6],[5.2,-1,s*3.4]],[.9,1.1,.8],le2,5);an(CH,.8);for(const y of[7.6,4.4,1.2])kug(6.8-(7.6-y)*.1,y,s*3.7,.5,.6,.6,GOLD,{n:5,m:3})}
  // Knochenkette
  for(let i=0;i<7;i++){const a=(i-3)*.36;an(CH,.1);orte([cos(a)*7.2-.2,8.4-cos(a)*2.4,sin(a)*7.6],rot(-a,.1,0),()=>{if(i===3){kug(0,-.6,0,1,1.2,1.1,'#e6dcc0',{n:7,m:5});W.GL=0;for(const s of S2)kug(.85,-.5,s*.45,.2,.35,.3,'#120c10',{n:4,m:3})}else rohr([[0,.8,0],[0,-1.4,0]],[.35,.45],'#e6dcc0',4)})}
  // Kapuze liegt auf den Schultern und steht ueber dem Kopf
  an(CH);for(let r=0;r<2;r++)H6.schale([[8.6-r*2,7.6+r*.9,9.8+r*.6],[11.4-r,6.6+r*.6,8.2+r*.5],[13.4,4.4,5.6]],.5+r*.2,TAU-.5-r*.2,{c:r?ka2:ka,gl:0,n:11,innen:false});
  arme(19,{f:.92,arm:le,unter:fell,hand:haut6,hf:1.02,finger:1,kralle:'#e6dcc0',gU:5,gH:6});for(const[a,u,h,s]of AR){an(a,.9);H6.schale([[-3,1.6,1.6],[-1.8,3.8,4],[1.6,4.6,4.8]],0,TAU,{c:ei,rand:GOLD2,niet:GOLD,n:7,np:2,ny:-1,nn:5});for(let i=0;i<3;i++){an(a,.6);zacke([(i-1)*2.4,-2,s*2],[(i-1)*3,-4,s*2.8],[(i-1)*3.4,-6.4,s*2.6],.8,'#d8cdb0',5)}an(u);for(let i=0;i<4;i++)reifen([0,2.4+i*1.5,0],rot(0,.12*(i%2?1:-1),0),2.75,.5,'#b9a98a',9)}
  beine(19,{f:.95,hose:le2,bein:fell2,gS:5});for(const[t,k,f]of BE){an(k,.8);H6.schale([[-1.6,3,3],[1.4,3.3,3.3]],-1.3,1.3,{c:ei,rand:GOLD2,n:5});an(f,6);kug(1.8,-1.2,0,5,1.5,2.4,haut6,{n:9,m:5});for(let i=-1;i<=1;i++)zacke([5,-1.2,i*1.5],[7,-.8,i*1.9],[8.8,-2,i*2.1],.85,'#e6dcc0',5)}
  an(HD);orte([2.6,4.2,0],rot(0,.1,0),()=>{kopf(1.02,{c:fell,c2:fell2,auge:gi})});
  an(HD);orte([.4,5,0],null,()=>{H6.schale([[-5.4,6.4,6.6],[0,7.2,7],[4.6,6.6,6.2],[8,4.2,3.8],[10.4,1,1,-2]],.95,TAU-.95,{c:ka,gl:0,n:11,rand:ka2,seite:1,rd:.55,innen:false})});for(let i=0;i<4;i++){an(HD);orte([-4+i*1.6,8+i*.6,5.2-i*.8],rot(.4,.2,-.4),()=>rohr([[0,0,-.7],[0,0,.7]],.14,'#d8c08a',3))}
  // Krone aus Rattenknochen auf der Kapuze
  an(HD,.1);orte([.4,12,0],rot(0,-.04,0),()=>{reifen([0,0,0],null,4.6,.65,'#d8cdb0',11);for(let i=0;i<7;i++){const a=i/7*TAU;zacke([cos(a)*4.6,0,sin(a)*4.6],[cos(a)*5.4,2.4,sin(a)*5.4],[cos(a)*5.2,5.4+(i%2)*1.8,sin(a)*5.2],.75,'#e6dcc0',5)}});
  // Stab: Knochenfloete mit gruener Pestlaterne
  an(WPN,.1);rohr([[0,-20,0],[0,-8,0],[.5,6,0],[0,18,0]],[1.2,.95,1,1.3],'#d8cdb0',7);for(const y of[-19,18])for(const s of S2)kug(0,y,s*1,1.3,1.6,1.3,'#e6dcc0',{n:7,m:4});an(WPN);for(let i=0;i<5;i++)kug(.95,-6+i*2.6,0,.3,.6,.45,'#1a120c',{n:5,m:3});an(WPN);for(let i=0;i<3;i++)reifen([0,5+i*1.1,0],null,1.3,.4,le2,7);
  an(WPN,.8);rohr([[0,17,0],[2,22,0],[6.6,22.6,0],[8.6,19.6,0]],[.7,.7,.6,.4],ei,5);orte([8.6,12,0],null,()=>{W.GL=.8;H6.klotz(0,6,0,2.4,.7,2.4,.3,{c:ei});dreh([[6.6,2.6],[8.6,.3]],{c:ei,n:4});H6.klotz(0,-.4,0,2.4,.6,2.4,.3,{c:ei});for(const x of S2)for(const z of S2)rohr([[x*1.7,0,z*1.7],[x*1.7,6,z*1.7]],.28,ei,4);W.GL=2;kug(0,2.6,0,1.3,2.2,1.3,ton(gi,1.4),{n:7,m:5});kug(0,3.6,0,.7,1.8,.7,'#f2ffe0',{n:6,m:4})})});
}
