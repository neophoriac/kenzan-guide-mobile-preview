import { hasLibraryPrefix } from './library-itinerary.mjs';

// The record owns credit. A demonstrated mistake or engine trial borrows its
// positions through a separate match, which can be discarded without rewinding.
export function createLibrarySession(lesson, { ShogiMatch, onComplete = () => {} }) {
  let line;
  let path;
  let mode;
  let record;
  let trial;
  let branchMatch;
  let branch;
  let credit;
  let awarded;
  let entryPly;
  let visitedPly;
  let excerptRow;

  const moves = () => path?.moves ?? line.moves;
  const ply = () => record.moves.length - line.leadIn.length;
  const localHistory = () => record.moves.slice(line.leadIn.length);
  const expected = () => moves()[ply()];
  const completionId = () => path?.completionId ?? line.completionId;
  const active = () => trial ?? branchMatch ?? record;
  const done = () => !branch && !trial && ply() === moves().length;
  const learnerTurn = () => record.position.turn === line.learnerSide;
  const pendingReply = () => mode === 'play' && !branch && !trial && !learnerTurn() && Boolean(expected());

  function settle() {
    branch = undefined;
    branchMatch = undefined;
    trial = undefined;
  }

  function markEnding() {
    if (ply() === moves().length && (path?.outcome ?? line.outcome) === 'resignation') record.resignCpu();
  }

  function seek(target) {
    if (target < ply()) record = record.forkAt(line.leadIn.length + target);
    while (ply() < target) record.play(expected());
    markEnding();
  }

  function load(target, targetPath, position, qualification, tacticRow) {
    settle();
    line = target;
    path = targetPath;
    credit = qualification;
    awarded = false;
    entryPly = visitedPly = position;
    excerptRow = tacticRow;
    record = new ShogiMatch(line.rootSfen, { capturesToHand: line.capturesToHand });
    for (const move of line.leadIn) record.play(move);
    seek(position);
  }

  function replyTarget(reply) {
    const decision = lesson.decisions[reply.decision.id];
    const choice = decision?.choices.find(candidate => candidate.id === reply.choice.id);
    if (!choice || decision.choices.length < 2) throw new RangeError('Unknown Library reply');
    const line = lesson.lines[choice.rowId];
    const path = lesson.paths[choice.pathId];
    const ply = decision.ply - 1;
    return { line, path, ply, prefix: [...line.leadIn, ...decision.prefix], completionId: choice.completionId };
  }

  function open(rowId = lesson.primary, { atPly, mode: nextMode = 'play', reply, fromTactic } = {}) {
    if (reply) {
      const target = replyTarget(reply);
      mode = nextMode;
      load(target.line, target.path, target.ply, target.completionId);
      return;
    }
    const target = lesson.lines[rowId];
    if (!target) throw new RangeError('Unknown Library line');
    if (atPly !== undefined && (!Number.isInteger(atPly) || atPly < 0 || atPly > target.moves.length)) {
      throw new RangeError('Invalid Library review ply');
    }
    mode = nextMode;
    load(target, undefined, atPly ?? target.checkpoint, atPly === undefined && !fromTactic,
      fromTactic ? rowId : undefined);
  }

  function commit(move) {
    record.play(move);
    visitedPly = Math.max(visitedPly, ply());
    markEnding();
    if (done() && !awarded && (credit === true || credit === completionId())) {
      awarded = true;
      onComplete(completionId());
    }
  }

  function findBinding(entries, move, history) {
    for (let row = line; row; row = lesson.lines[row.parentRowId]) {
      const entry = entries.find(item => item.rowId === row.rowId && item.move === move &&
        item.ply === history.length + 1 && hasLibraryPrefix(history, item.prefix));
      if (entry) return entry;
      if (row.selectable || history.length + 1 >= row.forkPly) break;
    }
  }

  function play(move) {
    if (trial) {
      if (trial.outcome || trial.position.turn !== line.learnerSide || !trial.legal.includes(move)) return false;
      trial.play(move);
      return 'trial';
    }
    if (mode !== 'play' || !learnerTurn() || branch || done() || !record.legal.includes(move)) return false;
    if (move === expected()) {
      commit(move);
      return 'accepted';
    }

    const history = localHistory();
    const nextPly = history.length + 1;
    if (path && line.moves[nextPly - 1] === move && hasLibraryPrefix(line.moves, history)) {
      path = undefined;
      visitedPly = ply();
      commit(move);
      return 'accepted';
    }
    const alternativePath = line.type === 'teaching' && lesson.accepted.find(candidate =>
      candidate.ply === nextPly && candidate.moves[nextPly - 1] === move &&
      lesson.lines[candidate.rowId].familyRowId === line.familyRowId && hasLibraryPrefix(candidate.moves, history));
    if (alternativePath) {
      path = alternativePath;
      line = lesson.lines[path.rowId];
      visitedPly = ply();
      commit(move);
      return 'accepted';
    }

    const alternative = findBinding(lesson.alsoWorks, move, history);
    const punishment = alternative ? undefined : findBinding(lesson.punishments, move, history);
    const kind = alternative ? 'alsoWorks' : punishment ? 'punishment' : 'offLine';
    branchMatch = record.forkAt(record.moves.length);
    branchMatch.play(move);
    branch = { kind, rowId: line.rowId, ply: nextPly, move, alternative, punishment, shown: 0 };
    return kind;
  }

  function step(direction) {
    if (mode !== 'watch' || branch || trial) return false;
    if (direction === -1 && ply() > 0) {
      record.back();
      return true;
    }
    if (direction !== 1 || done()) return false;
    commit(expected());
    return true;
  }

  function reply() {
    if (!pendingReply()) return false;
    commit(expected());
    return true;
  }

  function advancePunishment() {
    const move = branch?.punishment?.demonstration[branch.shown];
    if (!move) return false;
    branchMatch.play(move);
    branch.shown++;
    return true;
  }

  function takeBack() {
    if (!branch) return false;
    branch = undefined;
    branchMatch = undefined;
    return true;
  }

  function review(position) {
    if (!Number.isInteger(position) || position < 0 || position > moves().length) return false;
    settle();
    credit = false;
    // A timeline jump remains at the inspected board, including on CPU turns.
    mode = 'watch';
    seek(position);
    visitedPly = Math.max(visitedPly, position);
    return true;
  }

  function fromFirst() {
    load(line, undefined, 0, true);
    return true;
  }

  function startFull() {
    if (!excerptRow) return false;
    open(excerptRow, { mode: 'play' });
    return true;
  }

  // A trial forks from the current position; a game from the start forks from the line's first move.
  // `retail` adjudicates like the ranked game: no repetition draw, and the 500-move limit.
  function startTrial({ fromStart = false, retail = false } = {}) {
    if (trial || branch || !record.legal.length) return false;
    const ply = fromStart ? line.leadIn.length : record.moves.length;
    if (retail) {
      trial = new ShogiMatch(line.rootSfen, { capturesToHand: line.capturesToHand, retailRepetition: true });
      for (const move of record.moves.slice(0, ply)) trial.play(move);
    } else trial = record.forkAt(ply);
    trial.resigned = false;
    return true;
  }

  function leaveTrial() {
    if (!trial) return false;
    trial = undefined;
    return true;
  }

  function trialReply(move) {
    if (!trial || trial.outcome || trial.position.turn === line.learnerSide || !trial.legal.includes(move)) return false;
    trial.play(move);
    return true;
  }

  function setMode(nextMode) {
    if (nextMode !== 'play' && nextMode !== 'watch') throw new RangeError('Unknown Library mode');
    if (mode === nextMode) return false;
    settle();
    mode = nextMode;
    return true;
  }

  function otherReplies(doneIds = []) {
    if (!done()) return [];
    const played = new Set(doneIds);
    const choices = [];
    for (const decision of Object.values(path?.decisions ?? line.decisions)) {
      if (decision.choices.length < 2) continue;
      for (const choice of decision.choices) {
        if (choice.completionId === completionId() || played.has(choice.completionId)) continue;
        choices.push({ decision, choice });
      }
    }
    return choices;
  }

  open();

  return {
    lesson,
    get line() { return line; },
    get path() { return path; },
    get mode() { return mode; },
    get match() { return active(); },
    get record() { return record; },
    get ply() { return ply(); },
    get entryPly() { return entryPly; },
    get visitedPly() { return visitedPly; },
    get fromTactic() { return Boolean(excerptRow); },
    get moves() { return moves(); },
    get expected() { return expected(); },
    get pendingReply() { return pendingReply(); },
    get branch() { return branch; },
    get trial() { return trial; },
    get done() { return done(); },
    get completionId() { return completionId(); },
    get feedback() {
      if (branch) return branch;
      if (!ply() || trial) return undefined;
      return { kind: 'move', rowId: line.rowId, pathId: path?.pathId, ply: ply(), move: record.lastMove,
        side: record.positions.at(-2).turn };
    },
    open, setMode, play, step, reply, replyTarget, advancePunishment, takeBack, review, fromFirst, startFull, startTrial, leaveTrial, trialReply, otherReplies,
  };
}

