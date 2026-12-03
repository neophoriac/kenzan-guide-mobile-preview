import { reviewBox } from './schedule.mjs';
import {
  DOJO_PROGRESS_KEY as KEY, emptyProgress, mergeProgress, mergeProgressValues, libraryRecord, parseProgress, readLibraryLesson, readSkillRecord,
} from './progress.mjs';

export function createDojoProgressStore({
  host = globalThis, storage = host.kenzanStorage, now = Date.now, signal,
} = {}) {
  const listeners = new Set();
  let progress = emptyProgress();
  let clearRevision = 0;
  const get = id => readSkillRecord(progress, id);
  const read = () => parseProgress(storage?.readStored ? storage.readStored(KEY)
    : (storage ?? host.localStorage)?.getItem(KEY));
  const notify = () => { for (const listener of listeners) listener(progress, clearRevision); };
  const serialize = JSON.stringify;
  function write(value) {
    try { (storage ?? host.localStorage)?.setItem(KEY, serialize(value)); }
    catch { /* The current tab keeps its in-memory progress. */ }
  }
  function refresh({ repair = true } = {}) {
    let stored;
    try { stored = read(); }
    catch { return null; }
    const merged = mergeProgress(stored, progress);
    const changed = serialize(merged) !== serialize(progress);
    if (changed) progress = merged;
    if (repair && serialize(progress) !== serialize(stored)) write(progress);
    if (changed) notify();
    return stored;
  }
  function onStorage(event) {
    if (event.key !== KEY && event.key !== null) return;
    let native = false;
    try { native = event.isTrusted === true && event.storageArea === host.localStorage && Boolean(event.storageArea); }
    catch { /* Use normal merge semantics when classification fails. */ }
    if (native && (event.key === null || event.newValue === null)) {
      storage?.discardPending?.(KEY);
      storage?.invalidate?.(KEY);
      progress = emptyProgress();
      clearRevision++;
      notify();
      refresh({ repair: false });
    } else refresh();
  }
  function update(change) {
    const stored = refresh({ repair: false });
    const after = change(progress);
    if (after === progress) return false;
    progress = after;
    if (!stored || serialize(progress) !== serialize(stored)) write(progress);
    notify();
    return true;
  }
  function updateSkill(id, change) {
    return update(data => {
      const before = readSkillRecord(data, id);
      const after = change(before);
      return after === before ? data : { ...data, skills: { ...data.skills, [id]: after } };
    });
  }
  function updateLibrary(id, change) {
    return update(data => {
      const before = readLibraryLesson(data, id);
      const after = change(before);
      return after === before ? data : { ...data, library: { ...data.library, [id]: after } };
    });
  }
  const reviewTime = record => Math.max(now(), (record.reviewedAt ?? -1) + 1);

  refresh({ repair: false });
  storage?.registerMerge?.(KEY, mergeProgressValues);
  host.addEventListener?.('storage', onStorage, { signal });

  return {
    get, get snapshot() { return progress; }, get clearRevision() { return clearRevision; },
    getLibrary: id => readLibraryLesson(progress, id),
    // `rowId` is given when one row is opened on its own, such as a ladder route.
    openLibraryLesson(id, rowId) {
      return updateLibrary(id, record => {
        const openedAt = Math.max(now(), record.openedAt ?? -Infinity);
        const rows = record.openedRows ?? [];
        const openedRows = rowId && !rows.includes(rowId) ? [...rows, rowId] : rows;
        return openedAt === record.openedAt && openedRows === rows ? record
          : libraryRecord(record.done, openedAt, openedRows);
      });
    },
    completeLibraryLine(id, completionId) {
      return updateLibrary(id, record => record.done.includes(completionId) ? record
        : { ...record, done: [...record.done, completionId].sort() });
    },
    get placement() { return progress.placement; },
    get placementRun() { return progress.placementRun; },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    visit(id) { return updateSkill(id, record => record.visited ? record : { ...record, visited: true }); },
    attempt(id) { return updateSkill(id, record => ({ ...record, attempts: record.attempts + 1, visited: true })); },
    miss(id) { return updateSkill(id, record => ({ ...record, reviewBox: 1, reviewedAt: reviewTime(record) })); },
    solve(id, exerciseId, { clean, mastery = false, review = false, step = !review } = {}) {
      return updateSkill(id, record => ({
        ...record, visited: true,
        cleanIds: clean && mastery ? [...new Set([...record.cleanIds, exerciseId])].sort() : record.cleanIds,
        solvedSteps: step ? [...new Set([...record.solvedSteps, exerciseId])].sort() : record.solvedSteps,
        reviewBox: review ? reviewBox(record.reviewBox, clean) : !clean ? 1 : record.reviewBox || 1,
        reviewedAt: reviewTime(record),
      }));
    },
    discardPlacementRun(id) {
      return update(data => {
        if (!data.placementRun || data.placementRun.id !== id) return data;
        return mergeProgress(emptyProgress(), { ...data, placementRun: null,
          discardedRuns: { ...data.discardedRuns, [id]: now() } });
      });
    },
    changePlacementRun(expected, transition) {
      return update(data => {
        const current = data.placementRun;
        if (expected ? current?.id !== expected.id || current.currentEntry.exerciseId !== expected.exerciseId : current) return data;
        const next = transition(current);
        if (!next) return data;
        if (next.run) return { ...data, placementRun: { ...next.run,
          updatedAt: Math.max(now(), (current?.updatedAt ?? -1) + 1) } };
        const { result, knownIds } = next;
        const completedAt = Math.max(now(), (data.placement?.completedAt ?? -1) + 1);
        const placement = { runId: current.id, result, completedAt,
          completedRuns: { ...data.placement?.completedRuns, [current.id]: completedAt } };
        const skills = { ...data.skills };
        for (const id of knownIds) skills[id] = { ...readSkillRecord(data, id), known: true };
        return mergeProgress(emptyProgress(), { ...data, skills, placement, placementRun: null });
      });
    },
  };
}

export function getDojoProgressStore(host = globalThis) {
  return host.__kenzanDojoProgress ??= createDojoProgressStore({ host });
}
