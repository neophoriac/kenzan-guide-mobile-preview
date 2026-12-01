// The replay borrows the attempt's recorded positions. Playing a timeline
// step never reapplies a move to the exercise or changes its credit.
export function createCourseHistoryCursor(attempt) {
  const { moves, history } = attempt;
  let ply = moves.length;
  return {
    get ply() { return ply; },
    get moves() { return moves.slice(0, ply); },
    get positions() { return history.slice(0, ply + 1); },
    get position() { return history[ply]; },
    get lastMove() { return moves[ply - 1]; },
    back() { ply--; },
    play() { ply++; },
  };
}
