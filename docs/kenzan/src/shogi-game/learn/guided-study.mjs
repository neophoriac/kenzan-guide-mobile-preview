import { lessonProgress } from './catalogue.mjs';

export function opponentReplyPoints(line, moves) {
  const points = [];
  for (let ply = 1; ply <= moves.length; ply += 2) {
    const prefix = moves.slice(0, ply);
    const { step } = lessonProgress(line, prefix);
    if (step?.alternatives?.length) points.push({ ply, prefix, replies: [step, ...step.alternatives] });
  }
  return points;
}

// The learner can take equivalent moves without creating another example to
// finish. Track the opponent choices the learner has actually played through.
export function createGuidedStudy() {
  const records = new Map();

  function registerForks(line, moves, forks, completed) {
    for (const { ply, prefix, replies } of opponentReplyPoints(line, moves)) {
      if (ply === moves.length) continue;
      const [step] = replies;
      let fork = forks.get(step);
      if (!fork) {
        fork = { prefix, replies, tried: new Set() };
        forks.set(step, fork);
      }
      if (completed) fork.tried.add(moves[ply]);
    }
  }

  function complete(line, moves) {
    let record = records.get(line);
    if (!record) {
      record = { forks: new Map(), completions: new Set() };
      records.set(line, record);
      // An equivalent learner move can bypass a scripted fork in the main line.
      registerForks(line, line.moves.map(step => step.usi), record.forks, false);
    }
    const key = moves.join(' ');
    if (record.completions.has(key)) return;
    record.completions.add(key);
    registerForks(line, moves, record.forks, true);
  }

  function next(lesson, line) {
    const examples = [lesson, ...(lesson.variations ?? [])];
    // Finish comparing the current position before starting another example.
    for (const example of [line, ...examples.filter(item => item !== line)]) {
      const variant = examples.indexOf(example);
      const record = records.get(example);
      if (!record) return { variant, title: example === lesson ? (lesson.mainTitle ?? lesson.title) : example.title };
      for (const { prefix, replies, tried } of [...record.forks.values()].reverse()) {
        const reply = tried.size ? replies.find(option => !tried.has(option.usi)) : replies[1];
        if (reply) return { variant, prefix, reply };
      }
    }
  }

  return { complete, next };
}
