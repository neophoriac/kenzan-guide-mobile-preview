import {
  advanceLegalMove, getOutcome, isInCheck, legalCandidates, positionKey,
} from './rules.mjs';

// The generic practice opponent is independent of Kenzan's named ranked CPU.
const MATERIAL = { P: 100, L: 290, N: 320, S: 430, G: 520, B: 830, R: 1000, K: 0 };
const PROMOTED = { P: 500, L: 510, N: 510, S: 550, B: 1130, R: 1350 };
const MATE = 100_000;
const INTERRUPTED = Symbol('search limit');

export const MIN_DIFFICULTY = 1;
export const MAX_DIFFICULTY = 10;

function value(piece) {
  if (!piece) return 0;
  return piece.promoted ? PROMOTED[piece.type] : MATERIAL[piece.type];
}

function settingsFor(level, maxMs) {
  const rating = Number.isFinite(level) ? Math.min(MAX_DIFFICULTY, Math.max(MIN_DIFFICULTY, Math.round(level))) : 5;
  const budget = Number.isFinite(maxMs) ? Math.max(0, maxMs) : 30 + 7 * rating * rating;
  return {
    budget,
    depth: Math.ceil(rating / 3),
    width: 3 + rating,
    nodeBudget: 80 + 70 * rating * rating,
    variability: (MAX_DIFFICULTY - rating) ** 2 * 2,
  };
}

function randomWithSeed(seed) {
  if (seed === undefined) return Math.random;
  let state = Number(seed) >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function kingValue(own, enemy, progress, distance) {
  // A king can help convert a material lead once the other side is short of attackers.
  if (enemy <= MATERIAL.S && own - enemy >= MATERIAL.N) return (8 - distance) * 8;
  return 28 * Number(progress < 3) - progress * 4;
}

function evaluate(position) {
  let score = 0;
  const material = { b: 0, w: 0 };
  const bKing = position.kings.b;
  const wKing = position.kings.w;
  for (let index = 0; index < position.board.length; index++) {
    const piece = position.board[index];
    if (!piece || piece.type === 'K') continue;
    const side = piece.side;
    const col = index % 9;
    const row = Math.floor(index / 9);
    const progress = side === 'b' ? 8 - row : row;
    const ownKing = side === 'b' ? bKing : wKing;
    const enemyKing = side === 'b' ? wKing : bKing;
    const ownDistance = Math.max(Math.abs(col - ownKing % 9), Math.abs(row - Math.floor(ownKing / 9)));
    const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));
    const center = 4 - Math.abs(col - 4);
    let points = value(piece);
    material[side] += points;
    if (piece.type === 'P' && !piece.promoted) points += 7 * progress + 3 * center;
    else {
      points += (8 - distance) * (piece.promoted || piece.type === 'R' ? 8 : 3);
      if ((piece.type === 'G' || piece.type === 'S') && ownDistance <= 1) points += 24;
      points += center * 3;
    }
    score += side === 'b' ? points : -points;
  }
  for (const [side, hand] of Object.entries(position.hands)) {
    for (const [piece, count] of Object.entries(hand)) {
      const held = count * MATERIAL[piece];
      material[side] += held;
      score += side === 'b' ? held * 1.07 : -held * 1.07;
    }
  }
  const bRow = Math.floor(bKing / 9);
  const wRow = Math.floor(wKing / 9);
  const kingsDistance = Math.max(Math.abs(bKing % 9 - wKing % 9), Math.abs(bRow - wRow));
  score += kingValue(material.b, material.w, 8 - bRow, kingsDistance)
    - kingValue(material.w, material.b, wRow, kingsDistance);
  return position.turn === 'b' ? score : -score;
}

function order(position, move) {
  const target = position.board[move.to];
  const piece = position.board[move.from];
  const col = move.to % 9;
  const row = Math.floor(move.to / 9);
  const enemyKing = position.kings[position.turn === 'b' ? 'w' : 'b'];
  const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));
  let points = 8 - distance;
  if (target) points += (value(target) + (position.capturesToHand ? MATERIAL[target.type] : 0)) * 2 - value(piece) / 20;
  if (move.promote) points += PROMOTED[piece.type] - MATERIAL[piece.type];
  if (!move.drop && piece.type !== 'K') points += 4 - Math.abs(4 - col);
  return points;
}

function orderedMoves(position, capturesAndPromotions = false) {
  const moves = [];
  for (const move of legalCandidates(position)) {
    if (!capturesAndPromotions || position.board[move.to] || move.promote) {
      moves.push({ move, score: order(position, move) });
    }
  }
  return moves.sort((a, b) => b.score - a.score).map(entry => entry.move);
}

function makeHistory(position, history) {
  const trail = [...history];
  const last = trail.at(-1);
  if (last?.moveNumber !== position.moveNumber || positionKey(last) !== positionKey(position)) trail.push(position);
  const counts = new Map();
  for (const prior of trail) {
    const key = positionKey(prior);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return { trail, counts };
}

function terminalScore(outcome, side, ply) {
  if (!outcome) return null;
  if (!outcome.winner) return 0;
  return outcome.winner === side ? MATE - ply : -MATE + ply;
}

function checkBudget(context) {
  context.nodes++;
  if (context.nodes > context.nodeBudget || performance.now() >= context.deadline) throw INTERRUPTED;
  return context.nodes % 12 === 0;
}

function* negamax(position, depth, alpha, beta, ply, context) {
  if (checkBudget(context)) yield;
  const { trail, counts } = context;
  const key = positionKey(position);
  const previous = counts.get(key) ?? 0;
  trail.push(position);
  counts.set(key, previous + 1);
  try {
    if (previous >= 3) return terminalScore(getOutcome(position, trail), position.turn, ply);
    if (legalCandidates(position).next().done) return -MATE + ply;
    const checked = isInCheck(position);
    if (depth < 0) return evaluate(position) - (checked ? 65 : 0);

    // Extend a leaf by one tactical reply so a move cannot hide a free capture just beyond the horizon.
    const tactical = depth === 0 && !checked;
    let best = tactical ? evaluate(position) : -Infinity;
    alpha = Math.max(alpha, best);
    if (alpha >= beta) return best;
    const moves = orderedMoves(position, tactical);
    // Never prune check evasions. Limit captures and promotions when extending the horizon.
    const width = checked ? moves.length : Math.min(moves.length, tactical ? 3 : context.width);
    for (let i = 0; i < width; i++) {
      const next = advanceLegalMove(position, moves[i]);
      const score = -(yield* negamax(next, depth - 1, -beta, -alpha, ply + 1, context));
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (alpha >= beta) break;
    }
    return best;
  } finally {
    trail.pop();
    if (previous) counts.set(key, previous);
    else counts.delete(key);
  }
}

function rootRank({ score, repetitions, noise, terminal }) {
  if (terminal !== null || Math.abs(score) >= MATE / 2) return score;
  // Keep the small preference for new positions through deepening. Protect a draw when behind.
  return (score > 0 ? Math.max(0, score - repetitions * 24) : score) + noise;
}

function* search(position, options, analysisCount) {
  const { level, maxMs, seed, history = [], onProgress } = options;
  const tuning = settingsFor(level, maxMs);
  const context = { ...tuning, ...makeHistory(position, history), nodes: 0, deadline: performance.now() + tuning.budget };
  if (getOutcome(position, context.trail)) return analysisCount ? [] : null;
  const rootMoves = orderedMoves(position);
  const rng = randomWithSeed(seed);
  const scored = [];
  for (const move of rootMoves) {
    const next = advanceLegalMove(position, move);
    const repetitions = context.counts.get(positionKey(next)) ?? 0;
    const end = repetitions >= 3 ? getOutcome(next, [...context.trail, next]) : null;
    const terminal = legalCandidates(next).next().done ? MATE - 1 : terminalScore(end, position.turn, 1);
    if (terminal === MATE - 1) {
      onProgress?.({ bestLine: [move.usi] });
      return analysisCount ? [{ move: move.usi, score: { type: 'mate', value: 1 }, depth: 0 }] : move.usi;
    }
    const score = terminal ?? -evaluate(next) + (isInCheck(next) ? 65 : 0);
    scored.push({ move, next, score, terminal, repetitions, noise: (rng() - .5) * tuning.variability });
    if (performance.now() >= context.deadline) break;
    if (scored.length % 12 === 0) yield;
  }
  const byScore = (a, b) => rootRank(b) - rootRank(a) || a.repetitions - b.repetitions;
  scored.sort(byScore);
  let best = scored[0];
  let completedDepth = 0;
  const width = isInCheck(position) ? scored.length : Math.min(scored.length, context.width * 3);
  for (let depth = 1; depth <= tuning.depth; depth++) {
    const iteration = [];
    try {
      for (const entry of scored.slice(0, width)) {
        const score = entry.terminal ?? -(yield* negamax(entry.next, depth - 1, -Infinity, Infinity, 1, context));
        iteration.push({ ...entry, score });
      }
      iteration.sort(byScore);
      best = iteration[0];
      scored.splice(0, width, ...iteration);
      completedDepth = depth;
      onProgress?.({ depth, totalDepth: tuning.depth, nodes: context.nodes, bestLine: [best.move.usi] });
    } catch (error) {
      if (error !== INTERRUPTED) throw error;
      break;
    }
  }
  if (!analysisCount) return best.move.usi;
  return scored.slice(0, Math.min(analysisCount, width)).map(({ move, score }) => {
    const evaluation = Math.abs(score) >= MATE / 2
      ? { type: 'mate', value: Math.sign(score) * Math.ceil((MATE - Math.abs(score)) / 2) }
      : { type: 'cp', value: Math.round(score) };
    return { move: move.usi, score: evaluation, depth: completedDepth };
  });
}

function runSearch(iterator) {
  let state = iterator.next();
  while (!state.done) state = iterator.next();
  return state.value;
}

async function runSearchAsync(iterator, signal) {
  if (signal?.aborted) return null;
  let deadline = performance.now() + 7;
  let state = iterator.next();
  while (!state.done) {
    if (signal?.aborted) return null;
    if (performance.now() >= deadline) {
      await new Promise(resolve => setTimeout(resolve, 0));
      deadline = performance.now() + 7;
    }
    if (signal?.aborted) return null;
    state = iterator.next();
  }
  return state.value;
}

export function choosePracticeMove(position, options = {}) {
  return runSearch(search(position, options));
}

export function choosePracticeMoveAsync(position, options = {}) {
  return runSearchAsync(search(position, options), options.signal);
}

export function analyzePracticePosition(position, options) {
  return runSearch(search(position, options, options.analysisCount));
}

export function analyzePracticePositionAsync(position, options) {
  return runSearchAsync(search(position, options, options.analysisCount), options.signal);
}
