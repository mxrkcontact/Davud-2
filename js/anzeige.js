// Fallen Thrones - ANZ: Anzeige im Kampf (Wellen und 3 gegen 3). Runde Symbole fuer Spezial 1 und 2, Dash und Ultimate, der kleine Kasten unten,
// Namen ueber den Koepfen ohne Ueberlappung und Texte, die immer in ihre Karte passen. Nur Bild, nie Spielregel.
const ANZ=(()=>{
 // ---------------------------------------------------------- TEXT IN KARTEN: wird schmaler, bis jedes Wort und jede Zeile hineinpasst
 function passt(t,b,n,g=8){for(;g>5;g--){const c=Math.floor(b/g),L=wrap(t,c).filter(Boolean);if(L.length<=n&&L.every(l=>l.length<=c))return{L,g}}g=5;return{L:wrap(t,Math.floor(b/g)).filter(Boolean).slice(0,n),g}}
 // zeilen: mittig ab y, Abstand z. zeile: ein einzelner Text, nie breiter als b
 function zeilen(t,x,y,b,n,z,f){const{L,g}=passt(t,b,n);L.forEach((l,j)=>txt(l,x,y+j*z+(8-g)/2,g,f,'center'))}
 const zeile=(t,x,y,b,f,al='center',g=8)=>{while(g>5&&t.length*g>b)g--;txt(t,x,y+(8-g)/2,g,f,al)};

 // ---------------------------------------------------------- NAMEN: der eigene bleibt stehen, die anderen weichen nach oben aus
 // L: {id,x,y (Unterkante),w,h,me}. Liefert je id {d: Versatz nach oben (<=0), a: Deckkraft}; die Plaetze wandern weich
 const N={};let nV=null;
 function ordne(L){if(nV!==Wv){nV=Wv;for(const k in N)delete N[k]}const P=[];L.sort((a,b)=>(b.me|0)-(a.me|0)||b.y-a.y||a.id-b.id);
  for(const o of L){let y=o.y,a=1;for(let i=0;i<7;i++){const s=P.find(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2+1&&y-o.h<q.y&&y>q.y-q.h);if(!s)break;y=s.y-s.h-1}
   if(o.y-y>o.h*3.4){y=o.y-o.h*3.4;a=.45}P.push({x:o.x,y,w:o.w,h:o.h});const z=y-o.y,q=N[o.id]||(N[o.id]={d:z,a});q.d=Math.abs(z-q.d)<.4?z:lerp(q.d,z,.22);q.a=a}return N}
 const breit=p=>Math.max(Wv.arena?38:22,nam(p).length*NAME.KG)+(!Wv.arena&&(p.sr>=3||p.mb>0)?18:0),nh=p=>nam(p)?NAME.KH:0,hoch=p=>Wv.arena?(p===Wv.P[mySlot()]?15:p.kr>0?22:8)+nh(p):p===Wv.P[mySlot()]?25:12;   // nh: Platz, den der Username ueber dem Balken braucht
 const kopf=p=>p.down?22:50*lookC(p.ci,p.evo).scale*(Wv.arena?AH.BILD:.82)+8,nam=p=>p.feind?CHARS[p.ci].short:p.bot||VORSCHAU.innen()?'':NAME.von(p.slot);   // nur der Username, Bots haben keinen. Stufe und Leben stehen unten
 let lt=-1,lV=null;
 function lage(){const V=Wv;if(lt===tick&&lV===V)return;lt=tick;lV=V;const ich=V.P[mySlot()],L=[];for(const p of V.P){if(!p||p.gone||p.invis>0&&p!==ich)continue;const q=V.arena?pj(p.x,p.y):{x:p.x,y:p.y,s:1};
   L.push({id:p.slot,x:q.x,y:q.y-(kopf(p)-4)*q.s,w:breit(p)*q.s,h:hoch(p)*q.s,me:p===ich})}ordne(L)}
 const dy=p=>{if(Wv.arena&&A3D.on)return 0;lage();const q=N[p.slot];return q?q.d/(Wv.arena?pj(p.x,p.y).s:1):0};
 // Reihenfolge Text, Balken, Balken: arena3d.js laesst genau diese drei weg
 function name(p,col){const y=p.y-kopf(p)+dy(p),q=N[p.slot],a=q&&!(Wv.arena&&A3D.on)?q.a:1,g=ctx.globalAlpha;ctx.globalAlpha=g*a;const A=Wv.arena,w=A?(p.slot===mySlot()?34:28):22,h=A?4:3;if(A&&p.down){ctx.globalAlpha=g;return}if(A&&!A3D.on){ctx.fillStyle='#000';ctx.fillRect(p.x-w/2-1,y-1,w+2,h+2)}if(A&&A3D.on)txt('',p.x,y,8,col);else if(nam(p))NAME.klein(nam(p),p.x,y-NAME.KH);ctx.fillStyle='#200';ctx.fillRect(p.x-w/2,y,w,h);ctx.fillStyle=col;ctx.fillRect(p.x-w/2,y,w*Math.max(0,p.hp/p.maxhp),h);if(Wv.arena&&!A3D.on&&!p.down&&p.slot===mySlot())STEUER.striche(p.x,y+6,34,p);ctx.globalAlpha=g}
 // Zum Schluss noch einmal obenauf: den eigenen Namen verdeckt nie eine andere Figur
 function eigen(){const p=Wv.P[mySlot()];if(!p||p.gone||p.invis>0)return;const f=()=>name(p,Wv.arena?arCol(p):PCOL[p.slot]);Wv.arena?withP(p.x,p.y,f):f()}

 // ---------------------------------------------------------- RUNDE SYMBOLE
 const PO=(x,y,k,f,a)=>poly(ctx,a.map(([u,v])=>({x:x+u*k,y:y+v*k})),f);
 function zeichen(id,x,y,k,f){switch(id){
  case's1':PO(x,y,k,f,[[0,-6],[1.5,-1.7],[6,0],[1.5,1.7],[0,6],[-1.5,1.7],[-6,0],[-1.5,-1.7]]);break;   // Stern
  case's2':for(const r of[0,2.094,4.189]){const c=Math.cos(r),s=Math.sin(r);PO(x,y,k,f,[[0,-6.2],[3,-2.4],[.6,-.8],[-1.8,-3]].map(([u,v])=>[u*c-v*s,u*s+v*c]))}break;   // Dreiwirbel
  case'dash':for(const o of[-3.4,1.2])PO(x,y,k,f,[[o-.8,-4.6],[o+1.6,-4.6],[o+4.6,0],[o+1.6,4.6],[o-.8,4.6],[o+2.2,0]]);break;   // Doppelpfeil
  case'ulti':PO(x,y,k,f,[[-5.6,4.4],[-6.2,-3.4],[-2.8,-.2],[0,-5.6],[2.8,-.2],[6.2,-3.4],[5.6,4.4]]);break}}   // Krone
 const F={};let fV=null,LB=null;
 // Merkt sich, wann etwas bereit wurde. Liefert 0..1 = Alter des Aufleuchtens (1 = vorbei)
 function blitz(id,q,n,c){if(fV!==Wv){fV=Wv;for(const k in F)delete F[k];LB=null}const z=F[id]||(F[id]={b:q>=1,t:-99});if(q>=1&&!z.b){z.t=tick;if(n)LB={t:tick,s:n,c}}z.b=q>=1;return clamp((tick-z.t)/26,0,1)}
 // q 0..1 Ladung, sek Restsekunden (0 = keine Zahl), an = gedrueckt
 function rund(id,x,y,r,q,c,sek,u,an){const b=q>=1,T=Math.PI*2,k=r/10;
  const unten=()=>{circ(ctx,x,y,r+1.8,HUDK.DUN);ctx.fillStyle=b?HUDK.verlauf(y-r,2*r,c,an?.02:-.3,an?-.4:-.68):HUDK.verlauf(y-r,2*r,'#183042',.12,-.5);ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.fill()},
  oben=()=>{zeichen(id,x,y+.5*k,k,b?shade(c,.25):sek?shade(c,-.5):shade(c,-.25));if(sek)txt(String(sek),x+.5,y-3.5,8,'#ffffff','center','#02101c');
  ctx.lineWidth=b?1.6:1.2;ctx.strokeStyle=b?c:'rgba(130,160,180,.35)';ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.stroke();
  ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(x,y,r-2.2,Math.PI*1.18,Math.PI*1.82);ctx.stroke()},X=x-r-2.5,Y=y-r-2.5,B=2*r+5,K=id+'|'+r+'|'+c+'|'+sek;
  // Fester Teil als Bild (SPR): bereit alles in einem. Beim Laden liegt die steigende Fuellung zwischen Grund und Symbol und wird mit dem Ring direkt gemalt
  ctx.save();if(b||q<=.01)SPR.mal('r|'+K+(b?an?'|a':'|b':'|0'),X,Y,B,B,()=>{unten();oben()});
  else{SPR.mal('ru|'+r,X,Y,B,B,unten);const d=r-2*r*q,w=Math.asin(d/r),s=Math.sqrt(Math.max(0,r*r-(d+.5)*(d+.5)));ctx.fillStyle=shade(c,-.62);ctx.beginPath();ctx.arc(x,y,r,w,Math.PI-w);ctx.fill();ctx.fillStyle=shade(c,-.2);ctx.fillRect(x-s,y+d,2*s,1);SPR.mal('ro|'+K,X,Y,B,B,oben)}
  if(!b){ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,-T/4,-T/4+T*q);ctx.stroke()}
  if(b&&id==='ulti'){ctx.globalAlpha=.35+.35*Math.sin(tick*.15);ctx.lineWidth=2;ctx.strokeStyle='#fff0a0';ctx.beginPath();ctx.arc(x,y,r+2.2,0,T);ctx.stroke()}
  if(u<1){ctx.globalAlpha=(1-u)*.8;circ(ctx,x,y,r,'#ffffff');ctx.globalAlpha=1-u;ctx.strokeStyle=c;ctx.lineWidth=3*(1-u)+.5;ctx.beginPath();ctx.arc(x,y,r+u*11,0,T);ctx.stroke()}ctx.restore()}
 const GOLD='#ffd040',HELL='#8fd8ff',DASHC='#9fe8c8',sek=f=>f>0?Math.ceil(f/60):0;
 // Was der eigene Held gerade kann: [Symbol, Ladung, Farbe, Restsekunden, Taste, Name]
 function liste(p){const L=[['s1',1-p.cd/Math.max(1,p.cdm),HELL,sek(p.cd),'H',Wv.arena?AH.NAME[p.ci][1]:CHARS[p.ci].sname.toUpperCase()],...(Wv.arena&&!REGEL.zweit?[]:[['s2',1-(p.cd2||0)/Math.max(1,p.cd2m||1),S2[p.ci].c,sek(p.cd2||0),'J',S2[p.ci].n]]),['dash',1-(p.dcd||0)/(Wv.arena?AH.PAUSE:60),DASHC,Wv.arena?sek(p.dcd||0):0,'LEER','']];
  if(Wv.arena)L.push(['ulti',AU.ladung(p),GOLD,0,'R',AU.U[p.ci].n]);for(const e of L){e[1]=clamp(e[1],0,1);e[6]=blitz(e[0],e[1],e[5],e[2])}return L}
 // Dieselben Symbole auf den Tippknoepfen am Handy: id des Knopfs -> Symbol
 const KN={special:'s1',ult:'s2',ulti:'ulti',dash:'dash'};
 function knopf(b,q,an){let id=KN[b.id],c=id==='s1'?HELL:id==='dash'?DASHC:GOLD,n='';if(!id)return false;if(scene==='fight'){if(id==='s2')id='ulti'}else{const p=Wv&&Wv.P[mySlot()];if(p&&id==='s2')c=S2[p.ci].c}
  rund(id,b.x,b.y-(b.r>14?2:0),b.r,q,c,0,scene==='fight'?blitz('f'+id,q):clamp((tick-((F[id]||{}).t??-99))/26,0,1),an);SPR.text(b.l,b.x,b.y+b.r-6,6,q>=1?'#ffffff':'#b0c4d0','center','#02101c');return true}

 // ---------------------------------------------------------- KASTEN UNTEN: klein, und durchsichtig, sobald jemand dahinter steht
 const F3=[];let luft=1,luV=null;                                                      // F3: Figuren im 3D-Bild (Bildschirm), fuellt arena3d.js
 function hinter(x0,y0,x1,y1){const V=Wv,tr=(x,y,r,h)=>x+r>x0&&x-r<x1&&y>y0&&y-h<y1;if(V.arena&&A3D.on)return F3.some(f=>tr(f[0],f[1],f[2],f[3]));
  if(V.arena)return V.P.some(p=>{if(!p||p.gone||p.invis>0)return false;const q=pj(p.x,p.y);return tr(q.x,q.y,12*q.s,46*q.s)});
  return V.P.some(p=>p&&!p.gone&&tr(p.x,p.y,12,46))||V.M.some(m=>m.act!=='die'&&tr(m.x,m.y,MT[m.t].r*.8,MT[m.t].h))}
 // Punktetafel im 3 gegen 3: schmal und durchsichtig, und fast weg, solange eine Figur dahinter steht
 // oben(fn): alles in der Punktetafel wird mit denselben alten Massen gemalt (Mitte W/2, ab y 17) und hier kleiner an den oberen Rand gesetzt
 const OG=.84,OY=2,obX=x=>W/2+(x-W/2)*OG,obY=y=>OY+(y-17)*OG;
 const oben=fn=>{ctx.save();ctx.translate(W/2,OY);ctx.scale(OG,OG);ctx.translate(-W/2,-17);ctx.globalAlpha*=(.42+.58*tl)*HUDK.ein();try{return fn()}finally{ctx.restore()}};
 let tl=1,tlV=null;function tafel(x,y,w,h,leer){if(tlV!==Wv){tlV=Wv;tl=1}tl=clamp(tl+clamp((hinter(obX(x),obY(y),obX(x+w),obY(y+h))?0:1)-tl,-.08,.05),0,1);if(leer)return;ctx.fillStyle=`rgba(2,16,28,${.16+.4*tl})`;ctx.beginPath();ctx.moveTo(x+5,y);ctx.arcTo(x+w,y,x+w,y+h,5);ctx.arcTo(x+w,y+h,x,y+h,5);ctx.arcTo(x,y+h,x,y,5);ctx.arcTo(x,y,x+w,y,5);ctx.closePath();ctx.fill()}
 function kasten(me,farbe){const A=Wv.arena,T=TOUCH.on;if(A&&T)return;                  // Handy im 3 gegen 3: Leben und Ladungen stehen schon ueber dem eigenen Kopf
  const L=liste(me),n=L.length,w=118,x=T?192:A?128:158,y=251,x1=T?x+w+5:x+w+9+n*28,X0=x-(A?5:38);
  const z=hinter(X0,236,x1,268)?0:1;if(luV!==Wv){luV=Wv;luft=1}luft=clamp(luft+clamp(z-luft,-.09,.06),0,1);ctx.save();
  ctx.fillStyle=`rgba(2,16,28,${.16+.5*luft})`;ctx.beginPath();ctx.moveTo(X0+4,237);ctx.arcTo(x1,237,x1,268,4);ctx.arcTo(x1,268,X0,268,4);ctx.arcTo(X0,268,X0,237,4);ctx.arcTo(X0,237,x1,237,4);ctx.closePath();ctx.fill();ctx.globalAlpha=.62+.38*luft;
  ctx.fillStyle='#200';ctx.fillRect(x,y,w,8);ctx.fillStyle=me.hp/me.maxhp>.35?farbe:'#e03040';ctx.fillRect(x,y,w*clamp(me.hp/me.maxhp,0,1),8);zeile(Math.ceil(Math.max(0,me.hp))+(A?'':'/'+me.maxhp),x+w/2,y,w,'#ffffff');
  if(!A){ctx.fillStyle='#1a0a2a';ctx.fillRect(x,y+9,w,2);ctx.fillStyle='#b070ff';ctx.fillRect(x,y+9,w*Math.min(1,(me.xp||0)/xpNeed(me.lvl||1)),2);zeile('LV'+(me.lvl||1),x-4,y,32,'#c9a2ff','right')}
  if(!A){{const g=1+.35*FARB.muenz();circ(ctx,x+5,y-6,4.5*g,'#b08a1a');circ(ctx,x+5,y-6,3.4*g,'#ffd040')}txt(String(me.coins),x+13,y-10,8,'#ffd040');if(!T&&!BM.open&&Wv.phase==='break')txt('BAUEN [B]',x+w,y-9,6,me.coins>=TWD.arrow.c?'#f0d080':'#6a7a8a','right')}
  if(!T)L.forEach((e,i)=>{const X=x+w+22+i*28;rund(e[0],X,249,9,e[1],e[2],e[3],e[6]);if(A?KLAR3.tasten():Wv.phase!=='fight'||Wv.wave<3)txt(e[4],X,261,6,e[1]>=1?'#ffffff':'#8a9aa8','center','#02101c')});ctx.restore();
  if(LB&&!A){const u=(tick-LB.t)/75;if(u<0||u>=1)LB=null;else if(!me.down){ctx.save();ctx.globalAlpha=clamp((1-u)*3,0,1)*.95;txt(LB.s,(X0+x1)/2,227,8,LB.c,'center');ctx.restore()}}}
 const obR=(x,y,w,h)=>[obX(x),obY(y),w*OG,h*OG];   // Rechteck aus oben() in Bildmasse, fuer Klick-Pruefungen (SURVIVAL-Pause)
 return{passt,zeilen,zeile,ordne,dy,nam,nh,name,eigen,rund,knopf,kasten,liste,F3,lage:N,luft:()=>luft,tafel,oben,obR}})();
