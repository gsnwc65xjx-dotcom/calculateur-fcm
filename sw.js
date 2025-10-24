// Nom du cache
const CACHE_NAME = 'fcm-cache-v1';

// Fichiers à mettre en cache
const FILES_TO_CACHE = [
  '.', // C'est un alias pour index.html
  'index.html',
  'manifest.json'
  // Note : Le sw.js est mis en cache automatiquement.
  // Si vous aviez des icônes, CSS ou autres JS, ajoutez-les ici.
  // 'icon-192.png',
  // 'icon-512.png'
];

// 1. Installation du Service Worker (Mise en cache)
self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Mise en cache des fichiers');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. Activation (Nettoyage des anciens caches si besoin)
self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
  self.clients.claim();
});

// 3. Interception des requêtes (Servir depuis le cache)
self.addEventListener('fetch', (evt) => {
  evt.respondWith(
    caches.match(evt.request).then((response) => {
      // Si on a en cache, on sert le cache. Sinon, on va sur le réseau.
      return response || fetch(evt.request);
    })
  );
});
