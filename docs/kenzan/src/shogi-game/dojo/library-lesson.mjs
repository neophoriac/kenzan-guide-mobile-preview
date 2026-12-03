import ui from './copy/library/ui.mjs';
import { alsoWorksCopy, ladderGoal, libraryCopy, pathMoveCopy, punishmentCopy } from './library-copy.mjs';
import { createLibrarySession } from './library-session.mjs';
import { libraryPlySide } from './library-itinerary.mjs';
import { mountLibraryLessonView } from './library-lesson-view.mjs';
import { nextRequiredStep } from './library-plans.mjs';
import { courseBasicsFor, relatedLibraryLessons } from './library-links.mjs';
import { parseUsi, pieceAt, toSfen } from '../rules.mjs';
import { visitLessonPosition } from '../learn/rewind.mjs';
import { closeShogiPhoneCard } from '../phone-card.mjs';
import { animateDojoTimelineStep } from './timeline-motion.mjs';
import { ladderRepetitionGuard, ladderRoute, ladderRouteStatus, ladderWinId } from './library-ladder.mjs';
import { createLadderMatch } from './library-match.mjs';

const instructionTasks = [...new Set(Object.values(libraryCopy).map(lesson => lesson.goal))];
const empty = [];
const action = (id, label, options = {}) => ({ id, label, ...options });
const offLineLabels = { teaching: ui.dispatch.notExample, analysis: ui.dispatch.notLine,
  game: ui.dispatch.notGame, kenzan: ui.dispatch.notGame, problem: ui.dispatch.notProblem };

export function libraryExcerptFinish(session) {
  if (!session.done || !session.fromTactic) return undefined;
  return { note: ui.done.excerptNote, action: action('start-full', ui.done.startFull, { primary: true }) };
}

export function mountLibraryLesson(root, {
  state, signal, lessons, routes, progress, getSettings, glossary, expandButton, tableTemplate,
  onWorkspaceChange, onBoardPosition, onBack, onPlan, onLesson, openCourse, skillTitle, relatedLessonsFor = () => [], observeGrid, shared,
}) {
  const { ShogiMatch, moveLabel, pieceName, NAMES, moveOrigin, createDojoBoard, createLessonInput,
    createDojoLessonLayout, mountDojoLessonChrome, attackMarks, markCopy, focusLessonOrigin,
    waitForLessonReply, createPracticeEngine, createKenzanEngine, supportsKenzan, playDojoAnimation } = shared;
  let session = state.session;
  let open = false;
  let work;
  let replay;
  let engine;
  let engineFailed = false;
  // A ranked ladder route's trials play the opponent's original CPU. `game` marks a full game
  // from the first move, which can mark the opponent as beaten.
  let ladder;
  let hintHistory = [];
  let attacks = false;
  let selection;
  let promotion;
  let timelineCache;
  let choices = new Map();

  const view = mountLibraryLessonView(root, { tableTemplate, signal, onAction, dojoUi: shared.dojoUi });
  const { pane } = view;
  const table = pane.querySelector('[data-dojo-table]');
  const grid = table.querySelector('[data-dojo-grid]');
  const layout = createDojoLessonLayout(pane, { expand: expandButton, focusFallback: view.focusFallback });
  const workspace = { workspace: pane, table, grid, instructionTasks, bezel: table.querySelector('.shogi-board-bezel'),
    cpuHand: table.querySelector('.shogi-hand'),
    ...layout,
    onLayout(state) {
      if (state) view.updateLayout();
      layout.onLayout(state);
    },
  };
  const active = () => open && Boolean(session) && !signal.aborted;
  const legal = () => {
    if (!active() || work || session.branch || engineFailed || session.match.position.turn !== session.line.learnerSide) return empty;
    if (session.trial && ladder) {
      if (session.trial.outcome) return empty;
      const repeatsFourth = ladderRepetitionGuard(session.trial);
      return session.trial.legal.filter(move => !repeatsFourth(move));
    }
    if (session.trial) return session.trial.outcome ? empty : session.trial.legal;
    return session.mode === 'play' && !session.done ? session.record.legal : empty;
  };
  const clearSelection = () => { selection = promotion = undefined; };
  const attempt = {
    exercise: { kind: 'line' },
    get position() { return session.match.position; },
    get result() { return legal().length ? 'active' : undefined; },
    get selection() { return selection; },
    get promotion() { return promotion; },
    legal, clearSelection,
    select(origin) { selection = origin; },
    setPromotion(moves) { promotion = moves; },
  };
  const input = createLessonInput({ getAttempt: () => active() && attempt, isOpen: active, isMoving: () => Boolean(work),
    focusBoard: square => board.focus(square), commit: play, showLesson: render });
  const board = createDojoBoard(pane, { ...input, signal, describePiece: ui.lesson.board.pieceName,
    observeGrid: observeGrid && (update => observeGrid(grid, update)) });
  const chrome = mountDojoLessonChrome(root, { signal, lesson: view, board, glossary });

  function setVisible(visible) {
    view.setVisible(visible);
    chrome.setVisible(visible);
    onWorkspaceChange(visible ? workspace : null);
  }

  function stopWork() {
    const request = work;
    work = undefined;
    replay = undefined;
    request?.abort();
    board.cancelInput();
    board.stopAnimation();
    clearSelection();
  }

  function leaveDisposable() {
    session?.takeBack();
    session?.leaveTrial();
    engine?.dispose();
    engine = undefined;
    engineFailed = false;
    ladder?.match.dispose();
    ladder = undefined;
  }

  function ladderOpponent(opponentId) {
    const entry = routes?.opponents.find(opponent => opponent.id === opponentId);
    return entry && { id: entry.id, name: entry.name, rank: entry.rank, profile: entry.profile };
  }

  // Trials on a ladder route reply with the opponent's original CPU.
  function startLadderTrial(game) {
    const found = ladderRoute(session.lesson.id, session.line.rowId);
    if (!found || !session.startTrial({ fromStart: game, retail: true })) return Boolean(!found && session.startTrial());
    const opponent = ladderOpponent(found.opponent.id);
    ladder = { ...found, game, recorded: false, thinking: false,
      match: createLadderMatch({ opponent, seed: found.route.seed, createKenzanEngine, supportsKenzan, createPracticeEngine,
        onStandIn: () => {
          // The practice engine plays from the next CPU move on; earlier moves stay the original CPU's.
          if (ladder) ladder.standInAt ??= session.trial.moves.length;
          if (active()) render();
        } }) };
    return true;
  }

  // A win from the first move against the original CPU marks the opponent as beaten.
  function recordLadderResult() {
    const outcome = session.trial?.outcome;
    if (!ladder?.game || ladder.recorded || !outcome) return;
    ladder.recorded = true;
    if (outcome.winner === session.line.learnerSide && !ladder.match.standIn) {
      progress.completeLibraryLine(session.lesson.id, ladderWinId(session.lesson.id, session.line.rowId));
    }
  }

  // Ladder routes remember which row was opened, however it was reached, so each route card can say Started.
  function recordOpened() {
    const { id } = session.lesson;
    const { rowId } = session.line;
    progress.openLibraryLesson(id, ladderRoute(id, rowId) ? rowId : undefined);
  }

  function openLesson(id, options = {}) {
    const lesson = lessons[id];
    if (!lesson) return false;
    stopWork();
    leaveDisposable();
    const resume = options.resume && !options.game && session?.lesson.id === id;
    if (!resume) {
      session = createLibrarySession(lesson, { ShogiMatch, onComplete: completion => progress.completeLibraryLine(id, completion) });
      session.open(options.rowId ?? lesson.primary,
        { atPly: options.game ? 0 : options.atPly, mode: options.mode, fromTactic: options.fromTactic });
      if (options.game) startLadderTrial(true);
      state.session = session;
      state.planId = options.planId;
      state.optional = options.optional;
      hintHistory = [];
      attacks = false;
    }
    state.view = 'lesson';
    recordOpened();
    if (open) {
      setVisible(true);
      render();
      schedule();
    }
    return true;
  }

  function setOpen(next) {
    if (open === next) return;
    open = next;
    if (active()) {
      setVisible(true);
      render();
      schedule();
    } else {
      stopWork();
      leaveDisposable();
      setVisible(false);
    }
  }

  function actionContext() {
    if (session.trial && ladder?.game && session.trial.outcome) {
      const back = state.planId?.startsWith('opponents:') && action('return-plan', ui.done.returnToOpponent(ladder.opponent.name));
      return [action('game-again', ui.ladder.playAgain, { primary: true }), back || action('leave-trial', ui.ladder.leave)];
    }
    if (session.trial && ladder?.game && !engineFailed) return [action('leave-trial', ui.ladder.leave)];
    if (session.trial) return engineFailed
      ? [action('try-again', ui.tryHere.tryAgain, { primary: true }), action('leave-trial', ui.tryHere.leave)]
      : [action('leave-trial', ui.tryHere.leave)];
    if (session.branch) return [action('take-back', ui.dispatch.takeBack, { primary: true })];
    if (session.mode !== 'play' || session.done) return empty;
    const tier = hintHistory.length;
    const canHint = !work && !session.pendingReply && !promotion && Boolean(session.expected);
    const ask = pathMoveCopy(session.lesson, session.line, session.path, session.ply + 1)?.ask;
    return [action('hint', ui.hint.button, { disabled: !canHint || tier === 3 || !ask && !tier }),
      ...(tier === 3 ? [action('play-it', ui.hint.playIt, { primary: true, disabled: !canHint })] : [])];
  }

  function feedback() {
    const { branch, trial, line, lesson, path } = session;
    if (trial && ladder) return ladderFeedback();
    if (trial) return { heading: ui.tryHere.banner, say: engineFailed ? ui.tryHere.failed : work ? ui.tryHere.thinking : '' };
    if (branch?.kind === 'alsoWorks') return { heading: ui.dispatch.alsoWorks, say: alsoWorksCopy(lesson, branch.alternative) };
    if (branch?.kind === 'punishment') {
      const text = punishmentCopy(lesson, branch.punishment);
      const shown = branch.shown;
      const say = shown ? text?.[shown - 1] : ui.dispatch.punishLead;
      return { heading: ui.dispatch.punishBadge,
        say: shown && shown === branch.punishment.demonstration.length ? [say, ui.dispatch.punishDone].join(' ') : say };
    }
    if (branch) return { say: offLineLabels[line.type] };
    const text = session.ply && pathMoveCopy(lesson, line, path, session.ply)?.say;
    const replying = session.pendingReply && (line.learnerSide === 'b' ? ui.lesson.theirTurn : ui.lesson.theirTurnBlack);
    const prompt = session.mode === 'play' && !session.done ? ui.lesson.yourTurn : '';
    return { heading: replying || undefined, say: text || (replying ? '' : prompt) };
  }

  // The opponent's name, then the result, the stand-in notice, or where the game stands on the route.
  function ladderFeedback() {
    const { trial } = session;
    const name = ladder.opponent.name;
    const copy = ui.ladder;
    const standIn = ladder.match.standIn;
    const heading = !ladder.game ? ui.tryHere.banner : standIn ? copy.gameBannerStandIn({ name }) : copy.gameBanner({ name });
    const notes = [];
    if (standIn) notes.push(copy.standIn({ name }));
    if (engineFailed) return { heading, say: [...notes, ui.tryHere.failed].join(' ') };
    const outcome = trial.outcome;
    if (outcome) {
      const won = outcome.winner === session.line.learnerSide;
      notes.push(!outcome.winner ? copy.drawn
        : won ? copy.won({ name, reason: outcome.reason, standIn }) : copy.lost({ name, standIn }));
      if (ladder.game && won && standIn) notes.push(copy.standInNoCredit);
      return { heading, say: notes.join(' ') };
    }
    if (ladder.thinking) notes.push(standIn ? copy.standInThinking : copy.thinking({ name }));
    else if (ladder.game) {
      const status = ladderRouteStatus(ladder.route, trial.moves.slice(session.line.leadIn.length));
      const goal = ladderGoal(ladder.opponent.id, ladder.route.row, status.phase.phase);
      const phase = copy.phase[status.phase.phase];
      const yours = !status.onRoute && libraryPlySide(session.line, status.leftAt) === session.line.learnerSide;
      const byStandIn = standIn && session.line.leadIn.length + status.leftAt - 1 >= ladder.standInAt;
      notes.push(status.onRoute ? copy.onRoute({ phase, goal })
        : (yours ? copy.offRouteYou : copy.offRoute)({ name: byStandIn ? copy.standInName : name, move: status.leftAt, phase, goal }));
    }
    return { heading, say: notes.join(' ') };
  }

  function timeline(ply) {
    const { record, line, path, moves, visitedPly } = session;
    const key = path?.id ?? line.id;
    if (timelineCache?.key !== key) {
      const match = record.forkAt(line.leadIn.length);
      const entries = moves.map((move, index) => {
        const label = moveLabel(match.position, move);
        match.play(move);
        return { ply: index + 1, number: line.firstMove + index, label, moment: line.moments?.includes(index + 1) };
      });
      timelineCache = { key, entries };
    }
    return [{ ply: 0, label: ui.lesson.watch.start, current: ply === 0 },
      ...timelineCache.entries.slice(0, visitedPly).map(entry => ({ ...entry, current: entry.ply === ply }))];
  }

  function doneCard() {
    if (!session.done) return undefined;
    const { lesson, line, mode } = session;
    const copy = libraryCopy[lesson.id];
    choices = new Map();
    const otherReplies = [];
    for (const pair of session.otherReplies(progress.getLibrary(lesson.id).done)) {
      const { choice, decision } = pair;
      const label = pathMoveCopy(lesson, lesson.lines[choice.rowId], lesson.paths[choice.pathId], decision.ply)?.label;
      if (!label) continue;
      choices.set(choice.id, pair);
      otherReplies.push(action('reply-choice', ui.done.reply(label), { value: choice.id }));
    }
    const family = line.familyRowId;
    const rows = Object.values(lesson.lines).filter(row => row.selectable);
    const nextLine = rows[rows.findIndex(row => row.rowId === family) + 1];
    const next = nextRequiredStep(state.planId, lesson.id);
    const excerpt = libraryExcerptFinish(session);
    const lineAction = nextLine && action('line', ui.done.nextLine(copy.lines[nextLine.rowId].name), { value: nextLine.rowId });
    const again = action('again', ui.done.again);
    const opponent = state.planId?.startsWith('opponents:') && routes?.opponents.find(entry => 'opponents:' + entry.id === state.planId);
    const plan = opponent ? action('return-plan', ui.done.returnToOpponent(opponent.name))
      : state.optional && state.planId ? action('return-plan', ui.done.returnToPlan)
      : next && action('next-plan', ui.done.nextInPlan(libraryCopy[next].title), { value: next });
    const actions = [lineAction, again, excerpt?.action, plan].filter(Boolean);
    const primary = otherReplies[0] ?? lineAction ?? excerpt?.action ?? plan ?? again;
    for (const item of [...otherReplies, ...actions]) item.primary = item === primary;
    const replies = otherReplies.length ? { label: ui.done.otherReplies, actions: otherReplies } : undefined;
    const related = relatedLibraryLessons(lesson.id, line, session.moves, lessons, relatedLessonsFor,
      toSfen(session.record.position));
    const groups = related.length ? [{ label: ui.done.related, actions: related.map(({ id, kind, common }) => {
      const caption = ui.done.relatedKind[kind];
      return action('related-lesson', libraryCopy[id].title,
        { value: id, description: typeof caption === 'function' ? caption(common) : caption });
    }) }] : [];
    return { finish: copy.lines[line.rowId].finish, note: excerpt?.note, replies, actions, groups, mode };
  }

  function render() {
    if (!active()) return;
    const { line, record, lesson, ply, mode, done, trial, branch } = session;
    const match = replay ?? session.match;
    const displayedPly = replay ? Math.max(0, match.moves.length - line.leadIn.length) : ply;
    const position = match.position;
    const settings = getSettings();
    const marks = [];
    const tier = hintHistory.length;
    const expected = session.expected;
    if (tier > 1 && expected && !branch && !trial) {
      const { from, to, drop } = parseUsi(expected);
      marks.push({ kind: 'ring', square: to, note: 'focus' });
      if (from) marks.push({ kind: 'ring', square: from, note: 'focus' });
      else marks.push({ kind: 'hand-focus', type: drop, side: line.learnerSide });
      if (tier === 3) marks.push({ kind: 'arrow', move: expected, side: line.learnerSide, handOrigin: 'held', note: 'hintMove' });
    }
    const before = match.positions.at(-2);
    const lastMove = settings.showLastMove && before && (displayedPly || branch || trial) ? match.lastMove : undefined;
    if (lastMove) {
      marks.push({ kind: before.turn === line.learnerSide ? 'arrow' : 'reply', side: before.turn,
        move: lastMove, handOrigin: 'played' });
    }
    onBoardPosition(position);
    const moves = legal();
    const boardModel = board.render(position, {
      settings, marks, start: before ?? position, lastMoveSquares: lastMove, playerSide: line.learnerSide, selected: selection, promotion,
      captureSide: position.turn, movableOrigins: new Set(moves.map(moveOrigin)),
      options: selection ? moves.filter(move => moveOrigin(move) === selection) : empty,
      attackMarks: attacks ? attackMarks(position, line.learnerSide) : empty,
    });
    const noteList = [...new Set(boardModel.marks.map(mark => markCopy(mark, position,
      mark.handOrigin === 'played' ? before ?? position : position)).filter(Boolean))];
    const { heading, say } = replay ? {} : feedback();
    const finish = work ? undefined : doneCard();
    const courseBasics = openCourse && skillTitle ? courseBasicsFor(lesson.id).map(skill =>
      action('open-course', ui.crossArea.openInCourse(skillTitle(skill)), { value: skill })) : [];
    view.render({
      lesson, line, mode, busy: Boolean(work), positionPly: displayedPly, watchPosition: displayedPly, watchTotal: session.moves.length,
      watchPreviousDisabled: Boolean(work || trial || branch || !ply), watchNextDisabled: Boolean(work || trial || branch || done),
      feedbackHeading: heading, feedback: say, hintHistory,
      announcement: [heading, say, hintHistory.length && ui.hint.tier(hintHistory.length), hintHistory.at(-1), finish?.finish, finish?.note]
        .filter(Boolean).join(' '),
      actions: actionContext(), timeline: timeline(displayedPly), done: finish, courseBasics, trial: Boolean(trial),
      completedLines: progress.getLibrary(lesson.id).done,
      canTry: !work && !trial && !branch && record.legal.length > 0, attacks, attackSummary: boardModel.attackSummary,
      notes: noteList, proof: Boolean(!branch && !trial && line.proofs?.[ply]), startMove: line.firstMove + session.entryPly,
    });
    chrome.feedbackChanged();
  }

  function finishedWork(request) {
    if (work !== request) return;
    work = undefined;
    replay = undefined;
    render();
    schedule();
  }

  function animate(move, from, request) {
    return playDojoAnimation(board, move, from, getSettings().animateMoves, { signal: request.signal,
      isCurrent: () => work === request && active() });
  }

  function play(move, from) {
    if (!legal().includes(move)) return false;
    const origin = from ?? board.before(move, session.match.position.turn);
    const result = session.play(move);
    if (!result) return false;
    if (result === 'trial') recordLadderResult();
    const request = new AbortController();
    work = request;
    clearSelection();
    hintHistory = [];
    render();
    void animate(move, origin, request).finally(() => finishedWork(request));
    return true;
  }

  async function reply(request, pending) {
    try {
      let move;
      if (pending === 'engine' && ladder) {
        ladder.thinking = true;
        render();
        try {
          move = await ladder.match.chooseMove(session.trial, request.signal);
        } finally {
          if (ladder) ladder.thinking = false;
        }
      } else if (pending === 'engine') {
        engine ??= createPracticeEngine();
        const match = session.trial;
        move = await engine.chooseMove({
          position: match.position, start: match.start, moves: match.moves, history: match.positions,
          level: 1, seed: 12, signal: request.signal,
        });
      } else {
        await waitForLessonReply(request.signal);
        if (work !== request) return;
        move = pending === 'punishment'
          ? session.branch.punishment.demonstration[session.branch.shown] : session.expected;
      }
      if (work !== request || !active()) return;
      // No move means the CPU gives up the game: a resignation, or a concession under the repetition rule.
      if (pending === 'engine' && ladder && move === null) {
        session.trial.resignCpu();
        recordLadderResult();
        render();
        return;
      }
      const from = move && board.before(move, session.match.position.turn);
      const ok = pending === 'engine' ? session.trialReply(move)
        : pending === 'punishment' ? session.advancePunishment() : session.reply();
      if (pending === 'engine' && !ok) engineFailed = true;
      if (ok && ladder) recordLadderResult();
      if (ok) {
        render();
        await animate(move, from, request);
      }
    } catch (error) {
      if (work !== request) return;
      if (pending === 'engine') engineFailed = true;
      else console.error(error);
    } finally {
      finishedWork(request);
    }
  }

  function schedule() {
    if (!active() || work) return;
    const { trial, line, branch, pendingReply } = session;
    const engineTurn = trial && !engineFailed && trial.position.turn !== line.learnerSide && !trial.outcome;
    const demonstrate = branch?.punishment?.demonstration[branch.shown];
    const pending = engineTurn ? 'engine' : demonstrate ? 'punishment' : pendingReply ? 'reply' : undefined;
    if (!pending) return;
    const request = new AbortController();
    work = request;
    render();
    void reply(request, pending);
  }

  function startTimelineNavigation() {
    stopWork();
    leaveDisposable();
    hintHistory = [];
    work = new AbortController();
    return work;
  }

  const timelineMotion = () => getSettings().animateMoves &&
    !root.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCurrent = request => work === request && !request.signal.aborted && active();

  function previewTimeline(prefix, request) {
    const cursor = session.record.forkAt(session.record.moves.length);
    replay = cursor;
    render();
    return visitLessonPosition(cursor, prefix, {
      signal: request.signal, motion: true,
      animateStep(move, reverse, duration) {
        return animateDojoTimelineStep(board, cursor, move, reverse, duration, render);
      },
    });
  }

  async function jump(target) {
    if (!Number.isInteger(target) || target < 0 || target > session.visitedPly) return;
    const request = startTimelineNavigation();
    const prefix = [...session.line.leadIn, ...session.moves.slice(0, target)];
    try {
      if (target !== session.ply && timelineMotion()) await previewTimeline(prefix, request);
      if (isCurrent(request)) session.review(target);
    } catch (error) {
      if (isCurrent(request)) console.error(error);
    } finally {
      finishedWork(request);
    }
  }

  async function chooseReply(replyChoice) {
    if (!replyChoice) return;
    const target = session.replyTarget(replyChoice);
    const source = session.line;
    const motion = timelineMotion() && source.startSfen === target.line.startSfen
      && source.rootSfen === target.line.rootSfen && source.capturesToHand === target.line.capturesToHand
      && source.learnerSide === target.line.learnerSide;
    const request = startTimelineNavigation();
    try {
      if (motion) {
        await previewTimeline(target.prefix, request);
        if (!isCurrent(request)) return;
        await waitForLessonReply(request.signal);
      }
      if (!isCurrent(request)) return;
      const move = replyChoice.choice.move;
      const origin = motion ? board.before(move, replay.position.turn) : undefined;
      session.open(undefined, { mode: session.mode, reply: replyChoice });
      const played = session.mode === 'watch' ? session.step(1) : session.reply();
      replay = undefined;
      if (played && motion) {
        render();
        await animate(move, origin, request);
      }
    } catch (error) {
      if (isCurrent(request)) console.error(error);
    } finally {
      finishedWork(request);
    }
  }

  function showHint() {
    const { expected, lesson, line, path, ply, record } = session;
    if (!expected || work || session.mode !== 'play' || session.pendingReply || session.branch || session.trial || hintHistory.length === 3) return;
    const first = pathMoveCopy(lesson, line, path, ply + 1)?.ask;
    if (!first) return;
    const { from, to, drop } = parseUsi(expected);
    const piece = (drop ? NAMES[drop] : pieceName(pieceAt(record.position, from))).toLowerCase();
    const text = [first, ui.hint.hintLit({ piece, from: from ?? null, to }), ui.hint.hintShown][hintHistory.length];
    hintHistory = [...hintHistory, text];
  }

  function onAction(id, value, control) {
    if (!active()) return;
    if (id === 'path') { onBack(); return; }
    if (id === 'return-plan') { onPlan(state.planId); return; }
    if (id === 'next-plan') { onLesson(value, { planId: state.planId }); return; }
    if (id === 'related-lesson') { onLesson(value); return; }
    if (id === 'open-course') { openCourse(value, { phase: 'idea' }); return; }
    if (id === 'jump') {
      closeShogiPhoneCard(control);
      void jump(Number(value));
      return;
    }
    if (id === 'reply-choice') { void chooseReply(choices.get(value)); return; }
    if (id === 'play-it') { play(session.expected); return; }
    if (id === 'watch-prev' || id === 'watch-next') {
      if (!work) { clearSelection(); session.step(id === 'watch-prev' ? -1 : 1); }
    }
    if (id === 'hint') showHint();
    if (id === 'attacks') attacks = !attacks;
    if (id === 'mode' && value !== session.mode) {
      stopWork();
      leaveDisposable();
      session.setMode(value);
      hintHistory = [];
    }
    if (id === 'line' || id === 'from-first' || id === 'again' || id === 'start-full') {
      stopWork();
      leaveDisposable();
      hintHistory = [];
      if (id === 'from-first') session.fromFirst();
      else if (id === 'start-full') session.startFull();
      else {
        session.open(id === 'again' ? session.line.rowId : value, { mode: session.mode });
        if (id === 'line') recordOpened();
      }
    }
    let origin;
    if (id === 'take-back' && session.branch) {
      origin = moveOrigin(session.branch.move);
      stopWork();
      session.takeBack();
    }
    if (id === 'try' && !work && startLadderTrial(false)) { hintHistory = []; clearSelection(); }
    if (id === 'game-again' && !work) {
      leaveDisposable();
      session.open(session.line.rowId, { atPly: 0, mode: 'play' });
      startLadderTrial(true);
      hintHistory = [];
      clearSelection();
    }
    if (id === 'leave-trial') { stopWork(); leaveDisposable(); }
    if (id === 'try-again') engineFailed = false;
    render();
    if (id === 'start-full') view.focusEntry();
    if (origin) focusLessonOrigin(board, origin, session.line.learnerSide);
    schedule();
  }

  pane.addEventListener('keydown', event => {
    if (!active() || glossary.isGlossaryOpen() || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'escape' && (selection || promotion)) {
      event.preventDefault();
      clearSelection();
      board.cancelInput();
      render();
      board.focus();
    }
    if (promotion || !event.target.closest('[data-dojo-table], [data-dojo-lesson-response]')) return;
    if (key === 'a' || key === 'h') {
      event.preventDefault();
      onAction(key === 'a' ? 'attacks' : 'hint');
    }
  }, { signal });
  signal.addEventListener('abort', () => setOpen(false), { once: true });
  return { setOpen, openLesson, refresh: render, focusFallback: view.focusFallback, focusEntry: view.focusEntry };
}
