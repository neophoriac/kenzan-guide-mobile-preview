const moveDuration = distance => Math.max(70, Math.min(155, 1500 / distance));

export async function visitLessonPly(from, to, { signal, motion, showPly }) {
  if (signal.aborted || from === to) return;
  if (!motion) return showPly(to, 0);
  const step = Math.sign(to - from);
  const duration = moveDuration(Math.abs(to - from));
  for (let ply = from + step; ply !== to + step && !signal.aborted; ply += step) await showPly(ply, duration);
}

export async function visitLessonPosition(match, prefix, { signal, motion, animateStep }) {
  let shared = 0;
  while (shared < prefix.length && match.moves[shared] === prefix[shared]) shared++;
  const distance = match.moves.length + prefix.length - 2 * shared;
  const duration = moveDuration(distance);
  while (match.moves.length > shared && !signal.aborted) {
    if (motion) await animateStep(match.lastMove, true, duration);
    else match.back();
  }
  for (let index = shared; index < prefix.length && !signal.aborted; index++) {
    if (motion) await animateStep(prefix[index], false, duration);
    else match.play(prefix[index]);
  }
}

export function waitForLessonReply(signal) {
  if (signal.aborted) return Promise.resolve();
  return new Promise(resolve => {
    const timer = setTimeout(finish, 420);
    function finish() {
      clearTimeout(timer);
      signal.removeEventListener('abort', finish);
      resolve();
    }
    signal.addEventListener('abort', finish, { once: true });
  });
}
