import { libraryHintTier } from './copy/library/ui.mjs';
import { setDojoSquareText } from './square-text.mjs';

export function mountDojoHintHistory(list) {
  const { ownerDocument: document } = list;
  const previous = document.createElement('div');
  previous.setAttribute('data-dojo-earlier-hints', '');
  list.after(previous);

  const items = [];
  const latest = document.createElement('li');
  list.replaceChildren(latest);
  let current = '';

  function addEarlierHint() {
    const details = document.createElement('details');
    details.setAttribute('data-dojo-earlier-hint', '');
    const label = document.createElement('summary');
    const text = document.createElement('p');
    details.append(label, text);
    previous.append(details);
    return { details, label, text };
  }

  return hints => {
    const entries = hints.map((hint, index) => typeof hint === 'string' ? { text: hint, tier: index + 1 } : hint);
    const last = entries.at(-1);
    const text = last?.text ?? '';
    list.hidden = !text;
    if (text !== current) {
      current = text;
      setDojoSquareText(latest, text);
    }
    if (last) list.setAttribute('aria-label', libraryHintTier(last.tier));
    else list.removeAttribute('aria-label');

    const earlier = entries.slice(0, -1);
    previous.hidden = !earlier.length;
    earlier.forEach(({ text, tier }, index) => {
      const item = items[index] ??= addEarlierHint();
      if (item.text.textContent !== text) {
        item.details.open = false;
        setDojoSquareText(item.text, text);
      }
      item.label.textContent = libraryHintTier(tier);
      item.details.hidden = false;
    });
    for (const item of items.slice(earlier.length)) {
      item.details.hidden = true;
      item.details.open = false;
    }
  };
}

