import { openingLessons } from './openings.mjs';
import { staticOpenings } from './openings-static.mjs';
import { rangingOpenings } from './openings-ranging.mjs';
import { specialOpenings } from './openings-special.mjs';
import { replyOpenings } from './openings-replies.mjs';
import { classicFormations } from './formations-classic.mjs';
import { staticFormations } from './formations-static.mjs';
import { rangingFormations } from './formations-ranging.mjs';
import { modernFormations } from './formations-modern.mjs';
import { middlegameLessons } from './middlegames.mjs';
import { pawnMiddlegames } from './middlegames-pawns.mjs';
import { attackMiddlegames } from './middlegames-attacks.mjs';
import { defenseMiddlegames } from './middlegames-defense.mjs';
import { endgameLessons } from './endgames.mjs';
import { matingEndgames } from './endgames-mating.mjs';
import { defenseEndgames } from './endgames-defense.mjs';
import { tempoEndgames } from './endgames-tempo.mjs';
import { firstHistoricalLessons } from './history-first.mjs';
import { middleHistoricalLessons } from './history-middle.mjs';
import { lateHistoricalLessons } from './history-late.mjs';
import { pieceLessons } from './pieces.mjs';
import { newFormations } from './formations-extra.mjs';
import { advancedEndgames, advancedMiddlegames } from './tanigawa-tactics.mjs';
import { boatRankedLesson } from './boat-ranked.mjs';
import { classicTsume } from './classic-tsume.mjs';

export const categories = { piece: 'Pieces', opening: 'Opening', formation: 'Formation', midgame: 'Midgame', endgame: 'Endgame' };
export const levels = ['beginner', 'intermediate', 'advanced'];

const authored = [...pieceLessons, ...openingLessons, ...staticOpenings, ...rangingOpenings, ...specialOpenings, ...replyOpenings,
  ...classicFormations, ...staticFormations, ...rangingFormations, ...modernFormations, ...newFormations, ...middlegameLessons,
  ...pawnMiddlegames, ...attackMiddlegames, ...defenseMiddlegames, ...endgameLessons,
  ...matingEndgames, ...defenseEndgames, ...tempoEndgames,
  ...advancedMiddlegames, boatRankedLesson, ...advancedEndgames, ...firstHistoricalLessons, ...middleHistoricalLessons, ...lateHistoricalLessons, ...classicTsume];
export const lessons = Object.keys(categories).flatMap(category =>
  levels.flatMap(level => authored.filter(lesson => lesson.category === category && lesson.level === level)));

function moveNote(step, usi) {
  if (step?.usi === usi) return step;
  return step?.alternatives?.find(move => move.usi === usi);
}

export function lessonProgress(line, moves) {
  let steps = line.moves;
  let finish = line.finish;
  let usedAlternative = false;
  const notes = [];
  for (const [index, usi] of moves.entries()) {
    const step = steps[index];
    const note = moveNote(step, usi);
    if (!note) return { practicePly: index, notes };
    notes.push(note);
    if (note === step) continue;
    usedAlternative = true;
    // An equivalent move can change where the next piece moves from, or
    // require a different reply. Replay its replacement tail from history.
    if (note.continuation) steps = [...steps.slice(0, index + 1), ...note.continuation];
    finish = note.finish ?? finish;
  }
  return { practicePly: -1, step: steps[moves.length], totalPlies: steps.length, notes, finish, usedAlternative };
}
