import routes from '../../../../data/shogi/routes.json' with { type: 'json' };
import { arrow, cross, fileFocus, frame, position, puzzle, region, ring } from './positions.mjs';

function challenge(number, side = 'b') {
  const entry = routes.challenges.find(entry => Number(entry.id.slice(-2)) === number);
  return { entry, start: entry.starts.find(({ sfen }) => sfen.split(' ')[1] === side) ?? entry.starts[0] };
}

function routePuzzle(id, number, side, kind, goal, sample, extra = {}) {
  const { entry, start } = challenge(number, side);
  return puzzle(id, kind, start.sfen, goal, sample, {
    fixedStart: true, challengeId: entry.id, rules: { capturesToHand: entry.capturesToHand }, ...extra,
  });
}

// Chapter 12 games play the original Kenzan CPU with the game's own preset for that challenge or opponent.
function kenzanCpu({ id, name, rank, profile }) {
  return { id, name, ...(rank ? { rank } : {}), profile };
}

function holdSquare(piece, square) {
  return { type: 'piece-on', piece, square };
}

const captureStart = position({ '5e': 'p', '5f': 'G' });
const compareCapture = (id, capturesToHand, piece, extra = {}) => puzzle(id, 'solve', captureStart, { ...holdSquare(piece, '5d'), withinLearnerMoves: 2, first: holdSquare('G', '5e') }, '5f5e', {
    rules: { capturesToHand }, marks: { idle: [ring('5e'), ring('5d')] }, ...extra,
  });
const noHandsRoute = challenge(4);
const noHandsProof = noHandsRoute.start.lines.find(line => line.end === 'checkmate').moves;
const noHands = {
  id: '12.1', challengeId: noHandsRoute.entry.id,
  idea: [
    frame(captureStart, [arrow('5f5e')]),
    frame(position({ '5e': 'G' }, { hand: 'P' }), [arrow('P*5d')]),
    frame(position({ '5e': 'G' }), [arrow('5e5d')]),
    frame(noHandsRoute.start.sfen, [ring('8h'), ring('2h')]),
  ],
  try: compareCapture('ch12.no-hand.standard', true, 'P'),
  drills: [
    compareCapture('ch12.no-hand.compare', false, 'G', { trap: true }),
    // Both recorded wins from this start open on the left (7g7f or 8g8f), so the lesson teaches 7g7f.
    routePuzzle('ch12.no-hand.prepare', 4, 'b', 'solve', holdSquare('P', '7f'), '7g7f'),
    routePuzzle('ch12.no-hand.game', 4, 'b', 'game', { type: 'finish' }, noHandsProof[0], { level: 1, line: noHandsProof, focus: ['7g'], cpu: kenzanCpu(challenge(4).entry) }),
  ],
};

const army = {
  id: '12.2', challengeId: 'challenge-02',
  idea: [
    frame(challenge(2).start.sfen, [ring('5i'), arrow('G*5h')]),
    frame(challenge(6).start.sfen, [ring('9a'), arrow('G*5h')]),
    frame(challenge(7).start.sfen, [arrow('R*5e')]),
    frame(challenge(11).start.sfen, [arrow('P*4h'), ring('6h')]),
  ],
  try: routePuzzle('ch12.army.guard-king', 2, 'b', 'solve', holdSquare('G', '5h'), 'G*5h'),
  drills: [
    routePuzzle('ch12.army.corner', 6, 'b', 'build', { type: 'shape', squares: { '5h': 'G', '3e': 'R' }, withinLearnerMoves: 2, pieces: ['G', 'R'], area: ['5h', '3e'] },
      'G*5h', { script: [{ reply: '9d9e' }], focus: ['5h', '3e'] }),
    routePuzzle('ch12.army.rook-check', 7, 'b', 'solve', { type: 'drop-check', piece: 'R' }, 'R*5e'),
    routePuzzle('ch12.army.pawn-screen', 11, 'b', 'build', { type: 'shape', squares: { '4h': 'P', '6h': 'P' }, withinLearnerMoves: 2, pieces: ['P'], area: ['4h', '6h'] },
      'P*4h', {
        trap: true, script: [{ reply: 'G*3c' }], focus: ['4h', '6h'],
      }),
  ],
};

const unevenStart = challenge(1, 'w').start;
const unevenProof = unevenStart.lines.find(line => line.end === 'checkmate').moves;
const uneven = {
  id: '12.3', challengeId: 'challenge-09',
  idea: [
    frame(challenge(1, 'w').start.sfen, [{ kind: 'opponent-move', move: '3c3d' }]),
    frame(challenge(3).start.sfen, [ring('5c'), ring('5g')]),
    frame(challenge(5).start.sfen, [region([...fileFocus('2'), ...fileFocus('7')]), ring('2g'), ring('7g')]),
    frame(challenge(8, 'w').start.sfen, [ring('8c'), ring('3c')]),
    frame(challenge(9).start.sfen, [ring('8h'), ring('2h')]),
  ],
  try: routePuzzle('ch12.uneven.pawn-army', 1, 'w', 'game', { type: 'finish' }, unevenProof[1], { learner: 'b', level: 1, line: unevenProof, cpu: kenzanCpu(challenge(1).entry) }),
  drills: [
    routePuzzle('ch12.uneven.equal-pawns', 3, 'b', 'solve', holdSquare('P', '5f'), '5g5f'),
    routePuzzle('ch12.uneven.reserve-pawn', 5, 'b', 'solve', { type: 'attack', piece: 'P', drop: true, targets: ['2c'] }, 'P*2d'),
    routePuzzle('ch12.uneven.cpu-reserve', 8, 'w', 'solve', { type: 'attack', piece: 'P', drop: true, targets: ['8g'] }, 'P*8f'),
    routePuzzle('ch12.uneven.blocked-major', 9, 'b', 'solve', holdSquare('P', '7f'), '7g7f', {
        trap: true, marks: { idle: [ring('8h'), cross('7g')] },
      }),
    routePuzzle('ch12.uneven.knights-in-hand', 10, 'b', 'solve', { type: 'fork', piece: 'N', drop: true, targets: ['4c', '6c'] }, 'N*5e'),
  ],
};

const firstOpponent = routes.opponents[0];
const firstStart = firstOpponent.starts.find(({ sfen }) => sfen.split(' ')[1] === 'b');
const secondStart = firstOpponent.starts.find(({ sfen }) => sfen.split(' ')[1] === 'w');
// The ladder games climb: Nukesaku (10th Kyu), Shinemon (6th Kyu), Gonzaemon (4th Kyu). Each sample
// line is a recorded checkmate against that opponent from the standard start, with you moving first.
function ladderOpponent(id) {
  const opponent = routes.opponents.find(entry => entry.id === id);
  const start = opponent.starts.find(({ sfen }) => sfen.split(' ')[1] === 'b');
  return { cpu: kenzanCpu(opponent), proof: start.lines.find(line => line.end === 'checkmate').moves };
}
const ladder = ['ranked-00', 'ranked-08', 'ranked-12'].map(ladderOpponent);
const danger = position({ '7h': 'G', '8g': 'g' }, { hand: 'g' });

function ladderGame(id, start, level, line, focus, sample, extra = {}) {
  return puzzle(id, 'game', start, { type: 'finish' }, sample, {
    level, line, hints: [null, { focus }, { arrow: sample }], ...extra,
  });
}

// The level only applies if the original CPU cannot run in this browser.
function ladderOpponentGame(id, { cpu, proof }, level, focus, sample, extra = {}) {
  return ladderGame(id, firstStart.sfen, level, proof, focus, sample, { cpu, ...extra });
}

const ranked = {
  id: '12.4', rankedId: firstOpponent.id,
  idea: [
    frame(firstStart.sfen, []),
    frame(secondStart.sfen, []),
    frame(firstStart.sfen, []),
  ],
  try: ladderOpponentGame('ch12.ladder.first-game', ladder[0], 2, ['7g', '2g'], '7g7f', { showAttacks: true }),
  drills: [
    ladderOpponentGame('ch12.ladder.second-game', ladder[1], 3, ['8h', '7g'], '7g7f'),
    ladderOpponentGame('ch12.ladder.third-game', ladder[2], 4, ['8h', '7g'], '7g7f'),
    ladderGame('ch12.ladder.danger-first', danger, 2, ['7h7g', 'G*9h'], ['9i', '9h'], '7h8h', { trap: true }),
  ],
};

export const partFive = {
  id: 'five', chapters: [{ id: '12', skills: [noHands, army, uneven, ranked] }],
};
