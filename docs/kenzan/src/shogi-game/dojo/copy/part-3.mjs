// Dojo copy · Part Three · Plans.
// Authored text. Wire it in without rewording. Report factual problems
// instead of editing them. See copy/README.md for the schema.
// Entries marked NEW are drills the fix brief asks you to add.

export default {
  part: { title: 'Plans' },
  chapters: {
    7: {
      title: 'Opening plans',
      summary: 'Open your lines, then choose: keep the rook home, or swing it across.',
      seal: '戦', sealReading: 'sen · battle, from senpō',
    },
    8: {
      title: 'Castles',
      summary: 'Build Mino, Boat and Yagura, and know when to stop building.',
      seal: '囲', sealReading: 'kakoi · castle',
    },
    9: {
      title: 'Attacking a castle',
      summary: 'Break a castle open at the edge, at a defender’s head, or down an open file.',
      seal: '攻', sealReading: 'seme · attack',
    },
  },
  skills: {
    // ───────────────────────────── Chapter 7 · Opening plans
    '7.1': {
      title: 'First moves',
      idea: [
        { caption: 'Most games start by pushing one of two pawns. This one opens your bishop’s diagonal.',
          note: 'Standard start. Your pawn steps from 7g to 7f. Your bishop on 8h is ringed.' },
        { caption: 'This one advances the rook’s pawn, so the rook can push up file 2 later.',
          note: 'Standard start. Your pawn steps from 2g to 2f. Your rook on 2h is ringed.' },
      ],
      exercises: {
        'ch7.first.both-lines': {
          prompt: 'Open your bishop’s diagonal and push your rook pawn. Either order works.',
          hints: ['Which pawn blocks the bishop, and which one stands in front of the rook?', 'The two pawns are lit.', 'Push 7g to 7f.'],
          solved: 'Bishop open, rook pawn moving. A classic start.',
        },
        'ch7.first.bishop-first': {
          prompt: 'The bishop is already open. Push your rook pawn.',
          hints: ['Which pawn stands in front of your rook?', 'The rook pawn is lit.', 'Push 2g to 2f.'],
          solved: 'Both lines ready.',
        },
        'ch7.first.rook-first': {
          prompt: 'The rook pawn is already moving. Open your bishop.',
          hints: ['Which pawn blocks your bishop’s diagonal?', 'The pawn on 7g is lit.', 'Push 7g to 7f.'],
          solved: 'Both lines ready.',
        },
        'ch7.first.answer-check': {
          prompt: 'Push both pawns. If you are checked, deal with it first.',
          hints: ['After your first move, watch what the silver on 5e uncovers.', 'File 5 is lit.', 'Push 2g to 2f first.'],
          interrupt: 'Their silver stepped aside, and their rook now checks you down file 5. Answer it first.',
          miss: {
            first: 'This shape needs your pawns on 7f and 2f.',
            later: 'Keep building: the faded squares show what is left.',
          },
          solved: 'Plan finished, king safe. Always check for threats before you continue.',
        },
      },
    },
    '7.2': {
      title: 'Climbing Silver',
      idea: [
        { caption: 'Static Rook: the rook stays home on file 2. Its pawn marches up the file first, to open the way.',
          note: 'Your rook on 2h is ringed. Your pawn on 2e can advance to 2d.' },
        { caption: 'Climbing Silver (bōgin): the silver climbs to 2f, behind the pawn, as a second attacker. Faded pieces mark where pieces are headed.',
          note: 'Your silver steps from 3g to 2f. Faded pieces mark the empty targets 2f and 2d. Your rook already stands on its target, 2h.' },
        { caption: 'A separate example position: an enemy pawn sits on 2e. Your silver takes it, and the rook behind covers the square.',
          note: 'Your silver on 3f takes the pawn on 2e. Your rook on 2h covers the square.' },
      ],
      exercises: {
        'ch7.silver.two-orders': {
          prompt: 'Build the shape: pawn to 2d, silver to 2f. Either order works.',
          hints: ['Two pieces need one move each. Does the order matter?', 'Your silver and 2f are lit.', 'Step the silver to 2f.'],
          solved: 'Rook, silver and pawn stacked on one file.',
        },
        'ch7.silver.from-fourth': {
          prompt: 'Climb the silver across to 2f.',
          hints: ['A silver climbs diagonally forward. Which square is halfway?', 'Your silver and 3g are lit.', 'Step to 3g, then to 2f.'],
          solved: 'Two diagonal steps put the silver on the rook’s file.',
        },
        'ch7.silver.take-with-support': {
          prompt: 'Take the pawn with your silver.',
          hints: ['Is anything defending the pawn on 2e?', 'Your silver and the pawn on 2e are lit.', 'Take on 2e.'],
          solved: 'A free pawn, and your rook backs the silver on the file.',
        },
        'ch7.silver.blocked-by-pawn': {
          prompt: 'Build the shape: pawn to 2e, silver to 2f.',
          hints: ['Your own pawn stands on 2f, where the silver wants to go.', 'The pawn on 2f is lit.', 'Push the pawn first, then bring the silver.'],
          miss: {
            first: 'This shape needs the pawn on 2e and the silver on 2f. The pawn has to leave 2f before the silver can arrive.',
            later: 'Keep building: the faded squares show what is left.',
          },
          solved: 'Order matters when a piece stands on another’s target square.',
        },
        'ch7.silver.from-start': { // NEW
          prompt: 'From the opening: push your rook pawn to 2e and climb your silver to 2f.',
          hints: ['The silver starts on 3i. It climbs 3h, 2g, then 2f.', 'Your rook pawn and silver are lit.', 'Push the rook pawn first.'],
          solved: 'That is Climbing Silver from a real opening.',
        },
      },
    },
    '7.3': {
      title: 'Fourth-File Rook',
      idea: [
        { caption: 'Ranging Rook: the rook swings across the board to fight on the other side.',
          note: 'Your rook slides from 2h to 6h.' },
        { caption: 'Fourth-File Rook (shikenbisha) puts it on file 6, the fourth file from your left, behind a pawn on 6f.',
          note: '6h is ringed. Faded pieces show the target: rook on 6h, pawn on 6f.' },
      ],
      exercises: {
        'ch7.ranging.place-rook': {
          prompt: 'Swing the rook to 6h and push the pawn to 6f. Either order works.',
          hints: ['Is the path along rank h clear?', 'Your rook and 6h are lit.', 'Slide the rook to 6h.'],
          solved: 'Fourth-File Rook, set.',
        },
        'ch7.ranging.join-pawn': {
          prompt: 'The pawn is already on 6f. Swing the rook behind it.',
          hints: ['One rook move finishes the shape.', 'Your rook and 6h are lit.', 'Slide to 6h.'],
          solved: 'Rook behind pawn on file 6.',
        },
        'ch7.ranging.king-side': {
          prompt: 'Swing the rook to 6h, then start your king toward the right.',
          hints: ['Ranging Rook players castle on the side the rook just left.', 'Your rook and 6h are lit.', 'Slide the rook to 6h, then step the king to 4h.'],
          solved: 'Rook left, king right. That is the Ranging Rook plan.',
        },
        'ch7.ranging.clear-the-corridor': {
          prompt: 'Swing the rook to 6h. Something is in the way.',
          hints: ['Your bishop on 4h blocks rank h.', 'Your bishop and 3g are lit.', 'Move the bishop to 3g, then slide the rook.'],
          miss: {
            first: 'This shape needs the bishop on 3g, out of the rook’s path along rank h.',
            later: 'Keep building: the faded squares show what is left.',
          },
          solved: 'Clear the road first, then send the rook.',
        },
        'ch7.ranging.from-start': { // NEW
          prompt: 'From the opening: open the bishop, push the pawn to 6f and swing the rook to 6h. Any order works.',
          hints: ['Players usually push the pawns early. Which pawn opens your bishop?', 'The pawns on 7g and 6g are lit.', 'Push 7g to 7f first.'],
          solved: 'That is Fourth-File Rook from a real opening.',
        },
      },
    },

    // ───────────────────────────── Chapter 8 · Castles
    '8.1': {
      title: 'Why castle',
      idea: [
        { caption: 'A king left in the middle can be checked down an open file.',
          note: 'Their rook on 5c checks your king on 5i.' },
        { caption: 'A castled king sits behind guards, away from the open middle. Here a silver and a gold shelter it.',
          note: 'Your king on 8i, with a silver on 7i and a gold on 6h beside it.' },
      ],
      exercises: {
        'ch8.shelter.central-rook': {
          prompt: 'Your king is in check down the middle. Get out of it.',
          hints: ['Step off file 5, or put a guard in the way.', 'Your gold and 5h are lit.', 'Step the gold to 5h.'],
          solved: 'Safe for now. A castled king is much harder to check like this.',
        },
        'ch8.shelter.diagonal': {
          prompt: 'Step your king off the bishop’s diagonal.',
          hints: ['Which squares beside your king are off the diagonal?', 'Your king is lit.', 'Step to 4h.'],
          solved: 'Off the diagonal.',
        },
        'ch8.shelter.lance': {
          prompt: 'Drop a piece to block the lance’s check, on a square your king protects.',
          hints: ['If the lance takes your blocker, is it check again?', 'Square 5h, next to your king, is lit.', 'Drop the silver on 5h.'],
          miss: 'This puzzle needs a drop on a square your king protects, so taking your blocker would cost the lance.',
          solved: 'Your king protects the blocker.',
        },
        'ch8.shelter.two-checks': {
          prompt: 'You are in check twice. Find a safe square for your king.',
          hints: ['Can one move block both a rook and a silver?', 'Your king and its escape squares are lit.', 'Step to 4h.'],
          solved: 'Against two checks, only the king can move.',
        },
      },
    },
    '8.2': {
      title: 'Mino castle',
      idea: [
        { caption: 'Mino goes with Ranging Rook: the rook swings left, so the king hides on the right. Faded pieces mark the empty squares of the finished castle.',
          note: 'Your rook stands on 6h, swung to the left. Your king steps from 3i to 2h. Faded pieces mark the empty targets 2h and 5h. Your silver on 3h and gold on 4i are already in place.' },
        { caption: 'The silver sits beside the king. The two golds guard the way in from the center.',
          note: 'Your silver on 3h is ringed. Your gold steps from 6i to 5h.' },
      ],
      exercises: {
        'ch8.mino.king-and-gold': {
          prompt: 'Finish Mino: king to 2h, and the gold on 6i up to 5h.',
          hints: ['Two pieces, one move each. Any order works.', 'Your king and 2h are lit.', 'Step the king to 2h.'],
          solved: 'Mino complete.',
          missFor: { '4i5h': 'That gold already stands on its Mino square, 4i. Move the gold on 6i instead.' },
        },
        'ch8.mino.silver-gap': {
          prompt: 'Finish Mino: silver to 3h, king to 2h.',
          hints: ['Can the king reach 2h before the silver moves up?', 'Your silver and 3h are lit.', 'Step the silver to 3h.'],
          solved: 'Mino complete.',
        },
        'ch8.mino.reassemble': {
          prompt: 'Rebuild Mino from these scattered pieces.',
          hints: ['Each target square needs one piece. Which piece is closest to each?', 'The target squares are lit.', 'Start with the king to 2h.'],
          solved: 'Same castle, different starting squares.',
          missFor: { '4i5h': 'That gold already stands on its Mino square, 4i. Move the gold on 6i instead.' },
        },
        'ch8.mino.side-check': {
          prompt: 'Finish Mino. If you are checked, answer it first.',
          hints: ['After your move, watch the silver on 2e. What could it uncover?', 'Your gold on 6i and 5h are lit.', 'Start with the gold: step it to 5h.'],
          interrupt: 'Their silver stepped aside and uncovered a check down file 2. Block it first.',
          solved: 'Answer the threat, then finish building.',
        },
        'ch8.mino.from-start': { // NEW
          prompt: 'From Fourth-File Rook, walk your king into Mino.',
          hints: ['The king walks 5i, 4h, 3h, 2h. The silver goes to 3h after the king passes.', 'Your king and the Mino squares are lit.', 'Step the king to 4h first.'],
          solved: 'That is Mino from a real opening.',
          missFor: { '4i5h': 'That gold already stands on its Mino square, 4i. Move the gold on 6i instead.' },
        },
      },
    },
    '8.3': {
      title: 'Boat castle',
      idea: [
        { caption: 'Boat (funagakoi) goes with Static Rook. The rook stays right, so the king moves left.',
          note: 'Your king steps from 6h to 7h. Your rook on 2h is ringed.' },
        { caption: 'One gold rises to 5h. The silver and the other gold stay on the back rank. Faded pieces mark the empty squares of the finished castle.',
          note: 'Your gold steps from 4i to 5h. Faded pieces mark the empty targets 7h and 5h. Your silver on 7i and gold on 6i are already in place.' },
      ],
      exercises: {
        'ch8.boat.king-and-gold': {
          prompt: 'Finish Boat: king to 7h, and the gold on 4i up to 5h.',
          hints: ['Two pieces, one move each. Any order works.', 'Your king and 7h are lit.', 'Step the king to 7h.'],
          solved: 'Boat complete.',
          missFor: { '6i5h': 'That gold already stands on its Boat square, 6i. Move the gold on 4i instead.' },
        },
        'ch8.boat.king-walk': {
          prompt: 'The guards are ready. Walk the king into Boat.',
          hints: ['The king needs two steps to reach 7h.', 'Your king and 6h are lit.', 'Step to 6h, then to 7h.'],
          solved: 'Boat complete.',
        },
        'ch8.boat.guards-first': {
          prompt: 'The king is in place. Bring the silver and gold to their squares.',
          hints: ['Which ghost squares are still empty?', 'Your silver and 7i are lit.', 'Step the silver to 7i.'],
          solved: 'Boat complete.',
        },
        'ch8.boat.file-check': {
          prompt: 'Finish Boat. If you are checked, answer it first.',
          hints: ['After your move, watch their silver on 7e. What could it uncover?', 'Your silver on 8h and 7i are lit.', 'Start with the silver: step it to 7i.'],
          interrupt: 'Their silver stepped aside and uncovered a check down file 7. Block it first.',
          solved: 'Answer the threat, then finish building.',
        },
        'ch8.boat.from-start': { // NEW
          prompt: 'From the opening, build Boat: king to 7h, and the gold on 4i up to 5h.',
          hints: ['The king walks 5i, 6h, 7h.', 'Your king and the Boat squares are lit.', 'Step the king to 6h first.'],
          solved: 'That is Boat from a real opening.',
          missFor: { '6i5h': 'That gold already stands on its Boat square, 6i. Move the gold on 4i instead.' },
        },
      },
    },
    '8.4': {
      title: 'Yagura castle',
      idea: [
        { caption: 'Yagura is a tall castle: a silver in front, two golds, and the king tucked behind. Faded pieces mark the empty squares of the finished castle.',
          note: 'Your gold steps from 5h to 6g. Faded pieces mark the empty targets 8h and 6g. Your silver on 7g and gold on 7h are already in place.' },
        { caption: 'The king steps in last, once its square is clear.',
          note: 'Your king steps from 8i to 8h. Your silver on 7g is ringed.' },
      ],
      exercises: {
        'ch8.yagura.king-and-gold': {
          prompt: 'Finish Yagura: the gold on 5h up to 6g, king to 8h.',
          hints: ['Two pieces, one move each. Any order works.', 'Your gold on 5h and 6g are lit.', 'Step the gold to 6g.'],
          solved: 'Yagura complete.',
          missFor: { '7h6g': 'That gold already stands on its Yagura square, 7h. Move the gold on 5h instead.' },
        },
        'ch8.yagura.make-space': {
          prompt: 'Finish Yagura. The king is standing on a gold’s square.',
          hints: ['Which piece needs to move first to free 7h?', 'Your king and 8h are lit.', 'Step the king to 8h, then the gold to 7h.'],
          solved: 'One move made room for the next.',
        },
        'ch8.yagura.guards-forward': {
          prompt: 'Bring the silver and gold up into Yagura.',
          hints: ['Which ghost squares are still empty?', 'Your silver and 7g are lit.', 'Step the silver to 7g.'],
          solved: 'Yagura complete.',
        },
        'ch8.yagura.bishop-in-the-seat': {
          prompt: 'Finish Yagura. Your bishop is sitting where the king belongs.',
          hints: ['The bishop on 8h must leave before the king can enter.', 'Your bishop and 7i are lit.', 'Move the bishop to 7i first.'],
          miss: {
            first: 'This shape needs the bishop on 7i, so the king can move into 8h.',
            later: 'Keep building: the faded squares show what is left.',
          },
          solved: 'Clear the seat, then seat the king.',
        },
      },
    },

    // ───────────────────────────── Chapter 9 · Attacking a castle
    '9.1': {
      title: 'Edge attack',
      idea: [
        { caption: 'Edge attack (hashi-zeme): their king sits on 2b, next to the edge. An attack on the edge pawn on 1d meets few guards.',
          note: 'Their king on 2b. Your pawn on 1e faces their pawn on 1d.' },
        { caption: 'Your rook waits behind the pawn. After the pawns trade, it comes up the edge.',
          note: 'Your pawn on 1e takes on 1d. Your rook on 1h backs it.' },
      ],
      exercises: {
        'ch9.edge.rook-behind': {
          prompt: 'Start the edge attack.',
          hints: ['Your rook is behind your edge pawn. What happens if the lance takes?', 'Your pawn and 1d are lit.', 'Take on 1d.'],
          solved: 'If the lance takes back, your rook takes the lance.',
        },
        'ch9.edge.lance-first': {
          prompt: 'Attack down the edge with your lance, backed by your rook.',
          hints: ['If their lance takes your lance, what takes back?', 'Your lance and 1c are lit.', 'Take on 1c with the lance.'],
          solved: 'Lance first, rook behind. The edge is open.',
        },
        'ch9.edge.other-wing': {
          prompt: 'Their king is on the left this time. Start the edge attack.',
          hints: ['Which edge is beside their king?', 'Your pawn and 9d are lit.', 'Take on 9d.'],
          solved: 'Attack the edge nearest the king.',
        },
        'ch9.edge.covered-edge': {
          prompt: 'Win an edge pawn. Choose the edge carefully.',
          hints: ['Which edge does their bishop watch?', 'Your pawn on file 9 is lit.', 'Take on 9d.'],
          refutations: { '1e1d': 'Their bishop takes your pawn. That edge was guarded.' },
          solved: 'The rook backs file 9. File 1 belonged to the bishop.',
        },
      },
    },
    '9.2': {
      title: 'Strike the head',
      idea: [
        { caption: 'The head of a gold or silver is the square straight in front of it, as its owner sees it.',
          note: 'Their gold on 5d. Its head, 5e, is ringed.' },
        { caption: 'A protected pawn dropped on the head is hard to answer. If the defender takes it, you take the defender.',
          note: 'A pawn from your hand drops on 5e. Your gold on 5f protects it.' },
      ],
      exercises: {
        'ch9.head.gold': {
          prompt: 'Strike the gold’s head with a protected pawn.',
          hints: ['Which square is in front of the gold, and does your gold reach it?', 'Square 5e is lit.', 'Drop on 5e.'],
          solved: 'If the gold takes, your gold takes the gold.',
        },
        'ch9.head.silver': {
          prompt: 'Strike the silver’s head with a protected pawn.',
          hints: ['Which square is in front of the silver, and which of your pieces covers it?', 'Square 7e is lit.', 'Drop on 7e.'],
          solved: 'Your rook stands behind the pawn.',
        },
        'ch9.head.pawn-already-there': {
          prompt: 'Strike the gold’s head with the pawn you already have.',
          hints: ['Your pawn on 3f is one step from the gold’s head.', 'Your pawn and 3e are lit.', 'Push to 3e.'],
          solved: 'Your rook backs the pawn up the file.',
        },
        'ch9.head.unsupported': {
          prompt: 'Strike a defender’s head with a pawn that cannot be taken for free.',
          hints: ['Two heads to choose from. Which one do you protect?', 'Square 6e is lit.', 'Drop on 6e.'],
          refutations: { 'P*4e': 'The silver takes your pawn. Nothing protected 4e.' },
          solved: 'Strike only where you can take back.',
        },
      },
    },
    '9.3': {
      title: 'Open the file',
      idea: [
        { caption: 'Pawns face each other and block your rook. Trading them opens the file.',
          note: 'Your rook on 5h behind your pawn on 5e. Your pawn takes on 5d.' },
        { caption: 'If they take back, your rook comes up the open file and takes back too.',
          note: 'Dashed: their gold on 6c can take on 5d. Your rook on 5h can then take the gold.' },
      ],
      exercises: {
        'ch9.file.central-trade': {
          prompt: 'Start the pawn trade on your rook’s file.',
          hints: ['Your pawn on 5e can take. What is behind it?', 'Your pawn and 5d are lit.', 'Take on 5d.'],
          solved: 'Either they lose a pawn, or the file opens for your rook.',
        },
        'ch9.file.knight-recapture': {
          prompt: 'Start the pawn trade on your rook’s file.',
          hints: ['If their knight takes back, where does it land?', 'Your pawn and 7d are lit.', 'Take on 7d.'],
          solved: 'A knight that takes back lands on your rook’s file.',
        },
        'ch9.file.rook-joins': {
          prompt: 'The file is open. Win material with your rook.',
          hints: ['What can your rook reach now?', 'Your rook and the gold on 3d are lit.', 'Take the gold.'],
          solved: 'An open file is a road for your rook.',
        },
        'ch9.file.opponent-rook': {
          prompt: 'Start a pawn trade on a file where you win the exchange.',
          hints: ['Count attackers and defenders on 5d and on 7d.', 'Your pawn on 7e is lit.', 'Take on 7d.'],
          refutations: { '5e5d': 'Their gold takes back, and their rook backs it up. You lose the exchange on 5d.' },
          solved: 'Their rook watches file 5. On file 7, you have the extra attacker.',
        },
      },
    },
  },
};
