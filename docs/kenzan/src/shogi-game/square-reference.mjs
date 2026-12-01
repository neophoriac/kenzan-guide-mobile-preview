const selector = '[data-shogi-square-reference]';

// Read coordinates in prose and compact USI, leaving paths and URLs intact.
const references = /(?:\b(?:https?|file):\/\/|\bwww\.)[^\s<>]+|[\p{L}\p{N}_./\\-]+\.[\p{L}]{2,}\b|(?<![\p{L}\p{N}_])([1-9][a-i](?:[1-9][a-i])?)(?![\p{L}\p{N}_])/gu;

export function squareMentions(text) {
  return [...text.matchAll(references)].flatMap(match => {
    const squares = match[1];
    if (!squares) return [];
    return squares.length === 2 ? [{ square: squares, start: match.index }]
      : [{ square: squares.slice(0, 2), start: match.index },
        { square: squares.slice(2), start: match.index + 2 }];
  });
}

const defaultLabel = square => `Highlight ${square} on the board`;

export function squareText(document, value, passive = false, label = defaultLabel) {
  const fragment = document.createDocumentFragment();
  let end = 0;
  for (const { square, start } of squareMentions(value)) {
    const reference = document.createElement(passive ? 'span' : 'button');
    reference.dataset.shogiSquareReference = square;
    reference.textContent = square;
    if (!passive) {
      reference.type = 'button';
      reference.setAttribute('aria-label', label(square));
    }
    fragment.append(value.slice(end, start), reference);
    end = start + square.length;
  }
  fragment.append(value.slice(end));
  return fragment;
}

export function setSquareText(element, value, passive = false, label = defaultLabel) {
  if (element.textContent !== value) element.replaceChildren(squareText(element.ownerDocument, value, passive, label));
}

export function mountSquareReferences(root, board, signal, {
  resolveGrid = () => board, squareAttribute = 'data-square',
  owns = () => true, clearOnPositionChange = false,
} = {}) {
  let hovered, focused, pinned, highlighted, position;
  const tokenFor = target => {
    const token = target?.closest?.(selector);
    return token && root.contains(token) && owns(token) ? token : undefined;
  };
  const visible = token => token && root.contains(token) && !token.closest('[hidden], details:not([open])');

  function show() {
    const token = [hovered, focused, pinned].find(visible);
    const square = token && resolveGrid()?.querySelector(`[${squareAttribute}="${token.dataset.shogiSquareReference}"]`);
    if (square === highlighted) return;
    highlighted?.classList.remove('shogi-referenced-square');
    square?.classList.add('shogi-referenced-square');
    highlighted = square;
  }

  function clear() {
    hovered = focused = pinned = undefined;
    show();
  }

  root.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    hovered = tokenFor(event.target);
    show();
  }, { signal });
  root.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch' || !hovered || tokenFor(event.target) !== hovered) return;
    hovered = tokenFor(event.relatedTarget);
    show();
  }, { signal });
  root.addEventListener('focusin', event => {
    focused = event.target.matches(':focus-visible')
      ? tokenFor(event.target) ?? [...event.target.querySelectorAll(selector)].filter(owns).at(-1)
      : undefined;
    show();
  }, { signal });
  root.addEventListener('focusout', () => {
    focused = undefined;
    show();
  }, { signal });
  root.ownerDocument.addEventListener('click', event => {
    const token = tokenFor(event.target);
    pinned = token?.tagName === 'BUTTON' && pinned !== token ? token : undefined;
    show();
  }, { signal });
  root.addEventListener('toggle', show, { capture: true, signal });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') clear();
  }, { signal });
  signal.addEventListener('abort', clear, { once: true });

  return {
    clear,
    update(next) {
      const changed = position !== next;
      position = next;
      if (changed && clearOnPositionChange) return clear();
      if (changed) pinned = undefined;
      show();
    },
  };
}
