export function measureInstructionCard(card, tasks, width) {
  const probe = card.ownerDocument.createElement('div');
  probe.setAttribute('data-shogi-task-card', '');
  probe.setAttribute('data-shogi-task-measure', '');
  probe.setAttribute('aria-hidden', 'true');
  probe.inert = true;
  probe.style.inlineSize = width + 'px';
  const text = card.querySelector('[data-shogi-task-text]');
  const rows = tasks.length ? tasks : [text.textContent];
  probe.append(...rows.map(value => {
    const sample = text.cloneNode(false);
    sample.hidden = false;
    sample.textContent = value;
    return sample;
  }));
  card.after(probe);
  const height = Math.ceil(probe.getBoundingClientRect().height);
  probe.remove();
  return height;
}
