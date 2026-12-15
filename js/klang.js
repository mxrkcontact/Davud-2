// Fallen Thrones - Geraeusche und Musik
// ---------------------------------------------------------- SOUND-EFFEKTE
let AC=null,NB=null,MG=null,SG=null;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);
  MG=AC.createGain();MG.gain.value=MUS.on?.5:0;MG.connect(comp);SG=AC.createGain();SG.gain.value=.9;SG.connect(comp);
  const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}
 if(AC&&AC.state!=='running')AC.resume()}
function noiseBuf(){if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
// sP/sV/sK: Tonhoehe, Lautstaerke und Klangfarbe des gerade laufenden Geraeuschs. sfx() wuerfelt sie leicht, damit kein Treffer wie der vorige klingt
let sP=1,sV=1,sK=1;
function tone(fr,dur,type='square',vol=.08,slide=0,dl=0){if(!AC)return;fr*=sP;vol*=sV;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,fr*slide),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(SG);o.start(t);o.stop(t+dur)}
function noise(dur,vol,freq,q=1,dl=0,slide=0){if(!AC)return;freq*=sK;vol*=sV;const t=AC.currentTime+dl,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type='bandpass';f.frequency.setValueAtTime(freq,t);if(slide)f.frequency.exponentialRampToValueAtTime(Math.max(40,freq*slide),t+dur);f.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(SG);s.start(t,Math.random()*.4);s.stop(t+dur)}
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
 risiko(){tone(147,.7,'sawtooth',.07,.7);tone(208,.7,'sawtooth',.05,.7,.08);wumms(90,.6,.24);noise(.5,.2,300,.7)}};
const SFXW={swing:.14,hit:.13,heavy:.1,ko:.1,block:.09,zap:.14,dash:.1,coin:.05,combo3:.05,chargehit:.05,stagger:.07,freeze:.08,jump:.1,roar:.1,magic:.07}; // wie stark gewuerfelt wird
const SFXL={hit:30,heavy:45,swing:30,coin:45,zap:40,block:40,mheal:120};                                                     // Mindestabstand in ms: viele Treffer auf einmal werden kein Brei
const SFXI=new Set(['ko','ult','combo3','charge','chargehit','perfect','stagger','matchball','finalhit','kombi','haendler']); // kommen immer durch
let sfxCount=0;const sfxT={},sfxA={};
function sfx(k){const V=SFXV[k],E=SFXE[k];if(!AC||!(V||E)||(sfxCount>6&&!SFXI.has(k)))return;const t=performance.now();if(t-(sfxT[k]||-1e4)<(SFXL[k]||0))return;sfxT[k]=t;sfxCount++;
 const w=SFXW[k]||0;sP=1+(Math.random()*2-1)*w;sK=1+(Math.random()*2-1)*w*1.6;sV=1-Math.random()*w;
 try{if(V){let i=Math.random()*V.length|0;if(i===sfxA[k])i=(i+1)%V.length;sfxA[k]=i;V[i]()}else E()}finally{sP=sV=sK=1}}

// ---------------------------------------------------------- MUSIK (prozedural)
const MUS={on:store.get('davud_music')!=='0',want:'menu',cur:null,next:0,step:0,heiss:false};let LIEDB=null;
const mf=m=>440*Math.pow(2,(m-69)/12);
function mNote(m,t,dur,type,vol,cut=2000,att=.01,det=0){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type=type;o.frequency.value=mf(m);o.detune.value=det;
 f.type='lowpass';f.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,att+.02));o.connect(f).connect(g).connect(LIEDB||MG);o.start(t);o.stop(t+dur+.05)}
function mDrum(t,kind,vol){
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
function musicTick(){if(!AC||!MG||AC.state!=='running')return;const want=MUS.on?MUS.want:null,jetzt=AC.currentTime;
 if(want!==MUS.cur&&(!want||!MUS.cur))liedStart(want,jetzt+.08);if(!MUS.cur)return;if(MUS.next<jetzt-.3)MUS.next=jetzt+.05;
 while(MUS.next<jetzt+.2){
  if(want!==MUS.cur){const kampf=KAMPFLIED.has(want)&&KAMPFLIED.has(MUS.cur),s=MUS.step%16;   // im Kampf auf den naechsten Takt warten (mit Trommelwirbel davor), sonst auf den naechsten Schlag
   if(s%(kampf?16:4)===0)liedStart(want,MUS.next);else if(kampf&&s>=12)mDrum(MUS.next,s%2?'snare':'taiko',.22+(s-12)*.08)}
  const tr=TR[MUS.cur],d=60/tr.bpm/4;tr.play(MUS.step,MUS.next,d);MUS.next+=d;MUS.step++}}
setInterval(musicTick,50);
function toggleMusic(){MUS.on=!MUS.on;store.set('davud_music',MUS.on?'1':'0');if(MG)MG.gain.value=MUS.on?.5:0}
// Welches Lied gerade laufen soll (main.js fragt in jedem Schritt)
function musikWunsch(){const V=typeof Wv!=='undefined'?Wv:null;
 if(scene==='waves'){const b=V&&V.phase!=='over'&&V.M.find(m=>MT[m.t]&&MT[m.t].boss&&m.act!=='die');MUS.heiss=!!b&&b.hp<=b.maxhp*.5;return b?'boss':'battle'}
 if(scene==='arena')return V&&V.matchball&&V.phase!=='over'?'matchball':'battle';return scene==='fight'?'battle':'menu'}
