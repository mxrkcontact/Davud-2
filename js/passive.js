// Fallen Thrones - Passive in Wellen und 3 gegen 3 (das Duell hat seine eigenen in duell.js)
// Hier stehen nur die sechs, die frueher allein im Duell wirkten: Morvak, Vorgath, Kael, Lyra, Seraphine, Zephira.
// Felder am Helden: pvS Bilder bis zur naechsten Wirkung (Morvak, Seraphine), pvF Restbilder Schweben oder Rueckenwind,
//   pv Anzeige fuer alle Geraete (haengt als d.pv an beiden Schnappschuessen): Morvak 1 = Schild bereit, Seraphine/Zephira = pvF
const PASSIV=(()=>{
 // Stellwerte je Spielart: w Wellen, a 3 gegen 3
 const PW={schild:{w:540,a:900},                         // Morvak: Bilder, bis der Schild wieder einen Treffer faengt
  zorn:{w:1.2,a:1.12,ab:.35},                            // Vorgath: Schaden unter 35% Leben
  schatten:{w:38,a:4,inv:26},                            // Kael: Schaden, wenn der Dash durch einen Gegner geht (mal Staerke des Helden), inv: in den Wellen trifft ihn danach kurz nichts
  blut:{w:.008,a:.03},                                    // Lyra: so viel vom Schaden wird Leben
  schweb:{w:600,a:840,t:90},                             // Seraphine: Pause bis zum naechsten Schweben, t Dauer
  wind:{n:4,t:50,w:1.22,a:1.12}};                        // Zephira: Bilder laenger im Dash, danach t Bilder Rueckenwind
 const IN=()=>Wv&&Wv.P&&(scene==='waves'||scene==='arena'||NET.role==='host'),k=o=>Wv.arena?o.a:o.w,da=p=>p&&p.st&&!p.down&&!p.gone;
 const BODEN=new Set(['slam','gf_feuer','bp_feld','bp_bahn','bp_spalt','bp_ring','bp_netz','bp_komet','bp_ei','bp_strudel','waechter','root','trap','thorns','crack','glut','gift','smoke','a_gift','a_wurz','a_spalt','a_riss','a_siegel','a_mgift','a_mlava','a_mriss','a_mkomet']);   // a_m...: Boden der SURVIVAL-Monster
 const traegt=p=>!!(Wv.prin&&Wv.prin.some(q=>q.car===p.slot));
 const zornig=p=>p.ci===2&&!p.down&&p.hp>0&&p.hp<p.maxhp*PW.zorn.ab;

 // ---------------------------------------------------------- WIRKUNG (nur Host und Solo)
 const h0=hurtP;hurtP=function(p,dmg,src){
  if(da(p)&&!(p.inv>0)&&!AUFTRITT.zu()){
   if(p.ci===0&&!(p.pvS>0)&&dmg>=3){p.pvS=k(PW.schild);p.inv=14;ev({k:'num',x:p.x,y:p.y-58,v:'ABGEFANGEN',c:'#9fd0ff'});ev({k:'pvschild',s:p.slot,x:r1(p.x),y:r1(p.y)});ev({k:'sfx',s:'block'});return}
   if(p.ci===7&&BODEN.has(GEFAHR||PJ&&PJ.t||'')){if(p.pvF>0)return;if(!(p.pvS>0)){p.pvS=k(PW.schweb);p.pvF=PW.schweb.t;p.pvB=p.stun||0;ev({k:'num',x:p.x,y:p.y-66,v:'SCHWEBT',c:'#e8f0ff'});ev({k:'puff',x:p.x,y:p.y-8,c:'#ffffff',n:14});ev({k:'sfx',s:'magic'});return}}}
  h0(p,dmg,src)};
 const zorn=(p,o)=>p&&p.st&&zornig(p)&&!(o&&o.pvz)?Object.assign({},o,{mul:(o&&o.mul||1)*k(PW.zorn),pvz:1}):o;
 const saugt=(p,m,d)=>{if(!(d>0)||!p||p.ci!==6||!da(p)||p.hp>=p.maxhp||Wv.arena&&!m.isHero&&!m.isComp)return;p.hp=Math.min(p.maxhp,p.hp+d*k(PW.blut));if(!(p.pvT>Wv.frame)){p.pvT=Wv.frame+24;ev({k:'heal',x:p.x,y:p.y-26,c:'#ff4060'})}};
 const m0=hitMon;hitMon=function(p,m,base,o){if(Wv&&Wv.arena)return m0(p,m,base,o);const d=m0(p,m,base,zorn(p,o));saugt(p,m,d);return d};
 const a0=hitArena;hitArena=function(p,m,base,o){const d=a0(p,m,base,zorn(p,o));saugt(p,m,d);return d};
 // Kael: jeder Dash trifft jeden Gegner im Weg einmal
 function schnitt(p){if(p.pvD!==p.dT){p.pvD=p.dT;p.pvH=[]}if(Wv.arena&&traegt(p))return;
  for(const m of Wv.M){if(m.act==='die'||m.down||m.isCrate||m.isTw||m.isWall||m.isBar||p.pvH.includes(m.id)||dist(p,m)>MT[m.t].r+15)continue;p.pvH.push(m.id);if(!Wv.arena)p.inv=Math.max(p.inv,PW.schatten.inv);
   if(hitMon(p,m,k(PW.schatten)*CHARS[3].str,{chain:true,kb:Wv.arena?0:2,col:'#c08aff',ur:'p'})){ev({k:'puff',x:m.x,y:m.y-18,c:'#7038b0',n:8});ev({k:'spark',x:m.x,y:m.y-20,c:'#d8b0ff'});if(p.pvH.length===1)ev({k:'sfx',s:'hit',w:3,x:r1(m.x),y:r1(m.y)})}}}
 const u0=updWP;updWP=function(p,inp){const c=p.ci;if(p.down||p.gone||![0,2,3,6,7,10].includes(c)){p.pv=p.pvF=0;return u0(p,inp)}
  if(Wv.phase==='fight'&&p.pvS>0)p.pvS--;if(p.pvF>0)p.pvF--;
  if(c===10){const wind=p.pvF>0&&!(p.dash>0),st=p.st,f=k(PW.wind),a=st.spd,b=st.spd=wind?a*f:a;try{u0(p,inp)}finally{if(wind)st.spd=st.spd===b?a:st.spd/f}
   if(p.dash>0&&p.pvD!==p.dT){p.pvD=p.dT;p.dash+=PW.wind.n;p.inv=Math.max(p.inv,(Wv.arena?14+AH.DASHT:14)+PW.wind.n);ev({k:'puff',x:p.x,y:p.y-10,c:'#e0f8ff',n:10})}if(p.dash>0)p.pvF=PW.wind.t+1}
  else{u0(p,inp);if(c===3&&p.act==='dash'&&!p.rush&&!p.luft&&!p.down)schnitt(p)}
  p.pv=c===0?p.pvS>0?0:1:c===7||c===10?p.pvF|0:0};
 // Wurzeln und Fallen halten im 3 gegen 3 auch fest: wer gerade losschwebt, bleibt frei
 const w0=updWProj;updWProj=function(){w0();for(const p of Wv.P)if(p&&p.pvB!==undefined){if(p.stun>p.pvB)p.stun=p.pvB;p.pvB=undefined}};

 // ---------------------------------------------------------- ONLINE
 const s0=sendAll;sendAll=function(o){if(o&&(o.t==='ws'||o.t==='as')&&Wv&&Wv.P&&Wv.P.some(p=>p&&p.pv>0))o.pv=Wv.P.map(p=>p&&p.pv|0);return s0(o)};
 const lies=d=>{if(Wv&&Wv.P)Wv.P.forEach((p,i)=>{if(p)p.pv=d.pv&&d.pv[i]||0})};
 const g0=applyWaveSnap;applyWaveSnap=function(d){g0(d);lies(d)};const g1=applyArenaSnap;applyArenaSnap=function(d){g1(d);lies(d)};
 const BL=[];EREIGNIS.pvschild=e=>{BL[e.s]=tick};                   // Aufblitzen des Schildes

 // ---------------------------------------------------------- BILD (arena3d.js ruft boden und hoch selbst auf)
 const blitz=p=>p.ci===0&&tick-(BL[p.slot]??-99)<16&&tick>=(BL[p.slot]??0);
 const an=p=>!p.down&&(p.pv>0||blitz(p)||zornig(p)||p.ci===3&&p.act==='dash');
 const hub=p=>p.ci===7&&p.pv>0&&!p.down?11*Math.min(1,p.pv/14,(PW.schweb.t+2-p.pv)/8):0;
 function boden(p){const x=p.x,y=p.y+1;ctx.save();
  if(p.ci===2&&zornig(p)){ctx.globalAlpha=.28+.14*Math.sin(tick*.25);ell(ctx,x,y,19,8,'#ff2a18')}
  else if(p.ci===7&&p.pv>0){ctx.globalAlpha=.5;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.2;for(let i=0;i<2;i++){const u=(tick*.03+i*.5)%1;ctx.globalAlpha=.6*(1-u);ctx.beginPath();ctx.ellipse(x,y,8+u*12,(8+u*12)*.4,0,0,7);ctx.stroke()}}
  else if(p.ci===10&&p.pv>0){ctx.strokeStyle='#c8f4ff';ctx.lineWidth=1.4;ctx.globalAlpha=Math.min(1,p.pv/20)*.8;for(let i=0;i<3;i++){const a=tick*.2+i*2.1;ctx.beginPath();ctx.ellipse(x,y,13+i*2,5.4+i,0,a,a+1.3);ctx.stroke()}}ctx.restore()}
 const wappen=(x,y,s,c,r)=>{const P=q=>[{x:x-5*q,y:y-5.5*q},{x:x+5*q,y:y-5.5*q},{x:x+4.6*q,y:y+1.2*q},{x,y:y+6.4*q},{x:x-4.6*q,y:y+1.2*q}];poly(ctx,P(s*1.25),r);poly(ctx,P(s),c);ctx.fillStyle='#fff';ctx.fillRect(x-.7*s,y-4*s,1.4*s,7.4*s);ctx.fillRect(x-3*s,y-2*s,6*s,1.4*s)};
 function hoch(p){const x=p.x,y=p.y,h=40*(CHARS[p.ci].scale||1);ctx.save();
  if(p.ci===0){const b=blitz(p)?1-(tick-BL[p.slot])/16:0;if(b>0){ctx.globalAlpha=b;hdGlow(x,y-h*.5,34,'140,200,255',.8*b,1);wappen(x,y-h*.5,2.6+(1-b)*1.6,'#4a8ad8','#e8f6ff')}
   else if(p.pv>0){const a=tick*.035,z=Math.sin(a);ctx.globalAlpha=z>0?.95:.5;wappen(x+Math.cos(a)*15,y-h*.45+z*3,.62,'#4a8ad8','#dcefff')}}
  else if(p.ci===2&&zornig(p))for(let i=0;i<4;i++){const u=(tick*.035+i*.25)%1,X=x+(i-1.5)*7+Math.sin(tick*.2+i)*1.5,Y=y-6-u*h;ctx.globalAlpha=(1-u)*.9;poly(ctx,[{x:X-2.2,y:Y+3},{x:X,y:Y-4},{x:X+2.2,y:Y+3}],i%2?'#ff3a1a':'#ffb040')}
  else if(p.ci===3&&p.act==='dash'){const d=(p.f||1)*(p.dashD<0?-1:1);for(let i=1;i<5;i++){ctx.globalAlpha=.34-i*.06;ell(ctx,x-d*i*9,y-h*.45,6.5-i*.6,h*.42-i*1.5,i%2?'#4a2a80':'#1e1030')}}
  else if(p.ci===7&&p.pv>0)for(let i=0;i<5;i++){const u=(tick*.022+i*.2)%1;ctx.globalAlpha=Math.sin(u*3.14)*.9;ell(ctx,x+Math.sin(u*6+i*2)*12,y-4-(1-u)*h*.7,2.6,1.2,'#ffffff')}
  else if(p.ci===10&&p.pv>0){ctx.strokeStyle='#e4fbff';ctx.lineWidth=1.2;const d=p.f||1;for(let i=0;i<3;i++){const u=(tick*.06+i*.33)%1;ctx.globalAlpha=(1-u)*.8;ctx.beginPath();ctx.moveTo(x-d*(8+u*14),y-8-i*10);ctx.lineTo(x-d*(18+u*18),y-8-i*10);ctx.stroke()}}
  ctx.restore()}
 const d0=drawWPlayer;drawWPlayer=function(p){const a=an(p)&&!A3D.on,z=a?hub(p):0;if(a)boden(p);if(z){ctx.save();ctx.translate(0,-z);try{d0(p)}finally{ctx.restore()}}else d0(p);if(a)hoch(p)};
 return{PW,an,boden,hoch,hub,zornig}})();
