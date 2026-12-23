// Fallen Thrones - NEUE BEWEGUNGEN der flachen Figuren in Wellen und Duell (A372). NUR BILD, nie Spielregel
// =====================================================================================
// Muss NACH animationen.js und figuren.js geladen werden. Die gezeichneten Posen bleiben, hier kommen zwei Dinge dazu:
//   1. ZEIT (heroAtkPose): schnell ausholen und gespannt warten, zuschlagen, kurz stehen, weich zurueck. Der Treffer liegt weiter genau bei mv.s, die Dauer bleibt.
//   2. FEDERN (drawFighter): Waffe, Arme, Kopf und Oberkoerper ziehen weich nach, ein Wechsel der Bewegung springt nie, dazu Stauchen beim Landen und Strecken im Sprung.
// Die Figur wird am Ort des letzten Bildes wiedererkannt, darum klappt es fuer Helden, Gegner und Bosse und auch beim Online-Gast.
const FLACH=(()=>{
 if(typeof drawFighter==='undefined'||typeof heroAtkPose==='undefined'||typeof PK==='undefined')return null;
 const klemm=(v,a,b)=>v<a?a:v>b?b:v,weich=u=>u*u*(3-2*u),auf=u=>1-(1-u)*(1-u)*(1-u),A={an:true},WI=['wa','fa1','fa2','ba1','ba2','wbo'];
 // ---------------------------------------------------------- ZEIT
 const h0=heroAtkPose;
 heroAtkPose=function(F){const m=F.mv;if(!A.an||!m||!(m.s>=4)||F.at>=m.s+m.a+m.r+1)return h0(F);const k=F.at,e=m.s+m.a;let q=k;
  if(k<m.s){const u=k/m.s,z=.68;q=m.s*(u<z?.9*auf(u/z):.9+.1*Math.pow((u-z)/(1-z),2));if(k>=m.s-.5)q=Math.min(q,m.s-.01)}   // ausholen, lauern, los
  else if(k>=e){const n=m.r+1,u=klemm((k-e)/n,0,1),h=Math.min(.16,2.4/n);q=e+n*(u<h?.12*u:.12*h+(1-.12*h)*weich((u-h)/(1-h)))}   // erst stehen, dann weich zurueck
  if(q===k)return h0(F);const G=Object.create(F);G.at=q;return h0(G)};
 // ---------------------------------------------------------- FEDERN: g wie stark ein Wert nachzieht, k Zug, d Nachschwingen
 const FE={wa:[.9,.1,.8],wbo:[.5,.1,.8],fa2:[.55,.13,.78],fa1:[.3,.16,.76],ba2:[.6,.12,.79],ba1:[.4,.14,.77],hd:[.7,.1,.82],lean:[.35,.13,.8]},NA=Object.keys(FE),MX={wa:.7,wbo:.5,fa2:.4,fa1:.3,ba2:.45,ba1:.35,hd:.3,lean:.16};
 const ALLE=new WeakMap();let gT=-1;
 function finde(C,x,y){let L=ALLE.get(C);if(!L)ALLE.set(C,L=[]);let b=null,bd=34;for(let i=L.length-1;i>=0;i--){const s=L[i];if(tick-s.t>6||tick<s.t){L.splice(i,1);continue}if(s.t===tick&&(s.x!==x||s.y!==y))continue;const d=Math.abs(s.x-x)+Math.abs(s.y-y);if(d<bd){bd=d;b=s}}
  if(!b){b={t:tick-1,x,y,vx:0,vy:0,p:null,v:{},a:{},w:{},D:{},q:0,qv:0,fl:0,ph:(Math.abs(x*3.7+y*1.3)|0)%300,neu:1};L.push(b)}return b}
 const wink=v=>v-6.28318*Math.round(v/6.28318);
 function pose(s,p,x,y,f,o){const dt=klemm(tick-s.t,0,4);if(dt===0&&s.Z)return s.Z;
  const vx=(x-s.x)*f/Math.max(1,dt),vy=(y-s.y)/Math.max(1,dt),ax=s.neu?0:klemm(vx-s.vx,-4,4),ay=s.neu?0:klemm(vy-s.vy,-6,6);s.x=x;s.y=y;s.vx=vx;s.vy=vy;s.t=tick;
  const P0=s.p,n={};let wild=0;if(P0)for(const k of PK){let v=(p[k]||0)-(P0[k]||0);if(WI.includes(k))v=wink(v);n[k]=v/Math.max(1,dt)}
  // Springt die Haltung in einem Bild weit, wird der Abstand gemerkt und laeuft weich aus. Der Schlag selbst (viele Werte schnell in Folge) bleibt hart
  if(P0){for(const k of PK)wild+=Math.abs(n[k])*(k==='hx'||k==='hy'?.1:1);const ruhe=(s.wi||0)<.8;if(wild>1.5&&ruhe&&!o.atk)for(const k of PK)s.D[k]=(s.D[k]||0)-n[k]*dt;s.wi=wild}
  const Z=Object.assign({},p),r=Math.pow(o.flash>0?.45:.7,dt);for(const k in s.D){s.D[k]*=r;if(Math.abs(s.D[k])<.004)delete s.D[k];else Z[k]=(Z[k]||0)+s.D[k]}
  const hart=o.atk?.35:1;for(const k of NA){const[g,z,d]=FE[k];let a=s.a[k]||0,w=s.w[k]||0;const v=n[k]||0,b=klemm(v-(s.v[k]||0),-.6,.6);s.v[k]=v;w-=b*g*hart;if(k==='lean')w-=ax*.012;if(k==='hd')w-=ax*.02-ay*.012;if(k==='ba2'||k==='fa2')w-=ax*.02;if(k==='wa')w-=ax*.025;
   for(let i=0;i<dt;i++){w=(w-a*z)*d;a=klemm(a+w,-MX[k],MX[k])}s.a[k]=a;s.w[k]=w;Z[k]=(Z[k]||0)+a*(o.atk?.5:1)}
  // Treffer: der Koerper gibt nach. Stauchen beim Landen, Strecken im Sprung
  const fl=o.flash>0?1:0;if(fl&&!s.fl){s.w.hd=(s.w.hd||0)-.16;s.w.lean=(s.w.lean||0)-.07;s.w.ba2=(s.w.ba2||0)+.18;s.qv-=.05}s.fl=fl;
  s.qv-=klemm(-ay*.011,-.06,.06);if(o.atk&&!s.at)s.qv+=.035;if(!o.atk&&s.at)s.qv-=.03;s.at=o.atk?1:0;for(let i=0;i<dt;i++){s.qv=(s.qv-s.q*.16)*.8;s.q=klemm(s.q+s.qv,-.16,.14)}
  // Stehen: jede Figur atmet in ihrem eigenen Takt und verlagert das Gewicht
  if(wild<.12&&!o.atk&&Math.abs(vx)<.2&&!((p.lean||0)>1)){s.st=Math.min(1,(s.st||0)+.04)}else s.st=(s.st||0)*.8;
  if(s.st>.01){const t=tick+s.ph;Z.hd=(Z.hd||0)+.07*s.st*Math.sin(t*.031);Z.lean=(Z.lean||0)+.022*s.st*Math.sin(t*.043);Z.wa=(Z.wa||0)+.05*s.st*Math.sin(t*.043-.8)}
  s.p=Object.assign({},p);s.neu=0;s.Z=Z;return Z}
 const d0=drawFighter;
 drawFighter=function(c,C,x,y,f,p,k=1,o={}){if(!A.an||!o.shadow||!C||typeof C!=='object'||!p)return d0(c,C,x,y,f,p,k,o);
  const s=finde(C,x,y);if(s.f&&s.f!==f){for(const q in s.D)delete s.D[q]}s.f=f;const Z=pose(s,p,x,y,f,o),q=s.q;if(Math.abs(q)<.004)return d0(c,C,x,y,f,Z,k,o);
  const gy=o.gy??y,b=y<gy-4?y-20*(C.scale||1)*k:gy;c.save();c.translate(x,b);c.scale(1-q*.7,1+q);c.translate(-x,-b);try{return d0(c,C,x,y,f,Z,k,o)}finally{c.restore()}};
 return A})();
