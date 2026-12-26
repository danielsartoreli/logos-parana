/**
 * Utilitários de catálogo de marcas. URLs candidatas são somente referências,
 * nunca usadas automaticamente como imagens.
 */
export function normalizeName(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
export function findBrand(catalog, value) {
  const q = normalizeName(value);
  if (!q || !Array.isArray(catalog?.brands)) return null;
  return catalog.brands.find(b => normalizeName(b.name) === q || normalizeName(b.id) === q) ?? null;
}
export function approvedLogo(brand) {
  const l = brand?.logo;
  if (l?.redistribution !== 'autorizada' || !/^https:\/\//i.test(l.permission_source ?? '') || !/^assets\/brands\/[a-z0-9][a-z0-9-]*\.(?:png|webp|jpg|jpeg|svg)$/i.test(l.local_path ?? '')) return null;
  return l.local_path;
}
