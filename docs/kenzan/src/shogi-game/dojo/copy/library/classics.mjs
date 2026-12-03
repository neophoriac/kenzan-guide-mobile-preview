// Library copy · Classic mate problems (T1–T2).
// Authored by the designer. Wire it in without rewording. Schema and keys: ./README.md.
// Both are published Edo-period tsume. In tsume the attacker has no king, so the board shows
// yours in a far corner, where no line reaches it. White holds every piece not on the board.

export default {
  T1: {
    title: 'Zukō No. 92: clear the file for the lance',
    goal: 'Mate in 13. Every move you make must be check, and White defends as long as it can.',
    about: {
      why: 'Itō Kanju presented Shōgi Zukō to the shogun in 1755. Here three of your pieces are given up one after another, each check moving a defender or the king, until your lance on 3g can run up the empty file.',
      watch: 'White holds every piece not on the board, so a check from a distance can be blocked by a drop. Your king in the corner takes no part.',
    },
    lines: {
      main: {
        name: 'The published solution',
        moves: {
          '1 2c2b+': { ask: 'Which check gives up a piece but drags the king off 3a?', say: 'Your lance promotes on 2b with check. Only the king can take it.' },
          '2 3a2b': { say: 'The king takes the lance and leaves 3a.' },
          '3 4c1c+': { ask: 'Their silver on 2d guards 1c. Which check draws it off 2d?', say: 'Your rook promotes on 1c with check, right beside the king.' },
          '4 2d1c': { say: 'The silver takes the dragon and leaves 2d.' },
          '5 1d2c+': { ask: 'Which piece can now check from 2c?', say: 'Your bishop promotes on 2c with check.' },
          '6 2b1a': { say: 'The king retreats into the corner.' },
          '7 2c3c': { ask: 'Which horse move checks along the diagonal and keeps the king in the corner?', say: 'The horse checks from 3c along the diagonal to 1a.' },
          '8 2a2b': { say: 'Their pawn steps to 2b and blocks the diagonal.' },
          '9 3e2c': { ask: 'Which piece can check the cornered king from 2c?', say: 'Your knight jumps to 2c with check.' },
          '10 1a2a': { say: 'The king steps to 2a, its only square.' },
          '11 3c4c': { ask: 'Your lance on 3g waits behind the horse. Which check clears its file?', say: 'The horse moves off file 3 to 4c and checks along the diagonal to 2a.' },
          '12 5d4c': { say: 'Their horse takes yours. File 3 is now open from 3g to 3a.' },
          '13 3g3a+': { ask: 'Which piece can use the open file?', say: 'Your lance runs to 3a and promotes, next to the king.' },
        },
        finish: 'Checkmate. The sacrifices drew the king off 3a and the silver off 2d, and the last one cleared file 3 for the lance.',
      },
    },
  },

  T2: {
    title: 'Mujō No. 77: three golds to draw the king out',
    goal: 'Mate in 11. Every move you make must be check, and White defends as long as it can.',
    about: {
      why: 'Itō Sōkan III presented Shōgi Mujō to the shogun in 1734. Here all three golds you drop and both your horses are captured, and each capture moves a defender or the king where the final gold can mate.',
      watch: 'White holds every piece not on the board. Your king in the corner takes no part.',
    },
    lines: {
      main: {
        name: 'The published solution',
        moves: {
          '1 G*7h': { ask: 'Their knight on 8f guards the king. Which gold drop checks and lures it away?', say: 'A gold from your hand checks on 7h.' },
          '2 8f7h+': { say: 'The knight takes the gold and promotes. It has left 8f.' },
          '3 G*7g': { ask: 'Which drop checks again from right beside the king?', say: 'A second gold checks on 7g.' },
          '4 7h7g': { say: 'The promoted knight takes it.' },
          '5 4i7f': { ask: 'Which long piece can reach 7f with check?', say: 'Your horse slides from 4i to 7f with check.' },
          '6 8g7f': { say: 'The king takes the horse and moves up to 7f.' },
          '7 G*8f': { ask: 'Their tokin on 9f guards 8f. Which drop checks and draws it in?', say: 'Your last gold from hand checks on 8f.' },
          '8 9f8f': { say: 'The tokin takes the gold.' },
          '9 6d6e': { ask: 'Which check draws the king to 6e?', say: 'Your other horse checks from 6e.' },
          '10 7f6e': { say: 'The king takes the horse.' },
          '11 5g6f': { ask: 'Which piece can step next to the king with check?', say: 'Your gold steps up to 6f with check.' },
        },
        finish: 'Checkmate. Each sacrifice moved a defender or the king, until a gold that never left the board could finish.',
      },
    },
  },
};
