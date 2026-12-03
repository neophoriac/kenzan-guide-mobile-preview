import ladder from './data/ladder-routes.mjs';
import { advanceLegalMove, legalCandidates, positionKey } from '../rules.mjs';
import prep from './copy/library/ladder-prep.mjs';

// Connected wins against the 31 ranked opponents, exported from the ranked tactics study
// (research/kenzan60/shogi-learn-ranked-tests/phase-study); every opponent has a route for each side. This module owns the route data:
// lesson identities, rows, sources, phase checkpoints and the Prepare for an opponent order.
// Every route was replayed against the original Kenzan CPU. Text lives in copy/library/ladder-*.mjs.

// Each opponent's name and rank are player-facing copy (copy/library/ladder-prep.mjs).
export const ladderOpponents = ladder.opponents.map(opponent => ({ ...opponent, name: prep[opponent.id].name, rank: prep[opponent.id].rank }));
const byOpponent = new Map(ladderOpponents.map(opponent => [opponent.id, opponent]));

export const ladderLessonId = opponentId => 'R' + opponentId.slice(-2);
export const ladderOpponent = opponentId => byOpponent.get(opponentId);
export const ladderLessonIds = ladderOpponents.map(opponent => ladderLessonId(opponent.id));

// Plies count both sides; phases count Kiryu's turns, so a CPU-first route is one ply later.
export const ladderTurnPly = (route, turn) => 2 * (turn - 1) + (route.first === 'w' ? 1 : 0);
const opponentPlies = route => route.moves.map((_, index) => index + 1)
  .filter(ply => (ply % 2 === 1) === (route.first === 'w'));
// A CPU-first route opens with the CPU's first move already on the board, like the Kenzan challenges.
const checkpoint = route => (route.first === 'w' ? 1 : 0);

export function ladderSources() {
  return ladderOpponents.flatMap(opponent => opponent.routes.map(route => ({
    // Kenzan rows render their receipt title from copy; this identifies the route record.
    title: `${opponent.id}/${route.row}`,
    url: route.evidence,
  })));
}

export function ladderManifest(sourceOffset) {
  let source = sourceOffset;
  return Object.fromEntries(ladderOpponents.map(opponent => [ladderLessonId(opponent.id), {
    topic: 'ladder',
    rows: opponent.routes.map(route => [route.row, 'kenzan', route.end, 'native-preset', checkpoint(route), [source++], null]),
    anchors: Object.fromEntries(opponent.routes.map(route => [route.row, opponentPlies(route)])),
  }]));
}

export function ladderNativeRows() {
  const rows = {};
  for (const opponent of ladderOpponents) {
    for (const route of opponent.routes) {
      rows[ladderLessonId(opponent.id) + ':' + route.row] = {
        rootSfen: route.start,
        moves: route.moves,
        outcome: route.end,
        capturesToHand: true,
        learnerSide: 'b',
        checkpoint: checkpoint(route),
        source: {
          opponentId: opponent.id,
          opponent: opponent.name,
          archive: route.evidence,
          evidence: 'original-replay',
          from: 1,
          to: route.moves.length,
        },
      };
    }
  }
  return rows;
}

// The opening, middle game and finish of a route, with the plies where each begins and ends.
export function ladderPhases(route) {
  return route.phases.map(phase => ({
    ...phase,
    startPly: ladderTurnPly(route, phase.from),
    endPly: Math.min(route.moves.length, ladderTurnPly(route, phase.to) + 1),
  }));
}

// The Library lessons a route teaches, in study order, then the ones it also illustrates.
export function ladderStudies(opponentId) {
  const opponent = byOpponent.get(opponentId);
  const required = [];
  const also = [];
  for (const route of opponent.routes) {
    for (const { lesson } of route.phases) if (!required.includes(lesson)) required.push(lesson);
  }
  for (const route of opponent.routes) {
    for (const lesson of route.also) if (!required.includes(lesson) && !also.includes(lesson)) also.push(lesson);
  }
  return { required, also };
}

// A win from the first move against the original CPU, recorded in the ladder lesson's Library record.
export const ladderWinId = (lessonId, rowId) => 'W:' + lessonId + ':' + rowId;
export function ladderBeaten(opponentId, getRecord) {
  const lessonId = ladderLessonId(opponentId);
  const { done } = getRecord(lessonId);
  return byOpponent.get(opponentId).routes.some(route => done.includes(ladderWinId(lessonId, route.row)));
}

// The retail game refuses a move that would repeat a position for the fourth time. Like retail, it
// judges a promotion by the unpromoted placement and doesn't count the starting board. Counts are
// built once per position, so checking every legal move stays cheap late in a game.
export function ladderRepetitionGuard(match) {
  const counts = new Map();
  for (const position of match.positions.slice(1)) {
    const key = positionKey(position);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  let candidates;
  return move => {
    candidates ??= new Map(Array.from(legalCandidates(match.position), legal => [legal.usi, legal]));
    const candidate = candidates.get(move);
    if (!candidate) return false;
    // A forced promotion has no legal plain move, so the placement is built from the candidate itself.
    const next = advanceLegalMove(match.position, { ...candidate, promote: false });
    return (counts.get(positionKey(next)) ?? 0) >= 3;
  };
}

// The opening lesson of the Kiryu-first route names the opponent's plan in the filter.
export const ladderPlan = opponentId => byOpponent.get(opponentId).routes[0].phases[0].lesson;

// Where a game against the opponent stands relative to the route: still on it (and in which
// phase), or off it since a given ply, with the phase the board had reached when it left.
export function ladderRouteStatus(route, moves) {
  let shared = 0;
  while (shared < moves.length && moves[shared] === route.moves[shared]) shared++;
  const phases = ladderPhases(route);
  const reached = Math.min(shared, route.moves.length);
  // The phase being played, else the next one (between phases), else the last one (after the route).
  const phase = phases.find(item => item.startPly <= reached && reached < item.endPly)
    ?? phases.find(item => item.startPly > reached) ?? phases.at(-1);
  return shared === moves.length && moves.length <= route.moves.length
    ? { onRoute: true, phase }
    : { onRoute: false, phase, leftAt: shared + 1 };
}

// The route a lesson row follows, or undefined for rows that aren't ladder routes.
export function ladderRoute(lessonId, rowId) {
  const opponent = ladderOpponents.find(item => ladderLessonId(item.id) === lessonId);
  const route = opponent?.routes.find(item => item.row === rowId);
  return route && { opponent, route };
}
