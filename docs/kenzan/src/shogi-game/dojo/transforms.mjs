import { parseSfen, toSfen } from '../rules.mjs';
import { otherSide } from './attacks.mjs';

const files = '123456789';
const ranks = 'abcdefghi';
const otherFile = file => files[8 - files.indexOf(file)];
const otherRank = rank => ranks[8 - ranks.indexOf(rank)];
const eligible = new Set(['tap', 'collect', 'choose', 'solve', 'defend']);

function transformText(text, rotate) {
  const square = token => otherFile(token[0]) + (rotate ? otherRank(token[1]) : token[1]);
  return text.replace(/\b[1-9][a-i](?:[1-9][a-i])?\b/g, token =>
    token.length === 2 ? square(token) : square(token.slice(0, 2)) + square(token.slice(2)))
    .replace(/\b(file )([1-9])\b/gi, (_, prefix, file) => prefix + otherFile(file))
    .replace(/\b(rank )([a-i])\b/gi, (_, prefix, rank) => prefix + (rotate ? otherRank(rank) : rank));
}

function transformValue(value, rotate) {
  if (typeof value === 'string') return transformText(value, rotate);
  if (Array.isArray(value)) return value.map(item => transformValue(item, rotate));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [
    transformText(key, rotate),
    rotate && ['side', 'learner', 'turn'].includes(key) && ['b', 'w'].includes(item)
      ? otherSide(item) : transformValue(item, rotate),
  ]));
}

function transformExercise(exercise, rotate) {
  const position = parseSfen(exercise.start, exercise.rules);
  const board = position.board.map((_, index) => {
    const source = rotate ? 80 - index : 9 * Math.floor(index / 9) + 8 - index % 9;
    const piece = position.board[source];
    return piece && rotate ? { ...piece, side: otherSide(piece.side) } : piece;
  });
  const turn = rotate ? otherSide(position.turn) : position.turn;
  const hands = rotate ? { b: position.hands.w, w: position.hands.b } : position.hands;
  return {
    ...transformValue(exercise, rotate),
    id: exercise.id + (rotate ? '.rotated' : '.mirror'),
    start: toSfen({ ...position, board, turn, hands }),
    variantOf: exercise.id,
  };
}

export const mirrorExercise = exercise => transformExercise(exercise, false);
export const rotateExercise = exercise => transformExercise(exercise, true);
export const transformVariantCopy = (copy, variant) => transformValue(copy, variant.id.endsWith('.rotated'));

export function makeReviewVariants(skills) {
  return Object.fromEntries(skills.map(skill => {
    const exercise = skill.drills.find(drill => !drill.trap && !drill.source && !drill.fixedStart && eligible.has(drill.kind));
    if (!exercise) return [skill.id, []];
    const variants = [mirrorExercise(exercise)];
    if (skill.id !== '1.1') variants.push(rotateExercise(exercise));
    return [skill.id, variants];
  }));
}

