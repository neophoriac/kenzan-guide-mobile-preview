import ui from './copy/library/ui.mjs';
// Required steps and optional routes from the approved plan edges in gate 2.
export const libraryPlans = {
  'beat-nukesaku': {
    required: ['O2', 'F1', 'M23'],
    optional: [{ from: 'O2', lesson: 'M4', next: 'M23' }],
  },
  'central-rook': { required: ['O11', 'O3', 'M4', 'E16'] },
  'rook-invasions': { required: ['M14', 'E14'] },
  'third-file': { required: ['O13', 'F13'] },
  'switch-wings': { required: ['O10', 'H5'] },
  'bishop-in-hand': { required: ['O5', 'M16', 'H3'] },
  'anaguma-edge': { required: ['F1', 'F3', 'M11', 'E4'] },
  yagura: {
    required: ['O6', 'F2', 'O4', 'M15'],
    optional: [{ from: 'O6', lesson: 'H4' }],
  },
  'mino-crown': { required: ['O10', 'O3', 'F7'] },
  knight: { required: ['P3', 'M7', 'E8'] },
  'double-wing': { required: ['O18', 'F12'] },
};

export function planProgress(plan, isPlayed) {
  const pending = plan.required.filter(lesson => !isPlayed(lesson));
  return { done: plan.required.length - pending.length, total: plan.required.length, next: pending[0] };
}

export function nextRequiredStep(planId, lessonId) {
  const plan = libraryPlans[planId];
  const index = plan?.required.indexOf(lessonId) ?? -1;
  return index < 0 ? undefined : plan.required[index + 1];
}

export function renderLibraryPlan(id, { el, button, openLesson, lessonRow, isPlayed }) {
  const plan = libraryPlans[id];
  const copy = ui.plans[id];
  const { done, total, next } = planProgress(plan, isPlayed);
  const summary = el('div', 'plan-summary');
  summary.append(el('span', 'plan-progress', ui.plan.progress(done, total)));
  if (next) {
    const start = button('library-continue-plan', done ? ui.plan.continue : ui.plan.start, 'plan-continue:' + id, () =>
      openLesson(next, { planId: id }, 'plan-continue:' + id));
    start.setAttribute('data-dojo-primary', '');
    summary.append(start);
  } else summary.append(el('strong', null, ui.plan.complete));

  const steps = el('ol', 'study-list');
  for (const [index, lesson] of plan.required.entries()) {
    const item = el('li', 'study');
    const previous = plan.required[index - 1];
    if (previous) item.append(el('p', 'bridge', copy.bridges[previous + '>' + lesson]));
    item.append(lessonRow(lesson, { planId: id }));
    for (const choice of plan.optional?.filter(choice => choice.from === lesson) ?? []) {
      const extra = el('div', 'optional');
      const label = el('strong', null, ui.plan.optional);
      label.title = ui.plan.optionalHelp;
      extra.append(label, el('p', 'bridge', copy.bridges[lesson + '>' + choice.lesson]),
        lessonRow(choice.lesson, { planId: id, optional: true }));
      if (choice.next) extra.append(el('p', 'bridge', copy.bridges[choice.lesson + '>' + choice.next]));
      item.append(extra);
    }
    steps.append(item);
  }
  return { title: copy.name, blurb: copy.blurb, children: [summary, steps] };
}
