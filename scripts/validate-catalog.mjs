import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCatalog } from './catalog-validation.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = JSON.parse(await fs.readFile(path.join(root, 'logos-parana.json'), 'utf8'));
const errors = validateCatalog(catalog);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const approved = catalog.brands.filter(b => b.logo.redistribution === 'autorizada');
  for (const brand of approved) {
    const filename = path.join(root, brand.logo.local_path);
    try {
      const stat = await fs.lstat(filename);
      const real = await fs.realpath(filename);
      const actualRoot = await fs.realpath(root);
      if (!stat.isFile() || !real.startsWith(path.join(actualRoot, 'assets', 'brands') + path.sep)) throw new Error('arquivo inválido');
    } catch {
      errors.push(brand.id + ': arquivo autorizado ausente ou fora de assets/brands');
    }
  }
  const directory = path.join(root, 'assets', 'brands');
  let entries = [];
  try { entries = await fs.readdir(directory, { withFileTypes: true }); }
  catch (e) { if (e.code !== 'ENOENT') throw e; }
  const registered = new Set(approved.map(b => b.logo.local_path));
  for (const entry of entries) {
    if (!entry.isFile() || !registered.has('assets/brands/' + entry.name)) errors.push('Arquivo sem registro autorizado: assets/brands/' + entry.name);
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    const categories = new Set(catalog.brands.map(b => b.category)).size;
    const direct = catalog.brands.filter(b => b.logo.url).length;
    console.log('Catálogo válido: ' + catalog.brands.length + ' marcas, ' + categories + ' categorias, ' + direct + ' referências diretas, ' + approved.length + ' imagens autorizadas.');
  }
}
