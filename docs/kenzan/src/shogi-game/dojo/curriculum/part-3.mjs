import { START_SFEN, applyMove, parseSfen, toSfen } from '../../rules.mjs';
import { arrow, attackLine, fileFocus, frame, position, puzzle, rankFocus, region, ring } from './positions.mjs';

const series = image => ({
  url: 'https://www.jti.co.jp/culture/shogi/guide/08/images/fig02_' + image + '.png',
});
const boatSource = {
  url: 'https://higashimikawashibu.jimdofree.com/%E5%88%9D%E5%BF%83%E8%80%85%E8%B2%A0%E3%81%91%E3%81%AA%E3%81%84%E6%88%A6%E3%81%84%E6%96%B9/',
};
const threat = move => ({ kind: 'threat', move });
const shape = squares => Object.entries(squares).map(([square, type]) => ({
  kind: 'ghost', square, type,
}));
const reply = move => ({ reply: move });
const check = (move, goal = { type: 'answer-check' }) => ({ reply: move, interrupt: goal });
const blockWithDrop = { type: 'answer-check', method: 'block', drop: true };

function startAfter(...moves) {
  return toSfen(moves.reduce(applyMove, parseSfen(START_SFEN)));
}

function build(id, start, squares, sample, { moves = 2, pieces, area, script = [], ...extra } = {}) {
  return puzzle(id, 'build', start, {
    type: 'shape', squares, withinLearnerMoves: moves, pieces, area: area ?? Object.keys(squares),
  }, sample, { script, ...extra });
}

const openingShape = { '7f': 'P', '2f': 'P' };
const exposedOpening = position({ '8h': 'B', '7g': 'P', '2h': 'R', '2g': 'P', '5b': 'r', '5e': 's', '8c': 'p', '7c': 'p' },
  { kings: { '5i': 'K', '9a': 'k' }, hand: 'G' });
const firstMoves = {
  id: '7.1', idea: [
    frame(START_SFEN, [arrow('7g7f'), ring('8h')]),
    frame(START_SFEN, [region(fileFocus('2')), arrow('2g2f'), ring('2h')]),
  ],
  try: build('ch7.first.both-lines', START_SFEN, openingShape, '7g7f', {
    pieces: ['P'], script: [reply('3c3d')], focus: ['7g', '2g'],
  }),
  drills: [
    build('ch7.first.bishop-first', startAfter('7g7f', '8c8d'), openingShape, '2g2f', { pieces: ['P'], moves: 1 }),
    build('ch7.first.rook-first', startAfter('2g2f', '3c3d'), openingShape, '7g7f', { pieces: ['P'], moves: 1 }),
    build('ch7.first.answer-check', exposedOpening, openingShape, '2g2f', {
        trap: true, moves: 3, pieces: ['P'], script: [check('5e4f'), reply('8c8d')],
        hints: [null, { focus: fileFocus('5') }, { arrow: '2g2f' }],
      }),
  ],
};

const silverShape = { '2h': 'R', '2f': 'S', '2d': 'P' };
const climbingStart = position({ '2h': 'R', '2e': 'P', '3g': 'S', '8c': 'p', '4c': 'p' }, { kings: { '6h': 'K', '9a': 'k' } });
const silverCapture = position({ '2h': 'R', '3f': 'S', '2e': 'p' }, { kings: { '6h': 'K', '9a': 'k' } });
const climbing = {
  id: '7.2', source: series(2),
  idea: [
    frame(climbingStart, [region(fileFocus('2')), ring('2h'), arrow('2e2d')]),
    frame(climbingStart, [arrow('3g2f'), ...shape(silverShape)]),
    frame(silverCapture, [arrow('3f2e'), ring('2h')]),
  ],
  try: build('ch7.silver.two-orders', climbingStart, silverShape, '3g2f', { pieces: ['P', 'S'], script: [reply('8c8d')] }),
  drills: [
    build('ch7.silver.from-fourth', position({ '2h': 'R', '2d': 'P', '4h': 'S', '8c': 'p' }, { kings: { '6h': 'K', '9a': 'k' } }),
      silverShape, '4h3g',
      { pieces: ['S'], area: ['3g', '2f'], script: [reply('8c8d')] }),
    puzzle('ch7.silver.take-with-support', 'solve', silverCapture, { type: 'win-material', atLeast: 'P', withinLearnerMoves: 1, first: { type: 'piece-on', square: '2e', piece: 'S' } },
      '3f2e', {
        marks: { idle: [ring('2h'), ring('2e')] },
      }),
    build('ch7.silver.blocked-by-pawn', position({ '2h': 'R', '2f': 'P', '3g': 'S', '8c': 'p' }, { kings: { '6h': 'K', '9a': 'k' } }),
      { '2h': 'R', '2f': 'S', '2e': 'P' }, '2f2e',
      { trap: true, pieces: ['P', 'S'], script: [reply('8c8d')] }),
    build('ch7.silver.from-start', START_SFEN, { '2e': 'P', '2f': 'S' }, '2g2f', {
      moves: 6, pieces: ['P', 'S'], area: ['2e', '2f', '2g', '3h'],
      script: ['8c8d', '8d8e', '4a3b', '3c3d', '5a4b'].map(reply),
      hints: [null, { focus: ['2g', '3i'] }, { arrow: '2g2f' }],
    }),
  ],
};

const rangingShape = { '6h': 'R', '6f': 'P' };
const rangingStart = position({ '2h': 'R', '6g': 'P', '8h': 'B', '8c': 'p', '4c': 'p' }, { kings: { '5i': 'K', '9a': 'k' } });
const ranging = {
  id: '7.3', source: series(5),
  idea: [
    frame(rangingStart, [arrow('2h6h')]),
    frame(rangingStart, [region(fileFocus('6')), ring('6h'), ...shape(rangingShape)]),
  ],
  try: build('ch7.ranging.place-rook', rangingStart, rangingShape, '2h6h', { pieces: ['R', 'P'], script: [reply('8c8d')] }),
  drills: [
    build('ch7.ranging.join-pawn', position({ '2h': 'R', '6f': 'P', '7g': 'P' }, { kings: { '5i': 'K', '9a': 'k' } }),
      rangingShape, '2h6h', { pieces: ['R'], moves: 1 }),
    build('ch7.ranging.king-side', position({ '2h': 'R', '6f': 'P', '8c': 'p' }, { kings: { '5i': 'K', '9a': 'k' } }),
      { ...rangingShape, '4h': 'K' }, '2h6h', { pieces: ['R', 'K'], script: [reply('8c8d')] }),
    build('ch7.ranging.clear-the-corridor', position({ '2h': 'R', '4h': 'B', '6f': 'P', '8c': 'p', '7c': 'p' }, { kings: { '5i': 'K', '9a': 'k' } }),
      { ...rangingShape, '3g': 'B' }, '4h3g', { trap: true, pieces: ['R', 'B'], script: [reply('8c8d')] }),
    build('ch7.ranging.from-start', START_SFEN, { ...rangingShape, '7f': 'P' }, '7g7f', {
      moves: 4, pieces: ['P', 'R'], script: ['3c3d', '8c8d', '8d8e'].map(reply),
      hints: [null, { focus: ['7g', '6g'] }, { arrow: '7g7f' }],
    }),
  ],
};


function defend(id, start, sample, goal = {}, extra = {}) {
  return puzzle(id, 'defend', start, { type: 'answer-check', ...goal }, sample, extra);
}

const exposed = position({ '5c': 'r', '6i': 'G', '7i': 'S' }, { kings: { '5i': 'K', '1a': 'k' } });
const sheltered = position({ '5c': 'r', '6h': 'G', '7i': 'S' }, { kings: { '8i': 'K', '1a': 'k' } });
const castleWhy = {
  id: '8.1', idea: [
    frame(exposed, [attackLine('5c5i'), ring('5i')]),
    frame(sheltered, [ring('8i'), ring('7i'), ring('6h')]),
  ],
  try: defend('ch8.shelter.central-rook', exposed, '6i5h'),
  drills: [
    defend('ch8.shelter.diagonal', position({ '8e': 'b', '5i': 'G' }, { kings: { '4i': 'K', '1a': 'k' } }),
      '4i4h', { method: 'king' }),
    defend('ch8.shelter.lance', position({ '5c': 'R', '5d': 'l', '4f': '+b', '6i': 'G' }, { kings: { '5i': 'K', '1a': 'k' }, hand: 'S' }),
      'S*5h', blockWithDrop),
    defend('ch8.shelter.two-checks', position({ '5d': 'r', '6h': 's', '4g': 'G' }, { kings: { '5i': 'K', '1a': 'k' } }),
      '5i4h', {}, {
        trap: true, focus: ['5i', '4i', '6h', '4h'], marks: { idle: [threat('5d5i'), threat('6h5i')] },
      }),
  ],
};

const minoShape = { '2h': 'K', '3h': 'S', '4i': 'G', '5h': 'G' };
const minoStart = position({ '6h': 'R', '3h': 'S', '4i': 'G', '6i': 'G', '9c': 'p', '8c': 'p' }, { kings: { '3i': 'K', '9a': 'k' } });
const mino = {
  id: '8.2', source: series(8),
  idea: [
    frame(minoStart, [arrow('3i2h'), ...shape(minoShape)]),
    frame(minoStart, [ring('3h'), arrow('6i5h')]),
  ],
  try: build('ch8.mino.king-and-gold', minoStart, minoShape, '3i2h', { pieces: ['K', 'G'], script: [reply('9c9d')] }),
  drills: [
    build('ch8.mino.silver-gap', position({ '6h': 'R', '3i': 'S', '4i': 'G', '5h': 'G', '9c': 'p', '8c': 'p' }, { kings: { '4h': 'K', '9a': 'k' } }),
      minoShape, '3i3h', {
        moves: 3, pieces: ['K', 'S'], area: ['3i', '3h', '2h'], script: [reply('9c9d'), reply('8c8d')],
      }),
    build('ch8.mino.reassemble', position({ '6h': 'R', '2i': 'S', '4i': 'G', '6i': 'G', '9c': 'p', '8c': 'p' }, { kings: { '3g': 'K', '9a': 'k' } }),
      minoShape, '3g2h', {
        moves: 3, pieces: ['K', 'G', 'S'], script: [reply('9c9d'), reply('8c8d')], focus: Object.keys(minoShape),
      }),
    build('ch8.mino.side-check', position({ '6h': 'R', '3h': 'S', '4h': 'G', '6i': 'G', '2a': 'r', '2e': 's', '9c': 'p' },
      { kings: { '2h': 'K', '9a': 'k' }, hand: 'P' }),
      minoShape, '6i5h', {
        trap: true, moves: 3, pieces: ['G'], script: [check('2e3f', blockWithDrop), reply('9c9d')],
        focus: ['6i', '5h'],
      }),
    build('ch8.mino.from-start', startAfter('7g7f', '3c3d', '6g6f', '8c8d', '2h6h', '8d8e'),
      minoShape, '5i4h', {
        moves: 6, pieces: ['K', 'S', 'G'], area: [...Object.keys(minoShape), '4h'],
        script: ['5a4b', '4a3b', '7a7b', '6a5b', '1c1d'].map(reply),
        hints: [null, { focus: ['5i', ...Object.keys(minoShape)] }, { arrow: '5i4h' }],
      }),
  ],
};

const boatShape = { '7h': 'K', '7i': 'S', '6i': 'G', '5h': 'G' };
const boatStart = position({ '7i': 'S', '6i': 'G', '4i': 'G', '2h': 'R', '1c': 'p' }, { kings: { '6h': 'K', '1a': 'k' } });
const boat = {
  id: '8.3', source: boatSource,
  idea: [
    frame(boatStart, [arrow('6h7h'), ring('2h')]),
    frame(boatStart, [region(rankFocus('i')), arrow('4i5h'), ...shape(boatShape)]),
  ],
  try: build('ch8.boat.king-and-gold', boatStart, boatShape, '6h7h', { pieces: ['K', 'G'], script: [reply('1c1d')] }),
  drills: [
    build('ch8.boat.king-walk', position({ '7i': 'S', '6i': 'G', '5h': 'G', '1c': 'p' }, { kings: { '5i': 'K', '1a': 'k' } }),
      boatShape, '5i6h', { pieces: ['K'], area: ['6h', '7h'], script: [reply('1c1d')] }),
    build('ch8.boat.guards-first', position({ '8h': 'S', '6i': 'G', '4i': 'G', '1c': 'p' }, { kings: { '7h': 'K', '1a': 'k' } }),
      boatShape, '8h7i', { pieces: ['G', 'S'], script: [reply('1c1d')] }),
    build('ch8.boat.file-check', position({ '8h': 'S', '6i': 'G', '4i': 'G', '7a': 'r', '7e': 's', '1c': 'p' },
      { kings: { '7h': 'K', '1a': 'k' }, hand: 'P' }),
      boatShape, '8h7i', {
        trap: true, moves: 3, pieces: ['G', 'S'], script: [check('7e6d', blockWithDrop), reply('1c1d')],
        focus: ['8h', '7i'],
      }),
    build('ch8.boat.from-start', startAfter('7g7f', '3c3d', '2g2f', '8c8d'),
      boatShape, '5i6h', {
        moves: 4, pieces: ['K', 'S', 'G'], area: [...Object.keys(boatShape), '6h'],
        script: ['8d8e', '4a3b', '7a7b'].map(reply),
        hints: [null, { focus: ['5i', ...Object.keys(boatShape)] }, { arrow: '5i6h' }],
      }),
  ],
};

const yaguraShape = { '8h': 'K', '7g': 'S', '7h': 'G', '6g': 'G' };
const yaguraStart = position({ '7g': 'S', '7h': 'G', '5h': 'G', '1c': 'p' }, { kings: { '8i': 'K', '1a': 'k' } });
const yagura = {
  id: '8.4', source: series(7),
  idea: [
    frame(yaguraStart, [...shape(yaguraShape), arrow('5h6g')]),
    frame(yaguraStart, [arrow('8i8h'), ring('7g')]),
  ],
  try: build('ch8.yagura.king-and-gold', yaguraStart, yaguraShape, '5h6g', { pieces: ['K', 'G'], script: [reply('1c1d')] }),
  drills: [
    build('ch8.yagura.make-space', position({ '7g': 'S', '6i': 'G', '6g': 'G', '1c': 'p' }, { kings: { '7h': 'K', '1a': 'k' } }),
      yaguraShape, '7h8h', { pieces: ['K', 'G'], script: [reply('1c1d')] }),
    build('ch8.yagura.guards-forward', position({ '6h': 'S', '7i': 'G', '6g': 'G', '1c': 'p' }, { kings: { '8h': 'K', '1a': 'k' } }),
      yaguraShape, '6h7g', { pieces: ['S', 'G'], script: [reply('1c1d')] }),
    build('ch8.yagura.bishop-in-the-seat', position({ '8h': 'B', '7g': 'S', '7h': 'G', '5h': 'G', '1c': 'p', '2c': 'p' },
      { kings: { '8i': 'K', '1a': 'k' } }),
      { ...yaguraShape, '7i': 'B' }, '8h7i', { trap: true, moves: 3, pieces: ['B', 'K', 'G'], script: [reply('1c1d'), reply('2c2d')] }),
  ],
};

function pawnExchange(id, start, sample, extra = {}) {
  return puzzle(id, 'solve', start, {
    type: 'win-material', atLeast: 'P', withinLearnerMoves: 2,
    first: { type: 'piece-on', square: sample.slice(2, 4), piece: 'P' },
  }, sample, extra);
}

const edgeStart = position({ '1a': 'l', '3b': 'g', '3a': 's', '1d': 'p', '1e': 'P', '1h': 'R' },
  { kings: { '9i': 'K', '2b': 'k' } });
const edgeAttack = {
  id: '9.1', idea: [
    frame(edgeStart, [ring('2b'), ring('1d')]),
    frame(edgeStart, [arrow('1e1d'), ring('1h')]),
  ],
  try: pawnExchange('ch9.edge.rook-behind', edgeStart, '1e1d'),
  drills: [
    puzzle('ch9.edge.lance-first', 'solve', position({ '1a': 'l', '3b': 'g', '1c': 'p', '1e': 'L', '1i': 'R' },
      { kings: { '9i': 'K', '3a': 'k' } }),
      { type: 'win-material', atLeast: 'P', withinLearnerMoves: 2, first: { type: 'piece-on', piece: 'L', square: '1c' } },
      '1e1c'),
    pawnExchange('ch9.edge.other-wing', position({ '9a': 'r', '7b': 'g', '7a': 's', '9d': 'p', '9e': 'P', '9h': 'R' },
      { kings: { '1i': 'K', '8b': 'k' } }),
      '9e9d'),
    pawnExchange('ch9.edge.covered-edge', position({ '3b': 'b', '1d': 'p', '1e': 'P', '2f': 'G', '9d': 'p', '9e': 'P', '9i': 'R' },
      { kings: { '5i': 'K', '8a': 'k' } }),
      '9e9d',
      {
        trap: true, refutations: { '1e1d': { reply: '3b1d' } },
      }),
  ],
};

const headStart = position({ '5d': 'g', '5f': 'G', '6c': 's' }, { hand: 'P' });
function strike(id, start, target, sample, extra = {}) {
  return puzzle(id, 'solve', start, {
    type: 'attack', piece: 'P', targets: [target], drop: sample[1] === '*', safe: true,
  }, sample, { marks: { idle: [ring(target)] }, ...extra });
}
const headAttack = {
  id: '9.2', idea: [
    frame(headStart, [ring('5d'), ring('5e')]),
    frame(headStart, [arrow('P*5e'), ring('5f')]),
  ],
  try: strike('ch9.head.gold', headStart, '5d', 'P*5e'),
  drills: [
    strike('ch9.head.silver', position({ '7d': 's', '7i': 'R', '6c': 'g' }, { hand: 'P' }),
      '7d', 'P*7e'),
    strike('ch9.head.pawn-already-there', position({ '3d': 'g', '3f': 'P', '3i': 'R', '2c': 's' }, { kings: { '9i': 'K', '2a': 'k' } }),
      '3d', '3f3e'),
    strike('ch9.head.unsupported', position({ '6d': 'g', '6f': 'G', '4d': 's' }, { hand: 'P' }),
      '6d', 'P*6e', {
        trap: true, refutations: { 'P*4e': { reply: '4d4e' } },
      }),
  ],
};

const exchangeStart = position({ '5h': 'R', '5e': 'P', '5d': 'p', '6c': 'g' });
const filesAttack = {
  id: '9.3', idea: [
    frame(exchangeStart, [ring('5h'), arrow('5e5d')]),
    frame(exchangeStart, [region(fileFocus('5')), threat('6c5d'), arrow('5h5d')]),
  ],
  try: pawnExchange('ch9.file.central-trade', exchangeStart, '5e5d'),
  drills: [
    pawnExchange('ch9.file.knight-recapture', position({ '7h': 'R', '7e': 'P', '7d': 'p', '8b': 'n' }),
      '7e7d'),
    puzzle('ch9.file.rook-joins', 'solve', position({ '3h': 'R', '3d': 'g', '5e': 'P' }),
      { type: 'win-material', atLeast: 'G', withinLearnerMoves: 1, first: { type: 'piece-on', piece: 'R', square: '3d' } },
      '3h3d'),
    pawnExchange('ch9.file.opponent-rook', position({ '5e': '+P', '5d': 'p', '5b': 'r', '4c': 'g', '3f': 'B',
      '7h': 'R', '7e': 'P', '7d': 'p' }, { kings: { '9i': 'K', '7b': 'k' } }),
      '7e7d',
      {
        trap: true, refutations: { '5e5d': { reply: '4c5d' } },
      }),
  ],
};

export const partThree = {
  id: 'three', chapters: [
    { id: '7', skills: [firstMoves, climbing, ranging] },
    { id: '8', skills: [castleWhy, mino, boat, yagura] },
    { id: '9', skills: [edgeAttack, headAttack, filesAttack] },
  ],
};

