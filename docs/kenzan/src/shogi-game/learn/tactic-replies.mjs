// These counterexamples show the consequences described by the lessons.
// A historical prefix identifies a board from the game; its counterexample is a practice line.
export const tacticReplies = [
  {
    id: 'O4', prefix: '2g2f 8c8d 2f2e 8d8e 3i3h 6a5b 3h2g 4c4d 2g2f 5a4b 2f1e 7a6b',
    move: '1e2d', reply: '2c2d',
    why: 'White takes your silver with a pawn. Your own pawn on 2e still blocks your rook, so it cannot take back. Offer the pawn first to clear the rook’s path.',
  },
  {
    id: 'O6', prefix: '7g7f 8c8d 7i6h 3c3d', move: '4i5h', reply: '2b8h+',
    why: 'White takes your bishop and promotes. Your silver has already moved away from 7i, so you have no recapture on 8h. Put a pawn between the bishops while you build.',
  },
  {
    id: 'O7', prefix: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 4a3b 2e2d 2c2d 2h2d 8e8f 8g8f 8b8f 2d3d 2b3c',
    move: '3d2d', reply: '3c2d',
    why: 'The bishop takes your rook when it returns to 2d. Retreat on the file your rook is already using so it can return out of the bishop’s reach.',
  },
  {
    id: 'F3', prefix: '7g7f 3c3d 2g2f 4c4d 3i4h 8b4b 5i6h 5a6b 6h7h 6b7b 4i5h 4d4e',
    move: '8h7g', reply: '2b7g+',
    why: 'The open diagonal lets White take your bishop and promote. The promoted bishop gives check from 7g, so your king must deal with it before continuing into the corner.',
    continuation: [{
      move: '7h7g',
      why: 'Your king takes the promoted bishop. Both players now have a bishop in hand, and your king has left the route to its shelter. Blocking the diagonal first allows you to finish building without that exchange.',
    }],
  },
  {
    id: 'F4', prefix: '7g7f 8c8d 7i6h 3c3d 6g6f 8d8e',
    move: '5g5f', reply: '8e8f',
    why: 'White offers the pawn trade on 8f before your silver is ready to guard that square.',
    continuation: [
      { move: '8g8f', why: 'Taking the pawn moves yours onto an open file. The silver is still too far away to defend 8f.' },
      { move: '8b8f', why: 'White takes back with the rook. It now has a clear line to your bishop on 8h. If you bring the silver to 7g before the trade, the rook has to watch for a capture on 8f.' },
    ],
  },
  {
    id: 'M2', prefix: '', move: 'S*4f', reply: '5e4f',
    why: 'The silver attacks both pieces from 4f, but the gold can step there and take it. Drop the silver where both targets are in reach and the gold cannot take it.',
  },
  {
    id: 'M2', prefix: 'S*4d 5e4e', move: '4d3c', reply: '3e3c',
    why: 'The gold pushed your silver to retreat. On 3c it lands in the rook’s column, where the rook takes it. A safe retreat leaves the silver outside both pieces’ reach.',
  },
  {
    id: 'M5', prefix: '', move: 'L*6f', reply: '6e6f',
    why: 'The king takes the lance from the square next to it. A lance can give the same check from farther back, out of the king’s reach.',
  },
  ...['4i', '5i'].map(square => ({
    id: 'M6', prefix: '', move: `P*${square}`, reply: `3i${square}`,
    why: `The dragon takes the pawn on ${square} and checks again. Your gold and king are too far away to take it. Put a blocker where a second piece can capture the dragon.`,
  })),
  ...['2d2b', '2d2b+', '2d3d'].map(move => ({
    id: 'M10', prefix: '', move, reply: move === '2d3d' ? '3b3d' : '3b2b',
    why: 'White’s rook takes back. It can defend the bishop along its row and the silver along its file. Try the pawn drop to make a defender move before you capture.',
  })),
  ...['9e9c', '9e9c+'].map(move => ({
    id: 'M11', prefix: '9f9e 9d9e 9i9e P*9c', move, reply: '9a9c',
    why: 'White’s lance takes yours on 9c. Your knight can jump to 9e, but that is two rows short of 9c. Taking the blocking pawn too soon breaks the support that made your attack work.',
  })),
  ...['3f6c', '3f6c+'].map(move => ({
    id: 'M13', prefix: 'B*3f 8b6b', move, reply: '6b6c',
    why: 'The rook is now behind the silver on 6c. After your bishop takes the silver, the rook takes the bishop. Advancing your silver keeps the bishop on the board.',
  })),
  {
    id: 'M14', prefix: '', move: 'R*7i', reply: '1i7i+',
    why: 'White takes your blocking rook on 7i and promotes. Your gold can step straight back to 6i, but it cannot step diagonally back to 7i. Drop where the gold can take back.',
  },
  {
    id: 'M14', prefix: '', move: '8i7g', reply: '1i9i+',
    why: 'Moving the knight clears the line to your lance. White takes it and promotes. Block the attack on the back row to keep both pieces.',
  },
  ...['2d3c', '2d3c+'].map(move => ({
    id: 'H2', prefix: `P*2b 2a3c ${move} 3b3c`, move: 'B*2d', reply: '3c2d',
    why: 'The gold takes the bishop on 2d. Dropping the bishop one step farther away on the same diagonal keeps it beyond the gold’s reach.',
  })),
  {
    id: 'E1', prefix: '', move: 'G*4b', reply: '5a6a',
    why: 'The gold gives check, but White can escape sideways to 6a. A drop directly in front of the king can cover both back-row exits.',
  },
  {
    id: 'E2', prefix: '', move: 'S*8g', reply: '8e8g+',
    why: 'The rook takes your blocking silver and promotes. The king is in check again, and neither defender can take the promoted rook on 8g.',
  },
  {
    id: 'E4', prefix: '', move: 'L*1c', reply: '1b1c',
    why: 'White takes the lance next to its king. Dropping it farther back on the same file still gives check and keeps it out of immediate reach.',
  },
  {
    id: 'E5', prefix: '', move: 'G*4a', reply: '3a3b',
    why: 'The king moves forward to 3b and escapes. A gold on 4b would cover 3b and drive the king toward the corner.',
  },
  {
    id: 'E5', prefix: 'G*4b 3a2a', move: 'L*2b', reply: '2a1a',
    why: 'White escapes to 1a because the lance blocks your own bishop’s diagonal through 2b. Drop the lance farther back to keep that diagonal open.',
  },
  {
    id: 'E8', prefix: '', move: '3f3b', reply: '1b2a',
    why: 'The rook checks along the row, but without promotion it cannot cover the diagonal exit to 2a. The king escapes toward the center.',
  },
  ...['4d2b+', '2d2b+'].map(move => ({
    id: 'E9', prefix: '3e4d N*2b', move, reply: '2a2b',
    why: 'Taking the knight leaves your attacker where the pawn on 2a can capture it. The pawn was still there because White blocked with a knight. Look for a different check.',
  })),
  {
    id: 'E9', prefix: '3e4d N*3c', move: '2d1d', reply: '1a2b',
    why: 'The knight blocks your bishop’s path to 2b. When your rook leaves file 2, nothing covers that escape square and the king steps into it.',
  },
  {
    id: 'E10', prefix: '3b3a+ 4a5a', move: 'R*6a', reply: '5a6a',
    why: 'White takes the rook on 6a because nothing guards it. From farther away, the rook could give the same check without being within reach of the king.',
  },
  {
    id: 'E12', prefix: '', move: '7h6g', reply: '5h5f+',
    why: 'The rook takes your silver and promotes. Its new diagonal step checks the king on 6g, so you have to defend again. On 6i the king escapes that second check.',
  },
  {
    id: 'E12', prefix: '7h6i 5h5f+', move: '7d7c', reply: '7b8c',
    why: 'An ordinary pawn checks the king but cannot step sideways. White escapes to 8c. Promoting the pawn on 7c would close that exit.',
  },
  {
    id: 'E16', prefix: '', move: 'R*8b', reply: '8a9a',
    why: 'The immediate check sends the king to 9a, where you have no mate on your next move. Look for a quiet rook drop that keeps your promoted pawn’s landing squares guarded.',
  },
  {
    id: 'E17', prefix: '', move: 'B*6g', reply: 'G*8h',
    why: 'White drops the gold where the knight guards it. Your bishop on 6g cannot reach 8h, and your king has no legal escape. Look for a bishop drop that covers 8h as well as your own attack.',
  },
  {
    id: 'E18', prefix: '', move: '9g9f', reply: 'G*1f',
    why: 'Advancing the pawn on the far side lets White begin its mating threat with a gold on 1f.',
    continuation: [
      { move: '1g1h', why: 'Your king has only one legal reply. It retreats to 1h, where the gold cannot reach it in one move.' },
      { move: 'G*1g', why: 'White drops its other gold on 1g. The first gold guards it from 1f, and the king has no escape. Giving check first would leave White no time to start this sequence.' },
    ],
  },
];
