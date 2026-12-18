// Fallen Thrones - 3 gegen 3: Spielart TRESOR, 2D und 3D
// Hinter jeder Basis steht ein Tresor. Wer den gegnerischen zerstoert, gewinnt. Ist die Zeit um, gewinnt das Team, dessen Tresor mehr Leben hat.
// Bei Gleichstand geht es hoechstens 60 Sekunden weiter: Der naechste Treffer auf einen Tresor entscheidet, sonst unentschieden
// =====================================================================================
// Wv.sa = [Tresor Blau, Tresor Rot]. Ein Tresor ist ein Ziel wie ein Begleiter (isComp, steht in der Gegnerliste V.en), bewegt sich aber nie. Wv.score = Leben in Prozent. Held: pkt = Schaden am Tresor
Object.assign(MT,{tresor:{n:'Tresor',r:16,h:34,k:'tresor',boss:true}});
const TRESOR=(()=>{
 const LEBEN_=1400,YS=1.25,VERL=60*60,G='#ffc93a',GD='#8a5a18',an=()=>SPIEL.an('tresor')&&!!Wv.sa,lebt=SPIEL.lebt;
 const pz=(t,hp=LEBEN_)=>{const M=arSz(),B=arBs(t),d=Wv.v3?42:46,x=t?M.w-d:d,z=SPIEL.hAt(x,B.y);return{isTresor:true,isComp:true,t:'tresor',team:t,id:7000+t,x,y:B.y,z,gz:z,f:t?-1:1,act:'idle',at:0,hp,maxhp:LEBEN_,flash:0,inv:0,w:0}};
 const prozent=s=>Math.max(s.hp>0?1:0,Math.round(s.hp/s.maxhp*100));
 // ---------------------------------------------------------- REGELN
 function init(V){V.sa=[pz(0),pz(1)];V.score=[100,100]}
 const e0=arEnemies;arEnemies=function(){e0();if(!an())return;const V=Wv;V.en.forEach((L,i)=>{const p=V.P[i];if(p)for(const s of V.sa)if(s.team!==p.team&&s.hp>0)L.push(s)})};
 const h0=hitArena;hitArena=function(p,m,b,o){if(!m||!m.isTresor)return h0(p,m,b,o);const V=Wv;if(V.phase!=='fight'||m.hp<=0||!p)return 0;const hp=m.hp;let d=0;m.hp=1e7;try{d=h0(p,m,b,o)}finally{m.hp=hp}
  if(!(d>0))return 0;d=Math.min(d,hp);m.hp-=d;m.flash=6;const alt=V.score[m.team];V.score[m.team]=prozent(m);if(p.isHero)p.pkt=(p.pkt||0)+d;V.fh=[r1(m.x),r1(m.y),r1(m.z)];
  ev({k:'spark',x:r1(m.x+m.f*12),y:r1(m.y-18),c:G});for(const g of[50,25])if(alt>g&&V.score[m.team]<=g)AU.ansage('TRESOR '+TNM[m.team]+': NUR NOCH '+g+'%',TCOL[m.team],1);
  if(m.hp<=0){m.hp=0;ev({k:'puff',x:m.x,y:m.y-14,c:G,n:50});ev({k:'puff',x:m.x,y:m.y-10,c:'#4a3a30',n:30});ev({k:'ring',x:m.x,y:m.y,r:80,c:TCOL[1-m.team]});ev({k:'sfx',s:'ko'});arCheckWin()}return d};
 function takt(V){for(const s of V.sa){if(s.flash>0)s.flash--;if(s.hp>0&&s.hp<s.maxhp*.4&&V.frame%24===0)ev({k:'puff',x:s.x,y:s.y-26,c:'#5a5048',n:3})}
  if(V.timer<=0){if(V.sa[0].hp===V.sa[1].hp)SPIEL.verlaengern(V,'NAECHSTER TREFFER AM TRESOR GEWINNT');arCheckWin()}}
 function sieg(V){const[a,b]=V.sa;if(a.hp<=0)return 1;if(b.hp<=0)return 0;if(V.timer>0)return-1;return a.hp!==b.hp?a.hp>b.hp?0:1:V.vl>VERL?-2:-1}
 // Fest im Weg: 3D ueber die Hindernisse der Karte, 2D ueber arCollide
 const b3=LEBEN.hind;LEBEN.hind=(x,y)=>{if(an())for(const s of Wv.sa)if(s.hp>0&&Math.hypot(x-s.x,(y-s.y)*YS)<21)return{c:s,R:21};return b3(x,y)};
 const c0=arCollide;arCollide=function(e,r=9){c0(e,r);if(an()&&!Wv.v3)for(const s of Wv.sa){if(s.hp<=0)continue;const dx=e.x-s.x,dy=(e.y-s.y)*YS,d=Math.hypot(dx,dy)||1,R=15+r;if(d<R){e.x=s.x+dx/d*R;e.y=s.y+dy/d*R/YS}}};
 // ---------------------------------------------------------- BOTS: zwei greifen an, einer bleibt weiter hinten. Wird der eigene Tresor angegriffen, kommen die zwei Naechsten zurueck
 const schuetze=p=>!!CHARS[p.ci].ranged;
 function ziel(p,A,tg,bd){const V=Wv,E=V.sa[1-p.team];if(E.hp<=0)return null;const d=dist(p,E)-16;if(d>(schuetze(p)?TB.SCHUSS+10:75))return null;if(tg&&bd<(A.zt?45:62)&&tg.hp<tg.maxhp*.9&&p.hp<p.maxhp*.75){A.zt=0;return null}A.zt=1;return E}
 function bot(p,A,tg,bd){if(tg&&tg.isTresor)return null;const V=Wv,t=p.team,S=V.sa[t],E=V.sa[1-t],L=V.P.filter(q=>lebt(q)&&q.team===t).sort((a,b)=>dist(a,S)-dist(b,S));
  const dieb=V.P.filter(q=>lebt(q)&&q.team!==t&&!(q.invis>0)&&dist(q,S)<170).sort((a,b)=>dist(a,S)-dist(b,S))[0];
  if(dieb&&L.indexOf(p)<(S.hp<S.maxhp*.5?2:1)+(V.df===2?1:0)&&dist(p,S)<420)return bd<90?null:[dieb.x,dieb.y,110];
  if(p.hp<p.maxhp*.3&&(A.ret||!A.rw))return null;
  if(p.slot%3===2&&V.P.filter(q=>lebt(q)&&q.team===t).length>1&&S.hp<=E.hp){const x=S.x+(E.x-S.x)*.4;return bd<200?null:[x,S.y+Math.sin(V.frame*.01+p.slot)*50,160]}
  const seit=((p.slot%3)-1)*30;return[E.x+E.f*(schuetze(p)?95:34),E.y+seit,E.hp<E.maxhp*.35?45:80]}
 // ---------------------------------------------------------- BILD
 const balken3=(x,y,s,w=44)=>{const u=clamp(s.hp/s.maxhp,0,1);ctx.fillStyle='#000';ctx.fillRect(x-w/2-1,y-1,w+2,7);ctx.fillStyle='#2a1010';ctx.fillRect(x-w/2,y,w,5);ctx.fillStyle=s.flash>0?'#ffffff':TCOL[s.team];ctx.fillRect(x-w/2,y,w*u,5);for(let i=1;i<4;i++){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x-w/2+w*i/4-.4,y,.8,5)}txt(prozent(s)+'%',x,y-9,7,'#ffffff','center')};
 const mal=s=>()=>{const x=s.x+(s.flash>0?Math.sin(tick*2.4)*1.6:0),y=s.y+6,c=TCOL[s.team],f=s.f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(s.x,y,24,8,0,0,7);ctx.fill();
  if(s.hp<=0){ctx.fillStyle='#2a2420';for(const[a,b,w,h]of[[-20,-8,16,9],[-2,-12,14,13],[10,-6,12,7]])ctx.fillRect(x+a,y+b,w,h);ctx.fillStyle=G;for(let i=0;i<9;i++)ctx.fillRect(x-20+i*4.7,y-3-(i*7%5),3,3);return}
  ctx.fillStyle='#12100c';ctx.fillRect(x-19,y-41,38,42);ctx.fillStyle=s.flash>0?'#ffffff':c;ctx.fillRect(x-17,y-39,34,38);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-17,y-9,34,8);ctx.fillStyle=G;for(const a of[-17,13])for(const b of[-39,-5])ctx.fillRect(x+a,y+b,4,4);
  ctx.fillStyle='#12100c';ctx.fillRect(x-13,y-34,26,27);ctx.fillStyle='#c8d4dc';ctx.fillRect(x-11.5,y-32.5,23,24);circ(ctx,x,y-20.5,8,'#12100c');circ(ctx,x,y-20.5,6.6,G);ctx.save();ctx.translate(x,y-20.5);ctx.rotate((1-s.hp/s.maxhp)*12);ctx.fillStyle=GD;ctx.fillRect(-6,-1,12,2);ctx.fillRect(-1,-6,2,12);ctx.restore();circ(ctx,x,y-20.5,2.2,GH_);
  const k=s.hp/s.maxhp;if(k<.66){ctx.strokeStyle='#12100c';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-16,y-36);ctx.lineTo(x-9,y-29);ctx.lineTo(x-12,y-22);if(k<.33){ctx.moveTo(x+16,y-4);ctx.lineTo(x+7,y-11);ctx.lineTo(x+12,y-19);ctx.lineTo(x+5,y-27)}ctx.stroke()}
  balken3(x,y-50,s)},GH_='#fff0b0';
 const steht=V=>V.sa.map(s=>({x:s.x,y:s.y,f:mal(s)})),punkte=V=>V.sa.filter(s=>s.hp>0).map(s=>[s.x,s.y,G]);
 let not=0,alt=100,V0=null;
 function hud(V){const me=V.P[mySlot()];if(!SPIEL.mb(V))ANZ.oben(()=>txt('TRESOR %',W/2,32,6,'#9ab8c4','center'));
  for(const s of V.sa){const x=W/2+(s.team?46:-46)-20;ANZ.oben(()=>{ctx.fillStyle='#0a1a26';ctx.fillRect(x,38,40,3);ctx.fillStyle=TCOL[s.team];ctx.fillRect(x,38,40*clamp(s.hp/s.maxhp,0,1),3)});
   if(A3D.on&&s.hp>0){const q=A3D.toScreen(s.x,s.y,s.z+52);if(q.x>-40&&q.x<W+40&&q.y>50&&q.y<H)balken3(q.x,q.y,s)}}
  if(!me||V.phase!=='fight')return;const s=V.sa[me.team];if(V!==V0){V0=V;not=0;alt=s.hp}if(s.hp<alt)not=90;alt=s.hp;if(not>0){not--;SPIEL.schild('EUER TRESOR WIRD ANGEGRIFFEN!',tick%20<12?'#ff6060':'#ffd0d0',V.vl?57:46)}}
 // 3D: Tresor mit runder Tuer zum Feld hin. Vier Zustaende: heil, angeschlagen, fast kaputt, Truemmer
 function netz(R,V){const{K}=R,{box,prism,colL,mul,quad}=K,g=colL(G),gd=colL(GD),st=colL('#b8c6d0'),du=colL('#1c1a1a');R.sa=V.sa.map(s=>{const c=colL(TCOL[s.team]),h=SPIEL.hAt(s.x,s.y),T=[];
   const tor=(B,x,r0,r1,n,f,k)=>{const P=(i,r,X)=>{const a=i/n*6.2832;return[X,h+20+Math.sin(a)*r,s.y*YS+Math.cos(a)*r*s.f]};for(let i=0;i<n;i++){quad(B,P(i+1,r1,x+f),P(i,r1,x+f),P(i,r0,x+f),P(i+1,r0,x+f),k);quad(B,P(i+1,r1,x),P(i,r1,x),P(i,r1,x+f),P(i+1,r1,x+f),mul(k,.6))}};
   for(let z=0;z<3;z++)T.push(SPIEL.teil(R,B=>{const k=1-z*.16,zz=s.y*YS,bx=(a,b,y0,y1,e,f,o,v)=>box(B,s.x+a,s.x+b,h+y0,h+y1,zz+e,zz+f,o,v||mul(o,.7));
     bx(-17,17,0,4,-20,20,mul(gd,k),mul(gd,k*.7));bx(-15,15,4,38,-18,18,mul(c,1.1*k),mul(c,.75*k));bx(-16.5,16.5,36,41,-19.5,19.5,mul(g,k),mul(gd,k));for(const a of[-16,12])for(const b of[-19,15])bx(a,a+4,4,36,b,b+4,mul(g,k),mul(gd,k));
     const f=s.x+s.f*15;tor(B,f,0,14,18,s.f*2,mul(st,k));tor(B,f+s.f*2,0,10.5,18,s.f*1.5,mul(g,k));tor(B,f+s.f*3.5,0,4,10,s.f*2.5,mul(colL('#fff0b0'),k));for(let i=0;i<4;i++){const a=i/4*Math.PI+z*.5,dz=Math.cos(a)*9,dy=Math.sin(a)*9,X=f+s.f*4.6;quad(B,[X,h+20+dy-1,zz+dz*s.f],[X,h+20-dy-1,zz-dz*s.f],[X,h+20-dy+1,zz-dz*s.f],[X,h+20+dy+1,zz+dz*s.f],gd)}
     if(z)for(let i=0;i<z*4;i++){const a=K.hs(i,s.team+7)*24-12,y=8+K.hs(i+3,9)*22,d=3+K.hs(i,4)*5;box(B,s.x+s.f*14.5,s.x+s.f*15.6,h+y,h+y+1.6,zz+a,zz+a+d,du,du);box(B,s.x-10+a*.5,s.x-8+a*.5+d,h+40.8,h+41.6,zz+a,zz+a+2,du,du)}},'lack',1.5));
   T.push(SPIEL.teil(R,B=>{const zz=s.y*YS;for(let i=0;i<9;i++){const a=K.hs(i,1)*36-18,b=K.hs(i,2)*40-20,r=4+K.hs(i,3)*6;box(B,s.x+a-r,s.x+a+r,h,h+3+K.hs(i,5)*9,zz+b-r,zz+b+r,i%3?mul(c,.5):du,mul(c,.3))}for(let i=0;i<26;i++){const a=K.hs(i,11)*56-28,b=K.hs(i,12)*60-30;prism(B,s.x+a,zz+b,h,h+2.2,2.6,2.4,6,gd,g)}},'lack',1));return T})}
 function lebt3(R,V){if(!R.sa)return;V.sa.forEach((s,i)=>{const u=s.hp/s.maxhp,z=u<=0?3:u<.33?2:u<.66?1:0;R.sa[i].forEach((g,j)=>{g.visible=j===z;if(j===z){g.position.x=s.flash>0?Math.sin(tick*2.4)*1.4:0;const m=g.userData.m;if(m.emissive)m.emissive.setScalar(s.flash>3?.5:0)}})})}
 SPIEL.neu('tresor',{init,takt,sieg,bot,ziel,hat:i=>Wv.score[1-i]<=20,steht,hud,punkte,netz,lebt:lebt3,schluss:'TRESOR GEKNACKT!',snap:V=>[r1(V.sa[0].hp),r1(V.sa[1].hp)],
  lies:(V,a)=>{if(!V.sa)V.sa=[pz(0),pz(1)];V.sa.forEach((s,i)=>{if(a[i]<s.hp-.05)s.flash=6;else if(s.flash>0)s.flash--;s.hp=a[i]})}});
 TIPPS.tresor=['Alle drei am gegnerischen Tresor machen am meisten Schaden.','Ist die Zeit um, zaehlt, welcher Tresor mehr Leben hat.','Wird euer Tresor angegriffen, sollte einer zurueck.'];
 return{an,prozent}})();
