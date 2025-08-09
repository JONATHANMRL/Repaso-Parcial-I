const NOTAS=[]; const LIM=15;
function agregarNota(){ if(NOTAS.length>=LIM) return alert('Ya ingresaste 15 notas.');
  const curso=document.getElementById('curso').value.trim(); const nota=parseFloat(document.getElementById('nota').value);
  if(!curso) return alert('Ingresa el nombre del curso.'); if(isNaN(nota)||nota<0||nota>100) return alert('Nota inválida.');
  NOTAS.push({curso,nota}); document.getElementById('curso').value=''; document.getElementById('nota').value=''; pintar(); actualizar(); }
function limpiarNotas(){ NOTAS.length=0; pintar(); actualizar(); document.getElementById('out').textContent='Resumen aquí...'; }
function pintar(){ const tb=document.querySelector('#tabla tbody'); tb.innerHTML=''; NOTAS.forEach((r,i)=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td>${i+1}</td><td>${r.curso}</td><td>${r.nota.toFixed(2)}</td>`; tb.appendChild(tr); }); }
function actualizar(){ document.getElementById('contador').textContent = `${NOTAS.length} / ${LIM}`; }
function resumenNotas(){ if(NOTAS.length===0) return alert('Primero agrega notas.'); let c0=0,c1=0,c2=0,s0=0,s1=0,s2=0,sum=0;
  for(const r of NOTAS){ sum+=r.nota; if(r.nota<=40){c0++; s0+=r.nota;} else if(r.nota<=70){c1++; s1+=r.nota;} else {c2++; s2+=r.nota;} }
  const prom2=c2? s2/c2 : 0; const promT= NOTAS.length? sum/NOTAS.length : 0;
  const out=[ '=== NOTAS (RESUMEN) ===', `Cantidad 0–40: ${c0}`, `Cantidad 41–70: ${c1}`, `Cantidad 71–100: ${c2}`, '', `Suma 0–40: ${s0.toFixed(2)}`, `Suma 41–70: ${s1.toFixed(2)}`, `Suma 71–100: ${s2.toFixed(2)}`, '', `Total de notas: ${NOTAS.length}`, `Suma total: ${sum.toFixed(2)}`, `Promedio (71–100): ${prom2.toFixed(2)}`, `Promedio general: ${promT.toFixed(2)}` ].join('\n');
  document.getElementById('out').textContent=out; }