import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, lstat, realpath } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { parseFlags, filterFlags, validFlagPath } from '../flags-catalog.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const catalog=JSON.parse(await readFile(new URL('../bandeiras-brasil.json',import.meta.url),'utf8'));
const flags=parseFlags(catalog);
const ufCodes=['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
const cityCodes=['4101804','4104808','4105805','4106902','4107652','4108304','4109401','4113700','4115200','4118204','4119905','4125506'];
test('all 27 UFs and the twelve selected Paraná municipalities have distinct stable IBGE IDs',()=>{
  assert.deepEqual(flags.filter(x=>x.tipo==='uf').map(x=>x.uf).sort(),ufCodes.sort());
  assert.ok(flags.filter(x=>x.tipo==='municipio').length>=12);
  const present=new Set(flags.filter(x=>x.tipo==='municipio').map(x=>x.id));
  for(const id of cityCodes)assert.ok(present.has(id),id);
  assert.equal(new Set(flags.map(x=>x.id)).size,flags.length);
  assert.ok(flags.every(x=>x.tipo==='uf'?/^\d{2}$/.test(x.id):x.uf==='PR'&&/^41\d{5}$/.test(x.id)));
});
test('filters by name, region, UF, type, IBGE ID and file format',()=>{
  assert.equal(filterFlags(flags,{query:'Curitiba',tipo:'municipio'})[0]?.id,'4106902');
  assert.equal(filterFlags(flags,{query:'Parana',tipo:'uf'}).filter(x=>x.uf==='PR').length,1);
  assert.equal(filterFlags(flags,{query:'4106902'})[0]?.nome,'Curitiba');
  assert.deepEqual(filterFlags(flags,{query:'inexistente'}),[]);
  assert.ok(filterFlags(flags,{tipo:'uf',formato:'image/svg+xml'}).every(x=>x.tipo==='uf'&&x.arquivo.tipo_mime==='image/svg+xml'));
});
test('validates attribution, institutional and Commons sources, paths, hashes, file signatures and no unregistered assets',async()=>{
  const paths=new Set();
  for(const b of flags){
    const a=b.arquivo;
    for(const u of [b.fonte_ibge,b.referencia_oficial,a.fonte,a.licenca_fonte,a.url_original]){
      const parsed=new URL(u);
      assert.equal(parsed.protocol,'https:');assert.ok(!parsed.username&&!parsed.password);
    }
    assert.equal(new URL(a.fonte).hostname,'commons.wikimedia.org');
    assert.equal(new URL(a.url_original).hostname,'upload.wikimedia.org');
    assert.match(a.licenca,/Domínio público/);assert.ok(a.autor&&a.restricoes&&a.alteracao&&a.data_conferencia);
    const rel=validFlagPath(b);assert.ok(rel,b.nome);assert.ok(!paths.has(rel));paths.add(rel);
    const abs=path.join(root,rel);assert.ok((await lstat(abs)).isFile());assert.ok((await realpath(abs)).startsWith(path.join(root,'assets','bandeiras')+path.sep));
    const bytes=await readFile(abs);
    assert.equal(bytes.length,a.tamanho_bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256,b.nome);
    assert.match(a.sha1_origem,/^[a-f0-9]{40}$/);
    if(a.alteracao.startsWith('Nenhuma'))assert.equal(createHash('sha1').update(bytes).digest('hex'),a.sha1_origem);
    if(a.tipo_mime==='image/svg+xml'){
      const svg=bytes.toString('utf8');
      assert.match(svg,/<svg\b/);
      assert.doesNotMatch(svg,/<!(?:DOCTYPE|ENTITY)|<\?xml-stylesheet|<(?:script|foreignObject|iframe|object|embed)\b|\son\w+\s*=|@import|javascript\s*:/i,b.nome);
      for(const match of svg.matchAll(/\b(?:xlink:)?href\s*=\s*["']([^"']+)["']/gi))assert.ok(match[1].startsWith('#')||/^data:image\/(?:png|jpeg|webp);base64,/i.test(match[1]),b.nome);
    }else if(a.tipo_mime==='image/png')assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    else assert.equal(bytes.subarray(0,3).toString('hex'),'ffd8ff');
  }
  for(const folder of ['uf','municipios-pr'])for(const entry of await readdir(path.join(root,'assets','bandeiras',folder),{withFileTypes:true})){
    assert.ok(entry.isFile());assert.ok(paths.has('assets/bandeiras/'+folder+'/'+entry.name),entry.name);
  }
});
test('rejects remote and unsafe paths',()=>{
 const b=flags[0];
 for(const p of ['https://example.com/x.svg','../../secret.svg','assets/bandeiras/uf/../pr.svg','assets/bandeiras/uf/xx.svg','assets/bandeiras/uf/ac.html'])assert.equal(validFlagPath({...b,arquivo:{...b.arquivo,caminho:p}}),null);
 assert.throws(()=>parseFlags({bandeiras:null}));
});
