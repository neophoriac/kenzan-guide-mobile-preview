const boardAsset = globalThis.document?.currentScript?.src;
let request;
let rejected = false;

export function loadShogiLibrary({ document = globalThis.document, retry = false } = {}) {
  if (retry && rejected) {
    rejected = false;
    request = undefined;
  }
  request ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(boardAsset ? 'shogi-library.js' : 'assets/shogi-library.js', boardAsset || document.baseURI);
    script.onload = () => {
      script.remove();
      if (typeof script.mountShogiLibrary === 'function') resolve(script.mountShogiLibrary);
      else reject(new Error('library-entry-missing'));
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
