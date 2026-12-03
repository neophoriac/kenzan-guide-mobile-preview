// Library copy · Middle game (M1–M22, H1, H2, H4, H6).
// Authored by the designer. Wire it in without rewording. Schema and keys: ./README.md.

export default {
  M1: {
    title: 'Lure a defender away',
    goal: 'Win the bishop on 6c. Its only defender is the gold beside it, so give that gold something else to do.',
    about: {
      why: 'A piece is only as safe as its defenders. Pull the defender away, and the piece it guarded falls.',
      watch: 'Taking the bishop at once fails: the gold takes your rook. Lure the gold first.',
    },
    lines: {
      main: {
        name: 'The gold takes the pawn',
        moves: {
          '1 P*5d': { ask: 'Which square lets a pawn attack the gold that guards the bishop?', say: 'The pawn on 5d attacks the gold on 5c.' },
          '2 5c5d': { label: 'The gold takes the pawn', say: 'The gold takes the pawn. From 5d it can’t reach 6c, because a gold can’t step diagonally backward.' },
          '3 6h6c+': { ask: 'The bishop has lost its defender. Which piece takes it?', say: 'Your rook takes the bishop and promotes to a dragon. Nothing can take it back.' },
        },
        finish: 'The example stops here. Luring the gold away won the bishop.',
      },
      'main#r2-6c7b-1sjemy6': {
        name: 'The bishop runs',
        moves: {
          '2 6c7b': { label: 'The bishop steps away', say: 'White moves the bishop off your rook’s file and leaves the gold where it was.' },
          '3 5d5c+': { ask: 'The bishop escaped. What did White leave behind?', say: 'Your pawn takes the gold and promotes. The bishop on 7b can’t reach 5c.' },
        },
        finish: 'The example stops here. White saved the bishop, so your pawn won the gold instead.',
      },
    },
    accepted: {
      'a01 3 5d5c': 'Taking the gold without promoting wins it too.',
      'a02 3 6h6c': 'Taking the bishop without promoting wins it too.',
    },
    punish: {
      'main 1 6h6c+': ['The gold takes your dragon. The bishop was defended, so the capture cost you your rook. Lure the gold away first.'],
      'main 1 6h6c': ['The gold takes your rook. The bishop was defended, so the capture cost you your rook. Lure the gold away first.'],
    },
  },

  M2: {
    title: 'Fork two pieces with a silver',
    goal: 'Drop a silver where it attacks White’s gold and rook at the same time, on a square neither can take.',
    about: {
      why: 'A fork attacks two targets at once. To save both pieces, White needs a single move that answers both threats.',
      watch: 'Make sure the forking piece is safe. A silver on 4f also attacks both, but the gold can take it there.',
    },
    lines: {
      main: {
        name: 'White saves the rook',
        moves: {
          '1 S*4d': { ask: 'Where can a silver attack both the gold and the rook without being taken?', say: 'The silver on 4d attacks the rook on 3e and the gold on 5e with its two back diagonals.' },
          '2 3e3b': { label: 'White saves the rook', say: 'White pulls the rook back to 3b. The gold is still in your silver’s reach.' },
          '3 4d5e': { ask: 'The rook escaped. What’s left to take?', say: 'The silver takes the gold, and the gold goes into your hand.' },
        },
        finish: 'The example stops here. The fork won the gold.',
      },
      'main#r2-5e4e-1675r4': {
        name: 'The gold guards the rook',
        moves: {
          '2 5e4e': { label: 'The gold steps beside the rook', say: 'White’s gold steps to 4e. It guards the rook from beside it, and it attacks your silver.' },
          '3 4d4c+': { ask: 'Your silver is attacked, and the two targets now protect each other. Where can it retreat safely?', say: 'The silver steps back to 4c and promotes, out of the gold’s reach and off the rook’s file.' },
        },
        finish: 'The example stops here. The rook and gold protected each other, so you saved your silver.',
      },
      'main#r2-5e5f-1675r4': {
        name: 'White saves the gold',
        moves: {
          '2 5e5f': { label: 'The gold runs forward', say: 'White moves the gold to 5f. It’s safe there, but the rook is left unguarded.' },
          '3 4d3e': { ask: 'The gold escaped. What’s left to take?', say: 'The silver takes the rook, the bigger prize.' },
        },
        finish: 'The example stops here. White saved the gold, so the fork won the rook.',
      },
    },
    accepted: {
      'a01 3 4d4c': 'Retreating to 4c without promoting is just as safe.',
      'a02 3 4d5c': 'Retreating to 5c is safe too: out of the gold’s reach and away from the rook.',
      'a03 3 4d5c+': 'Retreating to 5c and promoting is safe too.',
    },
    punish: {
      'main 1 S*4f': ['White’s gold takes your silver on 4f. A fork only works when the forking piece is safe.'],
      'main#r2-5e4e-1675r4 3 4d3c': ['White’s rook takes your silver. The square 3c is on the rook’s file.'],
    },
  },

  M3: {
    title: 'Discovered check',
    goal: 'Move the silver off your bishop’s diagonal so the bishop gives check, and use the same move to attack the rook.',
    about: {
      why: 'In a discovered check, the piece that moves isn’t the one giving check. White must deal with the check first, so the moved piece’s own threat often lands.',
      watch: 'Choose a square where the silver also blocks the rook. From 3c, White could block the check with the rook on 4d.',
    },
    lines: {
      main: {
        name: 'Uncover the check from 4c',
        moves: {
          '1 4d4c': { ask: 'Which square uncovers the bishop’s check and attacks the rook?', say: 'The silver steps to 4c. Your bishop now checks the king, the silver attacks the rook on 4b, and it also stops the rook from coming down to 4d to block.' },
          '2 7a8a': { say: 'White’s king steps off the diagonal. The rook is left behind.' },
          '3 4c4b+': { ask: 'White answered the check. What can the silver take now?', say: 'The silver takes the rook and promotes.' },
        },
        finish: 'The example stops here. The discovered check won the rook.',
      },
    },
    accepted: {
      'a01 1 4d4c+': 'Promoting on 4c works too. The bishop still checks, and the promoted silver still attacks the rook.',
      'a01 3 4c4b': { ask: 'White answered the check. What can your promoted silver take?', say: 'It takes the rook.' },
      'a02 1 4d3c': 'Stepping to 3c also uncovers the check and attacks the rook. It gives White an extra defense, though: the rook could block on 4d.',
      'a02 3 3c4b+': { ask: 'White moved the king instead of blocking. What can the silver take?', say: 'The silver takes the rook and promotes.' },
      'a03 3 3c4b': 'Taking the rook without promoting works too.',
      'a04 1 4d3c+': 'Promoting on 3c also uncovers the check and attacks the rook, but the rook could block on 4d.',
      'a04 3 3c4b': { ask: 'White moved the king instead of blocking. What can your promoted silver take?', say: 'It takes the rook.' },
      'a05 3 4c4b': 'Taking the rook without promoting works too.',
    },
  },

  M4: {
    title: 'Turn a spare pawn into a tokin',
    goal: 'Drop a pawn one step short of the promotion zone. Next move it can step in and promote on a square your bishop protects.',
    about: {
      why: 'A promoted pawn, a tokin, moves like a gold. If it’s captured, your opponent gets back only a pawn.',
      watch: 'A pawn dropped straight into the far three ranks arrives unpromoted. Drop it one rank short, then push it in.',
    },
    lines: {
      main: {
        name: 'Drop, push and promote',
        moves: {
          '1 P*6d': { ask: 'Which drop lets a pawn step into promotion next move, onto a square your bishop guards?', say: 'The pawn on 6d can step to 6c and promote next. Your bishop on 9f guards 6c.' },
          '2 1c1d': { say: 'White spends its move on the far edge.' },
          '3 6d6c+': { ask: 'Push the pawn into the promotion zone. Promote?', say: 'The pawn promotes to a tokin on 6c. It attacks the gold on 5b, and your bishop protects it.' },
        },
        finish: 'The example stops here. A spare pawn became a protected tokin next to White’s gold.',
      },
    },
  },

  M5: {
    title: 'Skewer with a lance',
    goal: 'Use your lance to check the king, so the rook behind it is left exposed.',
    about: {
      why: 'A skewer attacks a valuable piece with another standing behind it on the same line. When the front piece moves, the one behind falls.',
      watch: 'Drop the lance at a distance. Right next to the king, on 6f, the king just takes it.',
    },
    lines: {
      main: {
        name: 'Check from 6g',
        moves: {
          '1 L*6g': { ask: 'Where can a lance check the king along file 6 without being taken?', say: 'The lance checks from 6g. The king can’t reach it there, and the rook stands behind the king on the same file.' },
          '2 6e5f': { say: 'The king steps off file 6 and leaves the rook behind.' },
          '3 6g6c+': { ask: 'The king moved. What can the lance reach now?', say: 'The lance runs up the file, takes the rook and promotes.' },
        },
        finish: 'The example stops here. The skewer won the rook.',
      },
    },
    accepted: {
      'a01 1 L*6h': 'Dropping on 6h checks from a safe distance too.',
      'a01 3 6h6c+': { ask: 'The king moved. What can the lance reach now?', say: 'The lance runs up the file, takes the rook and promotes.' },
      'a02 3 6h6c': 'Taking the rook without promoting works too.',
      'a03 1 L*6i': 'Dropping on 6i works too. A lance reaches as far as its file is open.',
      'a03 3 6i6c+': { ask: 'The king moved. What can the lance reach now?', say: 'The lance runs all the way up the file, takes the rook and promotes.' },
      'a04 3 6i6c': 'Taking the rook without promoting works too.',
      'a05 3 6g6c': 'Taking the rook without promoting works too.',
    },
    punish: {
      'main 1 L*6f': ['The king takes your lance. Right next to the king, nothing protected it.'],
    },
  },

  M6: {
    title: 'Block a check with a guarded pawn',
    goal: 'A dragon checks your king along the back rank. Block it with a pawn on a square you can defend.',
    about: {
      why: 'Any block stops the check for now. If the block is unguarded, the dragon can take it and check again; a guarded block lets you take back.',
      watch: 'Two squares work: 6i, which your gold guards, and 7i, right beside your king. A pawn on 5i or 4i blocks once but can’t be defended.',
    },
    lines: {
      main: {
        name: 'Block on 6i',
        moves: {
          '1 P*6i': { ask: 'Which block on the back rank can your gold defend?', say: 'The pawn blocks on 6i. If the dragon takes it, your gold takes back.' },
          '2 3i6i': { say: 'The dragon takes the pawn and checks again, right in front of your gold.' },
          '3 6h6i': { ask: 'The dragon stands on a square your gold guards. Which piece takes it?', say: 'The gold steps back and takes the dragon. A captured piece loses its promotion, so you now hold a rook.' },
        },
        finish: 'The example stops here. The defended block won the dragon.',
      },
    },
    accepted: {
      'a01 1 P*7i': 'Blocking on 7i works too. The pawn stands right beside your king, which can take back.',
      'a01 2 3i7i': 'The dragon takes the pawn and checks again, right beside your king.',
      'a01 3 8i7i': { ask: 'The dragon is next to your king. Does anything protect it?', say: 'Nothing does, so your king takes the dragon.' },
    },
    punish: {
      'main 1 P*4i': ['The dragon takes the pawn and checks again. Nothing of yours can reach 4i.'],
      'main 1 P*5i': ['The dragon takes the pawn and checks again. Nothing of yours can reach 5i.'],
    },
  },

  M7: {
    title: 'Knight fork',
    goal: 'Jump your knight to a square where it attacks the king and the rook at once.',
    about: {
      why: 'A knight fork is hard to see coming: the knight jumps over pieces and attacks in an unusual shape.',
      watch: 'Don’t promote on the first jump. A promoted knight moves like a gold and loses its fork.',
    },
    lines: {
      main: {
        name: 'Fork from 5c',
        moves: {
          '1 6e5c': { ask: 'From which square could the knight attack both 4a and 6a?', say: 'The knight jumps to 5c and stays unpromoted. It checks the king on 4a and attacks the rook on 6a.' },
          '2 4a3a': { say: 'The king steps out of check. The rook is still in reach.' },
          '3 5c6a+': { ask: 'What can the knight take now?', say: 'The knight takes the rook and has to promote: on the last rank it would have no move left.' },
        },
        finish: 'The example stops here. Keeping the knight unpromoted made the fork possible.',
      },
    },
    punish: {
      'main 1 6e5c+': ['Promoted, the knight moves like a gold: no check, no fork. White’s rook steps to 5a and attacks it. Leave the knight unpromoted so it can jump again.'],
    },
  },

  M8: {
    title: 'Capture past a pinned defender',
    goal: 'Take White’s bishop. The silver that seems to guard it is pinned and can’t take back.',
    about: {
      why: 'A pinned piece can’t leave the line between the attacker and its king, so it can’t defend anything off that line.',
      watch: 'Once the king steps aside, the pin is gone. Take the freed silver before it gets away.',
    },
    lines: {
      main: {
        name: 'Take the bishop, then the silver',
        moves: {
          '1 3e4d': { ask: 'The bishop on 4d looks protected by the silver on 5c. Is it really?', say: 'Your silver takes the bishop. White’s silver can’t take back: leaving 5c would expose its king to your rook.' },
          '2 5a6a': { say: 'The king steps off file 5. The silver is free again, but you move first.' },
          '3 4d5c+': { ask: 'The pin is gone. Which piece can you take before it escapes?', say: 'Your silver takes the silver on 5c and promotes. Your rook guards the square.' },
        },
        finish: 'The example stops here. The pinned silver couldn’t defend, and then it couldn’t escape.',
      },
    },
    accepted: {
      'a01 3 4d5c': 'Taking without promoting wins the silver too. Your rook still guards 5c.',
      'a02 3 5h5c+': 'Your rook can take the silver too, and promote. The silver on 4d protects it.',
      'a03 3 5h5c': 'Taking with the rook unpromoted also wins the silver. The silver on 4d protects it.',
    },
  },

  M9: {
    title: 'Joining pawn (Tsugifu)',
    goal: 'Use pawns from your hand to pull White’s pawn down the file, then drop one behind it where it can promote.',
    about: {
      why: 'A pawn can’t move backward. Each time White’s pawn takes, it ends up farther from home and can no longer guard the squares behind it.',
      watch: 'Count the defenders of 2c before you push. If the gold steps to 3b, it can take on 2c, so keep your rook behind the pawn.',
    },
    lines: {
      main: {
        name: 'White keeps taking',
        moves: {
          '1 2e2d': { ask: 'Which move offers your pawn to White’s pawn on 2c?', say: 'The pawn steps to 2d and attacks the pawn on 2c.' },
          '2 2c2d': { say: 'White takes. Its pawn has come one square toward you.' },
          '3 P*2e': { ask: 'Where can you drop a pawn right in front of White’s pawn again?', say: 'You drop a pawn on 2e. If White takes again, its pawn comes one more square forward.' },
          '4 2d2e': { label: 'White takes again', say: 'White takes again. Its pawn now stands on 2e and can’t move back to guard 2d.' },
          '5 P*2d': { ask: 'Where can your last pawn drop behind White’s pawn and threaten to promote?', say: 'The pawn on 2d threatens to step to 2c and promote. White’s pawn can’t turn around, and the gold on 3a doesn’t cover 2c.' },
        },
        finish: 'The example stops here. Your pawn is one step from promoting, and White still has a move to answer.',
      },
      'main#r4-3a3b-c4sdni': {
        name: 'The gold guards 2c',
        moves: {
          '4 3a3b': { label: 'The gold steps to 3b', say: 'White leaves its pawn on 2d and moves the gold to 3b, where it guards 2c.' },
          '5 2e2d': { ask: 'White’s pawn on 2d stands in front of yours. What can you do?', say: 'Your pawn takes on 2d, with the rook behind it. If you push on to 2c later, the gold can take, and your rook can take back.' },
        },
        finish: 'The example stops here. You won back a pawn and kept your rook behind it. Watch the gold before pushing into its reach.',
      },
    },
  },

  M10: {
    title: 'Focal pawn (Shōten no fu)',
    goal: 'Drop a pawn where three White pieces can take it. Whichever one takes, something else comes loose.',
    about: {
      why: 'A focal pawn lands on a square several defenders share. Each capture pulls one defender off its job.',
      watch: 'Read which line changed after the capture. The right follow-up is different every time.',
    },
    lines: {
      main: {
        name: 'The rook takes',
        moves: {
          '1 P*3c': { ask: 'Which square can White’s rook, bishop and knight all take on?', say: 'The pawn on 3c attacks the rook. The rook, the bishop and the knight can each take it.' },
          '2 3b3c': { label: 'The rook takes', say: 'The rook takes. It has left rank b, so it no longer guards the bishop on 2b.' },
          '3 2d2b+': { ask: 'The rook left the bishop. What can your rook take?', say: 'Your rook takes the bishop and promotes. White’s rook on 3c can’t take back diagonally.' },
        },
        finish: 'The example stops here. The rook’s capture left the bishop undefended.',
      },
      'main#r2-2b3c-1g22tqd': {
        name: 'The bishop takes',
        moves: {
          '2 2b3c': { label: 'The bishop takes', say: 'The bishop takes the pawn and clears file 2 in front of your rook.' },
          '3 2d2a+': { ask: 'The bishop left file 2. How far can your rook go?', say: 'Your rook runs to 2a, takes the knight, promotes and gives check. White’s rook on 3b can’t reach 2a.' },
        },
        finish: 'The example stops here. The bishop’s capture opened the file all the way to the back rank.',
      },
      'main#r2-2a3c-1g22tqd': {
        name: 'The knight takes',
        moves: {
          '2 2a3c': { label: 'The knight takes', say: 'The knight takes the pawn. Now it stands between White’s rook and the silver on 3d.' },
          '3 2d3d': { ask: 'The knight now blocks White’s rook. What can your rook take?', say: 'Your rook takes the silver on 3d. The knight on 3c stops the rook from taking back.' },
        },
        finish: 'The example stops here. The knight blocked its own rook, and the silver fell.',
      },
    },
    accepted: {
      'a01 3 2d2a': 'Taking the knight without promoting works too. The rook still gives check.',
      'a02 3 2d2b': 'Taking the bishop without promoting wins it too.',
    },
    punish: {
      'main 1 2d2b': ['White’s rook takes back on 2b. The bishop was guarded, so you traded your rook for it. Drop the pawn first.'],
      'main 1 2d2b+': ['White’s rook takes your dragon on 2b. The bishop was guarded, so you traded your rook for it. Drop the pawn first.'],
      'main 1 2d3d': ['White’s rook takes back on 3d. The silver was guarded too. Drop the pawn first.'],
    },
  },

  M11: {
    title: 'Edge attack: back the lance first',
    goal: 'Open the edge file for your lance, with your knight ready to take back on 9e.',
    about: {
      why: 'An edge attack uses the lance’s long reach. Line up support first, so the trades end in your favor.',
      watch: 'Count the pieces that can take back on each square before you advance.',
    },
    lines: {
      main: {
        name: 'The lances trade',
        moves: {
          '1 9f9e': { ask: 'Which pawn opens the edge file for your lance?', say: 'The edge pawn pushes to 9e. If White takes, your lance’s file opens.' },
          '2 9d9e': { say: 'White takes on 9e.' },
          '3 9i9e': { ask: 'Which piece takes back up the open file?', say: 'The lance takes on 9e. Your knight on 8g also covers 9e, so the lance isn’t lost for nothing.' },
          '4 9a9e': { label: 'White’s lance trades', say: 'White’s lance comes down the file and takes yours.' },
          '5 8g9e': { ask: 'Which piece takes back on 9e?', say: 'The knight takes White’s lance. The lances traded, and your knight now stands on the edge.' },
        },
        finish: 'The example stops here. Your knight finished the trade on the edge.',
      },
      'main#r4-P*9c-v336s9': {
        name: 'White blocks with a pawn',
        moves: {
          '4 P*9c': { label: 'White drops a pawn on 9c', say: 'White drops a pawn on 9c, in front of its lance. If your lance takes it, White’s lance takes back, out of your knight’s reach.' },
          '5 8h9h': { ask: 'Add support behind the lance before you take. Which piece?', say: 'The rook moves to 9h, behind your lance. If the lances trade on 9c, the rook can run up the file and take back.' },
        },
        finish: 'The example stops here. Your rook backs the lance before you push further.',
      },
    },
    punish: {
      'main#r4-P*9c-v336s9 5 9e9c': ['White’s lance takes yours on 9c. Your knight can’t reach that far, so you gave a lance for a pawn.'],
      'main#r4-P*9c-v336s9 5 9e9c+': ['White’s lance takes your promoted lance on 9c. Your knight can’t reach that far, so you gave a lance for a pawn.'],
    },
  },

  M12: {
    title: 'Held-back pawn (Hikae no fu)',
    goal: 'White’s pawn is about to promote on 8g. Drop a pawn one square back, on 8h, so you can take the tokin.',
    about: {
      why: 'A pawn dropped directly in front of an enemy pawn just gets taken. Held one square back, it waits to take whatever arrives.',
      watch: 'If White’s silver comes up to support the promotion, your pawn alone isn’t enough. Bring a gold to back it.',
    },
    lines: {
      main: {
        name: 'White promotes at once',
        moves: {
          '1 P*8h': { ask: 'White’s pawn on 8f wants to promote on 8g. Where can a pawn wait to take it?', say: 'The pawn on 8h leaves 8g empty and guards it.' },
          '2 8f8g+': { label: 'White promotes', say: 'White promotes on 8g. Its silver is too far back to help.' },
          '3 8h8g': { ask: 'Which piece takes the tokin?', say: 'Your pawn takes the tokin.' },
        },
        finish: 'The example stops here. The held-back pawn took the tokin as soon as it appeared.',
      },
      'main#r2-7e7f-1hzka3b': {
        name: 'White’s silver comes up',
        moves: {
          '2 7e7f': { label: 'White’s silver comes up', say: 'White brings the silver to 7f. Now if the pawn promotes and you take, the silver takes back.' },
          '3 6h7h': { ask: 'Which piece can cover 8g before the trade?', say: 'The gold steps to 7h and guards 8g. If the silver ever takes there, the gold takes it.' },
        },
        finish: 'The example stops here. Your gold now backs the pawn, so a trade on 8g works in your favor.',
      },
    },
  },

  M13: {
    title: 'Distant bishop drop (Tōmi no kaku)',
    goal: 'You play Black, as Yasumitsu Sato against Tetsuro Itodani in the 2022 JT Cup. Drop your bishop far from the fight to aim at a loose silver.',
    record: { black: 'Yasumitsu Sato', white: 'Tetsuro Itodani', event: 'First round of the 43rd JT Cup, June 25, 2022' },
    about: {
      why: 'A bishop dropped far away still reaches the front along an open diagonal, and it’s hard for the opponent to chase.',
      watch: 'White can defend the silver with its rook. Then step your silver up to 7d to attack 6c again, and the silvers trade.',
    },
    lines: {
      main: {
        name: 'Sato’s game',
        moves: {
          '1 B*3f': { ask: 'Which bishop drop reaches White’s silver on 6c from far away?', say: 'The bishop on 3f aims at the silver on 6c along the diagonal through 4e and 5d.' },
          '2 8b6b': { say: 'Itodani brings the rook to 6b, behind the silver. Now taking the silver would cost your bishop.' },
          '3 7e7d': { ask: 'Add another attacker on 6c. Which piece steps forward?', say: 'Your silver steps to 7d and attacks 6c too. If White’s silver takes it, your rook takes back.' },
          '4 6c7d': { say: 'White’s silver takes yours on 7d.' },
          '5 7f7d': { ask: 'Which piece takes back?', say: 'Your rook takes back. Each side has won a silver.' },
          '6 S*6c': { say: 'Itodani drops the silver back on 6c. It attacks your rook, and the rook on 6b guards it.' },
          '7 7d7f': { ask: 'Your rook is attacked. Where can it go and stay on file 7?', say: 'The rook steps back to 7f, still on file 7.' },
          '8 5e5f': { say: 'Itodani’s pawn takes yours on 5f. Next move it can promote.' },
          '9 P*7d': { ask: 'Your rook stands on file 7. Which pawn drop can push toward promotion?', say: 'Your pawn on 7d can push to 7c and promote. If White’s silver takes it on 7d first, your rook takes back.' },
        },
        finish: 'The game excerpt stops here. Your bishop still eyes 6c, and your pawn is ready to push. Watch White’s pawn on 5f, which can promote next move.',
      },
      't-pawn-advance': {
        name: 'White pushes the center pawn instead',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 5e5f': { say: 'In this example White pushes the center pawn instead. It takes your pawn and threatens to promote, but the rook stays away from the silver.' },
          '3 3f6c+': { ask: 'The silver is still unguarded. Take it?', say: 'The bishop takes the silver and promotes. White’s rook on 8b can’t reach 6c.' },
        },
        finish: 'The example stops here. The distant bishop won the silver, but White’s pawn on 5f can promote on its next move.',
      },
      'ex-1': {
        name: 'A silver drop instead of the pawn',
        context: 'Starts at move 45, where Sato dropped a pawn on 7d in the game. This published analysis tries a silver drop instead.',
        moves: {
          '1 S*7a': { ask: 'Which silver drop attacks White’s rook on 6b?', say: 'The silver on 7a attacks the rook on 6b with its back diagonal.' },
          '2 6b7b': { say: 'White’s rook slides to 7b, onto your rook’s file.' },
          '3 P*7c': { ask: 'Which pawn drop attacks the rook, with your own rook behind it?', say: 'The pawn on 7c attacks the rook. Your rook on 7f backs it up.' },
          '4 7b7c': { say: 'White’s rook takes the pawn.' },
          '5 7f7c+': { ask: 'Trade rooks. Which piece takes on 7c?', say: 'Your rook takes White’s rook and promotes.' },
          '6 8a7c': { say: 'White’s knight takes your dragon. White’s rook has left 6b, so the silver on 6c is unguarded.' },
          '7 3f6c+': { ask: 'The silver lost its guard. Which piece takes it?', say: 'The bishop takes the silver and promotes.' },
          '8 3a2b': { say: 'White’s king steps toward its gold.' },
          '9 7a8b': { ask: 'Your unpromoted silver can step diagonally backward. Where does it attack something?', say: 'The silver steps back to 8b and attacks the knight on 7c.' },
          '10 5f5g+': { say: 'White’s center pawn promotes. Trading rooks didn’t stop it.' },
        },
        finish: 'This excerpt from the published analysis ends here. You won the silver, but White’s pawn still promoted.',
      },
    },
    punish: {
      'main 3 3f6c': ['White’s rook takes your bishop on 6c. With the rook on 6b, the silver is guarded.'],
      'main 3 3f6c+': ['White’s rook takes your horse on 6c. With the rook on 6b, the silver is guarded.'],
    },
  },

  M14: {
    title: 'Meet an invading rook with a rook drop',
    goal: 'White’s rook on your back rank attacks your knight, with your lance behind it. Drop your rook in its way, where your gold covers it.',
    about: {
      why: 'Blocking a rook with a rook offers a trade. If the trade happens on a square you guard, your pieces stay safe.',
      watch: 'Pick the square your gold guards. On 7i, the trade leaves White’s dragon on your back rank.',
    },
    lines: {
      main: {
        name: 'White trades rooks',
        moves: {
          '1 R*6i': { ask: 'Where can your rook block the back rank on a square your gold guards?', say: 'The rook drops on 6i, right behind the gold. It blocks the line to your knight and lance.' },
          '2 1i6i+': { label: 'White trades rooks', say: 'White takes your rook and promotes, right behind your gold.' },
          '3 6h6i': { ask: 'Which piece takes the dragon?', say: 'The gold steps back and takes it. Both sides now hold a rook.' },
        },
        finish: 'The example stops here. The rooks traded on your gold’s square, and your knight and lance are safe.',
      },
      'main#r2-1i1f+-x37mc8': {
        name: 'White pulls the rook back',
        moves: {
          '2 1i1f+': { label: 'White pulls back and promotes', say: 'White declines the trade. Its rook steps up to 1f and promotes, leaving your back rank.' },
          '3 8i7g': { ask: 'Your back rank is safe for now. Which piece can you develop?', say: 'The knight jumps to 7g, where it has two jumps for later.' },
        },
        finish: 'The example stops here. White kept its rook, and you used the time to develop your knight.',
      },
    },
    accepted: {
      'a01 3 8i9g': 'Jumping to 9g develops the knight too, though from the edge it has only one jump forward.',
    },
    punish: {
      'main 1 R*7i': ['White’s rook takes yours on 7i and promotes. Your gold can’t reach 7i, so the dragon stays on your back rank.'],
      'main 1 8i7g': ['White’s rook takes your lance on 9i and promotes. Moving the knight opened the rest of the back rank.'],
    },
  },

  M15: {
    title: 'Trap an advancing silver (Gin-basami)',
    goal: 'Tempt White’s silver forward, then cover every square it could escape to.',
    about: {
      why: 'A silver moves forward well but can’t step sideways or straight back. Pawns and a gold can box it in.',
      watch: 'If White pulls the silver back before the trap closes, take the free pawn instead.',
    },
    lines: {
      main: {
        name: 'The silver takes the bait',
        moves: {
          '1 6f6e': { ask: 'Which pawn can tempt White’s silver forward, in front of your gold?', say: 'The pawn pushes to 6e, where White’s silver can take it.' },
          '2 5d6e': { label: 'The silver takes the pawn', say: 'The silver takes on 6e. It can’t step sideways, so your pawn beside it on 5e is safe.' },
          '3 7f7e': { ask: 'Take the pawn on 7e. Which squares does that cover?', say: 'Your pawn takes on 7e. Your pawns on 7e and 5e now cover 7d and 5d, the silver’s two back diagonals.' },
          '4 1c1d': { say: 'White pushes a pawn on the far edge and leaves the silver where it is.' },
          '5 P*6f': { ask: 'Close the trap. Where does a pawn attack the silver, on a square your gold guards?', say: 'The pawn on 6f attacks the silver. Your gold guards 6f and the two squares beside it.' },
          '6 6e6f': { say: 'The silver takes the pawn, but it lands on a square your gold guards.' },
          '7 6g6f': { ask: 'Which piece takes the silver?', say: 'The gold takes the silver.' },
        },
        finish: 'The example stops here. Pawns covered the silver’s retreat and the gold covered its advance, so it was trapped.',
      },
      'main#r2-5d4c-g3240s': {
        name: 'The silver pulls back',
        moves: {
          '2 5d4c': { label: 'The silver retreats', say: 'White sees the trap and pulls the silver back to 4c.' },
          '3 7f7e': { ask: 'The silver got away. What can you take instead?', say: 'Your pawn takes the pawn on 7e.' },
        },
        finish: 'The example stops here. White saved the silver, and you won a pawn.',
      },
    },
  },

  M16: {
    title: 'Offer a silver to open a bishop check',
    goal: 'Offer your silver so White’s silver lands where a bishop can hit it. Then drop the bishop with check and take it.',
    about: {
      why: 'A check has to be answered first. Here the checking bishop also attacks a silver, so you win it next move.',
      watch: 'Both sides have a bishop in hand. If White refuses the trade, watch for its bishop drop.',
    },
    lines: {
      main: {
        name: 'White takes the silver',
        moves: {
          '1 4f4e': { ask: 'Which silver move invites White’s silver to take?', say: 'Your silver steps to 4e, where White’s silver on 5d can take it.' },
          '2 5d4e': { label: 'White takes the silver', say: 'White’s silver takes yours on 4e. It now stands where a bishop on 6c could attack it.' },
          '3 B*6c': { ask: 'Which bishop drop checks the king and attacks the silver?', say: 'The bishop on 6c checks the king through 5b and attacks the silver on 4e.' },
          '4 6a5b': { label: 'The gold blocks', say: 'White blocks the check with its gold on 5b. The bishop’s other diagonal is still open.' },
          '5 6c4e+': { ask: 'The check is answered. What can your bishop take?', say: 'The bishop takes the silver and promotes to a horse.' },
        },
        finish: 'The example stops here. The check bought the time to take the silver.',
      },
      'main#r2-5d6c-s6soho': {
        name: 'White refuses the trade',
        moves: {
          '2 5d6c': { label: 'White pulls the silver back', say: 'White refuses the trade and pulls the silver back to 6c, the square your bishop wanted.' },
          '3 4e3d': { ask: 'Your silver is free. What can it take?', say: 'The silver takes the pawn on 3d.' },
          '4 B*4g': { say: 'White drops its bishop on 4g. It attacks your rook on 2i through 3h.' },
          '5 2i2h': { ask: 'Your rook is attacked. Where can it go?', say: 'The rook steps up to 2h, off the bishop’s diagonal.' },
        },
        finish: 'The example stops here. White kept its silver, and you won a pawn and saved your rook.',
      },
      'main#r4-4a3a-1jl9zml': {
        name: 'The king steps aside',
        moves: {
          '4 4a3a': { label: 'The king steps away', say: 'White’s king steps off the diagonal instead. The silver on 4e is still in reach.' },
          '5 6c4e+': { ask: 'The check is answered. What can your bishop take?', say: 'The bishop takes the silver and promotes to a horse.' },
        },
        finish: 'The example stops here. White answered the check another way, and the silver still fell.',
      },
    },
    accepted: {
      'a01 5 2i3i': 'Sliding the rook to 3i also gets it off the diagonal.',
    },
  },

  M17: {
    title: 'Silver in front of a knight (Keitō no gin)',
    goal: 'White’s knight is about to jump into your camp. Drop a silver in front of it that covers both of its landing squares.',
    about: {
      why: 'A knight facing a silver is stuck: the silver attacks it head-on and covers both of its jumps.',
      watch: 'Make sure the silver is protected. Here your pawn on 5g guards it.',
    },
    lines: {
      main: {
        name: 'The knight jumps to 4g',
        moves: {
          '1 S*5f': { ask: 'Where can a silver attack the knight and cover both of its jumps?', say: 'The silver on 5f attacks the knight, its back diagonals cover 4g and 6g, and your pawn protects it.' },
          '2 5e4g+': { label: 'The knight jumps to 4g', say: 'The knight jumps to 4g and promotes. It now threatens your bishop on 3h.' },
          '3 5f4g': { ask: 'Which piece takes the promoted knight?', say: 'Your silver takes it. You now have a knight in hand.' },
        },
        finish: 'The example stops here. The silver caught the knight where it landed.',
      },
      'main#r2-5e6g+-b5w083': {
        name: 'The knight jumps to 6g',
        moves: {
          '2 5e6g+': { label: 'The knight jumps to 6g', say: 'The knight jumps to 6g and promotes. It now threatens your rook on 7h.' },
          '3 5f6g': { ask: 'Which piece takes the promoted knight?', say: 'Your silver takes it on 6g. The same drop covered this side too.' },
        },
        finish: 'The example stops here. One silver drop covered both of the knight’s jumps.',
      },
    },
    accepted: {
      'a01 3 3h4g': 'Your bishop can take the knight too.',
    },
  },

  M18: {
    title: 'Move the target before the pawn promotes',
    goal: 'White’s pawn is marching toward your bishop on 8h. Move the bishop first, then meet the pawn with your gold and rook.',
    about: {
      why: 'If the target is gone when the pawn promotes, the promotion does much less. Moving the bishop also opens file 8 for your rook.',
      watch: 'White may switch to attacking your bishop with a silver drop. Keep the bishop out of reach.',
    },
    lines: {
      main: {
        name: 'White pushes the pawn',
        moves: {
          '1 8h6f': { ask: 'Your bishop stands in the pawn’s path. Where can it go and stay safe?', say: 'The bishop moves to 6f. It’s out of the pawn’s path, and your rook on 8i now sees up file 8.' },
          '2 8e8f': { label: 'White pushes the pawn', say: 'White pushes the pawn to 8f, with its rook behind it.' },
          '3 7i7h': { ask: 'Which piece can guard 8g, where the pawn will promote?', say: 'The gold steps to 7h and guards 8g. Your rook on 8i guards it too.' },
          '4 8f8g+': { say: 'The pawn promotes on 8g.' },
          '5 7h8g': { ask: 'Which piece takes the tokin first?', say: 'The gold takes it, and your rook still guards the gold.' },
          '6 8b8g+': { say: 'White’s rook takes your gold and promotes.' },
          '7 8i8g': { ask: 'Which piece takes back?', say: 'Your rook takes the dragon. White gave up its rook and the pawn for your gold.' },
        },
        finish: 'The example stops here. The bishop escaped the pawn’s path, and the trades on 8g favored you.',
      },
      'main#r2-S*7e-1sox3v9': {
        name: 'White drops a silver',
        moves: {
          '2 S*7e': { label: 'White drops a silver', say: 'White drops a silver on 7e. It attacks your bishop, and the gold on 6d guards it.' },
          '3 6f4h': { ask: 'Your bishop is attacked. Where along its diagonal is it safe?', say: 'The bishop drops back to 4h, out of the silver’s reach. Your rook still sees up file 8.' },
        },
        finish: 'The example stops here. White switched to a silver drop, and your bishop stayed safe.',
      },
    },
    accepted: {
      'a01 3 6f5g': 'Stopping on 5g also gets the bishop out of the silver’s reach.',
      'a02 5 8i8g': 'Taking with the rook first works too. Your gold guards it on 8g.',
      'a02 6 8b8g+': 'White’s rook takes your rook and promotes.',
      'a02 7 7h8g': { ask: 'Which piece takes the dragon?', say: 'The gold takes it. The rooks have traded, and the pawn is gone.' },
    },
  },

  M19: {
    title: 'Answer a threat with a threat',
    goal: 'White’s pawn attacks your silver. Instead of retreating, attack White’s silver on 2e.',
    about: {
      why: 'Answering a threat with your own threat can win back whatever you lose, or force your opponent to defend instead.',
      watch: 'If White saves its silver instead of taking yours, use the time to save yours.',
    },
    lines: {
      main: {
        name: 'White takes your silver',
        moves: {
          '1 7h6i': { ask: 'Which bishop move attacks White’s silver on 2e?', say: 'The bishop drops back to 6i. Its diagonal now reaches the silver on 2e.' },
          '2 5e5f': { label: 'The pawn takes your silver', say: 'White’s pawn takes your silver.' },
          '3 6i2e': { ask: 'What can your bishop take now?', say: 'The bishop takes White’s silver, so each side now has a silver in hand. Keep an eye on the pawn on 5f, one step from promoting.' },
        },
        finish: 'The example stops here. You lost a silver and won one back.',
      },
      'main#r2-2e1f-16cenav': {
        name: 'White saves its silver',
        moves: {
          '2 2e1f': { label: 'White’s silver steps away', say: 'White moves its silver off your bishop’s diagonal. Your silver is still attacked.' },
          '3 5f4g': { ask: 'Now save your own silver. Where is it protected?', say: 'The silver steps back to 4g, where your bishop protects it.' },
        },
        finish: 'The example stops here. Your threat bought the time to save your silver.',
      },
    },
    accepted: {
      'a01 3 5f6g': 'Retreating to 6g also saves the silver from the pawn, though your bishop doesn’t protect it there.',
    },
  },

  M20: {
    title: 'Keep the gold beside your king',
    goal: 'The knight on 4g checks your king. Take it with the piece you can spare, and keep your gold beside the king.',
    about: {
      why: 'Which piece captures matters. The defender that stays behind may be the one that stops the next attack.',
      watch: 'The gold on 3h covers both 2h and 4h, the squares White wants next. Take with the silver.',
    },
    lines: {
      main: {
        name: 'The rook comes in on 2h',
        moves: {
          '1 4h4g': { ask: 'Two pieces can take the knight. Which one can you spare?', say: 'The silver takes the knight. Your gold stays on 3h, covering 2h and 4h.' },
          '2 2b2h+': { label: 'The rook comes in on 2h', say: 'White’s rook comes down to 2h, promotes and gives check. The silver on 3g protects it, so your king can’t take it.' },
          '3 3h2h': { ask: 'Which piece takes the dragon?', say: 'The gold takes it. This is why the gold stayed beside the king.' },
          '4 3g2h+': { say: 'White’s silver takes your gold and promotes, giving check again.' },
          '5 3i2h': { ask: 'Nothing protects the promoted silver now. Which piece takes it?', say: 'Your king takes it, and this run of checks is over.' },
        },
        finish: 'The example stops here. The gold you kept beside the king stopped the rook.',
      },
      'main#r2-3g4h+-1eq72g': {
        name: 'The silver checks on 4h',
        moves: {
          '2 3g4h+': { label: 'The silver checks on 4h', say: 'White’s silver moves to 4h, promotes and gives check. The knight on 5f protects it.' },
          '3 3h4h': { ask: 'Which piece takes the promoted silver?', say: 'The gold takes it.' },
          '4 5f4h+': { say: 'The knight takes your gold, promotes and gives check again.' },
          '5 3i4h': { ask: 'Is the promoted knight protected?', say: 'No, so your king takes it. Both attackers on this side are gone.' },
        },
        finish: 'The example stops here. The gold beside your king answered this attack too.',
      },
    },
  },

  M21: {
    title: 'Retreat the bishop to stop a rook drop',
    goal: 'You play White, as Koji Tanigawa against Michio Takahashi. Black’s silver attacks your bishop, and Black holds a rook. Find the retreat that keeps the rook out.',
    record: { black: 'Michio Takahashi', white: 'Koji Tanigawa', event: 'Game 4 of the 28th Ōi title match, 1987' },
    about: {
      why: 'When a piece is attacked, look for a retreat that also defends. A bishop guarding the drop square stops an invasion before it starts.',
      watch: 'This is from game 4 of the 1987 Ōi title match. The second line is Tanigawa’s own published analysis of another try for Black.',
    },
    lines: {
      main: {
        name: 'Tanigawa’s game',
        moves: {
          '1 2f7a': { ask: 'Black wants to drop a rook on 8b and take your knight. Which bishop retreat guards 8b?', say: 'The bishop drops all the way back to 7a, where it guards 8b.' },
          '2 R*6a': { say: 'Takahashi drops the rook on 6a instead, checking your king from farther away.' },
          '3 R*5a': { ask: 'Which drop blocks the check and also attacks the rook?', say: 'Your rook drop on 5a blocks the check and attacks Black’s rook.' },
          '4 6a6e+': { say: 'Black’s rook escapes down the file to 6e and promotes.' },
          '5 B*3h': { ask: 'Your king is safe. Where can your spare bishop attack something?', say: 'The bishop drop on 3h attacks the knight on 2i.' },
        },
        finish: 'The game excerpt stops here. The bishop retreat kept Black’s rook off 8b, and your second bishop went straight to work.',
      },
      'a-silver-drop': {
        name: 'Black attacks the bishop again',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 S*7b': { say: 'In this published analysis Black drops a silver on 7b to attack your bishop again. A retreat that gives up control of 8b would let the rook drop there.' },
          '3 P*3f': { ask: 'Leave the bishop where it guards 8b. Can a pawn attack the silver on 3g instead?', say: 'Your pawn on 3f attacks the silver on 3g.' },
          '4 7b7a': { say: 'Black’s silver takes your bishop and stays unpromoted.' },
          '5 3f3g+': { ask: 'Take the other silver. Promote?', say: 'Your pawn takes the silver on 3g and promotes to a tokin.' },
          '6 R*8b': { say: 'With your bishop gone, Black drops the rook on 8b. It attacks your knight.' },
          '7 P*6a': { ask: 'You can’t save everything. Which pawn drop stops the silver on 7a from stepping to 6b?', say: 'Your pawn on 6a guards 6b, so the silver can’t step there safely.' },
        },
        finish: 'This excerpt from the published analysis ends here. You traded the bishop for a silver and some time. Black’s rook can still take the knight, but the silver can’t easily join it.',
      },
    },
    punish: {
      'main 1 2f4d': [
        'Black drops the rook on 8b. From 4d your bishop doesn’t guard that square.',
        'You drop a rook of your own on 5i.',
        'Black’s rook takes your knight on 8a and promotes. Retreat the bishop to 7a, where it guards 8b.',
      ],
      'a-silver-drop 1 2f4d': [
        'Black drops the rook on 8b. From 4d your bishop doesn’t guard that square.',
        'You drop a rook of your own on 5i.',
        'Black’s rook takes your knight on 8a and promotes. Retreat the bishop to 7a, where it guards 8b.',
      ],
    },
  },

  M22: {
    title: 'Bring the last knight into play',
    goal: 'You play Black, as Koji Tanigawa. Your king is well guarded, but the knight on 8i hasn’t moved. Bring it into play.',
    record: { black: 'Koji Tanigawa', white: 'Michio Takahashi', event: 'Game 2 of the 13th Kiō title match, 1988' },
    about: {
      why: 'A piece still on its starting square has little to do. Before starting a fight, give every piece an active job.',
      watch: 'The first line is Tanigawa’s published postgame analysis. The second is what Tanigawa played in game 2 of the 1988 Kiō title match against Michio Takahashi.',
    },
    lines: {
      main: {
        name: 'Tanigawa’s analysis: develop the knight',
        moves: {
          '1 8i7g': { ask: 'Which of your pieces hasn’t moved yet, and which jump brings it closer to the fight?', say: 'The knight jumps to 7g. From there it can jump to 6e or 8e later.' },
          '2 3d3e': { say: 'White offers a pawn on 3e, opening the area in front of both kings.' },
          '3 3f3e': { ask: 'White offers a pawn. Take it?', say: 'Your pawn takes on 3e.' },
          '4 P*4e': { say: 'White drops a pawn on 4e. It attacks your pawn on 4f, and White’s silver on 5d backs it.' },
          '5 4f4e': { ask: 'White’s pawn attacks yours on 4f. Take it?', say: 'Your pawn takes on 4e.' },
          '6 5d4e': { say: 'White’s silver takes back on 4e, closer to your king.' },
          '7 P*4f': { ask: 'Use a pawn from your hand. Where does it attack the silver?', say: 'Your pawn on 4f attacks the silver on 4e.' },
          '8 P*3f': { say: 'White drops a pawn on 3f. It attacks your silver on 3g, which protects your gold on 4h.' },
        },
        finish: 'This excerpt from the published analysis ends here. Your knight is in play, and the fight has reached both kings.',
      },
      'ex-1': {
        name: 'Tanigawa’s game: the gold first',
        moves: {
          '1 7h6g': { ask: 'In the game, Tanigawa first brought the left gold toward the king. Which move is it?', say: 'The gold steps to 6g, closer to your king.' },
          '2 8e8f': { say: 'White pushes its pawn to 8f. Your gold no longer guards 8g.' },
          '3 N*4e': { ask: 'Which knight drop attacks White’s gold?', say: 'Your knight drop on 4e attacks the gold on 3c.' },
          '4 3c4c': { say: 'White’s gold steps aside to 4c.' },
          '5 8i7g': { ask: 'The pawn will reach your camp soon. Which knight still needs to come out?', say: 'The knight jumps to 7g.' },
          '6 8f8g+': { say: 'White’s pawn takes on 8g and promotes. Your gold is too far away to take back.' },
          '7 7g6e': { ask: 'Where can the knight jump next?', say: 'The knight jumps forward to 6e.' },
          '8 8g7g': { say: 'White’s tokin steps sideways to 7g, opening file 8 for its rook.' },
          '9 6g7g': { ask: 'Which piece takes the tokin?', say: 'The gold takes it on 7g.' },
          '10 8b8h+': { say: 'White’s rook runs down the open file to 8h and promotes inside your camp.' },
        },
        finish: 'The game excerpt stops here. White’s rook got into your camp. In the postgame analysis, Tanigawa preferred bringing the knight out first.',
      },
    },
    punish: {
      'main 1 N*4e': [
        'White’s silver takes your knight.',
        'Your pawn takes the silver back.',
        'White drops a pawn on 4f, right in front of your castle.',
        'Your silver takes it.',
        'White drops a knight on 5d. The trades opened lines in front of your king. In the postgame analysis, Tanigawa preferred getting the knight on 8i out first.',
      ],
      'ex-1 1 N*4e': [
        'White’s silver takes your knight.',
        'Your pawn takes the silver back.',
        'White drops a pawn on 4f, right in front of your castle.',
        'Your silver takes it.',
        'White drops a knight on 5d. The trades opened lines in front of your king. In the postgame analysis, Tanigawa preferred getting the knight on 8i out first.',
      ],
    },
  },

  H1: {
    title: 'Habu’s silver sacrifice',
    goal: 'You play Black, as Yoshiharu Habu against Hifumi Kato in the 1989 NHK Cup. Drop a silver where it seems to give itself away.',
    record: { black: 'Yoshiharu Habu', white: 'Hifumi Kato', event: '38th NHK Cup, 1989' },
    about: {
      why: 'A sacrifice can be a trap. Here, taking the silver leaves White’s king open to a bishop drop.',
      watch: 'This is a celebrated move. The two published lines show what happens if White takes the silver.',
    },
    lines: {
      main: {
        name: 'Habu’s game',
        moves: {
          '1 S*5b': { ask: 'Where can a silver drop that both the gold and the rook could take?', say: 'The silver drops on 5b. If the gold or the rook takes it, a bishop drop on 1d checks the king. The silver also attacks the gold on 6a.' },
          '2 3b4b': { say: 'Kato leaves the silver alone and steps the king off the diagonal from 1d.' },
          '3 5b6a': { ask: 'The king moved. What can the silver take?', say: 'The silver takes the gold on 6a and stays unpromoted, so it can still step back diagonally toward the king.' },
        },
        finish: 'The game excerpt stops here. Kato moved the king, and the silver won a gold.',
      },
      'a-rook-accepts': {
        name: 'If the rook takes',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 8b5b': { say: 'In this published line the rook takes the silver. The king is still on the diagonal from 1d.' },
          '3 B*1d': { ask: 'The king is on the diagonal. Which bishop drop checks it?', say: 'The bishop drop on 1d checks the king through 2c.' },
          '4 N*2c': { say: 'White blocks with a knight drop on 2c.' },
          '5 1d2c+': { ask: 'Take the blocking piece. Promote?', say: 'The bishop takes the knight and promotes to a horse, giving check again.' },
          '6 3b3a': { say: 'The king steps back to 3a.' },
          '7 S*2b': { ask: 'Which silver drop checks, with the horse protecting it?', say: 'The silver drop on 2b checks the king, and your horse on 2c protects it.' },
          '8 5b2b': { say: 'White’s rook slides across and takes the silver. It lands right in front of your horse.' },
          '9 G*4a': { ask: 'Drop a gold beside the king. Which square leaves it only one escape?', say: 'The gold on 4a checks, and your horse guards it. The king’s only escape is 2a, behind the rook.' },
          '10 3a2a': { say: 'The king steps to 2a, its only square.' },
          '11 2c2b': { ask: 'Finish it. Which piece takes the rook?', say: 'The horse takes the rook on 2b, protected by your lance on 2g. Checkmate.' },
        },
        finish: 'Checkmate. This published analysis shows what taking with the rook would have cost.',
      },
      'a-gold-accepts': {
        name: 'If the gold takes',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 6a5b': { say: 'In this published line the gold takes the silver. The king is still on the diagonal from 1d.' },
          '3 B*1d': { ask: 'Which bishop drop checks the king?', say: 'The bishop drop on 1d checks the king through 2c.' },
          '4 3b4b': { label: 'The king steps toward the center', say: 'The king steps off the diagonal to 4b.' },
          '5 G*4a': { ask: 'Your bishop’s diagonal now reaches 4a. Which drop mates?', say: 'The gold drop on 4a, protected by the bishop, is checkmate.' },
        },
        finish: 'Checkmate. The bishop and gold together punish the gold capture.',
      },
      'a-gold-accepts#r4-3b3a-hzp40w': {
        name: 'If the gold takes and the king steps back',
        moves: {
          '4 3b3a': { label: 'The king steps back', say: 'The king steps back to 3a instead.' },
          '5 G*4a': { ask: 'Which gold drop mates, with the bishop guarding it?', say: 'The gold drop on 4a is checkmate. Your bishop guards it from 1d.' },
        },
        finish: 'Checkmate. Whichever way the king moved, the gold drop on 4a finished it.',
      },
    },
    alsoWorks: {
      'a-gold-accepts#r4-3b3a-hzp40w 5 G*3b': 'A gold drop on 3b also mates here. The published analysis plays the gold on 4a.',
    },
    punish: {
      'main 1 S*4a': ['The king takes the silver on 4a. Nothing protected it there.'],
      'a-rook-accepts 1 S*4a': ['The king takes the silver on 4a. Nothing protected it there.'],
      'a-gold-accepts 1 S*4a': ['The king takes the silver on 4a. Nothing protected it there.'],
    },
  },

  H2: {
    title: 'Fujii makes a pawn dangerous to take',
    goal: 'You play Black, as Sōta Fujii against Yasuhiro Masuda. Drop a pawn that White can take only at a cost.',
    record: { black: 'Sōta Fujii', white: 'Yasuhiro Masuda', event: '30th Ryūō tournament, June 26, 2017' },
    about: {
      why: 'A pawn that can’t safely be taken stays on the board as an attacker. Here, taking it pulls a gold off the square your bishop needs.',
      watch: 'This is from the 2017 Ryūō tournament, during Fujii’s record winning streak. The second line is the published analysis of the gold taking the pawn.',
    },
    lines: {
      main: {
        name: 'Fujii’s game',
        moves: {
          '1 P*2b': { ask: 'Drop a pawn where taking it costs White something. Where?', say: 'The pawn on 2b attacks the knight on 2a. If the gold on 3b takes it, the gold stops guarding 3a, and your bishop on 7e can land there.' },
          '2 2a3c': { say: 'Masuda moves the knight out of the pawn’s way to 3c, where the gold guards it.' },
          '3 2d3c+': { ask: 'The knight landed next to your silver. Take it?', say: 'Your silver takes the knight and promotes. The gold will take back, but you keep the knight in hand.' },
          '4 3b3c': { say: 'The gold takes your silver. Now it stands on the diagonal from 1e to the king on 5a.' },
          '5 B*1e': { ask: 'Which bishop drop pins the gold to its king?', say: 'The bishop drop on 1e pins the gold: it can’t leave the diagonal without exposing the king.' },
          '6 4h5i': { say: 'Masuda strikes back: the gold on 4h takes your rook on 5i with check.' },
          '7 6h5i': { ask: 'Which piece takes the checking gold and keeps your attack in place?', say: 'The silver on 6h takes it. Your king and both bishops stay where they are.' },
          '8 4c3b': { say: 'Masuda brings the silver behind the pinned gold.' },
          '9 N*5c': { ask: 'Drop the captured knight where your other knight protects it. Where?', say: 'The knight on 5c is protected by your knight on 6e. It can jump to either side of the king.' },
          '10 5b4c': { say: 'Masuda moves the other gold to 4c, to help defend the pinned gold.' },
          '11 2b2a+': { ask: 'Your pawn on 2b has one step left. How does it promote?', say: 'The pawn steps to 2a and promotes. The tokin can take the lance on 1a next.' },
        },
        finish: 'The game excerpt stops here. The pawn nobody could safely take has become a tokin beside White’s defenses.',
      },
      'ex-1': {
        name: 'If the gold takes the pawn',
        moves: {
          '1 P*2b': { ask: 'Drop a pawn where taking it costs White something. Where?', say: 'The pawn on 2b attacks the knight on 2a.' },
          '2 3b2b': { say: 'In this published analysis the gold takes the pawn. It has stopped guarding 3a.' },
          '3 7e3a+': { ask: 'The gold left 3a. Which piece can land there?', say: 'The bishop runs down the diagonal to 3a and promotes. It attacks the gold that took your pawn.' },
        },
        finish: 'This excerpt from the published analysis ends here. White won a pawn, but your horse is behind its defenses.',
      },
    },
    alsoWorks: {
      'main 3 2d3c': 'Taking the knight without promoting works too. In the game the silver took on 3c and promoted; after the gold takes back, the position is the same.',
    },
    punish: {
      'main 1 7e3a+': ['The gold on 3b takes your horse. It still guards 3a. Drop the pawn first.'],
      'ex-1 1 7e3a+': ['The gold on 3b takes your horse. It still guards 3a. Drop the pawn first.'],
      'main 5 B*2d': ['The gold takes your bishop on 2d. One square farther away, on 1e, the bishop pins the gold instead.'],
    },
  },

  H4: {
    title: 'Fujii guards a gold with a silver from hand',
    goal: 'You play White, as Sōta Fujii against Akira Watanabe. Black’s bishop on 6f attacks your gold on 2b. Keep both of your golds where they are.',
    record: { black: 'Akira Watanabe', white: 'Sōta Fujii', event: 'Game 2 of the 91st Kisei title match, June 28, 2020' },
    about: {
      why: 'A defender dropped from hand can hold a position together without moving anything else. Here a silver protects the gold.',
      watch: 'This is from game 2 of the 2020 Kisei title match. After the game, Watanabe said a gold move to 3b had been the expected reply.',
    },
    lines: {
      main: {
        name: 'Fujii’s game',
        moves: {
          '1 S*3a': { ask: 'Your gold on 2b is attacked. Which silver drop protects it?', say: 'The silver on 3a protects the gold on 2b. If the bishop takes, the silver takes back.' },
          '2 6i7i': { say: 'Watanabe steps the king to 7i.' },
          '3 P*4f': { ask: 'Black’s rook on 4i aims up file 4. Which pawn drop blocks it under your gold’s protection?', say: 'The pawn on 4f blocks the rook’s line, and your gold on 4e protects it.' },
          '4 3e3d': { say: 'Watanabe’s pawn takes on 3d, closer to your king.' },
          '5 8e8f': { ask: 'Attack the pawn beside Black’s king. Which pawn pushes?', say: 'Your pawn pushes to 8f and attacks the pawn on 8g.' },
          '6 8g8f': { say: 'Black’s pawn takes yours. It can’t turn back to cover 8g.' },
          '7 P*8g': { ask: 'A gap has opened on 8g. What can you drop there?', say: 'The pawn on 8g covers 8h, a square Black’s king might need. If the gold takes it, the gold leaves the king.' },
        },
        finish: 'The game excerpt stops here. The silver held your back rank, and the pawn on 8g presses Black’s king.',
      },
    },
    punish: {
      'main 1 9c9d': ['Black’s bishop takes your gold on 2b and promotes. Nothing protected the gold.'],
    },
  },

  H6: {
    title: 'Open a file beside two corner castles',
    goal: 'You play White, as Sōta Fujii against Tatsuya Sugai. Both kings sit in corner castles, and Sugai’s rook has just left file 7. Open it.',
    record: { black: 'Tatsuya Sugai', white: 'Sōta Fujii', event: 'Game 4 of the 8th Eiō title match (its second replay), May 28, 2023' },
    about: {
      why: 'When an opponent’s rook leaves a file, that file can become yours. A pawn push invites the trade that opens it.',
      watch: 'This is from the 2023 Eiō title match. Keep the pawn on 5d where it is: it finishes the rook trade.',
    },
    lines: {
      main: {
        name: 'Fujii’s game',
        moves: {
          '1 7d7e': { ask: 'Black’s rook has left file 7. Which pawn opens it for your rook?', say: 'Your pawn pushes to 7e. If Black takes, your rook gets an open file.' },
          '2 7f7e': { say: 'Sugai takes your pawn.' },
          '3 7b7e': { ask: 'Which piece takes back up the file?', say: 'Your rook takes on 7e. It now attacks the bishop on 7g down the open file.' },
          '4 5f5e': { say: 'Sugai pushes the center pawn toward yours, with the rook on 5h behind it.' },
          '5 7e5e': { ask: 'How can you trade rooks on file 5, with a piece in reserve to finish the trade?', say: 'Your rook takes the pawn on 5e. Your pawn on 5d guards that square.' },
          '6 5h5e': { say: 'Sugai’s rook takes yours.' },
          '7 5d5e': { ask: 'Which piece finishes the trade?', say: 'Your pawn takes Sugai’s rook. Now both sides have a rook in hand.' },
        },
        finish: 'The game excerpt stops here. The pawn you kept on 5d made the rook trade work, and both kings are still in their castles.',
      },
    },
    punish: {
      'main 5 7e7g+': ['The knight on 8i takes your dragon on 7g. Your rook could take the bishop, but the knight guards that square.'],
    },
  },
};
