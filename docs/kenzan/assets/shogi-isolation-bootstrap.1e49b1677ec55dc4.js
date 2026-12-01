// The public shell awaits this script element's ready promise before mounting.
// The normal local-file guide has no isolation bootstrap.
(() => {
  const bootstrap = document.currentScript;
  const scope = new URL('../', bootstrap.src);
  const worker = new URL('shogi-isolation-worker.js', scope).href;
  const reloadKey = `kenzan-shogi-isolation:${scope.pathname}`;
  const isolated = () => window.crossOriginIsolated && typeof SharedArrayBuffer === 'function';

  async function start() {
    try {
      if (isolated()) {
        try { sessionStorage.removeItem(reloadKey); } catch { /* Storage is optional when already isolated. */ }
        return true;
      }

      const url = new URL(location.href);
      const guide = url.pathname === scope.pathname || url.pathname === new URL('index.html', scope).pathname;
      if (!guide || window.top !== window || !window.isSecureContext || !navigator.serviceWorker
          || url.searchParams.get('shogi-isolation') === 'off' || sessionStorage.getItem(reloadKey)) return false;

      if (!await claimGuide()) return false;
      sessionStorage.setItem(reloadKey, '1');
      location.reload();
      // The next document has its own promise. Leave this shell unmounted while it navigates.
      return new Promise(() => {});
    } catch {
      return false;
    }
  }

  async function claimGuide() {
    const serviceWorker = navigator.serviceWorker;
    const lifetime = new AbortController();
    const ownsController = () => serviceWorker.controller?.scriptURL === worker;
    let timeout;
    try {
      const claimed = new Promise(resolve => {
        if (ownsController()) resolve(true);
        serviceWorker.addEventListener('controllerchange', () => {
          if (ownsController()) resolve(true);
        }, { signal: lifetime.signal });
      });
      const deadline = new Promise(resolve => { timeout = setTimeout(() => resolve(false), 2000); });
      const install = async () => {
        const existing = await serviceWorker.getRegistration(scope.href);
        const workers = [serviceWorker.controller, existing?.active, existing?.waiting, existing?.installing];
        if (lifetime.signal.aborted || workers.some(found => found && found.scriptURL !== worker)) return false;
        await serviceWorker.register(worker, { scope: scope.href, updateViaCache: 'none' });
        return claimed;
      };
      return await Promise.race([install(), deadline]);
    } finally {
      clearTimeout(timeout);
      lifetime.abort();
    }
  }

  bootstrap.ready = start();
})();
