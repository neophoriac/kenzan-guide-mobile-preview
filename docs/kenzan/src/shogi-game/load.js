// The guide can be opened directly from disk, where module scripts require a
// server. Load the bundled classic entry only when the board is opened.
let shogiBoardLoad;

function loadShogiBoard(source) {
  shogiBoardLoad ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = source;
    script.onload = () => {
      script.remove();
      if (typeof script.mountShogiBoard === 'function') resolve(script.mountShogiBoard);
      else reject(new Error('The board did not initialize.'));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Could not load the Shogi board.'));
    };
    document.head.append(script);
  }).catch(error => {
    shogiBoardLoad = undefined;
    throw error;
  });
  return shogiBoardLoad;
}

function mountShogiPage(layout, chrome, signal, state, legacyAnchors) {
  const panel = layout.querySelector('[data-shogi-board]');
  const game = panel.querySelector('[data-shogi-game]');
  const status = panel.querySelector('[data-shogi-load]');
  const text = status.querySelector('p');
  const retry = status.querySelector('button');
  const searchBar = layout.querySelector('.guide-topbar');
  const searchInput = searchBar.querySelector('input[type="search"]');
  const token = Symbol('shogi-page');
  let active = false;
  let search = '';
  let appliedSearch;
  let loading = false;
  let setOpen;
  let searchTrigger;

  function closeSearch(restoreFocus = false) {
    if (!searchTrigger) return;
    searchBar.removeAttribute('data-shogi-search-open');
    searchTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      const handle = searchTrigger.closest('[data-shogi-phone-card]')?.querySelector('[data-shogi-phone-card-handle]');
      (handle ?? searchTrigger).focus({ preventScroll: true });
    }
    searchTrigger = undefined;
  }

  layout.addEventListener('click', event => {
    const trigger = event.target.closest('[data-shogi-guide-search]');
    if (!active || !trigger) return;
    if (searchTrigger) return closeSearch(true);
    searchTrigger = trigger;
    searchTrigger.setAttribute('aria-expanded', 'true');
    searchBar.setAttribute('data-shogi-search-open', '');
    searchInput.focus({ preventScroll: true });
  }, { signal });
  document.addEventListener('pointerdown', event => {
    if (searchTrigger && !searchBar.contains(event.target) && !searchTrigger.contains(event.target)) closeSearch();
  }, { signal });
  document.addEventListener('keydown', event => {
    if (!event.defaultPrevented && event.key === 'Escape' && searchTrigger) closeSearch(true);
  }, { signal });

  function applyRoute() {
    if (search === appliedSearch || !setOpen) return;
    appliedSearch = search;
    setOpen.applyRoute(search);
  }

  async function load() {
    if (!active || loading || setOpen || signal.aborted) return;
    loading = true;
    text.textContent = 'Loading the Shogi board?';
    retry.hidden = true;
    const lifetime = new AbortController();
    try {
      const mount = await loadShogiBoard(panel.dataset.shogiBoard);
      if (signal.aborted || !active) return;
      game.hidden = false;
      setOpen = mount(game, { signal: lifetime.signal, state });
      signal.addEventListener('abort', () => lifetime.abort(), { once: true });
      status.hidden = true;
      applyRoute();
    } catch (error) {
      lifetime.abort();
      setOpen = undefined;
      appliedSearch = undefined;
      if (signal.aborted) return;
      console.error(error);
      game.hidden = true;
      status.hidden = false;
      text.textContent = 'Could not open the Shogi board. Check the guide files and retry.';
      retry.hidden = false;
    } finally {
      loading = false;
    }
  }

  retry.addEventListener('click', load, { signal });
  return {
    sync(show, query, anchor) {
      closeSearch();
      const params = new URLSearchParams(query);
      if (legacyAnchors.includes(anchor)) params.set('shogi', 'dojo');
      if (anchor === 'shogi-dojo-library-browse' && !params.has('dojo-library')) params.set('dojo-library', '');
      search = params.toString();
      if (show !== active) {
        active = show;
        layout.toggleAttribute('data-shogi-page', show);
        if (show) chrome.requestSuppression(token);
        else {
          appliedSearch = undefined;
          chrome.releaseSuppression(token);
        }
        setOpen?.(show);
      }
      if (!show) return;
      applyRoute();
      load();
    },
  };
}
