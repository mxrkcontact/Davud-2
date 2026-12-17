// Fallen Thrones - EFFEKTE IN 3D, Teil A: Brakk, Vorgath, Kael, Ulric, Malachar. Nur Bild, nie Spielregel
// =====================================================================================
// Baukasten: FX3.W am Ende von effekte3d.js. Masse kommen aus den Geschossen und Ereignissen selbst, damit man sieht, was wirklich trifft.
(()=>{
 if(typeof FX3==='undefined'||!FX3.an)return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG,BOX,HELD,ARC,FARBE}=FX3,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,klemm=H.klemm;
 const zf=n=>{const s=sin(n*127.1)*43758.5;return s-Math.floor(s)},welt=()=>klemm(Wv.world|0,0,3),FELS=['#74b0b0','#a8714c','#b8d6ee','#8c7c52'];
 const kalt=e=>e.c==='#7df4ff',feind=p=>AA.feind(p);                 // Konter nach perfektem Ausweichen ist blau

 // ---------------------------------------------------------- Dinge, die mehrere brauchen
 const zacke=modell(()=>{H.GL=0;H.dreh([[-.2,.5,.46],[.35,.42,.4,.04],[.72,.25,.24,.1],[1,.03,.03,.2]],{c:'#ffffff',n:5,sh:[.62,1.12]})},70,{rand:.045});   // Fels, der aus dem Boden bricht: 1 hoch, 1 breit
 // Zacken faehrt hoch, steht, versinkt. h Hoehe, b Breite, l Dauer
 const auf=(x,y,z,h,b,l,c,o={})=>zacke.lass(x,y-1,z,Object.assign({l,c,s:[b,.01,b],a:rn(0,TAU),n:0,h,b,ab:0,je(q){const t=q.t-q.ab,u=t<0?0:Math.min(1,t/4),w=u*(2-u)*(t<6?1+.18*sin(t/6*PI):1)*klemm((q.l-q.t)/9,0,1);q.s=[q.b,q.h*w,q.b]}},o));

 // ============================================================ 1 BRAKK
 FARBE[1]=['#ffb050','#7a3a10'];
 // Hammerschlag: der Boden bricht im ganzen Faecher auf
 ARC[1]=(p,e,s,g,z)=>{const c=kalt(e)?'#58d0ff':(H3D.teile&&lookC(p.ci,p.evo).wg)||'#ffb050',R=e.r,C=cos(e.a),S=sin(e.a),x=p.x+C*R*.62,y=z+S*R*.62,h=hg(x,y);
  bogen(1,p.x,g+1.6,z,{a:e.a,w:e.w,r0:R*.25,r1:R,l:13,c,c2:'#7a3a10'});bogen(1,p.x,g+1.4,z,{a:e.a,w:e.w*.9,r0:R*.1,r1:R*.8,l:18,c:'#ffffff',c2:ERDE()});
  decke(0,x,h+1,y,{r:R*.62,l:34,g:4,c,c2:'#2a1a10'});stern(x,h+7,y,27,c,8);brocken(x,h+4,y,7,FELS[welt()],1.7);spane(x,h+5,y,9,['#ffffff',c],3.4);
  for(let i=0;i<kn(9);i++){const a=e.a+H.mix(-e.w,e.w,(i+.5)/kn(9)),r=R*rn(.8,.96);ball(p.x+cos(a)*r,g+2,z+sin(a)*r,rn(2.6,4.6),ERDE(),{vx:cos(a)*.9,vz:sin(a)*.9,l:rn(15,25)})}
  for(let i=0;i<5;i++){const a=e.a+(i-2)*e.w*.42,r=R*(.86-.05*(i%2)),u=p.x+cos(a)*r,v=z+sin(a)*r;auf(u,hg(u,v),v,rn(9,14),rn(9,12),22,FELS[welt()],{a:-a,n:.35,ab:i%2})}};
 // Erdriss: die Spitze waelzt sich durch den Boden, dahinter stehen Felszacken. Bricht mit NACHBEBEN bei Bild 34 noch einmal auf
 WEG.a_riss=WEG.a_spalt=WEG.u_beben=true;
 PROJ.a_riss=(p,f,g,z)=>{const a=Math.atan2(p.vy*YS,p.vx),t=p.age;for(let i=0;i<3;i++){const q=(i-1)*p.r*.62,w=Math.abs(sin(t*.8+i*2));zacke.zeig(p.x-sin(a)*q,g-2,z+cos(a)*q,{s:[p.r*.6,9+9*w,p.r*.5],a,n:-.5,c:FELS[welt()]})}
  if(f.l!==t){f.l=t;for(let i=0;i<2;i++){const q=rn(-1,1)*p.r;ball(p.x-sin(a)*q,g+3,z+cos(a)*q,rn(3,5.4),ERDE(),{vy:rn(.4,1),l:rn(16,26),vx:-cos(a)*.6,vz:-sin(a)*.6})}if(t%3===0)brocken(p.x,g+4,z,2,FELS[welt()],1.5);spane(p.x,g+5,z,1,['#ffe0a0','#ff9030'],2.4)}};
 PROJ.a_spalt=(p,f,g,z)=>{const k=p.age,nb=f.nb||(f.nb=k>41),o=Wv.P[p.o],c=(o&&lookC(o.ci,o.evo).wg)||'#ffb050';if(!f.e){f.e=1;f.d=decke(0,p.x,g+1,z,{r:p.r*1.12,l:58,g:4,aus:16,c,c2:'#2a1a10'});f.d.m=bt()}if(f.d)f.d.m=bt();
  if(k>=34&&!f.z&&o&&AH.evo(o,0)){f.z=1;stern(p.x,g+8,z,20,c,8);brocken(p.x,g+4,z,4,FELS[welt()],1.6);for(let i=0;i<4;i++)ball(p.x+rn(-1,1)*p.r*.7,g+2,z+rn(-1,1)*p.r*.7,rn(3,5),ERDE(),{vy:.7})}
  const zwei=k>=34&&f.z,j=zwei?k-34:k,e=Math.min(1,j/3)*(j<6?1+.15*sin(j/6*PI):1)*klemm(((zwei?24:o&&AH.evo(o,0)?30:40)-j)/9,0,1);if(e>0)for(let i=0;i<5;i++){const u=i*TAU/5+p.x*.7+p.y,r=p.r*(i?.36+.4*zf(p.x+i):0),h=(i?11+9*zf(p.y+i*3):24)*(p.r>28?1.1:1);zacke.zeig(p.x+cos(u)*r,g-1.5,z+sin(u)*r,{s:[i?10:13,h*e,i?10:13],a:u,n:i?-.3:0,c:FELS[welt()]})}};
 // Bergsturz: Landung zerschlaegt den Boden (74 weit), bei Bild 14 laeuft die zweite Welle bis 118
 PROJ.u_beben=(p,f,g,z)=>{const k=p.age,R=p.r,c='#ffb050';if(!f.e){f.e=1;if(k>20)return;decke(3,p.x,g+.8,z,{r:R*.5,l:60,g:3,c:'#4a3626',c2:'#20140e'});decke(0,p.x,g+1,z,{r:R*1.06,l:66,g:5,aus:24,c,c2:'#2a1a10'});for(const[r,l,q]of[[R,16,c],[R*.7,12,'#ffffff']])bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:r,l,c:q,c2:'#8a3a10'});bogen(2,p.x,g,z,{l:18,w:PI,r0:R*.4,r1:R*.55,h:0,st:46,c});
   stern(p.x,g+10,z,62,c,11);stern(p.x,g+10,z,34,'#ffffff',7);brocken(p.x,g+5,z,20,FELS[welt()],3);spane(p.x,g+8,z,24,['#ffffff',c,'#ff7020'],5.4);for(let i=0;i<kn(22);i++){const a=i/kn(22)*TAU,v=rn(1.8,3.4);ball(p.x+cos(a)*14,g+3,z+sin(a)*14,rn(5,9),ERDE(),{vx:cos(a)*v,vz:sin(a)*v,vy:rn(.2,.9),l:rn(28,46),d:.9})}
   for(let r=0;r<2;r++)for(let i=0;i<7+r*3;i++){const a=i/(7+r*3)*TAU+r*.3+rn(-.1,.1),d=R*(r?.86:.46),u=p.x+cos(a)*d,v=z+sin(a)*d;auf(u,hg(u,v),v,r?rn(13,19):rn(20,29),r?13:16,40+r*4,FELS[welt()],{a:-a+PI,n:.28,ab:r*3})}}
  if(k>=14&&!f.w){f.w=1;bogen(1,p.x,g+1.6,z,{w:PI,r0:R*.7,r1:R+44,l:16,c:'#ffd8a0',c2:'#8a3a10'});for(let i=0;i<kn(16);i++){const a=i/kn(16)*TAU;ball(p.x+cos(a)*(R+20),g+2,z+sin(a)*(R+20),rn(3.4,5.6),ERDE(),{vx:cos(a)*1.6,vz:sin(a)*1.6,l:26})}}};
 HELD[1]=(p,s,S,art,o)=>{const g=o.y,tk=bt(),c=lookC(p.ci,p.evo).wg||'#ffb050';
  if(art==='lauf'){const h=Math.floor(S.ph*2);if(h!==S.h1){S.h1=h;const d=h%2?9:-9;for(let i=0;i<3;i++)ball(o.x-sin(o.a)*d+rn(-4,4),g+1.5,o.z+cos(o.a)*d+rn(-4,4),rn(2.4,3.8),ERDE(),{l:20,vx:rn(-.5,.5),vz:rn(-.5,.5)})}}
  if(art==='sprung'){if(S.t0===tk){bogen(1,o.x,g+1.4,o.z,{w:PI,r0:6,r1:44,l:14,c:'#ffffff',c2:ERDE()});FX3.staub(o.x,g,o.z,12,ERDE(),1.6)}if(s.spitze)spane(s.spitze[0],s.spitze[1],s.spitze[2],2,['#ffffff',c],.7,{h:.5})}
  if(art==='landung'&&S.t0===tk)S.h1=-1;
  if((art==='ult'||art==='special')&&s.spitze&&p.at<9&&tk%2===0)spane(s.spitze[0]+rn(-9,9),s.spitze[1]+rn(-9,9),s.spitze[2]+rn(-9,9),2,['#ffffff',c],.6,{h:2});
  if(art==='sieg'&&tk-S.t0>18&&sin((tk-S.t0)*.21)>0&&sin((tk-S.t0-1)*.21)<=0)FX3.staub(o.x,g,o.z,6,ERDE(),1.2)};
})();
