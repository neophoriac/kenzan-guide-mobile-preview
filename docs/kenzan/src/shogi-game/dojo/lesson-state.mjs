import { chapterFor, getSkill, skillAfter } from './catalogue.mjs';
import { chapterCopy, markCopy, skillCopy, ui } from './copy/index.mjs';
import { EMPTY_SKILL, masteryCount } from './progress.mjs';

const text = ui.lesson;
const action = (id, label, options) => ({ id, label, ...options });

function lessonSteps(skill, { phase, index = 0, frame = 0 }, record, watched) {
  const total = skill.drills.length;
  const steps = [
    { id: 'idea', label: text.step.watch, name: text.stepName.watch, complete: watched || phase === 'idea' && frame === skill.idea.length - 1 },
    { id: 'try', label: text.step.try, name: text.stepName.try, complete: record.solvedSteps.includes(skill.try.id) },
    ...skill.drills.map((exercise, index) => ({
      id: String(index), label: text.step.practice({ n: index + 1 }), name: text.stepName.practice({ n: index + 1, total }),
      complete: record.solvedSteps.includes(exercise.id),
    })),
  ];
  const selected = phase === 'drill' ? String(index) : phase;
  return steps.map(step => {
    const current = step.id === selected;
    const status = step.id === 'idea' ? text.stepWatched : text.stepSolved;
    const name = [step.name, step.complete && status, current && text.stepCurrent].filter(Boolean).join(', ');
    return { ...step, name, current };
  });
}

function doneView(skill, copy, record, chapter, stamp) {
  const unsolved = skill.drills.map((exercise, index) => record.solvedSteps.includes(exercise.id) ? -1 : index)
    .filter(index => index >= 0);
  const complete = unsolved.length === 0;
  const next = skillAfter(getSkill(skill.id));
  const actions = [];
  if (!complete) actions.push(action('open-unsolved', text.openUnsolved, { primary: true, value: String(unsolved[0]) }));
  if (next) actions.push(action('next-skill', text.nextSkill, { primary: complete }));
  if (complete && copy.done) {
    actions.push(action(skill.rankedId ? 'opponent' : 'challenge', copy.done.action, {
      value: skill.rankedId ?? skill.challengeId, primary: !next,
    }));
  }
  const stepsLeft = complete ? undefined : text.stepsLeft({ n: unsolved.length });
  const chapterDone = complete && stamp ? text.chapterDone({ chapter: chapterCopy(chapter.id).title }) : undefined;
  const opponent = chapterDone ? chapter.opponent : undefined;
  return {
    actions,
    doneTitle: complete ? text.doneTitle.complete : text.doneTitle.incomplete,
    stepsLeft,
    chapterDone,
    suggestedOpponent: opponent && action('opponent', ui.path.opponentAction({ name: opponent.name, rank: opponent.rank }),
      { value: opponent.id }),
    stepAnnouncement: complete ? text.skillComplete({ skill: copy.title }) : stepsLeft,
    doneNote: complete ? copy.done?.note : undefined,
  };
}

function puzzleActions(attempt, { moving, disabled, queueMode, answer, detached }) {
  const { exercise, result, hintTier } = attempt;
  const pending = result === 'thinking';
  const gameEnded = result === 'resigned' || result === 'game-over';
  const busy = moving || pending || disabled;
  const actions = [];
  if (answer || !queueMode && result === 'solved' && !moving) {
    actions.push(action('next', text.next, { primary: true, disabled: busy }));
  }
  if (!moving && !pending) {
    const feedbackOptions = { primary: !actions.length, disabled };
    if (result === 'replyFailed') actions.push(action('retry-reply', text.tryAgain, feedbackOptions));
    if (gameEnded) actions.push(action('start-over', text.startOver, feedbackOptions));
    if (result === 'failed') {
      if (exercise.kind === 'choose') actions.push(action('retry-choice', text.tryAgain, feedbackOptions));
      else if (attempt.canTakeBack) actions.push(action('takeback', text.takeBack, feedbackOptions));
    }
  }
  if ((result === 'active' || pending || moving) && attempt.canHint && hintTier < text.hint.length) {
    actions.push(action('hint', text.hint[hintTier], { disabled: busy }));
  }
  if (queueMode === 'placement' && !detached && result !== 'solved' && answer?.outcome !== 'solved') {
    actions.push(action('skip-puzzle', text.skipPuzzle, { disabled: busy }));
  }
  if (exercise.kind === 'game' && result !== 'solved' && !gameEnded) {
    actions.push(action('resign', text.resign, { disabled: busy }));
  }
  return actions;
}

export function lessonState({ run, skill, record = EMPTY_SKILL, watched = false, moving = false,
  boardPosition, marks, answer, detached = false, opponentFallback = false }) {
  const { phase, frame = 0, attempt, queueMode, queueIndex = 0, queueTotal } = run;
  const copy = skillCopy(skill.id);
  const chapter = chapterFor(skill);
  const queue = queueMode ? { index: queueIndex + 1, total: queueTotal } : undefined;
  const watch = phase === 'idea';
  const done = phase === 'done';
  const disabled = Boolean(!watch && !done && attempt?.promotion);
  const model = {
    phase,
    title: queue ? text.queueTitle[queueMode] : copy.title,
    breadcrumb: queue ? text.queueLine(queue) : text.chapterLine({ n: chapter.id, chapter: chapterCopy(chapter.id).title }),
    phases: queue ? [] : lessonSteps(skill, run, record, watched),
    queue,
    showAttacks: null,
    actions: [],
    choices: [],
    notes: [],
    legendScope: queueMode ?? skill.id,
    legendOpen: !queue && chapter.id === '1',
    source: skill.source,
    done,
    disabled,
    mastered: false,
    announcement: '',
  };

  if (watch) {
    const frameCopy = copy.idea[frame];
    const next = frame + 1 < skill.idea.length;
    if (frame > 0) model.actions.push(action('idea-prev', text.previousFrame));
    model.actions.push(next ? action('idea-next', text.nextFrame, { primary: true }) : action('try', text.tryIt, { primary: true }));
    const opponentNotes = (marks ?? []).filter(mark => mark.kind === 'opponent-move')
      .map(mark => markCopy(mark, boardPosition)).filter(Boolean);
    return { ...model, prompt: frameCopy.caption, notes: [frameCopy.note, ...opponentNotes],
      stepAnnouncement: [frameCopy.caption, frameCopy.note].filter(Boolean).join(' '),
      tally: text.frameTally({ n: frame + 1, total: skill.idea.length }) };
  }
  if (done) {
    const view = doneView(skill, copy, record, chapter, run.stamp);
    const count = masteryCount(skill.id, record);
    return {
      ...model, ...view, tally: text.masteryTally({ count }), masteryCount: count, doneSeal: chapterCopy(chapter.id).seal,
      withoutHelpNote: count < 3 ? text.withoutHelpNote : undefined,
    };
  }

  const { exercise, result } = attempt;
  const game = exercise.kind === 'game';
  const tally = game ? '' : attempt.tally();
  const mastered = Boolean(run.mastered && result === 'solved' && !queue);
  const masteryLine = mastered ? text.mastered({ skill: copy.title }) : undefined;
  const feedback = attempt.feedback;
  const placementIntro = queueMode === 'placement' && queue.index === 1 && text.placementIntro;
  return {
    ...model,
    prompt: attempt.prompt,
    tally,
    par: exercise.kind === 'collect' && tally ? ui.tally.parNote : undefined,
    feedback: feedback || '',
    placementIntro,
    solved: result === 'solved',
    hintHistory: attempt.hintHistory,
    hintDetails: attempt.hintDetails,
    feedbackIsHint: attempt.feedbackIsHint,
    masteryLine,
    announcement: [feedback, masteryLine].filter(Boolean).join(' '),
    stepAnnouncement: attempt.prompt,
    actions: puzzleActions(attempt, { moving, disabled, queueMode, answer: queue && !detached ? answer : undefined, detached }),
    choices: (attempt.choices ?? []).map(choice => ({ ...choice, disabled: Boolean(disabled || moving || result === 'thinking') })),
    showAttacks: attempt.showAttacks ?? null,
    notes: boardPosition ? (marks ?? attempt.marks()).map(mark => markCopy(mark, boardPosition, attempt.history[0])).filter(Boolean) : [],
    source: exercise.source ?? model.source,
    variantNote: exercise.variantOf ? ui.generated.variantNote : undefined,
    opponent: !game ? undefined : exercise.cpu && opponentFallback
      ? text.opponent.fallback({ level: exercise.level })
      : exercise.cpu
      ? text.opponent.kenzan({ name: exercise.cpu.rank ? `${exercise.cpu.name}, ${exercise.cpu.rank}` : exercise.cpu.name })
      : text.opponent.cpu({ level: exercise.level }),
    mastered,
  };
}
