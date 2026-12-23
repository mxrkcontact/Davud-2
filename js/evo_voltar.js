// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL: VOLTAR, Regeln der sechs Formen. Verzeichnis: evo.js, Baukasten EK: survival_evo.js, Bild: evo3d_voltar.js
// =====================================================================================
// 1A STURMKUGELN  1B EXPLOSIVLADUNG  |  2A GEWITTERFRONT  2B BLITZFAUST  |  3A DONNERGOTT  3B STURMHERZ
// Jede Stufe legt auf alle drei Skills etwas Sichtbares drauf, fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). d = Prozent wie in AH.W. Zahlen gerechnet, nicht gemessen.
// =====================================================================================
EVOS.neu(8,(()=>{
 const CY='#2fc8ff',OR='#ff7a1e',VI='#9a5cff',GE='#ffb81e',GO='#4fb4ff',MA='#ff3ac0',YS=1.25,cos=Math.cos,sin=Math.sin,PI2=Math.PI*2;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],einmal=(q,k)=>{if(!q||q[k])return false;q[k]=1;return true};
 const zieh=(q,m,R,k)=>{if(m.boss||m.kvx===undefined)return;const dx=q.x-m.x,dy=q.y-m.y,L=Math.hypot(dx,dy*YS)||1;if(L<R&&L>10){m.kvx=dx/L*k;m.kvy=dy/L*k}};
 return{zieh,
 st:[[{n:'STURMKUGELN',d:'Sechs Kugeln kreisen am Kupferrad',c:CY,sk:{a:'Der Blitz springt auf zwei weitere ueber',s:'Zwei kleine Kugeln jagen hinterher',u:'Sturmkugeln fallen rund um die Wolke'}},
   {n:'EXPLOSIVLADUNG',d:'Faesser voll Pulver, Bomben als Faeuste',c:OR,sk:{a:'Der Blitz explodiert beim Treffer',s:'Jeder Sprung sprengt alles ringsum',u:'Jeder Einschlag ist eine Explosion'}}],
  [{n:'GEWITTERFRONT',d:'Der Trommler, der das Gewitter ruft',c:VI,sk:{a:'Zwei Blitze fliegen seitlich mit',s:'Die Kugel laesst kleine Gewitter zurueck',u:'Die Wolke folgt den Monstern und bremst'}},
   {n:'BLITZFAUST',d:'Rammhaemmer, die Tuerme umwerfen',c:GE,sk:{a:'Eine Riesenfaust schiebt alles weg',s:'Die Kugel ist riesig und saugt alles an',u:'Beginnt mit einer Faust vom Himmel'},fx:{hp:1.45}}],
  [{n:'DONNERGOTT',d:'Er schwebt, der Himmel gehorcht ihm',c:GO,sk:{a:'Ein Donnerspeer durchbohrt die ganze Reihe',s:'Drei Kugelblitze auf einmal',u:'Riesiger Sturm, fuenf Donnerhaemmer'}},
   {n:'STURMHERZ',d:'In seiner Brust schlaegt der Sturm',c:MA,sk:{a:'Fuenf Lichtboegen schlagen aus dem Herz',s:'Das Herz bleibt stehen und feuert weiter',u:'Alles wird angesaugt, dann die Supernova'},fx:{hp:1.9,dmg:1.62}}]],

 a(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w;
  if(w3===0){const q=EK.frisch(()=>alt(Object.assign({},F,{r:F.r*1.3,v:F.v*1.15,b:F.b*1.5})),'a_blitz')[0];if(q)q.durch=1}else alt(e.s>=2?Object.assign({},F,{r:F.r*1.1,b:F.b*1.15}):F);
  if(w2===0)for(const s of[-1,1])EK.kugel(p,a+s*.2,150,6.4,9,17,VI,{ur:'l',such:1});
  if(w2===1)EK.flug(p,'evfaust',a,118,6.2,21,26,GE,{ur:'l',kb:9,st:12,durch:1});
  if(w3===1){const L=EK.nah(p,p.x,p.y,185,5),[x,y]=vorn(p,12);for(const m of L)EK.kette(p,m,0,30,MA,60,{ur:'l'});if(L.length<3)for(const s of[-.4,0,.4])EK.kugel(p,a+s,150,7,10,20,MA,{ur:'l'});AA.stelle(p,'evherz',x,y,26,{d:0,n:10,col:0})}},

 s(p,F,alt,e){const a=p.aim,[w1,w2,w3]=e.w,Q=EK.frisch(()=>{alt();if(w3===0){for(const s of[-.42,.42]){p.aim=a+s;alt()}p.aim=a}},'a_kugel');
  if(w1===0)for(const s of[-.5,.5])EK.kugel(p,a+s,170,4.6,9,20,CY,{such:1,kb:1});
  for(const q of Q){if(w2===1){q.r*=1.55;q.evz=74}
   if(w2===0)for(let i=1;i<=2;i++)EK.spaeter(p,i*13,()=>{if(q.dead&&i>1)return;EK.leg(p,'evwolke',q.x,q.y,44,15,VI,{ur:'s1'}).n=120})}
  if(w3===1){const q=Q[0];EK.spaeter(p,20,()=>{const[x,y]=q&&!q.dead?[q.x,q.y]:vorn(p,80);EK.leg(p,'evherz',x,y,112,24,MA,{ur:'s1'}).n=170})}},

 u(p,alt,e){const[w1,w2,w3]=e.w,q=EK.frisch(alt,'u_wolke')[0],x=q?q.x:p.x,y=q?q.y:p.y;
  if(q&&w3===0)q.r*=1.5;if(q&&w3===1)q.r*=1.2;
  if(w1===0)for(let i=0;i<7;i++)EK.spaeter(p,20+i*17,()=>{const R=(q&&q.r||88)*.72,b=i*2.399,m=EK.nah(p,q?q.x:x,q?q.y:y,R*1.2,3)[i%3];EK.komet(p,m?m.x:(q?q.x:x)+cos(b)*R,m?m.y:(q?q.y:y)+sin(b)*R/YS,26,30,CY,{ur:'u'})});
  if(w2===0&&q)p.evWo=q;
  if(w2===1)EK.spaeter(p,4,()=>EK.leg(p,'evfall',x,y,78,74,GE,{ur:'u',kb:7,st:46}));
  if(w3===0)for(let i=0;i<5;i++)EK.spaeter(p,26+i*22,()=>{const cx=q?q.x:x,cy=q?q.y:y,m=EK.nah(p,cx,cy,(q?q.r:120)*1.1,5)[i],b=i*1.257;EK.leg(p,'evdonner',m?m.x:cx+cos(b)*70,m?m.y:cy+sin(b)*56,58,78,GO,{ur:'u',kb:6,st:26})});
  if(w3===1)EK.spaeter(p,34,()=>EK.leg(p,'evnova',q?q.x:x,q?q.y:y,150,190,MA,{ur:'u',kb:11,st:40}))},

 // q = Geschoss, das getroffen hat. Eigene Zugaben (EK) rufen treffer nicht noch einmal
 treffer(p,m,d,o,e,q){if(!q)return;const[w1,w2,w3]=e.w;
  if(q.t==='a_blitz'){if(w1===0&&einmal(q,'ev1'))EK.kette(p,m,e.s>=2?3:2,15,CY,95,{ur:'l',erstohne:1});if(w1===1&&einmal(q,'ev1'))EK.welle(p,m.x,m.y,38,17,OR,{ur:'l',kb:4});if(w3===0&&(q.evn=(q.evn|0)+1)<=4)EK.blitz(p,m.x,m.y,30,30,GO,{ur:'l'})}
  if(q.t==='a_kugel'&&w1===1&&(q.evn=(q.evn|0)+1)<=4)EK.welle(p,m.x,m.y,54,22,OR,{kb:5});
  if(q.t==='u_blitz'&&w1===1&&einmal(q,'ev1'))EK.welle(p,q.x,q.y,46,18,OR,{ur:'u',kb:4})},

 // Stufe 2A: die Wolke zieht zu den Monstern und bremst sie
 schritt(p,e){const q=p.evWo;if(!q)return;if(q.dead||q.age>172){p.evWo=null;return}const m=EK.nah(p,q.x,q.y,260,1)[0];if(m){const dx=m.x-q.x,dy=m.y-q.y,L=Math.hypot(dx,dy*YS);if(L>8){q.x+=dx/L*.62;q.y+=dy/L*.62}}if(q.age%12===0)EK.um(q,q.r,n=>EK.brems(n,24))}
 }})());

// ---------------------------------------------------------- EIGENE GESCHOSSE
{const{UPD}=AA,PI2=Math.PI*2,hit=(q,o,R)=>AA.alle(q,R,m=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo))),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},zieh=EVOS.held(8).zieh;
 UPD.a_evfaust=(q,o,k)=>UPD.a_esichel(q,o,k);
 // Die grosse Kugel saugt an
 {const u0=UPD.a_kugel;UPD.a_kugel=(q,o,k)=>{if(q.evz)for(const m of Wv.M)if(EK.lebt(m))zieh(q,m,q.evz,1.5);return u0(q,o,k)}}
 // Kleines Gewitter: alle 24 Bilder ein Blitz
 UPD.a_evwolke=(q,o,k)=>{if(k%24===12){const m=EK.nah(o,q.x,q.y,q.r+14,1)[0];if(m)EK.blitz(o,m.x,m.y,22,q.d,'#9a5cff',q.eo)}if(k>q.n)q.dead=true};
 UPD.a_evfall=(q,o,k)=>{if(k===22){hit(q,o,q.r);laut(q,'heavy',8);AA.eis(q.x,q.y,q.r*.5)}if(k>50)q.dead=true};
 UPD.a_evdonner=(q,o,k)=>{if(k===22){hit(q,o,q.r);laut(q,'zap',6);laut(q,'heavy')}if(k>50)q.dead=true};
 // Das Herz steht und schiesst alle 18 Bilder auf die drei naechsten
 UPD.a_evherz=(q,o,k)=>{if(q.d&&k%18===9){const L=EK.nah(o,q.x,q.y,q.r,3);for(const m of L){const b=EK.leg(o,'ekette',q.x,q.y,8,q.d,'#ff3ac0',q.eo);b.vx=m.x-q.x;b.vy=m.y-q.y;EK.tr(o,m,q.d,q.eo)}if(L.length)laut(q,'zap')}if(k>q.n){q.dead=true;if(q.d)EK.welle(o,q.x,q.y,74,34,'#ff3ac0',{kb:6})}};
 UPD.a_evnova=(q,o,k)=>{if(k<34){if(k%3===0)for(const m of Wv.M)if(EK.lebt(m))zieh(q,m,q.r*1.25,3.4);if(k===1)laut(q,'magic')}if(k===34){hit(q,o,q.r);laut(q,'ult',12);laut(q,'heavy')}if(k>62)q.dead=true}}
