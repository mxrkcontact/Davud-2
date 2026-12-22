// Fallen Thrones - 3 gegen 3: WUCHT. Wer hat mich getroffen, roter Rand, Ruck und Herzschlag, kleinere Funken bei fremden Kaempfen, Portraet auf der K.o.-Tafel.
// =====================================================================================
// Nur Bild und Gefuehl, nie Spielregel. Der Kamerastoss selbst steckt in KAM.stoss (kamera.js), das Wegfliegen beim K.o. in TOD.flug (sterben.js).
const WUCHT=(()=>{
 const an=()=>!!(Wv&&Wv.arena&&scene==='arena');
 // ---------------------------------------------------------- WER HAT WEN GETROFFEN
 // VON[Platz] = [Platz des Angreifers, Zeitpunkt]. Der Host merkt es beim Treffer, Gaeste bekommen es im Schnappschuss (vo)
 const VON=[],FRISCH=14;let V0=null,jetzt=null;
 const neu=()=>{if(V0!==Wv){V0=Wv;VON.length=0;rot=tief=puls=ph=0;alt=-1}};
 const von=p=>{const a=p&&VON[p.slot];return a&&V0===Wv&&tick-a[1]<FRISCH&&Wv.P[a[0]]||null};
 const h0=hitArena;hitArena=function(p,m,b,o){if(!p||!m||p.slot===undefined)return h0(p,m,b,o);neu();const a=jetzt;jetzt=[p.slot,m.isHero?m.slot:-1];const q=m.isHero&&m!==p,w=q&&VON[m.slot];if(q)VON[m.slot]=[p.slot,tick];try{const r=h0(p,m,b,o);if(q&&!r)VON[m.slot]=w;return r}finally{jetzt=a}};
 const n0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&an()&&VON.some(a=>a&&tick-a[1]<4))o.vo=Wv.P.map((p,i)=>VON[i]&&tick-VON[i][1]<4?VON[i][0]:-1);return n0(o)};
 const l0=applyArenaSnap;applyArenaSnap=function(d){if(d.vo){neu();d.vo.forEach((v,i)=>{if(v>=0)VON[i]=[v,tick]})}l0(d)};
 // ---------------------------------------------------------- FUNKEN: fremde Kaempfe kleiner. Das Ereignis traegt mit, wer schlaegt (wr) und wer getroffen wird (op)
 const KLEIN=new Set(['spark','slash','puff','crit','zap']);
 const e0=ev;ev=function(e){if(jetzt&&KLEIN.has(e.k)&&an()){e.wr=jetzt[0];e.op=jetzt[1]}return e0(e)};
 const x0=execEvent;execEvent=function(e){if(e.wr===undefined||!an())return x0(e);const ich=mySlot(),g=e.wr===ich||e.op===ich?1:KLAR3.fremd(Wv.P[e.wr]);if(g>=1)return x0(e);
  const P=parts,F=fxs;parts=[];fxs=[];try{x0(e)}finally{const a=parts,b=fxs;parts=P;fxs=F;for(let i=0,n=Math.ceil(a.length*g);i<n;i++)parts.push(a[i*a.length/n|0]);for(const f of b){f.gr=g;fxs.push(f)}}};
 const d0=drawFX;drawFX=function(){const f=fxs.length===1?fxs[0]:null;if(!f||!(f.gr<1))return d0();ctx.save();ctx.globalAlpha*=.55+.45*f.gr;if(f.x!==undefined){ctx.translate(f.x,f.y);ctx.scale(f.gr,f.gr);ctx.translate(-f.x,-f.y)}try{d0()}finally{ctx.restore()}};
 // ---------------------------------------------------------- TREFFER AUF MICH: roter Rand, Ruck vom Angreifer weg, Herzschlag bei wenig Leben
 const WENIG=.3;let rot=0,tief=0,puls=0,ph=0,alt=-1,rb=null;
 const s0=stepArena;stepArena=function(){s0();if(!an())return;neu();const p=Wv.P[mySlot()];rot*=.93;puls*=.88;if(!p||p.down||Wv.phase!=='fight'){alt=-1;tief*=.9;ph=.8;return}
  const weg=alt>0?(alt-p.hp)/p.maxhp:0,q=p.hp/p.maxhp;alt=p.hp;
  if(weg>.008){const s=clamp(.3+weg*3.2,.3,1),k=von(p);rot=Math.max(rot,s);if(weg>.03&&k&&k!==p)KAM.stoss(p.x-k.x,(p.y-k.y)*1.25,2.5+6*s)}
  if(q>=WENIG){tief*=.92;ph=.8;return}
  tief+=(1-tief)*.1;const v=ph;ph+=1/(34+60*q);if(v<1&&ph>=1){ph-=1;puls=1;sfx('herz')}else if(v<.2&&ph>=.2)puls=Math.max(puls,.7)};
 // Der Rand ist einmal vorgerechnet und wird nur noch gross gezogen. Er liegt unter der ganzen Anzeige und laesst die Mitte frei
 function bildRand(){const c=document.createElement('canvas'),b=96,h=54;c.width=b;c.height=h;const g=c.getContext('2d'),G=g.createRadialGradient(b/2,b/2,b*.31,b/2,b/2,b*.64);G.addColorStop(0,'rgba(255,20,36,0)');G.addColorStop(.55,'rgba(240,14,32,.42)');G.addColorStop(1,'rgba(200,0,20,1)');g.setTransform(1,0,0,h/b,0,0);g.fillStyle=G;g.fillRect(0,0,b,b);return c}
 function rand(){const a=Math.min(.92,rot*.8*(typeof SRUHE!=='undefined'?SRUHE.rot():1)+tief*(.16+.42*puls));if(a<.02)return;ctx.save();ctx.globalAlpha=a;ctx.drawImage(rb||(rb=bildRand()),-OX,0,CW,H);ctx.restore()}
 const a0=arenaHUD;arenaHUD=function(){if(an()&&Wv.phase==='fight')rand();a0()};
 // ---------------------------------------------------------- PORTRAET: Kopf und Schultern des Siegers im neuen Look, freigestellt
 // Zwei Aufnahmen vor Schwarz und Weiss ergeben die Deckung (wie in buehne3d.js). Gemacht wird ein Bild je Held im Vorspann, kurz bevor das richtige Kampfbild gemalt wird: zu sehen ist davon nichts
 const FO=new Map(),GR=[180,168];let cam=null,ca=null,cg=null,fehl=0;
 const schl=p=>p.ci+':'+(p.evo?p.evo.join():'')+'~'+SKINS.von(p);   // hinten die Skin-Nummer (skins.js)
 function knips(q){const k=schl(q);if(FO.has(k)||fehl>2||!A3D.on||!H3D.on||!cv.style)return false;const L=A3D.leihe(true);if(!L)return false;if(FO.size>40)FO.clear();FO.set(k,null);
  const{T,R,gl,scene:S,sun}=L,pr=R.getPixelRatio(),sz=R.getSize(new T.Vector2()),f=Math.min(1,sz.y*pr/GR[1],sz.x*pr/GR[0]),w=Math.floor(GR[0]*f),h=Math.floor(GR[1]*f),bg=S.background,fn=S.fog&&S.fog.near,ff=S.fog&&S.fog.far,au=R.shadowMap.autoUpdate,
   da=S.children.filter(o=>o.visible&&!o.isLight&&o!==sun.target),V=Wv,K=[KLAR3.rand,KLAR3.ich,KLAR3.duenn],hA=K3D.hAt,he=FX3.held;
  try{for(const o of da)o.visible=false;let top=0;const p={slot:'foto',name:'',tw:{},st:{range:1},hp:100,maxhp:100,stk:{},it:{},up:{},aim:0,inv:0,flash:0,stun:0,shield:0,dashD:1,ci:q.ci,skin:q.skin,evo:q.evo||null,at:20,act:'idle',mv:null,down:false,x:0,y:0,team:0,f:1};
   try{Wv={arena:true,phase:'fight',am:'tdm',win:0,P:[p,p,p,p,p,p],prin:[],M:[],proj:[],al:[],world:V.world,frame:0};K3D.hAt=()=>0;KLAR3.rand=()=>null;KLAR3.ich=()=>false;KLAR3.duenn=()=>.8;FX3.held=()=>{};for(let i=0;i<2;i++){H3D.begin(T,S,L.q);top=H3D.hero(p,0,0,0,B3D.blick(q.ci)+.02,1,null)}}
   finally{Wv=V;K3D.hAt=hA;[KLAR3.rand,KLAR3.ich,KLAR3.duenn]=K;FX3.held=he}
   if(!top)return false;
   if(!cam)cam=new T.PerspectiveCamera(26,1,10,2000);const vh=top*.86,hh=top*.70,d=vh/2/Math.tan(13*Math.PI/180);cam.aspect=w/h;cam.position.set(0,hh+d*.08,d);cam.lookAt(0,hh,0);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
   sun.position.set(130,260,190);sun.target.position.set(0,10,-40);sun.target.updateMatrixWorld();R.shadowMap.autoUpdate=false;if(S.fog){S.fog.near=5e4;S.fog.far=6e4}
   if(!ca){ca=document.createElement('canvas');cg=ca.getContext('2d',{willReadFrequently:true})}ca.width=w*2;ca.height=h;R.setViewport(0,0,w/pr,h/pr);R.setScissor(0,0,w/pr,h/pr);R.setScissorTest(true);const D=[];
   for(const b of[0,1]){S.background=new T.Color(b?0xffffff:0);R.render(S,cam);cg.drawImage(gl,0,gl.height-h,w,h,b*w,0,w,h)}for(const b of[0,1])D.push(cg.getImageData(b*w,0,w,h));   // erst beide malen, dann lesen: nur einmal auf die Grafikkarte warten
   const s=D[0].data,e=D[1].data;for(let i=0;i<s.length;i+=4){const al=255-Math.max(0,((e[i]-s[i])+(e[i+1]-s[i+1])+(e[i+2]-s[i+2]))/3),z=al>4?255/al:0;for(let j=0;j<3;j++)s[i+j]=Math.min(255,s[i+j]*z);s[i+3]=al<5?0:al}
   const r=document.createElement('canvas');r.width=w;r.height=h;r.getContext('2d').putImageData(D[0],0,0);FO.set(k,r);return true}
  catch(e){fehl++;console.warn('Portraet uebersprungen',e);return false}
  finally{for(const o of S.children)if(!o.isLight&&o!==sun.target)o.visible=false;for(const o of da)o.visible=true;S.background=bg;if(S.fog){S.fog.near=fn;S.fog.far=ff}R.shadowMap.autoUpdate=au;R.setScissorTest(false);R.setViewport(0,0,sz.x,sz.y)}}
 // Nur im Vorspann, nie beim eigenen K.o. mitten im Kampf (zwei Extra-Bilder und Zuruecklesen waren dort ein Haenger). Hat sich der Sieger inzwischen veraendert, nimmt bild() die Aufnahme aus dem Vorspann
 const z0=drawArena;drawArena=function(){const V=Wv;if(an()&&A3D.on&&V.phase==='intro'&&tick%6===0){const p=V.P.find(p=>p&&p.slot!==mySlot()&&!FO.has(schl(p)));if(p)knips(p)}return z0()};
 // Malt das Portraet in den Kasten x,y,b,h (Unterkante = Rand der Tafel). false = kein 3D-Bild da, dann malt warten.js die alte Figur
 function bild(p,x,y,b,h,t=99){if(!A3D.on)return false;let c=FO.get(schl(p));if(!c)for(const[k,b]of FO)if(b&&k.startsWith(p.ci+':')&&k.endsWith('~'+SKINS.von(p)))c=b;c=c||B3D.foto(p.ci,'kopf',SKINS.von(p));if(!c)return false;const u=clamp(t/9,0,1),k=1+.22*(1-u)*(1-u),g=h*k,w=g*c.width/c.height;ctx.drawImage(c,x+b/2-w/2,y+h-g,w,g);return true}
 return{von,bild,knips,fotos:FO,info:()=>({rot,tief,puls,hp:alt,fotos:[...FO].map(([k,c])=>k+(c?'':' fehlt'))})}})();
