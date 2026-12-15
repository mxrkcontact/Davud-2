// Fallen Thrones - Der Koenig mischt sich ein: im Thronraum (Wellen 16 bis 19, endlos 36 bis 39 ...) sitzt er hinten auf seinem Thron.
// Er ist nicht angreifbar (er steht nicht in V.M), verhoehnt die Helden, wirft angekuendigte Speere und schickt je Welle einmal seine Garde.
// In der Pause vor seiner Welle steht er auf und steigt herab; daran schliesst sein Auftritt an (AUFTRITT.figur beginnt bei 240,100).
// Bild und Platz folgen nur aus Welle und Phase, darum stimmt beides auch beim Gast. Sprueche kommen als Ereignis 'kspruch', der Wurf als 'kwurf'.
const KWACHT=(()=>{
 // Stellwerte je Welle im Raum (16, 17, 18, 19): Bilder zwischen zwei Speeren, Schaden der Speere gegen seine eigenen im Kampf, Groesse der Garde
 const KW={pause:[620,540,470,400],kraft:.44,warn:78,garde:[['schild','schild'],['schild','nah','schuss'],['schild','schild','schuss'],['schild','nah','schuss','heil']]};
 const ORT=[[376,95],[240,57],[240,57],[240,57]],GR=.39;                              // wo der Thron in jeder Welt steht, Groesse der sitzenden Figur
 const da=V=>!!V&&!V.arena&&REISE.raum(V.wave)===3&&V.wave%5!==0&&V.phase!=='over',steht=V=>{if(!V||V.arena||REISE.raum(V.wave)!==3||V.wave%5)return false;if(V.M.some(m=>MT[m.t].kw!==undefined))V.kAuf=V.wave;return V.kAuf!==V.wave&&(V.phase==='intro'||V.phase==='fight')};
 // schon in der Pause nach Welle 15, sobald das Tor den Thronraum zeigt
 const kommt=V=>!!V&&REISE.wechsel(V)&&REISE.raum(V.wave+1)===3&&V.pt>=REISE.ENDE-60,da1=V=>da(V)||kommt(V);

 // ---------------------------------------------------------- SPRUECHE (je Zeile hoechstens 66 Zeichen). s Beginn der Wellen 16 bis 19, a allgemein, g Garde, w Wurf, n Held fast besiegt, v vorbei, auf vor Welle 20, e endlos, h je Held
 const SPR=[
  {s:['Wer stoert meine Stille? Ertraenkt sie!','Immer noch da? Das Meer vergisst euch schnell.','Tausend Schiffe liegen hier. Ihr passt dazu.','Noch eine Welle, dann ist Ebbe mit euch.'],
   a:['Atlantis sank. Ich blieb sitzen.','Ihr kaempft wie Fische an Land.','Schwimmt nach Hause, solange es geht.','Ich spuere keine Angst. Nur Salz.','Euer Mut hat ein Leck.'],
   g:['Garde! Schafft sie mir aus den Augen!','Meine Garde ertrinkt nie. Ihr schon.'],w:['Fang!','Mein Dreizack findet jeden.'],n:['Gleich gehst du unter.','Das Wasser steht dir bis zum Hals.'],v:['Daneben. Noch.'],
   auf:'Genug. Ich hole euch selbst in die Tiefe.',e:'Koenige ertrinken nicht. Noch einmal!',
   h:['Ein Ritter in Ruestung. Das sinkt wunderbar.','Dein Hammer macht nur Wellen, Brakk.','Vorgath, schrei nur. Unter Wasser hoert dich keiner.','Kael, in der Tiefe ist alles Schatten. Alles meins.','Dein Eis schmilzt in meinem Meer, Ulric.','Malachar, meine Toten liegen tiefer als deine.','Tanz nur, Lyra. Blut lockt Haie an.','Nasse Fluegel tragen nicht, Seraphine.','Blitze im Wasser, Voltar? Sehr klug.','Sylva, hier waechst nur, was ich erlaube.','Kein Wind hier unten, Zephira.','Ogruk, du platschst mehr, als du kaempfst.']},
  {s:['Noch mehr Holz fuer mein Feuer.','Ihr gluet ja schon. Gut so.','Asche zu Asche. Ihr wisst, wie es geht.','Gleich bleibt von euch nur Rauch.'],
   a:['Mein Thron ist heiss. Mein Zorn ist heisser.','Ich habe Staedte zum Fruehstueck verbrannt.','Schwitzt ihr schon?','Asche deckt jeden Helden zu.','Ihr seid nur Funken. Funken gehen aus.'],
   g:['Garde! Werft sie in die Glut!','Meine Garde ist im Feuer geschmiedet!'],w:['Brenne!','Der kommt heiss aus der Esse.'],n:['Deine Flamme flackert schon.','Nur noch ein Haeufchen Glut.'],v:['Verfehlt. Das Feuer wartet.'],
   auf:'Ich stehe auf. Und die Erde brennt.',e:'Aus der Asche steige ich immer wieder!',
   h:['In der Ruestung wirst du schoen gar, Morvak.','Brakk, so schlaegt ein Schmied, kein Krieger.','Vorgath, dein Zorn ist eine Kerze.','Kael, Feuer macht Schatten. Ich mache Feuer.','Ulric, dein Eis ist hier nur Pfuetze.','Knochen brennen schlecht, Malachar. Ich uebe noch.','Blut kocht, Lyra. Willst du es sehen?','Federn brennen so schnell, Seraphine.','Voltar, ein Blitz ist nur ein kurzes Feuer.','Sylva, du riechst nach Brennholz.','Puste nur, Zephira. Das facht mich an.','Ogruk, gleich gibt es Grillfleisch.']},
  {s:['So viel Laerm. Werdet still. Werdet kalt.','Ihr zittert. Ich hoere es bis hier.','Der Winter hat Zeit. Ihr nicht.','Bald steht ihr als Statuen in meinem Saal.'],
   a:['Ich habe schon Helden in meinem Eis.','Kaelte ist geduldig.','Euer Atem wird kuerzer.','Niemand hat mich je schwitzen sehen.','Wie lange haltet ihr noch warm?'],
   g:['Garde. Bringt mir ihre Waerme.','Meine Garde friert nie. Sie fuehlt nichts.'],w:['Still jetzt.','Ein Zapfen nur fuer dich.'],n:['Schlaf ein. Es tut nicht weh.','Dein Herz schlaegt schon langsamer.'],v:['Glueck. Das schmilzt auch.'],
   auf:'Nun stehe ich auf. Der Winter beginnt.',e:'Eis bricht. Und friert wieder zu.',
   h:['Morvak, dein Gelenk quietscht vor Frost.','Brakk, auf Eis stampft man besser nicht.','Vorgath, Wut haelt nicht warm.','Ich sehe deinen Atem, Kael. Schatten atmen nicht.','Ulric, du nennst das Eis? Kind des Fruehlings.','Deine Toten sind mir zu lebendig, Malachar.','Gefrorenes Blut fliesst nicht, Lyra.','Seraphine, dein Licht waermt hier niemanden.','Voltar, deine Finger sind schon blau.','Hier blueht nichts, Sylva. Nie wieder.','Zephira, mein Sturm ist aelter als deiner.','Ogruk, dickes Fell? Das reicht nicht.']},
  {s:['Frische Seelen. Endlich.','Ihr lebt ja noch. Wie unhoeflich.','Meine Toten machen schon Platz fuer euch.','Nur noch ein Schritt bis ins Grab.'],
   a:['Alle kommen zu mir. Frueher oder spaeter.','Ich zaehle eure Knochen schon.','Der Tod ist kein Ende. Er ist Arbeit. Fuer mich.','Sterben ist leicht. Ihr lernt es gleich.','Ich habe Zeit. Ich bin schon tot.'],
   g:['Garde! Aus den Graebern!','Meine Garde ist treu. Ueber den Tod hinaus.'],w:['Komm naeher.','Der trifft bis ins Mark.'],n:['Ich halte dir einen Platz frei.','Du wirst schon ganz blass.'],v:['Aufgeschoben. Nicht aufgehoben.'],
   auf:'Ich erhebe mich. Und mit mir alle Toten.',e:'Man kann mich nicht toeten. Nur aergern.',
   h:['Morvak, dein Orden liegt laengst bei mir.','Brakk, das Grab ist auch fuer dich tief genug.','Vorgath, Schaedel sammle ich. Deiner fehlt noch.','Kael, dem Tod schleicht keiner davon.','Ulric, dein Wolf heult schon um dich.','Malachar, du Lehrling. Knie vor dem Meister.','Lyra, ohne Blut tanzt es sich leichter.','Seraphine, ich pflueckte schon Engel.','Voltar, kein Blitz weckt die Toten. Nur ich.','Sylva, meine Blumen wachsen auf Graebern.','Der letzte Atemzug ist auch Wind, Zephira.','Ogruk, deine Knochen geben eine gute Axt.']}];

 // ---------------------------------------------------------- HOST
 const zufall=L=>L[Math.random()*L.length|0],lebt=V=>V.P.filter(p=>p&&!p.down&&!p.gone);
 // art: Schluessel in SPR, i Nummer. Zwischen zwei Spruechen liegt immer etwas Ruhe, ausser bei wichtigen (x)
 function sag(V,art,i,x){const K=V.kw;if(!x&&V.frame<(K.st||0))return false;K.st=V.frame+330;ev({k:'kspruch',a:art,i:i|0});ev({k:'sfx',s:'koenigruft',w:V.world||0});return true}
 function fak(V){return{t:'koenig'+(V.world||0),dm:STARK.bdm(V.wave)*STARK.je('td',V.wave)*DIFF[V.df??1].dmg*KW.kraft}}
 // Speer: vom Thron durch den Helden bis zum Rand. Im Team meist auf mehrere
 function wurf(V,r){const L=BP.H.ziele(),[ox]=ORT[V.world||0],m=fak(V);if(!L.length)return;for(const p of L){const y0=ARENA.y0-12;let dx=p.x-ox,dy=Math.max(18,p.y-y0);const u=(ARENA.y1+14-y0)/dy;BP.H.add(m,'bp_speer',{x:ox,y:y0,vx:dx*u,vy:dy*u,r:BP.H.T0(KW.warn),col:MT[m.t].bar,kw:1})}
  ev({k:'kwurf',r:BP.H.T0(KW.warn)});ev({k:'sfx',s:'charge'})}
 function garde(V,r){const w=V.world||0,n=V.wave,all=Object.values(MT).filter(t=>!t.boss&&(t.w||0)===w&&t.cost&&n>=t.from),von=a=>zufall(a==='nah'?all.filter(t=>!t.ro&&t.cost<3.5):all.filter(t=>t.ro===a)),L=KW.garde[r].concat(Array(STARK.team()-1).fill('schild')).map(von).filter(Boolean);
  V.q.unshift(...L.map(t=>t.k+':2:garde:1'));V.spT=30;V.banner='DIE GARDE KOMMT';V.bsub=MT['koenig'+w].sn+' SCHICKT SEINE BESTEN';V.kw.b=110;sag(V,'g',Math.random()*2|0,1);ev({k:'sfx',s:'roar'});ev({k:'shake',v:6});ev({k:'ring',x:240,y:ARENA.y0+4,r:60,c:MT['koenig'+w].bar})}
 function takt(V){if(V.phase==='over')return;const w=V.world||0;
  if(steht(V)){if(!V.kw||V.kw.n!==V.wave)V.kw={n:V.wave,t:0};if(V.phase==='intro'&&V.pt===12)sag(V,'auf',0,1);return}
  if(!da(V))return;const r=V.wave%5-1;
  if(!V.kw||V.kw.n!==V.wave)V.kw={n:V.wave,t:0,q:V.q.length,sp:KW.pause[r]*.75|0,h:420+Math.random()*240|0,lo:{}};const K=V.kw;
  if(K.b>0&&--K.b===0&&V.banner==='DIE GARDE KOMMT'){V.banner='';V.bsub=''}
  if(V.phase==='intro'){if(V.pt===24)REISE.runde(V.wave)>0&&r===0?sag(V,'e',0,1):sag(V,'s',r,1);return}if(V.phase!=='fight')return;K.t++;const L=lebt(V);if(!L.length)return;
  if(!K.g&&K.t>240&&V.q.length<=K.q*.5){K.g=1;garde(V,r);K.sp=Math.max(K.sp,200)}
  if(--K.sp<=0){K.sp=KW.pause[r]*rnd(.85,1.15)*(V.df===0?1.4:V.df===2?.85:1)|0;wurf(V,r);if(Math.random()<.4)sag(V,'w',Math.random()*2|0)}
  // Held fast besiegt, sonst ab und zu ein Wort: einmal je Welle zum gespielten Helden
  for(const p of L)if(p.hp<p.maxhp*.25&&!K.lo[p.slot]){if(sag(V,'n',Math.random()*2|0))K.lo[p.slot]=1}
  if(--K.h<=0){if(!K.hd){if(sag(V,'h',zufall(L).ci)){K.hd=1;K.h=700+Math.random()*300|0}}else if(sag(V,'a',Math.random()*5|0))K.h=800+Math.random()*400|0}}
 {const u0=updMons;updMons=function(){const V=Wv;if(!V.arena)takt(V);u0()}}

 // ---------------------------------------------------------- BILD
 const SITZ=P({lean:-.06,hy:0,fa1:.75,fa2:1.35,wa:2.95,ba1:.35,ba2:1.5,fl1:1.5,fl2:.06,bl1:1.3,bl2:-.08}),SITZ2=P({lean:-.02,fa1:.8,fa2:1.42,wa:3,ba1:.4,ba2:1.6,fl1:1.5,fl2:.06,bl1:1.3,bl2:-.08}),
  HOLT=P({lean:-.22,fa1:2.7,fa2:3.1,wa:4.1,ba1:1.4,ba2:1.9,fl1:1.5,fl2:.06,bl1:1.3,bl2:-.08,hd:-.2}),WIRFT=P({lean:.3,fa1:1.5,fa2:1.3,wa:1.5,ba1:-.4,ba2:0,fl1:1.5,fl2:.06,bl1:1.3,bl2:-.08,hd:.15});
 let SP=null,WU=null;
 EREIGNIS.kspruch=e=>{const V=Wv,S=V&&SPR[V.world||0],L=S&&S[e.a];if(L)SP={t:typeof L==='string'?L:L[e.i%L.length],t0:tick,V}};EREIGNIS.kwurf=e=>{WU={t0:tick,r:e.r,V:Wv}};
 const spricht=()=>SP&&SP.V===Wv&&tick>=SP.t0&&tick-SP.t0<SP.t.length*2.2+110?SP:null;
 // Wo steht er gerade und wie? Erst sitzend, vor Welle 20 erhebt er sich und geht bis zum Anfang seines Auftritts
 function lage(V){const w=V.world||0,[x,y]=ORT[w],k=MT['koenig'+w],me=V.P[mySlot()];let p=lp(SITZ,SITZ2,.5+.5*Math.sin(tick*.045)),f=x>300||me&&me.x<x-8?-1:1;
  if(!steht(V)){const t=WU&&WU.V===V?tick-WU.t0:999,r=WU?WU.r:0;if(t>=0&&t<r+26)p=t<r-6?lp(p,HOLT,ease(clamp(t/24,0,1))):t<r+2?lp(HOLT,WIRFT,clamp((t-r+6)/8,0,1)):lp(WIRFT,p,ease(clamp((t-r-4)/20,0,1)));return{x,y,k:GR,p,f,a:kommt(V)?clamp((V.pt-REISE.ENDE+60)/20,0,1):1}}
  const t=V.phase==='intro'?V.pt:100,q=ease(clamp((t-14)/30,0,1)),g=ease(clamp((t-46)/50,0,1)),G=GIANT['koenig'+w];p=lp(p,G.idle[0],q);return{x:x+(240-x)*g,y:y+(100-y)*g-Math.abs(Math.sin(t*.16))*3*(g>0&&g<1?1:0),k:GR+(.5-GR)*g,p,f:g>0?-1:f,a:1,q}}
 function zeichne(){const V=Wv;if(!V||scene!=='waves'||!(da1(V)||steht(V)))return;const w=V.world||0,C=MT['koenig'+w].C,F=C.F,S=lage(V),red=spricht()?1:0;
  const H2=54*C.scale*S.k*(S.q?1:.72);hdGlow(S.x,S.y-H2*.55,H2*.95,F.rgb,(.34+.08*Math.sin(tick*.06)+red*.14)*S.a,1);
  ctx.save();drawFighter(ctx,C,S.x,S.y,S.f,S.p,S.k,{alpha:S.a,gy:S.y,flash:0,shadow:false});
  if(WU&&WU.V===V&&!steht(V)){const t=tick-WU.t0;if(t>=0&&t<WU.r){const u=t/WU.r;hdGlow(S.x-S.f*10,S.y-H2,14+u*16,F.rgb,.35+.5*u);ctx.strokeStyle=F.gc;ctx.lineWidth=1.4;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(S.x,S.y-H2*.5,H2*(1.25-.5*u),0,7);ctx.stroke()}}ctx.restore()}
 // Sprechblase neben dem Thron, unter den Anzeigen
 function blase(){const V=Wv,s=spricht();if(!s||overlayUp()||AUFTRITT.an()||REISE.torZu(V)||BUCH.ov())return;const t=tick-s.t0,[x]=ORT[V.world||0],L=wrap(s.t,22).slice(0,3),w=Math.max(...L.map(l=>l.length))*8+12,h=L.length*10+8,lk=x>300,X=lk?x-30-w:x+30,Y=52,c=MT['koenig'+(V.world||0)].bar,end=s.t.length*2.2+110,a=Math.min(1,t/8,(end-t)/14);
  ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#05080e';ctx.fillRect(X-1,Y-1,w+2,h+2);ctx.fillStyle=c;ctx.fillRect(X,Y,w,h);ctx.fillStyle='#0b1018';ctx.fillRect(X+1,Y+1,w-2,h-2);const q=lk?X+w-1:X+1,d=lk?1:-1;poly(ctx,[{x:q,y:Y+4},{x:q+d*9,y:Y-3},{x:q,y:Y+12}],c);
  let n=Math.floor(t*.9);L.forEach((l,i)=>{txt(l.slice(0,Math.max(0,n)),X+6,Y+5+i*10,8,'#f4eee0');n-=l.length});ctx.restore()}
 const a0=arenaFX;arenaFX=function(){a0();zeichne()};
 const h0=wavesHUD;wavesHUD=function(){h0();blase()};
 return{KW,SPR,ORT,da,steht,lage,spricht}})();
