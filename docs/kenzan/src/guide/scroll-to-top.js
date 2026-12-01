// One guide-view control. Its frame and listeners end with the mounted view.
function mountGuideScrollTop(signal, chrome) {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'guide-scroll-top';
  button.title = 'Scroll to top'; button.setAttribute('aria-label', 'Scroll to top');
  button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 14 7-7 7 7M12 7v13M5 3h14"/></svg>';
  button.hidden = true;
  document.querySelector('#guide-view').append(button);
  let frame;
  let suppressed = false;
  const update = () => { button.hidden = suppressed || scrollY < Math.max(480, innerHeight * .8); };
  const reflect = () => { frame = undefined; update(); };
  const schedule = () => { if (frame === undefined) frame = requestAnimationFrame(reflect); };
  button.addEventListener('click', () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    const heading = document.querySelector('.guide-topic:not([hidden]) .guide-topic-header h1');
    if (heading) { if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }, { signal });
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  const unregister = chrome?.register((value, { focus }) => {
    suppressed = value;
    update();
    return value && button.contains(focus);
  }, button, { protectNarrowControls: true });
  signal.addEventListener('abort', () => {
    unregister?.();
    if (frame !== undefined) cancelAnimationFrame(frame);
    button.remove();
  }, { once: true });
  reflect();
}
