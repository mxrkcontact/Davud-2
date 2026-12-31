// Fallen Thrones - SKINS DER SECHS NEUEN HELDEN: Werkzeug. Nur Bild, nie Spielregel. Nur mit ?helden6=1
// =====================================================================================
// H6.skin(ci, Nummer, Name, Seltenheit 0 bis 3, Masse, Stand, Haltungen, Figur): meldet den Skin bei NEULOOK an. Die Bewegungen bleiben die des Helden, im Ruhigen gilt der Stand des Skins
// SPAR: Nummer 'Held/Skin' -> [HOCH, NIEDRIG, kleinste Kugel auf NIEDRIG]. Damit bleibt jeder Skin unter der Grenze der alten Helden (7410 HOCH, 4548 NIEDRIG)
// =====================================================================================
if(H6&&typeof NEULOOK!=='undefined'&&NEULOOK)(()=>{
 const W=H6.W,{O}=H6,SPAR={'17/2':[.68,.28,2],'17/3':[.7,.27,1.6],'19/3':[.74,.43,.9],'20/1':[.76,.3,2.8],'22/1':[.72,.38,.9],'22/3':[.78,.38,1.5]},k0=W.kug,r0=W.rohr;let KL=0;
 // Auf NIEDRIG fallen winzige Kugeln weg (leuchtende wie Augen bleiben), duenne Rohre werden dreieckig. Die Skin-Dateien nehmen diese beiden statt W.kug und W.rohr
 const kug=(x,y,z,a,b,c,f,o)=>{if(!KL||W.GL===2||Math.max(a,b,c)>=KL)k0(x,y,z,a,b,c,f,o)},rohr=(L,R,c,n)=>r0(L,R,c,KL&&(Array.isArray(R)?Math.max(...R):R)<KL?3:n);
 const TEILE=[['H',3],['y',3],['c',3],['n',3],['R',3],['L',3],['W',3],['E',3],['N',3],['A',4],['B',4]],LEER={H:[0,0,0],y:[-.2,.02,0],c:[-.1,.04,0],n:[0,0,0],R:[4,-5,11],L:[5,-4,-10],W:[.3,.9,.3],E:[1,-.3,0],N:[.9,.1,-.4],A:[-3,0,5,0],B:[4,0,-5,0]};
 function skin(ci,n,name,rar,m,ST,_,bau){const S0=H6.STAND[ci],S1=Object.assign({},LEER,ST),D=[];for(const[k,l]of TEILE)if(O[k]!==undefined)for(let i=0;i<l;i++){const d=(S1[k][i]||0)-(S0[k][i]||0);if(Math.abs(d)>1e-3)D.push([O[k]+i,d,k])}
  NEULOOK.skin(ci,n,{name,rar,mass:Object.assign({takt:2.2,zier:false,fx:false,tuch:null},m),
   bau(C){const a=W.stand(),s=SPAR[ci+'/'+n]||[.8,.44,.9],f=a.fein;W.stand(Object.assign({},a,{fein:f<1?s[1]:s[0]}));KL=f<1?s[2]:0;W.K=0;W.GL=0;try{const r=bau(C);if(r&&r.next)while(!r.next().done);}finally{KL=0;W.stand(Object.assign(W.stand(),{fein:f}))}},
   bew(Z,art){const ruhe=art==='steh'||art==='lauf'||art==='hit'||art==='sieg';for(const[i,d,k]of D)if(ruhe&&(k!=='A'&&k!=='B'||art==='steh')||!ruhe&&art!=='ko'&&art!=='flug'&&(k==='A'||k==='B')&&i-O[k]===2)Z[i]+=d;return Z}})}
 Object.assign(H6,{skin,SPAR,kugS:kug,rohrS:rohr,knapp:()=>KL})   // knapp: kleinste Groesse auf NIEDRIG, sonst 0;
})();
