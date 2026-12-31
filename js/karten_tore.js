// Fallen Thrones - SURVIVAL: Bild der Arena-Karten (karten_survival.js). Arenamauer, Tore, Haendler-Nische, Stimmung. Nur Bild, nie Spielregel
// =====================================================================================
// TORE.auf(i) oeffnet Tor i sichtbar (Licht, Rauch, Ton), TORE.zu() schliesst alle, TORE.offen(i). Ohne Aufruf bleiben alle Tore zu (Test im 3 gegen 3).
//  Online: auf/zu laufen ueber das Ereignis {k:'tor',i,a} (SURV.ev bzw. ev), so sehen die Gaeste dieselben Tore. Ohne SURV (Test) nur das eigene Bild, kein Ton.
// Haengt sich an KBILD (karten_bild.js): boden = feste Teile in die Netze der Karte, netze = bewegte Teile (Tore, Leuchten, Rauch), lebe = je Bild.
// Gewaehlt (Sammelentscheidung 21.12.2026): K4a (Gitter hebt sich, Fels rollt weg, Platten gleiten auseinander), K5a NACHT mit Fackeln.
// Kosten: alles Feste liegt in den vorhandenen Netzen der Karte; dazu je Tor ein Netz (Gitter, Tuer, Stein ...), ein Netz fuer alle Leuchten, eins fuer den Rauch.
const TORE=(()=>{
 const an=()=>!!(K3D.M&&K3D.M.srv);
 // ---------------------------------------------------------- ZUSTAND (Ziel z 0/1, Anteil u 0..1, Start der letzten Oeffnung t0)
 const S={V:null,z:[0,0,0,0,0],u:[0,0,0,0,0],t0:[-1e4,-1e4,-1e4,-1e4,-1e4],lt:-1};
 const neu=()=>{if(S.V!==Wv){S.V=Wv;S.z.fill(0);S.u.fill(0);S.t0.fill(-1e4)}};
 function setze(i,a){neu();if(i<0||i>4)return;if(a&&!S.z[i])S.t0[i]=tick;S.z[i]=a?1:0}
 EREIGNIS.tor=e=>{if(e.zu){for(let i=0;i<5;i++)setze(i,0)}else setze(e.i|0,e.a)};
 const sende=e=>{if(typeof SURV!=='undefined'&&SURV.ev){SURV.ev(e);return true}EREIGNIS.tor(e);return false};
 function auf(i){if(!an()||!K3D.M.tore[i]||S.V===Wv&&S.z[i])return;if(sende({k:'tor',i,a:1})){SURV.ev({k:'sfx',s:'heavy'});SURV.ev({k:'shake',v:3})}}
 function zu(){if(!an())return;neu();if(!S.z.some(Boolean))return;if(sende({k:'tor',zu:1}))SURV.ev({k:'sfx',s:'heavy'})}
 const offen=i=>S.V===Wv&&!!S.z[i];
 // ---------------------------------------------------------- MASSE
 const HW=72,HWW=14,DK=16,HO=46,TD=50,ND=26;   // Mauerhoehe, hinten (Kamera Blau) niedrig, Dicke, Toroeffnung, Tunneltiefe, Nischentiefe
 // Seite einer Stelle am Rand: E/W/N/S, Richtung in die Arena (Winkel ry fuer an()), Ort der Mitte
 const SEITE={E:{ry:-Math.PI/2},W:{ry:Math.PI/2},N:{ry:0},S:{ry:Math.PI}};
 const seiteVon=(x,y)=>{const M=K3D.M,d=[[M.w-x,'E'],[x,'W'],[y,'N'],[M.h-y,'S']].sort((a,b)=>a[0]-b[0]);return d[0][1]};
 // Breite der Oeffnung: freie Randzellen ab der Mitte
 function oeffnung(s,x,y,br){if(br){const m=s==="E"||s==="W"?y*K3D.YS:x,h=(s==="E"||s==="W"?br*K3D.YS:br)/2;return{u0:m-h,u1:m+h}}const M=K3D.M,nx=M.nx,cx=Math.min(nx-1,Math.max(0,Math.floor(x/K3D.CX))),cy=Math.min(M.ny-1,Math.max(0,Math.floor(y/K3D.CY))),YS=K3D.YS;
  if(s==='E'||s==='W'){const c=s==='E'?nx-1:0;let a=cy,b=cy;while(a>0&&!M.sol[(a-1)*nx+c])a--;while(b<M.ny-1&&!M.sol[(b+1)*nx+c])b++;return{u0:a*K3D.CY*YS,u1:(b+1)*K3D.CY*YS}}
  const r=s==='N'?0:M.ny-1;let a=cx,b=cx;while(a>0&&!M.sol[r*nx+a-1])a--;while(b<nx-1&&!M.sol[r*nx+b+1])b++;return{u0:a*K3D.CX,u1:(b+1)*K3D.CX}}
 // Punkt (u entlang der Mauer, y, v nach aussen) -> Welt
 const W3=(s,u,y,v)=>{const M=K3D.M,WX=M.w,WZ=M.h*K3D.YS;return s==='E'?[WX+v,y,u]:s==='W'?[-v,y,u]:s==='N'?[u,y,-v]:[u,y,WZ+v]};
 const kasten=(K,B,s,u0,u1,y0,y1,v0,v1,ct,cs,cb)=>{const a=W3(s,u0,y0,v0),b=W3(s,u1,y1,v1);K.box(B,Math.min(a[0],b[0]),Math.max(a[0],b[0]),y0,y1,Math.min(a[2],b[2]),Math.max(a[2],b[2]),ct,cs,cb)};
 // Lokales Bauteil am Tor: x entlang, y hoch, z in die Arena. ins(K,B,S,s,u) setzt es an die Stelle u der Seite s (Innenkante der Mauer)
 const ins=(K,B,Q,s,u,y)=>{const p=W3(s,u,y||0,0);K.an(B,Q,p[0],p[1],p[2],1,SEITE[s].ry)};
 // ---------------------------------------------------------- FARBEN (K5a NACHT) je Karte (Karte 8 + Welt): Atlantis, Magma
 // fl Flammen, gl Schein, gi/ho/ri Licht aus Gitter, Hoehle, Riss, ne Bodennebel, al/am/ah Bewuchs (Magma: Russ), mo Moos, rk Fels der Hoehle, sp Splitter am Riss, dk Grundton der ganzen Karte, li Licht, ra Rauch
 // wa: Mauern heller als der Weltstein, st: eigener Mauerstein statt dem der Welt [hell, dunkel, Zier], tu: Tunnel hinter den Toren (vorn, Tiefe)
 // fluss: Rinnsal am Rand [Mitte, Mauer, Kante], Deckkraft dazu. lava: gluehende Adern statt Algen
 const FARBE=[
  {fl:['#ff7a1c','#ffd070'],gl:'#ffa040',gi:'#ff9a40',ho:'#7cff9a',ri:'#ff4a1a',ne:'#9cb8d8',al:'#1e4a3a',am:'#2c6a4a',ah:'#3c8a5a',mo:'#3c7a52',rk:['#6a7a84','#55646e','#7e8c94'],sp:['#262a2e','#3c4246'],kn:'#d8d0bc',la:'#ffc860',dk:[.7,.74,.84],li:'#b4c4ff',ra:'#7a8590',fluss:['#1c86b8','#0c4a78','#bff0ff'],fa:[.5,.72,.55],tu:['#141c22','#010203']},
  {fl:['#ff6a14','#ffd060'],gl:'#ff8a34',gi:'#ff9a40',ho:'#ffc040',ri:'#ff3a10',ne:'#b8705a',al:'#1c1210',am:'#33201a',ah:'#4a2c22',mo:'#4a2a20',rk:['#5a4640','#46342e','#6e564c'],sp:['#241c1a','#3e302c'],kn:'#d8c8b0',la:'#ffc860',dk:[.8,.67,.66],wa:1.55,li:'#ffd0bc',ra:'#7c6258',fluss:['#ff6a14','#ffb838','#ffe48a'],fa:[.92,.98,.8],tu:['#2a120a','#0a0302'],lava:1},,
  // 3 TOTENWALD: gruenes Feuer, violette Hoehlen und Risse, Moorwasser am Rand. 2 (EISKRONE) hat noch keine Arena
  {fl:['#2ec84a','#c8ff8a'],gl:'#7cf060',gi:'#a0ff70',ho:'#a85aff',ri:'#8a3aff',ne:'#90b498',al:'#1a3420',am:'#2a5228',ah:'#4c8038',mo:'#3c5a34',rk:['#565864','#42434e','#6c6e7a'],sp:['#1e1a28','#383246'],kn:'#d0d2be',la:'#ffc860',dk:[.55,.51,.66],st:['#6a6c7a','#3c3d49','#8c94a0'],li:'#c4c8ea',ra:'#66786c',fluss:['#23402a','#0e1c16','#8ad86a'],fa:[.62,.8,.3],tu:['#14141c','#020204']}];
 const F=()=>FARBE[K3D.M.welt??K3D.M.i-8]||FARBE[0];
 // ---------------------------------------------------------- FESTE TEILE
 // Leuchten fuer das Leucht-Netz: [x,y,z, r,g,b,a, tor (-1 = Fackel), Grundanteil geschlossen]
 let LU=[],RA=[],ZT=[];   // LU Leucht-Ecken, RA Rauch-Punkte, ZT bewegte Teile je Tor {i,s,u,art,w}
 const leucht=(A,B,C,D,c,a,g,k0,a2)=>{for(const[p,al]of[[A,a2??a],[B,a2??a],[C,a],[A,a2??a],[C,a],[D,a]])LU.push(p[0],p[1],p[2],c[0],c[1],c[2],al,g,k0)};
 // Halo: zwei gekreuzte senkrechte Flaechen um (x,y,z), dazu ein Fleck am Boden
 function halo(K,x,y,z,r,c,a,g,k0){const C=K.colL(c),E=(X,Y,Z,al)=>LU.push(X,Y,Z,C[0],C[1],C[2],al,g,k0);for(const[dx,dz]of[[1,0],[0,1]])for(let i=0;i<8;i++){const u=i/8*6.2832,w=(i+1)/8*6.2832;E(x,y,z,a);E(x+dx*Math.cos(u)*r,y+Math.sin(u)*r,z+dz*Math.cos(u)*r,0);E(x+dx*Math.cos(w)*r,y+Math.sin(w)*r,z+dz*Math.cos(w)*r,0)}
  const h=K3D.inside(x,z/K3D.YS)?K3D.hAt(x,z/K3D.YS)+.5:.5,n=10,R=r*2.4;for(let i=0;i<n;i++){const u=i/n*6.2832,w=(i+1)/n*6.2832;LU.push(x,h,z,C[0],C[1],C[2],a*.55,g,k0, x+Math.cos(w)*R,h,z+Math.sin(w)*R,C[0],C[1],C[2],0,g,k0, x+Math.cos(u)*R,h,z+Math.sin(u)*R,C[0],C[1],C[2],0,g,k0)}}
 // Fackel an der Wand (lokal: an der Innenkante, z nach vorn)
 function fackel(K,B,G,x,y,z,ry,q){const f=F(),Q=K.mkB(),L=K.mkB(),d=K.colL('#2a2018'),e=K.colL('#5a4630');K.box(Q,-1.5,1.5,-2,2,-1,4,e,d);K.prism(Q,0,4,0,10,1.4,1.8,5,d,e);K.prism(Q,0,4,10,13,2.6,3.2,6,d,e);
  K.prism(L,0,4,12,19,3,0,5,K.colL(f.fl[0]),K.colL(f.fl[1]),.4);K.prism(L,0,4,13,23,1.6,0,4,K.colL(f.fl[1]),[1,1,1],1.2);K.an(B,Q,x,y,z,1,ry);K.an(G,L,x,y,z,1,ry);
  const c=Math.cos(ry),s=Math.sin(ry);halo(K,x+s*4,y+17,z+c*4,q?9:7,f.gl,.5,-1,1)}
 // Kette in einem Bogen zwischen zwei Punkten
 function kette(K,B,a,b,tief){const c=K.colL('#4a4038'),d=K.colL('#1c1814'),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(4,Math.round(L/5));for(let i=0;i<n;i++){const t=(i+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*tief;
  if(i%2)K.box(B,x-1.8,x+1.8,y-1,y+1,z-.6,z+.6,c,c,d);else K.box(B,x-.6,x+.6,y-1.8,y+1.8,z-1.8,z+1.8,c,c,d)}}
 // dunkler Tunnel hinter einer Oeffnung (lokal), Farbverlauf zur Tiefe
 function tunnel(K,G,w,h){const a=K.colL(F().tu[0]),b=K.colL(F().tu[1]),x0=-w/2,x1=w/2;K.quad(G,[x0,0,-TD],[x1,0,-TD],[x1,h,-TD],[x0,h,-TD],b);
  K.quad(G,[x0,0,0],[x0,0,-TD],[x0,h,-TD],[x0,h,0],a,b,b,a);K.quad(G,[x1,0,-TD],[x1,0,0],[x1,h,0],[x1,h,-TD],b,a,a,b);K.quad(G,[x0,h,0],[x0,h,-TD],[x1,h,-TD],[x1,h,0],a,b,b,a);K.quad(G,[x0,.2,-TD],[x0,.2,0],[x1,.2,0],[x1,.2,-TD],b,a,a,b)}
 // Gemauerte Huelle um den Tunnel, bis hinunter in den Abgrund: gedreht schaut die Kamera auch von aussen ueber die Mauer, ohne Huelle war der Tunnel dort eine schwarze Flaeche
 function huelle(K,R,w){const M0=K.mul(K.WC,.78),MD=K.mul(K.WD,.85),MH=K.mul(K.WC,.95),x0=-w/2,x1=w/2,z0=-TD-6,z1=-DK+.5;
  K.box(R,x0-6,x1+6,-70,-1,z0,z1,M0,M0,MD);K.box(R,x0-6,x0-.6,-1,HO+.6,z0,z1,M0,M0,MD);K.box(R,x1+.6,x1+6,-1,HO+.6,z0,z1,M0,M0,MD);K.box(R,x0-.6,x1+.6,-1,HO+.6,z0,-TD-.6,M0,M0,MD);
  K.box(R,x0-7,x1+7,HO+.6,HO+6,z0-1,z1,MH,M0,MD);for(let x=x0-7;x<x1;x+=14)K.box(R,x,x+8,HO+6,HO+11,z0-1,z0+5,MH,M0)}
 // Torrahmen je Art (lokal), w Breite der Oeffnung
 function rahmen(K,B,G,n,w,q){const f=F(),M0=K.mul(K.WC,.82),MD=K.mul(K.WD,.9),TR=K.TR,R=K.mkB(),L=K.mkB(),x0=-w/2,x1=w/2;tunnel(K,L,w,HO);huelle(K,R,w);
  if(n==='GITTER'){for(const s of[-1,1]){const a=s<0?x0-9:x1,b=s<0?x0:x1+9;K.box(R,a,b,0,HO+6,-DK-2,4,M0,M0,MD);K.box(R,a-1,b+1,0,4,-DK-3,5,MD,MD,MD);K.box(R,a-.5,b+.5,HO-2,HO+1,-DK-2.5,4.5,TR,TR)}
   K.box(R,x0-9,x1+9,HO,HO+12,-DK-2,4,M0,M0,MD);K.box(R,x0-9.5,x1+9.5,HO+11,HO+13,-DK-2.5,4.5,TR,TR);K.prism(R,0,4.2,HO-3,HO+12,6,4,4,K.mul(M0,1.15),M0,.785);
   // Torhaus ueber dem Gitter: das Gitter verschwindet darin
   K.box(R,x0-15,x1+15,HO+10,HW+22,-DK-6,5,K.mul(M0,1.06),M0,MD);K.box(R,x0-16,x1+16,HW+20,HW+23,-DK-7,6,TR,TR);for(let x=x0-12;x<=x1+12;x+=12)K.box(R,x-3.5,x+3.5,HW+23,HW+30,-DK-5,4,M0,M0,MD);
   // Schaedel ueber dem Bogen
   K.prism(R,0,5,HO+13,HO+20,4,3.4,6,K.colL(f.kn),K.colL(f.kn));K.box(R,-2.6,-.8,HO+15,HO+17,8.2,8.8,K.colL('#100c08'));K.box(R,.8,2.6,HO+15,HO+17,8.2,8.8,K.colL('#100c08'))}
  else if(n==='HOEHLE'){const rk=f.rk.map(c=>K.colL(c)),mo=K.colL(f.mo);for(let i=0;i<17;i++){const t=i/16,a=Math.PI*(1-t),r=w/2+5+K.hs(i,3)*5,x=Math.cos(a)*r,y=Math.max(0,Math.sin(a)*(HO+4)-4),s=6+K.hs(i,4)*8;
    K.prism(R,x,1+K.hs(i,5)*3,y-4,y+s*1.4,s,s*.55,5+(i%3),rk[i%3],K.mul(rk[(i+1)%3],1.2),K.hs(i,6)*3,K.hs(i,7)<.5?mo:K.mul(rk[i%3],1.3))}
   for(let i=0;i<7;i++){const x=(K.hs(i,9)-.5)*(w+30),y=HO-2+K.hs(i,10)*12;K.prism(R,x,3,y-10-K.hs(i,11)*10,y,0,2.4,5,rk[1],rk[2])}
   for(let i=0;i<(q?8:4);i++){const s=i%2?-1:1,x=s*(w/2+4+K.hs(i,12)*8),y=2+K.hs(i,13)*34;K.prism(L,x,7,y,y+2,2.6,1.4,6,K.colL(f.ho),K.colL(f.ho));K.prism(L,x,7,y+2,y+3.6,1.4,0,6,[1,1,1],K.colL(f.ho))}}
  else{// RISS: zersplitterte Mauer, gluehende Spalten
   const sp=K.colL(f.sp[0]),sp2=K.colL(f.sp[1]);for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*(w/2+1+K.hs(i,s+7)*4),y=i*8,h=10+K.hs(i,s+9)*10;K.prism(R,x,-2+K.hs(i,s+11)*4,y,y+h,3+K.hs(i,s+13)*3,.6,4,sp,sp2,K.hs(i,s+15)*3)}
   for(let x=x0;x<x1;x+=7){const h=4+K.hs(x|0,17)*12;K.prism(R,x+3.5,1,HO-h,HO+2,0,3.6,4,sp,sp2)}K.box(R,x0-4,x1+4,HO,HO+6,-DK,3,sp2,sp,sp);
   for(let i=0;i<8;i++){const s=i%2?1:-1,x=s*(w/2+2),z=4,P=[[x,4+i*5]];for(let j=0;j<4;j++){const p=P[P.length-1];P.push([p[0]+s*(4+K.hs(i,j)*6),p[1]+(K.hs(i,j+7)-.4)*9])}
    for(let j=0;j<P.length-1;j++){const[a,b]=P[j],[c,d]=P[j+1],C=K.colL(f.ri);K.quad(L,[a,b-.9,z],[c,d-.9,z],[c,d+.9,z],[a,b+.9,z],C);K.quad(L,[c,d-.9,z],[a,b-.9,z],[a,b+.9,z],[c,d+.9,z],C)}}
   for(let i=0;i<5;i++)K.prism(R,(K.hs(i,21)-.5)*(w+20),6+K.hs(i,22)*8,0,3+K.hs(i,23)*3,3+K.hs(i,24)*3,1,5,sp,sp2,i)}
  return[R,L]}
 // Haendler-Nische (lokal): Alkoven, Theke, Laternen, Vordach
 function nische(K,B,G,w){const f=F(),R=K.mkB(),L=K.mkB(),M0=K.mul(K.WC,.82),MD=K.mul(K.WD,.9),ho=K.colL('#6a4a30'),hd=K.colL('#3a2818'),x0=-w/2,x1=w/2,H1=50;
  K.box(R,x0-2,x1+2,-2,H1+6,-ND-6,-ND,MD,M0,MD);for(const s of[-1,1]){const a=s<0?x0-8:x1,b=s<0?x0:x1+8;K.box(R,a,b,0,H1+8,-ND-6,3,M0,M0,MD);K.box(R,a-.5,b+.5,H1+5,H1+8,-ND-6,3.5,K.TR,K.TR)}
  K.quad(R,[x0,.3,-ND],[x0,.3,0],[x1,.3,0],[x1,.3,-ND],K.mul(ho,.8));K.box(R,x0-8,x1+8,H1+6,H1+14,-ND-6,3,M0,M0,MD);
  K.box(R,x0+4,x1-4,0,14,-ND,-ND+10,ho,ho,hd);K.box(R,x0+3,x1-3,14,16,-ND-1,-ND+11,K.mul(ho,1.25),ho);
  for(const s of[-1,1]){K.box(R,s*(w/2-10)-5,s*(w/2-10)+5,16,22,-ND+1,-ND+7,K.colL('#8a6a3c'),K.colL('#5c4426'));K.prism(R,s*(w/2-16),-ND+5,16,19,3,3,8,K.colL('#c8a040'),K.colL('#ffe080'))}
  // Vordach aus Stoff, gestreift
  const c1=K.colL('#8a2a3e'),c2=K.colL('#d8c8a0'),n=8;for(let i=0;i<n;i++){const a=x0-6+(w+12)*i/n,b=x0-6+(w+12)*(i+1)/n,c=i%2?c1:c2;K.quad(R,[b,H1+4,-2],[a,H1+4,-2],[a,H1-6,18],[b,H1-6,18],c);K.quad(R,[b,H1-6,18],[a,H1-6,18],[a,H1-11,18],[b,H1-11,18],K.mul(c,.8))}
  // Zeichen: Muenze
  K.prism(R,0,4,H1+15,H1+15.6,8,8,12,K.TR,K.TR);K.prism(R,0,4.6,H1+16,H1+16.6,5,5,10,K.colL('#ffe9a0'),K.colL('#ffe9a0'));
  for(const s of[-1,1]){const x=s*(w/2+4);K.prism(L,x,6,H1-14,H1-6,3,3,6,K.colL(f.la),[1,1,1]);kette(K,R,[x,H1+6,6],[x,H1-6,6],0);halo(K,x,H1-10,6,11,f.la,.75,-1,1)}
  return[R,L]}
 // Niedrige feste Mauer der Verschanz-Stellen (M.rand mit ht 26): Steinlagen, heller Deckstein, darauf Saeulen, jede zweite traegt eine Feuerschale, dazwischen Stuempfe
 function niedrig(K,B,G,r){const f=F(),YS=K3D.YS,x0=r.x-r.w/2,x1=r.x+r.w/2,z0=(r.y-r.h/2)*YS,z1=(r.y+r.h/2)*YS,g=K3D.hAt(r.x,r.y),h=g+r.ht,MA=K.mul(K.WC,.95),MD=K.mul(K.WD,1),MH=K.mul(K.WC,1.35),TR=K.mul(K.TR,.8);
  K.box(B,x0,x1,g-4,h-4,z0,z1,MA,MA,MD);K.box(B,x0-1.2,x1+1.2,g,g+4,z0-1.2,z1+1.2,MD,MD,MD);K.box(B,x0-1.8,x1+1.8,h-4,h,z0-1.8,z1+1.8,MH,MA,MD);K.box(B,x0-.5,x1+.5,h-9,h-7,z0-.5,z1+.5,TR,TR);
  if(K.q){const lx=x1-x0,lz=z1-z0,fu=(a,b,c,d)=>K.box(B,a,b,g+4,h-9,c,d,MD,MD,MD);for(let x=x0+20;x<x1-4;x+=20)fu(x-.5,x+.5,z0-.3,z1+.3);for(let z=z0+20;z<z1-4;z+=20)fu(x0-.3,x1+.3,z-.5,z+.5);K.box(B,x0-.3,x1+.3,g+10.5,g+11.4,z0-.3,z1+.3,MD,MD,MD);
   // Tang haengt ueber den Deckstein, in der Magma-Welt laeuft Glut durch die Fugen
   if(f.lava)glutfugen(K,G,r,x0,x1,z0,z1,g,h);else{const al=K.colL(f.al),am=K.colL(f.am);for(let i=0,n=Math.round((lx+lz)/26);i<n;i++){const t=K.hs(i,r.x+3),s=K.hs(i,r.y+5)<.5?1:-1,w=5+K.hs(i,7)*6,l=7+K.hs(i,r.x+9)*11,c=K.mixc(al,am,K.hs(i,11));if(lx>lz){const x=x0+4+t*(lx-12),z=s>0?z1+2:z0-2;K.box(B,x,x+w,h-l,h+.4,Math.min(z,z-s*4),Math.max(z,z-s*4),c,c,al)}else{const z=z0+4+t*(lz-12),x=s>0?x1+2:x0-2;K.box(B,Math.min(x,x-s*4),Math.max(x,x-s*4),h-l,h+.4,z,z+w,c,c,al)}}}}
  const quer=r.w>=r.h*YS,L=quer?r.w:r.h*YS,n=Math.max(1,Math.round((L-24)/70)),SA=K.mul(K.WC,1.16);
  for(let i=0;i<=n;i++){const t=(L<60?.5:(12+(L-24)*i/n)/L),x=quer?x0+t*r.w:r.x,z=quer?r.y*YS:z0+t*(z1-z0);if(L<60&&i)break;K.box(B,x-7,x+7,h,h+3,z-7,z+7,MH,MA);
   if(i%2===0){K.prism(B,x,z,h+3,h+22,5,4.2,8,MA,SA);K.box(B,x-6.5,x+6.5,h+22,h+25,z-6.5,z+6.5,MH,TR);K.prism(B,x,z,h+25,h+28,2.6,5.4,8,K.colL('#2c2420'),K.colL('#4a3c30'));K.prism(G,x,z,h+27,h+34,4,0,6,K.colL(f.fl[0]),K.colL(f.fl[1]),.3);K.prism(G,x,z,h+28,h+37,2.1,0,5,K.colL(f.fl[1]),[1,1,1],1);halo(K,x,h+33,z,K.q?10:7,f.gl,.42,-1,1)}
   else K.prism(B,x,z,h+3,h+8+K.hs(i,r.x)*7,5,4.6,8,MA,SA,0,MH)}}
 // MAGMA: gezackte Glutader, senkrecht auf einer Flaeche. p(u,y) liefert den Punkt, von oben nach unten schmaler
 function ader(K,G,p,u,y0,y1,b,s){const c1=K.colL('#ffb83c'),c2=K.colL('#c8340a'),n=Math.max(2,Math.round((y1-y0)/9));let a=u,w=b;for(let j=0;j<n;j++){const ya=y1-(y1-y0)*j/n,yb=y1-(y1-y0)*(j+1)/n,e=a+(K.hs(j,s)-.5)*7,v=j===n-1?.3:b*(1-j/n*.6)*(.7+K.hs(j,s+2)*.5),o=K.mixc(c1,c2,j/n),i=K.mixc(c1,c2,(j+1)/n),A=p(a-w,ya),B=p(a+w,ya),C=p(e+v,yb),D=p(e-v,yb);K.quad(G,D,C,B,A,i,i,o,o);K.quad(G,C,D,A,B,i,i,o,o);a=e;w=v}}
 function glutfugen(K,G,r,x0,x1,z0,z1,g,h){const lx=x1-x0,lz=z1-z0,n=Math.round((lx+lz)/34);for(let i=0;i<n;i++){const t=.06+K.hs(i,r.x+3)*.88,s=K.hs(i,r.y+5)<.5?1:-1,o=.5,q=lx>lz?(u,y)=>[u,y,s>0?z1+o:z0-o]:(u,y)=>[s>0?x1+o:x0-o,y,u];ader(K,G,q,lx>lz?x0+t*lx:z0+t*lz,g+.5,h-9.5,1+K.hs(i,r.x+7)*.7,i*3+r.x)}}
 // Glutadern an allen Felskanten der Karte (Hochwacht, Galerien): macht aus den Schluchten Lavaschluchten. Fest im Leucht-Netz, kostet keinen Zeichenaufruf
 function klippen(K,G,D){const M=K3D.M,nx=M.nx,ny=M.ny,kl=K.wa(K.colL('#ffb07a'),.6),lv=(x,y)=>x<0||y<0||x>=nx||y>=ny||M.rp[y*nx+x]>=0||M.sol[y*nx+x]?9:M.lv[y*nx+x];
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=y*nx+x,l=M.lv[k];if(!l||M.rp[k]>=0)continue;for(const[dx,dy,j]of[[1,0,0],[-1,0,1],[0,1,2],[0,-1,3]]){const u=lv(x+dx,y+dy);if(u>=l)continue;
   // heller Rand oben an der Kante: so sieht man die Ebenen auch im Dunkeln
   {const h=l*K.LV+.75,X0=x*20+(dx>0?17.6:0),X1=x*20+(dx<0?2.4:20),Z0=y*20+(dy>0?17.6:0),Z1=y*20+(dy<0?2.4:20);K.quad(D,[X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],kl)}
   if(K.hs(k,j+130)>(K.q?.5:.25))continue;
   const X=dx?(x+(dx>0?1:0))*20+dx*.6:x*20,Z=dy?(y+(dy>0?1:0))*20+dy*.6:y*20,p=dx?(t,h)=>[X,h,Z+t]:(t,h)=>[X+t,h,Z];ader(K,G,p,5+K.hs(k,j+140)*10,u*K.LV+.5,l*K.LV-3-K.hs(k,j+150)*6,.9+K.hs(k,j+160)*1.1,k+j)}}}
 // Wasser am Rand: schmales flaches Rinnsal an den Seitenmauern mit heller Kante (nur Bild), nicht vor Toren, Treppen und Galerien. In der Magma-Welt Lava
 function wasser(K,D){const f=F(),M=K3D.M,nx=M.nx,c=K.wa(K.colL(f.fluss[0]),f.fa[0]),t=K.wa(K.colL(f.fluss[1]),f.fa[1]),s=K.wa(K.colL(f.fluss[2]),f.fa[2]),o=K.wa(K.colL(f.fluss[2]),0),WZ=M.h*K3D.YS;
  for(const u of[0,1])for(let x=0;x<nx;x++){const k=(u?M.ny-1:0)*nx+x;if(M.sol[k]||M.rp[k]>=0||M.lv[k]||M.tore.some(q=>Math.abs(q.x-(x+.5)*20)<48&&(u?q.y>M.h-40:q.y<40)))continue;
   const x0=x*20,x1=x0+20,w=i=>11+K.hs(i,u+91)*9,a=w(x),b=w(x+1);
   if(u)K.quad(D,[x0,.7,WZ],[x1,.7,WZ],[x1,.7,WZ-b],[x0,.7,WZ-a],t,t,c,c);else K.quad(D,[x0,.7,a],[x1,.7,b],[x1,.7,0],[x0,.7,0],c,c,t,t);
   if(u)K.quad(D,[x0,.8,WZ-a],[x1,.8,WZ-b],[x1,.8,WZ-b-3],[x0,.8,WZ-a-3],s,s,o,o);else K.quad(D,[x0,.8,a+3],[x1,.8,b+3],[x1,.8,b],[x0,.8,a],o,o,s,s)}}
 // Goldenes Zeichen am Boden jeder Verschanz-Stelle: hier lohnt sich eine Festung (nur Bild)
 function zeichen(K,D){if(typeof SRVK==='undefined')return;for(const s of SRVK.spots()){const c=K.colL('#e8c060');K.ring(D,s.x,s.y,21,22.4,c,.5,32);K.ring(D,s.x,s.y,25,25.8,c,.3,32);const h=K3D.hAt(s.x,s.y)+.7,z=s.y*K3D.YS,a=K.wa(c,.5);for(let i=0;i<4;i++){const t=i*1.5708,C=Math.cos(t),N=Math.sin(t),p=(u,v)=>[s.x+C*u-N*v,h,z+N*u+C*v];K.quad(D,p(12,3.4),p(19,0),p(12,-3.4),p(8,0),a)}}}
 // ---------------------------------------------------------- AUFBAU (feste Netze B beleuchtet, G leuchtend, D durchsichtig)
 function boden(K,B,G,D){LU=[];RA=[];ZT=[];if(!an())return;const f=F();if(f.wa)K=Object.assign({},K,{WC:K.mul(K.WC,f.wa),WD:K.mul(K.WD,f.wa)});if(f.st)K=Object.assign({},K,{WC:K.colL(f.st[0]),WD:K.colL(f.st[1]),TR:K.colL(f.st[2])});const M=K3D.M,q=K.q,WX=M.w,WZ=M.h*K3D.YS,M0=K.mul(K.WC,.78),MD=K.mul(K.WD,.85),MH=K.mul(K.WC,.95),TR=K.TR,al=K.colL(f.al),hs=K.hs;
  // Grundton der ganzen Karte (Boden, Klippen, Statuen) dunkler und kuehler, bevor die Arena dazukommt
  for(let i=0;i<B.c.length;i+=3){B.c[i]*=f.dk[0];B.c[i+1]*=f.dk[1];B.c[i+2]*=f.dk[2]}
  // Oeffnungen je Seite: Tore und Nische
  const OF={E:[],W:[],N:[],S:[]};M.tore.forEach((t,i)=>{const s=seiteVon(t.x,t.y),o=oeffnung(s,t.x,t.y,t.b);OF[s].push({...o,i,n:t.n,tor:1})});
  for(const[x,y]of M.nischen||(M.haendler?[M.haendler]:[])){const s=seiteVon(x,y),o=oeffnung(s,x,y);OF[s].push({...o,i:-1,n:'NISCHE',tor:0})}
  for(const s of['E','W','N','S']){const L0=s==='E'||s==='W'?WZ:WX,hw=s==='W'?HWW:HW,O=OF[s].sort((a,b)=>a.u0-b.u0);
   // Mauerstuecke zwischen den Oeffnungen, ueber Toren der Sturz
   let u=-DK;const ende=L0+DK;for(const o of[...O,{u0:ende,u1:ende}]){if(o.u0>u)kasten(K,B,s,u,o.u0,-8,hw,0,DK,MH,M0,MD);if(o.tor)kasten(K,B,s,o.u0,o.u1,HO,Math.max(hw,HO+10),0,DK,MH,M0,MD);u=Math.max(u,o.u1)}
   // Zinnen und Abschluss (hinten niedrig: Bruchkante)
   if(s!=='W'){kasten(K,B,s,-DK,L0+DK,hw-2,hw,-1,DK+1,K.mul(MH,1.12),M0);for(let a=-DK+4;a<L0+DK-6;a+=16){if(q&&hs(a|0,s.charCodeAt(0))<.16)continue;kasten(K,B,s,a,a+9,hw,hw+7,0,DK*.6,MH,M0)}}
   else for(let a=0;a<L0;a+=22){const h=hw+hs(a|0,5)*14;kasten(K,B,s,a+2,a+8+hs(a|0,6)*8,hw-1,h,2,DK-2,MH,M0)}
   // Pfeiler, Algen (Magma: Glutadern), Fackeln, Ketten
   const P=[];for(let a=40;a<L0-20;a+=80){if(O.some(o=>a>o.u0-16&&a<o.u1+16))continue;P.push(a);kasten(K,B,s,a-5,a+5,-6,hw+(s==='W'?0:4),-3,DK,K.mul(MH,1.08),M0,MD)}
   if(f.lava){for(let a=14;a<L0;a+=q?26:60){if(O.some(o=>a>o.u0-12&&a<o.u1+12)||hs(a|0,s.charCodeAt(0)+3)<.35)continue;ader(K,G,(u,y)=>W3(s,u,y,-.45),a,.5,s==='W'?10:22+hs(a|0,s.charCodeAt(0)+4)*36,1+hs(a|0,8)*1.4,a)}}
   else if(q)for(let a=6;a<L0;a+=9){if(O.some(o=>a>o.u0-6&&a<o.u1+6)||hs(a|0,s.charCodeAt(0)+3)<.35)continue;const h=6+hs(a|0,s.charCodeAt(0)+4)*(s==='W'?6:22),p=W3(s,a,0,-.35),r=W3(s,a+5,0,-.35),c=K.mixc(al,K.colL(f.am),hs(a|0,9));K.quad(B,[p[0],0,p[2]],[r[0],0,r[2]],[r[0],h*.7,r[2]],[p[0],h,p[2]],c,c,K.mixc(c,K.MD||c,.3),K.mixc(c,K.colL(f.ah),.4))}
   if(s!=='W'){P.forEach((a,j)=>{const p=W3(s,a,0,-3);if(j%2===0)fackel(K,B,G,p[0],34,p[2],SEITE[s].ry,q);else if(q&&j<P.length-1){const b=P[j+1],c=W3(s,a,HW-12,-3.5),d=W3(s,b,HW-12,-3.5);kette(K,B,c,d,16)}})}}
  // Tore und Nische
  for(const s of['E','W','N','S'])for(const o of OF[s]){const w=o.u1-o.u0,um=(o.u0+o.u1)/2;if(o.tor){const[R,L]=rahmen(K,B,G,o.n,w,q);ins(K,B,R,s,um);ins(K,G,L,s,um);
    const ry=SEITE[s].ry,c=Math.cos(ry),sn=Math.sin(ry),p=W3(s,um,0,0),col=o.n==='GITTER'?f.gi:o.n==='HOEHLE'?f.ho:f.ri;
    // Fackeln neben dem Gitter
    if(o.n==='GITTER')for(const k of[-1,1]){const x=p[0]+c*k*(w/2+5)+sn*4,z=p[2]-sn*k*(w/2+5)+c*4;fackel(K,B,G,x,30,z,ry,q)}
    // Leuchten: in der Oeffnung und davor am Boden (nur offen, Hoehle schimmert auch zu)
    const k0=o.n==='HOEHLE'?.22:o.n==='RISS'?.12:0,C=K.colL(col),A=(x,y,z)=>[p[0]+c*x+sn*z,y,p[2]-sn*x+c*z];
    leucht(A(-w/2,0,-6),A(w/2,0,-6),A(w/2,HO,-6),A(-w/2,HO,-6),C,.0,o.i,k0,.9);for(let j=0;j<12;j++){const u=j/12*Math.PI,t=(j+1)/12*Math.PI,R=w*.75;LU.push(...A(0,.6,2),C[0],C[1],C[2],.75,o.i,k0,...A(Math.cos(t)*R,.6,2+Math.sin(t)*R*.9),C[0],C[1],C[2],0,o.i,k0,...A(Math.cos(u)*R,.6,2+Math.sin(u)*R*.9),C[0],C[1],C[2],0,o.i,k0)}
    // Rauch: Punkte vor dem Tor
    for(let j=0;j<(q?22:10);j++){const a=A((hs(j,o.i+30)-.5)*w*.9,2+hs(j,o.i+31)*10,-4+hs(j,o.i+32)*6);RA.push(a[0],a[1],a[2],o.i,hs(j,o.i+33),0,0)}
    ZT.push({i:o.i,s,u:um,w,n:o.n,ry,p})}
   else{const[R,L]=nische(K,B,G,w);ins(K,B,R,s,um);ins(K,G,L,s,um)}}
  // Randmauern (M.rand): Mauerwerk mit Feuerschale
  for(const r of M.rand){if(r.ht<4)continue;if(r.ht===22)continue;if(r.ht<40){niedrig(K,B,G,r);continue}   // 22: Graeberfeld (karten_totenwald.js)
   const x0=r.x-r.w/2,x1=r.x+r.w/2,z0=(r.y-r.h/2)*K3D.YS,z1=(r.y+r.h/2)*K3D.YS,g0=K3D.hAt(r.x,r.y),h=g0+r.ht+6;K.box(B,x0,x1,g0-6,h,z0,z1,K.mul(MH,.9),M0,MD);K.box(B,x0-1.2,x1+1.2,h-4,h-1,z0-1.2,z1+1.2,K.mul(TR,.7),K.mul(TR,.55));
   for(const[a,b]of[[x0,z0],[x1-5,z0],[x0,z1-5],[x1-5,z1-5]])K.box(B,a,a+5,h,h+5,b,b+5,MH,M0);for(let y=g0+6;y<h-6;y+=10)K.box(B,x0-.4,x1+.4,y,y+.8,z0-.4,z1+.4,MD);
   const cx=(x0+x1)/2,cz=(z0+z1)/2;K.prism(B,cx,cz,h,h+3,3,6,8,K.colL('#2c2420'),K.colL('#4a3c30'));K.prism(G,cx,cz,h+2,h+9,4.5,0,6,K.colL(f.fl[0]),K.colL(f.fl[1]),.3);K.prism(G,cx,cz,h+3,h+12,2.4,0,5,K.colL(f.fl[1]),[1,1,1],1);halo(K,cx,h+8,cz,q?11:8,f.gl,.45,-1,1)}
  if(f.lava)klippen(K,G,D);wasser(K,D);zeichen(K,D);
  // Boden: Knochen, Algenflecken, Nebel (flach, nie ein Hindernis)
  const frei=(x,y)=>{if(!K3D.inside(x,y))return-1;const k=K3D.idx(x,y);return M.sol[k]||M.rp[k]>=0?-1:M.lv[k]};
  const kn=K.colL(f.kn),knd=K.mul(kn,.7),n=q?46:16;for(let i=0;i<n;i++){const r=hs(i,40),t=hs(i,41),x=r<.5?(t<.5?14+hs(i,42)*30:WX-14-hs(i,42)*30):hs(i,43)*WX,y=r<.5?hs(i,44)*M.h:(t<.5?10+hs(i,45)*22:M.h-10-hs(i,45)*22),l=frei(x,y);if(l<0)continue;const h=l*K.LV+.2,z=y*K3D.YS;
   for(let j=0;j<3;j++){const Q=K.mkB(),L=3+hs(i,j+50)*4;K.box(Q,-L,L,0,1,-.6,.6,kn,knd);K.prism(Q,-L,0,0,1.6,1.2,1,5,kn,kn);K.prism(Q,L,0,0,1.6,1.2,1,5,kn,kn);K.an(B,Q,x+(hs(i,j+55)-.5)*8,h,z+(hs(i,j+56)-.5)*8,1,hs(i,j+57)*6)}
   if(hs(i,58)<.3){K.prism(B,x+4,z-3,h,h+3.4,2.6,2,7,kn,kn);K.box(B,x+2.6,x+3.6,h+1.6,h+2.4,z-1.1,z-.5,K.colL('#100c08'));K.box(B,x+4.4,x+5.4,h+1.6,h+2.4,z-1.1,z-.5,K.colL('#100c08'))}}
  if(q){for(let i=0;i<26;i++){const x=hs(i,60)*WX,y=hs(i,61)*M.h,l=frei(x,y);if(l<0)continue;const h=l*K.LV+.35,z=y*K3D.YS,r=10+hs(i,62)*18,c=K.wa(K.mixc(al,K.colL(f.lava?'#080404':'#0a1a14'),.4),.5),o=K.wa(c,0);for(let j=0;j<9;j++){const a=j/9*6.2832,b=(j+1)/9*6.2832,k=.7+hs(i,j+63)*.5;K.quad(D,[x,h,z],[x+Math.cos(b)*r*k,h,z+Math.sin(b)*r*.7*k],[x+Math.cos(a)*r*k,h,z+Math.sin(a)*r*.7*k],[x+Math.cos(a)*r*k,h,z+Math.sin(a)*r*.7*k],c,o,o,o)}}
   // Bodennebel an den Mauern und vor den Toren
   const ne=K.colL(f.ne),neb=(x,z,r,a)=>{const h=Math.max(0,K3D.inside(x,z/K3D.YS)?K3D.hAt(x,z/K3D.YS):0)+3.5,c=K.wa(ne,a),o=K.wa(ne,0);for(let j=0;j<12;j++){const u=j/12*6.2832,w=(j+1)/12*6.2832;K.quad(D,[x,h,z],[x+Math.cos(w)*r*1.4,h,z+Math.sin(w)*r],[x+Math.cos(u)*r*1.4,h,z+Math.sin(u)*r],[x+Math.cos(u)*r*1.4,h,z+Math.sin(u)*r],c,o,o,o)}};
   for(const t of ZT){for(let j=0;j<3;j++){const d=20+j*26,x=t.p[0]+Math.sin(t.ry)*d+(hs(j,t.i+70)-.5)*30,z=t.p[2]+Math.cos(t.ry)*d+(hs(j,t.i+71)-.5)*30;neb(x,z,34+j*6,.2-j*.04)}}
   for(let i=0;i<14;i++){const s=i%4,a=hs(i,80),x=s===0?24:s===1?WX-24:a*WX,z=s===2?24:s===3?WZ-24:a*WZ;neb(x,z,40+hs(i,81)*30,.12)}}}
 // ---------------------------------------------------------- BEWEGTE TEILE je Tor (lokal gebaut, eine Gruppe je Tor)
 function teil(K,t){const f=F(),R=K.mkB(),w=t.w,x0=-w/2,x1=w/2,ei=K.colL('#3a3a40'),eid=K.colL('#1c1c22'),ho=K.colL('#5a3a22'),hod=K.colL('#2c1c10');const T={a:t,B:[]};
  if(t.n==='GITTER'){for(let x=x0+3;x<x1;x+=7){K.box(R,x-1.1,x+1.1,0,HO+2,-3.2,-1,ei,ei,eid);K.prism(R,x,-2.1,-3,0,0,1.6,4,eid,ei)}for(const y of[10,24,38])K.box(R,x0,x1,y-1.2,y+1.2,-3.6,-.6,ei,ei,eid);T.B.push(R)}
  else if(t.n==='HOEHLE'){const c=K.colL('#4a5258'),d=K.colL('#2a3036'),r=HO*.56;for(let i=0;i<11;i++){const a=i/11*6.2832,b=(i+1)/11*6.2832,k=1+K.hs(i,95)*.08,A=[Math.cos(a)*r*k,Math.sin(a)*r*k],B2=[Math.cos(b)*r,Math.sin(b)*r],e=i%2?c:d;
     K.quad(R,[0,0,8],[A[0],A[1],8],[B2[0],B2[1],8],[B2[0],B2[1],8],e);K.quad(R,[0,0,-8],[B2[0],B2[1],-8],[A[0],A[1],-8],[A[0],A[1],-8],e);K.quad(R,[A[0],A[1],-8],[B2[0],B2[1],-8],[B2[0],B2[1],8],[A[0],A[1],8],K.mul(e,1.1))}T.B.push(R)}
  else{const sp=K.colL('#2e3236'),sp2=K.colL('#454b50');const gl=K.colL(F().ri),gh=K.mixc(gl,[1,1,1],.35);for(const s of[-1,1]){const Q=K.mkB(),b=w/2;for(let y=0;y<HO;y+=6){const e=K.hs(y,s+3)*2.4;K.box(Q,s<0?-b:e,s<0?-e:b,y,y+6,-DK/2,DK/2-4,K.mixc(sp,sp2,K.hs(y,s)),sp,sp);K.box(Q,s<0?-e-.01:e-1,s<0?-e+1:e+.01,y,y+6,-DK/2+1,DK/2-3.6,gh,gl)}T.B.push(Q)}}
  return T}
 // ---------------------------------------------------------- LEUCHT- UND RAUCH-STOFF (ein Netz fuer alle Leuchten, eins fuer allen Rauch)
 const lMat=T=>new T.ShaderMaterial({uniforms:{uT:{value:0},uO:{value:[0,0,0,0,0]}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:'attribute vec4 col;attribute vec2 q;uniform float uT;uniform float uO[5];varying vec4 vC;void main(){float o=1.;int g=int(q.x+.5);if(q.x>-.5){o=uO[0];if(g==1)o=uO[1];else if(g==2)o=uO[2];else if(g==3)o=uO[3];else if(g==4)o=uO[4];o=q.y+(1.-q.y)*o;}'+
   'float fl=.82+.18*sin(uT*.23+position.x*.31+position.z*.17)*sin(uT*.11+position.y);vC=vec4(col.rgb,col.a*o*fl);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec4 vC;void main(){if(vC.a<.004)discard;gl_FragColor=vec4(vC.rgb*vC.a,vC.a);}'});
 const rMat=T=>new T.ShaderMaterial({uniforms:{uT:{value:0},uP:{value:1},uO:{value:[0,0,0,0,0]},uS:{value:[1e4,1e4,1e4,1e4,1e4]},uD:{value:[0,0,0,0,0,0,0,0,0,0]},uC:{value:new T.Color('#8a9aa8')}},transparent:true,depthWrite:false,
  vertexShader:'attribute vec4 q0;uniform float uT,uP;uniform float uO[5];uniform float uS[5];uniform float uD[10];varying float vA;void main(){int g=int(q0.x+.5);float o=uO[0],s=uS[0],dx=uD[0],dz=uD[1];'+
   'if(g==1){o=uO[1];s=uS[1];dx=uD[2];dz=uD[3];}else if(g==2){o=uO[2];s=uS[2];dx=uD[4];dz=uD[5];}else if(g==3){o=uO[3];s=uS[3];dx=uD[6];dz=uD[7];}else if(g==4){o=uO[4];s=uS[4];dx=uD[8];dz=uD[9];}'+
   'float t=fract(uT/110.+q0.y),k=clamp(1.-s/150.,0.,1.)+o*.18;vec3 p=position+vec3(dx,0.,dz)*t*46.+vec3(sin(uT*.03+q0.y*9.)*6.,t*34.,cos(uT*.027+q0.y*7.)*6.);'+
   'vA=k*t*(1.-t)*3.2;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp((10.+t*26.)*uP/-m.z,1.,90.);gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform vec3 uC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*vA*.55;if(a<.01)discard;gl_FragColor=vec4(uC,a);}'});
 // ---------------------------------------------------------- NETZE (einmal je Aufbau) und LEBEN (je Bild)
 function netze(K,V,R){if(!an()||!ZT.length&&!LU.length)return;const T=K.T,g=new T.Group(),mat=K.LOOK.stoff({satt:1.15}),X=R.srv={g,T:[],mats:[mat]};R.g.add(g);
  // feste Tageszeit fuer die Arena (GLANZ, glanz_himmel.js): K5a NACHT
  V.tz=K3D.M.id==='srv_totenwald'||K3D.M.welt===3?4:3;   // 4: MOORNACHT, nur Totenwald
  for(const t of ZT){const P=teil(K,t),G=new T.Group();G.position.set(t.p[0],t.p[1],t.p[2]);G.rotation.y=t.ry;P.m=P.B.map(b=>{const m=K.mesh(b,mat);m.castShadow=K.q>0;const H=new T.Group();H.add(m);G.add(H);return H});
   // Drehpunkt der Tuerfluegel an der Angel
   P.G=G;g.add(G);X.T.push(P)}
  if(LU.length){const b=new T.BufferGeometry(),P=[],C=[],Q=[];for(let i=0;i<LU.length;i+=9){P.push(LU[i],LU[i+1],LU[i+2]);C.push(LU[i+3],LU[i+4],LU[i+5],LU[i+6]);Q.push(LU[i+7],LU[i+8])}
   b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('col',new T.Float32BufferAttribute(C,4));b.setAttribute('q',new T.Float32BufferAttribute(Q,2));const m=lMat(T),o=new T.Mesh(b,m);o.frustumCulled=false;o.renderOrder=6;g.add(o);X.lu=m;X.mats.push(m)}
  if(RA.length){const b=new T.BufferGeometry(),P=[],Q=[];for(let i=0;i<RA.length;i+=7){P.push(RA[i],RA[i+1],RA[i+2]);Q.push(RA[i+3],RA[i+4],0,0)}b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('q0',new T.Float32BufferAttribute(Q,4));
   const m=rMat(T);m.uniforms.uC.value.set(F().ra);ZT.forEach(t=>{m.uniforms.uD.value[t.i*2]=Math.sin(t.ry);m.uniforms.uD.value[t.i*2+1]=Math.cos(t.ry)});const o=new T.Points(b,m);o.frustumCulled=false;o.renderOrder=7;g.add(o);X.ra=m;X.mats.push(m)}
  R.mats.push(...X.mats)}
 const glatt=u=>u*u*(3-2*u);
 function lebe(R,V){const X=R.srv;if(!X)return;neu();const dt=S.lt<0?0:Math.max(0,Math.min(12,tick-S.lt));S.lt=tick;
  for(let i=0;i<5;i++){const z=S.z[i];if(S.u[i]!==z)S.u[i]=z?Math.min(1,S.u[i]+dt/50):Math.max(0,S.u[i]-dt/40)}
  for(const P of X.T){const t=P.a,u=glatt(S.u[t.i]),w=t.w;
   if(t.n==='GITTER'){if(P.m[0])P.m[0].position.y=u*(HO+1)}
   else if(t.n==='HOEHLE'){const H=P.m[0];if(H){const r=HO*.56;H.position.set(0,r-1,-u*34);H.rotation.x=-u*34/r}}
   else P.m.forEach((H,j)=>{H.position.x=(j?1:-1)*u*(w*.5+2);H.position.z=-u*4})
   P.G.visible=true}
  if(X.lu){const U=X.lu.uniforms;U.uT.value=tick;for(let i=0;i<5;i++)U.uO.value[i]=S.u[i]}
  if(X.ra){const U=X.ra.uniforms,A=A3D.teile();U.uT.value=tick;U.uP.value=A.KS*A.gl.height*A.KM/H;for(let i=0;i<5;i++){U.uO.value[i]=S.u[i];U.uS.value[i]=tick-S.t0[i]}}}
 {const b0=KBILD.boden,n0=KBILD.netze,l0=KBILD.lebe;KBILD.boden=function(K,B,G,D){b0(K,B,G,D);boden(K,B,G,D)};
  KBILD.netze=function(K,V,g){const r=n0(K,V,g);netze(K,V,r);return r};KBILD.lebe=function(r,V,me){l0(r,V,me);lebe(r,V)}}
 // ---------------------------------------------------------- LICHT der Arena: duesterer als der Gezeitenhof (K5a Nacht mit Fackeln)
 {const L=A3D.LOOK,b0=L.beleuchte;L.beleuchte=function(wd,q,u=0){b0.call(this,wd,q,u);if(!an()||scene!=='arena')return;const A=A3D.teile();if(!A.hemi)return;
   A.hemi.color.multiply(new A.T.Color(F().li));A.hemi.intensity*=.7;A.sun.intensity*=.66}}
 return{auf,zu,offen,zustand:()=>S.u.slice()}})();
