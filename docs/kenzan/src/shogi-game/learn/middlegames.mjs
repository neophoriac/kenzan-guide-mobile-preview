const kingLeavesTheDiagonal = {
  usi: '7a8a',
  hint: 'White moves its king off the bishop’s diagonal to escape check.',
  why: 'White moves the king off the bishop’s diagonal. This answers the check and leaves the rook where your silver can take it.',
};

function captureTheExposedRook(from, alreadyPromoted = false) {
  const capture = `${from}4b`;
  if (alreadyPromoted) {
    return {
      usi: capture,
      hint: 'White had to save its king. Which of the two pieces you threatened can your silver still reach?',
      why: 'Use your promoted silver to take the rook on 4b. The bishop’s check gave you time to make the capture.',
    };
  }
  return {
    usi: `${capture}+`,
    hint: 'White had to save its king. Which of the two pieces you threatened can your silver still reach?',
    why: 'Take the rook on 4b. If you promote, the silver gains a sideways step, useful for fighting close to the enemy king.',
    alternatives: [{ usi: capture, why: 'You still win the rook. Keeping the silver preserves its ability to step diagonally backward.' }],
  };
}

const kingLeavesTheFile = {
  usi: '6e5f',
  hint: 'White steps its king off the lance’s column. This ends the check but leaves the line open.',
  why: 'White steps off the sixth column. The king is too far from 6c to take back there, so your lance has a clear run to the rook.',
};

function captureTheSkeweredRook(from) {
  return {
    usi: `${from}6c+`,
    hint: 'Follow the open column past the square the king just left. What is now within reach of your lance?',
    why: 'Take the rook at the far end of the open column. Promoting gives the lance short moves sideways and backward, useful this far up the board.',
    alternatives: [{ usi: `${from}6c`, why: 'The capture also works without promotion. Your lance can still move straight ahead from 6c.' }],
  };
}

const habuRookVariation = {
  title: 'Analysis · What if the rook takes?',
  finish: 'Checkmate. Your horse covers the king’s exits, and your lance protects the horse all the way from 2g. This published analysis shows the danger Kato avoided in the game.',
  moves: [
    {
      usi: 'S*5b',
      hint: 'Find a square on the rook’s row where a silver would threaten the gold and tempt the rook to capture it.',
      why: 'Offer the silver on 5b, on the same row as the rook on 8b. This time the rook takes it, leaving the king on the bishop’s diagonal.',
    },
    {
      usi: '8b5b',
      hint: 'The rook takes your silver and the king stays in place.',
      why: 'White’s rook takes the silver. White has gained a piece, but the king is still on the diagonal from 1d. You have a bishop in hand to use it.',
    },
    {
      usi: 'B*1d',
      hint: 'The rook has moved and the king is still in place. Find an open diagonal where you can drop the bishop far enough away to give check safely.',
      why: 'Drop on 1d to check the king on 3b from a distance. The check runs through 2c, where White can try to block with a piece from hand.',
    },
    {
      usi: 'N*2c',
      hint: 'White puts a knight between your bishop and the king to stop the check.',
      why: 'White drops a knight between your bishop and the king. This stops the check for a turn, but the knight lands where your bishop can take it and promote.',
    },
    {
      usi: '1d2c+',
      hint: 'Can you remove the piece that blocked the check? Consider which version of your bishop can also step one square straight.',
      why: 'Take the blocking knight on 2c and promote. The bishop checks again. It becomes a horse that can later step straight to 2b to finish the attack.',
    },
    {
      usi: '3b3a',
      hint: 'White retreats to the back row to escape the check.',
      why: 'White retreats to the back row to get off the diagonal. Your horse now guards the square beside the king where you can drop another silver.',
    },
    {
      usi: 'S*2b',
      hint: 'Find a silver drop that checks the king and that your promoted bishop guards. Think about where the rook would land if it took the silver.',
      why: 'Drop on 2b, where the horse guards the silver. The silver checks the king diagonally. If the rook takes it, the rook lands in front of the horse and just below where the king will be forced to go.',
    },
    {
      usi: '5b2b',
      hint: 'White slides the rook across and takes the silver that gave check.',
      why: 'White’s rook slides across to remove the piece giving check. It lands directly in front of your horse. First use a gold to steer the king behind that rook.',
    },
    {
      usi: 'G*4a',
      hint: 'Find a protected gold drop that drives the king behind its rook. The promoted bishop can guard a drop along its diagonal.',
      why: 'Drop the gold on 4a, beside the king. Your horse’s diagonal guards that square, and the gold leaves the king only 2a, directly behind the rook.',
    },
    { usi: '3a2a', why: 'White takes the only legal escape, directly behind the rook. The rook now stands between your horse and the king, with nowhere left for the king to run once it falls.' },
    {
      usi: '2c2b',
      hint: 'Your promoted bishop can take a one-square step straight ahead. Look behind it to see which piece would guard it after the move.',
      why: 'Use the horse’s new straight step to take the rook. Moving the horse also clears the column for your lance at 2g, so the king cannot take the horse back.',
    },
  ],
};

const mateAfterGoldCapture = {
  usi: 'G*4a',
  hint: 'The king moved off your bishop’s diagonal. Look along that diagonal for a protected square where a gold can cover the king’s exits.',
  why: 'Drop the gold on 4a. Your bishop guards it from 1d, and the gold attacks the king at close range while covering its exits.',
};

// Yajima’s analysis covers both king moves after the bishop check.
const habuGoldCapture = {
  usi: '6a5b',
  replyTitle: 'Analysis · The gold takes the silver',
  hint: 'The gold takes your silver and the king stays in place.',
  why: 'This is a published variation. The gold leaves 6a to take your silver, and the king remains on the bishop’s diagonal.',
  continuation: [
    {
      usi: 'B*1d',
      hint: 'The king stayed in place when the gold moved. Which diagonal offers a safe bishop check?',
      why: 'Drop the bishop on 1d. It checks along the diagonal through 2c and 3b. The far end of that line at 4a can support a second drop once the king steps away.',
    },
    {
      usi: '3b4b',
      replyTitle: 'The king steps toward the center',
      why: 'The king steps off the diagonal toward the middle. The square it left is now clear, so your bishop sees all the way past it.',
      alternatives: [{
        usi: '3b3a',
        replyTitle: 'The king retreats to the back rank',
        why: 'The king steps back to escape the bishop. It is now beside the far end of your bishop’s diagonal.',
        continuation: [{
          ...mateAfterGoldCapture,
          alternatives: [{
            usi: 'G*3b',
            why: 'The gold also gives mate from 3b in this position. The bishop guards the gold, and the gold covers both neighboring squares on the back rank.',
          }],
        }],
      }],
    },
    mateAfterGoldCapture,
  ],
  finish: 'Checkmate. The bishop and gold work together after the gold capture. In the game Kato moved his king before Habu could drop the bishop.',
};

export const middlegameLessons = [
  {
    id: 'M1',
    title: 'Lure a defender away',
    category: 'midgame',
    guidedReplies: true,
    sources: [{ title: 'Shogi teaching study · Striking-pawn example', url: 'https://www.ihpc.se.ritsumei.ac.jp/hpc/papers/m14/nakagawa.pdf' }],
    level: 'intermediate',
    start: '7k1/9/3bg4/9/9/9/9/3R5/K8 b P 1',
    goal: 'Win the bishop without letting the gold take your rook in return.',
    finish: 'The pawn drew the gold one square too far forward. Your rook survived the capture, and the bishop is yours to drop later.',
    moves: [
      {
        usi: 'P*5d',
        hint: 'The gold guards the bishop. Where could you drop a pawn that threatens the gold and gives it a reason to leave?',
        why: 'Drop the pawn on 5d, directly in front of the gold. It threatens the gold, and taking it pulls the defender off the bishop. A pawn on a neighboring column cannot threaten the gold on 5c.',
      },
      {
        usi: '5c5d',
        replyTitle: 'The gold takes the pawn',
        why: 'White takes the pawn. Look back at the bishop. The gold would now have to step diagonally backward to defend it, a move a gold cannot make.',
        alternatives: [{
          usi: '6c7b',
          replyTitle: 'The bishop gets out of the way',
          why: 'White saves the bishop by moving it out of the rook’s column. The gold stays where your pawn can take it.',
          continuation: [{
            usi: '5d5c+',
            hint: 'The bishop escaped. Which piece did White leave within reach of your pawn?',
            why: 'Take the gold with your pawn. The bishop on 7b can take on 5d along its diagonal, but it cannot reach the pawn once it moves to 5c.',
            alternatives: [{ usi: '5d5c', why: 'The pawn wins the gold on the same square without promoting.' }],
          }],
          finish: 'White saved the bishop, so your pawn took the gold instead. After a sacrifice is declined, check what the opponent left behind.',
        }],
      },
      {
        usi: '6h6c+',
        hint: 'The gold has moved. Look for a capture it can no longer answer.',
        why: 'Take the bishop while its defender is out of reach. Promotion makes your rook a dragon, which keeps its long straight moves and gains a one-square diagonal step.',
        alternatives: [{ usi: '6h6c', why: 'Taking the bishop safely is the goal. Keeping the rook unpromoted still wins the piece.' }],
      },
    ],
  },
  {
    id: 'M2',
    title: 'Attack two pieces with one silver',
    category: 'midgame',
    guidedReplies: true,
    sources: [{ title: 'Japan Shogi Association · Piece-by-piece tactics and the split silver', url: 'https://store.shogi.or.jp/view/item/000000002630' }],
    level: 'beginner',
    start: '7k1/9/9/9/4g1r2/9/9/9/K8 b S 1',
    goal: 'Give White two pieces to save and only one turn to do it.',
    finish: 'An attack on two targets at once is called a fork. White saved the rook and you took the gold. Try the other reply to see how White can protect both.',
    moves: [
      {
        usi: 'S*4d',
        hint: 'A silver reaches one square along each diagonal. Find a drop that attacks both pieces without letting the gold take it.',
        why: 'Drop the silver on 4d. Its two backward diagonals reach the rook on 3e and the gold on 5e. From 4f it could attack both pieces too, but White’s gold could take it immediately.',
      },
      {
        usi: '3e3b',
        replyTitle: 'White retreats the rook',
        hint: 'White saves the rook by pulling it back along its column.',
        why: 'White pulls the rook clear. That saves the piece that can travel the length of the board, but the gold is still within your silver’s reach.',
        alternatives: [{
          usi: '5e4e',
          replyTitle: 'The gold guards the rook',
          why: 'White’s gold moves out of the silver’s reach and guards the rook from beside it. The gold now threatens your silver too.',
          continuation: [{
            usi: '4d4c+',
            hint: 'The gold can take back if you capture the rook. The silver is under attack. Find a safe retreat and check the rook’s column before you move.',
            why: 'Withdraw to 4c, outside the gold’s reach and off the rook’s column. Moving diagonally to 3c would put the silver in the rook’s path.',
            alternatives: [
              { usi: '4d4c', why: 'The silver is just as safe on 4c without promotion.' },
              { usi: '4d5c', why: 'The diagonal retreat to 5c also takes the silver beyond the gold’s reach and away from the rook.' },
              { usi: '4d5c+', why: 'The silver can promote on the safe retreat to 5c.' },
            ],
          }],
          finish: 'White kept both pieces and you saved your silver. After a fork, see whether the two targets can protect each other before taking.',
        }, {
          usi: '5e5f',
          replyTitle: 'The gold leaves the rook unguarded',
          why: 'White moves the gold forward to save it. From there the gold is too far away to take back on the rook’s square.',
          continuation: [{
            usi: '4d3e',
            hint: 'The gold got away. Use the silver’s backward diagonal to take the other target.',
            why: 'Take the rook on 3e. White saved the gold, so this time the larger piece goes into your hand.',
          }],
          finish: 'The silver can take either target, depending on which piece White saves.',
        }],
      },
      {
        usi: '4d5e',
        hint: 'White saved one of the two pieces you attacked. Which one is still within reach?',
        why: 'The rook has escaped, and the gold is still on 5e. Take it before it can escape too. A captured piece goes into your hand, ready to drop on a later turn.',
      },
    ],
  },
  {
    id: 'M3',
    title: 'Uncover a check with your bishop',
    category: 'midgame',
    level: 'intermediate',
    start: '2k6/5r3/9/5S3/9/9/8B/9/K8 b - 1',
    goal: 'Clear the path from bishop to king while setting up a second attack on the rook.',
    finish: 'Your silver uncovered an attack by a piece that stayed put. This is a discovered check. White’s king move gave the silver time to capture the rook.',
    moves: [
      {
        usi: '4d4c',
        hint: 'Find a square where the silver steps out of your bishop’s way and attacks the rook. Can you also stop the rook from sliding down to block the check?',
        why: 'Move the silver to 4c to uncover the bishop’s check and threaten the rook directly ahead on 4b. The silver also stands in the rook’s way, so the rook cannot slide down to 4d to block the check.',
        alternatives: [
          { usi: '4d4c+',
            why: 'Promoting on 4c still clears the bishop’s diagonal. Your promoted silver keeps the forward step that threatens the rook.',
            continuation: [kingLeavesTheDiagonal, captureTheExposedRook('4c', true)] },
          { usi: '4d3c',
            why: 'The step to 3c opens the bishop’s diagonal and threatens the rook diagonally. White’s king can still escape and leave the rook behind. This gives White an extra defense, because the rook could slide to 4d to block.',
            continuation: [kingLeavesTheDiagonal, captureTheExposedRook('3c')] },
          { usi: '4d3c+',
            why: 'The promoted silver on 3c still threatens 4b and the bishop gives check. White could also block with the rook on 4d from this position.',
            continuation: [kingLeavesTheDiagonal, captureTheExposedRook('3c', true)] },
        ],
      },
      kingLeavesTheDiagonal,
      captureTheExposedRook('4c'),
    ],
  },
  {
    id: 'M4',
    title: 'Turn a spare pawn into a threat',
    category: 'midgame',
    level: 'beginner',
    start: '7k1/4g4/8p/9/9/B8/9/9/K8 b Pp 1',
    goal: 'Turn a pawn from your hand into a protected attacker near White’s gold.',
    finish: 'A promoted pawn is called a tokin. Your bishop protects it, so White would lose the gold by capturing it here.',
    moves: [
      {
        usi: 'P*6d',
        hint: 'A pawn must move to promote. Find a square the bishop guards near the gold, then look for a drop one pawn move away.',
        why: 'Drop on 6d to set up the next move to 6c, where the pawn can promote. The bishop guards 6c, and the promoted pawn can attack the gold from that square. A drop straight onto 6c would stay unpromoted.',
      },
      { usi: '1c1d', why: 'White pushes a pawn at the far edge. That spends the one turn White had to interfere with your pawn before it advances.' },
      {
        usi: '6d6c+',
        hint: 'Your pawn can advance onto the bishop’s diagonal. Which version of the pawn would threaten the gold from there?',
        why: 'Move to 6c and promote so the pawn can attack the gold diagonally on 5b. An ordinary pawn could only attack straight ahead. Your bishop can take back if White captures the promoted pawn.',
      },
    ],
  },
  {
    id: 'M5',
    title: 'Drive the king away from its rook',
    category: 'midgame',
    level: 'beginner',
    start: '9/9/3r5/9/3k5/9/9/9/K8 b L 1',
    goal: 'Use a lance to reach a rook hiding behind its king.',
    finish: 'This is a skewer. The king had to leave the line of attack, uncovering the rook behind it.',
    moves: [
      {
        usi: 'L*6g',
        hint: 'Look for the column that holds both the king and the rook. How far away does the lance need to land to give check without being captured?',
        why: 'Drop your lance on the sixth column, with the king between it and the rook. From 6g, 6h or 6i the lance can check safely. At 6f it would be right next to the king, which could take it.',
        alternatives: [
          { usi: 'L*6h',
            why: 'The lance checks from a safe distance on the same column. Once the king leaves, the rook is on its straight path.',
            continuation: [kingLeavesTheFile, captureTheSkeweredRook('6h')] },
          { usi: 'L*6i',
            why: 'A lance reaches as far as an open column allows. It can check from the back row and reach the rook once the king steps aside.',
            continuation: [kingLeavesTheFile, captureTheSkeweredRook('6i')] },
        ],
      },
      kingLeavesTheFile,
      captureTheSkeweredRook('6g'),
    ],
  },
  {
    id: 'M6',
    title: 'Block a check with a defended pawn',
    category: 'midgame',
    level: 'intermediate',
    start: '8k/9/9/9/9/9/9/3G5/1K4+r2 b P 1',
    goal: 'Block the check with a pawn on a square you can defend.',
    finish: 'You stopped the check and captured the dragon. Captured pieces lose their promotion, so you now hold a rook.',
    moves: [
      {
        usi: 'P*6i',
        hint: 'Put a piece between the promoted rook and your king. Find a blocking square where one of your pieces could take the rook if it captures.',
        why: 'The dragon, a promoted rook, attacks along the back row. Drop the pawn on 6i where your gold can step straight back to take the dragon. A pawn on 5i or 4i would block the first check but leave no way to take back.',
        alternatives: [
          {
            usi: 'P*7i',
            why: 'On 7i the pawn is next to your king. It blocks the attack, and your king can take the dragon if it captures there. Check that no white piece guards the landing square.',
            continuation: [
              { usi: '3i7i', why: 'White tests your block by taking the pawn with the dragon. The king is in check again, but the dragon is now directly beside it and has no defender.' },
              {
                usi: '8i7i',
                hint: 'The attacker is beside your king. Is its square guarded by any other White piece?',
                why: 'Step onto 7i with the king to capture the dragon. No white piece attacks the square, so your king is safe after the capture.',
              },
            ],
          },
        ],
      },
      { usi: '3i6i', why: 'White tries to break through by taking the pawn and giving check again. The dragon has landed on the very square your gold guards.' },
      {
        usi: '6h6i',
        hint: 'Find the piece that can remove the attacker while your king stays put.',
        why: 'Step the gold straight back to take the dragon. This removes the piece attacking your king, so there is no need to move the king itself.',
      },
    ],
  },
  {
    id: 'M7',
    title: 'Keep the knight’s jump',
    category: 'midgame',
    level: 'advanced',
    start: '3r1k3/9/9/9/3N5/9/9/9/K8 b - 1',
    goal: 'Use the knight’s original jump to threaten the king and rook together.',
    finish: 'Waiting one turn to promote made the fork possible. What mattered was which squares the knight could reach after its first jump.',
    moves: [
      {
        usi: '6e5c',
        hint: 'Picture the knight’s next jump from each possible landing square. Can you reach a spot where its two jumps threaten the king and rook at once?',
        why: 'Jump to 5c and choose Keep. From there the knight can jump again to 4a or 6a, where the king and rook stand. The other landing square, 7c, misses the king. Promoting now would lose both jumps.',
      },
      { usi: '4a3a', why: 'White moves the king out of check. Your knight can still reach its other target, the rook, with the second of those two jumps.' },
      {
        usi: '5c6a+',
        hint: 'The king has moved. Use the jump you kept to collect the other piece.',
        why: 'Use the jump to capture the rook. Promotion is required on the last row because an ordinary knight there would never have another move.',
      },
    ],
  },
  {
    id: 'M8',
    title: 'Capture past a pinned defender',
    category: 'midgame',
    level: 'advanced',
    start: '4k4/9/4s4/5b3/6S2/9/9/4R4/1K7 b - 1',
    goal: 'Spot a defender that appears to protect a bishop but cannot legally take you back.',
    finish: 'White’s silver was pinned. While it stood between your rook and the king, the rules kept it from leaving that column to save the bishop.',
    moves: [
      {
        usi: '3e4d',
        hint: 'Trace your rook’s line to the king. Which defender cannot leave that line, and what would it usually protect?',
        why: 'Take the bishop on 4d with your silver. White’s silver can step there, but leaving 5c would uncover your rook’s attack on the king. Follow the line from your rook through 5c to see why the capture is safe.',
      },
      { usi: '5a6a', why: 'White steps the king off your rook’s column. This frees the defending silver to move on a later turn. You get to play first, while that silver is still in reach.' },
      {
        usi: '4d5c+',
        hint: 'White’s king has stepped away. Which piece can you capture now, before it gets a chance to move?',
        why: 'Take the freed silver on 5c before White can move it away. Your rook guards the square, and your silver can promote when it lands there.',
        alternatives: [
          { usi: '4d5c', why: 'Taking with your unpromoted silver works too. Your rook still guards 5c.' },
          { usi: '5h5c+', why: 'Your rook can also take the silver on 5c. The silver you moved to 4d now guards the rook, which can promote there.' },
          { usi: '5h5c', why: 'Taking with the rook also wins the silver. Your silver on 4d guards 5c, and the rook can stay unpromoted.' },
        ],
      },
    ],
  },
  {
    id: 'H1',
    historical: {
      players: 'Yoshiharu Habu – Hifumi Kato', event: '38th NHK Cup · 1989', learnerSide: 'b',
      sources: [{ title: 'Annotated game and capture variations', url: 'https://book.mynavi.jp/shogi/detail/id=152406' }],
    },
    title: 'Play Habu’s silver sacrifice',
    category: 'midgame',
    level: 'advanced',
    start: 'ln1g5/1r4k2/p2pppn2/2ps2p2/1p7/2P6/PPSPPPPLP/2G2K1pr/LN4G1b b BG2SLPnp 61',
    goal: 'Play Habu’s attack against Kato in their 1989 NHK Cup game. Look for a silver drop that seems to give the piece away.',
    finish: 'You played the moves from the game, and Habu went on to win. Try the capture replies to see why Kato chose to move his king.',
    moves: [
      {
        usi: 'S*5b',
        hint: 'Find a square where the gold and rook could both take your silver. If either takes it, look for a diagonal your bishop could use to check the king.',
        why: 'Habu chose 5b because both the gold on 6a and the rook on 8b can take a silver there. If either takes the bait, a bishop dropped on 1d checks along the diagonal to the king. The silver also threatens the gold if Kato moves the king.',
      },
      {
        usi: '3b4b',
        replyTitle: 'Game · The king leaves the diagonal',
        hint: 'Kato leaves your silver alone and moves his king off the diagonal. The bishop drop would no longer give check.',
        why: 'Kato leaves the silver alone and steps his king off the diagonal from 1d. The bishop drop would no longer give that check. Look at the gold your silver can now take.',
        alternatives: [
          {
            ...habuRookVariation.moves[1],
            replyTitle: 'Analysis · The rook takes the silver',
            continuation: habuRookVariation.moves.slice(2),
            finish: habuRookVariation.finish,
          },
          habuGoldCapture,
        ],
      },
      {
        usi: '5b6a',
        hint: 'What can the silver take now? After the capture, keep in mind which version of the silver can step diagonally backward toward the king.',
        why: 'Capture the gold on 6a and choose Keep, as Habu did. An ordinary silver there can step diagonally back to 5b, toward Kato’s king. Promoting gives up that backward diagonal.',
      },
    ],
    variations: [habuRookVariation],
  },
];
