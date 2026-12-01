// Original reduced practice positions. The linked sources teach the tactics.
const checkmateRules = {
  title: 'Japan Shogi Association · Check and checkmate',
  url: 'https://www.shogi.or.jp/knowledge/shogi/04.php',
};

export const matingEndgames = [
  {
    id: 'E8',
    title: 'Finish with a knight that cannot be blocked',
    category: 'endgame',
    level: 'beginner',
    guidedReplies: true,
    start: '9/8k/9/9/8S/6R2/9/9/1K7 b N 1',
    goal: 'Use your rook to keep the king on the edge. Then use a knight from your hand to finish, whichever way the king runs.',
    finish: 'The rook kept the king on the edge. The knight jumped straight to the attack, so there was no line White could block.',
    sources: [
      checkmateRules,
      { title: 'Akihisa Ogawa · Common mating patterns, including the knight', url: 'https://book.mynavi.jp/shogi/detail/id=77781' },
    ],
    moves: [
      {
        usi: '3f3b+',
        hint: 'Look for a rook check from the side. Could promotion close the king’s diagonal exits toward the middle of the board?',
        why: 'Move the rook to 3b and promote it. A promoted rook is called a dragon. It still checks across the row, and its added one-square diagonal steps cover 2a and 2c. An ordinary rook would leave those exits open.',
      },
      {
        usi: '1b1a',
        replyTitle: 'The king retreats to the corner',
        why: 'White retreats along the edge. The dragon covers the king’s exits toward the middle, and the corner gives the king no more room to retreat.',
        alternatives: [
          {
            usi: '1b1c',
            replyTitle: 'The king comes down the edge',
            why: 'White moves toward you. The dragon still shuts off 2b and 2c. Your silver covers the two forward exits, 1d and 2d.',
            continuation: [
              {
                usi: 'N*2e',
                hint: 'Count two rows back from the king and one column toward the center. A knight can reach the king from there.',
                why: 'Drop the knight on 2e. It jumps to 1c, the king’s new square. The king is too far away to capture the knight, and the dragon and silver already cover its exits.',
              },
            ],
            finish: 'When the king came toward you, the silver took away its extra exits. You dropped the knight two rows behind the new king square.',
          },
        ],
      },
      {
        usi: 'N*2c',
        hint: 'Count two rows back from the king and one column toward the center. Would a knight dropped there reach the corner?',
        why: 'Drop the knight on 2c. It jumps to 1a, so there is no square between the knight and king where a piece could block. The dragon covers the squares the king could run to.',
      },
    ],
  },
  {
    id: 'E9',
    title: 'Change the finish when White blocks',
    category: 'endgame',
    level: 'advanced',
    guidedReplies: true,
    start: '7pk/9/9/7Rp/6B2/9/9/9/1K7 b Rn 1',
    goal: 'Check with the bishop and watch how White answers. Even two blocks on the same square can call for different finishes.',
    finish: 'White’s pawn had to leave 2a to block. That made it safe to take on 2b and promote. Try the knight block on the same square to see why taking there no longer works.',
    sources: [
      checkmateRules,
      { title: 'Mynavi · Comparing blocks in a Sōta Fujii puzzle', url: 'https://book.mynavi.jp/shogi/detail/id=113381' },
    ],
    moves: [
      {
        usi: '3e4d',
        hint: 'Trace a clear diagonal to the corner. Can your bishop give check at a distance while your rook keeps the king from escaping toward the center?',
        why: 'Move the bishop to 4d. It attacks the corner along the diagonal through 3c and 2b. The rook controls the second column below White’s pawn, so the king has one escape along the edge and three ways to block.',
      },
      {
        usi: '2a2b',
        replyTitle: 'A pawn steps in next to the king',
        why: 'White moves the pawn down from 2a to block the diagonal. The pawn has stopped the check, but it has vacated 2a and has no piece behind it that can take back on 2b.',
        alternatives: [
          {
            usi: 'N*2b',
            replyTitle: 'A knight drops next to the king',
            why: 'White places a knight on 2b. The block looks like the pawn’s, but now the pawn stays on 2a. If you take the knight, that pawn can take your attacker.',
            continuation: [
              {
                usi: '2d1d',
                hint: 'Leave the knight where it is. Look for a rook check along the edge. The knight cannot leave the bishop’s diagonal without exposing its own king.',
                why: 'Take the pawn on 1d with your rook. White’s 2a pawn occupies one exit and the bishop keeps the knight on 2b. If the knight jumps to take your rook, it opens the bishop’s check again, so White cannot play that capture.',
                alternatives: [
                  { usi: 'R*1c', why: 'A rook from your hand gives the same mate on the edge. The bishop holds the knight in place, and the rook already on the board still covers 2b.' },
                ],
              },
            ],
            finish: 'Keeping the knight on the bishop’s diagonal let you attack down the edge with a rook. The pawn’s location made all the difference.',
          },
          {
            usi: 'N*3c',
            replyTitle: 'A knight drops farther away',
            why: 'The knight blocks at 3c and cuts off the bishop before it reaches 2b. That opens an escape square if you move the rook that is covering the second column.',
            continuation: [
              {
                usi: 'R*1c',
                hint: 'One rook needs to stay where it is. Use the rook in your hand to check along the edge, above White’s pawn.',
                why: 'Drop the reserve rook on 1c above the pawn. Your original rook still guards 2b. Taking the pawn from 2d would abandon that square and let the king escape there.',
              },
            ],
            finish: 'The farther block loosened the king’s escape through 2b. Using the reserve rook kept your other rook in position to cover it.',
          },
          {
            usi: '1a1b',
            replyTitle: 'The king steps down the edge',
            why: 'White leaves the corner. Your bishop still controls the square the king just vacated, so you can use it to support a rook drop there.',
            continuation: [
              {
                usi: 'R*1a',
                hint: 'Check from the square the king just left. Can your bishop protect a rook there?',
                why: 'Drop the rook on 1a behind the king. Your bishop protects it. The rook on the board covers 2a, 2b, and 2c, and the dropped rook covers the edge. White cannot block a rook that is checking from right beside the king.',
              },
            ],
            finish: 'The king changed rows, so the corner became a safe place to drop the rook. Your two rooks covered its remaining exits.',
          },
        ],
      },
      {
        usi: '4d2b+',
        hint: 'Can you take the blocking pawn with a piece that will cover the king’s straight exits after promotion?',
        why: 'Take the pawn with your bishop and promote it. The promoted bishop still checks diagonally and gains a one-square straight move. That covers 2a and 1b. Your rook guards 2b, so the king cannot take the bishop.',
        alternatives: [
          { usi: '2d2b+', why: 'The rook can also take the pawn. Promote it to a dragon so its added diagonal step checks the king. The dragon covers 2a and 1b, and your bishop guards it on 2b.' },
        ],
      },
    ],
  },
  {
    id: 'E10',
    title: 'Offer a lance to open the rook’s line',
    category: 'endgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '5k3/6LR1/9/9/9/9/9/9/1K7 b R 1',
    goal: 'Your lance is in your rook’s way. Move it with check, even if the king can take it, and use your second rook to finish.',
    finish: 'The lance drew the king onto the back row square you wanted and cleared the row in front of it. The two rooks covered one row each.',
    sources: [
      { title: 'Mynavi · A mating sacrifice in Tatsuya Futakami’s puzzle collection', url: 'https://book.mynavi.jp/shogi/blog/detail/id=34526' },
      checkmateRules,
    ],
    moves: [
      {
        usi: '3b3a+',
        hint: 'The rook will need to sweep across the row it shares with the lance. Can the lance clear that row while giving check?',
        why: 'Advance the lance to 3a. A lance must promote on the last row because it has nowhere farther to go. It now moves like a gold, so it checks the king sideways. Moving it also frees the rook to cover the full row below the king.',
      },
      {
        usi: '4a3a',
        replyTitle: 'The king takes the lance',
        why: 'White captures the promoted lance because nothing guards its square. The king is now close to a square your rook can protect on the back row.',
        alternatives: [
          {
            usi: '4a5a',
            replyTitle: 'The king moves away from the lance',
            why: 'White moves sideways instead of taking. The promoted lance stays on the board and guards the square the king just left.',
            continuation: [
              {
                usi: 'R*4a',
                hint: 'Check from the back row. A rook dropped beside the king needs protection. You can also drop it farther away, beyond the king’s reach.',
                why: 'Drop the rook on 4a, where your promoted lance protects it. A drop right beside the king on 6a would be unguarded, so the king could take it.',
                alternatives: ['7a', '8a', '9a'].map(square => ({
                  usi: `R*${square}`,
                  why: 'The rook checks from farther along the same row, beyond the king’s reach. Your first rook still covers every escape on the row below.',
                })),
              },
            ],
            finish: 'When White left the lance in place, it could protect the rook drop. A rook beyond the king’s reach along the back row also worked.',
          },
        ],
      },
      {
        usi: 'R*2a',
        hint: 'Use the rook in your hand on the back row. Look for a drop your other rook can guard without blocking its path across the second row.',
        why: 'Drop the rook on 2a beside the king. Your first rook protects it and covers the row below. White has the lance in hand now, but there is no space between the rook and king to drop it.',
      },
    ],
  },
  {
    id: 'E11',
    title: 'Capture a silver you can drop for mate',
    category: 'endgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '9/4p1k2/6sR1/7G1/9/9/9/9/1K7 b - 1',
    goal: 'You start with nothing in hand. Capture with check to pick up a silver. Then see which piece finishes the job after the king moves.',
    finish: 'You won the silver while giving check and used it straight away. When you calculate a capture near the king, look at where the captured piece could check from your hand.',
    sources: [
      { title: 'Shogi Japan Series · Using captured pieces from your hand', url: 'https://www.jti.co.jp/culture/shogi/guide/03/index.html' },
      checkmateRules,
    ],
    moves: [
      {
        usi: '2d3c',
        hint: 'Find a capture that also gives check. A gold can attack a king directly in front of it.',
        why: 'Use the gold to take the silver on 3c. The gold checks the king and guards two places where your new silver could land on the next move.',
      },
      {
        usi: '3b3a',
        replyTitle: 'The king retreats straight back',
        why: 'White goes to the last row. Your rook still controls the second column, so look for a check that covers the other side of the king as well.',
        alternatives: [
          {
            usi: '3b4a',
            replyTitle: 'The king retreats diagonally',
            why: 'White moves away from the rook’s column but stays on the last row. The gold covers 3b and 4b, and White’s pawn occupies 5b. The king’s remaining exits are on the last row.',
            continuation: [
              {
                usi: '2c2a',
                hint: 'Try checking along the last row with the rook. The gold is already taking care of the squares just below the king.',
                why: 'Move your rook to 2a. It checks across the row while your gold and White’s own pawn take away the exits below it. You do not need to promote to make the rook attack along that row.',
                alternatives: [
                  { usi: '2c2a+', why: 'Promoting the rook works as well. The rook keeps the same attack along the last row after it becomes a dragon.' },
                  { usi: 'S*4b', why: 'The silver can still give mate. It checks straight up from 4b, covers 3a and 5a, and is guarded by your gold.' },
                ],
              },
            ],
            finish: 'The king’s diagonal retreat gave you a choice. The rook could check along the back row, or the captured silver could check from below.',
          },
        ],
      },
      {
        usi: 'S*3b',
        hint: 'Try placing the silver where the gold protects it. Remember that a silver can check straight ahead or diagonally ahead.',
        why: 'Drop the silver on 3b, directly in front of the king. It checks and covers both back row exits. Your gold guards the silver, and the rook gives you extra control of the second column.',
        alternatives: [
          { usi: 'S*4b', why: 'On 4b the silver can check diagonally and cover 4a. The gold protects the silver and covers 3b, and the rook shuts off the second column.' },
        ],
      },
    ],
  },
];
