'use strict';

const cacheName = 'abcd-lernwelt-v3';
const resources = [
  "/",
  "/landing.js",
  "/landing.css",
  "/index.html",
  "/app.webmanifest",
  "/app-192.png",
  "/app-512.png",
  "/design.css",
  "/pwa.js",
  "/cloud.js",
  "/profile.js",
  "/lernwelt.js",
  "/uebungsmodus.js",
  "/eltern.js",
  "/assets/Fredoka.ttf",
  "/assets/NunitoSans.ttf",
  "/assets/abcd.png",
  "/assets/lesefuchs.png",
  "/assets/sternenfuchs.png",
  "/themen/biologie.js",
  "/themen/deutsch.js",
  "/themen/englisch.js",
  "/themen/gleichungen.js",
  "/themen/mathematik.js",
  "/themen/uebungen.js",
  "/lernmethoden/inhalte.js",
  "/lernmethoden/lerninhalte-vorlage.json",
  "/lernmethoden/lernmethoden.css",
  "/lernmethoden/lernmethoden.js",
  "/lernmethoden/standarddaten.js",
  "/ABCD-Fortschritt-und-Erfolge/abcd-logo.png",
  "/ABCD-Fortschritt-und-Erfolge/erfolge.html",
  "/ABCD-Fortschritt-und-Erfolge/faecher-verknuepfung.js",
  "/ABCD-Fortschritt-und-Erfolge/fortschritt.html",
  "/ABCD-Fortschritt-und-Erfolge/fuchs-erfolge.png",
  "/ABCD-Fortschritt-und-Erfolge/lernapp.css",
  "/ABCD-Fortschritt-und-Erfolge/lernapp.js"
];
const paths = new Set(resources);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(resources)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('abcd-lernwelt-') && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  // Nur öffentliche App-Dateien, keine Profile, Anmeldecodes oder Health-Antworten.
  if (request.method !== 'GET' || url.origin !== self.location.origin || !paths.has(url.pathname)) return;
  event.respondWith((async () => {
    try {
      return await fetch(request);
    } catch {
      const cache = await caches.open(cacheName);
      const offline = await cache.match(url.pathname);
      return offline || Response.error();
    }
  })());
});
