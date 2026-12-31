// Fallen Thrones - SURVIVAL: 3D-Effekte des grossen KRAKEN (survival_kraken.js). Nur Bild. Werkzeug FX3.W und BOSS2.FX wie effekte3d_boss2.js
// =====================================================================================
// Kein grosser Wasserspiegel: der kostet am Handy viel und verdeckt Zeichen. Wasser sind Baender, Kaemme, Fontaenen und Tropfen, alles beim Laden vorgebaut.
(()=>{
 if(typeof FX3==='undefined'||!FX3||!FX3.W||typeof KRAKEN==='undefined'||!KRAKEN||typeof BOSS2==='undefined'||!BOSS2.FX||typeof H3N==='undefined')return;
 const{modell,bt,ball,brocken,bogen,stern,rn,kn,YS}=FX3.W,{PROJ,WEG}=FX3,{schlag,kranz,spritz,dunst,bei,vorn,je,flug,tropfen,WAS,SCH}=BOSS2.FX,H=H3N.W,TAU=6.28318,PI=3.1416,{sin,cos,min,max,abs}=Math,W='#ffffff',GLUT=['#ffb0d0','#ff4a7a','#ffb03a'],TIN=['#2a1440','#4a2468','#180a2a'];
 // Strudel: fuenf Wasserbaender, Aussenrand 1, innen frei fuer den roten Kern
 const sog=modell(()=>{H.GL=2;for(let i=0;i<5;i++){const L=[],R=[];for(let j=0;j<=12;j++){const u=j/12,w=i*TAU/5-u*2.5,r=1-u*.6;L.push([cos(w)*r,.012,sin(w)*r]);R.push(.004+.017*sin(u*PI))}H.rohr(L,R,W,4)}},4,{rand:0,schatten:false}),
  // Welle: Kamm laengs z von -1 bis 1, rollt nach +x. Hinten Wasser, oben Gischt. Leuchtet selbst, sonst sieht sie nachts wie Stein aus
  brecher=modell(()=>{H.GL=2;const P=[[-34,0],[-24,8],[-13,18],[-3,28],[6,33],[15,33],[21,29],[22,24],[16,21],[11,14],[9,7],[11,0]],F=['#1a86d8','#2496e4','#3aaef0','#62ccfa','#b8f2ff','#ffffff','#ffffff','#dffaff','#7ad8fa','#40b4f0','#2a9ae4','#1c84d4'].map(c=>H.Q.col(c)),n=10;
   const q=(i,j)=>{const z=-1+2*i/n,h=1+.05*sin(i*2.3+.6);return[P[j][0]+(j>3&&j<8?2.4*sin(i*1.9):0),P[j][1]*h,z]};for(let i=0;i<n;i++)for(let j=0;j<P.length-1;j++){const a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1);H.dr(a,b,c,F[j],F[j],F[j+1],[0,6,a[2]]);H.dr(a,c,d,F[j],F[j+1],F[j+1],[0,6,a[2]])}},10,{rand:0,schatten:false}),
  strahl=modell(()=>{H.GL=2;H.dreh([[0,7],[14,5],[40,3.8],[80,3.4],[110,4.6],[122,2.4],[126,.2]],{c:W,n:8,sh:[.86,1.05]})},6,{rand:.5,schatten:false});
 // Schwaeche: volle goldene Sterne kreisen ueber dem Kopf, ein Goldring liegt um ihn. Steht fuer: jetzt draufhauen
 const goldstern=modell(()=>{H.GL=2;const c=H.Q.col('#ffd23a'),d=H.Q.col('#fff3a0'),P=[];for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=i%2?.44:1;P.push([cos(a)*r,sin(a)*r,0])}for(const s of[.26,-.26])for(let i=0;i<10;i++)H.dr([0,0,s],P[i],P[(i+1)%10],d,c,c,[0,0,0])},8,{rand:.12,schatten:false}),
  goldring=modell(()=>{H.GL=2;const L=[],R=[];for(let i=0;i<=32;i++){const a=i/32*TAU;L.push([cos(a),.012,sin(a)]);R.push(.016)}H.rohr(L,R,W,4)},3,{rand:0,schatten:false}),
  gold=(x,y,z,t,q,r,g,n)=>{for(let i=0;i<n;i++){const b=t*.075+i*TAU/n;goldstern.zeig(x+cos(b)*r,y+3*sin(t*.13+i*2),z+sin(b)*r,{a:t*.09+i,s:g*q,c:W})}};
 const saeule=(x,y,z,s,l=34)=>{for(const[c,w]of[['#5cc0f0',1],['#e8ffff',.6]])strahl.lass(x,y-6,z,{l,a:rn(0,TAU),c,s:1,je(b,u){const h=min(1,b.t/9)*(1-u*u*u),q=w*s*(1-.5*u);b.s=[q+.05,max(.05,h*s*(w<1?1.06:1)),q+.05]}})};
 PROJ.a_mks=(p,f,g,z)=>{const k=p.age,R=p.r,q=min(1,k/26,(p.col-k)/14);if(q<=0)return;const v=.035+.03*min(1,k/60);sog.zeig(p.x,g+1.2,z,{a:-(k*v),s:[R*q,60,R*q],c:'#8fe8ff'});sog.zeig(p.x,g+.8,z,{a:-(k*v*.6)+.6,s:[R*q*.94,40,R*q*.94],c:'#2f8ed8'});
  if(!je(f,k))return;const n=kn(2);for(let i=0;i<n;i++){const a=rn(0,TAU),s=rn(.9,1.8);tropfen.lass(p.x+cos(a)*R,g+3,z+sin(a)*R,{l:34,c:WAS[(k+i)%3],s,s0:s,a0:a,je(b,u){const w=b.a0+u*2.8,r=R*(1-u*.7);b.x=p.x+cos(w)*r;b.z=z+sin(w)*r;b.y=g+4+5*sin(u*PI);b.s=b.s0*(1-.6*u)*q}})}
  if(k%16===0)bogen(1,p.x,g+1.4,z,{w:PI,r0:R,r1:R*.36,l:26,c:'#e8ffff',c2:'#3aa8e8'});if(k>p.col-26&&k%3===0){const a=rn(0,TAU),r=rn(8,58);spritz(p.x+cos(a)*r,g+1,z+sin(a)*r,2,.7,WAS,1.2)}};
 WEG.a_mkw=true;
 PROJ.a_mkw=(p,f,g,z)=>{const k=p.age,l=Math.hypot(p.vx,p.vy*YS)||1,cx=p.vx/l,cz=p.vy*YS/l,q=min(1,(k+2)/6,(p.col-k)/7);if(q<=0)return;const n=max(1,Math.round(p.r/26)),b=p.r/n,a=Math.atan2(cz,cx);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*2*b,h=q*(1+.09*sin(k*.5+i*2));brecher.zeig(p.x-cz*o,g-1,z+cx*o,{a,s:[h,h,b*1.04]})}
  if(!je(f,k))return;const m=kn(3);for(let i=0;i<m;i++){const o=rn(-p.r,p.r),s=rn(.9,1.9);tropfen.lass(p.x-cz*o+cx*10,g+20*q,z+cx*o+cz*10,{l:rn(16,26),vx:cx*4.5+rn(-.6,.6),vz:cz*4.5+rn(-.6,.6),vy:rn(.8,2.2),schwer:.17,c:WAS[i%2],s,s0:s,je:flug})}if(k%5===0)dunst(p.x-cx*18,g+3,z-cz*18,2,p.r*.8,SCH)};
 PROJ.a_mkg=(p,f,g,z)=>{const k=p.age;if(!je(f,k))return;const st=k>=KRAKEN.Z.griff.folgt,a=rn(0,TAU),r=rn(4,p.r);if(k%(st?2:5)===0)ball(p.x+cos(a)*r,g+1,z+sin(a)*r,rn(1.4,3),st?'#e8ffff':'#c07aff',{vy:rn(.7,1.5),l:20});if(st&&k%4===0){spritz(p.x,g+1,z,3,.9,WAS,.9);brocken(p.x+cos(a)*8,g+2,z+sin(a)*8,2,'#6a7c90',1.2)}};
 // ============================================================ AN DER FIGUR
 const ruf=(x,y,z,w,F,h,r)=>{const[X,Z]=vorn(x,z,w,r);bogen(1,X,y+h,Z,{w:PI,r0:6,r1:74,l:17,c:F[0],c2:F[2]})};
 const LEB={
  tkraken(a,f,x,y,z,w,t){const F=a.wut?GLUT:WAS,k=a.at,m=a.ma||'';
   if(a.act==='rise'&&!k){f.vt=(f.vt|0)+1;const r=20+min(60,f.vt*.8);if(t%3===0){const b=rn(0,TAU),q=rn(4,r);ball(x+cos(b)*q,y+1,z+sin(b)*q,rn(1.6,4),'#c8f8ff',{vy:rn(.8,2),l:24})}if(f.vt%18===6)bogen(1,x,y+1.4,z,{w:PI,r0:8,r1:r+30,l:30,c:'#e8ffff',c2:'#3aa8e8'});if(f.vt%9===0){const b=rn(0,TAU);spritz(x+cos(b)*r,y+1,z+sin(b)*r,4,1.2,WAS,1.1)}return}
   if(a.act==='rise'){if(t%2===0){const b=t*.34;for(const o of[0,PI]){spritz(x+cos(b+o)*46,y+1,z+sin(b+o)*46,2,1,WAS,1.1)}}if(k%14===4)bogen(1,x,y+1.4,z,{w:PI,r0:12,r1:104,l:26,c:'#e8ffff',c2:'#3aa8e8'});if(bei(a,f,10)){schlag(x,y,z,64,1);saeule(x,y,z,1.1)}if(bei(a,f,34)){kranz(x,y,z,52,18,WAS,1.7);dunst(x,y+4,z,10,60,SCH)}return}
   if(m==='auf'||m==='wut'){if(k>=16&&k<60&&k%8===0)ruf(x,y,z,w,F,70,26);if(k>=16&&k<56&&k%4===0){const b=rn(0,TAU);spritz(x+cos(b)*30,y+rn(20,80),z+sin(b)*30,3,1.6,F,1)}if(m==='wut'&&(bei(a,f,20)||bei(a,f,38))){schlag(x,y,z,70,1);for(let i=0;i<4;i++){const b=i*TAU/4+k;saeule(x+cos(b)*54,y,z+sin(b)*54,.5,26)}}if(m==='auf'&&bei(a,f,96))dunst(x,y+2,z,8,50,SCH)}
   if(m==='a2'&&k>=29&&k<37){const[X,Z]=vorn(x,z,w,34);for(let i=0;i<2;i++)ball(X+rn(-5,5),y+rn(24,34),Z+rn(-5,5),rn(4,8),TIN[(k+i)%3],{vx:cos(w)*rn(2,5),vz:sin(w)*rn(2,5),vy:rn(.6,1.8),l:rn(18,28)})}
   if((m==='a4'||m==='a6')&&k>10&&k<74&&k%5===0){const b=w+rn(-1,1),[X,Z]=vorn(x,z,b,56);spritz(X,y+1,Z,3,.9,WAS,.9);brocken(X,y+2,Z,1,'#6a7c90',1.3)}
   if(m==='a5'&&k<232&&t%6===0){const b=t*.21;spritz(x+cos(b)*50,y+2,z+sin(b)*50,2,1.1,WAS,1)}
   if(m==='a7'){const n=a.wut&&k>=138?k-138:k;if(n>14&&n<84&&n%4===0)for(const s of[1,-1]){const X=x-cos(w)*24-sin(w)*s*rn(20,70),Z=z-sin(w)*24+cos(w)*s*rn(20,70);spritz(X,y+1,Z,2,.6,WAS,1.5)}if(bei(a,f,a.wut&&k>=138?236:96)){const[X,Z]=vorn(x,z,w,22);schlag(X,y,Z,58,1)}}
   if(m==='a8'&&(k===20||k===74))ruf(x,y,z,w,F,80,4);
   if(m==='matt'){const[SX,SZ]=vorn(x,z,w,26);
    if(k%26===2)bogen(1,x,y+1.6,z,{w:PI,r0:78,r1:44,l:26,c:'#fff6a0',c2:'#e8a020'});if(k%5===0){const b=rn(0,TAU);ball(x+cos(b)*52,y+2,z+sin(b)*52,rn(1.6,3),k%2?'#fff6a0':'#ffd040',{vy:rn(.8,1.6),l:22})}
    if(k%16===3)spritz(SX,y+20,SZ,2,.7,WAS,.7);if(bei(a,f,12)){dunst(x,y+2,z,10,64,SCH);bogen(1,x,y+1.4,z,{w:PI,r0:20,r1:96,l:22,c:'#fff6a0',c2:'#c89030'})}}
   if(a.act==='walk'&&t%12===0){const b=w+rn(-1.6,1.6),[X,Z]=vorn(x,z,b,46);spritz(X,y+1,Z,3,.9,WAS,.7)}
   if(a.wut&&t%5===0){const b=rn(0,TAU),r=rn(20,34);ball(x+cos(b)*r,y+rn(24,96),z+sin(b)*r,rn(1.4,3.2),GLUT[t%3],{vy:rn(.7,1.4),l:24})}else if(t%11===0){const b=rn(0,TAU);ball(x+cos(b)*34,y+rn(6,60),z+sin(b)*34,rn(1.2,2.4),'#c8f8ff',{vy:.8,l:26})}},
  ktent(a,f,x,y,z,w,t){const m=a.ma||'';if(a.act==='rise'){if(bei(a,f,1)){saeule(x,y,z,.62,26);brocken(x,y+4,z,9,'#6a7c90',2.6);spritz(x,y+4,z,14,2,WAS,1.3)}return}
   if(m==='ab'&&t%4===0)spritz(x,y+1,z,3,.9,WAS,.8);if(m==='halt'&&t%9===0){const[X,Z]=vorn(x,z,w,17);spritz(X,y+40,Z,2,.8,WAS,.6);bogen(1,X,y+1.2,Z,{w:PI,r0:20,r1:9,l:12,c:'#e8c8ff',c2:'#7a2ad0'})}if(a.wut&&t%14===0)ball(x+rn(-8,8),y+rn(10,60),z+rn(-8,8),rn(1.2,2.4),GLUT[t%3],{vy:1,l:20})}};
 const TOD={
  tkraken(a,f,x,y,z,w,t){const k=a.at;for(const n of[8,24,40,54])if(bei(a,f,n)){const b=n*1.7+w;schlag(x+cos(b)*22,y+20+n*.7,z+sin(b)*22,40,n%16?0:1);spritz(x,y+60,z,10,2.4,GLUT,1)}if(k<66&&k%10===0)ruf(x,y,z,w,GLUT,70,14);
   if(bei(a,f,72)){schlag(x,y,z,104,1);kranz(x,y,z,60,18,WAS,2);dunst(x,y+4,z,14,80,SCH)}
   if(k>=80&&k<126){if(k%3===0){const b=rn(0,TAU);spritz(x+cos(b)*70,y+1,z+sin(b)*70,2,.8,WAS,1.2)}if(k%5===0){const b=rn(0,TAU),r=rn(0,30);ball(x+cos(b)*r,y+4,z+sin(b)*r,rn(3,7),TIN[t%3],{vy:1.6,l:34})}}
   if(bei(a,f,116)){saeule(x,y,z,1.7,46);kranz(x,y,z,34,14,WAS,2.2);stern(x,y+50,z,80,'#c8f8ff',16);spritz(x,y+12,z,30,3.6,WAS,1.8);for(const r of[90,150])bogen(1,x,y+1.8,z,{w:PI,r0:12,r1:r,l:24+r*.08,c:'#e8ffff',c2:'#3aa8e8'})}},
  ktent(a,f,x,y,z,w,t){if(bei(a,f,1)){spritz(x,y+20,z,14,2.4,a.wut?GLUT:WAS,1.3);stern(x,y+26,z,34,'#fff6a0',9)}if(bei(a,f,11)){const[X,Z]=vorn(x,z,w,30);dunst(X,y+2,Z,6,34,SCH);bogen(1,x,y+1.4,z,{w:PI,r0:8,r1:46,l:16,c:'#e8ffff',c2:'#3aa8e8'})}}};
 // Jedes Bild: Dinge aus zeig() leben nur ein Bild lang, sie duerfen nicht am Schritt haengen, sonst flackern sie auf schnellen Bildschirmen
 const steht=(a,f,x,y,z,w,t)=>{const k=a.at,m=a.ma||'';
  if(a.kind==='ktent'){if(m==='steckt'&&a.act!=='die'){const[X,Z]=vorn(x,z,w,16);gold(X,y+64,Z,t,1,13,4.6,3)}return}
  if(a.act==='die'){if(k>=80&&k<126){const q=min(1,(k-80)/12,(126-k)/8);sog.zeig(x,y+1.4,z,{a:-k*.11,s:[112*q,60,112*q],c:'#8fe8ff'});sog.zeig(x,y+1,z,{a:-k*.07+1,s:[84*q,46,84*q],c:'#2f8ed8'});}return}
  if(a.act==='rise'){const n=f.vt|0,q=min(1,(n-16)/30,1-k/24);if(q>.02)sog.zeig(x,y+1.2,z,{a:-t*.07,s:[90*q,60,90*q],c:'#8fe8ff'});return}
  if(m==='matt'){const q=min(1,k/10),r=(64+3*sin(t*.2))*q,[X,Z]=vorn(x,z,w,26);if(q<=0)return;gold(X,y+70,Z,t,q,30,8.5,4);goldring.zeig(x,y+1.4,z,{s:[r,60,r],c:'#ffd23a'})}};
 // RIESEN: beim Auftritt und beim Bruch in die Wut steigen riesige Tentakel hinter ihm am Rand der Arena auf. Nur Bild, ohne Treffer. Immer auf der fernen Seite der eigenen Kamera, darum verdecken sie weder Zeichen noch Helden
 const RIES={n:4,weit:235,gr:2.5,dauer:165,w:[-.38,.42,-.95,1]},RI=RIES.w.map((_,i)=>({kind:'ktent',mon:true,id:'riese'+i,o:-1,slot:i*2+1,act:'idle',at:0,ma:'',wut:0,flash:0,x:0,y:0,z:0,w:0}));let RF=null;
 function riesen(a0,a,x,y,z){const f=MERK.get(a.id);if(!f)return;const t=bt(),m=a.ma||'';if(a.act!=='die'&&(m==='auf'&&a.at>=8&&a.at<40||m==='wut'&&a.at>=4&&a.at<36)&&f.rm!==m){f.rm=m;f.r0=t-(a.at-(m==='auf'?8:4));RF=f;const v=K3D.view(Wv,mySlot()),q=K3D.toWorldD(v,0,-1),b=Math.atan2(q[1]*YS,q[0]),M=K3D.M;
   RI.forEach((e,i)=>{const c=cos(b+RIES.w[i]),s=sin(b+RIES.w[i]);let r=120;for(;r<RIES.weit+(i>1?0:30);r+=10){const X=x+c*r,Z=z+s*r;if(X<6||Z<6||X>M.w-6||Z>M.h*YS-6)break}e.x=x+c*r;e.z=z+s*r;e.y=K3D.hAt(clamp(e.x,8,M.w-8),clamp(e.z/YS,8,M.h-8));e.w=b+PI+(i%2?-.5:.5)})}
  if(RF!==f||f.r0==null)return;const k=t-f.r0,n=max(2,min(RIES.n,kn(RIES.n)));if(k>RIES.dauer+60){f.r0=null;return}
  for(let i=0;i<n;i++){const e=RI[i],u=k-i*7;if(u<0)continue;const A=u<30?'rise':'idle',d=u-RIES.dauer+20;if(d>26)continue;e.act=A;e.ma=d>0?'ab':'';e.at=A==='rise'?u:d>0?d:u-30;e.wut=a.wut?1:0;a0(e,e.id,e.x,e.y,e.z,e.w,null,RIES.gr);if(u===1&&f.ru!==t+i*1e6){f.ru=t+i*1e6;saeule(e.x,e.y,e.z,1.5,36);dunst(e.x,e.y+6,e.z,6,50,SCH)}}}
 const MERK=new Map();let WV=null;
 const lebend=(a,x,y,z,w)=>{if(WV!==Wv){WV=Wv;MERK.clear()}let f=MERK.get(a.id);if(!f)MERK.set(a.id,f={l:-1,va:a.at-1,vk:''});const t=bt(),key=a.act+(a.ma||'');steht(a,f,x,y,z,w,t);if(f.l===t)return;f.l=t;if(key!==f.vk)f.va=-1;(a.act==='die'?TOD:LEB)[a.kind](a,f,x,y,z,w,t);f.va=a.at;f.vk=key};
 {const s0=startArena;startArena=function(...a){const r=s0(...a);if(Wv&&Wv.srv&&typeof H3D!=='undefined'&&!H3D._kr){H3D._kr=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr){const r=a0(a,id,x,y,z,w,tc,gr);if(r&&a&&a.mon&&LEB[a.kind]&&Wv&&Wv.srv&&a.id!=null){lebend(a,x,y,z,w);if(a.kind==='tkraken')riesen(a0,a,x,y,z)}return r}}return r}}
 // ============================================================ KAMERA: der Kraken ist gross. Naehe zu ihm: ein Stueck weiter weg und etwas zu ihm hin, bei Auftritt, Wut und Tod deutlich. Der eigene Held bleibt immer im Bild
 if(typeof KAM!=='undefined'){let V0=null,tk=0,k=0,w=0,X=0,Y=0;
  const lauf=()=>{const V=Wv;if(V!==V0){V0=V;k=w=0;tk=tick;return}let n=min(30,tick-tk);if(n<=0)return;tk=tick;let zk=0,zw=0;const p=V.srv&&V.phase==='fight'&&V.P[mySlot()];
   if(p&&!p.gone&&!(V.du&&typeof SDUELLB!=='undefined'&&SDUELLB.offen&&SDUELLB.offen())){let m=null,d=1e9;for(const a of V.al)if(a.kind==='tkraken'){const q=Math.hypot(a.x-p.x,(a.y-p.y)*YS);if(q<d){d=q;m=a}}
    if(m&&d<340){const g=m.act==='rise'||m.act==='die'&&m.at<124||m.ma==='auf'||m.ma==='wut',e=min(1,(340-d)/90);zk=(g?.5:.2)*e*min(1,150/max(1,d*(g?.5:.2)));zw=(g?.26:.14)*e;const f=k<.01?1:.1;X+=(m.x-X)*f;Y+=(m.y-Y)*f}}
   while(n-->0){k+=(zk-k)*.05;w+=(zw-w)*.05}};
  const a0=KAM.zug,z0=KAM.zoom;KAM.zug=function(p){const q=a0.apply(this,arguments);if(!Wv||!Wv.srv||!q)return q;lauf();return k<.004?q:Object.assign({},q,{x:q.x+(X-q.x)*k,y:q.y+(Y-q.y)*k})};
  KAM.zoom=function(){const z=z0.apply(this,arguments);if(!Wv||!Wv.srv||w<.004)return z;const n=typeof KAMN!=='undefined'&&KAMN.abstand?KAMN.abstand():1;return z*max(1-w,min(1,n/1.4))}}})();
