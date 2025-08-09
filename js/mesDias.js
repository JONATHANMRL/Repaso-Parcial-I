function esBisiesto(a){return (a%4===0)&&((a%100!==0)||(a%400===0));}
function calcMes(){
  const m=parseInt(document.getElementById('mes').value);
  const a=parseInt(document.getElementById('anio').value);
  if(!(m>=1&&m<=12) || isNaN(a)){ return alert('Datos inválidos.'); }
  const nombres=[null,'enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  let dias; if(m===2) dias = esBisiesto(a)?29:28; else if([4,6,9,11].includes(m)) dias=30; else dias=31;
  document.getElementById('out').textContent = `${nombres[m]} tiene ${dias} días.`;
}
