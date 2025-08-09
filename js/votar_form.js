const REGISTROS=[]; const VALIDOS=['HUEHUETENANGO','QUETZALTENANGO','GUATEMALA'];
function agregar(){ const edad=parseInt(document.getElementById('edad').value); const dep=(document.getElementById('dep').value||'').toUpperCase();
  if(isNaN(edad)||edad<0||edad>120) return alert('Edad inválida'); if(!VALIDOS.includes(dep)) return alert('Departamento inválido');
  const puede=edad>=18?'Sí':'No'; REGISTROS.push({dep,edad,puede}); pintar(); document.getElementById('edad').value=''; document.getElementById('dep').value=''; }
function pintar(){ const tb=document.querySelector('#tabla tbody'); tb.innerHTML=''; REGISTROS.forEach((r,i)=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td>${i+1}</td><td>${r.dep}</td><td>${r.edad}</td><td>${r.puede}</td>`; tb.appendChild(tr); }); }
function resetear(){ REGISTROS.length=0; pintar(); document.getElementById('out').textContent='Resumen aquí...'; }
function resumen(){ const c={'HUEHUETENANGO':0,'QUETZALTENANGO':0,'GUATEMALA':0}, M={'HUEHUETENANGO':0,'QUETZALTENANGO':0,'GUATEMALA':0}, m={'HUEHUETENANGO':0,'QUETZALTENANGO':0,'GUATEMALA':0}, s={'HUEHUETENANGO':0,'QUETZALTENANGO':0,'GUATEMALA':0};
  for(const r of REGISTROS){ c[r.dep]++; s[r.dep]+=r.edad; if(r.edad>=18) M[r.dep]++; else m[r.dep]++; }
  const prom=d=> c[d]? (s[d]/c[d]) : 0; const total=REGISTROS.length; const suma=REGISTROS.reduce((a,r)=>a+r.edad,0); const pg= total? (suma/total):0;
  const out=[ "=== RESUMEN ===", `Huehuetenango: ${c['HUEHUETENANGO']} ciudadanos`, `Quetzaltenango: ${c['QUETZALTENANGO']} ciudadanos`, `Guatemala: ${c['GUATEMALA']} ciudadanos`,"",
    `Mayores Huehuetenango: ${M['HUEHUETENANGO']}`, `Mayores Quetzaltenango: ${M['QUETZALTENANGO']}`, `Mayores Guatemala: ${M['GUATEMALA']}`,"",
    `Menores Huehuetenango: ${m['HUEHUETENANGO']}`, `Menores Quetzaltenango: ${m['QUETZALTENANGO']}`, `Menores Guatemala: ${m['GUATEMALA']}`,"",
    `Promedio Huehuetenango: ${prom('HUEHUETENANGO').toFixed(2)}`, `Promedio Quetzaltenango: ${prom('QUETZALTENANGO').toFixed(2)}`, `Promedio Guatemala: ${prom('GUATEMALA').toFixed(2)}`,"",
    `Promedio general: ${pg.toFixed(2)}`].join('\n'); document.getElementById('out').textContent=out; }