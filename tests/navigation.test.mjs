import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('both galleries have prominent consistent links for brands, flags and repository', async()=>{
  for(const [file,anchor,other] of [['index.html','#directory-title','./bandeiras.html'],['bandeiras.html','#flags-title','./']]){
    const page=await readFile(new URL('../'+file,import.meta.url),'utf8');
    const nav=page.match(/<nav class="wrap project-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav,file);
    assert.equal((nav.match(/class="nav-card"/g)||[]).length,3);
    assert.equal((nav.match(/aria-current="page"/g)||[]).length,1);
    assert.ok(nav.includes(`href="${anchor}" aria-current="page"`));
    assert.ok(nav.includes(`href="${other}"`));
    assert.ok(nav.includes('href="https://github.com/danielsartoreli/logos-parana"'));
    assert.ok(page.includes('id="'+anchor.slice(1)+'"'));
    assert.ok(page.includes('gallery.css?v=20261229-1'));
    assert.ok(page.indexOf(nav)<page.indexOf('<h1>'));
  }
});
