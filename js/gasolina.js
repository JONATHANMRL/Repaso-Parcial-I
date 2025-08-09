// Claves A/B/C con tipos y precios de la tabla ($)
const GAS={
  'A':{tipo:'Magna',   precio:7.00},
  'B':{tipo:'Premium', precio:7.50},
  'C':{tipo:'Diésel',  precio:5.00}
};
function calcGasolina(){
  const l = parseFloat(document.getElementById('litros').value);
  const c = (document.getElementById('clave').value||'').toUpperCase();
  if(isNaN(l) || l<0){ return alert('Ingresa litros válidos.'); }
  if(!GAS[c]){ return alert('Selecciona una clave válida (A, B o C).'); }
  const {tipo, precio} = GAS[c];
  const total = l * precio;
  document.getElementById('out').textContent =
    `Litros: ${l.toFixed(2)} L\nClave: ${c} — ${tipo}\nPrecio/L: $${precio.toFixed(2)}\nTotal a pagar: $${total.toFixed(2)}`;
}
