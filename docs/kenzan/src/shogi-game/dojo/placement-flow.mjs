import { isSkillCovered, masteryCount } from './progress.mjs';
import {
  advancePlacementRun, getPlacementAnswer, matchesPlacementEntry, placementEntry, PLACEMENT_LENGTH,
  PLACEMENT_TOP_CHAPTER, recordPlacementAnswer, startPlacementRun,
} from './queues.mjs';

const defaultRunId = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36);
const puzzleIndex = run => run.answers.length - Number(Boolean(getPlacementAnswer(run)));

export function createPlacementFlow({ progress, chapters, getExercise, getSkill, now = Date.now, createId = defaultRunId }) {
  let mutating = false;
  const complete = chapter => chapter.skills.every(skill => isSkillCovered(skill.id, progress.get(skill.id)));

  function status() {
    const run = progress.placementRun;
    const canStart = !run && chapters.some(chapter => Number(chapter.id) <= PLACEMENT_TOP_CHAPTER && !complete(chapter));
    const resume = run ? { n: puzzleIndex(run) + 1, total: PLACEMENT_LENGTH } : null;
    return { canStart, resume, ...(run && { runId: run.id }) };
  }

  function matches(entry) {
    return matchesPlacementEntry(progress.placementRun, entry);
  }

  function answer(entry) {
    if (matches(entry)) return getPlacementAnswer(progress.placementRun);
  }

  function resume(expectedId) {
    const run = progress.placementRun;
    if (expectedId !== undefined && run?.id !== expectedId) return null;
    const puzzle = placementEntry(run, getExercise, getSkill);
    if (!puzzle) return null;
    const entry = { id: run.id, exerciseId: puzzle.exercise.id, skillId: puzzle.skill.id };
    return { entry, index: puzzleIndex(run), total: PLACEMENT_LENGTH };
  }

  function restore(entry) {
    if (matches(entry)) return resume();
    if (!getExercise(entry.exerciseId) || !getSkill(entry.skillId)) return null;
    return { entry, index: entry.queueIndex, total: PLACEMENT_LENGTH, detached: true };
  }

  function mutate(change) {
    try {
      mutating = true;
      return change();
    } finally { mutating = false; }
  }

  const write = (expected, transition) => mutate(() => progress.changePlacementRun(expected, transition));
  const discard = id => mutate(() => progress.discardPlacementRun(id));

  function start() {
    if (!status().canStart) return null;
    const run = startPlacementRun(chapters, { id: createId(), now: now() });
    return run && write(null, () => ({ run })) ? resume() : null;
  }

  function record(entry, outcome) {
    if (!matches(entry)) return 'stale';
    const changed = write(entry, current => {
      const run = recordPlacementAnswer(current, entry, { ...outcome, now: now() });
      return run && { run };
    });
    if (!matches(entry)) return 'stale';
    return changed ? 'recorded' : 'ignored';
  }

  function advance(entry, { skip = false } = {}) {
    if (!matches(entry)) return { status: 'stale' };
    const before = new Set(chapters.filter(complete).map(chapter => chapter.id));
    let result;
    const changed = write(entry, current => {
      const next = advancePlacementRun(chapters, current, entry, { now: now(), skip });
      if (!next) return null;
      if (next.run) return { run: next.run };
      result = next.result;
      const knownIds = chapters.filter(chapter => Number(chapter.id) < result).flatMap(chapter => chapter.skills
        .filter(skill => masteryCount(skill.id, progress.get(skill.id)) < 3).map(skill => skill.id));
      return { result, knownIds };
    });
    if (!changed) return { status: matches(entry) ? 'ignored' : 'stale' };
    if (result === undefined) return { status: 'advanced', puzzle: resume() };
    const stamped = chapters.filter(chapter => !before.has(chapter.id) && complete(chapter)).map(chapter => chapter.id);
    return { status: 'complete', result, stamped };
  }

  return { status, matches, answer, resume, restore, start, record, advance, discard, get mutating() { return mutating; } };
}
