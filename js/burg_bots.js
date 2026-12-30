// Fallen Thrones - BURG GEGEN BURG: so stuermen und verteidigen die Computer-Helden (abschaltbar mit ?burg=0, nur waehrend eines Sturms, sonst fragt niemand hier). Regeln: burg_sturm.js
// Angreifer: Tor, dann Verteidiger und Tuerme im Weg, Schildsteine, Thron. Einer bedient das Katapult, solange das Tor steht. Wird die Zeit knapp, gehen alle auf den Thron.
// Verteidiger: solange das Tor steht, bedient einer den Kessel und einer flickt, der Rest wartet dahinter. Danach geht jeder auf den Angreifer, der dem Thron am naechsten ist.
// =====================================================================================
const BSBOT=(()=>{
 const B=BSTURM,YS=1.25,ab=B.ab,HU=new WeakMap(),KNAPP=40*60;
 // Bots zielen nur auf Gegner mit isHero genau und nehmen nur gegen sie Spezial und Dash (wie in survival_bots.js)
 const huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h},mit=p=>!!p&&p.bot&&!!B.ka();
 const seite=s=>B.wach(s).filter(p=>p.bot),platz=(p,L)=>L.indexOf(p),mensch=s=>B.wach(s).some(p=>!p.bot);
 // Wert eines Ziels fuer den Angreifer: Abstand plus Aufschlag, das kleinste gewinnt
 function wertAn(p,m,K){const q=m.kh,d=ab(p,m);
  if(q.burg==='tor')return d;if(B.torZu())return q.x>B.LINIE&&d<150?d+20:1e9;   // vor dem Tor zaehlt nur, was auch draussen steht
  const eilt=K.t<KNAPP;if(q.burg==='thron')return d+(eilt?-200:B.steine()?90:0);if(q.burg==='stein')return eilt?d+400:d+10;
  if(eilt)return d+150;if(q.isHero)return d<75?d-25:d+420;if(q.bau)return d<95&&q.ty!=='spawn'?d+30:d+600;return d<60?d:d+700}
 // Verteidiger: wer dem Thron nah ist, geht vor. Durch das geschlossene Tor hindurch lohnt nur, wer schiessen kann
 function wertAb(p,m,K){const q=m.kh,d=ab(p,m);if(B.torZu()&&q.x>B.LINIE-10&&d>70&&!AH.fern(p.ci))return 1e9;return d*.6+ab(m,K.thron)*.4-(q.isHero?20:0)}
 function ziel(p,A){const K=B.ka();if(K.ph!=='kampf')return null;const f=p.side===K.an?wertAn:wertAb;let b=null,bs=1e8;for(const m of Wv.al){if(!m.kh||m.down||m.gone||!(m.hp>0))continue;const w=f(p,m,K)-(A.mz===m.id?18:0);if(w<bs){bs=w;b=m}}A.mz=b?b.id:-1;return b?huelle(b):null}
 // Aufgabe an einem Kreis: [x,y] oder null. Der Erste der Liste, dem niemand zuvorkommt
 function wohin(p,A,tg,bd){const K=B.ka();if(K.ph!=='kampf')return[p.x,p.y];const L=seite(p.side),i=platz(p,L);
  if(p.side===K.an){const q=K.kata;if((B.torZu()||L.length>2&&B.steine()&&K.t>KNAPP)&&q.ruhe<50&&i===L.length-1&&(L.length>1||mensch(p.side)||q.ruhe<=0&&ab(p,q)<120))return[q.x,q.y];return null}
  if(!B.torZu()){if(tg)return null;return[K.thron.x+50,K.thron.y+(i-1)*30]}
  const vorn=B.wach(K.an).some(q=>B.imPech(q));if(i===0&&K.kessel.ruhe<60&&(vorn||K.kessel.drin>0))return[K.kessel.x,K.kessel.y];
  if(i===(L.length>1?1:0)&&K.flick.rest>0&&K.tor.hp<K.tor.maxhp*.8)return[K.flick.x,K.flick.y];
  if(tg&&AH.fern(p.ci)&&bd<200)return null;return[572,B.mitteY(K.ab)+(i%2?34:-34)]}
 // Im Sturm zieht sich kein Angreifer zurueck (er kommt nach fuenf Sekunden wieder)
 if(B.an()){
  {const z0=SPIEL.ziel;SPIEL.ziel=(p,A,tg,bd)=>mit(p)?ziel(p,A):z0(p,A,tg,bd)}
  {const b0=SPIEL.bot;SPIEL.bot=(p,A,tg,bd)=>mit(p)?wohin(p,A,tg,bd):b0(p,A,tg,bd)}
  {const w0=TB.weg;TB.weg=(p,A,tg,bd,tr,z)=>mit(p)&&(p.side===B.ka().an||z)?null:w0(p,A,tg,bd,tr,z)}
  {const b0=botIn;botIn=function(p){const o=b0(p),K=mit(p)?B.kampf():null;if(!K||p.down)return o;
    if(p.uc>=100&&p.act!=='ult'&&!(p.stun>0)&&Math.random()<.06){const R=AU.U[p.ci].R*.8,an=p.side===K.an;if(B.wach(1-p.side).some(q=>ab(p,q)<R)||an&&K.ob.some(q=>q.burg!=='stein'&&B.lebt(q)&&ab(p,q)<R))o.ulti=true}return o}}
 }
 return{ziel,wohin}})();
