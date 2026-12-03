// Dojo copy · Part Five · Kenzan.
// Authored text. Wire it in without rewording. Report factual problems
// instead of editing them. See copy/README.md for the schema.
// Facts here come from data/shogi/routes.json. If a test finds a
// mismatch, report it rather than editing the sentence.
// Skill 12.4 is redesigned in the fix brief. Its exercise ids are NEW.

export default {
  part: { title: 'Kenzan' },
  chapters: {
    12: {
      title: 'Kenzan’s challenges',
      summary: 'Prepare for the Challenge Matches and the ranked ladder in the game.',
      seal: '見参', sealReading: 'kenzan · here I come',
    },
  },
  skills: {
    '12.1': {
      title: 'No pieces in hand',
      idea: [
        { caption: 'In ordinary shogi, a captured pawn joins your hand and can come back as a drop.',
          note: 'Your gold on 5f takes the pawn on 5e.' },
        { caption: 'With that pawn in hand, you could drop it straight back in to push the attack.',
          note: 'A pawn from your hand drops on 5d.' },
        { caption: 'In Challenge 4, captured pieces leave the game. No hand, no drops. Only pieces on the board can attack.',
          note: 'No pawn in hand. Your gold itself steps from 5e to 5d.' },
        { caption: 'Challenge 4 also removes both rooks and both bishops. Every piece you keep matters more.',
          note: 'Challenge 4 start. The rook and bishop squares, 2h and 8h, are empty.' },
      ],
      exercises: {
        'ch12.no-hand.standard': {
          prompt: 'Ordinary rules: take the pawn, then drop it on 5d.',
          hints: ['After the capture, look at your hand.', 'Your gold and the pawn are lit.', 'Take on 5e, then drop the pawn on 5d.'],
          solved: 'Captured, then reused. That is ordinary shogi.',
        },
        'ch12.no-hand.compare': {
          prompt: 'Challenge 4 rules: take the pawn, then reach 5d with the same piece.',
          hints: ['Under these rules, does the pawn go to your hand?', 'Your gold and the pawn are lit.', 'Take on 5e, then step the gold to 5d.'],
          miss: 'Under these rules a captured pawn leaves the game, so your gold has to reach 5d itself.',
          solved: 'No drops. The gold had to do the work itself.',
        },
        'ch12.no-hand.prepare': {
          prompt: 'Challenge 4 start: make room for your left silver to climb.',
          hints: ['With no rook or bishop, silvers and golds lead the attack. Which pawn stands in your left silver’s way?', 'Your pawn on 7g and square 7f are lit.', 'Push 7g to 7f.'],
          solved: 'The recorded wins against Challenge 4 open on your left like this. Your silver on 7i can now come up through 7h and 7g.',
        },
        'ch12.no-hand.game': {
          prompt: 'Beat Kenzan’s CPU from the Challenge 4 start, with its Challenge 4 settings. Captures leave the game.',
          hints: ['Trades are final here. Count before you capture.', 'Your pawn on 7g is lit.', 'A good first move is shown.'],
          solved: 'You win by Challenge 4 rules.',
        },
      },
      done: { action: 'Open Challenge 4', note: 'Try the real challenge in Challenge routes.' },
    },
    '12.2': {
      title: 'An army in your hand',
      idea: [
        { caption: 'Challenge 2: your king stands alone. The rest of your army starts in your hand.',
          note: 'Your king on 5i is ringed. A gold from your hand drops on 5h to guard it.' },
        { caption: 'Challenge 6 gives you the same hand against a CPU dug into the corner.',
          note: 'Their king on 9a, behind its guards, is ringed. A gold from your hand drops on 5h to protect your king first.' },
        { caption: 'Challenge 7: both kings stand alone, each with a rook, a bishop and nine pawns in hand.',
          note: 'Only the two kings are on the board. A rook from your hand drops on 5e.' },
        { caption: 'The Final Challenge: besides your king, you have only nine pawns, all in hand. The CPU holds the rest of its army in hand.',
          note: 'A pawn from your hand drops on 4h. 6h, ringed, is where the second pawn goes.' },
      ],
      exercises: {
        'ch12.army.guard-king': {
          prompt: 'Challenge 2 start: drop a gold to guard your king.',
          hints: ['Defend before you attack. Which square in front of the king does a gold cover best?', 'Square 5h is lit.', 'Drop the gold on 5h.'],
          solved: 'Your king has a guard. Now the drops can go forward.',
        },
        'ch12.army.corner': {
          prompt: 'Challenge 6 start: guard your king with a gold and drop your rook on 3e.',
          hints: ['Two drops, either order.', 'Squares 5h and 3e are lit.', 'Drop the gold on 5h.'],
          solved: 'Guarded king, active rook.',
        },
        'ch12.army.rook-check': {
          prompt: 'Challenge 7 start: drop your rook to give check.',
          hints: ['Only the two kings are on the board. Which lines reach their king?', 'Square 5e is lit.', 'Drop the rook on 5e.'],
          solved: 'With only the kings on the board, a rook dropped on the king’s file or rank checks it, as long as nothing stands between them.',
        },
        'ch12.army.pawn-screen': {
          prompt: 'Final Challenge start: drop two pawns to screen your king.',
          hints: ['Which two squares are one step diagonally forward from your king?', 'Squares 4h and 6h are lit.', 'Drop on 4h, then on 6h.'],
          miss: {
            first: 'This puzzle needs pawns on 4h and 6h, diagonally in front of your king.',
            later: 'Now drop the second pawn, on the other side of your king.',
          },
          solved: 'Two pawns down, seven kept in hand.',
        },
      },
      done: { action: 'Open Challenge 2', note: 'Try the real challenge in Challenge routes.' },
    },
    '12.3': {
      title: 'Uneven armies',
      idea: [
        { caption: 'Challenge 1: the CPU has only a king and nine pawns. It moves first.',
          note: 'Your full army against their king and pawns. Their pawn steps from 3c to 3d.' },
        { caption: 'Challenge 3: kings and pawns only, for both sides. Either side may start.',
          note: 'The two center pawns, 5c and 5g, are ringed.' },
        { caption: 'Challenge 5: two of your pawns start in your hand, leaving their files open for drops.',
          note: 'The empty squares 7g and 2g are ringed: those two pawns start in your hand.' },
        { caption: 'Challenge 8: the CPU moves first and holds two of its pawns in hand.',
          note: 'Their pawns are missing from 8c and 3c.' },
        { caption: 'Challenge 9: you have only a king, a rook, a bishop and pawns against a full army.',
          note: 'Your rook on 2h and bishop on 8h are ringed.' },
      ],
      exercises: {
        'ch12.uneven.pawn-army': {
          prompt: 'Challenge 1: win with your full army against Kenzan’s CPU, which has only a king and pawns.',
          hints: ['You have far more pieces. Open your lines and bring them in.', 'Your bishop’s pawn on 7g and square 7f are lit.', 'A good first move is shown.'],
          solved: 'You win. More pieces win only if you use them.',
        },
        'ch12.uneven.equal-pawns': {
          prompt: 'Challenge 3: claim space with your center pawn.',
          hints: ['Equal armies. Who controls the middle?', 'Your center pawn on 5g and square 5f are lit.', 'Push 5g to 5f.'],
          solved: 'The center pawn claims space first.',
        },
        'ch12.uneven.reserve-pawn': {
          prompt: 'Challenge 5: use a pawn from your hand to strike the pawn on 2c.',
          hints: ['File 2 has no pawn of yours, so the two-pawn rule doesn’t stop a drop there.', 'Square 2d is lit.', 'Drop on 2d.'],
          solved: 'File 2 has no pawn of yours, so the two-pawn rule doesn’t stop this drop.',
        },
        'ch12.uneven.cpu-reserve': {
          prompt: 'Challenge 8, playing as the CPU: drop a pawn to strike Kiryu’s pawn on 8g.',
          hints: ['Your pawn from 8c starts in your hand, so the two-pawn rule doesn’t stop a drop on file 8.', 'Square 8f is lit.', 'Drop on 8f.'],
          solved: 'This is what the CPU can do to you in Challenge 8. Watch for it.',
        },
        'ch12.uneven.blocked-major': {
          prompt: 'Challenge 9: open your bishop’s diagonal toward the center.',
          hints: ['Your bishop is stuck behind a pawn. Which one?', 'The pawn on 7g and square 7f are lit.', 'Push 7g to 7f.'],
          solved: 'With so few pieces, every one must be active.',
        },
        'ch12.uneven.knights-in-hand': {
          prompt: 'Challenge 10: drop a knight to attack two pawns at once.',
          hints: ['A knight attacks two squares two ranks ahead. Which drop hits 4c and 6c?', 'Square 5e is lit.', 'Drop on 5e.'],
          solved: 'One knight attacks both pawns. The second waits in your hand.',
        },
      },
      done: { action: 'Open Challenge 9', note: 'Try the real challenge in Challenge routes.' },
    },
    '12.4': {
      title: 'Ready for the ladder',
      idea: [
        { caption: 'The ranked ladder in Kenzan runs from 10th Kyu up to Seio, the Shogi King.',
          note: 'The standard start. Your first ranked opponent is Nukesaku, 10th Kyu.' },
        { caption: 'Ranked routes shows recorded winning lines. Free play lets you play each opponent with the original Kenzan CPU.',
          note: 'The standard start. Either side may move first against Nukesaku.' },
        { caption: 'Everything so far comes together before each move: both kings, every exchange, and every fork.',
          note: 'The standard start.' },
      ],
      exercises: {
        'ch12.ladder.first-game': { // NEW
          prompt: 'Beat Nukesaku (10th Kyu), your first ranked opponent. Show attacks starts on.',
          hints: ['Open your bishop or push your rook pawn, then castle.', 'The two pawns that usually move first are lit.', 'A good first move is shown.'],
          solved: 'You win. Look back at the moment the game turned.',
        },
        'ch12.ladder.second-game': { // NEW
          prompt: 'Beat Shinemon (6th Kyu), a step up the ladder.',
          hints: ['Open your bishop’s diagonal so it can join the game.', 'Your bishop and the pawn blocking its diagonal are lit.', 'A good first move is shown.'],
          solved: 'You win. Notice where your king was safest.',
        },
        'ch12.ladder.third-game': { // NEW
          prompt: 'Beat Gonzaemon (4th Kyu), the strongest opponent in this lesson.',
          hints: ['Gonzaemon is the strongest opponent so far. Open your bishop’s diagonal first, and count before every capture.', 'Your bishop and the pawn blocking its diagonal are lit.', 'A good first move is shown.'],
          solved: 'You win. Next time, count every exchange before you capture.',
        },
        'ch12.ladder.danger-first': { // NEW
          prompt: 'Win this game. At the start, your king is in danger.',
          hints: ['Their next move could be mate. Find it before anything else.', 'Your king and the danger square are lit.', 'The defensive move is shown.'],
          solved: 'You win. Defense first, every time.',
        },
      },
      done: { action: 'Open Free play with Nukesaku', note: 'Your first ranked opponent, 10th Kyu.' },
    },
  },
};
