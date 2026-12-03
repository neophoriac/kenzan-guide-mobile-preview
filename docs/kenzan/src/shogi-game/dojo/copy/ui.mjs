// Dojo copy · interface text.
// Authored text. Wire it in without rewording. Every Dojo-owned string the
// player reads comes from this file or the part-N files. Shared Shogi board
// labels are listed in copy/README.md and stay with the shared board.
// Functions are templates: call them with exactly the named values.
// Spelling: American English, matching the rest of the guide.

import { libraryArrowLegend } from './library/ui.mjs';

export default {
  path: {
    title: 'The Path', // visible heading of the Course's chapter menu
    tagline: 'Learn shogi from your first move to Kenzan’s challenges. Each chapter you clear raises your Path rank, a guide title separate from the game’s ranked ladder.',
    // The rank plate at the head of the Path. A rank rises one step per completed chapter, in any order:
    // 12-kyu with none cleared, 1-kyu after eleven, 1-dan after all twelve. A guide title only; never tied to the game.
    rank: {
      label: 'Your rank',
      name: ({ cleared }) => (cleared >= 12 ? '1-dan' : `${12 - cleared}-kyu`),
      // The name plate's vertical kanji (decorative; the name above is the accessible text).
      kanji: ({ cleared }) => (cleared >= 12 ? '初段' : `${['十二', '十一', '十', '九', '八', '七', '六', '五', '四', '三', '二', '一'][cleared]}級`),
      progress: ({ cleared }) => `${cleared} of 12 chapters cleared`,
      next: ({ rank }) => `Next rank: ${rank}`,
      top: 'You hold the top rank on the Path.',
    },
    start: 'Start lesson 1',
    resume: ({ skill }) => `Continue: ${skill}`,
    resumeSkipAhead: ({ n, total }) => `Resume Skip ahead (puzzle ${n} of ${total})`, // primary only when no lesson has progress
    finishSkipAhead: ({ n, total }) => `Finish Skip ahead (${n} of ${total})`, // secondary, beside Continue
    discardSkipAhead: 'Discard Skip ahead',
    skipAhead: 'Skip ahead',
    skipAheadNote: 'Already play shogi? Try up to ten quick puzzles. Lessons you show you know are marked Known.',
    review: ({ count }) => `Review (${count})`,
    reviewNote: 'Some lessons are due for a refresh. Review serves up to five puzzles at a time.',
    allComplete: 'Every lesson is complete, mastered or known. Review brings lessons back when they come due.',
    glossary: 'Glossary',
    chaptersLabel: 'Chapters',
    chapterNumber: ({ n }) => `Chapter ${n}`,
    chapterCount: ({ done, total }) => `${done} of ${total} complete`, // accessible name, visually hidden
    chapterCountShort: ({ done, total }) => `${done}/${total}`, // visible, aria-hidden
    chapterStart: 'Start chapter',
    chapterContinue: 'Continue chapter',
    chapterAgain: 'Practice again',
    status: { new: 'New', inProgress: 'Started', complete: 'Complete', mastered: 'Mastered', known: 'Known' },
    mastery: ({ count }) => `${count} of 3 clean solves`,
    // A lesson row's accessible name. mastery is path.mastery's text.
    lessonName: ({ title, status, mastery }) => `${title}, ${status}, ${mastery}`,
    masteryNote: 'A lesson is mastered after clean solves of three different practice puzzles.',
    extraProblems: ({ count }) => `Extra problems (${count})`,
    opponentLabel: 'Suggested next opponent',
    opponentNote: 'A next step to try in Kenzan, not a rating.',
    opponentAction: ({ name, rank }) => `Play ${name} · ${rank}`,
    sealLabel: ({ seal, reading }) => `Seal ${seal}, ${reading}`,
    progressRing: ({ done, total }) => `${done} of ${total} complete`,
  },

  glossaryDialog: {
    title: 'Shogi glossary',
    close: 'Close',
  },

  announce: {
    chapterComplete: ({ chapter, opponent }) => opponent
      ? `${chapter} complete. Suggested next opponent: ${opponent}.`
      : `${chapter} complete.`,
    placementComplete: ({ chapter }) => chapter
      ? `Skip ahead done. Lessons you know are marked Known. Start with ${chapter}.`
      : 'Skip ahead done. Lessons it covered are marked Known unless already mastered.',
    reviewComplete: 'Review done.',
    skipAheadDiscarded: 'Skip ahead discarded. No lessons were marked.',
  },

  lesson: {
    back: 'Path',
    backLabel: 'Back to The Path',
    phoneBackLabel: 'Back to The Path',
    regionLabel: 'Dojo lesson',
    chapterLine: ({ n, chapter }) => `Chapter ${n} · ${chapter}`,
    queueTitle: { review: 'Review', placement: 'Skip ahead', problems: 'Extra problems' },
    queueLine: ({ index, total }) => `Puzzle ${index} of ${total}`,
    stepsLabel: 'Lesson steps',
    step: { watch: 'Watch', try: 'Try', practice: ({ n }) => `${n}`, practiceGroup: 'Practice' },
    stepName: { watch: 'Watch the idea', try: 'Try it', practice: ({ n, total }) => `Practice ${n} of ${total}` },
    stepSolved: 'solved',
    stepWatched: 'watched', // the Watch segment's check, in place of stepSolved
    stepCurrent: 'current',
    // Tooltip on Hint and Show attacks, beside aria-keyshortcuts.
    shortcut: ({ key }) => `Shortcut: ${key}`,
    queueProgressLabel: 'Puzzle progress',
    showAttacks: 'Show attacks',
    showAttacksNote: 'Teal dots mark squares you attack. Red dots mark squares your opponent attacks.',
    previousFrame: 'Previous',
    nextFrame: 'Next',
    frameTally: ({ n, total }) => `${n} of ${total}`,
    tryIt: 'Try it',
    hint: ['Hint', 'Another hint', 'Show me'],
    takeBack: 'Take back',
    tryAgain: 'Try again', // after a failed reply or a wrong choice
    // startOver: after the learner resigns a game
    startOver: 'Start over',
    next: 'Next',
    nextSkill: 'Next lesson',
    resign: 'Resign',
    // Games only.
    opponent: {
      cpu: ({ level }) => `Opponent: CPU level ${level}`,
      // Chapter 12 games: the original Kenzan CPU with the named challenge or ranked opponent's preset.
      kenzan: ({ name }) => `Opponent: Kenzan CPU · ${name}`,
      // The original CPU could not run here, so the practice engine stands in at this level.
      fallback: ({ level }) => `Opponent: CPU level ${level} (Kenzan CPU unavailable here)`,
    },
    // Done. The visible heading is doneTitle; the lesson bar already names the
    // lesson. skillComplete is the announcement for the complete form.
    doneTitle: { complete: 'Lesson complete', incomplete: 'Not finished yet' },
    skillComplete: ({ skill }) => `${skill}: lesson complete.`,
    stepsLeft: ({ n }) => n === 1 ? '1 practice puzzle is still unsolved.' : `${n} practice puzzles are still unsolved.`,
    // On Done, when this lesson completed its chapter. The chapter seal sits
    // beside it, then the suggested opponent (path.opponent*) where one exists.
    chapterDone: ({ chapter }) => `Chapter complete: ${chapter}`,
    // Rank-up card over the board when a lesson completes a chapter. It stays until the player continues.
    rankUp: {
      heading: ({ rank }) => `Promoted to ${rank}`,
      body: ({ chapter }) => `You cleared ${chapter}.`,
      top: ({ chapter }) => `You cleared ${chapter} and reached 1-dan, the top rank on the Path.`,
      back: 'Back to The Path',
      nextChapter: ({ chapter }) => `Next chapter: ${chapter}`,
    },
    // Mastery card over the board. It stays until the player continues.
    masteryHeading: 'Mastered',
    // Shown in the mastery moment when practice puzzles in the lesson are still unsolved.
    masteryMore: ({ count }) => count === 1
      ? 'There’s still one more practice puzzle in this lesson.'
      : `There are still ${count} more practice puzzles in this lesson.`,
    continue: 'Continue',
    openUnsolved: 'Go to the first unsolved puzzle',
    mastered: ({ skill }) => `${skill} mastered: three clean solves.`,
    doneStamp: 'Mastered',
    // Done shows the three pips as graphics (aria-hidden) beside this text.
    masteryTally: ({ count }) => `${count} of 3 clean solves`,
    withoutHelpNote: 'A clean solve uses no hints, no wrong tries and no take-backs.', // hidden at 3 of 3
    skipPuzzle: 'Skip this puzzle',
    skipPuzzleNote: 'Skipping counts as a miss.',
    placementIntro: 'Solve what you can, or skip. Your answers decide which lessons are marked Known and where you start.',
    choicesLabel: 'Answers',
    choicesHeading: 'Your answer',
    choicesCue: 'Choose on the right →',
  },

  // Hints after the learner has moved in a multi-move puzzle. The exercise's
  // own three hints describe the starting position only. Games offer hints
  // only before their first move.
  hintLater: ['What does your next move need to do?', 'The piece to move next is lit.', 'The next move is shown.'],

  feedback: {
    thinking: 'Your opponent is thinking…',
    replyFailed: 'Something went wrong with your opponent’s reply. Try again.',
    tapProgress: ({ found, total }) => `${found} of ${total} found.`,
    tapMissDefault: 'Not that one. Read the instruction again.',
    parMet: 'You matched par.',
    parOver: ({ moves, par }) => `${moves} moves. Par is ${par}.`,
    coinUnreachable: 'That leaves a coin out of reach. Take back and try another route.',
    captureUnreachable: 'That leaves a target out of reach. Take back and try another route.',
    dropUsedUp: 'That used the piece you needed for the last target. Take back.',
    // A build puzzle's scripted reply to an accepted move (not an interrupt).
    buildReply: ({ move }) => `They play ${move}. Keep building.`,
    interruptPrompt: 'Answer the threat first.',
    interruptDefault: 'Your opponent made a threat. Answer it, then continue.',
    chooseDefault: 'Not quite. Recount, then try again.',
    chooseBetterCapture: 'The other capture gains more.',
    // The opponent's reply to a move that missed the goal. Use exactly one,
    // chosen from what the reply does (see the redesign brief §6.1).
    reply: {
      mate: ({ move }) => `They answer with ${move}. Checkmate.`,
      capture: ({ move, piece, square }) => `They answer with ${move}, taking your ${piece} on ${square}.`,
      check: ({ move, piece, square }) => `They answer with ${move}. Your king is in check from their ${piece} on ${square}.`,
      threat: ({ move, piece, square }) => `They answer with ${move}, attacking your ${piece} on ${square}.`,
      other: ({ move }) => `They answer with ${move}.`,
    },
    // Why the move missed. These restate the puzzle's goal: they never claim
    // more about the learner's move than "it did not reach this goal".
    // An exercise's own miss or missFor copy takes priority.
    goalMiss: {
      promote: 'This puzzle needs the pawn’s step into the zone, with the choice the instruction gives.',
      'drop-check': 'This puzzle needs a drop that gives check, made the way the instruction describes.',
      'answer-check': 'This puzzle needs a safe way out of check.',
      'answer-check.capture': 'This puzzle needs you to capture the checking piece.',
      'answer-check.king': 'This puzzle needs your king to step to a safe square.',
      'answer-check.block': 'This puzzle needs a block on a square your king protects.',
      mate: 'That doesn’t lead to checkmate in time. Look for a check that still mates within the move limit, whatever they play.',
      'win-material': 'That doesn’t win material here. Count what you take against what you can lose.',
      'save-piece': 'Your piece can still be taken for free. Move it out of reach, or protect it.',
      fork: 'This puzzle needs one move that attacks both pieces.',
      attack: 'This puzzle needs an attack on the target, made the way the instruction describes.',
      'piece-on': 'That doesn’t finish what this puzzle asks for. Take back and check the instruction again.',
      shape: 'That move isn’t part of this shape. Move the pieces that have faded targets, or clear their way.',
      'mate-threat': 'That doesn’t set up mate. Look for a move that isn’t check, after which you would have mate if they passed.',
      'forced-mate-threat': 'Look for a threat they can’t stop: after every reply, you still have mate.',
      'avoid-mate': 'This puzzle needs a move that stops their mate, in the way the instruction describes.',
      default: 'That doesn’t reach this puzzle’s goal. Take back and read the instruction again.',
    },
    game: {
      win: 'You win.',
      loss: 'They win. Win the game for this step to count.',
      draw: 'Draw. Win the game for this step to count.',
      resigned: 'You resigned. Win the game for this step to count.',
      cpuResigned: 'They resign. You win.',
    },
  },

  tally: {
    coins: ({ found, total, par }) => `Coins ${found} / ${total} · Par ${par}`,
    captures: ({ found, total, par }) => `Captures ${found} / ${total} · Par ${par}`,
    parNote: 'Par is the fewest moves that can finish this puzzle.',
    squares: ({ found, total }) => `Squares ${found} / ${total}`,
    // Counts down the moves left in a mate problem, so it never contradicts the prompt's "Mate in N".
    mate: ({ moves }) => (moves === 1 ? '1 move left' : `${moves} moves left`),
    build: ({ used, total }) => `Move ${used} of ${total}`,
  },

  board: {
    gridLabel: 'Dojo board, your pieces at the bottom',
    gridLabelWhite: 'Dojo board, you play White from the bottom',
    opponentHand: 'Opponent’s hand',
    yourHand: 'Your hand',
    emptyHand: 'No pieces',
    phoneHand: { opponent: 'CPU', player: 'You', empty: 'No pieces in hand' },
    notesTitle: 'Board in words',
    keys: 'Arrow keys move between squares. Enter selects. A shows attacks and H gives a hint in puzzles. At a step with answers, A and B pick an answer instead. Escape cancels a selection.',
    sourceDefault: 'Diagram source',
    legendTitle: 'What the marks mean',
    legend: {
      arrow: libraryArrowLegend.move.text,
      threat: 'Dashed arrow: your opponent’s move, threat or attack',
      reply: libraryArrowLegend.reply.text,
      ring: 'Ring: a square that matters',
      cross: 'Cross: not here',
      dot: 'Dot: a square a piece can reach',
      ghost: 'Faded piece: where a piece is headed',
      coin: 'Coin: collect it',
      target: 'Target ring: capture this piece',
      badge: 'Badge: attackers · defenders',
      tint: 'Red dot: your opponent attacks this square',
      yourAttack: 'Teal dot: you attack this square',
    },
    // A square's accessible name. marks is the joined list of the square's
    // board.squareMarks labels, in drawing order, separated by "; ". Drop
    // duplicate labels.
    squareMark: ({ square, contents, marks }) => `${square}, ${contents}, ${marks}`,
    // Mark labels inside a square's accessible name. The name already gives
    // the square, so these leave it out. Board in words uses the marks group
    // below, which names squares.
    squareMarks: {
      ring: 'key square',
      cross: 'not here',
      dot: 'reachable',
      arrow: ({ move }) => `move: ${move}`,
      threat: ({ move }) => `their move: ${move}`,
      reply: ({ move }) => `their reply: ${move}`,
      opponentMove: ({ move }) => `their move: ${move}`,
      attackLine: ({ piece, from }) => `attacked by their ${piece} on ${from}`,
      badge: ({ attackers, defenders }) => `${attackers} attacking, ${defenders} defending`,
      ghost: ({ piece }) => `target for your ${piece}`,
      coin: 'coin',
      target: 'capture target',
      found: 'found',
      wrongTap: 'not this one',
      outOfReach: 'out of reach',
      focus: 'look here',
      hintMove: ({ move }) => `hint: ${move}`,
      hintAnswer: 'answer',
      replyCapture: 'they captured here',
      replyCheck: 'checking piece',
      replyThreat: 'under attack',
    },
    attackSummary: ({ they, you }) => `Show attacks is on: they attack ${they} squares, you attack ${you}.`,
  },

  // Board in words: one line per mark. {move} is the human move label from
  // moveLabel(), never raw USI.
  marks: {
    ring: ({ square }) => `Key square: ${square}`,
    cross: ({ square }) => `Not here: ${square}`,
    dot: ({ square }) => `Reachable: ${square}`,
    arrow: ({ move }) => `Move: ${move}`,
    threat: ({ move }) => `Their move: ${move}`,
    reply: ({ move }) => `Their reply: ${move}`,
    opponentMove: ({ move }) => `Their move: ${move}`,
    attackLine: ({ piece, from, to }) => `Attack: their ${piece} on ${from} attacks ${to}`,
    badge: ({ square, attackers, defenders }) => `${square}: ${attackers} attacking, ${defenders} defending`,
    ghost: ({ piece, square }) => `Target: ${piece} on ${square}`,
    coin: ({ square }) => `Coin on ${square}`,
    target: ({ piece, square }) => `Capture target: ${piece} on ${square}`,
    found: ({ square }) => `Found: ${square}`,
    wrongTap: ({ square }) => `Not this one: ${square}`,
    outOfReach: ({ square }) => `Out of reach: ${square}`,
    focus: ({ squares }) => `Look here: ${squares}`,
    hintMove: ({ move }) => `Hint: ${move}`,
    hintAnswer: ({ square }) => `Answer: ${square}`,
    handFocus: ({ piece }) => `Hint: your ${piece} in hand`,
    replyCapture: ({ square }) => `They captured on ${square}`,
    replyCheck: ({ square }) => `Checking piece on ${square}`,
    replyThreat: ({ square }) => `Under attack: ${square}`,
  },

  // Fallbacks only. Every exercise in part-N has its own three hints.
  hintFallback: ['What does the instruction ask for?', 'Look at the lit squares.', 'Here is one way.'],

  // Generated drills (generators.mjs) and review variants.
  generated: {
    tapPrompt: ({ square }) => `Tap ${square}.`,
    tapHints: ['Find the file number first, then the rank letter.', 'The file and the rank are lit.', 'Tap the ringed square.'],
    tapSolved: ({ square }) => `File ${square[0]}, rank ${square[1]}.`,
    collectPrompt: 'Collect both coins.',
    collectHints: ['Which coin can the piece reach first?', 'The piece and its first coin are lit.', 'The first move is shown.'],
    collectSolved: 'Both coins collected.',
    variantNote: 'Same idea, new position.',
  },

  glossary: [
    ['Black and White', 'The two sides. In a standard game Black moves first, though some Kenzan challenges start with White. In most lessons you play Black from the bottom of the board.'],
    ['File', 'A column of squares, numbered 1 to 9 from Black’s right.'],
    ['Rank', 'A row of squares, lettered a to i from White’s side.'],
    ['Capture', 'Moving onto an opponent’s piece. In standard rules it goes into your hand.'],
    ['Hand', 'In standard rules, the pieces you have captured and can drop back onto the board.'],
    ['Drop', 'Placing a piece from your hand on an empty square, instead of moving. A few rules limit where.'],
    ['Promotion zone', 'The three ranks farthest from you.'],
    ['Promote', 'Turn a pawn, lance, knight, silver, rook or bishop over when its move starts or ends in the promotion zone. Usually optional, but required when the unpromoted piece could never move again. Dropped pieces arrive unpromoted.'],
    ['Tokin', 'A promoted pawn. It moves like a gold.'],
    ['Dragon', 'A promoted rook. It adds a one-square diagonal step.'],
    ['Horse', 'A promoted bishop. It adds a one-square straight step.'],
    ['Check', 'An attack on the king. It must be answered at once.'],
    ['Checkmate', 'Check with no answer. It wins the game.'],
    ['Uchifuzume', 'The rule against giving checkmate with a pawn drop.'],
    ['Nifu', 'The rule against two unpromoted pawns of yours on one file.'],
    ['Loose piece', 'A piece with no defender.'],
    ['Exchange', 'A series of captures and recaptures on one square.'],
    ['Fork', 'One move that attacks two pieces at once.'],
    ['Pin', 'A piece that cannot step off its line without exposing its king.'],
    ['Skewer', 'An attack that forces a piece aside to win the one behind it.'],
    ['Striking pawn', 'A pawn dropped straight in front of an enemy piece to attack it (tataki no fu).'],
    ['Dangling pawn', 'A pawn dropped where its next step can promote, usually just short of the zone (tarefu).'],
    ['Static Rook', 'Openings where the rook stays on its starting file.'],
    ['Ranging Rook', 'Openings where the rook moves across to another file.'],
    ['Climbing Silver', 'A Static Rook attack that sends the silver up the rook’s file (bōgin).'],
    ['Fourth-File Rook', 'Ranging Rook with Black’s rook on file 6, the fourth from Black’s left (shikenbisha).'],
    ['Castle', 'A shelter of guards around the king, such as Mino, Boat or Yagura.'],
    ['Edge attack', 'An attack on file 1 or 9, beside the enemy castle (hashi-zeme).'],
    ['Head', 'The square straight in front of a piece, as its owner sees it.'],
    ['Quiet move', 'A move that doesn’t give check. It may still capture.'],
    ['Threat of mate', 'A quiet move, one that doesn’t give check, that sets up mate for your next turn (tsumero).'],
    ['Unstoppable threat', 'A threat of mate that no defense can stop (hisshi).'],
    ['Mate problem', 'A puzzle where every move you make is check, ending in mate (tsume shogi).'],
    ['Par', 'The fewest moves that can finish a coin or capture puzzle.'],
    ['Clean solve', 'A solve with no hints, no wrong tries and no take-backs.'],
    ['Complete', 'A lesson with every practice puzzle solved, with or without help.'],
    ['Mastered', 'A lesson with clean solves of three different practice puzzles.'],
    ['Known', 'A lesson marked as already known by Skip ahead.'],
  ],

  about: {
    title: 'Dojo',
    body: 'Dojo teaches shogi from your first move. Each lesson shows an idea on the board, then lets you try it and practice it in a few puzzles. When a puzzle has more than one good answer, any of them counts. In puzzles with an opponent, a wrong move usually gets a reply, so you can see what it allows. Take back lets you try again. Chapters 4 to 11 each suggest a Kenzan opponent to play once you finish them.',
  },
};
