export const middleHistoricalLessons = [
  {
    id: 'H4', title: 'Fujii protects a gold with a silver from hand', category: 'midgame', level: 'advanced',
    start: 'l4k1nl/7g1/p2ppr1pp/2ps2p2/1p1n1gP2/2PBP4/PP1P4P/2GSG4/LN1K1R2L w SPbsn2p 58',
    goal: 'Play White as Sōta Fujii. The game began as a Yagura, a shelter built from golds and a silver, but the fighting started early. One of your golds has gone forward to 4e. Watanabe has just dropped a bishop on 6f, looking straight at your other gold on 2b. Can you keep both where they are?',
    finish: 'The silver held your back line together. That bought time to plant a pawn beside the other king. After the game Watanabe said he had expected the gold to move to 3b. Fujii himself said he was unsure about the silver drop. He went on to win in 90 moves.',
    moves: [
      {
        usi: 'S*3a',
        hint: 'The bishop is looking straight at your gold. Where could a silver defend the gold without standing in the bishop’s path?',
        why: 'Drop the silver on 3a, diagonally behind the gold on 2b. It can take back if the bishop captures the gold. A silver on 3c would also stop the bishop from reaching the gold, but it would stand in the bishop’s path.',
      },
      { usi: '6i7i', why: 'Watanabe moves his king toward the gold on 7h. Before this move, a bishop dropped on 2e would point through his other gold on 5h straight at the king. Stepping off that diagonal leaves the gold free to move.' },
      {
        usi: 'P*4f',
        hint: 'Your advanced gold faces a rook. Can you put a pawn in the way where the gold can take back if the rook captures it?',
        why: 'Drop a pawn on 4f, directly in front of your gold. It blocks the rook’s line from 4i, and the gold can take back if the rook captures it. A pawn farther down the column would block the line without that protection.',
      },
      { usi: '3e3d', why: 'Watanabe takes a pawn nearer your king. He gains a pawn to drop later and can push this one closer. Afterward he wondered whether that attack had taken too much time.' },
      {
        usi: '8e8f',
        hint: 'Which pawn could you offer to draw a defender away from Watanabe’s king? Look for the opening its capture would leave behind.',
        why: 'Attack the pawn beside Watanabe’s shelter. You can afford to offer yours here. If his pawn takes it, the square it leaves behind will give you a way into his camp.',
      },
      {
        usi: '8g8f',
        hint: 'Watanabe takes the offered pawn. The pawn that moved can no longer cover the square behind it.',
        why: 'Watanabe takes your pawn before it can take his. His pawn now stands one square in front of 8g. Pawns only move forward, so it cannot turn around to cover the square it left.',
      },
      {
        usi: 'P*8g',
        hint: 'Find a pawn drop that covers an escape square near the king. Can you make the defending gold move away if it wants to take the pawn?',
        why: 'Drop a pawn into that gap. It covers 8h, a square the king on 7i might want to escape to. His gold on 7h can take the pawn, but doing so would pull the gold away from the king.',
      },
    ],
    historical: {
      players: 'Akira Watanabe vs. Sōta Fujii', event: '91st Kisei title match, game 2 · June 28, 2020',
      learnerSide: 'w',
      setup: '7g7f 8c8d 7i6h 3c3d 6h7g 7a6b 2g2f 3a4b 2f2e 4b3c 3i4h 4a3b 3g3f 7c7d 5g5f 5a4a 4i5h 6a5b 6i7h 2b3a 5i6i 4c4d 4g4f 5b4c 2i3g 8d8e 7g6f 6b7c 4h4g 7c6d 4f4e 4d4e 3g4e 3c4d 4g4f 3a2b 2e2d 2c2d 2h2d P*2c 2d2i 4c5d 2i4i 8b4b 6f5g 8a7c 3f3e 7c6e 5g6h 4d4e 8h2b+ 3b2b 4f4e 5d4e P*4c 4b4c B*6f',
      sources: [
        { title: 'Official annotated game record', url: 'http://live.shogi.or.jp/kisei/kifu/91/kisei202006280101.html' },
        { title: 'Tournament diagram after the silver drop', url: 'https://kifulog.shogi.or.jp/kisei/2020/06/post-8d42.html' },
        { title: 'Player interviews and result', url: 'https://kifulog.shogi.or.jp/kisei/91_02/' },
      ],
    },
  },
  {
    id: 'H5', title: 'Nishiyama changes wings against a corner castle', category: 'formation', level: 'intermediate',
    start: 'ln3g1nk/1r1s2g1l/p1pp1pbs1/6ppp/1p2p4/2PP1PPPP/PPBSPSN2/4GKG2/LNR5L b - 39',
    goal: 'Play Black as Tomoka Nishiyama. You started by swinging your rook to the left and building a Mino shelter around your king on the right. Ito’s king is now in the far-right corner on 1a. Look for a clear path along your back row to bring the rook over to that fight.',
    finish: 'The rook switch gave you a threat on the right while you traded in the center. In the game Ito’s bishop took the pawn on 5e next. The option to push your rook pawn to 2e was still there. Nishiyama won in 139 moves.',
    moves: [
      {
        usi: '7i2i',
        hint: 'The fight has shifted to the other side. Look for a route along your back row that puts the rook behind a pawn facing Ito’s corner defenders.',
        why: 'Slide the rook to 2i. The knight has cleared this square, which puts the rook directly behind your pawn on 2f and lines it up with Ito’s defenders near the corner.',
      },
      { usi: '3b2b', why: 'Ito brings her gold closer to the corner. On 2b it guards the silver on 2c, directly in the path of your new rook attack. The king on 1a protects the gold in turn.' },
      {
        usi: '5g5f',
        hint: 'While you threaten the corner, look for a pawn exchange in the center. Which of your pieces could take back if Ito accepts?',
        why: 'Challenge the pawn in the center while the rook holds Ito’s attention on the right. If her pawn takes yours, your silver on 6g can take it back. You would then have a captured pawn to place elsewhere.',
      },
      {
        usi: '8e8f',
        hint: 'Ito offers a pawn on the far side before answering in the center. Her rook is watching that column.',
        why: 'Ito offers a pawn on the far side before answering in the center. If you take it, your pawn or bishop has to move. Her rook on 8b looks down that same column.',
      },
      {
        usi: '8g8f',
        hint: 'Ito’s rook is behind the pawn she just offered. Can you take the pawn while leaving another piece ready to take back if her rook joins in?',
        why: 'Take the pawn on 8f with your pawn from 8g. That leaves your bishop on 7g, where it can take the rook back if it captures on 8f. Your bishop can take the pawn first too.',
        alternatives: [{ usi: '7g8f', why: 'Your bishop can also take the pawn on 8f. If Ito’s rook captures it there, your pawn on 8g can take back. Ito continues building her shelter in this line.' }],
      },
      { usi: '4a3b', why: 'Ito brings the second gold across to protect the first on 2b. The corner king now has a silver in front of two connected golds. This completes a castle called Silver Crown Anaguma.' },
      {
        usi: '5f5e',
        hint: 'Ito spent a turn protecting her king. Where can you trade pawns to gain a piece to drop on another part of the board?',
        why: 'Use the turn Ito spent on her shelter to take the central pawn. Her bishop can take yours back, but the pawn you captured stays in your hand, ready to help an attack on another part of the board.',
      },
    ],
    historical: {
      players: 'Tomoka Nishiyama vs. Sae Ito', event: '49th Women’s Meijin title match, game 2 · January 22, 2023',
      learnerSide: 'b',
      setup: '2h7h 8c8d 7g7f 8d8e 8h7g 3c3d 6g6f 5a4b 5i4h 7a6b 7i6h 4b3b 1g1f 1c1d 6i5h 2b3c 3i3h 3b2b 6h6g 3a3b 3g3f 2c2d 2i3g 3b2c 2g2f 4a3b 6g5f 1a1b 4g4f 2b1a 3h4g 5c5d 4i3h 5d5e 5f6g 6a5a 7h7i 5a4a',
      sources: [
        { title: 'Official annotated game record', url: 'http://live.shogi.or.jp/joryumeijin/kifu/49/joryumeijin202301220101.html' },
        { title: 'Tournament diagrams before and after the rook switch', url: 'https://kifulog.shogi.or.jp/joryumeijin/2023/01/post-6e1f.html' },
        { title: 'Nishiyama and Ito discuss the game', url: 'https://kifulog.shogi.or.jp/joryumeijin/49_02/' },
      ],
    },
  },
];
