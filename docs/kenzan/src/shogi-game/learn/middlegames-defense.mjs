// These reduced positions illustrate the ideas in the linked sources.
export const defenseMiddlegames = [
  {
    id: 'M17',
    title: 'Silver in front of a knight (Keitō no Gin)',
    category: 'midgame',
    level: 'beginner',
    guidedReplies: true,
    start: '6k2/9/9/9/4n4/9/4P4/2R3B2/4K4 b S 1',
    goal: 'Use one protected silver to cover both of the opposing knight’s jumps.',
    finish: 'Your silver takes the promoted knight before it can reach your bishop. The same silver drop covers the other landing square.',
    sources: [{ title: 'Seiya Nakagawa on the silver in front of a knight (table 1)', url: 'https://www.ihpc.se.ritsumei.ac.jp/hpc/papers/m14/nakagawa.pdf' }],
    moves: [
      {
        usi: 'S*5f',
        hint: 'Find a drop from which your silver can attack the knight and cover both squares it can jump to. Your pawn can support the silver.',
        why: 'Drop the silver directly in front of the knight. Your pawn protects it, the silver attacks the knight straight ahead, and its two backward diagonals cover both landing squares.',
      },
      {
        usi: '5e4g+',
        replyTitle: 'Jump toward the bishop',
        why: 'White jumps to 4g and promotes. The promoted knight now moves like a gold and can take your bishop on 3h if you give it time.',
        alternatives: [{
          usi: '5e6g+',
          replyTitle: 'Jump toward the rook',
          why: 'White jumps the other way and promotes. From 6g the promoted knight threatens your rook on 7h.',
          continuation: [{
            usi: '5f6g',
            hint: 'The knight has switched targets. Which backward diagonal of your silver covers this landing square?',
            why: 'Take the promoted knight on 6g with your silver. Your rook stays where it is, and the captured piece enters your hand as an ordinary knight.',
          }],
          finish: 'The same drop covered the rook side. Check both landing squares before picking a square for the silver.',
        }],
      },
      {
        usi: '5f4g',
        hint: 'The knight is now threatening your bishop. Use the backward diagonal your silver already covers.',
        why: 'Take the promoted knight on 4g with the silver. Your bishop is safe from that threat, and you have a knight in hand for later.',
        alternatives: [{
          usi: '3h4g',
          why: 'Your bishop can also take the knight here. The original silver drop still covers the route toward your rook if White jumps the other way.',
          finish: 'The bishop captured the knight in the bishop-side branch. The silver was also ready on both landing squares.',
        }],
      },
    ],
  },
  {
    id: 'M18',
    title: 'Move the target before the pawn promotes',
    category: 'midgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '6k2/1r7/9/3g5/1p2P4/2p6/P8/1B7/LRG3K2 b s 1',
    goal: 'Get the bishop out of the pawn’s path and prepare to answer the push along the eighth file.',
    finish: 'Moving the bishop achieved two things. It took away the target of the pawn promotion and gave your rook a clear path to the exchange.',
    sources: [{ title: 'Arakippe on moving the target before the attack arrives', url: 'https://komalog.jp/article/biqmc7zt' }],
    moves: [
      {
        usi: '8h6f',
        hint: 'Imagine White advancing the pawn twice and promoting. Which of your pieces would it attack? Move that piece out along a diagonal while you have time.',
        why: 'Move the bishop before it becomes a target. Passing through 7g to 6f also keeps it out of reach of the pawn on 7f. Your rook at 8i can now see up the eighth file.',
      },
      {
        usi: '8e8f',
        replyTitle: 'Push the rook pawn anyway',
        why: 'White advances the pawn with the rook behind it. The pawn can still promote on its next step, even though the bishop has left its path.',
        alternatives: [{
          usi: 'S*7e',
          replyTitle: 'Chase the bishop with a silver drop',
          why: 'White changes direction and drops a silver that attacks the bishop. The gold on 6d guards the silver, so taking it with the bishop would allow a recapture.',
          continuation: [{
            usi: '6f4h',
            hint: 'Keep the bishop and the open eighth file. Look back along the diagonal away from the supported silver.',
            why: 'Retreat along the diagonal to 4h. The bishop is out of the silver’s reach, and the rook still has a clear lane to answer the pawn.',
            alternatives: [{
              usi: '6f5g',
              why: 'Stopping one square earlier also gets the bishop out of the silver’s reach while keeping the eighth file open.',
            }],
          }],
          finish: 'You saw the attack switch from pawn promotion to a silver drop. The bishop stayed safe and the rook’s defensive line stayed open.',
        }],
      },
      {
        usi: '7i7h',
        hint: 'The rook behind the pawn makes a lone capture risky. Bring in another defender that can reach the pawn’s promotion square.',
        why: 'Move the gold to 7h. From there it can take on 8g, and the rook on 8i is ready to take back along the open file.',
      },
      {
        usi: '8f8g+',
        why: 'The pawn promotes and can attack your gold diagonally. The two defenders you arranged can now work together.',
      },
      {
        usi: '7h8g',
        hint: 'Both of your pieces can reach the promoted pawn. Which capture keeps your rook behind the piece that takes?',
        why: 'Take with the gold first. Your rook covers the gold along the file, so White’s rook cannot take it without offering a recapture.',
        alternatives: [{
          usi: '8i8g',
          why: 'Taking with the rook also removes the pawn. Your gold now guards the rook, so it can take back if White exchanges rooks.',
          continuation: [
            {
              usi: '8b8g+',
              why: 'White exchanges rooks and promotes on arrival. The gold you positioned earlier still covers the square.',
            },
            {
              usi: '7h8g',
              hint: 'Which piece was covering the square where the rook exchange happened?',
              why: 'Take the promoted rook with the gold. You traded rooks, and the promoted pawn is gone.',
            },
          ],
          finish: 'The gold and rook could take in either order. Here you traded rooks and stopped the pawn. Taking with the gold first keeps your rook on the board if White recaptures.',
        }],
      },
      {
        usi: '8b8g+',
        why: 'White takes the gold and promotes the rook. This particular exchange leaves your rook a clear recapture.',
      },
      {
        usi: '8i8g',
        hint: 'The bishop still stands out of the way. Use the file it cleared.',
        why: 'Take back with your rook and remove the promoted rook from your camp. The captured rook enters your hand unpromoted.',
      },
    ],
  },
  {
    id: 'M19',
    title: 'Answer a silver threat with a threat of your own',
    category: 'midgame',
    level: 'intermediate',
    guidedReplies: true,
    start: '1k7/9/2b6/9/4p2s1/4S4/9/2B6/7K1 b - 1',
    goal: 'Give your opponent something to defend when the pawn threatens your silver.',
    finish: 'White’s pawn took your silver, and your bishop then took White’s silver. Check what you can win elsewhere before assuming every threat demands a retreat.',
    sources: [{ title: 'Kurashiki Tōka game commentary on answering a silver threat with another', url: 'https://kifulog.shogi.or.jp/kurashikitouka/2025/11/post-2.html' }],
    moves: [
      {
        usi: '7h6i',
        hint: 'White’s pawn threatens your silver, and a bishop guards the pawn. Can your bishop find a clear diagonal to threaten a piece of equal value?',
        why: 'Move the bishop back to 6i. Its diagonal now reaches White’s silver on 2e. If White spends the turn taking your silver, you can take theirs.',
      },
      {
        usi: '5e5f',
        replyTitle: 'Take your silver',
        why: 'White follows through and takes your silver with the pawn. The silver on the bishop’s diagonal is still there.',
        alternatives: [{
          usi: '2e1f',
          replyTitle: 'Move the threatened silver away',
          why: 'White moves the silver off your bishop’s diagonal. You have time to save your own silver, which is still threatened by the pawn.',
          continuation: [{
            usi: '5f4g',
            hint: 'Save your silver without capturing the pawn the opposing bishop protects. Can your bishop cover the retreat square?',
            why: 'Retreat to 4g, where the bishop supports the silver. The pawn can no longer take it, and both sides keep their silvers.',
            alternatives: [{
              usi: '5f6g',
              why: 'This retreat also saves the silver from the pawn. The bishop guards 4g and leaves 6g unsupported, so check the nearby pieces before preferring one retreat.',
            }],
          }],
          finish: 'Your threat bought time to save the silver. The useful response depends on whether White takes your piece or saves theirs.',
        }],
      },
      {
        usi: '6i2e',
        hint: 'Your silver is gone. Follow the diagonal you opened and take the piece that is still there.',
        why: 'Take the opposing silver on 2e. Each side now has a silver in hand. White’s pawn still needs watching, especially if it steps into the promotion zone.',
      },
    ],
  },
  {
    id: 'M20',
    title: 'Keep the gold beside your king',
    category: 'midgame',
    level: 'advanced',
    guidedReplies: true,
    start: '2k6/7r1/9/9/9/4n4/5ns2/5SG2/6K2 b - 1',
    goal: 'Choose which defender takes the checking knight so the other can answer the next attack.',
    finish: 'The gold was still beside your king when the rook arrived. It removed the rook, and your king took the silver after the exchange.',
    sources: [{ title: 'Toshiaki Kubo’s Ōshō commentary on why the recapturing piece matters', url: 'https://kifulog.shogi.or.jp/ousho/2015/01/post-65ec.html' }],
    moves: [
      {
        usi: '4h4g',
        hint: 'Two pieces can take the knight giving check. Which one should stay beside the king to cover the squares White’s rook and silver could enter?',
        why: 'Take with the silver and keep the gold on 3h to cover 2h and 4h. Taking with the gold also stops the check, but leaves the rook entry at 2h without that defender.',
      },
      {
        usi: '2b2h+',
        replyTitle: 'Promote the rook beside the king',
        why: 'White promotes the rook on 2h and checks diagonally. The silver on 3g covers that square, so your king cannot take the rook directly.',
        alternatives: [{
          usi: '3g4h+',
          replyTitle: 'Check with the silver instead',
          why: 'White moves the silver to 4h and promotes to check. The remaining knight covers 4h, so your king cannot capture directly here either.',
          continuation: [
            {
              usi: '3h4h',
              hint: 'Use the defender you kept beside your king. The knight can recapture, so picture what becomes safe after it lands.',
              why: 'Take the promoted silver with the gold. If the knight takes back, that knight will no longer attack 4h from a distance.',
            },
            {
              usi: '5f4h+',
              why: 'The knight takes the gold and promotes, giving check again. The rook on the second file does not guard this landing square.',
            },
            {
              usi: '3i4h',
              hint: 'The knight has moved. Check which piece could still guard it, then decide whether the king can take.',
              why: 'Capture with the king. You have removed both checking pieces on this wing, and the opposing rook is still on its original file.',
            },
          ],
          finish: 'The same gold kept a second entry square covered. In this branch you exchanged it for a silver and the remaining knight.',
        }],
      },
      {
        usi: '3h2h',
        hint: 'The king cannot take the supported rook. Which defender still covers 2h?',
        why: 'Take the promoted rook with the gold. White can recapture with the silver, but it has to move that piece onto 2h to do so.',
      },
      {
        usi: '3g2h+',
        why: 'White takes the gold and promotes the silver, giving check. With the rook removed, the promoted silver has no remaining piece supporting it here.',
      },
      {
        usi: '3i2h',
        hint: 'Is the square still guarded now that the rook is gone? If it is safe, take with the king.',
        why: 'Capture the promoted silver with the king. The remaining knight cannot reach 2h, and the two checks are over.',
      },
    ],
  },
];
