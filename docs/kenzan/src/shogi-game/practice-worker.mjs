import { parseSfen } from './rules.mjs';
import { analyzePracticePosition, choosePracticeMove } from './practice-search.mjs';

globalThis.addEventListener('message', ({ data }) => {
  const { id, sfen, capturesToHand, level, seed, maxMs, history = [], reportProgress, analysisCount } = data;
  try {
    const options = { capturesToHand };
    const position = parseSfen(sfen, options);
    const search = analysisCount ? analyzePracticePosition : choosePracticeMove;
    const result = search(position, {
      level, seed, maxMs, analysisCount, history: history.map(entry => parseSfen(entry, options)),
      onProgress: reportProgress ? progress => globalThis.postMessage({ id, progress }) : undefined,
    });
    globalThis.postMessage(analysisCount ? { id, lines: result } : { id, move: result });
  } catch (error) {
    globalThis.postMessage({ id, move: null, error: error.message });
  }
});
