import { createDojoIcon } from './dojo/icons.mjs';
import dojoCopy from './dojo/copy/ui.mjs';

export function closeShogiPhoneOptions(control) {
  const sheet = control?.closest('[data-shogi-phone-options][open]');
  if (!sheet) return false;
  sheet.close();
  return true;
}

export function mountShogiPhoneOptions(root, signal) {
  const document = root.ownerDocument;
  const narrow = document.defaultView.matchMedia('(max-width: 700px)');
  const label = root.querySelector('.shogi-move-panel').getAttribute('aria-label');
  const top = [...root.querySelectorAll('[data-shogi-about-open], [data-shogi-glossary-open]')];
  let workspace;
  let dock;

  function mount(panel) {
    const lifetime = new AbortController();
    const events = { signal: lifetime.signal };
    const footer = document.createElement('div');
    footer.setAttribute('data-shogi-phone-dock', '');
    const sheet = document.createElement('dialog');
    sheet.id = 'shogi-phone-options';
    sheet.setAttribute('data-shogi-phone-options', '');
    sheet.setAttribute('aria-label', label);

    const more = document.createElement('button');
    more.type = 'button';
    more.setAttribute('data-shogi-phone-more', '');
    more.setAttribute('aria-label', label);
    more.setAttribute('aria-haspopup', 'dialog');
    more.setAttribute('aria-controls', sheet.id);
    more.setAttribute('aria-expanded', 'false');
    more.append(createDojoIcon(document, 'dots'));

    const header = document.createElement('header');
    const heading = document.createElement('h4');
    heading.textContent = label;
    const close = document.createElement('button');
    close.type = 'button';
    close.autofocus = true;
    const closeLabel = document.createElement('span');
    closeLabel.textContent = dojoCopy.glossaryDialog.close;
    close.append(createDojoIcon(document, 'close'), closeLabel);
    header.append(heading, close);
    const tools = document.createElement('div');
    tools.setAttribute('data-shogi-phone-tools', '');
    sheet.append(header, tools);

    const slots = top.map(control => {
      const marker = document.createComment('');
      const name = document.createElement('span');
      name.textContent = control.getAttribute('aria-label');
      control.before(marker);
      return { control, marker, name };
    });
    panel.before(footer, sheet);
    footer.append(panel, more);

    function restore() {
      if (panel.parentElement !== sheet) return;
      footer.prepend(panel);
      for (const { control, marker, name } of slots) {
        marker.after(control);
        name.remove();
      }
      more.setAttribute('aria-expanded', 'false');
    }

    more.addEventListener('click', () => {
      if (sheet.open) return;
      sheet.insertBefore(panel, tools);
      for (const { control, name } of slots) {
        control.append(name);
        tools.append(control);
      }
      sheet.showModal();
      more.setAttribute('aria-expanded', 'true');
    }, events);
    close.addEventListener('click', () => sheet.close(), events);
    sheet.addEventListener('keydown', event => {
      if (event.key === 'Escape') event.stopPropagation();
    }, events);
    sheet.addEventListener('close', () => {
      restore();
      more.focus({ preventScroll: true });
    }, events);
    sheet.addEventListener('click', event => {
      if (event.target !== sheet) return;
      const bounds = sheet.getBoundingClientRect();
      if (event.clientY < bounds.top || event.clientY > bounds.bottom) sheet.close();
    }, events);
    return {
      destroy() {
        lifetime.abort();
        if (sheet.open) sheet.close();
        restore();
        footer.before(panel);
        for (const { marker } of slots) marker.remove();
        footer.remove();
        sheet.remove();
      },
    };
  }

  function update() {
    dock?.destroy();
    dock = narrow.matches && workspace?.response ? mount(workspace.response) : undefined;
  }

  narrow.addEventListener('change', update, { signal });
  signal.addEventListener('abort', () => dock?.destroy(), { once: true });
  return {
    setWorkspace(next) {
      if (workspace === next) return;
      workspace = next;
      update();
    },
  };
}
