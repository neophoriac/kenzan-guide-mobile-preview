import { arrow, attackLine, collect, cross, dot, fileFocus, frame, position, promotionZone, puzzle, questionTap, rankFocus, region, ring, tap } from './positions.mjs';

const empty = position();
const gold = position({ '5e': 'G' });
const knight = position({ '5f': 'N', '5e': 'P', '6e': 'P', '4e': 'P' });
const sliding = position({ '5f': 'R', '7d': 'P' });

const squares = {
  id: '1.1', idea: [
    frame(empty, [region(fileFocus('6'))]),
    frame(empty, [region(rankFocus('f'))]),
    frame(empty, [region([...new Set([...fileFocus('6'), ...rankFocus('f')])]), ring('6f')]),
  ],
  try: tap('ch1.squares.center', empty, ['5e']),
  drills: [
    tap('ch1.squares.high', position({ '8g': 'P' }), ['7b']),
    tap('ch1.squares.bottom', position({ '8f': 'P' }), ['3i']),
    tap('ch1.squares.swap', position({ '8c': 'P', '3h': 'P' }), ['3h'], {
      trap: true,
    }),
  ],
};

const generals = {
  id: '1.2', idea: [
    frame(position({}, { kings: { '5e': 'K', '1a': 'k' } }), [ring('5e'), ...['6d', '5d', '4d', '6e', '4e', '6f', '5f', '4f'].map(dot)]),
    frame(gold, [ring('5e'), ...['6d', '5d', '4d', '6e', '4e', '5f'].map(dot), cross('6f'), cross('4f')]),
    frame(position({ '5e': 'S' }), [ring('5e'), ...['6d', '5d', '4d', '6f', '4f'].map(dot)]),
  ],
  try: collect('ch1.generals.gold-coins', gold, ['6d', '6e'], ['G'], {
    sample: '5e6d',
  }),
  drills: [
    collect('ch1.generals.king-coins', position({}, { kings: { '7f': 'K', '1a': 'k' } }), ['6e', '5f'], ['K'], {
      sample: '7f6e',
    }),
    tap('ch1.generals.silver-reach', position({ '3g': 'S' }), ['4f', '3f', '2f', '4h', '2h'], {
      from: '3g',
    }),
    tap('ch1.generals.gold-trap', position({ '7d': 'G' }), ['8c', '7c', '6c', '8d', '6d', '7e'], {
      from: '7d', trap: true,
    }),
  ],
};

const forward = {
  id: '1.3', idea: [
    frame(position({ '7f': 'P', '3g': 'L' }), [arrow('7f7e'), arrow('3g3d')]),
    frame(knight, [arrow('5f6d'), arrow('5f4d')]),
    frame(knight, [ring('5e'), arrow('5f4d')]),
  ],
  try: collect('ch1.forward.pawn-coins', position({ '5g': 'P' }), ['5f', '5e'], ['P'], {
    sample: '5g5f',
  }),
  drills: [
    collect('ch1.forward.lance-coins', position({ '8g': 'L' }), ['8e', '8d'], ['L'], {
      sample: '8g8e',
    }),
    tap('ch1.forward.knight-reach', position({ '4h': 'N' }), ['5f', '3f'], {
      from: '4h',
    }),
    tap('ch1.forward.knight-trap', position({ '5g': 'N', '6f': 'G', '5f': 'P', '4f': 'P', '6e': 'P' }), ['4e'], {
      from: '5g', trap: true,
    }),
  ],
};

const sliders = {
  id: '1.4', idea: [
    frame(sliding, [arrow('5f5b'), arrow('5f8f')]),
    frame(position({ '5f': 'B', '7d': 'P' }), [arrow('5f6e'), ring('7d'), cross('8c')]),
    frame(sliding, [arrow('5f7f'), arrow('7f7e'), { kind: 'coin', square: '7f' }, { kind: 'coin', square: '7e' }]),
  ],
  try: collect('ch1.sliders.rook-coins', position({ '5f': 'R' }), ['7f', '7d', '3d'], ['R'], {
    sample: '5f7f',
  }),
  drills: [
    collect('ch1.sliders.bishop-coins', position({ '5h': 'B' }), ['7f', '5d'], ['B'], {
      sample: '5h7f',
    }),
    collect('ch1.sliders.rook-par', position({ '3g': 'R' }), ['3e', '7e', '7g'], ['R'], {
      sample: '3g3e',
    }),
    collect('ch1.sliders.blocked-trap', position({ '6g': 'R', '6e': 'P' }), ['5g', '6d'], ['R'], {
      trap: true, sample: '6g5g',
    }),
  ],
};

const captureStart = position({ '6g': 'G', '5f': 'p' });
const capture = {
  id: '2.1', idea: [
    frame(captureStart, [arrow('6g5f')]),
    frame(position({ '5f': 'G' }, { hand: 'P' }), [ring('5f')]),
  ],
  try: collect('ch2.capture.pawn', captureStart, ['5f'], ['G'], {
    sample: '6g5f', captures: true,
  }),
  drills: [
    collect('ch2.capture.silver', position({ '7g': 'R', '7d': 's' }), ['7d'], ['R'], {
      sample: '7g7d', captures: true,
    }),
    collect('ch2.capture.knight', position({ '3h': 'B', '6e': 'n' }), ['6e'], ['B'], {
      sample: '3h6e', captures: true,
    }),
    collect('ch2.capture.promoted', position({ '4h': 'S', '3g': '+p' }), ['3g'], ['S'], {
      sample: '4h3g', captures: true, trap: true,
    }),
  ],
};

const unsafeStart = position({ '5g': 'G', '5c': 'r' });
function safeCoin(id, start, squares, sample, { piece = 'G', ...extra } = {}) {
  return collect(id, start, squares, [piece], {
    sample, safe: true, ...extra,
  });
}

const safe = {
  id: '2.2', idea: [
    frame(unsafeStart, [{ kind: 'threat', move: '5c5f' }, ring('5f')], { showAttacks: true }),
    frame(unsafeStart, [arrow('5g4f')], { showAttacks: true }),
  ],
  try: safeCoin('ch2.safe.rook', unsafeStart, ['3e'], '5g4f', {
    showAttacks: true, refutations: { '5g5f': { reply: '5c5f' } },
  }),
  drills: [
    safeCoin('ch2.safe.pawn', position({ '4g': 'G', '5e': 'p' }), ['5d'], '4g4f'),
    safeCoin('ch2.safe.bishop', position({ '5g': 'S', '6d': 'b' }), ['4e'], '5g5f',
      { piece: 'S' }),
    safeCoin('ch2.safe.guarded', position({ '8g': 'G', '7d': 's', '6e': 'p' }), ['7d', '6e'], '8g9f',
      {
        trap: true, captures: true, hints: [null, { focus: ['7d', '6e'] }, { arrow: '8g9f' }],
      }),
  ],
};

const promoteStart = position({ '5d': 'P' });
const promotion = {
  id: '2.3', idea: [
    frame(promoteStart, [region(promotionZone)]),
    frame(promoteStart, [region(promotionZone), arrow('5d5c+')]),
    frame(position({ '5b': 'P' }), [region(rankFocus('a')), arrow('5b5a+')]),
  ],
  try: puzzle('ch2.promote.enter', 'solve', promoteStart, { type: 'promote', from: '5d', to: '5c' }, '5d5c+'),
  drills: [
    puzzle('ch2.promote.keep', 'solve', position({ '6d': 'P' }), { type: 'promote', from: '6d', to: '6c', promote: false }, '6d6c'),
    questionTap('ch2.promote.pawn-forced', position({ '8b': 'P' }), ['8a'],
      { type: 'forced-promotion', from: '8b' }),
    questionTap('ch2.promote.lance-forced', position({ '7c': 'L' }), ['7a'],
      { type: 'forced-promotion', from: '7c' }),
    questionTap('ch2.promote.knight-forced', position({ '5d': 'N' }), ['6b', '4b'],
      { type: 'forced-promotion', from: '5d' }, {
        trap: true,
      }),
  ],
};

const promoted = {
  id: '2.4', idea: [
    frame(position({ '5e': '+P' }), [arrow('5e6d'), arrow('5e4e')]),
    frame(position({ '7f': '+R' }), [arrow('7f8e'), arrow('7f7d')]),
    frame(position({ '3f': '+B' }), [arrow('3f3e'), arrow('3f5d')]),
  ],
  try: collect('ch2.promoted.pawn', position({ '5e': '+P' }), ['6d', '6e'], ['P'], {
    sample: '5e6d',
  }),
  drills: [
    collect('ch2.promoted.rook', position({ '7f': '+R' }), ['8e', '8c'], ['R'], {
      sample: '7f8e',
    }),
    collect('ch2.promoted.bishop', position({ '3f': '+B' }), ['3e', '5c'], ['B'], {
      sample: '3f3e',
    }),
    collect('ch2.promoted.horse-trap', position({ '4f': '+B' }), ['4d', '3e'], ['B'], {
      trap: true, sample: '4f3e',
    }),
  ],
};

const dropsStart = position({}, { hand: 'G' });
function dropCollect(id, start, squares, piece, extra = {}) {
  return collect(id, start, squares, [piece], {
    sample: piece + '*' + squares[0], goal: { type: 'coins', squares, pieces: [piece], dropOnly: true }, ...extra,
  });
}

const drops = {
  id: '3.1', idea: [
    frame(dropsStart, [arrow('G*5e')]),
    frame(position({ '5e': 'G' }), [ring('5e')]),
  ],
  try: dropCollect('ch3.drop.gold', dropsStart, ['5e'], 'G'),
  drills: [
    dropCollect('ch3.drop.silvers', position({ '7e': 'P' }, { hand: '2S' }), ['6d', '4f'], 'S'),
    dropCollect('ch3.drop.pawns', position({ '3g': 'G' }, { hand: '2P' }), ['8f', '3d'], 'P'),
    dropCollect('ch3.drop.occupied', position({ '5d': 'p', '6e': 'G' }, { hand: 'R' }), ['5e'], 'R',
      {
        trap: true, marks: { idle: [cross('5d'), cross('6e')] },
      }),
  ],
};

const dropRuleStart = position({ '5g': 'P' }, { hand: 'P' });
function dropRule(id, start, piece, candidates, squares, extra = {}) {
  return questionTap(id, start, squares,
    { type: 'illegal-drop', piece, candidates }, {
      marks: { idle: candidates.map(dot) }, ...extra,
    });
}

const dropRules = {
  id: '3.2', idea: [
    frame(dropRuleStart, [region(fileFocus('5')), ring('5g'), cross('5e')]),
    frame(dropRuleStart, [region(rankFocus('a')), ring('3b'), cross('3a')]),
    frame(position({ '5g': '+P' }, { hand: 'P' }), [region(fileFocus('5')), ring('5g'), arrow('P*5e')]),
  ],
  try: dropRule('ch3.rules.pawn', dropRuleStart, 'P', ['6f', '5e', '2i', '3a', '6a'], ['5e', '3a', '6a']),
  drills: [
    dropRule('ch3.rules.knight', position({}, { hand: 'N' }), 'N', ['7a', '7b', '7c', '8f', '6d', '5b'], ['7a', '7b', '5b']),
    dropRule('ch3.rules.lance', position({}, { hand: 'L' }), 'L', ['4a', '4b', '7a', '9g', '5d', '3c'], ['4a', '7a']),
    dropRule('ch3.rules.promoted-pawn', position({ '5g': '+P', '6g': 'P' }, { hand: 'P' }), 'P',
      ['5f', '6f', '5a', '4f', '8b'], ['6f', '5a'], {
        trap: true,
      }),
  ],
};

const blockStart = position({ '5b': 'r' }, { kings: { '5i': 'K', '1a': 'k' }, hand: 'G' });
const goldAttack = position({ '5c': 'r' }, { hand: 'G' });
const dropTactics = {
  id: '3.3', idea: [
    frame(goldAttack, [arrow('G*4d'), ring('5c')]),
    frame(blockStart, [arrow('G*5h')]),
  ],
  try: puzzle('ch3.tactics.gold-attack', 'solve', goldAttack, { type: 'attack', piece: 'G', drop: true, targets: ['5c'], safe: true },
    'G*4d', { hints: [null, { focus: ['4d', '6d'] }, { arrow: 'G*4d' }] }),
  drills: [
    puzzle('ch3.tactics.bishop-check', 'solve', position({ '4e': 'p' }, { hand: 'B' }), { type: 'drop-check', piece: 'B', safe: true }, 'B*3c'),
    puzzle('ch3.tactics.lance-check', 'solve', position({ '1d': 'g' }, { hand: 'L' }), { type: 'drop-check', piece: 'L' }, 'L*1c'),
    puzzle('ch3.tactics.block-trap', 'solve', blockStart, { type: 'answer-check', method: 'block', drop: true }, 'G*5h', { trap: true }),
  ],
};

const checker = position({ '5g': 'r', '6h': 'G' }, { kings: { '5i': 'K', '1a': 'k' } });
const stepAway = position({ '8e': 'b' }, { kings: { '5h': 'K', '1a': 'k' } });
const stepIn = position({ '5b': 'r', '4h': 'G' }, { kings: { '5i': 'K', '1a': 'k' } });
const double = position({ '5c': 'r', '2f': 'b' }, { kings: { '5i': 'K', '1a': 'k' }, hand: 'G' });
const check = {
  id: '4.1', idea: [
    frame(checker, [attackLine('5g5i')], { showAttacks: true }),
    frame(checker, [arrow('6h5g')]),
    frame(stepAway, [arrow('5h5i')]),
    frame(stepIn, [arrow('4h5h')]),
  ],
  try: questionTap('ch4.check.checker', checker, ['5g'], { type: 'checkers' },
    { hideAttacks: true }),
  drills: [
    puzzle('ch4.check.capture', 'defend', position({ '6g': 'r', '7h': 'G' }, { kings: { '6i': 'K', '1a': 'k' } }),
      { type: 'answer-check', method: 'capture' }, '7h6g'),
    puzzle('ch4.check.move-king', 'defend', stepAway, { type: 'answer-check', method: 'king' }, '5h5i'),
    puzzle('ch4.check.block', 'defend', stepIn, { type: 'answer-check', method: 'block' }, '4h5h'),
    puzzle('ch4.check.any', 'defend', position({ '6f': 'b' }, { kings: { '3i': 'K', '1a': 'k' }, hand: 'S' }),
      { type: 'answer-check' }, 'S*4h', { focus: ['5g', '4h'] }),
    puzzle('ch4.check.double', 'defend', double, { type: 'answer-check' }, '5i4i',
      { trap: true, focus: ['5i', '6i', '4i', '6h'] }),
  ],
};

const goldMate = position({ '2c': 'G' }, { hand: 'G' });
const behindMate = position({ '2a': 'S', '3c': 'G', '1d': 'p', '2d': 'p' }, { kings: { '9i': 'K', '1c': 'k' }, hand: 'G' });
const dragonMate = position({ '2c': '+R', '3c': 'G' });
function mate(id, start, sample, extra = {}) {
  return puzzle(id, 'solve', start, { type: 'mate', plies: 1 }, sample, extra);
}
const oneMoveMate = {
  id: '4.2', idea: [
    frame(goldMate, [arrow('G*1b')]),
    frame(behindMate, [arrow('G*1b'), ring('2a')]),
    frame(dragonMate, [arrow('2c2b'), ring('1a')]),
  ],
  try: mate('ch4.mate.head', goldMate, 'G*1b'),
  drills: [
    mate('ch4.mate.behind', behindMate, 'G*1b'),
    mate('ch4.mate.dragon', dragonMate, '2c2b'),
    mate('ch4.mate.unsupported', position({ '3c': 'G' }, { hand: 'G' }), 'G*2b',
      {
        trap: true, refutations: { 'G*1b': { reply: '1a1b' } },
      }),
  ],
};

const pawnBan = position({ '2c': 'G', '3c': 'N' }, { hand: 'GP' });
const pawnCheck = position({ '2c': 'G' }, { hand: 'P' });
const pawnMove = position({ '2c': 'G', '3c': 'N', '1c': 'P' });
const pawnMate = {
  id: '4.3', idea: [
    frame(pawnBan, [cross('1b')]),
    frame(pawnCheck, [arrow('P*1b'), ring('2a')]),
    frame(pawnMove, [arrow('1c1b')]),
  ],
  try: mate('ch4.pawn-mate.gold-instead', pawnBan, 'G*1b', { forbid: [{ move: 'P*1b', reason: 'pawn-drop-mate' }] }),
  drills: [
    puzzle('ch4.pawn-mate.legal-check', 'solve', pawnCheck, { type: 'drop-check', piece: 'P' }, 'P*1b'),
    mate('ch4.pawn-mate.pawn-step', pawnMove, '1c1b'),
    mate('ch4.pawn-mate.rook-instead', position({ '2c': 'G', '3c': 'N', '3b': 'R' }, { hand: 'P' }), '3b1b',
      { trap: true, forbid: [{ move: 'P*1b', reason: 'pawn-drop-mate' }] }),
  ],
};

const firstGameStart = position({ '2c': 'G' }, { kings: { '8i': 'K', '1a': 'k' }, hand: 'G' });
function game(id, start, line, sample, extra = {}) {
  return puzzle(id, 'game', start, { type: 'finish' }, sample, { level: 1, line, ...extra });
}
const firstGame = {
  id: '4.4', idea: [
    frame(firstGameStart, [ring('8i'), ring('1a')]),
    frame(firstGameStart, [ring('2b')], { showAttacks: true }),
  ],
  try: game('ch4.game.gold', firstGameStart, ['8i8h', '1a2a', 'G*2b'], 'G*2b', { focus: ['1a', '2b'] }),
  drills: [
    game('ch4.game.dragon', position({ '8c': '+R', '7c': 'G', '1b': 'p' }, { kings: { '2i': 'K', '9a': 'k' } }),
      ['2i2h', '1b1c', '8c8b'], '8c8b', { focus: ['8c', '9a'] }),
    game('ch4.game.rook', position({ '3b': 'R', '2c': 'G', '9d': 'p', '7c': 'n', '5f': 'P', '2a': 'l' }),
      ['9i8h', '9d9e', '3b1b'], '3b1b', { focus: ['2c', '1a'] }),
    game('ch4.game.trap', position({ '2g': 'g', '3i': 'G', '8g': 'P' }, { kings: { '1i': 'K', '9a': 'k' }, hand: 'g' }),
      ['8g8f', 'G*1h'], '3i2h', {
        trap: true, focus: ['1i', '1h'], openingMate: 'G*1h',
        openingMates: {
          '3i2h': [],
          '3i2i': [],
          '8g8f': ['G*1h'],
          '3i3h': ['G*1h'],
          '1i2i': ['G*1h'],
          '3i4h': ['G*1h', 'G*2h'],
          '3i4i': ['G*1h', 'G*2h'],
        },
      }),
  ],
};

export const partOne = {
  id: 'one', chapters: [
    { id: '1', skills: [squares, generals, forward, sliders] },
    { id: '2', skills: [capture, safe, promotion, promoted] },
    { id: '3', skills: [drops, dropRules, dropTactics] },
    { id: '4', skills: [check, oneMoveMate, pawnMate, firstGame] },
  ],
};
