import { libraryManifest, librarySources } from './library-manifest.mjs';

const fingerprint = moves => {
  let hash = 2166136261;
  for (const char of moves.join(' ')) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return (hash >>> 0).toString(36);
};

function sourceMoves(example, lessonProgress, length, expected, choices, id) {
  const selected = new Map();
  for (let index = 0; index < choices.length; index += 2) selected.set(choices[index], choices[index + 1]);
  const moves = [];
  for (let ply = 1; ply <= length; ply++) {
    const { step } = lessonProgress(example, moves);
    const move = selected.get(ply) ?? step?.usi;
    if (!step || (step.usi !== move && !step.alternatives?.some(option => option.usi === move))) {
      throw new Error('Library source ' + id + ' changed at ply ' + ply);
    }
    moves.push(move);
  }
  if (fingerprint(moves) !== expected) throw new Error('Library source span changed for ' + id);
  return moves;
}

function lineSource(id, example, lesson, row, lessonProgress, standard, pinned) {
  const [, , , startKind, , , selector] = row;
  const [, length, expected, ...choices] = selector;
  const rawStart = example.start ?? lesson.start;
  const startSfen = rawStart === 'startpos' ? standard : rawStart;
  const rootSfen = startKind === 'source-position' ? standard : startSfen;
  const leadIn = startKind === 'source-position' ?
    pinned ?? (example.setup ?? lesson.historical?.setup).split(' ') : [];
  return { rootSfen, startSfen, leadIn, capturesToHand: true, learnerSide: lesson.historical?.learnerSide ?? 'b',
    moves: sourceMoves(example, lessonProgress, length, expected, choices, id) };
}

export function libraryPlySide(line, ply) {
  return (line.startTurn === 'b') === (ply % 2 === 1) ? 'b' : 'w';
}

export function hasLibraryPrefix(history, prefix) {
  return history.length >= prefix.length && prefix.every((move, index) => history[index] === move);
}

function buildDecisions(id, item, lines, paths) {
  const decisions = {};
  const positions = new Map();
  const historyKey = (family, prefix) => family + '/' + prefix.join(' ');
  for (const [anchor, plies] of Object.entries(item.anchors ?? {})) {
    const path = paths[anchor];
    const line = lines[path?.rowId ?? anchor];
    const moves = path?.moves ?? line.moves;
    for (const ply of plies) {
      const suffix = anchor + '@p' + ply;
      const decisionId = 'D:' + (path?.id ?? line.id) + '@p' + ply;
      if (libraryPlySide(line, ply) === line.learnerSide) throw new Error('Library opponent ply ' + decisionId + ' is the learner turn');
      const prefix = moves.slice(0, ply - 1);
      const options = item.forks?.[suffix] ?? [[moves[ply - 1]]];
      const choices = options.map(([move, rowId]) => {
        const target = lines[rowId ?? line.rowId];
        const targetMoves = !rowId && path ? path.moves : target.moves;
        if (!targetMoves[ply - 1] || move !== targetMoves[ply - 1] || !hasLibraryPrefix(targetMoves, prefix) ||
            target.startSfen !== line.startSfen || target.familyRowId !== line.familyRowId) {
          throw new Error('Library reply changed for ' + decisionId + '/' + move);
        }
        return { id: decisionId + '/' + move, move, rowId: target.rowId, pathId: rowId ? undefined : path?.pathId,
          completionId: !rowId && path ? path.completionId : target.completionId };
      });
      const decision = { id: decisionId, ply, anchor, prefix, choices };
      const key = historyKey(line.familyRowId, prefix);
      if (positions.has(key)) throw new Error('Duplicate library decision ' + decisionId);
      positions.set(key, decision);
      decisions[decisionId] = decision;
    }
  }
  for (const entry of [...Object.values(lines), ...Object.values(paths)]) {
    const line = lines[entry.rowId];
    entry.decisions = {};
    for (let ply = 1; ply <= entry.moves.length; ply++) {
      if (libraryPlySide(line, ply) === line.learnerSide) continue;
      const decision = positions.get(historyKey(line.familyRowId, entry.moves.slice(0, ply - 1)));
      if (!decision?.choices.some(choice => choice.move === entry.moves[ply - 1])) {
        throw new Error('Unregistered library reply ' + entry.id + '@p' + ply);
      }
      entry.decisions[ply] = decision;
    }
  }
  return decisions;
}

function bindPunishments(id, entries, lines, lookupReply) {
  return entries.map(([rowId, ply, move, history, demoFingerprint]) => {
    const prefix = lines[rowId].moves.slice(0, ply - 1);
    const reply = lookupReply(id, [...prefix, move], ply - 1);
    const demonstration = reply && [reply.reply, ...(reply.continuation ?? []).map(step => step.move)];
    if (fingerprint(prefix) !== history || !demonstration || fingerprint(demonstration) !== demoFingerprint) {
      throw new Error('Library punishment changed for ' + id + ':' + rowId + '@p' + ply + '/' + move);
    }
    return { rowId, ply, move, prefix, demonstration };
  });
}

function bindRecognitions(id, entries, lines) {
  return entries.map(([rowId, ply, move, expected, history]) => {
    const line = lines[rowId];
    const prefix = line.moves.slice(0, ply - 1);
    if (fingerprint(prefix) !== history || line.moves[ply - 1] !== expected) {
      throw new Error('Library recognition changed for ' + id + ':' + rowId + '@p' + ply + '/' + move);
    }
    return { rowId, ply, move, expected, prefix };
  });
}

const authoredFrom = { 'E12:t-second-rook-check': 3, 'E20:t-king-escape': 5 };

export function createLibraryItinerary(learnLessons, lessonProgress, lookupReply, nativeRows, standard) {
  const learn = new Map(learnLessons.map(lesson => [lesson.id, lesson]));
  const itinerary = {};
  for (const [id, item] of Object.entries(libraryManifest)) {
    const original = learn.get(id);
    const examples = [original, ...(original?.variations ?? [])];
    const paths = {};
    const lines = {};
    for (const row of item.rows) {
      const [rowId, type, outcome, startKind, checkpoint, sourceRefs, selector, forkAnchor, forkPly, separate] = row;
      const fullId = id + ':' + rowId;
      const example = examples[selector?.[0]];
      const source = selector ? lineSource(fullId, example, original, row, lessonProgress, standard, item.pinnedLeadIn) :
        { ...nativeRows[fullId], leadIn: [], startSfen: nativeRows[fullId].rootSfen };
      if (!selector && (source.checkpoint !== checkpoint || source.outcome !== outcome)) throw new Error('Library route changed for ' + fullId);
      const parentPath = item.accepted?.find(path => path[0] === forkAnchor);
      const parentRowId = parentPath?.[1] ?? forkAnchor;
      const familyRowId = !parentRowId || separate ? rowId : lines[parentRowId].familyRowId;
      const [, startTurn, , firstMove] = source.startSfen.split(' ');
      const from = Number(firstMove);
      lines[rowId] = { ...source, id: fullId, rowId, type, outcome, startKind, checkpoint, startTurn,
        parentRowId, parentPathId: parentPath?.[0], forkPly, familyRowId, selectable: !parentRowId || Boolean(separate),
        completionId: 'C:' + fullId, firstMove: from,
        sources: sourceRefs.map(index => librarySources[index]),
        source: source.source ?? { from, to: from + source.moves.length - 1,
          authoredFrom: authoredFrom[fullId] && from + authoredFrom[fullId] - 1 },
        accepted: [],
      };
    }
    for (const [pathId, rowId, ply, outcome, completionRowId, length, expected, ...choices] of item.accepted ?? []) {
      const sourceRow = item.rows.find(row => row[0] === rowId);
      const fullId = id + '/' + pathId;
      const moves = sourceMoves(examples[sourceRow[6][0]], lessonProgress, length, expected, choices, fullId);
      const completionId = lines[completionRowId].completionId;
      const path = { id: fullId, pathId, rowId, ply, moves, completionId, outcome, sources: lines[rowId].sources };
      paths[pathId] = path;
      lines[rowId].accepted.push(path);
    }
    itinerary[id] = { id, topic: item.topic, primary: 'main', lines, paths,
      completionIds: Object.values(lines).map(line => line.completionId), accepted: Object.values(paths),
      decisions: buildDecisions(id, item, lines, paths),
      punishments: bindPunishments(id, item.punishments ?? [], lines, lookupReply),
      alsoWorks: bindRecognitions(id, item.alsoWorks ?? [], lines),
    };
  }
  return itinerary;
}

