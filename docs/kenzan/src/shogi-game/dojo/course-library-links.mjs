import { createDojoIcon } from './icons.mjs';
import { libraryCrossAreaCopy as copy, libraryLoadCopy } from './copy/library/ui.mjs';
import { loadShogiLibrary } from './library-loader.mjs';
import { focusLessonControl } from './focus.mjs';
import { setDojoSquareText } from './square-text.mjs';

export function createCourseLibraryLinks(document, { signal, openLesson }) {
  const chapters = new Map();
  return function chapterLinks(id) {
    if (chapters.has(id)) return chapters.get(id);
    const group = document.createElement('details');
    group.setAttribute('data-dojo-course-library', '');
    const summary = document.createElement('summary');
    summary.textContent = copy.inLibrary;
    if (document.createElementNS) summary.prepend(createDojoIcon(document, 'topics'));
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.dataset.dojoAction = 'course-library-retry';
    retry.textContent = libraryLoadCopy.retry;
    if (document.createElementNS) retry.prepend(createDojoIcon(document, 'again'));
    const links = document.createElement('ul');
    group.append(summary, status, retry, links);
    chapters.set(id, group);
    retry.hidden = true;
    let loaded = false;
    let pending = false;

    async function open(again = false) {
      if (!group.open || loaded || pending || signal.aborted) return;
      pending = true;
      status.textContent = libraryLoadCopy.loading;
      const shouldFocus = again && document.activeElement === retry;
      retry.hidden = true;
      try {
        const asset = await loadShogiLibrary({ document, retry: again });
        if (signal.aborted) return;
        const entries = asset.chapterLibraryLinks(id);
        for (const { id, title } of entries) {
          const item = document.createElement('li');
          const button = document.createElement('button');
          button.type = 'button';
          setDojoSquareText(button, title, true);
          if (document.createElementNS) button.prepend(createDojoIcon(document, 'chev'));
          button.dataset.dojoAction = 'course-to-library';
          button.setAttribute('aria-label', copy.openInLibrary(title));
          button.addEventListener('click', () => openLesson(id), { signal });
          item.append(button);
          links.append(item);
        }
        loaded = true;
        status.textContent = '';
        if (shouldFocus && document.activeElement === document.body) focusLessonControl(links.querySelector('button'));
      } catch (error) {
        if (signal.aborted) return;
        console.error(error);
        status.textContent = libraryLoadCopy.failed;
        retry.hidden = false;
        if (shouldFocus && document.activeElement === document.body) focusLessonControl(retry);
      } finally {
        pending = false;
      }
    }
    group.addEventListener('toggle', () => open(), { signal });
    retry.addEventListener('click', () => open(true), { signal });
    return group;
  };
}
