// GitHub Pages serves static files without the isolation headers needed by
// threaded Wasm. Keep this worker at the published guide's directory root.
const scope = new URL(self.registration.scope);
const indexPath = new URL('index.html', scope).pathname;
const assetsPath = new URL('assets/', scope).pathname;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

async function withIsolation(request, document) {
  const response = await fetch(request);
  if (!response.ok || response.redirected) return response;

  const headers = new Headers(response.headers);
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  if (document) headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;

  const guide = request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === indexPath);
  if (guide && url.searchParams.get('shogi-isolation') !== 'off') {
    event.respondWith(withIsolation(request, true));
  } else if (request.destination === 'worker' && url.pathname.startsWith(assetsPath)) {
    // The isolated guide's Atlas, search and other workers inherit its policy.
    event.respondWith(withIsolation(request, false));
  }
});
