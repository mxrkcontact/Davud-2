// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: ZEPHIRA (10), Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_zephira.js
// =====================================================================================
// 1A ORKAN  1B ZWILLINGSSTURM  |  2A WINDKLINGE  2B NEBELTAENZERIN  |  3A STURMKOENIGIN  3B HIMMELSZORN
// Groesserer Wirbel (1A) und zwei Wirbel (1B) kommen schon aus AH.EV ueber AH.form. Hier liegt das Neue obendrauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]).
// Eigene Arten: a_ez... (nicht a_ezack, die gehoert EK). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// Felder nur beim Host: q.ezr Sichel fliegt noch einmal, q.ezz Wirbel saugt, q.ezk Wirbel schlaengelt, q.ezs Wirbel wirft Klingen
// =====================================================================================
EVOS.neu(10,(()=>{
 const TU='#2fe0d0',IN='#7a86ff',RO='#ff3a4a',LI='#d8a0ff',KO='#3fe8dc',OR='#ff6a24',YS=1.25,cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS];
 // Zieht m zur Mitte (ki) und dreht es um sie herum (kt). Bosse bleiben stehen
 const wirble=(q,m,R,ki,kt)=>{if(m.boss||m.kvx===undefined)return;const dx=q.x-m.x,dy=(q.y-m.y)*YS,L=Math.hypot(dx,dy)||1;if(L>R||L<12)return;m.kvx=(dx*ki-dy*kt)/L;m.kvy=(dy*ki+dx*kt)/L/YS};
 // Ziel in der Naehe eines Punktes, sonst der Punkt selbst
 const ziel=(p,x,y,R,i=0)=>{const m=EK.nah(p,x,y,R,i+1)[i];return m?[m.x,m.y]:[x,y]};
 return{wirble,
 st:[[{n:'ORKAN',d:'Segel aus Wind, der Sturm tanzt mit ihr',c:TU,sk:{a:'Eine Luftklinge jagt der Sichel hinterher',s:'Der Wirbel saugt alles ringsum an',u:'Die Sturmsicheln lassen Wirbel zurueck'}},
   {n:'ZWILLINGSSTURM',d:'Ihre Schwester aus Wind kaempft mit',c:IN,sk:{a:'Die Schwester wirft auch eine Sichel',s:'Zwei Wirbel kreuzen sich und platzen',u:'Die Sicheln kommen von beiden Seiten'}}],
  [{n:'WINDKLINGE',d:'Sechs Klingen schweben hinter ihr',c:RO,sk:{a:'Drei Klingen schiessen als Faecher mit',s:'Der Wirbel wirft Klingen in alle Richtungen',u:'Ein Kreuz aus Riesenklingen schlaegt zu'}},
   {n:'NEBELTAENZERIN',d:'Seide und Nebel verhuellen jeden Schlag',c:LI,sk:{a:'Zwei Schleier suchen sich ihre Ziele',s:'Nebel bremst, darin blitzen Klingen auf',u:'Ihr Nebelbild schneidet an drei Stellen'},fx:{hp:1.42}}],
  [{n:'STURMKOENIGIN',d:'Vier Schwingen aus Wind tragen sie',c:KO,sk:{a:'Die Riesensichel fliegt zweimal hin und her',s:'Zwei kleine Tornados kreisen mit und wachsen',u:'Die Sicheln wecken einen Riesentornado'}},
   {n:'HIMMELSZORN',d:'Schwingen aus Stahlfedern, Zorn im Blick',c:OR,sk:{a:'Fuenf Stahlfedern fliegen der Sichel nach',s:'Am Ende des Wirbels schlagen Federn ein',u:'Ein Donnervogel fegt hin und zurueck'},fx:{hp:1.8,dmg:1.7}}]],

 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,n=p.ezA=(p.ezA|0)+1,
   F2=w3===0?{r:F.r*1.25,b:F.b*1.9}:w1===0?{r:F.r*1.1,b:F.b*1.4}:e.s>=2?{b:F.b*1.25}:{};
  const q=EK.frisch(()=>alt(Object.assign({},F,F2)),'a_sichel')[0];if(q&&w3===0)q.ezr=1;
  if(w1===0)EK.spaeter(p,7,()=>EK.flug(p,'ezluft',a,F.r*1.15,5.4,14,14,TU,{ur:'l',durch:1}));
  if(w1===1){const s=n%2?1:-1,x=p.x+cos(a+s*2)*26,y=p.y+sin(a+s*2)*26/YS,[X,Y]=vorn(p,130),b=Math.atan2((Y-y)*YS,X-x);EK.spaeter(p,5,()=>EK.flug(p,'ezspiegel',b,205,5,12,15,IN,{ax:x,ay:y,ur:'l',durch:1}))}
  if(w2===0)for(let i=-1;i<=1;i++)EK.spaeter(p,3,()=>EK.flug(p,'ezschwert',a+i*.2,165,7,8,20,RO,{ur:'l',durch:1}));
  if(w2===1)for(const s of[-1,1])EK.flug(p,'ezschleier',a+s*.75,205,4.6,10,16,LI,{ur:'l',such:1});
  if(w3===1)for(let i=-2;i<=2;i++)EK.flug(p,'ezfeder',a+i*.13,205,8.4,8,17,OR,{ur:'l',durch:1})},

 s(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,x0=p.x,y0=p.y,Q=EK.frisch(()=>alt(w3===0?Object.assign({},F,{b:F.b*1.15}):F),'a_wind'),n=Q.length;
  Q.forEach((q,i)=>{if(w1===0)q.ezz=q.r+52;if(w1===1&&n>1){q.ezk=i?1:-1;q.eza=a;q.n=Math.round(q.n*1.3);q.ezp=i?0:1}if(w2===0)q.ezs=n>1?20:12;
   if(w2===1)EK.spaeter(p,16+i*16,()=>EK.leg(p,'eznebel',q.x,q.y,n>1?46:58,9,LI,{ur:'s1'}).n=165)});
  if(w3===0)for(let i=0;i<2;i++){const q=EK.leg(p,'eztornado',x0+cos(a+1.571+i*3.142)*20,y0+sin(a+1.571+i*3.142)*16,15,16,KO,{ur:'s1',kb:1});Object.assign(q,{ezi:i,x0,y0,eza:a+1.571,ezb:a,n:112})}
  if(w3===1)EK.spaeter(p,18,()=>{const[x,y]=ziel(p,x0+cos(a)*125,y0+sin(a)*125/YS,64);EK.leg(p,'ezsturz',x,y,60,58,OR,{ur:'s1',kb:6,st:22})})},

 u(p,alt,e){const a=p.aim,[w1,w2,w3]=e.w,Q=EK.frisch(alt,'u_sturm'),[cx,cy]=vorn(p,95),x0=p.x,y0=p.y;
  if(w3===0)for(const q of Q)q.r*=1.25;
  if(w1===0)for(const q of Q)for(const t of e.s>1?[24]:[15,34])EK.spaeter(p,t,()=>{if(!q.dead)EK.leg(p,'ezwirbel',q.x,q.y,27,7,TU,{ur:'u',kb:0})});
  if(w1===1)for(const s of[-1,1])EK.spaeter(p,12,()=>{const x=x0+cos(a+s*.2)*250,y=y0+sin(a+s*.2)*250/YS;EK.flug(p,'ezfern',a+Math.PI-s*.16,250,5,20,26,IN,{ax:x,ay:y,ur:'u',kb:3,durch:1})});
  if(w2===0)EK.spaeter(p,20,()=>{const[x,y]=ziel(p,cx,cy,80);EK.leg(p,'ezkreuz',x,y,76,24,RO,{ur:'u',kb:3,st:20})});
  if(w2===1)for(let i=0;i<3;i++)EK.spaeter(p,14+i*12,()=>{const b=i*2.094,L=EK.nah(p,cx,cy,170,5),m=L[i%Math.max(1,L.length)];EK.leg(p,'ezgeist',m?m.x:cx+cos(b)*58,m?m.y:cy+sin(b)*46,46,36,LI,{ur:'u',st:16})});
  if(w3===0)EK.spaeter(p,16,()=>{const q=EK.leg(p,'ezzelle',cx,cy,112,10,KO,{ur:'u',kb:0,st:6});q.n=118});
  if(w3===1)for(let i=0;i<2;i++)EK.spaeter(p,16+i*44,()=>{const b=a+i*Math.PI,[x,y]=ziel(p,cx,cy,90);EK.flug(p,'ezvogel',b,390,8.6,48,62,OR,{ax:x-cos(b)*180,ay:y-sin(b)*180/YS,ur:'u',kb:5,st:16,durch:1})})},

 // Die Sichel der Nebeltaenzerin bremst
 treffer(p,m,d,o,e,q){if(q&&e.w[1]===1&&q.t==='a_sichel')EK.brems(m,40)}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD}=AA,PI2=Math.PI*2,YS=1.25,cos=Math.cos,sin=Math.sin,{wirble}=EVOS.held(10),RO='#ff3a4a',KO='#3fe8dc',IN='#7a86ff',
  hit=(q,o,R=q.r,f=1)=>AA.alle(q,R,m=>EK.tr(o,m,q.d*f,Object.assign({sx:q.x,sy:q.y},q.eo))),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 for(const t of['ezluft','ezspiegel','ezfern','ezschwert','ezfeder','ezvogel'])UPD['a_'+t]=(q,o,k)=>UPD.a_esichel(q,o,k);
 UPD.a_ezschleier=(q,o,k)=>UPD.a_ekugel(q,o,k);
 // Riesensichel: ist sie zurueck, fliegt sie noch einmal los (halber Schaden)
 {const u0=UPD.a_sichel;UPD.a_sichel=(q,o,k)=>{const r=u0(q,o,k);if(q.dead&&q.ezr&&q.zu&&!o.down&&k<200){q.ezr=0;q.dead=false;q.zu=0;q.hs=[];const a=o.aim??0,v=4.4;q.vx=cos(a)*v;q.vy=sin(a)*v/YS;q.n=q.n0=k+q.n0;q.d*=.45}return r}}
 {const u0=UPD.a_wind;UPD.a_wind=(q,o,k)=>{
   if(q.ezk){const v=Math.hypot(q.vx,q.vy*YS)||2.6,h=q.eza+q.ezk*.85*cos(k*.042);q.vx=cos(h)*v;q.vy=sin(h)*v/YS;if(q.ezp&&k===75){EK.welle(o,q.x,q.y,58,20,IN,{kb:5});laut(q,'heavy',4)}}
   if(q.ezz&&k%2===0)for(const m of Wv.M)if(EK.lebt(m))wirble(q,m,q.ezz,1.5,.5);
   if(q.ezs&&k%q.ezs===6)for(let i=0;i<2;i++){const s=EK.flug(o,'ezschwert',k*.31+i*Math.PI,86,6,7,10,RO,{ax:q.x,ay:q.y,durch:1});s.z=K3D.hAt(q.x,q.y)}
   return u0(q,o,k)}}
 UPD.a_ezwirbel=(q,o,k)=>{if(k%18===8)hit(q,o);if(k>52)q.dead=true};
 UPD.a_ezkreuz=(q,o,k)=>{if(k===14||k===26){hit(q,o);laut(q,'heavy',k===26?8:5)}if(k>46)q.dead=true};
 UPD.a_eznebel=(q,o,k)=>{if(k%10===0)EK.um(q,q.r,m=>EK.brems(m,26));if(k%28===18){hit(q,o);laut(q,'swing')}if(k>q.n)q.dead=true};
 UPD.a_ezgeist=(q,o,k)=>{if(k===9){hit(q,o);laut(q,'swing',2)}if(k>30)q.dead=true};
 // Zwei kleine Tornados: kreisen um eine Mitte, die nach vorn wandert, Kreis und Tornado wachsen
 UPD.a_eztornado=(q,o,k)=>{const R=24+k*.4,w=q.eza+q.ezi*3.142+k*.068,L=Math.min(108,k*2.1);q.x=q.x0+cos(q.ezb)*L+cos(w)*R;q.y=q.y0+(sin(q.ezb)*L+sin(w)*R)/YS;q.r=14+k*.1;if(k%18===6)hit(q,o,q.r+8);if(k%2===0)for(const m of Wv.M)if(EK.lebt(m))wirble(q,m,q.r+34,1.3,.8);if(k>q.n)q.dead=true};
 // Superzelle: reisst alles im Kreis herum, am Ende ein grosser Schlag
 UPD.a_ezzelle=(q,o,k)=>{if(k===2)laut(q,'ult',6);if(k<q.n){if(k%2===0)for(const m of Wv.M)if(EK.lebt(m))wirble(q,m,q.r*1.15,1.1,2.6);if(k>=18&&k%16===2){hit(q,o);if(k%32===2)laut(q,'heavy',3)}}
  if(k===q.n){hit(q,o,q.r*1.1,4);laut(q,'ult',10);laut(q,'heavy')}if(k>q.n+16)q.dead=true};
 UPD.a_ezsturz=(q,o,k)=>{if(k===22){hit(q,o);laut(q,'heavy',8);AA.eis(q.x,q.y,q.r*.5)}if(k>48)q.dead=true};}
