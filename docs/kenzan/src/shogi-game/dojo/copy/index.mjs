import { moveLabel, pieceName } from '../../board-view.mjs';
import { pieceAt } from '../../rules.mjs';
import { arrowKind, arrowSquares, isGhost, markPiece } from '../marks.mjs';
import { transformVariantCopy } from '../transforms.mjs';
import partOne from './part-1.mjs';
import partTwo from './part-2.mjs';
import partThree from './part-3.mjs';
import partFour from './part-4.mjs';
import partFive from './part-5.mjs';
import ui from './ui.mjs';

export { ui };

const parts = new Map([['one', partOne], ['two', partTwo], ['three', partThree], ['four', partFour], ['five', partFive]]);
const chapters = new Map([...parts.values()].flatMap(part => Object.entries(part.chapters)));
const skills = new Map([...parts.values()].flatMap(part => Object.entries(part.skills)));
const authored = new Map([...skills.values()].flatMap(skill => Object.entries(skill.exercises)));

export const partCopy = id => parts.get(id)?.part;
export const chapterCopy = id => chapters.get(id);
export const skillCopy = id => skills.get(id);
export const exerciseCopyIds = () => authored.keys();

export function exerciseCopy(exercise) {
  if (exercise.generated && exercise.kind === 'tap') {
    const values = { square: exercise.goal.squares[0] };
    return { prompt: ui.generated.tapPrompt(values), hints: ui.generated.tapHints, solved: ui.generated.tapSolved(values) };
  }
  if (exercise.generated && exercise.kind === 'collect') {
    return { prompt: ui.generated.collectPrompt, hints: ui.generated.collectHints, solved: ui.generated.collectSolved };
  }
  const copy = authored.get(exercise.variantOf ?? exercise.id);
  return exercise.variantOf && copy ? transformVariantCopy(copy, exercise) : copy;
}

export function statusCopy(code) {
  return ui.path.status[code === 'in-progress' ? 'inProgress' : code === 'placed-out' ? 'placedOut' : code];
}

const markTemplate = new Map([
  ['attack-line', 'attackLine'], ['opponent-move', 'opponentMove'], ['hand-focus', 'handFocus'],
]);
const moveTemplates = new Set(['arrow', 'threat', 'reply', 'opponentMove', 'hintMove']);

const markKey = mark => mark.note ?? markTemplate.get(mark.kind) ?? (isGhost(mark) ? 'ghost' : arrowKind(mark) ?? mark.kind);

function describedMove(mark, position, start, includeDestination) {
  const prepared = includeDestination ? mark.moveText : mark.squareMoveText;
  if (prepared) return prepared;
  const { from, to, drop } = arrowSquares(mark);
  if (!to) return;
  const source = !from || pieceAt(position, from) ? position : start;
  if (from && !pieceAt(source, from)) return;
  const usi = mark.move ?? ((from ?? drop + '*') + to);
  return moveLabel(source, usi, { includeDestination });
}

export function markCopy(mark, position, start = position) {
  const key = markKey(mark);
  const template = ui.marks[key];
  if (!template) return;
  const { square } = mark;
  if (key === 'badge') return template({ square, attackers: mark.attackers, defenders: mark.defenders });
  if (key === 'focus') return mark.squares && template({ squares: mark.squares.join(', ') });
  if (key === 'attackLine') {
    const { from, to } = arrowSquares(mark);
    const piece = markPiece(mark, position, from);
    if (piece) return template({ piece: pieceName(piece).toLowerCase(), from, to });
    return;
  }
  if (key === 'ghost' || key === 'target' || key === 'handFocus') {
    const piece = markPiece(mark, position, square);
    if (!piece) return;
    const name = pieceName(piece).toLowerCase();
    return key === 'handFocus' ? template({ piece: name }) : template({ piece: name, square });
  }
  if (moveTemplates.has(key)) {
    const move = describedMove(mark, position, start, true);
    return move && template({ move });
  }
  return template({ square });
}

export function squareMarkCopy(mark, position, start = position) {
  const key = markKey(mark);
  const template = ui.board.squareMarks[key];
  if (typeof template !== 'function') return template;
  if (key === 'badge') return template({ attackers: mark.attackers, defenders: mark.defenders });
  if (key === 'attackLine') {
    const { from } = arrowSquares(mark);
    const piece = markPiece(mark, position, from);
    return piece && template({ piece: pieceName(piece).toLowerCase(), from });
  }
  if (key === 'ghost') {
    const piece = markPiece(mark, position, mark.square);
    return piece && template({ piece: pieceName(piece).toLowerCase() });
  }
  const move = describedMove(mark, position, start, false);
  return move && template({ move });
}
