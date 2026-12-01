import { applyMove, getOutcome, legalMoves, parseSfen } from './rules.mjs';

export class ShogiMatch {
  constructor(sfen, { capturesToHand = true, lines = [], retailRepetition = false } = {}) {
    this.start = sfen;
    this.lines = lines;
    this.positions = [parseSfen(sfen, { capturesToHand })];
    this.moves = [];
    this.#retailRepetition = retailRepetition;
  }

  #retailRepetition;

  get position() { return this.positions.at(-1); }

  get lastMove() { return this.moves.at(-1); }

  get continuations() {
    return this.lines.filter(line => this.moves.every((move, index) => line.moves[index] === move));
  }

  get routeMoves() {
    return [...new Set(this.continuations.map(line => line.moves[this.moves.length]).filter(Boolean))];
  }

  get outcome() {
    if (this.resigned) return { winner: 'b', reason: 'resignation' };
    if (!this.#retailRepetition) return getOutcome(this.position, this.positions);
    // Ranked starts have no preset ply offset. The retail controller checks
    // the 500-ply limit after Kiryu commits a move, before starting CPU search.
    const limit = this.positions[0].turn === 'b' ? 501 : 500;
    if (this.moves.length >= limit) return { winner: 'b', reason: 'move-limit' };
    return getOutcome(this.position);
  }

  get recordedResignation() {
    return this.continuations.some(line => line.moves.length === this.moves.length && line.end === 'resignation');
  }

  get legal() {
    if (this.#cachedPosition !== this.position) {
      this.#cachedPosition = this.position;
      this.#cachedMoves = legalMoves(this.position);
    }
    return this.#cachedMoves;
  }

  #cachedPosition;
  #cachedMoves;

  play(move) {
    this.positions.push(applyMove(this.position, move));
    this.moves.push(move);
  }

  forkAt(ply) {
    if (!Number.isInteger(ply) || ply < 0 || ply > this.moves.length) throw new RangeError('Invalid move index');
    const copy = new ShogiMatch(this.start, {
      capturesToHand: this.positions[0].capturesToHand, lines: this.lines, retailRepetition: this.#retailRepetition,
    });
    copy.positions = this.positions.slice(0, ply + 1);
    copy.moves = this.moves.slice(0, ply);
    copy.resigned = ply === this.moves.length && this.resigned;
    return copy;
  }

  resignCpu() { this.resigned = true; }

  back() {
    if (!this.moves.length) return;
    this.resigned = false;
    this.moves.pop();
    this.positions.pop();
  }

  undoTurn(side = 'b') {
    if (!this.positions.slice(0, -1).some(position => position.turn === side)) return;
    do this.back(); while (this.moves.length && this.position.turn !== side);
  }

  get canUndoTurn() {
    return this.positions.slice(0, -1).some(position => position.turn === 'b');
  }
}
