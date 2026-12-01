// The mounted guide view owns its chrome. Clients hold independent suppression tokens.
function mountGuideChrome(signal) {
  const tokens = new Set();
  const surfaces = new Set();
  const floats = new Map();
  const placements = new Set();
  const controlSelector = 'button, a[href], input, select, textarea, summary, [tabindex]';
  const overlapAttribute = 'data-guide-lesson-overlap';
  let sizes;
  let frame;

  function overlaps(bounds, box) {
    return bounds.width && bounds.height &&
      bounds.left < box.right + 4 && bounds.right > box.left - 4 &&
      bounds.top < box.bottom + 4 && bounds.bottom > box.top - 4;
  }

  function isVisible(control) {
    if (control.checkVisibility) return control.checkVisibility({ checkVisibilityCSS: true, contentVisibilityAuto: true });
    return window.getComputedStyle(control).visibility === 'visible' &&
      !control.closest('details:not([open]) > :not(summary)');
  }

  function findCollision(box, regions) {
    for (const { root, bounds, controlsOnly, onDisplaced } of regions) {
      if (!overlaps(bounds, box)) continue;
      const target = controlsOnly
        ? Array.from(root.querySelectorAll(controlSelector)).find(control =>
          overlaps(control.getBoundingClientRect(), box) && isVisible(control))
        : root;
      if (target) return { target, onDisplaced };
    }
  }

  function updatePlacement() {
    frame = undefined;
    const regions = Array.from(placements, request => ({ ...request, bounds: request.root.getBoundingClientRect() }));
    const controls = regions.filter(request => request.controlsOnly);
    const rails = regions.filter(request => !request.controlsOnly);
    for (const [element, { eligible, protectNarrowControls }] of floats) {
      const box = element.getBoundingClientRect();
      const collision = eligible() && box.width && box.height &&
        findCollision(box, protectNarrowControls && controls.length ? controls : rails);
      const displaced = collision && !element.hasAttribute(overlapAttribute) && element.contains(document.activeElement);
      element.toggleAttribute(overlapAttribute, Boolean(collision));
      if (displaced) collision.onDisplaced(collision.target);
    }
  }

  function schedulePlacement() {
    if (placements.size && frame === undefined) frame = requestAnimationFrame(updatePlacement);
  }

  function stopTrackingPlacement() {
    if (!sizes) return;
    sizes.disconnect();
    sizes = undefined;
    window.removeEventListener('scroll', schedulePlacement, true);
    window.removeEventListener('resize', schedulePlacement);
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    for (const element of floats.keys()) element.removeAttribute(overlapAttribute);
  }

  function trackPlacement(request) {
    placements.add(request);
    if (!sizes) {
      sizes = new ResizeObserver(schedulePlacement);
      for (const element of floats.keys()) sizes.observe(element);
      window.addEventListener('scroll', schedulePlacement, { passive: true, capture: true });
      window.addEventListener('resize', schedulePlacement);
    }
    sizes.observe(request.root);
    if (request.instruction) sizes.observe(request.instruction);
    schedulePlacement();
    return () => {
      if (!placements.delete(request)) return;
      request.cleanup?.();
      sizes.unobserve(request.root);
      if (request.instruction) sizes.unobserve(request.instruction);
      if (placements.size) schedulePlacement();
      else stopTrackingPlacement();
    };
  }

  function reflect(suppressed) {
    const focus = document.activeElement;
    let displaced = false;
    for (const surface of surfaces) {
      if (surface(suppressed, { focus, restoreFocus: false })) displaced = true;
    }
    return displaced;
  }

  const chrome = {
    requestSuppression(token) {
      if (signal.aborted || tokens.has(token)) return false;
      tokens.add(token);
      return tokens.size === 1 && reflect(true);
    },
    releaseSuppression(token) {
      if (tokens.delete(token) && !tokens.size) reflect(false);
    },
    protectLessonRail(rail, instruction, onDisplaced) {
      if (signal.aborted) return () => {};
      return trackPlacement({ root: rail, instruction, onDisplaced });
    },
    protectDojoControls(root, onDisplaced) {
      if (signal.aborted) return () => {};
      const content = new MutationObserver(schedulePlacement);
      content.observe(root, { subtree: true, childList: true, attributeFilter: ['hidden', 'open', 'aria-expanded'] });
      root.addEventListener('focusin', schedulePlacement);
      return trackPlacement({ root, controlsOnly: true, onDisplaced, cleanup() {
        content.disconnect();
        root.removeEventListener('focusin', schedulePlacement);
      } });
    },
    register(surface, element, { eligible = () => true, protectNarrowControls = false } = {}) {
      if (signal.aborted) return () => {};
      surfaces.add(surface);
      if (tokens.size) surface(true, { focus: document.activeElement, restoreFocus: false });
      if (element) {
        floats.set(element, { eligible, protectNarrowControls });
        sizes?.observe(element);
        schedulePlacement();
      }
      return () => {
        surfaces.delete(surface);
        if (!element) return;
        floats.delete(element);
        sizes?.unobserve(element);
        element.removeAttribute(overlapAttribute);
      };
    },
  };

  globalThis.kenzanGuideChrome = chrome;
  signal.addEventListener('abort', () => {
    stopTrackingPlacement();
    for (const request of placements) request.cleanup?.();
    placements.clear();
    floats.clear();
    tokens.clear();
    surfaces.clear();
    if (globalThis.kenzanGuideChrome === chrome) delete globalThis.kenzanGuideChrome;
  }, { once: true });
  return chrome;
}

