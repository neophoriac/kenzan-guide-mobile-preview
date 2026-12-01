import { parseUsi } from './rules.mjs';

function reportedMove(value) {
  if (!value) return undefined;
  try { parseUsi(value); return value; }
  catch { return undefined; }
}

function reportedLine(line) {
  const variation = /\bpv ([^\r\n]+)/.exec(line)?.[1];
  const moves = [];
  if (variation) {
    for (const token of variation.trim().split(/\s+/, 3)) {
      const move = reportedMove(token);
      if (!move) break;
      moves.push(move);
    }
  }
  return moves;
}

/** A timed USI search can report elapsed time independently of completed depth. */
export function createUsiProgressReporter(onProgress, depthLimit, budgetMs) {
  if (!onProgress) return undefined;
  const state = {};
  return line => {
    if (typeof line !== 'string' || !line.startsWith('info ') || line.startsWith('info string ')) return;
    let changed = false;
    const elapsedMs = Number(/\btime (\d+)(?=\s|$)/.exec(line)?.[1]);
    if (Number.isSafeInteger(budgetMs) && budgetMs > 0 &&
        Number.isSafeInteger(elapsedMs) && elapsedMs > (state.elapsedMs ?? -1)) {
      Object.assign(state, { elapsedMs, budgetMs });
      changed = true;
    }
    const depth = Number(/\bdepth (\d+)(?=\s|$)/.exec(line)?.[1]);
    const candidate = reportedMove(/\bcurrmove (\S+)/.exec(line)?.[1]);
    if (candidate && candidate !== state.currentMove) {
      state.currentMove = candidate;
      changed = true;
    }
    const rank = Number(/\bmultipv (\d+)(?=\s|$)/.exec(line)?.[1] ?? 1);
    const exact = /\bscore (?:cp|mate) (?:[+-]?\d+|[+-])(?=\s|$)/.test(line) && !/\b(?:lowerbound|upperbound)\b/.test(line);
    if (rank === 1 && exact && Number.isSafeInteger(depth) && depth >= (state.depth ?? 1)) {
      if (depth > (state.depth ?? 0)) {
        state.depth = depth;
        const nodes = Number(/\bnodes (\d+)(?=\s|$)/.exec(line)?.[1]);
        if (Number.isSafeInteger(nodes)) state.nodes = nodes;
        if (Number.isSafeInteger(depthLimit) && depthLimit >= depth) state.totalDepth = depthLimit;
        else delete state.totalDepth;
        changed = true;
      }
      const moves = reportedLine(line);
      if (moves.length && moves.join(' ') !== state.bestLine?.join(' ')) {
        state.bestLine = moves;
        changed = true;
      }
    }
    if (changed) onProgress({ ...state });
  };
}
