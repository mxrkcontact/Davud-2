// Fallen Thrones - SECHS NEUE HELDEN (17 bis 22), Stammdaten. Seit Version 85 fuer alle frei (Wunsch des Nutzers), mit ?helden6=0 in der Adresse ist das Spiel genau wie ohne sie.
// =====================================================================================
// 17 Belfried, 18 Mirella, 19 Rattmar, 20 Zunder, 21 Finstra (legendaer), 22 Zornak (legendaer). Werte, Attacken, Bots und Texte: arena_neu6.js
// basis = verwandter Held: was hier fehlt (Koerper, Duell-Attacken, Bewegungen), kommt von ihm. Bis die eigenen Figuren da sind, leihen sie sich auch seine Figur
// Gespeicherte WELLEN-Runden bleiben gueltig (NH in pause.js). Nicht in WELLEN, DUELL und 2D: helden6_sperre.js
// =====================================================================================
const HELDEN6=(()=>{
 // FREISCHALTEN: arena = 3 GEGEN 3 (alle Spielarten) und SHOWDOWN, srv = SURVIVAL (braucht arena). Zum Testen in der Adresse: ?helden6=1 alles, ?helden6=3 nur 3 GEGEN 3 und SHOWDOWN, ?helden6=0 aus. Die uebrigen 40 Skripte laden immer und tun ohne HELDEN6.an nichts
 const FREI={arena:true,srv:true};let q='';try{q=new URLSearchParams(location.search).get('helden6')||''}catch(e){}
 let an=q!=='0'&&(FREI.arena||q==='1'||q==='3');const srv=q==='3'?false:q==='1'||FREI.srv;
 const ERST=17,L=[
  [1,{name:'BELFRIED',short:'BELFRI.',title:'Der letzte Gloeckner',origin:'Glockenturm von Morn',sex:'m',kit:'',weapon:'hammer',cape:null,col:'#5a5048',leg:'#3a342e',acc:'#c89a48',
    sname:'Glocke drueber',uname:'TOTENGLOCKE',passive:'Echo',lore:'Er laeutete fuer jeden gefallenen Koenig, bis nur noch die Glocke uebrig war.'}],
  [7,{name:'MIRELLA',short:'MIRELLA',title:'Die Herrin der Spiegel',origin:'Spiegelsaal von Glas',sex:'f',kit:'',wings:false,cape:'#5a6a8a',col:'#aebccc',leg:'#5a6a80',acc:'#d8ecff',
    sname:'Spiegel',uname:'SPIEGELSAAL',passive:'Abpraller',lore:'Sie sah so lange in den Spiegel, bis er zurueckschaute.'}],
  [5,{name:'RATTMAR',short:'RATTMAR',title:'Der Rattenkoenig',origin:'Kanaele unter der Burg',sex:'m',kit:'',cape:'#4a3a34',col:'#5c5048',leg:'#3a322c',acc:'#c8a850',
    sname:'Rudellauf',uname:'RATTENFLUT',passive:'Spuernase',lore:'Als der Thron fiel, setzten sich die Ratten darauf.'}],
  [2,{name:'ZUNDER',short:'ZUNDER',title:'Der Kesselkobold',origin:'Kueche der kalten Burg',sex:'m',kit:'',cape:null,col:'#3a3634',leg:'#2a2624',acc:'#ff8a30',
    sname:'Tief Luftholen',uname:'KOHLEREGEN',passive:'Hitze',lore:'Die Burg ist laengst kalt. Er kocht trotzdem weiter, nur nicht fuer Gaeste.'}],
  [8,{name:'FINSTRA',short:'FINSTRA',title:'Die schwarze Sonne',origin:'Hinter dem letzten Licht',sex:'f',kit:'',legendaer:1,cape:'#1a1024',col:'#2a1c38',leg:'#1a1224',acc:'#ffb040',
    sname:'Schwarze Sonne',uname:'FINSTERNIS',passive:'Dritter Stern',lore:'Sie nahm der Sonne das Licht, damit niemand sieht, wer den Thron stiehlt.'}],
  [0,{name:'ZORNAK',short:'ZORNAK',title:'Der letzte Drache',origin:'Asche von Drakhal',sex:'m',kit:'',legendaer:1,cape:null,shield:null,col:'#6a2420',leg:'#4a1a18',acc:'#ffb040',
    sname:'Aufschwingen',uname:'DRACHENFLUG',passive:'Drachenblut',lore:'Der letzte Drache wollte keinen Schatz. Er wollte den Thron.'}]];
 if(CHARS.length!==ERST)an=false;                                     // die Nummern muessen genau passen
 if(an)for(const[b,o]of L)CHARS.push(Object.assign({},CHARS[b],{basis:b,ranged:[7,5,8].includes(b)},o));
 return{an,srv:an&&srv,link:an&&q?'&helden6='+q:'',   // link: wandert in den geteilten Raum-Link mit (lobby.js), Online-Raum: helden6_netz.js
  ERST,ist:ci=>an&&ci>=ERST&&ci<ERST+L.length,legendaer:ci=>!!(CHARS[ci]&&CHARS[ci].legendaer)}})();
