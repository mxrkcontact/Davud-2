// Fallen Thrones - TREFFER-FORMEN: Schnitt, Stern, Feder, Blitz, Eis, Knochen, Krone ... am Treffpunkt. Nur Bild, nie Spielregel. Gehoert zu treffer_pakete.js
// =====================================================================================
// Alle Formen liegen in EINEM Netz (eine Zeichnung je Bild, hoechstens MAX Stueck), immer zur Kamera gedreht, mit dunkler Comic-Kontur wie die Sterne in effekte3d.js.
// Angelegt wird es erst, wenn ein Treffer-Paket eingeschaltet ist (an()). Ohne Schalter gibt es weder Netz noch Shader, das Spiel bleibt wie vorher.
// neu(typ,x,y,z,{r Groesse, st Laenge zu Breite, a Richtung in der Welt (Bogenmass) oder keine, w Drehung im Bild, dw Drehen je Bild, vx,vy,vz, g Schwere, d Bremse, l Dauer, v Verzoegerung, c, c2 Farben, n Zacken, h Art des Vergehens, du nach so vielen Bildern durchsichtig (Rest 1-DECK), gz Nummer des Zeichens})
// =====================================================================================
const TFORM=(()=>{
 const TYP={schnitt:0,stern:1,ring:2,feder:3,blitz:4,eis:5,knochen:6,blatt:7,sichel:8,flamme:9,wirbel:10,nadel:11,scherbe:12,schaedel:13,krone:14,tatze:15};
 const MAX=84,DECK=.78,L=[];let dran=false,N=null,A1=null;
 const VS=`attribute vec4 iP;attribute vec4 iQ;attribute vec4 iE;attribute vec3 iC;attribute vec3 iD;varying vec2 vP;varying float vU;varying float vT;varying float vN;varying float vS;varying float vO;varying vec3 vC;varying vec3 vD;
  void main(){vO=1.-iE.w;vP=position.xy;vU=iQ.w;vT=iQ.z;vN=iE.z;vS=iQ.y;vC=iC;vD=iD;vec4 m=modelViewMatrix*vec4(iP.xyz,1.);float a=iQ.x;if(iE.y>.5){vec3 d=mat3(modelViewMatrix)*vec3(cos(iE.x),0.,sin(iE.x));a+=atan(d.y,d.x);}
   vec2 p=position.xy*vec2(iQ.y,1.)*iP.w;float c=cos(a),s=sin(a);m.xy+=vec2(c*p.x-s*p.y,s*p.x+c*p.y);m.z+=18.;gl_Position=projectionMatrix*m;}`;
 // d < 0 = innen. Aussen dunkle Kontur, dann c, innen c2 (hell). u = 0 bis 1 Verlauf
 const FS=`varying vec2 vP;varying float vU;varying float vT;varying float vN;varying float vS;varying float vO;varying vec3 vC;varying vec3 vD;
  float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
  void main(){vec2 p=vP;float u=vU,d=1.,k=.11,in2=.3;float t=vT+.5;bool kont=true;
   if(t<1.){float h=(1.-p.x*p.x)*(.62-.56*u*u);h*=smoothstep(-1.,-.2,p.x+2.*(1.-smoothstep(.45,1.,u))-.0);d=(abs(p.y)-h)*.8;k=.2;in2=.42;}
   else if(t<2.){float a=atan(p.y,p.x),r=length(p),z=abs(fract(a/6.28318*vN)-.5)*2.,g=.76+.24*step(.5,fract(a/12.56636*vN+.25));float R=mix(.5,.98,pow(z,1.5))*g;d=r-R;float loch=smoothstep(.4,1.,u)*1.05*R;d=max(d,loch-r);k=.08;in2=.27;}
   else if(t<3.){float b=.13*(1.-u)+.02;d=abs(length(p)-(.9-b))-b;k=.05;in2=b*.8;}
   else if(t<4.){float w=.42*sqrt(max(0.,1.-p.x*p.x))*(.55+.45*smoothstep(-1.,.3,p.x));w-=.1*step(.72,fract(p.x*4.+abs(p.y)*2.))*step(p.x,.55);d=max(abs(p.y)-w,abs(p.x)-.94);d=min(d,box(p+vec2(.55,0.),vec2(.42,.05)));k=.12;in2=.24;}
   else if(t<5.){float z=p.x*1.5,y=.42*(abs(fract(z*.5+.25)-.5)*4.-1.);d=(abs(p.y-y)-.24*(1.-abs(p.x)*.75)*(1.-.6*u))*.6;d=max(d,abs(p.x)-.96);k=.1;in2=.17;}
   else if(t<6.){vec2 q=abs(p);d=max(q.y-.36,(q.x*.62+q.y*.9)-.6);k=.1;in2=p.y>p.x*.2?.12:9.;}
   else if(t<7.){vec2 q=abs(p);d=min(box(p,vec2(.62,.13)),length(q-vec2(.66,.2))-.25);k=.1;in2=.2;}
   else if(t<8.){float w=.5*pow(max(0.,1.-abs(p.x)),.62)*(1.+.25*p.x);d=(abs(p.y)-w)*.85;d=max(d,abs(p.x)-.97);k=.11;in2=abs(p.y)<.055?-1.:.26;}
   else if(t<9.){d=max(length(p)-.95,.8-length(p-vec2(-.42,0.)));k=.09;in2=.2;}
   else if(t<10.){float x=p.x*.5+.5;float w=.5*sqrt(max(0.,1.-pow(abs(x*2.-.55)/1.2,2.)))*(1.-smoothstep(.35,1.,x)*.92);d=(abs(p.y+.12*sin(p.x*4.+u*9.)*x)-w)*.8;d=max(d,abs(p.x)-.96);k=.1;in2=.24;}
   else if(t<11.){float a=atan(p.y,p.x),r=length(p),s=fract(a/6.28318-r*1.15+u*.8);float b=.26*(1.-u*.7)*smoothstep(1.,.5,r);d=max((abs(s-.5)-b)*r*1.5,r-.96);k=.07;in2=.15;}
   else if(t<12.){float w=.34*(p.x*.5+.5)*(1.-smoothstep(.55,1.,p.x));d=(abs(p.y)-w);d=max(d,abs(p.x)-.98);k=.1;in2=.1;kont=vS<4.;}
   else if(t<13.){d=max(max(-p.y-.5,p.x*.86+p.y*.5-.56),-p.x*.7+p.y*.6-.52);k=.12;in2=p.y>.0?.16:.5;}
   else if(t<14.){d=min(length((p-vec2(0.,.18))*vec2(1.,1.1))-.68,box(p+vec2(0.,.52),vec2(.36,.28)));vec2 q=vec2(abs(p.x),p.y);float au=length(q-vec2(.27,.12))-.17;d=max(d,-au);d=max(d,-box(p+vec2(0.,.2),vec2(.05,.09)));d=max(d,-box(vec2(abs(p.x)-.13,p.y+.7),vec2(.025,.14)));k=.09;in2=.3;}
   else if(t<15.){float z=abs(fract(p.x*1.5+.5)-.5)*2.;float o=mix(.62,-.02,z)*(abs(p.x)>.34?.8:1.);d=max(max(p.y-o,-p.y-.58),abs(p.x)-.84);k=.1;in2=p.y<-.26?9.:.2;}
   else{vec2 q=vec2(abs(p.x),p.y);d=length((p+vec2(0.,.3))*vec2(.82,1.))-.44;d=min(d,length((q-vec2(.24,.5))*vec2(1.25,1.))-.25);d=min(d,length((q-vec2(.68,.18))*vec2(1.25,1.))-.23);k=.09;in2=.18;}
   float f=max(fwidth(d),.001),al=1.-smoothstep(0.,f*1.5,d);if(al<.02)discard;
   vec3 c=vC;if(kont&&d>-k)c=vC*.13+vec3(.03,.02,.05);else if(d<-(k+in2*(.35+.65*u)))c=vD;
   al*=(1.-smoothstep(.82,1.,u))*vO;gl_FragColor=vec4(c,al);
   #include <colorspace_fragment>
  }`;
 // ---------------------------------------------------------- NETZ (haengt sich als Teil in effekte3d.js ein)
 const T0={an:null,netze(T,sc){const p=new T.PlaneGeometry(2,2),g=new T.InstancedBufferGeometry();g.index=p.index;g.setAttribute('position',p.attributes.position);A1={};
   for(const[k,n]of[['iP',4],['iQ',4],['iE',4],['iC',3],['iD',3]]){const a=new T.InstancedBufferAttribute(new Float32Array(MAX*n),n);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,A1[k]=a)}
   g.instanceCount=0;N=new T.Mesh(g,new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:T.DoubleSide}));N.frustumCulled=false;N.renderOrder=4.4;N.visible=false;N.farbe=new T.Color();sc.add(N)},
  je(n){if(!N)return;let j=0;for(const b of L){b.t+=n;if(b.t>=b.l)continue;if(b.t>0)for(let i=0;i<n;i++){b.vy-=b.g;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.vx*=b.d;b.vz*=b.d;b.w+=b.dw;if(b.g>0&&b.y<b.bo){b.y=b.bo;b.vy*=-.35;b.vx*=.6;b.vz*=.6;b.dw*=.6}}L[j++]=b}L.length=j;
   const{iP,iQ,iE,iC,iD}=A1,F=N.farbe;let i=0;for(const b of L){if(b.t<0||i>=MAX)continue;const u=Math.max(0,b.t)/b.l,r=b.r*wachs(b.h,u);iP.setXYZW(i,b.x,b.y,b.z,r);iQ.setXYZW(i,b.w,b.st,b.typ,u);iE.setXYZW(i,b.a||0,b.a===undefined?0:1,b.n,b.du&&b.t>b.du?Math.min(DECK,(b.t-b.du)/4*DECK):0);F.set(b.c);iC.setXYZ(i,F.r,F.g,F.b);F.set(b.c2);iD.setXYZ(i,F.r,F.g,F.b);i++}
   N.geometry.instanceCount=i;N.visible=i>0;if(i)for(const k in A1)FX3.teil(A1[k],i)},
  weg(sc){if(!N)return;sc.remove(N);N.geometry.dispose();N.material.dispose();N=null;A1=null;L.length=0}};
 // 0 = sofort da, schrumpft; 1 = springt auf (Ueberschwinger); 2 = waechst stetig
 const wachs=(h,u)=>h===1?(u<.18?.35+4.4*u:u<.36?1.142-.79*(u-.18):1-.25*Math.max(0,u-.6)):h===2?.35+.65*(1-(1-u)*(1-u)):u<.6?1:1-(u-.6)/.4*.75;
 function neu(typ,x,y,z,o){if(!dran)return;if(L.length>=MAX)L.shift();const b=Object.assign({x,y,z,r:8,st:1,w:0,dw:0,vx:0,vy:0,vz:0,g:0,d:.93,l:14,t:0,c:'#ffffff',c2:'#ffffff',n:8,h:0,bo:-999},o);b.typ=TYP[typ]??1;b.t=-(b.v||0);L.push(b)}
 // Erst beim Einschalten: vorher gibt es kein Netz
 function an(){if(dran||typeof FX3==='undefined'||!FX3.an||!FX3.TEIL)return dran;dran=true;FX3.TEIL.push(T0);return true}
 return{TYP,MAX,an,neu,leer(){L.length=0},raus(gz){for(let i=L.length-1;i>=0;i--)if(L[i].gz===gz)L.splice(i,1)},zahl:()=>L.length,get da(){return dran}}})();
