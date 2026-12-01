import ui from './copy/library/ui.mjs';
// Gate 1's verified positions and gate 2's Teaching example tags. A tag names
// a row and a one-based ply from its source start, including native presets.
export const libraryTactics = {
  fork: {
    quick: ['6.1', '6.5'],
    tags: ['H2:main@5', 'P1:main@1', 'P3:main@1', 'P4:main@1', 'P4:ex-1@1', 'M2:main@1'],
  },
  'defend-fork': { quick: ['6.5'], tags: ['M17:main@1'] },
  'pin-skewer': { quick: ['6.2'], tags: ['H2:main@5', 'H3:main@1', 'M5:main@1', 'M8:main@1'] },
  'striking-pawn': { quick: ['6.3'], tags: ['M23:main@25', 'H2:main@1', 'M1:main@1'] },
  'dangling-pawn': { quick: ['6.4'], tags: ['M13:main@9', 'M4:main@1'] },
  'sacrifice-line': { background: ['3.3', '5.2', '9.3'], tags: ['E20:main@1', 'M16:main@1', 'E10:main@1'] },
  'drawing-defender': { quick: ['6.3', '5.2'], tags: ['H2:ex-1@2', 'M23:main@29', 'M1:main@2'] },
  'promotion-threat': { quick: ['2.3', '6.4'], tags: ['H2:main@1', 'M23:main@25', 'K6b:main@78'] },
  'defend-drop': {
    quick: ['10.4', '4.1'],
    tags: ['H4:main@1', 'M21:main@3', 'K2:main#route-1-2@4', 'M6:main@1', 'M14:main@1', 'E2:main@1', 'E14:main@1'],
  },
  'checks-time': { background: ['10.3', '10.4'], tags: ['E18:main@1', 'K2:main#route-1-2@4'] },
  'king-escape': {
    quick: ['4.1'], background: ['10.3'], tags: ['E12:main@1', 'H7:main@1', 'K2:main@2', 'E13:main@3'],
  },
  'threat-mate': { quick: ['10.1'], tags: ['K1:main@21', 'E3:main@1'] },
  'defend-threat': { tags: ['E6:main@1'] },
  unstoppable: { quick: ['10.2'], tags: ['K1:main@25', 'E16:main@1'] },
  'edge-attack': { quick: ['9.1'], tags: ['M11:main@1'], related: ['K5b:main@3', 'K4:main@107'] },
  'open-file': { quick: ['9.3'], tags: ['H6:main@1', 'O2:main@5'] },
  'switch-wings': { background: ['7.3', '9.3'], tags: ['H5:main@1', 'F6:main#r28-9c9d-1ptmn80@37'] },
  discovered: { tags: ['M3:main@1'] },
  trap: { tags: ['M15:main@5'] },
  joining: { tags: ['M9:main@3'] },
  'held-back': { tags: ['M12:main@1'] },
  focal: { tags: ['M10:main@1'] },
};

function tacticLine(lessons, key) {
  const [lessonId, rowId, ply] = key.split(/[:@]/);
  const line = lessons[lessonId].lines[rowId];
  return { lessonId, rowId, ply: Number(ply), line };
}

export function renderTacticFinder(id, { el, button, lessons, lessonRow, skillTitle, openCourse }) {
  const copy = ui.tactic;

  const item = libraryTactics[id];
  const text = ui.tactics[id];
  const sections = [];
  const matches = key => tacticLine(lessons, key).line.type === 'teaching';

  function group(name, actions, help) {
    if (!actions.length) return;
    const section = el('section', 'section');
    section.append(el('h6', 'section-heading', name));
    if (help) section.append(el('p', 'group-note', help));
    section.append(...actions);
    sections.push(section);
  }

  function courseLink(skill, background = false) {
    const title = skillTitle(skill);
    const node = button('library-course-link', background ? copy.background(title) : title,
      'course:' + skill, () => openCourse(skill, { phase: 'try' }));
    node.setAttribute('aria-label', ui.crossArea.openInCourse(background ? copy.background(title) : title));
    if (background) node.title = copy.backgroundHelp;
    return node;
  }

  function study(key) {
    const { lessonId, rowId, ply, line } = tacticLine(lessons, key);
    const entry = el('div', 'tag');
    const control = lessonRow(lessonId, { rowId, atPly: ply - 1, mode: 'watch', fromTactic: true }, 'tactic:' + key);
    const description = el('p', 'tag-note', text.tags[key]);
    const watchMove = copy.openAt(line.firstMove + ply - 1);
    description.append(el('small', 'tag-move', watchMove));
    control.setAttribute('aria-description', [control.getAttribute('aria-description'), watchMove].filter(Boolean).join(' '));
    entry.append(control, description);
    return entry;
  }

  group(copy.groups.quick, [
    ...(item.quick ?? []).map(id => courseLink(id)),
    ...(item.background ?? []).map(id => courseLink(id, true)),
  ], item.quick?.length && copy.quickHelp);
  group(copy.groups.worked, item.tags.filter(matches).map(study));
  group(copy.groups.games, item.tags.filter(key => !matches(key)).map(study));
  group(copy.related, (item.related ?? []).map(study), copy.relatedHelp);
  sections.push(el('p', 'group-note', copy.noCredit));
  return { title: text.name, blurb: text.blurb, children: sections };
}
