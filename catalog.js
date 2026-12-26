export function normalize(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}
export function safeExternalUrl(value) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
export const initials = (name) => String(name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => Array.from(word)[0]?.toLocaleUpperCase('pt-BR')).join('') || '—';
export function localLogo(logo) {
  // The presence of a filepath is not, by itself, authorization. Require explicit status and evidence.
  if (logo?.redistribution !== 'autorizada' || !safeExternalUrl(logo.permission_source)) return null;
  const path = logo.local_path;
  if (typeof path !== 'string' || !/^(?:assets|logos)\/[a-zA-Z0-9/_-]+\.(?:png|svg|webp|jpe?g)$/i.test(path) || path.includes('//')) return null;
  return path;
}
export const isAvailable = (brand) => Boolean(localLogo(brand?.logo));
export function categoriesOf(brands) {
  return [...new Set(brands.map(brand => brand.category).filter(Boolean))].sort((a,b) => a.localeCompare(b, 'pt-BR'));
}
export function filterBrands(brands, { query = '', category = '', status = '' } = {}) {
  const search = normalize(query);
  return brands.filter(brand => {
    const matches = [brand.name, brand.id, brand.category, brand.cnpj, brand.cnpj?.replace?.(/\D/g, '')].map(normalize).some(value => value.includes(search));
    const available = isAvailable(brand);
    return matches && (!category || category === brand.category) && (!status || (status === 'available' ? available : !available));
  });
}
export function parseCatalog(payload) {
  if (!payload || !Array.isArray(payload.brands)) throw new Error('Catálogo inválido');
  return payload.brands.filter(brand => brand && typeof brand.name === 'string' && brand.name.trim() && typeof brand.category === 'string');
}
