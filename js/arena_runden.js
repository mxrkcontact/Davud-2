// Fallen Thrones - 3 gegen 3: Spielart AUSSCHEIDEN, 2D und 3D
// Wer besiegt ist, kommt erst in der naechsten Runde wieder. Die Runde gewinnt das Team, das noch steht, 2 Runden gewinnen das Spiel.
// Nach 60 Sekunden kommt Gift vom Rand und schliesst sich in 50 Sekunden ganz. Fallen die Letzten beider Teams im selben Bild, zaehlt die Runde nicht (nach 7 Runden ist Schluss)
// =====================================================================================
// Wv.au = {n Nummer der Runde, g Bilder seit das Gift kommt (0 = noch keins)}. Wv.timer zaehlt hier je Runde bis zum Gift
const RUNDEN=(()=>{
 // Das Gift nutzt auch SHOWDOWN (arena_showdown.js): frei, imGift, innen, gift, boden, netz und lebt3 gelten fuer beide, ZU ist dort laenger
 const ZEIT=60*60,ZU=50*60,ZUS=140*60,TAKT=30,MAX=7,C='#b040ff',WEG=1e9,an=()=>SPIEL.an('aus')&&!!Wv.au,gibt=()=>an()||SPIEL.an('ffa')&&!!Wv.au,lebt=SPIEL.lebt,zahl=t=>Wv.P.filter(p=>lebt(p)&&p.team===t).length;
 // Freies Rechteck um die Mitte: halbe Breite und Hoehe
 const frei=()=>{const M=arSz(),f=gibt()?clamp(Wv.au.g/(Wv.am==='ffa'?ZUS:ZU),0,1):0;return{x:M.w/2,y:M.h/2,w:M.w/2*(1-f),h:M.h/2*(1-f),f}};
 const imGift=(p,rand=0)=>{const q=frei();return gibt()&&Wv.au.g>0&&(Math.abs(p.x-q.x)>q.w-rand||Math.abs(p.y-q.y)>q.h-rand)};
 // ---------------------------------------------------------- REGELN
 function init(V){V.au={n:1,g:0};V.timer=ZEIT}
 function neu(V){V.au.n++;V.au.g=0;V.timer=ZEIT;for(const c of V.cr)c.hp=c.maxhp;if(V.v3){for(const w of V.wl)w.hp=w.maxhp;for(const b of V.bar){b.hp=b.maxhp;b.fuse=0}}for(const p of V.P)if(p)SPIEL.frei(p)}
 function gift(p,d){p.hp-=d;p.flash=4;ev({k:'num',x:r1(p.x),y:r1(p.y-46),v:'-'+Math.round(d),c:C});if(p.hp>0)return;
  Object.assign(p,{hp:0,down:true,act:'ko',at:0,mv:null,rush:null,spin:0,buf:null,stp:0,lad:0,kt:0,ko:0,koT:0,zl:0,rv:0});ev({k:'sfx',s:'ko'});ev({k:'shake',v:6});arKO(p,null);p.wm=null}
 function takt(V){const A=V.au;for(const p of V.P)if(lebt(p))p.pkt=(p.pkt||0)+1;   // Bilder am Leben, fuer die Auszeichnung
  if(V.timer===600)AU.ansage('GIFT IN 10 SEKUNDEN',C,1);
  if(V.timer<=0){if(!A.g++){AU.ansage('DAS GIFT KOMMT: AB IN DIE MITTE!',C,1);ev({k:'sfx',s:'matchball'});ev({k:'shake',v:4})}
   if(A.g%TAKT===0)for(const p of V.P)if(lebt(p)&&imGift(p))gift(p,p.maxhp*(.05+.06*frei().f));
   if(A.g%5===0){const q=frei(),s=Math.random()*4|0,u=rnd(-1,1);ev({k:'puff',x:r1(q.x+(s<2?u:s===2?-1:1)*q.w),y:r1(q.y+(s<2?(s?1:-1):u)*q.h),c:C,n:5})}}
  const a=zahl(0),b=zahl(1);if(a&&b||V.phase!=='fight')return;const w=a?0:b?1:-1;if(w>=0)V.score[w]++;arCheckWin();if(V.phase!=='fight')return;
  ev({k:'sfx',s:'ult'});SPIEL.pause(V,200,70,w)}
 const sieg=V=>V.score[0]>=2?0:V.score[1]>=2?1:V.au.n>=MAX&&!(zahl(0)&&zahl(1))?V.score[0]===V.score[1]?-2:V.score[0]>V.score[1]?0:1:-1;
 // ---------------------------------------------------------- BOTS: im Gift und kurz davor zaehlt nur der Weg nach innen
 function bot(p,A,tg,bd){const V=Wv;if(!V.au.g)return null;A.ret=false;A.rw=2;return innen(p,34)}
 function innen(p,rand){const q=frei();if(!imGift(p,rand))return null;
  return[q.x+clamp(p.x-q.x,-1,1)*Math.max(0,q.w-70)*.7,q.y+clamp(p.y-q.y,-1,1)*Math.max(0,q.h-60)*.7,42]}
 // ---------------------------------------------------------- ZUSCHAUEN: wer besiegt ist, sieht einem Mitspieler zu
 const wen=()=>{const me=Wv.P[mySlot()];if(!an()||!me||!me.down||Wv.phase!=='fight')return null;return Wv.P.find(p=>lebt(p)&&p.team===me.team&&!p.bot)||Wv.P.find(p=>lebt(p)&&p.team===me.team)||null};
 const b0=MB.blick;MB.blick=()=>b0()||wen();
 const k0=drawKO;drawKO=function(V,me){if(!an())return k0(V,me);const z=wen();if(HUDKO.look()){const w=HUDKO.wer(V,me);return HUDKO.ko({bild:HUDKO.bild(V,me,me.at|0),t:me.at|0,titel:'BESIEGT VON '+w.name,name:'NAECHSTE RUNDE',nf:'#ffd060',unten:z?'DU SIEHST '+CHARS[z.ci].short+' ZU':'WARTE AUF DIE'})}const w=236,h=30,x=W/2-w/2,y=H-h-6;tafel(x,y,w,h,{c:'#a03040',ecke:'#ff6060',bg:'rgba(28,6,12,.86)'});txt('BESIEGT BIS ZUR NAECHSTEN RUNDE',W/2,y+6,7,'#ffb0b0','center');if(z)ANZ.zeile('DU SIEHST '+CHARS[z.ci].short+' ZU',W/2,y+18,w-12,TCOL[z.team])};
 // ---------------------------------------------------------- BILD
 function boden(V){if(!V.au.g)return;const q=frei(),M=arSz(),x0=q.x-q.w,x1=q.x+q.w,y0=q.y-q.h,y1=q.y+q.h,P=(x,y)=>pj(x,y);ctx.save();ctx.globalAlpha=.36+.06*Math.sin(tick*.08);
  for(const[a,b,c,d]of[[0,0,M.w,y0],[0,y1,M.w,M.h],[0,y0,x0,y1],[x1,y0,M.w,y1]])if(c>a&&d>b)qd(P(a,b),P(c,b),P(c,d),P(a,d),C);
  ctx.globalAlpha=.95;ctx.strokeStyle='#e8c0ff';ctx.lineWidth=2.5;ctx.beginPath();[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].forEach(([x,y],i)=>{const p=P(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.closePath();ctx.stroke();ctx.restore()}
 function hud(V){ANZ.oben(()=>{for(const t of[0,1]){const L=V.P.filter(p=>p&&!p.gone&&p.team===t),X=W/2+(t?46:-46);L.forEach((p,i)=>{const x=X+(i-(L.length-1)/2)*9;circ(ctx,x,39.8,2.8,'#02101c');circ(ctx,x,39.8,2.3,p.down?'#3a4650':TCOL[t])})}
  if(!SPIEL.mb(V))txt(V.au.g?'GIFT!':'BIS GIFT',W/2,32,6,V.au.g?C:'#9ab8c4','center')});
  const me=V.P[mySlot()];if(V.phase!=='fight'||!V.au.g||!lebt(me))return;if(imGift(me)){ctx.save();ctx.globalAlpha=.2+.1*Math.sin(tick*.25);ctx.fillStyle=C;ctx.fillRect(-OX,0,CW,H);ctx.restore();SPIEL.schild('RAUS AUS DEM GIFT!',tick%20<12?'#ffffff':'#e0a0ff',46)}else if(V.au.g<240)SPIEL.schild('GIFT! AB IN DIE MITTE',C,46)}
 // 3D: kleine Felder auf dem Boden, sortiert nach dem Zeitpunkt, an dem das Gift sie erreicht. Gezeigt wird nur der Anfang der Liste
 function netz(R,V){const{K}=R,M=arSz(),gr=M.w>1000?2:1,dx=10*gr,dy=8*gr,L=[];for(let y=0;y<M.h;y+=dy)for(let x=0;x<M.w;x+=dx){const u=Math.max(Math.abs(x+dx/2-M.w/2)/(M.w/2),Math.abs(y+dy/2-M.h/2)/(M.h/2));L.push([1-u,x,y])}L.sort((a,b)=>a[0]-b[0]);
  const c=K.colL(C),d=K.colL('#6a18b0'),h=(x,y)=>K3D.hAt(x,y)+1.6;R.zeit=L.map(q=>q[0]);R.gift=SPIEL.teil(R,B=>{for(const[,x,y]of L){const a=x+.2,b=x+dx-.2,e=y+.2,f=y+dy-.2,z0=y*K.YS,z1=(y+dy)*K.YS,k=K.wa((x/dx+y/dy)%2?c:d,.4);K.quad(B,[x,h(a,f),z1],[x+dx,h(b,f),z1],[x+dx,h(b,e),z0],[x,h(a,e),z0],k)}},'klar');R.gift.visible=false}
 function lebt3(R,V){const G=R.gift;if(!G)return;const f=frei().f;G.visible=V.au.g>0;if(!G.visible)return;let a=0,b=R.zeit.length;while(a<b){const m=a+b>>1;if(R.zeit[m]<=f)a=m+1;else b=m}G.children[0].geometry.setDrawRange(0,a*6);G.userData.m.opacity=.88+.12*Math.sin(tick*.08)}
 SPIEL.neu('aus',{init,neu,takt,sieg,bot,nachKo:v=>{v.rsp=WEG},boden,hud,netz,lebt:lebt3,schluss:'DAS LETZTE TEAM STEHT!',snap:V=>[V.au.n,V.au.g],lies:(V,a)=>{V.au={n:a[0],g:a[1]}},
  meldung:V=>V.pa.w>=0?['RUNDE '+V.au.n+' FERTIG','TEAM '+TNM[V.pa.w]+' HOLT DIE RUNDE  '+V.score[0]+' : '+V.score[1]]:['KEIN SIEGER','Alle besiegt: Die Runde zaehlt nicht']});
 TIPPS.aus=['Besiegt heisst: warten bis zur naechsten Runde. Bleib am Leben!','Nach einer Minute kommt Gift vom Rand. Geh rechtzeitig zur Mitte.','Zu dritt gegen einen gewinnt ihr fast immer.'];
 return{an,frei,imGift,innen,gift,boden,netz,lebt3,wen,C,WEG}})();
