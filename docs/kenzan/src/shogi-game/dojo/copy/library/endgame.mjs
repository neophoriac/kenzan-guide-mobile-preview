// Library copy · Endgame (E1–E20, H3, H7).
// Authored by the designer. Wire it in without rewording. Schema and keys: ./README.md.

export default {
  E1: {
    title: 'Gold in front of the king',
    goal: 'White’s king is on the back rank. Drop your gold where it checks, covers the escapes, and your silver protects it.',
    about: {
      why: 'A gold directly in front of a king on the back rank covers both sides of it. With a defender behind the gold, the king can’t take it.',
      watch: 'A gold dropped one square to the side still checks, but it leaves the king a way out.',
    },
    lines: {
      main: {
        name: 'Drop the gold on 5b',
        moves: {
          '1 G*5b': { ask: 'Where can your gold check the king, cover both sides, and be protected by your silver?', say: 'The gold on 5b checks the king and covers 4a, 6a, 4b and 6b. Your silver on 4c protects it.' },
        },
        finish: 'Checkmate. A gold right in front of the king, with a defender behind it, is a pattern worth remembering.',
      },
    },
    punish: {
      'main 1 G*4b': ['The king steps to 6a. A gold on 4b leaves that side open.'],
    },
  },

  E2: {
    title: 'Block a check with a defended piece',
    goal: 'White’s rook checks your king down file 8. Block it on a square where a second defender can take the rook if it comes closer.',
    about: {
      why: 'A block that nothing defends just gets taken, and the check comes back. Block where your other pieces can answer.',
      watch: 'Blocking far from the king, on 8g, leaves the silver out of reach of your defenders.',
    },
    lines: {
      main: {
        name: 'Block with the silver',
        moves: {
          '1 S*8h': { ask: 'Where can a silver block the check on a square your gold can reach?', say: 'The silver blocks on 8h, right in front of your king. Your gold on 7i guards that square.' },
          '2 8e8h+': { say: 'White’s rook takes the silver and promotes, checking again. It has landed within reach of your defenders.' },
          '3 7i8h': { ask: 'Which piece takes the dragon?', say: 'Your gold takes it. The block drew the rook close enough to capture.' },
        },
        finish: 'The example stops here. Your king is safe, and you have a rook in hand.',
      },
    },
    accepted: {
      'a01 1 7i8h': 'Blocking with the gold works too. If the rook takes it, your king takes back.',
      'a01 2 8e8h+': 'White’s rook takes your gold and promotes, checking again. Nothing of White’s protects it.',
      'a01 3 8i8h': { ask: 'Nothing protects the dragon. Which piece takes it?', say: 'Your king takes the dragon.' },
      'a02 3 8i8h': 'Your king can take the dragon too. Nothing of White’s protects it.',
    },
    punish: {
      'main 1 S*8g': ['White’s rook takes your silver on 8g, promotes and checks again. Nothing of yours can reach 8g, so the block was wasted.'],
    },
  },

  E3: {
    title: 'Prepare a mate one move ahead',
    goal: 'You want to drop a gold right in front of White’s king, but the king could take it. Guard the landing square first.',
    about: {
      why: 'A quiet move that threatens mate is called tsumero. If your opponent misses it, the mate lands next move.',
      watch: 'A threat gives the defender a turn. Look at every reply, including the king simply walking away.',
    },
    lines: {
      main: {
        name: 'White misses the threat',
        moves: {
          '1 4d4c': { ask: 'Which silver move guards 5b, the square in front of the king?', say: 'The silver steps to 4c, where it guards 5b. Now a gold drop there would be mate.' },
          '2 9c9d': { say: 'White pushes a far pawn and leaves the king where it is.' },
          '3 G*5b': { ask: 'The landing square is guarded. Where does the gold go?', say: 'The gold drops on 5b, protected by your silver. It checks and covers both sides of the king.' },
        },
        finish: 'Checkmate. Guarding the square first turned the gold drop into mate.',
      },
      'ex-1': {
        name: 'White sees the threat',
        moves: {
          '1 4d4c': { ask: 'Which silver move guards 5b, the square in front of the king?', say: 'The silver steps to 4c, where it guards 5b.' },
          '2 5a6b': { say: 'This time White sees the threat and steps the king away from the back rank.' },
        },
        finish: 'The example stops here. The king escaped before the gold could land, and there is no mate this move. Check the king’s escapes before you count on a threat.',
      },
    },
    accepted: {
      'a01 1 4d4c+': 'Promoting on 4c works too. A promoted silver moves like a gold and still guards 5b.',
      'a02 1 4d5c': 'The silver on 5c guards 5b too, and it covers the diagonal escapes as well.',
      'a03 1 4d5c+': 'Promoting on 5c works too. It still guards 5b.',
      'a04 1 4d4c+': 'Promoting on 4c works too. A promoted silver still guards 5b.',
    },
    punish: {
      'main 1 G*5b': ['The king takes your gold. Nothing guarded 5b yet. Move the silver first.'],
      'ex-1 1 G*5b': ['The king takes your gold. Nothing guarded 5b yet. Move the silver first.'],
    },
  },

  E4: {
    title: 'Follow the king’s escape',
    goal: 'Check with a lance along the edge, then drop your gold on whichever side the king runs to.',
    about: {
      why: 'Keeping a piece in hand lets you answer wherever the king goes. Drop it only once the king has chosen.',
      watch: 'Check from a distance. A lance right next to the king, on 1c, just gets taken.',
    },
    lines: {
      main: {
        name: 'The king runs to 2a',
        moves: {
          '1 L*1e': { ask: 'Where can your lance check along the edge without being taken?', say: 'The lance checks from 1e. Your silver covers 2b, so the king has two ways out: 2a and 2c.' },
          '2 1b2a': { label: 'The king runs to 2a', say: 'The king runs back to 2a, onto the back rank.' },
          '3 G*3b': { ask: 'Where does a gold check the king on 2a, with your silver guarding it?', say: 'The gold on 3b checks diagonally and covers 3a and 2b. Your silver protects it, and the lance seals the edge.' },
        },
        finish: 'Checkmate. You held the gold until the king chose its square.',
      },
      'main#r2-1b2c-1j2wbq1': {
        name: 'The king runs to 2c',
        moves: {
          '2 1b2c': { label: 'The king runs to 2c', say: 'The king comes toward you instead, onto 2c beside your silver.' },
          '3 G*2d': { ask: 'Where does a gold check the king on 2c, with your silver guarding it?', say: 'The gold on 2d checks from directly in front. Your silver on 3c guards it diagonally, and the lance still seals the edge.' },
        },
        finish: 'Checkmate. The king came toward you, so the gold followed it there.',
      },
    },
    accepted: {
      'a01 1 L*1d': 'Checking from 1d works too. It’s still out of the king’s reach.',
      'a02 1 L*1f': 'Checking from 1f works too. A lance reaches as far as its file is open.',
      'a03 1 L*1g': 'Checking from 1g works too. A lance reaches as far as its file is open.',
      'a04 1 L*1h': 'Checking from 1h works too. A lance reaches as far as its file is open.',
      'a05 1 L*1i': 'Checking from 1i works too. A lance reaches as far as its file is open.',
      'a06 3 G*2b': 'The gold on 2b mates too. It checks from straight ahead, and your silver guards it.',
    },
    punish: {
      'main 1 L*1c': ['The king takes your lance. Right next to the king, nothing protected it.'],
    },
  },

  E5: {
    title: 'Finish the chase with a horse',
    goal: 'Check the king one escape at a time toward the corner, then promote your bishop to give the last check.',
    about: {
      why: 'Each check that leaves only one escape lets you steer the king. A promoted bishop, a horse, gains a one-square step in each straight direction.',
      watch: 'Don’t block your own bishop. A lance dropped on 2b would cut its diagonal and free the corner.',
    },
    lines: {
      main: {
        name: 'Chase to the corner',
        moves: {
          '1 G*4b': { ask: 'Where can a gold check the king with your bishop protecting it?', say: 'The gold on 4b checks diagonally and covers 3b. Your bishop protects it.' },
          '2 3a2a': { say: 'The king slides along the back rank to 2a.' },
          '3 L*2c': { ask: 'Where can a lance check up file 2 without blocking your bishop?', say: 'The lance checks from 2c and leaves 2b empty, so your bishop still covers 1a through it.' },
          '4 2a1b': { say: 'The king steps to 1b, its last escape.' },
          '5 3c2b+': { ask: 'The king is on 1b. Which piece moves to 2b and checks it sideways?', say: 'The bishop moves to 2b and promotes. As a horse it can attack one square sideways, so it checks the king on 1b. The lance protects it.' },
        },
        finish: 'Checkmate. Each check left one escape until the horse closed the last one.',
      },
    },
    accepted: {
      'a01 3 L*2d': 'Checking from 2d works too. It leaves 2b open for your bishop.',
      'a02 3 L*2e': 'Checking from 2e works too. It leaves 2b open for your bishop.',
      'a03 3 L*2f': 'Checking from 2f works too. It leaves 2b open for your bishop.',
      'a04 3 L*2g': 'Checking from 2g works too. It leaves 2b open for your bishop.',
      'a05 3 L*2h': 'Checking from 2h works too. It leaves 2b open for your bishop.',
      'a06 3 L*2i': 'Checking from 2i works too. It leaves 2b open for your bishop.',
    },
    punish: {
      'main 1 G*4a': ['The king steps up to 3b. A gold on 4a leaves that square open.'],
      'main 3 L*2b': ['The king slips into the corner on 1a. Your lance on 2b blocked the bishop’s diagonal.'],
    },
  },

  E6: {
    title: 'Remove the defender of a mating drop',
    goal: 'White threatens to drop a gold on 5h, protected by its silver. Take that protection away before the gold lands.',
    about: {
      why: 'A drop right next to the king needs protection, or the king just takes it. Remove the protector, and your king can take the attacker.',
      watch: 'Look for the defender whenever a drop threatens your king. Here it’s the silver on 6g.',
    },
    lines: {
      main: {
        name: 'Take the silver',
        moves: {
          '1 6i6g': { ask: 'Which piece protects White’s planned gold drop, and how can you remove it?', say: 'Your rook takes the silver on 6g. Now nothing would protect a gold on 5h.' },
          '2 G*5h': { say: 'White drops the gold anyway, with check. The silver that would have guarded it is gone.' },
          '3 5i5h': { ask: 'Nothing protects the gold. Which piece takes it?', say: 'Your king takes the gold.' },
        },
        finish: 'The example stops here. Removing the silver stopped the mate.',
      },
    },
    accepted: {
      'a01 1 6i6h': 'Moving the rook to 6h works too. The silver still guards 5h, but now your rook can take there.',
      'a01 2 G*5h': 'White drops the gold with check. The silver still protects it, but your rook stands right beside it.',
      'a01 3 6h5h': { ask: 'Your king can’t take the gold. Which piece can?', say: 'Your rook takes the gold. If the silver takes your rook, your king takes the silver.' },
    },
    punish: {
      'main 1 9g9f': ['White drops the gold on 5h, protected by the silver on 6g. That’s checkmate.'],
    },
  },

  E7: {
    title: 'Mate with a pawn push',
    goal: 'The king is in the corner, and your silver and gold already cover its escapes. Find the piece on the board that gives the last check.',
    about: {
      why: 'A pawn already on the board may push forward to give mate. Only a pawn dropped from hand for an immediate mate is illegal.',
      watch: 'The pawn needs protection on its mating square. Here the silver behind it provides it.',
    },
    lines: {
      main: {
        name: 'Push the pawn',
        moves: {
          '1 1c1b': { ask: 'Which piece on the board can check the king from 1b, protected?', say: 'The pawn pushes to 1b and checks the king. Your silver protects it and covers 2b, and your gold covers 2a.' },
        },
        finish: 'Checkmate. A pawn push can mate, even though a pawn drop can’t.',
      },
    },
    accepted: {
      'a01 1 1c1b+': 'Promoting the pawn on 1b mates too. Your silver still protects it.',
      'a02 1 2c1b+': 'The silver can mate on 1b too, if it promotes. The pawn guards it, and the promotion lets it cover 2b.',
    },
  },

  E8: {
    title: 'Finish with an unblockable knight',
    goal: 'Use your rook to keep the king on the edge, then drop a knight to finish, whichever way the king runs.',
    about: {
      why: 'A knight jumps straight to its target, so a knight check can’t be blocked.',
      watch: 'Promote the rook as it arrives. Its extra diagonal step covers 2a and 2c.',
    },
    lines: {
      main: {
        name: 'The king runs to the corner',
        moves: {
          '1 3f3b+': { ask: 'Which rook move checks along rank b and covers the squares beside it?', say: 'The rook moves to 3b and promotes. As a dragon it checks along the rank and covers 2a and 2c.' },
          '2 1b1a': { label: 'The king runs to the corner', say: 'The king retreats into the corner on 1a.' },
          '3 N*2c': { ask: 'Where can a knight drop to check the king on 1a?', say: 'The knight on 2c jumps straight at 1a. There’s nothing to block, and the dragon covers every escape.' },
        },
        finish: 'Checkmate. The dragon held the edge, and the knight’s jump couldn’t be blocked.',
      },
      'main#r2-1b1c-s9rwte': {
        name: 'The king comes toward you',
        moves: {
          '2 1b1c': { label: 'The king steps toward you', say: 'The king steps to 1c instead. Your silver covers 1d and 2d.' },
          '3 N*2e': { ask: 'Where can a knight drop to check the king on 1c?', say: 'The knight on 2e jumps at 1c. The king can’t reach it, and the dragon and silver cover its escapes.' },
        },
        finish: 'Checkmate. The knight dropped two ranks below the king’s new square.',
      },
    },
    punish: {
      'main 1 3f3b': ['The king steps to 2a. An unpromoted rook doesn’t cover 2a or 2c.'],
    },
  },

  E9: {
    title: 'Change the finish when White blocks',
    goal: 'Check with the bishop, then pick the finish that fits White’s answer. Even two blocks on the same square can need different finishes.',
    about: {
      why: 'A block changes the board. Look at what moved, and what is now protected, before you take.',
      watch: 'If a piece still guards the blocking square, taking there loses your attacker.',
    },
    lines: {
      main: {
        name: 'The pawn blocks',
        moves: {
          '1 3e4d': { ask: 'Which bishop move checks the king in the corner?', say: 'The bishop moves to 4d and checks along the diagonal through 3c and 2b.' },
          '2 2a2b': { label: 'The pawn blocks', say: 'White’s pawn steps down from 2a to block. It has left 2a, and nothing behind it can take back on 2b.' },
          '3 4d2b+': { ask: 'The blocking pawn has nothing behind it. Which piece takes it?', say: 'The bishop takes the pawn and promotes. Your rook guards it, and the horse’s new straight step covers 2a and 1b.' },
        },
        finish: 'Checkmate. The pawn’s block left nothing to take back on 2b.',
      },
      'main#r2-N*2b-ue30kl': {
        name: 'A knight blocks on 2b',
        moves: {
          '2 N*2b': { label: 'A knight blocks on 2b', say: 'White drops a knight on 2b. This time the pawn stays on 2a, ready to take anything that captures there.' },
          '3 2d1d': { ask: 'Taking on 2b would lose your piece. What else can your rook attack?', say: 'Your rook takes the pawn on 1d with check. The knight is pinned by your bishop, so it can’t take the rook.' },
        },
        finish: 'Checkmate. With the knight pinned, the rook finished on the edge.',
      },
      'main#r2-N*3c-ue30kl': {
        name: 'A knight blocks on 3c',
        moves: {
          '2 N*3c': { label: 'A knight blocks on 3c', say: 'White drops a knight on 3c, cutting the bishop’s line farther away.' },
          '3 R*1c': { ask: 'Your rook on 2d must keep guarding 2b. Which piece from hand can check?', say: 'The rook from your hand drops on 1c and checks. Your other rook still covers 2b.' },
        },
        finish: 'Checkmate. Using the rook in hand kept the other rook on guard.',
      },
      'main#r2-1a1b-ue30kl': {
        name: 'The king steps out',
        moves: {
          '2 1a1b': { label: 'The king steps to 1b', say: 'The king leaves the corner for 1b. Your bishop still controls 1a.' },
          '3 R*1a': { ask: 'Your bishop guards the corner. Which drop checks from there?', say: 'The rook drops on 1a behind the king, protected by your bishop. Your other rook covers file 2.' },
        },
        finish: 'Checkmate. The corner the king left became the place to drop the rook.',
      },
    },
    accepted: {
      'a01 3 R*1c': 'Dropping your other rook on 1c mates too. The pinned knight still can’t move.',
      'a02 3 2d2b+': 'Your rook can take the pawn too, and promote. Your bishop guards it.',
    },
    punish: {
      'main#r2-N*2b-ue30kl 3 4d2b+': ['White’s pawn on 2a takes your horse. The knight block left the pawn on 2a to guard 2b.'],
      'main#r2-N*2b-ue30kl 3 2d2b+': ['White’s pawn on 2a takes your dragon. The knight block left the pawn on 2a to guard 2b.'],
      'main#r2-N*3c-ue30kl 3 2d1d': ['The king escapes to 2b. Your rook left the square it was guarding.'],
    },
  },

  E10: {
    title: 'Offer a lance to open the rook’s rank',
    goal: 'Your lance stands in your rook’s way. Move it with check, even where the king can take it, then finish with your second rook.',
    about: {
      why: 'Giving up a piece with check can clear a line. Here the lance opens rank b for your rook.',
      watch: 'Drop the finishing rook where it’s protected or out of the king’s reach.',
    },
    lines: {
      main: {
        name: 'The king takes the lance',
        moves: {
          '1 3b3a+': { ask: 'Which piece can check the king and clear rank b for your rook?', say: 'The lance moves to 3a and must promote. It now checks the king sideways, and your rook covers all of rank b.' },
          '2 4a3a': { label: 'The king takes the lance', say: 'The king takes the promoted lance.' },
          '3 R*2a': { ask: 'Where can your second rook check, protected by the first?', say: 'The rook drops on 2a, protected by the rook on 2b, and checks along the back rank.' },
        },
        finish: 'Checkmate. The two rooks covered one rank each.',
      },
      'main#r2-4a5a-wolpxl': {
        name: 'The king steps aside',
        moves: {
          '2 4a5a': { label: 'The king steps aside', say: 'The king steps to 5a instead. The promoted lance stays and guards 4a.' },
          '3 R*4a': { ask: 'Your promoted lance guards a square beside the king. Which drop checks from there?', say: 'The rook drops on 4a, protected by the promoted lance, and checks along the back rank.' },
        },
        finish: 'Checkmate. The promoted lance protected the rook drop.',
      },
    },
    accepted: {
      'a01 3 R*7a': 'Checking from 7a mates too. The rook is beyond the king’s reach.',
      'a02 3 R*8a': 'Checking from 8a mates too. The rook is beyond the king’s reach.',
      'a03 3 R*9a': 'Checking from 9a mates too. The rook is beyond the king’s reach.',
    },
    punish: {
      'main#r2-4a5a-wolpxl 3 R*6a': ['The king takes your rook. Right next to the king, nothing protected it.'],
    },
  },

  E11: {
    title: 'Capture a silver, then drop it for mate',
    goal: 'You start with nothing in hand. Take a silver with check, then use it to finish.',
    about: {
      why: 'A capture with check gains a piece without giving your opponent time. The new piece can come straight back as a drop.',
      watch: 'Before you capture near the king, look at where the captured piece could check from your hand.',
    },
    lines: {
      main: {
        name: 'The king goes back',
        moves: {
          '1 2d3c': { ask: 'Which capture checks the king and wins a piece?', say: 'The gold takes the silver on 3c with check. It also guards the squares where your new silver could land.' },
          '2 3b3a': { label: 'The king steps back', say: 'The king steps back to 3a.' },
          '3 S*3b': { ask: 'Where can the silver you just won check the king, protected?', say: 'The silver drops on 3b, right in front of the king. Your gold protects it, and it covers both back-rank escapes.' },
        },
        finish: 'Checkmate. The silver you won came straight back to finish.',
      },
      'main#r2-3b4a-u4sqi1': {
        name: 'The king steps sideways',
        moves: {
          '2 3b4a': { label: 'The king steps sideways', say: 'The king steps to 4a. Your gold covers 3b and 4b, and White’s own pawn sits on 5b.' },
          '3 2c2a': { ask: 'The king is on the back rank. Which piece checks along it?', say: 'Your rook moves to 2a and checks along the back rank.' },
        },
        finish: 'Checkmate. The rook closed the back rank.',
      },
    },
    accepted: {
      'a01 3 2c2a+': 'Promoting the rook on 2a mates too.',
      'a02 3 S*4b': 'Dropping the silver on 4b mates too. Your gold protects it.',
      'a03 3 S*4b': 'Dropping the silver on 4b mates too. Your gold protects it, and your rook still holds file 2.',
    },
  },

  E12: {
    title: 'Tanigawa escapes and keeps the knight',
    goal: 'You play Black, as Koji Tanigawa against Makoto Nakahara. White’s rook checks your king along rank h. Escape so that you can attack at once, with the knight still in hand.',
    record: { black: 'Koji Tanigawa', white: 'Makoto Nakahara', event: 'Game 4 of the 46th Meijin title match, 1988' },
    about: {
      why: 'A good escape also gains time. Here the king steps beside the rook and threatens it, and the rook has no safe check to follow up with.',
      watch: 'This is from game 4 of the 1988 Meijin title match. Stepping to 6g instead lets the rook take your silver with check.',
    },
    lines: {
      main: {
        name: 'Tanigawa’s game',
        moves: {
          '1 7h6i': { ask: 'Where can your king escape the check and threaten the rook too?', say: 'The king steps to 6i, off the rook’s rank and right beside it. Nothing guards the rook.' },
          '2 5h5f+': { say: 'Nakahara’s rook takes your silver on 5f and promotes. It doesn’t give check, so you get a turn.' },
          '3 7d7c+': { ask: 'You have a free move. Which pawn push checks the king?', say: 'The pawn takes the silver on 7c and promotes, checking the king on 7b. As a tokin it also covers 8c.' },
        },
        finish: 'The game excerpt stops here. The king escaped, the attack is under way, and the knight is still in your hand.',
      },
      't-second-rook-check': {
        name: 'If the rook takes the gold',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 5h3h+': { say: 'In this example the rook takes your gold on 3h instead and promotes. Your king is still out of check.' },
          '3 7d7c+': { ask: 'You have a free move. Which pawn push checks the king?', say: 'The pawn takes the silver on 7c and promotes, checking the king. The same attack works here.' },
        },
        finish: 'The example stops here. White took a different piece, and the same check was still there.',
      },
    },
    punish: {
      'main 1 7h6g': ['White’s rook takes your silver on 5f, promotes, and checks your king on 6g. Step to 6i instead.'],
      't-second-rook-check 1 7h6g': ['White’s rook takes your silver on 5f, promotes, and checks your king on 6g. Step to 6i instead.'],
      'main 3 7d7c': ['The king steps to 8c. An unpromoted pawn doesn’t cover that square; promote it.'],
    },
  },

  E13: {
    title: 'Escape the net before the check',
    goal: 'White can drop a gold beside your king. Move the king early enough to leave it a way out.',
    about: {
      why: 'Mates often come from drops your opponent hasn’t played yet. A king with room to run is much harder to catch.',
      watch: 'Stepping along the back rank to 8i leaves the king in the gold’s reach with nowhere to go.',
    },
    lines: {
      main: {
        name: 'The gold drops on 8h',
        moves: {
          '1 9i9h': { ask: 'Where can your king go now so it still has a square after a gold drop on 8h?', say: 'The king steps up the edge to 9h. If the gold drops on 8h, the king can keep going to 9g.' },
          '2 G*8h': { label: 'The gold drops on 8h', say: 'White drops the gold on 8h with check. The silver protects it.' },
          '3 9h9g': { ask: 'The gold can’t step diagonally backward. Where can the king go?', say: 'The king steps to 9g, out of the gold’s reach.' },
        },
        finish: 'The example stops here. The king had already started up the edge, so it had a square to run to.',
      },
      'main#r2-L*9e-1oh1m52': {
        name: 'A lance checks down the edge',
        moves: {
          '2 L*9e': { label: 'A lance checks down the edge', say: 'White drops a lance on 9e and checks down the edge. The route you planned is now under attack.' },
          '3 9h8g': { ask: 'The edge is closed. Where can the king step, near your rook?', say: 'The king steps to 8g, off the lance’s file. Your rook on 6f can reach 8f.' },
          '4 G*8f': { say: 'White drops the gold on 8f with check. The silver protects it.' },
          '5 6f8f': { ask: 'The king can’t take the gold. Which piece can?', say: 'Your rook takes the gold.' },
          '6 7g8f': { say: 'White’s silver takes your rook and checks again.' },
          '7 8g8f': { ask: 'Does anything protect the silver now?', say: 'No: the lance only covers its own file. Your king takes the silver.' },
        },
        finish: 'The example stops here. Stepping off the lance’s file kept the king beside your rook, and together they removed both attackers.',
      },
    },
    punish: {
      'main 1 9i8i': ['White drops the gold on 8h, protected by the silver. Your king has no square left: checkmate.'],
    },
  },

  E14: {
    title: 'Block a check with a countercheck',
    goal: 'White’s rook checks your king down file 5. Block it with a drop that checks White’s king at the same time.',
    about: {
      why: 'A countercheck answers a check and gives one back. Your opponent has to deal with it before continuing the attack.',
      watch: 'Look for a blocking square that also lines up with the enemy king.',
    },
    lines: {
      main: {
        name: 'White takes the rook',
        moves: {
          '1 R*5h': { ask: 'Which drop blocks the check and also checks White’s king?', say: 'Your rook drops on 5h. It blocks the check along file 5 and checks White’s king along rank h.' },
          '2 5b5h+': { label: 'White takes the rook', say: 'White’s rook takes yours and promotes, checking your king again.' },
          '3 5i5h': { ask: 'Does anything protect the dragon?', say: 'No: White’s king is too far away. Your king takes it, and both sides now hold a rook.' },
        },
        finish: 'The example stops here. The countercheck traded off White’s checking rook.',
      },
      'main#r2-2h3i-wswcjk': {
        name: 'The king steps away',
        moves: {
          '2 2h3i': { label: 'The king steps off rank h', say: 'White’s king steps off rank h. Its rook on 5b still faces yours on the same file.' },
          '3 5h5b+': { ask: 'White’s rook is still on your file. What can your rook take?', say: 'Your rook takes White’s rook and promotes. You keep your rook and win White’s.' },
        },
        finish: 'The example stops here. The countercheck won White’s rook outright.',
      },
    },
    accepted: {
      'a01 3 5h5b': 'Taking the rook without promoting wins it too.',
    },
  },

  E15: {
    title: 'Bring the horse back to defend',
    goal: 'White can drop a gold on 8h or 9h, both protected by its silver. Pull your horse back to a square that covers both.',
    about: {
      why: 'A horse covers diagonals and the four squares next to it. That mix makes it a strong defender near the king.',
      watch: 'Stopping on 7f covers only 9h. Count both drop squares before you choose.',
    },
    lines: {
      main: {
        name: 'The gold drops on 8h',
        moves: {
          '1 5d8g': { ask: 'Which square lets your horse cover both 8h and 9h?', say: 'The horse comes back to 8g. It covers 8h with its one-square step and 9h with its diagonal.' },
          '2 G*8h': { label: 'The gold drops on 8h', say: 'White drops the gold on 8h with check. The silver protects it, so your king can’t take it.' },
          '3 8g8h': { ask: 'Your king can’t take the gold. Which piece can?', say: 'The horse takes the gold with its one-square step.' },
          '4 9g8h+': { say: 'White’s silver takes the horse and promotes, checking again. Nothing protects it now.' },
          '5 9i8h': { ask: 'Which piece takes the promoted silver?', say: 'Your king takes it. The gold and silver are now in your hand.' },
        },
        finish: 'The example stops here. The horse gave itself for a gold and a silver, and the gold-drop threats are over.',
      },
      'main#r2-G*9h-1d2lsup': {
        name: 'The gold drops on 9h',
        moves: {
          '2 G*9h': { label: 'The gold drops on 9h', say: 'White drops the gold on 9h, right in front of your king. The silver protects it.' },
          '3 8g9h': { ask: 'Which piece takes the gold on 9h?', say: 'The horse takes it along its diagonal.' },
          '4 9g9h+': { say: 'White’s silver takes the horse and promotes, checking from in front of your king.' },
          '5 9i9h': { ask: 'Is the promoted silver protected?', say: 'No, so your king takes it.' },
        },
        finish: 'The example stops here. The horse’s diagonal covered the edge, and the gold-drop threats are over.',
      },
    },
    accepted: {
      'a01 1 5d9h': 'Standing on 9h rules out a gold drop there and stops the mating threat, but White’s silver can take the horse on 9h.',
      'a01 2 9g9h+': 'White’s silver takes your horse and promotes. White keeps the gold in hand.',
      'a01 3 9i9h': { ask: 'Which piece takes the promoted silver?', say: 'Your king takes it. The mating threat has stopped, at the cost of your horse for a silver.' },
    },
    punish: {
      'main 1 5d7f': ['White drops the gold on 8h, protected by the silver. From 7f your horse doesn’t cover 8h: checkmate.'],
    },
  },

  E16: {
    title: 'Unstoppable mate (Hisshi)',
    goal: 'Don’t check. Drop your rook where it guards every square your tokin needs, and let White move. Every reply runs into mate.',
    about: {
      why: 'A threat of mate that no defense can stop is called hisshi. It can be stronger than a check, which may only chase the king away.',
      watch: 'A rook check from 8b drives the king to 9a, where there’s no mate next move.',
    },
    lines: {
      main: {
        name: 'The king runs to the corner',
        moves: {
          '1 R*5b': { ask: 'Where can your rook guard the squares your tokin can move to, without giving check?', say: 'The rook drops on 5b. It guards rank b, every square your tokin on 7c can reach there.' },
          '2 8a9a': { label: 'The king runs to the corner', say: 'The king heads for the corner on 9a.' },
          '3 7c8b': { ask: 'Where does the tokin check the king, protected by your rook?', say: 'The tokin steps to 8b. It checks the king and covers 8a, and your rook protects it.' },
        },
        finish: 'Checkmate. White had a free move and still couldn’t escape.',
      },
      'main#r2-8c7e-zksdha': {
        name: 'The knight jumps away',
        moves: {
          '2 8c7e': { label: 'The knight jumps away', say: 'The knight jumps to 7e and leaves the king on 8a.' },
          '3 7c8b': { ask: 'Where does the tokin check the king, protected by your rook?', say: 'The tokin steps to 8b, right in front of the king, guarded by your rook.' },
        },
        finish: 'Checkmate. The knight’s jump didn’t help the king.',
      },
      'main#r2-8a7a-zksdha': {
        name: 'The king steps toward the center',
        moves: {
          '2 8a7a': { label: 'The king steps to 7a', say: 'The king steps toward the center, to 7a.' },
          '3 7c7b': { ask: 'Where does the tokin follow the king, protected by your rook?', say: 'The tokin steps to 7b, right in front of the king. Your rook guards it, and it covers 6a and 8a.' },
        },
        finish: 'Checkmate. The tokin followed the king, and the rook protected its square.',
      },
      'main#r2-8c7e-11sxpms': {
        name: 'Rook on 7b: the knight jumps away',
        moves: {
          '1 R*7b': { ask: 'Where can your rook guard rank b without giving check, and also keep the king off 7a?', say: 'The rook drops on 7b, right in front of your tokin. It guards all of rank b and also covers 7a, so the king can’t go that way.' },
          '2 8c7e': { label: 'The knight jumps away', say: 'The knight jumps to 7e and leaves the king on 8a.' },
          '3 7c8b': { ask: 'Where does the tokin check the king, protected by your rook?', say: 'The tokin steps to 8b, right in front of the king, guarded by your rook.' },
        },
        finish: 'Checkmate. The knight’s jump didn’t help the king.',
      },
    },
    accepted: {
      'a01 1 R*1b': 'Dropping the rook on 1b works too. It still guards the squares your tokin needs.',
      'a02 3 1b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a03 1 R*2b': 'Dropping the rook on 2b works too. It still guards the squares your tokin needs.',
      'a04 3 2b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a05 1 R*3b': 'Dropping the rook on 3b works too. It still guards the squares your tokin needs.',
      'a06 3 3b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a07 1 R*4b': 'Dropping the rook on 4b works too. It still guards the squares your tokin needs.',
      'a08 3 4b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a09 1 R*6b': 'Dropping the rook on 6b works too. It still guards the squares your tokin needs.',
      'a10 3 6b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a11 1 R*7b': 'Dropping the rook on 7b works too. It also covers 7a, so the king can’t go that way.',
      'a12 3 7b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a13 3 7b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a14 3 5b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
      'a15 3 5b7b+': 'Your rook can mate on 7b too, promoting. The tokin protects it.',
      'a16 3 5b5a': 'Your rook can mate from 5a too, along the back rank. The tokin covers the rank below.',
      'a17 3 5b5a+': 'Promoting on 5a mates too. The tokin covers the rank below.',
      'a18 3 5b8b+': 'Your rook can mate on 8b too, promoting. The tokin protects it.',
    },
    punish: {
      'main 1 R*8b': ['The king slips into the corner on 9a. Checking right away let it out, and you have no mate next move.'],
    },
  },

  E17: {
    title: 'Stop their mate and threaten yours',
    goal: 'White threatens a gold drop on 8h, protected by its knight. Find one bishop drop that stops it and supports your own mate on 2b.',
    about: {
      why: 'One piece can do two jobs. A bishop on the right diagonal can guard your king and support your attack at the same time.',
      watch: 'Trace the diagonal from 8h to 2b. Any safe square on it works.',
    },
    lines: {
      main: {
        name: 'White drops the gold anyway',
        moves: {
          '1 B*7g': { ask: 'Which bishop drop guards 8h and also protects 2b for your gold?', say: 'The bishop on 7g guards 8h, and its diagonal runs all the way to 2b.' },
          '2 G*8h': { label: 'White drops the gold', say: 'White drops the gold on 8h anyway, with check. The knight protects it.' },
          '3 7g8h': { ask: 'Which piece takes the checking gold?', say: 'The bishop takes the gold. The knight can take back, but it uses up its jump.' },
          '4 7f8h+': { say: 'The knight takes on 8h and promotes, giving check.' },
          '5 8i8h': { ask: 'Nothing protects the promoted knight. Which piece takes it?', say: 'Your king takes it.' },
        },
        finish: 'The example stops here. Your bishop answered the gold drop, and your king removed the promoted knight.',
      },
      'main#r2-G*3c-gfk8kb': {
        name: 'White blocks the diagonal',
        moves: {
          '2 G*3c': { label: 'White blocks with a gold', say: 'White drops the gold on 3c instead, cutting your bishop’s line to 2b.' },
          '3 7g3c+': { ask: 'The gold blocks your diagonal. Can your bishop simply take it?', say: 'The bishop takes the gold and promotes. From 3c it still guards 2b, and you have another gold in hand.' },
        },
        finish: 'The example stops here. You won the blocking gold and your bishop still guards 2b. It’s White’s turn.',
      },
      'main#r2-7f6h+-gfk8kb': {
        name: 'White improves the knight',
        moves: {
          '2 7f6h+': { label: 'The knight jumps and promotes', say: 'White’s knight jumps to 6h and promotes. It gives no check and doesn’t stop your threat.' },
          '3 G*2b': { ask: 'White gave you a free move. Where does the gold mate?', say: 'The gold on 2b checks the king and covers the squares beside it. Your bishop protects it.' },
        },
        finish: 'Checkmate. White spent its move elsewhere, and your threat came first.',
      },
      'main#r2-7f6h+-6gdd6z': {
        name: 'Bishop on 3c: White improves the knight',
        moves: {
          '1 B*3c': { ask: 'Which bishop drop next to 2b, on a square White can’t capture, guards 8h and protects 2b for your gold?', say: 'The bishop on 3c sees all the way down the long diagonal to 8h and protects 2b from right next to it. No White piece can take it there.' },
          '2 7f6h+': { label: 'The knight jumps and promotes', say: 'White’s knight jumps to 6h and promotes. It gives no check and doesn’t stop your threat.' },
          '3 G*2b': { ask: 'White gave you a free move. Where does the gold mate?', say: 'The gold on 2b checks the king, and your bishop on 3c protects it.' },
        },
        finish: 'Checkmate. White spent its move elsewhere, and your threat came first.',
      },
    },
    accepted: {
      'a01 1 B*3c': 'Dropping the bishop on 3c works too. From there it still sees both 8h and 2b.',
      'a01 3 3c8h': { ask: 'Which piece takes the checking gold?', say: 'Your bishop comes all the way down the diagonal and takes the gold.' },
      'a02 3 3c8h+': 'Taking the gold and promoting works too. The defense is the same if the knight takes back.',
      'a03 1 B*4d': 'Dropping the bishop on 4d works too. From there it still sees both 8h and 2b.',
      'a03 3 4d8h': { ask: 'Which piece takes the checking gold?', say: 'Your bishop comes down the diagonal and takes the gold.' },
      'a04 1 B*5e': 'Dropping the bishop on 5e works too. From there it still sees both 8h and 2b.',
      'a04 3 5e8h': { ask: 'Which piece takes the checking gold?', say: 'Your bishop comes down the diagonal and takes the gold.' },
      'a05 1 B*6f': 'Dropping the bishop on 6f works too. From there it still sees both 8h and 2b.',
      'a05 3 6f8h': { ask: 'Which piece takes the checking gold?', say: 'Your bishop comes down the diagonal and takes the gold.' },
      'a06 1 B*9i': 'Dropping the bishop on 9i works too. It guards 8h from the other side, and its diagonal still reaches 2b.',
      'a06 3 9i8h': { ask: 'Which piece takes the checking gold?', say: 'Your bishop takes the gold from 9i.' },
      'a07 3 7g3c': 'Taking the gold without promoting works too. The bishop still guards 2b.',
    },
    punish: {
      'main 1 B*6g': ['White drops the gold on 8h, protected by the knight. From 6g your bishop doesn’t cover 8h: checkmate.'],
    },
  },

  E18: {
    title: 'Gain time with checks',
    goal: 'You play Black, as Yūki Sasaki against Shintarō Saitō in the 2026 JT Cup. White threatens a mate with two gold drops on the edge. Keep checking, and find a check that also guards your king.',
    record: { black: 'Yūki Sasaki', white: 'Shintarō Saitō', event: 'Semifinal of the 47th JT Cup, September 26, 2026' },
    about: {
      why: 'When your opponent threatens mate, checks buy time: each one must be answered first. The best check also repairs your defense.',
      watch: 'White’s threat is a gold drop on 1f, protected by the knight on 2d. A bishop that guards 1f stops it.',
    },
    lines: {
      main: {
        name: 'Sasaki’s game',
        moves: {
          '1 3f5d': { ask: 'Which capture checks the king and makes White answer first?', say: 'The bishop takes the pawn on 5d and checks the king on 6c.' },
          '2 6c7c': { say: 'Saitō steps the king to 7c. Both golds are still in White’s hand.' },
          '3 P*7d': { ask: 'Which pawn drop checks and draws the king toward you?', say: 'The pawn on 7d checks. The king can take it, but that pulls it a rank closer.' },
          '4 7c7d': { say: 'Saitō’s king takes the pawn.' },
          '5 B*5b': { ask: 'Which bishop drop checks the king and also guards 1f, the square White needs?', say: 'The bishop on 5b checks the king on 7d. In the other direction its diagonal reaches 1f, so a gold dropped there could be taken.' },
          '6 7d8d': { say: 'Saitō steps the king to 8d.' },
          '7 5d8a+': { ask: 'Your king is safe now. What can you take?', say: 'The bishop takes the rook on 8a and promotes. The other bishop still guards 1f.' },
        },
        finish: 'Saitō resigned here. Your bishop on 5b guards 1f, so the two-gold mate is gone.',
      },
    },
    alsoWorks: {
      'main 7 5d8a': 'Taking the rook without promoting works too, and your other bishop still guards 1f. Sasaki promoted in the game.',
    },
    punish: {
      'main 1 9g9f': [
        'White drops a gold on 1f with check. The knight on 2d protects it.',
        'Your king steps down to 1h.',
        'The second gold drops on 1g: checkmate. This was the mate to stop. Gain time with checks first.',
      ],
    },
  },

  E19: {
    title: 'Tanigawa’s knight drop under fire',
    goal: 'You play Black, as Koji Tanigawa against Teruichi Aono. White’s gold on 3h attacks your rook. Drop a knight that keeps your attack going against each of the replies shown.',
    record: { black: 'Koji Tanigawa', white: 'Teruichi Aono', event: 'A-class ranking league, 1987' },
    about: {
      why: 'Sometimes you can let a piece go. If your attack runs on checks, your opponent never gets the time to use what it took.',
      watch: 'This is from a 1987 A-class ranking league game, with two published capture alternatives for White.',
    },
    lines: {
      main: {
        name: 'Tanigawa’s game',
        moves: {
          '1 N*3d': { ask: 'Which knight drop guards 2b, the square in front of White’s king?', say: 'The knight on 3d guards 2b, even if White takes your rook.' },
          '2 3c3b': { say: 'Aono steps the gold back to 3b, closer to the king.' },
          '3 6a5b': { ask: 'Which piece can take a defender?', say: 'Your horse takes the gold on 5b. If White takes your rook now, you have a rook check from 6a.' },
        },
        finish: 'The game excerpt stops here. Your horse took a defender, and the knight still guards 2b.',
      },
      'a-gold-takes-knight': {
        name: 'If the gold takes the knight',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 3c3d': { say: 'In this published line the gold takes your knight on 3d. From there it no longer guards 2c.' },
          '3 2i2c+': { ask: 'Your rook is attacked. Which move saves it with check?', say: 'The rook takes the pawn on 2c and promotes, checking the king.' },
          '4 P*2b': { say: 'White blocks the check with a pawn on 2b.' },
          '5 2c3d': { ask: 'Your dragon gained a diagonal step. What can it take?', say: 'The dragon takes the gold on 3d.' },
        },
        finish: 'This excerpt from the published analysis ends here. Your rook escaped with check and won back the gold.',
      },
      'a-gold-takes-rook': {
        name: 'If the gold takes the rook',
        shares: { line: 'main', through: 1 },
        moves: {
          '2 3h2i': { say: 'In this published line the gold takes your rook. White now has a rook in hand, but it’s your move.' },
          '3 R*2b': { ask: 'Your knight guards 2b. Which drop checks from there?', say: 'The rook on 2b checks the king, and your knight protects it.' },
          '4 2a3a': { say: 'The king steps sideways to 3a.' },
          '5 2b4b+': { ask: 'Which capture keeps the check going?', say: 'The rook slides to 4b, takes the horse and promotes, still checking.' },
          '6 5b4b': { say: 'White’s gold takes your dragon.' },
          '7 S*2b': { ask: 'Which silver drop checks on the square your knight still covers?', say: 'The silver on 2b checks the king, and your knight protects it.' },
          '8 3a3b': { say: 'The king steps to 3b.' },
          '9 B*2a': { ask: 'Which bishop drop checks, protected by your silver?', say: 'The bishop on 2a checks the king, and your silver protects it.' },
          '10 3b4a': { say: 'The king steps to 4a.' },
          '11 3d4b+': { ask: 'Which capture checks the king again?', say: 'The knight takes the gold on 4b and promotes, giving check.' },
          '12 4a4b': { say: 'The king takes the promoted knight.' },
          '13 G*5b': { ask: 'Which gold drop mates, protected by your horse?', say: 'The gold on 5b checks from the side, and your horse on 6a protects it.' },
        },
        finish: 'Checkmate. After White took the rook, every move you made was a check, so White never got to use it.',
      },
    },
    punish: {
      'main 1 P*2b': [
        'The king takes your pawn on 2b. Nothing guarded it.',
        'Your horse takes the gold on 5b.',
        'White’s gold takes your rook on 2i. Drop the knight on 3d first, so 2b stays guarded.',
      ],
      'a-gold-takes-knight 1 P*2b': [
        'The king takes your pawn on 2b. Nothing guarded it.',
        'Your horse takes the gold on 5b.',
        'White’s gold takes your rook on 2i. Drop the knight on 3d first, so 2b stays guarded.',
      ],
      'a-gold-takes-rook 1 P*2b': [
        'The king takes your pawn on 2b. Nothing guarded it.',
        'Your horse takes the gold on 5b.',
        'White’s gold takes your rook on 2i. Drop the knight on 3d first, so 2b stays guarded.',
      ],
    },
  },

  E20: {
    title: 'Check the king’s escape before calling it mate',
    goal: 'You play Black, as Koji Tanigawa against Michio Takahashi. Follow the attack that won the game, then test a king step that neither player played.',
    record: { black: 'Koji Tanigawa', white: 'Michio Takahashi', event: 'Game 2 of the 13th Kiō title match, 1988' },
    about: {
      why: 'Taking back isn’t the only way out of check. Before you count on a mate, test where the king can go by itself.',
      watch: 'This is the end of game 2 of the 1988 Kiō title match, the same game as the Middle game lesson on bringing out the last knight.',
    },
    lines: {
      main: {
        name: 'Tanigawa’s game',
        moves: {
          '1 S*3c': { ask: 'Which silver drop checks the king and draws the gold on 4c toward your knight?', say: 'The silver on 3c checks the king.' },
          '2 4c3c': { say: 'Takahashi’s gold from 4c takes the silver.' },
          '3 4e3c+': { ask: 'Which piece takes the gold, with check?', say: 'Your knight takes the gold on 3c and promotes, checking again.' },
          '4 3b3c': { say: 'The other gold takes the promoted knight. That empties 3b, on the same rank as the king.' },
          '5 R*5b': { ask: 'The king is on rank b with 3b and 4b now empty. Which rook drop checks from beyond the gold’s reach?', say: 'The rook on 5b checks the king along rank b.' },
        },
        finish: 'Takahashi resigned here.',
      },
      't-king-escape': {
        name: 'If the king steps away',
        shares: { line: 'main', through: 3 },
        moves: {
          '4 2b1c': { say: 'In this example the king steps to 1c instead of taking. The checks you planned along rank b no longer work.' },
          '5 R*1b': { ask: 'Test a rook check on the edge. Where does it go?', say: 'The rook drops on 1b and checks the king.' },
          '6 1a1b': { say: 'The lance on 1a takes your rook.' },
        },
        finish: 'The example stops here. The king’s own step changed which pieces could answer your checks.',
      },
    },
  },

  H3: {
    title: 'Kimura offers a bishop to win a rook',
    goal: 'You play White, as Kazuki Kimura against Masayuki Toyoshima. Drop your bishop with check where your silver on 7h makes taking it costly.',
    record: { black: 'Masayuki Toyoshima', white: 'Kazuki Kimura', event: 'Game 7 of the 60th Ōi title match, September 25–26, 2019' },
    about: {
      why: 'A checking drop that the opponent can take only at a cost often wins material either way.',
      watch: 'This is from game 7 of the 2019 Ōi title match. The published analysis shows what happens if the rook takes the bishop.',
    },
    lines: {
      main: {
        name: 'Kimura’s game',
        moves: {
          '1 B*6i': { ask: 'Which bishop drop checks the king, with your silver on 7h covering the square?', say: 'The bishop on 6i checks the king on 5h. Your silver on 7h covers 6i.' },
          '2 5h4i': { say: 'Toyoshima steps the king to 4i, off the diagonal, and keeps the rook.' },
          '3 6i3f+': { ask: 'The king has left the diagonal. How far can your bishop run?', say: 'The bishop runs up the diagonal, takes the pawn on 3f and promotes to a horse. It now stands beside Toyoshima’s bishop.' },
          '4 6a6b': { say: 'Toyoshima’s tokin steps to 6b and attacks your rook. Toyoshima is ready to give the bishop for your rook.' },
          '5 3f4f': { ask: 'Your horse can step sideways now. What can it take?', say: 'The horse takes the bishop on 4f.' },
        },
        finish: 'The game excerpt stops here. The bishop drop won a bishop, and Toyoshima’s tokin still threatens your rook.',
      },
      'ex-1': {
        name: 'If the rook takes the bishop',
        moves: {
          '1 B*6i': { ask: 'Which bishop drop checks the king, with your silver on 7h covering the square?', say: 'The bishop on 6i checks the king on 5h.' },
          '2 2i6i': { say: 'In this published analysis Toyoshima’s rook slides across the back rank and takes the bishop.' },
          '3 7h6i': { ask: 'Which piece takes the rook, with check?', say: 'Your silver takes the rook and gives check. Even if the king takes the silver, the rook is yours.' },
          '4 5h6i': { say: 'The king takes your silver and ends up on the back rank.' },
          '5 R*8h': { ask: 'Where does the rook you won go to cut off the king?', say: 'The rook drops on 8h, in front of the king’s rank. It also threatens to come down to the back rank with check.' },
        },
        finish: 'Better position for White, according to the published analysis: you have the rook, and the king has been drawn out.',
      },
    },
    punish: {
      'main 1 B*4i': ['Toyoshima’s rook takes your bishop on 4i. Nothing covered that square.'],
      'ex-1 1 B*4i': ['Toyoshima’s rook takes your bishop on 4i. Nothing covered that square.'],
    },
  },

  H7: {
    title: 'Fujii escapes the horse check',
    goal: 'You play White, as Sōta Fujii against Takuya Nagase. A horse checks your king along a diagonal. Escape, then turn on Black’s king in the middle of the board.',
    record: { black: 'Takuya Nagase', white: 'Sōta Fujii', event: 'Game 4 of the 71st Ōza title match, October 11, 2023' },
    about: {
      why: 'An escape that leaves the opponent’s king exposed can turn the whole game around.',
      watch: 'This is from game 4 of the 2023 Ōza title match. After the game, Nagase pointed to a gold drop on 4b instead of the horse check.',
    },
    lines: {
      main: {
        name: 'Fujii’s game',
        moves: {
          '1 3a2b': { ask: 'Your king is in check from the horse on 5c. Where is it safe?', say: 'The king steps to 2b, off the diagonal. Your gold on 3b guards the square.' },
          '2 N*3h': { say: 'Nagase drops a knight on 3h to guard 4f, where your bishop wanted to promote with check.' },
          '3 P*5f': { ask: 'Which pawn drop checks Black’s king, with your silver behind it?', say: 'The pawn on 5f checks the king. Your silver on 5e protects it, so the king can’t take it.' },
          '4 5g6h': { say: 'Nagase steps the king back to 6h.' },
          '5 R*9h': { ask: 'Rank h is open toward the king. Where can a rook check from beyond its reach?', say: 'The rook drops on 9h and checks along the open rank.' },
          '6 N*7h': { say: 'Nagase blocks with the other knight on 7h.' },
          '7 5f5g+': { ask: 'Which piece can check the king again?', say: 'The pawn pushes to 5g and promotes. The tokin checks the king on 6h diagonally.' },
        },
        finish: 'The game excerpt stops here. Your king escaped, and Black’s king is under repeated checks.',
      },
    },
    alsoWorks: {
      'main 5 R*8h': 'A rook drop on 8h also checks. Fujii dropped it on 9h in the game.',
    },
    punish: {
      'main 3 3g4f+': [
        'Nagase’s knight on 3h takes your horse on 4f.',
        'Your silver takes the knight back, but you gave your bishop for a knight. The knight drop was there to guard 4f.',
      ],
    },
  },
};
