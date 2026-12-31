// Fallen Thrones - Spielart BURG GEGEN BURG im 3 gegen 3: so stuermen und verteidigen die Computer-Helden. Regeln: burg_3g3.js. Vorbild: burg_bots.js (Burgsturm im SURVIVAL)
// Angreifer: Tor, dann Verteidiger und Tuerme im Weg, Schildsteine, Thron. Einer bedient das Katapult, solange das Tor steht. Wird die Zeit knapp, gehen alle auf den Thron.
// Verteidiger: solange das Tor steht, bedient einer den Kessel und einer flickt, der Rest wartet dahinter. Danach geht jeder auf den Angreifer, der dem Thron am naechsten ist.
// =====================================================================================
const BURG3BOT=(()=>{
 const B=BURG3,ab=B.ab,HU=new WeakMap(),KNAPP=35*60;
 // Bots nehmen Spezial und Dash nur gegen Ziele mit isHero: Tor, Steine, Thron und Tuerme bekommen darum eine Huelle, die sonst alles durchreicht
 const huelle=m=>{if(m.isHero)return m;let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h},mit=p=>!!p&&p.bot&&!!B.kampf(),seite=t=>B.wach(t).filter(p=>p.bot);
 function wertAn(p,q,K){const d=ab(p,q);if(q.burg==='tor')return d;if(B.torZu())return q.x>B.LINIE&&d<150?d+20:1e9;   // vor dem Tor zaehlt nur, was auch draussen steht
  const eilt=K.t<KNAPP;if(q.burg==='thron')return d+(eilt?-200:B.steine()?90:0);if(q.burg==='stein')return eilt?d+400:d+10;
  if(eilt)return d+150;if(q.isHero)return d<75?d-25:d+420;if(q.bau)return d<95&&q.ty!=='spawn'?d+30:d+600;return d<60?d:d+700}
 // Durch das geschlossene Tor hindurch lohnt nur, wer schiessen kann. Sonst geht vor, wer dem Thron am naechsten ist
 function wertAb(p,q,K){const d=ab(p,q);if(B.torZu()&&q.x>B.LINIE-10&&d>70&&!AH.fern(p.ci))return 1e9;return d*.6+ab(q,K.thron)*.4}
 function ziel(p,A){const K=B.kampf();if(!K)return null;const an=p.team===K.an,L=B.wach(1-p.team).filter(q=>!(q.invis>0)).concat(an?B.ziele(p):[]),f=an?wertAn:wertAb;let b=null,bs=1e8;for(const q of L){const k=q.isHero?'h'+q.slot:q.id,w=f(p,q,K)-(A.mz===k?18:0);if(w<bs){bs=w;b=q}}A.mz=b?b.isHero?'h'+b.slot:b.id:-1;return b?huelle(b):null}
 // Aufgabe an einem Kreis: [x,y] oder null
 function bot(p,A,tg,bd){const K=B.kampf();if(!K)return[p.x,p.y];const L=seite(p.team),i=L.indexOf(p),mensch=L.length<B.wach(p.team).length;
  if(p.team===K.an){const q=K.kata;if((B.torZu()||L.length>2&&B.steine()&&K.t>KNAPP)&&q.ruhe<50&&i===L.length-1&&(L.length>1||mensch||q.ruhe<=0&&ab(p,q)<120))return[q.x,q.y,6];return null}
  if(!B.torZu())return tg?null:[K.thron.x+50,K.thron.y+(i-1)*30];
  const vorn=B.wach(K.an).some(q=>B.imPech(q));if(i===0&&K.kessel.ruhe<60&&(vorn||K.kessel.drin>0))return[K.kessel.x,K.kessel.y,6];
  if(i===(L.length>1?1:0)&&K.flick.rest>0&&K.tor.hp<K.tor.maxhp*.8)return[K.flick.x,K.flick.y,6];
  if(tg&&AH.fern(p.ci)&&bd<200)return null;return[572,B.MY+(i%2?34:-34)]}
 // Ein Angreifer zieht sich nicht zurueck, er kommt nach drei Sekunden wieder
 {const w0=TB.weg;TB.weg=(p,A,tg,bd,tr,z)=>mit(p)&&(p.team===B.ka().an||z)?null:w0(p,A,tg,bd,tr,z)}
 function hand(p,o){const K=B.kampf();if(!K||!p.bot)return;if(p.uc>=100&&p.act!=='ult'&&!(p.stun>0)&&Math.random()<.06){const R=AU.U[p.ci].R*.8;if(B.wach(1-p.team).some(q=>ab(p,q)<R)||p.team===K.an&&K.ob.some(q=>q.burg!=='stein'&&B.lebt(q)&&ab(p,q)<R))o.ulti=true}}
 return{ziel,bot,hand}})();
