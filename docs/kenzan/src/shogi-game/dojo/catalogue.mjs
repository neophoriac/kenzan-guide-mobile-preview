import routes from '../../../data/shogi/routes.json' with { type: 'json' };
import { parseSfen } from '../rules.mjs';
import { partOne } from './curriculum/part-1.mjs';
import { partTwo } from './curriculum/part-2.mjs';
import { partThree } from './curriculum/part-3.mjs';
import { partFour } from './curriculum/part-4.mjs';
import { partFive } from './curriculum/part-5.mjs';
import { generateCollect, generateTap } from './generators.mjs';
import { makeReviewVariants } from './transforms.mjs';

export const exerciseKinds = new Set(['tap', 'collect', 'choose', 'solve', 'defend', 'build', 'game']);
const suggestedOpponent = new Map([
  ['4', 'ranked-00'], ['5', 'ranked-02'], ['6', 'ranked-04'],
  ['7', 'ranked-06'], ['8', 'ranked-08'], ['9', 'ranked-10'],
  ['10', 'ranked-12'], ['11', 'ranked-14'],
]);
export const parts = [partOne, partTwo, partThree, partFour, partFive].map(part => ({ ...part, chapters: part.chapters.map(chapter => ({
  ...chapter, opponent: routes.opponents.find(opponent => opponent.id === suggestedOpponent.get(chapter.id)),
})) }));
export const chapters = parts.flatMap(part => part.chapters);
export const skills = chapters.flatMap(chapter => chapter.skills);
export const exercises = skills.flatMap(skill => [skill.try, ...skill.drills, ...(skill.problems ?? [])]);
const generated = {
  '1.1': [generateTap({ seed: 913, id: 'ch1.squares.generated' })],
  '1.2': [generateCollect({ seed: 71, id: 'ch1.generals.generated', piece: 'G' })],
  '1.3': [generateCollect({ seed: 234, id: 'ch1.forward.generated', piece: 'N' })],
  '1.4': [generateCollect({ seed: 379, id: 'ch1.sliders.generated', piece: 'R' })],
};
export const reviewVariants = makeReviewVariants(skills);
for (const [skillId, drills] of Object.entries(generated)) reviewVariants[skillId].push(...drills);
export const variantExercises = Object.values(reviewVariants).flat();
const byId = items => new Map(items.map(item => [item.id, item]));
const chapterIndex = byId(chapters), skillIndex = byId(skills), exerciseIndex = byId([...exercises, ...variantExercises]);
export const getSkill = id => skillIndex.get(id);
export const getChapter = id => chapterIndex.get(id);
export const getExercise = id => exerciseIndex.get(id);
export const chapterFor = skill => getChapter(skill.id.split('.')[0]);
export const skillAfter = skill => skills[skills.indexOf(skill) + 1];

export function validateCatalogue() {
  for (const collection of [parts, chapters, skills, [...exercises, ...variantExercises]]) {
    if (byId(collection).size !== collection.length) throw new Error('Duplicate Dojo catalogue ID');
  }
  for (const skill of skills) {
    const { idea, drills } = skill;
    if (!chapterFor(skill) || idea.length < 2 || idea.length > 5 || drills.length < 3 || drills.length > 5 ||
        drills.filter(exercise => exercise.trap).length !== 1 || skill.try.trap) {
      throw new Error(`Incomplete Dojo skill ${skill.id}`);
    }
    for (const frame of idea) {
      if (!Array.isArray(frame.marks)) throw new Error(`Missing Idea frame data in ${skill.id}`);
      if (frame.start) parseSfen(frame.start);
    }
  }
  for (const exercise of [...exercises, ...variantExercises]) {
    if (!exerciseKinds.has(exercise.kind) || !exercise.goal) {
      throw new Error(`Incomplete Dojo exercise ${exercise.id}`);
    }
    parseSfen(exercise.start, exercise.rules);
  }
}
