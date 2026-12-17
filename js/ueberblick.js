// Fallen Thrones - BLICK: Ueberblick im Getuemmel. Nur Bild, nie Spielregel; jedes Geraet entscheidet fuer den eigenen Helden
// Sind viele Gegner da, stehen Rolle, Eigenschaft und Elite nur dort gross, wo es zaehlt: die naechsten, Heiler, wer gerade angreift, neue Eigenschaften.
// Alle anderen zeigen sie klein oder gar nicht. m.zg (0..1) ist die Groesse der Zeichen und wandert weich.
const BLICK=(()=>{
 const VOLL=8,NAH=3,KLEIN=9;            // bis VOLL Gegner alles gross; sonst gross fuer die NAH naechsten, klein bis Rang KLEIN, danach weg
 const lebt=m=>m.act!=='die';let t0=-1,V0=null,deck=0,eng=0;
 const order=m=>MT[m.t].boss?m.y-40:m.y;
 const ich=()=>{const p=Wv&&Wv.P[mySlot()];return p&&!p.gone?p:null};
 const huellt=(m,p)=>{const T=MT[m.t];return lebt(m)&&order(m)>p.y&&Math.abs(m.x-p.x)<T.r+4&&m.y-T.h<p.y-8};
 function lauf(){const V=Wv;if(V===V0&&t0===tick)return;const n=V===V0?clamp(tick-t0,1,20):20;V0=V;t0=tick;const p=ich(),L=V.M.filter(m=>lebt(m)&&!MT[m.t].boss),voll=L.length<=VOLL||!p,neu=EIG.neu();
  if(!voll)L.sort((a,b)=>dist(a,p)-dist(b,p));
  L.forEach((m,i)=>{const z=voll||i<NAH||MT[m.t].ro==='heil'||m.act==='wind'||m.act==='atk'||neu&&m.ei===neu?1:i<KLEIN||m.el?.5:0;m.zg=m.zg===undefined?z:m.zg+clamp(z-m.zg,-.05*n,.12*n)});
  const st=(a,z)=>a+clamp(z-a,-.06*n,.12*n);
  if(p&&!p.down){deck=st(deck,V.M.some(m=>huellt(m,p))?1:0);eng=st(eng,L.filter(m=>dist(m,p)<60).length+V.P.filter(q=>q&&q!==p&&!q.gone&&dist(q,p)<40).length*2>=3||V.M.some(m=>MT[m.t].boss&&lebt(m)&&dist(m,p)<90)?1:0)}else deck=eng=0}
 const g=m=>{if(!Wv||Wv.arena||MT[m.t].boss)return 1;lauf();return m.zg===undefined?1:m.zg};
 // Steht ein grosser Gegner vor dem eigenen Helden, wird er durchsichtig (1 = ganz da, DURCH = durchsichtig), weich ein und aus
 const GROSS=42,DURCH=.62;
 function schleier(m){const p=ich(),T=MT[m.t],z=p&&!p.down&&(T.boss||T.h*(m.el?1.2:1)>=GROSS)&&huellt(m,p)?1:0;if(m.dkt!==tick){m.dkt=tick;m.dk=clamp((m.dk||0)+(z?.14:-.07),0,1)}return 1-(1-DURCH)*m.dk}
 // Nach den Figuren: Raender der Warnflaechen noch einmal fein obenauf, dann der eigene Held
 const ROT='rgba(255,70,90,';
 function raender(V){ctx.save();ctx.lineWidth=1.3;const b=.45+.25*Math.sin(tick*.35);
  for(const p of V.proj){if(p.t==='slam'&&p.age<40){ctx.strokeStyle=ROT+b+')';ctx.beginPath();ctx.ellipse(p.x,p.y,30,16.5,0,0,7);ctx.stroke()}
   else if(p.t==='gf_feuer'){ctx.strokeStyle=ROT+b*.8+')';ctx.beginPath();ctx.ellipse(p.x,p.y,p.r,p.r*.5,0,0,7);ctx.stroke()}
   else if(p.t.startsWith('bp_')&&p.age<p.r)BP.rand(p)}ctx.restore()}
 function held(p){if(p.down||overlayUp())return;const C=lookC(p.ci,p.evo),k=.82,h=50*C.scale*k;
  if(deck>.02){drawFighter(ctx,C,p.x,p.y,p.f,poseOf({act:p.act,at:p.at,mv:p.mv,ground:true,stunMax:12,dashD:p.dashD||1,ci:p.ci}),k,{alpha:.45*deck,gy:p.y})}
  const a=Math.max(deck,eng);if(a<.02)return;ctx.save();ctx.globalAlpha=a;for(const[w,c]of[[3.4,'rgba(2,10,18,.6)'],[1.6,'#ffffff']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(p.x,p.y+1,13.5,4.6,0,0,7);ctx.stroke()}
  pfeil(p.x,p.y-h-22);ctx.restore()}
 function pfeil(x,y){y+=Math.sin(tick*.15)*1.5;poly(ctx,[{x:x-6.4,y:y-7},{x:x+6.4,y:y-7},{x,y:y+1.6}],'#06121c');poly(ctx,[{x:x-4.4,y:y-5.8},{x:x+4.4,y:y-5.8},{x,y}],'#ffffff')}
 // 3 gegen 3 in 2D: Pfeil ueber dem eigenen Namen (3D hat ihn schon)
 const w0=drawWPlayer;drawWPlayer=function(p){w0(p);if(Wv&&Wv.arena&&!A3D.on&&p.slot===mySlot()&&!p.down)pfeil(p.x,p.y-50*lookC(p.ci,p.evo).scale*AH.BILD-22)};
 function ueber(V){lauf();raender(V);const p=ich();if(p)held(p)}
 // Boss-Leiste oben: Name steht in der Leiste; beim Auftritt ist sie weg. Kommt der Kopf des Bosses darunter, gleitet sie nach rechts oben
 const rechts=()=>({x:W-129.5,y:5,w:125});let lu=0,lt=-9,lz=0;
 function ort(k){const T=MT[k.t],o=k.y-T.h+3,kopf=o<31&&o>-T.h*.4,nah=(a,b)=>k.x>a-28&&k.x<b+28;
  if(tick-lt>30)lu=lz=kopf&&nah(162,318)?1:0;else{if(lz?!kopf||!nah(162,318)||nah(W-100,W)&&!nah(180,300):kopf&&nah(168,312))lz=1-lz;lu=clamp(lu+(lz?1:-1)*.07*Math.min(5,tick-lt),0,1)}lt=tick;
  const r=rechts(),u=ease(lu);return{x:lerp(162,r.x,u),y:lerp(16,r.y,u),w:lerp(156,r.w,u)}}
 // Erste freie Zeile unter dem Kopf (und unter der Boss-Leiste, wenn sie rechts steht)
 const frei=()=>Math.max(42,rechts().y+(lu>0&&tick-lt<3?16:-1));
 function leiste(k){if(AUFTRITT.an())return;const T=MT[k.t],c=T.bar||'#d040a0',r=BP.raged(k),{x,y,w}=ort(k);ctx.fillStyle='#200';ctx.fillRect(x,y,w,11);ctx.fillStyle=shade(c,-.25);ctx.fillRect(x,y,w*clamp(k.hp/k.maxhp,0,1),11);ctx.strokeStyle='#f0d080';ctx.lineWidth=1;ctx.strokeRect(x-.5,y-.5,w+1,12);BP.balken(k,x,y,w);
  const wut=r&&tick%200<60,s=wut?BP.stufe(k)>1?'RASEND':'WUETEND':T.n.toUpperCase(),g=s.length*8>w-4?6:8;txt(s,x+w/2,y+(g===8?2:3),g,wut?tick%20<12?'#ffffff':'#ff9aa4':'#ffffff','center','#100408')}
 // Gast: jeder Schnappschuss bringt neue Gegner-Objekte, die Groesse der Zeichen wandert mit
 const s0=applyWaveSnap;applyWaveSnap=function(d){const A=Wv?Wv.M:[];s0(d);if(Wv)for(const m of Wv.M){const o=A.find(q=>q.t===m.t&&q.zg!==undefined&&Math.abs(q.x-m.x)<16&&Math.abs(q.y-m.y)<16);if(o){m.zg=o.zg;m.dk=o.dk}}};
 return{g,ueber,leiste,frei,ort,kraft:()=>[deck,eng],schleier}})();
