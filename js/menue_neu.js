// ENTWURF (nur zum Ansehen, nicht live): vier Vorschlaege fuer Hauptmenue und SURVIVAL-Menue. ?e=1..4 und MENEU.seite='haupt' oder 'srv'
const MENEU=(()=>{
 const M={e:0,seite:'haupt',art:0};try{M.e=+(new URLSearchParams(location.search).get('e')||0)}catch(e){}
 const GELB='#ffe48a',GRUEN='#7dff9a',TINTE='#05080f',L0=()=>-OX,R0=()=>W+OX,da=()=>ZULETZT.da(),rR=()=>MRX()+MKB;
 // Bildverschiebung des Lagers: [rechts, runter, Oeffnung]
 if(typeof MENUE_SRV!=='undefined')MENUE_SRV.versatz=()=>{const l=MLX()+MKB;if(!M.e)return[0,0,1];if(M.seite==='srv')return[[0,0,1],[0,-58,1.12],[0,-12,1.02],[70,-34,1.02],[0,-44,1.05]][M.e];
  return[[0,0,1],[34,4,1],[34,-4,1],[(l+R0())/2-W/2,-20,1],[14,-22,1]][M.e]};
 const bild={},hol=n=>{let b=bild[n];if(!b){b=bild[n]=new Image();b.src='karten/'+n+'.webp'}return b.complete&&b.naturalWidth?b:null};
 function deck(b,x,y,w,h,sx=0,sy=0,sw=b.naturalWidth,sh=b.naturalHeight,oben=.5){const f=Math.max(w/sw,h/sh),bw=w/f,bh=h/f;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,sx+(sw-bw)/2,sy+(sh-bh)*oben,bw,bh,x,y,w,h)}
 const ver=(y0,y1,...s)=>{const g=ctx.createLinearGradient(0,y0,0,y1);for(const[o,c]of s)g.addColorStop(o,c);return g};
 const z=(t,x,y,g,c,al='center')=>txt(t,x,y,g,c,al);
 // ---------- BAUSTEINE
 function gold(x,y,w,h,t,g,u){ST.form(x,y,w,h,{art:'gold',r:9,lippe:6});const m=y+(h-6)/2;txt(t,x+w/2,m-g/2-(u?5:0)+.5,g,'#2a1400','center','rgba(255,246,200,.8)');if(u)txt(u,x+w/2,m+g/2-1,6,'#6a3a08','center',null)}
 function kopf(ci,x,y,g,c){ctx.fillStyle=TINTE;ctx.beginPath();ctx.arc(x,y+1.2,g/2+3.4,0,7);ctx.fill();SBOT.kopf(ci,x,y,g);ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,g/2+.6,0,7);ctx.stroke()}
 function plus(x,y,g){ctx.save();ctx.fillStyle='rgba(5,13,23,.62)';ctx.beginPath();ctx.arc(x,y,g/2+1,0,7);ctx.fill();ctx.strokeStyle='#cfe6ee';ctx.lineWidth=1.6;ctx.setLineDash([3.4,3]);ctx.beginPath();ctx.arc(x,y,g/2,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-g*.2,y);ctx.lineTo(x+g*.2,y);ctx.moveTo(x,y-g*.2);ctx.lineTo(x,y+g*.2);ctx.stroke();ctx.restore()}
 const pille=(t,x,y,g,c,rand)=>ST.marke(t,x,y,{g,c,rand,al:'center',bg:'rgba(5,13,23,.8)'});
 const team=()=>{const A=SBOT.dabei(da().h);return[da().h,...A]};
 function kopfReihe(x,y,g,d){const T=team();for(let i=0;i<4;i++){const X=x+i*d;if(T[i]!=null)kopf(T[i],X,y,i?g:g+3,i?GRUEN:'#ffd86a');else plus(X,y,g)}}
 // Bildkarte: b Bild, Ausschnitt q [Spalte, Spalten, Zeile, Zeilen]
 function karte(x,y,w,h,b,q,t,o={}){const an=o.an;ctx.fillStyle=TINTE;ST.rund(x-1.6,y-1.6,w+3.2,h+5,8);ctx.fill();ctx.fillStyle=an?'#a8761c':'#12222e';ST.rund(x,y+2.6,w,h,7);ctx.fill();ctx.save();ST.rund(x,y,w,h,7);ctx.clip();ctx.fillStyle='#123a4c';ctx.fillRect(x,y,w,h);
  if(b){if(q){const sw=b.naturalWidth/q[1],sh=b.naturalHeight/q[3];deck(b,x,y,w,h,q[0]*sw,q[2]*sh,sw,sh,q[4]??.5)}else deck(b,x,y,w,h,0,0,undefined,undefined,.3)}
  if(o.vs){const sw=b?b.naturalWidth/5:0,sh=b?b.naturalHeight/q[3]:0;if(b){ctx.save();ctx.beginPath();ctx.moveTo(x+w*.56,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x+w*.44,y+h);ctx.clip();deck(b,x+w*.42,y,w*.6,h,2*sw,q[2]*sh,sw,sh);ctx.restore();ctx.strokeStyle='#fff2c0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+w*.56,y);ctx.lineTo(x+w*.44,y+h);ctx.stroke()}}
  if(!an&&!o.hell){ctx.fillStyle='rgba(4,8,16,.3)';ctx.fillRect(x,y,w,h)}ctx.fillStyle=ver(y+h*.35,y+h,[0,'rgba(4,6,14,0)'],[1,'rgba(4,6,14,.92)']);ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x,y,w,1.2);ctx.restore();
  if(an){ctx.strokeStyle='#ffd040';ctx.lineWidth=2.6;ST.rund(x-.4,y-.4,w+.8,h+.8,7);ctx.stroke()}
  const g=Math.min(o.g||9,(w-8)/t.length);ST.gross(t,x+w/2,y+h-g-(o.u?14:6),g,an?'#fff2c0':'#ffffff');if(o.u)z(o.u,x+w/2,y+h-10.5,Math.min(6,(w-6)/o.u.length),o.uc||'#bfe0ea')}
 const weltK=(x,y,w,h,i,o={})=>karte(x,y,w,h,KACHEL.srvBild(i),null,SDOCK.name(i),{an:da().sw===i,...o});
 const zeileW=()=>({0:0,1:1,3:2})[da().sw]||0;
 const artK=(k,x,y,w,h,o)=>{const G=hol('srv_gegen'),R=hol('srv_ring'),S=hol('srv_stationen_'+da().sw),zg=G?Math.min(da().sw,Math.round(G.naturalHeight/(G.naturalWidth/5))-1):0,n=G?Math.round(G.naturalHeight/(G.naturalWidth/5)):1,zr=R?Math.min(da().sw,Math.round(R.naturalHeight/(R.naturalWidth/3))-1):0,nr=R?Math.round(R.naturalHeight/(R.naturalWidth/3)):1;
  if(k==='gem')karte(x,y,w,h,G,[1,5,zg,n],'GEMEINSAM',o);if(k==='netz')karte(x,y,w,h,R,[0,3,zr,nr],'MIT FREUNDEN',o);if(k==='geg')karte(x,y,w,h,G,[0,5,zg,n],'GEGENEINANDER',{...o,vs:1});if(k==='mit')karte(x,y,w,h,S,[6,8,0,1],'MITTENDRIN',o)};
 function pfeilW(x,y,r,l){ctx.fillStyle=TINTE;ctx.beginPath();ctx.arc(x,y,r+1.4,0,7);ctx.fill();ctx.fillStyle='#24506a';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();const s=l?-1:1;poly(ctx,[{x:x-s*r*.3,y:y-r*.5},{x:x+s*r*.5,y},{x:x-s*r*.3,y:y+r*.5}],'#ffffff')}
 function stufen(x,y,w,h){const b=(w-8)/3;DIFF.slice(0,3).forEach((D,i)=>ST.knopf(x+i*(b+4),y,b,h,D.n,{art:da().df===i?'an':'norm',g:Math.min(8,(b-8)/D.n.length)}))}
 const zurueck=()=>ST.knopf(L0()+Math.max(6,RANDX),6,76,24,'ZURUECK',{g:8});
 const oben=()=>{const r=R0()-Math.max(8,RANDR);ST.knopf(r-122,6,122,24,'ENTWICKLUNGEN',{g:8});ST.knopf(r-122-6-74,6,74,24,'LEXIKON',{g:8})};
 const rekord=w=>{const r=typeof SREK!=='undefined'?SREK.wert(w,da().df):0;return r?'REKORD WELLE '+r:'NOCH KEIN REKORD'};
 // ---------- HAUPTMENUE
 function rahmen(L,o={}){if(!o.ohneL){ST.schleier('l',CW*.4,.6);drawLogo(5,MLX()-3,MKB+Math.min(34,OX*.4+18));for(const q of L)if(q.n)KACHEL.mal(q,false,q.k==='srv')}ST.schleier('o',44,.45);
  const n=NAME.ich(),b=n.length*8+30,cx=o.nx??W/2,x=cx-n.length*4-6;ST.tafel(cx-b/2,6,b,20,{bg:'rgba(5,13,23,.66)',c:'#2d5266',r:10});txt(n,x,12,8,'#fff2c0');const u=x+n.length*8+6;Lp(ctx,{x:u,y:18},{x:u+5,y:13},2.2,'#8fb4c4');
  for(const k of['mus','voll','tasten']){const e=L.find(q=>q.k===k);if(e)ST.knopf(e.x,e.y,e.w,e.h,'',{sym:{mus:'note',voll:'voll',tasten:'tasten'}[k]})}}
 // Namensschilder ueber den Koepfen am Feuer, freier Platz mit Plus
 function schilder(){const O=MENUE_SRV.orte||[];O.forEach((o,i)=>{if(!i)return;const t=CHARS[o.ci].short,b=t.length*6+28,x=o.o.x,y=o.o.y-15;ctx.fillStyle='rgba(5,13,23,.84)';ST.rund(x-b/2,y,b,15,7.5);ctx.fill();ctx.strokeStyle=GRUEN;ctx.lineWidth=1.1;ctx.stroke();poly(ctx,[{x:x-4,y:y+15},{x:x+4,y:y+15},{x,y:y+19}],GRUEN);txt(t,x-b/2+7,y+4.8,6,'#eafff0','left',null);const u=x+b/2-10;ctx.strokeStyle=GRUEN;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(u,y+7.5,3.4,.5,5.4);ctx.stroke();poly(ctx,[{x:u+1,y:y+3},{x:u+5.5,y:y+4.5},{x:u+2,y:y+8}],GRUEN)});
  if(MENUE_SRV.ort&&O.length<4){const s=da().sw===1?-1:1,F=da().sw===3?[60,-150]:[125*s,-150],p=MENUE_SRV.ort(F[0]+66*s,14,F[1]-4);if(p&&p.x>-900){plus(p.x,p.y,25);pille('MITSPIELER',p.x,p.y+17,6,'#cfe6ee')}}}
 const H={
  1(L){rahmen(L);ST.schleier('u',84,.7);schilder();for(const q of SDOCK.punkte())if(q.k==='held'||q.wi!==undefined)L.find(p=>p.k===q.k)||L.push(q);SDOCK.mal(L.filter(q=>q.k==='held'||q.wi!==undefined),()=>false);gold(rR()-MKB,214,MKB,48,'SPIELEN',16)},
  2(L){rahmen(L);ST.schleier('u',84,.7);const w=[0,1,3],x0=MLX()+MKB+16,x1=rR()-MKB-14,b=Math.min(84,(x1-x0-12)/3),s=(x0+x1)/2-(b*3+12)/2;w.forEach((i,j)=>weltK(s+j*(b+6),218,b,43,i,{g:8}));
   gold(rR()-MKB,214,MKB,48,'SPIELEN',16);kopfReihe(rR()-MKB+17,184,30,38.6);ST.gross('DEIN TEAM',rR()-MKB/2,152,8,'#eaf4f8')},
  3(L){rahmen(L);const x=MLX()+MKB+12,w=rR()-x;ST.schleier('u',70,.55);ST.tafel(x,208,w,56,{bg:'rgba(5,13,23,.8)',c:'#2d5266',r:12});const bs=Math.min(132,w*.36),b=bs;gold(x+w-b-6,212,b,48,'SPIELEN',Math.min(16,(b-14)/7));const r=w-b-18,k=Math.min(36,r*.52/4);kopfReihe(x+8+k*.5,236,k-6,k);const kx=x+8+4*k+8,kw=x+w-b-12-kx;weltK(kx,214,kw,42,da().sw,{g:9,hell:1,an:false});poly(ctx,[{x:kx+kw-10,y:219},{x:kx+kw-5,y:223.5},{x:kx+kw-10,y:228}],GELB)},
  4(L){ST.schleier('l',CW*.2,.55);const T=[['srv','SURVIVAL'],['bots','3 GEGEN 3'],['solo','WELLEN'],['duell','DUELL'],['online','ONLINE']],x=MLX(),g=44;drawLogo(5,x-3,120);rahmen(L,{ohneL:1});T.forEach(([k,n],i)=>{const q=L.find(p=>p.k===k),y=50+i*43.5,B=k==='srv'?KACHEL.srvBild():null;KACHEL.mal({...q,x,y,w:86,h:38,n,d:''},false,k==='srv')});
   ST.schleier('u',96,.75);const cx=W/2+16;ST.gross(SDOCK.name(da().sw),cx,186,12,'#fff2c0');const nb=SDOCK.name(da().sw).length*6+20;pfeilW(cx-nb,193,8,1);pfeilW(cx+nb,193,8,0);gold(cx-84,212,168,50,'SPIELEN',18);
   const T4=team(),y=238,d=36;kopf(T4[0],cx-84-26,y,36,'#ffd86a');z('HELD',cx-110,y+22,6,GELB);for(let i=1;i<4;i++){const X=cx+84+24+(i-1)*d;T4[i]!=null?kopf(T4[i],X,y,28,GRUEN):plus(X,y,28)}z('MITSPIELER',cx+84+24+d,y+22,6,GRUEN)}};
 // ---------- SURVIVAL-MENUE
 const dunkel=a=>{ctx.fillStyle=`rgba(4,10,18,${a})`;ctx.fillRect(L0()-1,-1,CW+2,H0+2)},H0=270,ARTEN=['gem','netz','geg','mit'],UT={gem:'BIS 4 HELDEN',netz:'ONLINE BIS 4',geg:'1 GEGEN 1 BIS 3 GEGEN 3',mit:'WELLE 1 BIS 16'};
 const S={
  // Karten am Feuer: das Lager bleibt stehen, unten faehrt eine Leiste hoch
  1(){ST.schleier('o',60,.6);ST.schleier('u',190,.94);zurueck();oben();ST.gross('SURVIVAL',L0()+Math.max(6,RANDX)+88,9,16,GELB,'left');const x=L0()+14+RANDX*.4,w=CW-28-RANDX*.4-RANDR*.4,b=(w-24)/4;ARTEN.forEach((k,i)=>artK(k,x+i*(b+8),140,b,62,{an:i===M.art,g:10,u:UT[k],hell:0}));
   const y=214,h=46,gb=Math.min(170,w*.3),kb=Math.min(150,w*.27);weltK(x,y,kb,h-4,da().sw,{g:10,an:false,hell:1});pfeilW(x+13,y+19,8,1);pfeilW(x+kb-13,y+19,8,0);z('STUFE',x+kb+14,y+2,6,'#8fb0c0','left');stufen(x+kb+12,y+12,w-kb-gb-24,28);gold(x+w-gb,y,gb,h,'SPIELEN',18)},
  // Weltkarten: drei grosse Bilder
  2(){dunkel(.8);zurueck();oben();ST.gross('SURVIVAL',L0()+Math.max(6,RANDX)+88,9,16,GELB,'left');const x=L0()+14+RANDX*.4,w=CW-28-RANDX*.4-RANDR*.4,b=(w-20)/3;[0,1,3].forEach((i,j)=>{const a=da().sw===i;weltK(x+j*(b+10),a?40:46,b,a?124:112,i,{g:a?15:12,u:rekord(i),uc:a?GELB:'#bfe0ea'})});
   const gb=Math.min(170,w*.3),l=w-gb-12,n=['GEMEINSAM','MIT FREUNDEN','GEGENEINANDER','MITTENDRIN'],B=(l-15)/4;n.forEach((t,i)=>ST.knopf(x+i*(B+5),180,B,34,t,{art:i===M.art?'an':'norm',g:Math.min(8,(B-8)/t.length)}));stufen(x,224,l,34);gold(x+w-gb,180,gb,78,'SPIELEN',20)},
  // Liste links, Lager rechts frei
  3(){const x=L0()+Math.max(10,RANDX),b=172;ST.schleier('l',CW*.52,.93);ST.schleier('u',60,.6);ST.schleier('o',40,.4);zurueck();ST.gross('SURVIVAL',x+b/2,38,16,GELB);
   const N=[['GEMEINSAM','BIS 4 HELDEN','party'],['MIT FREUNDEN','ONLINE'],['GEGENEINANDER','BIS 3 GEGEN 3'],['MITTENDRIN','WELLE 1 BIS 16']];N.forEach(([t,u],i)=>{const y=62+i*37,a=i===M.art;if(a){ctx.fillStyle=TINTE;ST.rund(x-1.5,y-1.5,b+13,36,7);ctx.fill();const g=ctx.createLinearGradient(x,0,x+b+10,0);g.addColorStop(0,'#e08f1e');g.addColorStop(1,'#ffd45e');ctx.fillStyle=g;ST.rund(x,y,b+10,32,6);ctx.fill();poly(ctx,[{x:x+b-4,y:y+10},{x:x+b+3,y:y+16},{x:x+b-4,y:y+22}],'#2a1400')}else{ctx.fillStyle='rgba(120,180,205,.13)';ST.rund(x,y,b,32,6);ctx.fill()}txt(t,x+10,y+7,10,a?'#2a1400':'#ffffff','left',a?'rgba(255,246,200,.6)':undefined);txt(u,x+10,y+20.5,6,a?'#6a3a08':'#9fc6d4','left',null)});
   ST.knopf(x,212,66,24,'LEXIKON',{g:8});ST.knopf(x+70,212,b-70,24,'ENTWICKLUNGEN',{g:7});stufen(x,240,b,23);
   const r=R0()-Math.max(12,RANDR),gb=Math.min(170,CW*.3);gold(r-gb,212,gb,50,'SPIELEN',18);const kx=x+b+24,kw=r-gb-12-kx;const w3=(kw-8)/3;[0,1,3].forEach((i,j)=>weltK(kx+j*(w3+4),216,w3,42,i,{g:8}))},
  // Ablauf als Bildreihe: kaempfen, bauen, kaufen, Boss
  4(){dunkel(.66);ST.schleier('u',170,.92);ST.schleier('o',150,.75);zurueck();oben();ST.gross('SURVIVAL',L0()+Math.max(6,RANDX)+88,9,16,GELB,'left');const R=hol('srv_ring'),C=['#5fd8ff','#7dff9a','#c080ff','#ff6a50'],N=['KAEMPFEN','BAUEN','KAUFEN','BOSS'],nr=R?Math.round(R.naturalHeight/(R.naturalWidth/3)):1,zr=Math.min(da().sw,nr-1),r=33,d=Math.min(118,(CW-110)/3.4),x0=W/2-d*1.5,y=80;
   for(let i=0;i<3;i++){const a=x0+i*d+r+8,b=x0+(i+1)*d-r-8,m=(a+b)/2;for(const[f,l]of[[TINTE,8],[GELB,4.4]]){ctx.strokeStyle=f;ctx.lineWidth=l;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(a+2,y);ctx.lineTo(b-2,y);ctx.moveTo(b-9,y-7);ctx.lineTo(b-2,y);ctx.lineTo(b-9,y+7);ctx.stroke()}}
   for(let i=0;i<4;i++){const x=x0+i*d;ctx.fillStyle=TINTE;ctx.beginPath();ctx.arc(x,y+2,r+5,0,7);ctx.fill();ctx.fillStyle=C[i];ctx.beginPath();ctx.arc(x,y,r+2.5,0,7);ctx.fill();ctx.save();ctx.beginPath();ctx.arc(x,y,r-1,0,7);ctx.clip();ctx.fillStyle=i===2?'#5a2a80':'#123a4c';ctx.fillRect(x-r,y-r,2*r,2*r);if(i!==2&&R){const n=R.naturalWidth/3;deck(R,x-r,y-r,2*r,2*r,[0,1,0,2][i]*n,zr*n,n,n)}else if(i===2&&HAENDLER.HK.ikon){HAENDLER.HK.ikon('gold',x-12,y-2,'#ffd040',.8);HAENDLER.HK.ikon('trank',x+14,y-2,'#6aff8a',.72)}ctx.restore();pille(N[i],x,y+r-7,8,i===3?'#ffb0a0':'#ffffff')}
   const x=L0()+14+RANDX*.4,w=CW-28-RANDX*.4-RANDR*.4,gb=Math.min(170,w*.3),l=w-gb-12,b=(l-18)/4;ARTEN.forEach((k,i)=>artK(k,x+i*(b+6),146,b,58,{an:i===M.art,g:8}));const kb=l*.42;weltK(x,216,kb,42,da().sw,{g:10,hell:1,an:false});pfeilW(x+13,235,8,1);pfeilW(x+kb-13,235,8,0);stufen(x+kb+8,216,l-kb-8,42);gold(x+w-gb,146,gb,113,'SPIELEN',20)}};
 M.mal=L=>{ctx.save();try{(M.seite==='srv'?S[M.e]:H[M.e])(L)}catch(e){console.error('MENEU '+e.stack)}ctx.restore()};
 return M})();
