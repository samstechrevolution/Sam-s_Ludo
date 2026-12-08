// Sam's Ludo — mode hors ligne pour la version web (GitHub Pages)
// À mettre à côté de index.html. Change le numéro de version à chaque mise à jour du jeu.
const V = 'sams-ludo-v4';
const FILES = ['./', 'index.html', 'icon-192.png', 'confidentialite.html',
  'sons/capture_1.wav','sons/capture_2.wav','sons/capture_3.wav','sons/capture_4.wav','sons/capture_5.wav',
  'sons/double_six.wav',
  'sons/moquerie_1.wav','sons/moquerie_2.wav','sons/moquerie_3.wav','sons/moquerie_4.wav','sons/moquerie_5.wav',
  'sons/six_1.wav','sons/six_2.wav','sons/victoire_1.wav','sons/victoire_2.wav'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; // les appels externes (classement, test de connexion) ne sont pas touchés
  e.respondWith(
    fetch(r)
      .then((res) => { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)).catch(() => {}); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match('index.html')))
  );
});
