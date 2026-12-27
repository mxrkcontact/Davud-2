// Fallen Thrones - RUHE: Wellen ohne Textflut. Im Kampf stehen nur Welle, Gegner, Boss und der Kasten unten.
// Karten, Kombinationen, Waren, Schaden und alle Hinweise auf Neues zeigt die Pause (und das Pausenmenue). Nur Bild, nie Spielregel.
const RUHE=(()=>{
 const wellen=()=>scene==='waves'&&!!Wv&&!Wv.arena,kampf=()=>wellen()&&Wv.phase!=='break';
 // ---------------------------------------------------------- NEU IN DER NAECHSTEN WELLE: jedes Geraet weiss das aus Welt und Nummer, online muss nichts gesendet werden
 const ROT={heil:'Heilt andere. Triff ihn zuerst!',schuss:'Schiesst von weitem. Lauf hin!',bombe:'Platzt bei dir. Schnell weg!',jagd:'Sehr schnell. Springt dich an.',schild:'Haelt viel aus und schuetzt andere.'};
 let mk='',ML=[];
 function neues(V,n=V.wave+1){const w=V.world||0,k=w+'|'+n;if(mk===k)return ML;mk=k;const L=[];
  if(n===2||n<20&&n%5===1&&n>1){const e=RGEF.R[w][REISE.raum(n)];L.push({a:'raum',n:e.n,d:e.d.split('.')[0]+'.',c:'#ffc850'})}
  L.push(...WELTK.hinweise(w,n));
  if(n>1&&n%5)for(const T of Object.values(MT))if(T.cost&&!T.boss&&(T.w||0)===w&&T.from===n)L.push({a:'mob',t:T,n:T.n.toUpperCase(),d:ROT[T.ro]||(T.aoe?'Trifft alles um sich herum.':T.cost>=3.5?'Gross und stark. Weich aus!':'Kaempft aus der Naehe.'),c:ROLC[T.ro]||'#ffffff'});
  EIG.E.forEach((e,i)=>{if(e&&e.ab===n)L.push({a:'eig',i,n:e.n,d:e.d,c:e.c})});
  if(n===3)L.push({a:'elite',n:'ELITE',d:'Goldene Gegner: stark, aber viel Gold.',c:'#ffd040'});
  return ML=L.slice(0,3)}
 function bild(o,x,y){if(o.a==='eig')EIG.marke(o.i,x,y,1.05);
  else if(o.a==='elite')drawCrown(x,y,1.1);
  else if(o.a==='raum'){poly(ctx,[{x,y:y-9},{x:x+10,y:y+8},{x:x-10,y:y+8}],'#ffb228');ctx.fillStyle='#1a1004';ctx.fillRect(x-1.1,y-3.5,2.2,6);ctx.fillRect(x-1.1,y+4,2.2,2.2)}
  else{circ(ctx,x,y,9.5,'rgba(0,0,0,.45)');const T=o.t,k=Math.min(.5,17/T.h);ctx.save();ctx.beginPath();ctx.arc(x,y,9.5,0,7);ctx.clip();ctx.translate(x,y+T.h*k*.5);ctx.scale(k,k);try{drawMon({t:T.k,x:0,y:0,f:-1,act:'walk',at:20,hp:1,maxhp:1,id:0,frz:0,ps:null,zg:0})}catch(e){}ctx.restore();ctx.strokeStyle=o.c;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,9.5,0,7);ctx.stroke()}}
 // Tafeln unter NAECHSTE WELLE. Am iPhone stehen die Bau-Knoepfe wegen der Kamera-Aussparung weiter links: solange BAUEN offen ist, macht die dritte Tafel ihnen Platz
 function hinweise(V,x,y,w){const L=neues(V);if(!L.length)return y;if(TOUCH.on)w-=24;L.forEach((o,i)=>{if(i>1&&TOUCH.on&&BM.open&&KNOPFX())return;const Y=y+i*27;ctx.fillStyle='rgba(4,10,20,.88)';ctx.fillRect(x,Y,w,25);ctx.fillStyle=o.c;ctx.fillRect(x,Y,2,25);bild(o,x+15,Y+12.5);ANZ.zeile('NEU: '+o.n,x+29,Y+4,w-33,o.c,'left');ANZ.zeile(o.d,x+29,Y+14,w-33,'#e8f0f4','left')});return y+L.length*27}

 // ---------------------------------------------------------- WAS ICH HABE: Karten, Kombinationen, Waren
 const karten=p=>UPG.filter(U=>p.stk&&p.stk[U.k]);
 const kreis=(U,x,y,r=5.5)=>{circ(ctx,x,y,r,shade(U.c,-.5));circ(ctx,x,y,r-1,U.c);txt(U.sym.slice(0,1),x+.5,y-3,6,'#081018','center',null)};
 function kombis(p,x,y,n){(p.kb||[]).forEach((k,j)=>{const K=KOMBI.find(q=>q.k===k);if(!K)return;const A=upgVon(K.a),B=upgVon(K.b),X=x+7+j%n*21,Y=y+(j/n|0)*14;ctx.strokeStyle='#ffd040';ctx.lineWidth=1;ctx.strokeRect(X-6.5,Y-5.5,18,11);circ(ctx,X-1,Y,3.4,A.c);circ(ctx,X+6,Y,3.4,B.c)});return y+Math.ceil((p.kb||[]).length/n)*14}
 function waren(p,x,y,n){let j=0;for(const D of WARE){const z=p.it&&p.it[D.k];if(!z)continue;const X=x+8+j%n*18,Y=y+2+(j/n|0)*16;circ(ctx,X,Y,7,'rgba(10,8,4,.8)');HANDEL.ware(D.k,X,Y,D.c,.48);if(z>1)txt(String(z),X+5,Y+1,6,'#fff');j++}return y+Math.ceil(j/n)*16}
 function habe(p,x=4,y=42){const L=karten(p);L.forEach((U,i)=>{const X=x+6+(i%8)*28,Y=y+(i/8|0)*14;kreis(U,X,Y);txt('x'+p.stk[U.k],X+7,Y-3,6,'#fff','left')});y+=Math.ceil(L.length/8)*14+(L.length?2:0);return waren(p,x,kombis(p,x,y,6),8)}
 function schaden(V,x=W-134,y=4,w=130){const R=V.P.filter(Boolean).slice().sort((a,b)=>b.dmg-a.dmg).slice(0,3);ctx.fillStyle='rgba(2,16,28,.75)';ctx.fillRect(x,y,w,14+R.length*11);ctx.lineWidth=1;ctx.strokeStyle='#b08a3a';ctx.strokeRect(x+.5,y+.5,w-1,13+R.length*11);txt('SCHADEN',x+w/2,y+3,8,'#f0d080','center');
  R.forEach((p,i)=>{const Y=y+15+i*11;if(i===0&&p.dmg>0)drawCrown(x+11,Y+6,.55);else txt((i+1)+'.',x+5,Y,8,'#9ab');circ(ctx,x+25,Y+3,3,PCOL[p.slot]);const g=w<120?6:8,z=fmt(p.dmg);NAME.zeile(NAME.von(p.slot),x+32,Y,w-38-z.length*g,'#fff','left',g);txt(z,x+w-4,Y+(8-g)/2,g,'#ffd040','right')})}
 // Im Pausenmenue links die Karten mit Namen, rechts Schaden, Kombinationen und Waren
 function menue(p){if(!p)return;const L=karten(p),x=6-OX*.5,h=Math.min(262,22+Math.max(1,L.length)*12+4),b=102;tafel(x,4,b,h);txt('DEINE KARTEN',x+b/2,10,8,GOLDF,'center');
  if(!L.length)ANZ.zeile('NOCH KEINE',x+b/2,24,b-8,'#8aa4b0');L.slice(0,19).forEach((U,i)=>{const Y=30+i*12;kreis(U,x+10,Y,5);ANZ.zeile(U.n,x+19,Y-4,b-40,'#e8f0f4','left',7);txt('x'+p.stk[U.k],x+b-4,Y-3,6,'#ffd040','right')});
  const X=W-b-6+OX*.5;schaden(Wv,X,4,b);let y=4+14+Math.min(3,Wv.P.filter(Boolean).length)*11+8;const K=(p.kb||[]).length;
  if(K){const H=18+K*12;tafel(X,y,b,H);txt('KOMBIS',X+b/2,y+5,8,GOLDF,'center');p.kb.forEach((k,j)=>{const q=KOMBI.find(o=>o.k===k);if(q)ANZ.zeile(q.n,X+b/2,y+16+j*12,b-8,'#ffe89a')});y+=H+6}
  if(p.it&&Object.values(p.it).some(Boolean)){const n=WARE.filter(D=>p.it[D.k]).length,H=20+Math.ceil(n/5)*16;tafel(X,y,b,H);txt('WAREN',X+b/2,y+5,8,GOLDF,'center');waren(p,X+4,y+23,5)}}

 // ---------------------------------------------------------- KOPF: im Kampf nur Welle und Gegner, in der Pause alles
 function kopf(V,me){const br=V.phase==='break',left=V.M.filter(m=>m.act!=='die').length+(NET.role==='guest'?V.qn:V.q.length),w=br?150:104,R=V.ri&&RISKL[V.ri];
  ctx.fillStyle=`rgba(2,16,28,${br?.75:.6})`;ctx.fillRect(4,4,w,30);ctx.lineWidth=R?1.6:1;ctx.strokeStyle=R?R.c:'#b08a3a';ctx.strokeRect(4.5,4.5,w-1,29);ctx.lineWidth=1;txt('WELLE '+V.wave,10,8,8,R?R.c:'#f0d080');
  txt(br?'PAUSE':V.phase==='intro'?'GLEICH GEHTS':'GEGNER: '+left,10,21,8,'#9fd8ff');if(br)txt(DIFF[V.df??1].n,148,8,8,DIFF[V.df??1].c,'right');if(br&&me){habe(me);schaden(V)}}
 return{kampf,wellen,neues,hinweise,kopf,menue,schaden,karten,kreis}})();
