// Fallen Thrones - 3 gegen 3: SIEGERPOSE AUF DER KARTE (212). Nach der Zeitlupe jubelt das Siegerteam dort, wo der letzte Punkt fiel, dann kommt das Ergebnis
// Der Host stellt die Helden auf (stell), die Gaeste sehen es ueber den Schnappschuss. Zeiten und Blick: MB in arena_team.js. Die Runde ist vorbei, Punkte und Zahlen bleiben unberuehrt
// =====================================================================================
const JUBEL3=(()=>{
 const YS=1.25;
 // Freier, ebener Platz fuer n Helden in einer Reihe, so nah wie moeglich an (x,y). quer: die Reihe laeuft ueber die Karte (3D schaut von der Seite)
 function platz(x,y,n,quer){const V=Wv,M=V.v3?K3D.M:null,B=arBs(V.win),ab=quer?30:40,orte=(a,b)=>Array.from({length:n},(_,i)=>{const k=i?(i%2?1:-1)*Math.ceil(i/2)*ab:0;return quer?[a,b+k]:[a+k,b]});
  const frei=(a,b,z)=>{if(!M)return a>ARENA.x0+14&&a<ARENA.x1-14&&b>ARENA.y0+30&&b<ARENA.y1-8&&[...APIL,...ACRT].every(([u,v])=>Math.hypot(u-a,v-b)>34);
   if(!K3D.inside(a,b)||Math.abs(K3D.hAt(a,b)-z)>3||M.gleis&&Math.abs(a-M.gleis)<40||BUSCH.platz(a,b)>=0||LEBEN.offen(a,b))return false;
   if(V.wa&&Math.hypot(V.wa.x-a,(V.wa.y-b)*YS)<80)return false;return[[0,0],[18,0],[-18,0],[0,12],[0,-12]].every(([u,v])=>!H3.bl(a+u,b+v,z)&&Math.abs(K3D.hAt(a+u,b+v)-z)<3)};
  for(let R=0;R<320;R+=14)for(let i=0,w=R?16:1;i<w;i++){const a=x+Math.cos(i/w*6.2832)*R,b=y+Math.sin(i/w*6.2832)*R/YS,L=orte(a,b);if(M&&!K3D.inside(a,b))continue;const z=M?K3D.hAt(a,b):0;if(L.every(([u,v])=>frei(u,v,z)))return L}
  return orte(B.x,B.y)}
 function stell(){const V=Wv;V.jb=1;const L=V.P.filter(p=>p&&!p.gone&&p.team===V.win).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a));if(!L.length)return;const B=arBs(V.win),F=V.fh||[B.x,B.y],O=platz(F[0],F[1],L.length,!!V.v3&&K3D.view(V,L[0].slot)!==0),[mx,my]=O[0];
  const hin=(p,x,y)=>{p.x=p.lx=x;p.y=p.ly=y;p.z=V.v3?K3D.hAt(x,y):0;if(!p.down){p.act='idle';p.at=0}Object.assign(p,{mv:null,buf:null,rush:null,dash:0,flug:0,fl:null,kvx:0,kvy:0,vz:0,stun:0,flash:0,inv:0,drain:null,spin:0})};
  L.forEach((p,i)=>{p.down=false;hin(p,O[i][0],O[i][1]);p.invis=0;p.hm=0;p.f=p.team?-1:1;p.hp=p.maxhp});
  // Besiegte liegen schon: im Jubel zaehlt at nicht weiter, sonst bleiben sie mitten im Fallen stehen
  for(const p of V.P)if(p&&p.down)p.at=Math.max(p.at,60);
  // Platz machen: wer vom anderen Team zu nah steht oder liegt, kommt in die fernere Basis
  const nah=q=>Math.hypot(q.x-mx,(q.y-my)*YS)<120,E=[arBs(0),arBs(1)].sort((a,b)=>Math.hypot(b.x-mx,b.y-my)-Math.hypot(a.x-mx,a.y-my))[0];
  V.P.filter(p=>p&&!p.gone&&p.team!==V.win&&nah(p)).forEach((p,i)=>hin(p,E.x,E.y+(i-1)*26));V.al=V.al.filter(a=>!nah(a));V.proj=[];
  V.fh=[r1(mx),r1(my),r1(L[0].z||0)];ev({k:'kam',x:V.fh[0],y:V.fh[1],z:1.5,t:MB.JUBEL+20})}   // Sieg und Niederlage klingen ueber klang_echt.js
 // Endet die Runde durch die Zeit, gibt es keine Zeitlupe, aber auch den Jubel
 const c0=arCheckWin;arCheckWin=function(){const V=Wv,war=V.phase;c0();if(war!=='over'&&V.phase==='over'&&V.pt===0&&V.win>=0&&V.am!=='ffa')V.pt=-MB.JUBEL};
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena&&NET.role!=='guest'&&MB.jubel()){if(!V.jb)stell();else if(V.pt>40-MB.JUBEL&&V.pt<-2&&(anyP(['Enter','Space','KeyF'])||mouse.click&&!exitHit(mouse))){V.pt=-2;mouse.click=false}}s0()};
 // Im Jubel keine Lebensbalken und Namen (3D: overlay in arena3d.js). Flache Ansicht: die Sieger reissen die Arme hoch, in 3D macht das helden3d_neu.js
 let AN=null;const JU=[{lean:-.12,hd:-.2,fa1:2.9,fa2:3.1,wa:3.2,ba1:2.5,ba2:2.9,fl1:.4,bl1:-.4},{lean:.02,hd:-.1,hy:3,fa1:2.5,fa2:2.9,wa:3,ba1:2.9,ba2:3.1,fl1:.55,fl2:.3,bl1:-.55,bl2:-.5}],P0=poseOf;
 poseOf=function(F){if(!AN)return P0(F);const p=P0({act:'idle',at:tick,ground:true,ci:F.ci});return lp(Object.assign({},p,JU[0]),Object.assign({},p,JU[1]),(Math.sin(tick*.16+AN.slot*1.3)+1)/2)};
 {const w0=drawWPlayer;drawWPlayer=function(p){AN=!A3D.on&&Wv&&Wv.arena&&MB.jubel()&&p.team===Wv.win?p:null;try{w0(p)}finally{AN=null}};for(const k of['name','eigen']){const a0=ANZ[k];ANZ[k]=function(...a){if(!(Wv&&Wv.arena&&MB.jubel()))return a0(...a)}}}
 // Schriftzug und Konfetti, auf jedem Geraet gleich gerechnet
 const z=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
 function bild(){const V=Wv,d=V.pt+MB.JUBEL,me=V.P[mySlot()],w=V.win,c=TCOL[w]||GOLDF,F=[c,GOLDF,'#ffffff',shade(c,.3)];ctx.save();
  if(d<10){ctx.globalAlpha=.8*(1-d/10);ctx.fillStyle='#ffffff';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=1}
  ST.schleier('o',64,.75);for(let i=0;i<70;i++){const t=d-z(i,1)*50;if(t<0)continue;const v=1.5+z(i,2)*1.6,y=-8+t*v;if(y>H+8)continue;const x=-OX+z(i,3)*CW+Math.sin(t*.07+i)*9,b=2+z(i,4)*2.4,k=Math.cos(t*(.12+z(i,5)*.14)+i);ctx.save();ctx.translate(x,y);ctx.rotate(z(i,6)*3+t*.03);ctx.fillStyle=F[i%4];ctx.fillRect(-b,-b*.6*Math.abs(k),b*2,Math.max(.6,b*1.2*Math.abs(k)));ctx.restore()}
  const k=ease(clamp((d-4)/12,0,1));ctx.globalAlpha=k;ctx.translate(W/2,18);ctx.scale(1.4-.4*k,1.4-.4*k);ST.gross(me&&me.team===w?'DEIN TEAM GEWINNT!':'TEAM '+TNM[w]+' GEWINNT!',0,0,me&&me.team===w?24:16,c);ctx.restore()}
 return{bild,platz,stell}})();
