import { mountShogiPhoneCard } from './phone-card.mjs';

export function mountShogiPhoneLayout(root, tools, signal) {
  const narrow = root.ownerDocument.defaultView.matchMedia('(max-width: 700px)');
  const about = tools.querySelector('[data-shogi-about-open]');
  const glossary = tools.querySelector('[data-shogi-glossary-open]');
  const search = tools.querySelector('[data-shogi-guide-search]');
  const theme = tools.querySelector('[data-guide-appearance]');
  let workspace;
  let card;

  function update() {
    card?.destroy();
    card = undefined;
    if (!narrow.matches || !workspace?.phone) return;
    const { workspace: host, instruction, response, instructionTasks, phone } = workspace;
    card = mountShogiPhoneCard(root, {
      workspace: host, task: instruction, tasks: instructionTasks, panel: response,
      extras: workspace.bar ? [search, theme, about] : [glossary, about],
      ...phone,
    }, signal);
  }

  narrow.addEventListener('change', update, { signal });
  signal.addEventListener('abort', () => card?.destroy(), { once: true });
  return {
    setWorkspace(next) {
      if (workspace === next) {
        card?.setTasks(next?.instructionTasks);
        return;
      }
      workspace = next;
      update();
    },
  };
}
