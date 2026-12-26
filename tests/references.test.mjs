import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { referenceType, referenceStats, filterBrands, isAvailable } from '../catalog.js';

const { brands } = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));
const fixture = { name:'Exemplo', category:'Saúde', logo:{reference_status:'referencia_direta_identificada_no_navegador',url:'https://example.com/logo.svg',redistribution:'pendente_de_verificacao'} };
test('counts verified references by type instead of treating them as available logos', () => {
  const counts = referenceStats(brands);
  assert.deepEqual(counts,{direct:43,page:7,unknown:0});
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
  assert.equal(filterBrands(brands,{reference:'direct'}).length,43);
  assert.equal(filterBrands(brands,{reference:'page'}).length,7);
  assert.equal(filterBrands(brands,{reference:'page',query:'unimed',status:'pending'}).length,1);
  assert.deepEqual(filterBrands(brands,{reference:'page',status:'available'}),[]);
});
