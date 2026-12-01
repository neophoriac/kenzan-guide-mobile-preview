const climb = {
  usi: '2g2f',
  hint: 'Before offering a pawn trade, bring the silver closer while keeping it under the rook’s protection.',
  why: 'On 2f the silver is still protected by the rook on 2h. It can step out to either side of the pawn, depending on White’s next move.',
};

const climbOutside = {
  usi: '2f1e',
  hint: 'White’s pawn covers one of the two squares beside your pawn. Can you use the other one to prepare for the trade?',
  why: 'Move the silver to 1e. From there it reaches 2d, and White’s pawn on 3d cannot take it.',
};

const offerPawn = {
  usi: '2e2d',
  hint: 'Can you offer a pawn trade that gives your silver a forward move and keeps the rook behind it?',
  why: 'The pawn goes first to 2d. If White takes, your silver can recapture under the rook’s protection. Sending the silver first would let White trade a pawn for it.',
};

const takePawn = {
  usi: '2c2d',
  why: 'White accepts the pawn trade. Its pawn now occupies the square you prepared the silver to reach.',
};

const takeWithOutsideSilver = {
  usi: '1e2d',
  hint: 'Which piece can take back while leaving the rook in a position to support it?',
  why: 'Use the silver from 1e to take on 2d. The rook stays behind it, and the two pieces can work together against the squares ahead.',
};

export const climbingSilverReplies = {
  title: 'Double Wing Attack · Choose White’s defenses',
  goal: 'Test Climbing Silver against several defenses. Watch for trouble on the other side before committing to your own pawn trade.',
  start: 'ln1gk1snl/1rs3gb1/p1ppppppp/9/1p5P1/9/PPPPPPP1P/1BG3SR1/LNS1KG1NL b - 9',
  setup: '2g2f 8c8d 2f2e 8d8e 6i7h 4a3b 3i3h 7a7b',
  sources: [
    { title: 'Shogi Rivals · Climbing Silver main line and variations', url: 'https://shogirivals.com/openings/climbing-silver/' },
  ],
  finish: 'The silver and rook now work together on the same file. White still has a bishop and gold on that side, so the pawn trade has created pressure without deciding the game.',
  moves: [
    {
      usi: '3h2g',
      hint: 'Your rook’s pawn has made room. Bring your attacking silver in front of the rook so it can climb that file.',
      why: 'Step the silver from 3h to 2g. The rook protects it from behind, and the silver can advance the next time you have room to act.',
    },
    {
      usi: '8e8f',
      replyTitle: 'Trade the opposite rook pawn',
      why: 'White offers a pawn trade on the other side. Its rook could enter your camp if you keep moving the silver and leave the pawn alone.',
      alternatives: [
        {
          usi: '6c6d',
          replyTitle: 'Put off the rook-pawn trade',
          why: 'White advances the central pawn instead. There is no pawn to take on the opposite rook’s file yet, so you still have time for a silver move.',
          continuation: [
            climb,
            {
              usi: '3c3d',
              why: 'White opens the bishop’s diagonal and makes one of the silver’s possible forward squares unsafe.',
            },
            climbOutside,
          ],
          finish: 'Because White put off the exchange, you could keep climbing. The opposite rook pawn still threatens to come forward, so watch that side before attacking again.',
        },
      ],
    },
    {
      usi: '8g8f',
      hint: 'Pause the silver attack. Can you stop the pawn before it promotes near your bishop and gold?',
      why: 'Take the pawn on 8f before it takes yours and promotes. You gain a pawn in hand that you can use to keep White’s rook out.',
    },
    {
      usi: '8b8f',
      why: 'White’s rook takes back and now has an open line into your camp. The pawn you just captured lets you block that line.',
    },
    {
      usi: 'P*8g',
      hint: 'Find a drop that attacks the rook and can be protected by a piece already nearby.',
      why: 'Drop the pawn on 8g, directly in front of the rook. Your gold on 7h protects it, so the rook cannot take without being captured in return.',
    },
    {
      usi: '8f8d',
      why: 'White retreats rather than giving up the rook for a pawn. The new pawn closes the route into your camp.',
    },
    climb,
    {
      usi: '3c3d',
      replyTitle: 'Open the bishop and cover the near side',
      why: 'White’s pawn now attacks 3e, one of the two places from which your silver could reach the exchange square.',
      alternatives: [
        {
          usi: '5a5b',
          replyTitle: 'Move the king first',
          why: 'White moves the king and leaves the pawn on 3c. Both sides of your rook pawn are still open for the silver.',
          continuation: [
            {
              usi: '2f3e',
              hint: 'Try bringing the silver toward the center while still covering the place where you plan to trade pawns.',
              why: 'Use 3e while the pawn is still on 3c. The silver can take on 2d, just as it could from 1e.',
            },
            {
              usi: '3c3d',
              why: 'White catches up and now threatens to take your silver with the pawn. Look for a move that gives White another threat to answer.',
            },
            offerPawn,
            takePawn,
            {
              usi: '3e2d',
              hint: 'The pawn trade has opened a path for the silver. Which capture keeps the rook supporting it?',
              why: 'Take from 3e with the silver. It moves out of reach of White’s pawn and onto the file your rook protects.',
            },
          ],
          finish: 'White’s king move gave you time to use the inside route. The pawn trade let the silver move forward when White’s pawn came after it.',
        },
      ],
    },
    climbOutside,
    {
      usi: '2b3c',
      replyTitle: 'Guard the exchange with the bishop',
      why: 'White’s bishop now guards 2d. A rook recapture there could lose the rook, so the silver has a job to do.',
      alternatives: [
        {
          usi: '1c1d',
          replyTitle: 'Chase the silver with an edge pawn',
          why: 'White threatens the silver on the edge. Look at where the silver could go after a trade instead of simply retreating.',
          continuation: [offerPawn, takePawn, takeWithOutsideSilver],
          finish: 'The pawn trade gave the silver a way forward and out of the edge pawn’s reach. It ended up protected by the rook.',
        },
      ],
    },
    offerPawn,
    {
      ...takePawn,
      replyTitle: 'Take the offered pawn',
      alternatives: [
        {
          usi: '3a2b',
          replyTitle: 'Add a defender and leave the pawn',
          why: 'White adds the silver to the defense instead of taking the pawn. The square behind the pawn now has several defenders.',
          continuation: [
            {
              usi: '7g7f',
              hint: 'The rook and silver face more defenders now. Which pawn move can get another long-range piece involved?',
              why: 'Open your own bishop’s diagonal by pushing the pawn on 7g. The bishop now points toward White’s bishop on 3c, giving you another way to challenge the defense.',
            },
          ],
          finish: 'White left your pawn in place and strengthened the defense. Opening the bishop’s diagonal keeps your options open while the rook and silver keep their pressure.',
        },
      ],
    },
    takeWithOutsideSilver,
  ],
};
