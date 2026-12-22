// Fallen Thrones - Kampf-Kern fuer Wellen und 3 gegen 3: Schlaege, Wucht, Schaden am Helden, Steuerung des Helden (updWP)
// Felder am Helden: ko Stufe der Schlagfolge (1..3), koT Bilder, in denen der naechste Schlag noch anschliesst,
//   lad Aufladung 0..1 des schweren Schlags, kt Bilder mit bereitem Konter, dT/dX/dY Beginn und Ort des letzten Dash,
//   dF 1 = dieser Dash darf perfekt sein, pfS Sperre nach perfektem Ausweichen, tauS Schutz vor Unterbrechung, zl Zeitlupe
//   Am Zug (p.mv): ko, lad (fertig geladen), lw Bilder im Laden
const KF={KOT:26,                                     // so lange schliesst der naechste leichte Schlag an
 K3:{dmg:1.8,reach:1.22,arc:1.05,kb:5,tau:10},        // dritter Schlag
 LV:5,LT:48,LH:45,LDMG:1.1,LR:.25,LKB:4.5,            // Laden: Vorlauf, Bilder bis voll, laengstes Halten danach, Zugaben bei voll
 TAU:12,TAUL:12,TSCH:80,                              // Unterbrechen: schwer, Zugabe bei voll geladen, Schutz danach
 PF:8,PFRI:55,PFS:120,KT:150,KON:1.8,                 // Perfekt: Fenster ab Dash-Beginn, noetige Pause seit dem letzten Dash, Sperre, Dauer und Staerke des Konters
 ZW:27,ZA:24};                                        // Zeitlupe (jedes dritte Bild): Wellen fuer alle, Arena nur fuer die Beteiligten
// Zug mit Stufe der Schlagfolge
function zug(ci,kind,ko){const m=getMove(ci,kind);if(kind==='light'&&ko>1){m.ko=ko;if(ko===3){m.s+=3;m.a+=1;m.r+=5}else m.r-=1}return m}
// Kann dieser Dash gerade perfekt sein?
const pfOk=p=>p.dash>0&&p.dF===1&&Wv.frame-p.dT<=KF.PF&&!(p.pfS>Wv.frame);
// Perfektes Ausweichen: src = Angreifer oder null
function perfekt(p,src){if(!pfOk(p)||p.down)return;const V=Wv;p.pfS=V.frame+KF.PFS;p.dF=0;p.kt=KF.KT;p.inv=Math.max(p.inv,26);p.dcd=Math.min(p.dcd,14);
 ev({k:'num',x:p.x,y:p.y-60,v:'PERFEKT!',c:'#7df4ff',b:true});ev({k:'ring',x:p.x,y:p.y,r:46,c:'#7df4ff'});ev({k:'ring',x:p.x,y:p.y,r:26,c:'#ffffff'});ev({k:'puff',x:p.dX,y:p.dY-14,c:'#7df4ff',n:14});ev({k:'sfx',s:'perfect'});
 if(V.arena){p.zl=KF.ZA;if(src&&src.isHero&&dist(p,src)<150)src.zl=KF.ZA}else V.zl=KF.ZW}
// Schlag unterbrechen (nur 3 gegen 3). Danach KF.TSCH Bilder Schutz; Ultimates, Stuermen und unaufhaltsame Schlaege laufen weiter
function taumel(m,n){const t=Wv.frame;if(!m.isHero||m.down||!(n>0)||t<(m.tauS||0)||m.stun>0||m.act==='ult'||m.luft||m.rush||(isAtk(m)&&m.act==='heavy'&&m.mv.armor))return false;
 m.mv=null;m.act='hit';m.at=0;m.lad=0;m.ko=m.koT=0;m.dash=0;m.stun=n;m.tauS=t+n+KF.TSCH;ev({k:'sfx',s:'stagger'});ev({k:'spark',x:m.x,y:m.y-30,c:'#ffe080'});return true}
function hurtP(p,dmg,src){if(p.inv>0&&!p.down&&!p.gone)perfekt(p,src);if(p.inv>0||p.down||p.gone)return;dmg*=(1-p.st.armor);if(p.shield>0)dmg*=.4;p.hp-=dmg;p.flash=6;p.inv=12;p.buf=null;
 ev({k:'blood',x:p.x,y:p.y-22,d:Math.random()<.5?-1:1,gy:p.y+2});ev({k:'num',x:p.x,y:p.y-46,v:'-'+Math.round(dmg),c:'#ff6060'});ev({k:'sfx',s:'hit'});
 if(src&&p.st.thorns>0&&src.act!=='die'){hitMon(p,src,dmg*p.st.thorns/p.st.dmg,{chain:true,col:'#c0e080'})}
 if(p.hp<=0){if(p.st.phoenix>0){p.st.phoenix--;p.hp=p.maxhp*.5;p.inv=90;ev({k:'num',x:p.x,y:p.y-62,v:'PHOENIX!',c:'#ffb020',b:true});ev({k:'ring',x:p.x,y:p.y,r:60,c:'#ff8020'});ev({k:'puff',x:p.x,y:p.y-14,c:'#ffb020',n:40});ev({k:'sfx',s:'ult'});
   for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<60)hitMon(p,m,30,{chain:true,kb:4});return}
  p.hp=0;p.down=true;p.buf=null;p.stp=0;p.lad=p.kt=p.ko=p.koT=p.zl=0;if(src&&!PJ){wucht(p,8,0);wucht(src,8,0)}p.rv=0;p.act='ko';p.at=0;p.mv=null;p.rush=null;p.spin=0;ev({k:'sfx',s:'ko'});ev({k:'shake',v:6})}}
function zielW(p){const t=nearestMon(p,150);p.aim=t?Math.atan2((t.y-p.y)*1.25,t.x-p.x):(p.f>0?0:Math.PI);p.f=Math.cos(p.aim)>=0?1:-1}
function startWAtk(p,kind){const C=CHARS[p.ci];zielW(p);
 p.ko=kind==='light'?(p.koT>0?p.ko+1:1):0;p.koT=0;p.lad=0;p.mv=zug(p.ci,kind,p.ko);p.act=kind;p.at=0;p.hitC=false;p.aid=(p.aid||0)+1;
 if(kind==='special'){p.cdm=Math.round(C.cd*1.6*(Wv.arena?AH.RUHE:1)*(1-p.st.cdr));p.cd=p.cdm;ev({k:'sfx',s:'magic'})}else ev({k:'sfx',s:'swing',w:p.ci,x:r1(p.x),y:r1(p.y),h:kind==='heavy'?1:p.ko===3?2:0})}
function doStrike(p,kind){
 const C=CHARS[p.ci];if(kind==='special'){coopSpecial(p);if(p.pas==='echo')p.echo=36;return}
 const heavy=kind==='heavy',ko=heavy?0:p.ko||1,k3=ko===3,lad=heavy?p.mv&&p.mv.lad||0:0,kon=p.kt>0,K=KF.K3,mul=(k3?K.dmg:1)*(1+KF.LDMG*lad)*(kon?KF.KON:1);
 if(!heavy&&C.ranged){const v=k3?1.15:1;Wv.proj.push({t:'zbolt',x:p.x+Math.cos(p.aim)*10,y:p.y+Math.sin(p.aim)*8,vx:Math.cos(p.aim)*6*v,vy:Math.sin(p.aim)*4.8*v,dmg:11*C.str,o:p.slot,age:0,aid:p.aid,r:k3||kon?4:0,hit:{mul,kombo:ko,konter:kon?1:0,kb:k3?K.kb:kon?4:1.2,st:k3||kon?4:2,tau:kon?KF.TAU+6:k3?K.tau:0}});
  if(kon)p.kt=0;ev({k:'sfx',s:'zap'});if(k3)ev({k:'sfx',s:'combo3'});return}
 const reach=C.reach*(heavy?1.3*(1+KF.LR*lad):k3?1.05*K.reach:1.05)*p.st.range,arc=heavy?(C.heavy.both?3.3:1.05):k3?K.arc:.7,base=(heavy?24:10)*C.str;let any=false;
 const o={kb:heavy?4+KF.LKB*lad:k3?K.kb:1.6,st:heavy||k3||kon?4:2,mul,kombo:ko,lad,konter:kon?1:0,tau:(heavy?KF.TAU+KF.TAUL*lad:k3?K.tau:0)+(kon?8:0)};if(kon)o.kb+=2;
 // Trifft der Schlag eine Figur mit Radius r an der Stelle (x,y)?
 const da=(x,y,r)=>{const dx=x-p.x,dy=(y-p.y)*1.25,d=Math.hypot(dx,dy);if(d>reach+r)return false;const w=Math.abs(((Math.atan2(dy,dx)-p.aim)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);return w<=arc||d<=r+8};
 for(const m of Wv.M){if(m.act==='die')continue;const R=MT[m.t].r;
  if(!da(m.x,m.y,R)){if(m.isHero&&pfOk(m)&&da(m.dX,m.dY,R)&&(!Wv.v3||H3.canHit(p,m,o)))perfekt(m,p);continue}   // weggedasht, wo der Schlag sonst getroffen haette
  if(hitMon(p,m,base,o))any=p.hitC=true}
 ev({k:'arc',x:p.x,y:p.y-14,a:p.aim,r:reach,w:arc,c:kon?'#7df4ff':heavy?'#fff2c0':k3?'#ffd070':'#cfefff'});if(lad>.5)ev({k:'ring',x:p.x+Math.cos(p.aim)*reach*.6,y:p.y+Math.sin(p.aim)*reach*.48,r:20+24*lad,c:'#ffb040'});
 if(any){ev({k:'sfx',s:lad>.3?'chargehit':k3?'combo3':heavy||kon?'heavy':'hit',w:p.ci,x:r1(p.x+Math.cos(p.aim)*20),y:r1(p.y)});if(heavy||k3||kon)ev({k:'shake',v:3+3*lad});if(kon){p.kt=0;ev({k:'num',x:p.x,y:p.y-60,v:'KONTER!',c:'#7df4ff'})}}}
// Blitze von Voltar tragen ihre Stufe selbst mit (q.hit)
{const h0=hitMon;hitMon=function(p,m,base,o){const H=PJ&&PJ.t==='zbolt'&&PJ.hit;if(H&&o&&!o.chain)o=Object.assign({},o,H);const d=h0(p,m,base,o);
  // Starker Konter (aufgeladen, schwer oder Abschluss der Folge): die Kamera geht kurz heran
  if(d&&o&&o.konter&&o.kombo!==1&&o.kombo!==2)ev({k:'kam',x:r1((p.x+m.x)/2),y:r1((p.y+m.y)/2),z:1.14,t:26,wer:[p.slot,m.isHero?m.slot:-1],r:70,kl:1});return d};
 // Nahkampf der Gegner prueft den Abstand vor hurtP: wer gerade noch weggedasht ist, zaehlt auch als perfekt
 const a0=monAttack;monAttack=function(m,T,tgt){const r=a0(m,T,tgt);if(!T.ranged&&!T.kami)for(const p of T.aoe?Wv.P:[tgt])if(p&&!p.isTw&&p.st&&!p.down&&pfOk(p)&&Math.hypot(p.dX-m.x,(p.dY-m.y)*1.25)<T.range+10)perfekt(p,m);return r};
 // Zeitlupe in den Wellen: der Host laesst nur jedes dritte Bild rechnen, Tastendruecke werden nachgereicht
 const w0=stepWaves,nach=new Set();let klick=false;stepWaves=function(){const V=Wv;
  if(V&&V.zl>0&&NET.role!=='guest'){V.zl--;if(V.phase==='fight'&&V.zl%3){for(const c of pressed)nach.add(c);klick=klick||mouse.click;return}}
  if(nach.size||klick){for(const c of nach)pressed.add(c);nach.clear();if(klick)mouse.click=true;klick=false}w0()};
 // Tuerme: Bogen und Moerser bekommen einen eigenen Abschuss-Klang
 const t0=updTowers;updTowers=function(){const V=Wv,n=V.proj.length;t0();for(let i=n;i<V.proj.length;i++){const q=V.proj[i];if(q.t==='arrow'||q.t==='shell'){ev({k:'sfx',s:q.t==='arrow'?'bogen':'moerser',x:r1(q.x),y:r1(q.y)});break}}};
 // Online: Stufe, Aufladung und Konter an beide Schnappschuesse (nur wenn etwas davon laeuft)
 const s0=sendAll;sendAll=function(o){if(o&&(o.t==='ws'||o.t==='as')&&Wv&&Wv.P&&Wv.P.some(p=>p&&(p.ko||p.lad||p.kt)))o.kf=Wv.P.map(p=>p?[p.mv&&p.mv.ko|0,Math.round((p.lad||0)*100),p.kt|0]:0);return s0(o)};
 const g0=applyWaveSnap;applyWaveSnap=function(d){g0(d);kfLies(d)}}
function kfLies(d){if(d.kf&&Wv)d.kf.forEach((a,i)=>{const p=Wv.P[i];if(!p||!a)return;if(a[0]&&p.act==='light')p.mv=zug(p.ci,'light',a[0]);p.lad=a[1]/100;if(p.lad>0&&p.act==='heavy'&&p.mv)p.mv.lw=1;p.kt=a[2]})}
// Tasten merken: letzter Angriff/Dash eines Helden (p.buf); Doppeltippen zaehlt als Dash mit fester Richtung
const BUFTIPP=[['rp',0],['lp',Math.PI],['up',-Math.PI/2],['dp',Math.PI/2]];   // laeuft je Held und Schritt: Tabelle nur einmal anlegen
function bufW(p,inp){if(!inp)return;const k=bufKey(inp);if(k)p.buf={k,t:BUFN};if(!(inp.rp||inp.lp||inp.up||inp.dp))return;
 for(const[kk,aa]of BUFTIPP)if(inp[kk]){if(p.tapK===kk&&Wv.frame-p.tapT<15){const back=(kk==='rp'&&p.f<0)||(kk==='lp'&&p.f>0);
  p.buf={k:'dash',t:BUFN,a:aa,s:back?3.9:kk==='rp'||kk==='lp'?5.8:4.8,d:back?-1:1};p.tapK=''}else{p.tapK=kk;p.tapT=Wv.frame}}}
// Wucht: haelt nur diese eine Figur n Bilder an. Danach Pause (gap), damit Dauertreffer niemanden festhalten; ein staerkerer Treffer geht vor
function wucht(e,n,gap){const t=Wv.frame;if(!e||!n||(t<(e.stN||0)&&n<=(e.stV||0)))return;e.stp=Math.max(e.stp||0,n);e.stV=n;e.stN=t+n+gap}
// Treffer von Held p auf m: st=4 schwer, 2 leicht, krit zaehlt wie schwer, K.o./Boss-Tod 8. Geschosse (PJ) halten den Schuetzen nicht an, Turm-Pfeile und Dauertreffer (o.dt) niemanden
let PJ=null,GEFAHR='';   // GEFAHR: Art der Bodengefahr, die gerade trifft (Seraphine schwebt darueber hinweg)
function treffer(p,m,o,crit,ko){if(o.chain||o.dt||(PJ&&PJ.t==='arrow'))return;const n=ko?8:crit?4:o.st||0;if(!n)return;wucht(m,n,ko?0:30);if(!PJ)wucht(p,n,12)}
function laden(p,m){m.lw=(m.lw|0)+1;const v=p.lad||0;p.lad=clamp((m.lw-KF.LV)/KF.LT,0,1);if(m.lw%6===0)zielW(p);
 if(m.lw===KF.LV+1)ev({k:'sfx',s:'charge'});if(v<1&&p.lad>=1){ev({k:'ring',x:p.x,y:p.y,r:34,c:'#ffe9a0'});ev({k:'spark',x:p.x,y:p.y-26,c:'#ffffff'})}}
function updWP(p,inp){
 const C=CHARS[p.ci];if(p.gone)return;
 if(p.flash>0)p.flash--;if(p.inv>0)p.inv--;if(p.cd>0)p.cd--;if(p.dcd>0)p.dcd--;if(p.kt>0)p.kt--;if(p.koT>0&&!isAtk(p)&&--p.koT===0)p.ko=0;if(p.shield>0)p.shield--;
 if(p.down){p.buf=null;if(p.stp>0)p.stp--;else p.at++;return}
 bufW(p,inp);if(p.stp>0){p.stp--;return}if(p.buf&&--p.buf.t<0)p.buf=null;
 {const rg=p.st.regen+(C.regen||0);if(rg>0)p.hp=Math.min(p.maxhp,p.hp+rg/60)}
 if(p.st.aura>0&&++p.auraT>=30){p.auraT=0;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<40+MT[m.t].r)hitMon(p,m,p.st.aura*.5,{chain:true,col:'#ffa060'})}
 updPassive(p,C);updUpg2(p,C);updS2(p,C);
 if(p.st.meteor>0&&Wv.phase==='fight'&&++p.metT>=Math.max(110,420-p.st.meteor*90)){p.metT=0;const al=Wv.M.filter(m=>m.act!=='die');if(al.length){const m=al[Math.random()*al.length|0];Wv.proj.push({t:'meteor',x:m.x,y:m.y,o:p.slot,dmg:45,age:0})}}
 if(p.after>0&&--p.after===0)quakeAt(p,82*(p.evo[0]===1?1.5:1),.7*(p.evo[1]===1?1.6:1));
 inp=inp||{ax:0,ay:0};
 const ax=inp.ax||0,ay=inp.ay||0,mag=Math.hypot(ax,ay),nx=mag>1?ax/mag:ax,ny=mag>1?ay/mag:ay,spd=(Wv.arena?AH.W[p.ci].v:C.speed*.85)*p.st.spd*(p.spin>0&&p.evo[1]===0?1.4:1);
 if(p.dash>0){if(p.st.dashd>0){if(!p.dashHit||p.dash>=10)p.dashHit=[];for(const m of Wv.M)if(m.act!=='die'&&!p.dashHit.includes(m.id)&&dist(p,m)<MT[m.t].r+14){p.dashHit.push(m.id);hitMon(p,m,p.st.dashd,{kb:3,chain:true,col:'#9fe8ff'});ev({k:'spark',x:m.x,y:m.y-16,c:'#9fe8ff'})}}
  p.dash--;p.x+=Math.cos(p.dashA)*(p.dashS||5.2);p.y+=Math.sin(p.dashA)*(p.dashS||5.2)*.8;p.act='dash';p.at++;if(p.dash===0){p.act='idle';p.at=0}}
 else if(p.rush){const R=p.rush;R.t--;p.x+=Math.cos(R.a)*R.step;p.y+=Math.sin(R.a)*R.step*.8;p.act='dash';p.at++;p.inv=Math.max(p.inv,R.inv?4:2);
  for(const m of Wv.M){if(m.act==='die'||dist(p,m)>MT[m.t].r+R.w)continue;if(R.multi){if(R.t%R.multi===0)hitMon(p,m,R.dmg,{kb:R.kb,heal:R.heal,dt:true})}else if(!R.hs.includes(m.id)){R.hs.push(m.id);hitMon(p,m,R.dmg,{kb:R.kb,frz:R.frz})}}
  if(R.t%3===0)ev({k:'dust',x:p.x,y:p.y,d:Math.cos(R.a)>0?1:-1});if(R.t<=0){p.rush=null;p.act='idle';p.at=0;rushEnd(p,R)}}
 else{
  // Dash: hier jederzeit, auch mitten im Schlag (nur dcd bremst). Die Treffer-Regel gilt nur im Duell
  const B=p.stun>0?null:p.buf,bk=B?B.k:'';let dA=null,dS=5.2,dD=1;
  if(bk==='dash'&&p.dcd<=0){if(B.a!=null){dA=B.a;dS=B.s;dD=B.d}else dA=mag>.2?Math.atan2(ny,nx):(p.f>0?0:Math.PI)}
  if(dA!==null){p.buf=null;p.dF=Wv.frame-(p.dT??-999)>=KF.PFRI?1:0;p.dT=Wv.frame;p.dX=p.x;p.dY=p.y;p.lad=0;p.dash=dD<0?9:11;p.dashA=dA;p.dashS=dS;p.dashD=dD;p.inv=14;p.dcd=32;if(Wv.arena){p.dash+=AH.DASHT;p.dashS*=AH.DASHV;p.inv+=AH.DASHT;p.dcd=AH.PAUSE}p.at=0;p.act='dash';p.mv=null;if(dD>0&&Math.abs(Math.cos(dA))>.5)p.f=Math.cos(dA)>0?1:-1;ev({k:'sfx',s:'dash'});ev({k:'dust',x:p.x,y:p.y,d:Math.cos(p.dashA)>0?1:-1})}
  else{const atk=isAtk(p),mul=p.lad>0&&p.mv&&!p.mv.lad?.5:atk?Wv.arena?AH.LAUF:.35:1;
   p.x+=nx*spd*mul;p.y+=ny*spd*.8*mul;
   if(!atk){if(mag>.2){if(p.act!=='walk')p.act='walk';if(Math.abs(nx)>.15)p.f=nx>0?1:-1}else if(p.act==='walk'||p.act==='dash'||p.act==='hit'&&!(p.stun>0))p.act='idle'}
   if(p.spin>0){p.spin--;const rr=p.evo[1]===0?62:44;
    if(p.evo[0]===0)for(const m of Wv.M)if(m.act!=='die'&&!MT[m.t].boss&&dist(p,m)<rr+40){const dx=p.x-m.x,dy=p.y-m.y,L=Math.hypot(dx,dy)||1;if(L>14){m.x+=dx/L*1.1;m.y+=dy/L*.9}}
    if(p.spin%8===0){let h=0;for(const m of Wv.M)if(m.act!=='die'&&dist(p,m)<rr+MT[m.t].r){hitMon(p,m,10*C.str,{kb:2,dt:true,mul:p.evo[1]===1?1.8:1});h++}
     if(h&&p.evo[0]===1)p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.015*Math.min(h,4));ev({k:'ring',x:p.x,y:p.y,r:rr,c:p.evo[0]===1?'#ff4040':'#ffd0a0'})}}
   if(atk){const m=p.mv,prev=p.at,nx1=prev+(m.kind==='special'?1:p.st.as);
    // Schwerer Schlag: wird die Taste am Ende des Ausholens noch gehalten, laedt er auf. Kurzer Druck schlaegt ohne Verzoegerung durch
    if(m.kind==='heavy'&&inp.hh&&prev<m.s&&nx1>=m.s&&(m.lw|0)<KF.LV+KF.LT+KF.LH)laden(p,m);
    else{p.at=nx1;if(prev<m.s&&p.at>=m.s){if(m.lw>0){m.lad=p.lad;if(p.lad>0)zielW(p)}doStrike(p,m.kind)}
     if(m.ko===3&&p.at<m.s&&p.f){const t=nearestMon(p,90);if(t&&dist(p,t)>MT[t.t].r+14){p.x+=Math.cos(p.aim)*1.5;p.y+=Math.sin(p.aim)*1.2}}   // Abschluss: kleiner Schritt nach vorn
     if(p.mv&&p.at>=m.s+m.a+m.r){if(m.kind==='light'&&p.ko<3)p.koT=KF.KOT;else p.ko=0;p.act='idle';p.mv=null;p.at=0;p.lad=0}}}
   else{p.at++;if(bk==='light'||bk==='heavy'||(bk==='special'&&p.cd<=0)){p.buf=null;startWAtk(p,bk)}else if(bk==='ult'&&!(p.cd2>0)){p.buf=null;special2(p)}}
   }}
 p.x=clamp(p.x,ARENA.x0,ARENA.x1);p.y=clamp(p.y,ARENA.y0,ARENA.y1);if(p.bot)p.buf=null;
}
// ---------------------------------------------------------- ZEICHNEN: Aufladen und Konter am Helden (boden flach, hoch stehend; arena3d.js ruft beide selbst auf)
const KFZ=(()=>{const an=p=>!p.down&&(p.lad>0||p.kt>0);
 function boden(p){const L=p.lad||0;ctx.save();ctx.lineCap='round';
  if(L>0){const v=L>=1,c=v?tick%8<4?'#ffffff':'#ffe9a0':'#ffb040',r=19;ctx.globalAlpha=.16+.16*L;ell(ctx,p.x,p.y+1,r,r*.55,c);ctx.globalAlpha=.5;ctx.strokeStyle='#2a1404';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(p.x,p.y+1,r,r*.55,0,0,7);ctx.stroke();
   ctx.globalAlpha=1;ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(p.x,p.y+1,r,r*.55,0,-Math.PI/2,-Math.PI/2+Math.PI*2*L);ctx.stroke()}
  if(p.kt>0&&(p.kt>40||tick%10<6)){ctx.strokeStyle='#7df4ff';ctx.lineWidth=2;ctx.globalAlpha=.9;for(let i=0;i<2;i++){const a=tick*.14+i*Math.PI;ctx.beginPath();ctx.ellipse(p.x,p.y+1,15,8.2,0,a,a+1.9);ctx.stroke()}}ctx.restore()}
 function hoch(p){const L=p.lad||0,h=26*(CHARS[p.ci].scale||1);
  if(L>0){const x=p.x,y=p.y-h;hdGlow(x,y,16+16*L,L>=1?'255,240,190':'255,170,60',.3+.35*L,1);ctx.save();ctx.strokeStyle=L>=1?'#ffffff':'#ffd080';ctx.lineWidth=1.4;
   for(let i=0;i<7;i++){const q=(tick*.045+i*.381)%1,a=i*2.4+1,r=34*(1-q)+5;ctx.globalAlpha=q*(.4+.6*L);ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7)*.8);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.8);ctx.stroke()}ctx.restore()}
  if(p.kt>0&&(p.kt>40||tick%10<6))hdGlow(p.x,p.y-h,22,'110,235,255',.4+.12*Math.sin(tick*.3),1)}
 const v0=drawWPlayer;drawWPlayer=function(p){const j=an(p)&&!A3D.on;if(j)boden(p);v0(p);if(j)hoch(p)};
 const z0=drawWProj;drawWProj=function(q){if(q.t!=='zbolt'||!(q.r>0))return z0(q);ctx.save();ctx.translate(q.x,q.y-16);ctx.scale(1.55,1.55);ctx.translate(-q.x,16-q.y);z0(q);ctx.restore()};
 return{an,boden,hoch}})();
