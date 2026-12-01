// Practice continuations checked from the recorded position at each prefix.
export const historicalReplies = [
  {
    id: 'H1', prefix: '', move: 'S*4a', reply: '3b4a',
    why: 'The silver gave check, but no piece guards it on 4a. Kato’s king takes it. He now has a silver to drop and his rook is still on 8b. Habu’s silver on 5b attacked the gold on 6a and offered Kato a much harder choice.',
  },
  {
    id: 'H2', prefix: '', move: '7e3a+', reply: '3b3a',
    why: 'Masuda’s gold still guards 3a. It steps back and takes your newly promoted bishop. Fujii’s pawn drop makes the gold choose whether to give up that square first.',
  },
  {
    id: 'H3', prefix: '', move: 'B*4i', reply: '2i4i',
    why: 'Your bishop gave check on this side of the king, too. But Toyoshima’s rook can slide across and take it safely. Your silver on 7h can take a rook on 6i and cannot reach one on 4i.',
  },
  {
    id: 'H4', prefix: '', move: '9c9d', reply: '6f2b+',
    why: 'The pawn on the far edge gives Watanabe time to take your gold with his bishop. The bishop promotes on landing, and none of your pieces can take it back. Where could you place your silver to protect the gold?',
  },
  {
    id: 'H5', prefix: '', move: '3g2e', reply: '2d2e',
    why: 'Ito’s pawn takes your knight on 2e before her bishop needs to move. Watch what taking the pawn back gets you.',
    continuation: [{
      move: '2f2e',
      why: 'Your pawn takes on 2e. You got one pawn back, and Ito has a knight in hand. Her bishop is still safe.',
    }],
  },
  {
    id: 'H6', prefix: '7d7e 7f7e 7b7e 5f5e', move: '7e7g+', reply: '8i7g',
    why: 'You won Sugai’s bishop, but his knight on the back row guards that square. It jumps over the intervening row and takes your promoted rook. Sugai now has a rook in hand and still has his other rook in the center.',
  },
  {
    id: 'H7', prefix: '3a2b N*3h', move: '3g4f+', reply: '3h4f',
    why: 'Nagase’s knight jumps to 4f, taking your promoted bishop and getting his king out of check. Your silver can take the knight in return.',
    continuation: [{
      move: '5e4f',
      why: 'Your silver takes the knight on 4f. You have a knight in hand and Nagase has your bishop.',
    }],
  },
];
