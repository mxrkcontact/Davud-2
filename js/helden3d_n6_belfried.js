// Fallen Thrones - Belfried 1c, Der wandelnde Turm: Figur und Bewegungen. Werkzeug: helden3d_neu6.js. Nur Bild, nie Spielregel. IM BAU, nur mit ?helden6=1
if(H6){const{W,TAU,cos,sin,S2,an,ton,misch,GOLD,GOLD2,AR,BE,zacke,reifen,platte,haut,kette,arme,beine,held,klotz,bewege,zusatz,DICHT,hat,gelenk,klemm,mi,O,ZUS,ORB}=H6,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL,WPN,TAB,rot,orte,dreh,kug,rohr,umhang}=W,WB=W.WB;
 // Glocke: Mund unten bei y=0, Hoehe h, Mundbreite r
 globalThis.glocke6=(h,r,o={})=>{const g=W.K,br=o.c||'#b9802f',pa=o.p||'#4f9a84',P=[[0,1],[.07,1.02],[.13,.9],[.3,.74],[.55,.62],[.76,.57],[.88,.46],[.97,.22],[1,.02]];
  W.GL=.9;dreh(P.map(([y,q])=>[y*h,q*r]),{c:br,n:22,sh:[.72,1.16]});
  W.GL=0;dreh([[.05*h,.93*r],[.5*h,.55*r],[.52*h,.02]],{c:'#1c120c',n:18,auf:1});
  W.GL=1;for(const[y,q,d]of W.fein<.3?[[.05,1.03,.55],[.7,.6,.34]]:[[.05,1.03,.55],[.19,.84,.34],[.24,.8,.24],[.7,.6,.34],[.76,.59,.24]])reifen([0,y*h,0],null,q*r,d*r/10,y<.1?GOLD:GOLD2,22);
  // Gruenspan laeuft herunter
  W.GL=.15;const nR=W.fein<.3?0:W.fein<.6?4:7;for(let i=0;i<nR;i++){const a=i/nR*TAU+.3,l=.18+.16*((i*7)%5)/4;rohr([[cos(a)*r*.6,h*.74,sin(a)*r*.6],[cos(a)*r*.65,h*(.74-l*.6),sin(a)*r*.65],[cos(a)*r*(.6+l*.32),h*(.74-l*1.3),sin(a)*r*(.6+l*.32)]],[r*.085,r*.07,.05],pa,5)}
  // Sprung, aus dem es glueht
  const sp=o.riss||'#7dffd8';W.GL=0;const X=[[.02,-.1],[.14,.06],[.24,-.07],[.36,.09],[.47,-.02],[.58,.08]].map(([y,a])=>{const q=y<.07?1.02:y<.2?.9-(y-.13)*.9:.78-(y-.24)*.34;return[cos(a)*q*r*1.0,y*h,sin(a)*q*r*1.0]});rohr(X,[r*.09,r*.085,r*.075,r*.06,r*.05,.04],'#120b08',5);W.GL=2;rohr(X.map(p=>[p[0]*1.07,p[1],p[2]*1.07]),[r*.045,r*.04,r*.036,r*.03,r*.022,.03],ton(sp,1.35),5);
  // Krone der Glocke und Kloeppel
  W.GL=.9;for(const q of[0,1.57])reifen([0,h*1.03,0],W.mm(rot(q,0,0),rot(0,1.57,0)),r*.2,r*.07,br,9);W.GL=.6;if(o.kl!==false){rohr([[0,h*.6,0],[0,-h*.02,0]],[r*.07,r*.1],'#4a4038',6);kug(0,-h*.05,0,r*.23,r*.23,r*.23,'#6a5c4c',{n:10,m:6})}W.K=g};
 DICHT[17]=[.76,.42];
 held(17,{hh:15,ta:1,ha:24,kh:22,sh:[15.6,11],bm:11,oa:8.6,ua:9.4,hw:4.6,os:6.4,us:6.8,kn:2.8,kl:1,kk:1},
  {H:[0,0,0],y:[-.3,.02,0],c:[-.08,.02,0],n:[0,.04,0],R:[8,-6,14],L:[6,-8,-14],W:[.4,.9,.2],E:[1,0,0],A:[-3,0,5.6,0],B:[4,0,-5.6,0]},{light:{y:[.4,.12,0],c:[.4,.14,0],R:[16,-2,6],W:[.96,.1,-.2]},ult:{c:[0,-.14,0],R:[2,14,14],L:[2,14,-14],W:[0,1,.2]}},function*(C){
  const st='#8b8f98',st2='#676b76',st3='#a9adb3',moos='#5d8a4a',dach='#7a3140',dach2='#54202e',holz='#5a3d26';
  yield;an(HIP,4);dreh([[-4.4,8,8.6],[0,8.4,9]],{c:st2,n:8,e:.55});an(CH,4);dreh([[-1,8.2,8.8],[8.4,7.4,8]],{c:st,n:8,e:.5,sh:[.82,1.05]});
  yield;for(let r=0;r<3;r++)for(let i=0;i<4;i++)for(const q of[0,1,2,3]){if((i+r*2+q)%(W.fein<.3?12:W.fein<.6?6:3))continue;const z=(i-1.5)*3.6+(r%2?1:-.6);an(CH,4);orte([0,1.2+r*2.7,0],rot(q*1.5708,0,0),()=>klotz(7.4-r*.24,0,z*.86,.7,1,1.5,.25,{c:(i+q)%2?st3:st2}))}
  yield;an(CH,4);dreh([[8.4,8.9,9.4],[10,8.9,9.4]],{c:st3,n:8,e:.5});for(const x of S2)for(const z of S2){dreh([[10,1.8,1.8,x*5.6,z*6.1],[20.4,1.6,1.6,x*5.6,z*6.1]],{c:st,n:6});kug(x*5.6,20.4,z*6.1,2.1,.9,2.1,st3,{n:6,m:3})}
  yield;an(CH);kug(-3.6,15,0,1.6,5.4,5.2,'#15121a',{n:8,m:5,e:.6});orte([0,10.8,0],null,()=>glocke6(8.6,5.2,{}));an(CH,4);dreh([[20.6,8.7,9.2],[22.6,8.9,9.4]],{c:st3,n:8,e:.5});
  // Dach als spitzer Hut, Fenster als Augen
  yield;an(HD,4);dreh([[-1.4,7.6,8],[5.4,7,7.4]],{c:st,n:8,e:.55});for(const s of S2){orte([6.9,2.4,s*2.9],null,()=>{W.GL=0;kug(0,0,0,.6,2,1.7,'#120d14',{n:9,m:6});W.GL=2;kug(.35,-.2,0,.5,1.4,1.1,ton('#7dffd8',1.5),{n:8,m:5});W.GL=0});an(HD);rohr([[7.7,5.2,s*.9],[7.8,4.6,s*2.8],[7,5.4,s*5]],[.8,.95,.5],st3,5)}
  yield;an(HD);rohr([[7.5,-1,-2.6],[7.9,-.2,0],[7.5,-1,2.6]],[.5,.7,.5],'#120d14',5);dreh([[4.6,10.8,11.2],[6,10,10.4],[13,5.4,5.6],[22,1.4,1.4],[24,.3,.3]],{c:dach,n:8,e:.62,sh:[.72,1.2]});for(let r=0;r<4;r++)for(let i=0;i<8;i++){if(W.fein<.6&&(i+r)%2)continue;const a=(i+r*.5)/8*TAU,q=[9.7,8.2,6.4,4.6][r];an(HD);orte([cos(a)*q,[7,9.6,12.2,14.8][r],sin(a)*q*1.03],rot(-a,-.55,0),()=>platte([[-1.6+r*.2,-1.4],[1.6-r*.2,-1.4],[1.5-r*.2,1.3],[-1.5+r*.2,1.3]],.8,(i+r)%2?dach2:'#9a4252'))}
  yield;an(HD,1);rohr([[0,23,0],[0,30,0]],.5,GOLD,6);orte([0,29,0],rot(.5,0,0),()=>platte([[-5,-.4],[-2,1.6],[1,1.2],[2,3.6],[3.4,3.8],[4.8,2.6],[3.4,2],[2.4,-1]],.7,GOLD));
  yield;an(CH);for(const[x,y,z,r]of[[7,1,5,1.8],[6.6,8.6,-6,2],[-6,3,6,2.2],[5,10.4,7,1.5]])kug(x,y,z,r,r*.8,r,moos,{n:7,m:4});rohr([[7.6,8,5.6],[8.2,4,5],[7.9,1,6]],[.5,.45,.1],moos,5);
  yield;arme(17,{f:1.45,arm:st2,unter:st,hand:st3,hf:1.6,finger:1,gA:4,gU:4,gH:4});for(const[a,u]of AR){an(a,4);kug(0,-.4,0,5.4,4.8,5.4,st,{n:7,m:5,e:.7});kug(1,-3.6,1,3.4,1.6,3.4,moos,{n:8,m:4});an(u,.6);for(const y of[2,6.6])reifen([0,y,0],null,4.6,.6,'#4a4f5c',8)}
  yield;beine(17,{f:1.4,hose:st2,bein:st,fuss:st2,ff:1.4,gT:4,gS:4,gF:4});
  yield;an(WPN);dreh([[-13,1.4],[20,1.6]],{c:holz,n:7,e:.7});an(WPN,.9);orte([0,20,0],null,()=>{rohr([[0,0,0],[0,5,0],[4,8,0],[8,6,0],[8,3,0]],[1.2,1.1,1,.9,.8],'#4a4f5c',7);orte([8,-5.6,0],null,()=>glocke6(8,5,{}))})
 });
 // ---------- Bewegungen: schwerer Glockenhammer von oben, dann quer. Die Ultimate laeutet den ganzen Turm
 bewege(17,{aus:{H:[-2.4,-1,0],y:[-.6,-.1,0],c:[-.5,-.14,0],n:[.3,-.1,0],R:[-3,15,13],L:[9,-1,-13],W:[-.5,.85,.1],s:[.96,0,0]},hit:{H:[4,-2.6,0],y:[.35,.26,0],c:[.35,.2,0],R:[15,-5,4],L:[1,-7,-15],W:[.92,-.36,0],s:[1.03,0,0]},
  aus2:{H:[-1.6,-1.6,0],y:[.7,0,0],c:[.55,0,0],n:[-.4,0,0],R:[7,3,-8],L:[3,-5,-15],W:[-.1,.55,-.8],s:[.97,0,0]},hit2:{H:[3.4,-2,0],y:[-.45,.12,0],c:[-.4,.1,0],n:[.3,0,0],R:[12,-2,16],L:[4,-4,-14],W:[.6,-.05,.8],s:[1.02,0,0]},
  sa:{H:[-1,-1,0],c:[0,-.22,0],n:[0,-.3,0],R:[1,15,11],L:[3,15,-11],W:[-.3,.95,0],s:[.96,0,0]},sb:{H:[3,-4,0],y:[0,.24,0],c:[0,.2,0],R:[14,-8,6],L:[14,-4,-8],W:[.7,-.6,.1],s:[.95,0,0]},
  ua:{H:[0,-3,0],y:[0,.2,0],c:[0,.16,0],R:[8,-8,8],L:[8,-8,-8],W:[.5,.6,.3],s:[.92,0,0]},ult:{H:[0,0,0],c:[0,-.14,0],n:[0,-.2,0],R:[2,15,14],L:[2,15,-14],W:[0,1,.2]},
  dash:{H:[3,-3.4,0],y:[-.5,.4,0],c:[-.2,.16,0],R:[-4,0,15],L:[11,-2,-10],W:[-.7,.5,.4]},traur:{H:[-1,-3,0],y:[0,.26,0],c:[0,.2,0],n:[0,.4,0],R:[10,-9,9],L:[6,-9,-13]}},{g:6.4,h:3.4,b:5.2,watschel:.09,ruettel:1,takt:.04});
}
