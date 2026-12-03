const placement = 'data-shogi-task-choice-placement';

// The lesson view owns the buttons. This owner only seats the group while
// the desktop workspace is active, then returns it to its original sibling.
export function mountTaskCardChoices(card, task, response, { group, label, cue: cueText }) {
  const { ownerDocument: document } = card;
  const seat = document.createComment('shogi answer group');
  group.before(seat);
  const rail = document.createElement('div');
  rail.setAttribute('data-shogi-task-answer-rail', '');
  const heading = document.createElement('strong');
  heading.textContent = label;
  heading.setAttribute('aria-hidden', 'true');
  rail.append(heading);
  const cue = document.createElement('span');
  cue.setAttribute('data-shogi-task-answer-cue', '');
  cue.textContent = cueText;
  let current;

  function place(next) {
    if (current === next) return;
    current = next;
    const focused = document.activeElement;
    if (next === 'card') {
      task.after(group);
    } else if (next) {
      rail.append(group);
      if (card.parentNode === response) card.after(rail);
      else response.prepend(rail);
    } else {
      seat.after(group);
    }
    if (next !== 'rail' && next !== 'cue') rail.remove();
    if (next === 'cue') task.after(cue);
    else cue.remove();
    if (next === 'card' || next === 'cue') card.setAttribute(placement, next);
    else card.removeAttribute(placement);
    if (group.contains(focused) && document.activeElement !== focused) focused.focus({ preventScroll: true });
  }

  return {
    place,
    measure() {
      group.setAttribute('data-shogi-task-choices-measuring', '');
      const { width, height } = group.getBoundingClientRect();
      group.removeAttribute('data-shogi-task-choices-measuring');
      return { answerWidth: width, answerHeight: height };
    },
    get cueWidth() { return cue.getBoundingClientRect().width; },
    disconnect() {
      place(undefined);
      seat.remove();
    },
  };
}
