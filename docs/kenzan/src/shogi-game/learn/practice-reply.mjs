import { isInCheck, legalCandidates, parseUsi, pieceAt, squareAt, squareIndex } from '../rules.mjs';
import { NAMES } from '../board-view.mjs';
import { historicalReplies } from './history-counters.mjs';
import { openingCounterexamples } from './opening-counterexamples.mjs';
import { pieceCounterexamples } from './piece-counterexamples.mjs';
import { formationCounterexamples } from './formation-counterexamples.mjs';
import { advancedTacticReplies } from './tanigawa-tactics.mjs';
import { tacticReplies } from './tactic-replies.mjs';

// Each example names the exact lesson prefix so a variation cannot inherit a
// reply from a different board. Unlisted legal moves go to the practice engine.
export const reviewedReplies = [
  ...historicalReplies,
  ...openingCounterexamples,
  ...pieceCounterexamples,
  ...formationCounterexamples,
  ...advancedTacticReplies,
  ...tacticReplies,
  // The bishop defense and the consequence of forcing the exchange are
  // shown in figures 1-5 and 1-6 of https://shogi-joutatsu.com/archives/4717.
  { id: 'O2', prefix: '2g2f 3c3d 2f2e 2b3c', move: '2e2d', reply: '2c2d',
    why: 'White’s pawn takes yours on 2d. Watch what happens if your rook takes back the way it did in the first line.',
    continuation: [
      { move: '2h2d', why: 'Your rook takes the pawn on 2d. Look at White’s bishop on 3c. It can reach the rook in one diagonal step.' },
      { move: '3c2d', why: 'The bishop takes your rook on 2d. White now has a rook to drop later. Leave your pawn on 2e and open your own bishop’s diagonal instead.' },
    ] },
  { id: 'M23', prefix: '2g2f 4c4d 7g7f 3c3d 5i6h 4a3b 6h7h 6a5b 4i5h 5a4b 2f2e 2b3c',
    move: '2e2d', reply: '2c2d',
    why: 'Nukesaku’s pawn takes yours on 2d. Watch what White’s bishop can do if the rook takes back.',
    continuation: [
      { move: '2h2d', why: 'Your rook takes the pawn. White’s bishop on 3c is one diagonal step from the rook.' },
      { move: '3c2d', why: 'The bishop takes your rook. Nukesaku can now drop it later. Return to your move and look for another way to develop the attack.' },
    ] },
  // This continuation is diagrammed in figures 2-4′ and 2-4″ at
  // https://shogi-joutatsu.com/archives/2426.
  { id: 'O3', prefix: '7g7f 8c8d 2h6h 8d8e', move: '6g6f', reply: '8e8f',
    why: 'White moves its pawn to 8f while your bishop is still on 8h. Watch how the pawn trade opens the file.',
    continuation: [
      { move: '8g8f', why: 'Your pawn takes on 8f. Your bishop on 8h moves diagonally, so it cannot cover 8f two squares ahead.' },
      { move: '8b8f', why: 'White’s rook takes back on 8f and can try to promote on its next move. A bishop on 7g would attack 8f and make this recapture unsafe.' },
    ] },
  { id: 'M1', prefix: '', move: '6h6c+', reply: '5c6c',
    why: 'The gold still guards the bishop. It takes your promoted rook, giving your opponent a rook in hand. The pawn sacrifice in the lesson draws that gold away first.' },
  { id: 'M1', prefix: '', move: '6h6c', reply: '5c6c',
    why: 'The gold can take your rook because it stayed beside the bishop. See if you can lure the gold forward before you capture.' },
  { id: 'M7', prefix: '', move: '6e5c+', reply: '6a5a',
    why: 'Your promoted knight moves like a gold, so the king is free to ignore it. The rook moves to 5a and now threatens your promoted knight along that column.' },
  { id: 'E3', prefix: '', move: 'G*5b', reply: '5a5b',
    why: 'The king takes your gold. Your silver was two rows away and could not guard the drop. Move the silver closer first and the same capture becomes illegal.' },
  { id: 'E6', prefix: '', move: '9g9f', reply: 'G*5h',
    why: 'Advancing the outside pawn left the silver guarding 5h. The gold drops beside your king with checkmate. Your king cannot capture the gold without stepping into the silver’s attack.' },
  { id: 'E13', prefix: '', move: '9i8i', reply: 'G*8h',
    why: 'The gold drops directly in front of your king and gives checkmate. White’s silver guards the gold, and your king is still too far from the escape square on 9g.' },
  { id: 'E15', prefix: '', move: '5d7f', reply: 'G*8h',
    why: 'The horse covers the edge square on 9h from here, so White drops one file over. That gives checkmate. The horse cannot reach 8h from 7f, and the silver guards the gold against your king.' },
];

export function lookupReply(lessonId, moves, index) {
  const prefix = moves.slice(0, index).join(' ');
  return reviewedReplies.find(item => item.id === lessonId && item.prefix === prefix && item.move === moves[index]);
}

// The first step answers the learner's move. Any continuation demonstrates
// the consequence from both sides before the learner returns to the decision.
export function practiceStep(record, offset) {
  if (!record || offset < 0) return undefined;
  return offset === 0 ? { move: record.reply, why: record.why } : record.continuation?.[offset - 1];
}

export function reviewedPractice(lessonId, moves, branch) {
  const record = lookupReply(lessonId, moves, branch);
  if (!record) return undefined;
  const replies = moves.slice(branch + 1);
  if (!replies.every((move, index) => practiceStep(record, index)?.move === move)) return undefined;
  return { record, next: practiceStep(record, replies.length) };
}

export function describeConsequence(before, usi, after, outcome) {
  const { to, promote } = parseUsi(usi);
  const captured = pieceAt(before, to);
  const parts = [];
  if (captured) parts.push(`Your opponent captures your ${captured.promoted ? 'promoted ' : ''}${NAMES[captured.type].toLowerCase()} on ${to}.`);
  if (outcome?.reason === 'checkmate') return [...parts, 'That gives checkmate. Your king has no legal escape or defense.'].join(' ');
  if (isInCheck(after)) parts.push('Your king is in check. In a game, your next move would have to get the king out of danger.');
  else if (isInCheck(before)) parts.push('This move gets the opposing king out of check.');
  else if (promote) parts.push('The piece promotes, changing the squares it can attack from here.');
  if (parts.length) return parts.join(' ');
  // Describe a concrete threat if the learner passes, without assuming a
  // threatened piece is lost or attributing a score to the learner's move.
  const from = squareIndex(to);
  const attacker = after.board[from];
  const name = NAMES[attacker.type].toLowerCase();
  for (const candidate of legalCandidates({ ...after, turn: before.turn })) {
    const target = after.board[candidate.to];
    if (candidate.from === from && target) {
      return `The ${attacker.promoted ? 'promoted ' : ''}${name} on ${to} could capture your ${NAMES[target.type].toLowerCase()} on ${squareAt(candidate.to)} next turn.`;
    }
  }
  return '';
}
