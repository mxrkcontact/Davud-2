// Fallen Thrones - ANGRIFF: direkteres Zuschlagen und Kamera im Kampf. SURVIVAL und 3 GEGEN 3, nie WELLEN und DUELL
// =====================================================================================
// STANDARD: DIREKT an, ANSICHT 0 (Kamera wie frueher). ?direkt=0|1 (Speicher davud_direkt), ?ansicht=1|2|3 (Speicher davud_ansicht). ?angriffe=0 schaltet alles aus,
//   ?angriffe=1 wieder den Standard an (schwung=beste, halt=2, direkt=1, siehe angriff3d.js, angriff_halt.js und hier). Im Spiel AGD.setze('direkt',1), AGD.setze('ansicht',2)
// DIREKT, zwei Dinge:
//   MERKEN (Regel, entscheidet der Host): wer im 3 GEGEN 3 noch waehrend des letzten Schlags tippt, bekommt den naechsten Schlag sofort danach. Bisher ging der Druck nach wenigen Bildern verloren.
//     Der Schlag kommt nie frueher als bisher moeglich und kostet weiter eine Ladung. Im SURVIVAL merkt sich der Dauerangriff den Druck schon heute.
//   DREHEN (nur Bild): steht der eigene Held neben einem Ziel, dreht er sich weich dorthin, schon bevor er zuschlaegt. Beim Aufladen auch im Laufen.
// ANSICHT-1 faehrt im Kampf sanft naeher heran und danach wieder zurueck. ANSICHT-2 schaut flacher ueber die Schulter. ANSICHT-3 rueckt Held und Ziel zusammen ins Bild.
const AGD=(()=>{
 const W={direkt:0,ansicht:0},M={direkt:1,ansicht:3},BEST={direkt:1,ansicht:0},MERK=32;
 {const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},q=new URLSearchParams(location.search),aus=(q.get('angriffe')??LS('davud_angriffe'))==='0';for(const k in W){const u=q.get(k),v=u!==null?u:LS('davud_'+k)??(aus?0:BEST[k]);W[k]=clamp(+v|0,0,M[k]);if(u!==null)try{localStorage.setItem('davud_'+k,String(W[k]))}catch(e){}}}
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!Wv.du&&scene==='arena',drei=()=>an()&&!!A3D.on;
 // ---------------------------------------------------------- MERKEN (Host)
 {const w0=updWP;updWP=function(p,inp){if(!W.direkt||!an()||Wv.srv||!p||p.bot||p.down||p.gone){if(p)p.mrk=null;return w0(p,inp)}
   // Der Druck kam waehrend eines Schlags: bis zu MERK Bilder aufheben, das Ziel dazu. Ein anderer Druck ersetzt ihn
   if(inp&&inp.light&&isAtk(p)&&(p.amo??3)>=1){p.mrk={t:MERK,z:inp.zx!=null?[inp.zx,inp.zy]:null}}else if(inp&&(inp.special||inp.dash||inp.ulti||inp.light))p.mrk=null;
   const k=p.mrk;if(k){if(--k.t<0||p.stun>0)p.mrk=null;else if(!isAtk(p)&&inp&&!inp.light&&!inp.ld&&!p.buf){inp=Object.assign({},inp,{light:true},k.z?{zx:k.z[0],zy:k.z[1]}:null);p.mrk=null}}
   const a=p.aid;w0(p,inp);if(p.aid!==a)p.mrk=null}}
 // ---------------------------------------------------------- DREHEN (nur Bild, nur der eigene Held)
 const D={a:null,t:-9,u:0,V:null},wink=a=>Math.atan2(Math.sin(a),Math.cos(a));
 if(typeof H3D!=='undefined'&&H3D.hero){const h0=H3D.hero;H3D.hero=function(p,x,y,z,a){if(!W.direkt||!p||typeof a!=='number'||!an()||p!==Wv.P[mySlot()]||p.down||Wv.win!=null&&Wv.phase==='over')return h0.apply(this,arguments);
   if(D.V!==Wv||tick-D.t>8){D.V=Wv;D.u=0}const n=Math.max(0,Math.min(4,tick-D.t));D.t=tick;let z2=null;const ld=p.ld>0,hand=STEUER.zielt();
   if(!isAtk(p)&&(p.act==='idle'||ld)){if(hand&&!hand.ab)z2=Math.atan2(hand.y,hand.x);else{const m=STEUER.marke();if(m)z2=Math.atan2((m.y-p.y)*1.25,m.x-p.x)}}
   if(z2!==null)D.z=z2;D.u+=((z2!==null?1:0)-D.u)*(1-Math.pow(isAtk(p)?.5:.84,n));if(D.u<.01||D.z===undefined)return h0.apply(this,arguments);
   const A=[...arguments];A[4]=a+wink(D.z-a)*D.u;return h0.apply(this,A)}}
 // ---------------------------------------------------------- ANSICHT (nur Bild)
 if(typeof KAMN!=='undefined'){const K={t:-9,n:0,x:0,y:0,V:null};
  // Naehe zum Kampf 0..1: ein Gegner ist nah oder der Held schlaegt gerade. Faehrt in rund einer halben Sekunde hinein, langsamer heraus
  const lauf=()=>{if(K.V!==Wv){K.V=Wv;K.n=K.x=K.y=0;K.t=tick}let n=Math.min(20,tick-K.t);K.t=tick;if(n<=0)return;const p=Wv.P[mySlot()];let z=0,dx=0,dy=0;if(p&&!p.down&&!p.gone&&Wv.phase==='fight'){const m=STEUER.marke()||p.zM;
     if(m&&!m.down&&!m.gone&&!m.dead&&m.act!=='die'){dx=m.x-p.x;dy=m.y-p.y;const d=Math.hypot(dx,dy*1.25);if(d<190){z=clamp((190-d)/70,0,1)}else dx=dy=0}if(isAtk(p)||p.ld>0)z=Math.max(z,.7)}
    while(n-->0){K.n+=(z-K.n)*(z>K.n?.05:.018);K.x+=(dx-K.x)*.05;K.y+=(dy-K.y)*.05}};
  const a0=KAMN.abstand,n0=KAMN.neigung,z0=KAM.zug,gut=()=>W.ansicht&&drei()&&KAMN.an()&&!(typeof MB!=='undefined'&&MB.jubel&&MB.jubel());
  KAMN.abstand=function(){const r=a0.apply(this,arguments);if(!gut())return r;lauf();return r*(W.ansicht===1?1-.2*K.n:W.ansicht===2?.8:1+.04*K.n)};
  KAMN.neigung=function(){const r=n0.apply(this,arguments);return gut()&&W.ansicht===2?r*.76:r};
  KAM.zug=function(p){const q=z0.apply(this,arguments);if(!q||!gut()||W.ansicht!==3)return q;return Object.assign({},q,{x:q.x+K.x*.42*K.n,y:q.y+K.y*.42*K.n})}}
 return{W,MERK,setze(k,v){if(!(k in W))return;W[k]=clamp(+v|0,0,M[k]);try{localStorage.setItem('davud_'+k,String(W[k]))}catch(e){}}}})();
