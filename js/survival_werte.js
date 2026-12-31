// Fallen Thrones - SURVIVAL: TAFEL RECHTS OBEN (Version 59). Die eigenen Werte und die gekauften Waren mit ihrem Beitrag, klein und ueber den Kampfknoepfen. Nur Bild, nie Spielregel
// =====================================================================================
// Zahlen: HWERT.roh (helden_werte.js), Beitraege: WERT in survival_handel.js. Der Gast rechnet alles aus p.it und p.maxhp, die im Schnappschuss stehen, es geht nichts Neues ueber das Netz.
// zu = vier Werte als Zeichen und die Waren als Zeichen, ein Tipp klappt die ganze Liste auf (Entscheidung des Nutzers, W1a)
// Nach einem Kauf steht SEK lang darunter, was sich geaendert hat: alter Wert, neuer Wert in Gruen.
// Dazu waechst der Held mit jeder Stufe ein wenig (GROSS) und sein Bodenring wird golden: ruhig, ohne neue Effekte.
// =====================================================================================
const SWERT=(()=>{
 const SEK=300,B=104,GRUEN='#7dff9a',HELL='#eaf6ff',MATT='#a9c0cc';
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.srv&&!!Wv.arena&&scene==='arena',me=()=>Wv.P[mySlot()],H=HAENDLER;
 const da=()=>an()&&Wv.phase==='fight'&&!!me()&&!me().gone&&Wv.srv.phase!=='aus';
 const FARBE={leben:'#ff7a84',schaden:'#ffd070',takt:'#ffe860',tempo:'#8fe4ff',ruest:'#b8c8e0',krit:'#ff9a50',regen:'#7dff9a'};
 // ---------------------------------------------------------- ZEICHEN der Werte, rund 7 gross
 const P=(x,y,k,c,L)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach(([a,b],i)=>i?ctx.lineTo(x+a*k,y+b*k):ctx.moveTo(x+a*k,y+b*k));ctx.closePath();ctx.fill()};
 function sym(g,x,y,k=1){const c=FARBE[g];
  if(g==='leben')P(x,y,k,c,[[0,3.4],[-3.4,-.2],[-3.2,-2.4],[-1.6,-3.1],[0,-1.7],[1.6,-3.1],[3.2,-2.4],[3.4,-.2]]);
  else if(g==='schaden'){P(x,y,k,c,[[3.4,-3.4],[3.1,-1.4],[-.6,2.2],[-2,.8],[1.6,-3]]);P(x,y,k,c,[[-3,-.2],[.6,3.2],[-.2,3.9],[-3.7,.6]]);P(x,y,k,c,[[-1.8,1.4],[-3.6,3.4],[-3,3.9],[-1.2,2]])}
  else if(g==='takt')P(x,y,k,c,[[1.2,-3.7],[-2.6,.6],[-.3,.6],[-1.4,3.8],[2.6,-.8],[.3,-.8]]);
  else if(g==='tempo')for(const o of[-2.2,1])P(x,y,k,c,[[o-1.2,-3],[o+.4,-3],[o+2.4,0],[o+.4,3],[o-1.2,3],[o+.8,0]]);
  else if(g==='ruest')P(x,y,k,c,[[0,-3.6],[3.2,-2.4],[2.8,1.2],[0,3.8],[-2.8,1.2],[-3.2,-2.4]]);
  else if(g==='krit')P(x,y,k,c,[[0,-3.9],[1,-1.1],[3.9,-1.2],[1.6,.6],[2.4,3.5],[0,1.8],[-2.4,3.5],[-1.6,.6],[-3.9,-1.2],[-1,-1.1]]);
  else if(g==='regen'){P(x,y,k,c,[[-1.1,-3.3],[1.1,-3.3],[1.1,3.3],[-1.1,3.3]]);P(x,y,k,c,[[-3.3,-1.1],[3.3,-1.1],[3.3,1.1],[-3.3,1.1]])}}
 // ---------------------------------------------------------- STAND: nur neu gerechnet, wenn sich Waren oder Leben aendern
 let A=null;
 const waren=p=>p.it?H.ALLE.map(i=>H.KAT[i]).filter(D=>H.hat(p,D.k)>0).map(D=>{const n=H.hat(p,D.k),w=H.WERT[D.k],v=H.anteil(D.k,n);return{D,n,g:w[0],t:H.proz(w[0],v)}}):[];
 function stand(p){let k=p.ci+'|'+p.maxhp+'|'+(p.evo?p.evo.join(''):'')+'|';if(p.it)for(const w in H.WERT)k+=p.it[w]|0;if(A&&A.V===Wv&&A.k===k)return A;
  const r=typeof SEVO!=='undefined'?SEVO.roh(p,HWERT.roh(p.ci,'srv',p)):HWERT.roh(p.ci,'srv',p),n=H.summe(p),alt=A&&A.V===Wv?A:null,N={V:Wv,k,r,n,w:waren(p),neu:alt&&alt.neu||[],nt:alt?alt.nt:-1e9};
  // mehr Stufen als eben: Kauf. Leben kann beim Gast ein Paket spaeter kommen als die Ware
  if(alt&&(n>alt.n||tick-alt.nt<30&&n===alt.n)){const v=n>alt.n?alt.r:alt.vor||alt.r,L=[];for(const g in HWERT.ART)if(HWERT.ART[g][2](r[g])!==HWERT.ART[g][2](v[g]))L.push([g,HWERT.ART[g][2](v[g]),HWERT.ART[g][2](r[g])]);N.vor=v;if(L.length){N.neu=L;N.nt=n>alt.n?tick:alt.nt}else if(n>alt.n)N.neu=[]}
  return A=N}
 // ---------------------------------------------------------- MASSE: rechte Kante wie die Leiste links, Hoehe endet ueber dem Knopf ULTIMATE
 let auf=false;const X=()=>W+OX-6-Math.min(6,OX*.2)-B,Y=4;
 const sp=n=>n>6?3:2;   // Spalten der Waren in der offenen Liste
 const zh=n=>n>12?7.6:8.4,rh=n=>n>12?8.6:10.5;   // sehr viele Waren: Zeilen enger, sonst reicht die Tafel bis zum Knopf ULTIMATE
 // Entwicklung (survival_evo.js): eine Zeile mit Namen und Stufe, sobald der Held eine Form traegt
 const form=()=>{const p=me();return typeof EVOS!=='undefined'&&EVOS.an()&&p&&p.evo&&EVOS.stufe(p.evo)?EVOS.form(p.ci,p.evo):null},EZ=9;
 function mass(S){return mass0(S)+(form()?EZ:0)}
 function mass0(S){const n=S.w.length;if(auf){const z=zeilen(S).length;return 6+z*zh(n)+(n?3+Math.ceil(n/sp(n))*rh(n):0)}return 14+(n?Math.ceil(n/7)*12:0)}
 const zeilen=S=>['leben','schaden','takt','tempo','reich','ruest','krit','regen'].filter(g=>g in FARBE?!(g==='ruest'||g==='regen')||S.r[g]>0:false).filter(g=>g!=='krit'||S.r.krit>.051);
 const feld=()=>{const p=me();if(!p)return null;return[X(),Y,B,mass(stand(p))]};
 const triff=q=>{if(!da())return false;const f=feld();return!!f&&q.x>=f[0]-4&&q.x<=f[0]+f[2]+6&&q.y>=0&&q.y<=f[1]+Math.max(f[3],18)+3};
 const reif=(o,x,y,r)=>{if(!o.D.boss)return;circ(ctx,x,y,r+.9,'#ffd040');circ(ctx,x,y,r,'#3a1a5c')};   // Boss-Ware: goldener Ring
 function ware(o,x,y,eng){circ(ctx,x+4.5,y+4.5,5,'rgba(0,0,0,.45)');reif(o,x+4.5,y+4.5,4.4);H.ikon(o.D.k,x+4.5,y+4.5,o.D.c,.26);txt(eng&&o.t.length>4?o.t.slice(0,-1):o.t,x+11.5,y+2.2,5,FARBE[o.g],'left',null);if(o.n>2&&!eng)for(let i=0;i<o.n-2;i++){ctx.fillStyle='#ffd040';ctx.fillRect(x+34+i*2.6,y+3.4,1.8,1.8)}}
 function malen(){if(!da()||typeof overlayUp==='function'&&overlayUp()&&!H.offen())return;const p=me(),S=stand(p),x=X(),y=Y,b=B,h=mass(S),r=S.r,F=HWERT.ART;let u=y+h;ctx.save();
  // als fertiges Bild (hd.js), neu gemalt nur nach einem Kauf oder Tipp
  SPR.mal('swert|'+S.k+'|'+(auf?1:0),x-3,y-3,b+6,h+6,()=>{ctx.save();ctx.globalAlpha*=.94;HUDK.platte(x,y,b,h,{f:'#10202e',r:6,a:.8});ctx.globalAlpha=1;
  const E=form();if(E){const v=y+h-EZ-.5,s=EVOS.stufe(p.evo);ctx.fillStyle='rgba(160,200,220,.22)';ctx.fillRect(x+5,v,b-10,.8);ANZ.zeile(E.n,x+5+(b-28)/2,v+2,b-30,E.c);for(let i=0;i<3;i++)circ(ctx,x+b-19+i*6,v+4.9,2,i<s?E.c:'rgba(160,200,220,.3)')}
  if(auf){let v=y+3.5;for(const g of zeilen(S)){sym(g,x+7,v+3,.8);txt(F[g][0],x+14,v,5,MATT,'left',null);txt(F[g][2](r[g]),x+b-6,v-.4,6,HELL,'right',null);v+=zh(S.w.length)}
   if(S.w.length){ctx.fillStyle='rgba(160,200,220,.22)';ctx.fillRect(x+5,v,b-10,.8);v+=2.6;const s=sp(S.w.length);S.w.forEach((o,i)=>ware(o,x+(s>2?3:5)+(i%s)*(s>2?33.5:50),v+Math.floor(i/s)*rh(S.w.length),s>2))}}
  else{[['leben',4],['schaden',29],['takt',51],['tempo',76]].forEach(([g,o])=>{sym(g,x+o+3,y+7,.72);txt(F[g][2](r[g]),x+o+8.5,y+4.5,5,HELL,'left',null)});
   S.w.forEach((o,i)=>{const cx=x+9.5+(i%7)*14,cy=y+18.5+Math.floor(i/7)*12;circ(ctx,cx,cy,5.2,'rgba(0,0,0,.45)');reif(o,cx,cy,5);H.ikon(o.D.k,cx,cy,o.D.c,.27);if(o.n>1)txt(String(o.n),cx+2.6,cy+.6,5,'#ffffff','left')})}
  ctx.restore()});
  // Gerade gekauft: alter Wert, neuer Wert
  const d=tick-S.nt;if(S.neu.length&&d>=0&&d<SEK){const a=Math.min(1,d/8,(SEK-d)/30),n=S.neu.length;let q=X();if(u+8+n*10>120){q=x-B-4;u=y-3}ctx.globalAlpha=a;HUDK.platte(q,u+3,B,5+n*10,{f:'#0f3020',r:6,rand:GRUEN});S.neu.forEach(([g,alt,neu],i)=>{const v=u+6.5+i*10;sym(g,q+8,v+3,.8);txt(F[g][0],q+15,v+.6,5,'#c8f0d4','left',null);txt(neu,q+B-6,v,6,GRUEN,'right',null);txt(alt+' >',q+B-9-neu.length*6,v+.6,5,MATT,'right',null)})}
  ctx.restore()}
 {const d0=drawArena;drawArena=function(){const r=d0();if(typeof SCHLAG==='undefined'||!SCHLAG.an())try{malen()}catch(e){if(!malen.f){malen.f=1;console.error('WERTE-TAFEL',e)}}return r}}
 // ---------------------------------------------------------- BEDIENUNG: Tipp klappt auf und zu. Neue Runde: zu
 {const s0=stepArena;stepArena=function(){try{if(da()&&mouse.click&&triff(mouse)){mouse.click=false;auf=!auf;sfx('tick')}}catch(e){}s0()}}
 {const e0=arEvoHit;arEvoHit=function(q){return e0(q)||!!q&&triff(q)}}
 {const s0=startArena;startArena=function(c){auf=false;A=null;return s0(c)}}
 // ---------------------------------------------------------- STAERKE AM HELDEN: hoechstens GROSS groesser, Ring in STUFEN Schritten golden. Getroffen wird unveraendert
 const GROSS=.12,VOLL=24,GOLD=[255,208,64],MISCH=new Map();
 const gold=(c,f)=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const k=c+f;let r=MISCH.get(k);if(!r){r='#'+[1,3,5].map((i,j)=>Math.round(parseInt(c.slice(i,i+2),16)*(1-f)+GOLD[j]*f).toString(16).padStart(2,'0')).join('');MISCH.set(k,r)}return r};
 const kraft=p=>p&&p.it&&an()&&Wv.P[p.slot]===p?Math.min(VOLL,H.summe(p)):0;
 if(typeof H3D!=='undefined'&&H3D.hero){const h0=H3D.hero;H3D.hero=function(p,x,y,z,a,al,tc,gr){const n=kraft(p);return n?h0.call(this,p,x,y,z,a,al,tc,(gr===undefined?.82:gr)*(1+GROSS*n/VOLL)):h0.call(this,p,x,y,z,a,al,tc,gr)}}
 // Bodenring: SCHIM.held (glanz_licht.js) gibt je Bild ein eigenes Objekt mit ring zurueck
 if(typeof SCHIM!=='undefined'){const s0=SCHIM.held;SCHIM.held=function(p,...r){const o=s0(p,...r),n=kraft(p);if(n&&o)o.ring=gold(o.ring,Math.max(.2,Math.round(n/VOLL*5)*.2));return o}}
 return{malen,stand,feld,triff,get auf(){return auf},set auf(v){auf=!!v}}})();
