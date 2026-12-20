// Fallen Thrones - Geraeusche und Musik
// ---------------------------------------------------------- SOUND-EFFEKTE
let AC=null,NB=null,MG=null,SG=null,UM=null;   // Musik (MG), Geraeusche (SG), Umgebung (UM)
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=10;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.16;   // nur Spitzen abfangen, sonst pumpt die Musik bei jedem Treffer
  comp.connect(AC.destination);
  MG=AC.createGain();MG.gain.value=MUS.on?.5:0;MG.connect(comp);SG=AC.createGain();SG.gain.value=.9;SG.connect(comp);UM=AC.createGain();UM.gain.value=.32;UM.connect(comp);KLANG.bau(comp);
  const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}
 if(AC&&AC.state!=='running')AC.resume()}
function noiseBuf(){if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
// ---------------------------------------------------------- RAUMKLANG: links/rechts je nach Ort und Hall je Welt
// Geraeusche laufen ueber einen von neun festen Reglern (ganz links bis ganz rechts) nach SG, von SG geht ein kleiner Teil in den Hall.
// Den Ort liefert das Ereignis selbst (e.x, e.y) oder das letzte Ereignis im selben Schritt, das einen Ort hatte (Funken, Zahl, Ring ...)
const KLANG=(()=>{const N=9,B=[],WEIT=new Set(['ult','wave','matchball','finalhit','kombi','haendler','kauf','coin','select','lvl','risiko','koenigruft','round','tick','bossauftritt','raumwechsel','thronsieg','waechter','waechtertod']);
 // Je Welt: Laenge (s), Helligkeit 0..1, Anteil. Atlantis weit und dumpf, Aschenreich trocken, Eiskrone lang und klar, Totenwald kurz und weich. Thronsaal immer gross
 const HW=[[1.3,.3,.2],[.6,.22,.12],[1.8,.75,.2],[.45,.35,.13]],THRON=[2.3,.5,.27];let conv=null,send=null,jetzt='',ox=0,oy=0,ot=-1;
 const K={ziel:null,bau(comp){if(!AC.createConvolver)return;conv=AC.createConvolver();send=AC.createGain();send.gain.value=0;SG.connect(send);send.connect(conv);conv.connect(comp);jetzt=''},
  // Welt und Raum, in denen gerade gespielt wird, oder null (Menue)
  wo(){const V=typeof Wv!=='undefined'?Wv:null;if((scene==='waves'||scene==='arena')&&V)return[V.world|0,V.arena?-1:REISE.raum(V.wave)];return scene==='fight'&&G?[G.wd|0,-1]:null},
  hall(){if(!conv)return;const o=K.wo(),k=o?o[0]+(o[1]===3?'t':''):'';if(k===jetzt)return;jetzt=k;const H=o?o[1]===3?THRON:HW[o[0]]||HW[0]:null;send.gain.setTargetAtTime(H?H[2]:0,AC.currentTime,.2);if(!H)return;
   const r=AC.sampleRate,n=Math.floor(r*H[0]),b=AC.createBuffer(2,n,r);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){const u=i/n;l+=((Math.random()*2-1)-l)*(H[1]*(1-u*.6)+.04);d[i]=l*Math.pow(1-u,2.6)*(1+(1-H[1])*1.6)}}conv.buffer=b},
  merke(e){if(e.x!=null){ox=e.x;oy=e.y;ot=tick}else if(e.p&&e.p[0]){[ox,oy]=e.p[e.p.length-1];ot=tick}},
  // Ort des letzten Ereignisses in diesem Schritt, und: dieses Geraeusch ist ueberall gleich laut zu hoeren
  letzt:()=>ot===tick?[ox,oy]:null,weit:k=>WEIT.add(k),
  // Stellt Regler und Lautstaerke fuer das naechste Geraeusch ein; zurueck kommt der Faktor fuer die Lautstaerke
  ort(k,e){K.ziel=null;if(WEIT.has(k)||!e)return 1;let x=e.x,y=e.y;if(x==null){if(ot!==tick)return 1;x=ox;y=oy}let p=0,v=1;
   if(scene==='arena'&&Wv){const me=Wv.P[mySlot()]||CAM,w=Wv.v3?K3D.view(Wv,mySlot()):0,dx=x-me.x,dy=(y==null?0:y-me.y),q=Wv.v3?K3D.toViewD(w,dx,dy*1.25):K3D.toView(w,dx,dy*1.25);p=q[0]/260;v=clamp(1.2-Math.hypot(q[0],q[1])/560,.22,1)}else p=(x-240)/270;
   p=clamp(p,-1,1)*.8;const i=Math.round((p+.8)/1.6*(N-1));if(AC.createStereoPanner){if(!B[i]){B[i]=AC.createStereoPanner();B[i].pan.value=i/(N-1)*1.6-.8;B[i].connect(SG)}K.ziel=B[i]}return v}};return K})();
// sP/sV/sK: Tonhoehe, Lautstaerke und Klangfarbe des gerade laufenden Geraeuschs. sfx() wuerfelt sie leicht, damit kein Treffer wie der vorige klingt
let sP=1,sV=1,sK=1;
function tone(fr,dur,type='square',vol=.08,slide=0,dl=0){if(!AC)return;fr*=sP;vol*=sV;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,fr*slide),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(KLANG.ziel||SG);o.start(t);o.stop(t+dur)}
function noise(dur,vol,freq,q=1,dl=0,slide=0){if(!AC)return;freq*=sK;vol*=sV;const t=AC.currentTime+dl,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type='bandpass';f.frequency.setValueAtTime(freq,t);if(slide)f.frequency.exponentialRampToValueAtTime(Math.max(40,freq*slide),t+dur);f.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(KLANG.ziel||SG);s.start(t,Math.random()*.4);s.stop(t+dur)}
// Tiefer Schlag mit schnellem Abfall: gibt schweren Treffern Gewicht
const wumms=(fr,dur,vol,dl=0)=>tone(fr,dur,'sine',vol,.38,dl);
// Fassungen je Geraeusch, nie zweimal dieselbe hintereinander
const SFXV={
 swing:[()=>noise(.12,.22,1700,.8,0,.6),()=>noise(.1,.21,2300,.9,0,.5),()=>noise(.14,.22,1300,.7,0,1.7)],
 hit:[()=>{noise(.12,.45,500);tone(120,.1,'square',.07,.5)},()=>{noise(.09,.42,720,1.2);tone(145,.09,'square',.065,.42);noise(.03,.16,2600,1)},()=>{noise(.14,.46,390);tone(104,.12,'triangle',.12,.5)},()=>{noise(.1,.44,580,.8);tone(132,.08,'sawtooth',.055,.4);noise(.05,.14,1500,1.4,.02)}],
 heavy:[()=>{noise(.25,.58,250);tone(80,.25,'sawtooth',.1,.4);wumms(118,.3,.26);noise(.04,.24,2200,.9)},()=>{noise(.3,.56,210,.8);tone(70,.28,'sawtooth',.1,.45);wumms(104,.36,.28);noise(.06,.22,1500,.8)},()=>{noise(.22,.6,310);tone(92,.2,'square',.07,.35);wumms(132,.27,.26);noise(.12,.16,900,1,.04)}],
 ko:[()=>{tone(200,.9,'sawtooth',.11,.2);noise(.6,.45,200);wumms(96,.5,.24)},()=>{tone(236,.75,'sawtooth',.1,.17);noise(.5,.45,260);wumms(84,.6,.26);noise(.25,.16,900,1,.08)},()=>{tone(170,1,'sawtooth',.11,.24);tone(255,.5,'square',.03,.2);noise(.7,.42,170);wumms(110,.45,.24)}],
 block:[()=>{tone(900,.12,'square',.05,.7);noise(.08,.3,3000,3)},()=>{tone(1080,.1,'square',.045,.75);tone(1620,.08,'sine',.03,.8);noise(.07,.28,3600,3)},()=>{tone(780,.14,'triangle',.08,.7);noise(.09,.3,2500,2.5)}],
 zap:[()=>{tone(1800,.12,'sawtooth',.03,.3);noise(.1,.2,4000,2)},()=>{tone(2300,.09,'sawtooth',.028,.25);noise(.12,.2,4800,2);tone(900,.05,'square',.02,.5,.04)}],
 dash:[()=>noise(.15,.28,1200,.6,0,.6),()=>noise(.17,.27,900,.6,0,1.9)]};
const SFXE={
 magic(){tone(300,.35,'sine',.09,3)},jump(){noise(.08,.15,900)},tick(){tone(660,.05,'square',.04)},select(){tone(440,.08,'square',.05);tone(880,.15,'square',.045)},round(){tone(110,.6,'sawtooth',.09,.8)},
 ult(){tone(110,1.2,'sawtooth',.09,.5);tone(165,1.2,'sawtooth',.06,.5);tone(220,1,'square',.04,2);noise(1,.25,400)},
 roar(){noise(.9,.55,180,.7);tone(70,.9,'sawtooth',.11,.6);tone(74,.8,'sawtooth',.06,.55,.05)},freeze(){tone(1400,.3,'sine',.05,.4);noise(.2,.2,5000,2)},
 coin(){tone(1320,.05,'square',.025);tone(1760,.08,'square',.02)},lvl(){tone(523,.12,'square',.05);tone(784,.3,'square',.04);tone(1046,.35,'triangle',.04)},
 build(){tone(330,.1,'square',.05);tone(495,.1,'square',.05);tone(660,.2,'square',.045)},wave(){tone(98,1.2,'sawtooth',.09,1.5);tone(147,1.2,'sawtooth',.06,1.5)},
 summon(){tone(165,.5,'triangle',.07,2);tone(247,.45,'sine',.05,2,.06);noise(.35,.14,700,1.2,0,2)},
 // Kampfgefuehl (loest der Kampf-Kern aus)
 combo3(){noise(.07,.3,2600,.8);noise(.26,.56,340,.8);wumms(140,.34,.3);tone(196,.16,'square',.05,.5);tone(392,.2,'triangle',.06,1.5,.03)},                  // Abschluss der Schlagfolge
 charge(){tone(110,.55,'sawtooth',.035,2.6);tone(220,.55,'sine',.06,2.6);noise(.5,.1,500,2,0,4)},                                                           // Laden beginnt
 chargehit(){noise(.05,.4,2400,.7);noise(.42,.66,190,.7);wumms(150,.55,.36);tone(62,.45,'sawtooth',.12,.5);tone(440,.14,'square',.04,.3);noise(.3,.14,1100,1,.07)}, // aufgeladener Treffer
 perfect(){noise(.22,.2,1600,.7,0,3);tone(1175,.5,'sine',.07);tone(1760,.6,'sine',.055,0,.05);tone(2349,.45,'triangle',.02,0,.1)},                           // perfektes Ausweichen
 stagger(){noise(.06,.36,3200,1.6);tone(620,.16,'square',.05,.35);tone(310,.3,'sawtooth',.05,.4,.05);wumms(100,.25,.2)},                                    // Gegner unterbrochen
 matchball(){for(const[f,d]of[[294,0],[294,.16],[440,.32]]){tone(f,.28,'sawtooth',.07,0,d);tone(f*1.5,.26,'square',.035,0,d);wumms(110,.22,.22,d)}tone(587,.8,'sawtooth',.06,0,.48);tone(880,.8,'square',.03,0,.48);noise(.8,.2,500,.7,.48)},
 finalhit(){noise(.08,.5,2600,.6);noise(1.3,.6,150,.6,.02);wumms(170,.9,.42);wumms(82,1.5,.3,.12);tone(55,1.4,'sawtooth',.12,.6);tone(880,1.1,'sine',.05,.5,.06);tone(587,1.4,'triangle',.06,.5,.1)},
 // Wellen
 mheal(){tone(523,.22,'sine',.05,1.5);tone(659,.28,'sine',.04,1.5,.07)},                                                                                  // Heiler staerkt andere
 kauf(){tone(1320,.06,'square',.03);tone(1760,.07,'square',.03,0,.05);tone(2093,.16,'square',.025,0,.1);noise(.06,.12,5000,3)},
 haendler(){for(const[f,d]of[[784,0],[988,.14],[1175,.28],[988,.42],[1568,.56]])tone(f,.4,'triangle',.06,0,d)},
 kombi(){for(const[f,d]of[[392,0],[523,.07],[659,.14],[784,.21],[1046,.3]]){tone(f,.35,'square',.035,0,d);tone(f*2,.4,'sine',.03,0,d)}wumms(130,.5,.26,.3);noise(.7,.16,3000,.7,.3)},
 koenigruft(){const w=Wv&&Wv.world||0,f=[98,82,110,73][w];tone(f,.34,'sawtooth',.07,.8);tone(f*.75,.42,'triangle',.1,.7,.1);noise(.3,.06,220,.6)},
 risiko(){tone(147,.7,'sawtooth',.07,.7);tone(208,.7,'sawtooth',.05,.7,.08);wumms(90,.6,.24);noise(.5,.2,300,.7)},
 // Tuerme, Tode, Waechter
 herz(){wumms(66,.15,.2);wumms(54,.2,.15,.17)},bogen(){WART.bogen.s(1)},moerser(){wumms(105,.3,.3);noise(.2,.4,260,.7);noise(.25,.1,900,1,.05,.4)},
 toteis(){for(const[f,d]of[[2600,0],[3400,.03],[2100,.07],[4200,.1]])tone(f,.14,'triangle',.022,.7,d);noise(.1,.26,5200,1.4);noise(.2,.12,3000,2,.06,.6)},totglut(){noise(.5,.22,900,.6,0,.25);noise(.25,.1,3600,1.2,.08,.5);tone(140,.4,'sawtooth',.025,.4)},
 totblitz(){noise(.16,.2,4600,2,0,.5);tone(1700,.16,'sawtooth',.022,.2);noise(.1,.12,6000,3,.1)},totgift(){for(let i=0;i<3;i++)tone(260+i*70,.12,'sine',.05,1.9,i*.07);noise(.3,.14,420,1.2,0,.5)},totwucht(){noise(.22,.2,700,.7,0,1.8);wumms(95,.2,.16,.2)},
 waechter(){tone(73,1.6,'sawtooth',.1,1.3);tone(110,1.6,'sawtooth',.06,1.3,.05);noise(1.1,.4,170,.7);for(const d of[0,.3,.6])wumms(80,.35,.3,d)},waechtertod(){wumms(120,1,.4);noise(1,.5,180,.6);for(const[f,d]of[[392,.15],[494,.3],[587,.45],[784,.6]])tone(f,.7,'triangle',.06,0,d)},
 // Reise (loest der Wellen-Modus aus). bossauftritt rund 2,6 s, raumwechsel: Tor zu (Schlag bei 0,5 s) und wieder auf (ab 1,7 s), thronsieg rund 5 s
 bossauftritt(){for(const[d,v]of[[0,.4],[.55,.44],[1.1,.5]]){wumms(74,.7,v,d);noise(.3,.3,130,.7,d)}for(const f of[55,58.3,82.4])tone(f,2.5,'sawtooth',.055,1.06,.1);tone(155.6,1.5,'square',.028,.94,1.1);tone(220,1.5,'sawtooth',.03,.94,1.1);noise(1.5,.45,210,.6,1.15,.6);noise(1,.12,2400,.8,.1,3)},
 raumwechsel(){noise(.55,.42,190,.8,0,1.5);tone(47,.5,'sawtooth',.07,1.2);wumms(92,.6,.46,.52);noise(.18,.4,700,.8,.52);tone(196,1,'sine',.04,0,.6);tone(294,1,'sine',.028,0,.6);noise(.7,.34,170,.8,1.7,1.7);tone(44,.6,'sawtooth',.06,1.3,1.7)},
 thronsieg(){const A=(L,d,l,v)=>{for(const m of L){const f=440*Math.pow(2,(m-69)/12);tone(f,l,'sawtooth',v,0,d);tone(f*1.004,l,'sawtooth',v*.7,0,d);tone(f*2,l*.8,'triangle',v*.5,0,d)}};A([50,57,62],0,.35,.045);A([50,57,62],.3,.2,.045);A([55,59,62,67],.5,.8,.042);A([57,61,64,69],1.2,.8,.042);A([50,57,62,66,74],2,3,.045);
  for(const d of[0,.3,.5,1.2,2])wumms(98,.5,.36,d);noise(2.4,.2,5200,.6,2);for(const[m,d]of[[86,2.2],[90,2.45],[93,2.7],[98,2.95]])tone(440*Math.pow(2,(m-69)/12),1.6,'sine',.035,0,d)}};
// ---------------------------------------------------------- WAFFEN: Schwung und Treffer je Waffenart, Tonhoehe p je Held. st 0 leicht, 1 schwer, 2 Abschluss der Schlagfolge
const WART={
 klinge:{s:(p,g)=>{noise(.13*g,.2,2500*p/g,1.2,0,.5);tone(3100*p,.06,'sine',.007,.8,.02)},h:(p,g)=>{noise(.03,.2,5200*p,1);noise(.1*g,.34,1500*p,1,.005);tone(2100*p,.13,'triangle',.022,.8);tone(128/g,.1*g,'square',.05,.5)}},
 axt:{s:(p,g)=>{noise(.18*g,.25,880*p/g,.7,0,.5);noise(.05,.08,2600*p,1,.06)},h:(p,g)=>{noise(.025,.28,2500*p,.9);noise(.1*g,.42,680*p,.9);wumms(112*p/g,.17*g,.22);tone(330*p,.05,'sawtooth',.03,.4)}},
 hammer:{s:(p,g)=>{noise(.25*g,.27,400*p/g,.7,0,1.9);tone(74*p,.2*g,'sine',.05,1.4)},h:(p,g)=>{wumms(88*p/g,.3*g,.33);noise(.17*g,.42,240*p,.8);tone(165*p,.1,'square',.035,.4);noise(.03,.15,1700,1)}},
 dolch:{s:p=>{noise(.06,.17,4100*p,1.3,0,.6);noise(.06,.13,4900*p,1.4,.045,.6)},h:(p,g)=>{noise(.03,.34,3700*p,1.2);noise(.05*g,.24,1400*p,1,.02);tone(190*p/g,.06*g,'square',.05,.45)}},
 speer:{s:(p,g)=>{noise(.12*g,.21,1500*p/g,1.5,0,2);tone(520*p,.07,'sine',.012,1.5)},h:(p,g)=>{noise(.05,.38,1900*p,1.6);noise(.09*g,.22,620*p,1,.015);wumms(150*p/g,.12*g,.18)}},
 sense:{s:(p,g)=>{noise(.26*g,.21,1100*p/g,.9,0,2.4);tone(1500*p,.16,'sine',.008,1.3,.05)},h:(p,g)=>{noise(.15*g,.34,2100*p,1,0,.4);tone(1350*p,.22,'triangle',.02,.6);tone(118/g,.12*g,'square',.05,.5)}},
 stab:{s:(p,g)=>{noise(.17*g,.2,680*p/g,1,0,1.6);tone(250*p,.1,'sine',.03,1.4)},h:(p,g)=>{tone(430*p/g,.07,'triangle',.13,.6);tone(655*p,.045,'sine',.06,.7);noise(.06,.26,900*p,1);wumms(130/g,.12*g,.14)}},
 faust:{s:(p,g)=>{noise(.1*g,.2,560*p/g,.6,0,.7);noise(.06,.07,5200,3,.03)},h:(p,g)=>{wumms(122*p/g,.13*g,.3);noise(.07*g,.32,480*p,.8);noise(.09,.14,5200,3,.01);tone(1500*p,.06,'sawtooth',.014,.3,.01)}},
 bogen:{s:p=>{tone(210*p,.09,'triangle',.07,.55);noise(.16,.1,2600*p,1.4,.01,.5)},h:p=>{noise(.04,.28,2100*p,1.4);tone(300*p,.05,'triangle',.06,.5)}}};
// Waffe je Held, Platz wie in CHARS
const WHELD=[['klinge',.92],['hammer',.86],['axt',.84],['dolch',1],['speer',1],['sense',.84],['klinge',1.22],['sense',1.2],['faust',1],['stab',1],['klinge',1.42],['axt',1.12]];
const waffe=(ci,teil,st)=>{const w=(HKL.an()&&HKL.WA[ci])||WHELD[ci]||WHELD[0],a=WART[w[0]];a[teil](w[1],st===1?1.45:st===2?1.2:1)};
const SFXW={swing:.14,hit:.13,heavy:.1,ko:.1,block:.09,zap:.14,dash:.1,coin:.05,combo3:.05,chargehit:.05,stagger:.07,freeze:.08,jump:.1,roar:.1,magic:.07}; // wie stark gewuerfelt wird
const SFXL={bogen:70,moerser:120,toteis:70,totglut:70,totblitz:70,totgift:70,totwucht:60,herz:250,hit:30,heavy:45,swing:30,coin:45,zap:40,block:40,mheal:120};                                                     // Mindestabstand in ms: viele Treffer auf einmal werden kein Brei
const SFXI=new Set(['ko','ult','combo3','charge','chargehit','perfect','stagger','matchball','finalhit','kombi','haendler','bossauftritt','raumwechsel','thronsieg','waechter','waechtertod']); // kommen immer durch
let sfxCount=0;const sfxT={},sfxA={};
// ---------------------------------------------------------- HELDENKLANG (192): im 3 gegen 3 klingt jede Attacke nach ihrem Helden
// Die Kampfregeln melden nur allgemeine Geraeusche (magic, zap, dash, heavy, ult ...). HKL haelt sie einen Moment fest, sieht an Haltung und Geschossen
// nach, wer gerade was macht, und spielt dann den Klang dieses Helden STATT des allgemeinen. Haltung und Geschosse hat auch der Online-Gast.
// Teile: b Ausholen Spezial, s Ausloesen Spezial, t Einschlag Spezial, l Schuss oder Wurf, e Einschlag davon, k Blitzsprung, v Ausholen Ultimate, u Ultimate, j Sprung, h Einschlag Ultimate
const HKT={
 // Morvak: Stahl, Schild und Ordensglocke
 0:{b(){tone(147,.3,'sawtooth',.04,1.35);tone(920,.14,'triangle',.03,.8);noise(.14,.16,2400,2)},s(){noise(.32,.2,520,.7,0,1.8);for(const d of[0,.09,.18]){noise(.05,.16,2900,2.4,d);wumms(120,.1,.12,d)}},
  v(){tone(294,.4,'triangle',.05,1.5);tone(440,.4,'sine',.04,1.5,.04);noise(.3,.08,3400,2,0,1.8)},u(){for(const[q,d]of[[147,0],[220,.05],[294,.1],[440,.16]])tone(q,1.1,'triangle',.05,0,d);tone(1760,1.2,'sine',.018,0,.2);noise(.8,.14,900,.7,.1,2.4)},
  h(){noise(.05,.4,3400,1);tone(1180,.7,'triangle',.04,.96);tone(1770,.5,'sine',.02,.97,.01);wumms(110,.5,.34);noise(.4,.44,220,.7,.01)}},
 // Brakk: Stein und Amboss
 1:{b(){tone(82,.32,'sawtooth',.06,1.4);noise(.28,.2,300,.8,0,2)},t(){wumms(96,.2,.26);noise(.16,.34,260,.8);noise(.05,.2,1500,1,.015)},v(){tone(65,.45,'sawtooth',.07,1.5);noise(.4,.18,240,.8,0,2.2)},
  u(){tone(73,1,'sawtooth',.08,.7);tone(110,.9,'square',.03,.6);noise(.9,.26,260,.7);tone(660,.3,'triangle',.03,.9,.05)},j(){noise(.42,.26,360,.6,0,2.6)},
  h(){wumms(92,.8,.4);wumms(60,.9,.26,.08);noise(.6,.5,160,.6);for(const d of[.1,.2,.32])noise(.06,.16,900-d*900,1.2,d);noise(.04,.24,2100,1)}},
 // Vorgath: Knurren und Blut
 2:{b(){tone(98,.3,'sawtooth',.06,.8);tone(103,.3,'sawtooth',.04,.78);noise(.22,.16,380,1)},s(){noise(.34,.26,480,.6,0,2.2);tone(110,.28,'sawtooth',.04,1.5)},t(){noise(.04,.28,2300,.9);noise(.2,.44,420,.8);wumms(100,.28,.28)},
  v(){tone(87,.4,'sawtooth',.06,1.3);tone(92,.4,'sawtooth',.04,1.3);noise(.35,.14,300,1)},u(){noise(.85,.4,240,.9,0,.7);tone(82,.9,'sawtooth',.08,.62);tone(88,.85,'sawtooth',.06,.6,.02);tone(165,.5,'square',.03,.6)},
  h(){wumms(104,.4,.36);noise(.3,.46,320,.8);tone(140,.3,'sawtooth',.05,.45)}},
 // Kael: Fluestern im Schatten
 3:{b(){noise(.2,.14,1800,2.2,0,.35);tone(520,.2,'sine',.03,.4)},s(){noise(.16,.22,700,1.4,0,4);tone(240,.14,'triangle',.05,2.4);noise(.05,.16,4600,1.6,.12)},
  v(){noise(.4,.14,900,2,0,3.4);tone(196,.4,'triangle',.04,.6)},u(){tone(156,.9,'triangle',.07,.5);tone(233,.8,'sine',.05,.5,.04);noise(.7,.2,2600,1.6,0,.2);for(let i=0;i<4;i++)noise(.05,.16,3600+i*500,1.5,.08+i*.06,.6)},j(){noise(.07,.26,4300,1.3,0,.45);noise(.1,.14,1100,1.6,0,2.4);tone(2500,.06,'sine',.012,.8)}},
 // Ulric: Speer, Eis und Wolf
 4:{l(){noise(.14,.2,1300,1.6,0,2.2);tone(330,.1,'triangle',.05,.6);tone(1250,.12,'sine',.01,1.3,.02)},b(){tone(1660,.24,'sine',.024,1.25);tone(2490,.2,'sine',.014,1.2,.05);noise(.2,.1,5200,2)},
  s(){noise(.18,.2,2400,1.6,0,2);for(const[q,d]of[[2090,0],[2790,.03],[3520,.07]])tone(q,.22,'triangle',.018,.75,d);tone(200,.12,'triangle',.05,.6)},v(){tone(220,.5,'sine',.05,1.5);noise(.4,.1,4200,1.6,0,.6)},
  u(){tone(290,.35,'sine',.07,1.75);tone(505,.8,'sine',.07,.72,.3);tone(217,.35,'sine',.04,1.75,.12);tone(380,.8,'sine',.04,.74,.42);noise(.9,.12,1500,1,.1,.6);wumms(90,.4,.2)}},
 // Malachar: Knochen und Geister
 5:{l(){noise(.18,.17,900,1.4,0,1.9);for(const d of[0,.05])tone(760,.05,'triangle',.04,.7,d)},e(){for(const[q,d]of[[820,0],[610,.03],[930,.06],[540,.1]])tone(q,.05,'triangle',.06,.75,d);noise(.16,.28,520,.9);wumms(105,.18,.18)},
  b(){tone(196,.34,'sine',.05,.75);tone(185,.34,'triangle',.03,.75);for(let i=0;i<5;i++)tone(480+i*70,.05,'triangle',.04,.8,.1+i*.055);noise(.4,.1,300,.9,.05,1.8)},
  v(){tone(233,.45,'sine',.045,.7);tone(247,.45,'sine',.035,.7,.03);noise(.4,.1,600,2,0,2.4)},u(){for(const[q,d]of[[131,0],[139,.02],[196,.1],[311,.18]])tone(q,1.15,'sine',.055,.8,d);noise(1,.18,480,2,0,2.2);wumms(80,.5,.22)},
  h(){noise(.26,.4,300,.8);wumms(98,.4,.3);for(const[q,d]of[[700,0],[520,.04],[860,.08]])tone(q,.07,'triangle',.05,.6,d);tone(156,.5,'sine',.05,.6,.03)}},
 // Lyra: singende Klingen und Blut
 6:{b(){tone(1480,.18,'sine',.02,1.3);tone(1975,.2,'sine',.014,1.25,.05);noise(.16,.14,3800,1.4,0,1.6)},s(){for(let i=0;i<4;i++)noise(.09,.2,2300+(i%2)*900,1.3,i*.075,i%2?.6:1.7);tone(330,.34,'triangle',.04,.6)},
  v(){tone(740,.4,'sine',.03,1.4);tone(1110,.4,'sine',.02,1.4,.04);noise(.34,.12,3000,1.6,0,2)},u(){noise(.6,.28,1500,1,0,2.4);tone(185,.9,'sawtooth',.05,.6);for(const[q,d]of[[1318,.04],[1568,.1],[2637,.14]])tone(q,.9,'sine',.02,.97,d);wumms(100,.35,.2)}},
 // Seraphine: Glocken, Federn und Licht
 7:{l(){noise(.15,.14,2600,1,0,1.8);for(const[q,d]of[[1047,0],[1319,.03],[1568,.06]])tone(q,.16,'sine',.024,0,d)},b(){for(const[q,d]of[[784,0],[988,.06],[1175,.12]])tone(q,.36,'sine',.028,0,d);noise(.24,.08,4200,1.2,0,1.6)},
  t(){tone(523,.5,'triangle',.05);tone(784,.55,'sine',.045,0,.02);tone(1568,.6,'sine',.018,0,.05);noise(.35,.16,3200,.8,0,.5)},v(){for(const[q,d]of[[523,0],[659,.07],[784,.14]])tone(q,.4,'sine',.034,0,d);noise(.35,.09,2400,1,0,2)},
  u(){for(const[q,d]of[[262,0],[392,.04],[523,.08],[659,.14],[1047,.22]]){tone(q,1.15,'triangle',.036,0,d);tone(q*1.006,1.1,'sine',.03,0,d)}noise(.9,.14,3600,.8,.06,.5)},h(){wumms(120,.35,.26);noise(.28,.3,1500,.7,0,.4);tone(784,.4,'triangle',.045,0,.01);tone(1568,.45,'sine',.02,0,.02)}},
 // Voltar: Strom und Donner
 8:{l(){tone(1500,.1,'sawtooth',.026,.22);noise(.1,.2,3600,1.8,0,.5);wumms(130,.12,.16);tone(740,.04,'square',.02,.5,.04)},b(){tone(110,.32,'sawtooth',.04,3);noise(.3,.1,5000,3,0,1.4);for(const d of[.06,.14,.2])noise(.025,.14,6200,3,d)},
  s(){tone(220,.42,'sawtooth',.035,1.8);tone(227,.42,'sawtooth',.03,1.7);noise(.3,.18,2600,1.6,0,.6);wumms(120,.25,.2)},k(){tone(2100,.09,'sawtooth',.026,.3);noise(.08,.22,5200,2);noise(.12,.12,1400,1,.02,.5)},
  v(){tone(73,.45,'sawtooth',.05,2.4);noise(.4,.12,3000,2,0,2)},u(){noise(1.1,.4,150,.7,0,.7);noise(.5,.24,420,.8,.12,.5);wumms(70,1,.3);tone(98,.9,'sawtooth',.04,.6);for(const d of[0,.1,.26])noise(.04,.18,5600,2.4,d)},
  h(){noise(.05,.3,5400,1.2);noise(.22,.26,1700,.9,.01,.3);tone(1900,.14,'sawtooth',.024,.15);wumms(110,.3,.2,.01)}},
 // Sylva: Holz, Wurzeln und Keime
 9:{l(){tone(260,.09,'sine',.09,1.9);tone(520,.05,'triangle',.03,.7,.04);noise(.13,.12,1100,1.4,0,1.8)},e(){tone(180,.12,'sine',.1,2.2);noise(.18,.34,620,.9,0,1.6);wumms(112,.2,.2);for(const d of[.04,.09])tone(900,.04,'triangle',.03,1.4,d)},
  b(){tone(165,.3,'triangle',.06,1.5);noise(.26,.14,520,3,0,1.8)},s(){for(let i=0;i<4;i++)noise(.07,.2,380+i*110,4,i*.07,1.5);tone(123,.4,'triangle',.06,1.6);noise(.35,.08,2400,1.2,.05)},
  t(){noise(.04,.3,1700,1.8);noise(.2,.4,360,1,.01);wumms(98,.26,.26);tone(220,.16,'triangle',.05,.5)},v(){tone(98,.45,'triangle',.07,1.5);for(let i=0;i<3;i++)noise(.08,.14,420+i*90,4,i*.1,1.4)},
  u(){tone(82,1.1,'triangle',.1,1.3);tone(123,1,'sine',.06,1.3,.06);for(let i=0;i<7;i++)noise(.1,.2,260+(i*137)%400,4.5,i*.11,1.5);noise(.9,.16,200,.8)},h(){wumms(88,.6,.36);noise(.4,.46,260,.8);for(const d of[.03,.09,.16])noise(.05,.24,1500-d*3000,2.4,d)}},
 // Zephira: Wind und Floete
 10:{b(){noise(.28,.16,1200,1.2,0,2.4);tone(880,.2,'sine',.024,1.35)},s(){noise(.4,.28,760,.8,0,2.6);noise(.3,.12,3000,1.2,.04,.6);tone(587,.26,'sine',.03,1.5)},
  v(){noise(.42,.16,700,1.4,0,3);tone(587,.4,'sine',.035,1.5)},u(){noise(1,.3,520,.9,0,3);noise(.8,.2,1600,1.6,.1,.5);for(const[q,d]of[[587,0],[880,.08],[1175,.16]])tone(q,.7,'sine',.034,1.12,d);wumms(105,.35,.18)}},
 // Ogruk: Schnauben, Hufe und Trommelbauch
 11:{b(){noise(.12,.26,420,1.2,0,.6);noise(.14,.22,360,1.2,.13,.5);tone(92,.2,'sawtooth',.04,.7)},s(){for(let i=0;i<5;i++)wumms(108-(i%2)*18,.1,.22,i*.075);noise(.4,.22,300,.8);tone(116,.4,'sawtooth',.05,1.25)},
  v(){for(const d of[0,.14])wumms(100,.16,.26,d);tone(78,.4,'sawtooth',.05,1.3)},u(){tone(104,.95,'sawtooth',.09,.55);tone(109,.9,'sawtooth',.06,.55,.02);noise(.9,.34,320,1.1,0,.6);for(const d of[0,.16,.32])wumms(86,.22,.24,d)},
  h(){wumms(84,.6,.38);noise(.45,.48,190,.7);noise(.06,.2,1300,1,.02);wumms(64,.5,.22,.1)}}};
const HKL=(()=>{const Q=[],Z={},GEN=new Set(['magic','zap','bogen','freeze','summon','dash','heavy','ult']);let frei=false,V0=null;
 const an=()=>scene==='arena'&&typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena;
 // Wer macht gerade was: Wechsel der Haltung seit dem letzten Blick. vor = Haltung davor (Sturmlauf: erst special, dann dash)
 function schau(){if(V0!==Wv){V0=Wv;for(const k in Z)delete Z[k]}for(const p of Wv.P){if(!p)continue;const z=Z[p.slot]||(Z[p.slot]={act:'',vor:'',at:0,t:-99});if(p.act!==z.act||p.at<z.at){if(p.act!==z.act)z.vor=z.act;z.act=p.act;z.t=tick;z.neu=true}z.at=p.at}}
 const weg=(a,o)=>Math.hypot(a.x-o[0],a.y-o[1]);
 // Der passende Held: erfuellt f und steht am naechsten am Ort des Ereignisses (hoechstens r weit weg)
 function held(o,r,f){let b=null,bd=o?r:1e9;for(const p of Wv.P){if(!p||p.gone||!Z[p.slot]||!f(p,Z[p.slot]))continue;const d=o?weg(p,o):0;if(d<bd){bd=d;b=p}}return b}
 const ding=(o,r,f)=>{let b=null,bd=r;for(const q of Wv.proj||[]){if(!f(q))continue;const d=o?weg(q,o):0;if(d<bd){bd=d;b=q}}return b};
 const jung=z=>z.neu&&tick-z.t<=4,EIN={a_spalt:[1,'t'],a_riss:[1,'t'],a_wurz:[9,'t'],a_samen:[9,'e'],a_knochen:[5,'e'],a_wirbel:[2,'t']};
 // Allgemeines Geraeusch k am Ort o -> [Held, Teil, wo] oder null (dann bleibt es beim allgemeinen)
 function wer(k,o){let p,q;const J=(p,t)=>{if(!p)return null;Z[p.slot].neu=false;return[p.ci,t,p]};
  if(k==='heavy'){if(!o)return null;q=ding(o,16,q=>q.t.startsWith('u_')&&q.t!=='u_blut'||EIN[q.t]);if(q){const E=EIN[q.t],w=Wv.P[q.o];return E?[E[0],E[1],q]:w?[w.ci,'h',q]:null}p=held(o,16,p=>p.ci===2&&(p.br>0||p.act==='ult'));return p?[2,'h',p]:null}
  if(k==='ult'){p=held(o,40,(p,z)=>p.act==='ult'||p.act==='dash'&&z.vor==='ult');return p&&[p.ci,'u',p]}
  if(k==='magic'){q=o&&ding(o,10,q=>q.t==='a_siegel'&&q.age>=20);if(q)return[7,'t',q];p=held(null,0,(p,z)=>p.act==='special'&&jung(z));if(p)return J(p,'b');p=held(null,0,(p,z)=>p.act==='ult'&&jung(z));if(p)return J(p,'v');p=held(null,0,p=>p.ci===7&&p.act==='light');return p&&[7,'l',p]}
  if(k==='zap'){q=o&&ding(o,16,q=>q.t==='u_blitz');if(q)return[8,'h',q];q=ding(null,1,q=>q.t==='a_blitz'&&q.age<=6);if(q)return[8,'l',q];q=ding(null,1,q=>q.t==='a_kugel'&&q.age<=6);if(q)return[8,'s',q];q=ding(null,1,q=>q.t==='a_kugel');return q&&[8,'k',q]}
  if(k==='bogen'){p=held(o,16,p=>p.ci===4||p.ci===5||p.ci===9);return p&&[p.ci,'l',p]}
  if(k==='freeze'||k==='summon'){p=held(null,0,p=>p.act==='special'&&(k==='freeze'?p.ci===4:p.ci===9));return p&&[p.ci,'s',p]}
  if(k==='dash'){p=held(o,16,(p,z)=>p.act==='dash'&&p.luft&&(p.ci===1||p.ci===2||p.ci===3));if(p)return[p.ci,p.ci===2||p.ci===3&&Z[p.slot].vor==='special'?'s':'j',p];
   p=held(null,0,(p,z)=>p.act==='dash'&&z.vor==='special'&&jung(z)&&(p.ci===0||p.ci===6||p.ci===11));if(p)return J(p,'s');q=ding(null,1,q=>q.t==='a_wind'&&q.age<=6);return q?[10,'s',q]:null}return null}
 return{an,WA:{6:['klinge',1.3],7:['speer',1.2],10:['sense',1.5]},
  // true = festgehalten, wird gleich als Heldenklang oder allgemein gespielt
  nimm(k,e){if(frei||!GEN.has(k)||!an()||e&&e.w!=null)return false;if(Q.length<24)Q.push([k,e&&e.x!=null?[e.x,e.y]:KLANG.letzt()]);return true},
  // Nach jedem Bild: Haltungen ansehen, Festgehaltenes spielen
  takt(){if(!an()){Q.length=0;return}schau();if(!Q.length)return;frei=true;try{for(const[k,o]of Q.splice(0)){let w=null;try{w=wer(k,o)}catch(e){}const n=w&&'h'+w[0]+w[1];if(n&&SFXE[n])sfx(n,{x:w[2].x,y:w[2].y});else sfx(k,o?{x:o[0],y:o[1]}:undefined)}}finally{frei=false}}}})();
// Lautstaerke je Heldenklang: gemessen und so eingestellt, dass keiner lauter ist als das allgemeine Geraeusch, das er ersetzt
const HKV={h0b:1.6,h0s:.43,h0u:.94,h0h:.58,h1b:1.49,h1v:1.15,h1h:.34,h2b:1.15,h2s:.89,h2t:.94,h2h:.63,h3b:2,h3v:1.63,h3u:.94,h3j:.96,h4l:.94,h4b:1.55,h4u:.57,h5e:1.6,h5b:.85,h5v:1.15,h5u:.45,h5h:.73,h6b:1.44,h6s:.63,h6v:1.15,h6u:.54,h7l:1.35,h7t:.69,h7u:.67,h7h:.87,
 h8l:.42,h8b:1.39,h8s:.23,h8k:.88,h8u:.29,h8h:.2,h9l:.74,h9e:1.29,h9b:1.52,h9s:1.15,h9u:.82,h9h:.51,h10b:1.73,h10s:.62,h10v:1.49,h10u:.63,h11b:2,h11s:.18,h11v:.31,h11u:.43,h11h:.46};
for(const ci in HKT)for(const t in HKT[ci]){const n='h'+ci+t,f=HKT[ci][t];SFXE[n]=()=>{const v=sV;sV*=HKV[n]??1;try{f()}finally{sV=v}};SFXW[n]=.06;if(t==='u'){SFXI.add(n);KLANG.weit(n)}if(t==='t'||t==='e'||t==='h')SFXL[n]=45}
if(typeof requestAnimationFrame==='function')(function bild(){requestAnimationFrame(bild);if(AC)HKL.takt()})();
// e: Ereignis mit x,y (Ort), w (Held, dessen Waffe klingt), h (0 leicht, 1 schwer, 2 Abschluss)
function sfx(k,e){const V=SFXV[k],E=SFXE[k];if(!AC||!(V||E)||HKL.nimm(k,e)||(sfxCount>6&&!SFXI.has(k)))return;const t=performance.now();if(t-(sfxT[k]||-1e4)<(SFXL[k]||0))return;sfxT[k]=t;sfxCount++;
 const w=SFXW[k]||0;sP=1+(Math.random()*2-1)*w;sK=1+(Math.random()*2-1)*w*1.6;sV=(1-Math.random()*w)*KLANG.ort(k,e);const wf=e&&e.w!=null;
 try{if(wf&&k==='swing')waffe(e.w,'s',e.h);else if(wf&&k==='hit')waffe(e.w,'h',0);else if(V){let i=Math.random()*V.length|0;if(i===sfxA[k])i=(i+1)%V.length;sfxA[k]=i;V[i]()}else E();
  // Schwere Treffer: der gemeinsame tiefe Schlag bleibt, darueber liegt der Klang der Waffe
  if(wf&&(k==='heavy'||k==='combo3'||k==='chargehit')){sV*=.8;waffe(e.w,'h',k==='combo3'?2:1)}}finally{sP=sV=sK=1;KLANG.ziel=null}}

// ---------------------------------------------------------- MUSIK (prozedural)
const MUS={on:store.get('davud_music')!=='0',want:'menu',cur:null,next:0,step:0,heiss:false};let LIEDB=null;
// Faerbung der Kampfmusik je Welt: tr Tonhoehe in Halbtoenen, ton verschobene Stufen (Grundton D = 2), art Klangfarben, hell Filter, tr_ Trommeln, tempo, extra zusaetzliche Stimme
let FB=null;const FARBE=[
 // Atlantis: weich und fliessend, Glockentoene wie unter Wasser
 {tr:0,ton:{},art:{square:'triangle'},hell:.8,tr_:{hat:.55,snare:.8},tempo:.97,extra(s,t,d,ch){const k=s%16;if(k%4===2){const n=ch[(s>>2)%3]+24;mNote(n,t,d*7,'sine',.026,4000,.01);mNote(n,t+d*3,d*6,'sine',.011,3000,.01)}}},
 // Aschenreich: phrygisch (tiefe zweite Stufe), schwere Trommeln, Schlaege auf den Amboss
 {tr:-2,ton:{4:-1},art:{triangle:'sawtooth'},hell:.85,tr_:{taiko:1.3,hat:.6},tempo:1,extra(s,t,d,ch){const k=s%16;if(k===4||k===12){mNote(88,t,d*1.6,'square',.012,6000,.002);mNote(93,t,d*1.2,'triangle',.02,7000,.002)}if(k===0)mNote(ch[0]-24,t,d*15,'sawtooth',.03,260,.1)}},
 // Eiskrone: hoeher und klar, glaeserne Laeufe, wenig Trommel
 {tr:3,ton:{},art:{sawtooth:'triangle'},hell:1.35,tr_:{taiko:.72,snare:.6,hat:1.2},tempo:1.02,extra(s,t,d,ch){const k=s%16;if(k%2===0){const n=ch[[0,1,2,1,2,0,1,2][k/2]]+(k>8?36:24);mNote(n,t,d*2.6,'sine',.02,7000,.003)}}},
 // Totenwald: dorisch, hoelzernes Klopfen, liegender Ton mit leiser Reibung
 {tr:-3,ton:{10:1},art:{square:'sawtooth'},hell:.65,tr_:{snare:.55,hat:.4},tempo:.95,extra(s,t,d,ch){const k=s%16;if([1,4,7,10,13].includes(k))mNote(74+(k%3)*5,t,d*.5,'triangle',.034,2600,.002);if(s%32===0){mNote(38,t,d*31,'sine',.05,400,.6);mNote(45,t,d*31,'triangle',.022,600,.8,14)}}}];
// Raeume im Wellen-Modus: Raum 2 dunkler, Raum 3 draengender, Raum 4 ist der Thronsaal mit Orgel und Glocke
const THRONFB=FARBE.map(f=>Object.assign({},f,{tempo:f.tempo*.94,hell:f.hell*1.1,tr_:Object.assign({},f.tr_,{taiko:1.35,hat:.35}),extra(s,t,d,ch){const k=s%16;if(k===0)for(const n of ch)for(const o of[0,12]){mNote(n+o,t,d*15.5,'square',.0085,900,.25);mNote(n+o,t,d*15.5,'sine',.02,1400,.2)}if(k===0)mNote(ch[0]-24,t,d*15.5,'triangle',.075,300,.1);if(s%64===0){mNote(62,t,d*26,'sine',.06,3000,.005);mNote(69.2,t,d*20,'sine',.028,3000,.005);mNote(78.3,t,d*12,'sine',.014,4000,.005)}if(s%32===24)f.extra(2,t,d,ch)}}));
const RAUMFB=[{h:1,v:1},{h:.8,v:.97},{h:1.12,v:1.04}],fbS={};
function faerbung(){const o=KLANG.wo();if(!o)return null;const[w,r]=o;if(r===3)return THRONFB[w];if(r<1)return FARBE[w];const k=w*4+r;return fbS[k]||(fbS[k]=Object.assign({},FARBE[w],{hell:FARBE[w].hell*RAUMFB[r].h,tempo:FARBE[w].tempo*RAUMFB[r].v}))}
const mf=m=>440*Math.pow(2,(m-69)/12);
function mNote(m,t,dur,type,vol,cut=2000,att=.01,det=0){if(FB){const c=((m%12)+12)%12;m+=(FB.ton[c]||0)+FB.tr;type=FB.art[type]||type;cut*=FB.hell}const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type=type;o.frequency.value=mf(m);o.detune.value=det;
 f.type='lowpass';f.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,att+.02));o.connect(f).connect(g).connect(LIEDB||MG);o.start(t);o.stop(t+dur+.05)}
function mDrum(t,kind,vol){if(FB)vol*=FB.tr_[kind]??1;
 if(kind==='taiko'){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.3);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(g).connect(LIEDB||MG);o.start(t);o.stop(t+.45)}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type=kind==='hat'?'highpass':kind==='snare'?'bandpass':'lowpass';f.frequency.value=kind==='hat'?7000:kind==='snare'?1800:300;
 const d=kind==='hat'?.05:kind==='snare'?.18:.3;g.gain.setValueAtTime(vol*(kind==='hat'?.3:kind==='snare'?.55:.5),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(LIEDB||MG);s.start(t);s.stop(t+d+.02)}
const TR={
 menu:{bpm:72,ch:[[50,53,57],[46,50,53],[48,53,57],[48,52,55],[50,55,58],[50,53,58],[50,53,57],[49,52,57]],
  mel:[69,72,74,72,70,69,65,0,69,72,77,76,74,72,0,67,70,69,67,70,72,74,77,74,74,72,69,72,73,0,69,0],
  play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar];
   if(s===0){for(const n of ch){mNote(n,t,d*16,'sawtooth',.016,700,.7,-7);mNote(n,t,d*16,'sawtooth',.016,700,.7,7)}mNote(ch[0]-12,t,d*16,'triangle',.07,500,.2);mDrum(t,'taiko',.16)}
   if(s===8)mDrum(t,'taiko',.07);
   if(s%2===0){const ar=[0,1,2,3,4,3,2,1],j=ar[(s/2)%8],n=ch[j%3]+12*(j>=3?1:0)+12;mNote(n,t,d*3,'triangle',.032,3000,.005)}
   if(s%4===0){const m=this.mel[bar*4+s/4];if(m)mNote(m,t,d*4.2,'sine',.05,2500,.04)}}},
 battle:{bpm:132,ch:[[50,53,57],[50,53,57],[46,50,53],[48,52,55],[50,53,57],[43,46,50],[46,50,53],[45,49,52]],
  mel:[62,65,69,67,65,64,62,0,70,69,67,65,67,69,72,0,74,72,69,67,70,69,67,65,65,67,70,69,69,0,73,0],
  play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar],root=ch[0];
   if([0,3,6,8,11,14].includes(s))mDrum(t,'taiko',s%8===0?.5:.28);
   if(s===4||s===12)mDrum(t,'snare',.4);
   if(s%2===1)mDrum(t,'hat',.25);
   const os=[0,0,12,0,7,0,12,0];mNote(root-24+os[s%8],t,d*.9,'sawtooth',.045,520,.005);
   if(s===0||s===10)for(const n of ch)mNote(n+12,t,s?d*3:d*6,'sawtooth',.022,1600,.01);
   if(s===0)for(const n of ch)mNote(n+12,t,d*16,'triangle',.02,1200,.3);
   if(s%4===0){const m=this.mel[bar*4+s/4];if(m)mNote(m+12,t,d*3.5,'square',.02,2200,.02)}}}};
// Boss: gleiche Tonart, tiefer und bedrohlicher (halbe Schritte, Pauken in Dreiergruppen). heiss = der Boss ist wuetend
TR.boss={bpm:144,ch:[[50,53,57],[51,55,58],[50,53,57],[49,52,55],[46,50,53],[51,55,58],[45,49,52],[49,52,57]],
 mel:[74,0,75,74,70,0,69,0,74,0,77,75,73,0,0,70,70,72,74,0,75,0,79,77,76,0,73,0,69,73,76,0],
 play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar],root=ch[0],H=MUS.heiss;
  if([0,3,6,10,12].includes(s))mDrum(t,'taiko',s===0?.6:.36);if(bar%4===3&&s>11)mDrum(t,'taiko',.3);
  if(s===8)mDrum(t,'snare',.5);if(H&&(s===4||s===12||s===15))mDrum(t,'snare',.3);
  if(H||s%4===2)mDrum(t,'hat',H?(s%2?.16:.28):.22);
  const os=[0,0,0,12,0,0,1,0,0,0,12,0,7,0,1,0];mNote(root-24+os[s],t,d*.85,'sawtooth',s%4?.034:.05,H?700:430,.005);if(s===0)mNote(root-36,t,d*15,'triangle',.07,300,.05);
  if(s===0||s===6||(H&&s===12))for(const n of ch)mNote(n+(H?12:0),t,d*(s?3:5),'sawtooth',.024,H?1900:1200,.01,s?6:-6);
  if(s===0)for(const n of ch){mNote(n+12,t,d*16,'triangle',.018,1100,.4,-8);mNote(n+12,t,d*16,'triangle',.018,1100,.4,8)}
  if(s%4===0){const m=this.mel[bar*4+s/4];if(m){mNote(m,t,d*4,'sawtooth',.026,1500,.02);mNote(m-12,t,d*4,'square',.018,900,.02)}}}};
// Matchball: das Kampflied, schneller, mit durchlaufenden Sechzehnteln und zweiter Stimme
TR.matchball={bpm:156,ch:TR.battle.ch,mel:TR.battle.mel,
 play(st,t,d){const bar=(st>>4)%8,s=st%16,ch=this.ch[bar],root=ch[0];
  if([0,2,3,6,8,10,11,14].includes(s))mDrum(t,'taiko',s%8===0?.55:.3);if(s===4||s===12)mDrum(t,'snare',.46);if(s===7||s===15||(bar%2&&s===13))mDrum(t,'snare',.2);
  mDrum(t,'hat',s%4===2?.34:s%2?.2:.14);
  const os=[0,12,0,12,7,12,0,12];mNote(root-24+os[s%8],t,d*.8,'sawtooth',.046,760,.004);
  if(s===0||s===6||s===10)for(const n of ch)mNote(n+12,t,d*(s?2:4),'sawtooth',.024,2200,.008);
  if(s%2===0){const j=[0,1,2,1,0,2,1,2][s/2];mNote(ch[j]+24,t,d*1.6,'square',.011,3200,.004)}
  if(s===0)for(const n of ch)mNote(n+12,t,d*16,'triangle',.018,1300,.25);
  if(s%4===0){const m=this.mel[bar*4+s/4];if(m){mNote(m+12,t,d*3.5,'square',.02,2600,.015);mNote(m+24,t,d*2.5,'triangle',.016,3600,.015)}}}};
// Jedes Lied hat einen eigenen Regler (LIEDB): beim Wechsel klingt das alte kurz aus, waehrend das neue auf dem Takt einsetzt
const KAMPFLIED=new Set(['battle','boss','matchball']);
function liedStart(k,t){if(LIEDB){const g=LIEDB.gain,alt=LIEDB;g.setValueAtTime(1,t);g.linearRampToValueAtTime(0,t+.22);setTimeout(()=>{try{alt.disconnect()}catch(e){}},(t-AC.currentTime)*1000+900)}
 MUS.cur=k;MUS.step=0;MUS.next=t;LIEDB=null;if(k){LIEDB=AC.createGain();LIEDB.gain.value=1;LIEDB.connect(MG)}}
function musicTick(){if(AC)HKL.takt();if(!AC||!MG||AC.state!=='running')return;KLANG.hall();UMGEB.takt();const want=MUS.on?MUS.want:null,jetzt=AC.currentTime;
 if(want!==MUS.cur&&(!want||!MUS.cur))liedStart(want,jetzt+.08);if(!MUS.cur)return;if(MUS.next<jetzt-.3)MUS.next=jetzt+.05;
 while(MUS.next<jetzt+.2){
  if(want!==MUS.cur){const kampf=KAMPFLIED.has(want)&&KAMPFLIED.has(MUS.cur),s=MUS.step%16;   // im Kampf auf den naechsten Takt warten (mit Trommelwirbel davor), sonst auf den naechsten Schlag
   if(s%(kampf?16:4)===0)liedStart(want,MUS.next);else if(kampf&&s>=12)mDrum(MUS.next,s%2?'snare':'taiko',.22+(s-12)*.08)}
  const tr=TR[MUS.cur],kl=KAMPFLIED.has(MUS.cur);if(MUS.step%16===0||!kl)MUS.fb=kl?faerbung():null;   // die Farbe wechselt nur am Taktanfang
  FB=MUS.fb;const d=60/(tr.bpm*(FB?FB.tempo:1))/4;try{tr.play(MUS.step,MUS.next,d);if(FB)FB.extra(MUS.step,MUS.next,d,tr.ch[(MUS.step>>4)%8])}finally{FB=null}MUS.next+=d;MUS.step++}}
// ---------------------------------------------------------- UMGEBUNG: Wasser, Glut, Wind, Wald. Eigener leiser Regler, unabhaengig von Musik an/aus
// Bett: endloses Rauschen [Filter, Frequenz, Guete, Staerke, Schwankungen je Sekunde, Tiefe 0..1]; ton: liegender tiefer Ton [Hz, Staerke]; ereignisse: [Klang, mindestens, hoechstens Sekunden Pause]
const UMGEB=(()=>{let L=null,key='',naechst=[];const LAUT=.5,z=(a,b)=>a+Math.random()*(b-a);
 // Kleine Klaenge, alle ueber den Regler der Umgebung
 const T=(f,d,ty,v,sl=0,dl=0)=>{const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*sl),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.04,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(L.g);o.start(t);o.stop(t+d+.02)};
 const R=(d,v,f,q,dl=0,sl=0)=>{const t=AC.currentTime+dl,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();s.loop=true;b.type='bandpass';b.frequency.setValueAtTime(f,t);if(sl)b.frequency.exponentialRampToValueAtTime(Math.max(40,f*sl),t+d);b.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(L.g);s.start(t,Math.random()*.5);s.stop(t+d+.02)};
 const E={blasen(){const n=2+Math.random()*4|0;for(let i=0;i<n;i++)T(z(280,620),.09,'sine',.05,z(1.6,2.4),i*z(.06,.13))},welle(){R(z(2,3.4),.16,z(420,700),.6,0,.5)},tropfen(){const f=z(900,1500);T(f,.14,'sine',.05,1.5);T(f*1.02,.12,'sine',.018,1.5,.22)},ping(){T(740,1.8,'sine',.03);T(740,1.4,'sine',.01,0,.7)},wal(){T(z(120,170),2.4,'sine',.07,z(.6,1.7))},
  knistern(){const n=3+Math.random()*6|0;for(let i=0;i<n;i++)R(.025,z(.08,.22),z(1800,5200),1.6,i*z(.03,.14))},grollen(){R(z(1.6,2.8),.4,90,.7);T(42,2,'sine',.09,.8)},esse(){T(1250,.5,'triangle',.024,.97);T(1880,.35,'sine',.014,.97);R(.04,.12,3200,1)},brodeln(){for(let i=0;i<4;i++)T(z(90,150),.16,'sine',.09,1.7,i*z(.1,.2))},
  boe(){R(z(2.2,4),.3,z(500,900),1.6,0,z(.6,1.7))},eis(){T(z(1900,3200),.1,'triangle',.028,.6);R(.05,.14,5200,2);if(Math.random()<.5)T(z(1500,2300),.09,'triangle',.018,.6,.09)},glas(){const f=[1175,1397,1760,2093][Math.random()*4|0];T(f,1.6,'sine',.02);T(f*1.5,1.2,'sine',.009,0,.06)},knarren(){T(z(90,130),.7,'sawtooth',.016,z(1.2,1.6));R(.5,.07,420,3)},
  grille(){const f=z(3900,4500);for(let i=0;i<7;i++)T(f,.035,'sine',.013,0,i*.07)},eule(){T(392,.3,'sine',.04,.94);T(370,.65,'sine',.045,.88,.42)},kraehe(){for(const d of[0,.3])T(z(560,640),.2,'sawtooth',.016,.75,d)},laub(){R(z(.8,1.8),.12,3400,.6)},knochen(){for(let i=0;i<3;i++)T(z(700,1100),.04,'triangle',.05,.7,i*z(.07,.12))},krabbeln(){for(let i=0;i<9;i++)R(.015,.12,z(2600,4200),2,i*.045)},geist(){T(z(300,380),2,'sine',.022,z(.8,1.25));T(z(440,470),2,'sine',.012,.9,.2)},
  glocke(){T(98,4.5,'sine',.1);T(233,3.2,'sine',.032);T(294,2.4,'sine',.02);T(466,1.2,'triangle',.01)},chor(){for(const f of[147,175,220])T(f,4,'triangle',.016,0,z(0,.2))}};
 const B=[{b:['lowpass',420,.5,.34,.13,.35],e:[['blasen',1.5,5],['welle',4,9]]},{b:['lowpass',230,.6,.5,.35,.2],e:[['knistern',.5,2.2],['grollen',7,16]]},{b:['bandpass',620,.8,.5,.09,.6],e:[['boe',3,8],['eis',4,10]]},{b:['highpass',2600,.4,.05,.16,.5],e:[['grille',1.2,4],['laub',3,8],['eule',9,22]]}];
 // Raeume 1 bis 4 je Welt (Wellen-Modus): was dazukommt und wie das Bett klingt (Faktor auf die Frequenz)
 const X=[[[['welle',3,6]],1.3,null],[[['ping',7,14],['wal',8,18]],.5,[46,.1]],[[['tropfen',1.5,5],['wal',12,24]],.8,null],[[['tropfen',3,7]],.6,[49,.12]],
  [[['esse',2,6]],1,null],[[['grollen',5,10]],.7,[41,.12]],[[['brodeln',.8,2.6],['grollen',4,9]],.85,[38,.16]],[[['knistern',1,3]],.6,[44,.14]],
  [[],1.15,null],[[['tropfen',3,8],['glas',5,12]],.5,[52,.1]],[[['boe',1.5,4],['knarren',5,11]],1.4,null],[[['glas',2,6]],.75,[55,.11]],
  [[['kraehe',8,18]],1,null],[[['knochen',3,8],['tropfen',4,9]],.5,[43,.12]],[[['krabbeln',1.5,4.5]],.8,[47,.08]],[[['geist',4,9]],.6,[41,.14]]];
 function an(w,r){const b=B[w],x=r<0?null:X[w*4+r],t=AC.currentTime,g=AC.createGain(),echt=typeof AUFNAHME!=='undefined'&&AUFNAHME.bett(w),s=echt||AC.createBufferSource(),f=AC.createBiquadFilter(),h=AC.createGain(),l=AC.createOscillator(),lt=AC.createGain(),[ft,fr,q,v,sp,ti]=b.b;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(LAUT,t+2.5);g.connect(UM);
  // Echte Aufnahme (klang_echt.js) oder als Ersatz gefiltertes Rauschen. Enge Raeume klingen dumpfer
  if(echt){f.type='lowpass';f.frequency.value=9000*Math.min(1,x?x[1]:1)**2}else{s.buffer=noiseBuf();s.loop=true;s.playbackRate.value=.6;f.type=ft;f.frequency.value=fr*(x?x[1]:1);f.Q.value=q}const vv=echt?1:v;h.gain.value=vv;l.frequency.value=sp;lt.gain.value=vv*ti*(echt?.6:1);l.connect(lt);lt.connect(h.gain);s.connect(f).connect(h).connect(g);s.start(t,echt?s.loopStart:0);l.start(t);L={g,q:[s,l]};
  if(x&&x[2]){const o=AC.createOscillator(),p=AC.createGain();o.type='sine';o.frequency.value=x[2][0];p.gain.value=x[2][1];o.connect(p).connect(g);o.start(t);L.q.push(o)}
  naechst=[...b.e,...(x?x[0]:[]),...(r===3?[['glocke',11,20],['chor',7,15]]:[])].map(([k,a,c])=>({k,a,c,t:t+z(.3,1)*c}))}
 function aus(){const a=L,t=AC.currentTime;L=null;naechst=[];a.g.gain.cancelScheduledValues(t);a.g.gain.setTargetAtTime(0,t,.35);for(const q of a.q)q.stop(t+2);setTimeout(()=>{try{a.g.disconnect()}catch(e){}},2600)}
 return{E,ziel:()=>L&&L.g,key:()=>key,takt(){const o=document.hidden||!UM?null:KLANG.wo(),k=o?o.join():'';if(k!==key){key=k;if(L)aus();if(o)an(o[0],o[1])}if(!L)return;const t=AC.currentTime;for(const n of naechst)if(t>=n.t){n.t=t+z(n.a,n.c);E[n.k]()}}}})();
setInterval(()=>musicTick(),50);   // ueber den Namen, weil klang_echt.js die Musik austauscht
const mgWert=()=>MUS.on?MUS.leise?.14:.5:0;
function toggleMusic(){MUS.on=!MUS.on;store.set('davud_music',MUS.on?'1':'0');if(MG){MG.gain.cancelScheduledValues(0);MG.gain.value=mgWert()}}
// In der Pause (pause.js) spielen Musik und Umgebung leise weiter
function leiser(an){MUS.leise=an;if(!AC||!MG)return;const t=AC.currentTime;MG.gain.setTargetAtTime(mgWert(),t,.15);if(UM)UM.gain.setTargetAtTime(an?.1:.32,t,.15)}
// Welches Lied gerade laufen soll (main.js fragt in jedem Schritt)
function musikWunsch(){const V=typeof Wv!=='undefined'?Wv:null;
 if(scene==='waves'){const b=V&&V.phase!=='over'&&V.M.find(m=>MT[m.t]&&MT[m.t].boss&&m.act!=='die');MUS.heiss=!!b&&b.hp<=b.maxhp*.5;return b?'boss':'battle'}
 if(scene==='arena')return V&&V.matchball&&V.phase!=='over'?'matchball':'battle';return scene==='fight'?'battle':'menu'}
