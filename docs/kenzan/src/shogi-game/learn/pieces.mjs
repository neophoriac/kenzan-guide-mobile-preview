const movement = { title: 'Japan Shogi Association · How each piece moves', url: 'https://www.shogi.or.jp/knowledge/shogi/03.php' };
const tactics = { title: 'ShogiGame · Tactics by piece', url: 'https://shogigame.org/learn/tesuji' };
const forks = { title: 'Akiko Nakakura · Using pieces in hand to fork', url: 'https://en.i-tsu-tsu.co.jp/blog/5606' };
const play = (usi, hint, why) => ({ usi, hint, why });

function lanceReplies(from) {
  const pawnSquare = from === '1d' ? '1c' : '1d';
  return [
    {
      usi: '5a6a', replyTitle: 'White leaves the knight', why: 'White moves the king and leaves the knight on the open file.',
      alternatives: [{
        usi: '1a2c', replyTitle: 'The knight jumps away', why: 'The knight gets off the file. The lance can still put pressure on that side of the board.',
        continuation: [play(`P*${pawnSquare}`, 'Use a second piece to take advantage of the lance’s open file.',
          `The lance guards the pawn on ${pawnSquare}. If the gold takes the pawn along that file, the lance can take back.`)],
        finish: 'Even when there is no capture, a lance can protect a pawn at the edge from a safe distance.',
      }],
    },
    play(`${from}1a+`, 'Follow the clear file all the way to the target.', 'The lance slides to 1a and takes the knight. It promotes because an unpromoted lance would have no forward move from there.'),
  ];
}

function kingReplies(from) {
  return [
    {
      usi: '7f7g+', replyTitle: 'The pawn takes and gives check',
      why: 'White takes the silver and promotes, giving check. Its promoted pawn, called a tokin, is on a square the gold cannot protect.',
      alternatives: [{
        usi: '8e9e', replyTitle: 'The gold leaves the pawn undefended',
        why: 'White moves the gold to the edge. It no longer guards the pawn on 7f.',
        continuation: [play('7g7f', 'Which white piece lost its defender?', 'The silver takes the pawn on 7f. Taking it now is safe because the gold is too far away to take back.')],
        finish: 'You checked the capture square again after White moved. A capture that was unsafe a turn ago now wins a pawn.',
      }],
    },
    play(`${from}7g`, 'Can the king take the attacker without stepping into check?', 'The king can take the tokin because no white piece attacks 7g. The king can guard or capture on any neighboring square that is safe.'),
  ];
}

// These reduced boards are original exercises based on the linked techniques.
export const pieceLessons = [
  {
    id: 'P1', title: 'Silver and gold (Gin and Kin)', category: 'piece', level: 'beginner', guidedReplies: true,
    mainTitle: 'Split two pieces with a silver',
    start: 'k8/9/4r1g2/9/9/9/9/9/K8 b S 1',
    goal: 'The silver general is strong on diagonals, including the two behind it. The gold general can guard side by side. Play one example of each.',
    finish: 'Your silver reached behind both pieces, and one stayed within capture range when the other moved.',
    sources: [movement, { title: 'Japan Shogi Association · Splitting silver and other silver tactics', url: 'https://www.shogi.or.jp/column/2016/09/post_6.html' }],
    moves: [
      play('S*4b', 'Find a drop that attacks both the gold and the rook. Look behind the silver as well as in front.', 'From 4b, the silver attacks both 3c and 5c on its backward diagonals. The gold on 3c cannot move diagonally backward to take it.'),
      {
        usi: '5c5d', replyTitle: 'The rook moves away',
        why: 'White saves the rook. The silver’s other backward diagonal still reaches the gold.',
        alternatives: [{
          usi: '3c3d', replyTitle: 'The gold moves away', why: 'White moves the gold out of attack. The rook is still on the other diagonal.',
          continuation: [play('4b5c+', 'Use the other backward diagonal to take the remaining target.', 'The silver takes the rook and promotes. It can now guard sideways like a gold.')],
        }],
      },
      {
        ...play('4b3c+', 'Take the piece White left in place.', 'The silver steps diagonally backward to take the gold. It uses that move before promoting into a piece that moves like a gold.'),
        alternatives: [{
          usi: '4b3c', why: 'Taking the gold works without promoting. The silver keeps both of its backward diagonals.',
        }],
      },
    ],
    variations: [{
      title: 'Use a silver against a knight', start: 'k8/9/9/5p1n1/9/6P1P/9/9/8K b SP 1',
      goal: 'White’s knight could jump to either pawn. Find a square where your silver can cover both of those jumps.',
      finish: 'The silver protected both pawns from the same square. Its backward diagonals let it take back whichever way the knight jumped.',
      moves: [
        play('S*2e', 'Look just in front of White’s knight. Which piece could defend both pawns from there?',
          'The silver on 2e attacks the knight on 2d. It also covers both squares the knight can jump to, using its backward diagonals.'),
        {
          usi: '2d3f', replyTitle: 'The knight jumps inward',
          why: 'White takes the pawn on 3f. The silver can take back along the diagonal it was placed to guard.',
          alternatives: [{
            usi: '2d1f', replyTitle: 'The knight jumps to the edge',
            why: 'White takes the other pawn, on 1f. This is the silver’s other backward diagonal.',
            continuation: [play('2e1f', 'Use the diagonal that covers the edge pawn.', 'The silver takes back at the edge. It can cover both knight jumps from a single square.')],
          }],
        },
        play('2e3f', 'Use the diagonal that covers the inside pawn.', 'The silver takes back. A pawn standing on the same square could never have made this capture.'),
      ],
    }, {
      title: 'Guard a silver from the side with gold', start: 'k8/9/9/9/9/9/6b2/5S3/2KG5 b - 1',
      goal: 'White’s bishop can take the silver. Bring a gold close enough to take back along the row.',
      finish: 'The gold’s sideways step kept the bishop from taking the silver for free.',
      moves: [
        play('6i5h', 'Put the gold next to the silver so it can take back if the bishop captures.', 'The gold on 5h guards the silver on 4h along the same row. A silver could not give that sideways protection.'),
        {
          usi: '3g4h+', replyTitle: 'The bishop takes the defended silver', why: 'White takes and promotes. Your gold still guards the capture square.',
          alternatives: [{
            usi: '3g2f', replyTitle: 'The bishop pulls back', why: 'The bishop stays on the diagonal to 4h. You can develop the silver while keeping the gold close.',
            continuation: [play('4h5g', 'Look for a forward diagonal where the gold still covers the silver.', 'The silver advances to 5g, which the gold guards from directly behind.')],
          }],
        },
        play('5h4h', 'Use the sideways step you set up.', 'The gold takes the promoted bishop. A defended silver can be traded for a more valuable piece here.'),
      ],
    }],
  },
  {
    id: 'P2', title: 'Pawn and lance (Fu and Kyō)', category: 'piece', level: 'beginner', guidedReplies: true,
    mainTitle: 'Build a threat with a protected pawn',
    start: 'k8/3B5/6s2/9/9/9/9/9/K8 b P 1',
    goal: 'Use a pawn to threaten promotion. Then find out how a lance can attack the full length of a file from a safe distance.',
    finish: 'Your pawn became a tokin, a promoted pawn that can threaten White’s silver from the side.',
    sources: [movement, tactics, { title: 'Japan Shogi Association · Lance tactics and attacking down an open file', url: 'https://www.shogi.or.jp/column/2016/09/_1_2.html' }],
    moves: [
      play('P*4d', 'Drop the pawn one step short of promotion where your bishop can take back for it.', 'The bishop on 6b guards 4d. The pawn can advance to 4c next turn and promote.'),
      {
        usi: '9a8a', replyTitle: 'White moves the king', why: 'White spends a turn elsewhere. The promotion square is still open.',
        alternatives: [{
          usi: '3c4d', replyTitle: 'The silver takes the pawn', why: 'White trades away the pawn before it can promote, but the silver lands on your bishop’s diagonal.',
          continuation: [play('6b4d+', 'Use the piece that guarded your pawn.', 'The bishop takes the silver and can promote because it started in the far three rows.')],
          finish: 'The supported pawn still did useful work. White’s silver had to give itself up to remove it.',
        }],
      },
      play('4d4c+', 'Use the opening to give the pawn a stronger set of moves.', 'On 4c the pawn promotes to a tokin. An ordinary pawn could only move forward. The tokin can also attack the silver beside it on 3c.'),
    ],
    variations: [{
      title: 'Attack from a distance with the lance', start: '4k3n/7g1/9/9/9/9/6P2/9/4K4 b LP 1',
      goal: 'Attack the knight down an open file. Keep your lance out of reach of the gold.',
      finish: 'The lance took the knight by using the whole file. Reaching the last row required promotion, which changes it to a short-range piece.',
      moves: [
        {
          ...play('L*1f', 'Use a drop down the open edge file, out of reach of the gold.',
            'The lance attacks straight forward from 1f to the knight on 1a. That range lets it stay away from the gold on 2b.'),
          alternatives: ['1d', '1e', '1g', '1h', '1i'].map(from => ({
            usi: `L*${from}`,
            why: `The lance can attack 1a from ${from} as well. The gold on 2b can only reach as far down as 1c.`,
            continuation: lanceReplies(from),
          })),
        },
        ...lanceReplies('1f'),
      ],
    }],
  },
  {
    id: 'P3', title: 'Knight and king (Kei and Gyoku)', category: 'piece', level: 'beginner', guidedReplies: true,
    mainTitle: 'Jump to a supported fork',
    start: 'k8/9/4g1s2/3p5/9/4PP3/4N4/9/K8 b - 1',
    goal: 'Find a protected landing square for your knight, then try a position where the king can help its own defenders.',
    finish: 'The knight jumped past its own pawn and had two useful targets. Its protection on the landing square mattered more than the pieces in between.',
    sources: [movement, forks, { title: 'Japan Shogi Association · Check, blocking and king safety', url: 'https://www.shogi.or.jp/knowledge/shogi/04.php' }],
    moves: [
      play('5g4e', 'Both jumps look useful. Which landing square does your pawn protect?', 'The knight jumps over the intervening row to 4e, where your pawn on 4f guards it. From 4e it attacks the silver on 3c and the gold on 5c.'),
      {
        usi: '5c5b', replyTitle: 'The gold retreats', why: 'White saves the gold. The knight can still jump to the other target.',
        alternatives: [{
          usi: '3c2b', replyTitle: 'The silver retreats', why: 'White saves the silver using its backward diagonal. The gold remains in reach.',
          continuation: [play('4e5c+', 'Take the other target with the knight’s second jump.', 'The knight takes the gold. Promotion makes it useful at close range, with no need for another jump here.')],
        }],
      },
      {
        ...play('4e3c+', 'Use the jump that still takes a piece.', 'The knight takes the silver on 3c. Promoting here lets it guard nearby squares that an unpromoted knight could not reach.'),
        alternatives: [{
          usi: '4e3c', why: 'The knight takes the silver without promoting. It keeps its jump, but the edge of the board leaves it only one more row it can jump to.',
        }],
      },
    ],
    variations: [{
      title: 'Use the king to take back safely', start: '8k/9/9/9/1g7/2p6/2S4P1/9/2K6 b - 1',
      goal: 'White’s pawn threatens a silver. The pawn is defended, but the silver’s own square can be guarded by the king.',
      finish: 'Your king was close enough to take back without stepping into attack. A king is an active defender when the capture square is safe.',
      moves: [
        {
          ...play('7i7h', 'Stand close enough to defend the silver’s square. First check which squares White’s gold attacks.',
            'The king guards 7g from 7h. White’s gold on 8e guards the pawn on 7f and cannot reach 7g.'),
          alternatives: ['6h', '8h'].map(from => ({
            usi: `7i${from}`,
            why: `The king can guard 7g from ${from} as well. The gold on 8e cannot reach either square.`,
            continuation: kingReplies(from),
          })),
        },
        ...kingReplies('7h'),
      ],
    }],
  },
  {
    id: 'P4', title: 'Rook and bishop (Hisha and Kaku)', category: 'piece', level: 'beginner', guidedReplies: true,
    mainTitle: 'Fork a row and a file with the rook',
    start: 'k8/9/5g3/9/3s5/9/9/9/8K b R 1',
    goal: 'Use a rook on a row and a file, then use a bishop on two diagonals. Both pieces work best here when they can attack from outside capture range.',
    finish: 'The rook threatened two pieces from the intersection of two open lines. When one moved, you could use the other line to take a piece.',
    sources: [movement, forks, tactics],
    moves: [
      {
        ...play('R*4e', 'Find where a row through one target meets a file through the other.',
          'From 4e the rook attacks the gold on 4c on an open file and the silver on 6e across the row. The gold is two steps away.'),
        alternatives: [{
          usi: 'R*6c', why: 'From 6c the rook can attack the same targets. This time the gold is on its row and the silver is on its file.',
          continuation: [
            {
              usi: '6e7d', replyTitle: 'The silver leaves the file', why: 'White moves the silver out of attack. The rook can still reach the gold across the row.',
              alternatives: [{
                usi: '4c3c', replyTitle: 'The gold moves away', why: 'White moves the gold farther away. It is still on the same row, and the silver is also still in reach.',
                continuation: [play('6c3c+', 'Follow the same row to take the gold.', 'The gold moved sideways without leaving the rook’s line. The rook takes it on 3c and promotes.')],
              }],
            },
            play('6c4c+', 'Follow the open row to the remaining target.', 'The rook takes the gold on 4c and promotes. The dragon can use one-square diagonals as well as long straight moves.'),
          ],
        }],
      },
      {
        usi: '6e7d', replyTitle: 'The silver leaves the row', why: 'White moves the silver off the row. The rook can still travel straight to the gold.',
        alternatives: [{
          usi: '4c3c', replyTitle: 'The gold steps off the file', why: 'The gold leaves the file, but the silver remains on the rook’s row.',
          continuation: [play('4e6e', 'Use the row now that White moved the gold.', 'The rook takes the silver across the row without changing how it moves.')],
        }],
      },
      play('4e4c+', 'Take the piece White left on the open file.', 'The rook takes the gold and promotes to a dragon. The dragon keeps its long straight moves and gains one-square diagonal steps.'),
    ],
    variations: [{
      title: 'Fork on two diagonals with the bishop', start: 'k8/3g2pr1/9/9/9/9/9/9/8K b B 1',
      goal: 'Aim at the rook and the gold from a distance. Check where White’s pawn could take a bishop that drops too close.',
      finish: 'The bishop used a diagonal to take a distant target. Promotion added one-square straight moves without taking away its diagonals.',
      moves: [
        play('B*4d', 'Look for the point where a diagonal through the rook meets one through the gold.', 'From 4d the bishop sees 2b through 3c and 6b through 5c. White’s pawn can take on 3c and cannot reach this drop square.'),
        {
          usi: '2b2a', replyTitle: 'The rook leaves its diagonal', why: 'White saves the rook. The gold remains on the other diagonal.',
          alternatives: [{
            usi: '6b7b', replyTitle: 'The gold leaves its diagonal', why: 'White moves the gold sideways. Your line to the rook is still clear.',
            continuation: [play('4d2b+', 'Follow the other diagonal to take the rook.', 'The bishop takes the rook on 2b and promotes. The pawn on 3b cannot take sideways.')],
          }],
        },
        play('4d6b+', 'Follow the open diagonal to the piece that stayed.', 'The bishop takes the gold and promotes to a horse, which can also step one square straight.'),
      ],
    }],
  },
];

export const pieceIntros = {
  P1: {
    benefit: 'A silver can attack backward on two diagonals. A gold can defend or take back along a row.',
    watch: 'A silver trades away its backward diagonals when it promotes. Check if it will still need them.',
  },
  P2: {
    benefit: 'A supported pawn can threaten promotion. A lance can support it from far behind on the same file.',
    watch: 'Pawns and lances move forward. Check your landing square and any piece blocking the lance’s path.',
  },
  P3: {
    benefit: 'A knight can jump over pieces. Your king can help defend nearby pieces when its own square is safe.',
    watch: 'A knight cannot jump back, and its landing square can still be attacked.',
  },
  P4: {
    benefit: 'A rook controls straight lines. A bishop controls diagonals. Either can attack two loose pieces at once.',
    watch: 'A piece between attacker and target stops the line. You can often threaten a capture from farther away.',
  },
};
