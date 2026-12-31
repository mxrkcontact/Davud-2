// Fallen Thrones - ENTWICKLUNGEN im Startmenue und in der Heldenauswahl: alle Formen als Figur, dazu die Vorschau der Skills. Verzeichnis: evo.js
// =====================================================================================
// EVOM = Uebungskampf fuer die Vorschau: der Held in genau einer Form gegen echte Monster, gerechnet mit dem echten Spielcode (H3.hero, H3.world) auf dem leeren Boden des Lexikons.
// Wv.evoV = true sagt survival_evo.js: nur die Regeln der Skills und die Grundwerte, keine Erfahrung, keine Auswahl.
// =====================================================================================
// Im SURVIVAL traegt die Form ihre eigenen Farben: die alten Farbzusaetze der Entwicklungen (lookC in wellen.js) gelten dort nicht, dafuer waechst die Figur je Stufe (EVO3.gross)
{const l0=lookC,C=new Map();lookC=function(ci,e){if(!e||typeof EVOS==='undefined'||!EVOS.an())return l0(ci,e);const s=EVOS.stufe(e),b=l0(ci,null);if(!s)return b;const F=EVOS.form(ci,e),k=ci+':'+s+EVOS.weg(e,s);let c=C.get(k);if(!c)C.set(k,c=Object.assign({},b,{scale:b.scale*EVO3.gross(ci,s)},F&&F.c?{wg:F.c}:null));return c}}   // wg = Farbe der Form fuer Schlagbogen und Trefferblitze (effekte3d_a.js)

{const v0=K3D.view;K3D.view=function(V){return V&&V.evoV?0:v0.apply(this,arguments)}}   // Vorschau: Kamera immer von vorn (Wolken von Voltars Ultimate stehen dann hinten)
const EVOM=(()=>{
 const YS=1.25,VOR=22,F0=()=>SLEX.feld();let fehler=0;
 const mitte=()=>F0().mitte,lebt=m=>m.mon&&m.act!=='die'&&m.hp>0;
 // fn laeuft in der Welt des Uebungskampfs. Danach ist alles wie vorher
 function drin(s,fn){const M0=K3D.M;K3D.M=F0();try{return VORSCHAU.drin(s,()=>{const M=F0();ARENA.x0=8;ARENA.x1=M.w-8;ARENA.y0=8;ARENA.y1=M.h-8;return fn()})}finally{K3D.M=M0}}
 // Wo die Monster stehen: [Winkel zur Blickrichtung, Abstand, Art]. Nahkaempfer naeher, Fernkaempfer weiter, Ultimates eine ganze Gruppe
 const BLICK=.32;
 function stellung(ci,k){const W0=AH.W[ci],F=k==='a'?W0.a:k==='s'?W0.s:W0.u,nah=k==='a'&&(F.f==='faecher'||F.f==='hieb')||ci===15&&k==='a',L=[];
  if(k==='a')return nah?[[0,32,'fisch'],[.75,38,'fisch'],[-.75,40,'fisch'],[.1,66,'krabbe']]:[[0,84,'fisch'],[.3,104,'fisch'],[-.3,100,'fisch'],[.04,126,'krabbe']];
  if(k==='s')return[[0,72,'fisch'],[.38,98,'krabbe'],[-.36,92,'fisch'],[.12,124,'fisch'],[-.2,130,'krabbe']].map(q=>ci===16?[q[0],q[1]+30,q[2]]:q);   // Eskaron: Platz fuer die Kanone
  const n=ci===16||ci===13||ci===15?.62:1;for(const q of[[0,86,'krabbe'],[.42,98,'fisch'],[-.42,96,'fisch'],[.2,128,'fisch'],[-.22,126,'krabbe'],[.62,132,'fisch'],[-.62,130,'fisch']])L.push([q[0],q[1]*n,q[2]]);return L}
 const leer=ci=>({ax:0,ay:0});
 // Neuer Durchlauf. evo = [Weg,Weg,Weg,-1], k = 'a' 's' 'u' oder '' (nur stehen)
 function neu(ci,evo,k,o={}){const V={P:[],M:[],proj:[],tw:[],al:[],wave:1,phase:'fight',pt:0,bt:0,q:[],spT:0,frame:300,mid:1000,np:1,over:null,qn:0,banner:'',bsub:'',df:1,arena:true,am:'tdm',ami:0,world:o.welt|0,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[],wl:[],bar:[],lat:[],v3:true,map3d:99,bau:[],bfl:[],evoV:true,
   srv:{welle:1,phase:'kampf',pt:0,geld:[0],uebrig:0,rekord:0,warte:[],kills:0,n:0,df:1,w:o.welt|0,boss:null,rd:[]}};
  const s={V,G:null,id:'evo'+ci,art:'arena',parts:[],texts:[],fxs:[],d3:true,t:0,ci,evo,k,held:null,puppen:[],W:new Map(),X:new Map(),druck:0,ende:0,o};
  drin(s,()=>{const V=Wv,[cx,cy]=mitte(),p=mkWP(0,ci);Object.assign(p,{team:0,bot:false,t:'hero',isHero:true,id:900,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x:cx,y:cy,spT:0,haN:0,faT:0,trT:0});
   p.base=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci));p.maxhp=p.hp=p.base;p.st.crit=-1;p.evo=evo.slice();p.evoQ=[];p.ka=V.frame;p.uc=0;p.it={};if(o.sk!==undefined)p.skin=o.sk;V.P=[p];s.held=p;LEBEN.init(V);SPRUNG.init(V);p.ef=null;p.evq=null;p.evt=null;if(typeof SEVO!=='undefined'){SEVO.werte(p);p.hp=p.maxhp}
   if(k)for(const[a,d,art]of stellung(ci,k)){const m=SURV.spawn(art,0,0);if(!m)continue;m.x=cx+Math.cos(BLICK+a)*d;m.y=cy+Math.sin(BLICK+a)*d/YS;m.z=0;m.f=-1;m.act='idle';m.at=9;m.aim=BLICK+a+Math.PI;m.maxhp=Math.round(m.maxhp*(o.zaeh||4));m.hp=m.maxhp;m.cd=1e9;m.sp*=.18}
   H3.place(p);p.aim=p.la=BLICK;p.f=1;p.sx=p.x;p.sy=p.y});
  s.hx=s.held.x;s.hy=s.held.y;s.hz=s.held.z||0;return s}
 const frei=p=>!isAtk(p)&&!p.luft&&!p.rush&&!(p.dash>0);
 function schritt(s){s.t++;const t=s.t;drin(s,()=>{const V=Wv,p=V.P[0],i=leer(),k=s.k;puls();V.frame++;for(const a of V.al){const x=s.X.get(a);if(x){x[0]=a.x;x[1]=a.y;x[2]=a.z||0}else s.X.set(a,[a.x,a.y,a.z||0])}s.hx=p.x;s.hy=p.y;s.hz=p.z||0;
   p.hp=p.maxhp;for(const m of V.al)if(m.mon&&m.cd<1e8)m.cd=1e9;
   if(k&&!s.ende){if(k==='u'&&t<VOR)p.uc=100;
    if(t===VOR){i[k==='a'?'light':k==='s'?'special':'ulti']=true;s.druck=1}
    else if(k==='a'&&s.druck<(s.o.mal||4)&&t>VOR+8&&frei(p)){i.light=true;p.amo=3;s.druck++}
    else if(k==='s'&&s.ci===21&&t===VOR+64)i.special=true;                // Finstra: der zweite Druck zuendet die Sonne
    else if(k==='u'&&p.br>0&&frei(p)&&t%4===0)i.light=true;
    const ruht=frei(p)&&!V.proj.some(q=>!q.dead)&&!(p.br>0)&&!(p.spin>0)&&s.druck>=(k==='a'?s.o.mal||4:1);if(ruht&&t>VOR+26||t>(k==='u'?330:250))if(++s.ruh>24||s.ruh!==s.ruh)s.ende=t;if(!ruht&&t<=250)s.ruh=0;s.ruh=s.ruh||0}
   if(k==='s'&&t<VOR)p.cd=0;
   arEnemies();if(p.stun>0){p.stun--}if((p.kvx||p.kvy)&&!(p.stp>0)){p.x+=p.kvx;p.y+=p.kvy;p.kvx*=.8;p.kvy*=.8;if(Math.abs(p.kvx)+Math.abs(p.kvy)<.1)p.kvx=p.kvy=0}
   V.M=V.en[0]||[];H3.hero(p,i);VORSCHAU.thronVor(V,p);if(p.invis>0)p.invis--;H3.world();const Q=p.evq;if(Q)for(let j=Q.length-1;j>=0;j--)if(--Q[j][0]<=0){const f=Q.splice(j,1)[0][1];SEVO.sicht(p,f)}V.M=[];outEv.length=0});return s}
 const puls=()=>{for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l--;if(p.g>0&&p.y>=p.gy){p.y=p.gy;p.vx=0;p.vy=0}}halt(parts);for(const t of texts){t.y-=.45;t.l--}halt(texts);for(const f of fxs)f.l--;halt(fxs)},halt=L=>{let j=0;for(const o of L)if(o.l>0)L[j++]=o;L.length=j};
 // Blickrichtung wie head() in arena3d.js: im Angriff die Zielrichtung, sonst die Laufrichtung
 function blick(s,a,x,y){let h=s.W.get(a);if(!h){h={x,y,a:typeof a.aim==='number'?a.aim:a.f>0?0:Math.PI,tk:tick};s.W.set(a,h)}if(h.tk===tick)return h.a;h.tk=tick;const dx=x-h.x,dy=(y-h.y)*YS,d=Math.hypot(dx,dy);h.x=x;h.y=y;let z=h.a;const atk=!!a.rush||!!a.mv&&isAtk(a);if((atk||a.act==='attack'||a.act==='light'||a.act==='special')&&typeof a.aim==='number')z=a.aim;else if(d>.12&&d<14&&a.act!=='hit'&&!a.down)z=Math.atan2(dy,dx);
  const df=Math.atan2(Math.sin(z-h.a),Math.cos(z-h.a))||0;h.a+=df*(atk?.45:.2);return h.a}
 // Figuren und Effekte in die Szene sc malen (fuer dieses eine Bild ist es eine Runde). sf = Bruchteil zwischen zwei Schritten
 function male(s,T,sc,q,sf=1){const V=s.V,sz=scene,M0=K3D.M,W0=Wv;let top=0;scene='arena';K3D.M=F0();Wv=V;
  try{H3D.begin(T,sc,q);const p=s.held,g=(a,b)=>a+(b-a)*sf,fl=p.flash;p.flash=0;try{top=H3D.hero(p,g(s.hx,p.x),g(s.hz||0,p.z||0),g(s.hy,p.y)*YS,blick(s,p,p.x,p.y)+(s.dreh||0),1,null,AH.BILD)}finally{p.flash=fl}
   const N=V.al.length?H3D.knechte(V.al):[],d3=s.k3||(s.k3=new Set());d3.clear();V.al.forEach((a,i)=>{if(N[i])d3.add(a);const o=s.X.get(a)||[a.x,a.y,a.z||0];if(N[i])H3D.ally(a,N[i].n,g(o[0],a.x),g(o[2],a.z||0),g(o[1],a.y)*YS,blick(s,a,a.x,a.y),null,AH.BILD/.82)});H3D.end()}
  finally{Wv=W0;scene=sz;K3D.M=M0}return top}
 return{neu,schritt,male,drin,mitte,BLICK,VOR,info:()=>({fehler})}})();

// =====================================================================================
// EMENUE = die Seite ENTWICKLUNGEN. Liegt wie SMENUE ueber dem Bildschirm, von dem sie kommt (scene bleibt 'menu' oder 'select'). Wege hinein: Startbild (menue.js, Zeile e_evos), Startmenue SURVIVAL (survival_menue.js), Heldenauswahl SURVIVAL (unten).
// Links gross die Figur im eigenen 3D-Bild, mit dem Finger drehbar, rechts der Baum: Grundform, dann drei Stufen mit je zwei Formen. Unten ANGRIFF, SPEZIAL, ULTIMATE: der Skill laeuft in genau dieser Form gegen echte Monster (EVOM). Ohne Tipp wechseln sich Figur und Skills von selbst ab.
// VORHER zeigt denselben Skill eine Stufe tiefer. Gezeigt wird immer der ganze gewaehlte Weg (z. B. 1A, 2B, 3A). B ist eine lebende Szene fuer buehne3d.js (bau, bild, nach, sicht, weg) wie im Lexikon.
// =====================================================================================
const EMENUE=(()=>{
 const YS=1.25,SK=['a','s','u'],SN={a:'ANGRIFF',s:'SPEZIAL',u:'ULTIMATE'},GELB='#ffe48a';
 let offen=false,von='',ci=8,st=0,weg=[0,0,0],fok='',t0=0,sk='',seitT=0,vorher=false,fehler=0,finger=null,dreh=0,drehZ=0,ruhe=0,blitz=-99,zeigF=null;
 const L0=()=>-OX,R0=()=>W+OX,da=c=>EVOS.da(c),helden=()=>HWAHL.alle().filter(da),ist=()=>offen&&scene===von,sanft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const TW=()=>clamp(CW*.42,190,246),TX=()=>R0()-TW()-8,PX=()=>TX()-8;                 // Baum rechts, Bild links bis PX
 // Der gezeigte Weg: bis zur Stufe st. v = eine Stufe tiefer
 const pfad=(v)=>{const n=v?Math.max(0,st-1):st;return[0,1,2].map(i=>i<n?weg[i]:-1).concat(-1)};
 const form=e=>EVOS.form(ci,e),farbe=()=>{const f=form(pfad(vorher));return f?f.c:'#8fd8ff'};
 const skin=()=>typeof SKINS!=='undefined'&&SKINS.da(ci)&&SKINS.mein(ci)!==SKINS.std(ci);

 // ---------------------------------------------------------- AUF UND ZU
 function auf(c){if(typeof srv3==='function'&&!srv3()&&scene==='menu')return false;const L=helden();if(!L.length)return false;offen=true;von=scene;fok='';t0=tick;mouse.click=false;finger=null;held(L.includes(c)?c:L[0]);sfx('select');return true}
 function zu(){offen=false;finger=null;B.S=null;if(typeof EVO3!=='undefined'&&EVO3.leer)EVO3.leer()}
 function held(c){ci=c;st=0;weg=[0,0,0];vorher=false;EVO3.leer&&EVO3.leer([c]);figur();dreh=drehZ=0}
 function figur(){sk='';seitT=tick;ruhe=0}
 function waehle(s,w){if(s)weg[s-1]=w;st=s;vorher=false;figur();sfx('select')}
 function skill(k){sk=k;seitT=tick;ruhe=0;B.neu=1}
 function weiter(d){const L=helden();held(L[(L.indexOf(ci)+d+L.length)%L.length]);sfx('tick')}
 const zurueck=()=>{sfx('tick');zu()};

 // ---------------------------------------------------------- KNOEPFE [{k,x,y,w,h}], fuer Finger, Maus und Tasten
 const kn=(k,x,y,w,h,o)=>Object.assign({k,x,y,w,h},o);
 function knopfe(){const x=TX(),w=TW(),b=(w-6)/2,l=L0()+8,p=PX()-l-4,v=Math.min(94,p*.29),s=(p-v-12)/3;const L=[kn('zu',L0()+6,5,72,24),kn('hl',x,5,30,26),kn('hr',x+w-30,5,30,26),kn('f0',x,36,w,28,{s:0,wg:0})];
  for(let i=0;i<3;i++)for(const j of[0,1])L.push(kn('f'+(i+1)+(j?'b':'a'),x+j*(b+6),78+i*64,b,50,{s:i+1,wg:j}));
  SK.forEach((k,i)=>L.push(kn('s'+k,l+i*(s+4),234,s,30)));L.push(kn('vor',l+p-v,234,v,30,{aus:!st}));return L}
 function los(k){if(k==='zu')return zurueck();if(k==='hl')return weiter(-1);if(k==='hr')return weiter(1);if(k[0]==='f')return k==='f0'?waehle(0,0):waehle(+k[1],k[2]==='b'?1:0);if(k==='vor'){if(!st)return sfx('block');vorher=!vorher;sfx('select');if(sk)skill(sk);else seitT=tick;return}if(k[0]==='s'){sfx('select');return skill(k[1])}}
 const trifft=(q,x,y,p=2)=>x>=q.x-p&&x<=q.x+q.w+p&&y>=q.y-p&&y<=q.y+q.h+p;
 // Finger auf der Figur: drehen. Laeuft gerade ein Skill, kommt dafuer die Figur zurueck
 if(typeof cv!=='undefined'&&cv.addEventListener){cv.addEventListener('pointerdown',e=>{if(!ist())return;const p=cpos(e);finger=p.x<PX()&&p.y>32&&p.y<228&&!knopfe().some(q=>trifft(q,p.x,p.y))?{x:p.x,id:e.pointerId,w:0}:null});
  cv.addEventListener('pointermove',e=>{if(!finger||e.pointerId!==finger.id)return;const p=cpos(e),d=p.x-finger.x;finger.x=p.x;finger.w+=Math.abs(d);if(finger.w<5)return;if(sk)figur();drehZ-=d*.026;ruhe=tick});
  const h=e=>{if(finger&&e.pointerId===finger.id)finger=null};cv.addEventListener('pointerup',h);cv.addEventListener('pointercancel',h)}
 function schritt(){if(anyP(['Escape','Backspace']))return zurueck();const L=knopfe();
  if(anyP(['ArrowRight','KeyD']))return weiter(1);if(anyP(['ArrowLeft','KeyA']))return weiter(-1);
  const F=L.filter(q=>q.s!==undefined),j=st?st*2-1+weg[st-1]:0;for(const[K,d]of[[['ArrowDown','KeyS'],1],[['ArrowUp','KeyW'],-1]])if(anyP(K)){const q=F[(j+d+7)%7];return waehle(q.s,q.wg)}
  for(const[K,k]of[[['Digit1','KeyF','KeyJ'],'a'],[['Digit2','KeyG','KeyK'],'s'],[['Digit3','KeyR','KeyL'],'u']])if(anyP(K)){sfx('select');return skill(k)}
  if(anyP(['KeyV','Tab','KeyX']))return los('vor');if(anyP(['Enter','Space'])){sfx('select');return skill(SK[(SK.indexOf(sk)+1)%3])}
  if(mouse.moved){const q=L.find(q=>trifft(q,mouse.x,mouse.y));fok=q?q.k:''}
  if(mouse.click){const q=L.find(q=>trifft(q,mouse.x,mouse.y,q.k==='zu'?4:2));mouse.click=false;if(q)los(q.k)}}

 // ---------------------------------------------------------- 3D: Boden, Kamera, Figur oder Uebungskampf
 const B={S:null,neu:0,tot:false};let T=null,G=null,gS=null,gq=-1,ok=false,LT=-9,PR=null,FC=null,FZ=null,FD=null;
 // Boden: dunkle Platten, um den Helden drei Ringe und zwoelf Zeichen
 function boden(){const LK=A3D.LOOK,p=[],n=[],c=[],col=x=>{const k=new T.Color(x);return[k.r,k.g,k.b]},Q=(a,b,d,e,k)=>{for(const v of[a,b,d,a,d,e]){p.push(...v);n.push(0,1,0);c.push(...k)}},[mx,my]=EVOM.mitte(),mz=my*YS,Z=30;let sd=77;const rn=()=>(sd=sd*16807%2147483647)/2147483647,P=['#33506a','#2e4961','#3a5a75'].map(col),mal=(a,f)=>a.map(x=>x*f);
  Q([mx-800,-1,mz+400],[mx+800,-1,mz+400],[mx+800,-1,mz-900],[mx-800,-1,mz-900],col('#14222f'));
  for(let i=-16;i<16;i++)for(let j=-16;j<9;j++){const x=mx+i*Z,z=mz+j*Z,k=mal(P[rn()*3|0],.9+rn()*.2);Q([x+.8,0,z+Z-.8],[x+Z-.8,0,z+Z-.8],[x+Z-.8,0,z+.8],[x+.8,0,z+.8],k)}
  const ring=(a,b,y,k,N=60,von=0,bis=1)=>{for(let i=0;i<N;i++){const u=(von+(bis-von)*i/N)*6.2832,v=(von+(bis-von)*(i+1)/N)*6.2832,o=(w,R)=>[mx+Math.cos(w)*R,y,mz+Math.sin(w)*R];Q(o(v,a),o(v,b),o(u,b),o(u,a),k)}};
  ring(40,43,.35,col('#d8b254'));ring(46,47.2,.35,col('#8a6a34'));ring(0,39,.2,col('#24394d'));for(let i=0;i<12;i++)ring(29,36,.4,col(i%3?'#3d6480':'#d8b254'),2,(i-.12)/12,(i+.12)/12);ring(24,25.4,.4,col('#5b86a4'));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Mesh(g,LK.stoff());m.receiveShadow=true;m.frustumCulled=false;return m}
 B.bau=X=>{const L=X.L;if(gS&&(gS!==L.scene||gq!==L.q))B.weg();T=L.T;gS=L.scene;gq=L.q;if(!G){G=boden();ok=false;G.visible=false;gS.add(G);const g=G,f=()=>{if(G===g)ok=true};A3D.uebersetze(L.R,G,X.cam,gS).then(f,f)}return ok};
 B.sicht=j=>{if(G)G.visible=j};
 B.weg=()=>{if(G){if(G.parent)G.parent.remove(G);G.geometry.dispose()}G=null;ok=false;gS=null;B.S=null;LT=-9};
 // Welche Form steht im Bild: die gewuenschte, sobald sie gebaut ist. Bis dahin bleibt die alte stehen
 const K={d:240,hh:26,p:.14,x:0,z:0,sy:120,neu:1};
 function kamera(cam,S){const u=S.k==='u',D=typeof mD==='number'?clamp(mD/16.7,.3,3):1,h=B.top||48;let q;
  if(S.k)q={d:u?430:345,hh:20,p:.46,x:u?50:44,z:10,sy:u?122:118};else{const d=205+Math.max(0,h-44)*2.5,f=H/(.4617*d);q={d,hh:h*.5,p:.13,x:0,z:0,sy:190-h*.5*f}}
  const e=K.neu?1:1-Math.pow(.9,D);K.neu=0;for(const i in q)K[i]+=(q[i]-K[i])*e;
  const[mx,my]=EVOM.mitte(),x=mx+K.x,z=my*YS+K.z,ya=Math.sin(tick*.007)*.05;cam.aspect=CW/H;cam.fov=26;cam.position.set(x+Math.sin(ya)*Math.cos(K.p)*K.d,K.hh+Math.sin(K.p)*K.d,z+Math.cos(ya)*Math.cos(K.p)*K.d);cam.lookAt(x,K.hh,z);cam.setViewOffset(CW,H,-((L0()+PX())/2-W/2),-(K.sy-H/2),CW,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();return{x,z,D:K.d}}
 function ablauf(){const S=B.S,e=pfad(vorher),key=ci+':'+e.join();
  // Von selbst weiter: Figur, Angriff, Spezial, Ultimate, Figur ... Solange VORHER an ist, bleibt der Skill
  if(!sk&&tick-seitT>(ruhe?330:175)&&(!ruhe||tick-ruhe>240)&&B.fertig===key)skill('a');
  else if(sk&&S&&S.k===sk&&S.key===key&&S.ende&&S.t-S.ende>20){if(vorher)skill(sk);else if(sk==='u')figur();else skill(SK[SK.indexOf(sk)+1])}
  const s=EVOS.stufe(e),bereit=!s||EVO3.bereit(ci,s,e[s-1],true);
  if(bereit){B.fertig=key;for(let i=1;i<4;i++)for(const w of[0,1])EVO3.bereit(ci,i,w)}   // danach die anderen Formen des Helden, damit der naechste Tipp sofort wirkt
  if(bereit&&(!S||S.key!==key||S.k!==sk||B.neu)){const fig=!S||S.key!==key;B.neu=0;if(fig&&S&&S.ci===ci){blitz=tick;try{sfx('magic')}catch(f){}}if(!S||S.ci!==ci)K.neu=1;B.S=EVOM.neu(ci,e,sk,{sk:SKINS.da(ci)?SKINS.std(ci):undefined,mal:3});B.S.key=key;LT=tick-1;if(!S||fig)B.ab=tick}}
 B.bild=X=>{const{L,cam,tausch}=X,sf=typeof SCHRITTF==='number'?SCHRITTF:1;
  {const t=performance.now();while(EVO3.info().warten&&performance.now()-t<(B.S?4:9))if(!EVO3.stueck())break}   // auf dieser Seite darf der Bau mehr Zeit nehmen als im Kampf
  ablauf();const S=B.S;if(!S)return;let n=Math.min(4,Math.max(0,tick-LT));LT=tick;while(n-->0){EVOM.schritt(S);const x=S.texts;for(let j=x.length;j--;)if(/^[-+]?\d/.test(String(x[j].s??x[j].v??'')))x.splice(j,1)}
  // Figur: blickt schraeg nach vorn, dreht sich mit dem Finger. Bei der Verwandlung wirbelt sie einmal herum
  if(!finger&&tick-ruhe>200&&ruhe){drehZ=Math.atan2(Math.sin(drehZ),Math.cos(drehZ))*.94}dreh+=(drehZ-dreh)*.35;const vb=clamp((tick-blitz+sf)/26,0,1);S.dreh=S.k?0:1.571-.5-EVOM.BLICK+dreh+Math.sin(tick*.011)*.16-(1-sanft(vb))*6.283;
  const k=kamera(cam,S),sc=L.scene,R=L.R;B.sicht(true);A3D.LOOK.beleuchte(0,L.q);const u=L.sun;u.position.set(k.x+110,250,k.z+190);u.target.position.set(k.x,10,k.z-20);u.target.updateMatrixWorld();
  if(!FC){FC=new T.Color('#0b1826');FZ=new T.Color();FD=new T.Color('#0b1826')}FD.lerp(FZ.set(farbe()).lerp(FC,.72),.08);sc.background=FD;sc.fog.color.copy(FD);sc.fog.near=k.D+70;sc.fog.far=k.D+430;
  tausch(()=>{H3D.glatt=true;try{B.top=EVOM.male(S,T,sc,L.q,sf)||B.top}finally{H3D.glatt=false}});
  const g=R.getSize(PR||(PR=new T.Vector2())),fx=g.x/CW;R.setScissor(0,0,(PX()+OX)*fx,g.y);R.setScissorTest(true);try{R.render(sc,cam)}finally{R.setScissorTest(false);sc.background=null}};
 B.nach=X=>{const S=B.S;if(!S)return;ctx.save();ctx.beginPath();ctx.rect(L0(),0,PX()-L0(),H);ctx.clip();const M0=K3D.M,sz=scene;K3D.M=SLEX.feld();try{VORSCHAU.bild3(S,(x,y,z)=>{const e=X.cam.matrixWorldInverse.elements;return e[2]*x+e[6]*y+e[10]*z+e[14]>-14?{x:-9999,y:-9999}:X.punkt(x,y,z)})}finally{K3D.M=M0;scene=sz}ctx.restore()};

 // ---------------------------------------------------------- MALEN
 const v=(x0,y0,x1,y1,...s)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);for(const[o,c]of s)g.addColorStop(o,c);return g};
 function karte(q){const f=q.s?EVOS.held(ci).st[q.s-1][q.wg]:null,c=f?f.c:'#8fd8ff',jetzt=q.s===st&&(!q.s||weg[st-1]===q.wg),im=q.s>0&&q.s<st&&weg[q.s-1]===q.wg,hi=fok===q.k&&!TOUCH.on,{x,y,w,h}=q;ctx.save();
  ctx.fillStyle='#05080f';ST.rund(x-1.5,y-1.5,w+3,h+4,7);ctx.fill();ctx.fillStyle=v(x,y,x+w,y+h,[0,jetzt?'#3a4c74':'#1b2c40'],[1,'#0e1826']);ST.rund(x,y,w,h,6);ctx.fill();ctx.save();ST.rund(x,y,w,h,6);ctx.clip();ctx.globalAlpha=jetzt?.75:im?.45:.25;ctx.fillStyle=v(x,0,x+w*.62,0,[0,c],[1,'rgba(10,18,30,0)']);ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;
  const B1=EVO3.bild?EVO3.bild(ci,q.s,q.wg):null,bw=q.s?46:40;if(B1){const k=q.s?Math.min((bw+6)/B1.width,(h+4)/B1.height):bw/B1.width;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(B1,x+bw/2+1-B1.width*k/2,q.s?y+h+1-B1.height*k:y-4,B1.width*k,B1.height*k)}else ST.gross(q.s?String(q.s):'*',x+bw/2,y+h/2-8,14,c);ctx.restore();
  if(q.s){const Q=ANZ.passt(f.n,w-bw-10,2,8);txt(q.s+(q.wg?'B':'A'),x+bw+5,y+8,6,c,'left');Q.L.forEach((l,i)=>txt(l,Math.min(x+bw+5,x+w-4-l.length*Q.g),y+(Q.L.length>1?20:25)+i*11,Q.g,jetzt?'#ffffff':'#c8d8e4','left'))}else{txt('GRUNDFORM',x+bw+8,y+6,8,jetzt?'#ffffff':'#c8d8e4','left');ANZ.zeile('SO STARTEST DU',x+bw+8,y+17,w-bw-14,'#9fc0d0','left',6)}
  ctx.strokeStyle=jetzt?'#ffd040':im?'#b98a2c':hi?'#ffffff':'#345066';ctx.lineWidth=jetzt?2.6:im?2:1.2;ST.rund(x,y,w,h,6);ctx.stroke();ctx.restore()}
 function baum(L){const Z=q=>[q.x+q.w/2,q.y],P=[L.find(q=>q.k==='f0')];for(let i=1;i<=st;i++)P.push(L.find(q=>q.s===i&&q.wg===weg[i-1]));
  ctx.lineCap='round';for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],x1=Z(b)[0],x0=a.s?Z(a)[0]:x1;for(const[c,w]of[['#05080f',6],['#ffd040',2.6]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,a.y+a.h+2);ctx.lineTo(x1,b.y-1);ctx.stroke()}}
  for(let i=0;i<3;i++)txt('STUFE '+(i+1),TX()+TW()/2,69+i*64,5,'#8fb0c4','center');for(const q of L)if(q.s!==undefined)karte(q)}
 // Verwandlung: Lichtstoss in der Farbe der Form
 function stoss(){const t=tick-blitz;if(t<0||t>26)return;const x=(L0()+PX())/2,y=118,u=t/26,c=farbe(),a=1-u;ctx.save();ctx.beginPath();ctx.rect(L0(),0,PX()-L0(),H);ctx.clip();ctx.globalCompositeOperation='lighter';const r=30+190*sanft(u*1.3),g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.3,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=a*a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  ctx.globalAlpha=a*.8;ctx.fillStyle=c;for(let i=0;i<14;i++){const w=i/14*6.283+t*.03,l=60+170*u*(i%2?1:.7);ctx.beginPath();ctx.moveTo(x+Math.cos(w-.04)*20,y+Math.sin(w-.04)*20);ctx.lineTo(x+Math.cos(w)*l,y+Math.sin(w)*l);ctx.lineTo(x+Math.cos(w+.04)*20,y+Math.sin(w+.04)*20);ctx.fill()}
  ctx.strokeStyle='#ffffff';ctx.lineWidth=5*a;ctx.beginPath();ctx.ellipse(x,190,20+150*u,(20+150*u)*.3,0,0,7);ctx.stroke();ctx.restore()}
 const satz=()=>{const e=pfad(vorher),f=form(e);if(!sk)return f?f.d:'TIPPE RECHTS EINE FORM AN';return f?f.sk[sk]:sk==='u'?AU.U[ci].n:AH.NAME[ci][sk==='a'?0:1]};
 function mal(){const L=knopfe(),l=L0(),px=PX();let z=0;if(fehler<3&&!B.tot)try{z=B3D.zeige({welt:0,szene:B,helden:[{id:'evo',ci}]})&&B.S&&B.S.ci===ci?B3D.da:0}catch(e){fehler++;console.error('EMENUE',e)}
  ctx.save();ctx.fillStyle=v(px,0,R0(),H,[0,'#142a3e'],[1,'#081320']);ctx.fillRect(px,-2,R0()-px+2,H+4);
  if(z<1){ctx.globalAlpha=1-z;ctx.fillStyle=v(0,0,0,H,[0,'#12283c'],[1,'#081320']);ctx.fillRect(l-2,-2,px-l+2,H+4);const s=EVOS.stufe(pfad(vorher)),b=EVO3.bild&&EVO3.bild(ci,s,s?weg[s-1]:0);if(b){const k=Math.min(180/b.width,170/b.height);ctx.imageSmoothingEnabled=true;ctx.drawImage(b,(l+px)/2-b.width*k/2,196-b.height*k,b.width*k,b.height*k)}else txt('LAEDT'+'.'.repeat((tick/20|0)%4),(l+px)/2-20,130,8,'#a8c4d0');ctx.globalAlpha=1}
  stoss();ctx.fillStyle=v(0,H-104,0,H,[0,'rgba(4,10,18,0)'],[.45,'rgba(4,10,18,.78)'],[1,'rgba(4,10,18,.95)']);ctx.fillRect(l-2,H-104,px-l+2,106);ctx.fillStyle=v(0,0,0,44,[0,'rgba(4,10,18,.7)'],[1,'rgba(4,10,18,0)']);ctx.fillRect(l-2,-2,px-l+2,46);ctx.fillStyle='#05080f';ctx.fillRect(px-1,-2,2,H+4);
  const e=pfad(vorher),f=form(e),c=farbe(),m=(l+px)/2,b=px-l-24,n=f?f.n:CHARS[ci].short,g=Math.min(17,b/n.length);ST.gross(n,m,186,g,c);
  {const t=satz(),pr=sk?SN[sk]+': ':'';const Q=ANZ.passt(pr+t,b,2,8);Q.L.forEach((q,i)=>txt(q,m,(Q.L.length>1?209:213)+i*11,Q.g,'#ffffff','center'))}
  if(vorher)ST.marke('VORHER',m,40,{al:'center',c:'#ffb08a',rand:'#ffb08a'});if(skin())txt('DEIN SKIN BLEIBT, DIE SKILLS WACHSEN',m+38,14,Math.min(6,(b-76)/36),'#a8c4d0','center');
  if(typeof EVO3!=='undefined'&&B.fertig!==ci+':'+e.join()&&z>0){ctx.fillStyle=c;for(let i=0;i<3;i++){ctx.globalAlpha=.3+.7*Math.max(0,Math.sin(tick*.16-i));circ(ctx,m-10+i*10,178,2.4,c)}ctx.globalAlpha=1}
  for(const q of L){const hi=fok===q.k&&!TOUCH.on;if(q.k[0]==='s'){const k=q.k[1];ST.knopf(q.x,q.y,q.w,q.h,SN[k],{art:sk===k?'gold':'norm',g:Math.min(8,(q.w-8)/SN[k].length),hi})}else if(q.k==='vor')ST.knopf(q.x,q.y,q.w,q.h,vorher?'NACHHER':'VORHER',{art:q.aus?'aus':vorher?'an':'norm',g:Math.min(8,(q.w-8)/7),hi})}
  const a=L[1],d=L[2];ST.knopf(a.x,a.y,a.w,a.h,'<',{g:14,hi:fok==='hl'});ST.knopf(d.x,d.y,d.w,d.h,'>',{g:14,hi:fok==='hr'});{const N=CHARS[ci].short,x=TX()+TW()/2;ST.gross(N,x,10,Math.min(16,(TW()-70)/N.length),GELB)}
  baum(L);const q=L[0];ST.knopf(q.x,q.y,q.w,q.h,'ZURUECK',{g:8,hi:fok==='zu'&&!TOUCH.on});
  const u=clamp((tick-t0)/7,0,1);if(u<1){ctx.fillStyle='rgba(5,14,24,'+(1-u)*.8+')';ctx.fillRect(l,0,CW,H)}ctx.restore();meldung(120,true)}

 // ---------------------------------------------------------- EINHAENGEN: liegt ueber Startbild, Startmenue SURVIVAL und Heldenauswahl
 const weg1=()=>{if(offen&&scene!==von)zu();return!offen};
 {const s0=stepMenu;stepMenu=function(){return weg1()?s0():schritt()};const d0=drawMenu;drawMenu=function(){return weg1()?d0():mal()}}
 {const s0=stepSelect;stepSelect=function(){return weg1()?s0():schritt()};const d0=drawSelect;drawSelect=function(){return weg1()?d0():mal()}}
 {const s0=step;step=function(){weg1();return s0()}}
 // Heldenauswahl im SURVIVAL: statt der alten Wahl vor dem Kampf steht dort der Knopf ENTWICKLUNGEN mit den Bildern aller Formen. Der Held steht in seiner Grundform da. Alle anderen Spielarten bleiben, wie sie sind
 const srv=()=>typeof sel!=='undefined'&&!!sel&&!!sel.srv,EK=()=>[RX,97,RW(),36];
 {const a0=AEVO.arr;AEVO.arr=s=>srv()?null:a0(s);const s0=AEVO.step;AEVO.step=function(side){if(!srv())return s0(side);if(clickR(...EK())||anyP(['KeyX'])){mouse.click=false;auf(sel.desc??sel.c[side])}};
  const d0=AEVO.draw;AEVO.draw=function(c,side){if(!srv())return d0(c,side);const[x,y,w,h]=EK(),hi=!TOUCH.on&&inR(x,y,w,h);ST.form(x,y,w,h,{art:'norm',r:6});if(hi)ST.rahmen(x,y,w,h,6,'#ffe48a');const tw=112,R=[[0,0],[1,0],[2,0],[3,0],[3,1]],bw=Math.min(30,(w-tw-10)/5);let n=0;ctx.save();ST.rund(x+1,y+1,w-2,h-5,5);ctx.clip();   // links die Schrift, rechts fuenf Formen: so liegt nichts aufeinander
   if(da(c))R.forEach(([s,q],i)=>{const b=EVO3.bild?EVO3.bild(c,s,q):null;if(!b)return;n++;const k=Math.min(bw/b.width,(h-7)/b.height);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,x+tw+4+bw*(i+.5)-b.width*k/2,y+h-5-b.height*k,b.width*k,b.height*k)});ctx.restore();
   const mx=n?x+tw/2+3:x+w/2;ANZ.zeile('ENTWICKLUNGEN',mx,y+(TOUCH.on?12:7),tw-4,GELB);if(!TOUCH.on)txt('[X]',mx,y+19,6,'#9fc0d0','center')}}
 return{auf,zu,knopfe,los,waehle,skill,weiter,B,get offen(){return offen},stand:()=>({offen,von,ci,st,weg:weg.slice(),sk,vorher,fehler,tot:B.tot,bereit:!!B.S,key:B.S&&B.S.key,k:B.S&&B.S.k,t:B.S&&B.S.t,ende:B.S&&B.S.ende})}})();
