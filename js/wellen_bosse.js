// Fallen Thrones - Erwachte Bosse (Raum 3) und der gefallene Koenig (Raum 4), dazu Auftritt und Tod jedes Bosses.
// MT[k].von = Grundform eines erwachten Bosses (kraken2 -> kraken): Zeichnung und erste Angriffe kommen von dort.
// Neue Angriffe haengen in BP.ART. Schnappschuss wie in boss_phasen.js: t,x,y,vx,vy,age,r,col (r = Vorwarnung), also sieht der Gast alles.

// ---------------------------------------------------------- WERTE
{const E=(von,bn,bar)=>{MT[von+'2']=Object.assign({},MT[von],{k:von+'2',von,bn,n:'Erwachter '+MT[von].n,sn:'ERWACHTER '+MT[von].sn,hp:Math.round(MT[von].hp*1.3),dmg:Math.round(MT[von].dmg*1.1),coin:Math.round(MT[von].coin*1.6),bar})};
 E('kraken','DER KRAKEN','#ff3ad0');E('magmatitan','DER TITAN','#ffc040');E('frostriese','DER RIESE','#5ff0ff');E('arachna','ARACHNA','#ff4a9a');
 MT.arachna2.n='Erwachte Arachna';MT.arachna2.sn='ERWACHTE ARACHNA';MT.arachna2.col='#2c0f24';
 const F=[{robe:'#123a4a',robe2:'#0a2430',m1:'#2c7a86',m2:'#d4b050',bone:'#cfe0d0',gc:'#5fe8ff',rgb:'95,232,255',cape:'#0c2c3c',cape2:'#17566a'},
  {robe:'#2a2226',robe2:'#151012',m1:'#3c3438',m2:'#c8503a',bone:'#d8ccc0',gc:'#ff7a20',rgb:'255,122,32',cape:'#3a0a0c',cape2:'#8a1c14'},
  {robe:'#2c4a70',robe2:'#182c48',m1:'#a8d0ea',m2:'#e8d080',bone:'#e4eef4',gc:'#9ff4ff',rgb:'159,244,255',cape:'#24406a',cape2:'#dfeefa'},
  {robe:'#2a1420',robe2:'#150810',m1:'#4a3038',m2:'#d8c4a8',bone:'#e6dcc0',gc:'#ff4a4a',rgb:'255,74,74',cape:'#1a080c',cape2:'#5a1420'}],
  N=[['Koenig Thalor','KOENIG THALOR','nordspear'],['Koenig Vulkrad','KOENIG VULKRAD','sword'],['Koenig Isgrim','KOENIG ISGRIM','axe'],['Koenig Morvane','KOENIG MORVANE','scythe']];
 F.forEach((f,w)=>{const C={scale:2.35,kit:'gefallen',wv:['kdreizack','kflamme','keisaxt','ksense'][w],helm:'crown',weapon:['spear','sword','axe','scythe'][w],col:f.robe,leg:f.robe2,acc:f.gc,pa:5,sex:'m',skin:f.bone,glow:null,F:f,wk:w,body:{sw:8.2,ww:5.2,hw:5.6,at:4.6,af:3.4,lt:4.8,lf:4,ft:3}};
  MT['koenig'+w]={k:'koenig'+w,n:N[w][0],sn:N[w][1],bn:N[w][1],kw:w,w,hp:2350,spd:.3,dmg:24,coin:260,r:32,range:0,dr:'giant',C,boss:true,ai:'slam',sum:MT[WORLDS[w].boss[1]].sum,h:128,bar:f.gc,by:146}})}

// ---------------------------------------------------------- NEUE ANGRIFFE
{const{add,alive,some,ziele,T0,hurt,tower,boom,warn,circle,clipA,flame,zapfen,q01,BY,RED}=BP.H,A=BP.ART,SP=BP.SP,cx=240,cy=185;
 const ell2=(x,y,r)=>ctx.ellipse(x,y,Math.max(.5,r),Math.max(.5,r*BY),0,0,7),held=f=>{for(const q of Wv.P)if(q&&!q.down&&!q.gone)f(q)};
 // STRUDEL: zieht alle zur Feldmitte, innen tut es weh, am Ende schlaegt er zusammen. vx Radius des Kerns, vy letzter Schlag
 const SD=230;
 A.bp_strudel={upd(p,k){if(k<0)return;if(k===0){ev({k:'sfx',s:'ult'});ev({k:'shake',v:5})}if(k<SD)held(q=>{if(q.dash>0||q.rush)return;const dx=p.x-q.x,dy=p.y-q.y,L=Math.hypot(dx,dy*1.25)||1,z=clamp(.95-L/420,.3,.8);if(L>6){q.x+=dx/L*z;q.y+=dy/L*z}});
   if(k<SD&&k%22===0)hurt(p,q=>dist(p,q)<p.vx,.35);if(k===SD){hurt(p,q=>dist(p,q)<p.vy);tower(p,q=>dist(p,q)<p.vy);boom(p.x,p.y,0);ev({k:'ring',x:p.x,y:p.y,r:p.vy,c:'#8ff0ff'});ev({k:'puff',x:p.x,y:p.y-10,c:'#9fe8ff',n:40})}if(k>SD+16)p.dead=true},
  ground(p,k){if(k<0){warn(p,()=>circle(p,p.vx),q=>circle(p,p.vx*q));return}if(k>SD){ctx.globalAlpha=1-(k-SD)/16;ctx.beginPath();circle(p,p.vy*(1+(k-SD)*.02));ctx.fillStyle='rgba(160,240,255,.5)';ctx.fill();return}
   const f=clamp(k/20,0,1);ctx.globalAlpha=f;ctx.save();ctx.translate(p.x,p.y);ctx.scale(1,BY);const g=ctx.createRadialGradient(0,0,4,0,0,170);g.addColorStop(0,'rgba(2,8,20,.92)');g.addColorStop(.24,'rgba(6,50,84,.7)');g.addColorStop(1,'rgba(20,120,150,0)');ctx.fillStyle=g;ctx.fillRect(-170,-170,340,340);
   ctx.lineCap='round';for(let i=0;i<6;i++){ctx.strokeStyle=i%2?'rgba(190,246,255,.5)':'rgba(60,170,200,.6)';ctx.lineWidth=2.4;ctx.beginPath();for(let j=0;j<=16;j++){const u=j/16,a=i*1.047+tick*.075+u*3.4,R=10+u*150;j?ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R):ctx.moveTo(Math.cos(a)*R,Math.sin(a)*R)}ctx.stroke()}ctx.restore();
   ctx.strokeStyle=`rgba(${RED},${.6+.3*Math.sin(tick*.3)})`;ctx.lineWidth=1.6;ctx.beginPath();circle(p,p.vx);ctx.stroke();if(k>SD-70){const u=(k-SD+70)/70;ctx.beginPath();circle(p,p.vy);ctx.fillStyle=`rgba(${RED},.12)`;ctx.fill();ctx.stroke();ctx.beginPath();circle(p,p.vy*u);ctx.fillStyle=`rgba(${RED},.24)`;ctx.fill()}}};
 const strudel=(m,o)=>add(m,'bp_strudel',Object.assign({x:cx,y:cy,vx:40,vy:82,r:T0(70)},o));
 const schlag=m=>{for(const p of ziele())add(m,'slam',{x:p.x,y:p.y,r:0,dmg:MT[m.t].dmg*m.dm*.7})};

 // KOMET: Einschlag, danach brennt die Stelle noch eine Weile. vx Radius
 A.bp_komet={upd(p,k){const h=q=>dist(p,q)<p.vx;if(k===0){hurt(p,h);tower(p,h);boom(p.x,p.y,0);ev({k:'puff',x:p.x,y:p.y-8,c:'#ffb040',n:22})}else if(k>0&&k<150&&k%26===0)hurt(p,q=>dist(p,q)<p.vx*.8,.25);if(k>165)p.dead=true},
  ground(p,k){if(k<0){warn(p,()=>circle(p,p.vx),q=>circle(p,p.vx*q));return}ctx.globalAlpha=clamp((165-k)/20,0,1);ctx.beginPath();circle(p,p.vx*.95);ctx.fillStyle='#2a0a04';ctx.fill();ctx.beginPath();circle(p,p.vx*.78);ctx.fillStyle='#d8480c';ctx.fill();ctx.beginPath();circle(p,p.vx*(.45+.06*Math.sin(tick*.2+p.x)));ctx.fillStyle='#ffb040';ctx.fill()},
  top(p,k){if(k<0&&p.age>p.r-30){const u=(p.r-p.age)/30,x=p.x+u*90,y=p.y-8-u*210;for(let i=1;i<5;i++)circ(ctx,x+i*7,y-i*16,9-i*1.6,`rgba(255,${150-i*20},40,${.5-i*.08})`);circ(ctx,x,y,11,'#2a0a04');circ(ctx,x,y,9,'#8a2a10');circ(ctx,x-2,y+2,5,'#ffb040')}else if(k>=0&&k<150)for(let i=0;i<4;i++)flame(p.x-p.vx*.5+i*p.vx*.33,p.y+((i%2)*8-3),10+Math.sin(tick*.2+i)*3,i+p.x)}};
 const komet=(m,frei)=>{if(frei)add(m,'bp_komet',{x:rnd(40,440),y:rnd(ARENA.y0+14,ARENA.y1-8),vx:30,r:T0(62)});else for(const p of ziele())add(m,'bp_komet',{x:clamp(p.x,30,450),y:p.y,vx:30,r:T0(58)})};

 // LAWINE: rollt von der Wand nach vorn, nur in der Luecke ist es sicher. x,vx Mitte und halbe Breite der Luecke
 const LV=3.1,front=p=>ARENA.y0-10+Math.max(0,p.age-p.r)*LV;
 A.bp_lawi={upd(p,k){if(k<0)return;if(k===0){ev({k:'sfx',s:'heavy'});ev({k:'shake',v:8})}if(k%14===0)ev({k:'shake',v:3});const y=front(p);hurt(p,q=>!p.hs.includes(q.slot)&&Math.abs(q.y-y)<9&&Math.abs(q.x-p.x)>p.vx&&!(q.inv>0)&&p.hs.push(q.slot));if(y>ARENA.y1+16)p.dead=true},
  ground(p,k){clipA();const u=.5+.5*Math.sin(tick*.35),y=k<0?ARENA.y0-6:front(p);for(const[a,b]of[[ARENA.x0-8,p.x-p.vx],[p.x+p.vx,ARENA.x1+8]]){ctx.fillStyle=`rgba(${RED},${.1+.07*u})`;ctx.fillRect(a,y,b-a,ARENA.y1+6-y);if(k<0)for(let i=0;i<5;i++){const Y=ARENA.y0+((i/5+tick*.008)%1)*160;for(let X=a+24;X<b-8;X+=52)poly(ctx,[{x:X-8,y:Y-5},{x:X,y:Y+4},{x:X+8,y:Y-5}],`rgba(${RED},${.2+.3*q01(p)})`)}}
   ctx.strokeStyle='#8dffc0';ctx.lineWidth=1.5;ctx.setLineDash([6,4]);ctx.fillStyle='rgba(120,255,190,.14)';ctx.fillRect(p.x-p.vx,y,p.vx*2,ARENA.y1+6-y);ctx.strokeRect(p.x-p.vx,y,p.vx*2,ARENA.y1+6-y);ctx.setLineDash([])},
  top(p,k){if(k<0)return;const y=front(p);for(const[a,b]of[[ARENA.x0-8,p.x-p.vx],[p.x+p.vx,ARENA.x1+8]])for(let x=a+8,i=0;x<b;x+=13,i++){const r=11+Math.sin(i*2.4+tick*.3)*3;circ(ctx,x,y-r*.6,r+1.4,'#5a88b4');circ(ctx,x,y-r*.7,r,'#cfe6f8');circ(ctx,x-2,y-r-1,r*.6,'#ffffff');if(i%3===0)poly(ctx,[{x:x-5,y:y-r},{x:x+1,y:y-r-15},{x:x+6,y:y-r}],'#8ccbe8')}}};
 const lawine=m=>{const p=some(alive());if(!p)return;let x;do x=rnd(60,420);while(Math.abs(x-(m.bpL||-999))<90);m.bpL=x;add(m,'bp_lawi',{x:clamp(Math.abs(x-p.x)>200?p.x+Math.sign(x-p.x)*170:x,60,420),y:ARENA.y0,vx:30,r:T0(74),hs:[]})};

 // EIER: wer drauftritt, zerdrueckt sie. Sonst schluepft eine Spinne. vx Radius des Einschlags
 A.bp_ei={upd(p,k){if(k===0){hurt(p,q=>dist(p,q)<p.vx,.7);ev({k:'dust',x:p.x,y:p.y,d:1});ev({k:'sfx',s:'summon'})}if(k>14&&k<150)held(q=>{if(!p.dead&&dist(p,q)<17){p.dead=true;ev({k:'puff',x:p.x,y:p.y-6,c:'#d4ff8a',n:18});ev({k:'num',x:p.x,y:p.y-22,v:'ZERTRETEN',c:'#d4ff8a'});ev({k:'sfx',s:'hit'})}});
   if(k>=150&&!p.dead){p.dead=true;const V=Wv;if(V.M.filter(m=>m.act!=='die').length<STARK.MAX){spawnMon('spinne');const s=V.M[V.M.length-1];s.x=p.x;s.y=p.y}ev({k:'puff',x:p.x,y:p.y-8,c:'#9aff6a',n:20})}},
  ground(p,k){if(k<0)warn(p,()=>circle(p,p.vx),q=>circle(p,p.vx*q));else{const u=k/150;ctx.strokeStyle=u>.7&&tick%10<5?'#ff5060':'#d4ff8a';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(p.x,p.y,17,17*BY,0,-1.57,-1.57+6.28*(1-u));ctx.stroke()}},
  top(p,k){const d=k<0?clamp((p.r-p.age)/24,0,1):0;if(k<0&&p.age<p.r-24)return;const y=p.y-d*150,w=k>90?Math.sin(tick*.8)*((k-90)/40):0,s=1+Math.max(0,k)/500;hdGlow(p.x,y-8,18,'170,255,90',.35);ell(ctx,p.x+w,y-8*s,8.6*s,10.6*s,OUT);ell(ctx,p.x+w,y-8*s,7.4*s,9.4*s,'#b8d878');ell(ctx,p.x-2+w,y-11*s,2.6,3.6,'#f4ffdc');if(k>100)for(const q of[-3,0,3])Lp(ctx,{x:p.x+q+w,y:y-13},{x:p.x+q*1.6+w,y:y-6},1,'#2a3a10')}};
 const eier=(m,n)=>{const L=alive();for(let i=0;i<n;i++){const p=L[i%L.length];add(m,'bp_ei',{x:clamp(p.x+(i?rnd(-130,130):0),34,446),y:clamp(p.y+(i?rnd(-60,60):0),ARENA.y0+12,ARENA.y1-8),vx:20,r:T0(56)})}};

 // KLINGENFEGER: der Koenig maeht eine ganze Feldhaelfte. vx +-1 rechts/links oder vy +-1 vorn/hinten
 const hb=p=>p.vx?[p.vx>0?cx:ARENA.x0-8,ARENA.y0-6,(ARENA.x1-ARENA.x0)/2+8,ARENA.y1-ARENA.y0+12]:[ARENA.x0-8,p.vy>0?182:ARENA.y0-6,ARENA.x1-ARENA.x0+16,86];
 A.bp_halb={upd(p,k){const h=q=>p.vx?(q.x-cx)*p.vx>0:(q.y-182)*p.vy>0;if(k===0){hurt(p,h);tower(p,h);ev({k:'shake',v:8});ev({k:'sfx',s:'heavy'});ev({k:'sfx',s:'swing'})}if(k>20)p.dead=true},
  ground(p,k){const[x,y,w,h]=hb(p);if(k<0)warn(p,()=>ctx.rect(x,y,w,h),q=>p.vx?ctx.rect(p.vx>0?x:x+w*(1-q),y,w*q,h):ctx.rect(x,p.vy>0?y:y+h*(1-q),w,h*q));else{ctx.globalAlpha=(1-k/20)*.6;ctx.fillStyle=p.col||'#fff';ctx.fillRect(x,y,w,h)}},
  top(p,k){if(k<0||k>18)return;const u=ease(clamp(k/9,0,1)),al=1-k/18,R=p.vx?210:240,a0=p.vx?(p.vx>0?-1.5:4.64):(p.vy>0?3.3:-.16),d=p.vx?(p.vx>0?3:-3):(p.vy>0?-3.4:-2.9),X=cx,Y=p.vx?182:p.vy>0?170:176;ctx.globalAlpha=al;ctx.lineCap='round';for(const[w,c,r]of[[26,p.col,0],[12,'#ffffff',6]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=al*(w>20?.5:.9);ctx.beginPath();ctx.ellipse(X,Y,R-r,(R-r)*(p.vx?.46:.36),0,a0,a0+d*u,d<0);ctx.stroke()}}};
 const halb=(m,vx,vy)=>add(m,'bp_halb',{x:cx,y:cy,vx,vy,r:T0(60),col:MT[m.t].bar});
 const seite=m=>{const p=some(alive());if(!p)return;const s=p.x>cx?1:-1;m.bpH=s;halb(m,s,0)};

 // SPEERE: eine Linie quer durchs Feld, durch den Helden hindurch. x,y Anfang, vx,vy Strecke bis zum Ende
 const sH=p=>q=>{const bx=p.vx,by=p.vy*1.25,ax=q.x-p.x,ay=(q.y-p.y)*1.25,L=Math.hypot(bx,by);return Math.abs(ax*by-ay*bx)/L<9};
 A.bp_speer={upd(p,k){const h=sH(p);if(k===0){hurt(p,h,.8);tower(p,h);ev({k:'shake',v:3});ev({k:'sfx',s:'heavy'})}if(k>16)p.dead=true},
  ground(p,k){clipA();const e={x:p.x+p.vx,y:p.y+p.vy};if(k<0){const q=q01(p),b=.5+.5*Math.sin(tick*.35);Lp(ctx,p,e,18,`rgba(${RED},${.12+.07*b})`);Lp(ctx,p,{x:p.x+p.vx*q,y:p.y+p.vy*q},18,`rgba(${RED},.22)`);Lp(ctx,p,e,1.4,`rgba(${RED},${.6+.3*b})`)}else{ctx.globalAlpha=1-k/16;Lp(ctx,p,e,14,p.col);Lp(ctx,p,e,5,'#ffffff')}},
  top(p,k){if(k<-1||k>7)return;const u=clamp((k+1)/7,0,1),L=Math.hypot(p.vx,p.vy),x=p.x+p.vx*u,y=p.y+p.vy*u-8,dx=p.vx/L,dy=p.vy/L;Lp(ctx,{x:x-dx*52,y:y-dy*52},{x,y},6,OUT);Lp(ctx,{x:x-dx*52,y:y-dy*52},{x,y},3.4,p.col);poly(ctx,[{x:x+dx*18,y:y+dy*18},{x:x-dy*7,y:y+dx*7},{x:x+dy*7,y:y-dx*7}],'#ffffff')}};
 const speere=(m,n=1)=>{const L=alive();for(let i=0;i<Math.max(n,L.length);i++){const p=L[i%L.length],zx=p.x+(i>=L.length?rnd(-90,90):0),zy=p.y,a=rnd(.35,2.79),dx=Math.cos(a),dy=Math.sin(a)*BY,t0=(ARENA.y0-12-zy)/dy,t1=(ARENA.y1+12-zy)/dy;add(m,'bp_speer',{x:zx+dx*t0,y:zy+dy*t0,vx:dx*(t1-t0),vy:dy*(t1-t0),r:T0(50),col:MT[m.t].bar})}};

 // ABSOLUTER FROST: alles friert, nur die gruenen Kreise sind sicher. x,y,vx Kreis; der zweite liegt gespiegelt
 const sich=(p,q)=>dist(p,q)<p.vx||dist({x:480-p.x,y:ARENA.y0+ARENA.y1-p.y},q)<p.vx;
 A.bp_sicher={upd(p,k){if(k===0){hurt(p,q=>!sich(p,q),1.15);ev({k:'shake',v:12});ev({k:'sfx',s:'freeze'});ev({k:'sfx',s:'heavy'});for(let i=0;i<7;i++)ev({k:'puff',x:40+i*66,y:rnd(130,250),c:'#e0faff',n:8})}if(k>34)p.dead=true},
  ground(p,k){ctx.save();ctx.beginPath();ctx.rect(ARENA.x0-8,ARENA.y0-6,ARENA.x1-ARENA.x0+16,ARENA.y1-ARENA.y0+12);const K=[[p.x,p.y],[480-p.x,ARENA.y0+ARENA.y1-p.y]];for(const[x,y]of K){ctx.moveTo(x+p.vx,y);ell2(x,y,p.vx)}const q=q01(p);ctx.fillStyle=k<0?`rgba(${RED},${.08+.2*q*(.7+.3*Math.sin(tick*.35))})`:`rgba(220,246,255,${.75*(1-k/34)})`;ctx.fill('evenodd');ctx.restore();
   if(k<0)for(const[x,y]of K){ctx.strokeStyle='#8dffc0';ctx.lineWidth=2.2;ctx.beginPath();ell2(x,y,p.vx);ctx.stroke();ctx.fillStyle='rgba(120,255,190,.16)';ctx.fill();ctx.lineWidth=1.4;ctx.beginPath();ell2(x,y,p.vx+10*(1-(tick*.03)%1));ctx.stroke()}},
  top(p,k){if(k<0)return;ctx.globalAlpha=clamp((34-k)/14,0,1);for(let i=0;i<46;i++){const x=ARENA.x0+(i*71.7)%444,y=ARENA.y0+6+(i*43.3)%154;if(!sich(p,{x,y}))zapfen(x,y,(12+i%4*5)*clamp(k/5,0,1))}}};
 const frost=m=>{const p=some(alive());if(!p)return;add(m,'bp_sicher',{x:clamp(p.x+(p.x<cx?1:-1)*rnd(40,110),60,420),y:rnd(ARENA.y0+34,ARENA.y1-30),vx:34,r:T0(112)})};

 // SEELENERNTE: drei Sensen kreisen um die Feldmitte und ziehen weite Bahnen. vx Drehsinn, vy Anfangswinkel*100
 const sn=(p,i,k)=>{const a=p.vy/100+i*2.094+k*.021*p.vx,R=36+Math.abs(Math.sin(k*.0125))*150;return{x:p.x+Math.cos(a)*R*1.15,y:p.y+Math.sin(a)*R*.5,a}};
 A.bp_seele={upd(p,k){if(k<0)return;if(k===0)ev({k:'sfx',s:'ult'});if(k%30===0)ev({k:'sfx',s:'swing'});if(k<270)for(let i=0;i<3;i++){const s=sn(p,i,k);hurt(p,q=>{const t=dist(s,q)<17&&!(q.inv>0);if(t){const m=Wv.M.find(m=>m.t==='koenig3'&&m.act!=='die');if(m){m.hp=Math.min(m.maxhp,m.hp+m.maxhp*.008);ev({k:'heal',x:m.x,y:m.y-60,c:'#ff6a6a'})}}return t},.6)}if(k>284)p.dead=true},
  ground(p,k){for(let i=0;i<3;i++)if(k<0){const q=q01(p),s=sn(p,i,0);ctx.strokeStyle=`rgba(${RED},.8)`;ctx.lineWidth=1.6;ctx.beginPath();ell2(s.x,s.y,17);ctx.stroke();ctx.beginPath();ell2(s.x,s.y,17*q);ctx.fillStyle=`rgba(${RED},.3)`;ctx.fill();for(let j=1;j<9;j++){const z=sn(p,i,j*5);circ(ctx,z.x,z.y,1.6,`rgba(${RED},${.7-j*.07})`)}}else if(k<270){for(let j=1;j<7;j++){const z=sn(p,i,k+j*5);circ(ctx,z.x,z.y,1.5,`rgba(${RED},${.6-j*.08})`)}const s=sn(p,i,k);ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ell2(s.x,s.y+2,15);ctx.fill();ctx.strokeStyle=`rgba(${RED},.7)`;ctx.lineWidth=1.3;ctx.beginPath();ell2(s.x,s.y,17);ctx.stroke()}},
  top(p,k){if(k<0)return;ctx.globalAlpha=clamp((284-k)/14,0,1);for(let i=0;i<3;i++){for(let j=3;j>=0;j--){const s=sn(p,i,k-j*2),al=j?.16:1;ctx.save();ctx.globalAlpha*=al;ctx.translate(s.x,s.y-12);ctx.rotate(tick*.42*p.vx-j*.5*p.vx);Lp(ctx,{x:-16,y:0},{x:14,y:0},4,OUT);Lp(ctx,{x:-16,y:0},{x:14,y:0},2.2,'#4a3030');ctx.beginPath();ctx.moveTo(12,-2);ctx.quadraticCurveTo(18,-18,-6,-21);ctx.quadraticCurveTo(10,-13,8,1);ctx.closePath();ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe8e0';ctx.fill();ctx.restore()}hdGlow(sn(p,i,k).x,sn(p,i,k).y-10,20,'255,70,60',.4)}}};
 const ernte=(m,s)=>add(m,'bp_seele',{x:cx,y:cy,vx:s,vy:Math.round(rnd(0,200)),r:T0(62)});

 // ------- wer kann was. Erwacht: alter Angriff ab der ersten, der neue ab der zweiten Wut, danach beide im Wechsel
 const neu=(von,a)=>{const B=SP[von];SP[von+'2']={n:B.n,ph:[.65,.33],L:[Object.assign({ab:1},B),Object.assign({ab:2},a)]}};
 neu('kraken',{n:'MAHLSTROM',d:300,f:m=>strudel(m),s:{100:schlag,150:schlag,200:schlag}});
 neu('magmatitan',{n:'KOMETENHAGEL',d:210,f:m=>{komet(m);komet(m,1)},s:{26:m=>komet(m),52:m=>{komet(m);komet(m,1)},78:m=>komet(m),104:m=>{komet(m);komet(m,1)}}});
 neu('frostriese',{n:'LAWINE',d:300,f:lawine,s:{78:lawine,156:lawine}});
 neu('arachna',{n:'BRUTREGEN',d:170,f:m=>eier(m,3),s:{40:m=>eier(m,2)}});
 // Koenige: Feger und Speere von Anfang an, der eigene Angriff ab zwei Dritteln, der zweite ab einem Drittel Leben
 const FEG={n:'THRONKLINGE',d:200,f:seite,s:{46:m=>halb(m,-(m.bpH||1),0),92:m=>{const p=some(alive());if(p)halb(m,0,p.y>182?1:-1)}}},SPE={n:'SPEERHAGEL',d:190,f:m=>speere(m),s:{30:m=>speere(m),60:m=>speere(m,2),90:m=>speere(m,2)}};
 const K=[[{n:'GEZEITENSOG',d:310,f:m=>strudel(m),s:{90:m=>speere(m),140:m=>speere(m),190:m=>speere(m)}},Object.assign({},SP.levia,{n:'KOENIGSFLUT'})],
  [{n:'FEUERRAD',d:260,f:m=>{SP.lich.f(m);Wv.proj[Wv.proj.length-1].col='feuer'},s:{120:m=>komet(m),170:m=>komet(m)}},{n:'ASCHENREGEN',d:190,f:m=>{komet(m);komet(m,1)},s:{28:m=>komet(m),56:m=>{komet(m);komet(m,1)},84:m=>komet(m)}}],
  [{n:'ABSOLUTER FROST',d:290,f:frost,s:{126:frost}},{n:'LETZTE LAWINE',d:230,f:lawine,s:{84:lawine}}],
  [{n:'SEELENERNTE',d:330,f:m=>ernte(m,1)},Object.assign({},SP.lich,{n:'TOTENKREUZ'})]];
 K.forEach(([a,b],w)=>SP['koenig'+w]={n:a.n,sofort:1,ph:[.66,.33],L:[Object.assign({ab:0},FEG),Object.assign({ab:0},SPE),Object.assign({ab:1},a),Object.assign({ab:2},b)]})}

// ---------------------------------------------------------- AUSSEHEN DER ERWACHTEN: gleiche Figur, groesser, mit gluehenden Rissen, Aura und Splittern
{const ART={kraken2:{g:'#ff5ae0',rgb:'255,70,210',wash:'rgba(90,0,90,.34)'},magmatitan2:{g:'#ffe070',rgb:'255,170,40',wash:'rgba(255,90,10,.2)'},frostriese2:{g:'#7ffcff',rgb:'80,240,255',wash:'rgba(10,50,130,.36)'},arachna2:{g:'#ff5aa0',rgb:'255,60,140',wash:'rgba(120,0,50,.22)'}};
 let RI=null;const RN={};                       // Risse: je Boss einmal gewuerfelt, in Figuren-Koordinaten
 const risse=(k,T)=>{if(RN[k])return RN[k];const r=KU.rng(k.length*97+k.charCodeAt(1)),L=[];for(let i=0;i<15;i++){let x=(r()-.5)*T.r*2.6,y=-T.h*(.06+r()*.9),a=r()*6.28;const p=[[x,y]];for(let j=0;j<5;j++){a+=(r()-.5)*1.5;x+=Math.cos(a)*7;y+=Math.sin(a)*8;p.push([x,y])}L.push(p)}return RN[k]=L};
 const h0=hdSprite;hdSprite=function(bx,by,bw,bh,fn,o={}){if(!RI||o.flat)return h0(bx,by,bw,bh,fn,o);const R=RI;return h0(bx,by,bw,bh,c=>{fn(c);c.save();c.globalAlpha=1;c.globalCompositeOperation='source-atop';c.fillStyle=R.S.wash;c.fillRect(bx-4,by-4,bw+8,bh+8);const pu=.65+.35*Math.sin(tick*.09);c.lineCap='round';c.lineJoin='round';
   for(const[w,col,al]of[[4.6,R.S.g,.28*pu],[2,R.S.g,.9],[.8,'#ffffff',.9*pu]]){c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=al;c.beginPath();for(const p of R.L)p.forEach(([x,y],i)=>i?c.lineTo(R.x+x*R.f,R.y+y):c.moveTo(R.x+x*R.f,R.y+y));c.stroke()}c.restore()},o)};
 for(const k in ART){const S=ART[k],von=MT[k].von;HDMON[k]=(m,T,tint)=>{const al=m.act==='die'?Math.max(0,1-m.at/24):1,t0=m.t,t=tick,kr=1.1;
   hdGlow(m.x,m.y-T.h*.5,T.h*.95,S.rgb,(.26+.07*Math.sin(t*.07))*al,1.05);
   ctx.save();ctx.globalAlpha*=al*.8;ctx.strokeStyle=S.g;for(let i=0;i<2;i++){const u=(t*.012+i*.5)%1;ctx.globalAlpha=al*(1-u)*.7;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y+2,T.r*(1+u*1.1),T.r*(1+u*1.1)*.3,0,0,7);ctx.stroke()}ctx.restore();
   const splitter=v=>{for(let i=0;i<9;i++){const a=t*.018+i*.698,z=Math.sin(a);if((z>0)!==v)continue;const x=m.x+Math.cos(a)*(T.r+22),y=m.y-T.h*(.18+(i%4)*.2)+z*9+Math.sin(t*.05+i)*3,s=2.6+i%3;ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(t*.03+i);poly(ctx,[{x:-s,y:0},{x:0,y:-s*1.6},{x:s,y:0},{x:0,y:s*1.6}],OUT);poly(ctx,[{x:-s*.6,y:0},{x:0,y:-s*1.1},{x:s*.6,y:0},{x:0,y:s*1.1}],S.g);ctx.restore()}};
   splitter(false);ctx.save();ctx.translate(m.x,m.y);ctx.scale(kr,kr);ctx.translate(-m.x,-m.y);RI={S,L:risse(k,T),x:m.x,y:m.y,f:m.f};m.t=von;try{(HDMON[von]||HDMON[MT[von].dr])(m,T,tint)}finally{m.t=t0;RI=null}ctx.restore();splitter(true)}}}

// ---------------------------------------------------------- DER GEFALLENE KOENIG: ein Geruest (toter Koenig in Ruestung, zerrissener Umhang), vier Gestalten
KIT.gefallen={cape:1,
 pal:C=>({au:C.F.m1,af:C.F.bone,hand:C.F.bone,lu:C.F.robe2,ll:shade(C.F.m1,-.3),ft:shade(C.F.m1,-.5)}),
 back(D){const{C,c}=D,F=C.F,w=C.wk;const br=BRUCH.st;cape(D,{len:40-br*5,w0:13,w1:27-br*3,rag:9,col:F.cape,amp:.2});cape(D,{len:33-br*4,w0:10,w1:19-br*2,rag:6,col:F.cape2,amp:.26,ph:1.2,dx:1.6});
  D.tf(()=>{const T=D.B.T;const ab=i=>br>[1,0,2,2][i];if(w===0)[[-4,-T-2,-1],[-7,-T*.9,-1.5],[-9,-T*.7,-2]].forEach(([x,y,a],i)=>pg(c,ab(i)?[x,y,x-2,y-3,x-3,y-1.6,x-4,y+2]:[x,y,x-5+a,y-11,x-8+a,y-8,x-4,y+2],'#2c8a96',.8));       // Flossenkamm
   if(w===1)for(let i=0;i<4;i++)pg(c,[-3-i*1.8,-T+i*2.6,ab(i)?-6-i*1.7:-11-i*1.6,ab(i)?-T-1.4+i*3.4:-T-9+i*5,-5-i*1.8,-T+4+i*2.6],i%2?'#3c3438':'#8a1c14',.8);                                  // Obsidiandornen
   if(w===2)for(let i=0;i<4;i++)pg(c,[-2-i*2,-T+i*2,ab(i)?-4.4-i*2.4:-6-i*3.4,ab(i)?-T-3+i*2.6:-T-15+i*4.4,-5.6-i*2,-T+3+i*2],i%2?'#8fd4f0':'#e4faff',.8);                                        // Eiskristalle
   if(w===3)for(const s of[0,1]){if(s?br>0:br>1){qv(c,...BRUCH.kurz(br>2?.3:.5,-3,-T+2,-14-s*5,-T-14+s*7,-20-s*3,-T-3+s*10),1.8,F.bone,.8);continue}qv(c,-3,-T+2,-14-s*5,-T-14+s*7,-20-s*3,-T-3+s*10,1.8,F.bone,.8);qv(c,-14-s*3,-T-6+s*7,-15,-T+2+s*6,-13-s,-T+9+s*5,1.2,F.bone,.7)}})},   // Knochenschwingen
 body(D){const{c,B,C}=D,F=C.F,T=B.T,pu=.55+.45*Math.sin(tick*.09);torso(c,B,F.m1);pg(c,[-B.sw*.9,-T*.94,-B.sw*.1,-T*.98,-B.ww*.2,-T*.3,-B.ww*.9,-T*.42],shade(F.m1,-.35));
  pg(c,[.2,-T*.84,5.4,-T*.8,4.2,-T*.34,.6,-T*.3],'#050308');if(!TINT){const g=c.createRadialGradient(2.6,-T*.58,0,2.6,-T*.58,6);g.addColorStop(0,`rgba(255,255,255,${.9*pu})`);g.addColorStop(.35,`rgba(${F.rgb},${.8*pu})`);g.addColorStop(1,`rgba(${F.rgb},0)`);c.fillStyle=g;c.fillRect(-2,-T*.95,9,T*.8)}
  for(let i=0;i<3;i++)qv(c,.4,-T*.76+i*3.2,3.2,-T*.83+i*3.2,5.4,-T*.72+i*3.2,1.1,F.bone);ln(c,-B.sw*.9,-T*.93,B.sw*.8,-T*.93,1.4,F.m2);ln(c,-B.ww,-T*.2,B.ww+.4,-T*.2,1.6,F.m2);
  ln(c,-3.4,-T*.8,-1.6,-T*.52,.8,F.gc);ln(c,-1.6,-T*.52,-3.4,-T*.34,.8,F.gc);pg(c,[-B.hw-.4,-3.2,B.hw+.9,-3.4,B.hw+.7,-.4,-B.hw-.2,-.2],F.m2,.6);dt(c,2,-1.8,1.5,F.gc,.5)},
 over(D){const{c,S,f,s,C}=D,F=C.F;robe(D,F.robe,{rag:3.6,n:8,up:-2,fo:4.6,bo:6.4});Lp(c,D.tp(3,-1),{x:S.ff.x+f*2.4*s,y:S.ff.y+.6*s},1.4*s,tc(F.m2));Lp(c,D.tp(0,-1),{x:(S.ff.x+S.bf.x)/2,y:S.ff.y+1*s},.8*s,tc(F.robe2))},
 arm(D,sh,el,hd,dk){const{c,s,C}=D,F=C.F,m=dk?shade(F.m1,-.4):F.m1;seg(c,sh,el,0,.95,5*s,m,s);seg(c,el,hd,.1,.6,4.6*s,m,s);const p=mix(el,hd,.6);Lp(c,{x:p.x-2.6*s,y:p.y},{x:p.x+2.6*s,y:p.y},1.2*s,tc(dk?shade(F.m2,-.4):F.m2))},
 leg(D,hp,kn,ft,dk){const{c,s,C}=D;seg(c,kn,ft,.1,.95,5.4*s,dk?shade(C.F.m1,-.5):shade(C.F.m1,-.15),s)},
 head(D){const{c,C}=D,F=C.F,w=C.wk,pu=.6+.4*Math.sin(tick*.11);
  if(w===2)pg(c,[-4.6,1,-6,9,-3,6.4,-1.6,13,.6,7.4,2.6,12,3.8,6,5.4,2],'#f4fbff',.8);if(w===0)for(let i=0;i<4;i++)qv(c,-1+i*1.8,3.4,-2.6+i*1.9,8,-1+i*2.2+Math.sin(tick*.1+i)*1.2,12,1.3,'#3f9a90',.5);
  pg(c,[-4.8,-3.4,-2,-5.8,3.2,-5.6,5.5,-2.4,5.5,1.2,4.2,2.6,4.2,5.2,-.4,5.8,-2.6,3.4,-5,1],F.bone,1.3);pg(c,[-4.8,-3.4,-2,-5.8,3.2,-5.6,5,-3,0,-2.4],shade(F.bone,.25));
  dt(c,1.5,-.5,1.8,'#050308');dt(c,4.6,-.5,1.3,'#050308');dt(c,1.7,-.5,1+pu*.35,F.gc);dt(c,4.6,-.5,.8+pu*.25,F.gc);dt(c,1.7,-.5,.45,'#ffffff');pg(c,[4.2,1.2,5,2.6,3.6,2.6],'#050308');bx(c,.4,3.4,4,.8,'#050308');for(let i=0;i<4;i++)bx(c,.9+i,2.8,.35,2,'#050308');
  // Kronen: Korallen, Glut, Eiszapfen, Knochen
  const z=[[-5.6,-13],[-2.8,-10.5],[.4,-16],[3.4,-10.8],[6.2,-13.4]],kc=[F.m2,'#4a3c40','#bfeaff',F.bone][w],kl=w===1?F.gc:w===2?'#ffffff':shade(kc,.3);
  // Zerbrochene Krone: je Stufe knicken Zacken ab
  z.forEach((q,i)=>{if(BRUCH.st>[1,2,2,0,1][i])q[1]=-8.4});
  for(const[x,y]of z){if(w===0){qv(c,x*.8,-5,x*1.25,y*.7,x*.9,y,1.6,kc,.8);qv(c,x,y*.75,x+1.6,y*.8,x+2.2,y*.98,1,kc,.5)}else{pg(c,[x*.8-1.5,-5,x*(w===3?1.2:1.04),y,x*.8+1.5,-5],kc,.9);pg(c,[x*.8-.4,-5.6,x*(w===3?1.2:1.04),y+1.4,x*.8+.8,-5.6],kl)}}
  bx(c,-5.6,-6.4,11.8,2.8,OUT);bx(c,-5.2,-6,11,2,w===3?shade(F.bone,-.15):F.m2);dt(c,.6,-5,1.2,F.gc);dt(c,-3,-5,.7,'#ffffff');dt(c,4,-5,.7,'#ffffff')},
 front(D){const{c,S,s,f,C}=D,F=C.F,x=S.sh.x,y=S.sh.y-1*s;for(const d of[-1,1])poly(c,[{x:x+d*5.4*s,y:y+1.4*s},{x:x+d*8.6*s,y:y-(C.wk===2?11:8)*s},{x:x+d*1.4*s,y:y-3.4*s}],tc(C.wk===3?F.bone:F.m2));ocirc(c,x,y,5*s,F.m1,s);circ(c,x-.8*s,y-1*s,2.8*s,tc(shade(F.m1,.3)));circ(c,x,y,1.5*s,tc(F.gc));Lp(c,{x:x-4.4*s,y:y+3*s},{x:x+4.4*s,y:y+3*s},1.2*s,tc(F.m2))}};
Object.assign(WPN,{
 kdreizack(c,Q,s,C){Lp(c,Q(-18),Q(34),3.2*s,OUT);Lp(c,Q(-18),Q(34),2*s,tc('#2c7a86'));for(const t of[-10,0,12,24])Lp(c,Q(t,-1.2),Q(t+1.6,1.2),.9*s,tc('#d4b050'));Lp(c,Q(34,-8.4),Q(34,8.4),3.4*s,OUT);Lp(c,Q(34,-8),Q(34,8),2.2*s,tc('#d4b050'));
  for(const[u,l]of[[-8,12],[0,17],[8,12]]){poly(c,[Q(33,u-2.2),Q(34+l*.6,u-1.6),Q(36+l,u),Q(34+l*.6,u+1.6),Q(33,u+2.2)],OUT);poly(c,[Q(34,u-1.3),Q(34+l*.6,u-.9),Q(34.4+l,u),Q(34+l*.6,u+.9),Q(34,u+1.3)],tc('#f0e0a0'));poly(c,[Q(30+l*.8,u-1.2),Q(30+l*.9,u-4.4),Q(34+l*.8,u-1)],tc('#d4b050'))}const o=Q(34);circ(c,o.x,o.y,2.2*s,tc('#5fe8ff'))},
 kflamme(c,Q,s,C){Lp(c,Q(-9),Q(3),3*s,OUT);Lp(c,Q(-9),Q(3),1.8*s,tc('#5a1a14'));Lp(c,Q(3,-7),Q(3,7),3.6*s,OUT);Lp(c,Q(3,-6.6),Q(3,6.6),2.2*s,tc('#c8503a'));const L=[],R=[];for(let i=0;i<=8;i++){const t=4+i*5,w=(i===8?0:3.6+(i%2?1.2:-.6));L.push(Q(t,-w));R.unshift(Q(t,w))}
  c.lineJoin='round';c.beginPath();L.concat(R).forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.strokeStyle=OUT;c.lineWidth=2*s;c.stroke();c.fillStyle=tc('#2c2428');c.fill();Lp(c,Q(6),Q(39),2.2*s,tc('#ff5a14'));Lp(c,Q(6),Q(36),.9*s,tc('#ffe080'));
  if(!TINT)for(let i=0;i<5;i++){const a=Q(10+i*7,-3.4),h=(5+Math.sin(tick*.4+i*2)*2)*s;poly(c,[{x:a.x-2*s,y:a.y},{x:a.x+Math.sin(tick*.3+i)*s,y:a.y-h},{x:a.x+2*s,y:a.y}],'rgba(255,130,30,.8)')}},
 keisaxt(c,Q,s,C){Lp(c,Q(-12),Q(36),3.4*s,OUT);Lp(c,Q(-12),Q(36),2.2*s,tc('#dfeefa'));for(const t of[-6,4,14])Lp(c,Q(t,-1.3),Q(t+2,1.3),1*s,tc('#e8d080'));
  for(const d of[-1,1]){const P=[Q(20,d*1.6),Q(14,d*9),Q(20,d*18),Q(29,d*12),Q(37,d*19),Q(42,d*8),Q(34,d*1.6)];c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.strokeStyle=OUT;c.lineWidth=2*s;c.stroke();c.fillStyle=tc('#7fd0ee');c.fill();poly(c,[Q(22,d*3),Q(20,d*15),Q(29,d*10)],tc('#e8fbff'));poly(c,[Q(30,d*9),Q(37,d*16),Q(38,d*7)],tc('#ffffff'))}poly(c,[Q(35,-2.4),Q(48,0),Q(35,2.4)],OUT);poly(c,[Q(35.6,-1.5),Q(46,0),Q(35.6,1.5)],tc('#dff8ff'));const o=Q(27);circ(c,o.x,o.y,2*s,tc('#9ff4ff'))},
 ksense(c,Q,s,C){Lp(c,Q(-18),Q(36),3.2*s,OUT);Lp(c,Q(-18),Q(36),2*s,tc('#3a2024'));for(const t of[-12,-4,6,16,26])Lp(c,Q(t,-1.4),Q(t,1.4),1.3*s,tc('#d8c4a8'));const a=Q(34,1),b=Q(42,-16),d=Q(24,-33),e=Q(33,-15),g=Q(28,0);c.lineJoin='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y,d.x,d.y);c.quadraticCurveTo(e.x,e.y,g.x,g.y);c.closePath();c.strokeStyle=OUT;c.lineWidth=2.2*s;c.stroke();c.fillStyle=tc('#c8b8b0');c.fill();
  c.beginPath();c.moveTo(Q(29,-1).x,Q(29,-1).y);c.quadraticCurveTo(Q(34,-15).x,Q(34,-15).y,d.x,d.y);c.strokeStyle=tc('#ff4a4a');c.lineWidth=1.3*s;c.stroke();const o=Q(35);circ(c,o.x,o.y,3*s,OUT);circ(c,o.x,o.y,2.3*s,tc('#e6dcc0'));for(const u of[-.9,.9]){const q=Q(35.4,u);circ(c,q.x,q.y,.6*s,tc('#ff2a2a'))}}});
Object.assign(WLEN,{kdreizack:52,kflamme:45,keisaxt:48,ksense:44});
{const idle=[P({lean:-.02,fa1:.9,fa2:1.5,wa:2.95,ba1:.1,ba2:.7,fl1:.26,fl2:.02,bl1:-.26,bl2:-.34}),P({lean:.03,hy:1.2,fa1:.95,fa2:1.58,wa:3,ba1:.16,ba2:.82,fl1:.3,fl2:.04,bl1:-.3,bl2:-.36})],
  wind=P({lean:-.26,hx:-2,fa1:2.5,fa2:3.1,wa:4.2,ba1:1.9,ba2:2.7,fl1:.46,bl1:-.5,bl2:-.5,hd:-.24}),hit=P({lean:.52,hy:4.5,hx:3,fa1:1.2,fa2:1,wa:.9,ba1:-.5,ba2:0,fl1:.95,fl2:.12,bl1:-.75,bl2:-1,hd:.22});
 for(let w=0;w<4;w++){const k='koenig'+w,C=MT[k].C,F=C.F;GIANT[k]={C,idle,wind,hit,
  under(m){const t=tick;hdGlow(m.x,m.y+2,70,F.rgb,.34+.08*Math.sin(t*.08),.28);ctx.save();ctx.translate(m.x,m.y+2);ctx.scale(1,.3);ctx.strokeStyle=F.gc;ctx.globalAlpha=.6;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,52,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,42,0,7);ctx.stroke();ctx.rotate(t*.008);for(let i=0;i<12;i++){const a=i*.5236;ctx.beginPath();ctx.moveTo(Math.cos(a)*42,Math.sin(a)*42);ctx.lineTo(Math.cos(a+.18)*52,Math.sin(a+.18)*52);ctx.stroke()}ctx.restore();
   // Schatten eines Throns hinter ihm
   ctx.save();ctx.globalAlpha=.16+.05*Math.sin(t*.04);ctx.fillStyle=F.gc;const x=m.x,y=m.y;ctx.beginPath();ctx.moveTo(x-34,y);ctx.lineTo(x-30,y-104);ctx.lineTo(x-20,y-122);ctx.lineTo(x-12,y-110);ctx.lineTo(x,y-142);ctx.lineTo(x+12,y-110);ctx.lineTo(x+20,y-122);ctx.lineTo(x+30,y-104);ctx.lineTo(x+34,y);ctx.closePath();ctx.fill();ctx.restore()},
  over(m,S){const t=tick,o=wTip(m,S,C,[42,28,30,34][w]),sl=bossSlam(),q=sl&&sl.age<40?sl.age/40:0;hdGlow(o.x,o.y,24+q*22,F.rgb,.34+q*.35);hdGlow(S.head.x+m.f*7,S.head.y-1,12,F.rgb,.45);ctx.save();for(let i=0;i<16;i++){const l=(t*(w===2?.006:.01)+bHash(i))%1,x=m.x+(bHash(i+20)*2-1)*46+Math.sin(t*.05+i)*6,y=w===2?m.y-130+l*132:m.y-4-l*124;ctx.globalAlpha=Math.sin(l*3.14)*.85;ctx.fillStyle=i%4?F.gc:'#ffffff';const s=1+bHash(i+9)*1.4;ctx.fillRect(x,y,s,w===0?s:s*1.5)}ctx.restore()}};HDMON[k]=drawGiantHD}}

// ---------------------------------------------------------- AUFTRITT UND TOD
// Host: V.au zaehlt den Auftritt herunter. Solange kommt niemand nach, der Boss steht still und kein Treffer zaehlt (hitMon, hurtP).
// Das Bild dazu startet auf jedem Geraet mit dem Ereignis 'bossauf' und laeuft nach tick, haengt also nicht an der Spielregel.
const AUFTRITT=(()=>{
 const DAUER=160,TITEL={kraken:'Schrecken des Hafens',levia:'Herrscher der Tiefe',kraken2:'Was unter dem Tempel schlief',magmatitan:'Der Schmied aus Stein',ignaroth:'Hueter des Goldes',magmatitan2:'Das Herz des Vulkans',frostriese:'Waechter des Gipfels',eiswyrm:'Schlange im ewigen Eis',frostriese2:'Der die Festung zerbrach',arachna:'Mutter des Hains',lich:'Herr der Knochen',arachna2:'Die Brut ist wach',
  koenig0:'Der gefallene Koenig von Atlantis',koenig1:'Der gefallene Koenig der Asche',koenig2:'Der gefallene Koenig des Eises',koenig3:'Der gefallene Koenig der Toten'};
 const art=k=>MT[k].kw!==undefined?'koenig':MT[k].von||k,FA={kraken:'190,90,220',levia:'90,220,255',magmatitan:'255,130,40',ignaroth:'255,150,50',frostriese:'210,240,255',eiswyrm:'190,244,255',arachna:'150,255,110',lich:'176,96,255'};
 const rgb=k=>MT[k].C&&MT[k].C.F?MT[k].C.F.rgb:FA[art(k)];
 let A=null,T=null;                      // A laufender Auftritt {k,t0,V}, T laufender Boss-Tod {k,x,y,t0,V}
 const neu=()=>{if(A&&(A.V!==Wv||tick-A.t0>DAUER+10||tick<A.t0))A=null;if(T&&(T.V!==Wv||tick-T.t0>130||tick<T.t0))T=null};
 EREIGNIS.bossauf=e=>{A={k:e.t,t0:tick,V:Wv}};EREIGNIS.bosstod=e=>{T={k:e.t,x:e.x,y:e.y,t0:tick,V:Wv};A=null};
 // ------- Host
 function beginn(V,m){V.au=DAUER;V.auN=0;ev({k:'bossauf',t:m.t});ev({k:'sfx',s:'bossauftritt'});ev({k:'kam',x:r1(m.x),y:r1(m.y-MT[m.t].h*.35),z:1.4,t:90})}
 const STOSS={kraken:[40,70],levia:[46],magmatitan:[46],ignaroth:[40,66],frostriese:[20,42,64,86],eiswyrm:[36,50],arachna:[60],lich:[70],koenig:[22,48,74,104]};
 function tickA(V){if(!(V.au>0))return false;const n=++V.auN,b=V.M.find(m=>MT[m.t].boss&&m.act!=='die');if(!b){V.au=0;return false}V.au--;const a=art(b.t);
  if(STOSS[a].includes(n)){const l=n===STOSS[a][STOSS[a].length-1];ev({k:'shake',v:l?12:6});ev({k:'sfx',s:l?'roar':'heavy'});ev({k:'dust',x:b.x-18,y:b.y+2,d:1});ev({k:'dust',x:b.x+18,y:b.y+2,d:-1});if(l){ev({k:'ring',x:b.x,y:b.y,r:110,c:MT[b.t].bar||'#ffffff'});ev({k:'puff',x:b.x,y:b.y-20,c:MT[b.t].bar||'#ffffff',n:46})}}return true}
 const zu=()=>!!(Wv&&!Wv.arena&&(Wv.au>0||Wv.sg>0));                                           // gerade zaehlt kein Treffer
 function tod(V,m){V.zl=60;V.proj=V.proj.filter(p=>p.o>=0);ev({k:'bosstod',t:m.t,x:r1(m.x),y:r1(m.y)});ev({k:'kam',x:r1(m.x),y:r1(m.y-MT[m.t].h*.3),z:1.4,t:90});ev({k:'sfx',s:'ult'});ev({k:'shake',v:20});for(const r of[60,110,170])ev({k:'ring',x:m.x,y:m.y,r,c:MT[m.t].bar||'#ffffff'});ev({k:'puff',x:m.x,y:m.y-MT[m.t].h*.5,c:'#ffffff',n:40})}

 // ------- Figur waehrend des Auftritts: jede Art kommt anders ins Bild. q 0..1
 const klipp=y=>{ctx.beginPath();ctx.rect(-200,-200,900,200+y);ctx.clip()};
 function figur(m,mal){neu();if(m.act==='die'){const at=m.at;if(at>0)m.at=at/3;try{mal(m)}finally{m.at=at}return}                // Bosse sterben dreimal so langsam
  if(!A||A.k!==m.t||tick-A.t0>=DAUER-50){mal(m);return}const t=tick-A.t0,a=art(m.t),T0=MT[m.t],x=m.x,y=m.y,R=rgb(m.t),e=(a,b)=>ease(clamp((t-a)/(b-a),0,1));ctx.save();
  const weg=(dx,dy,k=1,al=1)=>{ctx.globalAlpha*=al;ctx.translate(x+dx,y+dy);ctx.scale(k,k);ctx.translate(-x,-y)};
  switch(a){
   case'kraken':{const q=e(16,74),f=1-q;teich(x,y,78*e(0,24),'20,60,110',t);klipp(y+10);weg(Math.sin(t*.5)*3*f,f*110);mal(m);ctx.restore();ctx.save();spritz(x,y,t,14,80,'#d8f6ff',26);break}
   case'levia':{const q=t<46?e(26,46)*1.12:1.12-.12*e(46,66);teich(x-m.f*20,y,80*e(0,26),'10,70,110',t);klipp(y+10);weg(0,(1-q)*140);mal(m);ctx.restore();ctx.save();spritz(x,y,t,28,70,'#bff6ff',34);break}
   case'ignaroth':{const q=e(18,66);teich(x-m.f*20,y,82*e(0,24),'230,80,10',t);klipp(y+10);weg(0,(1-q)*150);mal(m);ctx.restore();ctx.save();spritz(x,y,t,18,84,'#ffb040',34);break}
   case'eiswyrm':{const q=e(34,56);for(let i=0;i<11;i++){const w=i*.571,l=70*e(0,34)*(.7+.3*bHash(i));ctx.strokeStyle='#eafcff';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(w)*l*.5+4,y+Math.sin(w)*l*.16);ctx.lineTo(x+Math.cos(w)*l,y+Math.sin(w)*l*.36);ctx.stroke()}klipp(y+10);weg(Math.sin(t*.8)*2*(1-q),(1-q)*140);mal(m);ctx.restore();ctx.save();splitter(x,y,t-36);break}
   case'magmatitan':{const q=clamp((t-12)/34,0,1),h=(1-q*q)*230;if(t<46){ell(ctx,x,y,60*q,14*q,'rgba(0,0,0,.45)');for(let i=0;i<6;i++)circ(ctx,x+i*9*(1-q*.4),y-60-h-i*22,34-i*4,`rgba(255,${150-i*18},40,${.34-i*.045})`)}const s=t<46?0:Math.max(0,1-(t-46)/14)*.14;ctx.translate(x,y-h);ctx.scale(1+s,1-s);ctx.translate(-x,-y);mal(m);ctx.restore();ctx.save();if(t>=46)splitter(x,y,t-46,'#ff8a30');break}
   case'frostriese':case'koenig':{const q=e(a==='koenig'?14:4,a==='koenig'?100:84),k=.5+.5*q,gy=100,Y=gy+(y-gy)*q;if(a==='koenig'){const al=1-e(120,DAUER-50);hdGlow(240,74,60+q*30,R,.5*(1-q*.6),1.2);ctx.save();ctx.globalAlpha*=.26*(1-al*.3);poly(ctx,[{x:228,y:-4},{x:252,y:-4},{x:x+58,y:Y+8},{x:x-58,y:Y+8}],`rgb(${R})`);ctx.restore()}
     weg((240-x)*(1-q),Y-y-Math.abs(Math.sin(t*.14))*4*(1-q),k,a==='koenig'?1:clamp(t/12,0,1));mal(m);break}   // der Koenig stand schon da (koenig_wacht.js)
   case'arachna':{const q=clamp((t-8)/52,0,1),h=(1-ease(q))*250,sw=Math.sin(t*.09)*16*(1-q);ctx.strokeStyle='rgba(236,246,226,.85)';ctx.lineWidth=1.6;if(t<64)for(const s of[-5,5]){ctx.beginPath();ctx.moveTo(x+s*.4,-10);ctx.lineTo(x+sw+s,y-h-50);ctx.stroke()}ell(ctx,x,y,56*q,13*q,'rgba(0,0,0,.4)');weg(sw,-h);mal(m);ctx.restore();ctx.save();if(t>=60)splitter(x,y,t-60,'#9aff6a');break}
   default:{const q=e(30,86);for(let i=0;i<22;i++){const w=i*.9+t*.05,d=(1-e(4,70))*(120+bHash(i)*90),X=x+Math.cos(w)*d,Y=y-60+Math.sin(w)*d*.6-bHash(i+5)*30*(1-q);hdGlow(X,Y,13,R,.4*(1-q));circ(ctx,X,Y,2.2,`rgba(236,214,255,${1-q})`)}for(let i=0;i<7;i++)ell(ctx,x+Math.sin(t*.04+i*2)*26,y-i*17,34,11,`rgba(60,20,100,${.3*(1-q)*e(6,24)})`);weg(0,-20*(1-q),1,q);mal(m)}}
  ctx.restore()}
 function teich(x,y,r,c,t){if(r<1)return;ctx.save();ctx.translate(x,y+2);ctx.scale(1,.28);const g=ctx.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,`rgba(${c},.95)`);g.addColorStop(.7,`rgba(${c},.6)`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,r*((t*.02+i/3)%1),t*.1+i,t*.1+i+4);ctx.stroke()}ctx.restore()}
 function spritz(x,y,t,a,b,c,n){if(t<a||t>b+20)return;const al=1-clamp((t-b)/20,0,1);ctx.save();ctx.fillStyle=c;for(let i=0;i<n;i++){const u=((t-a)*.035+bHash(i))%1,d=(bHash(i+30)*2-1)*(40+u*40);ctx.globalAlpha=al*(1-u)*.9;const s=1.4+bHash(i+9)*2.4;ctx.fillRect(x+d,y+4-Math.sin(u*3.14)*(34+bHash(i+3)*50),s,s)}ctx.restore()}
 function splitter(x,y,t,c='#cff4ff'){if(t<0||t>46)return;ctx.save();ctx.globalAlpha=1-t/46;for(let i=0;i<18;i++){const a=-3.14*bHash(i+2),v=2+bHash(i)*3.4,X=x+Math.cos(a)*v*t*1.2,Y=y+Math.sin(a)*v*t+.09*t*t,s=3+bHash(i+7)*5;ctx.save();ctx.translate(X,Y);ctx.rotate(t*.1*(i%2?1:-1)+i);poly(ctx,[{x:-s,y:s*.6},{x:0,y:-s},{x:s*.8,y:s*.5}],i%3?c:'#ffffff');ctx.restore()}ctx.restore()}

 // ------- ueber allem: Balken, Name, Titel. Beim Tod: Blitz, Strahlen, BESIEGT
 const gross=n=>n.length>18?16:24,FL=()=>CW;
 function zeichne(){neu();if(A){const t=tick-A.t0,k=A.k,c=MT[k].bar||'#ffffff',q=ease(clamp(t/16,0,1))*(1-ease(clamp((t-DAUER+16)/16,0,1))),b=30*q;ctx.save();ctx.fillStyle='#020408';ctx.fillRect(-OX,0,FL(),b*(MT[k].kw!==undefined?.6:1));ctx.fillRect(-OX,H-b,FL(),b);
   const u=ease(clamp((t-34)/18,0,1))*q;if(u>0){const n=MT[k].sn||MT[k].n.toUpperCase(),g=gross(n),y=190,w=Math.max(n.length*g,TITEL[k].length*8)+50;ctx.globalAlpha=u;const G=ctx.createLinearGradient(W/2-w/2-40,0,W/2+w/2+40,0);G.addColorStop(0,'rgba(2,4,10,0)');G.addColorStop(.2,'rgba(2,4,10,.86)');G.addColorStop(.8,'rgba(2,4,10,.86)');G.addColorStop(1,'rgba(2,4,10,0)');ctx.fillStyle=G;ctx.fillRect(W/2-w/2-40,y-9,w+80,50);ctx.fillStyle=c;const L=(w/2+10)*u;ctx.fillRect(W/2-L,y-9,L*2,1.6);ctx.fillRect(W/2-L,y+40,L*2,1.6);
    txt(n,W/2+(1-u)*60,y+(g===16?3:-1),g,shade(c,.35),'center','#000');txt(TITEL[k],W/2-(1-u)*60,y+27,8,'#ffffff','center')}ctx.restore()}
  if(T){const t=tick-T.t0,c=MT[T.k].bar||'#ffffff';ctx.save();if(t<12){ctx.globalAlpha=(1-t/12)*.85;ctx.fillStyle='#ffffff';ctx.fillRect(-OX,0,FL(),H)}if(MT[T.k].kw===undefined||Wv.wave!==20){const u=ease(clamp((t-14)/14,0,1))*clamp((130-t)/20,0,1),n=(MT[T.k].sn||MT[T.k].n.toUpperCase());if(u>0){ctx.globalAlpha=u;ctx.fillStyle='rgba(2,4,10,.72)';ctx.fillRect(-OX,62,FL(),48);ctx.fillStyle='#ffd040';ctx.fillRect(-OX,62,FL(),1.6);ctx.fillRect(-OX,108,FL(),1.6);txt('BESIEGT',W/2,67,24,'#ffe080','center','#3a2000');txt(n,W/2,96,8,shade(c,.4),'center')}}ctx.restore()}}
 // in der Welt, unter den Figuren: Strahlen aus dem sterbenden Boss
 function strahl(){neu();if(!T)return;const t=tick-T.t0;if(t>100)return;const al=clamp(t/6,0,1)*clamp((100-t)/40,0,1),x=T.x,y=T.y-MT[T.k].h*.45,R=rgb(T.k);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i*.449+t*.012,l=(90+bHash(i)*150)*ease(clamp(t/26,0,1)),w=.045+bHash(i+4)*.06;ctx.globalAlpha=al*(.2+.16*bHash(i+8));poly(ctx,[{x,y},{x:x+Math.cos(a-w)*l,y:y+Math.sin(a-w)*l},{x:x+Math.cos(a+w)*l,y:y+Math.sin(a+w)*l}],i%2?`rgb(${R})`:'#ffffff')}ctx.restore();hdGlow(x,y,90+t,R,.5*al)}
 return{beginn,tick:tickA,tod,zu,figur,zeichne,strahl,an:()=>{neu();return!!A},todAn:()=>{neu();return!!T},DAUER}})();
{const s0=spawnMon;spawnMon=function(e){s0(e);const V=Wv,m=V.M[V.M.length-1];if(m&&MT[m.t].boss&&!m.sAuf){m.sAuf=1;AUFTRITT.beginn(V,m)}};
 const h0=hitMon;hitMon=function(p,m,base,o){return AUFTRITT.zu()?0:h0(p,m,base,o)};
 const u0=hurtP;hurtP=function(p,dmg,src){if(!AUFTRITT.zu())return u0(p,dmg,src)};
 const k0=killMon;killMon=function(p,m){const b=MT[m.t].boss;k0(p,m);if(b&&m.act==='die'){AUFTRITT.tod(Wv,m);REISE.gefallen(Wv,m)}};
 const b0=bossAI;bossAI=function(m){if(Wv.au>0){m.act='walk';m.y+=((MT[m.t].by||122)-m.y)*.2;return}b0(m)};
 const d0=drawMon;drawMon=function(m){if(MT[m.t].boss)AUFTRITT.figur(m,d0);else d0(m)};
 const a0=arenaFX;arenaFX=function(){a0();if(scene==='waves'&&Wv&&!Wv.arena)AUFTRITT.strahl()}}
