const MARCAS=['Toyota','Honda','Nissan','Hyundai','Kia','Chevrolet','Ford','Volkswagen','Mazda','BMW'];
function runAll(){ let s='=== FOR IN ===\n'; for(const i in MARCAS){ s+=`índice: ${i} -> ${MARCAS[i]}\n`; }
  s+='\n=== FOR OF ===\n'; for(const m of MARCAS){ s+=m+'\n'; }
  s+='\n=== FOR TRADICIONAL ===\n'; for(let i=0;i<MARCAS.length;i++){ s+=`[${i}] ${MARCAS[i]}\n`; }
  s+='\n=== FOR TRADICIONAL DESCENDENTE ===\n'; for(let i=MARCAS.length-1;i>=0;i--){ s+=`[${i}] ${MARCAS[i]}\n`; }
  document.getElementById('out').textContent=s; }