export function observeShogiProgress(source, indicator) {
  const { box, element } = source;
  const { MutationObserver } = element.ownerDocument.defaultView;
  function sync() {
    const position = element.position;
    indicator.hidden = box.hidden || element.hidden;
    indicator.toggleAttribute('data-indeterminate', position < 0);
    indicator.style.setProperty('--shogi-phone-progress', position < 0 ? '32%' : `${position * 100}%`);
  }
  const observer = new MutationObserver(sync);
  observer.observe(box, { attributes: true, attributeFilter: ['hidden'] });
  observer.observe(element, { attributes: true, attributeFilter: ['hidden', 'value', 'max'] });
  sync();
  return () => observer.disconnect();
}
