// Fallen Thrones - SURVIVAL GEGENEINANDER: SCHWEBENDE TRUPPEN. Nur Bild, nie Spielregel.
// Was man dem Gegner schickt, schwebt als durchsichtige 3D-Figur ueber seinem Bodenkreis und faellt dann herunter: unter dem Finger, in der Reihe (SDBILD.ziele), in der Pause schon gesetzt (Q.q) und als
// Bodenkreis a_dseele (survival_duell.js, 1,5 s: erst schweben, die letzten FALL Bilder fallen). Den Fall sehen beide Seiten, auch Gaeste: die Sorte steckt im Geschoss (col = Sorte + 1).
// Es sind keine Eintraege in Wv.al: die Figuren kommen kurz vor H3D.end dazu, mit eigenen Schluesseln gei0, gei1 ... (Pool in helden3d.js). Hoechstens MAX zugleich, der Rest bleibt beim Zeichen am Boden.
// Gelandete steigen sonst aus dem Boden (act rise). Geschickte (ge) stehen im Bild gleich da und federn kurz, die Regel (30 Bilder harmlos) bleibt.
// =====================================================================================
const SDGEIST=(()=>{
 if(typeof H3D==='undefined'||!H3D||!H3D.NEU)return{hat:()=>false,hoehe:()=>0};
 const D=SDUELL,FALL=26,MAX=()=>TOUCH.on?9:14,H0=[52,56,66,92],YS=()=>K3D.YS;
 let AN=false,DA=new Set();
 // Hoehe ueber dem Boden beim Alter k eines Bodenkreises
 const hoehe=(k,st)=>{const h=H0[st|0],a=D.VOR-FALL;if(k<a)return h*(1.35-.35*ease(clamp(k/14,0,1)))+Math.sin(k*.11)*2.5;const u=clamp((k-a)/FALL,0,1);return h*(1-u*u)};
 // Deckkraft: a.gei gewinnt vor der eigenen Regel der Figur (Sterben)
 const haken=()=>{if(haken.f)return;haken.f=1;for(const W of D.SORTEN)for(const k of W){const kd=(SURV.W(k.a)||{}).fig||k.a,N=H3D.NEU[kd]&&H3D.NEU[kd].kn;if(!N||N.gei)continue;N.gei=1;const a0=N.al;N.al=a=>a.gei!=null?a.gei:a0?a0(a):a.act==='die'?clamp(1-(a.at-16)/14,0,1):1}
  const a1=H3D.ally;H3D.ally=function(a,id,x,y,z,w,tc,gr=1){if(!AN||!a||!a.ge||!a.mon||a.act!=='rise')return a1.apply(this,arguments);const u=clamp(a.at/12,0,1),f=1-.16*Math.sin(u*Math.PI);a.act='idle';try{return a1(a,id,x,y,z,w,tc,gr*f)}finally{a.act='rise'}}};
 const FI=new Map();   // je Sorte ein gleichbleibendes Schein-Monster
 function figur(i){const w=Wv.srv.w|0,s=w+'|'+i;let a=FI.get(s);if(a)return a;const k=D.sorten()[i],K=k&&SURV.W(k.a);if(!K)return null;const st=k.st|0;
  a={kind:K.fig||k.a,art:k.a,t:K.boss?'mboss':K.schwer?'mons':'mon',o:-1,team:-1,act:'idle',at:0,flash:0,hp:1,maxhp:1,el:st===1||st===2?1:0,boss:st===3,r:st===2?17:K.r||9,x:0,y:0,f:1};FI.set(s,a);return a}
 function setze(n,i,x,y,h,al){const a=figur(i);if(!a)return false;const p=Wv.P.filter(q=>q&&!q.gone&&q.side===D.halb({y})).sort((q,r)=>Math.hypot(q.x-x,q.y-y)-Math.hypot(r.x-x,r.y-y))[0];
  a.x=x;a.y=y;a.at=tick%6000;a.gei=al;a.flash=al<.85?2:0;   // flash: etwas heller, wie ein Geist
  const w=p?Math.atan2((p.y-y)*YS(),p.x-x):Math.PI;return!!H3D.ally(a,'gei'+n,x,K3D.hAt(x,y)+h,y*YS(),w,null,AH.BILD/.82*(a.t==='mons'?1.1:1)*(a.boss?1:1+.4*Math.min(1,h/52)))}   // oben etwas groesser, beim Fallen schrumpft sie auf das wahre Mass
 // Plaetze der Figuren einer Sorte: der Schwarm steht zu dritt (wie SDUELL trupp)
 const platz=(k,x,y)=>{const L=[[x,y]];for(let i=1;i<k.z;i++)L.push([x+Math.cos(i*2.1)*20,y+Math.sin(i*2.1)*16]);return L};
 function zeichne(){const V=Wv,m=MAX(),K=D.sorten();let n=0;DA.clear();
  for(const q of V.proj)if(q.t==='a_dseele'&&!q.dead&&q.col>0&&n<m){const k=K[q.col-1];if(k&&setze(n,q.col-1,q.x,q.y,hoehe(q.age|0,k.st),q.age>D.VOR-FALL?.9:.7*clamp((q.age|0)/6,.3,1)))n++}
  if(!SDBILD.offen())return;const p=.62+.1*Math.sin(tick*.12),h=k=>H0[k.st|0]+Math.sin(tick*.11)*2.5;
  for(const z of SDBILD.ziele()){const k=K[z.i];if(!k)continue;for(const[x,y]of platz(k,z.x,z.y))if(n<m&&setze(n,z.i,x,y,h(k)+(z.zieh?6:0),z.ok?p+.1:.22))n++}
  for(const q of V.du.q){if(q.z!==1-D.ich()||n>=m)continue;const k=K[q.i];if(!k)continue;let g=0;for(const[x,y]of platz(k,q.x,q.y))if(n<m&&setze(n,q.i,x,y,h(k),p)){n++;g=1}if(g)DA.add(q.id)}}
 {const e0=H3D.end;H3D.end=function(){if(AN)try{zeichne()}catch(e){if(!zeichne.f){zeichne.f=1;console.error('SCHWEBEN',e)}}return e0.apply(this,arguments)}}
 // Nur im Bild der Runde, nicht in Menue und Vorschau
 {const d0=drawArena;drawArena=function(){const an=D.da()&&A3D.on&&Wv.phase==='fight';if(!an)return d0();haken();AN=true;try{return d0()}finally{AN=false}}}
 return{hoehe,hat:q=>DA.has(q.id),FALL,anzahl:()=>DA.size}})();
