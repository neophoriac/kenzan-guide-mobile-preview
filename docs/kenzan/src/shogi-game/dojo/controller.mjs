import dojoProofs from '../../../data/shogi/dojo-proofs.json' with { type: 'json' };
import { moveLabel } from '../board-view.mjs';
import { visitLessonPosition } from '../learn/rewind.mjs';
import { parseSfen } from '../rules.mjs';
import { attackMarks } from './attacks.mjs';
import { createDojoBoard } from './board.mjs';
import { chapterCopy, exerciseCopy, partCopy, skillCopy, ui } from './copy/index.mjs';
import libraryUi from './copy/library/ui.mjs';
import { createCourseHistoryCursor } from './course-history.mjs';
import { mountCourseMoments } from './course-moments.mjs';
import { chapterFor, chapters, exercises, getChapter, getExercise, getSkill, parts, reviewVariants, skillAfter, skills, variantExercises } from './catalogue.mjs';
import { mountDojoLessonChrome } from './lesson-chrome.mjs';
import { createLessonActivations, createLessonInput, focusLessonOrigin } from './lesson-input.mjs';
import { createDojoLessonLayout } from './lesson-layout.mjs';
import { lessonState } from './lesson-state.mjs';
import { mountLessonView } from './lesson-view.mjs';
import { mountPathView } from './path-view.mjs';
import { createPlacementFlow } from './placement-flow.mjs';
import { createDojoOpponent } from './opponent.mjs';
import { createMasteryMoment, playDojoAnimation } from './motion.mjs';
import { firstUnsolvedPractice, isSkillCovered, masteryCount, skillStatus } from './progress.mjs';
import { getDojoProgressStore } from './progress-store.mjs';
import { dueReviewSkills, problemQueue, reviewQueue } from './queues.mjs';
import { createSession, moveOrigin } from './session.mjs';
import { animateDojoTimelineStep } from './timeline-motion.mjs';

const instructionTasks = [...new Set([
  ...skills.flatMap(skill => skillCopy(skill.id).idea.map(frame => frame.caption)),
  ...exercises.concat(variantExercises).map(exercise => exerciseCopy(exercise)?.prompt),
  ui.feedback.interruptPrompt,
].filter(Boolean))];

const progress = getDojoProgressStore();
const isCovered = skill => isSkillCovered(skill.id, progress.get(skill.id));
const firstUncovered = (list, getRecord = progress.get) => list.find(skill => !isSkillCovered(skill.id, getRecord(skill.id)));
const completeChapter = chapter => chapter.skills.every(isCovered);
const watchStart = skill => ({ skillId: skill.id, phase: 'idea', index: 0, frame: 0 });

function derivedStart(skill, getRecord = progress.get) {
  if (!skill) return null;
  const record = getRecord(skill.id);
  if (!record.solvedSteps.includes(skill.try.id)) return watchStart(skill);
  const index = firstUnsolvedPractice(skill, record);
  return index < 0 ? watchStart(skill) : { skillId: skill.id, phase: 'drill', index, frame: 0 };
}

export function continueLesson(location, getRecord = progress.get) {
  const current = getSkill(location?.skillId);
  if (current && !isSkillCovered(current.id, getRecord(current.id))) return location;
  return derivedStart(firstUncovered(skills, getRecord), getRecord);
}

export function pathPrimary(progress, location, { resume } = {}) {
  const hasLessonProgress = skills.some(skill => {
    const record = progress.get(skill.id);
    return record.visited || record.solvedSteps.length > 0;
  });
  if (resume && !hasLessonProgress) return { label: ui.path.resumeSkipAhead(resume), resumePlacement: true };
  if (!Object.keys(progress.snapshot.skills).length && !progress.placement) {
    return { label: ui.path.start, location: watchStart(skills[0]) };
  }
  const continueAt = continueLesson(location, progress.get);
  if (continueAt) return { label: ui.path.resume({ skill: skillCopy(continueAt.skillId).title }), location: continueAt };
  return {};
}

export function mountDojo(root, { state, signal, getSettings, openMode, observeGrid, expandButton, glossary, chapterLinks, onWorkspaceChange = () => {}, onBoardPosition = () => {} }) {
  const path = mountPathView(root, { onAction, signal, chapterLinks });
  const lesson = mountLessonView(root, { onAction, signal, isGlossaryOpen: glossary.isGlossaryOpen });
  const activations = createLessonActivations();
  const input = createLessonInput({ getAttempt: () => attempt(), isOpen: () => open, isMoving: () => moving || Boolean(replay), deferActivation,
    focusBoard: square => board.focus(square), commit, recordResult, showLesson, focusResult });
  const board = createDojoBoard(root, { ...input, observeGrid, signal });
  const chrome = mountDojoLessonChrome(root, { signal, lesson, board, glossary });
  const workspace = root.querySelector('[data-dojo-lesson]');
  const table = workspace.querySelector('[data-dojo-table]');
  const bezel = table.querySelector('.shogi-board-bezel');
  const workspaceNodes = { workspace, table, bezel, instructionTasks, ...createDojoLessonLayout(workspace, {
    expand: expandButton, focusFallback: lesson.focusFallback,
    watchTaskIdentity: () => run?.phase === 'idea' ? skillCopy(run.skillId).idea[0].caption : undefined,
  }),
    grid: table.querySelector('[data-dojo-grid]'), cpuHand: table.querySelector('.shogi-hand') };
  const moments = mountCourseMoments(workspace, {
    signal,
    onContinue: () => lesson.focus('next'),
    onCloseDone: () => { run.closedDone = true; lesson.focusFallback(); },
    onPath: () => onAction('path'),
    onNextChapter: id => {
      state.selectedChapter = id;
      enter(derivedStart(firstUncovered(getChapter(id).skills)));
    },
  });
  const mastery = !moments && createMasteryMoment(root.querySelector('[data-dojo-mastery-seal]'), {
    signal,
    reducedMotion: () => root.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion:reduce)').matches,
  });
  let workspaceVisible;
  const opponent = createDojoOpponent();
  const placement = createPlacementFlow({ progress, chapters, getExercise, getSkill });
  let run;
  let open = false;
  let moving = false;
  let generation = 0;
  let work;
  let replay;
  let replayWork;
  let deferred;
  let announcedStep;
  let lastState;
  let viewed = false;
  reconcileClear();

  const skill = () => getSkill(run?.skillId);
  const attempt = () => run?.attempt;
  const savedLesson = () => run && !run.queueMode && !run.detached && { skillId: run.skillId,
    phase: run.phase, index: run.index, frame: run.frame, ...(run.stamp ? { stamp: true } : {}) };

  function setWorkspace(visible) {
    if (workspaceVisible !== visible) {
      workspaceVisible = visible;
      onWorkspaceChange(visible ? workspaceNodes : null);
    }
    chrome.setVisible(visible);
  }

  function remember() {
    const location = savedLesson();
    if (location) state.location = location;
    state.active = run?.queueMode === 'placement' ? { ...run.entry, queueIndex: run.queueIndex } : location;
    state.view = 'lesson';
  }

  function reconcileClear() {
    if (state.clearRevision === progress.clearRevision) return;
    state.clearRevision = progress.clearRevision;
    state.location = null;
    state.afterPlacement = null;
    state.watched = {};
    state.chapterStamps = [];
    state.animatedChapterStamps = [];
    if (!state.active?.id) state.active = null;
    if (!run && !state.active?.id) {
      state.active = null;
      state.view = 'path';
    }
  }

  const primary = (status = placement.status()) => pathPrimary(progress, state.afterPlacement ?? state.location, status);

  function pathModel(stamped, announcement) {
    const placementStatus = placement.status();
    const { location, label, resumePlacement } = primary(placementStatus);
    const placementRun = placementStatus.resume &&
      { ...placementStatus.resume, id: placementStatus.runId, primary: resumePlacement };
    const reviewCount = dueReviewSkills(skills, progress.get, Date.now()).length;
    const destination = getSkill(location?.skillId);
    if (stamped.length) state.selectedChapter = stamped[0];
    state.selectedChapter ??= destination ? chapterFor(destination).id : chapters[0].id;
    const empty = !Object.keys(progress.snapshot.skills).length && !progress.placement;
    return {
      parts: parts.map(part => ({ ...partCopy(part.id), chapters: part.chapters.map(chapter => {
        const completed = chapter.skills.filter(isCovered).length;
        const complete = completed === chapter.skills.length;
        const started = completed > 0 || chapter.skills.some(item => progress.get(item.id).visited);
        return { id: chapter.id, ...chapterCopy(chapter.id), complete, opponent: chapter.opponent,
          action: complete ? 'chapterAgain' : started ? 'chapterContinue' : 'chapterStart',
          completed,
          skills: chapter.skills.map(item => ({ id: item.id, title: skillCopy(item.id).title,
            cleanSolves: masteryCount(item.id, progress.get(item.id)), status: skillStatus(item.id, progress.get(item.id)),
            problemCount: item.problems?.length })) };
      }) })),
      location, selectedChapter: state.selectedChapter, continueLabel: label, canPlace: placementStatus.canStart, placementRun, reviewCount,
      stamped, announcement,
      headerNotes: empty ? [ui.path.skipAheadNote] : reviewCount ? [ui.path.reviewNote]
        : !firstUncovered(skills) ? [ui.path.allComplete] : [],
    };
  }

  function showPath({ focus = false, focusChapter = false, announcement = '', stamped = [] } = {}) {
    const stamps = [...new Set([...stamped, ...(state.chapterStamps ?? [])])];
    state.chapterStamps = [];
    const message = announcement || stamps.map(id => {
      const chapter = getChapter(id);
      return ui.announce.chapterComplete({ chapter: chapterCopy(id).title, opponent: chapter.opponent?.name });
    }).join(' ');
    state.view = 'path';
    lesson.setVisible(false);
    path.setVisible(true);
    setWorkspace(false);
    path.render(pathModel(stamps, message), { focusChapter });
    if (focus) path.focus(stamps.length ? 'chapter-select' : 'continue', stamps[0]);
  }

  function detach() {
    if (!run || run.detached || run.queueMode !== 'placement') return false;
    run.detached = true;
    state.active = null;
    return true;
  }

  function showLesson() {
    if (!open || !run) return;
    const item = skill();
    const live = attempt();
    const idea = run.phase === 'idea' ? item.idea[run.frame] : null;
    const position = idea ? parseSfen(idea.start ?? item.try.start, item.try.rules)
      : replay?.position ?? live?.position ?? run.donePosition ?? parseSfen(item.try.start, item.try.rules);
    const learner = live?.learner ?? idea?.learner ?? item.try.learner ?? item.try.start.split(' ')[1];
    const initialMarks = idea ? idea.marks : run.phase === 'done' || replay ? [] : live?.marks() ?? [];
    const watchAttacks = run.watchAttacks ?? Boolean(idea?.showAttacks);
    const showExtraAttacks = idea ? watchAttacks : (replay || live?.result === 'solved') && live.showAttacks;
    const attacks = showExtraAttacks ? attackMarks(position, learner) : [];
    path.setVisible(false);
    lesson.setVisible(true);
    const legal = !moving && !replay && live?.legal() || [];
    const settings = getSettings();
    onBoardPosition(position);
    const boardModel = board.render(position, {
      marks: initialMarks, attackMarks: attacks, start: live?.history[0] ?? position, settings, playerSide: learner,
      lastMove: settings.showLastMove && run.phase !== 'done' ? (replay ? replay.lastMove : live?.moves.at(-1)) : undefined,
      selected: replay ? undefined : live?.selection, promotion: replay ? undefined : live?.promotion, captureSide: position.turn,
      options: legal.filter(move => moveOrigin(move) === live.selection), movableOrigins: new Set(legal.map(moveOrigin)),
    });
    const { marks, legend, attackSummary } = boardModel ?? { marks: initialMarks };
    const answer = run.queueMode === 'placement' ? placement.answer(run.entry) : run.answer;
    const model = lessonState({ run, skill: item, record: progress.get(item.id), watched: Boolean(state.watched?.[item.id]),
      moving, boardPosition: position, answer, detached: run.detached, marks,
      opponentFallback: run.attempt ? opponent.usedFallback(run.attempt) : false });
    if (model.chapterDone && run.playChapterSeal === undefined) {
      const id = chapterFor(item).id;
      const played = state.animatedChapterStamps ??= [];
      run.playChapterSeal = !played.includes(id);
      if (run.playChapterSeal) played.push(id);
    }
    const stepKey = [item.id, run.phase, run.index, run.frame, run.queueMode, run.queueIndex].join(':');
    const stepChanged = announcedStep !== stepKey;
    const feedbackChanged = lastState?.feedback !== model.feedback ||
      lastState?.hintHistory?.length !== model.hintHistory?.length;
    announcedStep = stepKey;
    const moves = live?.moves.map((move, index) => moveLabel(live.history[index], move));
    lastState = { ...model, moves, historyPly: replay?.ply ?? moves?.length,
      historyDisabled: moving || live?.result === 'thinking' || Boolean(live?.promotion),
      ...(replay ? { actions: [{ id: 'history-resume', label: libraryUi.tryHere.leave, primary: true }], choices: [] } : {}),
      legend, attackSummary, playChapterSeal: run.playChapterSeal,
      showAttacks: idea ? watchAttacks : model.showAttacks,
      stepAnnouncement: undefined, announcement: replay || lesson.isGlossaryOpen() ? undefined
        : stepChanged ? { text: model.stepAnnouncement, key: stepKey } : model.announcement };
    lesson.render(lastState);
    setWorkspace(true);
    if (moments && !lesson.isGlossaryOpen()) {
      if (run.masteryPending) {
        moments.showMastery(run.masteryPending);
        run.masteryPending = undefined;
      } else if (model.done && !run.closedDone && !moments.active) {
        if (run.rankUp) {
          moments.showRankUp(run.rankUp);
          run.rankUp = undefined;
        } else moments.showDone();
      }
    }
    if (feedbackChanged) chrome.feedbackChanged();
  }

  function cancel() {
    generation++;
    deferred = undefined;
    activations.cancel();
    moments?.hide();
    if (mastery) mastery.cancel();
    if (run) run.playChapterSeal = false;
    work?.abort();
    work = undefined;
    replayWork?.abort();
    replayWork = undefined;
    replay = undefined;
    moving = false;
    attempt()?.clearSelection();
    board.cancelInput();
    board.stopAnimation();
  }

  async function visitPlayedMove(ply, focusAfter = false) {
    const live = attempt();
    if (!live || moving || live.promotion || live.result === 'thinking' ||
        !Number.isInteger(ply) || ply < 0 || ply > live.moves.length || (!replay && ply === live.moves.length)) return;

    replayWork?.abort();
    board.stopAnimation();
    board.cancelInput();
    const cursor = replay ??= createCourseHistoryCursor(live);
    const request = new AbortController();
    replayWork = request;
    const motion = getSettings().animateMoves &&
      !root.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      await visitLessonPosition(cursor, live.moves.slice(0, ply), {
        signal: request.signal, motion,
        animateStep: (move, reverse, duration) => animateDojoTimelineStep(board, cursor, move, reverse, duration, showLesson),
      });
    } finally {
      if (replayWork === request) {
        replayWork = undefined;
        if (cursor.ply === live.moves.length) replay = undefined;
        showLesson();
        if (focusAfter) lesson.focusFallback();
      }
    }
  }

  function openRun(next, { focus = true, count = true } = {}) {
    cancel();
    const item = getSkill(next.skillId);
    const exercise = next.exerciseId ? getExercise(next.exerciseId) : next.phase === 'try' ? item.try
      : next.phase === 'drill' ? item.drills[next.index] : undefined;
    run = { index: 0, frame: 0, ...next, attempt: next.phase !== 'done' && exercise
      ? createSession(exercise, dojoProofs.exercises[exercise.id], exerciseCopy(exercise)) : null };
    if (count && !run.queueMode) {
      progress.visit(item.id);
      if (run.attempt) progress.attempt(item.id);
    }
    if (run.phase === 'idea' && run.frame === item.idea.length - 1) (state.watched ??= {})[item.id] = true;
    remember();
    showLesson();
    if (focus && !moments?.active) {
      if (run.attempt) board.focus();
      else if (run.phase === 'done') lesson.focusFallback();
      else lesson.focus('path');
    }
    scheduleReply();
  }

  function restore() {
    if (viewed) return;
    viewed = true;
    const saved = state.active;
    if (state.view !== 'lesson' || !saved) return;
    if (saved.id) openPlacement(placement.restore(saved), false);
    else if (getSkill(saved.skillId)) openRun(saved, { focus: false, count: false });
  }

  function render() {
    if (!open) return;
    restore();
    if (state.view === 'lesson' && run) {
      if (run.queueMode === 'placement' && !placement.matches(run.entry)) detach();
      showLesson();
      scheduleReply();
    } else showPath();
  }

  function setOpen(value) {
    if (open === value) return;
    open = value;
    if (open) render();
    else {
      cancel();
      path.setVisible(false);
      lesson.setVisible(false);
      setWorkspace(false);
      workspaceVisible = undefined;
      opponent.dispose();
      if (run?.queueMode && run.queueMode !== 'placement') {
        run = undefined;
        state.active = state.location;
        state.view = 'path';
      }
    }
  }

  function openPlacement(puzzle, focus = true) {
    if (!puzzle) return;
    const { entry, index, total, detached } = puzzle;
    openRun({ ...entry, entry, phase: 'drill', queueMode: 'placement', queueIndex: index,
      queueTotal: total, detached }, { focus, count: false });
  }

  function nextPlacement(skip = false) {
    if (run.detached) return;
    const outcome = placement.advance(run.entry, { skip });
    if (outcome.status === 'stale') { if (detach()) showLesson(); return; }
    if (outcome.status === 'advanced') { openPlacement(outcome.puzzle); return; }
    if (outcome.status !== 'complete') return;
    const { stamped } = outcome;
    const first = firstUncovered(skills);
    state.afterPlacement = derivedStart(first);
    state.location = state.afterPlacement;
    state.active = null;
    run = undefined;
    cancel();
    showPath({ focus: true, stamped,
      announcement: ui.announce.placementComplete({ chapter: first && chapterCopy(chapterFor(first).id).title }) });
  }

  function changeQueue(mode, entries, queueIndex = 0) {
    const entry = entries[queueIndex];
    if (!entry) return;
    openRun({ skillId: entry.skill.id, exerciseId: entry.exercise.id, phase: 'drill', queueMode: mode,
      queueEntries: entries, queueIndex, queueTotal: entries.length });
  }

  function next() {
    if (!run || run.detached) return;
    if (run.queueMode === 'placement') { nextPlacement(); return; }
    if (run.queueMode) {
      if (!run.answer) return;
      if (run.queueIndex + 1 < run.queueEntries.length) changeQueue(run.queueMode, run.queueEntries, run.queueIndex + 1);
      else {
        cancel();
        state.active = state.location;
        showPath({ focus: true, announcement: run.queueMode === 'review' ? ui.announce.reviewComplete : '' });
        run = undefined;
      }
      return;
    }
    if (attempt()?.result !== 'solved') return;
    const item = skill();
    if (run.phase === 'try') { openRun({ skillId: item.id, phase: 'drill', index: 0 }); return; }
    const record = progress.get(item.id);
    const allSolved = firstUnsolvedPractice(item, record) === -1;
    if (run.index === item.drills.length - 1 || run.fromDone && allSolved) {
      const donePosition = run.index === item.drills.length - 1 ? attempt().position : run.donePosition;
      openRun({ skillId: item.id, phase: 'done', donePosition, stamp: run.stamp, rankUp: run.rankUp });
    } else openRun({ skillId: item.id, phase: 'drill', index: run.index + 1, stamp: run.stamp, rankUp: run.rankUp });
  }

  function recordResult(result) {
    if (!run || run.detached || !['solved', 'missed', 'resigned'].includes(result)) return;
    const live = attempt();
    const solved = result === 'solved';
    const answer = { clean: solved && live.clean, outcome: solved ? 'solved' : 'miss' };
    if (run.queueMode === 'placement') {
      if (placement.record(run.entry, answer) === 'stale') detach();
      return;
    }
    if (run.queueMode) {
      if (run.answer) return;
      run.answer = answer;
      if (run.queueMode === 'review') {
        if (solved) progress.solve(run.skillId, live.exercise.id, { clean: live.clean, review: true });
        else progress.miss(run.skillId);
      }
      return;
    }
    if (result === 'missed') progress.miss(run.skillId);
    if (!solved) return;
    const item = skill();
    const chapter = chapterFor(item);
    const wasComplete = completeChapter(chapter);
    const wasMastered = masteryCount(item.id, progress.get(item.id)) === 3;
    progress.solve(item.id, live.exercise.id, { clean: live.clean, mastery: run.phase === 'drill' });
    run.mastered = !wasMastered && masteryCount(item.id, progress.get(item.id)) === 3;
    if (run.mastered) {
      const seal = chapterCopy(chapter.id).seal;
      const solved = progress.get(item.id).solvedSteps;
      const remaining = item.drills.filter(exercise => !solved.includes(exercise.id)).length;
      if (moments) run.masteryPending = { seal, skill: skillCopy(item.id).title, remaining };
      else mastery.play(seal);
    }
    if (!wasComplete && completeChapter(chapter)) {
      run.stamp = true;
      (state.chapterStamps ??= []).push(chapter.id);
      if (moments) {
        const uncleared = chapters.filter(candidate => !completeChapter(candidate));
        const next = uncleared.find(candidate => Number(candidate.id) > Number(chapter.id)) ?? uncleared[0];
        run.rankUp = { cleared: chapters.length - uncleared.length, chapter: chapterCopy(chapter.id).title,
          nextChapter: next && { id: next.id, title: chapterCopy(next.id).title } };
      }
    }
  }

  function focusResult(result) {
    if (lesson.isGlossaryOpen() || moments?.active) return;
    if (result === 'solved') lesson.focus('next');
    else if (result === 'resigned' || result === 'game-over') lesson.focus('start-over');
    else if (attempt()?.result === 'replyFailed') lesson.focus('retry-reply');
    else if (attempt()?.result === 'failed') lesson.focus(attempt().exercise.kind === 'choose' ? 'retry-choice' : 'takeback');
  }

  function deferActivation(apply) {
    if (deferred) return true;
    if (!activations.defer(attempt(), apply)) return false;
    board.stopAnimation();
    return true;
  }

  function flushActivations(live) {
    if (chrome.isGlossaryOpen()) activations.cancel();
    else activations.flush(live);
  }

  function finishDeferred() {
    const action = deferred;
    deferred = undefined;
    if (!action) return false;
    onAction(...action);
    return true;
  }

  async function commit(move, from) {
    const live = attempt();
    if (!open || moving || replay || !live?.legal().includes(move)) return false;
    const origin = from ?? board.before(move, live.position.turn);
    const id = ++generation;
    activations.begin(live);
    moving = true;
    let result;
    try {
      result = live.play(move);
      recordResult(result);
      showLesson();
      await playDojoAnimation(board, move, origin, getSettings().animateMoves, { signal, isCurrent: () => id === generation });
    } finally {
      if (id === generation) {
        moving = false;
        activations.end(live);
      }
    }
    if (!open || signal.aborted || id !== generation || finishDeferred()) return true;
    showLesson();
    focusResult(result);
    flushActivations(live);
    scheduleReply();
    return true;
  }

  async function scheduleReply() {
    const live = attempt();
    if (!open || work || moving || replay || state.view !== 'lesson' || live?.result !== 'thinking') return;
    const request = new AbortController();
    work = request;
    const id = ++generation;
    const continuing = live.pending.kind === 'lesson' && Boolean(live.pending.next);
    const active = () => open && !signal.aborted && !request.signal.aborted && id === generation;
    try {
      let move;
      let from;
      let result;
      try {
        move = await opponent.reply({ session: live, signal: request.signal });
        if (!active()) return;
        from = move && board.before(move, live.position.turn);
        result = live.applyReply(move);
      } catch (error) {
        if (!active()) return;
        console.error(error);
        live.failReply();
        showLesson();
        focusResult('replyFailed');
        return;
      }
      moving = Boolean(move);
      if (moving && continuing && live.result === 'active') activations.begin(live);
      recordResult(result);
      showLesson();
      if (move) await playDojoAnimation(board, move, from, getSettings().animateMoves, { signal: request.signal, isCurrent: active });
      if (!active()) return;
      moving = false;
      activations.end(live);
      if (finishDeferred()) return;
      showLesson();
      focusResult(result);
      flushActivations(live);
    } finally {
      if (id === generation) {
        moving = false;
        activations.end(live);
      }
      if (work === request) { work = undefined; scheduleReply(); }
    }
  }

  function enter(location) {
    if (!location) return;
    state.afterPlacement = null;
    if (state.location && !run?.queueMode && run?.skillId === location.skillId && run.phase === location.phase &&
      run.index === location.index && run.frame === location.frame) {
      remember();
      showLesson();
      lesson.focusFallback();
      scheduleReply();
    } else openRun(location);
  }

  function onAction(id, value) {
    if (!open || attempt()?.promotion) return;
    const live = attempt();
    if (state.view !== 'lesson') {
      if (id === 'continue') {
        if (value) openPlacement(placement.resume(value));
        else enter(primary().location);
      }
      if (id === 'placement-finish') openPlacement(placement.resume(value));
      if (id === 'placement-discard') {
        if (placement.discard(value)) {
          if (run?.queueMode === 'placement' && run.entry.id === value) {
            run = undefined;
            state.active = state.location;
          }
          showPath({ focus: true, announcement: ui.announce.skipAheadDiscarded });
        } else showPath();
      }
      if (id === 'chapter-select') {
        state.selectedChapter = value;
        showPath({ focusChapter: true });
      }
      if (id === 'chapter-start') {
        const chapter = getChapter(value);
        const first = firstUncovered(chapter.skills);
        enter(first ? derivedStart(first) : watchStart(chapter.skills[0]));
      }
      if (id === 'skill') enter(state.location?.skillId === value ? state.location : watchStart(getSkill(value)));
      if (id === 'placement') openPlacement(placement.start());
      if (id === 'review') changeQueue('review', reviewQueue(skills, reviewVariants, progress.get, Date.now()));
      if (id === 'problems') changeQueue('problems', problemQueue(getSkill(value)));
      if (id === 'opponent') openMode({ mode: 'practice', matchId: value });
      return;
    }
    if (id === 'history-ply' || id === 'history-resume') {
      void visitPlayedMove(id === 'history-ply' ? Number(value) : live?.moves.length, id === 'history-resume');
      return;
    }
    if (replay && !['path', 'step', 'attacks'].includes(id)) return;
    if (moving && (id === 'path' || id === 'step')) {
      deferred ??= [id, value];
      board.stopAnimation();
      return;
    }
    if (moving && id !== 'attacks') return;
    if (id === 'path') {
      run.stamp = false;
      cancel();
      showPath({ focus: true });
      if (run.queueMode !== 'placement' && run.queueMode) { run = undefined; state.active = null; }
    }
    if (id === 'step') {
      if (run.queueMode) return;
      const phase = value === 'idea' || value === 'try' ? value : 'drill';
      openRun({ skillId: run.skillId, phase, index: phase === 'drill' ? Number(value) : 0, stamp: run.stamp, rankUp: run.rankUp });
    }
    if (id === 'idea-prev' || id === 'idea-next') {
      run.frame += id === 'idea-prev' ? -1 : 1;
      run.watchAttacks = undefined;
      if (run.frame === skill().idea.length - 1) (state.watched ??= {})[run.skillId] = true;
      remember();
      showLesson();
      lesson.focus(run.frame === 0 ? 'idea-next' : run.frame === skill().idea.length - 1 ? 'try' : id);
    }
    if (id === 'try') openRun({ skillId: run.skillId, phase: 'try', stamp: run.stamp });
    if (id === 'attacks') {
      if (live) live.toggleAttacks();
      else if (run.phase === 'idea') {
        run.watchAttacks = !(run.watchAttacks ?? Boolean(skill().idea[run.frame].showAttacks));
      }
      showLesson();
    }
    if (id === 'hint' && live?.hint()) {
      showLesson();
      if (live.hintTier === 3) focusLessonOrigin(board, live.hintFocus, live.learner);
    }
    if (id === 'takeback' || id === 'retry-choice') {
      cancel();
      const origin = live?.takeBack();
      showLesson();
      if (id === 'retry-choice') lesson.focus('choose');
      else focusLessonOrigin(board, origin, live.learner);
    }
    if (id === 'retry-reply') { live?.retryReply(); showLesson(); scheduleReply(); }
    if (id === 'choose') {
      const result = live?.choose(value);
      recordResult(result);
      showLesson();
      focusResult(result);
      scheduleReply();
    }
    if (id === 'resign') {
      const result = live?.resign();
      recordResult(result);
      showLesson();
      focusResult(result);
    }
    if (id === 'start-over') openRun({ ...run, exerciseId: live.exercise.id });
    if (id === 'next') next();
    if (id === 'skip-puzzle') nextPlacement(true);
    if (id === 'open-unsolved') openRun({ skillId: run.skillId, phase: 'drill', index: Number(value),
      fromDone: true, donePosition: run.donePosition, stamp: run.stamp, rankUp: run.rankUp });
    if (id === 'next-skill') {
      const successor = skillAfter(skill());
      if (successor) openRun({ skillId: successor.id, phase: 'idea' });
    }
    if (id === 'challenge') openMode({ mode: 'challenge', matchId: value });
    if (id === 'opponent') openMode({ mode: 'practice', matchId: value });
  }

  root.addEventListener('keydown', event => {
    if (!open || state.view !== 'lesson' || chrome.isGlossaryOpen() ||
      event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
      event.target.isContentEditable || event.target.closest('input, select, textarea') ||
      event.target.closest('dialog') || event.target.closest('[role=textbox]')) return;
    const live = attempt();
    const key = event.key.toLowerCase();
    const choice = !moving && !replay && !live?.promotion && !moments?.active && lesson.choiceForShortcut(key);
    if (choice) {
      event.preventDefault();
      choice.click();
      return;
    }
    if (key === 'escape' && replay) {
      event.preventDefault();
      void visitPlayedMove(live.moves.length, true);
      return;
    }
    if (key === 'escape' && (live?.selection || live?.promotion)) {
      event.preventDefault();
      live.clearSelection();
      board.cancelInput();
      showLesson();
      board.focus();
    }
    if (live?.promotion || !event.target.closest('[data-dojo-table], [data-dojo-lesson-response], [data-dojo-choices], [data-shogi-phone-card-choice]')) return;
    if (key === 'a' && !lastState?.choices.length && lastState?.showAttacks !== null) { event.preventDefault(); onAction('attacks'); }
    if (key === 'h' && lastState?.actions.some(action => action.id === 'hint' && !action.disabled)) {
      event.preventDefault();
      onAction('hint');
    }
  }, { signal });

  const unsubscribe = progress.subscribe(() => {
    reconcileClear();
    if (placement.mutating) return;
    if (open && state.view !== 'lesson') showPath();
    else if (run?.queueMode === 'placement') {
      if (!placement.matches(run.entry)) detach();
      if (open && state.view === 'lesson') showLesson();
    }
  });
  signal.addEventListener('abort', () => { unsubscribe(); setOpen(false); }, { once: true });
  return {
    setOpen, refresh: render, focusPathPrimary: () => path.focus(),
    openSkill(id, { phase = 'idea' } = {}) {
      const item = getSkill(id);
      if (!open || !item) return false;
      state.selectedChapter = chapterFor(item).id;
      enter({ ...watchStart(item), phase });
      return true;
    },
  };
}
