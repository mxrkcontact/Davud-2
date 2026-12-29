// Fallen Thrones - TREFFER-ZAHLEN: ganz kleine Schadenszahlen am Ziel, nur fuer die eigenen Treffer. Nur Bild, nie Spielregel. Gehoert zu treffer_pakete.js
// =====================================================================================
// ?zahl=1 JEDER TREFFER einzeln, huepft weg | ?zahl=2 EIN ZAEHLER je Ziel, zaehlt hoch | ?zahl=3 NUR STARKE Treffer (schwer, Spezial, Ultimate, Sieg) in der Farbe des Helden | ?zahl=0 keine. Standard ist 2 (EMPF in treffer_pakete.js)
// Obergrenze MAX je Art, die aelteste und schwaechste Zahl weicht. Im Getuemmel (SRUHE.betrieb) fallen die feinen zuerst weg. Die alte grosse Zahl am Gegner (arena_klar.js) macht dann Platz, die am eigenen Helden bleibt
// =====================================================================================
const TZAHL=(()=>{
 const L=[],MAX=[0,12,6,5],DAUER=[0,30,52,40],GR=[4.6,5,6,6.4,7,7],FA=['#c8ccd8','#ffffff','#ffd452','#ffb03a','#ff8a2a','#ffe27a'];let V0=null,nr=0;
 const kurz=n=>n>=10000?(n/1000).toFixed(n<1e5?1:0)+'k':String(n);
 // Zahlen am selben Ziel stehen nicht uebereinander: jede naechste rueckt eine Spalte weiter
 const spalte=[0,-9,9,-4,5];
 TPAK.RUF.push(e=>{const z=TPAK.zahl();if(!z)return;if(V0!==Wv){V0=Wv;L.length=0}const p=Wv.P[e.o],H=p&&TPAK.HE[p.ci]||TPAK.HE[0],voll=typeof SRUHE!=='undefined'?SRUHE.betrieb():0;let neu=0;
  for(const q of e.g){const[id,w,g,d]=q,m=TPAK.ziel(q);if(!m||!d||z===3&&g<2||z===1&&g<1&&voll>.5)continue;const key=id??'o'+q[4]+'_'+q[5];
   const da=L.find(a=>a.id===key&&a.l>0&&(z===2||tick-a.t0<6));
   if(da){da.n+=d;if(g>=da.g||z===2)da.g=z===2?g:Math.max(g,da.g);da.t=tick;da.l=DAUER[z];da.m=m;continue}
   if(z!==2&&neu>=(voll>.5?3:5))continue;neu++;nr++;
   if(L.length>=MAX[z]){let i=0;for(let k=1;k<L.length;k++)if(L[k].g<L[i].g||L[k].g===L[i].g&&L[k].l<L[i].l)i=k;if(L[i].g>g&&L[i].l>8)continue;L.splice(i,1)}
   const a=w/64*6.28319;L.push({id:key,n:d,g,t:tick,t0:tick,l:DAUER[z],m,x:m.x,y:m.y,z:hoch(m),h:H,sx:z===1?spalte[nr%5]:0,vx:Math.cos(a)*.22})}});
 const hoch=m=>(typeof m.z==='number'?m.z:K3D.hAt(m.x,m.y))+Math.min(m.boss?62:50,TPAK.hoehe(m)*.92);
 function malen(){const z=TPAK.zahl();if(!z||V0!==Wv||!A3D.on){L.length=0;return}
  for(let i=L.length-1;i>=0;i--){const a=L[i],t=tick-a.t,u=tick-a.t0;a.l=DAUER[z]-t;if(a.l<=0){L.splice(i,1);continue}
   // Lebt das Ziel, geht die Zahl mit. Sonst bleibt sie stehen
   if(z!==1&&a.m.hp>0&&!a.m.down){a.x=a.m.x;a.y=a.m.y;a.z=hoch(a.m)}
   const s=A3D.toScreen(a.x,a.y,a.z);if(!s||!(s.s>0)||s.x<-OX-10||s.x>W+OX+10||s.y<34||s.y>H-4)continue;
   const auf=t<3?1.45-.15*t:1,g=(GR[a.g]+(z===3?.8:0))*auf,c=a.g===5?'#ffe27a':z===3?a.h.c:FA[a.g],al=Math.min(1,a.l/9);
   const x=s.x+a.sx+(z===1?a.vx*u:0),y=s.y-8-(z===1?Math.min(14,u*1.1-u*u*.018):z===3?Math.min(9,u*.8):0)-(t<3?1:0),v=kurz(a.n)+(z!==2&&(a.g===2||a.g===4)?'!':'');
   ctx.save();ctx.globalAlpha=al*(a.g?1:.8);ctx.font=(Math.round(g*2)/2)+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=g>5.5?2.2:1.8;ctx.strokeStyle='rgba(10,8,20,.92)';ctx.strokeText(v,x,y);ctx.fillStyle=c;ctx.fillText(v,x,y);ctx.restore()}}
 {const f0=arFX;arFX=function(){if(TPAK.zahl()&&Wv&&Wv.arena){const i=mySlot();for(let k=texts.length-1;k>=0;k--)if(texts[k].ziel!==undefined&&texts[k].ziel!==i)texts.splice(k,1)}f0.apply(this,arguments);malen()}}
 return{L,MAX}})();
