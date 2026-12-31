// Fallen Thrones - ENTWICKLUNGEN der sechs neuen Helden (17 bis 22): gemeinsamer Baukasten fuer das BILD. Nie Spielregel. IM BAU, nur mit ?helden6=1
// =====================================================================================
// Weiterentwicklung statt neuer Figur: die Form nimmt den Bau des Helden (H6.BAUE), faerbt ihn um und haengt eigene Teile an. Regeln: evo_n6.js und evo_n6_<held>.js
// EVO6.form(ci,{...}), Schluessel = 'Stufe.Weg':
//  farben {'1.0':{'#alt':'#neu'}}  jede Farbe der Figur darf ersetzt werden. Stufe 2 und 3 erben von Stufe 1 desselben Wegs, wenn dort nichts steht
//  teile  {'1.0'(q){...}}          eigene Teile, q = HOCH. function* mit yield, wenn es viele sind
//  dicht  [HOCH, NIEDRIG]          Ecken der Grundfigur mal: macht Platz fuer die Teile (Grenze 7410 und 4548 Dreiecke)
//  fluegel {'3.0':1.2}             Groesse des Schlags: diese Form hat Schwingen auf den Knochen FL und FR
//  aura   {'3.0':[Farbe,Farbe2]}   Funken um die Figur, fehlt sie, gilt die Farbe der Form ab Stufe 2
//  fall, flug (p,f,g,z,e,B3)       Aussehen der gemeinsamen Geschosse a_n6fall (faellt vom Himmel, Einschlag bei Bild 22) und a_n6flug (sucht oder fliegt)
// =====================================================================================
const EVO6=typeof H6==='undefined'||!H6||typeof EVO3==='undefined'||!EVO3.gross?null:(()=>{
 const{W,BAUE,DICHT,an,ton,misch,platte,zacke,reifen,klotz,gelenk,S2,GOLD,GOLD2,TAU,cos,sin}=H6,{Q,rot,orte,dreh,kug,rohr,mm,ZUS,CH,HD,ORB}=W,FL=ZUS+5,FR=ZUS+6,QUER=rot(1.5708,0,0),YS=1.25;
 // Ein Stueck Bau mit anderen Farben und anderer Feinheit
 function stueck(f,karte,fein){const c0=Q.col,a=W.stand(),f0=a.fein;if(karte)Q.col=c=>c0(typeof c==='string'&&karte[c]||c);if(fein)W.stand(Object.assign({},a,{fein:f0*fein}));try{return f()}finally{Q.col=c0;if(fein)W.stand(Object.assign(W.stand(),{fein:f0}))}}
 // ---------------------------------------------------------- TEILE
 // Strahl in der yz-Ebene: Winkel a (0 = oben, + = zur Seite z), Fuss bei r, Laenge l, Breite b
 const strahl=(o,a,r,l,b,c,c2,d=.7,x=0)=>orte([o[0]+x,o[1]+cos(a)*r,o[2]+sin(a)*r],mm(rot(0,0,a),QUER),()=>platte([[-b,0],[b,0],[b*.7,l*.5],[0,l],[-b*.7,l*.5]],d,c,c2||c));
 // Schein hinter dem Kopf oder Ruecken: Ring und Strahlen
 const schein=(b,o,r,c,o2={})=>{an(b,2);orte(o,mm(rot(0,0,0),rot(0,1.5708,0)),()=>reifen([0,0,0],null,r,o2.d||.6,ton(c,1.35),20));const n=o2.n||0;for(let i=0;i<n;i++){an(b,i%2?1:2);strahl(o,i/n*TAU,r*1.08,r*(i%2?.32:o2.l||.6),r*.1,i%2?o2.g||GOLD:ton(c,1.4),i%2?o2.g2||GOLD2:ton(c,1.15))}};
 // Schwingen: n Federn je Seite, l Laenge, c vorn, c2 Spitze. art 'feder', 'glas', 'stein'. Wurzel w
 const WURZEL=[-7,12,4];
 const schwingen=(o)=>{const w=o.w||WURZEL,n=o.n||7,l=o.l||26,a0=o.a0??.35,a1=o.a1??2.25;for(const s of S2){const b=s>0?FL:FR,O=[w[0],w[1],w[2]*s];an(b,o.gk??.8);const E=[w[0]-3,w[1]+l*.32*cos(a0+.2),(w[2]+l*.42*sin(a0+.5))*s];rohr([O,[(O[0]+E[0])/2,(O[1]+E[1])/2+2,(O[2]+E[2])/2],E],[1.9,1.6,1.1],o.k||o.c,6);
  for(let i=0;i<n;i++){const u=i/(n-1),a=(a0+(a1-a0)*u)*s,q=l*(1-u*.42)*(o.zack&&i%2?.74:1),t=1-u,p=[O[0]+(E[0]-O[0])*t-.35*i,O[1]+(E[1]-O[1])*t,O[2]+(E[2]-O[2])*t];an(b,o.g??0);orte(p,mm(rot(0,0,a),QUER),()=>platte(o.art==='glas'?[[-1,0],[1.4,q*.1],[2.4,q*.6],[0,q],[-1.9,q*.45]]:o.art==='flamme'?[[-1.4,0],[1.6,0],[2.4,q*.4],[.4,q],[-.6,q*.6],[-2.2,q*.44]]:[[-1.2,0],[1.4,0],[2.1,q*.62],[.5,q],[-1.7,q*.7]],.8,i%2?o.c:o.c3||o.c,o.c2||o.c))}
  if(o.licht){an(b,2);for(let i=0;i<n;i+=2){const u=i/(n-1),a=(a0+(a1-a0)*u)*s,q=l*(1-u*.42)*.8,t=1-u;orte([O[0]+(E[0]-O[0])*t-.35*i+1,O[1]+(E[1]-O[1])*t,O[2]+(E[2]-O[2])*t],mm(rot(0,0,a),QUER),()=>platte([[-.3,q*.2],[.4,q*.2],[.3,q*.8],[0,q],[-.3,q*.8]],.5,ton(o.licht,1.4)))}}}};
 // Krone: Reif und Zacken um die y-Achse
 const krone=(b,o,r,h,n,c,c2,edel)=>{an(b,1);orte(o,null,()=>{reifen([0,0,0],null,r,r*.13,c,14);for(let i=0;i<n;i++){const a=i/n*TAU;zacke([cos(a)*r,0,sin(a)*r],[cos(a)*r*1.1,h*.5,sin(a)*r*1.1],[cos(a)*r*1.2,h*(i%2?.7:1),sin(a)*r*1.2],r*.22,c2&&i%2?c2:c)}if(edel){W.GL=2;for(let i=0;i<n;i+=2){const a=(i+.5)/n*TAU;kug(cos(a)*r*1.08,r*.05,sin(a)*r*1.08,r*.13,r*.16,r*.13,ton(edel,1.4),{n:6,m:4})}}})};
 // Reihe von Dornen: L = [[x,y,z,dx,dy,dz,l,r],...]
 const dornen=(b,L,c,g=.8)=>{an(b,g);for(const[x,y,z,dx,dy,dz,l,r]of L){const q=Math.hypot(dx,dy,dz)||1,e=[dx/q*l,dy/q*l,dz/q*l];zacke([x,y,z],[x+e[0]*.5,y+e[1]*.5,z+e[2]*.5],[x+e[0],y+e[1],z+e[2]],r,c)}};
 // Edelstein, Glutstelle
 const stein=(b,x,y,z,r,c,f=1.4)=>{an(b,2);kug(x,y,z,r*.7,r,r,ton(c,f),{n:7,m:5})};
 const flamme=(b,x,y,z,h,r,c,f=1.35)=>{an(b,2);dreh([[y,r*.5,r*.5,x,z],[y+h*.25,r,r,x-.2,z],[y+h*.6,r*.55,r*.55,x-h*.08,z],[y+h,.05,.05,x-h*.2,z]],{c:ton(c,f),n:6,sh:[1,1]})};
 // Umlaufende Dinge auf ORB: n Stueck im Abstand r, bau(i) im eigenen Ursprung
 const kreisel=(n,r,h,bau)=>{for(let i=0;i<n;i++){const a=i/n*TAU;an(ORB);orte([cos(a)*r,h+(i%2)*4-14,sin(a)*r],rot(-a,0,0),()=>bau(i))}};

 // Leichte Fassungen fuer Zugaben: die grossen Stuecke der Grundfiguren (glocke6, ratte6, krone6) kosten zu viele Dreiecke. Sitzen im eigenen Ursprung
 const glocke=(h,r,o={})=>{const g=W.GL,b=W.K;W.GL=o.gl??.9;dreh([[0,r],[h*.12,r*.98],[h*.3,r*.74],[h*.72,r*.56],[h*.94,r*.3],[h,.1]],{c:o.c||GOLD,n:11,sh:[.72,1.16]});W.GL=1;reifen([0,h*.06,0],null,r*1.02,r*.07,o.r||GOLD,10);if(o.li){W.GL=2;rohr([[r*.98,0,-r*.1],[r*.82,h*.26,r*.1],[r*.66,h*.5,-r*.05]],[r*.08,r*.07,.03],ton(o.li,1.35),4)}W.GL=0;kug(0,-h*.05,0,r*.24,r*.24,r*.24,'#6a5c4c',{n:6,m:4});W.GL=g;W.K=b};
 const kaese=(f)=>{const g=W.GL;W.GL=.6;orte([0,0,0],rot(0,0,0),()=>{const v=[[-5,0],[5.4,-4.2],[5.4,4.2]].map(([x,z])=>[x*f,z*f]),T=[...v.map(([x,z])=>[x,-3*f,z]),...v.map(([x,z])=>[x,2.6*f,z])].map(W.tx),m=W.tx([2*f,0,0]),c=ton('#f7c42e',1),h=ton('#ffdf6a',1.05),D=(i,j,k,q)=>{W.neuesTeil();W.dr(T[i],T[j],T[k],q,q,q,m)};D(3,4,5,h);D(0,1,2,c);D(0,1,4,c);D(0,4,3,c);D(0,2,5,c);D(0,5,3,c);D(1,2,5,h);D(1,5,4,h)});W.GL=0;for(const[x,y,z,r]of[[5.4,.4,1.6,1.3],[5.4,-1.2,-1.8,1],[1.6,2.6,.4,1.1],[1,0,2.4,.9],[1,0,-2.4,.9]])kug(x*f,y*f,z*f,r*f,r*f,r*f,'#b87412',{n:5,m:3});W.GL=g};
 const ratte=(f,o={})=>{const g=W.GL,c=o.c||'#6f6a72',R=o.r||'#e79a9a';W.GL=0;kug(-1*f,3.4*f,0,6*f,3.6*f,3.6*f,c,{n:8,m:5});rohr([[3*f,4.8*f,0],[7*f,4.8*f,0],[11.4*f,3.8*f,0]],[3.3*f,2.7*f,.5*f],c,7);for(const s of S2){kug(4.2*f,8.2*f,s*2.7*f,.8*f,2.5*f,2.2*f,c,{n:7,m:4});W.GL=2;kug(7.8*f,6*f,s*1.9*f,.7*f,.8*f,.7*f,ton(o.auge||'#ffd23a',1.4),{n:5,m:3});W.GL=0}rohr([[-6*f,3*f,0],[-12*f,1.6*f,1.6*f],[-18*f,4*f,-1*f]],[1*f,.7*f,.1],R,4);if(o.krone){const k=W.K;W.GL=1;orte([4.6*f,7.4*f,0],rot(0,0,.15),()=>{reifen([0,0,0],null,2*f,.4*f,GOLD,7);for(let i=0;i<5;i++){const a=i/5*TAU;zacke([cos(a)*2*f,0,sin(a)*2*f],[cos(a)*2.2*f,1.6*f,sin(a)*2.2*f],[cos(a)*2.4*f,3.4*f,sin(a)*2.4*f],.6*f,GOLD)}});W.K=k}W.GL=g};

 // ---------------------------------------------------------- ANMELDEN
 // NEULOOK braucht je Held einen Eintrag fuer die Grundfigur, sonst kann evo3d.js die Form nicht einstellen. rar -1 = kein waehlbarer Skin
 function form(ci,o){if(!NEULOOK.NAME[ci])NEULOOK.skin(ci,0,{name:'GRUNDFIGUR',rar:-1});const erbe=(m,s,w)=>{if(!m)return null;for(let i=s;i>0;i--)if(m[i+'.'+w])return m[i+'.'+w];return null},d0=DICHT[ci]||[1,.46],dk=o.dicht||[.84,.84];
  EVO3.neu(ci,{k:o.k,
   *bau(C,q,s,w){const m=erbe(o.farben,s,w),fe=q?d0[0]*dk[0]:d0[1]*dk[1]/.46,r=BAUE[ci](C);let x;do x=stueck(()=>r.next(),m,fe);while(!x.done&&(yield,1));yield;W.K=0;W.GL=0;
    const t=o.teile[s+'.'+w];if(t){const g=t.call(o.teile,!!q,s);if(g&&g.next)while(!g.next().done)yield}W.GREC=null},
   zusatz:(x,s,w,alt)=>{alt();const z=o.fluegel&&o.fluegel[s+'.'+w];if(!z)return;const S=x.S,a=x.art,t=x.tk,auf=a==='ult'||a==='sieg'||a==='flug'||a==='special'?.42:a==='dash'?-.5:a==='ko'?-.7:-.06,f0=S.fl6||0,f=S.fl6=f0+(auf-f0)*(1-Math.pow(.84,x.dt||0)),h=z*(f+.1*sin(t*(a==='lauf'?.16:.07)));
     for(const s2 of S2)gelenk(x,s2>0?FL:FR,x.Mc,x.cb,[WURZEL[0],WURZEL[1],WURZEL[2]*s2],rot(-s2*Math.max(0,-f)*.9+s2*.18,0,-s2*h))},
   fx(p,s,S,art,o1,e,alt){alt();if(art==='ko'||p.down||e.s<2)return;const B3=EK.B3;if(!B3.funke)return;const A=o.aura&&o.aura[e.f],F=EVOS.form(ci,p.evo),c=A?A[0]:F&&F.c||'#ffffff',h=A?A[1]:B3.hell(c),k=FX3.W.bt(),n=e.s===3?7:4,R=e.s===3?26:20;
     for(let i=0;i<n;i++){const u=((k*.012+i*.381)%1),a=i*2.399+k*.035;B3.funke.zeig(o1.x+cos(a)*R*(1-u*.35),o1.y+3+u*(e.s===3?64:44),o1.z+sin(a)*R*(1-u*.35),{s:(e.s===3?1.5:1.1)*(1-u)*Math.min(1,u*6)+.01,c:i%2?c:h})}
     if(e.s===3)B3.kreis(S,'n6r',1,o1.x,o1.y+.9,o1.z,{r:27,c,c2:B3.dunkel(c)});if(o.fx)o.fx(p,s,S,art,o1,e)},
   proj:Object.assign({
    a_n6fall:(p,m,g,z,e)=>faellt(p,m,g,z,e,o.fall),
    a_n6flug:(p,m,g,z,e)=>{const B3=EK.B3;if(o.flug&&B3.fa){const k=p.age,jung=m.k!==k;m.k=k;o.flug(p,m,g,z,e,B3,B3.fa(p.col),jung)}}},o.proj)})}
 // Fallendes Ding: Zielkreis, Sturz von oben, Einschlag. ding(p,x,y,z,s,a,c,B3,k) malt es, nach dem Einschlag steckt es noch kurz im Boden
 function faellt(p,m,g,z,e,ding){const B3=EK.B3,F=FX3.W;if(!B3.fa)return;const c=B3.fa(p.col),k=p.age,r=p.r,neu=!m.e;m.e=1;if(k<22){B3.kreis(m,'d',2,p.x,g+1,z,{r,c,c2:'#ffffff',g:12});const u=k/22;if(ding)ding(p,p.x,g+(1-u*u)*180,z,r/26,k*.02,c,B3,k);return}
  if(!m.b){m.b=1;if(m.d)m.d.l=m.d.t+6;F.decke(3,p.x,g+1,z,{r:r*.9,l:48,c,c2:'#17121a'});F.bogen(1,p.x,g+1.5,z,{w:3.1416,r0:5,r1:r*1.4,l:17,c,c2:B3.hell(c)});F.stern(p.x,g+10,z,r*.95,c,9);F.spane(p.x,g+7,z,12,['#ffffff',B3.hell(c),c],4);F.brocken(p.x,g+3,z,6,F.STEIN(),1.7)}
  const u=(k-22)/22;if(u<1&&ding)ding(p,p.x,g-u*u*30,z,r/26,.44,c,B3,k)}
 return{form,kaese,glocke,ratte,schein,strahl,schwingen,krone,dornen,stein,flamme,kreisel,stueck,FL,FR,WURZEL,modell:(ci,bau,n,o)=>EVO3.modell(ci,bau,n,o)}})();
