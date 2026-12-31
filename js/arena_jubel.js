// Fallen Thrones - 3 gegen 3: SIEGERPOSE AUF DER KARTE (212). Nach der Zeitlupe jubelt das Siegerteam dort, wo der letzte Punkt fiel, dann kommt das Ergebnis
// Der Host stellt die Helden auf (stell), die Gaeste sehen es ueber den Schnappschuss. Zeiten und Blick: MB in arena_team.js. Die Runde ist vorbei, Punkte und Zahlen bleiben unberuehrt
// =====================================================================================
const JUBEL3=(()=>{
 const YS=1.25;
 // BURG GEGEN BURG: was im Hof steht und die Sieger verdecken kann [x,y,Radius,Hoehe]. Der Thron zaehlt auch als Ruine
 const dinge=V=>{const K=V.b3,L=V.bau.filter(q=>q.hp>0).map(q=>[q.x,q.y,30,56]);for(const o of K.ob)if(o!==K.tor&&(o===K.thron||o.hp>0))L.push([o.x,o.y,o===K.thron?38:26,o===K.thron?72:56]);for(const q of[K.kessel,K.kata])L.push([q.x,q.y,26,40]);return L};
 // Freier, ebener Platz fuer n Helden in einer Reihe, so nah wie moeglich an (x,y). Abstand 58 (40 in der Tiefe), mal gr = Groesse des groessten Siegers, damit sich grosse Helden nicht ueberschneiden. quer: die Reihe laeuft ueber die Karte (3D schaut von der Seite).
 // Statt quer geht auch eine Richtung [dx,dy] auf der Karte: dann steht die Reihe quer zur Kamera und keiner verdeckt den anderen
 // Zuerst zaehlen nur Plaetze, an denen nichts Festes zwischen Kamera und Siegern steht (offen), sonst der naechste freie
 // max: so viele Plaetze prueft sie nach dem ersten freien hoechstens noch auf freien Blick. Ein yield je Platz, damit sich die Suche auf viele Bilder verteilen laesst (vorsuche)
 function* suche(x,y,n,quer,gr=1,max=1e9){const V=Wv,M=V.v3?K3D.M:null,B=arBs(V.win),R=Array.isArray(quer)?quer:quer?[0,1]:[1,0],ab=(Math.abs(R[1])>.7?40:58)*gr,orte=(a,b)=>Array.from({length:n},(_,i)=>{const k=i?(i%2?1:-1)*Math.ceil(i/2)*ab:0;return[a+R[0]*k,b+R[1]*k]});
  const frei=(a,b,z)=>{if(!M)return a>ARENA.x0+14&&a<ARENA.x1-14&&b>ARENA.y0+30&&b<ARENA.y1-8&&[...APIL,...ACRT].every(([u,v])=>Math.hypot(u-a,v-b)>34);
   if(!K3D.inside(a,b)||Math.abs(K3D.hAt(a,b)-z)>3||M.gleis&&Math.abs(a-M.gleis)<40||BUSCH.platz(a,b)>=0||LEBEN.offen(a,b))return false;
   if(V.wa&&Math.hypot(V.wa.x-a,(V.wa.y-b)*YS)<80)return false;if(DI.some(q=>Math.hypot(q[0]-a,(q[1]-b)*YS)<q[2]+16))return false;return[[0,0],[18,0],[-18,0],[0,12],[0,-12]].every(([u,v])=>!H3.bl(a+u,b+v,z)&&Math.abs(K3D.hAt(a+u,b+v)-z)<3)};
  const DI=V.b3?dinge(V):[],blicke=M?sicht(V,n):[],HF=M?new Float32Array(M.nx*M.ny).fill(-1):null;let erst=null;
  for(let R=0;R<320;R+=14)for(let i=0,w=R?16:1;i<w;i++){const a=x+Math.cos(i/w*6.2832)*R,b=y+Math.sin(i/w*6.2832)*R/YS,L=orte(a,b);if(M&&!K3D.inside(a,b))continue;yield;const z=M?K3D.hAt(a,b):0;if(!L.every(([u,v])=>frei(u,v,z)))continue;
   if(offen(L,z,blicke,HF))return L;erst=erst||L;if(--max<0)return erst}
  return erst||orte(B.x,B.y)}
 function platz(...a){const g=suche(...a);let q;do q=g.next();while(!q.done);return q.value}
 // Sichtlinien zur Kamera [Held, Richtung u,v auf der Karte, Seite]: fuer jeden Menschen in der Runde, fuenf Winkel der Kamerafahrt (KOFF), je Held Mitte und Schultern (12 zu jeder Seite).
 // Der Host kennt nur die eigene Drehung, die anderen schauen zur Gegnerseite. Wer gleich schaut (alle eines Teams ausser dem eigenen Helden), zaehlt nur einmal
 function sicht(V,n){const d0=K3D.dreh,O=[],S=[];for(const p of V.P)if(p&&!p.bot&&!p.gone)for(const w of[-.7,-.35,0,.35,.7]){K3D.dreh=(p.slot===mySlot()?(d0||0)-KOFF:0)+w;const D=K3D.toWorldD(K3D.view(V,p.slot),0,1),l=Math.hypot(D[0],D[1])||1,u=D[0]/l,v=D[1]/l/YS;if(!O.some(q=>Math.abs(q[0]-u)+Math.abs(q[1]-v)<.02))O.push([u,v])}
  K3D.dreh=d0;for(const[u,v]of O)for(let i=0;i<n;i++)for(const s of[0,-12,12])S.push([i,u,v,s]);return S}
 // Die Kamera schaut mit 30 Grad herunter: ab den Knien muss jeder Held an Mauern, Baumstuempfen, Bueschen und hoeherem Boden vorbei zu sehen sein.
 // Die Suche muss schnell sein: HF merkt sich je Kartenfeld die Hoehe (-1 = noch nicht gefragt), und die Linie, die zuletzt verdeckt war, kommt beim naechsten Platz zuerst dran
 function offen(L,z,S,HF){const V=Wv,nx=K3D.M.nx,hoch=(a,b)=>{if(!K3D.inside(a,b))return 0;const k=K3D.idx(a,b);if(HF[k]>=0)return HF[k];a=(k%nx+.5)*K3D.CX;b=((k/nx|0)+.5)*K3D.CY;let t=K3D.hAt(a,b)+(K3D.solid(a,b)?44:BUSCH.platz(a,b)>=0?30:0);for(const w of V.wl||[])if(w.hp>0&&Math.abs(a-w.x)<w.w/2&&Math.abs(b-w.y)<w.h/2)t=Math.max(t,(w.gz||0)+(w.ht||30));if(V.b3)for(const q of dinge(V))if(Math.hypot(a-q[0],(b-q[1])*YS)<q[2])t=Math.max(t,K3D.hAt(q[0],q[1])+q[3]);return HF[k]=t};
  for(let j=0;j<S.length;j++){const[i,u,v,s]=S[j],x=L[i][0]-v*YS*s,y=L[i][1]+u*s/YS;for(let d=12;d<84;d+=8)if(hoch(x+u*d,y+v*d)>z+10+d*.577){if(j)S.unshift(S.splice(j,1)[0]);return false}}return true}
 // FESTE SIEGERPOSE (3D): jede Siegerbewegung der Helden (helden3d_*.js, art 'sieg') laeuft nur bis zum Bild FEST, dort bleibt die Pose stehen.
 // Kein Huepfen und Winken mehr, nur ein leichtes Atmen. Gilt nur im Jubel auf der Karte (MB.jubel), Schlussbilder und Menue bleiben wie sie sind
 let KOFF=0;const FEST=30;
 function posen(){if(typeof H3N==='undefined'||!H3N||!H3N.BEW)return;const{BEW,W}=H3N,H=W.OFS.H;for(const ci in BEW){const b0=BEW[ci];if(typeof b0!=='function'||b0.jb3)continue;
  const f=function(art,p,S,w){if(art!=='sieg'||!(Wv&&Wv.arena&&MB.jubel()))return b0(art,p,S,w);const t=w.tk-(S.t0||0);if(t<=FEST)return b0(art,p,S,w);
   const Z=b0(art,p,S,Object.assign({},w,{tk:(S.t0||0)+FEST})).slice();Z[H+1]+=.22*Math.sin((t-FEST)*.055);return Z};f.jb3=1;BEW[ci]=f}}
 // Richtung "rechts im Bild" auf der Karte, wie dieser Rechner gerade schaut (Kamera NAH ist gedreht: K3D.dreh)
 function richtung(V,p){if(!V.v3)return[1,0];const d0=K3D.dreh;K3D.dreh=(d0||0)-KOFF;const D=K3D.toWorldD(K3D.view(V,p.slot),1,0);K3D.dreh=d0,l=Math.hypot(D[0],D[1])||1;return[D[0]/l,D[1]/l]}
 const sieger=V=>V.P.filter(p=>p&&!p.gone&&p.team===V.win).sort((a,b)=>EHRUNG.beitrag(V,b)-EHRUNG.beitrag(V,a)),wie=(V,L)=>[L.length,richtung(V,L[0]),Math.max(1,...L.map(p=>CHARS[p.ci].scale||1))];
 // VORSUCHE: waehrend der Zeitlupe (LETZTER TREFFER) je Schritt hoechstens rund 1 ms, damit der Jubel ohne Ruckler beginnt. true = fertig oder nichts zu suchen. stell prueft den gefundenen Platz nur noch nach
 let VS=null;function vorsuche(){const V=Wv;if(!V.v3||!(V.win>=0)||!V.fh)return true;if(!VS||VS.V!==V){const L=sieger(V);if(!L.length)return true;VS={V,g:suche(V.fh[0],V.fh[1],...wie(V,L)),ort:null};return false}
  const t=performance.now();for(let i=0;i<8&&!VS.ort;i++){const q=VS.g.next();if(q.done)VS.ort=q.value[0];if(performance.now()-t>1)break}return!!VS.ort}
 function stell(){const V=Wv;V.jb=1;posen();const L=sieger(V);if(!L.length)return;const B=arBs(V.win),F=VS&&VS.V===V&&VS.ort||V.fh||[B.x,B.y],O=platz(F[0],F[1],...wie(V,L),12),[mx,my]=O[0];VS=null;
  const hin=(p,x,y)=>{p.x=p.lx=x;p.y=p.ly=y;p.z=V.v3?K3D.hAt(x,y):0;if(!p.down){p.act='idle';p.at=0}Object.assign(p,{mv:null,buf:null,rush:null,dash:0,flug:0,fl:null,kvx:0,kvy:0,vz:0,stun:0,flash:0,inv:0,drain:null,spin:0})};
  L.forEach((p,i)=>{p.down=false;hin(p,O[i][0],O[i][1]);p.invis=0;p.hm=0;p.f=p.team?-1:1;p.hp=p.maxhp});
  // Besiegte liegen schon: im Jubel zaehlt at nicht weiter, sonst bleiben sie mitten im Fallen stehen
  for(const p of V.P)if(p&&p.down)p.at=Math.max(p.at,60);
  // Platz machen: wer vom anderen Team zu nah steht oder liegt, kommt in die fernere Basis
  const nah=q=>Math.hypot(q.x-mx,(q.y-my)*YS)<120,E=[arBs(0),arBs(1)].sort((a,b)=>Math.hypot(b.x-mx,b.y-my)-Math.hypot(a.x-mx,a.y-my))[0];
  V.P.filter(p=>p&&!p.gone&&p.team!==V.win&&nah(p)).forEach((p,i)=>hin(p,E.x,E.y+(i-1)*26));V.al=V.al.filter(a=>!nah(a));V.proj=[];
  V.fh=[r1(mx),r1(my),r1(L[0].z||0)];ev({k:'kam',x:V.fh[0],y:V.fh[1],z:1.5,t:MB.JUBEL+20})}   // Sieg und Niederlage klingen ueber klang_echt.js
 // Endet die Runde durch die Zeit, gibt es keine Zeitlupe, aber auch den Jubel. Gesucht wird dann in dessen ersten Schritten, unter dem weissen Blitz
 const c0=arCheckWin;arCheckWin=function(){const V=Wv,war=V.phase;c0();if(war!=='over'&&V.phase==='over'&&V.pt===0&&V.win>=0&&V.am!=='ffa')V.pt=-MB.JUBEL};
 // KAMERAFAHRT im Jubel. KAMN.neigung() stellt in jedem Bild K3D.dreh (kamera_nah.js); hier kommt danach ein eigener Winkel dazu und vorher wieder weg,
 // so kaempft die Fahrt nicht mit dem Nachdrehen von NAH. Von -0,7 bis +0,7 (rund 80 Grad) ueber den ganzen Jubel, weich am Anfang und Ende
 if(typeof KAMN!=='undefined'&&KAMN.neigung){const n0=KAMN.neigung;KAMN.neigung=function(){K3D.dreh=(K3D.dreh||0)-KOFF;KOFF=0;const r=n0.apply(this,arguments);const V=Wv;
  if(V&&V.arena&&V.v3&&MB.jubel()){const d=V.pt+MB.JUBEL-1+(typeof SCHRITTF==='number'?SCHRITTF:1),u=clamp(d/MB.JUBEL,0,1);KOFF=-.7+1.4*(u*u*(3-2*u));K3D.dreh=(K3D.dreh||0)+KOFF}return r}}
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.arena&&MB.jubel())posen();if(V&&V.arena&&NET.role!=='guest'&&MB.lupe())vorsuche();if(V&&V.arena&&NET.role!=='guest'&&MB.jubel()){if(!V.jb){if(vorsuche()||V.pt>8-MB.JUBEL)stell()}else if(V.pt>40-MB.JUBEL&&V.pt<-2&&(anyP(['Enter','Space','KeyF'])||mouse.click&&!exitHit(mouse))){V.pt=-2;mouse.click=false}}s0()};
 // Im Jubel keine Lebensbalken und Namen (3D: overlay in arena3d.js). Flache Ansicht: die Sieger reissen die Arme hoch und halten die Pose, in 3D siehe posen()
 let AN=null;const JU=[{lean:-.12,hd:-.2,fa1:2.9,fa2:3.1,wa:3.2,ba1:2.5,ba2:2.9,fl1:.4,bl1:-.4},{lean:.02,hd:-.1,hy:3,fa1:2.5,fa2:2.9,wa:3,ba1:2.9,ba2:3.1,fl1:.55,fl2:.3,bl1:-.55,bl2:-.5}],P0=poseOf;
 poseOf=function(F){if(!AN)return P0(F);const p=P0({act:'idle',at:tick,ground:true,ci:F.ci});const d=Wv.pt+MB.JUBEL-(AN.slot%3)*3;return lp(p,Object.assign({},p,JU[AN.slot%2]),ease(clamp(d/14,0,1)))};
 {const w0=drawWPlayer;drawWPlayer=function(p){AN=!A3D.on&&Wv&&Wv.arena&&MB.jubel()&&p.team===Wv.win?p:null;try{w0(p)}finally{AN=null}};for(const k of['name','eigen']){const a0=ANZ[k];ANZ[k]=function(...a){if(!(Wv&&Wv.arena&&MB.jubel()))return a0(...a)}}}
 // Schriftzug und Konfetti, auf jedem Geraet gleich gerechnet
 const z=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
 function bild(){posen();const V=Wv,d=V.pt+MB.JUBEL,me=V.P[mySlot()],w=V.win,c=TCOL[w]||GOLDF,F=[c,GOLDF,'#ffffff',shade(c,.3)];ctx.save();
  if(d<10){ctx.globalAlpha=.8*(1-d/10);ctx.fillStyle='#ffffff';ctx.fillRect(-OX,0,CW,H);ctx.globalAlpha=1}
  ST.schleier('o',64,.75);for(let i=0;i<70;i++){const t=d-z(i,1)*50;if(t<0)continue;const v=1.5+z(i,2)*1.6,y=-8+t*v;if(y>H+8)continue;const x=-OX+z(i,3)*CW+Math.sin(t*.07+i)*9,b=2+z(i,4)*2.4,k=Math.cos(t*(.12+z(i,5)*.14)+i);ctx.save();ctx.translate(x,y);ctx.rotate(z(i,6)*3+t*.03);ctx.fillStyle=F[i%4];ctx.fillRect(-b,-b*.6*Math.abs(k),b*2,Math.max(.6,b*1.2*Math.abs(k)));ctx.restore()}
  const k=ease(clamp((d-4)/12,0,1));ctx.globalAlpha=k;ctx.translate(W/2,18);ctx.scale(1.4-.4*k,1.4-.4*k);ST.gross(NURTHRON.titel(V)||(me&&me.team===w?'DEIN TEAM GEWINNT!':'TEAM '+TNM[w]+' GEWINNT!'),0,0,me&&me.team===w?24:16,c);ctx.restore()}
 return{bild,platz,stell}})();
