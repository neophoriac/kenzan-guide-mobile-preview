const satoItodaniSetup = [
  '7g7f 3c3d 5g5f 2b8h+ 2h8h B*5g 7i6h 5g2d+ 8g8f 2d3c 8i7g 7a6b',
  '8f8e 3a4b 5i4h 5c5d 4h3h 6c6d 3h2h 6b6c 3i3h 1c1d 6i7h 1d1e',
  '6h5g 4a3b 5g6f 7c7d 8h8f 5a4a 7f7e 4a3a 8f7f 7d7e 6f7e 5d5e',
].join(' ');

export const attackMiddlegames = [
  {
    id: 'M13', title: 'A distant bishop drop (Tōmi no kaku)', category: 'midgame', level: 'advanced',
    guidedReplies: true,
    start: 'ln1g2knl/1r3sg2/pp1s1p+bp1/3p2p2/1PS1p3p/2R1P4/P1NP1PPPP/2G3SK1/L4G1NL b BPp 37',
    goal: 'You play Sato. Drop a bishop far from the fight to pressure a loose silver, then see how Itodani’s defense changes what you can take.',
    finish: 'In the game the bishop kept pressure on 6c while the rook and silver worked on file 7. Sato continued by aiming for pawn promotion. Itodani had his own pawn about to promote and went on to win.',
    moves: [
      {
        usi: 'B*3f',
        hint: 'Look for an unguarded silver. Can you attack it from a distance while keeping your bishop away from the fighting on file 7?',
        why: 'Drop your bishop on 3f. It sees the silver on 6c along the open diagonal through 4e and 5d. The rook on 8b cannot take the bishop if you capture the silver next.',
      },
      {
        usi: '8b6b', replyTitle: 'Recorded · Guard the silver with the rook',
        why: 'Itodani brings his rook behind the silver. Now capturing the silver with your bishop would expose it to a rook recapture.',
        alternatives: [{
          usi: '5e5f', replyTitle: 'Practice · Push the center pawn instead',
          why: 'In this practice line Itodani pushes the center pawn immediately. It takes your pawn and threatens promotion, but the rook stays away from the silver.',
          continuation: [{
            usi: '3f6c+',
            hint: 'The rook stayed on its old file. Check whether the silver can still be taken safely, and see what happens when your bishop enters the far three ranks.',
            why: 'Take the silver and promote. The rook is still on 8b and has no line to 6c. Your bishop has become a horse and gained one-square straight moves.',
          }],
          finish: 'The distant drop wins the unguarded silver in this practice line. Before continuing a real game, check the center pawn’s promotion threat.',
        }],
      },
      {
        usi: '7e7d',
        hint: 'A direct bishop capture would lose the bishop. Try a cheaper attacker that can put pressure on the same silver and draw it onto your rook’s file.',
        why: 'Advance your silver in front of your rook. It attacks 6c from 7d. If Itodani trades silvers on 7d, your rook can take back.',
      },
      { usi: '6c7d', why: 'Itodani takes your silver and avoids a bishop capture on 6c. His silver now stands directly in front of your rook.' },
      {
        usi: '7f7d',
        hint: 'Your silver drew the defender onto the rook’s file. Recover it with the piece that kept the line covered.',
        why: 'Take back with the rook. Each side received a silver, and your rook advanced two squares.',
      },
      { usi: 'S*6c', why: 'Itodani drops his captured silver back on 6c. It attacks your rook diagonally and stays guarded by his rook on 6b.' },
      {
        usi: '7d7f',
        hint: 'Get the rook out of the silver’s reach while keeping it on the file you just opened.',
        why: 'Withdraw the rook to 7f. It stays on file 7 and can guard a pawn dropped farther ahead.',
      },
      { usi: '5e5f', why: 'Itodani takes in the center and threatens to promote that pawn on his next turn.' },
      {
        usi: 'P*7d',
        hint: 'There is a race for promotion. Look for a pawn drop that your rook can support on the open file.',
        why: 'Drop in front of the rook. The pawn can advance and promote on 7c. If the enemy silver takes on 7d, your rook can take back.',
      },
    ],
    mainTitle: 'Recorded · Put pressure on the silver and file 7',
    variations: [{
      title: 'Analysis · Challenge the rook with a silver drop',
      start: 'ln1g2knl/3r1sg2/pp1s1p+bp1/3p2p2/1P6p/2R1p1B2/P1NP1PPPP/2G3SK1/L4G1NL b SP2p 45',
      setup: satoItodaniSetup + ' B*3f 8b6b 7e7d 6c7d 7f7d S*6c 7d7f 5e5f',
      goal: 'Compare Sato’s pawn drop with an alternative analyzed by Osamu Nakamura. Can White keep its own attack after a rook trade?',
      finish: 'The rook trade opened the bishop’s capture, but White’s center pawn still promoted. Nakamura judged this alternate line favorable for Itodani.',
      moves: [
        {
          usi: 'S*7a',
          hint: 'Can you add a threat high on the open file that also attacks White’s rook?',
          why: 'Drop your silver on 7a. It attacks the rook on 6b diagonally backward.',
        },
        { usi: '6b7b', why: 'White slides the rook out of attack and onto the file your rook is using.' },
        {
          usi: 'P*7c',
          hint: 'The rooks now face each other. Which cheap piece can you offer to pull White’s rook closer?',
          why: 'Drop a pawn directly in front of the rook. Your rook is behind the pawn and can take back if White captures.',
        },
        { usi: '7b7c', why: 'White takes the pawn, inviting an exchange of rooks on a square the knight guards.' },
        {
          usi: '7f7c+',
          hint: 'Take the rook with the piece you kept on the file. Look for the piece White can use to recapture.',
          why: 'Use your rook to take on 7c and promote. The exchange leaves you a rook in hand even if White takes the promoted rook next.',
        },
        { usi: '8a7c', why: 'The knight jumps to take back. White now has a rook in hand too, and the rook no longer guards the silver on 6c.' },
        {
          usi: '3f6c+',
          hint: 'Trace the bishop’s diagonal again. The rook that guarded its target has been traded.',
          why: 'Take the silver and promote. The bishop can now use straight steps as well as diagonals.',
        },
        { usi: '3a2b', why: 'White moves the king toward its gold guard. The center pawn remains ready to promote.' },
        {
          usi: '7a8b',
          hint: 'Find a way to bring the silver away from the back rank. Its backward diagonal is still available.',
          why: 'The unpromoted silver steps backward diagonally to 8b. Promoting would have taken away that silver move.',
        },
        { usi: '5f5g+', why: 'White promotes the center pawn. The rook trade did not stop this threat, so White can counterattack even after losing the silver.' },
      ],
    }],
    historical: {
      players: 'Yasumitsu Sato – Tetsuro Itodani', event: '43rd JT Cup, first round · 25 June 2022', learnerSide: 'b',
      setup: satoItodaniSetup,
      sources: [
        { title: 'Japan Shogi Association match release and full record', url: 'https://prtimes.jp/main/html/rd/p/000000091.000044150.html' },
        { title: 'Mynavi commentary on the distant bishop and the defensive horse', url: 'https://book.mynavi.jp/shogi/detail/id=130899' },
      ],
    },
  },
  {
    id: 'M14', title: 'Meet an invading rook with a rook drop', category: 'midgame', level: 'beginner',
    guidedReplies: true,
    start: '6k2/9/9/9/9/9/9/3GK4/LN6r b R 1',
    goal: 'An enemy rook attacks your back rank. Use the rook in your hand and the gold already on the board to protect two pieces.',
    finish: 'You exchanged rooks on a square your gold guarded. The knight and lance survived, and both sides have a rook in hand again. Check for new drop squares after an exchange.',
    sources: [{ title: 'Shogi Jotatsu · Dropping a rook in your own camp, diagrams 7–9', url: 'https://shogi-joutatsu.com/archives/1541' }],
    moves: [
      {
        usi: 'R*6i',
        hint: 'Moving the knight would leave the lance exposed. Where can you place a rook on the back rank so the gold can take back?',
        why: 'Drop the rook just behind the gold on 6i. That interrupts the line to both the knight and the lance. Your gold can capture any rook that trades on that square.',
      },
      {
        usi: '1i6i+', replyTitle: 'Trade rooks on the back rank',
        why: 'White takes your rook and promotes. The capture lands directly behind your gold, so the promoted rook is still vulnerable.',
        alternatives: [{
          usi: '1i1f+', replyTitle: 'Retreat and keep the rook',
          why: 'White keeps its rook and promotes while leaving the back rank. The line toward your knight and lance is gone.',
          continuation: [{
            usi: '8i7g',
            hint: 'The two pieces are safe for now. Can you develop the knight and keep the rook guarding the back row?',
            why: 'Jump the knight to 7g, where it has two future jumps instead of one. Your rook still guards the back rank.',
            alternatives: [{ usi: '8i9g', why: 'This also develops the knight while leaving the rook in place. The knight has just one forward jump from the edge.' }],
          }],
          finish: 'When White declines the trade, both rooks stay on the board. The back rank is safe for the moment, and you used the time to develop your knight.',
        }],
      },
      {
        usi: '6h6i',
        hint: 'White’s promoted rook is on the square you chose. Which piece protects that square?',
        why: 'Take back with the gold. White already has your rook in hand, and you get a rook in hand too. The gold now covers neighboring squares on the back rank.',
      },
    ],
  },
  {
    id: 'M15', title: 'Trap an advancing silver (Gin-basami)', category: 'midgame', level: 'intermediate',
    guidedReplies: true,
    start: '6k2/9/8p/4s4/2p1P4/2PP5/3G5/9/4K4 b - 1',
    goal: 'White’s silver may come forward to capture a pawn. Use the surrounding squares to make that advance costly.',
    finish: 'You caught the silver by controlling its options before attacking it. The pawns covered its backward diagonals, and the gold covered the three squares in front of it.',
    sources: [{ title: 'Mynavi · Placement theory and the silver trap, diagrams 20–22', url: 'https://book.mynavi.jp/shogi/detail/id=146571' }],
    moves: [
      {
        usi: '6f6e',
        hint: 'Offer the silver a pawn it can take. Look for a capture that would put it in front of your gold and between two pawns.',
        why: 'Push the sixth-file pawn to 6e. If the silver captures, it lands in front of your gold and beside the pawns that can help close its retreat.',
      },
      {
        usi: '5d6e', replyTitle: 'Take the offered pawn',
        why: 'White takes the pawn with a diagonal step. The silver cannot step sideways to take your neighboring pawns.',
        alternatives: [{
          usi: '5d4c', replyTitle: 'Decline and pull back the silver',
          why: 'White sees the danger and moves the silver out of reach while it still has a free square.',
          continuation: [{
            usi: '7f7e',
            hint: 'The silver escaped the trap. What useful capture can you take on the neighboring file?',
            why: 'Take the advanced pawn while keeping your own pawns in the center. Your pawn on 6e can continue to advance if the position allows it.',
          }],
          finish: 'White kept the silver by declining the offer. You gained a pawn on file 7 and held space in the center.',
        }],
      },
      {
        usi: '7f7e',
        hint: 'The silver can retreat diagonally backward. Which capture lets a pawn cover one of those retreat squares?',
        why: 'Take on 7e. The pawn now covers 7d, and your other pawn covers 5d. Both of the silver’s backward steps can be answered by a pawn capture.',
      },
      { usi: '1c1d', why: 'White advances on the far edge. This practice reply leaves the silver in the same position, so you can finish the trap.' },
      {
        usi: 'P*6f',
        hint: 'The retreats are covered. Can you use the pawn you just took to attack the silver from a square guarded by your gold?',
        why: 'Drop the pawn on 6f directly in front of the silver. Your gold protects 6f and the two adjacent squares the silver can step to.',
      },
      { usi: '6e6f', why: 'The silver takes the pawn. It has removed the attacker, but the gold still guards the square.' },
      {
        usi: '6g6f',
        hint: 'Which piece has been guarding the front of the trap the whole time?',
        why: 'Take the silver with the gold. The silver enters your hand and can be dropped later.',
      },
    ],
  },
  {
    id: 'M16', title: 'Offer a silver to open a bishop check', category: 'midgame', level: 'advanced',
    guidedReplies: true,
    start: '3g1k3/9/9/4s1p2/9/5S3/9/9/2K4R1 b Bb 1',
    goal: 'Both sides have a bishop in hand. Invite a capture that makes a useful checking diagonal, and look out for a bishop drop if White refuses.',
    finish: 'The check bought time for the bishop to take the silver and promote. Your promoted bishop attacks along the diagonals and can also step one square straight.',
    sources: [{ title: 'Mynavi · An example from Yūya Nagaoka’s book on Bishop Exchange', url: 'https://book.mynavi.jp/shogi/blog/detail/id=36470' }],
    moves: [
      {
        usi: '4f4e',
        hint: 'Can your silver tempt White’s silver to land on a diagonal where a bishop drop could check the king and take back?',
        why: 'Advance the silver to 4e. If White takes it, White’s silver ends up on the diagonal through 5d and 6c. The same bishop drop can also see the king through 5b.',
      },
      {
        usi: '5d4e', replyTitle: 'Accept the silver trade',
        why: 'White takes the silver and lands on the bishop’s future diagonal. There is still time for your bishop to enter with check before taking the silver.',
        alternatives: [{
          usi: '5d6c', replyTitle: 'Refuse the trade and occupy the drop square',
          why: 'White moves the silver back to 6c. That takes away your bishop-drop square. Your own silver remains available to take an undefended pawn.',
          continuation: [
            {
              usi: '4e3d',
              hint: 'The drop is off the table. Look for a safe capture for the silver you kept.',
              why: 'Take the pawn with the silver. The silver remains on the board and can threaten to promote later.',
            },
            { usi: 'B*4g', why: 'White drops a bishop that sees your rook on 2i through 3h. It is a concrete threat to deal with before pushing on.' },
            {
              usi: '2i2h',
              hint: 'Get the rook off the diagonal but keep it on its file.',
              why: 'Lift the rook to 2h. The bishop’s diagonal has not changed, but the rook is no longer on it.',
              alternatives: [{ usi: '2i3i', why: 'Sliding one file across also gets the rook off the diagonal. You give up the second file but keep the rook safe.' }],
            },
          ],
          finish: 'White kept its silver and used the bishop first. You took a pawn and saved the rook before continuing your attack.',
        }],
      },
      {
        usi: 'B*6c',
        hint: 'Find a bishop drop that reaches both the king and the silver on different diagonals. Check which square White can use to block.',
        why: 'Drop on 6c. The bishop gives check toward 4a and still aims at 4e. White needs to answer the check before it can move the silver.',
      },
      {
        usi: '6a5b', replyTitle: 'Block the check with the gold',
        why: 'White moves the gold into the checking line. The other diagonal, from your bishop to the silver, is still open.',
        alternatives: [{
          usi: '4a3a', replyTitle: 'Save the king by moving away',
          why: 'White steps the king off the diagonal and keeps the gold where it was. The silver on 4e is still in reach.',
        }],
      },
      {
        usi: '6c4e+',
        hint: 'Take the silver along the open diagonal. Your bishop is starting in the promotion zone, so it can promote even when it moves out.',
        why: 'Capture the silver and promote. The bishop started on rank c, which lets it promote on this move even though it lands outside the far three ranks.',
      },
    ],
  },
];
