// Fallen Thrones - SURVIVAL, Welt ATLANTIS: Symbole und Lexikon-Saetze der neuen Monster SIRENE und KUGELFISCH, dazu das Verhalten der Mitspieler gegen sie. Regeln: survival_atlantis.js
// =====================================================================================
(()=>{
 if(typeof ATLANTIS==='undefined'||!ATLANTIS)return;const YS=1.25,TAU=Math.PI*2;
 // ---------------------------------------------------------- SYMBOL (Ansage der Welle, Leiste, Lexikon). Feld rund 14 x 14 um 0,0, wie survival_zeichen.js
 const F=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();ctx.fill()},O=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,7);ctx.fill()},
  S=(p,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.stroke()};
 if(typeof MZEICHEN!=='undefined')Object.assign(MZEICHEN,{
  nixe(){F([-4.8,6,-5,-1.6,-3,-5.4,1,-5.8,3.4,-2.6,2.6,.4,.4,6],'#ff4aa8');O(-.4,-1.2,2.8,3.3,'#ffdcc8');for(const x of[-2.4,-.4,1.6])F([x-.9,-4,x+.9,-4,x*1.2-.1,-7],'#ffd27a');O(-1.4,-1.4,.6,.9,'#2a1040');O(.8,-1.4,.6,.9,'#2a1040');O(-.2,.8,.8,.8,'#c0306a');O(4.4,4.4,1.4,1.1,'#ffffff');S([5.6,4.2,5.6,-.6,7,.6],'#ffffff',.9)},
  kugler(){for(let i=0;i<10;i++){const a=i/10*TAU+.3,c=Math.cos(a),s=Math.sin(a);F([c*4-s*1.3,s*4+c*1.3,c*7.2,s*7.2,c*4+s*1.3,s*4-c*1.3],'#ff6a3a')}O(0,0,5,4.9,'#ffc42e');O(0,2.2,3.8,2.5,'#fff6dc');for(const x of[-2,2]){O(x,-1.2,1.5,1.7,'#ffffff');O(x*.9,-1,.7,.9,'#1a1030')}O(0,2,1.4,.9,'#e0562a')}});
 // ---------------------------------------------------------- LEXIKON. Kurz, ohne Zahlen, ohne Umlaute
 if(typeof SLEX!=='undefined'&&SLEX.SATZ){Object.assign(SLEX.SATZ,{nixe:'Ihr Lied macht andere stark. Besieg sie zuerst!',kugler:'Blaeht sich auf und schiesst Stacheln. Stell dich zwischen die Pfeile!'});
  if(ATLANTIS.an)Object.assign(SLEX.SATZ,{krabbe:'Rennt seitwaerts los. An der Wand faellt sie um!',aal:'Laedt sich auf und schiesst einen Blitz. Runter von der Linie!',ritter:'Drei Wassersaeulen kommen aus dem Boden. Weich zur Seite aus!',hai:'Taucht ab und springt aus dem Boden. Danach ist er muede.'})}
 // Gruppenbild: vorn in der Mitte steht der kleine Graetenfisch, sonst verdeckt die Sirene die Riesenkrabbe auf der Stufe dahinter
 if(typeof SLEX!=='undefined'&&SLEX.liste){const l0=SLEX.liste;SLEX.liste=g=>{const L=l0(g);if(g==='gegner')for(const e of L){const R=e.w===0&&e.R&&e.R[3];if(!R)continue;const m=R.find(q=>q.p===0),k=R.find(q=>q.k==='graete');if(m&&k&&m!==k&&m.k==='nixe'){m.p=k.p;k.p=0;R.sort((a,b)=>a.p-b.p)}}return L}}
 // ---------------------------------------------------------- MITSPIELER GEGEN DEN KRAKEN: nahe Tentakel zuerst (das macht ihn schwach), aus dem Strudel nach aussen. Griff, Befreien und schwacher Kraken: survival_kraken.js, Flutwelle und Kreise: survival_boss2.js
 if(typeof SPIEL!=='undefined'&&typeof TB!=='undefined'&&SPIEL.ziel&&TB.weich){const mit=p=>!!p&&p.bot&&!p.feind&&typeof Wv!=='undefined'&&Wv&&Wv.srv,HU=new WeakMap(),huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h},AUS=[.5,.75,.92],SP=[40,26,14],WM=new WeakMap();
  {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>{const r=z0(p,A,tg,bd);if(!mit(p)||!r)return r;let b=null,bs=95;for(const m of Wv.al)if(m.art==='ktent'&&m.ma!=='ab'&&m.act!=='rise'&&SURV.lebt(m)&&Math.abs(H3.hz(m)-H3.hz(p))<=16){const d=Math.hypot(m.x-p.x,(m.y-p.y)*YS)-(A.mz===m.id?20:0);if(d<bs){bs=d;b=m}}if(!b)return r;A.mz=b.id;return huelle(b)}}
  {const w0=TB.weich;TB.weich=(p,o,A)=>{w0(p,o,A);if(!mit(p)||A.aw||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;const s=Wv.df??1;
    for(const q of Wv.proj){if(q.t!=='a_mks'||q.dead||q.age<SP[s])continue;const X=p.x-q.x,Y=(p.y-q.y)*YS,d=Math.hypot(X,Y);if(d>q.r+6)continue;let k=WM.get(q);if(!k)WM.set(q,k={});if(!(k[p.slot]??(k[p.slot]=Math.random()<AUS[s]?1:0)))continue;
     const a=d<2?p.slot*2+1:Math.atan2(Y,X);for(const w of[0,.5,-.5,1,-1,1.6,-1.6]){const x=Math.cos(a+w),y=Math.sin(a+w);if(H3.walk(p.x,p.y,p.z,p.x+x*16,p.y+y*13,10)){o.ax=x;o.ay=y;return}}return}}}}
 // ---------------------------------------------------------- MITSPIELER: nehmen eine singende Sirene zuerst und laufen vor den Stacheln in eine Luecke
 if(!ATLANTIS.an||typeof SPIEL==='undefined'||typeof TB==='undefined'||!SPIEL.ziel||!TB.weich)return;
 const mit=p=>!!p&&p.bot&&!p.feind&&typeof Wv!=='undefined'&&Wv&&Wv.srv,HU=new WeakMap(),huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h},ab=(a,b)=>Math.hypot(b.x-a.x,(b.y-a.y)*YS);
 {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>{const r=z0(p,A,tg,bd);if(!mit(p)||!r||r.boss)return r;let b=null,bs=230;for(const m of Wv.al)if(m.art==='nixe'&&SURV.lebt(m)&&m.act!=='rise'){const d=ab(p,m)+(m.ma==='a2'?0:90);if(d<bs){bs=d;b=m}}if(!b||p.hp<p.maxhp*.35)return r;A.mz=b.id;return huelle(b)}}
 const KL=new WeakMap(),W=[.5,.75,.92],SP=[16,10,6];
 {const w0=TB.weich;TB.weich=(p,o,A)=>{w0(p,o,A);if(!mit(p)||A.aw||p.luft||p.stun>0||p.fest>0||p.rush||p.dash>0)return;const s=Wv.df??1;
   for(const q of Wv.proj){if(q.t!=='a_mstern'||q.dead||q.age<SP[s])continue;const X=p.x-q.x,Y=(p.y-q.y)*YS,l=Math.hypot(X,Y);if(l>q.r+12||l<1)continue;let k=KL.get(q);if(!k)KL.set(q,k={});if(!(k[p.slot]??(k[p.slot]=Math.random()<W[s]?1:0)))continue;
    const n=ATLANTIS.N.kugler.strahlen,w=Math.atan2(q.vy,q.vx),g=(Math.atan2(Y,X)-w)/TAU*n,z=w+(Math.floor(g)+.5)/n*TAU,L=Math.max(28,l),dx=q.x+Math.cos(z)*L-p.x,dy=(q.y+Math.sin(z)*L/YS-p.y)*YS,d=Math.hypot(dx,dy);
    if(d<3){o.ax=o.ay=0;return}if(H3.walk(p.x,p.y,p.z,p.x+dx/d*14,p.y+dy/d*11,10)){o.ax=dx/d;o.ay=dy/d}return}}}
})();
