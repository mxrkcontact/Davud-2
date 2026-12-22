// Fallen Thrones - SURVIVAL: EFFEKTE DER SPEZIALATTACKEN DER DRITTEN THRONLING-FORM IN 3D. Nur Bild, nie Spielregel (Regeln: TU3 in begleiter_spezial.js)
// =====================================================================================
// Ein Effekt je Attacke: a_wl0 bis a_wl16. Aufbau und Werkzeug wie bei der zweiten Form (effekte3d_kumpan.js, FX3.KUM): T = Ort und Blick des Thronlings, f Gedaechtnis, k Bild der Attacke, c Farben des Helden [hell, voll, dunkel].
// Alles liest nur, was auch der Online-Gast kennt: Ort und Blick der Figur und die Monster in der Naehe.
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.KUM)return;
 const{decke,ball,spane,brocken,bogen,stern,rn,kn,ERDE,STEIN,YS}=FX3.W,{ring,blitz,funke,flamme,kristall,kreuz,geist,feder,zack,schwinge,FEU,GRUEN,GOLD}=FX3.SRV,{F,glatt,feinde,wumms,lade,bug,staubspur,zaehne,hoch,neu}=FX3.KUM,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 // Punkt vor der Figur: d nach vorn, s nach rechts
 const vor=(T,d,s=0)=>({x:T.x+T.C*d-T.I*s,z:T.z+T.I*d+T.C*s});
 const E=[];

 // 0 Glutkoenig: das Schwert faehrt in den Boden, eine Wand aus Feuer rollt nach vorn
 E[0]=(T,f,k,c)=>{lade(T,f,k,20,c,26);if(k<20&&k%2)hoch(flamme,T.x-T.C*4+rn(-8,8),T.g+rn(16,44),T.z-T.I*4+rn(-8,8),{l:15,vy:.9,c:FEU[k%3],je(q,u){q.s=1.3*(1-u)}});
  if(f.b(20)){const p=vor(T,22);wumms(p.x,T.g,p.z,36,c);bogen(0,T.x,T.g+16,T.z,{a:T.a,w:.5,r0:12,r1:44,h:16,ki:1.4,l:13,c:W,c2:c[1]})}
  if(k>=21&&k<=37){const d=14+(k-22)*7,n=kn(7);for(let i=0;i<n;i++){const s=(i/(n-1)-.5)*40,p=vor(T,d-Math.abs(s)*.2,s),h=1-Math.abs(s)/60;flamme.lass(p.x,T.g,p.z,{l:rn(22,34),vy:.25,a:rn(0,6),c:FEU[(i+k)%3],je(q,u){const w=Math.min(1,q.t/3)*(1-u);q.s=[4.4*w*h,5.6*w*h,4.4*w*h]}})}
   if(k%2===0){const p=vor(T,d);decke(0,p.x,T.g+1,p.z,{r:19,l:60,g:2,aus:26,c:c[1],c2:'#1c0a04'});spane(p.x,T.g+10,p.z,5,FEU,3.4,{h:1.8});if(k%4===0)brocken(p.x,T.g+3,p.z,2,STEIN(),1.8)}
   if(f.b(36)){const p=vor(T,112);stern(p.x,T.g+16,p.z,36,c[1],10);ring(p.x,T.g,p.z,40,16,c[0],c[2]);spane(p.x,T.g+12,p.z,16,FEU,4.4)}}};

 // 1 Bohrkoloss: Loch beim Abtauchen, ein Erdwall laeuft zum Ziel, dort bricht der Boden auf
 E[1]=(T,f,k,c)=>{if(k<10)lade(T,f,k,12,c,14);if(k>=11&&k<17){const p=vor(T,20);brocken(p.x,T.g+4,p.z,2,ERDE(),2.4);FX3.staub(p.x,T.g,p.z,3,ERDE(),1.4)}if(f.b(14)){const p=vor(T,20);decke(0,p.x,T.g+1,p.z,{r:24,l:70,g:4,aus:26,c:c[1],c2:'#1c0e06'})}
  if(k>=17&&k<30){for(let i=0;i<kn(3);i++)kristall.lass(T.x+rn(-7,7),T.g-2,T.z+rn(-7,7),{l:20,vy:0,a:rn(0,6),c:i%2?'#6a5038':'#8a6a48',je(q,u){const w=Math.min(1,q.t/4)*(1-u);q.s=[3.6*w,1.5*w,3.6*w]}});brocken(T.x,T.g+5,T.z,1,ERDE(),1.7);if(k%4===0)decke(0,T.x,T.g+1,T.z,{r:15,l:56,g:2,aus:22,c:c[1],c2:'#2a1808'})}
  if(f.b(31)){wumms(T.x,T.g,T.z,48,c);for(let i=0;i<kn(12);i++){const a=i/12*TAU+rn(-.1,.1),r=rn(20,30);kristall.lass(T.x+cos(a)*r,T.g-3,T.z+sin(a)*r,{l:rn(34,46),vy:0,a,n:.6,c:i%2?'#8a6a48':'#5a4430',je(q,u){const w=Math.min(1,q.t/3)*Math.min(1,(1-u)*3);q.s=[3*w,3.4*w,3*w]}})}brocken(T.x,T.g+10,T.z,12,ERDE(),3.4);spane(T.x,T.g+20,T.z,20,GOLD,5.4,{h:2.6})}
  if(k>=30&&k<38)for(let i=0;i<3;i++){const a=k*.8+i*TAU/3,h=(k-29)*7;bogen(0,T.x,T.g+h*.7,T.z,{a,w:.6,r0:10,r1:22+k-30,h:6,l:6,c:c[0],c2:c[1]})}if(f.b(38)){ring(T.x,T.g,T.z,72,16,c[0],c[2]);FX3.staub(T.x,T.g,T.z,14,ERDE(),2)}};

 // 2 Hornkoenig: vier Reihen Steinhoerner brechen nacheinander aus dem Boden, jede Reihe breiter
 E[2]=(T,f,k,c)=>{lade(T,f,k,22,c,26);if(f.b(22)){const p=vor(T,14);wumms(p.x,T.g,p.z,34,c)}
  for(let i=0;i<4;i++)if(f.b(24+i*4)){const d=28+i*22,n=3+i;for(let j=0;j<n;j++){const a=T.a+(j/(n-1)-.5)*1.12,q=d+rn(-3,3),x=T.x+cos(a)*q,z=T.z+sin(a)*q,s=rn(.9,1.15);kristall.lass(x,T.g-4,z,{l:40,vy:0,a,n:.38,c:j%2?'#e2d6b4':'#c8b68c',je(e,u){const w=Math.min(1,e.t/3.5)*Math.min(1,(1-u)*4);e.s=[3.2*s*w,6.4*s*w,3.2*s*w]}});flamme.lass(x,T.g,z,{l:22,vy:.3,a,c:FEU[j%3],je(e,u){e.s=3*Math.min(1,e.t/3)*(1-u)}});brocken(x,T.g+4,z,2,STEIN(),2.2)}
   const p=vor(T,d);decke(0,p.x,T.g+1,p.z,{r:14+i*6,l:60,g:3,aus:24,c:c[1],c2:'#1c0a06'});spane(p.x,T.g+10,p.z,6,FEU,3.8,{h:2})}};

 // 3 Neunklinge: Rauch und gekreuzte Schnitte an vier Orten, am Ende ein Rad aus Klingen
 E[3]=(T,f,k,c)=>{const rauch=n=>{for(let i=0;i<kn(n);i++){const a=rn(0,TAU);ball(T.x+cos(a)*rn(2,9),T.g+rn(3,26),T.z+sin(a)*rn(2,9),rn(4,8),i%3?'#5b2a8c':'#8a4ad0',{vx:cos(a)*.8,vz:sin(a)*.8,vy:rn(.2,.7),l:rn(16,26)})}ring(T.x,T.g,T.z,26,12,c[1],c[2])};lade(T,f,k,11,c,14);if(f.b(11))rauch(10);
  for(let i=0;i<4;i++){if(f.b(15+i*8)){rauch(8);const p=vor(T,18);for(const s of[-1,1])bogen(0,T.x,T.g+16,T.z,{a:T.a,w:1.1,r0:10,r1:38,h:13*s,ki:.5*s,l:11,c:W,c2:c[1]});stern(p.x,T.g+16,p.z,26,c[1],8);spane(p.x,T.g+14,p.z,8,[W,c[0],c[1]],4)}if(i<3&&f.b(20+i*8))rauch(6)}
  if(k>=45&&k<54){for(let i=0;i<3;i++)bogen(0,T.x,T.g+10+i*7,T.z,{a:k*.95+i*2.1,w:.9,r0:18,r1:46,h:3,l:7,c:i?c[0]:W,c2:c[1]})}if(f.b(46)){wumms(T.x,T.g,T.z,44,c,{ohne:1});spane(T.x,T.g+16,T.z,18,[W,c[0],c[1]],5)}};

 E.forEach((fn,ci)=>neu('wl'+ci,ci,fn,KUMPAN.SPEZ3[ci].e));
})();
