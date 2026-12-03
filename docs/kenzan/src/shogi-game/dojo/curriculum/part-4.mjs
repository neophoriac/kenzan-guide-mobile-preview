import { arrow, frame, position, puzzle, rankFocus, ring } from './positions.mjs';

const threat = move => ({ kind: 'threat', move });

function quietMove(id, start, sample, forced, extra = {}) {
  const type = forced ? 'forced-mate-threat' : 'mate-threat';
  return puzzle(id, 'solve', start, { type }, sample, { focus: [sample.slice(2, 4)], ...extra });
}

const quietStart = '8k/9/9/9/9/9/9/9/K8 b GN 1';
const quietFollow = position({ '3d': 'N' }, { hand: 'G', turn: 'w' });
const quietThreats = {
  id: '10.1', idea: [
    frame(quietStart, [arrow('N*3d')]),
    frame(quietFollow, [ring('2b'), threat('1a1b')]),
  ],
  try: quietMove('ch10.threat.knight-drop', '8k/9/9/9/9/9/9/9/K8 b GN 1', 'N*3d', false),
  drills: [
    quietMove('ch10.threat.horse-support', 'k8/9/9/9/9/S2B5/9/9/8K b BS 1', '6f9c+', false, { focus: ['6f', '9c'] }),
    quietMove('ch10.threat.clear-the-file', '9/k8/9/p8/+B8/9/R8/9/8K b - 1', '9e9d', false, { focus: ['9e', '9d'] }),
    quietMove('ch10.threat.check-trap', 'B2k5/9/B8/9/9/9/9/9/8K b G 1', '9a7c+', false, {
      trap: true, focus: ['9a', '7c'], refutations: { '9c7a+': { reply: '6a7a' } },
    }),
  ],
};

const forcedStart = '3s2k1G/9/9/8B/9/8N/9/9/K8 b RL 1';
const unstoppable = {
  id: '10.2', idea: [
    frame(forcedStart, [arrow('R*1b')]),
    frame(position({ '1a': 'G', '1f': 'N', '1d': 'B', '6a': 's', '1b': 'R' }, { kings: { '9i': 'K', '3a': 'k' }, hand: 'L', turn: 'w' }),
      [ring('6a'), ring('3b')]),
  ],
  try: quietMove('ch10.forced.rook-ready', '3s2k1G/9/9/8B/9/8N/9/9/K8 b RL 1', 'R*1b', true),
  drills: [
    quietMove('ch10.forced.two-golds', 'k3S4/3P5/9/n2R5/9/B8/9/9/8K b 2G 1', 'G*9c', true),
    quietMove('ch10.forced.capture', 'S1k3+B2/P8/2g6/9/9/2L6/9/9/8K b G 1', '7f7c+', true, { focus: ['7f', '7c'] }),
    quietMove('ch10.forced.escape-trap', '5k1p1/9/9/2pR4N/1B5P1/9/9/9/K8 b RL 1', '6d6b+', true, {
      trap: true, focus: ['6d', '6b'], refutations: { '6d6a+': { reply: '4a4b' } },
    }),
  ],
};

const bothRace = position({ '2c': 'G', '8g': 'g' }, { hand: 'Gg' });
const guardedGoldThreat = { '7h': 'G', '8g': 'g', '8f': 'p' };
const behindRace = position(guardedGoldThreat, { hand: 'g' });
function raceChoice(id, start, answer, attack, defend, extra = {}) {
  return {
    id, kind: 'choose', start, choices: [{ id: 'attack', line: attack }, { id: 'defend', line: defend }],
    goal: { type: 'choice', answer, verify: { type: 'mate-race', attack: 'attack', defend: 'defend' } },
    hints: [null, { focus: ['1a', '9i'] },
      { arrow: (answer === 'attack' ? attack : defend)[0] }],
    marks: { idle: [ring('1a'), ring('9i')] }, ...extra,
  };
}

const race = {
  id: '10.3', idea: [
    frame(bothRace, [arrow('G*1b'), threat('G*9h')]),
    frame(behindRace, [threat('G*9h'), arrow('7h8h')]),
  ],
  try: raceChoice('ch10.race.first', bothRace, 'attack', ['G*1b'], ['G*8h', '1a2a']),
  drills: [
    raceChoice('ch10.race.behind', behindRace, 'defend', ['7h7g', 'G*9h'], ['7h8h']),
    puzzle('ch10.race.dragon', 'solve', position({ '2c': '+R', '3c': 'G', '8g': 'g' }, { hand: 'g' }),
      { type: 'mate', plies: 1 }, '2c2b'),
    puzzle('ch10.race.slow-rook', 'solve', position({ ...guardedGoldThreat, '9e': 'P' }, { hand: 'Rg' }),
      { type: 'avoid-mate' }, '7h8h',
      {
        trap: true, refutations: { 'R*4c': { reply: 'G*9h' } },
      }),
  ],
};

const goldDefense = position({ '8g': 'g' }, { hand: 'Gg' });
const dragonThreat = position({ '7h': '+r' }, { hand: 'Gg' });
function defendDrop(id, start, sample, threatMove, extra = {}) {
  return puzzle(id, 'defend', start, { type: 'avoid-mate', drop: true }, sample, {
      marks: { idle: [threat(threatMove)] }, ...extra,
    });
}

const drops = {
  id: '10.4', idea: [
    frame(goldDefense, [
      threat('G*9h'), arrow('G*8h'),
    ]),
    frame(position({ '2e': 'P', '1g': 'g' }, { kings: { '1i': 'K', '9a': 'k' }, hand: 'Prl' }),
      [threat('R*3i'), ring('3i')]),
  ],
  try: defendDrop('ch10.survive.gold', goldDefense, 'G*8h', 'G*9h'),
  drills: [
    defendDrop('ch10.survive.rook-line', 'k8/9/9/9/7P1/9/8g/9/8K b Prl 1',
      'P*3i', 'R*3i'),
    defendDrop('ch10.survive.bishop-square', 'k8/9/9/8s/9/9/3+b4n/4r4/5LK2 b Pb 1',
      'P*2h', 'B*2h'),
    defendDrop('ch10.survive.two-squares', dragonThreat, 'G*8h', 'G*9h',
      {
        trap: true, refutations: { 'G*9h': { reply: 'G*8i' } },
      }),
  ],
};

function mateProblem(plies, slug, start, sample, extra = {}) {
  return puzzle('ch11.mate-' + plies + '.' + slug, 'solve', start,
    { type: 'mate', plies, checksOnly: true, exact: true }, sample, { focus: [sample.slice(2, 4)], ...extra });
}

const matesInOne = [
  mateProblem(1, 'silver-cover', '1k7/9/S8/9/9/5+B3/9/9/8K b G 1', '9c8b+'),
  mateProblem(1, 'rook-from-distance', 'k8/9/S8/9/9/9/9/9/8K b R 1', 'R*7a', { focus: rankFocus('a') }),
  mateProblem(1, 'rook-support', '3k2+P2/7R1/9/9/3p5/9/9/9/8K b 2G 1', 'G*6b'),
  mateProblem(1, 'bishop-diagonal', 'k8/n8/9/4+B4/9/9/9/9/8K b B 1', 'B*7c', { focus: ['8b', '7c', '6d', '5e', '4f', '3g', '2h'] }),
  mateProblem(1, 'horse-cover', 'Bk7/P8/+B2G5/9/9/9/9/9/8K b - 1', '9a8b+'),
  mateProblem(1, 'gold-behind', '5G3/6k2/8+R/9/9/9/9/9/K8 b GN 1', 'G*3a'),
  mateProblem(1, 'dragon-promotion', '8k/8g/7RN/9/9/9/9/9/K8 b GP 1', '2c2a+'),
  mateProblem(1, 'discovered-rook', '9/S8/k8/9/+B2P5/R8/9/l8/8K b GN 1', '9e7c', { focus: ['9e'] }),
  mateProblem(1, 'gold-on-the-side', '9/3k5/1+R2L4/3s5/9/7+P1/1+P3l3/9/8K b GP 1', 'G*7b'),
  mateProblem(1, 'pawn-promotion-trap', 'k8/9/P8/9/9/3PB4/9/9/8K b GP 1', '9c9b+',
    { trap: true, focus: ['9c', '9b'], refutations: { '9c9b': { reply: '9a8a' } } }),
];

const matesInThree = [
  mateProblem(3, 'draw-the-defender', '7sk/9/6+P2/9/7R1/9/9/9/K8 b BS 1', 'B*2b'),
  mateProblem(3, 'dragon-in-file', '7k1/9/3+R5/5R3/9/9/9/9/K8 b GN 1', '6c2c', { focus: ['6c', '2c'] }),
  mateProblem(3, 'horse-promotion', '1BG6/lk7/5L3/9/9/9/R8/9/8K b - 1', '8a7b+', { focus: ['8a', '7b'] }),
  mateProblem(3, 'discovered-rook', '4G4/1k7/9/1B7/9/1R7/3+R5/9/8K b - 1', '8d6b+', { focus: ['8d', '6b'] }),
  mateProblem(3, 'knight-support', '8k/9/8N/5l2S/9/9/9/9/K8 b R 1', 'R*2a'),
  mateProblem(3, 'horse-and-gold', '8k/9/8g/7+BR/9/6s2/9/9/K8 b 2G 1', '2d3c', { focus: ['2d', '3c'] }),
  mateProblem(3, 'rook-pair', '6R1n/8k/8s/8+B/9/9/9/9/K8 b R 1', '3a3b+', { focus: ['3a', '3b'] }),
  mateProblem(3, 'bishop-offer-trap', '9/7Bk/8l/8S/9/9/4L4/9/K8 b GP 1', '2b1c+',
    { trap: true, refutations: { '2b1a+': { reply: '1b1a' } } }),
];

const matesInFive = [
  mateProblem(5, 'rook-and-lance', '9/1k1p5/9/9/9/9/1G2+R4/9/8K b RL 1', 'R*8f'),
  mateProblem(5, 'knight-drop', '9/k3P4/N8/G8/4l4/9/9/9/8K b GN 1', 'N*8d'),
  mateProblem(5, 'extra-gold', '7kB/7g1/9/6S2/9/8g/9/9/K8 b G 1', '1a2b+', { focus: ['1a', '2b'] }),
  mateProblem(5, 'horse-silver-gold', '9/k1S1+B4/9/9/9/9/9/9/8K b G 1', '5b7d', { focus: ['5b', '7d'] }),
  mateProblem(5, 'silver-then-bishop', '7k1/9/9/8+B/9/9/9/9/K8 b BS 1', 'S*3b'),
  mateProblem(5, 'silver-promotion-trap', '7k1/9/5S+P2/3s4p/9/8S/9/9/K8 b - 1', '4c3b+',
    { trap: true, focus: ['4c', '3b'], refutations: { '4c3b': { reply: '2a1a' } } }),
];

function mateSkill(id, idea, positions) {
  const [guided, ...remaining] = positions;
  const trap = remaining.pop();
  return { id, idea, try: guided, drills: [...remaining.slice(0, 4), trap], problems: remaining.slice(4) };
}

const one = mateSkill('11.1', [
  frame('p3k1S2/5R1l1/4SL3/9/9/9/9/9/K8 b GS 1', [ring('5a')]),
  frame('p3k1S2/5R1l1/4SL3/9/9/9/9/9/K8 b GS 1', [arrow('4b4a+')]),
  frame('p3k+RS2/7l1/4SL3/9/9/9/9/9/K8 w GS 2', [ring('5a'), ring('4a')]),
], matesInOne);

const three = mateSkill('11.2', [
  frame('9/8k/4R3N/8P/4G4/9/6n2/9/K8 b BS 1', [arrow('S*2c')]),
  frame('9/8k/4R2SN/8P/4G4/9/6n2/9/K8 w B 2', [threat('1b1a')]),
  frame('8k/9/4R2SN/8P/4G4/9/6n2/9/K8 b B 3', [arrow('5c5a+')]),
], matesInThree);

const five = mateSkill('11.3', [
  frame('5G1kp/9/3S1N3/8R/9/9/9/9/K8 b GS 1', [arrow('1d2d')]),
  frame('5G1kp/9/3S1N3/7R1/9/9/9/9/K8 w GS 2', [threat('2a3b')]),
  frame('5G2p/6k2/3S1N3/7R1/9/9/9/9/K8 b GS 3', [arrow('4c3a+')]),
  frame('5G+N1p/6k2/3S5/7R1/9/9/9/9/K8 w GS 4', [threat('3b3c')]),
  frame('5G+N1p/9/3S2k2/7R1/9/9/9/9/K8 b GS 5', [arrow('G*3d')]),
], matesInFive);

export const partFour = {
  id: 'four', chapters: [
    { id: '10', skills: [quietThreats, unstoppable, race, drops] },
    { id: '11', skills: [one, three, five] },
  ],
};
