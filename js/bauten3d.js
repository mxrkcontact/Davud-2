// Fallen Thrones - SURVIVAL: 3D-Bild der Bauten (Chat BAUTEN). Nur Bild, nie Spielregel. Liest Wv.bau (beim Gast aus dem Schnappschuss) und den Haendler (survival_handel.js).
// Haengt sich an KBILD (karten_bild.js) wie karten_tore.js: netze = Gruppe und Stoff je Aufbau, lebe = je Bild Bauten anlegen, stellen, drehen, einstuerzen lassen.
// Je Bau ein Koerper (fest) und ein Kopf (dreht sich zum Ziel: Armbrust, Moerserrohr), beide mit Kontur im Comic-Stil der Karte (LOOK.stoff, LOOK.kontur). Keine Knochen.
// Formen werden je Art, Stufe, Variante und Besitzerfarbe einmal gebaut und von allen Bauten geteilt. Budget: Turm hoechstens 600 Dreiecke, Kaserne 900.
// Varianten B4 (BVAR in survival_bau.js): a STEIN (Atlantis: Stein, Bronze, blaue Daecher), b HOLZ (Lager: Holzgerueste, Karren, Zelte).
// Stufen: 2 groesser mit Fahne in der Spielerfarbe, 3 noch groesser mit Dach und goldener Spitze.
// =====================================================================================
const BAU3D=(()=>{
 const an=()=>typeof BAU!=='undefined'&&!!(Wv&&Wv.srv&&K3D.M);
 const GR=[1,1.12,1.25];
 // ---------------------------------------------------------- BAUTEILE (lokal: Fuss in 0, y nach oben, Blick des Kopfes nach +x)
 let K=null;const C=h=>K.colL(h);
 const kast=(B,x0,x1,y0,y1,z0,z1,c,d)=>K.box(B,x0,x1,y0,y1,z0,z1,c,d||K.mul(c,.78),d||K.mul(c,.7));
 const saeule=(B,x,z,y0,y1,r0,r1,n,c,d,cap)=>K.prism(B,x,z,y0,y1,r0,r1,n,d||K.mul(c,.75),c,Math.PI/n,cap||c);
 // gedreht anhaengen: Teil S um rz (in x-y) und ry (um y) gedreht an Stelle x,y,z
 const dreh=(B,f,x,y,z,ry,rz)=>{const S=K.mkB();f(S);K.an(B,S,x,y,z,1,ry||0,rz||0)};
 // zweiseitige Flaeche (Fahne, Tuch)
 const tuch=(B,a,b,c,d,f)=>{K.quad(B,a,b,c,d,f);K.quad(B,d,c,b,a,K.mul(f,.85))};
 // Fahne schraeg (45 Grad), damit man sie aus jeder Kamerarichtung sieht; Tuch heller als die Spielerfarbe, weil das Nachtlicht sie sonst schluckt
 function fahne(B,x,y0,y1,z,fc,lv){kast(B,x-.7,x+.7,y0,y1,z-.7,z+.7,C('#5a3a1e'));const w=Math.sin(lv)*1.2,f=K.mul(K.mixc(fc,[1,1,1],.15),1.45),d=.72;
  tuch(B,[x+.5,y1-1,z+.5],[x+10*d,y1-2+w,z+10*d],[x+10*d,y1-9+w,z+10*d],[x+.5,y1-9,z+.5],f);
  if(lv>2)saeule(B,x,z,y1,y1+5,1.4,0,5,C('#ffd040'),C('#c89020'))}
 function spitze(B,x,y,z,h){saeule(B,x,z,y,y+2,2.4,2.4,6,C('#ffd040'),C('#c89020'));saeule(B,x,z,y+2,y+h,2.2,0,6,C('#ffe880'),C('#d8a020'))}
 // ---------------------------------------------------------- BOGENTURM
 function turm(v,lv,fc){const B=K.mkB(),H=K.mkB();
  if(v==='a'){const st=C('#a8b0ba'),sd=C('#737c88'),ba=C('#3f6f94'),ho=C('#8a5a32'),hd=C('#5a3a1e'),da=C('#2f86a8');
   saeule(B,0,0,0,24,11,9.6,8,st,sd);saeule(B,0,0,24,27,10.7,10.7,8,K.mul(fc,1.2));saeule(B,0,0,27,30,12.8,12.8,8,ho,hd);
   kast(B,-3,3,0,9,9.4,10.4,C('#2a1c12'));kast(B,-1,1,13,19,9.6,10.6,C('#1c1410'));
   for(let i=0;i<8;i++){const a=i/8*6.2832+.39,x=Math.cos(a)*11.4,z=Math.sin(a)*11.4;if(i%2)kast(B,x-1.8,x+1.8,30,34,z-1.8,z+1.8,st,sd)}
   if(lv>1)fahne(B,-10,30,50,-3,fc,lv);
   if(lv>2){for(const[x,z]of[[8,8],[-8,8],[8,-8],[-8,-8]])kast(B,x-.8,x+.8,30,44,z-.8,z+.8,hd);saeule(B,0,0,44,56,15,0,8,da,K.mul(da,.7));spitze(B,0,56,0,9)}
   // Kopf: Drehteller und Armbrust
   saeule(H,0,0,0,2.4,5,5,6,hd);kast(H,-4,10,2.4,4.6,-1.2,1.2,ho,hd);kast(H,7,8.6,3,4.4,-7.5,7.5,C('#6a4a2a'));kast(H,8.6,9.2,3.4,4,-7,-6,C('#e8e0d0'));kast(H,8.6,9.2,3.4,4,6,7,C('#e8e0d0'));
   kast(H,6,13,3.8,4.4,-.35,.35,C('#d8e4ee'));kast(H,-4.5,-2.5,0,6,-2,2,C('#3a4450'))}
  else{const ho=C('#a06e3c'),hd=C('#6a4422'),se=C('#d8c090'),st=C('#d0a860');
   for(const[x,z]of[[8,8],[-8,8],[8,-8],[-8,-8]])kast(B,x-1.4,x+1.4,0,27,z-1.4,z+1.4,ho,hd);
   for(const s of[-1,1]){dreh(B,S=>kast(S,-11,11,-.8,.8,-.8,.8,hd),0,13,s*8,0,.95);dreh(B,S=>kast(S,-11,11,-.8,.8,-.8,.8,hd),s*8,13,0,Math.PI/2,.95)}
   kast(B,-12,12,27,30,-12,12,ho,hd);for(const s of[-1,1]){kast(B,-12,12,30,33,s*11.4-.6,s*11.4+.6,hd);kast(B,s*11.4-.6,s*11.4+.6,30,33,-12,12,hd)}
   for(let y=3;y<27;y+=5)kast(B,-3,3,y,y+1,9.6,10.4,se);kast(B,-3.6,-2.6,0,28,9.4,10.4,hd);kast(B,2.6,3.6,0,28,9.4,10.4,hd);
   if(lv>1)fahne(B,-11,30,50,-11,fc,lv);
   if(lv>2){for(const[x,z]of[[11,11],[-11,11],[11,-11],[-11,-11]])kast(B,x-.7,x+.7,30,42,z-.7,z+.7,hd);K.prism(B,0,0,42,53,17,0,4,K.mul(st,.75),st,Math.PI/4,st);spitze(B,0,53,0,9)}
   saeule(H,0,0,0,3,4.4,4.4,6,hd);kast(H,-5,11,3,5,-1.4,1.4,ho,hd);dreh(H,S=>kast(S,0,9,-.9,.9,-.7,.7,hd),8,4,1,-1.1);dreh(H,S=>kast(S,0,9,-.9,.9,-.7,.7,hd),8,4,-1,1.1);
   kast(H,7,8,3.6,4.4,-9,9,se);kast(H,4,15,4.6,5.4,-.45,.45,C('#e0e8f0'));kast(H,14,16,4.3,5.7,-.9,.9,C('#9aa4b0'))}
  return{B,H,hy:30}}
 // ---------------------------------------------------------- MOERSER
 function moerser(v,lv,fc){const B=K.mkB(),H=K.mkB(),ei=C('#4a4e5a'),br=C('#c8902c'),go=C('#ffd040');
  const rohr=(S,g)=>{saeule(S,0,0,0,14,5,5.8,8,ei,K.mul(ei,.7));saeule(S,0,0,12.5,15.5,6.6,6.6,8,g?go:br,null,C('#14161c'));saeule(S,0,0,4,6,6.2,6.2,8,g?go:br)};
  if(v==='a'){const st=C('#a8b0ba'),sd=C('#737c88'),ba=C('#3f6f94');
   saeule(B,0,0,0,9,13.5,12.4,10,st,sd);saeule(B,0,0,9,11,13.1,13.1,10,K.mul(fc,1.2));if(lv>1)for(let i=0;i<5;i++){const a=i/5*6.2832,x=Math.cos(a)*13.2,z=Math.sin(a)*13.2;kast(B,x-1,x+1,3,7,z-1,z+1,br)}
   if(lv>1)fahne(B,-12,11,30,-5,fc,lv);if(lv>2)spitze(B,10,11,-8,10);
   kast(H,-5,5,0,3,-5,5,C('#5a3a1e'));kast(H,-5.5,-4.5,0,8,-5.5,5.5,ei);kast(H,4.5,5.5,0,8,-5.5,5.5,ei);dreh(H,S=>rohr(S,lv>2),0,4,0,0,-.8)}
  else{const ho=C('#a06e3c'),hd=C('#6a4422');kast(B,-13,13,5,9,-8,8,ho,hd);kast(B,-15,-12,6,7.5,-1,1,hd);
   for(const sx of[-8,8])for(const sz of[-9.6,9.6])dreh(B,S=>{saeule(S,0,0,-1,1,4.6,4.6,8,hd,K.mul(hd,.7),C('#3a2412'));saeule(S,0,0,-1.4,1.4,1.4,1.4,5,ei)},sx,4.6,sz,Math.PI/2,Math.PI/2);
   for(let i=0;i<3;i++)saeule(B,-9+i*3,4,9,11,1.6,1.6,6,C('#2a2a30'));
   if(lv>1)fahne(B,11,9,28,-6,fc,lv);if(lv>2)spitze(B,-11,9,-6,10);
   kast(H,-5,5,0,3,-4,4,hd);dreh(H,S=>rohr(S,lv>2),0,3,0,0,-.75)}
  return{B,H,hy:v==='a'?11:9}}
 // ---------------------------------------------------------- KASERNE
 function kaserne(v,lv,fc){const B=K.mkB();
  if(v==='a'){const st=C('#a8b0ba'),sd=C('#737c88'),da=C('#2f86a8'),dd=K.mul(da,.7),ho=C('#5a3a1e');
   kast(B,-14,14,0,16,-10,10,st,sd);kast(B,-15,15,15,17,-11,11,K.mul(fc,1.2));
   // Satteldach
   K.quad(B,[-16,17,11.5],[16,17,11.5],[16,28,0],[-16,28,0],da);K.quad(B,[16,17,-11.5],[-16,17,-11.5],[-16,28,0],[16,28,0],dd);
   K.quad(B,[-15,17,-11],[-15,17,11],[-15,28,0],[-15,28,0],K.mul(st,.9));K.quad(B,[15,17,11],[15,17,-11],[15,28,0],[15,28,0],K.mul(st,.9));
   kast(B,-4,4,0,11,9.6,10.8,C('#2a1c12'));saeule(B,0,10.2,11,11.1,4,4,6,C('#2a1c12'));kast(B,-4.6,-4,0,11.5,9.8,11,ho);kast(B,4,4.6,0,11.5,9.8,11,ho);
   for(const x of[-10,9])kast(B,x-1.6,x+1.6,8,12,9.8,10.6,C('#ffd27a'));kast(B,8,11,22,31,-4,-1,sd);
   if(lv>1){saeule(B,-18,-6,0,22,5,4.4,8,st,sd);saeule(B,-18,-6,22,30,6,0,8,da,dd);fahne(B,-18,30,44,-6,fc,lv)}
   if(lv>2){spitze(B,0,28,0,11);saeule(B,18,6,0,20,4.6,4,8,st,sd);saeule(B,18,6,20,27,5.6,0,8,da,dd);fahne(B,14,17,34,10.5,fc,lv)}}
  else{const ho=C('#a06e3c'),hd=C('#6a4422'),zt=C('#e8d8b0'),zd=C('#b8a478');
   for(let i=0;i<14;i++){const a=i/14*6.2832+.22;if(Math.abs(a-1.57)<.42)continue;const x=Math.cos(a)*16,z=Math.sin(a)*14;saeule(B,x,z,0,10+(i%2)*2,1.5,1.5,4,ho,hd);saeule(B,x,z,10+(i%2)*2,13+(i%2)*2,1.5,0,4,hd,hd)}
   saeule(B,0,-1,0,6,11,10,6,zt,zd);saeule(B,0,-1,6,24,10,0,6,zt,zd);for(let i=0;i<6;i++){const a=i/6*6.2832+Math.PI/6;kast(B,Math.cos(a)*10-.4,Math.cos(a)*10+.4,0,7,Math.sin(a)*10-1-.4,Math.sin(a)*10-1+.4,fc)}
   kast(B,-3,3,0,7,8.4,9.2,C('#3a2a1a'));saeule(B,0,-1,24,27,1,1,4,hd);fahne(B,0,26,38,-1,fc,Math.max(2,lv));
   if(lv>1){saeule(B,-12,-8,0,4,6,5.6,6,zt,zd);saeule(B,-12,-8,4,15,5.6,0,6,zt,zd)}
   if(lv>2){saeule(B,12,-8,0,4,6,5.6,6,zt,zd);saeule(B,12,-8,4,15,5.6,0,6,zt,zd);spitze(B,0,38,-1,10)}}
  return{B,H:null,hy:0}}
 const BAUER={arrow:turm,mortar:moerser,spawn:kaserne};
 const farbe=o=>typeof PCOL!=='undefined'&&PCOL[o]?PCOL[o]:'#4a8ad8';
 // Form einmal bauen (Netze und Kontur), danach geteilt
 function form(X,ty,lv,o){const v=typeof BVAR!=='undefined'?BVAR.v('b4'):'a',k=ty+lv+v+o;let F=X.F.get(k);if(F)return F;const f=BAUER[ty](v,lv,C(farbe(o)));
  const geo=B=>{if(!B||!B.p.length)return null;const m=K.mesh(B,X.mat),ko=K.LOOK.kontur(B,0,B.p.length,.9);return{g:m.geometry,kg:ko?ko.geometry:null,km:ko?ko.material:null,n:B.p.length/9}};
  F={k,b:geo(f.B),h:geo(f.H),hy:f.hy,n:(f.B.p.length+(f.H?f.H.p.length:0))/9};X.F.set(k,F);return F}
 function netz(X,G,cast){const g=new K.T.Group(),m=new K.T.Mesh(G.g,X.mat);m.castShadow=cast;m.frustumCulled=false;g.add(m);if(G.kg){const k=new K.T.Mesh(G.kg,G.km);k.renderOrder=.2;k.frustumCulled=false;g.add(k)}return g}
 // ---------------------------------------------------------- EIN BAU IM BILD
 function neu(X,b){const F=form(X,b.ty,b.lv,b.o),T=K.T,g=new T.Group(),o={key:F.k,g,kopf:null,F,h0:b.hp,wk:0,s:(b.id*7919%1000)/1000};
  o.k=new T.Group();g.add(o.k);o.k.add(netz(X,F.b,K.q>0));if(F.h){o.kopf=netz(X,F.h,false);o.kopf.position.y=F.hy;o.k.add(o.kopf)}X.g.add(g);return o}
 function weg(X,o){X.g.remove(o.g)}
 function stelle(o,b){const g=o.g,YS=K3D.YS,s=GR[(b.lv||1)-1];g.position.set(b.x,b.z||K3D.hAt(b.x,b.y),b.y*YS);
  let sy=s,sx=s,dy=0,rz=0,rx=0;
  if(b.bl>0){const u=1-b.bl/BAU.BL,e=u<.7?u/.7:1+Math.sin((u-.7)/.3*Math.PI)*.08;sy=s*Math.max(.05,e);sx=s*(.85+.15*Math.min(1,u*1.4))}
  if(b.hp<o.h0&&!b.tot)o.wk=10;o.h0=b.hp;if(o.wk>0){o.wk--;const w=Math.sin(o.wk*1.6)*.05*o.wk/10;rz=w;sx*=1+Math.abs(w)}
  if(b.tot>0){const u=Math.min(1,b.tot/BAU.TOT),e=u*u;rz=(o.s<.5?-1:1)*e*.9;rx=(o.s-.5)*e*.6;dy=-e*s*26;sy*=1-e*.45}
  // Kaserne (ohne Kopf): Tuer zeigt zur Kartenmitte (b.aim beim Bauen); die anderen drehen nur den Kopf
  const ry=o.kopf?0:Math.atan2(Math.cos(b.aim||0),Math.sin(b.aim||0));g.scale.set(sx,sy,sx);g.position.y+=dy;g.rotation.set(rx,ry,rz);
  if(o.kopf){o.kopf.rotation.y=-(b.aim||0);const r=b.sh>0?Math.sin(b.sh/8*Math.PI)*1.4:0;o.kopf.position.x=-Math.cos(b.aim||0)*r;o.kopf.position.z=-Math.sin(b.aim||0)*r}
  else if(b.sh>0){const k=1+Math.sin(b.sh/20*Math.PI)*.06;g.scale.x*=k;g.scale.z*=k}}
 // ---------------------------------------------------------- BAUPLAETZE: leuchtende Ringe in der Pause
 function ringNetz(X){const B=K.mkB(true),c=C('#ffe08a'),n=28,R0=12.5,R1=15.5;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(r,w)=>[Math.cos(w)*r,0,Math.sin(w)*r];
   K.quad(B,p(R1,b),p(R1,a),p(R0,a),p(R0,b),K.wa(c,.0),K.wa(c,.0),K.wa(c,.95),K.wa(c,.95));K.quad(B,p(R0,b),p(R0,a),p(R0-5,a),p(R0-5,b),K.wa(c,.95),K.wa(c,.95),K.wa(c,.0),K.wa(c,.0));
   K.quad(B,[0,0,0],p(R0-5,b),p(R0-5,a),p(R0-5,a),K.wa(c,.14))}
  for(let i=0;i<4;i++){const w=i/4*6.2832+.78,ux=Math.cos(w),uz=Math.sin(w),vx=-uz,vz=ux,q=(r,s)=>[ux*r+vx*s,0,uz*r+vz*s];K.quad(B,q(6,-2.4),q(6,2.4),q(1.6,0),q(1.6,0),K.wa(C('#ffffff'),.8))}
  const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(B.p,3));g.setAttribute('color',new K.T.Float32BufferAttribute(B.c,4));return g}
 function ringe(X,V){const L=BAU.plaetze(),pz=BAU.pause()&&!(typeof HAENDLER!=='undefined'&&HAENDLER.offen()),me=V.P[mySlot()];
  while(X.r.length<L.length){const m=new K.T.Mesh(X.rg,X.rm);m.renderOrder=3;m.frustumCulled=false;X.g.add(m);X.r.push(m)}
  const voll=me&&BAU.meine(mySlot()).length>=BAU.MAXJE;
  L.forEach((q,i)=>{const m=X.r[i],sicht=pz&&!voll&&!BAU.besetzt(i);m.visible=sicht;if(!sicht)return;const h=K3D.hAt(q[0],q[1]);m.position.set(q[0],h+.6,q[1]*K3D.YS);
   const sel=BAU.UI.pl===i,nah=me&&Math.hypot(me.x-q[0],(me.y-q[1])*1.25)<34,k=(sel?1.25:nah?1.12:1)+.05*Math.sin(tick*.12+i);m.scale.set(k,1,k);m.rotation.y=tick*.01*(i%2?1:-1)});
  X.rm.opacity=.65+.35*Math.sin(tick*.09)}
 // ---------------------------------------------------------- HAENDLER-STAND in der Nische: Tisch mit Ware, Kisten, Laterne (die Figur selbst ist ein Knochenritter aus Wv.al)
 function stand(X){const B=K.mkB(),ho=C('#8a5a32'),hd=C('#5a3a1e'),tu=C('#7a2a8a');kast(B,-9,9,7,9,-5,5,ho,hd);for(const x of[-8,8])for(const z of[-4,4])kast(B,x-.8,x+.8,0,7,z-.8,z+.8,hd);
  tuch(B,[-9.2,9,5.2],[9.2,9,5.2],[9.2,4,5.6],[-9.2,4,5.6],tu);for(const[x,c]of[[-6,'#ff4060'],[-2,'#9fd8ff'],[2,'#ffd040'],[6,'#7dff9a']])saeule(B,x,0,9,12,1.8,1.2,6,C(c),K.mul(C(c),.6));
  for(const[x,z,s]of[[-14,-4,5],[-13,5,4],[13,-5,4.4]])kast(B,x-s,x+s,0,s*1.6,z-s,z+s,ho,hd);kast(B,-15,-14,0,26,-1,0,hd);tuch(B,[-14,26,-.5],[2,24,-.5],[2,18,-.5],[-14,20,-.5],tu);
  const ko=K.LOOK.kontur(B,0,B.p.length,.8),S=netz(X,{g:K.mesh(B,X.mat).geometry,kg:ko?ko.geometry:null,km:ko?ko.material:null},K.q>0);
  // Laterne: Messing, leuchtendes Glas und ein flackernder Schein, haengt neben der Hand des Haendlers
  const L=K.mkB(),go=C('#c8902c');kast(L,-1.6,1.6,0,.6,-1.6,1.6,go);kast(L,-1.3,1.3,.6,3.8,-1.3,1.3,C('#fff0a0'));saeule(L,0,0,3.8,5.4,1.8,.4,4,go);kast(L,-.2,.2,5.4,8,-.2,.2,go);
  const lg=new K.T.Group(),la=new K.T.Mesh(K.mesh(L,X.lm).geometry,X.lm),gl=new K.T.Mesh(X.gg,X.gm);gl.renderOrder=5;gl.position.y=2.2;lg.add(la);lg.add(gl);
  // Umhang fuer den Knochenritter (Rueckseite = lokal -x), mit Kapuzenrand und Saum in Gold
  const U=K.mkB(),um=C('#6a2a8a'),go2=C('#d8a030');tuch(U,[-5,44,-8],[-5,44,8],[-9,3,13],[-9,3,-13],um);tuch(U,[-5,44,-8.5],[-5,49,0],[-5,44,8.5],[-5,44,8.5],K.mul(um,.8));kast(U,-9.7,-8.3,2.5,4.5,-13,13,go2);
  const ug=new K.T.Group();ug.add(netz(X,{g:K.mesh(U,X.mat).geometry,kg:null},false));
  S.visible=lg.visible=ug.visible=false;X.g.add(S);X.g.add(lg);X.g.add(ug);return{g:S,lg,gl,ug}}
 function haendler(X){const h=typeof HAENDLER!=='undefined'&&HAENDLER.da?HAENDLER.da():null;if(!h){if(X.st)X.st.g.visible=X.st.lg.visible=X.st.ug.visible=false;return}if(!X.st)X.st=stand(X);
  const S=X.st,YS=K3D.YS,M=K3D.M,dx=M.w/2-h.x,dy=M.h/2-h.y,l=Math.hypot(dx,dy)||1,sx=h.x-dx/l*18,sy=h.y-dy/l*14;
  // Stand hinter dem Haendler (von der Mitte aus gesehen), Ware zur Mitte
  S.g.visible=S.lg.visible=true;S.g.position.set(sx,K3D.hAt(sx,sy),sy*YS);S.g.rotation.y=Math.atan2(dx,dy*YS);
  // die Figur selbst (Gast: Knochenritter mit o -1 und maxhp 1)
  const a=(Wv.al||[]).find(q=>q.hd||q.kind==='knight'&&q.o===-1&&q.maxhp===1),fx=a?a.x:h.x,fy=a?a.y:h.y,f=a&&a.f?a.f:h.f||1;
  S.ug.visible=!!a;if(a){S.ug.position.set(fx,K3D.hAt(fx,fy),fy*YS);S.ug.rotation.y=f>0?0:Math.PI;S.ug.rotation.z=Math.sin(tick*.06)*.03}
  const lx=fx+f*5;S.lg.position.set(lx,K3D.hAt(fx,fy)+19+Math.sin(tick*.07)*.8,fy*YS+12*f);S.lg.scale.setScalar(1.4);S.lg.rotation.z=Math.sin(tick*.05)*.12;   // Laterne seitlich in der Hand, nicht vor dem Bauch
  const k=1+.12*Math.sin(tick*.21)+.05*Math.sin(tick*.53);S.gl.scale.set(k,k,k)}
 // ---------------------------------------------------------- NETZE UND LEBEN
 let alt=null;   // Formen des letzten Aufbaus: Geometrien freigeben, auch wenn gerade kein Bau sie zeigt
 function frei(X){if(!X)return;for(const F of X.F.values())for(const G of[F.b,F.h])if(G){G.g.dispose();if(G.kg)G.kg.dispose()}X.F.clear()}
 function netze(Kx,V,r){frei(alt);alt=null;if(!(K3D.M&&(K3D.M.bauplatz&&K3D.M.bauplatz.length||K3D.M.haendler))&&!(typeof Wv!=='undefined'&&Wv.srv))return;K=Kx;const T=K.T,X=r.bau={g:new T.Group(),F:new Map(),inst:new Map(),r:[],st:null};r.g.add(X.g);
  X.mat=K.LOOK.stoff({satt:1.25});X.rg=ringNetz(X);X.rm=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9});
  X.lm=new T.MeshBasicMaterial({vertexColors:true});X.gm=new T.MeshBasicMaterial({color:new T.Color('#ffb040'),transparent:true,opacity:.45,depthWrite:false,blending:T.AdditiveBlending});
  {const B=K.mkB();saeule(B,0,0,-4,4,4,4,8,[1,1,1]);saeule(B,0,0,4,7,4,0,8,[1,1,1]);saeule(B,0,0,-7,-4,0,4,8,[1,1,1]);X.gg=K.mesh(B,X.gm).geometry}
  r.mats.push(X.mat,X.rm,X.lm,X.gm);alt=X}
 function lebe(r,V){const X=r.bau;if(!X||!an())return;K=r.bau.K||K;const L=V.bau||[],da=new Set();
  for(const b of L){if(!BAU3D_OK(b))continue;let o=X.inst.get(b.id);const k=b.ty+b.lv+(typeof BVAR!=='undefined'?BVAR.v('b4'):'a')+b.o;if(o&&o.key!==k){weg(X,o);o=null}if(!o){o=neu(X,b);X.inst.set(b.id,o)}da.add(b.id);stelle(o,b)}
  for(const[id,o]of X.inst)if(!da.has(id)){weg(X,o);X.inst.delete(id)}
  ringe(X,V);haendler(X)}
 const BAU3D_OK=b=>b&&BAUER[b.ty]&&b.x===b.x&&b.y===b.y;
 {const n0=KBILD.netze,l0=KBILD.lebe;KBILD.netze=function(Kx,V,g){const r=n0(Kx,V,g);try{netze(Kx,V,r);if(r.bau)r.bau.K=Kx}catch(e){console.error('BAU3D netze',e)}return r};
  KBILD.lebe=function(r,V,me){l0(r,V,me);try{lebe(r,V)}catch(e){console.error('BAU3D lebe',e)}}}
 // Fuer Tests: Dreiecke je Form (Koerper + Kopf), ohne Kontur
 function dreiecke(Kx){K=Kx;const out={};for(const v of['a','b'])for(const ty of['arrow','mortar','spawn'])for(let lv=1;lv<=3;lv++){const f=BAUER[ty](v,lv,C('#4a8ad8'));out[ty+lv+v]=Math.round((f.B.p.length+(f.H?f.H.p.length:0))/9)}return out}
 return{netze,lebe,form,dreiecke,GR}})();
