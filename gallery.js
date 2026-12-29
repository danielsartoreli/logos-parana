import { categoriesOf, filterBrands, isAvailable, localLogo, parseCatalog, safeExternalUrl, referenceType, referenceStats } from './catalog.js';

import { visualReference } from './visual-references.js?v=20261229-1';

const byId = (id) => document.getElementById(id);
const results = byId('results');
const search = byId('search');
const category = byId('category');
const status = byId('status');
const reference = byId('reference');
let brands = [];
let previews = {};
let showPreviews = false;
const previewToggle = byId('preview-toggle');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function appendLink(parent, label, value) {
  const url = safeExternalUrl(value);
  if (!url) return;
  const link = element('a', '', label + ' ↗');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  parent.append(link);
}
function createCard(brand) {
  const card = element('article', 'card');
  const upper = element('div','card-top');
  const logo = element('div','card-logo');
  const file = localLogo(brand.logo);
  const external = visualReference(brand, previews);
  const preview = !file && showPreviews && external;
  const sharedReference = brand.logo?.kind === 'shared_brand_reference';
  function fallback(message) {
    logo.className = 'card-logo placeholder';
    logo.replaceChildren(element('span','placeholder-icon','◇'),element('span','placeholder-label',message));
  }
  if (file || preview) {
    const source = file ? './' + file : external.url;
    function loadImage() {
      const img = document.createElement('img');
      img.alt = (preview && sharedReference ? 'Referência compartilhada para ' : 'Logotipo de ') + brand.name + (preview ? ' (referência externa)' : '');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      logo.className = 'card-logo visual-logo';
      if (preview && external.background === 'dark') logo.classList.add('dark-logo');
      if (preview && external.background === 'copel-orange') logo.classList.add('copel-orange-logo');
      img.addEventListener('error', () => {
        fallback('Imagem indisponível');
        const retry = element('button','preview-retry','Tentar novamente');
        retry.type = 'button';
        retry.setAttribute('aria-label','Tentar carregar logotipo de ' + brand.name);
        retry.addEventListener('click',loadImage,{ once:true });
        logo.append(retry);
      }, { once:true });
      img.src = source;
      logo.replaceChildren(img);
    }
    loadImage();
  } else {
    fallback(external ? 'Prévia externa' : 'Sem prévia');
  }
  const heading = element('div');
  heading.append(element('h3','',brand.name),element('p','card-category',brand.category));
  upper.append(logo,heading);
  const badgeText = file ? 'Logotipo disponível' :
    preview ? (sharedReference ? 'Marca compartilhada · sem licença confirmada' : 'Referência visual · sem licença confirmada') :
    brand.logo?.redistribution === 'pendente_de_verificacao' ? 'Redistribuição pendente' : 'Logotipo não disponibilizado';
  const badge = element('span', file ? 'status available' : 'status', badgeText);
  const type = referenceType(brand.logo);
  const referenceText = type === 'direct'
    ? (brand.logo.reference_status === 'referencia_direta_respondeu_com_tipo_imagem' ? 'Referência direta · tipo de imagem confirmado' : 'Referência direta · identificada no navegador')
    : type === 'page' ? 'Página institucional identificada' : 'Sem referência verificada';
  const referenceBadge = element('p','reference-tag',referenceText);
  const permissionNote = element('p','permission-note', brand.logo?.permission_note ||
    (file ? 'Redistribuição autorizada conforme fonte indicada.' : 'Não há permissão específica de redistribuição confirmada.'));
  const meta = element('p', 'card-meta', brand.cnpj ? 'CNPJ: ' + brand.cnpj : 'CNPJ não verificado');
  const links = element('div','card-links');
  appendLink(links,'Site oficial',brand.website);
  if (brand.billing) appendLink(links,'Planos e cobrança',brand.billing.source);
  appendLink(links,'Fonte',brand.source);
  appendLink(links,'Manual da marca',brand.brand_guide);
  if (type === 'direct') appendLink(links,'Abrir imagem na fonte',brand.logo.url);
  if (type === 'page') appendLink(links,'Página de origem',brand.logo.source);
  appendLink(links,'Imprensa',brand.press_page);
  if (type !== 'page' && brand.logo?.source && brand.logo.source !== brand.source) appendLink(links,'Origem da imagem',brand.logo.source);
  if (brand.logo?.permission_source) appendLink(links,file ? 'Permissão' : 'Termos/manuais consultados',brand.logo.permission_source);
  card.append(upper,badge,referenceBadge,permissionNote,meta,links);
  return card;
}
function render() {
  const visible = filterBrands(brands, { query: search.value, category: category.value, status:status.value, reference:reference.value });
  results.replaceChildren(...visible.map(createCard));
  byId('results-count').textContent = visible.length + ' de ' + brands.length + ' marcas';
  byId('empty').hidden = visible.length !== 0;
}
async function init() {
  try {
    const response = await fetch('./logos-parana.json', { cache:'no-cache' });
    if (!response.ok) throw new Error('Falha HTTP');
    const data = await response.json();
    brands = parseCatalog(data);
    try {
      const visual = await fetch('./visual-references.json', { cache:'no-cache' });
      if (visual.ok) previews = (await visual.json()).previews ?? {};
    } catch { /* visual references are optional */ }
    byId('preview-total').textContent = brands.filter(brand => visualReference(brand,previews)).length;
    previewToggle.disabled = !brands.some(brand => visualReference(brand,previews));
    try { showPreviews = !previewToggle.disabled && sessionStorage.getItem('logos-parana-preview') === '1'; } catch {}
    previewToggle.checked = showPreviews;
    const categories = categoriesOf(brands);
    for (const name of categories) {
      const option = element('option','',name);
      option.value = name;
      category.append(option);
    }
    byId('total').textContent = brands.length;
    byId('category-total').textContent = categories.length;
    byId('approved-total').textContent = brands.filter(isAvailable).length;
    const counts = referenceStats(brands);
    byId('direct-total').textContent = counts.direct;
    byId('page-total').textContent = counts.page;
    byId('version').textContent = 'Catálogo v' + String(data.version ?? '—');
    render();
  } catch (error) {
    byId('error').hidden = false;
    byId('results-count').textContent = 'Catálogo indisponível';
    byId('version').textContent = 'Versão indisponível';
    search.disabled = category.disabled = status.disabled = reference.disabled = byId('reset').disabled = true;
  }
}
previewToggle.addEventListener('change', () => {
  showPreviews = previewToggle.checked;
  try { sessionStorage.setItem('logos-parana-preview', showPreviews ? '1' : '0'); } catch {}
  render();
});
search.addEventListener('input', render);
category.addEventListener('change', render);
status.addEventListener('change', render);
reference.addEventListener('change', render);
byId('reset').addEventListener('click', () => {
  search.value = category.value = status.value = reference.value = '';
  render();
  search.focus();
});
init();
