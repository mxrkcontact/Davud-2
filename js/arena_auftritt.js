// Fallen Thrones - 3 gegen 3: Auftritt am Anfang. Beide Teams stehen kurz nebeneinander: Held, Name, Pokalstufe
// Laeuft genau im Vorspann (Wv.phase 'intro', 130 Bilder), verlaengert ihn also nicht. Nur Bild, nie Spielregel
// =====================================================================================
// Pokale kennt nur das eigene Geraet: jeder Gast schickt seine Stufe an den Host ({t:'pst'}), der gibt alle im Schnappschuss weiter (ps). Wv.ps = [Stufe je Platz]
// ---------------------------------------------------------- AUFTRITTSPOSEN (191)
// Jeder der 12 Helden kommt im Vorspann mit einer eigenen Bewegung und haelt dann seine Pose: in den Karten gross als 3D-Figur, dazu auf dem Platz.
// Die Pose baut auf der eigenen Grundhaltung des Helden auf (BEW[ci]('steh')) und ersetzt nur Koerperteile. Fehlt eine neue Figur, bleibt alles beim Alten.
const POSE191=(()=>{
 const da=()=>typeof H3N!=='undefined'&&!!H3N&&typeof H3D!=='undefined',TAU=Math.PI*2,kl=(v,a,b)=>v<a?a:v>b?b:v,HALT=104,ENDE=126;
 // Zeit seit dem Auftritt dieses Platzes; die sechs kommen kurz nacheinander
 const zeit=(V,p)=>V.pt-8-(+String(p.slot).replace(/\D/g,'')||0)%6*3;
 // ci: (t, Grundhaltung, Werkzeug, Zustand) -> Pose. q(teile) = Grundhaltung mit ersetzten Teilen, sp = Ablauf ueber Schluesselposen
 const AUF={
  // Morvak: hebt das Schwert senkrecht zum Gruss vor das Gesicht, dann zeigt die Spitze auf den Gegner
  0:(t,I,{q,sp,auf,ab,weich})=>{const a=q({H:[0,.4,0],y:[0,0,0],c:[0,-.1,0],n:[0,.1,0],R:[9.4,5,1.4],W:[.04,1,0],E:[0,0,1],A:[-1,0,4.6,0],B:[1,0,-4.6,0]}),b=q({H:[3.4,-2,0],y:[-.6,.1,0],c:[-.4,.08,0],n:[.7,-.06,0],R:[11.6,7.4,8],W:[.98,.12,-.1],E:[0,-1,0],L:[4,-3,-11],A:[8.4,0,5,0],B:[-6.4,0,-5,.3]});return sp([[0,q({H:[-2,-3,0],c:[0,.4,0],n:[0,.4,0]})],[12,a,auf],[34,a],[42,b,ab],[46,b]],t)},
  // Brakk: wuchtet den Hammer ueber den Kopf, laesst ihn fallen und stuetzt sich darauf
  1:(t,I,{q,sp,auf,ab,S})=>{S.frei=t>44?1:0;const a=q({H:[-1,1,0],y:[0,-.2,0],c:[0,-.3,0],n:[0,-.1,0],R:[0,13.6,4],W:[-.6,.8,0],E:[-.8,-.6,0],A:[-2,0,7.4,0],B:[2,0,-7.4,0],s:[1.08,0,0]}),b=q({H:[2,-4.6,0],y:[0,.4,0],c:[0,.3,0],n:[0,-.4,0],R:[11.4,-1,2.4],W:[.8,-.3,0],E:[-.3,-.8,0],A:[-3,0,8,0],B:[4,0,-8,0],s:[.84,0,0]}),c=q({H:[0,-.6,0],y:[-.2,.02,0],c:[-.1,.04,0],n:[.2,-.12,0],R:[9.4,6.4,6],W:[.16,-1,.1],E:[0,0,1],L:[-3,-7.4,-12],A:[-2,0,8,0],B:[3,0,-8,0]});return sp([[0,I],[16,a,auf],[26,a],[31,b,ab],[40,b],[54,c,auf]],t)},
  // Vorgath: biegt sich zurueck und bruellt mit offenen Armen, dann liegt die Axt auf der Schulter
  2:(t,I,{q,sp,auf,ab,O,S})=>{S.frei=1;const a=q({H:[2,-5,0],y:[0,.6,0],c:[0,.5,0],n:[0,-.1,0],R:[3,-6,10],L:[3,-6,-10],W:[-.4,.3,.9],A:[-4,0,6,0],B:[5,0,-6,0],s:[.88,0,0]}),b=q({H:[-1,.6,0],y:[0,-.3,0],c:[0,-.34,0],n:[0,-.44,0],R:[-1,7,14],L:[-1,6,-14],W:[.1,.7,.8],E:[1,0,0],A:[-2,0,7.4,0],B:[3,0,-7.4,0],s:[1.08,0,0]}),c=q({H:[0,-.4,0],y:[.4,0,.04],c:[.2,.02,.04],n:[-.5,-.1,.08],R:[3.4,4.4,9],L:[2,-8.4,-10.4],W:[-.74,.66,.1],E:[-.66,-.74,0],A:[4.4,0,6.4,0],B:[-3.4,0,-5.6,0]}),Z=sp([[0,I],[12,a,auf],[18,b,ab],[46,b],[58,c,auf]],t).slice();if(t>18&&t<48){Z[O.n]+=.07*Math.sin(t*1.7);Z[O.s]+=.016*Math.sin(t*1.1)}return Z},
  // Kael: wirbelt tief herein, eine Hand am Boden, dann gekreuzte Dolche vor der Brust
  3:(t,I,{q,sp,auf,ab,weich,O})=>{const a=q({H:[0,-9,0],y:[.3,.8,0],c:[.2,.4,0],n:[-.4,-.8,0],R:[-6,8,11],L:[10,-8,-3],W:[-.6,.7,.3],A:[-11,0,5,.5],B:[6.4,0,-4.4,0],s:[.92,0,0]}),b=q({H:[-1,.2,0],y:[-.36,-.06,0],c:[-.2,-.04,0],n:[.5,.12,0],R:[8.4,3,-3],L:[9,1.6,3.4],W:[.1,.86,-.6],E:[1,0,0],N:[.1,.86,.6],A:[4.6,0,3.4,0],B:[-4,0,-4,.2]}),Z=sp([[0,q({H:[0,4,0],s:[1,0,16]})],[9,a,ab],[34,a],[44,b,auf]],t).slice();if(t<12)Z[O.y]-=TAU*1.5*(1-weich(kl(t/12,0,1)));return Z},
  // Ulric: stoesst den Speer dreimal auf den Boden, dann Schild vor und Speer zum Wurf
  4:(t,I,{q,sp,auf,ab,O})=>{const a=q({H:[0,0,0],y:[0,-.02,0],c:[0,-.06,0],n:[0,-.06,0],R:[4.6,0,11.6],W:[0,1,.02],A:[0,0,5.6,0],B:[0,0,-5.6,0]}),b=q({H:[2,-3.4,0],y:[-.7,.14,0],c:[-.36,.1,0],n:[.8,-.04,0],R:[-3,8.4,10.4],W:[.92,.34,-.1],E:[0,1,0],L:[8,-3,-9],N:[.8,.06,-.6],A:[-7,0,5.4,.2],B:[7.4,0,-5,0]}),Z=sp([[0,I],[6,a,auf],[42,a],[52,b,ab]],t).slice();if(t>6&&t<42){const i=(t-6)%12,h=i<8?Math.sin(i/8*Math.PI)*4.4:0;Z[O.R+1]+=h;Z[O.s]-=i>7&&i<10?.04:0;Z[O.n+1]-=h*.02}return Z},
  // Malachar: steigt mit ausgebreiteten Armen auf, dann winkt die Knochenhand den Gegner heran
  5:(t,I,{q,sp,auf,weich,O,S})=>{S.frei=1;const a=q({y:[0,-.2,0],c:[0,-.24,0],n:[0,-.3,0],R:[0,9.4,13],L:[0,9,-13],W:[.1,.9,.4],s:[1.05,0,6]}),b=q({H:[1,0,0],y:[-.4,.12,0],c:[-.2,.16,0],n:[.5,-.06,.1],R:[0,1.4,12],L:[12.6,3,-3],W:[-.1,1,.2],N:[1,.2,0],s:[1,0,-1]}),Z=sp([[0,q({H:[0,-7,0],c:[0,.5,0],n:[0,.6,0],s:[.85,0,0]})],[22,a,weich],[40,a],[56,b,weich]],t).slice();Z[O.s+2]+=1.2*Math.sin(t*.09);if(t>56){const h=Math.max(0,Math.sin((t-56)*.22));Z[O.L]-=3*h;Z[O.L+1]+=3*h}return Z},
  // Lyra: Verbeugung mit weiten Klingen, dann eine Klinge vor der Brust, Huefte heraus
  6:(t,I,{q,sp,auf,weich})=>{const a=q({H:[-2,-4,0],y:[0,.66,0],c:[0,.4,0],n:[0,-.1,0],R:[-2,3,12.4],L:[4,-3,-11.4],W:[-.5,.1,.9],E:[0,1,0],N:[-.3,.2,-1],A:[-9,0,-1,.7],B:[5,0,-2,0]}),b=q({H:[0,.2,-2],y:[.34,-.04,-.14],c:[.2,-.08,.16],n:[-.5,-.08,-.12],R:[9,4.6,3.4],L:[-1,-6,-9.4],W:[-.2,.75,-.62],E:[1,.2,0],N:[-.5,-.5,-.7],A:[5,0,1.4,0],B:[-3.4,0,-3.6,0]});return sp([[0,q({s:[1.06,0,10],R:[1,12,8],L:[1,12,-8]})],[14,a,weich],[34,a],[48,b,weich]],t)},
  // Seraphine: schwebt mit weiten Schwingen herab und senkt den Speer
  7:(t,I,{q,sp,auf,weich,S,O})=>{const u=kl(t/44,0,1);S.fz=t<46?[1.1,.9-u*.5,-.1,.34*(1-u*.6),.3]:[1.05,.55,-.1,.05,.05];const a=q({H:[0,0,0],y:[0,-.04,0],c:[0,-.1,0],n:[0,.3,0],R:[1,4,12],L:[1,4,-12],W:[.1,1,.1],E:[1,0,0],N:[0,0,.05],A:[-1,0,1.8,1.2],B:[-3,2.4,-1.6,1.3],s:[1.02,0,13]}),b=q({H:[1,-1,0],y:[-.4,.04,0],c:[-.2,.04,0],n:[.5,-.02,0],R:[8.4,3.4,8.4],L:[-3,4,-11.4],W:[.94,.2,.1],E:[0,1,0],N:[0,0,.05],A:[7,0,3.6,0],B:[-5,0,-3.6,.5]}),c=a.slice();c[O.s+2]=3;return sp([[0,a],[42,c,weich],[54,b,auf]],t)},
  // Voltar: haut die Faeuste zusammen, dass es blitzt, dann spannt er beide Arme an
  8:(t,I,{q,sp,auf,ab,O})=>{const w=q({H:[0,-1.6,0],y:[0,.06,0],c:[0,.08,0],n:[0,-.02,0],R:[8,2,13],L:[8,2,-13],A:[0,0,6.8,0],B:[0,0,-6.8,0]}),z=q({H:[0,-1.2,0],y:[0,.06,0],c:[0,.08,0],n:[0,.16,0],R:[10.4,1.6,5.2],L:[10.4,1.6,-5.2],A:[0,0,6.8,0],B:[0,0,-6.8,0],s:[.95,0,0]}),b=q({H:[0,-.4,0],y:[-.2,-.1,0],c:[0,-.14,0],n:[.3,-.12,0],R:[1.6,10.4,14],L:[4,-4.4,-12],A:[-2,0,7.2,0],B:[2,0,-7.2,0],s:[1.04,0,0]}),Z=sp([[0,I],[9,w,auf],[13,z,ab],[19,w,auf],[23,z,ab],[29,w,auf],[33,z,ab],[40,z],[52,b,auf]],t).slice();if(t>52){const h=Math.sin(t*.24);Z[O.R+1]+=.6*h;Z[O.R+2]-=.7*h}return Z},
  // Sylva: waechst als Keim aus dem Boden, streckt sich wie ein Baum und oeffnet die Hand
  9:(t,I,{q,sp,auf,weich,O})=>{const a=q({H:[0,-13,0],y:[0,.5,0],c:[0,.6,0],n:[0,.6,0],R:[7,-5,5],L:[7,-6,-5],W:[.1,1,.1],N:[0,0,.05],A:[-1,0,2.4,0],B:[1,0,-2.4,0],s:[.62,0,0]}),b=q({H:[0,1,0],y:[0,-.1,0],c:[0,-.16,0],n:[0,-.2,0],R:[1,11.4,9.6],L:[1,12,-9.6],W:[0,1,.24],N:[0,0,.05],A:[0,0,2.2,0],B:[0,0,-2.2,0],s:[1.14,0,0]}),c=q({H:[0,-.4,1],y:[-.3,.06,.08],c:[-.14,.06,-.1],n:[.4,0,.14],R:[3,1,11],L:[11.4,2.4,-5],W:[0,1,.2],N:[0,0,.05]}),Z=sp([[0,a],[8,a],[34,b,weich],[46,b],[58,c,weich]],t).slice();if(t>20){Z[O.y+2]+=.05*Math.sin(t*.1);Z[O.c+2]-=.04*Math.sin(t*.1)}return Z},
  // Zephira: kommt als Wirbel aus der Luft, landet auf einer Zehe und verneigt sich
  10:(t,I,{q,sp,auf,weich,O})=>{const a=q({H:[0,1,0],y:[0,-.04,0],c:[0,-.06,0],n:[0,-.1,0],R:[1,12.4,4],L:[1,12.4,-4],W:[0,1,.3],N:[0,1,-.3],A:[0,1.6,.6,1.1],B:[1.6,7,-.8,1.2],s:[1.08,0,12]}),l=a.slice(),b=q({H:[-2,-3.4,0],y:[-.3,.4,0],c:[-.1,.16,.1],n:[.4,-.36,.1],R:[8,4,9.4],L:[-5,6,-11],W:[.7,.6,.4],E:[.6,-.7,0],N:[-.6,.7,-.4],A:[-9,1.4,2,1.1],B:[3.6,1.4,-1.4,.9]});l[O.s+2]=0;const Z=sp([[0,a],[36,l,weich],[52,b,auf]],t).slice();if(t<40)Z[O.y]-=TAU*3*(1-auf(kl(t/40,0,1)));return Z},
  // Ogruk: stampft zweimal, dass der Boden bebt, dann Axt auf die Schulter und Faust in die Huefte
  11:(t,I,{q,sp,auf,ab,O})=>{const r=q({H:[0,.4,-2.6],y:[0,0,-.24],c:[0,.04,.14],n:[0,-.1,.06],R:[2,5,13],L:[6,0,-13],W:[.1,.8,.6],A:[3,10,7,-.3],B:[0,0,-6.4,0]}),l=q({H:[0,.4,2.6],y:[0,0,.24],c:[0,.04,-.14],n:[0,-.1,-.06],R:[6,1,13],L:[2,5,-13],W:[.1,.8,.6],A:[0,0,6.4,0],B:[3,10,-7,-.3]}),u=q({H:[0,-3.4,0],y:[0,.14,0],c:[0,.12,0],n:[0,-.2,0],R:[5,0,13],L:[5,0,-13],W:[.1,.8,.6],A:[1,0,8,0],B:[1,0,-8,0],s:[.88,0,0]}),b=q({H:[0,-.4,0],y:[-.3,-.08,.03],c:[-.1,0,0],n:[.4,-.14,.06],R:[3.4,5,9.6],L:[3,-8,-12.4],W:[-.6,.84,.16],A:[-2,0,7.4,0],B:[4.4,0,-7,0]});return sp([[0,I],[9,r,auf],[14,u,ab],[18,u],[27,l,auf],[32,u,ab],[38,u],[52,b,auf]],t)}};
 // Staub, Funken und Zauber zum Auftritt, nur in den Karten. o = {x,y,z,a}, jeder Schritt genau einmal
 const FXA={
  0:(t,o,W,B)=>{if(t>12&&t<36&&t%3===0)W.spane(o.x+8*o.c,o.y+W.rn(34,58),o.z+8*o.s,1,['#fff6d0','#ffd060'],.5,{h:1.6});if(t===42)W.stern(o.x+44*o.c,o.y+38,o.z+44*o.s,13,'#ffd060',10)},
  1:(t,o,W)=>{if(t===31){W.staub(o.x+20*o.c,o.y,o.z+20*o.s,14,'#e8c8a4',1.8);W.brocken(o.x+20*o.c,o.y+3,o.z+20*o.s,9,'#8a7a68',2.2);W.stern(o.x+22*o.c,o.y+5,o.z+22*o.s,26,'#ffb040',10);ring(W,o,52,'#ffb040')}},
  2:(t,o,W)=>{if(t>=18&&t<46&&t%6===0)W.bogen(1,o.x,o.y+1.6,o.z,{w:3.1416,r0:8,r1:44,l:16,c:'#ff5020',c2:'#ffb040'});if(t>=18&&t<46)W.spane(o.x+W.rn(-16,16),o.y+W.rn(4,30),o.z+W.rn(-16,16),1,['#ffb040','#ff5020'],.5,{h:2.4})},
  3:(t,o,W)=>{if(t===9){W.staub(o.x,o.y,o.z,14,'#4a3a6a',1.8);ring(W,o,44,'#a070ff')}if(t===44){W.stern(o.x+10*o.c,o.y+30,o.z+10*o.s,15,'#b890ff',8);W.spane(o.x+10*o.c,o.y+30,o.z+10*o.s,8,['#ffffff','#c8a0ff'],2.4)}},
  4:(t,o,W)=>{if(t>6&&t<43&&(t-6)%12===8){W.bogen(1,o.x+6*o.c-13*o.s,o.y+1.4,o.z+6*o.s+13*o.c,{w:3.1416,r0:2,r1:24,l:12,c:'#9fe0ff',c2:'#ffffff'});W.brocken(o.x+6*o.c-13*o.s,o.y+2,o.z+6*o.s+13*o.c,3,'#d8f2ff',1.2)}},
  5:(t,o,W,B)=>{if(B&&t<104)B.mal(0,o.x,o.y+1.2,o.z,30,kl(t/20,0,1),kl((104-t)/20,0,1),'#58e070','#d8ffd8',t*.02);if(t%3===0&&B)B.flocke('kugel',o.x+W.rn(-24,24),o.y+2,o.z+W.rn(-24,24),{vy:W.rn(.5,1.1),g:0,d:1,l:34,s:W.rn(1,2),c:'#8affa0'})},
  6:(t,o,W,B)=>{if(B&&t<50&&t%2===0)B.flocke('blatt',o.x+W.rn(-22,22),o.y+W.rn(40,64),o.z+W.rn(-16,16),{vy:-.3,g:.012,leicht:1,l:80,s:W.rn(2.6,4.2),c:t%4?'#e01838':'#8a0a24'});if(t===48)W.stern(o.x+12*o.c,o.y+42,o.z+12*o.s,10,'#ff5070',8)},
  7:(t,o,W,B)=>{if(t===2)W.bogen(2,o.x,o.y,o.z,{l:56,w:3.1416,r0:11,r1:14,h:0,ki:0,st:92,c:'#ffe9a0',c2:'#ffffff'});if(B&&t<60&&t%4===0)B.flocke('feder',o.x+W.rn(-26,26),o.y+W.rn(44,70),o.z+W.rn(-16,16),{vy:-.2,g:.01,leicht:1,l:90,s:W.rn(4,6),c:'#ffffff'});if(t===54)W.stern(o.x+34*o.c,o.y+34,o.z+34*o.s,15,'#ffe070',9)},
  8:(t,o,W,B)=>{const x=o.x+14*o.c,z=o.z+14*o.s;if(t===13||t===23||t===33){W.stern(x,o.y+30,z,t===33?28:17,'#6fd4ff',9);W.spane(x,o.y+30,z,10,['#ffffff','#6fd4ff'],3)}if(B&&t>33&&t<60)for(const q of[-1,1])B.blitz([o.x-6*o.c,o.y+44,o.z-6*o.s],[o.x+q*26,o.y+W.rn(4,60),o.z+W.rn(-10,10)],.9,6,'#9fe4ff',5,q+2)},
  9:(t,o,W,B)=>{if(!B)return;const u=kl((t-4)/26,0,1)*kl((112-t)/14,0,1);B.mal(1,o.x,o.y+1.2,o.z,32,u,u,'#7a4e2c','#2a5a1a',.3);if(t>8&&t<112)for(let i=0;i<7;i++){const w=i*.9+.4,h=kl((t-8-i*2)/14,0,1)*u;if(h>0)B.zeig('dorn',o.x+Math.cos(w)*21,o.y,o.z+Math.sin(w)*21,[0,1,0],[-Math.cos(w),0,-Math.sin(w)],11*h,(14+i%3*5)*h,11*h,'#7a4e2c')}if(t===34)B.streu('blatt',o.x,o.y+46,o.z,16,2.2,{c:['#62c23c','#c4f25a'],s:4,g:.03,vy:1.2,l:80,leicht:1})},
  10:(t,o,W,B)=>{if(B&&t<42)B.hose(o.x,o.y,o.z,24,17*kl(t/6,.3,1)*kl((44-t)/10,.2,1),t*.13,.6*kl((42-t)/8,0,1),'#43d2ea','#ffffff');   // nur um die Fuesse, sonst verdeckt der Sturm sie ganz
   if(t===37){ring(W,o,46,'#43d2ea');if(B)for(let i=0;i<9;i++){const w=i*.7;B.flocke('kugel',o.x,o.y+3,o.z,{vx:Math.cos(w)*2,vz:Math.sin(w)*2,vy:.3,g:0,d:.92,l:26,s:W.rn(3,5),c:i%2?'#ffffff':'#c9eef8'})}}},
  11:(t,o,W)=>{if(t===14||t===32){const q=t===14?9:-9,x=o.x-o.s*q,z=o.z+o.c*q;W.staub(x,o.y,z,14,'#e8c8a4',1.8);W.brocken(x,o.y+3,z,8,'#8a6a48',2);W.bogen(1,x,o.y+1.4,z,{w:3.1416,r0:4,r1:46,l:16,c:'#e0a860',c2:'#ffb040'})}}};
 const ring=(W,o,r,c)=>W.bogen(1,o.x,o.y+1.4,o.z,{w:3.1416,r0:5,r1:r,l:16,c,c2:'#ffffff'});
 // Haengt sich einmal vor die Grundhaltung jedes Helden. Ausserhalb des Vorspanns laeuft alles unveraendert durch
 function haken(){if(!da())return;const{BEW,W,D}=H3N,O=W.OFS;for(const ci in BEW){const b0=BEW[ci];if(!b0||b0.p191||ci==='ek')continue;
   const f=function(art,p,S,w){const V=typeof Wv!=='undefined'&&Wv;if(art!=='steh'||!V||!V.arena||V.phase!=='intro')return b0(art,p,S,w);
    const eig=typeof BWL!=='undefined'&&BWL&&BWL.vorne(p);if(!eig&&!AUF[ci])return b0(art,p,S,w);   // Skins mit eigenem Auftritt: bewegung3d_lobby.js
    S.idle=0;const I=b0(art,p,S,w),t=zeit(V,p);if(V.pt>=ENDE)return I;
    const q=o=>{const Z=I.slice();for(const k in o)for(let i=0;i<o[k].length;i++)Z[O[k]+i]=o[k][i];return Z},sp=(L,k)=>W.spur(L,k);
    let Z=eig?BWL.vorspann(p,Math.max(0,t),I,S,w):AUF[ci](Math.max(0,t),I,{q,sp,auf:W.auf,ab:W.ab,weich:W.weich,O,S});if(eig){S.bwA=1;if(S.bwX)S.dx=S.bwX}if(V.pt>HALT)Z=W.mi(Z,I,W.weich(kl((V.pt-HALT)/(ENDE-HALT),0,1)));
    return D[ci].griff&&typeof H3B!=='undefined'&&H3B?H3B.griff(Z,D[ci].griff):Z};f.p191=1;BEW[ci]=f}}
 // ---------------------------------------------------------- 3D IN DEN KARTEN
 // Die Figuren stehen weit ausserhalb der Karte. Nach dem Spielbild zeichnet dieselbe Grafikkarte jede in ihr Fenster, die Spielflaeche darueber bekommt dort ein Loch
 const HG=new Map();let cam=null,camT=null,aus=false;
 const grund=(T,c)=>{let t=HG.get(c);if(t&&t.T===T)return t;const b=document.createElement('canvas');b.width=128;b.height=160;const g=b.getContext('2d'),v=g.createLinearGradient(0,0,0,160);v.addColorStop(0,shade(c,-.78));v.addColorStop(.62,shade(c,-.42));v.addColorStop(1,shade(c,-.7));g.fillStyle=v;g.fillRect(0,0,128,160);g.translate(64,88);g.fillStyle=c;for(let i=0;i<14;i++){g.globalAlpha=i%2?.1:.2;g.beginPath();g.moveTo(0,0);g.arc(0,0,130,i*TAU/14,(i+.5)*TAU/14);g.fill()}g.globalAlpha=.5;g.beginPath();g.ellipse(0,50,58,13,0,0,TAU);g.fill();t=new T.CanvasTexture(b);t.colorSpace=T.SRGBColorSpace;t.T=T;HG.set(c,t);return t};
 // Ausschnitt je Held, abgestimmt auf seine Pose am Ende: [Hoehe, die ins Fenster passt, Mitte nach rechts]. Geweih, Fluegel und Gesicht bleiben drin, nur lange Waffen duerfen hinausragen.
 // Am Anfang ist der Blick weiter, damit auch Sprung und Landung zu sehen sind, dann faehrt er heran
 const SI=[[74,-5],[80,-5],[88,-6],[72,-4],[70,-4],[88,-5],[70,1],[82,3],[72,-1],[78,-3],[74,5],[76,1],[84,0],[96,0],[102,0],[98,0]];
 function sicht(c,X,p,asp,t=99){const eig=typeof BWL!=='undefined'&&BWL&&BWL.von(p),[hs,dx]=SI[p.ci]||[72,0],h0=hs+(eig?6+1.5*((eig.st.s||[])[2]||0):0),u=kl(eig?(t-78)/26:t/46,0,1),vh=h0*(1+.24*(1-u*u*(3-2*u))),d=vh/2/Math.tan(12*Math.PI/180),hh=vh*.5-vh*.085,n=.12;c.aspect=asp;c.position.set(X+dx,hh+d*Math.sin(n),d*Math.cos(n));c.lookAt(X+dx,hh,0);c.updateProjectionMatrix()}
 // Zeichnet alle Karten dieses Bildes: L = [{p, c, f, x, y, w, h}] in Spielkoordinaten (schon umgerechnet). Liefert die Plaetze, die geklappt haben
 function karten(L){const ok=new Set();if(aus||!da()||!A3D.on||typeof FX3B==='undefined'||!FX3B||!H3D.on)return ok;const B=FX3B.buehne();if(!B||!L.length)return ok;const{T,sc,R}=B,W=FX3.W,V=Wv;
  if(!cam||camT!==T){cam=new T.PerspectiveCamera(24,1,20,900);camT=T;HG.clear()}
  const netz=()=>sc.children.filter(o=>o.visible&&!o.isLight&&(o.isSkinnedMesh||o.frustumCulled)),zu=netz().concat(R.shadowMap.enabled?[]:sc.children.filter(o=>o.visible&&o.isMesh&&!o.isSkinnedMesh&&!o.frustumCulled)),bg=sc.background,sa=R.shadowMap.autoUpdate,gr=R.getSize(new T.Vector2()),sonne=sc.children.find(o=>o.isDirectionalLight),sp=sonne&&sonne.position.clone(),sz=sonne&&sonne.target.position.clone();
  for(const o of zu)o.visible=false;
  try{R.shadowMap.autoUpdate=false;R.setScissorTest(true);
   for(const k of L){if(!H3D.NEU||!H3D.NEU[k.p.ci])continue;const p=k.p,i=p.slot,X=-9000-i*900,t=zeit(V,p),a=Math.PI/2-k.f*.42,q=Object.assign({},p,{slot:'k'+i,act:'idle',at:0,mv:null,down:false,gone:false,inv:0,flash:0,stun:0,shield:0,x:X,y:0});
    const h=H3D.hero(q,X,0,0,a,1,k.c);if(!h){for(const o of netz())o.visible=false;continue}
    const S=H3D.zustand('k'+i);const eig=typeof BWL!=='undefined'&&BWL&&BWL.vorne(p);if(S&&(eig||FXA[p.ci])&&S.fx191!==t){const t0=S.fx191??-1;S.fx191=t;const o={x:X,y:0,z:0,a,c:Math.cos(a),s:Math.sin(a)},w=Object.assign({},W,{staub:FX3.staub});for(let j=Math.max(t0+1,t-3);j<=t;j++)if(j>=0)try{if(eig){o.h=(p.top||50)/50;BWL.vorspannFx(p,j,o,w,FX3B)}else FXA[p.ci](j,o,w,FX3B)}catch(e){}}
    sicht(cam,X,p,k.w*gr.x/(k.h*gr.y),t);
    if(sonne){sonne.target.position.set(X,0,0);sonne.target.updateMatrixWorld();sonne.position.set(X-190*k.f,330,330);sonne.updateMatrixWorld()}
    const x=k.x*gr.x,y=(1-k.y-k.h)*gr.y,w=k.w*gr.x,H=k.h*gr.y;R.setViewport(x,y,w,H);R.setScissor(x,y,w,H);sc.background=grund(T,k.c);R.render(sc,cam);ok.add(i);for(const o of netz())o.visible=false}
  }catch(e){aus=true;console.error('Auftritt in 3D abgeschaltet',e)}
  finally{R.setScissorTest(false);R.setViewport(0,0,gr.x,gr.y);R.setScissor(0,0,gr.x,gr.y);R.shadowMap.autoUpdate=sa;sc.background=bg;for(const o of zu)o.visible=true;if(sonne){sonne.position.copy(sp);sonne.target.position.copy(sz);sonne.target.updateMatrixWorld();sonne.updateMatrixWorld()}}
  return ok}
 return{haken,karten,AUF,sicht}})();
const ANFANG=(()=>{
 const LANG=130,AUS=104,ganz=v=>Number.isInteger(v)&&v>=0&&v<POKALE.ST.length?v:0;let V0=null;
 const s0=stepArena;stepArena=function(){const V=Wv;if(V&&V.phase==='intro'){if(V!==V0){V0=V;V.ps=V.ps||[]}const i=mySlot(),me=V.P[i];if(me){V.ps[i]=POKALE.stufe(me.ci);if(NET.role==='guest'&&tick%30===0)sendHost({t:'pst',s:V.ps[i]})}}s0()};
 const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='pst'){if(Wv&&Wv.arena)(Wv.ps=Wv.ps||[])[slot]=ganz(d.s);return}h0(slot,d)};
 const a0=sendAll;sendAll=function(o){if(o&&o.t==='as'&&o.ph==='intro'&&Wv&&Wv.ps)o.ps=Wv.P.map((p,i)=>ganz(Wv.ps[i]));return a0(o)};
 const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(Wv&&Array.isArray(d.ps)){const i=mySlot(),e=Wv.ps&&Wv.ps[i];Wv.ps=d.ps.map(ganz);if(e!=null)Wv.ps[i]=e}};
 POSE191.haken();let da3=new Set();
 // Ort einer Karte auf dem Bild, in Anteilen der Spielflaeche: daraus macht POSE191 das 3D-Fenster
 const fenster=(p,x,y,w,h,f)=>{const m=ctx.getTransform(),b=ctx.canvas;return{p,c:arCol(p),f,x:((x+1)*m.a+m.e)/b.width,y:((y+1)*m.d+m.f)/b.height,w:(w-2)*m.a/b.width,h:(h-37)*m.d/b.height}};
 // Eine Karte: Held gross, darunter Name und Stufe
 function karte(V,p,x,y,w,h,f){const c=arCol(p),d3=da3.has(p.slot),me=p.slot===mySlot(),s=ganz(V.ps&&V.ps[p.slot]),S=POKALE.ST[s];tafel(x,y,w,h,{c:me?'#ffffff':c,ecke:c,bg:'rgba(6,18,30,.92)'});
  if(d3)ctx.clearRect(x+1,y+1,w-2,h-37);   // Loch: darunter liegt die 3D-Figur
  else{const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.save();ctx.globalAlpha=.42;ctx.fillStyle=g;ctx.fillRect(x+1,y+1,w-2,h-2);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,w-2,h-37);ctx.clip();figur(p.ci,x+w/2-3*f,y+h-40,f,66,{C:lookC(p.ci,p.evo),v:p.slot*23});ctx.restore()}ctx.fillStyle='rgba(2,8,16,.82)';ctx.fillRect(x+1,y+h-36,w-2,35);
  ANZ.zeile(CHARS[p.ci].short,x+w/2,y+h-33,w-6,'#ffffff');ANZ.zeile(p.bot?'BOT':NAME.von(p.slot),x+w/2,y+h-22,w-6,me?'#ffe9a0':c);
  if(p.bot)ANZ.zeile('OHNE POKALE',x+w/2,y+h-11,w-8,'#7a8a94',undefined,6);else{const t=S.n||'NEULING',b=t.length*6;POKALE.pokal(x+w/2-b/2-4,y+h-8,S.c,.8);txt(t,x+w/2+5,y+h-11,6,S.c,'center')}}
 // Schwung wie in Handy-Kampfspielen: jede Karte fliegt einzeln herein und federt nach (zurueck), am Ende holt sie kurz Anlauf und fliegt zur Seite weg (vor)
 const C1=1.70158,C3=C1+1,zurueck=x=>1+C3*Math.pow(x-1,3)+C1*Math.pow(x-1,2),vor=x=>C3*x*x*x-C1*x*x;
 const rein=(t,v,n)=>zurueck(clamp((t-v)/n,0,1)),raus=(t,v,n)=>vor(clamp((t-AUS-v)/n,0,1));
 // Karten: Abstand zum Platz. ein = schnell heran, dann ein kleines festes Nachfedern (hoechstens 5 Punkte, damit sich Nachbarn kaum ueberlappen); weg = 6 Punkte Anlauf, dann beschleunigt hinaus
 const ein=(t,v,n,D)=>{const x=clamp((t-v)/n,0,1);if(x<.6)return D*Math.pow(1-x/.6,3);const y=(x-.6)/.4;return-8*Math.sin(y*Math.PI)*(1-y)},
  weg=(t,v,n,D)=>{const x=clamp((t-AUS-v)/n,0,1);if(x<=0)return 0;if(x<.25)return-6*Math.sin(x/.25*Math.PI/2);return-6+(D+6)*Math.pow((x-.25)/.75,2.2)};
 function zeichne(V){if(V.srv)return srv(V);const t=V.pt,M=AMODES[V.ami],ffa=V.am==='ffa',tn=V.duo?'SHOWDOWN ZU ZWEIT':M.n,an=ease(clamp(t/10,0,1)),ab=ease(clamp((t-AUS-6)/12,0,1)),u=an*(1-ab);
  // LOS! kommt zuletzt ins Bild, ueber die Karten, die gerade wegfliegen
  const los=()=>{if(t<AUS)return;const k=clamp((t-AUS)/8,0,1),z=1+(1-zurueck(k))*1.6;ctx.save();ctx.globalAlpha=k*(t>LANG-6?Math.max(0,(LANG-t)/6):1);ctx.translate(W/2,104);ctx.scale(z,z);txt('LOS!',0,-12,32,GOLDF,'center','#3a2a00');ctx.restore()};
  if(u<=0&&t>=AUS)return los();
  // Grund: dunkel, dazu zwei schraege Baender in den Teamfarben, die von den Seiten hereinschiessen
  ctx.save();ctx.globalAlpha=u*.78;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);
  if(!ffa)for(const q of[0,1]){const k=rein(t,0,14)*(1-raus(t,8,12)),s=q?1:-1,X=W/2+s*(W/2+OX)*(1-k);ctx.globalAlpha=.32*u;ctx.fillStyle=TCOL[q];poly(ctx,[{x:X,y:62},{x:X+s*(CW),y:62},{x:X+s*CW,y:206},{x:X-s*30,y:206}],TCOL[q])}
  ctx.restore();
  // Titel faellt von oben herein, ein Lichtstreif laeuft darueber
  {const k=rein(t,0,16),o=raus(t,0,10);ctx.save();ctx.globalAlpha=clamp(k,0,1)*(1-o);ctx.translate(0,-(1-k)*44-o*50);SPIELART.bild(M.k,W/2-tn.length*8-17,39,10);txt(tn,W/2,32,16,GOLDF,'center','#3a2a00');
   ANZ.zeile(V.duo?'10 Teams mit je 2. Nur ein Team bleibt stehen':ffa?'20 Kaempfer, einer bleibt stehen. Kisten machen stark':M.d,W/2,52,W-30,'#ffffff');
   const g=(t-14)/16;if(g>0&&g<1){ctx.save();ctx.beginPath();ctx.rect(W/2-tn.length*8-4,28,tn.length*16+8,24);ctx.clip();const X=W/2-tn.length*8-30+g*(tn.length*16+60);ctx.globalAlpha*=.5;poly(ctx,[{x:X,y:28},{x:X+10,y:28},{x:X-2,y:52},{x:X-12,y:52}],'#ffffff');ctx.restore()}ctx.restore()}
  const w=70,g=4,y=72,h=122;
  if(ffa){const L=V.P.filter(p=>p&&V.P[mySlot()]&&p.team===V.P[mySlot()].team).sort((a,b)=>(b.slot===mySlot())-(a.slot===mySlot())),b=L.length*(w+g)-g;
   const Y=i=>y+(i%2?1:-1)*(ein(t,2+i*4,16,260)+weg(t,i*2,10,300));POSE191.haken();da3=POSE191.karten(L.map((p,i)=>fenster(p,W/2-b/2+i*(w+g),Y(i),w,h,1)));L.forEach((p,i)=>karte(V,p,W/2-b/2+i*(w+g),Y(i),w,h,1));
   const k=rein(t,10,14);ctx.save();ctx.globalAlpha=clamp(k,0,1)*(1-ab);ctx.translate(W/2,y+h+16);ctx.scale(k,k);ST.gross(V.duo?'GEGEN 9 TEAMS':'GEGEN '+(V.np-1),0,-8,16,'#ff8a7a');ctx.restore();return los()}
  // Karten der Teams: jede einzeln, die innere zuerst; weg geht zuerst die aeussere, damit keine Karte ueber eine andere fliegt
  const K=[];for(const s of[0,1]){const L=V.P.filter(p=>p&&p.team===s),b=3*(w+g)-g,x0=s?W/2+14:W/2-14-b,off=(3-L.length)*(w+g)/2,d=s?1:-1;
   L.forEach((p,i)=>{const j=s?i:L.length-1-i,dx=d*(ein(t,2+j*4,16,340)+weg(t,(L.length-1-j)*2,10,360));K.push({p,s,x:x0+off+i*(w+g)+dx,y})});K.push({s,bar:1,x0,b,dx:d*(ein(t,0,14,340)+weg(t,4,10,360))})}
  POSE191.haken();da3=POSE191.karten(K.filter(k=>k.p).map(k=>fenster(k.p,k.x,k.y,w,h,k.s?-1:1)));
  const me=V.P[mySlot()];for(const k of K){if(k.p){karte(V,k.p,k.x,k.y,w,h,k.s?-1:1);continue}ctx.save();ctx.translate(k.dx,0);ctx.fillStyle=TCOL[k.s];ctx.fillRect(k.x0,y-5,k.b,3);txt('TEAM '+TNM[k.s]+(me&&me.team===k.s?' - DEIN TEAM':''),k.x0+k.b/2,y+h+6,8,TCOL[k.s],'center');ctx.restore()}
  // VS knallt herein: gross, schrumpft mit Nachfedern, kurzer heller Blitz
  if(t>12){const k=clamp((t-12)/10,0,1),z=1+(1-zurueck(k))*2.2,o=raus(t,0,8);ctx.save();ctx.globalAlpha=clamp(k*3,0,1)*(1-o);ctx.translate(W/2,y+50);ctx.scale(z*(1-o*.6),z*(1-o*.6));
   if(k<.5){ctx.globalAlpha*=(.5-k)*1.6;circ(ctx,0,-2,30*(1+k),'#fff4c0');ctx.globalAlpha=clamp(k*3,0,1)*(1-o)}txt('VS',0,-12,24,GOLDF,'center','#2a1a00');ctx.restore()}
  los()}

 // ---------------------------------------------------------- SURVIVAL (Chat SCHLIFF): die eigenen Helden nebeneinander, Name der Karte, Stufe und Rekord. Gleiche Laenge wie im 3 gegen 3
 // F3b (gewaehlt am 21.12.2026): Karten, rechts daneben eine Medaille mit dem Rekord (wie auf dem Ergebnis). Die Karten stehen nah an der Medaille und mittig:
 // A1b (gewaehlt): die Karten genau in der Mitte, die Medaille dicht daneben
 function srv(V){const t=V.pt,S=V.srv,D=DIFF[S.df]||DIFF[1],an=ease(clamp(t/10,0,1)),ab=ease(clamp((t-AUS-6)/12,0,1)),u=an*(1-ab);
  const los=()=>{if(t<AUS)return;const k=clamp((t-AUS)/8,0,1),z=1+(1-zurueck(k))*1.6;ctx.save();ctx.globalAlpha=k*(t>LANG-6?Math.max(0,(LANG-t)/6):1);ctx.translate(W/2,104);ctx.scale(z,z);txt('LOS!',0,-12,32,GOLDF,'center','#3a2a00');ctx.restore()};
  if(u<=0&&t>=AUS)return los();
  const kn=String((K3D.MAPS[V.map3d]||{}).n||'ATLANTIS').replace(/^SURVIVAL /,''),rek=S.rekord|0;
  ctx.save();ctx.globalAlpha=u*.8;ctx.fillStyle='#020810';ctx.fillRect(-OX,0,CW,H);
  {const k=rein(t,0,14)*(1-raus(t,8,12)),X=-OX+(W/2+OX)*(1-k)*-1;ctx.globalAlpha=.3*u;poly(ctx,[{x:X-CW,y:62},{x:X+CW,y:62},{x:X+CW-30,y:206},{x:X-CW,y:206}],'#16506a')}
  ctx.restore();
  // Titel faellt herein: SURVIVAL, darunter die Welt
  {const k=rein(t,0,16),o=raus(t,0,10),tn='SURVIVAL';ctx.save();ctx.globalAlpha=clamp(k,0,1)*(1-o);ctx.translate(0,-(1-k)*44-o*50);txt(tn,W/2,26,16,GOLDF,'center','#3a2a00');
   ANZ.zeile(kn+' - HALTE SO VIELE WELLEN WIE MOEGLICH',W/2,47,W-30,'#9fe8ff');
   const g=(t-14)/16;if(g>0&&g<1){ctx.save();ctx.beginPath();ctx.rect(W/2-tn.length*8-4,22,tn.length*16+8,24);ctx.clip();const X=W/2-tn.length*8-30+g*(tn.length*16+60);ctx.globalAlpha*=.5;poly(ctx,[{x:X,y:22},{x:X+10,y:22},{x:X-2,y:46},{x:X-12,y:46}],'#ffffff');ctx.restore()}ctx.restore()}
  const w=70,g=4,y=66,h=122,me=mySlot(),L=V.P.filter(p=>p&&!p.gone).sort((a,b)=>(b.slot===me)-(a.slot===me)),b=L.length*(w+g)-g,MR=40,gm=18,x0=Math.max(-OX+10,Math.min(W/2-b/2,W+OX-14-2*MR-gm-b));
  const Y=i=>y+(i%2?1:-1)*(ein(t,2+i*4,16,260)+weg(t,i*2,10,300));
  POSE191.haken();da3=POSE191.karten(L.map((p,i)=>fenster(p,x0+i*(w+g),Y(i),w,h,1)));L.forEach((p,i)=>karte(V,p,x0+i*(w+g),Y(i),w,h,1));
  const k=rein(t,10,14),o=clamp(k,0,1)*(1-ab);
  {const R=x0+b+gm+MR,cy=y+h/2;ctx.save();ctx.globalAlpha=o;ctx.translate(R,cy);ctx.scale(k,k);circ(ctx,0,0,40,HUDK.DUN);circ(ctx,0,0,38,rek?'#8a6414':'#1c3a50');circ(ctx,0,0,33,rek?'#c8901c':'#264e6a');
   txt('REKORD',0,-21,6,'#fff4d0','center',null);HUDK.gross(rek?String(rek):'-',0,-12,20,'#ffffff',1,HUDK.DUN);txt('WELLE',0,13,5,'#fff4d0','center',null);
   HUDK.platte(-46,46,92,16,{f:'#0c2232',r:8,rand:D.c});txt('STUFE '+D.n,0,50,6,D.c,'center',HUDK.DUN);ctx.restore()}
  los()}
 return{zeichne,FREI:120}})();   // FREI: ab diesem Bild sind alle Karten weg, die Knoepfe am Handy duerfen wieder ins Bild (schluss.js)
