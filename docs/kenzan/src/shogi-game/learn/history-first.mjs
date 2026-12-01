const fujiiPawn = {
  usi: 'P*2b',
  hint: 'Can you drop a pawn that threatens the knight and tempts Masuda’s gold away from the square your bishop wants?',
  why: 'Drop the pawn on 2b, directly in front of the knight. Masuda’s gold on 3b can take it. If it does, the gold stops guarding 3a, where your bishop can land and promote.',
};

const kimuraBishop = {
  usi: 'B*6i',
  hint: 'Find a bishop drop that checks and invites the rook to capture it. Your silver needs to cover the landing square.',
  why: 'Drop the bishop on 6i to give check and tempt the rook along the back row. Your silver on 7h can take that rook if it captures. A bishop drop on 4i also checks, but the silver cannot reach that square.',
};

export const firstHistoricalLessons = [
  {
    id: 'H2', title: 'Fujii · Make a pawn dangerous to capture', category: 'midgame', level: 'advanced',
    historical: {
      players: 'Sōta Fujii–Yasuhiro Masuda',
      event: '30th Ryūō tournament · 26 June 2017',
      learnerSide: 'b',
      setup: '2g2f 8c8d 7g7f 4a3b 6i7h 8d8e 8h7g 3c3d 7i6h 4c4d 2f2e 2b3c 3i4h 3a4b 3g3f 4b4c 5i6i 5c5d 4h3g 6a5b 3f3e 3d3e 3g4f 3e3f 2h2f 3c4b 2e2d 2c2d 4f3e 8e8f 8g8f 4b8f 7g8f 8b8f P*8g 8f8e 3e2d P*2e 2f3f B*2g 3f3i 2g4i+ 3i4i G*3h 4i5i 3h4h P*2b 3b2b 8i7g 8e8b 7g6e 7a6b B*7e 2b3b',
      sources: [
        { title: 'Ryūō tournament · game record', url: 'http://live.shogi.or.jp/ryuou/kifu/30/ryuou201706260101.html' },
        { title: 'Tournament commentary · pawn drop and promotion', url: 'https://kifulog.shogi.or.jp/ryuou/2017/06/26/' },
        { title: 'Move-by-move transcription', url: 'https://www.around50th-woman.me/entry/2018/06/26/122907' },
      ],
    },
    start: 'ln2k2nl/1r1sg1g2/p1pp1s2p/4pp1S1/2BN3p1/2P6/PP1PPP2P/2GS1g3/L2KR2NL b BP3p 55',
    goal: 'Play Fujii’s attack. Your silver has advanced to 2d, and your bishop on 7e looks diagonally into Masuda’s back row. See how those two pieces let a pawn from your hand get past his gold.',
    finish: 'The pawn that looked free on 2b has become another attacker beside Masuda’s defenses. Fujii went on to win his 29th consecutive game. Try the other line to see why Masuda left the pawn alone.',
    mainTitle: 'Played · Masuda moves the knight',
    moves: [
      fujiiPawn,
      {
        usi: '2a3c',
        hint: 'Masuda moves the knight out of the pawn’s path and keeps it under his gold’s protection.',
        why: 'Masuda moves the knight out of the pawn’s path. It lands in reach of your silver, but his gold guards the knight and can take your silver back.',
      },
      {
        usi: '2d3c+',
        hint: 'Look at the knight Masuda just moved. Can your advanced silver trade itself for a piece you can drop later?',
        why: 'Take the knight on 3c with your silver. Promotion changes how it moves, but you keep the knight in hand either way when Masuda’s gold takes your silver.',
        alternatives: [{ usi: '2d3c', why: 'Keeping the silver unpromoted also wins the knight. Masuda’s gold can still take back, leaving the same position as in the game.' }],
      },
      {
        usi: '3b3c',
        hint: 'Masuda’s gold takes your silver. The gold is now on the same diagonal as his king.',
        why: 'Masuda’s gold takes your silver. Look along the diagonal from 1e through that gold to his king. The gold has landed where you can pin it.',
      },
      {
        usi: 'B*1e',
        hint: 'Trace a diagonal through Masuda’s gold to his king. Where could a bishop land on that line beyond the gold’s reach?',
        why: 'Drop your bishop on 1e. It looks through the gold on 3c to the king on 5a. The gold could capture a bishop dropped one square closer on 2d. From 1e, your bishop pins it, which means the gold cannot step off that diagonal without exposing its king.',
      },
      { usi: '4h5i', why: 'Masuda finds a check at the other end of the board. His advanced gold takes your rook next to your king, gaining a rook in hand and making you answer first.' },
      {
        usi: '6h5i',
        hint: 'Which piece can take the checking gold while keeping your king in place and your bishop on its attacking diagonal?',
        why: 'Take the checking gold on 5i with your silver from 6h. Taking with the bishop would let the pinned gold move freely, and taking with the king would bring it onto the back row. The silver keeps both the king and your attack in place.',
      },
      { usi: '4c3b', why: 'Masuda brings his silver behind the pinned gold. If your bishop takes the gold now, this silver can capture the bishop in return.' },
      {
        usi: 'N*5c',
        hint: 'Can the knight in your hand land where your other knight protects it, with a jump available to either side of the king?',
        why: 'Drop the captured knight on 5c, where your knight on 6e protects it. From 5c it can jump to either side of the king, while both bishops stay on their attacking diagonals.',
      },
      {
        usi: '5b4c',
        hint: 'Masuda moves his other gold across to protect the gold caught on the diagonal.',
        why: 'Masuda moves his other gold across. From 4c it helps defend the gold on 3c. His defenders are gathering around the bishops’ attack, while your dropped pawn still has a clear step ahead.',
      },
      {
        usi: '2b2a+',
        hint: 'While the defenders are busy with your bishops, look for a pawn that can get behind their guards and threaten the lance.',
        why: 'Push the pawn onto the back row and promote. It can now step sideways to take the lance in the corner. It can also step back to 2b, where the defending silver would be beside it.',
      },
    ],
    variations: [{
      title: 'Analysis · The gold takes the pawn',
      finish: 'Moving the gold cleared 3a for your bishop. Your promoted bishop now attacks that same gold on 2b. This is the capture the tournament commentators examined.',
      moves: [
        fujiiPawn,
        {
          usi: '3b2b',
          hint: 'In this line, Masuda takes the offered pawn with his gold. Moving the gold has left a gap in his defense.',
          why: 'Here Masuda’s gold takes the pawn instead of moving the knight. Follow your bishop’s diagonal all the way to 3a. The gold has just stopped guarding that square.',
        },
        {
          usi: '7e3a+',
          hint: 'Look along your bishop’s diagonal for a way behind the defenses. Can you end up threatening the gold that took your pawn?',
          why: 'Send the bishop down the cleared diagonal and promote on the back row. Your opponent has won a pawn, but your bishop has got behind his defenses and threatens the gold that took it.',
        },
      ],
    }],
  },
  {
    id: 'H3', title: 'Kimura · Offer a bishop to win a rook', category: 'endgame', level: 'advanced',
    historical: {
      players: 'Masayuki Toyoshima–Kazuki Kimura',
      event: '60th Ōi title match · Game 7 · 25–26 September 2019',
      learnerSide: 'w',
      setup: '2g2f 8c8d 2f2e 8d8e 7g7f 4a3b 8h7g 3c3d 7i6h 2b7g+ 6h7g 3a2b 3i4h 7a6b 6i7h 2b3c 4g4f 6c6d 4h4g 6b6c 9g9f 9c9d 5i6h 1c1d 1g1f 5a4b 3g3f 7c7d 2i3g 8a7c 2h2i 8b8a 4i4h 6a6b 6g6f 6c5d 4g5f 4b5b 6h7i 5b4b 7i8h 6d6e 6f6e 7c6e 7g6f P*6d 4f4e 5d6c B*4f 5c5d 8i7g 8e8f 8g8f 8a8f P*8g 6e7g+ 8h7g 8f8a P*6e 6d6e 6f6e N*5c 6e6d 6c6d 4f6d P*6c 6d4f 7d7e S*8b 8a5a N*7d 7e7f 7g6h 6b7b 8b7c+ 5a5b 2e2d 2c2d P*6b S*7g 6h5h 7g7h 6b6a+',
      sources: [
        { title: 'Ōi title match · Game 7 record', url: 'http://live.shogi.or.jp/oui/kifu/60/oui201909250101.html' },
        { title: 'Tournament commentary · the bishop offer', url: 'https://kifulog.shogi.or.jp/oui/2019/09/?p=2' },
        { title: 'Japan Shogi Association · match result', url: 'https://www.shogi.or.jp/match/oui/60/index.html' },
        { title: 'Move-by-move transcription', url: 'https://shougi.work/60oui7kifu.html' },
      ],
    },
    start: 'l2+P3nl/2g1rkg2/2+Spnps2/p1N1p1ppp/5P3/P1p1SBP1P/1P2P1N2/2s1KG3/L6RL w bg3p 84',
    goal: 'Play Kimura, who moved second. Both players exchanged bishops and brought a silver out in front of their middle pawn, a formation called Reclining Silver. You now have a bishop in hand and a silver on 7h beside Toyoshima’s back row. Find a checking drop that silver can defend.',
    finish: 'The opening exchange let you choose where your bishop entered the fight. The advanced silver made taking it with the rook costly, and promotion let your bishop capture sideways. Kimura went on to win his first title in this game.',
    mainTitle: 'Played · Toyoshima moves the king',
    moves: [
      kimuraBishop,
      { usi: '5h4i', why: 'Toyoshima steps his king off the diagonal. He gets out of check and keeps his rook. The square the king just left is now open, so your bishop can go straight through it along the diagonal.' },
      {
        usi: '6i3f+',
        hint: 'Follow the diagonal the king has cleared. Where can the bishop take a pawn and gain a sideways step to threaten another piece?',
        why: 'Take the pawn at the far end of that diagonal and promote as you leave the promotion zone. A promoted bishop, called a horse, can also take one step sideways. Toyoshima’s bishop is now right beside it.',
      },
      {
        usi: '6a6b',
        hint: 'Toyoshima’s promoted pawn steps beside your rook and threatens to take it.',
        why: 'Toyoshima answers with a threat of his own. His promoted pawn steps beside your rook and attacks it. He is willing to let you take his bishop to get at your rook.',
      },
      {
        usi: '3f4f',
        hint: 'Toyoshima’s pawn threatens your rook. Is there a piece you can win first with your promoted bishop’s new movement?',
        why: 'Use the horse’s new sideways step to capture his bishop. You now have another bishop in hand for a fresh drop. Toyoshima took your rook on the next move, exactly the trade his pawn had threatened.',
      },
    ],
    variations: [{
      title: 'Analysis · The rook takes the bishop',
      finish: 'The exchange has given you a rook in hand and drawn Toyoshima’s king out. The tournament analysts judged this rook drop winning for Kimura. In the game Toyoshima chose the king move instead.',
      moves: [
        kimuraBishop,
        {
          usi: '2i6i',
          hint: 'In this line, Toyoshima uses his rook to take the checking bishop.',
          why: 'Try the other defense examined during the game. Toyoshima slides his rook along the back row and takes the checking bishop. Look at the diagonal from your silver to that rook.',
        },
        {
          usi: '7h6i',
          hint: 'The rook fell for the offer. How can you take it and preserve the diagonal attack on the king for this line?',
          why: 'Take the rook and choose Keep. The silver now checks the king diagonally. Even if the king captures the silver, the rook is already yours to drop.',
        },
        { usi: '5h6i', why: 'Toyoshima takes the checking silver with his king. The king ends up on the back row, and his rook is no longer on the board to protect it.' },
        {
          usi: 'R*8h',
          hint: 'Find a drop for the captured rook that cuts off the row in front of the king. It should also threaten a check along the back row on a later turn.',
          why: 'Place the captured rook one row in front of the king, where it cuts across escape squares. It also threatens to enter the back row on 8i and give check along it.',
        },
      ],
    }],
  },
];
