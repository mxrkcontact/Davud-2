// Fallen Thrones - ENTWICKLUNGEN KAEL (3): Formen, Texte und die drei staerkeren Skills. Spielregel, rechnet der Host. Anmelden: EVOS.neu(3,...)
// =====================================================================================
// 1A DOPPELSCHATTEN  1B GIFTKLINGE  |  2A SCHATTENKETTE  2B TODESMARKE  |  3A SCHATTENFUERST  3B SEELENJAEGER
// Angriff: ein Schlag trifft zweimal (p.stich), Zugaben zaehlen je Schlag und Monster einmal (p.evK.l). Spezial: Zugaben haengen an der Landung (p.lu.f), mit 1A zweimal.
// Ultimate: springt von Monster zu Monster, jeder Treffer kommt ueber treffer mit ur 'u' an. Bild der eigenen Geschosse a_ekael...: evo3d_kael.js
// =====================================================================================
(()=>{
 const VI='#a44bff',GR='#7ee03c',KE='#5ab4ff',RO='#ff2a44',NA='#8a3cff',TU='#2cf0cc',YS=1.25,TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,{UPD,BILD}=AA;
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],K=p=>p.evK||(p.evK={n:0,l:[],u:0,vor:null,ut:0}),win=(ax,ay,bx,by)=>Math.atan2((by-ay)*YS,bx-ax);
 const landen=(p,f)=>{const l=p.lu;if(!l)return;const f0=l.f;l.f=q=>{f0&&f0(q);if(!q.down)f(q)}};
 // Linie von (x,y) in Richtung a, Laenge l, trifft nach 5 Bildern alles in der Breite r
 const linie=(p,x,y,a,l,r,d,c,o)=>{const q=EK.leg(p,'ekaellinie',x,y,r,d,c,o);q.vx=cos(a)*l;q.vy=sin(a)*l/YS;return q};
 const hieb=(p,x,y,a,l,r,d,c,o)=>{const q=EK.leg(p,'ekaelhieb',x-cos(a)*l/2,y-sin(a)*l/2/YS,r,d,c,o);q.vx=cos(a)*l;q.vy=sin(a)*l/YS;return q};
 const bild=(p,x,y,a,n,r,d,c,o)=>{const q=EK.leg(p,'ekaelbild',x,y,r,d,c,o);q.vx=cos(a);q.vy=sin(a)/YS;q.n=n;return q};
 // Gift: liegt schon eine eigene Pfuetze an der Stelle, haelt sie laenger, statt sich zu stapeln
 const gift=(p,x,y,r,n,d,o,t='ekaelgift')=>{for(const q of Wv.proj)if(q.t==='a_'+t&&q.o===p.slot&&!q.dead&&Math.hypot(q.x-x,(q.y-y)*YS)<r*.7){q.n=Math.max(q.n,q.age+n*.6);return q}const q=EK.leg(p,t,x,y,r,d,GR,o);q.n=n;return q};
 const kette=(p,ax,ay,m,d,o)=>{const q=EK.leg(p,'ekaelkette',ax,ay,8,d,KE,o);q.vx=m.x-ax;q.vy=m.y-ay;q.zi=m;return q};
 // Marke: r = Zaehler 1 bis 3. n>0: platzt von selbst nach n Bildern
 const marke=(p,m,r,n,d,ur)=>{let q=Wv.proj.find(k=>k.t==='a_ekaelmarke'&&k.o===p.slot&&k.zi===m&&!k.dead&&!!k.n===!!n);if(q){q.age=Math.min(q.age,8);if(r>q.r)q.r=r;return q}q=EK.leg(p,'ekaelmarke',m.x,m.y,r,d,RO,{ur});q.zi=m;q.n=n;return q};
 const platz=(p,m,d,o)=>{const q=EK.leg(p,'ekaelplatz',m.x,m.y,40,d,RO,o);q.zi=m;return q};

 EVOS.neu(3,{
 st:[[{n:'DOPPELSCHATTEN',d:'Dein Schatten steht auf und kaempft mit',c:VI,sk:{a:'Der Schatten sticht gleich hinterher',s:'Dein Schatten bleibt zurueck und platzt',u:'Der Schatten zieht zu jedem Hieb eine Linie'}},
   {n:'GIFTKLINGE',d:'Zwei Spritzen voll Gift, alles wird gruen',c:GR,sk:{a:'Jeder dritte Stich legt eine Giftpfuetze',s:'Am Ziel bleibt eine Wolke aus Gift',u:'Dein ganzer Weg wird zur Giftspur'}}],
  [{n:'SCHATTENKETTE',d:'Vier Ketten mit Sicheln, keiner entkommt',c:KE,sk:{a:'Eine Kette springt auf zwei weitere Gegner',s:'Ketten ziehen alle im Umkreis zu dir',u:'Wer getroffen ist, haengt am Naechsten fest'}},
   {n:'TODESMARKE',d:'Wer das Siegel traegt, ist schon verloren',c:RO,sk:{a:'Der dritte Treffer sprengt die Marke',s:'Markiert alle am Ziel, dann platzen sie',u:'Ein Kreuz aus zwei riesigen Sensenhieben'}}],
  [{n:'SCHATTENFUERST',d:'Koenig der Nacht mit acht fliegenden Dolchen',c:NA,sk:{a:'Drei Dolche fliegen los und jagen Gegner',s:'Drei Schattenbilder und ein Klingenkranz',u:'NACHT: fuenf Linien, dann regnet es Klingen'}},
   {n:'SEELENJAEGER',d:'Ein Spinnengeist, der Seelen frisst',c:TU,sk:{a:'Jeder Treffer loest eine jagende Seele',s:'Ein Netz aus Seelenfaeden haelt alle fest',u:'Seelen steigen auf und stuerzen herab'}}]],

 a(p,F,alt,e){const k=K(p),n=++k.n,a=p.aim,[w1,w2,w3]=e.w;k.l.length=0;alt();
  if(w1===0)EK.spaeter(p,11,()=>{const[x,y]=vorn(p,27),q=EK.leg(p,'ekaelstich',x,y,25,16,VI,{ur:'l'});q.vx=cos(p.aim);q.vy=sin(p.aim)/YS});
  if(w1===1&&n%3===0){const[x,y]=vorn(p,34);gift(p,x,y,27,84,12,{ur:'l'})}
  if(w3===0){const L=EK.nah(p,p.x,p.y,190,3);for(let i=0;i<3;i++)EK.spaeter(p,i*2,()=>{const m=L[i%Math.max(1,L.length)],b=m&&EK.lebt(m)?win(p.x,p.y,m.x,m.y):a;EK.flug(p,'ekaeldolch',b+(i-1)*1.1,260,5.6,11,10,NA,{ur:'l',such:1,ax:p.x-cos(b-(i-1)*.9)*30,ay:p.y-sin(b-(i-1)*.9)*30/YS})})}},

 s(p,F,alt,e){const[w1,w2,w3]=e.w,x0=p.x,y0=p.y,a0=p.aim;alt();
  if(w1===0)bild(p,x0,y0,a0,30,46,22,VI,{kb:4});
  landen(p,q=>{const x=q.x,y=q.y;
   if(w1===1)gift(q,x,y,46,96,5,{},'ekaelwolke');
   if(w2===0){const L=EK.nah(q,x,y,118,7);for(const m of L)kette(q,x,y,m,20,{kb:7,st:16})}
   if(w2===1)for(const m of EK.nah(q,x,y,72,6))marke(q,m,3,40,22);
   if(w3===0){for(let i=0;i<3;i++){const a=q.aim+.6+i*TAU/3;EK.spaeter(q,3+i*5,()=>bild(q,x+cos(a)*34,y+sin(a)*34/YS,a+Math.PI,9,40,8,NA,{kb:2}))}
    EK.spaeter(q,20,()=>EK.kranz(q,x,y,w2===1?6:8,58,(X,Y)=>EK.leg(q,'ekaelfall',X,Y,24,16,NA,{kb:3}),1))}
   if(w3===1){const n=EK.leg(q,'ekaelnetz',x,y,82,30,TU,{kb:0});n.n=76}})},

 u(p,alt,e){const[w1,,w3]=e.w,k=K(p),x=p.x,y=p.y,a=p.aim;k.u=0;k.vor=null;
  if(Wv.evoV)for(const m of Wv.al)if(m.act==='rise'){m.act='walk';m.at=0}   // Vorschau: die Monster tauchen sonst genau in diesem Bild noch auf und zaehlen nicht als Ziel
  if(w1===1)gift(p,x,y,26,100,5,{ur:'u'});alt();
  if(w3===0){const m=EK.nah(p,x+cos(a)*50,y+sin(a)*50/YS,120,1)[0],cx=m?m.x:x+cos(a)*70,cy=m?m.y:y+sin(a)*70/YS,l=125;EK.leg(p,'ekaelnacht',cx,cy,150,0,NA,{ur:'u'});ev({k:'sfx',s:'magic',x:r1(cx),y:r1(cy)});
   for(let i=0;i<5;i++)EK.spaeter(p,20+i*8,()=>{const b=a+i*TAU*.4;linie(p,cx-cos(b)*l,cy-sin(b)*l/YS,b,l*2,17,6,NA,{ur:'u'})});
   EK.spaeter(p,66,()=>{const L=EK.nah(p,cx,cy,150,7);for(let i=0;i<7;i++)EK.spaeter(p,i*7,()=>{const g=L.length?L[i%L.length]:null,b=i*2.4,r=g?(i>=L.length?18:0):30+i*12;EK.leg(p,'ekaelfall',(g?g.x:cx)+cos(b)*r,(g?g.y:cy)+sin(b)*r/YS,32,16,NA,{ur:'u',kb:3})});ev({k:'shake',v:6})})}},

 // Jeder Treffer der eigenen Skills
 treffer(p,m,d,o,e){const k=K(p),[w1,w2,w3]=e.w;
  if(o.ur==='l'){if(k.l.includes(m))return;const erst=!k.l.length;k.l.push(m);
   if(w2===0&&erst){let ax=p.x,ay=p.y,v=m;const L=[m];for(let i=0;i<3&&v;i++){kette(p,ax,ay,v,i?26:16,{ur:'l',kb:0});ax=v.x;ay=v.y;v=EK.nah(p,ax,ay,96,1,L)[0];if(v)L.push(v)}}
   if(w2===1){const q=Wv.proj.find(q=>q.t==='a_ekaelmarke'&&q.o===p.slot&&q.zi===m&&!q.n&&!q.dead);if(q&&q.r>=2){q.dead=true;platz(p,m,50,{ur:'l',kb:4})}else if(k.l.length<=4)marke(p,m,q?q.r+1:1,0,0,'l')}
   if(w3===1&&k.l.length<=3){const g=EK.nah(p,m.x,m.y,170,1,[m])[0],s=(k.n+k.l.length)%2?1:-1,a=(g?win(m.x,m.y,g.x,g.y)+Math.PI:p.aim)+s*.9,q=EK.flug(p,'ekaelseele',a,260,4.4,10,26,TU,{ur:'l',such:1,ax:m.x+cos(a)*(g?4:24),ay:m.y+sin(a)*(g?4:24)/YS});if(g)q.hs.push(m)}
   return}
  if(o.ur!=='u')return;
  const i=++k.u,v=k.vor;k.vor=m;
  if(w1===0){const a=p.aim+(i%2?.9:-.9),l=104;EK.spaeter(p,7,()=>linie(p,m.x-cos(a)*l/2,m.y-sin(a)*l/2/YS,a,l,13,6,VI,{ur:'u'}))}
  if(w1===1){gift(p,m.x,m.y,30,110,5,{ur:'u'});if(v&&v!==m&&e.s<3)gift(p,(v.x+m.x)/2,(v.y+m.y)/2,24,110,5,{ur:'u'})}
  if(w2===0){const L=EK.nah(p,m.x,m.y,120,2,[m]);kette(p,p.x,p.y,m,5,{ur:'u',kb:0});for(const g of L)kette(p,m.x,m.y,g,9,{ur:'u',kb:0,st:20})}
  if(w2===1&&i%2===1){const a=p.aim+.785;for(const s of[0,1])EK.spaeter(p,4+s*5,()=>hieb(p,m.x,m.y,a+s*1.57,150,20,6,RO,{ur:'u',kb:2}))}
  if(w3===1){const q=EK.leg(p,'ekaelsturz',m.x,m.y,42,9,TU,{ur:'u',kb:3});q.zi=m}}
 });

 // ---------------------------------------------------------- EIGENE GESCHOSSE
 const hau=(q,o,m,d=q.d,x)=>{const n=EK.tr(o,m,d,Object.assign({sx:q.x,sy:q.y},q.eo,x));if(n&&q.nach)q.nach(m,n);return n},laut=(q,s,v)=>{ev({k:'sfx',s,x:r1(q.x),y:r1(q.y)});if(v)ev({k:'shake',v})};
 const entlang=(q,o)=>{const L=Math.hypot(q.vx,q.vy*YS)||1,c=q.vx/L,s=q.vy*YS/L;for(const m of EK.nah(o,q.x+q.vx/2,q.y+q.vy/2,L/2+40,40)){const dx=m.x-q.x,dy=(m.y-q.y)*YS,t=dx*c+dy*s,b=Math.abs(dy*c-dx*s),r=q.r+(MT[m.t]?MT[m.t].r:9);if(t>-r&&t<L+r&&b<r)hau(q,o,m,q.d,{sx:q.x+c*t-s*4,sy:q.y+(s*t+c*4)/YS})}};
 UPD.a_ekaelbild=(q,o,k)=>{if(k===q.n){AA.alle(q,q.r,m=>hau(q,o,m));laut(q,'heavy',2)}if(k>q.n+16)q.dead=true};
 UPD.a_ekaelstich=(q,o,k)=>{if(k===3){AA.alle(q,q.r,m=>hau(q,o,m));laut(q,'dash')}if(k>14)q.dead=true};
 UPD.a_ekaellinie=(q,o,k)=>{if(k===5){entlang(q,o);laut(q,'dash',1)}if(k>24)q.dead=true};
 UPD.a_ekaelhieb=(q,o,k)=>{if(k===5){entlang(q,o);laut(q,'heavy',3)}if(k>24)q.dead=true};
 UPD.a_ekaelgift=UPD.a_ekaelwolke=(q,o,k)=>{if(k%20===4)AA.alle(q,q.r,m=>{hau(q,o,m,q.d,{st:0,kb:0,dt:true});EK.brems&&EK.brems(m,24)});if(k>q.n)q.dead=true};
 UPD.a_ekaelkette=(q,o,k)=>{const m=q.zi;if(k===4&&EK.lebt(m))hau(q,o,m,q.d,{sx:m.x*2-q.x,sy:m.y*2-q.y});if(k>4&&EK.lebt(m)){q.vx=m.x-q.x;q.vy=m.y-q.y}if(k>18)q.dead=true};   // Stoss von der anderen Seite: zieht heran
 UPD.a_ekaelmarke=(q,o,k)=>{const m=q.zi;if(!EK.lebt(m)){q.dead=true;return}q.x=m.x;q.y=m.y;if(q.n&&k>=q.n){q.dead=true;platz(o,m,q.d,q.eo)}else if(k>420)q.dead=true};
 UPD.a_ekaelplatz=(q,o,k)=>{if(k===2){if(EK.lebt(q.zi))hau(q,o,q.zi);AA.alle(q,q.r,m=>{if(m!==q.zi)hau(q,o,m,q.d*.35)});laut(q,'heavy',3)}if(k>22)q.dead=true};
 UPD.a_ekaelfall=(q,o,k)=>{if(k===12){AA.alle(q,q.r,m=>hau(q,o,m));laut(q,'heavy',1)}if(k>34)q.dead=true};
 UPD.a_ekaelnacht=(q,o,k)=>{if(k>126)q.dead=true};
 UPD.a_ekaelnetz=(q,o,k)=>{if(k===5){AA.alle(q,q.r,m=>{hau(q,o,m);if(EK.lebt(m)&&EK.halt)EK.halt(m,q.n-8)});laut(q,'magic',2)}if(k>q.n)q.dead=true};
 UPD.a_ekaelsturz=(q,o,k)=>{const m=q.zi;if(k<34&&EK.lebt(m)){q.x=m.x;q.y=m.y}if(k===44){AA.alle(q,q.r,g=>hau(q,o,g));laut(q,'heavy',3)}if(k>62)q.dead=true};
 for(const t of['dolch','seele']){UPD['a_ekael'+t]=(q,o,k)=>UPD.a_ekugel(q,o,k);BILD['a_ekael'+t]=BILD.a_ekugel}
 for(const t of['bild','stich','linie','hieb','gift','wolke','kette','marke','platz','fall','nacht','netz','sturz'])BILD['a_ekael'+t]=BILD.a_ewelle;
})();
