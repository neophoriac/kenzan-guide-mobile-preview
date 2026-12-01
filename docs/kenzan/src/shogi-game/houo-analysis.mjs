import { applyMove, getOutcome, legalMoves, toSfen } from './rules.mjs';

export const HOUO_ANALYSIS_LIMIT_MS = 62000;
export const HOUO_REPLY_SEED = 0;

const SHORTLIST_SIZE = 3;
const MAX_CANDIDATES = 2;
const MATE_VALUE = 100000;
const SHORTLIST_MS = 1500;
const EVALUATION_MS = 1200;

function scoreValue(score) {
  if (score.type === 'mate') {
    const distance = score.distanceUnknown ? (score.value > 0 ? 999 : 1) : Math.min(Math.abs(score.value), 999);
    return Math.sign(score.value) * (MATE_VALUE - distance);
  }
  return Math.max(-MATE_VALUE / 2, Math.min(MATE_VALUE / 2, score.value));
}

function resultScore(winner, distance) {
  return winner ? { type: 'mate', value: winner === 'b' ? distance : -distance } : { type: 'cp', value: 0 };
}

/** Rank a short engine shortlist after one native Houo reply per move. */
export async function analyzeHouo({
  engine, probe, position, start, moves, history, preference = 'auto', seed,
  baseline, signal, onProgress = () => {},
}) {
  signal?.throwIfAborted();
  const legal = new Set(legalMoves(position));
  const request = { position, start, moves, history, seed, signal, preference };
  if (!legal.has(baseline)) {
    onProgress({ stage: 'baseline' });
    baseline = await engine.chooseMove({ ...request, level: 10, suggest: true });
  }
  if (!legal.has(baseline)) throw new Error('Could not find a legal standard hint.');
  onProgress({ stage: 'shortlist', baseline });

  const shortlist = await engine.analyzePosition({ ...request, count: SHORTLIST_SIZE, timeMs: SHORTLIST_MS });
  const choices = [...new Set([baseline, ...shortlist.lines.map(line => line.move)])]
    .filter(move => legal.has(move)).slice(0, MAX_CANDIDATES);
  const candidates = [];
  let standardPosition;
  for (const [index, move] of choices.entries()) {
    signal?.throwIfAborted();
    const progress = { move, index: index + 1, total: choices.length };
    let reply;
    try {
      onProgress({ stage: 'reply', ...progress });
      const positionAfterMove = applyMove(position, move);
      const afterMove = [...history, positionAfterMove];
      const immediate = getOutcome(positionAfterMove, afterMove);
      if (immediate) {
        candidates.push({ move, reply: null, score: resultScore(immediate.winner, 1), outcome: immediate.reason });
        continue;
      }
      reply = await probe.forMove(move, {
        seed: HOUO_REPLY_SEED,
        onProgress: native => onProgress({ stage: 'reply', ...progress, native }),
      });
      signal?.throwIfAborted();
      if (reply === null) {
        candidates.push({ move, reply, score: resultScore('b', 1), outcome: 'resignation' });
        continue;
      }
      const positionAfterReply = applyMove(positionAfterMove, reply);
      const nextHistory = [...afterMove, positionAfterReply];
      const outcome = getOutcome(positionAfterReply, nextHistory);
      if (outcome) {
        candidates.push({ move, reply, score: resultScore(outcome.winner, 2), outcome: outcome.reason });
        continue;
      }
      const sfen = toSfen(positionAfterReply);
      // Avoid giving a different recommendation for the same board after the reply.
      if (standardPosition?.sfen === sfen) {
        candidates.push({ move, reply, score: standardPosition.score, samePositionAsStandard: true });
        continue;
      }
      onProgress({ stage: 'evaluate', ...progress });
      const assessment = await engine.analyzePosition({
        ...request, position: positionAfterReply, moves: [...moves, move, reply], history: nextHistory,
        engineId: shortlist.engineId, count: 1, timeMs: EVALUATION_MS,
      });
      const score = assessment.lines[0]?.score;
      if (!score || !Number.isFinite(score.value) || assessment.engineId !== shortlist.engineId) {
        candidates.push({ move, reply, outcome: 'unevaluated' });
        continue;
      }
      candidates.push({ move, reply, score });
      if (move === baseline) standardPosition = { sfen, score };
    } catch (error) {
      signal?.throwIfAborted();
      candidates.push(reply
        ? { move, reply, outcome: 'unevaluated' }
        : { move, outcome: error.name === 'TimeoutError' ? 'timeout' : 'unavailable' });
    }
  }
  signal?.throwIfAborted();
  const standard = candidates.find(candidate => candidate.move === baseline);
  const evaluated = candidates.filter(candidate => candidate.score);
  const compared = !!standard.score && evaluated.length >= 2;
  const preferred = compared ? evaluated.reduce((best, candidate) =>
    scoreValue(candidate.score) > scoreValue(best.score) ? candidate : best, standard) : standard;
  return {
    baseline, move: preferred.move, candidates, engineName: shortlist.engineName,
    complete: evaluated.length === choices.length, compared,
  };
}
