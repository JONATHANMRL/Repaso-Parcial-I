function clasificarIMC(imc){ if(imc<18.5) return 'Bajo peso'; if(imc<25) return 'Normal'; if(imc<30) return 'Sobrepeso'; if(imc<35) return 'Obesidad I'; if(imc<40) return 'Obesidad II'; return 'Obesidad III'; }
function calcIMC(){
  const p = parseFloat(document.getElementById('peso').value);
  let h = parseFloat(document.getElementById('altura').value);
  if(isNaN(p)||p<=0||isNaN(h)||h<=0){ return alert('Datos inválidos'); }
  // Si la altura es mayor a 3, asumimos que el usuario ingresó centímetros y convertimos a metros
  let nota = '';
  if(h > 3){ h = h / 100; nota = '(Convertí cm→m)'; }
  const imc = p/(h*h);
  const estado = clasificarIMC(imc);
  document.getElementById('out').textContent = `Peso: ${p.toFixed(2)} kg\nAltura: ${h.toFixed(2)} m ${nota}\nIMC: ${imc.toFixed(2)}\nClasificación: ${estado}`;
}
