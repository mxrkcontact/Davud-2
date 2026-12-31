// Fallen Thrones - SURVIVAL: DIE THRONLINGE DER SECHS NEUEN HELDEN (17 bis 22), nur Regeln und Texte. Nur mit HELDEN6.an
// =====================================================================================
// Aufbau wie in begleiter_spezial.js (SPEZ zweite Form, SPEZ3 dritte Form, s Treffer, e Ende, w Reichweite). KUMPAN.MEHR[Held](W) liefert z, tu (zweite Form) und z3, tu3 (dritte Form), W = Werkzeug von dort.
// Figuren: begleiter_n6_klein.js (erste Form), begleiter_n6_a.js und begleiter_n6_b.js (zweite und dritte). Bilder der Attacken: effekte3d_kumpan_n6.js, dort stehen dieselben Zeiten und Orte.
// Schaden in Bissen der eigenen Form, gerechnete Startwerte in der Groessenordnung der alten Thronlinge. Nicht getestet
// =====================================================================================
if(typeof HELDEN6!=='undefined'&&HELDEN6.an)(()=>{
 const S=KUMPAN.SPEZ,D=KUMPAN.SPEZ3,M=KUMPAN.MEHR,PI=Math.PI,YS=K3D.YS,cos=Math.cos,sin=Math.sin;
 const brand=(a,m,n,t=180)=>{m.brT=t;m.brS=a.o;m.brN=n};

 // 17 BELFRIED: eine Glocke auf Beinen. Klang laeuft im Kreis und betaeubt
 S[17]={a:'Bimmel',n:'Laeutwicht',s:20,e:50,w:62,h:'Rennt los und rammt mit der Glocke.',h2:'Schlaegt mit dem Kloeppel zu.',t:'Schlaegt sich selbst an. Der Klang betaeubt alle ringsum.'};
 D[17]={n:'Domglocke',s:20,e:64,w:84,h:'Schlaegt mit dem Riesenkloeppel zu.',t:'Laeutet dreimal. Jeder Klang reicht weiter und trifft haerter.'};
 M[17]=({um,hau,stoss,halt,richt,ton})=>({z:19,tu:(a,t)=>{if(t===20){ton('heavy');for(const m of um(a,62)){hau(a,m,1.7);halt(m,42);stoss(m,richt(a,m),3)}}if(t===32)for(const m of um(a,80)){hau(a,m,.8);halt(m,14)}},
  z3:19,tu3:(a,t)=>{const i=[20,32,46].indexOf(t);if(i<0)return;ton('heavy');for(const m of um(a,[54,80,106][i])){hau(a,m,[1.5,1.4,2][i]);halt(m,[22,22,50][i]);stoss(m,richt(a,m),[1,2,6][i])}}});

 // 18 MIRELLA: ein Fuchs aus Glas. Rennt hindurch und laesst Scherben zurueck
 S[18]={a:'Glasfuchs',n:'Spiegelfuchs',s:18,e:54,w:102,h:'Springt vor und beisst zu.',h2:'Schlaegt mit dem Scherbenschweif.',t:'Rennt durch alle Monster. Am Ende zerspringt Glas um ihn.'};
 D[18]={n:'Prismafuchs',s:22,e:60,w:112,h:'Schlaegt mit drei Glasschweifen zu.',t:'Schiesst neun Scherben im Faecher ab und ruft sie zurueck.'};
 M[18]=({um,hau,stoss,halt,richt,ton,bahn,keil,da,zieh,seite})=>({z:17,tu:(a,t)=>{if(t===18)ton('dash');if(t>=18&&t<36)bahn(a,5.4,17,m=>{hau(a,m,1.3);stoss(m,seite(a,m),2)});if(t===43){ton('heavy');for(const m of um(a,50)){hau(a,m,1.5);halt(m,24);stoss(m,richt(a,m),4)}}},
  z3:21,tu3:(a,t)=>{if(t===20)ton('swing');if(t===22){for(const m of keil(a,116,.95)){a.hs.set(m,t);hau(a,m,2.2);halt(m,18)}}
   if(t===42){ton('swing');for(const m of a.hs.keys())if(da(m)){hau(a,m,2);halt(m,16);zieh(m,a.x+cos(a.aim)*26,a.y+sin(a.aim)*26/YS,.35)}}}});

 // 19 RATTMAR: eine Maus mit Kaese. Erst rollt der Kaeselaib, dann kommt die ganze Meute
 S[19]={a:'Kaesemaus',n:'Laibroller',s:20,e:54,w:104,h:'Beisst mit den Nagezaehnen zu.',h2:'Sticht mit der Kaesegabel zu.',t:'Rollt einen Kaeselaib durch alle Monster vor sich.'};
 D[19]={n:'Mausgeneral',s:20,e:64,w:112,h:'Sticht mit der Fahne zu.',t:'Pfeift seine Meute herbei. Zweimal rennt sie alles um.'};
 M[19]=({hau,stoss,halt,ton,welle,seite})=>({z:19,tu:(a,t)=>{if(t===20)ton('dash');welle(a,t,20,40,5.4,17,m=>{hau(a,m,2.5);stoss(m,a.aim,5);halt(m,26)})},
  z3:19,tu3:(a,t)=>{if(t===8)ton('roar');if(t===20||t===36)ton('dash');if(t===36)a.hs.clear();const f=k=>m=>{hau(a,m,k);halt(m,18);stoss(m,k>2?a.aim:seite(a,m),k>2?5:2)};welle(a,t,20,35,7,30,f(1.9));welle(a,t,37,53,7,34,f(2.4))}});

 // 20 ZUNDER: ein Stueck Kohle. Rollt brennend los, spaeter spuckt er Glut wie ein Vulkan
 S[20]={a:'Kohlchen',n:'Glutkugel',s:18,e:54,w:92,h:'Rennt los und kokelt Monster an.',h2:'Schlaegt mit gluehenden Faeusten.',t:'Rollt brennend durch alle Monster und platzt am Ende auf.'};
 D[20]={n:'Schlotriese',s:24,e:64,w:104,h:'Schlaegt mit der Schlackenfaust zu.',t:'Stampft auf und spuckt fuenf gluehende Brocken aus dem Schlot.'};
 M[20]=({um,hau,stoss,halt,richt,ton,bahn,da,vorne,seite})=>({z:17,tu:(a,t)=>{if(t===18)ton('dash');if(t>=18&&t<36)bahn(a,4.8,18,m=>{hau(a,m,.8);if(da(m)){brand(a,m,2);stoss(m,seite(a,m),2)}},7);if(t===42){ton('heavy');for(const m of um(a,44)){hau(a,m,1.5);halt(m,26);if(da(m))brand(a,m,2);stoss(m,richt(a,m),4)}}},
  z3:23,tu3:(a,t)=>{if(t===24){ton('heavy');for(const m of um(a,44)){hau(a,m,1.9);halt(m,26);if(da(m))brand(a,m,3)}}
   const i=(t-38)/4;if(i>=0&&i<5&&i===(i|0)){const[d,s]=[[40,0],[62,-20],[62,20],[90,-10],[92,14]][i],p=vorne(a,d);p[0]-=sin(a.aim)*s;p[1]+=cos(a.aim)*s/YS;ton('heavy');for(const m of um(a,36,...p)){hau(a,m,1.5);halt(m,16);if(da(m))brand(a,m,3);stoss(m,Math.atan2((m.y-p[1])*YS,m.x-p[0]),3)}}}});

 // 21 FINSTRA: eine Nachtmotte. Sammelt das Licht, zieht alles an und laesst es aufblitzen
 S[21]={a:'Nachtmotte',n:'Mondfalter',s:18,e:54,w:92,h:'Flattert vor und beisst zu.',h2:'Schlaegt mit den Mondfluegeln zu.',t:'Zieht Monster in einen Schatten. Dann blitzt helles Licht auf.'};
 D[21]={n:'Finsterfalter',s:22,e:66,w:112,h:'Schlaegt mit vier Schattenfluegeln.',t:'Laesst eine schwarze Sonne aufgehen. Sie saugt an und platzt.'};
 M[21]=({um,hau,stoss,halt,ton,zieh,vorne,heil,da})=>({z:17,tu:(a,t)=>{const p=vorne(a,42);if(t===18)ton('magic');if(t>=18&&t<34)for(const m of um(a,56,...p)){zieh(m,p[0],p[1],.12);halt(m,6)}if(t===36){ton('heavy');for(const m of um(a,44,...p)){hau(a,m,2.5);halt(m,34)}}},
  z3:21,tu3:(a,t,o)=>{const p=vorne(a,50);if(t===4)ton('charge');if(t===22)ton('magic');if(t>=22&&t<48){for(const m of um(a,76,...p)){zieh(m,p[0],p[1],.13);halt(m,6)}if((t-22)%6===0)for(const m of um(a,40,...p))hau(a,m,.5)}
   if(t===50){ton('heavy');let n=0;for(const m of um(a,64,...p)){hau(a,m,2.8);halt(m,36);stoss(m,Math.atan2((m.y-p[1])*YS,m.x-p[0]),6);n++}if(n){heil(a,.1);heil(o,.02*Math.min(3,n))}}}});

 // 22 ZORNAK: ein Drache, der noch im Ei steckt. Erst spuckt er Feuer, dann verbrennt er im Flug eine ganze Bahn
 S[22]={a:'Drachenei',n:'Jungdrache',s:18,e:52,w:78,h:'Beisst aus dem Ei heraus zu.',h2:'Schlaegt mit den Krallen zu.',t:'Speit einen langen Feuerstrahl. Getroffene Monster brennen.'};
 D[22]={n:'Kronendrache',s:22,e:66,w:118,h:'Schlaegt mit den Goldkrallen zu.',t:'Steigt auf und verbrennt eine ganze Bahn. Dann landet er hart.'};
 M[22]=({um,hau,stoss,halt,richt,ton,keil,welle,da})=>({z:16,tu:(a,t)=>{if(t===6)ton('roar');if(t>=18&&t<=36&&(t-18)%6===0){if(t===18)ton('charge');for(const m of keil(a,84,.42)){hau(a,m,.95);if(da(m)){brand(a,m,2);stoss(m,a.aim,1.4)}}}},
  z3:21,tu3:(a,t)=>{if(t===6)ton('dash');if(t===20)ton('roar');welle(a,t,22,46,4.4,27,m=>{hau(a,m,3);halt(m,14);if(da(m))brand(a,m,3,220);stoss(m,a.aim,2)});if(t===54){ton('heavy');for(const m of um(a,50)){hau(a,m,2);halt(m,34);stoss(m,richt(a,m),5)}}}});
})();
