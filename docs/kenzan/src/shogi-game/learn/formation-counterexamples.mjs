export const formationCounterexamples = [
  // A practice mistake from the side-pawn branch of https://shoginote.com/aigakari/modern
  {
    id: 'F12', prefix: '2g2f 8c8d 2f2e 8d8e 6i7h 4a3b 3i3h 7a7b 9g9f 1c1d 3g3f 8e8f 8g8f 8b8f 5i5h 8f3f 8h9g 5a5b',
    move: '2h2f', reply: '3f2f',
    why: 'White takes your rook on 2f. The rook on 3f attacks sideways as well as up and down. Keep your rook on 2h and use the pawn in hand to threaten White’s knight.',
  },
  // The gold’s recapture at 3f is taught at https://shoginote.com/aifuribisha/castles
  {
    id: 'F13', prefix: '7g7f 3c3d 6g6f 3d3e 7i7h 8b3b 7h6g 5a6b 8h7g 6b7b 2h8h 3a4b 3i2h 4a5b 8g8f 7a8b 8f8e 3e3f 3g3f 3b3f P*3g 3f3d 5i4h 6a6b 4h3h 4c4d 8e8d 8c8d 8h8d P*8c 8d8f 4b4c 4g4f 2c2d 4i4h 1c1d',
    move: '3g3f', reply: '3d3f',
    why: 'White’s rook takes the pawn and checks your king down file 3. The gold on 4h is too far away to take back. Move it to 4g before advancing the pawn so it can meet the capture on 3f.',
  },
];
