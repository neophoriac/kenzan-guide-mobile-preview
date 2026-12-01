import { canFocus, focusLessonControl } from './focus.mjs';

export function mountDojoGlossary(root, { signal }) {
  const document = root.ownerDocument;
  const trigger = root.querySelector('[data-shogi-glossary-open]');
  const dialog = root.querySelector('[data-dojo-glossary-dialog]');
  const closeButton = dialog.querySelector('[data-dojo-glossary-close]');
  let opener;
  let restore = true;
  let backdropPress = false;

  function openGlossary(source = trigger) {
    if (dialog.open) return false;
    backdropPress = false;
    opener = source;
    restore = true;
    dialog.showModal();
    focusLessonControl(closeButton);
    return true;
  }

  function closeGlossary({ restoreFocus = true } = {}) {
    if (!dialog.open) return false;
    restore = restoreFocus;
    dialog.close();
    return true;
  }

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const previous = opener;
    opener = undefined;
    if (!restore) return;
    if (canFocus(previous)) focusLessonControl(previous);
  }, { signal });
  trigger.addEventListener('click', () => openGlossary(), { signal });
  root.addEventListener?.('click', event => {
    const source = event.target.closest('[data-dojo-glossary-open]');
    if (source) openGlossary(source);
  }, { signal });
  closeButton.addEventListener('click', () => closeGlossary(), { signal });
  function onBackdrop({ target, clientX, clientY }) {
    if (target !== dialog) return false;
    const { top, right, bottom, left } = dialog.getBoundingClientRect();
    return clientX < left || clientX >= right || clientY < top || clientY >= bottom;
  }
  dialog.addEventListener('pointerdown', event => { backdropPress = onBackdrop(event); }, { signal });
  dialog.addEventListener('click', event => {
    if (backdropPress && onBackdrop(event)) closeGlossary();
    backdropPress = false;
  }, { signal });

  signal.addEventListener('abort', () => closeGlossary({ restoreFocus: false }), { once: true });
  return { openGlossary, closeGlossary, isGlossaryOpen: () => dialog.open };
}
