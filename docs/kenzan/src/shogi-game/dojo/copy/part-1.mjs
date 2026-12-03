// Dojo copy · Part One · The rules.
// Authored text. Wire it in without rewording. Report factual problems
// instead of editing them. See copy/README.md for the schema.

export default {
  part: { title: 'The rules' },
  chapters: {
    1: {
      title: 'The pieces',
      summary: 'Name any square and move all eight kinds of piece.',
      seal: '駒', sealReading: 'koma · piece',
    },
    2: {
      title: 'Capture and promote',
      summary: 'Take pieces, stay out of reach, and learn when pieces promote.',
      seal: '成', sealReading: 'naru · promote',
    },
    3: {
      title: 'Drops',
      summary: 'Put captured pieces back to work, and know where they cannot go.',
      seal: '打', sealReading: 'utsu · drop',
    },
    4: {
      title: 'Check and checkmate',
      summary: 'Escape check three ways, and finish a king in one move.',
      seal: '王', sealReading: 'ō · king',
    },
  },
  skills: {
    // ───────────────────────────── Chapter 1 · The pieces
    '1.1': {
      title: 'Squares and names',
      idea: [
        { caption: 'Columns are files. They are numbered 1 to 9, starting from your right.',
          note: 'File 6 is shaded from top to bottom.' },
        { caption: 'Rows are ranks. They are lettered a to i, starting from the far side.',
          note: 'Rank f is shaded from left to right.' },
        { caption: 'A square is named file first, then rank. Here file 6 meets rank f: 6f.',
          note: 'Square 6f is ringed.' },
      ],
      exercises: {
        'ch1.squares.center': {
          prompt: 'Tap 5e.',
          hints: ['File 5 is the middle column. Which row is rank e?', 'File 5 and rank e are lit.', 'Tap the ringed square.'],
          solved: '5e is the center of the board.',
        },
        'ch1.squares.high': {
          prompt: 'Tap 7b.',
          hints: ['Count files from your right: 1, 2, 3… Where is file 7?', 'File 7 and rank b are lit.', 'Tap the ringed square.'],
          solved: 'File 7, second rank from the top.',
        },
        'ch1.squares.bottom': {
          prompt: 'Tap 3i.',
          hints: ['Rank i is the last letter. Is it near you or far away?', 'File 3 and rank i are lit.', 'Tap the ringed square.'],
          solved: 'Rank i is your back rank, nearest to you.',
        },
        'ch1.squares.swap': {
          prompt: 'Tap 3h.',
          hints: ['Files count from your right, not your left. Where is file 3?', 'File 3 and rank h are lit.', 'Tap the ringed square.'],
          miss: 'Not 3h. Find file 3 first, counting from your right, then go down to rank h.',
          missFor: { '7h': 'Counting from the left lands you on file 7. Files count from your right.' },
          solved: 'Third file from your right, second rank from the bottom.',
        },
      },
    },
    '1.2': {
      title: 'King, gold and silver',
      idea: [
        { caption: 'The king steps one square in any direction.',
          note: 'King on 5e. All eight neighboring squares are dotted.' },
        { caption: 'The gold steps one square in any direction except diagonally back.',
          note: 'Gold on 5e. Six squares are dotted. The back diagonals, 6f and 4f, are crossed.' },
        { caption: 'The silver steps one square diagonally, or straight forward.',
          note: 'Silver on 5e. Five squares are dotted: three ahead and the two back diagonals.' },
      ],
      exercises: {
        'ch1.generals.gold-coins': {
          prompt: 'Collect both coins with the gold.',
          hints: ['Which coin can the gold reach in one step?', 'Start with the gold on 5e and the coin on 6d.', 'One way: step to 6d, then straight back to 6e.'],
          solved: 'Both coins collected.',
        },
        'ch1.generals.king-coins': {
          prompt: 'Collect both coins with the king.',
          hints: ['The king can step in any direction. Which coin is next to it?', 'Start with the king on 7f and the coin on 6e.', 'Step to 6e, then diagonally back to 5f.'],
          solved: 'The king steps in every direction, backwards diagonals included.',
        },
        'ch1.generals.silver-reach': {
          prompt: 'Tap every square the silver can reach.',
          hints: ['A silver has three steps forward and two back. Which straight step is missing?', 'Start from the silver on 3g.', 'The answers are ringed. Tap each one.'],
          miss: 'A silver never steps sideways or straight back.',
          solved: 'Three squares ahead and two back diagonals. No sideways, no straight back.',
        },
        'ch1.generals.gold-trap': {
          prompt: 'Tap every square the gold can reach.',
          hints: ['Which backward step does a gold have, and which two does it lack?', 'Start from the gold on 7d.', 'The answers are ringed. Tap each one.'],
          miss: 'A gold can step straight back, but never diagonally back.',
          solved: 'Six squares. A gold has no back diagonals, the opposite of the silver.',
        },
      },
    },
    '1.3': {
      title: 'Pawn, lance and knight',
      idea: [
        { caption: 'A pawn steps one square forward. A lance slides forward as far as the file is clear.',
          note: 'Pawn 7f steps to 7e. Lance 3g slides to 3d.' },
        { caption: 'A knight jumps two squares forward and one to the side. From 5f, that means 6d or 4d.',
          note: 'Knight on 5f jumps to 6d or 4d.' },
        { caption: 'Pieces in between do not stop a knight. It jumps over them.',
          note: 'Your pawns on 6e, 5e and 4e. The pawn on 5e, straight in front of the knight, is ringed. The knight still jumps from 5f to 4d.' },
      ],
      exercises: {
        'ch1.forward.pawn-coins': {
          prompt: 'Collect both coins with the pawn.',
          hints: ['A pawn moves one square forward. Which coin is directly ahead?', 'The pawn on 5g and the coin on 5f are lit.', 'Step to 5f, then to 5e.'],
          solved: 'One step at a time, always forward.',
        },
        'ch1.forward.lance-coins': {
          prompt: 'Collect both coins with the lance.',
          hints: ['A lance can stop on any clear square ahead. Where should it stop first?', 'The lance on 8g and the coin on 8e are lit.', 'Slide to 8e, then on to 8d.'],
          solved: 'Stop on the near coin, then slide on to the far one.',
        },
        'ch1.forward.knight-reach': {
          prompt: 'Tap both squares the knight can reach.',
          hints: ['Count two ranks forward. Which squares sit one file either side?', 'Start from the knight on 4h.', 'The answers are ringed. Tap each one.'],
          miss: 'A knight lands two ranks ahead and one file over, nowhere else.',
          solved: 'Two landing squares, both two ranks ahead.',
        },
        'ch1.forward.knight-trap': {
          prompt: 'Tap every empty square the knight can land on.',
          hints: ['The knight jumps over pieces. Can it land on one of your own?', 'Start from the knight on 5g.', 'The open landing square is shown.'],
          miss: 'The knight can’t land there. It lands two ranks ahead and one file over, and never on your own piece.',
          missFor: { '6e': 'Your own pawn stands on 6e, so the knight cannot land there.' },
          solved: 'The pieces in between do not matter. Your pawn on 6e does.',
        },
      },
    },
    '1.4': {
      title: 'Rook and bishop',
      idea: [
        { caption: 'A rook slides any distance along its file or rank.',
          note: 'Rook on 5f. Arrows run up file 5 to 5b and along rank f to 8f.' },
        { caption: 'A bishop slides diagonally. A piece in the way ends the line.',
          note: 'Bishop on 5f. An arrow shows it sliding to 6e. Your pawn on 7d, farther along that diagonal, blocks it, so 8c is crossed.' },
        { caption: 'Par is the fewest moves that collect every coin. Here the rook needs two slides: one to 7f, then one up to 7e.',
          note: 'Coins on 7f and 7e. Your rook slides from 5f to 7f, then from 7f to 7e.' },
      ],
      exercises: {
        'ch1.sliders.rook-coins': {
          prompt: 'Collect all three coins with the rook.',
          hints: ['Which coin shares a rank or file with the rook?', 'The rook on 5f and the coin on 7f are lit.', 'Slide to 7f first.'],
          solved: 'Each coin lines up with the next, so three slides can collect all three.',
        },
        'ch1.sliders.bishop-coins': {
          prompt: 'Collect both coins with the bishop.',
          hints: ['Which coin sits on one of the bishop’s diagonals?', 'The bishop on 5h and the coin on 7f are lit.', 'Slide to 7f, then turn up the other diagonal.'],
          solved: 'A bishop changes direction by stopping and sliding again.',
        },
        'ch1.sliders.rook-par': {
          prompt: 'Collect every coin. Try to match par.',
          hints: ['Which order lets each slide end on a coin?', 'The rook on 3g and the coin on 3e are lit.', 'Start with 3e.'],
          solved: 'Pick an order where every move lands on a coin.',
        },
        'ch1.sliders.blocked-trap': {
          prompt: 'Collect both coins with the rook.',
          hints: ['Your pawn blocks file 6. Which file runs past it?', 'The rook on 6g and the coin on 5g are lit.', 'Step to 5g, then use file 5 to get around the pawn.'],
          solved: 'A blocked line costs a move. Go around on the next file.',
        },
      },
    },

    // ───────────────────────────── Chapter 2 · Capture and promote
    '2.1': {
      title: 'Capturing',
      idea: [
        { caption: 'A piece captures by moving onto a square held by an opponent’s piece.',
          note: 'Your gold on 6g takes the opponent’s pawn on 5f.' },
        { caption: 'The captured piece goes into your hand. You can use it later.',
          note: 'Your gold now stands on 5f. A pawn is in your hand.' },
      ],
      exercises: {
        'ch2.capture.pawn': {
          prompt: 'Take the pawn with your gold.',
          hints: ['Can the gold step diagonally forward?', 'The gold on 6g and the pawn on 5f are lit.', 'Take on 5f.'],
          solved: 'The pawn is now in your hand.',
        },
        'ch2.capture.silver': {
          prompt: 'Take the silver with your rook.',
          hints: ['Is the file between your rook and the silver clear?', 'The rook on 7g and the silver on 7d are lit.', 'Slide up and take on 7d.'],
          solved: 'A rook can take the first opposing piece along a clear line.',
        },
        'ch2.capture.knight': {
          prompt: 'Take the knight with your bishop.',
          hints: ['Which diagonal leads from your bishop to the knight?', 'The bishop on 3h and the knight on 6e are lit.', 'Slide up the diagonal and take on 6e.'],
          solved: 'Long pieces capture from a distance.',
        },
        'ch2.capture.promoted': {
          prompt: 'Take the promoted pawn, then look at your hand.',
          hints: ['A promoted pawn moves like a gold. What will it be in your hand?', 'The silver on 4h and the promoted pawn on 3g are lit.', 'Take on 3g.'],
          solved: 'Captured pieces lose their promotion. You hold an ordinary pawn.',
        },
      },
    },
    '2.2': {
      title: 'Safe squares',
      idea: [
        { caption: 'The opponent’s rook attacks down file 5 until a piece blocks it. If your gold steps to 5f, the rook takes it.',
          note: 'Their rook on 5c attacks 5d, 5e and 5f, down to your gold on 5g. 5f is ringed.' },
        { caption: 'A piece that steps off the line is out of the rook’s reach.',
          note: 'Your gold steps from 5g to 4f, off file 5.' },
      ],
      exercises: {
        'ch2.safe.rook': {
          prompt: 'Reach the coin without stopping on an attacked square.',
          hints: ['Which squares does the rook attack? Turn on Show attacks if it helps.', 'The gold on 5g and 4f, off the rook’s file, are lit.', 'Step to 4f first.'],
          refutations: { '5g5f': 'The rook takes your gold on 5f. Nothing stands between them on file 5.' },
          solved: 'You reached the coin without losing your gold.',
        },
        'ch2.safe.pawn': {
          prompt: 'Reach the coin without stopping on an attacked square.',
          hints: ['A pawn attacks only the square straight in front of it. Which square is that?', 'The gold on 4g and 4f are lit.', 'Step to 4f first.'],
          miss: 'That loses your gold. Before each step, check which squares the opponent’s pieces attack.',
          missFor: { '5f': 'The pawn on 5e attacks 5f, the square straight in front of it.' },
          solved: 'You reached the coin without losing your gold.',
        },
        'ch2.safe.bishop': {
          prompt: 'Reach the coin without stopping on an attacked square.',
          hints: ['Trace both of the bishop’s diagonals. Which squares near your silver are clear?', 'The silver on 5g and 5f are lit.', 'Step straight forward to 5f first.'],
          miss: 'That loses your silver. Before each step, check the bishop’s diagonals and every other attacker.',
          solved: 'You reached the coin without losing your silver.',
        },
        'ch2.safe.guarded': {
          prompt: 'Capture both pieces without stopping on an attacked square.',
          hints: ['The silver protects the pawn. Which piece should you take first?', 'Both targets are lit. One of them guards the other.', 'Go up the edge: start with 9f.'],
          miss: 'That loses your gold. Check what defends each target before you take it.',
          missFor: { '6e': 'The silver guards the pawn. Take the pawn first and the silver takes your gold.' },
          solved: 'Remove the guard, then take what it was guarding.',
        },
      },
    },
    '2.3': {
      title: 'Promotion',
      idea: [
        { caption: 'The three ranks farthest from you are your promotion zone.',
          note: 'Ranks a, b and c are shaded.' },
        { caption: 'A pawn, lance, knight, silver, rook or bishop may promote when its move starts or ends in the zone. Often it’s your choice: here the pawn may promote or stay a pawn.',
          note: 'Your pawn steps from 5d into the zone at 5c.' },
        { caption: 'A pawn on the last rank could never move again, so there it must promote.',
          note: 'Your pawn steps from 5b to 5a and must promote.' },
      ],
      exercises: {
        'ch2.promote.enter': {
          prompt: 'Step the pawn into the zone and choose Promote.',
          hints: ['Which square ahead of the pawn is inside the zone?', 'The pawn on 5d and 5c are lit.', 'Step to 5c, then choose Promote.'],
          miss: 'This puzzle needs the pawn to step into the zone and promote.',
          solved: 'Your pawn is now a tokin.',
        },
        'ch2.promote.keep': {
          prompt: 'Step the pawn into the zone and choose Keep.',
          hints: ['Can the pawn still move forward after this step?', 'The pawn on 6d and 6c are lit.', 'Step to 6c, then choose Keep.'],
          miss: 'This puzzle needs the pawn to step into the zone and stay a pawn.',
          solved: 'You may keep a pawn unpromoted as long as it could still step forward later.',
        },
        'ch2.promote.pawn-forced': {
          prompt: 'Tap the square where this pawn must promote.',
          hints: ['Where would an unpromoted pawn have no move left?', 'Start from the pawn on 8b.', 'The answer is ringed.'],
          miss: 'Look for the square with no forward step beyond it.',
          solved: 'On the last rank a pawn has nowhere to go, so it must promote.',
        },
        'ch2.promote.lance-forced': {
          prompt: 'Tap the square where this lance must promote.',
          hints: ['A lance needs a square ahead of it. Where does it run out?', 'Start from the lance on 7c.', 'The answer is ringed.'],
          miss: 'Not that one. Find the square where an unpromoted lance would have no move left.',
          missFor: { '7b': 'On 7b the lance can still move, so keeping it unpromoted is allowed.' },
          solved: 'The lance must promote only on the last rank.',
        },
        'ch2.promote.knight-forced': {
          prompt: 'Tap both squares where this knight must promote.',
          hints: ['A knight jumps two ranks. How many ranks does it need ahead of it?', 'Start from the knight on 5d.', 'The answers are ringed.'],
          miss: 'A knight needs two ranks ahead to jump. Find where it would have fewer.',
          solved: 'A knight must promote on the last two ranks, because it jumps two ranks at a time.',
        },
      },
    },
    '2.4': {
      title: 'Promoted pieces',
      idea: [
        { caption: 'A promoted pawn is a tokin. It moves exactly like a gold.',
          note: 'Tokin on 5e steps diagonally forward to 6d or sideways to 4e.' },
        { caption: 'A promoted rook is a dragon. It keeps its slides and adds one diagonal step.',
          note: 'Dragon on 7f steps diagonally to 8e or slides to 7d.' },
        { caption: 'A promoted bishop is a horse. It keeps its slides and adds one straight step.',
          note: 'Horse on 3f steps straight to 3e or slides to 5d.' },
      ],
      exercises: {
        'ch2.promoted.pawn': {
          prompt: 'Collect both coins with the tokin.',
          hints: ['A tokin moves like a gold. Can it step diagonally forward?', 'The tokin on 5e and the coin on 6d are lit.', 'Step to 6d, then straight back to 6e.'],
          solved: 'An ordinary pawn could never step sideways or back. A tokin can.',
        },
        'ch2.promoted.rook': {
          prompt: 'Collect both coins with the dragon.',
          hints: ['A rook could not reach 8e in one move. Can a dragon?', 'The dragon on 7f and the coin on 8e are lit.', 'Step diagonally to 8e, then slide up to 8c.'],
          solved: 'A dragon can use either kind of move: long slides or one diagonal step.',
        },
        'ch2.promoted.bishop': {
          prompt: 'Collect both coins with the horse.',
          hints: ['A bishop could not reach 3e in one move. Can a horse?', 'The horse on 3f and the coin on 3e are lit.', 'Step straight to 3e, then slide to 5c.'],
          solved: 'The straight step put the horse on a new diagonal.',
        },
        'ch2.promoted.horse-trap': {
          prompt: 'Collect both coins with the horse.',
          hints: ['The horse steps only one square straight. Which diagonal leads toward 4d?', 'The horse on 4f and the coin on 3e are lit.', 'Take 3e first, then 4d.'],
          solved: 'Long moves on the diagonals, single steps straight.',
        },
      },
    },

    // ───────────────────────────── Chapter 3 · Drops
    '3.1': {
      title: 'Dropping a piece',
      idea: [
        { caption: 'Instead of moving, you may place a captured piece from your hand on an empty square. That is a drop. The next skill covers where you cannot drop.',
          note: 'A gold from your hand drops on 5e.' },
        { caption: 'A dropped piece is yours, and it moves normally from your next turn.',
          note: 'Your gold stands on 5e.' },
      ],
      exercises: {
        'ch3.drop.gold': {
          prompt: 'Drop your gold on the coin.',
          hints: ['Select the gold in your hand below the board first.', 'The coin on 5e is lit.', 'Drop the gold on 5e.'],
          solved: 'One turn, one drop.',
        },
        'ch3.drop.silvers': {
          prompt: 'Drop a silver on each coin.',
          hints: ['You hold two silvers. Each drop uses one turn.', 'The coin on 6d is lit.', 'Drop on 6d, then on 4f.'],
          solved: 'Two drops, two turns.',
        },
        'ch3.drop.pawns': {
          prompt: 'Drop a pawn on each coin.',
          hints: ['Is either coin on a file where you already have a pawn?', 'The coin on 8f is lit.', 'Drop on 8f, then on 3d.'],
          solved: 'Neither file had a pawn of yours, so both drops were legal.',
        },
        'ch3.drop.occupied': {
          prompt: 'Drop your rook on the coin.',
          hints: ['A drop needs an empty square. Is the coin square empty?', 'The coin on 5e is lit.', 'Drop the rook on 5e.'],
          solved: 'The rook can drop on the empty coin square. Their pawn on 5d can still capture it.',
        },
      },
    },
    '3.2': {
      title: 'Where drops are illegal',
      idea: [
        { caption: 'Rule 1: you may not have two unpromoted pawns on the same file. This is called nifu, “two pawns”.',
          note: 'Your pawn stands on 5g. A pawn drop on 5e is crossed.' },
        { caption: 'Rule 2: you may not drop a piece where it could never move. A pawn on the last rank is one example.',
          note: '3b is ringed as legal. 3a is crossed.' },
        { caption: 'A tokin does not count as a pawn. Its file is open for a pawn drop.',
          note: 'Your tokin on 5g is ringed. A pawn from your hand drops on 5e, which is legal.' },
      ],
      exercises: {
        'ch3.rules.pawn': {
          prompt: 'Tap each dotted square where a pawn drop is illegal.',
          hints: ['Check two things for each dot: the file, and the rank.', 'The five candidate squares are lit.', 'The illegal squares are ringed.'],
          miss: 'Not that one. Of the dotted squares, find the ones where a pawn drop breaks a rule.',
          solved: 'File 5 already has your pawn, and a pawn on rank a could never move.',
        },
        'ch3.rules.knight': {
          prompt: 'Tap each dotted square where a knight drop is illegal.',
          hints: ['A knight needs two ranks ahead of it to jump.', 'The six candidate squares are lit.', 'The illegal squares are ringed.'],
          miss: 'Not that one. Of the dotted squares, find the ones where a knight drop breaks a rule.',
          solved: 'The two farthest ranks leave a knight with no jump.',
        },
        'ch3.rules.lance': {
          prompt: 'Tap each dotted square where a lance drop is illegal.',
          hints: ['A lance needs at least one square ahead on its file.', 'The six candidate squares are lit.', 'The illegal squares are ringed.'],
          miss: 'Not that one. Of the dotted squares, find the ones where a lance drop breaks a rule.',
          solved: 'Only the farthest rank leaves a lance with no move.',
        },
        'ch3.rules.promoted-pawn': {
          prompt: 'Tap each dotted square where a pawn drop is illegal.',
          hints: ['Which file has an unpromoted pawn of yours? Which file has only a tokin?', 'The five candidate squares are lit.', 'The illegal squares are ringed.'],
          miss: 'Check the rank, then look for an unpromoted pawn on the same file.',
          solved: 'File 6 has your pawn. File 5 has only a tokin, so just its last rank is illegal.',
        },
      },
    },
    '3.3': {
      title: 'Drops with a purpose',
      idea: [
        { caption: 'A drop can attack the moment it lands. The best squares are ones the target cannot hit back.',
          note: 'Opponent’s rook on 5c. A gold from your hand drops on 4d, diagonally below it.' },
        { caption: 'A drop can also defend. A piece dropped between a long-range attacker and your king blocks the check.',
          note: 'Their rook on 5b checks down file 5. A gold from your hand drops on 5h to block.' },
      ],
      exercises: {
        'ch3.tactics.gold-attack': {
          prompt: 'Drop the gold to attack the rook, where the rook cannot take it.',
          hints: ['A rook attacks in straight lines. From which squares could a gold attack it diagonally?', 'The two squares diagonally below the rook are lit.', 'Drop on 4d.'],
          miss: 'This puzzle needs a gold drop that attacks the rook from a square the rook can’t reach.',
          solved: 'Your gold attacks the rook, and a rook cannot reach a diagonal square.',
        },
        'ch3.tactics.bishop-check': {
          prompt: 'Drop the bishop to give check, out of the king’s reach.',
          hints: ['Which diagonal runs to the king? Is the opponent’s pawn in the way?', 'A square on the clear diagonal is lit.', 'Drop on 3c.'],
          miss: 'This puzzle needs a bishop drop that gives check from a square the king can’t reach.',
          solved: 'A long piece can check from a distance, where the king cannot take it.',
        },
        'ch3.tactics.lance-check': {
          prompt: 'Drop the lance to give check.',
          hints: ['The gold on 1d blocks file 1 below it. Where is the line still open?', 'Square 1c is lit.', 'Drop on 1c.'],
          miss: 'This puzzle needs a lance drop that gives check up file 1. Below the gold, the gold blocks the line.',
          solved: 'Drop between the blocker and the king, and the line is open.',
        },
        'ch3.tactics.block-trap': {
          prompt: 'Block the rook’s check with your gold, on a square your king protects.',
          hints: ['If the rook takes your blocker, is it check again? Which square does your king protect?', 'Square 5h, next to your king, is lit.', 'Drop on 5h.'],
          miss: 'This puzzle needs a block on a square your king protects, so taking your gold would cost the rook.',
          solved: 'Your king guards the gold, so taking it would cost the rook.',
        },
      },
    },

    // ───────────────────────────── Chapter 4 · Check and checkmate
    '4.1': {
      title: 'Answering check',
      idea: [
        { caption: 'Check means your king is attacked. The next move has to deal with it.',
          note: 'Opponent’s rook on 5g attacks your king on 5i.' },
        { caption: 'Answer 1: capturing the piece giving check.',
          note: 'Your gold on 6h takes the rook on 5g.' },
        { caption: 'Answer 2: moving the king to a square that is not attacked.',
          note: 'Opponent’s bishop on 8e checks. Your king steps from 5h to 5i, off the diagonal.' },
        { caption: 'Answer 3: against a long-range check, placing a piece in the way.',
          note: 'Opponent’s rook on 5b checks. Your gold steps from 4h to 5h to block.' },
      ],
      exercises: {
        'ch4.check.checker': {
          prompt: 'Tap the piece giving check.',
          hints: ['Which opponent piece has a clear line to your king?', 'The square of the checking piece is lit.', 'Tap the ringed piece.'],
          miss: 'That square doesn’t hold the checking piece. Find the piece with a clear line to your king.',
          solved: 'The rook attacks straight down file 5.',
        },
        'ch4.check.capture': {
          prompt: 'Answer the check by capturing.',
          hints: ['Which of your pieces can reach the rook?', 'Your gold on 7h and the rook on 6g are lit.', 'Take the rook with the gold.'],
          solved: 'No checking piece, no check. You also won a rook.',
        },
        'ch4.check.move-king': {
          prompt: 'Answer the check by moving your king.',
          hints: ['Which squares around your king are off the bishop’s diagonal?', 'Your king and 5i are lit.', 'Step to 5i.'],
          solved: 'Off the diagonal, the bishop no longer reaches your king.',
        },
        'ch4.check.block': {
          prompt: 'Block the check with your gold, on a square your king protects.',
          hints: ['Which square on file 5 can your king protect?', 'Your gold on 4h and 5h are lit.', 'Step the gold to 5h.'],
          miss: 'This puzzle needs a block on a square your king protects, so taking your gold would cost the rook.',
          solved: 'A blocker next to your king is protected by the king.',
        },
        'ch4.check.any': {
          prompt: 'Get out of check safely.',
          hints: ['Which answers are possible here: capturing the checker, stepping away, or blocking?', 'The squares between the bishop and your king are lit.', 'Drop the silver on 4h, beside your king.'],
          miss: 'This puzzle needs a safe answer: a king move to a safe square, or a block the bishop can’t win for free.',
          solved: 'Check answered.',
        },
        'ch4.check.double': {
          prompt: 'Get out of check.',
          hints: ['Two pieces give check at once. Can one block stop both?', 'Your king and its escape squares are lit.', 'Step the king to 4i.'],
          solved: 'When two pieces check at once, only a king move works.',
        },
      },
    },
    '4.2': {
      title: 'Mate in one',
      idea: [
        { caption: 'Checkmate is check with no answer, and it wins the game. Head gold: a protected gold dropped right in front of the king.',
          note: 'A gold from your hand drops on 1b, in front of the king on 1a. Your gold on 2c protects it.' },
        { caption: 'Gold behind the king: its straight back step gives check, your silver on 2a protects it, and the king’s own pawns block the way out.',
          note: 'Their king on 1c, its pawns on 2d and 1d. A gold from your hand drops on 1b. Your silver on 2a, ringed, protects 1b.' },
        { caption: 'A dragon covers squares in every direction. With your gold on 3c protecting it, it mates on 2b.',
          note: 'Your dragon on 2c steps to 2b next to the king on 1a. Your gold on 3c protects it.' },
      ],
      exercises: {
        'ch4.mate.head': {
          prompt: 'Checkmate in one move.',
          hints: ['Which square next to the king does your gold on 2c protect?', 'Square 1b is lit.', 'Drop the gold on 1b.'],
          solved: 'Checkmate. The king can’t take a protected gold, and it has nowhere to go.',
        },
        'ch4.mate.behind': {
          prompt: 'Checkmate in one move.',
          hints: ['The king’s own pawns block its way forward. What about behind it?', 'Square 1b is lit.', 'Drop the gold on 1b.'],
          solved: 'Checkmate. Your pieces cover every square the king could use.',
        },
        'ch4.mate.dragon': {
          prompt: 'Checkmate in one move.',
          hints: ['Which of your pieces can reach 2b, and who protects it there?', 'The dragon on 2c and 2b are lit.', 'Move the dragon to 2b.'],
          solved: 'Checkmate. The king has no safe square, and nothing can take the checking piece.',
        },
        'ch4.mate.unsupported': {
          prompt: 'Checkmate in one move.',
          hints: ['If you drop next to the king, can it just take your gold?', 'Square 2b, which your other gold protects, is lit.', 'Drop the gold on 2b.'],
          refutations: { 'G*1b': 'The king takes your gold. Nothing protected it on 1b.' },
          solved: 'Mate from the square your other gold protects.',
        },
      },
    },
    '4.3': {
      title: 'The pawn-drop rule',
      idea: [
        { caption: 'You may not checkmate by dropping a pawn. This rule is called uchifuzume.',
          note: 'A pawn drop on 1b would be mate, so it is crossed.' },
        { caption: 'A pawn drop that gives check is fine when it isn’t mate, as long as it follows the other drop rules. Here the king can escape to 2a.',
          note: 'A pawn from your hand drops on 1b and gives check. 2a, where the king can escape, is ringed.' },
        { caption: 'The rule is about drops only. A pawn already on the board may move in and give mate.',
          note: 'Your pawn on 1c steps to 1b and gives mate.' },
      ],
      exercises: {
        'ch4.pawn-mate.gold-instead': {
          prompt: 'Checkmate in one move.',
          hints: ['A pawn drop on 1b would be illegal mate. What else do you hold?', 'Square 1b is lit.', 'Drop the gold on 1b.'],
          solved: 'The gold may mate where the pawn could not.',
        },
        'ch4.pawn-mate.legal-check': {
          prompt: 'Give check by dropping the pawn.',
          hints: ['Is the drop legal? Count the king’s escape squares after it lands.', 'Square 1b is lit.', 'Drop the pawn on 1b.'],
          solved: 'Legal: it is check, not mate, because 2a is still open.',
        },
        'ch4.pawn-mate.pawn-step': {
          prompt: 'Checkmate in one move.',
          hints: ['You cannot drop a pawn for mate. Can a pawn on the board move in?', 'The pawn on 1c and 1b are lit.', 'Step the pawn to 1b.'],
          solved: 'Checkmate. Giving mate by moving a pawn is allowed. Only a mating pawn drop is not.',
        },
        'ch4.pawn-mate.rook-instead': {
          prompt: 'Checkmate in one move.',
          hints: ['The pawn drop is illegal here. Which piece already on the board can reach 1b?', 'The rook on 3b and 1b are lit.', 'Slide the rook to 1b.'],
          solved: 'When the pawn drop is illegal, look for another piece to deliver the same mate.',
        },
      },
    },
    '4.4': {
      title: 'Play it out',
      idea: [
        { caption: 'In a real game, both kings matter before every move. The question is who is closer to being mated.',
          note: 'Your king on 8i. Opponent’s king on 1a.' },
        { caption: 'Show attacks lights the squares each side controls. Here your gold guards 2b. Most puzzles have a Show attacks switch beside the board.',
          note: 'Your gold on 2c guards 2b.' },
      ],
      exercises: {
        'ch4.game.gold': {
          prompt: 'Play this position against the CPU and win.',
          hints: ['Which king has fewer safe squares?', 'The opponent’s king and the square your gold guards are lit.', 'A mating move is shown.'],
          solved: 'You win. You played it through.',
        },
        'ch4.game.dragon': {
          prompt: 'Play this position against the CPU and win.',
          hints: ['Where can the dragon go to give check?', 'The dragon and the opponent’s king are lit.', 'A mating move is shown.'],
          solved: 'You win. You played it through.',
        },
        'ch4.game.rook': {
          prompt: 'Play this position against the CPU and win.',
          hints: ['Which square next to the king does your gold guard?', 'Your gold and the opponent’s king are lit.', 'A mating move is shown.'],
          solved: 'You win. You played it through.',
        },
        'ch4.game.trap': {
          prompt: 'Win this position. Watch your own king first.',
          hints: ['The opponent holds a gold. Where could it drop to mate you?', 'Your king and the square their gold would drop on are lit.', 'A defending move is shown.'],
          solved: 'You win. Before attacking, check what your opponent threatens.',
        },
      },
    },
  },
};
