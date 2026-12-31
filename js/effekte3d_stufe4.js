// Fallen Thrones - SURVIVAL: EFFEKTE DER STUFE 4 IN 3D. Nur Bild, nie Spielregel (Regeln und Trefferflaechen: survival_truppen.js, survival_bau.js, Werte: survival_stufe4.js)
// =====================================================================================
// Kumpane: tdrache Drachenfeuer (Kegel), tphoenix Feuervogel (fliegt durch alle), tbeben Erdbeben (Kreis). Der sichtbare Rand ist die Flaeche, die trifft.
// Bauten: PFEILORKAN Windring beim Schuss nach allen Seiten, VULKAN Ausbruch, wenn eine Bodenflaeche endet.
// Gelesen wird nur, was auch der Gast hat: x, y, z, vx, vy, age, r, col, o, dazu w und v4 der Bau-Geschosse.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.SRV||typeof H3N==='undefined'||!H3N||typeof TRUPPEN==='undefined')return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS}=FX3.W,{PROJ,WEG}=FX3,{ring,flamme,zack,FEU}=FX3.SRV,H=H3N.W,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 const kl=(v,a,b)=>v<a?a:v>b?b:v,glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),da=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&scene==='arena',je=(f,k)=>{if(f.l===k)return false;f.l=k;return true},hoehe=(x,z)=>K3D.hAt(x,z/YS);
 const M=(f,n,o)=>modell(()=>{H.GL=.6;f()},n,Object.assign({rand:.55},o));
 const scholle=M(()=>{H.GL=.2;H.dreh([[-3,3.8,2.4],[4,3.6,2.1],[10,2.2,1.3,.6],[14,.1,.1,1]],{c:W,n:5,sh:[.7,1.2]})},60,{rand:.6}),
  // Feuervogel: Rumpf mit Schnabel und Schweif, ein Fluegel (rechts und links gespiegelt gedreht)
  vogel=M(()=>{H.GL=2;H.rohr([[-26,0,0],[-14,.6,0],[-3,1,0],[6,1.4,0],[11,2,0]],[.2,2,4.2,3.6,2.4],'#ff7a1e',7);H.kug(12.6,3,0,3.6,3.3,3.1,'#ffb03a',{n:8,m:6});H.rohr([[15,3,0],[17,2.6,0],[21,1.2,0]],[1.6,1.2,.05],'#fff2b0',5);for(const s of[1,-1]){H.kug(14.2,4.2,s*1.9,.9,.9,.7,W,{n:5,m:3});H.rohr([[-10,.6,s*1],[-20,1.6,s*5],[-30,.6,s*7]],[1.4,1.5,.05],'#ff4a1c',4)}H.rohr([[11,5.6,0],[8,10,0],[3,12.6,0]],[1.2,1.3,.05],'#ffe070',4)},4,{rand:.6,schatten:false}),
  fluegel=M(()=>{H.GL=2;const F=['#ffd050','#ffa030','#ff7a20','#ff5418','#e8380e'];for(let i=0;i<5;i++){const a=.25+i*.27;H.rohr([[5-i*2.6,1,2],[5-i*2.6-sin(a)*6,2,9-i*.4],[4-i*2.6-sin(a)*16,.6,(24-i*2.4)*cos(a*.5)]],[1.6,2.2,.06],F[i],4)}},8,{rand:.5,schatten:false});
 const P=(t,f)=>{WEG['a_'+t]=true;PROJ['a_'+t]=(p,m,g,z)=>{if(!da())return;const neu=!m.e;m.e=1;f(p,m,g,z,p.age,neu,je(m,p.age))}};
 const feuer=(x,y,z,n,s,o={})=>{for(let i=0;i<n;i++)flamme.lass(x+rn(-3,3),y,z+rn(-3,3),{l:rn(16,28),vx:(o.vx||0)+rn(-.3,.3),vz:(o.vz||0)+rn(-.3,.3),vy:rn(.5,1.5),a:rn(0,6),c:FEU[i%3],je(q,u){q.s=s*(1-u)}})};

 // DRACHENFEUER: Feuerwand laeuft im Kegel bis zum Rand, danach glueht der Boden kurz
 P('tdrache',(p,f,g,z,k,neu,sch)=>{const a=p.col||0,x=p.x,r=p.r||98,B=.98;
  if(neu){const X=x+cos(a)*16,Z=z+sin(a)*16;stern(X,g+20,Z,42,'#ff8a20',10);stern(X,g+20,Z,22,'#fff0b0',7);spane(X,g+18,Z,20,FEU,5.6,{a,w:1});for(const[q,l,c]of[[1.02,20,'#ffb040'],[.78,15,'#fff0c0']])bogen(1,x,g+1.6,z,{a,w:B,r0:8,r1:r*q,l,c,c2:'#ff4a14'});bogen(0,x,g+13,z,{a,w:B,r0:12,r1:r*.96,h:9,l:15,c:'#ffd070',c2:'#ff3a10'});decke(0,x+cos(a)*r*.52,g+1,z+sin(a)*r*.52,{r:r*.52,l:84,g:5,aus:34,c:'#ff6a1c',c2:'#180a06'})}
  if(!sch||k>26)return;const d=r*kl(k/16,0,1);
  if(k<=17){const n=kn(3+Math.round(k/4));for(let i=0;i<n;i++){const w=a+rn(-B,B)*.96,q=d*rn(.82,1),X=x+cos(w)*q,Z=z+sin(w)*q;flamme.lass(X,hoehe(X,Z)+rn(0,5),Z,{l:rn(16,26),vx:cos(w)*rn(1,2.4),vz:sin(w)*rn(1,2.4),vy:rn(.5,1.5),a:rn(0,6),c:FEU[i%3],je(b,u){b.s=(2.6+k*.09)*(1-u)}})}
   const w=a+rn(-.8,.8);ball(x+cos(w)*d*.8,g+10,z+sin(w)*d*.8,rn(4,7),k%2?'#5a4444':'#3a2c2e',{vx:cos(w)*.8,vz:sin(w)*.8,vy:rn(.5,1),l:rn(24,36)});if(k%2===0)spane(x+cos(w)*d,g+9,z+sin(w)*d,3,FEU,2.6,{a:w,w:.5})}
  else if(k%3===0){const w=a+rn(-.85,.85),q=rn(.3,.95)*r,X=x+cos(w)*q,Z=z+sin(w)*q;feuer(X,hoehe(X,Z)+1,Z,2,2.2)}});

 // FEUERVOGEL
 P('tphoenix',(p,f,g,z,k,neu,sch)=>{const x=p.x,vz=p.vy*YS,a=Math.atan2(vz,p.vx),C=cos(a),S=sin(a),y=(typeof p.z==='number'?p.z:g)+19+sin(k*.35)*1.6,t=bt(),rest=p.r-k,s=1.15*glatt(k/5+.35)*(rest<5?.6+rest*.08:1),fl=.42+.5*sin(t*.42);
  if(neu){stern(x,y,z,44,'#ff9a30',10);stern(x,y,z,22,W,6);spane(x,y,z,18,FEU,5,{a,w:.8});ring(x,g,z,34,14,'#ffd070','#ff5a1c')}
  vogel.zeig(x,y,z,{a,n:.05*sin(t*.3),s});fluegel.zeig(x,y+1,z,{a,r:-fl,s});fluegel.zeig(x,y+1,z,{a,r:fl,s:[s,s,-s]});if(!sch)return;
  for(let i=0;i<kn(3);i++){const q=rn(-18,18);flamme.lass(x-C*rn(6,22)-S*q,y+rn(-5,3),z-S*rn(6,22)+C*q,{l:rn(14,24),vx:-C*.6,vz:-S*.6,vy:rn(.1,.7),a:rn(0,6),c:FEU[i%3],je(b,u){b.s=2.5*(1-u)}})}
  if(k%2===0){decke(0,x,g+1,z,{r:17,l:44,g:2,aus:26,c:'#ff7a20',c2:'#160a06'});spane(x-C*10,y,z-S*10,2,['#fff0b0','#ffb030'],2.4,{a:a+PI,w:.6})}
  if(rest<=1){stern(x,y,z,48,'#ff8a20',10);ring(x,g,z,38,15,'#ffc050','#ff4a14');spane(x,y,z,22,FEU,5.4);feuer(x,g+2,z,kn(12),3.4)}});

 // ERDBEBEN: Welle aus Schollen laeuft vom Golem nach aussen, in den Rissen leuchtet es
 P('tbeben',(p,f,g,z,k,neu,sch)=>{const r=p.r||84,x=p.x,RI='#5ff0cc';
  if(neu){for(const[q,l,c]of[[1.03,20,'#e8e0d0'],[.78,16,RI],[.45,12,W]])ring(x,g,z,r*q,l,c,'#8a7a68',10);stern(x,g+10,z,46,'#d8fff2',9);spane(x,g+8,z,20,[W,RI,'#c8b8a0'],5.2);brocken(x,g+4,z,10,STEIN(),3);decke(3,x,g+1,z,{r:r*.98,l:96,g:10,aus:40,c:'#2a221c'});decke(0,x,g+1.2,z,{r:r*.6,l:60,g:6,aus:30,c:RI,c2:'#0c1a18'});
   for(let i=0;i<7;i++){const a=i/7*TAU+rn(-.2,.2);zack.lass(x+cos(a)*6,g+2.4,z+sin(a)*6,{l:34,a,n:-PI/2,c:RI,je(b,u){const e=glatt(b.t/9);b.s=[1.9*(1-u),(r-12)/10*e,1.9*(1-u)]}})}}
  if(!sch||k>13)return;const d=r*kl(k/12,0,1);if(k%3===0&&d>14){const n=4+Math.round(k*.75),o=k*.7;for(let i=0;i<n;i++){const w=o+i/n*TAU+rn(-.1,.1),q=Math.min(d,r-7),X=x+cos(w)*q,Z=z+sin(w)*q,h=rn(.7,1.1)*(.75+k/26);scholle.lass(X,hoehe(X,Z)-3,Z,{l:36,a:w,n:-.34,c:i%2?STEIN():ERDE(),je(b,u){const e=Math.min(1,b.t/4)*(u>.6?(1-u)/.4:1);b.s=[h,h*Math.max(.02,e),h]}})}}
  for(let i=0;i<kn(3);i++){const w=rn(0,TAU);ball(x+cos(w)*d,g+3,z+sin(w)*d,rn(3.6,6.4),ERDE(),{vx:cos(w)*1.4,vz:sin(w)*1.4,vy:rn(.3,.9),l:rn(22,36)})}});

 // ---------------------------------------------------------- BAUTEN. Ein Geschoss der Stufe 4 im ersten Bild: gehoert es zu einem Ausbruch oder zu einem Orkan-Schuss, gibt es dort einmal einen Effekt
 const ORT=new Map();   // zuletzt gezeigte Orte, damit drei Brocken oder zwoelf Pfeile nur einen Effekt ausloesen
 const einmal=k=>{const t=bt();for(const[q,s]of ORT)if(t-s>40||t<s)ORT.delete(q);if(ORT.has(k))return false;ORT.set(k,t);return true};
 const amBau=(x,y,o,ty,d)=>(Wv.bau||[]).find(b=>b&&b.ty===ty&&b.o===o&&Math.hypot(b.x-x,(b.y-y)*YS)<d);
 const vor=(t,f)=>{const alt=PROJ[t];if(!alt)return;PROJ[t]=(p,m,g,z)=>{if(p.v4&&!m.v4&&da()){m.v4=1;if(p.age<9)try{f(p,p.x-(p.vx||0)*p.age,p.y-(p.vy||0)*p.age)}catch(e){console.error('Stufe-4-Effekt',t,e)}}return alt(p,m,g,z)}};
 // Ausbruch: Feuersaeule und Brocken, bei Eis springt das Feld in Splitter
 vor('a_bgran',(p,x,y)=>{if(amBau(x,y,p.o,'mortar',13)||!einmal('v'+Math.round(x)+','+Math.round(y)))return;const z=y*YS,g=hoehe(x,z),eis=p.w==='frost',r=eis?58:p.w==='inferno'?62:44,c=eis?'#7fdcff':'#ff7a1e',d=STUFE4.dichte(),kn=n=>FX3.W.kn(n*d),ce=n=>Math.ceil(n*d);
  stern(x,g+16,z,60,c,11);stern(x,g+16,z,32,W,7);for(const[q,l,k]of[[1,20,c],[.66,14,W]])ring(x,g,z,r*q,l,k,eis?'#2a8ad8':'#ff3a10');spane(x,g+10,z,ce(26),eis?[W,'#7fdcff','#c8f2ff']:FEU,6.2);brocken(x,g+4,z,ce(9),eis?'#c8f0ff':STEIN(),3);decke(0,x,g+1,z,{r:r*.8,l:70,g:3,aus:30,c,c2:eis?'#0c1c2c':'#180a06'});
  if(eis)for(let i=0,m=kn(14);i<m;i++){const a=i/m*TAU,q=r*rn(.3,.8);scholle.lass(x+cos(a)*q,g-2,z+sin(a)*q,{l:rn(26,38),a,n:-.4,c:i%2?'#dff8ff':'#8fdcff',je(b,u){const e=Math.min(1,b.t/3)*(u>.6?(1-u)/.4:1);b.s=[.8,1.3*Math.max(.02,e),.8]}})}
  else for(let i=0;i<kn(24);i++){const a=rn(0,TAU),q=rn(0,r*.45);flamme.lass(x+cos(a)*q,g+1,z+sin(a)*q,{l:rn(22,40),vx:cos(a)*.5,vz:sin(a)*.5,vy:rn(1.4,3.6),a,c:FEU[i%3],je(b,u){b.s=4*(1-u)}})}
  for(let i=0;i<kn(9);i++){const a=rn(0,TAU);ball(x+cos(a)*r*.4,g+6,z+sin(a)*r*.4,rn(5,9),eis?i%2?'#e8fbff':'#a8dcf4':i%2?'#5a4646':'#33282a',{vx:cos(a)*1.2,vz:sin(a)*1.2,vy:rn(.5,1.4),l:rn(30,46)})}});
 // Orkan: der Windring geht nur bei Pfeilen los, die nicht zum Ziel fliegen (b.aim zeigt zum Ziel)
 vor('a_bpfeil',(p,x,y)=>{const b=amBau(x,y,p.o,'arrow',13);if(!b||b.w1!=='schnell')return;const w=Math.atan2(p.vy*YS,p.vx)-(b.aim||0);if(cos(w)>.6||!einmal('o'+b.id))return;const z=b.y*YS,g=b.z||hoehe(b.x,z),c=BAU3D.WF[b.w2]||'#ffc83a';
  for(const[h,q,l]of[[34,1,14],[22,.8,11]])bogen(0,b.x,g+h,z,{w:PI,r0:14,r1:58*q,h:5,l,c:'#fff6dc',c2:c});ring(b.x,g,z,52,14,c,W);spane(b.x,g+36,z,Math.ceil(18*STUFE4.dichte()),[W,c],5)});
})();
