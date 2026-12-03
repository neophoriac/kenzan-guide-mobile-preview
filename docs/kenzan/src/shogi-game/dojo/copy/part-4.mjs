// Dojo copy · Part Four · Finishing.
// Authored text. Wire it in without rewording. Report factual problems
// instead of editing them. See copy/README.md for the schema.

const mateHints = (question, lit, first) => [question, lit, first];

export default {
  part: { title: 'Finishing' },
  chapters: {
    10: {
      title: 'Closing in',
      summary: 'Threaten mate with quiet moves, win the race, and survive when you are behind.',
      seal: '寄', sealReading: 'yose · closing in',
    },
    11: {
      title: 'Mate problems',
      summary: 'Solve mates in one, three and five moves against every defense.',
      seal: '詰', sealReading: 'tsume · mate',
    },
  },
  skills: {
    // ───────────────────────────── Chapter 10 · Closing in
    '10.1': {
      title: 'Threat of mate',
      idea: [
        { caption: 'A threat of mate (tsumero) is a quiet move, one that doesn’t give check, that sets up mate for your next turn. If they ignore it, you mate.',
          note: 'A knight from your hand drops on 3d.' },
        { caption: 'Now a gold drop on 2b would be mate, because the knight protects 2b. One answer for them: the king steps to 1b.',
          note: 'Your knight on 3d protects 2b, which is ringed. Dashed: the king can step from 1a to 1b.' },
      ],
      exercises: {
        'ch10.threat.knight-drop': {
          prompt: 'Without giving check, threaten mate next turn.',
          hints: ['You hold a gold and a knight. Which square would the gold need, and what could protect it?', 'Square 3d is lit.', 'Drop the knight on 3d.'],
          solved: 'If they ignore it, a gold drop next to the king is mate.',
        },
        'ch10.threat.horse-support': {
          prompt: 'Without giving check, threaten mate next turn.',
          hints: ['A silver drop next to the king needs protection. Which piece could give it?', 'Your bishop and 9c are lit.', 'Move the bishop to 9c and promote.'],
          solved: 'With their king on 9a, a silver drop on 9b or 8b would mate. The horse protects both drop squares.',
        },
        'ch10.threat.clear-the-file': {
          prompt: 'Without giving check, threaten mate next turn.',
          hints: ['Your horse stands in front of your rook. What can it capture on the file?', 'Your horse and 9d are lit.', 'Take the pawn on 9d with the horse.'],
          solved: 'If their king stays on file 9, move the horse to 7b. The rook gives mate and the horse covers the escapes.',
        },
        'ch10.threat.check-trap': {
          prompt: 'Without giving check, threaten mate next turn.',
          hints: ['A check is tempting. Can the king simply take your checking bishop?', 'Your bishop on 9a and 7c are lit.', 'Move the bishop to 7c.'],
          refutations: { '9c7a+': 'The king takes your horse. A check is only good if it holds.' },
          solved: 'Quiet beats loud. Now a gold drop is waiting.',
        },
      },
    },
    '10.2': {
      title: 'Unstoppable threat',
      idea: [
        { caption: 'An unstoppable threat (hisshi) is a threat of mate that no defense can stop.',
          note: 'A rook from your hand drops on 1b.' },
        { caption: 'Here only the silver can move, and no silver move stops the mate.',
          note: 'Their silver on 6a is ringed. Your rook can move to 3b and promote for mate.' },
      ],
      exercises: {
        'ch10.forced.rook-ready': {
          prompt: 'Make an unstoppable threat: mate next turn whatever they play.',
          hints: ['The king is boxed in. Which drop prepares a check along rank b?', 'Square 1b is lit.', 'Drop the rook on 1b.'],
          solved: 'Every defense fails. Mate comes next.',
        },
        'ch10.forced.two-golds': {
          prompt: 'Make an unstoppable threat: mate next turn whatever they play.',
          hints: ['You hold two golds. Place one so the other can mate wherever the king goes.', 'Square 9c is lit.', 'Drop a gold on 9c.'],
          solved: 'Whatever they play, your second gold mates.',
        },
        'ch10.forced.capture': {
          prompt: 'Make an unstoppable threat: mate next turn whatever they play.',
          hints: ['Which defender keeps their king alive? Can you remove it?', 'Your lance and the gold on 7c are lit.', 'Take the gold and promote.'],
          solved: 'With the gold gone, you have a mate on either side.',
        },
        'ch10.forced.escape-trap': {
          prompt: 'Make an unstoppable threat: mate next turn whatever they play.',
          hints: ['Checking at once lets the king slip out. Which square must you cover first?', 'Your rook and 6b are lit.', 'Move the rook to 6b.'],
          refutations: { '6d6a+': 'The king escapes to 4b. The check left that square open.' },
          solved: 'You closed the escape first. Now mate cannot be stopped.',
        },
      },
    },
    '10.3': {
      title: 'The race',
      idea: [
        { caption: 'Both sides can mate in one. Mate their king before they get a turn.',
          note: 'A gold from your hand on 1b mates their king. The dashed arrow shows a gold from their hand on 9h mating yours.' },
        { caption: 'You have no mate in one. Guard your king first.',
          note: 'A gold from their hand on 9h is mate. Their pawn on 8f can recapture on 8g. Your gold moves from 7h to 8h to guard 9h.' },
      ],
      exercises: {
        'ch10.race.first': {
          prompt: 'Your move. Attack their king or guard yours?',
          choices: { attack: { label: 'Mate now' }, defend: { label: 'Guard my king' } },
          hints: ['Can you mate their king in one, before their gold drop?', 'Both kings are lit.', 'Drop your gold on 1b to mate their king.'],
          miss: 'You could mate their king in one. Guarding yours let theirs escape.',
          solved: 'Your gold drop mated their king first.',
        },
        'ch10.race.behind': {
          prompt: 'Your move. Attack their king or guard yours?',
          choices: { attack: { label: 'Attack their king' }, defend: { label: 'Guard my king' } },
          hints: ['Can you mate their king in one? If not, look for their gold drop.', 'Both kings are lit.', 'Move your gold from 7h to 8h to guard 9h.'],
          miss: 'You had no mate in one. Their gold drop on 9h mated your king. Guard yours first.',
          solved: 'Your gold now guards 9h. Their gold drop no longer mates your king.',
        },
        'ch10.race.dragon': {
          prompt: 'Mate their king before their gold drop.',
          hints: ['You have mate in one. Which piece delivers it?', 'Your dragon and 2b are lit.', 'Move the dragon to 2b.'],
          solved: 'You mated their king before the gold drop.',
        },
        'ch10.race.slow-rook': {
          prompt: 'Their gold drop can mate your king. Stop the mate.',
          hints: ['A rook attack takes too long. Can your gold guard 9h?', 'Your gold and 8h are lit.', 'Move your gold to 8h to guard 9h.'],
          refutations: { 'R*4c': 'Their gold drop on 9h mated your king before your rook could attack theirs.' },
          miss: 'Their gold drop can still mate your king. Try guarding the drop square or moving your king to safety.',
          solved: 'Their gold drop no longer mates your king.',
        },
      },
    },
    '10.4': {
      title: 'Defend with a drop',
      idea: [
        { caption: 'Your hand defends too. A drop can guard the square they need for mate.',
          note: 'A gold from their hand on 9h or 8h is mate. A gold from your hand on 8h fills one square and guards the other.' },
        { caption: 'Or a drop fills the very square their attack needs, so it cannot land.',
          note: 'Dashed: a rook from their hand on 3i would be mate. 3i is ringed: a pawn from your hand dropped there fills it first.' },
      ],
      exercises: {
        'ch10.survive.gold': {
          prompt: 'Stop the mate with a drop.',
          hints: ['Their gold can mate on 9h or 8h. Find a drop that stops both.', 'Square 8h is lit.', 'Drop the gold on 8h.'],
          miss: 'This puzzle needs a drop that stops their gold drop from mating.',
          solved: 'Their gold drop no longer mates.',
        },
        'ch10.survive.rook-line': {
          prompt: 'Stop the mate with a drop.',
          hints: ['Their rook wants a square on your back rank. Can you fill it first?', 'Square 3i is lit.', 'Drop a pawn on 3i.'],
          miss: 'This puzzle needs a drop that stops their rook drop from mating.',
          solved: 'Their rook drop no longer mates.',
        },
        'ch10.survive.bishop-square': {
          prompt: 'Stop the mate with a drop.',
          hints: ['Which square would their bishop drop use for mate? Fill it, or give your king room.', 'Square 2h is lit.', 'Drop a pawn on 2h.'],
          miss: 'This puzzle needs a drop that stops their bishop drop from mating.',
          solved: 'One pawn in the right place saved your king.',
        },
        'ch10.survive.two-squares': {
          prompt: 'Stop the mate with a drop.',
          hints: ['Their gold could mate from more than one square. Find one drop that covers them all.', 'Square 8h is lit.', 'Drop the gold on 8h.'],
          refutations: { 'G*9h': 'Their gold drops on 8i instead. Mate from the side you did not guard.' },
          solved: 'One gold drop fills or guards every square their gold needed.',
        },
      },
    },

    // ───────────────────────────── Chapter 11 · Mate problems
    '11.1': {
      title: 'Mate in 1',
      idea: [
        { caption: 'Mate problems (tsume shogi): every move you make must be check. Here the defender has only what you see.',
          note: 'Their king on 5a is ringed. You hold a gold and a silver.' },
        { caption: 'A check works when the king has no escape and nothing can take or block. This rook move to 4a, promoting, leaves none.',
          note: 'Your rook on 4b moves to 4a and promotes.' },
        { caption: 'The new dragon checks, and your lance on 4c protects it. With your silver covering 6b, every escape is gone.',
          note: 'Their king on 5a and your dragon on 4a are ringed. The king has no reply.' },
      ],
      exercises: {
        'ch11.mate-1.silver-cover': {
          prompt: 'Mate in 1.',
          hints: mateHints('Which square beside the king does your horse protect?', 'Square 8b is lit.', 'The mating move is shown.'),
          solved: 'Checkmate. The checking piece is protected, and every escape is covered.',
        },
        'ch11.mate-1.rook-from-distance': {
          prompt: 'Mate in 1.',
          hints: mateHints('A rook can check from far away. Which rank traps the king?', 'Rank a is lit.', 'The mating move is shown.'),
          solved: 'The rook holds the back rank. Your silver covers the squares below.',
        },
        'ch11.mate-1.rook-support': {
          prompt: 'Mate in 1.',
          hints: mateHints('Your rook protects one square near the king. Which one?', 'Square 6b is lit.', 'The mating move is shown.'),
          solved: 'The rook protects the gold, and the gold seals the king.',
        },
        'ch11.mate-1.bishop-diagonal': {
          prompt: 'Mate in 1.',
          hints: mateHints('Your horse already covers some escapes. Which diagonal finishes the job?', 'The diagonal toward the king is lit.', 'The mating move is shown.'),
          solved: 'The bishop checks from a distance. The horse covers the rest.',
        },
        'ch11.mate-1.horse-cover': {
          prompt: 'Mate in 1.',
          hints: mateHints('Which of your pieces can reach 8b, and who protects it there?', 'Square 8b is lit.', 'The mating move is shown.'),
          solved: 'Checkmate. The checking piece is protected, and the king can’t move.',
        },
        'ch11.mate-1.pawn-promotion-trap': {
          prompt: 'Mate in 1.',
          hints: mateHints('Your pawn can step to 9b. What changes if it promotes?', 'Your pawn and 9b are lit.', 'The mating move is shown.'),
          refutations: { '9c9b': 'The king escapes to 8a. An ordinary pawn does not cover the diagonal.' },
          solved: 'Checkmate. The piece on 9b covers 8a. An unpromoted pawn there would not.',
        },
        'ch11.mate-1.gold-behind': {
          prompt: 'Mate in 1.',
          hints: mateHints('The dragon covers the king’s front. What about behind it?', 'Square 3a is lit.', 'The mating move is shown.'),
          solved: 'Checkmate. Your other gold protects the drop, and your pieces cover every escape.',
        },
        'ch11.mate-1.dragon-promotion': {
          prompt: 'Mate in 1.',
          hints: mateHints('Which square next to the cornered king can your pieces cover and protect?', 'Square 2a is lit.', 'The mating move is shown.'),
          solved: 'The corner leaves the king nowhere to go.',
        },
        'ch11.mate-1.discovered-rook': {
          prompt: 'Mate in 1.',
          hints: mateHints('Your horse stands in front of your rook. Where can it go to uncover check and cover escapes?', 'Your horse is lit.', 'The mating move is shown.'),
          solved: 'Checkmate. The king has no escape left.',
        },
        'ch11.mate-1.gold-on-the-side': {
          prompt: 'Mate in 1.',
          hints: mateHints('Your dragon protects one square beside the king. Which one?', 'Square 7b is lit.', 'The mating move is shown.'),
          solved: 'The dragon protects the gold as it seals the king.',
        },
      },
    },
    '11.2': {
      title: 'Mate in 3',
      idea: [
        { caption: 'Mate in 3 means three moves in total: you check, they answer, you mate. Here you start by dropping a silver from your hand on 2c.',
          note: 'A mate-in-3 position. You hold a bishop and a silver.' },
        { caption: 'In mate problems, the defender picks the reply that lasts longest. Here the king has only one.',
          note: 'Dashed: their king steps from 1b to 1a.' },
        { caption: 'Your second move must mate against that reply.',
          note: 'Your rook on 5c moves to 5a and promotes: mate.' },
      ],
      exercises: {
        'ch11.mate-3.draw-the-defender': {
          prompt: 'Mate in 3.',
          hints: mateHints('Their silver guards the king. Can your first check pull it away?', 'Square 2b is lit.', 'The first check is shown.'),
          solved: 'Checkmate. Your first check forced their defense, and the second finished it.',
        },
        'ch11.mate-3.dragon-in-file': {
          prompt: 'Mate in 3.',
          hints: mateHints('Which check drives the king where a gold drop can meet it?', 'Your dragon and 2c are lit.', 'The first check is shown.'),
          solved: 'Checkmate. Your rooks herded the king into a net.',
        },
        'ch11.mate-3.horse-promotion': {
          prompt: 'Mate in 3.',
          hints: mateHints('Promoting your bishop gives it a straight step. Where would that help?', 'Your bishop and 7b are lit.', 'The first check is shown.'),
          solved: 'The new horse drove the king into the corner.',
        },
        'ch11.mate-3.discovered-rook': {
          prompt: 'Mate in 3.',
          hints: mateHints('Moving your bishop uncovers a rook check. Where should the bishop land?', 'Your bishop and 6b are lit.', 'The first check is shown.'),
          solved: 'A discovered check, then the dragon finishes.',
        },
        'ch11.mate-3.knight-support': {
          prompt: 'Mate in 3.',
          hints: mateHints('Your knight covers some squares. Which rook drop does it support?', 'Square 2a is lit.', 'The first check is shown.'),
          solved: 'Rook drop, then the silver closes in.',
        },
        'ch11.mate-3.bishop-offer-trap': {
          prompt: 'Mate in 3.',
          hints: mateHints('Taking with check is right, but which piece takes matters.', 'The lance on 1c is lit.', 'The first check is shown.'),
          refutations: { '2b1a+': 'The king takes your horse on 1a and gets away.' },
          solved: 'You took the right piece, and the gold finished.',
        },
        'ch11.mate-3.horse-and-gold': {
          prompt: 'Mate in 3.',
          hints: mateHints('Which first check also covers the squares the king would run to?', 'Your horse and 3c are lit.', 'The first check is shown.'),
          solved: 'Checkmate. A gold drop finished it.',
        },
        'ch11.mate-3.rook-pair': {
          prompt: 'Mate in 3.',
          hints: mateHints('Check first with the rook on the board. Then the rook in hand finishes close up.', 'Your rook and 3b are lit.', 'The first check is shown.'),
          solved: 'A close rook check that no piece could block.',
        },
      },
    },
    '11.3': {
      title: 'Mate in 5',
      idea: [
        { caption: 'Longer mates are chases. Each check should leave you another check against every reply. Here the rook on 1d starts the chase by moving to 2d.',
          note: 'A mate-in-5 position. Your rook on 1d.' },
        { caption: 'When the king changes file, its next escape matters.',
          note: 'Dashed: their king steps from 2a to 3b.' },
        { caption: 'Promotion can give a chasing piece the direction it needs.',
          note: 'Your knight on 4c moves to 3a and promotes.' },
        { caption: 'Every defense needs an answer one move further on. Here the king steps to 3c.',
          note: 'Dashed: their king steps from 3b to 3c.' },
        { caption: 'The last check must shut every door.',
          note: 'A gold from your hand drops on 3d.' },
      ],
      exercises: {
        'ch11.mate-5.rook-and-lance': {
          prompt: 'Mate in 5.',
          hints: mateHints('A rook drop on file 8 starts the chase. Where will the king run?', 'Square 8f is lit.', 'The first check is shown.'),
          missFor: { 'L*7f': 'On 7f your lance gets in the way of one of your own pieces. Where else on file 7 could it give check?' },
          solved: 'Checkmate. Rook and lance herded the king into a net.',
        },
        'ch11.mate-5.knight-drop': {
          prompt: 'Mate in 5.',
          hints: mateHints('A knight check cannot be blocked. Where would it land?', 'Square 8d is lit.', 'The first check is shown.'),
          solved: 'Knight check, gold chase, mate.',
        },
        'ch11.mate-5.extra-gold': {
          prompt: 'Mate in 5.',
          hints: mateHints('Take their gold with check. What do you gain for your hand?', 'Your bishop and 2b are lit.', 'The first check is shown.'),
          solved: 'Checkmate. Capturing their gold gave you the second gold you needed.',
        },
        'ch11.mate-5.horse-silver-gold': {
          prompt: 'Mate in 5.',
          hints: mateHints('Drive the king toward your silver. Which horse move starts that?', 'Your horse and 7d are lit.', 'The first check is shown.'),
          solved: 'Checkmate. Each piece covered squares until the king had none left.',
        },
        'ch11.mate-5.silver-then-bishop': {
          prompt: 'Mate in 5.',
          hints: mateHints('A silver drop pushes the king. Which way do you want it to go?', 'Square 3b is lit.', 'The first check is shown.'),
          solved: 'Checkmate. Every check left the king fewer squares.',
        },
        'ch11.mate-5.silver-promotion-trap': {
          prompt: 'Mate in 5.',
          hints: mateHints('Your silver steps to 3b. Promoted or not, which squares does it cover?', 'Your silver and 3b are lit.', 'The first check is shown.'),
          refutations: { '4c3b': 'The king escapes to 1a, and you can no longer force mate in time.' },
          solved: 'Promotion gave the silver the sideways step the chase needed.',
        },
      },
    },
  },
};
