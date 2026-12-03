// Dojo copy · Part Two · Winning material.
// Authored text. Wire it in without rewording. Report factual problems
// instead of editing them. See copy/README.md for the schema.

export default {
  part: { title: 'Winning material' },
  chapters: {
    5: {
      title: 'Gaining material',
      summary: 'Know what pieces are worth, and when a capture really pays.',
      seal: '得', sealReading: 'toku · gain',
    },
    6: {
      title: 'Tactics',
      summary: 'Forks, pins, skewers and the pawn tricks every player uses.',
      seal: '筋', sealReading: 'suji · line, from tesuji',
    },
  },
  skills: {
    // ───────────────────────────── Chapter 5 · Gaining material
    '5.1': {
      title: 'What pieces are worth',
      idea: [
        { caption: 'Rook and bishop are worth most, then gold and silver, then knight and lance, then pawn. So here the rook is the better capture, not the pawn.',
          note: 'Your rook on 5g can take the rook on 2g or the pawn on 5e.' },
        { caption: 'Every capture has a reply to weigh: what they can take back. Here your rook takes the bishop, then their gold takes your rook.',
          note: 'Your rook on 5g takes the bishop on 5f. Their gold on 6e then takes your rook on 5f.' },
      ],
      exercises: {
        'ch5.values.rook-or-pawn': {
          prompt: 'Which capture wins more in the end?',
          choices: { pawn: { label: 'Take the pawn' }, rook: { label: 'Take the rook' } },
          hints: ['Can anything take back after either capture? If not, compare the two pieces.', 'Both targets are lit.', 'The better capture is shown.'],
          miss: 'Both captures are safe, so take the bigger piece.',
          solved: 'Both captures are safe, and a rook is worth far more than a pawn.',
        },
        'ch5.values.gold-or-knight': {
          prompt: 'Which capture wins more in the end?',
          choices: { knight: { label: 'Take the knight' }, gold: { label: 'Take the gold' } },
          hints: ['Both are unguarded. Which piece is worth more?', 'Both targets are lit.', 'The better capture is shown.'],
          miss: 'A gold is worth more than a knight, and neither is guarded.',
          solved: 'A gold is worth more than a knight.',
        },
        'ch5.values.bishop-or-silver': {
          prompt: 'Which capture wins more in the end?',
          choices: { bishop: { label: 'Take the bishop' }, silver: { label: 'Take the silver' } },
          hints: ['Both are unguarded. Which piece is worth more?', 'Both targets are lit.', 'The better capture is shown.'],
          miss: 'A bishop is worth more than a silver, and neither is guarded.',
          solved: 'A bishop is worth more than a silver.',
        },
        'ch5.values.defended-bishop': {
          prompt: 'Which capture wins more in the end?',
          choices: { bishop: { label: 'Take the bishop' }, pawn: { label: 'Take the pawn' } },
          hints: ['After you take the bishop, what can take your rook?', 'The bishop and the gold beside it are lit.', 'The better capture is shown.'],
          miss: 'The gold takes your rook. You traded a rook for a bishop.',
          solved: 'A safe pawn beats a bishop that costs you your rook.',
        },
      },
    },
    '5.2': {
      title: 'Count the exchange',
      idea: [
        { caption: 'Counting comes before capturing. The badge shows attackers first, then defenders.',
          note: 'Badge on 5f: 1 attacker, 1 defender. Your gold on 5g attacks the pawn on 5f. Their silver on 6e defends it.' },
        { caption: 'One-for-one trades can still win. A pawn given for a bishop comes out ahead.',
          note: 'Badge on 5f: 1 attacker, 1 defender. Your pawn on 5g takes the bishop on 5f. Their gold on 6e takes your pawn back.' },
        { caption: 'The badge counts their gold, but it can’t really defend: your rook pins it to the king, so it can’t take back on 4e.',
          note: 'Badge on 4e: 1 attacker, 1 defender, counting the pinned gold. Your rook on 5i pins their gold on 5d to the king on 5a. 5d is ringed, and 4e is crossed because the gold can’t take back there.' },
      ],
      exercises: {
        'ch5.exchange.gold-for-pawn': {
          prompt: 'Your gold takes the pawn. Ahead in the end?',
          choices: { gain: { label: 'Yes, ahead' }, loss: { label: 'No, behind' } },
          hints: ['After your gold takes, what takes your gold?', 'The contested square is lit.', 'The capture is shown. Follow it to the end.'],
          miss: 'The silver takes your gold. You gave a gold for a pawn.',
          solved: 'Right. A gold for a pawn is a bad trade.',
        },
        'ch5.exchange.pawn-for-bishop': {
          prompt: 'Your pawn takes the bishop. Ahead in the end?',
          choices: { gain: { label: 'Yes, ahead' }, loss: { label: 'No, behind' } },
          hints: ['The gold takes your pawn back. Is a pawn worth more than a bishop?', 'The contested square is lit.', 'The capture is shown. Follow it to the end.'],
          miss: 'You lose a pawn but win a bishop. That is a gain.',
          solved: 'Right. Losing a pawn to win a bishop is a good trade.',
        },
        'ch5.exchange.win-a-piece': {
          prompt: 'Make a capture that wins material, even after the recapture.',
          hints: ['Your rook is behind your pawn. What happens when the pawn moves?', 'Your pawn and the silver are lit.', 'Take the silver with the pawn.'],
          solved: 'You won the silver and stayed ahead.',
        },
        'ch5.exchange.pinned-defender': {
          prompt: 'Your pawn takes on 4e. Ahead in the end?',
          choices: { gain: { label: 'Yes, ahead' }, loss: { label: 'No, behind' } },
          hints: ['The gold seems to defend 4e. Can it legally move there?', 'The contested square is lit.', 'The capture is shown. Follow it to the end.'],
          miss: 'The gold can’t take back on 4e: that would expose its king to your rook. So the pawn is free.',
          solved: 'The pinned gold cannot take back. Count only defenders that can legally recapture.',
        },
      },
    },
    '5.3': {
      title: 'Loose pieces',
      idea: [
        { caption: 'A loose piece has no defender. If you can capture it safely, you win it for free.',
          note: 'Badge on 5d: 1 attacker, 0 defenders. Your rook on 5g can take the gold on 5d.' },
        { caption: 'Your own loose pieces are targets too. Moving them or giving them a defender keeps them safe.',
          note: 'Dashed: their rook on 5b attacks your silver on 5e. Your gold steps from 7f to 6e to defend it.' },
      ],
      exercises: {
        'ch5.loose.gold': {
          prompt: 'Take the loose gold.',
          hints: ['Is anything defending the gold?', 'Your rook and the gold are lit.', 'Take on 5d.'],
          solved: 'A free gold. Nothing could take back.',
        },
        'ch5.loose.knight': {
          prompt: 'Take the loose knight.',
          hints: ['Which of your pieces reaches the knight?', 'Your bishop and the knight are lit.', 'Take on 7d.'],
          solved: 'A free knight from across the board.',
        },
        'ch5.loose.your-silver': {
          prompt: 'Your silver is attacked and loose. Save it.',
          hints: ['Move the silver, or bring a piece that can take back.', 'Your silver and your gold are lit.', 'Step the gold to 6e.'],
          miss: 'Your silver can still be taken for free. Move it out of reach, or protect it.',
          solved: 'Your silver is safe from the rook.',
        },
        'ch5.loose.bait': {
          prompt: 'Win material with your rook.',
          hints: ['The gold looks free. Is it?', 'Your rook and the silver are lit.', 'Take the silver on 2g.'],
          refutations: { '5g5e': 'The bishop takes your rook. The gold was defended along the diagonal.' },
          solved: 'The gold was bait. The silver was the truly loose piece.',
        },
      },
    },

    // ───────────────────────────── Chapter 6 · Tactics
    '6.1': {
      title: 'Forks',
      idea: [
        { caption: 'A fork attacks two pieces with one move. Your opponent can move only one of them.',
          note: 'Your knight jumps from 6g to 5e, attacking the rook on 6c and the gold on 4c.' },
        { caption: 'Split silver (wariuchi): a silver lands between two pieces and hits both on its diagonals.',
          note: 'A silver from your hand drops on 5e, attacking the rooks on 6d and 4d.' },
      ],
      exercises: {
        'ch6.fork.knight': {
          prompt: 'Fork the rook and the gold with your knight.',
          hints: ['From which square would a knight attack both 6c and 4c?', 'Your knight and 5e are lit.', 'Jump to 5e.'],
          solved: 'Both pieces are attacked, and they can move only one of them this turn.',
        },
        'ch6.fork.split-silver': {
          prompt: 'Drop the silver to fork both rooks.',
          hints: ['Rooks cannot attack diagonally. Where would a silver touch both?', 'Square 5e is lit.', 'Drop on 5e.'],
          solved: 'Both rooks are attacked, and rooks can’t strike back on a diagonal. They can move only one of them this turn.',
        },
        'ch6.fork.gold': {
          prompt: 'Drop the gold to fork the bishop and the gold.',
          hints: ['A gold attacks sideways and diagonally forward. Which square touches both?', 'Square 5e is lit.', 'Drop on 5e.'],
          solved: 'One gold, two targets.',
        },
        'ch6.fork.landing-trap': {
          prompt: 'Fork the silver and the bishop, on a square they cannot simply take.',
          hints: ['The knight fork square is right in front of a pawn. Is it safe?', 'Square 5c is lit.', 'Drop the gold on 5c.'],
          refutations: { 'N*5e': 'The pawn takes your knight, and the fork is gone. Check the landing square before you fork.' },
          solved: 'Check the landing square before you fork.',
        },
      },
    },
    '6.2': {
      title: 'Pins and skewers',
      idea: [
        { caption: 'A pin: a piece cannot step off the line, because that would expose its king. Your rook pins the silver to its king on 5a.',
          note: 'Your rook on 5i. Their silver on 5e stands in front of the king on 5a.' },
        { caption: 'Bishops pin along diagonals. Here the gold shields its king on 2a.',
          note: 'Your bishop on 7f. Their gold on 4c stands in front of the king on 2a.' },
        { caption: 'A skewer: a check on the king, and when it steps aside, the piece behind it falls.',
          note: 'Your rook moves from 4f to 3f and checks the king on 3b. Their rook on 3a, behind the king, is ringed.' },
      ],
      exercises: {
        'ch6.pin.rook': {
          prompt: 'Tap the pinned piece.',
          hints: ['Follow your rook’s line to the king. What stands in between?', 'The square on the line is lit.', 'Tap the ringed piece.'],
          miss: 'Not that one. Look along your rook’s file toward the king.',
          solved: 'The silver is pinned. If it leaves file 5, your rook attacks the king.',
        },
        'ch6.pin.bishop': {
          prompt: 'Tap the pinned piece.',
          hints: ['Follow your bishop’s diagonal to the king.', 'The square on the diagonal is lit.', 'Tap the ringed piece.'],
          miss: 'Look along your bishop’s diagonal toward the king.',
          solved: 'The gold is pinned. It can’t leave the diagonal without exposing its king.',
        },
        'ch6.pin.lance': {
          prompt: 'Tap the pinned piece.',
          hints: ['Lances attack straight up a file. Which file is your lance on?', 'The square on the file is lit.', 'Tap the ringed piece.'],
          miss: 'Look up your lance’s file toward the king.',
          solved: 'The knight cannot jump without exposing its king.',
        },
        'ch6.skewer.rook': {
          prompt: 'Check the king and win the rook behind it.',
          hints: ['Their rook sits right behind their king. Which check lines them up?', 'Your rook and 3f are lit.', 'Check from 3f, then take on 3a.'],
          solved: 'The king had to move, and the rook behind it fell.',
        },
        'ch6.pin.two-blockers': {
          prompt: 'Tap the pinned piece.',
          hints: ['A pin needs exactly one piece between attacker and king. Check both lines.', 'The square on the bishop’s diagonal is lit.', 'Tap the ringed piece.'],
          miss: 'Two pieces stand on your rook’s file, so neither is pinned. Look for a line with exactly one.',
          solved: 'On the file, two blockers share the job. On the diagonal, the knight stands alone.',
        },
      },
    },
    '6.3': {
      title: 'The striking pawn',
      idea: [
        { caption: 'Striking pawn (tataki no fu): a pawn dropped right in front of a piece attacks it. If the piece stays, the pawn can take it.',
          note: 'A pawn from your hand drops on 5e, in front of their silver on 5d.' },
        { caption: 'The best drop square is one where you can take back. If the silver takes, your gold takes the silver.',
          note: 'Dashed: their silver on 5d takes your pawn on 5e. Your gold on 5f can recapture.' },
      ],
      exercises: {
        'ch6.strike.silver': {
          prompt: 'Strike the silver with a pawn.',
          hints: ['Which square is directly in front of the silver? Is it defended?', 'Square 5e is lit.', 'Drop on 5e.'],
          solved: 'Your pawn attacks the silver. If the silver takes it, your gold takes the silver.',
        },
        'ch6.strike.gold': {
          prompt: 'Strike the gold with a pawn.',
          hints: ['Which square is directly in front of the gold? Who defends it?', 'Square 7e is lit.', 'Drop on 7e.'],
          solved: 'Your bishop defends the pawn, so taking it costs the gold.',
        },
        'ch6.strike.rook': {
          prompt: 'Strike the rook with a pawn.',
          hints: ['Which square is directly in front of the rook? Who defends it?', 'Square 2d is lit.', 'Drop on 2d.'],
          solved: 'Your pawn attacks the rook, and your gold protects the pawn.',
        },
        'ch6.strike.file-trap': {
          prompt: 'Strike one of these pieces with a legal pawn drop.',
          hints: ['You already have a pawn on file 6. Which file is still open for a drop?', 'Square 4d is lit.', 'Drop on 4d.'],
          miss: 'This puzzle needs a legal pawn drop that attacks a piece. File 6 already has your pawn, so no pawn can drop there.',
          solved: 'The silver looked like the target, but only the rook could legally be struck.',
        },
      },
    },
    '6.4': {
      title: 'The dangling pawn',
      idea: [
        { caption: 'Dangling pawn (tarefu): a pawn dropped where its next step can promote, usually just short of the zone.',
          note: 'A pawn from your hand drops on 5d.' },
        { caption: 'A tokin moves like a gold, but if it is captured, your opponent gets only a pawn.',
          note: 'Your pawn steps from 5d to 5c and promotes.' },
      ],
      exercises: {
        'ch6.dangle.middle': {
          prompt: 'Drop a pawn, then make a tokin on 5c.',
          hints: ['A pawn may promote when it steps into rank c. Where should it start?', 'Square 5d is lit.', 'Drop on 5d, then step to 5c and promote.'],
          solved: 'Two moves, one tokin.',
        },
        'ch6.dangle.in-zone': {
          prompt: 'Drop a pawn, then make a tokin on 7b.',
          hints: ['A pawn already inside the zone may promote on its next step.', 'Square 7c is lit.', 'Drop on 7c, then step to 7b and promote.'],
          missFor: { '7c7b': 'Your pawn reached 7b without promoting. Take back and promote it to make a tokin.' },
          solved: 'Inside the zone, every step can promote.',
        },
        'ch6.dangle.advance': {
          prompt: 'Make a tokin on 3c with the pawn you already have.',
          hints: ['Your pawn on 3e is two steps from 3c.', 'Your pawn and 3d are lit.', 'Step to 3d, then to 3c and promote.'],
          solved: 'No drop needed. A pawn already on the board can make the same threat.',
        },
        'ch6.dangle.guarded-trap': {
          prompt: 'Drop a pawn that can promote on 4c next move, where it can’t be taken first.',
          hints: ['Their pawn on 6c attacks one square. Which one?', 'Square 4d is lit.', 'Drop on 4d, then promote on 4c.'],
          refutations: { 'P*6d': 'Their pawn takes yours. Find a square where the pawn is safe and can still promote on 4c.' },
          solved: 'Before you dangle, check who can take the pawn.',
        },
      },
    },
    '6.5': {
      title: 'Stopping a fork',
      idea: [
        { caption: 'Your opponent holds a knight. Some squares would let it land and hit two pieces at once.',
          note: 'Dashed: a knight from their hand could drop on 4e, attacking your rook on 5g and gold on 3g.' },
        { caption: 'A fork can be stopped before it happens: by moving one target, or by guarding the landing square.',
          note: 'Dashed: a knight from their hand could drop on 4e. Your gold steps from 3g to 2g, out of reach. Or your other gold steps from 4g to 4f, guarding 4e.' },
      ],
      exercises: {
        'ch6.defend-fork.move': {
          prompt: 'The opponent threatens a knight fork. Stop it.',
          hints: ['Where would the knight land, and which two pieces would it hit?', 'Your gold on 3g and 2g are lit.', 'Step the gold to 2g.'],
          miss: 'That left the knight a square where it hits both pieces.',
          solved: 'No square left where one knight hits both.',
        },
        'ch6.defend-fork.other-wing': {
          prompt: 'The opponent threatens a knight fork. Stop it.',
          hints: ['Find the knight’s fork square first, then decide which piece to move.', 'Your gold and 4g are lit.', 'Step the gold to 4g.'],
          miss: 'That left the knight a square where it hits both pieces.',
          solved: 'One target stepped out of the knight’s pattern.',
        },
        'ch6.defend-fork.take-knight': {
          prompt: 'The knight threatens a fork. Deal with it.',
          hints: ['Before you move a target, can you simply take the knight?', 'Your rook and the knight are lit.', 'Take the knight on 6c.'],
          miss: 'That left the knight a move that hits both pieces.',
          solved: 'The fork is gone. Taking the attacker is often the simplest defense.',
        },
        'ch6.defend-fork.guard-trap': {
          prompt: 'The opponent threatens a knight fork. Stop it.',
          hints: ['Can one of your golds cover the landing square?', 'Your gold on 4g and 4f are lit.', 'Step the gold to 4f.'],
          refutations: { '9i8h': 'The knight lands on 4e and attacks both pieces. Your king move did nothing to stop it.' },
          miss: 'That left the knight a square where it hits both pieces.',
          solved: 'No safe fork is left for the knight.',
        },
      },
    },
  },
};
