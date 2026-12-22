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

 E.forEach((fn,ci)=>neu('wl'+ci,ci,fn,KUMPAN.SPEZ3[ci].e));
})();
