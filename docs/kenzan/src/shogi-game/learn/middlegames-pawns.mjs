// Reduced original teaching positions. The linked texts establish the ideas
// and, where noted, the move pattern. The boards and added replies are drills.

export const pawnMiddlegames = [
  {
    id: 'M9',
    title: 'Joining Pawn · Pull a pawn out of the rook’s way',
    category: 'midgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '2k3g2/9/7p1/9/7P1/9/9/K6R1/9 b 2P 1',
    goal: 'Use a joining pawn (tsugifu) to pull the defender forward. Check whether a gold can still stop your promotion.',
    finish: 'You pulled White’s pawn past the square where it could stop your advance. Your new pawn can threaten to promote. White still has a turn to respond.',
    sources: [
      { title: 'Shogi Jotatsu · Joining pawn diagrams and move pattern (2-1 to 2-3)', url: 'https://shogi-joutatsu.com/archives/1629' },
      { title: 'Ryūō tournament analysis · Joining pawns and the opponent’s counterattack', url: 'https://kifulog.shogi.or.jp/ryuou/2022/07/post-efb8.html' },
    ],
    moves: [
      {
        usi: '2e2d',
        hint: 'Your rook and pawns can fight along the same file. How can you invite White’s pawn to leave its post?',
        why: 'Offer your pawn on 2d. If White takes, your pawn is off the file and you can use a pawn from hand there.',
      },
      {
        usi: '2c2d',
        why: 'White takes the pawn. Their pawn now stands one square farther from the back of the board. You want it to come one step farther.',
      },
      {
        usi: 'P*2e',
        hint: 'You can offer a second pawn from hand. Which square would draw White’s pawn even farther down the same file?',
        why: 'Drop on 2e, directly in front of White’s pawn. If it takes again, it will pass the square where your final pawn needs to land.',
      },
      {
        usi: '2d2e',
        replyTitle: 'The pawn accepts the second offer',
        why: 'White takes again. Its pawn can only move toward your side, so it can no longer capture on the square it just left.',
        alternatives: [{
          usi: '3a3b',
          replyTitle: 'The gold guards the promotion square',
          why: 'White leaves its pawn in place and brings the gold to 3b. From there the gold guards 2c, the square your pawn would need to reach to promote.',
          continuation: [{
            usi: '2e2d',
            hint: 'White changed the defense. Get something back from the exchange before deciding whether to push farther.',
            why: 'Take the pawn on 2d. You recover a pawn this way, and your rook backs the pawn from behind. If you promote on 2c while the gold stays put, it can take your pawn.',
          }],
          finish: 'You recovered a pawn and kept your rook behind it. The gold still guards 2c. Check where that defender goes before you push into its reach.',
        }],
      },
      {
        usi: 'P*2d',
        hint: 'White’s pawn cannot move backward. Use your last pawn to threaten a promotion beyond it.',
        why: 'Drop behind White’s pawn on 2d. Your pawn now threatens to advance to 2c and promote. The enemy pawn cannot turn around, and the gold on 3a does not cover 2c.',
      },
    ],
  },
  {
    id: 'M10',
    title: 'Focal Pawn · Break three defenders’ coordination',
    category: 'midgame',
    level: 'advanced',
    guidedReplies: true,
    start: '2k4n1/6rb1/9/6sR1/9/9/9/9/1K7 b P 1',
    goal: 'Drop a focal pawn (shōten no fu) where several pieces can take it. Watch which line changes before moving your rook.',
    finish: 'The rook left the bishop’s row to capture the pawn. Your rook took the bishop without being taken back immediately.',
    sources: [
      { title: 'Seiya Nakagawa · Three focal-pawn captures in §3.2, Figure 2', url: 'https://www.ihpc.se.ritsumei.ac.jp/hpc/papers/m14/nakagawa.pdf' },
      { title: 'Kisei tournament analysis · Focal pawn against four defenders', url: 'https://kifulog.shogi.or.jp/kisei/2024/07/post-f4db.html' },
    ],
    moves: [
      {
        usi: 'P*3c',
        hint: 'The rook protects two pieces. Find a pawn drop that the rook, bishop, and knight can all capture. Trace what each one leaves behind.',
        why: 'Drop on 3c. White’s rook can take down its file, the bishop can take diagonally, and the knight can jump there. Each capture changes which piece your rook can take safely.',
      },
      {
        usi: '3b3c',
        replyTitle: 'The rook takes',
        why: 'The rook takes the pawn but leaves the row where it guarded the bishop. Follow your rook’s own file to the now-unguarded bishop.',
        alternatives: [
          {
            usi: '2b3c',
            replyTitle: 'The bishop takes',
            why: 'The bishop takes the pawn and clears the file in front of your rook. Its new diagonal crosses that file one square short of the knight.',
            continuation: [{
              usi: '2d2a+',
              hint: 'Look all the way up the file that opened. Which piece was hidden behind the bishop?',
              why: 'Slide to 2a and take the knight. The bishop no longer blocks the file, and White’s rook cannot reach 2a from 3b. Promoting also gives the rook a one-square diagonal move.',
              alternatives: [{
                usi: '2d2a',
                why: 'Taking without promotion also wins the knight. The rook still gives check along the back rank.',
              }],
            }],
            finish: 'You won the knight and gave check. The bishop’s capture cleared the path all the way to the back rank.',
          },
          {
            usi: '2a3c',
            replyTitle: 'The knight takes',
            why: 'The knight takes the pawn and now stands between its rook and silver. A knight can jump clear, but the rook cannot see through it.',
            continuation: [{
              usi: '2d3d',
              hint: 'The knight has closed a line rather than opened it. Which piece has lost its protection?',
              why: 'Take the silver on 3d. The knight on 3c blocks its own rook from taking back down the file.',
            }],
            finish: 'You won the silver. This time none of its defenders had to move away. The knight blocked its own rook.',
          },
        ],
      },
      {
        usi: '2d2b+',
        hint: 'The enemy rook left its row. Which target on your rook’s file can it no longer take back on?',
        why: 'Take the bishop on 2b and promote. White’s rook on 3c cannot move diagonally to take you back.',
        alternatives: [{
          usi: '2d2b',
          why: 'Taking without promotion also wins the bishop. White’s rook has still moved away from the bishop’s row.',
        }],
      },
    ],
  },
  {
    id: 'M11',
    title: 'Edge Attack · Back the lance before it advances',
    category: 'midgame',
    level: 'beginner',
    guidedReplies: true,
    start: 'l8/2k6/9/p8/9/P8/1N7/1R7/L5K2 b p 1',
    goal: 'Open the outside file for the lance. Look for the farthest square your other pieces can support.',
    finish: 'Your knight took the opposing lance after the edge exchange. Count the pieces that could take back on 9e before you apply the same idea elsewhere.',
    sources: [
      { title: 'Women’s Ōi tournament analysis · Shimizu’s edge pawn and lance exchange', url: 'https://kifulog.shogi.or.jp/joryuoui/2010/05/post-64a1.html' },
      { title: 'Mynavi · Edge attacks and when to keep the lance back (Hiroshi Miyamoto)', url: 'https://book.mynavi.jp/shogi/detail/id=143991' },
    ],
    moves: [
      {
        usi: '9f9e',
        hint: 'Your lance is behind an edge pawn. Which push invites a trade that lets the lance into the fight?',
        why: 'Push the edge pawn to 9e. White can take it, but that opens the file for your lance. Your knight is already aimed at the exchange square.',
      },
      {
        usi: '9d9e',
        why: 'White takes on the edge. Your pawn is out of the way, so your lance can now reach the white pawn.',
      },
      {
        usi: '9i9e',
        hint: 'Find the capture on the outside file. Which of your pieces could take back there if White’s lance responds?',
        why: 'Take the pawn with the lance. Your knight on 8g can jump to 9e, so White cannot take your lance there for free.',
      },
      {
        usi: '9a9e',
        replyTitle: 'The opposing lance trades',
        why: 'White’s lance comes down the file for the trade. The capture lands on the square your knight already covers.',
        alternatives: [{
          usi: 'P*9c',
          replyTitle: 'A pawn screens the opposing lance',
          why: 'White drops a pawn in front of the lance and farther up the board. Taking on 9c immediately would leave your lance beyond the knight’s reach.',
          continuation: [{
            usi: '8h9h',
            hint: 'Your knight cannot cover the new capture square. Which piece can get behind your lance and support it farther up the file?',
            why: 'Bring the rook to 9h. It supports the lance from behind. If the lances trade on 9c, the rook can run up the cleared file to take back.',
          }],
          finish: 'Your rook now backs an advance up the outside file. The pawn screen bought White a turn. Check White’s next move before committing your lance.',
        }],
      },
      {
        usi: '8g9e',
        hint: 'The edge exchange landed where one of your pieces can jump. Take back with that piece.',
        why: 'Jump to 9e and take the lance. The knight could cover this square from the neighboring file, even while both lances fought on the edge.',
      },
    ],
  },
  {
    id: 'M12',
    title: 'Held-back Pawn · Stop a pawn before it reaches your camp',
    category: 'midgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '4k4/9/9/9/2s6/1p7/9/3G5/6K2 b P 1',
    goal: 'Use a held-back pawn (hikae no fu) to meet a promotion, then compare what changes when White brings up a silver.',
    finish: 'Your pawn took the promoted pawn before it could look for a new target. Leaving one empty square gave you a recapture.',
    sources: [
      { title: 'Shogi Jotatsu · Held-back pawn against a dangling pawn (Figures 5-1 and 5-2)', url: 'https://shogi-joutatsu.com/archives/1629' },
      { title: 'Japan Shogi Association · Pawn and promoted pawn movement', url: 'https://www.shogi.or.jp/knowledge/shogi/03.php' },
    ],
    moves: [
      {
        usi: 'P*8h',
        hint: 'The white pawn can promote on its next step. Where can you drop your pawn so that you can take back after that step?',
        why: 'Drop on 8h and leave 8g empty. A pawn right next to White’s pawn on 8g would be captured. From 8h you can take back on the square where White wants to promote.',
      },
      {
        usi: '8f8g+',
        replyTitle: 'The pawn promotes straight away',
        why: 'White promotes on 8g. The silver stayed back, so you can take the promoted pawn with yours.',
        alternatives: [{
          usi: '7e7f',
          replyTitle: 'The silver supports the advance',
          why: 'White brings the silver to 7f, where it can take on 8g. If you wait and take the promoted pawn with only your pawn, the silver can take it back.',
          continuation: [{
            usi: '6h7h',
            hint: 'White added a second attacker. Put one of your own pieces in reach of the exchange square.',
            why: 'Move the gold to 7h. Now if White promotes on 8g and its silver takes your recapturing pawn, your gold can take the silver back.',
          }],
          finish: 'Your gold can now take back after the silver. The held-back pawn gave you time to add the defender before the trade.',
        }],
      },
      {
        usi: '8h8g',
        hint: 'White advanced alone. Use the defender you left one square back.',
        why: 'Take the promoted pawn from 8h. An unpromoted pawn only needs to move a single square forward for this capture.',
      },
    ],
  },
];
