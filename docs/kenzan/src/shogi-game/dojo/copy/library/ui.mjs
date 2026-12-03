// Library copy · Interface, templates, plans, tactics and the opponent guide.
// Authored by the designer. Wire it in without rewording. Schema and keys: ./README.md.
// Data such as plan steps, tactic tags and route ids comes from the approved manifest (design §5–§7);
// this file holds only the words, keyed by those ids.

export const libraryHintTier = (n) => `Hint ${n} of 3`;
export const librarySquareToken = square => `Highlight ${square} on the board`;
export const libraryArrowLegend = {
  move: { name: 'Move', text: 'Your move, or the move a hint shows.' },
  reply: { name: 'Reply', text: 'The move just played against you.' },
  threat: { name: 'Threat', text: 'A move your opponent is threatening, shown with a dashed edge.' },
};

export const libraryAreaCopy = {
  areaSwitch: 'Dojo area',
  course: 'Course',
  library: 'Library',
};
export const libraryCrossAreaCopy = {
  courseBasics: 'Course basics',
  inLibrary: 'In the Library',
  openInCourse: (skill) => `Open “${skill}” in the Course`,
  openInLibrary: (lesson) => `Open “${lesson}” in the Library`,
};
export const libraryLoadCopy = {
  loading: 'Loading the Library…',
  failed: 'The Library couldn’t load.',
  retry: 'Retry',
  outdated: 'The guide was updated after this page opened. Reload the page to open the Library.',
  reload: 'Reload page',
  lessonMissing: 'This lesson isn’t available in this version of the Library.',
};

// Keep the full copy out of bundles that only import the shell labels above.
export default /* @__PURE__ */ (() => ({
  // ── Library home (§3) ────────────────────────────────────────────────
  home: {
    ...libraryAreaCopy,
    heading: 'Library',
    lead: 'Every lesson, open to browse. Follow a plan, pick a topic, or practice one idea.',
    continue: (lesson) => `Continue: ${lesson}`,
    search: {
      label: 'Find a lesson',
      placeholder: 'Opening, castle, tactic or player',
      clear: 'Clear search',
      results: (n) => (n === 1 ? '1 lesson' : `${n} lessons`),
      empty: (query) => `No lessons match “${query}”.`,
      emptyLink: 'Browse the topics',
    },
    groups: {
      plans: 'Plans',
      topics: 'Topics',
      tactics: 'Practice a tactic',
      opponents: 'Prepare for an opponent',
    },
    topics: {
      pieces: { name: 'Pieces', blurb: 'How each piece moves, and one trick for each.' },
      openings: { name: 'Openings', blurb: 'The first moves of the main strategies, from published studies and teaching examples.' },
      castles: { name: 'Castles', blurb: 'Where to shelter your king, and how to build it in time.' },
      middle: { name: 'Middle game', blurb: 'Tactics and plans once the pieces meet, including professional games.' },
      endgame: { name: 'Endgame', blurb: 'Mating patterns, defenses and races to the king.' },
      classics: { name: 'Classic mate problems', blurb: 'Edo-period tsume from Shōgi Zukō and Shōgi Mujō. Every move you make must be check.' },
      kenzan: { name: 'Kenzan games', blurb: 'Recorded wins against Kenzan’s opponents and challenges.' },
      ladder: { name: 'Ranked opponents', blurb: 'Recorded wins against all 31 ranked opponents, from the first move to the finish.' },
    },
  },

  // ── Lesson rows, badges and statuses (§3, §9) ─────────────────────────
  row: {
    type: {
      game: (year) => (year ? `Game · ${year}` : 'Game'),
      analysis: 'Analysis',
      kenzan: 'Kenzan game',
      teaching: 'Teaching example',
      problem: 'Mate problem',
    },
    typeHelp: {
      game: 'A recorded professional game.',
      analysis: 'A published analysis of a position.',
      kenzan: 'A recorded game against Kenzan’s CPU.',
      teaching: 'A position built for teaching around a published idea.',
      problem: 'A composed mate problem from a published collection.',
    },
    outcome: {
      checkmate: 'Checkmate',
      resignation: 'Resignation',
      cutoff: 'Cutoff',
      better: 'Better position',
    },
    // Short definitions for the outcome badges, shown where a player first meets them.
    outcomeHelp: {
      checkmate: 'The line ends in checkmate.',
      resignation: 'The line ends when one player resigns.',
      cutoff: 'The line stops before the game is decided.',
      better: 'The line ends with one side better, as the published analysis judges it.',
    },
    proof: 'Proof',
    proofHelp: 'Every legal reply at this position was checked.',
    lines: (n) => (n === 1 ? '1 line' : `${n} lines`),
    status: {
      explored: 'Explored',
      played: 'Played',
      started: 'Started',
      new: 'New',
    },
    statusHelp: {
      explored: 'You’ve played every line.',
      played: 'You’ve played the main line.',
      started: 'You’ve opened this lesson.',
      new: 'Not opened yet.',
    },
    // A card that opens one line, such as a ladder route.
    rowStatusHelp: {
      played: 'You’ve played this line.',
      started: 'You’ve opened this line.',
      new: 'Not opened yet.',
    },
    label: ({ title, type, outcome, lines, status }) => `${title}. ${type}, ${outcome}. ${lines}. ${status}.`,
  },

  // ── A lesson (§4.1) ────────────────────────────────────────────────────
  lesson: {
    back: 'Back',
    backToLibrary: 'Back to the Library',
    stepper: {
      label: 'Lines',
      main: 'Main',
      game: 'Game',
      more: (n) => `More (${n})`,
      segment: ({ name, type, outcome }) => `${name}. ${type}, ${outcome}.`,
    },
    card: {
      goal: 'Goal',
      about: 'About',
      why: 'Why it matters',
      watch: 'What to watch',
      orientation: 'Orientation',
      side: { b: 'You play Black.', w: 'You play White.' },
      // Orientation's record line, from the lesson's `record` field.
      record: ({ black, white, event }) => `Black: ${black}. White: ${white}. ${event}.`,
      startsAt: (n) => `Starts at move ${n}.`,
      fromFirst: 'From the first move',
      sources: 'Sources',
      sourceKind: {
        game: 'Game record',
        analysis: 'Published analysis',
        idea: 'Idea source',
        problem: 'Problem collection',
        ledger: 'Kenzan route record',
        receipt: 'Recorded Kenzan game',
      },
      evidence: {
        'native-search': 'Played against the game’s own CPU search',
        'recorded-replay': 'Recorded line, confirmed by replay',
        'original-replay': 'Won against the game’s own CPU, confirmed by a second replay',
      },
      lineType: ({ type, outcome }) => `This line: ${type}, ${outcome}.`,
      // Source span in the record, shown for Game, Analysis and Kenzan lines (plies count as moves).
      span: ({ from, to }) => (from === to ? `Move ${from}` : `Moves ${from}–${to}`),
      // Kenzan route record: `first` is the side to move at the challenge start ('b' you, 'w' the CPU).
      ledgerTitle: ({ challenge, first, game }) => `${challenge}, ${first === 'w' ? 'CPU moves first' : 'you move first'}, recorded game ${game}`,
      receiptTitle: ({ opponent = 'Nukesaku', first } = {}) => `Ranked match against ${opponent}${first === 'w' ? ', CPU moves first' : first === 'b' ? ', you move first' : ''}`,
    },
    // Accessible piece names on Library boards. `piece` is the shared lower-case piece name.
    board: {
      pieceName: ({ mine, side, piece }) => (mine ? `Your ${piece}` : `${side === 'b' ? 'Black’s' : 'White’s'} ${piece}`),
    },
    modes: {
      label: 'Lesson mode',
      play: 'Play',
      watch: 'Watch',
    },
    watch: {
      previous: 'Previous move',
      next: 'Next move',
      position: (n, total) => `Move ${n} of ${total}`,
      start: 'Start position',
    },
    yourTurn: 'Your move.',
    theirTurn: 'White is replying…',
    theirTurnBlack: 'Black is replying…',
  },

  // ── Hints (README tiers) ────────────────────────────────────────────────
  hint: {
    button: 'Hint',
    tier: libraryHintTier,
    hintLit: ({ piece, from, to }) => (from
      ? `Your ${piece} on ${from} is the piece to move. Its square and the target are lit.`
      : `Drop a ${piece} from your hand. The target square is lit.`),
    hintShown: 'The arrow shows the move. Play it, or find it on the board yourself.',
    playIt: 'Play it',
  },

  // ── What happens to a learner’s move (§4.3) ────────────────────────────
  dispatch: {
    alsoWorks: 'Also works',
    takeBack: 'Take back',
    notGame: 'Not the game move.',
    notLine: 'Not this line’s move.',
    notExample: 'Not the move this example teaches. Try Hint if you’re stuck.',
    notProblem: 'Not this problem’s solution. Every move must be check. Try Hint if you’re stuck.',
    punishLead: 'Here’s what that move allows.',
    punishBadge: 'Not part of the line',
    punishDone: 'Take back to return to the decision.',
  },

  // ── Try from here (§4.3) ────────────────────────────────────────────────
  // ── A game against a ranked opponent (Prepare for an opponent) ────────
  ladder: {
    gameBanner: ({ name }) => `Game against ${name} · original CPU`,
    gameBannerStandIn: ({ name }) => `Game against ${name} · practice engine standing in`,
    leave: 'Leave the game',
    playAgain: 'Play again',
    thinking: ({ name }) => `${name} is thinking…`,
    standInThinking: 'The practice engine is thinking…',
    phase: { opening: 'Opening', midgame: 'Middle game', endgame: 'Finish' },
    onRoute: ({ phase, goal }) => `On the route · ${phase}. ${goal}`,
    offRoute: ({ name, move, phase, goal }) => `${name} left the route on move ${move}. Play the plan, not the moves. ${phase}: ${goal}`,
    offRouteYou: ({ move, phase, goal }) => `You left the route on move ${move}. Play the plan, not the moves. ${phase}: ${goal}`,
    won: ({ name, reason, standIn }) => (reason === 'checkmate'
      ? (standIn ? 'Checkmate. You won against the practice engine.' : `Checkmate. You beat ${name}.`)
      : reason === 'no-legal-move' ? 'The opponent has no legal move. You win.'
      : reason === 'move-limit' ? 'The game reached the 500-move limit, which counts as your win.'
      : standIn ? 'The practice engine gives up. You win.' : `${name} concedes. You win.`),
    drawn: 'The game is drawn.',
    lost: ({ name, standIn }) => `${standIn ? 'The practice engine' : name} wins this one. Rehearse the route again, then try another game.`,
    standIn: ({ name }) => `The practice engine is now playing for ${name}, because the original CPU couldn’t reply in this browser.`,
    standInName: 'The practice engine',
    standInNoCredit: 'The practice engine played part of this game, so it doesn’t count as beating the opponent.',
  },

  tryHere: {
    button: 'Try from here',
    banner: 'Engine replies; not part of the lesson',
    unavailable: 'Try from here isn’t available for this challenge’s rules.',
    thinking: 'Thinking…',
    failed: 'The engine couldn’t find a reply.',
    tryAgain: 'Try again',
    leave: 'Back to the lesson',
  },

  // ── Tools and the arrow legend (§4.1, §10) ─────────────────────────────
  tools: {
    moves: 'Moves',
    reviewMoves: 'Review moves played',
    movesLabel: 'Moves in this line',
    legend: 'Legend',
    squareToken: librarySquareToken,
  },
  legend: libraryArrowLegend,

  // ── Finishing a line (§4.4) ─────────────────────────────────────────────
  done: {
    heading: 'Line finished',
    // A line opened from a tactic link: Watch from that move, which earns no credit (§4.5).
    excerptNote: 'You opened this from a tactic, so it doesn’t count toward the lesson’s progress.',
    startFull: 'Start full lesson',
    otherReplies: 'Other replies to try',
    reply: (label) => label,
    nextLine: (name) => `Next line: ${name}`,
    nextInPlan: (lesson) => `Next in plan: ${lesson}`,
    returnToPlan: 'Return to plan',
    returnToOpponent: (name) => `Back to ${name}`,
    related: 'Related',
    relatedKind: {
      sameStart: (n) => `Starts the same way (first ${n} moves)`,
      continues: 'Continues this position',
      sameIdea: 'Same idea',
    },
    again: 'Play this line again',
    backToLibrary: 'Back to the Library',
  },

  // ── Course ↔ Library (§8) ──────────────────────────────────────────────
  crossArea: libraryCrossAreaCopy,

  // ── Loading and errors ──────────────────────────────────────────────────
  states: libraryLoadCopy,

  // ── Plans (§5) ──────────────────────────────────────────────────────────
  plan: {
    start: 'Start plan',
    continue: 'Continue plan',
    progress: (done, total) => `${done} of ${total} steps`,
    optional: 'Optional',
    optionalHelp: 'Optional steps never block the plan.',
    stepDone: 'Played',
    complete: 'Plan complete',
  },
  plans: {
    'beat-nukesaku': {
      name: 'Beat Nukesaku',
      blurb: 'Trade a pawn safely, build a Boat castle, then replay a ranked win against Kenzan’s Nukesaku.',
      bridges: {
        'O2>F1': 'Trading the rook pawn frees your rook. Next, build the Boat castle your king uses while the rook attacks.',
        'F1>M23': 'Next is a recorded win against Nukesaku with the Boat castle. It declines the trade on 2d, trades safely on 3f instead and reuses the captured pawn.',
        'O2>M4': 'The pawn you win in a trade goes into your hand. The next lesson shows what one pawn can do.',
        'M4>M23': 'In the recorded win, a dropped pawn promotes on 3c and starts the final attack.',
      },
    },
    'central-rook': {
      name: 'Central Rook with Half Mino',
      blurb: 'Put your rook in the center, shelter your king on the right, and turn small gains into a mate.',
      bridges: {
        'O11>O3': 'The next lesson’s first 13 moves walk the king to 2h with a silver beside it: the Half Mino you can use with Central Rook. Its last gold move needs 5h, which a central rook holds.',
        'O3>M4': 'With the king safe, small gains count. Next, turn a spare pawn into a tokin.',
        'M4>E16': 'A tokin near the enemy king can finish the game. Next, use one to set a mate that can’t be stopped.',
      },
    },
    'rook-invasions': {
      name: 'Rook invasions',
      blurb: 'Stop an enemy rook that has reached your camp.',
      bridges: {
        'M14>E14': 'You’ve blocked an invading rook with a rook drop. Next, block one while checking back.',
      },
    },
    'third-file': {
      name: 'Hold file 3',
      blurb: 'When both rooks swing, defend the file that points at your king.',
      bridges: {
        'O13>F13': 'The opening meets early pressure on file 3. Next, build a Yagura on the right that holds that file.',
      },
    },
    'switch-wings': {
      name: 'Switch wings against a corner castle',
      blurb: 'Learn Third-File Rook, then watch a professional bring the rook across to attack a corner king.',
      bridges: {
        'O10>H5': 'The opening puts the rook on file 7. Next, a professional brings that rook back across to attack a corner castle.',
      },
    },
    'bishop-in-hand': {
      name: 'A bishop in hand',
      blurb: 'Trade bishops early, then use the bishop in hand to check and win material.',
      bridges: {
        'O5>M16': 'Trading bishops early leaves each side with one in hand. Next, use a bishop in hand to check and win a silver.',
        'M16>H3': 'Next is a title game where a bishop drop with check wins material.',
      },
    },
    'anaguma-edge': {
      name: 'Anaguma and the edge attack',
      blurb: 'Bury your king in the corner, then learn to attack along the edge.',
      bridges: {
        'F1>F3': 'Next, start from the same Boat castle and dig the king into the corner.',
        'F3>M11': 'An Anaguma king lives on the edge, and so does the fight. Next, open the edge file for a lance.',
        'M11>E4': 'The next lesson finishes on the edge: a lance check drives the king, then a gold drop mates.',
      },
    },
    yagura: {
      name: 'Yagura: build it, repair it',
      blurb: 'Build the Yagura castle, study a Climbing Silver attack, then defend.',
      bridges: {
        'O6>F2': 'The opening sets up Yagura. Next, walk the king into Gold Yagura.',
        'F2>O4': 'Next is Climbing Silver, a silver-led attack up a rook file. It’s a separate study, not a continuation of the castle you just built.',
        'O4>M15': 'Next, trap an advancing silver, the kind of piece that leads such an attack.',
        'O6>H4': 'In the next lesson, Fujii defends a Yagura game with a silver dropped from hand.',
      },
    },
    'mino-crown': {
      name: 'Mino and Silver Crown',
      blurb: 'Build Mino with a ranging rook, then raise it into Silver Crown.',
      bridges: {
        'O10>O3': 'Next, build Mino with the rook on file 6 instead of file 7.',
        'O3>F7': 'Next, build the same Mino defenders around the king, then raise them into Silver Crown.',
      },
    },
    knight: {
      name: 'The knight’s jump',
      blurb: 'From how a knight moves to a fork and a check that can’t be blocked.',
      bridges: {
        'P3>M7': 'You’ve seen how a knight jumps. Next, use that jump to fork the king and a rook.',
        'M7>E8': 'Next, finish a mate with a knight check that nothing can block.',
      },
    },
    'double-wing': {
      name: 'Double Wing Attack and Central House',
      blurb: 'Attack with Climbing Silver, and keep your king in the center while you do.',
      bridges: {
        'O18>F12': 'These two lessons share their first six moves. The first attacks with Climbing Silver; the next keeps the king in the Central House.',
      },
    },
  },

  // ── Practice a tactic (§6) ──────────────────────────────────────────────
  tactic: {
    groups: {
      quick: 'Quick practice',
      worked: 'Worked examples',
      games: 'From games and analysis',
    },
    quickHelp: 'Short Course exercises that teach the move itself.',
    background: (skill) => `Background: ${skill}`,
    backgroundHelp: 'This Course lesson teaches a skill the tactic builds on, not the tactic itself.',
    related: 'Related',
    relatedHelp: 'These moves share part of the idea.',
    courseOnly: 'Course practice only',
    openAt: (n) => `Watch move ${n}`,
    noCredit: 'Opening a lesson from here doesn’t count toward its progress.',
  },
  tactics: {
    fork: {
      name: 'Fork',
      blurb: 'One piece attacks two targets at once.',
      tags: {
        'H2:main@5': 'The bishop drop on 1e attacks the golds on 3c and 4h.',
        'P1:main@1': 'The silver drop on 4b attacks the rook on 5c and the gold on 3c.',
        'P3:main@1': 'The knight jumps to 4e and attacks the gold on 5c and the silver on 3c.',
        'P4:main@1': 'The rook drop on 4e attacks the gold on 4c and the silver on 6e.',
        'P4:ex-1@1': 'The bishop drop on 4d attacks the rook on 2b and the gold on 6b.',
        'M2:main@1': 'The silver drop on 4d attacks the rook on 3e and the gold on 5e. White can answer by letting them guard each other.',
      },
    },
    'defend-fork': {
      name: 'Defending against a fork',
      blurb: 'Cover the squares a fork would come from.',
      tags: {
        'M17:main@1': 'The silver drop on 5f covers both squares the knight can jump to.',
      },
    },
    'pin-skewer': {
      name: 'Pin and skewer',
      blurb: 'Attack along a line through one piece to another behind it.',
      tags: {
        'H2:main@5': 'The bishop drop on 1e pins the gold on 3c to the king on 5a.',
        'H3:main@1': 'The bishop drop on 6i checks the king on 5h, with the pawn on 3f behind it on the same diagonal.',
        'M5:main@1': 'The lance drop on 6g checks the king, with the rook behind it on the file.',
        'M8:main@1': 'Your silver takes the bishop because the silver on 5c is pinned to its king.',
      },
    },
    'striking-pawn': {
      name: 'Striking pawn',
      blurb: 'A pawn that hits a piece and makes it move.',
      tags: {
        'M23:main@25': 'The pawn drop on 3d attacks the knight on 3c, with your rook behind it.',
        'H2:main@1': 'The pawn drop on 2b attacks the knight on 2a and invites the gold to leave its post.',
        'M1:main@1': 'The pawn drop on 5d attacks the gold on 5c.',
      },
    },
    'dangling-pawn': {
      name: 'Dangling pawn',
      blurb: 'A pawn dropped one step short of promotion.',
      tags: {
        'M13:main@9': 'The pawn drop on 7d can push to 7c and promote.',
        'M4:main@1': 'The pawn drop on 6d can step to 6c and promote, with your bishop guarding 6c.',
      },
    },
    'sacrifice-line': {
      name: 'Sacrifice to open a line',
      blurb: 'Give up a piece so a long-range piece gets through.',
      tags: {
        'E20:main@1': 'The silver drop on 3c starts trades that pull the gold off rank b, and the rook drop on 5b checks along it.',
        'M16:main@1': 'The silver push to 4e offers a trade. If White’s silver takes, it lands on a diagonal your bishop can use.',
        'E10:main@1': 'The lance moves with check and clears rank b for your rook.',
      },
    },
    'drawing-defender': {
      name: 'Drawing a defender away',
      blurb: 'Pull a defender off the square it guards.',
      tags: {
        'H2:ex-1@2': 'The gold takes the pawn on 2b and stops guarding 3a.',
        'M23:main@29': 'The pawn promotes on 3c with check. White’s silver and then its gold take on 3c, and your rook wins the gold at move 35.',
        'M1:main@2': 'The gold takes the pawn and leaves the bishop on 6c undefended.',
      },
    },
    'promotion-threat': {
      name: 'Promotion threat',
      blurb: 'Make the opponent answer a piece about to promote.',
      tags: {
        'H2:main@1': 'The pawn drop on 2b promotes on 2a at move 11.',
        'M23:main@25': 'The pawn drop on 3d attacks the knight on 3c, and the pawn later promotes on 3c at move 29.',
        'K6b:main@78': 'The pawn promotes on the board, the only way to make a stronger piece in Challenge 4.',
      },
    },
    'defend-drop': {
      name: 'Defend with a drop',
      blurb: 'Use a piece from your hand to block or guard.',
      tags: {
        'H4:main@1': 'The silver drop on 3a guards the gold on 2b before anything is taken.',
        'M21:main@3': 'The rook drop on 5a blocks a check and attacks the checking rook.',
        'K2:main#route-1-2@4': 'The rook drop on 5h blocks a check and gives check back.',
        'M6:main@1': 'The pawn drop on 6i blocks a check on a square your gold guards.',
        'M14:main@1': 'The rook drop on 6i blocks a rook attacking your back rank.',
        'E2:main@1': 'The silver drop on 8h blocks a check where your gold can take back.',
        'E14:main@1': 'The rook drop on 5h blocks a check and checks back.',
      },
    },
    'checks-time': {
      name: 'Checks to gain time',
      blurb: 'A check must be answered, so checks buy time.',
      tags: {
        'E18:main@1': 'Moves 1, 3 and 5 all give check. The bishop drop at move 5 also covers 1f, the square White needed.',
        'K2:main#route-1-2@4': 'The rook drop on 5h answers a check with a check.',
      },
    },
    'king-escape': {
      name: 'King escape',
      blurb: 'Find the square where the king is safe.',
      tags: {
        'E12:main@1': 'The king steps to 6i, out of check and next to the unprotected rook.',
        'H7:main@1': 'The king steps to 2b, out of the horse’s check.',
        'K2:main@2': 'The king steps to 6h, off the back rank the rook attacks.',
        'E13:main@3': 'The king steps to 9g, its only escape from the gold’s check.',
      },
    },
    'threat-mate': {
      name: 'Threat of mate',
      blurb: 'A quiet move that threatens mate next move.',
      tags: {
        'K1:main@21': 'The quiet gold move to 7i threatens mate. Only one White move stops it.',
        'E3:main@1': 'The silver move to 4c threatens a gold drop mate on 5b.',
      },
    },
    'defend-threat': {
      name: 'Defending against a threat',
      blurb: 'Remove the piece that makes the threat work.',
      tags: {
        'E6:main@1': 'The rook takes the silver that would have protected a mating gold drop on 5h.',
      },
    },
    unstoppable: {
      name: 'Unstoppable mate (Hisshi)',
      blurb: 'A threat of mate that no reply stops.',
      tags: {
        'K1:main@25': 'The quiet silver move to 8g leaves mate after every White reply.',
        'E16:main@1': 'The quiet rook drop on 5b leaves mate after every legal reply.',
      },
    },
    'edge-attack': {
      name: 'Edge attack',
      blurb: 'Attack along the board’s edge files.',
      tags: {
        'M11:main@1': 'The edge pawn push to 9e offers a trade that opens the file for your lance, with your knight covering 9e.',
        'K5b:main@3': 'The rook drop on 1a attacks from the far edge.',
        'K4:main@107': 'The pawn push on file 9 gives mate on the edge.',
      },
    },
    'open-file': {
      name: 'Opening a file',
      blurb: 'Clear a file so your rook or lance can use it.',
      tags: {
        'H6:main@1': 'The pawn push to 7e offers a trade. When Black’s pawn takes, your rook recaptures on 7e and file 7 is open.',
        'O2:main@5': 'The pawn push to 2d offers a trade. When White’s pawn takes, your rook recaptures on 2d and file 2 is open.',
      },
    },
    'switch-wings': {
      name: 'Switching wings',
      blurb: 'Bring a piece across the board to the other side.',
      tags: {
        'H5:main@1': 'The rook slides from 7i to 2i along the cleared back rank.',
        'F6:main#r28-9c9d-1ptmn80@37': 'The rook slides from 2i to 8i along the back rank to defend the other wing.',
      },
    },
    discovered: {
      name: 'Discovered check',
      blurb: 'Move one piece to uncover a check by another.',
      tags: {
        'M3:main@1': 'The silver move uncovers the bishop’s check and attacks the rook.',
      },
    },
    trap: {
      name: 'Trap a piece',
      blurb: 'Take away every safe square a piece has.',
      tags: {
        'M15:main@5': 'The pawn drop on 6f leaves the silver no safe square.',
      },
    },
    joining: {
      name: 'Joining pawn (Tsugifu)',
      blurb: 'Drop pawns one after another to pull a defender forward.',
      tags: {
        'M9:main@3': 'The pawn drops in front of White’s pawn again. If it takes, it’s drawn further forward.',
      },
    },
    'held-back': {
      name: 'Held-back pawn (Hikae no fu)',
      blurb: 'Drop a pawn one square back so it can take what arrives.',
      tags: {
        'M12:main@1': 'The pawn drop on 8h waits one square back to take the promoting pawn.',
      },
    },
    focal: {
      name: 'Focal pawn (Shōten no fu)',
      blurb: 'Drop a pawn where several defenders meet.',
      tags: {
        'M10:main@1': 'The pawn drop on 3c can be taken by the rook, the bishop or the knight, and each capture loosens something.',
      },
    },
  },

  // ── Prepare for an opponent (§7) ───────────────────────────────────────
  opponent: {
    studyFirst: 'Study first',
    labels: {
      seen: 'Seen in recorded games',
      tends: 'Tends to',
      setting: 'Game setting',
      suggestion: 'Our suggestion',
    },
    labelHelp: {
      seen: 'Something that happened in a recorded game.',
      tends: 'A habit from the CPU’s profile.',
      setting: 'A fixed rule or setting of the match.',
      suggestion: 'Our advice, not a promise about the CPU’s moves.',
    },
    route: {
      practice: (name) => `Play ${name}`,
      challenge: (name) => `Open ${name}`,
    },
    disclaimer: 'Studying a lesson doesn’t mean the CPU will play the same moves.',
    // A ranked opponent's preparation, built from its connected routes.
    ladder: {
      intro: ({ rank }) => `${rank}. Study the lessons each recorded win uses, rehearse the win, then play the original CPU. Studying a lesson doesn’t mean the CPU will play the same moves.`,
      progress: ({ studied, studies, rehearsed, routes, beaten }) =>
        `Studied ${studied} of ${studies} · Rehearsed ${rehearsed} of ${routes} · ${beaten ? 'Beaten' : 'Not beaten yet'}`,
      startStudy: 'Start studying',
      continueStudy: 'Continue studying',
      continueRehearse: 'Rehearse the next win',
      nextOpponent: ({ name }) => `Next opponent: ${name}`,
      ladderComplete: 'You’ve beaten every ranked opponent.',
      side: { b: 'If you move first', w: 'If the CPU moves first' },
      oneSide: {
        b: 'No recorded route yet for when the CPU moves first.',
        w: 'This lesson covers the win when the CPU moves first. If you move first, play the same plan; Ranked routes has recorded games for that start.',
      },
      rehearse: 'Rehearse',
      rehearseNote: ({ name }) => `Then play the whole recorded win against ${name}, from the first move to the finish.`,
      momentsNote: 'Practice one part of the win from the board where it starts.',
      moment: ({ phase, move }) => `${phase}, from move ${move}`,
      play: ({ name, first }) => `Play ${name}, ${first === 'w' ? 'CPU moves first' : 'you move first'}`,
      playHelp: 'A game from the first move against the original CPU with this opponent’s settings. Winning it against the original CPU marks the opponent as beaten.',
      freePlay: ({ name }) => `Play ${name} in Free play`,
      also: 'Also in these wins',
      alsoNote: 'Optional lessons the wins also use along the way.',
      filter: 'Ranked opening plan',
      filterAll: (n) => `All ranked opponents (${n})`,
      filterResults: (n) => (n === 1 ? '1 ranked opponent shown' : `${n} ranked opponents shown`),
      beatenOption: ({ label }) => `${label} · Beaten`,
      filterPlan: ({ title, n }) => `${title} (${n})`,
      beaten: 'Beaten',
      rank: ({ rank }) => rank,
    },
  },
  opponents: {
    'challenge-01': {
      name: 'Challenge 1',
      statements: [
        { label: 'setting', text: 'White starts with only its king and pawns.' },
        { label: 'seen', text: 'The recorded win ends with your rook promoting on 5b for mate. A promoted knight on 6c guards the dragon, and a horse on 2b covers the king’s escapes.' },
        { label: 'suggestion', text: 'Practice threats of mate and the unstoppable mate in the Course, then study “Check the king’s escape before calling it mate.”' },
      ],
    },
    'challenge-02': {
      name: 'Challenge 2',
      statements: [
        { label: 'setting', text: 'Your only piece on the board is your king, and you start with a full hand.' },
        { label: 'seen', text: 'The recorded wins open with a knight drop on 5e, then follow two different strategies.' },
        { label: 'suggestion', text: 'Decide which piece from your hand supports the first attack.' },
      ],
    },
    'challenge-03': {
      name: 'Challenge 3',
      statements: [
        { label: 'setting', text: 'Only kings and pawns are on the board, and captured pieces go to hand.' },
        { label: 'seen', text: 'In the recorded win White drops a captured pawn before your king and a tokin finish the game.' },
        { label: 'suggestion', text: 'Use your king and pawns together.' },
      ],
    },
    'challenge-04': {
      name: 'Challenge 4',
      statements: [
        { label: 'setting', text: 'There are no rooks or bishops, and captured pieces leave the game, so nobody drops.' },
        { label: 'seen', text: 'One recorded win promotes on the board and mates with a gold. Another traps White’s king in your corner with quiet threats.' },
        { label: 'suggestion', text: 'Plan promotions early, since no piece can come from hand.' },
      ],
    },
    'challenge-05': {
      name: 'Challenge 5',
      statements: [
        { label: 'setting', text: 'You start with two pawns in hand.' },
        { label: 'seen', text: 'The shortest recorded wins drop a pawn on 2d and promote it on 2c at move 3.' },
        { label: 'suggestion', text: 'Compare making a promotion square with attacking a guard.' },
      ],
    },
    'challenge-06': {
      name: 'Challenge 6',
      statements: [
        { label: 'setting', text: 'You start with a full hand against a fortress in White’s corner.' },
        { label: 'seen', text: 'The recorded wins start with a silver drop on 5b and a rook drop on 1a.' },
        { label: 'suggestion', text: 'Attack from the open wing, and compare the wing switch in “Nishiyama switches wings.”' },
      ],
    },
    'challenge-07': {
      name: 'Challenge 7',
      statements: [
        { label: 'setting', text: 'Only the kings are on the board, and each side holds a rook, a bishop and nine pawns.' },
        { label: 'seen', text: 'In the recorded games where White moves first, it opens with a rook drop check on 1i. In one line you later answer a check with a rook drop on 5h that gives check back.' },
        { label: 'suggestion', text: 'Practice moves that stop a check and threaten back.' },
      ],
    },
    'challenge-08': {
      name: 'Challenge 8',
      statements: [
        { label: 'setting', text: 'White moves first, and its rook has a clear path down file 8 to your pawn on 8g.' },
        { label: 'seen', text: 'White opens by promoting its rook on 8g. Both recorded wins trade bishops at moves 8 and 9.' },
        { label: 'suggestion', text: 'Answer the immediate threat first, then think about which captured piece helps your next drop.' },
      ],
    },
    'challenge-09': {
      name: 'Challenge 9',
      statements: [
        { label: 'setting', text: 'You start with your king, rook, bishop and pawns, and an empty hand.' },
        { label: 'seen', text: 'One recorded line captures a silver and drops it two moves later.' },
        { label: 'suggestion', text: 'Plan to use your rook and bishop before counting on pieces in hand.' },
      ],
    },
    'challenge-10': {
      name: 'Challenge 10',
      statements: [
        { label: 'setting', text: 'You start with two knights in hand.' },
        { label: 'seen', text: 'In the recorded win White’s horse takes a pawn on 2g, and your hand is empty at move 32.' },
        { label: 'suggestion', text: 'Learn to develop when the drop you want isn’t available.' },
      ],
    },
    'challenge-11': {
      name: 'The Final',
      statements: [
        { label: 'setting', text: 'Both kings are on the board. You hold nine pawns, and White holds its whole army apart from the king.' },
        { label: 'seen', text: 'In the recorded win White drops a rook on 1g at move 4.' },
        { label: 'suggestion', text: 'Keep your king safe and use small pawn drops before planning the finish.' },
      ],
    },
  },
}))();
