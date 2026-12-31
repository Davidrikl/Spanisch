'use strict';

// Unter GitHub Pages können sich mehrere Apps eine Origin teilen.
const prefix = 'vamos:' + self.registration.scope + ':';
const version = prefix + '1.0.0';
const files = ['index.html', 'style.css', 'data.js', 'app.js', 'manifest.json'];
const url = file => new URL(file, self.registration.scope).href;
const shell = files.map(url);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(shell.map(path => new Request(path, {cache:'reload'})));
    // Erst bei vollständigem Cache auf die neue Version wechseln.
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== version).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  target.search = '';
  target.hash = '';
  const key = target.href === self.registration.scope ? url('index.html') : target.href;
  if (!shell.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const cached = await cache.match(key);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(key, response.clone()).catch(() => {});
    return response;
  })());
});
