// Fallen Thrones - 3 gegen 3: KAMPF DER BOTS. Abstand halten, vorhalten, Spezialattacken, ausweichen. Wege, Ziele und Rueckzug: TB in arena_team.js
// =====================================================================================
// Bots zielen wie ein Mensch, der den Knopf zieht: sie geben eine Richtung mit (zx, zy). Wie genau, haengt an der Schwierigkeit [Leicht, Normal, Albtraum]. Unfehlbar sind sie nie
(()=>{
 const YS=1.25,Z=Math.random,S=a=>a[Wv.df??1],lebt=q=>q&&!q.down&&!q.gone&&!q.luft,HZ=16;
 const B={feuer:[.035,.075,.13],lv:[.45,.75,1.05],vor:[.15,.55,.9],streu:[.2,.1,.04],weit:[26,14,6],   // wie oft, wie viel Vorhalt, wie ungenau (Winkel und Weite)
  aus:[.12,.38,.65],spaet:[12,7,4],dash:[.03,.15,.35]};                                                  // Ausweichen: wie oft, ab wann zu spaet, mit Dash
 const wirft=p=>AH.bogen(AH.form(p,'light'));
 const geht=(p,x,y)=>Wv.v3?H3.walk(p.x,p.y,p.z,x,y,10):AA.frei(x,y);
 TB.reich=p=>AH.reich(p,'light')*(AH.fern(p.ci)?.94:.95*p.st.range)+(AH.fern(p.ci)?0:6);
 // Kann er das Ziel von hier treffen? Werfer brauchen keine freie Sicht
 TB.SCHUSS=140;   // so weit sehen sich Fernkaempfer nach einem festen Ziel um (Spielart TRESOR)
 TB.frei=(p,m,bd,dz)=>wirft(p)||dz<=HZ&&(dz>=-HZ||AH.fern(p.ci))&&(bd<26||H3.los(p.x,p.y,p.z,m.x,m.y));
 // In Reichweite: Schuetzen weichen zurueck oder laufen quer, Nahkaempfer umkreisen das Ziel
 TB.platz=(p,A,m,bd,want)=>{if(!AH.fern(p.ci)){A.st+=.035;return[p.x+Math.cos(A.st)*24,p.y+Math.sin(A.st*1.3)*20]}
  if(!(--A.sf>0)){A.sf=25+Z()*50;A.sd=Z()<S([.45,.15,.05])?0:Z()<.5?1:-1}const a=Math.atan2((p.y-m.y)*YS,p.x-m.x),P=w=>[p.x+Math.cos(a+w)*24,p.y+Math.sin(a+w)*24/YS],s=A.sd||1;
  if(bd<want*.72)for(const w of[0,.6*s,-.6*s,1.2*s,-1.2*s]){const q=P(w);if(geht(p,...q))return q}
  if(!A.sd)return[p.x,p.y];const q=P(1.5*s);if(geht(p,...q))return q;A.sd=-s;return P(-1.5*s)};

 // ---------------------------------------------------------- SCHLAGEN UND ZIELEN
 // Tempo des Ziels merken (hand laeuft jedes Bild, solange es das Ziel sieht)
 function merk(A,m){const f=Wv.frame,k=m.id??m.t;if(A.vk===k&&f-A.vf<3){A.vx+=(clamp(m.x-A.px,-3,3)-A.vx)*.2;A.vy+=(clamp(m.y-A.py,-3,3)-A.vy)*.2}else A.vx=A.vy=0;A.vk=k;A.vf=f;A.px=m.x;A.py=m.y}
 // Bilder, bis die Attacke dort ankommt
 const dauer=(p,k,F,d)=>6+(F.v?d/F.v:F.f==='sprung'?AH.SPR[p.ci]||44:F.f==='wurf'?k==='light'?AH.FLUG+(p.ci===9?AH.ZUND*.6:0):p.ci===13&&FLOTT.schnell()?AH.FLUG:21:0);   // Rimors Kopf fliegt so lange wie ein Wurf, beim neuen Tempo fiel er sonst hinter Laeufer
 function richte(p,o,A,k,m,fest){const F=AH.form(p,k),R=F.r||1,T=fest?0:dauer(p,k,F,dist(p,m))*S(B.vor)*(.7+Z()*.6),w=S(B.weit)*(Z()-Z());
  const dx=m.x+(fest?0:A.vx*T)-p.x,dy=(m.y+(fest?0:A.vy*T)-p.y)*YS,a=Math.atan2(dy,dx)+(Z()-Z())*S(B.streu),L=AH.bogen(F)?clamp((Math.hypot(dx,dy)+w)/R,.08,1):1;o[k]=true;o.zx=Math.cos(a)*L;o.zy=Math.sin(a)*L}
 const bahn=(p,m)=>STEUER.bahn(p,m),weg=(p,m)=>{const a=Math.atan2((p.y-m.y)*YS,p.x-m.x);return{x:p.x+Math.cos(a)*140,y:p.y+Math.sin(a)*112,fest:1}};
 const vor=(p,m,bd,F,von,bis)=>bd>von&&bd<F.r*bis&&bahn(p,m)?m:null;
 // Spezialattacke: worauf? null = jetzt nicht
 const SP=[(p,m,bd,F)=>vor(p,m,bd,F,40,.9),(p,m,bd,F)=>vor(p,m,bd,F,0,.9),
  (p,m,bd,F)=>bd>30&&bd<F.r+20&&p.hp>p.maxhp*.3?m:null,
  (p,m,bd,F)=>p.hp<p.maxhp*.3&&bd<100?weg(p,m):bd>45&&bd<F.r+15?m:null,
  (p,m,bd,F)=>vor(p,m,bd,F,0,.9),(p,m,bd)=>bd<220?m:null,(p,m,bd)=>bd<115&&bahn(p,m)?m:null,
  (p,m,bd,F)=>{let b=null,bh=.65;for(const q of Wv.P)if(lebt(q)&&(q===p||arFriend(p,q))&&q.hp/q.maxhp<bh&&dist(p,q)<F.r+20){bh=q.hp/q.maxhp;b=q}return b?{x:b.x,y:b.y,fest:1}:bd<F.r+20?m:null},
  (p,m,bd,F)=>vor(p,m,bd,F,0,.9),(p,m,bd,F)=>bd<F.r+25?m:null,(p,m,bd,F)=>vor(p,m,bd,F,0,.6),(p,m,bd,F)=>vor(p,m,bd,F,40,.9),
  (p,m,bd,F)=>bd>30&&bd<F.r+10?m:null,                                                                   // Gretje: Grube vor den Gegner
  (p,m,bd,F)=>{const k=NEU5.eigen(p,'a_kopf');if(k)return k.age>AA.FLUG+20&&dist(k,m)<bd-40?{x:k.x,y:k.y,fest:1}:null;return bd>50&&bd<F.r+10?m:null},   // Rimor: Kopf werfen, spaeter hinspringen
  (p,m,bd)=>bd<170&&!(p.invis>0)?m:null,                                                                 // Nell: Licht aus, wenn es eng wird
  (p,m,bd,F)=>vor(p,m,bd,F,40,.9),                                                                       // Tova: Ansturm
  (p,m,bd,F)=>{const t=NEU5.eigen(p,'a_thron');if(t&&t.col===2||!t&&NEU5.fuss(p))return null;if(t)return t.age>150&&dist(t,p)>90&&bd<70?m:null;return bd<F.k?m:null}];   // Eskaron: Thron stellen, spaeter heranholen
 TB.hand=(p,o,A,m,bd,reach,lauf)=>{if(!m)return;merk(A,m);if(p.stun>0||p.luft||p.rush||p.dash>0||m.luft||m.inv>15||m.hm>>p.slot&1||isAtk(p)&&p.at<p.mv.s+p.mv.a)return;
  const lv=S(B.lv),fern=AH.fern(p.ci),n=p.amo??3;
  if(!(p.cd>0)&&m.isHero&&Z()<.045*lv){const F=AH.form(p,'special'),z=SP[p.ci](p,m,bd,F);if(z){richte(p,o,A,'special',z,z.fest);return}}
  // Die letzte Ladung spart er sich eher auf; Lyra schiesst lieber von nah
  if(n>=1&&bd<reach&&Z()<(p.kt>0?.3:S(B.feuer)*(n>=3?1.5:n<2&&m.hp>m.maxhp*.3?.5:1)*(p.ci===6&&bd>65?.35:1))){if(m.isHero)richte(p,o,A,'light',m);else if(m.isCrate&&Wv.am==='ffa')richte(p,o,A,'light',m,1);else o.light=true;return}
  if(p.dcd>0||!m.isHero)return;
  if(!fern&&lauf&&bd>70&&bd<150&&Z()<.012*lv)o.dash=true;
  else if(fern&&bd<52&&Z()<.03*lv){const z=weg(p,m),x=z.x-p.x,y=z.y-p.y;if(geht(p,p.x+x*.35,p.y+y*.35)){o.dash=true;o.zx=x/140;o.zy=y/112}}};

 // ---------------------------------------------------------- AUSWEICHEN. Je Geschoss und Bot faellt die Entscheidung nur einmal
 const FLIEGT=new Set(['a_riss','a_sichel','a_kugel','a_wind','u_mond','u_sturm','u_wolf']),KREIS={a_samen:AH.FLUG+AH.ZUND,a_knochen:AH.FLUG,a_siegel:22,a_wurz:20,a_gift:100,u_schwert:42,u_hand:34,u_licht:26,u_wurz:36,u_wogen:64,u_blitz:14,u_wolke:140,a_kopf:AH.FLUG};
 TB.SPEZ=SP;TB.FLIEGT=FLIEGT;TB.KREIS=KREIS;   // weitere Helden tragen sich hier ein (arena_neu6.js)
 // Nells Riese schlaegt alle 30 Bilder um sich (erster Schlag bei 15): vor jedem Schlag neu entscheiden. [Abstand der Schlaege, erster Schlag]
 const PULS={a_riese:[30,15]};
 TB.weich=(p,o,A)=>{const V=Wv;if(p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0){A.aw=null;return}
  if(!A.aw&&!V.proj.length){let g=false;for(const e of V.P)if(e&&(e.rush||e.luft)){g=true;break}if(!g)return}   // nichts fliegt, stuermt oder springt: nichts auszuweichen
  const neu=(q,a,t,eil)=>{q.bw|=1<<p.slot;if(Z()>=S(B.aus))return;let x=Math.cos(a),y=Math.sin(a);if(!geht(p,p.x+x*18,p.y+y*15)){x=-x;y=-y;if(!geht(p,p.x+x*18,p.y+y*15))return}A.aw={x,y,t:Math.ceil(t)};
   if(!(p.dcd>0)&&eil&&Z()<S(B.dash)&&!o.light&&!o.special){o.dash=true;o.zx=x;o.zy=y}};
  const bahnen=(q,x,y,vx,vy,r)=>{const X=p.x-x,Y=(p.y-y)*YS,v=vx*vx+vy*vy;if(v<1)return;const t=(X*vx+Y*vy)/v;if(t<S(B.spaet)||t>36)return;const k=(Y*vx-X*vy)/Math.sqrt(v);if(Math.abs(k)>r+12)return;neu(q,Math.atan2(vy,vx)+(k>=0?1:-1)*Math.PI/2,Math.min(26,t+4),t<17)};
  if(!A.aw)for(const q of V.proj){const e=V.P[q.o];if(!e||q.dead||e===p||arFriend(p,e))continue;
   const P=PULS[q.t];if(P){const n=q.age<=P[1]?P[1]:P[1]+Math.ceil((q.age-P[1])/P[0])*P[0],t=n-q.age,G=q.bz||(q.bz={});if(t<2||t>14||G[p.slot]===n)continue;G[p.slot]=n;
    const r=q.r+12,d=Math.hypot(p.x-q.x,(p.y-q.y)*YS);if(d<r)neu(q,d<2?Z()*7:Math.atan2((p.y-q.y)*YS,p.x-q.x),Math.min(44,(r-d)/(AH.W[p.ci].v*FLOTT.mal())+4),t<8);continue}
   if(q.bw>>p.slot&1)continue;
   if(q.gerade||FLIEGT.has(q.t)){bahnen(q,q.x,q.y,q.vx,q.vy*YS,q.r||10);continue}
   const T=KREIS[q.t];if(!T||q.age<3||q.age>T-6)continue;const z=AA.einschlag(q)||q,r=(q.t==='u_wogen'?116:q.r)+10,d=Math.hypot(p.x-z.x,(p.y-z.y)*YS);if(d<r)neu(q,d<2?Z()*7:Math.atan2((p.y-z.y)*YS,p.x-z.x),Math.min(44,(r-d)/(AH.W[p.ci].v*FLOTT.mal())+4),T-q.age<14)}
  if(!A.aw)for(const e of V.P)if(e&&e!==p&&!arFriend(p,e)&&e.rush&&e.stu&&!(e.stu.bw>>p.slot&1))bahnen(e.stu,e.x,e.y,Math.cos(e.rush.a)*e.rush.step,Math.sin(e.rush.a)*e.rush.step,(e.stu.w||18)+4);
  // Landungen aus dem Sprung: Eskarons Ultimate (lu.r) und Brakks Satz (Beben 74). Aus dem Kreis um die Landestelle laufen
  if(!A.aw)for(const e of V.P){if(!e||e===p||arFriend(p,e)||!e.luft||!e.lu)continue;const l=e.lu,r=(l.r||(e.ci===1?74:0))+12,T=l.T-l.t;if(r<13||T<3||l.bw>>p.slot&1)continue;
   const d=Math.hypot(p.x-l.x,(p.y-l.y)*YS);if(d<r)neu(l,d<2?Z()*7:Math.atan2((p.y-l.y)*YS,p.x-l.x),Math.min(44,(r-d)/(AH.W[p.ci].v*FLOTT.mal())+4),T<16)}
  const a=A.aw;if(!a)return;if(a.t--<=0||!geht(p,p.x+a.x*12,p.y+a.y*10)){A.aw=null;return}o.ax=a.x;o.ay=a.y};

 // ---------------------------------------------------------- ULTIMATE: Kegel (Rimor, Tova) und Kreise um sich (Ogruk, Nell) erst, wenn sie zwei Gegner trifft
 // Einer reicht bei wenig eigenem Leben oder wenn nur noch ein Gegner steht. Die Entscheidung selbst faellt in arena_ulti.js (botWill):
 // passt es nicht, gilt die Ladung dort fuer diesen Schritt als nicht ganz voll
 const ZAEHL={11:'kreis',14:'kreis',13:'kegel',15:'kegel'};
 const TF=[];   // Arbeitsliste, nur innerhalb von trifft
 function trifft(p){const F=AH.W[p.ci].u,L=TF;L.length=0;for(const q of Wv.P)if(q&&q!==p&&!arFriend(p,q)&&AU.ok(p,q))L.push(q);if(L.length<=1)return true;
  const R=ZAEHL[p.ci]==='kreis'?F.k+12:F.r+9;let t=null,td=AU.U[p.ci].R;for(const q of L){const d=dist(p,q);if(d<td){td=d;t=q}}if(!t)return true;   // ohne Ziel entscheidet botWill ohnehin nein
  const a=Math.atan2((t.y-p.y)*YS,t.x-p.x);let n=0;
  for(const q of L){const dx=q.x-p.x,dy=(q.y-p.y)*YS,d=Math.hypot(dx,dy);if(d>R)continue;if(ZAEHL[p.ci]==='kegel'&&d>12){let w=Math.atan2(dy,dx)-a;w=Math.atan2(Math.sin(w),Math.cos(w));if(Math.abs(w)>F.w)continue}n++}
  return n>=(p.hp<p.maxhp*.35?1:2)}
 TB.ultiTrifft=trifft;
 const u0=updWP;updWP=function(p,inp){if(!p||!p.bot||!Wv||!Wv.arena||p.down||p.gone||!ZAEHL[p.ci]||!(p.uc>=100)||p.act==='ult'||trifft(p))return u0(p,inp);
  const VOLL=99.99;p.uc=VOLL;try{return u0(p,inp)}finally{if(p.uc===VOLL)p.uc=100}};
})();
