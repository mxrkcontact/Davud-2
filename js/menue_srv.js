// Fallen Thrones - MENUE SURVIVAL: die lebende Szene hinter dem Startbild, solange SURVIVAL gewaehlt ist. Nur Bild, nie Spielregel, kein Ton, kein Netz.
// =====================================================================================
// Vier kurze Filme laufen im Kreis und blenden weich ineinander: 1 LAUF (der Held laeuft allein ein, das Tor oeffnet sich), 2 KAMPF, 3 TUERME, 4 BOSS mit dem ganzen Team.
// buehne3d.js ruft je Bild bau() (true = alles steht), dann bild() (Schritt, Kamera, Licht, Figuren, Malen) und nach() (2D-Ebene darueber). sicht(false) versteckt, weg() gibt alles frei.
// Die Helden kaempfen mit dem echten Spielcode in einer eigenen kleinen Welt (VORSCHAU.drin): so stimmen Schlaege und Effekte fuer jeden Helden, auch fuer spaetere.
// Die Monster sind Schauspieler: Bild ueber H3D.ally, Bewegung hier. An ihrem Platz steht je ein unsichtbarer Uebungsgegner, den die Attacken treffen.
// Stimmung: Fackellicht bei Nacht, Kamera wie aus der Hand, kleiner Ruck bei Treffern (S1c, vom Nutzer gewaehlt).
// Seite MITTENDRIN (survival_mittendrin.js): A.zeig('name') haelt einen Film fest und spielt ihn immer wieder, A.zeig(null) laesst wieder den Kreis laufen. Die Filme 5 bis 8 (menue_srv_szenen.js) gibt es nur dort, ihre Figuren entstehen erst dann (F.vor), je Bild ein Stueck.
// Je Welt ein eigener Platz, eigene Monster, Filme und Lichter (WE): 0 Atlantis steht hier, 1 Magma in menue_srv_magma.js (A.dazu, Baukasten A.K). Gebaut wird eine Welt erst, wenn sie gewaehlt ist.
// Beim Weltwechsel laeuft der alte Film weiter, bis die neue Welt fertig gebaut ist, dann blendet er weich hinueber.
// Masse: Welt wie im Kampf (x, z = y*1.25), Mitte des Platzes bei MX,MZ. Alles, was hier (lx,lz) heisst, zaehlt ab dieser Mitte: lz nach vorn, das grosse Tor steht bei lz=-268.
const MENUE_SRV=(()=>{
 const YS=1.25,MX=350,MZ=292.5,RX=335,RZ=268,A={tot:false},BREIT=46;
 const LICHTART={hemi:.8,sonne:.86,ton:'#b8c8ff',sterne:.95,glut:1.2};   // Mondlicht, Himmel und Flammen
 let still=false;try{still=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}   // wer am Geraet weniger Bewegung eingestellt hat, bekommt keinen Kameraruck
 const lerp1=(a,b,t)=>a+(b-a)*t,kl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sanft=u=>{u=kl(u);return u*u*(3-2*u)},naeh=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;

 // ---------------------------------------------------------- BAUKASTEN (Netze wie in arena3d.js, dort nicht nach aussen gegeben)
 let T=null,LOOK=null,B0=null;const CC={};
 const col=h=>{let c=CC[h];if(!c){const k=new T.Color(h);c=CC[h]=[k.r,k.g,k.b]}return c},mul=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
 const mkB=al=>({p:[],n:[],c:[],al:!!al});
 function quad(B,a,b,c,d,ca,cb,cc,cd){cb=cb||ca;cc=cc||ca;cd=cd||ca;const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  const P=[a,b,c,a,c,d],K=[ca,cb,cc,ca,cc,cd];for(let i=0;i<6;i++){const v=P[i],k=K[i];B.p.push(v[0],v[1],v[2]);B.n.push(nx,ny,nz);B.c.push(k[0],k[1],k[2]);if(B.al)B.c.push(k[3]===undefined?1:k[3])}}
 function box(B,x0,x1,y0,y1,z0,z1,o,s,u){s=s||o;u=u||s;quad(B,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],o);quad(B,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],u,u,s,s);quad(B,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],u,u,s,s);quad(B,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],u,u,s,s);quad(B,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],u,u,s,s)}
 function prism(B,x,z,y0,y1,r0,r1,n,cb,ct,rot=0,cap){for(let i=0;i<n;i++){const a=rot+i/n*6.2832,b=rot+(i+1)/n*6.2832,P=(w,r,y)=>[x+Math.cos(w)*r,y,z+Math.sin(w)*r];quad(B,P(b,r0,y0),P(a,r0,y0),P(a,r1,y1),P(b,r1,y1),cb,cb,ct,ct);if(r1>0)quad(B,[x,y1,z],P(b,r1,y1),P(a,r1,y1),P(a,r1,y1),cap||ct)}}
 function an(B,S,x,y,z,k=1,ry=0,rz=0){const c=Math.cos(ry),s=Math.sin(ry),d=Math.cos(rz),e=Math.sin(rz);for(let i=0;i<S.p.length;i+=3)for(const[Q,O,q]of[[S.p,B.p,1],[S.n,B.n,0]]){const X=Q[i]*d-Q[i+1]*e,Y=Q[i]*e+Q[i+1]*d,Z=Q[i+2],m=q?k:1;O.push((X*c+Z*s)*m+(q?x:0),Y*m+(q?y:0),(Z*c-X*s)*m+(q?z:0))}for(const v of S.c)B.c.push(v)}
 function mesh(B,mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));g.setAttribute('color',new T.Float32BufferAttribute(B.c,B.al?4:3));const m=new T.Mesh(g,mat);m.frustumCulled=false;return m}

 // ---------------------------------------------------------- DER PLATZ: Boden mit goldenem Ring, Mauern, Torhaus mit Gitter, Fackeln, Waechter, Nachthimmel. Aussehen wie die Survival-Karte
 const ST='#7fa6b0',SM='#4a727f',SD='#234552',GO='#d4b050',FEUER='#ff8a2a';
 // Fackeln und Feuerschalen: [lx, y, lz, Staerke]
 const LICHT=[[-150,50,-262,1],[150,50,-262,1],[-248,50,-262,1],[248,50,-262,1],[-70,58,-226,1.1],[70,58,-226,1.1],...[-180,-60,60,180].flatMap(z=>[[-329,50,z,1],[329,50,z,1]]),[-190,50,262,1],[-60,50,262,1],[60,50,262,1],[190,50,262,1],[-125,30,-150,1.5],[125,30,-150,1.5],[-185,30,115,1.5],[185,30,115,1.5]];
 // Feuerschein fest in die Ecken gerechnet: kostet beim Malen nichts und braucht keine echten Lichter
 const warmVon=LI=>(c,x,y,z,k=1)=>{let f=0;for(const q of LI){const d=Math.hypot(x-q[0],(y-q[1])*.8,z-q[2]),u=1-d/(105+30*q[3]);if(u>0)f+=u*u*q[3]}f=Math.min(1.25,f)*k;const o=B0||(B0=col(FEUER));return[c[0]*(1+f*.62)+o[0]*f*.17,c[1]*(1+f*.42)+o[1]*f*.16,c[2]*(1+f*.16)+o[2]*f*.1]};
 const warm=warmVon(LICHT);
 let P=null;   // der gezeigte Platz
 // Schein: runder Glanz (art 0), Lichtstrahl (1) oder Tor (2). Punkte: Flammen, Funken, Blasen, bewegt nur im Shader
 const scheinIn=g=>(x,y,z,w,h,c,a,art,dr=0)=>{const M=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{c0:{value:new T.Color(c)},uS:{value:a},uA:{value:art}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform vec3 c0;uniform float uS;uniform float uA;varying vec2 vU;void main(){vec2 p=vU*2.-1.;float a=uA<.5?pow(max(0.,1.-length(p)),1.6):uA<1.5?(1.-abs(p.x))*smoothstep(0.,.35,vU.y)*(.4+.6*vU.y):(1.-.75*vU.y)*(1.-p.x*p.x*.5);gl_FragColor=vec4(c0*a*uS,1.);\n#include <colorspace_fragment>\n}`,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));M.position.set(x,y,z);M.scale.set(w,h,1);M.rotation.z=dr;M.frustumCulled=false;M.renderOrder=3;g.add(M);return M.material.uniforms.uS};
 const punkteIn=g=>(pos,z,gr,vs,fs,blend,ro)=>{const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(pos,3));pg.setAttribute('z',new T.Float32BufferAttribute(z,1));pg.setAttribute('gr',new T.Float32BufferAttribute(gr,1));const m=new T.ShaderMaterial({uniforms:{uT:{value:0},uP:{value:1},uG:{value:1}},transparent:true,depthWrite:false,blending:blend,vertexShader:'attribute float z;attribute float gr;uniform float uT;uniform float uP;uniform float uG;varying float vZ;varying float vA;void main(){vec3 p=position;vZ=z;vA=1.;'+vs+'vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=gr*uP/max(1.,-m.z);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float uT;uniform float uG;varying float vZ;varying float vA;void main(){'+fs+'\n#include <colorspace_fragment>\n}'}),o=new T.Points(pg,m);o.frustumCulled=false;o.renderOrder=ro;g.add(o);return m.uniforms};
 // Lichthof und Flamme fuer eine Liste [x, y, z, Staerke]
 const flammen=(pk,LI)=>{const fp=[],hp=[],fz=[],fg=[],hg=[];LI.forEach(([x,y,z,k],i)=>{fp.push(x,y+(k>1.2?8:7),z);hp.push(x,y+4,z);fz.push((i*.37)%1);fg.push(k>1.2?34:21);hg.push(k>1.2?150:96)});
  return[pk(hp,fz,hg,'vA=.8+.2*sin(uT*.19+z*50.)*sin(uT*.07+z*20.);','float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.2)*.34*vA*uG;gl_FragColor=vec4(vec3(1.,.42,.1)*a,1.);',T.AdditiveBlending,3.2),
  pk(fp,fz,fg,'','vec2 p=gl_PointCoord*2.-1.;p.y=-p.y;p.x+=(sin(uT*.23+vZ*40.+p.y*4.)*.13+sin(uT*.41+vZ*70.+p.y*7.)*.06)*(p.y+1.);float w=.44*(1.-smoothstep(-.55,.95+.1*sin(uT*.3+vZ*30.),p.y))*smoothstep(-1.,-.5,p.y)+.001;float d=abs(p.x)/w;if(d>1.)discard;vec3 c=mix(vec3(1.,.93,.55),vec3(1.,.34,.05),smoothstep(.15,.95,d*.7+max(0.,p.y)*.7));gl_FragColor=vec4(c,1.);',T.NormalBlending,3.3)]};
 function platz(q){const Bo=mkB(),B=mkB(),G=mkB(),F=mkB(),Gi=mkB(),l=col(ST),m=col(SM),d=col(SD),go=col(GO),gd=mul(go,.55);let sd=77;const r=()=>(sd=sd*16807%2147483647)/2147483647;
  // Boden: dunkle Fuge, darauf Platten mit leiser Unruhe. Um die Mitte ein goldener Ring und ein Stern
  const f0=mul(col('#123240'),.9),S=33.5;quad(Bo,[-RX-60,-1,RZ+60],[RX+60,-1,RZ+60],[RX+60,-1,-RZ-90],[-RX-60,-1,-RZ-90],f0);
  for(let i=0;i<20;i++)for(let j=0;j<18;j++){const x=-RX+i*S,z=-RZ-34+j*S,c=mul(col((i+j)%2?'#5f98a0':'#548b95'),.72+r()*.2),e=.9,p=(a,b)=>[a,(r()<.04?-.5:0),b],w=(a,b)=>warm(c,a,0,b),x1=x+S-e,z1=z+S-e;quad(Bo,p(x+e,z1),p(x1,z1),p(x1,z+e),p(x+e,z+e),w(x+e,z1),w(x1,z1),w(x1,z+e),w(x+e,z+e))}
  const ring=(r0,r1,c,y,n=56)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,u=(w,R)=>[Math.cos(w)*R,y,Math.sin(w)*R];quad(Bo,u(b,r1),u(a,r1),u(a,r0),u(b,r0),c)}};
  ring(88,96,mul(go,.85),.5);ring(96,98,mul(d,.7),.45);ring(40,43,mul(go,.7),.5,36);for(let i=0;i<8;i++){const a=i/8*6.2832,R=i%2?74:86,u=(w,k)=>[Math.cos(w)*k,.5,Math.sin(w)*k];quad(Bo,u(a,R),u(a-.09,44),u(a+.09,44),u(a+.09,44),mul(go,.75))}
  // Mauern: Felder mit Steinreihen, Sockel, Zinnen, Goldleiste. s = Seite 0 Nord 1 Sued 2 West 3 Ost, u laeuft entlang der Mauer
  const ort=(s,u,t)=>s===0?[u,-RZ+t]:s===1?[-u,RZ-t]:s===2?[-RX+t,-u]:[RX-t,u];
  const feld=(s,u0,u1,y0,y1,t,c)=>{const a=ort(s,u0,t),b=ort(s,u1,t),w=(p,y,k)=>warm(mul(c,k),p[0],y,p[1]);quad(B,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],w(a,y0,.8),w(b,y0,.8),w(b,y1,1),w(a,y1,1))};
  const klotz=(s,u,b,y0,y1,t0,t1,c,cs)=>{const M=mkB(),a=ort(s,u-b,t0),e=ort(s,u+b,t1);box(M,Math.min(a[0],e[0]),Math.max(a[0],e[0]),y0,y1,Math.min(a[1],e[1]),Math.max(a[1],e[1]),c,cs||mul(c,.8),cs||mul(c,.62));for(let i=0;i<M.p.length;i+=3){const w=warm([M.c[i],M.c[i+1],M.c[i+2]],M.p[i],M.p[i+1],M.p[i+2],.8);M.c[i]=w[0];M.c[i+1]=w[1];M.c[i+2]=w[2]}an(B,M,0,0,0)};
  for(let s=0;s<4;s++){const L=s<2?RX:RZ,n=Math.round(L*2/42),w=L*2/n;
   for(let i=0;i<n;i++){const u0=-L+i*w,u1=u0+w,mi=(u0+u1)/2;if(s===0&&Math.abs(mi)<BREIT+8)continue;
    for(let j=0;j<5;j++){const o=j%2?.5:0;for(const[a,b]of o?[[0,.5],[.5,1]]:[[0,1]])feld(s,u0+a*w+.6,u0+b*w-.6,j*14.4+.6,(j+1)*14.4-.4,0,mul(mix(m,d,.25+r()*.3),.86+r()*.2))}
    feld(s,u0,u1,0,72,-1.2,mul(d,.5));klotz(s,mi,w*.27,72,86,-14,2,m,mul(m,.72));if(i%2===0&&!(s===0&&Math.abs(u0)<BREIT+14)){klotz(s,u0,7,0,80,-6,7,l,m);klotz(s,u0,9,80,85,-8,9,go,gd);klotz(s,u0,9.5,0,8,-6,9.5,m,d)}}
   klotz(s,-L/2-(s?0:24),L/2-(s?0:24),69,72.5,-14,3,go,gd);klotz(s,L/2+(s?0:24),L/2-(s?0:24),69,72.5,-14,3,go,gd)}
  // Torhaus: zwei Tuerme, Sturz mit leuchtendem Auge, Banner, dahinter ein dunkler Gang mit gruenem Schein
  for(const s of[-1,1]){const x=s*70;for(let j=0;j<8;j++){const c=mix(m,d,.15+(j%2)*.18+r()*.12),M=mkB();box(M,x-24,x+24,j*15,(j+1)*15-.7,-RZ-20,-RZ+38,c,mul(c,.95),mul(c,.8));for(let i=0;i<M.p.length;i+=3){const w=warm([M.c[i],M.c[i+1],M.c[i+2]],M.p[i],M.p[i+1],M.p[i+2]);M.c.splice(i,3,...w)}an(B,M,0,0,0)}
   box(B,x-23,x+23,0,120,-RZ-19,-RZ+37,mul(d,.5));box(B,x-27,x+27,120,126,-RZ-23,-RZ+41,go,gd);for(const a of[-20,0,20])for(const b of[-18,8,34])if(a||b!==8)box(B,x+a-6,x+a+6,126,138,-RZ+b-6,-RZ+b+6,l,m);
   prism(B,x,-RZ+8,126,176,20,0,8,col('#1d5f7a'),col('#2f86a8'),.39);prism(B,x,-RZ+8,174,188,2.4,0,6,go,go);
   // Banner in Rot mit Goldrand
   const zf=-RZ+39.4,rt=col('#a3202c');quad(B,[x-11,60,zf],[x+11,60,zf],[x+11,112,zf],[x-11,112,zf],go);quad(B,[x-9,63,zf+.5],[x+9,63,zf+.5],[x+9,110,zf+.5],[x-9,110,zf+.5],mul(rt,.7),mul(rt,.7),rt,rt);quad(B,[x-11,60,zf],[x,50,zf],[x+11,60,zf],[x+11,60,zf],go);
   const D=mkB();for(const[a,h]of[[-4.5,14],[0,20],[4.5,14]]){box(D,a-1,a+1,0,h,0,.6,go);prism(D,a,.3,h,h+5,1.9,0,4,go,go)}box(D,-5.5,5.5,-1.5,.8,0,.6,go);box(D,-1,1,-14,0,0,.6,go);an(B,D,x,86,zf+1)}
  box(B,-BREIT,BREIT,70,100,-RZ-16,-RZ+16,l,m,d);box(B,-BREIT-2,BREIT+2,100,106,-RZ-20,-RZ+20,go,gd);for(let i=0;i<5;i++)box(B,-41+i*18,-31+i*18,106,117,-RZ-10,-RZ+14,l,m);
  for(const s of[-1,1])for(let i=0;i<4;i++){const a=i/4*1.57,b=(i+1)/4*1.57,x0=s*(BREIT-20+Math.sin(a)*0+20*(1-Math.cos(a))*0),h=y=>y;box(B,s>0?BREIT-14+i*3.5:-BREIT,s>0?BREIT:-BREIT+14-i*3.5,h(70-4*(i+1)),70-4*i,-RZ-12,-RZ+15,m,mul(m,.85),mul(d,.9))}
  {const D=mkB();prism(D,0,0,0,3,9,8,16,go,go);const E=mkB();prism(E,0,0,3,5,5,2,10,col('#ff5a2a'),col('#ffe08a'));const kipp=(Q,M)=>{for(let i=0;i<M.p.length;i+=3){const y=M.p[i+1],z=M.p[i+2];M.p[i+1]=-z;M.p[i+2]=y;const a=M.n[i+1],b=M.n[i+2];M.n[i+1]=-b;M.n[i+2]=a}an(Q,M,0,85,-RZ+16)};kipp(B,D);kipp(G,E)}
  box(B,-BREIT,BREIT,-.6,70,-RZ-90,-RZ-86,mul(d,.3));for(const s of[-1,1])box(B,s*BREIT-(s>0?0:3),s*BREIT+(s>0?3:0),0,72,-RZ-88,-RZ,mul(d,.5));
  // Gitter: eigene Gruppe, faehrt hoch
  const ei=col('#5a6670'),eh=col('#8a98a4');for(let x=-40;x<=40;x+=11.4)box(Gi,x-1.5,x+1.5,2,70,-1.5,1.5,eh,ei),prism(Gi,x,0,-3,2,0,2,4,ei,ei);for(const y of[12,32,52])box(Gi,-46,46,y-1.4,y+1.4,-2.3,-.6,eh,ei);
  // Zwei Waechter mit Dreizack auf Sockeln
  const wa=mkB(),wg=mkB();{const s1=mul(l,1.05),s2=m;box(wa,-15,15,0,10,-15,15,s2,d);box(wa,-12,12,10,14,-12,12,go,gd);prism(wa,0,0,14,42,10,7,8,s2,s1,.39);prism(wa,0,0,42,62,8,12,8,s1,s1,.39);prism(wa,0,0,62,65,12,5,8,s1,s1,.39);prism(wa,0,0,65,76,5.6,6.4,8,s1,s1,.39);prism(wa,0,0,76,84,6.6,1,8,go,go,.39);box(wa,-1,1,82,90,-6,6,go);
   prism(wa,15,6,0,92,1.4,1.4,6,go,go);for(const a of[-5,0,5])prism(wa,15+a,6,90,a?102:108,1.5,0,5,go,go);box(wa,9,21,88,90.4,5,7,go);for(const s of[-1,1]){const A1=mkB();prism(A1,0,0,0,22,3.6,3,6,s1,s2);an(wa,A1,s*11,60,1,1,0,s>0?-2.5:2.7)}for(const s of[-1,1])box(wg,s*2.4-1,s*2.4+1,70,72,5.4,6.6,col('#8ffcff'))}
  for(const s of[-1,1]){const M=mkB();an(M,wa,s*124,0,-228,1,0);for(let i=0;i<M.p.length;i+=3){const w=warm([M.c[i],M.c[i+1],M.c[i+2]],M.p[i],M.p[i+1],M.p[i+2],.8);M.c[i]=w[0];M.c[i+1]=w[1];M.c[i+2]=w[2]}an(B,M,0,0,0);an(G,wg,s*124,0,-228)}
  // Feuerschalen und Fackelhalter
  const kb=B.p.length;for(const[x,y,z,k]of LICHT)if(k>1.2){prism(B,x,z,0,4,9,8,8,ei,eh);prism(B,x,z,4,20,2.6,2.6,6,ei,eh);prism(B,x,z,20,28,4,11,10,gd,go,0,col('#ff9a3a'))}else{const M=mkB();prism(M,0,0,-12,0,1.6,3.2,6,ei,go,0,col('#ffb050'));an(B,M,x,y,z)}
  // Korallen und Bruchstuecke am Rand
  for(const[x,z,k,c]of[[-292,-226,1.5,'#e2507a'],[296,-218,1.4,'#ff8a3a'],[-300,8,1.1,'#b45ad0'],[302,120,1.3,'#e2507a'],[-292,226,1.4,'#ff8a3a'],[288,232,1.2,'#b45ad0'],[-190,-240,.9,'#b45ad0'],[196,-240,1,'#e2507a']])for(let i=0;i<7;i++){const a=i/7*6.28+r(),M=mkB(),c1=col(c);prism(M,0,0,0,(18+r()*14)*k,3.6*k,2.2*k,6,mul(c1,.6),c1,0,mix(c1,[1,1,1],.4));an(B,M,x+Math.cos(a)*4*k,0,z+Math.sin(a)*4*k,1,-a,-.15-r()*.45)}
  for(const[x,z,h,k]of[[-262,-110,46,1],[266,-20,30,1],[-268,130,24,1]]){box(B,x-15,x+15,0,7,z-15,z+15,l,m,d);prism(B,x,z,7,h,11,10,12,m,l);prism(B,x,z,h,h+6,10,5,12,l,m,.2)}
  for(let i=0;i<16;i++){const M=mkB(),b=3+r()*6;box(M,-b,b,0,b*1.1,-b*.7,b*.7,l,m,d);const s=i%4,u=(r()-.5)*(s<2?RX:RZ)*1.7,o=ort(s,Math.abs(u)<70&&s===0?170:u,14+r()*18);an(B,M,o[0],-1,o[1],1,r()*3,r()*.3)}
  // Ferne: dunkle Kuppeln und Tuerme der versunkenen Stadt
  for(const[x,z,R,h]of[[-420,-620,120,1],[380,-700,150,1],[-120,-900,200,1],[700,-520,100,1],[-760,-260,130,1],[780,60,140,1],[-700,320,120,1],[420,720,150,1],[-300,760,140,1]]){const c=mix(col('#1b6f86'),col('#123a52'),.45);prism(F,x,z,-12,R*.9,R,R,16,c,c);for(let i=0;i<5;i++)prism(F,x,z,R*.9+Math.sin(i/5*1.57)*R*.8,R*.9+Math.sin((i+1)/5*1.57)*R*.8,Math.cos(i/5*1.57)*R,Math.cos((i+1)/5*1.57)*R+.01,16,c,c);prism(F,x,z,R*1.65,R*2.2,6,0,6,c,c)}
  for(let i=0;i<14;i++){const a=i/14*6.28+.3,R=620+r()*260,c=mul(col('#175a70'),.8+r()*.3);prism(F,Math.cos(a)*R,Math.sin(a)*R,-12,150+r()*150,20+r()*16,14,8,c,c)}
  const g=new T.Group(),stoff=LOOK.stoff({satt:1.16}),bas=new T.MeshBasicMaterial({vertexColors:true}),fern=new T.MeshBasicMaterial({vertexColors:true});g.position.set(MX,0,MZ);
  const bo=mesh(Bo,stoff),ma=mesh(B,stoff);bo.receiveShadow=q>0;ma.receiveShadow=false;g.add(bo,ma,mesh(G,bas),mesh(F,fern));const ko=q?LOOK.kontur(B,kb,B.p.length,1.1):null;if(ko)g.add(ko);
  const gi=mesh(Gi,stoff);gi.position.set(0,0,-RZ+4);g.add(gi);
  // Himmel: tiefe Nacht oben, am Horizont das Leuchten der Stadt
  const sg=new T.SphereGeometry(2400,24,18),sp=sg.attributes.position,sc=new Float32Array(sp.count*3),H0=[col('#030a1c'),col('#0a3152'),col('#2a93a0')];for(let i=0;i<sp.count;i++){const h=sp.getY(i)/2400;sc.set(h<.02?H0[2]:h<.24?mix(H0[2],H0[1],(h-.02)/.22):mix(H0[1],H0[0],Math.min(1,(h-.24)/.4)),i*3)}
  sg.setAttribute('color',new T.BufferAttribute(sc,3));const himmel=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}),hm=new T.Mesh(sg,himmel);hm.renderOrder=-5;hm.frustumCulled=false;g.add(hm);
  const schein=scheinIn(g),punkte=punkteIn(g);
  const tor=schein(0,36,-RZ-60,BREIT*2,74,'#5affa8',.8,2),torB=schein(0,34,-RZ+20,210,150,'#4affa0',.2,0);if(q){schein(-150,190,-RZ-70,90,520,'#6fd8e8',.13,1,-.3);schein(120,200,-RZ-90,120,540,'#6fd8e8',.11,1,-.22)}
  const boden=schein(0,1.4,-RZ+62,190,150,'#3aff98',.3,0);{const M=g.children[g.children.length-1];M.rotation.set(-Math.PI/2,0,0)}
  const U=[...flammen(punkte,LICHT)];
  {const n=q?150:70,a=[],z=[],s=[];for(let i=0;i<n;i++){a.push((r()-.5)*RX*1.9,r()*230,(r()-.5)*RZ*1.9);z.push(r());s.push(.9+r()*1.5)}U.push(punkte(a,z,s,'float w=step(.55,z);p.y=mod(p.y+uT*(w>.5?.55:.3)*(.6+z*.8),230.);p.x+=sin(uT*.013*(.6+z)+z*40.)*9.;p.z+=cos(uT*.01*(.5+z)+z*70.)*6.;vA=smoothstep(0.,16.,p.y)*smoothstep(230.,170.,p.y);','float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4((vZ>.55?vec3(1.,.55,.16):vec3(.6,.95,1.))*vA*(d<.25?.9:.4),1.);',T.AdditiveBlending,3.5))}
  return{g,gi,U,tor,torB,boden,himmel,fern,stoff,bauten:null,pf:[],kg:[]}}
 // Bauten: dieselben Formen wie im Spiel (bauten3d.js). Fehlen sie oder aendert sich dort etwas, laeuft die Szene ohne sie weiter
 const BAU0=[['arrow',-62,-62,3],['mortar',64,-46,3],['arrow',-100,-150,2],['spawn',92,-128,3]];
 function bauten(P,BAU,q){const G=new T.Group(),L=[];try{const K={T,LOOK,q,mkB,quad,box,prism,an,mesh,colL:col,mul,mixc:mix,wa:(c,a)=>[c[0],c[1],c[2],a],hs:(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}};BAU3D.dreiecke(K);
   const mat=LOOK.stoff({satt:1.25}),X={F:new Map(),mat},nz=(F,c)=>{const g=new T.Group(),m=new T.Mesh(F.g,mat);m.castShadow=c;m.frustumCulled=false;g.add(m);if(F.kg&&q){const k=new T.Mesh(F.kg,F.km);k.renderOrder=.2;k.frustumCulled=false;g.add(k)}return g};
   for(const[ty,x,z,lv]of BAU){const F=BAU3D.form(X,ty,lv,0),o={ty,x,z,g:new T.Group(),kopf:null,aim:Math.atan2(-RZ-z,-x),sh:0,cd:30+L.length*17,hy:F.hy};o.g.add(nz(F.b,q>0));if(F.h){o.kopf=nz(F.h,false);o.kopf.position.y=F.hy;o.g.add(o.kopf)}else o.g.rotation.y=-.6;const s=(BAU3D.GR&&BAU3D.GR[lv-1]||1.2)*1.12;o.s=s;o.g.scale.set(s,s,s);o.g.position.set(MX+x,0,MZ+z);G.add(o.g);L.push(o)}}
  catch(e){console.warn('Menueszene ohne Bauten',e);L.length=0}
  // Pfeile und Kugeln: wenige feste Netze
  const B=mkB(),h=col('#c89a5a'),e=col('#f0f6ff');box(B,-8,5,-.5,.5,-.5,.5,h);prism(B,0,0,0,0,0,0,3,h,h);quad(B,[5,-1.4,0],[10,0,0],[5,1.4,0],[5,1.4,0],e);quad(B,[5,1.4,0],[10,0,0],[5,-1.4,0],[5,-1.4,0],e);quad(B,[5,0,-1.4],[10,0,0],[5,0,1.4],[5,0,1.4],e);quad(B,[5,0,1.4],[10,0,0],[5,0,-1.4],[5,0,-1.4],e);box(B,-9,-5,-2,2,-.2,.2,col('#ff6a4a'));
  const K1=mkB(),kc=col('#20242e');prism(K1,0,0,-4,0,2.6,4,8,kc,kc);prism(K1,0,0,0,4,4,2.4,8,mul(kc,1.6),kc);const bm=new T.MeshBasicMaterial({vertexColors:true});for(let i=0;i<5;i++){const m=mesh(B,bm);m.visible=false;G.add(m);P.pf.push(m)}for(let i=0;i<2;i++){const m=mesh(K1,bm);m.visible=false;G.add(m);P.kg.push(m)}
  G.visible=false;P.bauten={G,L}}

 // ---------------------------------------------------------- SCHAUSPIELER
 const wx=lx=>MX+lx,wy=lz=>(MZ+lz)/YS;
 // Mitspieler fuer den letzten Film: die zwei MITSTREITER aus der Heldenauswahl (survival_bots.js), dieselben stehen auch in der Runde
 const HOCH={15:1.35};   // HOCH: Tova traegt eine Reiterin, im ersten Film geht die Kamera fuer sie weiter weg
 const alle=ci=>typeof SBOT!=='undefined'?SBOT.dabei(ci):[0,8,4].filter(c=>c!==ci).slice(0,2);   // nur die eingeschalteten. Im Film ist Platz fuer zwei, Nummer 3 kommt erst in der Runde dazu
 const team=ci=>alle(ci).slice(0,2),wer=ci=>[ci,...alle(ci)].join();
 function held(s,ci,lx,lz){const V0=s.V,slot=V0.P.length,p=mkWP(slot,ci);Object.assign(p,{team:0,bot:false,t:'hero',isHero:true,id:900+slot,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x:wx(lx),y:wy(lz)});p.base=p.maxhp=p.hp=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci));p.st.crit=-1;p.evo=[-1,-1,-1,-1];p.evoQ=[];p.ka=V0.frame;p.uc=0;p.v0=AH.W[ci].v||.9;p.bl=-Math.PI/2;p.aim=-Math.PI/2;V0.P.push(p);s.H.push(p);return p}
 // Monster m und sein unsichtbarer Uebungsgegner q. hp = Treffer bis zum Fall
 const WS={fisch:16,krabbe:18,aal:22,ritter:22,kraken:34,tkraken:44,ktent:44},REICH={fisch:30,krabbe:34,aal:96,ritter:38,kraken:170,tkraken:190,ktent:92},TEMPO={fisch:.95,krabbe:.72,aal:.85,ritter:.7,kraken:.3,tkraken:.3,ktent:0},RAD={fisch:9,krabbe:12,aal:9,ritter:12,kraken:34,tkraken:44,ktent:13};
 // Angriffe der Bosse: [ma, Trefferbild, Ende danach, Art des Effekts, Wucht], dazu die Dauer des Gebruells. Beim Neuen nicht a1: der lang gestreckte Arm zeigt der tiefen Filmkamera nur seine schwarze Kontur
 const ZUEGE={kraken:[['a1',34,22,'wucht',3.2],['a2',34,22,'wucht',3.2]],tkraken:[['a7',98,66,'peitsche',4],['a2',34,28,'tinte',2.2]]},WUTT={kraken:56},SCHUSS={aal:'blitz'};
 // Der grosse KRAKEN aus dem Spiel (survival_kraken.js, monster3d_kraken.js) mit seinen Tentakeln. Fehlt er oder ist er mit ?kraken=0 aus, spielt der alte. BG = Groesse der Bosse im Film
 const neuK=()=>typeof KRAKEN3!=='undefined'&&!!KRAKEN3&&!!H3D.NEU.tkraken,BG={tkraken:.96};
 // Seine Formen Stueck fuer Stueck bauen, damit das Startbild dabei nicht stockt
 function*krakenBau(){for(const kd of['tkraken','ktent']){const C=KRAKEN3.farben(kd,0,0),FO=H3D.form;if(FO.hat(C.key)||typeof STUECK3==='undefined'||!STUECK3)continue;const j=STUECK3.neu(C.key,FO.q,STUECK3.figur(kd,C,KRAKEN3.GEN[kd](C)));let g;while(!(g=STUECK3.weiter(j,3)))yield;if(!FO.hat(C.key)){g.userData.mon3=1;FO.setz(C.key,g)}yield}}
 function monster(s,kind,lx,lz,o={}){const V0=s.V,slot=V0.P.length,q=mkWP(slot,8);Object.assign(q,{team:1,bot:false,t:'hero',isHero:true,id:900+slot,deaths:0,cd2:0,cd2m:1,rsp:0,item:null,stun:0,kvx:0,kvy:0,invis:0,x:wx(lx),y:wy(lz)});q.maxhp=q.hp=q.base=4000;q.evo=[-1,-1,-1,-1];q.evoQ=[];q.ka=V0.frame;q.gone=true;V0.P.push(q);
  const m=Object.assign({kind,art:kind,act:'weg',at:0,x:lx,z:lz,x0:lx,z0:lz,a:Math.PI/2,f:1,flash:0,hp:2,hp0:o.hp||2,maxhp:3,o:-1,mon:true,ws:WS[kind],cd:20,ab:0,kx:0,kz:0,sp:0,q,boss:!!ZUEGE[kind],nr:s.M.length,lauf:false,neu:0},o);m.hp=m.hp0;s.M.push(m);return m}
 const lebt=m=>m.act!=='weg'&&m.act!=='die'&&m.act!=='rise';
 const naechst=(L,x,z)=>{let b=null,d=1e9;for(const e of L){const u=Math.hypot(e.x-x,e.z-z);if(u<d){d=u;b=e}}return[b,d]};
 function auf(s,m){m.act=m.lauf?'walk':'rise';m.at=0;m.x=m.x0;m.z=m.z0;m.hp=m.hp0;m.cd=16;m.kx=m.kz=0;const h=s.H[0];m.a=Math.atan2(h.y*YS-MZ-m.z,h.x-MX-m.x);if(!m.lauf)s.fx.push({k:'auf',x:m.x,z:m.z,g:m.boss?2.4:1})}
 // Lager: Monster gehen friedlich zwischen ihren Punkten m.weg hin und her und bleiben dort kurz stehen
 function streife(m){if(m.ruh>0){m.ruh--;if(m.act!=='idle'){m.act='idle';m.at=0}return}const[x,z]=m.weg[m.wi],d=Math.hypot(x-m.x,z-m.z);if(d<4){m.wi=(m.wi+1)%m.weg.length;m.ruh=70+m.nr*37%110;return}
  const w=Math.atan2(z-m.z,x-m.x),v=(TEMPO[m.kind]||.7)*.5;m.a=naeh(m.a,w,.06);m.f=Math.cos(m.a)>=0?1:-1;m.x+=Math.cos(w)*v;m.z+=Math.sin(w)*v;if(m.act!=='walk'){m.act='walk';m.at=0}}
 function monSchritt(s,m){if(m.act==='weg'){if(s.t>=m.ab&&!m.aus)auf(s,m);return}m.at++;if(m.flash>0)m.flash--;
  if(m.act==='die'){if(m.at>(m.boss?96:30)){m.act='weg';m.ab=s.t+(m.neu||1e9)}return}
  if(m.act==='rise'){if(m.at>=(m.boss?60:m.tent?30:24)){m.act='walk';m.at=0}return}
  if(m.friede){streife(m);return}
  m.x+=m.kx;m.z+=m.kz;m.kx*=.8;m.kz*=.8;
  if(m.act==='hit'){if(m.at>12){m.act='walk';m.at=0}return}
  if(m.tent){tentSchritt(s,m);return}
  if(m.ma==='wut'||m.ma==='auf'){if(m.at>=m.maT){m.ma='';m.act='idle';m.at=0;m.cd=30}return}
  const Z=s.H.map(h=>({x:h.x-MX,z:h.y*YS-MZ})),[h,d]=naechst(Z,m.x,m.z),w=Math.atan2(h.z-m.z,h.x-m.x);m.a=naeh(m.a,m.boss?Math.PI/2+kl(Math.atan2(Math.sin(w-Math.PI/2),Math.cos(w-Math.PI/2)),-.45,.45):w,m.boss?.05:.12);m.f=Math.cos(m.a)>=0?1:-1;if(m.cd>0)m.cd--;
  if(m.act==='attack'){const zg=m.boss&&(ZUEGE[m.kind].find(q=>q[0]===m.ma)||ZUEGE[m.kind][0]);if(m.at===m.ws){s.fx.push({k:zg?zg[3]:SCHUSS[m.kind]||'schlag',x:m.x,z:m.z,zx:h.x,zz:h.z});if(zg)ruck(s,zg[4])}if(m.at>m.ws+(zg?zg[2]:16)){m.act='idle';m.ma='';m.at=0;m.cd=m.boss?46:34+m.nr*7%30}return}
  if(d>REICH[m.kind]){const v=TEMPO[m.kind]*(m.sp||1);m.x+=Math.cos(w)*v;m.z+=Math.sin(w)*v;if(m.act!=='walk'){m.act='walk';m.at=0}
   for(const o of s.M)if(o!==m&&lebt(o)){const dx=m.x-o.x,dz=m.z-o.z,e=Math.hypot(dx,dz)||1,n=RAD[m.kind]+RAD[o.kind]+4;if(e<n&&!m.boss){m.x+=dx/e*.5;m.z+=dz/e*.5}}}
  else if(m.cd<=0){m.act='attack';m.at=0;if(m.boss){const Z=ZUEGE[m.kind],q=Z[m.zug=((m.zug??-1)+1)%Z.length];m.ma=q[0];m.ws=q[1]}}else if(m.act!=='idle'){m.act='idle';m.at=0}}
 // Tentakel stehen fest, drehen sich zum naechsten Helden und schlagen lang auf den Boden
 function tentSchritt(s,m){m.x=m.x0;m.z=m.z0;m.kx=m.kz=0;const[h,d]=naechst(s.H.map(h=>({x:h.x-MX,z:h.y*YS-MZ})),m.x,m.z);if(m.act==='attack'){if(m.at===m.ws){s.fx.push({k:'peitsche',x:m.x,z:m.z,zx:h.x,zz:h.z,w:m.a,l:78,g:.6});ruck(s,1.6)}if(m.at>m.ws+28){m.act='idle';m.ma='';m.at=0;m.cd=54+m.nr*13%30}return}
  m.a=naeh(m.a,Math.atan2(h.z-m.z,h.x-m.x),.08);if(m.act!=='idle'){m.act='idle';m.at=0}if(--m.cd<=0&&d<REICH.ktent){m.act='attack';m.ma='a1';m.at=0}}
 function getroffen(s,m,vx,vz,k=1){if(!lebt(m)||s.t-(m.gt||-99)<9)return;m.gt=s.t;m.flash=6;s.fx.push({k:'treffer',x:m.x,z:m.z,h:m.boss?52:20,g:k});ruck(s,m.boss?1.1:1.5*k);if(m.boss)return;m.hp--;const l=Math.hypot(vx,vz)||1;m.kx=vx/l*2.2*k;m.kz=vz/l*2.2*k;
  if(m.hp<=0){m.act='die';m.at=0;ruck(s,2.2)}else if(m.act!=='attack'||m.at<m.ws-4){m.act='hit';m.at=0}}
 const ruck=(s,k)=>{s.ruck=Math.max(s.ruck,k)};

 // Ein Schritt der Helden mit dem echten Kampfcode, dieselbe Reihenfolge wie in vorschau.js. s.ki(p,s) liefert die Tasten
 const LEER=()=>({ax:0,ay:0});
 const halt=L=>{let j=0;for(let i=0;i<L.length;i++){const o=L[i];if(o.l>0)L[j++]=o}L.length=j};
 function kampf(s){VORSCHAU.drin(s,()=>{const V0=Wv;V0.frame++;parts.length=0;for(const f of fxs)f.l--;halt(fxs);
   for(const m of s.M){const q=m.q;q.gone=!lebt(m);q.x=wx(m.x);q.y=wy(m.z);q.hp=q.maxhp;q.hpv=q.hp;q.inv=q.stun=q.flash=q.kvx=q.kvy=q.stp=0;q.frz=q.langs=q.fest=0;q.act='idle';q.down=false}
   arEnemies();
   for(const p of s.H){let i=s.ki(p,s)||LEER();p.hp=p.maxhp;p.st.spd=s.tempo/p.v0;if(p.stun>0){p.stun--;i=LEER()}V0.M=V0.en[p.slot]||[];updWP(p,i);arCollide(p);if(p.invis>0)p.invis--;const b=s.M[0];if(b&&b.boss){const z=(MZ+b.z+(b.kind==='tkraken'?76:62))/YS;if(p.y<z)p.y=z}}   // niemand rennt durch den Boss hindurch
   
   updTowers();updAllies();updWProj();V0.M=[];texts.length=0;
   for(const m of s.M){const q=m.q;if(q.hp<q.maxhp-.5||q.flash>0){const[h]=naechst(s.H.map(p=>({x:p.x-MX,z:p.y*YS-MZ})),m.x,m.z);getroffen(s,m,m.x-h.x,m.z-h.z)}}});
  for(const p of s.H){const dx=p.x-(p.wx0??p.x),dy=(p.y-(p.wy0??p.y))*YS,d=Math.hypot(dx,dy),at=!!p.rush||!!p.mv&&isAtk(p);p.wx0=p.x;p.wy0=p.y;if(at)p.bl=naeh(p.bl,p.aim,.5);else if(d>.2&&d<14&&p.act!=='hit')p.bl=naeh(p.bl,Math.atan2(dy,dx),.22);else if(p.schau!=null)p.bl=naeh(p.bl,p.schau,.12)}}
 const frei=p=>!isAtk(p)&&!p.luft&&!p.rush&&!(p.dash>0);
 const zu=(p,lx,lz,nah=4)=>{const dx=wx(lx)-p.x,dz=MZ+lz-p.y*YS,L=Math.hypot(dx,dz);return L>nah?{ax:dx/L,ay:dz/L,L}:{ax:0,ay:0,L}};
 // Kampf-Kopf: naechstes Monster suchen, heran, zuschlagen. o.heim haelt den Helden in der Naehe eines Ortes
 function kaempfe(p,s,o={}){const L=s.M.filter(lebt),px=p.x-MX,pz=p.y*YS-MZ,[m,d]=naechst(L,px,pz),i=LEER();if(!m){if(o.heim){const z=zu(p,o.heim[0],o.heim[1],10);i.ax=z.ax*.8;i.ay=z.ay*.8}return i}
  const F=AH.form(p,'light'),R=Math.max(24,Math.min(F.r*(F.f==='faecher'?.8:.6),92))+(m.boss?26:0);p.schau=Math.atan2(m.z-pz,m.x-px);
  if(d>R&&(!o.heim||Math.hypot(m.x-o.heim[0],m.z-o.heim[1])<(o.weit||90))){const z=zu(p,m.x,m.z,R);i.ax=z.ax;i.ay=z.ay}else if(o.heim&&d>R){const z=zu(p,o.heim[0],o.heim[1],12);i.ax=z.ax*.7;i.ay=z.ay*.7}
  if(!frei(p)||s.t<(p.zug||0))return i;
  if(o.ulti&&s.t>=o.ulti&&!p.ug&&d<R+60){p.uc=100;p.ug=1;i.ulti=true;p.zug=s.t+30;return i}
  if(o.spez&&s.t>=o.spez&&p.cd<=0&&d<Math.max(R+20,AH.form(p,'special').r||0)){i.special=true;p.zug=s.t+20;return i}
  if(d<=R+10){i.light=true;p.amo=3;p.zug=s.t+(o.takt||18)}return i}

 // ---------------------------------------------------------- KAMERA: weiche Fahrt durch Schluesselbilder [t, Ort x y z, Blickpunkt x y z, Oeffnung, Rolle]
 function fahrt(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=kl((t-a[0])/h),z=K[i-1]||a,c=K[i+2]||b,o=[],u2=u*u,u3=u2*u;
  for(let j=1;j<9;j++){const m0=z===a?(b[j]-a[j])/h*.6:(b[j]-z[j])/(b[0]-z[0]),m1=c===b?(b[j]-a[j])/h*.6:(c[j]-a[j])/(c[0]-a[0]);o.push((2*u3-3*u2+1)*a[j]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*b[j]+(u3-u2)*h*m1)}return o}

 // ---------------------------------------------------------- DIE VIER FILME. folge: Kamera zaehlt ab dem Helden, sonst ab der Mitte des Platzes
 const FILM0=[
  // 1 LAUF: tief vor dem Helden her, an den Feuern vorbei, dann um ihn herum hinter ihn: das Tor geht auf
  {n:'lauf',dauer:470,folge:.3,start(s,ci){s.tempo=1.2;const p=held(s,ci,-225,150);p.bl=.1;s.pfad=[[-60,196],[52,150],[66,60],[20,-20],[0,-96]];s.pi=0;s.ki=p=>{const z=s.pfad[s.pi];if(!z){p.schau=-Math.PI/2;return LEER()}const i=zu(p,z[0],z[1],s.pi<s.pfad.length-1?26:5);if(!i.ax&&!i.ay)s.pi++;return i};s.gitter=t=>sanft((t-330)/120)},
   kam:[[0,146,12,40,0,27,0,34,.06],[130,122,18,84,4,25,0,34,.02],[235,122,34,16,-4,26,-6,36,-.03],[330,56,48,138,-4,34,-30,38,0],[470,4,32,158,0,54,-90,44,0]]},
  // 2 KAMPF: im Kreis um den Helden, dabei immer naeher
  {n:'kampf',dauer:520,folge:.1,start(s,ci){s.tempo=1.15;held(s,ci,0,20);monster(s,'fisch',64,-24,{ab:4,neu:50,hp:2});monster(s,'krabbe',-74,-30,{ab:20,neu:80,hp:3});monster(s,'fisch',-20,96,{ab:70,neu:50,hp:2});monster(s,'aal',88,64,{ab:110,neu:90,hp:2});monster(s,'fisch',-88,46,{ab:150,neu:60,hp:2});monster(s,'krabbe',44,-78,{ab:40,neu:70,hp:2});monster(s,'fisch',-46,-84,{ab:60,neu:60,hp:1});
    s.ki=p=>kaempfe(p,s,{heim:[0,10],weit:84,spez:90,ulti:300});s.gitter=()=>1},
   kam:[[0,158,20,112,-4,28,-10,41,-.05],[150,46,26,152,0,27,-8,37,.03],[300,-112,36,112,2,28,-4,37,-.03],[420,-146,58,-26,4,24,2,38,0],[520,-96,100,-116,0,16,0,38,.02]]},
  // 3 TUERME: Kran vom Fuss des Bogenturms hinauf ueber den Platz. Die Welle stroemt aus dem Tor in das Feuer der Tuerme
  {n:'tuerme',dauer:520,bauten:true,folge:0,start(s,ci){s.tempo=1.1;held(s,ci,4,18);const A0=['fisch','fisch','krabbe','fisch','aal','fisch','krabbe','fisch','fisch'];for(let i=0;i<A0.length;i++)monster(s,A0[i],(i*29%50)-25,-292,{ab:i*26,neu:70,hp:2,lauf:true,sp:1.35});s.ki=p=>kaempfe(p,s,{heim:[4,4],weit:70,spez:150});s.gitter=()=>1;s.pf=[];s.kn={kind:'knight',act:'walk',at:0,x:62,z:-100,a:-1.2,f:1,o:0,flash:0,cd:0}},
   kam:[[0,-116,10,26,-56,58,-84,44,.07],[120,-84,30,84,-40,50,-100,43,.03],[290,-8,96,176,-4,24,-96,41,0],[420,30,118,168,0,20,-100,40,-.02],[520,70,122,142,-6,20,-104,40,-.03]]},
  // 4 BOSS: das Team laeuft in einer Reihe, vor ihm steigt der Kraken auf und bruellt, dann greifen alle an
  {n:'boss',dauer:600,folge:0,start(s,ci){s.tempo=1.05;const T4=team(ci),pl=[[0,118],[-50,140],[112,88]];[ci,...T4].forEach((c,i)=>{const p=held(s,c,pl[i][0],pl[i][1]);p.platz=[[0,2],[-56,-6],[56,-2]][i];p.i4=i});const nk=neuK();monster(s,nk?'tkraken':'kraken',0,-128,nk?{ab:46,hp:9,maxhp:9}:{ab:46});if(nk){monster(s,'ktent',-98,-62,{ab:196,tent:1,hp:7,maxhp:7,ws:44,cd:30});monster(s,'ktent',104,-54,{ab:212,tent:1,hp:7,maxhp:7,ws:44,cd:52})}
    s.ki=p=>{const z=zu(p,p.platz[0],p.platz[1],5);p.schau=-Math.PI/2;if(s.t<250||z.L>40&&s.t<300)return z.L>5?{ax:z.ax,ay:z.ay}:LEER();return kaempfe(p,s,{heim:p.platz,weit:200,spez:270+p.i4*26,ulti:p.i4===0||p.i4===2?330+p.i4*50:0,takt:22+p.i4*3})};s.gitter=()=>1},
   schritt(s){const k=s.M[0];if(s.t>14&&s.t<46)ruck(s,.4+s.t*.024);if(k.act==='rise'&&(k.at===2||k.at===20||k.at===38)){s.fx.push({k:'auf',x:k.x,z:k.z,g:3.2});ruck(s,3)}if(k.act==='walk'&&!k.bruell){k.bruell=1;k.act='attack';k.ma=k.kind==='tkraken'?'auf':'wut';k.maT=k.kind==='tkraken'?150:WUTT[k.kind]||50;k.at=0;s.fx.push({k:'bruell',x:k.x,z:k.z})}if((k.ma==='wut'||k.ma==='auf')&&k.at>10&&k.at<(k.ma==='auf'?58:44)){ruck(s,2.6);if(k.at%14===0)s.fx.push({k:'bruell',x:k.x,z:k.z})}},
   kam:[[0,74,18,22,0,28,120,38,-.05],[95,40,20,156,0,44,-40,42,.03],[200,-26,13,100,0,76,-128,52,-.055],[320,-76,46,178,-4,54,-90,46,-.02],[450,-50,62,216,0,54,-96,44,0],[600,30,56,236,0,58,-96,43,.015]],
   kamN:[[0,74,18,22,0,28,120,38,-.05],[95,42,18,176,0,68,-60,52,.03],[150,8,14,160,0,80,-110,57,-.01],[205,-26,12,150,0,80,-128,55,-.05],[320,-76,42,198,-4,78,-100,54,-.02],[450,-50,56,228,0,80,-100,54,0],[600,30,54,238,0,79,-100,52,.015]]}];   // kamN: der neue Kraken ist hoeher, die Kamera steht weiter weg

 // ---------------------------------------------------------- DIE WELTEN. platz(q) baut, licht wie LICHTART dazu Nebel und Lichtwelt, arten zum Vorzeichnen, leben(P,s,X) bewegt den Platz je Bild, farb = Farben der Effekte
 const WE=[{platz,FILME:FILM0,BAU:BAU0,licht:Object.assign(LICHTART,{welt:0,nebel:'#17606e',nah:380,fern:1500}),arten:['fisch','krabbe','aal','kraken'],farb:{auf:['#c8fff0','#2ab8c8','#bff4ee'],schlag:['#ffffff','#9fe8ff'],wucht:['#c8fbff','#2a8ac8','#6fa3a8','#d8ece4'],bruell:['#9ff4ff','#ffffff','#2a9ac8','#1a5a8a']},
  leben(P,s,t,tF){const gu=s.gitter(t);P.gi.position.y=gu*66;const pu=.85+.15*Math.sin(tF*.05);P.tor.value=(.35+.65*gu)*pu;P.torB.value=(.06+.2*gu)*pu;P.boden.value=(.08+.36*gu)*pu}}];
 const ST0=WE.map(()=>null);   // je Welt der Bau: {P, g Bauschritte, fertig, n Schritte bisher}
 let zeigt=0,ziel=0,FILME=FILM0;const D=()=>WE[zeigt];
 A.dazu=(w,d)=>{WE[w]=d;ST0[w]=null};A.hat=w=>!!WE[w];
 // Welche Welt das Startbild will (menue.js). Der alte Film laeuft weiter, bis die neue steht
 A.welt=w=>{if(WE[w])ziel=w};
 function umschalten(w){if(P){P.g.visible=false;if(P.bauten)P.bauten.G.visible=false}zeigt=w;P=ST0[w].P;FILME=WE[w].FILME}
 A.anteil=w=>{const b=ST0[w];return b&&b.fertig?1:b?Math.min(.96,b.n/26):0};

 // ---------------------------------------------------------- ABLAUF
 let S=null,nr=0,ciJ='',LT=-9,letzt=-9,SB=null,sbT=-99,sbL=45,runde=0,gitterU=0;
 function neu(i,ci){nr=i;ciJ=wer(ci);S=stand(FILME[i],ci);if(P&&P.bauten){for(const b of P.bauten.L){b.aim=Math.atan2(-RZ-b.z,-b.x);b.sh=0}}}
 function stand(F,ci){const s={F,t:0,V:null,G:null,art:'arena',d3:true,parts:[],texts:[],fxs:[],puppen:[],held:null,welt:0,H:[],M:[],fx:[],ruck:0,tempo:1,ki:()=>null,gitter:()=>0,k3:new Set(),fk:null};
  s.V={P:[],M:[],proj:[],tw:[],al:[],wave:1,phase:'fight',pt:0,bt:0,q:[],spT:0,frame:300,mid:1000,np:1,over:null,qn:0,banner:'',bsub:'',df:1,arena:true,am:'tdm',ami:0,world:0,timer:9e5,score:[0,0],feed:[],pk:[],pkT:1e9,egT:1e9,win:-1,en:[],cr:[],prin:[]};
  F.start(s,ci);s.V.np=s.V.P.length;s.held=s.H[0];const h=s.held;s.fk={x:h.x-MX,z:h.y*YS-MZ,x0:h.x-MX,z0:h.y*YS-MZ};return s}
 // Bauten schiessen auf das naechste Monster. Pfeil gerade, Kugel im Bogen
 function turmSchritt(s){if(!P.bauten)return;for(const b of P.bauten.L){if(b.sh>0)b.sh--;if(!b.kopf)continue;const L=s.M.filter(m=>lebt(m)&&m.z<b.z+80&&m.z>-262),[m,d]=naechst(L,b.x,b.z);if(!m)continue;b.aim=naeh(b.aim,Math.atan2(m.z-b.z,m.x-b.x),.12);if(--b.cd>0||d>230)continue;
   const mo=b.ty==='mortar';b.cd=mo?86:44;b.sh=8;const y=b.hy*b.s+5,T0=mo?40:Math.max(7,Math.round(d/8));s.pf.push({mo,x0:b.x+Math.cos(b.aim)*12,y0:y,z0:b.z+Math.sin(b.aim)*12,m,zx:m.x,zz:m.z,t:0,T:T0});s.fx.push({k:'schuss',x:b.x+Math.cos(b.aim)*15,z:b.z+Math.sin(b.aim)*15,y,g:mo?1.3:.6})}
  for(const f of s.pf){f.t++;if(!f.mo&&lebt(f.m)){f.zx=f.m.x;f.zz=f.m.z}if(f.t>=f.T){f.aus=1;if(f.mo){s.fx.push({k:'knall',x:f.zx,z:f.zz});ruck(s,2.6);for(const m of s.M)if(lebt(m)&&Math.hypot(m.x-f.zx,m.z-f.zz)<44){m.hp=1;getroffen(s,m,m.x-f.zx,m.z-f.zz,1.6)}}else getroffen(s,f.m,f.zx-f.x0,f.zz-f.z0,.7)}}s.pf=s.pf.filter(f=>!f.aus);
  // Ein Ritter der Kaserne haelt die linke Seite
  const k=s.kn,L=s.M.filter(m=>lebt(m)&&m.z>-150),[m,d]=naechst(L,k.x,k.z);k.at++;if(k.act==='light'){if(k.at===16&&m&&d<44)getroffen(s,m,m.x-k.x,m.z-k.z,.8);if(k.at>32){k.act='idle';k.at=0;k.cd=24}return}if(k.cd>0)k.cd--;if(!m)return;const w=Math.atan2(m.z-k.z,m.x-k.x);k.a=naeh(k.a,w,.15);if(d>30){k.act='walk';k.x+=Math.cos(w)*.75;k.z+=Math.sin(w)*.75}else if(k.cd<=0){k.act='light';k.at=0}else k.act='idle'}
 function schritt(s){s.t++;s.ruck*=.88;for(const m of s.M)monSchritt(s,m);if(s.F.schritt)s.F.schritt(s);if(s.pf)turmSchritt(s);kampf(s);const k=s.fk,h=s.held,f=s.F.folge;k.x0=k.x;k.z0=k.z;if(f){k.x+=(h.x-MX-k.x)*f;k.z+=(h.y*YS-MZ-k.z)*f}}

 // ---------------------------------------------------------- EFFEKTE aus der Warteschlange: gemalt mit den Werkzeugen aus effekte3d.js
 function effekte(s){const W=FX3.W,C=D().farb,EF=D().effekt;if(!W||!s.fx.length){s.fx.length=W?0:Math.min(s.fx.length,8);return}const rn=(a,b)=>a+Math.random()*(b-a);
  for(const e of s.fx){const x=MX+e.x,z=MZ+e.z,g=e.g||1;if(EF&&EF(e,x,z,g,W,rn))continue;
   if(e.k==='treffer'){W.stern(x,e.h,z,22*g,'#ffd060',8);W.spane(x,e.h,z,6,['#ffffff','#ffd060','#ff7a2a'],3.2)}
   else if(e.k==='auf'){W.bogen(1,x,1.4,z,{w:3.1416,r0:3,r1:32*g,l:18,c:C.auf[0],c2:C.auf[1]});for(let i=0;i<8*g;i++){const a=i/(8*g)*6.28;W.ball(x+Math.cos(a)*7*g,3,z+Math.sin(a)*7*g,rn(2,4)*g,C.auf[2],{vx:Math.cos(a)*.9*g,vz:Math.sin(a)*.9*g,vy:rn(.5,1.2)*g,l:26})}}
   else if(e.k==='schlag')W.spane(MX+e.zx,18,MZ+e.zz,4,C.schlag,2.4);
   else if(e.k==='blitz'){const n=9;for(let i=0;i<=n;i++){const u=i/n;W.stern(lerp1(x,MX+e.zx,u)+rn(-4,4),20+rn(-5,5),lerp1(z,MZ+e.zz,u)+rn(-4,4),i%2?8:12,'#7af0ff',7+i*.5)}W.stern(MX+e.zx,20,MZ+e.zz,24,'#c8fbff',10)}
   else if(e.k==='peitsche'){const w=e.w??Math.atan2(e.zz-e.z,e.zx-e.x),l=e.l||168;for(let j=1;j<4;j++){const u=l*j/3,a=x+Math.cos(w)*u,b=z+Math.sin(w)*u;W.bogen(1,a,1.4,b,{w:3.1416,r0:4,r1:(20+j*12)*g,l:16+j*3,c:C.wucht[0],c2:C.wucht[1]});for(let i=0;i<5;i++){const c=i/5*6.28+j;W.ball(a+Math.cos(c)*8*g,3,b+Math.sin(c)*8*g,rn(3,6)*g,C.wucht[3],{vx:Math.cos(c)*1.5*g,vz:Math.sin(c)*1.5*g,vy:rn(.5,1.4)*g,l:28})}}W.brocken(x+Math.cos(w)*l*.8,3,z+Math.sin(w)*l*.8,7,C.wucht[2],1.6*g)}
   else if(e.k==='tinte'){const a=MX+e.zx,b=MZ+e.zz;W.bogen(1,a,1.4,b,{w:3.1416,r0:4,r1:52,l:22,c:'#b48aff',c2:'#3a1450'});for(let i=0;i<12;i++){const c=i/12*6.28;W.ball(a+Math.cos(c)*9,8,b+Math.sin(c)*9,rn(5,9),i%2?'#2a1438':'#4a2468',{vx:Math.cos(c)*rn(.8,1.8),vz:Math.sin(c)*rn(.8,1.8),vy:rn(.4,1.2),l:36})}}
   else if(e.k==='wucht'){const w=Math.atan2(e.zz-e.z,e.zx-e.x),a=x+Math.cos(w)*48,b=z+Math.sin(w)*48;W.bogen(1,a,1.4,b,{w:3.1416,r0:6,r1:74,l:22,c:C.wucht[0],c2:C.wucht[1]});W.brocken(a,3,b,9,C.wucht[2],1.7);for(let i=0;i<9;i++){const c=i/9*6.28;W.ball(a+Math.cos(c)*12,3,b+Math.sin(c)*12,rn(4,7),C.wucht[3],{vx:Math.cos(c)*1.7,vz:Math.sin(c)*1.7,vy:.5,l:30})}}
   else if(e.k==='bruell'){for(const[r,l,c]of[[120,34,C.bruell[0]],[80,26,C.bruell[1]],[170,46,C.bruell[2]]])W.bogen(1,x,30,z,{w:3.1416,r0:14,r1:r,l,c,c2:C.bruell[3]})}
   else if(e.k==='schuss'){W.stern(x,e.y,z,12*g,'#ffe9a0',6);if(g>1)for(let i=0;i<4;i++)W.ball(x,e.y,z,rn(3,5),'#d8dce0',{vx:rn(-.5,.5),vz:rn(-.5,.5),vy:.6,l:24})}
   else if(e.k==='knall'){W.stern(x,14,z,46,'#ff9a30',10);W.stern(x,14,z,26,'#ffffff',6);W.bogen(1,x,1.4,z,{w:3.1416,r0:4,r1:54,l:18,c:'#ffd060',c2:'#ff5a20'});W.spane(x,8,z,14,['#ffffff','#ffd060','#ff6a20'],4.2);W.brocken(x,3,z,7,'#5a7a80',1.6);for(let i=0;i<9;i++){const c=i/9*6.28;W.ball(x+Math.cos(c)*8,4,z+Math.sin(c)*8,rn(4,7),'#4a5058',{vx:Math.cos(c)*1.2,vz:Math.sin(c)*1.2,vy:rn(.4,1),l:34})}}}
  s.fx.length=0}

 // ---------------------------------------------------------- FIGUREN
 const KB=new Map();
 // Die Trefferreaktion der Figuren (helden3d_gefuehl.js) rechnet mit dem Leben. Der Knechte-Weg gibt keins weiter, dann entstehen ungueltige Zahlen und die Figur fehlt im Bild des Treffers: hier ein festes mitgeben
 function zeigM(m,id,gr){const M=H3D.NEU[m.kind]&&H3D.NEU[m.kind].kn,h0=M&&M.h;if(h0)M.h=(a,h)=>{h0(a,h);h.hp=h.maxhp=1};try{H3D.ally(m,id,MX+m.x,0,MZ+m.z,m.a,null,AH.BILD/.82*gr)}finally{if(h0)M.h=h0}}
 function figuren(s){for(const p of s.H)if(!p.gone)H3D.hero(p,p.x,p.lh||0,p.y*YS,p.bl,p.invis>0?.3:1,null,AH.BILD);
  for(const m of s.M)if(m.act!=='weg')zeigM(m,'m'+m.kind+m.nr,BG[m.kind]||(m.boss?1.22:1));
  if(s.kn)zeigM(s.kn,'mk',1);
  // Malachars Knechte aus dem echten Kampf
  s.k3.clear();const L=s.V.al;if(L.length){const N=H3D.knechte(L);L.forEach((a,i)=>{const k=N[i];if(!k)return;const[z]=naechst(s.M.filter(lebt),a.x-MX,a.y*YS-MZ),w=z?Math.atan2(z.z+MZ-a.y*YS,z.x+MX-a.x):a.f>0?0:Math.PI,w0=k.neu||!KB.has(k.n)?w:KB.get(k.n),n=naeh(w0,w,.2);KB.set(k.n,n);if(H3D.ally(a,k.n,a.x,0,a.y*YS,n))s.k3.add(a)})}}

 // ---------------------------------------------------------- VORBEREITEN: Platz bauen, dann je Bild eine Figur, zuletzt die Shader. Solange zeigt das Menue das Foto der Karte
 let fertig=false,gq=-1,gS=null;
 function*vorbereiten(X,w,b){const{L,cam,tausch}=X,s3=L.scene,vor=new Set(s3.children),d=WE[w];T=L.T;LOOK=A3D.LOOK;B0=null;const p=b.P=d.platz(L.q);p.g.visible=false;s3.add(p.g);yield;bauten(p,d.BAU,L.q);s3.add(p.bauten.G);yield;
  const ci=X.ci,s=stand(d.FILME[1],ci),fig=[()=>H3D.hero(s.H[0],MX,0,MZ,0,1,null,AH.BILD)];if(d.arten.includes('kraken')&&neuK())yield*krakenBau();for(const k of[...d.arten.flatMap(k=>k==='kraken'&&neuK()?['tkraken','ktent']:k),'knight'])if(H3D.NEU[k])fig.push(()=>zeigM({kind:k,art:k,act:'idle',at:3,x:0,z:0,a:0,f:1,o:-1,hp:3,maxhp:3,boss:!!ZUEGE[k],flash:0,ws:14},'v'+k,1));
  for(const c of team(ci))fig.push(()=>{const q={V:s.V,H:[]},p=held(q,c,0,0);s.V.P.pop();H3D.hero(p,MX,0,MZ,0,1,null,AH.BILD)});
  for(const f of fig){tausch(()=>{H3D.begin(T,s3,L.q);try{Wv=s.V;f();Wv=s.V}finally{H3D.end()}});yield}
  const neue=s3.children.filter(o=>!vor.has(o)&&!o.isLight);let offen=neue.length;const an=j=>{p.g.visible=p.bauten.G.visible=j};an(true);for(const o of neue)A3D.uebersetze(L.R,o,cam,s3).then(()=>{offen--},()=>{offen--});an(false);let n=0;while(offen>0&&n++<240)yield}
 // Ein Bauschritt. wahr = diese Welt steht
 function baue(X,w){let b=ST0[w];if(b&&b.fertig)return true;if(!b){b=ST0[w]={P:null,g:null,fertig:false,n:0};b.g=vorbereiten(X,w,b)}b.n++;if(b.g.next().done){b.g=null;b.fertig=true;return true}return false}
 A.bau=X=>{const L=X.L;if(gS&&(gS!==L.scene||gq!==L.q))A.weg();gS=L.scene;gq=L.q;
  if(fertig){if(ziel!==zeigt)baue(X,ziel);else if(!TOUCH.on&&runde>=4&&!erste())for(let w=0;w<WE.length;w++)if(WE[w]&&!(ST0[w]&&ST0[w].fertig)){baue(X,w);break}return true}   // am Computer nebenbei, wenn alle vier Filme einmal gelaufen sind. Am Handy erst auf Wunsch
  if(!baue(X,ziel))return false;umschalten(ziel);fertig=true;neu(anfang(X.ci),X.ci);letzt=-9;SB&&(sbT=-99);return true};
 A.sicht=j=>{if(P){P.g.visible=j;if(P.bauten)P.bauten.G.visible=j&&!!(S&&S.F.bauten)}};
 A.weg=()=>{fertig=false;S=null;A.orte=[];VB=null;SB=null;sbT=-99;KB.clear();for(const k in CC)delete CC[k];P=null;gS=null;const t=(()=>{try{return LOOK.tusche()}catch(e){return null}})();for(let w=0;w<ST0.length;w++){const p=ST0[w]&&ST0[w].P,M=new Set();ST0[w]=null;if(!p)continue;for(const G of[p.g,p.bauten&&p.bauten.G])if(G){G.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)M.add(o.material)});if(G.parent)G.parent.remove(G)}for(const m of M)if(m!==t)m.dispose()}};

 // ---------------------------------------------------------- EIN BILD. X: {L, cam, tausch, punkt, ci, dreh}
 let ton=null,neb=null,neb2=null;
 A.bild=X=>{const{L,cam,tausch}=X,sf=typeof SCHRITTF==='number'?SCHRITTF:1,tF=tick-1+sf;
  ciX=X.ci;LX=L;if(ziel!==zeigt&&ST0[ziel]&&ST0[ziel].fertig){foto(L,46);umschalten(ziel);neu(anfang(X.ci),X.ci);LT=tick-1;letzt=tick;if(EI())EIN.ab()}   // die neue Welt steht: weich hinueber
  const d=D(),v=d.licht;if(tick-letzt>20||tick<letzt){neu(anfang(X.ci),X.ci);sbT=-99;LT=tick-1}else if(wer(X.ci)!==ciJ){foto(L,18);if(erste())bossAb(X.ci,250);else neu(anfang(X.ci),X.ci);LT=tick-1}   // zurueck im Menue, anderer Held oder andere Mitstreiter: von vorn
  if(halte)halteSchritt(X);
  if(EI())EIN.takt(X);   // Karte fuer den Einstieg, ein kleines Stueck je Bild
  letzt=tick;let n=Math.min(4,Math.max(0,tick-LT));LT=tick;while(n-->0)schritt(S);
  const s=S,F=s.F,t=Math.max(0,s.t-1+sf);A.sicht(true);
  // Kamera
  let k=fahrt(F.kamN&&neuK()?F.kamN:F.kam,Math.min(t,F.dauer));const we=F.weit&&A.weite?A.weite():0;if(we>0){const q=fahrt(F.weit,Math.min(t,F.dauer));k=k.map((v,i)=>v+(q[i]-v)*we)}   // Lager: we = 1 weit weg (Hauptmenue), 0 nah am Feuer (SURVIVAL-Menue)
  const fo=F.folge?[lerp1(s.fk.x0,s.fk.x,sf),lerp1(s.fk.z0,s.fk.z,sf)]:[0,0],bx=k[3]+fo[0],bz=k[5]+fo[1];const hoch=F.n==='lauf'?HOCH[X.ci]||1:F.n==='lager'?1+.3*kl((580-CW)/100)*(1-we):1;if(hoch>1&&F.n==='lauf')k[4]+=22*(hoch-1);let dx=(k[0]-k[3])*hoch,dy=(k[1]-k[4])*hoch,dz=(k[2]-k[5])*hoch;
  const w=.55*Math.sin(X.dreh||0)+(TOUCH.on?Math.sin(tF*.006)*.5:kl((mouse.x-240)/300,-1,1))*.03,c=Math.cos(w),e=Math.sin(w),ha=still?0:1,ru=still?0:Math.min(3.4,s.ruck);
  const wa=(a,b)=>ha*(Math.sin(tF*.021*a+b)+.5*Math.sin(tF*.047*a+b*2)),sx=wa(1,0)*.9+ru*Math.sin(tF*1.9),sy=wa(1.2,2)*.7+ru*Math.sin(tF*2.3+1);
  let px=kl(bx+dx*c+dz*e,-RX+14,RX-14)+sx,py=Math.max(7,k[4]+dy+sy),pz=kl(bz-dx*e+dz*c,-RZ+14,RZ-12)+wa(.9,4)*.8;
  cam.aspect=CW/H;cam.fov=k[6]-(ha?ru*.35:0);cam.position.set(MX+px,py,MZ+pz);cam.lookAt(MX+bx+sx*.4,k[4]+sy*.4,MZ+bz);cam.rotateZ(k[7]+ru*.0022*Math.sin(tF*1.4));{const o=F.n==='lager'&&A.versatz?A.versatz():[0,0,1];cam.fov*=o[2];cam.setViewOffset(CW,H,-o[0],-o[1],CW,H)};cam.updateProjectionMatrix();cam.updateMatrixWorld();
  // Licht: Mondlicht wie auf der Survival-Karte, das Feuer ist in den Platz hineingerechnet
  A3D.LOOK.beleuchte(v.welt,L.q);if(!ton)ton=new T.Color();L.hemi.color.multiply(ton.set(v.ton));L.hemi.intensity*=v.hemi;L.sun.intensity*=v.sonne;L.sun.color.multiply(ton);const su=L.sun,lx=MX+lerp1(bx,px,.2),lz=MZ+lerp1(bz,pz,.2);su.position.set(lx+130,260,lz+190);su.target.position.set(lx,10,lz-40);su.target.updateMatrixWorld();
  const S3=L.scene;if(!neb){neb=new T.Color();neb2=new T.Color()}S3.background=null;S3.fog.color.copy(neb.set(v.nebel)).multiplyScalar(v.sterne);S3.fog.near=v.nah+we*170;S3.fog.far=v.fern;
  // Platz: Flammen, Gitter, Tor
  const pr=L.gl.height/Math.tan(cam.fov*Math.PI/360)*.5;for(const u of P.U){u.uT.value=tF;u.uP.value=pr;u.uG.value=v.glut}P.himmel.color.setScalar(v.sterne);P.fern.color.setScalar(v.sterne);d.leben(P,s,t,tF);
  if(F.bauten&&P.bauten){for(const b of P.bauten.L)if(b.kopf){b.kopf.rotation.y=-b.aim;const r=b.sh>0?Math.sin(b.sh/8*Math.PI)*1.6:0;b.kopf.position.x=-Math.cos(b.aim)*r;b.kopf.position.z=-Math.sin(b.aim)*r}
   for(const[N,mo]of[[P.pf,false],[P.kg,true]]){const Q=s.pf.filter(f=>f.mo===mo);N.forEach((m,i)=>{const f=Q[i];m.visible=!!f;if(!f)return;const u=kl((f.t-1+sf)/f.T),b=mo?70:4,at=q=>[lerp1(f.x0,f.zx,q),lerp1(f.y0,mo?4:16,q)+b*4*q*(1-q),lerp1(f.z0,f.zz,q)],a=at(u),e=at(u+.03),h=Math.hypot(e[0]-a[0],e[2]-a[2]);m.position.set(MX+a[0],a[1],MZ+a[2]);m.rotation.set(0,-Math.atan2(e[2]-a[2],e[0]-a[0]),Math.atan2(e[1]-a[1],h),'YZX')})}}
  tausch(()=>{Wv=s.V;H3D.begin(T,S3,L.q);H3D.glatt=true;try{figuren(s);effekte(s)}finally{H3D.glatt=false}Wv=s.V;H3D.end()});
  L.R.render(S3,cam);
  if(EI()&&EIN.will()){foto(L,1);sbT=-99;const c=document.createElement('canvas');c.width=SB.width;c.height=SB.height;c.getContext('2d').drawImage(SB,0,0);const o=e=>({x:e.x,z:e.z}),B=s.M.find(m=>m.boss);EIN.nimm({bild:c,film:F.n,c:[s.H[0].ci,...alle(X.ci)],helden:s.H.filter(p=>!p.feind).map(p=>({x:p.x-MX,z:p.y*YS-MZ})),boss:B?o(B):null,mon:s.M.filter(m=>!m.boss&&!m.tent&&lebt(m)).map(m=>({art:m.art,...o(m)})),bau:F.bauten&&P.bauten?P.bauten.L.map(b=>({ty:b.ty,...o(b)})):[],kam:[px,py,pz,bx,k[4],bz,k[6],k[7]]});return}
  if(s.t>=F.dauer){foto(L,46);const w=EI()&&EIN.wartet();if(erste()||w&&nr===3)bossAb(X.ci,w?250:0);else if(w)neu(nr,X.ci);else if(halte||A.fest)neu(anfang(X.ci),X.ci);else neu(nr<KREIS?(nr+1)%KREIS:0,X.ci);runde++;return}};
 // Festgehaltener Film. Fehlt er in dieser Welt oder sind seine Figuren noch nicht gebaut, laeuft solange ein passender von den vier ersten. ERSATZ: welcher
 const KREIS=4,ERSATZ={evo:'kampf',boss2:'boss',sturm:'tuerme',helden:'kampf'};let halte=null,VB=null;
 const film=n=>FILME.findIndex(f=>f.n===n),ersatz=n=>{let i=film(ERSATZ[n]||n);return i<0||i>=KREIS?0:i},steht=(F,ci)=>!F.vor||!!F.da&&F.da(ci);
 const anfang=ci=>{if(!halte&&A.fest&&!erste())return Math.max(0,film(A.fest));if(!halte||erste())return erste();const i=film(halte);return i>=0&&steht(FILME[i],ci)?i:ersatz(halte)};
 // F.vor(ci,X) ist ein Generator: baut Figuren, je Aufruf ein Stueck. F.da(ci) = alles da
 function halteSchritt(X){if(EI()&&EIN.wartet()||erste())return;let i=film(halte);const F=FILME[i];if(F&&steht(F,X.ci))VB=null;else if(F){const k=F.n+zeigt+wer(X.ci);if(!VB||VB.k!==k)VB={k,g:F.vor(X.ci,X),n:0};let a=true;try{a=!!VB.g.next().done}catch(e){console.warn('Film '+F.n,e);VB=null;F.vor=null;FILME=WE[zeigt].FILME=FILME.filter(f=>f!==F);return}if(a||VB.n++>1200)VB=null;i=ersatz(halte)}
  if(i<0)i=ersatz(halte);if(i!==nr){foto(X.L,26);neu(i,X.ci);LT=tick-1}}
 A.zeig=n=>{n=n||null;if(n===halte)return;const war=halte;halte=n;VB=null;if(!n&&war&&fertig&&LX&&nr>=KREIS&&!(EI()&&EIN.wartet())){foto(LX,30);neu(anfang(ciX),ciX);LT=tick}};
 A.filme=w=>WE[w]?WE[w].FILME:null;
 // Reinspringen (survival_einstieg.js): wer getippt hat und noch auf die Karte wartet, bleibt in seinem Film. Erster Start = nur der Bossfilm. bossAb(ci,t) stellt den Bossfilm mitten hinein, ohne die Schritte davor zu rechnen
 let ciX=0,LX=null;const EI=()=>typeof EIN!=='undefined',erste=()=>EI()&&EIN.erst()?3:0;
 function bossAb(ci,t){neu(3,ci);if(!t)return;const s=S;s.t=t;for(const p of s.H){p.x=wx(p.platz[0]);p.y=wy(p.platz[1]);p.wx0=p.x;p.wy0=p.y}const k=s.M[0];k.act='idle';k.at=0;k.bruell=1;k.cd=24}
 A.boss=t=>{if(!fertig||!LX)return;foto(LX,30);bossAb(ciX,t);LT=tick};
 // Standbild des letzten Bildes: liegt ueber dem naechsten Film und blendet weich aus
 function foto(L,l){try{const g=L.gl,f=TOUCH.on?.6:1;SB=SB||document.createElement('canvas');const w=Math.max(2,Math.round(g.width*f)),h=Math.max(2,Math.round(g.height*f));if(SB.width!==w||SB.height!==h){SB.width=w;SB.height=h}const x=SB.getContext('2d');x.globalAlpha=1;x.drawImage(g,0,0,w,h);sbT=tick;sbL=l}catch(e){sbT=-99}}
 // 2D-Ebene: Funken und Bodenbilder des echten Kampfs, darueber das ausblendende Standbild. Laeuft auch in Bildern ohne neues 3D-Bild
 let XP=null;A.orte=[];
 // Lager: freier Platz i am Feuer im Bild (menue_neu.js). null, solange die Szene nicht steht
 A.platz=i=>S&&XP&&S.F.sitz&&S.F.sitz[i+1]?XP(MX+S.F.sitz[i+1][0],14,MZ+S.F.sitz[i+1][1]):null;
 A.nach=X=>{if(!S||!fertig)return;XP=X.punkt;A.orte=S.F.n==='lager'?S.H.map(p=>({ci:p.ci,o:X.punkt(p.x,CHARS[p.ci].scale*50+8,p.y*YS),u:X.punkt(p.x,0,p.y*YS)})):[];if(S.t>1)VORSCHAU.bild3(S,(x,y,z)=>{const e=X.cam.matrixWorldInverse.elements;return e[2]*x+e[6]*y+e[10]*z+e[14]>-14?{x:-9999,y:-9999}:X.punkt(x,y,z)});
  const q=1-(tick-1+(typeof SCHRITTF==='number'?SCHRITTF:1)-sbT)/sbL;if(q>0&&SB){ctx.save();ctx.globalAlpha=sanft(Math.min(1,q));ctx.drawImage(SB,-OX,0,CW,H);ctx.restore()}};
 A.info=()=>({halte,baut:!!VB,film:S&&S.F.n,t:S&&S.t,fertig:fertig&&ziel===zeigt,runde,welt:zeigt});
 A.arten=w=>WE[w]?WE[w].arten.filter(k=>H3D.NEU[k]&&!ZUEGE[k]&&!/boss|titan|kraken/.test(k)):[];
 A.K={alle,get T(){return T},get LOOK(){return LOOK},col,mul,mix,mkB,quad,box,prism,an,mesh,warmVon,scheinIn,punkteIn,flammen,sanft,kl,lerp1,naeh,held,monster,kaempfe,zu,frei,team,ruck,zeigM,wx,wy,auf,LEER,lebt,naechst,getroffen,WS,REICH,TEMPO,RAD,ZUEGE,WUTT,SCHUSS,MX,MZ,RX,RZ,BREIT,YS,LICHT,FILM0};
 // Nur zum Pruefen: zu einem Film springen (Nummer 0..3) und n Schritte vorlaufen
 A.spring=(i,n=0)=>{if(!fertig)return false;neu(i,ciX);sbT=-99;while(n-->0)schritt(S);LT=tick;letzt=tick;return true};
 return A})();
