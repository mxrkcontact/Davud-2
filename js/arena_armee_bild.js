// Fallen Thrones - Spielart WILDE ARMEE: Bild und Anzeige. Nur Bild, nie Spielregel. Regeln: arena_armee.js
// 3D: beide Throne in Teamfarbe (heil, angeschlagen, Truemmer) mit Schutzkuppel. Monster: Ring am Boden und Lebensbalken in Teamfarbe, Wilde haben gelbe Balken und keinen Ring
// =====================================================================================
const ARMEEB=(()=>{
 const YS=1.25,TAU=6.2832,G='#ffd040',GD='#a8700c',WILD='#ffd23a',A=()=>Wv.ar,an=()=>ARMEE.an();
 // ---------------------------------------------------------- THRONE IN 3D
 function sitz(R,B,c,heil){const{K}=R,{colL,mul,prism,box}=K,g=colL(G),gd=colL(GD),gh=colL('#fff0b0'),st=colL('#5a5470'),dk=colL('#2c2440'),k=heil?1:.72,C=mul(c,k),q=(x)=>mul(x,k);
  prism(B,0,0,0,4,27,25,10,q(mul(st,.8)),q(mul(st,1.2)));prism(B,0,0,4,7,22,21,10,mul(C,.7),C);box(B,-13,13,7,20,-10,12,dk,mul(dk,.8));box(B,-11,11,20,23,-8,11.5,C,mul(C,.7));box(B,-10,10,8,19,11.8,13,C,mul(C,.75));
  box(B,-14.5,14.5,7,heil?52:44,-15,-9,q(gd),q(mul(gd,.8)));box(B,-11,11,23,heil?47:40,-9.2,-7.8,C,mul(C,.75));box(B,-11,11,12,heil?47:40,-16.2,-15,C,mul(C,.75));for(const s of[-1,1]){if(heil||s<0){box(B,s*14.5-3,s*14.5+3,7,31,-13,11,q(g),q(mul(gd,.9)));prism(B,s*14.5,11,24,32,3.8,3.8,7,q(g),q(gh))}prism(B,s*14.5,-12,7,heil||s<0?56:40,3.4,3,7,q(gd),q(g));if(heil||s<0)prism(B,s*14.5,-12,56,64,4,0,7,q(g),q(gh))}
  if(heil){box(B,-12,12,52,55,-14.5,-9.5,g,gh);for(const[x,h]of[[-8,8],[0,14],[8,8]])prism(B,x,-12,55,55+h,3.4,0,5,g,gh);prism(B,0,-8,46,52,3.2,2.4,6,C,mul(c,1.4))}
  else for(let i=0;i<7;i++){const a=K.hs(i,3)*TAU,r=19+K.hs(i,5)*7,w=2+K.hs(i,7)*3;box(B,Math.cos(a)*r-w,Math.cos(a)*r+w,0,2+K.hs(i,9)*5,Math.sin(a)*r-w,Math.sin(a)*r+w,i%2?q(gd):q(st),mul(dk,.9))}}
 function netz(R,V){const{K}=R,{colL,mul,box,quad,wa,prism}=K;R.th=V.ar.th.map((s,t)=>{const c=colL(TCOL[t]),T=[1,0].map(h=>SPIEL.teil(R,B=>sitz(R,B,c,h),'lack',1.5));
   T.push(SPIEL.teil(R,B=>{for(let i=0;i<15;i++){const a=K.hs(i,1)*TAU,r=K.hs(i,2)*22,w=3+K.hs(i,3)*6,x=Math.cos(a)*r,z=Math.sin(a)*r;box(B,x-w,x+w,0,3+K.hs(i,5)*10,z-w,z+w,i%3?mul(c,.55):colL(GD),colL('#2c2440'))}},'lack',1));
   const kup=SPIEL.teil(R,B=>{const n=18,h=5,P=(i,j)=>{const b=j/h*1.5708,a=i/n*TAU;return[Math.cos(a)*Math.cos(b)*34,Math.sin(b)*66,Math.sin(a)*Math.cos(b)*34]};for(let j=0;j<h;j++)for(let i=0;i<n;i++)quad(B,P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1),wa(colL('#9fe8ff'),(i+j)%2?.1:.2))},'klar');
   const boden=SPIEL.teil(R,B=>{for(let i=0;i<36;i++){const a=i/36*TAU,b=(i+1)/36*TAU,p=(t,r)=>[Math.cos(t)*r,0,Math.sin(t)*r];quad(B,p(b,35),p(a,35),p(a,32),p(b,32),wa(c,.9));quad(B,p(b,32),p(a,32),p(a,22),p(b,22),wa(c,.22))}},'klar');return{T,kup,boden}});if(typeof ARMEEU!=='undefined')ARMEEU.netz(R)}
 function lebt3(R,V){if(!R.th||!V.ar)return;if(typeof ARMEEU!=='undefined')ARMEEU.lebe(R,V);V.ar.th.forEach((s,t)=>{const o=R.th[t],u=s.hp/s.maxhp,z=u<=0?2:u<.5?1:0,h=K3D.hAt(s.x,s.y),x=s.x+(s.flash>0?Math.sin(tick*2.4)*1.2:0);
   o.T.forEach((g,j)=>{g.visible=j===z;if(j!==z)return;g.position.set(x,h,s.y*YS);g.rotation.y=s.f*.95;const m=g.userData.m;if(m.emissive)m.emissive.setScalar(s.flash>3?.4:0)});
   const k=V.ar.sch>0&&u>0;o.kup.visible=k;if(k){o.kup.position.set(s.x,h,s.y*YS);o.kup.rotation.y=tick*.004;const e=V.ar.sch<90?.5+.5*Math.sin(tick*.5):1;o.kup.scale.setScalar(.9+.1*e)}
   o.boden.visible=u>0;o.boden.position.set(s.x,h+1.2,s.y*YS)})}
 // ---------------------------------------------------------- MONSTER: Ring am Boden und Balken in Teamfarbe
 const farbe=a=>a.team<0?WILD:TCOL[a.team];
 const haken=()=>{if(typeof H3D!=='undefined'&&!H3D._arm){H3D._arm=1;const a0=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr=1){if(!a||!a.arm)return a0(a,id,x,y,z,w,tc,gr);return a0(a,id,x,y,z,w,a.team<0?null:TCOL[a.team],gr*(ARMEE.KL[a.kl]||{gr:1}).gr)}}
  if(typeof HUDK!=='undefined'&&!HUDK._arm){HUDK._arm=1;const b0=HUDK.balken;HUDK.balken=function(x,y,w,h,p,c,me){if(!p||!p.arm)return b0(x,y,w,h,p,c,me);const g=p.kl>3;return b0(x,g?y-6:y,g?34:p.kl>2?24:w,g?4:h,p,farbe(p),p.her===mySlot())}}};   // eigene Monster: weisser Rand am Balken, wie beim eigenen Helden
 {const s0=startArena;startArena=function(cfg){const r=s0(cfg);if(Wv&&Wv.am==='armee')haken();return r}}
 // ---------------------------------------------------------- ANZEIGE
 const balken=(x,y,s,w)=>{const u=clamp(s.hp/s.maxhp,0,1);HUDK.platte(x-w/2-1,y-1,w+2,6,{f:'#0a1018',r:2});ctx.fillStyle=s.flash>0?'#ffffff':TCOL[s.team];ctx.fillRect(x-w/2,y,w*u,4);ctx.fillStyle='rgba(0,0,0,.45)';for(let i=1;i<4;i++)ctx.fillRect(x-w/2+w*i/4-.4,y,.8,4);txt(ARMEE.prozent(s)+'%',x,y-8,6,'#ffffff','center')};
 const tatze=(x,y,r,c)=>{ctx.fillStyle=c;for(const[a,b]of[[-.8,-.1],[-.3,-.7],[.3,-.7],[.8,-.1]]){ctx.beginPath();ctx.arc(x+a*r,y+b*r,r*.3,0,7);ctx.fill()}ctx.beginPath();ctx.ellipse(x,y+r*.5,r*.62,r*.46,0,0,7);ctx.fill()};
 // Oben: Leben der Throne steht in der Punktetafel (Prozent), darunter je ein Balken und die Groesse der Armee
 function oben(V){for(const s of A().th){const t=s.team,x=W/2+(t?46:-46);ctx.fillStyle='#0a1a26';ctx.fillRect(x-20,38,40,3);ctx.fillStyle=TCOL[t];ctx.fillRect(x-20,38,40*clamp(s.hp/s.maxhp,0,1),3);const n=ARMEE.armee(t).length,w=ARMEE.warten(t).length;tatze(x-10,48,4,TCOL[t]);txt(n+(w?'+'+w:''),x-3,44,8,'#ffffff','left','#02101c')}
  if(!SPIEL.mb(V))txt('THRON',W/2,32,6,'#9ab8c4','center')}
 let V0=null,not=0,alt=0;
 function hud(V){if(!an())return;const me=V.P[mySlot()];ANZ.oben(()=>oben(V));
  if(A3D.on)for(const s of A().th)if(s.hp>0){const q=A3D.toScreen(s.x,s.y,s.z+74);if(q&&q.s>0&&q.x>-OX-30&&q.x<W+OX+30&&q.y>58&&q.y<H)balken(q.x,q.y,s,44)}
  if(!me||V.phase!=='fight')return;if(typeof ARMEEU!=='undefined')ARMEEU.male(V);const s=A().th[me.team];if(V!==V0){V0=V;not=0;alt=s.hp}if(s.hp<alt-.01)not=90;alt=s.hp;
  if(not>0){not--;SPIEL.schild('EUER THRON WIRD ANGEGRIFFEN!',tick%20<12?'#ff6060':'#ffd0d0',V.vl?70:60)}
  else if(A().sch>0){const n=Math.ceil(A().sch/60);SPIEL.schild(n>53?'BESIEGT WILDE MONSTER: SIE KAEMPFEN DANN FUER EUCH':'SAMMELT EURE ARMEE: THRONE GESCHUETZT '+n,n<=5?'#ffe060':'#9fe8ff',60)}}
 const punkte=V=>V.ar.th.filter(s=>s.hp>0).map(s=>[s.x,s.y,TCOL[s.team]]);
 const steht=V=>V.ar.th.map(s=>({x:s.x,y:s.y,f:()=>{ctx.fillStyle=s.hp>0?TCOL[s.team]:'#2a2420';ctx.fillRect(s.x-14,s.y-34,28,36);ctx.fillStyle=G;ctx.fillRect(s.x-14,s.y-38,28,5)}}));
 const regel=SPIEL.neu('armee',{init:ARMEE.init,takt:ARMEE.takt,sieg:ARMEE.sieg,snap:ARMEE.snap,lies:ARMEE.lies,netz,lebt:lebt3,hud,punkte,steht,hat:i=>Wv.score[1-i]<=20,schluss:'THRON ZERSTOERT!'});
 TIPPS.armee=['Wer ein wildes Monster besiegt, hat es fuer den Rest der Runde.','Gefallene Monster kommen an eurer Basis wieder.','Mit ANGRIFF laeuft die Armee von selbst zum Thron des Gegners.'];
 return{farbe,tatze,haken,regel}})();
// ---------------------------------------------------------- WARTETAFEL: die Spielart gibt es nur in 3D. Solange die Karte baut (Gaeste, langsame Geraete), steht diese Tafel statt des flachen Bildes da.
// me.down waehrend des Zeichnens: der Aufbau schaltet sonst nach 5 Sekunden erst um, wenn der eigene Held besiegt ist (wie in survival_netz.js)
{const d0=drawArena;drawArena=function(){const V=Wv;if(!V||!V.ar||typeof A3D==='undefined'||A3D.on)return d0();
  const schwarz=()=>{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#06121c';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore()};
  if(A3D.state()===-1){schwarz();const g=NET.role!=='guest';ST.tafel(W/2-110,H/2-30,220,60,{c:'#88503f'});ST.gross('NUR IN 3D',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile(g?'3D GEHT HIER NICHT - TIPPEN: MENUE':'3D GEHT HIER NICHT',W/2,H/2+6,200,'#ffc0a0');
   if(g&&(mouse.click||anyP(['Enter','Escape']))){mouse.click=false;arEnd()}return}
  const me=V.P[mySlot()],dn=me&&me.down;if(me&&V.phase!=='over')me.down=true;let r;try{r=d0()}finally{if(me)me.down=dn}
  if(!A3D.on&&V.phase==='fight'){schwarz();if(typeof KFOTO!=='undefined')KFOTO.mal(V.map3d,-OX,0,CW,H,1.12,.5+.5*Math.sin(tick*.004));ctx.fillStyle='rgba(2,8,16,.55)';ctx.fillRect(-OX,0,CW,H);
   ST.tafel(W/2-110,H/2-30,220,60,{c:'#3f7088'});ST.gross('KARTE WIRD GEBAUT',W/2,H/2-22,12,'#ffe9a0');ANZ.zeile('GLEICH GEHT ES LOS'+'.'.repeat((tick/20|0)%4),W/2,H/2+6,200,'#9fe8ff');if(A3D.wartet())drawExit()}
  return r}}
