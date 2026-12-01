const kenzanViews = (() => {
  const hosts = { guide: document.querySelector('#guide-view'), map: document.querySelector('#quest-map') };
  const status = document.querySelector('#view-status');
  const files = kenzanViewAssets;
  const loads = new Map();
  const definitions = new Map();
  const filters = {};
  const states = { guide: { filters, sidebar: {} }, map: { filters, sidebar: {} } };
  let current;
  let sequence = 0;
  let mapLink;
  const runtimeLoads = new Map();
  let navigationFrame;
  const title = document.title;
  const sessionId = Date.now().toString(36);
  const positions = new Map();
  let nextEntry = 0;
  let activeEntry;
  let openingEntry;
  let lastGuide;
  let traversing = false;

  const mapSharePrefix = '#quest-map?';
  const viewForHash = hash => hash === '#quest-map' || hash.startsWith(mapSharePrefix) ? 'map' : 'guide';

  function register(view, html, css, initialize) {
    definitions.set(view, { html, css, initialize });
  }

  function loadScript(source) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = source;
      script.onload = () => { script.remove(); resolve(); };
      script.onerror = () => { script.remove(); reject(new Error('Could not load ' + source)); };
      document.head.append(script);
    });
  }

  function load(view) {
    if (loads.has(view)) return loads.get(view);
    const { script, runtime, runtimes = runtime ? [runtime] : [] } = files[view];
    const dependencies = runtimes.map(source => {
      if (!runtimeLoads.has(source)) {
        runtimeLoads.set(source, loadScript(source).catch(error => {
          runtimeLoads.delete(source);
          throw error;
        }));
      }
      return runtimeLoads.get(source);
    });
    const loading = Promise.allSettled([loadScript(script), ...dependencies]).then(results => {
      const failure = results.find(result => result.status === 'rejected');
      if (failure || !definitions.has(view)) {
        definitions.delete(view);
        throw failure?.reason ?? new Error('Could not initialize ' + script);
      }
    }).finally(() => loads.delete(view));
    loads.set(view, loading);
    return loading;
  }

  function unmount() {
    if (!current) return;
    const { view, lifetime, style } = current;
    lifetime.abort();
    hosts[view].hidden = true;
    hosts[view].replaceChildren();
    style.remove();
    current = undefined;
  }

  function mount(view) {
    const { html, css, initialize } = definitions.get(view);
    definitions.delete(view);
    const host = hosts[view];
    const style = document.createElement('style');
    style.dataset.viewStyle = view;
    style.textContent = css;
    document.head.append(style);
    host.innerHTML = html;
    const lifetime = new AbortController();
    current = { view, lifetime, style };
    // Lay out the guide after its initial filters and restored controls are in place.
    if (view === 'map') host.hidden = false;
    current.ui = initialize(lifetime.signal, states[view]);
    host.hidden = false;
  }

  function newEntry() {
    return sessionId + '-' + ++nextEntry;
  }

  function rememberPosition() {
    if (!activeEntry || current?.view !== 'guide' || history.state?.kenzanGuideEntry !== activeEntry.id) return;
    positions.set(activeEntry.id, window.scrollY);
    lastGuide = { hash: activeEntry.hash, top: window.scrollY };
  }

  async function open({ initial = false, restore = false, preservePosition = false, focus = false } = {}) {
    const route = ++sequence;
    const address = location.href;
    const hash = location.hash;
    const view = viewForHash(hash);
    const entry = history.state?.kenzanGuideEntry ?? newEntry();
    if (!history.state?.kenzanGuideEntry) history.replaceState({ ...history.state, kenzanGuideEntry: entry }, '');
    openingEntry = { id: entry, hash };
    const restoreScroll = restore ? positions.get(entry) : undefined;
    activeEntry = undefined;
    const link = mapLink ?? (hash.startsWith(mapSharePrefix) ? { share: hash.slice(mapSharePrefix.length) } : undefined);
    mapLink = undefined;
    if (current?.view !== view && (loads.has(view) || !definitions.has(view))) {
      const loadingStatus = setTimeout(() => {
        if (route !== sequence || current) return;
        status.textContent = view === 'map' ? 'Loading interactive map…' : 'Loading side content guide…';
        status.hidden = false;
      }, 150);
      try {
        await load(view);
      } catch (error) {
        if (route !== sequence) return;
        status.textContent = error.message + '. Check the assets folder and reload the page.';
        status.hidden = false;
        return;
      } finally {
        clearTimeout(loadingStatus);
      }
    }
    if (route !== sequence || address !== location.href) {
      if (view !== viewForHash(location.hash)) definitions.delete(view);
      return;
    }
    status.hidden = true;
    const changed = current?.view !== view;
    if (changed) {
      unmount();
      mount(view);
    }
    if (view === 'map') {
      document.title = title;
      if (changed) window.scrollTo(0, 0);
      if (changed || link) current.ui.open(link);
      if (changed && !initial) current.ui.focusSelection?.();
    } else {
      await current.ui.open({ restoreScroll, initial, preservePosition, focus: focus || (changed && !initial) });
    }
    if (route !== sequence) return;
    activeEntry = { id: entry, hash };
    rememberPosition();
  }

  function navigate(url, { intent, preservePosition = false, focus = false } = {}) {
    rememberPosition();
    mapLink = intent;
    const returnToGuide = current?.view === 'map' && url.hash === '#guide' && lastGuide;
    if (returnToGuide) url.hash = returnToGuide.hash;
    if (url.href !== location.href) {
      const id = newEntry();
      history.pushState({ ...history.state, kenzanGuideEntry: id }, '', url);
      if (returnToGuide) positions.set(id, returnToGuide.top);
    }
    if (navigationFrame) cancelAnimationFrame(navigationFrame);
    navigationFrame = undefined;
    traversing = false;
    const opening = open({ preservePosition, focus, restore: Boolean(returnToGuide) });
    window.dispatchEvent(new CustomEvent('kenzan:route-change', { detail: { routed: true } }));
    return opening;
  }

  function start() {
    window.addEventListener('click', event => {
      const anchor = event.target.closest('a[href]');
      if (!anchor || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey
        || event.altKey || anchor.hasAttribute('target') || anchor.hasAttribute('download')) return;
      const destination = new URL(anchor.href, location.href);
      if (destination.origin !== location.origin || destination.pathname !== location.pathname || !destination.hash) return;
      event.preventDefault();
      const intent = destination.hash === '#quest-map' ? { ...anchor.dataset } : undefined;
      navigate(destination, { intent, focus: anchor.matches('.skip') });
    });
    history.scrollRestoration = 'manual';
    window.addEventListener('scroll', rememberPosition, { passive: true });
    // One traversal can emit popstate and hashchange. Coalesce the pair, but do
    // not deduplicate against an old URL: in-panel history writes also exist.
    const schedule = event => {
      if (event.detail?.routed) return;
      // Some engines deliver hashchange in the frame after popstate. Once the
      // history entry has begun opening, its fragment cannot start it again.
      if (event.type === 'hashchange' && openingEntry?.hash === location.hash
        && openingEntry.id === history.state?.kenzanGuideEntry) return;
      if (event.type === 'popstate') traversing = true;
      if (navigationFrame) cancelAnimationFrame(navigationFrame);
      navigationFrame = requestAnimationFrame(() => {
        navigationFrame = undefined;
        const restore = traversing;
        traversing = false;
        open({ restore });
      });
    };
    window.addEventListener('hashchange', schedule);
    window.addEventListener('popstate', schedule);
    window.addEventListener('kenzan:route-change', schedule);
    open({ initial: true });
  }

  return { register, start, navigate, title };
})();
