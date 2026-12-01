import { moveLabel } from '../board-view.mjs';
import { setSquareText, squareText } from '../square-reference.mjs';
import { categories, lessons, levels, lessonProgress } from './catalogue.mjs';
import { describeConsequence, practiceStep, reviewedPractice } from './practice-reply.mjs';
import { createGuidedStudy, opponentReplyPoints } from './guided-study.mjs';
import { mountLessonIntro, renderLessonSources } from './intro-view.mjs';
import { lessonIntros, lessonReferences } from './intros.mjs';
import { relatedLessonsFor } from './related-lessons.mjs';

const liveNote = step => step.hint ?? step.why;

export function mountLessonView(root, state, { startLesson, visitPosition, reviewPosition }, signal) {
  const get = key => root.querySelector(`[data-shogi-learn-${key}]`);
  const category = get('category'), picker = get('lesson'), variation = get('variation');
  const reply = get('reply'), history = get('history'), list = history.querySelector('ol');
  const review = get('review');
  const related = get('related'), relatedList = related.querySelector('ul');
  const replyPicker = get('opponent-reply');
  const study = createGuidedStudy();
  const intro = mountLessonIntro(root, signal);
  let lesson, line, historyPosition;
  let historyMoves = [], replyChoices = new Map(), replyKey;
  let currentReviewRow;
  let relatedKey, openedRelated;
  let progressPosition, progressLine, progressValue;
  category.replaceChildren(...Object.entries(categories).map(([value, label]) => new Option(label, value)));
  const side = () => lesson.historical?.learnerSide ?? 'b';
  const usesGuidedReplies = () => lesson.guidedReplies === true ||
    lesson.category === 'opening' || lesson.category === 'formation';

  function select(next, variant = 0) {
    lesson = next;
    category.value = lesson.category;
    const categoryLessons = lessons.filter(item => item.category === lesson.category);
    const groups = [];
    for (const level of levels) {
      const choices = categoryLessons.filter(item => item.level === level);
      if (!choices.length) continue;
      const group = document.createElement('optgroup');
      group.label = level[0].toUpperCase() + level.slice(1);
      group.append(...choices.map(item => new Option(item.historical ? `${item.historical.players} · ${item.title}` : item.title, item.id)));
      groups.push(group);
    }
    picker.replaceChildren(...groups);
    picker.value = lesson.id;
    const variants = lesson.variations ?? [];
    variation.replaceChildren(new Option(lesson.mainTitle ?? (lesson.historical ? 'Played in the game' : 'Main line'), '0'),
      ...variants.map((item, i) => new Option(item.title, String(i + 1))));
    const selectedVariant = variants[variant - 1] ? variant : 0;
    variation.value = String(selectedVariant);
    get('variation-row').hidden = !variants.length;
    line = variants[selectedVariant - 1] ?? lesson;
    state.lessonId = lesson.id;
    state.lessonVariation = selectedVariant;
    const goal = get('goal');
    const summary = line.goal ?? lesson.goal;
    if (usesGuidedReplies()) {
      const title = document.createElement('strong');
      setSquareText(title, lesson.title);
      goal.replaceChildren(title, squareText(document, ` · ${summary}`));
    } else setSquareText(goal, summary);
    const source = get('source');
    const references = lessonReferences(lesson, line);
    source.hidden = !lesson.historical && !references.length;
    const disclosure = source.querySelector('details');
    disclosure.open = false;
    disclosure.hidden = !references.length;
    disclosure.querySelector('summary').textContent = lesson.historical ? 'Game sources' : 'Lesson sources';
    const event = get('event');
    event.hidden = !lesson.historical;
    if (lesson.historical) setSquareText(event, `${lesson.historical.event} · You play ${side() === 'w' ? 'White' : 'Black'}`);
    renderLessonSources(get('links'), references);
    intro.render({ title: lesson.title, goal: summary, notes: lessonIntros[lesson.id], references });
    history.open = false;
    related.open = false;
    openedRelated = undefined;
  }

  function change(next, variant) {
    select(next, variant);
    startLesson();
  }
  const initial = lessons.find(item => item.id === state.lessonId) ?? lessons[0];
  select(initial, state.lessonVariation);
  category.addEventListener('change', () => change(lessons.find(item => item.category === category.value)), { signal });
  picker.addEventListener('change', () => change(lessons.find(item => item.id === picker.value)), { signal });
  variation.addEventListener('change', () => change(lesson, Number(variation.value)), { signal });
  replyPicker.addEventListener('change', () => {
    const target = replyChoices.get(replyPicker.value);
    if (target) visitPosition(target.prefix, { reply: target.move });
  }, { signal });
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-shogi-review-ply]');
    if (button) reviewPosition(Number(button.dataset.shogiReviewPly));
  }, { signal });
  relatedList.addEventListener('click', event => {
    const link = event.target.closest('[data-related-lesson]');
    if (!link) return;
    const next = lessons.find(item => item.id === link.dataset.relatedLesson);
    if (next) change(next);
  }, { signal });

  function progress(match) {
    if (progressPosition !== match.position || progressLine !== line) {
      progressPosition = match.position;
      progressLine = line;
      progressValue = lessonProgress(line, match.moves);
    }
    return progressValue;
  }

  function explainHistory(match, { practicePly: branch, notes: taughtNotes }) {
    if (historyPosition === match.position) return;
    historyPosition = match.position;
    const practice = branch >= 0 ? reviewedPractice(lesson.id, match.moves, branch) : undefined;
    const expanded = [...list.children].map(item => item.firstElementChild.open);
    const previous = historyMoves;
    historyMoves = [...match.moves];
    const explanation = (usi, i) => {
      if (i < taughtNotes.length) return taughtNotes[i].why;
      if (i === branch) return 'You tried another move from the lesson position.';
      return practiceStep(practice?.record, i - branch - 1)?.why ??
        describeConsequence(match.positions[i], usi, match.positions[i + 1], i === match.moves.length - 1 ? match.outcome : undefined);
    };
    const notes = match.moves.map((usi, index) => {
      const before = match.positions[index];
      const mover = before.turn === side() ? (practice && index > branch ? 'Your side' : 'You') : 'Opponent';
      const heading = `${mover} · ${moveLabel(before, usi)}`;
      const why = explanation(usi, index);
      const item = document.createElement('li');
      const detail = document.createElement('details');
      const label = document.createElement('summary');
      const note = document.createElement('p');
      const go = document.createElement('button');
      setSquareText(label, heading, true);
      setSquareText(note, why);
      detail.open = Boolean(expanded[index] && previous[index] === usi);
      go.type = 'button';
      go.textContent = 'Go to position';
      go.setAttribute('aria-label', `Go to position after ${moveLabel(before, usi)}`);
      go.dataset.shogiReviewPly = String(index + 1);
      detail.append(label, note, go);
      item.append(detail);
      return item;
    });
    list.replaceChildren(...notes);
    history.hidden = !notes.length;
    // Keep the latest reply visible while the learner considers the next move.
    const last = match.moves.length - 1;
    const opponent = last % 2 === 1 ? last : last - 1;
    reply.hidden = opponent < 0 || branch >= 0;
    if (!reply.hidden) {
      setSquareText(reply.querySelector(':scope > strong'),
        `Opponent · ${moveLabel(match.positions[opponent], match.moves[opponent])}`);
      setSquareText(reply.querySelector(':scope > span'), liveNote(taughtNotes[opponent]));
    }
  }

  function renderReplyPicker(match) {
    const points = opponentReplyPoints(line, match.moves);
    get('opponent-reply-row').hidden = !points.length;
    if (!points.length) return;
    const latest = points.at(-1).ply;
    const selected = match.moves[latest] ? `${latest}/${match.moves[latest]}` : '';
    const key = JSON.stringify([!selected, points.map(({ ply, replies }) =>
      [ply, replies.map(({ usi, replyTitle }) => [usi, replyTitle ?? moveLabel(match.positions[ply], usi)])])]);
    replyChoices = new Map();
    for (const { ply, prefix, replies } of points) for (const move of replies) {
      replyChoices.set(`${ply}/${move.usi}`, { prefix, move: move.usi });
    }
    if (key !== replyKey) {
      replyKey = key;
      const blank = new Option('Choose a reply', '');
      blank.disabled = true;
      replyPicker.replaceChildren(...(!selected ? [blank] : []), ...points.map(({ ply, replies }) => {
        const group = document.createElement('optgroup');
        group.label = `After your move ${Math.ceil(ply / 2)}`;
        group.append(...replies.map(move => new Option(move.replyTitle ?? moveLabel(match.positions[ply], move.usi), `${ply}/${move.usi}`)));
        return group;
      }));
    }
    replyPicker.value = selected;
  }

  function renderRelated(match, complete) {
    const suggestions = relatedLessonsFor(lesson.id, { moves: match.moves });
    related.hidden = !suggestions.length;
    if (!suggestions.length) return;
    const key = JSON.stringify(suggestions);
    if (relatedKey !== key) {
      relatedKey = key;
      relatedList.replaceChildren(...suggestions.map(({ id, reason }) => {
        const target = lessons.find(item => item.id === id);
        const row = document.createElement('li');
        const link = document.createElement('button');
        const explanation = document.createElement('p');
        link.type = 'button';
        link.className = 'shogi-intro-link';
        link.dataset.relatedLesson = id;
        link.textContent = `${categories[target.category]} · ${target.title}`;
        setSquareText(explanation, reason);
        row.append(link, explanation);
        return row;
      }));
    }
    if (complete && openedRelated !== key) {
      related.open = true;
      openedRelated = key;
    }
  }

  function followingLesson() {
    return lessons[lessons.indexOf(lesson) + 1];
  }

  function nextLesson() {
    const next = followingLesson();
    if (next) change(next);
  }

  function nextExample() {
    const next = usesGuidedReplies() && study.next(lesson, line);
    if (!next) return nextLesson();
    if (next.reply && next.variant === state.lessonVariation) return visitPosition(next.prefix, { reply: next.reply.usi });
    select(lesson, next.variant);
    startLesson(next.reply ? { prefix: next.prefix, reply: next.reply.usi } : undefined);
  }

  function describe(match, { revealed, moving, failure, choosingReply, paused, exploring }) {
    const current = progress(match);
    explainHistory(match, current);
    renderReplyPicker(match);
    const ply = match.moves.length;
    const { practicePly: branch, step, finish, notes, totalPlies, usedAlternative } = current;
    const yours = match.position.turn === side();
    renderRelated(match, !exploring && !moving && branch < 0 && !step);
    if (exploring) {
      const status = `Move ${ply + 1}`;
      if (match.outcome) return { status, title: 'Trial complete', help: 'Switch lines to return to the lesson.' };
      if (yours) return { status, title: 'Try a move', help: 'Choose a piece and a destination to explore this position.' };
      if (failure) return { status, title: 'Couldn’t calculate a reply', primary: 'Retry reply' };
      if (paused) return { status, title: 'Opponent’s turn', primary: 'Continue trial' };
      return { status, title: 'Opponent is finding a reply' };
    }
    if (branch >= 0) {
      const primary = 'Return to your move';
      const outcome = match.outcome;
      const practice = reviewedPractice(lesson.id, match.moves, branch);
      if (paused && !outcome && (ply === branch + 1 || practice?.next)) {
        return { status: 'Reviewing move', title: moveLabel(match.positions.at(-2), match.lastMove),
          help: 'Continue when you’re ready to see the next move in this practice reply.', primary: 'Resume practice' };
      }
      if (ply === branch + 1) {
        if (outcome) {
          const won = outcome.winner === side();
          const title = outcome.reason === 'checkmate' && won ? 'You found another checkmate' :
            won ? 'Your move wins' : outcome.winner ? 'Your opponent wins' : 'Draw';
          return { status: 'Practice line', title, help: won ? 'Your move also finishes the game from this position.' : 'The game ends here under the shogi rules.', primary };
        }
        if (failure) return { status: 'Practice line', title: 'Couldn’t calculate a reply', help: 'Return to the position before your move to continue the lesson.', primary };
        return { status: 'Practice line', title: practice ? 'Showing the opponent’s reply' : 'Your opponent is finding a reply',
          help: 'Your move stays on the board so you can see what it allows.', primary };
      }
      const before = match.positions.at(-2);
      const note = practiceStep(practice?.record, ply - branch - 2);
      const status = !moving && (!practice?.next || outcome) ? 'Practice reply · Board paused'
        : practice?.record.continuation?.length ? 'Practice demonstration' : 'Practice reply';
      return { status, title: moveLabel(before, match.lastMove),
        help: note?.why ?? describeConsequence(before, match.lastMove, match.position, outcome), primary };
    }
    if (moving) {
      const before = match.positions.at(-2);
      const yours = before.turn === side();
      return { status: yours ? 'Your move' : 'Opponent’s reply',
        title: moveLabel(before, match.lastMove), help: yours ? notes.at(-1).why : liveNote(notes.at(-1)) };
    }
    if (!step) {
      let next;
      if (usesGuidedReplies()) {
        study.complete(line, match.moves);
        next = study.next(lesson, line);
      }
      const primary = next?.reply ? 'Try another reply' : next ? 'Try the next example' : followingLesson() ? 'Next lesson' : '';
      const followUp = next?.reply
        ? `Go back and try the reply “${next.reply.replyTitle}”.`
        : next ? `Next, play “${next.title}” from its starting position.` : '';
      return { status: next ? 'Line complete' : 'Lesson complete', title: lesson.title, help: finish, followUp, primary };
    }
    const level = lesson.level[0].toUpperCase() + lesson.level.slice(1);
    const status = `${level} · Your move ${Math.floor(ply / 2) + 1} of ${Math.ceil(totalPlies / 2)}`;
    if (!yours && step.alternatives?.length && (!usesGuidedReplies() || choosingReply)) {
      return { status: 'Opponent’s turn', title: 'Choose the opponent’s reply',
        help: 'Pick a reply to play, then decide how to respond.', replyOptions: [step, ...step.alternatives] };
    }
    if (!yours) return { status: lesson.historical && line === lesson && !usedAlternative ? 'Played in the game' : 'Scripted reply',
      title: moveLabel(match.position, step.usi), help: liveNote(step), primary: paused ? 'Play opponent reply' : '' };
    return {
      status, title: revealed ? moveLabel(match.position, step.usi) : 'Find your move',
      help: revealed ? step.why : liveNote(step),
      primary: revealed ? 'Play this move' : 'Show move',
      preview: revealed ? step.usi : undefined,
    };
  }

  return {
    get lesson() { return lesson; }, get line() { return line; }, get playerSide() { return side(); },
    get usesGuidedReplies() { return usesGuidedReplies(); },
    setVisible(show) {
      get('setup').hidden = !show;
      get('review').hidden = !show;
      get('basics').hidden = !show;
    },
    openIntro() {
      if (state.lessonIntroId !== lesson.id && lessonIntros[lesson.id] && intro.open(true)) {
        state.lessonIntroId = lesson.id;
      }
    },
    closeIntro: intro.close,
    progress, describe, nextExample,
    setNavigation(navigating, reviewPly) {
      const reviewing = reviewPly !== undefined;
      replyPicker.disabled = navigating || reviewing;
      history.toggleAttribute('inert', navigating);
      related.toggleAttribute('inert', navigating || reviewing);
      review.toggleAttribute('data-shogi-reviewing', reviewing);
      const row = reviewing ? list.children[reviewPly - 1]?.querySelector('summary') : undefined;
      if (row === currentReviewRow) return;
      currentReviewRow?.removeAttribute('aria-current');
      currentReviewRow = row;
      currentReviewRow?.setAttribute('aria-current', 'step');
    },
  };
}
