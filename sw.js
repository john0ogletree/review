// Keeps the review pages, the review list and the shared files in the browser,
// so the site opens with no network. The network answers first when there is
// one, and a changed file shows on the next visit.

const CACHE = 'review-page-v25';
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const PAGE_CSS = 'https://john0ogletree.github.io/css/review.css';
const SITE = 'https://john0ogletree.github.io/js/site.js?v=1';
const FILES = ['./', './index.html', './review.html', './best.html', './r/avengers-doomsday-2026/', './r/frasier-1993-2004/', './reviews.js', './app.js', './feed.xml'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet and helper script too, so the page keeps
    // its look and theme switch offline. An opaque answer is enough; a
    // failure here does not stop the page cache.
    for (const url of [CSS, PAGE_CSS, SITE]) {
      try {
        const shared = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (shared.ok || shared.type === 'opaque') await cache.put(url, shared);
      } catch (error) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE && key.startsWith('review-page-')).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const shared = request.url === CSS || request.url === PAGE_CSS || request.url === SITE;
  const network = shared
    ? fetch(request, { cache: 'no-cache' })
    : fetch(request);
  event.respondWith(
    network
      .then((response) => {
        const own = new URL(request.url).origin === self.location.origin;
        if (response && (own || shared) && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return withBannerReset(response);
      })
      .catch(() => caches.match(request, { ignoreSearch: true, ignoreVary: true })
        .then((hit) => hit || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
        .then((response) => withBannerReset(response)))
  );
});

// The close button saves a choice that hides the strip on later visits. Put a
// small reset in the page before its own scripts run, so the strip shows again.
const RESET = '<script>try{localStorage.removeItem("jao-eas-hidden")}catch(e){}</script>';

async function withBannerReset(response) {
  if (!response) return Response.error();
  const type = response.headers.get('content-type') || '';
  if (type.indexOf('html') === -1) return response;
  let html = await response.text();
  const head = html.indexOf('<head');
  const end = head === -1 ? -1 : html.indexOf('>', head);
  if (end !== -1) html = html.slice(0, end + 1) + RESET + html.slice(end + 1);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('etag');
  headers.set('content-type', 'text/html; charset=utf-8');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}
