import { mountLibraryBrowser } from './library-browser.mjs';
import { createLibraryItinerary } from './library-itinerary.mjs';
import { createLibraryKenzan } from './library-kenzan.mjs';
import { mountLibraryLesson } from './library-lesson.mjs';
import { chapterLibraryLinks } from './library-links.mjs';

export function mountShogiLibrary(root, { routes, learnLessons, lessonProgress, lookupReply, standard, state, ...options }) {
  const lessons = createLibraryItinerary(learnLessons, lessonProgress, lookupReply, createLibraryKenzan(routes), standard);
  const home = root.ownerDocument.createElement('div');
  root.append(home);
  const browser = mountLibraryBrowser(home, { ...options, state, lessons, onLesson: openLesson });
  let lesson;
  let open = false;

  function getLessonPanel() {
    lesson ??= mountLibraryLesson(root, {
      ...options, state, lessons, routes, onBack: back, onPlan: back, onLesson: openLesson,
    });
    return lesson;
  }

  function openLesson(id, entry) {
    if (!lessons[id]) return false;
    browser.setVisible(false);
    const panel = getLessonPanel();
    panel.openLesson(id, entry);
    panel.setOpen(open);
    if (open) panel.focusEntry();
    return true;
  }

  // A plan id names a Library plan; an opponent's preparation returns as 'opponents:<id>'.
  function back(planId) {
    state.view = 'home';
    if (planId) state.selection = planId.includes(':') ? planId : 'plan:' + planId;
    browser.setVisible(open);
    lesson?.setOpen(false);
    if (open) browser.restoreFocus();
  }

  function setOpen(next) {
    open = next;
    const showingLesson = next && state.view === 'lesson' && Boolean(state.session);
    browser.setVisible(next && !showingLesson);
    if (showingLesson) getLessonPanel().setOpen(true);
    else lesson?.setOpen(false);
  }

  return {
    setOpen, openLesson,
    openHome() {
      state.view = 'home';
      if (open) setOpen(true);
    },
    refresh() {
      if (state.view === 'lesson') lesson?.refresh();
      else browser.refresh();
    },
    focusPathPrimary() {
      if (state.view === 'lesson') lesson?.focusFallback();
      else browser.focusPrimary();
    },
  };
}

mountShogiLibrary.chapterLibraryLinks = chapterLibraryLinks;
// The build stamp the board checks before using this Library (library-loader.mjs).
mountShogiLibrary.build = typeof SHOGI_LIBRARY_BUILD === 'string' ? SHOGI_LIBRARY_BUILD : undefined;
if (globalThis.document?.currentScript) document.currentScript.mountShogiLibrary = mountShogiLibrary;
