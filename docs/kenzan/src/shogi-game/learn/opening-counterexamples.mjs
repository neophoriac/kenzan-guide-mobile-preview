export const openingCounterexamples = [
  // Shoginote’s early central exchange: https://shoginote.com/nakabisha/sente
  {
    id: 'O11', prefix: '5g5f 3c3d 2h5h 5c5d 7g7f 7a6b 5i4h 5a4b 7i6h 6b5c',
    move: '5f5e', reply: '5d5e',
    why: 'White takes the pawn on 5e. The open bishop diagonals make it tempting to exchange bishops and use your rook to take back.',
    continuation: [
      { move: '8h5e', why: 'Your bishop takes the pawn on 5e. White’s bishop can reach that square along the same diagonal.' },
      { move: '2b5e', why: 'White takes your bishop, which it can now drop on a different diagonal.' },
      { move: '5h5e', why: 'Your rook takes back. Notice that the rook on 5e and your lance on 9i now sit on the same diagonal.' },
      { move: 'B*4d', why: 'White drops a bishop on the diagonal through both pieces. It attacks the rook first and will see the lance once the rook moves. That is a skewer.' },
      { move: '5e5i', why: 'Your rook retreats to safety, opening the diagonal behind it.' },
      { move: '4d9i+', why: 'White takes your lance and promotes its bishop. Close the diagonal with the pawn on 6g first so the same skewer cannot open up.' },
    ],
  },
  // Shogi Joutatsu’s pawn drop in figure 3-4: https://shogi-joutatsu.com/archives/5519
  ...['2d2c', '2d2c+'].map(move => ({
    id: 'O14', prefix: '7i6h 3c3d 8h7i 8c8d 3i4h 8d8e 6i7h 8e8f 8g8f 8b8f P*8h 8f8b 2g2f 3a4b 2f2e 4b3c 5i6i 4a3b 5g5f 2b3a 3g3f 5c5d 6h5g 7a6b 5g4f 5a4a 3f3e 3d3e 4f3e P*3d 2e2d 2c2d 3e2d 3c2d 2h2d P*2c',
    move, reply: '3b2c',
    why: 'White’s gold takes your rook on 2c. The pawn was bait because the gold already guarded its square. Slide the rook sideways to 3d to save it and pick up a pawn.',
  })),
  // Nifu Senkin’s two 6c defenses: https://book.mynavi.jp/shogi/detail/id=152065
  ...[['7a6b', 'silver'], ['8b6b', 'rook']].flatMap(([defense, piece]) =>
    ['4e6c', '4e6c+'].map(move => ({
      id: 'O16', prefix: `7g7f 3c3d 8h2b+ 3a2b B*4e ${defense}`, move, reply: '6b6c',
      why: `White’s ${piece} takes your bishop on 6c. Moving to 6b gave it time to defend this pawn. Take the undefended pawn on 3d to keep your bishop.`,
    }))),
  // Shogi Castle explains why the gold goes up before the center attack:
  // https://shogicastle.com/ja/senpou/genshi-nakabisha/
  {
    id: 'O17', prefix: '2h5h 3c3d 5g5f 5c5d 7i6h 7a6b 6h5g 8c8d 5g6f 8d8e',
    move: '5f5e', reply: '8e8f',
    why: 'White challenges your bishop’s flank while you start the middle fight. Watch what happens when you try to defend with a pawn and the gold is still at home.',
    continuation: [
      { move: '8g8f', why: 'Taking the pawn gives you one to drop later. It also clears 8g, so White’s rook can threaten your bishop when it takes back.' },
      { move: '8b8f', why: 'White’s rook takes back and has an open path to your bishop.' },
      { move: 'P*8g', why: 'Your pawn blocks the rook and attacks it. The gold on 6i is too far away to defend the pawn.' },
      { move: '8f8g+', why: 'White takes the pawn and promotes. The dragon now attacks your bishop on 8h. Bring your gold to 7h before starting the center attack so it can guard the drop.' },
    ],
  },
  // Shoginote’s low-rook example, moves 23–30: https://shoginote.com/aigakari/bogin
  {
    id: 'O18', prefix: '2g2f 8c8d 2f2e 8d8e 6i7h 4a3b 2e2d 2c2d 2h2d P*2c 2d2h 8e8f 8g8f 8b8f P*8g 8f8d 3i3h 3c3d 3h2g 7a7b 2g3f 2b3c',
    move: '3f2e', reply: '3d3e',
    why: 'White pushes the pawn out of the rook’s path. The bishop on 3c and the rook on 8d now both guard 2d.',
    continuation: [
      { move: 'P*2d', why: 'You challenge White’s pawn with a pawn drop. Count which pieces can take back if the pawns trade.' },
      { move: '2c2d', why: 'White takes the pawn while keeping the bishop and rook aimed at 2d.' },
      { move: '2e2d', why: 'Your silver takes back. Both of White’s defenders are still in place.' },
      { move: '3c2d', why: 'White takes the silver with the bishop and keeps the rook ready behind it.' },
      { move: '2h2d', why: 'Your rook takes the bishop. From 8d, White’s rook can now reach it along the same row.' },
      { move: '8d2d', why: 'White takes your rook sideways. The exchange cost you a rook and a silver for a bishop. Develop your bishop instead when White guards 2d with both pieces.' },
    ],
  },
  // Shogi Castle’s bishop fork before the center pawn advances:
  // https://shogicastle.com/ja/senpou/gokigen-nakabisha/
  {
    id: 'O19', prefix: '7g7f 3c3d 2g2f 5c5d 2f2e 8b5b', move: '2e2d', reply: '2c2d',
    why: 'White accepts the pawn trade. The center pawn is still on 5d, so the bishops have an open diagonal between them.',
    continuation: [
      { move: '2h2d', why: 'Your rook takes back on 2d. White can now trade bishops and use the captured bishop against the rook.' },
      { move: '2b8h+', why: 'White takes your bishop and promotes. If the silver takes back, it will be on the same diagonal as a new bishop drop.' },
      { move: '7i8h', why: 'Your silver takes back and both sides now have a bishop in hand.' },
      { move: 'B*3c', why: 'White drops the bishop between your rook on 2d and silver on 8h, attacking both at once.' },
      { move: '2d2h', why: 'Your rook retreats. The silver is still in the bishop’s path.' },
      { move: '3c8h+', why: 'White takes the silver and promotes. Develop your right silver instead of trading pawns here. In the lesson, White then advances to 5e, closing the diagonal used in the fork.' },
    ],
  },
  // Teaching example from Shogi Castle’s counter-drop on 7d:
  // https://shogicastle.com/ja/senpou/direct-mukaibisha/
  {
    id: 'O20', prefix: '7g7f 3c3d 2g2f 2b8h+ 7i8h 3a4b 5i6h 4b3c 3i4h 8b2b B*6e B*7d',
    move: '2f2e', reply: '7d6e',
    why: 'White takes your bishop on 6e. The bishop on 7d blocked the way to 8c and attacked your bishop at the same time. Take the pawn on 4c with promotion while that exit is open.',
  },
];
