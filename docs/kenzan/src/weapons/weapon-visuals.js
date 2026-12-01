// Shared portrait markup is stateless. The controller below owns visibility
// resources for every portrait mounted by this weapon workspace.
const weaponVisualEscape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

function weaponEffectMarkup(visual) {
  if (!visual?.layers?.length) return '';
  const motions = new Set(['petals', 'aura', 'mist', 'flame', 'arcs', 'rays', 'sweep', 'sparks']);
  for (const layer of visual.layers) {
    if (!/^assets\/weapon-effects\/[a-z0-9_-]+(?:\.[a-f0-9]{16})?\.webp$/.test(layer.src) || !motions.has(layer.motion)
      || layer.color && !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(layer.color)
      || layer.columns !== undefined && (!Number.isInteger(layer.columns) || layer.columns < 1 || layer.columns > 16)
      || layer.rows !== undefined && (!Number.isInteger(layer.rows) || layer.rows < 1 || layer.rows > 16)) {
      throw new Error('Invalid weapon visual presentation');
    }
    if (layer.aspect !== undefined && (!Number.isFinite(layer.aspect) || layer.aspect < 1 / 16 || layer.aspect > 16)) {
      throw new Error('Invalid weapon visual aspect ratio');
    }
  }
  return `<span class="weapon-fx" aria-hidden="true">${visual.layers.slice(0, 4).map(layer =>
    `<span class="weapon-fx-layer weapon-fx-${weaponVisualEscape(layer.motion)}" style="--weapon-fx-texture:url('${weaponVisualEscape(layer.src)}')${layer.color ? `;--weapon-fx-color:${layer.color}` : ''};--weapon-fx-columns:${layer.columns ?? 1};--weapon-fx-rows:${layer.rows ?? 1};--weapon-fx-aspect:${layer.aspect ?? 1}"></span>`).join('')}</span>`;
}

// Either a full tree button or a compact portrait can be the single effect host.
function weaponVisualAttributes(weapon) {
  return `data-weapon-artwork="${weaponVisualEscape(weapon.id)}"${weapon.visual?.still ? ' data-weapon-fx-still' : ''}${weapon.visual?.caption ? ` title="${weaponVisualEscape(weapon.visual.caption)}"` : ''}`;
}

function renderWeaponImage(weapon, { size = 128, lazy = true, marker } = {}) {
  if (!Number.isInteger(size) || size < 1 || size > 512) throw new Error('Invalid weapon portrait size');
  const attribute = marker && /^data-[a-z-]+$/.test(marker[0])
    ? ` ${marker[0]}="${weaponVisualEscape(marker[1])}"` : '';
  return `<img class="weapon-artwork-image" src="${weaponVisualEscape(weapon.image)}" width="${size}" height="${size}" alt=""${lazy ? ' loading="lazy"' : ''} decoding="async" draggable="false"${attribute}>`;
}

function renderWeaponArtwork(weapon, options) {
  return `<span class="weapon-artwork" ${weaponVisualAttributes(weapon)}>${weaponEffectMarkup(weapon.visual)}${renderWeaponImage(weapon, options)}</span>`;
}

class WeaponVisualController {
  constructor({ hosts, signal }) {
    this.hosts = hosts.filter(Boolean);
    this.nodes = new Map();
    this.disposed = false;
    this.listeners = new AbortController();
    this.parentSignal = signal;
    this.onAbort = () => this.dispose();
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    const refresh = () => { for (const [node, visible] of this.nodes) this.paintState(node, visible); };
    this.intersections = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      if (this.disposed) return;
      for (const entry of entries) {
        if (!this.nodes.has(entry.target)) continue;
        const visible = entry.isIntersecting && entry.intersectionRatio > 0;
        this.nodes.set(entry.target, visible);
        this.paintState(entry.target, visible);
      }
    }) : null;
    // The expanded tree is reparented into a sibling dialog. Observe both
    // stable hosts, and judge removals after the complete mutation batch.
    this.mutations = new MutationObserver(records => {
      if (this.disposed) return;
      const candidates = new Set();
      const collect = node => {
        if (node.nodeType !== 1) return;
        if (node.matches('[data-weapon-artwork]')) candidates.add(node);
        for (const portrait of node.querySelectorAll('[data-weapon-artwork]')) candidates.add(portrait);
      };
      for (const record of records) {
        for (const node of record.addedNodes) collect(node);
        const parent = record.target.nodeType === 1 && record.target.closest('[data-weapon-artwork]');
        if (parent) candidates.add(parent);
      }
      for (const node of this.nodes.keys()) if (!this.owns(node)) this.release(node);
      for (const node of candidates) this.observe(node);
    });
    for (const host of this.hosts) {
      this.mutations.observe(host, { childList: true, subtree: true });
      for (const node of host.querySelectorAll('[data-weapon-artwork]')) this.observe(node);
    }
    this.motion.addEventListener('change', refresh, { signal: this.listeners.signal });
    document.addEventListener('visibilitychange', refresh, { signal: this.listeners.signal });
    signal.addEventListener('abort', this.onAbort, { once: true });
    if (signal.aborted) this.dispose();
  }

  owns(node) { return node.isConnected && this.hosts.some(host => host.contains(node)); }

  paintState(node, visible) {
    const shown = !this.disposed && visible && !document.hidden;
    node.toggleAttribute('data-weapon-fx-visible', shown);
    node.toggleAttribute('data-weapon-fx-playing', shown && !!this.intersections && !this.motion.matches && !node.hasAttribute('data-weapon-fx-still'));
  }

  observe(node) {
    if (this.disposed || !this.owns(node)) return;
    if (!node.querySelector('.weapon-fx')) { this.release(node); return; }
    if (this.nodes.has(node)) return;
    this.nodes.set(node, !this.intersections);
    this.intersections?.observe(node);
    // Without IntersectionObserver, the still preview remains the fallback;
    // do not start unbounded offscreen loops in older browsers.
    if (!this.intersections) this.paintState(node, true);
  }

  update(node, weapon) {
    if (this.disposed || !node) return;
    this.release(node);
    node.dataset.weaponArtwork = weapon.id;
    node.toggleAttribute('data-weapon-fx-still', !!weapon.visual?.still);
    if (weapon.visual?.caption) node.title = weapon.visual.caption;
    else node.removeAttribute('title');
    const old = node.querySelector('.weapon-fx');
    old?.remove();
    const content = weaponEffectMarkup(weapon.visual);
    if (content) node.insertAdjacentHTML('afterbegin', content);
    const image = node.querySelector('img');
    if (image) image.src = weapon.image;
    this.observe(node);
  }

  release(node) {
    this.intersections?.unobserve(node);
    this.nodes.delete(node);
    node.removeAttribute('data-weapon-fx-visible');
    node.removeAttribute('data-weapon-fx-playing');
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.listeners.abort();
    this.parentSignal.removeEventListener('abort', this.onAbort);
    this.mutations.disconnect();
    this.intersections?.disconnect();
    for (const node of this.nodes.keys()) this.release(node);
    this.hosts = [];
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderWeaponArtwork, renderWeaponImage, weaponVisualAttributes, weaponEffectMarkup, WeaponVisualController };
}
