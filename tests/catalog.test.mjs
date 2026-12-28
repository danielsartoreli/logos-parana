import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { categoriesOf, filterBrands, initials, isAvailable, localLogo, normalize, parseCatalog, safeExternalUrl } from '../catalog.js';

const payload = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));
const brands = parseCatalog(payload);
test('catalog contains at least 50 brands and all 8 initial categories', () => {
  assert.ok(brands.length >= 50);
  assert.ok(categoriesOf(brands).length >= 8);
  assert.equal(new Set(brands.map(brand => brand.id)).size, brands.length);
});
test('searches names, categories and accented text', () => {
  assert.equal(filterBrands(brands,{ query:'CoPeL' })[0].name,'Copel');
  assert.ok(filterBrands(brands,{ query:'farmacias' }).every(brand => normalize(brand.category).includes('farmacias')));
  assert.deepEqual(filterBrands(brands,{ query:'xyz-marca-inexistente' }),[]);
  assert.ok(filterBrands(brands,{ category:'Serviços essenciais' }).some(brand => brand.id === 'copel'));
});
test('combines filters and lists only available local logos', () => {
  const fixture = { name:'Demo', category:'Saúde', logo:{ redistribution:'autorizada', permission_source:'https://example.com/licenca', local_path:'assets/logos/demo.svg' }};
  assert.equal(localLogo(fixture.logo),'assets/logos/demo.svg');
  assert.equal(isAvailable(fixture),true);
  assert.deepEqual(filterBrands([...brands,fixture],{query:'demo',category:'Saúde',status:'available'}),[fixture]);
  assert.ok(filterBrands(brands,{status:'pending'}).every(brand => !isAvailable(brand)));
  assert.equal(localLogo({local_path:'assets/logos/test.svg',redistribution:'pendente_de_verificacao'}),null);
  assert.equal(localLogo({...fixture.logo, permission_source:null}),null);
  for (const malicious of ['../secret.svg','assets/../secret.svg','https://example.com/x.png','assets/x.html','assets//x.svg']) assert.equal(localLogo({...fixture.logo,local_path:malicious}),null);
});
test('validates external sources and neutral initials', () => {
  assert.equal(safeExternalUrl('https://example.com/brand'),'https://example.com/brand');
  for(const value of ['javascript:alert(1)','data:text/html,x','//example.com','https://user:secret@example.com/','']) assert.equal(safeExternalUrl(value),null);
  assert.equal(initials('Super Muffato'),'SM');
  assert.equal(initials('Copel'),'C');
});
test('invalid data is not silently treated as valid', () => {
  assert.throws(() => parseCatalog({ brands: null }));
  assert.deepEqual(parseCatalog({brands:[null,{}, {name:'Demo',category:'Saúde'}]}),[{name:'Demo',category:'Saúde'}]);
});

test('telecom category includes the six new mobile brands and three existing providers', () => {
  const telecom = filterBrands(brands,{ category:'Telefonia e internet' });
  const ids = new Set(telecom.map(brand => brand.id));
  for (const id of ['claro','tim','vivo','correios-celular','nucel','inter-cel','ligga','sercomtel','ampernet']) assert.ok(ids.has(id), id);
  for (const id of ['ligga','sercomtel','ampernet']) assert.ok(!filterBrands(brands,{ category:'Serviços essenciais' }).some(brand => brand.id === id));
  assert.equal(filterBrands(brands,{query:'TIM',category:'Telefonia e internet'})[0]?.id,'tim');
  assert.equal(filterBrands(brands,{query:'nucel',category:'Telefonia e internet'})[0]?.id,'nucel');
  assert.deepEqual(filterBrands(telecom,{status:'available'}),[]);
});
