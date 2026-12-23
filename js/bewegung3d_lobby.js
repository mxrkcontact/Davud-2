// Fallen Thrones - LOBBY: Bewegungen auf der Buehne (Startbild, Heldenwahl, Wartelobby). NUR BILD
// =====================================================================================
// Wer wartet, sieht nach kurzer Zeit eine von drei eigenen Gesten je Held (reihum). Mythische und legendaere Skins haben dazu eine eigene Haltung und einen Auftritt
// (bewegung3d_skins.js), der beim Anlegen, beim ersten Zeigen und im Vorspann des 3 gegen 3 laeuft (arena_auftritt.js).
// Greift nur auf Plaetzen der Buehne (buehne3d.js: slot beginnt mit 'b'), im Kampf laeuft davon nichts.
// BWL.geste(Held,'Text',Dauer,[Posen],[[Zeit,Nummer|'I','h']],ex(X,Z,t),fx(t,o,W,B)) | BWL.skin(Held,Skin,{st,l,ex,fx,auf:{d,L,z,ex,fx}})
const BWL=(()=>{
 if(typeof BWG==='undefined'||!BWG)return null;
 const{O,N,P,leben,bahn,grund,griff,W}=BWG,{BEW,klemm,weich,mi}=W,DM=W.D;
 const G={},SK={},RUHE=150,PAUSE=210,A={G,SK,zwang:null};
 const skin=p=>{if(typeof SKINS==='undefined'||p.ci==='ek')return null;return SK[p.ci+'/'+SKINS.von(p)]||null};
 // Spur einer Geste oder eines Auftritts
 function spur(g,X,t){const K=g.K||(g.K=[]);let L=K[X.c];if(!L)L=K[X.c]=g.L.map(o=>P(X.I,o));let Z=L.length?bahn(g.z.map(([a,i,b])=>[a,i==='I'?X.I:L[i],b]),t,g.vor||[1.4,.8,.4,0,-.6,.5]):X.Z.slice();if(g.ex)Z=g.ex(X,Z,t)||Z;return Z}
 // Hinein und hinaus: wer dabei die Fuesse umsetzt, hebt sie
 function misch(Z,Q,u,v){const R=mi(Z,Q,u);if(u>0&&u<1)for(const i of[O.A,O.B]){const d=Math.hypot(Q[i]-Z[i],Q[i+2]-Z[i+2]);if(d>1)R[i+1]+=Math.min(1.8,d*.35)*Math.sin(u*Math.PI)}return R}
 function wirke(fx,S,X,t,w){if(!fx||typeof FX3==='undefined'||typeof FX3B==='undefined')return;const n=Math.floor(t),a=X.p.aim||0,o={x:X.p.x||0,y:0,z:(X.p.y||0)*1.25,a,c:Math.cos(a),s:Math.sin(a),h:(X.p.top||50)/50};let j=S.lo.fx===undefined||S.lo.fw!==w?n:S.lo.fx+1;S.lo.fw=w;if(j>n)return;j=Math.max(j,n-3);S.lo.fx=n;
  const Q=wirke.Q||(wirke.Q=Object.assign({},FX3.W,{staub:FX3.staub}));for(;j<=n;j++)try{fx(j,o,Q,FX3B)}catch(e){if(!wirke.m){wirke.m=1;console.error('Lobby-Effekt',e)}}}
 function huelle(c){const b0=BEW[c];if(!b0||b0.bwl)return;
  const f=(art,p,S,w)=>{const Z0=b0(art,p,S,w);if(typeof p.slot!=='string'||p.slot[0]!=='b'||p.slot==='bfoto'||!Z0)return Z0;
   const tk=w.tk,sk=skin(p),k=c+'/'+(sk?SKINS.von(p):'-');let o=S.lo;
   if(!o||o.k!==k||tk<o.tk||tk-o.tk>90){const zw=A.zwang&&A.zwang[p.slot];o=S.lo={k,t0:tk,ti:tk,nr:o&&o.k===k?o.nr:0,auf:!!sk&&!zw,g:-1,vz:(String(p.slot).charCodeAt(2)||0)*37%110};S.bwR=0}o.tk=tk;
   if(art!=='steh'){o.ti=tk;o.g=-1;if(o.auf){if(art==='sprung'&&tk-o.t0<30)o.w0=1;else if(art==='landung')o.w0=1;else o.auf=false}return Z0}
   if(o.w0){o.w0=0;o.t0=tk}   // Heldenwahl: der Held faellt erst herein, dann beginnt der Auftritt
   const I=grund(c),X={I,Z:Z0,S,p,w,tk,c,ci:c,t:tk-o.t0};let Z=Z0,wer='s';
   // Eigene Haltung des Skins
   if(sk&&sk.st){const K=sk.K||(sk.K=P(I,sk.st));Z=leben(X,K,sk.l||{});X.Z=Z;if(sk.ex)Z=sk.ex(X,Z,tk)||Z;X.Z=Z}
   let g=null,t=0,ein=12,aus=18;const m=A.zwang&&A.zwang[p.slot];
   if(o.auf){t=tk-o.t0;g=sk.auf;ein=0;aus=g.aus||22;if(t>=g.d){o.auf=false;o.ti=tk;g=null;if(m)A.zwang[p.slot]='steh'}}
   else{const L=sk?[...(G[c]||[]),sk.auf]:G[c]||[];
    if(o.g<0&&L.length&&!m&&tk-o.ti>(o.nr?PAUSE:RUHE)+o.vz){o.g=o.nr%L.length;o.nr++;o.gt=tk}
    if(m&&o.g<0&&m!=='alt'&&m!=='steh'){o.g=m==='auf'?L.length-1:+m[1];o.gt=tk;if(m==='auf'){o.auf=true;o.t0=tk;o.g=-1;g=sk.auf;ein=0;t=0;aus=g.aus||22}}
    if(o.g>=0){g=L[o.g];t=tk-o.gt;if(sk&&g===sk.auf)aus=g.aus||22;ein=g.ein||12;if(!g||t>=g.d){o.g=-1;o.ti=tk;g=null;if(m)A.zwang[p.slot]='steh'}}}
   if(m==='alt')return Z0;
   if(g){const Q=spur(g,X,t);Z=misch(Z,Q,weich(klemm(Math.min(ein?t/ein:1,(g.d-t)/aus),0,1)));if(g.fx)wirke(g.fx,S,X,t,g);wer=0}
   else if(sk&&sk.fx)wirke(sk.fx,S,X,tk,sk);
   if(wer==='s'&&sk&&sk.dreh)S.bwR=sk.dreh(tk);
   if(DM[c]&&DM[c].griff)Z=griff(Z,DM[c].griff);
   if(S.bwX){S.dx=S.bwX}
   S.bwA=1;S.v=Z;return Z};
  f.bwl=1;f.bwg=b0.bwg;f.schliff=b0.schliff;f.p191=b0.p191;BEW[c]=f}
 A.geste=(ci,text,d,L,z,ex,fx,o)=>{(G[ci]=G[ci]||[]).push(Object.assign({text,d,L,z,ex,fx},o));huelle(ci)};
 A.skin=(ci,n,o)=>{SK[ci+'/'+n]=o;huelle(ci)};
 A.warte=ci=>{const k=skin({ci});return k?Math.max(0,k.auf.d+50-110):0};   // so viel laenger wartet die Vorschau in der Heldenwahl auf den Auftritt
 A.hat=p=>!!skin(p);A.von=skin;
 // Helden ohne eigenen Vorspann (Rimor, Nell, Tova, Eskaron) zeigen dort eine ihrer Gesten
 const VS={13:1,14:2,15:2,16:1},vorGeste=(p,g,t,I,S,w)=>{const X={I,Z:I,S,p,w,tk:w.tk,c:p.ci,ci:p.ci,t},f=Math.max(1,g.d/84),k=t*f;if(k>=g.d)return I;return misch(I,spur(g,X,k),weich(klemm(Math.min(k/12,(g.d-k)/18),0,1)))};
 A.vorne=p=>!!skin(p)||!!VS[p.ci]&&p.ci!=='ek';A.gesten=ci=>(G[ci]||[]).length;
 // Vorspann im 3 gegen 3: Auftritt des Skins, danach seine Haltung. null = Skin ohne eigenen Auftritt
 A.vorspann=(p,t,I,S,w)=>{const sk=skin(p),q=!sk&&VS[p.ci];if(!sk&&!q)return null;if(q)return vorGeste(p,G[p.ci][q-1],t,I,S,w);const g=sk.auf,X={I,Z:I,S,p,w,tk:w.tk,c:p.ci,ci:p.ci,t};let Z=leben(X,sk.K||(sk.K=P(I,sk.st)),sk.l||{});X.Z=Z;if(sk.ex)Z=sk.ex(X,Z,w.tk)||Z;X.Z=Z;const f=Math.max(1,g.d/84);if(t*f<g.d)Z=mi(Z,spur(g,X,t*f),weich(klemm((g.d-t*f)/(g.aus||22),0,1)));return Z};
 A.vorspannFx=(p,t,o,W1,B)=>{const sk=skin(p),g=sk?sk.auf:G[p.ci][VS[p.ci]-1],f=Math.max(1,g.d/84);if(g.fx)for(let j=Math.ceil(t*f);j<(t+1)*f;j++)if(j<g.d)g.fx(j,o,W1,B)};
 return A})();
