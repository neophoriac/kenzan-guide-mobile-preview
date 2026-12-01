import { endgameIntros } from './intro-endgame.mjs';
import { midgameIntros } from './intro-midgame.mjs';
import { openingFormationIntros } from './intro-opening-formation.mjs';
import { pieceIntros } from './pieces.mjs';
import { advancedTacticIntros } from './tanigawa-tactics.mjs';
import { boatRankedIntro } from './boat-ranked.mjs';

export const lessonIntros = {
  ...pieceIntros, ...openingFormationIntros, ...midgameIntros, ...endgameIntros, ...advancedTacticIntros,
  M23: boatRankedIntro,
  F12: {
    benefit: 'The king can take one step into a light shelter while both wings develop.',
    watch: 'A direct attack on the center can reach the king quickly.',
  },
  F13: {
    benefit: 'Two golds and a silver can support each other against a rook aimed down the third file.',
    watch: 'Get the gold to 4g before advancing the pawn, so it can take back on 3f.',
  },
};

export function lessonReferences(lesson, line = lesson) {
  const refs = [
    ...(line === lesson ? [] : line.sources ?? []),
    ...(lesson.sources ?? []),
    ...(lesson.historical?.sources ?? []),
    ...(lessonIntros[lesson.id]?.sources ?? []),
  ];
  return [...new Map(refs.map(item => [item.url, item])).values()];
}
