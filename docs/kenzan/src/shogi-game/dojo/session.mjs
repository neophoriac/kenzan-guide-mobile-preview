import { applyMove, getOutcome, HAND_TYPES, legalCandidates, legalMoves, parseSfen, parseUsi, pieceAt } from '../rules.mjs';
import { moveLabel } from '../board-view.mjs';
import { ui } from './copy/index.mjs';
import { attackMarks } from './attacks.mjs';
import { describeReply } from './explain.mjs';
import { acceptedMove, tapAnswers } from './goals.mjs';
import { fileFocus, rankFocus, region } from './curriculum/positions.mjs';
import { collectAdvance, collectMoves, collectPar, safeCollectMove } from './generators.mjs';

export const moveOrigin = usi => {
  const { from, drop } = parseUsi(usi);
  return from ?? `${drop}*`;
};
const squareMark = (kind, square, note) => ({ kind, square, note });

export function offPlanBuildReply(exercise, after, move, history = [after]) {
  if (getOutcome(after, history)) return;
  const reply = exercise.refutations?.[move]?.reply;
  if (reply && legalCandidates(after).some(candidate => candidate.usi === reply)) return reply;
}

export function createSession(exercise, proof, text = {}) {
  const start = parseSfen(exercise.start, exercise.rules);
  const learner = exercise.learner ?? start.turn;
  const goal = exercise.goal;
  const collect = exercise.kind === 'collect';
  const captureTargets = collect && goal.captures;
  const game = exercise.kind === 'game';
  const build = exercise.kind === 'build';
  const moveExercise = ['solve', 'defend', 'build', 'game'].includes(exercise.kind);
  const answers = new Set(exercise.kind === 'tap' ? tapAnswers(start, goal) : []);
  const par = collect ? proof?.par ?? collectPar(start, goal).par : undefined;
  const history = [start];
  const moves = [];
  const collected = new Set();
  const tapped = new Set();
  let wrongSquare;
  let result = 'active';
  let feedback = '';
  let mistakes = 0;
  let hintTier = 0;
  let hints = [];
  let usedHint = false;
  let showAttacks = Boolean(exercise.showAttacks);
  let replyMarks = [];
  let rewind;
  let selection = '';
  let promotion;
  let legalPosition;
  let legalList;
  let tree = proof?.tree;
  let pending;
  let planPosition;
  let plan;

  const position = () => history.at(-1);
  const attacksAllowed = !exercise.hideAttacks;
  function solve(message = text.solved) {
    result = 'solved';
    hints = [];
    showAttacks = false;
    feedback = message;
    return 'solved';
  }
  function tap(square) {
    if (exercise.kind !== 'tap' || result !== 'active' || tapped.has(square)) return;
    wrongSquare = undefined;
    if (!answers.has(square)) {
      wrongSquare = square;
      feedback = text.missFor?.[square] ?? text.miss ?? ui.feedback.tapMissDefault;
      mistakes++;
      return 'missed';
    }
    tapped.add(square);
    if (tapped.size === answers.size) return solve();
    feedback = ui.feedback.tapProgress({ found: tapped.size, total: answers.size });
    return 'progress';
  }
  function legal() {
    if (result !== 'active' || position().turn !== learner || (!collect && !moveExercise)) return [];
    if (legalPosition !== position()) {
      legalPosition = position();
      legalList = collect ? collectMoves(position(), goal, { first: !moves.length })
        : legalMoves(position());
    }
    return legalList;
  }
  function clearSelection() {
    selection = '';
    promotion = undefined;
  }
  function play(move) {
    if (!legal().includes(move)) return;
    const first = moves.length === 0;
    rewind = { collected: [...collected], origin: moveOrigin(move), depth: moves.length, tree, replyMarks };
    clearSelection();
    if (collect) return playCollect(move, first);

    advance(move);
    if (game) return finishGame();
    const entry = acceptedMove(tree, move);
    if (entry) {
      if (!entry.reply) return solve();
      return waitForReply({ kind: 'lesson', ...entry });
    }

    const attempt = { kind: 'refutation', move, first };
    if (build) {
      const reply = offPlanBuildReply(exercise, position(), move, history);
      return reply ? waitForReply({ ...attempt, reply }) : miss(moveMiss(attempt));
    }
    if (getOutcome(position(), history)) return miss(moveMiss(attempt));
    return waitForReply({ ...attempt, reply: authoredReply(attempt) });
  }
  function authoredReply({ move, first }) {
    return first || build ? exercise.refutations?.[move]?.reply : undefined;
  }
  function moveMiss({ move, first }, reply) {
    const key = collect ? parseUsi(move).to : move;
    const authored = reply && authoredReply({ move, first }) === reply ? text.refutations?.[move] : undefined;
    const general = typeof text.miss === 'string' ? text.miss : text.miss?.[first ? 'first' : 'later'];
    const reason = ui.feedback.goalMiss;
    const method = goal.method ? reason[goal.type + '.' + goal.method] : undefined;
    return authored ?? text.missFor?.[key] ?? general ?? method ?? reason[goal.type] ?? reason.default;
  }
  function miss(message, marks = []) {
    result = 'failed';
    mistakes++;
    feedback = message;
    replyMarks = marks;
    return 'missed';
  }
  function advance(move) {
    history.push(applyMove(position(), move));
    moves.push(move);
  }
  function waitForReply(details) {
    pending = details;
    result = 'thinking';
    feedback = ui.feedback.thinking;
    return 'thinking';
  }
  function finishGame() {
    const outcome = getOutcome(position(), history);
    if (outcome?.winner === learner) return solve(text.solved || ui.feedback.game.win);
    if (outcome) {
      result = 'game-over';
      feedback = outcome.winner === null ? ui.feedback.game.draw : ui.feedback.game.loss;
      return result;
    }
    if (position().turn !== learner) return waitForReply({ kind: 'game' });
    return 'progress';
  }
  function applyReply(move) {
    if (result !== 'thinking' || !pending) return;
    const saved = { pending, result, feedback, tree, mistakes, replyMarks, hintTier, hints, showAttacks, depth: moves.length };
    try {
      return applyPendingReply(pending, move);
    } catch (error) {
      ({ pending, result, feedback, tree, mistakes, replyMarks, hintTier, hints, showAttacks } = saved);
      history.length = saved.depth + 1;
      moves.length = saved.depth;
      throw error;
    }
  }
  function applyPendingReply(reply, move) {
    if (!move && (reply.kind === 'lesson' || reply.kind === 'choice' || reply.kind === 'game' && move !== null)) {
      throw new Error('Missing Dojo move');
    }
    pending = undefined;
    const before = position();
    if (move) advance(move);
    result = 'active';
    feedback = '';
    if (reply.kind === 'game') return move === null
      ? solve(ui.feedback.game.cpuResigned) : finishGame();
    if (reply.kind === 'choice') return continueChoice(reply, before, move);
    if (reply.kind === 'refutation') {
      const explanation = move && describeReply(before, move, position(), { outcome: getOutcome(position(), history) });
      return miss([explanation?.feedback, moveMiss(reply, move)].filter(Boolean).join(' '), explanation?.marks);
    }
    tree = reply.next;
    if (!tree) return solve();
    hintTier = 0;
    if (build && tree.interrupt && move) {
      replyMarks = describeReply(before, move, position()).marks;
      feedback = text.interrupt ?? ui.feedback.interruptDefault;
    } else {
      replyMarks = [];
      if (build && move) feedback = ui.feedback.buildReply({ move: moveLabel(before, move) });
    }
    return 'progress';
  }
  function choose(id) {
    if (exercise.kind !== 'choose' || result !== 'active' || !exercise.choices.some(choice => choice.id === id)) return;
    const replay = proof?.lines?.[id] ?? [];
    rewind = { collected: [], origin: replay[0] && moveOrigin(replay[0]), depth: moves.length, tree, replyMarks };
    const choice = { kind: 'choice', correct: id === proof?.answer, replay, reply: replay[0], opponentLines: [] };
    return replay.length ? waitForReply(choice) : continueChoice(choice);
  }
  function continueChoice(choice, before, move) {
    const rest = move ? choice.replay.slice(1) : [];
    const opponent = !choice.correct && move && before.turn !== learner;
    const explanation = opponent && describeReply(before, move, position());
    const opponentLines = explanation ? [...choice.opponentLines, explanation.feedback] : choice.opponentLines;
    if (explanation) replyMarks = explanation.marks;
    if (rest.length) return waitForReply({ ...choice, replay: rest, reply: rest[0], opponentLines });
    if (choice.correct) return solve();
    const defaultMiss = goal.verify?.type === 'best-capture' ? ui.feedback.chooseBetterCapture : ui.feedback.chooseDefault;
    return miss([...opponentLines, text.miss ?? defaultMiss].join(' '), replyMarks);
  }
  function failReply() {
    if (result !== 'thinking') return;
    result = 'replyFailed';
    feedback = ui.feedback.replyFailed;
  }
  function retryReply() {
    if (result === 'replyFailed' && pending) {
      result = 'thinking';
      feedback = ui.feedback.thinking;
    }
  }
  function remainingPlan() {
    if (planPosition !== position()) {
      planPosition = position();
      const squares = goal.squares.filter(square => !collected.has(square));
      plan = collectPar(planPosition, { ...goal, squares, ...(moves.length ? { origins: undefined } : {}) });
    }
    return plan;
  }
  function playCollect(move, first) {
    const { to, drop } = parseUsi(move);
    if (goal.safe && !safeCollectMove(position(), move)) {
      advance(move);
      const attempt = { kind: 'refutation', move, first };
      const reply = authoredReply(attempt) ?? legalMoves(position()).find(usi => parseUsi(usi).to === to);
      return waitForReply({ ...attempt, reply });
    }
    history.push(collectAdvance(position(), move));
    moves.push(move);
    collected.add(to);
    if (goal.squares.every(square => collected.has(square))) {
      const parText = moves.length <= par ? ui.feedback.parMet : ui.feedback.parOver({ moves: moves.length, par });
      return solve([text.solved, parText].filter(Boolean).join(' '));
    }
    if (!Number.isFinite(remainingPlan().par)) {
      const remaining = goal.squares.filter(square => !collected.has(square));
      const usedLastDrop = goal.dropOnly && drop && remaining.length === 1 &&
        !(goal.pieces ?? HAND_TYPES).some(type => position().hands[learner][type]);
      const message = usedLastDrop ? ui.feedback.dropUsedUp
        : captureTargets ? ui.feedback.captureUnreachable : ui.feedback.coinUnreachable;
      return miss(message, [squareMark('ring', remaining[0], 'outOfReach')]);
    }
    feedback = '';
    hintTier = 0;
    return 'progress';
  }
  function takeBack() {
    if (!rewind || result !== 'failed') return;
    history.length = rewind.depth + 1;
    moves.length = rewind.depth;
    collected.clear();
    for (const square of rewind.collected) collected.add(square);
    const { origin } = rewind;
    tree = rewind.tree;
    hintTier = 0;
    hints = [];
    replyMarks = rewind.replyMarks ?? [];
    pending = undefined;
    rewind = undefined;
    result = 'active';
    feedback = '';
    clearSelection();
    return origin;
  }
  function initialHint() {
    return moves.length <= Number(game && start.turn !== learner);
  }
  function hintMove() {
    const initial = initialHint();
    const authored = initial ? exercise.hints?.[2]?.arrow : undefined;
    if (collect) {
      if (authored && collectMoves(position(), goal, { safe: true }).includes(authored)) return authored;
      return remainingPlan().moves[0];
    }
    if (exercise.kind === 'choose') return authored ?? proof?.lines?.[proof.answer]?.[0];
    if (game) return legal().includes(authored) ? authored : undefined;
    if (authored && acceptedMove(tree, authored)) return authored;
    return Object.keys(tree?.accept ?? {})[0];
  }
  function canHint() {
    if (hintTier >= 3 || game && !initialHint()) return false;
    if (result === 'thinking') {
      return Boolean(pending?.kind === 'lesson' ? Object.keys(pending.next?.accept ?? {}).length
        : exercise.hints?.[2]?.arrow || exercise.kind === 'choose' && pending?.replay.length);
    }
    return result === 'active' && (exercise.kind === 'tap' ? answers.size > 0 : Boolean(hintMove()));
  }
  function hint() {
    if (result !== 'active' || !canHint()) return false;
    const lines = initialHint() ? text.hints ?? ui.hintFallback : ui.hintLater;
    feedback = lines[hintTier];
    hintTier++;
    hints.push({ text: feedback, tier: hintTier });
    usedHint = true;
    return true;
  }
  function hintMarks() {
    if (hintTier < 2 || result !== 'active') return [];
    if (hintTier === 3 && exercise.kind === 'tap') {
      return [...answers].map(square => squareMark('ring', square, 'hintAnswer'));
    }
    const move = hintMove();
    if (hintTier === 3) return move ? [{ kind: 'arrow', move, note: 'hintMove' }] : [];
    const origin = move && moveOrigin(move);
    const focus = (initialHint() ? exercise.hints?.[1]?.focus : null) ??
      (origin ? [origin.endsWith('*') ? 'hand:' + origin[0] : origin] : [...answers]);
    const squares = focus.filter(square => !square.startsWith('hand:'));
    const areas = [...new Set(squares.flatMap(([file, rank]) => [file, rank]))]
      .map(axis => /[1-9]/.test(axis) ? fileFocus(axis) : rankFocus(axis))
      .filter(axis => axis.every(square => squares.includes(square)));
    const areaSquares = new Set(areas.flat());
    return [
      ...(areas.length ? [region([...areaSquares])] : []),
      ...(squares.length && !areas.length ? [{ kind: 'dim', squares, note: 'focus' }] : []),
      ...squares.filter(square => !areaSquares.has(square)).map(square => squareMark('ring', square, 'focus')),
      ...focus.filter(value => value.startsWith('hand:')).map(value => ({ kind: 'hand-focus', type: value.slice(5), note: 'handFocus' })),
    ];
  }
  function shapeMarks() {
    if (!build) return [];
    return Object.entries(goal.squares).flatMap(([square, type]) => {
      if (pieceAt(position(), square)) return [];
      return [{ kind: 'ghost', square, type, side: learner }];
    });
  }
  function marks() {
    if (result === 'solved') return [...(exercise.marks?.solved ?? [])];
    const targets = collect ? goal.squares.filter(square => !collected.has(square)).map(square => {
      if (!captureTargets) return squareMark('coin', square, 'coin');
      const piece = pieceAt(start, square);
      return { kind: 'target', square, type: piece.promoted ? '+' + piece.type : piece.type };
    }) : [];
    return [...(exercise.marks?.idle ?? []), ...targets, ...shapeMarks(),
      ...(showAttacks && attacksAllowed ? attackMarks(position(), learner) : []),
      ...[...tapped].map(square => squareMark('ring', square, 'found')),
      ...(wrongSquare ? [squareMark('cross', wrongSquare, 'wrongTap')] : []),
      ...hintMarks(), ...replyMarks];
  }
  function tally() {
    if (collect) {
      const count = goal.squares.filter(square => collected.has(square)).length;
      const tallyTargets = captureTargets ? ui.tally.captures : ui.tally.coins;
      return tallyTargets({ found: count, total: goal.squares.length, par });
    }
    if (exercise.kind === 'tap' && answers.size > 1) return ui.tally.squares({ found: tapped.size, total: answers.size });
    // The countdown belongs to the learner's turn: it hides while the opponent replies, after a miss and after mate.
    if (goal.type === 'mate') return result !== 'active' || position().turn !== learner ? '' : ui.tally.mate({ moves: Math.max(1, (goal.plies ?? 1) - 2 * Math.floor(moves.length / 2)) });
    if (build) {
      const plies = result === 'failed' || pending?.kind === 'refutation' ? rewind.depth : moves.length;
      return ui.tally.build({ used: Math.ceil(plies / 2), total: goal.withinLearnerMoves });
    }
    return '';
  }
  function select(origin) {
    selection = selection === origin ? '' : origin;
    promotion = undefined;
  }
  if (game) finishGame();
  return { exercise, learner, history, moves, legal, tap, play, takeBack, hint, marks, tally, select, clearSelection,
    applyReply, choose, failReply, retryReply,
    resign() {
      if (!game || !['active', 'replyFailed'].includes(result)) return;
      clearSelection();
      pending = undefined;
      result = 'resigned';
      feedback = ui.feedback.game.resigned;
      return 'resigned';
    },
    get pending() { return pending; },
    get choices() {
      return result === 'active' ? (exercise.choices ?? []).flatMap(({ id }) =>
        text.choices?.[id] ? [{ id, label: text.choices[id].label }] : []) : [];
    },
    get prompt() { return build && tree?.interrupt && result === 'active' ? ui.feedback.interruptPrompt : text.prompt; },
    get canTakeBack() { return !!rewind; },
    setPromotion(options) { promotion = options; },
    toggleAttacks() { if (attacksAllowed) showAttacks = !showAttacks; },
    get position() { return position(); },
    get selection() { return selection; },
    get promotion() { return promotion; },
    get result() { return result; },
    get feedback() { return feedback; },
    get mistakes() { return mistakes; },
    get hintTier() { return hintTier; },
    get hintHistory() {
      return hints.slice(0, feedback === hints.at(-1)?.text ? -1 : undefined).map(hint => hint.text);
    },
    get hintDetails() { return hints.slice(); },
    get feedbackIsHint() { return Boolean(hints.length && feedback === hints.at(-1).text); },
    get hintFocus() {
      if (result !== 'active' || hintTier !== 3) return;
      if (exercise.kind === 'tap') return [...answers].find(square => !tapped.has(square));
      const move = hintMove();
      return move && moveOrigin(move);
    },
    get showAttacks() { return attacksAllowed ? showAttacks : null; },
    get canHint() { return canHint(); },
    get clean() { return !usedHint && !mistakes; },
  };
}
