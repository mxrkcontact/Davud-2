// Fallen Thrones - SURVIVAL: DAUERANGRIFF ohne die drei Ladungen (Wunsch des Nutzers 22.12.2026). Gilt nur bei Wv.srv, 3 gegen 3 und Showdown behalten ihre Ladungen
// =====================================================================================
// Knopf, Maus oder Taste gedrueckt halten greift ununterbrochen an, auch beim Zielen. Kurz tippen schlaegt weiter genau einmal.
// Statt der Ladungen hat jeder Held einen festen TAKT: Dauer der Angriffs-Bewegung plus ein Anteil seiner Ladezeit (AH.lade). Schnelle Helden bleiben schnell, schwere schwer.
// Blutrausch (p.br) und PANDAWUT (p.pw) beschleunigen den Takt so stark wie frueher das Nachladen.
// Am Helden (nur Host): tkw Schritte bis zum naechsten Angriff, tkb so lange gilt ein zu frueher Druck noch, tkz seine Richtung. p.amo bleibt immer voll, damit Bots, Leuchten und Anzeige nichts merken.
// Ausgleich, damit es nicht zu leicht wird: Monster haben mehr Leben (LP, LPB), es kommen etwas mehr (ME). Treffer werden nicht schwaecher. Bauten, Truppen, Kumpane und Waren treffen im selben Mass haerter, damit sie so viel wert bleiben wie vorher.
const SDAUER=(()=>{
 const ANTEIL=.12,LP=1.55,LPB=2.1,ME=1.08,WART=30,HALT=7,ZIEL=12;   // HALT, ZIEL: so viele Schritte gedrueckt (nur gehalten / gezogen), dann greift er dauernd an
 const an=()=>typeof Wv!=='undefined'&&!!Wv&&!!Wv.arena&&!!Wv.srv&&scene==='arena';
 const laenge=ci=>{const z=AA.ZEIT(ci);return z.s+z.a+z.r};   // haengt nicht davon ab, ob gerade gekaempft wird: die Heldenwahl fragt auch
 // Donnerhammer (Grundwert takt, survival_handel.js): kuerzere Pause zwischen den Schlaegen. MINR = so viel Nachschwung bleibt immer, Ausholen und Treffer aendern sich nie
 const MINR=9,takt=p=>{const m=laenge(p.ci),h=typeof HAENDLER!=='undefined'&&p.it?HAENDLER.plus(p,'takt'):0,n=Math.round((m+AH.lade(p)*ANTEIL)/(1+h));return h?Math.max(m-AA.ZEIT(p.ci).r+MINR,n):n},eile=p=>(p.br>0?1.35:1)*(p.pw>0?1.2:1);
 // Nachschwung etwas laenger, damit Schlag und naechstes Ausholen ineinander fliessen
 const zieh=(m,T)=>{if(m&&m.kind==='light'&&!m.dz){m.dz=m.r;const l=T-m.s-m.a;m.r=l<m.r?Math.max(MINR,l):Math.min(Math.round(m.r*1.5),l)}};
 // ---------------------------------------------------------- HELD (Host): Takt statt Ladungen
 {const w0=updWP;updWP=function(p,inp){if(!an()||p.down||p.gone||p.feind){if(p)p.tkb=0;return w0(p,inp)}
   p.amo=STEUER.N;if(p.tkw>0&&!(p.stp>0))p.tkw-=eile(p);if(p.tkb>0)p.tkb--;
   if(inp){if(inp.heavy||inp.hh){inp.light=inp.light||!!inp.heavy;inp.heavy=inp.hh=false}
    const lang=p.tkl;p.tkl=!!inp.light;   // gehalten: nur kurz merken, sonst kaeme nach dem Loslassen noch ein Schlag
    if(p.tkw>0){if(inp.light){p.tkb=lang?3:WART;p.tkz=inp.zx!=null?[inp.zx,inp.zy]:null;inp.light=false}}
    else if(p.tkb>0&&!inp.light&&!inp.special&&!inp.dash&&!inp.ulti){inp.light=true;if(p.tkz){inp.zx=p.tkz[0];inp.zy=p.tkz[1]}p.tkb=0}}
   const m0=p.mv,b0=p.buf;if(inp&&(inp.special||b0&&b0.k==='special'))inp.light=false;   // Spezial gedrueckt: der gehaltene Angriff ueberschreibt den Druck nicht
   if(b0&&b0.k==='special'&&!(p.cd>0)&&p.act==='light'&&m0){b0.t=Math.max(b0.t,2);if(p.at>=m0.s+m0.a)m0.r=Math.max(0,p.at-m0.s-m0.a)}   // und wartet nur noch, bis der Schlag getroffen hat, nicht auf den Nachschwung
   const a0=p.aid;w0(p,inp);if(p.aid!==a0&&p.act==='light'&&p.mv){p.tkw=takt(p);p.tkb=0;zieh(p.mv,p.tkw)}
   p.amo=STEUER.N}}
 {const g0=applyArenaSnap;applyArenaSnap=function(d){g0(d);if(an())for(const p of Wv.P)if(p&&p.mv)zieh(p.mv,takt(p))}}
 // ---------------------------------------------------------- EINGABE: gedrueckt halten
 const{D,LOS,MA}=STEUER.probe,H={n:0,feuer:0};
 const taste=()=>{for(const c of SETS.p1.light)if(held.has(c))return true;for(const c of SETS.p2.light)if(held.has(c))return true;return false};
 {const i0=inputsAll;inputsAll=function(){const srv=an(),finger=srv&&!!D.light,maus=srv&&!!MA.l;
   if(srv&&H.feuer)for(let i=LOS.length-1;i>=0;i--)if(LOS[i].k==='light')LOS.splice(i,1);   // losgelassen nach Dauerfeuer: kein Schlag extra
   const I=i0(),o=I.all;if(!srv){H.n=H.feuer=0;return I}
   const key=taste(),halt=finger||maus||key,p=Wv.P[mySlot()];
   if(!halt||!p||p.down||Wv.phase!=='fight'||overlayUp()){H.n=H.feuer=0;return I}
   H.n++;const zog=finger&&D.light.zog;if(H.n<(zog?ZIEL:HALT))return I;
   if(o.special||o.dash||o.ulti)return I;   // andere Aktionen gehen vor, danach geht es weiter
   const z=STEUER.zielt();if(z&&z.k==='light'){if(z.ab){return I}o.light=true;o.zx=z.x;o.zy=z.y;o.zw=true}
   else if(z)return I;   // er zielt gerade Spezial oder Ultimate
   else{o.light=true;if(!finger&&STEUER.maus()){const q=STEUER.mausZiel(p,'light');if(q){o.zx=q[0];o.zy=q[1];o.zw=true}}}
   H.feuer=1;return I}}
 // ---------------------------------------------------------- ANZEIGE: keine Striche ueber dem Kopf. Den Knopf ohne Ladungen malt arena_steuer.js
 {const s0=STEUER.striche;STEUER.striche=function(){if(an())return;return s0.apply(this,arguments)}}
 // ---------------------------------------------------------- AUSGLEICH
 const hp=boss=>boss?LPB:LP;
 {const h0=hitArena;hitArena=function(p,m,b,o){if(m&&m.mon&&p&&(!p.isHero||o&&o.ware)&&an())b*=hp(m.boss);return h0(p,m,b,o)}}
 return{takt,laenge,hp,ME,LP,LPB,H}})();
