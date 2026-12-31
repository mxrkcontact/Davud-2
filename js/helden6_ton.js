// Fallen Thrones - NEUE HELDEN 17 bis 22: Klaenge. Nur vorhandene Aufnahmen (klaenge.m4a), anders gestimmt und gemischt, keine neuen Dateien
// Die Regeln (arena_neu6.js) melden die Namen n6_..., online kommen sie ueber die Ereignisse zu allen. Solange die Aufnahmen nicht geladen sind, klingt der einfache Ersatz
// =====================================================================================
if(typeof HELDEN6!=='undefined'&&HELDEN6.an){
 // Name: [Ersatz, Mindestabstand ms, [Aufnahme, Lautstaerke, Tonhoehe], ...]
 const T={
  n6_echo:['block',90,['w_hammer_s',.8,.8],['u_glocke',.55,1.5]],n6_nachhall:['block',90,['u_glocke',.4,1.9]],n6_glocke:['swing',120,['swing',.7,.7],['u_glocke',.6,1.1]],n6_gong:['ult',120,['totwucht',.8,.7],['u_glocke',.9,.62]],
  n6_scherbe:['freeze',70,['toteis',.55,1.5],['w_dolch_s',.5,1.3]],n6_spiegel:['freeze',120,['u_glas',.7,1.2],['freeze',.4,1.4]],n6_prall:['block',70,['perfect',.35,1.7],['toteis',.4,1.8]],n6_saal:['freeze',400,['u_glas',1,.8],['freeze',.7,.8]],
  n6_ratte:['dash',70,['u_laub',.45,1.7],['dash',.6,1.5]],n6_rudel:['dash',150,['u_laub',.8,1.3],['roar',.3,1.9]],n6_flut:['summon',400,['roar',.6,1.6],['u_laub',1,.8],['totwucht',.6,.8]],
  n6_flamme:['zap',80,['u_esse',.8,1.3],['totglut',.6,1.1]],n6_kohle:['summon',400,['u_grollen',.8,1.2],['moerser',.7,.8]],
  n6_stern:['magic',70,['magic',.45,1.5]],n6_ssonne:['magic',150,['magic',.7,.6],['u_geist',.3,.8]],n6_sonne:['magic',200,['magic',.8,.75],['u_brodeln',.6,.7]],n6_finster:['ult',500,['ult',.8,.65],['u_geist',.6,.6]],
  n6_kralle:['heavy',70,['w_axt_h',.8,.8],['swing',.5,.7]],n6_odem:['zap',120,['totglut',.9,.75],['roar',.45,.75]],n6_schwinge:['dash',150,['u_boe',.7,1.5],['swing',.8,.55]],n6_drache:['ult',600,['roar',1,.6],['ult',.6,.7]],n6_brand:['heavy',90,['totglut',.6,.7]]};
 for(const k in T){const[alt,l,...A]=T[k];SFXE[k]=()=>{let n=0;if(typeof AUFNAHME!=='undefined')for(const[a,v,p]of A)if(AUFNAHME.spiel(a,v,p*(.97+Math.random()*.06)))n++;if(!n){const f=SFXV[alt]?SFXV[alt][0]:SFXE[alt];if(f)f()}};SFXL[k]=l;SFXW[k]=.04}
 for(const k of['n6_gong','n6_saal','n6_flut','n6_kohle','n6_finster','n6_drache']){SFXI.add(k);KLANG.weit(k)}
 // Waffe beim Zuschlagen: Hammer, Dolch, Stab, Hammer tief, Stab hell, Axt
 [['hammer',.8],['dolch',1.25],['stab',1.05],['hammer',.7],['stab',1.3],['axt',.78]].forEach((w,i)=>WHELD[HELDEN6.ERST+i]=w);
 // Erkennungszeichen in der Heldenwahl
 const Z=['n6_gong','n6_saal','n6_rudel','n6_kohle','n6_finster','n6_drache'];{const c0=charSfx;charSfx=ci=>{const n=Z[ci-HELDEN6.ERST];if(n){if(AC)SFXE[n]()}else c0(ci)}}
}
