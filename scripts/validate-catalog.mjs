import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { findBrand, approvedLogo } from '../integracao.mjs';
const c=JSON.parse(await fs.readFile(new URL('../logos-parana.json', import.meta.url),'utf8'));
assert.equal(c.brands.length,50);
assert.equal(new Set(c.brands.map(b=>b.id)).size,50);
assert.equal(new Set(c.brands.map(b=>b.category)).size,8);
for(const b of c.brands) {
  assert.match(b.website,/^https:\/\//);
  assert.match(b.logo.source,/^https:\/\//);
  assert.equal(b.logo.local_path,null);
  assert.notEqual(b.logo.redistribution,'autorizada');
  assert.equal(approvedLogo(b),null);
  assert.equal(b.cnpj,null);
  if(b.logo.url!==null) assert.match(b.logo.url,/^https:\/\//);
}
assert.equal(c.brands.filter(b=>b.logo.url).length,43);
assert.equal(c.brands.filter(b=>b.logo.reference_status==='pagina_oficial_identificada').length,7);
assert.equal(findBrand(c,'Ítalo supermercados').id,'italo-supermercados');
assert.equal(findBrand(c,'SANEPar').id,'sanepar');
assert.equal(findBrand(c,'não existe'),null);
assert.equal(approvedLogo({logo:{redistribution:'autorizada',permission_source:'https://example.com/license',local_path:'assets/brands/demo.svg'}}),'assets/brands/demo.svg');
assert.equal(approvedLogo({logo:{redistribution:'pendente_de_verificacao',local_path:'assets/brands/demo.svg'}}),null);
assert.equal(approvedLogo({logo:{redistribution:'autorizada',permission_source:'https://example.com/license',local_path:'../../arquivo.svg'}}),null);
console.log('Catálogo válido: 50 marcas, 8 categorias, 43 referências diretas e 7 páginas de origem. Nenhum logotipo não autorizado.');
