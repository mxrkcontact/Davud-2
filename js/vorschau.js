// Fallen Thrones - VORSCHAU: die Heldenwahl zeigt jede Faehigkeit so, wie sie im Spiel ist.
// Nichts ist nachgebaut: ein kleiner Uebungskampf laeuft mit dem echten Spielcode (updWP, updWProj, updAllies, stepFight). Aendert sich eine Faehigkeit, aendert sich die Vorschau mit.
// Waehrend ein Schritt gerechnet oder gemalt wird, sind die Spielstaende getauscht (drin); danach ist alles wie vorher. Kein Ton, kein Online, keine Statistik.
// Schluessel k: a_a a_s a_u (3 gegen 3), s1 s2 (Wellen), d1 du (Duell), k1 k2 k3 ks kt (Kumpan im Survival: Hauptangriff der ersten, zweiten und dritten Form, Spezialattacke der zweiten und dritten). 3D-Buehne: buehne3d.js, Aufrufe: lobby.js
// =====================================================================================
const VORSCHAU=(()=>{
 const YS=K3D.YS,X0=250,Y0=230,WX=200,WY=186,BLICK=.32,VOR=20;   // Startplatz in der 2D-Karte, in den Wellen; Blickrichtung auf der Buehne; Bilder bis zum Druck
 let S=null,IN=0,LT=-9,aus=0,WI=BLICK;
 const art=k=>k[0]==='a'||k[0]==='k'?'arena':k[0]==='s'?'waves':'fight';

 // ---------------------------------------------------------- TAUSCH: fn laeuft in der Welt des Uebungskampfs
 const stumm=()=>{};
 function drin(s,fn){const A=ARENA,a=[A.x0,A.x1,A.y0,A.y1],c=[CAM.x,CAM.y],pi=APIL.length?APIL.slice():null,bu=ABUSCH.length?ABUSCH.slice():null,   // leer (im Menue der Normalfall): nichts kopieren
  
   g=[Wv,G,scene,mode,parts,texts,fxs,shake,outEv,PJ,sfx,gainXP,execEvent,inputsAll,exitCheck],m=[KLANG.merke,KAM.fokus,NET.role,A3D.on];
  const e0=execEvent;
  Wv=s.V;G=s.G;scene=s.art;mode='local';parts=s.parts;texts=s.texts;fxs=s.fxs;shake=0;outEv=[];sfx=stumm;gainXP=stumm;exitCheck=()=>false;
  execEvent=e=>{if(e.k==='sfx'||e.k==='shake'||e.k==='kombi'||EREIGNIS[e.k])return;e0(e)};
  IN++;KLANG.merke=stumm;KAM.fokus=stumm;NET.role='none';A3D.on=!!s.d3;
  if(s.art==='arena'){A.x0=22;A.x1=AW.w-22;A.y0=24;A.y1=AW.h-16;APIL.length=0;ABUSCH.length=0}else if(s.art==='waves'){A.x0=18;A.x1=462;A.y0=102;A.y1=262}
  try{return fn()}
  finally{IN--;s.V=Wv;s.G=G;s.parts=parts;s.texts=texts;s.fxs=fxs;[Wv,G,scene,mode,parts,texts,fxs,shake,outEv,PJ,sfx,gainXP,execEvent,inputsAll,exitCheck]=g;[KLANG.merke,KAM.fokus,NET.role,A3D.on]=m;
   [A.x0,A.x1,A.y0,A.y1]=a;[CAM.x,CAM.y]=c;APIL.length=0;if(pi)APIL.push(...pi);ABUSCH.length=0;if(bu)ABUSCH.push(...bu)}}

 // ---------------------------------------------------------- AUFSTELLUNG der Uebungsgegner: [Winkel zur Blickrichtung, Abstand]
 function stellung(ci,k,evo){const F=AH.form({ci,evo},k==='a_a'?'light':k==='a_s'?'special':'ulti');
  if(k==='a_u'&&ci===11)return[[-.2,46],[-.75,84],[.25,106]];                    // drei Wellen, jede reicht weiter
  if(k==='a_u'&&ci===2)return[[0,44],[2.3,48]];
  if(k==='a_u'&&ci===3)return[[0,72],[.34,122],[-.5,112]];                     // springt von einem zum naechsten
  if(k==='a_s'&&ci===8)return[[0,78],[.42,122],[-.4,118]];                     // der Blitz springt ueber
  if(F.f==='faecher')return F.w>3?[[0,F.r*.8],[2.1,F.r*.84],[-2.1,F.r*.84]]:F.r>80?[[0,52],[.3,82]]:[[0,F.r*.86],[F.w*.75,F.r]];
  if(F.f==='kreis')return[[0,F.k*.6]];
  if(F.f==='linie'){if(F.n>1)return[[0,100],[F.sp,100],[-F.sp,100]];const v=k==='a_s'&&[0,1,6,10,11].includes(ci)||k==='a_u';return v?[[0,62],[.07,108]]:[[0,108]]}
  if(ci===5&&k==='a_s')return[[0,104]];
  return F.k>=40?[[0,96],[.3,118],[-.26,112]]:[[0,104]]}

 // ---------------------------------------------------------- NEUER DURCHLAUF
 function held(s,ci,team,x,y){const p=mkWP(s,ci);Object.assign(p,{team,bot:false,t:'hero',isHero:true,id:900+s,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x,y});
  p.base=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci));p.maxhp=p.hp=p.base;p.st.crit=-1;return p}       // ohne kritische Treffer: die Zahlen bleiben vergleichbar
 const feld=o=>Object.assign({P:[],M:[],proj:[],tw:[],al:[],wave:1,phase:'fight',pt:0,bt:0,q:[],spT:0,frame:300,mid:1000,np:1,over:null,qn:0,banner:'',bsub:'',df:1},o);
 function neu(s){const ci=s.ci,k=s.k;s.t=0;s.ruhe=0;s.ende=0;s.druck=0;s.bei=-1;s.G=null;s.weg=0;s.hits=0;s.log=[];s.kas=null;s.kump=null;
  if(s.k[0]==='k'){neuKump(s);return}
  if(s.art==='fight'){const o=ci===0?4:0;drin(s,()=>{startMatch(ci,o,s.evo,null,s.welt);G.phase='go';G.pt=0;const[a,b]=G.F,C=CHARS[ci],nah=k==='d1'?['shieldrush','spin','bloodwhirl','bullrush'].includes(C.special):['cuts','mountain','rage'].includes(C.ult);
    a.x=W/2-(nah?34:62);b.x=W/2+(nah?34:62);if(k==='du')a.ult=100;b.maxhp=b.hp=b.maxhp*2});s.puppen=[s.G.F[1]];s.held=s.G.F[0];return}
  if(s.art==='waves'){const V=s.V=feld({world:s.welt}),p=mkWP(0,ci);p.x=WX;p.y=WY;p.st.crit=0;V.P=[p,null,null];if([2,5,6,7].includes(ci))p.hp=p.maxhp*.6;s.held=p;
   const falle=k==='s2'&&ci===4,L=falle?[[86,0]]:[[ci===1&&k==='s1'||k==='s1'&&ci===2||k==='s2'&&[3,7].includes(ci)?38:k==='s2'&&[0,9,11].includes(ci)?52:74,0],[104,-26],[98,30]];
   V.M=L.map(([x,y],i)=>({id:1001+i,t:'fisch',x:WX+x,y:WY+y,vx:0,vy:0,hp:600,maxhp:600,f:-1,act:'walk',at:i*9,cd:1e9,frz:0,flash:0,dm:1,sp:1,sumT:0,ps:null,el:0,bm:0}));s.puppen=V.M.slice();return}
  const V=s.V=feld({arena:true,am:'tdm',ami:0,world:s.welt,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[]}),p=held(0,ci,0,X0,Y0);p.aim=BLICK;p.evo=s.evo?s.evo.slice():[-1,-1,-1,-1];p.evoQ=[];p.ka=V.frame;if(k==='a_u')p.uc=100;if([2,5,6,7].includes(ci)&&k!=='a_a')p.hp=Math.round(p.maxhp*.6);   // wer sich heilt, startet verletzt
  if(typeof HWERT!=='undefined'&&HWERT.modus()==='srv')p.st.dmg/=REGEL.schaden;   // im SURVIVAL zaehlt der Schaden gegen Monster, wie in der Zahl daneben (helden_werte.js)
  V.P=[p];s.held=p;s.puppen=stellung(ci,k,s.evo).map(([a,d],i)=>{if(ci===16&&k==='a_s')d+=26;const q=held(i+1,8,1,X0+Math.cos(BLICK+a)*d,Y0+Math.sin(BLICK+a)*d*.8);q.f=-1;q.aim=BLICK+Math.PI;q.maxhp=q.hp=200;V.P.push(q);return q});V.np=V.P.length}

 const SPZ=s=>s.k==='ks'||s.k==='kt';
 // Kumpan (Survival): der Held schaut zu, der Kumpan kaempft. Es rechnet die echte Regel (WAREN.probe), dafuer steht Wv.kp statt Wv.srv
 function neuKump(s){const ci=KUMPAN.nr(s.ci),n=s.k==='k1'?1:s.k==='k3'||s.k==='kt'?3:2,bahn=s.k==='ks'&&[1,2,4,5,11,18,19,20,22].includes(ci)||s.k==='kt'&&[0,2,7,10,15,18,19,22].includes(ci),V=s.V=feld({arena:true,am:'tdm',ami:0,world:s.welt,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[],kp:{welle:1,phase:'kampf',L:[]}}),p=held(0,s.ci,0,X0-56,Y0-34);
  p.aim=BLICK;p.evo=[-1,-1,-1,-1];p.evoQ=[];p.ka=V.frame;p.it={tier:n};V.P=[p];V.np=1;s.held=p;const kx=X0-22,ky=Y0+8,kind='kp'+ci+(n>2?'c':n>1?'b':''),T=WAREN.TIER[kind];
  s.kump={id:1,kind,o:0,pet:1,knecht:1,t:'knecht',team:0,x:kx,y:ky,z:0,f:1,vx:0,vy:0,act:'idle',at:0,cd:1e9,sk:1e9,hp:T.hp,maxhp:T.hp,sp:T.sp,r:8,life:1e9,flash:0};V.al=[s.kump];s.bisse=0;s.genug=false;
  s.puppen=(bahn?[[-.05,60],[.06,88],[-.04,112]]:[[.05,64],[-.55,86],[.36,100]]).map(([a,d],i)=>{const hp=ci===12&&s.k==='ks'&&!i?150:i===1?900:600;return{pup:1,id:1001+i,t:'fisch',x:kx+Math.cos(a)*d,y:ky+Math.sin(a)*d/YS*.8,z:0,vx:0,vy:0,kvx:0,kvy:0,hp,maxhp:hp,klein:hp<200,r:9,f:-1,act:'walk',at:0,frz:0,flash:0,stun:0}});V.kp.L=s.puppen;V.kp.ort=[kx,ky]}
 function kumpan(s){const V=Wv,p=s.held,a=s.kump,kampf=s.t>VOR&&!s.ende&&!s.genug;V.frame++;for(const q of s.puppen){if(!q.klein)q.hp=q.maxhp;if(q.flash>0)q.flash--;if(q.stun>0)q.stun--;q.x+=q.kvx;q.y+=q.kvy;q.kvx*=.75;q.kvy*=.75}
  arEnemies();V.M=V.en[0]||[];updWP(p,LEER());V.M=[];if(s.t===VOR){a[SPZ(s)?'sk':'cd']=0}
  const v=a.act;WAREN.probe(a,kampf||v==='light'||v==='special'?s.puppen:[]);if(a.act!==v&&(a.act==='light'||a.act==='special')){s.bisse++;s.log.push([s.t,a.act])}
  if((v==='light'||v==='special')&&a.act!==v&&s.bisse>=(SPZ(s)?1:3))s.genug=true;
  if(s.puppen.some(q=>!(q.hp>0)))V.kp.L=s.puppen=s.puppen.filter(q=>q.hp>0);updWProj()}

 // Bildausschnitt: alles, was in diesem Durchlauf schon gebraucht wurde. Stuerme und Stoesse gehen weit, die Kamera faehrt mit
 const LX=s=>s.art==='arena'?X0:s.art==='waves'?WX:W/2,LY=s=>s.art==='arena'?Y0:WY;
 function rahmen(s){const k=s.kas||(s.kas={x0:0,x1:0,y0:0,y1:0}),q0=LX(s),r0=LY(s);if(s.art==='fight')return;for(const q of[s.held,...s.puppen,...s.kump?[s.kump]:[]]){const x=q.x-q0,y=q.y-r0;if(x<k.x0)k.x0=x;if(x>k.x1)k.x1=x;if(y<k.y0)k.y0=y;if(y>k.y1)k.y1=y}}
 // Fuer die 3D-Kamera: br = freie Breite in Bildpunkten. f = Groesse, x und z = Mitte
 function kamera(s,br){if(!s.kas)rahmen(s);const k=s.kas;return{f:clamp((br-34)/(k.x1-k.x0+66),.7,2),x:(k.x0+k.x1)/2,z:clamp((k.y0+k.y1)/2*YS,-30,40)}}

 // ---------------------------------------------------------- EIN SCHRITT mit dem echten Spielcode
 const LEER=()=>({ax:0,ay:0});
 // Was gedrueckt wird: die Faehigkeit selbst. Angriffe zweimal, im Blutrausch wird weiter zugeschlagen, der Doppelschatten springt noch einmal
 function taste(s){const k=drueck(s);if(k)s.log.push([s.t,k]);return k}
 function drueck(s){const p=s.held,k=s.k,t=s.t,frei=!isAtk(p)&&!p.luft&&!p.rush&&!(p.dash>0);
  if(s.ende)return'';if(t===VOR){s.bei=t;s.druck=1;return k==='a_a'?'light':k==='a_s'||k==='s1'||k==='d1'?'special':k==='a_u'?'ulti':'ult'}
  if(k==='a_a'&&s.druck<2&&t>VOR+12&&frei&&AH.W[s.ci].a.f!=='wurf'){s.druck=2;return'light'}
  if(k==='a_u'&&s.ci===2&&p.br>20&&frei&&p.amo>=1)return'light';
  if(k==='a_s'&&s.ci===3&&AH.evo(p,0)&&s.druck<2&&t>VOR+12&&frei&&p.cd<=0){s.druck=2;return'special'}return''}
 // Eskarons Thron bleibt im Kampf als Kanone stehen, waehrend er weggeht. In der Vorschau geht er nicht weg: hier steht die Kanone ein Stueck vor ihm, sonst steckt er darin
 function thronVor(V,p,d=46){if(p.ci===16)for(const q of V.proj)if(q.t==='a_thron'&&!q.vorn&&q.col!==2){q.vorn=1;q.x+=Math.cos(p.aim)*d;q.y+=Math.sin(p.aim)*d/YS}}
 function kampf3(s){const V=Wv,p=s.held,i=LEER(),ta=taste(s);if(ta)i[ta]=true;V.frame++;p.st.spd=s.weg?1.6:1;   // der Rueckweg gehoert nicht zur Faehigkeit
  if(s.weg){const dx=X0-p.x,dy=Y0-p.y,L=Math.hypot(dx,dy*YS);if(L>5){i.ax=dx/L;i.ay=dy*YS/L}}
  else if(p.br>0&&!s.ende){const q=s.puppen[0],dx=q.x-p.x,dy=(q.y-p.y)*YS,L=Math.hypot(dx,dy);if(L>42){i.ax=dx/L;i.ay=dy/L}}   // im Blutrausch setzt er nach
  for(const q of s.puppen){q.hp=q.maxhp;q.hpv=q.hp}arEnemies();
  // dieselbe Reihenfolge wie stepArena
  for(const q of V.P){let inp=q===p?i:LEER();if(q.stun>0){q.stun--;inp=LEER();if(q.stun%12===0)ev({k:'spark',x:q.x,y:q.y-48,c:'#ffe080'})}
   if((q.kvx||q.kvy)&&!(q.stp>0)){q.x+=q.kvx;q.y+=q.kvy;q.kvx*=.8;q.kvy*=.8;if(Math.abs(q.kvx)+Math.abs(q.kvy)<.1)q.kvx=q.kvy=0}
   V.M=V.en[q.slot];updWP(q,inp);if(q===p)thronVor(V,p);arCollide(q);if(q.invis>0)q.invis--}
  updTowers();updAllies();updWProj();V.M=[]}
 function wellen(s){const V=Wv,p=s.held,i=LEER(),ta=taste(s);if(ta)i[ta]=true;V.frame++;
  if(s.weg){const dx=WX-p.x,dy=WY-p.y,L=Math.hypot(dx,dy);if(L>5){i.ax=dx/L;i.ay=dy/L}}
  for(const m of V.M)m.hp=m.maxhp;updWP(p,i);
  // Uebungsgegner stehen nur da: Zucken, Wegfliegen und Einfrieren wie in updMons. Zur Frostfalle laufen sie hin
  for(const m of V.M){if(m.flash>0)m.flash--;if(m.stp>0){m.stp--;continue}m.at++;if(m.frz>0){m.frz--;m.x+=m.vx;m.y+=m.vy;m.vx*=.8;m.vy*=.8;continue}
   if(m.act==='hit'){m.x+=m.vx;m.y+=m.vy;m.vx*=.85;m.vy*=.85;if(m.at>10){m.act='walk';m.at=0}}else if(s.k==='s2'&&s.ci===4&&s.t>VOR+25&&m.x>WX-30)m.x-=.9}
  updWProj();updTowers();updAllies()}
 function duell(s){const a=G.F[0],b=G.F[1],ta=taste(s),leer=()=>({}),k1={};if(ta)k1[ta]=true;b.hp=b.maxhp;b.gd=100;G.timer=99*60;inputsAll=()=>({k1,k2:leer(),kt:leer(),all:k1});
  if(s.k==='du'&&a.rage>0&&!s.ende&&s.t<300&&!isAtk(a)){if(b.x-a.x>44)k1.r=true;else if(s.t%6===0)k1.light=true}stepFight();G.cine=null}    // ohne das Standbild vor der Ultimate
 const puls=()=>{for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l--;if(p.g>0&&p.y>=p.gy){p.y=p.gy;p.vx=0;p.vy=0}}halt(parts);if(parts.length>300)parts.splice(0,parts.length-300);for(const t of texts){t.y-=.45;t.l--}halt(texts);for(const f of fxs)f.l--;halt(fxs)};
 const halt=L=>{let j=0;for(let i=0;i<L.length;i++){const o=L[i];if(o.l>0)L[j++]=o}L.length=j};   // Abgelaufenes an Ort und Stelle entfernen, ohne neue Liste je Bild
 // Die Faehigkeit ist vorbei: nichts fliegt mehr, der Held steht. Knechte duerfen eine Weile kaempfen
 function fertig(s){if(s.kump)return s.genug&&!s.V.proj.length;const p=s.held,A=s.art==='fight'?s.G.min:s.V.al,L=s.art==='fight'?s.G.proj:s.V.proj,al=A.length&&s.t<300;
  return s.t>VOR+20&&!al&&!(p.br>0)&&!(p.rage>0&&s.t<330)&&!L.length&&!isAtk(p)&&!p.luft&&!p.rush&&!(p.spin>0)&&!(p.drain>0)&&p.act!=='dash'&&!(s.k==='a_a'&&s.druck<2&&AH.W[s.ci].a.f!=='wurf')}
 function schritt(s){s.t++;drin(s,()=>{puls();const h=s.puppen.map(q=>q.flash);if(s.kump)kumpan(s);else if(s.art==='arena')kampf3(s);else if(s.art==='waves')wellen(s);else duell(s);s.puppen.forEach((q,i)=>{if(q.flash>h[i]){s.hits++;q.vsT=tick}})});
  if(s.art==='fight')s.held=s.G.F[0];
  rahmen(s);
  if(!s.ende){s.ruhe=fertig(s)||s.t>460?s.ruhe+1:0;if(s.ruhe>26){s.ende=s.t;for(const a of(s.art==='fight'?s.G.min:s.V.al))a.life=0;s.weg=!s.kump&&s.art!=='fight'&&Math.hypot(s.held.x-(s.art==='arena'?X0:WX),s.held.y-(s.art==='arena'?Y0:WY))>7?1:0}}
  else{const p=s.held,da=s.kump?s.kump.act==='idle':!s.weg||Math.hypot(p.x-(s.art==='arena'?X0:WX),(p.y-(s.art==='arena'?Y0:WY)))<7;if(da)s.weg=0;if(da&&s.t-s.ende>34||s.t-s.ende>190){s.runde++;neu(s)}}}

 // Die laufende Vorschau fuer diese Auswahl, weitergerechnet bis jetzt. t = Bilder seit dem Antippen (faellt t zurueck, beginnt sie von vorn). null = geht nicht
 function lauf(ci,k,evo,t,d3){if(aus>2||!k||k==='p')return null;const id=ci+k+(evo?evo.join():''),welt=uiWelt()|0;
  try{if(!S||S.id!==id||t<S.vt||tick<LT){S={id,ci,k,evo:evo||null,art:art(k),welt,d3:!!d3,parts:[],texts:[],fxs:[],V:null,G:null,runde:0,wi:BLICK};neu(S);LT=tick-1;WI=BLICK}
   S.vt=t;S.d3=!!d3;let n=Math.min(4,tick-LT);LT=tick;while(n-->0)schritt(S);return S}
  catch(e){aus++;S=null;console.error('Vorschau '+id,e);return null}}

 // ---------------------------------------------------------- 3D: Blickwinkel des Helden wie head() in arena3d.js, Bodenpunkt fuer die Buehne
 function blick(s){const p=s.held,tk=s.wt===undefined?1:clamp(tick-s.wt,0,6);if(s.wt===undefined){s.wx=p.x;s.wy=p.y}if(!tk)return WI;const dx=p.x-s.wx,dy=(p.y-s.wy)*YS,d=Math.hypot(dx,dy),atk=!!p.rush||(!!p.mv&&isAtk(p));s.wt=tick;s.wx=p.x;s.wy=p.y;let a=WI;
  if(atk||!s.weg&&d<.2&&s.t<VOR)a=p.aim;else if(d>.2*tk&&d<14*tk&&p.act!=='hit')a=Math.atan2(dy,dx);const q=Math.atan2(Math.sin(a-WI),Math.cos(a-WI));return WI+=q*(1-Math.pow(atk?.45:.74,tk))}

 // ---------------------------------------------------------- 3D: alles, was der Kampf ueber das 3D-Bild malt (Zahlen, Funken, Ringe, Bodenflaechen, Knechte). P(x,y,z) = Bildpunkt der Buehne
 const PB=new WeakMap();
 function ueber(s,P){const V=s.V,alt=[pj,withP],gr=(x,y)=>{const a=P(x,0,y*YS),b=P(x,20,y*YS);return{x:a.x,y:a.y,s:(a.y-b.y)/20}};
  const anch=(x,y,def)=>{let b=null,bd=30;for(const L of[V.P,V.al])for(const e of L){const h=e.y-y,d=Math.abs(e.x-x);if(h>=-5&&h<=78&&d<bd){bd=d;b=e}}return b?b.y:y+(def||0)};
  // Flach auf den Boden: gemalt wird mit Ellipsen 1 zu .55, in der Welt ist es ein Kreis
  const flach=(x,y,fn)=>{const a=P(x,0,y*YS),u=P(x+10,0,y*YS),v=P(x,0,y*YS+10);ctx.save();ctx.transform((u.x-a.x)/10,(u.y-a.y)/10,(v.x-a.x)/5.5,(v.y-a.y)/5.5,a.x,a.y);ctx.translate(-x,-y);try{fn()}finally{ctx.restore()}};
  const steh=(x,y,fn)=>{const q=gr(x,y);if(!(q.s>0))return;ctx.save();ctx.translate(q.x,q.y);ctx.scale(q.s,q.s);ctx.translate(-x,-y);try{fn()}finally{ctx.restore()}};
  // Strahlen zwischen zwei Orten: beide Enden auf ihren Bildpunkt legen
  const strahl=(a,b,fn)=>{const ga=anch(a[0],a[1],18),gb=anch(b[0],b[1],18),p=gr(a[0],ga),q=gr(b[0],gb),X1=p.x,Y1=p.y-(ga-a[1])*p.s,X2=q.x,Y2=q.y-(gb-b[1])*q.s,dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy;if(d<1)return;const A=((X2-X1)*dx+(Y2-Y1)*dy)/d,B=((Y2-Y1)*dx-(X2-X1)*dy)/d;ctx.save();ctx.transform(A,B,-B,A,X1-(A*a[0]-B*a[1]),Y1-(B*a[0]+A*a[1]));fn();ctx.restore()};
  drin(s,()=>{pj=gr;withP=(x,y,fn)=>{const f=fxs.length===1?fxs[0]:null,t=!f&&texts.length===1?texts[0]:null;
     if(t){let g=PB.get(t);if(g===undefined)PB.set(t,g=anch(t.x,t.y,30));const q=gr(t.x,g),z=Math.max(1,1.15/q.s);ctx.save();ctx.translate(q.x,q.y-(g-t.y)*q.s);ctx.scale(q.s*z,q.s*z);ctx.translate(-t.x,-t.y);fn();ctx.restore();return}
     if(f&&f.k==='ring')return flach(x,y,fn);if(f&&f.k==='streak')return strahl(f.a,f.b,fn);if(f&&f.k==='zap'&&f.p.length>1)return strahl(f.p[0],f.p[f.p.length-1],fn);
     let g=y;if(f){g=PB.get(f);if(g===undefined)PB.set(f,g=anch(x,y,0))}const q=gr(x,g);ctx.save();ctx.translate(q.x,q.y);ctx.scale(q.s,q.s);ctx.translate(-x,-g);fn();ctx.restore()};
   try{
    for(const q of V.proj){if(q.dead||FX3.weg(q))continue;const B=q.t.startsWith('u_')?AU:AA.ist(q)?AA:null;if(!B){steh(q.x,q.y,()=>drawWProj(q));continue}const b=FX3.box(q,B.box(q)),e=B===AA&&AA.einschlag(q);if(e)flach(e.x,e.y,e.f);if(b.f)flach(q.x,q.y,()=>B.boden(q));if(b.h)steh(q.x,q.y,()=>drawWProj(q))}
    for(const q of V.P)if(!q.down&&AA.zeichen(q)){flach(q.x,q.y,()=>AA.amBoden(q));steh(q.x,q.y,()=>AA.amHeld(q))}
    for(const a of V.al)if(!(s.k3&&s.k3.has(a)))steh(a.x,a.y,()=>drawAlly(a));   // k3: steht schon als 3D-Figur auf der Buehne
    for(const p of parts){let b=PB.get(p);if(!b)PB.set(p,b={x:p.x,g:p.gy<900?p.gy:anch(p.x,p.y,0)});const q=gr(b.x,b.g),z=Math.max(1,p.s*q.s);ctx.fillStyle=p.c;ctx.fillRect(q.x+(p.x-b.x)*q.s,q.y-(b.g-p.y)*q.s,z,z)}
    for(const q of s.puppen)if(q.stun>0){const g=gr(q.x,q.y);if(s.kump)g.s*=.72;sterne(g)}
    arFX()}
   finally{[pj,withP]=alt}})}
 // Benommen: kreisende Sterne ueber der Puppe
 function sterne(q){for(let i=0;i<3;i++){const a=tick*.12+i*2.094,x=q.x+Math.cos(a)*11*q.s,y=q.y-65*q.s+Math.sin(a)*3*q.s,r=2.6*q.s;poly(ctx,[0,1,2,3,4,5,6,7,8,9].map(j=>({x:x+Math.cos(j*.6283-1.57)*(j%2?r*.45:r),y:y+Math.sin(j*.6283-1.57)*(j%2?r*.45:r)})),'#ffd840')}}

 // ---------------------------------------------------------- 2D: das Bild des Spiels in einem Fenster (Wellen, Duell und 3 gegen 3 ohne 3D)
 function fenster(s,x,y,w,h,rahmen=1){ctx.save();ST.rund(x,y,w,h,rahmen?5:0);ctx.clip();
  try{if(s.art==='fight')bildDuell(s,x,y,w,h);else if(s.art==='waves')bildWellen(s,x,y,w,h);else bildArena(s,x,y,w,h)}catch(e){aus++;console.error('Vorschau Bild '+s.id,e)}ctx.restore();
  if(rahmen){ctx.strokeStyle='#5a7a8a';ctx.lineWidth=1.4;ST.rund(x+.5,y+.5,w-1,h-1,5);ctx.stroke()}}
 const ohne=(N,fn)=>{const a=N.map(n=>n[0]());N.forEach(n=>n[1](stumm));try{return fn()}finally{N.forEach((n,i)=>n[1](a[i]))}};
 const EXIT=[()=>drawExit,f=>{drawExit=f}],HUDA=[()=>arenaHUD,f=>{arenaHUD=f}];
 function bildDuell(s,x,y,w,h){const k=Math.max(h/186,w/400);ctx.translate(x+w/2,y+h);ctx.scale(k,k);ctx.translate(-W/2,-252);drin(s,()=>ohne([EXIT],()=>drawFight()))}
 function bildWellen(s,x,y,w,h){const V=s.V,k=Math.max(h/150,w/330);ctx.translate(x+w/2,y+h/2);ctx.scale(k,k);ctx.translate(-(WX+52),-(WY-12));
  drin(s,()=>{ctx.drawImage(REISE.bild(V),-90,0);FARB.unten(V);const L=V.P.filter(Boolean).map(p=>({y:p.y,f:()=>{drawWPlayer(p);drawDrain(p)}}));for(const m of V.M)L.push({y:m.y,f:()=>drawMon(m)});L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());FARB.oben(V);FARB.zahlen()})}
 function bildArena(s,x,y,w,h){const b=s.kas||{x0:0,x1:100},k=Math.min(Math.max(h/170,w/300),(w-10)/(b.x1-b.x0+80)),cx=X0+(b.x0+b.x1)/2;const tF=tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1),e=s.kT==null?1:1-Math.pow(.9,clamp(tF-s.kT,0,5));s.kT=tF;s.k2=s.k2?s.k2+(k-s.k2)*e:k;s.cx=s.cx?s.cx+(cx-s.cx)*e:cx;   // Zoom gleitet nach der Zeit, nicht je gemaltem Bild
 drin(s,()=>{const k=s.k2;CAM.x=s.cx;CAM.y=Y0;ctx.translate(x+w/2,y+h/2);ctx.scale(k,k);ctx.translate(-W/2,-(AFY-22));ohne([EXIT,HUDA],()=>drawArena())})}

 // Bilder, die ein Reiter beim Durchlaufen von selbst bekommt
 const dauer=(ci,k)=>k==='a_s'&&ci===5||k==='s1'&&ci===5||k==='d1'&&ci===5||ci===2&&(k==='a_u'||k==='du')?330:k==='a_u'&&ci!==3?250:210;
 const bild3=(s,P)=>{ctx.save();try{ueber(s,P)}catch(e){aus++;console.error('Vorschau 3D '+s.id,e)}ctx.restore()};
 return{lauf,drin,thronVor,innen:()=>IN>0,bild3,fenster,blick,dauer,kamera,X0,Y0,BLICK,geht:()=>aus<=2,stand:()=>S}})();
