// Fallen Thrones - ENTWICKLUNGEN im SURVIVAL der sechs neuen Helden: gemeinsame REGELN. Verzeichnis: evo.js, Baukasten EK: survival_evo.js. IM BAU, nur mit ?helden6=1
// =====================================================================================
// Je Held: evo_n6_<held>.js (Regeln) und evo3d_n6_<held>.js (Bild). Fruehere Stufen bleiben aktiv (e.w[0], e.w[1], e.w[2]). Schaden in Prozent wie in AH.W, gerechnet und nicht gemessen
// Gemeinsame Geschosse: a_n6fall faellt vom Himmel (Einschlag bei Bild 22), a_n6flug fliegt wie EK.kugel (such, durch, knall). Wie sie aussehen, sagt das Bild des Helden
// =====================================================================================
const E6=!HELDEN6.an?null:(()=>{
 const YS=1.25,cos=Math.cos,sin=Math.sin,{UPD,alle}=AA;
 UPD.a_n6fall=(q,o,k)=>{if(k===22){alle(q,q.r,m=>{const n=EK.tr(o,m,q.d,Object.assign({sx:q.x,sy:q.y},q.eo));if(n&&q.nach)q.nach(m,n)});ev({k:'sfx',s:'heavy',x:r1(q.x),y:r1(q.y)});ev({k:'shake',v:q.r>50?6:2})}if(k>44)q.dead=true};
 UPD.a_n6flug=(q,o,k)=>UPD.a_ekugel(q,o,k);
 const vorn=(p,r,w=0)=>[p.x+cos(p.aim+w)*r,p.y+sin(p.aim+w)*r/YS],zu=(p,m)=>Math.atan2((m.y-p.y)*YS,m.x-p.x);
 const fall=(p,x,y,r,d,c,o)=>EK.leg(p,'n6fall',x,y,r,d,c,Object.assign({kb:3},o)),flug=(p,a,w,v,b,d,c,o)=>EK.flug(p,'n6flug',a,w,v,b,d,c,o);
 // f(x,y,i) an den n naechsten Gegnern. Sind es weniger, trifft der Rest vor den Helden
 const ziele=(p,n,R,f,takt=0)=>{const L=EK.nah(p,p.x,p.y,R,n);for(let i=0;i<n;i++){const m=L[i],q=m?[m.x,m.y]:vorn(p,44+i*16,(i-(n-1)/2)*.4);takt?EK.spaeter(p,i*takt,()=>f(q[0],q[1],i)):f(q[0],q[1],i)}};
 // Schwerpunkt der naechsten Gegner um x,y
 const mitte=(p,x,y,R)=>{const L=EK.nah(p,x,y,R,5);if(!L.length)return null;let a=0,b=0;for(const m of L){a+=m.x;b+=m.y}return[a/L.length,b/L.length]};
 // Alle Freunde im Umkreis, der Held selbst auch
 const team=(p,R,f)=>{for(const q of Wv.P)if(q&&!q.down&&!q.gone&&(q===p||arFriend(p,q))&&dist(p,q)<R)f(q)};
 const schild=(p,R,n)=>team(p,R,q=>{q.shield=Math.max(q.shield|0,n)});
 const heile=(p,R,u)=>team(p,R,q=>{if(q.hp<q.maxhp){q.hp=Math.min(q.maxhp,q.hp+q.maxhp*u);ev({k:'heal',x:r1(q.x),y:r1(q.y-30),c:'#8affb0'})}});
 const frisst=(p,n)=>m=>EK.heil(p,m,p.maxhp*n/100);
 // Wer den Helden trifft, loest f aus, hoechstens alle n Bilder
 const zurueck=(p,n,f)=>{if(p.evH>p.hp&&!(p.evD>Wv.frame)){const L=EK.nah(p,p.x,p.y,60,1);if(L.length){p.evD=Wv.frame+n;f(L[0])}}p.evH=p.hp};
 // Alle n Bilder f, aber nur solange Gegner im Umkreis R sind
 const puls=(p,k,n,R,f)=>{if(EK.takt(p,k,n)){if(EK.nah(p,p.x,p.y,R,1).length)f();else p.evt[k]=20}};
 return{YS,cos,sin,vorn,zu,fall,flug,ziele,mitte,team,schild,heile,frisst,zurueck,puls}})();
