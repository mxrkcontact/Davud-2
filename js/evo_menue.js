// Fallen Thrones - ENTWICKLUNGEN im Startmenue und in der Heldenauswahl: alle Formen als Figur, dazu die Vorschau der Skills. Verzeichnis: evo.js
// =====================================================================================
// EVOM = Uebungskampf fuer die Vorschau: der Held in genau einer Form gegen echte Monster, gerechnet mit dem echten Spielcode (H3.hero, H3.world) auf dem leeren Boden des Lexikons.
// Wv.evoV = true sagt survival_evo.js: nur die Regeln der Skills und die Grundwerte, keine Erfahrung, keine Auswahl.
// =====================================================================================
// Im SURVIVAL traegt die Form ihre eigenen Farben: die alten Farbzusaetze der Entwicklungen (lookC in wellen.js) gelten dort nicht, dafuer waechst die Figur je Stufe (EVO3.gross)
{const l0=lookC,C=new Map();lookC=function(ci,e){if(!e||typeof EVOS==='undefined'||!EVOS.an())return l0(ci,e);const s=EVOS.stufe(e),b=l0(ci,null);if(!s)return b;const k=ci+':'+s;let c=C.get(k);if(!c)C.set(k,c=Object.assign({},b,{scale:b.scale*EVO3.gross(ci,s)}));return c}}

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
  if(k==='s')return[[0,72,'fisch'],[.38,98,'krabbe'],[-.36,92,'fisch'],[.12,124,'fisch'],[-.2,130,'krabbe']];
  const n=ci===16||ci===13||ci===15?.62:1;for(const q of[[0,86,'krabbe'],[.42,98,'fisch'],[-.42,96,'fisch'],[.2,128,'fisch'],[-.22,126,'krabbe'],[.62,132,'fisch'],[-.62,130,'fisch']])L.push([q[0],q[1]*n,q[2]]);return L}
 const leer=ci=>({ax:0,ay:0});
 // Neuer Durchlauf. evo = [Weg,Weg,Weg,-1], k = 'a' 's' 'u' oder '' (nur stehen)
 function neu(ci,evo,k,o={}){const V={P:[],M:[],proj:[],tw:[],al:[],wave:1,phase:'fight',pt:0,bt:0,q:[],spT:0,frame:300,mid:1000,np:1,over:null,qn:0,banner:'',bsub:'',df:1,arena:true,am:'tdm',ami:0,world:o.welt|0,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[],wl:[],bar:[],lat:[],v3:true,map3d:99,bau:[],bfl:[],evoV:true,
   srv:{welle:1,phase:'kampf',pt:0,geld:[0],uebrig:0,rekord:0,warte:[],kills:0,n:0,df:1,w:o.welt|0,boss:null,rd:[]}};
  const s={V,G:null,id:'evo'+ci,art:'arena',parts:[],texts:[],fxs:[],d3:true,t:0,ci,evo,k,held:null,puppen:[],W:new Map(),X:new Map(),druck:0,ende:0,o};
  drin(s,()=>{const V=Wv,[cx,cy]=mitte(),p=mkWP(0,ci);Object.assign(p,{team:0,bot:false,t:'hero',isHero:true,id:900,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x:cx,y:cy,spT:0,haN:0,faT:0,trT:0});
   p.base=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci));p.maxhp=p.hp=p.base;p.st.crit=-1;p.evo=evo.slice();p.evoQ=[];p.ka=V.frame;p.uc=0;p.it={};if(o.sk!==undefined)p.skin=o.sk;V.P=[p];s.held=p;LEBEN.init(V);SPRUNG.init(V);p.ef=null;p.evq=null;p.evt=null;if(typeof SEVO!=='undefined'){SEVO.werte(p);p.hp=p.maxhp}
   if(k)for(const[a,d,art]of stellung(ci,k)){const m=SURV.spawn(art,0,0);if(!m)continue;m.x=cx+Math.cos(BLICK+a)*d;m.y=cy+Math.sin(BLICK+a)*d/YS;m.z=0;m.f=-1;m.aim=BLICK+a+Math.PI;m.maxhp=Math.round(m.maxhp*(o.zaeh||4));m.hp=m.maxhp;m.cd=1e9;m.sp*=.18}
   H3.place(p);p.aim=p.la=BLICK;p.f=1;p.sx=p.x;p.sy=p.y});
  s.hx=s.held.x;s.hy=s.held.y;s.hz=s.held.z||0;return s}
 const frei=p=>!isAtk(p)&&!p.luft&&!p.rush&&!(p.dash>0);
 function schritt(s){s.t++;const t=s.t;drin(s,()=>{const V=Wv,p=V.P[0],i=leer(),k=s.k;puls();V.frame++;for(const a of V.al){const x=s.X.get(a);if(x){x[0]=a.x;x[1]=a.y;x[2]=a.z||0}else s.X.set(a,[a.x,a.y,a.z||0])}s.hx=p.x;s.hy=p.y;s.hz=p.z||0;
   p.hp=p.maxhp;for(const m of V.al)if(m.mon&&m.cd<1e8)m.cd=1e9;
   if(k&&!s.ende){if(k==='u'&&t<VOR)p.uc=100;
    if(t===VOR){i[k==='a'?'light':k==='s'?'special':'ulti']=true;s.druck=1}
    else if(k==='a'&&s.druck<(s.o.mal||4)&&t>VOR+8&&frei(p)){i.light=true;p.amo=3;s.druck++}
    else if(k==='u'&&p.br>0&&frei(p)&&t%4===0)i.light=true;
    const ruht=frei(p)&&!V.proj.some(q=>!q.dead)&&!(p.br>0)&&!(p.spin>0)&&s.druck>=(k==='a'?s.o.mal||4:1);if(ruht&&t>VOR+26||t>(k==='u'?330:250))if(++s.ruh>24||s.ruh!==s.ruh)s.ende=t;if(!ruht&&t<=250)s.ruh=0;s.ruh=s.ruh||0}
   if(k==='s'&&t<VOR)p.cd=0;
   arEnemies();if(p.stun>0){p.stun--}if((p.kvx||p.kvy)&&!(p.stp>0)){p.x+=p.kvx;p.y+=p.kvy;p.kvx*=.8;p.kvy*=.8;if(Math.abs(p.kvx)+Math.abs(p.kvy)<.1)p.kvx=p.kvy=0}
   V.M=V.en[0]||[];H3.hero(p,i);if(p.invis>0)p.invis--;H3.world();const Q=p.evq;if(Q)for(let j=Q.length-1;j>=0;j--)if(--Q[j][0]<=0){const f=Q.splice(j,1)[0][1];SEVO.sicht(p,f)}V.M=[];outEv.length=0});return s}
 const puls=()=>{for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l--;if(p.g>0&&p.y>=p.gy){p.y=p.gy;p.vx=0;p.vy=0}}halt(parts);for(const t of texts){t.y-=.45;t.l--}halt(texts);for(const f of fxs)f.l--;halt(fxs)},halt=L=>{let j=0;for(const o of L)if(o.l>0)L[j++]=o;L.length=j};
 // Blickrichtung wie head() in arena3d.js: im Angriff die Zielrichtung, sonst die Laufrichtung
 function blick(s,a,x,y){let h=s.W.get(a);if(!h){h={x,y,a:typeof a.aim==='number'?a.aim:a.f>0?0:Math.PI,tk:tick};s.W.set(a,h)}if(h.tk===tick)return h.a;h.tk=tick;const dx=x-h.x,dy=(y-h.y)*YS,d=Math.hypot(dx,dy);h.x=x;h.y=y;let z=h.a;const atk=!!a.rush||!!a.mv&&isAtk(a);if((atk||a.act==='attack'||a.act==='light'||a.act==='special')&&typeof a.aim==='number')z=a.aim;else if(d>.12&&d<14&&a.act!=='hit'&&!a.down)z=Math.atan2(dy,dx);
  const df=Math.atan2(Math.sin(z-h.a),Math.cos(z-h.a))||0;h.a+=df*(atk?.45:.2);return h.a}
 // Figuren und Effekte in die Szene sc malen (fuer dieses eine Bild ist es eine Runde). sf = Bruchteil zwischen zwei Schritten
 function male(s,T,sc,q,sf=1){const V=s.V,sz=scene,M0=K3D.M,W0=Wv;let top=0;scene='arena';K3D.M=F0();Wv=V;
  try{H3D.begin(T,sc,q);const p=s.held,g=(a,b)=>a+(b-a)*sf,fl=p.flash;p.flash=0;try{top=H3D.hero(p,g(s.hx,p.x),g(s.hz||0,p.z||0),g(s.hy,p.y)*YS,blick(s,p,p.x,p.y)+(s.dreh||0),1,null,AH.BILD)}finally{p.flash=fl}
   const N=V.al.length?H3D.knechte(V.al):[];V.al.forEach((a,i)=>{const o=s.X.get(a)||[a.x,a.y,a.z||0];if(N[i])H3D.ally(a,N[i].n,g(o[0],a.x),g(o[2],a.z||0),g(o[1],a.y)*YS,blick(s,a,a.x,a.y),null,AH.BILD/.82)});H3D.end()}
  finally{Wv=W0;scene=sz;K3D.M=M0}return top}
 return{neu,schritt,male,drin,mitte,BLICK,VOR,info:()=>({fehler})}})();
