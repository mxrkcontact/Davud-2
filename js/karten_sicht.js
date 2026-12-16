// Fallen Thrones - KSICHT: gesammelte Karten sieht man am Helden. Nur Bild, alles folgt aus p.stk (steckt auch im Schnappschuss fuer Gaeste)
// Hoechstens DREI Wirkungen zugleich (zwei an der Waffe, zwei am Koerper), die staerksten zuerst: so bleibt der Held erkennbar.
// Klingenring, Flammenaura und Falken malt drawWPlayer schon selbst, sie fehlen hier mit Absicht.
const KSICHT=(()=>{
 // Schneide je Waffe als Linie aus [laengs,quer], b = halbe Breite der Klinge
 const KL={longsword:{b:1.6,p:[[4,0],[18,0],[31,0]]},maul:{b:5,p:[[27,-9],[27,0],[27,9]]},greataxe:{b:2.6,p:[[18,-10.5],[25,-15],[33,-10.5]]},kris:{b:1.3,p:[[2,0],[8,-.4],[14,0]]},
  nordspear:{b:2,p:[[38,0],[44,0],[51,0]]},reaper:{b:2,p:[[36,1],[41.5,-9],[38.5,-18],[31,-27]]},saber:{b:1.5,p:[[3,.2],[14,1.6],[25.5,-1.8]]},angelglaive:{b:2,p:[[30,-.5],[40,-.4],[49,.2]]},
  rootstaff:{b:3,p:[[24,-3],[27,-.5],[29,2]]},sickle:{b:1.4,p:[[3,-.6],[9,-6],[15,-7],[19.5,-3]]},boneaxe:{b:2.8,p:[[14,-9],[19,-13],[27,-12.5],[32,-7]]},none:{b:3.4,p:[[-2.4,0],[0,0],[2.6,0]]}};
 // Waffen-Wirkungen und Koerper-Wirkungen: Karten, die zaehlen, und wie gern sie gezeigt werden
 const W=[['gift',['poison'],1.3],['frost',['frost'],1.3],['krit',['crit','critd'],1.2],['blitz',['light'],1.3],['blut',['ls'],1.1],['glut',['dmg'],.9],['meteor',['meteor'],2.4],['loch',['hole'],2.4],['lunte',['boom'],1],['henker',['exec'],1],['doppel',['double'],.9],['weit',['range'],.7]],
  K=[['phoenix',['phoenix'],2.4],['dorn',['thorns'],1.3],['platte',['armor'],1.3],['geist',['guard'],1.2],['schatten',['shade'],1.1],['wind',['spd','dashd'],.9],['ranke',['regen'],1],['herz',['hp'],.7],['rune',['cdr'],.7],['hast',['as'],.7],['gold',['coin'],.5],['weise',['xp'],.5]];
 const zahl=(p,L)=>{let n=0;for(const k of L)n+=p.stk[k]||0;return n};
 // Die staerksten Wirkungen: [{k,st,w}], st 0.35 (eine Karte) bis 1 (ab sechs)
 function wahl(p){if(!p||!p.stk)return[];const L=[];for(const[T,w]of[[W,1],[K,0]])for(const[k,c,g]of T){const n=zahl(p,c);if(n)L.push({k,w,n,g:g*(n+.6),st:c[0]==='meteor'||c[0]==='hole'||c[0]==='phoenix'?clamp(.6+n*.15,0,1):clamp(.35+(n-1)*.13,0,1)})}
  L.sort((a,b)=>b.g-a.g);const R=[];let nw=0,nk=0;for(const e of L){if(R.length>2)break;if(e.w?nw>1:nk>1)continue;e.w?nw++:nk++;R.push(e)}return R}
 const z=(i,j=0)=>KU.h(i,j);                                        // fester Zufall
 const lin=(P,c,w,a=1)=>{ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.stroke();ctx.globalAlpha=1};
 const tri=(a,b,c,f)=>poly(ctx,[a,b,c],f);
 // Klinge eines Arms: P Punkte der Schneide, at(v) Punkt bei 0..1 mit Quer-Richtung
 function klinge(h,a,f,s,wv){const A=KL[wv]||KL.longsword,dx=f*Math.sin(a),dy=Math.cos(a),nx=f*dy,ny=-f*dx,Q=(t,u)=>({x:h.x+(dx*t+nx*u)*s,y:h.y+(dy*t+ny*u)*s}),P=A.p.map(q=>Q(q[0],q[1])),n=P.length-1;
  return{P,b:A.b*s,s,dx,dy,at(v){const i=Math.min(n-1,v*n|0),u=v*n-i,p=P[i],q=P[i+1],x=q.x-p.x,y=q.y-p.y,L=Math.hypot(x,y)||1;return{x:p.x+x*u,y:p.y+y*u,nx:-y/L,ny:x/L}}}}
 const WF={
  gift(B,st){lin(B.P,'#2f8a2a',B.b*2+1.4*B.s,.35+.25*st);lin(B.P,'#7dff5a',B.b*1.1,.5+.4*st);const n=2+Math.round(st*4);
   for(let i=0;i<n;i++){const T=46-st*10,u=((tick+i*T/n*1.7)%T)/T,q=B.at((i+.5)/n),r=(1+st*.8)*(u<.3?u/.3:1),y=q.y+(u<.3?r:r+(u-.3)*(u-.3)*34);ctx.globalAlpha=u>.8?(1-u)*5:1;circ(ctx,q.x,y,r+.5,'#174a12');circ(ctx,q.x,y,r,'#7dff5a');if(u<.5)tri({x:q.x-r*.7,y},{x:q.x+r*.7,y},{x:q.x,y:y-r*2.4},'#7dff5a')}ctx.globalAlpha=1},
  frost(B,st){lin(B.P,'#5fb4e8',B.b*2+1.8*B.s,.35+.3*st);lin(B.P,'#e6f8ff',B.b*1.5,.6+.35*st);const n=3+Math.round(st*4);
   for(let i=0;i<n;i++){const q=B.at((i+.5)/n),sd=i%2?1:-1,l=(2.4+st*3.2+z(i,3)*1.6)*B.s,w=1.2*B.s,X=q.x+q.nx*sd*B.b*.6,Y=q.y+q.ny*sd*B.b*.6;tri({x:X-q.ny*w,y:Y+q.nx*w},{x:X+q.ny*w,y:Y-q.nx*w},{x:X+q.nx*sd*l+1.2,y:Y+q.ny*sd*l},i%3?'#bfeaff':'#ffffff')}
   for(let i=0;i<2+st*2;i++){const u=((tick*.8+i*17)%44)/44,q=B.at(z(i,7));ctx.globalAlpha=.5*(1-u);circ(ctx,q.x+Math.sin(u*5+i)*3,q.y+u*12,1+u*1.6,'#dff4ff')}ctx.globalAlpha=1},
  krit(B,st){const pu=.75+.25*Math.sin(tick*.18);ctx.save();ctx.globalCompositeOperation='lighter';for(const v of[.15,.55,.95]){const q=B.at(v);KU.gl(ctx,q.x,q.y,(6+st*5)*B.s,'255,60,30',(.4+.45*st)*pu)}ctx.restore();lin(B.P,'#ff3a20',B.b*1.7,(.5+.4*st)*pu);lin(B.P,'#ffd8a0',B.b*.7,.6+.4*st);
   for(let i=0;i<1+st*3;i++){const u=((tick+i*13)%30)/30,q=B.at(z(i+(tick/30|0),5));ctx.globalAlpha=1-u;ctx.fillStyle='#ffb060';ctx.fillRect(q.x+Math.sin(i*3)*4*u-.6,q.y-u*9-.6,1.3,1.3)}ctx.globalAlpha=1},
  blitz(B,st){const k=tick/4|0;lin(B.P,'#9fe8ff',B.b*.9,.35+.35*st);for(let j=0;j<1+Math.round(st*2);j++){if(z(k,j)<.25)continue;const P=[];for(let i=0;i<=6;i++){const q=B.at(i/6),o=(z(k*7+i,j)-.5)*(5+st*6)*B.s;P.push({x:q.x+q.nx*o,y:q.y+q.ny*o})}lin(P,'#5fb8ff',2.2,.45);lin(P,'#f0fcff',.9,1)}
   const e=B.at(1),l=(4+st*6)*B.s;if(z(k,9)<.35+st*.4){const a=z(k,11)*6.3,m={x:e.x+Math.cos(a)*l*.5+1.5,y:e.y+Math.sin(a)*l*.5-1.5};lin([e,m,{x:e.x+Math.cos(a)*l,y:e.y+Math.sin(a)*l}],'#e8fbff',1,1)}},
  blut(B,st){lin(B.P,'#8a0a1c',B.b*1.6+.6,.4+.4*st);lin(B.P,'#ff4058',B.b*.6,.5+.4*st);for(let i=0;i<3+st*3;i++){const u=((tick*.9+i*11)%34)/34,q=B.at(1-u);ctx.globalAlpha=.9*Math.sin(u*Math.PI);circ(ctx,q.x+q.nx*Math.sin(u*9+i)*3,q.y+q.ny*Math.sin(u*9+i)*3,.9+st*.7,'#ff3048')}ctx.globalAlpha=1},
  glut(B,st){const n=3+Math.round(st*2);lin(B.P,'#ff9a3a',B.b*.8,.3+.4*st);for(let i=0;i<n;i++){const q=B.at((i+.6)/(n+.2)),w=B.b*.9+.5,a=.5+.5*Math.sin(tick*.12-i);ctx.globalAlpha=.45+.55*a;lin([{x:q.x-q.nx*w,y:q.y-q.ny*w},{x:q.x+q.nx*w,y:q.y+q.ny*w}],'#fff0b0',1.1,.4+.6*a)}},
  meteor(B,st){const e=B.at(.9);ctx.save();ctx.globalCompositeOperation='lighter';KU.gl(ctx,e.x,e.y,13*B.s,'255,110,20',.6*st);ctx.restore();for(let i=0;i<6;i++){const q=B.at(.25+i*.15),h=(4+i*.9+Math.sin(tick*.4+i*2)*2)*B.s;tri({x:q.x-1.9,y:q.y+1},{x:q.x+1.9,y:q.y+1},{x:q.x+Math.sin(tick*.3+i)*1.5,y:q.y-h},i%2?'#ff5a18':'#ffb030')}
   for(let i=0;i<3;i++){const u=((tick+i*12)%36)/36;ctx.globalAlpha=1-u;ctx.fillStyle='#ffd070';ctx.fillRect(e.x+Math.sin(i*4+u*3)*5,e.y-4-u*14,1.3,1.3)}ctx.globalAlpha=1},
  loch(B,st){const e=B.at(1),r=(3.2+st*1.2)*B.s;ctx.globalAlpha=.4;circ(ctx,e.x,e.y,r*2,'#4a1a9a');ctx.globalAlpha=1;circ(ctx,e.x,e.y,r,'#06000e');ctx.strokeStyle='#b070ff';ctx.lineWidth=1.1;for(let i=0;i<3;i++){const a=-tick*.16+i*2.1;ctx.beginPath();ctx.arc(e.x,e.y,r*1.5,a,a+1.2);ctx.stroke()}},
  lunte(B,st){const e=B.at(1),n=2+Math.round(st*4);ctx.save();ctx.globalCompositeOperation='lighter';KU.gl(ctx,e.x,e.y,(5+st*4)*B.s,'255,150,40',.7);ctx.restore();for(let i=0;i<n;i++){const a=z(tick/3|0,i)*6.3,l=(3+st*5)*z(tick/3|0,i+9)*B.s+1.5;lin([{x:e.x+Math.cos(a),y:e.y+Math.sin(a)},{x:e.x+Math.cos(a)*l,y:e.y+Math.sin(a)*l}],i%2?'#fff0a0':'#ff8a30',1,1)}
   for(let i=0;i<2;i++){const u=((tick+i*22)%44)/44;ctx.globalAlpha=.4*(1-u);circ(ctx,e.x+Math.sin(u*4+i)*3,e.y-3-u*13,1.4+u*2.4,'#6a6460')}ctx.globalAlpha=1},
  henker(B,st){lin(B.P,'#1a0408',B.b*2+1,.5+.3*st);lin(B.P,'#e02840',B.b*.7,.8);for(let i=0;i<3+st*2;i++){const q=B.at((i+.4)/(3.4+st*2)),h=(3+st*4+Math.sin(tick*.25+i*2)*1.5)*B.s;tri({x:q.x-1.6,y:q.y},{x:q.x+1.6,y:q.y},{x:q.x+Math.sin(tick*.2+i)*1.4,y:q.y-h},i%2?'#30060e':'#a01426')}},
  doppel(B,st){for(const d of st>.6?[1,2]:[1]){const o=(3.2*d+Math.sin(tick*.1)*.6)*B.s;lin(B.P.map(q=>({x:q.x-B.dy*o,y:q.y+B.dx*o})),'#ffe9b0',B.b*1.5,(.3+.3*st)/d)}},
  weit(B,st){const e=B.at(1),l=(4+st*7)*B.s,a=.5+.3*Math.sin(tick*.15);lin([e,{x:e.x+B.dx*l,y:e.y+B.dy*l}],'#c0a0ff',B.b*1.2,a*.6);lin([e,{x:e.x+B.dx*l*1.1,y:e.y+B.dy*l*1.1}],'#f4ecff',.9,a)}};
 // Koerper: hint = hinter dem Helden, vorn = davor. S Gelenke, B Masse, s Groesse, f Blickrichtung
 // Schulterplatte: Kuppel aus zwei Lagen mit Niete
 const kuppel=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,Math.PI,0);ctx.lineTo(x+a*.82,y+b*.5);ctx.lineTo(x-a*.82,y+b*.5);ctx.closePath();ctx.fill()};
 const stahl=(x,y,a,b,s)=>{kuppel(x,y+b*.75,a*.8+.8,b*.8+.8,OUT);kuppel(x,y+b*.75,a*.8,b*.8,'#5d7080');kuppel(x,y,a+.8,b+.8,OUT);kuppel(x,y,a,b,'#8296a6');lin([{x:x-a*.7,y:y-b*.35},{x:x-a*.1,y:y-b*.78},{x:x+a*.5,y:y-b*.6}],'#e8f2f8',.9*s);lin([{x:x-a*.8,y:y+b*.3},{x:x+a*.8,y:y+b*.3}],'#d4b050',.8*s)};
 const schiene=(a,b,w,s)=>{const p=mix(a,b,.22),q=mix(a,b,.86);Lp(ctx,p,q,w+1.4*s,OUT);Lp(ctx,p,q,w,'#8a9cac');Lp(ctx,mix(p,q,.1),mix(p,q,.8),w*.35,'#dfe9f0')};
 const stachel=(x,y,a,l,w)=>{const c=Math.cos(a),d=Math.sin(a);for(const[o,f]of[[.9,OUT],[0,'#b8d070']])tri({x:x-d*(w+o)-c*o,y:y+c*(w+o)-d*o},{x:x+d*(w+o)-c*o,y:y-c*(w+o)-d*o},{x:x+c*(l+o*1.6),y:y+d*(l+o*1.6)},f)};
 const ruecken=(S,u,f,o)=>{const q=mix(S.hip,S.neck,u);return{x:q.x-f*o,y:q.y}};
 const HINT={
  phoenix(E){const{S,s,f,st}=E,fl=Math.sin(tick*.12)*.12;for(let i=0;i<4;i++){const a=-2.0-i*.34-fl*(i+1),l=(15+i*3.4)*s*(.8+.3*st),q=ruecken(S,.85,f,2*s),X=q.x-f*Math.abs(Math.cos(a))*l*(i?1:.5),Y=q.y+Math.sin(a)*l*(1-i*.16);const dx=X-q.x,dy=Y-q.y,n=Math.hypot(dx,dy)||1,mx=q.x+dx*.62,my=q.y+dy*.62;for(const[w,c,e]of[[3.4,'#b02408',1.06],[2.3,'#ff8a20',1],[.9,'#fff0a0',.86]]){const a=-dy/n*w*s,b=dx/n*w*s;poly(ctx,[q,{x:mx+a,y:my+b},{x:q.x+dx*e,y:q.y+dy*e},{x:mx-a,y:my-b}],c)}}
   ctx.save();ctx.globalCompositeOperation='lighter';KU.gl(ctx,S.neck.x-f*6*s,S.neck.y,17*s,'255,120,20',.4*st);ctx.restore()},
  dorn(E){const{S,s,f,st}=E,n=2+Math.round(st*3);for(let i=0;i<n;i++){const q=ruecken(S,.95-i*.8/n,f,(E.B.sw*.75)*s);stachel(q.x,q.y,f>0?Math.PI+.45-i*.2:-.45+i*.2,(5+st*5-i*.5)*s,1.6*s)}},
  schatten(E){const{x,y,s,f,st}=E;for(let i=0;i<4+st*4;i++){const u=((tick*.7+i*9)%40)/40;ctx.globalAlpha=(.3+.3*st)*(1-u);circ(ctx,x-f*(4+u*10)*s+Math.sin(i*2.4)*4,y-2-u*(16+i*3)*s,(4-u*1.5)*s,i%2?'#3a1466':'#7a3ad0')}ctx.globalAlpha=1},
  geist(E){const{S,s,f,st}=E,X=S.sh.x-f*14*s,Y=S.sh.y-6*s+Math.sin(tick*.07)*2.5;ctx.save();ctx.globalCompositeOperation='lighter';KU.gl(ctx,X,Y,(9+st*5)*s,'255,215,110',.5);ctx.restore();ctx.globalAlpha=.6+.3*st;const r=(2.8+st*1.4)*s,t=tick*.12;poly(ctx,[{x:X-r,y:Y},{x:X+r,y:Y},{x:X+r*.7,y:Y+r*2.1+Math.sin(t)},{x:X+r*.1,y:Y+r*1.5},{x:X-r*.6,y:Y+r*2.5+Math.cos(t)}],'#ffe9a0');circ(ctx,X,Y,r,'#fff4c8');ctx.globalAlpha=1;for(const d of[-.35,.45])circ(ctx,X+d*r,Y,.6*s,'#5a3a08')},
  wind(E){const{x,y,s,f,st,lauf}=E;for(let i=0;i<2+Math.round(st*2);i++){const u=((tick*1.3+i*13)%26)/26,a=lauf?1:.45,l=(8+st*9)*s*a,Y=y-(3+i*5)*s;lin([{x:x-f*(6+u*10)*s,y:Y},{x:x-f*(6+u*10)*s-f*l,y:Y-1}],'#bff4ff',1.2,(1-u)*a)}}};
 const VORN={
  dorn(E){const{S,s,f,st}=E;const o=mix(S.sh,S.fe,.16);stachel(o.x-f*1.5*s,o.y-.6*s,f>0?-2.1:-1.04,(4.5+st*4)*s,1.7*s);if(st>.5){const q=mix(S.fe,S.fh,.3);stachel(q.x,q.y,f>0?-2.4:-.74,(3+st*2.6)*s,1.3*s)}if(st>.75)stachel(S.fk.x+f*1.5*s,S.fk.y,f>0?-.4:-2.74,3.6*s,1.3*s)},
  platte(E){const{S,s,f,st,B}=E;if(st>.45)schiene(S.fk,S.ff,(B.lf*.95)*s,s);if(st>.7){const q=mix(S.hip,S.neck,.66);poly(ctx,[{x:q.x-f*3.6*s,y:q.y-4*s},{x:q.x+f*4.6*s,y:q.y-4*s},{x:q.x+f*3.6*s,y:q.y+3.6*s},{x:q.x-f*1.6*s,y:q.y+3.6*s}],OUT);poly(ctx,[{x:q.x-f*2.8*s,y:q.y-3.2*s},{x:q.x+f*3.8*s,y:q.y-3.2*s},{x:q.x+f*2.8*s,y:q.y+2.8*s},{x:q.x-f*1*s,y:q.y+2.8*s}],'#a8bac8');lin([{x:q.x-f*2*s,y:q.y-2.4*s},{x:q.x+f*2.8*s,y:q.y-2.4*s}],'#f0f6fa',1*s)}
   if(st>.4)schiene(S.fe,S.fh,(B.af*.95)*s,s);const o=mix(S.sh,S.fe,.3);stahl(o.x-f*.6*s,o.y,(3.2+st*1.5)*s,(3+st*1.3)*s,s)},
  ranke(E){const{S,s,f,st}=E;lin([S.ff,{x:S.ff.x+f*2.4*s,y:(S.ff.y+S.fk.y)/2},S.fk,{x:S.hip.x+f*1.5*s,y:(S.hip.y+S.fk.y)/2},mix(S.hip,S.neck,.2+st*.5)].map((q,i)=>({x:q.x+(i%2?-1:1)*1.4*s,y:q.y})),'#2f8a3a',1.2*s,.9);for(let i=0;i<2+Math.round(st*3);i++){const q=i<2?mix(S.ff,S.fk,.3+i*.6):mix(S.hip,S.neck,(i-2)*.24);ell(ctx,q.x+(i%2?-2:2)*s,q.y,2*s,1.1*s,'#7dff8a')}
   for(let i=0;i<1+st*2;i++){const u=((tick+i*25)%60)/60;ctx.globalAlpha=1-u;const X=S.hip.x+Math.sin(i*2.6)*8*s,Y=S.hip.y-u*20*s;ctx.fillStyle='#9dffb0';ctx.fillRect(X-1.5,Y-.5,3,1);ctx.fillRect(X-.5,Y-1.5,1,3)}ctx.globalAlpha=1},
  herz(E){const{S,s,f,st}=E,q=mix(S.hip,S.neck,.68),b=1+.18*Math.max(0,Math.sin(tick*.14)),r=(1.4+st*1.1)*s*b,X=q.x+f*2*s;ctx.save();ctx.globalCompositeOperation='lighter';KU.gl(ctx,X,q.y,(5+st*5)*s,'255,50,80',.55);ctx.restore();for(const[o,c]of[[.8,OUT],[0,'#ff5a70']]){circ(ctx,X-r*.55,q.y-r*.3,r*.75+o,c);circ(ctx,X+r*.55,q.y-r*.3,r*.75+o,c);tri({x:X-r*1.25-o,y:q.y},{x:X+r*1.25+o,y:q.y},{x:X,y:q.y+r*1.6+o},c)}},
  rune(E){const{S,s,st}=E,q=mix(S.fe,S.fh,.55),r=(4+st*2.4)*s;ctx.globalAlpha=.9;ctx.strokeStyle='#8a9aff';ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(q.x,q.y,r,r*.45,tick*.02,0,7);ctx.stroke();for(let i=0;i<3;i++){const a=tick*.09+i*2.1;ctx.fillStyle='#dfe4ff';ctx.fillRect(q.x+Math.cos(a)*r-.8,q.y+Math.sin(a)*r*.45-.8,1.6,1.6)}ctx.globalAlpha=1},
  hast(E){const{S,s,f,st}=E;for(let i=0;i<2+Math.round(st*2);i++){const u=((tick*1.6+i*9)%20)/20,Y=S.fh.y+(i-1)*3.2*s;lin([{x:S.fh.x-f*(3+u*5)*s,y:Y},{x:S.fh.x-f*(8+u*5+st*4)*s,y:Y}],'#ffe060',1,.9*(1-u))}},
  gold(E){const{S,s,f,st}=E,X=S.hip.x-f*3.4*s,Y=S.hip.y+2*s,r=(1.8+st*1.2)*s;circ(ctx,X,Y,r+.8,OUT);circ(ctx,X,Y,r,'#8a5a20');circ(ctx,X,Y-r,r*.6,'#ffd040');if(tick%50<8)lin([{x:X-2.5,y:Y-r},{x:X+2.5,y:Y-r}],'#fffbe0',.9)},
  weise(E){const{S,s,st}=E;for(let i=0;i<2+Math.round(st*2);i++){const a=tick*.05+i*2.1;circ(ctx,S.head.x+Math.cos(a)*7.5*s,S.head.y-1.5*s+Math.sin(a)*2.6*s,(.8+st*.5)*s,'#c9a2ff')}}};
 const lage=(p,C,pose,k)=>{const s=C.scale*k,B=bodyOf(C);return{x:p.x,y:p.y,f:p.f,s,B,S:skel(p.x,p.y,p.f,s,pose,B,C),wv:C.wv||C.weapon,zwei:C.weapon==='daggers'||C.weapon==='twin'||(C.wv||C.weapon)==='none',lauf:p.act==='walk'||p.act==='dash'}};
 let L=[],E=null;
 // Vor dem Helden aufrufen: waehlt aus und malt, was hinter ihm liegt
 function hinten(p,C,pose,k){L=p.down||!p.stk?[]:wahl(p);if(!L.length)return;E=lage(p,C,pose,k);ctx.save();for(const e of L)if(!e.w&&HINT[e.k]){E.st=e.st;HINT[e.k](E)}ctx.restore()}
 // Nach dem Helden: Koerper, dann Waffe (Zwillingswaffen und Faeuste an beiden Haenden)
 function vorn(){if(!L.length)return;const{S,s,f,wv}=E;ctx.save();for(const e of L)if(!e.w&&VORN[e.k]){E.st=e.st;VORN[e.k](E)}
  const B=[klinge(S.fh,S.wa,f,s*1.05,wv)];if(E.zwei)B.push(klinge(S.bh,S.ba,f,s,wv));for(const e of L)if(e.w)for(const b of B){WF[e.k](b,e.st);ctx.globalAlpha=1}ctx.restore();L=[]}
 return{hinten,vorn,wahl,KL,alle:[...W,...K].map(e=>e[0])}})();
