import { moveLabel } from './board-view.mjs';
import { applyMove } from './rules.mjs';

function describeLine(start, moves) {
  let position = start;
  const labels = [];
  for (const move of moves) {
    try {
      const next = applyMove(position, move);
      labels.push(moveLabel(position, move));
      position = next;
    } catch {
      // A reported line can outlive a cutoff. Display only its legal prefix.
      break;
    }
  }
  return labels;
}

export function mountSearchReport(root) {
  if (!root) return () => {};
  const candidate = root.querySelector('[data-shogi-search-candidate]');
  const continuation = root.querySelector('[data-shogi-search-line]');
  let previousPosition;
  let previousMove;
  let previousLine;
  let candidateLabel;
  let lineLabels;

  function show(element, text) {
    if (element.hidden !== !text) element.hidden = !text;
    if (element.textContent !== text) element.textContent = text;
  }

  return function render(position, update, active) {
    const move = active ? update?.currentMove : undefined;
    const line = update?.bestLine;
    const lineKey = line?.join(' ');
    const positionChanged = position !== previousPosition;
    if (move !== previousMove || positionChanged) {
      candidateLabel = position && move ? describeLine(position, [move])[0] : undefined;
    }
    if (lineKey !== previousLine || positionChanged) {
      lineLabels = position && line?.length ? describeLine(position, line) : [];
    }
    previousPosition = position;
    previousMove = move;
    previousLine = lineKey;

    const ordering = active && update?.searchPhase === 'preliminary';
    const candidateText = candidateLabel ? `Candidate · ${candidateLabel}` : ordering ? 'Ordering candidate moves' : '';
    const best = lineLabels?.length ? lineLabels.join(' › ') : '';
    const label = lineLabels?.length === 1 ? 'Best move' : 'Best line';
    show(candidate, candidateText);
    show(continuation, best ? `${label} ${active ? 'so far' : 'reported'} · ${best}` : '');
    const hidden = !candidateText && !best;
    if (root.hidden !== hidden) root.hidden = hidden;
  };
}
