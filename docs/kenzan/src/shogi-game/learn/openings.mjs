import { climbingSilverVariations } from './climbing-silver.mjs';
import { climbingSilverReplies } from './climbing-silver-replies.mjs';

export const openingLessons = [
  {
    id: 'O1', title: 'Open your bishop’s diagonal', category: 'opening', level: 'beginner',
    start: 'startpos',
    goal: 'Free your bishop with a pawn move, then decide whether to let the two bishops trade.',
    finish: 'Your bishop can use the square the first pawn cleared. Your second pawn on 6f now stands between the bishops, so you can build up without losing yours to an immediate trade.',
    moves: [
      {
        usi: '7g7f',
        hint: 'Your bishop can take the long diagonal toward the center or the short one toward the edge. Which pawn is in the way of the longer route?',
        why: 'Look one square diagonally ahead of your bishop on 8h. Your pawn on 7g blocks the long diagonal. Push that pawn to 7f to open it.',
      },
      { usi: '3c3d', why: 'White frees its bishop the same way. Follow the diagonal across the board. The two bishops can now capture each other.' },
      {
        usi: '6g6f',
        hint: 'Can you put a pawn between the bishops where your own bishop can protect it?',
        why: 'Put your pawn on 6f to keep both bishops on the board. That square lies on the diagonal between them, and your bishop can take back if White captures the pawn.',
      },
    ],
  },
  {
    id: 'O2', title: 'Trade a pawn to free your rook', category: 'opening', level: 'beginner',
    start: 'startpos',
    goal: 'Try a basic Static Rook (Ibisha) plan. Keep the rook on its starting column and check whether the pawn trade is safe. If White covers the exchange square, develop another piece.',
    sources: [
      { title: 'Static Rook basics · when the pawn exchange fails', url: 'https://shogi-joutatsu.com/archives/4717' },
    ],
    finish: 'Your rook has room to move, and you have a pawn in hand. A captured piece belongs to you in shogi. On a later turn you can place that pawn on an empty square, a move called a drop.',
    moves: [
      {
        usi: '2g2f',
        hint: 'Look up the rook’s column. What is keeping your rook from moving forward?',
        why: 'Start with the pawn on 2g, directly in front of your rook. Pushing it to 2f opens a square for the rook and starts bringing that pawn toward White’s on 2c.',
      },
      {
        usi: '8c8d',
        replyTitle: 'Advance the rook pawn',
        why: 'White starts the same plan on the other side. Its rook stands directly behind this pawn and can follow if the pawns trade.',
        alternatives: [
          {
            usi: '3c3d',
            replyTitle: 'Open the bishop’s diagonal',
            why: 'White opens a path for the bishop. Watch how that changes which squares it can reach.',
            continuation: [
              {
                usi: '2f2e',
                hint: 'Advance the rook pawn one more step. See how White sets up to meet the exchange.',
                why: 'Advancing to 2e threatens a trade on 2d. White can still bring its bishop into the defense.',
              },
              {
                usi: '2b3c',
                why: 'The bishop now guards 2d. If the pawns trade and your rook takes back there, the bishop can capture it.',
              },
              {
                usi: '7g7f',
                hint: 'The rook has to wait. Which pawn move can give your other long-range piece a clear path?',
                why: 'Pushing the pawn on 7g opens your bishop’s diagonal. It now faces White’s bishop directly, so you can consider a bishop exchange.',
              },
              {
                usi: '3a2b',
                why: 'White puts a silver behind its bishop. If you trade bishops on 3c, the silver is ready to take back.',
              },
            ],
            finish: 'You left the rook pawn in place because White’s bishop guards the exchange square. Opening your own bishop’s diagonal gives you a different kind of trade to consider.',
          },
        ],
      },
      {
        usi: '2f2e',
        hint: 'Bring your pawn closer to the exchange. Where can it go so that your rook still backs it up?',
        why: 'Push to 2e. That puts your pawn one push away from 2d, where White’s pawn can take it. Your rook is already watching that square from behind.',
      },
      { usi: '8d8e', why: 'White advances toward your pawn on 8g. That leaves you time to make the first exchange on your side.' },
      {
        usi: '2e2d',
        hint: 'You want White to take your pawn so your rook can take back. Can you offer the pawn on a square your rook already covers?',
        why: 'Push to 2d, where White’s pawn can take yours. The exchange clears the column so your rook can take White’s pawn in return.',
      },
      { usi: '2c2d', hint: 'White takes your pawn and can play it again later. The pawn that did the capturing is now exposed.', why: 'White takes the pawn and can use it later. Its own pawn now stands on the open line in front of your rook.' },
      {
        usi: '2h2d',
        hint: 'White’s pawn is now in the cleared column. Which piece can take it? Check whether White’s bishop could take that piece in return.',
        why: 'Follow the cleared column to 2d and capture the pawn. White’s bishop on 2b moves diagonally, so it cannot recapture straight down this column.',
      },
      { usi: 'P*2c', why: 'White puts the captured pawn back on the board directly in front of your rook. That pawn attacks one square forward, so your rook is under threat.' },
      {
        usi: '2d2f',
        hint: 'Try 2f, two squares back. It saves the rook and leaves the row open all the way across to 8f. Retreating to 2g also saves it, but your own pawns block the path across.',
        why: 'Try 2f, two squares back. Your rook escapes the pawn and has a clear path across to 8f if White attacks on the other side. Moving back to 2g is safe too, but your own pawns block that sideways route.',
        alternatives: [
          { usi: '2d2e', why: 'One square back is enough to escape the pawn. Your rook has room to move sideways, but it would need another move to reach 8f if White attacks there.' },
          { usi: '2d2g', why: 'Your rook is safe on 2g. Your own pawns on either side block it from moving across the board. From 2f it could reach 8f in one move.' },
          { usi: '2d2h', why: 'Returning to your starting square keeps the rook safe and leaves the column open. From 2f the rook could also cover 8f, the square White’s pawn on the other side can advance to.' },
        ],
      },
    ],
  },
  {
    id: 'O4', title: 'Attack with a climbing silver', category: 'opening', level: 'advanced',
    start: 'startpos',
    mainTitle: 'Setup · Bring the silver forward',
    goal: 'Bring a silver all the way up beside your rook pawn so the silver can capture with the rook protecting it.',
    finish: 'Your silver has reached 2d with the rook guarding it from behind. This plan is called Climbing Silver. Before trying it in a game, check whether the opponent can bring another defender to the square where the pawns will meet.',
    moves: [
      { usi: '2g2f', hint: 'Start by clearing space in front of the rook. That will give the silver a way into the attack.', why: 'Push the pawn directly in front of your rook to 2f. This frees 2g for the silver to step onto from the side.' },
      { usi: '8c8d', why: 'White starts advancing its own rook pawn on the opposite side. Your silver has time to join your attack.' },
      { usi: '2f2e', hint: 'Make another square for the silver. The pawn can wait just short of exchanging until its backup arrives.', why: 'Advance to 2e to clear 2f for the silver. The pawn can now offer a trade with its next push, once the silver is ready to take back.' },
      { usi: '8d8e', why: 'White gets its pawn ready to trade too. Neither side has taken a pawn yet, so you can still choose which piece will support your exchange.' },
      { usi: '3i3h', hint: 'Find the silver closest to the rook. Find a first move that lets it step into the rook’s column on your following turn.', why: 'Start with the silver on the rook’s side. Move it straight up to 3h so its next diagonal step can reach the space you made on 2g.' },
      { usi: '6a5b', why: 'White develops a gold to guard its center. Its bishop is still blocked by the pawn on 3c, leaving the square where you plan to trade out of the bishop’s reach.' },
      { usi: '3h2g', hint: 'Where can the silver enter the path your pawn cleared and start getting support from the rook?', why: 'Bring the silver diagonally to 2g, right in front of your rook. This is the path your pawn cleared, and the rook protects the silver from behind.' },
      { usi: '4c4d', why: 'White claims space in the center. The pawn on 3c stays put, so White’s bishop still cannot join the fight on your rook’s side.' },
      { usi: '2g2f', hint: 'Bring the silver closer to the pawn you’ll exchange. Look for a square from which it can step out beside that pawn next turn.', why: 'Bring the silver to 2f, directly behind your pawn. From there it can step out to either side of the pawn and reach the exchange square on its following turn.' },
      { usi: '5a4b', why: 'White moves its king beside the gold on 5b. That improves its shelter while giving you another turn to organize your attack.' },
      {
        usi: '2f1e',
        hint: 'Move the silver off the rook’s line so both pieces can take where the pawns will meet. Check both sides of the pawn for a square that gives the silver that reach.',
        why: 'Step diagonally to 1e. The silver can now take on 2d, where the pawns will trade. Stepping to 3e also reaches 2d. Either move clears the rook’s path up the column.',
        alternatives: [{
          usi: '2f3e',
          why: 'The silver on 3e can reach 2d from this side too. Moving off the rook’s column lets the rook keep defending the exchange square.',
          continuation: [
            { usi: '7a6b', hint: 'White brings a silver toward the center. Check whether it can reach the pawn exchange in time.', why: 'White brings a silver toward the center, still too far away to defend 2d.' },
            { usi: '2e2d', hint: 'Both your rook and silver are in place. Can you invite the pawn trade where both pieces could take back?', why: 'Offer a trade on 2d now that both your rook and your silver on 3e cover it.' },
            { usi: '2c2d', hint: 'White accepts the exchange. Your pieces are now ready to put their plan into action.', why: 'White takes the pawn, landing on the square your silver attacks diagonally.' },
            { usi: '3e2d', hint: 'Which piece can take the pawn and still have another piece defending it afterward?', why: 'Take back with the silver. From 2h your rook protects it all the way up the clear column.' },
          ],
        }],
      },
      { usi: '7a6b', why: 'White brings its silver toward the center. It is still too far from 2d to help defend the square where your pawns will meet.' },
      { usi: '2e2d', hint: 'Both your rook and silver are in place. Can you invite the pawn trade where both pieces could take back?', why: 'Offer the pawn on 2d, the square both your rook and silver cover. If White takes it, the silver can capture and stay protected.' },
      { usi: '2c2d', hint: 'White accepts the exchange. Your pieces are now ready to put their plan into action.', why: 'White accepts the exchange. Its pawn now stands exactly one diagonal step in front of your silver.' },
      { usi: '1e2d', hint: 'Which piece can take the pawn and still have another piece defending it afterward?', why: 'Take the pawn on 2d with your silver. Using the silver leaves your rook behind to guard that square and lets the silver lead the attack.' },
    ],
    variations: [...climbingSilverVariations, climbingSilverReplies],
  },
  {
    id: 'O5', title: 'Bishop Exchange · Prepare to recapture', category: 'opening', level: 'intermediate',
    start: 'startpos',
    goal: 'Prepare your defenders before allowing a bishop trade. The piece you use to take back determines which squares you can protect afterward.',
    finish: 'Both players have a bishop in hand and can drop it on an empty square later. Your gold still guards 7g, so a bishop dropped there to threaten your king could be captured at once.',
    moves: [
      {
        usi: '7g7f',
        hint: 'Open the bishop’s long diagonal toward the middle so it can face the other bishop. Which of your pawns is in the way?',
        why: 'Push the pawn on 7g to 7f to clear your bishop’s long diagonal. The pawn on the other side of your bishop opens a much shorter path to the edge.',
      },
      { usi: '3c3d', why: 'White uncovers the other end. Either bishop can now take the other, so think about which piece you would use to take back.' },
      {
        usi: '6i7h',
        hint: 'Before the bishops trade, look for a gold move that guards a square on the long diagonal near your king. Can the gold guard the bishop as well?',
        why: 'Move the gold to 7h so it protects two squares at once. It stands next to your bishop on 8h and directly behind 7g, where White could later drop a bishop to give check.',
        alternatives: [{
          usi: '6i6h',
          why: 'From 6h the gold also guards 7g. This leaves the silver as the only piece ready to take back on 8h.',
          continuation: [
            { usi: '2b8h+', hint: 'White takes your bishop and promotes. Your gold is still covering the long diagonal near your king.', why: 'White takes and promotes on 8h. Your gold can stay where it is because the silver can take back.' },
            { usi: '7i8h', hint: 'Take the bishop back without pulling your gold away from the diagonal it guards.', why: 'Take the promoted bishop with your silver. You get an ordinary bishop in hand, and the gold on 6h still guards 7g.' },
          ],
        }],
      },
      { usi: '2b8h+', hint: 'White takes your bishop and promotes. A promoted bishop, called a horse, can also take one step straight.', why: 'White takes your bishop and promotes. A promoted bishop, called a horse, can also step one square straight. Your silver can capture it immediately.' },
      {
        usi: '7i8h',
        hint: 'More than one piece can take back. After each capture, would the gold still be able to defend along the diagonal near your king?',
        why: 'Take the horse on 8h. Using your silver leaves the gold on 7h, guarding 7g. Captured pieces lose their promotion, so you get a bishop in hand.',
        alternatives: [{
          usi: '7h8h',
          why: 'Taking with the gold works too. From 8h the gold still guards 7g diagonally, and the silver behind it can take back on 8h if needed.',
        }],
      },
    ],
  },
];
