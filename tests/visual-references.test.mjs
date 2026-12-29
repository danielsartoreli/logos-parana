import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { visualReference } from '../visual-references.js';
import { isAvailable } from '../catalog.js';
const {brands} = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url)));
const {previews} = JSON.parse(await readFile(new URL('../visual-references.json', import.meta.url)));
test('every visual reference is tied to a known catalog brand and never implies file availability', ()=>{
  const ids = brands.filter(b=>visualReference(b,previews)).map(b=>b.id);
  assert.equal(ids.length,Object.keys(previews).length);
  assert.equal(ids.length, brands.length);
  for(const id of ['copel','sanepar','claro','tim']) assert.ok(ids.includes(id));
  for(const id of ['ligga','tozetto','compagas']) assert.ok(ids.includes(id));
  assert.ok(brands.every(b=>!isAvailable(b)));
});
test('rejects references with unrelated URLs, invalid schemes, credentials and backgrounds', ()=>{
  const b=brands.find(b=>b.id==='copel'); const ref=previews.copel;
  for (const change of [{url:'http://example.com/logo.png'},{url:'javascript:alert(1)'},{url:'https://example.com/logo.png'},{source:'https://example.com'},{url:'https://user:pass@example.com/logo.svg'},{background:'bad'}])
    assert.equal(visualReference(b,{copel:{...ref,...change}}),null);
});

test('five food chains and recovered existing references are tied to identifiable images', ()=>{
  for(const id of ['mcdonalds','burger-king','subway','kfc','pizza-hut','madero','jeronimo-burger','vivo','urbs']){
    const b=brands.find(b=>b.id===id);
    assert.ok(b,id);
    assert.ok(visualReference(b,previews),id);
    assert.equal(isAvailable(b),false,id);
  }
  assert.equal(brands.filter(b=>b.category==='Alimentação').length,8);
});

test('finance expansion has 19 new brands and 19 reviewed external references', () => {
  const ids=['bradesco','c6-bank','itau','btg-pactual','banco-pan','picpay','mercado-pago','banco-do-brasil','santander','pagbank','banco-inter','neon','caixa','nubank','infinitepay','99pay','sicoob','sicredi','safra'];
  const finance=brands.filter(b=>b.category==='Finanças e cooperativas');
  assert.equal(finance.length,23);
  for(const id of ids){
    const b=finance.find(b=>b.id===id);
    assert.ok(b,id);
    assert.equal(b.logo.local_path,null);
    assert.equal(isAvailable(b),false);
    assert.equal(Boolean(visualReference(b,previews)),true,id);
  }
});

test('streaming and AI groups have validated external references but no redistributable files', () => {
  for(const [cat,n] of [['Streaming',21],['Inteligência artificial',31]]) {
    const group=brands.filter(b=>b.category===cat);
    assert.equal(group.length,n);
    for(const b of group){
      assert.ok(visualReference(b,previews),b.id);
      assert.equal(b.logo.local_path,null);
      assert.equal(isAvailable(b),false);
    }
  }
});

test('updated identities and shared mobile references are explicit', () => {
  const get=id=>brands.find(b=>b.id===id);
  assert.equal(get('caixa').brand_guide,'https://marca.caixa.gov.br/caixa/marca');
  assert.match(get('caixa').logo.url,/marca-tagline-positiva\.svg$/);
  assert.match(get('caixa').logo.permission_note,/azul e laranja/);
  assert.equal(get('nucel').logo.url,get('nubank').logo.url);
  assert.equal(get('inter-cel').logo.url,get('banco-inter').logo.url);
  for(const id of ['nucel','inter-cel']) {
    assert.equal(get(id).logo.kind,'shared_brand_reference');
    assert.match(get(id).logo.permission_note,/não é logotipo exclusivo|não um logotipo exclusivo/);
  }
});

test('Copel uses the official orange background only for its own white logo', () => {
  const get=id=>brands.find(b=>b.id===id);
  assert.equal(visualReference(get('copel'),previews).background,'copel-orange');
  assert.equal(visualReference(get('sanepar'),{sanepar:{...previews.sanepar,background:'copel-orange'}}),null);
});
