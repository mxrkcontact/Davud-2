// Fallen Thrones - ENTWICKLUNGEN VORGATH (2): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(2,...)
// =====================================================================================
// 1A WIRBELSTURM  1B BLUTKLINGE  |  2A TORNADO  2B BERSERKER  |  3A KRIEGSGOTT  3B GEWITTERFUERST
// Angriff trifft rundum, Spezial ist ein Sprung (p.lu) mit Wirbel danach (p.wi), Ultimate ein Blutrausch (p.br, 300 Bilder). 1A verlaengert den Wirbel und 1B heilt im Wirbel schon in arena_attacken.js (AH.evo).
// Eigene Geschosse: evtornado, evkralle, evklaue, evfeuer, evheul, evaxt, evdonner und die vier Begleiter des Rauschs evring, evsturm, evkrieg, evgewitter (haengen am Helden, solange p.br laeuft)
// =====================================================================================
(()=>{
 const TK='#43e0cf',RO='#ff3048',WI='#b4f2ff',BE='#ff6a3c',KR='#ff8a1e',GE='#a894ff',YS=1.25,PI=Math.PI,TAU=PI*2,{cos,sin}=Math,S2=[-1,1];
 const BEGL=/^a_ev(ring|sturm|krieg|gewitter)$/;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],trifft=(q,o,m,x)=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo,x)),laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 const blut=p=>({nach:m=>EK.heil(p,m,p.maxhp*.008)});
 const tornado=(p,a,v,r,n,d,o)=>{const q=EK.leg(p,'evtornado',p.x+cos(a)*16,p.y+sin(a)*16/YS,r,d,WI,Object.assign({st:0,kb:0},o));q.vx=cos(a)*v;q.vy=sin(a)*v/YS;q.n=n;return q};
 const kralle=(p,s,d,ur)=>{const[x,y]=vorn(p,30,s*.42),q=EK.leg(p,'evkralle',x,y,s<0?30:31,d,BE,{ur,kb:2,st:3});q.vx=cos(p.aim)*1.2;q.vy=sin(p.aim)*1.2/YS;return q};
 // Was die Landung des Sprungs ausloest
 function lande(p,[w1,w2,w3]){const x=p.x,y=p.y,a=p.aim;
  const drei=w3>=0;
  if(w1===0)for(const t of drei?[0]:[0,46])EK.spaeter(p,t,()=>{const n=drei?3:4;for(let i=0;i<n;i++)EK.sichel(p,a+i*TAU/n+(t?.785:0),125,4.4,13,12,TK)});
  if(w1===1)EK.feld(p,x,y,50,140,5,RO,blut(p));
  if(w2===0)for(let i=0;i<(drei?1:3);i++)tornado(p,a+i*TAU/3,1.7,24,74,9);
  if(w2===1){EK.leg(p,'evheul',x,y,100,30,BE,{kb:1,st:4,nach:m=>EK.starr(m,56)});ev({k:'sfx',s:'roar',x:r1(x),y:r1(y)})}
  if(w3===0)EK.kranz(p,x,y,8,62,(X,Y)=>EK.leg(p,'evaxt',X,Y,27,34,KR,{kb:4,st:8}),2,a);
  if(w3===1){EK.leg(p,'evdonner',x,y,58,52,GE,{kb:5,st:14});EK.spaeter(p,8,()=>EK.kranz(p,x,y,7,74,(X,Y)=>EK.blitz(p,X,Y,27,20,GE,{st:8}),2,a))}}

 EVOS.neu(2,{
 st:[[{n:'WIRBELSTURM',d:'Zwei Aexte und Windbaender, schnell und wild',c:TK,sk:{a:'Jede Drehung wirft zwei Windsicheln',s:'Der Wirbel dauert laenger und wirft Sicheln',u:'Im Blutrausch kreist ein Windring um dich'}},
   {n:'BLUTKLINGE',d:'Eine riesige Hackaxt, jeder Treffer heilt',c:RO,sk:{a:'Treffer heilen, der dritte wirft Blut',s:'Die Landung laesst ein Blutfeld zurueck',u:'Eine Blutwelle bricht los und heilt dich'},fx:{hp:1.22,dmg:1.08}}],
  [{n:'TORNADO',d:'Windringe um Arme und Beine, Aexte im Ruecken',c:WI,sk:{a:'Ein Tornado zieht los und trifft mehrmals',s:'Die Landung laesst drei Tornados los',u:'Ein grosser Tornado tobt um dich herum'}},
   {n:'BERSERKER',d:'Glut in den Adern, die Ketten gesprengt',c:BE,sk:{a:'Zwei Krallenhiebe, erst links, dann rechts',s:'Sein Heulen laesst Monster erstarren',u:'Er schlaegt schneller und wirft Krallen'},fx:{hp:1.42,dmg:1.3,spd:1.06}}],
  [{n:'KRIEGSGOTT',d:'Sechs Arme, sechs Waffen, ein Gott',c:KR,sk:{a:'Vier Arme werfen vier Feuersicheln',s:'Acht Riesenaexte schlagen rundum ein',u:'KRIEG: Aexte kreisen, am Ende die Feuerwelle'}},
   {n:'GEWITTERFUERST',d:'Ein Blitzgeweih waechst aus seinen Hoernern',c:GE,sk:{a:'Ein Kettenblitz springt auf drei Monster',s:'Du schlaegst wie ein Blitz ein, auch rundum',u:'Ein Gewitter folgt dir und trifft alles nah'}}]],

 // Im Blutrausch faellt der Takt ohnehin um ein Drittel kuerzer aus und der Begleiter schlaegt mit: rs = Stufe 3 im Rausch, dann kommen die Zugaben seltener und schwaecher
 a(p,F,alt,e){const n=p.evA=(p.evA|0)+1,a=p.aim,[w1,w2,w3]=e.w,br=p.br>0,rs=br&&e.s===3;
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.26:1.12)}):F);
  if(w1===0&&(e.s<3||n%(rs?4:2)===0))for(const s of e.s===3&&w2===1?[0]:S2)EK.sichel(p,a+s*.32,130,5,12,rs?8:12,TK,{ur:'l',kb:br?0:1.4});
  if(w1===1&&n%(rs?6:3)===0)EK.sichel(p,a,130,4.8,26,rs?30:44,RO,Object.assign({ur:'l',kb:4},blut(p)));
  if(w2===0&&(e.s<3?!br||n%2:n%(rs?4:2)===1))tornado(p,a,2.3,22,54,9,{ur:'l'});
  if(w2===1){if(!br){kralle(p,-1,13,'l');EK.spaeter(p,6,()=>kralle(p,1,13,'l'))}else{kralle(p,n%2?-1:1,rs?8:13,'l');if(n%2===0)EK.flug(p,'evklaue',a,rs?120:150,5.6,21,rs?8:14,BE,{ur:'u',durch:1})}}
  if(w3===0)for(let i=0;i<(rs?2:4);i++)EK.spaeter(p,i*2,()=>EK.flug(p,'evfeuer',a+(rs?i*PI+n*PI/4:i*TAU/4),rs?110:145,5.2,14,rs?11:28,KR,{ur:rs?'u':'l',durch:1}));
  if(w3===1&&(!rs||n%2)){const m=EK.nah(p,p.x,p.y,rs?120:160,1)[0];if(m){EK.kette(p,m,2,rs?12:30,GE,rs?90:125,{ur:'l'});if(!rs&&w2!==1)EK.blitz(p,m.x,m.y,25,7,GE,{ur:'l'})}else if(!rs){const[x,y]=vorn(p,62);EK.blitz(p,x,y,27,30,GE,{ur:'l'})}}},

 s(p,F,alt,e){alt(e.s>=2?Object.assign({},F,{k:F.k*(e.s===3?1.25:1.12)}):F);const L=p.lu;if(!L)return;const f0=L.f;L.f=q=>{if(f0)f0(q);lande(q,e.w)}},

 u(p,alt,e){const[w1,w2,w3]=e.w,x=p.x,y=p.y;for(const q of Wv.proj)if(q.o===p.slot&&BEGL.test(q.t))q.dead=true;alt();
  const mit=(t,r,d,c)=>EK.leg(p,t,x,y,r,d,c,{ur:'u',kb:0,st:0});
  const st3=e.s===3;
  if(w1===0)mit('evring',66,st3?3:6,TK);
  if(w1===1)EK.welle(p,x,y,125,st3?28:48,RO,Object.assign({ur:'u',kb:5},blut(p)));
  if(w2===0)mit('evsturm',60,st3?3:5,WI);
  if(w3===0)mit('evkrieg',104,5,KR);
  if(w3===1)mit('evgewitter',130,11,GE)},

 treffer(p,m,d,o,e){if(e.w[0]===1&&o.ur==='l')EK.heil(p,m,p.maxhp*.005)},
 // Stufe 2B im Blutrausch: der Takt laeuft ein Viertel schneller und der Nachschwung wird etwas kuerzer
 schritt(p,e){if(e.w[1]!==1||!(p.br>0))return;if(p.tkw>0)p.tkw-=.25;const m=p.mv;if(p.act==='light'&&m&&p.at>=m.s+m.a+7)m.r=Math.min(m.r,p.at-m.s-m.a)}});

 // ---------------------------------------------------------- EIGENE GESCHOSSE
 const{UPD,BILD}=AA,um=EK.um;
 // Zieht leichte Monster zur Mitte
 const sog=(q,m,f)=>{if(m.boss||m.el)return;m.kvx=(q.x-m.x)*f+q.vx*.7;m.kvy=(q.y-m.y)*f+q.vy*.7};
 UPD.a_evtornado=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k%11===5)um(q,q.r,m=>{if(trifft(q,o,m))sog(q,m,.05)});if(k%22===3)laut(q,'swing');if(k>q.n)q.dead=true};
 UPD.a_evkralle=(q,o,k)=>{q.x+=q.vx;q.y+=q.vy;if(k===3){um(q,q.r,m=>trifft(q,o,m));laut(q,'swing')}if(k>15)q.dead=true};
 UPD.a_evklaue=UPD.a_evfeuer=(q,o,k)=>UPD.a_esichel(q,o,k);
 UPD.a_evheul=(q,o,k)=>{const R=q.r*Math.min(1,k/14);um(q,R,m=>{if(q.hs.includes(m))return;q.hs.push(m);const n=trifft(q,o,m);if(n&&q.nach)q.nach(m,n)});if(k===1)laut(q,'heavy',4);if(k>34)q.dead=true};
 UPD.a_evaxt=(q,o,k)=>{if(k===20){um(q,q.r,m=>trifft(q,o,m));laut(q,'heavy',3)}if(k>54)q.dead=true};
 UPD.a_evdonner=(q,o,k)=>{if(k===3){um(q,q.r,m=>trifft(q,o,m));laut(q,'zap',9);laut(q,'heavy')}if(k>30)q.dead=true};
 // Begleiter im Rausch: folgen dem Helden. ende = letzter Schlag, wenn der Rausch auslaeuft
 const mit=(takt,schlag,ende)=>(q,o,k)=>{if(o.down||o.gone||!(o.br>0)){q.dead=true;return}q.x=o.x;q.y=o.y;if(k%takt===takt-1)schlag(q,o,k);if(o.br===1){q.dead=true;if(ende)ende(q,o)}};
 UPD.a_evring=mit(20,(q,o)=>um(q,q.r,m=>trifft(q,o,m)));
 UPD.a_evsturm=mit(20,(q,o)=>um(q,q.r,m=>{if(trifft(q,o,m))sog(q,m,.03)}));
 UPD.a_evkrieg=mit(24,(q,o)=>um(q,q.r,m=>trifft(q,o,m)),(q,o)=>{EK.welle(o,q.x,q.y,150,60,KR,{ur:'u',kb:8,st:20});ev({k:'shake',v:10});ev({k:'sfx',s:'roar',x:r1(q.x),y:r1(q.y)})});
 UPD.a_evgewitter=mit(20,(q,o,k)=>{for(const m of EK.nah(o,q.x,q.y,q.r,2))EK.blitz(o,m.x,m.y,24,q.d,GE,{ur:'u',st:6})},(q,o)=>EK.leg(o,'evdonner',q.x,q.y,115,75,GE,{ur:'u',kb:7,st:30}));
 for(const t of['evtornado','evkralle','evheul','evaxt','evdonner','evring','evsturm','evkrieg','evgewitter'])BILD['a_'+t]=BILD.a_ewelle;for(const t of['evklaue','evfeuer'])BILD['a_'+t]=BILD.a_esichel;
})();
