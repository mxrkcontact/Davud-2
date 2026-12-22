// Fallen Thrones - ECHTE WERTE DER HELDEN in Zahlen (Version 59), fuer die Heldenwahl (SURVIVAL, 3 GEGEN 3, SHOWDOWN), den Laden und die Tafel im Kampf
// =====================================================================================
// Hier steht keine einzige Zahl von Hand: alles kommt aus AH (arena_helden.js), REGEL, SDAUER, SRVTEMPO und der Waren-Tabelle WERT (survival_handel.js). Wer dort etwas aendert, aendert auch die Anzeige.
// Schaden = ein ganzer Angriff, wenn alles trifft. Im 3 gegen 3 in Leben des Gegners. Angriffe je Sekunde: im SURVIVAL der Takt beim Halten, im 3 gegen 3 das Nachladen auf Dauer (drei Angriffe sind gespeichert).
// Tempo und Reichweite in Feldern (ein Feld = 22 Punkte, wie in arena_helden.js). RUESTUNG gibt es beim Helden von Haus aus nicht (st.armor ist bei allen 0), sie kommt nur aus Waren.
// Z1a (aktiv): Zahl mit duennem Balken im Vergleich zum besten Helden. Z1b (?z2=b): nur grosse Zahlen
// =====================================================================================
const HWERT=(()=>{
 const FELD=22,Z2=(()=>{try{return new URLSearchParams(location.search).get('z2')==='b'?'b':'a'}catch(e){return'a'}})();
 const komma=(x,n=1)=>x.toFixed(n).replace('.',','),proz=x=>Math.round(x*100)+'%';
 const modus=()=>!sel||sel.gm!=='arena'?'':sel.srv?'srv':AMODES[sel.am]&&AMODES[sel.am].k==='ffa'?'ffa':'arena';
 // Alle Werte eines Helden. m = srv, arena, ffa. p = Held im Kampf (sonst Startwerte), mehr = {Ware:+Stufen} fuer die Vorschau im Laden
 function roh(ci,m,p,mehr){const w=AH.W[ci],s=m==='srv',H=s&&p&&typeof HAENDLER!=='undefined'?g=>HAENDLER.plus(p,g,mehr):()=>0,q={ci,it:s&&p?Object.assign({},p.it):null};if(mehr)for(const k in mehr)q.it[k]=(q.it[k]|0)+mehr[k];
  const B=Math.round(CHARS[ci].hp*1.4*AT.hpf(ci)),L=p?p.maxhp/(1+HAENDLER.plus(p,'leben')):B;
  return{leben:Math.round(L*(1+H('leben'))),schaden:AH.EINS*w.d/100/(s?REGEL.schaden:1)*(p?arKraft(p):1)*(1+H('schaden')),takt:60/(s?SDAUER.takt(q):AH.lade({ci})),tempo:w.v*60/FELD*(m==='ffa'?1:1.06)*(s?SRVTEMPO.f():1)*(1+H('tempo')),reich:w.a.r/FELD,
   ruest:H('ruest'),krit:.05+H('krit'),regen:H('regen')*B}}
 // g -> [kurz fuer schmale Spalten, ausgeschrieben, Text der Zahl]
 const ART={leben:['LEBEN','LEBEN',x=>String(Math.round(x))],schaden:['SCHADEN','SCHADEN JE ANGRIFF',x=>String(Math.round(x))],takt:['ANGR./S','ANGRIFFE JE SEKUNDE',x=>komma(x)],tempo:['TEMPO','LAUFTEMPO (FELDER/S)',x=>komma(x)],reich:['REICHW.','REICHWEITE (FELDER)',x=>komma(x)],
  ruest:['RUEST.','WENIGER SCHADEN',proz],krit:['VOLLTR.','VOLLTREFFER',proz],regen:['HEILT/S','HEILT JE SEKUNDE',x=>komma(x)]};
 // Laden: was eine Ware am eigenen Helden aendert
 function kauf(p,k,n){const w=HAENDLER.WERT[k];if(!w||!p)return null;const g=w[0],A=ART[g];let a=A[2](roh(p.ci,'srv',p)[g]),b=A[2](roh(p.ci,'srv',p,{[k]:n})[g]);if(a===b&&g==='takt'){a=komma(roh(p.ci,'srv',p)[g],2);b=komma(roh(p.ci,'srv',p,{[k]:n})[g],2)}return{g,n:A[1],alt:a,neu:b}}
 // ---------------------------------------------------------- HELDENWAHL
 const best={};const MAX=(m,g)=>{const k=m+g;return best[k]||(best[k]=Math.max(...CHARS.map((_,i)=>roh(i,m)[g])))};
 const wahl=ci=>{const m=modus();return m&&AH.W[ci]?{m,w:roh(ci,m)}:null};
 // eine Zelle: Name, Zahl, Balken
 function zelle(m,w,g,x,y,b,c){const A=ART[g];if(Z2==='b'){txt(A[0],x,y,5,'#b4ccd8','left',null);txt(A[2](w[g]),x,y+6,8,c,'left',null);return}
  txt(A[0],x,y,5,'#b4ccd8','left',null);txt(A[2](w[g]),x,y+5.7,7,'#ffffff','left',null);ctx.fillStyle='#2a3e4e';ctx.fillRect(x,y+13,b,1.6);ctx.fillStyle=c;ctx.fillRect(x,y+13,b*Math.min(1,w[g]/MAX(m,g)),1.6)}
 const REIHE=['leben','schaden','takt','tempo','reich'];
 if(typeof WERTE1!=='undefined'){const m0=WERTE1.mal;WERTE1.mal=function(ci,c){const q=wahl(ci);if(!q)return m0(ci,c);const w=(RW()+6)/5,y=RW()<230?230.5:226.5;ctx.fillStyle='rgba(120,170,195,.28)';ctx.fillRect(RX,y,RW(),.8);REIHE.forEach((g,j)=>zelle(q.m,q.w,g,RX+j*w,y+1.8,w-6,c))}}
 // Tafel ohne Entwicklungen (Mitstreiter): zwei Spalten, das Leben steht schon oben am Herz
 function gross(ci,x,y,b,c){const q=wahl(ci);if(!q)return false;['schaden','takt','tempo','reich'].forEach((g,j)=>{const xx=x+(j%2)*b/2,yy=y+(j>>1)*11,A=ART[g];txt(A[0],xx,yy+.5,6,'#a3bcc8','left',null);txt(A[2](q.w[g]),xx+50,yy-.5,7,'#ffffff','left',null);const v=xx+74,l=b/2-80;if(l>6){ctx.fillStyle='#1c2c3a';ctx.fillRect(v,yy+1.5,l,3);ctx.fillStyle=c;ctx.fillRect(v,yy+1.5,l*Math.min(1,q.w[g]/MAX(q.m,g)),3)}});return true}
 return{roh,kauf,wahl,gross,ART,modus,FELD}})();
