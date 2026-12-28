// Coleta opcional de visualizações públicas. O ID de site é público, não uma chave de API.
export const WEBSITE_ID = '96fb37c0-0c7b-4a55-b61c-82f20c621946';
export const ENDPOINT = 'https://gateway.umami.is/api/send';
const HOST = 'danielsartoreli.github.io';
const CONSENT_KEY = 'logos-parana-analytics-consent-v1';
const PAGES = new Map([
  ['/logos-parana', ['/logos-parana/', 'Logos Paraná · Marcas']],
  ['/logos-parana/', ['/logos-parana/', 'Logos Paraná · Marcas']],
  ['/logos-parana/index.html', ['/logos-parana/', 'Logos Paraná · Marcas']],
  ['/logos-parana/bandeiras.html', ['/logos-parana/bandeiras.html', 'Logos Paraná · Bandeiras']]
]);

export function buildPageview(location, privacy = {}) {
  if (location.protocol !== 'https:' || location.hostname !== HOST ||
      privacy.doNotTrack === '1' || privacy.doNotTrack === 'yes' ||
      privacy.globalPrivacyControl === true) return null;
  const page = PAGES.get(location.pathname);
  if (!page) return null;
  return { type: 'event', payload: {
    website: WEBSITE_ID, hostname: HOST, url: page[0], title: page[1]
  }};
}

// Envia somente uma visualização por carregamento, sem campos de formulário,
// URL de referência, parâmetros, cookies, identificador persistente ou código remoto.
let attempted = false;
export function initializeAnalytics(control, { location, privacy, storage, send }) {
  const pageview = buildPageview(location, privacy);
  if (!control || !pageview) return () => {};
  let permitted = false;
  try { permitted = storage?.getItem(CONSENT_KEY) === 'yes'; } catch { /* preference may be unavailable */ }
  control.disabled = false;
  control.checked = permitted;
  const track = () => {
    if (attempted || !control.checked) return;
    attempted = true;
    try {
      Promise.resolve(send(ENDPOINT, {
        method: 'POST', mode: 'cors', credentials: 'omit', redirect: 'error',
        referrerPolicy: 'no-referrer', keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageview)
      })).catch(() => {});
    } catch { /* analytics never blocks the page */ }
  };
  const change = () => {
    try { storage?.setItem(CONSENT_KEY, control.checked ? 'yes' : 'no'); } catch { /* preference may be unavailable */ }
    track();
  };
  control.addEventListener('change', change);
  track();
  return () => control.removeEventListener('change', change);
}

export function bindAnalytics(control) {
  let storage;
  try { storage = window.localStorage; } catch { /* no persistence */ }
  return initializeAnalytics(control, {
    location: window.location,
    privacy: { doNotTrack: navigator.doNotTrack || window.doNotTrack, globalPrivacyControl: navigator.globalPrivacyControl },
    storage,
    send: (...args) => fetch(...args)
  });
}
