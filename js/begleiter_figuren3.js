// Fallen Thrones - SURVIVAL: DRITTE UND LETZTE FORM DER THRONLINGE (Art kpNc, nach dem dritten Kauf). Baukasten, Gerueste und Schluesselwerte: begleiter2.js. Nur Bild, nie Spielregel
// =====================================================================================
// Je Figur ein Block: neu(Held, 'vier' oder 'zwei', Masse + Spuren, bau). Koepfe und Teile der zweiten Form kommen aus K (begleiter_figuren2.js), damit man das Tier wiedererkennt.
// light = Hauptattacke (Treffer bei Bild 10, Ende 26), special = Spezialattacke (Treffer bei KUMPAN.SPEZ3[Held].s, Ende bei .e). Regeln: TU3 in begleiter_spezial.js, Bilder: effekte3d_kumpan3.js. Teil 2: begleiter_figuren3b.js
// =====================================================================================
if(typeof BEGL2!=='undefined'&&BEGL2)(()=>{
 const{W,melde,leib,glieder,kn,metall,g,mir,ku,auf,fleck,strich,ro,dorn,ka,la,pl,klinge,ring,kristall,flamme,auge,kette,tatze,huf,faust,lerp,reif,verband,lappen,kris,zottel,mix,dk,hl,rot,EX,EY,K}=BEGL2,{HIP,CH,HD,UAR,FAR,HAR,UAL,FAL,HAL,THR,SHR,FTR,THL,SHL,FTL}=W,TAU=6.28318,sin=Math.sin,cos=Math.cos,{tail,haupt,gal,mmS,HL}=K.hilf;
 const ST='#98a2b4',SD='#626b7c',GO='#dca632',RO='#c02028',LE='#6a4430',KN='#e2d6b4';
 const neu=K.neu3=(ci,art,M,bau)=>melde(ci,art,M,bau,'kp'+ci+'c');

 // ============================================================ 0 MORVAK: GLUTKOENIG. Krone aus Hoernern, Schwingen aus Feuer, Riesenschwert
 {const PA='#5a6274',PD='#343a4a',GL='#ff8a2a',F1='#ff3a1a',F2='#ffb84a';metall(.8,PA,PD);
 // Schwinge: vier Flammenzungen, faecherfoermig von der Schulter nach hinten oben
 const schwinge=s=>{for(let i=0;i<4;i++){const a=.42+i*.44,L=[84,88,74,54][i];g([s*9,66,-15],[-.3-i*.05,0,-s*a],1,()=>{ro([[0,0,0],[s*4,L*.45,-3],[s*-2,L*.78,-7],[s*5,L,-14]],[4.4,11,7,.05],i%2?'#ff5a20':F1,{n:4,g:1,f:[1,.4],l:1,offen:1});ro([[0,3,3],[s*3,L*.4,1],[s*1,L*.66,-3]],[2.6,5.6,.05],F2,{n:3,g:1,f:[1,.6],l:1.1,offen:1})})}};
 neu(0,'zwei',{gr:.262,q:.72,hy:40,sy:72,b:[22,19,17],ba:[12,10,11],sw:27,ar:[7.4,6.4,6.2],hr:[-40,46,20],hl:[33,44,22],er:[-1,-.4,-.3],el:[1,-.5,-.3],schweb:1,hals:[84,0],hoch:122,dick:16,takt:2.6,
  zu:[...[0,1,2].map(i=>[EX(i),HIP,[[0,44,3],[-11,44,0],[11,44,0]][i],(q,o)=>rot(0,-.3*o.L*o.w-q.q1+.1*o.w*sin(o.tk*.11+i*2),.12*o.w*sin(o.tk*.09+i*2.4))]),...[0,1].map(i=>[EX(3+i),CH,[i?9:-9,64,-15],(q,o)=>rot((i?1:-1)*(q.q2+.12*o.w*sin(o.tk*.07)+.1*o.L*sin(o.ph*2)),.25*o.L*o.w,0)]),[45,HD,[0,118,0],(q,o)=>rot(0,-.25*o.L+.08*o.w*sin(o.tk*.17),.09*o.w*sin(o.tk*.13))]],
  q0:{R:[2,-2,3],W:[.1,.3,.24],cg:-.14,k:.04},lauf:{x:3,k:-.08},
  light:[[0,{}],[6,{x:-7,cg:-.85,cn:-.1,R:[-14,20,6],L:[8,0,0],W:[-.9,-.6,.2],kg:.4,q2:.3},'auf'],[8,{x:-7,cg:-.92,R:[-14,20,6],L:[8,0,0],W:[-1.2,0,.2],kg:.4,q2:.35}],[10.4,{x:14,cg:.6,cn:.22,R:[18,-4,-12],L:[-10,-2,-4],W:[.7,1.05,0],kg:-.35,q1:-.35,q2:-.35},'ab'],[14,{x:15,cg:.7,cn:.25,R:[16,-5,-17],L:[-10,-2,-4],W:[1.05,1.05,0],kg:-.4,q1:-.35,q2:-.3}],[18,{x:10,cg:.85,cn:.15,R:[8,-6,-22],W:[1.5,.8,0],kg:-.4},'auf'],[26,{}]],
  special:[[0,{}],[8,{x:-5,y:10,cn:-.2,cg:-.3,R:[-4,34,-8],L:[8,30,-16],W:[0,-.7,0],k:-.2,q1:.3,q2:.4},'auf'],[16,{x:-7,y:22,cn:-.38,cg:-.2,R:[-6,44,-14],L:[8,40,-24],W:[0,-1.05,0],k:-.3,q1:.6,q2:.7},'weich'],[17.5,{x:-7,y:23,cn:-.4,cg:-.2,R:[-7,45,-14],L:[8,41,-24],W:[0,-1.1,0],k:-.3,q1:.6,q2:.75}],[20,{x:15,y:-12,cn:.62,cg:.12,R:[24,-22,-24],L:[18,-18,14],W:[.1,2.05,0],k:-.35,q1:-.7,q2:-.5},'ab'],[23,{x:15,y:-13,cn:.66,cg:.12,R:[24,-23,-24],L:[18,-19,14],W:[.1,2.1,0],k:-.4,q1:-.7,q2:-.45,s:.03}],[36,{x:14,y:-12,cn:.6,cg:.12,R:[23,-22,-24],L:[18,-18,14],W:[.1,2.05,0],k:-.45,q1:-.5,q2:.5}],[43,{x:6,y:2,cn:-.05,R:[4,6,-4],W:[0,.4,0],k:0,q1:.1,q2:.2},'auf'],[54,{}]]},M=>{
  const D='#8a1622',Z=glieder(M,{c:PA,ac:'#3a1a22'});
  for(const[i,x,z,h,b]of[[0,0,3,54,15],[1,-11,0,43,10.5],[2,11,0,44,10.5]]){kn(EX(i));g([x,46,z],[3.14,0,0],1,()=>flamme([0,0,0],h,b,F1,F2,x*.02))}for(const i of[0,1]){kn(EX(3+i));schwinge(i?1:-1)}
  kn(HIP);la([[34,11,10],[49,17,15.4]],'#2a1420',{n:9});lappen([-17,45,12],[17,45,12],[19,29,20],RO,{n:[0,0,3]});for(const s of[-1,1])lappen([s*17,45,10],[s*16,45,-9],[22,17],D,{n:[s*6,0,0]});ka([0,46.4,15.4],[12,9,4],GO);kristall([0,42,17.4],[0,51,17.8],3.4,GL,{l:1});
  kn(CH);la([[48,15.4,14],[55,21.6,18.6],[68,23.6,19.8],[78,17.6,15.6],[83,10,10]],PA,{n:11});la([[63.6,23.9,20.2],[66.4,24.3,20.5]],GO,{n:11,offen:1});const B={p:[0,65,0],R:[23.4,17,20]};for(const P of[[[-.75,.5],[-.3,.1],[-.5,-.4],[-.1,-.75]],[[.75,.4],[.35,.1],[.55,-.45]],[[0,.55],[.08,.1],[-.08,-.3]]])strich(B,P,1.7,GL,1.2);
  mir(s=>{ku([s*28,75,0],[15.5,12.6,15],PA,{n:9,m:5,u:-.35});ring([s*28.6,70.4,0],[15.6,15.4],1.9,GO,{r:[1.57,0,0],n:10});ro([[s*32,82,-1],[s*43,92,-2],[s*44,109,-4]],[4.6,3.6,.1],PD,{n:5,g:2});ro([[s*38,76,-1],[s*52,80,-2],[s*58,92,-4]],[3.8,3,.1],PD,{n:5,g:2});for(const[x,h]of[[25,22]])g([s*x,85,-2],null,1,()=>flamme([0,0,0],h,4.6,F1,F2,s*-.1))});
  for(const i of[0,1]){kn(i?FAL:FAR);reif(Z.E[i],Z.H[i],.5,8.6,PA,13);reif(Z.E[i],Z.H[i],.08,9.4,GO,3)}
  kn(HD);g([0,98,2],[.1,0,0],1.12,()=>{K[0].helm();kn(HD);mir(s=>{ro([[s*12,8,2],[s*23,13,0],[s*27,26,-3],[s*20,39,-4]],[4.8,4.4,3.2,.1],KN,{n:6,g:2});ring([s*14.4,9.2,1.6],4.8,1.4,GO,{r:[0,1.35,0],n:8})})});for(const i of[0,1]){kn(i?HAL:HAR);faust(Z.H[i],6.4,PD)}
  kn(HAL);g(Z.H[1],null,1,()=>flamme([0,3,2],26,8,F1,F2,0));
  kn(HAR);g(Z.H[0],null,1.1,()=>{ro([[0,-24,0],[0,4,0]],[2.4,2.4],'#3a2418',{n:5,g:1});ku([0,-26,0],4.4,GO,{n:6,m:4});ka([0,6,0],[5,4,30],GO);for(const s of[-1,1])dorn([0,6,s*14],[0,15,s*21],3,GO);g([0,8,0],[0,1.57,0],1,()=>{klinge(86,9.4,'#ff7436',{sp:.86,th:2.4,l:1,cs:'#ffd08a'});})})})}
})();
