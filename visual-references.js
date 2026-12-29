// The visual reference is separate from the redistributable asset API.
import { safeExternalUrl } from './catalog.js';

export function visualReference(brand, previews) {
  const ref = Object.hasOwn(previews ?? {}, brand.id) ? previews[brand.id] : null;
  if (!ref || (!['dark','light'].includes(ref.background) && !(brand.id === 'copel' && ref.background === 'copel-orange'))) return null;
  const url = safeExternalUrl(ref.url);
  const source = safeExternalUrl(ref.source);
  // Limit to reviewed HTTPS source URLs matching the catalog, never arbitrary user supplied URLs.
  if (!url?.startsWith('https:') || !source?.startsWith('https:') ||
    url !== safeExternalUrl(brand.logo?.url) || source !== safeExternalUrl(brand.logo?.source)) return null;
  return { url, source, background:ref.background };
}
