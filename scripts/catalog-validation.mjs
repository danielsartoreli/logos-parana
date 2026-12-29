const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOGO_PATH = /^assets\/brands\/[a-z0-9][a-z0-9-]*\.(?:png|webp|jpe?g|svg)$/i;
const CNPJ = /^(?:[A-Z0-9]{12}[0-9]{2}|[A-Z0-9]{2}\.[A-Z0-9]{3}\.[A-Z0-9]{3}\/[A-Z0-9]{4}-[0-9]{2})$/;
const statuses = new Set(['pendente_de_verificacao', 'autorizada', 'nao_autorizada']);
function isText(value) { return typeof value === 'string' && value.trim().length > 0; }
export function isHttpsUrl(value) {
  if (typeof value !== 'string' || !/^https:\/\/[^/]/i.test(value) || /[\s\\]/u.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}
export function validateCatalog(payload) {
  const errors = [];
  if (!Array.isArray(payload?.brands) || !payload.brands.length) return ['brands: esperado catálogo não vazio'];
  const seen = new Set();
  const paths = new Map();
  for (const [i, brand] of payload.brands.entries()) {
    const prefix = 'brands[' + i + ']';
    const check = (ok, field, message) => { if (!ok) errors.push(prefix + '.' + field + ': ' + message); };
    if (!brand || typeof brand !== 'object') { check(false, 'record', 'registro inválido'); continue; }
    check(typeof brand.id === 'string' && ID.test(brand.id), 'id', 'identificador inválido');
    check(!seen.has(brand.id), 'id', 'identificador duplicado');
    seen.add(brand.id);
    for (const field of ['name', 'category', 'website_status']) check(isText(brand[field]), field, 'texto obrigatório');
    for (const field of ['website', 'source']) check(isHttpsUrl(brand[field]), field, 'URL HTTPS absoluta sem credenciais obrigatória');
    for (const field of ['brand_guide', 'press_page']) check(brand[field] === null || isHttpsUrl(brand[field]), field, 'URL HTTPS ou null');
    check(brand.cnpj === null || (typeof brand.cnpj === 'string' && CNPJ.test(brand.cnpj)), 'cnpj', 'CNPJ em formato válido ou null');
    check(isDate(brand.checked_at), 'checked_at', 'data ISO válida obrigatória');
    if (['Streaming', 'Inteligência artificial'].includes(brand.category)) {
      const billing=brand.billing;
      check(Boolean(billing) && ['assinatura','uso','plano_compartilhado','plano_compartilhado_ou_uso','assinatura_ou_uso','licenca_empresarial'].includes(billing.mode), 'billing.mode', 'serviço digital exige modalidade paga');
      check(isHttpsUrl(billing?.source), 'billing.source', 'fonte de cobrança HTTPS exigida');
      check(isDate(billing?.checked_at), 'billing.checked_at', 'data de revisão obrigatória');
    }
    const logo = brand.logo;
    if (!logo || typeof logo !== 'object') { check(false, 'logo', 'objeto obrigatório'); continue; }
    for (const field of ['rights_holder', 'reference_status']) check(isText(logo[field]), 'logo.' + field, 'texto obrigatório');
    check(isText(logo.kind) || (logo.kind === null && logo.redistribution === 'pendente_de_verificacao'), 'logo.kind', 'tipo de referência obrigatório ou null quando pendente');
    check(isHttpsUrl(logo.source), 'logo.source', 'URL HTTPS obrigatória');
    check(isDate(logo.checked_at), 'logo.checked_at', 'data ISO válida obrigatória');
    check(logo.url === null || isHttpsUrl(logo.url), 'logo.url', 'URL HTTPS ou null');
    check(logo.permission_source === null || isHttpsUrl(logo.permission_source), 'logo.permission_source', 'URL HTTPS ou null');
    check(logo.content_type == null || (typeof logo.content_type === 'string' && /^image\/[a-z0-9.+-]+$/i.test(logo.content_type)), 'logo.content_type', 'tipo de imagem ou null');
    check(statuses.has(logo.redistribution), 'logo.redistribution', 'status desconhecido');
    check(logo.permission_note == null || isText(logo.permission_note), 'logo.permission_note', 'nota de permissão inválida');
    if (logo.redistribution === 'autorizada') {
      check(isText(logo.permission_note), 'logo.permission_note', 'autorização exige nota de permissão');
      check(isHttpsUrl(logo.permission_source), 'logo.permission_source', 'autorização exige fonte HTTPS');
      check(typeof logo.local_path === 'string' && LOGO_PATH.test(logo.local_path), 'logo.local_path', 'autorização exige caminho local assets/brands/<arquivo de imagem>');
      if (typeof logo.local_path === 'string' && LOGO_PATH.test(logo.local_path)) {
        const key = logo.local_path.toLowerCase();
        check(!paths.has(key), 'logo.local_path', 'arquivo de imagem duplicado');
        paths.set(key, brand.id);
      }
    } else check(logo.local_path === null, 'logo.local_path', 'sem autorização não pode distribuir arquivo local');
  }
  return errors;
}
