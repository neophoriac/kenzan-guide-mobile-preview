import catalogue from '../../data/shogi/routes.json';
import { createBoardView, moveLabel } from './board-view.mjs';
import { applyShogiArtwork, isArtworkPreference } from './artwork.mjs';
import { mountShogiAbout } from './about-view.mjs';
import { mountShogiBoardLayout } from './board-layout.mjs';
import { mountSquareReferences, setSquareText } from './square-reference.mjs';
import { mountShogiToolbar } from './toolbar.mjs';
import { mountShogiBoardTools } from './board-tools.mjs';
import { mountShogiPhoneLayout } from './phone-layout.mjs';
import { mountTaskCardExtras } from './task-card-extras.mjs';
import { resolveShogiMode } from './mode.mjs';
import { createShogiPreferences, KENZAN_CONTROL_FIELDS, selectedKenzanTuning } from './preferences.mjs';
import { mountShogiPreferences } from './preferences-view.mjs';
import { mountKenzanSetup } from './kenzan-setup-view.mjs';
import { createFreePlaySaves } from './free-play-saves.mjs';
import { mountFreePlaySaveView } from './free-play-save-view.mjs';
import { ShogiMatch } from './match.mjs';
import { mountDojoGlossary } from './dojo/glossary.mjs';
import { mountDojoWorkspace } from './dojo/workspace.mjs';
import { mountDojoSquareReferences } from './dojo/square-text.mjs';
import { lessons as learnLessons, lessonProgress as progressForMoves } from './learn/catalogue.mjs';
import { lookupReply } from './learn/practice-reply.mjs';
import { createPracticeEngine } from './practice-client.mjs';
import { KENZAN_NAME } from './engine-names.mjs';
import { packNativeStart } from './kenzan-engine.mjs';
import { loadRankedEngine } from './ranked-client.mjs';
import { mountSearchReport } from './search-report-view.mjs';
import { isInCheck, legalMoves, parseUsi, pieceAt, START_SFEN, toSfen } from './rules.mjs';

const FREE = { id: 'free', name: 'General CPU', startingSides: ['b', 'w'] };
const MODES = { challenge: catalogue.challenges, ranked: catalogue.opponents,
  practice: [FREE, ...catalogue.challenges, ...catalogue.opponents] };
const CHECKING_MOVE = 'Checking move…';
const ROUTE_TASKS = [
  'Match over', 'Did the CPU resign?', 'Which CPU move did you see?', 'The recorded route ends here.',
  'Enter the CPU’s move', 'Enter your move', 'Promote this piece?', 'Promoted silver 8h × 8i',
].map(task => 'Turn 500 · CPU’s turn\n' + task);
const FREE_PLAY_TASKS = ['Match over', 'Turn 500 · Your turn', 'Turn 500 · CPU’s turn'];

function options(items) {
  const fragment = document.createDocumentFragment();
  for (const { id, name, rank } of items) fragment.append(new Option(rank ? `${name} · ${rank}` : name, id));
  return fragment;
}

function opponentOptions(mode) {
  if (mode !== 'practice') return options(MODES[mode]);
  const fragment = options([FREE]);
  for (const [label, entries] of [['Challenges', MODES.challenge], ['Ranked opponents', MODES.ranked]]) {
    const group = document.createElement('optgroup');
    group.label = label;
    group.append(options(entries));
    fragment.append(group);
  }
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
  if (outcome.reason === 'move-limit') return 'Move limit reached. You win.';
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
  const choices = get('choices');
  const engineStatus = get('engine');
  const progressBox = get('search-progress');
  const progressBar = progressBox.querySelector('progress');
  const progressDetail = get('search-detail');
  const searchReport = get('search-report');
  const renderSearchReport = mountSearchReport(searchReport);
  const preferences = createShogiPreferences();
  state.mode = resolveShogiMode(state.mode ?? state.tab) ?? preferences.startingMode ?? 'challenge';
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
  let specific = [];
  let hint;
  let hintError = '';
  let moveNotice = '';
  let busy = '';
  let failure = '';
  let engineName;
  let open = true;
  let work;
  let showPlayedArrow = true;
  let searchingForHint = false;
  let timer;
  let generation = 0;
  let native;
  let searchProgress;
  let searchPosition;
  let inspectedPosition;
  let inspectedMoves;
  const training = () => state.mode === 'dojo';
  const practiceEngine = createPracticeEngine();
  let settings = preferences.get();
  applyShogiArtwork(root, settings);
  const workspace = get('workspace');
  const table = workspace.querySelector('.shogi-table');
  const progress = { box: progressBox, element: progressBar };
  const mainWorkspace = { workspace, table, bezel: table.querySelector('.shogi-board-bezel'),
    grid: get('grid'), cpuHand: get('cpu-hand'), instruction: get('instruction'),
    response: workspace.querySelector('.shogi-move-panel'),
    phone: {
      legend: get('board-legend'),
      responseText: phoneResponse,
      actions: phoneActions,
      // Route choices behave like Dojo answers: every one in the peek, with its letter shortcut.
      choices: () => choices.hidden ? [] : [...choices.querySelectorAll('button')],
      choiceLabel: 'Moves to choose from',
      progress,
    },
    taskCard: { reply: taskCardReply, progress },
  };
  const taskNode = workspace.querySelector('[data-shogi-task-text]');
  const pageTop = root.querySelector('.shogi-page-top');
  const tools = root.querySelector('.shogi-tools');
  const layout = mountShogiBoardLayout(root, signal);
  layout.setInstructionPlacement(settings.instructions);
  const phoneLayout = mountShogiPhoneLayout(root, tools, signal);
  const taskCardExtras = mountTaskCardExtras(root, signal);
  taskCardExtras.setInstructionPlacement(settings.instructions);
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
      mainWorkspace.instructionTasks = practice() ? FREE_PLAY_TASKS : ROUTE_TASKS;
    }
    phoneLayout.setWorkspace(active);
    layout.setActiveWorkspace(active);
    taskCardExtras.setWorkspace(active);
  }

  function latestResponse() {
    for (const name of ['message', 'last', 'help', 'engine']) {
      const element = get(name);
      if (!element.hidden && element.textContent.trim()) return element;
    }
  }

  function phoneResponse() {
    return latestResponse()?.textContent.trim() ?? '';
  }

  function taskCardReply() {
    const element = latestResponse();
    // While the CPU searches, its progress and candidate read beside the card's progress line.
    const searching = !progressBox.hidden;
    const searchText = searching ? [progressDetail, ...searchReport.querySelectorAll('p')]
      .filter(node => !node.hidden && !node.closest('[hidden]')).map(node => node.textContent.trim()).filter(Boolean) : [];
    if (!element && !searchText.length) return { text: '' };
    const label = !element || engineStatus === element ? '' : engineStatus.textContent.trim();
    const sources = !element || searchText.length ? [] : label ? [element, engineStatus.parentElement] : [element];
    // The task already says it is the CPU's turn, so a search leads with its progress.
    const text = searchText.length ? searchText.join(' · ') : element.textContent.trim();
    return { text, label, sources, panelOnly: searching ? [progressBox, searchReport] : [] };
  }

  function phoneActions() {
    const choose = buttons => buttons.filter(button => !button.hidden);
    const [main = restart] = practice() ? [restart] : choose([action]);
    const extras = practice() ? choose([back, action]) : choose([alternate, back]);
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
  const nativePractice = () => practice() && entry !== FREE;
  const enginePreference = (suggest = false) => suggest || !practice() ? settings.suggestionEngine : settings.freeEngine;
  function canSuggest() {
    if (match.position.turn !== 'b') return false;
    return practice() ? nativePractice() && settings.rankedHints : mirror;
  }
  const guidance = () => practice() || mirror ? [] : match.routeMoves;
  const expectsResignation = () => !practice() && !mirror && match.recordedResignation;
  const turnLabel = () => match.position.turn === 'b' ? 'Your turn' : 'CPU’s turn';
  const originMoves = () => selected ? match.legal.filter(move => move.startsWith(selected)) : [];

  function applyPreferences(name, nextSettings) {
    settings = nextSettings;
    if (isArtworkPreference(name)) {
      applyShogiArtwork(root, settings);
      return;
    }
    if (name === 'instructions') {
      layout.setInstructionPlacement(settings.instructions);
      taskCardExtras.setInstructionPlacement(settings.instructions);
    }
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
    searchingForHint = false;
    searchProgress = undefined;
    searchPosition = undefined;
    busy = '';
    failure = '';
    engineName = undefined;
    if (nativePractice()) {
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
    if (training()) engineStatus.textContent = '';
    dojo.setOpen(training() && open);
    if (training()) {
      renderSaves(false);
      renderKenzanSetup(false);
      return;
    }
    setWorkspace();
    get('match-label').textContent = state.mode === 'challenge' ? 'Challenge' : 'Opponent';
    matchSelect.replaceChildren(opponentOptions(state.mode));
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
    get('no-hand-rule').hidden = entry.capturesToHand !== false;
    get('disposition').hidden = !entry.disposition;
    setSquareText(get('disposition-text'), entry.disposition ?? '');
    get('level-value').textContent = `${state.level} / 10`;
    level.setAttribute('aria-valuetext', `${state.level} out of 10`);
  }

  function newMatch({ resume = false, resetNative = false } = {}) {
    if (training()) return;
    cancel();
    showPlayedArrow = true;
    practiceEngine.dispose();
    if (native && (resetNative || !practice() || entry === FREE)) { native.dispose(); native = undefined; }
    clearSelection();
    const start = startPosition(entry, startSelect.value);
    const key = `${state.mode}/${entry.id}/${startSelect.value}`;
    const cached = resume && state.active?.key === key ? state.active : null;
    paused = cached?.paused ?? false;
    match = cached?.match ?? new ShogiMatch(start.sfen, {
      capturesToHand: entry.capturesToHand, lines: practice() ? [] : start.lines,
      retailRepetition: nativePractice(),
    });
    mirror = cached?.mirror ?? (!practice() && !start.lines.length);
    seed = cached?.seed ?? Math.floor(Math.random() * 0x80000000);
    state.active = { key, match, seed, mirror };
    refresh();
    schedule();
  }

  function showChoices(moves) {
    choices.hidden = !moves.length;
    const labels = moves.map(move => moveLabel(match.position, move));
    const key = JSON.stringify([match.position.moveNumber, moves, labels]);
    if (choices.dataset.moves === key) return;
    choices.dataset.moves = key;
    // Same pattern as the Dojo answers: a letter chip that is also the keyboard shortcut.
    choices.replaceChildren(...moves.map((move, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.move = move;
      const key = String.fromCharCode(65 + index);
      const letter = document.createElement('span');
      letter.setAttribute('data-shogi-choice-letter', '');
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = key;
      const text = document.createElement('span');
      text.setAttribute('data-shogi-choice-label', '');
      setSquareText(text, labels[index], true);
      button.setAttribute('aria-keyshortcuts', key);
      button.title = `Shortcut: ${key}`;
      button.replaceChildren(letter, text);
      return button;
    }));
  }

  function refreshEngine() {
    let label = 'Recorded route';
    if (nativePractice() && !searchingForHint) {
      label = `Opponent · ${KENZAN_NAME}`;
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
    if (busy || failure || outcome || isPromotionChoice(specific)) return [];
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
    const move = side === match.position.turn ? destinationsFor(playableMoves(), origin) : new Set();
    if (side === 'b' || match.outcome || isPromotionChoice(specific)) return move.size ? { move } : null;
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
    if (!specific.includes(move) || !isPromotionChoice(specific) || match.outcome) return;
    board.focus(parseUsi(move).to);
    commit(move, { animate: false });
  }

  function refresh() {
    root.toggleAttribute('data-shogi-piece-names', settings.pieceNames);
    if (training()) { squareReferences.clear(); dojo.refresh(); return; }
    const generalPlay = practice() && entry === FREE;
    const kenzanOpponent = generalPlay && settings.freeEngine === 'kenzan';
    const kenzanHints = settings.suggestionEngine === 'kenzan' &&
      (mirror || (nativePractice() && settings.rankedHints));
    get('level-label').hidden = !generalPlay || kenzanOpponent;
    renderKenzanSetup(kenzanOpponent || kenzanHints);
    refreshEngine();
    renderProgress();
    renderSaves(practice());
    const position = match.position;
    const outcome = match.outcome;
    get('finished').querySelector('input').checked = outcome?.winner === 'b';
    boardTools.update(match, position, 'b', match.moves.length);
    const route = guidance();
    let title = '';
    let help = '';
    let primary = '';
    let preview;
    let targets = [];
    let choiceMoves = [];
    let handSide;
    const canCorrect = !practice() && !mirror && (position.turn === 'w' || match.positions.at(-2)?.turn === 'w');
    const status = outcome ? 'Match over' : `Turn ${Math.ceil(position.moveNumber / 2)} · ${turnLabel()}`;
    if (outcome) {
      title = summary(outcome);
      if (!practice() && !mirror) help = 'Route complete.';
    } else if (busy) {
      title = busy;
      if (busy === 'Kenzan’s CPU is thinking…') help = settings.allowUndo
        ? 'You can restart or undo while it thinks.'
        : 'You can restart while it thinks.';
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
      help = 'Choose Promote or Keep on the board.';
      preview = undefined;
      primary = '';
    }
    const move = practice() || outcome || busy || failure ? '' : title;
    setSquareText(taskNode, [status, move].filter(Boolean).join('\n'));
    for (const [name, value] of [['message', move ? '' : title], ['help', help]]) {
      const node = get(name);
      setSquareText(node, value);
      node.hidden = !value;
    }
    action.hidden = !primary;
    setSquareText(get('advance-label'), primary, true);
    alternate.hidden = !canCorrect || !!outcome || busy === 'Moving piece…';
    get('back-label').textContent = practice() ? 'Undo move' : 'Back';
    back.hidden = practice() && !settings.allowUndo;
    back.disabled = practice() ? !match.canUndoTurn : !match.lastMove;
    const last = get('last');
    last.hidden = !match.lastMove;
    if (!last.hidden) {
      const prior = match.positions.at(-2);
      setSquareText(last, `${prior.turn === 'b' ? 'You' : 'CPU'} played ${moveLabel(prior, match.lastMove)}.`);
    }
    const moves = playableMoves(outcome, route);
    const movableOrigins = new Set(moves.map(moveOrigin));
    const shownMove = settings.showLastMove && showPlayedArrow ? match.lastMove : undefined;
    board.render(position, { preview, lastMove: shownMove, options: targets, selected,
      captureSide: handSide ?? (movableOrigins.size ? position.turn : undefined), movableOrigins,
      promotion, squareMarks: boardTools.marks() });
    showChoices(promotion ? [] : choiceMoves);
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
    if (busy || failure || match.outcome) return;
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
    if (practice() ? match.position.turn !== 'b' : !mirror) return;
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

  function nativeRequest(requestSignal) {
    return { opponentId: entry.id, profile: entry.profile, sfen: toSfen(match.position),
      initialPosition: packNativeStart(match.positions[0]), history: [...match.moves],
      starts: match.positions[0].turn, seed, signal: requestSignal };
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
    if (!nativePractice() || match.moves.length < 5) acceptDestination(moves, from);
    else checkNativeMove(moves, from);
  }

  async function checkNativeMove(moves, from) {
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
      rejection = await client.previewMove({ ...nativeRequest(current.signal), move: moves[0] });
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
    if (signal.aborted || !open || busy || !match.legal.includes(move)) return;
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

  async function requestMove({ suggest = false } = {}) {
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
    const useNative = !suggest && nativePractice();
    busy = useNative ? 'Starting Kenzan’s CPU…' : suggest ? 'Looking for a move…' : 'CPU is thinking…';
    refresh();
    try {
      let move;
      if (useNative) {
        const client = await rankedEngine(active);
        if (!active()) return;
        busy = 'Kenzan’s CPU is thinking…';
        refresh();
        move = await client.chooseMove({ ...nativeRequest(current.signal), retailRepetition: true, onProgress });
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
    if (training() || !open || busy || match.outcome || signal.aborted) return;
    if (match.position.turn === 'b') return;
    if (practice()) requestMove();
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
  action.addEventListener('click', () => {
    board.focus();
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
    if (practice() && !settings.allowUndo) return;
    cancel();
    clearSelection();
    showPlayedArrow = false;
    if (practice()) match.undoTurn();
    else { match.back(); paused = true; }
    refresh();
  }, { signal });
  restart.addEventListener('click', () => newMatch(), { signal });
  // A, B… pick a listed move, as in the Dojo. They only work while focus is on the board, the
  // hands or the move panel (WCAG 2.1.4: shortcuts active only when their component has focus),
  // never with a modifier, a held key, or inside a field, the settings, a dialog or the phone card.
  workspace.addEventListener('keydown', event => {
    if (training() || choices.hidden || event.defaultPrevented || event.repeat) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !/^[a-z]$/i.test(event.key)) return;
    if (event.target.closest?.('input, select, textarea, [contenteditable], details[open], dialog, [role="dialog"]')) return;
    const key = event.key.toUpperCase();
    const button = [...choices.querySelectorAll('button')].find(item => item.getAttribute('aria-keyshortcuts') === key);
    if (!button) return;
    event.preventDefault();
    button.click();
  }, { signal });
  root.addEventListener('keydown', event => {
    if (training() || event.key !== 'Escape' || event.defaultPrevented) return;
    board.cancelInput();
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
        schedule();
      }
    } else {
      closeToolbar();
      closeAbout();
      glossary.closeGlossary({ restoreFocus: false });
      squareReferences.clear();
      dojo.setOpen(false);
      setWorkspace();
      stopMatch();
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
    const mode = lesson || libraryRoute ? 'dojo' : resolveShogiMode(requested);
    if (!mode) return;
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
