// Fallen Thrones - SKINS: das Aussehen der Auswahl. Faecher aus grossen Sammelkarten, die vorderste ist gewaehlt; tippen oder wischen. Aufruf: skins_wahl.js
// =====================================================================================
const SKLOOK=(()=>{
 // Farben je Seltenheit: Schein, Mitte, Tiefe (-1 = normales Aussehen)
 const TON={'-1':['#d6ecf6','#4d7d94','#0f2430'],0:['#b4ffba','#2fa257','#07301c'],1:['#a8e2ff','#2486dc','#061f42'],2:['#efc4ff','#9240e6','#240848'],3:['#fff2a6','#f0921a','#4c1a04']},RN=r=>r<0?'STANDARD':NEULOOK.RAR[r];
 const tF=()=>tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1),weich=u=>{u=clamp(u,0,1);return 1-Math.pow(1-u,3)},feder=u=>{u=clamp(u,0,1);return 1-Math.pow(2,-9*u)*Math.cos(u*7.5)},mod=(a,n)=>((a%n)+n)%n,zuf=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
 const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
 // p = gezeigte Stelle im Ring (gleitet), ziel = gewaehlte Stelle, tw = Zeit des letzten Wechsels, auf = Zeit des Oeffnens
 const Z={ci:-1,p:0,ziel:0,t:0,zul:-99,tw:-99,auf:-99,zug:null,neu:null,voll:false};
 // Die grossen Fotos bleiben nur, solange die Auswahl offen ist
 const frei=()=>{if(Z.voll){Z.voll=false;B3D.fotoWeg('voll')}};
 const L=ci=>SKINS.liste(ci),abst=(i,n)=>{let d=mod(i-Z.p,n);return d>n/2?d-n:d};
 function takt(ci){const t=tF(),d=clamp(t-Z.t,0,4);Z.t=t;if(Z.ci!==ci||t-Z.zul>12||t<Z.zul-2){Z.ci=ci;Z.p=Z.ziel=Math.max(0,L(ci).indexOf(SKINS.mein(ci)));Z.auf=t;Z.tw=-99;Z.zug=Z.neu=null;B3D.fotoWeg('voll',ci)}Z.zul=t;Z.voll=true;
  if(!Z.zug)Z.p+=(Z.ziel-Z.p)*(1-Math.pow(.78,d));return t}
 // i = Stelle im Ring, darf ueber das Ende hinaus zaehlen. Rastet die gleiche Karte wieder ein, passiert sonst nichts
 function nimm(ci,i,side){const l=L(ci),q=l[mod(i,l.length)];Z.ziel=i;if(q===SKINS.mein(ci)||!SKINS.setz(ci,q))return;Z.tw=tF();sfx('select');if(SKINS.rar(ci,q)>=2)sfx('coin');syncPick(side)}

 // ---------------------------------------------------------- WISCHEN: der Ring klebt am Finger und rastet beim Loslassen ein
 const SCHR=58,MX=()=>RX+RW()/2,feld=p=>p.x>RX-10&&p.y>92&&p.y<244;
 if(cv.addEventListener){cv.addEventListener('pointerdown',e=>{if(scene!=='select'||!SKWAHL.offen()||Z.ci!==sel.desc)return;const p=cpos(e);p.y-=FAECHER.dy();if(feld(p))Z.zug={id:e.pointerId,x:p.x,x0:p.x,p:Z.p,weg:0}});
  cv.addEventListener('pointermove',e=>{const z=Z.zug;if(!z||z.id!==e.pointerId)return;const p=cpos(e);z.weg=Math.max(z.weg,Math.abs(p.x-z.x0));z.v=p.x-z.x;z.tv=performance.now();z.x=p.x;if(z.weg>5)Z.p=z.p-(p.x-z.x0)/SCHR});
  const los=e=>{const z=Z.zug;if(!z||z.id!==e.pointerId)return;Z.zug=null;if(z.weg>5){const v=performance.now()-z.tv<80?z.v:0;Z.neu=Math.round(Z.p-clamp(v/14,-.6,.6))}   // Schwung zaehlt nur, wenn der Finger bis zuletzt in Bewegung war
  else if(e.type==='pointerup'){const p=cpos(e);p.y-=FAECHER.dy();const d=treffer(p);if(d)Z.neu=Math.round(Z.p)+d}};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los)}
 function step(ci,side){const i=Z.neu;Z.neu=null;if(i!==null&&Z.ci===ci)nimm(ci,i,side)}
 // Karte d Stellen neben der vordersten: ihr sichtbarer Streifen. treffer: getippte Karte, 0 = die vorderste oder daneben
 const streif=d=>d===0?[MX()-46,96,92,140]:d>0?[MX()+46+(d-1)*30,104,30,130]:[MX()-46+d*30,104,30,130];
 function treffer(p){const n=L(Z.ci).length;for(const d of[0,1,-1,2,-2])if(Math.abs(d)<=n/2){const[x,y,w,h]=streif(d);if(p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h)return d}return 0}

 // ---------------------------------------------------------- BAUSTEINE
 const foto=(ci,n,x,y,w,h,z=1.3)=>{const F=B3D.foto(ci,'voll',n);if(!F)return false;const k=h*z/F.height;ctx.drawImage(F,x+w/2-F.width*k*.5,y+h*.07-F.height*k*.1,F.width*k,F.height*k);return true};
 const raute=(x,y,r,c)=>poly(ctx,[{x,y:y-r},{x:x+r,y},{x,y:y+r},{x:x-r,y}],c);
 // Rauten: so viele wie die Stufe der Seltenheit
 function rauten(x,y,r,g=2.6){const n=r+1,c=TON[r][0];for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*g*2.5;raute(X,y,g+1.1,'#05090f');raute(X,y,g,c)}}
 function strahlen(x,y,R,c,t,a){ctx.fillStyle=rgba(c,a);for(let i=0;i<9;i++){const u=i/9*6.2832+t*.006,v=u+.34;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(u)*R,y+Math.sin(u)*R);ctx.lineTo(x+Math.cos(v)*R,y+Math.sin(v)*R);ctx.closePath();ctx.fill()}}
 // Grund einer Karte: Verlauf, Strahlen, Schein hinter dem Kopf. Der Umriss ist schon beschnitten
 function grund(x,y,w,h,r,t){const T=TON[r],g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,T[1]);g.addColorStop(1,T[2]);ctx.fillStyle=g;ctx.fillRect(x,y,w,h);strahlen(x+w/2,y+h*.36,h,T[0],t,r<0?.07:.13);const s=ctx.createRadialGradient(x+w/2,y+h*.34,2,x+w/2,y+h*.34,h*.5);s.addColorStop(0,rgba(T[0],.6));s.addColorStop(1,rgba(T[0],0));ctx.fillStyle=s;ctx.fillRect(x,y,w,h)}
 const fuss=(x,y,w,h,r,a=.92)=>{const g=ctx.createLinearGradient(0,y+h*.5,0,y+h);g.addColorStop(0,rgba(TON[r][2],0));g.addColorStop(.62,rgba(TON[r][2],a*.9));g.addColorStop(1,`rgba(3,5,10,${a})`);ctx.fillStyle=g;ctx.fillRect(x,y+h*.5,w,h*.5)};
 // Lichtstreif, der ueber eine Karte laeuft
 function glanz(x,y,w,h,t,alle=150){const u=mod(t,alle)/34;if(u>=1)return;const X=x-h*.5+(w+h)*u;poly(ctx,[{x:X,y},{x:X+15,y},{x:X+15-h*.35,y:y+h},{x:X-h*.35,y:y+h}],'rgba(255,255,255,.3)')}
 function titel(ci,x,y,b){const n=SKINS.mein(ci),r=SKINS.rar(ci,n),nam=r<0?CHARS[ci].short:SKINS.name(ci,n),u=weich((tF()-Z.tw)/12);ctx.save();ctx.translate((1-u)*16,0);ctx.globalAlpha*=.25+.75*u;ST.gross(nam,x,y,ST.passt(nam,b,[16,14,12,10,8]),r<0?'#fff6d8':TON[r][0],'left');ctx.restore();return r}
 // Band mit der Seltenheit, schraeg wie ein Aufkleber
 function band(r,X,y){const t=RN(r),w=t.length*8+24+(r>=0?(r+1)*6.5:0),T=TON[r],g=ctx.createLinearGradient(X,0,X+w,0);g.addColorStop(0,T[1]);g.addColorStop(1,T[2]);poly(ctx,[{x:X+4,y:y-1.4},{x:X+w+5.4,y:y-1.4},{x:X+w-3,y:y+14.4},{x:X-5.4,y:y+14.4}],'#05090f');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X+5,y);ctx.lineTo(X+w+4,y);ctx.lineTo(X+w-4,y+13);ctx.lineTo(X-3,y+13);ctx.closePath();ctx.fill();ctx.fillStyle=rgba(T[0],.8);ctx.fillRect(X+5,y,w-1,1.1);txt(t,X+8,y+3,8,'#ffffff','left');if(r>=0)rauten(X+w-7-(r+1)*3.2,y+6.6,r,2.2)}

 // ---------------------------------------------------------- AUF DER BUEHNE: Funken in der Farbe des Skins, beim Wechsel ein Ring und ein Schauer
 function zauber(ci,t){const r=SKINS.rar(ci,SKINS.mein(ci)),c=TON[r][0];if(!SEL3.da)return;const h=B3D.hoch('ich'),a=B3D.punkt(0,0,0),b=B3D.punkt(0,h,0),H1=a.y-b.y,u=(t-Z.tw)/30;ctx.save();ctx.globalCompositeOperation='lighter';
  const s=ctx.createRadialGradient(a.x,a.y,2,a.x,a.y,64);s.addColorStop(0,rgba(TON[r][1],.5));s.addColorStop(1,rgba(TON[r][1],0));ctx.save();ctx.translate(0,a.y*.72);ctx.scale(1,.28);ctx.fillStyle=s;ctx.fillRect(a.x-66,a.y-66,132,132);ctx.restore();
  for(let i=0,n=r<0?0:5+r*5;i<n;i++){const v=mod(t*.006*(.7+zuf(i)*.7)+zuf(i+40),1),x=a.x+(zuf(i+80)-.5)*120+Math.sin(t*.03+i)*4,y=a.y-v*(H1+14);ctx.globalAlpha=Math.sin(v*Math.PI)*.85;raute(x,y,.9+zuf(i+9)*1.5,c)}
  if(u>=0&&u<1){const e=weich(u);ctx.globalAlpha=(1-u)*.9;ctx.strokeStyle=c;for(const[q,l]of[[1,4],[.68,2]]){ctx.lineWidth=l*(1-u)+.4;ctx.beginPath();ctx.ellipse(a.x,a.y,92*e*q,26*e*q,0,0,7);ctx.stroke()}
   for(let i=0;i<20;i++){const w=i/20*6.283+zuf(i),d=(26+zuf(i+5)*58)*e;ctx.globalAlpha=1-u;raute(a.x+Math.cos(w)*d,a.y-H1*.5+Math.sin(w)*d*.8+u*u*16,(1-u)*(1.6+zuf(i+7)*2),i%3?c:'#ffffff')}}
  ctx.restore()}

 // ---------------------------------------------------------- DER FAECHER
 function karte(ci,q,d,t,cx){const w=92,h=138,r=SKINS.rar(ci,q),a=Math.abs(d),vorn=a<.5,k=1-.1*Math.min(a,2.6),W1=ctx;W1.save();const e=feder((t-Z.auf-a*3)/26);
  W1.translate(cx+Math.sign(d)*Math.pow(a,.82)*37,300+(1-e)*70);W1.rotate(d*.115*e);W1.translate(0,-134+a*3);W1.scale(k,k);if(vorn)W1.translate(0,Math.sin(t*.05)*1.2);W1.globalAlpha*=clamp(3.1-a,0,1)*clamp((t-Z.auf)/6,0,1);
  const x=-w/2,y=-h/2;ctx.fillStyle='rgba(0,0,0,.4)';ST.rund(x+2,y+4,w+2,h+2,9);ctx.fill();ctx.fillStyle='#05090f';ST.rund(x-2,y-2,w+4,h+4,9);ctx.fill();const f=ctx.createLinearGradient(x,y,x+w,y+h);f.addColorStop(0,TON[r][0]);f.addColorStop(.5,TON[r][1]);f.addColorStop(1,TON[r][0]);ctx.fillStyle=f;ST.rund(x,y,w,h,8);ctx.fill();
  ctx.save();ST.rund(x+3,y+3,w-6,h-6,6);ctx.clip();grund(x+3,y+3,w-6,h-6,r,vorn?t:0);foto(ci,q,x+3,y+6,w-6,h-6,1.22);fuss(x,y,w,h,r);if(r>=0&&vorn)glanz(x,y,w,h,t);
  const nam=r<0?'NORMAL':SKINS.name(ci,q),Q=ANZ.passt(nam,w-12,2);ctx.save();ctx.globalAlpha*=clamp(1-a*1.7,0,1);schrift(Q.g);const eng=Math.min(1,(w-14)/Math.max(...Q.L.map(l=>ctx.measureText(l).width)));ctx.translate(0,y+h-17);ctx.scale(eng,1);Q.L.forEach((l,i)=>txt(l,0,-(Q.L.length-1-i)*9+(8-Q.g)/2,Q.g,'#ffffff','center'));ctx.restore();if(!vorn){ctx.fillStyle=`rgba(4,9,18,${Math.min(.62,a*.42)})`;ctx.fillRect(x,y,w,h)}ctx.restore();if(r>=0)rauten(0,y+1,r,3.2);
  W1.restore()}
 function mal(ci){const t=takt(ci),l=L(ci),r=titel(ci,RX,65,RW()-66);band(r,RX+2,82);l.map((q,i)=>[q,abst(i,l.length)]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([q,d])=>karte(ci,q,d,t,MX()))}
 // Statt der Heldentafel: kein Kasten, nur ein weicher Schatten hinter den Karten
 {const d0=drawDetail;drawDetail=function(ci,side){if(!SKWAHL.offen())return d0(ci,side);const g=ctx.createLinearGradient(RX-70,0,RX+30,0);g.addColorStop(0,'rgba(3,7,14,0)');g.addColorStop(1,'rgba(3,7,14,.74)');ctx.fillStyle=g;ctx.fillRect(RX-70,60,W+OX-RX+70,188);ctx.save();ctx.translate(0,-FAECHER.dy());zauber(ci,tF());ctx.restore();mal(ci);KWAHL.knopf(ci)}}
 // Beim Wechsel dreht sich der Held auf der Buehne einmal um sich selbst und huepft
 {const z0=B3D.zeige;B3D.zeige=function(o){const h=o&&o.helden&&o.helden[0];if(h&&h.id==='ich'&&scene==='select'&&SKWAHL.offen()){const t=tF(),u=(t-Z.tw)/26;if(u>=0&&u<1&&!(typeof BWL!=='undefined'&&BWL&&BWL.hat({ci:h.ci,skin:h.sk}))){h.a-=(1-weich(u))*6.2832;h.y=(h.y||0)+Math.sin(Math.min(1,u*1.6)*Math.PI)*9}h.a+=Math.sin(t*.014)*.16}else if(scene!=='select'||!SKWAHL.offen())frei();return z0(o)}}
 {const s0=startArena;startArena=function(cfg){frei();return s0(cfg)}}
 return{step,Z}})();
