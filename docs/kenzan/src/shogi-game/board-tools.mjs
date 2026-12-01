import { moveLabel, pieceName } from './board-view.mjs';
import { attackMarks } from './dojo/attacks.mjs';
import { dojoSquareMarks } from './dojo/board.mjs';
import { squareAt } from './rules.mjs';

export function mountShogiBoardTools(root, signal, onAttacks) {
  const attacks = root.querySelector('[data-shogi-attacks]');
  const moves = root.querySelector('[data-shogi-board-moves]');
  const words = root.querySelector('[data-shogi-board-words]');
  const { ownerDocument: document } = root;
  let match;
  let position;
  let player;
  let ply;
  let showAttacks = false;
  let squareMarks;

  function renderMoves() {
    if (!moves.open || !match) return;
    const items = match.moves.slice(0, ply).map((move, index) => {
      const item = document.createElement('li');
      item.textContent = moveLabel(match.positions[index], move);
      return item;
    });
    moves.querySelector('ol').replaceChildren(...items);
    moves.querySelector('p').hidden = Boolean(items.length);
  }

  function renderWords() {
    if (!words.open || !position) return;
    const list = position.board.reduce((groups, piece, index) => {
      if (piece) groups[piece.side].push(`${pieceName(piece)} ${squareAt(index)}`);
      return groups;
    }, { b: [], w: [] });
    words.querySelector('div').replaceChildren(...['b', 'w'].map(side => {
      const line = document.createElement('p');
      const name = side === player ? 'Your pieces' : 'Opponent’s pieces';
      line.textContent = `${name} — ${list[side].join(', ') || 'None'}.`;
      return line;
    }));
  }

  function renderAttacks() {
    squareMarks = showAttacks && position ? dojoSquareMarks(attackMarks(position, player)) : undefined;
  }

  attacks.addEventListener('click', () => {
    showAttacks = !showAttacks;
    attacks.setAttribute('aria-pressed', String(showAttacks));
    renderAttacks();
    onAttacks();
  }, { signal });
  moves.addEventListener('toggle', renderMoves, { signal });
  words.addEventListener('toggle', renderWords, { signal });

  return {
    update(nextMatch, nextPosition, nextPlayer, nextPly) {
      if (match === nextMatch && position === nextPosition && player === nextPlayer && ply === nextPly) return;
      match = nextMatch;
      position = nextPosition;
      player = nextPlayer;
      ply = nextPly;
      renderMoves();
      renderWords();
      renderAttacks();
    },
    marks: () => squareMarks,
  };
}
