// Edo-period mate problems (tsume shogi). The positions and solutions are the published
// problems, which are in the public domain. The attacker holds no king in tsume, so a Black
// king stands in a far corner that no line ever reaches; the defender holds every other piece.
// Both main lines were replayed with the guide's rules, and every other defense along them was
// checked to be mated within the book length. docs/research/shogi-library-gate-2.md records the result.
const zukou = {
  title: 'Itō Kanju · Shōgi Zukō (1755)',
  url: 'https://www.digital.archives.go.jp/DAS/meta/listPhoto?BID=F1000000000000033339&LANG=default&TYPE=JPEG',
};
const mujou = {
  title: 'Itō Sōkan III · Shōgi Mujō (1734)',
  url: 'https://ndlsearch.ndl.go.jp/en/books/R100000002-I030721304',
};

export const classicTsume = [
  {
    id: 'T1',
    title: 'Shōgi Zukō No. 92',
    category: 'endgame',
    level: 'advanced',
    start: '6kp1/8n/5R1L1/4+b2sB/6N2/9/6L2/9/K8 b r4g3s2n2l17p 1',
    goal: 'Mate in 13. Every move must be check.',
    finish: 'Checkmate.',
    sources: [zukou],
    moves: [
      { usi: '2c2b+', hint: 'Which check gives up a piece to move the king?', why: 'The lance promotes on 2b with check.' },
      { usi: '3a2b', why: 'The king takes the lance.' },
      { usi: '4c1c+', hint: 'Which check draws the silver away from 2d?', why: 'The rook promotes on 1c with check.' },
      { usi: '2d1c', why: 'The silver takes the dragon.' },
      { usi: '1d2c+', hint: 'Which piece can now check from 2c?', why: 'The bishop promotes on 2c with check.' },
      { usi: '2b1a', why: 'The king steps into the corner.' },
      { usi: '2c3c', hint: 'Which check keeps the king in the corner?', why: 'The horse checks from 3c.' },
      { usi: '2a2b', why: 'The pawn blocks on 2b.' },
      { usi: '3e2c', hint: 'Which piece can check from 2c?', why: 'The knight checks from 2c.' },
      { usi: '1a2a', why: 'The king steps to 2a.' },
      { usi: '3c4c', hint: 'Which check also clears file 3?', why: 'The horse checks from 4c.' },
      { usi: '5d4c', why: 'Their horse takes yours.' },
      { usi: '3g3a+', hint: 'Which piece can use the open file?', why: 'The lance promotes on 3a. Checkmate.' },
    ],
  },
  {
    id: 'T2',
    title: 'Shōgi Mujō No. 77',
    category: 'endgame',
    level: 'advanced',
    start: '9/9/9/1+P1+B5/1p2S4/+pn7/1k2G4/s8/+l1L+p1+B2K b 3G2r2s3n2l14p 1',
    goal: 'Mate in 11. Every move must be check.',
    finish: 'Checkmate.',
    sources: [mujou],
    moves: [
      { usi: 'G*7h', hint: 'Which gold drop draws the knight off 8f?', why: 'A gold from your hand checks on 7h.' },
      { usi: '8f7h+', why: 'The knight takes the gold and promotes.' },
      { usi: 'G*7g', hint: 'Which drop draws the promoted knight away?', why: 'A second gold checks on 7g.' },
      { usi: '7h7g', why: 'The promoted knight takes it.' },
      { usi: '4i7f', hint: 'Which long piece can check from 7f?', why: 'The horse checks from 7f.' },
      { usi: '8g7f', why: 'The king takes the horse.' },
      { usi: 'G*8f', hint: 'Which drop pulls the tokin off 9f?', why: 'The last gold from your hand checks on 8f.' },
      { usi: '9f8f', why: 'The tokin takes the gold.' },
      { usi: '6d6e', hint: 'Which check brings the king toward your gold?', why: 'The horse checks from 6e.' },
      { usi: '7f6e', why: 'The king takes the horse.' },
      { usi: '5g6f', hint: 'Which piece finishes from beside the king?', why: 'The gold steps to 6f. Checkmate.' },
    ],
  },
];
