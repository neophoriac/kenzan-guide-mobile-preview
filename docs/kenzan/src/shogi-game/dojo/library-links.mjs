import { libraryCopy } from './library-copy.mjs';
import { ladderOpponents, ladderLessonId } from './library-ladder.mjs';

const chapterStudies = {
  1: ['P1', 'P2', 'P3', 'P4'],
  2: ['O5', 'H2', 'E12', 'M7'],
  3: ['M4', 'M14', 'H2', 'O16'],
  4: ['E1', 'E2', 'M6', 'E7', 'E12', 'H7', 'E19'],
  5: ['O7', 'H3', 'M21', 'M22'],
  6: ['M2', 'M8', 'M5', 'M1', 'M10', 'H1', 'H2', 'M23'],
  7: ['O1', 'O2', 'O4', 'O3', 'O10'],
  8: ['F1', 'O3', 'F2', 'F4'],
  9: ['M11', 'H5', 'H6', 'F13'],
  10: ['E3', 'E16', 'E17', 'E18', 'E19', 'E20', 'K1'],
  11: ['E4', 'E5', 'E8', 'E19', 'T1', 'T2'],
  12: ['M23', 'K1', 'K2', 'K3', 'K4', 'K5a', 'K5b', 'K5c', 'K6a', 'K6b'],
};

export function chapterLibraryLinks(chapterId) {
  return (chapterStudies[chapterId] ?? []).map(id => ({ id, title: libraryCopy[id].title }));
}

const basics = {
  P1: ['1.2', '6.1'],
  P2: ['1.3', '3.3'],
  P3: ['1.3', '6.1'],
  P4: ['1.4', '6.1'],
  O1: ['7.1', '1.4'],
  O2: ['7.1', '9.3'],
  O3: ['7.3', '8.2'],
  O4: ['7.2', '5.2'],
  O5: ['2.1', '3.3'],
  O6: ['7.1', '8.4'],
  O7: ['7.1', '5.2'],
  O8: ['7.1', '8.1'],
  O9: ['7.1', '8.1'],
  O10: ['7.3', '8.2'],
  O11: ['7.3', '8.2'],
  O12: ['7.3', '8.2'],
  O13: ['7.3', '8.1'],
  O14: ['7.1', '7.2'],
  O15: ['7.3', '8.1'],
  O16: ['1.4', '3.3'],
  O17: ['7.1', '9.3'],
  O18: ['7.2', '9.3'],
  O19: ['7.3', '7.1'],
  O20: ['7.3', '7.1'],
  F1: ['8.3'],
  F2: ['8.4'],
  F3: ['8.3', '8.1'],
  F4: ['8.4', '8.1'],
  F5: ['8.2'],
  F6: ['8.1', '7.3'],
  F7: ['8.2'],
  F8: ['8.2', '8.1'],
  F9: ['8.1', '7.3'],
  F10: ['8.1', '7.3'],
  F11: ['8.1', '7.3'],
  F12: ['8.1', '7.2'],
  F13: ['8.4', '7.3'],
  M1: ['6.3', '5.2'],
  M2: ['6.1'],
  M3: ['4.1', '1.4'],
  M4: ['2.3', '6.4'],
  M5: ['6.2'],
  M6: ['4.1', '10.4'],
  M7: ['6.1', '1.3'],
  M8: ['6.2'],
  M9: ['6.3', '3.3'],
  M10: ['3.3', '6.3'],
  M11: ['9.1', '9.3'],
  M12: ['3.3', '4.1'],
  M13: ['3.3', '6.4'],
  M14: ['3.3', '10.4'],
  M15: ['7.2', '6.5'],
  M16: ['5.2', '3.3'],
  M17: ['6.5'],
  M18: ['6.4', '2.2'],
  M19: ['10.3', '5.2'],
  M20: ['8.1', '4.1'],
  M21: ['4.1', '10.4'],
  M22: ['1.3', '5.3'],
  M23: ['8.3', '7.1'],
  E1: ['4.2', '11.1'],
  E2: ['4.1', '10.4'],
  E3: ['10.1', '4.2'],
  E4: ['11.2', '9.1'],
  E5: ['11.3', '2.4'],
  E6: ['10.1', '10.4'],
  E7: ['4.3', '11.1'],
  E8: ['11.2', '1.3'],
  E9: ['11.2', '4.1'],
  E10: ['9.3', '11.2'],
  E11: ['2.1', '4.2'],
  E12: ['4.1', '10.3'],
  E13: ['4.1', '10.3'],
  E14: ['4.1', '10.4'],
  E15: ['10.3', '2.4'],
  E16: ['10.2'],
  E17: ['10.3', '10.4'],
  E18: ['10.3', '4.1'],
  E19: ['4.1', '11.3'],
  E20: ['4.1', '10.3'],
  H1: ['5.2', '3.3'],
  H2: ['6.3', '6.1'],
  H3: ['6.2', '5.2'],
  H4: ['10.4', '8.4'],
  H5: ['7.3', '9.3'],
  H6: ['9.3', '8.1'],
  H7: ['4.1', '10.3'],
  K1: ['10.1', '10.2'],
  K2: ['4.1', '10.4'],
  K3: ['4.1', '2.3'],
  K4: ['12.3', '3.3'],
  K5a: ['12.2', '3.3'],
  K5b: ['12.2', '9.1'],
  K5c: ['12.2', '10.4'],
  K6a: ['2.2', '2.3'],
  K6b: ['12.1', '2.3'],
  T1: ['11.3', '11.2'],
  T2: ['11.3', '11.2'],
};

// A ranked ladder lesson shares the Course basics of the opening its first route plays.
const ladderBasics = new Map(ladderOpponents.map(opponent => [ladderLessonId(opponent.id), opponent.routes[0].phases[0].lesson]));

export function courseBasicsFor(lessonId) {
  return basics[lessonId] ?? basics[ladderBasics.get(lessonId)] ?? [];
}

// Compare the actual replay root and played prefix. A checkpoint is a view
// into that history, so it does not shorten the common start.
export function relatedLibraryLessons(lessonId, current, moves, lessons, relatedLessonsFor, finalSfen) {
  const history = [...current.leadIn, ...moves];
  const seen = new Set();
  const results = [];
  for (const { id } of relatedLessonsFor(lessonId, { moves })) {
    const lesson = lessons[id];
    if (!lesson || seen.has(id)) continue;
    seen.add(id);
    const target = lesson.lines[lesson.primary];
    const sameRules = target.capturesToHand === current.capturesToHand;
    const sameRoot = sameRules && target.rootSfen === current.rootSfen;
    const targetMoves = [...target.leadIn, ...target.moves];
    let common = 0;
    if (sameRoot) {
      while (common < history.length && history[common] === targetMoves[common]) ++common;
    }
    const startsAt = target.leadIn.length + target.checkpoint;
    const continuesByHistory = sameRoot && common > 0 && common === history.length && common === startsAt;
    const continuesByPosition = sameRules && !target.checkpoint && finalSfen &&
      target.startSfen.split(' ').slice(0, 3).join(' ') === finalSfen.split(' ').slice(0, 3).join(' ');
    const continues = continuesByHistory || continuesByPosition;
    results.push({ id, kind: continues ? 'continues' : common ? 'sameStart' : 'sameIdea', common });
  }
  return results.slice(0, 3);
}
