// Fallen Thrones - PAUSW: die Pause zwischen zwei Wellen. Erst genau eine Entscheidung (Karte, Entwicklung oder nach einem Boss der Haendler), dann bauen, dann weiter.
// Gebaut wird nur hier. Wer fertig ist, drueckt WEITER; online geht es los, sobald alle fertig sind oder die Zeit um ist.
const PAUSW=(()=>{
 const DA=40;                                                                            // so lange steht WELLE GESCHAFFT allein, damit kein Schlag aus dem Kampf eine Karte waehlt
 const in_=()=>scene==='waves'&&!!Wv&&!Wv.arena&&Wv.phase==='break',ich=()=>in_()?Wv.P[mySlot()]:null;
 const bau=()=>{const p=ich();return!!p&&!p.gone&&!p.down&&!REISE.zu(Wv)&&Wv.pt>=DA&&!overlayUp()};   // jetzt darf gebaut werden
 const kann=p=>{const a=petVon(p);return p.towers<4&&p.coins>=bauPreis('arrow')||(!a||(a.lv||1)<3)&&p.coins>=petPreis(p)||Wv.tw.some(t=>t.o===p.slot&&(t.lv||1)<3&&p.coins>=stufPreis(t.ty||'arrow',t.lv||1))};
 // Host: Zeit zum Bauen, nachdem alle gewaehlt haben. Wer nichts bezahlen kann, wartet nur kurz; neue Dinge duerfen gelesen werden
 const zeit=V=>(V.P.some(p=>p&&!p.gone&&kann(p))?720:240)+(RUHE.neues(V).length?120:0);
 const bereit=p=>{if(in_()&&p&&!p.gone&&!wahlOffen(p)&&!REISE.zu(Wv)&&!p.rd){p.rd=1;ev({k:'sfx',s:'select'})}};
 const alle=V=>V.P.every(p=>!p||p.gone||p.rd);
 // ------- Knoepfe in der Tafel NAECHSTE WELLE, gross genug fuer den Daumen
 const KN=()=>{const x=W-236;return[[x+5,86,94,19],[x+104,86,123,19]]};
 function weiter(){const p=ich();if(!p||p.rd)return;if(NET.role==='guest'){p.rd=1;sendHost({t:'rd'});sfx('select')}else bereit(p)}
 function step(){if(!bau()||BM.open||Wv.pt<=110)return;const[a,b]=KN();if(clickR(...a)){mouse.click=false;BM.open=true;sfx('tick')}else if(clickR(...b)||anyP(['Enter'])){mouse.click=false;weiter()}}
 function knoepfe(){const p=ich();if(!p)return;const[a,b]=KN(),k=kann(p),P=Wv.P.filter(q=>q&&!q.gone),n=P.filter(q=>q.rd).length;
  if(k&&!p.rd){ctx.save();ctx.globalAlpha=.25+.2*Math.sin(tick*.12);ctx.fillStyle='#ffd040';ctx.fillRect(a[0]-2,a[1]-2,a[2]+4,a[3]+4);ctx.restore()}
  btn(...a,TOUCH.on?'BAUEN':'BAUEN [B]',k&&!p.rd,!k);btn(...b,p.rd?(P.length>1?'BEREIT '+n+'/'+P.length:'BEREIT'):TOUCH.on?'WEITER':'WEITER [ENTER]',!k&&!p.rd,!!p.rd)}
 {const s0=stepUpgInput;stepUpgInput=function(){s0();step()};
  const h0=onHostData;onHostData=function(slot,d){if(d.t==='rd'){if(Wv&&!Wv.arena)bereit(Wv.P[slot])}else h0(slot,d)};
  // Handy: in der Pause nur BAUEN (gross, unter dem Daumen), DASH und was zum Bauen gehoert
  const b0=btnLayout;btnLayout=function(){const L=b0();if(!in_()||Wv.pt<DA)return L.filter(b=>scene!=='waves'||Wv&&Wv.arena||b.id!=='build'&&b.id!=='auf');const R=OX-KNOPFX(),O=BM.open;
   return L.filter(b=>!['light','heavy','special','ult'].includes(b.id)&&!(O&&b.id==='dash')).map(b=>b.id==='build'?Object.assign(b,{x:438+R,y:228,r:21}):b.id==='auf'?Object.assign(b,{x:392+R,y:238,r:15}):b.id==='dash'?Object.assign(b,{x:452+R,y:182}):/^b\d$/.test(b.id)?Object.assign(b,{x:[388,384,406,440][+b.id[1]]+R,y:[246,212,181,168][+b.id[1]],r:14}):b)}}
 return{DA,bau,kann,zeit,bereit,alle,knoepfe,in:in_}})();
