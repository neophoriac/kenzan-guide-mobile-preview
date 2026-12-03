import pieces from './copy/library/pieces.mjs';
import openings from './copy/library/openings.mjs';
import castles from './copy/library/castles.mjs';
import middle from './copy/library/middle.mjs';
import endgame from './copy/library/endgame.mjs';
import kenzan from './copy/library/kenzan.mjs';
import classics from './copy/library/classics.mjs';
import ladderA from './copy/library/ladder-a.mjs';
import ladderB from './copy/library/ladder-b.mjs';
import ladderC from './copy/library/ladder-c.mjs';
import ladderD from './copy/library/ladder-d.mjs';
import sources from './copy/library/sources.mjs';
import ladderPrep from './copy/library/ladder-prep.mjs';
import { hasLibraryPrefix } from './library-itinerary.mjs';

export const libraryCopy = { ...pieces, ...openings, ...castles, ...middle, ...endgame, ...kenzan, ...classics,
  ...ladderA, ...ladderB, ...ladderC, ...ladderD };

// The goal of a route's phase, shown when a game against the opponent leaves the route.
export const ladderGoal = (opponentId, rowId, phase) => ladderPrep[opponentId]?.routes[rowId]?.goals[phase];
export const ladderPrepCopy = opponentId => ladderPrep[opponentId];

export const librarySourceTitle = ({ title, url }) => sources.titles[url] ?? title;
export const libraryRecordYear = record => record?.event.match(/\b\d{4}\b/)?.[0];

const moveKey = (ply, move) => `${ply} ${move}`;
const acceptedText = (copy, pathId, key) => copy?.accepted?.[`${pathId} ${key}`];

function withExplanation(text, base) {
  return typeof text === 'string' ? { ask: base?.ask, say: text, label: base?.label } : text ?? base;
}

export function lineMoveCopy(lesson, row, ply, move = row.moves[ply - 1]) {
  if (!move || move !== row.moves[ply - 1]) return undefined;
  const lines = libraryCopy[lesson.id]?.lines;
  const key = moveKey(ply, move);
  const text = lines?.[row.rowId];
  if (text?.moves[key]) return text.moves[key];

  const preferred = text?.shares && ply <= text.shares.through ? text.shares.line : row.parentRowId;
  const prefix = row.moves.slice(0, ply);
  // A reply can inherit an earlier ply from a sibling after their shared path
  // has already left the parent. Match the start and every move through this ply.
  for (const candidate of [lesson.lines[preferred], ...Object.values(lesson.lines)]) {
    if (!candidate || candidate === row) continue;
    const borrowed = lines?.[candidate.rowId]?.moves[key];
    if (borrowed && candidate.rootSfen === row.rootSfen && candidate.capturesToHand === row.capturesToHand &&
        candidate.learnerSide === row.learnerSide && candidate.leadIn.length === row.leadIn.length &&
        hasLibraryPrefix(candidate.leadIn, row.leadIn) && hasLibraryPrefix(candidate.moves, prefix)) return borrowed;
  }
}

export function pathMoveCopy(lesson, row, path, ply) {
  const move = (path?.moves ?? row.moves)[ply - 1];
  const base = lineMoveCopy(lesson, row, ply, move);
  if (!path) return base;
  const copy = libraryCopy[lesson.id];
  const key = moveKey(ply, move);
  const own = acceptedText(copy, path.pathId, key);
  if (own || ply >= path.ply) return withExplanation(own, base);

  // A later accepted choice may follow an earlier accepted choice. Match the
  // full prefix in this line family before borrowing its explanation.
  const prefix = path.moves.slice(0, ply);
  for (const earlier of lesson.accepted ?? []) {
    if (earlier.ply > ply || lesson.lines[earlier.rowId].familyRowId !== row.familyRowId ||
        !prefix.every((move, index) => earlier.moves[index] === move)) continue;
    const inherited = acceptedText(copy, earlier.pathId, key);
    if (inherited) return withExplanation(inherited, base);
  }
  return base;
}

export function punishmentCopy(lesson, punishment) {
  const { rowId, ply, move } = punishment;
  return libraryCopy[lesson.id]?.punish?.[`${rowId} ${moveKey(ply, move)}`];
}

export function alsoWorksCopy(lesson, alternative) {
  const { rowId, ply, move } = alternative;
  return libraryCopy[lesson.id]?.alsoWorks?.[`${rowId} ${moveKey(ply, move)}`];
}
