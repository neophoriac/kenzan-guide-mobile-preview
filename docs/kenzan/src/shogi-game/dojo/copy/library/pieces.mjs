// Library copy · Pieces (P1–P4).
// Authored by the designer. Wire it in without rewording. Schema and keys: ./README.md.

export default {
  P1: {
    title: 'Silver and gold (Gin and Kin)',
    goal: 'A silver moves one square diagonally any way or straight ahead. A gold moves one square any way except diagonally back. Use each one’s strength.',
    about: {
      why: 'Silver and gold look alike but defend differently. The silver reaches backward on its diagonals; the gold guards the squares beside it.',
      watch: 'Neither moves far. Before you drop one, check what can take it on its new square.',
    },
    lines: {
      main: {
        name: 'A silver forks two pieces',
        moves: {
          '1 S*4b': { ask: 'Where can a silver attack both the rook on 5c and the gold on 3c?', say: 'The silver on 4b attacks 5c and 3c with its two back diagonals. Neither the gold nor the rook can take it there.' },
          '2 5c5d': { label: 'The rook moves away', say: 'White saves the rook. The gold is still in your silver’s reach.' },
          '3 4b3c+': { ask: 'The rook escaped. What can the silver take?', say: 'The silver steps diagonally back, takes the gold and promotes.' },
        },
        finish: 'The example stops here. The silver’s back diagonals hit two pieces, and one of them fell.',
      },
      'main#r2-3c3d-2u4rwy': {
        name: 'The gold moves away',
        moves: {
          '2 3c3d': { label: 'The gold moves away', say: 'White moves the gold out of attack. The rook is still on the silver’s other diagonal.' },
          '3 4b5c+': { ask: 'The gold escaped. What can the silver take?', say: 'The silver takes the rook and promotes.' },
        },
        finish: 'The example stops here. White saved the gold, so the silver won the rook.',
      },
      'ex-1': {
        name: 'A silver against a knight',
        context: 'A new position: White’s knight on 2d can jump onto either of your pawns.',
        moves: {
          '1 S*2e': { ask: 'White’s knight could jump to 1f or 3f. Where does one silver cover both?', say: 'The silver on 2e attacks the knight, and its back diagonals cover both 1f and 3f.' },
          '2 2d3f': { label: 'The knight takes on 3f', say: 'The knight jumps to 3f and takes your pawn.' },
          '3 2e3f': { ask: 'Which piece takes the knight back?', say: 'The silver takes back on 3f with its back diagonal. A pawn could never make that capture.' },
        },
        finish: 'The example stops here. One silver covered both of the knight’s jumps.',
      },
      'ex-1#r2-2d1f-fvfsip': {
        name: 'The knight jumps to the edge',
        moves: {
          '2 2d1f': { label: 'The knight takes on 1f', say: 'The knight jumps the other way and takes your pawn on 1f.' },
          '3 2e1f': { ask: 'Which piece takes the knight back?', say: 'The silver takes back on 1f with its other back diagonal.' },
        },
        finish: 'The example stops here. Whichever way the knight jumped, the silver took it.',
      },
      'ex-2': {
        name: 'A gold guards from the side',
        context: 'A new position: White’s bishop on 3g attacks your silver on 4h.',
        moves: {
          '1 6i5h': { ask: 'Which piece can step beside your silver and guard it?', say: 'The gold steps to 5h, right beside the silver. A gold guards sideways; a silver can’t.' },
          '2 3g4h+': { label: 'The bishop takes', say: 'White’s bishop takes the silver and promotes. Your gold guards the square.' },
          '3 5h4h': { ask: 'Which piece takes the horse?', say: 'The gold takes it. You traded a silver for a bishop.' },
        },
        finish: 'The example stops here. The gold’s sideways guard made the capture cost White its bishop.',
      },
      'ex-2#r2-3g2f-1k02aat': {
        name: 'The bishop pulls back',
        moves: {
          '2 3g2f': { label: 'The bishop pulls back', say: 'White pulls the bishop back to 2f instead. It still aims at 4h.' },
          '3 4h5g': { ask: 'Where can the silver advance with the gold guarding it?', say: 'The silver steps to 5g, right in front of the gold, which guards it.' },
        },
        finish: 'The example stops here. Silver and gold moved forward together.',
      },
    },
    accepted: {
      'a01 3 4b3c': 'Taking the gold without promoting works too, and the silver keeps its back diagonals.',
    },
    punish: {
      'main 1 S*4d': ['White’s gold takes your silver. On 4d it stood diagonally in front of the gold.'],
      'ex-1 1 P*2e': ['White’s knight takes your pawn on 3f. A pawn on 2e attacks the knight but guards neither pawn.'],
      'ex-2 1 7i7h': ['White’s bishop takes your silver and promotes. Nothing guarded 4h.'],
    },
  },

  P2: {
    title: 'Pawn and lance (Fu and Kyō)',
    goal: 'A pawn moves one square straight ahead; a lance moves any distance straight ahead. Promote a pawn, then attack down a file with a lance.',
    about: {
      why: 'A pawn that promotes becomes a tokin, which moves like a gold. A lance can attack a whole file from far away.',
      watch: 'A lance can only move forward. Drop it where nothing can take it.',
    },
    lines: {
      main: {
        name: 'Promote the pawn',
        moves: {
          '1 P*4d': { ask: 'Which drop square does your bishop protect, one step from promotion?', say: 'The pawn on 4d can step to 4c next and promote. Your bishop on 6b guards 4d.' },
          '2 9a8a': { label: 'White moves the king', say: 'White moves the king and leaves the promotion square open.' },
          '3 4d4c+': { ask: 'Push the pawn into the promotion zone. Promote?', say: 'The pawn promotes to a tokin on 4c. It now attacks the silver on 3c beside it.' },
        },
        finish: 'The example stops here. The pawn became a tokin, which can attack sideways.',
      },
      'main#r2-3c4d-1njoxyn': {
        name: 'The silver takes the pawn',
        moves: {
          '2 3c4d': { label: 'The silver takes the pawn', say: 'White’s silver takes the pawn and lands on your bishop’s diagonal.' },
          '3 6b4d+': { ask: 'The silver took the pawn. Which piece takes the silver?', say: 'Your bishop takes the silver and promotes.' },
        },
        finish: 'The example stops here. The pawn cost White a silver.',
      },
      'ex-1': {
        name: 'Attack down the file with a lance',
        context: 'A new position: White’s knight sits on 1a, at the end of an open file.',
        moves: {
          '1 L*1f': { ask: 'Where can a lance attack the knight on 1a from out of the gold’s reach?', say: 'The lance on 1f attacks all the way up the file to the knight. White’s gold on 2b can’t reach it.' },
          '2 5a6a': { label: 'White leaves the knight', say: 'White moves the king and leaves the knight on the open file.' },
          '3 1f1a+': { ask: 'The file is open. What can the lance take?', say: 'The lance runs up the file, takes the knight and must promote: on the last rank it would have no move left.' },
        },
        finish: 'The example stops here. The lance used the whole file to win the knight.',
      },
      'ex-1#r2-1a2c-1i8xin4': {
        name: 'The knight jumps away',
        moves: {
          '2 1a2c': { label: 'The knight jumps away', say: 'The knight jumps off the file to 2c.' },
          '3 P*1d': { ask: 'The knight escaped. How can your lance still help on this file?', say: 'You drop a pawn on 1d. Your lance on 1f guards it from a distance.' },
        },
        finish: 'The example stops here. Even without a capture, the lance protects a pawn up the file.',
      },
      'ex-1#r2-1a2c-1iswq12': {
        name: 'Lance on 1d: the knight jumps away',
        moves: {
          '1 L*1d': { ask: 'Which drop square nearest the knight lets your lance attack it from out of the gold’s reach?', say: 'The lance on 1d attacks up the file to the knight. White’s gold on 2b reaches only as far as 1c.' },
          '2 1a2c': { label: 'The knight jumps away', say: 'The knight jumps off the file to 2c.' },
          '3 P*1c': { ask: 'The knight escaped. How can your lance still help on this file?', say: 'You drop a pawn on 1c, right in front of your lance, which guards it.' },
        },
        finish: 'The example stops here. Your lance guards the pawn in front of it.',
      },
    },
    accepted: {
      'a01 1 L*1d': 'Dropping the lance on 1d works too. The gold reaches only as far as 1c.',
      'a01 3 1d1a+': { ask: 'The file is open. What can the lance take?', say: 'The lance takes the knight and must promote.' },
    },
    punish: {
      'main 1 P*3d': ['White’s silver takes your pawn on 3d. Your bishop doesn’t guard that square.'],
      'ex-1 1 L*1c': ['White’s gold takes your lance on 1c. Dropped that close, it was in the gold’s reach.'],
    },
  },

  P3: {
    title: 'Knight and king (Kei and Gyoku)',
    goal: 'A knight jumps two squares forward and one to the side, over anything in between. A king moves one square any way. Use both.',
    about: {
      why: 'A knight’s jump can’t be blocked, and it can attack two pieces at once. A king can defend too, when the square it steps onto is safe.',
      watch: 'A knight can’t move backward. Land it where it’s protected.',
    },
    lines: {
      main: {
        name: 'A knight forks two pieces',
        moves: {
          '1 5g4e': { ask: 'Where can your knight land, protected, attacking two pieces?', say: 'The knight jumps over your pawns to 4e. Your pawn on 4f protects it, and it attacks the silver on 3c and the gold on 5c.' },
          '2 5c5b': { label: 'The gold retreats', say: 'White saves the gold. The silver is still in reach.' },
          '3 4e3c+': { ask: 'Which piece can the knight take now?', say: 'The knight takes the silver and promotes.' },
        },
        finish: 'The example stops here. The knight fork won the silver.',
      },
      'main#r2-3c2b-2nwyea': {
        name: 'The silver retreats',
        moves: {
          '2 3c2b': { label: 'The silver retreats', say: 'White pulls the silver back. The gold is still in reach.' },
          '3 4e5c+': { ask: 'Which piece can the knight take now?', say: 'The knight takes the gold and promotes.' },
        },
        finish: 'The example stops here. White saved the silver, so the knight won the gold.',
      },
      'ex-1': {
        name: 'The king defends',
        context: 'A new position: White’s pawn on 7f attacks your silver on 7g, and White’s gold protects the pawn.',
        moves: {
          '1 7i7h': { ask: 'Which king move guards your silver’s square without stepping into attack?', say: 'The king steps to 7h, right behind the silver. White’s gold can’t reach 7h.' },
          '2 7f7g+': { label: 'The pawn takes the silver', say: 'White’s pawn takes your silver and promotes, giving check.' },
          '3 7h7g': { ask: 'Does anything protect the tokin on 7g?', say: 'No, so your king takes it.' },
        },
        finish: 'The example stops here. The king took back safely, because nothing attacked 7g.',
      },
      'ex-1#r2-8e9e-2lvuz6': {
        name: 'The gold steps away',
        moves: {
          '2 8e9e': { label: 'The gold steps away', say: 'White moves the gold to 9e. It no longer protects the pawn on 7f.' },
          '3 7g7f': { ask: 'The pawn lost its guard. What can your silver do?', say: 'The silver takes the pawn on 7f. The gold is too far away to take back.' },
        },
        finish: 'The example stops here. A capture that wasn’t safe a move ago now wins a pawn.',
      },
    },
    accepted: {
      'a01 3 4e3c': 'Taking the silver without promoting works too, though from 3c the knight can jump only once more.',
      'a02 1 7i6h': 'Stepping to 6h guards 7g too, and White’s gold can’t reach it.',
      'a02 3 6h7g': { ask: 'Does anything protect the tokin on 7g?', say: 'No, so your king takes it.' },
      'a03 1 7i8h': 'Stepping to 8h guards 7g too, and White’s gold can’t reach it.',
      'a03 3 8h7g': { ask: 'Does anything protect the tokin on 7g?', say: 'No, so your king takes it.' },
    },
    punish: {
      'main 1 5g6e': ['White’s pawn on 6d takes your knight. On 6e nothing protected it.'],
      'ex-1 1 7g7f': ['White’s gold takes your silver on 7f. The pawn was protected.'],
    },
  },

  P4: {
    title: 'Rook and bishop (Hisha and Kaku)',
    goal: 'A rook moves any distance straight; a bishop any distance diagonally. Attack two pieces at once from outside their reach.',
    about: {
      why: 'Long-range pieces are strongest where two of their lines cross. From one square they can threaten two targets.',
      watch: 'Drop them out of capture range. A rook or bishop right next to an enemy piece can simply be taken.',
    },
    lines: {
      main: {
        name: 'A rook forks two pieces',
        moves: {
          '1 R*4e': { ask: 'Where does a rank through one target cross a file through the other?', say: 'The rook on 4e attacks the silver on 6e along the rank and the gold on 4c up the file.' },
          '2 6e7d': { label: 'The silver leaves the rank', say: 'White moves the silver off the rank. The gold is still on your rook’s file.' },
          '3 4e4c+': { ask: 'What can the rook take now?', say: 'The rook takes the gold and promotes to a dragon.' },
        },
        finish: 'The example stops here. The rook forked two pieces from where two lines crossed.',
      },
      'main#r2-4c3c-1aeg116': {
        name: 'The gold steps aside',
        moves: {
          '2 4c3c': { label: 'The gold steps aside', say: 'White moves the gold off the file. The silver is still on your rook’s rank.' },
          '3 4e6e': { ask: 'What can the rook take now?', say: 'The rook takes the silver along the rank.' },
        },
        finish: 'The example stops here. White saved the gold, so the rook won the silver.',
      },
      'ex-1': {
        name: 'A bishop forks two pieces',
        context: 'A new position: White’s rook and gold stand on rank b.',
        moves: {
          '1 B*4d': { ask: 'Which bishop drop attacks both the rook and the gold, out of the pawn’s reach?', say: 'The bishop on 4d attacks the rook on 2b through 3c and the gold on 6b through 5c. White’s pawn can’t reach 4d.' },
          '2 2b2a': { label: 'The rook steps away', say: 'White saves the rook. The gold is still on your bishop’s other diagonal.' },
          '3 4d6b+': { ask: 'What can the bishop take now?', say: 'The bishop takes the gold and promotes to a horse.' },
        },
        finish: 'The example stops here. The bishop forked two pieces on two diagonals.',
      },
      'ex-1#r2-6b7b-8dsly5': {
        name: 'The gold steps away',
        moves: {
          '2 6b7b': { label: 'The gold steps away', say: 'White moves the gold off the diagonal. The rook is still in line.' },
          '3 4d2b+': { ask: 'What can the bishop take now?', say: 'The bishop takes the rook and promotes. The pawn on 3b can’t take sideways.' },
        },
        finish: 'The example stops here. White saved the gold, so the bishop won the rook.',
      },
    },
    accepted: {
      'a01 1 R*6c': 'Dropping on 6c works too: the gold is on its rank and the silver on its file.',
      'a01 3 6c4c+': { ask: 'The silver moved. What can the rook take?', say: 'The rook takes the gold across the rank and promotes.' },
    },
    punish: {
      'main 1 R*4d': ['White’s gold takes your rook on 4d. It was right in the gold’s reach.'],
      'ex-1 1 B*3c': ['White’s pawn takes your bishop on 3c. One square closer, it was in the pawn’s reach.'],
    },
  },
};
