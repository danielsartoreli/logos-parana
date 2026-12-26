import { parseCatalog } from './catalog.js';

const columns = [
  ['id', brand => brand.id],
  ['nome', brand => brand.name],
  ['categoria', brand => brand.category],
  ['site', brand => brand.website],
  ['fonte', brand => brand.source],
  ['cnpj', brand => brand.cnpj],
  ['manual_marca', brand => brand.brand_guide],
  ['imprensa', brand => brand.press_page],
  ['imagem_candidata', brand => brand.logo?.url],
  ['origem_da_imagem', brand => brand.logo?.source],
  ['situacao_referencia', brand => brand.logo?.reference_status],
  ['redistribuicao', brand => brand.logo?.redistribution],
  ['fonte_permissao', brand => brand.logo?.permission_source],
  ['observacao_permissao', brand => brand.logo?.permission_note],
  ['verificado_em', brand => brand.checked_at],
];

// Evita fórmulas executáveis em planilhas. JSON preserva o valor original.
export function escapeCsvCell(value) {
  let text = String(value ?? '');
  if (/^[\s\uFEFF]*[=+\-@]/u.test(text) || /^[\t\r\n]/u.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

export function catalogToCsv(payload) {
  const brands = parseCatalog(payload);
  const row = values => values.map(escapeCsvCell).join(';');
  return '\uFEFF' + [
    row(columns.map(([header]) => header)),
    ...brands.map(brand => row(columns.map(([, getter]) => getter(brand)))),
  ].join('\r\n') + '\r\n';
}
