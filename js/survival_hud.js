// Fallen Thrones - SURVIVAL: Anzeige im Kampf (Chat GERUEST), im Stil von hud_kampf.js (HUDK-Platten, HUDA-Ansagen). Nur Bild, liest nur Wv.srv und Wv.al (beim Gast aus dem Schnappschuss).
// Oben Welle, Gegner uebrig, Geld; in der Pause der Zaehler mit WEITER (und Platz fuer weitere Knoepfe aus SURV.pause.knoepfe); bei der Bosswelle ein Boss-Balken mit Namen.
// Varianten S5a (Tafel in der Mitte wie die Punktetafel des 3 gegen 3) und S5b (Leiste links oben, Fortschrittsbalken der Welle). ?s5=b
// =====================================================================================
const SHUD=(()=>{
 const GOLD='#ffd040',ROT='#ff5a4a',GR='#7dff9a';
 const S=()=>Wv&&Wv.srv;
 const boss=()=>Wv.al.find(a=>a.mon&&a.boss&&a.act!=='die'&&a.hp>0)||null;
 const geld=()=>{const s=S();return s&&s.geld?s.geld[mySlot()]|0:0};
 // Muenze und Totenkopf, klein von Hand gemalt
 function muenze(x,y,r){circ(ctx,x,y,r+1,HUDK.DUN);circ(ctx,x,y,r,'#c8901c');circ(ctx,x,y,r*.72,GOLD);ctx.fillStyle='#fff4b0';ctx.fillRect(x-r*.35,y-r*.5,r*.3,r*.9)}
 function schaedel(x,y,s,c='#e8e0d0'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(ctx,0,-1,5.4,HUDK.DUN);circ(ctx,0,-1,4.6,c);ctx.fillStyle=c;ctx.fillRect(-2.8,1.5,5.6,3.4);ctx.fillStyle=HUDK.DUN;circ(ctx,-1.8,-1,1.3,HUDK.DUN);circ(ctx,1.8,-1,1.3,HUDK.DUN);ctx.fillRect(-.4,1.2,.8,1.6);for(const v of[-1.6,0,1.6])ctx.fillRect(v-.3,3.4,.6,1.6);ctx.restore()}
 // ---------------------------------------------------------- ANSAGEN (HUDA): beim Wechsel von Welle oder Phase, auf jedem Geraet selbst erkannt
 let aW=null,aK='',A=null;
 function ansagen(){const s=S();if(aW!==Wv){aW=Wv;aK='';A=null}const k=s.welle+':'+s.phase;if(k===aK)return;const alt=aK;aK=k;if(!alt&&s.phase==='pause'){A={s:'SURVIVAL - '+DIFF[s.df].n,c:GOLD,t:tick,D:150};return}
  if(s.phase==='kampf')A={s:'WELLE '+s.welle,c:'#9fe8ff',t:tick,D:110};else if(s.phase==='boss')A={s:'BOSS: '+SURV.W(bossArt()).n,c:ROT,t:tick,D:150};else if(s.phase==='pause'&&s.welle>0)A={s:'WELLE '+s.welle+' GESCHAFFT - PAUSE',c:GR,t:tick,D:130}}
 const bossArt=()=>{const b=boss();return b?b.art:'boss'};
 function ansage(){if(!A)return;const d=tick-A.t;if(d>A.D){A=null;return}HUDA.banner(A.s,A.c,SVAR.v('s5')==='b'?36:62,d,A.D,A.c===ROT?10:8)}
 // ---------------------------------------------------------- S5a: Tafel oben in der Mitte (Welle | Gegner | Geld)
 function tafelA(V,s){const y=17,ph=s.phase,pz=ph==='pause';ANZ.tafel(W/2-66,y,132,24,true);   // so breit wie die 3-gegen-3-Tafel: die Lupe links bleibt frei
  HUDK.platte(W/2-66,y,40,24,{f:ph==='boss'?'#8a2030':'#1c4a6a',r:7});txt('WELLE',W/2-46,y+3,5,'#c8e4f0','center',null);HUDK.gross(String(Math.max(1,s.welle+(pz?1:0))),W/2-46,y+9,12,'#ffffff',1,HUDK.DUN);
  HUDK.platte(W/2-24,y,48,24,{r:8});if(pz){txt('PAUSE',W/2,y+3,5,'#a8ffc0','center',null);HUDK.gross(String(Math.ceil(s.pt/60)),W/2,y+9,12,s.pt<300&&s.pt%60<30?'#ffe070':'#ffffff',1+.2*Math.max(0,1-(s.pt%60)/10),HUDK.DUN)}
  else{schaedel(W/2-12,y+13,1);HUDK.gross(String(s.uebrig|0),W/2+7,y+7,12,'#ffffff',1,HUDK.DUN)}
  HUDK.platte(W/2+26,y,40,24,{f:'#5a420c',r:7});muenze(W/2+34,y+12,4);ANZ.zeile(String(geld()),W/2+51,y+8,22,GOLD,'center');
  if(s.rekord>0)txt('REKORD '+s.rekord,W/2,y+27,5,'#a3c0cc','center',HUDK.DUN)}
 // ---------------------------------------------------------- S5b: Leiste links oben, Balken zeigt, wie viel der Welle geschafft ist
 function tafelB(V,s){const x=-OX+6+Math.min(6,OX*.2),y=19,w=128,ph=s.phase,pz=ph==='pause';
  HUDK.platte(x,y,w,26,{f:ph==='boss'?'#5a1424':'#132a3c',r:8,rand:ph==='boss'?'#ff6a5a':null});
  ST.gross(pz?'PAUSE':'WELLE '+s.welle,x+8,y+3,10,pz?'#a8ffc0':'#ffffff','left');
  if(pz)txt('NAECHSTE: WELLE '+(s.welle+1)+' IN '+Math.ceil(s.pt/60),x+8,y+16,5,'#c8e4f0','left',null);
  else{const fr=clamp(1-(s.uebrig|0)/Math.max(s.tot|0,s.uebrig|0,1),0,1),bx=x+8,bw=w-40,by=y+17;ctx.fillStyle=HUDK.DUN;HUDK.pfad(bx-1,by-1,bw+2,6,3);ctx.fill();ctx.fillStyle='#24384a';HUDK.pfad(bx,by,bw,4,2);ctx.fill();ctx.fillStyle=ph==='boss'?ROT:'#5fd0ff';HUDK.pfad(bx,by,Math.max(4,bw*fr),4,2);ctx.fill();schaedel(x+w-24,y+18,.7);txt(String(s.uebrig|0),x+w-17,y+15,6,'#ffffff','left',null)}
  HUDK.platte(x,y+29,w,14,{f:'#3a2a08',r:7});muenze(x+10,y+36,3.6);txt(String(geld()),x+18,y+32,6,GOLD,'left',null);if(s.rekord>0)txt('REKORD '+s.rekord,x+w-8,y+33,5,'#c8b080','right',null)}
 // ---------------------------------------------------------- BOSS-BALKEN mit Namen
 function bossBalken(s){const b=boss();if(!b)return;const B=SVAR.v('s5')==='b',w=B?116:200,x=W/2-w/2,y=B?22:51,fr=clamp(b.hp/b.maxhp,0,1);
  HUDK.platte(x-4,y-1,w+8,B?20:18,{f:'#3a0c14',r:6,rand:'#ff6a5a'});txt(SURV.W(b.art).n,W/2,y+1,6,'#ffd0c8','center',HUDK.DUN);
  const by=y+9;ctx.fillStyle=HUDK.DUN;HUDK.pfad(x-1,by-1,w+2,(B?8:6)+2,4);ctx.fill();ctx.fillStyle='#2a0c10';HUDK.pfad(x,by,w,B?8:6,3);ctx.fill();ctx.fillStyle=fr<.5?'#ff3030':ROT;HUDK.pfad(x,by,Math.max(4,w*fr),B?8:6,3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+2,by+1,Math.max(0,w*fr-4),1.5)}
 // ---------------------------------------------------------- PAUSE: WEITER und weitere Knoepfe (SURV.pause.knoepfe: {n, kann(), los(), c})
 const KW=()=>SVAR.v('s5')==='b'?[W/2-50,21,100,20]:[W/2-50,80,100,20];   // A: unter der Ansage (HUDA), die nach jeder Welle kurz dort steht
 const knoepfe=()=>{const L=SURV.pause.knoepfe.filter(k=>!k.da||k.da()),[x,y,w,h]=KW();return L.map((k,i)=>({k,r:[x-(i+1)*(w*.8+6),y,w*.8,h]}))};
 function pause(V,s){if(s.phase!=='pause'||V.phase!=='fight')return;const me=V.P[mySlot()];if(!me)return;const[x,y,w,h]=KW(),P=V.P.filter(p=>p&&!p.gone),n=P.filter(p=>p.rd).length;
  ST.knopf(x,y,w,h,me.rd?(P.length>1?'BEREIT '+n+'/'+P.length:'BEREIT'):TOUCH.on?'WEITER':'WEITER [ENTER]',{art:me.rd?'aus':'gruen',g:7});
  for(const{k,r}of knoepfe())ST.knopf(...r,k.n,{art:k.kann&&!k.kann()?'aus':'norm',g:7})}
 function klick(){const V=Wv,s=S();if(!s||V.phase!=='fight'||s.phase!=='pause'||s.welle<0)return;const me=V.P[mySlot()];if(!me||me.gone)return;
  if(clickR(...KW())||anyP(['Enter'])){mouse.click=false;SWEL.weiter();return}for(const{k,r}of knoepfe())if(clickR(...r)){mouse.click=false;if(!k.kann||k.kann())k.los()}}
 {const s0=stepArena;stepArena=function(){s0();if(scene==='arena'&&S())klick()}}
 // ---------------------------------------------------------- EINHAENGEN (HUDK und drawKO kommen nach dieser Datei, also erst beim Rundenstart)
 let ok=false;
 function haken(){if(ok||typeof HUDK==='undefined')return;ok=true;
  const t0=HUDK.tafel;HUDK.tafel=function(V,me){const s=S();if(!s)return t0(V,me);if(s.phase==='aus')return;   // Ergebnis steht: keine Tafel darueber
  ansagen();(SVAR.v('s5')==='b'?tafelB:tafelA)(V,s);if(s.phase==='boss'||boss())bossBalken(s);pause(V,s);ansage()};
  const k0=drawKO;drawKO=function(V,me){if(!S())return k0(V,me);const t=me.at|0;
   HUDKO.ko({titel:'K.O.',name:'WARTE AUF DAS WELLENENDE',nf:'#ffb0b8',q:null,unten:'DEIN TEAM KAEMPFT WEITER',t:Math.max(1,t),bild:(x,y,w,h)=>schaedel(x+w/2,y+h*.5,w/12,'#e8d8d0')})}}
 // Intro der Runde: statt der Teamkarten nur der Name (ANFANG zeichnet sonst Blau gegen Rot)
 {const z0=ANFANG.zeichne;ANFANG.zeichne=function(V){if(!(V&&V.srv))return z0(V);const d=V.pt;if(d<6||d>126)return;const a=clamp(Math.min(d/12,(126-d)/14),0,1);ctx.save();ctx.globalAlpha=a;ST.schleier('o',90,.7);ST.gross('SURVIVAL',W/2,40,22,'#ffe9a0');ANZ.zeile(K3D.MAPS[V.map3d]?K3D.MAPS[V.map3d].n:'',W/2,70,240,'#9fe8ff');ANZ.zeile('STUFE '+DIFF[V.srv.df].n+(V.srv.rekord?' - REKORD WELLE '+V.srv.rekord:''),W/2,82,240,DIFF[V.srv.df].c);ctx.restore()}}
 return{haken,muenze,schaedel,KW}})();
