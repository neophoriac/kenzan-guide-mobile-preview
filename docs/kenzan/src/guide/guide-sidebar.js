function mountGuideSidebar(layout, topics, signal, state, navigate) {
  const sidebar = layout.querySelector('.sidebar');
  const toggle = layout.querySelector('.index-toggle');
  const drawer = setupSidebar(layout, false, null, signal, state);
  const rail = layout.querySelector('.guide-shogi-rail');
  const reopen = rail.querySelector('button');
  const dock = rail.parentElement;
  const panel = layout.querySelector('.sidebar-panel');
  const main = layout.querySelector('#guide');
  let overlay = false;
  const groups = new Map([...sidebar.querySelectorAll('[data-guide-group]')].map(group => [group.dataset.guideGroup, {
    button: group.querySelector('.guide-group-heading'),
    panel: group.querySelector('.guide-nav-topics'),
  }]));
  const topicLinks = [...sidebar.querySelectorAll('[data-topic-link], [data-guide-tool]')];
  const sectionLists = [...sidebar.querySelectorAll('[data-topic-sections]')];
  let openGroup = state.group ?? topics.registry.groups[0].id;
  let sections = [];
  let currentSection;
  let navigating = false;
  let requestedSection;
  let arrival;
  let frame;
  const pageSize = new ResizeObserver(trackSection);

  function showOverlay(show, restoreFocus = false) {
    if (show === overlay) return;
    overlay = show;
    layout.toggleAttribute('data-shogi-sidebar-open', show);
    panel.inert = show ? false : drawer.collapsed;
    main.inert = show;
    reopen.setAttribute('aria-expanded', String(show));
    if (show) sidebar.querySelector('a[href]')?.focus({ preventScroll: true });
    else if (restoreFocus) reopen.focus({ preventScroll: true });
  }

  reopen.addEventListener('click', () => showOverlay(!overlay, true), { signal });
  window.addEventListener('pointerdown', event => {
    if (overlay && !dock.contains(event.target)) showOverlay(false, true);
  }, { signal });
  window.addEventListener('keydown', event => {
    if (!overlay || event.key !== 'Escape') return;
    event.preventDefault();
    showOverlay(false, true);
  }, { signal });

  function setCurrentSection(link) {
    if (link === currentSection) return;
    currentSection?.removeAttribute('aria-current');
    currentSection = link;
    currentSection?.setAttribute('aria-current', 'location');
  }

  function markSection() {
    frame = undefined;
    if (navigating) return;
    const root = document.documentElement;
    const clearance = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 32;
    const inPage = sections.flatMap(({ id, link }) => {
      const target = document.getElementById(id);
      if (!target || !topics.page?.contains(target) || !target.getClientRects().length) return [];
      return [{ link, top: target.getBoundingClientRect().top }];
    }).sort((a, b) => a.top - b.top);
    if (arrival) {
      // Short destinations can hit the document's scroll limit before their
      // headings reach the scroll-padding line. Retain the requested row there.
      if (Math.abs(window.scrollY - arrival.scrollY) < 1 &&
          inPage.some(({ link, top }) => link === arrival.link && top < innerHeight)) return;
      arrival = undefined;
    }
    const limit = root.scrollHeight - innerHeight;
    const bottom = limit > 1 && window.scrollY >= limit - 1;
    const section = bottom ? inPage.findLast(({ top }) => top < innerHeight)
      : inPage.findLast(({ top }) => top <= clearance) ?? inPage.find(({ top }) => top < innerHeight);
    setCurrentSection(section?.link);
  }

  function trackSection() {
    if (frame === undefined) frame = requestAnimationFrame(markSection);
  }

  function beginSectionNavigation(id, { trackPosition = false } = {}) {
    navigating = true;
    arrival = undefined;
    requestedSection = trackPosition ? undefined : sections.find(section => section.id === id);
    if (requestedSection) setCurrentSection(requestedSection.link);
  }

  function finishSectionNavigation() {
    navigating = false;
    if (requestedSection) arrival = { link: requestedSection.link, scrollY: window.scrollY };
    requestedSection = undefined;
    trackSection();
  }

  function reflect() {
    showOverlay(false);
    const { current } = topics;
    const group = topics.registry.groups.find(group => group.topics.some(topic => topic.id === current));
    if (group) openGroup = group.id;
    for (const [id, { button, panel }] of groups) {
      button.setAttribute('aria-expanded', String(id === openGroup));
      panel.hidden = id !== openGroup;
    }
    for (const link of topicLinks) {
      if ((link.dataset.topicLink ?? link.dataset.guideTool) === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    sections = [];
    setCurrentSection(undefined);
    arrival = undefined;
    for (const list of sectionLists) {
      list.hidden = list.dataset.topicSections !== current;
      if (!list.hidden) sections = [...list.querySelectorAll('[data-section-link]')].map(link =>
        ({ id: link.dataset.sectionLink, link }));
    }
    pageSize.disconnect();
    if (sections.length) pageSize.observe(topics.page);
    trackSection();
  }

  sidebar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer.closeOnMobile()) toggle.focus();
  }, { signal });
  sidebar.addEventListener('click', event => {
    const group = event.target.closest('.guide-group-heading');
    if (group) {
      const { topics: entries } = topics.registry.groups.find(entry => entry.id === group.closest('[data-guide-group]').dataset.guideGroup);
      openGroup = group.closest('[data-guide-group]').dataset.guideGroup;
      const url = new URL(location.href);
      url.hash = '#' + entries[0].id;
      navigate(url);
      return;
    }
    const link = event.target.closest('a[href]');
    if (link && !event.defaultPrevented && event.button === 0 && !event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey) {
      if (link.dataset.sectionLink) beginSectionNavigation(link.dataset.sectionLink);
      if (overlay) showOverlay(false, true);
      else drawer.closeOnMobile();
    }
  }, { signal });
  layout.addEventListener('kenzan:topic-shown', reflect, { signal });
  layout.addEventListener('toggle', event => {
    if (topics.page?.contains(event.target)) trackSection();
  }, { capture: true, signal });
  window.addEventListener('scroll', trackSection, { passive: true, signal });
  window.addEventListener('resize', trackSection, { signal });
  matchMedia('(max-width: 48rem)').addEventListener('change', () => {
    if (overlay) panel.inert = false;
  }, { signal });
  signal.addEventListener('abort', () => {
    state.group = openGroup;
    pageSize.disconnect();
    if (frame !== undefined) cancelAnimationFrame(frame);
  }, { once: true });

  return { beginSectionNavigation, finishSectionNavigation };
}
