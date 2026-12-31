// Fallen Thrones - LETZTER SCHLAG in 3D, Szenen Teil d (N41, Chat SCHLAG): 13 Rimor, 14 Nell, 16 Eskaron (Thron und zu Fuss). Aufbau einer Szene: Kopf von schlag3d.js
// =====================================================================================
if(typeof SCHLAG3D!=='undefined'&&SCHLAG3D.geht()&&typeof H3F!=='undefined'&&H3F&&H3F.BAU&&H3F.BAU.kopf)(()=>{
 const{HELD,stelle,welt,brust,ton,beben,knall,einmal,KAM,M,WS}=SCHLAG3D,{st,klemm}=SCHLAG,{ball,spane,brocken,bogen,stern,decke,modell,rn,ERDE,STEIN}=FX3.W,{bahn,plus,huegel}=BWG,BAU=H3F.BAU,TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,V0=[1,.5,.3,0,0,0];
 const staub=(o,n,v,c)=>FX3.staub(o.X,o.y,o.Z,n,c||ERDE(),v),ring=(o,r,c,l=14)=>bogen(1,o.X,o.y+1.5,o.Z,{w:PI,r0:5,r1:r,l,c}),boss=(L,h=0)=>[L.b.x,L.b.z+h,L.b.y*1.25],kamera=L=>Math.atan2(L.T[1],L.T[0]),riesig=L=>{const m=Wv.al.find(m=>m&&m.boss&&!m.mini&&Math.hypot(m.x-L.b.x,m.y-L.b.y)<60);return m&&m.art==='kraken'?46:8};   // hinter dem Kraken muss der Schatten hoeher stehen, sonst sieht man nur die Hoerner

 // ============================================================ 13 RIMOR: schleudert seinen Kopf. Der waechst zum Riesen, umkreist den Boss, starrt ihn an und kracht auf ihn herunter
 {const kopf=modell(BAU.kopf,3,{rand:.09}),augen=modell(()=>{const H=H3N.W;H.GL=2;for(const s of[-1,1])H.kug(3.75,.5,s*1.5,.5,.72,.74,'#7affc8',{n:8,m:5})},3,{rand:.01,schatten:false}),
   DU={H:[-1,-2.4,0],y:[-.2,.1,0],c:[-.2,.1,0],R:[-2,12,8],L:[6,-2,-12],A:[-5,0,6,0],B:[4.6,0,-5.4,0],s:[.96,0,0]},
   WU={H:[5,-3.4,0],y:[.5,.3,0],c:[.6,.26,0],R:[16,5,0],L:[-4,1,-13],A:[-8,0,6,.8],B:[9,0,-5.4,0],s:[1.04,0,0]},
   LE={H:[0,.2,0],y:[-.2,-.04,0],c:[-.1,-.1,0],R:[12,9,4],L:[12,9,-4],A:[-3.4,0,6.4,0],B:[3.6,0,-6,0],s:[1.05,0,0]},
   HB={H:[-1,1,0],y:[0,-.2,0],c:[0,-.26,0],R:[1,17,7],L:[1,17,-7],A:[-3,0,6.4,0],B:[3,0,-6,0],s:[1.1,0,0]},
   DN={H:[4,-5.6,0],y:[0,.4,0],c:[0,.3,0],R:[14,-6,6],L:[14,-6,-6],A:[-7,0,6.4,.5],B:[7.4,0,-6,0],s:[.84,0,0]},
   FA={H:[0,-1,0],y:[-.1,.02,0],c:[-.1,-.02,0],R:[12,8,6],L:[11,3,-8],A:[-3,0,6.2,0],B:[3,0,-6,0]},
   ST={H:[0,.4,0],y:[-.1,-.06,0],c:[-.06,-.12,0],R:[9,7,9],L:[3,-5,-11],A:[-2.6,0,6.2,0],B:[3,0,-6,0],s:[1.05,0,0]},GE=['#e0fff0','#7affc8','#2a8a64'];
  // Weg des Kopfes [seitlich, vorn, hoch, Groesse]: fliegt los, einmal hinten herum, haelt ueber dem Boss, faellt, springt ab und zurueck in die Faust
  const HAND=[84,26,30];
  const weg=(t,L)=>{if(t<20)return null;if(t<46){const u=(t-20)/26,a=.3+u*(TAU+1.2),r=88*(1-.86*st(t,34,46)),g=1+7*st(t,20,44);return[cos(a)*r,sin(a)*r*.8,30+100*st(t,24,46),g]}
   if(t<60)return[12,20,130+3*sin(t*.4),8+.3*sin(t*.3)];if(t<68){const u=(t-60)/8;return[12-12*u,20-10*u,130+16*sin(u*PI*.5)*(1-u)-112*u*u*u,8]}
   if(t<74)return[0,10,18,8];const u=klemm((t-74)/18,0,1),k=st(t,74,92);return[HAND[0]*k,10+(HAND[1]-10)*k,18+(HAND[2]-18)*k+60*sin(u*PI),8-7*k]};
  HELD[13]={H:68,E:117,hiebe:[27,36,68],kx:14,zoom:.76,kh:t=>38*st(t,26,46)*(1-st(t,60,70)),ohne:t=>t>=20&&t<92?'a_kopf':null,
   weg:[[0,92,26,0],[12,98,26,0],[117,98,26,0]],
   pose({t,P,I}){let Z=bahn([[0,I],[6,P(DU)],[15,P(DU)],[20,P(WU),'x'],[29,P(WU)],[40,P(LE)],[52,P(LE)],[60,P(HB)],[63,P(HB)],[68,P(DN),'x'],[78,P(DN)],[86,P(FA)],[92,plus(P(FA),{H:[-2,-1.4,0],R:[-4,-2,0]}),'x'],[101,P(ST)],[117,P(ST)]],t,V0);
    if(t<20){const a=t*.62,u=st(t,2,8);Z=plus(Z,{R:[4*cos(a)*u,1*u,5*sin(a)*u],H:[-1*cos(a)*u,0,-1.2*sin(a)*u]})}if(t>30&&t<60)Z=plus(Z,{R:[0,1.4*sin(t*.5),0],L:[0,-1.4*sin(t*.5),0]});if(t>101)Z=plus(Z,{R:[0,1*Math.max(0,sin(t*.5)),0]});return Z},
   fx:[[8,()=>ton('swing')],[20,L=>{const o=stelle(L,20);ton('dash');ton('h8s');stern(o.X,o.y+44,o.Z,30,'#7affc8',9);staub(o,8,1.2)}],
    ...[27,36].map((t,i)=>[t,L=>{const b=brust(L,28+i*18);ton('hit');beben(4);stern(b[0],b[1],b[2],34,'#7affc8',9);spane(b[0],b[1],b[2],10,GE,3.8)}]),
    [47,L=>{ton('lachen');const q=welt(L,12,20,130);decke(2,...boss(L,1.5),{r:66,g:8,l:26,aus:6,c:'#7affc8',c2:'#0c4a34'});stern(q.X,q.y,q.Z,54,'#7affc8',9);for(let i=0;i<3;i++)bogen(1,q.X,q.y-10,q.Z,{w:PI,r0:20,r1:60+i*24,l:12+i*5,c:'#7affc8',c2:WS})}],
    [61,()=>ton('swing')],[68,L=>{ton('h8u');ton('storm');knall(L,'#5affb8','#1f8a64',{f:GE,v:17});const b=boss(L);for(let i=0;i<12;i++){const a=i/12*TAU,r=rn(54,70),s=rn(.6,1);M.zacke.lass(b[0]+cos(a)*r,b[1]-20,b[2]+sin(a)*r,{l:42,a:-a,n:-.32,s,c:i%2?STEIN():'#3a8a6c',je(q,u){q.y=b[1]-24*s+24*s*Math.min(1,q.t/5)*(u>.7?1-(u-.7)/.3:1)}})}}],
    [75,()=>ton('jump')],[92,L=>{const o=stelle(L,92);ton('block');stern(o.X,o.y+36,o.Z,20,'#7affc8',8);ring(o,34,'#7affc8')}],[103,()=>ton('lachen')]],
   bild(L,o){const t=L.t;if(t<20||t>=92)return;const w=weg(t,L),q=welt(L,w[0],w[1],w[2]),d=t<44?-(t-20)*.62:t<74?0:(t-74)/18*TAU,z=huegel(t,68,74);const wie={a:kamera(L)+(t<44?d:0),n:t<44?0:t<74?(t<60?-.12:-.12-.3*st(t,60,68)):-d,s:[w[3]*(1+.12*z),w[3]*(1-.22*z),w[3]*(1+.12*z)]};kopf.zeig(q.X,q.y,q.Z,wie);augen.zeig(q.X,q.y,q.Z,wie);
    if(!einmal(L,'f'))return;const r=w[3]*4;for(let i=0;i<3;i++){const a=rn(0,TAU);ball(q.X+cos(a)*r,q.y+rn(-r,r),q.Z+sin(a)*r,rn(1.6,2+w[3]*.4),GE[i],{vy:.8,l:18})}
    if(t>49&&t<60)for(const s of[-1,1]){const e=[q.X+L.R[0]*s*13+L.T[0]*30,q.y-4,q.Z+L.R[1]*s*13+L.T[1]*30],b=brust(L,24);for(let i=0;i<2;i++){const u=rn(0,1);ball(e[0]+(b[0]-e[0])*u,e[1]+(b[1]-e[1])*u,e[2]+(b[2]+20-e[2])*u,rn(2,3.4),i?WS:'#7affc8',{vy:0,l:7})}}}}}

 // ============================================================ 14 NELL: pustet die Laterne aus. Ihr Schatten steht riesig hinter dem Boss auf und schlaegt die Krallen ueber ihm zusammen
 {const monster=modell(BAU.monster,2,{rand:.3}),arm=modell(BAU.arm,4,{rand:.3}),Z2=[0,0,.05],
   AN={H:[-.4,-1.2,0],y:[0,.14,0],c:[0,.1,0],n:[0,-.16,0],R:[5.4,2,1.6],L:[4,-1,-2],W:[.1,1,0],E:[1,0,0],N:Z2,A:[-1,0,1.6,.1],B:[1,0,-1.6,0],s:[.96,0,0]},
   LU={H:[-1,.2,0],y:[0,-.14,0],c:[0,-.2,0],n:[0,-.3,0],R:[6.6,3.4,1.4],L:[1,1,-5.6],W:[.1,1,0],E:[1,0,0],N:Z2,A:[-1.4,0,1.8,0],B:[1.4,0,-1.8,0],s:[1.1,0,0]},
   PU={H:[1.8,-1.4,0],y:[0,.34,0],c:[0,.24,0],n:[0,-.1,0],R:[7.4,2.6,1],L:[-2,1,-5.4],W:[.1,1,0],E:[1,0,0],N:Z2,A:[-2.6,0,1.9,.5],B:[2.8,0,-1.8,0],s:[.94,0,0]},
   ZE={H:[.6,-.4,0],y:[-.3,.06,0],c:[-.3,0,0],n:[.36,-.2,0],R:[0,-2,6.4],L:[8.4,4.6,-1.6],W:[-.1,1,.3],E:[1,0,0],N:Z2,A:[-2,0,1.9,.1],B:[2.4,0,-1.8,0],s:[1.03,0,0]},
   HO={H:[0,.8,0],y:[0,-.12,0],c:[0,-.2,0],n:[0,-.34,0],R:[1,8,5],L:[1,8,-5],W:[0,1,.2],E:[1,0,0],N:Z2,A:[-1.4,0,1.8,.7],B:[1.4,0,-1.8,.7],s:[1.12,0,.8]},
   KL={H:[1.8,-2.4,0],y:[0,.34,0],c:[0,.2,0],n:[0,-.34,0],R:[7.4,1,1.4],L:[7.4,1,-1.4],W:[.4,.9,0],E:[1,0,0],N:Z2,A:[-2.6,0,2,.4],B:[2.6,0,-1.9,0],s:[.86,0,0]},
   FR={H:[0,.4,0],y:[0,-.08,0],c:[0,-.12,0],n:[0,-.26,0],R:[1,7,5.6],L:[1,7,-5.6],W:[0,1,.2],E:[1,0,0],N:Z2,A:[-1,.6,1.8,.2],B:[1,.6,-1.8,.2],s:[1.05,0,0]},LI=['#b77aff','#3a2458','#16101f'],G=3.3;
  const hoch=t=>-150+150*(1-Math.pow(1-klemm((t-28)/16,0,1),2.4))-170*Math.pow(klemm((t-86)/14,0,1),2);
  HELD[14]={H:68,E:117,hiebe:[68],kx:12,zoom:.72,kh:t=>36*st(t,26,44)*(1-st(t,88,104)),ohne:t=>t>=22&&t<103?'a_riese':null,
   weg:[[0,92,28,0],[10,94,28,0],[117,94,28,0]],dreh:(t,L)=>.75*KAM(L)*st(t,96,103),
   pose({t,P,I}){let Z=bahn([[0,I],[7,P(AN)],[12,P(AN)],[18,P(LU)],[21,P(PU),'x'],[29,P(PU)],[37,P(ZE)],[52,P(ZE)],[60,P(HO)],[64,P(HO)],[68,P(KL),'x'],[82,P(KL)],[96,P(FR)],[117,P(FR)]],t,V0);
    if(t>94){const h=Math.abs(sin((t-94)*.26)),u=st(t,94,98);Z=plus(Z,{s:[-.05*(1-h)*u,0,5*h*u],L:[0,0,-1.4*sin(t*.5)*u],R:[0,0,1.2*sin(t*.5)*u]})}if(t<12)Z=plus(Z,{H:[0,0,.2*sin(t*2)]});return Z},
   fx:[[2,()=>ton('charge')],[21,L=>{const o=stelle(L,21);ton('dash');for(let i=0;i<10;i++)ball(o.X+rn(-6,6),o.y+rn(10,26),o.Z+rn(-6,6),rn(2,4.4),i%2?'#ffd86a':'#5a4a70',{vy:.7,l:24});decke(3,o.X,o.y+1,o.Z,{r:40,g:6,l:34,aus:14,c:'#2c2140',c2:'#0a0610'})}],
    [25,L=>{const q=welt(L,0,-46,0);decke(3,q.X,q.y+1.1,q.Z,{r:120,g:12,l:84,aus:16,c:'#2c2140',c2:'#0a0610'});decke(1,q.X,q.y+1.3,q.Z,{r:64,g:12,l:78,aus:14,c:'#a77aff',c2:'#0a0610'});ton('h5s');beben(5)}],
    [40,()=>{ton('s_grollen');beben(6)}],[46,()=>ton('lachen')],[64,()=>ton('swing')],
    [68,L=>{ton('storm');ton('finalhit');knall(L,'#b77aff','#4a2a80',{f:['#ffffff','#b77aff','#5a3a90'],h:40,v:17});const b=brust(L,44),a=Math.atan2(L.R[1],L.R[0]);for(const s of[-1,1])for(let i=0;i<4;i++)M.schnitt.lass(b[0]+L.R[0]*s*(i-1.5)*9,b[1]+(i-1.5)*7,b[2]+12,{l:18+i*2,a,n:s*.75,s:[30,4,4],c:i%2?WS:'#c79aff',je(q,u){const w=4.6*(1-u*u);q.s=[40+44*Math.min(1,u*4),w,w]}})}],
    [88,()=>ton('magic')],[103,L=>{const o=stelle(L,103);ton('perfect');stern(o.X,o.y+30,o.Z,14,'#ffd86a',9)}]],
   bild(L,o){const t=L.t;if(t>27&&t<101){const h=hoch(t)+riesig(L)*st(t,28,44)*(1-st(t,86,100)),v=-58,q=welt(L,0,v,0),a=kamera(L),au=st(t,46,60),zu=Math.pow(klemm((t-63)/5,0,1),2),w=.05*sin(t*.12),v2=18*zu,X=q.X+L.T[0]*v2,Z=q.Z+L.T[1]*v2,y=q.y+h-8*zu+3*sin(t*.1);
     monster.zeig(X,y,Z,{a:a+w,n:-.02-.3*zu,s:G});for(const s of[-1,1]){const x=11.5*G,f=6*G;arm.zeig(X+L.R[0]*s*x+L.T[0]*f*(.4+zu),y+22*G-6*zu,Z+L.R[1]*s*x+L.T[1]*f*(.4+zu),{a:a-s*(.1+.75*zu)*1,n:.35+2.1*au*(1-zu)+.55*zu,r:s*(-.24*(1-zu)-.2*au*(1-zu)),s:[G*1.15,G*1.15,G*1.15]})}}
    if(!einmal(L,'f'))return;if(t>26&&t<100)for(let i=0;i<4;i++){const q=welt(L,rn(-66,66),-56+rn(-14,18),0);ball(q.X,q.y+rn(0,10),q.Z,rn(4,9),LI[i%3],{vy:rn(.6,2),l:26})}}}}

 // ============================================================ 16 ESKARON: drei Faustschlaege sperren den Boss in Obsidian, eine riesige Krone senkt sich herab, KNIET NIEDER
 {const krone=modell(()=>{const H=H3N.W,gold='#f2ac26';H.GL=2;H.dreh([[0,24,24],[3,25,25],[12,24,24],[15,25,25]],{c:gold,n:20,auf:1,sh:[.72,1.12]});H.dreh([[12,22,22],[3,22,22]],{c:'#8a5a14',n:20,auf:1});for(let i=0;i<8;i++){const a=i/8*TAU,k=i%2?10:19;H.GL=2;H.rohr([[cos(a)*24,12,sin(a)*24],[cos(a)*25.6,14+k*.6,sin(a)*25.6],[cos(a)*26.6,14+k,sin(a)*26.6]],[5.4,3.2,.2],gold,5);H.kug(cos(a)*26.6,15+k,sin(a)*26.6,2,2,2,gold,{n:7,m:5});H.GL=2;H.kug(cos(a)*25,7.4,sin(a)*25,i%2?2:3,i%2?2:3.2,i%2?2:3,i%2?'#ffffff':'#b46aff',{n:7,m:5})}},2,{rand:.6}),
   DO=[[20,54,30],[30,46,44],[40,38,62]],EC=['#ffffff','#c88aff','#5a2aa0'];
  const T={DU:{H:[-2,.8,0],y:[0,-.12,0],c:[0,-.12,0],n:[0,-.1,0],R:[3,13,12],L:[3,13,-12],A:[-3.4,0,6.6,.2],B:[3,0,-6.6,.1],s:[1.08,0,.6]},
    HA:{H:[4,-4.4,0],y:[0,.32,0],c:[0,.16,0],n:[0,-.28,0],R:[15,-10,7],L:[15,-10,-7],A:[-6,0,6.4,.6],B:[5,0,-6.4,0],s:[.84,0,0]},
    HE:{H:[-1,.4,0],y:[0,-.12,0],c:[0,-.14,0],n:[0,-.34,0],R:[8,14,12],L:[8,14,-12],A:[-3,0,6.6,0],B:[3,0,-6.6,0],s:[1.08,0,0]},
    LU:{H:[-1,1,0],y:[0,-.2,0],c:[0,-.16,0],n:[0,.1,0],R:[0,17,9],L:[0,17,-9],A:[4,5,6,-.3],B:[6,6,-6,-.3],s:[1.08,0,0]},
    EN:{H:[4.6,-5.4,0],y:[0,.38,0],c:[0,.18,0],n:[0,-.34,0],R:[15,-11,6],L:[15,-11,-6],A:[-6,0,7,.6],B:[5,0,-7,0],s:[.74,0,0]},
    WI:{H:[0,-.8,0],y:[-.06,-.04,.02],c:[-.04,-.04,.02],n:[.1,-.1,0],R:[6,11.6,13],L:[8.4,-8.6,-13],A:[-1.6,0,6.6,0],B:[2,0,-6.4,0]}},
   K={DU:{H:[-1.6,.8,0],y:[0,-.12,0],c:[0,-.2,0],n:[0,.1,0],R:[0,13,4],L:[1,11,-3],W:[-.8,.6,0],E:[.6,.8,0],A:[-4,0,6,.2],B:[3,0,-5.6,0],s:[1.06,0,0]},
    HA:{H:[4,-4.6,0],y:[0,.34,0],c:[0,.26,0],n:[0,-.26,0],R:[12,-2,2],L:[7,-4,-4],W:[.86,-.4,0],E:[.4,.86,0],A:[-7,0,6.4,.5],B:[7,0,-6,0],s:[.9,0,0]},
    HE:{H:[0,.6,0],y:[-.1,-.1,0],c:[0,-.2,0],n:[0,-.34,0],R:[4,16,7],L:[7,8,-10],W:[.05,1,0],E:[1,0,0],A:[-3,0,6.4,0],B:[3.4,0,-6,0],s:[1.07,0,0]},
    LU:{H:[-1,2,0],y:[0,-.24,0],c:[0,-.34,0],n:[0,.2,0],R:[-1,14.4,3],L:[-1,11.6,-3],W:[-.9,.4,0],E:[.4,.9,0],A:[-5,4,6,.8],B:[2,6,-6,.1],s:[1.1,0,0]},
    EN:{H:[4,-6,0],y:[0,.42,0],c:[0,.34,0],n:[0,-.24,0],R:[12,-2,1.6],L:[7,-4,-5],W:[.88,-.36,0],E:[.36,.88,0],A:[-7.4,0,7,.4],B:[7,0,-6.6,0],s:[.82,0,0]},
    WI:{H:[0,0,0],y:[-.2,-.06,0],c:[-.1,-.12,0],n:[.1,-.12,0],R:[8,1,8],L:[5,9,-12],W:[0,1,.1],E:[1,0,0],A:[-3,0,6.4,0],B:[3.4,0,-6,0],s:[1.03,0,0]}};
  const kh=t=>t<60?100+44*(1-st(t,44,54))+2.4*sin(t*.3):100-84*Math.pow(klemm((t-60)/8,0,1),3);
  HELD[16]={H:68,E:117,hiebe:[20,30,40,68],kx:18,zoom:.78,kh:t=>30*st(t,34,50)*(1-st(t,60,69)),
   weg:[[0,96,22,0],[10,96,22,0],[40,94,22,0],[50,94,22,0],[59,82,22,46,'a'],[62,80,22,48],[68,76,22,0,'x'],[84,92,22,0,'a'],[117,92,22,0]],
   dreh:(t,L)=>.7*KAM(L)*st(t,90,98),
   pose({t,P,I,ci}){const Q=ci==='ek'?K:T,h=P(Q.HA),d=P(Q.DU);let Z=bahn([[0,I],[13,d],[16,d],[20,h,'x'],[22,h],[26.5,d],[30,h,'x'],[32,h],[36.5,d],[40,h,'x'],[43,h],[50,P(Q.HE)],[54,P(Q.HE)],[60,P(Q.LU)],[63,P(Q.LU)],[68,P(Q.EN),'x'],[80,plus(P(Q.EN),{s:[.1,0,0]})],[96,P(Q.WI)],[117,P(Q.WI)]],t,V0);
    if(t>96)Z=plus(Z,ci==='ek'?{L:[0,.6*cos(t*.3),2.2*sin(t*.3)],n:[.1*sin(t*.12),0,0]}:{R:[0,.8*cos(t*.3),2.6*sin(t*.3)],n:[.16*sin(t*.12),0,0]});return Z},
   fx:[...DO.map(([t,r,g],j)=>[t,L=>{const o=welt(L,70,20,0),b=boss(L);ton('heavy');beben(6+j*2);staub(o,9,1.4);ring(o,54,'#c88aff',15);brocken(o.X,o.y+3,o.Z,5,'#4a4058',1.8);decke(0,o.X,o.y+1.2,o.Z,{r:24+j*4,g:4,l:44,aus:16,c:'#b46aff',c2:'#1a1024'});
     for(let i=0;i<9;i++){const a=i/9*TAU+j*.35,s=g*rn(.85,1.15),n=.34-.08*j;M.dorn.lass(b[0]+cos(a)*r,b[1]-s,b[2]+sin(a)*r,{l:76-t+34,a,n,s:[s*1.5,s,s*1.5],c:i%3===0?'#c88aff':i%2?'#6a5a86':'#4e4266',je(q,u){const w=q.t>68-t+(j?0:0)?Math.min(1,(q.t-68+t)/20):0;q.y=b[1]-s*1.05+s*Math.min(1,q.t/5)*(1-w)}})}}]),
    [44,L=>{ton('magic');decke(2,...boss(L,1.4),{r:72,g:12,l:26,aus:6,c:'#c88aff',c2:'#3a1470'})}],[52,L=>{const o=stelle(L,52);ton('charge');stern(o.X,o.y+60,o.Z,20,'#ffd060',9)}],[58,()=>ton('jump')],[62,()=>ton('swing')],
    [68,L=>{const o=stelle(L,68);ton('storm');knall(L,'#c88aff','#ffc040',{f:[...EC,'#ffd060'],stein:'#4a4058',v:18});ring(o,60,'#ffd060',16);staub(o,12,1.6)}],[97,()=>ton('perfect')]],
   bild(L,o){const t=L.t,b=boss(L);if(t>44&&t<112){const u=st(t,44,53)*(1-st(t,102,112)),z=huegel(t,68,74),w=kh(t)-(t>=68?4*st(t,68,80):0);if(u>.01)krone.zeig(b[0],b[1]+w,b[2],{a:t<60?t*.03:1.8+(t-60)*.004,n:t>68?.07*st(t,68,72):0,s:[1.75*u*(1+.1*z),1.75*u*(1-.25*z),1.75*u*(1+.1*z)]})}
    if(!einmal(L,'f'))return;if(t>46&&t<68)for(let i=0;i<3;i++){const a=rn(0,TAU),r=rn(38,50);ball(b[0]+cos(a)*r,b[1]+kh(t)+rn(-6,22),b[2]+sin(a)*r,rn(1.4,3),i?'#ffd060':'#c88aff',{vy:-.7,l:20})}if(t>72&&t<104&&t%2<1){const a=rn(0,TAU);ball(b[0]+cos(a)*44,b[1]+rn(14,40),b[2]+sin(a)*44,rn(1.2,2.4),'#ffe9a0',{vy:.8,l:22})}}}}
})();
