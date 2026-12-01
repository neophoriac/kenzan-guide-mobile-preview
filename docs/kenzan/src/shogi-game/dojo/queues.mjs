import { isSkillCovered } from './progress.mjs';
import { dueSkills } from './schedule.mjs';

export const PLACEMENT_LENGTH = 10;
export const PLACEMENT_TOP_CHAPTER = 6;

export function dueReviewSkills(skills, getRecord, now) {
  return dueSkills(skills.filter(skill => isSkillCovered(skill.id, getRecord(skill.id))), getRecord, now);
}

export function reviewQueue(skills, variants, getRecord, now) {
  return dueReviewSkills(skills, getRecord, now).slice(0, 5).map(skill => {
    const alternatives = variants[skill.id];
    const items = alternatives?.length ? alternatives : skill.drills;
    return { skill, exercise: items[getRecord(skill.id).attempts % items.length] };
  });
}

export const problemQueue = skill => skill.problems.map(exercise => ({ skill, exercise }));

export function placementExercise(chapters, level, seen) {
  const candidates = chapters.filter(chapter => Number(chapter.id) <= PLACEMENT_TOP_CHAPTER)
    .sort((a, b) => Math.abs(Number(a.id) - level) - Math.abs(Number(b.id) - level));
  for (const chapter of candidates) {
    const slots = Math.max(...chapter.skills.map(skill => skill.drills.length + 1));
    for (let slot = 0; slot < slots; slot++) {
      for (const skill of chapter.skills) {
        const exercise = slot === 0 ? skill.try : skill.drills[slot - 1];
        if (exercise && exercise.kind !== 'game' && !seen.has(exercise.id)) {
          return { skill, exercise, chapter: Number(chapter.id) };
        }
      }
    }
  }
}

export function placementResult(answers) {
  const last = answers.at(-1);
  if (!last) return 1;
  let confirmed = 0;
  for (let chapter = 1; chapter <= PLACEMENT_TOP_CHAPTER; chapter++) {
    if (answers.filter(answer => answer.clean && answer.chapter >= chapter).length >= 2) confirmed = chapter;
  }
  return Math.min(confirmed + 1, last.chapter + Number(last.clean));
}

const entryIds = ({ skill, exercise, chapter }) => ({ skillId: skill.id, exerciseId: exercise.id, chapter });

export function startPlacementRun(chapters, { id, now }) {
  const first = placementExercise(chapters, 3, new Set());
  if (!first) return null;
  return { id, answers: [], currentEntry: entryIds(first), startedAt: now, updatedAt: now };
}

export function matchesPlacementEntry(run, expected) {
  return Boolean(expected && run?.id === expected.id && run.currentEntry?.exerciseId === expected.exerciseId);
}

export function placementEntry(run, getExercise, getSkill, expected) {
  if (!run?.currentEntry || (expected && !matchesPlacementEntry(run, expected))) return null;
  const { skillId, exerciseId, chapter } = run.currentEntry;
  const skill = getSkill(skillId);
  const exercise = getExercise(exerciseId);
  if (!skill || !exercise) return null;
  if (skill.try.id !== exerciseId && !skill.drills.some(drill => drill.id === exerciseId)) return null;
  return { skill, exercise, chapter };
}

export function getPlacementAnswer(run) {
  return run?.answers.find(answer => answer.exerciseId === run.currentEntry.exerciseId);
}

function placementAnswer(run, clean, outcome) {
  const { chapter, exerciseId } = run.currentEntry;
  return { chapter, exerciseId, clean, outcome };
}

export function recordPlacementAnswer(run, expected, { clean, outcome = clean ? 'solved' : 'miss', now }) {
  if (!matchesPlacementEntry(run, expected) || getPlacementAnswer(run)) return null;
  return {
    ...run,
    answers: [...run.answers, placementAnswer(run, clean, outcome)],
    updatedAt: Math.max(now, run.updatedAt + 1),
  };
}

export function advancePlacementRun(chapters, run, expected, { now, skip = false }) {
  if (!matchesPlacementEntry(run, expected)) return null;
  const recorded = getPlacementAnswer(run);
  if ((!recorded && !skip) || (skip && recorded?.outcome === 'solved')) return null;
  const answer = recorded ?? placementAnswer(run, false, 'miss');
  const answers = recorded ? run.answers : [...run.answers, answer];
  if (answers.length >= PLACEMENT_LENGTH) return { run: null, result: placementResult(answers) };
  const level = Math.max(1, Math.min(PLACEMENT_TOP_CHAPTER, answer.chapter + (answer.clean ? 1 : -1)));
  const next = placementExercise(chapters, level, new Set(answers.map(previous => previous.exerciseId)));
  if (!next) return { run: null, result: placementResult(answers) };
  return { run: { ...run, answers, currentEntry: entryIds(next), updatedAt: Math.max(now, run.updatedAt + 1) } };
}
