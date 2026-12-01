export const lateHistoricalLessons = [
  {
    id: 'H6', title: 'Open a file beside two corner castles', category: 'midgame', level: 'intermediate',
    start: 'ln4snk/2r3gsl/p2p1gbp1/2p1ppp1p/1p7/2PPPPP1P/PPB3SP1/4R1GSL/LN4GNK w - 46',
    goal: 'Both kings sit in opposite corners of the same column, tucked behind guards in a castle called Anaguma. You play Fujii. Sugai has just shifted his rook from the seventh column to the center. How can you open the column he left?',
    finish: 'Both players now have a rook in hand, ready to enter the board on an empty square. Your pawn on 5d made that trade possible. The kings stayed in their castles while the fight shifted from one column to another. Fujii later won the game and retained the title.',
    moves: [
      {
        usi: '7d7e',
        hint: 'Sugai’s rook left a column open to attack. Which pawn could you offer to clear a path for your own rook?',
        why: 'Advance the pawn in front of your rook. Sugai can take it, but your rook would then have a clear path to his pawn. His own rook has left this column.',
      },
      {
        usi: '7f7e',
        hint: 'Sugai accepts the offer and gains a pawn in hand. His rook stays in the center.',
        why: 'Sugai takes your pawn and gains a pawn in hand. His pawn now stands directly in front of your rook, far from the rook he moved to the center.',
      },
      {
        usi: '7b7e',
        hint: 'Look down the column you just opened. Can you recover the pawn and threaten a more valuable piece at the same time?',
        why: 'Take the pawn with your rook. Look down the newly opened column. Your rook now attacks Sugai’s bishop through the empty square between them.',
      },
      { usi: '5f5e', why: 'Sugai answers with a threat of his own. He pushes the center pawn toward yours. His rook stands behind that pawn, ready to join the fight as soon as the column opens.' },
      {
        usi: '7e5e',
        hint: 'Look for a way to trade rooks on the center column. Which piece could you keep in reserve to finish the trade?',
        why: 'Use your rook to take the center pawn on 5e. Your pawn on 5d guards that square and can take back after Sugai’s rook captures. Taking with the pawn first would change the trade.',
      },
      { usi: '5h5e', why: 'Sugai sends his rook straight up the open column to capture yours. He now holds a rook that he can place elsewhere, even if you capture the one on the board.' },
      {
        usi: '5d5e',
        hint: 'Sugai has taken your rook. Look for the piece you kept in reserve that can finish the trade.',
        why: 'Take his rook with the pawn you kept on 5d. You now hold a rook too. On a later turn you can place it on an empty square and attack from a new direction.',
      },
    ],
    historical: {
      players: 'Tatsuya Sugai – Sōta Fujii', event: '8th Eiō, Game 4, second replay · 28 May 2023', learnerSide: 'w',
      setup: [
        '7g7f 8c8d 1g1f 1c1d 2h7h 8d8e 8h7g 3c3d 6g6f 7a6b 7i6h 5a4b 5i4h 4b3b 4h3h 6a5b 3h2h',
        '5c5d 6i5h 6b5c 5g5f 2b3c 6h5g 3b2b 5g4f 4c4d 1i1h 1a1b 2h1i 2b1a 3i2h 3a2b 4i3i 5b4c',
        '3g3f 4a3b 5h4h 5c4b 4f3g 4b3a 4g4f 7c7d 4h3h 8b7b 7h5h',
      ].join(' '),
      sources: [
        { title: 'Official replay, moves 45–52', url: 'http://live.shogi.or.jp/eiou/kifu/8/eiou202305280103.html' },
        { title: 'Japan Shogi Association on the two castles and the pawn break', url: 'https://kifulog.shogi.or.jp/eiou/2023/05/20-c2a0.html' },
      ],
    },
  },
  {
    id: 'H7', title: 'Escape a horse check and turn the attack around', category: 'endgame', level: 'advanced',
    start: 'l5knl/2p1+S1g2/p3+Bp1p1/2P3p1p/1L2sP3/1S4P1P/PPNPK1b2/9/5G2L w RGS2N4Prgp 124',
    goal: 'The players traded bishops early. Nagase now has a horse, a promoted bishop, checking your king along a diagonal. His own king is exposed in the middle. Play Fujii’s escape, then use your silver to support a pawn drop against that king.',
    finish: 'The horse check sent your king to safety while Nagase’s king came under repeated checks. After the game, Nagase pointed to a gold drop on 4b instead of the horse check. That was his analysis. The horse check and your king’s escape were played in the game. Fujii won and held all eight major titles.',
    moves: [
      {
        usi: '3a2b',
        hint: 'Your king is in check along a diagonal. Look toward the edge for a square protected by your gold, with room to escape if Nagase checks again.',
        why: 'Take your king off the horse’s diagonal to 2b. Your gold on 3b guards that square. If Nagase checks again with a silver on 3a, your king still has room to escape to 1b.',
      },
      { usi: 'N*3h', why: 'Nagase uses the turn to defend his exposed king. From 3h his knight guards 4f. Your bishop had threatened to land and promote there, giving check along the diagonal to his king.' },
      {
        usi: 'P*5f',
        hint: 'Nagase’s knight is ready for a bishop attack. Can a piece from your hand give check where your silver can protect it?',
        why: 'Keep your bishop in place. Drop a pawn directly in front of Nagase’s king instead. The pawn gives check, and the silver behind it guards it. The king cannot take the pawn.',
      },
      { usi: '5g6h', why: 'Nagase steps diagonally back out of the pawn’s reach. His king is safe from this check, but the row beside it is open all the way to the far edge.' },
      {
        usi: 'R*9h',
        hint: 'The king has fled to an open row. Can you drop a rook that checks along it from beyond the king’s reach?',
        why: 'Drop the rook on 9h. It checks along the open row from outside the king’s reach. A rook right beside the king on 7h could be captured. A drop on 8h also gives the long-range check and leaves 7h open for the knight to block.',
        alternatives: [{ usi: 'R*8h', why: 'The rook is still outside the king’s reach on 8h. It checks through 7h, where a knight can still block it. Your pawn remains ready for the next check.' }],
      },
      { usi: 'N*7h', why: 'Nagase places his remaining knight between rook and king. That blocks the rook’s straight line and lets his king stay on 6h.' },
      {
        usi: '5f5g+',
        hint: 'The knight has blocked your rook. Can you change how another piece moves so it can check the king diagonally?',
        why: 'Now advance your pawn and promote it. An ordinary pawn could only attack straight ahead. The promoted pawn can also attack one square diagonally forward, giving check to the king on 6h.',
      },
    ],
    historical: {
      players: 'Takuya Nagase – Sōta Fujii', event: '71st Ōza, Game 4 · 11 October 2023', learnerSide: 'w',
      setup: [
        '2g2f 8c8d 2f2e 8d8e 7g7f 4a3b 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a2b 1g1f 1c1d 3i3h 2b3c 3g3f',
        '7a6b 2i3g 7c7d 4g4f 8a7c 3g4e 3c4d 2e2d 2c2d 2h2d P*2b 3h3g 8e8f 7g8f 4d4e 4f4e B*5e',
        '2d2g 5e9i+ B*7g 9i7g 8i7g 6a5b 7f7e 8b8d 7e7d 8d7d B*3h 7d5d P*7d 5d5g+ S*5h 5g5e',
        '7d7c+ 6b7c 3h8c+ 7c6d N*7f 5a4b 7f6d 6c6d S*4f 5e5d 8c7d 6d6e 7d6e 5d6c 4f5e 6c6b',
        '3g4f N*5d 5e5d 5c5d P*7d P*7b 6e5d 4b3a 5d5e S*6d 5e5f N*5d 4f5e 6d5e 5f5e B*4f 5e5d',
        'L*5c 5d7f P*5g P*5d 5g5h+ 6i5h P*5g 5h5g 5c5d 7f5d 4f5g+ 2g5g P*5f B*7e 5b4b 5g5h',
        'S*5g S*6c 5g5h 5i5h S*5g 7e5g 5f5g+ 5h5g 6b5a P*5b 5a8a L*8e 8a6a S*6b 6a6b 6c6b+',
        '2b2c 5b5a+ B*3g 5a5b 4b5b 6b5b S*5e 5d5c',
      ].join(' '),
      sources: [
        { title: 'Official replay, moves 123–130', url: 'http://live.shogi.or.jp/ouza/kifu/71/ouza202310110101.html' },
        { title: 'Professional analysis of the horse check and gold drop', url: 'https://kifulog.shogi.or.jp/ouza/2023/10/post-8041.html' },
        { title: 'Nagase and Fujii on the turning point', url: 'https://kifulog.shogi.or.jp/ouza/2023/10/post-bb10.html' },
      ],
    },
  },
];
