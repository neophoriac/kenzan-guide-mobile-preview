export function animateDojoTimelineStep(board, match, move, reverse, duration, render) {
  const side = reverse ? match.positions.at(-2).turn : match.position.turn;
  const origin = reverse ? board.beforeRewind(move) : board.before(move, side);
  if (reverse) match.back();
  else match.play(move);
  render();
  return reverse ? board.rewind(move, side, origin, duration) : board.animate(move, origin, true, duration);
}

