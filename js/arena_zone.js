// Fallen Thrones - 3 gegen 3: Spielart ZONE, 2D und 3D
// In der Mitte liegt ein Kreis. Das Team mit mehr Leuten darin bekommt 1 Punkt je Sekunde, 60 Punkte gewinnen.
// Nach Ablauf der Zeit gewinnt der hoehere Stand, bei Gleichstand der naechste Punkt (hoechstens 60 Sekunden, danach unentschieden)
// =====================================================================================
// Wv.zo = {t:[Bilder bis zum naechsten Punkt je Team], n:[Leute in der Zone], w Team mit mehr Leuten oder -1}. Held: pkt = Bilder in der Zone
const ZONE=(()=>{
 const R=62,YS=1.25,VERL=60*60,WEISS='#e8f6ff',C='#5fe8c0',an=()=>SPIEL.an('zone')&&!!Wv.zo,lebt=SPIEL.lebt;
 const drin=p=>{const m=SPIEL.mitte();return lebt(p)&&SPIEL.weit(p.x,p.y,m.x,m.y)<=R},farbe=()=>{const z=Wv.zo;return z.w>=0?TCOL[z.w]:z.n[0]?'#ffd040':WEISS};
 // ---------------------------------------------------------- REGELN
 function takt(V){const z=V.zo,alt=z.w,m=SPIEL.mitte();z.n=[0,0];for(const p of V.P)if(drin(p)){z.n[p.team]++;p.pkt=(p.pkt||0)+1}
  z.w=z.n[0]>z.n[1]?0:z.n[1]>z.n[0]?1:-1;
  if(z.w>=0){if(z.w!==alt){ev({k:'ring',x:m.x,y:m.y,r:R+14,c:TCOL[z.w]});ev({k:'sfx',s:'select'})}
   if(++z.t[z.w]>=60){z.t[z.w]=0;const s=++V.score[z.w];V.fh=[r1(m.x),r1(m.y),SPIEL.hAt(m.x,m.y)];if(s===30)AU.ansage('TEAM '+TNM[z.w]+' HAT DIE HAELFTE',TCOL[z.w],1);arCheckWin();if(V.phase!=='fight')return}}
  if(V.timer<=0&&V.score[0]===V.score[1])SPIEL.verlaengern(V,'NAECHSTER PUNKT GEWINNT')}
 function sieg(V){const[a,b]=V.score;if(a>=60)return 0;if(b>=60)return 1;if(V.timer>0)return-1;return a!==b?a>b?0:1:V.vl>VERL?-2:-1}
 // ---------------------------------------------------------- BOTS: rein in die Zone und dort bleiben, gekaempft wird darin und direkt am Rand
 function bot(p,A,tg,bd){const V=Wv,m=SPIEL.mitte(),d=SPIEL.weit(p.x,p.y,m.x,m.y),a=p.slot*1.05+V.frame*.006,q=[m.x+Math.cos(a)*R*.5,m.y+Math.sin(a)*R*.5/YS];
  if(p.hp<p.maxhp*.3&&(A.ret||!A.rw))return null;             // schwer verletzt: erst die normale Entscheidung, ob er sich zurueckzieht
  if(d>R*.85)return[q[0],q[1],d<R*2?70:95];
  if(tg&&bd<150&&SPIEL.weit(tg.x,tg.y,m.x,m.y)<R+(V.zo.n[p.team]>V.zo.n[1-p.team]+1?70:25))return null;
  return[q[0],q[1],150]}
 // ---------------------------------------------------------- BILD
 function boden(V){const m=SPIEL.mitte(),c=farbe(),z=V.zo,s=z.w>=0;ctx.save();ctx.globalAlpha=s?.26+.06*Math.sin(tick*.1):.12;gPoly(m.x,m.y,R,c,null);ctx.globalAlpha=1;gPoly(m.x,m.y,R,null,'#02101c',5);gPoly(m.x,m.y,R,null,c,3);ctx.globalAlpha=.6;gPoly(m.x,m.y,R*(1-(tick%90)/90*.5),null,c,1.2);ctx.restore()}
 function hud(V){const z=V.zo;ANZ.oben(()=>{for(const t of[0,1]){const x=W/2+(t?46:-46)-20;ctx.fillStyle='#0a1a26';ctx.fillRect(x,38,40,3);ctx.fillStyle=TCOL[t];ctx.fillRect(x,38,40*clamp((V.score[t]+z.t[t]/60)/60,0,1),3)}});
  if(V.phase!=='fight')return;const me=V.P[mySlot()],y=V.vl?57:46,[a,b]=z.n;
  if(z.w>=0)SPIEL.schild('TEAM '+TNM[z.w]+' HAELT DIE ZONE  '+Math.max(a,b)+' : '+Math.min(a,b),TCOL[z.w],y);else SPIEL.schild(a?'GLEICH VIELE IN DER ZONE':'ZONE IST LEER: LAUF HINEIN',a?'#ffd040':WEISS,y)}
 const punkte=V=>{const m=SPIEL.mitte();return[[m.x,m.y,farbe()]]};
 // 3D: gefuellter Kreis, heller Rand, wandernder Ring und eine niedrige Lichtwand. Alle Teile sind weiss und bekommen die Farbe des Teams ueber den Stoff
 function netz(Q,V){const{K}=Q,m=SPIEL.mitte(),w=[1,1,1],T=6.2832;
  Q.innen=SPIEL.teil(Q,B=>{K.ring(B,m.x,m.y,0,R*.5,w,.5,40);K.ring(B,m.x,m.y,R*.5,R-3,w,.5,48)},'klar');
  Q.rand=SPIEL.teil(Q,B=>{K.ring(B,m.x,m.y,R-3,R+1,w,1,60);for(let i=0;i<8;i++){const a=i/8*T;for(let j=0;j<3;j++){const b=a+j*.05,c=b+.05,P=(t,r)=>{const x=m.x+Math.cos(t)*r,z=m.y*YS+Math.sin(t)*r;return[x,K3D.hAt(x,z/YS)+1,z]};K.quad(B,P(c,R+7),P(b,R+7),P(b,R+3),P(c,R+3),K.wa(w,1))}}},'klar');
  Q.wand=SPIEL.teil(Q,B=>{const n=48;for(let i=0;i<n;i++){const P=(j,h)=>{const a=j/n*T,x=m.x+Math.cos(a)*R,z=m.y*YS+Math.sin(a)*R;return[x,K3D.hAt(x,z/YS)+h,z]};K.quad(B,P(i,1),P(i+1,1),P(i+1,15),P(i,15),K.wa(w,.55),K.wa(w,.55),K.wa(w,0),K.wa(w,0))}},'klar');
  Q.welle=SPIEL.teil(Q,B=>{for(let i=0;i<48;i++){const P=(j,r)=>{const a=j/48*T;return[Math.cos(a)*r,0,Math.sin(a)*r]};K.quad(B,P(i+1,R),P(i,R),P(i,R-2.5),P(i+1,R-2.5),K.wa(w,.8))}},'klar');Q.welle.position.set(m.x,K3D.hAt(m.x,m.y)+1.4,m.y*YS)}
 function lebt3(Q,V){if(!Q.innen)return;const c=farbe(),s=V.zo.w>=0,u=1-(tick%90)/90*.5;for(const k of['innen','rand','wand','welle'])Q[k].userData.m.color.set(c);Q.innen.userData.m.opacity=s?.6+.12*Math.sin(tick*.1):.3;Q.wand.userData.m.opacity=s?.9:.5;Q.welle.scale.set(u,1,u);Q.welle.userData.m.opacity=.7}
 SPIEL.neu('zone',{init:V=>{V.zo={t:[0,0],n:[0,0],w:-1}},takt,sieg,bot,hat:i=>Wv.score[i]>=50,boden,hud,punkte,netz,lebt:lebt3,schluss:'DIE ZONE IST EUER!',wert:q=>drin(q)?45:0,
  snap:V=>{const z=V.zo;return[z.t[0],z.t[1],z.n[0],z.n[1],z.w]},lies:(V,a)=>{V.zo={t:[a[0],a[1]],n:[a[2],a[3]],w:a[4]}}});
 TIPPS.zone=['Nur das Team mit mehr Leuten in der Zone bekommt Punkte.','Allein in der leeren Zone zu stehen bringt auch Punkte.','Warte auf dein Team und lauft zusammen in die Zone.'];
 return{an,drin,R,C}})();
