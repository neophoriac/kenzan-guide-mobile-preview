const ANIMATION_DURATION = 200;
const FINISH_GRACE = 500;
const TIMED_OUT = Symbol();

export function createMasteryMoment(seal, { signal, reducedMotion }) {
  let timer;
  function cancel() {
    clearTimeout(timer);
    timer = undefined;
    seal.hidden = true;
    seal.removeAttribute('data-dojo-mastery-motion');
    seal.textContent = '';
  }

  function play(glyph) {
    if (signal.aborted) return;
    cancel();
    const reduced = reducedMotion();
    seal.textContent = glyph;
    if (!reduced) seal.setAttribute('data-dojo-mastery-motion', '');
    seal.hidden = false;
    timer = setTimeout(cancel, reduced ? 900 : 1500);
  }

  signal.addEventListener('abort', cancel, { once: true });
  return { play, cancel };
}

export async function playDojoAnimation(board, move, origin, enabled, {
  signal, isCurrent = () => true, onError = error => console.error(error),
} = {}) {
  if (!enabled || signal?.aborted || !isCurrent()) return;

  let timer;
  let abort;
  const interruption = new Promise(resolve => {
    abort = resolve;
    signal?.addEventListener('abort', abort, { once: true });
    timer = setTimeout(() => resolve(TIMED_OUT), ANIMATION_DURATION + FINISH_GRACE);
  });

  try {
    const result = await Promise.race([board.animate(move, origin, enabled, ANIMATION_DURATION), interruption]);
    // The rendered piece is already on its destination. Canceling removes the visual offset.
    if (result === TIMED_OUT && !signal?.aborted && isCurrent()) board.stopAnimation();
  } catch (error) {
    if (error?.name !== 'AbortError' && !signal?.aborted && isCurrent()) onError(error);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

