// Fallen Thrones - SURVIVAL: SPEZIALATTACKEN DER ZWEITEN UND DRITTEN KUMPAN-FORM. Nur Regeln und Texte. Figuren: begleiter_figuren2.js, Bilder: effekte3d_kumpan.js, Aufruf je Bild: tier() in survival_waren.js
// =====================================================================================
// Wer BEGLEITER zum zweiten Mal kauft, dessen Kumpan wird zur zweiten Form (Art kpNb). Sie beisst wie bisher und setzt dazu alle PAUSE Bilder ihre Spezialattacke ein, wenn ein Monster nah genug ist.
// SPEZ[Held]: a Name der ersten Form, n Name der zweiten, s = Bild des Treffers, e = Ende, w = so nah muss ein Monster sein, stark = nimmt das staerkste statt des naechsten, h/t = Texte der Heldenwahl (Hauptangriff, Spezialattacke).
// Die Zeiten s und e gehoeren zu den Bewegungen (Spur special in begleiter_figuren2.js): wer hier aendert, muss dort mitziehen.
// DRITTE FORM (Art kpNc, dritter Kauf): eigene Liste SPEZ3 mit n s e w stark h t, eigene Regeln TU3, Bewegungen in begleiter_figuren3.js, Bilder in effekte3d_kumpan3.js. spez(Held, Art) gibt die passende Zeile.
// KRAFT = Staerke je Form (Leben und Biss, mal Grundwert in WAREN.TIER): die einzige Stelle dafuer. Startwerte, nicht getestet
// =====================================================================================
const KUMPAN=(()=>{
 const PAUSE=360,KRAFT=[0,1,2,2.8],YS=K3D.YS,cos=Math.cos,sin=Math.sin,PI=Math.PI;
 const SPEZ=[   // h Text Hauptangriff, h2 derselbe fuer die zweite Form (nur wenn anders), t Text Spezialattacke
  {a:'Topfhelm',n:'Glutritter',s:18,e:40,w:52,h:'Rammt Monster mit dem Helm.',h2:'Schlaegt mit dem Schwert zu.',t:'Schwingt sein gluehendes Schwert. Getroffene Monster brennen.'},
  {a:'Buddel',n:'Bohrmaul',s:19,e:58,w:80,h:'Kratzt mit den Grabkrallen.',h2:'Sticht mit dem Bohrer zu.',t:'Bohrt sich in gerader Linie durch alle Monster.'},
  {a:'Hoernchen',n:'Sturmhorn',s:19,e:56,w:92,stark:1,h:'Stoesst mit den Hoernern zu.',t:'Stuermt los und spiesst das staerkste Monster auf.'},
  {a:'Klingenkatze',n:'Zwillingsklinge',s:19,e:44,w:96,h:'Schlaegt mit der Klinge am Schwanz.',h2:'Schlaegt mit beiden Schwanzklingen.',t:'Verschwindet und schlaegt zweimal von hinten zu.'},
  {a:'Fenriskind',n:'Frostlaeufer',s:19,e:60,w:104,h:'Springt vor und beisst zu.',t:'Jagt durch die Monster und bremst sie mit Frost.'},
  {a:'Totenkitz',n:'Geistersprung',s:17,e:50,w:88,h:'Stoesst mit dem Geweih zu.',t:'Springt durch Monster hindurch und heilt dich.'},
  {a:'Saerglein',n:'Sargschlund',s:16,e:56,w:84,h:'Schnappt mit dem Deckel zu.',t:'Zieht bis zu drei Monster heran und beisst zu.'},
  {a:'Aurelino',n:'Sturzgreif',s:22,e:46,w:120,stark:1,h:'Hackt mit dem Schnabel.',t:'Stuerzt sich von oben auf das staerkste Monster.'},
  {a:'Funkenigel',n:'Blitzfaenger',s:18,e:48,w:84,h:'Rollt sich ein und sticht.',h2:'Stoesst mit dem Kopf zu.',t:'Laedt sich auf. Blitze treffen bis zu sechs Monster.'},
  {a:'Farnhoernchen',n:'Borkenwache',s:20,e:46,w:42,h:'Schlaegt mit der Eichel zu.',h2:'Schlaegt mit der Holzkeule zu.',t:'Schlaegt auf den Boden. Wurzeln halten Monster fest.'},
  {a:'Windhase',n:'Wirbelklinge',s:18,e:52,w:50,h:'Tritt mit beiden Beinen zu.',h2:'Schlaegt mit der Sichel zu.',t:'Dreht sich und zieht Monster in den Wirbel.'},
  {a:'Frischling',n:'Sturmkeiler',s:17,e:58,w:92,h:'Rammt mit dem Knochenhelm.',h2:'Stoesst mit den Hauern zu.',t:'Rennt eine Linie frei und wirft Monster hoch.'},
  {a:'Kuerbisknirps',n:'Kuerbisschlund',s:17,e:54,w:34,h:'Schiesst mit der Schleuder.',h2:'Beisst mit dem Kuerbismaul zu.',t:'Beisst zu und verschluckt kleine Monster ganz.'},
  {a:'Kettenkerl',n:'Kerkermeister',s:18,e:48,w:46,h:'Schwingt seine Eisenkugel.',t:'Die Eisenkugel fegt im Kreis und wirft alles weg.'},
  {a:'Flicki',n:'Schattenarm',s:16,e:50,w:66,h:'Schlaegt mit dem Schattenarm.',t:'Packt ein Monster und schleudert es weg.'},
  {a:'Jadeloewe',n:'Bannerloewe',s:18,e:46,w:74,h:'Beisst kraeftig zu.',t:'Bruellt. Du und Freunde machen kurz mehr Schaden.'},
  {a:'Hermelin',n:'Kronjaeger',s:21,e:50,w:96,stark:1,h:'Springt hoch und beisst zu.',h2:'Schnellt vor und beisst zu.',t:'Springt zum staerksten Monster und beisst sich fest.'}];

 const SPEZ3=[],MEHR={};   // dritte Form, Eintraege unten. MEHR: weitere Helden aus eigenen Dateien (begleiter_n6_regeln.js)
 SPEZ3[0]={n:'Glutkoenig',s:20,e:54,w:92,h:'Schlaegt mit dem Riesenschwert zu.',t:'Rammt sein Schwert in den Boden. Eine Feuerwalze rollt nach vorn.'};
 SPEZ3[1]={n:'Stollenriese',s:19,e:60,w:100,h:'Sticht mit dem Riesenbohrer zu.',t:'Bohrt mit beiden Armen eine Gasse frei. Am Ende reisst er den Boden auf.'};
 SPEZ3[2]={n:'Hornkoenig',s:22,e:56,w:92,h:'Stoesst mit fuenf Hoernern zu.',t:'Stampft auf. Vier Reihen Hoerner aus Stein brechen aus dem Boden.'};
 SPEZ3[3]={n:'Neunklinge',s:14,e:58,w:110,h:'Schlaegt mit neun Klingen zugleich.',t:'Springt durch den Schatten zu vier Monstern. Dann dreht er alle Klingen.'};
 SPEZ3[4]={n:'Doppelwolf',s:20,e:60,w:96,h:'Beisst mit beiden Maeulern zu.',t:'Springt los. Beide Koepfe packen je ein Monster und frieren es ein.'};
 SPEZ3[5]={n:'Nebelhirsch',s:18,e:60,w:104,h:'Stoesst mit dem Geweih zu.',t:'Wird zu Nebel und zieht durch alle Monster. Jeder Treffer heilt dich.'};
 SPEZ3[7]={n:'Zwillingsgreif',s:22,e:62,w:125,stark:1,h:'Hackt mit beiden Schnaebeln.',t:'Steigt auf und stuerzt sich nacheinander auf zwei Monster.'};
 SPEZ3[8]={n:'Sturmhammer',s:22,e:60,w:92,h:'Schlaegt mit dem Blitzhammer zu.',t:'Schlaegt auf den Boden. Fuenf Blitze laufen durch die Monster.'};
 SPEZ3[9]={n:'Waldhueter',s:22,e:60,w:80,h:'Schlaegt mit der Wurzelfaust zu.',t:'Laesst einen Riesenbaum wachsen. Er haelt Monster fest und heilt dich.'};
 SPEZ3[10]={n:'Sturmsense',s:20,e:60,w:100,h:'Schlaegt mit der Doppelsense zu.',t:'Schickt einen Wirbelsturm los, der Monster einsaugt und mitreisst.'};
 SPEZ3[13]={n:'Kettenkoenig',s:20,e:58,w:96,h:'Schwingt seine Riesenkugel.',t:'Fesselt bis zu sechs Monster, zieht sie heran und zerschmettert sie.'};
 SPEZ3[14]={n:'Nadelkoenigin',s:24,e:58,w:108,h:'Sticht mit der langen Nadel zu.',t:'Schiesst alle Nadeln auf einmal ab und reisst sie am Faden zurueck.'};
 SPEZ3[15]={n:'Loewengeneral',s:22,e:62,w:96,h:'Schlaegt mit der Hellebarde zu.',t:'Schlaegt mit der Hellebarde einen weiten Bogen und stoesst alle weg.'};
 SPEZ3[16]={n:'Kronwache',s:23,e:60,w:112,h:'Schlaegt mit dem Zepter zu.',t:'Hebt das Zepter. Ein Lichtstrahl trifft alle Monster ringsum.'};
 SPEZ3[6]={n:'Gruftfuerst',s:18,e:60,w:90,h:'Beisst mit dem Sargdeckel zu.',t:'Laesst einen Schwarm Fledermaeuse los. Jeder Biss heilt dich.'};
 SPEZ3[11]={n:'Kriegskeiler',s:24,e:56,w:96,h:'Rammt mit den Hauern.',t:'Springt hoch und stampft dreimal, jede Welle ist groesser.'};
 SPEZ3[12]={n:'Kuerbiskoenig',s:22,e:62,w:100,h:'Beisst mit dem Kuerbismaul zu.',t:'Wirft vier Kuerbisbomben, die gross explodieren.'};
 const stufe=kd=>kd&&kd.slice(-1)==='c'?3:kd&&kd.slice(-1)==='b'?2:1,nr=ci=>typeof HELDEN6!=='undefined'&&HELDEN6.ist(ci)&&!SPEZ[ci]?CHARS[ci].basis:ci,spez=(ci,kd)=>stufe(kd)>2?SPEZ3[nr(ci)]:SPEZ[nr(ci)];   // nr: wessen Thronling gilt. Neue Helden ohne eigenen nehmen den ihres Grundhelden

 // H = Werkzeug aus survival_waren.js: ab Abstand, hz Hoehe, lebend Monster, kraft Wellenfaktor, zeig Effekt
 function regeln({ab,hz,lebend,kraft,zeig}){
  const frei=(x,y,z)=>!!Wv.kp||SURV.frei(x,y,z),held=o=>Wv.P[o];
  // ziel: Blick fest in Richtung w. tx/ty = Punkt weit voraus, daraus liest der Gast die Richtung
  const blick=(a,w)=>{a.aim=w;a.mv=1;a.tx=Math.round(a.x+cos(w)*400);a.ty=Math.round(a.y+sin(w)*400/YS);a.f=cos(w)<0?-1:1},richt=(a,m)=>Math.atan2((m.y-a.y)*YS,m.x-a.x);
  const geh=(a,v,w=a.aim)=>{a.x+=cos(w)*v;a.y+=sin(w)*v/YS};
  // f = Schaden in Bissen der eigenen Form (15 je Biss mal KRAFT)
  const hau=(a,m,f)=>hitArena({x:a.x,y:a.y,z:a.z,o:a.o,st:{},t:'bau',bau:1},m,15*KRAFT[stufe(a.kind)]*f*kraft(),{chain:true,sx:a.x,sy:a.y,kb:0});
  const um=(a,R,x=a.x,y=a.y)=>lebend().filter(m=>m.act!=='rise'&&Math.hypot(m.x-x,(m.y-y)*YS)<R+(m.r||9)&&Math.abs(hz(m)-a.z)<=22);
  const diff=(a,b)=>Math.abs(Math.atan2(sin(a-b),cos(a-b))),keil=(a,R,w)=>um(a,R).filter(m=>ab(a,m)<14||diff(richt(a,m),a.aim)<w);
  const stoss=(m,w,k)=>{if(m.boss)return;const q=m.el?k*.5:k;m.kvx=cos(w)*q;m.kvy=sin(w)*q/YS},halt=(m,n)=>{m.stun=Math.max(m.stun|0,m.boss?n>>2:m.el?n>>1:n)};
  const zieh=(m,x,y,k)=>{if(m.boss)return;const q=m.el?k*.5:k,X=m.x+(x-m.x)*q,Y=m.y+(y-m.y)*q;if(frei(X,Y,hz(m))){m.x=X;m.y=Y}};
  const heil=(p,n)=>{if(p&&!p.down&&p.hp<p.maxhp)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*n)},ton=s=>ev({k:'sfx',s}),da=m=>m&&m.act!=='die'&&m.hp>0;
  const wert=m=>(m.boss?1e6:0)+(m.el?1e5:0)+m.hp;
  // Sturm: v je Bild, jedes Monster im Weg einmal (oder alle n Bilder). Ist vorn keins mehr, bremst er, statt weit vorbei zu rennen
  const bahn=(a,v,R,fn,n=99)=>{if(a.hs.size&&!um(a,72).some(m=>!a.hs.has(m)&&diff(richt(a,m),a.aim)<1))v*=.3;geh(a,v);for(const m of um(a,R)){const t=a.hs.get(m);if(t!==undefined&&a.at-t<n)continue;a.hs.set(m,a.at);fn(m)}};
  const seite=(a,m)=>a.aim+(sin(richt(a,m)-a.aim)<0?-1:1)*1.1;
  // Sprung zu einem Ort: von Bild t0 bis t1, der Weg wird je Bild gleich lang
  const flug=(a,t,t0,t1,R)=>{const m=a.zk;if(t===t0){const w=da(m)?richt(a,m):a.aim,d=da(m)?Math.max(0,ab(a,m)-R-(m.r||9)):40;blick(a,w);a.fv=d/(t1-t0)}if(t>=t0&&t<t1)geh(a,a.fv||0)};
  const ZIEL=[17,17,17,12,17,15,14,8,14,18,14,15,15,14,14,14,12];   // bis zu diesem Bild dreht er sich noch mit dem Ziel mit

  const TU=[
   (a,t)=>{if(t===18){ton('heavy');for(const m of keil(a,60,1.15)){hau(a,m,1.9);if(da(m)){m.brT=180;m.brS=a.o;m.brN=2;stoss(m,a.aim,2.5)}}}},
   (a,t)=>{if(t===19)ton('dash');if(t>=19&&t<37)bahn(a,4.6,16,m=>{hau(a,m,.75);stoss(m,seite(a,m),2)},6);if(t===49){ton('heavy');for(const m of um(a,32)){hau(a,m,1.1);halt(m,24)}}},
   (a,t)=>{if(t===19)ton('dash');if(t>=19&&t<37){const z=a.zk;if(!(da(z)&&ab(a,z)<20+(z.r||9))||a.hs.size<1)bahn(a,5.2,16,m=>{hau(a,m,m===z?1:1.2);if(m!==z)stoss(m,seite(a,m),5)});else if(da(z))zieh(z,a.x+cos(a.aim)*22,a.y+sin(a.aim)*22/YS,.6)}
    if(t===41){ton('heavy');const z=da(a.zk)&&ab(a,a.zk)<46?a.zk:null;for(const m of um(a,30))if(m===z||a.hs.has(m)){hau(a,m,m===z?2.3:.8);stoss(m,a.aim,m===z?6:3);halt(m,40)}}},
   (a,t)=>{const m=a.zk;if(t===14&&da(m)){const w=richt(a,m);for(const d of[w,w+.7,w-.7,w+1.4,w-1.4,w+2.2,w-2.2,w+PI]){const R=(m.r||9)+13,x=m.x+cos(d)*R,y=m.y+sin(d)*R/YS;if(frei(x,y,a.z)&&(Wv.kp||Math.abs(K3D.hAt(x,y)-hz(m))<=8)){a.x=x;a.y=y;break}}blick(a,richt(a,m));ton('dash')}
    if(t===19||t===28){ton('swing');for(const q of keil(a,30,1.2))hau(a,q,t===19?1.5:1.9)}},
   (a,t)=>{if(t===5)ton('roar');if(t>=19&&t<37)bahn(a,5.2,17,m=>{hau(a,m,.9);if(da(m)){m.slow=Math.max(m.slow||0,m.boss?60:150);if(!m.boss)m.frz=Math.max(m.frz||0,m.el?14:30)}});
    if(t===38){let b=null,bd=54;for(const m of um(a,54)){const d=ab(a,m);if(d<bd){bd=d;b=m}}a.zk=b;if(b)blick(a,richt(a,b))}if(t>38&&t<46&&da(a.zk)&&ab(a,a.zk)>14+(a.zk.r||9))geh(a,3.4);
    if(t===46){ton('freeze');for(const m of keil(a,30,1.2)){hau(a,m,1.9);m.slow=Math.max(m.slow||0,m.boss?60:120)}}},
   (a,t,o)=>{if(t===17)ton('magic');if(t>=17&&t<35)bahn(a,4.8,17,m=>{hau(a,m,1.5);heil(a,.05);if((a.sg=(a.sg|0)+1)<=4)heil(o,.02)})},
   (a,t)=>{const X=a.x+cos(a.aim)*20,Y=a.y+sin(a.aim)*20/YS;if(t===16){ton('swing');a.fang=keil(a,88,.75).sort((p,q)=>ab(a,p)-ab(a,q)).slice(0,3)}
    if(t>=16&&t<31&&a.fang)for(const m of a.fang)if(da(m)){halt(m,8);zieh(m,X,Y,.2)}if(t===31){ton('heavy');for(const m of um(a,24,X,Y)){hau(a,m,2);halt(m,14)}}},
   (a,t)=>{if(t===6)ton('dash');flug(a,t,10,22,6);if(t===22){ton('heavy');for(const m of um(a,38)){hau(a,m,m===a.zk?2.8:1.1);halt(m,34);if(m!==a.zk)stoss(m,richt(a,m),4)}}},
   (a,t)=>{if(t===4)ton('charge');if(t===18){a.fang=um(a,108).sort((p,q)=>ab(a,p)-ab(a,q)).slice(0,6);ton('zap')}if(t>=18&&(t-18)%3===0&&a.fang){const m=a.fang[(t-18)/3];if(da(m)){hau(a,m,1.6);halt(m,18);if(t>18)ton('zap')}}},
   (a,t)=>{if(t===20){ton('heavy');for(const m of um(a,56)){hau(a,m,1.7);halt(m,m.boss?72:75)}}},
   (a,t)=>{if(t===18)ton('swing');if(t>=18&&t<=34){for(const m of um(a,78))zieh(m,a.x,a.y,ab(a,m)>18?.07:0);if((t-18)%4===0)for(const m of um(a,36)){hau(a,m,.55);halt(m,6)}if(t===26)ton('swing');if(t===34)for(const m of um(a,40))stoss(m,richt(a,m),3)}},
   (a,t)=>{if(t===17)ton('dash');if(t>=17&&t<35)bahn(a,5.2,18,m=>{hau(a,m,1.1);stoss(m,a.aim,4.6)});if(t===42){ton('heavy');for(const m of um(a,46)){hau(a,m,1.1);halt(m,44);stoss(m,a.aim,2)}}},
   (a,t,o)=>{if(t===17){ton('heavy');const m=da(a.zk)&&ab(a,a.zk)<34+(a.zk.r||9)?a.zk:keil(a,34,1.2)[0];if(!m)return;const klein=!m.boss&&!m.el&&m.hp<30*7*kraft();a.satt=klein;hau(a,m,klein?Math.max(3,m.hp/(30*kraft())*1.6):3)}if(t===36){heil(a,a.satt?.2:.08);heil(o,a.satt?.05:.02)}},
   (a,t)=>{if(t===18)ton('swing');if(t>=18&&t<=27){const w=a.aim+1.57-(t-18)/9*6.6;for(const m of um(a,58))if(!a.hs.has(m)&&(ab(a,m)<16||diff(richt(a,m),w)<.55)){a.hs.set(m,t);hau(a,m,1.8);stoss(m,richt(a,m),7);halt(m,20)}if(t===22)ton('heavy')}},
   (a,t)=>{if(t===16){ton('swing');const m=keil(a,72,.9).sort((p,q)=>ab(a,p)-ab(a,q))[0];a.zk=m||null;if(m){hau(a,m,.8);blick(a,richt(a,m))}}const m=a.zk;if(t>16&&t<31&&da(m)){halt(m,8);zieh(m,a.x+cos(a.aim)*30,a.y+sin(a.aim)*30/YS,.25)}
    if(t===31){ton('heavy');const X=a.x+cos(a.aim)*30,Y=a.y+sin(a.aim)*30/YS;for(const q of um(a,28,X,Y)){hau(a,q,q===m?2.2:1.2);stoss(q,q===m?a.aim:richt(a,q),q===m?10:4);halt(q,34)}}},
   (a,t,o)=>{if(t===18){ton('roar');for(const m of um(a,84)){hau(a,m,.8);stoss(m,richt(a,m),5);halt(m,24)}for(const p of Wv.P)if(p&&!p.down&&!p.gone&&(p===o||p.team===o.team)&&ab(a,p)<150)p.muT=240}},
   (a,t)=>{flug(a,t,12,21,4);if(t===12)ton('dash');const m=a.zk;if(t===21||t===26||t===31){ton('heavy');const L=da(m)&&ab(a,m)<34+(m.r||9)?[m]:t===21?keil(a,30,1.2).slice(0,1):[];for(const q of L){hau(a,q,t===21?2:.7);halt(q,30)}}}];

  // ---------------------------------------------------------- DRITTE FORM: ZIEL3 wie ZIEL, TU3 wie TU
  // welle: laeuft von Bild t0 bis t1 vor dem Tier her, k Punkte je Bild, trifft jedes Monster einmal. br = halbe Breite
  const welle=(a,t,t0,t1,k,br,fn,d0=14)=>{if(t<t0||t>t1)return;const d=d0+(t-t0)*k,C=cos(a.aim),I=sin(a.aim);for(const m of um(a,d+k+20)){if(a.hs.has(m))continue;const x=m.x-a.x,y=(m.y-a.y)*YS,v=x*C+y*I,q=Math.abs(y*C-x*I);if(v>d-k*2-(m.r||9)&&v<d+k+(m.r||9)*.5&&q<br+(m.r||9)*.6){a.hs.set(m,t);fn(m,d)}}};
  const ZIEL3=[],TU3=[];
  ZIEL3[0]=19;TU3[0]=(a,t)=>{if(t===20){ton('heavy');for(const m of keil(a,34,1.1)){a.hs.set(m,t);hau(a,m,2.1);if(da(m)){m.brT=180;m.brS=a.o;m.brN=3;stoss(m,a.aim,3)}}}if(t===24)ton('dash');welle(a,t,22,36,7,20,m=>{hau(a,m,1.7);if(da(m)){m.brT=210;m.brS=a.o;m.brN=3;stoss(m,a.aim,3.4);halt(m,16)}})};

  // hin: Schattensprung direkt neben ein Monster, auf der Seite des Tiers beginnend
  const hin=(a,m,w=richt(a,m)+PI)=>{for(const d of[w,w+.7,w-.7,w+1.4,w-1.4,w+2.2,w-2.2,w+PI]){const R=(m.r||9)+13,x=m.x+cos(d)*R,y=m.y+sin(d)*R/YS;if(frei(x,y,a.z)&&(Wv.kp||Math.abs(K3D.hAt(x,y)-hz(m))<=8)){a.x=x;a.y=y;break}}blick(a,richt(a,m))};
  ZIEL3[1]=17;TU3[1]=(a,t)=>{if(t===19||t===31)ton('dash');if(t>=19&&t<43)bahn(a,4.4,22,m=>{hau(a,m,.7);stoss(m,seite(a,m),2.4);halt(m,8)},6);if(t===48){ton('heavy');for(const m of um(a,48,...vorne(a,14))){hau(a,m,2.4);halt(m,36);stoss(m,a.aim,4)}}};
  ZIEL3[2]=20;TU3[2]=(a,t)=>{if(t===8)ton('roar');if(t===22){ton('heavy');for(const m of um(a,30)){a.hs.set(m,t);hau(a,m,1.8);halt(m,30)}}const i=(t-24)/4;if(i>=0&&i<4&&i===(i|0)){const d=28+i*22;if(i%2===0)ton('heavy');for(const m of keil(a,d+12,.62))if(!a.hs.has(m)&&ab(a,m)>d-15-(m.r||9)){a.hs.set(m,t);hau(a,m,2.4);halt(m,36);stoss(m,a.aim,2)}}};
  ZIEL3[3]=0;TU3[3]=(a,t,o)=>{const i=(t-14)/8;if(i>=0&&i<4&&i===(i|0)){const L=um(a,110).filter(m=>da(m)&&ab(o,m)<170).sort((p,q)=>(a.hs.has(p)-a.hs.has(q))||ab(a,p)-ab(a,q)),m=i===0&&da(a.zk)?a.zk:L[0];if(m){hin(a,m,richt(a,m)+(i%2?0:PI));a.hs.set(m,t);ton('swing');for(const q of keil(a,30,1.2))hau(a,q,q===m?1.7:.8)}}if(t===46){ton('heavy');for(const m of um(a,42)){hau(a,m,1.8);stoss(m,richt(a,m),4)}}};
  // zwei Opfer: das Ziel und das naechste daneben. Ist nur eins da, beissen beide Koepfe dasselbe
  ZIEL3[4]=18;TU3[4]=(a,t)=>{if(t===5)ton('roar');if(t===12)ton('dash');flug(a,t,12,20,8);const kalt=(m,n)=>{if(!da(m))return;m.slow=Math.max(m.slow||0,m.boss?60:150);if(!m.boss)m.frz=Math.max(m.frz||0,m.el?n>>1:n)};
   if(t===20){ton('heavy');const L=um(a,46).filter(m=>m===a.zk||diff(richt(a,m),a.aim)<1.7).sort((p,q)=>(q===a.zk)-(p===a.zk)||ab(a,p)-ab(a,q)).slice(0,2);a.fang=L;for(const m of L){hau(a,m,L.length>1?2.4:3.4);halt(m,12);kalt(m,30)}}
   if(t>20&&t<41&&a.fang)a.fang.forEach((m,i)=>{if(!da(m))return;halt(m,6);const w=a.aim+(a.fang.length>1?(i?.45:-.45):0);zieh(m,a.x+cos(w)*24,a.y+sin(w)*24/YS,.2);if(t===28||t===36){hau(a,m,a.fang.length>1?.7:1);if(i===0)ton('swing')}});
   if(t===46){ton('freeze');for(const m of um(a,54)){hau(a,m,1.9);kalt(m,34);stoss(m,richt(a,m),3)}}};
  // Nebel: alle 9 Bilder dreht er sich zum naechsten Monster, das er noch nicht getroffen hat
  ZIEL3[5]=17;TU3[5]=(a,t,o)=>{if(t===18)ton('magic');if(t>=18&&t<46){if((t-18)%9===0&&t>18){const L=um(a,120).filter(m=>da(m)&&!a.hs.has(m)&&ab(o,m)<170).sort((p,q)=>ab(a,p)-ab(a,q));if(L[0]){blick(a,richt(a,L[0]));ton('dash')}}
    bahn(a,5.6,20,m=>{hau(a,m,2.3);halt(m,14);if(da(m))m.slow=Math.max(m.slow||0,m.boss?50:120);heil(a,.05);if((a.sg=(a.sg|0)+1)<=6)heil(o,.018)})}
   if(t===49){ton('heavy');for(const m of um(a,56)){hau(a,m,1.8);stoss(m,richt(a,m),5);halt(m,20)}}};
  // zwei Sturzfluege: erst das staerkste Monster, dann das staerkste andere in der Naehe (oder dasselbe noch einmal)
  ZIEL3[7]=41;TU3[7]=(a,t,o)=>{if(t===6||t===28)ton('dash');flug(a,t,10,22,6);if(t===28){const L=um(a,130).filter(m=>da(m)&&ab(o,m)<180).sort((p,q)=>(p===a.zk)-(q===a.zk)||wert(q)-wert(p));a.zk=L[0]||null;if(a.zk)blick(a,richt(a,a.zk))}flug(a,t,31,42,6);
   if(t===22||t===42){ton('heavy');for(const m of um(a,42)){hau(a,m,m===a.zk?3.1:1.4);halt(m,34);if(m!==a.zk)stoss(m,richt(a,m),4)}}};
  // fuenf Blitze laufen von Bild 24 bis 42 im Faecher los (Winkel und Tempo auch in E[8]), bei 48 schlaegt es in alle Getroffenen noch einmal ein
  ZIEL3[8]=21;TU3[8]=(a,t)=>{if(t===4)ton('charge');if(t===22){ton('heavy');for(const m of um(a,36,...vorne(a,24))){a.hs.set(m,t);hau(a,m,2.7);halt(m,30);stoss(m,a.aim,2)}}
   if(t>=24&&t<=42){if(t%6===0)ton('zap');const d=26+(t-24)*5;for(let i=-2;i<3;i++){const w=a.aim+i*.42;for(const m of um(a,16,a.x+cos(w)*d,a.y+sin(w)*d/YS))if(!a.hs.has(m)){a.hs.set(m,t);hau(a,m,2.2);halt(m,24)}}}
   if(t===48){ton('zap');for(const m of um(a,140))if(a.hs.has(m)){hau(a,m,1.5);halt(m,14)}}};
  const vorne=(a,d)=>[a.x+cos(a.aim)*d,a.y+sin(a.aim)*d/YS];
  ZIEL3[9]=20;TU3[9]=(a,t,o)=>{if(t===22){ton('heavy');for(const m of um(a,48,...vorne(a,42))){hau(a,m,2);halt(m,m.boss?90:80)}}if(t===34||t===46){ton('magic');let n=0;for(const m of um(a,56,...vorne(a,42))){hau(a,m,1.1);halt(m,24);n++}heil(a,.08);heil(o,n?.03:0)}};
  ZIEL3[10]=19;TU3[10]=(a,t)=>{if(t===20)ton('swing');if(t>=22&&t<=54){const p=vorne(a,18+(t-22)*2.7);for(const m of um(a,40,...p))zieh(m,p[0],p[1],.16);if((t-22)%4===0)for(const m of um(a,26,...p)){hau(a,m,.62);halt(m,8)}if(t===38)ton('swing');if(t===54){ton('heavy');for(const m of um(a,40,...p)){hau(a,m,1);stoss(m,Math.atan2((m.y-p[1])*YS,m.x-p[0]),6);halt(m,16)}}}};
  ZIEL3[13]=18;TU3[13]=(a,t)=>{if(t===20){ton('swing');a.fang=keil(a,104,1).sort((p,q)=>ab(a,p)-ab(a,q)).slice(0,6);for(const m of a.fang)hau(a,m,1)}if(t>=20&&t<36&&a.fang){const p=vorne(a,28);for(const m of a.fang)if(da(m)){halt(m,8);zieh(m,p[0],p[1],.2)}}if(t===40){ton('heavy');for(const m of um(a,38,...vorne(a,28))){hau(a,m,2.6);halt(m,40);stoss(m,richt(a,m),3)}}};
  // sieben Nadeln verteilen sich auf die Monster vorn. Die erste in jedem Ziel trifft voll, jede weitere schwaecher
  ZIEL3[14]=19;TU3[14]=(a,t)=>{if(t===20)ton('swing');if(t===24){ton('heavy');const L=keil(a,116,1.25).sort((p,q)=>ab(a,p)-ab(a,q)).slice(0,7);a.fang=L;for(let i=0;i<7&&L.length;i++){const m=L[i%L.length];if(da(m)){hau(a,m,i<L.length?2.1:.5);halt(m,26)}}}
   if(t>=42&&t<48&&a.fang){if(t===42)ton('swing');for(const m of a.fang)if(da(m)){if(t===42)hau(a,m,1.6);halt(m,10);if(ab(a,m)>30)zieh(m,a.x+cos(a.aim)*20,a.y+sin(a.aim)*20/YS,.1)}}};
  // Bogen von rechts nach links (Bild 22), die Jadewelle laeuft weiter hinaus, dann ein ganzer Kreis (38 und 45) und der Stoss (49)
  ZIEL3[15]=20;TU3[15]=(a,t)=>{if(t===21||t===36)ton('swing');if(t===22){ton('heavy');for(const m of keil(a,66,1.5)){a.hs.set(m,t);hau(a,m,3);halt(m,24);stoss(m,a.aim,4)}}
   if(t>22&&t<=32){const d=62+(t-22)*5;for(const m of keil(a,d,1.1))if(!a.hs.has(m)){a.hs.set(m,t);hau(a,m,1.9);halt(m,16);stoss(m,a.aim,3)}}
   if(t===38||t===45)for(const m of um(a,62)){hau(a,m,.9);halt(m,10)}if(t===49){ton('heavy');for(const m of um(a,66)){hau(a,m,1.3);stoss(m,richt(a,m),7);halt(m,16)}}};
  // der Strahl trifft bis zu neun Monster im Umkreis 115 viermal, bei 46 schlaegt das Licht bei jedem ein
  ZIEL3[16]=21;TU3[16]=(a,t)=>{if(t===4)ton('charge');if(t===23){ton('magic');a.fang=um(a,115).filter(da).sort((p,q)=>ab(a,p)-ab(a,q)).slice(0,9)}
   if(a.fang&&t>=23&&t<=41&&(t-23)%6===0)for(const m of a.fang)if(da(m)){hau(a,m,.75);halt(m,9)}if(a.fang&&t===46){ton('heavy');for(const m of a.fang)if(da(m)){hau(a,m,1.9);halt(m,26)}}};
  ZIEL3[6]=46;TU3[6]=(a,t,o)=>{if(t===18)ton('roar');if(t>=20&&t<=46&&(t-20)%5===0){let n=0;for(const m of keil(a,34+(t-18)*5,.6)){hau(a,m,.8);halt(m,9);n++}if(n){heil(o,.012*Math.min(4,n));heil(a,.03)}}};
  ZIEL3[11]=22;TU3[11]=(a,t)=>{if(t===13)ton('swing');if(t>=14&&t<23&&(!da(a.zk)||ab(a,a.zk)>26))geh(a,4.4);if(t===24||t===30||t===36){const i=(t-24)/6;ton('heavy');for(const m of um(a,40+i*24)){hau(a,m,[2.4,1.3,1.1][i]);halt(m,[26,16,22][i]);stoss(m,richt(a,m),[2,3,6][i])}}};
  // vier Bomben: Abwurf bei 22, 27, 32, 37, Einschlag 13 Bilder spaeter (Orte auch in E[12])
  ZIEL3[12]=21;TU3[12]=(a,t)=>{const i=(t-35)/5;if((t-22)%5===0&&t<=37)ton('swing');if(i===0||i===1||i===2||i===3){const[d,s]=[[42,-14],[62,16],[80,-12],[98,12]][i],x=a.x+cos(a.aim)*d-sin(a.aim)*s,y=a.y+(sin(a.aim)*d+cos(a.aim)*s)/YS;ton('heavy');for(const m of um(a,38,x,y)){hau(a,m,1.7);halt(m,18);stoss(m,Math.atan2((m.y-y)*YS,m.x-x),4)}}};
  for(const ci in MEHR){const e=MEHR[ci]({ab,um,keil,hau,stoss,halt,zieh,heil,ton,da,wert,bahn,seite,flug,geh,blick,richt,diff,welle,vorne,hin});ZIEL[ci]=e.z;TU[ci]=e.tu;ZIEL3[ci]=e.z3;TU3[ci]=e.tu3}
  // Beginn: wahr, wenn ein Monster nah genug ist. m = Ziel, das der Kumpan gerade verfolgt
  function start(a,o,m){const ci=nr(o.ci),Z=spez(ci,a.kind);let z=m;if(Z.stark){for(const q of um(a,Z.w))if(!z||ab(a,z)>Z.w||wert(q)>wert(z))z=q}
   if(!z||ab(a,z)>Z.w+(z.r||9)*.5||Math.abs(hz(z)-a.z)>18)return false;
   a.act='special';a.at=0;a.sk=PAUSE;a.zk=z;a.hs=new Map();a.fang=null;a.sg=0;a.fv=0;a.satt=false;a.hx=undefined;blick(a,richt(a,z));zeig(o,(stufe(a.kind)>2?'wl':'wk')+ci,a.x,a.y,Z.w,Math.round(a.aim*100)/100,true);return true}
  // Ein Bild der Attacke. false = vorbei
  function schritt(a,o){const ci=nr(o.ci),d3=stufe(a.kind)>2,Z=spez(ci,a.kind),t=a.at;if(t<=(d3?ZIEL3:ZIEL)[ci]&&da(a.zk)&&(d3||ci!==3))blick(a,richt(a,a.zk));(d3?TU3:TU)[ci](a,t,o);if(t<Z.e)return true;a.zk=a.fang=a.hs=null;return false}
  return{start,schritt,blick,richt}}
 return{PAUSE,KRAFT,SPEZ,SPEZ3,MEHR,nr,spez,stufe,regeln}})();
