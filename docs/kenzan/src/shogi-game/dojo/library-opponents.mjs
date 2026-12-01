import ui from './copy/library/ui.mjs';

// Study order from gate 1, updated with the native studies admitted in §7.
// Course skill ids and Library lesson ids distinguish the two destinations.
export const libraryOpponentStudies = {
  'ranked-00': ['7.1', 'O2', 'F1', 'M23'],
  'ranked-01': ['5.2', 'O2', 'H2'],
  'ranked-27': ['7.3', 'O10', 'O13', 'F13'],
  'ranked-25+ranked-28': ['9.3', 'F4', 'O18', 'F12'],
  'ranked-15+ranked-21': ['1.4', 'F6', ['F13', 'M21']],
  'ranked-23': ['8.1', 'F3', 'H5', 'H6'],
  'ranked-24+ranked-29': ['8.1', 'F5', 'M21', 'E20'],
  'ranked-30': ['10.3', 'M21', 'E18', 'E20'],
  'challenge-01': ['10.1', '10.2', 'E20'],
  'challenge-02': ['12.2', 'K5a', 'E19'],
  'challenge-03': ['2.2', '2.3', '10.3', 'K6a'],
  'challenge-04': ['12.1', '2.3', 'K1', 'K6b'],
  'challenge-05': ['6.4', 'H2', 'M23'],
  'challenge-06': ['12.2', 'K5b', 'H5'],
  'challenge-07': ['10.4', 'K2', 'E12'],
  'challenge-08': ['4.1', 'K3', 'O5', 'H3'],
  'challenge-09': ['1.4', '12.3', 'E19'],
  'challenge-10': ['12.3', 'M22', 'K4'],
  'challenge-11': ['12.2', '10.4', 'K5c'],
};

export function opponentRoutes(id) {
  return id.split('+').map(matchId => ({ mode: matchId.startsWith('challenge-') ? 'challenge' : 'practice', matchId }));
}

export function renderOpponentGuide(id, { el, button, lessonRow, skillTitle, routeName, openCourse, openMode }) {
  const copy = ui.opponent;

  const info = ui.opponents[id];
  const study = el('section', 'section');
  study.append(el('h6', 'section-heading', copy.studyFirst));
  const suggestions = el('ol', 'study-list');
  for (const entry of libraryOpponentStudies[id]) {
    const item = el('li', 'study');
    for (const target of [entry].flat()) {
      if (target.includes('.')) {
        const name = skillTitle(target);
        const link = button('library-course-link', name, 'course:' + target, () => openCourse(target, { phase: 'idea' }));
        link.setAttribute('aria-label', ui.crossArea.openInCourse(name));
        item.append(link);
      } else item.append(lessonRow(target));
    }
    suggestions.append(item);
  }
  study.append(suggestions);

  const evidence = el('ul', 'evidence');
  for (const { label, text } of info.statements) {
    const item = el('li', 'claim');
    const marker = el('strong', 'evidence-label', copy.labels[label]);
    marker.title = copy.labelHelp[label];
    item.append(marker, el('p', null, text));
    evidence.append(item);
  }

  const routes = el('div', 'group-actions');
  for (const route of opponentRoutes(id)) {
    const name = id.includes('+') ? routeName(route.matchId) : info.name;
    routes.append(button('library-route', copy.route[route.mode](name), route.matchId, () => openMode(route)));
  }
  return { title: info.name, blurb: copy.disclaimer, children: [study, evidence, routes] };
}
