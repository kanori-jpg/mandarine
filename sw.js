'use strict';
/* ============ Zhongwen hors connexion ============
   - Les pages : la version en ligne si le réseau répond vite, sinon celle gardée sur l'appareil.
   - Les scripts et le style (numérotés ?v=) : gardés, et mis à jour quand le numéro change.
   - Les sons : gardés dès qu'on les écoute.
   - Les polices Google : gardées une fois pour toutes. Le reste n'est jamais intercepté. */
const COQUILLE = 'zhongwen-coquille', SONS = 'zhongwen-sons', POLICES = 'zhongwen-polices';
const RACINE = new URL('./', self.registration.scope).href;

self.addEventListener('install', (e) => { e.waitUntil(majCoquille().catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

// Tous les fichiers dont la page a besoin, lus dans index.html
function fichiersDe(html) {
  const urls = new Set([RACINE, new URL('manifest.webmanifest', RACINE).href, new URL('icons/icon-192.png', RACINE).href, new URL('icons/icon-512.png', RACINE).href]);
  for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) urls.add(new URL(m[1], RACINE).href);
  return urls;
}
async function majCoquille(reponse) {
  const rep = reponse || await fetch(RACINE, { cache: 'no-store' });
  if (!rep.ok) return;
  const html = await rep.clone().text();
  const cache = await caches.open(COQUILLE);
  await cache.put(RACINE, rep);
  const voulus = fichiersDe(html), deja = new Set((await cache.keys()).map((r) => r.url));
  await Promise.all([...voulus].filter((u) => !deja.has(u)).map((u) => fetch(u, { cache: 'no-store' }).then((r) => (r.ok ? cache.put(u, r) : null)).catch(() => null)));
  for (const req of await cache.keys()) if (!voulus.has(req.url)) await cache.delete(req);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin && url.href.startsWith(RACINE)) {
    // Les signalements de sons (serveur local) : rien a garder, c'est une reponse du moment
    if (url.pathname.includes('/api/')) return;
    if (req.mode === 'navigate') return e.respondWith(page(e));
    if (/\/audio\/.+\.(mp3|wav|ogg)$/i.test(url.pathname)) return e.respondWith(son(req));
    return e.respondWith(fichier(req));
  }
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return e.respondWith(police(e));
});

// La page : le réseau d'abord (3 secondes), sinon la copie gardée
async function page(e) {
  const cache = await caches.open(COQUILLE);
  try {
    const rep = await Promise.race([
      fetch(RACINE, { cache: 'no-store' }),
      new Promise((_, non) => setTimeout(() => non(new Error('lent')), 3000)),
    ]);
    if (rep && rep.ok) { e.waitUntil(majCoquille(rep.clone())); return rep; }
  } catch { /* hors connexion ou réseau lent */ }
  return (await cache.match(RACINE)) || fetch(e.request);
}
// Les fichiers du site : la copie gardée d'abord (ils changent de numéro ?v= quand ils changent)
async function fichier(req) {
  const cache = await caches.open(COQUILLE);
  const garde = await cache.match(req);
  if (garde) return garde;
  try {
    const rep = await fetch(req);
    if (rep.ok) cache.put(req, rep.clone());
    return rep;
  } catch { return new Response('', { status: 504 }); }
}
// Les sons : gardés dès la première écoute.
// La balise <audio> demande souvent un morceau de fichier (en-tête Range) : la réponse est
// alors un 206 que le cache refuse. Les sons étant petits, on demande toujours le fichier
// entier, par son adresse seule — ainsi il est gardé pour de bon et réécoutable hors connexion.
async function son(req) {
  const cache = await caches.open(SONS);
  const adresse = new URL(req.url).href;
  const garde = await cache.match(adresse);
  if (garde) return garde;
  try {
    const rep = await fetch(adresse, { cache: 'no-store' });
    if (rep.ok && rep.status === 200) await cache.put(adresse, rep.clone());
    return rep;
  } catch {
    return new Response('', { status: 504 });
  }
}
// Les polices Google : gardées une fois pour toutes
async function police(e) {
  const cache = await caches.open(POLICES);
  const garde = await cache.match(e.request);
  if (garde) return garde;
  try {
    const rep = await fetch(e.request);
    if (rep.ok) cache.put(e.request, rep.clone());
    return rep;
  } catch { return new Response('', { status: 504 }); }
}
