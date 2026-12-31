// Fallen Thrones - echte Klaenge: alle Geraeusche als Aufnahmen aus EINER Datei (ton/klaenge.m4a), Musik je Karte als eigene Datei
// Herkunft und Lizenz (alles CC0, frei nutzbar): ton/LIZENZEN.txt. Ersetzt die erzeugten Toene aus klang.js; die bleiben als Ersatz, solange oder falls eine Datei nicht laedt.
// sfx(), Raumklang, Heldenklang (HKL) und Umgebung laufen unveraendert weiter, hier wird nur ausgetauscht, WAS klingt.
const AUFNAHME=(()=>{const V='1';   // hochzaehlen, wenn sich Dateien in ton/ aendern
 // Name: [Beginn s, Laenge s, Beginn, Laenge ...] je Fassung. Wird beim Mischen erzeugt, nicht von Hand aendern
 const K={
  w_klinge_s:[0.5,0.17,0.7302,0.161,0.9515,0.19],w_klinge_h:[1.2013,0.211,1.4727,0.196,1.729,0.206,1.9951,0.191],w_axt_s:[2.2466,0.238,2.5447,0.219,2.824,0.258],
  w_axt_h:[3.1424,0.235,3.4378,0.238,3.7362,0.24],w_hammer_s:[4.0366,0.299,4.3954,0.279,4.7344,0.319],w_hammer_h:[5.113,0.35,5.5229,0.38,5.9629,0.34],
  w_dolch_s:[6.3629,0.14,6.5629,0.125,6.7479,0.112],w_dolch_h:[6.9202,0.133,7.1129,0.134,7.3065,0.139],w_speer_s:[7.505,0.16,7.7245,0.14,7.9245,0.17],
  w_speer_h:[8.1544,0.173,8.3871,0.173,8.6196,0.187],w_sense_s:[8.8663,0.269,9.1954,0.289,9.5449,0.249],w_sense_h:[9.8543,0.207,10.1208,0.19,10.3712,0.235],
  w_stab_s:[10.6666,0.2,10.9261,0.18,11.1658,0.209],w_stab_h:[11.4352,0.186,11.6811,0.187,11.9278,0.174],w_faust_s:[12.1614,0.15,12.3709,0.129,12.5601,0.17],
  w_faust_h:[12.7902,0.212,13.0626,0.206,13.3286,0.207],w_bogen_s:[13.5961,0.16,13.8161,0.16],w_bogen_h:[14.0359,0.14,14.2359,0.139],
  swing:[14.4349,0.16,14.6549,0.15,14.865,0.18],hit:[15.105,0.195,15.3599,0.193,15.6124,0.191,15.8636,0.189,16.1127,0.193],heavy:[16.3655,0.4,16.8255,0.45,17.3355,0.38],
  combo3:[17.7755,0.4,18.2355,0.4],charge:[18.6955,0.593],chargehit:[19.3489,0.698,20.1066,0.79],ko:[20.9563,0.6,21.6163,0.65,22.3263,0.6],
  block:[22.9863,0.3,23.3462,0.277,23.6833,0.259],zap:[24.0024,0.243,24.3055,0.245,24.6107,0.291],dash:[24.9621,0.239,25.2615,0.217,25.5386,0.219],
  jump:[25.8177,0.149,26.0264,0.148],magic:[26.2341,0.683,26.9769,0.685,27.7217,0.68],freeze:[28.4617,0.544,29.0653,0.538],summon:[29.663,0.877],
  bogen:[30.6002,0.196,30.8561,0.18,31.0961,0.18],moerser:[31.3361,0.468,31.864,0.476],roar:[32.4,1.065,33.525,1.117],ult:[34.7024,1.8],stagger:[36.5621,0.285],
  perfect:[36.9073,0.853],toteis:[37.82,0.47,38.3496,0.364],totglut:[38.7737,0.589,39.4227,0.571],totblitz:[40.0533,0.396,40.509,0.374],
  totgift:[40.9434,0.421,41.4249,0.405],totwucht:[41.8899,0.315,42.2648,0.33],herz:[42.655,0.45],tick:[43.165,0.08,43.305,0.036],select:[43.4007,0.346],
  coin:[43.8072,0.286,44.1532,0.285,44.4986,0.255],kauf:[44.8136,0.549],build:[45.4222,0.463],lvl:[45.9456,1.162],mheal:[47.1673,0.575,47.8021,0.567],round:[48.4292,1.308],
  wave:[49.7968,1.689],matchball:[51.5458,1.495],finalhit:[53.1005,2.434],kombi:[55.5943,1.264],haendler:[56.9182,1.402],koenigruft:[58.3806,1],risiko:[59.441,1.525],
  waechter:[61.0262,1.916],waechtertod:[63.0027,1.655],elite:[64.7175,1.333],zweit:[66.1102,0.57],raumwarn:[66.7407,1.01],bossauftritt:[67.8107,3.353],
  raumwechsel:[71.2237,3.207],thronsieg:[74.4908,5.85],sieg:[80.4003,3.348],niederlage:[83.8086,3.441],h0b:[87.3092,0.489],h0s:[87.8579,0.337],h0v:[88.2546,0.692],
  h0u:[89.0066,2.088],h0h:[91.1541,1.167],h1b:[92.3815,0.379],h1t:[92.8207,0.411,93.2918,0.438],h1v:[93.7901,0.591],h1u:[94.4412,1.204],h1j:[95.705,0.417],
  h1h:[96.1824,1.287],h2b:[97.5291,0.443],h2s:[98.0321,0.57],h2t:[98.6617,0.35],h2v:[99.0717,0.659],h2u:[99.7909,1.454],h2h:[101.3045,0.5],h3b:[101.8645,0.371],
  h3s:[102.296,0.37],h3v:[102.7261,0.778],h3u:[103.5641,1.419],h3j:[105.0434,0.276],h4l:[105.3797,0.225,105.6651,0.18],h4b:[105.9054,0.444],h4s:[106.4093,0.498],
  h4v:[106.967,0.553],h4u:[107.5795,1.965],h5l:[109.6044,0.338,110.0027,0.331],h5e:[110.3932,0.234,110.687,0.237],h5b:[110.9835,0.679],h5v:[111.7222,0.693],
  h5u:[112.4757,2.024],h5h:[114.56,0.995],h6b:[115.6152,0.494],h6s:[116.169,0.402],h6v:[116.6307,0.79],h6u:[117.4804,1.447],
  h7l:[118.9871,0.43,119.4768,0.415,119.9521,0.371],h7b:[120.3832,0.705],h7t:[121.148,0.963],h7v:[122.1713,0.931],h7u:[123.1624,2.395],h7h:[125.6173,1.089],
  h8l:[126.7659,0.282,127.108,0.281],h8b:[127.449,0.384],h8s:[127.8932,0.554],h8k:[128.507,0.286],h8v:[128.8531,0.562],h8u:[129.4755,1.78],h8h:[131.3151,0.784],
  h9l:[132.1587,0.192,132.4106,0.196],h9e:[132.6664,0.437,133.1637,0.439],h9b:[133.6628,0.395],h9s:[134.1175,0.675],h9t:[134.853,0.581],h9v:[135.4945,0.583],
  h9u:[136.1376,1.731],h9h:[137.9282,0.6],h10b:[138.5882,0.34],h10s:[138.988,0.691],h10v:[139.7395,0.595],h10u:[140.3942,1.754],h11b:[142.2084,0.445],h11s:[142.7135,0.489],
  h11v:[143.2626,0.487],h11u:[143.8098,1.266],h11h:[145.1358,0.89],wahl0:[146.0861,1.208],wahl1:[147.3539,0.804],wahl2:[148.2178,0.953],wahl3:[149.2309,0.592],
  wahl4:[149.8831,1.094],wahl5:[151.0375,1.263],wahl6:[152.3605,1.373],wahl7:[153.7937,1.651],wahl8:[155.5046,0.754],wahl9:[156.3181,1.005],wahl10:[157.383,1.145],
  wahl11:[158.5882,0.82],u_blasen:[159.4682,0.453,159.9812,0.68,160.721,0.474],u_welle:[161.255,2.932],u_tropfen:[164.2471,0.627,164.9339,0.821],u_ping:[165.8149,1.894],
  u_wal:[167.7687,3.971],u_knistern:[171.7993,0.775,172.6341,0.584],u_grollen:[173.2779,1.79],u_esse:[175.1278,0.646,175.8343,0.627],u_brodeln:[176.521,0.834],
  u_boe:[177.4146,2.888,180.3627,1.359],u_eis:[181.7821,0.501,182.3434,0.598],u_glas:[183.0015,1.932],u_knarren:[184.9932,0.675,185.7285,0.566],u_kraehe:[186.3542,1.198],
  u_laub:[187.612,1.189],u_knochen:[188.861,0.852],u_geist:[189.7728,2.168,192.0004,1.949],u_glocke:[194.0098,3.829],u_chor:[197.8989,4.306],u_eule:[202.2647,1.893],
  bett0:[204.2182,7],bett1:[211.6782,7],bett2:[219.1382,7],bett3:[226.5982,7]};
 // Lied: Laenge der Schleife in s. Hinter der Schleife steht der Anfang noch einmal, darum ist die Naht nicht zu hoeren
 const LIED={atlantis:134.4,aschenreich:110.07501,eiskrone:142.2217,totenwald:88.97127,boss:123.429,finale:108,thron:92.05478,menue:67.2,
  srv_atlantis_a:109.09091,srv_atlantis_b:104.34782,srv_magma_a:112.5,srv_magma_b:109.09091,srv_boss_atlantis:96,srv_boss_magma:96,srv_totenwald_a:107.46268,srv_totenwald_b:102.85714,srv_boss_totenwald:88.42104};   // eigene Stuecke fuer SURVIVAL, wann welches laeuft: survival_musik.js
 const LAUT=.68;   // alle Geraeusche gegen die Musik, gemessen: im Kampf rund 5 dB darueber
 let B=null,off=0,laeuft=false;const zuletzt={};
 const hol=async n=>{const r=await fetch('ton/'+n+'.m4a?v='+V);if(!r.ok)throw Error(n+' '+r.status);return r.arrayBuffer()};
 // 32 kHz reichen und sparen Speicher am Handy
 const lies=(d,ch)=>new Promise((ja,nein)=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c;try{c=new O(ch,1,32000)}catch(e){c=AC||new O(ch,1,44100)}const p=c.decodeAudioData(d,ja,nein);if(p&&p.catch)p.catch(nein)});
 // Beim Verpacken rutscht der Ton ein paar Millisekunden. Ein Piep bei 0,1 s verraet, um wie viel
 function laden(){if(laeuft||B||typeof fetch!=='function')return;laeuft=true;hol('klaenge').then(d=>lies(d,1)).then(b=>{const x=b.getChannelData(0),n=Math.min(x.length,b.sampleRate*.45);let i=0;while(i<n&&Math.abs(x[i])<.4)i++;off=i<n?i/b.sampleRate-.1002:0;B=b}).catch(()=>{setTimeout(()=>{laeuft=false;laden()},15000)})}
 // Klang n spielen: v Lautstaerke, p Tonhoehe, ziel Regler. false = nicht da, dann klingt der alte Ton
 function spiel(n,v=1,p=1,ziel=null){const k=K[n];if(!B||!k||!AC)return false;const m=k.length/2;let i=Math.random()*m|0;if(m>1&&i===zuletzt[n])i=(i+1)%m;zuletzt[n]=i;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=B;s.playbackRate.value=p*sP;g.gain.value=v*sV*LAUT;s.connect(g);g.connect(ziel||KLANG.ziel||SG);s.start(0,Math.max(0,k[i*2]+off),k[i*2+1]);return true}
 // ---------------------------------------------------------- GERAEUSCHE austauschen
 for(const n in K){if(/^(w_|u_|wahl|bett)/.test(n))continue;if(SFXV[n]){const alt=SFXV[n];SFXV[n]=alt.map(f=>()=>{spiel(n)||f()})}else{const alt=SFXE[n]||(n==='sieg'?SFXE.lvl:n==='niederlage'?SFXE.risiko:null);SFXE[n]=()=>{spiel(n)||alt&&alt()}}}
 // Waffen: Tonhoehe je Held (gedaempft, sonst klingt es nach Zeitraffer), schwere Schlaege tiefer und etwas lauter
 for(const a in WART)for(const t of['s','h']){const alt=WART[a][t];WART[a][t]=(p,g=1)=>{spiel('w_'+a+'_'+t,Math.pow(g,.35),Math.pow(p,.55)/Math.pow(g,.3))||alt(p,g)}}
 for(const n of['sieg','niederlage']){KLANG.weit(n);SFXI.add(n)}for(const n of['ult','finalhit','heavy','ko'])SFXW[n]=.05;SFXW.hit=.09;SFXW.swing=.1;SFXW.tick=.04;
 // Heldenwahl: Erkennungszeichen, immer nur eines zur Zeit
 let wahl=null;if(typeof charSfx==='function'){const alt=charSfx;charSfx=ci=>{if(!B||!AC||!K['wahl'+ci])return alt(ci);if(wahl)wahl.gain.setTargetAtTime(0,AC.currentTime,.03);wahl=AC.createGain();wahl.connect(SG);spiel('wahl'+ci,1,1,wahl)}}
 // Umgebung: kleine Klaenge irgendwo links oder rechts, dazu das Bett je Welt
 for(const k in UMGEB.E)if(K['u_'+k]){const alt=UMGEB.E[k];UMGEB.E[k]=()=>{const z=UMGEB.ziel();if(!B||!z)return alt();let q=z;if(AC.createStereoPanner){q=AC.createStereoPanner();q.pan.value=Math.random()*1.5-.75;q.connect(z)}spiel('u_'+k,1+Math.random()*.8,.9+Math.random()*.2,q)}}
 const bett=w=>{const k=K['bett'+w];if(!B||!k)return null;const s=AC.createBufferSource();s.buffer=B;s.loop=true;s.loopStart=k[0]+off+.15;s.loopEnd=s.loopStart+k[1];return s};
 // ---------------------------------------------------------- MUSIK
 const P={},LETZT=[],stand={};let jetzt=null,DU=null,kaputt={},endT=0;
 // Zwei Lieder bleiben ausgepackt im Speicher, mehr nicht
 function lied(n){if(P[n]||kaputt[n]>performance.now())return P[n];P[n]={b:null};hol(n).then(d=>lies(d,2)).then(b=>{if(!P[n])return;P[n].b=b}).catch(()=>{delete P[n];kaputt[n]=performance.now()+20000});LETZT.push(n);return P[n]}
 function raeumen(){for(let i=0;i<LETZT.length&&LETZT.length>2;){const n=LETZT[i];if(jetzt&&jetzt.n===n||n===will){i++;continue}LETZT.splice(i,1);delete P[n]}}
 // Im Showdown wird es eng, wenn nur noch drei Teams stehen
 const eng=()=>{const V=Wv;if(!V||!V.arena||!V.P||V.P.length<20||V.phase!=='fight')return false;const t=new Set();for(const p of V.P)if(p&&!p.down)t.add(p.team);return t.size<=3};
 // Ein Lied im Voraus holen (survival_musik.js): hoechstens zwei liegen ausgepackt im Speicher, das aelteste andere geht vorher
 function vor(n){if(P[n]||kaputt[n]>performance.now()||!jetzt||jetzt.n===n||will&&jetzt.n!==will)return;for(let i=0;i<LETZT.length&&LETZT.length>1;){const a=LETZT[i];if(a===jetzt.n){i++;continue}LETZT.splice(i,1);delete P[a]}lied(n)}
 const WELT=['atlantis','aschenreich','eiskrone','totenwald'];let will=null;
 function wunsch(){const eig=typeof SMUS!=='undefined'&&SMUS.wunsch(jetzt&&jetzt.n);if(eig)return eig;const w=MUS.want;if(scene==='arena'&&Wv&&Wv.phase==='over'&&jetzt&&jetzt.n!=='menue')return jetzt.n;   // beim Siegerbild laeuft das letzte Lied weiter
  if(w==='boss'||w==='menu')return w==='boss'?'boss':'menue';if(w==='matchball')return'finale';const o=KLANG.wo();if(!o)return'menue';if(o[1]===3)return'thron';return eng()?'finale':WELT[o[0]]||WELT[0]}
 function stopp(l,dauer){const t=AC.currentTime;stand[l.n]=((t-l.t)*l.r+l.o)%LIED[l.n];l.g.gain.cancelScheduledValues(t);l.g.gain.setTargetAtTime(0,t,dauer/4);l.s.stop(t+dauer+.1);setTimeout(()=>{try{l.g.disconnect()}catch(e){}},dauer*1000+400)}
 function start(n){const t=AC.currentTime+.03,b=P[n].b,s=AC.createBufferSource(),g=AC.createGain(),L=LIED[n];if(!DU){DU=AC.createGain();DU.connect(MG)}
  // Kartenlieder gehen nach Boss oder Endphase dort weiter, wo sie waren. Alles andere beginnt vorn
  const o=WELT.includes(n)&&KAMPF.has(jetzt&&jetzt.n)&&stand[n]||0;s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+L;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+(o?.5:.12));const sm=n.startsWith('srv_')&&SMUS.ziel(DU);if(sm){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+(n.startsWith('srv_boss')?.1:1.2))}s.connect(g);g.connect(sm||DU);s.start(t,o);if(jetzt)stopp(jetzt,n==='menue'||jetzt.n==='menue'?1.2:sm&&!n.startsWith('srv_boss')?1.8:.5);jetzt={n,s,g,t,o,r:1};raeumen()}
 const KAMPF=new Set(['boss','finale','thron']);
 // Grosse Momente: die Musik macht kurz Platz
 const PLATZ={ult:.5,finalhit:1.6,bossauftritt:2.2,thronsieg:5,sieg:3.2,niederlage:3,waechter:1.4,waechtertod:1.2,matchball:.9,wave:.9,raumwechsel:1};
 function platz(k){if(!DU||!AC)return;const d=PLATZ[k]||(/^h\d+u$/.test(k)?.5:0);if(!d)return;const t=AC.currentTime;if(t+d<endT)return;endT=t+d;const a=DU.gain;a.cancelScheduledValues(t);a.setTargetAtTime(d>2?.25:.5,t,.05);a.setTargetAtTime(1,t+d,.35)}
 {const s0=sfx;sfx=(k,e)=>{s0(k,e);platz(k)}}
 // Runde zu Ende im 3 gegen 3 und Showdown: Sieg oder Niederlage, gleich nach der Zeitlupe (mit dem Jubel, arena_jubel.js)
 let ende=null;function schluss(){const V=typeof Wv!=='undefined'&&scene==='arena'?Wv:null;if(!V||!V.arena||V.phase!=='over'){ende=null;return}if(ende===V||MB.lupe())return;ende=V;const me=V.P[mySlot()];if(me&&V.win>=0)sfx(me.team===V.win?'sieg':'niederlage')}
 const alt0=musicTick;
 musicTick=function(){if(!AC||!MG)return alt0();laden();schluss();if(AC.state!=='running')return;
  will=MUS.on?wunsch():null;if(will&&(!P[will]||!P[will].b))lied(will);
  // Datei nicht ladbar: die erzeugte Musik springt ein
  if(will&&kaputt[will]>performance.now()&&!P[will]){if(jetzt){stopp(jetzt,.5);jetzt=null}return alt0()}
  HKL.takt();KLANG.hall();UMGEB.takt();if(MUS.cur)liedStart(null,AC.currentTime+.05);
  if(!will){if(jetzt){stopp(jetzt,.3);jetzt=null}return}
  if((!jetzt||jetzt.n!==will)&&P[will]&&P[will].b)start(will);
  else if(jetzt&&jetzt.n!==will&&!jetzt.leiser){jetzt.leiser=true;jetzt.g.gain.setTargetAtTime(.35,AC.currentTime,.3)}
  else if(jetzt&&jetzt.n===will&&jetzt.leiser){jetzt.leiser=false;jetzt.g.gain.setTargetAtTime(1,AC.currentTime,.2)}
  // Wuetender Boss: etwas schneller. SURVIVAL: auch beim Mini-Boss ein wenig (SMUS.tempo)
  if(typeof SMUS!=='undefined')SMUS.takt(jetzt&&jetzt.n,vor);
  if(jetzt&&(jetzt.n==='boss'||jetzt.n.startsWith('srv_'))){const r=jetzt.n==='boss'?MUS.heiss?1.06:1:SMUS.tempo();if(r!==jetzt.r){const t=AC.currentTime;jetzt.o=((t-jetzt.t)*jetzt.r+jetzt.o)%LIED[jetzt.n];jetzt.t=t;jetzt.r=r;jetzt.s.playbackRate.setTargetAtTime(r,t,.2)}}};
 if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('load',()=>setTimeout(laden,600));
 return{spiel,bett,laden,lied,K,LIED,da:()=>!!B,jetzt:()=>jetzt&&jetzt.n,liegt:()=>LETZT.slice()}})();
