export function collectUsiAnalysis(count) {
  let depth = -1;
  let current = new Map();
  let complete;

  function observe(line) {
    if (typeof line !== 'string' || !line.startsWith('info ') || line.startsWith('info string ')) return;
    if (/\b(?:lowerbound|upperbound)\b/.test(line)) return;
    const reportedDepth = Number(/\bdepth (\d+)(?=\s|$)/.exec(line)?.[1]);
    const rank = Number(/\bmultipv (\d+)(?=\s|$)/.exec(line)?.[1] ?? 1);
    const score = /\bscore (cp|mate) ([+-]?\d+|[+-])(?=\s|$)/.exec(line);
    const move = /\bpv (\S+)/.exec(line)?.[1];
    if (!Number.isSafeInteger(reportedDepth) || reportedDepth < depth || rank < 1 || rank > count || !score || !move) return;
    const [, type, measured] = score;
    const distanceUnknown = type === 'mate' && (measured === '+' || measured === '-');
    const value = distanceUnknown ? (measured === '+' ? 1 : -1) : Number(measured);
    if (!Number.isSafeInteger(value)) return;
    if (reportedDepth > depth) {
      depth = reportedDepth;
      current = new Map();
    }
    current.set(rank, { move, score: distanceUnknown ? { type, value, distanceUnknown } : { type, value }, depth });
    if (current.size === count) complete = ordered(current);
  }

  function ordered(entries) {
    return [...entries].sort((a, b) => a[0] - b[0]).map(([, line]) => line);
  }

  return { observe, lines: () => complete ?? ordered(current) };
}
