// Fallen Thrones - POKALE: jeder Held sammelt Pokale in Wellen und 3 gegen 3, dazu jeden Tag eine Aufgabe fuer alle.
// Belohnt wird nur Aussehen: Titel, Rahmen und drei Farben fuer die Wellen. Nie Staerke, und nichts, was vorher frei war, ist gesperrt.
// Haengt sich von aussen ein (nach allen Wellen-Dateien laden, vor main.js). Jedes Geraet zaehlt nur seinen eigenen Spieler.
// Speicher davud_pokale: {p:[Pokale je Held], f:[gewaehlte Farbe je Held], d:Tag der letzten geschafften Aufgabe}
const POKALE=(()=>{
 const ST=[{n:'',ab:0,c:'#6a7a86',t:''},{n:'BRONZE',ab:25,c:'#e09a5c',t:'ERPROBT'},{n:'SILBER',ab:80,c:'#d4e2ee',t:'GEFUERCHTET'},{n:'GOLD',ab:200,c:'#ffd040',t:'RUHMREICH'},{n:'LEGENDE',ab:450,c:'#c8a0ff',t:'LEGENDE'}];
 // Farbe i gibt es ab Stufe i+1. col faerbt die Figur, k = wie stark
 const FA=[{n:'NORMAL',c:'#6a8a98'},{n:'MONDSILBER',c:'#c4d8ec',col:'#8aa6c8',k:.82},{n:'ALTGOLD',c:'#ffcf58',col:'#e2a32c',k:.8},{n:'GEISTERLICHT',c:'#b48cff',col:'#8460ff',k:.78}];
 const KEY='davud_pokale',N=CHARS.length,TAGLOHN=15;
 // ---------------------------------------------------------- SPEICHER: alles wird geprueft, Kaputtes zaehlt als 0
 const ganz=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
 function lies(){let o=null;try{o=JSON.parse(store.get(KEY))}catch(e){}if(!o||typeof o!=='object')o={};const a=k=>Array.isArray(o[k])?o[k]:[];
  return{p:CHARS.map((_,i)=>ganz(a('p')[i],999999)),f:CHARS.map((_,i)=>ganz(a('f')[i],FA.length-1)),d:ganz(o.d,9999999)}}
 let S=lies();const sichern=()=>store.set(KEY,JSON.stringify(S));
 const stufeVon=n=>{let s=0;for(let i=1;i<ST.length;i++)if(n>=ST[i].ab)s=i;return s},stufe=ci=>stufeVon(S.p[ci]||0);
 const frei=(ci,f)=>f===0||stufe(ci)>=f+1,farbe=ci=>frei(ci,S.f[ci]||0)?S.f[ci]||0:0;

 // ---------------------------------------------------------- TAGESAUFGABE: aus dem Datum berechnet, fuer alle gleich
 const LISTE=[{t:'Erreiche Welle 8',w:8},{t:'Gewinne ein 3 gegen 3',sieg:1},{t:'Besiege 40 Gegner in den Wellen',k:40},{t:'Spiele 3 gegen 3 mit #',held:1,ar:1},{t:'Besiege einen Boss in den Wellen',b:1},
  {t:'Schaffe 3 K.o. im 3 gegen 3',ko:3},{t:'Erreiche Welle 5 mit #',held:1,w:5},{t:'Spiele ein 3 gegen 3 zu Ende',ar:1},{t:'Erreiche Welle 10',w:10},{t:'Besiege 60 Gegner in den Wellen',k:60}];
 const tag=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
 function aufgabe(n=tag()){const A=LISTE[(n*7+3)%LISTE.length],B=HWAHL.grund(),ci=B[(n*3+(n/B.length|0))%B.length];return Object.assign({},A,{ci,n,t:A.t.replace('#',CHARS[ci].short)})}
 const fertig=()=>S.d===tag();
 const bosse=V=>Math.floor((V.wave-1)/5)+(V.wave%5===0&&(V.phase==='break'||V.over&&V.over.sieg)?1:0);
 // b0 = Stand beim ersten Blick auf die Runde: eine geladene Runde zaehlt erst, was heute dazukommt
 function erfuellt(A,V,me,b0){if(A.held&&me.ci!==A.ci)return false;
  if(V.arena)return V.phase==='over'&&V.win!==undefined&&V.win!==-1&&(A.sieg?gewonnen(V,me):A.ko?(me.kills|0)>=A.ko:!!A.ar);
  return A.w?V.wave>=A.w&&(b0.w<2||V.wave>b0.w):A.k?(me.kills|0)-b0.k>=A.k:A.b?bosse(V)-b0.b>=A.b:false}

 // ---------------------------------------------------------- RUNDENENDE
 const gewonnen=(V,me)=>V.win===me.team;
 const THRON=20;
 function lohn(V,me){if(V.srv)return /* SURVIVAL (survival.js): Pokale nach erreichter Welle */ Math.round(Math.max(1,V.srv.welle-(V.srv.ein|0)-(typeof SFINALE!=='undefined'?SFINALE.bezahlt(V):0))*[.75,1,1.5][V.srv.df|0]);if(V.arena)return V.am==='ffa'?SHOWDOWN.lohn(me.pl||SHOWDOWN.anzahl(V),V.duo):V.am==='thron'?NURTHRON.lohn(V,me):V.win===-2?6:gewonnen(V,me)?10:4;
  const o=V.over,w=o.erobert&&!o.sieg?Math.max(0,V.wave-THRON):V.wave+(o.sieg?10:0);   // nach dem Thron zaehlt nur noch, was dazukommt
  return Math.round(w*[.75,1,1.5][V.df??1])}
 let V0=null,b0=null,E=null,tagN=0;   // E = Ergebnis dieser Runde fuer die Anzeige, tagN = Pokale aus der Aufgabe in dieser Runde
 const gib=(ci,n)=>{S.p[ci]=Math.min(999999,(S.p[ci]||0)+n);sichern()};
 function pruef(){const V=Wv;if(!V)return;const me=V.P[mySlot()];if(!me||me.gone||me.bot)return;
  if(V!==V0){V0=V;E=null;tagN=0;b0={w:V.wave,k:me.kills|0,b:bosse(V)}}
  if(V.phase!=='over')E=null;
  if(!fertig()&&erfuellt(aufgabe(),V,me,b0)){S.d=tag();gib(me.ci,TAGLOHN);tagN+=TAGLOHN}
  if(V.phase==='over'&&!E&&(V.arena?!!V.srv||V.win!==undefined&&V.win!==-1:V.over)){const n=lohn(V,me),neu=n+tagN,vor=S.p[me.ci]-tagN;gib(me.ci,n);E={ci:me.ci,n,tag:tagN,vor,nach:vor+neu,auf:stufeVon(vor+neu)>stufeVon(vor),t:0};tagN=0}
  if(E)E.t++}
 {const a0=stepWaves;stepWaves=function(){a0();pruef()};const b1=stepArena;stepArena=function(){b1();pruef()};const c0=stepStats;stepStats=function(){pruef();c0()}}

 // ---------------------------------------------------------- BILDER
 function pokal(x,y,c,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=c;ctx.lineWidth=1.3;for(const d of[-1,1]){ctx.beginPath();ctx.arc(d*3.6,-1.6,2,0,7);ctx.stroke()}
  poly(ctx,[{x:-4,y:-5},{x:4,y:-5},{x:3.2,y:.4},{x:1,y:2.2},{x:-1,y:2.2},{x:-3.2,y:.4}],c);ctx.fillStyle=c;ctx.fillRect(-.8,2,1.6,2);ctx.fillRect(-2.8,3.8,5.6,1.6);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-2.6,-4.2,1.2,3.6);ctx.restore()}
 const ziel=n=>{const s=stufeVon(n);return ST[s+1]||null};
 // Zeile der Tagesaufgabe, mittig in der Breite w
 function tagZeile(x,y,w){const A=aufgabe(),f=fertig();ANZ.zeile((f?'GESCHAFFT: ':'HEUTE: ')+A.t,x+w/2,y,w,f?'#7dff9a':'#c8dce6')}
 // Ergebnis: Pokale mit Balken, neue Stufe, Tagesaufgabe. Hoehe 52 (schmal: 25, fuer das 3 gegen 3)
 // Im 3 gegen 3 zaehlen die Pokale erst hoch, wenn die Tabelle zu sehen ist (davor kommen die Auszeichnungen). E.z = erstes Bild der Anzeige
 function ende(x,y,w,schmal){if(!E||schmal&&EHRUNG.offen(Wv))return;if(schmal&&E.z===undefined){E.z=tick;E.k=E.vor}const zt=schmal?tick-E.z:E.t,u=ease(clamp((zt-20)/60,0,1)),n=Math.round(lerp(E.vor,E.nach,u)),s=stufeVon(n),Z=ziel(n),c=ST[Math.max(1,s)].c,plus='+'+(E.n+E.tag)+' POKALE',zs=Z?n+'/'+Z.ab:String(n);
  if(schmal&&n!==E.k){E.k=n;sfx('coin')}const neu=E.auf&&zt>80,sE=stufeVon(E.nach),txtN=neu?'NEU: '+ST[sE].n+(FA[sE-1]&&sE>1?' - FARBE '+FA[sE-1].n:' - TITEL UND RAHMEN'):Z?'NOCH '+(Z.ab-n)+' BIS '+Z.n:'HOECHSTE STUFE ERREICHT';
  if(schmal){ctx.fillStyle='rgba(4,12,22,.84)';ctx.fillRect(x,y,w,25);ctx.fillStyle=c;ctx.fillRect(x,y,3,25);pokal(x+14,y+8,c,.9+(zt>20&&zt<84?.25*Math.abs(Math.sin(zt*.35)):0));txt(plus,x+24,y+3,8,'#ffe9a0');const bx=x+28+plus.length*8;balken(bx,y+5,60,4,Z?(n-ST[s].ab)/(Z.ab-ST[s].ab):1,c);txt(zs,bx+66,y+3,8,'#ffffff');
   if(neu)ANZ.zeile(txtN,x+w/2,y+14,w-10,E.t%30<20?ST[sE].c:'#ffffff');else tagZeile(x+5,y+14,w-10);return}
  tafel(x,y,w,52,{c:neu?ST[sE].c:'#2a4a5a'});pokal(x+15,y+12,c,1.15);txt(plus,x+27,y+7,8,'#ffe9a0');txt(CHARS[E.ci].short+' '+zs,x+w-10,y+7,8,'#ffffff','right');balken(x+10,y+19,w-20,4,Z?(n-ST[s].ab)/(Z.ab-ST[s].ab):1,c);
  ANZ.zeile(txtN,x+w/2,y+27,w-16,neu?E.t%30<20?ST[sE].c:'#ffffff':'#8aa4b0');tagZeile(x+8,y+39,w-16)}
 {const a0=arOver;arOver=function(){a0();ende(W/2-118+OX*.15,209,350,true)}}

 // Die Tagesaufgabe im Hauptmenue malt menue.js

 // ---------------------------------------------------------- HELDENWAHL: Rahmen, Titel, Zaehler und die Farben
 const wahl=()=>scene==='select'&&sel&&!sel.wsel&&!WARTE.an(),FX=i=>[-OX+6,82+FAECHER.dy()+i*25,20,20],farbig=()=>wahl()&&sel.gm==='waves'&&!stageMode()&&sel.tab<0;
 {const a0=drawSelect;drawSelect=function(){a0();if(!wahl())return;
   if(FAECHER.da())for(const i of HWAHL.liste()){const s=stufe(i);if(!s||lobbySlots().some(q=>sel.present[q]&&sel.c[q]===i))continue;const x=PX(i),y=PY(i),k=KS(i);ctx.save();if(k<1){ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y)}ctx.strokeStyle=ST[s].c;ctx.lineWidth=1.4;ctx.strokeRect(x+1.7,y+1.7,33.6,38.6);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){ctx.fillStyle=ST[s].c;ctx.fillRect(x+1+a*31,y+1+b*36,4,4)}ctx.restore()}
   if(stageMode())return;const ci=sel.desc,s=stufe(ci),n=S.p[ci],Z=ziel(n),R=RX+RW(),M=(-OX+RX-5)/2,z=Z?n+'/'+Z.ab:String(n);
   if(sel.gm!=='duel'){txt(z,R,71+FAECHER.dy(),8,s?ST[s].c:'#a8b8c0','right');pokal(R-z.length*8-9,75+FAECHER.dy(),s?ST[s].c:'#8a9aa4',.9)}
   if(s&&sel.tab<0&&lobbySlots().length<2){const t=ST[s].t,b=t.length*8+12,y=64+FAECHER.dy();ctx.fillStyle='rgba(2,10,18,.8)';ctx.fillRect(M-b/2,y,b,13);txt(t,M,y+3,8,ST[s].c,'center')}
   if(farbig())FA.forEach((f,i)=>{const[x,y,w,h]=FX(i),an=farbe(ci)===i,da=frei(ci,i);ctx.fillStyle='rgba(2,10,18,.85)';ctx.fillRect(x,y,w,h);ctx.globalAlpha=da?1:.28;circ(ctx,x+w/2,y+h/2,6.2,f.c);ctx.globalAlpha=1;ctx.strokeStyle=an?'#ffffff':'#2a5a6a';ctx.lineWidth=an?1.8:1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
    if(!da){ctx.fillStyle='#c8d4dc';ctx.fillRect(x+w/2-3.5,y+h/2-.5,7,5.5);ctx.strokeStyle='#c8d4dc';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x+w/2,y+h/2-1,2.4,Math.PI,0);ctx.stroke()}})};
  const s0=stepSelect;stepSelect=function(){if(farbig())for(let i=0;i<FA.length;i++)if(clickR(-OX,FX(i)[1]-2,32,25)){const ci=sel.desc;if(frei(ci,i)){S.f[ci]=i;sichern();sfx('select');melde()}else{say(FA[i].n+': AB '+ST[i+1].n+' ('+ST[i+1].ab+' POKALE)');sfx('tick')}return}s0()}}

 // ---------------------------------------------------------- FARBE AUF DER FIGUR: im Licht-Puffer, nur Bild (Wellen, Heldenwahl, Ergebnis)
 let FB=0,MK=null;
 function toenen(a,bw,bh){const F=FA[FB],q=a.getTransform().a||1,w=Math.ceil(bw*q)+1,h=Math.ceil(bh*q)+1,c=a.canvas;if(!MK)MK=document.createElement('canvas');if(MK.width<w)MK.width=w;if(MK.height<h)MK.height=h;const m=MK.getContext('2d');m.clearRect(0,0,w,h);m.drawImage(c,0,0,w,h,0,0,w,h);
  a.save();a.setTransform(1,0,0,1,0,0);a.beginPath();a.rect(0,0,w,h);a.clip();a.globalAlpha=F.k;a.globalCompositeOperation='color';/* Rahmen: destination-in rechnet sonst ueber den ganzen Puffer */a.fillStyle=F.col;a.fillRect(0,0,w,h);a.globalAlpha=.3;a.globalCompositeOperation='soft-light';a.fillStyle='#ffffff';a.fillRect(0,0,w,h);a.globalAlpha=1;a.globalCompositeOperation='destination-in';a.drawImage(MK,0,0,w,h,0,0,w,h);a.restore()}
 {const h0=hdSprite;hdSprite=function(bx,by,bw,bh,fn,o={}){if(!FB||o.flat)return h0(bx,by,bw,bh,fn,o);return h0(bx,by,bw,bh,a=>{fn(a);toenen(a,bw,bh)},o)}}
 const mit=(f,fn)=>{const v=FB;FB=FA[f]&&FA[f].col?f:0;try{return fn()}finally{FB=v}};
 // Farben der anderen: jedes Geraet meldet seine, der Host gibt sie weiter
 const L=[0,0,0];let rolle='';
 const meine=()=>{const ci=scene==='select'&&sel?sel.c[mySlot()]:Wv&&!Wv.arena&&Wv.P[mySlot()]?Wv.P[mySlot()].ci:-1;return ci>=0?farbe(ci):0};
 const von=s=>s===mySlot()?meine():L[s]||0;
 function melde(){if(NET.role==='guest')sendHost({t:'pf',f:meine()});else if(NET.role==='host'){L[0]=meine();sendAll({t:'pf',L})}}
 {let z=0;const takt=()=>{if(NET.role!==rolle){rolle=NET.role;L.fill(0)}if((rolle==='host'||rolle==='guest')&&++z%90===0)melde()};const t0=stepSelect;stepSelect=function(){takt();t0()};const t1=stepWaves;stepWaves=function(){takt();t1()};
  const h0=onHostData;onHostData=function(slot,d){if(d&&d.t==='pf'){L[slot]=ganz(d.f,FA.length-1)}else h0(slot,d)};
  const g0=onGuestData;onGuestData=function(d){if(d&&d.t==='pf'){if(Array.isArray(d.L))for(let i=0;i<3;i++)L[i]=ganz(d.L[i],FA.length-1)}else g0(d)}}
 {const w0=drawWPlayer;drawWPlayer=function(p){const f=scene==='waves'&&Wv&&!Wv.arena?von(p.slot):0;if(!f)return w0(p);mit(f,()=>w0(p))};
  const s0=drawStats;drawStats=function(){const o=Wv&&Wv.over;mit(o?von(o.mvp):0,s0)};
  const z1=DEMO.zeichne;DEMO.zeichne=function(ci,...r){mit(scene==='select'&&sel.gm==='waves'?farbe(ci):0,()=>z1(ci,...r))};
  const b1=BUEHNE.zeichne;BUEHNE.zeichne=function(ci,C,p,side,...r){mit(sel.gm==='waves'&&side===mySlot()?farbe(ci):0,()=>b1(ci,C,p,side,...r))}}
 return{ende,stufe,farbe,aufgabe,fertig,pokal,ST,FA,LISTE,tag,lohn,erfuellt,neu:()=>{S=lies()},stand:()=>S,ergebnis:()=>E,von}})();
