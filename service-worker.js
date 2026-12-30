/* RASM 360 Timetable PWA service worker — GitHub Pages subfolder-safe. */
'use strict';
const CACHE_NAME = 'rasm360-timetable-pwa-v3';
const APP_ENTRY = new URL('./index.html', self.registration.scope).href;
const APP_ROOT = new URL('./', self.registration.scope).href;
const APP_ASSETS = [
  APP_ROOT,
  APP_ENTRY,
  new URL('./manifest.webmanifest', self.registration.scope).href,
  new URL('./icons/icon-192.png', self.registration.scope).href,
  new URL('./icons/icon-512.png', self.registration.scope).href
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_ASSETS.map(async url => {
      try { await cache.add(url); }
      catch (error) { console.warn('RASM 360: asset will be cached after first visit:', url, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('rasm360-timetable-pwa-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) ||
               (await caches.match(APP_ROOT)) ||
               (await caches.match(APP_ENTRY)) ||
               new Response('RASM 360 is not available offline yet. Connect to the internet and reopen the app.', {
                 status: 503,
                 headers: { 'Content-Type': 'text/plain; charset=utf-8' }
               });
      }
    })());
    return;
  }

  if (url.pathname.endsWith('/icons/icon-192.png') ||
      url.pathname.endsWith('/icons/icon-512.png') ||
      url.pathname.endsWith('/manifest.webmanifest')) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    })());
  }
});
