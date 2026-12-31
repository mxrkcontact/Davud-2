// Fallen Thrones - Hintergrund des SURVIVAL-Felds im Hauptmenue: drei Vorschlaege. H1 ist der Film (Standard). ?hg=2 LAGER, ?hg=3 WELLEN-WEG. Waehlt der Nutzer, bleibt einer, der Rest dieser Datei kann weg.
// =====================================================================================
// H2 LAGER: der eigene Held und sein Team stehen nachts an der Feuerschale, niemand kaempft, die Kamera steht vor dem Feuer und zieht langsam von links nach rechts. Dieselbe Halle wie im Film, aber keine Monster, keine Bauten, keine Treffer.
// H3 WELLEN-WEG: kein 3D. Das Bild der Karte, darueber der Weg der Wellen 1 bis 20 mit Bossen, eigener Fahne am Rekord und dem Kopf des Helden daneben. Am sparsamsten fuer alte Handys.
// Die Seite MITTENDRIN zeigt immer die Filme, auch bei H3 (dort laedt der Film dann erst beim Oeffnen).
// =====================================================================================
const HGV=(()=>{
 let nr=1;try{nr=+(new URLSearchParams(location.search).get('hg')||1);if(![1,2,3].includes(nr))nr=1}catch(e){}
 // ---------------------------------------------------------- H2
 if(typeof MENUE_SRV!=='undefined'&&MENUE_SRV.K){const{held,zu,team,LEER,MX,MZ,YS}=MENUE_SRV.K;
  for(const[w,s]of[[0,1],[1,-1],[3,1]]){const F=MENUE_SRV.filme(w);if(!F)continue;const X=125*s,Z=-150,m=k=>[k[0],X+k[1]*s,k[2],Z+k[3],X+k[4]*s,k[5],Z+k[6],k[7],k[8]*s];
   F.push({n:'lager',dauer:1500,folge:0,ruhig:1,start(q,ci){q.tempo=.8;const P=[[-32,-8],[30,-20],[-64,-36]];[ci,...team(ci)].forEach((c,i)=>{const[a,b]=P[i],p=held(q,c,X+a*s,Z+b);p.schau=Math.atan2(56-b,(-8-a)*s);p.bl=p.aim=p.schau});q.ki=()=>LEER();q.gitter=()=>0},
    kam:[[0,-62,38,140,-14,29,-16,38,.015],[380,-24,34,154,-13,28,-16,37,.005],[760,26,38,146,-13,29,-16,37,-.01],[1140,0,46,162,-14,28,-16,37,-.005],[1500,-62,38,140,-14,29,-16,38,.015]].map(m)})}
  if(nr===2)MENUE_SRV.fest='lager'}
 // ---------------------------------------------------------- H3
 const BI={},bild=w=>{const n={1:'magma',3:'totenwald'}[w]||'atlantis';if(!BI[n]){BI[n]=new Image();BI[n].src='karten/srv_'+n+'.webp'}return BI[n].complete&&BI[n].naturalWidth?BI[n]:null};
 // Weg: 20 Punkte in Schlangenlinie von unten links nach oben rechts, zwischen den Knopfleisten
 const punkt=(i,l,r)=>{const z=Math.floor(i/5),j=i%5,u=z%2?4-j:j;return[l+(u+.5)*(r-l)/5,182-z*40-Math.sin((u+.5)/5*3.14)*7]};
 function mal(){const A=ZULETZT.da(),w=A.sw,t=mTF(),b=bild(w)||KACHEL.srvBild(w);if(b){const f=Math.max(CW/b.naturalWidth,H/b.naturalHeight)*(1.06+.02*Math.sin(t*.004)),bw=b.naturalWidth*f,bh=b.naturalHeight*f;ctx.imageSmoothingEnabled=true;ctx.drawImage(b,W/2-bw/2+Math.sin(t*.003)*5,H/2-bh/2,bw,bh)}else{ctx.fillStyle='#0a2030';ctx.fillRect(-OX,0,CW,H)}
  ctx.fillStyle='rgba(3,8,18,.46)';ctx.fillRect(-OX,0,CW,H)}
 function weg(){const A=ZULETZT.da(),w=A.sw,t=mTF(),l=MLX()+MKB+12,r=MRX()-12,rek=typeof SREK!=='undefined'?SREK.wert(w,A.df):0,P=[...Array(20).keys()].map(i=>punkt(i,l,r)),gold=w===1?'#ff9a3a':w===3?'#8ae05a':'#ffd45e';
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';const linie=(n,c,b,d)=>{ctx.strokeStyle=c;ctx.lineWidth=b;ctx.setLineDash(d||[]);ctx.beginPath();P.slice(0,n).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()};linie(20,'rgba(4,8,16,.8)',7);linie(20,'#56707e',3,[1,6]);if(rek>1)linie(Math.min(20,rek),gold,3.4);ctx.setLineDash([]);
  P.forEach(([x,y],i)=>{const n=i+1,ja=n<=rek,bo=n%5===0,g=bo?11:6.5;circ(ctx,x,y+1.5,g+1.6,'#05080f');circ(ctx,x,y,g,ja?gold:bo?'#5a2018':'#22384a');circ(ctx,x,y-.6,g*.76,ja?(w===1?'#ffc46a':w===3?'#c8ff9a':'#ffe9a0'):bo?'#a8321e':'#35536a');txt(String(n),x,y-(bo?4:3),bo?8:6,ja?'#3a2000':'#eaf4f8','center',null)});
  const q=Math.min(19,Math.max(0,rek)),[hx,hy]=P[q],h=Math.abs(Math.sin(t*.05))*2.4;if(rek>0&&rek<=20){const[fx,fy]=P[Math.min(19,rek-1)];ctx.fillStyle='#05080f';ctx.fillRect(fx+5,fy-25,2.4,20);poly(ctx,[{x:fx+7,y:fy-25},{x:fx+21,y:fy-20+Math.sin(t*.09)},{x:fx+7,y:fy-15}],'#e2352a')}
  if(typeof SHELDB!=='undefined')SHELDB.kopf(A.h,hx,hy-21-h,15,gold);ctx.restore();
  txt(rek?'DEIN REKORD: WELLE '+rek:'WIE WEIT KOMMST DU?',(l+r)/2,39,8,'#ffe9a0','center')}
 // Beim allerersten Start und auf der Seite MITTENDRIN laeuft immer der Film
 const flach=()=>nr===3&&scene==='menu'&&menuModus()==='srv'&&!(typeof EIN!=='undefined'&&(EIN.erst()||EIN.wartet()))&&!(typeof MITTE_SRV!=='undefined'&&MITTE_SRV.offen);
 return{get nr(){return nr},setz:n=>{nr=n;if(typeof MENUE_SRV!=='undefined')MENUE_SRV.fest=n===2?'lager':null},flach,mal,weg}})();
