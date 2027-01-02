// Fallen Thrones - HELDENKARTEN in der Heldenwahl: Seltenheit mit Farbe, Ausschnitte der Kopfbilder und der Reiter INFO mit Herkunft und Geschichte
// =====================================================================================
// Nur Anzeige, keine Regel: seltener heisst besonderer, nicht staerker. Muss nach arena_texte.js und attacken_neu.js laden, weil INFO als letzter an attTabs haengt.
// =====================================================================================
const SELKARTE=(()=>{
 const G={S:{n:'SELTEN',a:'#58a8ea',b:'#15355c',r:'#7cc0f6'},E:{n:'EPISCH',a:'#a862f2',b:'#32125c',r:'#c08cff'},M:{n:'MYTHISCH',a:'#f2557c',b:'#5c0e2b',r:'#ff7f9e'},L:{n:'LEGENDAER',a:'#ffcb45',b:'#8f420a',r:'#ffe07a'}};
 const V={0:'S',1:'S',2:'E',3:'S',4:'E',5:'S',6:'S',7:'E',8:'S',9:'E',10:'S',11:'S',12:'M',13:'E',14:'E',15:'M',16:'M',17:'M',18:'L',19:'M',20:'M',21:'L',22:'L'};
 const BLASS=.3;   // so viel Blaugrau ist beigemischt, damit das Bild ruhig bleibt
 const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
 for(const k in G){const q=G[k];q.o=mix(q.a,'#3c5064',BLASS);q.u=mix(q.b,'#101c2a',BLASS);q.k=mix(q.r,'#3c5064',BLASS*.6)}
 const gr=i=>G[V[i]||'S'],legendaer=i=>V[i]==='L';
 const strahl=(c,x,y,n,R,al,t)=>{c.save();c.globalAlpha*=al;c.fillStyle='#fff';for(let i=0;i<n;i++){const a=i/n*6.283+t;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a-.13)*R,y+Math.sin(a-.13)*R);c.lineTo(x+Math.cos(a+.13)*R,y+Math.sin(a+.13)*R);c.fill()}c.restore()};
 // Grund der Kachel, 37 x 42 bei x,y: je Stufe mehr los (glatt, Streifen, Strahlen, Gold)
 function grund(c,i,x,y){const q=gr(i),L=V[i],g=c.createLinearGradient(0,y,0,y+42);g.addColorStop(0,q.o);g.addColorStop(1,q.u);c.fillStyle=g;ST.rund(x,y,37,42,4);c.fill();if(L!=='E'&&L!=='M'&&L!=='L')return;
  c.save();ST.rund(x,y,37,42,4);c.clip();c.translate(x,y);
  if(L==='E'){c.globalAlpha*=.16*(1-BLASS);c.fillStyle='#fff';for(let k=-3;k<6;k++){c.beginPath();c.moveTo(k*11,42);c.lineTo(k*11+5,42);c.lineTo(k*11+24,0);c.lineTo(k*11+19,0);c.fill()}}
  else if(L==='M')strahl(c,18.5,24,9,40,.2*(1-BLASS),.2);
  else{strahl(c,18.5,22,12,42,.34*(1-BLASS),tick*.01);const h=c.createRadialGradient(18.5,20,2,18.5,20,22);h.addColorStop(0,'rgba(255,255,220,'+.75*(1-BLASS)+')');h.addColorStop(1,'rgba(255,255,220,0)');c.fillStyle=h;c.fillRect(0,0,37,42)}
  c.restore()}
 // Rand in der Farbe der Stufe, legendaere funkeln. an = gewaehlt: weisser Rahmen aussen herum
 function rand(c,i,x,y,an){c.save();c.translate(x,y);c.strokeStyle=gr(i).k;c.lineWidth=legendaer(i)?2:1.2;ST.rund(.8,.8,35.4,40.4,4);c.stroke();
  if(legendaer(i)){c.fillStyle='#fffbe0';for(const[a,b,s]of[[6,7,2.6],[31,11,2],[30,35,2.4]]){const e=s*(.75+.25*Math.sin(tick*.09+a));c.beginPath();for(let j=0;j<8;j++){const w=j*Math.PI/4,r=j%2?e*.3:e;c.lineTo(a+Math.cos(w)*r,b+Math.sin(w)*r)}c.fill()}}
  if(an){c.strokeStyle='#050b14';c.lineWidth=4;ST.rund(-1.4,-1.4,39.8,44.8,5.5);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=2.2;c.stroke()}
  c.restore()}
 // Ganze Karte mit dem Kopfbild F. nod = kurzes Nicken beim Waehlen
 function karte(c,i,x,y,an,F,nod=0){c.fillStyle=ST.F.tinte;ST.rund(x-1,y-1,39,45,5);c.fill();grund(c,i,x,y);c.save();ST.rund(x,y,37,42,4);c.clip();const k=an?48:44;c.drawImage(F,x+18.5-k/2,y+43-k+nod,k,k);c.restore();rand(c,i,x,y,an)}
 // Ausschnitt des Kopfbildes: [Bildhoehe, Mitte, nach rechts] als Teil der ganzen Figur, mit Raster ausgemessen. Schluessel: Held oder 'Held~Skin'
 const RAHMEN={0:[.68,.755,-.04],1:[.7,.81,.02],2:[.94,.76,.01],3:[.8,.76,.01],4:[.8,.77,-.04],5:[.9,.82,0],6:[.8,.79,-.06],7:[.7,.82,-.02],8:[.88,.74,0],9:[.84,.85,-.09],10:[.66,.76,.06],11:[1,.77,0],12:[.8,.77,-.02],13:[.8,.48,-.11],14:[1,.76,.03],15:[.92,1.07,-.07],16:[1,.78,0],17:[.86,.8,0],18:[.68,.8,-.02],19:[.72,.79,0],20:[.72,.78,0],21:[.68,.8,-.01],22:[.68,.77,0],
  '20~2':[.74,.56,0]};
 const rahmen=(ci,sk)=>RAHMEN[ci+'~'+sk]||RAHMEN[ci]||[.62,.8,0];
 return{G,V,gr,legendaer,grund,rand,karte,rahmen}})();
// Geschichten der Helden fuer den Reiter INFO: drei bis vier kurze Saetze, hoechstens 175 Zeichen, sonst passen sie nicht in die Tafel
const HGESCH={
0:'Sein eigener Orden warf ihn dem Drachen vor. Der Drache liess ihn leben. Seitdem steht Morvak mit Schild und Schwert vor dem Thron und wartet auf seine alten Brueder.',
1:'300 Jahre schlug er Erz in den Minen von Gral, in Ketten. Dann zerschlug er die Ketten. Den Hammer hat er behalten. Ein Thron ist fuer ihn nur ein Stein, der noch ganz ist.',
2:'In der Aschesteppe zaehlt nur, wer stehen bleibt. Vorgath rang Bestien mit blossen Haenden nieder und wurde Fuerst der Hornclans. Sieht er rot, rennt sogar sein Heer.',
3:'Eine Waise, aufgezogen von Assassinen. Er traegt eine rote Maske, damit niemand sein Gesicht beschreiben kann. Bisher blieb auch keiner uebrig, der es versucht hat.',
4:'Jarl aus Hrimgard, wo der Winter nie endet. Ein Frostwolf teilte mit ihm die kaelteste Nacht. Seitdem sind sie Brueder. Ulric friert nie. Seine Gegner schon.',
5:'Er studierte den Tod so lange, bis der Tod ihn studierte. Heute ruft er die Gefallenen aus der Erde und laesst sie fuer sich kaempfen. Gefragt hat er sie nicht.',
6:'Die letzte Tochter eines Vampirhauses. Ihr Schloss ging unter, ihr Durst blieb. Von jedem Gegner nimmt sie nur das Noetigste: alles, was er zum Leben braucht.',
7:'Sie fiel vom Himmel und stand wieder auf. Ihre Fluegel sind seitdem aus Silber. Nachts jagt sie Hexen, am Tag heilt sie ihre Freunde. Schlafen sah sie noch niemand.',
8:'Ein Blitz nahm dem Schmied beide Haende. Da schmiedete er sich neue aus Sturmmetall. Seitdem kommt der Donner, wenn er ruft. Und er ruft sehr laut.',
9:'Sie schlief hundert Jahre unter einer Eiche. Als sie aufwachte, war sie selbst halb Baum. Seitdem hoert der Wald auf sie. Wer ihn betritt, den haelt er fest.',
10:'In Aeris lernt man erst tanzen, dann laufen. Zephira tanzt auf den Wolken, und der Sturm tanzt mit. Ihre Sichel sieht man nur einmal: auf dem Rueckweg.',
11:'Als Kind ritt er auf einem Panzerhorn durch die Steppe, ohne Sattel und ohne Plan. Das macht er bis heute so. Nur die Bestien sind groesser geworden. Er auch.',
12:'Ein Bauer stellte sie gegen die Kraehen aufs Feld. Eine Kraehe blieb und fluesterte ihr zu, wo sie graben soll. Den Bauern hat seitdem niemand mehr gesehen.',
13:'Seine eigenen Krieger schlugen ihm den Kopf ab. Er hob ihn auf und legte ihn an die Kette. Der Koerper herrscht weiter. Der Kopf fliegt voraus und schaut, wer da ist.',
14:'Nell ist klein und hat keine Angst im Dunkeln. Das Dunkel hat Angst vor ihr. Denn ihr Schatten ist sehr gross, immer hungrig und passt gut auf sie auf.',
15:'Sie fand den Panda als Junges im Bambus und trug ihn nach Hause. Heute traegt er sie in jede Schlacht. Danach frisst er ihr Abendessen. So ist es abgemacht.',
16:'Viele Koenige verloren ihren Thron. Eskaron stand einfach nie auf. Heute ist er zu alt zum Laufen, also laeuft der Thron. Wer nicht kniet, dem hilft er nach.',
17:'Er laeutete fuer jeden gefallenen Koenig. Es waren so viele, dass er mit seinem Turm verwuchs. Ein Schlag ist noch uebrig. Er ist fuer den, der den Thron will.',
18:'Sie sah so lange in den Spiegel, bis er zurueckschaute. Dann tauschten die beiden den Platz. Wer heute gegen sie kaempft, kaempft auch gegen sich selbst.',
19:'Als der Thron fiel, flohen alle aus der Burg. Nur die Ratten blieben. Die groesste setzte sich darauf und fand die Krone. Seitdem zahlt man Steuern in Kaese.',
20:'Die Burg ist laengst kalt, die Gaeste sind fort. Zunder kocht trotzdem weiter. Sein Kessel ging noch nie aus. Was hineinkommt? Alles, was zu nahe kommt.',
21:'Sie nahm der Sonne das Licht, damit niemand sieht, wer den Thron stiehlt. Vor ihr wird es still, hinter ihr dunkel. Nur ihre Sterne leuchten noch. Sie gehorchen.',
22:'Der letzte Drache wollte nie einen Schatz. Gold hat er genug geschmolzen. Er will den Thron, denn dort sassen die Jaeger seiner Brueder. Die Krone traegt er schon.'};
// Reiter INFO ganz links, vor ANGRIFF: der Held steht ruhig da, daneben Herkunft und Geschichte
{const t0=attTabs;attTabs=function(ci){const L=t0(ci),g=HGESCH[ci];if(g)L.unshift(['i','INFO','#b8862a',CHARS[ci].origin.toUpperCase(),g]);return L}}
