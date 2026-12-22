// Fallen Thrones - ONLINE WEICH: Gaeste im 3 gegen 3, Showdown und Survival sehen 60 Bewegungen je Sekunde, obwohl der Host nur 30 Staende je Sekunde schickt.
// Nur Bild, nur beim Gast (NET.role==='guest'). In Wv stehen immer die echten Werte des Hosts: die weichen Orte liegen nur waehrend drawArena und arCam in den Objekten
// und werden danach sofort zurueckgenommen. Host und Solo merken nichts, die Huellen werden erst beim ersten Stand vom Host eingebaut (dann sind auch alle spaeter geladenen Dateien da).
// Gleichlaufende Uhr: s = Schritte seit dem neuesten Stand, geglaettet. Jeder Stand zieht den gemessenen Abstand (em, laufendes Mittel) ab, Schwankungen im Netz gleichen sich so aus.
// Ort im Bild = letzter Stand + Tempo * (s - Verzug) + Rest. Verzug: andere ein Schritt weniger als der Abstand (reines Zwischenbild) plus Schwankung,
// eigener Held und Geschosse die Haelfte davon (im Mittel genau so schnell wie ohne Glaettung). Der Rest (Fehler nach Richtungswechseln) laeuft langsamer ab als die Bewegung, darum dreht niemand kurz um.
// Spruenge ueber SPR, neue Objekte, K.o. und Wiederkehr gelten sofort. Aendert sich das Format von applyArenaSnap: hier nur x, y, z, id, down, age, vx, vy
// =====================================================================================
const OWEICH=(()=>{
 const SPR=60,GEHT={};                                        // GEHT[Art]: Geschosse dieser Art fliegen wirklich mit vx, vy (gelernt, bei manchen ist vx nur eine Richtung)
 let V0=null,neu=0,uhr=0,tL=0,em=2,sw=0,s=0,D=2,hs=2,dA=1,dE=.5,ein=false,drin=false,aus=false;
 const P=[],Q=[],F=[];let A=[],A2=[],G=[],G2=[],B=null;       // Spuren: Helden je Platz, Prinzessinnen, freie Spuren, Truppen und Monster (jetzt/vorher), Geschosse (jetzt/vorher), Ball
 const leer=()=>({o:null,x:0,y:0,z:0,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,ex:0,ey:0,ez:0,px:0,py:0,pz:0,sx:0,sy:0,sz:0,hz:false,ja:false,da:0,own:false,tot:false,age:0,sa:0,fl:false,h:false,tr:-1});
 const nimm=()=>{const t=F.length?F.pop():leer();t.ja=false;t.tr=-1;return t};
 const hoehe=(t,o)=>t.h?o.h:o.z;
 // Neuer echter Ort fuer eine Spur. sofort: ohne Uebergang
 function stand(t,o,sofort){const x=o.x,y=o.y,hz=hoehe(t,o),z=typeof hz==='number'?hz:0,dx=x-t.x,dy=y-t.y,dz=z-t.z;
  if(sofort||!t.ja||t.hz!==(typeof hz==='number')||!(dx*dx+dy*dy<SPR*SPR)||Math.abs(dz)>SPR){t.vx=t.vy=t.vz=t.wx=t.wy=t.wz=t.ex=t.ey=t.ez=0;t.px=x;t.py=y;t.pz=z}
  else{t.wx=t.vx;t.wy=t.vy;t.wz=t.vz;t.vx=dx/D;t.vy=dy/D;t.vz=dz/D;t.x=x;t.y=y;t.z=z;
   const u=zeit(t,s-1);t.ex=t.px-ort(x,t.vx,t.wx,u);t.ey=t.py-ort(y,t.vy,t.wy,u);t.ez=t.pz-ort(z,t.vz,t.wz,u);if(t.ex*t.ex+t.ey*t.ey>SPR*SPR)t.ex=t.ey=t.ez=0}
  t.x=x;t.y=y;t.z=z;t.hz=typeof hz==='number';t.o=o;t.ja=true}
 const zeit=(t,s)=>Math.max(-D-em,Math.min(t.own?em+1:1.5,s-(t.own?dE:dA)));
 const ort=(x,v,w,u)=>u>=-D?x+v*u:x-v*D+w*(u+D);
 // Ein Schritt: Rest abbauen, Ort im Bild rechnen
 function weiter(t){const L=Math.sqrt(t.ex*t.ex+t.ey*t.ey);
  if(L>0){const v=Math.sqrt(t.vx*t.vx+t.vy*t.vy),k=L>6?.6:Math.max(0,1-Math.max(.18,v*.5)/L);t.ex*=k;t.ey*=k}t.ez*=.6;
  const u=zeit(t,s);t.px=ort(t.x,t.vx,t.wx,u)+t.ex;t.py=ort(t.y,t.vy,t.wy,u)+t.ey;t.pz=ort(t.z,t.vz,t.wz,u)+t.ez}
 // Truppen und Monster: ueber die Nummer, ohne Nummer die naechste gleicher Art und gleichen Besitzers
 function alte(a,i){let b=-1;if(a.id!=null){if(i<A2.length&&A2[i].o&&A2[i].o.id===a.id)b=i;else for(let j=0;j<A2.length;j++)if(A2[j].o&&A2[j].o.id===a.id){b=j;break}}
  else{let bd=SPR*SPR;for(let j=0;j<A2.length;j++){const t=A2[j],o=t.o;if(!o||o.id!=null||o.kind!==a.kind||o.o!==a.o||o.ct!==a.ct||o.bes!==a.bes||o.kas!==a.kas)continue;const x=a.x-t.x-t.vx*D,y=a.y-t.y-t.vy*D,d=x*x+y*y;if(d<bd){bd=d;b=j}}}
  if(b<0)return nimm();const t=A2[b];A2[b]=LEER;return t}
 const LEER={o:null};
 // Geschosse haben keine Nummer: gleiche Art, gleicher Besitzer, aelter als vorher und nahe am erwarteten Ort
 function altesG(q){let b=-1,bd=SPR*SPR;for(let j=0;j<G2.length;j++){const t=G2[j],o=t.o;if(!o||o.t!==q.t||o.o!==q.o||o.r!==q.r)continue;const n=q.age-t.age;if(!(n>0&&n<=16))continue;
   const x0=q.x-t.x,y0=q.y-t.y,x=x0-(o.vx||0)*n,y=y0-(o.vy||0)*n,d=Math.min(x*x+y*y,x0*x0+y0*y0+1);if(d<bd){bd=d;b=j}}
  if(b<0)return nimm();const t=G2[b];G2[b]=LEER;return t}
 function geschoss(q){const t=altesG(q);t.own=true;t.h=false;const vx=q.vx||0,vy=q.vy||0;
  if(t.ja){const n=q.age-t.age,dx=q.x-t.x,dy=q.y-t.y,L=Math.abs(dx)+Math.abs(dy);t.fl=L>1&&Math.abs(dx-vx*n)+Math.abs(dy-vy*n)<1.5+L*.25;if(t.fl){GEHT[q.t]=true;hs=n}else if(L<.5&&Math.abs(vx)+Math.abs(vy)>.5)GEHT[q.t]=false;stand(t,q,false)}
  else{stand(t,q,true);t.fl=GEHT[q.t]===true&&(vx!==0||vy!==0);if(t.fl){t.vx=t.wx=vx*hs/em;t.vy=t.wy=vy*hs/em}}
  t.age=q.age;return t}
 const frei=L=>{for(let i=0;i<L.length;i++)if(L[i]!==LEER){L[i].o=null;F.push(L[i])}L.length=0};
 // Alle Staende seit dem letzten Schritt auswerten (kommen mehrere auf einmal, zaehlt der neueste ueber die ganze Zeit)
 function lesen(){const V=Wv,n=neu,g=uhr-tL;neu=0;tL=uhr;
  if(V!==V0){V0=V;for(let i=0;i<P.length;i++)P[i].ja=false;for(let i=0;i<Q.length;i++)Q[i].ja=false;if(B)B.ja=false;frei(A);frei(G);em=2;sw=0;s=0}
  if(g>20||n>6)s=0;else{em=Math.max(1,Math.min(12,em+.1*(g-n*em)));s-=n*em;sw+=.1*(Math.min(2,Math.abs(s))-sw);if(Math.abs(s)>4)s=0;else s*=.9}
  D=Math.max(1,Math.min(6,n)*em);dA=Math.min(5,em-1+Math.min(1,sw));dE=Math.min(5,em-1)/2;
  const ich=mySlot();for(let i=0;i<V.P.length;i++){const p=V.P[i],t=P[i]||(P[i]=leer());if(!p){t.ja=false;t.o=null;continue}t.own=i===ich;stand(t,p,t.tot!==!!p.down);t.tot=!!p.down}
  for(let i=V.P.length;i<P.length;i++)P[i].o=null;
  {const L=A2;A2=A;A=L;for(let i=0;i<V.al.length;i++){const a=V.al[i],t=alte(a,i);t.own=t.h=false;stand(t,a,false);A.push(t)}frei(A2)}
  {const L=G2;G2=G;G=L;for(let i=0;i<V.proj.length;i++)G.push(geschoss(V.proj[i]));frei(G2)}
  for(let i=0;i<V.prin.length;i++){const q=V.prin[i],t=Q[i]||(Q[i]=leer());t.tr=q.st==='carried'?q.car:-1;stand(t,q,false)}for(let i=V.prin.length;i<Q.length;i++)Q[i].o=null;
  if(V.ba){B=B||leer();B.h=true;B.tr=V.ba.tr;stand(B,V.ba,false)}else if(B){B.o=null;B.ja=false}}
 // Getragenes geht genau mit dem Traeger mit
 function mit(t){const c=t.tr>=0?P[t.tr]:null;if(c&&c.o&&c.ja&&Math.abs(t.x-c.x)+Math.abs(t.y-c.y)<SPR){t.ex=t.ey=t.ez=0;t.px=t.x+c.px-c.x;t.py=t.y+c.py-c.y;t.pz=t.z}else weiter(t)}
 function schritt(){uhr++;s++;if(neu)lesen();for(let i=0;i<P.length;i++)if(P[i].o)weiter(P[i]);for(let i=0;i<A.length;i++)weiter(A[i]);for(let i=0;i<G.length;i++)weiter(G[i]);
  for(let i=0;i<Q.length;i++)if(Q[i].o)mit(Q[i]);if(B&&B.o)mit(B)}
 // Weiche Orte in die Objekte legen und wieder herausnehmen. Verschoben wird um den Abstand zum echten Stand, eigene Bewegungen anderer Dateien bleiben so erhalten
 function rein(t){const o=t.o;t.sx=o.x;t.sy=o.y;o.x+=t.px-t.x;o.y+=t.py-t.y;if(t.hz){t.sz=hoehe(t,o);if(t.h)o.h+=t.pz-t.z;else o.z+=t.pz-t.z}}
 function raus(t){const o=t.o;o.x=t.sx;o.y=t.sy;if(t.hz){if(t.h)o.h=t.sz;else o.z=t.sz}}
 function alle(f){for(let i=0;i<P.length;i++)if(P[i].o)f(P[i]);for(let i=0;i<A.length;i++)f(A[i]);for(let i=0;i<G.length;i++)f(G[i]);for(let i=0;i<Q.length;i++)if(Q[i].o)f(Q[i]);if(B&&B.o)f(B)}
 // Alter fliegender Geschosse laeuft im Bild mit (Landekreise rechnen Ort + vx * (r - age)), aber nie ueber die Landung r hinaus
 function altern(an){for(let i=0;i<G.length;i++){const t=G[i],q=t.o;if(!t.fl)continue;if(!an){q.age=t.sa;continue}t.sa=q.age;let a=q.age+Math.max(-1,Math.min(3,Math.round(s)));if(q.age<q.r&&a>=q.r)a=Math.max(q.age,Math.ceil(q.r)-1);q.age=Math.max(0,a)}}
 const an=()=>!aus&&NET.role==='guest'&&!!Wv&&Wv.arena;
 function bild(f){if(drin||!an())return f();if(neu)lesen();if(Wv!==V0)return f();drin=true;alle(rein);altern(true);try{return f()}finally{altern(false);alle(raus);drin=false}}
 // Die Huellen kommen erst hier: main.js und die Dateien danach haengen sich spaeter ein, das Bild muss ganz aussen liegen
 function ein0(){ein=true;const d0=drawArena,c0=arCam;drawArena=function(){return bild(d0)};arCam=function(){if(an())schritt();return bild(c0)}}
 // Nur zaehlen: gelesen wird erst im naechsten Schritt, dann haben alle Huellen um applyArenaSnap ihre Felder (id, kas ...) gesetzt
 {const a0=applyArenaSnap;applyArenaSnap=function(d){a0(d);if(NET.role==='guest'){neu++;if(!ein)ein0()}}}
 return{bild,stand:()=>({em,s,sw,dA,dE}),setz:v=>{aus=!v}}})();
