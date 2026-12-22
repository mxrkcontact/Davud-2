// Fallen Thrones - Spielart WILDE ARMEE: Computer-Helden. Regeln: arena_armee.js
// Je Team ein Plan (Wv.ar.pl[t]): jagd = wilde Monster holen, sturm = alle Armeen auf ANGRIFF und die Helden mit, wehr = Gegner stehen am eigenen Thron. Jeder Bot befiehlt nur seine eigenen Monster
// Den Weg liefert bot(), das Ziel liefert ziel() (Geruest arena_spiele.js, Zielen und Zuschlagen macht H3.bot wie immer)
// =====================================================================================
const ARMEEK=(()=>{
 const YS=1.25,{ab,da,lebt,offen,stelle}=ARMEE,dreh=t=>t?-1:1,held=p=>!!p&&!p.down&&!p.gone,fern=p=>!!CHARS[p.ci].ranged;
 // ZAHLEN (Startwerte): ab so vielen lebenden Monstern je Held greift ein Team an, darunter bricht es ab; NAH so nah am Thron gilt ein Gegner als Angreifer
 const LOS=2,AUS=.6,NAH=170;
 // Fuer Spezial und Dash zaehlen bei den Bots nur Helden: eine Huelle um Monster und Thron sagt, dass sie dazugehoeren (wie survival_bots.js)
 const HU=new WeakMap(),huelle=m=>{let h=HU.get(m);if(!h)HU.set(m,h=Object.create(m,{isHero:{value:true}}));return h};
 const team=t=>Wv.P.filter(q=>held(q)&&q.team===t),P=t=>Wv.ar.pl&&Wv.ar.pl[t];
 // Wer bedroht den Thron von Team t? Naechster Gegner (Held oder Monster)
 function feind(t){const s=Wv.ar.th[t];let b=null,bd=NAH;for(const q of Wv.P)if(held(q)&&q.team!==t&&!(q.invis>0)){const d=ab(s,q);if(d<bd){bd=d;b=q}}for(const m of Wv.al)if(m.arm&&da(m)&&m.team===1-t){const d=ab(s,m);if(d<bd){bd=d;b=m}}return b}
 function plan(V){const A=V.ar;if(!A.pl)A.pl=[{k:'jagd',f:null},{k:'jagd',f:null}];if(V.frame%30)return;
  for(const t of[0,1]){const p=A.pl[t],n=ARMEE.armee(t).filter(lebt).length,h=Math.max(1,V.P.filter(q=>q&&!q.gone&&q.team===t).length),E=A.th[1-t],S=A.th[t];p.f=feind(t);
   const mensch=V.P.some((q,s)=>q&&q.team===t&&!q.bot&&!q.gone&&ARMEE.kreis(s).m&&ARMEE.meine(s).length>1),spaet=V.timer<75*60;
   if(A.sch>0)p.k='jagd';else if(p.k==='sturm'){if(n<h*AUS&&!spaet&&E.hp>E.maxhp*.15)p.k='jagd'}else if(n>=Math.min(h*LOS+1,ARMEE.deck()-1)||mensch||spaet&&n>0||E.hp<E.maxhp*.2)p.k='sturm';
   p.w=!!p.f&&(p.k!=='sturm'||S.hp<=E.hp)}
  V.P.forEach((p,s)=>{if(!p||!p.bot||p.gone)return;const t=p.team,L=P(t),B=ARMEE.kreis(s),S=A.th[t],d=dreh(t);if(!ARMEE.meine(s).length)return;
   if(L.w&&L.f){const x=(S.x+L.f.x)/2+d*8,y=(S.y+L.f.y)/2;if(B.m||ab(B,{x,y})>50)ARMEE.befehl(s,0,x,y);return}
   if(L.k==='sturm'){if(!B.m)ARMEE.befehl(s,1);return}
   const z=p.ai&&p.ai.wm,o=z&&da(z)&&z.team<0&&ab(p,z)<200?[z.x-d*22,z.y]:[K3D.M.w/2-d*150,K3D.M.h/2+((s%3)-1)*70];if(B.m||ab(B,{x:o[0],y:o[1]})>48&&V.frame-(p.ai&&p.ai.wb||0)>150){if(p.ai)p.ai.wb=V.frame;ARMEE.befehl(s,0,o[0],o[1])}})}
 // Welches wilde Monster holt sich p? Nah, zu schaffen, und nicht schon das eines Mitspielers
 const LAST=[0,0,10,70,190];
 function beute(p,A){let b=null,bs=1e9;const V=Wv,u=p.hp/p.maxhp,n=ARMEE.meine(p.slot).length,F=team(p.team);for(const m of V.al){if(!m.arm||m.team>=0||!da(m))continue;const hf=F.filter(q=>q!==p&&ab(q,m)<170).length;if(m.kl>2&&u<.45||m.kl>3&&(u<.65||hf+n/2<1))continue;
   let s=ab(p,m)+LAST[m.kl]-(m===A.wm?50:0)-(m.hp<m.maxhp*.6?40:0);for(const q of F)if(q!==p&&q.ai&&q.ai.wm===m&&m.kl<3)s+=110;if(s<bs){bs=s;b=m}}return b}
 function ziel(p,A,tg,bd){const V=Wv,t=p.team,L=P(t);if(!L)return null;const E=V.ar.th[1-t],sturm=L.k==='sturm'&&!L.w;
  const w=fern(p)?TB.SCHUSS+6:78;let b=null,bs=1e9;
  if(offen(E)){const d=ab(p,E)-19;if(d<w&&!(tg&&bd<(A.zt?42:58)&&p.hp<p.maxhp*.75)){A.zt=1;b=E;bs=d}}if(!b)A.zt=0;
  for(const m of V.al){if(!m.arm||m.team===t||!da(m))continue;const d=ab(p,m)-MT[m.t].r;if(d>(m===A.wm?w+40:w))continue;if(m.team<0&&m!==A.wm&&m.zz!==p&&(sturm||d>40))continue;const s=d+(m.team<0?20:0)+(b===E?30:0)-(m===A.wm?25:0);if(s<bs){bs=s;b=m}}
  if(!b||b!==E&&tg&&bd<90&&bd<bs+20)return null;return huelle(b)}
 function bot(p,A,tg,bd){const V=Wv,t=p.team,L=P(t);if(!L)return null;const S=V.ar.th[t],E=V.ar.th[1-t],d=dreh(t),F=team(t).filter(q=>q.bot).sort((a,b)=>ab(a,S)-ab(b,S)),r=F.indexOf(p);
  if(L.w&&L.f&&r<(S.hp<S.maxhp*.5?2:1)){A.wm=null;return ab(p,L.f)<95?null:[L.f.x,L.f.y,120]}
  if(p.hp<p.maxhp*.3&&(A.ret||!A.rw))return null;
  if(L.k==='sturm'){A.wm=null;if(tg&&tg.isThron)return null;const M=V.al.filter(m=>da(m)&&m.arm&&m.team===t&&Wv.ar.b[m.her]&&Wv.ar.b[m.her].m).sort((a,b)=>ab(a,E)-ab(b,E)),v=M[Math.min(1,M.length-1)];   // mit der Armee laufen, nicht allein voraus
   const o=(p.slot%3-1)*28;if(v&&ab(v,E)>150&&ab(p,E)<ab(v,E)-30)return[v.x-d*10,v.y+o,110];return[E.x-d*(fern(p)?95:32),E.y+o,85]}
  if(!A.wm||!da(A.wm)||A.wm.team>=0||(V.frame+p.slot*7)%40===0)A.wm=beute(p,A);
  const m=A.wm;if(!m)return[K3D.M.w/2-d*130,K3D.M.h/2+(p.slot%3-1)*60,150];if(ab(p,m)<(fern(p)?TB.SCHUSS-10:70))return null;if(tg&&bd<60)return null;return[m.x,m.y,75]}
 {const s=ARMEE.takt;ARMEEB.regel.takt=V=>{plan(V);s(V)}}Object.assign(ARMEEB.regel,{ziel,bot});
 return{plan,beute,feind,huelle}})();
