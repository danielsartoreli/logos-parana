import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { referenceType, referenceStats, filterBrands, isAvailable } from '../catalog.js';

const { brands } = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));
const fixture = { name:'Exemplo', category:'Saúde', logo:{reference_status:'referencia_direta_identificada_no_navegador',url:'https://example.com/logo.svg',redistribution:'pendente_de_verificacao'} };
test('counts verified references by type instead of treating them as available logos', () => {
  const counts = referenceStats(brands);
  assert.equal(counts.direct + counts.page + counts.unknown, brands.length);
  assert.equal(referenceType(brands.find(b => b.id === 'copel').logo), 'direct');
  assert.equal(referenceType(brands.find(b => b.id === 'unimed-curitiba').logo), 'direct');
  assert.equal(brands.filter(isAvailable).length,0);
  assert.equal(isAvailable(fixture),false);
});
test('requires safe, matching URLs to count direct and page references', () => {
  assert.equal(referenceType(fixture.logo),'direct');
  assert.equal(referenceType({...fixture.logo,url:'javascript:alert(1)'}),'unknown');
  assert.equal(referenceType({reference_status:'pagina_oficial_identificada',source:'https://example.com'}),'page');
  assert.equal(referenceType({reference_status:'pagina_oficial_identificada'}),'unknown');
  assert.equal(referenceType({url:'https://example.com/logo.png'}),'unknown');
});
test('reference filters combine with other filters', () => {
  assert.equal(filterBrands(brands,{reference:'direct'}).length,referenceStats(brands).direct);
  assert.equal(filterBrands(brands,{reference:'page'}).length,referenceStats(brands).page);
  assert.equal(filterBrands(brands,{reference:'direct',query:'unimed',status:'pending'}).length,1);
  assert.deepEqual(filterBrands(brands,{reference:'page',status:'available'}),[]);
});

test('mobile brand references never imply logo availability', () => {
  for (const [id,type] of [['claro','direct'],['tim','direct'],['vivo','direct'],['correios-celular','direct'],['nucel','direct'],['inter-cel','direct']]) {
    const b = brands.find(b => b.id === id);
    assert.ok(b, id);
    assert.equal(referenceType(b.logo),type,id);
    assert.equal(b.logo.local_path,null,id);
    assert.equal(isAvailable(b),false,id);
  }
});
