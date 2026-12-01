import { arrow, cross, frame, position, promotionZone, puzzle, questionTap, region, ring } from './positions.mjs';

const badge = (square, attackers, defenders) => ({
  kind: 'badge', square, attackers, defenders,
});
const threat = move => ({ kind: 'threat', move });

function chooseCapture(id, start, choices, answer, { focus, ...extra } = {}) {
  const selected = choices.find(choice => choice.id === answer);
  return {
    id, kind: 'choose', start, choices: choices.map(({ id, line }) => ({ id, line })),
    goal: { type: 'choice', answer, verify: { type: 'best-capture', moves: Object.fromEntries(choices.map(choice => [choice.id, choice.move])) } },
    hints: [null, { focus: focus ?? choices.map(choice => choice.move.slice(2, 4)) }, { arrow: selected.move }],
    marks: { idle: choices.map(choice => ring(choice.move.slice(2, 4))) }, ...extra,
  };
}

function exchangeChoice(id, start, move, answer, count, extra = {}) {
  const square = move.slice(2, 4);
  return {
    id, kind: 'choose', start, choices: [{ id: 'gain' }, { id: 'loss' }],
    goal: { type: 'choice', answer, verify: { type: 'exchange', move, profitable: 'gain', unprofitable: 'loss' } },
    hints: [null, { focus: [square] }, { arrow: move }],
    marks: { idle: [arrow(move), badge(square, ...count)] }, ...extra,
  };
}

const rookChoices = position({ '5g': 'R', '5e': 'p', '2g': 'r' });
const bait = position({ '5g': 'R', '5f': 'b', '6e': 'g', '2g': 'p' });
const values = {
  id: '5.1', idea: [
    frame(rookChoices, [arrow('5g2g'), ring('5e')]),
    frame(bait, [arrow('5g5f'), threat('6e5f')]),
  ],
  try: chooseCapture('ch5.values.rook-or-pawn', rookChoices, [
    { id: 'pawn', move: '5g5e' }, { id: 'rook', move: '5g2g' },
  ], 'rook'),
  drills: [
    chooseCapture('ch5.values.gold-or-knight', position({ '5f': 'B', '2c': 'g', '7d': 'n' }), [
      { id: 'knight', move: '5f7d' }, { id: 'gold', move: '5f2c' },
    ], 'gold'),
    chooseCapture('ch5.values.bishop-or-silver', position({ '5g': 'G', '6f': 'b', '4f': 's' }, { kings: { '9h': 'K', '1a': 'k' } }), [
      { id: 'bishop', move: '5g6f' }, { id: 'silver', move: '5g4f' },
    ], 'bishop'),
    chooseCapture('ch5.values.defended-bishop', bait, [
      { id: 'bishop', move: '5g5f' }, { id: 'pawn', move: '5g2g' },
    ], 'pawn', { trap: true, focus: ['5f', '6e'] }),
  ],
};

const costlyCapture = position({ '5g': 'G', '5f': 'p', '6e': 's' });
const usefulCapture = position({ '5g': 'P', '5f': 'b', '6e': 'g' });
const pinnedDefender = position({ '5i': 'R', '5d': 'g', '4e': 'p', '4f': 'P' }, { kings: { '9i': 'K', '5a': 'k' } });
const counts = {
  id: '5.2', idea: [
    frame(costlyCapture, [badge('5f', 1, 1), arrow('5g5f'), threat('6e5f')]),
    frame(usefulCapture, [badge('5f', 1, 1), arrow('5g5f'), threat('6e5f')]),
    frame(pinnedDefender, [badge('4e', 1, 1), ring('5d'), cross('4e')]),
  ],
  try: exchangeChoice('ch5.exchange.gold-for-pawn', costlyCapture, '5g5f', 'loss', [1, 1]),
  drills: [
    exchangeChoice('ch5.exchange.pawn-for-bishop', usefulCapture, '5g5f', 'gain', [1, 1]),
    puzzle('ch5.exchange.win-a-piece', 'solve', position({ '5g': 'P', '5i': 'R', '5f': 's', '6e': 'g' }),
      { type: 'win-material', atLeast: 'P', withinLearnerMoves: 1 }, '5g5f', {
        marks: { idle: [badge('5f', 1, 1), ring('5i')] },
      }),
    exchangeChoice('ch5.exchange.pinned-defender', pinnedDefender, '4f4e', 'gain', [1, 1],
      { trap: true }),
  ],
};

const looseRook = position({ '5g': 'R', '5d': 'g' });
const defendSilver = position({ '5e': 'S', '5b': 'r', '7f': 'G' });
const loose = {
  id: '5.3', idea: [
    frame(looseRook, [badge('5d', 1, 0), arrow('5g5d')]),
    frame(defendSilver, [threat('5b5e'), arrow('7f6e')]),
  ],
  try: puzzle('ch5.loose.gold', 'solve', looseRook, { type: 'win-material', atLeast: 'G', withinLearnerMoves: 1 },
    '5g5d'),
  drills: [
    puzzle('ch5.loose.knight', 'solve', position({ '4g': 'B', '7d': 'n' }), { type: 'win-material', atLeast: 'N', withinLearnerMoves: 1 }, '4g7d'),
    puzzle('ch5.loose.your-silver', 'defend', defendSilver, { type: 'save-piece', square: '5e' }, '7f6e',
      { hints: [null, { focus: ['5e', '7f'] }, { arrow: '7f6e' }] }),
    puzzle('ch5.loose.bait', 'solve', position({ '5g': 'R', '5e': 'g', '6d': 'b', '2g': 's' }),
      { type: 'win-material', atLeast: 'S', withinLearnerMoves: 1 },
      '5g2g', {
        trap: true, refutations: { '5g5e': { reply: '6d5e' } },
      }),
  ],
};

const knightFork = position({ '6g': 'N', '6c': 'r', '4c': 'g' });
const splitSilver = position({ '6d': 'r', '4d': 'r' }, { hand: 'S' });
const goldFork = position({ '6e': 'b', '4d': 'g', '6f': 'B' }, { hand: 'G' });
const forkTrap = position({ '6c': 's', '4c': 'b', '5d': 'p' }, { hand: 'GN' });
const forks = {
  id: '6.1', idea: [
    frame(knightFork, [arrow('6g5e'), ring('6c'), ring('4c')]),
    frame(splitSilver, [arrow('S*5e'), ring('6d'), ring('4d')]),
  ],
  try: puzzle('ch6.fork.knight', 'solve', knightFork, { type: 'fork', piece: 'N', targets: ['6c', '4c'] }, '6g5e'),
  drills: [
    puzzle('ch6.fork.split-silver', 'solve', splitSilver, { type: 'fork', piece: 'S', drop: true, targets: ['6d', '4d'] }, 'S*5e'),
    puzzle('ch6.fork.gold', 'solve', goldFork, { type: 'fork', piece: 'G', drop: true, targets: ['6e', '4d'] }, 'G*5e'),
    puzzle('ch6.fork.landing-trap', 'solve', forkTrap, { type: 'attack', targets: ['6c', '4c'], drop: true, safe: true }, 'G*5c',
      {
        trap: true, marks: { idle: [ring('6c'), ring('4c')] },
        refutations: { 'N*5e': { reply: '5d5e' } },
      }),
  ],
};

const rookPin = position({ '5i': 'R', '5e': 's' }, { kings: { '9i': 'K', '5a': 'k' } });
const bishopPin = position({ '7f': 'B', '4c': 'g' }, { kings: { '9i': 'K', '2a': 'k' } });
const lancePin = position({ '4i': 'L', '4d': 'n' }, { kings: { '9i': 'K', '4a': 'k' } });
const rookSkewer = position({ '4f': 'R', '6d': 'B', '3a': 'r' }, { kings: { '9i': 'K', '3b': 'k' } });
function pinned(id, start, square, extra = {}) {
  return questionTap(id, start, [square],
    { type: 'pinned', side: 'w' }, extra);
}
const pins = {
  id: '6.2', idea: [
    frame(rookPin, [arrow('5i5e'), ring('5a')]),
    frame(bishopPin, [arrow('7f4c'), ring('2a')]),
    frame(rookSkewer, [arrow('4f3f'), ring('3a')]),
  ],
  try: pinned('ch6.pin.rook', rookPin, '5e'),
  drills: [
    pinned('ch6.pin.bishop', bishopPin, '4c'),
    pinned('ch6.pin.lance', lancePin, '4d'),
    puzzle('ch6.skewer.rook', 'solve', rookSkewer, { type: 'win-material', atLeast: 'R', withinLearnerMoves: 2, first: { type: 'attack', targets: ['3b'], piece: 'R' } },
      '4f3f'),
    pinned('ch6.pin.two-blockers', position({ '5i': 'R', '5g': 'g', '5d': 's', '8d': 'B', '6b': 'n' }, { kings: { '9i': 'K', '5a': 'k' } }),
      '6b', {
        trap: true,
      }),
  ],
};

const strikeStart = position({ '5d': 's', '5f': 'G' }, { hand: 'P' });
function strike(id, start, target, move, extra = {}) {
  return puzzle(id, 'solve', start, { type: 'attack', targets: [target], piece: 'P', drop: true }, move, extra);
}
const striking = {
  id: '6.3', idea: [
    frame(strikeStart, [arrow('P*5e'), ring('5d')]),
    frame(position({ '5d': 's', '5e': 'P', '5f': 'G' }, { turn: 'w' }), [threat('5d5e'), ring('5f')]),
  ],
  try: strike('ch6.strike.silver', strikeStart, '5d', 'P*5e'),
  drills: [
    strike('ch6.strike.gold', position({ '7d': 'g', '6f': 'B' }, { kings: { '9i': 'K', '2a': 'k' }, hand: 'P' }), '7d', 'P*7e'),
    strike('ch6.strike.rook', position({ '2c': 'r', '3e': 'G' }, { hand: 'P' }), '2c', 'P*2d'),
    strike('ch6.strike.file-trap', position({ '6c': 's', '4c': 'r', '6f': 'P' }, { hand: 'P' }), '4c', 'P*4d',
      {
        trap: true, marks: { idle: [ring('6c'), ring('4c')] },
      }),
  ],
};

const danglingStart = position({}, { hand: 'P' });
function makeTokin(id, start, target, firstMove, extra = {}) {
  return puzzle(id, 'solve', start, {
    type: 'piece-on', square: target, piece: 'P', promoted: true, withinLearnerMoves: 2,
    first: { type: 'attack', targets: [target], piece: 'P', drop: firstMove.includes('*'), safe: true, quiet: true },
  }, firstMove, extra);
}
const dangling = {
  id: '6.4', idea: [
    frame(danglingStart, [region(promotionZone), arrow('P*5d')]),
    frame(position({ '5d': 'P' }), [region(promotionZone), arrow('5d5c+')]),
  ],
  try: makeTokin('ch6.dangle.middle', danglingStart, '5c', 'P*5d'),
  drills: [
    makeTokin('ch6.dangle.in-zone', position({ '8d': 'l' }, { kings: { '2i': 'K', '1a': 'k' }, hand: 'P' }), '7b', 'P*7c'),
    makeTokin('ch6.dangle.advance', position({ '3e': 'P', '7c': 'p' }), '3c', '3e3d'),
    makeTokin('ch6.dangle.guarded-trap', position({ '6c': 'p' }, { hand: 'P' }), '4c', 'P*4d',
      {
        trap: true, marks: { idle: [ring('6c'), ring('4c')] },
        refutations: { 'P*6d': { reply: '6c6d' } },
      }),
  ],
};

const forkThreat = position({ '3g': 'G', '5g': 'R' }, { hand: 'n' });
const guardFork = position({ '3g': 'G', '5g': 'R', '4g': 'G' }, { hand: 'n' });
function avoidFork(id, start, targets, sample, extra = {}) {
  return puzzle(id, 'defend', start, { type: 'avoid-fork', targets, piece: 'N' }, sample, {
    marks: { idle: targets.map(square => ring(square)) }, ...extra,
  });
}
const forkDefense = {
  id: '6.5', idea: [
    frame(forkThreat, [threat('N*4e'), ring('3g'), ring('5g')]),
    frame(guardFork, [threat('N*4e'), arrow('3g2g'), arrow('4g4f')]),
  ],
  try: avoidFork('ch6.defend-fork.move', forkThreat, ['3g', '5g'], '3g2g'),
  drills: [
    avoidFork('ch6.defend-fork.other-wing', position({ '7g': 'B', '5g': 'G' }, { kings: { '9i': 'K', '2a': 'k' }, hand: 'n' }), ['7g', '5g'], '5g4g'),
    avoidFork('ch6.defend-fork.take-knight', position({ '6c': 'n', '4g': 'B', '6g': 'R' }), ['4g', '6g'], '6g6c'),
    avoidFork('ch6.defend-fork.guard-trap', guardFork, ['3g', '5g'], '4g4f',
      {
        trap: true, refutations: { '9i8h': { reply: 'N*4e' } },
      }),
  ],
};

export const partTwo = {
  id: 'two', chapters: [
    { id: '5', skills: [values, counts, loose] },
    { id: '6', skills: [forks, pins, striking, dangling, forkDefense] },
  ],
};
