import ui from './copy/library/ui.mjs';
import { ladderPrepCopy } from './library-copy.mjs';
import { ladderBeaten, ladderLessonId, ladderOpponent, ladderOpponents, ladderPhases, ladderPlan, ladderStudies } from './library-ladder.mjs';

export { ladderBeaten };

// Challenge study order from gate 1, updated with the native studies admitted in §7.
// Course skill ids and Library lesson ids distinguish the two destinations.
// The 31 ranked opponents are prepared from their connected routes (library-ladder.mjs).
export const libraryOpponentStudies = {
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

// Ranked opponents in ladder order, then the challenges.
export const libraryOpponentIds = [...ladderOpponents.map(opponent => opponent.id), ...Object.keys(libraryOpponentStudies)];

export function opponentRoutes(id) {
  return id.split('+').map(matchId => ({ mode: matchId.startsWith('challenge-') ? 'challenge' : 'practice', matchId }));
}

// Progress toward an opponent: lessons studied, routes rehearsed, and a win from the first move.
export function ladderProgress(opponentId, { lessons, isPlayed, getRecord }) {
  const opponent = ladderOpponent(opponentId);
  const lessonId = ladderLessonId(opponentId);
  const done = getRecord(lessonId).done;
  const studies = ladderStudies(opponentId).required;
  const rows = opponent.routes.map(route => route.row);
  const rehearsed = rows.filter(row => done.includes(lessons[lessonId].lines[row].completionId));
  const beaten = ladderBeaten(opponentId, getRecord);
  const studied = studies.filter(isPlayed);
  return { lessonId, studies, studied, rows, rehearsed, beaten,
    nextStudy: studies.find(id => !isPlayed(id)), nextRow: rows.find(row => !rehearsed.includes(row)) };
}

// The plans that open the ranked routes, with how many opponents each one beats.
export function ladderPlans() {
  const counts = new Map();
  for (const opponent of ladderOpponents) counts.set(ladderPlan(opponent.id), (counts.get(ladderPlan(opponent.id)) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]).map(([lesson, count]) => ({ lesson, count }));
}

function renderStatements(el, statements) {
  const copy = ui.opponent;
  const evidence = el('ul', 'evidence');
  for (const { label, text } of statements) {
    const item = el('li', 'claim');
    const marker = el('strong', 'evidence-label', copy.labels[label]);
    marker.title = copy.labelHelp[label];
    item.append(marker, el('p', null, text));
    evidence.append(item);
  }
  return evidence;
}

function renderChallengeGuide(id, { el, button, lessonRow, skillTitle, routeName, openCourse, openMode }) {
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

  const routes = el('div', 'group-actions');
  for (const route of opponentRoutes(id)) {
    const name = id.includes('+') ? routeName(route.matchId) : info.name;
    routes.append(button('library-route', copy.route[route.mode](name), route.matchId, () => openMode(route)));
  }
  return { title: info.name, blurb: copy.disclaimer, children: [study, renderStatements(el, info.statements), routes] };
}

// One route: its lessons with the bridges between them, the rehearsal, the key moments and the game.
function renderRoute(opponent, route, context) {
  const { el, button, lessonRow, openLesson } = context;
  const copy = ui.opponent.ladder;
  const prep = ladderPrepCopy(opponent.id).routes[route.row];
  const lessonId = ladderLessonId(opponent.id);
  const planId = 'opponents:' + opponent.id;
  const section = el('section', 'section');
  section.setAttribute('data-dojo-library-route', route.row);
  section.append(el('h6', 'section-heading', copy.side[route.first]));
  if (opponent.routes.length === 1) section.append(el('p', 'group-note', copy.oneSide[route.first]));

  const steps = el('ol', 'study-list');
  route.phases.forEach((phase, index) => {
    const item = el('li', 'study');
    if (index) item.append(el('p', 'bridge', prep.bridges[index - 1]));
    item.append(el('span', 'phase', ui.ladder.phase[phase.phase]),
      lessonRow(phase.lesson, { planId }, 'lesson:' + phase.lesson + ':' + route.row));
    steps.append(item);
  });
  const rehearse = el('li', 'study');
  rehearse.append(el('p', 'bridge', copy.rehearseNote({ name: opponent.name })),
    el('span', 'phase', copy.rehearse), lessonRow(lessonId, { rowId: route.row, planId }, 'rehearse:' + route.row));
  steps.append(rehearse);
  section.append(steps);

  const moments = el('div', 'group-actions');
  moments.setAttribute('data-dojo-library-moments', '');
  for (const phase of ladderPhases(route).slice(1)) {
    const label = copy.moment({ phase: ui.ladder.phase[phase.phase], move: phase.startPly + 1 });
    moments.append(button('library-moment', label, 'moment:' + route.row + ':' + phase.phase, () =>
      openLesson(lessonId, { rowId: route.row, atPly: phase.startPly, mode: 'play', fromTactic: true, planId },
        'moment:' + route.row + ':' + phase.phase)));
  }
  if (moments.children.length) section.append(el('p', 'group-note', copy.momentsNote), moments);

  const play = button('library-ladder-game', copy.play({ name: opponent.name, first: route.first }), 'game:' + route.row, () =>
    openLesson(lessonId, { rowId: route.row, game: true, planId }, 'game:' + route.row), 'opponent');
  play.setAttribute('aria-description', copy.playHelp);
  section.append(play);
  return section;
}

function renderLadderGuide(id, context) {
  const { el, button, lessons, isPlayed, getRecord, openMode, openLesson, select } = context;
  const copy = ui.opponent.ladder;
  const opponent = ladderOpponent(id);
  const prep = ladderPrepCopy(id);
  const state = ladderProgress(id, { lessons, isPlayed, getRecord });

  const summary = el('div', 'plan-summary');
  summary.append(el('span', 'plan-progress', copy.progress({
    studied: state.studied.length, studies: state.studies.length,
    rehearsed: state.rehearsed.length, routes: state.rows.length, beaten: state.beaten,
  })));
  // After a win, suggest the next opponent up the ladder that isn't beaten yet.
  const index = ladderOpponents.indexOf(opponent);
  const nextOpponent = [...ladderOpponents.slice(index + 1), ...ladderOpponents.slice(0, index)]
    .find(item => !ladderBeaten(item.id, getRecord));
  const planId = 'opponents:' + id;
  let primary;
  if (state.nextStudy) {
    const label = state.studied.length ? copy.continueStudy : copy.startStudy;
    primary = button('library-continue-plan', label, 'ladder-continue:' + id, () =>
      openLesson(state.nextStudy, { planId }, 'ladder-continue:' + id));
  } else if (state.nextRow) {
    primary = button('library-continue-plan', copy.continueRehearse, 'ladder-continue:' + id, () =>
      openLesson(state.lessonId, { rowId: state.nextRow, planId }, 'ladder-continue:' + id));
  } else if (!state.beaten) {
    const row = state.rows[0];
    primary = button('library-continue-plan', copy.play({ name: opponent.name, first: opponent.routes[0].first }), 'ladder-continue:' + id, () =>
      openLesson(state.lessonId, { rowId: row, game: true, planId }, 'ladder-continue:' + id), 'opponent');
  } else if (nextOpponent) {
    primary = button('library-continue-plan', copy.nextOpponent({ name: nextOpponent.name }), 'ladder-next:' + id, () =>
      select('opponents:' + nextOpponent.id, { focusDetail: true }));
  } else summary.append(el('strong', null, copy.ladderComplete));
  if (primary) {
    primary.setAttribute('data-dojo-primary', '');
    summary.append(primary);
  }

  const routes = opponent.routes.map(route => renderRoute(opponent, route, { ...context, planId }));
  const also = ladderStudies(id).also;
  const children = [summary, ...routes];
  if (also.length) {
    const section = el('section', 'section');
    section.append(el('h6', 'section-heading', copy.also), el('p', 'group-note', copy.alsoNote));
    const list = el('div', 'study-list');
    for (const lesson of also) list.append(context.lessonRow(lesson, { planId, optional: true }, 'also:' + lesson));
    section.append(list);
    children.push(section);
  }
  children.push(renderStatements(el, prep.statements));
  const freePlay = el('div', 'group-actions');
  freePlay.append(button('library-route', copy.freePlay({ name: opponent.name }), id, () =>
    openMode({ mode: 'practice', matchId: id })));
  children.push(freePlay);
  return { title: opponent.name, blurb: copy.intro({ rank: opponent.rank }), children };
}

export function renderOpponentGuide(id, context) {
  return ladderOpponent(id) ? renderLadderGuide(id, context) : renderChallengeGuide(id, context);
}
