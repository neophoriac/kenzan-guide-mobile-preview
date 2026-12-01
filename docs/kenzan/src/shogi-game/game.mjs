import catalogue from '../../data/shogi/routes.json';
import { createBoardView, moveLabel } from './board-view.mjs';
import { mountShogiAbout } from './about-view.mjs';
import { mountShogiBoardLayout } from './board-layout.mjs';
import { mountSquareReferences, setSquareText } from './square-reference.mjs';
import { mountShogiToolbar } from './toolbar.mjs';
import { mountShogiBoardTools } from './board-tools.mjs';
import { mountShogiPhoneLayout } from './phone-layout.mjs';
import { createShogiPreferences, KENZAN_CONTROL_FIELDS, selectedKenzanTuning } from './preferences.mjs';
import { mountShogiPreferences } from './preferences-view.mjs';
import { mountKenzanSetup } from './kenzan-setup-view.mjs';
import { createFreePlaySaves } from './free-play-saves.mjs';
import { mountFreePlaySaveView } from './free-play-save-view.mjs';
import { ShogiMatch } from './match.mjs';
import { mountDojoGlossary } from './dojo/glossary.mjs';
import { mountDojoWorkspace } from './dojo/workspace.mjs';
import { mountDojoSquareReferences } from './dojo/square-text.mjs';
import { mountLessonView } from './learn/view.mjs';
import { lessons as learnLessons, lessonProgress as progressForMoves, moveNote } from './learn/catalogue.mjs';
import { lookupReply, reviewedPractice } from './learn/practice-reply.mjs';
import { visitLessonPly, visitLessonPosition, waitForLessonReply } from './learn/rewind.mjs';
import { createPracticeEngine } from './practice-client.mjs';
import { loadRankedEngine } from './ranked-client.mjs';
import { mountSearchReport } from './search-report-view.mjs';
import { isInCheck, legalMoves, parseUsi, pieceAt, START_SFEN, toSfen } from './rules.mjs';

const FREE = { id: 'free', name: 'General CPU', startingSides: ['b', 'w'] };
const MODES = { challenge: catalogue.challenges, ranked: catalogue.opponents, practice: [FREE, ...catalogue.opponents] };
const CHECKING_MOVE = 'Checking move…';
const ROUTE_TASKS = [
  'Match over', 'Did the CPU resign?', 'Which CPU move did you see?', 'The recorded route ends here.',
  'Enter the CPU’s move', 'Enter your move', 'Promote this piece?', 'Promoted silver 8h × 8i',
].map(task => 'Turn 500 · CPU’s turn\n' + task);
const FREE_PLAY_TASKS = ['Match over', 'Turn 500 · Your turn', 'Turn 500 · CPU’s turn'];

let learnTasks;
function learnInstructionTasks() {
  if (learnTasks) return learnTasks;
  const tasks = new Set(['Pick a reply to play, then decide how to respond.', 'Promoted silver 8h × 8i']);
  function addSteps(steps) {
    for (const step of steps ?? []) {
      const task = step.hint ?? step.why;
      if (task) tasks.add(task);
      addSteps(step.continuation);
      addSteps(step.alternatives);
    }
  }
  for (const lesson of learnLessons) {
    addSteps(lesson.moves);
    for (const line of lesson.variations ?? []) addSteps(line.moves);
  }
  learnTasks = [...tasks];
  return learnTasks;
}

function options(items) {
  const fragment = document.createDocumentFragment();
  for (const { id, name, rank } of items) fragment.append(new Option(rank ? `${name} · ${rank}` : name, id));
  return fragment;
}

function startPosition(entry, side) {
  const start = entry.starts?.find(position => position.sfen.split(' ')[1] === side);
  if (start) return start;
  const [board, , hand, number] = (entry.starts?.[0].sfen ?? START_SFEN).split(' ');
  return { sfen: `${board} ${side} ${hand} ${number}`, lines: [] };
}

function isPromotionChoice(moves) {
  if (moves.length !== 2) return false;
  const [a, b] = moves.map(parseUsi);
  return !!a.from && a.from === b.from && a.to === b.to && a.promote !== b.promote;
}

function moveOrigin(usi) {
  const { from, drop } = parseUsi(usi);
  return from ?? `${drop}*`;
}

function summary(outcome) {
  if (outcome.reason === 'resignation') return 'CPU resigns. You win.';
  if (outcome.reason === 'move-limit') return 'Ranked move limit reached. You win.';
  if (outcome.reason === 'repetition') return 'Draw by repetition.';
  if (outcome.reason === 'perpetual-check') return outcome.winner === 'b' ? 'You win by perpetual check.' : 'CPU wins by perpetual check.';
  if (outcome.reason === 'no-legal-move') return outcome.winner === 'b' ? 'CPU has no legal move. You win.' : 'You have no legal move. CPU wins.';
  return outcome.winner === 'b' ? 'Checkmate. You win.' : 'Checkmate. CPU wins.';
}

export function mountShogiBoard(root, { signal, state }) {
  const get = name => root.querySelector(`[data-shogi-${name}]`);
  const modes = [...root.querySelectorAll('[data-shogi-mode]')];
  const modeSelect = get('mode-select');
  modeSelect.append(options(modes.map(button => ({ id: button.dataset.shogiMode, name: button.textContent }))));
  const matchSelect = get('match'), startSelect = get('start'), level = get('level');
  const action = get('advance'), alternate = get('alternate'), back = get('back'), restart = get('restart');
  const reviewPrevious = get('review-previous'), reviewNext = get('review-next'), reviewFork = get('review-fork');
  const reviewReturn = get('review-return'), reviewSwitch = get('review-switch'), reviewRestart = get('review-restart');
  const choices = get('choices');
  const engineStatus = get('engine');
  const progressBox = get('search-progress');
  const progressBar = progressBox.querySelector('progress');
  const progressDetail = get('search-detail');
  const renderSearchReport = mountSearchReport(get('search-report'));
  state.mode ??= 'challenge';
  state.level ??= 5;
  state.matches ??= {};
  state.starts ??= {};
  level.value = state.level;

  let entry;
  let match;
  let seed;
  let mirror = false;
  let paused = false;
  let selected = '';
  let choosingReply = false;
  let specific = [];
  let hint;
  let hintError = '';
  let moveNotice = '';
  let busy = '';
  let failure = '';
  let engineName;
  let open = true;
  let work;
  let navigation;
  let reviewPly;
  let showPlayedArrow = true;
  let exploring = false;
  let searchingForHint = false;
  let timer;
  let generation = 0;
  let native;
  let searchProgress;
  let searchPosition;
  let inspectedPosition;
  let inspectedMoves;
  let revealed = false;
  let learnTask = '';
  const learning = () => state.mode === 'learn';
  const training = () => state.mode === 'dojo';
  const learn = mountLessonView(root, state, { startLesson: newMatch, visitPosition: rewindLesson, reviewPosition }, signal);
  const reviewing = () => reviewPly !== undefined;
  const playerSide = () => learning() ? learn.playerSide : 'b';
  const lessonProgress = () => learn.progress(match);
  const practiceEngine = createPracticeEngine();
  const preferences = createShogiPreferences();
  let settings = preferences.get();
  const workspace = get('workspace');
  const table = workspace.querySelector('.shogi-table');
  const mainWorkspace = { workspace, table, bezel: table.querySelector('.shogi-board-bezel'),
    grid: get('grid'), cpuHand: get('cpu-hand'), instruction: get('instruction'),
    response: workspace.querySelector('.shogi-move-panel'),
    phone: {
      legend: get('board-legend'),
      responseText: phoneResponse,
      actions: phoneActions,
    },
  };
  const taskNode = workspace.querySelector('[data-shogi-task-text]');
  const pageTop = root.querySelector('.shogi-page-top');
  const tools = root.querySelector('.shogi-tools');
  const layout = mountShogiBoardLayout(root, signal);
  layout.setInstructionPlacement(settings.instructions);
  const phoneLayout = mountShogiPhoneLayout(root, tools, signal);
  const dojoRoot = get('dojo');
  const dojoReferences = mountDojoSquareReferences(dojoRoot, signal);
  const glossary = mountDojoGlossary(root, { signal });
  const dojo = mountDojoWorkspace(dojoRoot, {
    glossary,
    libraryData: { routes: catalogue, learnLessons, lessonProgress: progressForMoves, lookupReply, standard: START_SFEN },
    state: state.dojo ??= {}, signal,
    getSettings: () => settings, openMode,
    onWorkspaceChange(active) {
      dojoReferences.setGrid(active?.grid);
      setWorkspace(active);
    },
    onBoardPosition: dojoReferences.update,
    observeGrid: (target, update) => layout.onGridResize(({ grid, width, height }) => {
      if (grid === target) update({ width, height });
    }),
  });

  function setWorkspace(lesson = null) {
    const lessonBar = open && training() && (lesson?.bar ?? lesson?.workspace.querySelector('[data-dojo-lesson-bar]'));
    const toolHost = lessonBar || pageTop;
    if (tools.parentNode !== toolHost) toolHost.append(tools);
    root.toggleAttribute('data-shogi-lesson-active', Boolean(lessonBar));
    const active = open ? (training() ? lesson : mainWorkspace) : null;
    if (active === mainWorkspace) {
      mainWorkspace.instructionTasks = learning() ? learnInstructionTasks() : practice() ? FREE_PLAY_TASKS : ROUTE_TASKS;
    }
    phoneLayout.setWorkspace(active);
    layout.setActiveWorkspace(active);
  }

  function phoneResponse() {
    const order = learning() ? ['follow-up', 'message', 'help', 'engine']
      : ['message', 'last', 'help', 'engine'];
    for (const name of order) {
      const element = get(name);
      if (!element.hidden && element.textContent.trim()) return element.textContent.trim();
    }
    return '';
  }

  function phoneActions() {
    const choose = buttons => buttons.filter(button => !button.hidden);
    const routeChoices = choices.hidden ? [] : [...choices.querySelectorAll('button')];
    if (reviewing()) return choose([reviewReturn, reviewPrevious, reviewNext]).map((button, index) =>
      ({ button, iconOnly: index > 0 }));
    const [main = restart, ...otherChoices] = practice() ? [restart] : choose([action, ...routeChoices]);
    const extras = practice() ? choose([back, action]) : [...otherChoices, ...choose([alternate, back])];
    return [{ button: main }, ...extras.slice(0, 2).map(button => ({
      button, iconOnly: button === back || button === alternate,
    }))];
  }
  const board = createBoardView({ board: get('grid'), ownHand: get('your-hand'), cpuHand: get('cpu-hand'),
    onSquare, onHand, getIntent, onDrop, onPromote, signal });
  const squareReferences = mountSquareReferences(root, get('grid'), signal, {
    owns: token => !token.closest('[data-shogi-dojo]'),
  });
  const closeToolbar = mountShogiToolbar(root, signal);
  const boardTools = mountShogiBoardTools(root, signal, () => { if (open && !training()) refresh(); });
  const closeAbout = mountShogiAbout(root, signal);
  mountShogiPreferences({
    root: get('preferences'), preferences, engineOptions: practiceEngine.engineOptions,
    update: applyPreferences, signal,
  });
  const renderKenzanSetup = mountKenzanSetup({
    root: get('kenzan-tuning'), preferences, update: applyPreferences, signal,
  });
  const opponent = id => MODES.practice.find(item => item.id === id);
  const saves = createFreePlaySaves({
    resolveStart(id, first) {
      const player = opponent(id);
      if (!player || !(player.startingSides ?? ['b', 'w']).includes(first)) return;
      return { sfen: startPosition(player, first).sfen, capturesToHand: player.capturesToHand,
        retailRepetition: player !== FREE };
    },
  });
  const renderSaves = mountFreePlaySaveView({
    root: get('saves'), saves, opponentName: id => opponent(id)?.name ?? 'Opponent',
    getGame: () => ({ opponentId: entry.id, first: startSelect.value, level: state.level, seed, match }),
    restoreGame(saved) {
      state.matches.practice = saved.opponentId;
      state.starts[saved.opponentId] = saved.first;
      state.level = saved.level;
      level.value = saved.level;
      setControls();
      state.active = { key: `practice/${saved.opponentId}/${saved.first}`, match: saved.match, seed: saved.seed, mirror: false };
      newMatch({ resume: true, resetNative: true });
    },
    signal,
  });

  const practice = () => state.mode === 'practice';
  const rankedPractice = () => practice() && entry !== FREE;
  const enginePreference = (suggest = false) => suggest || !practice() ? settings.suggestionEngine : settings.freeEngine;
  function canSuggest() {
    if (match.position.turn !== 'b') return false;
    return practice() ? entry !== FREE && settings.rankedHints : mirror;
  }
  const guidance = () => practice() || mirror ? [] : match.routeMoves;
  const expectsResignation = () => !practice() && !mirror && match.recordedResignation;
  const turnLabel = () => match.position.turn === 'b' ? 'Your turn' : 'CPU’s turn';
  const originMoves = () => selected ? match.legal.filter(move => move.startsWith(selected)) : [];

  function applyPreferences(name, nextSettings) {
    settings = nextSettings;
    if (name === 'instructions') layout.setInstructionPlacement(settings.instructions);
    if ((name === 'freeEngine' || name === 'suggestionEngine') && !work) {
      engineName = undefined;
      searchProgress = undefined;
      searchPosition = undefined;
    }
    const changedHintEngine = name === 'suggestionEngine' ||
      (settings.suggestionEngine === 'kenzan' && KENZAN_CONTROL_FIELDS.includes(name));
    if (changedHintEngine || (name === 'rankedHints' && practice() && !settings.rankedHints)) {
      if (searchingForHint) cancel();
      hint = undefined;
      hintError = '';
    }
    refresh();
  }

  function clearSelection() {
    selected = '';
    specific = [];
    hint = undefined;
    hintError = '';
    moveNotice = '';
  }

  function cancel() {
    generation++;
    clearTimeout(timer);
    work?.abort();
    work = undefined;
    if (navigation) {
      navigation.abort();
      navigation = undefined;
      if (!reviewing()) paused = true;
    }
    searchingForHint = false;
    searchProgress = undefined;
    searchPosition = undefined;
    busy = '';
    failure = '';
    engineName = undefined;
    if (rankedPractice()) {
      specific = [];
      moveNotice = '';
    }
    board.cancelInput();
    board.stopAnimation();
  }

  function setControls() {
    for (const button of modes) button.setAttribute('aria-pressed', String(state.mode === button.dataset.shogiMode));
    modeSelect.value = state.mode;
    root.dataset.shogiModeCurrent = state.mode;
    root.toggleAttribute('data-shogi-dojo-mode', training());
    get('setup').hidden = training();
    get('finished').hidden = practice();
    workspace.hidden = training();
    engineStatus.hidden = training();
    if (!learning()) learn.closeIntro();
    if (training()) engineStatus.textContent = '';
    dojo.setOpen(training() && open);
    if (training()) {
      renderSaves(false);
      renderKenzanSetup(false);
      return;
    }
    setWorkspace();
    learn.setVisible(learning());
    get('match-row').hidden = learning();
    if (learning()) {
      get('start-label').hidden = true;
      get('disposition').hidden = true;
      return;
    }
    get('match-label').textContent = state.mode === 'challenge' ? 'Challenge' : 'Opponent';
    matchSelect.replaceChildren(options(MODES[state.mode]));
    matchSelect.value = state.matches[state.mode] ?? MODES[state.mode][0].id;
    if (!matchSelect.value) matchSelect.selectedIndex = 0;
    setStarts();
  }

  function setStarts() {
    entry = MODES[state.mode].find(item => item.id === matchSelect.value);
    const sides = entry.startingSides ?? ['b', 'w'];
    startSelect.replaceChildren(...sides.map(side => {
      const known = practice() || entry.starts?.some(start => start.sfen.split(' ')[1] === side);
      const name = side === 'b' ? 'Kiryu' : 'CPU';
      return new Option(known ? name : `${name} · no route`, side);
    }));
    startSelect.value = sides.includes(state.starts[entry.id]) ? state.starts[entry.id] : sides[0];
    get('start-label').hidden = sides.length < 2;
    get('disposition').hidden = !entry.disposition;
    setSquareText(get('disposition-text'), entry.disposition ?? '');
    get('level-value').textContent = `${state.level} / 10`;
    level.setAttribute('aria-valuetext', `${state.level} out of 10`);
  }

  function newMatch({ resume = false, resetNative = false, prefix = [], reply } = {}) {
    if (training()) return;
    learnTask = '';
    cancel();
    reviewPly = undefined;
    showPlayedArrow = true;
    practiceEngine.dispose();
    if (native && (resetNative || !practice() || entry === FREE)) { native.dispose(); native = undefined; }
    clearSelection();
    const lessonStart = learning() ? learn.line.start ?? learn.lesson.start : undefined;
    const start = learning()
      ? { sfen: lessonStart === 'startpos' ? START_SFEN : lessonStart, lines: [] }
      : startPosition(entry, startSelect.value);
    const key = learning() ? `learn/${learn.lesson.id}/${state.lessonVariation}` : `${state.mode}/${entry.id}/${startSelect.value}`;
    const cached = resume && state.active?.key === key ? state.active : null;
    paused = cached?.paused ?? false;
    revealed = cached?.revealed ?? false;
    choosingReply = cached?.choosingReply ?? false;
    exploring = cached?.exploring ?? false;
    match = cached?.match ?? new ShogiMatch(start.sfen, {
      capturesToHand: learning() ? true : entry.capturesToHand, lines: practice() ? [] : start.lines,
      retailRepetition: rankedPractice(),
    });
    mirror = cached?.mirror ?? (!learning() && !practice() && !start.lines.length);
    seed = cached?.seed ?? Math.floor(Math.random() * 0x80000000);
    state.active = { key, match, seed, mirror, lessonReplyEngine: cached?.lessonReplyEngine, lessonComparison: cached?.lessonComparison };
    refresh();
    if (prefix.length || reply) rewindLesson(prefix, { reply });
    else {
      if (open && learning() && !match.moves.length) learn.openIntro();
      schedule();
    }
  }

  function showChoices(moves, replyOptions) {
    choices.hidden = !moves.length;
    const labels = moves.map((move, index) => replyOptions?.[index].replyTitle ?? moveLabel(match.position, move));
    const key = JSON.stringify([match.position.moveNumber, moves, labels]);
    if (choices.dataset.moves === key) return;
    choices.dataset.moves = key;
    choices.replaceChildren(...moves.map((move, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.move = move;
      setSquareText(button, labels[index], true);
      return button;
    }));
  }

  function refreshEngine() {
    let label = 'Recorded route';
    if (learning()) {
      const { practicePly: branch, usedAlternative } = lessonProgress();
      if (branch < 0) label = learn.lesson.historical && learn.line === learn.lesson && !usedAlternative ? 'Learn · Game record' : 'Learn · Scripted opponent';
      else if (reviewedPractice(learn.lesson.id, match.moves, branch)) label = 'Learn · Reviewed reply';
      else label = state.active.lessonReplyEngine ? `Practice reply · ${state.active.lessonReplyEngine}` : 'Learn · Practice line';
    }
    if (practice() && entry !== FREE && !searchingForHint) {
      label = 'Opponent · Original Kenzan CPU';
    } else if (practice() || mirror) {
      const role = practice() && !searchingForHint ? 'Opponent' : 'Suggestions';
      label = `${role} · ${engineName ?? practiceEngine.preferredEngine(match.position, enginePreference(searchingForHint), match.start)}`;
    }
    if (engineStatus.textContent !== label) engineStatus.textContent = label;
  }

  function renderProgress() {
    progressBox.hidden = !work || !busy || busy === 'Moving piece…' || busy === CHECKING_MOVE;
    if (settings.showSearchDetails) renderSearchReport(searchPosition, searchProgress, !progressBox.hidden);
    else renderSearchReport();
    if (progressBox.hidden) return;
    const { rootPercent, depth, totalDepth, nodes, slices, elapsedMs, budgetMs } = searchProgress ?? {};
    let text = busy;
    if (rootPercent !== undefined) {
      progressBar.max = 100;
      progressBar.value = rootPercent;
      text = depth > 0 && totalDepth >= depth
        ? `Depth ${depth} of ${totalDepth} · ${rootPercent}%` : `${rootPercent}%`;
    } else if (depth !== undefined && totalDepth > 0) {
      progressBar.max = totalDepth;
      progressBar.value = depth;
      text = `Depth ${depth} of ${totalDepth}`;
    } else if (elapsedMs !== undefined && budgetMs > 0) {
      progressBar.max = budgetMs;
      progressBar.value = elapsedMs;
      text = `${(elapsedMs / 1000).toFixed(1)} / ${(budgetMs / 1000).toFixed(1)} s`;
    } else {
      progressBar.removeAttribute('value');
      if (depth !== undefined) text = `Depth ${depth}`;
      else if (slices !== undefined) text = `Search slices ${slices.toLocaleString()}`;
    }
    progressBar.title = rootPercent !== undefined ? 'Progress through this search pass.'
      : nodes !== undefined ? `${nodes.toLocaleString()} nodes searched` : '';
    progressBar.setAttribute('aria-valuetext', text);
    progressDetail.textContent = text;
  }

  function playableMoves(outcome = match.outcome, route = guidance()) {
    if (reviewing() || busy || failure || outcome || isPromotionChoice(specific)) return [];
    if (learning()) return match.position.turn === playerSide() && (exploring || lessonProgress().step) ? match.legal : [];
    if (route.length) {
      return match.position.turn === 'b' || route.length > 1 || expectsResignation() ? route : [];
    }
    if (mirror || (practice() && match.position.turn === 'b')) return match.legal;
    return [];
  }

  function destinationsFor(moves, origin) {
    return new Set(moves.filter(move => moveOrigin(move) === origin).map(move => parseUsi(move).to));
  }

  function getIntent(origin, side) {
    if (navigation || reviewing()) return null;
    const move = side === match.position.turn ? destinationsFor(playableMoves(), origin) : new Set();
    if (side === playerSide() || match.outcome || isPromotionChoice(specific)) return move.size ? { move } : null;
    const position = match.position;
    if (inspectedPosition !== position) {
      inspectedPosition = position;
      inspectedMoves = position.turn === side ? match.legal : legalMoves({ ...position, turn: side });
    }
    return { move, inspect: destinationsFor(inspectedMoves, origin) };
  }

  function onDrop(origin, square, from) {
    const moves = playableMoves().filter(move => moveOrigin(move) === origin && parseUsi(move).to === square);
    if (!moves.length) return false;
    board.focus(square);
    playDestination(moves, from);
    return true;
  }

  function onPromote(move) {
    if (reviewing() || !specific.includes(move) || !isPromotionChoice(specific) || match.outcome) return;
    board.focus(parseUsi(move).to);
    commit(move, { animate: false });
  }

  function refresh() {
    root.toggleAttribute('data-shogi-color-pieces', settings.colorPieces);
    root.toggleAttribute('data-shogi-piece-names', settings.pieceNames);
    if (training()) { squareReferences.clear(); dojo.refresh(); return; }
    const generalPlay = practice() && entry === FREE;
    const kenzanOpponent = generalPlay && settings.freeEngine === 'kenzan';
    const kenzanHints = settings.suggestionEngine === 'kenzan' &&
      (mirror || (practice() && entry !== FREE && settings.rankedHints));
    get('level-label').hidden = !generalPlay || kenzanOpponent;
    renderKenzanSetup(kenzanOpponent || kenzanHints);
    refreshEngine();
    renderProgress();
    renderSaves(practice());
    const position = reviewing() ? match.positions[reviewPly] : match.position;
    const outcome = match.outcome;
    const finished = learning() && lessonProgress();
    get('finished').querySelector('input').checked = learning()
      ? !exploring && finished.practicePly === -1 && !finished.step
      : outcome?.winner === playerSide();
    boardTools.update(match, position, playerSide(), reviewing() ? reviewPly : match.moves.length);
    const route = guidance();
    let title = '';
    let help = '';
    let primary = '';
    let preview;
    let targets = [];
    let choiceMoves = [];
    let replyOptions;
    let followUp = '';
    let handSide;
    const canCorrect = !learning() && !practice() && !mirror && (position.turn === 'w' || match.positions.at(-2)?.turn === 'w');
    let status = outcome ? 'Match over' : `Turn ${Math.ceil(position.moveNumber / 2)} · ${turnLabel()}`;
    if (learning()) {
      const comparison = state.active.lessonComparison;
      learn.setNavigation(Boolean(navigation), reviewPly);
      if (reviewing()) {
        status = 'Review moves played';
        if (navigation) title = busy;
        else {
          status = `Review · Move ${reviewPly} of ${match.moves.length}`;
          title = reviewPly ? moveLabel(match.positions[reviewPly - 1], match.moves[reviewPly - 1]) : 'Starting position';
          if (comparison) status += comparison.trial ? ' · Trial line' : ' · Original line';
        }
      } else if (navigation) {
        status = 'Lesson replay';
        title = busy;
      } else {
        ({ title, help, followUp = '', primary = '', preview, status, replyOptions } = learn.describe(match, {
          revealed, moving: busy === 'Moving piece…', failure, choosingReply, paused, exploring,
        }));
        if (replyOptions) choiceMoves = replyOptions.map(({ usi }) => usi);
        targets = originMoves();
        if (preview && !targets.length) targets = [preview];
        if (comparison) status = `${comparison.trial ? 'Trial line' : 'Original line'} · ${status}`;
      }
    } else if (outcome) {
      title = summary(outcome);
      if (!practice() && !mirror) help = 'Route complete.';
    } else if (busy) {
      title = busy;
      if (busy === 'Kenzan’s CPU is thinking…') help = settings.allowUndo
        ? 'Higher ranks can take longer. You can restart or undo while it thinks.'
        : 'Higher ranks can take longer. You can restart while it thinks.';
    } else if (failure) {
      title = failure;
      primary = 'Retry CPU move';
      help = settings.allowUndo ? 'Undo or restart to return to the board.' : 'Restart to return to the board.';
    } else if (expectsResignation()) {
      title = 'Did the CPU resign?';
      help = route.length ? 'Confirm the resignation or select the CPU’s destination.'
        : 'The recorded match found a win here by resignation. If your opponent played on, enter its move.';
      primary = 'Confirm resignation';
      targets = route;
      choiceMoves = specific;
    } else if (route.length) {
      if (position.turn === 'b') {
        title = moveLabel(position, route[0]);
        primary = 'Play move';
        preview = route[0];
        targets = route;
        if (route.length > 1) choiceMoves = specific.length ? specific : route.slice(1);
        help = 'Play this move in Kenzan, then advance the board.';
      } else if (route.length > 1) {
        title = 'Which CPU move did you see?';
        help = specific.length ? 'Choose the move you saw.' : 'Select its destination on the board.';
        targets = route;
        choiceMoves = specific;
      } else {
        title = moveLabel(position, route[0]);
        preview = route[0];
        if (paused) primary = 'Show CPU reply';
        else help = 'Recorded CPU reply.';
      }
    } else if (!practice() && !mirror) {
      title = 'The recorded route ends here.';
      help = 'Enter the moves you see to continue from this position.';
      primary = 'Mirror game';
    } else if (!practice() || position.turn === 'b') {
      const inCheck = isInCheck(position);
      title = mirror ? `Enter ${position.turn === 'b' ? 'your move' : 'the CPU’s move'}` : inCheck ? 'You’re in check' : 'Make your move';
      handSide = position.turn;
      targets = originMoves();
      if (specific.length) {
        choiceMoves = specific;
      } else if (hint) {
        title = moveLabel(position, hint);
        preview = hint;
        primary = 'Play suggested move';
      } else if (canSuggest()) {
        primary = hintError ? 'Retry hint' : 'Suggest a move';
      }
      help = mirror ? (match.lines.length ? 'Mirror your board in Kenzan.' : 'No verified route begins with this toss. Mirror your board to continue.')
        : 'Drag a piece to a highlighted square, or select the piece and its destination.';
      if (moveNotice || hintError) help = moveNotice || hintError;
    } else {
      title = 'CPU’s turn';
    }
    const promotion = isPromotionChoice(specific) ? specific : undefined;
    if (promotion) {
      title = 'Promote this piece?';
      const step = learning() && lessonProgress().step;
      if (step && promotion.some(move => moveNote(step, move))) {
        help = revealed ? step.why : step.hint ?? step.why;
      } else {
        help = 'Choose Promote or Keep on the board.';
      }
      preview = undefined;
      primary = '';
    }
    let task;
    let context = '';
    let responseTitle = title;
    let responseHelp = help;
    if (learning()) {
      const { step, practicePly } = lessonProgress();
      if (step && practicePly < 0 && !exploring && !reviewing() && !busy && !failure && !promotion) {
        const asksForMove = replyOptions || (!revealed && position.turn === playerSide());
        learnTask = asksForMove ? help || title : title;
        if (learnTask === help) responseHelp = '';
        if (learnTask === title) responseTitle = '';
      }
      task = learnTask || status;
      context = status === task ? '' : status;
    } else if (practice()) {
      task = status;
    } else {
      const move = outcome || busy || failure ? '' : title;
      task = [status, move].filter(Boolean).join('\n');
      if (move) responseTitle = '';
    }
    setSquareText(taskNode, task);
    for (const [name, value] of [['status', context], ['message', responseTitle], ['help', responseHelp]]) {
      const node = get(name);
      setSquareText(node, value);
      node.hidden = !value;
    }
    const followUpNote = get('follow-up');
    setSquareText(followUpNote, followUp);
    followUpNote.hidden = !followUp;
    action.hidden = reviewing() || !primary;
    setSquareText(get('advance-label'), primary, true);
    alternate.hidden = !canCorrect || !!outcome || busy === 'Moving piece…';
    const changeReply = learning() && !reviewing() && !navigation && learn.usesGuidedReplies && recentReplyChoice();
    get('back-label').textContent = practice() ? 'Undo move' : changeReply ? 'Change opponent reply' : 'Back';
    back.hidden = reviewing() || (practice() ? !settings.allowUndo : learning() && !exploring && lessonProgress().practicePly >= 0 && Boolean(primary));
    back.disabled = Boolean(navigation) || (practice() ? !match.canUndoTurn : !match.lastMove);
    restart.hidden = reviewing();
    const comparison = learning() && state.active.lessonComparison;
    reviewPrevious.hidden = !reviewing();
    reviewPrevious.disabled = Boolean(navigation) || reviewPly === 0;
    reviewNext.hidden = !reviewing();
    reviewNext.disabled = Boolean(navigation) || reviewPly >= match.moves.length;
    reviewFork.hidden = !reviewing() || position.turn !== playerSide() || (reviewPly === match.moves.length && !!outcome);
    reviewFork.disabled = Boolean(navigation);
    reviewReturn.hidden = !reviewing();
    reviewReturn.disabled = Boolean(navigation);
    reviewReturn.setAttribute('aria-label', reviewPly === match.moves.length ? 'Resume lesson' : 'Return to latest');
    reviewRestart.hidden = !reviewing();
    reviewSwitch.hidden = !comparison;
    reviewSwitch.disabled = Boolean(navigation);
    reviewSwitch.setAttribute('aria-label', comparison?.trial ? 'Switch to original line' : 'Switch to trial line');
    const last = get('last');
    last.hidden = learning() || !match.lastMove;
    if (!last.hidden) {
      const prior = match.positions.at(-2);
      setSquareText(last, `${prior.turn === 'b' ? 'You' : 'CPU'} played ${moveLabel(prior, match.lastMove)}.`);
    }
    const moves = playableMoves(outcome, route);
    const movableOrigins = new Set(moves.map(moveOrigin));
    const shownMove = settings.showLastMove && showPlayedArrow && !reviewing() && !navigation ? match.lastMove : undefined;
    board.render(position, { preview, lastMove: shownMove, options: targets, selected,
      captureSide: handSide ?? (movableOrigins.size ? position.turn : undefined), movableOrigins,
      promotion, playerSide: playerSide(), squareMarks: boardTools.marks() });
    showChoices(promotion ? [] : choiceMoves, replyOptions);
    squareReferences.update(position);
  }

  function enterMirror() {
    cancel();
    clearSelection();
    mirror = true;
    state.active.mirror = true;
    refresh();
  }

  function onSquare(square) {
    if (reviewing() || busy || failure || match.outcome) return;
    if (learning() && ((!exploring && !lessonProgress().step) || match.position.turn !== playerSide())) return;
    if (isPromotionChoice(specific)) {
      clearSelection();
      refresh();
      return;
    }
    const route = guidance();
    if (route.length) {
      if (match.position.turn === 'w' && route.length === 1 && !expectsResignation()) return;
      const matches = route.filter(move => parseUsi(move).to === square);
      if (matches.length === 1) commit(matches[0]);
      else if (matches.length > 1) { specific = matches; refresh(); }
      return;
    }
    if (!learning() && (practice() ? match.position.turn !== 'b' : !mirror)) return;
    const matches = originMoves().filter(move => parseUsi(move).to === square);
    if (matches.length) playDestination(matches);
    else {
      specific = [];
      moveNotice = '';
      selected = selected !== square && pieceAt(match.position, square)?.side === match.position.turn ? square : '';
      refresh();
    }
  }

  function onHand(type, side) {
    if (side !== match.position.turn || !playableMoves().some(move => moveOrigin(move) === `${type}*`)) return;
    const origin = `${type}*`;
    selected = selected === origin ? '' : origin;
    specific = [];
    moveNotice = '';
    refresh();
  }

  async function rankedEngine(active) {
    if (native) return native;
    const create = await loadRankedEngine();
    if (!active()) return;
    const client = await create();
    if (!active()) { client.dispose?.(); return; }
    native = client;
    return client;
  }

  function rankedRequest(requestSignal) {
    return { opponentId: entry.id, profile: entry.profile, sfen: toSfen(match.position),
      history: [...match.moves], starts: startSelect.value, seed, signal: requestSignal };
  }

  function acceptDestination(moves, from) {
    if (moves.length === 1) commit(moves[0], { from });
    else {
      // The destination has passed the preview before promotion is offered.
      selected = moveOrigin(moves[0]);
      specific = moves;
      refresh();
    }
  }

  function playDestination(moves, from) {
    if (signal.aborted || !open || busy || match.outcome) return;
    moveNotice = '';
    // Before five moves even the preview's additional check cannot see four
    // positive same-side history indices. Keep the first move immediate.
    if (!rankedPractice() || match.moves.length < 5) acceptDestination(moves, from);
    else checkRankedMove(moves, from);
  }

  async function checkRankedMove(moves, from) {
    const id = ++generation;
    const current = new AbortController();
    const active = () => !signal.aborted && !current.signal.aborted && id === generation;
    work = current;
    busy = CHECKING_MOVE;
    selected = moveOrigin(moves[0]);
    refresh();
    let rejection;
    try {
      const client = await rankedEngine(active);
      if (!active()) return;
      rejection = await client.previewMove({ ...rankedRequest(current.signal), move: moves[0] });
    } catch {
      if (!active()) return;
      moveNotice = 'Could not check this move. Select the destination to try again.';
    } finally {
      if (work === current) {
        work = undefined;
        busy = '';
      }
    }
    if (!active()) return;
    if (rejection) {
      hint = undefined;
      moveNotice = rejection === 'perpetual-check'
        ? 'Kenzan blocks this move for repetition with checks. Choose another destination or piece.'
        : 'This move would repeat the position for a fourth time. Choose another destination or piece.';
    }
    if (moveNotice) refresh();
    else acceptDestination(moves, from);
  }

  async function commit(move, { from, animate = true } = {}) {
    if (signal.aborted || !open || reviewing() || busy || !match.legal.includes(move)) return;
    if (learning()) {
      revealed = false;
      choosingReply = false;
    }
    clearTimeout(timer);
    clearSelection();
    paused = false;
    const id = ++generation;
    const origin = from ?? board.before(move, match.position.turn);
    match.play(move);
    showPlayedArrow = true;
    busy = 'Moving piece…';
    refresh();
    await board.animate(move, origin, animate && settings.animateMoves);
    if (signal.aborted || id !== generation) return;
    busy = '';
    refresh();
    schedule();
  }

  async function requestMove({ suggest = false, lessonReply = false } = {}) {
    if (!open || busy || match.outcome || signal.aborted) return;
    clearSelection();
    failure = '';
    const id = ++generation;
    const current = new AbortController();
    work = current;
    searchingForHint = suggest;
    searchProgress = undefined;
    searchPosition = match.position;
    const active = () => !signal.aborted && !current.signal.aborted && id === generation;
    const onProgress = update => {
      if (!active()) return;
      searchProgress = !update.bestLine && searchProgress?.bestLine
        ? { ...update, bestLine: searchProgress.bestLine } : update;
      renderProgress();
    };
    const useNative = !suggest && rankedPractice();
    busy = useNative ? 'Starting Kenzan’s CPU…' : suggest ? 'Looking for a move…' : 'CPU is thinking…';
    refresh();
    try {
      let move;
      if (useNative) {
        const client = await rankedEngine(active);
        if (!active()) return;
        busy = 'Kenzan’s CPU is thinking…';
        refresh();
        move = await client.chooseMove({ ...rankedRequest(current.signal), retailRepetition: true, onProgress });
      } else if (lessonReply) {
        const analysis = await practiceEngine.analyzePosition({ position: match.position, start: match.start,
          moves: [...match.moves], history: match.positions, seed, signal: current.signal, count: 1, timeMs: 900,
          onEngine(name) {
            if (!active()) return;
            searchProgress = undefined;
            state.active.lessonReplyEngine = name;
            refreshEngine();
            renderProgress();
          },
          onProgress,
        });
        move = analysis.lines[0]?.move;
      } else {
        move = await practiceEngine.chooseMove({ position: match.position, start: match.start, moves: [...match.moves],
          history: match.positions, level: state.level, suggest, seed, signal: current.signal,
          preference: enginePreference(suggest),
          tuning: selectedKenzanTuning(settings),
          onEngine(name) {
            if (!active()) return;
            if (engineName !== name) searchProgress = undefined;
            engineName = name;
            refreshEngine();
            renderProgress();
          },
          onProgress,
        });
      }
      if (!active()) return;
      busy = '';
      if (!suggest && move === null) { match.resignCpu(); refresh(); return; }
      if (!move || !match.legal.includes(move)) throw new Error('Could not read a legal move from the CPU.');
      if (suggest) { hint = move; refresh(); }
      else await commit(move);
    } catch {
      if (!active()) return;
      busy = '';
      searchProgress = undefined;
      if (suggest) {
        hintError = 'Could not calculate a hint. Try again or play a move.';
      } else {
        failure = useNative ? 'Kenzan’s CPU could not finish this move.' : 'Could not calculate a move.';
      }
      refresh();
    } finally {
      if (work === current) {
        work = undefined;
        searchingForHint = false;
        if (suggest && !signal.aborted && open) refreshEngine();
      }
    }
  }

  function schedule() {
    if (training() || !open || reviewing() || busy || match.outcome || signal.aborted) return;
    if (learning()) {
      if (paused) return;
      if (exploring) {
        if (match.position.turn !== playerSide() && !failure) requestMove({ lessonReply: true });
        return;
      }
      const { practicePly: branch, step } = lessonProgress();
      if (branch >= 0) {
        const next = reviewedPractice(learn.lesson.id, match.moves, branch)?.next;
        const firstReply = match.moves.length === branch + 1;
        if (next && match.legal.includes(next.move)) {
          timer = setTimeout(() => commit(next.move), firstReply ? 650 : 1050);
        } else if (firstReply && !failure) requestMove({ lessonReply: true });
        return;
      }
      if (match.position.turn === playerSide()) return;
      if (step?.alternatives?.length && (!learn.usesGuidedReplies || choosingReply)) return;
      if (step) timer = setTimeout(() => commit(step.usi), 650);
    } else if (match.position.turn === playerSide()) return;
    else if (practice()) requestMove();
    else if (!mirror && !paused && !expectsResignation() && guidance().length === 1) {
      timer = setTimeout(() => commit(guidance()[0]), 500);
    }
  }

  function stopMatch() {
    cancel();
    practiceEngine.dispose();
    native?.dispose?.();
    native = undefined;
  }

  function openMode({ mode, matchId }) {
    if (matchId) state.matches[mode] = matchId;
    if (mode === 'dojo') stopMatch();
    reviewPly = undefined;
    state.mode = mode;
    setControls();
    newMatch();
    if (matchId) {
      const modeControl = modeSelect.getClientRects().length ? modeSelect
        : modes.find(button => button.dataset.shogiMode === mode);
      modeControl?.focus();
    }
  }

  for (const button of modes) button.addEventListener('click', () => {
    const mode = button.dataset.shogiMode;
    if (state.mode !== mode) openMode({ mode });
  }, { signal });
  modeSelect.addEventListener('change', () => {
    if (state.mode !== modeSelect.value) openMode({ mode: modeSelect.value });
  }, { signal });
  matchSelect.addEventListener('change', () => {
    state.matches[state.mode] = matchSelect.value;
    setStarts();
    newMatch();
  }, { signal });
  startSelect.addEventListener('change', () => {
    state.starts[entry.id] = startSelect.value;
    newMatch();
  }, { signal });
  level.addEventListener('input', () => {
    state.level = Number(level.value);
    get('level-value').textContent = `${state.level} / 10`;
    level.setAttribute('aria-valuetext', `${state.level} out of 10`);
  }, { signal });
  choices.addEventListener('click', event => {
    const move = event.target.closest('[data-move]')?.dataset.move;
    if (move) { board.focus(); commit(move); }
  }, { signal });
  function recentReplyChoice() {
    const previous = match.positions.at(-2);
    if (!previous || previous.turn === playerSide()) return false;
    const { step } = progressForMoves(learn.line, match.moves.slice(0, -1));
    return !!step?.alternatives?.length;
  }

  function startLessonNavigation(message) {
    cancel();
    clearSelection();
    showPlayedArrow = false;
    const current = new AbortController();
    navigation = current;
    busy = message;
    const grid = get('grid');
    const bounds = grid.getBoundingClientRect();
    if (bounds.top >= window.innerHeight || bounds.bottom <= 0) grid.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    board.focus();
    refresh();
    return current;
  }

  function finishLessonNavigation(current) {
    if (navigation !== current) return false;
    navigation = undefined;
    busy = '';
    return true;
  }

  const lessonMotion = () => settings.animateMoves && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateLessonStep(move, side, reverse, duration, update) {
    const origin = reverse ? board.beforeRewind(move) : board.before(move, side);
    update();
    refresh();
    return reverse ? board.rewind(move, side, origin, duration) : board.animate(move, origin, true, duration);
  }

  async function reviewPosition(target, { resume = false } = {}) {
    if (!learning() || !open || navigation || signal.aborted ||
        !Number.isInteger(target) || target < 0 || target > match.moves.length) return;
    reviewPly ??= match.moves.length;
    const current = startLessonNavigation('Reviewing moves…');
    try {
      await visitLessonPly(reviewPly, target, {
        signal: current.signal, motion: lessonMotion(),
        showPly(ply, duration) {
          if (!duration) { reviewPly = ply; return; }
          const reverse = ply < reviewPly;
          const moveIndex = (reverse ? reviewPly : ply) - 1;
          return animateLessonStep(match.moves[moveIndex], match.positions[moveIndex].turn, reverse, duration,
            () => { reviewPly = ply; });
        },
      });
    } finally {
      if (finishLessonNavigation(current)) {
        if (resume) reviewPly = undefined;
        refresh();
        if (resume) schedule();
      }
    }
  }

  async function rewindLesson(prefix, { reply, chooseReply = false } = {}) {
    if (!learning() || !open || navigation || reviewing() || signal.aborted) return;
    revealed = false;
    choosingReply = false;
    state.active.lessonReplyEngine = undefined;
    const current = startLessonNavigation('Rewinding moves…');
    try {
      await visitLessonPosition(match, prefix, {
        signal: current.signal, motion: lessonMotion(),
        animateStep(move, reverse, duration) {
          const side = reverse ? match.positions.at(-2).turn : match.position.turn;
          return animateLessonStep(move, side, reverse, duration, () => reverse ? match.back() : match.play(move));
        },
      });
      if (reply && !current.signal.aborted) {
        busy = 'Waiting for the opponent’s reply…';
        refresh();
        await waitForLessonReply(current.signal);
      }
    } finally {
      if (finishLessonNavigation(current)) {
        paused = chooseReply;
        choosingReply = chooseReply;
        refresh();
      }
    }
    if (reply && !current.signal.aborted) commit(reply);
  }

  function retryLesson({ returnToReply = false } = {}) {
    const practicePly = exploring ? -1 : lessonProgress().practicePly;
    const chooseReply = practicePly < 0 && returnToReply && recentReplyChoice();
    const target = practicePly >= 0 ? practicePly : chooseReply ? match.moves.length - 1
      : match.positions.slice(0, -1).findLastIndex(position => position.turn === playerSide());
    if (target >= 0) rewindLesson(match.moves.slice(0, target), { chooseReply });
  }

  function lessonLine() {
    return { match, paused, choosingReply, revealed, exploring, lessonReplyEngine: state.active.lessonReplyEngine };
  }

  function activateLessonLine(line) {
    cancel();
    clearSelection();
    reviewPly = undefined;
    showPlayedArrow = false;
    ({ match, paused, choosingReply, revealed, exploring } = line);
    state.active.match = match;
    state.active.lessonReplyEngine = line.lessonReplyEngine;
    board.focus();
    refresh();
    schedule();
  }

  function tryLessonFromHere() {
    if (!learning() || !reviewing() || navigation || match.positions[reviewPly].turn !== playerSide()) return;
    const fork = match.forkAt(reviewPly);
    if (fork.outcome) return;
    const comparison = state.active.lessonComparison;
    state.active.lessonComparison = { trial: true, inactive: comparison?.trial ? comparison.inactive : lessonLine() };
    activateLessonLine({ match: fork, paused: false, choosingReply: false, revealed: false,
      exploring: !learn.progress(fork).step, lessonReplyEngine: undefined });
  }

  function switchLessonLine() {
    const comparison = learning() && state.active.lessonComparison;
    if (!comparison || navigation) return;
    state.active.lessonComparison = { trial: !comparison.trial, inactive: lessonLine() };
    activateLessonLine(comparison.inactive);
  }
  action.addEventListener('click', () => {
    board.focus();
    if (learning()) {
      if (navigation) return;
      if (reviewing()) return;
      if (exploring) {
        if (failure || paused) { paused = false; requestMove({ lessonReply: true }); }
        return;
      }
      const { step, practicePly } = lessonProgress();
      if (practicePly >= 0) {
        const next = reviewedPractice(learn.lesson.id, match.moves, practicePly)?.next;
        if (paused && !match.outcome && (match.moves.length === practicePly + 1 || next)) {
          paused = false;
          refresh();
          schedule();
        } else retryLesson();
      }
      else if (busy) return;
      else if (!step) learn.nextExample();
      else if (match.position.turn === playerSide()) {
        if (revealed) commit(step.usi);
        else {
          revealed = true;
          clearSelection();
          refresh();
        }
      } else if (paused && step) commit(step.usi);
      return;
    }
    if (failure) { requestMove(); return; }
    if (expectsResignation()) { match.resignCpu(); refresh(); return; }
    if (hint) { playDestination([hint]); return; }
    if (guidance().length) { commit(guidance()[0]); return; }
    if (canSuggest()) requestMove({ suggest: true });
    else enterMirror();
  }, { signal });
  alternate.addEventListener('click', () => {
    if (match.position.turn === 'b' && match.positions.at(-2)?.turn === 'w') match.back();
    board.focus();
    enterMirror();
  }, { signal });
  back.addEventListener('click', () => {
    if (reviewing()) return;
    if (learning()) { retryLesson({ returnToReply: learn.usesGuidedReplies }); return; }
    if (practice() && !settings.allowUndo) return;
    cancel();
    clearSelection();
    showPlayedArrow = false;
    if (practice()) match.undoTurn();
    else { match.back(); paused = true; }
    refresh();
  }, { signal });
  reviewPrevious.addEventListener('click', () => reviewPosition(reviewPly - 1), { signal });
  reviewNext.addEventListener('click', () => reviewPosition(reviewPly + 1), { signal });
  reviewFork.addEventListener('click', tryLessonFromHere, { signal });
  reviewReturn.addEventListener('click', () => reviewPosition(match.moves.length, { resume: true }), { signal });
  reviewSwitch.addEventListener('click', switchLessonLine, { signal });
  reviewRestart.addEventListener('click', () => newMatch(), { signal });
  restart.addEventListener('click', () => newMatch(), { signal });
  root.addEventListener('keydown', event => {
    if (training() || event.key !== 'Escape' || event.defaultPrevented) return;
    board.cancelInput();
    if (navigation) {
      event.preventDefault();
      cancel();
      refresh();
      return;
    }
    const checkingMove = busy === CHECKING_MOVE;
    if (checkingMove) cancel();
    if (!checkingMove && !selected && !specific.length && !moveNotice) return;
    if (isPromotionChoice(specific)) board.focus(parseUsi(specific[0]).to);
    clearSelection();
    refresh();
  }, { signal });
  function setOpen(value) {
    if (open === value) return;
    open = value;
    if (open) {
      if (training()) dojo.setOpen(true);
      else {
        setWorkspace();
        refresh();
        if (learning() && !match.moves.length) learn.openIntro();
        schedule();
      }
    } else {
      closeToolbar();
      closeAbout();
      glossary.closeGlossary({ restoreFocus: false });
      learn.closeIntro();
      squareReferences.clear();
      dojo.setOpen(false);
      setWorkspace();
      stopMatch();
      if (learning()) Object.assign(state.active, { paused, revealed, choosingReply, exploring });
    }
  }
  signal.addEventListener('abort', () => setOpen(false), { once: true });
  setControls();
  newMatch({ resume: true });
  setOpen.applyRoute = search => {
    const params = new URLSearchParams(search);
    const lesson = params.get('dojo-lesson');
    const library = params.get('dojo-library');
    const libraryRoute = params.has('dojo-library');
    const requested = params.get('shogi');
    const mode = lesson || libraryRoute ? 'dojo' : requested === 'free' ? 'practice' : requested;
    if (!modes.some(button => button.dataset.shogiMode === mode)) return;
    const matchId = MODES[mode]?.find(item => item.id === params.get('shogi-match'))?.id;
    if (state.mode !== mode || (matchId && state.matches[mode] !== matchId)) openMode({ mode, matchId });
    if (lesson) {
      const step = params.get('dojo-step');
      const phase = step === 'try' || step === 'drill' ? step : 'idea';
      dojo.openCourse(lesson, { phase });
    } else if (library) dojo.openLibraryLesson(library);
    else if (libraryRoute) dojo.openLibraryHome();
  };
  return setOpen;
}

if (typeof document !== 'undefined' && document.currentScript) document.currentScript.mountShogiBoard = mountShogiBoard;
