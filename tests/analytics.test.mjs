import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPageview, ENDPOINT, WEBSITE_ID } from '../analytics.mjs';
const page = new URL('https://danielsartoreli.github.io/logos-parana/?busca=dado-privado#fragmento');
const blocked = [
  new URL('http://danielsartoreli.github.io/logos-parana/'),
  new URL('https://example.org/logos-parana/'),
  new URL('https://danielsartoreli.github.io/logos-parana/privado'),
  new URL('https://danielsartoreli.github.io/controle-estoque-ti/')
];

test('only the public page is eligible; no query, hash, user data or distinct ID', () => {
  const result = buildPageview(page);
  assert.deepEqual(result, { type: 'event', payload: {
    website: WEBSITE_ID, hostname: 'danielsartoreli.github.io',
    url: '/logos-parana/', title: 'Logos Paraná · Marcas'
  }});
  for (const location of blocked) assert.equal(buildPageview(location), null);
  for (const privacy of [{doNotTrack:'1'}, {doNotTrack:'yes'}, {globalPrivacyControl:true}]) {
    assert.equal(buildPageview(page, privacy), null);
  }
});
test('explicit consent only, persisted preference, one attempt per load, no credentials or referrer', async () => {
  const { initializeAnalytics } = await import('../analytics.mjs?consent');
  const values = new Map();
  const requests = [];
  const control = new EventTarget();
  control.checked = false;
  control.disabled = true;
  const options = {
    location: page, privacy: {},
    storage: { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) },
    send: (...args) => { requests.push(args); return Promise.resolve({ok:true}); }
  };
  const dispose = initializeAnalytics(control, options);
  assert.equal(control.disabled, false);
  assert.equal(control.checked, false);
  assert.equal(requests.length, 0);
  control.checked = true;
  control.dispatchEvent(new Event('change'));
  assert.equal(requests.length, 1);
  const [url, req] = requests[0];
  assert.equal(url, ENDPOINT);
  assert.equal(req.method, 'POST');
  assert.equal(req.credentials, 'omit');
  assert.equal(req.referrerPolicy, 'no-referrer');
  assert.equal(req.redirect, 'error');
  assert.deepEqual(JSON.parse(req.body), buildPageview(page));
  control.checked = false;
  control.dispatchEvent(new Event('change'));
  assert.deepEqual([...values.values()], ['no']);
  control.checked = true;
  control.dispatchEvent(new Event('change'));
  assert.equal(requests.length, 1);
  dispose();
  assert.deepEqual([...values.values()], ['yes']);
  const { initializeAnalytics: nextPage } = await import('../analytics.mjs?next');
  nextPage(control, options);
  assert.equal(requests.length, 2);
});
test('browser privacy preferences prevent even stored consent from sending', async () => {
  const { initializeAnalytics } = await import('../analytics.mjs?privacy');
  const control = new EventTarget();
  control.disabled = true;
  const storage = { getItem: () => 'yes' };
  const send = () => assert.fail('must not send');
  initializeAnalytics(control, {location:page,privacy:{globalPrivacyControl:true},storage,send});
  assert.equal(control.disabled,true);
  initializeAnalytics(control, {location:blocked[1],privacy:{},storage,send});
  assert.equal(control.disabled,true);
});

test('flags page is separately reported', () => {
  const location = new URL('https://danielsartoreli.github.io/logos-parana/bandeiras.html?foo=bar#test');
  assert.equal(buildPageview(location).payload.url, '/logos-parana/bandeiras.html');
});
