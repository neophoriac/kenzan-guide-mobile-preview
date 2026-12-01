import { parseUsi } from '../rules.mjs';
import { moveOrigin } from './session.mjs';

export function focusLessonOrigin(board, origin, side) {
  if (origin?.endsWith('*')) board.focusHand(origin[0], side);
  else board.focus(origin);
}

export function createLessonActivations() {
  let animation;
  let pending;

  function defer(attempt, activate) {
    if (!attempt) return false;
    const continuing = attempt.result === 'thinking' && attempt.pending?.kind === 'lesson' && attempt.pending.next;
    if (animation !== attempt && !continuing) return false;
    if (pending?.attempt !== attempt) pending = { attempt, actions: [] };
    pending.actions.push(activate);
    return true;
  }

  function flush(attempt) {
    while (pending && pending.attempt === attempt && pending.actions.length && !animation && attempt.result !== 'thinking') {
      pending.actions.shift()();
    }
    if (pending && pending.attempt === attempt && !pending.actions.length) pending = undefined;
  }

  return {
    begin(attempt) { animation = attempt; },
    end(attempt) { if (animation === attempt) animation = undefined; },
    defer,
    flush,
    cancel() { animation = undefined; pending = undefined; },
  };
}

export function createLessonInput({ getAttempt, isOpen, isMoving, deferActivation = () => false,
  focusBoard, commit, recordResult, showLesson, focusResult }) {
  function getIntent(origin, side) {
    const live = getAttempt();
    if (!isOpen() || isMoving() || !live || side !== live.position.turn || live.promotion) return null;
    const destinations = new Set(live.legal().filter(usi => moveOrigin(usi) === origin).map(usi => parseUsi(usi).to));
    return destinations.size ? { move: destinations } : null;
  }

  function tryDestination(origin, square, from) {
    const live = getAttempt();
    if (!live || isMoving() || live.promotion) return false;
    const moves = live.legal().filter(usi => moveOrigin(usi) === origin && parseUsi(usi).to === square);
    if (moves.length === 1) {
      focusBoard(square);
      commit(moves[0], from);
    } else if (moves.length === 2) {
      if (live.selection !== origin) live.select(origin);
      live.setPromotion(moves);
      showLesson();
    }
    return moves.length > 0;
  }

  function onSquare(square) {
    if (!isOpen() || deferActivation(() => onSquare(square))) return;
    const live = getAttempt();
    if (isMoving() || live?.result !== 'active' || live.promotion) return;
    if (live.exercise.kind === 'tap') {
      const result = live.tap(square);
      recordResult(result);
      showLesson();
      focusResult(result);
    } else if (!live.selection || !tryDestination(live.selection, square)) {
      if (getIntent(square, live.position.turn)) live.select(square);
      else live.clearSelection();
      showLesson();
    }
  }

  function onHand(type, side) {
    if (!isOpen() || deferActivation(() => onHand(type, side))) return;
    const origin = type + '*';
    if (!getIntent(origin, side)) return;
    getAttempt().select(origin);
    showLesson();
    if (getAttempt().selection) focusBoard();
  }
  function onDrop(origin, square, from) {
    return isOpen() && (deferActivation(() => onDrop(origin, square, from)) || tryDestination(origin, square, from));
  }
  function onPromote(move) {
    if (!getAttempt()?.promotion?.includes(move)) return;
    focusBoard(parseUsi(move).to);
    commit(move);
  }

  return { getIntent, onSquare, onHand, onDrop, onPromote };
}
