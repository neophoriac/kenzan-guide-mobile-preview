import { mountDojo } from './controller.mjs';
import { createDojoIcon } from './icons.mjs';
import { createDojoBoard } from './board.mjs';
import { attackMarks } from './attacks.mjs';
import { markCopy, skillCopy, ui as dojoUi } from './copy/index.mjs';
import { createLessonInput, focusLessonOrigin } from './lesson-input.mjs';
import { mountDojoLessonChrome } from './lesson-chrome.mjs';
import { createDojoLessonLayout, isShogiGamePage } from './lesson-layout.mjs';
import { moveOrigin } from './session.mjs';
import { playDojoAnimation } from './motion.mjs';
import { moveLabel, NAMES, pieceName } from '../board-view.mjs';
import { ShogiMatch } from '../match.mjs';
import { createPracticeEngine } from '../practice-client.mjs';
import { visitLessonPly, waitForLessonReply } from '../learn/rewind.mjs';
import { relatedLessonsFor } from '../learn/related-lessons.mjs';
import { createCourseLibraryLinks } from './course-library-links.mjs';
import { libraryLoadCopy } from './copy/library/ui.mjs';
import { canFocus, focusLessonControl } from './focus.mjs';
import { loadShogiLibrary } from './library-loader.mjs';
import { isLibraryPlayed, libraryStatus } from './progress.mjs';
import { getDojoProgressStore } from './progress-store.mjs';

const shared = { ShogiMatch, dojoUi, moveLabel, NAMES, pieceName, attackMarks, markCopy, moveOrigin,
  createDojoBoard, createLessonInput, focusLessonOrigin, mountDojoLessonChrome, createDojoLessonLayout,
  createPracticeEngine, playDojoAnimation, visitLessonPly, waitForLessonReply };

export function mountDojoWorkspace(root, { state, signal, libraryData, glossary, ...host }) {
  state.area ??= 'course';
  const document = root.ownerDocument;
  const window = document.defaultView;
  const narrowChrome = window.matchMedia('(width<48.01rem)');
  const switcher = [...root.querySelectorAll('[data-dojo-area]')];
  const libraryHost = root.querySelector('[data-dojo-library]');
  const libraryView = root.querySelector('[data-dojo-library-view]');
  const status = root.querySelector('[data-dojo-library-status]');
  const notice = status.querySelector('p');
  const retry = status.querySelector('button');
  if (isShogiGamePage(root)) {
    for (const button of switcher) {
      const area = button.dataset.dojoArea;
      button.prepend(createDojoIcon(document, area === 'course' ? 'path' : 'topics'));
    }
    retry.prepend(createDojoIcon(document, 'again'));
  }
  const courseGrid = root.querySelector('[data-dojo-grid]');
  const tableTemplate = root.querySelector('[data-dojo-library-table]');
  const chapterLinks = createCourseLibraryLinks(document, { signal, openLesson: requestLibraryView });
  const course = mountDojo(root, { ...host, state, signal, glossary, chapterLinks,
    observeGrid: update => host.observeGrid(courseGrid, update) });
  let open = false;
  let library;
  let revision = 0;
  let queuedLesson;
  const libraryHome = Symbol();
  let releaseChrome;

  function requestLibraryView(view) {
    queuedLesson = view;
    if (state.area === 'library' && library) showLibrary();
    else setArea('library');
  }

  function openCourse(id, options) {
    setArea('course');
    return course.openSkill(id, options);
  }

  function showLibrary() {
    const destination = queuedLesson;
    queuedLesson = undefined;
    if (destination === libraryHome) library.openHome();
    library.setOpen(true);
    if (typeof destination === 'string') library.openLesson(destination);
  }

  const skillTitle = id => skillCopy(id)?.title;
  const rankNames = new Map(libraryData.routes.opponents.map(route => [route.id, route.name]));
  const routeName = id => rankNames.get(id);

  async function activateLibrary(reload = false) {
    const id = ++revision;
    const current = () => open && state.area === 'library' && id === revision && !signal.aborted;
    notice.textContent = libraryLoadCopy.loading;
    status.hidden = false;
    retry.hidden = true;
    try {
      const mount = await loadShogiLibrary({ document, retry: reload });
      if (!current()) return;
      library ??= mount(libraryView, {
        ...host, ...libraryData, glossary, signal, shared, tableTemplate, state: state.library ??= {},
        openCourse, skillTitle, routeName, relatedLessonsFor,
        progress: getDojoProgressStore(), isLibraryPlayed, libraryStatus,
      });
      status.hidden = true;
      showLibrary();
      if (reload && document.activeElement === document.body) library.focusPathPrimary();
    } catch (error) {
      if (!current()) return;
      console.error(error);
      notice.textContent = libraryLoadCopy.failed;
      retry.hidden = false;
      if (reload && document.activeElement === document.body) focusLessonControl(retry);
    }
  }

  function renderArea() {
    revision++;
    const active = open && state.area === 'library';
    for (const button of switcher) button.setAttribute('aria-pressed', String(button.dataset.dojoArea === state.area));
    if (active) {
      course.setOpen(false);
      libraryHost.hidden = false;
      if (library) showLibrary();
      else activateLibrary();
    } else {
      queuedLesson = undefined;
      library?.setOpen(false);
      libraryHost.hidden = true;
      course.setOpen(open);
    }
  }

  function setArea(area) {
    if (!open || area === state.area) return;
    state.area = area;
    renderArea();
  }

  for (const button of switcher) button.addEventListener('click', () => setArea(button.dataset.dojoArea), { signal });
  retry.addEventListener('click', () => activateLibrary(true), { signal });

  function protectNarrowControls() {
    releaseChrome?.();
    releaseChrome = undefined;
    if (isShogiGamePage(root) || !open || !narrowChrome.matches) return;
    releaseChrome = window.kenzanGuideChrome?.protectDojoControls?.(root, target => {
      const fallback = switcher.find(button => button.dataset.dojoArea === state.area);
      const control = canFocus(target) ? target : fallback;
      control?.focus({ preventScroll: true });
    });
  }

  narrowChrome.addEventListener('change', protectNarrowControls, { signal });
  function setOpen(value) {
    if (open === value) return;
    open = value;
    root.hidden = !value;
    protectNarrowControls();
    renderArea();
  }

  signal.addEventListener('abort', () => setOpen(false), { once: true });
  return {
    setOpen,
    openCourse,
    openLibraryLesson: requestLibraryView,
    openLibraryHome: () => requestLibraryView(libraryHome),
    refresh() {
      if (!open) return;
      if (state.area === 'course') course.refresh();
      else library?.refresh();
    },
    focusPathPrimary() {
      if (state.area === 'course') course.focusPathPrimary();
      else if (library) library.focusPathPrimary();
      else focusLessonControl(retry.hidden ? switcher[1] : retry);
    },
  };
}
