// A game against a ranked opponent from Prepare for an opponent. This module owns the
// opponent engine for one game: the original Kenzan CPU with the opponent's preset, or the
// practice engine as a labeled stand-in when the original CPU cannot run in this browser.
// A game the stand-in played any part of never counts as beating the opponent.
// `seed` is the route's recorded seed. The CPU's search clock can still change a reply, so some routes
// branch in live play (Library design §7.1).
// `onStandIn` tells the owner when the practice engine takes over, so it can say so at once.
export function createLadderMatch({ opponent, seed = 0, createKenzanEngine, supportsKenzan, createPracticeEngine, onStandIn = () => {} }) {
  let kenzan;
  let practice;
  let standIn = false;

  async function original(match, signal) {
    if (standIn || !supportsKenzan?.()) return undefined;
    try {
      kenzan ??= createKenzanEngine();
      const move = await kenzan.chooseMove({
        position: match.position, start: match.start, moves: match.moves, history: match.positions,
        opponent, seed, signal,
      });
      return { move };
    } catch (error) {
      signal.throwIfAborted();
      kenzan?.dispose();
      kenzan = undefined;
      return undefined;
    }
  }

  return {
    get standIn() { return standIn; },
    // Resolves to a move, or null when the original CPU resigns or concedes a repetition.
    async chooseMove(match, signal) {
      const reply = await original(match, signal);
      if (reply) return reply.move;
      signal.throwIfAborted();
      if (!standIn) {
        standIn = true;
        onStandIn();
      }
      practice ??= createPracticeEngine();
      return practice.chooseMove({ position: match.position, start: match.start, moves: match.moves,
        history: match.positions, level: 4, seed: 12, signal });
    },
    dispose() {
      kenzan?.dispose();
      practice?.dispose();
      kenzan = practice = undefined;
    },
  };
}
