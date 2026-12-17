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
 // ============================================================ 2 VORGATH
 const GL2=p=>lookC(p.ci,p.evo).wg||'#ff4030';
 FARBE[2]=['#ff6a3a','#6a0c0c'];
 // Rundschlag: ein voller Ring in Axthoehe, der dem Blatt folgt, dazu ein Riss im Kreis am Boden
 ARC[2]=(p,e,s,g,z)=>{const c=kalt(e)?'#58d0ff':GL2(p),R=e.r,d=s.nr%2?-1:1;
  bogen(0,p.x,g,z,{a:e.a,w:PI*.995,r0:R*.3,r1:R,h:13,ki:0,st:-3,d,l:15,c,c2:kalt(e)?'#08306a':'#5a0a0a'});bogen(1,p.x,g+1.4,z,{w:PI,r0:R*.3,r1:R,l:15,c,c2:ERDE()});
  for(let i=0;i<kn(14);i++){const a=i/kn(14)*TAU+rn(-.2,.2),r=R*rn(.78,.94);ball(p.x+cos(a)*r,g+2,z+sin(a)*r,rn(2.2,4),ERDE(),{vx:cos(a+d*1.2)*1.1,vz:sin(a+d*1.2)*1.1,l:rn(14,24)});if(i%2)spane(p.x+cos(a)*R*.86,g+14,z+sin(a)*R*.86,1,['#ffffff',c],2.8,{a:a+d*1.5,w:.2,h:.3})}};
 // Axtwirbel: drei glatte Sicheln kreisen im Trefferkreis, der Boden wird aufgewuehlt
 WEG.a_wirbel=WEG.u_blut=true;
 PROJ.a_wirbel=(p,f,g,z)=>{const t=p.age,o=Wv.P[p.o],c=o?GL2(o):'#ff4030',R=p.r,tk=bt(),an=H3D.zustand(p.o);if(!f.b){f.b=[0,1,2].map(i=>bogen(4,p.x,g,z,{l:9999,w:.95,r0:R*.5,r1:R,h:12+i*5,ki:0,st:-2,c:i===1?'#ffffff':c,c2:'#5a0a0a'}));f.b.push(bogen(5,p.x,g,z,{l:9999,w:PI,r0:R*.86,r1:R,h:1.4,st:0,c,c2:'#5a0a0a'}))}
  if(t<6&&!f.e){f.e=1;decke(0,p.x,g+1,z,{r:R*1.05,l:60,g:4,aus:20,c,c2:'#2a1010'});bogen(1,p.x,g+1.6,z,{w:PI,r0:6,r1:R,l:15,c,c2:'#5a0a0a'});stern(p.x,g+9,z,44,c,10);brocken(p.x,g+4,z,12,FELS[welt()],2.4);spane(p.x,g+7,z,16,['#ffffff',c],4.4);FX3.staub(p.x,g,z,14,ERDE(),1.9)}
  const ax=an&&an.act==='wirbel'?an.a-(tk-an.t0)*.44+.33:-t*.44;f.b.forEach((b,i)=>{b.x=p.x;b.y=g;b.z=z;b.m=tk;b.a=ax+.95+i*TAU/3;b.d=Math.min(1,t/5)});
  if(f.l!==t){f.l=t;const a=ax;for(let i=0;i<2;i++){const w=a+i*PI+rn(-.2,.2);ball(p.x+cos(w)*R*.86,g+2,z+sin(w)*R*.86,rn(2.6,4.6),ERDE(),{vx:cos(w-1.3)*1.3,vz:sin(w-1.3)*1.3,vy:rn(.3,.8),l:rn(16,26)})}if(t%2===0)spane(p.x+cos(a)*R*.9,g+13,z+sin(a)*R*.9,1,['#ffffff',c],3,{a:a-1.5,w:.15,h:.35});if(t%9===0)brocken(p.x+cos(a)*R*.7,g+3,z+sin(a)*R*.7,1,FELS[welt()],1.8)}};
 // Blutrausch: Stosswelle (58 weit), danach brennt er rot, solange der Rausch laeuft
 PROJ.u_blut=(p,f,g,z)=>{const t=p.age,o=Wv.P[p.o],R=p.r,tk=bt(),c='#ff2a2a';if(!f.e){f.e=1;if(t<12){decke(3,p.x,g+.8,z,{r:R*.9,l:70,g:4,aus:30,c:'#7a1010',c2:'#3a0606'});decke(0,p.x,g+1,z,{r:R*1.02,l:64,g:4,aus:24,c:'#ff5030',c2:'#2a0808'});bogen(1,p.x,g+1.6,z,{w:PI,r0:8,r1:R,l:17,c,c2:'#5a0606'});bogen(1,p.x,g+1.6,z,{w:PI,r0:4,r1:R*.7,l:12,c:'#ffffff',c2:c});bogen(2,p.x,g,z,{w:PI,r0:16,r1:30,st:90,l:26,c});
    stern(p.x,g+26,z,66,c,13);stern(p.x,g+26,z,36,'#ffffff',8);spane(p.x,g+22,z,28,['#ffffff','#ff9040',c],5.4);brocken(p.x,g+4,z,10,FELS[welt()],2.6);for(let i=0;i<kn(18);i++){const a=i/kn(18)*TAU,v=rn(1.8,3);ball(p.x+cos(a)*12,g+4,z+sin(a)*12,rn(4.4,7.6),i%2?'#c02020':'#701010',{vx:cos(a)*v,vz:sin(a)*v,vy:rn(.3,1),l:rn(24,40)})}}}
  if(o&&!o.down&&f.l!==t){f.l=t;const h=typeof o.z==='number'?o.z:g,a=rn(0,TAU),y=h+(o.lh||0),r=rn(15,21);for(let i=0;i<2;i++){const b=a+i*3;ball(o.x+cos(b)*r,y+rn(2,22),o.y*YS+sin(b)*r,rn(3,5.2),['#ff3020','#ff7a20','#b01414'][(t+i)%3],{vy:rn(1.2,2.2),l:rn(13,20),vx:-cos(b)*.25,vz:-sin(b)*.25})}if(t%3===0)spane(o.x+cos(a)*r,y+rn(10,34),o.y*YS+sin(a)*r,1,['#ffd060','#ff4020'],.7,{h:2.6});
   if(t>1&&t%40===0)bogen(1,o.x,h+1.4,o.y*YS,{w:PI,r0:8,r1:30,l:16,c,c2:'#5a0606'})}};
 HELD[2]=(p,s,S,art,o)=>{const g=o.y,tk=bt(),c=GL2(p);
  if(art==='lauf'&&s.spitze&&tk%3===0)spane(s.spitze[0],g+2,s.spitze[2],1,['#ffffff','#ffb060'],1.2,{a:o.a+PI,w:.5,h:.7});   // die Axt schleift und spruht Funken
  if(art==='sprung'){if(S.t0===tk){bogen(1,o.x,g+1.4,o.z,{w:PI,r0:6,r1:34,l:13,c:'#ffffff',c2:ERDE()});FX3.staub(o.x,g,o.z,10,ERDE(),1.4)}if(s.spitze){spane(s.spitze[0],s.spitze[1],s.spitze[2],1,['#ffffff',c],.7,{h:.5});ball(s.spitze[0],s.spitze[1],s.spitze[2],3,c,{vy:0,l:10})}}
  if(art==='steh'&&S.ruf&&S.idle%400-210===16||art==='ult'&&p.mv&&p.at===p.mv.s+1)for(let i=0;i<2;i++)bogen(1,o.x+cos(o.a)*8,g+34+i*4,o.z+sin(o.a)*8,{a:o.a,w:.8,r0:6+i*6,r1:30+i*8,l:13+i*3,c:'#ffffff',c2:'#ffffff'});   // das Gebruell
  if(art==='verloren'){const u=(tk-S.t0-20)%34;if(tk-S.t0>20&&u===6)FX3.staub(o.x+cos(o.a)*17+sin(o.a)*6,g,o.z+sin(o.a)*17-cos(o.a)*6,4,ERDE(),.9)}
  if(art==='ko'&&tk-S.ko===13)FX3.staub(o.x,g,o.z,7,ERDE(),1)};
 // ============================================================ 3 KAEL
 const GL3=p=>lookC(p.ci,p.evo).wg||'#c07bff',DUNKEL=['#2a1844','#3c2266','#180e28'];
 FARBE[3]=['#b070ff','#2a1048'];
 // Schattenbild: bleibt stehen und sinkt in den Boden
 const schatten=modell(()=>{const k='#ffffff';H.GL=2;H.dreh([[0,3.4,4.4],[6,4.6,5.2,1],[14,5.2,6.4,3.4],[20,3.4,4.4,5.4]],{c:k,n:6,sh:[.5,1]});H.dreh([[19,4.4,4.6,6.4],[25,5.6,5.4,7],[30,3,3,4.6],[34,.2,.2,.4]],{c:k,n:6,sh:[.8,1.2]});H.rohr([[2,16,5],[-6,15,8],[-14,17,9]],[2,1.7,.4],'#cccccc',4);H.rohr([[2,16,-5],[-6,15,-8],[-14,17,-9]],[2,1.7,.4],'#cccccc',4);H.rohr([[0,4,0],[-9,1,3]],[2.6,1],'#888888',4)},24,{rand:.01,schatten:false});
 const geist=(x,y,z,a,c,l=16)=>schatten.lass(x,y,z,{l,a,c,je(b,u){b.s=[1.1,Math.max(.02,1.1*(1-u*u)),1.1*(1-.5*u)]}});
 const rauch=(x,y,z,n,v=1)=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU),w=rn(.4,1.5)*v;ball(x+cos(a)*5,y+rn(3,24),z+sin(a)*5,rn(3,6)*(.7+.3*v),DUNKEL[i%3],{vx:cos(a)*w,vz:sin(a)*w,vy:rn(.2,.9),l:rn(16,30)})}};
 // Zwei schnelle Stiche, die sich kreuzen
 ARC[3]=(p,e,s,g,z)=>{const tk=bt(),zwei=tk-(s.s1??-99)<13&&tk!==s.s1;s.s1=zwei?-99:tk;const c=kalt(e)?'#58d0ff':GL3(p),d=zwei?1:-1,R=e.r;
  bogen(0,p.x,g,z,{a:e.a,w:e.w*1.02,r0:R*.2,r1:R,h:15,ki:d*9,st:-2,d,l:11,c,c2:kalt(e)?'#08306a':'#1c0a34'});bogen(0,p.x,g,z,{a:e.a+d*.06,w:e.w*.8,r0:R*.4,r1:R*.9,h:17,ki:d*9,st:-2,d,l:7,c:'#ffffff',c2:c});
  for(let i=0;i<kn(6);i++){const a=e.a+rn(-e.w,e.w);spane(p.x+cos(a)*R*.8,g+15,z+sin(a)*R*.8,1,['#ffffff',c],2.8,{a:a+d*1.2,w:.3,h:.2})}if(zwei){stern(p.x+cos(e.a)*R*.8,g+15,z+sin(e.a)*R*.8,15,c,7)}ball(p.x+cos(e.a)*10,g+4,z+sin(e.a)*10,3,DUNKEL[0],{l:16})};
 HELD[3]=(p,s,S,art,o)=>{const g=o.y,tk=bt(),c=GL3(p),C=cos(o.a),I=sin(o.a);
  if(art==='sprung'){if(S.t0===tk){geist(o.x,g-(o.lh||0),o.z,o.a,c,18);rauch(o.x,g,o.z,9,1.1);bogen(1,o.x,g+1.3,o.z,{w:PI,r0:5,r1:30,l:12,c,c2:'#1c0a34'})}else if((tk-S.t0)%2===0){geist(o.x,g,o.z,o.a,(tk-S.t0)%4?'#7a4ac0':c,12);ball(o.x,g+12,o.z,rn(4,6),DUNKEL[tk%3],{l:18,vy:.2})}spane(o.x-C*8,g+rn(8,26),o.z-I*8,2,['#ffffff',c],3,{a:o.a+PI,w:.12,h:.05})}
  if(art==='landung'&&S.t0===tk||art==='sprung'&&S.t0===tk&&tk-(S.sz2??-99)<12){rauch(o.x,g,o.z,11,1.3);bogen(0,o.x,g,o.z,{a:o.a,w:2.2,r0:7,r1:28,h:11,ki:4,d:S.sz%2?1:-1,l:8,c,c2:'#1c0a34'});bogen(1,o.x,g+1.3,o.z,{w:PI,r0:4,r1:34,l:13,c,c2:'#1c0a34'});stern(o.x+C*10,g+16,o.z+I*10,20,c,8)}
  if(art==='sprung'&&S.t0===tk)S.sz2=tk;
  if(art==='dash'&&tk%2===0){geist(o.x-C*4,g,o.z-I*4,o.a,'#5a3a90',9)}
  if((art==='ult'||art==='special')&&p.at<12){const a=rn(0,TAU),r=rn(10,20);ball(o.x+cos(a)*r,g+rn(1,6),o.z+sin(a)*r,rn(2.4,4.4),DUNKEL[tk%3],{vx:-cos(a)*.9,vz:-sin(a)*.9,vy:rn(.5,1.1),l:16});if(p.act==='ult'&&tk%3===0)spane(o.x,g+18,o.z,2,['#ffffff',c],2.4)}
  if(art==='ult'&&p.mv&&p.at===p.mv.s)decke(3,o.x,g+.9,o.z,{r:30,l:60,g:5,aus:24,c:'#2a1048',c2:'#0c0418'});
  if(art==='ko'&&tk-S.ko===20)rauch(o.x-C*10,g,o.z-I*10,12,1)};
 // Tausend Schnitte und Schattensprung: jeder Treffer ein Kreuz aus Licht (Ereignis slash, kommt auch beim Gast an)
 {const e1=execEvent;execEvent=function(e){if(e.k==='slash'&&A3D.on&&scene==='arena'&&Wv&&Wv.arena&&H3D.NEU[3]){const p=Wv.P.find(q=>q&&!q.gone&&q.ci===3&&Math.hypot(q.x-e.x,q.y-20-e.y)<48&&(S3(q)));if(p){const c=GL3(p),x=e.x,y=(e.y+20)*YS,g=hg(x,y)+18;for(const q of[1,0])schnitt.lass(x,g,y,{l:11,a:rn(-.4,.4),n:(q?1:-1)*rn(.55,1.15),c:q?'#ffffff':c,je(b,u){const t=Math.sin(Math.min(1,u*1.8)*PI*.5);b.s=[2.8*(1-u*u),30*t,2.8*(1-u*u)]}});stern(x,g,y,26,c,9);spane(x,g,y,9,['#ffffff',c],3.4);return}}return e1(e)}}
 const S3=q=>{const n=H3D.zustand(q.slot);return n&&bt()-n.t<4&&(q.luft||n.act==='sprung'||n.act==='landung'||n.lT!==undefined&&bt()-n.lT<14)};
 const schnitt=modell(()=>{H.GL=2;H.dreh([[-1,.02,.02],[-.2,.8,.8],[.2,.8,.8],[1,.02,.02]],{c:'#ffffff',n:4,sh:[1,1]})},16,{rand:.02,schatten:false});
})();
