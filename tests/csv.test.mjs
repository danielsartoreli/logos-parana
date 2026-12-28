import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { catalogToCsv, escapeCsvCell } from '../csv.js';

const payload = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));

test('exports the entire catalog in Excel-friendly UTF-8 semicolon CSV', () => {
  const csv = catalogToCsv(payload);
  assert.equal(csv.charCodeAt(0), 0xFEFF);
  const rows = csv.slice(1).trimEnd().split('\r\n');
  assert.equal(rows.length, payload.brands.length + 1);
  assert.match(rows[0], /^"id";"nome";"categoria"/);
  assert.match(csv, /"Ítalo Supermercados"/);
  assert.match(csv, /"Copel";"Serviços essenciais"/);
  assert.match(csv, /"TIM";"Telefonia e internet"/);
  assert.match(csv, /"pendente_de_verificacao"/);
});
test('escapes semicolons, quotes, newlines, nulls and spreadsheet formulas', () => {
  assert.equal(escapeCsvCell('Empresa; "Demo"\nParaná'), '"Empresa; ""Demo""\nParaná"');
  assert.equal(escapeCsvCell(null), '""');
  for (const value of ['=1+1', '+123', '-123', '@abc', '  =1', '\tDemo', '\nDemo']) {
    assert.equal(escapeCsvCell(value), '"' + "'" + value + '"');
  }
  assert.equal(escapeCsvCell('00.000.000/0001-00'), '"00.000.000/0001-00"');
});
test('rejects invalid catalog input', () => assert.throws(() => catalogToCsv({ brands:null })));
