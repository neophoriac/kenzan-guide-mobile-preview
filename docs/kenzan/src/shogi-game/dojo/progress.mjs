import { getSkill } from './catalogue.mjs';

export const DOJO_PROGRESS_KEY = 'kenzan-guide:shogi:dojo';
export const EMPTY_SKILL = Object.freeze({
  cleanIds: Object.freeze([]), solvedSteps: Object.freeze([]), attempts: 0, visited: false,
  known: false, legacyMastered: false, reviewBox: 0, reviewedAt: null,
});
export const EMPTY_LIBRARY_LESSON = Object.freeze({ done: Object.freeze([]), openedAt: null });
export const emptyProgress = () => ({ version: 3, skills: {}, placement: null, placementRun: null, library: {} });

const progressFields = new Set(['version', 'skills', 'placement', 'placementRun', 'discardedRuns', 'library']);
const unknownProgress = data => Object.fromEntries(Object.entries(data).filter(([key]) => !progressFields.has(key)));
const sortedRecord = record => Object.fromEntries(Object.keys(record).sort().map(key => [key, record[key]]));

const ids = values => [...new Set(Array.isArray(values) ? values.filter(value => typeof value === 'string') : [])].sort();
const time = value => Number.isFinite(value) ? value : null;

// `openedRows` lists the rows opened on their own (ladder routes). It is stored only when non-empty,
// so records without it keep their original shape.
export function libraryRecord(done, openedAt, openedRows) {
  const rows = ids(openedRows);
  return rows.length ? { done, openedAt, openedRows: rows } : { done, openedAt };
}

function readLibrary(record) {
  return sortedRecord(Object.fromEntries(Object.entries(record ?? {})
    .filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value))
    .map(([id, value]) => [id, libraryRecord(ids(value.done), time(value.openedAt), value.openedRows)])));
}

export function readLibraryLesson(progress, id) {
  return Object.hasOwn(progress.library ?? {}, id) ? progress.library[id] : EMPTY_LIBRARY_LESSON;
}

export function isLibraryPlayed(lesson, record) {
  return record.done.includes(lesson.lines[lesson.primary].completionId);
}

export function libraryStatus(lesson, record) {
  if (lesson.completionIds.length && lesson.completionIds.every(id => record.done.includes(id))) return 'explored';
  if (isLibraryPlayed(lesson, record)) return 'played';
  return record.openedAt === null ? 'new' : 'started';
}

export function masteryCount(id, record) {
  if (record.legacyMastered) return 3;
  const clean = new Set(record.cleanIds);
  return Math.min(3, getSkill(id)?.drills.filter(exercise => clean.has(exercise.id)).length ?? 0);
}

export function firstUnsolvedPractice(skill, record) {
  return skill.drills.findIndex(exercise => !record.solvedSteps.includes(exercise.id));
}

export function skillStatus(id, record) {
  if (masteryCount(id, record) === 3) return 'mastered';
  const skill = getSkill(id);
  if (skill && firstUnsolvedPractice(skill, record) === -1) return 'complete';
  if (record.known) return 'known';
  return record.visited ? 'inProgress' : 'new';
}

export function isSkillCovered(id, record) {
  const status = skillStatus(id, record);
  return status === 'complete' || status === 'mastered' || status === 'known';
}

function readSkill(record, id, version) {
  const status = record.status?.toLowerCase().replaceAll(' ', '-');
  const cleanIds = ids(record.cleanIds);
  const skill = getSkill(id);
  const lessonIds = skill && new Set([skill.try.id, ...skill.drills.map(exercise => exercise.id)]);
  const solvedSteps = version === 2 ? cleanIds.filter(exerciseId => lessonIds?.has(exerciseId))
    : version === 3 ? ids(record.solvedSteps) : [];
  return {
    cleanIds, solvedSteps, attempts: Number.isSafeInteger(record.attempts) ? Math.max(0, record.attempts) : 0,
    visited: version === 3 ? Boolean(record.visited) : status === 'in-progress' || record.attempts > 0,
    known: version === 3 ? Boolean(record.known) : status === 'placed-out',
    legacyMastered: version === 3 ? Boolean(record.legacyMastered)
      : status === 'done' && (version === 2 || record.cleanSolves >= 3),
    reviewBox: Number.isInteger(record.reviewBox) ? Math.min(3, Math.max(0, record.reviewBox)) : 0,
    reviewedAt: time(record.reviewedAt),
  };
}

function recentRuns(...maps) {
  const runs = new Map();
  for (const map of maps) for (const [id, at] of Object.entries(map ?? {})) {
    if (Number.isFinite(at)) runs.set(id, Math.max(at, runs.get(id) ?? -Infinity));
  }
  return Object.fromEntries([...runs].sort(([id, at], [otherId, otherAt]) =>
    otherAt - at || (id < otherId ? -1 : Number(id > otherId))).slice(0, 20));
}

function readPlacement(record, version) {
  if (!record) return null;
  const result = version === 3 ? record.result : record.chapter;
  if (!Number.isInteger(result)) return null;
  return { runId: version === 3 ? record.runId ?? null : null, result, completedAt: time(record.completedAt) ?? 0,
    completedRuns: version === 3 ? recentRuns(record.completedRuns) : {} };
}

export function migrateProgress(saved) {
  if (![1, 2, 3].includes(saved?.version)) return emptyProgress();
  const skills = Object.fromEntries(Object.entries(saved.skills ?? {}).filter(([, record]) => record && typeof record === 'object')
    .sort(([a], [b]) => a < b ? -1 : Number(a > b)).map(([id, record]) => [id, readSkill(record, id, saved.version)]));
  const placement = readPlacement(saved.placement, saved.version);
  const run = saved.version === 3 && saved.placementRun;
  const placementRun = run && typeof run.id === 'string' && Array.isArray(run.answers) && run.currentEntry?.exerciseId
    ? { id: run.id, answers: run.answers, currentEntry: run.currentEntry, startedAt: time(run.startedAt) ?? 0,
      updatedAt: time(run.updatedAt) ?? 0 } : null;
  const discardedRuns = saved.version === 3 ? recentRuns(saved.discardedRuns) : {};
  return { version: 3, skills, placement, placementRun, library: readLibrary(saved.library),
    ...(saved.version === 3 ? sortedRecord(unknownProgress(saved)) : {}),
    ...(Object.keys(discardedRuns).length ? { discardedRuns } : {}) };
}

export function parseProgress(raw) {
  try { return migrateProgress(JSON.parse(raw)); }
  catch { return emptyProgress(); }
}

const readSkillRecord = (progress, id) => Object.hasOwn(progress.skills, id) ? progress.skills[id] : EMPTY_SKILL;
export { readSkillRecord };

function mergeSkill(stored, local) {
  const storedAt = stored.reviewedAt ?? -Infinity;
  const localAt = local.reviewedAt ?? -Infinity;
  const review = localAt > storedAt || localAt === storedAt && local.reviewBox > stored.reviewBox ? local : stored;
  return {
    cleanIds: ids([...stored.cleanIds, ...local.cleanIds]),
    solvedSteps: ids([...stored.solvedSteps, ...local.solvedSteps]),
    attempts: Math.max(stored.attempts, local.attempts),
    visited: stored.visited || local.visited,
    known: stored.known || local.known,
    legacyMastered: stored.legacyMastered || local.legacyMastered,
    reviewBox: review.reviewBox, reviewedAt: review.reviewedAt,
  };
}

export function mergeProgress(stored, local) {
  const keys = ids([...Object.keys(stored.skills), ...Object.keys(local.skills)]);
  const skills = Object.fromEntries(keys.map(id => [id, mergeSkill(readSkillRecord(stored, id), readSkillRecord(local, id))]));
  const runs = recentRuns(stored.placement?.completedRuns, local.placement?.completedRuns);
  const discardedRuns = recentRuns(stored.discardedRuns, local.discardedRuns);
  const placement = (local.placement?.completedAt ?? -Infinity) > (stored.placement?.completedAt ?? -Infinity)
    ? local.placement : stored.placement;
  const valid = run => run && !Object.hasOwn(runs, run.id) && !Object.hasOwn(discardedRuns, run.id) ? run : null;
  const storedRun = valid(stored.placementRun);
  const localRun = valid(local.placementRun);
  const library = Object.fromEntries(ids([...Object.keys(stored.library ?? {}), ...Object.keys(local.library ?? {})]).map(id => {
    const a = readLibraryLesson(stored, id);
    const b = readLibraryLesson(local, id);
    return [id, libraryRecord(ids([...a.done, ...b.done]),
      (b.openedAt ?? -Infinity) > (a.openedAt ?? -Infinity) ? b.openedAt : a.openedAt,
      [...a.openedRows ?? [], ...b.openedRows ?? []])];
  }));
  return { version: 3, skills, placement: placement && { ...placement, completedRuns: runs },
    placementRun: (localRun?.updatedAt ?? -Infinity) > (storedRun?.updatedAt ?? -Infinity) ? localRun : storedRun,
    library, ...sortedRecord({ ...unknownProgress(local), ...unknownProgress(stored) }),
    ...(Object.keys(discardedRuns).length ? { discardedRuns } : {}) };
}

export function mergeProgressValues(stored, pending) {
  return JSON.stringify(mergeProgress(parseProgress(stored), parseProgress(pending)));
}
