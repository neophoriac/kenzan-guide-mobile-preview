const moveStudy = {
  title: 'Shogi Shack · Primitive Climbing Silver move study',
  url: 'https://shogishack.net/kifu-resources/shogi-openings/primitive-climbing-silver.html',
};
const guardsInPlace = '2g2f 8c8d 2f2e 8d8e 6i7h 4a3b';
const bothExchanges = `${guardsInPlace} 2e2d 2c2d 2h2d P*2c 2d2h 8e8f 8g8f 8b8f`;

// The starting boards and full move sequences come from the move study.
// Chouwa's video teaches the same exchange-first plan and shows the
// floating-rook and bishop countermeasure in its final chapter.
export const climbingSilverVariations = [
  {
    title: 'Exchange the pawns first',
    start: 'lnsgk1snl/1r4gb1/p1ppppppp/9/1p5P1/9/PPPPPPP1P/1BG4R1/LNS1KGSNL b - 7',
    setup: guardsInPlace,
    goal: 'Both players have advanced a rook pawn and brought a gold next to their bishop. Open your rook’s column and see whether White repairs it or counterattacks on the other side.',
    finish: 'You have a pawn in hand and room to move the silver up the open column. White’s gold covers the pawn that now stands just in front of the bishop.',
    sources: [
      { title: 'Chouwa · Trade the rook pawn', url: 'https://www.youtube.com/watch?v=WeNdUD-c208&t=146s' },
      moveStudy,
    ],
    moves: [
      {
        usi: '2e2d',
        hint: 'With your bishop protected from the opposite rook, can you offer a trade with your rook pawn?',
        why: 'Advance to 2d. Your gold on 7h still protects your bishop’s side while you offer White a pawn trade on the other side.',
      },
      { usi: '2c2d', why: 'White takes the pawn. You now have an open line from your rook to the capture square.' },
      {
        usi: '2h2d',
        hint: 'Take back with the piece already lined up behind the pawn.',
        why: 'Take back with the rook. The exchange clears the column for your silver and gives you a pawn in hand.',
      },
      {
        usi: 'P*2c',
        replyTitle: 'Replace the rook pawn',
        why: 'White drops a pawn in front of the bishop. This attacks your rook and stops you from using that square for your own pawn drop.',
        alternatives: [{
          usi: '8e8f',
          replyTitle: 'Start the other pawn exchange',
          why: 'White starts its own rook-pawn trade first. The square in front of the bishop is still open.',
          finish: 'Because White left the square in front of its bishop open, you put your captured pawn there first. It threatens to advance and promote. Watch for a counterattack before assuming a local pawn trade is finished.',
          continuation: [
            { usi: '8g8f', hint: 'Handle the pawn approaching your bishop’s side first.', why: 'Take White’s pawn on 8f to stop it from reaching your camp.' },
            { usi: '8b8f', why: 'White’s rook takes back along the newly opened column.' },
            { usi: 'P*8g', hint: 'Where can a pawn from your hand plug the opening in front of your bishop and stay protected?', why: 'Restore the pawn on 8g. Your gold guards that square and can take the rook if it captures your pawn.' },
            { usi: '8f8b', why: 'White brings the rook back and leaves the square in front of the other bishop empty.' },
            { usi: 'P*2c', hint: 'Find a place to drop a pawn next to White’s bishop where your rook can guard it.', why: 'Drop on 2c while it is still empty. The rook protects the pawn, which can advance and promote if White ignores it.' },
          ],
        }],
      },
      {
        usi: '2d2h',
        hint: 'Bring the rook back to its starting square. You will want room for the silver to come up in front of it.',
        why: 'The rook returns to 2h, where it leaves the forward squares available for the silver to climb.',
      },
    ],
  },
  {
    title: 'Climb against a retreating rook',
    start: 'lnsgk1snl/6gb1/p1ppppppp/9/9/1r7/P1PPPPP1P/1BG4R1/LNS1KGSNL b 2Pp 15',
    setup: bothExchanges,
    goal: 'Both sides have traded their rook pawns. Close the hole in front of your bishop, then decide how to develop the silver based on where White’s rook retreats.',
    finish: 'Keeping the silver unpromoted let it capture diagonally backward when the bishop moved. The pawn exchange made room for the silver, and the rook backed it up.',
    sources: [
      { title: 'Chouwa · Advance the silver and promote', url: 'https://www.youtube.com/watch?v=WeNdUD-c208&t=260s' },
      { title: 'Chouwa · Countermeasure', url: 'https://www.youtube.com/watch?v=WeNdUD-c208&t=597s' },
      moveStudy,
    ],
    moves: [
      { usi: 'P*8g', hint: 'Use a pawn from hand to close the gap in front of your bishop. Where can your gold protect it?', why: 'Drop on 8g, where your gold protects the pawn and White’s rook loses a clear path into your camp.' },
      {
        usi: '8f8b',
        replyTitle: 'Bring the rook all the way back',
        why: 'White retreats the rook to its starting square. It no longer has a clear lateral route through the row where you will attack.',
        alternatives: [{
          usi: '8f8d',
          replyTitle: 'Keep the rook on the open row',
          why: 'White keeps the rook on 8d. The open row lets it defend across the board, including the square where you hoped to start the next pawn trade.',
          finish: 'White’s rook and bishop work together to meet a direct rush. Develop the silver one column inward, make the bishop available, and begin an edge plan. The separate countermeasure line lets you see what happens if the silver goes straight ahead.',
          continuation: [
            { usi: '3i3h', hint: 'Start bringing out the silver next to your rook.', why: 'Move the silver off the back row so it can join the rook’s side.' },
            { usi: '7a6b', why: 'White uses the turn to develop the silver on the other side.' },
            { usi: '3h2g', hint: 'Put the silver on the column you cleared by trading the rook pawns.', why: 'The silver reaches 2g under the rook’s protection. The pawn exchange made the space for it.' },
            { usi: '3c3d', why: 'White opens the bishop’s diagonal and takes space next to your silver’s likely route.' },
            { usi: '2g3f', hint: 'Could the silver stay active by stepping toward the center without committing to a straight rush?', why: 'Develop the silver inward to 3f. It can return to the rook’s side later while you improve the rest of your position.' },
            { usi: '2b3c', why: 'White’s bishop now looks diagonally at 2d, the square where you would normally offer a pawn trade.' },
            { usi: '7g7f', hint: 'Bring your longest-range piece on the other side into play by clearing its diagonal.', why: 'Advance the pawn on 7g to open your bishop’s diagonal. That gives you an extra piece to bring into the attack.' },
            { usi: '3a2b', why: 'White develops a silver into the square behind the bishop. The bishop now has another defender.' },
            { usi: '1g1f', hint: 'Start building a second threat at the edge next to your rook’s column.', why: 'Advance the edge pawn. This positions it for a later exchange while the bishop and floating rook cover the usual direct break.' },
          ],
        }],
      },
      { usi: '3i3h', hint: 'Bring out the silver on your rook’s side first.', why: 'Step up to 3h so the silver can turn diagonally onto the rook’s open column.' },
      { usi: '7a6b', why: 'White develops toward the middle on the other side.' },
      { usi: '3h2g', hint: 'Put the silver onto the column that your pawn exchange opened.', why: 'The silver reaches 2g, right in front of the rook, where the rook can support it.' },
      { usi: '5a4a', why: 'White shifts the king. The bishop’s diagonal stays closed for now.' },
      { usi: '2g2f', hint: 'Climb one more square, keeping the rook behind the silver.', why: 'Advance the silver to 2f. That puts it one step from the row where it can approach White’s pawn from the side.' },
      { usi: '6a5b', why: 'White develops the gold toward the king and leaves the rook’s side as it was.' },
      { usi: '2f3e', hint: 'Can your silver step off the rook’s column and still guard the square directly in front of White’s pawn?', why: 'The silver on 3e attacks 2d diagonally. Moving it out of the way also lets your rook guard that square from behind.' },
      { usi: '5c5d', why: 'White uses the turn to advance in the middle. Its bishop still cannot join the defense.' },
      { usi: 'P*2d', hint: 'Offer your pawn in hand on a square both the rook and the silver can reach.', why: 'Drop the pawn on 2d, right before White’s pawn. You can take back with the silver under the rook’s cover.' },
      { usi: '2c2d', why: 'White accepts the fresh pawn trade and lands between the rook and the silver.' },
      { usi: '3e2d', hint: 'Which attacker should take back so the other one can guard the capture square?', why: 'Capture with the silver. That leaves your rook behind it and the path to White’s camp clear.' },
      { usi: '3c3d', why: 'White opens the bishop’s line at last and puts a pawn one step diagonally back from the silver’s next landing square.' },
      {
        usi: '2d2c',
        hint: 'Step into White’s camp without changing how the silver moves. You may need a diagonal step backward after the bishop moves.',
        why: 'Enter on 2c and keep the silver unpromoted. A silver can step diagonally backward to 3d. A promoted silver moves like a gold and loses that step.',
      },
      {
        usi: '2b4d',
        replyTitle: 'Move the bishop out',
        why: 'White brings the bishop through its open diagonal and leaves the pawn next to the silver available.',
        alternatives: [{
          usi: '3b2c',
          replyTitle: 'Take the silver with the gold',
          why: 'White’s gold takes the silver and lands at the end of your rook’s open column.',
          finish: 'White can capture the silver, but doing so gives your rook a way into the camp. The silver’s advance worked because the rook guarded it all the way.',
          continuation: [
            { usi: '2h2c+', hint: 'Use the clear line behind your silver to take back. Can the recapture strengthen the rook too?', why: 'The rook takes the gold on 2c and promotes, adding short diagonal moves to its straight-line attack.' },
          ],
        }],
      },
      { usi: '2c3d+', hint: 'Use the silver’s backward diagonal capture. Once it has made that step, promotion can strengthen the attacker.', why: 'Take the pawn on 3d and promote after using the move an ordinary silver can make. The promoted silver now attacks along the middle rows as a gold would.' },
    ],
  },
  {
    title: 'See how White stops the straight rush',
    start: 'ln1gk1snl/3s2gb1/p1pppp1pp/1r4p2/9/9/PPPPPPPSP/1BG4R1/LNS1KG1NL b Pp 21',
    setup: `${bothExchanges} P*8g 8f8d 3i3h 7a6b 3h2g 3c3d`,
    goal: 'White already has its rook on an open row and has opened the bishop’s diagonal. Reproduce the published direct rush to see why this defense changes the plan.',
    finish: 'The pawn on 3e attacks the silver’s inward stepping square. The bishop and rook both watch the usual pawn-drop square. In the other line the silver steps inward before this pawn advances, buying time to bring the bishop into play.',
    sources: [
      { title: 'Chouwa · Floating rook, bishop and pawn defense', url: 'https://www.youtube.com/watch?v=WeNdUD-c208&t=597s' },
      moveStudy,
    ],
    moves: [
      { usi: '2g2f', hint: 'For this demonstration, advance directly up the rook’s column as in the first exercise.', why: 'The silver goes straight up the open column. Watch what White’s bishop can do now that its pawn has moved.' },
      { usi: '2b3c', why: 'White’s bishop comes out on 3c. From there, it guards the normal pawn-break square and looks through the open diagonal.' },
      { usi: '2f2e', hint: 'Continue the direct rush by moving the same silver one more square forward.', why: 'The silver now eyes 2d from the front. White has a pawn move available that makes this area harder to break through.' },
      { usi: '3d3e', why: 'White pushes the pawn to 3e, where it attacks the square your silver could use to step inward. The bishop still guards the usual pawn-break square on 2d.' },
    ],
  },
];
