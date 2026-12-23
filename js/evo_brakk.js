// Fallen Thrones - ENTWICKLUNGEN BRAKK (1): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(1,...)
// =====================================================================================
// 1A NACHBEBEN  1B WEITES BEBEN  |  2A ERDSPALTE  2B TITAN  |  3A VULKANKOENIG  3B BERGRIESE. Bild: evo3d_brakk.js, Baukasten EK: survival_evo.js
// Fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). Schaden der Zugaben in Prozent wie in AH.W: rund +20% nach Stufe 1, +40% nach Stufe 2, +70% nach Stufe 3 auf ein Ziel.
// =====================================================================================
(()=>{
 const KU='#e08a3c',TK='#3fd0b0',LA='#ff6a1c',GO='#ffd870',VU='#ff7a20',EI='#8fe8ff',ST='#b8a48c',YS=1.25,TAU=Math.PI*2,S2=[-1,1],cos=Math.cos,sin=Math.sin;
 const vorn=(p,r,w=0,x=p.x,y=p.y)=>[x+cos(p.aim+w)*r,y+sin(p.aim+w)*r/YS];
 // Laufender Riss. L = gemeinsame Trefferliste, damit mehrere Risse ein Monster nur einmal treffen
 const risse=(p,W,w,v,b,d,o,x,y)=>{const L=[];return W.map(a=>{const q=EK.flug(p,'ebrriss',a,w,v,b,d,LA,Object.assign({durch:1,kb:2},o));if(x!==undefined){q.x=x;q.y=y}q.hs=L;return q})};
 // Was erst beim Aufsetzen des Sprungs geschieht
 const lande=(p,f)=>{const L=p.lu;if(!L)return f(p);const f0=L.f;L.f=q=>{if(f0)f0(q);f(q)}};

 EVOS.neu(1,{
 st:[[{n:'NACHBEBEN',d:'Jeder Schlag bebt ein zweites Mal nach',c:KU,sk:{a:'Kurz darauf bebt dieselbe Stelle noch einmal',s:'Links und rechts brechen Seitenrisse auf',u:'Nach der Landung laeuft ein Zackenring aus'}},
   {n:'WEITES BEBEN',d:'Sein Trommelhammer hallt weit rundherum',c:TK,sk:{a:'Eine Schallwelle rollt rund um dich',s:'Am Ende des Risses platzt eine grosse Welle',u:'Drei Schallwellen, jede reicht weiter'},fx:{hp:1.25,dmg:1.06}}],
  [{n:'ERDSPALTE',d:'Lava im Hammer reisst den Boden auf',c:LA,sk:{a:'Jeder Schlag reisst drei Risse nach vorn',s:'Drei Risse im Faecher brennen lange nach',u:'Aus dem Krater schiesst ein Kreuz aus Rissen'}},
   {n:'TITAN',d:'In Marmor und Gold, schwer wie ein Tempel',c:GO,sk:{a:'Schleudert Monster und wirft Marmorsplitter',s:'Eine Reihe Saeulen bricht aus dem Boden',u:'Du springst zweimal, das zweite Mal groesser'},fx:{hp:1.5,dmg:1.25,armor:.08}}],
  [{n:'VULKANKOENIG',d:'Auf seiner Schulter bricht ein Vulkan aus',c:VU,sk:{a:'Spuckt drei Lavakugeln, sie suchen ihr Ziel',s:'Ein Lavastrom brennt, Kometen fallen darauf',u:'Vulkanausbruch: Lavasaeule und acht Kometen'}},
   {n:'BERGRIESE',d:'Er traegt die Berge auf den Schultern',c:EI,sk:{a:'Faust und Hammer, jeder Schlag eine Lawine',s:'Eine Bergkette waechst hoch und betaeubt',u:'Bergsturz: drei Riesenwellen, dann Felsen'},fx:{hp:1.95,dmg:1.6,armor:.12}}]],

 a(p,F,alt,e){const[w1,w2,w3]=e.w,a=p.aim,[x,y]=vorn(p,36);
  alt(e.s>=2?Object.assign({},F,{r:F.r*(e.s===3?1.26:1.12)}):F);
  if(w1===0)EK.spaeter(p,14,()=>EK.leg(p,'ebrnach',x,y,42,20,KU,{ur:'l',kb:2}));
  if(w1===1)EK.leg(p,'ebrschall',p.x,p.y,72,20,TK,{ur:'l',kb:3});
  if(w2===0)risse(p,w3===0?[a-.3,a+.3]:[a-.36,a,a+.36],118,5.4,13,20,{ur:'l'},x,y);
  if(w2===1){EK.welle(p,x,y,46,8,GO,{ur:'l',kb:8});for(let i=0;i<3;i++)EK.flug(p,'ebrsplit',a+(i-1)*.3,120,6,10,12,GO,{ur:'l',kb:3})}
  if(w3===0){const L=EK.nah(p,p.x,p.y,190,3);for(let i=0;i<3;i++){const m=L[i%Math.max(1,L.length)],b=m?Math.atan2((m.y-p.y)*YS,m.x-p.x)+(i-1)*1.1:a+(i-1)*.7;EK.flug(p,'ebrlava',b,200,4.8,10,6,VU,{ur:'l',such:1,knall:{r:28,d:4,o:{ur:'l',kb:2}}})}}
  if(w3===1){const q=EK.flug(p,'ebrlawine',a,165,5.6,30,30,EI,{ur:'l',durch:1,kb:6});q.x=x;q.y=y}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,a=p.aim,x0=p.x,y0=p.y,R=EK.frisch(()=>alt(e.s>=2?Object.assign({},F,{b:F.b*(e.s===3?1.25:1.12)}):F),'a_riss')[0];
  // Sein Spezial selbst legt bis zu 7 Dinge, die Zusaetze zusammen etwa 5: lieber zwei grosse als viele kleine
  if(w1===0)for(const i of[-1,1])EK.spaeter(p,6+i*2,()=>EK.leg(p,'ebrnach',x0+cos(a)*76-sin(a)*i*32,y0+(sin(a)*76+cos(a)*i*32)/YS,30,26,KU,{kb:3}));
  if(w1===1)EK.spaeter(p,44,()=>{EK.leg(p,'ebrschall',R?R.x:x0+cos(a)*140,R?R.y:y0+sin(a)*112,82,26,TK,{kb:5,st:14})});
  if(w2===0){risse(p,[a-.42,a+.42],150,7,17,14,{kb:2});if(w3!==0)for(const w of w3===1?[0]:[-.36,.36])EK.spaeter(p,w3===1?34:18,()=>EK.leg(p,'ebrsee',x0+cos(a+w)*94,y0+sin(a+w)*94/YS,w3===1?34:42,5,LA,{n:110}))}
  if(w2===1){const n=w3===undefined||w3<0?3:2;EK.reihe(p,a,n,n===3?50:68,(x,y)=>EK.leg(p,'ebrsaul',x,y,n===3?31:35,n===3?28:34,GO,{kb:5,st:10}),6)};
  if(w3===0){EK.reihe(p,a,2,72,(x,y,i)=>EK.leg(p,'ebrsee',x,y,44+i*8,4,VU,{n:150}),12);for(let i=0;i<3;i++)EK.spaeter(p,36+i*8,()=>{const r=54*(i+1),w=i%2?10:-10;EK.leg(p,'ebrkomet',x0+cos(a)*r+sin(a)*w,y0+(sin(a)*r-cos(a)*w)/YS,34,24,VU,{kb:3})})}
  if(w3===1){const L=[];for(const i of[0,-1,1])EK.spaeter(p,3+Math.abs(i)*5,()=>{const[x,y]=vorn({aim:a},60,0,x0,y0),q=EK.leg(p,'ebrberg',x+cos(a+1.57)*i*54,y+sin(a+1.57)*i*54/YS,42-Math.abs(i)*5,36,EI,{kb:6,st:52});q.hs=L})}},

 u(p,alt,e){const[w1,w2,w3]=e.w;alt();
  lande(p,p=>{const x=p.x,y=p.y,a=p.aim;
   if(w1===0)EK.leg(p,'ebrwoge',x,y,118,24,KU,{ur:'u',kb:4});
   if(w1===1)for(let i=0;i<3;i++)EK.spaeter(p,i*11,()=>EK.leg(p,'ebrschall',x,y,88+i*36,10,TK,{ur:'u',kb:4,st:8}));
   if(w2===0)EK.spaeter(p,6,()=>{risse(p,[0,1,2,3].map(i=>a+i*TAU/4),175,5.6,20,34,{ur:'u',kb:3},x,y);ev({k:'shake',v:5})});
   if(w2===1)EK.spaeter(p,5,()=>{if(p.down||p.lu)return;AA.sprung(p,x,y,30,74,q=>{EK.leg(q,'ebrwoge',q.x,q.y,132,38,GO,{ur:'u',kb:8,st:20});EK.welle(q,q.x,q.y,70,8,GO,{ur:'u'});ev({k:'shake',v:10})})});
   if(w3===0){const n=w2===1?44:10;EK.spaeter(p,n,()=>{EK.leg(p,'ebrsaeule',x,y,58,44,VU,{ur:'u',kb:5,st:16});ev({k:'shake',v:10})});EK.spaeter(p,n+12,()=>EK.kranz(p,x,y,8,92,(X,Y)=>EK.leg(p,'ebrkomet',X,Y,36,34,VU,{ur:'u',kb:3}),3,a))}
   if(w3===1){const n=w2===1?44:8;for(let i=0;i<3;i++)EK.spaeter(p,n+i*16,()=>{EK.leg(p,'ebrwoge',x,y,112+i*42,17,EI,{ur:'u',kb:6,st:20});ev({k:'shake',v:8})});
    EK.spaeter(p,n+52,()=>{const L=EK.nah(p,x,y,190,8);for(let i=0;i<8;i++){const m=L[i],b=i*2.4,r=40+i*13;EK.spaeter(p,i*5,()=>EK.leg(p,'ebrfels',m?m.x:x+cos(b)*r,m?m.y:y+sin(b)*r/YS,36,28,EI,{ur:'u',kb:4,st:10}))}})}})}});

 // ---------------------------------------------------------- EIGENE GESCHOSSE
 const{UPD,BILD}=AA,um=EK.um,laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})},hau=(q,o,m)=>EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo)),neu=(q,o,R)=>um(q,R,m=>{if(q.hs.includes(m))return;q.hs.push(m);hau(q,o,m)});
 // Laeuft am Boden, trifft jeden einmal, bleibt am Ende noch 14 Bilder als Spur stehen
 const lauf=(l,v)=>(q,o,k)=>{if(q.ru){if(k-q.ru>14)q.dead=true;return}const f=13/(Math.hypot(q.vx,q.vy*YS)||1);if(k>q.n||Wv.v3&&!H3.los(q.x,q.y,K3D.hAt(q.x,q.y),q.x+q.vx*f,q.y+q.vy*f)){q.ru=k;q.vx=q.vy=0;return}q.x+=q.vx;q.y+=q.vy;um(q,q.r,m=>{if(q.hs.includes(m))return;q.hs.push(m);EK.tr(o,m,q.d,Object.assign({sx:q.x-q.vx*4,sy:q.y-q.vy*4},q.o1))});if(k%l===1)laut(q,'heavy',v)};
 UPD.a_ebrriss=lauf(12,1);UPD.a_ebrlawine=lauf(8,2);
 UPD.a_ebrsplit=(q,o,k)=>UPD.a_ekugel(q,o,k);UPD.a_ebrkomet=(q,o,k)=>UPD.a_ekomet(q,o,k);
 // Steigt erst aus dem Krater auf, dann sucht sie
 UPD.a_ebrlava=(q,o,k)=>{if(k<13){q.x+=q.vx*.55;q.y+=q.vy*.55;return}UPD.a_ekugel(q,o,k)};
 UPD.a_ebrsee=(q,o,k)=>{q.n=q.eo.n;UPD.a_efeld(q,o,k)};
 UPD.a_ebrnach=(q,o,k)=>{if(k===2){um(q,q.r,m=>hau(q,o,m));laut(q,'heavy',3)}if(k>25)q.dead=true};
 UPD.a_ebrschall=(q,o,k)=>{neu(q,o,q.r*Math.min(1,k/14));if(k===1)laut(q,'magic',2);if(k>26)q.dead=true};
 UPD.a_ebrwoge=(q,o,k)=>{neu(q,o,q.r*Math.min(1,k/20));if(k===1)laut(q,'heavy',4);if(k>40)q.dead=true};
 UPD.a_ebrsaul=(q,o,k)=>{if(k===5){um(q,q.r,m=>hau(q,o,m));laut(q,'heavy',2)}if(k>48)q.dead=true};
 UPD.a_ebrberg=(q,o,k)=>{if(k===6){neu(q,o,q.r);laut(q,'heavy',3)}if(k>60)q.dead=true};
 UPD.a_ebrsaeule=(q,o,k)=>{if(k===3||k===20||k===37){const d=q.d;q.d=k===3?d:d*.25;um(q,q.r,m=>hau(q,o,m));q.d=d;laut(q,'heavy',k===3?8:3)}if(k>66)q.dead=true};
 UPD.a_ebrfels=(q,o,k)=>{if(k===20){um(q,q.r,m=>hau(q,o,m));laut(q,'heavy',4)}if(k>54)q.dead=true};
 for(const t of['nach','schall','woge','saul','berg','saeule','fels','see','komet','lawine','riss'])BILD['a_ebr'+t]=BILD.a_ewelle;for(const t of['split','lava'])BILD['a_ebr'+t]=BILD.a_ekugel;
})();
