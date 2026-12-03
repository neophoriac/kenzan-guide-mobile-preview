const boardAsset = globalThis.document?.currentScript?.src;
// Each build stamps the board and the Library with one ID (src/shogi-game/build.cjs). A page left open
// across a rebuild still runs the old board, which must not mount a Library built for a different one.
const boardBuild = typeof SHOGI_LIBRARY_BUILD === 'string' ? SHOGI_LIBRARY_BUILD : undefined;
let request;
let rejected = false;

export const isLibraryOutdated = error => error?.message === 'library-outdated';

// The guide page (src/shogi-game/load.js) applies this route once after a reload. It keeps the
// address unchanged, and the page ignores a route older than SHOGI_RESUME_MS, so a reload that was
// canceled or landed elsewhere can't reopen the Library on a later visit.
export const SHOGI_RESUME_KEY = 'kenzan-guide:shogi:resume';
export const SHOGI_RESUME_MS = 15000;

// Reloads the page so the board and the Library come from one build, then returns to `route`: the
// guide's Shogi parameters, such as `dojo-library`, used in place of any in the address.
export function reloadIntoRoute(window, route) {
  try {
    window.sessionStorage.setItem(SHOGI_RESUME_KEY,
      JSON.stringify({ route: new URLSearchParams(route).toString(), at: Date.now() }));
  } catch {
    // Without session storage the reload still recovers, at the address's own route.
  }
  window.location.reload();
}

export function loadShogiLibrary({ document = globalThis.document, retry = false, build = boardBuild } = {}) {
  if (retry && rejected) {
    rejected = false;
    request = undefined;
  }
  request ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const url = new URL(boardAsset ? 'shogi-library.js' : 'assets/shogi-library.js', boardAsset || document.baseURI);
    // Served pages may cache the Library; the build in the URL fetches the one this board was built with.
    if (build && /^https?:$/.test(url.protocol)) url.searchParams.set('build', build);
    script.src = url;
    script.onload = () => {
      script.remove();
      const asset = script.mountShogiLibrary;
      if (typeof asset !== 'function') reject(new Error('library-entry-missing'));
      else if (build && asset.build !== build) reject(new Error('library-outdated'));
      else resolve(asset);
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('library-asset-unavailable'));
    };
    document.head.append(script);
  }).catch(error => {
    rejected = true;
    throw error;
  });
  return request;
}
