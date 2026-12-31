// Fallen Thrones - NEUE BEWEGUNGEN der Thronlinge A355 bis A371 (A355 = Held 0 bis A371 = Held 16, je alle drei Formen kpN, kpNb, kpNc). NUR BILD, nie Spielregel
// =====================================================================================
// Muss NACH allen begleiter_figuren*.js geladen werden. Die Gerueste (begleiter3d.js, begleiter2.js) bleiben, wie sie sind. Hier kommen zwei Dinge dazu:
//   1. KOERPER (BEW[kd]): Stauchen, Strecken, Neigen, Huepfen der ganzen Figur, dazu je Tier eine eigene Marotte beim Warten.
//   2. FEDERN (D[kd].zusatz umhuellt): Kopf, Ohren, Schwanz, Fluegel, Flammen, Ranken und Banner haengen als Kette an ihrem Eltern-Knochen und ziehen weich nach. Angetrieben von der echten Beschleunigung des Ansatzes, also stimmt es bei jeder Bewegung und auch beim Online-Gast.
// Treffer bei Bild 10 und Ende bei 26 (Spezial nach KUMPAN.spez) bleiben.
(()=>{
 if(typeof BWG==='undefined'||!BWG||typeof BEGL3==='undefined'||!BEGL3)return;
 const{O,wipp,huegel,stufe,W,TAU}=BWG,{D,BEW,HD,HIP,CH,HAR,HAL,WPN,ZUS,klemm,weich}=W,{MA}=BEGL3,MB=typeof BEGL2!=='undefined'&&BEGL2?BEGL2.MB:{},sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,PI=Math.PI;
 // Je Held: st Stauchung, hu Hopser beim Biss, ne Neigung im Lauf, la Wippen im Lauf, at Atem [Takt, Staerke], fe Federn [Staerke, Zug, Nachschwingen], ma Marotte, al Abstand der Marotten, sw schwebt
 const T=[
  {t:'Morvaks Thronling: scheppert beim Laufen, der Helm wackelt nach',st:1,hu:3.4,ne:.07,la:.05,at:[.07,.014],fe:[.9,.09,.86],ma:'wackel',al:230},
  {t:'Brakks Thronling: duckt sich tief und schiesst aus dem Boden',st:1.3,hu:2.6,ne:.09,la:.05,at:[.055,.022],fe:[.7,.08,.82],ma:'graben',al:260},
  {t:'Vorgaths Thronling: scharrt und rammt mit dem ganzen Koerper',st:1.1,hu:3,ne:.1,la:.06,at:[.06,.02],fe:[.8,.08,.84],ma:'scharren',al:250},
  {t:'Kaels Thronling: schleicht geduckt, streckt sich lang im Sprung',st:.9,hu:4,ne:.05,la:.03,at:[.05,.014],fe:[1.3,.06,.88],ma:'strecken',al:300},
  {t:'Ulrics Thronling: springt beim Biss, schuettelt sich den Schnee ab',st:1,hu:4.4,ne:.07,la:.06,at:[.07,.018],fe:[1.1,.07,.86],ma:'schuettel',al:270},
  {t:'Malachars Thronling: hoher federnder Sprung, landet lautlos',st:.8,hu:5,ne:.05,la:.06,at:[.05,.014],fe:[1,.06,.88],ma:'huepf',al:290},
  {t:'Lyras Thronling: der Sarg klappert, hopst und schnappt zu',st:1.2,hu:4,ne:.06,la:.05,at:[.05,.016],fe:[.8,.09,.84],ma:'wackel',al:240},
  {t:'Seraphines Thronling: flattert hoch und stuerzt sich herab',st:.9,hu:5.4,ne:.08,la:.05,at:[.07,.018],fe:[1.1,.07,.87],ma:'huepf',al:230},
  {t:'Voltars Thronling: kugelt sich zusammen und zuckt vor Spannung',st:1.3,hu:2.6,ne:.08,la:.05,at:[.075,.02],fe:[.7,.1,.82],ma:'zittern',al:220},
  {t:'Sylvas Thronling: huscht in Huepfern, der grosse Schwanz schwingt weit nach',st:1.1,hu:4,ne:.05,la:.05,at:[.08,.016],fe:[1.5,.05,.89],ma:'lauschen',al:210},
  {t:'Zephiras Thronling: riesige Spruenge, die Ohren fliegen hinterher',st:1.3,hu:5.4,ne:.05,la:.06,at:[.085,.016],fe:[1.6,.055,.88],ma:'huepf',al:190},
  {t:'Ogruks Thronling: stuermt gesenkt, schuettelt die Hauer',st:1.2,hu:2.6,ne:.11,la:.07,at:[.065,.024],fe:[.8,.08,.84],ma:'scharren',al:230},
  {t:'Gretjes Thronling: watschelt mit schwerem Kuerbiskopf, der Kopf schlenkert',st:1.1,hu:3,ne:.05,la:.06,at:[.06,.018],fe:[1,.06,.88],ma:'wackel',al:220},
  {t:'Rimors Thronling: schwebt in weichen Wellen, die Ketten ziehen nach',st:.8,hu:2,ne:.12,la:.02,at:[.045,.02],fe:[1.2,.05,.9],ma:'dreh',al:320,sw:1},
  {t:'Nells Thronling: schlappe Stoffpuppe, Ohren und Arme schlenkern',st:1.2,hu:3.6,ne:.04,la:.07,at:[.05,.018],fe:[1.7,.05,.89],ma:'nicken',al:240},
  {t:'Tovas Thronling: stolzer Loewe, federt ab und landet mit Wucht',st:1.1,hu:4.6,ne:.06,la:.06,at:[.055,.02],fe:[1.1,.065,.87],ma:'schuettel',al:280},
  {t:'Eskarons Thronling: windet sich lang und flink, richtet sich auf',st:1,hu:4,ne:.06,la:.05,at:[.07,.016],fe:[1.2,.06,.88],ma:'strecken',al:220}];
 // Die sechs neuen Helden (begleiter_n6_*.js): ci = Heldennummer, id = Name der Bewegung
 if(typeof HELDEN6!=='undefined'&&HELDEN6.an)T.push(
  {ci:17,id:'N17',t:'Belfrieds Thronling: bimmelt bei jedem Schritt, die Glocke schwingt nach',st:1.2,hu:3.4,ne:.06,la:.06,at:[.055,.014],fe:[1,.06,.89],ma:'wackel',al:220},
  {ci:18,id:'N18',t:'Mirellas Thronling: leichte Spruenge, der Glasschweif zieht weit nach',st:.8,hu:4.4,ne:.06,la:.05,at:[.06,.012],fe:[1.3,.06,.88],ma:'strecken',al:280},
  {ci:19,id:'N19',t:'Rattmars Thronling: trippelt, lauscht und schreckt hoch',st:1.1,hu:3.6,ne:.06,la:.05,at:[.085,.02],fe:[1.2,.06,.88],ma:'lauschen',al:200},
  {ci:20,id:'N20',t:'Zunders Thronling: schwer und wuetend, zittert vor Hitze',st:1.2,hu:2.8,ne:.08,la:.06,at:[.05,.024],fe:[.9,.08,.85],ma:'zittern',al:240},
  {ci:21,id:'N21',t:'Finstras Thronling: flattert in weichen Wellen',st:.7,hu:3.4,ne:.09,la:.02,at:[.05,.016],fe:[1,.06,.89],ma:'huepf',al:300,sw:1},
  {ci:22,id:'N22',t:'Zornaks Thronling: stapft breitbeinig und wirft sich in die Brust',st:1.1,hu:4,ne:.07,la:.06,at:[.055,.022],fe:[1,.065,.87],ma:'schuettel',al:260});
 T.forEach((c,i)=>c.zi=i===3?.12:.5);
 // ---------------------------------------------------------- FEDERN
 const EINS=[[1,0,0],[0,1,0],[0,0,1]],ap=(M,v)=>[0,1,2].map(i=>v[0]*M[0][i]+v[1]*M[1][i]+v[2]*M[2][i]),mm=(A,B)=>B.map(v=>ap(A,v)),sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const dreh=a=>{const l=Math.hypot(a[0],a[1],a[2]);if(l<1e-4)return EINS;const x=a[0]/l,y=a[1]/l,z=a[2]/l,c=cos(l),s=sin(l),t=1-c;return[[t*x*x+c,t*x*y+s*z,t*x*z-s*y],[t*x*y-s*z,t*y*y+c,t*y*z+s*x],[t*x*z+s*y,t*y*z-s*x,t*z*z+c]]};
 // Baum der weichen Knochen: [Knochen, Eltern, Anteil]. Anteil 0 = faehrt starr mit
 function baum(kd){const M=MA[kd],L=[[HD,CH,.45]];
  if(M){if(M.oh)for(const j of[0,1]){L.push([ZUS+j,HD,1]);if(M.o2)L.push([ZUS+6+j,ZUS+j,1.3])}if(M.ki)L.push([ZUS+5,HD,0]);if(M.fl)for(const j of[0,1])L.push([ZUS+6+j,CH,.7]);if(M.deckel)L.push([ZUS+6,CH,.6]);if(M.sa)for(let i=0;i<3;i++)L.push([ZUS+2+i,i?ZUS+1+i:M.busch?HD:HIP,.7+.3*i]);return L}
  const B=MB[kd];if(!B||!B.zu)return L;for(const[b,e]of B.zu)L.push([b,e,b===45&&e===HD&&B.ki||e===HAR||e===HAL||e===WPN?0:.75]);return L}
 function feder(kd,c){const d=D[kd],z0=d.zusatz,L=baum(kd),gr=(d.kh||10)+10,len=gr*.24,[g,k,da]=c.fe,elt=new Map(L.map(q=>[q[0],q])),lag=new Map();
  d.zusatz=function(x){const S=x.S;if(S.thN===undefined||x.tk-S.thN>2)return z0.apply(this,arguments);
   const an=[];lag.clear();const s0=x.setz;x.setz=(i,F,P)=>{an.push(i,F,P);lag.set(i,an.length-2)};z0.call(this,x);x.setz=s0;
   const an1=x.art==='light'||x.art==='special'?c.zi:1;S.thA=S.thA===undefined?an1:S.thA+(an1-S.thA)*Math.min(1,.4*(x.dt|0));const fa=S.thA,   // im Angriff ziehen Schwanz und Ohren weniger nach: was zuschlaegt, muss genau ins Ziel zeigen
    fd=S.thF||(S.thF={}),dt=x.dt|0,ne=x.lieg?0:1,dl={},rechne=q=>{const[b,e,n]=q;if(dl[b])return dl[b];const at=lag.get(b);if(at===undefined)return null;const F=an[at],P=an[at+1],E=elt.has(e)?rechne(elt.get(e)):null,pe=lag.get(e),Pn=E&&pe!==undefined?add(E.P,ap(E.R,sub(P,E.P0))):P;let R=E?E.R:EINS;
    if(n){let f=fd[b];if(!f)f=fd[b]={p:P.slice(),v:[0,0,0],a:[0,0,0],w:[0,0,0],n:0};
     if(dt>0){const vk=[(P[0]-f.p[0])/dt+(x.vf||0)/x.k,(P[1]-f.p[1])/dt,(P[2]-f.p[2])/dt+(x.vs||0)/x.k],A=sub(vk,f.v),h=Math.hypot(...A),lim=gr*.05,m=(f.n++<3||h>gr*.6)?0:h>lim?lim/h:1;f.v=vk;f.p=P.slice();
      // Richtung, in die das Teil zeigt: Kopf nach oben, Glieder entlang, sonst vom Koerper weg
      let r=b===HD?[.3,.95,0]:MA[kd]?F[1]:sub(P,an[(lag.get(e)??at)+1]);const l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l];const q=-g*n*m/len*.55,t=[(r[1]*A[2]-r[2]*A[1])*q,(r[2]*A[0]-r[0]*A[2])*q,(r[0]*A[1]-r[1]*A[0])*q];
      const mx=b===HD?.24:.6;for(let j=0;j<dt;j++)for(let i=0;i<3;i++){f.w[i]=(f.w[i]+(j?0:t[i])-k*f.a[i])*da;f.a[i]=klemm(f.a[i]+f.w[i],-mx,mx)}}
     if(ne)R=mm(R,dreh(fa>.99?f.a:f.a.map(q=>q*fa)))}
    return dl[b]={R,P:Pn,P0:P}};
   for(const q of L)rechne(q);
   for(let i=0;i<an.length;i+=3){const b=an[i],d0=dl[b];if(d0&&lag.get(b)===i+1)s0(b,mm(d0.R,an[i+1]),d0.P);else s0(b,an[i+1],an[i+2])}}}
 // ---------------------------------------------------------- KOERPER
 const s=O.s,ruck=(k,a,b)=>huegel(k,a,b);
 // Marotten beim Warten: u Bilder seit Beginn
 const MAR={
  huepf:(Z,u,h)=>{for(const a of[0,17]){Z[s]+=-.13*ruck(u,a,a+6)+.1*ruck(u,a+4,a+11)-.12*ruck(u,a+13,a+19);Z[s+2]+=h*.16*ruck(u,a+5,a+14)}},
  wackel:(Z,u,h,S)=>{const w=sin(u*.42)*huegel(u,0,40);S.bwR=.2*w;Z[s]+=.05*abs(w);Z[s+2]+=h*.03*abs(sin(u*.42))*huegel(u,0,40)},
  graben:(Z,u)=>{const g=huegel(u,0,46);Z[s]-=.16*g+.05*sin(u*.9)*g;Z[s+1]-=.1*g},
  scharren:(Z,u)=>{const g=huegel(u,0,44);Z[s]-=.07*g;Z[s+1]-=.09*g;Z[s+1]+=.05*sin(u*.45)*g},
  strecken:(Z,u)=>{Z[s]+=-.12*huegel(u,0,20)+.13*huegel(u,16,46);Z[s+1]+=-.08*huegel(u,0,22)+.12*huegel(u,16,46)},
  schuettel:(Z,u,h,S)=>{const g=huegel(u,4,34);S.bwR=.22*sin(u*1.15)*g;Z[s]+=-.1*huegel(u,0,10)+.05*g;Z[s]+=.08*wipp(u-32,.5,.16)},
  zittern:(Z,u,h,S)=>{const g=huegel(u,0,34);Z[s]+=-.12*g+.035*sin(u*2.6)*g;S.bwR=.05*sin(u*2.1)*g;Z[s]+=.16*huegel(u,33,42);Z[s+2]+=h*.1*huegel(u,34,44)},
  lauschen:(Z,u)=>{const g=stufe(u,0,4)*(1-stufe(u,40,46));Z[s]+=.13*g;Z[s+1]+=.07*g;Z[s]+=-.12*huegel(u,45,54)},
  nicken:(Z,u)=>{const g=stufe(u,0,30)*(1-stufe(u,34,37));Z[s]-=.13*g;Z[s+1]-=.14*g;Z[s]+=.14*huegel(u,34,42)},   // schlaeft fast ein und schreckt hoch
  dreh:(Z,u,h,S)=>{const a=weich(klemm(u/44,0,1));if(u<44)S.bwR=TAU*a;Z[s+2]+=h*.12*huegel(u,0,46);Z[s]+=.08*huegel(u,8,30)}};
 const korp=(c,h,g)=>X=>{const{S,art,k,t,tk}=X,Z=X.Z0.slice(),st=c.st*g;S.thN=tk;if(S.thP===undefined)S.thP=(abs((S.x||0)*5.1+(S.z||0)*11.3)|0)%600;const u0=tk+S.thP;
  if(art==='steh'){Z[s]+=c.at[1]*sin(u0*c.at[0]);if(c.sw)Z[s+2]+=h*.03*sin(u0*.045);
   if(S.idle>50){const u=u0%c.al;if(u<56)MAR[c.ma](Z,u,h,S)}
   if(S.bwVor==='lauf'){Z[s]+=-.12*st*wipp(t+1,.3,.13);Z[s+1]+=-.09*wipp(t+1,.26,.12)}}   // bremst ab: nickt vor und federt zurueck
  else if(art==='lauf'){const f=S.ph*TAU,a=1-Math.exp(-t/7),an=Math.exp(-t/9)*stufe(t,-1,3);Z[s]+=c.la*st*cos(f*2-.5)*a-.09*an*st;Z[s+1]-=c.ne*a+.09*an;Z[s+2]+=h*.018*max(0,cos(f*2))*a;S.bwR=.05*sin(f)*a}
  else if(art==='light'){const q=st;Z[s]+=-.17*q*huegel(k,0,8.4)+.17*q*huegel(k,6.6,11)-.17*q*huegel(k,10,17)+.09*q*wipp(k-16,.42,.17);
   Z[s+1]+=.12*huegel(k,0,8)-.17*g*g*(stufe(k,6.4,9.6)*(1-stufe(k,13,21)));Z[s+2]+=h*.03*g*c.hu*huegel(k,6,11.4)}
  else if(art==='special'){const a=X.s,e=X.e,q=st*.55;Z[s]+=-.16*q*huegel(k,0,a-.5)+.18*q*huegel(k,a-3,a+1.6)-.2*q*huegel(k,a+.6,a+8)+.1*q*wipp(k-a-8,.4,.16);Z[s+1]+=.05*huegel(k,0,a)-.06*huegel(k,a-2,a+10)}
  else if(art==='steigt'){Z[s]=.6+.4*stufe(k,2,8)+.22*st*huegel(k,4,13)-.2*st*huegel(k,12,19)+.1*wipp(k-19,.45,.16);Z[s+2]+=h*(.34*huegel(k,3,14.4)-.22*(1-stufe(k,0,5)));Z[s+1]+=.1*huegel(k,3,13)-.08*huegel(k,13,20);S.bwR=c.sw?0:.9*(1-stufe(k,2,14))}   // springt ins Bild, landet, federt nach
  else if(art==='ko'){const v=tk-S.ko;Z[s]+=.12*huegel(v,0,8)-.2*huegel(v,10,17)+.05*huegel(v,17,23);Z[s+2]+=h*(.3*huegel(v,0,13)+.06*huegel(v,14,21))}
  else if(art==='sieg'){const v=(t+S.thP%14)%26;Z[s]+=-.14*huegel(v,0,7)+.13*huegel(v,5,14)-.13*huegel(v,16,24);Z[s+2]+=h*.26*huegel(v,5,18)}
  else if(art==='verloren'){Z[s]-=.1*stufe(t,0,14);Z[s+1]-=.09*stufe(t,0,14)}
  return Z};
 const null0=BEW.kp0;
 T.forEach((c,i)=>{const n=c.ci??i,K=['','b','c'].map(q=>'kp'+n+q).filter(kd=>BEW[kd]&&D[kd]);for(const kd of K){if(kd!=='kp'+n)BEW[kd]=(a,p)=>null0(a,p);   // eigene Wurzel, sonst laeuft jede Form durch die Huelle von kp0
   feder(kd,c)}
  const F={};for(const kd of K)F[kd]=korp(c,(D[kd].kh||10)+10,kd.endsWith('c')?.6:kd.endsWith('b')?.8:1);
  if(c.id)BWG.FEST.push(c.id);BWG.neu(c.id||'A'+(355+n),K,['steh','lauf','light','special','steigt','hit','ko','sieg','verloren'],X=>F[X.ci](X),c.t,{gang:1,aus:7,ueb:4,schlag:(Q,t,px,pz,f)=>{Q[s]+=f*(-.2*huegel(t,-1,6)+.13*wipp(t-4,.5,.17));Q[s+1]-=px*f*.24*wipp(t+1,.34,.13);Q[s+2]+=f*2.4*huegel(t,0,8)}})});
 BWG.ordne();
})();
