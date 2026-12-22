// Fallen Thrones - SURVIVAL: BILDER DER BOSS-WAREN IN 3D (Version 59). Nur Bild, nie Spielregel. Regeln: survival_waren.js, Zahlen und Texte: survival_handel.js
// =====================================================================================
// Am Helden: eine kleine goldene Krone ueber dem Kopf, darum ein Edelstein je Boss-Ware in ihrer Farbe (Stufe 2: groesser). EIN gemeinsames Zeichen statt sechs, damit das Bild ruhig bleibt.
// Ausloeser: Geschosse a_wseele, a_wsog, a_wpanzer, a_wkomet, a_wquell (kommen auch beim Gast an). Baukasten: FX3.W (effekte3d.js) und FX3.SRV (effekte3d_srv.js).
// =====================================================================================
(()=>{
 if(typeof FX3==='undefined'||!FX3.an||!FX3.SRV||typeof H3N==='undefined'||!H3N)return;
 const{decke,modell,bt,ball,spane,brocken,bogen,stern,rn,kn,hg,ERDE,STEIN,YS}=FX3.W,{P,ring,blitz,pt,FIG,flamme}=FX3.SRV,H=H3N.W,HD=H.HD,TAU=6.28318,PI=3.1416,sin=Math.sin,cos=Math.cos,W='#ffffff';
 const glatt=u=>u<=0?0:u>=1?1:u*u*(3-2*u),BOSS=HAENDLER.BOSS.map(i=>HAENDLER.KAT[i]);
 const krone=modell(()=>{H.GL=2;H.dreh([[-1.5,3.7],[1.5,4.1]],{c:'#f0a81c',n:12,e:.18});for(let i=0;i<5;i++){const a=i*TAU/5;H.rohr([[cos(a)*3.8,1.2,sin(a)*3.8],[cos(a)*4.4,5.2,sin(a)*4.4]],[1.5,.12],'#ffc83a',4)}},6,{rand:.28,schatten:false}),
  stein=modell(()=>{H.GL=2;H.dreh([[-1.9,.05],[0,1.45],[1.9,.05]],{c:W,n:6,e:.7})},36,{rand:.3,schatten:false}),
  fels=modell(()=>{H.GL=2;H.kug(0,0,0,6,5.4,5.7,'#7a5a4c',{n:9,m:6});H.kug(2,2.4,1,2.6,2.2,2.4,'#ff8a30',{n:7,m:5,e:.8});H.kug(-2.6,-1.4,-2,2.4,2,2.4,'#ff6a1c',{n:7,m:5,e:.8})},5,{rand:.4});
 const da=()=>typeof Wv!=='undefined'&&Wv&&Wv.srv&&Wv.arena&&scene==='arena';
 let fehler=0;const sicher=f=>{try{f()}catch(e){if(fehler++<3)console.error('BOSS-WAREN',e)}};
 // Krone und Steine: wie die anderen festen Dinge in jedem gemalten Bild
 function zier(p,f,t){let n=0;for(const D of BOSS)if(HAENDLER.hat(p,D.k))n++;if(!n)return;const q=pt(f.s,HD,0,0,0),y=q[1]+12.5+.7*sin(t*.06),a=t*.02;krone.zeig(q[0],y,q[2],{a,s:1.25});
  let i=0;for(const D of BOSS){const h=HAENDLER.hat(p,D.k);if(!h)continue;const w=-a*1.6+i++*TAU/n;stein.zeig(q[0]+cos(w)*10,y+.8*sin(t*.08+i),q[2]+sin(w)*10,{a:t*.05,s:h>1?1.5:1.1,c:D.c})}}
 {const e0=FX3.end;FX3.end=function(){if(da())sicher(()=>{const t=bt();for(const p of Wv.P){const f=p&&p.it&&!p.down&&!p.gone&&FIG[p.slot];if(f&&t-f.t<=2&&t>=f.t)zier(p,f,t)}});return e0.apply(FX3,arguments)}}

 // ---------------------------------------------------------- AUSLOESER
 const SE=['#e8c8ff','#c07aff','#7a2ad8'],ES=['#ffffff','#8ae8ff','#2a8ad8'],FE=['#ffe070','#ff9a30','#ff5a18'];
 P('wseele',(p,f,g,z,k,neu)=>{if(!neu)return;const R=p.r;ring(p.x,g,z,R,14,'#d8a0ff','#4a1488');stern(p.x,g+12,z,40,'#a850ff',9);stern(p.x,g+12,z,20,W,6);spane(p.x,g+10,z,12,SE,4);for(let i=0;i<7;i++){const a=i*TAU/7,v=rn(1.2,2.2);flamme.lass(p.x,g+6,z,{l:rn(16,24),vx:cos(a)*v,vz:sin(a)*v,vy:rn(.5,1.2),a,c:SE[i%3],je(q,u){q.s=2.2*(1-u)}})}});
 P('wsog',(p,f,g,z,k,neu)=>{const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,R=p.r;if(neu){decke(4,x,g+1,Z,{r:R*.8,l:54,g:5,aus:22,c:'#58c8ff',c2:'#123a78'});bogen(1,x,g+1.6,Z,{w:PI,r0:R,r1:8,l:22,c:'#8ae8ff',c2:'#1a4a98'})}if(k===8)bogen(1,x,g+1.6,Z,{w:PI,r0:R*.8,r1:8,l:20,c:W,c2:'#2a8ad8'});
  if(k<26&&f.l!==k){f.l=k;for(let i=0;i<2;i++){const a=k*.42+i*PI,r=R*(1-k/30),v=r*.09;ball(x+cos(a)*r,g+5,Z+sin(a)*r,rn(3,5),ES[(k+i)%3],{vx:-cos(a)*v-sin(a)*v*.6,vz:-sin(a)*v+cos(a)*v*.6,vy:.2,l:20,d:.93})}}
  if(k>=24&&!f.ende){f.ende=1;stern(x,g+16,Z,44,'#8ae8ff',9);ring(x,g,Z,40,14,W,'#2a8ad8')}});
 P('wpanzer',(p,f,g,z,k,neu)=>{if(!neu)return;const o=Wv.P[p.o]||p,x=o.x,Z=o.y*YS,R=p.r;ring(x,g,Z,R,13,'#ffd890','#8a4a10');stern(x,g+20,Z,30,'#ffc060',8);for(let i=0;i<8;i++){const a=i*TAU/8;bogen(3,x,g,Z,{a,w:.13,r0:12,r1:R*.85,h:10,st:14,l:15,c:i%2?'#ffe9b8':'#d8a050'})}spane(x,g+14,Z,10,['#ffffff','#ffc060'],4)});
 // f.ende: eigener Merker, f.e setzt schon P() beim ersten Bild.
 // Fels faellt 26 Bilder lang (KOM in survival_waren.js) schraeg vom Himmel, vorher zeigt ein Kreis am Boden die Stelle
 P('wkomet',(p,f,g,z,k,neu)=>{const R=p.r;if(neu)decke(4,p.x,g+1,z,{r:R*.8,l:28,g:4,aus:6,c:'#ff9a40',c2:'#8a2408'});
  if(k<26){const u=k/26,h=170*(1-u*u),x=p.x-h*.45;fels.zeig(x,g+6+h,z,{a:k*.3,n:k*.2,s:1.5});if(f.l!==k){f.l=k;for(let i=0;i<2;i++)flamme.lass(x+rn(-3,3),g+10+h,z+rn(-3,3),{l:16,vy:1.2,a:rn(0,6),c:FE[(k+i)%3],je(q,v){q.s=2.6*(1-v)}})}return}
  if(!f.ende){f.ende=1;ring(p.x,g,z,R,16,'#ffb050','#7a2408');ring(p.x,g,z,R*.65,13,W,'#ff8a30');stern(p.x,g+14,z,64,'#ff7a20',11);stern(p.x,g+14,z,34,W,8);decke(0,p.x,g+1,z,{r:R*.75,l:60,g:3,aus:26,c:'#ff9a40',c2:'#2a1410'});brocken(p.x,g+4,z,8,STEIN(),2.4);spane(p.x,g+10,z,20,FE,5);FX3.staub(p.x,g,z,8,ERDE(),1.6)}});
 // Gruener Funke fliegt vom besiegten Monster zum Helden
 P('wquell',(p,f,g,z,k,neu)=>{if(!neu)return;const sl=p.o;for(let i=0;i<3;i++)stein.lass(p.x+rn(-5,5),g+rn(8,16),z+rn(-5,5),{l:26+i*4,vy:rn(.6,1.1),a:rn(0,6),c:i?'#4affa8':'#d8ffe8',s:1.6,je(q,u){q.a+=.2;if(q.t>7){const o=Wv.P[sl];if(o){const w=.08+.4*u;q.vy=0;q.x+=(o.x-q.x)*w;q.z+=(o.y*YS-q.z)*w;q.y+=(hg(o.x,o.y*YS)+20-q.y)*w}}q.s=1.6*(u>.85?(1-u)/.15:1)}})});
})();
