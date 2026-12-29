import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateCatalog, isHttpsUrl } from '../scripts/catalog-validation.mjs';
const realCatalog = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));
const fixture = () => ({ brands: [structuredClone(realCatalog.brands[0])] });
const authorize = brand => Object.assign(brand.logo, {
  redistribution: 'autorizada', permission_source: 'https://example.com/licenca',
  permission_note: 'Permissão expressa para redistribuição.', local_path: 'assets/brands/demo.svg',
});
test('validates real catalog and supports additional brands, categories and optional CNPJs', () => {
  assert.deepEqual(validateCatalog(realCatalog), []);
  const data = fixture();
  data.brands.push({ ...structuredClone(data.brands[0]), id: 'empresa-nova', category: 'Nova categoria', cnpj: 'AB.CDE.123/0001-00' });
  authorize(data.brands[1]);
  assert.deepEqual(validateCatalog(data), []);
});
test('rejects duplicate IDs and invalid CNPJ format', () => {
  const data = fixture();
  data.brands.push(structuredClone(data.brands[0]));
  assert.ok(validateCatalog(data).some(e => e.includes('duplicado')));
  data.brands[0].cnpj = '123';
  assert.ok(validateCatalog(data).some(e => e.includes('cnpj')));
});
test('refuses insecure or misleading URLs', () => {
  for (const url of ['http://example.com', 'https://user:secret@example.com/', 'https://', 'javascript:alert(1)', '//example.com', 'https://example.com\\abc', 'https:///']) {
    assert.equal(isHttpsUrl(url), false, url);
    const data = fixture(); data.brands[0].logo.url = url;
    assert.ok(validateCatalog(data).some(e => e.includes('logo.url')), url);
  }
});
test('refuses any local logo lacking explicit authorization or evidence', () => {
  const data = fixture(), brand = data.brands[0]; brand.logo.local_path = 'assets/brands/demo.svg';
  assert.ok(validateCatalog(data).some(e => e.includes('sem autorização')));
  authorize(brand);
  brand.logo.permission_source = null;
  assert.ok(validateCatalog(data).some(e => e.includes('autorização exige fonte')));
});
test('refuses ambiguous or dangerous local paths', () => {
  for (const p of ['../demo.svg','assets/brands/../demo.svg','assets/brands//demo.png','https://example.com/logo.svg','assets/brands/demo.html','assets/brands/demo.svg?x','assets/brands/%2e%2e.svg','assets/other/demo.svg',null]) {
    const data = fixture(); authorize(data.brands[0]); data.brands[0].logo.local_path = p;
    assert.ok(validateCatalog(data).some(e => e.includes('caminho local')), p);
  }
});
test('refuses unknown status, impossible date and duplicate local assets', () => {
  const data = fixture();
  data.brands[0].logo.redistribution = 'talvez';
  data.brands[0].checked_at = '2026-02-30';
  assert.equal(validateCatalog(data).filter(e => e.includes('status desconhecido') || e.includes('data ISO')).length, 2);
  data.brands[0].checked_at = '2026-02-28';
  authorize(data.brands[0]);
  data.brands.push({ ...structuredClone(data.brands[0]), id:'outro' });
  assert.ok(validateCatalog(data).some(e => e.includes('arquivo de imagem duplicado')));
});

test('a pending brand may have no logo kind but must have source and checked date', () => {
  const data = fixture(), logo = data.brands[0].logo;
  logo.kind = null;
  logo.url = null;
  logo.reference_status = 'pagina_oficial_identificada';
  assert.deepEqual(validateCatalog(data), []);
  authorize(data.brands[0]);
  assert.ok(validateCatalog(data).some(e => e.includes('logo.kind')));
  logo.source = null;
  logo.checked_at = null;
  assert.ok(validateCatalog(data).some(e => e.includes('logo.source')));
  assert.ok(validateCatalog(data).some(e => e.includes('logo.checked_at')));
});

test('digital services require paid-offer evidence', () => {
  const data=fixture();
  data.brands[0].category='Streaming';
  assert.ok(validateCatalog(data).some(e=>e.includes('billing.mode')));
  data.brands[0].billing={mode:'gratuito',source:'https://example.com/',checked_at:'2026-12-29'};
  assert.ok(validateCatalog(data).some(e=>e.includes('billing.mode')));
  data.brands[0].billing.mode='assinatura';
  assert.deepEqual(validateCatalog(data),[]);
  data.brands[0].billing.source=null;
  assert.ok(validateCatalog(data).some(e=>e.includes('billing.source')));
});
