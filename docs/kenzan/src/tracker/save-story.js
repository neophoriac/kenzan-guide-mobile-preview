(() => {
  function chapterFromProgress(flag, progression = []) {
    let chapter;
    for (const { chapter: candidate, group, started, completed } of progression) {
      const hasStarted = flag(group, started);
      const hasCompleted = flag(group, completed);
      if (chapter !== undefined) {
        if (hasStarted || hasCompleted) return undefined;
      } else if (hasStarted && !hasCompleted) {
        chapter = candidate;
      } else if (!hasStarted || !hasCompleted) {
        return undefined;
      }
    }
    return chapter;
  }

  function readStory(data, windows) {
    // Main-story rows carry the chapter; supported battle rows need progress
    // flags. Finer windows need verified selectors and story-event flags.
    const currentSelector = data.getUint32(0x46ac);
    const resumeMode = data.getUint32(0x46a4);
    const common = data.getUint32(0x1b0);
    const parent = data.byteLength >= 0x46d8 ? data.getUint32(0x46d4) : undefined;
    const chapterFor = selector => windows.chapterRanges.find(([first, last]) => selector >= first && selector <= last)?.[2];
    let selector = currentSelector;
    // A native type-4 substory temporarily replaces the current scenario. The
    // game preserves its main-story parent at +0x44 in the saved resume header.
    // Only use that parent for verified substory selectors in ordinary saves;
    // an arbitrary unknown selector must remain unknown rather than guess.
    const sideScenario = (windows.substorySelectorRanges ?? []).some(([first, last]) =>
      currentSelector >= first && currentSelector <= last);
    if (sideScenario && resumeMode === 0x12c) {
      selector = chapterFor(parent) === undefined ? undefined : parent;
    }
    let chapter = chapterFor(selector);
    const playSeconds = Math.floor(data.getUint32(0x80) / 60);
    const weaponScenes = Object.entries(windows.weaponPickupScenes ?? {});
    const pickupScenes = Object.entries(windows.pickupScenes ?? windows.weaponPickupScenes ?? {});
    const flag = (group, state) =>
      Boolean(data.getUint32(0x190 + group * 32 + (state >>> 5) * 4) & (1 << (state & 31)));
    if (common & (1 << 13)) return { mode: 'adventure', playSeconds };
    if ((common & (1 << 3)) && (currentSelector === 0x2ee || currentSelector === 0x2ef)) {
      return { mode: 'clear', playSeconds, pickupReviewScenes: pickupScenes.map(([id]) => id),
        weaponPickupWindows: weaponScenes.map(([code]) => code) };
    }
    // Type-5 battle scenarios can remain current after returning to free roam.
    // Their number is not story chronology and they clear the type-4 parent.
    // A complete prefix of finished chapters followed by exactly one started,
    // unfinished chapter establishes only the chapter, never a main selector.
    const battleScenario = (windows.battleSelectorRanges ?? []).some(([first, last]) =>
      currentSelector >= first && currentSelector <= last);
    if (chapter === undefined && battleScenario && resumeMode === 0x12c && parent === 0) {
      chapter = chapterFromProgress(flag, windows.chapterProgression);
      selector = undefined;
    }
    if (chapter === undefined) {
      return { mode: 'unknown', playSeconds };
    }
    const meets = ({ group, set = [], clear = [] }) =>
      set.every(state => flag(group, state)) && clear.every(state => !flag(group, state));
    const matchesState = rule => meets(rule) && (rule.also ?? []).every(meets);
    // Verified battle contexts can reuse existing checkpoint flag rules. These
    // references do not restore a main selector or establish pickup chronology.
    const ruleSelectors = selector !== undefined ? [selector]
      : (windows.battleCheckpointContexts ?? [])
        .filter(context => context.chapter === chapter && matchesState(context))
        .map(context => context.selector);
    const rules = resumeMode === 0x12c ? [...new Set(ruleSelectors)]
      .flatMap(candidate => windows.selectors[candidate] ?? []) : [];
    const matches = rules.filter(matchesState);
    const lockedWindow = resumeMode === 0x12c && selector !== undefined && !rules.length
      ? (windows.lockedSelectorWindows ?? []).find(([first, last]) => selector >= first && selector <= last)?.[2]
      : undefined;
    // Leave ambiguous, unverified and story-only positions to the player.
    const window = selector !== undefined && chapter <= 4 ? '4-7'
      : matches.length === 1 ? matches[0].window : lockedWindow;
    const reached = scenes => scenes
      .filter(([code, scene]) => {
        const pickupChapter = scene.chapter ?? Number(code.split('-')[0]);
        return chapter > pickupChapter || (chapter === pickupChapter &&
          ((selector !== undefined && selector >= scene.selector) || flag(scene.group, scene.flag)));
      }).map(([code]) => code);
    return { mode: 'story', chapter, window, playSeconds,
      pickupReviewScenes: reached(pickupScenes), weaponPickupWindows: reached(weaponScenes) };
  }

  if (typeof module === 'object' && module.exports) module.exports = { readStory };
  else window.readKenzanSaveStory = readStory;
})();
