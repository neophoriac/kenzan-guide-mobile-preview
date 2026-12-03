import { createYakuza2Gpu } from './yakuza2-gpu.mjs';

const DATA_URL = 'assets/shogi-yakuza2-3d-data.js';
const BOARD_HEIGHT = 9.9;
const BOARD_WIDTH = 9;
const FLIGHT_MARGIN = 1.4;
const roots = new WeakMap();
const payloads = new WeakMap();

function stateFor(root) {
  const window = root?.ownerDocument?.defaultView;
  if (!window?.isSecureContext || !window.navigator?.gpu) return;
  let state = roots.get(root);
  if (!state) {
    state = { window, listeners: new Set(), enabled: false };
    roots.set(root, state);
  }
  return state;
}

function loadPayload(document) {
  const existing = payloads.get(document);
  if (existing) return existing;
  const pending = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const window = document.defaultView;
    const finish = (error, payload) => {
      window.clearTimeout(timeout);
      script.onload = script.onerror = null;
      script.remove();
      if (error) reject(error);
      else resolve(payload);
    };
    const timeout = window.setTimeout(() => finish(new Error('Shogi models took too long to load.')), 10000);
    script.src = DATA_URL;
    script.onload = () => script.shogiYakuza2Data ? finish(null, script.shogiYakuza2Data)
      : finish(new Error('Shogi models are missing.'));
    script.onerror = () => finish(new Error('Shogi models could not load.'));
    document.head.append(script);
  }).then(async ({ meshes, texture, labelTexture, labelForms }) => {
    const decode = async src => {
      const image = document.createElement('img');
      image.src = src;
      await image.decode();
      return image;
    };
    const [colors, labels] = await Promise.all([decode(texture), decode(labelTexture)]);
    return { meshes, texture: colors, labelTexture: labels, labelForms };
  });
  payloads.set(document, pending);
  pending.catch(() => payloads.delete(document));
  return pending;
}

function notify(state) {
  for (const listener of state.listeners) listener();
}

function closeDevice(state) {
  const gpu = state.gpu;
  state.gpu = state.pending = undefined;
  notify(state);
  gpu?.dispose();
}

function requestDevice(state) {
  if (!state.enabled || state.gpu || state.pending || state.failed) return;
  const pending = loadPayload(state.window.document).then(assets => {
    if (state.pending === pending) return createYakuza2Gpu(state.window, assets);
  });
  state.pending = pending;
  pending.then(gpu => {
    if (state.pending !== pending) {
      gpu?.dispose();
      return;
    }
    state.pending = undefined;
    state.gpu = gpu;
    gpu.lost.then(() => {
      if (state.gpu !== gpu) return;
      state.failed = true;
      closeDevice(state);
    });
    notify(state);
  }, () => {
    if (state.pending !== pending) return;
    state.pending = undefined;
    state.failed = true;
  });
}

export function updateBoardWebGpu(root, settings) {
  const state = stateFor(root);
  if (!state) return;
  const enabled = settings.pieceArtwork === 'yakuza-2';
  const labels = settings.pieceLabels ?? true;
  const colors = settings.pieceColors === 'types';
  if (state.enabled === enabled && state.labels === labels && state.colors === colors) return;
  const wasEnabled = state.enabled;
  Object.assign(state, { enabled, labels, colors });
  if (!enabled) {
    state.failed = false;
    if (wasEnabled) closeDevice(state);
  } else notify(state);
}

const emptyBoard = { render() {}, createActor() {} };

export function mountBoardWebGpu(board, root, formOf, dataAttribute, signal) {
  const state = stateFor(root);
  if (!state || signal.aborted) return emptyBoard;
  const { window } = state;
  const { document } = window;
  const held = new Map();
  const actors = new Set();
  let canvas;
  let surface;
  let device;
  let width = 0;
  let height = 0;
  let frame;
  let position;
  let player;
  let pending = [];

  function removeSurface() {
    board.removeAttribute('data-shogi-webgpu-ready');
    surface?.dispose();
    canvas?.remove();
    surface = canvas = device = undefined;
  }

  function redraw() {
    frame = undefined;
    if (!state.enabled || !width || !height || !position) return;
    if (!state.gpu) {
      requestDevice(state);
      return;
    }
    try {
      if (!surface) {
        canvas = document.createElement('canvas');
        canvas.setAttribute('data-shogi-webgpu-board', '');
        canvas.setAttribute('aria-hidden', 'true');
        canvas.hidden = true;
        board.prepend(canvas);
        device = state.gpu;
        surface = device.createSurface(canvas);
      }
      const pieces = [];
      for (let index = 0; index < 81; index++) {
        const logical = player === 'w' ? 80 - index : index;
        const piece = position.board[logical];
        if (!piece || pending.includes(logical) || held.get(index)?.image.isConnected) continue;
        pieces.push({ form: formOf(piece), x: index % 9 - 4, y: (Math.floor(index / 9) - 4) * 1.1,
          away: piece.side !== player, labels: state.labels, tint: state.colors ? piece.type : undefined });
      }
      if (surface.draw(pieces, { width, height, boardWidth: width, boardHeight: height })) {
        canvas.hidden = false;
        board.setAttribute('data-shogi-webgpu-ready', '');
      } else removeSurface();
    } catch {
      removeSurface();
    }
  }

  function schedule() {
    if (state.enabled && frame === undefined) frame = window.requestAnimationFrame(redraw);
  }

  function sync() {
    if (!state.enabled || state.gpu !== device) {
      removeSurface();
      for (const actor of actors) actor.useSprite();
    }
    schedule();
  }

  const sizes = new window.ResizeObserver(([entry]) => {
    ({ width, height } = entry.contentRect);
    if (!width || !height) removeSurface();
    else schedule();
  });
  sizes.observe(board);
  state.listeners.add(sync);
  signal.addEventListener('abort', () => {
    sizes.disconnect();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    state.listeners.delete(sync);
    for (const actor of actors) actor.dispose();
    removeSurface();
    if (!state.listeners.size) closeDevice(state);
  }, { once: true });

  function render(next, side, hidden) {
    if (next === position && side === player && hidden.length === pending.length &&
      hidden.every((index, i) => index === pending[i])) return;
    position = next;
    player = side;
    pending = hidden;
    schedule();
  }

  // This canvas is independent of the board clip and travels with the existing DOM drag/animation actor.
  function createActor(image, index, keepOrigin, bounds) {
    if (!state.gpu || !surface) return;
    const element = document.createElement('div');
    element.className = 'shogi-piece';
    element.setAttribute('data-shogi-webgpu-flight', '');
    element.setAttribute('aria-hidden', 'true');
    const sprite = image.cloneNode();
    sprite.removeAttribute('data-shogi-webgpu-image');
    sprite.removeAttribute('data-shogi-webgpu-origin');
    sprite.removeAttribute('data-shogi-webgpu-flight-source');
    sprite.style.filter = window.getComputedStyle(image).filter;
    const away = image.hasAttribute(dataAttribute('facing-away'));
    if (away) sprite.style.rotate = '180deg';
    element.append(sprite);
    const mesh = document.createElement('canvas');
    mesh.setAttribute('data-shogi-webgpu-actor', '');
    mesh.hidden = true;
    element.append(mesh);
    let flight;
    try { flight = state.gpu.createSurface(mesh); } catch { mesh.remove(); }
    const hold = { image };
    if (index >= 0) {
      held.set(index, hold);
      if (keepOrigin) image.setAttribute('data-shogi-webgpu-origin', '');
    }
    if (!keepOrigin) image.setAttribute('data-shogi-webgpu-flight-source', '');
    schedule();
    const piece = { form: image.dataset.pieceArt, away, labels: state.labels,
      tint: state.colors ? image.dataset.type : undefined, x: 0, y: 0 };
    let tickId;
    let pointer;
    let disposed = false;

    function useSprite() {
      flight?.dispose();
      flight = undefined;
      mesh.hidden = true;
      sprite.hidden = false;
    }

    function paint(rect, x, y) {
      if (!flight || !rect.width || !rect.height) return;
      const centerX = x - rect.left - rect.width / 2;
      const centerY = y - rect.top - rect.height / 2;
      piece.x = centerX * BOARD_WIDTH / rect.width;
      piece.y = centerY * BOARD_HEIGHT / rect.height;
      try {
        const painted = flight.draw([piece], { width: bounds.width * FLIGHT_MARGIN,
          height: bounds.height * FLIGHT_MARGIN, boardWidth: rect.width, boardHeight: rect.height, centerX, centerY });
        if (!painted) { useSprite(); return; }
        mesh.hidden = false;
        sprite.hidden = true;
      } catch { useSprite(); }
    }

    function paintOnBoard(rect, x, y) {
      if (!flight) return;
      pointer = [rect, x, y];
      tickId ??= window.requestAnimationFrame(() => {
        tickId = undefined;
        paint(...pointer);
      });
    }

    function settleAt(bounds, boardBounds) {
      // The held piece floats over the page. Once released it joins the board's
      // piece layer so arrows and promotion controls can paint over it.
      element.classList.remove('shogi-drag-piece');
      element.setAttribute('data-shogi-webgpu-settling', '');
      Object.assign(element.style, {
        left: `${bounds.left - boardBounds.left}px`, top: `${bounds.top - boardBounds.top}px`,
        width: `${bounds.width}px`, height: `${bounds.height}px`, translate: '',
      });
      board.append(element);
    }

    function follow(animation, rect, from, to) {
      const startX = from.left + from.width / 2;
      const startY = from.top + from.height / 2;
      const endX = to.left + to.width / 2;
      const endY = to.top + to.height / 2;
      window.cancelAnimationFrame(tickId);
      paint(rect, startX, startY);
      function tick() {
        if (disposed || !flight) return;
        const progress = animation.effect.getComputedTiming().progress ?? 0;
        // The CSS transform owns size. Keep the viewport footprint stable so a hand drop
        // does not recreate the GPU buffer at intermediate sizes.
        paint(rect, startX + (endX - startX) * progress, startY + (endY - startY) * progress);
        tickId = window.requestAnimationFrame(tick);
      }
      if (flight) tickId = window.requestAnimationFrame(tick);
      const cancel = () => animation.cancel();
      window.addEventListener('resize', cancel, { once: true });
      window.addEventListener('scroll', cancel, { capture: true, once: true });
      const stop = () => {
        window.cancelAnimationFrame(tickId);
        window.removeEventListener('resize', cancel);
        window.removeEventListener('scroll', cancel, true);
      };
      animation.finished.then(stop, stop);
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(tickId);
      flight?.dispose();
      if (held.get(index) === hold) held.delete(index);
      image.removeAttribute('data-shogi-webgpu-origin');
      image.removeAttribute('data-shogi-webgpu-flight-source');
      if (!signal.aborted && index >= 0 && surface) {
        if (frame !== undefined) window.cancelAnimationFrame(frame);
        redraw();
      }
      element.remove();
      actors.delete(actor);
    }

    const actor = { element, paintOnBoard, settleAt, follow, useSprite, dispose };
    actors.add(actor);
    return actor;
  }

  return { render, createActor };
}
