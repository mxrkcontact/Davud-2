// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: RIMOR (13), Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_rimor.js
// =====================================================================================
// 1A WEITWURF  1B BOESER BLICK  |  2A DREIGESICHT  2B SCHARFRICHTER  |  3A SCHAEDELHYDRA  3B AUGE DES ABGRUNDS
// Jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// a_kopf bleibt das eine Geschoss, zu dem der zweite Druck springt; q.ev = {w Wege, n Zaehler}. col 1 = der Kopf huepft gerade zum zweiten Ziel (24 Bilder), das sieht auch der Gast.
// Richtung stehender Dinge (Strahl, Kegel, Lichtschwenk) steckt in vx/vy (Laenge 1), Reichweite in r.
// =====================================================================================
EVOS.neu(13,(()=>{
 const GR='#3affa8',GI='#e2ff3a',KN='#c8f0b0',RO='#ff2a3c',HY='#22ff7a',AB='#b04aff',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],ri=(q,a)=>{q.vx=cos(a);q.vy=sin(a)/YS;return q};
 const zieh=(q,m,R,k)=>{if(m.boss||m.kvx===undefined)return;const dx=q.x-m.x,dy=q.y-m.y,L=Math.hypot(dx,dy*YS)||1;if(L<R&&L>10){m.kvx=dx/L*k;m.kvy=dy/L*k}};
 // Blickstrahl von einem Punkt aus: L lang, trifft alles auf der Linie
 const strahl=(p,x,y,a,L,d,c,o)=>ri(EK.leg(p,'erstrahl',x,y,L,d,c,o),a);
 return{zieh,ri,strahl,GI,RO,AB,HY,
 st:[[{n:'WEITWURF',d:'Ein Katapult auf dem Ruecken, der Kopf fliegt',c:GR,sk:{a:'Der Schwung schleudert eine Feuerklinge',s:'Der Kopf huepft weiter auf ein zweites Ziel',u:'Ein zweiter Blick folgt und reicht weiter'}},
   {n:'BOESER BLICK',d:'Drittes Auge, dazu Augen im Umhang',c:GI,sk:{a:'Jeder dritte Schwung schiesst drei Strahlen',s:'Der Kopf beisst und schiesst, wo er liegt',u:'Augen oeffnen sich unter den Monstern'}}],
  [{n:'DREIGESICHT',d:'Drei Koepfe: lachend, zornig und weinend',c:KN,sk:{a:'Drei Koepfe schwingen nacheinander',s:'Alle drei Koepfe fliegen im Faecher',u:'Jeder Kopf hat seinen eigenen Blick'}},
   {n:'SCHARFRICHTER',d:'Kopf im Kaefig, Fallbeil auf dem Ruecken',c:RO,sk:{a:'Drei Fallbeile schlagen nach vorn ein',s:'Ketten fesseln alle rund um den Kaefig',u:'Fallbeile stuerzen auf die Erstarrten'},fx:{hp:1.45}}],
  [{n:'SCHAEDELHYDRA',d:'Fuenf Schaedelhaelse ragen hinter ihm auf',c:HY,sk:{a:'Fuenf Schaedel beissen weit nach vorn',s:'Der Kopf frisst sich mit Maul durch alle',u:'Fuenffacher Feueratem, dann zerspringt alles'}},
   {n:'AUGE DES ABGRUNDS',d:'Sein Kopf waechst, das Stirnauge ist offen',c:AB,sk:{a:'Ein Strahl aus dem Stirnauge zieht mit',s:'Der grosse Kopf schlaegt einen Krater',u:'Ein Auge im Boden verschlingt alles'}}]],

 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w;
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.25:1.12)}):F);
  if(w1===0)EK.flug(p,'erklinge',a,155,5.6,16,19,GR,{ur:'l',durch:1});
  if(w1===1&&n%3===1)for(const s of[-.3,0,.3])strahl(p,p.x,p.y,a+s,150,40,GI,{ur:'l'});
  // col = Winkel und Gesicht in einer Zahl: (Winkel+4)*100*10 + Gesicht
  if(w2===0)for(let i=1;i<=2;i++)EK.spaeter(p,i*7-2,()=>EK.leg(p,'erkreis',p.x,p.y,F.r*1.1,15,Math.round((Math.atan2(sin(p.aim),cos(p.aim))+4)*100)*10+i,{ur:'l',kb:3}));
  if(w2===1)EK.reihe(p,a,3,35,(x,y,i)=>EK.leg(p,'erbeil',x,y,21+i*3,22,RO,{ur:'l',kb:4,st:6}),4);
  if(w3===0){const L=EK.nah(p,p.x,p.y,185,5);for(let i=0;i<5;i++)EK.spaeter(p,i*3,()=>{const m=L[i%Math.max(1,L.length)],b=m&&EK.lebt(m)?Math.atan2((m.y-p.y)*YS,m.x-p.x)+(L.length<3?(i-2)*.09:0):p.aim+(i-2)*.24;EK.flug(p,'erhaupt',b,175,7.6,13,20,HY,{ur:'l',durch:1,kb:3})})}
  if(w3===1&&!Wv.proj.some(q=>q.t==='a_kopf'&&q.o===p.slot&&!q.dead)){const r=n%2?1:-1,q=ri(EK.leg(p,'erlicht',p.x,p.y,215,44,AB,{ur:'l',kb:2,st:8}),a-r*.6);q.a0=a;q.dr=r}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'a_kopf')[0];if(!q)return;      // zweiter Druck: nur der Sprung zum Kopf
  q.ev={w:e.w,n:0,x0:p.x,y0:p.y};if(w3===1)q.r*=1.5;else if(e.s>=2)q.r*=1.15;
  if(w2===0)for(const s of[-1,1]){const c=cos(s*.46),d=sin(s*.46),vy=q.vy*YS,k=EK.leg(p,'erkopf',p.x,p.y,27,30,s>0?1:2,{kb:3});k.vx=q.vx*c-vy*d;k.vy=(q.vx*d+vy*c)/YS}},

 u(p,alt,e){const[w1,w2,w3]=e.w,a=p.aim;alt();
  const blick=(b,R,d,g)=>ri(EK.leg(p,'erblick',p.x,p.y,R,d,g,{ur:'u',kb:2,st:0}),b);
  if(w1===0)EK.spaeter(p,24,()=>blick(a,235,24,0));
  if(w1===1){const[x,y]=vorn(p,85),L=EK.nah(p,x,y,150,5);for(let i=0;i<5;i++){const m=L[i];EK.spaeter(p,10+i*4,()=>{const r=60+(i%3)*42,w=(i-2)*.3,[X,Y]=m?[m.x,m.y]:[p.x+cos(a+w)*r,p.y+sin(a+w)*r/YS];EK.leg(p,'erauge',X,Y,27,26,GI,{ur:'u',st:22,kb:0})})}}
  if(w2===0)[0,-.85,.85].forEach((w,i)=>EK.spaeter(p,12+i*9,()=>blick(a+w,195,27,i+1)));
  if(w2===1)EK.spaeter(p,16,()=>{const[x,y]=vorn(p,85),L=EK.nah(p,x,y,160,4),n=Math.max(3,L.length);for(let i=0;i<n;i++){const m=L[i];EK.spaeter(p,i*7,()=>{const[X,Y]=m?[m.x,m.y]:vorn(p,60+i*38,(i%2?.25:-.25));EK.leg(p,'erfall',X,Y,34,54,RO,{ur:'u',kb:2,st:30})})}});
  if(w3===0)EK.spaeter(p,6,()=>ri(EK.leg(p,'erodem',p.x,p.y,235,14,HY,{ur:'u',kb:0,st:0}),a));
  if(w3===1)EK.spaeter(p,8,()=>{const[x,y]=vorn(p,92);EK.leg(p,'erschlund',x,y,125,120,AB,{ur:'u',kb:9,st:40})})}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD,FLUG}=AA,YS=1.25,PI2=Math.PI*2,{zieh,strahl,GI,RO,AB}=EVOS.held(13),hit=(q,o,R,d,x)=>AA.alle(q,R,m=>EK.tr(o,m,d??q.d,Object.assign({sx:q.x,sy:q.y},q.eo,x))),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},wi=q=>Math.atan2(q.vy*YS,q.vx),dw=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 // Alle Monster im Kegel (Richtung a, halbe Breite w, Reichweite R)
 const kegel=(q,a,w,R,f)=>{for(const m of Wv.M.slice()){if(!EK.lebt(m))continue;const dx=m.x-q.x,dy=(m.y-q.y)*YS,d=Math.hypot(dx,dy);if(d>R+9)continue;if(d>14&&Math.abs(dw(Math.atan2(dy,dx),a))>w+7/d)continue;f(m,d)}};

 // Der geworfene Kopf: huepft weiter (1A), schiesst (1B), fesselt (2B), frisst sich durch (3A), schlaegt einen Krater (3B)
 {const u0=UPD.a_kopf;UPD.a_kopf=(q,o,k)=>{const E=q.ev;if(!E)return u0(q,o,k);const[w1,w2,w3]=E.w;
   if(w3===0&&k<FLUG){const H=E.hs||(E.hs=[]);AA.alle(q,24,m=>{if(H.includes(m))return;H.push(m);EK.tr(o,m,36,{kb:4,sx:q.x,sy:q.y})});if(k%14===6)laut(q,'heavy',1)}
   const r=u0(q,o,k);if(q.dead)return r;
   if(k===FLUG&&!E.da){E.da=1;if(w2===1){EK.leg(o,'erfessel',q.x,q.y,76,22,RO,{kb:0,st:0})}
     if(w3===1){EK.welle(o,q.x,q.y,98,42,AB,{kb:6,st:18});ev({k:'shake',v:9})}}
   if(w1===0&&!E.hop&&k===FLUG+6){E.hop=1;const b=Math.atan2((q.y-E.y0)*YS,q.x-E.x0),m=EK.nah(o,q.x,q.y,150,6).find(m=>Math.hypot(m.x-q.x,(m.y-q.y)*YS)>26),X=m?m.x:q.x+Math.cos(b)*60,Y=m?m.y:q.y+Math.sin(b)*60/YS,S=arSz();
     if(!K3D.solid(X,Y)&&X>14&&Y>14&&X<S.w-14&&Y<S.h-14){E.hs=[];q.col=1;q.d=26;q.age=FLUG-24;q.vx=(X-q.x)/24;q.vy=(Y-q.y)/24;ev({k:'sfx',s:'bogen',x:r1(q.x),y:r1(q.y)})}}
   if(w1===1&&k>FLUG&&(k-FLUG)%42===20&&E.n<5){const m=EK.nah(o,q.x,q.y,135,1)[0];if(m){E.n++;strahl(o,q.x,q.y,Math.atan2((m.y-q.y)*YS,m.x-q.x),135,8,GI,{kb:1})}}
   return r}}
 UPD.a_erklinge=(q,o,k)=>UPD.a_esichel(q,o,k);
 UPD.a_erhaupt=(q,o,k)=>UPD.a_esichel(q,o,k);
 // Strahl: 4 Bilder laden, dann trifft er alles auf der Linie
 UPD.a_erstrahl=(q,o,k)=>{if(k===4){const a=wi(q),c=Math.cos(a),s=Math.sin(a);AA.alle(q,q.r,m=>{const dx=m.x-q.x,dy=(m.y-q.y)*YS;if(dx*c+dy*s>-6&&Math.abs(dy*c-dx*s)<13)EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))});laut(q,'zap')}if(k>14)q.dead=true};
 // Ein Kopf kreist einmal vor dem Helden vorbei: 14 Bilder von links nach rechts (Gesicht 1) oder zurueck (2)
 UPD.a_erkreis=(q,o,k)=>{q.x=o.x;q.y=o.y;const g=q.col%10,a=Math.floor(q.col/10)/100-4,w=a+(g===1?-1:1)*(1.45-2.9*Math.min(1,k/14));if(k===1)laut(q,'swing');
  AA.alle(q,q.r,m=>{if(q.hs.includes(m))return;const b=Math.atan2((m.y-q.y)*YS,m.x-q.x);if(Math.abs(dw(b,w))<.32){q.hs.push(m);EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))}});if(k>=15||o.down)q.dead=true};
 // Zweiter und dritter Kopf: fliegen im Bogen, liegen eine Weile, loesen sich auf
 UPD.a_erkopf=(q,o,k)=>{if(k<=FLUG){q.x+=q.vx;q.y+=q.vy;if(k<FLUG)return;q.vx=q.vy=0;hit(q,o,q.r);laut(q,'heavy',2);return}if(k%30===0)hit(q,o,34,5,{kb:0,st:0,dt:true});if(k>FLUG+92||o.down)q.dead=true};
 UPD.a_erbeil=(q,o,k)=>{if(k===7){hit(q,o,q.r);laut(q,'heavy',2)}if(k>28)q.dead=true};
 // Ketten rund um den Kaefig: halten alle 80 Bilder lang fest
 UPD.a_erfessel=(q,o,k)=>{if(k===4){hit(q,o,q.r);laut(q,'heavy',3)}if(k<80&&k%4===0)AA.alle(q,q.r,m=>{EK.halt(m,8);EK.brems(m,12)});if(k>92)q.dead=true};
 // Noch ein Blick im Kegel: col 0 = weit und breit, 1 bis 3 = eines der drei Gesichter
 UPD.a_erblick=(q,o,k)=>{if(k===4){kegel(q,wi(q),q.col?.46:.62,q.r,m=>{if(EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo)))EK.starr(m,40)});laut(q,'magic',4)}if(k>40)q.dead=true};
 UPD.a_erauge=(q,o,k)=>{if(k===18){hit(q,o,q.r);laut(q,'zap',2)}if(k>44)q.dead=true};
 UPD.a_erfall=(q,o,k)=>{if(k===22){hit(q,o,q.r);laut(q,'heavy',7);AA.eis(q.x,q.y,q.r*.5)}if(k>54)q.dead=true};
 // Das Stirnauge schwenkt seinen Strahl einmal quer durch das Feld
 UPD.a_erlicht=(q,o,k)=>{if(o.down){q.dead=true;return}q.x=o.x;q.y=o.y;const D=22,w0=wi(q),w=q.a0+q.dr*(-.62+1.24*Math.min(1,k/D));q.vx=Math.cos(w);q.vy=Math.sin(w)/YS;if(k===1)laut(q,'zap',2);
  if(k<=D)kegel(q,(w+w0)/2+(Math.abs(w-w0)>3?Math.PI:0),.05,q.r,m=>{if(q.hs.includes(m))return;q.hs.push(m);EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))});if(k>D+5)q.dead=true};
 // Fuenffacher Atem: sechs Stoesse, alles erstarrt, am Ende zerspringt es
 UPD.a_erodem=(q,o,k)=>{if(o.down){q.dead=true;return}if(k<66){q.x=o.x;q.y=o.y}const a=wi(q);if(k===4)laut(q,'magic',5);
  if(k>=8&&k<=58&&k%10===8){kegel(q,a,1.05,q.r,m=>{EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo,{dt:true}));EK.starr(m,18)});ev({k:'shake',v:3})}
  if(k===68){kegel(q,a,1.05,q.r,m=>EK.tr(o,m,64,{ur:'u',kb:8,st:26,sx:q.x,sy:q.y}));laut(q,'ult',11);laut(q,'heavy')}if(k>98)q.dead=true};
 // Das Auge im Boden: oeffnet sich, zieht alles hinein, klappt zu
 UPD.a_erschlund=(q,o,k)=>{if(k===1)laut(q,'magic',3);if(k>14&&k<94&&k%3===0)for(const m of Wv.M)if(EK.lebt(m))zieh(q,m,q.r*1.2,k<34?1.6:3);if(k>=34&&k<92&&k%14===6)hit(q,o,q.r*.7,13,{kb:0,st:0,dt:true});
  if(k===96){hit(q,o,q.r);laut(q,'ult',13);laut(q,'heavy')}if(k>124)q.dead=true}}
