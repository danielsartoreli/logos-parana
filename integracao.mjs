/**
 * Utilitários de catálogo de marcas. URLs candidatas são somente referências,
 * nunca usadas automaticamente como imagens.
 */
export function normalizeName(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
export function findBrand(catalog, value) {
  const q=normalizeName(value);
  if (!q||!Array.isArray(catalog?.brands)) return null;
  return catalog.brands.find(b => normalizeName(b.name) === q || normalizeName(b.id) === q) ?? null;
}
export function approvedLogo(brand) {
  const l=brand?.logo;
  if (l?.redistribution !== 'autorizada'|| !/^https:\/\//i.test(l.permission_source ?? '')|| !/^assets\/brands\/[a-z0-9][a-z0-9-]*\.(?:png|webp|jpg|jpeg|svg)$/i.test(l.local_path ?? '')) return null;
  return l.local_path;
}

const transactionAliases = Object.freeze({
  copel: ['copel distribuicao'],
  sanepar: ['companhia de saneamento do parana'],
  'o-boticario': ['boticario'],
  claro: ['claro movel', 'claro controle', 'claro pre', 'claro pos'],
  tim: ['tim controle', 'tim pre', 'tim black'],
  vivo: ['vivo movel', 'vivo controle', 'vivo pre', 'vivo pos'],
  sercomtel: ['sercomtel movel', 'sercomtel celular'],
  'correios-celular': ['celular correios'],
  nucel: ['nu cel'],
  'inter-cel': ['intercel'],
  mcdonalds: ['mc donalds', 'mc donald s'],
  'burger-king': ['burguer king'],
  'c6-bank': ['c6', 'banco c6'],
  itau: ['itaucard', 'itau unibanco', 'banco itau'],
  'btg-pactual': ['btg', 'btg banking'],
  'banco-pan': ['pan', 'banco pan'],
  bradesco: ['banco bradesco'],
  'banco-do-brasil': ['bb'],
  santander: ['banco santander'],
  'banco-inter': ['inter', 'inter bank'],
  caixa: ['caixa', 'caixa economica', 'caixa tem', 'cef'],
  nubank: ['nu bank', 'nu pagamentos'],
  pagbank: ['pagseguro', 'pag seguro', 'pag bank'],
  picpay: ['pic pay'],
  'mercado-pago': ['mercadopago'],
  neon: ['neon pagamentos'],
  infinitepay: ['infinite pay', 'cloudwalk'],
  '99pay': ['99 pay'],
  safra: ['safra'],
  'prime-video': ['amazon prime video','amazon prime','primevideo'],
  'disney-plus': ['disney plus'],
  'hbo-max': ['hbo','max streaming'],
  globoplay: ['globo play'],
  'apple-tv': ['apple tv plus'],
  'paramount-plus': ['paramount plus'],
  'youtube-premium': ['youtube','yt premium'],
  'youtube-music': ['yt music'],
  spotify: ['spotify premium'],
  'amazon-music': ['amazon music unlimited'],
  'apple-music': ['apple music individual','apple music familiar'],
  'claro-tv-plus': ['claro tv plus'],
  'sky-plus': ['sky plus','sky mais'],
  twitch: ['twitch','twitch turbo'],
  notebooklm: ['notebooklm','gemini notebook'],
  chatgpt: ['chat gpt','chatgpt plus','chatgpt pro','chatgpt business','chatgpt team'],
  codex: ['openai codex'],
  claude: ['claude pro','claude max'],
  'claude-code': ['anthropic claude code'],
  gemini: ['gemini','gemini advanced','gemini pro'],
  antigravity: ['antigravity','antgravty'],
  'github-copilot': ['github copilot pro'],
  'microsoft-copilot': ['microsoft copilot pro'],
  perplexity: ['perplexity pro'],
  grok: ['supergrok'],
  mistral: ['mistral','le chat','mistral ai'],
  'adobe-firefly': ['firefly'],
  canva: ['canva pro'],
  'hugging-face': ['huggingface'],
  'nvidia-nim': ['nvidia nim api'],
  openrouter: ['open router'],
});
const transactionPrefix = /^(?:fatura|pagamento|pix|debito|compra|boleto|conta|mensalidade|tarifa|recarga|cartao|assinatura)(?: (?:de|da|do|para))? /;
const numericSuffix = /(?: (?:0?[1-9]|1[0-2]) (?:19|20)\d{2}| (?:19|20)\d{2} (?:0?[1-9]|1[0-2]))$/;

export function findTransactionBrand(catalog, value) {
  const q = normalizeName(value);
  if (!q || !Array.isArray(catalog?.brands)) return null;
  const candidates = new Set([q]);
  if (transactionPrefix.test(q)) {
    const description = q.replace(transactionPrefix, '');
    candidates.add(description);
    candidates.add(description.replace(numericSuffix, ''));
  }
  const matches = catalog.brands.filter(brand => {
    const names = [brand.name, brand.id, ...(Object.hasOwn(transactionAliases, brand.id) ? transactionAliases[brand.id] : [])].map(normalizeName).filter(Boolean);
    return names.some(name => candidates.has(name));
  });
  return matches.length === 1 ? matches[0] : null;
}
